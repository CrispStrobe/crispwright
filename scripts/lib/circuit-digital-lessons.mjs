// SPDX-License-Identifier: BSD-3-Clause

import {wireEndpoint} from 'cw-circuit-ui/model/wire-endpoints.js';
import {disconnectTerminal, reloadBench} from './circuit-breadboard-faults.mjs';

const controlLines = ['ep', 'lm', 'cp', 'ce', 'li', 'ei', 'la', 'lb', 'eu', 'su', 'ea', 'lo'];
const fetch = ['ep+lm', 'cp', 'ce+li'];
const microsteps = [
    [0, 'LDA', [...fetch, 'ei+lm', 'ce+la', '']],
    [1, 'ADD', [...fetch, 'ei+lm', 'ce+lb', 'eu+la']],
    [2, 'SUB', [...fetch, 'ei+lm', 'ce+lb', 'eu+la+su']],
    [14, 'OUT', [...fetch, 'ea+lo', '', '']]
];
const names = value => value.split('+').filter(Boolean).sort();

function inspectCircuit (circuit) {
    const {board} = circuit;
    const checks = [];
    const settle = () => {
        circuit.advanceTo(board.getTime() + 50_000n);
        circuit.advanceTo(board.getTime() + 50_000n);
    };
    const set = (id, value) => {
        if (!circuit.parts.some(part => part.id === id)) throw new Error('Missing DIP switch ' + id);
        circuit.setPartParam(id, 'switches', value);
        settle();
    };
    const lit = id => {
        const brightness = board.ledBrightnessNow(id);
        if (!Number.isFinite(brightness)) throw new Error('Missing LED ' + id);
        return brightness > 0.05;
    };
    return {
        checks, board, set, lit, settle,
        record (check, expected, observed) {
            checks.push({check, expected, observed, ok: JSON.stringify(expected) === JSON.stringify(observed)});
        },
        tick (count = 1) {
            for (let i = 0; i < count; i++) {
                set('swc', 1);
                set('swc', 0);
            }
        },
        store (value, wide = false) {
            set('swd', value & 15);
            if (wide) set('swe', value >> 4);
            set('swc', 2);
            set('swc', 0);
        },
        read (prefix, bits = 4) {
            return Array.from({length: bits}, (_, bit) => lit(prefix + bit) ? 1 << bit : 0)
                .reduce((value, bit) => value | bit, 0);
        },
        active (prefix, candidates) {
            return candidates.filter(candidate => lit(prefix + candidate)).sort();
        }
    };
}

function memory (view) {
    view.store(5);
    const first = view.read('led_data');
    view.tick();
    view.store(0);
    const next = view.read('led_addr');
    const second = view.read('led_data');
    view.tick(15);
    view.record('writes two independent cells, then reads the first again', [10, 1, 15, 0, 10],
        [first, next, second, view.read('led_addr'), view.read('led_data')]);
}

function accumulator (view) {
    view.set('swc', 2);
    view.set('swc', 0);
    view.set('swv', 3);
    const totals = [];
    for (let step = 0; step < 3; step++) {
        view.tick();
        totals.push(view.read('led'));
    }
    view.set('swv', 7);
    const held = view.read('led');
    view.set('swc', 2);
    view.set('swc', 0);
    view.record('adds 3 at each clock, holds without a clock and resets', [3, 6, 9, 9, 0],
        [...totals, held, view.read('led')]);
}

function toFirstStep (view, ring) {
    for (let tick = 0; tick < 12; tick++) {
        if (ring ? view.active('led_t', [1, 2, 3, 4, 5, 6]).join() === '1' : view.read('led_s', 3) === 0) return;
        view.tick();
    }
}

function controlMatrix (view, ring) {
    const microcode = ring ? microsteps : [...microsteps, [7, 'unknown opcode', [...fetch, '', '', '']]];
    for (const [opcode, label, table] of microcode) {
        view.set('swi', opcode);
        toFirstStep(view, ring);
        for (let step = 0; step < table.length; step++) {
            const state = ring ? view.active('led_t', [1, 2, 3, 4, 5, 6]) : view.read('led_s', 3);
            view.record('step counter at ' + label + ' T' + (step + 1), ring ? [step + 1] : step, state);
            view.record('control lines at ' + label + ' T' + (step + 1), names(table[step]),
                view.active('led_', controlLines));
            view.tick();
        }
    }
}

