// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = `
scene.setBackgroundColor(1)
let cursor = sprites.create(img\`44\`, SpriteKind.Player)
cursor.setPosition(20, 20)
let witness = sprites.create(img\`88\`, SpriteKind.Player)
witness.setPosition(20, 20)

function pressed() {
    cursor.x += 3
}
function listener() {
    witness.y += 5
}
browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, pressed)
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, listener)
browserEvents.Q.onEvent(browserEvents.KeyEvent.Repeat, function () { witness.x += 2 })
browserEvents.Q.onEvent(browserEvents.KeyEvent.Released, function () { cursor.y += 4 })
browserEvents.Q.repeatDelay = 80
browserEvents.Q.repeatInterval = 60
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, function () {
    witness.y += 3
})
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Released, function () {
    cursor.x += 6
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    game.splash("Pause")
})
`;
const name = 'browser-modal-input';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', 'browser-events': '*'}
})};
const frameCount = 43;
const edges = {
    2: 'browser-key-down=81',
    3: 'pointer-down=1,25,25',
    5: '+left',
    6: '-left',
    10: 'pointer-up=1,26,26',
    17: 'browser-key-up=81',
    20: '+a',
    23: '-a',
    30: 'browser-key-down=81',
    31: 'pointer-down=1,28,28',
    33: 'pointer-up=1,30,30',
    40: 'browser-key-up=81'
};
// The pinned parent frame worker restores later than the native one.
// Compare the input barrier while covered and the retained listeners after
// both scenes restore. The dismissal interval has a separate timing gap.
const samples = Array.from({length: frameCount}, (_, frame) => frame).filter(frame => frame < 20 || frame > 26);
const result = await replay(name, source, frameCount, edges, samples, files);
assert.ok(result.frames.some(frame => frame.dialog));
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges, skippedDismissalFrames: [20, 21, 22, 23, 24, 25, 26]}, null, 2) + '\n');
