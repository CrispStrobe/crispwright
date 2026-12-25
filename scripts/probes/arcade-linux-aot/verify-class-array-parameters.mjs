// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const declarations = `
class Value {
    constructor(public ink: number) {}
    sum(samples: Value[]) {
        let total = this.ink
        for (const sample of samples) {
            if (sample != null) total += sample.ink
        }
        return total
    }
    product(factors: number[]) {
        let total = this.ink
        for (const factor of factors) total *= factor
        return total
    }
}
class Other {
    constructor(public ink: number) {}
}
function append(samples: Value[], value: Value) {
    samples.push(value)
}
const first = new Value(3)
const second = new Value(2)
const samples: Value[] = [second]
scene.setBackgroundColor(1)
`;
const report = await replay('nominal-class-array-parameters', declarations + `
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const alias = samples
    append(alias, first)
    if (samples.length == 2) scene.setBackgroundColor(first.sum(samples))
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (first.product([2, 2]) == 12) scene.setBackgroundColor(first.sum([first, null, second, second]))
})
`, 15, {2: '+a', 4: '-a', 8: '+b', 10: '-b'});
assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 3);
assert.throws(() => lowerArcadeProbe(declarations + '\nfirst.sum([new Other(1)])'), /typed reference|array element class/);
assert.throws(() => lowerArcadeProbe(declarations + '\nconst foreign: Other[] = []\nfirst.sum(foreign)'), /nominal element type/);
assert.throws(() => lowerArcadeProbe(declarations + '\nfirst.sum([1])'), /array element class/);
assert.throws(() => lowerArcadeProbe(declarations + '\nfor (const value of samples) scene.setBackgroundColor(value)'), /typed reference/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...report, guards: 4}, null, 2) + '\n');