function triStateBus (view) {
    const nets = Array.from({length: 4}, (_, bit) => view.board.nets.find(net =>
        net.terminals.some(term => term.part === 'rbus' + bit && term.terminal === 'a')));
    if (nets.some(net => !net)) throw new Error('Missing bus pull-down net');
    view.set('swa', 5);
    view.set('swb', 10);
    for (const [enable, expected] of [[0, [0, 0, 0, 0]], [1, [1, 0, 1, 0]], [2, [0, 1, 0, 1]], [3, ['?', '?', '?', '?']]]) {
        view.set('swe', enable);
        const voltage = nets.map(net => view.board.nodeVoltage(net.id));
        view.record('bus levels with enable mask ' + enable, expected,
            voltage.map(level => level > 3.5 ? 1 : level < 1 ? 0 : '?'));
    }
}

function memoryWalker (view) {
    const input = [3, 9, 5, 12];
    for (const value of input) {
        view.store(value);
        view.tick();
    }
    view.tick(12);
    const observed = input.map(() => {
        const state = [view.read('led_addr'), view.read('led_data'), view.read('led_bus')];
        view.tick();
        return state;
    });
    view.record('memory data, address register and bus follow four clocked cells',
        input.map((value, address) => [address, value, address]), observed);
}

function fetchCycle (view) {
    const program = [7, 12, 11];
    for (const value of program) {
        view.store(value);
        view.tick(3);
    }
    view.tick(39);
    for (const [address, opcode] of ['add', 'out', 'sub'].entries()) {
        view.record('T1 drives the address into MAR', [[1], address, address],
            [view.active('led_t', [1, 2, 3]), view.read('led_bus'), view.read('led_addr')]);
        view.tick();
        view.record('T2 bus is idle', [[2], 0], [view.active('led_t', [1, 2, 3]), view.read('led_bus')]);
        view.tick();
        const word = program[address];
        view.record('T3 latches and decodes ' + opcode, [[3], word, word, [opcode]],
            [view.active('led_t', [1, 2, 3]), view.read('led_bus'), view.read('led_ir'),
                view.active('led_', ['add', 'lda', 'out', 'sub'])]);
        view.tick();
    }
}

function machine (view, wide) {
    const program = wide ? [3, 0x13, 0x30, 100] : [3, 7, 12, 5];
    for (const word of program) {
        view.store(word, wide);
        view.tick(6);
    }
    view.tick(12 * 6);
    view.record('the program counter wrapped back to address zero', 0, view.read('led_addr'));
    view.tick(3 * 6);
    const expected = wide ? 200 : 10;
    const width = wide ? 8 : 4;
    view.record('LDA, ADD and OUT copy the sum into the accumulator and the output register', [expected, expected],
        [view.read('led_a', width), view.read('led_out', width)]);
}

function diodeKeypad (view) {
    const banks = ['k03', 'k47', 'k89'];
    const observed = [];
    for (let digit = 0; digit < 10; digit++) {
        const bank = Math.floor(digit / 4);
        banks.forEach((name, index) => view.set(name, index === bank ? 1 << (digit % 4) : 0));
        observed.push(view.read('led_b'));
    }
    view.record('single-key decimal encoding', Array.from({length: 10}, (_, digit) => digit), observed);
    banks.forEach(name => view.set(name, 0));
    view.record('releasing keys shows zero like key zero', 0, view.read('led_b'));
    view.set('k03', 6);
    view.record('simultaneous keys one and two electrically OR to three', 3, view.read('led_b'));
}

function conditionalJump (view) {
    for (const [opcode, label, wants] of [[3, 'JZ', [false, true, false, true]], [4, 'JC', [false, false, true, true]],
        [0, 'LDA', [null, null, null, null]]]) {
        view.set('swi', opcode);
        for (let flags = 0; flags < 4; flags++) {
            view.set('swf', flags);
            toFirstStep(view, false);
            view.record(label + ' fetch is independent of its flags', ['ep', 'lm'], view.active('led_', [...controlLines, 'lp']));
            view.tick(3);
            const want = wants[flags];
            const lines = want === null ? ['ei', 'lm'] : want ? ['ei', 'lp'] : [];
            view.record(label + ' T4 with Z/C switch mask ' + flags, lines,
                view.active('led_', [...controlLines, 'lp']));
        }
    }
}

