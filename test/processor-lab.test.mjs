// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {packageProcessorLab} from '../scripts/package-processor-lab.mjs';
import {packagePortablePlayers} from '../scripts/package-portable-players.mjs';
import pin from '../scripts/processor-lab-pin.json' with {type: 'json'};

const rootFor = async t => {
    const dir = await mkdtemp(join(tmpdir(), 'processor-lab-'));
    t.after(() => rm(dir, {recursive: true, force: true}));
    return dir;
};

test('pinned lab cannot install changed sources or overwrite a working page on failure', async t => {
    const target = await rootFor(t);
    await writeFile(join(target, 'lab.html'), 'working');
    await assert.rejects(packageProcessorLab(target, async url => {
        assert.match(url, /CrispStrobe\/CrispEmu\/[a-f0-9]{40}\//);
        return new Response('wrong revision');
    }, null), /source SHA-256 mismatch/);
    assert.deepEqual(await readdir(target), ['lab.html']);
    assert.equal(await readFile(join(target, 'lab.html'), 'utf8'), 'working');
});

test('missing offline lab fails closed and never downloads a replacement', async t => {
    const root = await rootFor(t);
    let requests = 0;
    await assert.rejects(packageProcessorLab(join(root, 'lab'), () => requests++, root), {code: 'ENOENT'});
    assert.equal(requests, 0);
    assert.deepEqual(await readdir(root), []);
});

test('machine profile shortcuts and their labels are present in both GUI trees', async () => {
    const source = dir => readFile(new URL('../' + dir +
        '/scratch-gui/src/components/tw-pseudocode/machine-manager.jsx', import.meta.url), 'utf8');
    const overlay = await source('overlay');
    assert.equal(await source('packages'), overlay);
    assert.match(overlay, /portable-cpu\/lab\/lab\.html#/);
    assert.match(overlay, /portable-cpu\/lab\/trace\.html/);
});

const root = process.env.CW_CRISPEMU_ROOT;
if (root) {
    test('installed CrispEmu and pinned downloads yield identical bytes, with no second CPU or PC', async t => {
        const dir = await rootFor(t);
        const offline = join(dir, 'offline');
        const network = join(dir, 'network');
        await packageProcessorLab(offline, () => assert.fail('offline network request'), root);
        const fetchAsset = async url => new Response(await readFile(join(root, url.split('/').slice(6).join('/'))));
        await packageProcessorLab(network, fetchAsset, null);
        await packageProcessorLab(network, () => assert.fail('warm cache network request'), null);
        for (const name of Object.keys(pin.files)) {
            const file = await readFile(join(offline, name));
            assert.deepEqual(file, await readFile(join(network, name)), name);
        }
        assert.deepEqual((await readdir(join(offline, 'cpu-cores'))).sort(), ['LICENSE-MIT', 'NOTICE.md']);
        assert.ok(!(await readdir(offline)).includes('pc-emulator'));
        const bad = join(dir, 'bad');
        for (const name of Object.keys(pin.files)) {
            await mkdir(dirname(join(bad, name)), {recursive: true});
            await writeFile(join(bad, name), await readFile(join(root, name)));
        }
        await writeFile(join(bad, 'lab.js'), 'bad');
        await assert.rejects(packageProcessorLab(offline, undefined, bad), /source SHA-256 mismatch: lab.js/);
    });

    test('the complete offline player graph executes every lab fixture using shared CPU and PC assets', async t => {
        const dir = await rootFor(t);
        await packagePortablePlayers(dir);
        const base = pathToFileURL(join(dir, 'portable-cpu/lab/'));
        const {parseBytes} = await import(new URL('trace.js', base));
        const {profiles, createLab} = await import(new URL('lab.js', base));
        assert.equal(Object.keys(profiles).length, 12);
        for (const [id, [, hex]] of Object.entries(profiles)) {
            const cpu = await createLab(id, parseBytes(hex));
            const state = cpu.run(8);
            assert.ok(state.events.some(event => event.value === 42), id);
        }
    });
}
