// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const fixture = [
    'enum axis { Horizontal, Vertical }',
    'namespace Values {',
    '    export class Pair {',
    '        x: number = 2',
    '        y: number = 3',
    '        constructor() {}',
    '    }',
    '    export function selected(pair: Pair, axis: axis) {',
    '        if (axis === 0) return pair.x',
    '        return pair.y',
    '    }',
    '}',
    'const pair = new Values.Pair()',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    scene.setBackgroundColor(Values.selected(pair, axis.Horizontal))',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    scene.setBackgroundColor(Values.selected(pair, axis.Vertical))',
    '})'
].join('\n');
const report = await replay('enum-parameter-shadow', fixture, 13, {3: '+a', 5: '-a', 7: '+b', 9: '-b'});
assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 3);
assert.throws(() => lowerArcadeProbe(fixture.replace('axis: axis', 'axis: number')), /“axis” is already in scope/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(report, null, 2) + '\n');
