// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 Brickwright contributors
//
// Robot Lab challenge mats, deterministic per-frame / recorded-run scoring,
// A/B multi-run telemetry comparison overlays for Time Plot, and SVG rendering.

const MAT_WIDTH = 1200;
const MAT_HEIGHT = 800;
const DEFAULT_ROBOT_RADIUS = 28;

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------

const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));

const round2 = value => (Number.isFinite(value) ? Math.round(value * 100) / 100 : 0);

const pointDistance = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

/** Shortest distance from point (px, py) to line segment (ax, ay)-(bx, by). */
const pointToSegmentDistance = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    if (lenSq <= 1e-12) return Math.hypot(px - ax, py - ay);
    const t = clamp(((px - ax) * dx + (py - ay) * dy) / lenSq, 0, 1);
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
};

/** Shortest distance from point (px, py) to a polyline [[x, y], ...]. */
const pointToPolylineDistance = (px, py, polyline) => {
    if (!Array.isArray(polyline) || polyline.length === 0) return 0;
    if (polyline.length === 1) return pointDistance(px, py, polyline[0][0], polyline[0][1]);
    let best = Infinity;
    for (let i = 1; i < polyline.length; i++) {
        const d = pointToSegmentDistance(
            px, py,
            polyline[i - 1][0], polyline[i - 1][1],
            polyline[i][0], polyline[i][1]
        );
        if (d < best) best = d;
    }
    return best;
};

/** Check whether a point (x, y) lies inside an axis-aligned rectangle {x, y, width, height}. */
const pointInRect = (px, py, rect) => (
    px >= rect.x && px <= rect.x + rect.width &&
    py >= rect.y && py <= rect.y + rect.height
);

/** Check circle vs obstacle (circle or rect) collision. */
const circleHitsObstacle = (px, py, radius, obstacle) => {
    if (obstacle.type === 'circle') {
        return pointDistance(px, py, obstacle.cx, obstacle.cy) < (obstacle.r + radius);
    }
    if (obstacle.type === 'rect') {
        const nearestX = clamp(px, obstacle.x, obstacle.x + obstacle.width);
        const nearestY = clamp(py, obstacle.y, obstacle.y + obstacle.height);
        return pointDistance(px, py, nearestX, nearestY) < radius;
    }
    return false;
};

/** Build a dense closed polyline for the stadium oval track (starting at top-center, clockwise). */
const buildOvalPolyline = ({cx, cy, halfStraight, radius}, stepsPerArc = 24) => {
    const pts = [];
    const straightSteps = 4;
    // Top straight: center -> right
    for (let i = 0; i <= straightSteps; i++) {
        pts.push([round2(cx + (halfStraight * i) / straightSteps), cy - radius]);
    }
    // Right semicircle: -PI/2 -> +PI/2
    for (let i = 1; i <= stepsPerArc; i++) {
        const a = -Math.PI / 2 + (Math.PI * i) / stepsPerArc;
        pts.push([round2(cx + halfStraight + radius * Math.cos(a)), round2(cy + radius * Math.sin(a))]);
    }
    // Bottom straight: right -> left
    for (let i = 1; i <= straightSteps * 2; i++) {
        pts.push([round2(cx + halfStraight - (2 * halfStraight * i) / (straightSteps * 2)), cy + radius]);
    }
    // Left semicircle: +PI/2 -> 3*PI/2
    for (let i = 1; i <= stepsPerArc; i++) {
        const a = Math.PI / 2 + (Math.PI * i) / stepsPerArc;
        pts.push([round2(cx - halfStraight + radius * Math.cos(a)), round2(cy + radius * Math.sin(a))]);
    }
    // Close top straight: left -> center
    for (let i = 1; i <= straightSteps; i++) {
        pts.push([round2(cx - halfStraight + (halfStraight * i) / straightSteps), cy - radius]);
    }
    return pts;
};

/** Exact distance from (x, y) to the stadium oval centerline. */
const distanceToOvalTrack = ({cx, cy, halfStraight, radius}, x, y) => {
    const dx = x - cx;
    const dy = y - cy;
    if (Math.abs(dx) <= halfStraight) {
        return Math.abs(Math.abs(dy) - radius);
    }
    const arcCx = cx + Math.sign(dx) * halfStraight;
    return Math.abs(Math.hypot(x - arcCx, y - cy) - radius);
};

// ---------------------------------------------------------------------------
// Built-in Challenge Mats (bilingual EN/DE)
// ---------------------------------------------------------------------------

const OVAL_SPEC = Object.freeze({
    cx: 600,
    cy: 400,
    halfStraight: 300,
    radius: 250,
    lineWidth: 24,
    offTrackTolerance: 40
});

const LINE_FOLLOWER_OVAL = Object.freeze({
    id: 'line-follower-oval',
    kind: 'line-follower',
    title: Object.freeze({
        en: 'Line-Follower Oval',
        de: 'Linienfolger-Oval'
    }),
    description: Object.freeze({
        en: 'Follow the closed oval track through all 4 checkpoints and cross the start/finish gate with minimal off-track error.',
        de: 'Folge der geschlossenen Ovalbahn durch alle 4 Kontrollpunkte und überquere das Start-/Zieltor mit minimaler Spurabweichung.'
    }),
    dimensions: Object.freeze({width: MAT_WIDTH, height: MAT_HEIGHT, units: 'mm'}),
    startPose: Object.freeze({x: 600, y: 150, headingDeg: 0}),
    robotRadius: DEFAULT_ROBOT_RADIUS,
    targetTimeMs: 15000,
    oval: OVAL_SPEC,
    trackPolyline: Object.freeze(buildOvalPolyline(OVAL_SPEC).map(p => Object.freeze(p))),
    startFinishGate: Object.freeze({
        id: 'start-finish',
        label: Object.freeze({en: 'Start / Finish', de: 'Start / Ziel'}),
        x1: 600,
        y1: 105,
        x2: 600,
        y2: 195,
        cx: 600,
        cy: 150,
        radius: 50
    }),
    checkpoints: Object.freeze([
        Object.freeze({id: 'cp-1', label: Object.freeze({en: 'East Turn', de: 'Ostkurve'}), x: 1150, y: 400, radius: 58}),
        Object.freeze({id: 'cp-2', label: Object.freeze({en: 'South Straight', de: 'Südgerade'}), x: 600, y: 650, radius: 58}),
        Object.freeze({id: 'cp-3', label: Object.freeze({en: 'West Turn', de: 'Westkurve'}), x: 50, y: 400, radius: 58}),
        Object.freeze({id: 'cp-4', label: Object.freeze({en: 'North Approach', de: 'Nordanfahrt'}), x: 450, y: 150, radius: 58})
    ]),
    obstacles: Object.freeze([]),
    zones: Object.freeze([]),
    offTrackDistance: (x, y) => distanceToOvalTrack(OVAL_SPEC, x, y)
});

