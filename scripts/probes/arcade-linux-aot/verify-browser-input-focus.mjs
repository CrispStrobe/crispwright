// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {buildArcadeProbe} from './build.mjs';

const [destination] = process.argv.slice(2);
assert.ok(destination && process.argv.length === 3, 'Usage: node verify-browser-input-focus.mjs output-directory');
const output = resolve(destination);
await mkdir(output);

const source = `
let marker = sprites.create(img\`77\`, SpriteKind.Player)
marker.setPosition(20, 20)
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, () => {
    marker.x += 7
})
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Released, () => {
    marker.x += 11
})
browserEvents.onEvent(browserEvents.Event.PointerCancel, () => {
    if (!browserEvents.MouseLeft.isPressed() && !browserEvents.ArrowLeft.isPressed() && !controller.left.isPressed()) {
        marker.x += 13
    } else {
        marker.x += 60
    }
})
browserEvents.ArrowLeft.onEvent(browserEvents.KeyEvent.Released, () => {
    if (!browserEvents.MouseLeft.isPressed()) marker.y += 3
})
controller.left.onEvent(ControllerButtonEvent.Released, () => {
    marker.y += 7
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'browser-input-focus', files: ['main.ts'], dependencies: {device: '*', 'browser-events': '*'}
})};
const build = await buildArcadeProbe(source, join(output, 'build'), 'browser-input-focus.ts', files);
const results = [];
for (const viewport of [[400, 240], [320, 320]]) {
    const dir = join(output, viewport.join('x'));
    await mkdir(dir);
    const [width, height] = viewport;
    const point = (x, y) => [2 * x + (width - 320) / 2, 2 * y + (height - 240) / 2].join(',');
    const inputs = [
        'pointer-down=1,' + point(24, 32), 'browser-key-down=37',
        'pointer-move=' + point(-8, 32), 'focus-lost', 'focus-lost',
        'pointer-up=1,' + point(30, 32), 'browser-key-up=37',
        'pointer-down=1,' + point(36, 32), 'pointer-move=' + point(-8, 32),
        'pointer-up=1,' + point(-8, 32), 'pointer-down=1,' + point(36, 32),
        'pointer-up=1,' + point(36, 32)
    ];
    const env = {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy',
        BW_ARCADE_PROBE_VIEWPORT: viewport.join('x')};
    const states = execFileSync(build.elfPath, ['--probe', dir, ...inputs.map(input => input + '@20')],
        {env, encoding: 'utf8', timeout: 5000}).trim().split('\n').map(line => JSON.parse(line));
    const poses = states.map(({sprites}) => [sprites[0].x, sprites[0].y]);
    assert.deepEqual(poses, [
        [20, 20], [27, 20], [27, 20], [27, 20], [40, 30], [40, 30], [40, 30],
        [40, 30], [47, 30], [47, 30], [58, 30], [65, 30], [76, 30]
    ], `focus recovery and pointer capture at ${viewport.join(' × ')}`);
    results.push({viewport, inputs, poses});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify(results, null, 2) + '\n');
console.log('Focus loss, late releases and captured outside release verified at both SDL viewports.');
