// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
let calls = 0
function value(): number {
    calls++
    return 17 / 8
}
function format(n: number) {
    return n.toString()
}
const marker = sprites.create(img\`3\`, SpriteKind.Player)
marker.setPosition(10, 10)
scene.setBackgroundColor(8)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const fraction = value().toString()
    const label = (1 / 10000000).toString() + (5 / 2)
    if (fraction === "2.125" && fraction.length === 5 && label === "1e-72.5" &&
        calls === 1 && format(-3.625).charAt(0) === "-") {
        marker.setPosition(28, 35)
        scene.setBackgroundColor(3)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    let zero = 0
    zero /= -1
    const positiveZero = 0
    if (zero.toString() === "0" &&
        (1 / positiveZero).toString() === "Infinity" &&
        (-1 / positiveZero).toString() === "-Infinity" &&
        Math.sqrt(-1).toString() === "NaN" &&
        (10 ** 21).toString() === "1e+21") {
        marker.setPosition(72, 50)
        scene.setBackgroundColor(6)
    }
})
`;

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('number-to-string', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 3, 5, 8, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);

const radix = 'console.log((15).toString(16))';
assert.throws(() => lowerArcadeProbe(radix), /Expected an Arcade call with 0 argument/);
let pinnedRadix;
await recordOriginal(radix, [{name: 'radix', edgesAt: () => []}], {fps: 50, seconds: 0.04},
    (_name, observation) => { pinnedRadix = observation; });
assert.equal(pinnedRadix.status, 'compile-error');
assert.ok(pinnedRadix.diagnostics.some(message => /expected 0 arguments, but got 1/i.test(message)),
    JSON.stringify(pinnedRadix.diagnostics));
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, pinnedRadix}, null, 2) + '\n');
