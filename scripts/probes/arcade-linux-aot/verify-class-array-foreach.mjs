// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url);
const source = [
    'class Light { constructor(public color: number) {} }',
    'class Lantern {',
    '    protected sources: Light[];',
    '    constructor(public x: number, public color: number) {',
    '        this.sources = []',
    '        this.sources.push(new Light(2))',
    '        this.sources.push(new Light(3))',
    '    }',
    '    update() {',
    '        const lights = this.sources',
    '        lights.forEach(function (light: Light, index: number) {',
    '            light.color = this.color + index',
    '            if (index === 0) lights.push(new Light(9))',
    '        })',
    '    }',
    '    draw() {',
    '        game.onShade(() => {',
    '            screen.fillRect(this.x, 40, 4, 5, this.sources[0].color)',
    '            screen.fillRect(this.x + 7, 40, 4, 5, this.sources[1].color)',
    '            if (this.sources.length > 2) screen.fillRect(this.x + 14, 40, 4, 5, this.sources[2].color)',
    '        })',
    '    }',
    '}',
    'scene.setBackgroundColor(8)',
    'const first = new Lantern(15, 5)',
    'const second = new Lantern(50, 11)',
    'first.draw()',
    'second.draw()',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => { first.update() })',
    'controller.B.onEvent(ControllerButtonEvent.Pressed, () => { second.update() })'
].join('\n');

const receipt = await replay('class-array-foreach', source, 15, {3: '+a', 5: '-a', 8: '+b', 10: '-b'});
assert.throws(() => lowerArcadeProbe(source.replace('light.color = this.color + index', 'return'), 'return-in-foreach.ts'),
    /Use a class-array callback block without nested functions/);
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
