// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-color-fade.mjs', {observeDialogPolls: true});
const pxt = name => JSON.stringify({
    name, files: ['main.ts'], dependencies: {
        device: '*', 'Color Fading': 'github:jwunderl/pxt-color#v0.2.3'
    }
});
const startup = 'scene.setBackgroundColor(2)\ncolor.setColor(2, 0x11aadd, 200)';
const triggered = 'scene.setBackgroundColor(2)\n' + [
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { color.setColor(2, 0x11aadd, 200) })',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => { color.setColor(2, 0x5522aa, 77) })'
].join('\n');

const results = {};
results.startup = await replay('fade-at-startup', startup, 15, {}, null,
    {'main.ts': startup, 'pxt.json': pxt('fade-at-startup')});
results.triggered = await replay('fade-replacement', triggered, 17,
    {4: '+a', 5: '-a', 8: '+b', 9: '-b'}, null,
    {'main.ts': triggered, 'pxt.json': pxt('fade-replacement')});
assert.equal(new Set(results.startup.frames.map(f => f.sha256)).size, 11);
assert.ok(new Set(results.triggered.frames.map(f => f.sha256)).size > 8);
await writeFile(join(output, 'receipt.json'), JSON.stringify(results, null, 2) + '\n');
