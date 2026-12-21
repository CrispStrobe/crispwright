// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
namespace SpriteKind {
    export const Marker = SpriteKind.create()
}
const pickup = SpriteKind.create()
const obstacle: number = SpriteKind.create()
const cursor = sprites.create(img\`2\`, SpriteKind.Player)
cursor.setPosition(30, 60)
const item = sprites.create(img\`5\`, pickup)
item.setPosition(60, 60)
const barrier = sprites.create(img\`8\`, obstacle)
barrier.setPosition(90, 60)
const decoration = sprites.create(img\`7\`, SpriteKind.Marker)
decoration.setPosition(120, 60)
sprites.onOverlap(SpriteKind.Player, pickup, (player, other) => {
    other.destroy()
    scene.setBackgroundColor(3)
})
sprites.onOverlap(SpriteKind.Player, obstacle, (player, other) => {
    scene.setBackgroundColor(4)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { cursor.setPosition(60, 60) })
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { cursor.setPosition(90, 60) })
controller.right.onEvent(ControllerButtonEvent.Pressed, () => { cursor.setPosition(120, 60) })
`;
assert.throws(() => lowerArcadeProbe(source.replace('const pickup', 'let pickup')),
    /Declare a top-level Arcade sprite kind with const/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('top-level-custom-kinds', source, 15,
    {3: '+a', 5: '-a', 7: '+b', 9: '-b', 11: '+right', 13: '-right'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
