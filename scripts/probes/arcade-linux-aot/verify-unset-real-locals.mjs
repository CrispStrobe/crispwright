// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay(import.meta.url);
const source = [
    'const marker = sprites.create(img`3`, SpriteKind.Player)',
    'marker.setPosition(6, 6)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    let squared: number',
    '    let radius: number',
    '    for (let k = 0; k < 2; k++) {',
    '        squared = Math.pow(k + 1.5, 2)',
    '        radius = Math.sqrt(squared)',
    '    }',
    '    const unset = radius === undefined',
    '    const prior = radius++',
    '    radius += 1.25',
    '    if (!unset && prior === 2.5 && radius === 4.75 && squared === 6.25) {',
    '        marker.setPosition(10 * radius, 32)',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('unset-real-locals', source, 13, {3: '+a', 5: '-a'});
const before = await readFile(join(output, 'unset-real-locals', 'frame-0.rgb'));
const after = await readFile(join(output, 'unset-real-locals', 'frame-10.rgb'));
assert.notDeepEqual(before.subarray(0, 3), after.subarray(0, 3), 'The fractional local must preserve its value through assignment and increment.');

const guard = source.replace('    for (let k = 0; k < 2; k++) {', '    radius++\n    for (let k = 0; k < 2; k++) {');
const build = await buildArcadeProbe(guard, join(output, 'early-read'), 'early-real-read.ts', null, host);
const probe = spawnSync(build.elfPath, ['--probe', build.work, '+a@20'], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000
});
assert.notEqual(probe.status, 0);
assert.match(probe.stderr, /early-real-read\.ts:7: Read an undefined Arcade scalar value/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...receipt, earlyRead: probe.stderr.trim()}, null, 2) + '\n');