const OBSTACLE_SLALOM_REF_PATH = Object.freeze([
    Object.freeze([110, 400]),
    Object.freeze([340, 500]),
    Object.freeze([555, 270]),
    Object.freeze([740, 510]),
    Object.freeze([900, 270]),
    Object.freeze([1095, 400])
]);

const OBSTACLE_SLALOM = Object.freeze({
    id: 'obstacle-slalom',
    kind: 'obstacle-course',
    title: Object.freeze({
        en: 'Obstacle Slalom',
        de: 'Hindernis-Slalom'
    }),
    description: Object.freeze({
        en: 'Weave through all 4 slalom gates around circular and rectangular obstacles and stop in the goal zone without collisions.',
        de: 'Fahre durch alle 4 Slalomtore um runde und rechteckige Hindernisse und erreiche die Zielzone ohne Kollisionen.'
    }),
    dimensions: Object.freeze({width: MAT_WIDTH, height: MAT_HEIGHT, units: 'mm'}),
    startPose: Object.freeze({x: 110, y: 400, headingDeg: 0}),
    robotRadius: DEFAULT_ROBOT_RADIUS,
    targetTimeMs: 18000,
    offTrackTolerance: 85,
    referencePath: OBSTACLE_SLALOM_REF_PATH,
    obstacles: Object.freeze([
        Object.freeze({id: 'obs-pylon-a', type: 'circle', cx: 340, cy: 290, r: 48, label: Object.freeze({en: 'Pylon A', de: 'Pylone A'})}),
        Object.freeze({id: 'obs-barrier-b', type: 'rect', x: 510, y: 430, width: 90, height: 110, label: Object.freeze({en: 'Barrier B', de: 'Barriere B'})}),
        Object.freeze({id: 'obs-pylon-c', type: 'circle', cx: 740, cy: 270, r: 52, label: Object.freeze({en: 'Pylon C', de: 'Pylone C'})}),
        Object.freeze({id: 'obs-barrier-d', type: 'rect', x: 860, y: 460, width: 85, height: 95, label: Object.freeze({en: 'Barrier D', de: 'Barriere D'})})
    ]),
    gates: Object.freeze([
        Object.freeze({id: 'gate-1', label: Object.freeze({en: 'Gate 1', de: 'Tor 1'}), x: 340, y: 500, radius: 72}),
        Object.freeze({id: 'gate-2', label: Object.freeze({en: 'Gate 2', de: 'Tor 2'}), x: 555, y: 270, radius: 72}),
        Object.freeze({id: 'gate-3', label: Object.freeze({en: 'Gate 3', de: 'Tor 3'}), x: 740, y: 510, radius: 72}),
        Object.freeze({id: 'gate-4', label: Object.freeze({en: 'Gate 4', de: 'Tor 4'}), x: 900, y: 270, radius: 72})
    ]),
    goalZone: Object.freeze({
        id: 'goal-zone',
        type: 'goal',
        label: Object.freeze({en: 'Goal Zone', de: 'Zielzone'}),
        x: 1030,
        y: 310,
        width: 130,
        height: 180,
        cx: 1095,
        cy: 400
    }),
    checkpoints: Object.freeze([
        Object.freeze({id: 'gate-1', label: Object.freeze({en: 'Gate 1', de: 'Tor 1'}), x: 340, y: 500, radius: 72}),
        Object.freeze({id: 'gate-2', label: Object.freeze({en: 'Gate 2', de: 'Tor 2'}), x: 555, y: 270, radius: 72}),
        Object.freeze({id: 'gate-3', label: Object.freeze({en: 'Gate 3', de: 'Tor 3'}), x: 740, y: 510, radius: 72}),
        Object.freeze({id: 'gate-4', label: Object.freeze({en: 'Gate 4', de: 'Tor 4'}), x: 900, y: 270, radius: 72})
    ]),
    zones: Object.freeze([
        Object.freeze({
            id: 'goal-zone',
            type: 'goal',
            label: Object.freeze({en: 'Goal Zone', de: 'Zielzone'}),
            x: 1030,
            y: 310,
            width: 130,
            height: 180,
            cx: 1095,
            cy: 400
        })
    ]),
    offTrackDistance: (x, y) => pointToPolylineDistance(x, y, OBSTACLE_SLALOM_REF_PATH)
});

const MISSION_CARGO_REF_PATH = Object.freeze([
    Object.freeze([130, 660]),
    Object.freeze([230, 205]),
    Object.freeze([625, 205]),
    Object.freeze([985, 280]),
    Object.freeze([980, 635])
]);

