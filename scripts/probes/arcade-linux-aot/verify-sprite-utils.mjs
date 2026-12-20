// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_SPRITE_UTIL_SPEC} from './project.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'let missing: Sprite = null',
    'const origin = sprites.create(img`7`, SpriteKind.Player)',
    'const far = sprites.create(img`3`, SpriteKind.Food)',
    'const near = sprites.create(img`9`, SpriteKind.Food)',
    'const tied = sprites.create(img`4`, SpriteKind.Food)',
    'const actor = sprites.create(img`2`, SpriteKind.Enemy)',
    'origin.setPosition(20, 20)',
    'far.setPosition(30, 20)',
    'near.setPosition(23, 24)',
    'tied.setPosition(17, 24)',
    'actor.setPosition(30, 40)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const angle = spriteutils.degreesToRadians(90)',
    '    const within = spriteutils.getSpritesWithin(SpriteKind.Food, 8, origin)',
    '    if (within.length === 2 && within[0] === near && within[1] === tied &&',
    '        spriteutils.distanceBetween(origin, near) === 5 &&',
    '        Math.abs(spriteutils.radiansToDegrees(spriteutils.angleFrom(origin, far))) < 0.001) {',
    '        spriteutils.placeAngleFrom(actor, angle, 15, origin)',
    '        spriteutils.setVelocityAtAngle(actor, angle, 30)',
    '        scene.setBackgroundColor(7)',
    '    }',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    far.destroy()',
    '    if (spriteutils.isDestroyed(far) && spriteutils.isDestroyed(missing) &&',
    '        spriteutils.distanceBetween(missing, origin) === 0 && spriteutils.angleFrom(origin, missing) === 0) {',
    '        scene.setBackgroundColor(9)',
    '    }',
    '})'
].join('\n');

const files = {'main.ts': source, 'pxt.json': JSON.stringify({name: 'sprite-utils-v041', files: ['main.ts'],
    dependencies: {device: '*', 'arcade-sprite-util': ARCADE_SPRITE_UTIL_SPEC}})};
const result = await replay('sprite-utils-v041', source, 17,
    {3: '+a', 5: '-a', 10: '+b', 12: '-b'}, null, files);
assert.throws(() => lowerArcadeProbe(source, 'unconfigured-sprite-utils.ts'),
    /supported integer or Boolean expression|supported|Declare an Arcade/);
const backgrounds = await Promise.all([0, 3, 10].map(frame =>
    readFile(join(output, 'sprite-utils-v041', 'frame-' + frame + '.rgb')).then(bytes => bytes.subarray(0, 3).toString('hex'))));
assert.equal(new Set(backgrounds).size, backgrounds.length, 'Both Sprite Utils checks must change the background');
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
