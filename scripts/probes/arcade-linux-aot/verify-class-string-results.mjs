// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
namespace Labels {
    export class Item {
        private title: string = "";
        private detail: string = "";
        constructor(title: string, detail: string) {
            this.title = title;
            this.detail = detail;
        }
        get name() {
            return this.title;
        }
        getText(field: number) {
            if (field == 0) return this.name;
            if (field == 1) return this.detail;
            return "";
        }
        explicitText(): string {
            return this.name;
        }
    }
}
const first = new Labels.Item("first", "north");
const second = new Labels.Item("second", "south");
const marker = sprites.create(img\`55\`);
marker.setPosition(20, 40);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (first.getText(0) == "first" && second.getText(0) == "second") marker.x += 8;
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (first.getText(1) == "north" && second.getText(1) == "south" &&
            second.getText(2) == "" && first.explicitText() == "first") marker.y += 8;
});
`;

assert.throws(() => lowerArcadeProbe(source.replace('return "";', 'return 0;')),
    /Return compatible numbers, booleans, strings/);
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('class-string-results', source, 13, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
