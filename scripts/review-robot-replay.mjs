// SPDX-License-Identifier: BSD-3-Clause
// node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-replay.mjs [--full]
import {readFileSync} from 'node:fs';
import {catalogFrom,SimSession} from '../overlay/scratch-gui/src/lib/bw-sim/sim-session.js';
import Hub from '../overlay/scratch-gui/src/lib/virtual-hub/spike-hub-state.js';
import {reviewRobotTravel} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/travel.js';

const root = new URL('../overlay/scratch-gui/',import.meta.url);
const read = file => readFileSync(new URL(file,root),'utf8');
const catalog = catalogFrom(JSON.parse(read('src/lib/bw-sim/part-meta/parts.json')));
const runs = [['driving-base','A',300],['gearbox','A',300],['excavator','C',300],
    ['crane','C',-300],['differential-car','A',300]];
const interval = 35; // seven hub ticks, near the editor's 33 ms recording interval
const count = process.argv.includes('--full') ? Math.floor(20000/interval) : 120;
const results = [];
for (const [name,port,speed] of runs) {
    const hubState = new Hub();
    const {session,issues} = await SimSession.fromText(read('static/sim-lab/models/'+name+'.ldr'),{catalog,hubState});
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
        for (let i=0; i<count; i++) {
            session.tick(interval);
            capture();
        }
        const it = reviewRobotTravel(session.mechanism,frames);
        let step;
        do { step = it.next(); } while (!step.done);
        results.push({name,port,speed,frames:frames.length,durationMs:session.time,...step.value});
    } finally { session.dispose(); }
}
console.log(JSON.stringify(results,null,2));
// This audits review coverage. Ground contacts and uncertain intervals are
// reported in the JSON. An unfinished scan is a distinct command failure.
if (results.some(r => r.exhausted || r.checked !== r.total)) process.exitCode = 2;
