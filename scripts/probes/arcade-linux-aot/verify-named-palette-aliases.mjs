// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_COLOR_SPEC} from './project.mjs';

const {host, output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = `
const first = color.Black
const untouched = color.White
color.setPalette(first)
game.onShade(function () {
    screen.fillRect(0, 0, 80, 120, 1)
    screen.fillRect(80, 0, 80, 120, 2)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (color.Black.color(1) === first.color(1) && color.Black.length === 16 &&
            untouched.color(1) === 0xffffff) {
        color.setPalette(untouched)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    let second = color.Black
    color.startFade(untouched, second, 120)
    second = color.hexArrayToPalette([0, 0xabcdef])
    second.setColor(1, 0x888888)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setPalette(color.White, 2, 1, 2)
})
`;
const filesFor = source => ({'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'named-palette-aliases', files: ['main.ts'], dependencies: {device: '*', 'Color Fading': ARCADE_COLOR_SPEC}
})});
const receipt = await replay('named-palette-aliases', source, 24, {
    3: '+a', 4: '-a', 7: '+b', 8: '-b', 18: '+left', 19: '-left'
}, null, filesFor(source));
assert.ok(new Set(receipt.frames.map(frame => frame.sha256)).size > 5);

const faultSource = `const preset = color.Black
let alias = color.hexArrayToPalette([0, 0xffffff])
alias = preset
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.setColor(1, 0xabcdef)
})
`;
const files = filesFor(faultSource);
const native = await buildArcadeProbe(faultSource, join(output, 'readonly-preset'), 'readonly-preset.ts', files, host);
const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};
const run = args => spawnSync(native.elfPath, ['--probe', native.work, ...args], {env, encoding: 'utf8', timeout: 5000});
assert.equal(run(['wait=200']).status, 0);
const trigger = run(['a', 'wait=200']);
assert.equal(trigger.status, 1);
assert.match(trigger.stderr, /readonly-preset\.ts:5: Writing to read only buffer\./);
const pxt = {};
await recordOriginal(faultSource, [{name: 'idle', edgesAt: () => []},
    {name: 'trigger', edgesAt: sample => sample === 2 ? [{button: 'A', down: true}] : []}],
{files, seconds: 0.3, fps: 100}, (phase, result) => {
    assert.equal(result.status, phase === 'idle' ? 'ok' : 'error', JSON.stringify(result).slice(0, 640));
    if (phase === 'trigger') assert.equal(result.error, 'Writing to read only buffer.');
    pxt[phase] = {status: result.status, error: result.error};
});
await writeFile(join(output, 'receipt.json'), JSON.stringify({receipt, pxt, native: trigger.stderr.trim()}, null, 2) + '\n');
