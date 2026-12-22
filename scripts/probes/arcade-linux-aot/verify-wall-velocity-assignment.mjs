// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const original = await readFile(new URL('./tile-frame-dialog-game.ts', import.meta.url), 'utf8');
const terrain = original.slice(0, original.indexOf('let hero'));
const code = terrain + `
let driver = sprites.create(img\`99\`, SpriteKind.Player)
driver.setPosition(26, 12)
let replacement = sprites.create(img\`55\`, SpriteKind.Food)
replacement.setPosition(12, 12)
let marker = sprites.create(img\`77\`, SpriteKind.Enemy)
marker.setPosition(10, 4)
tiles.setTileAt(tiles.getTileLocation(4, 1), coin)
tiles.setWallAt(tiles.getTileLocation(4, 1), true)
scene.onHitWall(SpriteKind.Player, (sprite, location) => {
    replacement.vx = 50
    replacement.vy = 62.5
})
scene.onHitWall(SpriteKind.Player, (sprite, location) => {
    if (location.column === 4 && sprite.vx > 0) marker.setImage(img\`99\`)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    driver.setVelocity(250, 0)
})
`;
assert.throws(() => lowerArcadeProbe(code.replace('replacement.vx = 50', 'sprite.vx = 50')),
    /Change sprite velocity outside the synchronous wall callback/);
assert.throws(() => lowerArcadeProbe(code.replace('replacement.vx = 50', 'replacement.vx += 50')),
    /Use a direct velocity assignment to another sprite/);
const {output, replay, host} = await createGameplayReplay(import.meta.url);
const result = await replay('wall-velocity-assignment', code, 16, {3: '+a', 5: '-a'});
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 5);
const alias = await buildArcadeProbe(code.replace('replacement.vx = 50', 'driver.vx = 50'),
    join(output, 'active-alias'), 'active-alias.ts', null, host);
const attempt = spawnSync(alias.elfPath, ['--probe', alias.work, 'wait=20', 'wait=20', '+a@20', 'wait=100'],
    {env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000});
assert.equal(attempt.status, 1);
assert.match(attempt.stderr, /active-alias\.ts:\d+: An Arcade wall handler cannot move its active collision sprite/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, guardedAlias: attempt.stderr.trim()},
    null, 2) + '\n');
