// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {hostDirectory} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {readArcadeProbeProject} from './project.mjs';

const {output, replay} = await createGameplayReplay('verify-score-waits.mjs', {captureMusic: true});
const taps = {3: '+a', 5: '-a', 13: '+b', 15: '-b', 28: '+a', 30: '-a'};
const scoreTaps = {3: '+a', 5: '-a', 7: '+b', 9: '-b', 28: '+a', 30: '-a'};
// The frame handler moves the marker, so both sides show each resumed script on the same frame.
const marker = `const marker = sprites.create(img\`5 5 5\`, SpriteKind.Food)
marker.setPosition(20, 60)
let step = 0
game.onUpdate(function () { marker.x = 20 + step * 7 })
`;
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const frames = `[img\`2 2 2\n2 . 2\`, img\`7 7 7\n7 . 7\`, img\`9 9 9\n9 . 9\`]`;
const hero = `const hero = sprites.create(img\`2 2 2\n2 2 2\`, SpriteKind.Player)\nhero.setPosition(20, 30)\n`;

const gallery = await readFile(join(hostDirectory, 'project-tilemaps', 'tilemap.g.jres'), 'utf8');
const mapSource = `tiles.setCurrentTilemap(assets.tilemap\`levelA\`)
${marker}${pressed('A', '    tiles.setCurrentTilemap(assets.tilemap`levelB`)\n    step += 1')}`;
const mapFiles = {
    'pxt.json': JSON.stringify({name: 'tagged-map', dependencies: {device: '*'}, files: ['tilemap.g.jres', 'main.ts']}),
    'tilemap.g.jres': gallery, 'main.ts': mapSource
};
// PXT turns the numbered class into static fields that a generated method fills.
const python = {
    'pxt.json': JSON.stringify({name: 'numbered-class', dependencies: {device: '*'}, files: ['main.py'], preferredEditor: 'pyprj'}),
    'main.py': `class Direction:
    LEFT = -1
    STILL = 0
    RIGHT = 4

heading = Direction.STILL
hero = sprites.create(img("""
    2 2 2
    2 2 2
"""), SpriteKind.player)

def turn_right():
    global heading
    heading = Direction.RIGHT if heading == Direction.LEFT else Direction.LEFT

def turn_left():
    global heading
    heading = Direction.STILL

def move():
    if heading != Direction.STILL:
        hero.x += heading

controller.A.on_event(ControllerButtonEvent.PRESSED, turn_right)
controller.B.on_event(ControllerButtonEvent.PRESSED, turn_left)
game.on_update(move)
`
};
const translated = await readArcadeProbeProject('pxt.json', path => python[path]);
assert.match(translated['main.ts'], /static LEFT: number[\s\S]*Direction\.__initDirection\(\)/);

