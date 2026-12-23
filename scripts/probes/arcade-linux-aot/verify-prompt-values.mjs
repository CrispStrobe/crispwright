// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-prompt-values.mjs');
const setup = `scene.setBackgroundColor(7)
const marker = sprites.create(img\`
    2 2 2
    2 4 2
    2 2 2
\`, SpriteKind.Player)
marker.setPosition(30, 60)
`;
const handler = lines => `${setup}let steps = 0
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
${lines}
    marker.y += 10
})
`;
const branches = `        marker.x += 40
    } else {
        marker.x -= 20
    }`;
const choose = (tries, reached) => `${setup}let tries = ${tries}
pause(100)
if (tries == 1) {
    marker.x = 10
} else ${reached}
marker.y = 90
`;
// PXT truncates the new total, not the change, so a tiny loss costs a life.
const fractions = `${setup}info.setScore(7.9)
info.setLife(3)
let ratio = 0
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ratio = info.score() / 4
    info.changeScoreBy(ratio)
    info.changeLifeBy(-0.000006)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    info.setScore(Math.abs(-25.5) / 2)
    info.setLife(info.score() / 5)
    info.changeScoreBy(-13.5)
})
`;
const edges = presses => Object.fromEntries(presses.flatMap(([frame, button]) =>
    [[frame, '+' + button], [frame + 2, '-' + button]]));
const range = (from, to) => Array.from({length: to - from}, (_, index) => index + from);
// PXT first presents a confirmation on its next 200 ms flush and an answered
// prompt closes on a separate condition poll. The stored form of each prompt
// has the same offsets, so those frames are compared between the two forms.
const cases = [
    {name: 'ask-in-handler', frames: 60, presses: [[3, 'a'], [35, 'a']], offset: [...range(3, 20), 35],
        nested: handler(`    if (game.ask("Take the key?")) {\n${branches}`),
        stored: handler(`    let yes = game.ask("Take the key?")\n    if (yes) {\n${branches}`)},
    {name: 'ask-declined', frames: 60, presses: [[3, 'a'], [35, 'b']], offset: [...range(3, 20), 35],
        nested: handler(`    if (!game.ask("Take the key?")) {\n${branches}`),
        stored: handler(`    let yes = game.ask("Take the key?")\n    if (!yes) {\n${branches}`)},
    {name: 'ask-else-if', frames: 60, presses: [[35, 'b']], offset: [...range(5, 20), 35, 36, 37],
        nested: choose(2, 'if (!game.ask("Leave?")) {\n    marker.x = 100\n}'),
        stored: choose(2, '{\n    let leave = game.ask("Leave?")\n    if (!leave) {\n        marker.x = 100\n    }\n}')},
    {name: 'ask-not-reached', frames: 20, presses: [],
        nested: choose(1, 'if (!game.ask("Leave?")) {\n    marker.x = 100\n}')},
    {name: 'ask-splash', frames: 70, presses: [[35, 'a'], [55, 'a']], offset: [...range(5, 20), 35, 36, 37, 57],
        nested: `${setup}pause(100)\ngame.splash(game.ask("Ready?"))\nmarker.y = 90\n`,
        stored: `${setup}pause(100)\nlet ready = game.ask("Ready?")\nlet shown = ready ? "true" : "false"\ngame.splash(shown)\nmarker.y = 90\n`},
    {name: 'number-arithmetic', frames: 50, offset: [25, 26],
        presses: [[3, 'a'], [10, 'right'], [14, 'a'], [20, 'down'], [24, 'down'], [28, 'down'], [32, 'a']],
        nested: handler('    steps = game.askForNumber("Steps", 2, true) * 10 + 5\n    marker.x = steps'),
        stored: handler('    let entry = game.askForNumber("Steps", 2, true)\n    steps = entry * 10 + 5\n    marker.x = steps')},
    {name: 'number-absolute', frames: 50, presses: [[6, 'a'], [12, 'down'], [16, 'down'], [20, 'down'], [24, 'down'], [28, 'a']],
        nested: `${setup}let size = 0\nsize = Math.abs(game.askForNumber("Size", 2, true))\nmarker.x = 40 + size\n`,
        stored: `${setup}let size = 0\nlet entry = game.askForNumber("Size", 2, true)\nsize = Math.abs(entry)\nmarker.x = 40 + size\n`},
    {name: 'number-declared', frames: 50, presses: [[6, 'a'], [12, 'down'], [16, 'down'], [20, 'down'], [24, 'down'], [28, 'a']],
        nested: `${setup}const size = game.askForNumber("Size", 2, true) * 2.5 + 1\nmarker.x = 40 + size\n`,
        stored: `${setup}const entry = game.askForNumber("Size", 2, true)\nconst size = entry * 2.5 + 1\nmarker.x = 40 + size\n`},
    {name: 'string-splash', frames: 70, offset: [28, 29],
        presses: [[6, 'a'], [12, 'down'], [16, 'down'], [20, 'down'], [24, 'right'], [28, 'a'], [48, 'a']],
        nested: `${setup}game.splash(game.askForString("Name", 3, true))\nmarker.y = 90\n`,
        stored: `${setup}let who = game.askForString("Name", 3, true)\ngame.splash(who)\nmarker.y = 90\n`},
    {name: 'fractional-info', frames: 40, presses: [[4, 'a'], [12, 'a'], [20, 'b'], [30, 'a']], nested: fractions}
];
const only = process.env.BW_ARCADE_PROMPT_CASE;
const proofs = [], failures = [];
let compared = 0;
for (const {name, nested, stored, frames, presses, offset = []} of cases) {
    if (only && only !== name) continue;
    try {
        const sampled = range(0, frames).filter(index => !offset.includes(index));
        const proof = await replay(name, nested, frames, edges(presses), sampled);
        compared += sampled.length;
        const native = [];
        if (stored) {
            await replay(name + '-stored', stored, frames, edges(presses), sampled);
            for (const index of range(0, frames)) {
                const [actual, expected] = await Promise.all([name, name + '-stored'].map(work =>
                    readFile(join(output, work, `frame-${index}.rgb`))));
                assert.ok(actual.equals(expected), `${name} frame ${index} must match its stored prompt`);
                native.push(createHash('sha256').update(actual).digest('hex'));
            }
        }
        proofs.push({...proof, offset, ...(stored && {native})});
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 600)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({compared, proofs}, null, 2) + '\n');
console.log(`${proofs.length} prompt value replays matched pinned PXT in ${compared} frames.`);
