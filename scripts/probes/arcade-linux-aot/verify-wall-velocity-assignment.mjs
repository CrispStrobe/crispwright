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
assert.throws(() => lowerArcadeProbe(code.replace('replacement.vx = 50', 'sprite.vx += 50')),
    /Use a direct velocity assignment/);
const wallFixture = await readFile(new URL('./wall-registrations-game.ts', import.meta.url), 'utf8');
const activeCode = wallFixture.slice(0, wallFixture.indexOf('let horizontal')) + `
let horizontal = sprites.create(img\`4444\`, SpriteKind.Player)
horizontal.setPosition(37, 24)
horizontal.vx = 150
horizontal.setBounceOnWall(true)
let vertical = sprites.create(img\`4444\`, SpriteKind.Player)
vertical.setPosition(21, 61)
vertical.vy = 150
scene.onHitWall(SpriteKind.Player, (target, hit) => {
    if (hit.column === 5 && target.vx > 0) {
        target.vx = 70
    }
    if (hit.row === 8 && target.vy > 0) {
        target.vy = -65
    }
})
scene.onHitWall(SpriteKind.Player, (target, hit) => {
    if (hit.column === 5 && target.vx === 70) target.setImage(img\`9999\`)
    if (hit.row === 8 && target.vy === -65) target.setImage(img\`5555\`)
})
`;
const {output, replay, host} = await createGameplayReplay(import.meta.url);
const result = await replay('wall-velocity-assignment', code, 16, {3: '+a', 5: '-a'});
assert.ok(new Set(result.frames.map(frame => frame.sha256)).size >= 5);
const active = await replay('active-wall-velocity', activeCode, 17);
const methodCode = activeCode.replace('let horizontal', `
let order = 0
function readX(value: number): number { order = 1; return value }
function readY(value: number): number { order = order * 10 + 2; return value }
let horizontal`)
    .replace('target.vx = 70', 'target.setVelocity(readX(70), readY(0))')
    .replace('target.vy = -65', 'target.setVelocity(readX(0), readY(-65))')
    .replace('target.vx === 70', 'target.vx === 70 && order === 12')
    .replace('target.vy === -65', 'target.vy === -65 && order === 12');
const method = await replay('active-wall-set-velocity', methodCode, 17);
assert.deepEqual(method.frames, active.frames);
const alias = await buildArcadeProbe(code.replace('replacement.vx = 50', 'driver.setVelocity(50, 0)'),
    join(output, 'active-alias'), 'active-alias.ts', null, host);
const attempt = spawnSync(alias.elfPath, ['--probe', alias.work, 'wait=20', 'wait=20', '+a@20', 'wait=100'],
    {env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000});
assert.equal(attempt.status, 1);
assert.match(attempt.stderr, /active-alias\.ts:\d+: An Arcade wall handler cannot move its active collision sprite/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, active, method, guardedAlias: attempt.stderr.trim()},
    null, 2) + '\n');
