// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {observeDialogPolls: true});
const source = [
    'scene.setBackgroundColor(8)',
    'const hero = sprites.create(img`9`, SpriteKind.Player)',
    'hero.setPosition(20, 20)',
    'hero.ay = 350',
    'function instruction(text: string) {',
    '    game.showLongText(text, DialogLayout.Bottom)',
    '    info.changeScoreBy(1)',
    '}',
    'function intro() {',
    '    instruction("First instruction.")',
    '    instruction("Second instruction.")',
    '    instruction("Third instruction.")',
    '}',
    'intro()'
].join('\n');

assert.match(lowerArcadeProbe(source), /game_start_startup_script\(/);
const events = {8: '+a', 10: '-a', 16: '+a', 18: '-a', 24: '+a', 26: '-a'};
const result = await replay('startup-fiber-dialog-polls', source, 36, events);
const clouds = await replay('startup-fiber-dialog-clouds', 'effects.clouds.startScreenEffect()\n' + source, 42, events);
await writeFile(join(output, 'receipt.json'), JSON.stringify({result, clouds}, null, 2) + '\n');
