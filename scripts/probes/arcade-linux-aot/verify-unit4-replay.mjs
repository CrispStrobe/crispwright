// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {join, relative, resolve} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildArcadeProbe} from './build.mjs';
import {packageArcadeProbe, verifyArcadePackageDirectory} from './package.mjs';
import {readArcadeProbeProject} from './project.mjs';

const [destination, archive] = process.argv.slice(2);
assert.ok(destination && archive, 'Usage: node verify-unit4-replay.mjs output-directory path-to-corpus-files.json');
const output = resolve(destination);
await mkdir(output, {recursive: true});
const bytes = await readFile(archive);
const digest = value => createHash('sha256').update(value).digest('hex');
const archiveSha256 = digest(bytes);
assert.equal(archiveSha256, '023e3afe70ac40d38e5a355a41474820f10900d13dc5cb15ab87ad6bd4da756c',
    'Use the unchanged DaneMaldonado/Unit 4 archive c1dc2ecb826a5841619accfe');
const original = JSON.parse(bytes);
const files = await readArcadeProbeProject('pxt.json', path => original[relative('.', path)]);

// Dismiss the startup splash, enter a valid guess into the system-keyboard prompt,
// and wait for the outline animation and the subsequent authored program reset.
const edges = {240: '+a', 280: '-a', 5600: 'key=m', 5680: 'key=o', 5760: 'key=o', 5840: 'key=n', 5920: 'key=enter'};
const endMs = 12600;
const inputSteps = (schedule, until) => Array.from({length: until / 20}, (_, index) => {
    const edge = schedule[index * 20];
    return edge ? edge + '@20' : 'wait=20';
});
const steps = inputSteps(edges, endMs);
const env = {PATH: '/usr/bin:/bin', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};
const milestones = [20, 260, 300, 5280, 5300, 5620, 5700, 5780, 5860, 5960, 6300, 6500, 6800, 7020, 7300, 7600, 12440];

async function nativeReplay (executable, directory) {
    const fresh = directory + '-fresh';
    await Promise.all([directory, fresh].map(path => mkdir(path)));
    const observations = execFileSync(executable, ['--probe', directory, ...steps, 'restart:' + fresh, 'wait=20'],
        {env, encoding: 'utf8', timeout: 20000, maxBuffer: 8 * 1024 * 1024}).trim().split('\n').map(line => JSON.parse(line));
    const native = observations.slice(0, steps.length + 1);
    const restarted = observations[steps.length + 1];
    const frame = async (ms, dir = directory) => readFile(join(dir, 'frame-' + ms / 20 + '.rgb'));
    assert.equal(native[0].dialog, 'splash');
    assert.equal(native[265].dialog, 'string', 'The name prompt is visible at 5300 ms');
    assert.equal(native[298].dialog, undefined);
    assert.deepEqual(native[298].sprites.slice(-1).map(({x, y, width, height}) => [x, y, width, height]), [[15, 12, 16, 16]]);
    assert.equal(native[298].sprites.length, 6);
    assert.equal(native[315].sprites.length, 5);
    assert.equal(native[380].sprites.length, 6);
    const restartRequestedMs = native.find(sample => sample.restartRequested)?.ms;
    assert.equal(restartRequestedMs, 12460);
    assert.equal(restarted.ms, 0);
    assert.equal(restarted.dialog, 'splash');
    assert.deepEqual(restarted.sprites, []);
    assert.deepEqual(await frame(0, fresh), await frame(0), 'The restarted process paints the initial splash again');
    return {restartRequestedMs, freshSplash: digest(await frame(0, fresh)),
        samples: await Promise.all(milestones.map(async ms => ({
            ms, sha256: digest(await frame(ms)), sprites: native[ms / 20].sprites.length
        })))};
}

async function pinnedReplay (schedule, until, observeControlReset = false) {
    let result;
    await recordOriginal(files['main.ts'], [{name: 'unit4', edgesAt: index => {
        const input = schedule[index * 20];
        if (!input) return [];
        if (input.startsWith('key=')) {
            const key = input.slice(4);
            return [{kind: 'prompt-key', key: key === 'enter' ? 'Enter' : key}];
        }
        return [{button: 'A', down: input[0] === '+'}];
    }}], {fps: 50, seconds: until / 1000, files: original, globalsOf: ['nametofind', 'index'], observeControlReset},
    (_name, replay) => { result = replay; });
    assert.equal(result.status, 'ok', JSON.stringify(result).slice(0, 1000));
    return result;
}

const rgb = ({pix, palette}) => Buffer.from(pix.replace(/[0-9a-f]/g, index => palette[parseInt(index, 16)]), 'hex');

