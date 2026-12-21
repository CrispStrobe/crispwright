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
class Other {
    value: number = 0;
    constructor() {}
}
class Holder {
    private current: Item[] = [];
    constructor() {}
    public get items(): Item[] {
        return this.current;
    }
    public set items(next: Item[]) {
        this.current = next;
    }
    public first(): number {
        return this.current[0].value;
    }
    public count(): number {
        return this.current.length;
    }
}
const tray = new Holder();
const otherTray = new Holder();
const replacement: Item[] = [new Item(3)];
const initial: Item[] = [new Item(5)];
const unrelated: Other[] = [new Other()];
tray.items = initial;
otherTray.items = initial;
const marker = sprites.create(img\`1\`);
marker.setPosition(20, 40);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    tray.items = replacement;
    marker.x += tray.first() + otherTray.first();
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    replacement.push(new Item(7));
    marker.y += tray.count() * 5 + otherTray.count();
});
`;
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('class-array-setter', source, 15, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
assert.throws(() => lowerArcadeProbe(source.replace('tray.items = replacement', 'tray.items = unrelated')),
    /same nominal element type/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
