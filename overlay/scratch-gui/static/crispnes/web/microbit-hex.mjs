// SPDX-License-Identifier: MIT
// Pure-JS BBC micro:bit v2 + ELECFREAKS EF08282 multi-game .hex builder
// Produces byte-for-byte identical Intel HEX output to firmware/microbit_v2/pack_hex.py.

export const MB_NES_SLOT_ADDR = 0x00014000;
export const MB_NES_SAVE_ADDR = 0x00078000;
export const MB_NES_MAX_SLOT  = MB_NES_SAVE_ADDR - MB_NES_SLOT_ADDR; // 409,600 bytes (400 KB)
export const MB_NES_MAGIC_PACK = 0x4B41504D; // "MPAK"
export const MB_NES_MAX_GAMES = 32;

const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        }
        table[i] = c >>> 0;
    }
    return table;
})();

export function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
        c = CRC32_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
}

export function cleanDisplayName(filename) {
    const stem = String(filename || '')
        .replace(/^.*[\\/]/, '')
        .replace(/\.[^.]+$/, '');
    const stripped = stem
        .replace(/\s*[\(\[][^\)\]]*[\)\]]/g, '')
        .trim()
        .replace(/\s+/g, ' ')
        .toUpperCase();
    let cleaned = '';
    for (let i = 0; i < stripped.length; i++) {
        const code = stripped.charCodeAt(i);
        cleaned += (code >= 0x20 && code <= 0x5F) ? stripped[i] : ' ';
    }
    cleaned = cleaned.trim();
    if (!cleaned) cleaned = 'NES GAME';
    return cleaned.slice(0, 18);
}

const HEX = '0123456789ABCDEF';
function byteHex(b) {
    return HEX[(b >> 4) & 0xF] + HEX[b & 0xF];
}

function ihexLine(recType, addr16, data) {
    const len = data.length;
    const hi = (addr16 >> 8) & 0xFF;
    const lo = addr16 & 0xFF;
    let sum = len + hi + lo + recType;
    let out = ':' + byteHex(len) + byteHex(hi) + byteHex(lo) + byteHex(recType);
    for (let i = 0; i < len; i++) {
        const b = data[i];
        sum += b;
        out += byteHex(b);
    }
    out += byteHex((-sum) & 0xFF) + '\n';
    return out;
}

export function binToIntelHex(segments) {
    const lines = [];
    let curHi = -1;
    const ela = new Uint8Array(2);
    for (const [baseAddr, payload] of segments) {
        const bytes = payload instanceof Uint8Array ? payload : new Uint8Array(payload);
        for (let off = 0; off < bytes.length; off += 16) {
            const addr = (baseAddr + off) >>> 0;
            const hi = (addr >>> 16) & 0xFFFF;
            if (hi !== curHi) {
                ela[0] = (hi >> 8) & 0xFF;
                ela[1] = hi & 0xFF;
                lines.push(ihexLine(0x04, 0, ela));
                curHi = hi;
            }
            const sliceEnd = Math.min(off + 16, bytes.length);
            lines.push(ihexLine(0x00, addr & 0xFFFF, bytes.subarray(off, sliceEnd)));
        }
    }
    lines.push(':00000001FF\n');
    return lines.join('');
}

function writeU32LE(buf, offset, value) {
    buf[offset]     = value & 0xFF;
    buf[offset + 1] = (value >>> 8) & 0xFF;
    buf[offset + 2] = (value >>> 16) & 0xFF;
    buf[offset + 3] = (value >>> 24) & 0xFF;
}

export function validateInesRom(bytes, label = 'ROM') {
    if (!(bytes instanceof Uint8Array) || bytes.length < 16 ||
        bytes[0] !== 0x4E || bytes[1] !== 0x45 || bytes[2] !== 0x53 || bytes[3] !== 0x1A) {
        throw new Error(`Not a valid iNES .nes file: ${label}`);
    }
}

