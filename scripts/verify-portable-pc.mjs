// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Worker} from 'node:worker_threads';
import {packagePortablePc, readInstalledPc} from './package-portable-players.mjs';
import {writeVerified} from './lib/installed-emulator.mjs';

// Original AT fixture. Echo one COM1 byte, copy a 32-bit loop into RAM,
// install flat code/data descriptors, then enter protected mode and halt.
function bootRom() {
    const bios = new Uint8Array(65536);
    bios.set([0xea, 0, 1, 0, 0xf0], 0xfff0);
    bios.set([
        0xfa, 0xba, 0xf8, 3, 0xec, 0xee, // CLI, MOV DX,3F8h, IN AL,DX, OUT DX,AL
        0xb0, 0xd1, 0xe6, 0x64, 0xb0, 3, 0xe6, 0x60, // 8042 A20
        0xb0, 2, 0xe6, 0x92, // fast A20
        0x2e, 0x0f, 1, 0x16, 0, 2, // LGDT CS:[200h]
        0x0f, 0x20, 0xc0, 0x0c, 1, 0x0f, 0x22, 0xc0, // CR0.PE
        0x66, 0xea, 0, 3, 0x0f, 0, 8, 0
    ], 0x100);
    bios.set([23, 0, 8, 2, 0x0f, 0], 0x200);
    bios.set([255, 255, 0, 0, 0, 0x9a, 0xcf, 0, 255, 255, 0, 0, 0, 0x92, 0xcf, 0], 0x210);
    bios.set([
        0xb8, 16, 0, 0, 0, 0x8e, 0xd8, 0x8e, 0xc0, 0xfc, // DS=ES=10h
        0xbe, 0, 4, 15, 0, 0xbf, 0, 0, 16, 0, 0xb9, 32, 0, 0, 0, 0xf3, 0xa4, // F0400h -> 1 MiB
        // Page directory at 1000h, table at 2000h. Identity map low data, ROM and loop.
        0xc7, 5, 0, 16, 0, 0, 3, 32, 0, 0,
        0xc7, 5, 0, 32, 0, 0, 3, 0, 0, 0,
        0xc7, 5, 0xc0, 35, 0, 0, 3, 0, 15, 0,
        0xc7, 5, 0, 36, 0, 0, 3, 0, 16, 0,
        0xb8, 0, 16, 0, 0, 0x0f, 0x22, 0xd8, // CR3
        0x0f, 0x20, 0xc0, 0x0d, 0, 0, 0, 128, 0x0f, 0x22, 0xc0, // CR0.PG
        0xb8, 0, 0, 16, 0, 0xff, 0xe0
    ], 0x300);
    bios.set([
        0x31, 0xc0, 0xb9, 100, 0, 0, 0,
        0x01, 0xc8, 0x49, 0x89, 0xc3, 0x85, 0xc9, 0x75, 0xf7, // ADD, DEC, MOV, TEST, JNZ
        0xa3, 0, 5, 0, 0, 0xf4 // store 5050 at 500h, HLT
    ], 0x400);
    return bios;
}

async function runPlayer(root, bios, nativeBlocks) {
    const {createI80386Worker} = await import(pathToFileURL(join(root, 'player/src/i80386-worker.js')));
    const thread = new Worker(pathToFileURL(join(root, 'bridge.mjs')));
    const worker = new EventTarget();
    thread.on('message', data => worker.dispatchEvent(new MessageEvent('message', {data})));
    thread.on('error', error => worker.dispatchEvent(Object.assign(new Event('error'), {error})));
    worker.postMessage = data => thread.postMessage(data);
    worker.terminate = () => thread.terminate();
    const pc = await createI80386Worker({media: {bios}, nativeBlocks}, {worker, signal: AbortSignal.timeout(30000)});
    try {
        let cold;
        for (const byte of [65, 90]) {
            assert.ok(await pc.sendSerial(byte));
            await pc.resume();
            const result = await pc.advance(1_000_000);
            assert.deepEqual([...result.serial], [byte]);
            assert.equal(result.registers.halted, true);
            assert.equal(result.registers.eax, 5050);
            assert.deepEqual([...await pc.readMemory(0x500, 4)], [186, 19, 0, 0]);
            assert.equal(result.execution.backend, nativeBlocks ? 'wasm' : 'interpreter');
            if (nativeBlocks) assert.ok(result.execution.wasmSteps > 0);
            if (cold) {
                // Machine time spans warm resets. The processor counter restarts.
                assert.ok(result.registers.cycles > cold.registers.cycles);
                assert.deepEqual(result.registers, {...cold.registers, cycles: result.registers.cycles});
                return cold;
            }
            cold = result;
            const reset = await pc.reset();
            assert.equal(reset.registers.pc, 0xfffffff0);
            assert.equal(reset.execution.wasmSteps, 0);
        }
    } finally {
        pc.close();
    }
}

const directory = process.argv[2] || process.env.CW_PORTABLE_PC_PACKAGE;
if (!directory) throw new Error('Supply an installed @crispstrobe/pc-emulator directory');
const root = await mkdtemp(join(tmpdir(), 'cw-pc-parity-'));
try {
    await packagePortablePc(join(root, 'player'), undefined, directory);
    await writeVerified(join(root, 'cli'), await readInstalledPc(directory));
    await writeFile(join(root, 'package.json'), '{"type":"module"}');
    await writeFile(join(root, 'bridge.mjs'), `
        import {parentPort} from 'node:worker_threads';
        globalThis.addEventListener = parentPort.addEventListener.bind(parentPort);
        globalThis.postMessage = parentPort.postMessage.bind(parentPort);
        await import('./player/src/i80386-worker-entry.js');
    `);
    const bios = bootRom();
    await writeFile(join(root, 'boot.bin'), bios);
    let reference;
    for (const native of [false, true]) {
        const result = await runPlayer(root, bios, native);
        if (native) assert.deepEqual(result.registers, reference);
        else reference = result.registers;
        const report = result.execution.backend + '.json';
        const output = execFileSync(process.execPath, ['cli/scripts/pc-run.mjs', '--bios', 'boot.bin',
            '--guest-ms', '1', '--serial-in', '0:65', '--report', report, ...(native ? ['--native-blocks'] : [])],
        {cwd: root, timeout: 30000});
        const cli = JSON.parse(await readFile(join(root, report)));
        assert.deepEqual(output, Buffer.from(result.serial));
        assert.deepEqual(cli.registers, result.registers);
        assert.equal(cli.execution.backend, result.execution.backend);
        assert.equal(cli.execution.wasmSteps, result.execution.wasmSteps);
        console.log(result.execution.backend, result.execution.wasmSteps, 'WASM instructions, CLI and worker agree');
    }
} finally {
    await rm(root, {recursive: true, force: true});
}
