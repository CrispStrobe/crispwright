// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('fractional-gravity-and-acceleration', `
scene.setBackgroundColor(1)
const pixelsToMeters = 30
const drag = -0.5
let gravity = 0
let boost: number = 0
gravity = 9.81 * pixelsToMeters
boost -= 2.25
const actor = sprites.create(img\`55\`)
actor.setPosition(70, 38)
actor.ay = gravity
actor.fx = drag
if (actor.ay > 294 && actor.ay < 295 && actor.fx == 0) scene.setBackgroundColor(8)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    let localDrag: number = 2
    localDrag *= 0.75
    actor.fx = localDrag
    actor.vy = boost
    actor.vx = 20
    if (actor.fx == 1.5) scene.setBackgroundColor(7)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    gravity *= -0.5
    actor.ay = gravity
})
`.trim(), 18, {5: '+a', 6: '-a', 11: '+b', 12: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