const cases = [
    ['score-pause', `${marker}info.onScore(3, function () { step += 1\npause(110)\nstep += 2 })
${pressed('A','    info.changeScoreBy(3)\n    step += 4')}${pressed('B','    info.setScore(0)\n    step += 1')}`, scoreTaps],
    ['score-replaced-and-order', `${marker}info.onScore(5, function () { step += 1 })
info.onScore(2, function () { pause(70)\nstep += 2 })
info.onScore(5, function () { step += 3\npause(50) })
${pressed('A','    info.changeScoreBy(6)\n    step += 1')}${pressed('B','    info.changeScoreBy(-6)\n    step -= 5')}`, scoreTaps],
    ['score-sets-score', `${marker}info.onScore(4, function () { info.setScore(0)\npause(70)\nstep += 2 })
${pressed('A','    info.changeScoreBy(4.7)\n    step += 1')}${pressed('B','    info.setScore(9)\n    step -= 1')}`, scoreTaps],
    ['score-named-registration-later', `${marker}function won () { music.play(music.tonePlayable(262, 135), music.PlaybackMode.UntilDone)\nstep += 3 }
${pressed('A','    info.changeScoreBy(1)\n    step += 1')}${pressed('B','    info.setScore(0)')}pause(100)\ninfo.onScore(1, won)
`, scoreTaps],
    ['score-overlap', `${marker}const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
hero.setPosition(20, 30)\nhero.vx = 60\nconst food = sprites.create(img\`7 7 7\`, SpriteKind.Enemy)\nfood.setPosition(35, 30)
info.onScore(1, function () { hero.vx = 0\npause(90)\nhero.vy = 40\nstep += 1 })
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()\n    info.changeScoreBy(1)\n    step += 2 })\n`, scoreTaps],
    ['until-button', `${marker}let ready = false
${pressed('A','    step += 1\n    pauseUntil(() => ready)\n    step += 2')}${pressed('B','    ready = true')}`, scoreTaps],
    ['until-overlap-timeout', `${marker}let ready = false\nconst hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
hero.setPosition(20, 30)\nhero.vx = 60\nconst food = sprites.create(img\`7 7 7\`, SpriteKind.Enemy)\nfood.setPosition(35, 30)
function hold () { pauseUntil(() => ready, 130)\nstep += 1 }
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()\n    hold()\n    sprite.vx = -30 })\n`, scoreTaps],
    ['until-background', `${marker}let ready = false
${pressed('B','    ready = true')}forever(function () { pauseUntil(() => ready)\nready = false\nstep += 3 })\n`, scoreTaps],
    ['interval', `${marker}${hero}let time = 90\n${pressed('A',`    animation.runImageAnimation(hero, ${frames}, time, false)\n    time = 50\n    step += 1`)}${pressed('B',`    animation.runImageAnimation(hero, ${frames}, time, true)\n    time = 0`)}`],
    ['renderable', `${marker}${hero}hero.z = 3
scene.createRenderable(5, (target, camera) => {
    target.fillRect(10, 20, 30, 12, 4)
    target.drawRect(8, 18, 34 + step, 16, 7)
    target.drawLine(0, 0, 159, 40 + step * 9, 5)
    target.drawLine(150, -20, 90 - step, 140, 9)
    target.drawRect(100, 100, -20, 15, 3)
    target.drawRect(-5, 90, 30, 90, 8)
})
scene.createRenderable(-30, function (area) { area.fillRect(0, 50, 60, 20, 6)\narea.drawLine(70, 5, 70, 90, 2) })
scene.createRenderable(2, () => { screen.drawRect(15, 25, 12, 12, 1) })
game.onPaint(function () { screen.drawLine(5, 110, 60, 80, step + 1) })
hero.vx = 40
${pressed('A','    step += 1')}${pressed('B','    step += 2')}`],
    ['destroyed-own', `${marker}
sprites.onDestroyed(SpriteKind.Enemy, function (sprite) { step = step * 2 })
${pressed('A',`    const foe = sprites.create(img\`3 3 3\`, SpriteKind.Enemy)
    foe.setPosition(30, 20)
    foe.lifespan = 170
    foe.onDestroyed(() => { step += 9 })
    foe.onDestroyed(() => { step += 1 })`)}${pressed('B',`    const shot = sprites.create(img\`8 8 8\`, SpriteKind.Projectile)
    shot.setPosition(60, 90)
    shot.onDestroyed(function () { step += 3 })
    shot.destroy()
    step += 1`)}`],
    ['effect-argument', `${marker}${hero}function burst (target: Sprite, effect: effects.ParticleEffect, cell?: tiles.Location) {
    target.startEffect(effect, 300)
    if (cell) { step += 5 }
    step += 1
}
burst(hero, effects.fire)
burst(marker, effects.spray, undefined)
burst(marker, effects.trail, tiles.getTileLocation(1, 1))
`],
    ['reference-test', `${marker}class Foe { hp: number\n constructor (hp: number) { this.hp = hp } }
let foe: Foe = null
function hit () { if (foe && foe.hp > 0) { foe.hp -= 1\nstep += 1 } else if (!foe) { step += 4 }
 step += foe ? 1 : 2 }
${pressed('A','    hit()')}${pressed('B','    foe = new Foe(2)\n    hit()')}`],
    ['namespace-parameter', `namespace helper {
    export function turn (sprite: Sprite, amount: number) { sprite.x += amount
sprite.y -= 1 }
}
${marker}let sprite = sprites.create(img\`2 2 2\`, SpriteKind.Player)
let amount = 5
game.stats = true
${pressed('A', '    helper.turn(sprite, amount)\n    step += 1')}${pressed('B', '    helper.turn(marker, 3)\n    game.stats = false\n    helper.turn(sprite, -9)')}`],
    ['page-messages', `${marker}control.simmessages.onReceived('score', function (message) { step += 9 })
${pressed('A', "    control.simmessages.send('score', null)\n    step += 1")}`],
    ['paint-locals', `${marker}let left = 65
game.onPaint(function () {
    screen.fillRect(0, 0, 160, 18, 1)
    let minutes = Math.floor(left / 60)
    let seconds = left % 60
    let clock = minutes + ':' + (seconds < 10 ? '0' : '') + seconds
    screen.print('L ' + left, 5, 5, 9)
    screen.print(clock, 62, 5, 2)
    for (let i = 0; i < 4; i++) {
        const x = i * 12
        if (i % 2 == 0) { screen.fillRect(x, 100, 8, 5 + i, 7) } else { screen.fillRect(x, 104, 8, 5, 8) }
    }
})
scene.createRenderable(4, function (target) {
    const edge = left % 50
    target.drawRect(edge, 40, 20, 10, 5)
})
${pressed('A', '    left += -8\n    step += 1')}${pressed('B', '    left = 121')}`],
    // Both dialogs open and close one frame apart in replays, so these sample the frames around that.
    ['game-over-emoji', `${marker}game.setGameOverMessage(false, '😔GAME OVER!😔')
${pressed('A', '    game.gameOver(false)')}`, {3: '+a', 5: '-a'}, [0, 2, 26, 30, 44]],
    ['splash-emoji', `${marker}${pressed('A', "    game.splash('🌕')\n    step += 1")}`, {3: '+a', 5: '-a', 36: '+a', 38: '-a'}, [0, 2, 26, 30, 34, 42, 44]],
    ['waiting-arguments', `${marker}function choose () { pause(78)
step += 1
return 2 }
function size () { pause(55)
step += 1
return step }
function show (choice: number, amount: number, target: Sprite, extra: number) { if (target == marker) step += choice * 2 + amount - extra }
${pressed('A', '    show(choose(), size(), marker, 2)\n    step += 1')}${pressed('B', '    if (step > 0) show(3, choose(), marker, step)')}`],
    ['any-button', `${marker}${pressed('A', '    step += 1\n    game.waitAnyButton()\n    step += 2')}
game.waitAnyButton()
marker.y += 10
game.waitAnyButton()
marker.y += 10`, {3: '+a', 5: '-a', 13: '+b', 15: '-b', 24: '+right', 26: '-right', 32: '+a', 34: '-a'}],
    ['unused-image', `const broken = image.ofBuffer(hex\`e4686800000000\`)
${marker}${pressed('A', '    step += 1')}`],
    ['melody-octaves', `${marker}${pressed('A', "    music.play(music.stringPlayable('C5 E5 C6 - A3 B', 500), music.PlaybackMode.UntilDone)\n    step += 1")}`,
        {3: '+a', 5: '-a'}],
    ['tagged-map', mapSource, taps, null, mapFiles],
    ['python-numbered-class', translated['main.ts'], taps, null, translated, python],
];

