// SPDX-License-Identifier: BSD-3-Clause
// node --import ./scripts/lib/register-gui-scope.mjs scripts/review-robot-lab.mjs
import {readFileSync} from 'node:fs';
import {MODELS,prepareModel,catalogFrom} from '../overlay/scratch-gui/src/lib/bw-sim/sim-session.js';
import {createPhysicsCore,loadJolt} from '../overlay/scratch-gui/src/lib/bw-sim/physics/jolt-core.js';

const catalog = catalogFrom(JSON.parse(readFileSync('overlay/scratch-gui/src/lib/bw-sim/part-meta/parts.json')));
const J = await loadJolt();
const files = [...new Set(MODELS.map(m => m.file))];
const results = [];
for (const file of files) {
    const {mechanism,issues} = prepareModel(readFileSync('overlay/scratch-gui/static/sim-lab/models/' + file,'utf8'),catalog);
    if (!mechanism || issues.some(i => i.severity === 'error')) throw new Error(file + ': ' + JSON.stringify(issues));
    const core = createPhysicsCore(J,mechanism,{stepHz:200});
    try {
        const bodies = mechanism.bodies.filter(b => b.motion === 'dynamic').map(({id}) => {
            const d = core.bodyDynamics(id);
            const norm = tensor => Math.hypot(...tensor.flat());
            return {id,configuredMassKg:d.configuredMassKg,solverMassKg:d.solverMassKg,
                colliderInertiaKgM2:d.colliderInertiaKgM2,solverInertiaKgM2:d.inertiaKgM2,
                transferError:d.transferError,repaired:d.smallInertiaRepaired,
                massAdjusted:d.massAdjusted,inertiaAdjusted:d.inertiaAdjusted,
                inertiaRatio:norm(d.inertiaKgM2) / norm(d.colliderInertiaKgM2)};
        });
        results.push({file,bodies,fixedGearImpact:core.stateKeys().includes('gear-impact')});
    } finally { core.destroy(); }
}
const bodies = results.flatMap(r => r.bodies);
console.log(JSON.stringify({files:files.length,bodies:bodies.length,repaired:bodies.filter(b => b.repaired).length,
    massAdjusted:bodies.filter(b => b.massAdjusted).length,adjusted:bodies.filter(b => b.inertiaAdjusted).length,maxTransferError:Math.max(...bodies.map(b => b.transferError)),results},null,2));
