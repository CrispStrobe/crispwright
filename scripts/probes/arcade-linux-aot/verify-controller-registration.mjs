// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
let x = 1
let y = 1
game.onPaint(() => {
    screen.fillRect(0, 0, x, 12, 8)
    screen.fillRect(0, 20, y, 12, 6)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { x = 12 })
mp.onButtonEvent(mp.MultiplayerButton.B, ControllerButtonEvent.Pressed, player => {
    y = 18 + mp.getPlayerProperty(player, mp.PlayerProperty.Index)
})
pause(100)
mp.onButtonEvent(mp.MultiplayerButton.A, ControllerButtonEvent.Pressed, player => {
    x = 35 + mp.getPlayerProperty(player, mp.PlayerProperty.Index)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { y = 50 })
pause(100)
mp.onButtonEvent(mp.MultiplayerButton.A, ControllerButtonEvent.Pressed, player => {
    x = 70 + mp.getPlayerProperty(player, mp.PlayerProperty.Index)
})
mp.onButtonEvent(mp.MultiplayerButton.B, ControllerButtonEvent.Pressed, player => {
    y = 80 + mp.getPlayerProperty(player, mp.PlayerProperty.Index)
})
`.trim();
const name = 'controller-registration-order';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', multiplayer: '*'}
})};
const result = await replay(name, source, 26, {
    2: '+a', 3: '-a', 4: '+b', 5: '-b',
    7: '+a', 8: '-a', 9: '+b', 10: '-b',
    13: '+a', 14: '-a', 15: '+b', 16: '-b',
    18: 'pad2:+b', 19: 'pad2:-b', 21: 'pad2:+a', 22: 'pad2:-a'
}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
