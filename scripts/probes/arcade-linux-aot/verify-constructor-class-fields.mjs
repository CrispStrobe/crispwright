// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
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
const conditional = await replay('class-field-set-in-a-branch', references + `
class Lamp {
    item: Value
    constructor(item: Value) { if (item.ink > 2) this.item = item }
}
const lit = new Lamp(new Value(3))
const unlit = new Lamp(new Value(1))
scene.setBackgroundColor(1)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (!unlit.item) scene.setBackgroundColor(lit.item.ink)
})
`, 9, {2: '+a', 4: '-a'});
assert.equal(new Set(conditional.frames.map(frame => frame.sha256)).size, 2);
// PXT compiles these and stops when the unset field is read.
const stops = [
    `class Broken { item: Value; constructor(item: Value) { this.read(); this.item = item } read() { return this.item.ink } }
let broken = new Broken(new Value(3))
scene.setBackgroundColor(broken.read())`,
    `class Broken { item: Value; constructor() {} }
let broken = new Broken()
scene.setBackgroundColor(broken.item.ink)`
];
for (const [index, source] of stops.entries()) {
    const built = await buildArcadeProbe(references + source, join(output, `stop-${index}`), 'stop.ts');
    assert.throws(() => execFileSync(built.elfPath, ['--probe', built.work, 'a'], {
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, stdio: 'pipe'
    }), /Arcade list index -1 is out of bounds/);
}
const guards = [
    ['class Broken { item: Value; constructor(item: Other) { this.item = item } }\nlet broken = new Broken(new Other(3))',
        /declared nominal type or null/],
    ['class Broken { item: Value; early: number = this.item.ink; constructor(item: Value) { this.item = item } }\n' +
        'let broken = new Broken(new Value(3))', /Use this only to access a member/]
];
for (const [source, diagnostic] of guards) {
    assert.throws(() => lowerArcadeProbe(references + source), diagnostic);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({...report, conditional, stops: stops.length,
    guards: guards.length}, null, 2) + '\n');
