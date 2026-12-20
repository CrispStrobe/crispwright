// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 Brickwright contributors

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

import {
    CHALLENGE_MATS,
    CHALLENGE_MAT_IDS,
    getChallengeMat
} from '../overlay/scratch-gui/src/lib/robot-challenge-mats.js';
import {
    DEFAULT_CHALLENGE_MAT_ID,
    MAT_PLOT_CHANNELS,
    robotMatsUiText,
    listChallengeMats,
    renderMatSvgDataUri,
    createRobotMatsUiState,
    hasSavedRunA,
    selectChallengeMat,
    setCurrentRunSamples,
    saveRunA,
    clearRunA,
    toggleCompareWithRunA,
    setPlotChannel,
    evaluateLiveMatProgress,
    buildComparisonOverlayPayload,
    buildRobotMatsViewModel
} from '../overlay/scratch-gui/src/lib/robot-mats-ui-state.js';
import {measurementOverlayPlotGeometry} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/history.js';

const buildOvalRun = (durationMs, driftMm = 0) => {
    const mat = getChallengeMat('line-follower-oval');
    return mat.trackPolyline.map(([x, y], i) => {
        const offset = (i > 4 && i < mat.trackPolyline.length - 4 && i % 2 === 0) ? driftMm : 0;
        return {
            t: Math.round((i / (mat.trackPolyline.length - 1)) * durationMs),
            x,
            y: y + (y < 400 ? -offset : offset),
            headingDeg: 0,
            speed: Math.round((2800 / (durationMs / 1000)) * 10) / 10
        };
    });
};

test('mat selection and EN/DE localization cover all 3 challenge mats safely', () => {
    assert.equal(DEFAULT_CHALLENGE_MAT_ID, 'line-follower-oval');
    assert.deepEqual(MAT_PLOT_CHANNELS, ['error', 'speed']);

    const matsEn = listChallengeMats('en');
    const matsDe = listChallengeMats('de');
    assert.deepEqual(matsEn.map(m => m.id), CHALLENGE_MAT_IDS);
    assert.deepEqual(matsDe.map(m => m.id), CHALLENGE_MAT_IDS);

    for (let i = 0; i < CHALLENGE_MATS.length; i++) {
        assert.equal(matsEn[i].title, CHALLENGE_MATS[i].title.en);
        assert.equal(matsDe[i].title, CHALLENGE_MATS[i].title.de);
        assert.equal(matsEn[i].description, CHALLENGE_MATS[i].description.en);
        assert.equal(matsDe[i].description, CHALLENGE_MATS[i].description.de);
        assert.ok(matsEn[i].checkpointCount > 0);
    }

    const uiEn = robotMatsUiText('en');
    const uiDe = robotMatsUiText('de');
    assert.equal(uiEn.saveRunA, 'Save Run A');
    assert.equal(uiDe.saveRunA, 'Lauf A speichern');
    assert.equal(uiEn.compareWithRunA, 'Compare with Run A');
    assert.equal(uiDe.compareWithRunA, 'Mit Lauf A vergleichen');

    let state = createRobotMatsUiState();
    assert.equal(state.selectedMatId, 'line-follower-oval');
    state = selectChallengeMat(state, 'obstacle-slalom');
    assert.equal(state.selectedMatId, 'obstacle-slalom');
    state = selectChallengeMat(state, 'mission-cargo');
    assert.equal(state.selectedMatId, 'mission-cargo');

    // Unknown mat IDs are rejected without mutating state
    const unchanged = selectChallengeMat(state, 'nonexistent-mat');
    assert.equal(unchanged, state);
    assert.equal(createRobotMatsUiState('nonexistent-mat').selectedMatId, DEFAULT_CHALLENGE_MAT_ID);
});

