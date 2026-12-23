// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-handler-effects.mjs', {captureMusic: true});
const taps = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+a', 15: '-a', 18: '+b', 20: '-b', 23: '+a', 25: '-a'};

// A 10 by 8 map: "t" is an overlap tile, "#" is a wall tile.
const tiles = '[img`.`, sprites.castle.tilePath5, sprites.builtin.brick]';
const map = (...rows) => {
    const grid = Array.from({length: 8}, (_, y) => (rows[y] || '').padEnd(10, '.'));
    const cells = grid.map(row => [...row].map(cell => '0' + ['.', 't', '#'].indexOf(cell)).join('')).join('');
    const walls = grid.map(row => [...row].map(cell => cell === '#' ? '2' : '.').join(' ')).join('\n');
    return `tiles.createTilemap(hex\`0a000800${cells}\`, img\`\n${walls}\n\`, ${tiles}, TileScale.Sixteen)`;
};
const room = `tiles.setCurrentTilemap(${map('', '', '...t.t.#', '........', '........', '.......#')})\n`;
const actor = `const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
hero.setPosition(24, 40)
hero.vx = 100
`;
const marker = `const marker = sprites.create(img\`5 5 5\`, SpriteKind.Food)
marker.setPosition(100, 90)
`;
const wall = body => `scene.onHitWall(SpriteKind.Player, function (sprite, location) {\n${body}\n})\n`;
const tile = (body, image = 'sprites.castle.tilePath5') =>
    `scene.onOverlapTile(SpriteKind.Player, ${image}, function (sprite, location) {\n${body}\n})\n`;
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;

const cases = [
    ['tile-destroys-kind', `${room}${actor}for (let i = 0; i < 4; i++) {
    const food = sprites.create(img\`5 5 5\`, SpriteKind.Food)
    food.setPosition(20 + i * 20, 90)
}
sprites.onDestroyed(SpriteKind.Food, function (sprite) { hero.y += 1 })
${tile('    sprites.destroyAllSpritesOfKind(SpriteKind.Food)')}`],
    ['tile-scales', `${room}${actor}${marker}${tile('    marker.scale += 0.3')}`],
    ['wall-edits-tile', `${room}${actor}${marker}${wall(`    tiles.setTileAt(location, sprites.castle.tilePath5)
    marker.x += 3`)}${tile('    marker.y += 1')}`],
    ['wall-opens', `${room}${actor}${wall(`    tiles.setWallAt(location, false)
    sprite.vx = 60`)}`],
    ['wall-changes-map', `${room}${actor}hero.vy = 10
${marker}${wall(`    tiles.setCurrentTilemap(${map('', '', '', 't.tttttttt', 't.tttttttt')})
    sprite.vy = 30`)}${tile('    marker.x += 1')}`],
    ['wall-moves-sprite', `${room}${actor}${wall('    sprite.setPosition(24, 60)\n    sprite.vx = 80')}`],
    ['wall-coordinate', `${room}${actor}${marker}${wall('    sprite.x -= 30\n    marker.y -= 4')}`],
    ['wall-motion', `${room}${actor}${wall('    sprite.vx += -160\n    sprite.ay = 200\n    sprite.fx = 20')}`],
    ['wall-control', `${room}${actor}${marker}${wall(`    sprite.vx = 0
    controller.moveSprite(marker, 80, 80)`)}`, {25: '+right', 30: '-right'}],
    ['wall-creates', `${room}${actor}${wall(`    const spark = sprites.create(img\`7 7 7\`, SpriteKind.Food)
    spark.setPosition(sprite.x, sprite.y + 20)
    spark.vy = 40
    sprite.vx = -100`)}`],
    ['wall-rebinds', `${room}${actor}let extra: Sprite = null
${wall(`    if (extra) { extra.destroy() }
    extra = sprites.create(img\`7 7 7\`, SpriteKind.Food)
    extra.setPosition(60, 90)
    extra.vx = 50
    sprite.vx = -100`)}game.onUpdate(function () {
    if (extra) { extra.y -= 1 }
})
`],
    ['tile-rebinds-projectile', `${room}${actor}let shot: Sprite = null
${tile(`    shot = sprites.createProjectileFromSprite(img\`7 7 7\`, sprite, 0, 60)`)}game.onUpdate(function () {
    if (shot) { shot.x += 1 }
})
`],
    ['nested-registration', `${room}${actor}let bonus = 0
${pressed('A', `    bonus += 1
    controller.B.onEvent(ControllerButtonEvent.Pressed, function () { hero.y += bonus * 4 })`)}`],
    ['conditional-registration', `${actor}let count = 0
function arm () {
    if (count % 2 == 0) {
        controller.B.onEvent(ControllerButtonEvent.Pressed, function () { hero.y += 5 })
    } else {
        controller.B.onEvent(ControllerButtonEvent.Pressed, function () { hero.y -= 9 })
    }
    count += 1
}
${pressed('A', '    arm()')}`],
    ['repeated-overlap', `${actor}${marker}marker.setPosition(80, 40)
${pressed('A', `    sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) { otherSprite.y += 1 })`)}`],
    ['named-handlers', `${room}${actor}${marker}marker.setPosition(60, 40)
function touch (sprite: Sprite, otherSprite: Sprite) {
    otherSprite.y += 1
    sprite.vy = 5
}
function step () { hero.y += 6 }
function land (sprite: Sprite) { sprite.vx = 40 }
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, touch)
scene.onOverlapTile(SpriteKind.Player, sprites.castle.tilePath5, land)
controller.A.onEvent(ControllerButtonEvent.Pressed, step)
`],
    ['timer-captures', `${room}${actor}${tile(`    timer.after(130, function () {
        sprite.y += 1
        tiles.setTileAt(location, sprites.builtin.brick)
    })`)}`, {}, {Timers: 'github:microsoft/arcade-timers#v1.1.0'}],
    ['inline-kind', `${actor}const other = sprites.create(img\`5 5 5\`, SpriteKind.create())
other.setPosition(70, 40)
const third = sprites.create(img\`7 7 7\`, SpriteKind.create())
third.setPosition(90, 40)
game.onUpdate(function () { third.y = 40 + (third.kind() - other.kind()) * 10 })
`],
    ['math-map', `${actor}hero.scale = 2
game.onUpdate(function () {
    hero.y = Math.map(hero.x, 20, 120, 90, 20)
    hero.setScale(Math.map(hero.x, 20, 120, 1, 4), ScaleAnchor.Middle)
})
`]
];

