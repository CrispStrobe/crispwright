// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const dependencies = {device: '*', 'pxt-status-bar': 'github:jwunderl/pxt-status-bar#v0.4.2'};
const project = source => ({'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'status-attached-destroy', files: ['main.ts'], dependencies
})});
const {output, replay, host} = await createGameplayReplay(import.meta.url);
const source = `const victim = sprites.create(img\`2\`, SpriteKind.Player)
victim.setPosition(20, 25)
const bar = statusbars.create(12, 4, StatusBarKind.Health)
bar.attachToSprite(victim)
const empty = statusbars.create(12, 4, StatusBarKind.Energy)
empty.setPosition(20, 60)
statusbars.onZero(StatusBarKind.Health, status => {
    status.spriteAttachedTo().destroy()
    scene.setBackgroundColor(8)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    bar.value = 0
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    sprites.destroy(empty.spriteAttachedTo())
    scene.setBackgroundColor(9)
})`;
const result = await replay('status-method-and-helper-destroy', source, 12,
    {2: '+a', 3: '-a', 6: '+b', 7: '-b'}, [0, 3, 5, 6, 9, 11], project(source));
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);

const unattached = `const bar = statusbars.create(12, 4, StatusBarKind.Health)
bar.spriteAttachedTo().destroy()`;
const files = project(unattached);
const build = await buildArcadeProbe(unattached, join(output, 'unattached'), 'unattached.ts', files, host);
const native = spawnSync(build.elfPath, ['--probe', build.work], {
    env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000
});
assert.equal(native.status, 1);
assert.match(native.stderr, /Arcade sprite reference is null/);
let pinned;
await recordOriginal(unattached, [{name: 'unattached', edgesAt: () => []}],
    {seconds: 0.1, fps: 100, files}, (_name, sample) => { pinned = sample; });
assert.equal(pinned.status, 'error');
assert.match(pinned.error, /Expected type Sprite but received type undefined/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, unattached: pinned.error}, null, 2) + '\n');
