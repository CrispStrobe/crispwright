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
const visibilityFixture = [
    'class Counter {',
    '    private total: number',
    '    private enabled = (true)',
    '    public marker = (-4)',
    '    private label = "ready"',
    '    get status(): string { return this.label }',
    '    constructor(private seed: number, protected step: number) { this.total = seed }',
    '    get initial(): number { return this.seed }',
    '    read(): number { return this.total }',
    '    add(other: Counter) { if (this.enabled) this.total += other.total }',
    '}',
    'class DerivedCounter extends Counter {',
    '    readMarker(): number { return this.marker + this.step }',
    '}',
    'const counter = new DerivedCounter(3, 2)',
    'const donor = new Counter(5, 1)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    counter.add(donor)',
    '    counter.marker += 2',
    '    if (counter.read() === 8 && donor.read() === 5 && counter.readMarker() === 0 && counter.initial === 3 && counter.status === "ready") scene.setBackgroundColor(5)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (counter.read() === 8 && donor.marker === -4) scene.setBackgroundColor(7)',
    '})'
].join('\n');
const visibility = await replay('private-public-instance-fields', visibilityFixture, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
assert.throws(() => lowerArcadeProbe(visibilityFixture + '\ninfo.setScore(counter.total)'),
    /Access an Arcade private field/);
assert.throws(() => lowerArcadeProbe(visibilityFixture.replace('return this.marker', 'return this.total')),
    /Access an Arcade private field/);
assert.throws(() => lowerArcadeProbe(visibilityFixture + '\ninfo.setScore(counter.seed)'),
    /Access an Arcade private field/);
assert.throws(() => lowerArcadeProbe(visibilityFixture + '\ninfo.setScore(counter.step)'),
    /Access an Arcade protected field/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
await writeFile(join(output, 'visibility-receipt.json'), JSON.stringify(visibility, null, 2) + '\n');
