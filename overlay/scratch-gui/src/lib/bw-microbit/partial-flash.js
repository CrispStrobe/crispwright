import {crc32} from '../spike-nuttx/upload-protocol.js';

// micro:bit V2 CODAL partial-flashing service. Flash addresses and program
// hashes are obtained from the board before issuing any erase/write command.
export const PARTIAL_SERVICE = 'e97dd91d-251d-470a-a062-fa1922dfa9a8';
export const PARTIAL_CHARACTERISTIC = 'e97d3b10-251d-470a-a062-fa1922dfa9a8';
export const DEVICE_INFO = '0000180a-0000-1000-8000-00805f9b34fb';
const MODEL_NUMBER = '00002a24-0000-1000-8000-00805f9b34fb';
const PAGE = 0x1000;
const APP_START = 0x1c000;
const APP_LIMIT = 0x73000;
const BLOCK = 64;
const PXT_MAGIC = Uint8Array.of(0x70, 0x8e, 0x3b, 0x92, 0xc6, 0x15, 0xa8, 0x41,
    0xc4, 0x98, 0x66, 0xc9, 0x75, 0xee, 0x51, 0x97);
const equal = (a, b) => a.length === b.length && a.every((byte, i) => byte === b[i]);
const padded = bytes => bytes.every(byte => byte === 0xff);

function* validatedRecords (text) {
    let eof = false;
    for (const raw of text.split(/\r?\n/)) {
        const line = raw.trim();
        if (!line) continue;
        if (eof || !/^:(?:[\da-f]{2}){5,260}$/i.test(line)) throw new Error('Invalid Intel HEX record.');
        const bytes = Uint8Array.from(line.slice(1).match(/../g), hex => parseInt(hex, 16));
        const [length, hi, lo, type] = bytes;
        const offset = (hi << 8) | lo;
        if (length !== bytes.length - 5 || bytes.reduce((sum, byte) => sum + byte, 0) % 256) {
            throw new Error('Intel HEX checksum or record length is invalid.');
        }
        eof = type === 1 && length === 0 && offset === 0;
        yield {bytes, length, offset, type};
    }
    if (!eof) throw new Error('Intel HEX is missing its end record.');
}

export function validateUniversalHex (text) {
    // Splitting the board variants re-encodes data records, so check the
    // original checksums before the library has a chance to replace them.
    for (const {type} of validatedRecords(text)) {
        if (type > 5 && (type < 0x0a || type > 0x0e)) throw new Error('Unsupported Universal HEX record.');
    }
}

export function readFlashImage (text) {
    const data = new Uint8Array(APP_LIMIT).fill(0xff);
    const present = new Uint8Array(APP_LIMIT);
    let upper = 0;
    for (const {bytes, length, offset, type} of validatedRecords(text)) {
        if (type === 0x00 && offset + length <= 0x10000) {
            for (let i = 0; i < length; i++) {
                const addr = upper + offset + i;
                if (addr >= APP_LIMIT) break;
                const byte = bytes[4 + i];
                if (present[addr] && data[addr] !== byte) throw new Error('Intel HEX contains conflicting data.');
                data[addr] = byte;
                present[addr] = 1;
            }
        } else if (type === 0x01 && length === 0 && offset === 0) {
            continue;
        } else if ((type === 0x02 || type === 0x04) && length === 2 && offset === 0) {
            upper = ((bytes[4] << 8) | bytes[5]) * (type === 0x02 ? 16 : 0x10000);
        } else if ((type !== 0x03 && type !== 0x05) || length !== 4 || offset !== 0) {
            throw new Error('Unsupported Intel HEX record.');
        }
    }
    return {data, present};
}

const rangeEquals = (a, b) => a.start === b.start && a.end === b.end;
const hashUsable = hash => hash.some(byte => byte !== 0) && !padded(hash);
const incompatible = () => new Error(
    'This HEX and the micro:bit have different runtimes or flash layouts. Install the matching firmware over USB first.'
);

