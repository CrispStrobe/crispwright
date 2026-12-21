// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_COLOR_SPEC, ARCADE_TIMERS_SPEC} from './project.mjs';
const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = `
scene.setBackgroundColor(1)
color.startFade(color.Arcade, color.Black, 640)
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    game.splash("Outer prompt")
})
timer.after(200, function () {
    color.startFade(color.White, color.Arcade, 440)
    color.pauseUntilFadeDone()
    scene.setBackgroundColor(7)
})
`;
const files = {
    'main.ts': source,
    'pxt.json': JSON.stringify({
        name: 'modal-palette',
        files: ['main.ts'],
        dependencies: {device: '*', 'Color Fading': ARCADE_COLOR_SPEC, Timers: ARCADE_TIMERS_SPEC}
    })
};
const events = {5: '+left', 6: '-left', 20: '+a', 21: '-a'};
// Both the first modal fade tick and the covered root's resumed ticks
// are included. The modal's observer settles after the root is restored.
const result = await replay('modal-palette', source, 70, events, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
