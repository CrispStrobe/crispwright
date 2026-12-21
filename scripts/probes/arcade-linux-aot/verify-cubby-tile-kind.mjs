// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
import {join, relative} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {readArcadeProbeProject} from './project.mjs';

const archive = process.env.BW_ARCADE_CUBBY_ARCHIVE_PROJECT;
assert.ok(archive, 'Set BW_ARCADE_CUBBY_ARCHIVE_PROJECT to the original kevmcdonk/cubby-platformer files.json.');
const bytes = await readFile(archive);
const archiveSha256 = createHash('sha256').update(bytes).digest('hex');
assert.equal(archiveSha256, 'e6f39eab8bb8f251e53674102539c7c8c85a3de6890f37ddb9199ae6516a0b57',
    'Use the unchanged Cubby platformer archive');
const original = JSON.parse(bytes);
const files = await readArcadeProbeProject('pxt.json', path => original[relative('.', path)]);

// The project uses assets.tile for an image-only name when spawning coins.
// Verify after all three instructions close, when setTileAt has run.
const {output, replay} = await createGameplayReplay('verify-cubby-tile-kind.mjs', {
    observeDialogPolls: true,
    compareSprites (frame, sample, _name, index) {
        if (index === 39) {
            assert.equal(frame.dialog, undefined);
            assert.equal(sample.sprites.length, 9);
        }
    }
});
const events = {8: '+a', 10: '-a', 16: '+a', 18: '-a', 24: '+a', 26: '-a'};
const result = await replay('cubby-tile-kind', files['main.ts'], 40, events, null, files, original);
await writeFile(join(output, 'receipt.json'), JSON.stringify({archiveSha256, events, ...result}, null, 2) + '\n');
