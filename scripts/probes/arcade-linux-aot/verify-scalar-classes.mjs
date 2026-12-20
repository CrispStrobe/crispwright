// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-scalar-classes.mjs');
const source = `
namespace Sensors {
  export class Meter {
    level: number = 2
    counter: number = 0
    constructor(start: number) { this.level += start }
    increase(amount: number = 2): void {
        this.level += amount
        this.counter += 1
    }
    getLevel(): number { return this.level }
  }
  export function make(start:number): Meter { return new Meter(start) }
}
let left = Sensors.make(2)
let right = new Sensors.Meter(4)
let alias = left
let actor = sprites.create(img\`7\`, SpriteKind.Player)
actor.setPosition(30,40)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.increase(8)
    actor.x += left.level
    actor.y += right.getLevel()
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const saved = right
    right = Sensors.make(1)
    pause(42)
    saved.increase()
    actor.y += saved.getLevel() + right.counter + left.counter
    actor.x += right.getLevel()
})
`;
const scalarClasses = await replay('scalar-constructor-method-and-alias', source, 13,
    {2: '+a', 3: '-a', 6: '+b', 7: '-b', 10: '+a', 11: '-a'}, [0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12]);
const invalid = [
    ['class Clock extends Timer { value: number = 0 }', /Extend a declared Arcade scalar class/],
    ['class Clock { value: Buffer = null }', /explicit number, Boolean, string, Sprite or Image type/],
    ['class Clock { value: number = 0 }\nlet c = new Clock()\nlet n: number = c', /typed reference/],
    ['class Clock { value: number = 0 }\nlet c = new Clock()\nlet id = c + 1', /typed reference/],
    ['class Clock { value: number = 0 }\nlet c: Clock = 3', /declared class/],
    ['class Clock { value: number = 0 }\nfunction bad(): Clock { return 3 }', /declared Arcade class/]
];
for (const [invalidSource, diagnostic] of invalid) assert.throws(() => lowerArcadeProbe(invalidSource), diagnostic);
await writeFile(join(output, 'receipt.json'), JSON.stringify({scalarClasses, guards: invalid.length}, null, 2) + '\n');
