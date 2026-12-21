// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
namespace Inventory {
    export enum Attribute { Name = 2, Description = 5, Tooltip = 9 }
    export class Item {
        marker: Sprite;
        constructor(marker: Sprite) {
            this.marker = marker;
        }
        edit(attribute: Attribute) {
            if (attribute == Attribute.Name) {
                this.marker.x += 8;
            } else if (attribute === Attribute.Description) {
                this.marker.y += 12;
            } else if (attribute === Attribute.Tooltip) {
                this.marker.setImage(img\`55\`);
            }
        }
    }
}
const spriteMarker = sprites.create(img\`11\`, SpriteKind.Player);
spriteMarker.setPosition(20, 40);
const item = new Inventory.Item(spriteMarker);
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    item.edit(Inventory.Attribute.Name);
});
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    item.edit(Inventory.Attribute.Description);
});
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    item.edit(Inventory.Attribute.Tooltip);
});
`;
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+down', 15: '-down'};
const result = await replay('class-enum-parameters', source, 19, edges);
assert.equal(new Set([0, 3, 8, 13].map(frame => result.frames[frame].sha256)).size, 4);
assert.throws(() => lowerArcadeProbe(source.replace(
    'attribute: Attribute',
    'attribute: UnknownAttribute'
)), /supported scalar or reference arguments/);
await writeFile(join(output, 'receipt.json'), JSON.stringify({...result, edges}, null, 2) + '\n');
