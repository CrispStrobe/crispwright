// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {ARCADE_SPRITE_DATA_LEGACY_SPEC, ARCADE_TIMERS_SPEC, readArcadeProbeProject} from './project.mjs';

const {output, replay} = await createGameplayReplay('verify-timers.mjs');
async function verify (name, source, frames, edges = {}, samples = null, dependencies = {}) {
    const original = {
        'pxt.json': JSON.stringify({name, files: ['main.ts'], dependencies: {device: '*', Timers: ARCADE_TIMERS_SPEC, ...dependencies}}),
        'main.ts': source
    };
    const files = await readArcadeProbeProject('pxt.json', key => original[key]);
    return replay(name, source, frames, edges, samples, files, original);
}

const queue = await verify('timer-after-and-background', `
scene.setBackgroundColor(8)
timer.background(() => {
    pause(100)
    scene.setBackgroundColor(9)
})
timer.after(-10, () => {
    scene.setBackgroundColor(4)
})
timer.after(180, () => {
    scene.setBackgroundColor(7)
    timer.after(120, () => {
        scene.setBackgroundColor(3)
    })
})
timer.after(180, () => {
    scene.setBackgroundColor(6)
})
`, 23);

const debounce = await verify('timer-debounce-key-replacement', `
scene.setBackgroundColor(8)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    timer.debounce("shared", 180, () => {
        scene.setBackgroundColor(2)
    })
    timer.debounce("independent", 60, () => {
        scene.setBackgroundColor(11)
    })
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    timer.debounce("shared", 180, () => {
        scene.setBackgroundColor(7)
    })
})
`, 22, {3: '+a', 4: '-a', 8: '+b', 9: '-b'});

const throttle = await verify('timer-throttle-sync-and-independent-keys', `
scene.setBackgroundColor(8)
let count = 0
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    timer.throttle("shared", 180, () => {
        count += 1
        scene.setBackgroundColor(count)
    })
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    timer.throttle("other", 60, () => {
        count += 2
        scene.setBackgroundColor(count)
    })
})
`, 27, {3: '+a', 4: '-a', 7: '+a', 8: '-a', 10: '+b', 11: '-b', 17: '+a', 18: '-a'});

const computed = await verify('timer-computed-text-keys-and-sprite-reuse', `
scene.setBackgroundColor(8)
let actor = sprites.create(img\`55\`, SpriteKind.Player)
actor.setPosition(30, 20)
sprites.setDataString(actor, "index", "shared")
let calls = 0
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    let move = 5
    timer.throttle(sprites.readDataString(actor, "index"), 180, () => {
        actor.x += move
        move += 1
        calls += 1
    })
    actor.y += move
    timer.debounce(sprites.readDataString(actor, "index"), 180, () => {
        scene.setBackgroundColor(7)
    })
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    actor.destroy()
    actor = sprites.create(img\`55\`, SpriteKind.Player)
    actor.setPosition(30, 20)
    sprites.setDataString(actor, "index", "shared")
    timer.throttle("shared", 180, () => {
        calls += 2
        actor.x += 20
    })
    timer.throttle("other", 60, () => {
        calls += 2
        actor.y += 15
    })
    timer.debounce("shared", 180, () => {
        scene.setBackgroundColor(calls)
    })
})
`, 28, {3: '+a', 4: '-a', 7: '+b', 8: '-b', 10: '+a', 11: '-a', 18: '+a', 19: '-a'},
null, {'arcade-sprite-data': ARCADE_SPRITE_DATA_LEGACY_SPEC});

const modal = await verify('timers-continue-under-a-dialog', `
scene.setBackgroundColor(8)
const actor = sprites.create(img\`55\`, SpriteKind.Player)
actor.setPosition(30, 20)
timer.after(240, () => {
    actor.x += 20
    timer.background(() => {
        pause(80)
        actor.x += 20
    })
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    game.showLongText("Continue", DialogLayout.Bottom)
})
`, 21, {5: '+b', 6: '-b'}, [0, 3, 10, 11, 12, 14, 15, 16, 18, 19, 20]);

const rows = Array.from({length: 160}, (_, row) => (row < 80 ? '9' : '7').repeat(160)).join('\n');
const backdrop = await verify('large-arcade-background-clips-to-screen', `
scene.setBackgroundImage(img\`${rows}\`)
timer.after(180, () => {
    scene.setBackgroundImage(null)
    scene.setBackgroundColor(8)
})
`, 15);

await writeFile(join(output, 'receipt.json'), JSON.stringify({queue, debounce, throttle, computed, modal, backdrop}, null, 2) + '\n');
