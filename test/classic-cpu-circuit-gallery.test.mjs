import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {loadCircuitModel} from '../scripts/lib/polarity-oracle.mjs';
import {circuitGalleryExample} from '../overlay/scratch-gui/src/lib/example-bench.js';

const root = new URL('../overlay/scratch-gui/native-examples/', import.meta.url);
const read = async file => readFile(new URL(file, root), 'utf8');
const catalog = JSON.parse(await read('index.json'));
const {Circuit} = await loadCircuitModel(fileURLToPath(new URL('../', import.meta.url)));
const cardIds = ['cdp1802-elf-front-panel', 'i8085-trainer-port-interrupt', 'm6809-trainer-pia-acia'];

async function open(id, {disconnect} = {}) {
    const entry = catalog.find(item => item.id === id);
    const card = circuitGalleryExample(entry);
    assert.ok(card?.files.circuit);
    const data = JSON.parse(await read(card.files.circuit));
    if (disconnect) data.wires = data.wires.filter(wire => wire.to.terminal !== disconnect);
    const circuit = Circuit.fromJSON(data);
    assert.equal(circuit.netlistError, null);
    circuit.setPower(true);
    function tick(ms) {
        for (let remaining = ms; remaining > 0; remaining -= 16) {
            const frameNs = BigInt(Math.min(16, remaining)) * 1_000_000n;
            const receipt = circuit.advanceToLive(circuit.board.getTime() + frameNs, {maxSteps: 128});
            assert.equal(receipt.completed, true, 'the trainer ran within one renderer frame budget');
        }
    }
    return {circuit, data, tick, board: circuit.board};
}

test('the three native gallery cards preserve ROM bytes on a Circuit save and reopen', async () => {
    for (const id of cardIds) {
        const {circuit, data} = await open(id);
        const card = catalog.find(item => item.id === id);
        assert.ok((await read(card.files.intro)).includes('RUN'));
        assert.ok((await read(card.files.introDE)).includes('RUN'));
        const restored = Circuit.fromJSON(JSON.parse(JSON.stringify(circuit.toJSON())));
        assert.equal(restored.netlistError, null);
        assert.deepEqual(restored.parts.find(part => part.id === 'trainer').params.program,
            data.parts.find(part => part.id === 'trainer').params.program);
        assert.equal(restored.board.getDeviceState('trainer').machine.cycles, 0);
    }
});

test('the ELF Q LED follows EF1 only while execution is enabled and its wire is intact', async () => {
    for (const disconnect of [undefined, 'EF1']) {
        const {board, tick} = await open(cardIds[0], {disconnect});
        const elf = board.getDeviceState('trainer').machine;
        tick(300);
        assert.equal(elf.mode, 'load');
        assert.equal(elf.cycles, 0);
        board.setControl('run', 1);
        tick(500);
        assert.ok(board.ledBrightnessNow('lamp0') < 0.001);
        board.setControl('ef1', 1);
        tick(500);
        assert.equal(board.ledBrightnessNow('lamp0') > 0.05, !disconnect);
        board.setControl('ef1', 0);
        tick(500);
        assert.ok(board.ledBrightnessNow('lamp0') < 0.001);
        board.setControl('run', 0);
        const cycles = elf.cycles;
        tick(500);
        assert.equal(elf.mode, 'load');
        assert.equal(elf.cycles, cycles);
    }
});

test('ELF LOAD deposits program bytes on the same board that drives Q', async () => {
    const {board, tick} = await open(cardIds[0]);
    const elf = board.getDeviceState('trainer').machine;
    assert.equal(board.setDeviceControl('trainer', 'depositByte', 0x7b), true);
    assert.equal(board.setDeviceControl('trainer', 'depositByte', 0x00), true);
    assert.equal(elf.r[0], 2);
    board.setControl('run', 1);
    assert.equal(board.setDeviceControl('trainer', 'depositByte', 0x7a), false);
    tick(500);
    assert.equal(elf.waiting, true);
    assert.ok(board.ledBrightnessNow('lamp0') > 0.05);
    board.setControl('run', 0);
    assert.equal(elf.r[0], 0);
});

