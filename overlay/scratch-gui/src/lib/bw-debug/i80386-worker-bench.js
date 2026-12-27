// SPDX-License-Identifier: BSD-3-Clause
import {createI80386Worker} from 'cw-board/i80386-worker.js';
import {createI80386WorkerSession, i80386PacedFrameBudget, I80386_MAX_FRAME_NS}
    from 'cw-board/i80386-worker-session.js';

// The panel reads synchronously on animation frames. Only completed worker
// replies update this view. The Board session owns command ordering, CPU,
// mounted media, keyboard backpressure and the single outstanding frame.
export async function createWorkerBench (options, {signal, worker, onError, now = () => performance.now()}) {
    const pc = await createI80386Worker(options, {signal, worker});
    let closed = false, change, serialSink;
    let intent = 'stopped', stepping = false, speed = 1, pumps = 0;
    let frame = null, registers = {}, timeNs = 0n, why = null;
    let pending = null, previousTime = null, sampledAt = -Infinity;
    let generation = 0, execution = null, clearing = 0;
    const pointer = [];
    const serial = [];
    const state = () => ({intent, stepping, speed, pumps, halted: intent === 'paused', why});
    const live = () => !closed && !signal?.aborted;
    const session = createI80386WorkerSession(pc, {
        maxFrameNs: I80386_MAX_FRAME_NS,
        onUpdate (update) {
            if (!live()) return;
            if ('frame' in update) frame = update.frame;
            if (update.execution) execution = update.execution;
            if (update.registers) registers = update.registers;
            timeNs = update.timeNs;
            if (update.serial) for (const byte of update.serial) serialSink?.(byte);
            if (update.status === 'halted' && intent !== 'stopped') {
                why = update.haltReason;
                intent = 'paused';
                stepping = false;
                change?.(state());
            }
        }
    });
    function close () {
        if (closed) return;
        closed = true;
        generation++;
        intent = 'stopped';
        pointer.length = serial.length = 0;
        session.close();
    }
    function fail (error) {
        if (!live()) return;
        close();
        onError(error);
    }
    try {
        await session.snapshot();
        signal?.throwIfAborted();
    } catch (error) {
        close();
        throw error;
    }

    // Mouse packets go separately. A DOS guest with the auxiliary port
    // disabled can reject them forever and must still accept keyboard input.
    function mouseIn ({dx, dy, buttons}) {
        if (!live() || intent !== 'running' || !pc.inputCapabilities.mouse ||
            !Number.isSafeInteger(dx) || !Number.isSafeInteger(dy) ||
            !Number.isInteger(buttons) || buttons < 0 || buttons > 7) return false;
        const tail = pointer.at(-1);
        const limit = n => Math.max(-255, Math.min(255, n));
        if (tail && tail.buttons === buttons) {
            tail.dx = limit(tail.dx + dx);
            tail.dy = limit(tail.dy + dy);
        } else {
            if (pointer.length >= 32) return false;
            pointer.push({dx: limit(dx), dy: limit(dy), buttons});
        }
        return true;
    }
    async function advance (time, token) {
        if (serial.length && await session.sendSerial(serial[0]) && token === generation) serial.shift();
        if (!live() || token !== generation || intent !== 'running') return;
        if (pointer.length) {
            const packet = pointer.shift();
            const result = await session.sendMouse(packet, {reportBusy: true});
            if (token !== generation || !live()) return;
            if (result === 'busy') pointer.unshift(packet);
        }
        if (intent !== 'running' || !live() || token !== generation) return;
        const elapsed = previousTime === null ? 1000 / 60 : time - previousTime;
        previousTime = time;
        const sample = time - sampledAt >= 100;
        if (sample) sampledAt = time;
        const update = await session.pump(i80386PacedFrameBudget(elapsed, speed), {registers: sample});
        if (update) pumps++;
    }
    function resume () {
        if (!live()) return;
        previousTime = null;
        intent = 'running';
        stepping = false;
        why = null;
        session.resume().catch(fail);
    }
    function reset () {
        if (!live()) return;
        generation++;
        pointer.length = serial.length = 0;
        previousTime = null;
        sampledAt = -Infinity;
        why = frame = null;
        stepping = false;
        session.reset().catch(fail);
        if (intent === 'running') resume();
        else if (intent === 'paused') session.pause().catch(fail);
    }
    const debugSession = {
        state, destroy: close, start: resume, resume,
        setSpeed (rate) { speed = rate; },
        pause () {
            if (!live() || intent !== 'running') return;
            intent = 'paused';
            session.pause().catch(fail);
        },
        stop () {
            intent = 'stopped';
            reset();
        },
        step (kind) {
            if (!live() || intent !== 'paused' || stepping || kind !== 'insn') {
                return {unsupported: 'Pause the PC before stepping one instruction.'};
            }
            stepping = true;
            why = null;
            session.stepInstruction().catch(fail);
        },
        pump () {
            if (!live() || intent !== 'running') return 'idle';
            if (!pending && !clearing && speed > 0) {
                pending = advance(now(), generation).catch(fail).finally(() => { pending = null; });
            }
            return 'ran';
        }
    };

    // The panel expects numeric handles synchronously. Reserve one here
    // and order its installation before subsequent execution in the worker.
    const breakpoints = new Map();
    let nextHandle = 0;
    const target = {
        kind: 'i80386',
        readPhysical: session.readMemory,
        execution: () => execution,
        state: () => intent === 'running' ? 'running' : 'halted',
        capabilities: () => ({steps: ['insn'], breakpoints: ['code'], symbols: false,
            recording: [], spaces: {}, keys: pc.inputCapabilities.keyboard ? ['scancode'] : []}),
        regs: () => registers, timeNs: () => timeNs, video: () => frame, reset,
        keyIn: byte => live() && intent !== 'stopped' && session.keyIn(byte),
        snapshotAtaMaster: session.snapshotAtaMaster,
        readMem: () => ({unsupported: 'Live memory inspection requires the main-thread debugger.'}),
        writeMem: () => ({refused: 'Worker memory edits are unavailable.'}),
        setBreakpoint (spec) {
            if (!live() || spec?.kind !== 'code' || !Number.isSafeInteger(spec.addr) ||
                spec.addr < 0 || spec.addr > 0xffffffff) return {unsupported: 'Expected a 32-bit code address.'};
            const handle = ++nextHandle;
            const installed = session.setBreakpoint({kind: 'code', addr: spec.addr}).then(id => {
                if (typeof id !== 'number') throw new Error(id?.unsupported || 'The PC refused a breakpoint.');
                return id;
            });
            installed.catch(fail);
            breakpoints.set(handle, installed);
            return handle;
        },
        clearBreakpoint (handle) {
            const installed = breakpoints.get(handle);
            if (!installed) return;
            breakpoints.delete(handle);
            // Installation can still be waiting on a worker reply. Don't
            // queue the next advance ahead of the corresponding removal.
            clearing++;
            installed.then(id => live() && session.clearBreakpoint(id)).catch(fail)
                .finally(() => { clearing--; });
        }
    };
    return {
        target,
        adapter: {
            mouseIn,
            onSerial (sink) { serialSink = sink; },
            sendSerial (byte) {
                if (!live() || serial.length >= 4096) return false;
                serial.push(byte);
                return true;
            },
            async captureFloppy () {
                const token = generation;
                const bytes = await session.captureFloppy();
                if (!live() || token !== generation) throw new Error('The floppy session changed during export.');
                return bytes;
            }
        },
        createDebugSession (_, {onChange}) {
            change = onChange;
            return debugSession;
        }
    };
}
