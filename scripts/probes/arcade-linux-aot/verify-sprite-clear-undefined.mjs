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
const {output, replay} = await createGameplayReplay(import.meta.url);
// The timer queues run at different points in the frame. Compare before
// expiry and after both timers have delivered the clear.
const samples = [0, 1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 21, 22, 23];
const result = await replay(name, source, 24, {3: '+a', 5: '-a', 12: '+a', 14: '-a'}, samples);
const hashes = new Map(result.frames.map(frame => [frame.frame, frame.sha256]));
assert.notEqual(hashes.get(3), hashes.get(0));
assert.notEqual(hashes.get(4), hashes.get(3));
assert.equal(hashes.get(7), hashes.get(0));
assert.equal(hashes.get(12), hashes.get(3));
assert.equal(hashes.get(16), hashes.get(0));
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
