// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const fixture = [
    'namespace Values {',
    '    export class Pair {',
    '        x: number = 2.5',
    '        y: number = 3.25',
    '        constructor() {}',
    '    }',
    '    export function axis(pair: Pair, first: boolean) {',
    '        if (first) return pair.x',
    '        return pair.y',
    '    }',
    '}',
    'const pair = new Values.Pair()',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const shade = Math.floor(Values.axis(pair, true) * 2)',
    '    scene.setBackgroundColor(shade)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const shade = Math.floor(Values.axis(pair, false) * 4)',
    '    scene.setBackgroundColor(shade)',
    '})'
].join('\n');
const report = await replay('inferred-class-field-results', fixture, 13, {3: '+a', 5: '-a', 7: '+b', 9: '-b'});
assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(report, null, 2) + '\n');
