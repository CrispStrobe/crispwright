// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {lowerArcadeProbe} from '../scripts/probes/arcade-linux-aot/lower.mjs';

const hero = 'let hero = sprites.create(img`3 3`, SpriteKind.Player)\n';
const lower = source => lowerArcadeProbe(hero + source, 'values.ts');

test('Arcade conditions accept numbers and strings', () => {
    assert.match(lower('let count = 2\nif (count) { hero.x = 5 }\n'), /if \(\(\(?value_\d+\)? != 0\)\)/);
    assert.match(lower('let part = 0.5\nif (!part) { hero.x = 5 }\n'), /!\(arcade_real_truthy\(/);
    assert.match(lower('let word = ""\nif (word) { hero.x = 5 }\n'), /game_text_truthy\(/);
});

test('Arcade Boolean arguments still require a Boolean', () => {
    for (const value of ['1', '"yes"', 'hero.x']) {
        assert.throws(() => lower(`hero.setFlag(SpriteFlag.Invisible, ${value})\n`),
            /values\.ts:2:\d+ Expected an Arcade boolean value/, value);
    }
});

test('a bare return in an Arcade handler still runs the callback cleanup', () => {
    const code = lower('controller.A.onEvent(ControllerButtonEvent.Pressed, function () {\n    if (hero.x > 5) { return }\n    hero.x = 1\n})\n');
    assert.match(code, /goto arcade_script_end;/);
    assert.match(code, /arcade_script_end:;/);
    assert.doesNotMatch(code, /\n\s*return;/);
});

test('Arcade movement speeds can be computed at run time', () => {
    assert.match(lower('let pace = 40\ncontroller.moveSprite(hero, pace * 1.5, controller.dx())\n'),
        /game_controller_step\(/);
});

test('Arcade compares new tile locations by identity and refuses kept ones', () => {
    assert.match(lower('if (hero.tilemapLocation() == hero.tilemapLocation()) { hero.x = 1 }\n'), /!game_any_tile_location\(/);
    assert.throws(() => lower('let a = hero.tilemapLocation()\nlet b = hero.tilemapLocation()\nif (a == b) { hero.x = 1 }\n'),
        /values\.ts:4:\d+ Compare an Arcade tile location with null, or a new location with == or !=/);
});

test('Arcade lowers image equality, enum lists and placement of a new sprite', () => {
    assert.match(lower('let art = img`3 3`\nif (hero.image.equals(art)) { hero.x = 1 }\n'), /game_images_equal\(/);
    assert.doesNotThrow(() => lower('enum Shade { Red = 2, Blue = 8 }\nlet shades = [Shade.Red, Shade.Blue]\nhero.x = shades[1]\n'));
    assert.match(lower('tiles.placeOnTile(sprites.create(img`2`, SpriteKind.Food), tiles.getTileLocation(1, 1))\n'),
        /game_place_on_tile\(/);
});

test('Arcade compares a list item with a fractional literal', () => {
    assert.match(lower('let list = [1.5, 2]\nif (list[1] > 1.25) { hero.x = 1 }\n'),
        /game_list_number_for_ordering\([^;]*> \(1\.25\)/);
});
