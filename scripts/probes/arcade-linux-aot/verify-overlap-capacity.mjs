// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const registrations = Array.from({length: 32}, (_, index) =>
    'sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, (player, enemy) => { ' +
    (index >= 16 ? 'highHits' : 'lowHits') + ' += 1 })');
const source = [
    'let highHits = 1',
    'let lowHits = 1',
    'const player = sprites.create(img`8`, SpriteKind.Player)',
    'const enemy = sprites.create(img`7`, SpriteKind.Enemy)',
    'player.setPosition(30, 40)',
    'enemy.setPosition(80, 40)',
    ...registrations,
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { player.setPosition(80, 40) })',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => { player.setPosition(30, 40) })',
    'game.onPaint(() => {',
    '    screen.fillRect(0, 0, highHits % 131, 12, 8)',
    '    screen.fillRect(0, 20, lowHits % 131, 12, 6)',
    '})'
].join('\n');
const result = await replay('32-overlap-registrations', source, 15, {2: '+a', 3: '-a', 8: '+b', 9: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
