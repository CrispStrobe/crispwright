// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-recursive-procedures.mjs');
const taps = {3: '+a', 5: '-a', 12: '+b', 14: '-b', 22: '+a', 24: '-a'};
const hero = `const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
hero.setPosition(10, 20)
`;
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
// A script can resume between frames, so it changes these variables and the next frame shows them.
const shown = `${hero}let x = 10
let y = 20
game.onUpdate(function () {
    x += 1
    hero.setPosition(x, y)
})
`;
const drift = 'game.onUpdate(function () { hero.x += 1 })\n';

const cases = [
    ['two-calls-per-expression', `${hero}function fib(n: number): number {
    if (n < 2) return n
    return fib(n - 1) + fib(n - 2)
}
let n = 0
game.onUpdate(function () {
    n = (n + 1) % 11
    hero.x = 10 + fib(n)
})`],
    ['nested-arguments', `${hero}function pick(depth: number, left: number, right: number): number {
    if (depth == 0) return left * 3 - right
    return pick(depth - 1, pick(0, right, left), pick(0, left, depth))
}
let n = 0
game.onUpdate(function () {
    n += 1
    hero.x = 80 + pick(n % 4, n % 5, 3) % 60
})`],
    ['text-result', `${hero}function bits(n: number): string {
    if (n < 2) return "" + n
    return bits(Math.idiv(n, 2)) + (n % 2)
}
let n = 0
game.onUpdate(function () {
    n += 1
    hero.x = 10 + bits(n).length * 10
    if (bits(n).charAt(1) == "1") hero.y += 1
})`],
    ['mutual', `${hero}function right(n: number) {
    if (n <= 0) return
    hero.x += 2
    down(n - 1)
}
function down(n: number) {
    if (n <= 0) return
    hero.y += 1
    right(n - 1)
    hero.x -= 1
}
${pressed('A', '    right(7)')}${pressed('B', '    down(4)')}${drift}`],
    ['fills-list', `${hero}let grid = [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0]
let filled = 0
function fill(column: number, row: number) {
    if (column < 0 || column > 3 || row < 0 || row > 3) return
    const at = row * 4 + column
    if (grid[at] != 0) return
    grid[at] = 2
    filled += 1
    fill(column + 1, row)
    fill(column - 1, row)
    fill(column, row + 1)
    fill(column, row - 1)
    if (at == 0) filled += 10
}
${pressed('A', '    fill(0, 0)\n    hero.y = 20 + filled')}${drift}`],
    ['namespace', `${hero}namespace walk {
    export function climb(n: number): number {
        return n <= 1 ? 1 : n + climb(n - 1)
    }
}
let n = 0
game.onUpdate(function () {
    n = (n + 1) % 12
    hero.y = 20 + walk.climb(n)
})`],
    ['overlap-handler', `${hero}const food = sprites.create(img\`5 5 5\`, SpriteKind.Food)
food.setPosition(30, 20)
function shove(sprite: Sprite, n: number) {
    if (n == 0) return
    sprite.y += n
    shove(sprite, n - 1)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    shove(otherSprite, 4)
})
hero.vx = 60`],
    ['waits-in-button', `${shown}function climb(n: number) {
    const before = n * 2
    if (n == 0) return
    y += n
    pause(40)
    climb(n - 1)
    x += before
    pause(20)
    y -= 1
}
${pressed('A', '    climb(4)\n    y += 10')}`],
    ['waits-in-startup', `${shown}function count(n: number) {
    pause(60)
    if (n > 0) {
        for (let i = 0; i < 2; i++) {
            y += n
            if (n == 1) count(0)
        }
        count(n - 1)
        y += 5
    }
}
count(3)
y = 90`],
    ['waits-in-forever', `${shown}function down(n: number, by: number) {
    if (n == 0) return
    y += by
    pause(40)
    up(n - 1, by + 1)
    y += 1
}
function up(n: number, by: number) {
    if (n == 0) return
    y -= 1
    pause(40)
    down(n - 1, by)
    x -= by
}
forever(function () {
    down(5, 2)
    pause(100)
})`],
    ['waits-with-references', `${shown}let lost: Sprite[] = []
let ready: Sprite[] = []
for (let i = 0; i < 3; i++) {
    const spark = sprites.create(img\`7 7\`, SpriteKind.Food)
    spark.setPosition(40 + i * 10, 80)
    spark.vy = i * 10
    ready.push(spark)
}
game.onUpdate(function () {
    if (lost.length) lost.pop().destroy()
})
function drop(n: number, label: string) {
    if (n == 0) return
    const spark = ready.pop()
    const sizes: number[] = []
    sizes.push(n)
    sizes.push(n * 2)
    pause(100)
    drop(n - 1, label + "a")
    y += sizes[1] + label.length
    lost.push(spark)
    pause(40)
}
${pressed('A', '    drop(3, "b")\n    y += 10')}`],
    ['waits-after-retry', `${shown}let tries = 0
function ask() {
    tries += 1
    pause(40)
    if (tries % 4 != 0) {
        y += 3
        ask()
    } else {
        y -= 4
    }
}
${pressed('A', '    ask()')}${pressed('B', '    ask()\n    x -= 20')}`],
    ['deep', `${hero}function sum(n: number): number {
    return n == 0 ? 0 : 1 + sum(n - 1)
}
game.onUpdate(function () {
    hero.x = 10 + (hero.x + sum(80)) % 100
})`]
];

const only = process.env.BW_ARCADE_RECURSION_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps] of cases) {
    if (only && !name.startsWith(only)) continue;
    try {
        proofs.push(await replay(name, source, 36, events, null));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 1200)}`);
    }
}
if (!only) {
    // The pinned simulator stops at the same depth with "Stack overflow".
    const limits = [
        ['too-deep', `function sum(n: number): number {\n    return n == 0 ? 0 : 1 + sum(n - 1)\n}\n${hero}game.onUpdate(function () { hero.x = sum(200) })`, 1],
        ['too-deep-waiting', `${hero}function step(n: number) {\n    hero.x += 1\n    pause(1)\n    step(n + 1)\n}\nstep(0)`, 6]
    ];
    for (const [name, source, line] of limits) {
        await assert.rejects(replay(name, source, 160, {}, null), error => {
            assert.match(error.message, new RegExp(`${name}\\.ts:${line}: Arcade procedures are nested more than 100 calls deep\\.`));
            return true;
        }, name);
        proofs.push({name, diagnostic: 'Arcade procedures are nested more than 100 calls deep.'});
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} recursive procedure cases matched pinned PXT.`);
