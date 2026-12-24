// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {lowerArcadeProbe} from '../scripts/probes/arcade-linux-aot/lower.mjs';

const lower = source => lowerArcadeProbe(source, 'sprites.ts');
const refuses = (source, message) => assert.throws(() => lower(source), error => {
    assert.match(error.message, /^sprites\.ts:\d+:\d+ /);
    assert.match(error.message, message);
    return true;
});
const actor = `class Actor extends sprites.ExtendableSprite {
    constructor (x: number) { super(img\`2\`, SpriteKind.Player); this.x = x }
    act () { this.x += 1 }
}
class Climber extends Actor { act () { this.y -= 1 } }
`;

test('Arcade sprite classes choose an overriding method by the class of the instance', () => {
    lower(actor + 'const cast: Actor[] = [new Actor(3), new Climber(5)]\nfor (const one of cast) one.act()');
    lower(actor + 'function hide (sprite: Sprite) { sprite.x = 200 }\nhide(new Climber(5))');
    lower(actor + 'new Climber(5)');
});

test('Arcade sprite classes keep the SDK hooks and compatible overrides', () => {
    for (const hook of ['draw (left: number, top: number) {}', 'update (delta: number) {}', '__update () {}']) {
        refuses(actor.replace('act () { this.x += 1 }', hook) + 'new Actor(3)', /without overriding Arcade SDK Sprite behavior/);
    }
    refuses(actor.replace('class Climber extends Actor { act ()', 'class Climber extends Actor { act (step: number)') + 'new Climber(5).act(2)',
        /Override an Arcade method with the same parameter types and default values/);
    refuses(actor.replace('class Actor', 'abstract class Actor').replace('act () { this.x += 1 }', 'abstract act (): void') +
        'const one: Actor = new Climber(5)\none.act()', /Call Arcade method “act” through a class that gives it a body/);
});

test('Arcade button handlers read the arguments of the procedure that registers them', () => {
    const source = body => `function move (sprite: Sprite, step: number) {
    controller.A.onEvent(ControllerButtonEvent.Pressed, function () { ${body} })
}
move(sprites.create(img\`2\`, SpriteKind.Player), 4)`;
    lower(source('sprite.x += step'));
    refuses(source('step += 1; sprite.x += step'), /Use global state or the callback parameters/);
});

test('Arcade enum members and image lists take constant and fractional values', () => {
    lower(`enum Bits { Low = 1 << 1, Mask = ~(~0 << 4), Both = Low | 1 }
scene.setBackgroundColor(Bits.Mask - Bits.Both)
const art = [img\`2\`, img\`3\`]
const one = sprites.create(art[0], SpriteKind.Player)
one.setImage(art[0.5])
one.x = Math.clamp(1.5, 9.5, 20)`);
});
