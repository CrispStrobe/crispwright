// Original side: the pinned PXT Arcade simulator in headless Chromium, stepped
// on a paused fake clock so that sample k is observed at exactly t_k simulated
// milliseconds. Inputs are applied between samples (the input grid), never
// inside a frame, on both sides.
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
import {compile, STATIC} from '../pxt-node.mjs';
import {preparePxtInitialClock, assertPxtInitialClock, bootstrapPxtProfilerClock} from '../../../test/helpers/pxt-initial-clock.mjs';
import {PXT_BUTTON} from './script.mjs';
import {PXT_SNAPSHOT_SOURCE} from './pxt-snapshot.mjs';
import {sampleTimes} from './script.mjs';
import {packSamples} from './compare.mjs';
import {PRNG_SOURCE} from './entropy.mjs';
export {PRNG_SOURCE};

export const PXT_PLATFORM_DRAWS = 'BaseBoard';
export const PXT_SEED_DRAWS = 'FastRandom_constructor';

/**
 * Record `source` once per schedule, in one browser, with a fresh simulator
 * context per schedule. `onResult(name, result)` receives each finished run.
 * Guest errors are data in the result; this never throws for them.
 */
export async function recordOriginal(source, schedules, {seconds, fps = 30, seed = 1, entropy = 'sequence', files = null, dependencies = {device: '*'}, globalsOf = [], captureMusic = false, stopOnPostedError = true, observeControlReset = false, wholeMilliseconds = false, songClock = false, storedState = null, compileOptions = {}}, onResult) {
    const projectFiles = files || {'main.ts': source, 'pxt.json': JSON.stringify({name: 'bw-differential', dependencies, files: ['main.ts']})};
    const built = await compile('arcade', projectFiles, compileOptions);
    if (!built.success) {
        const diagnostics = built.diagnostics.slice(0, 5).map(d => `${d.file}:${d.line + 1}: ${d.message}`);
        for (const schedule of schedules) await onResult(schedule.name, {status: 'compile-error', diagnostics, samples: []});
        return;
    }
    const root = path.join(STATIC, 'arcade/sim');
    const server = createServer(async (req, res) => {
        try {
            const name = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
            if (!name.startsWith(root + path.sep)) throw new Error('outside simulator root');
            const bytes = await fs.promises.readFile(name);
            res.writeHead(200, {'content-type': path.extname(name) === '.js' ? 'text/javascript' : path.extname(name) === '.html' ? 'text/html' : 'application/octet-stream'});
            res.end(bytes);
        } catch { res.writeHead(404); res.end(); }
    });
    await new Promise(done => server.listen(0, '127.0.0.1', done));
    let browser;
    try {
        browser = await chromium.launch(process.env.BW_PXT_CLOCK_BROWSER_EXECUTABLE ? {executablePath: process.env.BW_PXT_CLOCK_BROWSER_EXECUTABLE} : {});
        for (const schedule of schedules) {
            let result;
            try { result = await recordOne(browser, server.address().port, built.outfiles['binary.js'], schedule, {seconds, fps, seed, entropy, globalsOf, captureMusic, stopOnPostedError, observeControlReset, wholeMilliseconds, songClock, storedState}); }
            catch (e) { result = {status: 'error', error: String(e?.message || e).slice(0, 500), samples: []}; }
            await onResult(schedule.name, result);
        }
    } finally { try { await browser?.close(); } catch { /* the watchdog also reaps the tree */ } await new Promise(done => server.close(done)); }
}

// Songs take their ticks from a Web Worker, whose timers follow real time and not the
// paused clock, so two recordings of one song differ. This runs the simulator's own
// worker source on the page's timers. A worker's setInterval takes whole milliseconds and
// repeats no faster than every 4.
function runSongsOnPageClock() {
    const prefix = 'data:application/javascript,', NativeWorker = window.Worker;
    window.Worker = class {
        constructor(url, options) {
            const source = String(url).startsWith(prefix) ? decodeURIComponent(String(url).slice(prefix.length)) : '';
            if (!source.includes('https://github.com/cwilso/metronome/')) return new NativeWorker(url, options);
            const listeners = new Set(), received = [];
            this.addEventListener = (_type, listener) => listeners.add(listener);
            this.removeEventListener = (_type, listener) => listeners.delete(listener);
            const send = data => { for (const listener of [...listeners]) listener({data}); };
            const timers = new Set();
            this.postMessage = data => { for (const listener of received) listener({data}); };
            this.terminate = () => { timers.forEach(clearInterval); listeners.clear(); };
            new Function('addEventListener', 'postMessage', 'setInterval', 'clearInterval', source)(
                (_type, listener) => received.push(listener),
                data => data === 'ready' ? setTimeout(send, 0, data) : send(data),
                (callback, ms) => {
                    const timer = setInterval(callback, Math.max(4, Math.trunc(ms)));
                    timers.add(timer);
                    return timer;
                },
                timer => { timers.delete(timer); clearInterval(timer); });
        }
    };
}

