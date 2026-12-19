// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
let x = 1
let y = 1
let wild = 1
browserEvents.setKeyboardRepeatDefault(100, 40)
browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () { x = 120 })
browserEvents.Q.addEventListener(browserEvents.KeyEvent.Pressed, function () { x += 2 })
browserEvents.Q.onEvent(browserEvents.KeyEvent.Pressed, function () { x = 10 })
browserEvents.Q.onEvent(browserEvents.KeyEvent.Repeat, function () { x += 3 })
browserEvents.Q.onEvent(browserEvents.KeyEvent.Released, function () { x = 5 })
browserEvents.Any.onEvent(browserEvents.KeyEvent.Pressed, function () { wild += 2 })
browserEvents.Any.onEvent(browserEvents.KeyEvent.Released, function () { wild += 1 })
browserEvents.ArrowLeft.onEvent(browserEvents.KeyEvent.Pressed, function () { y += 3 })
controller.left.onEvent(ControllerButtonEvent.Pressed, function () { y += 7 })
game.onPaint(function () {
    if (browserEvents.Q.isPressed()) screen.fillRect(0, 0, x, 12, 8)
    if (browserEvents.Any.isPressed()) screen.fillRect(0, 15, wild, 12, 4)
    screen.fillRect(0, 45, x, 12, 3)
    screen.fillRect(0, 60, y, 12, 7)
    screen.fillRect(0, 75, wild, 12, 2)
})
`.trim();
const name = 'browser-keyboard';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', 'browser-events': '*'}
})};
const result = await replay(name, source, 24, {
    2: 'browser-key-down=81',
    7: 'browser-key-down=37',
    9: 'browser-key-up=37',
    18: 'browser-key-up=81'
}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');

