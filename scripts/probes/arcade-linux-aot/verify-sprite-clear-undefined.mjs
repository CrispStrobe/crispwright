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
const escapingObserver = 'controller.B.onEvent(ControllerButtonEvent.Pressed, function () { scene.cameraFollowSprite(powerUp) })';
assert.throws(() => lowerArcadeProbeResult(source + '\n' + escapingObserver, name + '.ts'),
    /Use an undefined Sprite binding only in comparisons, conditions, property access, or assignment targets./);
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
const identitySource = [
    'let absent: Sprite',
    'let empty: Sprite = null',
    'let subject: Sprite = undefined',
    'let earlier: Sprite',
    'function isNull(value: Sprite): boolean { return value === null }',
    'function isUndefined(value: Sprite): boolean { return undefined === value }',
    'function missingKind(value?: Sprite): number {',
    '    if (value === undefined) return 1',
    '    if (value === null) return 2',
    '    return 3',
    '}',
    'if (missingKind() !== 1 || missingKind(undefined) !== 1 || missingKind(null) !== 2 || !isUndefined(undefined)) {',
    '    game.over(false)',
    '}',
    'game.onUpdate(function () {',
    '    let color = 1',
    '    if (subject == empty) color += 1',
    '    if (subject === empty) color += 2',
    '    if (subject === absent) color += 4',
    '    if ((subject) === earlier && earlier !== undefined) color += 8',
    '    scene.setBackgroundColor(color)',
    '})',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    subject = (null)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    subject = sprites.create(img`2`, SpriteKind.Player)',
    '    if (isNull(null) && !isUndefined(null)) earlier = subject',
    '    subject.destroy()',
    '})',
    'controller.left.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    subject = sprites.create(img`4`, SpriteKind.Player)',
    '})'
].join('\n');
const identity = await replay('sprite-absence-identity', identitySource, 18, {
    3: '+a', 5: '-a', 7: '+b', 9: '-b', 11: '+left', 13: '-left'
}, null);
assert.ok(new Set(identity.frames.map(frame => frame.sha256)).size >= 4);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, identity}, null, 2) + '\n');
