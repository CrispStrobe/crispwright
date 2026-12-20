// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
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
const receipts = {fixture: result};
if (process.env.BW_ARCADE_DUCKIE_FILES) {
    const files = JSON.parse(await readFile(process.env.BW_ARCADE_DUCKIE_FILES, 'utf8'));
    const canonicalFiles = Object.fromEntries(Object.keys(files).sort().map(key => [key, files[key]]));
    assert.equal(createHash('sha256').update(JSON.stringify(canonicalFiles)).digest('hex'),
        '78c12cdcc3516196dd2a3f76916e72e88d8519c94daae0c25d8168c2cf8db536');
    receipts.duckie = await replay('duckie-exact', files['main.ts'], 21,
        {1: '+a', 2: '-a', 6: '+right', 16: '-right'}, null, files);
    receipts.duckieFirstSpawn = await replay('duckie-first-spawn', files['main.ts'], 90,
        {1: '+a', 2: '-a', 34: '+a', 35: '-a', 67: '+a', 68: '-a'}, null, files);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipts, null, 2) + '\n');
