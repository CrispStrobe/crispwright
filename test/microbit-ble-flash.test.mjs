import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';

import * as partialFlash from '../overlay/scratch-gui/src/lib/bw-microbit/partial-flash.js';
import {balancedFrom} from './helpers/js-scope.mjs';

const {DEVICE_INFO, PARTIAL_SERVICE, preparePartialImage, readFlashImage, flashPartialImage} = partialFlash;

const record = (address, type, data = []) => {
    const bytes = [data.length, address >>> 8, address & 0xff, type, ...data];
    bytes.push(-bytes.reduce((sum, byte) => sum + byte, 0) & 0xff);
    return `:${Buffer.from(bytes).toString('hex')}`;
};

const runtimeHash = [1, 2, 3, 4, 5, 6, 7, 8];
const appHash = [8, 7, 6, 5, 4, 3, 2, 1];
const magic = Buffer.from('708e3b92c615a841c49866c975ee5197', 'hex');
const appStart = 0x2a000;
const appEnd = 0x73000;
const makeCodeHex = (hash = appHash) => [
    record(0, 4, [0, 2]),
    record(0xa000, 0, [...magic, ...runtimeHash, ...hash]),
    record(0xa040, 0, [0xef]),
    record(0, 1)
].join('\n');
const makeCodeImage = hash => preparePartialImage(readFlashImage(makeCodeHex(hash)));

function pythonImage () {
    const runtimeStart = 0x1c000;
    const runtimeEnd = 0x66a4c;
    const fsStart = 0x6d000;
    const footer = Buffer.alloc(48);
    footer[0] = 3;
    footer.writeUInt16LE(fsStart / 4096, 2);
    footer.writeUInt32LE(appEnd - fsStart, 4);
    footer[16] = 2;
    footer[17] = 1;
    footer.writeUInt16LE(runtimeStart / 4096, 18);
    footer.writeUInt32LE(runtimeEnd - runtimeStart, 20);
    footer.set(runtimeHash, 24);
    footer.writeUInt32LE(0x597f30fe, 32);
    footer[40] = 2;
    footer.writeUInt32LE(0xc1b1d79d, 44);
    const hex = [record(0, 4, [0, 6]), record(0x7fd0, 0, footer),
        record(0xd000, 0, [0xfe, 0, 7, ...Buffer.from('main.py')]), record(0, 1)].join('\n');
    return preparePartialImage(readFlashImage(hex));
}

function simulatedBoard ({runtime, program, model = 'BBC micro:bit V2', retransmit = false} = {}) {
    const device = new EventTarget();
    const packets = [];
    let retried = !retransmit;
    const characteristic = new EventTarget();
    const notify = bytes => {
        characteristic.value = new DataView(bytes.buffer);
        characteristic.dispatchEvent(new Event('characteristicvaluechanged'));
    };
    characteristic.startNotifications = async () => {};
    characteristic.writeValueWithoutResponse = async packet => {
        packets.push(packet);
        if (packet[0] === 0) {
            const region = packet[1] === 1 ? runtime : program;
            const reply = new Uint8Array(18);
            const view = new DataView(reply.buffer);
            reply.set(packet);
            view.setUint32(2, region.start);
            view.setUint32(6, region.end);
            reply.set(region.hash, 10);
            notify(reply);
        } else if (packet[0] === 1 && !retried && packet[3] % 4 === 1) {
            retried = true;
            notify(Uint8Array.of(1, 0xaa));
        } else if (packet[0] === 1 && packet[3] % 4 === 3 && (!retransmit || packet[3] !== 3)) {
            notify(Uint8Array.of(1, 0xff));
        } else if (packet[0] === 2 || packet[0] === 0xff) {
            await Promise.resolve();
            device.dispatchEvent(new Event('gattserverdisconnected'));
        }
    };
    device.gatt = {
        connect: async () => device.gatt,
        disconnect: () => { device.closed = true; },
        getPrimaryService: async uuid => ({
            getCharacteristic: async () => {
                if (uuid === DEVICE_INFO) {
                    return {readValue: async () => new TextEncoder().encode(model)};
                }
                assert.equal(uuid, PARTIAL_SERVICE);
                return characteristic;
            }
        })
    };
    return {device, packets};
}

