// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-project-gaps.mjs');
const taps = {3: '+a', 5: '-a', 12: '+b', 14: '-b', 22: '+a', 24: '-a'};
const hero = `let hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
hero.setPosition(10, 20)
`;
const drift = 'game.onUpdate(function () { hero.x += 1 })\n';
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const maps = `const tiny = tiles.createTilemap(hex\`0400040001020102020102010102010202010201\`, img\`
. . . .
. . . .
. . . .
. . . .
\`, [img\`3\`, sprites.castle.tileGrass1, sprites.castle.tileGrass3], TileScale.Sixteen)
tiles.setCurrentTilemap(tiny)
`;
// Show the text of a sprite whose number depends on what the scene made before it.
const numbered = before => `${hero}${before}
let last = sprites.create(img\`5 5\`, SpriteKind.Food)
last.setPosition(40, 40)
${pressed('A', '    last.sayText("" + last)')}${drift}`;

const cases = [
    ['shadowed-sprite', `${hero}let count = 2
let ghost = sprites.create(img\`4 4\`, SpriteKind.Enemy)
ghost.setPosition(80, 50)
${pressed('A', `    let hero = sprites.create(img\`7 7 7\`, SpriteKind.Food)
    let count = 9
    count += 1
    hero.setPosition(count * 5, 80)
    if (count > 5) {
        let count = 3
        ghost.x += count
    }`)}${pressed('B', `    for (let count = 0; count < 4; count++) hero.y += count
    let ghost = 7
    hero.x += ghost + count`)}${drift}`],
    ['shadowed-values', `${hero}let step = 3
let steps = [1, 2]
function move(step: number) {
    const half = step - 1
    if (half > 0) {
        const step = half * 2
        hero.x += step
    }
    hero.y += step
}
${pressed('A', '    move(step)')}${pressed('B', `    let steps = [5, 6, 7]
    for (let step of steps) hero.x += step
    let step = "abc"
    hero.y += step.length`)}${drift}`],
    ['shadowed-capture', `${hero}let color = 4
let y = 20
function later() {
    let color = 5
    if (color > 0) {
        const color = 7
        control.runInParallel(function () {
            pause(40)
            y += color
        })
    }
    hero.x += color
}
${pressed('A', '    later()\n    hero.x += color')}game.onUpdate(function () { hero.y = y })
`],
    ['place-before-create', `${maps}let late: Sprite = null
tiles.placeOnTile(late, tiles.getTileLocation(1, 1))
tiles.placeOnRandomTile(late, sprites.castle.tileGrass1)
late = sprites.create(img\`2 2 2\`, SpriteKind.Player)
tiles.placeOnTile(late, tiles.getTileLocation(2, 1))
game.onUpdate(function () { late.x += 1 })
`],
    ['sprite-alias', `${hero}let copy = hero
let other = sprites.create(img\`8 8\`, SpriteKind.Food)
other.setPosition(40, 90)
let moving = other
${pressed('A', '    copy.y += 8\n    moving = copy')}${pressed('B', '    moving.x += 15\n    copy = other\n    copy.y -= 20')}${drift}`],
    ['show-physics', `${hero}hero.setFlag(SpriteFlag.ShowPhysics, true)
hero.vx = 12.5
let other = sprites.create(img\`8 8\`, SpriteKind.Food)
other.setPosition(100, 70)
other.setFlag(SpriteFlag.ShowPhysics, true)
other.vy = -30
other.ay = 40
let edge = sprites.create(img\`6 6 6\`, SpriteKind.Food)
edge.setFlag(SpriteFlag.ShowPhysics, true)
edge.setPosition(-1, 100)
edge.ax = -9
${pressed('A', '    other.setFlag(SpriteFlag.ShowPhysics, false)')}${pressed('B', '    other.setFlag(SpriteFlag.ShowPhysics, true)\n    other.ax = 20')}`],
    ['show-physics-camera', `${maps}${hero}hero.setFlag(SpriteFlag.ShowPhysics, true)
hero.vx = 40
scene.centerCameraAt(100, 90)
game.onUpdate(function () { scene.centerCameraAt(hero.x + 30, 60) })
`],
    ['repeat-default', `${hero}controller.setRepeatDefault(100, 60)
controller.A.onEvent(ControllerButtonEvent.Repeated, function () { hero.y += 3 })
${drift}`, {3: '+a', 21: '-a', 24: '+a'}],
    ['repeat-default-later', `${hero}controller.A.onEvent(ControllerButtonEvent.Repeated, function () { hero.y += 3 })
${pressed('A', '    controller.setRepeatDefault(50, 25)')}${drift}`, {3: '+a', 21: '-a', 24: '+a'}],
    ['sprite-text', numbered('')],
    ['sprite-text-hud', numbered('info.setScore(3)\ninfo.setLife(2)')],
    ['sprite-text-map', numbered(maps)],
    ['sprite-text-paint', numbered('game.onPaint(function () { screen.fillRect(1, 1, 2, 2, 3) })\ngame.onShade(function () { screen.fillRect(4, 1, 2, 2, 3) })')],
    ['sprite-text-destroyed', numbered('let gone = sprites.create(img`4`, SpriteKind.Food)\ngone.destroy()')],
    ['sprite-text-effect', numbered('hero.startEffect(effects.trail)\neffects.clearParticles(hero)')],
    ['sprite-text-dialog', `${hero}let label = sprites.create(img\`5 5\`, SpriteKind.Food)
label.setPosition(80, 60)
${pressed('A', '    game.splash("one")')}${pressed('B', '    label.sayText("" + label)')}`,
        {3: '+a', 5: '-a', 12: '+a', 14: '-a', 22: '+b', 24: '-b'}, [0, 1, 2, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]],
    ['sprite-text-moving', `${hero}let label = sprites.create(img\`5 5\`, SpriteKind.Food)
label.setPosition(80, 60)
hero.vx = -7.5
${pressed('A', '    label.sayText("at " + hero)')}${pressed('B', '    label.sayText(`${hero}`)')}`],
    ['sprite-text-null', `${hero}let nobody: Sprite = null
hero.setPosition(80, 60)
hero.sayText("is " + nobody)
${drift}`],
    ['location-text', `${maps}${hero}hero.setPosition(80, 60)
${pressed('A', '    hero.sayText("" + tiles.getTileLocation(1, 1))')}${drift}`],
    ['sprite-data', `${hero}hero.data["armed"] = false
${pressed('A', `    if (!hero.data["armed"]) {
        hero.data["armed"] = true
        hero.y += 10
    } else {
        hero.data["armed"] = 0
        hero.y -= 3
    }
    if (hero.data["missing"]) hero.y = 0
    if (hero.data) hero.x += 5`)}${pressed('B', `    hero.data["armed"] = ""
    if (hero.data["armed"]) hero.y += 40
    hero.data["armed"] = "yes"
    if (hero.data["armed"] && hero.x > 5) hero.y += 7`)}${drift}`],
    ['doubled', `${hero}const small = img\`
    2 3 .
    . 4 5
\`
let wide = sprites.create(small.doubledX(), SpriteKind.Food)
wide.setPosition(40, 40)
let tall = sprites.create(small.doubledY(), SpriteKind.Food)
tall.setPosition(60, 40)
let both = sprites.create(small.doubled(), SpriteKind.Food)
both.setPosition(80, 40)
${pressed('A', `    both.setImage(both.image.doubled())
    small.setPixel(0, 0, 9)`)}${pressed('B', '    let copy = small.doubled()\n    copy.setPixel(1, 1, 7)\n    tall.setImage(copy)')}${drift}`],
    ['game-over-handler', `${hero}game.onGameOver(function (win: boolean) {
    if (win) hero.y += 9
    else hero.y += 30
})
${pressed('A', '    game.over(true, effects.confetti)\n    hero.x += 20')}${pressed('B', '    game.over()\n    hero.x -= 10')}${drift}`],
    ['game-over-lives', `${hero}info.setLife(2)
let y = 20
game.onGameOver(function (win) {
    if (!win) y += 9
    pause(60)
    y += 20
})
${pressed('A', '    info.changeLifeBy(-1)')}${pressed('B', '    info.changeLifeBy(-1)')}game.onUpdate(function () { hero.y = y })
`],
    ['game-over-countdown', `${hero}info.startCountdown(0.25)
game.onGameOver(() => {
    hero.y += 9
})
${pressed('B', '    game.gameOver(true)\n    hero.y += 1')}${drift}`]
];

const only = process.env.BW_ARCADE_GAP_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps, frames = null] of cases) {
    if (only && !name.startsWith(only)) continue;
    try {
        proofs.push(await replay(name, source, 36, events, frames));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 1200)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} project gap cases matched pinned PXT.`);
