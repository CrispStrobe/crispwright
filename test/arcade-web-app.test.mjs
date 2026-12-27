// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import {buildWeb} from '../scripts/probes/arcade-web/build.mjs';

test('Web export refuses unsupported inputs, existing output and project traversal before compiling', async t => {
    const dir = await mkdtemp(join(tmpdir(), 'arcade-web-test-'));
    t.after(() => rm(dir, {recursive: true, force: true}));
    const path = join(dir, 'game.html');
    await assert.rejects(buildWeb('game.blocks', path), /Expected an Arcade/);
    await assert.rejects(buildWeb('game.ts', 'game.ts'), /new .html file/);
    await mkdir(join(dir, 'project'));
    const manifest = join(dir, 'project', 'pxt.json');
    await writeFile(join(dir, 'outside.ts'), 'scene.setBackgroundColor(8)');
    await writeFile(manifest, JSON.stringify({files: ['../outside.ts']}));
    await assert.rejects(buildWeb(manifest, path), /must stay under/);
    await writeFile(path, 'keep');
    await assert.rejects(buildWeb('game.ts', path), /already exists/);
    assert.equal(await readFile(path, 'utf8'), 'keep');
});

async function host (game) {
    const messages = [];
    const scope = {
        self: {}, crypto: {getRandomValues: () => [1]},
        createGame: () => ({UTF8ToString: () => 'id', _project_id: () => 1, ...game}),
        postMessage: message => messages.push(message)
    };
    runInNewContext(await readFile(new URL('../scripts/probes/arcade-web/worker.js', import.meta.url), 'utf8'), scope);
    const send = (type, fields) => scope.self.onmessage({data: {type, ...fields}});
    await send('load');
    assert.equal(messages.shift().type, 'loaded');
    return {send, messages};
}

test('Held aliases, repeated keys and pointer cancellation produce a single paired button edge', async () => {
    const edges = [];
    const {send, messages} = await host({
        _key: (code, down) => down ? 5 : 6,
        _button: (id, down) => edges.push([id, down]),
        _save: () => true,
        FS: {analyzePath: () => ({exists: false})}
    });
    const key = {source: 'KeyZ', code: 90, down: true};
    await send('input', key);
    await send('input', key);
    await send('input', {source: 3, button: 5, down: true});
    await send('input', {...key, down: false});
    assert.deepEqual(edges, [[5, true]]);
    await send('input', {source: 3, button: 5, down: false});
    await send('input', {source: 3, button: 5, down: false});
    assert.deepEqual(edges, [[5, true], [5, false]]);
    assert.equal(messages.length, 0);
});

test('A game reset delivers new settings before recycling its worker', async () => {
    let file;
    const {send, messages} = await host({
        FS: {
            writeFile: (_, bytes) => { file = bytes; },
            readFile: () => file,
            analyzePath: () => ({exists: Boolean(file)}),
            unlink: () => { file = null; }
        },
        _begin: () => assert.equal(file[0], 1),
        _tick: () => true,
        _save: () => {
            assert.equal(file, null);
            file = Uint8Array.of(2);
            return true;
        }
    });
    await send('begin', {bytes: Uint8Array.of(1)});
    assert.deepEqual(messages.map(item => item.type), ['save', 'reset']);
    assert.equal(messages[0].bytes[0], 2);
    assert.equal(file, null);
});
