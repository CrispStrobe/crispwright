// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `const first = sprites.create(img\`2\`, SpriteKind.Player)
const second = sprites.create(img\`3\`, SpriteKind.Player)
first.setPosition(10, 30)
second.setPosition(10, 80)
const left = statusbars.create(12, 4, StatusBarKind.Health)
const right = statusbars.create(12, 4, StatusBarKind.Health)
left.attachToSprite(first)
right.attachToSprite(second)
function advance(marker: Sprite, steps: number) { marker.x += steps }
function doublePosition(marker: Sprite) { marker.x = marker.x * 2 }
function drain() { left.value -= 100 }
statusbars.onZero(StatusBarKind.Health, status => {
    advance(status.spriteAttachedTo(), 1)
    pause(100)
    advance(status.spriteAttachedTo(), 10)
})
statusbars.onStatusReached(StatusBarKind.Health, statusbars.StatusComparison.LTE, statusbars.ComparisonType.Fixed, 0, status => {
    doublePosition(status.spriteAttachedTo())
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    drain()
    first.x += 40
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    right.value = 0
    second.x += 40
})`;
const dependencies = {device: '*', 'pxt-status-bar': 'github:jwunderl/pxt-status-bar#v0.4.2'};
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name: 'status-zero-wait', dependencies, files: ['main.ts']})};
const expected = new Map([
    [5, [[11, 30], [11, 80]]],
    [7, [[82, 30], [11, 80]]],
    [9, [[82, 30], [82, 80]]]
]);
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites(frame, _sample, _name, index) {
        if (expected.has(index)) {
            assert.deepEqual(frame.sprites.slice(0, 2).map(({x, y}) => [x, y]), expected.get(index));
        }
    }
});
// The simulator samples at +10 ms. Compare immediately before and after the
// resume boundary rather than treating those two different clocks as equal.
const samples = [0, 1, 2, 3, 4, 5, 7, 9, 10, 11];
const result = await replay('status-zero-wait', source, 12, {2: '+a', 3: '-a', 4: '+b', 5: '-b'}, samples, files);
// Here the SDL dispatch clock and the PXT input clock both see A at 30 ms
// and B at 70 ms. Compare live state on both sides of each 100 ms deadline.
const timeline = new Map([[30, '+a'], [50, '-a'], [70, '+b'], [90, '-b']]);
const proof = join(output, 'shared-clock');
await mkdir(proof);
const commands = Array.from({length: 19}, (_, index) => {
    const input = timeline.get((index + 1) * 10);
    return input ? input + '@10' : 'wait=10';
});
const native = execFileSync(join(output, 'status-zero-wait', 'arcade-probe'), ['--probe', proof, ...commands], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'},
    timeout: 5000,
    encoding: 'utf8'
}).trim().split('\n').map(line => JSON.parse(line));
let pinned;
await recordOriginal(source, [{name: 'shared-clock', edgesAt: index => {
    const input = timeline.get(index * 10);
    return input ? [{button: input[1].toUpperCase(), down: input[0] === '+'}] : [];
}}], {fps: 100, seconds: 0.2, files}, (_, result) => { pinned = result; });
assert.equal(pinned.status, 'ok', JSON.stringify(pinned).slice(0, 1000));
const boundary = [120, 130, 140, 160, 170, 180].map(ms => {
    const poses = sample => sample.sprites.slice(0, 2).map(({x, y}) => [x, y]);
    const actual = poses(native.find(frame => frame.ms === ms));
    const expected = poses(pinned.samples.find(frame => frame.t === ms));
    assert.deepEqual(actual, expected, 'Status writer positions at ' + ms + ' ms');
    return {ms, positions: actual};
});
assert.deepEqual(boundary.map(frame => frame.positions.map(([x]) => x)),
    [[11, 11], [82, 11], [82, 11], [82, 11], [82, 82], [82, 82]]);
console.log('status-zero-wait matched six shared-clock resume checkpoints');

const nested = source.replace('    pause(100)', '    right.value = 0\n    pause(100)');
assert.throws(() => lowerArcadeProbe(nested, 'main.ts', {...files, 'main.ts': nested}), /Keep status writes outside/);
const multi = source.replace('const right = statusbars.create(12, 4, StatusBarKind.Health)',
    'const right = statusbars.create(12, 4, StatusBarKind.Energy)') + `
statusbars.onZero(StatusBarKind.Energy, status => {
    advance(status.spriteAttachedTo(), 1)
    pause(100)
    advance(status.spriteAttachedTo(), 31)
})
`;
const multiResult = await replay('status-zero-independent-kinds', multi, 12,
    {2: '+a', 3: '-a', 4: '+b', 5: '-b'}, samples, {...files, 'main.ts': multi});
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, boundary, multiResult}, null, 2) + '\n');
