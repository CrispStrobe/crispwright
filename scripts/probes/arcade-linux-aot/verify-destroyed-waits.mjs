// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {hostDirectory} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-destroyed-waits.mjs');
const gallery = await readFile(join(hostDirectory, 'project-tilemaps', 'tilemap.g.jres'), 'utf8');
const mapProject = source => ({
    'pxt.json': JSON.stringify({name: 'destroyed-waits', dependencies: {device: '*'}, files: ['tilemap.g.jres', 'main.ts']}),
    'tilemap.g.jres': gallery, 'main.ts': source
});
const taps = {3: '+a', 5: '-a', 7: '+b', 9: '-b', 28: '+a', 30: '-a'};
const frames = Array.from({length: 45}, (_, index) => index);
// The marker shows each resumed script. The runner shows whether frames keep moving during a wait.
const marker = `const marker = sprites.create(img\`5 5 5\`, SpriteKind.Food)
marker.setPosition(20, 60)
const runner = sprites.create(img\`4 4 4\`, SpriteKind.Food)
runner.setPosition(10, 100)
runner.vx = 50
let step = 0
game.onUpdate(function () { marker.x = 20 + step * 3 })
`;
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const handlers = `sprites.onDestroyed(SpriteKind.Enemy, function (sprite) { step += 1\npause(78)\nstep += sprite.y / 10 })
sprites.onDestroyed(SpriteKind.Enemy, function (sprite) { step += 5 })
`;
const foe = (name, x, y, kind = 'Enemy') => `const ${name} = sprites.create(img\`3 3 3\n3 3 3\n3 3 3\`, SpriteKind.${kind})\n${name}.setPosition(${x}, ${y})\n`;

