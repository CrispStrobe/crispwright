// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('fractional-image-pixels', `
scene.setBackgroundColor(1)
const art = image.create(7, 5)
art.fill(2)
const layer = sprites.create(art)
layer.setPosition(80, 60)
const cursor = sprites.create(img\`5\`)
cursor.setPosition(1.75, 2.25)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    layer.image.setPixel(cursor.x, cursor.y, 7)
    if (layer.image.getPixel(1.9, 2.9) == 7) scene.setBackgroundColor(6)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    art.setPixel(-0.9, -0.75, 5)
    art.setPixel(-1.25, 0.9, 4)
    if (art.getPixel(0, 0) == 5 && art.getPixel(-1.3, 0.5) == 0) scene.setBackgroundColor(8)
})
`.trim(), 12, {2: '+a', 3: '-a', 6: '+b', 7: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