async function recordOne(browser, port, code, schedule, {seconds, fps, seed, entropy, globalsOf, captureMusic, stopOnPostedError, observeControlReset, wholeMilliseconds, songClock, storedState}) {
    const context = await browser.newContext();
    try {
        await preparePxtInitialClock(context);
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(String(error.message).slice(0, 500)));
        await page.goto(`http://127.0.0.1:${port}/simulator.html`);
        await assertPxtInitialClock(page);
        await bootstrapPxtProfilerClock(page);
        // Fractional intervals leave rounding errors in the paused clock's Date.now(),
        // for example 235.99999999999997. A browser's is always a whole number.
        if (wholeMilliseconds) await page.evaluate(() => { const now = Date.now; Date.now = () => Math.round(now()); });
        if (songClock) await page.evaluate(runSongsOnPageClock);
        await page.evaluate(({code, seed, entropy, prng, skip, seeds, snapshotSource, captureMusic, stopOnPostedError, observeControlReset, storedState}) => {
            pxsim.AudioContextManager.mute(true);
            if (observeControlReset) {
                const postMessage = pxsim.Runtime.postMessage;
                pxsim.Runtime.postMessage = function (message) {
                    if (message.type === 'simulator' && message.command === 'restart' && message.controlReset) {
                        window.__bwControlReset = true;
                    }
                    return postMessage.call(this, message);
                };
            }
            if (captureMusic) {
                window.__bwMusicTrace = [];
                const queue = pxsim.music.queuePlayInstructions;
                const song = pxsim.music._sequencerPlaySong;
                const trace = (kind, when, bytes, loop = false) => {
                    if (window.__bwMusicTrace.length < 512) {
                        window.__bwMusicTrace.push({kind, now: performance.now(), when, loop, bytes: Array.from(bytes)});
                    }
                };
                pxsim.music.queuePlayInstructions = (when, buffer) => {
                    trace('instructions', when, buffer.data);
                    return queue(when, buffer);
                };
                pxsim.music._sequencerPlaySong = (id, buffer, loop) => {
                    trace('song', 0, buffer.data, loop);
                    return song(id, buffer, loop);
                };
            }
            window.__bwDraw = (0, eval)(prng)(seed, entropy === 'constant', skip, seeds); Math.random = window.__bwDraw;
            window.__bwSnapshot = (0, eval)(snapshotSource);
            const msg = {type: 'run', id: 'bw-differential', code, options: {}, mute: true, ...(storedState && {storedState})};
            const runtime = new pxsim.Runtime(msg); window.__bwPxtRuntime = runtime;
            // A posted guest error ends the recording for the Linux AOT probes. The differential
            // (child.mjs) passes stopOnPostedError: false: there a fault kills one fiber while
            // the others run on, and that continuation is what the fault tests compare.
            if (stopOnPostedError) runtime.postError = error => { window.__bwPxtError = String(error?.message ?? error).slice(0, 500); };
            return runtime.board.initAsync(msg).then(() => {
                const state = runtime.board.screenState;
                const showImage = state.showImage;
                state.showImage = function (image) {
                    const result = showImage.call(this, image);
                    this.__bwDrawnPalette = this.palette;
                    return result;
                };
                runtime.run(() => { window.__bwPxtDone = true; });
            });
        }, {code, seed, entropy, prng: PRNG_SOURCE, skip: PXT_PLATFORM_DRAWS, seeds: PXT_SEED_DRAWS, snapshotSource: PXT_SNAPSHOT_SOURCE, captureMusic, stopOnPostedError, observeControlReset, storedState});
        const times = sampleTimes(seconds, fps), samples = [];
        let now = 0, error = null, controlResetMs;
        for (let k = 0; k < times.length; k++) {
            for (const edge of schedule.edgesAt(k)) {
                if (edge.kind === 'prompt-key') {
                    const active = page.locator('input[type="text"]:focus');
                    if (await active.count() !== 1) throw new Error('No focused Arcade system-keyboard prompt');
                    await active.press(edge.key);
                    continue;
                }
                if (edge.kind === 'browser-key') {
                    await page.evaluate(({code, down}) => {
                        const names = {8: 'Backspace', 9: 'Tab', 13: 'Enter', 16: 'Shift', 17: 'Control',
                            18: 'Alt', 20: 'CapsLock', 32: ' ', 33: 'PageUp', 34: 'PageDown',
                            35: 'End', 36: 'Home', 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight',
                            40: 'ArrowDown', 46: 'Delete', 91: 'Meta', 186: ';', 187: '=',
                            188: ',', 189: '-', 190: '.', 191: '/', 192: String.fromCharCode(96),
                            219: '[', 220: String.fromCharCode(92), 221: ']', 222: "'"};
                        const which = code >= 1018 ? 17 : code >= 1016 ? 16 : code;
                        const location = code >= 1016 ? 1 + code % 2 : 0;
                        const key = names[which] ?? String.fromCharCode(which);
                        const event = new KeyboardEvent(down ? 'keydown' : 'keyup', {key, location});
                        window.__bwPxtRuntime.board.setKey(which, down, event);
                    }, edge);
                    continue;
                }
                if (edge.kind === 'pointer') {
                    await page.evaluate(({event, button, x, y, dx, dy}) => {
                        const board = window.__bwPxtRuntime.board;
                        const mouse = board.mouseState;
                        if (event === 'wheel') {
                            mouse.onWheelEvent(dx, dy, 0);
                            return;
                        }
                        const inside = x >= 0 && x < 160 && y >= 0 && y < 120;
                        const wasInside = Boolean(window.__bwReplayPointerInside);
                        const send = type => mouse.onEvent({type: 'pointer' + type, button}, x, y);
                        if (inside !== wasInside) {
                            window.__bwReplayPointerInside = inside;
                            send(inside ? 'over' : 'out');
                            send(inside ? 'enter' : 'leave');
                        }
                        if (inside) send(event);
                        // Replay the simulator's accelerometer listener on its own surface.
                        // Logical pixels are converted to its normalized pointer coordinates.
                        const surface = board.accelerometerState?.element;
                        if (surface && event === 'move') {
                            if (!window.__bwReplayTiltOwnsPointer) {
                                window.__bwReplayTiltOwnsPointer = true;
                                // A CSS tilt can move the body boundary across Chromium's
                                // stationary pointer and generate an unscheduled leave.
                                surface.addEventListener(pxsim.pointerEvents.leave, event => {
                                    if (event.isTrusted) event.stopImmediatePropagation();
                                }, true);
                            }
                            if (inside) {
                                const {width, height} = surface.getBoundingClientRect();
                                const move = new Event(pxsim.pointerEvents.move);
                                Object.assign(move, {clientX: width * x / 160, clientY: height * y / 120});
                                surface.dispatchEvent(move);
                            } else if (wasInside) {
                                surface.dispatchEvent(new Event(pxsim.pointerEvents.leave));
                            }
                        }
                    }, edge);
                    continue;
                }
                await page.evaluate(({button, down, player}) => {
                    const board = window.__bwPxtRuntime.board;
                    if (player > 1) board.handleKeyEvent(button, down, player - 1);
                    else board.setButton(button, down);
                }, {button: PXT_BUTTON[edge.button], down: edge.down, player: edge.player});
            }
            if (times[k] > now) { await page.clock.runFor(times[k] - now); now = times[k]; }
            const observation = await page.evaluate(globals => window.__bwPxtError ?
                {error: window.__bwPxtError} : {
                    snap: window.__bwSnapshot(globals), resetRequested: !!window.__bwControlReset
                }, globalsOf);
            error = errors[0] || observation.error || null;
            if (error) break;
            const {snap} = observation;
            samples.push({k, t: times[k], ...snap});
            if (observation.resetRequested) {
                controlResetMs = times[k];
                break;
            }
            if (snap.dead) break;
        }
        // The saved settings, with which MakeCode starts the program again after control.reset().
        const settings = storedState ? await page.evaluate(() => window.__bwPxtRuntime.board.storedState) : undefined;
        const musicTrace = captureMusic ? await page.evaluate(() => window.__bwMusicTrace) : undefined;
        return {status: error ? 'error' : 'ok', error, ...packSamples(samples),
            ...(musicTrace && {musicTrace}), ...(settings && {storedState: settings}), ...(controlResetMs !== undefined && {controlResetMs})};
    } finally { await context.close().catch(() => {}); }
}