const MISSION_CARGO = Object.freeze({
    id: 'mission-cargo',
    kind: 'mission-scoring',
    title: Object.freeze({
        en: 'Cargo Mission Arena',
        de: 'Fracht-Missionsarena'
    }),
    description: Object.freeze({
        en: 'Pick up cargo in the pickup zone, deliver to both delivery pads, and park in the bay within the timed bonus window.',
        de: 'Nimm Fracht in der Abholzone auf, liefere an beide Ablagefelder und parke innerhalb des Zeitbonus-Fensters in der Parkbucht.'
    }),
    dimensions: Object.freeze({width: MAT_WIDTH, height: MAT_HEIGHT, units: 'mm'}),
    startPose: Object.freeze({x: 130, y: 660, headingDeg: 0}),
    robotRadius: DEFAULT_ROBOT_RADIUS,
    targetTimeMs: 20000,
    bonusWindowMs: 35000,
    offTrackTolerance: 120,
    referencePath: MISSION_CARGO_REF_PATH,
    obstacles: Object.freeze([
        Object.freeze({
            id: 'crate-divider',
            type: 'rect',
            x: 560,
            y: 420,
            width: 130,
            height: 90,
            label: Object.freeze({en: 'Cargo Divider', de: 'Trennwürfel'})
        })
    ]),
    zones: Object.freeze([
        Object.freeze({
            id: 'pickup',
            type: 'pickup',
            label: Object.freeze({en: 'Pickup Zone', de: 'Abholzone'}),
            x: 140,
            y: 130,
            width: 180,
            height: 150,
            cx: 230,
            cy: 205
        }),
        Object.freeze({
            id: 'delivery-a',
            type: 'delivery',
            label: Object.freeze({en: 'Delivery Pad A', de: 'Ablagefeld A'}),
            x: 540,
            y: 130,
            width: 170,
            height: 150,
            cx: 625,
            cy: 205
        }),
        Object.freeze({
            id: 'delivery-b',
            type: 'delivery',
            label: Object.freeze({en: 'Delivery Pad B', de: 'Ablagefeld B'}),
            x: 900,
            y: 200,
            width: 170,
            height: 160,
            cx: 985,
            cy: 280
        }),
        Object.freeze({
            id: 'parking',
            type: 'parking',
            label: Object.freeze({en: 'Parking Bay', de: 'Parkbucht'}),
            x: 880,
            y: 560,
            width: 200,
            height: 150,
            cx: 980,
            cy: 635
        })
    ]),
    objectives: Object.freeze([
        Object.freeze({id: 'pickup', points: 150, label: Object.freeze({en: 'Cargo Pickup', de: 'Frachtaufnahme'})}),
        Object.freeze({id: 'delivery-a', points: 250, label: Object.freeze({en: 'Deliver Pad A', de: 'Ablage A'})}),
        Object.freeze({id: 'delivery-b', points: 250, label: Object.freeze({en: 'Deliver Pad B', de: 'Ablage B'})}),
        Object.freeze({id: 'parking', points: 200, label: Object.freeze({en: 'Park in Bay', de: 'In Parkbucht parken'})}),
        Object.freeze({id: 'time-bonus', points: 150, label: Object.freeze({en: 'Timed Bonus', de: 'Zeitbonus'})})
    ]),
    checkpoints: Object.freeze([
        Object.freeze({id: 'pickup', label: Object.freeze({en: 'Pickup Zone', de: 'Abholzone'}), x: 230, y: 205, radius: 90}),
        Object.freeze({id: 'delivery-a', label: Object.freeze({en: 'Delivery Pad A', de: 'Ablagefeld A'}), x: 625, y: 205, radius: 85}),
        Object.freeze({id: 'delivery-b', label: Object.freeze({en: 'Delivery Pad B', de: 'Ablagefeld B'}), x: 985, y: 280, radius: 85}),
        Object.freeze({id: 'parking', label: Object.freeze({en: 'Parking Bay', de: 'Parkbucht'}), x: 980, y: 635, radius: 95})
    ]),
    offTrackDistance: (x, y) => pointToPolylineDistance(x, y, MISSION_CARGO_REF_PATH)
});

export const CHALLENGE_MATS = Object.freeze([
    LINE_FOLLOWER_OVAL,
    OBSTACLE_SLALOM,
    MISSION_CARGO
]);

export const CHALLENGE_MAT_IDS = Object.freeze(CHALLENGE_MATS.map(m => m.id));

const MAT_BY_ID = new Map(CHALLENGE_MATS.map(m => [m.id, m]));

export const getChallengeMat = matId => (typeof matId === 'string' && MAT_BY_ID.has(matId) ? MAT_BY_ID.get(matId) : null);

export const computeOffTrackDistance = (matOrId, x, y) => {
    const mat = typeof matOrId === 'string' ? getChallengeMat(matOrId) : matOrId;
    if (!mat || !Number.isFinite(x) || !Number.isFinite(y)) return 0;
    if (typeof mat.offTrackDistance === 'function') return mat.offTrackDistance(x, y);
    const path = mat.trackPolyline || mat.referencePath;
    return path ? pointToPolylineDistance(x, y, path) : 0;
};

export const detectObstacleCollisions = (matOrId, x, y, robotRadius = DEFAULT_ROBOT_RADIUS) => {
    const mat = typeof matOrId === 'string' ? getChallengeMat(matOrId) : matOrId;
    if (!mat || !Array.isArray(mat.obstacles) || !Number.isFinite(x) || !Number.isFinite(y)) return [];
    const r = Number.isFinite(robotRadius) && robotRadius > 0 ? robotRadius : (mat.robotRadius || DEFAULT_ROBOT_RADIUS);
    const hits = [];
    for (const obs of mat.obstacles) {
        if (circleHitsObstacle(x, y, r, obs)) hits.push(obs.id);
    }
    return hits;
};

// ---------------------------------------------------------------------------
// Deterministic Per-Frame & Recorded-Run Scoring
// ---------------------------------------------------------------------------

const createInitialProgress = (mat, t) => ({
    matId: mat.id,
    frameCount: 0,
    startTimeMs: t,
    lastTimeMs: t,
    elapsedMs: 0,
    lapTimeMs: null,
    completed: false,
    checkpointsReached: [],
    nextCheckpointIndex: 0,
    collisions: 0,
    inCollision: false,
    collidingObstacleIds: [],
    collisionFrames: 0,
    offTrackDistance: 0,
    offTrackCount: 0,
    maxOffTrackDistance: 0,
    sumSqError: 0,
    rmsError: 0,
    offTrackPenalty: 0,
    collisionPenalty: 0,
    pickups: 0,
    deliveries: [],
    parked: false,
    hasCargo: false,
    objectivesCompleted: [],
    penalties: 0,
    events: [],
    score: 0,
    progress: 0
});

