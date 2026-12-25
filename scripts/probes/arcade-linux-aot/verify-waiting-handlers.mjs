// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-waiting-handlers.mjs', {observeDialogPolls: true, viewport: [320, 240]});
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const actor = `let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
hero.setPosition(30, 30)
`;
const taps = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+a', 15: '-a', 18: '+b', 20: '-b', 23: '+a', 25: '-a'};
const project = (name, source, extra) => ({'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', ...extra}
})});
const browser = (name, source, events) => [name, source, events, project(name, source, {'browser-events': '*'})];
const status = (name, source, events) =>
    [name, source, events, project(name, source, {'pxt-status-bar': 'github:jwunderl/pxt-status-bar#v0.4.2'})];
const keys = {3: 'browser-key-down=81', 4: 'browser-key-up=81', 5: 'browser-key-down=81', 6: 'browser-key-up=81',
    7: 'browser-key-down=69', 9: 'browser-key-up=69', 20: 'browser-key-down=81', 24: 'browser-key-up=81'};
const move = (x, y) => [2 * x, 2 * y].join(',');

const room = `tiles.setCurrentTilemap(tiles.createTilemap(hex\`0a0008000000000000000000000000000000000000000000000001020000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000\`, img\`
. . . . . . . . . .
. . . . . . . . . .
. . . 2 . . . . . .
. . . . . . . . . .
. . . . . . . . . .
. . . . . . . . . .
. . . . . . . . . .
. . . . . . . . . .
\`, [img\`.\`, sprites.castle.tilePath5, sprites.builtin.brick], TileScale.Sixteen))
`;
const cases = [
    ['update', `${actor}hero.vx = 40
game.onUpdate(function () {
    hero.y += 1
    pause(100)
    hero.y += 2
})
`],
    ['short-update', `${actor}hero.vx = 40
game.onUpdate(function () {
    hero.y += 1
    pause(1)
    hero.y += 1
})
`],
    ['interval', `${actor}hero.vx = 40
game.onUpdateInterval(200, function () {
    hero.y += 3
    pause(150)
    hero.y += 2
})
game.onUpdate(function () {
    hero.x += 1
})
`],
    ['long-interval', `${actor}hero.vx = 20
game.onUpdateInterval(100, function () {
    hero.y += 1
    pause(250)
})
`],
    ['procedure', `${actor}hero.vx = 40
let count = 0
function step (by: number) {
    for (let i = 0; i < 2; i++) {
        hero.y += by
        pause(60)
    }
    count += 1
}
game.onUpdate(function () {
    if (count < 4) { step(count + 1) }
})
`],
    ['input', `${actor}controller.moveSprite(hero, 60, 60)
game.onUpdateInterval(300, function () {
    pause(100)
    hero.x += 1
})
${pressed('A', `    hero.y += 10
    pause(50)
    hero.y += 10`)}forever(function () {
    hero.x += 2
    pause(73)
})
`],
    ['forever-tick', `${actor}let second = sprites.create(img\`5 5\`, SpriteKind.Food)
second.setPosition(20, 80)
game.onUpdate(function () {
    pause(3)
    second.x += 1
})
forever(function () {
    pause(100)
    hero.x += 3
})
`, {}],
    ['forever-frame', `${actor}let second = sprites.create(img\`5 5\`, SpriteKind.Food)
second.setPosition(20, 80)
game.onUpdate(function () {
    pause(3)
    second.x += 1
})
forever(function () {
    hero.x += 1
    pause(20)
    hero.y += 1
})
`, {}],
    ['forever-split', `${actor}let second = sprites.create(img\`5 5\`, SpriteKind.Food)
second.setPosition(20, 80)
game.onUpdate(function () {
    pause(3)
    second.x += 1
})
forever(function () {
    pause(33)
    hero.x += 2
    pause(27)
    hero.y += 1
})
`, {}],
    ['forever-phase', `${actor}pause(33)
let second = sprites.create(img\`5 5\`, SpriteKind.Food)
second.setPosition(20, 80)
game.onUpdate(function () {
    pause(3)
    second.x += 1
})
forever(function () {
    hero.x += 1
    pause(40)
    hero.y += 1
})
`, {}],
    ['forever-ties', `${actor}let second = sprites.create(img\`5 5\`, SpriteKind.Food)
second.setPosition(20, 80)
game.onUpdate(function () {
    pause(3)
    second.x += 1
})
forever(function () {
    pause(40)
    hero.x += 1
    pause(20)
    hero.y += 1
})
forever(function () {
    pause(33)
    second.y -= 1
    pause(7)
})
`, {}],
    ['two-updates', `${actor}hero.vx = 30
game.onUpdate(function () {
    let start = hero.x
    pause(40)
    hero.y += hero.x - start + 1
})
game.onUpdate(function () {
    pause(30)
    hero.x += 1
})
`],
    browser('keyboard', `${actor}browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () {
    let start = hero.x
    hero.y += 5
    pause(130)
    hero.y += hero.x - start + 1
})
browserEvents.Q.onEvent(browserEvents.KeyEvent.Released, function () { hero.x += 7 })
browserEvents.E.onEvent(browserEvents.KeyEvent.Pressed, function () { hero.x += 3 })
`, keys),
    browser('listeners', `${actor}function later() {
    hero.y += 3
    pause(60)
    hero.x += 20
}
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, function () { hero.y += 10 })
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, later)
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, function () { hero.x += 1 })
browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () {
    hero.x += 5
    pause(90)
    hero.x += 5
})
browserEvents.E.onEvent(browserEvents.KeyEvent.Released, function () {
    browserEvents.Q.removeEventListener(browserEvents.KeyEvent.Pressed, later)
})
browserEvents.Any.onEvent(browserEvents.KeyEvent.Released, function () {
    pause(30)
    hero.y += 1
})
`, keys),
    browser('key-dialog', `${actor}browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () {
    hero.x += 5
    game.splash("Waiting")
    hero.y += 20
})
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, function () { hero.x += 30 })
`, {3: 'browser-key-down=81', 5: 'browser-key-up=81', 24: '+a', 26: '-a'}),
    browser('key-tone', `${actor}browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () {
    hero.x += 5
    music.playTone(262, 150)
    hero.y += 20
})
`, keys),
    browser('pointer', `${actor}browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, (x, y) => {
    x += 2
    pause(110)
    hero.setPosition(x, y)
})
browserEvents.onMouseMove((x, y) => {
    pause(50)
    hero.x += x / 10
})
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Released, () => {
    hero.y += 4
    pause(43)
    hero.y += 4
})
`, {3: 'pointer-move=' + move(24, 32), 5: 'pointer-down=1,' + move(32, 36), 7: 'pointer-up=1,' + move(36, 40),
        8: 'pointer-down=1,' + move(60, 60), 9: 'pointer-up=1,' + move(70, 64), 20: 'pointer-move=' + move(90, 20)}),
    status('status-dialog', `${actor}const bar = statusbars.create(20, 4, StatusBarKind.Health)
bar.attachToSprite(hero)
statusbars.onZero(StatusBarKind.Health, status => {
    hero.x += 10
    game.splash("Empty")
    hero.y += 20
})
${pressed('A', `    pause(14)
    bar.value -= 100
    hero.x += 15`)}`, {3: '+a', 5: '-a', 20: '+a', 22: '-a'}),
    status('status-tone', `${actor}const bar = statusbars.create(20, 4, StatusBarKind.Health)
bar.attachToSprite(hero)
statusbars.onZero(StatusBarKind.Health, status => {
    hero.x += 10
    music.playTone(262, 150)
    hero.y += 20
})
${pressed('A', `    pause(7)
    bar.value -= 100
    hero.x += 15`)}`, {3: '+a', 5: '-a'}),
    ['short-callbacks', `${actor}hero.vx = 60
let other = sprites.create(img\`7 7 7\`, SpriteKind.Enemy)
other.setPosition(38, 30)
let third = sprites.create(img\`9 9 9\`, SpriteKind.Food)
third.setPosition(46, 30)
let hits = 0
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function () {
    hits += 1
    other.y = 60 + hits
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite) {
    third.y = 90
    pause(60)
    sprite.y += 10
})
`],
    ['short-tile-callbacks', `${room}const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
const marker = sprites.create(img\`5 5 5\`, SpriteKind.Food)
marker.setPosition(100, 20)
hero.setPosition(24, 40)
hero.vx = 60
let walls = 0
scene.onOverlapTile(SpriteKind.Player, sprites.castle.tilePath5, function (sprite) {
    marker.x = sprite.x + 60
})
scene.onHitWall(SpriteKind.Player, function () {
    walls += 1
})
game.onUpdate(function () {
    marker.y = 20 + walls
})
`, {}],
    ['bare-tile-callbacks', `${room}const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
const marker = sprites.create(img\`5 5 5\`, SpriteKind.Food)
marker.setPosition(100, 20)
hero.setPosition(24, 40)
hero.vx = 60
let walls = 0
scene.onOverlapTile(SpriteKind.Player, sprites.castle.tilePath5, function () {
    marker.x += 1
})
scene.onHitWall(SpriteKind.Player, function (sprite) {
    walls += sprite.x
})
game.onUpdate(function () {
    marker.y = 20 + walls
})
`, {}],
    ['frame-tiles', `${room}const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
const marker = sprites.create(img\`5 5 5\`, SpriteKind.Food)
marker.setPosition(100, 20)
hero.setPosition(24, 40)
scene.onOverlapTile(SpriteKind.Player, sprites.castle.tilePath5, function (sprite, location) {
    marker.x += 1
    pause(33)
    marker.y += 1
})
game.onUpdate(function () {
    const distance = 1
    hero.x += distance
    pause(13)
    marker.y += distance
})
`, {}]
];
const only = process.env.BW_ARCADE_WAITING_HANDLER_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps, files] of cases) {
    if (only && !name.startsWith(only)) continue;
    try {
        proofs.push(await replay(name, source, 36, events, null, files));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} waiting handler replays matched pinned PXT.`);
