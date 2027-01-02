// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {readArcadeGallery, readArcadeGalleryProject}
    from '../overlay/scratch-gui/src/lib/bw-makecode/arcade-gallery.js';

const base = new URL('../overlay/scratch-gui/', import.meta.url);
const fixture = new URL('static/arcade-gallery/catalog.json', base);
const read = async url => new Response(await readFile(new URL(url)));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

test('each admitted game loads an offline project with a verified gameplay screenshot and MIT notice', async () => {
    const entries = await readArcadeGallery(base, {fetcher: read});
    assert.deepEqual(entries.map(entry => entry.id), ['car-race', 'runner', 'jumper']);
    for (const entry of entries) {
        const project = await readArcadeGalleryProject(entry, base, {fetcher: read});
        assert.deepEqual(JSON.parse(project['pxt.json']).dependencies, {device: '*'});
        assert.deepEqual(entry.extensions, []);
        assert.equal(entry.tier, 'A');
        assert.equal(entry.license, 'MIT');
        assert.match(await readFile(new URL(entry.noticeUrl), 'utf8'), /MIT License.*Microsoft/s);
        const png = await readFile(new URL(entry.screenshotUrl));
        assert.equal(digest(png), entry.screenshotSha256);
        assert.equal(png.readUInt32BE(16), 160);
        assert.equal(png.readUInt32BE(20), 120);
    }
});

test('the bundled gallery refuses a copyleft entry or unrelated path', async () => {
    for (const change of [{tier: 'B', license: 'GPL-3.0-only'}, {source: '../game.ts'}]) {
        const catalog = JSON.parse(await readFile(fixture, 'utf8'));
        Object.assign(catalog.entries[0], change);
        await assert.rejects(readArcadeGallery(base, {fetcher: async () => Response.json(catalog)}),
            /Invalid Arcade gallery entry/);
    }
});

test('a tampered or aborted gallery project cannot reach the compiler', async () => {
    const [entry] = await readArcadeGallery(base, {fetcher: read});
    await assert.rejects(readArcadeGalleryProject(entry, base, {fetcher: async () => new Response('different content')}),
        /checksum differs/);
    const signal = AbortSignal.abort();
    await assert.rejects(readArcadeGalleryProject(entry, base, {signal, fetcher: async (_url, options) => {
        assert.equal(options.signal, signal);
        options.signal.throwIfAborted();
    }}), {name: 'AbortError'});
});
