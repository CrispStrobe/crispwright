// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const dependencies = {device: '*', 'pxt-status-bar': 'github:jwunderl/pxt-status-bar#v0.4.2'};
const project = source => ({'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'status-zero-reassert', files: ['main.ts'], dependencies
})});
const source = `const marker = sprites.create(img\`2\`, SpriteKind.Player)
marker.setPosition(10, 30)
const bar = statusbars.create(12, 4, StatusBarKind.Health)
bar.attachToSprite(marker)
statusbars.onZero(StatusBarKind.Health, status => {
    marker.x += 1
    bar.value = 0
    status.value = 0
    pause(100)
    marker.x += 10
})
statusbars.onStatusReached(StatusBarKind.Health, statusbars.StatusComparison.LTE, statusbars.ComparisonType.Fixed, 0, status => {
    marker.x = marker.x * 2
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    bar.value = 0
    marker.x += 40
})`;
const expected = new Map([[4, 11], [8, 82]]);
const {output, replay, host} = await createGameplayReplay(import.meta.url, {
    compareSprites(frame, _sample, _name, index) {
        if (expected.has(index)) assert.equal(frame.sprites[0].x, expected.get(index));
    }
});
const result = await replay('status-zero-reassert', source, 10, {2: '+a', 3: '-a'},
    [0, 4, 5, 7, 8, 9], project(source));
const unsafe = source.replace('    status.value = 0', '    status.value = 80\n    status.value = 0');
const build = await buildArcadeProbe(unsafe, join(output, 'refilled'), 'refilled.ts', project(unsafe), host);
const native = spawnSync(build.elfPath, ['--probe', build.work, '+a@20'], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000
});
assert.equal(native.status, 1);
assert.match(native.stderr, /A nested Arcade status write can only reassert zero on the current zeroed bar/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, guardedRefill: true}, null, 2) + '\n');
