// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'const marker = sprites.create(img`3`, SpriteKind.Player)',
    'marker.setPosition(6, 6)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    let band: number',
    '    let sum = 0',
    '    for (let row = 0; row < 2; row++) {',
    '        for (band = row; band < 4; band++) {',
    '            sum += band',
    '        }',
    '    }',
    '    if (band === 4 && sum === 12) {',
    '        marker.setPosition(sum * 3, 32)',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('reused-loop-counter', source, 13, {3: '+a', 5: '-a'});
const before = await readFile(join(output, 'reused-loop-counter', 'frame-0.rgb'));
const after = await readFile(join(output, 'reused-loop-counter', 'frame-10.rgb'));
assert.notDeepEqual(before.subarray(0, 3), after.subarray(0, 3), 'The outer binding must retain the final counter.');
assert.throws(() => lowerArcadeProbe(source.replace('let band: number', 'const band = 0'), 'const-counter.ts'),
    /“band” is a const value/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
