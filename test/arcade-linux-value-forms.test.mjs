// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {lowerArcadeProbe} from '../scripts/probes/arcade-linux-aot/lower.mjs';

const hero = 'let hero = sprites.create(img`3 3`, SpriteKind.Player)\n';
const lower = source => lowerArcadeProbe(hero + source, 'forms.ts');

test('Arcade logs a sprite as its position and velocity', () => {
    assert.match(lower('console.log(hero)\n'), /game_dialog_append_sprite\(&dialog_console_log_buffer, [^]*game_console_log\(/);
});
