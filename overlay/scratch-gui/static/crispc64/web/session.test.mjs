// SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {openC64} from './session.mjs';

const basic = new Uint8Array(await readFile(new URL('../roms/basic.bin', import.meta.url)));
const kernal = new Uint8Array(await readFile(new URL('../roms/kernal.bin', import.meta.url)));
const chargen = new Uint8Array(await readFile(new URL('../roms/chargen.bin', import.meta.url)));
const demo = new Uint8Array(await readFile(new URL('../tests/demo_prg/crispc64_demo.prg', import.meta.url)));

test('CrispC64 boots open ROMs, runs MIT demo, and saves/restores game state', async () => {
    const c64 = await openC64({basic, kernal, chargen});
    try {
        assert.equal(c64.width, 384);
        assert.equal(c64.height, 240);
        c64.boot(135);
        c64.loadPrg(demo, true);
        for (let i = 0; i < 8; i++) c64.step((1 << 3) | (1 << 4));
        const saved = c64.saveState();
        assert.ok(saved.length > 65536);

        c64.step(0);
        const expected = c64.pixels().slice();
        const audioSamples = c64.audio();
        assert.ok(audioSamples.length > 500);

        for (let i = 0; i < 12; i++) c64.step(1 << 2);
        c64.loadState(saved);
        c64.step(0);
        assert.deepEqual(c64.pixels(), expected);

        const corrupt = saved.slice();
        corrupt[corrupt.length - 1] ^= 0xff;
        assert.throws(() => c64.loadState(corrupt), /could not load/i);
    } finally {
        c64.close();
    }
});

test('CrispC64 micro:bit v2 JS .hex builder matches firmware/microbit_v2/pack_hex.py byte-for-byte', async () => {
    const {execFileSync} = await import('node:child_process');
    const {mkdtemp, rm} = await import('node:fs/promises');
    const {tmpdir} = await import('node:os');
    const {join} = await import('node:path');
    const {fileURLToPath} = await import('node:url');
    const {packMicrobitC64Hex} = await import('./microbit-hex.mjs');

    const fwBin = new Uint8Array(await readFile(new URL('../dist/microbit_v2/CrispC64_MicrobitV2_EF08282.bin', import.meta.url)));
    const pyPacker = fileURLToPath(new URL('../firmware/microbit_v2/pack_hex.py', import.meta.url));
    const demoPath = fileURLToPath(new URL('../tests/demo_prg/crispc64_demo.prg', import.meta.url));
    const tmp = await mkdtemp(join(tmpdir(), 'crispc64-hex-'));
    try {
        const outHex = join(tmp, 'demo.hex');
        execFileSync('python3', [pyPacker, demoPath, outHex]);
        const pyHex = await readFile(outHex, 'ascii');
        const jsRes = packMicrobitC64Hex(fwBin, demo, 'crispc64_demo.prg');
        assert.equal(jsRes.hex, pyHex);
        assert.equal(jsRes.kind, 'prg');
    } finally {
        await rm(tmp, {recursive: true, force: true});
    }
});
