// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('compound-motion-rates', `
const actor = sprites.create(img\`7777\`, SpriteKind.Player)
actor.setPosition(50, 50)
actor.ax = 20.25
actor.ay = 14.5
actor.fx = 12.5
actor.fy = 16.25

function replaceAcceleration(): number {
    actor.ax = 400
    return 125.5
}

controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    actor.ax += replaceAcceleration()
    actor.ay -= 4.25
    actor.fx += 14.75
    actor.fy -= 6.5
    if (actor.ax == 145.75 && actor.ay == 10.25 && actor.fx == 27.25 && actor.fy == 9.75) {
        scene.setBackgroundColor(8)
    } else {
        scene.setBackgroundColor(2)
    }
})
`, 28, {2: '+a', 3: '-a'});

await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