const computeCompositeScore = (mat, next) => {
    let raw = 0;
    if (mat.id === 'line-follower-oval') {
        const cpScore = next.checkpointsReached.length * 125; // up to 500
        const lapScore = next.completed ? 300 : 0;
        let bonus = 0;
        if (next.completed) {
            const timeRatio = clamp(1 - Math.max(0, (next.lapTimeMs ?? next.elapsedMs) - mat.targetTimeMs) / (mat.targetTimeMs * 2), 0, 1);
            const accRatio = clamp(1 - next.rmsError / (mat.oval.offTrackTolerance * 2), 0, 1);
            bonus = Math.round(100 * timeRatio + 100 * accRatio);
        }
        raw = cpScore + lapScore + bonus - next.penalties;
    } else if (mat.id === 'obstacle-slalom') {
        const gateScore = next.checkpointsReached.length * 150; // up to 600
        const goalScore = next.completed ? 250 : 0;
        let bonus = 0;
        if (next.completed) {
            const timeRatio = clamp(1 - Math.max(0, (next.lapTimeMs ?? next.elapsedMs) - mat.targetTimeMs) / (mat.targetTimeMs * 2), 0, 1);
            const cleanBonus = next.collisions === 0 ? 75 : 0;
            bonus = Math.round(75 * timeRatio + cleanBonus);
        }
        raw = gateScore + goalScore + bonus - next.penalties;
    } else if (mat.id === 'mission-cargo') {
        const pickupPts = next.pickups > 0 ? 150 : 0;
        const deliveryPts = next.deliveries.length * 250; // up to 500
        const parkPts = next.parked ? 200 : 0;
        let timeBonus = 0;
        if (next.completed) {
            const finishMs = next.lapTimeMs ?? next.elapsedMs;
            if (finishMs <= mat.targetTimeMs) {
                timeBonus = 150;
            } else if (finishMs < mat.bonusWindowMs) {
                const frac = (mat.bonusWindowMs - finishMs) / (mat.bonusWindowMs - mat.targetTimeMs);
                timeBonus = Math.round(150 * clamp(frac, 0, 1));
            }
        }
        raw = pickupPts + deliveryPts + parkPts + timeBonus - next.penalties;
    }
    return clamp(Math.round(raw), 0, 1000);
};

/**
 * Deterministic per-step scorer for a challenge mat.
 * Pure function: does not mutate `state` or `prevProgress`.
 */
export const evaluateMatFrame = (matId, state, prevProgress = null) => {
    const mat = getChallengeMat(matId);
    if (!mat) throw new Error(`Unknown challenge mat: ${String(matId)}`);
    if (!state || !Number.isFinite(state.x) || !Number.isFinite(state.y)) {
        throw new Error('evaluateMatFrame requires finite numeric state.x and state.y');
    }

    const t = Number.isFinite(state.t) ? state.t : (prevProgress ? prevProgress.lastTimeMs : 0);
    const prev = prevProgress && prevProgress.matId === mat.id
        ? prevProgress
        : createInitialProgress(mat, t);

    // Clone mutable collections so prevProgress is never mutated.
    const checkpointsReached = prev.checkpointsReached.slice();
    const deliveries = prev.deliveries.slice();
    const objectivesCompleted = prev.objectivesCompleted.slice();
    const events = prev.events.slice();

    const frameCount = prev.frameCount + 1;
    const startTimeMs = prev.frameCount === 0 ? t : prev.startTimeMs;
    const elapsedMs = Math.max(prev.elapsedMs, Math.max(0, t - startTimeMs));

    // Once completed, keep the terminal completion snapshot stable (deterministic lock-in).
    if (prev.completed) {
        return {
            ...prev,
            frameCount,
            lastTimeMs: Math.max(prev.lastTimeMs, t),
            checkpointsReached,
            deliveries,
            objectivesCompleted,
            events
        };
    }

    // Track / reference error evaluation
    const offTrackDistance = computeOffTrackDistance(mat, state.x, state.y);
    const sumSqError = prev.sumSqError + offTrackDistance * offTrackDistance;
    const rmsError = Math.sqrt(sumSqError / frameCount);
    const maxOffTrackDistance = Math.max(prev.maxOffTrackDistance, offTrackDistance);

    let offTrackCount = prev.offTrackCount;
    let offTrackPenalty = prev.offTrackPenalty;
    if (mat.id === 'line-follower-oval') {
        const tol = mat.oval.offTrackTolerance;
        if (offTrackDistance > tol) {
            offTrackCount += 1;
            const excess = offTrackDistance - tol;
            offTrackPenalty += Math.min(25, Math.max(4, excess * 0.25));
            if (prev.offTrackDistance <= tol) {
                events.push({t, type: 'off-track', distance: round2(offTrackDistance)});
            }
        }
    }

    // Obstacle collision evaluation
    const collidingObstacleIds = detectObstacleCollisions(mat, state.x, state.y, state.robotRadius);
    const inCollision = collidingObstacleIds.length > 0;
    let collisions = prev.collisions;
    let collisionFrames = prev.collisionFrames;
    let collisionPenalty = prev.collisionPenalty;

    if (inCollision) {
        collisionFrames += 1;
        if (!prev.inCollision) {
            collisions += 1;
            collisionPenalty += mat.id === 'mission-cargo' ? 100 : 120;
            events.push({t, type: 'collision', obstacleId: collidingObstacleIds[0], obstacleIds: collidingObstacleIds});
        } else {
            // Mild sustained-contact penalty while remaining inside an obstacle
            collisionPenalty += 10;
        }
    }

    let nextCheckpointIndex = prev.nextCheckpointIndex;
    let completed = false;
    let lapTimeMs = prev.lapTimeMs;
    let pickups = prev.pickups;
    let parked = prev.parked;
    let hasCargo = prev.hasCargo;
    let progress = prev.progress;

    // Mat-specific progression rules
    if (mat.id === 'line-follower-oval') {
        const cps = mat.checkpoints;
        if (nextCheckpointIndex < cps.length) {
            const cp = cps[nextCheckpointIndex];
            if (pointDistance(state.x, state.y, cp.x, cp.y) <= cp.radius) {
                checkpointsReached.push(cp.id);
                nextCheckpointIndex += 1;
                events.push({t, type: 'checkpoint', checkpointId: cp.id, index: nextCheckpointIndex});
            }
        }
        // After all 4 checkpoints are reached in order, crossing the start/finish gate completes the lap.
        if (nextCheckpointIndex === cps.length) {
            const gate = mat.startFinishGate;
            if (pointDistance(state.x, state.y, gate.cx, gate.cy) <= gate.radius) {
                completed = true;
                lapTimeMs = elapsedMs;
                events.push({t, type: 'lap-complete', lapTimeMs});
            }
        }
        progress = completed ? 1 : (checkpointsReached.length / (cps.length + 1));
    } else if (mat.id === 'obstacle-slalom') {
        const gates = mat.gates;
        if (nextCheckpointIndex < gates.length) {
            const gate = gates[nextCheckpointIndex];
            if (pointDistance(state.x, state.y, gate.x, gate.y) <= gate.radius) {
                checkpointsReached.push(gate.id);
                nextCheckpointIndex += 1;
                events.push({t, type: 'gate', gateId: gate.id, index: nextCheckpointIndex});
            }
        }
        if (nextCheckpointIndex === gates.length && pointInRect(state.x, state.y, mat.goalZone)) {
            completed = true;
            lapTimeMs = elapsedMs;
            events.push({t, type: 'goal-reached', lapTimeMs});
        }
        progress = completed ? 1 : (checkpointsReached.length / (gates.length + 1));
    } else if (mat.id === 'mission-cargo') {
        const pickupZone = mat.zones.find(z => z.id === 'pickup');
        const deliveryA = mat.zones.find(z => z.id === 'delivery-a');
        const deliveryB = mat.zones.find(z => z.id === 'delivery-b');
        const parkingZone = mat.zones.find(z => z.id === 'parking');

        // 1. Pickup zone
        if (pointInRect(state.x, state.y, pickupZone)) {
            const wantsPickup = state.carrying === true || state.carrying === undefined || (typeof state.carrying === 'number' && state.carrying > 0);
            if (wantsPickup && (!hasCargo || pickups === 0)) {
                hasCargo = true;
                pickups += 1;
                if (!checkpointsReached.includes('pickup')) checkpointsReached.push('pickup');
                if (!objectivesCompleted.includes('pickup')) objectivesCompleted.push('pickup');
                events.push({t, type: 'pickup', zoneId: 'pickup', count: pickups});
            }
        }

        // 2. Delivery pads (require prior pickup or active carrying)
        const canDeliver = hasCargo || pickups > 0 || state.carrying === true;
        for (const pad of [deliveryA, deliveryB]) {
            if (canDeliver && !deliveries.includes(pad.id) && pointInRect(state.x, state.y, pad)) {
                deliveries.push(pad.id);
                if (!checkpointsReached.includes(pad.id)) checkpointsReached.push(pad.id);
                if (!objectivesCompleted.includes(pad.id)) objectivesCompleted.push(pad.id);
                // If the robot explicitly reports carrying === false on drop-off, clear hasCargo;
                // otherwise keep multi-cargo capability when carrying === true.
                if (state.carrying === false) hasCargo = false;
                events.push({t, type: 'delivery', zoneId: pad.id});
            }
        }

        // 3. Parking bay (counts once at least one delivery has been made; completes mission once both pads delivered)
        if (deliveries.length > 0 && pointInRect(state.x, state.y, parkingZone)) {
            if (!parked) {
                parked = true;
                if (!checkpointsReached.includes('parking')) checkpointsReached.push('parking');
                if (!objectivesCompleted.includes('parking')) objectivesCompleted.push('parking');
                events.push({t, type: 'parked', zoneId: 'parking'});
            }
            if (deliveries.includes('delivery-a') && deliveries.includes('delivery-b')) {
                completed = true;
                lapTimeMs = elapsedMs;
                if (lapTimeMs <= mat.bonusWindowMs && !objectivesCompleted.includes('time-bonus')) {
                    objectivesCompleted.push('time-bonus');
                }
                events.push({t, type: 'mission-complete', lapTimeMs});
            }
        }
        nextCheckpointIndex = checkpointsReached.length;
        progress = completed ? 1 : clamp(objectivesCompleted.filter(id => id !== 'time-bonus').length / 4, 0, 1);
    }

    const penalties = Math.round(offTrackPenalty + collisionPenalty);

    const next = {
        matId: mat.id,
        frameCount,
        startTimeMs,
        lastTimeMs: Math.max(prev.lastTimeMs, t),
        elapsedMs,
        lapTimeMs,
        completed,
        checkpointsReached,
        nextCheckpointIndex,
        collisions,
        inCollision,
        collidingObstacleIds,
        collisionFrames,
        offTrackDistance: round2(offTrackDistance),
        offTrackCount,
        maxOffTrackDistance: round2(maxOffTrackDistance),
        sumSqError,
        rmsError: round2(rmsError),
        offTrackPenalty: Math.round(offTrackPenalty),
        collisionPenalty: Math.round(collisionPenalty),
        pickups,
        deliveries,
        parked,
        hasCargo,
        objectivesCompleted,
        penalties,
        events,
        score: 0,
        progress: round2(progress)
    };
    next.score = computeCompositeScore(mat, next);
    return next;
};

