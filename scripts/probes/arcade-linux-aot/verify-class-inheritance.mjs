// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-class-inheritance.mjs');
const source = `
namespace Motion {
    export class Base {
        coordinate: number = 1
        constructor(offset: number = 3) {
            this.coordinate += offset
        }
        get x(): number { return this.coordinate }
        set x(value: number) { this.coordinate = value }
        advance(step: number) { this.coordinate += step }
    }

    export class Vehicle extends Base {
        pace: number = 5
        constructor(offset: number) {
            super(offset + 2)
            this.pace += this.x
        }
        tick() { super.advance(this.pace) }
    }

    export class Chassis extends Vehicle {
        constructor(offset: number) {
            const adjusted = offset
            super(adjusted)
        }
    }

    export class Rover extends Chassis {
    }
}

function placed(value: Motion.Base, position: number) {
    value.x = position
}

let rover = new Motion.Rover(6)
let second = new Motion.Base()
let alias: Motion.Base = rover
let actor = sprites.create(img\`4\`)
let other = sprites.create(img\`8\`)
actor.setPosition(alias.x, 40)
other.setPosition(second.x, 80)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    rover.tick()
    second.advance(8)
    actor.setPosition(alias.x, 40)
    other.setPosition(second.x, 80)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    placed(rover, 36)
    alias.advance(2)
    actor.setPosition(rover.x, 40)
})
`;
const verified = await replay('inherited-fields-and-constructor-order', source, 12,
    {2: '+a', 3: '-a', 6: '+b', 7: '-b', 9: '+a', 10: '-a'});
assert.throws(() => lowerArcadeProbe(
    'class Base { value: number = 0; read() { return this.value } }\n' +
    'class Derived extends Base { read() { return 7 } }'), /without overriding/);
assert.throws(() => lowerArcadeProbe(
    'class Base { value: number = 0 }\n' +
    'class Derived extends Base { constructor() { super(this.value) } }\nlet derived = new Derived()'),
    /Access an Arcade derived instance after the super call/);
assert.throws(() => lowerArcadeProbe(
    'class Base { value: number = 0 }\n' +
    'class Derived extends Base { pace: number = 1; constructor() { let n = 1; super() } }\nlet derived = new Derived()'),
    /Start with super when declaring initialized fields/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(verified, null, 2) + '\n');
