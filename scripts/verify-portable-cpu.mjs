// SPDX-License-Identifier: BSD-3-Clause
// Exercise the actual staged browser worker in a Node thread. Only the
// message transport is adapted. Never run code from the unverified directory.
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {execFileSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {Worker} from 'node:worker_threads';
import {packagePortableCpu, readInstalledCpu} from './package-portable-cpu.mjs';

const directory = process.argv[2] || process.env.CW_PORTABLE_CPU_PACKAGE;
if (!directory) throw new Error('Supply an installed @crispstrobe/cpu-cores directory');
const root = await mkdtemp(join(tmpdir(), 'cw-cpu-parity-'));
const target = join(root, 'portable-cpu');
let worker;
try {
    await packagePortableCpu(target, undefined, directory);
    const verified = await readInstalledCpu(directory);
    for (const name of ['LICENSE', 'LICENSE-MIT', 'NOTICE.md', 'demo/index.html', 'demo/app.js', 'demo/style.css']) {
        assert.deepEqual(await readFile(join(target, name)), verified.get(name));
    }
    await writeFile(join(root, 'package.json'), '{"type":"module"}');
    const cliRoot = join(root, 'cli');
    for (const [name, bytes] of verified) {
        const file = join(cliRoot, name);
        await mkdir(dirname(file), {recursive: true});
        await writeFile(file, bytes);
    }
    await writeFile(join(root, 'bridge.mjs'), `
        import {parentPort} from 'node:worker_threads';
        globalThis.addEventListener = (name, fn) => parentPort.on(name, data => fn({data}));
        globalThis.postMessage = data => parentPort.postMessage(data);
        await import('./portable-cpu/worker.js');
    `);
    worker = new Worker(join(root, 'bridge.mjs'));
    let id = 0;
    const send = async request => {
        worker.postMessage({...request, id: ++id, peek: [0x4000]});
        const [message] = await once(worker, 'message', {signal: AbortSignal.timeout(15000)});
        assert.equal(message.id, id);
        if (!message.ok) throw new Error(message.error);
        return message.result;
    };
    for (const cpu of ['w65c02', 'nmos6502', 'z80']) {
        const z80 = cpu === 'z80';
        const rom = Uint8Array.from(z80 ? [0x3e, 8, 0x32, 0, 0x40, 0x3d, 0x20, 0xfa] :
            [0xa2, 8, 0x8e, 0, 0x40, 0xca, 0xd0, 0xfa]);
        const start = await send({command: 'load', cpu, rom});
        assert.equal(start.registers.pc, 0x200);
        assert.equal(start.memory[0].value, 0);
        await assert.rejects(send({command: 'run', steps: 100001}), /at most/);
        for (let n = 8; n; n--) {
            const step = await send({command: 'run', steps: n === 8 ? 2 : 3});
            assert.equal(step.memory[0].value, n);
        }
        const stepped = await send({command: 'run', steps: 2});
        assert.deepEqual(await send({command: 'reset'}), start);
        const end = await send({command: 'run', steps: 25});
        assert.deepEqual({...stepped, steps: end.steps}, end);
        assert.equal(end.steps, 25);
        assert.equal(end.registers.pc, 0x208);
        assert.equal(end.cycles, z80 ? 234 : 73);
        assert.equal(end.memory[0].value, 1);
        await writeFile(join(root, 'counter.bin'), rom);
        const cli = execFileSync(process.execPath, ['cli/cpu-run.js', '--cpu', cpu,
            '--steps', '25', '--peek', '0x4000', 'counter.bin'], {cwd: root, timeout: 15000});
        assert.deepEqual(JSON.parse(cli), end);
        console.log(cpu, end.steps, 'instructions,', end.cycles, 'cycles, worker and CLI agree');
    }
} finally {
    await worker?.terminate();
    await rm(root, {recursive: true, force: true});
}
