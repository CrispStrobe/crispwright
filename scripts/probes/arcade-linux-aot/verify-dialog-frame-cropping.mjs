// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const fixture = frame => `
scene.setBackgroundColor(8)
game.setDialogTextColor(15)
game.setDialogFrame(img\`
${frame}
\`)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    game.showLongText("A custom frame.", DialogLayout.Center)
})
`.trim();
const remainder = Array.from({length: 16}, (_, y) =>
    Array.from({length: 16}, (_, x) => x === 15 || y === 15 ? '9' :
        (Math.floor(x / 5) === 1 && Math.floor(y / 5) === 1 ? '1' : '5')).join(' ')).join('\n');
const rectangular = [
    '2211559',
    '2211559',
    '6611779',
    '6611779',
    '4433889'
].join('\n');
const inputs = {3: '+a', 5: '-a'};
const cropped = await replay('dialog-frame-with-remainder', fixture(remainder), 12, inputs);
const clipped = await replay('short-rectangular-dialog-frame', fixture(rectangular), 12, inputs);
await writeFile(join(output, 'receipt.json'), JSON.stringify({cropped, clipped}, null, 2) + '\n');