/**
 * Deterministically replay an array of telemetry samples on a challenge mat.
 */
export const scoreRecordedRun = (matId, samples = []) => {
    const mat = getChallengeMat(matId);
    if (!mat) throw new Error(`Unknown challenge mat: ${String(matId)}`);
    const validSamples = Array.isArray(samples)
        ? samples.filter(s => s && Number.isFinite(s.x) && Number.isFinite(s.y))
        : [];

    if (validSamples.length === 0) {
        const empty = createInitialProgress(mat, 0);
        return {
            matId: mat.id,
            totalScore: 0,
            completed: false,
            lapTimeMs: null,
            elapsedMs: 0,
            penalties: 0,
            checkpointsReached: [],
            collisions: 0,
            rmsError: 0,
            maxOffTrackDistance: 0,
            events: [],
            finalProgress: empty
        };
    }

    let progress = null;
    for (const sample of validSamples) {
        progress = evaluateMatFrame(mat.id, sample, progress);
    }

    return {
        matId: mat.id,
        totalScore: progress.score,
        completed: progress.completed,
        lapTimeMs: progress.lapTimeMs,
        elapsedMs: progress.elapsedMs,
        penalties: progress.penalties,
        checkpointsReached: progress.checkpointsReached,
        collisions: progress.collisions,
        rmsError: progress.rmsError,
        maxOffTrackDistance: progress.maxOffTrackDistance,
        events: progress.events,
        finalProgress: progress
    };
};

// ---------------------------------------------------------------------------
// A/B Multi-Run Telemetry Comparison & Time Plot Overlay Builder
// ---------------------------------------------------------------------------

const normalizeRunInput = (run, fallbackMatId) => {
    if (Array.isArray(run)) {
        return {samples: run, matId: fallbackMatId || null, scoreResult: null};
    }
    if (run && typeof run === 'object') {
        const samples = Array.isArray(run.samples) ? run.samples : [];
        return {
            samples,
            matId: run.matId || fallbackMatId || null,
            scoreResult: run.scoreResult || null
        };
    }
    return {samples: [], matId: fallbackMatId || null, scoreResult: null};
};

