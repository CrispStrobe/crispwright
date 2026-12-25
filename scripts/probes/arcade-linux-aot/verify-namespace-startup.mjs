// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay('verify-namespace-startup.mjs');
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const room = `tiles.setCurrentTilemap(tiles.createTilemap(hex\`0a000800${'00'.repeat(80)}\`, img\`
${Array(8).fill('. . . . . . . 2 . .').join('\n')}
\`, [img\`
${Array(16).fill('. . . . . . . . . . . . . . . .').join('\n')}
\`], TileScale.Sixteen))
`;
const taps = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+a', 15: '-a', 18: '+b', 20: '-b', 23: '+a', 25: '-a'};

const cases = [
    ['order', `let step = 1
let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
namespace first {
    export let base = 0
    base = step * 10
    step += 1
    hero.x = base
}
step *= 5
namespace second {
    let copy = 3
    if (step == 10) { copy = step + first.base } else { copy = 90 }
    for (let i = 0; i < 4; i++) { copy += i }
    while (copy % 10 != 0) { copy += 1 }
    export function height () { return copy }
    hero.y = height()
    scene.setBackgroundColor(6)
}
hero.x += second.height()
${pressed('A', `hero.y = second.height() + first.base`)}`],
    ['events', `let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
let moves = 0
namespace input {
    let speed = 4
    function push (amount: number) { hero.x += amount }
    ${pressed('A', `push(speed)
        speed += 3
        moves += 1`)}
    ${pressed('B', `hero.y += speed
        output.mark()`)}
    game.onUpdate(function () { if (hero.x > 100) { hero.x = 20 } })
}
namespace output {
    export function mark () { scene.setBackgroundColor(moves) }
}
`],
    ['contacts', `let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
let foe = sprites.create(img\`2 2 2\`, SpriteKind.Enemy)
foe.setPosition(95, 60)
hero.vx = 60
namespace contact {
    let hits = 0
    sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
        hits += 1
        otherSprite.y -= 20
        scene.setBackgroundColor(hits)
    })
    scene.onHitWall(SpriteKind.Player, function (sprite, location) {
        hits += 4
        sprite.vy = 20
        scene.setBackgroundColor(hits)
    })
}
${room}`],
    ['text', `namespace label {
    export let title = "one"
    let suffix = ""
    let later: string
    const mark = "!"
    export function text () { return title + suffix + mark }
    export function grow () { suffix = suffix + "x" }
    export function ready () { return later == undefined }
    export function finish () { later = "done"; title = later }
}
let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
hero.sayText(label.text())
if (label.ready()) { hero.x = 40 }
${pressed('A', `    label.grow()
    hero.sayText(label.text())`)}${pressed('B', `    label.finish()
    if (!label.ready()) { hero.x += 30 }
    label.title = label.title + "?"
    hero.sayText(label.text())`)}`],
    ['images', `namespace art {
    const tile = img\`4 4 4 4\`
    let current = img\`5 5 5\`
    export let shared = image.create(6, 6)
    let backdrop = scene.backgroundImage()
    shared.fill(7)
    backdrop.fillRect(10, 10, 30, 20, 3)
    export function pick () {
        current.setPixel(1, 0, 2)
        return current
    }
    export function swap () { current = tile.clone() }
    export function band () { backdrop.fillRect(60, 80, 40, 9, 8) }
}
let hero = sprites.create(art.shared, SpriteKind.Player)
${pressed('A', `    hero.setImage(art.pick())
    art.swap()`)}${pressed('B', `    art.shared.fill(9)
    art.band()
    hero.setImage(art.shared)`)}`],
    ['pause', `let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
namespace intro {
    let gap = 100
    hero.x = 30
    pause(200)
    hero.x = 50
    let after = gap * 2
    for (let i = 0; i < 3; i++) {
        pause(gap)
        hero.y += 10
    }
    hero.x += after / 10
}
hero.x += 7
${pressed('B', '    hero.y -= 15')}`],
    ['forever', `let hero = sprites.create(img\`8 8 8\`, SpriteKind.Player)
namespace weather {
    let drops = 0
    let on = true
    export function toggle () { on = !on }
    forever(function () {
        if (on) { drops += 1; hero.x = 20 + drops * 3 }
        pause(100)
    })
    game.onUpdateInterval(300, function () { hero.y += on ? 2 : -2 })
}
${pressed('A', '    weather.toggle()')}`]
];
const only = process.env.BW_ARCADE_NAMESPACE_STARTUP_CASE;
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
    ['prompt-initializer', 'namespace setup { let size = game.askForNumber("Size", 2) }\n',
        /Use an Arcade number prompt directly in a numeric declaration/],
    ['private-image', 'namespace art { const tile = img`3` }\nlet hero = sprites.create(art.tile)\n',
        /Use a private Arcade namespace image by its own name/],
    ['type-alias', 'namespace art { type Size = number }\nlet hero = sprites.create(img`3`)\n',
        /values or startup statements in an Arcade namespace/]
]) {
    await assert.rejects(buildArcadeProbe(source, join(output, name), 'main.ts', undefined, host), error => {
        console.log(name + ': ' + error.message.slice(0, 200));
        return message.test(error.message);
    }, name);
    diagnostics.push({name, diagnostic: String(message)});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs, diagnostics}, null, 2) + '\n');
console.log(`${proofs.length} namespace startup replays matched pinned PXT.`);
