// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {resolveProjectInputs} from '../../lib/pxt-node.mjs';
import {parseTileAssetEntries} from '../../../overlay/scratch-gui/src/lib/bw-makecode/tile-assets.js';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {arcadeProjectAssetLookup, readArcadeProbeProject} from './project.mjs';

const {output, replay} = await createGameplayReplay('verify-program-forms.mjs');
const taps = {3: '+a', 5: '-a', 9: '+b', 11: '-b', 15: '+a', 17: '-a'};
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const cases = [
    ['function-constants', `let hero = sprites.create(img\`3 3 3\`, SpriteKind.Player)
let speed = 4
const half = (value: number) => value / 2
const step = function (by: number) { hero.x += half(by) + speed }
const lift = () => { if (speed > 6) return
    hero.y -= half(speed) }
const louder = () => speed += 3
namespace mover {
    const reach = (left: number, right: number) => left * right
    export const far = (left: number) => reach(left, 3)
    export const drop = () => { hero.y += far(2) }
}
step(6)
${pressed('A', 'step(mover.far(4))\nlift()\nlouder()')}${pressed('B', 'mover.drop()\nlift()')}`],
    ['namespace-lists', `let hero = sprites.create(img\`3 3 3\`, SpriteKind.Player)
namespace tally {
    let counts = [0, 5, -3]
    let turn = 0
    export function bump (by: number) { let at = turn % 3
        counts[at] = counts[at] + by
        turn++ }
    export function total () { let sum = 0
        for (let count of counts) sum += count
        return sum }
}
hero.x = 40 + tally.total()
${pressed('A', 'tally.bump(7)\nhero.x = 40 + tally.total()')}${pressed('B', 'tally.bump(-4)\nhero.y = 60 + tally.total()')}`],
    ['following-query', `let hero = sprites.create(img\`3 3 3\`, SpriteKind.Player)
let fox = sprites.create(img\`4 4 4\`, SpriteKind.Enemy)
let lamp = sprites.create(img\`5 5\`, SpriteKind.Food)
hero.setPosition(120, 60)
fox.setPosition(20, 30)
let turn = 0
function free (one: Sprite): boolean {
    let list = game.currentScene().followingSprites
    if (!list || !list.some(entry => entry.self == one)) { return true }
    return false
}
function busy (one: Sprite) {
    const list = game.currentScene().followingSprites
    if (list && list.some(entry => entry.self === one)) { lamp.y = 100 } else { lamp.y = 20 }
}
function report () { lamp.x = (free(fox) ? 10 : 50) + (free(hero) ? 3 : 6)
    busy(fox) }
report()
${pressed('A', 'turn++\nif (turn == 1) fox.follow(hero, 40)\nelse fox.unfollow()\nreport()')}${pressed('B', 'report()')}`]
];
const proofs = [];
for (const [name, source] of cases) {
    const {trace: _trace, ...proof} = await replay(name, source, 24, taps, null);
    proofs.push(proof);
}

// Older companions also register every project tile as an image.
const gallery = await readFile(new URL('./project-tilemaps/tilemap.g.jres', import.meta.url), 'utf8');
const entries = JSON.parse(gallery), tiles = parseTileAssetEntries(gallery);
const {key, tile} = tiles.find(item => entries[item.key].displayName && item.tile.pixels.some(Boolean));
const label = entries[key].displayName;
const source = `scene.setBackgroundColor(8)
let hero = sprites.create(assets.image\`${label}\`, SpriteKind.Player)
${pressed('A', 'hero.setImage(assets.image`' + (entries[key].id ?? key) + '`)\nhero.x += 20')}`;
const config = {name: 'older-tile-images', files: ['main.ts', 'tilemap.g.jres'], dependencies: {device: '*'}};
const files = {'main.ts': source, 'tilemap.g.jres': gallery, 'pxt.json': JSON.stringify(config)};
const {generatedRootFiles} = await resolveProjectInputs('arcade', files);
const factory = (kind, body) => `    helpers._registerFactory("${kind}", function(name: string) {
        switch(helpers.stringTrim(name)) {
${body}
        }
        return null;
    })
`;
const art = ({width, pixels}) => Array.from({length: pixels.length / width}, (_, row) =>
    Array.from(pixels.slice(row * width, (row + 1) * width), pixel => pixel ? pixel.toString(16) : '.').join(' ')).join('\n');
const images = tiles.map(item => {
    const names = new Set([entries[item.key].id ?? item.key, entries[item.key].displayName].filter(Boolean));
    return [...names].map(name => `            case "${name}":`).join('\n') + 'return img`\n' + art(item.tile) + '\n`;';
}).join('\n');
const older = `namespace myImages {
${factory('image', images)}${factory('animation', '')}${factory('song', '')}}
${generatedRootFiles['tilemap.g.ts']}`;
const saved = {...files, 'tilemap.g.ts': older, 'pxt.json': JSON.stringify({...config, files: [...config.files, 'tilemap.g.ts']})};
const read = companion => readArcadeProbeProject('pxt.json', name => name === 'tilemap.g.ts' ? companion : saved[name]);
const project = await read(older);
assert.deepEqual(arcadeProjectAssetLookup(project).lookup('image', label), tile);
const {trace: _trace, ...olderProof} = await replay('older-tile-images', source, 12, {3: '+a', 5: '-a'}, null, project, saved);
proofs.push(olderProof);
for (const changed of [older.replace(`case "${label}":`, 'case "Other":'), older.replace('return null;', 'game.reset(); return null;')]) {
    assert.notEqual(changed, older);
    await assert.rejects(read(changed), /Generated companion differs from pinned MakeCode output/);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} program form replays matched pinned PXT.`);