function alu (view) {
    for (const [a, b, subtract] of [[200, 100, false], [255, 1, false], [0, 1, true], [5, 5, true], [15, 1, false]]) {
        view.set('a_lo', a & 15);
        view.set('a_hi', a >> 4);
        view.set('b_lo', b & 15);
        view.set('b_hi', b >> 4);
        view.set('swm', Number(subtract));
        const value = (subtract ? a - b : a + b) & 255;
        view.record(`${a} ${subtract ? '-' : '+'} ${b}: sum, carry/no borrow and zero`,
            [value, subtract ? a >= b : a + b > 255, value === 0],
            [view.read('led_s', 8), view.lit('led_carry'), view.lit('led_zero')]);
    }
}

function settleStack (view) {
    const {board} = view;
    board.advanceTo(board.getTime() + 25_000_000n);
    board.advanceTo(board.getTime() + 25_000_000n);
}

function stackControls (view) {
    const pulse = bit => {
        view.set('swc', 1 << bit);
        settleStack(view);
        view.set('swc', 0);
        settleStack(view);
    };
    return {
        pointer: () => view.read('led_sp'),
        clear: () => pulse(3),
        push (value) {
            view.set('swd', value & 15);
            settleStack(view);
            pulse(0);
            pulse(1);
        },
        pop () {
            pulse(2);
            return view.read('led_d');
        }
    };
}

function stackRoundTrip ({pointer, clear, push, pop}) {
    clear();
    for (const value of [3, 7, 12]) push(value);
    return [pointer(), [pop(), pop(), pop()], pointer()];
}

function stack (view, circuit) {
    const controls = stackControls(view);
    view.record('pushing 3, 7, 12 leaves SP=3 and pops 12, 7, 3 back to SP=0',
        [3, [12, 7, 3], 0], stackRoundTrip(controls));
    for (let i = 0; i < 16; i++) controls.push(i);
    view.record('sixteen pushes wrap the four-bit stack pointer to 0', 0, controls.pointer());
    controls.push(9);
    controls.clear();
    view.record('CLR resets the pointer after a push', 0, controls.pointer());

    const fault = inspectCircuit(disconnectTerminal(circuit, 'sp', 'up'));
    fault.settle();
    view.record('open stack UP clock holds SP at 0 and repeats the last-written value',
        [0, [12, 12, 12], 0], stackRoundTrip(stackControls(fault)));
}

const CALL = 0b0101;
const RET = 0b0110;

function callReturnControls (view) {
    const settle = () => settleStack(view);
    const tick = () => {
        view.set('swc', 1);
        settle();
        view.set('swc', 0);
        settle();
    };
    const step = () => view.read('led_s', 3);
    const sp = () => view.read('led_sp');
    const strobes = [...controlLines, 'lp', 'esp', 'spd', 'spu'];
    view.set('swf', 0b100);
    settle();
    view.set('swf', 0);
    settle();
    return {
        sp,
        run (op) {
            view.set('swi', op);
            settle();
            for (let tries = 0; step() !== 0 && tries < 12; tries++) tick();
            if (step() !== 0) throw new Error('CALL/RET microstep counter did not reach T1');
            const phases = [];
            for (let microstep = 0; microstep < 6; microstep++) {
                if (microstep >= 3) phases.push([step() + 1, view.active('led_', strobes)]);
                tick();
            }
            return phases;
        }
    };
}

function callReturn (view, circuit) {
    const {run, sp} = callReturnControls(view);
    const callPhases = run(CALL);
    const afterCall = sp();
    run(CALL);
    run(CALL);
    const nested = sp();
    const retPhases = run(RET);
    const afterFirstRet = sp();
    run(RET);
    run(RET);
    view.record('CALL drives address, return value and the down-clock in order',
        [[4, ['esp', 'lm']], [5, ['ep']], [6, ['ei', 'lp', 'spd']]], callPhases);
    view.record('RET drives the up-clock before addressing and reading the slot',
        [[4, ['spu']], [5, ['esp', 'lm']], [6, ['ce', 'lp']]], retPhases);
    view.record('CALL nests SP 0->15->13 and RET unwinds 14->0',
        [15, 13, 14, 0], [afterCall, nested, afterFirstRet, sp()]);

    const fault = inspectCircuit(disconnectTerminal(circuit, 'sp', 'down'));
    fault.settle();
    const broken = callReturnControls(fault);
    const brokenPhases = broken.run(CALL);
    view.record('open CALL down-clock leaves SP at 0 while the controller still drives Spd',
        [0, callPhases[2]], [broken.sp(), brokenPhases[2]]);
}

