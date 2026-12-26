// One fallback for pinned GitHub raw downloads (overlay/scratch-gui/src/lib/raw-mirror.js),
// and the census of the runtime fetch sites that must use it.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {fetchVerifiedRaw, passingStatus, rawMirrorUrl} from '../overlay/scratch-gui/src/lib/raw-mirror.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHA = 'a'.repeat(40);
const RAW = `https://raw.githubusercontent.com/owner/repo/${SHA}/dir/file.bin`;
const COPY = `https://cdn.jsdelivr.net/gh/owner/repo@${SHA}/dir/file.bin`;

test('only a raw URL at a full commit sha has a mirror', () => {
    assert.equal(rawMirrorUrl(RAW), COPY);
    assert.equal(rawMirrorUrl(`https://raw.githubusercontent.com/owner/repo/main/dir/file.bin`), null);
    assert.equal(rawMirrorUrl(`https://raw.githubusercontent.com/owner/repo/${SHA.slice(1)}/x`), null);
    assert.equal(rawMirrorUrl(`${RAW}?token=1`), null);
    assert.equal(rawMirrorUrl('https://github.com/owner/repo/releases/download/v1/x.bin'), null);
    for (const status of [408, 429, 500, 502, 503]) assert.ok(passingStatus(status), status);
    for (const status of [400, 403, 404, 410]) assert.ok(!passingStatus(status), status);
});

test('a refusing raw host is answered by the copy; a missing file and a branch are not', async () => {
    const asked = [];
    const busy = async url => { asked.push(url); return url === COPY ? new Response('copy') : new Response('', {status: 503}); };
    assert.equal(await (await fetchVerifiedRaw(RAW, busy)).text(), 'copy');
    assert.deepEqual(asked, [RAW, COPY]);

    asked.length = 0;
    const missing = await fetchVerifiedRaw(RAW, async url => { asked.push(url); return new Response('', {status: 404}); });
    assert.equal(missing.status, 404);
    assert.deepEqual(asked, [RAW]);

    asked.length = 0;
    const branch = 'https://raw.githubusercontent.com/owner/repo/main/x';
    assert.equal((await fetchVerifiedRaw(branch, async url => { asked.push(url); return new Response('', {status: 503}); })).status, 503);
    assert.deepEqual(asked, [branch]);
});

test('when both hosts fail, the original answer or error stands', async () => {
    assert.equal((await fetchVerifiedRaw(RAW, async () => new Response('', {status: 503}))).status, 503);
    await assert.rejects(fetchVerifiedRaw(RAW, async url => {
        if (url === RAW) throw new TypeError('raw down');
        throw new TypeError('copy down');
    }), /raw down/);
    const viaCopy = await fetchVerifiedRaw(RAW, async url => {
        if (url === RAW) throw new TypeError('raw down');
        return new Response('copy');
    });
    assert.equal(await viaCopy.text(), 'copy');
});

test('an aborted request is not sent to the copy', async () => {
    const controller = new AbortController();
    controller.abort();
    const asked = [];
    await assert.rejects(fetchVerifiedRaw(RAW, async url => { asked.push(url); throw new DOMException('aborted', 'AbortError'); },
        {signal: controller.signal}), /aborted/);
    assert.deepEqual(asked, [RAW]);
});

// Runtime code that fetches pinned raw files. A consumer listed here must keep using the
// shared helper; a runtime file that names the raw host and fetches must be listed.
const CONSUMERS = {
    'overlay/scratch-gui/src/lib/bw-machines/activate.js': 'sha256-pinned machine images',
    'overlay/scratch-gui/src/lib/bw-native-benchmarks/index.js': 'size and SHA-256 checked benchmark media',
    'overlay/scratch-gui/src/lib/bw-makecode/extension-fetch.js': 'MakeCode extension files checked against the commit tree (pinned mode only)',
    'scripts/lib/stage-pinned-browser-assets.mjs': 'hash-checked staged browser assets'
};
const DIRECT = {
    'overlay/scratch-gui/src/lib/bw-machines/library-media.js':
        'readMediaManifest and readLibraryCode read manifest and source text that no hash pins, so a copy would move ' +
        'trust to jsDelivr; the media images themselves go through activate.js'
};

test('every runtime fetch of a pinned raw file uses the shared fallback, or says why not', () => {
    for (const file of Object.keys(CONSUMERS)) {
        assert.match(readFileSync(path.join(ROOT, file), 'utf8'), /from '[./]*(?:overlay\/scratch-gui\/src\/lib\/)?raw-mirror\.js'/,
            `${file} must import the shared raw-mirror helper`);
    }
    const source = 'overlay/scratch-gui/src';
    const named = readdirSync(path.join(ROOT, source), {recursive: true})
        .map(name => `${source}/${String(name).split(path.sep).join('/')}`)
        .filter(file => /\.(?:m?js|jsx)$/.test(file) && readFileSync(path.join(ROOT, file), 'utf8').includes('raw.githubusercontent.com'));
    assert.ok(named.length >= 10, `only ${named.length} runtime files name the raw host; the scan is suspect`);
    const fetching = named.filter(file => /\bfetch\s*\(|\bfetcher\s*\(/.test(readFileSync(path.join(ROOT, file), 'utf8')));
    assert.ok(fetching.length >= 1, 'the census found no fetch site, so the scan is suspect');
    const unlisted = fetching.filter(file => !CONSUMERS[file] && !DIRECT[file]);
    assert.deepEqual(unlisted, [], 'a runtime file fetches from the raw host without the shared fallback or a reason in DIRECT');
    for (const file of Object.keys(DIRECT)) assert.ok(named.includes(file), `${file} no longer names the raw host; drop it from DIRECT`);
});
