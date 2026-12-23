// SPDX-License-Identifier: BSD-3-Clause
// ROBOT-MATS: the Challenge Mats panel scores a run the pane records. The pane's own
// frame/sampling methods are driven at a controlled boundary (a scripted pose per
// simulated time, no physics); the panel is the real component, rendered.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';

import {createMat, ovalCentreAt} from '../overlay/scratch-gui/src/lib/bw-sim/world/mats.js';
import {getChallengeMat, computeOffTrackDistance, scoreRecordedRun, CHALLENGE_MAT_IDS} from '../overlay/scratch-gui/src/lib/robot-challenge-mats.js';
import * as telemetry from '../overlay/scratch-gui/src/lib/robot-mat-telemetry.js';
import * as uiState from '../overlay/scratch-gui/src/lib/robot-mats-ui-state.js';
import {createChallengeRun} from '../overlay/scratch-gui/src/lib/bw-sim/world/challenges.js';
import * as history from '../overlay/scratch-gui/src/lib/bw-sim/measurements/history.js';

const {
    CHALLENGE_MAT_FLOORS, MAT_SAMPLE_MS, challengeMatFloor, challengeMatFloorLoaded, createMatTelemetryRun,
    matTelemetryDue, outlineCentre, recordMatTelemetry, worldToMatPlane
} = telemetry;
const OVAL = 'line-follower-oval';
const LAP_M = createMat('line-oval').centreLineLengthM;

// ---- the scripted robot: an outline (a 10 cm square) whose centre rides the world oval ----
const outlineAt = ([x, z]) => [[x - 0.05, z - 0.05], [x + 0.05, z - 0.05], [x - 0.05, z + 0.05], [x + 0.05, z + 0.05]];
const lapPose = (lapMs, driftM = 0) => timeMs => {
    const s = LAP_M * Math.min(timeMs, lapMs) / lapMs;
    const [x, z] = ovalCentreAt(s);
    const wobble = driftM * Math.sin(timeMs / 400);
    return [x, z + wobble];
};

test('every challenge mat names a world floor or none, and the oval floor IS the challenge oval', () => {
    assert.deepEqual(Object.keys(CHALLENGE_MAT_FLOORS).sort(), [...CHALLENGE_MAT_IDS].sort());
    for (const id of CHALLENGE_MAT_IDS) {
        const floor = challengeMatFloor(id);
        if (floor === null) continue;
        const world = createMat(floor);
        const {width, height} = getChallengeMat(id).dimensions;
        assert.deepEqual(world.sizeM.map(m => Math.round(m * 1000)), [width, height], `${id}: floor size`);
    }
    assert.equal(challengeMatFloor('obstacle-slalom'), 'obstacle-slalom');
    assert.equal(challengeMatFloor('mission-cargo'), 'mission-cargo');
    assert.equal(challengeMatFloor('nope'), null);
    assert.equal(challengeMatFloorLoaded(OVAL, 'line-oval'), true);
    assert.equal(challengeMatFloorLoaded(OVAL, null), false, 'null is the plain floor');
    assert.equal(challengeMatFloorLoaded('mission-cargo', null), false);
    assert.equal(challengeMatFloorLoaded('mission-cargo', 'mission-cargo'), true);
    assert.equal(challengeMatFloorLoaded('mission-cargo', 'obstacle-slalom'), false);
    for (const id of CHALLENGE_MAT_IDS) assert.notEqual(challengeMatFloor(id), null, `${id} has a world floor`);

    // The world centre line lands on the challenge track, start pose on the start/finish gate.
    let worst = 0;
    for (let i = 0; i <= 2000; i++) {
        const [x, z] = ovalCentreAt(LAP_M * i / 2000);
        const p = worldToMatPlane(OVAL, x, z);
        worst = Math.max(worst, computeOffTrackDistance(OVAL, p.x, p.y));
    }
    assert.ok(worst < 0.05, `world oval vs challenge track: ${worst} mm`);
    const start = createMat('line-oval').startPose;
    assert.deepEqual(worldToMatPlane(OVAL, start.x, start.z), {x: getChallengeMat(OVAL).startPose.x, y: getChallengeMat(OVAL).startPose.y});
    // The world robot's first turn (+x, then toward -z) is the mat's East Turn checkpoint first.
    const [ex, ez] = ovalCentreAt(LAP_M * 0.25);
    const east = worldToMatPlane(OVAL, ex, ez);
    assert.ok(east.x > 1100 && Math.abs(east.y - 400) < 60, JSON.stringify(east));
    assert.deepEqual(outlineCentre(outlineAt([0.1, -0.2])).map(v => Math.round(v * 1e6) / 1e6), [0.1, -0.2]);
});