// C18 fetches its own opcodes. Only the clock, reset and branch flags
// come from the switches. Sample PC and SP at the lamps after every T6.
function nestedControls (view) {
    const flags = value => view.set('swf', value);
    const reset = () => { flags(4); flags(0); };
    const state = () => [view.read('led_pc'), view.read('led_sp')];
    const run = count => Array.from({length: count}, () => {
        view.tick(6);
        return state();
    });
    reset();
    return {flags, reset, state, run};
}

function nestedReturns (view, circuit) {
    const {flags, reset, state, run} = nestedControls(view);
    const calls = [[4, 15], [8, 14], [12, 13]];
    view.record('reset starts at PC 0 with an empty stack', [0, 0], state());
    view.record('CALL saves three distinct addresses while SP descends', calls, run(3));
    view.record('RET restores PC 9, 5 and 1 while SP unwinds', [[9, 14], [5, 15], [1, 0]], run(3));
    flags(1);
    view.record('Z holds JZ at 1', [[1, 0]], run(1));
    flags(2);
    view.record('clearing Z advances to JC and carry holds it at 2', [[2, 0], [2, 0]], run(2));
    flags(0);
    view.record('clearing carry reaches JMP 0 and repeats the first CALL', [[3, 0], [0, 0], [4, 15]], run(3));
    view.tick(4);
    view.record('second CALL at T5 drives the incremented PC', [[5, 15], true, false],
        [state(), view.lit('led_ep'), view.lit('led_lm')]);
    reset();
    view.record('mid-instruction reset restores T1 and the first CALL', [[0, 0], true, true, [4, 15]],
        [state(), view.lit('led_ep'), view.lit('led_lm'), ...run(1)]);

    const edited = edit => {
        const data = structuredClone(circuit.toJSON());
        edit(data);
        return nestedControls(inspectCircuit(reloadBench(circuit, data)));
    };
    const grounded = edited(({wires}) => {
        const index = wires.findIndex(wire => ['from', 'to'].some(side => {
            const pin = wireEndpoint(wire, side);
            return pin?.part === 'ram' && pin.terminal === 'd0';
        }));
        if (index < 0) throw new Error('Missing return-address wire at ram.d0');
        wires[index] = {from: 'gnd1', fromTerminal: 'gnd', to: 'ram', toTerminal: 'd0'};
    });
    view.record('grounded RAM D0 changes the first return from 9 to 8',
        [...calls, [8, 14]], grounded.run(4));
    const stuck = edited(({parts}) => {
        const high = parts.find(part => part.id === 'rom_hi').params.contents;
        high[(RET << 3) | 3] &= ~0x40; // T4 normally clocks SP up before reading RAM.
    });
    view.record('without the RET up-clock SP stays at D and PC reads the wrong slot',
        [...calls, [0, 13]], stuck.run(4));
    const rerouted = edited(({parts}) => {
        const bytes = parts.find(part => part.id === 'program').params.contents;
        bytes[0] = 0x5F;
        bytes[15] = 0x60;
    });
    view.record('patched CALL F returns to the saved PC 1', [[15, 15], [1, 0]], rerouted.run(2));
}

const scripts = {
    'pc102-ram-16x4': memory,
    'pc103-accumulator': accumulator,
    'pc106-control-matrix': view => controlMatrix(view, true),
    'pc107-the-bus': triStateBus,
    'pc108-memory-walker': memoryWalker,
    'pc109-fetch-cycle': fetchCycle,
    'pc110-the-machine': view => machine(view, false),
    'pc111-diode-keypad': diodeKeypad,
    'pc112-control-rom': view => controlMatrix(view, false),
    'pc113-conditional-jump': conditionalJump,
    'pc114-alu-flags': alu,
    'pc115-the-stack': stack,
    'pc116-call-and-return': callReturn,
    'pc117-microcoded-machine': view => machine(view, false),
    'pc118-eight-bit-machine': view => machine(view, true),
    'pc119-nested-returns': nestedReturns
};

export function checkDigitalLesson (bench, circuit) {
    if (!Object.hasOwn(scripts, bench.id)) return null;
    const view = inspectCircuit(circuit);
    view.settle();
    scripts[bench.id](view, circuit);
    return {status: view.checks.every(result => result.ok) ? 'pass' : 'fail', checks: view.checks};
}
