// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay, host} = await createGameplayReplay(import.meta.url);
const comparison = await replay('missing-text-comparison', `
function compare(nil: string, missing: string) {
    if ("".compare(nil) === 1 && "-2".compare(nil) === -1 &&
        "x".compare(nil) === 1 && "-2".compare(missing) === 1 &&
        nil !== missing && nil == missing &&
        !("x" < nil) && !("x" >= nil) && !(nil > "x") &&
        !("-2" < missing) && !(missing <= missing) &&
        nil <= nil && nil >= nil && "-2" < nil && nil < "2" &&
        nil >= "" && nil >= "   " && " -3.2e-2 " < nil &&
        " " <= nil && "0x0F" > nil && "0B01" > nil && "0o07" > nil &&
        !("0b2" >= nil) && !("+0xF" >= nil) && !("1z" >= nil) &&
        "-Infinity" < nil && "Infinity" > nil && "1e-999" <= nil &&
        "-1e-999" >= nil && "x" <= "xx" && nil < "+2" ) {
        scene.setBackgroundColor(7)
    }
}
scene.setBackgroundColor(8)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => { compare(null, undefined) })
`, 10, {3: '+a', 5: '-a'}, [0, 3, 5, 9]);
assert.equal(new Set(comparison.frames.map(frame => frame.sha256)).size, 2);

const display = await replay('missing-text-display', `
function splash(title: string, subtitle: string) { game.splash(title, subtitle) }
scene.setBackgroundColor(8)
controller.left.onEvent(ControllerButtonEvent.Pressed, () => { splash(null, "details") })
controller.right.onEvent(ControllerButtonEvent.Pressed, () => { splash(undefined, null) })
controller.up.onEvent(ControllerButtonEvent.Pressed, () => { game.splash(null, undefined) })
`, 76, {4: '+left', 5: '-left', 22: '+a', 23: '-a', 28: '+right', 29: '-right',
    45: '+a', 46: '-a', 51: '+up', 52: '-up', 68: '+a', 69: '-a'},
[0, 7, 17, 26, 31, 40, 49, 56, 65, 75]);
assert.ok(display.frames.some(frame => frame.bounds?.height === 42));
assert.ok(display.frames.some(frame => frame.bounds?.height === 35));

const errors = [];
for (const missing of ['null', 'undefined']) {
    const name = `${missing}-compare-receiver`;
    const source = `function order(text: string): number { return text.compare("x") }
info.setScore(order(${missing}))`;
    const build = await buildArcadeProbe(source, join(output, name), name + '.ts', null, host);
    const run = spawnSync(build.elfPath, ['--probe', build.work], {
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}, encoding: 'utf8', timeout: 5000
    });
    assert.ifError(run.error);
    assert.equal(run.status, 1);
    assert.match(run.stderr, new RegExp(`Expected an Arcade string receiver[.] Received ${missing}[.]`));
    let pxt;
    await recordOriginal(source, [{name, edgesAt: () => []}],
        {seconds: 0.1, fps: 100}, (_name, sample) => { pxt = sample; });
    assert.equal(pxt.status, 'error');
    assert.match(pxt.error, new RegExp(`Expected type string but received type ${missing}`));
    errors.push({name, native: run.stderr.trim(), pxt: pxt.error});
}

await writeFile(join(output, 'receipt.json'), JSON.stringify({comparison, display, errors}, null, 2) + '\n');
