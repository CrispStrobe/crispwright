// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
let primary = 1
let removed = 1
let kept = 1
let qRepeats = 1
let rRepeats = 1

function primaryHandler() {
    primary += 3
}
function removeSelf() {
    removed += 4
    browserEvents.Q.removeEventListener(browserEvents.KeyEvent.Pressed, removeSelf)
}
function keepListener() {
    kept += 2
}

browserEvents.setKeyboardRepeatDefault(100, 100)
browserEvents.Q.repeatDelay = 40
browserEvents.Q.repeatInterval = 60
browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, primaryHandler)
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, removeSelf)
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, keepListener)
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, removeSelf)
browserEvents.Q.removeEventListener(browserEvents.KeyEvent.Pressed, primaryHandler)
browserEvents.Q.onEvent(browserEvents.KeyEvent.Repeat, function () { qRepeats += 2 })
browserEvents.R.onEvent(browserEvents.KeyEvent.Repeat, function () { rRepeats += 2 })
browserEvents.Q.onEvent(browserEvents.KeyEvent.Released, function () {
    browserEvents.Q.repeatDelay = undefined
    browserEvents.Q.repeatInterval = undefined
})
game.onPaint(function () {
    screen.fillRect(0, 0, primary, 8, 2)
    screen.fillRect(0, 10, removed, 8, 3)
    screen.fillRect(0, 20, kept, 8, 5)
    screen.fillRect(0, 30, qRepeats, 8, 7)
    screen.fillRect(0, 40, rRepeats, 8, 8)
})
`;
const name = 'browser-key-settings';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', 'browser-events': '*'}
})};
const result = await replay(name, source, 33, {
    2: 'browser-key-down=81',
    3: 'browser-key-down=82',
    14: 'browser-key-up=81',
    15: 'browser-key-up=82',
    19: 'browser-key-down=81',
    30: 'browser-key-up=81'
}, null, files);
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 6);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
