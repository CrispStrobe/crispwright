// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const source = `
let order = 0
function receiver(): string { order = order * 10 + 1; return "aaaaa" }
function needle(): string { order = order * 10 + 2; return "aa" }
function replacement(): string { order = order * 10 + 3; return "X" }
const marker = sprites.create(img\`3\`, SpriteKind.Player)
marker.setPosition(10, 10)
scene.setBackgroundColor(8)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const replaced = receiver().replaceAll(needle(), replacement())
    const digits = (-5.25).toString().replaceAll("-", "").replaceAll(".", "") + 2.5
    if (replaced === "XXa" && order === 123 && digits === "5252.5" &&
        "a.a".replaceAll(".", "$&") === "a$&a" && "a".replaceAll("z", "_") === "a") {
        marker.setPosition(28, 35)
        scene.setBackgroundColor(3)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const utf = "😀".replaceAll("", "-")
    if ("ab".replaceAll("", ".") === ".a.b." && "".replaceAll("", ".") === "." &&
        utf.length === 5 && utf.charCodeAt(1) === 55357 && utf.charCodeAt(3) === 56832) {
        marker.setPosition(72, 50)
        scene.setBackgroundColor(6)
    }
})
`;

const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('text-replace-all', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'}, [0, 3, 5, 8, 12]);
assert.equal(new Set(result.frames.map(frame => frame.sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
