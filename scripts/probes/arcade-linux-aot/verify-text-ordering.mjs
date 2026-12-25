// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay(import.meta.url);
const source = [
    'let calls = 0',
    'function character(code: number): string {',
    '    calls += 1',
    '    return String.fromCharCode(code)',
    '}',
    'const words = ["Z", character(65633), "é"]',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    let joined = ""',
    '    for (const word of words) { joined = joined + word }',
    '    if (joined === "Zaé" && "Z".compare("a") === -1 && "a".compare("a") === 0 && "é".compare("a") === 1) {',
    '        scene.setBackgroundColor(7)',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (character(98) > character(97) && "x" < "xx" && "é" >= "\u00e9" && "Z" <= "a" && calls === 3) {',
    '        scene.setBackgroundColor(9)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('character-conversion-and-text-ordering', source, 15,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
const invalid = await buildArcadeProbe('const zero = String.fromCharCode(0)\ngame.splash(zero)',
    join(output, 'unrepresentable-character'), 'unrepresentable-character.ts', null, host);
const result = spawnSync(invalid.elfPath, ['--probe', invalid.work], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
    encoding: 'utf8',
    timeout: 5000
});
assert.ifError(result.error);
assert.equal(result.status, 1, result.stderr);
assert.match(result.stderr, /unrepresentable-character\.ts:1: Arcade character code must produce a supported non-NUL character/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({receipt, diagnostic: result.stderr.trim()}, null, 2) + '\n');
