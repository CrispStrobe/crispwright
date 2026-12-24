// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
let base1 = 3
let base2 = 4
let height = 5
let area = (base1 + base2) / 2 * height
const marker = sprites.create(img\`777\`, SpriteKind.Player)
marker.x = area * 2
controller.right.onEvent(ControllerButtonEvent.Pressed, () => {
    base1 += 1
    area = (base1 + base2) / (-2) * height
    marker.x = 100 + area * 2
})
`;
for (const divisor of ['0', 'base']) {
    assert.throws(() => lowerArcadeProbe(
        'let base = 3\nlet area = (base + 4) / ' + divisor + ' * 5\nscene.setBackgroundColor(area)'),
    /Expected an Arcade number value/);
}
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites (frame, _sample, _name, index) {
        if (index === 0) assert.equal(frame.sprites[0].x, 35);
        if (index === 9) assert.equal(frame.sprites[0].x, 60);
    }
});
const receipt = await replay('literal-divisor-area', source, 13, {3: '+right', 5: '-right'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
