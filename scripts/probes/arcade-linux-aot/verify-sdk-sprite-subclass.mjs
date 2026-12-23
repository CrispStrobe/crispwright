// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
namespace Inventory {
    export class Toolbar extends Sprite {
        private step: number = 4;
        constructor(art: Image, x: number, step: number) {
            super(art);
            this.step = step;
            this.setPosition(x, 25);
            this.vx = 100;
            this.setKind(SpriteKind.Food);
        }
        advance(): void {
            this.x += this.step;
            this.setImage(img\`55\`);
        }
    }
}
scene.setBackgroundColor(1);
let made = 0;
let destroyed = 0;
sprites.onCreated(SpriteKind.Food, (food: Sprite) => { made += 1; });
sprites.onDestroyed(SpriteKind.Food, (food: Sprite) => { destroyed += 1; });
const bar = new Inventory.Toolbar(img\`88\`, 30, 4);
const second = new Inventory.Toolbar(img\`66\`, 45, 9);
const other = sprites.create(img\`77\`, SpriteKind.Player);
other.setPosition(30, 25);
sprites.onOverlap(SpriteKind.Food, SpriteKind.Player, (food: Sprite, player: Sprite) => { scene.setBackgroundColor(2); });
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    if (made == 0 && bar.x == 30 && second.x == 45 && sprites.allOfKind(SpriteKind.Food).length == 2) {
        bar.advance();
        if (Math.abs(bar.x - 34) == 0 && second.x == 45) scene.setBackgroundColor(3);
    }
});
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    bar.destroy();
    if (destroyed == 1 && sprites.allOfKind(SpriteKind.Food).length == 1) scene.setBackgroundColor(4);
});
`;
assert.throws(() => lowerArcadeProbe(source.replaceAll('advance()', '__draw()'), 'override.ts'),
    /Use distinct members without overriding Arcade SDK Sprite behavior/);
assert.throws(() => lowerArcadeProbe(source.replace('super(art);', 'this.step = 3; super(art);'), 'super-order.ts'),
    /Start the Arcade SDK Sprite constructor with super\(image\)/);
const receipt = await replay('sdk-sprite-subclass', source, 18,
    {4: '+a', 5: '-a', 12: '+b', 13: '-b'});
assert.equal(new Set([0, 4, 12].map(index => receipt.frames[index].sha256)).size, 3,
    'The inherited position, kind membership and destruction must each take effect.');
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
