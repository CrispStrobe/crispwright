// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay('verify-optional-procedures.mjs');
const source = `
scene.setBackgroundColor(8)
const initial = scene.backgroundImage()
function drawOptional(pic?: Image, force?: boolean) {
    const target = pic || scene.backgroundImage()
    if (force) {
        target.fillRect(0, 0, target.width, target.height, 7)
    } else if (force === false) {
        target.fillRect(0, 0, target.width, target.height, 5)
    } else if (force === undefined) {
        target.fillRect(0, 0, target.width, target.height, 6)
    }
}
function drawWithDefaults(ink: number = 4, pic: Image = null) {
    const target = pic || scene.backgroundImage()
    target.fillRect(0, 0, target.width, target.height, ink)
}
drawOptional()
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const replacement = image.create(80, 60)
    scene.setBackgroundImage(replacement)
    drawOptional(null, false)
    initial.fill(9)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.setBackgroundImage(null)
    drawWithDefaults()
    drawOptional(initial, true)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.setBackgroundImage(initial)
    drawOptional(undefined, undefined)
})
`;
const procedures = await replay('optional-arguments-and-live-backdrop', source, 15, {
    2: '+a', 3: '-a', 6: '+b', 7: '-b', 10: '+left', 11: '-left'
});
const invalid = [
    ['function bad(value?: number) { }', /optional Arcade parameter/],
    ['function bad(value?: boolean) { value = true }\nbad()', /a const value/],
    ['function bad(pic?: Image) { }\nbad(true)', /Expected an Arcade Image value/],
    ['function bad(flag?: boolean) { }\nbad(1)', /Expected an Arcade boolean value/]
];
for (const [program, diagnostic] of invalid) {
    assert.throws(() => lowerArcadeProbe(program, 'optional-negative.ts'), diagnostic);
}
const switches = await replay('first-case-dispatch-and-duplicate-fallthrough', `
enum Shape { First = 1, Other = 2, Duplicate = 1 }
function select(value: Shape) {
    switch (value) {
        case Shape.First:
            scene.setBackgroundColor(5)
            break
        case Shape.Other:
        case Shape.Duplicate:
            scene.setBackgroundColor(7)
            break
        default:
            scene.setBackgroundColor(8)
    }
}
select(Shape.First)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    select(Shape.Other)
})
`, 9, {2: '+a', 3: '-a'});
const singleStatementLoops = await replay('single-statement-loop-bodies', `
scene.setBackgroundColor(8)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    let count = 0
    for (let index = 0; index < 3; index++)
        count += 1
    while (count < 4)
        count += 1
    do count += 1
    while (count < 5)
    const numbers: number[] = [1, 2]
    for (const value of numbers)
        count += value
    scene.setBackgroundColor(count == 8 ? 7 : 6)
})
`, 9, {2: '+a', 3: '-a'});
await writeFile(join(output, 'receipt.json'), JSON.stringify({
    procedures, switches, singleStatementLoops, rejected: invalid.length
}, null, 2) + '\n');
