// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = [
    'let order = 0',
    'function text() { order = order * 10 + 1; return "A😀é" }',
    'function index(): number { order = order * 10 + 2; return 3.8 }',
    'function length(value: string) { return value.length }',
    'function character(value: string, offset: number) { return value.charAt(offset) }',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const result = text().charAt(index())',
    '    if (result === "é" && order === 12 && length("A😀é") === 4 && length("") === 0) {',
    '        scene.setBackgroundColor(7)',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const emoji = "A😀é"',
    '    if (character(emoji, -0.75) === "A" && emoji.charAt(2 ** 32) === "" &&',
    '        emoji.charAt(1).length === 1 && emoji.charAt(1).charCodeAt(0) === 55357 &&',
    '        emoji.charCodeAt(2.5) === 56832 && emoji.charAt(2) === "\\uDE00" &&',
    '        emoji.charCodeAt(-0.75) === 0 && emoji.charCodeAt(4) === 0) {',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})'
].join('\n');

const {output, replay, host} = await createGameplayReplay(import.meta.url);
const result = await replay('utf16-indexing', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 4, 9, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);

for (const [label, operation, value] of [
    ['null-length', 'text.length', 'null'],
    ['undefined-index', 'text.charAt(0).length', 'undefined']
]) {
    const source = `function size(text: string): number { return ${operation} }\ninfo.setScore(size(${value}))`;
    const build = await buildArcadeProbe(source, join(output, label), label + '.ts', null, host);
    const run = spawnSync(build.elfPath, ['--probe', build.work], {
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000
    });
    assert.equal(run.status, 1);
    assert.match(run.stderr, /Expected an Arcade string receiver/);
    let pxt;
    await recordOriginal(source, [{name: label, edgesAt: () => []}],
        {seconds: 0.1, fps: 100}, (_name, sample) => { pxt = sample; });
    assert.equal(pxt.status, 'error');
    assert.match(pxt.error, /Expected type string but received type/);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, missingReceiverChecks: 2}, null, 2) + '\n');
