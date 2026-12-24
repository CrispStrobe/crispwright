// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const fixture = [
    'namespace Counters {',
    '    export class Shared {',
    '        protected static instance: Shared',
    '        value: number = 2',
    '        private constructor() {}',
    '        public static getInstance(): Shared {',
    '            if (!Shared.instance) Shared.instance = new Shared()',
    '            return Shared.instance',
    '        }',
    '        public add(amount: number): void { this.value += amount };',
    '    }',
    '}',
    'class Independent {',
    '    protected static instance: Independent',
    '    value: number = 4',
    '    constructor() {}',
    '    public static getInstance(): Independent {',
    '        if (Independent.instance) return Independent.instance',
    '        Independent.instance = new Independent()',
    '        return Independent.instance',
    '    }',
    '}',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const reference = Counters.Shared.getInstance()',
    '    reference.add(3)',
    '    if (reference === Counters.Shared.getInstance() && reference.value === 5 && Independent.getInstance().value === 4) scene.setBackgroundColor(5)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (Counters.Shared.getInstance().value === 5 && Independent.getInstance().value === 4) scene.setBackgroundColor(7)',
    '})'
].join('\n');

assert.throws(() => lowerArcadeProbe(fixture + '\nconst escaped = Counters.Shared.instance'),
    /Access an Arcade protected static field/);
assert.throws(() => lowerArcadeProbe(fixture + '\nconst escaped = new Counters.Shared()'),
    /private constructor from within that class/);
assert.throws(() => lowerArcadeProbe(fixture.replace('if (!Shared.instance)', 'if (!this.instance)')),
    /Read a declared class field or getter, or call a method directly/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('static-class-singletons', fixture, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
assert.equal(new Set([0, 3, 8].map(index => result.frames[index].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
