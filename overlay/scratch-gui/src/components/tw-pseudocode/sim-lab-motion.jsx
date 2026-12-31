// SPDX-License-Identifier: BSD-3-Clause
import React from 'react';
import GearBench from './sim-lab-gear-bench.jsx';
import PropTypes from 'prop-types';
import {previewPose,reviewTravel,reviewRobotTravel} from '../../lib/bw-sim/measurements/travel.js';

const words = {
    en: {
        title:'Motion review', body:'Moving body', mass:'Mass', inertia:'Inertia', order:'Collider → solver',
        repaired:'Small inertia repaired', changed:'Solver adjustment', plot:'Joint travel', compare:'Check against',
        line:'Free line', stop:'Hoist stop', reached:'Limit reached', sample:'Recorded sample',
        scan:'Check whole robot', cancel:'Cancel check', pairs:'Body pairs', skipped:'Excluded', finding:'Review finding',
        limit:'Check incomplete', pending:'Pairs with uncertain intervals', fast:'At least half a turn between samples', contacts:'Possible overlaps',
        check:'Check replay', working:'Checking…', excluded:'Connection excluded', clear:'No overlap detected',
        uncertain:'Unresolved checks', hit:'Possible overlap', jump:'Show parts', replay:'Pause after a run to inspect motion.',
        onset:'First overlap in replay',
        note:'Collider shapes between recorded poses, allowing 0.2 mm overlap. Round parts can give conservative results.',
        transfer:'Tensor error', norm:'tensor norm', invalid:'Review unavailable', seek:'Replay time'
    },
    de: {
        title:'Bewegung prüfen', body:'Beweglicher Körper', mass:'Masse', inertia:'Trägheit', order:'Kollisionskörper → Solver',
        repaired:'Kleine Trägheit korrigiert', changed:'Solver-Anpassung', plot:'Gelenkbewegung', compare:'Prüfen gegen',
        line:'Freies Seil', stop:'Hubgrenze', reached:'Grenze erreicht', sample:'Messpunkt',
        scan:'Ganzen Roboter prüfen', cancel:'Prüfung abbrechen', pairs:'Körperpaare', skipped:'Ausgenommen', finding:'Befund prüfen',
        limit:'Prüfung unvollständig', pending:'Paare mit unsicheren Intervallen', fast:'Mindestens eine halbe Drehung zwischen Messpunkten', contacts:'Mögliche Überlappungen',
        check:'Wiedergabe prüfen', working:'Prüfe…', excluded:'Verbindung ausgenommen', clear:'Keine Überlappung erkannt',
        uncertain:'Ungeklärte Prüfungen', hit:'Mögliche Überlappung', jump:'Teile zeigen', replay:'Nach einem Lauf pausieren, um die Bewegung zu prüfen.',
        onset:'Erste Überlappung in der Wiedergabe',
        note:'Kollisionskörper zwischen aufgezeichneten Posen, mit 0,2 mm Überlappung. Runde Teile können zu vorsichtigen Ergebnissen führen.',
        transfer:'Tensorfehler', norm:'Tensornorm', invalid:'Prüfung nicht verfügbar', seek:'Wiedergabezeit'
    }
};
const control = {width:'100%',minHeight:44,fontSize:13,margin:'4px 0',border:'1px solid #94a3b8',borderRadius:6,background:'#fff',color:'#173047'};
const label = b => b.id + (b.parts?.length ? ' · ' + b.parts.slice(0,2).join(', ') : '');
const norm = t => Math.hypot(...t.flat());
const Plot = ({frames,joint,at,seek,T,previewTime}) => {
    const turn = joint.type === 'hinge', scale = turn ? 180/Math.PI : 1000;
    const values = frames.map(f => f.joints?.[2*joint.index]*scale);
    if (!values.every(Number.isFinite)) return null;
    const low = Math.min(...values), high = Math.max(...values);
    const start = frames[0].t, span = frames[frames.length-1].t - start;
    const time = previewTime ?? frames[at].t;
    const next = frames[at+1];
    const fraction = next ? (time-frames[at].t)/(next.t-frames[at].t) : 0;
    const value = next ? values[at] + fraction*(values[at+1]-values[at]) : values[at];
    const axis = t => 4 + 232*(t-start)/(span || 1);
    const x = i => axis(frames[i].t);
    const y = v => high === low ? 34 : 62 - 56*(v-low)/(high-low);
    return (
        <div>
            <strong>{value.toFixed(4)} {turn ? '°' : 'mm'}</strong> · {(time/1000).toFixed(3)} s
            <svg viewBox="0 0 240 68" width="100%" role="img" aria-label={T.plot} style={{display:'block',background:'#eef6fc'}}>
                <polyline stroke="#006a88" strokeWidth="2" fill="none" points={values.map((v,i) => x(i)+','+y(v)).join(' ')} />
                <line x1={axis(time)} x2={axis(time)} y1="0" y2="68" stroke="#ad4815" />
                <circle cx={axis(time)} cy={y(value)} r="4" fill="#ad4815" />
            </svg>
            <input aria-label={T.seek} type="range" min={0} max={frames.length-1} value={at} style={{width:'100%',height:44}}
                onChange={event => seek(Number(event.target.value))} />
        </div>
    );
};
Plot.propTypes = {frames:PropTypes.array,joint:PropTypes.object,at:PropTypes.number,previewTime:PropTypes.number,seek:PropTypes.func,T:PropTypes.object};

