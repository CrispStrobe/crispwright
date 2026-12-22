// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 Brickwright contributors
//
// Pure, DOM-free UI state and view-model helpers for the Robot Lab Challenge Mats
// selector, live score HUD, SVG data-URI preview, and A/B Time Plot comparison overlay.

import {
    CHALLENGE_MATS,
    CHALLENGE_MAT_IDS,
    getChallengeMat,
    evaluateMatFrame,
    scoreRecordedRun,
    buildTelemetryComparison,
    renderMatSvg
} from './robot-challenge-mats.js';

export const DEFAULT_CHALLENGE_MAT_ID = CHALLENGE_MAT_IDS[0];
export const MAT_PLOT_CHANNELS = Object.freeze(['error', 'speed']);

export const normalizeLocale = locale => (locale === 'de' ? 'de' : 'en');

const UI_TEXT = Object.freeze({
    en: Object.freeze({
        title: 'Challenge Mats',
        matSelector: 'Challenge Mat',
        score: 'Score',
        checkpoints: 'Checkpoints',
        penalties: 'Penalties',
        collisions: 'Collisions',
        rmsError: 'RMS Error',
        statusReady: 'Ready',
        statusRunning: 'In progress',
        statusCompleted: 'Completed',
        saveRunA: 'Save Run A',
        runASaved: 'Run A saved',
        clearRunA: 'Clear Run A',
        compareWithRunA: 'Compare with Run A',
        comparingRunA: 'Comparing with Run A',
        channelLabel: 'Plot channel',
        channels: Object.freeze({
            error: 'Off-track error',
            speed: 'Speed'
        }),
        deltaScore: 'ΔScore',
        deltaTime: 'ΔTime',
        rmsVs: 'RMS A vs B',
        overlayLabel: 'Run B (Current)',
        noRunA: 'Record or run once, then click Save Run A.',
        loadFloor: 'Put the robot on this mat',
        floorLoaded: 'The robot is on this mat: Run scores it live.',
        noFloor: 'This mat has no 3D floor yet: preview only, no live score.'
    }),
    de: Object.freeze({
        title: 'Aufgabenmatten',
        matSelector: 'Aufgabenmatte',
        score: 'Punkte',
        checkpoints: 'Kontrollpunkte',
        penalties: 'Strafpunkte',
        collisions: 'Kollisionen',
        rmsError: 'RMS-Fehler',
        statusReady: 'Bereit',
        statusRunning: 'Läuft',
        statusCompleted: 'Abgeschlossen',
        saveRunA: 'Lauf A speichern',
        runASaved: 'Lauf A gespeichert',
        clearRunA: 'Lauf A löschen',
        compareWithRunA: 'Mit Lauf A vergleichen',
        comparingRunA: 'Vergleich mit Lauf A',
        channelLabel: 'Diagrammkanal',
        channels: Object.freeze({
            error: 'Spurabweichung',
            speed: 'Geschwindigkeit'
        }),
        deltaScore: 'ΔPunkte',
        deltaTime: 'ΔZeit',
        rmsVs: 'RMS A vs. B',
        overlayLabel: 'Lauf B (Aktuell)',
        noRunA: 'Erst fahren, dann „Lauf A speichern“ wählen.',
        loadFloor: 'Roboter auf diese Matte setzen',
        floorLoaded: 'Der Roboter steht auf dieser Matte: Start wertet live.',
        noFloor: 'Diese Matte hat noch keinen 3D-Boden: nur Vorschau, keine Live-Wertung.'
    })
});

export const robotMatsUiText = locale => UI_TEXT[normalizeLocale(locale)];

/** Return localized metadata for all built-in challenge mats. */
export const listChallengeMats = (locale = 'en') => {
    const lang = normalizeLocale(locale);
    return CHALLENGE_MATS.map(mat => ({
        id: mat.id,
        kind: mat.kind,
        title: mat.title[lang] || mat.title.en,
        description: mat.description[lang] || mat.description.en,
        checkpointCount: Array.isArray(mat.checkpoints) ? mat.checkpoints.length : 0,
        dimensions: mat.dimensions
    }));
};

/**
 * Render a challenge mat SVG and encode it as a safe data URI for `<img src={...}>`
 * (never uses dangerouslySetInnerHTML).
 */
