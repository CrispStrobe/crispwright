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

const textDefaultsSource = `
namespace Inventory {
    export class Item {
        description: string = ""
        constructor(description: string = null) {
            this.description = description
        }
        getDescription(): string { return this.description }
    }
    export function create(description: string = null): Item { return new Item(description) }
    export class Toolbar {
        size: number = 0
        constructor(items: Item[] = [], extra: number) {
            this.size = items.length + extra
        }
    }
}
const omitted = Inventory.create()
const empty = Inventory.create("")
const missing = Inventory.create(undefined)
const explicitNull = new Inventory.Item(null)
const explicitText = Inventory.create("stock")
const toolbar = new Inventory.Toolbar([omitted, empty], 2)
const actor = sprites.create(img\`7\`, SpriteKind.Player)
actor.setPosition(20, 20)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (omitted.getDescription() === null) actor.x += 1
    if ("" === empty.getDescription()) actor.x += 2
    if (undefined === missing.getDescription()) actor.x += 4
    if (explicitNull.getDescription() !== undefined) actor.x += 8
    if (omitted.getDescription() == missing.getDescription()) actor.x += 16
    if (null != empty.getDescription()) actor.x += 32
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (("value: " + omitted.getDescription()) === "value: null") actor.y += 1
    if ((missing.getDescription() + "/") === "undefined/") actor.y += 2
    if (explicitText.getDescription() === "stock") actor.y += 4
    if (explicitNull.getDescription() === null) actor.y += 8
    actor.y += toolbar.size
})
`;
const textDefaults = await replay('scalar-constructor-and-factory-text-defaults', textDefaultsSource, 9,
    {2: '+a', 3: '-a', 5: '+b', 6: '-b'});
const invalid = [
    ['function greet(message: string = "hello"): void {}\ngreet()', /null string or Image for an Arcade parameter default/],
    ['class Clock extends Timer { value: number = 0 }', /Extend a declared Arcade scalar class/],
    ['class Clock { value: Buffer = null }\nlet c = new Clock()', /Expected an Arcade Buffer value/],
    ['class Clock { value: number = 0 }\nlet c = new Clock()\nlet n: number = c', /typed reference/],
    ['class Clock { value: number = 0 }\nlet c = new Clock()\nlet id = c + 1', /typed reference/],
    ['class Clock { value: number = 0 }\nlet c: Clock = 3', /declared class/],
    ['class Clock { value: number = 0 }\nfunction bad(): Clock { return 3 }', /declared Arcade class/]
];
for (const [invalidSource, diagnostic] of invalid) assert.throws(() => lowerArcadeProbe(invalidSource), diagnostic);
await writeFile(join(output, 'receipt.json'), JSON.stringify({scalarClasses, textDefaults, guards: invalid.length}, null, 2) + '\n');
