// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const name = 'sprite-player-writes';
const source = `const second = mp.playerSelector(mp.PlayerNumber.Two)
scene.setBackgroundColor(7)
const actor = sprites.create(img\`2\`, SpriteKind.Player)
actor.setPosition(30, 50)
const replacement = sprites.create(img\`4\`, SpriteKind.Player)
replacement.setPosition(60, 55)
const witness = sprites.create(img\`9\`, SpriteKind.Food)
witness.setPosition(90, 65)
mp.setPlayerSprite(second, actor)
function speed(): number {
    mp.setPlayerSprite(second, replacement)
    return 50
}
function points(): number {
    mp.setPlayerSprite(second, actor)
    return 7
}
function unboundValue(): number {
    witness.x += 8
    return 5
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    mp.moveWithButtons(mp.getPlayerBySprite(actor), speed(), 0)
    mp.moveWithButtons(mp.getPlayerBySprite(witness), unboundValue(), 0)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    mp.setPlayerState(mp.getPlayerBySprite(replacement), MultiplayerState.score, points())
    mp.changePlayerStateBy(mp.getPlayerBySprite(actor), MultiplayerState.score, 2)
    mp.setPlayerState(mp.getPlayerBySprite(witness), MultiplayerState.life, unboundValue())
    if (mp.getPlayerState(second, MultiplayerState.score) === 9) {
        scene.setBackgroundColor(5)
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name, files: ['main.ts'],
    dependencies: {device: '*', multiplayer: '*'}})};
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay(name, source, 17,
    {2: '+a', 3: '-a', 5: 'pad2:+right', 9: 'pad2:-right', 11: '+b', 12: '-b'}, null, files);
assert.equal(new Set([0, 3, 8, 12].map(index => result.frames[index].sha256)).size, 4);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
