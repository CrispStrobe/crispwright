// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = `
scene.setBackgroundColor(8)
const missing = tiles.tileImageAtLocation(null)
if (!missing) scene.setBackgroundColor(3)
tiles.setCurrentTilemap(tiles.createTilemap(hex\`020001000001\`, img\`. .\`, [img\`.\`, img\`2 2\`], TileScale.Four))
const blank = tiles.getTileLocation(0, 0)
const occupied = tiles.getTileLocation(1, 0)
const outside = tiles.getTileLocation(-0.75, 0)
function art(at: tiles.Location) { return tiles.tileImageAtLocation(at) }
const saved = art(occupied)
const marker = sprites.create(img\`6\`, SpriteKind.Player)
marker.setPosition(12, 12)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (art(blank).getPixel(0, 0) === 0 && art(outside).width === 1 &&
            art(outside).getPixel(0, 0) === 0 && saved.width === 2 && saved.getPixel(1, 0) === 2) {
        marker.setPosition(20, 20)
        scene.setBackgroundColor(6)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    tiles.setCurrentTilemap(tiles.createTilemap(hex\`020001000101\`, img\`. .\`, [img\`.\`, img\`5 5\`], TileScale.Four))
    tiles.setTileAt(blank, img\`7\`)
    if (tiles.getTileImage(blank).getPixel(0, 0) === 7 &&
            tiles.getTileAt(1.5, 0).getPixel(1, 0) === 5 &&
            art(occupied).getPixel(1, 0) === 5 && saved.getPixel(1, 0) === 2) {
        marker.setPosition(35, 40)
        scene.setBackgroundColor(9)
    }
})
`;
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites(frame, _sample, _name, index) {
        const pose = index === 0 ? [12, 12] : index === 4 ? [20, 20] : [35, 40];
        assert.deepEqual(frame.sprites.map(({x, y}) => [x, y]), [pose]);
    }
});
const receipt = await replay('tile-image-at-location', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 4, 9, 12]);
assert.equal(new Set(receipt.frames.map(frame => frame.sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
