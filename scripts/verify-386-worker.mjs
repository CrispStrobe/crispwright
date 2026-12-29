// SPDX-License-Identifier: BSD-3-Clause
// node scripts/verify-386-worker.mjs /path/to/Media-Lab/freedos-1200.img [--native]
// For --sieve and --io, set BW_NASM to the absolute path of NASM.
// node scripts/verify-386-worker.mjs /path/to/SIEVE.BIN --sieve [--native] (requires NASM)
// node scripts/verify-386-worker.mjs --io [--native] (NASM, no external guest disk)
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync, mkdtempSync, rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {isAbsolute, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {MessageChannel, Worker} from 'node:worker_threads';
import {setTimeout as delay} from 'node:timers/promises';
import {createDebugRunner} from '../overlay/scratch-gui/src/lib/bw-debug/debug-runner.js';
import {localFreedosVgaMachine} from '../overlay/scratch-gui/src/lib/bw-machines/local-freedos-vga.js';
import {runMachineConfig} from '../overlay/scratch-gui/src/lib/bw-machines/run-machine.js';
import {guestWebMedia} from '../overlay/scratch-gui/src/lib/bw-machines/guest-downloads.js';

function nodeWorker () {
    const {port1, port2} = new MessageChannel();
    const entry = import.meta.resolve('cw-board/i80386-worker-runtime.js');
    const code = `import {workerData} from 'node:worker_threads';
        import {attachI80386Worker} from ${JSON.stringify(entry)};
        attachI80386Worker(workerData);`;
    const thread = new Worker(new URL('data:text/javascript,' + encodeURIComponent(code)), {
        workerData: port2, transferList: [port2]
    });
    thread.on('error', error => port1.dispatchEvent(Object.assign(new Event('error'), {error})));
    port1.terminate = () => { port1.close(); return thread.terminate(); };
    port1.start();
    return port1;
}

// The DOS command prompt runs in 16-bit code. Boot a second guest to
// measure actual protected-mode acceleration independently of that prompt.
const sieve = process.argv.includes('--sieve');
const io = process.argv.includes('--io');
assert.ok(!(io && sieve), 'Choose one guest');
const input = io ? new Uint8Array() : readFileSync(process.argv[2]);
if (!io) assert.equal(createHash('sha256').update(input).digest('hex'), sieve ?
    'ec78198054f2c65a49db577c7110c40f807437dc6dea6163231422a5306d8db8' : guestWebMedia.freedos14.sha256);
const floppy = sieve || io ? new Uint8Array(1200 * 1024) : new Uint8Array(input);
if (sieve || io) {
    const nasm = process.env.BW_NASM;
    assert.ok(nasm && isAbsolute(nasm), 'Set BW_NASM to the absolute path of NASM for --io or --sieve.');
    const dir = mkdtempSync(join(tmpdir(), 'worker-boot-'));
    try {
        const boot = join(dir, 'boot.bin');
        execFileSync(nasm, ['-f', 'bin', '-o', boot, fileURLToPath(new URL(io ? './worker-io-boot.asm' : './worker-sieve-boot.asm', import.meta.url))]);
        const sector = readFileSync(boot);
        // Both NASM 2.16.01 and 3.02 emit these bytes. A different guest
        // cannot provide comparable worker and interpreter measurements.
        assert.equal(createHash('sha256').update(sector).digest('hex'), io ?
            'c6c9318da4d1a11548f0091029f192abe7d693d5aef908d2d2f50264c4d5ece1' :
            '3537a058cefb8d303bd147b59154166673d9383dd42b89a56cd17a8b1502a7fd',
        'Unexpected worker boot sector. Check the NASM version and assembly source.');
        floppy.set(sector);
        floppy.set(input, 512);
    } finally {
        rmSync(dir, {recursive: true, force: true});
    }
}
const rom = file => new Uint8Array(readFileSync(new URL(import.meta.resolve('cw-board/roms/free-at-bios/' + file))));
const hdd = new Uint8Array(306 * 4 * 17 * 512);
hdd[hdd.length - 1] = 0xa5;
const media = {floppy, hdd, bios: rom('BIOS-bochs-legacy'), 'vga-rom': rom('vgabios-lgpl.bin')};
const files = Object.fromEntries(Object.entries(media).map(([name, data]) =>
    [name === 'vga-rom' ? 'vgaRom' : name, {name, size: data.length}]));
const nativeBlocks = process.argv.includes('--native');
const {detail} = await runMachineConfig(localFreedosVgaMachine({...files, nativeBlocks}), {
    worker386: true, controllerConsole: true,
    fetcher: ref => ({bytes: media[ref.url.slice('local-media:'.length)]}),
    dispatch () {}
});
assert.equal(detail.worker386, true);
assert.equal(detail.machineView, 'controller');
globalThis.Worker = nodeWorker;
globalThis.document = {baseURI: 'https://localhost/'};
globalThis.window = new EventTarget();
globalThis.requestAnimationFrame = callback => setTimeout(callback, 4);
globalThis.cancelAnimationFrame = clearTimeout;
const runner = createDebugRunner({targetKind: detail.kind, bootMedia: {...detail, slot: detail.slotId}});
const start = performance.now();
async function until (predicate) {
    const deadline = performance.now() + 30000;
    while (!await predicate()) {
        const {phase, message} = runner.state();
        assert.notEqual(phase, 'error', message);
        if (performance.now() > deadline) throw new Error('Timed out waiting for ' + predicate +
            ' at PC ' + runner.inspect()?.pc + ' (' + phase + ')');
        await delay(12);
    }
}
async function screen () {
    const bytes = await window.__benchTarget.readPhysical(0xb8000, 4000);
    return String.fromCharCode(...bytes.filter((_, n) => n % 2 === 0)).replace(/[^ -~]/g, ' ');
}
try {
    runner.setSpeed(4);
    await runner.start({paused: true});
    assert.equal(runner.state().phase, 'paused', runner.state().message);
    const vector = runner.inspect().pc;
    assert.equal(vector, 0xfffffff0);
    assert.ok(runner.toggleAddressBreakpoint(0x7c00));
    runner.resume();
    await until(() => runner.state().phase === 'paused');
    assert.equal(runner.inspect().pc, 0x7c00);
    assert.equal(runner.state().session.why.cause, 'breakpoint');
    assert.equal(runner.toggleAddressBreakpoint(0x7c00), false);
    runner.resume();
    const bootSectorMs = performance.now() - start;
    assert.equal((await runner.snapshotAtaMaster()).refused?.code, 'snapshot-not-paused');
    if (io) {
        const read = () => window.__benchTarget.readPhysical(0x500, 10);
        await until(async () => (await read())[0] === 0xfa);
        assert.ok(runner.mouseIn({buttons: 1, dx: 2, dy: 4}));
        assert.ok(runner.mouseIn({buttons: 0, dx: 0, dy: 0}));
        assert.ok(runner.sendSerial('AT\r'));
        await until(() => runner.inspect().regs.halted);
        assert.deepEqual(Array.from(await read()), [0xfa, 0x29, 2, 252, 8, 0, 0, 65, 84, 13]);
    } else if (sieve) {
        const expected = 'NATIVE386 SIEVE n=8192 passes=20 primes=1028 sum=3908641';
        await until(() => runner.state().serialOutput?.includes(expected) && runner.inspect().regs.halted);
        assert.equal(runner.inspect().regs.protectedMode, true);
        assert.equal(runner.inspect().pc, 0x10144);
    } else {
        await until(async () => (await screen()).includes('A:\\>'));
        console.log('A> ready');
        assert.ok(runner.video()?.rgba?.length);
        assert.ok(runner.mouseIn({dx: 4, dy: -2, buttons: 0}));
        // An unconfigured mouse must never hold up the keyboard.
        const dir = () => {
            for (const byte of [0x20, 0x17, 0x13, 0x1c]) {
                assert.ok(runner.keyIn(byte) && runner.keyIn(byte | 128));
            }
        };
        dir();
        await until(async () => /bytes free/i.test(await screen()));
        // Change only a copy of the known FAT12 image. A second DIR must
        // read the new root through the guest FDC, without another reset.
        const replacement = floppy.slice();
        replacement[39] ^= 1; // new volume serial
        const root = 15 * 512; // reserved sector and two seven-sector FATs
        let entry = root;
        while (entry < root + 224 * 32 && replacement[entry]) entry += 32;
        assert.ok(entry < root + 224 * 32);
        replacement.fill(0, entry, entry + 32);
        replacement.set(new TextEncoder().encode('DISKSWAPTXT'), entry);
        replacement[entry + 11] = 0x20;
        assert.ok(await runner.replaceFloppy(new Blob([replacement]), () => true, () => true));
        assert.equal(runner.state().phase, 'running');
        dir();
        await until(async () => /DISKSWAP +TXT/i.test(await screen()));
        assert.deepEqual(await runner.captureFloppy(), replacement);
    }
    const before = runner.inspect().regs;
    runner.pause();
    await until(() => runner.inspect().regs !== before);
    assert.ok(runner.state().session.halted);
    assert.equal((await runner.captureFloppy()).length, floppy.length);
    const disk = await runner.snapshotAtaMaster();
    assert.ok(!disk.refused, disk.refused?.reason);
    assert.equal(disk.sha256, createHash('sha256').update(hdd).digest('hex'));
    assert.equal(disk.bytes.at(-1), 0xa5);
    const pc = runner.inspect().pc;
    if (!sieve && !io) {
        assert.equal(runner.step('insn'), undefined);
        await until(() => !runner.state().session.stepping);
        assert.ok(runner.state().session.halted);
    }
    const execution = window.__benchTarget.execution();
    assert.equal(execution.backend, nativeBlocks ? 'wasm' : 'interpreter');
    assert.equal(execution.wasmSteps > 0, sieve && nativeBlocks);
    const receipt = {execution, bootSectorMs, wallMs: performance.now() - start, pc, afterStep: sieve || io ? undefined : runner.inspect().pc, ata: true,
        guestMs: runner.timeMs(), pumps: runner.state().session.pumps, dir: !sieve && !io, changedDisk: !sieve && !io, sieve, io};
    runner.stop();
    assert.equal(runner.state().phase, 'idle');
    await runner.start({paused: true});
    await until(() => runner.inspect().pc === vector);
    console.log(JSON.stringify({...receipt, restart: true}));
} finally {
    runner.destroy();
}
