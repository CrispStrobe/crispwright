// SPDX-License-Identifier: BSD-3-Clause
/**
 * The Stage's machine bus: `runtime.machineBus`, the host half of the
 * `machine` and `z80` extensions (CrispStrobe/extensions #87).
 *
 * sb3-creator's machine primitives (`write ay register R value V`, `write vdp
 * vram A value V`, `write crtc register R value V`, `read input buffer`, ...)
 * compile to bus cycles on a 6502 or Z80 breadboard computer. On the Stage
 * there is no CPU, and the board (`runtime.circuitBoard`) models these chips
 * only as bare pin surfaces: the real models live inside an M6502Machine /
 * Z80Machine. So this module builds that machine from the program's own
 * DEVICE / CLOCK / MAP / CHIP lines (`runtime.stc`, the config the emitter
 * stores) and never steps its CPU. The extensions make the C helpers' bus
 * cycles against the CPU's own bus callbacks, so a Stage write and a ROM
 * write reach the same chip register through the same address decode.
 *
 * Owner decision 2026-12-19 (notes/stage-machine-bus-design.md, option A):
 *   - the Stage machine's VDP/CRTC feed the designer board's video parts and
 *     its AY feeds the audio widget, as a booted machine's would;
 *   - while a machine booted from a ROM runs (the Debug pane holds the bus),
 *     `heldBy()` names it and the blocks write nothing, so the toolbar green
 *     flag, which boots the ROM, behaves exactly as before.
 *
 * Pure apart from the injected classes, board and timers: the GUI passes
 * cw-board's machine classes and `setInterval`; tests pass the same classes
 * and drive time themselves.
 */

import {workstationKeys} from './bw-debug/workstation-keys.js';

/** The machine core a DEVICE line selects, or null. */
export const stageMachineCore = stc => {
    const device = String((stc && stc.device) || '').toLowerCase();
    if (/^(eater6502|w65c02)$/.test(device)) return '6502';
    if (device === 'z80') return 'z80';
    return null;
};

/**
 * The cw-board machine config for a program's declarations: the 6502 takes
 * regions + chips as declared (the EATER6502 preset when nothing is), the Z80
 * takes its AT PORT chips as `ports`, the shape Z80Machine decodes.
 */
export const stageMachineConfig = (stc, {EATER6502} = {}) => {
    const core = stageMachineCore(stc);
    if (!core) return null;
    const clockHz = Number(stc.clock) > 0 ? Number(stc.clock) : 1000000;
    const declared = stc.machine || null;
    if (core === '6502') {
        if (!declared) return {core, config: {...EATER6502, clockHz}};
        return {core, config: {clockHz, regions: declared.regions.map(r => ({...r})),
            chips: declared.chips.map(c => ({...c}))}};
    }
    const chips = declared ? declared.chips : [];
    return {core, config: {
        clockHz,
        regions: declared ? declared.regions.map(r => ({...r})) : [],
        ports: chips.filter(c => c.port).map(({name, kind, at}) => ({name, kind, at}))
    }};
};

const VIDEO_KINDS = {vdp: 'tms9918', crtc: 'mc6845'};

/** The board part a CHIP line's video chip shows on: same id, else the only part of its kind. */
const videoPartFor = (board, chip) => {
    const parts = (board && typeof board.getParts === 'function' ? board.getParts() : board?.parts) || [];
    const byId = parts.find(p => p.id === chip.name);
    if (byId) return byId.id;
    const ofKind = parts.filter(p => p.kind === VIDEO_KINDS[chip.kind]);
    return ofKind.length === 1 ? ofKind[0].id : null;
};

/**
 * One CPU-less machine for one program on one board.
 *
 * @returns {{core, machine, write, read, out, in, serial, advance, detach,
 *            audioTone, peripheralState, hasAudio}}
 */
