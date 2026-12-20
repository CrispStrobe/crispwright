// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_COLOR_SPEC} from './project.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = `
game.onShade(function () {
    screen.fillRect(0, 0, 40, 120, 1)
    screen.fillRect(40, 0, 40, 120, 2)
    screen.fillRect(80, 0, 40, 120, 3)
    screen.fillRect(120, 0, 40, 120, 4)
})
color.setPalette(color.Matte)
color.setPalette(color.hexArrayToPalette([0x102030, 0x224466, 0x88aa11]), 1, 2, 1)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    color.startFade(color.originalPalette, color.White, 177)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    color.startFadeFromCurrent(color.Poke, 72)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    color.startFade(color.hexArrayToPalette([0x000000, 0xaaff00]), color.hexArrayToPalette([0x000000, 0x440088]), 100)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setPalette(color.currentPalette(), 1, 2, 2)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, () => {
    color.startFade(color.Black, color.hexArrayToPalette([0xbeef00]), 60)
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'color-palettes', files: ['main.ts'], dependencies: {device: '*', 'Color Fading': ARCADE_COLOR_SPEC}
})};
const receipt = await replay('palette-copy-and-fade', source, 30, {
    3: '+a', 4: '-a', 7: '+b', 8: '-b', 15: '+left', 16: '-left', 23: '+right', 24: '-right', 26: '+down', 27: '-down'
}, null, files);
assert.ok(new Set(receipt.frames.map(frame => frame.sha256)).size > 10);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
