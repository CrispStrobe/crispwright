// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-nullable-action-animations.mjs');
const source = `
let active: animation.Animation = null
let original: animation.Animation = null
let actor = sprites.create(img\`2\`)
let peer = sprites.create(img\`9\`)
actor.setPosition(37, 45)
peer.setPosition(114, 45)
let earlier: animation.Animation = null
function setUpcoming() {
    upcoming = animation.createAnimation(3, 80)
    earlier = upcoming
}
setUpcoming()
let upcoming: animation.Animation = null
if (upcoming == null && earlier != null) scene.setBackgroundColor(7)

function configure (sprite: Sprite, interval: number) {
    active = animation.createAnimation(1, interval)
    active.addAnimationFrame(img\`3 3\`)
    active.addAnimationFrame(img\`4 4\`)
    animation.attachAnimation(sprite, active)
    animation.setAction(sprite, 1)
}

if (active == null) {
    configure(actor, 40)
}
original = active

controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    configure(peer, 60)
    if (active != original) scene.setBackgroundColor(8)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    active = null
    if (null == active) scene.setBackgroundColor(6)
    original.setInterval(20)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    active = original
    if (active == original) scene.setBackgroundColor(5)
})
`.trim();
const name = 'nullable-action-animation-binding-lifecycle';
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', animation: '*'}
})};
const result = await replay(name, source, 24, {
    6: '+a', 7: '-a', 12: '+b', 13: '-b', 18: '+left', 19: '-left'
}, null, files);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
