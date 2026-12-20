// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
scene.setBackgroundColor(8)
const first = sprites.create(img\`2\`)
const second = sprites.create(img\`4\`)
first.setPosition(20, 20)
second.setPosition(36, 36)
const active: Sprite[] = [first, second]
let reads = 0
function spritesToVisit(): Sprite[] {
    reads += 1
    return active
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    let stride = 2
    for (const actor of ([first, second, first])) {
        actor.x += stride
        stride += 1
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    for (const actor of spritesToVisit()) {
        if (actor == first) {
            actor.destroy()
        } else {
            actor.x += 8
        }
    }
    if (reads == 1) scene.setBackgroundColor(7)
})
`.trim();
const result = await replay('sprite-list-iteration', source, 13,
    {2: '+a', 3: '-a', 7: '+b', 8: '-b'});
assert.throws(() => lowerArcadeProbe(source.replace('[first, second, first]', '[first, 1, second]')),
    /Use for…of with/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
