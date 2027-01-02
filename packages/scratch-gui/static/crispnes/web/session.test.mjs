// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {openCartridge} from './session.mjs';

const rom = await readFile(new URL('../tests/demo_rom/crispnes_demo.nes', import.meta.url));

test('bundled cartridge renders, moves with the controller and generates PCM', async () => {
    const cart = await openCartridge(rom);
    try {
        assert.equal(cart.width, 256);
        assert.equal(cart.height, 240);
        for (let i = 0; i < 10; i++) cart.step();
        const idle = cart.pixels().slice();
        assert.equal(idle.length, 256 * 240 * 4);
        assert.ok(idle.some((value, i) => i % 4 !== 3 && value > 0));
        let heardTone = false;
        for (let i = 0; i < 10; i++) {
            cart.step(129);
            heardTone ||= cart.audio().some(value => value !== 0);
        }
        assert.notDeepEqual(cart.pixels(), idle);
        assert.ok(heardTone);
        cart.reset();
        for (let i = 0; i < 10; i++) cart.step();
        assert.deepEqual(cart.pixels(), idle);
    } finally {
        cart.close();
    }
});

test('rejects invalid header and truncated cartridges', async () => {
    await assert.rejects(openCartridge(new Uint8Array(16)), /cartridge image/);
    await assert.rejects(openCartridge(rom.subarray(0, 16)), /could not load/);
});

test('debugger reads the reset vector, steps, stops at a breakpoint, and resumes', async () => {
    const cart = await openCartridge(rom);
    try {
        const {PC: reset} = cart.registers();
        assert.equal(reset, cart.peek(0xfffc) | (cart.peek(0xfffd) << 8));
        assert.deepEqual(Object.keys(cart.registers()), ['PC', 'A', 'X', 'Y', 'SP', 'P']);
        assert.ok(cart.stepInstruction() > 0);
        const {PC: next} = cart.registers();
        assert.notEqual(next, reset);
        cart.setBreakpoint(next);
        cart.step();
        assert.equal(cart.breakpointHit(), true);
        assert.equal(cart.registers().PC, next);
        assert.ok(cart.stepInstruction() > 0);
        assert.notEqual(cart.registers().PC, next);
        cart.setBreakpoint(null);
        cart.step();
        assert.equal(cart.breakpointHit(), false);
        assert.throws(() => cart.peek(0x10000), RangeError);
        assert.throws(() => cart.setBreakpoint(-1), RangeError);
        assert.throws(() => cart.setBreakpoint(0.5), RangeError);
    } finally {
        cart.close();
    }
});

test('saves and restores portable binary game state', async () => {
    const cart = await openCartridge(rom);
    try {
        for (let i = 0; i < 12; i++) cart.step(129);
        const saved = cart.saveState();
        assert.ok(saved.length > 2048);
        cart.step(0);
        const expected = cart.pixels().slice();

        for (let i = 0; i < 15; i++) cart.step(0);
        cart.loadState(saved);
        cart.step(0);
        assert.deepEqual(cart.pixels(), expected);

        const corrupt = saved.slice();
        corrupt[corrupt.length - 1] ^= 0xff;
        assert.throws(() => cart.loadState(corrupt), /could not load/i);
    } finally {
        cart.close();
    }
});

test('JSNES runs the same original cartridge with video, controller input and audio', async () => {
    const {openJsnes} = await import('./jsnes-session.mjs');
    const idle = await openJsnes(rom);
    const driven = await openJsnes(rom);
    for (let frame = 0; frame < 10; frame++) {
        idle.step();
        driven.step(129);
    }
    assert.ok(idle.pixels().some((value, i) => i % 4 !== 3 && value > 0));
    assert.notDeepEqual(driven.pixels(), idle.pixels());
    assert.ok(driven.audio().length > 500);
});

test('micro:bit v2 JS .hex builder matches firmware/microbit_v2/pack_hex.py byte-for-byte', async () => {
    const {execFileSync} = await import('node:child_process');
    const {mkdtemp, rm} = await import('node:fs/promises');
    const {tmpdir} = await import('node:os');
    const {join} = await import('node:path');
    const {fileURLToPath} = await import('node:url');
    const {packMicrobitNesHex, MB_NES_MAX_SLOT} = await import('./microbit-hex.mjs');

    const fwBin = new Uint8Array(await readFile(new URL('../dist/microbit_v2/CrispNES_MicrobitV2_EF08282.bin', import.meta.url)));
    const pyPacker = fileURLToPath(new URL('../firmware/microbit_v2/pack_hex.py', import.meta.url));
    const demoPath = fileURLToPath(new URL('../tests/demo_rom/crispnes_demo.nes', import.meta.url));
    const tmp = await mkdtemp(join(tmpdir(), 'crispnes-hex-'));
    try {
        // 1-game pack comparison
        const out1 = join(tmp, 'one.hex');
        execFileSync('python3', [pyPacker, demoPath, out1]);
        const pyHex1 = await readFile(out1, 'ascii');
        const jsRes1 = packMicrobitNesHex(fwBin, [{filename: 'crispnes_demo.nes', bytes: rom}]);
        assert.equal(jsRes1.hex, pyHex1);
        assert.equal(jsRes1.games.length, 1);

        // 3-game pack comparison
        const out3 = join(tmp, 'three.hex');
        execFileSync('python3', [pyPacker, demoPath, demoPath, demoPath, '-o', out3]);
        const pyHex3 = await readFile(out3, 'ascii');
        const jsRes3 = packMicrobitNesHex(fwBin, [
            {filename: 'crispnes_demo.nes', bytes: rom},
            {filename: 'crispnes_demo.nes', bytes: rom},
            {filename: 'crispnes_demo.nes', bytes: rom}
        ]);
        assert.equal(jsRes3.hex, pyHex3);
        assert.equal(jsRes3.games.length, 3);
        assert.equal(jsRes3.maxPackBytes, MB_NES_MAX_SLOT);

        // Reject invalid header & >400 KB overflow
        assert.throws(() => packMicrobitNesHex(fwBin, [{filename: 'bad.nes', bytes: new Uint8Array(32)}]), /valid iNES/i);
        const huge = new Uint8Array(MB_NES_MAX_SLOT + 16);
        huge.set([0x4E, 0x45, 0x53, 0x1A], 0);
        assert.throws(() => packMicrobitNesHex(fwBin, [{filename: 'huge.nes', bytes: huge}]), /too large/i);
    } finally {
        await rm(tmp, {recursive: true, force: true});
    }
});
