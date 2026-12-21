// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'class Light {',
    '    constructor(public color: number) {}',
    '}',
    'class Lantern {',
    '    protected sources: Light[];',
    '    constructor(public x: number, public color: number) {',
    '        this.sources = []',
    '        this.sources.push(new Light(color))',
    '        this.sources.push(new Light(7))',
    '    }',
    '    register() {',
    '        let index = 0',
    '        game.onShade(() => {',
    '            screen.fillRect(this.x, 40, 4, 5, this.sources[index].color)',
    '        })',
    '        game.onUpdateInterval(60, () => {',
    '            index = 1 - index',
    '        })',
    '    }',
    '}',
    'scene.setBackgroundColor(8)',
    'const first = new Lantern(15, 2)',
    'const second = new Lantern(35, 3)',
    'first.register()',
    'second.register()'
].join('\n');

const receipt = await replay('render-class-capture', source, 15);
assert.throws(() => lowerArcadeProbe(source.replace('game.onShade(() => {', 'game.onShade(function () {'), 'dynamic-this.ts'),
    /Use this only to access a member|Access an Arcade protected field/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
