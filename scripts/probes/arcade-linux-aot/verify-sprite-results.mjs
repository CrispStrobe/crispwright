// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = [
    'function make(first: boolean): Sprite {',
    '    let actor: Sprite',
    '    if (first) {',
    '        actor = sprites.create(img`2`, SpriteKind.Player)',
    '        actor.x = 40',
    '        actor.lifespan = 80',
    '    } else {',
    '        actor = sprites.create(img`3`, SpriteKind.Player)',
    '        actor.x = 100',
    '    }',
    '    return actor',
    '}',
    'function identity(actor: Sprite): Sprite { return actor }',
    'function empty(): Sprite { return null }',
    'let history: Sprite[] = []',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    const actor = make(true)',
    '    history.push(identity(actor))',
    '    if (history[0] === actor) scene.setBackgroundColor(5)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    history.push(make(false))',
    '    if (history[0] && history[0] !== history[1]) scene.setBackgroundColor(7)',
    '})',
    'controller.up.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    const none = empty()',
    '    if (!none) scene.setBackgroundColor(8)',
    '})'
].join('\n');
assert.throws(() => lowerArcadeProbe(source.replace('return actor\n}', 'return 1\n}')),
    /Pass a named Arcade Sprite to this procedure/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('explicit-sprite-results', source, 21, {
    3: '+a', 5: '-a', 10: '+b', 12: '-b', 16: '+up', 18: '-up'
});
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 5);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
