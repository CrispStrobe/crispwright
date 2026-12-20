// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = `
scene.setBackgroundColor(8)
const art = image.create(15, 11)
art.drawLine(1, 1, 13, 7, 7)
art.drawLine(12, 1, 9, 9, 4)
art.drawLine(-6, 8, 11, -2, 5)
const sprite = sprites.create(art)
sprite.setPosition(30, 30)
const radians = darts.degreeToRadian(60)
if (radians > 1 && radians < 1.1) scene.setBackgroundColor(1)
console.log("Héllo")
console.log(null)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    art.drawLine(16, 15, 4, -4, 9)
    art.drawLine(8, 15, 8, -9, 6)
    art.drawLine(-5, 9, 20, 9, 10)
    sprite.setPosition(30 + darts.xComponent(60, 16), 30 + darts.yComponent(30, 16))
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    art.drawLine(12.8, 9.5, 0.75, 4.5, 3)
    console.log("position=" + sprite.x + ", ok=" + true)
    art.drawLine(13, -2, 25, -2, 5)
    art.drawLine(6, 7, 6, 7, 7)
})
`.trim();
const name = 'darts-components-and-image-lines';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', darts: '*'}
})};
const result = await replay(name, source, 12, {2: '+a', 3: '-a', 7: '+b', 8: '-b'}, null, files);
const logProbe = join(output, 'console');
await mkdir(logProbe);
const {status, stdout, stderr} = spawnSync(join(output, name, 'arcade-probe'),
    ['--probe', logProbe, '+a@20', '-a@20', '+b@20', '-b@20'], {
        encoding: 'utf8',
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}
    });
assert.equal(status, 0, stderr);
assert.equal(stdout.trim().split('\n').map(line => JSON.parse(line)).length, 5);
assert.equal(stderr, 'Héllo\nnull\nposition=38, ok=true\n');
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, console: stderr}, null, 2) + '\n');
