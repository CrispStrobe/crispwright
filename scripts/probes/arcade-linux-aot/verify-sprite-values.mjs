// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay('verify-sprite-values.mjs');
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const actor = `scene.setBackgroundColor(9)
let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
hero.setPosition(60, 60)
`;
const row = `let first = sprites.create(img\`2 2\`, SpriteKind.Enemy)
let second = sprites.create(img\`3 3\`, SpriteKind.Enemy)
let third = sprites.create(img\`4 4\`, SpriteKind.Enemy)
first.setPosition(20, 20)
second.setPosition(80, 60)
third.setPosition(120, 100)
`;
const room = `tiles.setCurrentTilemap(tiles.createTilemap(hex\`0a000800${'00'.repeat(80)}\`, img\`
${Array(8).fill('. . . . . . . 2 . .').join('\n')}
\`, [img\`
${Array(16).fill('. . . . . . . . . . . . . . . .').join('\n')}
\`], TileScale.Sixteen))
`;
const taps = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+a', 15: '-a', 18: '+b', 20: '-b', 23: '+a', 25: '-a'};

const cases = [
    ['nearest-result', `${actor}${row}let target: Sprite = null
let closest: Sprite = null
let best = 0
function nearest () {
    best = 999
    closest = null
    for (let value of sprites.allOfKind(SpriteKind.Enemy)) {
        if (Math.abs(value.x - hero.x) < best) {
            best = Math.abs(value.x - hero.x)
            closest = value
        }
    }
    return closest
}
target = nearest()
target.y += 5
${pressed('A', `    target = nearest()
    if (target != null) {
        target.x += 30
        hero.x += 40
    } else {
        hero.y += 9
    }`)}${pressed('B', `    target = nearest()
    if (target) { target.destroy() }
    target = nearest()`)}`],
    ['list-item', `${actor}${row}let list = [first, second, third]
let next: Sprite = null
let step = 0
next = list[1]
next.vx = 10
${pressed('A', `    next = list[step % list.length]
    if (next) { next.y += 12 } else { hero.y += 12 }
    step += 2`)}${pressed('B', `    next = list[randint(0, list.length - 1)]
    next.x -= 7
    list[0] = next
    next = list.shift()
    next.setImage(img\`5 5 5 5\`)`)}`],
    ['removed-item', `${actor}${row}let list = [first, second, third, hero]
let next: Sprite = null
${pressed('A', `    next = list.removeAt(1)
    if (next === undefined) { hero.y -= 13 } else { next.y += 14 }
    hero.x += 6 * list.length`)}${pressed('B', `    next = list.removeAt(7)
    if (next) { next.x += 30 } else { hero.y += 11 }
    if (list.length > 1) { list.removeAt(0) }
    list[0].x -= 9`)}`],
    ['created-list', `let made = 0
sprites.onCreated(SpriteKind.Food, function (sprite) {
    made += 1
    sprite.setPosition(made * 20, made * 9)
})
${actor}const art = img\`6 6 6\`
let extras = [sprites.create(art, SpriteKind.Food), sprites.create(img\`7 7\`, SpriteKind.Food), hero]
let plain: Sprite[] = []
plain = [sprites.create(img\`2 2 2 2 2\`)]
extras[1].vx = 15
${pressed('A', `    plain = [sprites.create(img\`3 3\`, SpriteKind.Food), sprites.create(art, SpriteKind.Food)]
    for (let value of plain) { value.vy = 10 }`)}${pressed('B', `    for (let value of extras) { value.x += 5 }
    const local = [sprites.create(img\`4\`, SpriteKind.Food), extras[0]]
    local[0].y = 100
    extras = local`)}`],
    ['random-kinds', `${actor}let kinds = 0
sprites.onCreated(SpriteKind.Food, function (sprite) {
    sprite.setPosition(randint(10, 150), randint(10, 110))
})
${pressed('A', `    const group = [sprites.create(img\`3 3\`, SpriteKind.Food), sprites.create(img\`5 5\`, randint(0, 1) == 0 ? SpriteKind.Food : SpriteKind.Enemy), sprites.create(img\`7 7\`, SpriteKind.Food)]
    group[1].x += randint(1, 20)`)}`],
    ['created-values', `${actor}let trail: Sprite[] = []
function make (x: number): Sprite {
    if (x > 100) { return hero }
    return sprites.create(img\`5 5\`, SpriteKind.Food)
}
function place (item: Sprite, x: number) {
    item.setPosition(x, 30)
}
let made: Sprite = null
${pressed('A', `    trail.push(sprites.create(img\`3 3 3\`, SpriteKind.Food))
    trail[trail.length - 1].x = 10 * trail.length
    place(sprites.create(img\`4 4 4\`, SpriteKind.Food), 15 * trail.length)`)}${pressed('B', `    made = make(trail.length * 60)
    made.y += 20
    make(3)`)}`],
    ['destroyed-respawn', `let hero: Sprite = null
scene.setBackgroundColor(9)
let lives = 0
function spawnPlayer () {
    lives += 1
    hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
    hero.setPosition(20 * lives, 60)
    hero.vx = 20
    return hero
}
sprites.onDestroyed(SpriteKind.Player, function (sprite) {
    spawnPlayer()
})
spawnPlayer()
${pressed('A', '    hero.destroy()')}${pressed('B', '    hero.y += 15')}`],
    ['wall-result', `${actor}${row}let picked: Sprite = null
let group = [first, second, third]
let hits = 0
function pick (index: number) {
    hits += 1
    return group[index % 3]
}
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    picked = pick(hits)
    picked.vy = 6 * hits
    picked = group[0]
    picked.setImage(hits % 2 == 1 ? img\`6 6 6\` : img\`5 5\`)
    pick(1)
})
${room}hero.vx = 60
hero.setBounceOnWall(true)
${pressed('A', '    hero.vx = 80')}`],
    ['overlap-result', `${actor}${row}let picked: Sprite = null
let group = [first, second, third]
function another (item: Sprite) {
    for (let value of group) { if (value != item) { return value } }
    return null
}
hero.vx = 40
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    picked = another(otherSprite)
    if (picked) { picked.y += 4 } else { hero.y -= 3 }
    otherSprite.x += 30
    group = [otherSprite, sprites.create(img\`1 1\`, SpriteKind.Food)]
})
`]
];
const only = process.env.BW_ARCADE_SPRITE_VALUE_CASE;
const proofs = [], failures = [];
for (const [name, source] of cases) {
    if (only && !name.startsWith(only)) continue;
    try {
        proofs.push(await replay(name, source, 36, taps));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);

const wall = body => `${actor}let other: Sprite = null
function make () {
    return sprites.create(img\`5 5\`, SpriteKind.Food)
}
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    ${body}
})
`;
const diagnostics = [];
for (const [name, source, message] of [
    ['wall-created-result', wall('other = make()'), /creates no sprite in a synchronous collision callback/],
    ['wall-discarded-result', wall('make()'), /sprite creation is outside the callback subset/],
    ['listed-projectile', `${actor}let shots = [sprites.createProjectileFromSprite(img\`2\`, hero, 5, 5)]\n`,
        /Assign this Arcade sprite to a variable/]
]) {
    await assert.rejects(buildArcadeProbe(source, join(output, name), 'main.ts', undefined, host), message, name);
    diagnostics.push({name, diagnostic: String(message)});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs, diagnostics}, null, 2) + '\n');
console.log(`${proofs.length} Sprite value replays matched pinned PXT.`);
