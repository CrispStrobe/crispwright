// SPDX-License-Identifier: BSD-3-Clause
// node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs [--floors] [--strict] [--hz 200|400|800|1600|3200] [--only NAME] [--refine] [--fixed] [--sweep] [--trace]
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {createPhysicsCore,loadJolt} from '../overlay/scratch-gui/src/lib/bw-sim/physics/jolt-core.js';
import {SimHubBridge,STEP_MS} from '../overlay/scratch-gui/src/lib/bw-sim/hub-bridge.js';
import VirtualSpikeHubState from '../overlay/scratch-gui/src/lib/virtual-hub/spike-hub-state.js';
import {catalogFrom,prepareModel} from '../overlay/scratch-gui/src/lib/bw-sim/sim-session.js';
import {compile} from '../overlay/scratch-gui/src/lib/bw-sim/mech/compile.js';
import {LDU_M} from '../overlay/scratch-gui/src/lib/bw-sim/contracts.js';
import {quatConj,quatMul,vecAdd,vecSub,vecLen} from '../overlay/scratch-gui/src/lib/bw-sim/mech/vec.js';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const DEG = 180/Math.PI;
const rotate = (q,v) => quatMul(quatMul(q,[...v,0]),quatConj(q)).slice(0,3);
const load = (name,catalog,{offset=30,speed=300}={}) => {
    if (name === 'stop' || name === 'free') {
        // The same 8T/24T arm as the gear-train stall test. First touch at 13.3° for the standard stop.
        const wall = {id:'wall',shape:'box',size:[20,23,20].map(x => x*LDU_M),position:[80,72,-Math.sign(speed)*offset].map(x => x*LDU_M)};
        const m = compile(JSON.parse(read('test/fixtures/bw-sim/gears/8-24-stalled.json')),catalog,
            {ground:false,obstacles:name === 'stop' ? [wall] : []});
        const housing = m.bodies.find(b => b.id === m.joints.find(j => j.motor).body1);
        housing.motion = 'static';
        housing.massKg = 0;
        return {m,port:'A',hub:housing.id,speed};
    }
    const {mechanism:m,issues} = prepareModel(read('overlay/scratch-gui/static/sim-lab/models/'+name+'.ldr'),catalog);
    if (!m || issues.some(i => i.severity === 'error')) throw new Error(JSON.stringify(issues));
    return {m,port:name === 'gearbox' ? 'B' : 'C',hub:m.bodies.find(b => b.parts.includes('hub'))?.id || m.hubs[0].body};
};

// Compare time-aligned, signed mean efforts. Do not compare a 400 Hz
// instantaneous spike with the average over an entire 200 Hz tick.
export const compareWindows = (a,b,noise=0.001) => {
    if (!a.length || a.length !== b.length) throw new Error('Unequal or empty traces');
    let peakDeltaDeg=0, peakDeltaNm=0, signDisagreements=0, compared=0;
    for (let i=0;i<a.length;i++) {
        const x=a[i], y=b[i];
        if (x.ms !== (i+1)*STEP_MS || y.ms !== x.ms || ![x.deg,y.deg,x.nm,y.nm].every(Number.isFinite)) {
            throw new Error('Incomplete or unaligned observation');
        }
        peakDeltaDeg=Math.max(peakDeltaDeg,Math.abs(x.deg-y.deg));
        peakDeltaNm=Math.max(peakDeltaNm,Math.abs(x.nm-y.nm));
        if (Math.min(Math.abs(x.nm),Math.abs(y.nm)) > noise) {
            compared++;
            if (Math.sign(x.nm) !== Math.sign(y.nm)) signDisagreements++;
        }
    }
    return {peakDeltaDeg,peakDeltaNm,signDisagreements,compared};
};

