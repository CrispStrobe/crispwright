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
const filesFor = (source, palette) => ({'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'original-palette', files: ['main.ts'], dependencies: {device: '*', 'Color Fading': ARCADE_COLOR_SPEC},
    ...(palette && {palette})
})});
const customPalette = ['#000000', '#11aabb', '#223344', '#ccaa33', '#ff8135', '#fff609', '#249ca3', '#78dc52',
    '#003fad', '#87f2ff', '#8e2ec4', '#a4839f', '#5c406c', '#e5cdc4', '#91463d', '#000000'];

function makeSource (firstColor) {
    return `
const original = color.originalPalette
let alias = original
scene.setBackgroundColor(1)
color.setPalette(color.White)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (original.length === 16 && color.originalPalette.color(1) === ${firstColor}) {
        color.startFade(color.White, alias, 120)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    alias = color.hexArrayToPalette([0, 0x884466])
    alias.setColor(1, 0x663311)
    color.setPalette(alias, 1, 1, 1)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setPalette(original, 1, 1, 1)
})
`;
}
const receipt = {};
for (const [name, firstColor, palette] of [['default', 0xffffff], ['custom', 0x11aabb, customPalette]]) {
    const source = makeSource(firstColor);
    receipt[name] = await replay('original-' + name, source, 24, {
        3: '+a', 4: '-a', 12: '+b', 13: '-b', 19: '+left', 20: '-left'
    }, null, filesFor(source, palette));
}
assert.ok(new Set(receipt.custom.frames.map(frame => frame.sha256)).size > 5);

const faultSource = `const original = color.originalPalette
const alias = original
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.setColor(1, 0xabcdef)
})
`;
const files = filesFor(faultSource);
await recordOriginal(faultSource, [{name: 'read-only', edgesAt: sample =>
    sample === 2 ? [{button: 'A', down: true}] : []}], {files, seconds: 0.3, fps: 100}, (_phase, result) => {
    assert.equal(result.status, 'error');
    assert.equal(result.error, 'Writing to read only buffer.');
    receipt.pxtFault = result.error;
});
const native = await buildArcadeProbe(faultSource, join(output, 'original-readonly'), 'original-readonly.ts', files, host);
const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};
const trigger = spawnSync(native.elfPath, ['--probe', native.work, 'a', 'wait=200'], {env, encoding: 'utf8', timeout: 5000});
assert.equal(trigger.status, 1);
assert.match(trigger.stderr, /original-readonly\.ts:4: Writing to read only buffer\./);
receipt.nativeFault = trigger.stderr.trim();
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