export const createStageMachine = (stc, classes, {board = null} = {}) => {
    const built = stageMachineConfig(stc, classes);
    if (!built) return null;
    const {core, config} = built;
    const serial = [];
    const setPin = (pin, mode, high) => {
        if (board && typeof board.setPin === 'function') board.setPin(pin, mode, high);
    };
    const input = core === '6502' ? workstationKeys(board, config) : null;
    const readPin = input ? input.readPin : pin => (board && typeof board.readPin === 'function' ? board.readPin(pin) : null);
    let machine;
    if (core === '6502') {
        machine = new classes.M6502Machine(config, {
            onPinChange: (pin, level) => setPin(pin, 'pushpull', !!level),
            onPinRelease: pin => setPin(pin, 'input', false),
            // An input bit of a VIA port reads its board net, as the 6502
            // adapter samples it on the CPU's read.
            onViaRead: (name, port, ddr) => {
                const via = machine.chips[name];
                if (!via || ddr === 0xff) return;
                for (let bit = 0; bit < 8; bit++) {
                    if (ddr & (1 << bit)) continue;
                    const level = readPin(`${name}.P${port.toUpperCase()}${bit}`);
                    if (level !== null && level !== undefined) via.setInput(port, bit, level ? 1 : 0);
                }
            },
            onSerial: byte => serial.push(byte)
        });
    } else {
        machine = new classes.Z80Machine(config, {
            onSerial: byte => serial.push(byte),
            onPinChange: (pin, level) => setPin(pin, 'pushpull', !!level),
            // The 74HC244's A inputs, as the Z80 adapter samples them on IN.
            onBufferRead: name => {
                if (!board || typeof board.readPin !== 'function') return 0xff;
                let value = 0;
                for (let bit = 0; bit < 8; bit++) {
                    const level = readPin(`${name}.${bit < 4 ? 1 : 2}a${bit & 3}`);
                    if (level) value |= 1 << bit;
                }
                return value;
            }
        });
    }
    // The CPU's bus callbacks ARE the machine's decode; the CPU is never stepped.
    const cpu = machine.cpu;
    const videoParts = [];
    if (board && typeof board.getDeviceState === 'function') {
        const declared = (stc.machine && stc.machine.chips) || [];
        for (const chip of declared) {
            if (!VIDEO_KINDS[chip.kind] || !machine.chips[chip.name]) continue;
            const partId = videoPartFor(board, chip);
            const state = partId ? board.getDeviceState(partId) : null;
            if (!state || !('_video' in state)) continue;
            state._video = machine.chips[chip.name];
            videoParts.push(state);
        }
    }
    const advancing = Object.values(machine.chips).filter(c => c && typeof c.advance === 'function');
    return {
        core,
        input,
        machine,
        serial,
        write: (addr, value) => cpu.write(addr & 0xffff, value & 0xff),
        read: addr => cpu.read(addr & 0xffff) & 0xff,
        out: core === 'z80' ? (port, value) => cpu.outPort(port & 0xff, value & 0xff) : undefined,
        in: core === 'z80' ? port => cpu.inPort(port & 0xff) & 0xff : undefined,
        /** Machine time without the CPU: every chip that keeps time advances. */
        advance (cycles) {
            const n = Math.max(0, Math.floor(cycles));
            if (!n) return;
            machine.cycles += n;
            for (const chip of advancing) chip.advance(n);
        },
        hasAudio: () => typeof machine.audioTone === 'function' && machine.audioTone().length > 0,
        audioTone: () => (typeof machine.audioTone === 'function' ? machine.audioTone() : []),
        /** The audio widget's peripheral read: VIA port B and the AY's sixteen registers. */
        peripheralState (kind) {
            const decl = (config.chips || config.ports || []).find(c => c.kind === kind);
            const chip = decl && machine.chips[decl.name];
            if (!chip) return null;
            if (kind === 'via') {
                const portA = ((chip.ora & chip.ddra) | (chip.inA & ~chip.ddra)) & 0xff;
                return {portB: chip.orb, portA, ddrB: chip.ddrb, ddrA: chip.ddra};
            }
            if (kind === 'psg8912') return {registers: Array.from(chip.ay ? chip.ay.regs : [])};
            return null;
        },
        /** Give the board's video parts back. */
        detach () {
            input?.setButtons(0);
            for (const state of videoParts) {
                if (Object.values(machine.chips).includes(state._video)) state._video = null;
            }
            videoParts.length = 0;
        }
    };
};