const boardOptions = {
    runtime: {start: 0x1c000, end: 0x29f00, hash: runtimeHash},
    program: {start: appStart, end: appEnd, hash: appHash}
};

test('transfer and retry MakeCode blocks, then transfer a second program on a new connection', async () => {
    for (const [hash, retransmit] of [[[2, ...appHash.slice(1)], true], [[3, ...appHash.slice(1)], false]]) {
        const {device, packets} = simulatedBoard({...boardOptions, retransmit});
        const progress = [];
        assert.deepEqual(await flashPartialImage(device, makeCodeImage(hash), {
            onProgress: fraction => progress.push(fraction)
        }), {bytes: 128});
        const writes = packets.filter(packet => packet[0] === 1);
        assert.equal(writes.length, retransmit ? 12 : 8);
        assert.deepEqual(writes.map(packet => packet[3]), writes.map((packet, index) => index));
        assert.deepEqual([...writes[0].subarray(1, 3)], [0xa0, 0]);
        assert.deepEqual([...writes[1].subarray(1, 3)], [0, 2]);
        assert.equal(writes.at(-4)[4], 0xef);
        assert.deepEqual(progress, [0.5, 1]);
        assert.deepEqual([...packets.at(-1)], [2]);
        assert.equal(device.closed, true);
    }
});

test('same MakeCode program restarts without sending flash data', async () => {
    const {device, packets} = simulatedBoard(boardOptions);
    assert.deepEqual(await flashPartialImage(device, makeCodeImage()), {bytes: 0});
    assert.deepEqual(packets.map(packet => [...packet]), [[0, 1], [0, 2], [0xff, 1]]);
});

test('require V2, matching runtime and writable bounds before data writes', async () => {
    for (const change of [
        {model: 'BBC micro:bit'},
        {runtime: {...boardOptions.runtime, hash: appHash}},
        {program: {...boardOptions.program, end: 0x74000}},
        {program: {...boardOptions.program, start: appStart + 0x1000}}
    ]) {
        const {device, packets} = simulatedBoard({...boardOptions, ...change});
        await assert.rejects(() => flashPartialImage(device, makeCodeImage()), /requires a micro:bit V2|flash layouts/);
        assert.equal(packets.some(packet => packet[0] !== 0), false);
        assert.equal(device.closed, true);
    }
});

test('a replaced editor operation releases the board before the first write', async () => {
    const {device, packets} = simulatedBoard(boardOptions);
    assert.equal(await flashPartialImage(device, makeCodeImage(), {beforeWrite: () => false}), null);
    assert.deepEqual(packets.map(packet => [...packet]), [[0, 1], [0, 2]]);
    assert.equal(device.closed, true);
});

test('write MicroPython filesystem pages only', async () => {
    const image = pythonImage();
    const {device, packets} = simulatedBoard({
        runtime: {...image.runtime, hash: runtimeHash},
        program: {...image.fs, hash: new Uint8Array(8)}
    });
    assert.equal(image.kind, 'micropython');
    assert.deepEqual(await flashPartialImage(device, image), {bytes: 0x6000});
    const writes = packets.filter(packet => packet[0] === 1);
    assert.equal(writes.length, 6 * 4);
    const offsets = writes.filter((_, i) => i % 4 === 0).map((low, i) => {
        const high = writes[i * 4 + 1];
        return (high[1] << 24) | (high[2] << 16) | (low[1] << 8) | low[2];
    });
    assert.deepEqual(offsets, [0x6d000, 0x6e000, 0x6f000, 0x70000, 0x71000, 0x72000]);
});

test('reject corrupted, overlapping, truncated and bare-metal Intel HEX', () => {
    assert.throws(() => readFlashImage(makeCodeHex().replace(':020000040002f8', ':02000004000200')), /checksum/);
    assert.throws(() => readFlashImage([record(0, 0, [5]), record(0, 0, [6]), record(0, 1)].join('\n')), /conflicting/);
    assert.throws(() => readFlashImage(record(0, 0, [4, 0, 0, 32])), /end record/);
    assert.throws(() => preparePartialImage(readFlashImage([record(0, 0, [4, 0, 0, 32]), record(0, 1)].join('\n'))),
        /partial-flashing support/);
});

