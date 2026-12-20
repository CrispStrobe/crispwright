// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('fractional-class-centers-and-image-circles', `
namespace Shapes {
    export class Center {
        x: number = 0
        mirror: number = 0
        constructor(diameter: number) {
            this.x = diameter / 2
            this.mirror = this.x + 1
        }
        get projected(): number { return this.mirror }
    }
}
const odd = new Shapes.Center(15)
const even = new Shapes.Center(16)
const alias = odd
const pixels = image.create(20, 20)
const actor = sprites.create(pixels)
actor.setPosition(70, 50)
pixels.drawCircle(alias.x, alias.projected, 5, 6)
pixels.fillCircle(even.x, even.projected + 3, 5, 9)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.x = -3 / 2
    if (odd.x == -1.5 && even.x == 8) {
        pixels.drawCircle(alias.x, 3.5, 6, 8)
        pixels.fillCircle(alias.x, 15.5, 5, 7)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    pixels.drawCircle(2, 2, 0, 3)
    pixels.fillCircle(4, 4, 0, 3)
    pixels.drawCircle(3, 3, -1, 3)
    pixels.fillCircle(3, 3, -1, 3)
})
`.trim(), 12, {2: '+a', 3: '-a', 6: '+b', 7: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
