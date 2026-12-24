// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const receipts = {};

const actors = `
enum Bits { Low = 1 << 0, High = 1 << 2, Both = Low | High, Mask = ~(~0 << 4) }
namespace actors {
    export abstract class Actor extends sprites.ExtendableSprite {
        protected speed: number;
        constructor(art: Image, kind: number, speed: number) {
            super(art, kind);
            this.speed = speed;
        }
        act(): void { }
        color(): number { return 2; }
        paint(): void { scene.setBackgroundColor(this.color()); }
    }
    export class Walker extends Actor {
        constructor(x: number) {
            super(img\`77 77\`, SpriteKind.Player, 6);
            this.setPosition(x, 40);
        }
        act(): void { this.x += this.speed; }
    }
    export class Climber extends Walker {
        act(): void { this.y -= this.speed; }
        color(): number { return Bits.Both; }
    }
}
`;
const inheritance = `${actors}
let made = 0;
sprites.onCreated(SpriteKind.Player, function (sprite) { made += 1; });
const cast: actors.Actor[] = [];
cast.push(new actors.Walker(20));
cast.push(new actors.Climber(60));
scene.setBackgroundColor(1);
function nudge(target: Sprite) { target.x += 3; }
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    for (const actor of cast) actor.act();
    if (made == 2) cast[1].paint();
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    nudge(cast[0]);
    cast[0].paint();
    for (const sprite of sprites.allOfKind(SpriteKind.Player)) sprite.y += Bits.Mask;
});
`;
receipts.inheritance = await replay('inheritance', inheritance, 18,
    {4: '+a', 5: '-a', 12: '+b', 13: '-b'});
assert.equal(new Set([0, 4, 12].map(index => receipts.inheritance.frames[index].sha256)).size, 3,
    'Each overriding method must act on its own sprite.');

const captures = `
const frames = [img\`2 2\`, img\`5 5\`, img\`7 7\`];
function mover(sprite: Sprite, step: number) {
    controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
        sprite.x += step;
    });
}
const first = sprites.create(frames[0], SpriteKind.Player);
const second = sprites.create(frames[1], SpriteKind.Player);
first.setPosition(20, 20);
second.setPosition(20, 60);
mover(first, 5);
mover(second, 11);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    first.setImage(frames[0.5]);
    first.x = Math.clamp(10.5, 90.5, 120);
    second.setImage([frames[2]]._pickRandom());
});
`;
receipts.captures = await replay('captures', captures, 18,
    {4: '+right', 5: '-right', 12: '+a', 13: '-a'});
assert.equal(new Set([0, 4, 12].map(index => receipts.captures.frames[index].sha256)).size, 3,
    'The registered arguments and the selected image must change the frame.');

assert.throws(() => lowerArcadeProbe(inheritance.replace('act(): void { }', 'abstract act(): void;'), 'abstract.ts'),
    /Call Arcade method “act” through a class that gives it a body/);
for (const [name, body, message] of [
    ['draw', 'draw(left: number, top: number) { }', /without overriding Arcade SDK Sprite behavior/],
    ['update', 'update(delta: number) { this.x += 1; }', /without overriding Arcade SDK Sprite behavior/]
]) {
    assert.throws(() => lowerArcadeProbe(`
class Actor extends sprites.ExtendableSprite {
    constructor() { super(img\`2\`, SpriteKind.Player); }
    ${body}
}
new Actor();
`, `${name}.ts`), message);
}
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipts, null, 2) + '\n');
