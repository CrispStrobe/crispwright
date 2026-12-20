// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay(import.meta.url);
const fixture = [
    'class Channel {',
    '    data: Buffer',
    '    constructor(enabled: boolean) {',
    '        if (enabled) this.data = control.createBuffer(2)',
    '    }',
    '    isReady(): boolean { return this.data !== undefined }',
    '}',
    'const pending = new Channel(false)',
    'const active = new Channel(true)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const alias: Buffer = active.data',
    '    alias[0] = 42',
    '    pending.data = control.createBuffer(1)',
    '    pending.data[0] = 8',
    '    if (pending.data[0] === 8 && active.data[0] === 42 && alias.length === 2) {',
    '        scene.setBackgroundColor(7)',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (!pending.isReady() && active.isReady()) scene.setBackgroundColor(5)',
    '})'
].join('\n');

const replayReceipt = await replay('uninitialized-buffer-fields', fixture, 14,
    {3: '+b', 5: '-b', 7: '+a', 9: '-a'});

const diagnostics = [];
for (const [name, expression] of Object.entries({
    index: 'pending.data[0]',
    length: 'pending.data.length'
})) {
    const source = fixture + '\ninfo.setScore(' + expression + ')';
    const build = await buildArcadeProbe(source, join(output, name), name + '.ts', null, host);
    const result = spawnSync(build.elfPath, ['--probe', build.work], {
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
        encoding: 'utf8',
        timeout: 5000
    });
    assert.ifError(result.error);
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /Cannot read or write an uninitialized Arcade Buffer/);
    diagnostics.push({name, message: result.stderr.trim()});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({replayReceipt, diagnostics}, null, 2) + '\n');
