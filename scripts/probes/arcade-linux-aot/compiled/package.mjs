// SPDX-License-Identifier: BSD-3-Clause
// What a package of a compiled program holds beside the program: its C, its notices and its guide.
import {mkdtemp} from 'node:fs/promises';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {VENDORED_EXTENSIONS} from '../../../../overlay/scratch-gui/src/lib/bw-makecode/extensions-vendored.js';
import {lockedExtension} from '../extensions.mjs';
import {captureBuildInputs, sha256} from '../package-support.mjs';
import {buildCompiledProgram, compileArcadeProject, compileCompiledRuntime, directory, programOptimization, runtimeUnits,
    singleSourceProject, translateArcadeProject} from './build.mjs';

const target = fileURLToPath(new URL('../../../../packages/scratch-gui/static/makecode/arcade/', import.meta.url));

/** Every locked GitHub extension the project reaches through its own dependencies and theirs. */
function reachedExtensions (files) {
    const {dependencies = {}, testDependencies = {}} = JSON.parse(files['pxt.json']);
    const reached = new Map();
    const queue = Object.values({...dependencies, ...testDependencies});
    for (const spec of queue) {
        const entry = lockedExtension(spec);
        const key = entry && `${entry.repo}@${entry.commit}`;
        if (!entry || reached.has(key)) continue;
        reached.set(key, {repo: entry.repo, commit: entry.commit, licence: entry.licence});
        queue.push(...Object.values(entry.dependencies));
    }
    return [...reached].sort(([a], [b]) => a < b ? -1 : 1).map(([, extension]) => extension);
}

function licenceTexts (extensions) {
    const section = (title, text) => `${title}\n${'='.repeat(title.length)}\n\n${text.trim()}\n`;
    const sdk = name => readFileSync(join(target, `LICENSE-${name}.txt`), 'utf8');
    const vendored = repo => VENDORED_EXTENSIONS.find(item => item.repo.toLowerCase() === repo.toLowerCase())?.licenceText.text;
    return 'generated/game.c and arcade-probe contain code compiled from the MakeCode Arcade SDK and from the\n' +
        'extensions listed below. Their authors keep their rights in it.\n\n' + [
        section('MakeCode Arcade (microsoft/pxt-arcade)', sdk('pxt-arcade')),
        section('MakeCode core packages (microsoft/pxt-common-packages)', sdk('pxt-core')),
        ...extensions.map(({repo, commit, licence}) => section(`Extension ${repo}`, `Commit ${commit}\nhttps://github.com/${repo}\n` +
            (licence ? `Licence recorded as ${licence}.\n${vendored(repo) ?
                `\n${vendored(repo)}` : 'Its text is in the repository above.'}` :
                'No licence is recorded for this extension. Ask its author before you pass this package on.')))
    ].join('\n');
}

/** Compile a project, or one TypeScript file packaged at `scriptPath`, to C. */
export async function translateForPackage (authored, scriptPath) {
    const files = typeof authored === 'string' ? singleSourceProject('main.ts', authored) : authored;
    const {program, locate} = await compileArcadeProject(files);
    const c = await translateArcadeProject(files, {program, locate: typeof authored === 'string' ?
        info => { const found = locate(info); return found && {...found, file: scriptPath}; } : locate});
    const extensions = reachedExtensions(files);
    const {target: version} = JSON.parse(readFileSync(join(target, 'target.json'), 'utf8')).versions;
    return {c, extensions, licences: licenceTexts(extensions), program: {sha256: sha256(program)},
        sdk: {name: 'pxt-arcade', version, licence: 'MIT'}};
}

export const captureCompiledInputs = (cc, sourcePath) =>
    captureBuildInputs(cc, directory, sourcePath, {units: runtimeUnits, programFlags: [programOptimization()]});

export async function buildForPackage (c, stage) {
    return buildCompiledProgram(c, join(stage, 'build'), compileCompiledRuntime(await mkdtemp(join(stage, 'runtime-'))));
}

export const compiledGuide = `# Experimental Linux Arcade application

Extract this archive, then open a terminal in arcade-app and run:

    ./arcade-probe

Arrow keys, Space and X control Player 1, together with the other keys
MakeCode's own simulator uses. The first four SDL-mapped gamepads take the
player slots. Escape closes the window. The executable runs directly with the
system libraries listed below.

MakeCode's pinned compiler translated the program offline. Its output was then
translated to generated/game.c, which holds the program, the parts of the
MakeCode Arcade SDK it uses and its extensions. No JavaScript engine is needed.

This package targets Linux x86-64 and uses system-provided SDL2, glibc and their
libraries. It does not bundle them. Install the SDL2 runtime supplied by your
Linux distribution (for example its libsdl2-2.0-0 package). manifest.json lists
the ELF interpreter, required libraries/symbol versions and the exact libraries
resolved on the build host. That observed closure excludes optional SDL audio,
graphics and device plugins loaded later. Build-host hashes document provenance;
compatible system libraries on another machine need not have identical hashes.

Compilation and packaging are verified. No execution, X11/Wayland, physical
audio, clean-machine or distribution-wide compatibility is claimed by this
build receipt. There is no qualified distribution/OS floor yet. The required
GLIBC symbol versions are recorded separately from platform qualification.
See https://github.com/CrispStrobe/crispwright/blob/main/docs/ARCADE-LINUX-AOT-PROBE.md
for what has been compared with MakeCode and where they still differ.

SOURCE_NOTICE
Runtime source is under runtime/. LICENSE covers Brickwright's runtime; it does
not relicense your authored game. generated/makecode-licenses.txt has the
notices of the MakeCode SDK and lists each extension with its recorded licence.
System libraries retain their own licenses and distribution notices; none of
those library files is redistributed in this archive.

To rebuild from this extracted directory with a C compiler and SDL2 headers:

    cc -std=c11 -O2 -Iruntime $(pkg-config --cflags sdl2) -c runtime/*.c
    cc -std=c11 -O1 -Iruntime $(pkg-config --cflags sdl2) generated/game.c ${runtimeUnits.map(name => name + '.o').join(' ')} $(pkg-config --libs sdl2) -lm -o rebuilt-arcade-probe

To reproduce a deterministic rendering/input/audio-queue check without a
display, create a separate frames directory and run:

    SDL_VIDEODRIVER=dummy SDL_AUDIODRIVER=dummy ./arcade-probe --probe frames right a left

The probe writes raw 160 by 120 RGB frames and JSON observations. It does not
prove physical audio playback.

Scores and settings stay in the player's SDL preferences directory under
Brickwright/Arcade, named after the exact project. Moving or rebuilding the same
project preserves them. The deterministic probe starts without saved settings.
Set BW_ARCADE_PROBE_PERSIST_SCORES=1 and an isolated XDG_DATA_HOME to test
persistence headlessly.
`;
