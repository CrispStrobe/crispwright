// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
class Painter {
    private offset: number = 1;
    constructor() {}
    private draw(target: Image, text: string, right: number, y: number, color: number, alternate: boolean = false) {
        const x = right - this.offset;
        if (alternate && text === "three") {
            color += 1;
        }
        target.setPixel(x, y, color);
    }
    public mark(target: Image, alternate: boolean) {
        if (alternate) {
            this.draw(target, "three", 50, 30, 2, true);
        } else {
            this.draw(target, "two", 20, 10, 4);
        }
    }
}
const painter = new Painter();
const canvas = image.create(160, 120);
scene.setBackgroundImage(canvas);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    painter.mark(canvas, false);
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    painter.mark(canvas, true);
});
`;
assert.throws(() => lowerArcadeProbe(source + '\npainter.draw(canvas, "outside", 25, 30, 6);'),
    /private method from its declaring class/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('private-class-methods', source, 15, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
