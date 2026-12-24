import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {loadCircuitModel} from '../scripts/lib/polarity-oracle.mjs';
import {extractMachine} from 'bw-circuit-ui/model/machine-extract.js';
import {extractI8085Machine, extractCdp1802Machine, extractM6809Machine} from 'bw-board';
import {createDebugRunner, runnerCompilesProjectBlocks} from
    '../overlay/scratch-gui/src/lib/bw-debug/debug-runner.js';

const mc6809Rom = new Uint8Array(0x1000);
mc6809Rom.set([0x86, 0x42, 0x20, 0xfc]); // LDA #$42; BRA to the LDA
mc6809Rom.set([0xf0, 0x00], 0xffe);

for (const [kind, rom, entry, serial, mediaEvent] of [
    ['i8085', Uint8Array.of(0x3e, 0x42, 0x76), 0x0000, false, false],
    ['cdp1802', Uint8Array.of(0xf8, 0x42, 0x00), 0x0000, false, true],
    ['m6809', mc6809Rom, 0xf000, true, false]
]) {
    test(`Code runner boots and steps a ${kind} ROM`, async t => {
        const name = `${kind}.bin`;
        const bootMedia = mediaEvent ? {classicCpuKind: kind, slot: 'rom', bytes: rom, name} : null;
        const runner = createDebugRunner({targetKind: kind, bootMedia});
        t.after(() => runner.destroy());
        if (!bootMedia) runner.setFirmware({name, bytes: rom});
        assert.equal(runnerCompilesProjectBlocks({selectedKind: kind}), false);
        await runner.start({paused: true});
        assert.equal(runner.state().phase, 'paused', runner.state().message);
        assert.equal(Boolean(runner.sendSerial), serial);
        assert.deepEqual(runner.readMem('mem', entry, 2), Array.from(rom.slice(0, 2)));

        assert.equal(runner.stepInstruction(), undefined);
        const {regs, flavor} = runner.inspect();
        assert.equal(flavor, 'generic');
        assert.equal(regs.pc, entry + 2);
        assert.equal(kind === 'cdp1802' ? regs.d : regs.a, 0x42);
    });
}

test('Code runner asks for a ROM when a classic CPU has no image', async t => {
    const runner = createDebugRunner({targetKind: 'm6809'});
    t.after(() => runner.destroy());
    await runner.start({paused: true});
    assert.equal(runner.state().phase, 'error');
    assert.match(runner.state().message, /MC6809.*binary ROM file/);
});

const root = new URL('../', import.meta.url);

async function extractLesson (id) {
    const folder = new URL('overlay/scratch-gui/examples/' + id + '/', root);
    const data = JSON.parse(await readFile(new URL('circuit.json', folder), 'utf8'));
    const bytes = new Uint8Array(await readFile(new URL('rom.bin', folder)));
    const {Circuit} = await loadCircuitModel(fileURLToPath(root));
    const circuit = Circuit.fromJSON(data);
    assert.equal(circuit.netlistError, null);
    circuit.setPower(true);
    const result = extractMachine(circuit, {extractI8085Machine, extractCdp1802Machine, extractM6809Machine});
    assert.equal(result.ok, true, result.reasons.join('; '));
    const bootMedia = {slot: 'rom', name: id + '.bin', bytes, machineConfig: result.config,
        wiredClassicBoard: circuit.board, wiredCircuitCurrent: () => true};
    return {circuit, bootMedia, kind: result.kind};
}

for (const [id, control, pin, steps] of [
    ['i8085-trainer', 'sw0', 'out1.q0', 40],
    ['cdp1802-elf', null, 'cpu1.q', 25],
    ['m6809-trainer', 'sw0', 'pia1.PB0', 65]
]) {
    test('The extracted ' + id + ' ROM drives the same Circuit board', async t => {
        const {circuit, bootMedia, kind} = await extractLesson(id);
        const board = circuit.board;
        if (control) circuit.setControl(control, 1);
        board.advanceTo(board.getTime() + 1_000_000n);
        const clockBefore = board.getTime();
        const vm = {runtime: {circuitBoard: board}};
        const runner = createDebugRunner({vm, targetKind: kind, bootMedia});
        t.after(() => runner.destroy());
        await runner.start({paused: true});
        assert.equal(runner.state().phase, 'paused', runner.state().message);
        assert.equal(runner.board(), board);
        let droveHigh = false;
        for (let i = 0; i < steps; i++) {
            runner.stepInstruction();
            droveHigh ||= board.getPinState(pin)?.driveHigh === true;
        }
        assert.equal(droveHigh, true, pin);
        assert.ok(board.getTime() > clockBefore && board.getTime() < clockBefore + 10_000_000n);
    });
}

test('Classic ROM launch rejects stale wiring and a replacement board', async t => {
    const {circuit, bootMedia, kind} = await extractLesson('cdp1802-elf');
    const original = circuit.board;
    const before = original.getTime();
    for (const [runtimeBoard, isCurrent] of [[original, () => false], [{}, () => true]]) {
        const vm = {runtime: {circuitBoard: runtimeBoard}};
        const runner = createDebugRunner({vm, targetKind: kind,
            bootMedia: {...bootMedia, wiredCircuitCurrent: isCurrent}});
        t.after(() => runner.destroy());
        await runner.start({paused: true});
        assert.equal(runner.state().phase, 'error');
        assert.match(runner.state().message, /circuit changed before boot/i);
        assert.equal(original.getTime(), before);
        assert.equal(vm.runtime.circuitBoard, runtimeBoard);
    }
});

test('Classic ROM launch checks the decoded memory before attaching', async t => {
    const {circuit, bootMedia, kind} = await extractLesson('cdp1802-elf');
    const runner = createDebugRunner({vm: {runtime: {circuitBoard: circuit.board}}, targetKind: kind,
        bootMedia: {...bootMedia, bytes: new Uint8Array(257)}});
    t.after(() => runner.destroy());
    await runner.start({paused: true});
    assert.equal(runner.state().phase, 'error');
    assert.match(runner.state().message, /256-byte memory page/);
});
