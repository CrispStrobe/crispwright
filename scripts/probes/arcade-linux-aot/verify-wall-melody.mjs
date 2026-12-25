// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const existingWall = await readFile(new URL('./wall-game.ts', import.meta.url), 'utf8');
const terrain = existingWall.slice(0, existingWall.indexOf('let hero'));
const scene = `
let phase = 0
let ticks = 0
let independent = 0
let ended = false
let target = sprites.create(img\`7\`, SpriteKind.Projectile)
target.setPosition(20, 28)
target.vx = 100
target.setFlag(SpriteFlag.BounceOnWall, true)
info.setLife(1)
info.onLifeZero(function () { ended = true })
scene.onHitWall(SpriteKind.Projectile, function (projectile, location) {
    phase = 1
    sprites.destroy(projectile, effects.fire, 100)
    info.changeLifeBy(-1)
    music.play(music.melodyPlayable(music.jumpDown), music.PlaybackMode.UntilDone)
    phase = 2
})
game.onUpdate(function () { ticks += 1 })
control.runInParallel(function () {
    pause(200)
    independent = 1
})
`;

const mapless = 'scene.setBackgroundColor(8)\n' + scene;
const detectMap = /Use blocking Arcade music in startup, controller or background scripts/;
assert.throws(() => lowerArcadeProbe(terrain + scene), detectMap);
assert.throws(() => lowerArcadeProbe(mapless + '\nfunction terrainLater() {\n' + terrain + '\n}\nterrainLater()\n'), detectMap);
assert.match(lowerArcadeProbe(mapless + '\nfunction terrainLater() {\n' + terrain + '\n}\n'), /arcade_start/);
assert.doesNotMatch(lowerArcadeProbe(mapless), /game_register_wall_hit/);
const screenEdge = await replay('mapless-wall-callback', mapless, 83, {}, [0, 3, 5, 10, 15, 25, 45, 59, 67, 74, 81]);

// A real tile collision waits inside the scene frame. Pinned PXT keeps
// independent fibers alive and defers the HUD life-zero action.
let original;
await recordOriginal(terrain + scene, [{name: 'mapped-wall-melody', edgesAt: () => []}],
    {seconds: 1, fps: 100, globalsOf: ['phase', 'ticks', 'independent', 'ended'], captureMusic: true},
    (_name, recording) => { original = recording; });
assert.equal(original.status, 'ok', original.error);
const samples = [110, 160, 210, 710, 760].map(time => original.samples.find(({t}) => t === time));
assert.deepEqual(samples.map(({globals}) => globals.phase), [0, 1, 1, 1, 2]);
assert.deepEqual(samples.map(({globals}) => globals.independent), [0, 0, 1, 1, 1]);
assert.deepEqual(samples.map(({globals}) => globals.ended), [false, false, false, false, true]);
assert.equal(samples[0].globals.ticks, samples[3].globals.ticks);
assert.ok(samples[4].globals.ticks > samples[3].globals.ticks);
assert.equal(samples[4].sprites.length, 0);
assert.ok(original.musicTrace.length > 0);
const wallWait = samples.map(({t, globals, sprites}) => ({t, globals, sprites}));
await writeFile(join(output, 'receipt.json'), JSON.stringify({screenEdge, wallWait,
    musicTrace: original.musicTrace}, null, 2) + '\n');
