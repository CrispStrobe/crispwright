// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'let calls = 0',
    'function position(): number { calls += 1; return -1 }',
    'function entry(): number { calls *= 2; return 3 }',
    'let numbers: number[] = [1, 4]',
    'const alias = numbers',
    'let fractions: number[] = [0.5, 2.25]',
    'let empty: number[] = []',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    numbers.insertAt(position(), entry())',
    '    alias.unshift(0)',
    '    alias.insertAt(99, 5)',
    '    alias.insertAt(-99, -1)',
    '    fractions.insertAt(1, 1.75)',
    '    if (calls === 2 && numbers.length === 6 && alias[0] === -1 && numbers[3] === 3 && alias[5] === 5 && fractions[1] === 1.75) {',
    '        scene.setBackgroundColor(7)',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (0 >= empty[position()] || numbers[100] < 0 || fractions[-1] > 0) {',
    '        scene.setBackgroundColor(2)',
    '    } else if (calls === 3 && numbers[2] <= fractions[1] && fractions[2] > fractions[1]) {',
    '        scene.setBackgroundColor(9)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('numeric-list-insertion-and-missing-ordering', source, 15,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
