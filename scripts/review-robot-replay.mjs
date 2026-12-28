// SPDX-License-Identifier: BSD-3-Clause
// node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs [--full | --hoist | --scenario FILE [--trace]]
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {playScenario, readScenario} from './lib/robot-replay-scenario.mjs';
import {readFileSync} from 'node:fs';
import {catalogFrom,SimSession} from '../overlay/scratch-gui/src/lib/bw-sim/sim-session.js';
import Hub from '../overlay/scratch-gui/src/lib/virtual-hub/spike-hub-state.js';
import {reviewRobotTravel} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/travel.js';

const root = new URL('../overlay/scratch-gui/',import.meta.url);
const read = file => readFileSync(new URL(file,root),'utf8');
const catalog = catalogFrom(JSON.parse(read('src/lib/bw-sim/part-meta/parts.json')));
const interval = 35; // seven hub ticks, near the editor's 33 ms recording interval
const examples = [['driving-base','A',300], ['gearbox','A',300], ['excavator','C',300],
    ['crane','C',-300], ['differential-car','A',300]];

export async function reviewReplay (args) {
    const {values: {hoist, full, scenario: file, trace, help}} = parseArgs({args, options: {
        hoist: {type: 'boolean'}, full: {type: 'boolean'}, scenario: {type: 'string'},
        trace: {type: 'boolean'}, help: {type: 'boolean'}
    }});
    const usage = 'review-robot-replay.mjs [--full | --hoist | --scenario FILE [--trace]]';
    if (help) return {help: usage + '\nSee docs/ROBOT-LAB-MOTION.md for model paths, commands and phase checks.', exitCode: 0};
    if ([hoist, full, file].filter(Boolean).length > 1 || (trace && !file) || file === '') throw new Error(usage);

    const custom = file && readScenario(file, catalog);
    const runs = custom ? [[custom.scenario.model]] :
        hoist ? [['crane','C',-300,true], ['crane','C',-300,false]] : examples;
    const results = [];
    for (const [name, port, speed, control] of runs) {
        results.push(await reviewModel({name, port, speed, control, full, hoist, custom, trace}));
    }
    // A work limit takes precedence over a missed phase target. The JSON
    // always reports both, including ground contacts and uncertain intervals.
    const incomplete = results.some(r => r.exhausted || r.checked !== r.total);
    const exitCode = incomplete ? 2 : results.some(r => r.failures?.length) ? 3 : 0;
    return {results, exitCode};
}

async function reviewModel ({name, port, speed, control, full, hoist, custom, trace}) {
    const count = full ? Math.floor(20000/interval) : 120;
    const hubState = new Hub();
    const model = custom?.text ?? read('static/sim-lab/models/'+name+'.ldr');
    const text = control ? model.replace(/^0 !BW HOIST_STOP hoistCord .*$/m,'') : model;
    if (control && text === model) throw new Error('Missing crane stop in control comparison');
    const mat = custom?.scenario.mat;
    const {session,issues} = await SimSession.fromText(text,{catalog,hubState,mat});
    if (!session) throw new Error(name+' '+JSON.stringify(issues));
    const frames = [];
    const capture = () => {
        if (session.failed) throw new Error(name+' diverged at '+session.time);
        const {bodyIds,bodies,joints} = session.snapshot();
        frames.push({t:session.poseTimeMs,snapshot:{bodyIds,bodies},joints});
    };
    try {
        capture();
        if (!custom) hubState.motors.runAtSpeed(port,speed);
        let winding, playback;
        if (custom) {
            playback = playScenario(session, custom.scenario, capture, interval, trace);
        } else if (hoist) {
            const rope = session.mechanism.couplings.find(c => c.kind === 'rope');
            const freeMm = () => session.core.ropeState()[0].free * 1000;
            const reverseMs = 20000, endMs = reverseMs + 2000;
            winding = {control, stopMm:rope.minFreeM == null ? null : rope.minFreeM*1000,
                reverseMs, startMm:freeMm(), minimumMm:freeMm()};
            for (let t=0; t<endMs; t+=5) {
                if (t === reverseMs) {
                    winding.atReverseMm = freeMm();
                    winding.turns = rope.drumSign * session.core.jointState(rope.drumJoint).angle / (2*Math.PI);
                    hubState.motors.runAtSpeed(port,-speed);
                }
                session.tick(5);
                if (session.failed) throw new Error(name+' diverged at '+session.time);
                winding.minimumMm = Math.min(winding.minimumMm,freeMm());
                if (session.time % interval === 0 || session.time === endMs) capture();
            }
            winding.payoutMm = freeMm()-winding.atReverseMm;
        } else {
            for (let i=0; i<count; i++) {
                session.tick(interval);
                capture();
            }
        }
        const it = reviewRobotTravel(session.mechanism,frames);
        let step;
        do { step = it.next(); } while (!step.done);
        return {name,mat,port,speed,frames:frames.length,durationMs:session.time,winding,...playback,...step.value};
    } finally { session.dispose(); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const {results, help, exitCode} = await reviewReplay(process.argv.slice(2));
    console.log(help ?? JSON.stringify(results, null, 2));
    process.exitCode = exitCode;
}
