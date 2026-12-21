// SPDX-License-Identifier: BSD-3-Clause
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';

const dependency = 'github:microsoft/arcade-background-scroll#v0.1.2';
const project = (name, source, spec = dependency) => ({'main.ts': source, 'pxt.json': JSON.stringify({
    name, files: ['main.ts'], dependencies: {device: '*', 'arcade-background-scroll': spec}
})});
const {output, replay} = await createGameplayReplay('verify-background-scroll.mjs');
const scenery = `
scene.setBackgroundColor(8)
const base = image.create(160, 120)
base.fillRect(0, 0, 80, 120, 9)
base.fillRect(0, 0, 60, 10, 4)
base.fillRect(140, 100, 20, 20, 6)
scene.setBackgroundImage(base)
const mask = image.create(24, 16)
mask.fillRect(0, 0, 24, 1, 7)
mask.fillRect(8, 1, 4, 10, 2)
let marker = sprites.create(img\`1\`, SpriteKind.Player)
marker.setPosition(9, 6)
scroller.setLayerImage(scroller.BackgroundLayer.Layer1, mask)
scroller.setBackgroundScrollOffset(-4, 5, scroller.BackgroundLayer.Layer1)
`;
const speedSource = scenery + `
scroller.scrollBackgroundWithSpeed(-200, 150)
scroller.scrollBackgroundWithSpeed(0, -100, scroller.BackgroundLayer.Layer1)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scroller.setBackgroundScrollOffset(4, -5, scroller.BackgroundLayer.Layer0)
    scroller.scrollBackgroundWithSpeed(50, -100)
    mask.fillRect(3, 3, 8, 4, 14)
    scroller.setLayerZIndex(scroller.BackgroundLayer.Layer1, 5)
    if (Math.floor(scroller.getBackgroundXOffset()) == 4) scene.setBackgroundColor(3)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    scroller.setLayerImage(scroller.BackgroundLayer.Layer1, null)
    scroller.scrollBackgroundWithSpeed(0, 0, scroller.BackgroundLayer.Layer1)
    scroller.setBackgroundScrollOffset(40, 35, scroller.BackgroundLayer.Layer1)
    scroller.setLayerZIndex(scroller.BackgroundLayer.Layer1, -999)
    if (Math.floor(scroller.getBackgroundYOffset(scroller.BackgroundLayer.Layer1)) == 35) {
        marker.setPosition(50, 40)
    }
})
`;
const cameraSource = scenery + `
scroller.scrollBackgroundWithCamera(scroller.CameraScrollMode.BothDirections)
scroller.setCameraScrollingMultipliers(0.5, 0.75)
scroller.scrollBackgroundWithCamera(scroller.CameraScrollMode.OnlyVertical, scroller.BackgroundLayer.Layer1)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scene.centerCameraAt(52, 48)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    scroller.setCameraScrollingMultipliers(2, 0.5, scroller.BackgroundLayer.Layer1)
    scene.centerCameraAt(86, 100)
})
`;
const edges = {3: '+a', 4: '-a', 8: '+b', 9: '-b'};
const speed = await replay('scroll-speed-wrap-live-images-offsets-and-depth', speedSource, 12, edges, null,
    project('scroll-speed-wrap-live-images-offsets-and-depth', speedSource));
const camera = await replay('scroll-camera-multipliers-and-independent-layers', cameraSource, 12, edges, null,
    project('scroll-camera-multipliers-and-independent-layers', cameraSource));
const wall = Array.from({length: 208}, (_, y) => Array.from({length: 216}, (_, x) =>
    ['2', '4', '6', '8', '9'][Math.floor(x / 12 + y / 16) % 5]).join('')).join('\n');
const largeSource = `
scene.setBackgroundImage(img\`
${wall}
\`)
scroller.setBackgroundScrollOffset(-54, -44)
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    scroller.setBackgroundScrollOffset(31, 47)
})
`;
const large = await replay('scroll-backdrop-larger-than-sprite-limit', largeSource, 9,
    {3: '+a', 4: '-a'}, null, project('scroll-backdrop-larger-than-sprite-limit', largeSource));
const untagged = await replay('scroll-untagged-pin', speedSource, 12, edges, null,
    project('scroll-untagged-pin', speedSource, 'github:microsoft/arcade-background-scroll/'));
await writeFile(join(output, 'receipt.json'), JSON.stringify({speed, camera, large, untagged}, null, 2) + '\n');
