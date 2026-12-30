// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {stagePinnedBrowserAssets} from '../scripts/lib/stage-pinned-browser-assets.mjs';
import {writeVerified} from '../scripts/lib/installed-emulator.mjs';
import {packagePortablePc, readInstalledPc} from '../scripts/package-portable-players.mjs';

const sha = bytes => createHash('sha256').update(bytes).digest('hex');

test('offline player staging reuses verified files and repairs only the changed file', async t => {
    const target = await mkdtemp(join(tmpdir(), 'portable-player-test-'));
    t.after(() => rm(target, {recursive: true, force: true}));
    const bytes = {'index.html': '<p>Player</p>', 'src/worker.js': 'export {};'};
    const config = {
        label: 'Test player',
        sourceUrl: name => name,
        files: Object.fromEntries(Object.entries(bytes).map(([name, content]) => [name, sha(content)]))
    };
    const requests = [];
    const fetch = async path => {
        requests.push(path);
        return new Response(bytes[path]);
    };
    await stagePinnedBrowserAssets(target, config, fetch);
    assert.deepEqual(requests.sort(), ['index.html', 'src/worker.js']);
    requests.length = 0;
    await stagePinnedBrowserAssets(target, config, fetch);
    assert.deepEqual(requests, []);
    await writeFile(join(target, 'src/worker.js'), 'modified');
    await stagePinnedBrowserAssets(target, config, fetch);
    assert.deepEqual(requests, ['src/worker.js']);
    assert.equal(await readFile(join(target, 'src/worker.js'), 'utf8'), bytes['src/worker.js']);
});

