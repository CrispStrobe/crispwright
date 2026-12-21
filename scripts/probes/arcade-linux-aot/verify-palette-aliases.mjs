// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_COLOR_SPEC} from './project.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = `
let active: color.Palette = color.hexArrayToPalette([0, 0x203040, 0xc03050])
const alias = active
color.setPalette(active)
game.onShade(function () {
    screen.fillRect(0, 0, 80, 120, 1)
    screen.fillRect(80, 0, 80, 120, 2)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.setColor(1, 0xabcdef)
    active.setColor(7, 0x111111)
    if (active.color(1) === 0xabcdef && alias.color(7) === -1 && active.length === 3) {
        color.setPalette(active)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const local = color.currentPalette()
    active = color.hexArrayToPalette([0, 0x777777, 0x00ff00])
    active.setColor(1, alias.color(1))
    color.setPalette(local)
    color.startFade(alias, active, 120)
    alias.setColor(1, 0x555555)
    active.setColor(2, 0x0000ff)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setPalette(alias, 1, 1, 1)
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'palette-aliases', files: ['main.ts'], dependencies: {device: '*', 'Color Fading': ARCADE_COLOR_SPEC}
})};
const receipt = await replay('mutable-palette-aliases', source, 24, {
    3: '+a', 4: '-a', 7: '+b', 8: '-b', 18: '+left', 19: '-left'
}, null, files);
assert.ok(new Set(receipt.frames.map(frame => frame.sha256)).size > 5);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
