// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const fixture = [
    'class Entry {',
    '    public constructor(public value: number) {}',
    '}',
    'class Deferred {',
    '    protected entries: Entry[]',
    '    public constructor(value: number) {',
    '        const adjusted = value + 1',
    '        this.entries = []',
    '        this.entries.push(new Entry(adjusted))',
    '    }',
    '    public first(): number { return this.entries[0].value }',
    '}',
    'class Base {',
    '    protected entries: Entry[] = []',
    '    public constructor(value: number) { this.entries.push(new Entry(value)) }',
    '}',
    'class Derived extends Base {',
    '    public first(): number { return this.entries[0].value }',
    '    public copy(other: Derived) { this.entries.push(other.entries[0]) }',
    '    public last(): number { return this.entries[this.entries.length - 1].value }',
    '}',
    'const pending = new Deferred(1)',
    'const ready = new Deferred(4)',
    'const first = new Derived(3)',
    'const second = new Derived(6)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (pending.first() === 2 && ready.first() === 5 && first.first() === 3 && second.first() === 6) scene.setBackgroundColor(5)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    first.copy(second)',
    '    if (first.first() === 3 && first.last() === 6 && second.first() === 6) scene.setBackgroundColor(7)',
    '})'
].join('\n');

const receipt = await replay('protected-class-list-fields', fixture, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
assert.throws(() => lowerArcadeProbe(fixture + '\ninfo.setScore(first.entries.length)'),
    /Access an Arcade protected field/);
assert.throws(() => lowerArcadeProbe(fixture.replace('copy(other: Derived)', 'copy(other: Base)')),
    /Access an Arcade protected field/);
assert.throws(() => lowerArcadeProbe(fixture.replace('const adjusted = value + 1', 'const adjusted = this.entries.length')),
    /before accessing this/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