const run = (J,name,{m,port,hub,speed=300},stepHz,gearFloorScale,fixed,includeTrace) => {
    const core=createPhysicsCore(J,m,{stepHz,experiments:{gearFloorScale,fixedGearImpact:!fixed}});
    let bridge;
    try {
        const device=new VirtualSpikeHubState();
        bridge=new SimHubBridge({core,hubState:device,mechanism:m,hubBody:hub});
        const joint=m.joints.find(j => j.motor?.port === port);
        const mesh=m.gears.find(g => [g.joint1,g.joint2].includes(joint.id));
        const other=mesh.joint1 === joint.id ? mesh.joint2 : mesh.joint1;
        const ratio=mesh.joint1 === joint.id ? mesh.ratio : 1/mesh.ratio;
        const point = id => {
            const start=core.bodyPose(id);
            const local=rotate(quatConj(start.rotation),vecSub(joint.point,start.position));
            return () => {
                const p=core.bodyPose(id);
                return vecAdd(p.position,rotate(p.rotation,local));
            };
        };
        const left=point(joint.body1), right=point(joint.body2);
        const load=m.bodies.find(b => b.parts.includes('load'));
        const height=() => load ? core.bodyPose(load.id).position[1]*1000 : 0;
        const initial=height();
        const trace=[];
        let solverSteps=0, peakSubsteps=1;
        let impulse=0, workJ=0, endStepWorkJ=0, peakNm=0, steps=0, driftMm=0, slipDeg=0, peakLiftMm=0;
        core.observeFixedSteps(({stepSeconds}) => {
            const d=core.jointDynamics(joint.id);
            solverSteps+=d.solverSteps || 1;
            peakSubsteps=Math.max(peakSubsteps,d.solverSteps || 1);
            impulse+=d.motorTorqueNm*stepSeconds;
            workJ+=d.motorWorkJ;
            endStepWorkJ+=d.motorPowerW*stepSeconds;
            peakNm=Math.max(peakNm,Math.abs(d.motorTorqueNm));
            steps++;
        });
        const angle=id => core.jointState(id).angle*DEG;
        const bench=name === 'stop' || name === 'free';
        const gearbox=name === 'gearbox';
        const drive=gearbox && m.joints.find(j => j.motor?.port === 'A');
        const output=gearbox && m.joints.find(j => j.body1 === drive.body1 &&
            j.body2 === m.bodies.find(b => b.parts.includes('outputAxle')).id);
        const ratios=[], readings=[];
        for (let tick=0;tick<(bench ? 800 : gearbox ? 600 : 400);tick++) {
            if (gearbox) {
                if (tick === 0 || tick === 300) device.motors.runToPosition(port,tick ? 26 : -26,200);
                if (tick === 80) device.motors.runAtSpeed('A',400);
            } else {
                if (!tick) device.motors.runAtSpeed(port,name === 'crane' ? -300 : speed);
                if (!bench && tick === 200) device.motors.runAtSpeed(port,name === 'crane' ? 300 : -300);
            }
            bridge.tick(STEP_MS);
            if (gearbox) {
                readings.push([angle(drive.id),angle(output.id)]);
                if (tick === 299 || tick === 599) {
                    const [u,v]=readings[tick-130];
                    ratios.push((angle(output.id)-v)/(angle(drive.id)-u));
                }
            }
            if (steps !== stepHz*STEP_MS/1000) throw new Error('Incomplete solver interval');
            trace.push({ms:(tick+1)*STEP_MS,deg:angle(joint.id),nm:impulse*1000/STEP_MS,
                ...(includeTrace ? {workJ,speedDps:core.jointState(joint.id).velocity*DEG} : {})});
            impulse=0; steps=0;
            driftMm=Math.max(driftMm,1000*vecLen(vecSub(left(),right())));
            slipDeg=Math.max(slipDeg,Math.abs(angle(other)-ratio*angle(joint.id)));
            peakLiftMm=Math.max(peakLiftMm,height()-initial);
        }
        const outputDeg=angle(other), speedDps=trace.at(-1).deg-trace.at(-201).deg;
        const stalled=device.data.motors[port.charCodeAt(0)-65].stalled;
        // Tip corner (49,9) LDU from the shaft on the front face of the 20 LDU wall.
        const wall=m.bodies.find(b => b.id === 'obstacle:wall');
        const touchDeg=wall && (Math.asin((Math.abs(wall.position[2])/LDU_M-10)/Math.hypot(49,9))-Math.atan2(9,49))*DEG;
        const sustainedStop=stalled && Math.abs(speedDps)<30 && Math.abs(outputDeg+Math.sign(speed)*touchDeg)<2;
        const excursionDeg=Math.max(...trace.map(x => Math.abs(x.deg)));
        const shifts=gearbox && Math.abs(ratios[0]+1/3)<0.01 && Math.abs(ratios[1]+1)<0.03;
        const passed=[peakNm,workJ,endStepWorkJ,slipDeg,driftMm,peakLiftMm].every(Number.isFinite) &&
            (name === 'stop' ? sustainedStop : gearbox ? shifts : excursionDeg>30 && !stalled && (name !== 'crane' || peakLiftMm>1));
        return {trace,metrics:{stepHz,solverSteps,peakSubsteps,peakNm,workJ,endStepWorkJ,driftMm,slipDeg,peakLiftMm,outputDeg,speedDps,excursionDeg,stalled,ratios,passed}};
    } finally { bridge?.dispose(); core.destroy(); }
};

