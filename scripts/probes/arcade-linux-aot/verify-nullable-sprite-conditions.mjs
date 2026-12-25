// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'let mode: Sprite = null',
    'let replacement: Sprite = null',
    'let value = 1',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    mode = sprites.create(img`2`, SpriteKind.Player)',
    '    mode.lifespan = 80',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    replacement = sprites.create(img`3`, SpriteKind.Player)',
    '})',
    'controller.up.onEvent(ControllerButtonEvent.Pressed, function () { mode = null })',
    'controller.down.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    if (mode && mode.lifespan > 0) value += 3',
    '})',
    'game.onPaint(function () {',
    '    if (mode) screen.fillRect(0, 0, 8, 8, 5)',
    '    if (!mode) screen.fillRect(10, 0, 8, 8, 7)',
    '    if (replacement && replacement !== mode) screen.fillRect(20, 0, 8, 8, 9)',
    '    screen.fillRect(0, 12, value, 8, 2)',
    '})'
].join('\n');
const receipt = await replay('nullable-sprite-conditions', source, 21, {
    2: '+down', 3: '-down', 5: '+a', 6: '-a', 7: '+down', 8: '-down',
    12: '+b', 13: '-b', 17: '+up', 18: '-up'
});
assert.ok(new Set(receipt.frames.map(frame => frame.sha256)).size >= 5);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