test('a late player asset failure leaves every installed file intact', async t => {
    const root = await mkdtemp(join(tmpdir(), 'portable-player-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const target = join(root, 'assets');
    await mkdir(target);
    await writeFile(join(target, '0.js'), 'old content');
    const config = {
        label: 'Test player',
        sourceUrl: name => name,
        files: Object.fromEntries(Array.from({length: 10}, (_, index) => [`${index}.js`, sha('new content')]))
    };
    await assert.rejects(stagePinnedBrowserAssets(target, config,
        async path => new Response(path === '9.js' ? 'wrong bytes' : 'new content')), /9\.js: SHA-256 mismatch/);
    assert.deepEqual(await readdir(root), ['assets']);
    assert.deepEqual(await readdir(target), ['0.js']);
    assert.equal(await readFile(join(target, '0.js'), 'utf8'), 'old content');
});

test('the 386 installer resolves its player and runtime files from one immutable supplier revision', async t => {
    const root = await mkdtemp(join(tmpdir(), 'portable-player-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const requests = [];
    await assert.rejects(packagePortablePc(join(root, 'assets'), async url => {
        requests.push(url);
        return new Response(null, {status: 404});
    }, null), /386 PC player asset .*: HTTP 404/);
    assert.ok(requests.length > 0);
    const pin = new URL(requests[0]).pathname.split('/')[3];
    assert.match(pin, /^[a-f0-9]{40}$/);
    for (const url of requests) assert.equal(new URL(url).pathname.split('/')[3], pin);
    assert.ok(requests.some(url => url.endsWith('/packages/pc-emulator/player/index.html')));
    assert.deepEqual(await readdir(root), []);
});

test('a busy or dropped source is asked again, and gives up after six retries', async t => {
    const root = await mkdtemp(join(tmpdir(), 'portable-player-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const config = {label: 'Test player', sourceUrl: name => name, files: {'worker.js': sha('content')}};
    const answers = [() => new Response(null, {status: 429}), () => { throw new TypeError('fetch failed'); },
        () => new Response(null, {status: 503}), () => new Response('content')];
    const waits = [];
    const wait = async ms => { waits.push(ms); };
    await stagePinnedBrowserAssets(join(root, 'assets'), config, async () => answers.shift()(), wait);
    assert.equal(await readFile(join(root, 'assets', 'worker.js'), 'utf8'), 'content');
    assert.equal(waits.length, 3);
    assert.ok(waits[0] < waits[1] && waits[1] < waits[2]);

    let requests = 0;
    await assert.rejects(stagePinnedBrowserAssets(join(root, 'busy'), config,
        async () => { requests++; return new Response(null, {status: 503}); }, wait), /worker\.js: HTTP 503/);
    assert.equal(requests, 7);
    assert.deepEqual(await readdir(root), ['assets']);
});

test('a missing file or a wrong hash is not asked for again', async t => {
    const root = await mkdtemp(join(tmpdir(), 'portable-player-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const config = {label: 'Test player', sourceUrl: name => name, files: {'worker.js': sha('content')}};
    const wait = async () => assert.fail('no retry expected');
    for (const [answer, message] of [[() => new Response(null, {status: 404}), /HTTP 404/],
        [() => new Response('other'), /SHA-256 mismatch/]]) {
        let requests = 0;
        await assert.rejects(stagePinnedBrowserAssets(join(root, 'assets'), config,
            async () => { requests++; return answer(); }, wait), message);
        assert.equal(requests, 1);
    }
});

test('a file GitHub keeps refusing comes from the mirror of the same commit', async t => {
    const root = await mkdtemp(join(tmpdir(), 'portable-player-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const commit = 'a'.repeat(40);
    const config = {
        label: 'Test player',
        sourceUrl: name => `https://raw.githubusercontent.com/owner/repo/${commit}/src/${name}`,
        files: {'worker.js': sha('content')}
    };
    const stage = async (directory, mirrored) => {
        const requests = [];
        await stagePinnedBrowserAssets(join(root, directory), config, async url => {
            requests.push(new URL(url));
            return requests.at(-1).hostname === 'cdn.jsdelivr.net' ? mirrored() : new Response(null, {status: 503});
        }, async () => {}).finally(() => { stage.requests = requests; });
    };
    await stage('assets', () => new Response('content'));
    assert.equal(await readFile(join(root, 'assets', 'worker.js'), 'utf8'), 'content');
    assert.equal(stage.requests.length, 2);
    assert.equal(stage.requests[1].pathname, `/gh/owner/repo@${commit}/src/worker.js`);
    // The mirror is held to the same hash, and its own refusal does not end the retries.
    await assert.rejects(stage('changed', () => new Response('other')), /SHA-256 mismatch/);
    await assert.rejects(stage('refused', () => new Response(null, {status: 403})), /HTTP 503/);
    assert.equal(stage.requests.length, 7);
});

test('unverified local PC inventories cannot alter the player or trigger a network fallback', async t => {
    const root = await mkdtemp(join(tmpdir(), 'pc-player-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    await writeFile(join(root, 'SHA256SUMS'), 'fake inventory');
    let requests = 0;
    await assert.rejects(packagePortablePc(join(root, 'target'), () => { requests++; }, root),
        /Unrecognized 386 PC package inventory/);
    assert.equal(requests, 0);
    assert.deepEqual(await readdir(root), ['SHA256SUMS']);
});

const directory = process.env.CW_PORTABLE_PC_PACKAGE;
if (directory) test('offline PC repairs staged files and rejects damaged WASM before updating', async t => {
    const root = await mkdtemp(join(tmpdir(), 'pc-player-test-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const target = join(root, 'target');
    const source = join(root, 'source');
    const verified = await readInstalledPc(directory);
    await writeVerified(source, verified);
    await writeFile(join(source, 'SHA256SUMS'), await readFile(join(directory, 'SHA256SUMS')));
    await packagePortablePc(target);
    for (const name of ['LICENSE', 'LICENSE-MIT', 'NOTICE.md', 'player/index.html', 'player/player.js',
        'src/i80386-worker-entry.js', 'src/experimental/i80386-block-spike.c', 'wasm/i80386-block-spike.wasm']) {
        assert.deepEqual(await readFile(join(target, name)), verified.get(name));
    }
    const names = await readdir(target);
    for (const name of ['scripts', 'package.json', 'pc-serve.mjs']) assert.ok(!names.includes(name));
    const page = join(target, 'player/index.html');
    await writeFile(page, 'previous');
    await writeFile(join(source, 'wasm/i80386-block-spike.wasm'), 'damaged');
    await assert.rejects(packagePortablePc(target, undefined, source), /wasm: SHA-256 mismatch/);
    assert.equal(await readFile(page, 'utf8'), 'previous');
    await packagePortablePc(target);
    assert.deepEqual(await readFile(page), verified.get('player/index.html'));
});
