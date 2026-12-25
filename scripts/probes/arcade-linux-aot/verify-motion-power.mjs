// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'let verticalSquare = 0',
    'let zero = 0.5',
    'let phase = 0',
    'function base(): number { phase = phase * 10 + 1; return 5.25 }',
    'function exponent(): number { phase = phase * 10 + 2; return 2 }',
    'const marker = sprites.create(img`3`, SpriteKind.Player)',
    'marker.setPosition(6, 6)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    zero = 0',
    '    verticalSquare = Math.pow(3, 2)',
    '    const prefix = "5.25:"',
    '    const decimal = ("" + 5.25)',
    '    const labeled = prefix + 2.5',
    '    const offset = Math.sqrt(base() ** exponent() - verticalSquare) | 0',
    '    const invalid = ((-5) ** 0.5) | 0',
    '    const nanExponent = Math.pow(1, zero / zero) | 0',
    '    const scaled = (10 ** -1 * 100) | 0',
    '    const quotient = Math.idiv(5.5, 2.9)',
    '    const signedQuotient = Math.idiv(-5.5, 2.9)',
    '    const zeroDivisor = Math.idiv(4, 0.5)',
    '    const infiniteExponent = Math.pow(-1, 1.0 / zero) | 0',
    '    if (offset === 4 && invalid === 0 && nanExponent === 0 && infiniteExponent === 0 && scaled === 10 && phase === 12 &&',
    '        quotient === 2 && signedQuotient === -2 && zeroDivisor === 0 &&',
    '        decimal === "5.25" && labeled === "5.25:2.5") {',
    '        marker.setPosition(10 * offset, 35)',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('motion-power', source, 13, {3: '+a', 5: '-a'});
const frame = index => readFile(join(output, 'motion-power', 'frame-' + index + '.rgb'));
const [before, after] = await Promise.all([frame(0), frame(3)]);
assert.notDeepEqual(before.subarray(0, 3), after.subarray(0, 3), 'Power and signed bitwise coercion must execute');
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
