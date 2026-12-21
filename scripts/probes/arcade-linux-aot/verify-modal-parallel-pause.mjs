// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = `
scene.setBackgroundColor(2)
let marker = sprites.create(img\`7\`, SpriteKind.Player)
marker.setPosition(20, 20)
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    game.splash("Outer prompt")
})
control.runInParallel(function () {
    pause(200)
    scene.setBackgroundColor(7)
    marker.x += 8
    pause(80)
    scene.setBackgroundColor(9)
    marker.x += 5
})
`;
const edges = {5: '+left', 6: '-left', 20: '+a', 21: '-a'};
const result = await replay('modal-parallel-pause', source, 36, edges);
const modal = result.frames.filter(frame => frame.dialog);
assert.ok(new Set(modal.map(frame => frame.sha256)).size >= 3);
assert.equal(result.frames.at(-1).dialog, undefined);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
