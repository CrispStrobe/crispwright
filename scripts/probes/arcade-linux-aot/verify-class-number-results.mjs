// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
namespace Inventory {
    export enum Attribute {
        Selected,
        Limit,
        Unknown
    }
    export class Toolbar {
        private index: number;
        private capacity: number;
        constructor(initialIndex: number, initialCapacity: number) {
            this.index = initialIndex;
            this.capacity = initialCapacity;
        }
        get selected() {
            return this.index;
        }
        get maxItems() {
            return this.capacity;
        }
        getNumber(attribute: Attribute) {
            if (attribute == Attribute.Selected) return this.selected;
            if (attribute == Attribute.Limit) return this.maxItems;
            return -1;
        }
    }
}
const first = new Inventory.Toolbar(2, 9);
const second = new Inventory.Toolbar(4, 6);
const marker = sprites.create(img\`2\`);
marker.setPosition(30, 30);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    marker.x += first.getNumber(Inventory.Attribute.Selected);
    marker.y += second.getNumber(Inventory.Attribute.Limit);
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    marker.x += first.getNumber(Inventory.Attribute.Limit);
    marker.y += second.getNumber(Inventory.Attribute.Unknown);
});
`;

assert.throws(() => lowerArcadeProbe(source.replace('return -1;', 'return "wrong";')),
    /Return compatible numbers|Expected an Arcade number value/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('class-number-results', source, 13, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
