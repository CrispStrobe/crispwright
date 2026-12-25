// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const name = 'root-modal-player';
const source = `scene.setBackgroundColor(2)
const actor = sprites.create(img\`22\`, SpriteKind.Player)
actor.setPosition(20, 29)
mp.setPlayerSprite(mp.getPlayerByNumber(1), actor)
const retained = mp.getPlayerBySprite(actor)
const missing = mp.getPlayerBySprite(null)
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    game.splash("Cover the root player")
})
control.runInParallel(function () {
    music.play(music.tonePlayable(440, 200), music.PlaybackMode.UntilDone)
    const rootSprite = mp.getPlayerSprite(retained)
    if (rootSprite === actor && mp.getPlayerProperty(retained, mp.PlayerProperty.Number) === 1 &&
            mp.getPlayerSprite(missing) === undefined) {
        const badge = sprites.create(img\`8888\`, SpriteKind.Food)
        badge.setPosition(35, 38)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    const restored = mp.getPlayerSprite(retained)
    restored.x += 8
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name, files: ['main.ts'],
    dependencies: {device: '*', multiplayer: '*'}})};
assert.throws(() => lowerArcadeProbe(source + '\nmp.moveWithButtons(retained, 50, 0)', 'write.ts', files),
    /Read only the Sprite or property/);
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites(frame, _sample, _name, index) {
        if (index === 7) assert.deepEqual(frame.dialogSprites, []);
        if (index === 12) assert.deepEqual(frame.dialogSprites, [[35, 38]]);
        if (index === 32) assert.deepEqual(frame.sprites.map(({x, y}) => [x, y]), [[28, 29]]);
    }
});
const result = await replay(name, source, 35,
    {4: '+left', 5: '-left', 24: '+a', 25: '-a', 30: '+b', 31: '-b'},
    [0, 5, 7, 12, 14, 17, 20, 22, 27, 29, 32, 34], files);
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