// A successful movement alone does not establish solver convergence. These
// are engineering review tolerances, independent of the functional oracles.
export const rateVerdict = (a,b,comparison) => {
    const deltaWorkJ=b.workJ-a.workJ;
    const checks={
        effortDirection:comparison.compared > 0 && comparison.signDisagreements === 0,
        angle:comparison.peakDeltaDeg <= 1,
        effort:comparison.peakDeltaNm <= 0.01,
        work:Math.abs(deltaWorkJ) <= Math.max(0.0001,0.1*Math.max(Math.abs(a.workJ),Math.abs(b.workJ))),
        anchor:Math.max(a.driftMm,b.driftMm) <= 0.1,
        phase:Math.max(a.slipDeg,b.slipDeg) <= 0.5
    };
    return {deltaWorkJ,checks,converged:Object.values(checks).every(Boolean)};
};

const scenarios=['free','stop','gearbox','excavator','crane'];
const baseRates=[200,400,800,1600,3200];

export const study = async (names,scales=[1],hz=200,{refine=false,fixed=false,sweep=false,trace=false}={}) => {
    if (!baseRates.includes(hz)) throw new RangeError('Base rate must be one of '+baseRates.join(', ')+' Hz');
    if (!names.length || names.some(name => !scenarios.includes(name))) throw new RangeError('Choose a mechanism from '+scenarios.join(', '));
    if (sweep && (names.length!==1 || names[0]!=='stop' || scales.length!==1)) {
        throw new RangeError('Use --sweep with --only stop and without --floors');
    }
    const cases=sweep ? [26,30,36,39].flatMap(offset => [120,240,300,-300].map(speed => ({offset,speed}))) : [{}];
    const J=await loadJolt(), results=[];
    const catalog=catalogFrom(JSON.parse(read('overlay/scratch-gui/src/lib/bw-sim/part-meta/parts.json')));
    for (const name of names) for (const settings of cases) {
        const model=load(name,catalog,settings);
        for (const scale of scales) {
            let a=run(J,name,model,hz,scale,fixed,trace);
            for (let rate=hz;rate<=baseRates.at(-1);rate*=2) {
                const b=run(J,name,model,2*rate,scale,fixed,trace);
                const comparison=compareWindows(a.trace,b.trace);
                const verdict=rateVerdict(a.metrics,b.metrics,comparison);
                const motionPassed=a.metrics.passed && b.metrics.passed;
                results.push({name,scale,fixed,...settings,runs:[a.metrics,b.metrics],comparison,...verdict,motionPassed,
                    ...(trace ? {traces:[a.trace,b.trace]} : {})});
                // Keep the original result visible. Finer pairs are independent
                // evidence for an offline review, never a production override.
                if (!refine || scale !== 1 || !motionPassed || verdict.converged) break;
                a=b;
            }
        }
    }
    return results;
};
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const hz=process.argv.indexOf('--hz'), only=process.argv.indexOf('--only');
    const names=only < 0 ? scenarios : [process.argv[only+1]];
    const results=await study(names,process.argv.includes('--floors') ? [1,0.5,0] : [1],
        hz < 0 ? 200 : Number(process.argv[hz+1]),{refine:process.argv.includes('--refine'),
            fixed:process.argv.includes('--fixed'),sweep:process.argv.includes('--sweep'),trace:process.argv.includes('--trace')});
    console.log(JSON.stringify(results,null,2));
    const strict=process.argv.includes('--strict');
    if (results.some(r => r.scale === 1 && (!r.motionPassed || (strict && !r.converged)))) process.exitCode=2;
}
