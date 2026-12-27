// SPDX-License-Identifier: BSD-3-Clause
// node --import ./scripts/lib/register-gui-scope.mjs scripts/compare-robot-rates.mjs [--floors] [--strict] [--hz 200|400|800|1600|3200] [--only NAME] [--refine] [--fixed] [--sweep] [--trace]
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {loadJolt} from '../overlay/scratch-gui/src/lib/bw-sim/physics/jolt-core.js';
import {catalogFrom,prepareModel} from '../overlay/scratch-gui/src/lib/bw-sim/sim-session.js';
import {armModel,baseRates,compareRates} from '../overlay/scratch-gui/src/lib/bw-sim/benchmarks/robot-rates.js';
import {stopOffsets,stopSpeeds} from '../overlay/scratch-gui/src/lib/bw-sim/benchmarks/gear-bench.js';
export {compareWindows,rateVerdict} from '../overlay/scratch-gui/src/lib/bw-sim/benchmarks/robot-rates.js';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const load = (name,catalog,settings) => {
    if (name === 'stop' || name === 'free') {
        const arm=JSON.parse(read('overlay/scratch-gui/src/lib/bw-sim/benchmarks/8-24-stalled.json'));
        return armModel(arm,catalog,settings,name === 'stop');
    }
    const {mechanism:m,issues} = prepareModel(read('overlay/scratch-gui/static/sim-lab/models/'+name+'.ldr'),catalog);
    if (!m || issues.some(i => i.severity === 'error')) throw new Error(JSON.stringify(issues));
    return {m,port:name === 'gearbox' ? 'B' : 'C',hub:m.bodies.find(b => b.parts.includes('hub'))?.id || m.hubs[0].body};
};

const scenarios=['free','stop','gearbox','excavator','crane'];
export const study = async (names,scales=[1],hz=200,{refine=false,fixed=false,sweep=false,trace=false}={}) => {
    if (!baseRates.includes(hz)) throw new RangeError('Base rate must be one of '+baseRates.join(', ')+' Hz');
    if (!names.length || names.some(name => !scenarios.includes(name))) throw new RangeError('Choose a mechanism from '+scenarios.join(', '));
    if (sweep && (names.length!==1 || names[0]!=='stop' || scales.length!==1)) {
        throw new RangeError('Use --sweep with --only stop and without --floors');
    }
    const cases=sweep ? stopOffsets.flatMap(offset => stopSpeeds.map(speed => ({offset,speed}))) : [{}];
    const J=await loadJolt(), results=[];
    const catalog=catalogFrom(JSON.parse(read('overlay/scratch-gui/src/lib/bw-sim/part-meta/parts.json')));
    for (const name of names) for (const settings of cases) {
        const model=load(name,catalog,settings);
        for (const scale of scales) {
            results.push(...compareRates(J,name,model,{scale,hz,fixed,trace,refine,settings}));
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
