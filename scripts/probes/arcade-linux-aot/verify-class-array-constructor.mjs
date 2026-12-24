// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
class Item {
    value: number = 0;
    constructor(value: number) {
        this.value = value;
    }
}
class Toolbar extends Sprite {
    private items: Item[];
    constructor(items: Item[]) {
        super(img\`55\`);
        this.items = items;
    }
    public syncPosition(): void {
        const first = this.items[0];
        this.x = 20 + this.items.length * 8 + first.value;
    }
    public append(item: Item): void {
        this.items.push(item);
    }
}
const leftItems: Item[] = [new Item(2)];
const rightItems: Item[] = [new Item(5)];
const left = new Toolbar(leftItems);
const right = new Toolbar(rightItems);
left.y = 40;
right.y = 80;
left.syncPosition();
right.syncPosition();
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    leftItems.push(new Item(6));
    left.syncPosition();
    right.syncPosition();
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    right.append(new Item(7));
    right.x = 20 + rightItems.length * 8;
    left.syncPosition();
});
`;

assert.throws(() => lowerArcadeProbe(source.replace('private items: Item[];', 'private items: Toolbar[];')),
    /Keep an Arcade class array in a typed binding or supported array operation/);
// Reading the list before it is assigned compiles, and stops the program like the original does.
assert.doesNotThrow(() => lowerArcadeProbe(source.replace('this.items = items;', 'this.syncPosition(); this.items = items;')));
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+a', 15: '-a'};
const result = await replay('class-array-constructor', source, 19, edges);
assert.equal(new Set([0, 3, 8, 13].map(frame => result.frames[frame].sha256)).size, 4);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
