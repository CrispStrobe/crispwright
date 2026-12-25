// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay(import.meta.url, {captureMusic: true});
const source = `
scene.setBackgroundColor(8)
let marker = sprites.create(img\`3\`, SpriteKind.Player)
marker.setPosition(12, 12)
music.setTempo(120)
let order = 0
function pitch(): number {
    order = order * 10 + 1
    music.setTempo(100)
    return 430
}
function duration(): number {
    order = order * 10 + 2
    return music.beat(BeatFraction.Quarter)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    music.play(music.tonePlayable(pitch(), duration()), music.PlaybackMode.UntilDone)
    if (order === 12) marker.x += 20
})
controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    music.setTempo(150)
    const backgroundDuration = music.beat(BeatFraction.Half)
    music.play(music.tonePlayable(720, backgroundDuration), music.PlaybackMode.InBackground)
    marker.y += 10
})
controller.right.onEvent(ControllerButtonEvent.Pressed, () => {
    music.play(music.tonePlayable(220, music.beat(BeatFraction.Eighth)), music.PlaybackMode.LoopingInBackground)
    marker.x += 4
})
controller.left.onEvent(ControllerButtonEvent.Pressed, () => {
    music.stopAllSounds()
    marker.y += 10
})
`;
assert.throws(() => lowerArcadeProbe(source.replace('music.tonePlayable(720, backgroundDuration)', 'music.tonePlayable(-1, backgroundDuration)')),
    /Integer must be between 1 and 20000/);
const result = await replay('dynamic-tone-playables', source, 37,
    {3: '+a', 5: '-a', 6: '+b', 8: '-b', 14: '+right', 16: '-right', 26: '+left', 28: '-left'},
    [0, 3, 5, 6, 8, 9, 12, 14, 17, 20, 23, 26, 29, 33, 36]);
const notes = result.musicTrace.filter(event => event.kind === 'instructions').flatMap(({bytes}) => {
    const note = Buffer.from(bytes);
    return note.length >= 12 ? [[note.readUInt16LE(2), note.readUInt16LE(4)]] : [];
}).filter(([, duration]) => duration);
assert.equal(notes.filter(([pitch, duration]) => pitch === 430 && duration === 150).length, 1);
assert.equal(notes.filter(([pitch, duration]) => pitch === 720 && duration === 200).length, 1);
assert.ok(notes.filter(([pitch, duration]) => pitch === 220 && duration === 50).length > 1);
assert.equal(result.trace.at(-1).music.peak, 0);
assert.deepEqual(result.trace.at(-1).sprites.map(({x, y}) => [x, y]), [[36, 32]]);
await writeFile(join(output, 'receipt.json'), JSON.stringify(result, null, 2) + '\n');
