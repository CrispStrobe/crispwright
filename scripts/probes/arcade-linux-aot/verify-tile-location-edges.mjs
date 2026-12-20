// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const empty = size => Array(size).fill('.'.repeat(size)).join('\n');
const source = [
    'const clear8 = img`' + empty(8) + '`',
    'const clear16 = img`' + empty(16) + '`',
    'const small = tiles.createTilemap(hex`03000300000000000000000000`, img`...\n...\n...`, [clear8], TileScale.Eight)',
    'const large = tiles.createTilemap(hex`03000300000000000000000000`, img`...\n...\n...`, [clear16], TileScale.Sixteen)',
    'tiles.setCurrentTilemap(small)',
    'function getCell(column: number, row: number): tiles.Location {',
    '    return tiles.getTileLocation(column, row)',
    '}',
    'function getOutside() {',
    '    const result: tiles.Location = getCell(-1.75, 0)',
    '    return result',
    '}',
    'const cell = getCell(1.75, 2)',
    'const marker = sprites.create(img`3`, SpriteKind.Player)',
    'marker.setPosition(6, 6)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (cell.left === 8 && cell.right === 16 && cell.top === 16 && cell.bottom === 24 &&',
    '        getOutside().left === -8 && getOutside().right === 0) {',
    '        marker.setPosition(cell.right, cell.bottom)',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    tiles.setCurrentTilemap(large)',
    '    if (cell.left === 16 && cell.right === 32 && cell.top === 32 && cell.bottom === 48) {',
    '        marker.setPosition(cell.left, cell.top)',
    '        scene.setBackgroundColor(6)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('tile-location-edges', source, 15, {3: '+a', 5: '-a', 9: '+b', 11: '-b'});
const frameColor = async index => (await readFile(join(output, 'tile-location-edges', 'frame-' + index + '.rgb')))
    .subarray((159 + 119 * 160) * 3, (160 + 119 * 160) * 3).toString('hex');
const colors = await Promise.all([0, 3, 9].map(frameColor));
assert.equal(new Set(colors).size, colors.length, 'Location edges must follow both map scales');
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
