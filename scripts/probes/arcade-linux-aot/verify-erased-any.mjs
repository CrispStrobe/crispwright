// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
scene.setBackgroundColor(8)
let order = 0
function left(): number { order = order * 10 + 1; return 3 }
function right(): number { order = order * 10 + 2; return 4 }
function measure(): number { return (2.5 as any) }
const marker = sprites.create(img\`3\`, SpriteKind.Player)
marker.setPosition(12, 12)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if ((left() as any) < (right() as any) && order === 12 &&
        (true as any) === true && (("a" as any) + 2.5) === "a2.5") {
        marker.setPosition(measure() * 10, 52)
        scene.setBackgroundColor(6)
    }
})
`;
assert.throws(() => lowerArcadeProbe('const label = img`2` as any\nscene.setBackgroundImage(label)'),
    /Use an Arcade numeric, Boolean or string value in an any assertion/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('erased-any', source, 10, {3: '+a', 5: '-a'}, [0, 3, 5, 9]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 2);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
