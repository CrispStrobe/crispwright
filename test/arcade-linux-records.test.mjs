// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {lowerArcadeProbe} from '../scripts/probes/arcade-linux-aot/lower.mjs';

const lower = source => lowerArcadeProbe(source, 'records.ts');
const refuses = (source, message) => assert.throws(() => lower(source), error => {
    assert.match(error.message, /^records\.ts:\d+:\d+ /);
    assert.match(error.message, message);
    return true;
});

test('Arcade records of one shape share their field storage', () => {
    const c = lower(`
interface Spot { x: number, name: string }
let spots: Spot[] = [{x: 3, name: "a"}, {name: "bc", x: 4}]
let last = spots[1]
last.x += 2
scene.setBackgroundColor(spots[1].x + last.name.length)
`);
    // One list of rows, one list per field and one creator per written order.
    assert.equal([...c.matchAll(/^static struct arcade_list \* value_\d+;$/gm)].length, 3);
    assert.match(c, /^int32_t arcade_procedure_\d+\(int32_t, struct arcade_text_value\);$/m);
    assert.match(c, /^int32_t arcade_procedure_\d+\(struct arcade_text_value, int32_t\);$/m);
});

test('Arcade records keep their typed bindings and declared fields', () => {
    const start = 'interface Spot { x: number, next: Spot }\nlet spot: Spot = {x: 3, next: null}\n';
    lower(start + 'if (spot.next == null) scene.setBackgroundColor(spot.x)');
    refuses(start + 'scene.setBackgroundColor(spot)', /./);
    refuses(start + 'let other: Spot = {x: 3}', /Set each field of an Arcade record/);
    refuses('let bwAotRecordItem = {x: 3}', /reserved Arcade record storage prefix/);
});

test('Arcade readonly constructor parameters need a visibility', () => {
    const source = modifiers => `class Pet { constructor (${modifiers} tag: number) {} }\nlet pet = new Pet(5)\nscene.setBackgroundColor(pet.tag)`;
    lower(source('public readonly'));
    refuses(source('readonly'), /Add public, private or protected/);
});

test('Arcade coordinate anchors stay with their class', () => {
    lower(`interface Anchor { x: number; y: number }
class Lamp { anchor: Anchor
    constructor () { this.setAnchor({x: screen.width >> 1, y: 4}) }
    setAnchor (anchor: Anchor) { this.anchor = anchor } }
let lamp = new Lamp()
scene.setBackgroundColor(lamp.anchor.y | 0)`);
});

test('Arcade class references and lists can start unset', () => {
    const source = check => `class Rider { art: Sprite
    path: number[]
    ahead: Rider
    constructor () {} }
let rider = new Rider()
let next: Rider = null
if (${check}) scene.setBackgroundColor(2)`;
    for (const check of ['rider.art == null', '!rider.path', 'rider.ahead != null']) lower(source(check));
    for (const check of ['rider.art === null', 'rider.path !== undefined']) refuses(source(check), /Compare with null loosely/);
    refuses('class Card { title: string\n constructor () {} }\nlet card = new Card()\nscene.setBackgroundColor(card.title.length)', /Initialize each Arcade text field/);
});

test('Arcade methods of class array elements keep their class results', () => {
    const source = value => `class Vec { constructor (public x: number) {} }
class Ball { constructor (public at: Vec) {}
    place (): Vec { return this.at }
    move (at: Vec) { this.at = at } }
let balls: Ball[] = [new Ball(new Vec(3))]
let ball = balls[0]
let at: Vec
at = ball.place()
ball.move(${value})
scene.setBackgroundColor(balls[0].at.x)`;
    lower(source('at'));
    refuses(source('ball'), /typed reference|declared nominal type/);
});

test('Arcade paint callbacks write numbers only in programs without dialogs', () => {
    const paint = 'let shade = 3\ngame.onPaint(function () { shade = shade % 14 + 1\n screen.fillRect(1, 1, 9, 9, shade) })\n';
    lower(paint);
    refuses(paint + 'game.splash("wait")', /./);
});

test('Arcade lists of calculated numbers take their type from the elements', () => {
    lower('let step = 2\nlet head = [step + 1, step * 3]\nscene.setBackgroundColor(head[1])');
    lower('let word = "a"\nlet names = [word + "b", "c"]\nscene.setBackgroundColor(names[0].length)');
});
