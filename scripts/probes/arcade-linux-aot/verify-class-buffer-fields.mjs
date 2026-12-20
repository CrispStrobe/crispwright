// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('buffer-fields-and-constructor-properties', `
namespace Lighting {
    interface ColorSource { ink: number }
    export class Lookup implements ColorSource {
        privateBytes: Buffer = control.createBuffer(2)
        constructor(public data: Buffer, public ink: number = 6) {
            this.privateBytes[0] = this.ink
        }
        get active(): Buffer { return this.data }
        replace(next: Buffer) { this.data = next }
        stamp(next: number) {
            this.data[0] = next
            this.privateBytes[1] = this.ink
        }
        color(): number {
            return this.privateBytes[0]
        }
    }
}
const first = new Lighting.Lookup(control.createBuffer(2))
const second = new Lighting.Lookup(control.createBuffer(2), 7)
const alias = first
const shared = control.createBuffer(2)
scene.setBackgroundColor(first.color())
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.replace(shared)
    alias.stamp(4)
    if (shared[0] == 4 && second.active[0] == 0) scene.setBackgroundColor(second.ink)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const saved = first.active
    saved[1] = 9
    first.ink = saved[1]
    if (shared[1] == 9) scene.setBackgroundColor(first.ink)
})
`.trim(), 12, {2: '+a', 3: '-a', 6: '+b', 7: '-b'});
assert.throws(() => lowerArcadeProbe(`
namespace Lighting {
    export interface ColorSource { ink: number }
    export class Lookup implements ColorSource {
        constructor(public ink: number) {}
    }
}
const structural: Lighting.ColorSource = new Lighting.Lookup(6)
`), /typed reference/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
