// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
namespace Items {
    export class Item {
        private picture: Image;
        constructor(initialPicture: Image) {
            this.picture = initialPicture;
        }
        getImage() {
            return this.picture;
        }
    }
}
const picture = image.create(2, 1);
picture.fill(2);
const first = new Items.Item(picture);
const second = new Items.Item(img\`44\`);
const avatar = sprites.create(img\`2\`);
avatar.setPosition(20, 40);
const other = sprites.create(img\`4\`);
other.setPosition(80, 40);
avatar.setImage(first.getImage());
other.setImage(second.getImage());
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    const alias = first.getImage();
    alias.setPixel(0, 0, 8);
    if (picture.getPixel(0, 0) == 8) avatar.x += 8;
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    picture.setPixel(1, 0, 9);
    const alias = first.getImage();
    const separate = second.getImage();
    if (alias.getPixel(1, 0) == 9 && separate.getPixel(0, 0) == 4) avatar.y += 8;
});
`;

assert.throws(() => lowerArcadeProbe(source.replace('return this.picture;', 'if (true) return this.picture; return 42;')),
    /Expected an Arcade Image value/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const result = await replay('class-image-results', source, 13, edges);
assert.equal(new Set([0, 3, 8].map(frame => result.frames[frame].sha256)).size, 3);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
