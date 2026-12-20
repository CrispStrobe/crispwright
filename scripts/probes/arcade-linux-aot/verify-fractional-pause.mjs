// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('fractional-pause-and-overlap', `
let x = 1
let y = 1
const period = 26.5
const player = sprites.create(img\`55\`, SpriteKind.Player)
const enemy = sprites.create(img\`77\`, SpriteKind.Enemy)
player.setPosition(30, 50)
enemy.setPosition(80, 50)
game.onPaint(() => {
    screen.fillRect(0, 0, x, 12, 8)
    screen.fillRect(0, 20, y, 12, 6)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, (actor, target) => {
    y += 7
    pause(period * 1.5)
    y += 11
    actor.setPosition(30, 50)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { player.setPosition(80, 50) })
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    x += 3
    pause(50.9)
    x += 7
})
pause(39.9)
x += 14
pause(60.2)
x += 20
`.trim(), 21, {8: '+a', 9: '-a', 13: '+b', 14: '-b', 17: '+a', 18: '-a'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