// The sounds are compared as synthesizer instructions: wave, frequencies, length and volumes.
const shapes = ['Sine', 'Square', 'Triangle', 'Sawtooth', 'Noise'];
const effects = ['None', 'Vibrato', 'Tremolo', 'Warble'];
const curves = ['Linear', 'Curve', 'Logarithmic'];
const sound = (shape, effect, curve, from, to, start, end, ms) =>
    `music.createSoundEffect(WaveShape.${shape}, ${from}, ${to}, ${start}, ${end}, ${ms}, SoundExpressionEffect.${effect}, InterpolationCurve.${curve})`;
const sounds = [];
effects.forEach((effect, i) => curves.forEach((curve, j) => sounds.push([
    `sound-${effect}-${curve}`.toLowerCase(),
    sound(shapes[(i + j) % shapes.length], effect, curve, 400 + 1200 * j, 2600 - 700 * i, j ? 255 : 100, j ? 0 : 255, 300 + 37 * i)
])));
sounds.push(['sound-low', sound('Sine', 'Warble', 'Linear', 200, 0, 255, 20, 200)]);
sounds.push(['sound-short', sound('Triangle', 'Vibrato', 'Curve', 900, 300, 200, 50, 12)]);
sounds.push(['sound-one-step', sound('Triangle', 'Vibrato', 'Curve', 900, 300, 200, 50, 8)]);
// The frame handler moves the sprite, so both sides show the resumed script on the same frame.
for (const [name, effect] of sounds) {
    cases.push([name, `const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
let jump = ${effect}
let moves = 0
${pressed('A', name === 'sound-one-step' ? `    moves = 1
    music.play(jump, music.PlaybackMode.UntilDone)` : `    music.play(jump, music.PlaybackMode.UntilDone)
    moves = 1`)}
game.onUpdate(function () {
    hero.x += 10 * moves
    moves = 0
})`, {3: '+a', 5: '-a'}]);
}

function pxtInstructions (musicTrace) {
    const rows = [];
    let at = 0;
    for (const {bytes} of musicTrace.filter(event => event.kind === 'instructions')) {
        const data = Buffer.from(bytes);
        for (let offset = 0; offset + 12 <= data.length; offset += 12) {
            const ms = data.readUInt16LE(offset + 4);
            const row = [at, ms, data[offset], data.readUInt16LE(offset + 2), data.readUInt16LE(offset + 10),
                data.readUInt16LE(offset + 6), data.readUInt16LE(offset + 8)];
            at += ms;
            if (ms && (row[5] || row[6])) rows.push(row);
        }
    }
    return rows;
}
async function nativeInstructions (name) {
    const c = await readFile(join(output, name, 'game.c'), 'utf8');
    const table = /arcade_audio_span \w+_spans\[\] = \{\n([\s\S]*?)\n\};/.exec(c);
    // The host multiplies a span by its default 128/255 volume, and PXT's volumes are out of 1024.
    return (table ? table[1].split('\n') : []).map(line => {
        const [first, length, wave, low, high, gain, end] = line.match(/-?[\d.]+(?:e-?\d+)?/g).map(Number);
        return [first / 48, length / 48, wave, low, high, ...[gain, end].map(level => Math.round(level * 1024 * 128 / 255))];
    });
}

const only = process.env.BW_ARCADE_HANDLER_EFFECT_CASE;
const proofs = [], failures = [];
let instructions = 0;
for (const [name, source, events = taps, dependencies] of cases) {
    if (only && !name.startsWith(only)) continue;
    try {
        const files = dependencies && {'main.ts': source, 'pxt.json': JSON.stringify({
            name, files: ['main.ts'], dependencies: {device: '*', ...dependencies}
        })};
        const {musicTrace, trace: _trace, ...proof} = await replay(name, source, 36, events, null, files);
        if (name.startsWith('sound-')) {
            const expected = pxtInstructions(musicTrace);
            assert.equal(expected.length > 0, name !== 'sound-one-step', `${name} PXT instructions`);
            assert.deepEqual(await nativeInstructions(name), expected, `${name} instructions`);
            instructions += expected.length;
            proof.instructions = expected;
        }
        proofs.push(proof);
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} handler effect replays and ${instructions} sound instructions matched pinned PXT.`);
