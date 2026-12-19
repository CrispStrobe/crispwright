// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-legacy-tile-handles.mjs');
const source = `
scene.setBackgroundColor(8)
scene.setTileMap(img\`
    1 1 1 1 1 1
    1 3 2 0 0 1
    1 0 0 0 0 1
    1 1 1 1 1 1
\`, TileScale.Eight)
const player = sprites.create(img\`9\`, SpriteKind.Player)
let selected: tiles.Tile = null
scene.place(selected, player)
selected = scene.getTile(1, 1)
const alias = selected
alias.place(player)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.setTileMap(img\`
        1 1 1 1 1 1
        1 5 0 0 0 1
        1 0 0 0 0 1
        1 1 1 1 1 1
    \`, TileScale.Sixteen)
    if (selected == alias && scene.getTile(1, 1) != selected && alias.x == 24 && alias.y == 24 && alias.tileSet == 5) {
        scene.setBackgroundColor(7)
        scene.place(alias, player)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    for (const tile of scene.getTilesByType(5)) {
        selected = tile
    }
    if (selected != null && selected.tileSet == 5 && selected != alias) {
        selected = null
        scene.place(selected, player)
        scene.setBackgroundColor(10)
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name: 'legacy tile handles',
    dependencies: {device: '*', 'color-coded-tilemap': '*'}, files: ['main.ts']})};
const handles = await replay('legacy-tile-origin-and-alias', source, 12, {2: '+a', 3: '-a', 7: '+b', 8: '-b'}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify({handles}, null, 2) + '\n');
