// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';
import {startBench,stopOffsets,stopSpeeds} from '../overlay/scratch-gui/src/lib/bw-sim/benchmarks/gear-bench.js';
import * as travel from '../overlay/scratch-gui/src/lib/bw-sim/measurements/travel.js';
import {compareWindows,rateVerdict,study} from '../scripts/compare-robot-rates.mjs';

test('time alignment, a reversed torque and a missing sample cannot pass unnoticed', () => {
    const a = [{ms:5,deg:0,nm:0.01},{ms:10,deg:1,nm:0.00001}];
    const b = a.map(x => ({...x,nm:-x.nm}));
    assert.deepEqual(compareWindows(a,b),{compared:1,signDisagreements:1,peakDeltaDeg:0,peakDeltaNm:0.02});
    const hold = {driftMm:0,slipDeg:0,workJ:0};
    assert.ok(rateVerdict(hold,hold,compareWindows(a,a)).converged);
    assert.equal(rateVerdict(hold,hold,compareWindows(a,b)).checks.effortDirection,false);
    assert.equal(rateVerdict(hold,{...hold,workJ:0.1},compareWindows(a,a)).checks.work,false);
    assert.throws(() => compareWindows(a,b.slice(0,1)),/empty/);
    b[0].ms = 6;
    assert.throws(() => compareWindows(a,b),/unaligned/);
});

test('same 5 ms controller, loaded and free runs at 200 and 400 Hz', async () => {
    const rows = await study(['free','stop','gearbox','excavator','crane']);
    for (const {name,motionPassed,runs,comparison,converged,checks,deltaWorkJ} of rows) {
        assert.ok(motionPassed,JSON.stringify({name,runs}));
        assert.ok(converged,JSON.stringify({name,checks,comparison}));
        if (name === 'stop') {
            for (const r of runs) {
                assert.ok(r.peakSubsteps > 1 && r.peakSubsteps <= 32);
                assert.ok(r.solverSteps < r.stepHz * 8, 'less than twice the four-second free-running cost in steps');
                assert.ok(Math.abs(r.speedDps) < 0.01 && r.slipDeg < 0.01);
                assert.ok(Math.abs(r.outputDeg + 13.261) < 0.05);
            }
        }
        if (name === 'gearbox') {
            assert.ok(checks.work && Math.abs(deltaWorkJ) < 0.000005);
            // The original end-rate estimate is still available for diagnosis.
            assert.ok(runs.every(r => Number.isFinite(r.endStepWorkJ)));
        }
        assert.ok(comparison.compared > 10 && comparison.signDisagreements === 0,name);
        assert.ok(comparison.peakDeltaDeg < 1,name);
        for (const r of runs) {
            assert.ok(r.peakNm > 0 && r.driftMm < 0.1 && r.slipDeg < 0.5,name);
            if (name === 'crane') assert.ok(r.peakLiftMm > 10);
            if (name === 'free') assert.ok(Math.abs(r.speedDps - 300) < 1);
            if (name === 'excavator') assert.ok(r.excursionDeg > 250 && r.outputDeg < -20);
        }
    }
});

test('the statistics drawer renders motion, mass and separate adjustment flags in both languages', () => {
    const gui = createRequire(path.resolve(process.env.BW_INTEGRATED_ROOT || 'packages/scratch-gui','package.json'));
    const React = gui('react'), babel = gui('@babel/core');
    const {renderToStaticMarkup} = gui('react-dom/server');
    const load = id => {
        if (id.endsWith('travel.js')) return travel;
        if (!id.endsWith('.jsx')) return gui(id);
        const source = readFileSync('overlay/scratch-gui/src/components/tw-pseudocode/'+id,'utf8');
        const {code} = babel.transformSync(source,{filename:id,babelrc:false,configFile:false,
            presets:[gui.resolve('@babel/preset-react')],plugins:[gui.resolve('@babel/plugin-transform-modules-commonjs')]});
        const mod = {exports:{}};
        new Function('module','exports','require',code)(mod,mod.exports,load);
        return mod.exports;
    };
    const Motion = load('sim-lab-motion.jsx').default;
    const bench = {stopOffsets,stopSpeeds};
    const session = {mechanism:{bodies:[{id:'a',motion:'dynamic',parts:['arm']},{id:'b',parts:['post']}],
        joints:[{id:'motor',type:'hinge',body1:'a',body2:'b'}]},core:{bodyDynamics:() => ({
        configuredMassKg:0.001,solverMassKg:0.02,colliderInertiaKgM2:[[1e-6]],inertiaKgM2:[[3e-5]],
        transferError:1e-7,smallInertiaRepaired:true,inertiaAdjusted:true
    })}};
    for (const locale of ['en','de']) {
        const frames = [0,100].map(t => ({t,joints:[t*Math.PI/200,0]}));
        const markup = renderToStaticMarkup(React.createElement(Motion,{session,bench,locale,frames,at:1,seek:()=>{}}));
        assert.match(markup,/90.0000/);
        assert.match(markup,/polyline/);
        assert.match(markup,locale === 'en' ? /Gear stop bench/ : /Getriebeprüfstand/);
        assert.match(markup,locale === 'en' ? /Small inertia repaired/ : /Kleine Trägheit korrigiert/);
        assert.match(markup,locale === 'en' ? /Solver adjustment/ : /Solver-Anpassung/);
        const panel = new Motion({session,locale,frames,at:0,seek:()=>{}});
        const hit = {time:343.45886,earliestPossibleTime:343.44604,parts:['arm']};
        panel.state.result = {hit,unresolved:0};
        assert.match(renderToStaticMarkup(panel.render()),locale === 'en' ?
            /First overlap in replay · 343\.44–343\.46 ms/ : /Erste Überlappung in der Wiedergabe · 343,44–343,46 ms/);
        panel.state.result = {hit:{time:hit.time,parts:hit.parts},unresolved:1};
        assert.doesNotMatch(renderToStaticMarkup(panel.render()),/First overlap in replay|Erste Überlappung/);
    }
});

