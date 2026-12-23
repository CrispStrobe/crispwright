#!/usr/bin/env node
// SPDX-License-Identifier: BSD-3-Clause
// Randomized sounds draw the same values as pinned PXT, in the same order.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createGameplayReplay} from './gameplay-replay.mjs';

const {output, replay} = await createGameplayReplay('verify-randomized-sounds.mjs', {captureMusic: true});
const here = fileURLToPath(new URL('.', import.meta.url));
const EFFECTS = ['None', 'Vibrato', 'Tremolo', 'Warble'];
const WAVES = {Sine: 3, Sawtooth: 2, Triangle: 1, Square: 15, Noise: 18};
const sounds = [
    ['corpus', 'Sine', 5000, 0, 255, 0, 500, 'None', 'Linear'],
    ['noise', 'Noise', 400, 2600, 40, 255, 300, 'None', 'Curve'],
    ['warble', 'Square', 900, 900, 200, 200, 265, 'Warble', 'Logarithmic'],
    ['quiet', 'Triangle', 100, 4000, 0, 0, 234, 'Tremolo', 'Linear'],
    ['volume', 'Sawtooth', 3000, 200, 255, 100, 344, 'Vibrato', 'Curve']
];

// Durations avoid a wait that ends between the two clocks' frames.
// The program draws nothing else before its sounds, and moves the sprite by the next draw after each one.
const rows = sound => {
    const [name, wave, from, to, start, end, ms, effect] = sound;
    const volume = name === 'volume' ? 77 : 128;
    const source = `#include <math.h>
#include <stdbool.h>
#include <stdio.h>
#include "host.h"
static uint32_t state = 1;
double game_random(void) {
    uint32_t next = (state += UINT32_C(0x6d2b79f5));
    next = (next ^ (next >> 15)) * (next | 1u);
    next ^= next + (next ^ (next >> 7)) * (next | 61u);
    return (next ^ (next >> 14)) / 4294967296.0;
}
double game_random_range(double first, double second) { return first + floor(game_random() * (second - first + 1)); }
#include "random-sound.inc"
int main(void) {
    for (int launch = 0; launch < 3; launch++) {
        struct arcade_sound_recipe sound = {${WAVES[wave]}, ${from}, ${to}, ${start}, ${end}, ${ms}, ${EFFECTS.indexOf(effect)}, 0};
        struct arcade_audio_span spans[ARCADE_SOUND_STEPS];
        randomize_sound(&sound);
        const unsigned count = sound_spans(&sound, ${volume}, spans);
        for (unsigned i = 0; i < count; i++) printf("%d %u %u %u %.0f %.0f %.0f %.0f\\n", launch, spans[i].first / 48,
            spans[i].length / 48, spans[i].wave, spans[i].frequency, spans[i].end_frequency,
            spans[i].gain * 1024, spans[i].end_gain * 1024);
        game_random();
    }
}
`;
    return {name, source};
};

const cases = sounds.map(sound => {
    const [name, wave, from, to, start, end, ms, effect, curve] = sound;
    const authored = `music.createSoundEffect(WaveShape.${wave}, ${from}, ${to}, ${start}, ${end}, ${ms}, ` +
        `SoundExpressionEffect.${effect}, InterpolationCurve.${curve})`;
    const stored = name === 'noise';
    const play = `music.play(music.randomizeSound(${stored ? 'jump' : authored}), music.PlaybackMode.`;
    return [sound, `const hero = sprites.create(img\`2 2 2\`, SpriteKind.Player)
${stored ? `let jump = ${authored}\n` : ''}${name === 'volume' ? 'music.setVolume(77)\n' : ''}let place = 80
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ${play}UntilDone)
    place = Math.trunc(Math.random() * 100)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    ${play}InBackground)
    place = Math.trunc(Math.random() * 100)
})
game.onUpdate(function () { hero.x = place })
`];
});

const proofs = [];
let instructions = 0;
for (const [sound, source] of cases) {
    const [name] = sound;
    const {musicTrace, trace: _trace, ...proof} = await replay(name, source, 130, {3: '+a', 5: '-a', 45: '+b', 47: '-b', 80: '+a', 82: '-a'});
    const expected = [];
    let launch = 0;
    for (const {bytes} of musicTrace.filter(event => event.kind === 'instructions')) {
        const data = Buffer.from(bytes);
        for (let offset = 0, at = 0; offset + 12 <= data.length; offset += 12) {
            const u16 = index => data.readUInt16LE(offset + index);
            if (u16(6) || u16(8)) expected.push([launch, at, u16(4), data[offset], u16(2), u16(10), u16(6), u16(8)]);
            at += u16(4);
        }
        launch++;
    }
    assert.equal(launch, 3, `${name} launches`);
    const file = join(output, name, 'sound.c'), program = join(output, name, 'sound');
    await writeFile(file, rows(sound).source);
    execFileSync(process.env.BW_ARCADE_PROBE_CC || 'cc', ['-std=c11', '-I', here, file, '-lm', '-o', program]);
    const actual = execFileSync(program, {encoding: 'utf8'}).trim().split('\n').filter(Boolean)
        .map(line => line.split(' ').map(Number));
    assert.deepEqual(actual, expected, `${name} instructions`);
    instructions += expected.length;
    proofs.push({...proof, instructions: expected});
}
await writeFile(join(output, 'receipt.json'), JSON.stringify({proofs}, null, 2) + '\n');
console.log(`${proofs.length} randomized sound replays and ${instructions} sound instructions matched pinned PXT.`);
