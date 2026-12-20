// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const original = await readFile(new URL('./tile-frame-dialog-game.ts', import.meta.url), 'utf8');
const terrain = original.slice(0, original.indexOf('let hero'));
const code = terrain + `
let driver = sprites.create(img\`99\`, SpriteKind.Player)
driver.setPosition(26, 12)
let replacement = sprites.create(img\`55\`, SpriteKind.Food)
replacement.setPosition(15, 12)
let marker = sprites.create(img\`77\`, SpriteKind.Enemy)
marker.setPosition(10, 4)
tiles.setTileAt(tiles.getTileLocation(4, 1), coin)
tiles.setWallAt(tiles.getTileLocation(4, 1), true)
scene.onOverlapTile(SpriteKind.Food, gate, (sprite, location) => {
    marker.setImage(img\`22\`)
    tiles.setTileAt(location, empty)
    pause(80)
    marker.setImage(img\`33\`)
})
scene.onHitWall(SpriteKind.Player, (sprite, location) => {
    tiles.placeOnTile(replacement, tiles.getTileLocation(2, 1))
    marker.setImage(img\`88\`)
})
scene.onHitWall(SpriteKind.Player, (sprite, location) => {
    if (location.column === 4 && sprite.vx > 0) marker.setImage(img\`99\`)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    tiles.setTileAt(tiles.getTileLocation(2, 1), gate)
    driver.setVelocity(250, 0)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    replacement.setVelocity(50, 0)
})
`;
const {output, replay, host} = await createGameplayReplay(import.meta.url);
const result = await replay('wall-placement-tile-wait', code, 16, {3: '+a', 5: '-a', 11: '+b', 12: '-b'});
const near = await buildArcadeProbe(code.replace('replacement.setPosition(15, 12)', 'replacement.setPosition(16, 12)'),
    join(output, 'short-wall-placement'), 'short-wall-placement.ts', null, host);
const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};
const refused = spawnSync(near.elfPath, ['--probe', near.work, 'wait=20', 'wait=20', '+a@20', 'wait=20', '-a@20', 'wait=20', 'wait=20', 'wait=20'],
    {env, encoding: 'utf8', timeout: 5000});
assert.equal(refused.status, 1);
assert.match(refused.stderr, /short-wall-placement\.ts:\d+: A wall handler must jump to place another sprite/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, refused: refused.stderr.trim()}, null, 2) + '\n');
