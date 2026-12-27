/**
 * The Stage runs the machine-bus blocks against cw-board's chip models.
 *
 * w65c02-music-workstation and z80-text-terminal drive the AY-3-8912, TMS9918
 * and W65C22, and the MC6845, MC6850, 74HC244 and memory, through the
 * `machine` and `z80` extensions (CrispStrobe/extensions #87). Those write the
 * CPU-less Stage machine lib/stage-machine-bus.js builds from the program's
 * CHIP lines. Every write a program makes is asserted HERE against the chip
 * model's own register state, through the real Scratch VM and the real
 * vendored bundles — not against a recording of the bus cycles, which the
 * extensions repo already holds.
 *
 * And the owner's rule (notes/stage-machine-bus-design.md, option A): while a
 * machine booted from a ROM holds the bus, the Stage writes nothing.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {REPO, importSource} from './helpers/bw-integrated.mjs';
import {M6502Machine, EATER6502} from 'cw-board/m6502-machine.js';
import {Z80Machine} from 'cw-board/z80-machine.js';

const {runProgram} = await import('./helpers/bw-vm.mjs');
const {installStageMachineBus, createStageMachine, stageMachineConfig} =
    await importSource('src/lib/stage-machine-bus.js');

const CLASSES = {M6502Machine, Z80Machine, EATER6502};
const EXAMPLES = path.join(REPO, 'overlay', 'scratch-gui', 'examples');
const program = id => readFileSync(path.join(EXAMPLES, id, 'program.bw'), 'utf8');

/** Run an example with the Stage machine bus installed; return the bus and the run. */
const runWithBus = async (id, {board = null, hold = null, frames = 12} = {}) => {
    let bus = null;
    const run = await runProgram(program(id), {
        frames,
        circuitBoard: board || undefined,
        prepareRuntime: runtime => {
            bus = installStageMachineBus(runtime, CLASSES);
            if (hold) bus.hold(hold);
        }
    });
    return {bus, run};
};

test('w65c02-music-workstation: every AY, VDP and VIA write lands in the cw-board chip', async () => {
    const {bus, run} = await runWithBus('w65c02-music-workstation');
    assert.deepEqual(run.errors, [], 'the run raised no block errors');
    for (const op of ['machine_ay_write', 'machine_vdp_reg', 'machine_vdp_vram', 'machine_via_write', 'machine_via_ira']) {
        assert.ok(run.loadedOpcodes.has(op), `${op} survived the round trip`);
        assert.ok((run.calls.get(op) || 0) > 0, `${op} reached the extension`);
    }
    const stage = bus.peek();
    assert.ok(stage, 'the Stage machine was built');
    assert.equal(stage.core, '6502');
    const {ay1, vdp1, via1} = stage.machine.chips;
    // VIA ($7000): DDRB 255, ORB 85, DDRA 0. Port A reads $FF with nothing
    // pressed, so the FOREVER loop keeps key = last = 255 and writes nothing more.
    assert.equal(via1.ddrb, 255);
    assert.equal(via1.orb, 85);
    assert.equal(via1.ddra, 0);
    // AY ($4000 select, $4001 data): R1 0, R7 62, R8 0, R0 71.
    assert.equal(ay1.ay.regs[0], 71);
    assert.equal(ay1.ay.regs[1], 0);
    assert.equal(ay1.ay.regs[7], 62);
    assert.equal(ay1.ay.regs[8], 0);
    // VDP ($6000 data, $6001 control): registers, and the VRAM bytes.
    assert.equal(vdp1.regs[1], 208);
    assert.equal(vdp1.regs[2], 0);
    assert.equal(vdp1.regs[4], 1);
    assert.equal(vdp1.regs[7], 241);
    assert.equal(vdp1.vram[0], 1);
    assert.deepEqual(Array.from(vdp1.vram.subarray(2056, 2064)), [16, 24, 20, 16, 16, 112, 112, 0]);
    // No CPU ran: the Stage machine's CPU never left reset.
    assert.equal(stage.machine.cycles, 0);
});