test('renderMatSvgDataUri encodes deterministic SVG safely as data URI without raw HTML injection', () => {
    const uriEn = renderMatSvgDataUri('line-follower-oval', {locale: 'en'});
    const uriDe = renderMatSvgDataUri('line-follower-oval', {locale: 'de'});
    assert.ok(uriEn.startsWith('data:image/svg+xml;charset=utf-8,'));
    assert.ok(uriDe.startsWith('data:image/svg+xml;charset=utf-8,'));

    const decodedEn = decodeURIComponent(uriEn.slice('data:image/svg+xml;charset=utf-8,'.length));
    const decodedDe = decodeURIComponent(uriDe.slice('data:image/svg+xml;charset=utf-8,'.length));
    assert.ok(decodedEn.startsWith('<svg ') && decodedEn.endsWith('</svg>'));
    assert.ok(decodedEn.includes('<title>Line-Follower Oval</title>'));
    assert.ok(decodedDe.includes('<title>Linienfolger-Oval</title>'));
    assert.equal(uriEn, renderMatSvgDataUri('line-follower-oval', {locale: 'en'}));

    const withRuns = renderMatSvgDataUri('obstacle-slalom', {
        runA: [{t: 0, x: 110, y: 400}, {t: 1000, x: 340, y: 500}],
        runB: [{t: 0, x: 110, y: 410}, {t: 1000, x: 340, y: 510}]
    });
    const decodedRuns = decodeURIComponent(withRuns.slice('data:image/svg+xml;charset=utf-8,'.length));
    assert.ok(decodedRuns.includes('data-trajectory="run-A"'));
    assert.ok(decodedRuns.includes('data-trajectory="run-B"'));
});

test('Run A/B capture, live score HUD, and Time Plot comparison overlay payload work end-to-end', () => {
    const runA = buildOvalRun(18000, 70); // slower, drifts off-track
    const runB = buildOvalRun(13500, 0);  // faster, clean centerline

    let state = createRobotMatsUiState('line-follower-oval');
    assert.equal(hasSavedRunA(state), false);
    assert.equal(toggleCompareWithRunA(state).compareWithRunA, false);

    // Capture Run A
    state = setCurrentRunSamples(state, runA);
    state = saveRunA(state);
    assert.equal(hasSavedRunA(state), true);
    assert.equal(state.runAMatId, 'line-follower-oval');

    // Switch to current Run B and enable comparison
    state = setCurrentRunSamples(state, runB);
    state = toggleCompareWithRunA(state, true);
    assert.equal(state.compareWithRunA, true);

    const vm = buildRobotMatsViewModel(state, {locale: 'en'});
    assert.equal(vm.hud.completed, true);
    assert.equal(vm.hud.status, 'completed');
    assert.equal(vm.hud.checkpointsReached, 4);
    assert.equal(vm.hud.totalCheckpoints, 4);
    assert.equal(vm.hud.penalties, 0);
    assert.ok(vm.hud.score > 900 && vm.hud.score <= 1000);

    // Comparison payload supplies Time Plot overlayPoints, overlayLabel, and delta summary
    assert.equal(vm.compareActive, true);
    assert.ok(vm.comparisonPayload);
    const {points, overlayPoints, overlayLabel, summary, formatted} = vm.comparisonPayload;
    assert.ok(Array.isArray(points) && points.length >= 2);
    assert.ok(Array.isArray(overlayPoints) && overlayPoints.length >= 2);
    assert.equal(overlayLabel, 'Run B (Current)');
    assert.ok(summary.deltaScore > 0, `clean Run B should beat off-track Run A (deltaScore=${summary.deltaScore})`);
    assert.ok(summary.deltaTimeMs < 0, `faster Run B should have negative deltaTimeMs (${summary.deltaTimeMs})`);
    assert.ok(summary.rmsErrorB < summary.rmsErrorA);
    assert.ok(formatted.deltaScore.startsWith('+'));
    assert.ok(formatted.deltaTime.endsWith(' s'));
    assert.ok(formatted.rmsComparison.includes('vs'));

    // Overlay payload is directly consumable by SimLabMeasurementPlot's shared-axis geometry helper
    const geom = measurementOverlayPlotGeometry(points, overlayPoints);
    assert.ok(geom.segmentsA.length > 0);
    assert.ok(geom.segmentsB.length > 0);
    assert.ok(Number.isFinite(geom.min) && Number.isFinite(geom.max));

    // Channel switch to speed updates unit and series
    const speedState = setPlotChannel(state, 'speed');
    const speedVm = buildRobotMatsViewModel(speedState, {locale: 'de'});
    assert.equal(speedVm.comparisonPayload.unit, 'mm/s');
    assert.equal(speedVm.comparisonPayload.overlayLabel, 'Lauf B (Aktuell)');

    // Switching to another mat disables comparison from the previous mat's Run A
    const switched = selectChallengeMat(state, 'mission-cargo');
    assert.equal(switched.compareWithRunA, false);
    assert.equal(hasSavedRunA(switched), false);

    // Clear Run A resets saved snapshot
    const cleared = clearRunA(state);
    assert.equal(hasSavedRunA(cleared), false);
    assert.equal(cleared.compareWithRunA, false);
});

