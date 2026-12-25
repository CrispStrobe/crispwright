// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const fixture = [
    'namespace Values {',
    '    export class Pair {',
    '        x: number',
    '        y: number',
    '        constructor(x: number, y: number) {',
    '            this.x = x',
    '            this.y = y',
    '        }',
    '        scale(ratio: number) {',
    '            return new Pair(this.x / ratio, this.y / ratio)',
    '        }',
    '    }',
    '}',
    'const original = new Values.Pair(5, 7)',
    'const scaled = original.scale(2)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (scaled.x === 2.5 && original.x === 5) scene.setBackgroundColor(4)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    scaled.y = 3.75',
    '    if (scaled.y === 3.75 && original.y === 7) scene.setBackgroundColor(6)',
    '})'
].join('\n');
const report = await replay('constructor-number-fields', fixture, 13, {3: '+a', 5: '-a', 7: '+b', 9: '-b'});
assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 3);

const explicitMissing = [
    'class Flag {',
    '    value: number',
    '    constructor(value: number) { this.value = value }',
    '    clear() { this.value = undefined }',
    '    missing() { return this.value === undefined }',
    '}',
    'const flag = new Flag(1)',
    'flag.clear()',
    'if (flag.missing()) scene.setBackgroundColor(3)'
].join('\n');
assert.doesNotThrow(() => lowerArcadeProbe(explicitMissing));
await writeFile(join(output, 'receipt.json'), JSON.stringify(report, null, 2) + '\n');
