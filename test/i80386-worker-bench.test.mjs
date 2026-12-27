import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as drain} from 'node:timers/promises';
import {createWorkerBench} from '../overlay/scratch-gui/src/lib/bw-debug/i80386-worker-bench.js';
import {localFreedosVgaMachine} from '../overlay/scratch-gui/src/lib/bw-machines/local-freedos-vga.js';
import {runMachineConfig} from '../overlay/scratch-gui/src/lib/bw-machines/run-machine.js';

async function fixture (t, respond = () => undefined) {
    const calls = [], errors = [], changes = [];
    let closed = 0, time = 0;
    const worker = new EventTarget();
    worker.terminate = () => closed++;
    worker.postMessage = async ({id, command, args}) => {
        calls.push({command, args});
        let data;
        try {
            const result = await respond(command, args) ?? (command === 'init'
                ? {keyboard: true, mouse: true}
                : {status: ['advance', 'resume'].includes(command) ? 'running' : 'halted',
                    timeNs: 123n, acceptedInputs: args?.inputs?.length ?? 0, registers: {pc: 42}});
            data = {id, result};
        } catch (error) {
            data = {id, error: error.message};
        }
        worker.dispatchEvent(new MessageEvent('message', {data}));
    };
    const bench = await createWorkerBench({profile: 'freedos-vga'}, {
        worker, onError: error => errors.push(error.message), now: () => (time += 16)
    });
    const session = bench.createDebugSession(bench.target, {onChange: state => changes.push(state)});
    t.after(session.destroy);
    return {...bench, session, calls, changes, errors, closed: () => closed};
}

test('worker opt-in belongs to the functional launch, never ACK or a manifest', async () => {
    const floppy = {name: 'boot.img', size: 1228800};
    const cfg = {...localFreedosVgaMachine({floppy}), worker386: true};
    const run = async opts => (await runMachineConfig(cfg, {...opts, dispatch () {},
        fetcher: () => ({bytes: new Uint8Array(floppy.size)})})).detail;
    assert.equal((await run({})).worker386, undefined);
    assert.equal((await run({worker386: true})).worker386, true);
    assert.equal((await run({worker386: true, ackDos386: {onError: assert.fail}})).worker386, undefined);
});

test('one frame stays in flight, keyboard is ordered and unchanged video is retained', async t => {
    const held = Promise.withResolvers();
    const frame = {rgba: Uint8Array.of(1, 2, 3, 4)};
    let slices = 0;
    const f = await fixture(t, command => {
        if (command === 'advance' && ++slices === 1) return held.promise;
        if (command === 'snapshot') return {frame, status: 'halted'};
    });
    f.session.start();
    assert.ok(f.target.keyIn(30) && f.target.keyIn(158));
    for (let i = 0; i < 50; i++) f.session.pump();
    await drain();
    assert.equal(slices, 1);
    assert.deepEqual(f.calls.at(-1).args.inputs.map(e => e.byte), [30, 158]);
    held.resolve({status: 'running', acceptedInputs: 2});
    await drain();
    assert.equal(f.target.video(), frame);
    f.session.pump();
    await drain();
    assert.deepEqual(f.calls.at(-1).args.inputs, []);
    assert.equal(f.calls.at(-1).args.registers, false);
});

test('a busy mouse does not starve the keyboard and coalesces movement before release', async t => {
    const f = await fixture(t, command => command === 'mouse' ? 'busy' : undefined);
    f.session.start();
    f.adapter.mouseIn({buttons: 1, dx: 4, dy: -3});
    f.adapter.mouseIn({buttons: 1, dx: 2, dy: 1});
    f.adapter.mouseIn({buttons: 0, dx: 0, dy: 0});
    f.target.keyIn(65);
    f.session.pump();
    await drain();
    const packet = f.calls.find(call => call.command === 'mouse').args;
    assert.deepEqual([packet.dx, packet.dy, packet.buttons], [6, -2, 1]);
    assert.equal(f.calls.find(call => call.command === 'advance').args.inputs[0].byte, 65);
    f.session.pump();
    await drain();
    assert.equal(f.calls.filter(call => call.command === 'mouse').length, 2);
});

test('stop invalidates pending exports and discards late video and serial', async t => {
    const held = Promise.withResolvers();
    const f = await fixture(t, command => command === 'advance' ? held.promise : undefined);
    const serial = [];
    f.adapter.onSerial(byte => serial.push(byte));
    f.session.start();
    f.session.pump();
    await drain();
    const stale = f.adapter.captureFloppy();
    f.session.stop();
    held.resolve({frame: {}, serial: [65], status: 'running', acceptedInputs: 0});
    await assert.rejects(stale, /changed/);
    await drain();
    assert.equal(f.target.video(), null);
    assert.deepEqual(serial, []);
    assert.equal(f.session.state().intent, 'stopped');
    assert.equal(f.target.keyIn(1), false);
    assert.equal(f.session.pump(), 'idle');
    f.session.start();
    await drain();
    assert.equal(f.calls.at(-1).command, 'resume');
});

test('worker failure releases the session once and stops scheduling', async t => {
    const f = await fixture(t, command => {
        if (command === 'advance') throw new Error('device fault');
    });
    f.session.start();
    f.session.pump();
    await drain();
    assert.deepEqual(f.errors, ['device fault']);
    assert.equal(f.session.pump(), 'idle');
    assert.equal(f.adapter.sendSerial(1), false);
    f.session.destroy();
    assert.equal(f.closed(), 1);
});

test('closing a pending worker start rejects and terminates the worker', async () => {
    const signal = new AbortController();
    const worker = new EventTarget();
    let closed = 0;
    worker.terminate = () => closed++;
    worker.postMessage = () => signal.abort();
    await assert.rejects(createWorkerBench({}, {worker, signal: signal.signal, onError: assert.fail}),
        {name: 'AbortError'});
    assert.equal(closed, 1);
});

test('immediately removed breakpoints cannot trap the next frame', async t => {
    const held = Promise.withResolvers();
    const f = await fixture(t, command => command === 'setBreakpoint' ? held.promise : undefined);
    const handle = f.target.setBreakpoint({kind: 'code', addr: 0x7c00});
    f.target.clearBreakpoint(handle);
    f.session.start();
    f.session.pump();
    held.resolve(8);
    await drain();
    assert.equal(f.calls.at(-1).command, 'clearBreakpoint');
    assert.equal(f.calls.at(-1).args.id, 8);
    assert.ok(!f.calls.some(c => c.command === 'advance'));
    f.session.pump();
    await drain();
    assert.equal(f.calls.at(-1).command, 'advance');
});
