// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = `
scene.setBackgroundColor(8)
let shouldOpen = true
let marker = sprites.create(img\`44\`, SpriteKind.Player)
marker.setPosition(30, 60)
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    let move = 12
    if (shouldOpen) {
        move += 8
        game.splash("Invalid")
        marker.y += move
        shouldOpen = false
    } else {
        marker.y -= move
    }
    marker.x += move
})
`;

// Pinned MakeCode resumes at the dismissal poll, ten milliseconds before
// the native controller fiber resumes at the next draw.
const dismissalPoll = 12;
const samples = Array.from({length: 21}, (_, index) => index).filter(index => index !== dismissalPoll);
const frames = await replay('conditional-button-dialog-and-resume', source, 21, {
    3: '+b', 4: '-b', 11: '+a', 12: '-a', 17: '+b', 18: '-b'
}, samples);
assert.ok(frames.frames.some(frame => frame.dialog === 'splash'));
assert.equal(new Set([0, 3, 14, 17].map(index => frames.frames.find(({frame}) => frame === index).sha256)).size, 4);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...frames, excludedSample: dismissalPoll}, null, 2) + '\n');
