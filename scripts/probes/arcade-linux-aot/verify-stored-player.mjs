// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const name = 'stored-player';
const source = `const actor = sprites.create(img\`2\`, SpriteKind.Player)
actor.setPosition(30, 50)
const replacement = sprites.create(img\`4\`, SpriteKind.Food)
replacement.setPosition(60, 55)
const first = mp.playerSelector(mp.PlayerNumber.One)
const second = mp.playerSelector(mp.PlayerNumber.Two)
mp.setPlayerSprite(first, actor)
const saved: mp.Player = mp.getPlayerBySprite(actor)
const missing = mp.getPlayerBySprite(replacement)
function install(value: Sprite) {
    const local = mp.getPlayerBySprite(value)
    game.onUpdateInterval(60, () => {
        if (mp.getPlayerProperty(local, mp.PlayerProperty.Index) === 0) {
            const current = mp.getPlayerSprite(local)
            current.y += 1
        }
    })
}
install(actor)
mp.setPlayerSprite(first, replacement)
mp.setPlayerSprite(second, actor)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const local = mp.getPlayerBySprite(actor)
    mp.setPlayerSprite(second, replacement)
    const current = mp.getPlayerSprite(local)
    current.x += 8
    if (mp.getPlayerProperty(local, mp.PlayerProperty.Number) === 2 &&
        mp.getPlayerProperty(saved, mp.PlayerProperty.Number) === 1 &&
        mp.getPlayerProperty(missing, mp.PlayerProperty.Number) === 0 &&
        mp.getPlayerSprite(missing) === undefined) {
        scene.setBackgroundColor(5)
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name, files: ['main.ts'],
    dependencies: {device: '*', multiplayer: '*'}})};
assert.throws(() => lowerArcadeProbe(source.replace('const saved:', 'let saved:'), 'mutable.ts', files),
    /Declare one constant local Arcade player/);
assert.throws(() => lowerArcadeProbe(source + '\ngame.splash("New scene")', 'modal.ts', files),
    /at startup when the project opens dialogs/);
assert.throws(() => lowerArcadeProbe(source + '\nsprites.onCreated(mp.getPlayerProperty(saved, mp.PlayerProperty.Index), value => {})',
    'kind.ts', files), /fixed Arcade player property/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay(name, source, 13, {5: '+a', 8: '-a'}, null, files);
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 4);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
