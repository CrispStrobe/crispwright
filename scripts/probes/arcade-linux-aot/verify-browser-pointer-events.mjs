// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = `
scene.setBackgroundColor(1)
let cursor = sprites.create(img\`4\`, SpriteKind.Player)
cursor.setPosition(0, 0)
browserEvents.setCursorVisible(false)
browserEvents.onMouseMove((x, y) => {
    cursor.setPosition(x, y)
})
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, (x, y) => {
    if (browserEvents.MouseLeft.isPressed()) scene.setBackgroundColor(6)
    cursor.setPosition(x, y)
})
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Released, (x, y) => {
    if (!browserEvents.MouseLeft.isPressed()) scene.setBackgroundColor(2)
    cursor.setPosition(x, y)
})
browserEvents.MouseRight.onEvent(browserEvents.MouseButtonEvent.Pressed, () => {
    if (browserEvents.MouseRight.isPressed()) scene.setBackgroundColor(7)
    cursor.setPosition(browserEvents.mouseX(), browserEvents.mouseY())
})
browserEvents.onEvent(browserEvents.Event.PointerEnter, () => {
    scene.setBackgroundColor(5)
})
browserEvents.onEvent(browserEvents.Event.PointerLeave, () => {
    scene.setBackgroundColor(9)
})
browserEvents.onWheel((dx, dy, dz) => {
    if (dx == browserEvents.wheelDx() && dy == browserEvents.wheelDy() && dz == browserEvents.wheelDz()) {
        cursor.setPosition(80 + dx / 10, 60 + dy / 10)
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'browser-pointer-events', files: ['main.ts'], dependencies: {device: '*', 'browser-events': '*'}
})};
const vertical = process.env.BW_ARCADE_POINTER_LETTERBOX === 'vertical';
const viewport = vertical ? [320, 320] : [400, 240];
const move = (x, y) => [2 * x + (vertical ? 0 : 40), 2 * y + (vertical ? 40 : 0)].join(',');
const {output, replay} = await createGameplayReplay('verify-browser-pointer-events.mjs', {viewport});
const result = await replay('browser-pointer-events-letterbox-buttons-wheel', source, 18, {
    2: 'pointer-move=' + move(24, 32),
    4: 'pointer-down=1,' + move(32, 36),
    6: 'pointer-up=1,' + move(36, 40),
    8: 'pointer-down=3,' + move(40, 44),
    9: 'pointer-up=3,' + move(40, 44),
    10: 'pointer-wheel=1,2',
    11: 'pointer-wheel=3,3',
    13: 'pointer-wheel=-2,-1',
    15: 'pointer-move=' + move(-5, 44),
    16: 'pointer-move=' + move(80, 44)
}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, viewport}, null, 2) + '\n');
