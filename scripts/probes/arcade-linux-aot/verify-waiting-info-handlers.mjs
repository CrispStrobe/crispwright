// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay('verify-waiting-info-handlers.mjs');
const setup = `scene.setBackgroundColor(7)
const marker = sprites.create(img\`
    2 2 2
    2 4 2
    2 2 2
\`, SpriteKind.Player)
marker.setPosition(30, 60)
marker.vx = 50
`;
// This badge crosses the life display and renders after the HUD.
const badge = `const badge = sprites.create(img\`
    5 5 5 5 5 5
    5 8 8 8 8 5
    5 5 5 5 5 5
\`, SpriteKind.Player)
badge.setPosition(12, 5)
badge.z = 200
`;
const countdownPause = setup + badge + `info.setScore(4)
info.startCountdown(0.1)
info.onCountdownEnd(() => {
    marker.y += 10
    pause(200)
    marker.y += 20
    info.changeScoreBy(1)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { marker.x += 7 })
`;
const pauseThenSplash = setup + badge + `info.setScore(5)
info.startCountdown(0.1)
info.onCountdownEnd(() => {
    pause(200)
    game.splash("Your pulse rate is " + info.score() * 4)
    marker.y += 20
})
`;
const splashThenLife = setup + badge + `info.setLife(3)
info.startCountdown(0.1)
info.onCountdownEnd(() => {
    game.splash("Lost one life")
    info.changeLifeBy(-1)
    marker.y += 15
})
`;
const lifePause = setup + badge + `info.setLife(1)
info.startCountdown(5)
info.onLifeZero(() => {
    scene.setBackgroundColor(9)
    pause(200)
    marker.y += 20
    info.setLife(2)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { info.changeLifeBy(-1) })
`;
const lifeOver = setup + badge + `info.setLife(1)
info.onLifeZero(() => {
    marker.y += 10
    pause(100)
    game.over(false)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { info.changeLifeBy(-1) })
`;
const lifeThenCountdown = setup + badge + `info.setLife(1)
info.startCountdown(0.1)
info.onLifeZero(() => {
    pause(100)
    marker.y += 10
})
info.onCountdownEnd(() => {
    pause(100)
    marker.y += 20
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { info.changeLifeBy(-1) })
`;
const twoDialogs = setup + badge + `info.setLife(1)
info.startCountdown(5)
info.onLifeZero(() => {
    game.showLongText("First message", DialogLayout.Bottom)
    if (marker.y == 60) {
        const late = sprites.create(img\`3 3 3 3\`, SpriteKind.Player)
        late.setPosition(100, 40)
        game.splash("Second")
    }
    marker.y += 20
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { info.changeLifeBy(-1) })
`;
const players = setup + `let linkedPlayers = info.player1.number + info.player2.number + info.player3.number + info.player4.number
info.player2.setLife(1)
info.player4.setLife(1)
info.player2.onLifeZero(() => {
    pause(100)
    marker.y += 10
})
info.player4.onLifeZero(() => {
    pause(60)
    marker.y += 20
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    info.player4.setLife(0)
    info.player2.setLife(0)
})
`;
const procedure = setup + `function level(step: number) {
    marker.y += step
    pause(100)
    marker.y += step
}
info.startCountdown(0.1)
info.onCountdownEnd(function () { level(6) })
`;
const music = setup + badge + `info.setLife(1)
info.onLifeZero(() => {
    marker.y += 10
    music.playTone(262, 200)
    marker.y += 20
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { info.changeLifeBy(-1) })
`;
const confirmation = setup + badge + `info.setLife(1)
info.onLifeZero(() => {
    let again = game.ask("Again?")
    if (again) marker.y += 20
    else marker.y -= 20
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => { info.changeLifeBy(-1) })
`;

// PXT resumes a dialog caller and restarts the scene on successive 50 ms polls.
// Each input closes its dialog so that the scene restarts on a native frame.
// The preceding poll then falls between a native frame and its PXT sample 10 ms
// later. The optional last entry lists such frames, which are not comparable.
// PXT also presents game.ask on its next 200 ms background flush, while the
// native host presents it at once, so that case skips the frames in between.
const beforeFlush = Array.from({length: 17}, (_, index) => index + 3);
const press = {3: '+a', 5: '-a'};
const cases = [
    ['countdown-pause', countdownPause, 40, {10: '+a', 12: '-a'}],
    ['countdown-pause-splash', pauseThenSplash, 60, {37: '+a', 39: '-a'}, [37]],
    ['countdown-splash-life', splashThenLife, 50, {22: '+a', 24: '-a'}, [22]],
    ['life-pause', lifePause, 40, press],
    ['life-pause-over', lifeOver, 60, press],
    ['life-then-countdown', lifeThenCountdown, 40, press],
    ['life-two-dialogs', twoDialogs, 90, {3: '+b', 5: '-b', 31: '+a', 32: '-a', 60: '+a', 62: '-a'}, [60]],
    ['players-wait-in-order', players, 40, press],
    ['countdown-procedure', procedure, 30, {}],
    ['life-music', music, 40, press],
    ['life-confirmation', confirmation, 60, {3: '+b', 5: '-b', 35: '+a', 37: '-a'}, [...beforeFlush, 35]]
];
const only = process.env.BW_ARCADE_HUD_WAIT_CASE;
const proofs = [], failures = [];
for (const [name, source, frames, events, skipped = []] of cases) {
    if (only && only !== name) continue;
    try {
        proofs.push(await replay(name, source, frames, events,
            Array.from({length: frames}, (_, index) => index).filter(index => !skipped.includes(index))));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 600)}`);
    }
}
assert.deepEqual(failures, []);
// Score events still run inside the score write.
assert.throws(() => lowerArcadeProbe('info.onScore(1, () => { pause(100) })\ninfo.setScore(1)', 'main.ts'));
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} waiting HUD replays matched pinned PXT.`);
