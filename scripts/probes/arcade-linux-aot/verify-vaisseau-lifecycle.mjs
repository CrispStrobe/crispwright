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
    'Usage: node verify-vaisseau-lifecycle.mjs <archived files.json> <output-directory>');
const hash = data => createHash('sha256').update(data).digest('hex');
const bytes = await readFile(archive);
const sourceHash = hash(bytes);
assert.equal(sourceHash, '1a0a18d9809b6dffd1019b5a6f8f070f9a9e6585e3d9ff8a3c05fe8e3ab0e3b5');
const original = JSON.parse(bytes);
const files = await readArcadeProbeInput('pxt.json', path => original[relative('.', path)]);
await verifyArcadeProbeCompanions('pxt.json', files);
const output = resolve(destination);
await mkdir(output);

// Up selects the original one-health extreme mode. Exhaust the original
// energy meter with 34 presses so the game's periodic drain reaches zero.
const size = 470;
const edges = {80: '+up', 90: '-up'};
for (let frame = 100; frame < 236; frame += 4) {
    edges[frame] = '+a';
    edges[frame + 2] = '-a';
}
const commands = ['poll=10'];
for (let frame = 1; frame < size; frame++) {
    commands.push(edges[frame] ? 'edge:' + edges[frame] + '@10' : 'wait=10', 'poll=10');
}
const build = await buildArcadeProbe(files['main.ts'], join(output, 'build'), 'vaisseau.ts', files);
const native = execFileSync(build.elfPath, ['--probe', build.work, ...commands], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
    encoding: 'utf8', timeout: 35000, maxBuffer: 32 * 1024 * 1024
}).trim().split('\n').map(line => JSON.parse(line)).filter(frame => frame.frame % 2 === 1);
assert.equal(native.length, size);
const inputs = new Map(Object.entries(edges).map(([frame, command]) =>
    [Number(frame) * 2 - 1, {button: command[1] === 'a' ? 'A' : 'up', down: command[0] === '+'}]));
let pxt;
await recordOriginal(files['main.ts'], [{name: 'vaisseau', edgesAt: index => inputs.has(index) ? [inputs.get(index)] : []}],
    {fps: 100, seconds: size / 50, files: original, globalsOf: ['challenge', 'game_over', '__isOver']}, (_name, sample) => { pxt = sample; });
assert.equal(pxt.status, 'ok', JSON.stringify(pxt).slice(0, 1000));
const reference = pxt.samples.filter((_sample, index) => index % 2 === 0);
assert.deepEqual(native.map(frame => frame.ms), reference.map(sample => sample.t));
const nativeAt = ms => native.find(frame => frame.ms === ms);
const referenceAt = ms => reference.find(frame => frame.t === ms);
const rgbNative = frame => readFile(join(build.work, 'frame-' + frame.frame + '.rgb'));
const rgbReference = sample => {
    const {pix, palette} = pxt.frames[sample.frame];
    return Buffer.from(pix.replace(/[0-9a-f]/g, color => palette[parseInt(color, 16)]), 'hex');
};
const nativeShip = nativeAt(1950).sprites[0];
const sameShip = sprite => sprite.slot === nativeShip.slot && sprite.generation === nativeShip.generation;
const hasPinnedShip = sample => sample.sprites.some(sprite => sprite.kindName === 'Player');
const nativeStart = native.find(frame => frame.sprites.some(sameShip)).ms;
const referenceStart = reference.find(hasPinnedShip).t;
const nativeZero = native.find(frame => frame.ms > nativeStart && !frame.sprites.some(sameShip)).ms;
const referenceZero = reference.find(sample => sample.globals.game_over === 2).t;
assert.equal(referenceAt(referenceStart).globals.challenge, 1.3);
assert.equal(referenceStart - nativeStart, 40);
assert.equal(referenceZero - referenceStart, nativeZero - nativeStart);
assert.equal(nativeZero - nativeStart, 4000);

const energyYellow = bytes => {
    let count = 0;
    for (let y = 113; y < 117; y++) {
        for (let x = 2; x < 22; x++) {
            if (bytes.readUIntBE(3 * (160 * y + x), 3) === 0xfff609) count++;
        }
    }
    return count;
};
const energy = [];
for (const [ms, fill] of [[1950, 80], [4670, 0]]) {
    assert.equal(energyYellow(await rgbNative(nativeAt(ms))), fill);
    assert.equal(energyYellow(rgbReference(referenceAt(ms))), fill);
    energy.push({ms, fill});
}

const sizeAndPose = ({x, y, width, height}) => [x, y, width, height];
const pinnedSizeAndPose = sprite => {
    const [, width, height] = /^(\d+)x(\d+):/.exec(sprite.image);
    return sizeAndPose({...sprite, width: Number(width), height: Number(height)});
};
const prior = nativeAt(nativeZero - 20).sprites;
const playerObjects = prior.slice(0, 5).filter(sprite => !(
    sprite.x === 155 && sprite.y === 115));
assert.deepEqual(playerObjects.map(sprite => [sprite.width, sprite.height]), [[16, 16], [0, 0], [25, 4], [20, 4]]);
assert.ok(hasPinnedShip(referenceAt(referenceZero - 20)));
const originalPlayerIds = referenceAt(referenceZero - 20).sprites
    .slice(0, 5).filter(sprite => !(sprite.x === 155 && sprite.y === 115)).map(sprite => sprite.id);
assert.equal(originalPlayerIds.length, 4);
const resume = [];
for (const offset of [0, 20, 40, 60, 120]) {
    const actual = nativeAt(nativeZero + offset);
    const expected = referenceAt(referenceZero + offset);
    assert.ok(playerObjects.every(old => actual.sprites.every(sprite =>
        sprite.slot !== old.slot || sprite.generation !== old.generation)));
    assert.ok(expected.sprites.every(sprite => !originalPlayerIds.includes(sprite.id)));
    assert.deepEqual(actual.sprites.map(sizeAndPose), expected.sprites.map(pinnedSizeAndPose));
    const corner = (await rgbNative(actual)).subarray(0, 3).toString('hex');
    assert.equal(corner, rgbReference(expected).subarray(0, 3).toString('hex'));
    assert.equal(corner, offset < 60 ? 'ff2121' : '000000');
    resume.push({offset, corner, sprites: actual.sprites.map(sizeAndPose)});
}
const nativeEnd = native.find(frame => frame.gameOver).ms;
const referenceEnd = reference.find(sample => sample.globals.__isOver).t;
assert.equal(referenceEnd - referenceZero, 3040);
assert.equal(nativeEnd - nativeZero, referenceEnd - referenceZero);
assert.equal(native.find(frame => frame.win !== undefined).win, false);
assert.equal(referenceAt(referenceEnd).score, 0);
assert.ok(nativeAt(9300 + 10).gameOver);
const title = [];
for (const ms of [10, 1590]) {
    const rgb = await rgbNative(nativeAt(ms));
    assert.deepEqual(rgb, rgbReference(referenceAt(ms)));
    title.push({ms, sha256: hash(rgb)});
}
const receipt = {sourceHash, title, energy, resume, nativeStart, referenceStart, nativeZero, referenceZero,
    nativeEnd, referenceEnd};
console.log('Vaisseau matched two title frames, two energy samples and five phase-aligned zero-handler checkpoints');
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
