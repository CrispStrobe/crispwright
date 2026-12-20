// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'const marker = sprites.create(img`77777`, SpriteKind.Player)',
    'marker.setPosition(55, 55)',
    'marker.ay = 150.25',
    'scene.setBackgroundColor(8)',
    'game.onUpdate(() => {',
    '    marker.vy = Math.constrain(marker.vy, -25, 25.5)',
    '    if (marker.vy === 25.5 && Math.constrain(1.25, 3.5, 0.5) === 3.5) {',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    marker.vy = Math.constrain(-55.25, -25.5, 25)',
    '})'
].join('\n');

const receipt = await replay('fractional-motion-constrain', source, 33, {16: '+a', 18: '-a'});
const frame = index => readFile(join(output, 'fractional-motion-constrain', 'frame-' + index + '.rgb'));
const [before, after] = await Promise.all([frame(0), frame(16)]);
assert.notDeepEqual(before.subarray(0, 3), after.subarray(0, 3), 'The fractional velocity limit must become visible');
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
