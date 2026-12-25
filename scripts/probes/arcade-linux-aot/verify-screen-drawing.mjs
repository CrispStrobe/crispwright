// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay('verify-screen-drawing.mjs');
const taps = {3: '+a', 5: '-a', 9: '+b', 11: '-b', 15: '+a', 17: '-a'};
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const hero = `let hero = sprites.create(img\`3 3 3\`, SpriteKind.Player)
hero.setPosition(20, 20)
hero.vx = 30
`;

// A dialog can close one sample apart, so those cases skip the closing frames.
const aroundClose = [0, 2, 3, 4, 6, 8, 9, 10, 11, 17, 18, 20, 24, 29];

// Each case is [name, source, frames, events, sampled frames].
const cases = [
    // Ordinary code draws on the screen, but the next frame repaints it first.
    ['repainted', `${hero}screen.fillRect(0, 0, 50, 50, 5)
let turns = 0
game.onUpdate(function () { turns++
    screen.print("T" + turns, 60, 60, 4) })
forever(function () { screen.drawRect(10, 10, 40, 30, 7)
    pause(30) })
${pressed('A', 'screen.fill(6)\nhero.y += 8')}${pressed('B', 'screen.drawLine(0, 0, 90, 90, 2)')}`],
    // A held frame shows its drawing at the next fallback refresh.
    ['held-frame', `${hero}let turns = 0
game.onUpdate(function () { turns++
    if (turns == 7) {
        screen.fillRect(4, 4, 30, 30, 5)
        pause(75)
        screen.print("held", 50, 50, 1)
        pause(440)
        screen.fillRect(80, 4, 30, 30, 9)
        pause(160)
        hero.y += 9
    }
})`, 60, {}],
    ['held-twice', `${hero}let turns = 0
game.onUpdate(function () { turns++
    if (turns % 9 == 4) { screen.fill(turns % 14 + 1)
        pause(335) } })`, 60, {}],
    ['held-by-another', `${hero}let turns = 0
game.onUpdate(function () { turns++
    if (turns == 12) pause(515) })
${pressed('B', 'screen.fillRect(30, 30, 50, 20, 8)')}`, 50, {18: '+b', 20: '-b'}],
    ['held-map', `${hero}const colors = control.createBuffer(16)
for (let index = 0; index < 16; index++) colors[index] = (index + 3) % 16
let turns = 0
game.onUpdate(function () { turns++
    if (turns == 6) { screen.fillRect(8, 8, 60, 60, 4)
        screen.mapRect(20, 20, 20, 20, colors)
        screen.drawLine(5, 90, 120, 70, 2)
        pause(295) } })`, 40, {}],
    // An ending keeps the drawing as its background.
    ['ending', `${hero}game.setGameOverEffect(false, effects.none)
${pressed('A', 'screen.fillRect(0, 0, 60, 60, 5)\ngame.gameOver(false)')}`, 60, {3: '+a', 5: '-a'},
        [0, 2, 3, 4, 5, 8, 12, 16, 20, 24, 28, 37, 46, 59]],
    ['splash', `${hero}${pressed('B', 'screen.fillRect(0, 0, 60, 60, 5)\ngame.splash("Now")\nhero.y += 12')}`, 30,
        {3: '+b', 5: '-b', 12: '+a', 14: '-a'}, aroundClose],
    ['held-splash', `${hero}let turns = 0
game.onUpdate(function () { turns++
    if (turns == 6) { screen.fillRect(0, 0, 60, 60, 5)
        game.splash("Now")
        hero.y += 12 } })`, 40, {12: '+a', 14: '-a'}, aroundClose],
    // One helper draws in a paint callback and in ordinary code.
    ['shared-helper', `${hero}let turns = 0
function box (left: number, ink: number) { screen.fillRect(left, 70, 12, 12, ink)
    screen.print("" + ink, left, 90, ink) }
game.onPaint(function () { box(10, 6) })
game.onUpdate(function () { turns++
    if (turns == 8) { box(60, 9)
        pause(315) } })`, 40, {}],
    ['argument-order', `${hero}let clock = 0
let turns = 0
function tick (): number { clock += 7
    return clock }
game.onUpdate(function () { turns++
    if (turns == 6) { screen.fillRect(tick(), tick(), tick(), tick(), 5)
        screen.drawRect(tick(), tick(), tick(), tick(), 3)
        screen.print("n" + tick(), 4, 100, tick() % 14 + 1)
        pause(315) } })`, 40, {}]
];

const only = process.env.BW_ARCADE_DRAWING_CASE;
const proofs = [], failures = [];
for (const [name, source, frames = 24, events = taps, sampled = null] of cases) {
    if (only && !only.split(',').includes(name)) continue;
    try {
        const {trace: _trace, ...proof} = await replay(name, source, frames, events, sampled);
        proofs.push(proof);
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);
assert.throws(() => lowerArcadeProbe('screen.print("early", 0, 0, 1, image.font5)'), /Use screen\.fill/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} screen drawing replays matched pinned PXT.`);
