// SPDX-License-Identifier: BSD-3-Clause
import React from 'react';
import PropTypes from 'prop-types';

const words = {
    en: {
        title:'Gear stop bench', note:'A separate 8-tooth gear drives a 24-tooth gear and arm into a stop. Your robot stays paused.',
        previous:'Use previous solver', current:'Current solver', control:'Previous solver',
        feedback:'Encoder speed', instant:'Speed at tick end', reading:'Speed reading', impact:'Largest speed change',
        speed:'Motor speed', offset:'Stop offset', run:'Compare solver rates', cancel:'Cancel test',
        failed:'Bench unavailable. Try again.', stopped:'Arm stopped in both runs', missed:'Stop check failed',
        pass:'Within limits', fail:'Outside limits', peak:'Peak difference', torque:'Mean motor torque',
        angle:'Motor angle', work:'Motor work', pair:'Solver rates', time:'Bench time', output:'Final arm angle',
        effortDirection:'Direction', effort:'Torque', anchor:'Pivot drift', phase:'Gear slip',
        detail:'The first pair exceeded a limit. Select a finer pair to compare.'
    },
    de: {
        title:'Getriebeprüfstand', note:'Ein separates Zahnrad mit 8 Zähnen treibt ein Rad mit 24 Zähnen und einen Arm bis zum Anschlag. Dein Roboter bleibt pausiert.',
        previous:'Vorherigen Solver verwenden', current:'Aktueller Solver', control:'Vorheriger Solver',
        feedback:'Drehzahl am Geber', instant:'Drehzahl am Taktende', reading:'Drehzahlwert', impact:'Größte Drehzahländerung',
        speed:'Motordrehzahl', offset:'Anschlagabstand', run:'Rechenfrequenzen vergleichen', cancel:'Test abbrechen',
        failed:'Prüfstand nicht verfügbar. Erneut versuchen.', stopped:'Arm in beiden Läufen gestoppt', missed:'Anschlagprüfung fehlgeschlagen',
        pass:'Innerhalb der Grenzen', fail:'Außerhalb der Grenzen', peak:'Größte Differenz', torque:'Mittleres Motordrehmoment',
        angle:'Motorwinkel', work:'Motorarbeit', pair:'Rechenfrequenzen', time:'Prüfzeit', output:'Endwinkel des Arms',
        effortDirection:'Richtung', effort:'Drehmoment', anchor:'Achsenversatz', phase:'Zahnradschlupf',
        detail:'Das erste Paar überschritt einen Grenzwert. Wähle zum Vergleich ein feineres Paar.'
    }
};
const control = {width:'100%',minHeight:44,fontSize:13,margin:'4px 0',border:'1px solid #94a3b8',borderRadius:6,background:'#fff',color:'#173047'};
const ink = ['#00637e','#a13f10'];
const peakIndex = ([a,b]) => {
    const gap = i => Math.abs(a[i].nm-b[i].nm);
    return a.reduce((best,_,i) => gap(i)>gap(best) ? i : best,0);
};
const rates = row => row.runs.map(r => r.stepHz).join(' / ')+' Hz';
const status = (row,T) => !row.motionPassed ? T.missed : row.converged ? T.pass : T.fail;

// A moving 200 ms window keeps the individual 5 ms samples distinguishable
// on a narrow tablet drawer. The slider still covers the full four seconds.
const Torque = ({row,at,onSeek,T,number}) => {
    const [a,b] = row.traces;
    const [reading,setReading] = React.useState('encoderDps');
    const impact = () => {
        const jump = i => Math.max(...row.traces.map(t => Math.abs(t[i].speedDps - (t[i-1]?.speedDps || 0))));
        onSeek(a.reduce((best,_,i) => jump(i) > jump(best) ? i : best,0));
    };
    const start = Math.max(0, Math.min(at-20,a.length-41));
    const series = row.traces.map(t => t.slice(start,start+41));
    const max = Math.max(1e-6,...series.flat().map(t => Math.abs(t.nm)));
    const x = i => 6+5.7*i;
    const y = t => 37-32*t.nm/max;
    return <div style={{fontVariantNumeric:'tabular-nums'}}>
        <div><b>{T.torque}</b> · {a[at].ms} ms</div>
        <svg viewBox="0 0 240 74" width="100%" role="img" aria-label={T.torque} style={{display:'block',background:'#eef6fc'}}>
            <path d="M6 37H234" stroke="#90a5b8" />
            <line x1={x(at-start)} x2={x(at-start)} y1="0" y2="74" stroke="#465b71" />
            {series.map((points,i) => <g key={i}>
                <polyline stroke={ink[i]} strokeWidth="2" strokeDasharray={i ? '4 3' : undefined}
                    fill="none" points={points.map((t,j) => x(j)+','+y(t)).join(' ')} />
                <circle cx={x(at-start)} cy={y(row.traces[i][at])} r={i ? 2 : 4} fill={ink[i]} />
            </g>)}
        </svg>
        <div style={{display:'flex',justifyContent:'space-between'}}>
            <span>{a[start].ms} ms</span><span>±{number(max*1000)} mN·m</span><span>{a[start+40].ms} ms</span>
        </div>
        <input aria-label={T.time} aria-valuetext={a[at].ms+' ms'} type="range" min={0} max={a.length-1}
            value={at} style={{width:'100%',height:44,margin:0}} onChange={event => onSeek(Number(event.target.value))} />
        <select style={control} value={reading} aria-label={T.reading} onChange={event => setReading(event.target.value)}>
            <option value="encoderDps">{T.feedback}</option>
            <option value="speedDps">{T.instant}</option>
        </select>
        {row.runs.map((r,i) => <div key={i} style={{color:ink[i]}}>
            <b>{i ? '┄' : '━'} {r.stepHz} Hz</b> · {number(row.traces[i][at].nm*1000)} mN·m · {number(row.traces[i][at][reading])} °/s
        </div>)}
        <div>Δ {number(Math.abs(a[at].nm-b[at].nm)*1000)} mN·m</div>
        <div style={{display:'grid',gridTemplateColumns:'56px 1fr 56px',gap:4}}>
            <button type="button" style={control} disabled={at===0} onClick={() => onSeek(at-1)}>−5 ms</button>
            <button type="button" style={control} onClick={() => onSeek(peakIndex(row.traces))}>{T.peak}</button>
            <button type="button" style={control} disabled={at===a.length-1} onClick={() => onSeek(at+1)}>+5 ms</button>
        </div>
        <button type="button" style={control} onClick={impact}>{T.impact}</button>
    </div>;
};
Torque.propTypes = {row:PropTypes.object,at:PropTypes.number,onSeek:PropTypes.func,T:PropTypes.object,number:PropTypes.func};

