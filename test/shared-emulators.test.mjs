// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile, mkdtemp, mkdir, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {compareEngines} from '../scripts/verify-shared-emulators.mjs';

const text = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
test('the app neither stages nor copies old standalone player directories', async () => {
    const scripts = JSON.parse(await text('package.json')).scripts;
    for (const command of [scripts['build:gui'], scripts['build:gui:force'], await text('scripts/integrate.mjs')]) {
        assert.doesNotMatch(command, /package-portable-|packagePortable|CW_CRISPEMU_ROOT/);
    }
    for (const folder of ['overlay', 'packages']) {
        const webpack = await text(folder + '/scratch-gui/webpack.config.js');
        const ignores = webpack.split("from: 'static',")[1].split('globOptions: {ignore: [')[1].split(']}')[0];
        for (const player of ['portable-cpu', 'portable-pc']) {
            assert.ok(ignores.includes('**/' + player + '/**'));
        }
    }
});

test('reject incomplete and divergent standalone cores', async t => {
    const dir = await mkdtemp(join(tmpdir(), 'shared-cores-'));
    t.after(() => rm(dir, {recursive: true, force: true}));
    for (const [folder, target, extension, size] of [
        ['cpu-cores/src', 'src', 'js', 3], ['pc-emulator/src', 'src', 'js', 72],
        ['pc-emulator/wasm', 'wasm', 'wasm', 2], ['engines', 'src', 'js', 3],
        ['engines/stc', 'stc', 'js', 2]
    ]) {
        for (const path of [folder, target]) {
            await mkdir(join(dir, path), {recursive: true});
            for (let i = 0; i < size; i++) {
                const name = target === 'stc' ? (i ? 'emu8051.js' : 'emu8051.wasm') : i + '.' + extension;
                await writeFile(join(dir, path, name), 'same');
            }
        }
    }
    const compare = () => compareEngines(dir, dir, join(dir, 'stc'));
    assert.equal(await compare(), 82);
    await writeFile(join(dir, 'stc/emu8051.wasm'), 'changed');
    await assert.rejects(compare(), /Engine drift: engines\/stc\/emu8051.wasm/);
    await rm(join(dir, 'engines/1.js'));
    await assert.rejects(compare(), /changed engine inventory/);
});

if (process.env.CW_CRISPEMU_ROOT) {
    test('standalone release matches the app suppliers', async () => {
        assert.equal(await compareEngines(process.env.CW_CRISPEMU_ROOT), 82);
    });
}
