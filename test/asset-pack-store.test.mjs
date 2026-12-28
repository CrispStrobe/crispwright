// SPDX-License-Identifier: BSD-3-Clause
// The optional packs' download: verified, resumable, and never at the cost of
// an installation that already works.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {deletePack, discardPartialPack, installPack} from '../overlay/scratch-gui/src/lib/asset-packs/pack-store.js';
import {memoryPackStore} from './helpers/pack-store-memory.mjs';

const MIB = 1 << 20;
const big = Buffer.alloc(3 * MIB + 5, 0).map((_, index) => index * 7 + (index >> 12));
const small = Buffer.from('small file');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const member = (path, body) => ({path, url: `https://packs.example/${path}`, bytes: body.length, sha256: sha(body)});
const members = [member('big.bin', big), member('small.txt', small)];

/** A server over `files`; `cutAt` ends the first big response after that many bytes. */
const server = (files = {'big.bin': big, 'small.txt': small}, {cutAt = 0, ranges = true, onChunk} = {}) => {
    const log = [];
    let cut = cutAt;
    return {log, fetch: async (url, {headers = {}, signal} = {}) => {
        const path = url.slice('https://packs.example/'.length);
        const from = Number(/bytes=(\d+)-/.exec(headers.Range || '')?.[1] || 0);
        log.push(from ? `${path}@${from}` : path);
        if (from && ranges === 'blocked') throw new TypeError('Failed to fetch');
        const body = files[path];
        if (!body) return new Response('', {status: 404});
        const start = ranges === true ? from : 0;
        const end = cut && path === 'big.bin' ? cut : body.length;
        cut = 0;
        let at = start;
        return new Response(new ReadableStream({
            async pull (controller) {
                if (signal?.aborted) { controller.error(signal.reason); return; }
                if (at >= end) { end < body.length ? controller.error(new TypeError('network error')) : controller.close(); return; }
                const next = Math.min(at + 100000, end);
                controller.enqueue(new Uint8Array(body.subarray(at, next)));
                at = next;
                onChunk?.(path, at);
            }
        }), {status: start ? 206 : 200});
    }};
};
const install = (store, {fetch}, options = {}) => installPack({name: 'pack', generation: 'one', members,
    openDb: store.open, fetchImpl: fetch, retryDelay: 1, ...options});
const holds = async (store, path, body) =>
    assert.ok(Buffer.from(await (await store.installation()).read(path)).equals(body), path);

test('an installation holds the verified members and nothing else', async () => {
    const store = memoryPackStore();
    const progress = [];
    const record = await install(store, server(), {record: {version: '1'}, onProgress: event => progress.push(event)});
    assert.deepEqual([record.version, record.files, record.installedBytes], ['1', 2, big.length + small.length]);
    await holds(store, 'big.bin', big);
    await holds(store, 'small.txt', small);
    assert.deepEqual([...store.entries.keys()].sort(), ['active', 'one:big.bin', 'one:small.txt']);
    assert.equal(progress.at(-1).bytes, record.installedBytes);
    assert.ok(progress.every((event, index) => !index || event.bytes >= progress[index - 1].bytes));
});

test('a pause keeps what arrived, and the next install continues inside the file', async () => {
    const store = memoryPackStore();
    const paused = new AbortController();
    const first = server(undefined, {onChunk: (path, at) => { if (at > 2.5 * MIB) paused.abort(); }});
    await assert.rejects(install(store, first, {signal: paused.signal}), {name: 'AbortError'});
    assert.equal(await store.installation(), null, 'a partial download is not an installation');
    const second = server();
    let start;
    await install(store, second, {onProgress: ({bytes}) => { start ??= bytes; }});
    const from = Number(second.log[0].split('@')[1]);
    assert.ok(from > 2 * MIB, second.log[0]);
    assert.equal(start, from, 'progress starts where the pause left it');
    assert.equal(second.log.length, 2);
    await holds(store, 'big.bin', big);
});

