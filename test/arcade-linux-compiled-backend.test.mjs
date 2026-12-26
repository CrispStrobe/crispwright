// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {
    buildCompiledProgram, compileCompiledRuntime, translateArcadeProject
} from '../scripts/probes/arcade-linux-aot/compiled/build.mjs';
import {translateCompiledProgram} from '../scripts/probes/arcade-linux-aot/compiled/translate.mjs';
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

test('Long play keeps what the program uses, frees what it does not and wakes on time', {skip, timeout: 600000}, async () => {
    const directory = await mkdtemp(join(tmpdir(), 'bw-arcade-compiled-'));
    try {
        const runtime = compileCompiledRuntime(directory);
        // Each program throws its result; pinned PXT throws the same text.
        for (const [name, main, expected] of [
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
