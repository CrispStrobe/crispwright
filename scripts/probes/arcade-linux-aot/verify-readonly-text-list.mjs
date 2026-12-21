// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const search = [
    'function findName(term: string, names: any[]) {',
    '    for (let index = 0; index < names.length; index++) {',
    '        if (term == names[index]) return index',
    '    }',
    '    return names.length',
    '}'
].join('\n');

const source = [
    'let index = 77',
    search,
    'function listLength(list: number[]) { return list.length }',
    'const names = ["pear", "plum", "pear"]',
    'const marker = sprites.create(img`3`, SpriteKind.Player)',
    'marker.setPosition(6, 6)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (findName("pear", names) === 0 && findName("plum", names) === 1 &&',
    '        findName("lime", names) === 3 && findName("pear", []) === 0 && listLength([7, 9]) === 2 && index === 77) {',
    '        marker.setPosition(22, 25)',
    '        scene.setBackgroundColor(3)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('readonly-text-list', source, 13, {3: '+a', 5: '-a'});
const frame = index => readFile(join(output, 'readonly-text-list', 'frame-' + index + '.rgb'));
const [before, after] = await Promise.all([frame(0), frame(3)]);
assert.notDeepEqual(before.subarray(0, 3), after.subarray(0, 3), 'The found, missing and empty results must agree');
assert.throws(() => lowerArcadeProbe(source.replace('findName("lime", names)', 'findName("lime", [7])')),
    /Expected an Arcade text value/);
for (const unsupported of ['names.push(term)', 'names[0] = term', 'const alias = names']) {
    assert.throws(() => lowerArcadeProbe(source.replace('    for (let index', '    ' + unsupported + '\n    for (let index')),
        /Return compatible numbers, booleans, strings, images, tile locations, tilemap data or typed lists/);
}
assert.throws(() => lowerArcadeProbe(source.replace('names: any[]) {', 'names: any[]): number {')
    .replace('let index = 0', 'let index = index')),
    /Use the shadowed Arcade local after its declaration/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
