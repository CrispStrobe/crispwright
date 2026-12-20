// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay(import.meta.url);
const fixture = [
    'class Counter {',
    '    reading: number',
    '    constructor(enabled: boolean) {',
    '        if (enabled) { this.reading = 0 }',
    '    }',
    '    hasReading(): boolean { return this.reading !== undefined }',
    '}',
    'const pending = new Counter(false)',
    'const ready = new Counter(true)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const alias: Counter = pending',
    '    alias.reading = 3',
    '    if (pending.reading === 3 && ready.reading === 0) scene.setBackgroundColor(5)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (pending.reading === undefined && ready.hasReading()) scene.setBackgroundColor(7)',
    '    if (pending.hasReading()) {',
    '        pending.reading = undefined',
    '        if (!pending.hasReading() && ready.reading === 0) scene.setBackgroundColor(4)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('unset-number-fields', fixture, 18,
    {3: '+b', 5: '-b', 7: '+a', 9: '-a', 12: '+b', 14: '-b'});
const broken = fixture + '\ninfo.setScore(pending.reading)';
const build = await buildArcadeProbe(broken, join(output, 'unset-read'), 'unset-read.ts', null, host);
const failed = spawnSync(build.elfPath, ['--probe', build.work], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
    encoding: 'utf8',
    timeout: 5000
});
assert.ifError(failed.error);
assert.equal(failed.status, 1, failed.stderr);
assert.match(failed.stderr, /unset-read\.ts:23:.*index/i);
await writeFile(join(output, 'receipt.json'), JSON.stringify({receipt, diagnostic: failed.stderr.trim()}, null, 2) + '\n');