const cases = [
    ['destroy-in-script', `${marker}${handlers}${pressed('A', `${foe('foe', 30, 20)}step += 2\nfoe.destroy()\nstep += 7`)}${
        pressed('B', 'step += 1')}`],
    ['destroy-at-startup', `${marker}${handlers}${foe('first', 30, 20)}${foe('second', 60, 20)}sprites.destroy(first)
step += 2\npause(56)\nsecond.destroy()\nstep += 3\n`],
    ['destroy-in-procedure', `${marker}${handlers}function clear (target: Sprite) { target.destroy()\nstep += 2 }
${pressed('A', `${foe('foe', 30, 20)}clear(foe)\nstep += 7`)}`],
    ['own-handler', `${marker}${handlers}${pressed('A', `${foe('foe', 30, 20)}foe.onDestroyed(() => { step += 2\npause(118)\nstep += 4 })
foe.destroy()\nstep += 7`)}`],
    ['lifespan', `${marker}${handlers}${foe('foe', 30, 20)}foe.lifespan = 170\n${pressed('B', 'step += 1')}`],
    ['two-lifespans', `${marker}${handlers}${foe('first', 30, 20)}${foe('second', 60, 30)}first.lifespan = 170\nsecond.lifespan = 230\n`],
    ['same-lifespans', `${marker}${handlers}${foe('first', 30, 20)}${foe('second', 60, 30)}first.lifespan = 170\nsecond.lifespan = 170\n`],
    ['off-screen', `${marker}${handlers}${foe('foe', 150, 20)}foe.vx = 90\nfoe.setFlag(SpriteFlag.AutoDestroy, true)\n`],
    ['update', `${marker}${handlers}${foe('foe', 30, 20)}let ticks = 0
game.onUpdate(function () { ticks += 1\nif (ticks == 8) { step += 1\nfoe.destroy()\nstep += 2 } })
game.onUpdate(function () { if (ticks == 8) { step += 3 } })\n`],
    ['overlap', `${marker}${handlers}${foe('hero', 20, 30, 'Player')}hero.vx = 60\n${foe('foe', 40, 30)}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()\n    sprite.vx = -40\n    step += 2 })\n`],
    ['whole-kind', `${marker}${handlers}${foe('first', 30, 20)}${foe('second', 60, 30)}${foe('third', 90, 40)}
${pressed('A', 'sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)\nstep += 2')}${pressed('B', 'third.destroy()\nstep += 1')}`, taps, frames.filter(frame => frame !== 6)],
    ['nested', `${marker}${handlers}sprites.onDestroyed(SpriteKind.Projectile, function (sprite) { step += 1
${foe('smoke', 90, 40)}smoke.x = sprite.x\npause(56)\nsmoke.destroy()\nstep += 2 })
${pressed('A', `${foe('shot', 60, 20, 'Projectile')}shot.destroy()\nstep += 4`)}`, taps, frames.filter(frame => ![5, 30].includes(frame))],
    ['music', `${marker}sprites.onDestroyed(SpriteKind.Enemy, function () {
    music.play(music.tonePlayable(262, 135), music.PlaybackMode.UntilDone)\n    step += 3 })
${foe('timed', 30, 20)}timed.lifespan = 170\n${pressed('A', `${foe('foe', 60, 20)}foe.destroy()\nstep += 7`)}`,
    {23: '+a', 25: '-a'}],
    ['splash', `${marker}sprites.onDestroyed(SpriteKind.Enemy, function () { step += 1\ngame.splash('Gone')\nstep += 3 })
${foe('timed', 30, 20)}timed.lifespan = 90\n`, {30: '+a', 32: '-a'}, [0, 2, 8, 12, 16, 20, 36, 40, 44]],
    ['numeric-statement', `tiles.setCurrentTilemap(assets.tilemap\`levelB\`)
${marker}scene.onOverlapTile(SpriteKind.Player, sprites.castle.tileGrass1, function (sprite, location) { step += 1\npause(78) })
${foe('hero', 40, 30, 'Player')}function enter (amount: number) { tiles.placeOnTile(hero, tiles.getTileLocation(1, 0))
info.setScore(amount)\nreturn amount }
${pressed('A', 'enter(20)\nstep += 2')}`,
    // Each contact's pause ends between the native frame and its PXT sample.
    taps, frames.filter(frame => ![7, 38, 42].includes(frame))],
    ['tile-pause', `tiles.setCurrentTilemap(assets.tilemap\`levelB\`)
${marker}scene.onOverlapTile(SpriteKind.Player, sprites.castle.tileGrass1, function (sprite, location) {
    step += 1\n    pause(78)\n    sprite.y = 50\n    step += 2 })
${foe('hero', 36, 30, 'Player')}hero.vx = 100\n`, taps, frames.filter(frame => ![9, 10].includes(frame))],
    ['plain-same-lifespans', `${marker}sprites.onDestroyed(SpriteKind.Enemy, function (sprite) { step += sprite.y / 10 })
${foe('first', 30, 20)}${foe('second', 60, 30)}${foe('third', 90, 40)}first.lifespan = 170\nsecond.lifespan = 170\nthird.lifespan = 170\n`],
    ['sorted-lifespans', `${marker}sprites.onDestroyed(SpriteKind.Enemy, function (sprite) { step += sprite.y / 10 })
${foe('first', 30, 20)}${foe('second', 60, 30)}${foe('third', 90, 40)}${foe('fourth', 120, 50)}
second.z = 5\nfirst.lifespan = 170\nsecond.lifespan = 170\nthird.lifespan = 170\nfourth.lifespan = 170\n`],
    ['mixed-removals', `${marker}sprites.onDestroyed(SpriteKind.Enemy, function (sprite) { step += sprite.y / 10 })
${foe('first', 150, 20)}${foe('second', 60, 30)}${foe('third', 90, 40)}first.vx = 200\nfirst.setFlag(SpriteFlag.AutoDestroy, true)
second.lifespan = 90\nthird.lifespan = 90\n`],
    ['background-in-overlap', `${marker}${foe('hero', 20, 30, 'Player')}hero.vx = 60\n${foe('foe', 40, 30)}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()\n    control.runInBackground(() => { pause(118)\nstep += 6 })\n    step += 2 })\n`],
    ['destroyed-reads', `let brick = sprites.create(img\`2 2 2 2\`, SpriteKind.Food)
let fast = sprites.create(img\`4 4\`, SpriteKind.Enemy)
let across = 0
let down = 0
fast.setPosition(20, 80)
fast.ay = 100000000
fast.fx = 100000000
brick.setPosition(40, 40)
brick.destroy()
let copy = sprites.create(brick.image, brick.kind())
copy.setPosition(brick.x + 5 + brick.width, brick.y)
let spark = sprites.create(img\`7 7 7\`, SpriteKind.Projectile)
spark.setPosition(60, 60)
spark.lifespan = 56
let kept = spark
spark = sprites.create(img\`8\`, SpriteKind.Projectile)
spark.setPosition(100, 100)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    pause(98)
    brick.x += 9
    across = kept.width + brick.x - 40 + kept.image.width
    down = kept.y + 3
    fast.vx = 40
})
game.onUpdate(function () {
    if (across > 0) {
        copy.x += across
        copy.y = down
        across = 0
    }
})\n`]
];

const only = process.env.BW_ARCADE_DESTROYED_WAIT_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps, sampled = null] of cases) {
    if (only && !only.split(',').includes(name)) continue;
    try {
        const {trace: _trace, ...proof} = await replay(name, source, 45, events, sampled,
            ...(source.includes('tilemap`') ? [mapProject(source)] : []));
        proofs.push(proof);
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} waiting destroyed handler replays matched pinned PXT.`);
