// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = [
    'function description(text: string = null): string { return text }',
    'scene.setBackgroundColor(8)',
    'controller.left.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    game.splash("Nullable: " + description(), `Missing: ${description(undefined)}`)',
    '})'
].join('\n');

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('nullable-dialog-text', source, 33,
    {4: '+left', 5: '-left', 24: '+a', 25: '-a'}, [0, 5, 7, 12, 14, 17, 20, 22, 27, 29, 32]);
assert.ok(result.frames.some(frame => frame.dialog === 'splash'));
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
