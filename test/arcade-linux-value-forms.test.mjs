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

test('Arcade gives nested, dotted and SDK-extending namespaces names of their own', () => {
    const code = lower(`namespace sprites {
        function next (value: number): number { return value + 1 }
        export namespace deep { export function move () { hero.x = next(hero.x) } }
    }
    namespace a.b { export enum Bits { One = 1 << 0, Both = One | 1 << 1, Rest = ~Both } }
    sprites.deep.move()
    hero.y = a.b.Bits.Rest
    `);
    assert.match(code, /-4/);
    assert.throws(() => lower('namespace sprites { export function create () {} }\nsprites.create()\n'),
        /names that the SDK does not declare/);
    assert.throws(() => lower('enum Late { First = Second, Second }\nhero.x = Late.First\n'), /integer constant or an earlier enum member/);
});

test('Arcade follows every method of a class and types a parameter by its enum default', () => {
    const code = lower(`enum Scale { Half = 2, Full }
    namespace tools {
        export function move (distance = Scale.Full) { hero.x = distance }
        export function weird (value: any) { value.nothing() }
    }
    class Mover {
        value: number
        constructor () { this.value = 1 }
        first (): void { this.value = 2 }
        second (): void { tools.move() }
        third (): void { tools.weird(this) }
    }
    let mover = new Mover()
    mover.first()
    mover.second()
    `);
    assert.match(code, /game_set_axis\(0, true, /);
    assert.doesNotMatch(code, /weird/);
});
