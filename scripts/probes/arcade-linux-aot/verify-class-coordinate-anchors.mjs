// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'interface CoordinateAnchor { x: number; y: number; }',
    'class Tracker {',
    '    anchor: CoordinateAnchor = {x: 32, y: 12}',
    '    constructor() {}',
    '    attach(anchor: CoordinateAnchor) { this.anchor = anchor }',
    '    copyFrom(other: Tracker) { this.anchor = other.anchor }',
    '    apply(target: Sprite) { target.setPosition(this.anchor.x, this.anchor.y) }',
    '}',
    'let leader: Sprite = sprites.create(img`3`, SpriteKind.Player)',
    'let marker: Sprite = sprites.create(img`5`, SpriteKind.Player)',
    'let stationary: Sprite = sprites.create(img`7`, SpriteKind.Player)',
    'leader.setPosition(60, 53)',
    'const first = new Tracker()',
    'const second = new Tracker()',
    'first.attach(leader)',
    'first.apply(marker)',
    'second.apply(stationary)',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    leader.setPosition(90, 87)',
    '    second.copyFrom(first)',
    '    second.apply(stationary)',
    '    first.attach({x: 110, y: 65})',
    '    first.apply(marker)',
    '})',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    leader.setPosition(71, 23)',
    '    second.apply(stationary)',
    '    first.apply(marker)',
    '})'
].join('\n');

assert.throws(() => lowerArcadeProbe(source.replace('first.attach(leader)', 'first.attach({x: 0})')),
    /inline \{ x, y \} point/);
assert.throws(() => lowerArcadeProbe(source.replace('target.setPosition(this.anchor.x, this.anchor.y)', '(this.anchor.x) = 4')),
    /Read x or y/);
const result = await replay('coordinate-anchor-class-fields', source, 13,
    {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
