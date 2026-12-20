// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay('verify-image-map-rect.mjs');
const source = `
scene.setBackgroundColor(8)
const imageMap = control.createBuffer(16)
const screenMap = control.createBuffer(17)
const shortMap = control.createBuffer(15)
for (let color = 0; color < 16; ++color) {
    imageMap[color] = color
    screenMap[color] = color
}
imageMap[0] = 4
imageMap[2] = 0
imageMap[3] = 6
screenMap[0] = 5
screenMap[15] = 7
screenMap[2] = 3
screenMap[6] = 11
const maps = [shortMap, screenMap]
let activeMap = 0
const art = img\`
    .23322
    233..3
    3..233
    3332..
\`.clone()
const actor = sprites.create(art, SpriteKind.Player)
actor.setPosition(20, 10)
const second = sprites.create(art, SpriteKind.Player)
second.setPosition(30, 10)
game.onPaint(() => {
    screen.fillRect(0, 0, 70, 30, 0)
    screen.fillRect(12, 0, 8, 30, 15)
    screen.fillRect(42, 0, 20, 12, 2)
    screen.mapRect(-3, -2, 50, 15, maps[activeMap])
})
game.onShade(() => {
    screen.mapRect(18, 8, 15, 5, maps[activeMap])
    // The pinned simulator maps the nearest edge for offscreen rectangles.
    screen.mapRect(-40000, 25, 4, 3, maps[activeMap])
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    art.mapRect(-2, -1, 6, 4, shortMap)
    art.mapRect(-2, -1, 6, 4, imageMap)
    activeMap = 1
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    art.mapRect(30001, 30001, 0, 0, imageMap)
    screenMap[0] = 10
    screenMap[15] = 1
})
`;
const mapped = await replay('map-mutable-art-then-paint-and-shade', source, 12,
    {2: '+a', 3: '-a', 7: '+b', 8: '-b'});
assert.throws(() => lowerArcadeProbe('const map = control.createBuffer(16); screen.mapRect(0, 0, 2, 2, map)'),
    /inside game.onPaint or game.onShade/);
assert.throws(() => lowerArcadeProbe('game.onPaint(() => { screen.mapRect(0, 0, 2, 2, 1) })'),
    /[Bb]uffer/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({mapped}, null, 2) + '\n');
