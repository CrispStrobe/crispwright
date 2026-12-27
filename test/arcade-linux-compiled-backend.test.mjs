// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync} from 'node:fs';
import {mkdir, mkdtemp, readFile, rm, symlink, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {
    buildCompiledProgram, compileArcadeProject, compileCompiledRuntime, translateArcadeProject
} from '../scripts/probes/arcade-linux-aot/compiled/build.mjs';
import {translateCompiledProgram} from '../scripts/probes/arcade-linux-aot/compiled/translate.mjs';
import {startsInDependency} from '../scripts/probes/arcade-linux-aot/corpus-entry.mjs';
import {hasEntryPoint, readArcadeProbeInput} from '../scripts/probes/arcade-linux-aot/project.mjs';

const project = (main, more = {}, dependencies = {device: '*'}) => ({
    'pxt.json': JSON.stringify({name: 'compiled', dependencies, files: ['main.ts', ...Object.keys(more)]}),
    'main.ts': main,
    ...more
});
const ready = process.platform === 'linux' &&
    existsSync(new URL('../packages/scratch-gui/static/makecode/arcade/pxtworker.js', import.meta.url)) &&
    // gate-shapes-allow: the build finds SDL the same way, and the Linux package job fails if a test skips.
    (process.env.BW_ARCADE_PROBE_SDL_PREFIX || spawnSync('pkg-config', ['--exists', 'sdl2']).status === 0);
const skip = ready ? false : 'needs Linux, SDL2 and the pinned MakeCode Arcade runtime';

test('A project of declarations alone has no entry point', () => {
    assert.equal(hasEntryPoint(project('')), false);
    assert.equal(hasEntryPoint(project('namespace tools {\n    const size = 3\n    export function twice (n: number) { return n * 2 }\n}')), false);
    assert.equal(hasEntryPoint(project('class Pet { name = make() }\nenum Kind { A }')), false);
    assert.equal(hasEntryPoint(project('scene.setBackgroundColor(3)')), true);
    assert.equal(hasEntryPoint(project('', {'more.ts': 'namespace tools {\n    let art = image.create(2, 2)\n}'})), true);
    // The MakeCode editor writes the .g.ts files; they only register artwork.
    assert.equal(hasEntryPoint(project('', {'images.g.ts': 'namespace myImages {\n    helpers._registerFactory("image", name => null)\n}'})), false);
    assert.equal(hasEntryPoint(project('', {'types.d.ts': 'declare function start (): void'})), false);
    const python = main => ({'pxt.json': JSON.stringify({files: ['main.py'], preferredEditor: 'pyprj'}), 'main.py': main});
    assert.equal(hasEntryPoint(python('# notes only\n')), false);
    assert.equal(hasEntryPoint(python('scene.set_background_color(3)\n')), true);
});

test('The test files of the opened project are part of its program', async () => {
    const library = demo => ({'main.ts': 'namespace tools {\n    export function twice (n: number) { return n * 2 }\n}', 'test.ts': demo,
        'pxt.json': JSON.stringify({name: 'library', dependencies: {device: '*'}, files: ['main.ts'], testFiles: ['test.ts']})});
    const demo = library('scene.setBackgroundColor(tools.twice(3))'), notes = library('// tests go here\n');
    assert.equal(hasEntryPoint(demo), true);
    assert.equal(hasEntryPoint(notes), false);
    // The source lowerer reads production files only, so it must not build a different program.
    const read = files => readArcadeProbeInput('/library/pxt.json', path => {
        const name = path.slice('/library/'.length);
        if (!Object.hasOwn(files, name)) throw new Error(`${name} is missing.`);
        return files[name];
    });
    await assert.rejects(read(demo), /runs this project's test files too/);
    assert.equal((await read(notes))['test.ts'], undefined);
    const {'test.ts': _absent, ...missing} = demo;
    assert.equal((await read(missing))['main.ts'], demo['main.ts']);
});

test('A dependency can run a game even when main.ts is blank', async () => {
    const root = project('', {}, {device: '*', play: 'github:example/game#v1.0.0'});
    const handler = 'controller.A.onEvent(ControllerButtonEvent.Pressed, () => info.changeScoreBy(1))';
    const starts = (text, assetPack = false) => startsInDependency(root, async (target, files) => {
        assert.equal(target, 'arcade');
        assert.equal(files, root);
        return {
            packages: {play: {assetPack, files: {'buttons.ts': text, 'test.ts': handler, 'images.g.ts': handler}}},
            sourceOrder: [{id: 'play', file: 'images.g.ts'}, {id: 'play', file: 'buttons.ts'}]
        };
    });
    assert.equal(await starts(handler), true);
    assert.equal(await starts('game.onUpdateInterval(500, tick)'), true);
    assert.equal(await starts('function init() { ' + handler + ' }'), false);
    assert.equal(await starts('namespace tools { ' + handler + ' }'), false);
    assert.equal(await starts('const picture = image.create(2, 2)'), false);
    assert.equal(await starts('other.controller.A.onEvent(0, tick)'), false);
    assert.equal(await starts('game.onUpdateInterval(100)'), false);
    assert.equal(await starts(handler, true), false);
    assert.equal(await startsInDependency(project(''), () => assert.fail('Unexpected package load')), false);
    await assert.rejects(startsInDependency(root, async () => { throw new Error('missing input'); }), /missing input/);
});

test('Strict null and undefined conditions compile under Clang with warnings as errors', () => {
    const c = translateCompiledProgram(`(function () {
        function main(s) {
            let r0 = s.r0, step = s.pc;
            s.pc = -1;
            while (true) {
                if (yieldSteps-- < 0 && maybeYield(s, step, r0) || runtime !== pxsim.runtime) return null;
                switch (step) {
                case 0:
                    if (r0 === null) return null;
                    if (r0 === undefined) return null;
                    if (!(r0 === null)) return null;
                    return leave(s, r0);
                default: oops()
                }
            }
        }
        return main;
    })`);
    assert.match(c, /if \(r0 == NULLV\) return NULL;/);
    assert.match(c, /if \(r0 == UNDEF\) return NULL;/);
    assert.match(c, /if \(!\(r0 == NULLV\)\) return NULL;/);
    const include = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/compiled/', import.meta.url));
    // The string assertions run on all platforms. Also check the complete
    // translation unit with the system Clang on Linux where available.
    if (process.platform !== 'linux' || !existsSync('/usr/bin/clang')) return;
    const result = spawnSync('/usr/bin/clang', ['-std=c11', '-Wall', '-Wextra', '-Werror', '-fsyntax-only', '-I', include, '-xc', '-'],
        {input: c, encoding: 'utf8'});
    assert.equal(result.status, 0, result.stderr);
});

test('The program corpus only removes reviewed, unchanged projects and preserves unreviewed inputs', async t => {
    const work = await mkdtemp(join(tmpdir(), 'arcade-filter-'));
    t.after(() => rm(work, {recursive: true, force: true}));
    const filter = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/filter-corpus.mjs', import.meta.url));
    const input = join(work, 'corpus.jsonl'), decisions = join(work, 'review.jsonl'), output = join(work, 'selected');
    const digest = bytes => createHash('sha256').update(bytes).digest('hex');
    const entries = [], exclusions = [];
    for (const [id, reason] of ['template', 'library', 'pxt-compile', 'pxt-runtime', null].entries()) {
        const files = project(reason ? '' : 'run()', {}, {unknown: '*'});
        const filesPath = `projects/${id}/files.json`;
        const filesSha256 = digest(JSON.stringify(files, Object.keys(files).sort()));
        await mkdir(join(work, 'projects', String(id)), {recursive: true});
        await writeFile(join(work, filesPath), JSON.stringify(files, null, 2));
        entries.push({filesPath, filesSha256, targetId: 'arcade', repo: 'same/repo'});
        if (reason) exclusions.push({file: filesPath, sha256: filesSha256, reason, evidence: 'reviewed fixture'});
    }
    const jsonl = rows => rows.map(row => JSON.stringify(row) + '\n').join('');
    const run = async rows => {
        await writeFile(decisions, jsonl(rows));
        return spawnSync(process.execPath, [filter, input, decisions, output], {encoding: 'utf8'});
    };
    await writeFile(input, jsonl(entries));
    const [first] = exclusions;
    assert.match((await run([{...first, reason: 'native-failure'}])).stderr, /Invalid or duplicate review/);
    assert.match((await run([first, first])).stderr, /duplicate review/);
    assert.match((await run([{...first, sha256: 'a'.repeat(64)}])).stderr, /Stale review/);
    assert.match((await run([{...first, file: 'unknown'}])).stderr, /Unknown review/);
    assert.equal(existsSync(output), false);
    const result = await run(exclusions);
    assert.equal(result.status, 0, result.stderr);
    const selected = await readFile(join(output, 'corpus.jsonl'), 'utf8');
    assert.equal(selected, jsonl(entries.slice(-1)));
    assert.equal(JSON.parse(result.stdout).manifestSha256, digest(selected));
    assert.deepEqual(await readFile(join(output, entries.at(-1).filesPath)), await readFile(join(work, entries.at(-1).filesPath)));
    assert.equal(existsSync(join(output, first.file)), false);
    assert.match((await run([])).stderr, /EEXIST/);
    assert.equal(await readFile(join(output, 'corpus.jsonl'), 'utf8'), selected);
    await rm(output, {recursive: true});
    const unclassified = {...entries.at(-1), targetId: null};
    await writeFile(input, jsonl([unclassified]));
    assert.match((await run([])).stderr, /Review required/);
    const identify = {file: unclassified.filesPath, sha256: unclassified.filesSha256,
        reason: 'arcade', evidence: 'Arcade event handlers'};
    const added = await run([identify]);
    assert.equal(added.status, 0, added.stderr);
    assert.equal(JSON.parse(added.stdout).identified, 1);
    assert.equal(await readFile(join(output, 'corpus.jsonl'), 'utf8'), selected);
    await rm(output, {recursive: true});
    await writeFile(input, jsonl([entries[0], entries[0]]));
    assert.match((await run([])).stderr, /duplicate Arcade project/);
    await writeFile(input, jsonl([{...entries[0], filesPath: '../other/files.json'}]));
    assert.match((await run([])).stderr, /Invalid or duplicate Arcade project/);
    await writeFile(input, jsonl(entries));
    if (process.platform !== 'win32') {
        await rm(join(work, first.file));
        await symlink(fileURLToPath(import.meta.url), join(work, first.file));
        assert.match((await run(exclusions)).stderr, /outside corpus/);
        await rm(join(work, first.file));
    }
    await writeFile(join(work, first.file), '{}');
    assert.match((await run(exclusions)).stderr, /Changed project/);
    assert.equal(existsSync(output), false);
});

test('The corpus retains file and message from the pinned PXT compiler', {skip, timeout: 300000}, async t => {
    const work = await mkdtemp(join(tmpdir(), 'arcade-diagnostic-'));
    t.after(() => rm(work, {recursive: true, force: true}));
    const audit = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/audit-corpus.mjs', import.meta.url));
    const manifest = join(work, 'manifest.json'), output = join(work, 'report.json');
    await writeFile(join(work, 'invalid.ts'), 'unknownAction()');
    await writeFile(manifest, JSON.stringify({entries: [{file: 'invalid.ts', target: 'arcade'}]}));
    const result = spawnSync(process.execPath, [audit, manifest, output, '--pxt'], {encoding: 'utf8'});
    assert.equal(result.status, 0, result.stderr);
    const {pxt} = JSON.parse(await readFile(output, 'utf8')).records[0];
    assert.equal(pxt.stage, 'compile');
    assert.equal(pxt.diagnostics[0].fileName, 'main.ts');
    assert.match(pxt.diagnostics[0].messageText, /unknownAction/);
});

test('The compiled corpus audit can link a library without counting a smoke pass', {skip, timeout: 300000}, async t => {
    const work = await mkdtemp(join(tmpdir(), 'arcade-build-only-'));
    t.after(() => rm(work, {recursive: true, force: true}));
    const audit = fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/audit-corpus.mjs', import.meta.url));
    const manifest = join(work, 'manifest.json'), output = join(work, 'report.json');
    const source = 'namespace tools { export function twice(n: number) { return n * 2 } }';
    await writeFile(join(work, 'library.ts'), source);
    await writeFile(manifest, JSON.stringify({entries: [{file: 'library.ts', target: 'arcade',
        sourceSha256: createHash('sha256').update(source).digest('hex')}]}));
    const run = (...args) => spawnSync(process.execPath, [audit, manifest, output, ...args], {encoding: 'utf8'});
    assert.equal(run('--build-only', '--backend=source').status, 2);
    assert.equal(run('--build-only', '--screen').status, 2);
    const screen = run('--screen', '--backend=compiled');
    assert.equal(screen.status, 0, screen.stderr);
    const translation = JSON.parse(await readFile(output, 'utf8'));
    assert.equal(translation.nativeBuilds, undefined);
    assert.deepEqual(translation.records[0].native, {stage: 'lowered', backend: 'compiled'});
    await rm(output);
    const result = run('--build-only');
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(await readFile(output, 'utf8'));
    assert.equal(report.hashMismatches, 0);
    assert.equal(report.buildOnly, true);
    assert.equal(report.commands, undefined);
    assert.equal(report.nativeBuilds, 1);
    assert.equal(report.compiledBackendPasses, 0);
    assert.deepEqual(report.records[0].native, {stage: 'build-passed', backend: 'compiled'});
});

test('Text that is not a PXT program is refused', () => {
    assert.throws(() => translateCompiledProgram('alert(1);'), {name: 'CompiledProgramError'});
});

test('A program the source lowerer cannot express runs from PXT output', {skip, timeout: 600000}, async () => {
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
const runs = settings.readNumber("runs") || 0
settings.writeNumber("runs", runs + 1)
controller.B.onEvent(ControllerButtonEvent.Pressed, () => scene.setBackgroundColor(1 + runs))
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, (x, y) => scene.setBackgroundColor(x / 10 + y))
`, {}, {device: '*', settings: '*', 'browser-events': '*'}));
        const {elfPath, work} = await buildCompiledProgram(c, join(directory, 'build'), compileCompiledRuntime(directory));
        const play = async commands => {
            const result = spawnSync(elfPath, ['--probe', work, ...commands], {encoding: 'utf8', timeout: 20000, env: {...process.env,
                SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy', XDG_DATA_HOME: directory, BW_ARCADE_PROBE_PERSIST_SCORES: '1'}});
            assert.equal(result.status, 0, result.stderr);
            const frames = result.stdout.trim().split('\n').map(line => JSON.parse(line).frame);
            assert.equal(frames.length, commands.length + 1);
            return Promise.all(frames.map(async frame =>
                (await readFile(join(work, `frame-${frame}.rgb`))).subarray(0, 3).toString('hex')));
        };
        const colors = ['000000', 'ffffff', 'ff2121', 'ff93c4', 'ff8135', 'fff609', '249ca3', '78dc52', '003fad'];
        const first = await play(['wait=100', 'a', 'wait=100', 'b', 'wait=100', 'pointer-down=1,60,2', 'wait=100']);
        assert.deepEqual([1, 3, 5, 7].map(frame => colors.indexOf(first[frame])), [4, 5, 1, 8]);
        const second = await play(['wait=100', 'b', 'wait=100']);
        assert.equal(colors.indexOf(second[3]), 2, 'the first run saved a setting');
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
});

test('Exceptions, long argument lists, pins and radio follow the simulator', {skip, timeout: 600000}, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-compiled-'));
    try {
        const names = Array.from({length: 20}, (_, index) => `n${index}`);
        const main = `
function deep (n: number): number { if (!n) throw "deep"; return deep(n - 1) + 1 }
function guarded (): string {
    try { deep(5) } catch (e) { return e }
    return "none"
}
function nested (): string {
    let log = ""
    try {
        try { log += "a"; pause(20); throw "x" } catch (e) { log += e; throw "y" }
    } catch (e) { log += e }
    try { log += "b" } catch (e) { log += "never" }
    return log
}
function sum (${names.map(name => `${name}: number`).join(', ')}) { return ${names.join(' + ')} }
let caught = 0
game.onUpdate(() => { try { [1, 2, 3].forEach(n => { if (n == 2) throw n }) } catch (e) { caught++ } })
pins.pinByCfg(76)
radio.setGroup(7)
radio.onReceivedNumber(() => { caught = -1000 })
radio.sendNumber(1)
pause(200)
throw [guarded(), nested(), sum(${names.map((_, index) => index).join(', ')}), caught > 3, pins.pinByCfg(76) == null].join(" ")
`;
        const c = await translateArcadeProject(project(main, {}, {device: '*', radio: '*'}));
        const {elfPath, work} = await buildCompiledProgram(c, join(directory, 'build'), compileCompiledRuntime(directory));
        const result = spawnSync(elfPath, ['--probe', work, 'wait=400'], {encoding: 'utf8', timeout: 20000,
            env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy', XDG_DATA_HOME: directory}});
        assert.equal(result.status, 1);
        assert.match(result.stderr, /unhandled exception: deep axyb 190 true true/);
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
});

test('Sensors, serial, I2C, encoders and servos answer as the simulator does', {skip, timeout: 600000}, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-compiled-'));
    try {
        const main = pin => `
namespace userconfig {
    export const PIN_A0 = 100
    export const PIN_TX = 101
    export const PIN_RX = 102
}
let events = 0
const tx = pins.pinByCfg(DAL.CFG_PIN_TX), rx = pins.pinByCfg(DAL.CFG_PIN_RX), a0 = pins.pinByCfg(${pin})
input.onLightConditionChanged(LightCondition.Dark, () => events++)
input.onLoudSound(() => events += 10)
a0.onPulsed(PulseValue.High, () => events += 100)
const wire = serial.createSerial(tx, rx, 77).serialDevice
const wheel = encoders.createRotaryEncoder(a0, rx)
wheel.onChanged(() => events += 1000)
new servos.PinServo(a0 as any).setAngle(30)
control.raiseEvent(17, LightCondition.Dark)
pause(100)
throw [input.lightLevel(), input.soundLevel(), input.temperature(TemperatureUnit.Celsius),
    input.temperature(TemperatureUnit.Fahrenheit), wire.read(), wire == serial.createSerial(tx, rx, 78).serialDevice,
    pins.i2cReadBuffer(16, 4).length, wheel.position(), a0.pulseIn(PulseValue.High), events].join(" ")
`;
        const packages = ['device', 'lightsensor', 'microphone', 'thermometer', 'serial', 'rotary-encoder', 'servo', 'edge-connector'];
        const dependencies = Object.fromEntries(packages.map(name => [name, '*']));
        const runtime = compileCompiledRuntime(directory);
        for (const [pin, expected] of [
            ['DAL.CFG_PIN_A0', /unhandled exception: 128 128 128 262 -1 true 0 0 500 1$/m],
            // This board has no such pin.
            ['76', /onEvent/]
        ]) {
            const c = await translateArcadeProject(project(main(pin), {}, dependencies));
            const {elfPath, work} = await buildCompiledProgram(c, join(directory, `build-${pin.slice(-2)}`), runtime);
            const result = spawnSync(elfPath, ['--probe', work, 'wait=400'], {encoding: 'utf8', timeout: 20000,
                env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy', XDG_DATA_HOME: directory}});
            assert.equal(result.status, 1);
            assert.match(result.stderr, expected);
        }
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
});

test('Ordered scene sprites skip comparisons without changing draw order or fiber timing', {skip, timeout: 600000}, async t => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-order-'));
    t.after(() => rm(directory, {recursive: true, force: true}));
    const files = project(`
const first = sprites.create(img\`2\`)
for (let i = 0; i < 20; ++i) sprites.create(img\`3\`)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => first.z = 1)
controller.B.onEvent(ControllerButtonEvent.Pressed, () => first.z = 0)
game.onUpdate(() => sprites.create(img\`4\`))
`);
    const compiled = await compileArcadeProject(files);
    const c = await translateArcadeProject(files, compiled);
    assert.match(c, /rt_sprites_ordered\(/);
    // Keep the name and source location but change the comparator. A changed
    // SDK must still compile, with only the regular PXT helper available.
    const changed = compiled.program.replace(/(function scene_Scene_render_inline__P\d+\(s\)[^]*?)s\.tmp_1 - s\.tmp_3/,
        '$1s.tmp_3 - s.tmp_1');
    assert.notEqual(changed, compiled.program);
    assert.doesNotMatch(translateCompiledProgram(changed), /rt_sprites_ordered\(/);

    const runtime = compileCompiledRuntime(directory);
    const play = async enabled => {
        // Observe the yield budget on every entry in both builds. In the
        // control the very same sort always continues into the original loop.
        const observed = `#include "runtime.h"
#include <stdio.h>
static bool observe(V list, const VTable *base, V getter, uint32_t z, uint32_t field, uint32_t id) {
    fprintf(stderr, "budget %d\\n", rt_yield_steps);
    if (!${enabled} || !rt_sprites_ordered(list, base, getter, z, field, id)) return false;
    fputs("ordered\\n", stderr);
    return true;
}
${c.replace('rt_sprites_ordered(', 'observe(')}`;
        const {elfPath, work} = await buildCompiledProgram(observed, join(directory, String(enabled)), runtime);
        const commands = ['wait=120', 'a', 'wait=120', 'b', 'wait=120'];
        const result = spawnSync(elfPath, ['--probe', work, ...commands], {encoding: 'utf8', timeout: 20000,
            env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}});
        assert.equal(result.status, 0, result.stderr);
        const budgets = result.stderr.match(/budget -?\d+/g);
        assert.ok(budgets.length > 4);
        assert.equal(result.stderr.includes('ordered'), enabled);
        const frames = await Promise.all(commands.map((_, i) => readFile(join(work, `frame-${i + 1}.rgb`))));
        assert.ok(!frames[0].equals(frames[2]), 'raising the first sprite must change the visible pixel');
        assert.ok(frames[0].equals(frames[4]), 'equal layers must return to id order');
        return {budgets, frames};
    };
    assert.deepEqual(await play(true), await play(false));
});

test('Long play keeps what the program uses, frees what it does not and wakes on time', {skip, timeout: 600000}, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-compiled-'));
    try {
        const runtime = compileCompiledRuntime(directory);
        // Each program throws its result; pinned PXT throws the same text.
        for (const [name, main, expected] of [
            // Keep nested arrays across collections. Grow the outer list past
            // the inline slots and a second time, then grow one of its rows.
            ['rows', `
const rows: number[][] = []
for (let i = 0; i < 16; i++) rows.push([i, i + 1, i + 2, i + 3])
for (let j = 0; j < 200000; j++) [j, j, j, j]
rows[3].push(99)
rows[3].removeAt(1)
throw [rows[0][0], rows[3].join(","), rows[15][3]].join(" ")`, /unhandled exception: 0 3,5,6,99 18$/m],
            // Pins, bus devices and names made while running, after many collections.
            // Reading the interface field prepares a call each time and never makes it.
            ['keep', `
interface Placed { z: number }
class Item { constructor(public z: number) {} }
const wire = pins.createSPI(pins.pinByCfg(DAL.CFG_PIN_A0), pins.pinByCfg(DAL.CFG_PIN_A1), pins.pinByCfg(DAL.CFG_PIN_A2))
const pin = pins.pinByCfg(DAL.CFG_PIN_A0)
const table: any = {}
table["left" + 1] = 3
const items: Placed[] = []
for (let n = 0; n < 40; n++) items.push(new Item(n * 7 % 40))
let order = 0
function pass () { for (let n = 1; n < items.length; n++) if (items[n - 1].z > items[n].z) order++ }
for (let round = 0; round < 100000; round++) pass()
const garbage = () => { for (let n = 0; n < 200000; n++) [n, n] }
garbage()
wire.setFrequency(1000000)
wire.write(1)
pin.digitalWrite(true)
throw [order, table["left1"], pin == pins.pinByCfg(DAL.CFG_PIN_A0)].join(" ")`, /unhandled exception: 600000 3 true$/m],
            // A wait of no time takes 1 ms when a promise of the same timer tick starts it.
            ['wait', `
const song = hex\`0078000408040103001c0001dc00690000045e0100040000000000000000000005640001040003700000000400021d2208000c000220241000140002202418001c00021d27\`
const at: number[] = []
music.play(music.createSong(song), music.PlaybackMode.LoopingInBackground)
for (let n = 0; n < 4; n++) { pause(0); at.push(control.millis()) }
pause(1000)
at.push(control.millis())
pause(20)
at.push(control.millis())
throw at.join(" ")`, /unhandled exception: 1 2 3 4 1004 1024$/m]
        ]) {
            const c = await translateArcadeProject(project(main));
            const {elfPath, work} = await buildCompiledProgram(c, join(directory, name), runtime);
            // 60 MB of data: abandoned calls used to need more.
            const result = spawnSync('/bin/sh', ['-c', 'ulimit -d 60000 && exec "$0" --probe "$1" wait=3000', elfPath, work], {encoding: 'utf8', timeout: 60000,
                env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy', XDG_DATA_HOME: directory}});
            assert.equal(result.status, 1);
            assert.match(result.stderr, expected);
        }
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
});

test('A program that restarts itself begins again with the settings it saved', {skip, timeout: 600000}, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-compiled-'));
    try {
        const c = await translateArcadeProject(project(`
let started = 0
started++
const round = settings.readNumber("round") || 0
settings.writeNumber("round", round + 1)
if (round == 2) throw "round " + round + " started " + started
pause(50)
control.reset()`));
        const {elfPath, work} = await buildCompiledProgram(c, join(directory, 'restart'), compileCompiledRuntime(directory));
        const lives = [work, join(directory, 'second'), join(directory, 'third')];
        await Promise.all(lives.slice(1).map(life => mkdir(life)));
        const result = spawnSync(elfPath, ['--probe', lives[0], 'wait=100', 'restart:' + lives[1], 'wait=100', 'restart:' + lives[2], 'wait=100'],
            {encoding: 'utf8', timeout: 60000, env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy',
                XDG_DATA_HOME: directory, BW_ARCADE_PROBE_PERSIST_SCORES: '1'}});
        assert.equal(result.status, 1);
        assert.match(result.stderr, /unhandled exception: round 2 started 1$/m);
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
});

test('A project is built from PXT output unless the caller or a refusal chooses the source lowerer', {skip, timeout: 600000}, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-backend-'));
    try {
        const manifest = join(directory, 'pxt.json');
        const build = async (name, ...options) => {
            const output = join(directory, name);
            const result = spawnSync(process.execPath, ['--no-warnings',
                fileURLToPath(new URL('../scripts/probes/arcade-linux-aot/build.mjs', import.meta.url)), manifest, output, ...options],
            {encoding: 'utf8'});
            const lowered = result.status === 0 && (await readFile(join(output, 'game.c'), 'utf8')).includes('arcade_start');
            return {status: result.status, stderr: result.stderr, backend: result.status === 0 ? lowered ? 'source' : 'compiled' : null};
        };
        for (const [name, text] of Object.entries(project('scene.setBackgroundColor(3)'))) await writeFile(join(directory, name), text);
        assert.deepEqual(await build('default'), {status: 0, stderr: '', backend: 'compiled'});
        assert.deepEqual(await build('source', '--backend=source'), {status: 0, stderr: '', backend: 'source'});
        assert.equal((await build('unknown', '--backend=other')).status, 2);

        // PXT rejects the type; the source lowerer does not need it.
        await writeFile(join(directory, 'main.ts'), 'let unused: string = 3\nscene.setBackgroundColor(3)');
        const fallback = await build('fallback');
        assert.equal(fallback.backend, 'source');
        assert.match(fallback.stderr, /Pinned PXT rejects this project:\nmain\.ts:1:.*\nUsing the source lowerer instead\./);
        const refused = await build('compiled', '--backend=compiled');
        assert.equal(refused.status, 1);
        assert.match(refused.stderr, /Pinned PXT rejects this project/);
    } finally {
        await rm(directory, {recursive: true, force: true});
    }
});
