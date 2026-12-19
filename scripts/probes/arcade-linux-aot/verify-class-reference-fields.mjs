// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {lowerArcadeProbe} from './lower.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-class-reference-fields.mjs');
const source = `
namespace Markers {
    export class Marker {
        actor: Sprite = null
        source: Image = null
        moving: boolean = false
        constructor(x: number, ink: number, moving: boolean = true) {
            this.moving = moving
            this.source = image.create(5, 5)
            this.source.fill(ink)
            this.actor = sprites.create(this.source);
            this.actor.setPosition(x, 30)
        }
        get sprite(): Sprite { return this.actor }
        move(): void {
            if (this.actor != null && this.moving) this.actor.x += 8
        }
        replace(ink: number): void {
            if (this.actor != null) this.actor.destroy()
            this.source = image.create(7, 5)
            this.source.fill(ink)
            this.actor = sprites.create(this.source);
            this.actor.setPosition(90, 38)
        }
        hide(): void {
            if (this.actor != null) this.actor.destroy()
            this.actor = null
        }
    }
}
const first = new Markers.Marker(30, 7)
const alias = first
const second = new Markers.Marker(64, 10, false)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    alias.move()
    second.move()
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const saved = first.sprite
    const savedImage = first.source
    alias.replace(14)
    pause(42)
    if (saved != first.sprite && saved.x == 38) {
        savedImage.fill(3)
        first.actor.image.drawTransparentImage(savedImage, 0, 0)
    }
    second.hide()
    second.move()
})
`;
const references = await replay('class-sprite-and-image-field-lifetime', source, 15,
    {2: '+a', 3: '-a', 6: '+b', 7: '-b', 10: '+a', 11: '-a'}, [0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14]);
assert.throws(() => lowerArcadeProbe('class Marker { ref: Sprite = sprites.create(img`7`) }'), /reference field with null/);
assert.throws(() => lowerArcadeProbe(`
class Marker {
    ref: Sprite = null
    get sprite(): Sprite { return this.ref }
}
const marker = new Marker();
(marker.sprite) = null
`), /getter without assigning/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({references, guards: 2}, null, 2) + '\n');
