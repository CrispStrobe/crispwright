// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 Brickwright contributors

import {test} from 'node:test';
import assert from 'node:assert/strict';

import {
    CHALLENGE_MATS,
    CHALLENGE_MAT_IDS,
    getChallengeMat,
    computeOffTrackDistance,
    detectObstacleCollisions,
    evaluateMatFrame,
    scoreRecordedRun,
    buildTelemetryComparison,
    renderMatSvg
} from '../overlay/scratch-gui/src/lib/robot-challenge-mats.js';
import {measurementOverlayPlotGeometry} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/history.js';

/** Helper to interpolate waypoints into evenly-spaced telemetry samples. */
const interpolateWaypoints = (waypoints, totalDurationMs, stepsPerLeg = 10, extra = () => ({})) => {
    const samples = [];
    const totalLegs = waypoints.length - 1;
    const totalSteps = totalLegs * stepsPerLeg;
    let stepIndex = 0;
    for (let leg = 0; leg < totalLegs; leg++) {
        const [x0, y0] = waypoints[leg];
        const [x1, y1] = waypoints[leg + 1];
        const startI = leg === 0 ? 0 : 1;
        for (let i = startI; i <= stepsPerLeg; i++) {
            const frac = i / stepsPerLeg;
            const x = x0 + (x1 - x0) * frac;
            const y = y0 + (y1 - y0) * frac;
            const t = Math.round((stepIndex / totalSteps) * totalDurationMs);
            const headingDeg = Math.round((Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI);
            const dist = Math.hypot(x1 - x0, y1 - y0);
            const legMs = totalDurationMs / totalLegs;
            const speed = Math.round((dist / (legMs / 1000)) * 10) / 10;
            samples.push({
                t,
                x,
                y,
                headingDeg,
                speed,
                sensors: {reflection: 50, distance: 400},
                carrying: false,
                ...extra({leg, i, frac, stepIndex, totalSteps, t, x, y})
            });
            stepIndex += 1;
        }
    }
    return samples;
};

test('all 3 challenge mats have valid geometry, bilingual EN/DE metadata, and render deterministic SVG', () => {
    assert.deepEqual(CHALLENGE_MAT_IDS, ['line-follower-oval', 'obstacle-slalom', 'mission-cargo']);
    assert.equal(CHALLENGE_MATS.length, 3);
    assert.equal(getChallengeMat('nonexistent-mat'), null);

    for (const mat of CHALLENGE_MATS) {
        assert.equal(getChallengeMat(mat.id), mat);
        assert.ok(mat.title.en && mat.title.en.length > 3, `${mat.id} missing EN title`);
        assert.ok(mat.title.de && mat.title.de.length > 3, `${mat.id} missing DE title`);
        assert.ok(mat.description.en && mat.description.en.length > 10, `${mat.id} missing EN description`);
        assert.ok(mat.description.de && mat.description.de.length > 10, `${mat.id} missing DE description`);
        assert.ok(mat.dimensions.width > 0 && mat.dimensions.height > 0);
        assert.ok(mat.startPose.x >= 0 && mat.startPose.x <= mat.dimensions.width);
        assert.ok(mat.startPose.y >= 0 && mat.startPose.y <= mat.dimensions.height);

        // Render SVG in EN and DE and confirm byte-for-byte determinism
        const svgEn1 = renderMatSvg(mat.id, {locale: 'en'});
        const svgEn2 = renderMatSvg(mat.id, {locale: 'en'});
        const svgDe = renderMatSvg(mat.id, {locale: 'de'});

        assert.equal(svgEn1, svgEn2, `${mat.id} SVG must be deterministic`);
        assert.ok(svgEn1.startsWith('<svg ') && svgEn1.endsWith('</svg>'));
        assert.ok(svgEn1.includes(`data-mat-id="${mat.id}"`));
        assert.ok(svgEn1.includes(`<title>${mat.title.en}</title>`));
        assert.ok(svgDe.includes(`<title>${mat.title.de}</title>`));
    }

    // Verify trajectory overlay rendering on SVG
    const svgWithRuns = renderMatSvg('line-follower-oval', {
        runA: [{t: 0, x: 600, y: 150}, {t: 500, x: 900, y: 150}],
        runB: [{t: 0, x: 600, y: 165}, {t: 500, x: 900, y: 165}]
    });
    assert.ok(svgWithRuns.includes('data-trajectory="run-A"'));
    assert.ok(svgWithRuns.includes('data-trajectory="run-B"'));
    assert.ok(svgWithRuns.includes('data-run="A"'));
    assert.ok(svgWithRuns.includes('data-run="B"'));
});

test('line-follower-oval: ideal run beats off-track run and enforces checkpoint order', () => {
    const mat = getChallengeMat('line-follower-oval');
    assert.ok(mat.trackPolyline.length >= 40);
    assert.equal(mat.checkpoints.length, 4);

    // Every point on the track polyline is at ~0 distance from the centerline
    for (const [x, y] of mat.trackPolyline) {
        assert.ok(computeOffTrackDistance(mat, x, y) < 1.5, `track point (${x}, ${y}) should be on centerline`);
    }

    const totalMs = 14000;
    const idealSamples = mat.trackPolyline.map(([x, y], i) => ({
        t: Math.round((i / (mat.trackPolyline.length - 1)) * totalMs),
        x,
        y,
        headingDeg: 0,
        speed: 195,
        sensors: {reflection: 8},
        carrying: false
    }));

    // Off-track run drifts 75mm outward on the straight segments and takes longer
    const offTrackSamples = mat.trackPolyline.map(([x, y], i) => {
        const drift = (i > 4 && i < mat.trackPolyline.length - 4 && i % 2 === 0) ? 75 : 0;
        return {
            t: Math.round((i / (mat.trackPolyline.length - 1)) * 19000),
            x,
            y: y + (y < 400 ? -drift : drift),
            headingDeg: 0,
            speed: 145,
            sensors: {reflection: drift ? 95 : 10},
            carrying: false
        };
    });

    const idealResult = scoreRecordedRun('line-follower-oval', idealSamples);
    const offTrackResult = scoreRecordedRun('line-follower-oval', offTrackSamples);

    assert.equal(idealResult.matId, 'line-follower-oval');
    assert.equal(idealResult.completed, true);
    assert.deepEqual(idealResult.checkpointsReached, ['cp-1', 'cp-2', 'cp-3', 'cp-4']);
    assert.equal(idealResult.penalties, 0);
    assert.equal(idealResult.lapTimeMs, totalMs);
    assert.ok(idealResult.totalScore >= 980, `ideal score should be near 1000, got ${idealResult.totalScore}`);
    assert.ok(idealResult.events.some(e => e.type === 'lap-complete'));

    assert.ok(offTrackResult.penalties > 0, 'off-track run must incur penalties');
    assert.ok(offTrackResult.rmsError > idealResult.rmsError);
    assert.ok(offTrackResult.events.some(e => e.type === 'off-track'));
    assert.ok(idealResult.totalScore > offTrackResult.totalScore,
        `ideal (${idealResult.totalScore}) must beat off-track (${offTrackResult.totalScore})`);

    // Out-of-order run (visits cp-2 and start/finish without cp-1) cannot complete lap
    const skippedCp1 = interpolateWaypoints([
        [600, 150],
        [600, 650],
        [50, 400],
        [380, 150],
        [600, 150]
    ], 10000, 6);
    const skippedResult = scoreRecordedRun('line-follower-oval', skippedCp1);
    assert.equal(skippedResult.completed, false);
    assert.deepEqual(skippedResult.checkpointsReached, []);
});

test('obstacle-slalom: clean slalom completes cleanly; obstacle collision incurs penalty and marks collision event', () => {
    const mat = getChallengeMat('obstacle-slalom');
    assert.ok(mat.obstacles.some(o => o.type === 'circle'));
    assert.ok(mat.obstacles.some(o => o.type === 'rect'));
    assert.equal(mat.gates.length, 4);

    // Direct collision helper check for circle and rect obstacles
    assert.deepEqual(detectObstacleCollisions(mat, 340, 290, 28), ['obs-pylon-a']);
    assert.deepEqual(detectObstacleCollisions(mat, 550, 480, 28), ['obs-barrier-b']);
    assert.deepEqual(detectObstacleCollisions(mat, 110, 400, 28), []);

    const cleanSamples = interpolateWaypoints(mat.referencePath, 16000, 12);
    const cleanResult = scoreRecordedRun('obstacle-slalom', cleanSamples);

    assert.equal(cleanResult.completed, true);
    assert.equal(cleanResult.collisions, 0);
    assert.equal(cleanResult.penalties, 0);
    assert.deepEqual(cleanResult.checkpointsReached, ['gate-1', 'gate-2', 'gate-3', 'gate-4']);
    assert.ok(cleanResult.totalScore >= 950, `clean slalom score should be >= 950, got ${cleanResult.totalScore}`);
    assert.ok(cleanResult.events.some(e => e.type === 'goal-reached'));

    // Colliding run clips Pylon A (340, 290) and Barrier B (555, 485) on its way through the course
    const collidingSamples = interpolateWaypoints([
        [110, 400],
        [340, 290], // hits obs-pylon-a
        [340, 500], // gate-1
        [555, 485], // hits obs-barrier-b
        [555, 270], // gate-2
        [740, 510], // gate-3
        [900, 270], // gate-4
        [1095, 400] // goal-zone
    ], 18000, 10);
    const collidingResult = scoreRecordedRun('obstacle-slalom', collidingSamples);

    assert.equal(collidingResult.completed, true);
    assert.ok(collidingResult.collisions >= 2, `expected >= 2 collisions, got ${collidingResult.collisions}`);
    assert.ok(collidingResult.penalties >= 240, `expected >= 240 penalty points, got ${collidingResult.penalties}`);
    const collisionEvents = collidingResult.events.filter(e => e.type === 'collision');
    assert.ok(collisionEvents.some(e => e.obstacleId === 'obs-pylon-a'));
    assert.ok(collisionEvents.some(e => e.obstacleId === 'obs-barrier-b'));
    assert.ok(cleanResult.totalScore > collidingResult.totalScore,
        `clean (${cleanResult.totalScore}) must beat colliding (${collidingResult.totalScore})`);
});

test('mission-cargo: pickup + deliveries + parking scores all objectives and respects bonus window', () => {
    const mat = getChallengeMat('mission-cargo');
    const waypoints = [
        [130, 660], // start
        [230, 205], // pickup
        [625, 205], // delivery-a
        [985, 280], // delivery-b
        [980, 635]  // parking
    ];

    const fastMission = interpolateWaypoints(waypoints, 18000, 10, ({leg}) => ({
        carrying: leg >= 1 && leg <= 2
    }));
    const fastResult = scoreRecordedRun('mission-cargo', fastMission);

    assert.equal(fastResult.completed, true);
    assert.equal(fastResult.collisions, 0);
    assert.equal(fastResult.penalties, 0);
    assert.deepEqual(fastResult.checkpointsReached, ['pickup', 'delivery-a', 'delivery-b', 'parking']);
    assert.equal(fastResult.totalScore, 1000);
    assert.ok(fastResult.events.some(e => e.type === 'pickup'));
    assert.equal(fastResult.events.filter(e => e.type === 'delivery').length, 2);
    assert.ok(fastResult.events.some(e => e.type === 'parked'));
    assert.ok(fastResult.events.some(e => e.type === 'mission-complete'));

    // Slow mission finishes after bonusWindowMs (35000ms) -> loses 150pt timed bonus
    const slowMission = interpolateWaypoints(waypoints, 40000, 10, ({leg}) => ({
        carrying: leg >= 1 && leg <= 2
    }));
    const slowResult = scoreRecordedRun('mission-cargo', slowMission);
    assert.equal(slowResult.completed, true);
    assert.equal(slowResult.totalScore, 850);
    assert.ok(fastResult.totalScore > slowResult.totalScore);

    // Skipping pickup cannot earn delivery points
    const noPickup = interpolateWaypoints([
        [130, 660],
        [625, 205],
        [985, 280],
        [980, 635]
    ], 15000, 8, () => ({carrying: false}));
    const noPickupResult = scoreRecordedRun('mission-cargo', noPickup);
    assert.equal(noPickupResult.completed, false);
    assert.equal(noPickupResult.totalScore, 0);
    assert.deepEqual(noPickupResult.checkpointsReached, []);
});

test('evaluateMatFrame is pure, deterministic, and validates mat IDs', () => {
    assert.throws(() => evaluateMatFrame('unknown-mat', {t: 0, x: 0, y: 0}), /Unknown challenge mat/);
    assert.throws(() => scoreRecordedRun('unknown-mat', []), /Unknown challenge mat/);
    assert.throws(() => renderMatSvg('unknown-mat'), /Unknown challenge mat/);

    const p0 = evaluateMatFrame('line-follower-oval', {t: 0, x: 600, y: 150});
    const snapshot = structuredClone(p0);
    const p1 = evaluateMatFrame('line-follower-oval', {t: 1000, x: 1150, y: 400}, p0);

    // Previous progress was not mutated
    assert.deepEqual(p0, snapshot);
    assert.deepEqual(p0.checkpointsReached, []);
    assert.deepEqual(p1.checkpointsReached, ['cp-1']);

    // Determinism across repeated runs
    const samples = [
        {t: 0, x: 600, y: 150},
        {t: 1000, x: 1150, y: 400},
        {t: 2000, x: 600, y: 650}
    ];
    assert.deepEqual(
        scoreRecordedRun('line-follower-oval', samples),
        scoreRecordedRun('line-follower-oval', samples)
    );
});

test('buildTelemetryComparison aligns runs, computes exact deltas/RMS metrics, and produces Time Plot overlays', () => {
    const runA = [
        {t: 0, x: 600, y: 150, headingDeg: 0, speed: 100, error: 10, sensors: {reflection: 20}},
        {t: 500, x: 750, y: 150, headingDeg: 0, speed: 120, error: 20, sensors: {reflection: 25}},
        {t: 1000, x: 900, y: 150, headingDeg: 0, speed: 140, error: 30, sensors: {reflection: 30}}
    ];
    const runB = [
        {t: 100, x: 600, y: 150, headingDeg: 0, speed: 110, error: 5, sensors: {reflection: 18}},
        {t: 600, x: 750, y: 150, headingDeg: 0, speed: 140, error: 10, sensors: {reflection: 20}},
        {t: 1100, x: 900, y: 150, headingDeg: 0, speed: 170, error: 15, sensors: {reflection: 22}}
    ];

    const cmp = buildTelemetryComparison(runA, runB, {gridSize: 5, matId: 'line-follower-oval'});

    assert.equal(cmp.gridSize, 5);
    assert.deepEqual(cmp.timeGrid, [0, 250, 500, 750, 1000]);
    assert.deepEqual(cmp.normalizedProgress, [0, 0.25, 0.5, 0.75, 1]);
    assert.ok(cmp.channels.includes('speed'));
    assert.ok(cmp.channels.includes('error'));
    assert.ok(cmp.channels.includes('sensors.reflection'));

    // Exact B - A deltas on aligned grid
    assert.deepEqual(cmp.seriesA.speed, [100, 110, 120, 130, 140]);
    assert.deepEqual(cmp.seriesB.speed, [110, 125, 140, 155, 170]);
    assert.deepEqual(cmp.deltaSeries.speed, [10, 15, 20, 25, 30]);
    assert.deepEqual(cmp.deltaSeries.error, [-5, -7.5, -10, -12.5, -15]);

    // Summary metrics
    assert.equal(cmp.summary.durationA, 1000);
    assert.equal(cmp.summary.durationB, 1000);
    assert.equal(cmp.summary.deltaTimeMs, 0);
    assert.equal(cmp.summary.maxErrorDelta, 15);
    // RMS([10, 20, 30]) = sqrt((100+400+900)/3) = sqrt(466.6667) = 21.60
    assert.equal(cmp.summary.rmsErrorA, 21.6);
    // RMS([5, 10, 15]) = sqrt((25+100+225)/3) = sqrt(116.6667) = 10.80
    assert.equal(cmp.summary.rmsErrorB, 10.8);

    // SVG overlay paths for Time Plot
    const speedOverlay = cmp.overlayPaths.speed;
    assert.equal(speedOverlay.viewBox, '0 0 292 102');
    assert.ok(speedOverlay.pathA.startsWith('M') && speedOverlay.pathA.includes('L'));
    assert.ok(speedOverlay.pathB.startsWith('M') && speedOverlay.pathB.includes('L'));
    assert.ok(speedOverlay.deltaPath.startsWith('M') && speedOverlay.deltaPath.includes('L'));
    assert.equal(speedOverlay.pointsA.length, 5);
    assert.equal(speedOverlay.pointsB.length, 5);

    // Time Plot series plug directly into measurementOverlayPlotGeometry
    const plotGeom = measurementOverlayPlotGeometry(
        cmp.timePlotSeries.speed.runA,
        cmp.timePlotSeries.speed.runB
    );
    assert.equal(plotGeom.min, 100);
    assert.equal(plotGeom.max, 170);
    assert.equal(plotGeom.segmentsA.length, 1);
    assert.equal(plotGeom.segmentsB.length, 1);
    assert.equal(plotGeom.segmentsA[0].length, 5);
    assert.equal(plotGeom.segmentsB[0].length, 5);

    // Progress-aligned comparison between runs of different durations
    const fastMat = getChallengeMat('line-follower-oval');
    const fastOval = fastMat.trackPolyline.map(([x, y], i) => ({
        t: Math.round((i / (fastMat.trackPolyline.length - 1)) * 12000),
        x, y, headingDeg: 0, speed: 220
    }));
    const slowOval = fastMat.trackPolyline.map(([x, y], i) => ({
        t: Math.round((i / (fastMat.trackPolyline.length - 1)) * 24000),
        x, y: y + 60, headingDeg: 0, speed: 110
    }));
    const matCmp = buildTelemetryComparison(slowOval, fastOval, {
        matId: 'line-follower-oval',
        alignBy: 'progress',
        gridSize: 11
    });
    assert.equal(matCmp.alignBy, 'progress');
    assert.equal(matCmp.summary.deltaTimeMs, -12000);
    assert.ok(matCmp.summary.deltaScore > 0, `fast clean run should outscore slow off-track run, deltaScore=${matCmp.summary.deltaScore}`);
    assert.ok(matCmp.summary.rmsErrorB < matCmp.summary.rmsErrorA);
});
