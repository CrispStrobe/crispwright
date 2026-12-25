// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = `
let order = 0
let assigned = 0
let samples: number[] = []
function numerator(): number {
    order = order * 10 + 1
    return 17
}
function denominator(): number {
    order = order * 10 + 2
    return 4
}
function effectfulDivisor(): number {
    assigned = 99
    return 4
}
function measure(n: number, d: number): number {
    let fraction = n / d
    return fraction
}
scene.setBackgroundColor(8)
let marker = sprites.create(img\`3\`, SpriteKind.Player)
marker.setPosition(12, 12)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    let ratio = numerator() / denominator()
    samples.push(measure(5, 2))
    if (ratio === 4.25 && samples[0] === 2.5 && order === 12) {
        marker.setPosition(ratio * 10, samples[0] * 10)
        scene.setBackgroundColor(3)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    assigned = 13
    assigned /= effectfulDivisor()
    let zero = 0
    let invalid = zero / zero
    let negativeInfinity = -1 / zero
    if (invalid !== invalid && negativeInfinity < 0 && measure(-9, 2) === -4.5 && assigned === 3.25) {
        marker.setPosition(72, 50)
        scene.setBackgroundColor(6)
    }
})
`;

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('dynamic-division', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 3, 5, 8, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
