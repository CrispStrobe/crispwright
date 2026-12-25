// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_TILEMAPS_SPEC} from './project.mjs';

const {output, replay} = await createGameplayReplay('verify-tile-coordinate-helpers.mjs');
const source = `
scene.setBackgroundColor(8)
let frontColumn = 0
let frontRow = 0
let actor = sprites.create(img\`2\`, SpriteKind.Player)
actor.setPosition(7, 5)
if (tiles.screenCoordinateToTile(16) == 1) {
    scene.setBackgroundColor(3)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    tiles.setCurrentTilemap(tiles.createTilemap(hex\`03000200000000000000\`, img\`
        . . .
        . . .
    \`, [img\`
        . . . .
        . . . .
        . . . .
        . . . .
    \`], TileScale.Four))
    let cell = tiles.locationOfSprite(actor)
    frontColumn = actor.tilemapLocation().column + 1
    frontRow = tiles.locationOfSprite(actor).row
    if (frontColumn == 2 && frontRow == 1 && cell.column == 1 && cell.row == 1 && tiles.screenCoordinateToTile(7.75) == 1) {
        scene.setBackgroundColor(6)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    actor.setPosition(9, 3)
    let cell = tiles.locationOfSprite(actor)
    if (cell.column == 2 && cell.row == 0 &&
        tiles.screenCoordinateToTile(-0.75) == 0 && tiles.screenCoordinateToTile(-1) == -1) {
        scene.setBackgroundColor(9)
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'linux-tile-coordinate-helpers',
    files: ['main.ts'],
    dependencies: {device: '*', tilemaps: ARCADE_TILEMAPS_SPEC}
})};
const result = await replay('pixel-to-tile', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 4, 9, 12], files);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3,
    'The default scale, small tiles and negative-coordinate checks must each reach their success frame.');
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