test('the uniform-step control still exposes creep under sustained torque', async () => {
    const [row] = await study(['stop'], [1], 200, {fixed:true,trace:true});
    assert.ok(row.motionPassed);
    for (const [i,trace] of row.traces.entries()) {
        assert.equal(trace.length, 800);
        assert.equal(trace.at(-1).workJ, row.runs[i].workJ);
        assert.ok(trace.every(t => Number.isFinite(t.speedDps)));
    }
    assert.ok(row.runs.every(r => r.solverSteps === 4*r.stepHz && r.peakSubsteps === 1));
    assert.equal(row.converged, false);
    assert.equal(row.checks.work, false);
});

test('the bench gives a disposable worker only the requested parts and settles exactly once', async () => {
    const parts = [{part:'a'},{part:'a'},{part:'b'}];
    const catalog = new Map([['a',1],['extra',99]]);
    const settings = {speed:120,offset:39};
    let sent, killed=0;
    const answers=[];
    const worker={postMessage: value => { sent=value; }, terminate: () => { killed++; }};
    const options={parts,catalog,makeWorker:() => worker,loadFullCatalog:async () => catalog.set('b',2)};
    const cancel=startBench(options,settings,result => answers.push(result));
    await Promise.resolve();
    assert.deepEqual(sent,{settings,catalog:new Map([['a',1],['b',2]])});
    worker.onmessage({data:['ok']});
    worker.onerror();
    cancel();
    assert.deepEqual(answers,[['ok']]);
    assert.equal(killed,1);
    const stop=startBench(options,settings,result => answers.push(result));
    stop();
    worker.onmessage({data:['stale']});
    assert.equal(answers.length,1);
    assert.equal(killed,2);
    startBench(options,settings,result => answers.push(result));
    worker.onmessageerror();
    assert.equal(killed,3);
    assert.equal(answers.at(-1),null);
});

test('cancellation while loading parts prevents worker launch, and worker setup errors are visible', async () => {
    const catalog = new Map();
    const parts = [{part:'a'}];
    let starts=0;
    const options={catalog,parts,loadFullCatalog:async () => catalog.set('a',1),
        makeWorker: () => { starts++; throw new Error('disabled'); }};
    const answers=[];
    const cancel=startBench(options,{},data => answers.push(data));
    cancel();
    await Promise.resolve();
    assert.equal(starts,0);
    assert.deepEqual(answers,[]);
    startBench(options,{},data => answers.push(data));
    assert.equal(starts,1);
    assert.deepEqual(answers,[null]);
});

test('both impacts at controller boundaries converge with whole-tick encoder readings, preserving the earlier failures', async () => {
    const {loadJolt} = await import('../overlay/scratch-gui/src/lib/bw-sim/physics/jolt-core.js');
    const {catalogFrom} = await import('../overlay/scratch-gui/src/lib/bw-sim/sim-session.js');
    const {armModel,compareRates} = await import('../overlay/scratch-gui/src/lib/bw-sim/benchmarks/robot-rates.js');
    const read = name => JSON.parse(readFileSync('overlay/scratch-gui/src/lib/bw-sim/'+name,'utf8'));
    const catalog = catalogFrom(read('part-meta/parts.json'));
    const J = await loadJolt();
    for (const settings of [{offset:36,speed:300},{offset:39,speed:120}]) {
        const model = armModel(read('benchmarks/8-24-stalled.json'),catalog,settings);
        const [prior] = compareRates(J,'stop',model,{previous:true,trace:true});
        assert.ok(prior.motionPassed && !prior.checks.effort);
        assert.ok(prior.traces.every(t => t.every(v => Math.abs(v.encoderDps-v.speedDps)<1e-8)));
        const [now] = compareRates(J,'stop',model,{trace:true});
        assert.ok(now.motionPassed && now.converged);
        assert.ok(now.comparison.peakDeltaNm < 0.003);
        for (const t of now.traces) {
            assert.ok(t.some(v => Math.abs(v.speedDps-v.encoderDps)>10));
            for (const [i,v] of t.entries()) {
                const expected = (v.deg - (t[i-1]?.deg || 0))*200;
                assert.ok(Math.abs(expected-v.encoderDps)<1e-8);
            }
        }
    }
});
