// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('controller-menu', `
let x = 1
let y = 1
let held = 1
game.onPaint(() => {
    screen.fillRect(0, 0, x, 12, 8)
    screen.fillRect(0, 20, y, 12, 6)
    screen.fillRect(0, 40, held, 12, 5)
})
game.onUpdate(() => {
    if (controller.menu.isPressed()) held = 30
    else held = 1
})
controller.menu.onEvent(ControllerButtonEvent.Pressed, () => {
    if (controller.menu.isPressed()) x += 10
})
controller.menu.onEvent(ControllerButtonEvent.Released, () => {
    if (!controller.menu.isPressed()) y += 14
})
controller.menu.onEvent(ControllerButtonEvent.Repeated, () => { x += 5 })
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { y += 35 })
`.trim(), 47, {
    2: '+menu', 35: '-menu',
    38: 'pad1:+menu', 40: 'pad1:-menu',
    42: '+b', 44: '-b'
});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
