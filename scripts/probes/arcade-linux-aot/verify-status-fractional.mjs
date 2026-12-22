// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = [
    'const marker = sprites.create(img`2`, SpriteKind.Player)',
    'marker.setPosition(10, 30)',
    'const bar = statusbars.create(20, 4, StatusBarKind.Health)',
    'bar.setStatusBarFlag(StatusBarFlag.SmoothTransition, false)',
    'bar.max = 12.5',
    'bar.value = 10',
    'statusbars.onStatusReached(StatusBarKind.Health, statusbars.StatusComparison.LTE, statusbars.ComparisonType.Fixed, 6.25, status => {',
    '    marker.x += 2',
    '    if (status.value != 6.25) marker.x += 4',
    '})',
    'statusbars.onStatusReached(StatusBarKind.Health, statusbars.StatusComparison.LTE, statusbars.ComparisonType.Percentage, 50.5, status => {',
    '    marker.x += 8',
    '    if (status.max != 12.5) marker.x += 16',
    '})',
    'statusbars.onZero(StatusBarKind.Health, status => {',
    '    status.value = 0',
    '    marker.y += 5',
    '})',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    bar.value -= 3.75',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    if (bar.value > 0) {',
    '        bar.setStatusBarFlag(StatusBarFlag.SmoothTransition, true)',
    '        bar.value = 0.25',
    '    } else {',
    '        bar.max += 0.25',
    '        bar.value += 2 * (bar.max / 100)',
    '    }',
    '})'
].join('\n');
const name = 'status-fractional';
const packageJson = JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', 'pxt-status-bar': 'github:jwunderl/pxt-status-bar#v0.4.2'}
});
const expectedPositions = new Map([
    [0, [10, 30]], [5, [20, 30]], [13, [20, 30]], [22, [20, 35]], [36, [20, 35]]
]);
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites(frame, _sample, _name, index) {
        if (expectedPositions.has(index)) {
            const {x, y} = frame.sprites[0];
            assert.deepEqual([x, y], expectedPositions.get(index));
        }
    }
});
const result = await replay(name, source, 37,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b', 20: '+a', 22: '-a', 30: '+b', 32: '-b'},
    [0, 5, 7, 13, 17, 22, 27, 35, 36],
    {'main.ts': source, 'pxt.json': packageJson});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
