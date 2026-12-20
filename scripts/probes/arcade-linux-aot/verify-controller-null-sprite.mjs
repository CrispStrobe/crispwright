// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = [
    'let first: Sprite = null',
    'let second: Sprite = null',
    'let speedReads = 0',
    'function speed(): number { speedReads++; return 100 }',
    'controller.moveSprite((first), speed(), 0)',
    'controller.player2.moveSprite(second, 100, speed())',
    'first = sprites.create(img`777`, SpriteKind.Player)',
    'second = sprites.create(img`999`, SpriteKind.Player)',
    'first.setPosition(40, 50)',
    'second.setPosition(100, 50)',
    'scene.setBackgroundColor(speedReads + 1)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    controller.moveSprite(first, 100, 0)',
    '    controller.player2.moveSprite(second, 100, 0)',
    '})'
].join('\n');
assert.throws(() => lowerArcadeProbe(source.replace('(first), speed()', 'missing, speed()')),
    /named Arcade sprite for controller movement/);
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites (frame, _sample, _name, index) {
        if (index === 6) assert.deepEqual(frame.sprites.map(sprite => sprite.x), [40, 100]);
        if (index === 15) assert.ok(frame.sprites[0].x > 40);
        if (index === 20) assert.ok(frame.sprites[1].x > 100);
    }
});
const receipt = await replay('controller-null-before-sprite-creation', source, 22,
    {2: '+right', 5: '-right', 3: 'pad2:+right', 6: 'pad2:-right',
        8: '+a', 10: '-a', 12: '+right', 16: '-right', 17: 'pad2:+right', 21: 'pad2:-right'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
