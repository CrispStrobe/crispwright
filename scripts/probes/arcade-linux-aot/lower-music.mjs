// SPDX-License-Identifier: BSD-3-Clause
// Frequency table and fixed melodies from PXT's MIT-licensed mixer (Microsoft).
// The pinned Arcade distribution carries the original license.
const FREQUENCIES = Buffer.from(
    '1f00210023002500270029002c002e003100340037003a003e004100450049004e00520057005c00620068006e00' +
    '75007b0083008b0093009c00a500af00b900c400d000dc00e900f70006011501260137014a015d01720188019f01' +
    'b801d201ee010b022a024b026e029302ba02e40210033f037003a403dc03170455049704dd0427057505c8052006' +
    '7d06e0064907b8072d08a9082d09b9094d0aea0a900b400cfa0cc00d910e6f0f5a1053115b1272139a14d4152017' +
    '8018f519801b231dde1e', 'hex');
const PRESETS = new Map(Object.entries({
    baDing: 'b5:1 e6:3', wawawawaa: '~15 e3:3 r:1 d#:3 r:1 d:4 r:1 c#:8',
    jumpUp: 'c5:1 d e f g', jumpDown: 'g5:1 f e d c', powerUp: 'g4:1 c5 e g:2 e:1 g:3',
    powerDown: 'g5:1 d# c g4:2 b:1 c5:3', magicWand: 'F#6:1-300 G# A# B C7# D# F F# G# A# B:6',
    siren: 'a4 d5 a4 d5 a4 d5', pewPew: '!1200,200^50', knock: '~4 @0,0,255,150 !300,1 !211,1',
    footstep: '~4 @0,0,60,50 !200,1', thump: '~4 @0,0,255,150 !100,1',
    smallCrash: '~4 @10,490,0,1 !800,1', bigCrash: '~4 @10,990,0,1 !400,1',
    zapped: '~16 @10,490,0,0 !1600,500^1', buzzer: '~16 @10,0,255,250 !2000,300',
    sonar: '~16 @10,1500,0,0 !200,1 !200,1500^190', spooky: '~16 @700,1300,0,0 !100,1 ~18 !108,2000',
    beamUp: '~18 @10,1500,0,0 !200,1500^4000'
}));
const PITCH = {c: 1, d: 3, e: 5, f: 6, g: 8, a: 10, b: 12};
const MODES = new Map([['UntilDone', 'once'], ['InBackground', 'background'], ['LoopingInBackground', 'loop']]);
const WAVE_SHAPES = new Map([['Sine', 3], ['Sawtooth', 2], ['Triangle', 1], ['Square', 15], ['Noise', 18]]);
// Frequency shift of the alternating steps. Tremolo shifts the volume instead.
const SOUND_EFFECTS = new Map([['None', 0], ['Tremolo', 0], ['Vibrato', 100], ['Warble', 1000]]);
// The order of the host's effects for a randomized sound.
const RANDOM_EFFECTS = ['None', 'Vibrato', 'Tremolo', 'Warble'];
const DEFAULT_VOLUME = 128;
const MAX_DURATION = 120000;
const MAX_SPANS = 24000;

function pitch (key, reject, silentOutside = false) {
    if (silentOutside && key * 2 >= FREQUENCIES.length) return 0;
    if (!Number.isInteger(key) || key < 0 || key * 2 >= FREQUENCIES.length) reject('An Arcade note is outside the pinned frequency table.');
    return FREQUENCIES.readUInt16LE(key * 2);
}

