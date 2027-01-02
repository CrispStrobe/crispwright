// SPDX-License-Identifier: BSD-3-Clause
// Keeping the packaged ACK for offline use: every file of the real package, checked
// against its manifest, in the service worker's own cache.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';

const scratchGui = new URL('../overlay/scratch-gui/', import.meta.url);
const base = 'https://app.example/editor/';
const stores = new Map();
const cacheOf = name => {
    if (!stores.has(name)) stores.set(name, new Map());
    const entries = stores.get(name);
    return {
        match: async url => entries.get(String(url))?.clone(),
        put: async (url, response) => { entries.set(String(url), response); },
        delete: async url => entries.delete(String(url)),
        keys: async () => [...entries.keys()].map(url => ({url}))
    };
};
let fetched = [];
let spoil = null;
let warmed = 0;
const warm = async () => { warmed++; };
const globals = {
    isSecureContext: true, document: {baseURI: base, scripts: [{src: `${base}gui.aaaa1111.js`}]},
    caches: {keys: async () => [...stores.keys()], open: async name => cacheOf(name)},
    fetch: async (url, {cache, signal}) => {
        signal?.throwIfAborted();
        assert.equal(cache, 'reload', 'an older copy from the service worker is no use here');
        const path = url.slice(base.length);
        fetched.push(path);
        const bytes = await readFile(new URL(path, scratchGui));
        if (path === spoil) bytes[0] ^= 1;
        return new Response(bytes, {headers: {'content-type': 'text/x-test'}});
    }
};
for (const [name, value] of Object.entries(globals)) Object.defineProperty(globalThis, name, {value, configurable: true, writable: true});
Object.defineProperty(globalThis.navigator, 'serviceWorker', {value: {ready: Promise.resolve()}, configurable: true});
const {ackOfflineAvailable, inspectAckOffline, installAckOffline, removeAckOffline} =
    await import('../overlay/scratch-gui/src/lib/asset-packs/ack-offline.js');
const LARGE = 'static/ack-wasm-cpm/filesystem.json';

test('ACK is kept whole, resumes without repeating files, refuses wrong bytes and leaves nothing behind', async () => {
    assert.equal(ackOfflineAvailable(), true);
    await assert.rejects(installAckOffline(), {code: 'unavailable'}, 'no service worker cache yet');
    cacheOf('brickwright-v4');
    const app = cacheOf('brickwright-v5');
    cacheOf('brickwright-library-previews-v1');
    await app.put(`${base}index.html`, new Response('app'));
    assert.deepEqual(await inspectAckOffline(), {installed: false, complete: false});

    spoil = LARGE;
    fetched = [];
    await assert.rejects(installAckOffline(), {code: 'integrity', file: LARGE});
    assert.equal(await app.match(base + LARGE), undefined);
    assert.equal((await inspectAckOffline()).installed, false, 'an interrupted run does not look installed');
    const before = fetched.filter(path => path !== LARGE && !path.endsWith('manifest.json'));

    spoil = null;
    fetched = [];
    const progress = [];
    await installAckOffline({warm, onProgress: ({bytes, totalBytes}) => progress.push(bytes / totalBytes)});
    assert.ok(before.length > 5);
    assert.deepEqual(fetched.filter(path => before.includes(path)), []);
    assert.deepEqual([progress.every((value, i) => !i || value >= progress[i - 1]), progress.at(-1)], [true, 1]);
    assert.equal(warmed, 1);
    assert.deepEqual(await inspectAckOffline(), {installed: true, stale: false, missing: [], complete: true});
    // After an app update the console's panel is needed again, ACK's files are not.
    document.scripts[0].src = `${base}gui.bbbb2222.js`;
    assert.deepEqual([(await inspectAckOffline()).stale, (await inspectAckOffline()).complete], [true, false]);
    fetched = [];
    await installAckOffline({warm});
    assert.deepEqual([warmed, fetched.some(path => path.startsWith('static/ack-wasm-cpm/') && !path.endsWith('/manifest.json')),
        (await inspectAckOffline()).complete], [2, false, true]);
    assert.equal(stores.get('brickwright-v4').size, 0);
    // The page may import any file of the three folders.
    for (const folder of ['ack-em22', 'ack-emvm']) {
        const {readdir} = await import('node:fs/promises');
        for (const name of await readdir(new URL(`static/${folder}/`, scratchGui))) {
            assert.ok(await app.match(`${base}static/${folder}/${name}`), `${folder}/${name}`);
        }
    }

    await app.delete(base + LARGE);
    assert.deepEqual((await inspectAckOffline()).missing, [LARGE]);
    await app.put(`${base}static/ack-wasm-cpm/offline-revision`, new Response('older'));
    assert.equal((await inspectAckOffline()).stale, true);

    await removeAckOffline();
    assert.deepEqual([...stores.get('brickwright-v5').keys()], [`${base}index.html`]);
});

test('stopping keeps the finished files and stores no partial one', async () => {
    const controller = new AbortController();
    await assert.rejects(installAckOffline({signal: controller.signal,
        onProgress: ({file}) => { if (file === LARGE) controller.abort(); }}), {name: 'AbortError'});
    assert.equal(stores.get('brickwright-v5').has(base + LARGE), false);
    assert.ok(stores.get('brickwright-v5').size > 5);
});
