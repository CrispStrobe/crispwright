// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = [
    'let changes = 0',
    'function next(): number { changes += 1; return changes }',
    'function place(x: number, y: number): Sprite {',
    '    const marker = sprites.create(img`777`, SpriteKind.Player)',
    '    marker.x = x !== null ? x : 70',
    '    marker.y = (null === y) ? 55 : y',
    '    return marker',
    '}',
    'let first = place(null, 30)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    let second = place(0, null)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    let third = place(next(), next())',
    '})'
].join('\n');
assert.throws(() => lowerArcadeProbe(source.replace('place(null, 30)', 'place(undefined, 30)')),
    /outside this scope|Expected an Arcade number value/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('nullable-coordinates', source, 13, {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