const record = (frameMs, lapMs, endMs = lapMs + 300, owner = 'session') => {
    let run = createMatTelemetryRun(OVAL);
    const pose = lapPose(lapMs);
    for (let t = 0; t <= endMs; t += frameMs) {
        const [x, z] = pose(t);
        run = recordMatTelemetry(run, {owner, timeMs: t, x, z});
    }
    return run;
};

test('scoring is deterministic in simulated time: same trajectory, same samples and score at any frame rate', () => {
    const a = record(1000 / 240, 14000);
    const b = record(1000 / 240, 14000);
    assert.deepEqual(a.samples, b.samples, 'repeatable');
    // 60 Hz and 30 Hz frames whose times are whole physics steps (1/240 s) sample the same grid.
    const sixty = record(4 * 1000 / 240, 14000), thirty = record(8 * 1000 / 240, 14000);
    const grid = run => run.samples.map(s => Math.floor(s.t / MAT_SAMPLE_MS));
    assert.deepEqual(grid(sixty), grid(thirty));
    for (const run of [a, sixty, thirty]) {
        const scored = scoreRecordedRun(OVAL, run.samples);
        assert.equal(scored.totalScore, run.progress.score, 'live progress is the recorded-run score');
        assert.equal(scored.completed, true);
        assert.deepEqual(scored.checkpointsReached, ['cp-1', 'cp-2', 'cp-3', 'cp-4']);
        assert.ok(scored.totalScore >= 950, String(scored.totalScore));
    }
    assert.equal(scoreRecordedRun(OVAL, sixty.samples).totalScore, scoreRecordedRun(OVAL, thirty.samples).totalScore);
    // Samples carry the documented fields; t is simulated ms since the run's first sample.
    const s = a.samples[10];
    assert.deepEqual(Object.keys(s).sort(), ['error', 'headingDeg', 'speed', 't', 'x', 'y']);
    assert.equal(a.samples[0].t, 0);
    assert.ok(Math.abs(s.speed - LAP_M * 1e6 / 14000) < 5, `speed ${s.speed} mm/s`);
    assert.equal(s.headingDeg, 0, 'top straight runs along +x');
});

test('a new owner or time running back starts a new run; nothing due skips measuring', () => {
    let run = record(1000 / 60, 14000, 2000);
    assert.ok(run.samples.length >= 20);
    assert.equal(matTelemetryDue(run, 'session', run.lastMs + 1), false);
    assert.equal(matTelemetryDue(run, 'session', 0), true, 'Reset');
    assert.equal(matTelemetryDue(run, 'other', run.lastMs + 1), true, 'rebuilt scene');
    run = recordMatTelemetry(run, {owner: 'session', timeMs: 0, x: 0, z: 0.25});
    assert.equal(run.samples.length, 1);
    run = recordMatTelemetry(run, {owner: 'rebuilt', timeMs: 5000, x: 0, z: 0.25});
    assert.deepEqual(run.samples.map(s => s.t), [0]);
    assert.equal(recordMatTelemetry(run, {owner: 'rebuilt', timeMs: NaN, x: 0, z: 0}), run);
});

// ---- the pane: its real frame and Challenge Mats methods ----
const source = readFileSync(new URL('../overlay/scratch-gui/src/components/tw-pseudocode/sim-lab-pane.jsx', import.meta.url), 'utf8');
const slice = (from, to) => {
    const start = source.indexOf(from);
    const end = source.indexOf(to, start);
    assert.ok(start >= 0 && end > start, from);
    return source.slice(start, end);
};
const Pane = new Function('MAX_FRAME_MS', 'requestAnimationFrame', 'challengeMatFloorLoaded', 'createMatTelemetryRun',
    'matTelemetryDue', 'outlineCentre', 'recordMatTelemetry',
    `return class {${slice('    frame (now) {', '    // ---- Simulate:')}${slice('    selectMatChallenge (matId) {', '    renderChallenges () {')}};`)(
    1000, () => 1, challengeMatFloorLoaded, createMatTelemetryRun, matTelemetryDue, outlineCentre, recordMatTelemetry);