function sampler (reject) {
    const spans = [];
    function note (start, duration, waveform, times, at) {
        if (start + duration > MAX_DURATION + 5000 || ![1, 2, 3, 4, 5, 11, 12, 13, 14, 15, 16, 17, 18].includes(waveform)) {
            reject('Use a supported Arcade waveform and a bounded note duration.');
        }
        let phase = 0;
        for (let i = 1; i < times.length; i++) {
            const from = times[i - 1], to = times[i];
            if (to <= from) continue;
            const [low, gain] = at(from);
            const [high, endGain] = at(to);
            const length = Math.round((start + to) * 48) - Math.round((start + from) * 48);
            if (length && (gain || endGain)) spans.push([
                Math.round((start + from) * 48), length, waveform, low, high, gain, endGain, phase
            ]);
            phase = (phase + (low + high) * (to - from) / 2000) % (waveform >= 16 ? 64 : 1);
            if (spans.length > MAX_SPANS) reject('The Arcade sound exceeds the native synthesizer event limit.');
        }
    }
    function finish (duration) {
        if (!Number.isFinite(duration) || duration < 1 || duration > MAX_DURATION) reject('Use Arcade sounds lasting at most two minutes.');
        spans.sort((a, b) => a[0] - b[0]);
        const end = spans.reduce((latest, span) => Math.max(latest, span[0] + span[1]), 0);
        return {spans, duration: Math.round(duration * 48), end};
    }
    return {note, finish};
}

// A sixteenth note lasts floor(15000 / tempo) milliseconds.
const MAX_TEMPO = 15000;

function clamp (n, low, high) {
    return Math.max(low, Math.min(high, n));
}

function envelopeAt ({attack, decay, sustain, release, amplitude}, time, gate) {
    if (time > gate) return release ?
        envelopeAt({attack, decay, sustain, release, amplitude}, gate, gate) * clamp(1 - (time - gate) / release, 0, 1) : 0;
    if (time < attack) return amplitude * time / attack;
    if (time < attack + decay) return amplitude * (1 - (1 - sustain) * (time - attack) / decay);
    return amplitude * sustain;
}

function envelopePoints (envelope, gate) {
    return [envelope.attack, envelope.attack + envelope.decay].filter(time => time < gate)
        .concat(gate, gate + envelope.release);
}

function uniqueTimes (values, total) {
    return [...new Set([0, ...values.filter(t => t > 0 && t < total), total])].sort((a, b) => a - b);
}

function formatEditorMelody (text, tempo, reject) {
    let highC = false;
    return text.trim().split(/\s+/).map((token, index) => {
        if (!/^(?:[A-G]\d?|-)$/.test(token)) reject('Use literal Arcade melody notes C through B with an optional octave, or a rest (-).');
        let note = token;
        if (note === '-') note = 'R';
        else if (note === 'C5') highC = true;
        else if (highC) {
            note += '4';
            highC = false;
        }
        return index === 0 ? note + '-' + tempo : note;
    }).join(' ');
}

