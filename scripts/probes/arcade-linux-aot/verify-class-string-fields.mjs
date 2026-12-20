// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-class-string-fields.mjs');
const labels = await replay('class-text-field-alias-and-accessor', `
namespace Signs {
    export class Label {
        _caption: string = ""
        suffix: string = "!"
        visits: number = 0
        constructor(ink: number = 0) {
            if (ink > 0) this._caption = "Hi"
        }
        get caption(): string { return this._caption }
        set caption(value: string) {
            this._caption = value + this.suffix
            this.visits += 1
        }
        append(text: string): string {
            this._caption += text
            return this._caption
        }
    }
}
const first = new Signs.Label(5)
const second = new Signs.Label()
const alias = first
for (let i = 0; i < 10; i++) {
    const unused = new Signs.Label(8)
}
scene.setBackgroundColor(8)
const actor = sprites.create(img\`55\`)
actor.setPosition(80, 60)
actor.say(first.caption)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    const saved = first.caption
    alias.caption = "Bye"
    second.suffix = "."
    second.caption = second.caption + "Second"
    actor.say(saved + " " + first.caption)
    actor.y = 60 + first.visits * 2
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const updated = alias.append("?")
    actor.say(updated + " " + second.caption)
})
`, 20, {4: '+a', 6: '-a', 12: '+b', 14: '-b'}, [0, 3, 5, 6, 8, 11, 13, 14, 17, 19]);

const lists = await replay('class-text-list-values', `
scene.setBackgroundColor(8)
const actor = sprites.create(img\`55\`)
actor.setPosition(80, 60)
const words: string[] = ["gone", "two"]
const alias = words
alias[1] = "changed"
words.push("last")
actor.say(alias.shift())
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    let line: string = ""
    for (const word of words) {
        line = line + " " + word
    }
    actor.say(line)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    words.shift()
    actor.say(words._pickRandom())
})
`, 20, {4: '+a', 6: '-a', 12: '+b', 14: '-b'}, [0, 3, 5, 6, 8, 11, 13, 14, 17, 19]);

assert.throws(() => lowerArcadeProbe(`
class Label {
    field: string = ""
    get caption(): string { return this.field }
    set caption(next: number) {}
}
`), /match its getter type/);
assert.throws(() => lowerArcadeProbe(`
class Label {
    field: string = ""
    get caption(): string { return this.field }
    set caption(next: string) { this.field = next }
}
const label = new Label()
label.caption += "!"
`), /standalone = assignment/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({labels, lists, guards: 2}, null, 2) + '\n');