const scriptedPane = () => {
    const pane = new Pane();
    let pose = () => [0, 0];
    const newSession = () => ({time: 0, failed: null, tick (dt) { this.time += dt; }});
    Object.assign(pane, {
        last: null, clock: null, editView: null, view: null, challengeRun: null, timeScale: 1, measurementReader: null,
        session: newSession(), props: {},
        matTelemetry: createMatTelemetryRun(uiState.DEFAULT_CHALLENGE_MAT_ID),
        api: {parts: () => [{id: 'hub'}], partOutline: () => outlineAt(pose(pane.session.time))},
        state: {status: 'paused', simMs: 0, readings: false, measurementsOpen: false, replayAt: null, mat: null,
            matChallengeId: uiState.DEFAULT_CHALLENGE_MAT_ID, matTelemetrySamples: [], matTelemetryProgress: null},
        setMats: [],
        setMat (mat) { this.setMats.push(mat); this.session = newSession(); this.state.mat = mat; return Promise.resolve(true); },
        record () {}, renderScene () {},
        setState (update, done) {
            const value = typeof update === 'function' ? update(this.state) : update;
            if (value) Object.assign(this.state, value);
            done?.();
        }
    });
    // Frames at 60 Hz of wall time; the pane advances physics by dt (MAX_FRAME_MS is high here).
    pane.play = (lapMs, untilMs, driftM = 0) => {
        pose = lapPose(lapMs, driftM);
        pane.state.status = 'running';
        let now = 1000;
        pane.last = null;
        while (pane.session.time < untilMs) { pane.frame(now); now += 1000 / 60; }
        pane.state.status = 'paused';
    };
    /** Plays an arbitrary scripted pose: pose(timeMs) -> [x, z] world metres. */
    pane.playPose = (poseAt, untilMs) => {
        pose = poseAt;
        pane.state.status = 'running';
        let now = 1000;
        pane.last = null;
        while (pane.session.time < untilMs) { pane.frame(now); now += 1000 / 60; }
        pane.state.status = 'paused';
    };
    pane.reset = () => { pane.session.time = 0; };
    return pane;
};

const requireGui = createRequire(new URL('../packages/scratch-gui/package.json', import.meta.url));
const React = requireGui('react'), {renderToStaticMarkup} = requireGui('react-dom/server'), babel = requireGui('@babel/core');
const loadJSX = name => {
    const code = babel.transformSync(readFileSync(new URL(`../overlay/scratch-gui/src/components/tw-pseudocode/${name}`, import.meta.url), 'utf8'), {
        filename: name, babelrc: false, configFile: false,
        presets: [requireGui.resolve('@babel/preset-react')], plugins: [requireGui.resolve('@babel/plugin-transform-modules-commonjs')]}).code;
    const module = {exports: {}};
    new Function('require', 'module', 'exports', code)(spec => spec.endsWith('/robot-mats-ui-state.js') ? uiState :
        spec.endsWith('/robot-mat-telemetry.js') ? telemetry : spec.endsWith('/measurements/history.js') ? history :
            spec === './sim-lab-measurement-plot.jsx' ? loadJSX('sim-lab-measurement-plot.jsx') : requireGui(spec), module, module.exports);
    return module.exports;
};
const SimLabChallengeMats = loadJSX('sim-lab-challenge-mats.jsx').default;

/** The panel as the pane renders it (renderChallenges' props), kept in sync with the pane's state. */
const panelFor = pane => {
    const overlays = [];
    const props = () => ({...SimLabChallengeMats.defaultProps, locale: 'en', initialMatId: pane.state.matChallengeId,
        samples: pane.state.matTelemetrySamples, progress: pane.state.matTelemetryProgress, worldMat: pane.state.mat,
        onMatSelect: id => pane.selectMatChallenge(id), onLoadFloor: floor => pane.loadMatFloor(floor),
        onComparisonChange: overlay => overlays.push(overlay)});
    const panel = new SimLabChallengeMats(props());
    panel.setState = function (update, done) {
        const value = typeof update === 'function' ? update(this.state, this.props) : update;
        this.state = {...this.state, ...value};
        done?.();
    };
    panel.html = () => { panel.props = props(); panel.syncComparisonCallback(); return renderToStaticMarkup(panel.render()); };
    return {panel, overlays};
};
const attr = (html, testid, name) => html.match(new RegExp(`data-testid="${testid}"[^>]*?${name}="([^"]*)"`))?.[1];
const scoreOf = html => Number(html.match(/data-testid="bw-sim-lab-mat-score".*?<strong>(\d+) \/ 1000<\/strong>/)[1]);

