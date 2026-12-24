// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-records.mjs');
const taps = {3: '+a', 5: '-a', 9: '+b', 11: '-b', 15: '+a', 17: '-a'};
// Each value in "seen" is the position of one marker.
const markers = count => `const marks: Sprite[] = []
for (let index = 0; index < ${count}; index++) {
    const mark = sprites.create(img\`5 5\`, SpriteKind.Food)
    marks.push(mark)
}
let seen: number[] = []
game.onUpdate(function () {
    for (let index = 0; index < marks.length; index++) marks[index].setPosition(4 + index * 8, index < seen.length ? 10 + seen[index] : 2)
})
`;
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;

const cases = [
    ['fields', `${markers(12)}let party = [{level: 3, name: "ant", awake: true}, {level: 7, name: "bee", awake: false}]
let chief = party[1]
function strongest () {
    let best = party[0]
    for (const one of party) if (one.level > best.level) best = one
    return best
}
function report () {
    seen = [party.length, strongest().level, chief.name.length, party[0].awake ? 20 : 30, chief == party[1] ? 40 : 50, party.indexOf(chief)]
}
report()
${pressed('A', 'party.push({level: party.length * 9, name: "hornet", awake: true})\nparty[0].level += 2\nparty[0].awake = !party[0].awake\nchief = strongest()\nreport()')}
${pressed('B', 'party.removeAt(0)\nchief.level -= 20\nchief.name = "x"\nreport()')}`],
    ['literal-order', `${markers(8)}interface Pair { first: number, second: number }
let clock = 0
function tick () { clock += 3
    return clock }
function make (): Pair { return {second: tick(), first: tick()} }
function swap (pair: Pair) { const kept = pair.first
    pair.first = pair.second
    pair.second = kept }
let pair = make()
seen = [pair.first, pair.second]
${pressed('A', 'const other: Pair = {first: tick(), second: tick()}\nswap(pair)\nswap(other)\nseen = [pair.first, pair.second, other.first, other.second]')}`],
    ['nested', `${markers(10)}type Cell = {column: number, row: number}
type Piece = {at: Cell, trail: Cell[], art: Sprite, sizes: number[]}
const pieces: Piece[] = []
function add (column: number) {
    pieces.push({at: {column: column, row: 4}, trail: [], art: sprites.create(img\`3 3\`, SpriteKind.Enemy), sizes: [column, 2]})
}
add(3)
add(6)
function step () {
    for (let piece of pieces) {
        piece.trail.push({column: piece.at.column, row: piece.at.row})
        piece.at.column += piece.sizes[1]
        piece.at = {column: piece.at.column, row: piece.at.row + 1}
        piece.sizes[0]++
        piece.art.setPosition(piece.at.column * 8, piece.at.row * 8 + 40)
    }
    seen = [pieces[0].trail.length, pieces[0].trail[0].column, pieces[1].at.column, pieces[1].at.row, pieces[1].sizes[0]]
}
step()
${pressed('A', 'step()')}${pressed('B', 'add(1)\nstep()')}`],
    ['missing', `${markers(8)}interface Job { left: number, next: Job }
let queue: Job = null
let turns = 0
function push (left: number) { queue = {left: left, next: queue} }
function count () { let total = 0
    let job = queue
    while (job) { total += job.left
        job = job.next }
    return total }
function report () { seen = [queue ? 10 : 20, queue == null ? 30 : 40, count(), !queue || queue.next == null ? 15 : 25] }
report()
${pressed('A', 'push(4 + turns++)\npush(2)\nreport()')}${pressed('B', 'if (queue && queue.next) queue = queue.next\nreport()')}`],
    ['class-fields', `${markers(8)}type Small = uint8
enum Mood { Calm = 4, Loud = 9 }
class Pet {
    readonly age: Small
    private mood: Mood
    kind = Mood.Loud
    constructor (public readonly tag: number, age: Small, mood: Mood) { this.age = age
        this.mood = mood }
    shout () { this.mood = this.kind
        this.kind = Mood.Calm }
    value (): number { return this.mood + this.age }
}
const wide: int16 = 300
let pet = new Pet(6, 21, Mood.Calm)
seen = [pet.age, pet.tag, pet.value(), pet.kind, wide - 280]
${pressed('A', 'pet.shout()\nseen = [pet.value(), pet.kind]')}`],
    ['unset-class-list', `${markers(8)}namespace riders {
    class Rider { steps = 0
        constructor (public art: Sprite) {} }
    let all: Rider[]
    export function join (art: Sprite) {
        if (all == null) { all = [] }
        all.push(null)
        all.push(new Rider(art))
    }
    game.onUpdate(function () {
        if (all == null) { return }
        for (let rider of all) { if (rider != null) { rider.steps++
            rider.art.y = 60 + rider.steps } }
    })
}
let art = sprites.create(img\`3 3\`, SpriteKind.Player)
${pressed('A', 'riders.join(art)')}`],
    ['unset-lists', `${markers(8)}let rows: number[][] = [[1], [2, 3]]
let names: string[]
function title (index: number): string { if (index > 1) { return null }
    return "ab" }
function report () { if (rows[1]) rows[1].push(1)
    seen = [rows[1].length, names == null ? 10 : 20, null != rows[1] ? 30 : 40, title(0) == null ? 15 : 25, title(2) == null ? 35 : 45] }
report()
${pressed('A', 'names = ["one"]\nreport()')}`],
    ['text-switch', `${markers(8)}let words = ["left", "up", "none", "leftover"]
let turn = 0
function pick (word: string) {
    switch (word) {
        case "left": return 10
        case "up":
        case "down": return 20
        case "left": return 40
        default: return 30
    }
}
seen = words.map(word => word.length)
${pressed('A', 'seen = [pick(words[turn]), pick(words[(turn + 1) % 4])]\nturn += 2\nswitch (words[turn % 4]) { case "none": turn += 1\nbreak\ncase "up": turn = 0 }')}`],
    ['named-directions', `${markers(8)}namespace compass { export enum Way { left, right, x = 7, y } }
let way = compass.Way.left
let steps: {way: compass.Way, size: number}[] = []
function turn (): number {
    switch (way) {
        case compass.Way.left: way = compass.Way.right
            break
        case compass.Way.right: way = compass.Way.x
            break
        default: way = compass.Way.left
    }
    steps.push({way: way, size: steps.length})
    return way
}
${pressed('A', 'seen = [turn(), steps[0].way, steps.length]')}${pressed('B', 'seen = [turn(), turn(), steps[steps.length - 1].size]')}`],
    ['fractional-shapes', `let art = image.create(60, 60)
let probe = sprites.create(art, SpriteKind.Player)
let size = 7.6
function shapes (offset: number) {
    art.fill(0)
    art.drawRect(4.5 + offset, 5.7, size, size + 0.6, 2)
    art.drawRect(30.2, 6.9 - offset, 9 / 2, 11 / 3, 4)
    art.drawRect(-1.5, 30.4, 6.5, 5.5, 5)
    art.drawRect(44 + offset, 40, 0.5, 3, 6)
    art.fillRect(20.8, 30.6 + offset, size, 8.9, 7)
    art.fillRect(-3.7, 48.2, 10.9, 4.1, 8)
}
shapes(0)
${pressed('A', 'size -= 1.35\nshapes(0.4)')}${pressed('B', 'size += 4.2\nshapes(-0.8)')}`],
    ['tangent', `${markers(8)}let angle = 0.4
let mover = sprites.create(img\`3 3\`, SpriteKind.Player)
function aim () { mover.y = 60 + Math.tan(angle) * 20 }
aim()
${pressed('A', 'angle += 0.37\naim()')}${pressed('B', 'angle = -angle\naim()')}`],
    ['list-sprite-local', `${markers(8)}let actors = [sprites.create(img\`3 3\`, SpriteKind.Player), sprites.create(img\`4 4\`, SpriteKind.Player)]
${pressed('A', 'let last: Sprite = actors[actors.length - 1]\nlast.x += 12\nlast = actors[0]\nlast.y -= 9')}`],
    ['paint-state', `let calls = 0
let ringing = false
let started = 0
let level = 2
function ring () { ringing = true
    started = game.runtime() }
game.onPaint(function () {
    let wide = calls % 40
    if (level > 5 && !ringing) { ring()
        level = 3 }
    calls += 1
    screen.fillRect(4, 100, wide, 6, ringing ? 2 : 7)
    if (ringing) { screen.fillRect(10, 20, started % 90, 5, level) }
})
${pressed('A', 'level += 3')}${pressed('B', 'ringing = false')}`],
    ['paint-assignment', `let shade = 3
game.onPaint(function () { shade = shade % 14 + 1
    screen.fillRect(10, 10, 30, 30, shade) })`],
    ['sdk-numbers', `${markers(8)}namespace SpriteKind { export const Gem = SpriteKind.create() }
let button = ControllerButton.Left
let order: number[] = [ControllerButton.Up, ControllerButton.Right, ControllerButton.Down, ControllerButton.A, ControllerButton.B]
if (SpriteKind.Gem == undefined) { button = 30 }
seen = [button, order[0], order[1], order[2], order[3], order[4]]
${pressed('A', 'if (SpriteKind.Gem != undefined) button += 9\nseen = [button]')}`]
,
    ['list-fields', `${markers(10)}class Bag {
    sizes: number[]
    names: string[] = ["a", "bc"]
    actors: Sprite[] = []
    art: Image[]
    constructor (sizes: number[], art: Image[]) { this.sizes = sizes
        this.art = art }
    add (size: number, name: string) { this.sizes.push(size)
        this.names.push(name) }
    total (): number { let sum = 0
        for (let size of this.sizes) sum += size
        for (let name of this.names) sum += name.length
        return sum }
}
let shared = [4, 5]
let bag = new Bag(shared, [img\`3 3\`, img\`6 6\`])
let other = new Bag([1], [img\`2 2\`])
let bags: Bag[] = [bag, other]
seen = [bag.total(), other.total()]
${pressed('A', 'bag.add(7, "def")\nbag.actors.push(sprites.create(bag.art[1], SpriteKind.Player))\nseen = [bag.total(), other.total(), shared.length, bag.actors.length, bags[0].sizes[2], bags[1].art[0].width]')}
${pressed('B', 'other.sizes = shared\nother.names = ["long name"]\nother.add(2, "")\nif (bag.actors.length) bag.actors[0].x += 11\nseen = [bag.total(), other.total(), bags[1].names[0].length]')}`],
    ['unset-references', `${markers(10)}class Rider {
    art: Sprite
    face: Image
    ahead: Rider
    path: number[]
    names: string[]
    age = 1
    constructor () {}
    ride (art: Sprite) { this.art = art
        this.path = [this.age, 9] }
    score (): number { return (this.art ? 3 : 5) + (this.face == null ? 10 : 20) + (this.ahead ? this.ahead.age : 7) + (this.path ? this.path.length : 13) + (!this.names ? 1 : 2) }
}
let first = new Rider()
let second = new Rider()
function report () { seen = [first.score(), second.score()] }
report()
${pressed('A', 'first.ride(sprites.create(img\`4 4\`, SpriteKind.Player))\nsecond.ahead = first\nfirst.age += 4\nreport()')}
${pressed('B', 'first.art = null\nsecond.face = img\`3 3\`\nsecond.names = ["q"]\nsecond.ahead = null\nreport()')}`],
    ['unset-local', `${markers(8)}class Vec { constructor (public x: number, public y: number) {}
    add (other: Vec): Vec { return new Vec(this.x + other.x, this.y + other.y) } }
class Ball { constructor (public at: Vec) {}
    place (): Vec { return this.at }
    move (by: Vec) { this.at = this.at.add(by) } }
let balls: Ball[] = [new Ball(new Vec(3, 6)), new Ball(new Vec(10, 2))]
function turn (at: Vec, back: boolean): Vec { let result: Vec
    if (back) { result = new Vec(-at.y, at.x) } else if (at.x > 5) { result = new Vec(at.y, at.x) }
    if (result == null) { return at }
    return result }
function report () { seen = []
    for (let index = 0; index < balls.length; index++) { let ball = balls[index]
        let next = turn(ball.place(), false)
        ball.move(turn(ball.place(), index == 1))
        seen.push(next.x)
        seen.push(ball.place().y)
        seen.push(balls[index].at.x) } }
report()
${pressed('A', 'report()')}`],
    ['calculated-list', `${markers(8)}let trail = [[10, 7], [10, 8]]
let step = 1
function move () { let head = trail[0]
    let next = [head[0] + step, head[1] - step]
    trail.unshift(next)
    seen = [next[0], next[1], trail.length, trail[1][0]] }
move()
${pressed('A', 'step++\nmove()')}`]
];

const only = process.env.BW_ARCADE_RECORD_CASE;
const proofs = [], failures = [];
for (const [name, source, events = taps] of cases) {
    if (only && !only.split(',').includes(name)) continue;
    try {
        const {trace: _trace, ...proof} = await replay(name, source, 24, events, null);
        proofs.push(proof);
    } catch (error) {
        failures.push(name);
        console.error(`${name}: ${error.message.slice(0, 900)}`);
    }
}
assert.deepEqual(failures, []);
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} record replays matched pinned PXT.`);
