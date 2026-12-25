// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay('verify-value-conversions.mjs');
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const actor = `let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
hero.setPosition(30, 30)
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
const steps = {3: '+right', 6: '+up', 9: '-right', 11: '+left', 13: '-up', 16: '+right', 19: '-left', 22: '+down', 25: '-right', 27: '+a', 30: '-down', 32: '-a'};

const cases = [
    ['conditions', `${actor}let count = 2
let part = 0.5
let word = ""
${pressed('A', `    if (count) { hero.x += 10 } else { hero.y += 10 }
    if (!part) { hero.y += 5 }
    count += -1
    part = part - 0.25
    word = word + "a"`)}${pressed('B', `    while (count) { hero.x += 3; count += count > 0 ? -1 : 1 }
    if (word) { hero.x += word.length }
    if (word && !(count) || part) { hero.y += 7 }
    hero.x += count ? 1 : 12`)}`],
    ['operands', `${actor}let name = ""
let other = "hi"
let zero = 0
let calls = 0
function next () { calls += 1; return calls }
${pressed('A', `    let shown = name || "none"
    hero.sayText(shown + (name && other))
    name = other && name + "x"
    zero = zero || next()
    hero.x += (zero && next()) * 6`)}${pressed('B', `    if ((name || other) == (other || name)) { hero.y += 9 } else { hero.y += 3 }
    hero.sayText((name || other) + calls)`)}`],
    ['fractions', `${actor}let speed = 0
let total = 1
speed += 0.25
namespace sun {
    export let height = 3
    let time = 0
    export function rise (target: Sprite) {
        time += 1
        height += time / 4
        target.y = 20 + height
    }
}
${pressed('A', `    total = total * 1.5 + speed
    hero.x += total
    sun.rise(hero)`)}${pressed('B', `    speed = 3
    hero.x += sun.height - total`)}`],
    ['returns', `${actor}let foe = sprites.create(img\`2 2\`, SpriteKind.Enemy)
foe.setPosition(90, 90)
let hits = 0
let stop = false
game.onUpdate(function () {
    if (hero.x > 60) return
    hero.x += 1
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (stop) { return }
    stop = true
    hits += 1
    otherSprite.y += 5
})
${pressed('A', `    for (let i = 0; i < 5; i++) {
        if (i == 3) { return }
        hero.y += 2
    }
    hero.y = 100`)}${pressed('B', `    if (hits) { return }
    foe.setPosition(hero.x, hero.y)
    stop = false`)}`],
    ['images', `${actor}let art = img\`4 4 4\`
let same = img\`4 4 4\`
let wide = img\`4 4 4 4\`
const copy = art.clone()
hero.setImage(art)
${pressed('A', `    if (art.equals(same) && !art.equals(wide)) { hero.x += 10 }
    if (hero.image.equals(copy)) { hero.y += 10 }
    same.setPixel(1, 0, 7)
    art = wide
    hero.setImage(same)`)}${pressed('B', `    if (art.equals(same)) { hero.x = 5 } else { hero.x += 4 }
    art.setPixel(0, 0, 9)
    hero.setImage(art)`)}`],
    ['movement', `${actor}let pace = 40
controller.moveSprite(hero, pace * 1.5, pace)
${pressed('A', `    controller.moveSprite(hero, pace / 3, 0)`)}`, steps],
    ['small-movement', `${actor}let pace = 1
controller.moveSprite(hero, pace / 2, 60)
${pressed('A', `    controller.moveSprite(hero, 0, pace * 99.75)`)}`, steps],
    ['steps', `${actor}let guide = sprites.create(img\`2 2\`, SpriteKind.Food)
guide.setPosition(60, 60)
game.onUpdate(function () {
    guide.x += controller.dx()
    guide.y += controller.dy(50)
    controller.moveSprite(hero, controller.dx(400), 30)
})
`, steps],
    ['text', `${actor}let letters = "abcdef"
let made = ""
let at = 0
${pressed('A', `    made = "" + made + letters.charAt(at)
    at += 2
    console.log("made " + made)
    console.logValue("at", at)
    hero.sayText(made)`)}${pressed('B', `    made = made + letters.charAt(Math.floor(Math.random() * letters.length))
    if (letters.charAt(9) == "") { hero.x += 8 }
    if (letters.charAt(-1)) { hero.y += 8 }
    hero.sayText(made)`)}`],
    ['locations', `${actor}${pressed('A', `    if (hero.tilemapLocation() == hero.tilemapLocation()) { hero.x += 20 } else { hero.y += 20 }
    if (hero.tilemapLocation() != tiles.getTileLocation(1, 1)) { hero.x += 7 }`)}${pressed('B', `    setMap()`)}function setMap () {
${map}}
`],
    ['enum-lists', `${actor}enum Shade { Red = 2, Blue = 8, Green }
let shades = [Shade.Red, Shade.Green]
${pressed('A', `    shades.push(Shade.Blue)
    scene.setBackgroundColor(shades[shades.length - 1])
    if (shades[0] == Shade.Red) { hero.x += 9 }`)}${pressed('B', `    scene.setBackgroundColor(shades.shift())`)}`],
    ['new-sprites', `${actor}${map}${pressed('A', `    tiles.placeOnTile(sprites.create(img\`2 2 2\`, SpriteKind.Food), tiles.getTileLocation(2, 3))
    tiles.placeOnRandomTile(sprites.create(img\`3 3 3\`, SpriteKind.Food), img\`
${Array(16).fill('5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5').join('\n')}
\`)`)}${pressed('B', `    if (hero.overlapsWith(sprites.create(img\`9 9 9\`, SpriteKind.Food))) { hero.x += 30 } else { hero.y += 11 }`)}`],
    ['scaled-size', `${actor}let offset = 0
hero.setScale(1.5)
${pressed('A', `    offset = hero.width / 4
    hero.x += offset
    hero.scale += 0.25`)}${pressed('B', `    hero.y += hero.height * 1.5`)}`],
    ['fractional-items', `${actor}let list = [1, 2]
${pressed('A', `    list.push(20.75)
    if (list[2] > 20.5) { hero.x += 10 }
    if (0.5 < list[0]) { hero.y += 10 }`)}`]
];
const only = process.env.BW_ARCADE_VALUE_CONVERSION_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps] of cases) {
    if (only && !name.startsWith(only)) continue;
    try {
        proofs.push(await replay(name, source, 36, events));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);

const diagnostics = [];
for (const [name, source, message] of [
    ['boolean-argument', `${actor}hero.setFlag(SpriteFlag.Invisible, 1)\n`, /Expected an Arcade boolean value/],
    ['kept-locations', `${actor}let a = hero.tilemapLocation()\nlet b = hero.tilemapLocation()\nif (a == b) { hero.x = 1 }\n`,
        /Compare an Arcade tile location with null, or a new location/],
    ['mixed-operands', `${actor}let word = "a"\nlet mixed = word || 5\n`, /./]
]) {
    await assert.rejects(buildArcadeProbe(source, join(output, name), 'main.ts', undefined, host), error => {
        console.log(name + ': ' + error.message.slice(0, 200));
        return message.test(error.message);
    }, name);
    diagnostics.push({name, diagnostic: String(message)});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs, diagnostics}, null, 2) + '\n');
console.log(`${proofs.length} value conversion replays matched pinned PXT.`);
