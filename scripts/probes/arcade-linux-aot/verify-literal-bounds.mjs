// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay('verify-literal-bounds.mjs', {captureMusic: true});
const art = (width, height, pixel) => 'img`\n' + Array.from({length: height}, (_, y) =>
    Array.from({length: width}, (_, x) => pixel(x, y)).join(' ')).join('\n') + '\n`';
const checks = (width, height, odd = '4', even = '9') => art(width, height, (x, y) =>
    (x >> 3) + (y >> 3) & 1 ? odd : even);
const press = {3: '+a', 5: '-a'};
const marker = `scene.setBackgroundColor(7)
const marker = sprites.create(img\`2 2 2\`, SpriteKind.Player)
marker.setPosition(20, 30)
marker.vx = 50
`;

const rows = `scene.setBackgroundColor(7)
const uneven = sprites.create(img\`
    2 2 2 2 2 2

    2 3
    2 2 2 2
    . . 5 5 5 5 5 5
    2
\`, SpriteKind.Player)
uneven.setPosition(30, 30)
uneven.vx = 40
const older = sprites.create(img\`
    # T t N n G g 8 9
    A a R B b P C c p
    D d O E e Y F f W

    . 0 . . T
\`, SpriteKind.Enemy)
older.setPosition(100, 60)
older.setFlag(SpriteFlag.BounceOnWall, true)
older.vy = 30
const pictures = [img\`
    1 1 1

    1
\`, img\`
    4 4
    4 4 4 4
\`]
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, (one, other) => { one.y += 9 })
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    uneven.setImage(pictures[1])
    uneven.x = 100
    uneven.y = 60
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { uneven.setImage(pictures[0]) })
`;
const sprites = `scene.setBackgroundColor(7)
const floor = sprites.create(${checks(512, 8)}, SpriteKind.Enemy)
floor.setPosition(80, 100)
const border = sprites.create(${checks(16, 500, '3', '5')}, SpriteKind.Food)
border.setPosition(150, 60)
border.vy = -40
floor.vx = 60
const player = sprites.create(${checks(16, 16, '1', '2')}, SpriteKind.Player)
player.setPosition(60, 60)
player.vy = 50
player.vx = 45
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, (one, other) => {
    one.vy = -60
    other.y += 3
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, (one, other) => { one.vx = -45 })
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { floor.left = 40 })
`;
const animation = `scene.setBackgroundColor(7)
const actor = sprites.create(img\`2\`, SpriteKind.Player)
actor.setPosition(80, 60)
animation.runImageAnimation(actor, [
    ${checks(160, 120)},
    ${checks(53, 90, '3', '5')},
    ${checks(160, 130, '1', '2')}
], 100, true)
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { animation.stopAnimation(animation.AnimationTypes.All, actor) })
`;
const actions = `scene.setBackgroundColor(7)
const other = sprites.create(img\`2\`, SpriteKind.Player)
other.setPosition(40, 60)
const still = animation.createAnimation(1, 100000000000)
still.addAnimationFrame(${checks(70, 66, 'c', 'd')})
const quick = animation.createAnimation(2, 90)
quick.addAnimationFrame(${checks(66, 70, 'c', 'd')})
quick.addAnimationFrame(${checks(20, 20, 'e', 'f')})
animation.attachAnimation(other, still)
animation.attachAnimation(other, quick)
animation.setAction(other, 1)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { animation.setAction(other, 2) })
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { quick.setInterval(100000000000) })
`;
const dialog = (width, height, layout, cursor = '') => marker + `game.setDialogFrame(${art(width, height, (x, y) =>
    '.123456789abcde'[(Math.floor(3 * x / width) + 3 * Math.floor(3 * y / height)) + (x + y) % 5])})
${cursor}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    game.showLongText("Large frames keep the text near the border and draw over themselves on every page of this message.", DialogLayout.${layout})
    marker.y += 20
})
`;
const colors = marker + `controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.setBackgroundColor(50)
    marker.y = scene.backgroundColor()
})
let next = 115
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.setBackgroundColor(next)
    marker.y = scene.backgroundColor() - 60
    next = -3
})
`;
const shake = (amplitude, duration) => marker + `controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.cameraShake(${amplitude}, ${duration})
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { scene.cameraShake(0, 100000000000) })
`;
const destroy = duration => `scene.setBackgroundColor(7)
const target = sprites.create(${checks(16, 16)}, SpriteKind.Enemy)
target.setPosition(80, 60)
const marker = sprites.create(img\`2 2 2\`, SpriteKind.Player)
marker.setPosition(20, 30)
sprites.onDestroyed(SpriteKind.Enemy, sprite => { marker.y += 11 })
target.destroy(effects.fire, ${duration})
`;
const tempo = marker + `controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    music.play(music.stringPlayable("C5 A - G F E D C ", 601), music.PlaybackMode.UntilDone)
    marker.y += 20
    music.playMelody("E B C5 A B G A F ", 1000)
    marker.y += 20
})
`;

