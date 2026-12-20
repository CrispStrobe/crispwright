// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay('verify-boolean-generation-buffers.mjs');
const source = `
scene.setBackgroundColor(8)
let marker = sprites.create(img\`99\`, SpriteKind.Player)
marker.setPosition(20, 45)
namespace Generations {
    export let buffers: boolean[][][]
    let current = 0

    export function reset(wake: boolean) {
        buffers = [[], []]
        current = 0
        for (let col = 0; col < 2; col++) {
            buffers[0][col] = []
            buffers[1][col] = []
        }
        buffers[0][0][2] = wake
        buffers[0][0][4] = false
        buffers[1][1][2] = true
    }

    export function step() {
        const previous = buffers[current % 2]
        const next = buffers[(current + 1) % 2]
        next[1][2] = previous[0][2]
        next[0][2] = !previous[0][2]
        next[0][4] = previous[0][4]
        next[0][3] = previous[0][3]
        current++
    }

    export function show() {
        const active = buffers[current % 2]
        const col = active[0]
        const other = active[1]
        if (col[3] === undefined && col[4] === false && col[3] !== false) {
            marker.x = 40
        } else {
            marker.x = 100
        }
        if (!!col[2]) marker.x += 8
        if (other[2]) marker.x += 16
    }
}
Generations.reset(true)
Generations.show()
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    Generations.step()
    Generations.show()
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    const saved = Generations.buffers[0]
    Generations.reset(false)
    Generations.show()
    pause(55)
    saved[1][2] = true
    if (saved[1][2] && Generations.buffers[0][1][2] === undefined) marker.y += 15
})
`;
// The 230 ms observation is inside the pause boundary between the two sampler phases.
const samples = Array.from({length: 15}, (_, frame) => frame).filter(frame => frame !== 11);
const generations = await replay('boolean-generation-swaps-and-reset', source, 15, {
    2: '+a', 3: '-a', 5: '+a', 6: '-a', 9: '+b', 10: '-b'
}, samples);
const guards = [
    {name: 'generation-missing-receiver', code: 'let cells: boolean[][] = []; cells[1][0] = true',
        error: /generation-missing-receiver\.ts:1: Arcade list index 0 is out of bounds/},
    {name: 'generation-out-of-capacity', code: 'let cells: boolean[] = []; cells[4096] = true',
        error: /generation-out-of-capacity\.ts:1: Arcade list exceeds 4096 entries/}
];
for (const {name, code, error} of guards) {
    const build = await buildArcadeProbe(code, join(output, name), name + '.ts', null, host);
    const {status, stderr} = spawnSync(build.elfPath, ['--probe', build.work, 'wait=20'], {
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000
    });
    assert.equal(status, 1, stderr);
    assert.match(stderr, error);
}
await writeFile(join(output, 'receipt.json'),
    JSON.stringify({generations, guards: guards.map(({name}) => name)}, null, 2) + '\n');
