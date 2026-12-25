// SPDX-License-Identifier: BSD-3-Clause
// Compares the compiled backend with the pinned PXT simulator, frame by frame:
//   node verify-compiled.mjs <output-dir> [project.json ...]
// A project file holds the MakeCode files by name, or has them in `files`. Without one, an
// authored program that waits for a song is compared.
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {recordOriginal} from '../../lib/arcade-differential/pxt-side.mjs';
import {buildCompiledProgram, compileCompiledRuntime, translateArcadeProject} from './compiled/build.mjs';
import {lockedExtensionOptions} from './extensions.mjs';

const [outputArgument, ...inputs] = process.argv.slice(2);
if (!outputArgument) throw new Error('Usage: node verify-compiled.mjs <output-dir> [project.json ...]');
const output = resolve(outputArgument);

const FPS = 50, SECONDS = 6;
const edges = new Map([[1, '+right'], [5, '+a'], [7, '-right'], [9, '+left'], [11, '-a'], [15, '-left'],
    [30, '+a'], [31, '-a'], [60, '+up'], [70, '-up'], [80, '+b'], [82, '-b'], [100, '+a'], [101, '-a'],
    [130, '+a'], [131, '-a'], [160, '+down'], [175, '-down'], [200, '+a'], [201, '-a']]);
const commands = Array.from({length: FPS * SECONDS}, (_, k) => edges.has(k) ? `edge:${edges.get(k)}@20` : 'wait=20');
const pxtEdges = k => {
    const edge = edges.get(k);
    if (!edge) return [];
    const name = edge.slice(1);
    return [{button: name.length === 1 ? name.toUpperCase() : name, down: edge[0] === '+'}];
};

// One track with a chord and a note, one measure of two beats at 120 beats per minute.
const u16 = n => [n & 255, n >> 8];
const instrument = [1, ...[10, 20, 512, 80, 1024, 0, 0, 0, 0, 0].flatMap(u16), 0, ...u16(0), 0, ...u16(0), 4];
const notes = [0, 0, 4, 0, 2, 24, 28, 8, 0, 12, 0, 1, 31];
const song = Buffer.from([0, ...u16(120), 2, 8, 1, 1, 0, 0, ...u16(instrument.length), ...instrument,
    ...u16(notes.length), ...notes]).toString('hex');
const authored = {
    'pxt.json': JSON.stringify({name: 'songs', dependencies: {device: '*'}, files: ['main.ts']}),
    'main.ts': `let plays = 0
game.onUpdateInterval(300, () => info.changeScoreBy(1))
forever(() => {
    music.play(music.createSong(hex\`${song}\`), music.PlaybackMode.UntilDone)
    plays++
    scene.setBackgroundColor(plays % 15 + 1)
})
`
};

async function record (files) {
    let recording;
    await recordOriginal(files['main.ts'], [{name: 'compiled', edgesAt: pxtEdges}],
        {wholeMilliseconds: true, songClock: true, fps: FPS, seconds: SECONDS, files, compileOptions: lockedExtensionOptions},
        (_name, result) => { recording = result; });
    if (recording.status !== 'ok') throw new Error(recording.error || JSON.stringify(recording.diagnostics));
    return recording.samples.map(sample => {
        const {pix, palette} = recording.frames[sample.frame];
        return Buffer.from(pix.replace(/[0-9a-f]/g, digit => palette[parseInt(digit, 16)]), 'hex');
    });
}

async function play (files, directory, runtime) {
    const {elfPath, work} = await buildCompiledProgram(await translateArcadeProject(files), join(directory, 'build'), runtime);
    const result = spawnSync(elfPath, ['--probe', work, ...commands], {encoding: 'utf8', maxBuffer: 1 << 28,
        env: {...process.env, SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'}});
    if (result.status !== 0) throw new Error(result.stderr);
    // PXT's page would reload at a restart, so the frame of one and those after it have no counterpart.
    const restart = result.stdout.trim().split('\n').findIndex(line => line.includes('restartRequested'));
    return {work, frames: restart < 0 ? commands.length : restart - 1};
}

await mkdir(output, {recursive: true});
const projects = inputs.length ? await Promise.all(inputs.map(async (path, index) => {
    const data = JSON.parse(await readFile(path, 'utf8'));
    return {name: `project-${index + 1}`, input: path, files: data.files || data};
})) : [{name: 'authored-song', files: authored}];
const runtime = compileCompiledRuntime(output), receipt = [];
for (const {name, input, files} of projects) {
    const directory = join(output, name);
    await mkdir(directory, {recursive: true});
    const original = await record(files), {work, frames} = await play(files, directory, runtime);
    const different = [];
    for (let k = 0; k < Math.min(frames, original.length); k++) {
        const path = join(work, `frame-${k + 1}.rgb`);
        if (!existsSync(path) || !original[k].equals(await readFile(path))) different.push(k);
    }
    receipt.push({name, input, compared: Math.min(frames, original.length),
        pictures: new Set(original.map(frame => frame.toString('base64'))).size, different});
    console.log(JSON.stringify(receipt.at(-1)));
}
await writeFile(join(output, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
if (receipt.some(({compared, different}) => !compared || different.length)) process.exitCode = 1;
