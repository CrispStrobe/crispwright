// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import test from 'node:test';
import {packagePortableCpu, readInstalledCpu} from '../scripts/package-portable-cpu.mjs';

test('unavailable CPU runner assets fail the build without creating an incomplete installation', async () => {
    const root = await mkdtemp(join(tmpdir(), 'portable-cpu-test-'));
    try {
        await assert.rejects(packagePortableCpu(join(root, 'assets'), async () => ({
            ok: false,
            status: 404
        }), null), /HTTP 404/);
        assert.deepEqual(await readdir(root), []);
    } finally {
        await rm(root, {recursive: true, force: true});
    }
});

test('modified CPU runner assets are rejected before replacing the installed files', async () => {
    const root = await mkdtemp(join(tmpdir(), 'portable-cpu-test-'));
    try {
        const target = join(root, 'assets');
        await mkdir(target);
        await writeFile(join(target, 'LICENSE'), 'previous bytes');
        await assert.rejects(packagePortableCpu(target, async () => new Response('wrong bytes'), null), /SHA-256 mismatch/);
        assert.deepEqual(await readdir(target), ['LICENSE']);
        assert.equal(await readFile(join(target, 'LICENSE'), 'utf8'), 'previous bytes');
    } finally {
        await rm(root, {recursive: true, force: true});
    }
});

test('an unpinned local CPU package never falls back to the network or changes the runner', async t => {
    const root = await mkdtemp(join(tmpdir(), 'portable-cpu-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const target = join(root, 'assets');
    await mkdir(target);
    await writeFile(join(target, 'worker.js'), 'previous bytes');
    await writeFile(join(root, 'SHA256SUMS'), 'fake inventory');
    let requests = 0;
    await assert.rejects(packagePortableCpu(target, () => { requests++; }, root), /Unrecognized CPU package/);
    assert.equal(requests, 0);
    assert.equal(await readFile(join(target, 'worker.js'), 'utf8'), 'previous bytes');
});

const directory = process.env.CW_PORTABLE_CPU_PACKAGE;
if (directory) test('offline CPU import checks the complete package and rolls back to the MIT pin', async t => {
    const root = await mkdtemp(join(tmpdir(), 'portable-cpu-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const source = join(root, 'source');
    const target = join(root, 'assets');
    const verified = await readInstalledCpu(directory);
    for (const [name, bytes] of verified) {
        const path = join(source, name);
        await mkdir(dirname(path), {recursive: true});
        await writeFile(path, bytes);
    }
    await writeFile(join(source, 'SHA256SUMS'), await readFile(join(directory, 'SHA256SUMS')));
    await packagePortableCpu(target);
    const worker = await readFile(join(target, 'worker.js'));
    assert.equal((await readdir(target)).includes('cpu-run.js'), false);
    await writeFile(join(source, 'cpu-run.js'), 'damaged');
    await assert.rejects(packagePortableCpu(target, undefined, source), /cpu-run.js: SHA-256 mismatch/);
    assert.deepEqual(await readFile(join(target, 'worker.js')), worker);
    const mit = await readFile(join(target, 'LICENSE-MIT'));
    await assert.rejects(packagePortableCpu(target, () => new Response('bad'), null), /SHA-256 mismatch/);
    assert.ok((await readdir(target)).includes('NOTICE.md'));
    const requests = [];
    await packagePortableCpu(target, url => {
        requests.push(url);
        return new Response(mit);
    }, null);
    assert.equal(requests.length, 1);
    assert.ok(requests[0].endsWith('/LICENSE'));
    assert.deepEqual(await readFile(join(target, 'LICENSE')), mit);
    for (const name of ['NOTICE.md', 'LICENSE-MIT']) assert.ok(!(await readdir(target)).includes(name));
});
