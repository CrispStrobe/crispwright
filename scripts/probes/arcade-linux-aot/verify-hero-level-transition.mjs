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
    'Usage: node verify-hero-level-transition.mjs <archived files.json> <output-directory>');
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
const built = await buildArcadeProbe(files['main.ts'], join(output, 'native'), 'hero-level-transition.ts', files);
// Dismiss the introduction, cross the first map, accept the unlock splash,
// then walk toward the first enemy on the next map. These are ordinary
// controller edges applied to the unchanged archive on both runtimes.
const events = {
    8: '+a', 10: '-a', 16: '+a', 18: '-a', 24: '+a', 26: '-a',
    32: '+right', 50: '+up', 52: '-up', 90: '+up', 92: '-up', 149: '+up', 151: '-up', 162: '+up', 164: '-up',
    211: '+up', 213: '-up', 260: '+up', 262: '-up',
    300: '-right', 310: '+a', 312: '-a', 330: '+right', 364: '-right'
};
const frameCount = 385;
const commands = ['poll=10'];
for (let frame = 1; frame < frameCount; frame++) {
    commands.push(events[frame] ? 'edge:' + events[frame] + '@10' : 'wait=10', 'poll=10');
}
const trace = execFileSync(built.elfPath, ['--probe', built.work, ...commands], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
    timeout: 15000, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024
}).trim().split('\n').map(line => JSON.parse(line)).filter(({frame}) => frame % 2 === 1);
assert.equal(trace.length, frameCount);

const edges = new Map(Object.entries(events).map(([frame, input]) => {
    const button = input.slice(1);
    return [Number(frame) * 2 - 1, {button: button === 'a' ? 'A' : button, down: input[0] === '+'}];
}));
let pinned;
await recordOriginal(files['main.ts'], [{name: 'hero-level-transition', edgesAt: index => edges.has(index) ? [edges.get(index)] : []}],
    {fps: 100, seconds: frameCount / 50 + 0.05, files: original, globalsOf: ['currentLevel']}, (_name, result) => { pinned = result; });
assert.equal(pinned.status, 'ok', JSON.stringify(pinned).slice(0, 1000));


const matchesRegion = (actual, expected, x, y, width, height) => {
    for (let row = y; row < y + height; row++) {
        const begin = (row * 160 + x) * 3;
        const end = begin + width * 3;
        if (!actual.subarray(begin, end).equals(expected.subarray(begin, end))) return false;
    }
    return true;
};
const rgbFromFrame = ({palette, pix}) => {
    const colors = palette.map(color => parseInt(color, 16));
    const data = Buffer.alloc(pix.length * 3);
    for (let pixel = 0; pixel < pix.length; pixel++) {
        const color = colors[parseInt(pix[pixel], 16)];
        data[pixel * 3] = color >> 16;
        data[pixel * 3 + 1] = color >> 8;
        data[pixel * 3 + 2] = color;
    }
    return data;
};
const positions = traceFrame => traceFrame.sprites.map(({x, y}) => [x, y]);
const splashFrames = [];
const newMapFrames = [];
const retainedSplashFrames = [];
const newMapLife = [];
const enemy = [];
const differentFrames = [];
const hudDifferences = [];
const enemyDifferences = [];
const firstNewMapFrame = 312;
const visibleEnemyStart = 314;
const lastBeforeContact = 356;
for (let index = 0; index < frameCount; index++) {
    const sample = pinned.samples[index * 2];
    const native = trace[index];
    const ms = index * 20 + 10;
    assert.equal(native.ms, ms);
    assert.equal(sample.t, ms);
    const expected = rgbFromFrame(pinned.frames[sample.frame]);
    const actual = await readFile(join(built.work, 'frame-' + native.frame + '.rgb'));
    const exact = actual.equals(expected);
    if (!exact) differentFrames.push(ms);
    if (native.dialog === 'splash') {
        assert.equal(sample.globals.currentLevel, 1);
        assert.ok(exact, 'Level unlock splash differs at ' + ms + ' ms');
        splashFrames.push(ms);
    }
    if (index >= firstNewMapFrame - 2 && index < firstNewMapFrame) {
        assert.equal(native.dialog, undefined);
        assert.ok(exact, 'Suspended tile handler lost the displayed splash at ' + ms + ' ms');
        assert.deepEqual(positions(native), positions(sample));
        retainedSplashFrames.push(ms);
    }
    if (index >= firstNewMapFrame && index < firstNewMapFrame + 4) {
        assert.equal(sample.globals.currentLevel, 1);
        assert.equal(native.dialog, undefined);
        assert.ok(exact, 'First frames of the next map differ at ' + ms + ' ms');
        assert.deepEqual(positions(native), positions(sample));
        newMapFrames.push(ms);
    }
    if (index < firstNewMapFrame) continue;
    assert.equal(sample.globals.currentLevel, 1);
    assert.equal(sample.score, 19);
    newMapLife.push(sample.life);
    // Compare the panels themselves. Clouds beside the right-aligned
    // score can differ while both HUD values and their pixels still agree.
    const lifeWidth = sample.life * 9 + 3;
    const scoreWidth = String(sample.score).length * 6 + 2;
    if (!matchesRegion(actual, expected, 0, 0, lifeWidth, 11) ||
        !matchesRegion(actual, expected, 160 - scoreWidth, 0, scoreWidth, 11)) hudDifferences.push(ms);
    if (index < visibleEnemyStart || index > lastBeforeContact) continue;
    const bumper = native.sprites[1];
    const expectedBumper = sample.sprites[1];
    assert.deepEqual([bumper.x, bumper.y], [expectedBumper.x, expectedBumper.y]);
    const x = Math.floor(bumper.x) - (bumper.width >> 1) - native.cameraX;
    const y = Math.floor(bumper.y) - (bumper.height >> 1) - native.cameraY;
    assert.ok(x >= 0 && y >= 0 && x + bumper.width <= 160 && y + bumper.height <= 120);
    if (!matchesRegion(actual, expected, x, y, bumper.width, bumper.height)) enemyDifferences.push(ms);
    enemy.push({ms, x: bumper.x, y: bumper.y});
}
assert.equal(splashFrames.length, 18);
assert.equal(splashFrames[0], 5850);
assert.equal(splashFrames.at(-1), 6190);
assert.deepEqual(retainedSplashFrames, [6210, 6230]);
assert.deepEqual(newMapFrames, [6250, 6270, 6290, 6310]);
assert.deepEqual(newMapLife, Array.from({length: frameCount - firstNewMapFrame}, (_, index) =>
    firstNewMapFrame + index <= lastBeforeContact ? 4 : 3));
assert.deepEqual(hudDifferences, []);
assert.equal(enemy.length, 43);
assert.deepEqual(enemyDifferences, []);
const receipt = {sourceHash, frameCount, events, splashFrames, retainedSplashFrames, newMapFrames, newMapLife, enemy,
    differentFrames, hudDifferences, enemyDifferences};
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
console.log(JSON.stringify({sourceHash, frameCount, exactFrames: frameCount - differentFrames.length,
    splashFrames: splashFrames.length, retainedSplashFrames: retainedSplashFrames.length, newMapFrames: newMapFrames.length, enemyFrames: enemy.length,
    hudDifferences, enemyDifferences}));