// PXT's playMelody appends an octave after C5 even to a note that has one, so "C5 E5" plays C5 E54.
// Its melody player rests for a note outside the frequency table and keeps the octave.
function melodyScore (text, reject, silentOutside = false) {
    const synth = sampler(reject);
    const stopPoints = [];
    let elapsed = 0, poll = 0, octave = 4, beat = 4, tempo = 120, wave = 1;
    let env = {attack: 0, decay: 0, sustain: 1, release: 0, amplitude: 1};
    for (const word of text.trim().split(/\s+/)) {
        const shape = /^~(\d+)$/.exec(word);
        const adsr = /^@(\d+),(\d+),(\d+),(\d+)$/.exec(word);
        const explicit = /^!(\d+),(\d+)(?:\^(\d+))?$/.exec(word);
        if (shape) { wave = +shape[1]; continue; }
        if (adsr) {
            env = {attack: +adsr[1], decay: +adsr[2], sustain: +adsr[3] / 255, release: +adsr[4], amplitude: 1};
            continue;
        }
        let hz, endHz, gate;
        if (explicit) {
            hz = +explicit[1];
            endHz = explicit[3] ? +explicit[3] : hz;
            gate = +explicit[2];
        } else {
            const match = /^([a-gr])([#b]?)(\d*)([#b]?)(?::(\d+))?(?:-(\d+))?$/i.exec(word);
            if (!match || (match[2] && match[4])) reject('Unsupported Arcade melody token.');
            const [, key, early, oct, late, duration, speed] = match;
            if (oct) octave = +oct;
            if (duration) beat = clamp(+duration, 1, 16);
            if (speed) tempo = +speed;
            if (!tempo || tempo > MAX_TEMPO) reject(`Use a melody tempo from 1 through ${MAX_TEMPO} BPM.`);
            const accidental = early || late;
            hz = key.toLowerCase() === 'r' ? 0 :
                pitch(PITCH[key.toLowerCase()] + (accidental === '#' ? 1 : accidental ? -1 : 0) + 12 * (octave - 1), reject, silentOutside);
            endHz = hz;
            gate = beat * Math.floor(15000 / tempo);
        }
        if (elapsed + gate + env.release > MAX_DURATION || !gate || hz > 20000 || endHz > 20000) {
            reject('Use a bounded Arcade melody with audio-range frequencies.');
        }
        if (hz) {
            const total = gate + env.release;
            synth.note(elapsed, total, wave, uniqueTimes(envelopePoints(env, gate), total), t =>
                [hz + (endHz - hz) * t / total, envelopeAt(env, t, gate)]);
        }
        elapsed += gate;
        // The pinned MelodyPlayer queues ahead. A stop during its sleep
        // still waits for the notes it had queued before the next scan.
        if (elapsed - poll > 200) {
            poll = elapsed - 100;
            stopPoints.push([poll * 48, elapsed * 48]);
        }
    }
    stopPoints.push([elapsed * 48, elapsed * 48]);
    return {...synth.finish(elapsed), stopPoints};
}

// After its tracks a song can list, by track id, one velocity for each note event.
// The pinned decoder stops at the first id that names no track.
function songVelocities (data) {
    const events = new Map(), velocities = new Map();
    const size = at => at + 2 <= data.length ? data.readUInt16LE(at) : 0;
    let cursor = 7;
    for (let track = 0; track < data[6]; track++) {
        const id = data[cursor], notes = cursor + 4 + size(cursor + 2), end = notes + 2 + size(notes);
        let count = 0;
        for (cursor = notes + 2; cursor < end; cursor += 5 + (data[cursor + 4] ?? 0)) count++;
        if (!events.has(id)) events.set(id, count);
    }
    while (cursor < data.length && events.has(data[cursor])) {
        const count = events.get(data[cursor]);
        velocities.set(data[cursor], [...data.subarray(cursor + 1, cursor + 1 + count)]);
        cursor += 1 + count;
    }
    return velocities;
}

function songScore (hex, reject) {
    if (!/^(?:[\da-f]{2}){7,65536}$/i.test(hex)) reject('Expected a bounded hexadecimal Arcade song.');
    const data = Buffer.from(hex, 'hex');
    const u16 = at => data.readUInt16LE(at);
    const tempo = u16(1), beats = data[3], ticks = data[4], measures = data[5], tracks = data[6];
    const totalTicks = beats * ticks * measures;
    const millis = tick => tick * 60000 / (tempo * ticks);
    if (data[0] !== 0 || !tempo || !totalTicks || millis(totalTicks) > MAX_DURATION || tracks > 16) {
        reject('Unsupported Arcade song version, duration or track count.');
    }
    const synth = sampler(reject);
    const velocities = songVelocities(data);
    const readEnvelope = at => ({attack: u16(at), decay: u16(at + 2), sustain: u16(at + 4) / 1024,
        release: u16(at + 6), amplitude: u16(at + 8)});
    let cursor = 7;
    for (let track = 0; track < tracks; track++) {
        if (cursor + 6 > data.length) reject('Truncated Arcade song track.');
        const trackStart = cursor;
        const drum = data[cursor + 1] !== 0;
        const instrument = cursor + 4, instrumentEnd = instrument + u16(cursor + 2);
        if (instrumentEnd + 2 > data.length || (!drum && instrumentEnd - instrument !== 28)) {
            reject('Invalid Arcade song instrument length.');
        }
        const drums = [];
        if (drum) {
            for (let at = instrument; at < instrumentEnd;) {
                const end = at + 5 + data[at] * 7;
                if (end > instrumentEnd || !data[at]) reject('Invalid Arcade drum instrument length.');
                drums.push({at, end});
                at = end;
            }
        }
        cursor = instrumentEnd + 2;
        const end = cursor + u16(instrumentEnd);
        if (end > data.length) reject('Truncated Arcade song note data.');
        let previousTick = -1;
        const trackVelocities = velocities.get(data[trackStart])?.values();
        // Only the first track with an id takes its velocities.
        velocities.delete(data[trackStart]);
        while (cursor < end) {
            if (cursor + 5 > end) reject('Truncated Arcade song note event.');
            const startTick = u16(cursor), endTick = u16(cursor + 2), voices = data[cursor + 4];
            cursor += 5;
            if (!voices || voices > 16 || cursor + voices > end || startTick <= previousTick ||
                startTick >= totalTicks || endTick < startTick || endTick > totalTicks) {
                reject('Invalid timing or polyphony in an Arcade song note event.');
            }
            previousTick = startTick;
            const start = millis(startTick), gate = millis(endTick - startTick);
            const velocity = trackVelocities?.next().value ?? 128;
            if (velocity > 128) reject('Use Arcade song note velocities up to 128.');
            for (let voice = 0; voice < voices; voice++) {
                const encoded = data[cursor++] & 63;
                if (drum) {
                    const hit = drums[encoded];
                    if (!hit) reject('An Arcade song note refers to a missing drum instrument.');
                    let frequency = u16(hit.at + 1), level = u16(hit.at + 3) * velocity / 131072, elapsed = 0;
                    for (let at = hit.at + 5; at < hit.end; at += 7) {
                        const nextFrequency = u16(at + 1), nextLevel = u16(at + 3) * velocity / 131072, span = u16(at + 5);
                        synth.note(start + elapsed, span, data[at], [0, span], t =>
                            [frequency + (nextFrequency - frequency) * t / span, level + (nextLevel - level) * t / span]);
                        frequency = nextFrequency;
                        level = nextLevel;
                        elapsed += span;
                    }
                    synth.note(start + elapsed, 10, data[hit.end - 7], [0, 10], t => [frequency, level * (1 - t / 10)]);
                } else {
                    const hz = pitch(encoded + (data[instrument + 27] - 2) * 12, reject);
                    const amp = readEnvelope(instrument + 1), freq = readEnvelope(instrument + 11);
                    const total = gate + amp.release;
                    const amplitudeLfo = u16(instrument + 22), pitchLfo = u16(instrument + 25);
                    const periods = [data[instrument + 21], data[instrument + 24]];
                    const points = [...envelopePoints(amp, gate), ...(freq.amplitude ? envelopePoints(freq, gate) : [])];
                    if (amplitudeLfo || pitchLfo) for (let t = 50; t < total; t += 50) points.push(t);
                    synth.note(start, total, data[instrument], uniqueTimes(points, total), t => [
                        clamp(hz + envelopeAt(freq, t, gate) + Math.cos(t * periods[1] * Math.PI / 500) * pitchLfo, 0, 20000),
                        clamp((envelopeAt(amp, t, gate) + Math.cos(t * periods[0] * Math.PI / 500) * amplitudeLfo) / 1024, 0, 1) * velocity / 128
                    ]);
                }
            }
        }
    }
    return synth.finish(millis(totalTicks));
}

export function arcadeMusic (ts, {name, call, integer, orderedIntegers, refuse, storedSound, fixedVolume}, projectFiles) {
    const declarations = [];
    const presetSymbols = new Map();
    function preset (node, id) {
        if (!PRESETS.has(id)) refuse(node, 'Expected a pinned Arcade melody preset.');
        return {preset: id, melody: true, score: () => melodyScore(PRESETS.get(id), message => refuse(node, message))};
    }
    function score (node) {
        node = storedSound(node) || node;
        if (!ts.isCallExpression(node)) refuse(node, 'Use an inline Arcade sound playable.');
        const api = name(node.expression);
        const reject = message => refuse(node, message);
        if (api === 'music.melodyPlayable') return preset(node, name(call(node, 1)[0]).replace(/^music\./, ''));
        if (api === 'music.stringPlayable') {
            const [notes, speed] = call(node, 2);
            if (!ts.isStringLiteralLike(notes)) refuse(notes, 'Use literal Arcade editor melody notes.');
            return {melody: true, score: () => melodyScore(formatEditorMelody(notes.text, integer(speed, 1, MAX_TEMPO), reject), reject, true)};
        }
        if (api === 'music.tonePlayable') {
            const [pitchNode, length] = call(node, 2);
            const hz = integer(pitchNode, 1, 20000), duration = integer(length, 1, 2000);
            return {volume: 255, score: () => {
                const synth = sampler(reject);
                synth.note(0, duration, 3, [0, duration], () => [hz, 1]);
                const end = duration * 48;
                return {...synth.finish(duration), stopPoints: [[end, end]]};
            }};
        }
        if (api === 'music.createSong') {
            const [data] = call(node, 1);
            if (!ts.isTaggedTemplateExpression(data) || !ts.isNoSubstitutionTemplateLiteral(data.template)) {
                refuse(data, 'Use literal hex or a declared Arcade song asset.');
            }
            if (name(data.tag) === 'hex') return {volume: 255, score: () => songScore(data.template.text.replace(/\s/g, ''), reject)};
            if (name(data.tag) !== 'assets.song') refuse(data, 'Use literal hex or a declared Arcade song asset.');
            const key = data.template.text.trim();
            const matches = [];
            for (const [filename, source] of Object.entries(projectFiles || {})) {
                if (!filename.endsWith('.g.jres')) continue;
                for (const [id, resource] of Object.entries(JSON.parse(source))) {
                    if (resource?.mimeType === 'application/mkcd-song' &&
                        [id, resource.id, resource.displayName].includes(key)) matches.push(resource.data);
                }
            }
            if (matches.length !== 1 || typeof matches[0] !== 'string') refuse(data, 'Expected a unique declared Arcade song asset.');
            return {volume: 255, score: () => songScore(matches[0], reject)};
        }
        if (api === 'music.createSoundEffect') {
            const [shape, from, to, start, end, ms, effect, curve] = call(node, 8);
            const wave = WAVE_SHAPES.get(name(shape).replace(/^WaveShape\./, ''));
            const kind = name(curve).replace(/^InterpolationCurve\./, '');
            const modulation = name(effect).replace(/^SoundExpressionEffect\./, '');
            if (!wave || !['Linear', 'Curve', 'Logarithmic'].includes(kind) || !SOUND_EFFECTS.has(modulation)) {
                refuse(node, 'Use a supported Arcade waveform, interpolation curve and SoundExpressionEffect.');
            }
            const tremolo = modulation === 'Tremolo';
            if (tremolo && !fixedVolume()) {
                refuse(effect, 'Use SoundExpressionEffect.Tremolo without changing the Arcade music volume.');
            }
            const low = integer(from, 0, 20000), high = integer(to, 0, 20000);
            const initial = integer(start, 0, 255), final = integer(end, 0, 255), duration = integer(ms, 5, 60000);
            return {volume: 255, score: () => {
                const synth = sampler(reject);
                const simple = kind === 'Linear' && modulation === 'None';
                const count = simple ? 2 : Math.min(20, Math.floor(duration / 5));
                // A single step holds no interval, so PXT queues no sound.
                if (count < 2) return synth.finish(duration);
                const width = Math.floor(duration / (count - 1));
                const points = Array.from({length: count}, (_, i) => i * width);
                const value = index => {
                    // PXT truncates each value, so these follow its order of operations.
                    const time = index * (duration / (simple ? 1 : count));
                    const side = index % 2 ? 1 : -1;
                    const pitch = kind === 'Curve' ? low + (high - low) * Math.sin(time / duration * (Math.PI / 2)) :
                        kind === 'Logarithmic' ? low + Math.log(1 + 9 * (time / duration)) / Math.log(10) * (high - low) :
                            low + time * (high - low) / duration;
                    const hz = Math.max(0, pitch + side * SOUND_EFFECTS.get(modulation));
                    // PXT writes the volume at launch out of 1024. Playback applies the volume out of 255.
                    const level = initial + time * (final - initial) / duration;
                    if (!fixedVolume()) return [Math.trunc(hz), level / 1024];
                    const volume = level / 255 * DEFAULT_VOLUME + (tremolo ? side * 500 : 0);
                    return [Math.trunc(hz), Math.trunc(clamp(volume, 0, 1023)) / 1024 * 255 / DEFAULT_VOLUME];
                };
                const at = time => value(Math.round(time / width));
                synth.note(0, width * (count - 1), wave, points, at);
                return synth.finish(duration);
            }};
        }
        refuse(node, 'Unsupported Arcade music playable.');
    }
    // music.randomizeSound draws a new sound at each launch, so the host builds it.
    function randomSound (node) {
        const [authored] = call(node, 1);
        const sound = storedSound(authored) || authored;
        if (!ts.isCallExpression(sound) || name(sound.expression) !== 'music.createSoundEffect') {
            refuse(authored, 'Randomize an Arcade sound made with music.createSoundEffect.');
        }
        const [shape, from, to, start, end, ms, effect] = call(sound, 8);
        const wave = WAVE_SHAPES.get(name(shape).replace(/^WaveShape\./, ''));
        const kind = RANDOM_EFFECTS.indexOf(name(effect).replace(/^SoundExpressionEffect\./, ''));
        if (!wave || kind < 0) refuse(sound, 'Use a supported Arcade waveform and SoundExpressionEffect.');
        const values = [integer(from, 0, 20000), integer(to, 0, 20000), integer(start, 0, 255), integer(end, 0, 255),
            integer(ms, 5, 60000)];
        return `${wave}, (const int32_t[]){${values.join(', ')}}, ${kind}`;
    }
    function playback (form, inspectMode = false) {
        const api = name(form.expression);
        if (api === 'music.play') {
            const [item, modeNode] = call(form, 2);
            const mode = MODES.get(name(modeNode).replace(/^music\.PlaybackMode\./, ''));
            if (!mode) refuse(modeNode, 'Use an Arcade PlaybackMode member.');
            if (inspectMode) return mode;
            if (ts.isCallExpression(item) && name(item.expression) === 'music.tonePlayable') {
                const tone = call(item, 2);
                const literals = tone.map(node => ts.isNumericLiteral(node) ||
                    ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken &&
                    ts.isNumericLiteral(node.operand));
                if (!literals.every(Boolean)) {
                    if (literals[0]) integer(tone[0], 1, 20000);
                    if (literals[1]) integer(tone[1], 1, 2000);
                    return {mode, tone};
                }
            }
            if (ts.isCallExpression(item) && name(item.expression) === 'music.randomizeSound') {
                return {mode, random: randomSound(item)};
            }
            if (item.kind === ts.SyntaxKind.NullKeyword) return {mode, missing: true};
            return {...score(item), mode};
        }
        if (api === 'music.playMelody') {
            if (inspectMode) return 'once';
            const [notes, speed] = call(form, 2);
            if (!ts.isStringLiteralLike(notes)) refuse(notes, 'Use literal Arcade editor melody notes.');
            return {mode: 'once', volume: 255, melody: true, score: () => melodyScore(formatEditorMelody(notes.text, integer(speed, 1, MAX_TEMPO),
                message => refuse(notes, message)), message => refuse(notes, message), true)};
        }
        const direct = /^music\.([A-Za-z]+)\.(play|loop|playUntilDone)$/.exec(api);
        if (!direct || !PRESETS.has(direct[1])) return null;
        const mode = direct[2] === 'loop' ? 'loop' : direct[2] === 'play' ? 'background' : 'once';
        if (inspectMode) return mode;
        const [volume] = call(form, form.arguments.length ? 1 : 0);
        return {...preset(form, direct[1]), mode, volume: volume ? integer(volume, 0, 255) : 255};
    }
    function declare (form, recipe, mayLoop) {
        let symbol = recipe.preset && presetSymbols.get(recipe.preset);
        if (!symbol) {
            const {spans, duration, end, stopPoints} = recipe.score();
            if (mayLoop && end > duration * 8) refuse(form, 'The Arcade loop release overlaps too many repetitions.');
            symbol = 'arcade_score_' + declarations.length;
            if (spans.length) {
                const rows = spans.map(span => '    {' + span.map(value => Number(value.toFixed(7))).join(', ') + '}');
                declarations.push(`static const struct arcade_audio_span ${symbol}_spans[] = {\n${rows.join(',\n')}\n};`);
            }
            if (stopPoints?.length) {
                const rows = stopPoints.map(([poll, queued]) => `    {${poll}, ${queued}}`).join(',\n');
                declarations.push(`static const struct arcade_music_stop_point ${symbol}_stops[] = {\n${rows}\n};`);
            }
            declarations.push(`static const struct arcade_score ${symbol} = {${duration}, ${end}, ${spans.length}, ${spans.length ? symbol + '_spans' : 'NULL'}, ${stopPoints?.length || 0}, ${stopPoints?.length ? symbol + '_stops' : 'NULL'}, ${Boolean(recipe.melody)}};`);
            if (recipe.preset) presetSymbols.set(recipe.preset, symbol);
        }
        return symbol;
    }
    function finishScore (form, item, mayLoop, legacy = false) {
        if (item.kind === ts.SyntaxKind.NullKeyword) return ['NULL', -1];
        const recipe = legacy ? preset(item, name(item).replace(/^music\./, '')) : score(item);
        return ['&' + declare(form, recipe, mayLoop), recipe.volume ?? -1];
    }
    function finishDefaults (form) {
        return ['wawawawaa', 'powerUp'].map((id, win) =>
            'game_set_default_finish_score(' + win + ', &' + declare(form, preset(form, id), false) + ');');
    }
    function emit (form, scope, resume, fiberStep, underDialog) {
        const recipe = playback(form);
        if (!recipe) return null;
        if (recipe.missing) return 'game_play_missing_sound(__FILE__, __LINE__);';
        if (recipe.mode === 'once' && !resume && !fiberStep) {
            refuse(form, 'Use blocking Arcade music in startup, controller or background scripts.');
        }
        if (recipe.tone) {
            return orderedIntegers(recipe.tone, scope, ([pitch, duration]) => fiberStep ?
                `game_play_tone_playable_fiber(${pitch}, ${duration}, fiber, ${fiberStep}, ${underDialog}, __FILE__, __LINE__)` :
                `game_play_tone_playable(${pitch}, ${duration}, ${recipe.mode === 'loop'}, ${resume || 'NULL'}, __FILE__, __LINE__)`) + ';';
        }
        if (recipe.random) {
            return fiberStep ? `game_play_random_sound_fiber(${recipe.random}, fiber, ${fiberStep}, ${underDialog});` :
                `game_play_random_sound(${recipe.random}, ${recipe.mode === 'loop'}, ${resume || 'NULL'});`;
        }
        const symbol = declare(form, recipe, recipe.mode === 'loop');
        if (fiberStep) return `game_play_score_fiber(&${symbol}, ${Boolean(recipe.preset)}, ${recipe.volume ?? '-1'}, fiber, ${fiberStep}, ${underDialog});`;
        return `game_play_score(&${symbol}, ${recipe.mode === 'loop'}, ${Boolean(recipe.preset)}, ${recipe.volume ?? '-1'}, ${resume || 'NULL'});`;
    }
    function preparesBackgroundSong (form) {
        if (name(form.expression) !== 'music.play') return false;
        const [item] = call(form, 2);
        return ts.isCallExpression(item) && name(item.expression) === 'music.createSong' && playback(form, true) !== 'once';
    }

    return {declarations, emit, check: score, finishScore, finishDefaults, preparesBackgroundSong, waits: form => playback(form, true) === 'once'};
}