function pythonRuntimeHash (data, address, hashType) {
    if (hashType === 1) return data.subarray(address, address + 8);
    if (hashType !== 2) throw incompatible();
    const pointer = new DataView(data.buffer).getUint32(address, true);
    if (pointer < APP_START || pointer + 100 > APP_LIMIT) throw incompatible();
    const end = data.subarray(pointer, pointer + 100).indexOf(0);
    if (end < 1) throw incompatible();
    const hash = new Uint8Array(8);
    new DataView(hash.buffer).setUint32(0, crc32(data.subarray(pointer, pointer + end)), true);
    return hash;
}

export function preparePartialImage ({data, present}) {
    const view = new DataView(data.buffer);
    for (let page = APP_START + PAGE; page < APP_LIMIT; page += PAGE) {
        if (equal(data.subarray(page, page + 16), PXT_MAGIC) && present.subarray(page, page + 32).every(Boolean)) {
            const runtimeHash = data.subarray(page + 16, page + 24);
            const appHash = data.subarray(page + 24, page + 32);
            if (!hashUsable(runtimeHash) || !hashUsable(appHash)) throw incompatible();
            return {kind: 'makecode', start: page, runtimeHash, appHash, data, present};
        }
        // MicroPython's memory-region table ends immediately before a page
        // boundary and describes the runtime and filesystem separately.
        if (view.getUint32(page - 16, true) !== 0x597f30fe ||
            view.getUint32(page - 4, true) !== 0xc1b1d79d) continue;
        const count = data[page - 8];
        if (count < 2 || count > 3) throw incompatible();
        const regions = new Map();
        for (let index = 0; index < count; index++) {
            const offset = page - 32 - index * 16;
            const id = data[offset];
            const start = view.getUint16(offset + 2, true) * PAGE;
            const end = start + view.getUint32(offset + 4, true);
            regions.set(id, {start, end, offset});
        }
        const runtime = regions.get(2);
        const fs = regions.get(3);
        if (!runtime || !fs || runtime.start < APP_START || runtime.end <= runtime.start ||
            runtime.end > fs.start || page > fs.start || fs.end > APP_LIMIT ||
            fs.end <= fs.start || fs.end % PAGE) throw incompatible();
        const runtimeHash = pythonRuntimeHash(data, runtime.offset + 8, data[runtime.offset + 1]);
        if (!hashUsable(runtimeHash) || !present.subarray(fs.start, fs.end).some(Boolean)) throw incompatible();
        return {kind: 'micropython', start: fs.start, runtime, fs, runtimeHash, data, present};
    }
    throw new Error('Choose a micro:bit V2 MakeCode or MicroPython HEX with partial-flashing support.');
}

function writableRange (image, runtime, program) {
    if (!hashUsable(runtime.hash) || !equal(runtime.hash, image.runtimeHash) ||
        runtime.start < APP_START || runtime.start >= runtime.end || runtime.end > program.start ||
        program.start !== image.start || program.start % PAGE || program.end % PAGE ||
        program.end > APP_LIMIT || program.end <= program.start) throw incompatible();
    if (image.kind === 'micropython') {
        if (!rangeEquals(image.fs, program) || !rangeEquals(image.runtime, runtime)) throw incompatible();
        return {end: program.end, unchanged: false};
    }
    if (!hashUsable(program.hash)) throw incompatible();
    const last = image.present.lastIndexOf(1, program.end - 1);
    return {end: Math.ceil((last + 1) / BLOCK) * BLOCK, unchanged: equal(program.hash, image.appHash)};
}

// Subscribe before sending the request, including the first packet of each
// batch, since CODAL can report a missing packet before the fourth write.
function exchange (device, characteristic, matches, send) {
    let dispose;
    const reply = new Promise((resolve, reject) => {
        const receive = () => {
            const value = characteristic.value;
            const bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
            if (matches(bytes)) resolve(Uint8Array.from(bytes));
        };
        const disconnected = () => reject(new Error('The micro:bit disconnected during the transfer.'));
        const timer = setTimeout(() => reject(new Error('The micro:bit did not acknowledge the transfer.')), 8000);
        dispose = () => {
            clearTimeout(timer);
            characteristic.removeEventListener('characteristicvaluechanged', receive);
            device.removeEventListener('gattserverdisconnected', disconnected);
        };
        characteristic.addEventListener('characteristicvaluechanged', receive);
        device.addEventListener('gattserverdisconnected', disconnected);
    });
    const sending = Promise.resolve().then(send);
    // Keep ownership of pending writes even after a timeout or disconnect.
    return Promise.all([reply, sending]).then(([bytes]) => bytes).catch(async error => {
        await sending.catch(() => {});
        throw error;
    }).finally(dispose);
}

