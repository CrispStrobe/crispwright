// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = `
scene.setBackgroundColor(8)
const art = img\`
    . 2 3 .
    5 6 7 9
    4 a b 2
    . c d .
\`
let actor = sprites.create(art, SpriteKind.Player)
actor.setPosition(40, 35)
const marker = sprites.create(img\`1\`, SpriteKind.Food)
marker.setPosition(55, 37)
actor.setScale(2, ScaleAnchor.TopLeft)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scaling.scaleToPercent(actor, 150, ScaleDirection.Horizontally, ScaleAnchor.Left)
    scaling.scaleByPercent(actor, -25, ScaleDirection.Vertically, ScaleAnchor.Top)
    actor.image.setPixel(1, 0, 10)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    scaling.scaleToPixels(actor, 13, ScaleDirection.Horizontally, ScaleAnchor.TopRight, true)
    actor.setImage(img\`
        9 2 8
        6 . 5
    \`)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    scaling.scaleByPixels(actor, 2, ScaleDirection.Vertically, ScaleAnchor.Bottom)
    actor.sx += 0.125
    actor.sy -= 0.25
    if (actor.width > 8 && actor.scale > 2) scene.setBackgroundColor(3)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, () => {
    actor.changeScale(-2, ScaleAnchor.Top)
    actor.scale = 1
    actor.setPosition(54, 37)
    if (actor.overlapsWith(marker)) scene.setBackgroundColor(5)
})
`;
const files = {'main.ts': source,
    'pxt.json': JSON.stringify({name: 'sprite-scaling-native', files: ['main.ts'],
        dependencies: {device: '*', 'sprite-scaling': '*'}})};
const {output, replay} = await createGameplayReplay('verify-sprite-scaling.mjs');
const scaling = await replay('fractional-scales-anchors-live-art-and-hit-testing', source, 21, {
    2: '+a', 3: '-a', 6: '+b', 7: '-b', 10: '+left', 11: '-left', 15: '+right', 16: '-right'
}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify({scaling}, null, 2) + '\n');
