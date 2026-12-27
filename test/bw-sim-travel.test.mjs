// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {previewPose,reviewTravel,reviewRobotTravel} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/travel.js';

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

const finish = it => {
    let step;
    do { step=it.next(); } while (!step.done);
    return step.value;
};

test('a late arc over a block boundary stays in the sweep even with both endpoint boxes clear', () => {
    const m = structuredClone(rig);
    m.bodies[0].colliders = [{shape:'sphere',part:'tip',radius:0.002,position:[0.05,0,0]}];
    const poses = Array.from({length:18},(_,i) => frame(20*i,0,-0.05));
    for (const f of poses.slice(8)) f.snapshot.bodies.set([0,0,1,0],3);
    const r = review(m,poses);
    assert.deepEqual(r.hit.parts,['tip','post']);
    assert.equal(r.hit.index,7);
    assert.ok(r.hit.time>148 && r.hit.time<150);
});

test('robot review shares bounds, sorts findings by time, counts exclusions and marks partial scans', () => {
    const m = {bodies:[
        {id:'a',motion:'dynamic',colliders:[box('arm')]},
        ...['late','early','joint'].map(id => ({id,motion:'static',colliders:[box(id)]}))
    ],noCollide:[['joint','a']]};
    const poses = [0,100].map(t => ({t,snapshot:{bodyIds:['a','late','early','joint'],
        bodies:Float32Array.from([t/1000,0.07,0.02,0.01].flatMap(x => [x,0,0,0,0,0,1]))}}));
    const r = finish(reviewRobotTravel(m,poses));
    assert.deepEqual([r.checked,r.total,r.excluded,r.exhausted],[3,3,1,false]);
    assert.deepEqual(r.findings.map(x => x.second),['early','late']);
    for (const item of r.findings) {
        const pair = finish(reviewTravel(m,poses,item.first,item.second));
        assert.deepEqual(pair.hit,item.hit);
    }
    const partial = finish(reviewRobotTravel(m,poses,{maxPairs:1}));
    assert.ok(partial.exhausted && partial.unresolved>=2);
    assert.equal(partial.checked,1);
    // Reusing a model with a new recording must not keep the old bounds.
    for (const f of poses) f.snapshot.bodies[1] = 1;
    assert.equal(finish(reviewRobotTravel(m,poses)).findings.length,0);
});

test('the 20 s replay of a distant compound avoids testing every pair every frame', () => {
    const m=structuredClone(rig);
    m.bodies[0].colliders = Array.from({length:75},(_,i) => ({...box('beam'+i),position:[i*0.006,0,0]}));
    m.bodies[1].colliders = Array.from({length:11},(_,i) => ({...box('stop'+i),position:[i*0.006,0,0]}));
    const poses=Array.from({length:572},(_,i) => frame(i*35,i*0.001,0.02));
    const result = review(m,poses);
    assert.equal(result.probes,0);
    assert.equal(result.unresolved,0);
    assert.ok(!result.exhausted && !result.hit);
    poses.at(-1).snapshot.bodies.set([0.04,0,0]);
    assert.equal(review(m,poses).hit.index,570);
});

test('an unwrapped turn between equal quaternions prevents a false clearance result', () => {
    const m = structuredClone(rig);
    m.bodies[0].motion = 'dynamic';
    m.bodies[1].motion = 'static';
    m.joints = [{type:'hinge',body1:'world',body2:'a'}];
    const poses = [frame(0,0.1),frame(100,0.1)];
    poses[0].joints = [0,0];
    poses[1].joints = [2*Math.PI,0];
    const r=review(m,poses);
    assert.equal(r.ambiguous,1);
    assert.equal(r.unresolved,1);
    assert.equal(finish(reviewRobotTravel(m,poses)).findings[0].ambiguous,1);
    poses[1].joints[0] = NaN;
    assert.throws(() => review(m,poses),/Invalid replay joint/);
});
