// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'let word = ""',
    'let count = 0',
    'function nextWord(): string {',
    '    count += 1',
    '    return `café${count}`',
    '}',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    word = "ca" + "fé1"',
    '    if (word === nextWord() && nextWord() != word) {',
    '        scene.setBackgroundColor(7)',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const copy = word === "café1" ? word : "failed"',
    '    if (copy === word && count === 2) scene.setBackgroundColor(8)',
    '})'
].join('\n');
const result = await replay('inferred-text-comparisons', source, 24,
    {3: '+a', 5: '-a', 17: '+b', 19: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
