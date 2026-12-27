// SPDX-License-Identifier: BSD-3-Clause
// node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs [--full | --hoist]
import {readFileSync} from 'node:fs';
import {catalogFrom,SimSession} from '../overlay/scratch-gui/src/lib/bw-sim/sim-session.js';
import Hub from '../overlay/scratch-gui/src/lib/virtual-hub/spike-hub-state.js';
import {reviewRobotTravel} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/travel.js';

const root = new URL('../overlay/scratch-gui/',import.meta.url);
const read = file => readFileSync(new URL(file,root),'utf8');
const catalog = catalogFrom(JSON.parse(read('src/lib/bw-sim/part-meta/parts.json')));
const hoist = process.argv.includes('--hoist');
const runs = hoist ? [['crane','C',-300,true],['crane','C',-300,false]] : [['driving-base','A',300],['gearbox','A',300],['excavator','C',300],
    ['crane','C',-300],['differential-car','A',300]];
const interval = 35; // seven hub ticks, near the editor's 33 ms recording interval
const count = process.argv.includes('--full') ? Math.floor(20000/interval) : 120;
const results = [];
for (const [name,port,speed,control] of runs) {
    const hubState = new Hub();
    const model = read('static/sim-lab/models/'+name+'.ldr');
    const text = control ? model.replace(/^0 !BW HOIST_STOP hoistCord .*$/m,'') : model;
    if (control && text === model) throw new Error('Missing crane stop in control comparison');
    const {session,issues} = await SimSession.fromText(text,{catalog,hubState});
    if (!session) throw new Error(name+' '+JSON.stringify(issues));
    const frames = [];
    const capture = () => {
        if (session.failed) throw new Error(name+' diverged at '+session.time);
        const {bodyIds,bodies,joints} = session.snapshot();
        frames.push({t:session.time,snapshot:{bodyIds,bodies},joints});
    };
    try {
        capture();
        hubState.motors.runAtSpeed(port,speed);
        let winding;
        if (hoist) {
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
        results.push({name,port,speed,frames:frames.length,durationMs:session.time,winding,...step.value});
    } finally { session.dispose(); }
}
console.log(JSON.stringify(results,null,2));
// This audits review coverage. Ground contacts and uncertain intervals are
// reported in the JSON. An unfinished scan is a distinct command failure.
if (results.some(r => r.exhausted || r.checked !== r.total)) process.exitCode = 2;
