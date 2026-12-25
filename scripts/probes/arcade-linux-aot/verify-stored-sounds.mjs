// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {lowerArcadeProbe} from './lower.mjs';

const {output, replay} = await createGameplayReplay('verify-stored-sounds.mjs', {captureMusic: true});
const pressed = (button, body) => `controller.${button}.onEvent(ControllerButtonEvent.Pressed, function () {\n${body}\n})\n`;
const hero = `let hero = sprites.create(img\`3 3 3\`, SpriteKind.Player)
hero.setPosition(20, 20)
`;
const first = 'music.stringPlayable("C5 A B G ", 240)', second = 'music.melodyPlayable(music.baDing)';
const events = {5: '+a', 7: '-a', 20: '+b', 22: '-b', 30: '+a', 32: '-a'};
// A sound that ends between two samples can release its handler one sample apart, also without a variable.
const betweenSounds = Array.from({length: 100}, (_, frame) => frame).filter(frame => ![54, 94].includes(frame));
const late = {5: '+a', 7: '-a', 20: '+b', 22: '-b', 70: '+a', 72: '-a'};

const cases = [
    // The sound that plays is the last one stored.
    ['replaced', `${hero}let sound: music.Playable = null
sound = ${first}
${pressed('A', 'music.play(sound, music.PlaybackMode.InBackground)\nhero.x += 9')}${pressed('B', `sound = ${second}\nhero.y += 9`)}`],
    ['inferred', `${hero}let sound = ${first}
${pressed('A', 'music.play(sound, music.PlaybackMode.InBackground)\nhero.x += 9')}${pressed('B', `sound = ${second}\nhero.y += 9`)}`],
    // Waiting for a chosen sound holds the rest of its handler.
    ['until-done', `${hero}let sound: music.Playable = ${first}
${pressed('A', 'music.play(sound, music.PlaybackMode.UntilDone)\nhero.x += 9')}${pressed('B', `sound = ${second}`)}`],
    ['tested', `${hero}let sound: music.Playable = null
${pressed('A', 'if (sound) { music.play(sound, music.PlaybackMode.InBackground)\nhero.x += 9 } else { hero.y += 9 }')}${pressed('B',
        `if (sound == null) sound = ${second}`)}`]
];
const records = [];
// How many sounds start, and how many notes pinned PXT plays for them.
const heard = {replaced: [2, 6], inferred: [2, 6], 'until-done': [2, 6], tested: [1, 2]};
for (const [name, source] of cases) {
    const record = await replay(name, source, 100, ...(name === 'until-done' ? [late, betweenSounds] : [events]));
    const starts = record.trace.filter((frame, index) => frame.music?.starts > (record.trace[index - 1]?.music?.starts ?? 0));
    assert.equal(starts.length, heard[name][0], name);
    assert.equal(new Set(starts.map(({music}) => music.hash)).size, heard[name][0], `${name} must play different sounds`);
    assert.equal(record.musicTrace.filter(({kind}) => kind === 'instructions').length, heard[name][1], name);
    records.push(record);
}

// These sounds depend on when they are made, so they keep the explicit refusal.
const refused = [
    `let pace = 120\nlet sound: music.Playable = null\nsound = music.stringPlayable("C5 ", pace)\nmusic.play(sound, music.PlaybackMode.InBackground)`,
    `let sound: music.Playable = null\nsound = music.stringPlayable("C5 ", randint(60, 120))\nmusic.play(sound, music.PlaybackMode.InBackground)`
];
for (const source of refused) assert.throws(() => lowerArcadeProbe(source, 'main.ts'));

await writeFile(join(output, 'receipt.json'), JSON.stringify({cases: records, refused: refused.length}, null, 2) + '\n');
console.log(`Stored Arcade sounds match pinned PXT: ${records.length} cases, ${refused.length} refusals.`);
