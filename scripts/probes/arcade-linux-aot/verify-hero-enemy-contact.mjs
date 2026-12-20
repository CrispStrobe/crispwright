// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join, relative, resolve} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildArcadeProbe} from './build.mjs';
import {readArcadeProbeInput, verifyArcadeProbeCompanions} from './project.mjs';

const [archive, destination] = process.argv.slice(2);
assert.ok(archive && destination && process.argv.length === 4,
    'Usage: node verify-hero-enemy-contact.mjs <archived files.json> <output-directory>');
const bytes = await readFile(archive);
const sourceHash = createHash('sha256').update(bytes).digest('hex');
assert.equal(sourceHash, 'a19b17ef4b2a5a6c68800f76d059d0385dde77f363aded70df70d352575446b3',
    'Use the unchanged Hero Run archive');
const original = JSON.parse(bytes);
const manifest = 'pxt.json';
const files = await readArcadeProbeInput(manifest, path => original[relative('.', path)]);
await verifyArcadeProbeCompanions(manifest, files);

const output = resolve(destination);
await mkdir(output);
const built = await buildArcadeProbe(files['main.ts'], join(output, 'native'), 'hero-contact.ts', files);
const events = {
    8: '+a', 10: '-a', 16: '+a', 18: '-a', 24: '+a', 26: '-a',
    32: '+right', 50: '+up', 52: '-up', 90: '+up', 92: '-up', 125: '-right'
};
const frameCount = 200;
const commands = ['poll=10'];
for (let frame = 1; frame < frameCount; frame++) {
    commands.push(events[frame] ? events[frame] + '@10' : 'wait=10', 'poll=10');
}
const trace = execFileSync(built.elfPath, ['--probe', built.work, ...commands], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
    timeout: 5000, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024
}).trim().split('\n').map(line => JSON.parse(line)).filter(({frame}) => frame % 2 === 1);
assert.equal(trace.length, frameCount);

const edges = new Map(Object.entries(events).map(([frame, input]) => {
    const button = input.slice(1);
    return [Number(frame) * 2 - 1, {button: button === 'a' ? 'A' : button, down: input[0] === '+'}];
}));
let pinned;
await recordOriginal(files['main.ts'], [{name: 'hero-contact', edgesAt: index => edges.has(index) ? [edges.get(index)] : []}],
    {fps: 100, seconds: 4.05, files: original}, (_name, result) => { pinned = result; });
assert.equal(pinned.status, 'ok', JSON.stringify(pinned).slice(0, 1000));

const hitTimes = [];
let lastLife = 3;
let hitSounds = 3;
let firstFrameDifference;
let firstPoseDifference;
for (let index = 0; index < frameCount; index++) {
    const sample = pinned.samples[index * 2];
    const native = trace[index];
    assert.equal(native.ms, sample.t);
    const image = pinned.frames[sample.frame];
    const palette = image.palette.map(color => Buffer.from(color, 'hex'));
    const expected = Buffer.concat(Array.from(image.pix, pixel => palette[parseInt(pixel, 16)]));
    const actual = await readFile(join(built.work, 'frame-' + native.frame + '.rgb'));
    if (native.ms <= 1970 || native.ms === 2170) {
        assert.ok(actual.equals(expected), 'Particle and camera ordering differs at ' + native.ms + ' ms');
    }
    if (!actual.equals(expected) && firstFrameDifference === undefined) firstFrameDifference = native.ms;
    if (!native.dialogBounds && JSON.stringify(native.sprites.map(({x, y}) => [x, y])) !==
            JSON.stringify(sample.sprites.map(({x, y}) => [x, y])) && firstPoseDifference === undefined) {
        firstPoseDifference = native.ms;
    }
    if (index < 135) continue;
    // The top-left HUD shows the actual lives on both runtimes. Full-scene
    // comparison is separate because particles and distant enemies can differ.
    for (let y = 0; y < 11; y++) {
        const begin = y * 160 * 3;
        assert.ok(actual.subarray(begin, begin + 30 * 3).equals(expected.subarray(begin, begin + 30 * 3)),
            'Life HUD differs at ' + native.ms + ' ms');
    }
    const soundsStarted = native.music.starts - hitSounds;
    assert.equal(soundsStarted, lastLife - sample.life, 'Hit event differs at ' + native.ms + ' ms');
    if (sample.life !== lastLife) hitTimes.push(native.ms);
    lastLife = sample.life;
    hitSounds = native.music.starts;
    if (index >= 145 && index <= 175) {
        for (const [player, bumper] of [native.sprites, sample.sprites]) {
            assert.ok(Math.abs(player.x - bumper.x) < 16 && Math.abs(player.y - bumper.y) < 16,
                'Player leaves bumper contact at ' + native.ms + ' ms');
        }
    }
}
assert.deepEqual(hitTimes, [2910, 3510]);
assert.ok(firstFrameDifference === undefined || firstFrameDifference >= 1990);
assert.ok(firstPoseDifference === undefined || firstPoseDifference >= 2190);
const receipt = {sourceHash, frameCount, hitTimes, firstFrameDifference, firstPoseDifference};
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
console.log(JSON.stringify(receipt));
