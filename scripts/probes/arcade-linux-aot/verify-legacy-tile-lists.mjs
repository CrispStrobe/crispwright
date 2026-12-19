// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-legacy-tile-lists.mjs');
const source = `
scene.setBackgroundColor(8)
scene.setTileMap(img\`
    0 0 0 0
    0 5 5 0
    0 0 0 0
\`, TileScale.Eight)
const player = sprites.create(img\`9\`, SpriteKind.Player)
function findTiles(color: number): tiles.Tile[] {
    return scene.getTilesByType(color)
}
let selected = findTiles(5)
const alias = selected
let first = alias[0]
if (first.x == 12 && first.y == 12 && first == selected[0]) {
    first.place(player)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.setTileMap(img\`
        0 0 0 0
        0 7 3 0
        0 0 0 0
    \`, TileScale.Sixteen)
    let moved = selected.shift()
    alias.push(moved)
    if (moved == first && selected.length == 2 && alias[0].tileSet == 3 && alias[1].tileSet == 7) {
        scene.setBackgroundColor(7)
        scene.place(alias[1], player)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    let extra: tiles.Tile[] = [scene.getTile(3, 2)]
    alias[1] = extra[0]
    selected = scene.getTilesByType(7)
    if (selected.length == 1 && alias.length == 2 && alias[1] != first) {
        scene.setBackgroundColor(10)
        for (const tile of alias) {
            tile.place(player)
        }
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name: 'retained legacy tiles',
    dependencies: {device: '*', 'color-coded-tilemap': '*'}, files: ['main.ts']})};
const lists = await replay('retained-legacy-tile-list-aliases', source, 12,
    {2: '+a', 3: '-a', 7: '+b', 8: '-b'}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify({lists}, null, 2) + '\n');