const initial = {open:false,previous:false,speed:300,offset:30,rows:null,busy:false,error:false};
class GearBench extends React.Component {
    state = initial;
    outcome = React.createRef();
    componentDidUpdate (previous,old) {
        if (previous.session !== this.props.session) this.reset(initial);
        else if (old.busy && !this.state.busy) this.outcome.current?.scrollIntoView?.({block:'nearest'});
    }
    componentWillUnmount () { this.cancel?.(); }
    reset (change) {
        this.cancel?.();
        this.setState({rows:null,busy:false,error:false,...change});
    }
    run () {
        const {speed,offset,previous} = this.state;
        this.setState({busy:true,rows:null,error:false});
        this.cancel = this.props.bench.start({speed,offset,previous}, rows => {
            this.setState({busy:false,error:!rows?.length,rows,pair:0,at:rows?.length ? peakIndex(rows[0].traces) : 0});
        });
    }
    render () {
        const {locale,bench} = this.props;
        const T = words[locale] || words.en;
        const {open,busy,error,rows,pair,at} = this.state;
        const row = rows?.[pair];
        const number = n => n.toLocaleString(locale,{maximumFractionDigits:3});
        const setting = (key,values,unit) => <label style={{flex:1,minWidth:0}}>{T[key]}
            <select style={control} value={this.state[key]} onChange={event => this.reset({[key]:Number(event.target.value)})}>
                {values.map(v => <option key={v} value={v}>{v} {unit}</option>)}
            </select>
        </label>;
        return <div data-testid="bw-sim-gear-bench" style={{marginTop:8,overflowWrap:'anywhere'}}>
            <button type="button" style={{...control,fontWeight:600}} aria-expanded={open}
                onClick={() => this.reset({open:!open})}>{T.title}</button>
            {open && <React.Fragment>
                {T.note}
                <div style={{display:'flex',gap:6,marginTop:6}}>
                    {setting('speed',bench.stopSpeeds,'°/s')}
                    {setting('offset',bench.stopOffsets,'LDU')}
                </div>
                <label style={{display:'flex',gap:6,alignItems:'center',minHeight:44}}>
                    <input type="checkbox" checked={this.state.previous}
                        onChange={event => this.reset({previous:event.target.checked})} />
                    {T.previous}
                </label>
                <button style={{...control,background:'#075c75',color:'white'}} type="button"
                    onClick={() => busy ? this.reset() : this.run()}>{busy ? T.cancel : T.run}</button>
                <div ref={this.outcome} style={{scrollMarginBottom:8}}>
                    {error && <div role="alert">{T.failed}</div>}
                    {rows?.length > 1 && <label>{T.detail}
                        <select style={control} aria-label={T.pair} value={pair} onChange={event => {
                            const index = Number(event.target.value);
                            this.setState({pair:index,at:peakIndex(rows[index].traces)});
                        }}>
                            {rows.map((r,i) => <option key={i} value={i}>{rates(r)} · {status(r,T)}</option>)}
                        </select>
                    </label>}
                    {row && <React.Fragment>
                        <div role="status" style={{fontWeight:600,color:row.motionPassed && row.converged ? '#006c59' : '#91460d'}}>
                            <div>{this.state.previous ? T.control : T.current}</div>
                            {rates(row)} · {status(row,T)}
                            {row.motionPassed && <div>{T.stopped}</div>}
                            {!row.converged && <div>{Object.keys(row.checks).filter(k => !row.checks[k]).map(k => T[k]).join(', ')}</div>}
                        </div>
                        <div>{T.output} · {row.runs.map(r => number(r.outputDeg)+'°').join(' / ')}</div>
                        <div>{T.work} · {row.runs.map(r => number(r.workJ*1000)).join(' / ')} mJ</div>
                        <div>{T.peak} · {number(row.comparison.peakDeltaDeg)}° / {number(row.comparison.peakDeltaNm*1000)} mN·m</div>
                        <Torque row={row} at={at} onSeek={index => this.setState({at:index})} T={T} number={number} />
                    </React.Fragment>}
                </div>
            </React.Fragment>}
        </div>;
    }
}
GearBench.propTypes = {locale:PropTypes.string,bench:PropTypes.object,session:PropTypes.object};
export default GearBench;
