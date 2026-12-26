// SPDX-License-Identifier: BSD-3-Clause
import {execFileSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

export const hostDirectory = dirname(fileURLToPath(import.meta.url));

const output = (command, args) => execFileSync(command, args, {encoding: 'utf8'});

export function compilerConfig (runtimeDirectory = hostDirectory, cc = process.env.BW_ARCADE_PROBE_CC || 'cc', run = output) {
    if (process.platform !== 'linux') throw new Error('This probe builds Linux executables.');
    const prefix = process.env.BW_ARCADE_PROBE_SDL_PREFIX;
    const sdlFlags = kind => run('pkg-config', [kind, 'sdl2']).trim().split(/\s+/).filter(Boolean);
    const triplet = prefix ? run(cc, ['-dumpmachine']).trim() : '';
    // Debian places SDL's configuration header under its multiarch triplet.
    // Clang can report an additional vendor component in the equivalent target.
    const multiarch = triplet.replace(/-(?:pc|unknown)(?=-linux)/, '');
    const includes = prefix ? [
        '-I' + join(prefix, 'usr/include/SDL2'),
        ...[...new Set([triplet, multiarch])].map(target => '-I' + join(prefix, 'usr/include', target))
    ] : sdlFlags('--cflags');
    const libraries = prefix ? ['-l:libSDL2-2.0.so.0'] : sdlFlags('--libs');
    return {cc, flags: ['-std=c11', '-O2', '-Wall', '-Wextra', '-Werror', '-I' + runtimeDirectory, ...includes], libraries};
}
