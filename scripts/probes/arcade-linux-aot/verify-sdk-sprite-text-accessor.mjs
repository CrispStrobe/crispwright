// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
class Toolbar extends Sprite {
    private label: string = "idle";
    constructor(art: Image, x: number) {
        super(art);
        this.setPosition(x, 25);
    }
    public get text() {
        return this.label;
    }
    public set text(next: string) {
        this.label = next;
        this.update();
    }
    public update() {
        if (this.text === "active") {
            this.setImage(img\`44\`);
        }
    }
}
const first = new Toolbar(img\`88\`, 30);
const second = new Toolbar(img\`66\`, 45);
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    first.text = "active";
});
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (first.text === "active" && second.text === "idle") {
        second.x += 20;
    }
});
`;
assert.throws(() => lowerArcadeProbe(source.replaceAll(/\btext\b/g, 'sayRenderer')),
    /Use distinct members without overriding Arcade SDK Sprite behavior/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('sdk-sprite-text-accessor', source, 15, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
