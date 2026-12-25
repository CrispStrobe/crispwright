// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = [
    'scene.setBackgroundColor(8)',
    'function reversedTotal(): number {',
    '    let grades = []',
    '    let empty: number[] = []',
    '    empty.reverse()',
    '    for (let i = 1; i < 4; i++) grades.push(i)',
    '    let alias = grades',
    '    grades.reverse()',
    '    return alias[0] * 2 + alias[1] + grades[2]',
    '}',
    'function reversedOdds(): number {',
    '    let odds = []',
    '    odds.push(0.5)',
    '    odds.push(1.25)',
    '    odds.reverse()',
    '    return (odds[0] * 4 + odds[1] * 2) | 0',
    '}',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    scene.setBackgroundColor(reversedTotal())',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    scene.setBackgroundColor(reversedOdds())',
    '})'
].join('\n');
assert.throws(() => lowerArcadeProbe(source.replace('grades.reverse()', 'grades.push("mixed")')),
    /Expected an Arcade number value/);

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('inferred-number-list', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 3, 5, 8, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