export const renderMatSvgDataUri = (matId, overlays = {}) => {
    const svg = renderMatSvg(matId, overlays);
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

/** Sanitize and shallow-clone telemetry samples so UI state stays pure and immutable. */
const normalizeSamples = samples => {
    if (!Array.isArray(samples)) return [];
    const out = [];
    for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        if (!s || !Number.isFinite(s.x) || !Number.isFinite(s.y)) continue;
        const copy = {
            t: Number.isFinite(s.t) ? s.t : i * 100,
            x: s.x,
            y: s.y
        };
        if (Number.isFinite(s.headingDeg)) copy.headingDeg = s.headingDeg;
        if (Number.isFinite(s.speed)) copy.speed = s.speed;
        if (Number.isFinite(s.error)) copy.error = s.error;
        if (s.carrying !== undefined) copy.carrying = s.carrying;
        if (s.sensors && typeof s.sensors === 'object') copy.sensors = {...s.sensors};
        out.push(copy);
    }
    return out;
};

/** Create initial pure UI state for the Challenge Mats panel. */
export const createRobotMatsUiState = (initialMatId = DEFAULT_CHALLENGE_MAT_ID) => {
    const validMat = getChallengeMat(initialMatId) ? initialMatId : DEFAULT_CHALLENGE_MAT_ID;
    return {
        selectedMatId: validMat,
        runASamples: null,
        runAMatId: null,
        runBSamples: [],
        compareWithRunA: false,
        plotChannel: 'error'
    };
};

export const hasSavedRunA = state => Boolean(
    state &&
    Array.isArray(state.runASamples) &&
    state.runASamples.length > 0 &&
    state.runAMatId === state.selectedMatId
);

/** Switch the active challenge mat; disables comparison if Run A belonged to a different mat. */
export const selectChallengeMat = (state, matId) => {
    if (!getChallengeMat(matId)) return state;
    if (state.selectedMatId === matId) return state;
    return {
        ...state,
        selectedMatId: matId,
        compareWithRunA: state.runAMatId === matId ? state.compareWithRunA : false
    };
};

/** Replace the current live/recorded telemetry samples (Run B). */
export const setCurrentRunSamples = (state, samples) => ({
    ...state,
    runBSamples: normalizeSamples(samples)
});

/** Snapshot the current (or provided) samples as Run A for the active mat. */
export const saveRunA = (state, samples = null) => {
    const source = samples !== null ? normalizeSamples(samples) : state.runBSamples;
    if (!source.length) return state;
    return {
        ...state,
        runASamples: source.map(s => ({...s, ...(s.sensors ? {sensors: {...s.sensors}} : {})})),
        runAMatId: state.selectedMatId
    };
};

/** Clear the saved Run A snapshot and disable comparison mode. */
export const clearRunA = state => ({
    ...state,
    runASamples: null,
    runAMatId: null,
    compareWithRunA: false
});

/** Toggle or explicitly set "Compare with Run A" when a matching Run A exists. */
export const toggleCompareWithRunA = (state, forceValue) => {
    if (!hasSavedRunA(state)) {
        return state.compareWithRunA ? {...state, compareWithRunA: false} : state;
    }
    const next = typeof forceValue === 'boolean' ? forceValue : !state.compareWithRunA;
    return {...state, compareWithRunA: next};
};

/** Switch the comparison Time Plot channel ('error' or 'speed'). */
export const setPlotChannel = (state, channel) => {
    if (!MAT_PLOT_CHANNELS.includes(channel) || state.plotChannel === channel) return state;
    return {...state, plotChannel: channel};
};

/** Re-export pure per-frame mat scoring for live HUD consumers. */
export const evaluateLiveMatProgress = (matId, frame, prevProgress = null) => (
    evaluateMatFrame(matId, frame, prevProgress)
);

const formatSignedNumber = value => {
    const n = Number.isFinite(value) ? value : 0;
    if (n > 0) return `+${n}`;
    return String(n);
};

const formatSignedSeconds = ms => {
    const sec = Number.isFinite(ms) ? ms / 1000 : 0;
    const fixed = sec.toFixed(2);
    return sec > 0 ? `+${fixed} s` : `${fixed} s`;
};

/**
 * Build the Time Plot overlay payload and compact delta summary from Run A and Run B.
 * Directly supplies `{points, overlayPoints, overlayLabel, summary}` for `SimLabMeasurementPlot`.
 */