const sounded = musicTrace => musicTrace.filter(event => event.kind === 'instructions').flatMap(({bytes}) => {
    const data = Buffer.from(bytes);
    return Array.from({length: Math.floor(data.length / 12)}, (_, index) => index * 12)
        .filter(at => data.readUInt16LE(at + 2) && data.readUInt16LE(at + 4))
        .map(at => data.readUInt16LE(at + 2));
});

const only = process.env.BW_ARCADE_SCORE_WAIT_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps, sampled = null, ...project] of cases) {
    if (only && !only.split(',').includes(name)) continue;
    try {
        const {musicTrace, trace: _trace, ...proof} = await replay(name, source, 45, events, sampled, ...project);
        if (name.startsWith('melody-')) {
            const c = await readFile(join(output, name, 'game.c'), 'utf8');
            const [, table] = /arcade_audio_span \w+_spans\[\] = \{\n([\s\S]*?)\n\};/.exec(c);
            const native = table.split('\n').map(line => Number(line.match(/-?[\d.]+(?:e-?\d+)?/g)[3]));
            const changes = list => list.filter((hz, index) => hz !== list[index - 1]);
            proof.frequencies = changes(sounded(musicTrace));
            assert.ok(proof.frequencies.length > 2, `${name} PXT notes`);
            assert.deepEqual(changes(native), proof.frequencies, `${name} notes`);
        }
        proofs.push(proof);
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} score wait, paint and small API replays matched pinned PXT.`);
