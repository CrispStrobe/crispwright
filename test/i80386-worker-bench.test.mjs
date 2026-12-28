import test from 'node:test';
import assert from 'node:assert/strict';
import {setImmediate as drain} from 'node:timers/promises';
import {createWorkerBench} from '../overlay/scratch-gui/src/lib/bw-debug/i80386-worker-bench.js';
import {localFreedosVgaMachine} from '../overlay/scratch-gui/src/lib/bw-machines/local-freedos-vga.js';
import {runMachineConfig} from '../overlay/scratch-gui/src/lib/bw-machines/run-machine.js';

async function fixture (t, respond = () => undefined, signal) {
    const calls = [], errors = [], changes = [];
    let closed = 0, time = 0;
    const worker = new EventTarget();
    worker.terminate = () => closed++;
    worker.postMessage = async ({id, command, args}) => {
        calls.push({command, args});
        let data;
        try {
            const result = await respond(command, args) ?? (command === 'readMemory'
                ? new Uint8Array(args.length) : command === 'init'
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
        worker, signal, onError: error => errors.push(error.message), now: () => (time += 16)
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

const image = () => new Blob([new Uint8Array(360 * 1024)]);
const current = () => true;
test('swapping A: halts at a frame boundary, installs the image and resumes', async t => {
    const held = Promise.withResolvers();
    const f = await fixture(t, command => {
        if (command === 'advance') return held.promise;
        if (command === 'pause') return {status: 'halted', haltReason: {cause: 'pause'}};
    });
    f.session.start();
    f.session.pump();
    await drain();
    const swap = f.adapter.replaceFloppy(image(), current);
    await drain();
    assert.equal(f.calls.at(-1).command, 'advance');
    held.resolve({status: 'running', acceptedInputs: 0});
    assert.ok(await swap);
    await drain();
    const commands = f.calls.map(c => c.command);
    assert.ok(commands.indexOf('advance') < commands.indexOf('pause'));
    assert.deepEqual(commands.slice(-2), ['replaceFloppy', 'resume']);
    assert.equal(f.calls.at(-2).args.bytes.length, 360 * 1024);
    assert.equal(f.session.state().intent, 'running');
    assert.equal(f.changes.length, 0);
});

test('a guest write needs confirmation and a cancelled swap keeps the original disk', async t => {
    const f = await fixture(t, command => command === 'snapshot' ?
        {status: 'halted', floppyWriteRevision: 3} : undefined);
    f.session.start();
    f.session.pause();
    let asked = 0;
    assert.equal(await f.adapter.replaceFloppy(image(), current, () => { asked++; return false; }), false);
    assert.equal(asked, 1);
    assert.equal(f.calls.some(c => c.command === 'replaceFloppy'), false);
    assert.ok(await f.adapter.replaceFloppy(image(), current, () => true));
    assert.equal(f.session.state().intent, 'paused');
    assert.equal(f.calls.at(-1).command, 'replaceFloppy');
});

test('incorrect size and truncated files are rejected before interrupting the guest', async t => {
    const f = await fixture(t);
    f.session.start();
    await assert.rejects(f.adapter.replaceFloppy({size: 12, arrayBuffer: assert.fail}, current), /KiB/);
    await assert.rejects(f.adapter.replaceFloppy({size: 360 * 1024, arrayBuffer: () => new ArrayBuffer(1)}, current),
        /Incomplete/);
    assert.equal(f.calls.at(-1).command, 'resume');
});

test('PC reset, stop or console replacement invalidates a delayed file read', async t => {
    const f = await fixture(t);
    for (const action of ['reset', 'stop', 'detach']) {
        const read = Promise.withResolvers();
        let mounted = true;
        f.session.start();
        const swap = f.adapter.replaceFloppy({size: 360 * 1024, arrayBuffer: () => read.promise}, () => mounted);
        if (action === 'reset') f.target.reset();
        if (action === 'stop') f.session.stop();
        if (action === 'detach') mounted = false;
        read.resolve(new ArrayBuffer(360 * 1024));
        assert.equal(await swap, false);
    }
    await drain();
    assert.ok(!f.calls.some(c => c.command === 'replaceFloppy'));
});

test('FDC refusal leaves the guest usable and never ejects the current disk', async t => {
    const f = await fixture(t, command => {
        if (command === 'replaceFloppy') throw new Error('drive busy');
    });
    f.session.start();
    await assert.rejects(f.adapter.replaceFloppy(image(), current), /drive busy/);
    await drain();
    assert.deepEqual(f.errors, []);
    assert.ok(!f.calls.some(c => c.command === 'ejectFloppy'));
    assert.equal(f.calls.at(-1).command, 'resume');
    assert.equal(f.session.pump(), 'ran');
});

test('a busy mouse packet reserves a slot and cannot absorb new movement while in flight', async t => {
    const reply = Promise.withResolvers();
    const f = await fixture(t, command => command === 'mouse' ? reply.promise : undefined);
    f.session.start();
    const send = (buttons, dx) => f.adapter.mouseIn({buttons, dx, dy: 0});
    assert.ok(send(1, 5));
    f.session.pump();
    await drain();
    for (let i = 0; i < 31; i++) assert.ok(send(1 - i % 2, 1));
    assert.equal(send(2, 1), false);
    assert.ok(send(0, 1));
    assert.equal(send(1, 1), false);
    reply.resolve('busy');
    await drain();
    f.session.pump();
    await drain();
    assert.deepEqual(f.calls.filter(c => c.command === 'mouse').map(c => c.args.dx), [5, 5]);
});

test('step waits for a pending breakpoint removal and reports the in-flight instruction', async t => {
    const held = Promise.withResolvers();
    const f = await fixture(t, command => command === 'setBreakpoint' ? held.promise : undefined);
    f.session.start();
    f.session.pause();
    await drain();
    f.target.clearBreakpoint(f.target.setBreakpoint({kind: 'code', addr: 9}));
    f.session.step('insn');
    assert.equal(f.session.state().halted, false);
    assert.equal(f.session.state().stepping, true);
    held.resolve(5);
    await drain();
    assert.deepEqual(f.calls.slice(-2).map(c => c.command), ['clearBreakpoint', 'stepInstruction']);
    assert.equal(f.session.state().halted, true);
    assert.equal(f.session.state().stepping, false);
});

test('stop cancels an instruction delayed by breakpoint removal', async t => {
    const held = Promise.withResolvers();
    const f = await fixture(t, command => command === 'setBreakpoint' ? held.promise : undefined);
    f.session.start();
    f.session.pause();
    await drain();
    f.target.clearBreakpoint(f.target.setBreakpoint({kind: 'code', addr: 9}));
    f.session.step('insn');
    f.session.stop();
    held.resolve(5);
    await drain();
    assert.ok(!f.calls.some(c => c.command === 'stepInstruction'));
});

test('reset invalidates a pending ATA export and clears stale CPU counters', async t => {
    const copy = Promise.withResolvers();
    const f = await fixture(t, command => command === 'snapshotAtaMaster' ? copy.promise : undefined);
    f.session.start();
    f.session.pause();
    await drain();
    const disk = f.target.snapshotAtaMaster();
    await drain();
    f.target.reset();
    assert.equal(f.target.timeNs(), 0n);
    assert.equal(f.target.regs().pc, undefined);
    copy.resolve({bytes: Uint8Array.of(1)});
    assert.equal((await disk).refused.code, 'snapshot-stale-session');
});

test('invalid serial input cannot poison the worker or leak from Stop into restart', async t => {
    const f = await fixture(t, command => command === 'serial' ? true : undefined);
    assert.equal(f.adapter.sendSerial(65), false);
    f.session.start();
    for (const value of [-1, 256, 'A', undefined, 0.1]) assert.equal(f.adapter.sendSerial(value), false);
    assert.ok(f.adapter.sendSerial(0));
    f.session.pump();
    await drain();
    assert.deepEqual(f.calls.filter(c => c.command === 'serial').map(c => c.args.byte), [0]);
});

test('a paused BIOS with the motor timer active cannot change disks', async t => {
    const f = await fixture(t, (command, args) => {
        if (command === 'readMemory') {
            assert.deepEqual(args, {address: 0x440, length: 1});
            return Uint8Array.of(12);
        }
    });
    f.session.start();
    f.session.pause();
    await assert.rejects(f.adapter.replaceFloppy(image(), current), /busy/);
    assert.equal(f.session.state().intent, 'paused');
    assert.ok(!f.calls.some(c => c.command === 'replaceFloppy'));
});

test('a saturated pointer queue drains releases in order and cannot grow from new presses', async t => {
    const f = await fixture(t);
    f.session.start();
    const send = buttons => f.adapter.mouseIn({buttons, dx: 0, dy: 0});
    for (let i = 0; i < 32; i++) assert.ok(send(i % 2 ? 7 : 1));
    for (const mask of [6, 4, 0]) assert.ok(send(mask));
    assert.equal(send(7), false);
    for (let i = 0; i < 36; i++) {
        f.session.pump();
        await drain();
    }
    const packets = f.calls.filter(c => c.command === 'mouse');
    assert.equal(packets.length, 35);
    assert.deepEqual(packets.slice(-4).map(c => c.args.buttons), [7, 6, 4, 0]);
});

test('release during Pause reaches the guest on Resume, new presses wait', async t => {
    const f = await fixture(t);
    f.session.start();
    const send = buttons => f.adapter.mouseIn({buttons, dx: 0, dy: 0});
    assert.ok(send(1));
    f.session.pump();
    await drain();
    f.session.pause();
    assert.equal(send(2), false);
    assert.ok(send(0));
    assert.equal(f.session.pump(), 'idle');
    f.session.resume();
    f.session.pump();
    await drain();
    assert.deepEqual(f.calls.filter(c => c.command === 'mouse').map(c => c.args.buttons), [1, 0]);
    f.target.reset();
    f.session.pause();
    assert.equal(send(0), false);
});

test('an older drive selection cannot mount while the newer read is pending', async t => {
    const f = await fixture(t);
    f.session.start();
    const a = Promise.withResolvers(), b = Promise.withResolvers();
    const select = file => f.adapter.replaceFloppy({size: image().size, arrayBuffer: () => file.promise}, current);
    const first = select(a), last = select(b);
    a.resolve(await image().arrayBuffer());
    assert.equal(await first, false);
    assert.ok(!f.calls.some(c => c.command === 'pause'));
    const bytes = new Uint8Array(image().size);
    bytes[0] = 77;
    b.resolve(bytes.buffer);
    assert.equal(await last, true);
    assert.deepEqual(f.calls.filter(c => c.command === 'replaceFloppy').map(c => c.args.bytes[0]), [77]);
});

test('a superseded file error cannot replace the current drive result', async t => {
    const f = await fixture(t);
    f.session.start();
    const a = Promise.withResolvers();
    const first = f.adapter.replaceFloppy({size: image().size, arrayBuffer: () => a.promise}, current);
    assert.ok(await f.adapter.replaceFloppy(image(), current));
    a.reject(new Error('old volume disappeared'));
    assert.equal(await first, false);
    await assert.rejects(f.adapter.replaceFloppy({size: image().size, arrayBuffer: () => a.promise}, current),
        /volume disappeared/);
});

test('reset clears the frame count and invalidates a late truncated disk', async t => {
    const f = await fixture(t);
    f.session.start();
    f.session.pump();
    await drain();
    assert.equal(f.session.state().pumps, 1);
    const a = Promise.withResolvers();
    const pending = f.adapter.replaceFloppy({size: image().size, arrayBuffer: () => a.promise}, current);
    f.target.reset();
    assert.equal(f.session.state().pumps, 0);
    a.resolve(new ArrayBuffer(1));
    assert.equal(await pending, false);
});

test('abort during a step releases the preview and leaves the bench stopped', async t => {
    const ac = new AbortController();
    const step = Promise.withResolvers();
    const f = await fixture(t, command => {
        if (command === 'snapshot') return {frame: {width: 320}, status: 'halted'};
        if (command === 'stepInstruction') return step.promise;
    }, ac.signal);
    f.session.start();
    f.session.pause();
    await drain();
    assert.equal(f.target.video().width, 320);
    f.session.step('insn');
    await drain();
    ac.abort();
    assert.equal(f.session.state().intent, 'stopped');
    assert.equal(f.session.state().stepping, false);
    assert.equal(f.target.video(), null);
    assert.equal(f.closed(), 1);
    step.resolve({status: 'halted'});
    await drain();
    assert.deepEqual(f.errors, []);
});

test('a paused disk confirmation explains why stepping is blocked and releases Step on cancel', async t => {
    const f = await fixture(t, command => {
        if (command === 'snapshot') return {status: 'halted', floppyWriteRevision: 1};
    });
    f.session.start();
    f.session.pause();
    await drain();
    const hold = Promise.withResolvers();
    const change = f.adapter.replaceFloppy(image(), current, () => hold.promise);
    await drain();
    assert.match(f.session.step('insn').unsupported, /floppy/);
    hold.resolve(false);
    assert.equal(await change, false);
    f.session.step('insn');
    await drain();
    assert.equal(f.calls.filter(c => c.command === 'stepInstruction').length, 1);
});

for (const action of ['reset', 'stop']) {
    test(action + ' invalidates an unanswered disk prompt without unlocking the next change', async t => {
        const f = await fixture(t, command => {
            if (command === 'pause') return {status: 'halted', floppyWriteRevision: 1};
        });
        f.session.start();
        const old = Promise.withResolvers(), next = Promise.withResolvers();
        let prompts = 0;
        const choose = hold => f.adapter.replaceFloppy(image(), current, () => {
            prompts++;
            return hold.promise;
        });
        const first = choose(old);
        await drain();
        assert.equal(prompts, 1);
        if (action === 'reset') f.target.reset();
        else {
            f.session.stop();
            f.session.start();
        }
        await drain();
        f.session.pump();
        await drain();
        assert.equal(f.session.state().pumps, 1);
        const second = choose(next);
        await drain();
        assert.equal(prompts, 2);
        old.resolve(true);
        assert.equal(await first, false);
        f.session.pump();
        await drain();
        assert.equal(f.session.state().pumps, 1);
        next.resolve(true);
        assert.equal(await second, true);
        assert.equal(f.calls.filter(c => c.command === 'replaceFloppy').length, 1);
        f.session.pump();
        await drain();
        assert.equal(f.session.state().pumps, 2);
    });
}

test('reset from a serial callback drops the old batch and its breakpoint', async t => {
    const f = await fixture(t, command => {
        if (command === 'advance') return {status: 'halted', haltReason: {cause: 'breakpoint'},
            serial: Uint8Array.of(65, 66), acceptedInputs: 0};
    });
    const output = [];
    f.adapter.onSerial(byte => {
        output.push(byte);
        if (byte === 65) f.target.reset();
    });
    f.session.start();
    f.session.pump();
    await drain();
    assert.deepEqual(output, [65]);
    assert.equal(f.session.state().intent, 'running');
    assert.equal(f.session.state().why, null);
    assert.deepEqual(f.errors, []);
});

test('a newly attached serial terminal never receives the tail of the previous batch', async t => {
    const f = await fixture(t, command => {
        if (command === 'advance') return {status: 'halted', serial: Uint8Array.of(65, 66), acceptedInputs: 0};
    });
    const output = [];
    f.adapter.onSerial(() => f.adapter.onSerial(byte => output.push(byte)));
    f.session.start();
    f.session.pump();
    await drain();
    assert.deepEqual(output, []);
    assert.equal(f.session.state().intent, 'paused');
});

test('AT input queues complete enhanced keys and keeps the raw byte path available', async t => {
    const f = await fixture(t);
    const key = f.adapter.keyEvent;
    assert.equal(key({code: 'ArrowUp', down: true}), false);
    f.session.start();
    assert.equal(key({code: 'Unknown', down: true}), false);
    assert.equal(key({code: 'KeyA', down: 1}), false);
    assert.equal(key({code: 'ArrowUp', down: true}), true);
    assert.equal(key({code: 'ArrowUp', down: true}), true);
    assert.equal(key({code: 'ArrowUp', down: false}), true);
    assert.equal(f.target.keyIn(30), true);
    f.session.pump();
    await drain();
    assert.deepEqual(f.calls.flatMap(c => c.args?.inputs?.map(e => e.byte) || []),
        [0xe0, 0x48, 0xe0, 0xc8, 30]);
});

for (const [code, make, release] of [
    ['ControlRight', [224, 29], [224, 157]],
    ['PrintScreen', [224, 42, 224, 55], [224, 183, 224, 170]],
    ['Pause', [225, 29, 69, 225, 157, 197], []]
]) {
    test(code + ' cannot leave a prefix in the last slot of the AT queue', async t => {
        const f = await fixture(t);
        f.session.start();
        const key = down => f.adapter.keyEvent({code, down});
        for (let i = 0; i < 255; i++) assert.ok(f.target.keyIn(30));
        assert.equal(key(true), false);
        assert.equal(f.target.keyIn(158), true);
        const sent = () => f.calls.flatMap(c => c.args?.inputs?.map(e => e.byte) || []);
        for (let i = 0; i < 32 && sent().length < 256; i++) {
            f.session.pump();
            await drain();
        }
        assert.deepEqual(sent(), [...Array(255).fill(30), 158]);
        assert.equal(key(true), true);
        assert.equal(key(false), true);
        f.session.pump();
        await drain();
        assert.deepEqual(sent().slice(256), [...make, ...release]);
    });
}

test('releases after Pause survive backpressure in order and cannot be overtaken', async t => {
    const f = await fixture(t);
    f.session.start();
    const key = (code, down) => f.adapter.keyEvent({code, down});
    assert.ok(key('ControlRight', true));
    assert.ok(key('KeyA', true));
    for (let i = 0; i < 252; i++) assert.ok(f.target.keyIn(32));
    f.session.pause();
    assert.ok(key('ControlRight', false));
    assert.ok(key('KeyA', false));
    assert.equal(key('KeyB', true), false);
    assert.equal(f.target.keyIn(31), false);
    f.session.resume();
    const sent = () => f.calls.flatMap(c => c.args?.inputs?.map(e => e.byte) || []);
    for (let i = 0; i < 32 && sent().length < 258; i++) {
        f.session.pump();
        await drain();
    }
    assert.deepEqual(sent(), [224, 29, 30, ...Array(252).fill(32), 224, 157, 158]);
    assert.ok(key('KeyB', true));
});

test('reset forgets both held keys and deferred breaks', async t => {
    const f = await fixture(t);
    f.session.start();
    const key = (code, down) => f.adapter.keyEvent({code, down});
    assert.ok(key('ShiftLeft', true));
    assert.ok(key('KeyA', true));
    for (let i = 0; i < 254; i++) assert.ok(f.target.keyIn(32));
    assert.ok(key('ShiftLeft', false));
    f.target.reset();
    key('KeyA', false);
    assert.ok(key('KeyA', true));
    f.session.pump();
    await drain();
    assert.deepEqual(f.calls.flatMap(c => c.args?.inputs?.map(e => e.byte) || []), [30]);
});

test('after a stalled worker, extended and keypad keys remain distinct at AT port 60h', async t => {
    const {createI80386Adapter} = await import('cw-board/i80386-adapter.js');
    const at = createI80386Adapter({profile: 'freedos-vga'});
    let busy = true;
    const f = await fixture(t, (command, args) => {
        if (command !== 'advance') return;
        // Only one byte is consumed per slice. The next slice must resume
        // inside a multi-byte sequence without duplicating the prefix.
        const first = args.inputs[0];
        const accepted = !busy && first && at.keyIn(first.byte);
        return {status: 'running', acceptedInputs: accepted ? 1 : 0};
    });
    f.session.start();
    for (const code of ['ArrowLeft', 'Numpad4', 'ControlRight', 'ControlLeft']) {
        assert.ok(f.adapter.keyEvent({code, down: true}));
        assert.ok(f.adapter.keyEvent({code, down: false}));
    }
    f.session.pump();
    await drain();
    assert.equal(at.machine._in(0x64) & 1, 0);
    busy = false;
    const bytes = [];
    for (let i = 0; i < 16; i++) {
        f.session.pump();
        await drain();
        while (at.machine._in(0x64) & 1) {
            assert.ok(bytes.length < 12, 'unexpected extra keyboard data');
            bytes.push(at.machine._in(0x60));
        }
    }
    assert.deepEqual(bytes, [224, 75, 224, 203, 75, 203, 224, 29, 224, 157, 29, 157]);
    assert.deepEqual(f.errors, []);
});
