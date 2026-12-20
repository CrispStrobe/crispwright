// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';
import {ARCADE_SPRITE_DATA_LEGACY_SPEC, ARCADE_SPRITE_DATA_SPEC} from './project.mjs';

const source = `
const first = sprites.create(img\`55\`, SpriteKind.Player)
first.setPosition(30, 60)
const second = sprites.create(img\`99\`, SpriteKind.Player)
second.setPosition(100, 60)
sprites.setDataNumber(first, "points", 2)
sprites.changeDataNumberBy(second, "points", 3)
sprites.setDataBoolean(first, "active", true)
sprites.setDataBoolean(null, "active", true)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    sprites.changeDataNumberBy(first, "points", 3)
    if (sprites.readDataBoolean(first, "points") && !sprites.readDataBoolean(second, "active")) {
        first.y = 40 + sprites.readDataNumber(first, "points") * 3
        second.y = 40 + sprites.readDataNumber(second, "points") * 3
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    sprites.setDataBoolean(first, "active", false)
    if (!sprites.readDataBoolean(first, "active") && !sprites.readDataBoolean(null, "active")) {
        scene.setBackgroundColor(7)
    }
})
controller.up.onEvent(ControllerButtonEvent.Pressed, () => {
    const label = "ready"
    sprites.setDataString(first, "label", label)
    sprites.setDataString(second, "label", "")
    if (sprites.readDataBoolean(first, "label") && !sprites.readDataBoolean(second, "label")) {
        const saved = sprites.readDataString(first, "label")
        sprites.setDataNumber(first, "label", 6)
        sprites.changeDataNumberBy(second, "label", 4)
        if (saved === "ready" && sprites.readDataNumber(first, "label") === 6 &&
                sprites.readDataNumber(second, "label") === 4 && sprites.readDataString(null, "label") === "") {
            scene.setBackgroundColor(8)
        }
    }
})
controller.right.onEvent(ControllerButtonEvent.Pressed, () => {
    second.destroy()
    const replacement = sprites.create(img\`88\`, SpriteKind.Player)
    replacement.setPosition(100, 60)
    if (!sprites.readDataBoolean(replacement, "points") && sprites.readDataNumber(first, "points") === 5) {
        scene.setBackgroundColor(6)
    }
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({
    name: 'sprite-data', files: ['main.ts'], dependencies: {device: '*', 'arcade-sprite-data': ARCADE_SPRITE_DATA_SPEC}
})};
assert.throws(() => lowerArcadeProbe(source), /Enable the pinned Arcade Sprite Data extension/);
assert.throws(() => lowerArcadeProbe(source.replace('"points"', '"__proto__"'), 'sprite-data.ts', files),
    /Use an Arcade Sprite Data key literal/);
const {output, replay} = await createGameplayReplay(import.meta.url);
const edges = {3: '+a', 5: '-a', 8: '+b', 10: '-b', 13: '+up', 15: '-up', 19: '+right', 21: '-right'};
const current = await replay('sprite-data-scalars', source, 26, edges, null, files);
const olderManifest = JSON.parse(files['pxt.json']);
olderManifest.dependencies['arcade-sprite-data'] = ARCADE_SPRITE_DATA_LEGACY_SPEC;
const legacy = await replay('sprite-data-legacy-scalars', source, 26, edges, null,
    {...files, 'pxt.json': JSON.stringify(olderManifest)});
await writeFile(join(output, 'receipt.json'), JSON.stringify({current, legacy}, null, 2) + '\n');
