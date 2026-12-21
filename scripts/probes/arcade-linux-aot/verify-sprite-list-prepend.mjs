// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
scene.setBackgroundColor(8)
let first = sprites.create(img\`22\`, SpriteKind.Food)
first.setPosition(30, 60)
let second = sprites.create(img\`44\`, SpriteKind.Food)
second.setPosition(50, 60)
let third = sprites.create(img\`66\`, SpriteKind.Food)
third.setPosition(70, 60)
let source: Sprite[] = [second, third]
let selected: Sprite[] = []
const alias = selected
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.unshift(source[1])
    if (selected.length === 1 && selected[0] === third) {
        scene.setBackgroundColor(7)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    selected.unshift(first)
    alias.unshift(source[0])
    if (alias.length === 3 && alias[0] === second && alias[1] === first && alias[2] === third) {
        scene.setBackgroundColor(9)
        selected[2].x = 90
    }
})
`;

const receipt = await replay('sprite-list-prepend-order-and-identity', source, 15, {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
assert.equal(new Set([0, 3, 8].map(index => receipt.frames[index].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
