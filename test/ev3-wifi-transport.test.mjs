// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {setImmediate as tick} from 'node:timers/promises';
import {importGuiDependency} from './helpers/bw-integrated.mjs';
import installEv3Wifi from '../overlay/scratch-gui/src/lib/ev3-wifi-transport.js';
import installExtensionConfirm from '../overlay/scratch-gui/src/lib/extension-confirm-hook.js';

const endpoint = {host: 'ev3.local'};
const command = (n = 1) => new Uint8Array([5, 0, n, 0, 0, 0, 0]);
const answer = n => [3, 0, n, 0, 2];
const fixture = (t, handlers = {}, runtime = new EventEmitter()) => {
    const calls = [];
    const win = new EventTarget();
    win.__TAURI__ = {core: {async invoke (name, args) {
        calls.push([name, args]);
        if (handlers[name]) return handlers[name](args);
        if (name === 'ev3_wifi_connect') return 'brick';
        if (name === 'ev3_wifi_exchange') return answer(args.frame[2]);
    }}};
    if (!runtime.confirmAsync) runtime.confirmAsync = async () => true;
    const remove = installEv3Wifi({runtime}, win);
    t.after(remove);
    return {runtime, win, remove, calls, open: () => runtime.openEv3Wifi(endpoint)};
};

test('real VM Wi-Fi blocks use the native confirmation, framed command and sensor reply', async t => {
    const VM = (await importGuiDependency('scratch-vm/src/virtual-machine.js')).default;
    const vm = new VM();
    t.after(() => vm.quit());
    installExtensionConfirm(vm);
    const {calls, win} = fixture(t, {
        'plugin:dialog|message': () => 'Ok',
        ev3_wifi_exchange: ({expectReply, frame}) =>
            expectReply ? [7, 0, frame[2], frame[3], 2, 0, 0, 128, 63] : []
    }, vm.runtime);
    const old = globalThis.window;
    t.after(() => {
        if (typeof old === 'undefined') delete globalThis.window;
        else globalThis.window = old;
    });
    await vm.extensionManager.loadProjectExtension('ev3comprehensive');
    globalThis.window = win;
    const block = (name, args = {}) => vm.runtime.getOpcodeFunction('ev3comprehensive_' + name)(args, {});
    await block('setMode', {MODE: 'wifi5555'});
    await block('connect', {PARAM: 'brick.local:5556#001653ABCDEF'});
    assert.equal(await block('isConnected'), true);
    await block('playTone', {FREQ: 440, DURATION: 100});
    assert.equal(await block('touchSensor', {PORT: '1'}), true);
    await block('disconnect');
    assert.equal(await block('isConnected'), false);
    assert.deepEqual(calls.map(([name]) => name), ['plugin:dialog|message', 'ev3_wifi_connect',
        'ev3_wifi_exchange', 'ev3_wifi_exchange', 'ev3_wifi_disconnect']);
    assert.match(calls[0][1].message, /brick\.local:5556/);
    assert.equal(calls[0][1].buttons, 'OkCancel');
    assert.deepEqual(calls[1][1], {host: 'brick.local', port: 5556, serial: '001653ABCDEF'});
    assert.deepEqual(calls.slice(2, 4).map(([, args]) =>
        [args.sessionId, args.expectReply, args.frame[4]]), [['brick', false, 128], ['brick', true, 0]]);
    assert.deepEqual(calls[4][1], {sessionId: 'brick'});
});

test('browser and custom runtime hooks stay intact', () => {
    const runtime = new EventEmitter();
    installEv3Wifi({runtime}, {})();
    assert.equal(runtime.openEv3Wifi, undefined);
    const custom = () => {};
    runtime.openEv3Wifi = custom;
    installEv3Wifi({runtime}, {__TAURI__: {core: {invoke () {}}}})();
    assert.equal(runtime.openEv3Wifi, custom);
});

test('only explicit permission can open a connection', async t => {
    const {calls, runtime, open} = fixture(t);
    for (const answer of [false, 'Ok', 1, null]) {
        runtime.confirmAsync = async () => answer;
        await assert.rejects(open().ready, /declined/);
    }
    for (const args of [{host: 'x\ny'}, {host: 'https://x'}, {host: 'x', port: 65536},
        {host: 'x', serial: 'bad\r'}]) {
        assert.throws(() => runtime.openEv3Wifi(args), /Invalid/);
    }
    assert.deepEqual(calls, []);
});

test('project switch while prompting prevents a late approval from opening TCP', async t => {
    const {runtime, open, calls} = fixture(t);
    let approve;
    runtime.confirmAsync = () => new Promise(resolve => { approve = resolve; });
    const handle = open();
    runtime.emit('PROJECT_LOADED');
    await assert.rejects(handle.ready, /closed/);
    approve(true);
    await tick();
    assert.deepEqual(calls, []);
});

test('late native connection releases its own ID without closing the replacement', async t => {
    let finish;
    const {open, calls} = fixture(t, {
        ev3_wifi_connect: () => finish ? 'second' : new Promise(resolve => { finish = resolve; })
    });
    const first = open();
    await tick();
    const next = open();
    await assert.rejects(first.ready, /closed/);
    await next.ready;
    finish('first');
    await tick();
    await next.exchange(command());
    assert.deepEqual(calls[2], ['ev3_wifi_disconnect', {sessionId: 'first'}]);
    assert.equal(calls[3][1].sessionId, 'second');
});

