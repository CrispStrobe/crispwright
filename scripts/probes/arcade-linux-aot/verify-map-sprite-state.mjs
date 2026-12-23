// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe, hostDirectory} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay('verify-map-sprite-state.mjs');
const gallery = JSON.parse(await readFile(join(hostDirectory, 'project-tilemaps', 'tilemap.g.jres'), 'utf8'));
delete gallery.levelA;
delete gallery.levelB;
function addMap (name, width, height, cell, wall = () => false) {
    const header = Buffer.alloc(5), cells = Buffer.alloc(width * height), walls = Buffer.alloc(Math.ceil(width * height / 2));
    header[0] = 16;
    header.writeUInt16LE(width, 1);
    header.writeUInt16LE(height, 3);
    for (let row = 0; row < height; row++) {
        for (let column = 0; column < width; column++) {
            const index = row * width + column;
            cells[index] = cell(column, row);
            if (wall(column, row)) walls[index >> 1] |= index % 2 ? 0x20 : 2;
        }
    }
    gallery[name] = {id: name, displayName: name, mimeType: 'application/mkcd-tilemap',
        tileset: ['myTiles.clear', 'myTiles.blocked', 'myTiles.opened'],
        data: Buffer.from(Buffer.concat([header, cells, walls]).toString('hex')).toString('base64')};
}
addMap('north', 10, 8, (column, row) => row === 0 ? 1 : 0);
addMap('south', 10, 8, (column, row) => row === 7 ? 2 : 0, (column, row) => row === 7);
addMap('east', 12, 10, column => column > 7 ? 2 : 0);
addMap('square', 160, 160, (column, row) => (column + row) % 7 === 0 ? 1 : 0, (column, row) => column === 155 && row === 150);
addMap('largest', 255, 255, (column, row) => column === 254 || row === 254 ? 2 : column % 5 === 0 ? 1 : 0,
    (column, row) => row === 254);
// PXT reads a generated 256-tile axis as one tile.
addMap('wide', 256, 6, (column, row) => (column + row) % 3, (column, row) => column === 0 && row === 5);
addMap('tall', 8, 256, column => column % 3, column => column === 6);

const files = (source, extra = {}) => ({
    'pxt.json': JSON.stringify({name: 'maps', dependencies: {device: '*'},
        files: ['tilemap.g.jres', ...Object.keys(extra), 'main.ts']}),
    'tilemap.g.jres': JSON.stringify(gallery), ...extra, 'main.ts': source
});
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const actor = `scene.setBackgroundColor(9)
const actor = sprites.create(img\`8 8 8\`, SpriteKind.Player)
actor.setPosition(60, 60)
actor.vx = 20
`;
const taps = {3: '+a', 5: '-a', 8: '+a', 10: '-a', 13: '+a', 15: '-a', 18: '+a', 20: '-a', 23: '+b', 25: '-b', 28: '+a', 30: '-a'};

