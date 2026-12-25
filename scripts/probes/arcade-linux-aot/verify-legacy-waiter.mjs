// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_COLOR_SPEC, ARCADE_COLOR_V013_SPEC, ARCADE_COLOR_V021_SPEC} from './project.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const scene = `
scene.setBackgroundColor(2)
let nextChannel = 254
function channel(): number {
    nextChannel += 1
    return nextChannel
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    color.setColor(2, color.rgb(channel(), channel(), -2))
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    const target = color.Black
    color.startFade(color.currentPalette(), target, 140)
    color.pauseUntilFadeDone()
    color.setPalette(color.originalPalette)
})
`;
const project = (name, source, spec) => ({
    'main.ts': source,
    'pxt.json': JSON.stringify({name, files: ['main.ts'], dependencies: {device: '*', 'Color Fading': spec}})
});
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b'};
const results = [];
for (const spec of [ARCADE_COLOR_V013_SPEC, ARCADE_COLOR_V021_SPEC, ARCADE_COLOR_SPEC]) {
    // gate-shapes-allow: builds a replay label from the version tag; nothing is matched against it.
    const name = 'color-' + spec.split('#').at(-1).replaceAll('.', '');
    const result = await replay(name, scene, 26, edges, null, project(name, scene, spec));
    assert.notEqual(result.frames[0].sha256, result.frames[3].sha256);
    assert.notEqual(result.frames[0].sha256, result.frames[14].sha256);
    assert.equal(result.frames[15].pxtMs, 310);
    assert.ok(result.frames.slice(15).every(frame => frame.sha256 === result.frames[0].sha256));
    results.push({spec, ...result});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify(results, null, 2) + '\n');