const codeSource = file => readFileSync(new URL(
    `../overlay/scratch-gui/src/components/tw-pseudocode/${file}.jsx`, import.meta.url), 'utf8');
const importer = codeSource('pseudocode-importer');
const actions = codeSource('pseudocode-importer-actions');
const methodBody = (source, signature) => {
    const start = source.indexOf(signature);
    assert.ok(start >= 0);
    return balancedFrom(source, start + signature.length, '{', '}', signature);
};

function codeEditor ({hex, requestDevice}) {
    const action = 'async flashMicrobitHexViaBluetooth (hex, build)';
    const writer = 'async writeFirmwareWhenAvailable (build, write)';
    const modules = new Map([
        ['@microbit/microbit-universal-hex', {isUniversalHex: () => false}],
        ['../../lib/bw-microbit/partial-flash.js', partialFlash]
    ]);
    const activeActions = new Function('load', 'navigator', `return {
        ${action} ${methodBody(actions, action).replaceAll('await import(', 'await load(')},
        ${writer} ${methodBody(actions, writer)}
    };`)(name => Promise.resolve(modules.get(name)), {bluetooth: {requestDevice}});
    const signature = 'async flashMicrobitHexViaBluetooth ()';
    const build = 'beginCodeBuild (readSource, {running = false, allowLanguageSwitch = false} = {})';
    const pick = '_askForFirmware (build, {forBluetooth = false} = {})';
    const input = {
        files: hex === null ? [] : [{name: 'program.hex', size: hex.length, text: hex}],
        click () { queueMicrotask(() => this.files.length ? this.onchange() : this.oncancel()); }
    };
    class Reader {
        readAsText (file) {
            this.result = file.text;
            this.onload();
        }
    }
    const invoke = (component, method, args) => activeActions[method].apply(component, args);
    return Object.assign(new Function('document', 'FileReader', 'importerAction', `return {
        ${signature} ${methodBody(importer, signature)},
        ${build} ${methodBody(importer, build)},
        ${pick} ${methodBody(importer, pick)},
        ${writer} ${methodBody(actions, writer)},
        currentDevice () { return 'microbit'; },
        setState (update) { Object.assign(this.state, update); }
    };`)({createElement: () => input}, Reader, invoke), {
        state: {},
        props: {vm: {runtime: {}}},
        L: {
            microbitBluetoothPick: 'pick',
            microbitBluetoothCheck: 'check',
            microbitBluetoothProgress: percent => String(percent),
            microbitBluetoothDone: 'done',
            flashFail: message => message
        }
    });
}

test('the Code editor sends a HEX selected in Files through the Bluetooth chooser', async () => {
    const {device, packets} = simulatedBoard(boardOptions);
    const editor = codeEditor({hex: makeCodeHex([2, ...appHash.slice(1)]),
        requestDevice: async options => {
            assert.ok(options.optionalServices.includes(PARTIAL_SERVICE));
            return device;
        }});
    await editor.flashMicrobitHexViaBluetooth();
    assert.equal(editor.state.busy, false);
    assert.equal(editor.state.status, 'done');
    assert.equal(packets.at(-1)[0], 2);
});

test('the Code editor releases a cancelled Files picker and rejects malformed HEX before discovery', async () => {
    const requestDevice = () => assert.fail('invalid or absent HEX should never open Bluetooth discovery');
    const cancelled = codeEditor({hex: null, requestDevice});
    await cancelled.flashMicrobitHexViaBluetooth();
    assert.equal(cancelled.state.busy, false);
    const invalid = codeEditor({hex: ':02000004000200\n:00000001ff', requestDevice});
    await invalid.flashMicrobitHexViaBluetooth();
    assert.equal(invalid.state.busy, false);
    assert.match(invalid.state.status, /checksum/);
});
