// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {lowerArcadeProbe} from '../scripts/probes/arcade-linux-aot/lower.mjs';

const hero = 'let hero = sprites.create(img`3 3`, SpriteKind.Player)\n';
const lower = source => lowerArcadeProbe(hero + source, 'forms.ts');

test('Arcade logs a sprite as its position and velocity', () => {
    assert.match(lower('console.log(hero)\n'), /game_dialog_append_sprite\(&dialog_console_log_buffer, [^]*game_console_log\(/);
});

test('Arcade leaves out a declaration that only shares its name with a used one', () => {
    const tools = `namespace tools {
        export function show (value: any) { weird(value) }
        export class Menu { cells: any; open () { weird(this) } close () { weird(this) } }
        function weird (value: any): any { return value }
    }
    namespace game2 { export function show () { hero.x = 5 } export function menu () { show() } }
    `;
    assert.match(lower(`${tools}game2.menu()\n`), /game_set_axis\(0, true, 5\)/);
    assert.throws(() => lower(`${tools}tools.show(hero)\n`), /forms\.ts:/);
    // The type of the receiver is unknown, so the method could be the one of Menu.
    assert.throws(() => lower(`${tools}let unknown = game2.menu\nunknown.open()\nnew tools.Menu()\n`), /forms\.ts:/);
});
