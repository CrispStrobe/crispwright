// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'enum SpriteKind { Train = 7, Passenger, Ticket = 24 }',
    'scene.setBackgroundColor(8)',
    'const train = sprites.create(img`7`, SpriteKind.Train)',
    'const passenger = sprites.create(img`3`, SpriteKind.Passenger)',
    'const food = sprites.create(img`5`, SpriteKind.Food)',
    'train.setPosition(15, 20)',
    'passenger.setPosition(22, 30)',
    'food.setPosition(31, 40)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    const trains = sprites.allOfKind(SpriteKind.Train)',
    '    const passengers = sprites.allOfKind(SpriteKind.Passenger)',
    '    const foods = sprites.allOfKind(SpriteKind.Food)',
    '    if (trains.length === 1 && trains[0] === train && passengers.length === 1 &&',
    '        passengers[0] === passenger && foods.length === 1 && foods[0] === food &&',
    '        SpriteKind.Train === 7 && SpriteKind.Passenger === 8 && SpriteKind.Ticket === 24) {',
    '        train.setPosition(36, 20)',
    '        scene.setBackgroundColor(2)',
    '    }',
    '})'
].join('\n');

const receipt = await replay('legacy-kind-enum', source, 13, {3: '+a', 5: '-a'});
const frame = index => readFile(join(output, 'legacy-kind-enum', 'frame-' + index + '.rgb'));
const [before, after] = await Promise.all([frame(0), frame(3)]);
assert.notDeepEqual(before.subarray(0, 3), after.subarray(0, 3), 'Legacy and built-in kinds must be usable together');
assert.throws(() => lowerArcadeProbe('enum SpriteKind { Train }\nenum SpriteKind { Passenger }', 'duplicate-kind.ts'),
    /Declare a unique numeric Arcade enum/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
