// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {hostDirectory} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-list-queries.mjs');
const gallery = await readFile(join(hostDirectory, 'project-tilemaps', 'tilemap.g.jres'), 'utf8');
const mapProject = source => ({
    'pxt.json': JSON.stringify({name: 'list-queries', dependencies: {device: '*'}, files: ['tilemap.g.jres', 'main.ts']}),
    'tilemap.g.jres': gallery, 'main.ts': source
});
const taps = {3: '+a', 5: '-a', 9: '+b', 11: '-b', 15: '+a', 17: '-a'};
// Each value in "seen" is the position of one marker.
const markers = count => `const marks: Sprite[] = []
for (let index = 0; index < ${count}; index++) {
    const mark = sprites.create(img\`5 5\`, SpriteKind.Food)
    marks.push(mark)
}
let seen: number[] = []
game.onUpdate(function () {
    for (let index = 0; index < marks.length; index++) marks[index].setPosition(4 + index * 8, index < seen.length ? 10 + seen[index] : 2)
})
`;
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;

const cases = [
    ['queries', `${markers(12)}let limit = 4
let values = [3, 9, 4, 12, 7]
function above (floor: number) { return values.filter(value => value > floor) }
function report () {
    const local = limit + 1
    const high = values.filter((value, index) => value > local && index > 0)
    const twice = values.map(value => value * 2 + local)
    seen = [high.length, twice[1], above(limit).length, values.some(value => value == limit) ? 20 : 30,
        values.every(value => value >= 3) ? 40 : 50, values.map((value, index) => value * index)[3]]
}
report()
${pressed('A', 'limit += 3\nvalues.push(limit)\nif (values.length > 1) report()')}${pressed('B', 'values = []\nreport2()')}
function report2 () { seen = [values.some(value => true) ? 5 : 15, values.every(value => false) ? 25 : 35, values.filter(value => true).length] }`],
    ['nested-queries', `${markers(12)}const rows: number[][] = [[1, 2], [3, 4, 5], [6]]
function report () {
    const wide = rows.filter(row => row.length > 1)
    const firsts = rows.map(row => row[0])
    seen = [wide.length, firsts[1], firsts[2], rows.some(row => row.some(cell => cell == 5)) ? 10 : 20,
        rows.every(row => row.every(cell => cell < 6)) ? 30 : 40]
    wide[0][0] += 4
}
report()
${pressed('A', 'rows[2].push(5)\nrows[0][1]++\nreport()')}${pressed('B', 'rows[1] = [7]\nreport()')}`],
    ['number-pairs', `${markers(6)}function report (x: number, y: number) {
    const pairs: [number, number][] = []
    pairs[0] = [x, y]
    pairs[1] = [5, y]
    seen = [pairs.length, pairs[0].length, pairs.some(pair => pair.every((value, index) => value === [5, 6][index])) ? 10 : 20,
        pairs.some(pair => pair.every((value, index) => value === [x + 1, y][index])) ? 30 : 40]
}
report(3, 4)
${pressed('A', 'report(7, 6)')}${pressed('B', 'report(4, 6)')}`],
    ['sprite-queries', `${markers(6)}const columns = [10, 40, 70, 100]
const foes: Sprite[] = []
columns.forEach(x => foes.push(sprites.create(img\`3 3\`, SpriteKind.Enemy)))
foes.forEach((foe, index) => foe.setPosition(10 + index * 30, 100))
${pressed('A', 'const right = foes.filter(foe => foe.x > 45)\nright.forEach(foe => foe.y -= 12)\nseen = [right.length, right.map(foe => Math.round(foe.x))[0]]')}
${pressed('B', 'seen = [foes.some(foe => foe.y < 90) ? 10 : 20, foes.map(foe => Math.round(foe.y))[3]]')}`],
    ['inferred-types', `${markers(8)}let grid = [[1, 2], [3, 4]]
function report (extra: number) {
    let later
    let names = []
    let copies
    names.push("one")
    names.push("three")
    later = [5, 6, 7]
    copies = later
    copies.push(extra)
    grid[1][0] += 10
    seen = [later.length, later[3], grid[1][0], names[1].length, copies[0]]
}
${pressed('A', 'report(8)')}${pressed('B', 'report(12)')}`],
    ['list-updates', `${markers(8)}let counts = [1, 2, 3, 4]
let pair = [5, 6]
let first = 0, second = 0, third = 0;
(function () { counts[0] += 6 })()
function report () { seen = [counts[0], counts[1], counts[2], counts[3], pair[0], pair[1], first, second + third] }
${pressed('A', 'counts[1] *= 3\ncounts[2]--\n++counts[3]\ncounts[0] |= 8\npair[1] -= 2\nfirst = second = third = counts[1]\nreport()')}
${pressed('B', 'counts[3] <<= 1\ncounts[2] %= 2\npair[0] /= 5\nreport()')}`],
    ['growing-writes', `${markers(8)}let grown: number[] = []
let rows: Sprite[][] = [[], []]
grown[0] = 6
grown[1] = 9
rows[1][0] = sprites.create(img\`3 3\`, SpriteKind.Enemy)
rows[1][2] = sprites.create(img\`4 4\`, SpriteKind.Enemy)
rows[1][0].setPosition(30, 90)
rows[1][2].setPosition(60, 90)
${pressed('A', 'grown[grown.length] = 20\nseen = [grown.length, grown[grown.length - 1], rows[1].length, rows[0].length, rows[1][1] ? 5 : 15]\nrows[1][2].y -= 9')}
${pressed('B', 'rows[1][1] = rows[1][0]\nrows[1][1].x += 7\nseen = [rows[1][1] ? 5 : 15]')}`],
    ['namespace-enum', `${markers(8)}namespace play {
    enum Side { Left = 3, Right, None }
    let turn = Side.Left, steps = 0
    let cursor = sprites.create(img\`3 3\`, SpriteKind.Player)
    game.onUpdate(() => cursor.setPosition(30 + steps, 90))
    function other (side: Side) { if (side == Side.Left) { return Side.Right } else { return Side.Left } }
    function named (value: number): Side { if (value > 3) return Side.None
        return Side.Left }
    function place (step: number): boolean {
        if (step == Side.Right) { pause(78)
            steps += 20
            return true } else { return false }
    }
    controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
        turn = other(turn)
        if (place(turn)) { steps += 11 } else { steps += 5 }
        if (!place(turn)) steps += 3
        seen = [turn, named(turn)]
    })
}
`],
    ['tile-identity', `tiles.setCurrentTilemap(assets.tilemap\`levelB\`)
${markers(8)}function look () {
    const place = tiles.getTileLocation(2, 1)
    seen = []
    for (let column = 0; column < 4; column++) {
        seen.push(tiles.getTileAt(column, 0) == sprites.castle.tileGrass1 ? 10 : 20)
        seen.push(sprites.castle.tileGrass1 !== tiles.getTileAt(column, 1) ? 30 : 40)
    }
    seen[7] = place.col
}
look()
${pressed('A', 'tiles.setTileAt(tiles.getTileLocation(3, 0), sprites.castle.tileGrass1)\ntiles.setTileAt(tiles.getTileLocation(0, 0), sprites.castle.tileGrass2)\nlook()')}`],
    ['real-countdown', `${markers(8)}info.startCountdown(7.26 - 0.13)
info.showCountdown(false)
${pressed('A', 'info.changeCountdownBy(4.5 - 1.25)\npause(78)\nseen = [Math.round(info.countdown()) * 3]')}
info.onCountdownEnd(() => scene.setBackgroundColor(4))`],
    ['short-countdown', `${markers(8)}let ended = 0
info.onCountdownEnd(() => ended = 7)
${pressed('A', 'info.startCountdown(0.0374 * 3)\ninfo.showCountdown(false)\npause(38)\nconst left = info.countdown() > 0 ? 10 : 20\npause(118)\nseen = [left, ended]')}`, {3: '+a', 5: '-a'}],
    ['namespace-countdown', `${markers(8)}namespace play {
    let ended = 0
    function finish () {
        ended += 1
        pause(78)
        ended += 10
        seen = [ended]
    }
    info.onCountdownEnd(finish)
    info.startCountdown(0.118)
}`, {}],
    ['player-colors', `info.player1.setScore(3)
info.player2.setScore(5)
info.player1.bg = 6
info.player2.border = 7
info.player2.fc = 9
${markers(8)}${pressed('A', 'info.player2.bg = 12\ninfo.player1.border = 4\ninfo.player1.changeScoreBy(2)\nseen = [9]')}`],
    ['clocks', `${markers(8)}${pressed('A', 'const begun = control.millis()\npause(78)\nseen = [Math.idiv(control.millis() - begun, 50) * 3, Math.abs(control.millis() - game.runtime()) < 21 ? 10 : 20]')}`]
];

const only = process.env.BW_ARCADE_LIST_QUERY_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps] of cases) {
    if (only && !only.split(',').includes(name)) continue;
    try {
        const {trace: _trace, ...proof} = await replay(name, source, 24, events, null,
            ...(source.includes('tilemap`') ? [mapProject(source)] : []));
        proofs.push(proof);
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} list query replays matched pinned PXT.`);