test('the 8085 reads the wired input and latches an interrupt indicator on port $42', async () => {
    for (const disconnect of [undefined, 'RST75']) {
        const {board, tick} = await open(cardIds[1], {disconnect});
        board.setControl('run', 1);
        tick(250);
        board.setControl('in0', 1);
        tick(250);
        assert.ok(board.ledBrightnessNow('lamp0') > 0.05);
        assert.ok(board.ledBrightnessNow('lamp1') < 0.001);
        board.setControl('rst75', 1);
        tick(600);
        const machine = board.getDeviceState('trainer').machine;
        assert.equal(machine.interruptLog.filter(irq => irq.kind === 'rst75').length, disconnect ? 0 : 1);
        assert.equal(board.ledBrightnessNow('lamp1') > 0.05, !disconnect);
        board.setControl('trap', 1);
        tick(450);
        assert.equal(machine.interruptLog.at(-1).kind, 'trap');
        assert.equal(board.ledBrightnessNow('lamp1') > 0.05, Boolean(disconnect));
    }
});

test('the MC6809 echoes wired PA0 on PB0 and receives an independent ACIA byte', async () => {
    for (const disconnect of [undefined, 'PA0']) {
        const {board, tick} = await open(cardIds[2], {disconnect});
        assert.equal(board.setDeviceControl('trainer', 'serialIn', 0x41), false);
        board.setControl('run', 1);
        tick(700);
        const trainer = board.getDeviceState('trainer').machine;
        assert.equal(String.fromCharCode(...trainer.serialOut), '>\n');
        assert.ok(board.ledBrightnessNow('lamp0') < 0.001);
        board.setControl('pa0', 1);
        assert.equal(board.setDeviceControl('trainer', 'serialIn', 0x41), true);
        assert.equal(board.setDeviceControl('trainer', 'serialIn', 0x42), false, 'a pending byte cannot be overwritten');
        tick(700);
        assert.equal(board.ledBrightnessNow('lamp0') > 0.05, !disconnect);
        assert.equal(String.fromCharCode(...trainer.serialOut), '>\nA');
    }
});

test('the 8085 bus gallery circuit uses the placed SRAM and refuses the demo with ALE open', async () => {
    const exampleId = 'i8085-wired-sram-bus';
    for (const aleConnected of [true, false]) {
        const {circuit, board, tick} = await open(exampleId);
        assert.equal(Circuit.fromJSON(circuit.toJSON()).netlistError, null);
        const sram = board.getDeviceState('ram').mem;
        const bootOpcode = sram[0];
        const portAliasByte = sram[0x42];
        if (!aleConnected) board.setControl('link', 0);
        board.setControl('run', 1);
        tick(750);
        assert.equal(board.ledBrightnessNow('lamp') > 0.05, aleConnected);
        assert.deepEqual(Array.from(sram.slice(0x2000, 0x2002)), aleConnected ? [0x11, 0x22] : [0, 0]);
        assert.equal(sram[0], bootOpcode);
        assert.equal(sram[0x42], portAliasByte);
        if (!aleConnected) assert.equal(board.getDeviceState('latch').reg, 0);
    }
});

test('the 8085 SRAM lesson wakes from HLT on wired RST 7.5 and TRAP', async () => {
    const id = 'i8085-wired-sram-bus';
    for (const disconnect of [undefined, 'RST75']) {
        const {board, tick} = await open(id, {disconnect});
        const ram = board.getDeviceState('ram').mem;
        board.setControl('run', 1);
        tick(750);
        const cpu = board.getDeviceState('cpu').machine;
        assert.equal(cpu.halted, true);
        assert.equal(cpu.pc, 0x65);

        board.setControl('rst75', 1);
        tick(500);
        assert.equal(cpu.interruptLog.some(irq => irq.vector === 0x3c), !disconnect);
        assert.equal(board.ledBrightnessNow('irq-lamp') > 0.05, !disconnect);
        assert.equal(ram[0x2002], disconnect ? 0 : 0x75);
        assert.deepEqual([...ram.slice(0x6ffe, 0x7000)], disconnect ? [0, 0] : [0x65, 0]);
        assert.equal(cpu.halted, true);

        board.setControl('trap', 1);
        tick(500);
        assert.equal(cpu.interruptLog.at(-1).vector, 0x24);
        assert.equal(ram[0x2003], 0x24);
        assert.ok(board.ledBrightnessNow('irq-lamp') < 0.001);
        assert.equal(cpu.pc, 0x65);
        assert.equal(cpu.halted, true);
    }
});
