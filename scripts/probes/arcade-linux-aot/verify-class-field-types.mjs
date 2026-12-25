// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
// Each value is printed, so the frames compare the results themselves.
const show = `
let row = 0
function show(text: string) {
    scene.backgroundImage().print(text, 0, row * 9, 1)
    row += 1
}
scene.setBackgroundImage(image.create(160, 120))
`;
const start = 'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {\n';
const reports = [];
const compare = async (name, declarations, body) => {
    const report = await replay(name, show + declarations + start + body + '\n})\n', 8, {2: '+a', 4: '-a'});
    assert.equal(new Set(report.frames.map(frame => frame.sha256)).size, 2);
    reports.push(report);
};

await compare('class-fields-written-by-constructors', `
enum Mode { Idle = 3, Busy = 5 }
class Part { constructor(public id: number) {} }
class Machine {
    mode: Mode
    speed: number
    half: number
    ready: boolean
    label: string
    flags: boolean[]
    grid: number[][]
    parts: Part[]
    main: Part
    readonly size: number
    count = 2
    scale = 0.5
    spare: Part[]
    constructor(mode: Mode, size: number, parts: Part[]) {
        this.mode = mode
        this.size = size - 1
        this.speed = this.size * 2
        this.half = size / 2
        this.ready = size > 3
        this.label = "m" + size
        this.flags = [this.ready, false]
        this.grid = [[1, 2], [3]]
        this.parts = parts
        this.main = parts[1]
        for (let i = 0; i < 2; i++) this.count += i
    }
    total(): number {
        let sum = 0
        for (let line of this.grid) for (let value of line) sum += value
        return sum
    }
}
`, `
const machine = new Machine(Mode.Busy, 5, [new Part(7), new Part(9)])
show("" + machine.mode + " " + machine.size + " " + machine.speed + " " + machine.half)
show("" + machine.ready + " " + machine.label + " " + machine.flags.length + " " + machine.flags[1])
show("" + machine.total() + " " + machine.parts.length + " " + machine.main.id + " " + machine.count)
show("" + machine.scale + " " + (machine.spare == null))
machine.mode = Mode.Idle
machine.flags[1] = true
machine.grid[1].push(10)
machine.parts = [machine.main]
show("" + machine.mode + " " + machine.flags[1] + " " + machine.total() + " " + machine.parts[0].id)
machine.parts = null
show("" + (machine.parts == null))
`);

await compare('class-properties-that-compute', `
class Meter {
    private _level: number
    private _reads: number
    private static made = 0
    static last: Meter
    static names: string[] = ["none"]
    constructor(level: number) {
        this._level = level
        this._reads = 0
        Meter.made++
        Meter.last = this
        Meter.names.push("m" + level)
    }
    get level(): number {
        this._reads++
        return this._level
    }
    set level(value: number) {
        this._level = Math.min(value, 50)
    }
    get twice() { return this.level * 2 }
    get steps(): number[] { return [this._level, this._reads] }
    next(): number { return this._reads++ }
    ahead(): number { return ++this._reads }
    static count(): number { return Meter.made }
}
`, `
const meter = new Meter(20)
const other = new Meter(1)
meter.level += 7
meter.level++
show("" + meter.level + " " + meter.twice + " " + meter.steps[1])
meter.level *= 2
show("" + meter.level + " " + meter.next() + " " + meter.ahead() + " " + meter.steps[1])
show("" + Meter.count() + " " + (Meter.last == other) + " " + Meter.names.length + Meter.names[1])
`);

await compare('class-arrays-as-results', `
class Item {
    constructor(public id: number, public next?: Item) {}
    chain(): number { return this.next ? this.id + this.next.id : this.id }
}
const first = [new Item(1), new Item(2), new Item(3)]
const second = [new Item(8)]
let chosen: Item
function pick(large: boolean): Item[] {
    if (large) return first
    return second
}
function make(id: number, base = 0) { return new Item(id + base) }
function current() { return chosen || first[0] }
`, `
show("" + pick(true).length + " " + pick(false)[0].id + " " + current().id)
chosen = first[2]
const list = [make(4), make(5, 10), new Item(6, chosen)]
show("" + current().id + " " + list[1].id + " " + list[2].chain() + " " + list[0].chain())
const end = list.pop()
const front = list.shift()
show("" + end.id + " " + front.id + " " + list.length)
list.removeElement(list[0])
const none = list.pop()
show("" + list.length + " " + (none == null) + " " + (list.shift() == null))
const large = first.filter(item => item.id > 1)
show("" + large.length + " " + large[0].id + " " + first.some(item => item.id == 3) + " " + first.slice(1, 2)[0].id)
`);

const guard = `class Pet { name: string\n n: number\n constructor () { this.greet()\n this.name = "a" }\n greet () { this.n = 1 } }
const pet = new Pet()\n`;
assert.throws(() => lowerArcadeProbe(guard + 'game.splash(pet.name)'), /text field in its constructor/);
assert.throws(() => lowerArcadeProbe('class A { constructor (public n: number, public b?: A) {} }\nif (new A(1).b === null) scene.setBackgroundColor(1)'),
    /Compare with null loosely/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({reports, guards: 2}, null, 2) + '\n');