const extractSampleChannel = (sample, channel, mat) => {
    if (!sample) return null;
    if (channel === 'error') {
        if (Number.isFinite(sample.error)) return sample.error;
        if (mat && Number.isFinite(sample.x) && Number.isFinite(sample.y)) {
            return computeOffTrackDistance(mat, sample.x, sample.y);
        }
        return null;
    }
    if (channel.startsWith('sensors.')) {
        const key = channel.slice('sensors.'.length);
        const val = sample.sensors && sample.sensors[key];
        return Number.isFinite(val) ? val : null;
    }
    const val = sample[channel];
    return Number.isFinite(val) ? val : null;
};

/** Linearly interpolate a channel along normalized time [0..duration] of a run. */
const sampleChannelAt = (samples, relTimes, targetTime, channel, mat) => {
    if (!samples.length) return null;
    if (samples.length === 1) return extractSampleChannel(samples[0], channel, mat);

    const lastIdx = samples.length - 1;
    if (targetTime <= relTimes[0]) return extractSampleChannel(samples[0], channel, mat);
    if (targetTime >= relTimes[lastIdx]) return extractSampleChannel(samples[lastIdx], channel, mat);

    // Binary search for bracketing interval
    let lo = 0;
    let hi = lastIdx;
    while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (relTimes[mid] <= targetTime) lo = mid;
        else hi = mid;
    }
    const v0 = extractSampleChannel(samples[lo], channel, mat);
    const v1 = extractSampleChannel(samples[hi], channel, mat);
    if (!Number.isFinite(v0) && !Number.isFinite(v1)) return null;
    if (!Number.isFinite(v0)) return v1;
    if (!Number.isFinite(v1)) return v0;
    const span = relTimes[hi] - relTimes[lo];
    if (span <= 0) return v0;
    const alpha = (targetTime - relTimes[lo]) / span;
    return v0 + (v1 - v0) * alpha;
};

const rmsOf = values => {
    const finite = values.filter(Number.isFinite);
    if (!finite.length) return 0;
    let sum = 0;
    for (const v of finite) sum += v * v;
    return Math.sqrt(sum / finite.length);
};

const buildSvgOverlayPaths = (timeGrid, valuesA, valuesB, deltaValues, {width = 292, height = 102} = {}) => {
    const padLeft = 32;
    const padRight = 14;
    const padTop = 10;
    const padBottom = 26;
    const plotW = Math.max(10, width - padLeft - padRight);
    const plotH = Math.max(10, height - padTop - padBottom);

    const combined = [...valuesA, ...valuesB].filter(Number.isFinite);
    const min = combined.length ? Math.min(...combined) : 0;
    const max = combined.length ? Math.max(...combined) : 1;
    const span = max - min || 1;
    const tMax = timeGrid.length > 1 ? (timeGrid[timeGrid.length - 1] - timeGrid[0] || 1) : 1;
    const t0 = timeGrid.length ? timeGrid[0] : 0;

    const toPoints = series => {
        const pts = [];
        for (let i = 0; i < timeGrid.length; i++) {
            const v = series[i];
            if (!Number.isFinite(v)) continue;
            const x = padLeft + ((timeGrid[i] - t0) / tMax) * plotW;
            const y = padTop + plotH - ((v - min) / span) * plotH;
            pts.push([round2(x), round2(y)]);
        }
        return pts;
    };

    const pointsToPath = pts => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join(' ');

    const pointsA = toPoints(valuesA);
    const pointsB = toPoints(valuesB);

    const finiteDelta = deltaValues.filter(Number.isFinite);
    const deltaMin = finiteDelta.length ? Math.min(...finiteDelta) : 0;
    const deltaMax = finiteDelta.length ? Math.max(...finiteDelta) : 0;
    const deltaAbs = Math.max(Math.abs(deltaMin), Math.abs(deltaMax), 1);
    const deltaPoints = [];
    for (let i = 0; i < timeGrid.length; i++) {
        const v = deltaValues[i];
        if (!Number.isFinite(v)) continue;
        const x = padLeft + ((timeGrid[i] - t0) / tMax) * plotW;
        const y = padTop + plotH / 2 - (v / deltaAbs) * (plotH / 2);
        deltaPoints.push([round2(x), round2(y)]);
    }

    return {
        viewBox: `0 0 ${width} ${height}`,
        pathA: pointsToPath(pointsA),
        pathB: pointsToPath(pointsB),
        deltaPath: pointsToPath(deltaPoints),
        pointsA,
        pointsB,
        deltaPoints,
        min: round2(min),
        max: round2(max),
        deltaMin: round2(deltaMin),
        deltaMax: round2(deltaMax)
    };
};

/**
 * Produce an A/B multi-run telemetry comparison payload for Time Plot.
 */
