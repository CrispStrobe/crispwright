// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
const palette = control.createBuffer(16)
for (let color = 0; color < palette.length; color++) {
    palette[color] = (color + 15) % 16
}
function band(x: number, y: number, width: number) {
    screen.mapRect(x, y, width, 1, palette)
}
class Light {
    x: number
    constructor(x: number) {
        this.x = x
    }
    shade(camera: number) {
        const left = this.x - camera
        let width = 8
        for (let row = 10; row < 14; row++) {
            const jitter = randint(0, 3)
            if (jitter) {
                width += 1
            }
            band(left + jitter, row, width)
        }
        while (width > 6) {
            screen.fillRect(left + width, 16, 1, 2, 4)
            width--
        }
    }
}
const first = new Light(53)
const second = new Light(57)
let hero = sprites.create(img\`77\`, SpriteKind.Player)
hero.setPosition(86, 60)
scene.cameraFollowSprite(hero)
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    hero.x += 8
})
game.onPaint(function () {
    screen.fill(7)
})
game.onShade(function () {
    first.shade(game.currentScene().camera.offsetX)
    second.shade(game.currentScene().camera.offsetX)
})
`;

assert.throws(() => lowerArcadeProbe(source + '\nfirst.shade(0)'), /Call this Arcade paint helper only/);
assert.throws(() => lowerArcadeProbe(source.replace('let width = 8', 'pause(100)\n        let width = 8')),
    /Use a void Arcade paint helper that completes without waiting/);
assert.throws(() => lowerArcadeProbe(source.replace('width--', 'hero.x = 8')),
    /Assign only local values in an Arcade paint helper/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('paint-helpers', source, 12, {3: '+right', 5: '-right', 8: '+right', 10: '-right'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
