// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const classes = `
namespace Nodes {
    export class Light {
        next: Light = null
        constructor(public color: number) {}
        get link(): Light { return this.next }
        set link(value: Light) { this.next = value }
        read(): Light { return this.next }
    }
    export class BrightLight extends Light {
        strength: number = 2
        constructor(color: number) { super(color) }
    }
    export class Holder {
        fallback: Light = new Light(10)
        constructor(public current: Light) {}
    }
}
`;
const result = await replay('nominal-class-reference-fields', classes + `
const first = new Nodes.Light(6)
const second = new Nodes.BrightLight(7)
const holder = new Nodes.Holder(first)
const blank = new Nodes.Holder(null)
if (blank.current == null && holder.current.next == null) scene.setBackgroundColor(holder.current.color)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    holder.current.link = second
    const alias: Nodes.Light = first.read()
    alias.color = 9
    if (holder.current.link == second && alias.next === null) scene.setBackgroundColor(second.color)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    first.link = null
    holder.current = holder.fallback
    holder.current.next = holder.current
    if (null == first.link && holder.current != first && holder.current.link == holder.current) scene.setBackgroundColor(holder.current.color)
})
`, 14, {2: '+a', 3: '-a', 7: '+b', 8: '-b'});
assert.throws(() => lowerArcadeProbe(classes + `
const light = new Nodes.Light(6)
light.next = 2
`), /declared nominal type/);
assert.throws(() => lowerArcadeProbe(classes + `
const light = new Nodes.Light(6)
scene.setBackgroundColor(light.next)
`), /typed reference/);
assert.throws(() => lowerArcadeProbe(classes + `
const light = new Nodes.Light(6)
light.next++
`), /typed reference/);
assert.throws(() => lowerArcadeProbe(classes + `
const bogus = new Nodes.Holder(0)
`), /declared nominal type/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, guards: 4}, null, 2) + '\n');
