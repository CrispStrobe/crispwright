// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbeResult} from './lower.mjs';

const name = 'sprite-clear-undefined';
const source = [
    'let powerUp: Sprite',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    powerUp = sprites.create(img`2`, SpriteKind.Player)',
    '    setTimeout(function () {',
    '        powerUp.destroy()',
    '        powerUp = undefined',
    '    }, 60)',
    '})',
    'game.onUpdate(function () {',
    '    if (powerUp) {',
    '        powerUp.x += 1',
    '        scene.setBackgroundColor(5)',
    '    } else {',
    '        scene.setBackgroundColor(1)',
    '    }',
    '})'
].join('\n');
for (const observer of [
    'if (powerUp === null) scene.setBackgroundColor(8)',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, function () { scene.cameraFollowSprite(powerUp) })'
]) {
    assert.throws(() => lowerArcadeProbeResult(source + '\n' + observer, name + '.ts'),
        /Use an undefined Sprite binding only as a condition, property receiver, or assignment target/);
}
const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const result = await replay(name, source, 24, {3: '+a', 5: '-a', 12: '+a', 14: '-a'}, null);
const hashes = new Map(result.frames.map(frame => [frame.frame, frame.sha256]));
assert.notEqual(hashes.get(3), hashes.get(0));
assert.notEqual(hashes.get(4), hashes.get(3));
// The timeout clears the live Sprite during the poll. The displayed
// pixels retain the previous draw until the next regular frame.
assert.notEqual(hashes.get(5), hashes.get(0));
assert.equal(hashes.get(6), hashes.get(0));
assert.equal(hashes.get(12), hashes.get(3));
assert.notEqual(hashes.get(14), hashes.get(0));
assert.equal(hashes.get(15), hashes.get(0));
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
