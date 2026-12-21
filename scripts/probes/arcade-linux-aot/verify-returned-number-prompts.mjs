// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {buildArcadeProbe, compileArcadeProbeHost} from './build.mjs';
import {lowerArcadeProbe} from './lower.mjs';
import {readArcadeProbeProject} from './project.mjs';

const [destination] = process.argv.slice(2);
if (!destination || process.argv.length !== 3) {
    throw new Error('Usage: node verify-returned-number-prompts.mjs output-directory');
}
const output = resolve(destination);
await mkdir(output);
const host = compileArcadeProbeHost(join(output, 'host.o'));
const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};
const fractionalSource = `
let answer = Math.sqrt(4)
answer = game.askForNumber("Signed decimal", 4)
let marker = sprites.create(img\`9\`, SpriteKind.Player)
marker.x = 50 + answer * 10
marker.y = 60 + Math.round(100 * Math.roundWithPrecision(-0.125, 2))
let tiny = sprites.create(img\`8\`, SpriteKind.Player)
tiny.x = Math.round(10000 * Math.roundWithPrecision(0.004, 2))
tiny.y = 60 + Math.roundWithPrecision(-1.5, 0)
`;
const fractionalApp = await buildArcadeProbe(fractionalSource, join(output, 'decimal-entry'), 'decimal.ts', null, host);
const decimalKeys = ['key=-@20', 'key=2@20', 'key=.@20', 'key=.@20', 'key=5@20', 'key=enter@20', 'wait=40'];
const decimalTrace = execFileSync(fractionalApp.elfPath, ['--probe', fractionalApp.work, ...decimalKeys], {env, encoding: 'utf8'})
    .trim().split('\n').map(line => JSON.parse(line));
assert.deepEqual(decimalTrace.at(-1).sprites.map(({x, y}) => [x, y]), [[25, 48], [40, 59]]);
const authored = {
    'pxt.json': JSON.stringify({name: 'prompt-results', dependencies: {device: '*'},
        files: ['main.py'], preferredEditor: 'pyprj'}),
    'main.py': `def choose():
    return game.ask_for_number("Choose type", 1)

def measure(offset: number):
    original_offset = offset * 2
    measured = game.ask_for_number("Temperature", 2)
    return measured + original_offset

def pass_result(offset: number):
    return measure(offset)

kind = choose()
temp = pass_result(kind)
result_marker = sprites.create(img("9"), SpriteKind.player)
result_marker.set_position(temp, kind * 10)

def on_a_pressed():
    local_temp = pass_result(5)
    result_marker.x = local_temp

controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)
`
};
const generated = await readArcadeProbeProject('pxt.json', path => authored[path]);
const results = await buildArcadeProbe(generated['main.ts'], join(output, 'python-prompt-results'), 'main.ts', generated, host);
assert.match(results.c, /#line 2 "main\.py"\ngame_dialog_number/);
assert.match(results.c, /#line 6 "main\.py"\ngame_dialog_number/);
const resultKeys = ['key=2@20', 'key=enter@20', 'wait=60', 'key=4@20', 'key=2@20', 'key=enter@20',
    'wait=60', '+a@20', '-a@20', 'key=3@20', 'key=enter@20', 'wait=60'];
const resultTrace = execFileSync(results.elfPath, ['--probe', results.work, ...resultKeys], {env, encoding: 'utf8'})
    .trim().split('\n').map(line => JSON.parse(line));
assert.equal(resultTrace[0].dialog, 'number');
assert.equal(resultTrace[3].dialog, 'number');
assert.equal(resultTrace[3].sprites.length, 0);
assert.deepEqual([resultTrace[7].sprites[0].x, resultTrace[7].sprites[0].y], [46, 20]);
assert.equal(resultTrace[8].dialog, 'number');
assert.equal(resultTrace.at(-1).sprites[0].x, 13);
assert.throws(() => lowerArcadeProbe(`function choose(): number {
    return game.askForNumber("Number", 1)
}
scene.setBackgroundColor(choose() + 1)
`, 'nested-prompt.ts'), /nested-prompt\.ts:4:26 Store this suspending Arcade result in a binding/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({
    decimal: {commands: decimalKeys, trace: decimalTrace},
    pythonResults: {commands: resultKeys, trace: resultTrace}
}, null, 2) + '\n');
