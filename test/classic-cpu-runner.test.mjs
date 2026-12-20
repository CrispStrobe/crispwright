import test from 'node:test';
import assert from 'node:assert/strict';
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
