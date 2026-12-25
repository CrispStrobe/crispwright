// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const fixture = [
    'namespace Choices {',
    '    export class Value { constructor(public ink: number) {} }',
    '    export function choose(value: Value, blank: boolean) {',
    '        if (blank) return 1',
    '        return value',
    '    }',
    '    export function color(value: Value): number { return value.ink }',
    '}',
    'const choice = new Choices.Value(7)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const choose = Choices.color(choice)',
    '    scene.setBackgroundColor(choose)',
    '})'
].join('\n');
const report = await replay('unused-mixed-class-export', fixture, 13, {3: '+a', 5: '-a'});
assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 2);
const references = [
    'Choices.choose(choice, false)',
    'const alias = Choices.choose',
    'Choices["choose"](choice, false)',
    'namespace Choices { export function uses(value: Value) { return choose(value, false) } }\nChoices.uses(choice)'
];
for (const reference of references) {
    assert.throws(() => lowerArcadeProbe(fixture + '\n' + reference), /Keep an Arcade scalar class instance in a typed reference/);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({...report, guards: references.length}, null, 2) + '\n');