export const buildComparisonOverlayPayload = (runASamples, runBSamples, {matId, locale = 'en', channel = 'error'} = {}) => {
    const lang = normalizeLocale(locale);
    const text = robotMatsUiText(lang);
    const effectiveChannel = MAT_PLOT_CHANNELS.includes(channel) ? channel : 'error';
    const comparison = buildTelemetryComparison(
        {matId, samples: normalizeSamples(runASamples)},
        {matId, samples: normalizeSamples(runBSamples)},
        {matId, channels: [effectiveChannel]}
    );
    const series = comparison.timePlotSeries[effectiveChannel] || {runA: [], runB: [], delta: []};
    const channelTitle = text.channels[effectiveChannel] || effectiveChannel;
    return {
        matId: comparison.matId,
        channel: effectiveChannel,
        points: series.runA,
        overlayPoints: series.runB,
        overlayLabel: text.overlayLabel,
        name: `${channelTitle} (A vs B)`,
        unit: effectiveChannel === 'speed' ? 'mm/s' : 'mm',
        summary: comparison.summary,
        formatted: {
            deltaScore: formatSignedNumber(comparison.summary.deltaScore),
            deltaTime: formatSignedSeconds(comparison.summary.deltaTimeMs),
            rmsComparison: `${comparison.summary.rmsErrorA} vs ${comparison.summary.rmsErrorB} mm`
        },
        comparison
    };
};

/**
 * Derive the complete, deterministic view model for `<SimLabChallengeMats />`:
 * localized mat metadata, safe SVG data URI, live score HUD, and A/B Time Plot overlay payload.
 */
export const buildRobotMatsViewModel = (state, options = {}) => {
    const lang = normalizeLocale(options.locale);
    const text = robotMatsUiText(lang);
    const mat = getChallengeMat(state?.selectedMatId) || CHALLENGE_MATS[0];
    const mats = listChallengeMats(lang);
    const selectedMat = mats.find(m => m.id === mat.id) || mats[0];

    const activeSamples = Array.isArray(options.currentSamples)
        ? normalizeSamples(options.currentSamples)
        : normalizeSamples(state?.runBSamples);

    const liveProgress = options.progress && options.progress.matId === mat.id ? options.progress : null;
    const scoreResult = liveProgress ? null : scoreRecordedRun(mat.id, activeSamples);

    const checkpointsReachedList = liveProgress ? liveProgress.checkpointsReached : scoreResult.checkpointsReached;
    const completed = liveProgress ? Boolean(liveProgress.completed) : Boolean(scoreResult.completed);
    const frameCount = liveProgress ? liveProgress.frameCount : activeSamples.length;

    const hud = {
        matId: mat.id,
        score: liveProgress ? liveProgress.score : scoreResult.totalScore,
        maxScore: 1000,
        checkpointsReached: checkpointsReachedList.length,
        totalCheckpoints: mat.checkpoints.length,
        checkpointIds: checkpointsReachedList.slice(),
        penalties: liveProgress ? liveProgress.penalties : scoreResult.penalties,
        collisions: liveProgress ? liveProgress.collisions : scoreResult.collisions,
        rmsError: liveProgress ? liveProgress.rmsError : scoreResult.rmsError,
        elapsedMs: liveProgress ? liveProgress.elapsedMs : scoreResult.elapsedMs,
        lapTimeMs: liveProgress ? liveProgress.lapTimeMs : scoreResult.lapTimeMs,
        completed,
        status: completed ? 'completed' : (frameCount > 0 ? 'running' : 'ready')
    };

    const runAAvailable = hasSavedRunA(state);
    const compareActive = Boolean(state?.compareWithRunA && runAAvailable);
    const channel = MAT_PLOT_CHANNELS.includes(options.channel || state?.plotChannel)
        ? (options.channel || state.plotChannel)
        : 'error';

    const svgOverlays = {
        locale: lang,
        runA: compareActive
            ? state.runASamples
            : (activeSamples.length > 0 ? activeSamples : null),
        runB: compareActive && activeSamples.length > 0 ? activeSamples : null
    };
    const svgDataUri = renderMatSvgDataUri(mat.id, svgOverlays);

    const comparisonPayload = compareActive
        ? buildComparisonOverlayPayload(state.runASamples, activeSamples, {
            matId: mat.id,
            locale: lang,
            channel
        })
        : null;

    return {
        locale: lang,
        text,
        mats,
        selectedMat,
        hud,
        hasRunA: runAAvailable,
        canSaveRunA: activeSamples.length > 0,
        compareActive,
        plotChannel: channel,
        svgDataUri,
        comparisonPayload
    };
};