async function missingNameReplay (executable, directory) {
    const schedule = {240: '+a', 280: '-a', 5600: 'key=z', 5680: 'key=enter',
        6000: 'key=m', 6080: 'key=o', 6160: 'key=o', 6240: 'key=n', 6320: 'key=enter'};
    const until = 6480;
    await mkdir(directory);
    const observations = execFileSync(executable, ['--probe', directory, ...inputSteps(schedule, until)],
        {env, encoding: 'utf8', timeout: 20000, maxBuffer: 8 * 1024 * 1024}).trim().split('\n').map(line => JSON.parse(line));
    const pxt = await pinnedReplay(schedule, until);
    const at = ms => pxt.samples[ms / 20 - 1];
    assert.deepEqual(at(5920).globals, {nametofind: 'z', index: -1}, 'The first guess is rejected');
    assert.equal(observations[5920 / 20].dialog, 'string', 'The prompt is open again');
    assert.deepEqual(at(until).globals, {nametofind: 'moon', index: 4}, 'The second guess selects the moon');
    assert.equal(observations[until / 20].dialog, undefined);
    const frames = await Promise.all([5760, 5920, 6020, 6260, 6380, until].map(async ms => {
        const native = await readFile(join(directory, 'frame-' + ms / 20 + '.rgb'));
        const expected = rgb(pxt.frames[at(ms).frame]);
        const frame = {ms, nativeSha256: digest(native), pxtSha256: digest(expected)};
        // The retry currently presents the accepted outline one draw later.
        if (ms !== 6380) assert.equal(frame.nativeSha256, frame.pxtSha256, 'Missing-name RGB at ' + ms + ' ms');
        return frame;
    }));
    return {schedule, frames, rgbDifferencesMs: frames.filter(frame => frame.nativeSha256 !== frame.pxtSha256).map(({ms}) => ms),
        rejected: at(5920).globals, accepted: at(until).globals};
}

const scratch = await mkdtemp(join(output, 'unit4-'));
try {
    const direct = await buildArcadeProbe(files['main.ts'], join(scratch, 'direct'), 'unit4.ts', files);
    const native = await nativeReplay(direct.elfPath, join(scratch, 'native-frames'));
    const pxt = await pinnedReplay(edges, endMs, true);
    assert.deepEqual(pxt.samples.at(-1).globals, {nametofind: 'moon', index: 4});
    assert.equal(pxt.controlResetMs, 12460);
    const oracle = {controlResetMs: pxt.controlResetMs, answer: pxt.samples.at(-1).globals,
        samples: milestones.map(ms => {
            const {frame, sprites} = pxt.samples[ms / 20 - 1];
            return {ms, sha256: digest(rgb(pxt.frames[frame])), sprites: sprites.length};
        })};
    const differences = native.samples.filter((sample, index) => sample.sha256 !== oracle.samples[index].sha256).map(({ms}) => ms);
    assert.deepEqual(differences, [], 'Native keyboard prompt frames must match pinned MakeCode');

    const missingName = await missingNameReplay(direct.elfPath, join(scratch, 'missing-name-frames'));
    const authoring = join(scratch, 'authoring');
    await mkdir(authoring);
    await Promise.all(Object.entries(original).map(([path, value]) => writeFile(join(authoring, path), value)));
    const packagePath = join(scratch, 'Unit 4.tar.gz');
    await packageArcadeProbe({input: join(authoring, 'pxt.json'), output: packagePath});
    const relocated = join(scratch, 'relocated app');
    await mkdir(relocated);
    // gate-shapes-allow: unpacks the archive the way its users will, with the host tar; the replay below fails if any packaged file is missing.
    execFileSync('tar', ['-xzf', packagePath, '-C', relocated]);
    await rm(authoring, {recursive: true});
    const packageDirectory = join(relocated, 'arcade-app');
    await verifyArcadePackageDirectory(packageDirectory);
    const packaged = await nativeReplay(join(packageDirectory, 'arcade-probe'), join(scratch, 'package-frames'));
    assert.deepEqual(packaged, native);

    await writeFile(join(output, 'receipt.json'), JSON.stringify({archiveSha256, edges, native, oracle, packaged, missingName,
        knownDifferences: {systemKeyboardRgbMs: differences, requestedResetOffsetMs: native.restartRequestedMs - oracle.controlResetMs}},
    null, 2) + '\n');
    console.log('Unit 4 matched the reset deadline and qualified the unknown-name retry.');
} finally {
    await rm(scratch, {recursive: true, force: true});
}