class SimLabMotion extends React.Component {
    state = {first:null,second:null,joint:null,result:null};
    outcome = React.createRef();
    componentDidUpdate (previous, previousState) {
        if (previous.session !== this.props.session) this.choose({first:null,second:null,joint:null});
        else if (previousState.result?.working && this.state.result && !this.state.result.working) {
            // The result and jump button are appended below the tapped control.
            this.outcome.current?.scrollIntoView?.({block:'nearest'});
        }
    }
    componentWillUnmount () { this.cancel(); }
    cancel () {
        if (this.timer !== undefined) clearTimeout(this.timer);
        this.timer = undefined;
    }
    choose (update) {
        this.cancel();
        this.setState({...update,result:null});
    }
    review (first,second) {
        const {session,frames} = this.props;
        this.cancel();
        const it = first === undefined ? reviewRobotTravel(session.mechanism,frames) :
            reviewTravel(session.mechanism,frames,first,second);
        let lastUpdate = performance.now();
        const batch = () => {
            try {
                const end = performance.now() + 6;
                do {
                    const step = it.next();
                    if (step.done) {
                        this.timer = undefined;
                        this.setState({result:step.value,finding:0});
                        return;
                    }
                    if (step.value && performance.now()-lastUpdate > 100) {
                        lastUpdate = performance.now();
                        this.setState({result:{working:true,...step.value}});
                    }
                } while (performance.now() < end);
                this.timer = setTimeout(batch,0);
            } catch (_) { this.setState({result:{invalid:true}}); }
        };
        this.setState({result:{working:true}});
        this.timer = setTimeout(batch,0);
    }
    render () {
        const {locale,session,frames,at,seek} = this.props;
        const T = words[locale] || words.en;
        const {bodies,joints} = session.mechanism;
        const moving = bodies.filter(b => b.motion === 'dynamic');
        if (!moving.length) return null;
        const first = moving.find(b => b.id === this.state.first) || moving[0];
        const others = bodies.filter(b => b !== first);
        const second = others.find(b => b.id === this.state.second) || others.find(b => b.id !== 'ground') || others[0];
        const d = session.core.bodyDynamics?.(first.id);
        const axes = joints.map((j,index) => ({...j,index})).filter(j => ['hinge','slider'].includes(j.type));
        const joint = axes.find(j => j.id === this.state.joint) || axes.find(j => [j.body1,j.body2].includes(first.id)) || axes[0];
        const {result,finding} = this.state;
        const selected = result?.findings?.[finding] || result;
        const hit = selected?.hit;
        const excluded = result?.excluded === true || (result?.total > 0 && result.excluded === result.total);
        const contacts = result?.findings?.filter(item => item.hit).length;
        const uncertain = result?.findings?.filter(item => item.unresolved).length;
        const pairName = item => item.first+' / '+item.second;
        const describe = item => pairName(item)+' · '+(item.hit ?
            (item.hit.time/1000).toFixed(4)+' s · '+item.hit.parts.join(' / ') : T.uncertain);
        const number = v => v.toLocaleString(locale,{maximumSignificantDigits:4});
        // Round outwards so the displayed interval still contains the onset.
        const ms = v => v.toLocaleString(locale,{maximumFractionDigits:2});
        const lines = (session.mechanism.couplings || []).filter(c => c.kind === 'rope');
        const readings = frames[at] ? frames[at].ropes : lines.length && session.core.ropeState?.();
        const option = b => <option key={b.id} value={b.id}>{label(b)}</option>;
        return (
            <details data-testid="bw-sim-motion">
                <summary style={{lineHeight:'44px',fontWeight:600,cursor:'pointer'}}>{T.title}</summary>
                {lines.map((c,i) => {
                    const state = readings?.[i];
                    if (!state || c.minFreeM === undefined) return null;
                    return <div key={c.id} data-testid="bw-sim-hoist-reading" style={{marginBottom:8, overflowWrap:'anywhere'}}>
                        <b>{c.parts?.[0] || c.id} · {T.stop} {number(c.minFreeM*1000)} mm</b>
                        <div>{T.line} · {number(state.free*1000)} mm</div>
                        {state.free <= c.minFreeM && <strong style={{color:'#91460d'}}>{T.reached}</strong>}
                        {this.props.previewTime != null && frames[at] && <div>{T.sample} · {number(frames[at].t/1000)} s</div>}
                    </div>;
                })}
                <label>{T.body}<select style={control} value={first.id}
                    onChange={e => this.choose({first:e.target.value,joint:null})}>{moving.map(option)}</select></label>
                {d?.colliderInertiaKgM2 && <div>
                    <b>{T.order}</b>
                    <div>{T.mass} · {number(d.configuredMassKg*1000)} → {number(d.solverMassKg*1000)} g</div>
                    <div>{T.inertia} ({T.norm}) · {number(norm(d.colliderInertiaKgM2)*1e6)} → {number(norm(d.inertiaKgM2)*1e6)} kg·mm²</div>
                    <div>{T.transfer} · {number(d.transferError*1e6)} ppm</div>
                    {d.smallInertiaRepaired && <div style={{color:'#006c59'}}>{T.repaired}</div>}
                    {(d.inertiaAdjusted || d.massAdjusted) && <div style={{color:'#91460d'}}>{T.changed}</div>}
                </div>}
                {frames.length < 2 ? <p>{T.replay}</p> : <React.Fragment>
                    {joint && <label>{T.plot}<select style={control} value={joint.id}
                        onChange={e => this.setState({joint:e.target.value})}>{axes.map(j =>
                            <option key={j.id} value={j.id}>{j.id} · {j.body1} / {j.body2}</option>)}</select></label>}
                    {joint && <Plot joint={joint} frames={frames} at={at} previewTime={this.props.previewTime} seek={seek} T={T} />}
                    {second && <React.Fragment>
                        <label>{T.compare}<select style={control} value={second.id}
                            onChange={e => this.choose({second:e.target.value})}>{others.map(option)}</select></label>
                        <div>{T.note}</div>
                        {result?.working ?
                            <button style={control} type="button" onClick={() => this.choose({})}>{T.cancel}</button> :
                            <React.Fragment>
                                <button style={control} type="button" onClick={() => this.review(first.id,second.id)}>{T.check}</button>
                                <button style={control} type="button" onClick={() => this.review()}>{T.scan}</button>
                            </React.Fragment>}
                        <div ref={this.outcome} style={{overflowWrap:'anywhere',scrollMarginBottom:6}}>
                            <div role="status">
                                {result?.working && T.working}
                                {result?.total !== undefined && <div>{T.pairs} · {result.checked}/{result.total}
                                    {result.excluded > 0 && ' · '+T.skipped+' · '+result.excluded}</div>}
                                {result && !result.working && (result.invalid ? T.invalid : excluded ? T.excluded :
                                    contacts ? T.contacts+' · '+contacts : hit ? T.hit+' · '+(hit.time/1000).toFixed(4)+' s' :
                                        !result.unresolved && T.clear)}
                                {result?.exhausted && <div>{T.limit}</div>}
                                {hit?.earliestPossibleTime !== undefined && hit.earliestPossibleTime < hit.time &&
                                    <div>{T.onset} · {ms(Math.floor(hit.earliestPossibleTime*100)/100)}–{ms(Math.ceil(hit.time*100)/100)} ms</div>}
                                {uncertain > 0 && <div>{T.pending} · {uncertain}</div>}
                                {selected?.unresolved > 0 && !selected.findings &&
                                    <div>{T.uncertain} ≥ {selected.unresolved}</div>}
                            </div>
                            {result?.findings?.length > 0 && <label>{T.finding}
                                <select style={control} value={finding} onChange={event => this.setState({finding:Number(event.target.value)})}>
                                    {result.findings.map((item,i) => <option key={i} value={i}>{describe(item)}</option>)}
                                </select>
                            </label>}
                            {selected?.ambiguous > 0 && <div>{T.fast} · {selected.ambiguous}</div>}
                            {hit && <button type="button" style={control} onClick={() => {
                                const a = frames[hit.index], b = frames[hit.index+1] || a;
                                const parts = hit.parts.length ? hit.parts : bodies
                                    .filter(body => [selected.first || first.id,selected.second || second.id].includes(body.id))
                                    .flatMap(body => body.parts || []);
                                seek(hit.index,previewPose(a.snapshot,b.snapshot,hit.fraction),parts,hit.time);
                            }}>{T.jump} · {hit.parts.join(' / ') || pairName(selected.first ? selected : {first:first.id,second:second.id})}</button>}
                        </div>
                    </React.Fragment>}
                </React.Fragment>}
                {this.props.bench && <GearBench bench={this.props.bench} session={session} locale={locale} />}
            </details>
        );
    }
}
SimLabMotion.propTypes = {bench:PropTypes.object,locale:PropTypes.string,session:PropTypes.object,frames:PropTypes.array,at:PropTypes.number,previewTime:PropTypes.number,seek:PropTypes.func};
export default SimLabMotion;
