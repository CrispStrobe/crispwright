// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('indexed-modern-tile-selection', `
const empty = img\`....\n....\n....\n....\`
const marked = img\`5555\n5555\n5555\n5555\`
tiles.setCurrentTilemap(tiles.createTilemap(hex\`03000200010100010001\`,
    img\`...\n...\`, [empty, marked], TileScale.Four))
scene.setBackgroundColor(8)
const actor = sprites.create(img\`77\`, SpriteKind.Player)
actor.setPosition(36, 20)
let location: tiles.Location = null
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    location = tiles.getTilesByType(marked)[1]
    if (location.column == 0 && location.row == 1) {
        tiles.placeOnTile(actor, location)
        scene.setBackgroundColor(6)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    tiles.setTileAt(tiles.getTilesByType(marked)[0], empty)
    location = tiles.getTilesByType(marked)[1]
    if (location.column == 1 && location.row == 0) {
        tiles.placeOnTile(actor, location)
        scene.setBackgroundColor(4)
    }
})
`.trim(), 12, {2: '+a', 3: '-a', 7: '+b', 8: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
