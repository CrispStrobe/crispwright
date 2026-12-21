// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = `
function reading(dimension: number) {
    return controller.acceleration(dimension)
}

let horizontal = sprites.create(img\`4\`, SpriteKind.Player)
let vertical = sprites.create(img\`5\`, SpriteKind.Player)
let depth = sprites.create(img\`6\`, SpriteKind.Player)
let magnitude = sprites.create(img\`7\`, SpriteKind.Player)
// Encode the full signed reading in the sprite's two coordinates.
function place(sprite: Sprite, sample: number, x: number, y: number) {
    sprite.setPosition(x + Math.floor(sample / 16), y + (sample + 2048) % 16)
}
function updateReadings() {
    place(horizontal, reading(ControllerDimension.X), 80, 10)
    place(vertical, reading(ControllerDimension.Y), 80, 35)
    place(depth, reading(ControllerDimension.Z), 80, 60)
    place(magnitude, reading(ControllerDimension.Strength), 0, 85)
}
updateReadings()
game.onUpdate(updateReadings)
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'controller-acceleration', files: ['main.ts'], dependencies: {device: '*', controller: '*'}
})};

// Supply pointer positions in the scaled, letterboxed native SDL window.
const {output, replay} = await createGameplayReplay('verify-controller-acceleration.mjs', {viewport: [400, 240]});
const result = await replay('controller-acceleration', source, 76, {
    2: 'pointer-move=120,60',
    4: 'pointer-down=1,200,120',
    5: 'pointer-up=1,200,120',
    6: 'pointer-move=280,180',
    8: 'pointer-move=60,20',
    10: 'pointer-move=200,120',
    12: 'pointer-move=120,60',
    14: 'pointer-move=30,60'
}, [0, 3, 5, 7, 9, 11, 13, 18, 30, 75], files);
const [rest, negative, afterClick, positive, corner, center, beforeLeave, decay, laterDecay, settled] =
    result.frames.map(frame => frame.sha256);
assert.notEqual(negative, rest);
assert.equal(afterClick, negative);
assert.notEqual(positive, negative);
assert.notEqual(corner, positive);
assert.equal(center, rest);
assert.equal(beforeLeave, negative);
assert.notEqual(decay, beforeLeave);
assert.notEqual(laterDecay, decay);
assert.equal(settled, rest);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
