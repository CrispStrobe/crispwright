// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const alias = 'const unusedCamera = game.currentScene().camera';
const source = [
    'let left = 0',
    'let right = 0',
    'let center = 0',
    'let draw = 0',
    'let hero = sprites.create(img`7`, SpriteKind.Player)',
    'hero.setPosition(85, 60)',
    'scene.cameraFollowSprite(hero)',
    'controller.right.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    ' + alias,
    '    hero.x += 8',
    '    left = game.currentScene().camera.offsetX',
    '    right = game.currentScene().camera.right - 150',
    '    center = game.currentScene().camera.x - 60',
    '    draw = game.currentScene().camera.drawOffsetX + 30',
    '})',
    'game.onShade(function () {',
    '    screen.fillRect(left, 15, 2, 4, 2)',
    '    screen.fillRect(right, 15, 2, 4, 3)',
    '    screen.fillRect(center, 15, 2, 4, 4)',
    '    screen.fillRect(draw, 15, 2, 4, 5)',
    '})'
].join('\n');

assert.throws(() => lowerArcadeProbe(source.replace(alias, alias + '\n    left = unusedCamera.x'), 'retained-camera.ts'),
    /Read a coordinate directly from the current Arcade camera/);
assert.throws(() => lowerArcadeProbe(source.replace('camera.offsetX', 'camera.sprite'), 'camera-object-member.ts'),
    /Read Arcade camera coordinates and offsets/);
const receipt = await replay('camera-members', source, 12, {3: '+right', 5: '-right', 8: '+right', 10: '-right'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');

const pendingSource = [
    'let hero: Sprite = null',
    'scene.cameraFollowSprite((hero))',
    'hero = sprites.create(img`7777`, SpriteKind.Player)',
    'hero.setPosition(100, 60)',
    'controller.right.onEvent(ControllerButtonEvent.Pressed, () => { hero.x += 8 })',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { scene.cameraFollowSprite(hero) })'
].join('\n');
assert.throws(() => lowerArcadeProbe(pendingSource.replace('((hero))', '(unknown)')),
    /named Arcade sprite or null/);
const pending = await replay('camera-null-before-sprite-creation', pendingSource, 15,
    {3: '+right', 5: '-right', 8: '+a', 10: '-a', 12: '+right', 14: '-right'});
await writeFile(join(output, 'pending-sprite-receipt.json'), JSON.stringify(pending, null, 2) + '\n');
