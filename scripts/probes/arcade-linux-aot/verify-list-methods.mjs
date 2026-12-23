// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay('verify-list-methods.mjs');
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const actor = `let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
hero.setPosition(30, 30)
`;
const row = `let first = sprites.create(img\`2 2\`, SpriteKind.Enemy)
let second = sprites.create(img\`3 3\`, SpriteKind.Enemy)
let third = sprites.create(img\`4 4\`, SpriteKind.Enemy)
first.setPosition(20, 20)
second.setPosition(80, 60)
third.setPosition(120, 100)
`;
const map = `tiles.setCurrentTilemap(tiles.createTilemap(hex\`0a000800${'01000000020000000100'.repeat(8)}\`, img\`
${Array(8).fill('. . . . . . . . . .').join('\n')}
\`, [img\`
${Array(16).fill('. . . . . . . . . . . . . . . .').join('\n')}
\`, img\`
${Array(16).fill('5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5').join('\n')}
\`, img\`
${Array(16).fill('6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 6').join('\n')}
\`], TileScale.Sixteen))
`;
const taps = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+a', 15: '-a', 18: '+b', 20: '-b', 23: '+a', 25: '-a'};

const cases = [
    ['numbers', `${actor}let list = [10, 20, 30, 40, 50, 60]
let total = 0
total = list.pop()
let last = list.pop() + list.length
hero.x = total + last
${pressed('A', `    list.reverse()
    list.push(7)
    const part = list.slice(1, 3)
    part.push(5)
    list.splice(1, 2)
    total = 0
    list.forEach(function (value, index) { total += value * (index + 1) })
    part.forEach((value: number) => {
        if (value == 5) { return }
        total += value
    })
    hero.x = total % 150`)}${pressed('B', `    if (list.length > 0) { list.pop() }
    hero.y = 20 + list.length * 9`)}`],
    ['ranges', `${actor}let list = [1, 2, 3, 4, 5]
let step = 0
function sum (values: number[]) {
    let result = 0
    for (let value of values) { result = result * 3 + value }
    return result
}
${pressed('A', `    step += 1
    if (step == 1) { hero.x = sum(list.slice()) % 150 }
    else if (step == 2) { hero.x = sum(list.slice(-2)) + sum(list.slice(9)) }
    else { hero.x = sum(list.slice(-9, -1)) + sum(list.slice(3, 1)) }`)}${pressed('B', `    if (step == 1) { list.splice(-1, 3); list.splice(3, 9) } else { list.splice(0, -1); list.splice(7, 1); list.splice(0, 1) }
    hero.y = sum(list) + 10`)}`],
    ['fractions', `${actor}let list = [1.5, 2.25, 10]
let copy = list.slice(0, 2)
let last = 0
copy.push(0.75)
list.reverse()
last = copy.pop()
hero.x = 20 + last * 40
${pressed('A', `    let sum = 0.5
    list.forEach(function (value) { sum += value })
    hero.x += sum
    if (list.length > 0) { hero.y += list.pop() * 4 }`)}`],
    ['text', `${actor}let words = ["ab", "cd", "ef"]
let word = ""
${pressed('A', `    word = words.pop()
    if (word == undefined) { hero.x += 50 } else { hero.sayText(word + words.length) }`)}${pressed('B', `    words.reverse()
    let joined = ""
    words.slice(0, 2).forEach(function (value, index) { joined = joined + value + index })
    hero.sayText(joined)`)}`],
    ['booleans', `${actor}let flags = [true, false, true, true]
let flag = false
${pressed('A', `    flag = flags.pop()
    if (flag) { hero.x += 20 } else { hero.y += 20 }`)}${pressed('B', `    flags.push(false)
    flags.reverse()
    let count = 0
    flags.forEach(function (value) { if (value) { count += 1 } })
    hero.x += count * 5 + flags.slice(1).length`)}`],
    ['images', `${actor}let art = [img\`2 2 2 2\`, img\`5 5\`, img\`7 7 7\`]
let extra = art.slice(1)
${pressed('A', `    if (art.length > 0) { hero.setImage(art.pop()) }
    art.reverse()`)}${pressed('B', `    extra.forEach(function (value) { value.setPixel(0, 0, 3) })
    hero.setImage(extra[0])
    extra.splice(0, 1)
    extra.push(img\`9 9 9 9 9\`)`)}`],
    ['sprites', `${actor}${row}let list = [first, second, third]
let next: Sprite = null
${pressed('A', `    next = list.pop()
    if (next) { next.y -= 12 } else { hero.y += 12 }
    list.slice(0, 1).forEach(function (value, index) { value.x += 10 + index })`)}${pressed('B', `    list.reverse()
    list.forEach(function (value) { value.y += 6; list.push(hero) })
    list.splice(1, 1)
    hero.x += list.length
    list.pop()`)}`],
    ['tiles', `${actor}${map}let places = tiles.getTilesByType(img\`
${Array(16).fill('5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5').join('\n')}
\`)
places.forEach(function (place, index) {
    if (index % 3 == 0) { tiles.setTileAt(place, img\`
${Array(16).fill('6 6 6 6 6 6 6 6 6 6 6 6 6 6 6 6').join('\n')}
\`) }
})
${pressed('A', `    places.reverse()
    tiles.placeOnTile(hero, places.pop())`)}${pressed('B', `    places.splice(0, 2)
    tiles.placeOnTile(hero, places.slice(1)[0])`)}`],
    ['removal', `${actor}let words = ["ab", "cd", "ef"]
let flags = [true, false, true]
let art = [img\`2 2 2 2\`, img\`5 5\`]
let gone = 0
${pressed('A', `    words.removeAt(1)
    flags.removeAt(gone)
    hero.sayText(words[0] + words.length)
    if (flags[0]) { hero.x += 9 } else { hero.y += 9 }
    gone += 1`)}${pressed('B', `    words.removeAt(5)
    words.removeAt(-1)
    if (art.length > 1) { art.removeAt(0); hero.setImage(art[0]) }
    hero.x += words.length * 3 + flags.length`)}`],
    ['insertion', `${actor}${row}let flags = [true]
let art = [img\`2 2 2 2\`]
let list = [first, second]
${pressed('A', `    flags.insertAt(0, false)
    flags.unshift(true)
    art.insertAt(1, img\`5 5\`)
    art.unshift(img\`9 9 9\`)
    list.insertAt(1, third)
    list[1].x -= 15
    list[2].y += 15
    if (flags[1]) { hero.y += 30 } else { hero.setImage(art[2]) }`)}${pressed('B', `    list.insertAt(-1, hero)
    list[list.length - 2].x += 20
    hero.setImage(art[0])
    hero.y += flags.length + art.length`)}`],
    ['order', `${actor}let list = [4, 9, 2, 7]
function shrink () { list.pop(); return 1 }
${pressed('A', `    if (list.length > 1) { hero.x += list.pop() - list.pop() * 2 }
    list.push(8)
    list.push(shrink() + list.length)
    list.push(3)
    hero.y += list.slice(shrink()).length * 4`)}`]
];
const only = process.env.BW_ARCADE_LIST_METHOD_CASE;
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

const diagnostics = [];
for (const [name, source, message] of [
    ['waiting-each', `${actor}let list = [1, 2]\nlist.forEach(function (value) { pause(100) })\n`, /./],
    ['mapped', `${actor}let list = [1, 2]\nlist.sort()\n`, /Use a supported method to update an Arcade list/],
    ['nested-each', `${actor}let grid: number[][] = [[1], [2]]\ngrid.forEach(function (cells) { hero.x += cells[0] })\n`,
        /synchronous Arcade list forEach callback/]
]) {
    await assert.rejects(buildArcadeProbe(source, join(output, name), 'main.ts', undefined, host), error => {
        console.log(name + ': ' + error.message.slice(0, 200));
        return message.test(error.message);
    }, name);
    diagnostics.push({name, diagnostic: String(message)});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs, diagnostics}, null, 2) + '\n');
console.log(`${proofs.length} list method replays matched pinned PXT.`);
