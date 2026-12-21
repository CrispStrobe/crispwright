// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-color-fade-wait.mjs', {observeDialogPolls: true});
const manifest = name => JSON.stringify({
    name, files: ['main.ts'], dependencies: {
        device: '*', 'Color Fading': 'github:jwunderl/pxt-color#v0.2.3'
    }
});

const startup = [
    'color.pauseUntilFadeDone()',
    'scene.setBackgroundColor(2)',
    'color.setColor(2, 0x11aadd, 77)',
    'color.pauseUntilFadeDone()',
    'scene.setBackgroundColor(3)',
    'color.pauseUntilFadeDone()',
    'scene.setBackgroundColor(4)'
].join('\n');

const replacement = [
    'scene.setBackgroundColor(2)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    let next = 7',
    '    color.setColor(2, 0x11aadd, 77)',
    '    color.pauseUntilFadeDone()',
    '    scene.setBackgroundColor(next)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    color.setColor(2, 0x5522aa, 230)',
    '    color.pauseUntilFadeDone()',
    '    scene.setBackgroundColor(9)',
    '})'
].join('\n');

const results = {
    startup: await replay('fade-wait-startup', startup, 12, {}, null,
        {'main.ts': startup, 'pxt.json': manifest('fade-wait-startup')}),
    replacement: await replay('fade-wait-replacement', replacement, 24,
        {2: '+a', 3: '-a', 5: '+b', 6: '-b'}, null,
        {'main.ts': replacement, 'pxt.json': manifest('fade-wait-replacement')})
};
async function background (name, frame) {
    // The replay samples the poll-only frame immediately after each draw.
    const pixels = await readFile(join(output, name, 'frame-' + (2 * frame + 1) + '.rgb'));
    return pixels.subarray(0, 3).toString('hex');
}
assert.equal(await background('fade-wait-startup', 0), 'ff2121', 'No active fade waits inline');
assert.equal(await background('fade-wait-startup', 5), 'ff8135', 'Completed fade waits inline');
assert.equal(await background('fade-wait-replacement', 7), '78dc52', 'The original waiter resumes first');
assert.equal(await background('fade-wait-replacement', 16), '78dc52', 'The replacement waiter stays suspended');
assert.equal(await background('fade-wait-replacement', 17), '87f2ff', 'The replacement waiter resumes at its own deadline');
await writeFile(join(output, 'receipt.json'), JSON.stringify(results, null, 2) + '\n');
