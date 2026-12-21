// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-typed-list-search.mjs');
const source = `
scene.setBackgroundColor(8)
let marker = sprites.create(img\`77\`, SpriteKind.Player)
marker.setPosition(20, 45)
const words: string[] = ["pear", "plum", "pear", ""]
function find(names: string[], needle: string, start: number) {
    return names.indexOf(needle, start)
}
const first = img\`3\`
const second = img\`3\`
const copy = first.clone()
const pictures: Image[] = [first, second, copy, first]
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (pictures.indexOf(first) === 0 && pictures.indexOf(second) === 1 &&
        pictures.indexOf(copy) === 2 && pictures.indexOf(img\`3\`) === -1 &&
        pictures.indexOf(first, -1) === 3 && pictures.indexOf(first, 9) === -1) {
        marker.x += 20
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (find(words, "pear", -2) === 2 && find(words, "pear", -99) === 0 &&
        find(words, "pear", 9) === -1 && find(words, "missing", 0) === -1 &&
        words.indexOf("") === 3) {
        const alias = words
        alias.unshift("mint")
        words.insertAt(-1, "lime")
        alias.insertAt(99, "last")
        if (words.indexOf("mint") === 0 && alias.indexOf("lime") === 4 &&
            words.indexOf("last") === 6) marker.y += 15
    }
})
`;
const result = await replay('typed-list-search-and-insertion', source, 18, {5: '+a', 6: '-a', 12: '+b', 13: '-b'});
const [initial, imageMatch, stringMatch] = [0, 5, 12].map(index => result.frames[index].sha256);
assert.notEqual(imageMatch, initial, 'the image identity checks moved the sprite');
assert.notEqual(stringMatch, imageMatch, 'the text search and insertion checks moved the sprite');
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
