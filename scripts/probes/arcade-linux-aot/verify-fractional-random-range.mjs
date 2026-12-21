// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'const marker = sprites.create(img`7`, SpriteKind.Player)',
    'let phase = 0',
    'function leftBound(): number {',
    '    phase = phase * 10 + 1',
    '    return -13.5',
    '}',
    'function rightBound(): number {',
    '    phase = phase * 10 + 2',
    '    return -3.25',
    '}',
    'function roll(): number {',
    '    return randint(leftBound(), rightBound())',
    '}',
    'marker.setPosition(15, 15)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const same = Math.randomRange(4.5, 4.5)',
    '    const continuous = randint(0, scene.screenHeight() * 0.61)',
    '    const reversed = Math.randomRange(7.5, 1.25)',
    '    const negative = roll()',
    '    const quotient = randint(0, 3 / 2)',
    '    const integral = randint(scene.screenHeight() * 0.6, 70)',
    '    if (same === 4.5 && continuous % 1 !== 0 && reversed % 1 !== 0 && negative % 1 !== 0 &&',
    '        quotient % 1 !== 0 && integral >= 70 && integral < 73 && integral % 1 === 0 && phase === 12) {',
    '        marker.setPosition(40 + negative * 2 + quotient * 6, 8 + continuous + reversed + (integral - 70))',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('fractional-random-range', source, 13, {3: '+a', 5: '-a'});
const frame = index => readFile(join(output, 'fractional-random-range', 'frame-' + index + '.rgb'));
const [before, after] = await Promise.all([frame(0), frame(3)]);
assert.notDeepEqual(before.subarray(0, 3), after.subarray(0, 3), 'The random-range assertions must change the background');
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
