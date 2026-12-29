// SPDX-License-Identifier: BSD-3-Clause
import {pcSet1Bytes} from '../bw-machines/pc-scancodes.js';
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
    let generation = 0, execution = null, control = 0, swapping = null;
    const removals = new Set();
    let sendingMouse = null, buttonsQueued = 0;
    let selection = 0;
    const pointer = [];
    const serial = [];
    const pressed = new Set();
    const releases = [];
    function clearKeyboard () {
        pressed.clear();
        releases.length = 0;
    }
    function flushReleases () {
        while (releases.length && session.keySequence(releases[0])) releases.shift();
    }
    // Reserve complete scan sequences at the worker queue boundary. A
    // pending break blocks new makes, so at most one break per held key
    // can accumulate even if the guest stops accepting keyboard bytes.
    function keyEvent ({code, down}) {
        if (!live() || intent === 'stopped' || typeof down !== 'boolean') return false;
        const bytes = pcSet1Bytes(code, down, true);
        if (!bytes) return false;
        if (down === pressed.has(code)) return true;
        flushReleases();
        if (down) {
            if (releases.length || !session.keySequence(bytes)) return false;
            pressed.add(code);
        } else {
            pressed.delete(code);
            if (bytes.length && (releases.length || !session.keySequence(bytes))) releases.push(bytes);
        }
        return true;
    }
    const state = () => ({intent: stepping ? 'running' : intent, stepping, speed, pumps,
        halted: intent === 'paused' && !stepping, why});
    const live = () => !closed && !signal?.aborted;
    const session = createI80386WorkerSession(pc, {
        maxFrameNs: I80386_MAX_FRAME_NS,
        onUpdate (update) {
            if (!live()) return;
            if ('frame' in update) frame = update.frame;
            if (update.execution) execution = update.execution;
            if (update.registers) registers = update.registers;
            timeNs = update.timeNs;
            if (update.serial && serialSink) {
                // A sink may synchronously reset the PC or detach its terminal.
                const token = generation, sink = serialSink;
                for (const byte of update.serial) {
                    sink(byte);
                    if (generation !== token) return;
                    if (serialSink !== sink) break;
                }
            }
            // A disk change briefly halts the worker without pausing the UI.
            // A real breakpoint or an explicit Pause still belongs to the user.
            if (swapping && intent === 'running' &&
                (!update.haltReason || update.haltReason.cause === 'pause')) return;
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
        signal?.removeEventListener('abort', close);
        stepping = false;
        frame = execution = why = sendingMouse = null;
        registers = {};
        timeNs = 0n;
        change = serialSink = null;
        control++;
        swapping = null;
        generation++;
        clearKeyboard();
        intent = 'stopped';
        pointer.length = serial.length = 0;
        session.close();
    }
    function fail (error) {
        if (!live()) return;
        close();
        onError(error);
    }
    signal?.addEventListener('abort', close, {once: true});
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
        if (!live() || intent === 'stopped' || !pc.inputCapabilities.mouse ||
            !Number.isSafeInteger(dx) || !Number.isSafeInteger(dy) ||
            !Number.isInteger(buttons) || buttons < 0 || buttons > 7) return false;
        // A release can arrive after Pause or when a busy device has filled
        // the queue. Preserve it without mutating a packet awaiting a reply.
        const release = buttons !== buttonsQueued && (buttons & buttonsQueued) === buttons;
        if (intent === 'paused' && !release) return false;
        const tail = pointer.at(-1);
        const limit = n => Math.max(-255, Math.min(255, n));
        if (tail && tail !== sendingMouse && tail.buttons === buttons) {
            tail.dx = limit(tail.dx + dx);
            tail.dy = limit(tail.dy + dy);
        } else {
            // At most three further packets can strictly decrease the mask.
            if (pointer.length >= 32 && !release) return false;
            pointer.push({dx: limit(dx), dy: limit(dy), buttons});
        }
        buttonsQueued = buttons;
        return true;
    }
    async function advance (time, token) {
        if (serial.length && await session.sendSerial(serial[0]) && token === generation) serial.shift();
        if (!live() || token !== generation || intent !== 'running') return;
        if (pointer.length) {
            // Reserve the slot until the device answers. New motion must
            // neither mutate an in-flight packet nor steal its retry slot.
            sendingMouse = pointer[0];
            const result = await session.sendMouse(sendingMouse, {reportBusy: true});
            sendingMouse = null;
            if (token !== generation || !live()) return;
            if (result !== 'busy') pointer.shift();
        }
        if (intent !== 'running' || !live() || token !== generation) return;
        flushReleases();
        const elapsed = previousTime === null ? 1000 / 60 : time - previousTime;
        previousTime = time;
        const sample = time - sampledAt >= 100;
        if (sample) sampledAt = time;
        const update = await session.pump(i80386PacedFrameBudget(elapsed, speed), {registers: sample});
        if (update && live() && token === generation) pumps++;
    }
    function resume () {
        if (!live()) return;
        control++;
        previousTime = null;
        intent = 'running';
        stepping = false;
        why = null;
        session.resume().catch(fail);
    }
    function reset () {
        if (!live()) return;
        control++;
        swapping = null;
        generation++;
        clearKeyboard();
        pointer.length = serial.length = buttonsQueued = pumps = 0;
        previousTime = null;
        sampledAt = -Infinity;
        why = frame = execution = null;
        registers = {};
        timeNs = 0n;
        stepping = false;
        session.reset().catch(fail);
        if (intent === 'running') resume();
        else if (intent === 'paused') session.pause().catch(fail);
    }
    // FreeDOS can reuse a cached directory after a rapid swap, even
    // while DIR reports the new volume serial. The AT BIOS keeps the
    // drive motor countdown in the BIOS data area at 0040:0040.
    const motorActive = async () => {
        const timer = await session.readMemory(0x440, 1);
        if (live() && timer?.length !== 1) throw new Error('Cannot read the AT drive timer.');
        return timer?.[0] > 0;
    };
    const driveBusy = 'Drive A is busy. Let the guest finish using the disk first.';
    const debugSession = {
        state, destroy: close, start: resume, resume,
        setSpeed (rate) { speed = rate; },
        pause () {
            if (!live() || (intent !== 'running' && !stepping)) return;
            control++;
            stepping = false;
            intent = 'paused';
            session.pause().catch(fail);
        },
        stop () {
            intent = 'stopped';
            reset();
        },
        step (kind) {
            if (swapping) return {unsupported: 'Wait for the floppy change before stepping.'};
            if (!live() || intent !== 'paused' || stepping || kind !== 'insn') {
                return {unsupported: 'Pause the PC before stepping one instruction.'};
            }
            const turn = ++control;
            stepping = true;
            why = null;
            const step = () => {
                if (live() && turn === control) return session.stepInstruction();
            };
            // A delayed removal must precede stepping just as it precedes Run.
            (removals.size ? Promise.all(removals).then(step) : step()).catch(fail);
        },
        pump () {
            if (!live() || intent !== 'running') return 'idle';
            if (!pending && !removals.size && !swapping && speed > 0) {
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
        keyIn: byte => live() && intent !== 'stopped' && !releases.length && session.keyIn(byte),
        async snapshotAtaMaster () {
            const token = generation;
            const result = await session.snapshotAtaMaster();
            if (!live() || token !== generation) {
                return {refused: {code: 'snapshot-stale-session', reason: 'The PC was reset during disk export.'}};
            }
            return result;
        },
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
            const removal = installed.then(id => live() && session.clearBreakpoint(id));
            removals.add(removal);
            removal.catch(fail).finally(() => removals.delete(removal));
        }
    };
    return {
        target,
        adapter: {
            mouseIn, keyEvent,
            onSerial (sink) { serialSink = sink; },
            sendSerial (byte) {
                if (!live() || intent === 'stopped' || serial.length >= 4096 ||
                    !Number.isInteger(byte) || byte < 0 || byte > 255) return false;
                serial.push(byte);
                return true;
            },
            // Read first, then pause between frames for the disk change.
            // Never eject before insertion succeeds. The Board checks the FDC
            // again and refuses replacement during a controller transfer.
            async replaceFloppy (file, isCurrent, confirmDiscard) {
                const turn = control;
                if (!live() || !isCurrent() || intent === 'stopped' || stepping || swapping) {
                    throw new Error('Wait for the PC to be running or paused before changing disks.');
                }
                const request = ++selection;
                const current = () => live() && turn === control && request === selection && isCurrent();
                if (![360, 1200, 1440].includes(file.size / 1024)) {
                    throw new Error('Choose a 360, 1200 or 1440 KiB floppy image.');
                }
                let bytes;
                try {
                    bytes = new Uint8Array(await file.arrayBuffer());
                } catch (error) {
                    if (!current()) return false;
                    throw error;
                }
                if (!current()) return false;
                if (bytes.length !== file.size) throw new Error('Incomplete floppy image.');
                const deadline = now() + 8000;
                while (current() && !swapping && intent === 'running' && await motorActive()) {
                    if (!current()) return false;
                    if (speed === 0 || now() >= deadline) throw new Error(driveBusy);
                    await new Promise(resolve => setTimeout(resolve, 80));
                }
                if (!current() || swapping) return false;
                swapping = request;
                try {
                    await pending;
                    if (!current()) return false;
                    const update = intent === 'running' ? await session.pause() : await session.snapshot({video: false});
                    if (!current() || update?.status !== 'halted') return false;
                    if (update.floppyWritePending || await motorActive()) throw new Error(driveBusy);
                    if (!current()) return false;
                    if (update.floppyWriteRevision && (await confirmDiscard?.()) !== true) return false;
                    if (!current()) return false;
                    await session.replaceFloppy(bytes);
                    return current();
                } finally {
                    if (swapping === request) {
                        swapping = null;
                        if (live() && turn === control && intent === 'running') resume();
                    }
                }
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
