// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'const pilot = sprites.create(img`2`, SpriteKind.Player)',
    'const bar = statusbars.create(20, 4, StatusBarKind.Health)',
    'bar.attachToSprite(pilot)',
    'bar.setLabel("HP")',
    'bar.positionDirection(CollisionDirection.Bottom)',
    'bar.setOffsetPadding(0, 2)',
    'bar.setBarBorder(1, 13)',
    'info.setLife(100)',
    'info.showLife(false)',
    'info.onLifeZero(function () { scene.setBackgroundColor(8) })',
    'sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (ship, asteroid) {',
    '    info.changeLifeBy(-25)',
    '    bar.setColor(7, 2)',
    '    bar.setBarSize(info.life() / 5, 4)',
    '    asteroid.destroy()',
    '})',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, function () {',
    '    const asteroid = sprites.create(img`6`, SpriteKind.Projectile)',
    '    asteroid.setPosition(pilot.x, pilot.y)',
    '})'
].join('\n');
const name = 'status-resize-from-life';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', 'pxt-status-bar': 'github:jwunderl/pxt-status-bar#v0.4.2'}
})};
const result = await replay(name, source, 24, {
    3: '+a', 5: '-a', 8: '+a', 10: '-a', 13: '+a', 15: '-a', 18: '+a', 20: '-a'
}, null, files);
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 5);
const fractionalSource = source + '\nbar.setBarSize(7.5, 4)';
await assert.rejects(
    replay('fractional-status-resize', fractionalSource, 1, {}, null, {...files, 'main.ts': fractionalSource}),
    /fractional-status-resize\.ts:21: Use whole Arcade status bar dimensions/
);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, fractionalRefusal: 'line 21'}, null, 2) + '\n');
