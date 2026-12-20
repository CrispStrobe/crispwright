// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('typed-real-number-lists', `
scene.setBackgroundColor(1)
let positions: number[] = [1, 2]
const alias = positions
const integers: number[] = [3, 5]
const cursor = sprites.create(img\`55\`)
cursor.setPosition(20.75, 38)
const step = 0.25
alias.push(cursor.x)
let carried = 0
carried = positions[2] + step
if (carried === 21 && integers.indexOf(5) === 1) scene.setBackgroundColor(8)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias[0] = carried - 0.5
    alias.removeAt(-2)
    const ignoredNegative = alias.length === 3
    alias.removeAt(1)
    positions.removeAt(90)
    if (ignoredNegative && positions.indexOf(20.5) === 0 && positions[1] > 20.5) scene.setBackgroundColor(6)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    positions = [0.125]
    const first = alias.shift()
    const sample = positions[0]
    if (first === 20.5 && alias.length === 1 && sample === 0.125) scene.setBackgroundColor(7)
})
`.trim(), 12, {2: '+a', 3: '-a', 7: '+b', 8: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
