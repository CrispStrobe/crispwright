// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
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
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, multiResult}, null, 2) + '\n');
