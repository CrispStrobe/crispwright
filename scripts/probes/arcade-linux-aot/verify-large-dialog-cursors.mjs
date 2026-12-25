// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const fixture = (layout, width, height, message) => {
    const rows = Array.from({length: height}, (_, y) => Array.from({length: width}, (_, x) =>
        x > 2 && y > 1 && (x + 2 * y) % 7 === 0 ? '9' : '.').join(' ')).join('\n');
    return [
        'scene.setBackgroundColor(8)',
        'game.setDialogTextColor(15)',
        'game.setDialogCursor(img`', rows, '`)',
        'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
        '    game.showLongText(' + JSON.stringify(message) + ', DialogLayout.' + layout + ')',
        '})'
    ].join('\n');
};
for (const [width, height] of [[513, 16], [16, 513]]) {
    assert.throws(() => lowerArcadeProbe(fixture('Center', width, height, 'Too large'), 'oversized-dialog.ts'),
        /Expected a rectangular Arcade image up to 512 × 512 pixels/);
}
const input = {3: '+a', 5: '-a', 29: '+a', 31: '-a', 40: '+a', 42: '-a'};
const bottom = await replay('large-bottom-dialog-cursor', fixture('Bottom', 34, 32,
    'The cursor overlays the dialog and leaves the text readable over multiple pages of this example.'), 48, input);
const center = await replay('clipped-center-dialog-cursor', fixture('Center', 64, 64, 'Ready?'), 12,
    {3: '+a', 5: '-a'});
await writeFile(join(output, 'receipt.json'), JSON.stringify({bottom, center}, null, 2) + '\n');