test('w65c02-music-workstation: a pressed key on VIA port A selects the AY tone', async () => {
    // Port A is input (DDRA 0); the board's net for PA1 reads low = key 1 pressed.
    const board = stubBoard({'via1.PA1': 0});
    const {bus} = await runWithBus('w65c02-music-workstation', {board});
    const {ay1, via1} = bus.peek().machine.chips;
    assert.equal(via1.orb, 17, 'VIA B = $10 | key 1');
    assert.equal(ay1.ay.regs[0], 60, 'tone A period for key 1');
    assert.equal(ay1.ay.regs[8], 15, 'voice A on');
    assert.ok(board.pins.some(([pin, mode, high]) => pin === 'via1.PB0' && mode === 'pushpull' && high === true),
        'port B outputs reach the board pins');
});

test('z80-text-terminal: CRTC, ACIA and memory writes land in the cw-board chips', async () => {
    const {bus, run} = await runWithBus('z80-text-terminal');
    assert.deepEqual(run.errors, []);
    for (const op of ['z80_crtc_write', 'z80_acia_write', 'z80_input_read', 'machine_mem_write']) {
        assert.ok(run.loadedOpcodes.has(op), `${op} survived the round trip`);
        assert.ok((run.calls.get(op) || 0) > 0, `${op} reached the extension`);
    }
    const stage = bus.peek();
    assert.equal(stage.core, 'z80');
    const {crtc1, acia1} = stage.machine.chips;
    assert.equal(crtc1.regs[0], 49);
    assert.equal(crtc1.regs[1], 40);
    assert.equal(crtc1.regs[6], 25);
    assert.equal(crtc1.regs[9], 7);
    assert.equal(crtc1.regs[10], 32);
    // `write memory 61440 value 65`: RAM, and the CRTC's video window over it.
    assert.equal(stage.machine.mem[0xf000], 65);
    assert.equal(crtc1.vram[0], 65);
    // `write acia data value 75`: the MC6850 transmitted 'K'.
    assert.deepEqual(stage.serial, [75]);
    assert.ok(acia1, 'the ACIA is the cw-board MC6850');
    assert.equal(stage.machine.cycles, 0);
});

test('z80-text-terminal: a byte on the 74HC244 inputs is read and stored', async () => {
    // 'A' = 0x41 on buf1's A inputs: 1A0 and 2A2 high.
    const levels = {};
    for (let bit = 0; bit < 8; bit++) levels[`buf1.${bit < 4 ? 1 : 2}a${bit & 3}`] = (0x41 >> bit) & 1;
    const {bus} = await runWithBus('z80-text-terminal', {board: stubBoard(levels)});
    const {mem} = bus.peek().machine;
    assert.equal(mem[0xf000], 0x41);
    assert.equal(mem[0xf001], 0x41);
});

test('machine_mem_read reads the Stage machine memory', async () => {
    const source = ['DEVICE Z80', 'MAP ROM $0000-$7FFF', 'MAP RAM $8000-$FFFF', '',
        'WHEN flag clicked:', '  write memory 40000 value 123', '  set v to read memory 40000'].join('\n');
    let bus = null;
    const run = await runProgram(source, {prepareRuntime: rt => { bus = installStageMachineBus(rt, CLASSES); }});
    assert.ok(run.loadedOpcodes.has('machine_mem_read'));
    assert.equal(bus.peek().machine.mem[40000], 123);
    const v = Object.values(run.vm.runtime.getTargetForStage().variables).find(x => x.name === 'v');
    assert.equal(Number(v.value), 123);
});

test('a booted ROM holds the bus: the Stage builds no machine and writes nothing', async () => {
    const warnings = [];
    const warn = console.warn;
    console.warn = m => warnings.push(String(m));
    let result;
    try {
        result = await runWithBus('w65c02-music-workstation', {hold: 'a ROM is running on this machine'});
    } finally {
        console.warn = warn;
    }
    assert.equal(result.bus.peek(), null, 'no Stage machine while held');
    assert.ok((result.run.calls.get('machine_ay_write') || 0) > 0, 'the blocks still ran');
    assert.equal(warnings.filter(w => /Machine Bus: a ROM is running/.test(w)).length, 1, 'warned once');
    // Released, the next block builds a machine from reset.
    result.bus.release();
    assert.ok(result.bus.stage(), 'released: the Stage machine builds again');
    assert.equal(result.bus.peek().machine.chips.via1.orb, 0, 'from reset: nothing was written while held');
});

