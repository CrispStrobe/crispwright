// SPDX-License-Identifier: BSD-3-Clause
// The Assets Manager's download queue, and the catalogue it draws from.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {createDownloadQueue} from '../overlay/scratch-gui/src/lib/asset-packs/download-queue.js';
import {ASSET_PACKS, favouritePacks, offeredPacks, setFavouritePack} from '../overlay/scratch-gui/src/lib/asset-packs/asset-catalog.js';

const memoryStorage = () => {
    const values = new Map();
    return {getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, String(value))};
};
const turn = () => new Promise(resolve => setTimeout(resolve, 0));
const rows = queue => queue.items().map(({id, status}) => `${id}:${status}`).join(' ');

/** Packs a, b and c, whose installs end when the test says so. */
const setup = (storage = memoryStorage()) => {
    const log = [];
    const jobs = {};
    const pack = id => ({
        install: ({signal, onProgress}) => new Promise((resolve, reject) => {
            log.push(`start ${id}`);
            jobs[id] = {resolve, reject, onProgress};
            signal.addEventListener('abort', () => { log.push(`abort ${id}`); reject(signal.reason); });
        }),
        discard: async () => { log.push(`discard ${id}`); }
    });
    const packs = {a: pack('a'), b: pack('b'), c: pack('c')};
    const queue = createDownloadQueue({packOf: id => packs[id] || null, storage, locks: null, progressMs: 0,
        onInstalled: id => log.push(`installed ${id}`)});
    return {queue, log, jobs, storage};
};

test('packs download one at a time, in the order the user sets', async () => {
    const {queue, log, jobs} = setup();
    for (const id of ['a', 'b', 'c', 'unknown', 'a']) queue.add(id);
    await turn();
    assert.equal(rows(queue), 'a:downloading b:queued c:queued');
    queue.move('c', -1);
    queue.move('c', -1);
    queue.move('c', -1); // already first
    assert.equal(rows(queue), 'c:queued a:downloading b:queued');
    assert.deepEqual(log, ['start a'], 'moving does not interrupt the running download');
    jobs.a.resolve();
    await turn();
    assert.equal(rows(queue), 'c:downloading b:queued');
    jobs.c.reject(new Error('offline'));
    await turn();
    assert.equal(rows(queue), 'c:failed b:downloading', 'a failure does not hold up the rest');
    assert.equal(queue.items()[0].error, 'offline');
    jobs.b.resolve();
    await turn();
    queue.resume('c');
    await turn();
    jobs.c.resolve();
    await turn();
    assert.equal(rows(queue), '');
    assert.deepEqual(log, ['start a', 'installed a', 'start c', 'start b', 'installed b', 'start c', 'installed c']);
});

test('pause keeps the data and lets the next pack start; stop and remove discard it', async () => {
    const {queue, log, jobs} = setup();
    queue.add('a');
    queue.add('b');
    await turn();
    jobs.a.onProgress({bytes: 30, totalBytes: 100});
    queue.pause('a');
    await turn();
    assert.equal(rows(queue), 'a:paused b:downloading');
    assert.equal(queue.items()[0].done, 30);
    queue.resume('a');
    await turn();
    assert.equal(rows(queue), 'a:queued b:downloading');
    await queue.stop('b');
    await turn();
    assert.equal(rows(queue), 'a:downloading b:stopped');
    await queue.remove('a');
    assert.equal(rows(queue), 'b:stopped');
    assert.deepEqual(log, ['start a', 'abort a', 'start b', 'abort b', 'start a', 'discard b', 'abort a', 'discard a']);
    queue.resume('b');
    await turn();
    assert.equal(rows(queue), 'b:downloading');
});

test('pausing and resuming at once, or removing and adding again, starts a fresh run', async () => {
    const {queue, log} = setup();
    queue.add('a');
    await turn();
    queue.pause('a');
    queue.resume('a');
    await turn();
    assert.equal(rows(queue), 'a:downloading');
    const removed = queue.remove('a');
    queue.add('a');
    await removed;
    await turn();
    assert.equal(rows(queue), 'a:downloading');
    assert.deepEqual(log, ['start a', 'abort a', 'start a', 'abort a', 'discard a', 'start a']);
});

test('pause all and resume all cover the whole queue', async () => {
    const {queue, log} = setup();
    for (const id of ['a', 'b', 'c']) queue.add(id);
    await turn();
    await queue.stop('c');
    queue.pauseAll();
    await turn();
    assert.equal(rows(queue), 'a:paused b:paused c:stopped');
    assert.deepEqual(log, ['start a', 'discard c', 'abort a'], 'nothing else starts');
    queue.resumeAll();
    await turn();
    assert.equal(rows(queue), 'a:downloading b:queued c:stopped');
});

test('after a reload the list is there, paused, and downloads nothing by itself', async () => {
    const {queue, jobs, storage} = setup();
    queue.add('b');
    queue.add('a');
    queue.add('c');
    await turn();
    jobs.b.onProgress({bytes: 5, totalBytes: 10});
    await queue.stop('c');
    jobs.b.reject(new Error('disk full'));
    await turn();
    const next = setup(storage);
    await turn();
    assert.equal(rows(next.queue), 'b:failed a:paused c:stopped');
    assert.deepEqual([next.queue.items()[0].error, next.queue.items()[0].done], ['disk full', 5]);
    assert.deepEqual(next.log, []);
    storage.setItem('bw-asset-queue', '[{"id":"a","status":"paused"},{"id":"a","status":"paused"},{"id":"gone","status":"queued"},null,{"id":"b","status":"odd"}]');
    next.queue.reload();
    assert.equal(rows(next.queue), 'a:paused');
    storage.setItem('bw-asset-queue', 'damaged');
    assert.equal(rows(setup(storage).queue), '');
});

test('every pack states its licence, sizes and both descriptions, and no optional compiler is bundled', () => {
    assert.deepEqual(ASSET_PACKS.map(({id}) => id), ['ftlc-wasm', 'crispllvm-wasm', 'crispllvm-mos-eater', 'sdcc-wasm', 'ack-offline']);
    assert.equal(offeredPacks().length, 4, 'without a service worker there is nothing to keep ACK in');
    for (const pack of ASSET_PACKS) {
        assert.ok(pack.name && pack.version && pack.license && pack.about.en && pack.about.de, pack.id);
        // ACK's licence is one of the app's own files.
        for (const url of [pack.licenseUrl, pack.sourceUrl]) assert.match(url, /^(https:\/\/|static\/ack-wasm-cpm\/)/, pack.id);
        assert.ok(pack.downloadBytes > 1e6 && pack.downloadBytes <= pack.bytes, pack.id);
    }
    assert.equal(existsSync(new URL('../overlay/scratch-gui/static/ftlc/ftlc.wasm.gz', import.meta.url)), false);
});

test('favourites are remembered, and unknown packs are dropped', () => {
    const storage = memoryStorage();
    assert.deepEqual(favouritePacks(storage), []);
    setFavouritePack('sdcc-wasm', true, storage);
    assert.deepEqual(setFavouritePack('ftlc-wasm', true, storage), ['sdcc-wasm', 'ftlc-wasm']);
    assert.deepEqual(setFavouritePack('sdcc-wasm', false, storage), ['ftlc-wasm']);
    storage.setItem('bw-asset-favourites', '["ftlc-wasm","gone"]');
    assert.deepEqual(favouritePacks(storage), ['ftlc-wasm']);
});
