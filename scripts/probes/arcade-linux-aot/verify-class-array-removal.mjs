// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const declarations = `
class Item {
    constructor(public ink: number) {}
    color(): number { return this.ink }
}
class Bright extends Item {
    constructor() { super(8) }
}
class Foreign {
    code: number = 0
    constructor() {}
}
class Bucket {
    items: Item[] = []
    constructor() {}
    removeFirst(): Item {
        if (this.items.length > 0) return this.items.removeAt(0)
        return null
    }
}
const bucket = new Bucket()
const alias = bucket.items
const a = new Item(4)
const b = new Bright()
let calls = 0
function index(): number {
    calls += 1
    return 1
}
`;
const report = await replay('nominal-class-array-removal-results', declarations + `
alias.push(b)
alias.unshift(a)
alias.insertAt(10, null)
scene.setBackgroundColor(1)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const removed = alias.removeAt(index())
    if (removed == b && calls == 1 && bucket.items.length == 2 && alias[0] == a && alias[1] == null) {
        scene.setBackgroundColor(removed.color())
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.insertAt(-1, b)
    const inserted = alias.removeAt(1)
    const first = bucket.removeFirst()
    const pastEnd = alias.removeAt(4)
    const beforeStart = alias.removeAt(-1)
    const givenNull = alias.removeAt(0)
    const empty = alias.removeAt(0)
    const absent = bucket.removeFirst()
    if (inserted == b && first == a && absent == null && pastEnd == null && beforeStart == null && givenNull == null && empty == null && bucket.items.length == 0) {
        scene.setBackgroundColor(first.color())
    }
})
`, 16, {2: '+a', 4: '-a', 7: '+b', 9: '-b'});
assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 3);
assert.throws(() => lowerArcadeProbe(declarations + '\nconst raw: number = alias.removeAt(0)'), /typed reference|nominal type/);
assert.throws(() => lowerArcadeProbe(declarations + '\nconst wrong: Foreign = alias.removeAt(0)'), /declared class/);
assert.throws(() => lowerArcadeProbe(declarations + '\nalias.insertAt(0, 7)'), /declared nominal type/);
assert.throws(() => lowerArcadeProbe(declarations + '\nalias.unshift(new Foreign())'), /declared nominal type/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...report, guards: 4}, null, 2) + '\n');
