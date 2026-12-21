// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const fixture = [
    'class Switch {',
    '    protected enabled: boolean',
    '    constructor() {}',
    '    public assign(value: boolean): void { this.enabled = value }',
    '    public missing(): boolean { return this.enabled === undefined }',
    '    public active(): boolean {',
    '        if (this.enabled) return true',
    '        return false',
    '    }',
    '}',
    'const first = new Switch()',
    'const second = new Switch()',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    first.assign(false)',
    '    if (!first.active() && !first.missing() && !second.active() && second.missing()) scene.setBackgroundColor(5)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    first.assign(true)',
    '    if (first.active() && !first.missing() && second.missing()) scene.setBackgroundColor(7)',
    '})'
].join('\n');

assert.throws(() => lowerArcadeProbe(fixture.replace('if (this.enabled) return true', 'return this.enabled === false')),
    /Test an initially unset Arcade Boolean field/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('unset-boolean-class-fields', fixture, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
assert.equal(new Set([0, 3, 8].map(index => result.frames[index].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