export const buildTelemetryComparison = (runAInput, runBInput, options = {}) => {
    const normA = normalizeRunInput(runAInput, options.matId);
    const normB = normalizeRunInput(runBInput, options.matId);
    const matId = options.matId || normA.matId || normB.matId || null;
    const mat = matId ? getChallengeMat(matId) : null;

    const samplesA = normA.samples.filter(s => s && Number.isFinite(s.t));
    const samplesB = normB.samples.filter(s => s && Number.isFinite(s.t));

    const startA = samplesA.length ? samplesA[0].t : 0;
    const startB = samplesB.length ? samplesB[0].t : 0;
    const relA = samplesA.map(s => Math.max(0, s.t - startA));
    const relB = samplesB.map(s => Math.max(0, s.t - startB));

    const durationA = relA.length ? relA[relA.length - 1] : 0;
    const durationB = relB.length ? relB[relB.length - 1] : 0;
    const maxDuration = Math.max(durationA, durationB);

    const alignBy = options.alignBy === 'progress' ? 'progress' : 'time';
    const defaultGridSize = Math.max(2, Math.min(100, Math.max(samplesA.length, samplesB.length, 2)));
    const gridSize = Number.isInteger(options.gridSize) && options.gridSize >= 2 ? options.gridSize : defaultGridSize;

    const timeGrid = [];
    const normalizedProgress = [];
    for (let i = 0; i < gridSize; i++) {
        const p = i / (gridSize - 1);
        normalizedProgress.push(round2(p));
        timeGrid.push(round2(p * maxDuration));
    }

    // Discover channels
    let channels;
    if (Array.isArray(options.channels) && options.channels.length) {
        channels = options.channels.slice();
    } else {
        const discovered = new Set(['speed', 'error', 'x', 'y', 'headingDeg']);
        for (const s of [...samplesA, ...samplesB]) {
            if (s.sensors && typeof s.sensors === 'object') {
                for (const key of Object.keys(s.sensors)) {
                    if (Number.isFinite(s.sensors[key])) discovered.add(`sensors.${key}`);
                }
            }
        }
        channels = [...discovered];
    }

    const seriesA = {};
    const seriesB = {};
    const deltaSeries = {};
    const overlayPaths = {};
    const timePlotSeries = {};

    const plotDims = {
        width: Number.isFinite(options.plotWidth) ? options.plotWidth : 292,
        height: Number.isFinite(options.plotHeight) ? options.plotHeight : 102
    };

    for (const ch of channels) {
        const arrA = [];
        const arrB = [];
        const arrDelta = [];
        for (let i = 0; i < gridSize; i++) {
            const p = i / (gridSize - 1);
            const tA = alignBy === 'progress' ? p * durationA : timeGrid[i];
            const tB = alignBy === 'progress' ? p * durationB : timeGrid[i];
            const vA = sampleChannelAt(samplesA, relA, tA, ch, mat);
            const vB = sampleChannelAt(samplesB, relB, tB, ch, mat);
            const rA = Number.isFinite(vA) ? round2(vA) : null;
            const rB = Number.isFinite(vB) ? round2(vB) : null;
            arrA.push(rA);
            arrB.push(rB);
            arrDelta.push(rA !== null && rB !== null ? round2(rB - rA) : null);
        }
        seriesA[ch] = arrA;
        seriesB[ch] = arrB;
        deltaSeries[ch] = arrDelta;
        overlayPaths[ch] = buildSvgOverlayPaths(timeGrid, arrA, arrB, arrDelta, plotDims);
        timePlotSeries[ch] = {
            runA: timeGrid.map((time, i) => ({time, value: arrA[i]})),
            runB: timeGrid.map((time, i) => ({time, value: arrB[i]})),
            delta: timeGrid.map((time, i) => ({time, value: arrDelta[i]}))
        };
    }

    // Score both runs if a mat is available
    const scoreA = normA.scoreResult || (mat ? scoreRecordedRun(mat.id, samplesA) : null);
    const scoreB = normB.scoreResult || (mat ? scoreRecordedRun(mat.id, samplesB) : null);

    const errA = seriesA.error || [];
    const errB = seriesB.error || [];
    const errDelta = deltaSeries.error || [];
    const finiteAbsErrDeltas = errDelta.filter(Number.isFinite).map(Math.abs);
    const maxErrorDelta = finiteAbsErrDeltas.length ? round2(Math.max(...finiteAbsErrDeltas)) : 0;

    const rawErrA = samplesA.map(s => extractSampleChannel(s, 'error', mat)).filter(Number.isFinite);
    const rawErrB = samplesB.map(s => extractSampleChannel(s, 'error', mat)).filter(Number.isFinite);
    const rmsErrorA = round2(rmsOf(rawErrA.length ? rawErrA : errA));
    const rmsErrorB = round2(rmsOf(rawErrB.length ? rawErrB : errB));

    const effectiveTimeA = scoreA && Number.isFinite(scoreA.lapTimeMs) ? scoreA.lapTimeMs : durationA;
    const effectiveTimeB = scoreB && Number.isFinite(scoreB.lapTimeMs) ? scoreB.lapTimeMs : durationB;
    const deltaTimeMs = round2(effectiveTimeB - effectiveTimeA);

    const totalScoreA = scoreA ? scoreA.totalScore : (Number.isFinite(runAInput?.totalScore) ? runAInput.totalScore : 0);
    const totalScoreB = scoreB ? scoreB.totalScore : (Number.isFinite(runBInput?.totalScore) ? runBInput.totalScore : 0);
    const deltaScore = round2(totalScoreB - totalScoreA);

    return {
        matId,
        alignBy,
        gridSize,
        timeGrid,
        normalizedProgress,
        channels,
        seriesA,
        seriesB,
        deltaSeries,
        overlayPaths,
        timePlotSeries,
        scoreA,
        scoreB,
        summary: {
            durationA: round2(durationA),
            durationB: round2(durationB),
            deltaTimeMs,
            scoreA: totalScoreA,
            scoreB: totalScoreB,
            deltaScore,
            maxErrorDelta,
            rmsErrorA,
            rmsErrorB,
            completedA: Boolean(scoreA?.completed),
            completedB: Boolean(scoreB?.completed)
        }
    };
};

// ---------------------------------------------------------------------------
// Deterministic SVG Mat & Trajectory Renderer
// ---------------------------------------------------------------------------

const escapeXml = value => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const renderTrajectoryOverlay = (run, tag, defaultColor) => {
    const samples = Array.isArray(run) ? run : (Array.isArray(run?.samples) ? run.samples : []);
    const pts = samples.filter(s => s && Number.isFinite(s.x) && Number.isFinite(s.y));
    if (pts.length === 0) return '';
    const color = (run && typeof run.color === 'string' && run.color) || defaultColor;
    const dash = tag === 'B' ? ' stroke-dasharray="10 6"' : '';
    const attrPoints = pts.map(p => `${round2(p.x)},${round2(p.y)}`).join(' ');
    const start = pts[0];
    const end = pts[pts.length - 1];
    return [
        `<g data-trajectory="run-${tag}">`,
        pts.length > 1
            ? `  <polyline data-run="${tag}" points="${attrPoints}" fill="none" stroke="${escapeXml(color)}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"${dash} />`
            : '',
        `  <circle cx="${round2(start.x)}" cy="${round2(start.y)}" r="8" fill="${escapeXml(color)}" stroke="#ffffff" stroke-width="2" />`,
        `  <circle cx="${round2(end.x)}" cy="${round2(end.y)}" r="7" fill="#ffffff" stroke="${escapeXml(color)}" stroke-width="3" />`,
        `</g>`
    ].filter(Boolean).join('\n');
};

/**
 * Deterministic SVG generator for a challenge mat surface, track/obstacles/zones,
 * and optional Run A / Run B trajectory overlays.
 */
