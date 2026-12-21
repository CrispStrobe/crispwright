// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
class Item {
    name: string;
    art: Image;
    marker: Sprite;
    constructor(name: string, art: Image, marker: Sprite) {
        this.name = name;
        this.art = art;
        this.marker = marker;
    }
    show() {
        this.marker.setImage(this.art);
    }
}
const leftMarker = sprites.create(img\`1\`, SpriteKind.Player);
const rightMarker = sprites.create(img\`1\`, SpriteKind.Player);
leftMarker.setPosition(20, 40);
rightMarker.setPosition(80, 40);
const left = new Item("left", img\`22\`, leftMarker);
const right = new Item("right", img\`33\`, rightMarker);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (left.name === "left" && right.name === "right") {
        left.show();
        right.show();
    }
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    left.art.setPixel(0, 0, 7);
    left.name = "next";
    if (left.name === "next" && right.name === "right") {
        left.show();
        right.marker.x += 8;
    }
});
`;
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('constructor-fields', source, 15, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
const refusal = /with a same-type parameter before observing this/;
assert.throws(() => lowerArcadeProbe(source.replace(
    '        this.name = name;',
    '        console.log(this.name);\n        this.name = name;'
)), refusal);
assert.throws(() => lowerArcadeProbe(source.replace(
    '        this.name = name;',
    '        if (name === "left") this.name = name;'
)), refusal);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
