// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const name = 'sprite-player-state';
const source = `const first = mp.playerSelector(mp.PlayerNumber.One)
const second = mp.playerSelector(mp.PlayerNumber.Two)
const actor = sprites.create(img\`2\`, SpriteKind.Player)
actor.setPosition(30, 50)
const witness = sprites.create(img\`4\`, SpriteKind.Food)
witness.setPosition(60, 55)
mp.setPlayerSprite(first, actor)
mp.setPlayerSprite(second, null)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const nullPlayer = mp.getPlayerProperty(mp.getPlayerBySprite(null), mp.PlayerProperty.Number)
    const undefinedPlayer = mp.getPlayerProperty(mp.getPlayerBySprite(undefined), mp.PlayerProperty.Number)
    if (nullPlayer === 2 && undefinedPlayer === 3 && mp.isButtonPressed(mp.getPlayerBySprite(actor), mp.MultiplayerButton.A)) {
        witness.x += 8
    }
    if (!mp.isButtonPressed(mp.getPlayerBySprite(witness), mp.MultiplayerButton.A) &&
        !mp.isConnected(mp.getPlayerBySprite(witness)) &&
        mp.getPlayerState(mp.getPlayerBySprite(witness), MultiplayerState.score) === 0 &&
        mp.getPlayerState(mp.getPlayerBySprite(witness), MultiplayerState.life) === 0) {
        witness.y += 8
    }
    mp.setPlayerSprite(mp.getPlayerBySprite(null), witness)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (mp.getPlayerProperty(mp.getPlayerBySprite(witness), mp.PlayerProperty.Number) === 2 &&
        mp.getPlayerProperty(mp.getPlayerBySprite(null), mp.PlayerProperty.Number) === 0) {
        scene.setBackgroundColor(5)
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name, files: ['main.ts'],
    dependencies: {device: '*', multiplayer: '*'}})};
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay(name, source, 13, {2: '+a', 5: '-a', 7: '+b', 10: '-b'}, null, files);
assert.equal(new Set([0, 3, 8].map(index => result.frames[index].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
