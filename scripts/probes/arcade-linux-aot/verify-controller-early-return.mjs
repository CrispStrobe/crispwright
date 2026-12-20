// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
let ready = true
const player = sprites.create(img\`44\`, SpriteKind.Player)
player.setPosition(30, 60)
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (!ready) return
    ready = false
    player.x += 8
})
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    ready = true
})
`;
assert.throws(() => lowerArcadeProbe(source.replace('return\n', 'return 1\n')),
    /Return a value only from an Arcade result procedure/);
const {output, replay} = await createGameplayReplay(import.meta.url, {
    compareSprites (frame, _sample, _name, index) {
        if (index === 5 || index === 10) assert.equal(frame.sprites[0].x, 38);
        if (index === 19) assert.equal(frame.sprites[0].x, 46);
    }
});
const receipt = await replay('controller-early-return', source, 20,
    {3: '+b', 5: '-b', 8: '+b', 10: '-b', 13: '+a', 14: '-a', 16: '+b', 18: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
