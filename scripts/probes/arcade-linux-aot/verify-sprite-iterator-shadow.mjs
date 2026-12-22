// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = [
    'const boss = sprites.create(img`2`, SpriteKind.Enemy)',
    'boss.setPosition(20, 40)',
    'const clone = sprites.create(img`3`, SpriteKind.Enemy)',
    'clone.setPosition(40, 50)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    for (let boss of sprites.allOfKind(SpriteKind.Enemy)) {',
    '        boss.x += 3',
    '    }',
    '    boss.y += 5',
    '})',
    'game.onUpdateInterval(180, () => {',
    '    for (const boss of sprites.allOfKind(SpriteKind.Enemy)) {',
    '        boss.y += 2',
    '    }',
    '    boss.x += 4',
    '})'
].join('\n');
const expected = new Map([
    [0, [[24, 42], [40, 52]]],
    [5, [[27, 47], [43, 52]]],
    [14, [[31, 49], [43, 54]]]
]);
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites(frame, _sample, _name, i) {
        if (expected.has(i)) assert.deepEqual(frame.sprites.map(({x, y}) => [x, y]), expected.get(i));
    }
});
const result = await replay('sprite-iterator-shadow', source, 15, {3: '+a', 5: '-a'}, [0, 5, 14]);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