// The two condition clocks can be one sample apart when a handler resumes and
// when the cursor blinks. Dialogs with small frames differ on the same samples.
const except = (count, ...skipped) => Array.from({length: count}, (_, index) => index)
    .filter(index => !skipped.includes(index));
const pages = {3: '+a', 5: '-a', 18: '+a', 20: '-a', 30: '+a', 32: '-a'};
const animationFiles = source => ({
    'pxt.json': JSON.stringify({name: 'actions', files: ['main.ts'], dependencies: {device: '*', animation: '*'}}),
    'main.ts': source
});
const cases = [
    ['image-rows', rows, 40, {8: '+a', 10: '-a', 24: '+b', 26: '-b'}],
    ['large-sprites', sprites, 60, {20: '+a', 22: '-a'}],
    ['large-animation-frames', animation, 50, {12: '+a', 14: '-a', 30: '+b', 32: '-b'}],
    ['large-action-frames', actions, 50, {12: '+a', 14: '-a', 30: '+b', 32: '-b'}, null, animationFiles(actions)],
    ...[[42, 42, 'Bottom'], [42, 42, 'Left'], [66, 66, 'Center'], [66, 40, 'Top'], [90, 90, 'Right'],
        [100, 60, 'Left'], [140, 512, 'Bottom'], [140, 512, 'Full'], [180, 60, 'Left'],
        [512, 512, 'Bottom'], [512, 512, 'Full'],
        [36, 36, 'Full'], [36, 36, 'Bottom'], [24, 24, 'Bottom'], [39, 39, 'Bottom']]
        .map(([width, height, layout]) =>
            [`dialog-${width}x${height}-${layout.toLowerCase()}`, dialog(width, height, layout), 44, pages, except(44, 20, 31, 42)]),
    ...[[33, 'Bottom', 32, 32], [24, 'Bottom', 40, 40],
        [140, 'Full', 100, 107], [140, 'Bottom', 100, 107], [15, 'Center', 200, 30], [9, 'Top', 20, 300]]
        .map(([size, layout, width, height]) => [`cursor-${width}x${height}-${layout.toLowerCase()}-${size}`,
            dialog(size, size, layout, `game.setDialogCursor(${art(width, height, (x, y) =>
                (x + 2 * y) % 7 ? '.' : 'abc'[y % 3])})`), 60, pages, except(60, 20, 31, 42)]),
    ['background-colors', colors, 24, {3: '+a', 5: '-a', 8: '+b', 10: '-b', 14: '+b', 16: '-b'}],
    ['long-shake', shake(12, 100000000000), 40, {...press, 25: '+b', 27: '-b'}],
    ['wide-shake', shake(19000000000, 100), 20, press],
    ['shortest-destroy', destroy(0.1), 30],
    ['fractional-destroy', destroy(150.5), 30],
    ['fast-melodies', tempo, 60, press, except(60, 41)]
];
const only = process.env.BW_ARCADE_LITERAL_CASE;
const proofs = [], failures = [];
for (const replayArguments of cases) {
    const [name] = replayArguments;
    if (only && !name.startsWith(only)) continue;
    try {
        proofs.push(await replay(...replayArguments));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 600)}`);
    }
}
assert.deepEqual(failures, []);
for (const [source, message] of [
    ['sprites.create(img`2 z`)', /Expected a rectangular Arcade image/],
    [`sprites.create(${checks(513, 1)})`, /up to 512 × 512 pixels/],
    ['scene.setBackgroundColor(1.5)', /Integer must be between/],
    ['music.playMelody("C ", 15001)', /Integer must be between 1 and 15000/]
]) assert.throws(() => lowerArcadeProbe(source, 'main.ts'), message);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} literal-bound replays matched pinned PXT.`);
