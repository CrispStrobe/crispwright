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
    'Usage: node verify-bored-gameplay.mjs <archived files.json> <output-directory>');
const digest = value => createHash('sha256').update(value).digest('hex');
const bytes = await readFile(archive);
const sourceHash = digest(bytes);
assert.equal(sourceHash, 'c50d24256e3362d614014f81520db2195e6787db964003eb64a772189b63d8fa',
    'Use the unchanged Things to Do When You’re Bored archive');
const original = JSON.parse(bytes);
const files = await readArcadeProbeInput('pxt.json', path => original[relative('.', path)]);
await verifyArcadeProbeCompanions('pxt.json', files);
const assets = JSON.parse(original['tilemap.g.jres']);
const goalTile = 'myTiles.tile6';
assert.equal(assets.tile6.displayName, 'myTile4');
assert.ok(!assets.level12.tileset.includes(goalTile),
    'The original Crossy Road level has no instance of the win-trigger tile');

const output = resolve(destination);
await mkdir(output);
const built = await buildArcadeProbe(files['main.ts'], join(output, 'build'), 'bored.ts', files);
const routes = [
    // The JRES key myTiles.tile9 at (7,3) has displayName myTile7, the Crossy Road trigger.
    {name: 'crossy-road', size: 260, keys: {
        3: '+right', 23: '-right', 25: '+b', 27: '-b',
        // Let the first cars return, steer into the first lane, then keep right to retry.
        120: '+right', 158: '+down', 171: '-down', 245: '-right'
    }},
    // The JRES key myTiles.tile7 at (3,9) has displayName myTile5, the Geometry Dash trigger.
    {name: 'geometry-dash', size: 180, keys: {
        3: '+left', 15: '-left', 16: '+down', 55: '+b', 62: '-down', 80: '-b'
    }}
];
const receipts = [];
for (const {name, size, keys} of routes) {
    const directory = join(output, name);
    await mkdir(directory);
    const commands = ['poll=10'];
    for (let frame = 1; frame < size; frame++) {
        commands.push(keys[frame] ? 'edge:' + keys[frame] + '@10' : 'wait=10', 'poll=10');
    }
    const trace = execFileSync(built.elfPath, ['--probe', directory, ...commands], {
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
        encoding: 'utf8', timeout: 20000, maxBuffer: 16 * 1024 * 1024
    }).trim().split('\n').map(line => JSON.parse(line)).filter(frame => frame.frame % 2 === 1);
    assert.equal(trace.length, size);

    const edges = new Map(Object.entries(keys).map(([frame, input]) => {
        const button = input.slice(1);
        return [Number(frame) * 2 - 1, {button: button.length === 1 ? button.toUpperCase() : button, down: input[0] === '+'}];
    }));
    let pinned;
    await recordOriginal(files['main.ts'], [{name, edgesAt: index => edges.has(index) ? [edges.get(index)] : []}],
        {fps: 100, seconds: size / 50, files: original}, (_name, result) => { pinned = result; });
    assert.equal(pinned.status, 'ok', JSON.stringify(pinned).slice(0, 1000));

    const frames = [];
    const births = [];
    let prior = new Set();
    for (const [index, frame] of trace.entries()) {
        const sample = pinned.samples[index * 2];
        assert.equal(frame.ms, sample.t);
        const {pix, palette} = pinned.frames[sample.frame];
        const expected = Buffer.from(pix.replace(/[0-9a-f]/g, color => palette[parseInt(color, 16)]), 'hex');
        const actual = await readFile(join(directory, 'frame-' + frame.frame + '.rgb'));
        const positions = sprites => sprites.map(({x, y}) => [x, y]);
        assert.deepEqual(positions(frame.sprites), positions(sample.sprites), name + ' poses at ' + frame.ms + ' ms');
        assert.equal(digest(actual), digest(expected), name + ' RGB at ' + frame.ms + ' ms');
        const current = new Set(frame.sprites.map(sprite => sprite.slot + ':' + sprite.generation));
        const newlyCreated = frame.sprites.filter(sprite => !prior.has(sprite.slot + ':' + sprite.generation));
        if (newlyCreated.length) births.push({ms: frame.ms, positions: positions(newlyCreated)});
        prior = current;
        frames.push({ms: frame.ms, sha256: digest(actual)});
    }
    let crossing;
    if (name === 'crossy-road') {
        assert.equal(trace[24].sprites.length, 1);
        assert.equal(trace[25].sprites.length, 21, 'The map transition creates the crosser and twenty cars');
        assert.ok(trace.slice(25).every(frame => frame.sprites.length === 21));
        // A new car at the lane entrance after traffic starts requires the wall callback to replace a car.
        const firstReturns = births.slice(2).filter(birth => birth.ms <= 2390);
        assert.deepEqual(firstReturns.map(birth => birth.ms), [1990, 2090, 2170, 2190, 2330]);
        assert.ok(firstReturns.every(birth => birth.positions.length === 1 && birth.positions[0][1] === 8));

        const player = index => trace[index].sprites[0];
        const playerIdentity = ({slot, generation}) => ({slot, generation});
        assert.deepEqual(playerIdentity(player(173)), playerIdentity(player(25)),
            'The collision relocates the existing player');
        assert.equal(pinned.samples[173 * 2].sprites[0].id, pinned.samples[25 * 2].sprites[0].id);
        assert.deepEqual([player(172).x, player(172).y], [106.3828125, 154.3828125]);
        assert.ok(trace[172].sprites.slice(1).some(car => car.x === 120 && car.y === 155));
        assert.deepEqual([player(173).x, player(173).y], [8, 136],
            'The player returns to the start after hitting the first car');
        assert.deepEqual([player(174).x, player(174).y], [10, 136],
            'The held button moves the player on the next sample');
        assert.deepEqual([player(244).x, player(244).y], [150, 136],
            'The retry clears the first lane at column seven');
        crossing = {
            collision: {ms: trace[173].ms, from: [player(172).x, player(172).y], to: [player(173).x, player(173).y]},
            retry: {ms: trace[244].ms, position: [player(244).x, player(244).y]},
            goalTileAbsent: goalTile
        };
    } else {
        const widths = trace.map(frame => frame.sprites[0]?.width);
        assert.ok(widths.includes(7) && widths.includes(6), 'The tile transition replaces the avatar with the spider');
    }
    console.log(`${name} matched ${frames.length} RGB frames`);
    receipts.push({name, keys, births, frames, crossing});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({sourceHash, receipts}, null, 2) + '\n');
