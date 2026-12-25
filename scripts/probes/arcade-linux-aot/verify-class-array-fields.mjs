// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const classes = `
namespace Lights {
    export class Light {
        constructor(public color: number) {}
    }
    export class BrightLight extends Light {
        strength: number = 2
        constructor(color: number) { super(color) }
    }
    export class Bank {
        lamps: Light[] = []
        warm: Light[] = [new Light(4), null]
        constructor() {}
        first(): Light { return this.lamps[0] }
        add(lamp: Light) { this.lamps.push(lamp) }
    }
    export class SpareBank extends Bank {
        constructor() { super() }
    }
    export function bank() { return new Bank() }
}
const first = new Lights.Light(6)
const second = new Lights.BrightLight(7)
const left = Lights.bank()
const right = new Lights.SpareBank()
const alias = left.lamps
`;
const result = await replay('nominal-class-array-fields', classes + `
const seeds: Lights.Light[] = [first, null]
left.add(first)
left.lamps.push(second)
right.lamps.push(null)
if (left.first() == first && right.lamps[0] == null) scene.setBackgroundColor(first.color)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.reverse()
    if (left.first() == second && alias.indexOf(first) == 1 && seeds[1] == null) {
        const picked = alias[0]
        picked.color = 9
        scene.setBackgroundColor(second.color)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.removeAt(0)
    alias[0] = null
    left.lamps.push(second)
    right.lamps[0] = first
    left.warm[0].color = 8
    if (alias[0] == null && alias[1] == second && right.lamps[0] == first && right.warm[0].color == 4) {
        scene.setBackgroundColor(first.color + 4)
    }
})
`, 14, {2: '+a', 3: '-a', 7: '+b', 8: '-b'});
assert.throws(() => lowerArcadeProbe(classes + '\nalias[0] = 0'), /declared nominal type/);
assert.throws(() => lowerArcadeProbe(classes + '\nconst raw: number[] = alias'), /typed binding/);
assert.throws(() => lowerArcadeProbe(classes + '\nalias.push(0)'), /declared nominal type/);
assert.throws(() => lowerArcadeProbe(classes + '\nconst moved = alias.reverse()'), /standalone statement/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, guards: 4}, null, 2) + '\n');