test('a dropped connection resumes; without range support the file starts over', async () => {
    for (const [ranges, requests] of [[true, 2], [false, 2], ['blocked', 3]]) {
        const store = memoryPackStore();
        const net = server(undefined, {cutAt: 2 * MIB, ranges});
        await install(store, net);
        assert.equal(net.log.filter(entry => entry.startsWith('big.bin')).length, requests, String(ranges));
        await holds(store, 'big.bin', big);
    }
});

test('wrong bytes and missing files never activate, and leave a working version alone', async () => {
    const store = memoryPackStore();
    await install(store, server());
    const tampered = Buffer.from(small);
    tampered[0] ^= 1;
    const next = {generation: 'two', members: [members[0], {...members[1], path: 'new.txt', url: 'https://packs.example/new.txt'}]};
    await assert.rejects(install(store, server({'big.bin': big, 'new.txt': tampered}), next), {code: 'integrity', file: 'new.txt'});
    await assert.rejects(install(store, server({'big.bin': big, 'new.txt': Buffer.concat([small, small])}), next), {code: 'integrity'});
    const missing = server({'big.bin': big});
    await assert.rejects(install(store, missing, next), {code: 'download', message: /new\.txt: HTTP 404/});
    assert.deepEqual(missing.log, ['new.txt'], 'the finished member is kept, and a 404 is not retried');
    await holds(store, 'small.txt', small);
    await install(store, server({'new.txt': small}), next);
    assert.deepEqual([...store.entries.keys()].sort(), ['active', 'two:big.bin', 'two:new.txt'], 'the old version is gone');
});

test('damaged pieces from an earlier attempt are fetched again', async () => {
    const store = memoryPackStore(new Map([['one.part:big.bin:000000', new Uint8Array(MIB)]]));
    const net = server();
    await install(store, net);
    assert.deepEqual(net.log.slice(0, 2), [`big.bin@${MIB}`, 'big.bin']);
    await holds(store, 'big.bin', big);
});

test('a repair downloads the active version again beside itself', async () => {
    const store = memoryPackStore();
    await install(store, server());
    store.entries.delete('one:big.bin');
    await install(store, server());
    await holds(store, 'big.bin', big);
    assert.equal(store.entries.get('active').generation, 'one-b');
});

test('a manifest names the members and is verified first', async () => {
    const manifest = Buffer.from(JSON.stringify({name: 'p', version: '3', files: members.map(({path, bytes, sha256}) => ({path, bytes, sha256}))}));
    const store = memoryPackStore();
    const options = {members: null, manifest: member('manifest.json', manifest)};
    const record = await install(store, server({'manifest.json': manifest, 'big.bin': big, 'small.txt': small}), options);
    assert.deepEqual([record.name, record.version, record.manifestSha256], ['p', '3', sha(manifest)]);
    await holds(store, 'manifest.json', manifest);
    const forged = Buffer.from(manifest.toString().replace('"3"', '"4"'));
    const net = server({'manifest.json': forged});
    await assert.rejects(install(memoryPackStore(), net, options), {code: 'integrity'});
    assert.ok(net.log.every(path => path === 'manifest.json'));
});

test('discarding a partial download keeps a working installation', async () => {
    const store = memoryPackStore();
    const dropped = [];
    const io = {openDb: store.open, idb: {}, has: async () => true, dropDb: async name => { dropped.push(name); }};
    store.entries.set('one.part:big.bin:000000', new Uint8Array(1));
    await discardPartialPack('pack', io);
    assert.deepEqual([[...store.entries.keys()], dropped], [[], ['pack']]);
    await install(store, server());
    store.entries.set('two:big.bin', big);
    store.entries.set('two.part:small.txt:000000', small);
    await discardPartialPack('pack', io);
    assert.deepEqual([...store.entries.keys()].sort(), ['active', 'one:big.bin', 'one:small.txt']);
    assert.equal(dropped.length, 1);
    assert.equal(await deletePack('pack', io), true);
    assert.equal(await deletePack('pack', {...io, has: async () => false}), false);
    assert.equal(dropped.length, 2);
});
