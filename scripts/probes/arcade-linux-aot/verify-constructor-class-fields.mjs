// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const references = `
class Value {
    constructor(public ink: number) {}
}
class Other {
    constructor(public ink: number) {}
}
`;
const report = await replay('class-fields-initialized-by-constructor-parameters', references + `
class Pair {
    first: Value
    second: Value
    extra: number
    constructor(left: Value, right: Value, extra: number) {
        this.extra = extra
        this.first = left
        this.second = right
        const value = this.first
        value.ink += 1
    }
}
const red = new Value(2)
const blue = new Value(6)
const green = new Value(9)
const pair = new Pair(red, blue, 1)
const flipped = new Pair(green, red, 2)
scene.setBackgroundColor(1)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (pair.first == red && flipped.second == red && pair.second == blue) {
        scene.setBackgroundColor(pair.first.ink + pair.second.ink + pair.extra)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (flipped.first == green && pair.first.ink == 3) {
        scene.setBackgroundColor(flipped.first.ink + flipped.extra)
    }
})
`, 15, {2: '+a', 4: '-a', 8: '+b', 10: '-b'});
assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 3);
const guards = [
    'class Broken { item: Value; constructor(item: Value) { this.read(); this.item = item } read() { return this.item.ink } }',
    'class Broken { item: Value; constructor(item: Value) { if (true) this.item = item } }',
    'class Broken { item: Value; constructor(item: Other) { this.item = item } }',
    'class Broken { item: Value; constructor() {} }',
    'class Broken { item: Value; early: number = this.item.ink; constructor(item: Value) { this.item = item } }'
];
for (const source of guards) {
    assert.throws(() => lowerArcadeProbe(references + source), /before observing this/);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({...report, guards: guards.length}, null, 2) + '\n');
