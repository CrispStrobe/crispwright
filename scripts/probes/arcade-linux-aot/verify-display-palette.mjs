// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-display-palette.mjs');
const name = 'arcade-display-palette';
const palette = [
    '#081424', '#9988ff', '#00bb70', '#00bb70', '#ff8135', '#fff609', '#249ca3', '#78dc52',
    '#003fad', '#87f2ff', '#8e2ec4', '#a4839f', '#5c406c', '#e5cdc4', '#91463d', '#abc123'
];
const bytes = palette.flatMap(color => color.slice(1).match(/../g).map(channel => parseInt(channel, 16)));
const source = `
scene.setBackgroundColor(15)
let marker = sprites.create(img\`2323\`, SpriteKind.Player)
marker.setPosition(20, 45)
let colors = pins.createBuffer(48)
${bytes.map((value, index) => `colors[${index}] = ${value}`).join('\n')}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    colors[7] = 0
    colors[9] = 173
    image.setPalette(colors)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    colors[9] = 0
    colors[7] = 187
})
controller.menu.onEvent(ControllerButtonEvent.Pressed, () => {
    image.setPalette(colors)
})
`;
const files = {'main.ts': source, 'pxt.json': JSON.stringify({name, files: ['main.ts'], dependencies: {device: '*'}, palette})};
const result = await replay(name, source, 21, {5: '+a', 6: '-a', 11: '+b', 12: '-b', 17: '+menu', 18: '-menu'},
    null, files);
const [initial, updated, bufferOnly, reapplied] = [0, 5, 11, 17].map(index => result.frames[index].sha256);
assert.notEqual(initial, updated);
assert.equal(updated, bufferOnly);
assert.equal(initial, reapplied);
const first = await readFile(join(output, name, 'frame-0.rgb'));
assert.deepEqual([...first.subarray(0, 3)], [171, 193, 35]);
const extensionName = 'color-extension-immediate-palette';
const extensionSource = `
scene.setBackgroundColor(15)
let marker = sprites.create(img\`2323\`, SpriteKind.Player)
marker.setPosition(20, 45)
let replacement = pins.createBuffer(48)
${bytes.map((value, index) => `replacement[${index}] = ${value}`).join('\n')}
replacement[45] = 77
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setColor(2, 0x112233)
    color.setColor(0, 0xff0000)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    image.setPalette(replacement)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setColor(3, 0xaa5522)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setPalette(color.originalPalette)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, () => {
    color.setColor(15, 0x223344)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, () => {
    color.resetColorsToDefault()
})
`;
const extensionFiles = {'main.ts': extensionSource, 'pxt.json': JSON.stringify({
    name: extensionName, files: ['main.ts'], dependencies: {
        device: '*', 'Color Fading': 'github:jwunderl/pxt-color#v0.2.3'
    }, palette
})};
const extensionResult = await replay(extensionName, extensionSource, 31, {
    4: '+a', 5: '-a', 8: '+b', 9: '-b', 12: '+left', 13: '-left',
    16: '+right', 17: '-right', 20: '+up', 21: '-up', 24: '+down', 25: '-down'
}, null, extensionFiles);
const extensionFrames = extensionResult.frames.map(frame => frame.sha256);
assert.equal(new Set([0, 4, 8, 12, 20].map(index => extensionFrames[index])).size, 5);
assert.equal(extensionFrames[16], extensionFrames[0]);
assert.equal(extensionFrames[24], extensionFrames[0]);
await writeFile(join(output, 'receipt.json'), JSON.stringify({raw: result, extension: extensionResult}, null, 2) + '\\n');
