// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'const pilot = sprites.create(img`2`, SpriteKind.Player)',
    'const bar = statusbars.create(12, 4, StatusBarKind.Health)',
    'const unattached = statusbars.create(12, 4, StatusBarKind.Energy)',
    'bar.attachToSprite(pilot)',
    'function check(candidate: Sprite, expected: boolean) {',
    '    if (expected && candidate === pilot) scene.setBackgroundColor(4)',
    '    if (!expected && candidate == null) scene.setBackgroundColor(7)',
    '}',
    'statusbars.onZero(StatusBarKind.Health, function (status) {',
    '    check(status.spriteAttachedTo(), true)',
    '})',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, function () { bar.value = 0 })',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    check(unattached.spriteAttachedTo(), false)',
    '})'
].join('\n');
const name = 'status-sprite-attachment';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', 'pxt-status-bar': 'github:jwunderl/pxt-status-bar#v0.2.10'}
})};
const result = await replay(name, source, 13, {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, null, files);
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 3);
const destroyName = 'status-sprite-attachment-destroy';
const destroySource = source
    .replace('check(status.spriteAttachedTo(), true)', 'check(status.spriteAttachedTo(), true)\n    sprites.destroy(status.spriteAttachedTo())')
    .replace('check(unattached.spriteAttachedTo(), false)', 'sprites.destroy(unattached.spriteAttachedTo())\n    check(unattached.spriteAttachedTo(), false)');
const destruction = await replay(destroyName, destroySource, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, null, {...files, 'main.ts': destroySource});
assert.notEqual(destruction.frames[4].sha256, result.frames[4].sha256);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, destruction}, null, 2) + '\n');
