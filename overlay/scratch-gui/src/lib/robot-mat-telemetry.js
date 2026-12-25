// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 Brickwright contributors
//
// Robot Lab challenge-mat telemetry: where a challenge mat lives in the 3D world,
// how a world floor point maps into the mat's 1200×800 mm plane, and the fixed-step
// sample recorder the pane feeds while a run plays (PLAN ROBOT-MATS).
//
// DOM-free and deterministic. Time is the SIMULATED time the session reports, never
// wall-clock: a sample is taken each time a run's simulated time crosses the next
// MAT_SAMPLE_MS boundary, and each sample carries the simulated time it was taken at.
// The same simulated trajectory therefore yields the same samples (and the same
// scoreRecordedRun result) however fast the frames that drive it arrive.

import {getChallengeMat, computeOffTrackDistance, evaluateMatFrame} from './robot-challenge-mats.js';

/** Simulated milliseconds between telemetry samples. */
export const MAT_SAMPLE_MS = 100;
/** Samples kept per run: five simulated minutes at MAT_SAMPLE_MS. */
export const MAT_MAX_SAMPLES = 3000;

/**
 * The world floor (lib/bw-sim/world/mats.js createMat id) each challenge mat is driven on.
 *
 * Only a world floor with the SAME geometry as the challenge mat belongs here, at 1 mm = 1 mm
 * (test/robot-mat-telemetry.test.mjs measures each): the world 'line-oval' is the challenge oval
 * (straights ±0.3 m, radius 0.25 m, start on the top straight heading +x); 'obstacle-slalom' and
 * 'mission-cargo' (world/mats.js) paint the challenge mat's gates and zones and stand its obstacles
 * as static bodies at the same plane positions. A mat mapped to null records nothing rather than
 * scoring a robot on a floor that does not show what it is scored against.
 */
export const CHALLENGE_MAT_FLOORS = Object.freeze({
    'line-follower-oval': 'line-oval',
    'obstacle-slalom': 'obstacle-slalom',
    'mission-cargo': 'mission-cargo'
});

/** The world floor id a challenge mat runs on, or null when it has none. */
export const challengeMatFloor = matId => (Object.hasOwn(CHALLENGE_MAT_FLOORS, matId) ? CHALLENGE_MAT_FLOORS[matId] : null);

/** True when the pane's current world mat (null: plain) is the challenge mat's floor. */
export const challengeMatFloorLoaded = (matId, worldMat) => {
    const floor = challengeMatFloor(matId);
    return floor !== null && (worldMat || 'plain') === floor;
};

const round2 = v => Math.round(v * 100) / 100;

/**
 * World floor metres (x, z; the floor centred on the origin) to the challenge mat plane
 * (millimetres, origin at the top-left corner, y down). World +z is plane −y: the world
 * oval's start (0, +0.25) is the plane's start/finish gate (600, 150), and the robot's
 * first turn (+x) is the plane's East Turn checkpoint.
 */
export const worldToMatPlane = (matId, x, z) => {
    const mat = getChallengeMat(matId);
    const {width, height} = mat ? mat.dimensions : {width: 1200, height: 800};
    return {x: round2(width / 2 + x * 1000), y: round2(height / 2 - z * 1000)};
};

/** The robot's floor point: the centre of its outline points ([x, z] metres), as world/challenges.js judges it. */
export const outlineCentre = points => {
    if (!Array.isArray(points) || !points.length) return null;
    let x = 0, z = 0, n = 0;
    for (const p of points) {
        if (!Array.isArray(p) || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) continue;
        x += p[0]; z += p[1]; n++;
    }
    return n ? [x / n, z / n] : null;
};

/** A fresh recorder for one challenge mat. `owner` is opaque (the pane passes its session). */
export const createMatTelemetryRun = (matId, owner = null) => ({
    matId, owner, originMs: null, lastMs: null, nextMs: 0, samples: [], progress: null
});

/** Whether an observation at `timeMs` would be sampled (or restart the run): lets a caller skip measuring the pose. */
export const matTelemetryDue = (run, owner, timeMs) => Boolean(run) && Number.isFinite(timeMs) &&
    (run.owner !== owner || run.lastMs === null || timeMs < run.lastMs || timeMs >= run.nextMs);

/**
 * Feed one observation `{owner, timeMs, x, z}` (simulated ms, world metres). Returns the
 * recorder to keep (a new object; its `samples` array is new only when a sample was taken). A new
 * owner (a rebuilt scene) or simulated time running backwards (Reset) starts a new run.
 *
 * Samples are `{t, x, y, headingDeg, speed, error}`: t in ms since the run's first sample,
 * x/y in the mat plane (mm), heading from the motion since the previous sample (plane
 * degrees, +x = 0, toward +y positive; the mat's start heading until the robot moves),
 * speed in mm/s over that step, error the distance to the mat's track (mm).
 */
export const recordMatTelemetry = (run, {owner = null, timeMs, x, z}) => {
    if (!run || !getChallengeMat(run.matId) || !Number.isFinite(timeMs) || timeMs < 0 ||
        !Number.isFinite(x) || !Number.isFinite(z)) return run;
    let current = run;
    if (current.owner !== owner || (current.lastMs !== null && timeMs < current.lastMs)) {
        current = createMatTelemetryRun(run.matId, owner);
    }
    if (current.originMs === null) current = {...current, originMs: timeMs, nextMs: timeMs};
    if (timeMs < current.nextMs) return {...current, lastMs: timeMs};
    if (current.samples.length >= MAT_MAX_SAMPLES) return {...current, lastMs: timeMs};
    const mat = getChallengeMat(current.matId);
    const plane = worldToMatPlane(current.matId, x, z);
    const prev = current.samples[current.samples.length - 1];
    const t = Math.round(timeMs - current.originMs);
    let headingDeg = prev ? prev.headingDeg : (mat.startPose?.headingDeg ?? 0);
    let speed = 0;
    if (prev) {
        const dx = plane.x - prev.x, dy = plane.y - prev.y, dist = Math.hypot(dx, dy);
        if (dist > 0.5) headingDeg = round2(Math.atan2(dy, dx) * 180 / Math.PI);
        speed = t > prev.t ? round2(dist * 1000 / (t - prev.t)) : prev.speed;
    }
    const sample = {t, x: plane.x, y: plane.y, headingDeg, speed, error: round2(computeOffTrackDistance(mat, plane.x, plane.y))};
    // Live scoring is the same per-frame scorer scoreRecordedRun replays, one sample at a time.
    const progress = evaluateMatFrame(current.matId, sample, current.progress);
    const steps = Math.floor((timeMs - current.originMs) / MAT_SAMPLE_MS) + 1;
    return {...current, lastMs: timeMs, nextMs: current.originMs + steps * MAT_SAMPLE_MS,
        samples: [...current.samples, sample], progress};
};
