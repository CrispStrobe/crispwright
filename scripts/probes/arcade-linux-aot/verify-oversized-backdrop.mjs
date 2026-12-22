// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const art = Array.from({length: 200}, (_, row) =>
    (row < 70 ? '8'.repeat(38) + '.'.repeat(62) + '5'.repeat(60) :
        row < 119 ? '3'.repeat(158) + '..' :
            row === 119 ? '6'.repeat(160) : '9'.repeat(160)) + '7'.repeat(240)).join('\n');
const source = [
    'scene.setBackgroundColor(2)',
    'scene.setBackgroundImage(img`' + art + '`)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    scene.centerCameraAt(200, 200)',
    '    scene.setBackgroundColor(1)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    scene.setBackgroundImage(img`d.`)',
    '})'
].join('\n');

assert.throws(() => lowerArcadeProbe('scene.setBackgroundImage(img`' + '1'.repeat(513) + '`)'),
    /rectangular Arcade image up to 512 × 512 pixels/);

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('oversized-backdrop', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 3, 5, 8, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