test('the Stage VDP and CRTC feed the board video parts, and give them back', () => {
    const states = {vdp1: {_video: null}, crtc1: {_video: null}};
    const board = {
        getParts: () => [{id: 'vdp1', kind: 'tms9918'}, {id: 'screen', kind: 'mc6845'}],
        getDeviceState: id => (id === 'screen' ? states.crtc1 : states[id]) || null,
        setPin () {}, readPin: () => 1
    };
    const stc6502 = {device: 'eater6502', clock: 1000000,
        machine: {regions: [{kind: 'ram', start: 0, end: 0x3fff}], chips: [{name: 'vdp1', kind: 'vdp', at: 0x6000}]}};
    const stage = createStageMachine(stc6502, CLASSES, {board});
    assert.equal(states.vdp1._video, stage.machine.chips.vdp1, 'matched by id');
    stage.detach();
    assert.equal(states.vdp1._video, null);
    const stcZ80 = {device: 'z80', clock: 1000000, machine: {regions: [{kind: 'rom', start: 0, end: 0x7fff},
        {kind: 'ram', start: 0x8000, end: 0xffff}], chips: [{name: 'crtc1', kind: 'crtc', at: 0, port: true}]}};
    const z = createStageMachine(stcZ80, CLASSES, {board});
    assert.equal(states.crtc1._video, z.machine.chips.crtc1, 'the only mc6845 part, by kind');
    // The clock without a CPU: the VDP still reaches VBLANK.
    const frame = stage.machine.chips.vdp1.frame;
    stage.advance(1000000 / 30);
    assert.ok(stage.machine.chips.vdp1.frame > frame, 'chips advance with no CPU');
});

test('config: the preset when nothing is declared; ports for the Z80', () => {
    const preset = stageMachineConfig({device: 'eater6502', clock: 2000000}, CLASSES);
    assert.equal(preset.core, '6502');
    assert.equal(preset.config.clockHz, 2000000);
    assert.ok(preset.config.chips.some(c => c.kind === 'via' && c.at === 0x6000), 'EATER6502 VIA at $6000');
    const z = stageMachineConfig({device: 'z80', machine: {regions: [], chips: [{name: 'b', kind: 'buffer', at: 0x40, port: true}]}}, CLASSES);
    assert.deepEqual(z.config.ports, [{name: 'b', kind: 'buffer', at: 0x40}]);
    assert.equal(stageMachineConfig({device: 'arduino-uno'}, CLASSES), null);
});

function stubBoard (levels) {
    const pins = [];
    return {
        pins,
        parts: [],
        getParts: () => [],
        setPin: (pin, mode, high) => pins.push([pin, mode, high]),
        readPin: pin => (pin in levels ? levels[pin] : 1),
        getDeviceState: () => null
    };
}

test('the shipped green-flag workstation hears Controller input on an otherwise floating VIA', async t => {
    const {bindWorkstationScreen} = await importSource('src/lib/bw-debug/workstation-keys.js');
    const board = {...stubBoard({}), nets: [], readPin: () => 0};
    const canvas = Object.assign(new EventTarget(), {
        ownerDocument: Object.assign(new EventTarget(), {defaultView: new EventTarget()}),
        setAttribute () {}, removeAttribute () {}
    });
    let bus;
    const run = await runProgram(program('w65c02-music-workstation'), {
        circuitBoard: board,
        prepareRuntime (runtime) {
            bus = installStageMachineBus(runtime, CLASSES, {onStage (stage) {
                if (stage) canvas.dispatchEvent(Object.assign(new Event('keydown'), {key: 'ArrowRight'}));
            }});
            t.after(bindWorkstationScreen(canvas, runtime, 'vdp1'));
            t.after(() => bus.dispose());
        }
    });
    assert.deepEqual(run.errors, []);
    const stage = bus.peek();
    assert.equal(stage.peripheralState('via').portA & 15, 11);
    assert.equal(stage.peripheralState('via').portB, 0x12);
    assert.deepEqual(stage.audioTone().map(voice => voice.on ? voice.hz : 0), [568, 0, 0]);
});