export function estimatePackBytes(roms) {
    if (!roms.length) return 0;
    const headerSize = 16;
    const tableSize = roms.length * 32;
    let total = (headerSize + tableSize + 15) & ~15;
    for (const rom of roms) {
        const len = rom.bytes ? rom.bytes.length : rom.length;
        total = (total + 3) & ~3;
        total += len;
    }
    return total;
}

/**
 * Pack 1..32 iNES .nes ROMs with the CrispNES micro:bit v2 firmware binary
 * into an Intel HEX string ready to copy onto the MICROBIT USB drive.
 *
 * @param {Uint8Array} firmwareBin - CrispNES_MicrobitV2_EF08282.bin
 * @param {Array<{name: string, bytes: Uint8Array}>} roms
 */
export function packMicrobitNesHex(firmwareBin, roms) {
    const fw = firmwareBin instanceof Uint8Array ? firmwareBin : new Uint8Array(firmwareBin);
    if (!fw.length || fw.length > MB_NES_SLOT_ADDR) {
        throw new Error(`Firmware binary (${fw.length} B) exceeds firmware slot (${MB_NES_SLOT_ADDR} B).`);
    }
    if (!Array.isArray(roms) || roms.length === 0) {
        throw new Error('Add at least one .nes ROM to build a pack.');
    }
    if (roms.length > MB_NES_MAX_GAMES) {
        throw new Error(`Too many ROMs (${roms.length} > ${MB_NES_MAX_GAMES} max).`);
    }

    const prepared = roms.map((entry, idx) => {
        const bytes = entry.bytes instanceof Uint8Array ? entry.bytes : new Uint8Array(entry.bytes);
        const label = entry.filename || entry.name || `ROM ${idx + 1}`;
        validateInesRom(bytes, label);
        const displayName = cleanDisplayName(entry.displayName || entry.name || label);
        return {
            name: displayName,
            bytes,
            crc: crc32(bytes)
        };
    });

    const headerSize = 16;
    const tableSize = prepared.length * 32;
    const tableEnd = (headerSize + tableSize + 15) & ~15;

    let totalLen = tableEnd;
    const offsets = [];
    for (const item of prepared) {
        totalLen = (totalLen + 3) & ~3;
        offsets.push(totalLen);
        totalLen += item.bytes.length;
    }

    if (totalLen > MB_NES_MAX_SLOT) {
        const over = totalLen - MB_NES_MAX_SLOT;
        throw new Error(
            `ROM pack too large: ${totalLen.toLocaleString()} B (${(totalLen / 1024).toFixed(1)} KB) > ` +
            `${MB_NES_MAX_SLOT.toLocaleString()} B (400.0 KB) max (+${over.toLocaleString()} B over limit).`
        );
    }

    const payload = new Uint8Array(totalLen);
    payload.fill(0xFF);

    for (let i = 0; i < prepared.length; i++) {
        const item = prepared[i];
        const entryOff = headerSize + i * 32;
        writeU32LE(payload, entryOff, offsets[i]);
        writeU32LE(payload, entryOff + 4, item.bytes.length);
        writeU32LE(payload, entryOff + 8, item.crc);
        payload.fill(0x00, entryOff + 12, entryOff + 32);
        for (let c = 0; c < item.name.length && c < 19; c++) {
            payload[entryOff + 12 + c] = item.name.charCodeAt(c) & 0x7F;
        }
        payload.set(item.bytes, offsets[i]);
    }

    const packCrc = crc32(payload.subarray(headerSize));
    writeU32LE(payload, 0, MB_NES_MAGIC_PACK);
    writeU32LE(payload, 4, prepared.length);
    writeU32LE(payload, 8, totalLen);
    writeU32LE(payload, 12, packCrc);

    const hex = binToIntelHex([
        [0x00000000, fw],
        [MB_NES_SLOT_ADDR, payload]
    ]);

    return {
        hex,
        firmwareBytes: fw.length,
        packBytes: totalLen,
        maxPackBytes: MB_NES_MAX_SLOT,
        freeBytes: MB_NES_MAX_SLOT - totalLen,
        games: prepared.map((item, i) => ({
            name: item.name,
            size: item.bytes.length,
            crc32: item.crc,
            offset: offsets[i]
        }))
    };
}