test('pane: a scripted run on line-follower-oval scores live, then Save Run A and Compare plot both runs', async () => {
    const pane = scriptedPane();
    const {panel, overlays} = panelFor(pane);

    // On the plain floor nothing records: the panel offers to load the oval floor.
    let html = panel.html();
    assert.equal(attr(html, 'bw-sim-lab-mat-floor', 'data-floor'), 'available');
    assert.equal(attr(html, 'bw-sim-lab-mat-badge', 'data-status'), 'ready');
    pane.play(14000, 1000);
    assert.equal(pane.state.matTelemetrySamples.length, 0, 'wrong floor: no samples');

    // "Put the robot on this mat" loads the world floor through setMat.
    assert.equal(await pane.loadMatFloor('line-oval'), true);
    assert.deepEqual(pane.setMats, ['line-oval']);
    html = panel.html();
    assert.equal(attr(html, 'bw-sim-lab-mat-floor', 'data-floor'), 'loaded');

    // Run A: a slow, wobbly lap. Part way through, the score is live and nonzero.
    pane.play(20000, 6000, 0.03);
    html = panel.html();
    assert.equal(attr(html, 'bw-sim-lab-mat-badge', 'data-status'), 'running');
    const live = scoreOf(html);
    assert.ok(live > 0, `live score ${live}`);
    assert.equal(live, pane.state.matTelemetryProgress.score);
    assert.ok(pane.state.matTelemetrySamples.length >= 55, String(pane.state.matTelemetrySamples.length));
    pane.play(20000, 20400, 0.03);
    html = panel.html();
    assert.equal(attr(html, 'bw-sim-lab-mat-badge', 'data-status'), 'completed');
    const scoreA = scoreOf(html);
    assert.ok(scoreA > live);
    assert.match(html, /data-testid="bw-sim-lab-mat-save-run-a"(?![^>]*disabled)/);

    panel.handleSaveRunA();
    const runA = pane.state.matTelemetrySamples;
    html = panel.html();
    assert.match(html, /data-testid="bw-sim-lab-mat-compare-run-a"(?![^>]*disabled)/, 'Compare enabled');

    // Reset and Run B: a clean, faster lap starts a new run (time ran back).
    pane.reset();
    pane.play(13000, 13400);
    assert.notEqual(pane.state.matTelemetrySamples, runA);
    assert.equal(pane.state.matTelemetrySamples[0].t, 0);
    assert.ok(scoreOf(panel.html()) > scoreA, 'the clean lap scores higher');

    panel.handleToggleCompare();
    html = panel.html();
    assert.match(html, /data-testid="bw-sim-lab-mat-comparison"/);
    assert.match(html, /data-testid="bw-sim-measurement-plot"/, 'the Time Plot is drawn');
    assert.match(html, /<polyline[^>]*stroke="#[0-9a-f]+"/i, 'Run A series');
    assert.match(html, /data-testid="bw-sim-measurement-plot-overlay"/, 'Run B overlay');
    const payload = overlays.at(-1);
    assert.ok(payload, 'the pane receives the overlay for its measurements Time Plot');
    assert.ok(payload.points.filter(p => Number.isFinite(p.value)).length > 10);
    assert.ok(payload.overlayPoints.filter(p => Number.isFinite(p.value)).length > 10);
    assert.ok(payload.summary.deltaScore > 0 && payload.summary.deltaTimeMs < 0, JSON.stringify(payload.summary));

    // Another mat: samples clear and, until its own floor is loaded, nothing records.
    panel.handleSelectMat('obstacle-slalom');
    assert.equal(pane.state.matChallengeId, 'obstacle-slalom');
    assert.deepEqual(pane.state.matTelemetrySamples, []);
    pane.reset();
    pane.play(13000, 1000);
    assert.deepEqual(pane.state.matTelemetrySamples, [], 'the oval floor is not the slalom floor');
    html = panel.html();
    assert.equal(attr(html, 'bw-sim-lab-mat-floor', 'data-floor'), 'available');
    assert.equal(attr(html, 'bw-sim-lab-mat-badge', 'data-status'), 'ready');
});

// ---- the slalom and cargo floors: a scripted run along each mat's reference route scores live ----
/** A pose that follows the mat's reference path (plane mm) in `durMs`, at constant speed, as world metres. */
const routePose = (matId, durMs) => {
    const route = getChallengeMat(matId).referencePath.map(([x, y]) => [(x - 600) / 1000, (400 - y) / 1000]);
    const lengths = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
    const total = lengths.reduce((a, b) => a + b, 0);
    return timeMs => {
        let s = total * Math.min(timeMs, durMs) / durMs;
        for (let i = 0; i < lengths.length; i++) {
            if (s <= lengths[i] || i === lengths.length - 1) {
                const f = lengths[i] ? Math.min(1, s / lengths[i]) : 0;
                return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
            }
            s -= lengths[i];
        }
        return route[route.length - 1];
    };
};