test('live per-frame evaluateLiveMatProgress feeds HUD directly', () => {
    let progress = null;
    progress = evaluateLiveMatProgress('line-follower-oval', {t: 0, x: 600, y: 150}, progress);
    progress = evaluateLiveMatProgress('line-follower-oval', {t: 1000, x: 1150, y: 400}, progress);
    assert.equal(progress.checkpointsReached.length, 1);

    const state = createRobotMatsUiState('line-follower-oval');
    const vm = buildRobotMatsViewModel(state, {locale: 'en', progress});
    assert.equal(vm.hud.checkpointsReached, 1);
    assert.equal(vm.hud.status, 'running');
    assert.equal(vm.hud.score, progress.score);

    // Direct buildComparisonOverlayPayload helper smoke check
    const payload = buildComparisonOverlayPayload(
        [{t: 0, x: 600, y: 150, speed: 100}, {t: 1000, x: 900, y: 150, speed: 120}],
        [{t: 0, x: 600, y: 160, speed: 150}, {t: 1000, x: 900, y: 160, speed: 160}],
        {matId: 'line-follower-oval', locale: 'en', channel: 'speed'}
    );
    assert.equal(payload.channel, 'speed');
    assert.equal(payload.unit, 'mm/s');
    assert.ok(payload.overlayPoints.length >= 2);
});

test('JSX wiring in sim-lab-challenge-mats.jsx and parent Robot Lab components is complete and safe', () => {
    const matsJsx = readFileSync(
        new URL('../overlay/scratch-gui/src/components/tw-pseudocode/sim-lab-challenge-mats.jsx', import.meta.url),
        'utf8'
    );
    const challengesJsx = readFileSync(
        new URL('../overlay/scratch-gui/src/components/tw-pseudocode/sim-lab-challenges.jsx', import.meta.url),
        'utf8'
    );
    const measurementsJsx = readFileSync(
        new URL('../overlay/scratch-gui/src/components/tw-pseudocode/sim-lab-measurements.jsx', import.meta.url),
        'utf8'
    );
    const paneJsx = readFileSync(
        new URL('../overlay/scratch-gui/src/components/tw-pseudocode/sim-lab-pane.jsx', import.meta.url),
        'utf8'
    );

    // Safe SVG rendering: data URI <img>, never dangerouslySetInnerHTML
    assert.ok(!matsJsx.includes('dangerouslySetInnerHTML'), 'must not use dangerouslySetInnerHTML');
    assert.ok(matsJsx.includes('src={vm.svgDataUri}'), 'must render SVG mat preview as data-URI <img>');

    // Required UI controls & Time Plot overlay wiring in SimLabChallengeMats
    assert.ok(matsJsx.includes('bw-sim-lab-mat-selector'));
    assert.ok(matsJsx.includes('bw-sim-lab-mat-hud'));
    assert.ok(matsJsx.includes('bw-sim-lab-mat-badge'));
    assert.ok(matsJsx.includes('bw-sim-lab-mat-save-run-a'));
    assert.ok(matsJsx.includes('bw-sim-lab-mat-compare-run-a'));
    assert.ok(matsJsx.includes('bw-sim-lab-mat-delta-summary'));
    assert.ok(matsJsx.includes('<SimLabMeasurementPlot'));
    assert.ok(matsJsx.includes('overlayPoints={comparisonPayload.overlayPoints}'));
    assert.ok(matsJsx.includes('overlayLabel={comparisonPayload.overlayLabel}'));

    // Backwards-compatible parent wiring
    assert.ok(challengesJsx.includes('{children}'), 'SimLabChallenges exposes children slot');
    assert.ok(measurementsJsx.includes('this.props.comparisonOverlay?.overlayPoints'), 'SimLabMeasurements forwards overlayPoints');
    assert.ok(measurementsJsx.includes('this.props.comparisonOverlay?.overlayLabel'), 'SimLabMeasurements forwards overlayLabel');
    assert.ok(paneJsx.includes("import SimLabChallengeMats from './sim-lab-challenge-mats.jsx';"));
    assert.ok(paneJsx.includes('<SimLabChallengeMats'));
    assert.ok(paneJsx.includes('comparisonOverlay={this.state.matComparisonOverlay}'));
});
