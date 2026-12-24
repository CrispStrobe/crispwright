// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {
    buildCompiledProgram, compileCompiledRuntime, hasEntryPoint, translateArcadeProject
} from '../scripts/probes/arcade-linux-aot/compiled/build.mjs';
import {translateCompiledProgram} from '../scripts/probes/arcade-linux-aot/compiled/translate.mjs';

const project = (main, more = {}) => ({
    'pxt.json': JSON.stringify({name: 'compiled', dependencies: {device: '*'}, files: ['main.ts', ...Object.keys(more)]}),
    'main.ts': main,
    ...more
});
const probeReady = () => process.platform === 'linux' &&
    existsSync(new URL('../packages/scratch-gui/static/makecode/arcade/pxtworker.js', import.meta.url)) &&
    (process.env.BW_ARCADE_PROBE_SDL_PREFIX || spawnSync('pkg-config', ['--exists', 'sdl2']).status === 0);

test('A project of declarations alone has no entry point', () => {
    assert.equal(hasEntryPoint(project('')), false);
    assert.equal(hasEntryPoint(project('namespace tools {\n    const size = 3\n    export function twice (n: number) { return n * 2 }\n}')), false);
    assert.equal(hasEntryPoint(project('class Pet { name = make() }\nenum Kind { A }')), false);
    assert.equal(hasEntryPoint(project('scene.setBackgroundColor(3)')), true);
    assert.equal(hasEntryPoint(project('', {'more.ts': 'namespace tools {\n    let art = image.create(2, 2)\n}'})), true);
    assert.equal(hasEntryPoint(project('', {'types.d.ts': 'declare function start (): void'})), false);
    const python = main => ({'pxt.json': JSON.stringify({files: ['main.py'], preferredEditor: 'pyprj'}), 'main.py': main});
    assert.equal(hasEntryPoint(python('# notes only\n')), false);
    assert.equal(hasEntryPoint(python('scene.set_background_color(3)\n')), true);
});

test('Text that is not a PXT program is refused', () => {
    assert.throws(() => translateCompiledProgram('alert(1);'), {name: 'CompiledProgramError'});
});

test('A program the source lowerer cannot express runs from PXT output', {skip: !probeReady(), timeout: 600000}, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-compiled-'));
    try {
        // A generic function, a closure that outlives its caller and a map of lists.
        const c = await translateArcadeProject(project(`
function pick<T> (items: T[], test: (item: T) => boolean): T { return items.filter(test)[0] }
function counter () { let n = 0; return () => ++n }
const next = counter()
const table: {[name: string]: number[]} = {odd: [1, 3], even: [2, 4]}
next()
scene.setBackgroundColor(pick(table["even"], n => n > next()))
controller.A.onEvent(ControllerButtonEvent.Pressed, () => scene.setBackgroundColor(next() + 1))
`));
        const {elfPath, work} = await buildCompiledProgram(c, join(directory, 'build'), compileCompiledRuntime(directory));
        const result = spawnSync(elfPath, ['--probe', work, 'wait=100', 'a', 'wait=100'],
            {env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 20000});
        assert.equal(result.status, 0, result.stderr);
        const frames = result.stdout.trim().split('\n').map(line => JSON.parse(line).frame);
        assert.equal(frames.length, 4);
        const color = async frame => (await readFile(join(work, `frame-${frame}.rgb`))).subarray(0, 3).toString('hex');
        // Palette entries 4 and 5.
        assert.equal(await color(frames[1]), 'ff8135');
        assert.equal(await color(frames[3]), 'fff609');
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
});
