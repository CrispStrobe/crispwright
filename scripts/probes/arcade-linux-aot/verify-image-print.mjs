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
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('mutable-image-print', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 3, 5, 8, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);
const evaluation = await replay('image-font-argument-order', `
scene.setBackgroundColor(8)
let order = 0
let art = image.create(80, 56)
art.fill(2)
let marker = sprites.create(art, SpriteKind.Player)
marker.setPosition(80, 60)
function target(): Image { order = order * 10 + 1; return art }
function label(): string { order = order * 10 + 2; return "TEST" }
function x(): number { order = order * 10 + 3; return 3 }
function y(): number { order = order * 10 + 4; return 5 }
function color(): number { order = order * 10 + 5; return 7 }
function small(): boolean { order = order * 10 + 6; return true }
function choice(): boolean { order = order * 10 + 7; return false }
function unselected(): boolean { order = 0; return true }
function useOffset(): boolean { order = order * 10 + 7; return true }
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    target().print(label(), x(), y(), color(),
        (small() ? (choice() ? image.font8 : image.font5) : (unselected() ? image.font5 : image.font8)))
    if (order === 6712345) scene.setBackgroundColor(7)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    order = 0
    target().print(label(), x() + 28, y(), color(), image.font8)
    if (order === 12345) scene.setBackgroundColor(9)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    order = 0
    target().print(label(), x(), y() + 25)
    if (order === 1234) scene.setBackgroundColor(5)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, () => {
    order = 0
    target().print(label(), useOffset() ? x() + 28 : x(), y() + 25, color(),
        small() ? image.font5 : image.font8)
    if (order === 7361245) scene.setBackgroundColor(6)
})
`, 22, {3: '+a', 5: '-a', 8: '+b', 10: '-b', 12: '+left', 14: '-left', 17: '+right', 19: '-right'},
[0, 3, 5, 8, 12, 16, 17, 21]);
assert.equal(new Set(evaluation.frames.map(frame => frame.sha256)).size, 5);
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, evaluation}, null, 2) + '\n');
