// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
namespace Inventory {
    export class Item {
        value: number = 0;
        constructor(value: number) {
            this.value = value;
        }
    }
    export class Other {
        value: number = 0;
    }
    export class Toolbar extends Sprite {
        private entries: Item[];
        constructor(items: Item[]) {
            super(img\`55\`);
            this.entries = items;
        }
        get items() {
            return this.entries;
        }
        getItems() {
            return this.items;
        }
        getDirectItems() {
            return this.entries;
        }
        syncPosition(): void {
            const first = this.entries[0];
            this.x = 20 + this.entries.length * 8 + first.value;
        }
    }
}
const leftItems: Inventory.Item[] = [new Inventory.Item(2)];
const rightItems: Inventory.Item[] = [new Inventory.Item(5)];
const left = new Inventory.Toolbar(leftItems);
const right = new Inventory.Toolbar(rightItems);
left.y = 40;
right.y = 80;
left.syncPosition();
right.syncPosition();
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    const alias = left.getItems();
    alias.push(new Inventory.Item(6));
    if (leftItems.length == 2 && right.getItems().length == 1) left.syncPosition();
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    rightItems.push(new Inventory.Item(7));
    const first = right.getDirectItems()[0];
    first.value += 3;
    if (right.getItems().length == 2) right.syncPosition();
});
`;

assert.throws(() => lowerArcadeProbe(source.replace('const alias = left.getItems();',
    'const alias: Inventory.Other[] = left.getItems();')), /alias of the same element class/);
assert.throws(() => lowerArcadeProbe(source.replace('return this.items;', 'if (true) return this.items; return 42;')),
    /supported array operation|Return compatible/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('class-array-results', source, 13, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
