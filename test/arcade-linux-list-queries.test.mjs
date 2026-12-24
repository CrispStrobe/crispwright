// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {lowerArcadeProbe} from '../scripts/probes/arcade-linux-aot/lower.mjs';

const lower = source => lowerArcadeProbe(source, 'queries.ts');
const count = (text, pattern) => [...text.matchAll(pattern)].length;

test('Arcade list queries lower to one helper each and keep captured values', () => {
    const c = lower(`
let limit = 4
let values = [3, 9]
function high (floor: number) { return values.filter((value, index) => value > floor && index > 0) }
let twice = values.map(value => value * 2)
let found = values.some(value => value == limit)
let all = values.every(value => value > 0)
scene.setBackgroundColor(high(limit).length + twice[0] + (found && all ? 1 : 0))
`);
    assert.equal(count(c, /^static \S.* \*?\s*arcade_list_query_\d+\(.*\) \{$/gm), 4);
    assert.match(c, /arcade_list_query_\d+\(struct arcade_list \*source, int32_t captured_\d+\)/);
});

test('Arcade list queries refuse callbacks that are not one pure expression', () => {
    for (const query of ['values.filter(value => "a")', 'values.map(value => { pause(10); return value })'])
        assert.throws(() => lower(`let values = [3, 9]\nlet kept = ${query}\nscene.setBackgroundColor(kept.length)`), /^Error: queries\.ts:2:\d+ /);
});

test('Arcade variables take the one type that their writes agree on', () => {
    assert.match(lower(`
function report () {
    let names = []
    let copies
    names.push("one")
    copies = names
    copies.push("two")
    scene.setBackgroundColor(names.length)
}
report()
`), /game_create_list\(ARCADE_LIST_TEXT, 0,/);
    assert.throws(() => lower('let mixed = []\nmixed.push("one")\nmixed.push(2)'), /^Error: queries\.ts:\d+:\d+ /);
});

test('Arcade nested lists read, write and grow their rows', () => {
    const c = lower('let grid = [[1, 2], [3]]\ngrid[1][0] += 10\ngrid[1][1] = 4\nscene.setBackgroundColor(grid[1].length)');
    assert.match(c, /ARCADE_LIST_ROWS/);
    assert.match(c, /game_list_set\(/);
});

test('Arcade lists of number tuples use rows, and a tuple variable stays refused', () => {
    assert.match(lower('const pairs: [number, number][] = []\npairs[0] = [3, 4]\nscene.setBackgroundColor(pairs.length)'), /ARCADE_LIST_ROWS/);
    assert.throws(() => lower('const pair: [number, number] = [3, 4]\nscene.setBackgroundColor(pair.length)'), /queries\.ts:\d+:\d+ /);
});

test('Arcade compound list writes evaluate a simple target only', () => {
    assert.match(lower('let counts = [1, 2]\ncounts[0] *= 3\ncounts[1]--\n++counts[0]'), /game_list_set\(/);
    assert.throws(() => lower('let counts = [1, 2]\nfunction at () { return 0 }\ncounts[at()] *= 3'), /Assign an Arcade list element with =/);
});

test('Arcade splits top-level declarations that share one statement', () => {
    const c = lower('let first = 1, second = first + 1\nnamespace play { export const third = 3, fourth = third + 1 }\nscene.setBackgroundColor(second + play.fourth)');
    assert.equal(count(c, /^static (?:int32_t value|struct arcade_scalar_state arcade_namespace_value)_\d+;/gm), 4);
    assert.throws(() => lower('let first = 1,\n    second = "a" * 2'), /queries\.ts:2:\d+ /);
});

test('Arcade namespaces accept private enums, enum results and waiting Boolean conditions', () => {
    const c = lower(`
namespace play {
    enum Side { Left = 3, Right, Last = Right }
    function other (side: Side): Side { if (side == Side.Left) return Side.Last
        return Side.Left }
    function place (step: number): boolean { if (step == Side.Right) { pause(50)
        return true } else { return false } }
    controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
        if (!place(other(Side.Left))) scene.setBackgroundColor(5)
    })
}
`);
    assert.match(c, /game_background\(5\)/);
});

test('Arcade compares tile images, reads the deprecated column and uses both clocks', () => {
    const c = lower(`
if (tiles.getTileAt(1, 0) == sprites.castle.tileGrass1) scene.setBackgroundColor(3)
let column = tiles.getTileLocation(2, 1).col
let since = control.millis() - game.runtime()
`);
    assert.match(c, /game_images_equal\(/);
    assert.match(c, /game_tile_location_axis\(game_tile_location\(2, 1\), true,/);
    assert.match(c, /game_control_millis\(\).*game_runtime_ms\(\)/);
});

test('Arcade player score colors go to the selected player', () => {
    const c = lower('info.player2.setScore(5)\ninfo.player2.bg = 12\ninfo.player1.border = 4');
    assert.equal(count(c, /game_player_color\(/g), 2);
});