/**
 * Publish `runtime.machineBus`.
 *
 * @param {object} runtime the Scratch runtime
 * @param {{M6502Machine, Z80Machine, EATER6502}} classes cw-board's machine classes
 * @param {object} [opts]
 * @param {(stage: object|null, info?: {held?: boolean}) => void} [opts.onStage] the
 *   GUI's hook when a Stage machine is built or announced again (non-null), or
 *   dropped or silenced (null; `held` when a booted ROM took the bus).
 * @param {Function} [opts.setInterval] @param {Function} [opts.clearInterval]
 * @param {() => number} [opts.now] milliseconds
 */
export const installStageMachineBus = (runtime, classes, opts = {}) => {
    if (!runtime) return null;
    if (runtime.machineBus && runtime.machineBus.installed === classes) return runtime.machineBus;
    if (runtime.machineBus && typeof runtime.machineBus.dispose === 'function') runtime.machineBus.dispose();
    const setTimer = opts.setInterval || null;
    const clearTimer = opts.clearInterval || null;
    const now = opts.now || (() => Date.now());
    let current = null;      // {stage, stc, machine, board}
    let announced = false;   // onStage(current.stage) since the last silence
    let heldBy = null;
    let timer = null;
    let lastTick = 0;

    const stopClock = () => {
        if (timer !== null && clearTimer) clearTimer(timer);
        timer = null;
    };
    const startClock = () => {
        if (timer !== null || !setTimer || !current) return;
        lastTick = now();
        timer = setTimer(() => {
            if (!current) return stopClock();
            const t = now();
            const ms = Math.min(250, Math.max(0, t - lastTick));
            lastTick = t;
            current.stage.advance(ms * current.stage.machine.clockHz / 1000);
        }, 16);
    };
    const drop = (info = {}) => {
        stopClock();
        if (!current) return;
        current.stage.detach();
        current = null;
        announced = false;
        if (opts.onStage) opts.onStage(null, info);
    };

    const bus = {
        installed: classes,
        /** Why the Stage may not write, or null. */
        heldBy: () => heldBy,
        /** The Debug pane's booted machine owns the chips until release(). */
        hold (reason) {
            heldBy = String(reason || 'a booted machine owns the chips');
            drop({held: true});
        },
        release () {
            heldBy = null;
        },
        /** The CPU-less machine for the current program and board, built on first use. */
        stage () {
            if (heldBy) return null;
            const stc = runtime.stc || null;
            const machineDecl = stc ? stc.machine || null : null;
            const board = runtime.circuitBoard || null;
            if (current && current.stc === stc && current.machine === machineDecl && current.board === board) {
                if (!announced) {
                    announced = true;
                    if (opts.onStage) opts.onStage(current.stage);
                }
                startClock();
                return current.stage;
            }
            drop();
            let stage = null;
            try {
                stage = createStageMachine(stc, classes, {board});
            } catch (error) {
                // A config cw-board refuses (overlapping chips, a CRTC with no
                // video RAM) is the program's error; say it once, drive nothing.
                if (!bus._refused || bus._refused !== stc) {
                    bus._refused = stc;
                    console.warn(`Machine Bus: ${error.message}`);
                }
                return null;
            }
            if (!stage) return null;
            current = {stage, stc, machine: machineDecl, board};
            announced = true;
            if (opts.onStage) opts.onStage(stage);
            startClock();
            return stage;
        },
        workstationInput: () => announced ? current?.stage.input : null,
        /** The Stage machine, if one is built, without building one. */
        peek: () => (current ? current.stage : null),
        dispose () {
            drop();
            if (typeof runtime.removeListener === 'function') {
                runtime.removeListener('PROJECT_START', onStart);
                runtime.removeListener('PROJECT_STOP_ALL', onStop);
            }
            if (runtime.machineBus === bus) delete runtime.machineBus;
        }
    };
    // Each green flag powers the chips up from reset, like a machine's own run.
    const onStart = () => drop();
    // A stop silences the clock (and with it the AY); the screen keeps its frame.
    const onStop = () => {
        stopClock();
        current?.stage.input?.setButtons(0);
        const wasAnnounced = announced;
        announced = false;
        if (current && wasAnnounced && opts.onStage) opts.onStage(null, {});
    };
    if (typeof runtime.on === 'function') {
        runtime.on('PROJECT_START', onStart);
        runtime.on('PROJECT_STOP_ALL', onStop);
    }
    runtime.machineBus = bus;
    return bus;
};
