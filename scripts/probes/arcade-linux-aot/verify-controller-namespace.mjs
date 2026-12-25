// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const source = `
const player = sprites.create(img\`5\`, SpriteKind.Player)
controller.moveVertically(player, controller.Speeds.Fast)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    controller.moveVertically(player, controller.Speeds.Slow)
})
`;
const helpers = `
namespace controller {
    export enum Speeds { Fast, Slow }
    export function moveVertically(actor: Sprite, speed: Speeds) {
        actor.setStayInScreen(true)
        if (speed === Speeds.Fast) controller.moveSprite(actor, 0, 100)
        else controller.moveSprite(actor, 0, 50)
    }
}
`;
const project = {
    'pxt.json': JSON.stringify({
        name: 'controller-namespace', dependencies: {device: '*'}, files: ['main.ts', 'helpers.ts']
    }),
    'main.ts': source,
    'helpers.ts': helpers
};
const lower = (extra, use = '') => lowerArcadeProbe(source + use, 'main.ts', {...project, 'helpers.ts': helpers + extra});
for (const name of ['moveSprite', 'configureRepeatEventDefaults', 'left', 'onGesture']) {
    assert.throws(() => lower(`namespace controller { export function ${name}() {} }`, `controller.${name}()`),
        /Extend Arcade controller with procedures or enums that do not replace SDK members/);
}
assert.throws(() => lower('namespace controller { export function left() {} }'),
    /helpers\.ts:\d+:\d+ Cannot redeclare block-scoped variable 'left'/);
assert.throws(() => lower('namespace controller { export enum Speeds { Other } }'),
    /Declare a unique numeric Arcade enum/);
assert.throws(() => lower('namespace controller { export let acceleration = 0 }', 'controller.acceleration = 1'),
    /Extend Arcade controller with procedures or enums that do not replace SDK members/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const result = await replay('controller-namespace-extension', source, 37,
    {3: '+up', 13: '+a', 14: '-a', 22: '-up', 24: '+down', 33: '-down'}, null, project);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
