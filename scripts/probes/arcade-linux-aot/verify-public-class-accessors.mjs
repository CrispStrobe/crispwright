// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
class Cursor {
    private picked: number = 0;
    constructor() {}
    public get selected() {
        return this.picked;
    }
    public set selected(index: number) {
        this.picked = index;
    }
}
const leftCursor = new Cursor();
const rightCursor = new Cursor();
const leftMarker = sprites.create(img\`11\`);
const rightMarker = sprites.create(img\`55\`);
leftMarker.setPosition(20, 40);
rightMarker.setPosition(20, 80);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    leftCursor.selected = leftCursor.selected + 1;
    leftMarker.x += leftCursor.selected * 10;
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    rightCursor.selected = rightCursor.selected + 2;
    rightMarker.x += rightCursor.selected * 10;
});
`;
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+a', 15: '-a'};
const result = await replay('public-class-accessors', source, 19, edges);
assert.equal(new Set([0, 3, 8, 13].map(frame => result.frames[frame].sha256)).size, 4);
assert.throws(() => lowerArcadeProbe(source.replace('public get', 'private get')), /class getter/);
assert.throws(() => lowerArcadeProbe(source.replace('public set', 'protected set')), /class setter/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
