// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
scene.setBackgroundColor(8)
let left = image.create(48, 34)
left.fill(2)
let right = image.create(48, 34)
right.fill(3)
let first = sprites.create(left, SpriteKind.Player)
first.setPosition(42, 44)
let second = sprites.create(right, SpriteKind.Player)
second.setPosition(116, 44)
let counter = 0
function nextNumber(): number {
    counter++
    return counter
}
function rightAligned(target: Image, text: string, rightEdge: number, small: boolean) {
    const x = rightEdge - text.length * 6
    target.print(text, x, 3, 0, small ? image.font5 : image.font8)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    rightAligned(left, "ABCDEF", 28, true)
    rightAligned(right, "ABCDEF", 28, false)
    left.print("Colors\\nRGB", -2, 17)
    right.print("Bottom", 28, 29, 5)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    left.print("Order", nextNumber(), nextNumber(), nextNumber(), image.font5)
    right.print("Hié", 2, 14, 10, image.font8)
    right.print("界", 5, 23, 6)
    if (counter == 3) scene.setBackgroundColor(6)
})
`;
assert.throws(() => lowerArcadeProbe(source.replace('image.font5 : image.font8', '5 : image.font8')),
    /conditional choice of SDK fonts/);
assert.throws(() => lowerArcadeProbe(source.replace('nextNumber(), image.font5',
    'nextNumber(), counter == 4 ? image.font5 : image.font8')), /effectful Image.print arguments/);

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('mutable-image-print', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 3, 5, 8, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