test('parallel scripts preserve bytes and ordering while the first reply is in flight', async t => {
    let release;
    const {open, calls} = fixture(t, {
        ev3_wifi_exchange: ({frame}) => frame[2] === 1 ?
            new Promise(resolve => { release = resolve; }) : answer(frame[2])
    });
    const handle = open();
    await handle.ready;
    const first = handle.exchange(command());
    const frame = command(2);
    const second = handle.exchange(frame);
    frame[2] = 3;
    await tick();
    assert.equal(calls.length, 2);
    release(answer(1));
    assert.deepEqual(Array.from(await first), answer(1));
    assert.deepEqual(Array.from(await second), answer(2));
});

for (const event of ['RUNTIME_DISPOSED', 'PROJECT_LOADED', 'pagehide', 'unmount']) {
    test(event + ' retires pending replies and queued writes exactly once', async t => {
        const {open, runtime, win, calls, remove} = fixture(t, {ev3_wifi_exchange: () => new Promise(() => {})});
        const handle = open();
        await handle.ready;
        const results = Promise.allSettled([handle.exchange(command()), handle.exchange(command(2))]);
        await tick();
        if (event === 'unmount') remove();
        else if (event === 'pagehide') win.dispatchEvent(new Event('pagehide'));
        else runtime.emit(event);
        for (const result of await results) assert.match(result.reason.message, /closed/);
        await handle.close();
        remove();
        assert.deepEqual(calls.map(([name]) => name), ['ev3_wifi_connect', 'ev3_wifi_exchange', 'ev3_wifi_disconnect']);
        assert.equal(runtime.openEv3Wifi, undefined);
        assert.equal(runtime.listenerCount('PROJECT_LOADED'), 0);
    });
}

test('bad length or oversized outbound frame is never sent', async t => {
    const {open, calls} = fixture(t);
    const handle = open();
    await handle.ready;
    for (const bad of [[3, 0], [4, 0, 1, 0, 0], [3, 0, 257, 0, 0], new Uint8Array(1025)]) {
        await assert.rejects(handle.exchange(bad), /Invalid/);
    }
    assert.equal(calls.length, 1);
});

for (const [why, reply] of [['length', [2, 0, 1, 0, 2]], ['counter', answer(3)],
    ['type', [3, 0, 1, 0, 0]], ['I/O', null]]) {
    test('bad ' + why + ' retires the stream before the next write', async t => {
        const {open, calls} = fixture(t, {ev3_wifi_exchange: () => {
            if (!reply) throw new Error('IO failure');
            return reply;
        }});
        const handle = open();
        await handle.ready;
        const results = await Promise.allSettled([handle.exchange(command()), handle.exchange(command(2))]);
        assert.deepEqual(results.map(item => item.status), ['rejected', 'rejected']);
        assert.deepEqual(calls.map(([name]) => name), ['ev3_wifi_connect', 'ev3_wifi_exchange', 'ev3_wifi_disconnect']);
    });
}

test('the command backlog is bounded and closes without sending stale motor commands', async t => {
    const {open, calls} = fixture(t);
    const handle = open();
    await handle.ready;
    const queued = Array.from({length: 65}, (_, index) => handle.exchange(command(index)));
    const results = await Promise.allSettled(queued);
    assert.ok(results.every(item => item.status === 'rejected'));
    assert.match(results.at(-1).reason.message, /queue full/);
    assert.deepEqual(calls.map(([name]) => name), ['ev3_wifi_connect', 'ev3_wifi_disconnect']);
});

test('raw TCP host exchanges a real loopback handshake and fragmented EV3 sensor reply',
    {timeout: 10000}, async t => {
        const {once} = await import('node:events');
        const {createServer, createConnection} = await import('node:net');
        const {loadExtensionClass} = await import('./helpers/bw-extensions.mjs');
        const server = createServer();
        const sockets = new Set();
        t.after(() => {
            for (const socket of sockets) socket.destroy();
            server.close();
        });
        server.listen(0, '127.0.0.1');
        await once(server, 'listening');
        const runtime = new EventEmitter();
        runtime.openTcpSocket = async (host, port) => {
            const socket = createConnection({host, port});
            sockets.add(socket);
            await once(socket, 'connect');
            return {
                onData: fn => socket.on('data', fn),
                onClose: fn => socket.on('close', fn),
                write: data => socket.write(data),
                close: () => socket.destroy()
            };
        };
        const Extension = loadExtensionClass('ev3comprehensive');
        const brick = new Extension(runtime);
        await brick.setMode({MODE: 'wifi5555'});
        const connection = once(server, 'connection');
        const opening = brick.connect({PARAM: '127.0.0.1:' + server.address().port + '#001653123456'});
        const [peer] = await connection;
        sockets.add(peer);
        const received = peer.iterator({destroyOnReturn: false});
        let buffer = Buffer.alloc(0);
        const read = async count => {
            while (buffer.length < count) {
                const {done, value} = await received.next();
                assert.equal(done, false);
                buffer = Buffer.concat([buffer, value]);
            }
            const result = buffer.subarray(0, count);
            buffer = buffer.subarray(count);
            return result;
        };
        const expected = 'GET /target?sn=001653123456 VMTP1.0\r\nProtocol: EV3\r\n\r\n';
        assert.equal((await read(expected.length)).toString(), expected);
        peer.write('Acce');
        assert.equal(await opening, true);
        const sensor = brick.touchSensor({PORT: '1'});
        const header = await read(2);
        const body = await read(header.readUInt16LE());
        assert.deepEqual([...body.subarray(2, 5)], [0, 4, 0]);
        peer.write(Buffer.concat([Buffer.from('pt:EV340\r\n\r\n'), Buffer.from([7, 0, body[0]])]));
        await tick();
        peer.write(Buffer.from([body[1], 2, 0, 0, 128, 63]));
        assert.equal(await sensor, true);
        await brick.disconnect();
        assert.equal(brick.isConnected(), false);
    });
