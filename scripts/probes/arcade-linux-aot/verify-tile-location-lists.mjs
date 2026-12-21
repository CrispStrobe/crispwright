// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const empty = Array(8).fill('........').join('\n');
const mint = Array(8).fill('77777777').join('\n');
const source = [
    'const clearTile = img`' + empty + '`',
    'const platform = img`' + mint + '`',
    'const map = tiles.createTilemap(hex`03000200010001000101`, img`...\n...`, [clearTile, platform], TileScale.Eight)',
    'tiles.setCurrentTilemap(map)',
    'let pool: tiles.Location[] = []',
    'const marker = sprites.create(img`3`, SpriteKind.Player)',
    'marker.setPosition(30, 30)',
    'scene.setBackgroundColor(8)',
    'function samplePlatforms(): tiles.Location[] { return tiles.getTilesByType(platform) }',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    pool = samplePlatforms()',
    '    const alias: tiles.Location[] = pool',
    '    const spot = alias.removeAt(1)',
    '    const invalid = alias.removeAt(-1)',
    '    if (spot && !invalid && pool.length === 3 && spot.column === 1 && spot.row === 1) {',
    '        tiles.setTileAt(pool[0], clearTile)',
    '        if (samplePlatforms().length === 3 && pool[0].column === 0 && pool[0].row === 0) {',
    '            let tally = 0',
    '            for (const cell of pool) {',
    '                tally += Math.floor(cell.column)',
    '            }',
    '            if (tally === 4) {',
    '                tiles.placeOnTile(marker, spot)',
    '                scene.setBackgroundColor(3)',
    '            }',
    '        }',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const first = pool.shift()',
    '    pool.push(first)',
    '    const offset = pool.length - 1',
    '    if (pool[offset].column === 0 && !pool[9]) {',
    '        tiles.placeOnTile(marker, pool.removeAt(offset))',
    '        scene.setBackgroundColor(6)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('tile-location-lists', source, 15, {3: '+a', 5: '-a', 9: '+b', 11: '-b'});
const frameColor = async index => (await readFile(join(output, 'tile-location-lists', 'frame-' + index + '.rgb')))
    .subarray((159 + 119 * 160) * 3, (160 + 119 * 160) * 3).toString('hex');
const colors = await Promise.all([0, 3, 9].map(frameColor));
assert.equal(new Set(colors).size, colors.length, 'Location mutation and both guarded branches must execute');
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
