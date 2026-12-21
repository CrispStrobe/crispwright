// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const name = 'identifier-kinds';
const source = `namespace SpriteKind {
    export const コイン = SpriteKind.create()
    export const $animal = SpriteKind.create()
}
const coin = sprites.create(img\`2\`, SpriteKind.コイン)
coin.setPosition(30, 50)
const animal = sprites.create(img\`4\`, SpriteKind.$animal)
animal.setPosition(60, 55)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    sprites.destroyAllSpritesOfKind(SpriteKind.コイン)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    sprites.destroyAllSpritesOfKind(SpriteKind.$animal)
})
`;
assert.throws(() => lowerArcadeProbe(source.replace('export const $animal', 'export const コイン')),
    /Declare a unique Arcade sprite kind/);
assert.throws(() => lowerArcadeProbe(source.replace('export const $animal', 'export let $animal')),
    /Declare custom sprite kinds as exported const values/);

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay(name, source, 13, {2: '+a', 5: '-a', 7: '+b', 10: '-b'}, null);
assert.equal(new Set([0, 3, 8].map(index => result.frames[index].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