const readRegion = async (device, characteristic, region) => {
    const bytes = await exchange(device, characteristic, value => value[0] === 0 && value[1] === region,
        () => characteristic.writeValueWithoutResponse(Uint8Array.of(0, region)));
    if (bytes.length !== 18) throw incompatible();
    const view = new DataView(bytes.buffer);
    return {start: view.getUint32(2), end: view.getUint32(6), hash: bytes.subarray(10)};
};

async function reboot (device, characteristic, command) {
    let dispose;
    const disconnected = new Promise((resolve, reject) => {
        const onDisconnect = () => resolve();
        const timer = setTimeout(() => reject(new Error('The transfer finished, but the micro:bit did not restart.')), 8000);
        dispose = () => {
            clearTimeout(timer);
            device.removeEventListener('gattserverdisconnected', onDisconnect);
        };
        device.addEventListener('gattserverdisconnected', onDisconnect);
    });
    try {
        await Promise.all([disconnected, characteristic.writeValueWithoutResponse(command)]);
    } finally {
        dispose();
    }
}

export async function flashPartialImage (device, image, {onProgress = () => {}, beforeWrite = () => true} = {}) {
    try {
        const server = await device.gatt.connect();
        const info = await server.getPrimaryService(DEVICE_INFO);
        const model = await (await info.getCharacteristic(MODEL_NUMBER)).readValue();
        if (!/^BBC micro:bit v2\b/i.test(new TextDecoder().decode(model))) {
            throw new Error('This Bluetooth transfer requires a micro:bit V2.');
        }
        let service;
        try {
            service = await server.getPrimaryService(PARTIAL_SERVICE);
        } catch (error) {
            if (error.name !== 'NotFoundError') throw error;
            throw new Error('The micro:bit does not advertise partial flashing. Enter pairing mode or install compatible firmware over USB.');
        }
        const characteristic = await service.getCharacteristic(PARTIAL_CHARACTERISTIC);
        await characteristic.startNotifications();
        const runtime = await readRegion(device, characteristic, 1);
        const program = await readRegion(device, characteristic, 2);
        const {end, unchanged} = writableRange(image, runtime, program);
        if (!beforeWrite()) return null;
        if (unchanged) {
            await reboot(device, characteristic, Uint8Array.of(0xff, 1));
            return {bytes: 0};
        }
        let sequence = 0;
        for (let addr = image.start; addr < end; addr += BLOCK) {
            const block = image.data.subarray(addr, addr + BLOCK);
            if (addr % PAGE && padded(block)) continue;
            let accepted = false;
            for (let attempt = 0; attempt < 3 && !accepted; attempt++) {
                const ack = await exchange(device, characteristic, value =>
                    value[0] === 1 && (value[1] === 0xff || value[1] === 0xaa), async () => {
                    for (let part = 0; part < 4; part++) {
                        const payload = new Uint8Array(20);
                        payload[0] = 1;
                        new DataView(payload.buffer).setUint16(1, part ? addr >>> 16 : addr & 0xffff);
                        payload[3] = sequence++;
                        payload.set(block.subarray(part * 16, (part + 1) * 16), 4);
                        await characteristic.writeValueWithoutResponse(payload);
                    }
                });
                accepted = ack[1] === 0xff;
            }
            if (!accepted) throw new Error('The micro:bit repeatedly requested the same flash block.');
            onProgress((addr + BLOCK - image.start) / (end - image.start));
        }
        // An end packet triggers a reboot. Only report the transport result:
        // the disconnect itself cannot prove the new program executed.
        await reboot(device, characteristic, Uint8Array.of(2));
        return {bytes: end - image.start};
    } finally {
        device.gatt.disconnect();
    }
}