export const renderMatSvg = (matId, overlays = {}) => {
    const mat = getChallengeMat(matId);
    if (!mat) throw new Error(`Unknown challenge mat: ${String(matId)}`);

    const locale = overlays.locale === 'de' ? 'de' : 'en';
    const showGrid = overlays.showGrid !== false;
    const showLabels = overlays.showLabels !== false;
    const {width, height} = mat.dimensions;
    const title = mat.title[locale] || mat.title.en;
    const desc = mat.description[locale] || mat.description.en;

    const parts = [
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" data-mat-id="${escapeXml(mat.id)}">`,
        `<title>${escapeXml(title)}</title>`,
        `<desc>${escapeXml(desc)}</desc>`,
        `<rect x="0" y="0" width="${width}" height="${height}" fill="#f8fafc" stroke="#94a3b8" stroke-width="4" />`
    ];

    // Optional subtle 100mm grid
    if (showGrid) {
        const gridLines = [];
        for (let x = 100; x < width; x += 100) gridLines.push(`M${x} 0 V${height}`);
        for (let y = 100; y < height; y += 100) gridLines.push(`M0 ${y} H${width}`);
        parts.push(`<path data-layer="grid" d="${gridLines.join(' ')}" stroke="#e2e8f0" stroke-width="1" fill="none" />`);
    }

    // Mat-specific surface graphics
    if (mat.id === 'line-follower-oval') {
        const pts = mat.trackPolyline.map(p => `${p[0]},${p[1]}`).join(' ');
        parts.push(`<g data-layer="track">`);
        parts.push(`  <polyline points="${pts}" fill="none" stroke="#1e293b" stroke-width="${mat.oval.lineWidth}" stroke-linejoin="round" stroke-linecap="round" />`);
        const g = mat.startFinishGate;
        parts.push(`  <line data-gate="${escapeXml(g.id)}" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}" stroke="#16a34a" stroke-width="6" stroke-dasharray="8 6" />`);
        if (showLabels) {
            parts.push(`  <text x="${g.cx}" y="${g.y1 - 12}" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#15803d">${escapeXml(g.label[locale])}</text>`);
        }
        parts.push(`</g>`);

        parts.push(`<g data-layer="checkpoints">`);
        mat.checkpoints.forEach((cp, idx) => {
            parts.push(`  <circle data-checkpoint="${escapeXml(cp.id)}" cx="${cp.x}" cy="${cp.y}" r="${cp.radius}" fill="rgba(37,99,235,0.10)" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4" />`);
            if (showLabels) {
                parts.push(`  <text x="${cp.x}" y="${cp.y + 5}" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1d4ed8">${idx + 1}</text>`);
            }
        });
        parts.push(`</g>`);
    } else if (mat.id === 'obstacle-slalom') {
        if (overlays.showReferencePath !== false) {
            const refPts = mat.referencePath.map(p => `${p[0]},${p[1]}`).join(' ');
            parts.push(`<polyline data-layer="reference-path" points="${refPts}" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="10 8" />`);
        }
        // Goal zone
        const gz = mat.goalZone;
        parts.push(`<g data-layer="zones">`);
        parts.push(`  <rect data-zone="${escapeXml(gz.id)}" x="${gz.x}" y="${gz.y}" width="${gz.width}" height="${gz.height}" rx="12" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="3" />`);
        if (showLabels) {
            parts.push(`  <text x="${gz.cx}" y="${gz.cy + 5}" text-anchor="middle" font-size="16" font-family="sans-serif" fill="#15803d">${escapeXml(gz.label[locale])}</text>`);
        }
        parts.push(`</g>`);
        // Slalom gates
        parts.push(`<g data-layer="gates">`);
        mat.gates.forEach((gate, idx) => {
            parts.push(`  <circle data-gate="${escapeXml(gate.id)}" cx="${gate.x}" cy="${gate.y}" r="${gate.radius}" fill="rgba(37,99,235,0.10)" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4" />`);
            if (showLabels) {
                parts.push(`  <text x="${gate.x}" y="${gate.y + 5}" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#1d4ed8">G${idx + 1}</text>`);
            }
        });
        parts.push(`</g>`);
    } else if (mat.id === 'mission-cargo') {
        const zoneStyles = {
            pickup: {fill: 'rgba(234,179,8,0.18)', stroke: '#ca8a04', text: '#854d0e'},
            delivery: {fill: 'rgba(37,99,235,0.15)', stroke: '#2563eb', text: '#1d4ed8'},
            parking: {fill: 'rgba(22,163,74,0.16)', stroke: '#16a34a', text: '#15803d'}
        };
        parts.push(`<g data-layer="zones">`);
        for (const zone of mat.zones) {
            const st = zoneStyles[zone.type] || zoneStyles.delivery;
            parts.push(`  <rect data-zone="${escapeXml(zone.id)}" x="${zone.x}" y="${zone.y}" width="${zone.width}" height="${zone.height}" rx="10" fill="${st.fill}" stroke="${st.stroke}" stroke-width="3" />`);
            if (showLabels) {
                parts.push(`  <text x="${zone.cx}" y="${zone.cy + 5}" text-anchor="middle" font-size="16" font-family="sans-serif" fill="${st.text}">${escapeXml(zone.label[locale])}</text>`);
            }
        }
        parts.push(`</g>`);
    }

    // Obstacles (for obstacle-slalom and mission-cargo)
    if (mat.obstacles.length > 0) {
        parts.push(`<g data-layer="obstacles">`);
        for (const obs of mat.obstacles) {
            if (obs.type === 'circle') {
                parts.push(`  <circle data-obstacle="${escapeXml(obs.id)}" cx="${obs.cx}" cy="${obs.cy}" r="${obs.r}" fill="#ef4444" fill-opacity="0.82" stroke="#991b1b" stroke-width="3" />`);
            } else if (obs.type === 'rect') {
                parts.push(`  <rect data-obstacle="${escapeXml(obs.id)}" x="${obs.x}" y="${obs.y}" width="${obs.width}" height="${obs.height}" rx="6" fill="#ef4444" fill-opacity="0.82" stroke="#991b1b" stroke-width="3" />`);
            }
        }
        parts.push(`</g>`);
    }

    // Start pose indicator
    parts.push(`<circle data-layer="start-pose" cx="${mat.startPose.x}" cy="${mat.startPose.y}" r="10" fill="#0f172a" stroke="#ffffff" stroke-width="2" />`);

    // Trajectory overlays (Run A / Run B)
    if (overlays.runA) {
        const svgA = renderTrajectoryOverlay(overlays.runA, 'A', '#0369a1');
        if (svgA) parts.push(svgA);
    }
    if (overlays.runB) {
        const svgB = renderTrajectoryOverlay(overlays.runB, 'B', '#d97706');
        if (svgB) parts.push(svgB);
    }

    parts.push(`</svg>`);
    return parts.join('\n');
};
