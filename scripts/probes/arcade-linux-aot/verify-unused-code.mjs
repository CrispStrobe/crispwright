// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {compile} from '../../lib/pxt-node.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay('verify-unused-code.mjs');
const taps = {3: '+a', 5: '-a', 12: '+b', 14: '-b', 22: '+a', 24: '-a'};
// Each declaration holds its own number, so a build shows which ones it contains.
const unused = `interface Quiet { count: number }
let spare: any = null
let rows: number[] = [98701, -98702]
function dead(value: Quiet): any { return alsoDead(value.count + 98703) }
function alsoDead(value: any): any { return [value, 98704] }
class Idle<T> {
    static limit = 98705
    value: T
    constructor(value: T) { this.value = value }
    size(): number { return 98706 }
}
namespace Extra {
    export function draw() { scene.createRenderable(98707, function (target, camera) { }) }
}
`;
const live = `class Point {
    x: number
    constructor() { this.x = 20 }
    step(): number { return 3 }
    never(): any { return [this.x, 98708] }
}
const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
hero.setPosition(10, 20)
let point = new Point()
function move() {
    point.x += point.step()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () { move() })
controller.B.onEvent(ControllerButtonEvent.Pressed, function () { hero.y += 9 })
game.onUpdate(function () {
    point.x += 1
    hero.x = point.x
})
`;
const effects = `class Table { static size = randint(98709, 98709) }
let kept = randint(98710, 98710)
`;
const pins = [98701, 98702, 98703, 98704, 98705, 98706, 98707, 98708];
const compileSource = source => compile('arcade', {'main.ts': source,
    'pxt.json': JSON.stringify({name: 'unused', dependencies: {device: '*'}, files: ['main.ts']})});
const build = async source => {
    const result = await compileSource(source);
    assert.equal(result.success, true, JSON.stringify(result.diagnostics));
    return result.outfiles['binary.js'];
};

const proofs = [];
const omitted = await build(unused + live);
for (const pin of pins) assert.ok(!omitted.includes(String(pin)), `Pinned PXT emitted ${pin}.`);
const native = lowerArcadeProbe(unused + live, 'unused.ts');
for (const pin of pins) assert.ok(!native.includes(String(pin)), `The native program contains ${pin}.`);
const retained = await build(effects + live);
for (const pin of [98709, 98710]) assert.ok(retained.includes(String(pin)), `Pinned PXT left out ${pin}.`);
assert.ok(lowerArcadeProbe('let kept = randint(98710, 98710)\n' + live, 'kept.ts').includes('98710'));
proofs.push({name: 'markers', omitted: pins, retained: [98709, 98710]});

// Both compilers still check the names in unused code.
const unknown = [];
for (const [code, message] of [
    ['function lost() { missing.ay = 3 }', /Cannot find name 'missing'/],
    ['function lost(value: Missing) {}', /Cannot find name 'Missing'/],
    ['function lost() { game.missing() }', /Property 'missing' does not exist/],
    ['function lost() {}\nfunction lost() {}', /Duplicate function implementation/],
    ['namespace controller { export function moveSprite() {} }', /Cannot redeclare block-scoped variable 'moveSprite'/]
]) {
    assert.equal((await compileSource(live + code)).success, false, `Pinned PXT compiled ${code}`);
    assert.throws(() => lowerArcadeProbe(live + code, 'lost.ts'), message);
    unknown.push(code);
}
proofs.push({name: 'names', refused: unknown});

proofs.push(await replay('unused-code', unused + live, 36, taps, null));
proofs.push(await replay('unused-code-after', live + unused, 36, taps, null));
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log('Unused Arcade declarations are left out as in pinned PXT.');
