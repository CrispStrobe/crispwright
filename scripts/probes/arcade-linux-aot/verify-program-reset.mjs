// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {buildArcadeProbe} from './build.mjs';
import {createGameplayReplay} from './gameplay-replay.mjs';
import {packageArcadeProbe} from './package.mjs';

const {output, replay, host} = await createGameplayReplay('verify-program-reset.mjs');
const env = {PATH: '/usr/bin:/bin', SDL_VIDEODRIVER: 'dummy', SDL_AUDIODRIVER: 'dummy'};
const fixture = reset => [
    'scene.setBackgroundColor(7)',
    'let actor = sprites.create(img`8`, SpriteKind.Player)',
    'actor.setPosition(20, 35)',
    'game.onUpdateInterval(50, () => { actor.x += 1 })',
    'function resetRound() {',
    '    ' + reset + '()',
    '    actor.y = 95',
    '}',
    'controller.right.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    actor.y = 65',
    '    music.play(music.tonePlayable(440, 500), music.PlaybackMode.LoopingInBackground)',
    '})',
    'controller.A.onEvent(ControllerButtonEvent.Pressed, () => {',
    '    resetRound()',
    '    actor.y = 100',
    '})'
].join('\n');

const idle = await replay('before-reset', fixture('control.reset'), 8);
const receipts = [];
async function verify (name, executable) {
    const dirs = ['first', 'second', 'third'].map(label => join(output, name + '-' + label));
    await Promise.all(dirs.map(directory => mkdir(directory)));
    const [first, second, third] = dirs;
    const episode = ['+right@20', '-right@20', 'wait=60', '+a@20', 'wait=500'];
    const frames = execFileSync(executable, ['--probe', first, ...episode,
        'restart:' + second, ...episode, 'restart:' + third, 'wait=20'],
        {encoding: 'utf8', env, timeout: 5000}).trim().split('\n').map(line => JSON.parse(line));
    const hash = async (directory, frame) => createHash('sha256')
        .update(await readFile(join(directory, 'frame-' + frame + '.rgb'))).digest('hex');
    const fresh = await hash(first, 0);
    for (const [offset, directory] of [[0, first], [6, second]]) {
        assert.equal(await hash(directory, 0), fresh);
        assert.equal(frames[offset].ms, 0);
        assert.equal(frames[offset].music, undefined);
        assert.equal(frames[offset].restartRequested, undefined);
        assert.equal(frames[offset + 3].y, 65);
        assert.ok(frames[offset + 3].music.peak > 0);
        assert.equal(frames[offset + 4].restartRequested, true);
        assert.equal(frames[offset + 4].gameOver, undefined);
        assert.equal(frames[offset + 4].y, 65);
        assert.equal(frames[offset + 5].x, frames[offset + 4].x);
        assert.equal(frames[offset + 5].music.frames, frames[offset + 4].music.frames);
        assert.equal(await hash(directory, 5), await hash(directory, 3));
    }
    assert.equal(await hash(third, 0), fresh);
    assert.deepEqual(frames[12].sprites, frames[0].sprites);
    assert.equal(frames[12].music, undefined);
    receipts.push({name, fresh, frames});
}

const direct = await buildArcadeProbe(fixture('game.reset'), join(output, 'direct'), 'game-reset.ts', null, host);
await verify('direct', direct.elfPath);

const sourceDir = join(output, 'authoring');
await mkdir(sourceDir);
const packagedSource = join(sourceDir, 'control reset.ts');
await writeFile(packagedSource, fixture('control.reset'));
const archive = join(output, 'reset.tar.gz');
await packageArcadeProbe({input: packagedSource, output: archive});
const extracted = join(output, 'relocated app');
await mkdir(extracted);
// gate-shapes-allow: the host tar unpacks the shipped archive, as a player would; that is what this qualifies.
execFileSync('tar', ['-xzf', archive, '-C', extracted]);
await rm(sourceDir, {recursive: true});
await verify('packaged', join(extracted, 'arcade-app', 'arcade-probe'));

await writeFile(join(output, 'receipt.json'), JSON.stringify({idle, resets: receipts}, null, 2) + '\n');

