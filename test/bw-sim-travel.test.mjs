// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {previewPose,reviewTravel} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/travel.js';

const box = part => ({shape:'box',part,halfExtents:[0.002,0.004,0.005]});
const rig = {bodies:[{id:'a',colliders:[box('arm')]},{id:'b',colliders:[box('post')]}]};
const frame = (t,x,y=0) => ({t,snapshot:{bodyIds:['a','b'],
    bodies:Float32Array.from([x,y,0,0,0,0,1, 0,0,0,0,0,0,1])}});
const frames = [frame(0,-0.05),frame(100,0.15)];
const review = (mech,poses,options) => {
    const it = reviewTravel(mech,poses,'a','b',options);
    for (;;) {
        const step = it.next();
        if (step.done) return step.value;
    }
};
test('clear endpoints miss a thin stop, subdivision finds it and replay uses the same interpolated pose', () => {
    for (const f of frames) assert.equal(review(rig,[f]).hit,undefined);
    const {hit} = review(rig,frames);
    assert.deepEqual(hit.parts,['arm','post']);
    // Contact at x = −3.8 mm after the 0.2 mm allowance.
    assert.ok(hit.time > 23.1 && hit.time < 23.13, String(hit.time));
    const snap = previewPose(frames[0].snapshot,frames[1].snapshot,hit.fraction);
    assert.ok(Math.abs(snap.bodies[0] + 0.0038) < 0.00006);
    assert.ok(frames[0].snapshot.bodies[0] < -0.049);
    const clear = review(rig,[frame(0,-0.05,0.02),frame(100,0.15,0.02)]);
    assert.equal(clear.hit,undefined);
    assert.equal(clear.unresolved,0);
    assert.ok(review(rig,frames,{budget:1}).exhausted);
});
test('whole-body and part filters include reversed and collide-only lists', () => {
    const jointed = {...rig,noCollide:[['b','a']]};
    assert.ok(review(jointed,frames).excluded);
    const filtered = (parts,mode) => review({...jointed,noCollideParts:[['b','a',parts,mode]]},frames);
    assert.ok(filtered([['post','arm']]).excluded);
    assert.ok(filtered([['post','arm']],'collide').hit);
    assert.ok(filtered([['post','pin']]).hit);
    assert.ok(filtered([['post','pin']],'collide').excluded);
});
test('a rotating offset sphere strikes a stationary cylinder near the midpoint', () => {
    const m = structuredClone(rig);
    m.bodies[0].colliders = [{shape:'sphere',part:'tip',radius:0.004,position:[0.05,0,0]}];
    m.bodies[1].colliders = [{shape:'cylinder',part:'axle',radius:0.004,halfHeight:0.006}];
    const end = frame(20,0,-0.05);
    end.snapshot.bodies.set([0,0,1,0],3);
    const result = review(m,[frame(0,0,-0.05),end]);
    assert.ok(result.hit.time > 8 && result.hit.time < 10);
    const broken = frame(0,0);
    broken.snapshot.bodies[0] = NaN;
    assert.throws(() => review(m,[broken]),/Invalid pose/);
});
