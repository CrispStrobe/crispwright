// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const art = `
const backdrop = img\`${Array.from({length: 120}, () => '1'.repeat(160)).join('\n')}\`
backdrop.drawLine(0, 0, 160, 0, 6)
backdrop.drawLine(0, 0, 0, 120, 8)
`;
const source = `
scene.setBackgroundImage(backdrop)
let component = 254
function channel(): number {
    component++
    return component
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (color.rgb(channel(), channel(), -2) === 0xff00fe) {
        backdrop.drawLine(0, 30, 160, 30, 9)
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    backdrop.setPixel(4, 4, 7)
})
`;
const name = 'stock-color-backdrop';
const files = {'main.ts': source, 'backdrop.ts': art, 'pxt.json': JSON.stringify({
    name, files: ['main.ts', 'backdrop.ts'], dependencies: {device: '*', color: '*'}
})};
const result = await replay(name, source, 21, {3: '+a', 5: '-a', 11: '+b', 13: '-b'}, null, files);
assert.equal(new Set([0, 3, 11].map(index => result.frames[index].sha256)).size, 3);
assert.throws(() => lowerArcadeProbe('const art = img\`2\`\nart.setPixel(0, 0, 7)', 'unused-backdrop.ts'),
    /read-only Arcade image/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
