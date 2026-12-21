// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const projectFiles = (name, source) => ({'main.ts': source, 'pxt.json': JSON.stringify({name, files: ['main.ts'],
    dependencies: {device: '*', multiplayer: '*'}})});
const source = `scene.setBackgroundColor(7)
const first = mp.playerSelector(mp.PlayerNumber.One)
const second = mp.playerSelector(mp.PlayerNumber.Two)
const actor = sprites.create(img\`2\`, SpriteKind.Player)
actor.setPosition(30, 50)
const witness = sprites.create(img\`4\`, SpriteKind.Player)
witness.setPosition(60, 55)
mp.setPlayerSprite(first, actor)
mp.setPlayerSprite(second, actor)
sprites.onCreated(SpriteKind.Food, (food) => {
    food.setPosition(90, 65)
    mp.setPlayerSprite(first, witness)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    mp.setPlayerSprite(mp.getPlayerBySprite(actor), sprites.create(img\`9\`, SpriteKind.Food))
    const replacement = mp.getPlayerSprite(first)
    replacement.setPosition(100, 65)
    const unchanged = mp.getPlayerSprite(second)
    unchanged.setPosition(40, 50)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    mp.setPlayerSprite(mp.getPlayerBySprite(witness), sprites.create(img\`8\`, SpriteKind.Enemy))
    const retained = mp.getPlayerSprite(first)
    retained.setPosition(110, 65)
})
`;
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('sprite-player-selector', source, 13,
    {2: '+a', 5: '-a', 7: '+b', 10: '-b'}, null, projectFiles('sprite-player-selector', source));
assert.equal(new Set([0, 3, 8].map(index => result.frames[index].sha256)).size, 3);
const guarded = 'mp.moveWithButtons(mp.getPlayerBySprite(sprites.create(img`2`)))';
assert.throws(() => lowerArcadeProbe(guarded, 'guarded.ts', projectFiles('guarded', guarded)),
    /Select a multiplayer player from a Sprite object/);
const missing = 'mp.setPlayerSprite(mp.getPlayerBySprite(42), sprites.create(img`2`))';
assert.throws(() => lowerArcadeProbe(missing, 'missing.ts', projectFiles('missing', missing)),
    /from a Sprite object/);
const readsSource = `const first = mp.playerSelector(mp.PlayerNumber.One)
const second = mp.playerSelector(mp.PlayerNumber.Two)
const actor = sprites.create(img\`2\`, SpriteKind.Player)
actor.setPosition(30, 50)
const witness = sprites.create(img\`4\`, SpriteKind.Player)
witness.setPosition(60, 55)
mp.setPlayerSprite(first, actor)
mp.setPlayerSprite(second, actor)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const found = mp.getPlayerSprite(mp.getPlayerBySprite(actor))
    const number = mp.getPlayerProperty(mp.getPlayerBySprite(actor), mp.PlayerProperty.Number)
    const index = mp.getPlayerProperty(mp.getPlayerBySprite(actor), mp.PlayerProperty.Index)
    found.setPosition(40 + number * 10, 55 + index * 10)
    mp.setPlayerSprite(first, witness)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const number = mp.getPlayerProperty(mp.getPlayerBySprite(actor), mp.PlayerProperty.Number)
    const index = mp.getPlayerProperty(mp.getPlayerBySprite(actor), mp.PlayerProperty.Index)
    const found = mp.getPlayerSprite(mp.getPlayerBySprite(actor))
    found.setPosition(40 + number * 10, 55 + index * 10)
    mp.setPlayerSprite(second, witness)
    const missingSprite = mp.getPlayerSprite(mp.getPlayerBySprite(actor))
    const missingNumber = mp.getPlayerProperty(mp.getPlayerBySprite(actor), mp.PlayerProperty.Number)
    const missingIndex = mp.getPlayerProperty(mp.getPlayerBySprite(actor), mp.PlayerProperty.Index)
    if (missingSprite === undefined && missingNumber === 0 && missingIndex === 0) {
        scene.setBackgroundColor(5)
    }
})
`;
const readsName = 'sprite-player-selector-reads';
const reads = await replay(readsName, readsSource, 13,
    {2: '+a', 5: '-a', 7: '+b', 10: '-b'}, null, projectFiles(readsName, readsSource));
assert.equal(new Set([0, 3, 8].map(index => reads.frames[index].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, reads}, null, 2) + '\n');
