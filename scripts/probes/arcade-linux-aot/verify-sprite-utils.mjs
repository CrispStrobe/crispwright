// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_SPRITE_UTIL_LEGACY_SPECS, ARCADE_SPRITE_UTIL_SPEC} from './project.mjs';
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

assert.throws(() => lowerArcadeProbe(source, 'unconfigured-sprite-utils.ts'),
    /supported integer or Boolean expression|supported|Declare an Arcade/);
const blitSource = [
    'let absent: Image = null',
    'const previewArt = image.create(14, 10)',
    'previewArt.fill(3)',
    'const art = img`', '7.7', '.9.', '7.7`',
    'const preview = sprites.create(previewArt, SpriteKind.Player)',
    'scene.setBackgroundColor(8)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    spriteutils.drawTransparentImage(absent, previewArt, 0, 0)',
    '    spriteutils.drawTransparentImage(undefined, previewArt, 0, 0)',
    '    spriteutils.drawTransparentImage(art, absent, 0, 0)',
    '    spriteutils.drawTransparentImage(art, previewArt, 2, 1)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    spriteutils.drawTransparentImage(art, previewArt, -1, 8)',
    '})'
].join('\n');

const project = (name, code, spec) => ({
    'main.ts': code,
    'pxt.json': JSON.stringify({name, files: ['main.ts'], dependencies: {device: '*', 'arcade-sprite-util': spec}})
});
const receipt = [];
for (const spec of [ARCADE_SPRITE_UTIL_SPEC, ...ARCADE_SPRITE_UTIL_LEGACY_SPECS]) {
    const tag = spec.split('#').at(-1).replaceAll('.', '');
    const name = `sprite-utils-${tag}`;
    const geometry = await replay(name, source, 17,
        {3: '+a', 5: '-a', 10: '+b', 12: '-b'}, null, project(name, source, spec));
    const backgrounds = await Promise.all([0, 3, 10].map(frame =>
        readFile(join(output, name, 'frame-' + frame + '.rgb')).then(bytes => bytes.subarray(0, 3).toString('hex'))));
    assert.equal(new Set(backgrounds).size, backgrounds.length, 'Both Sprite Utils checks must change the background');
    const blitName = name + '-transparent-blit';
    const blit = await replay(blitName, blitSource, 15,
        {3: '+a', 5: '-a', 10: '+b', 12: '-b'}, null, project(blitName, blitSource, spec));
    assert.equal(new Set([0, 3, 10].map(index => blit.frames[index].sha256)).size, 3);
    receipt.push({spec, geometry, blit});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
