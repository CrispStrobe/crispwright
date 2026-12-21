// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
import {join, relative} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {readArcadeProbeProject} from './project.mjs';

const archive = process.env.BW_ARCADE_DINO_ARCHIVE_PROJECT;
assert.ok(archive, 'Set BW_ARCADE_DINO_ARCHIVE_PROJECT to the original bschoun/dino files.json.');
const bytes = await readFile(archive);
const archiveSha256 = createHash('sha256').update(bytes).digest('hex');
assert.equal(archiveSha256, '4514638d0a8ff414e2ecc68bad8e226da7195f02a4d9252bf18ad0821541054a',
    'Use the unchanged Dino archive');
const original = JSON.parse(bytes);
const files = await readArcadeProbeProject('pxt.json', path => original[relative('.', path)]);

// At 250 ms the startup condition worker spawns two projectiles after the
// preceding render. Sample the live sprites after that poll, as MakeCode does.
const {output, replay} = await createGameplayReplay('verify-dino-startup.mjs', {
    observeDialogPolls: true,
    compareSprites (frame, sample, name, index) {
        if (index === 12) {
            assert.equal(sample.t, 250);
            assert.equal(frame.dialog, undefined);
            assert.deepEqual(frame.sprites.slice(-2).map(({x, y}) => [x, y]), [[173, 70], [169, 52]]);
        }
        if (name !== 'dino-spawns-and-overlap') return;
        const expected = laterMilestones.get(index);
        if (!expected) return;
        const [time, spriteCount, score] = expected;
        assert.equal(sample.t, time);
        assert.equal(frame.sprites.length, spriteCount);
        assert.equal(sample.score, score);
    }
});
const dismiss = {10: '+a', 13: '-a'};
const laterPress = {...dismiss, 42: '+a'};
const startup = await replay('dino-startup', files['main.ts'], 62, dismiss, null, files, original);
const thrust = await replay('dino-thrust-after-startup', files['main.ts'], 64, laterPress, null, files, original);
// Keep thrust active across a particle lifetime, release it, then steer into
// a later projectile. Check its removal and the score while retaining RGB and
// sprite-position equality on every frame.
const laterEvents = {...laterPress, 71: '-a', 97: '+a', 113: '-a', 150: '+a', 234: '-a', 290: '+a'};
const laterMilestones = new Map([
    [126, [2530, 8, 0]],
    [127, [2550, 9, 0]],
    [297, [5950, 11, 0]],
    [298, [5970, 10, 1]],
    [317, [6350, 11, 1]]
]);
const later = await replay('dino-spawns-and-overlap', files['main.ts'], 325, laterEvents, null, files, original);
const receipt = {
    archiveSha256, startup: {...startup, events: dismiss}, thrust: {...thrust, events: laterPress},
    later: {...later, events: laterEvents, milestones: [...laterMilestones.values()]}
};
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
