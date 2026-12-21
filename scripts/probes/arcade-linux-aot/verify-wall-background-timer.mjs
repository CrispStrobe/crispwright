// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_TIMERS_SPEC} from './project.mjs';

const poses = new Map();
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites ({sprites}, _sample, name, index) {
        if (index === 0 || index === 15) poses.set(`${name}:${index}`, sprites.map(({x, y}) => [x, y]));
    }
});
const terrainSource = await readFile(new URL('./wall-registrations-game.ts', import.meta.url), 'utf8');
const terrain = terrainSource.slice(0, terrainSource.indexOf('let horizontal'));

const source = terrain + `
let xAfter = sprites.create(img\`33\`, SpriteKind.Food)
let yAfter = sprites.create(img\`55\`, SpriteKind.Food)
xAfter.setPosition(12, 18)
yAfter.setPosition(12, 44)
scene.onHitWall(SpriteKind.Player, (target, hit) => {
    if (hit.column === 5 && target.vx > 0) {
        if (target.vx === 150) scene.setBackgroundColor(8)
        timer.background(() => {
            if (target.vx < 0) xAfter.x = 45
            target.vx += 40
        })
    }
    if (hit.row === 8 && target.vy > 0) {
        if (target.vy === 150) scene.setBackgroundColor(9)
        timer.background(() => {
            if (target.vy < 0) yAfter.x = 45
            target.vy += 40
        })
    }
})
let horizontal = sprites.create(img\`2222\`, SpriteKind.Player)
horizontal.setPosition(37, 24)
horizontal.vx = 150
horizontal.setBounceOnWall(true)
let vertical = sprites.create(img\`6666\`, SpriteKind.Player)
vertical.setPosition(21, 61)
vertical.vy = 150
vertical.setBounceOnWall(true)
`;

const retirement = terrain + `
let marker = sprites.create(img\`77\`, SpriteKind.Food)
marker.setPosition(14, 16)
let replacement: Sprite = null
scene.onHitWall(SpriteKind.Projectile, (original, at) => {
    timer.background(() => {
        if (original.width === 4) marker.x = 35
        original.vx += 40
    })
    original.destroy()
    replacement = sprites.create(img\`99\`, SpriteKind.Projectile)
    tiles.placeOnTile(replacement, tiles.getTileLocation(8, 4))
    replacement.setVelocity(20, 0)
})
let incoming = sprites.create(img\`2222\`, SpriteKind.Projectile)
incoming.setPosition(37, 34)
incoming.vx = 150
`;

function project (name, source) {
    return {
        'pxt.json': JSON.stringify({name, files: ['main.ts'], dependencies: {device: '*', Timers: ARCADE_TIMERS_SPEC}}),
        'main.ts': source
    };
}

const frames = [];
for (const [name, code] of [['wall-timer-axis-velocity', source], ['wall-timer-retired-generation', retirement]]) {
    frames.push(await replay(name, code, 16, {}, null, project(name, code)));
}
const displacement = (name, index) => poses.get(`${name}:15`)[index][0] - poses.get(`${name}:0`)[index][0];
assert.equal(displacement('wall-timer-axis-velocity', 0), 33);
assert.equal(displacement('wall-timer-axis-velocity', 1), 33);
assert.equal(displacement('wall-timer-retired-generation', 0), 21);
await writeFile(join(output, 'receipt.json'), JSON.stringify({
    frames, poses: Object.fromEntries(poses)
}, null, 2) + '\n');
