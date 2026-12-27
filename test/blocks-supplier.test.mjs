// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {ROOT, bundleSource} from '../scripts/spike/bundled-upstream.mjs';
import {loadExtensionClass, stubRuntime} from './helpers/bw-extensions.mjs';
import {importGuiDependency} from './helpers/bw-integrated.mjs';

test('saved projects resolve Power Functions by built-in ID even with an obsolete URL', async t => {
    const VM = (await importGuiDependency('scratch-vm/src/virtual-machine.js')).default;
    const vm = new VM();
    t.after(() => vm.quit());
    const manager = vm.extensionManager;
    assert.equal(manager.isExtensionLoaded('powerfunctions'), false);
    await manager.loadProjectExtension('powerfunctions', 'https://example.invalid/old.js');
    assert.equal(manager.isExtensionLoaded('powerfunctions'), true);
    assert.equal(manager.galleryURLForLoadedExtension('powerfunctions'), null);
    for (const opcode of ['connect', 'pfBrake', 'mk4StopAll', 'mk6StopAll', 'rf24Send']) {
        assert.equal(typeof vm.runtime.getOpcodeFunction('powerfunctions_' + opcode), 'function', opcode);
    }
});

test('Power Functions loads through the shipped adapter and emits IR bridge frames', async () => {
    const Extension = loadExtensionClass('powerfunctions');
    const bridge = new Extension(stubRuntime());
    const info = bridge.getInfo();
    assert.equal(info.id, 'powerfunctions');
    for (const {opcode} of info.blocks.filter(block => block.opcode)) {
        assert.equal(typeof bridge[opcode], 'function', opcode);
    }
    const writes = [];
    const service = {
        async getCharacteristic (uuid) {
            if (!uuid.startsWith('6e400002')) throw new Error('optional characteristic unavailable');
            return {writeValue: bytes => writes.push(Array.from(bytes))};
        }
    };
    const gatt = {
        connected: false,
        async connect () {
            this.connected = true;
            return {getPrimaryService: async () => service};
        },
        disconnect () { this.connected = false; }
    };
    await bridge.connect({device: {gatt}});
    assert.equal(bridge.isConnected(), true);
    await bridge.pfSinglePwm({CHANNEL: '1', OUTPUT: 'red', POWER: 100});
    await bridge.pfBrake({CHANNEL: '1', OUTPUT: 'red'});
    bridge.disconnect();
    await bridge.mk4Connect();
    assert.equal(gatt.connected, false);
    assert.deepEqual(writes, [[0xa5, 5, 4, 0x7c], [0xa5, 5, 0x84, 0x8b]]);
});

test('vendor --check rejects a changed carrier or receipt without rewriting either', t => {
    const dir = mkdtempSync(join(tmpdir(), 'blocks-check-'));
    t.after(() => rmSync(dir, {recursive: true, force: true}));
    const pins = 'overlay/scratch-vm/src/extension-support/bundled-upstream-pins.json';
    const carrier = 'overlay/scratch-vm/src/extensions/crispstrobe/powerfunctions/index.js';
    const script = 'scripts/spike/vendor-bundles.mjs';
    for (const file of [script, 'scripts/spike/bundled-upstream.mjs', 'scripts/lib/arrays-carrier.mjs',
        'vendor-pins.json', pins, carrier]) {
        mkdirSync(dirname(join(dir, file)), {recursive: true});
        copyFileSync(join(ROOT, file), join(dir, file));
    }
    writeFileSync(join(dir, 'source.js'), bundleSource('powerfunctions'));
    writeFileSync(join(dir, 'fixture.mjs'), `
        import {readFileSync} from 'node:fs';
        globalThis.fetch = async () => new Response(readFileSync('source.js'));
    `);
    const check = () => spawnSync(process.execPath, ['--import', './fixture.mjs', script,
        '--check', '--only', 'powerfunctions'], {cwd: dir, encoding: 'utf8'});
    const good = check();
    assert.equal(good.status, 0, good.stderr);
    const original = readFileSync(join(dir, carrier), 'utf8');
    const modified = original + '// changed carrier';
    writeFileSync(join(dir, carrier), modified);
    const badCarrier = check();
    assert.equal(badCarrier.status, 1);
    assert.match(badCarrier.stderr, /shipped bundle differs/);
    assert.equal(readFileSync(join(dir, carrier), 'utf8'), modified);
    writeFileSync(join(dir, carrier), original);
    const receipt = JSON.parse(readFileSync(join(dir, pins), 'utf8'));
    receipt.files.powerfunctions.bytes++;
    writeFileSync(join(dir, pins), JSON.stringify(receipt));
    const badPin = check();
    assert.equal(badPin.status, 1);
    assert.match(badPin.stderr, /recorded upstream pin differs/);
    assert.equal(readFileSync(join(dir, pins), 'utf8'), JSON.stringify(receipt));
});

test('Disconnect blocks cancel pending EV3, NXT and RCX device selection in the VM', async t => {
    const VM = (await importGuiDependency('scratch-vm/src/virtual-machine.js')).default;
    const vm = new VM();
    t.after(() => vm.quit());
    const previous = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
    t.after(() => {
        if (previous) Object.defineProperty(globalThis, 'navigator', previous);
        else delete globalThis.navigator;
    });
    let choose;
    let connections = 0;
    const bluetooth = {requestDevice: () => new Promise(resolve => { choose = resolve; })};
    Object.defineProperty(globalThis, 'navigator', {configurable: true, value: {language: 'en', bluetooth}});
    for (const [id, mode, connect, stop, status] of [
        ['ev3comprehensive', 'setMode', 'connect', 'disconnect', 'isConnected'],
        ['legonxt', 'setConnectionMode', 'connect', 'disconnect', 'isConnected'],
        ['legorcx', null, 'connectBridge', 'disconnectBridge', 'isBridgeConnected']
    ]) {
        await vm.extensionManager.loadExtensionURL(id);
        const block = (name, args = {}) => vm.runtime.getOpcodeFunction(id + '_' + name)(args);
        if (mode) await block(mode, {MODE: 'esp32ble'});
        choose = null;
        const pending = block(connect, {PARAM: ''});
        assert.equal(typeof choose, 'function', id + ' requested a device');
        await block(stop);
        choose({gatt: {connect () { connections++; throw new Error('cancelled device opened'); }}});
        await pending;
        assert.equal(connections, 0, id);
        assert.equal(await block(status), false, id);
    }
});
