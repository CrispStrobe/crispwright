// SPDX-License-Identifier: BSD-3-Clause
import arm from './8-24-stalled.json';
import {loadJolt} from '../physics/jolt-core.js';
import {armModel,compareRates} from './robot-rates.js';
import {stopOffsets,stopSpeeds} from './gear-bench.js';

const run = async ({data:{settings,catalog}}) => {
    if (!stopOffsets.includes(settings.offset) || !stopSpeeds.includes(settings.speed)) {
        throw new RangeError('Unknown gear bench setting');
    }
    const model = armModel(arm,catalog,settings);
    const J = await loadJolt();
    return compareRates(J,'stop',model,{settings,trace:true,refine:true,previous:settings.previous === true});
};

self.onmessage = event => run(event).then(rows => self.postMessage(rows), error => {
    console.error('Gear bench failed',error);
    self.postMessage(null);
});