const cases = [
    ['map-list', `let maps: tiles.TileMapData[] = []
let level = 0
${actor}maps = [tilemap\`north\`, tilemap\`south\`]
maps.push(tilemap\`east\`)
${pressed('A', `    tiles.setCurrentTilemap(maps[level])
    level += 1
    actor.y = 40 + maps.length`)}${pressed('B', `    tiles.setCurrentTilemap(maps[0])
    level = 1`)}`],
    ['inferred-map-list', `let maps = [tilemap\`north\`, tilemap\`south\`, tilemap\`east\`]
${actor}${pressed('A', `    tiles.setCurrentTilemap(maps._pickRandom())`)}${pressed('B', `    tiles.setCurrentTilemap(maps.shift())
    actor.y = 40 + maps.length`)}`],
    ['listed-map-edits', `let maps = [tilemap\`north\`, tilemap\`south\`]
let turn = 0
${actor}${pressed('A', `    tiles.setCurrentTilemap(maps[turn % 2])
    tiles.setTileAt(tiles.getTileLocation(turn, 3), assets.tile\`Closed gate\`)
    tiles.setWallAt(tiles.getTileLocation(turn, 3), true)
    turn += 1`)}${pressed('B', `    maps[0] = tilemap\`north\`
    turn = 0`)}`],
    ['map-variables', `let current: tiles.TileMapData = null
let other: tiles.TileMapData
let first = tilemap\`north\`
${actor}let step = 0
${pressed('A', `    if (step == 0) { current = first }
    if (step == 1) { current = other }
    if (step == 2) { other = tilemap\`east\`; current = other }
    if (step == 3) { current = null }
    tiles.setCurrentTilemap(current)
    if (current != null) { actor.y = current.width * 4 } else { actor.y = 20 }
    step += 1`)}${pressed('B', `    current = tilemap\`south\`
    tiles.setCurrentTilemap(current)
    tiles.setTileAt(tiles.getTileLocation(4, 4), assets.tile\`Open gate\`)
    current = tilemap\`south\`
    tiles.setCurrentTilemap(current)
    step = 0`)}`],
    ['shared-map-value', `let a = tilemap\`north\`
let b = a
${actor}${pressed('A', `    tiles.setCurrentTilemap(a)
    tiles.setTileAt(tiles.getTileLocation(5, 5), assets.tile\`Open gate\`)`)}${pressed('B', `    tiles.setCurrentTilemap(null)
    tiles.setCurrentTilemap(b)
    if (a == b && undefined != b) { actor.y = b.height * 5 }`)}`],
    ['handler-sprites', `${actor}${pressed('A', `    let made: Sprite = null
    let same: Sprite
    controller.moveSprite(made)
    if (!made) { actor.y += 5 }
    if (!same) { actor.y += 2 }
    for (let index = 0; index < 3; index++) {
        made = sprites.create(img\`5 5\`, SpriteKind.Food)
        made.setPosition(20 + 30 * index, actor.y - 30)
        same = made
    }
    same.vy = 30
    if (made == same) { made.vx = -10 }`)}${pressed('B', `    let chosen: Sprite = null
    for (let value of sprites.allOfKind(SpriteKind.Food)) {
        if (chosen == null || value.x > chosen.x) { chosen = value }
    }
    chosen.destroy()
    chosen = null
    if (chosen == null) { actor.x = 30 }`)}`],
    ['procedure-sprites', `${actor}function place (column: number) {
    let made: Sprite = null
    if (column > 1) { made = sprites.create(img\`4 4 4\`, SpriteKind.Food) } else { made = actor }
    made.setPosition(column * 25, 90)
}
let next = 0
${pressed('A', `    next += 1
    place(next)`)}${pressed('B', '    place(6)')}`],
    ['namespace-state', `${actor}${pressed('A', '    panel.show()')}${pressed('B', '    panel.clear()')}`, {
        'panel.ts': `namespace panel {
    let badge: Sprite = null
    let art: Image = null
    let ground: tiles.TileMapData = null
    export let last: Sprite
    export function show () {
        if (!badge) {
            art = img\`3 3 3 3\`
            badge = sprites.create(art, SpriteKind.Food)
            badge.setPosition(20, 20)
        } else {
            badge.x += 15
            badge.setImage(img\`6 6\`)
        }
        last = badge
        if (!ground) { ground = tilemap\`south\` }
        tiles.setCurrentTilemap(ground)
    }
    export function clear () {
        badge.destroy()
        badge = null
        ground = null
        tiles.setCurrentTilemap(ground)
        if (last) { last = null }
    }
}
`}],
    ['large-square-map', `${actor}tiles.setCurrentTilemap(tilemap\`square\`)
scene.cameraFollowSprite(actor)
tiles.placeOnTile(actor, tiles.getTileLocation(152, 150))
actor.vx = 90
${pressed('A', `    let count = 0
    for (let value of tiles.getTilesByType(assets.tile\`Closed gate\`)) { if (value.column > 90) { count += 1 } }
    actor.y -= count % 11
    tiles.placeOnTile(actor, tiles.getTilesByType(assets.tile\`Closed gate\`)[3600])`)}${pressed('B', `    tiles.placeOnRandomTile(actor, assets.tile\`Closed gate\`)`)}`],
    ['largest-map', `${actor}tiles.setCurrentTilemap(tilemap\`largest\`)
scene.cameraFollowSprite(actor)
tiles.placeOnTile(actor, tiles.getTileLocation(251, 252))
actor.ay = 200
${pressed('A', `    tiles.setTileAt(tiles.getTileLocation(252, 252), assets.tile\`Open gate\`)
    actor.vy = -60 - tiles.getTilesByType(assets.tile\`Empty\`).length % 7`)}${pressed('B', '    tiles.placeOnTile(actor, tiles.getTilesByType(assets.tile`Open gate`)[507])')}`],
    ['wrapped-map-axes', `${actor}tiles.setCurrentTilemap(tilemap\`wide\`)
actor.vy = 40
${pressed('A', `    tiles.setCurrentTilemap(tilemap\`tall\`)
    actor.setPosition(20, 8)
    actor.vx = 60`)}${pressed('B', '    actor.x = 8 * tiles.getTilesByType(assets.tile`Closed gate`).length')}`]
];
const only = process.env.BW_ARCADE_MAP_STATE_CASE;
const proofs = [], failures = [];
for (const [name, source, extra] of cases) {
    if (only && !name.startsWith(only)) continue;
    try {
        proofs.push(await replay(name, source, 36, taps, null, files(source, extra)));
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);

const diagnostics = [];
for (const [name, body, message] of [
    ['null-map-width', 'let map: tiles.TileMapData = null\nactor.x = map.width', 'Arcade tilemap is null'],
    ['null-follow', 'let chaser: Sprite = null\nchaser.follow(actor)', 'Arcade sprite reference is null'],
    ['retained-maps', `let maps: tiles.TileMapData[] = []
for (let index = 0; index < 600; index++) { maps.push(tilemap\`largest\`) }`,
    'Arcade tilemap values exceed the native storage limit.']
]) {
    const source = actor + pressed('A', body);
    const build = await buildArcadeProbe(source, join(output, name), 'main.ts', files(source), host);
    const result = spawnSync(build.elfPath, ['--probe', build.work, '+a@20', 'wait=20'],
        {env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 20000});
    assert.notEqual(result.status, 0, name);
    assert.ok(result.stderr.includes(message), `${name}: ${result.stderr}`);
    diagnostics.push({name, stderr: result.stderr.trim()});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs, diagnostics}, null, 2) + '\n');
console.log(`${proofs.length} map and Sprite state replays matched pinned PXT.`);