for (const [matId, durMs, challengeId] of [['obstacle-slalom', 16000, 'slalom-run'], ['mission-cargo', 22000, 'cargo-run']]) {
    test(`pane: a scripted run on ${matId} scores live on its own world floor and finishes the world challenge`, async () => {
        const pane = scriptedPane();
        const {panel} = panelFor(pane);
        panel.handleSelectMat(matId);
        assert.equal(pane.state.matChallengeId, matId);
        let html = panel.html();
        assert.equal(attr(html, 'bw-sim-lab-mat-floor', 'data-floor'), 'available');

        // Wrong floor (plain): nothing records, however long the robot drives.
        pane.playPose(routePose(matId, durMs), 2000);
        assert.equal(pane.state.matTelemetrySamples.length, 0);

        // The floor is the world mat of the same id; it loads through setMat like the oval's.
        assert.equal(await pane.loadMatFloor(challengeMatFloor(matId)), true);
        assert.deepEqual(pane.setMats, [matId]);
        assert.equal(attr(panel.html(), 'bw-sim-lab-mat-floor', 'data-floor'), 'loaded');

        pane.playPose(routePose(matId, durMs), durMs / 2);
        html = panel.html();
        assert.equal(attr(html, 'bw-sim-lab-mat-badge', 'data-status'), 'running');
        const live = scoreOf(html);
        assert.ok(live > 0, `live score ${live}`);
        assert.equal(live, pane.state.matTelemetryProgress.score);
        assert.equal(pane.state.matTelemetrySamples.length, Math.floor(durMs / 2 / MAT_SAMPLE_MS) + 1, 'one sample per 100 simulated ms');

        pane.playPose(routePose(matId, durMs), durMs + 300);
        html = panel.html();
        assert.equal(attr(html, 'bw-sim-lab-mat-badge', 'data-status'), 'completed');
        const done = scoreOf(html);
        assert.ok(done > live && done >= 700, `finished score ${done}`);
        assert.equal(pane.state.matTelemetryProgress.collisions, 0, 'the route is clear of the obstacles');

        // The same script on a fresh pane (same frames) yields the same samples and score: simulated time only.
        const again = scriptedPane();
        panelFor(again).panel.handleSelectMat(matId);
        again.playPose(routePose(matId, durMs), 2000);
        await again.loadMatFloor(challengeMatFloor(matId));
        again.playPose(routePose(matId, durMs), durMs / 2);
        again.playPose(routePose(matId, durMs), durMs + 300);
        assert.deepEqual(again.state.matTelemetrySamples, pane.state.matTelemetrySamples);
        assert.equal(again.state.matTelemetryProgress.score, done);

        // And the world challenge on that mat sees the robot arrive.
        const run = createChallengeRun(challengeId);
        assert.equal(run.challenge.mat, matId);
        const route = routePose(matId, durMs);
        let out = run.result;
        for (let t = 0; t <= durMs + 300 && out.status === 'running'; t += 100) out = run.step({tS: t / 1000, points: outlineAt(route(t)), touching: {}});
        assert.equal(out.status, 'done', JSON.stringify(out));
    });
}

test('pane: replay and a paused scene record nothing; the panel and pane are wired as tested', () => {
    const pane = scriptedPane();
    pane.state.mat = 'line-oval';
    pane.state.replayAt = 3;
    pane.play(14000, 1000);
    assert.equal(pane.state.matTelemetrySamples.length, 0);
    pane.state.replayAt = null;
    pane.frame(1); pane.frame(500);
    assert.equal(pane.state.matTelemetrySamples.length, 0, 'paused');
    // The production render passes exactly the props panelFor() models.
    const render = slice('    renderChallenges () {', '    manualControlsActive () {');
    for (const prop of ['initialMatId={this.state.matChallengeId}', 'samples={this.state.matTelemetrySamples}',
        'progress={this.state.matTelemetryProgress}', 'worldMat={this.state.mat}',
        'onMatSelect={matId => this.selectMatChallenge(matId)}', 'onLoadFloor={floor => this.loadMatFloor(floor)}']) {
        assert.ok(render.includes(prop), prop);
    }
    assert.match(source, /this\.matTelemetry = createMatTelemetryRun\(DEFAULT_CHALLENGE_MAT_ID\);/);
});

test('the floor control is localized', () => {
    for (const locale of ['en', 'de']) {
        const text = uiState.robotMatsUiText(locale);
        for (const key of ['loadFloor', 'floorLoaded', 'noFloor']) assert.ok(text[key], `${locale}.${key}`);
    }
    assert.notEqual(uiState.robotMatsUiText('de').loadFloor, uiState.robotMatsUiText('en').loadFloor);
});
