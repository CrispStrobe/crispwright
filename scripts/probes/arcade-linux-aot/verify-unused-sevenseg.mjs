// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';
import {readArcadeProbeInput} from './project.mjs';

const source = [
    'scene.setBackgroundColor(8)',
    'let marker = sprites.create(img`2`, SpriteKind.Player)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    marker.x += 8',
    '})'
].join('\n');
function project (version) {
    return {
        'pxt.json': JSON.stringify({name: 'unused-sevenseg', files: ['main.ts', 'helper.ts'],
            dependencies: {device: '*', sevenseg: version}}),
        'main.ts': source,
        'helper.ts': '// sevenseg is optional here.'
    };
}

const files = project('*');
const read = input => readArcadeProbeInput('pxt.json', key => input[key]);
await assert.rejects(read(project('1.0.0')), /Unsupported dependencies: "sevenseg" "1.0.0"/);
await read(files);
assert.throws(() => lowerArcadeProbe(source + '\nsevenseg.createCounter()', 'main.ts', files),
    /only when its API is unused/);
assert.throws(() => lowerArcadeProbe(source, 'main.ts', {...files, 'helper.ts': 'let counter: DigitCounter = null\ncounter = null'}),
    /helper.ts:1:\d+ .*only when its API is unused/);

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('unused-sevenseg', source, 8, {3: '+a', 5: '-a'}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
