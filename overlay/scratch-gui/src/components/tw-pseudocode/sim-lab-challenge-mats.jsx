// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 Brickwright contributors
//
// Challenge Mat selector, safe SVG data-URI preview, live score HUD, and
// A/B multi-run Time Plot comparison controls for the Robot Lab.

import PropTypes from 'prop-types';
import React from 'react';
import SimLabMeasurementPlot from './sim-lab-measurement-plot.jsx';
import {
    MAT_PLOT_CHANNELS,
    createRobotMatsUiState,
    selectChallengeMat,
    saveRunA,
    clearRunA,
    toggleCompareWithRunA,
    setPlotChannel,
    buildRobotMatsViewModel
} from '../../lib/robot-mats-ui-state.js';
import {challengeMatFloor, challengeMatFloorLoaded} from '../../lib/robot-mat-telemetry.js';

const BADGE_STYLE = {
    completed: {background: '#dcfce7', color: '#166534', border: '1px solid #86efac'},
    running: {background: '#dbeafe', color: '#1e40af', border: '1px solid #93c5fd'},
    ready: {background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1'}
};

class SimLabChallengeMats extends React.Component {
    constructor (props) {
        super(props);
        this.state = {
            ui: createRobotMatsUiState(props.initialMatId)
        };
        this.lastOverlayKey = '';
    }

    componentDidMount () {
        this.syncComparisonCallback();
    }

    componentDidUpdate () {
        this.syncComparisonCallback();
    }

    componentWillUnmount () {
        if (this.lastOverlayKey && this.props.onComparisonChange) {
            this.lastOverlayKey = '';
            this.props.onComparisonChange(null);
        }
    }

    currentViewModel () {
        return buildRobotMatsViewModel(this.state.ui, {
            locale: this.props.locale,
            currentSamples: this.props.samples,
            progress: this.props.progress
        });
    }

    syncComparisonCallback () {
        if (!this.props.onComparisonChange) return;
        const vm = this.currentViewModel();
        const payload = vm.comparisonPayload;
        const key = payload
            ? `${payload.matId}:${payload.channel}:${payload.overlayPoints.length}:${payload.summary.deltaScore}:${payload.summary.deltaTimeMs}`
            : '';
        if (key !== this.lastOverlayKey) {
            this.lastOverlayKey = key;
            this.props.onComparisonChange(payload);
        }
    }

    handleSelectMat (matId) {
        this.setState(
            prev => ({ui: selectChallengeMat(prev.ui, matId)}),
            () => {
                if (this.props.onMatSelect) this.props.onMatSelect(matId);
            }
        );
    }

    handleSaveRunA () {
        const samples = Array.isArray(this.props.samples) ? this.props.samples : null;
        this.setState(prev => ({ui: saveRunA(prev.ui, samples)}));
    }

    handleClearRunA () {
        this.setState(prev => ({ui: clearRunA(prev.ui)}));
    }

    handleToggleCompare () {
        this.setState(prev => ({ui: toggleCompareWithRunA(prev.ui)}));
    }

    handleChannelChange (channel) {
        this.setState(prev => ({ui: setPlotChannel(prev.ui, channel)}));
    }

    /** Whether the 3D world is on this mat's floor, and the control that puts it there. */
    renderFloor (T, matId, buttonStyle) {
        const floor = challengeMatFloor(matId);
        const note = {margin: '0 0 6px', fontSize: 10, color: '#64748b'};
        if (floor === null) return <p data-testid="bw-sim-lab-mat-floor" data-floor="none" style={note}>{T.noFloor}</p>;
        if (challengeMatFloorLoaded(matId, this.props.worldMat)) {
            return <p data-testid="bw-sim-lab-mat-floor" data-floor="loaded" style={note}>{T.floorLoaded}</p>;
        }
        return (
            <button
                type="button"
                data-testid="bw-sim-lab-mat-floor"
                data-floor="available"
                disabled={!this.props.onLoadFloor}
                onClick={() => this.props.onLoadFloor && this.props.onLoadFloor(floor)}
                style={{...buttonStyle, display: 'block', marginBottom: 6}}
            >
                {T.loadFloor}
            </button>
        );
    }

    render () {
        const vm = this.currentViewModel();
        const {text: T, selectedMat, hud, comparisonPayload} = vm;
        const badgeStyle = BADGE_STYLE[hud.status] || BADGE_STYLE.ready;
        const badgeLabel = hud.status === 'completed'
            ? T.statusCompleted
            : (hud.status === 'running' ? T.statusRunning : T.statusReady);

        const btnBase = {
            padding: '3px 8px',
            borderRadius: 6,
            border: '1px solid #2563eb',
            background: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
            font: 'inherit',
            fontSize: 11
        };
        const btnSecondary = {
            ...btnBase,
            background: '#fff',
            color: '#2563eb'
        };
        const btnDisabled = {
            opacity: 0.5,
            cursor: 'not-allowed'
        };

        return (
            <div
                data-testid="bw-sim-lab-challenge-mats"
                style={{marginTop: 10, paddingTop: 8, borderTop: '1px solid #cbd5e1'}}
            >
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6}}>
                    <strong>{T.title}</strong>
                    <span
                        data-testid="bw-sim-lab-mat-badge"
                        data-status={hud.status}
                        style={{...badgeStyle, borderRadius: 999, padding: '1px 7px', fontSize: 10, fontWeight: 600}}
                    >
                        {badgeLabel}
                    </span>
                </div>

                <label style={{display: 'block', marginBottom: 4}}>
                    <span style={{display: 'block', fontSize: 11, color: '#475569', marginBottom: 2}}>
                        {T.matSelector}
                    </span>
                    <select
                        data-testid="bw-sim-lab-mat-selector"
                        aria-label={T.matSelector}
                        value={selectedMat.id}
                        onChange={e => this.handleSelectMat(e.target.value)}
                        style={{
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '3px 6px',
                            borderRadius: 5,
                            border: '1px solid #cbd5e1',
                            font: 'inherit'
                        }}
                    >
                        {vm.mats.map(mat => (
                            <option key={mat.id} value={mat.id}>{mat.title}</option>
                        ))}
                    </select>
                </label>

                <p
                    data-testid="bw-sim-lab-mat-description"
                    style={{margin: '4px 0 6px', fontSize: 11, color: '#475569', lineHeight: 1.35}}
                >
                    {selectedMat.description}
                </p>

                {this.renderFloor(T, selectedMat.id, btnSecondary)}

                <img
                    data-testid="bw-sim-lab-mat-preview"
                    src={vm.svgDataUri}
                    alt={selectedMat.title}
                    style={{
                        display: 'block',
                        width: '100%',
                        height: 'auto',
                        borderRadius: 6,
                        border: '1px solid #cbd5e1',
                        background: '#f8fafc',
                        marginBottom: 6
                    }}
                />

                <div
                    data-testid="bw-sim-lab-mat-hud"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: 4,
                        padding: '5px 6px',
                        borderRadius: 6,
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        marginBottom: 6,
                        fontVariantNumeric: 'tabular-nums'
                    }}
                >
                    <div data-testid="bw-sim-lab-mat-score">
                        <span style={{display: 'block', fontSize: 10, color: '#64748b'}}>{T.score}</span>
                        <strong>{hud.score} / {hud.maxScore}</strong>
                    </div>
                    <div data-testid="bw-sim-lab-mat-checkpoints">
                        <span style={{display: 'block', fontSize: 10, color: '#64748b'}}>{T.checkpoints}</span>
                        <strong>{hud.checkpointsReached} / {hud.totalCheckpoints}</strong>
                    </div>
                    <div data-testid="bw-sim-lab-mat-penalties">
                        <span style={{display: 'block', fontSize: 10, color: '#64748b'}}>{T.penalties}</span>
                        <strong>{hud.penalties}</strong>
                    </div>
                </div>

                <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 6}}>
                    <button
                        type="button"
                        data-testid="bw-sim-lab-mat-save-run-a"
                        disabled={!vm.canSaveRunA}
                        onClick={() => this.handleSaveRunA()}
                        style={{...btnBase, ...(!vm.canSaveRunA ? btnDisabled : null)}}
                    >
                        {T.saveRunA}
                    </button>
                    <button
                        type="button"
                        data-testid="bw-sim-lab-mat-compare-run-a"
                        aria-pressed={vm.compareActive}
                        disabled={!vm.hasRunA}
                        onClick={() => this.handleToggleCompare()}
                        style={{
                            ...(vm.compareActive ? btnBase : btnSecondary),
                            ...(!vm.hasRunA ? btnDisabled : null)
                        }}
                    >
                        {vm.compareActive ? T.comparingRunA : T.compareWithRunA}
                    </button>
                    {vm.hasRunA && (
                        <button
                            type="button"
                            data-testid="bw-sim-lab-mat-clear-run-a"
                            onClick={() => this.handleClearRunA()}
                            style={{...btnSecondary, borderColor: '#94a3b8', color: '#475569'}}
                        >
                            {T.clearRunA}
                        </button>
                    )}
                </div>

                {!vm.hasRunA && !vm.canSaveRunA && (
                    <p style={{margin: '2px 0 0', fontSize: 10, color: '#64748b'}}>{T.noRunA}</p>
                )}

                {vm.compareActive && comparisonPayload && (
                    <div
                        data-testid="bw-sim-lab-mat-comparison"
                        style={{
                            marginTop: 6,
                            padding: 6,
                            borderRadius: 6,
                            background: '#fffbeb',
                            border: '1px solid #fcd34d'
                        }}
                    >
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4}}>
                            <span style={{fontSize: 11, fontWeight: 600, color: '#92400e'}}>{T.channelLabel}</span>
                            <select
                                data-testid="bw-sim-lab-mat-channel"
                                aria-label={T.channelLabel}
                                value={vm.plotChannel}
                                onChange={e => this.handleChannelChange(e.target.value)}
                                style={{fontSize: 11, padding: '1px 4px', borderRadius: 4, border: '1px solid #d97706'}}
                            >
                                {MAT_PLOT_CHANNELS.map(ch => (
                                    <option key={ch} value={ch}>{T.channels[ch] || ch}</option>
                                ))}
                            </select>
                        </div>

                        <div
                            data-testid="bw-sim-lab-mat-delta-summary"
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, 1fr)',
                                gap: 4,
                                fontSize: 11,
                                marginBottom: 4,
                                fontVariantNumeric: 'tabular-nums'
                            }}
                        >
                            <div>
                                <span style={{display: 'block', fontSize: 10, color: '#78350f'}}>{T.deltaScore}</span>
                                <strong>{comparisonPayload.formatted.deltaScore}</strong>
                            </div>
                            <div>
                                <span style={{display: 'block', fontSize: 10, color: '#78350f'}}>{T.deltaTime}</span>
                                <strong>{comparisonPayload.formatted.deltaTime}</strong>
                            </div>
                            <div>
                                <span style={{display: 'block', fontSize: 10, color: '#78350f'}}>{T.rmsVs}</span>
                                <strong>{comparisonPayload.formatted.rmsComparison}</strong>
                            </div>
                        </div>

                        <SimLabMeasurementPlot
                            points={comparisonPayload.points}
                            overlayPoints={comparisonPayload.overlayPoints}
                            overlayLabel={comparisonPayload.overlayLabel}
                            name={comparisonPayload.name}
                            unit={comparisonPayload.unit}
                            locale={vm.locale}
                        />
                    </div>
                )}
            </div>
        );
    }
}

SimLabChallengeMats.propTypes = {
    locale: PropTypes.string,
    initialMatId: PropTypes.string,
    samples: PropTypes.arrayOf(PropTypes.object),
    progress: PropTypes.object,
    worldMat: PropTypes.string,
    onLoadFloor: PropTypes.func,
    onMatSelect: PropTypes.func,
    onComparisonChange: PropTypes.func
};

SimLabChallengeMats.defaultProps = {
    locale: 'en',
    initialMatId: undefined,
    samples: [],
    progress: null,
    worldMat: null,
    onLoadFloor: null,
    onMatSelect: null,
    onComparisonChange: null
};

export default SimLabChallengeMats;
