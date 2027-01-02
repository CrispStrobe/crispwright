// SPDX-License-Identifier: MIT
// Pure-JS BBC micro:bit v2 + ELECFREAKS EF08282 C64 (.PRG / .CRT) .hex builder
// Produces byte-for-byte identical Intel HEX output to firmware/microbit_v2/pack_hex.py.

export const MB_C64_SLOT_ADDR = 0x00028000;
export const MB_C64_MAX_SLOT  = 0x00080000 - MB_C64_SLOT_ADDR; // 360,448 bytes (352 KB)
export const MB_C64_MAGIC_PRG = 0x4752504D; // "MPRG"
export const MB_C64_MAGIC_CRT = 0x5452434D; // "MCRT"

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

const CRT_MAGIC = new TextEncoder().encode('C64 CARTRIDGE   ');

export function isCrtBytes(bytes, filename = '') {
    if (String(filename).toLowerCase().endsWith('.crt')) return true;
    if (bytes.length < 16) return false;
    for (let i = 0; i < 16; i++) {
        if (bytes[i] !== CRT_MAGIC[i]) return false;
    }
    return true;
}

/**
 * Pack a C64 .PRG or .CRT file with the CrispC64 micro:bit v2 firmware binary
 * into an Intel HEX string ready to drag onto the MICROBIT USB drive.
 */
export function packMicrobitC64Hex(firmwareBin, mediaBytes, filename = 'game.prg') {
    const fw = firmwareBin instanceof Uint8Array ? firmwareBin : new Uint8Array(firmwareBin);
    const media = mediaBytes instanceof Uint8Array ? mediaBytes : new Uint8Array(mediaBytes);
    if (!fw.length || fw.length > MB_C64_SLOT_ADDR) {
        throw new Error(`Firmware binary (${fw.length} B) exceeds firmware slot (${MB_C64_SLOT_ADDR} B).`);
    }
    if (media.length < 3 || media.length + 16 > MB_C64_MAX_SLOT) {
        throw new Error(`Media size invalid (${media.length} B; max ${MB_C64_MAX_SLOT - 16} B).`);
    }
    const kind = isCrtBytes(media, filename) ? 'crt' : 'prg';
    const magic = kind === 'crt' ? MB_C64_MAGIC_CRT : MB_C64_MAGIC_PRG;
    const payload = new Uint8Array(16 + media.length);
    writeU32LE(payload, 0, magic);
    writeU32LE(payload, 4, media.length);
    writeU32LE(payload, 8, 0);
    writeU32LE(payload, 12, crc32(media));
    payload.set(media, 16);

    const hex = binToIntelHex([
        [0x00000000, fw],
        [MB_C64_SLOT_ADDR, payload]
    ]);
    return {
        hex,
        kind,
        firmwareBytes: fw.length,
        mediaBytes: media.length,
        maxMediaBytes: MB_C64_MAX_SLOT - 16,
        crc32: crc32(media)
    };
}
