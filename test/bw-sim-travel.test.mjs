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

test('a sub-10-micrometre sweep brackets the earlier part in either collider order', () => {
    const early = {...box('early'),position:[0.0000004,0,0]};
    const late = {...box('late'),position:[-0.0000004,0,0]};
    const post = box('post');
    const poses = [frame(100,-0.003808),frame(135,-0.0037992)];
    const [start,end] = poses.map(f => f.snapshot.bodies[0]);
    // On the approach from negative x, box SAT admits penetration above the allowance.
    const crossingX = 0.0002 + 1e-9 - early.halfExtents[0] - post.halfExtents[0] - early.position[0];
    const crossing = poses[0].t + (crossingX-start)/(end-start)*(poses[1].t-poses[0].t);

    for (const colliders of [[late,early],[early,late]]) {
        const m = {bodies:[{id:'a',motion:'dynamic',colliders},{id:'b',motion:'static',colliders:[post]}]};
        const pair = review(m,poses);
        assert.equal(pair.unresolved,0);
        assert.deepEqual(pair.hit.parts,['early','post']);
        const {earliestPossibleTime,time} = pair.hit;
        assert.ok(earliestPossibleTime <= crossing && crossing <= time,
            `${earliestPossibleTime} <= ${crossing} <= ${time}`);
        assert.ok(time-earliestPossibleTime <= 0.05, `${time-earliestPossibleTime} ms bracket`);
        const robot = finish(reviewRobotTravel(m,poses));
        assert.equal(robot.unresolved,0);
        assert.equal(robot.findings.length,1);
        assert.deepEqual(robot.findings[0].hit,pair.hit);
    }
});

test('crossed shafts use the radial allowance both in the sweep and in the time search', () => {
    const shaft = {shape:'cylinder',radius:0.01,halfHeight:0.1};
    const m = {bodies:[
        {id:'a',motion:'dynamic',colliders:[{...shaft,part:'upright'}]},
        {id:'b',motion:'static',colliders:[{...shaft,part:'crossbar',
            rotation:[0,0,Math.SQRT1_2,Math.SQRT1_2]}]}
    ]};
    // At a shaft end only the other cylinder's radius contributes the
    // half allowance. The cap itself stays at 100 mm.
    const poses = [frame(0,0,0.11002),frame(100,0,0.10962)];
    assert.equal(review(m,[frame(0,0,0.10991)]).hit,undefined);
    assert.ok(review(m,[frame(0,0,0.10989)]).hit);
    const {hit} = review(m,poses);
    assert.deepEqual(finish(reviewRobotTravel(m,poses)).findings[0].hit,hit);
    // Along x or y one radius reaches the opposite cap. Along z two
    // radii meet. Vary where in a frame the threshold is crossed.
    for (const axis of [0,1,2]) for (const sign of [-1,1]) {
        const at = (t,distance) => {
            const f = frame(t,0);
            f.snapshot.bodies[axis] = sign*distance;
            return f;
        };
        for (const tolerance of [0,0.0001,0.0002,0.0005]) {
            const limit = (axis === 2 ? 0.02-tolerance : 0.11-tolerance/2)-1e-9;
            for (let i=1; i<50; i++) {
                const sweep = [at(0,limit+i*1e-5),at(100,limit-(50-i)*1e-5)];
                const [start,end] = sweep.map(f => Math.abs(f.snapshot.bodies[axis]));
                const crossing = 100*(start-limit)/(start-end);
                for (const [a,b] of [['a','b'],['b','a']]) {
                    const r = finish(reviewTravel(m,sweep,a,b,{tolerance}));
                    assert.equal(r.unresolved,0);
                    assert.ok(r.hit.earliestPossibleTime <= crossing && crossing <= r.hit.time &&
                        r.hit.time-r.hit.earliestPossibleTime <= 0.1,
                    JSON.stringify({axis,sign,tolerance,crossing,a,b,hit:r.hit}));
                }
            }
        }
    }
});

test('a certified interval saves its endpoint probe but a last-instant hit is still witnessed', () => {
    const m = structuredClone(rig);
    for (const body of m.bodies) body.colliders = [{shape:'sphere',radius:0.002}];
    // Overlapping bounds, but the diagonal centre distance separates the spheres.
    const poses = Array.from({length:20},(_,i) => frame(5*i,0.003,0.003));
    const clear = review(m,poses,{budget:30});
    assert.ok(!clear.exhausted && !clear.unresolved && !clear.hit,JSON.stringify(clear));
    assert.equal(clear.probes,poses.length);

    // The overlap starts after the last subdivision midpoint.
    const last = review(rig,[frame(0,0.1),frame(100,0.003799998)]);
    assert.equal(last.unresolved,0);
    assert.equal(last.hit.fraction,1);
    assert.ok(last.hit.earliestPossibleTime < 100);
});

test('a slowly descending ball or tilted wheel has a bounded crossing of a fixed face', () => {
    const angle = 0.57, radius = 0.028, halfHeight = 0.007;
    for (const shape of ['sphere','cylinder']) {
        const m = structuredClone(rig);
        m.bodies[0].colliders = [{shape,radius,halfHeight,rotation:[0,0,Math.sin(angle/2),Math.cos(angle/2)]}];
        m.bodies[1].colliders = [{shape:'box',halfExtents:[10,0.01,10]}];
        const support = shape === 'sphere' ? radius : radius*Math.sin(angle)+halfHeight*Math.cos(angle);
        const threshold = 0.01+support-0.000200001;
        const poses = [0,1].map(t => {
            const f = frame(t*5,0);
            f.snapshot.bodies = Float64Array.from(f.snapshot.bodies);
            f.snapshot.bodies[1] = threshold+(0.73-t)*6e-7;
            return f;
        });
        for (const [first,second] of [['a','b'],['b','a']]) {
            const r = finish(reviewTravel(m,poses,first,second));
            assert.equal(r.unresolved,0,JSON.stringify(r));
            assert.ok(r.hit.earliestPossibleTime <= 3.65 && r.hit.time >= 3.65,JSON.stringify(r));
        }
    }
});

test('a slow slide along a face leaves enough budget to find a later impact', () => {
    const m = {bodies:[
        {id:'a',colliders:[{shape:'sphere',radius:0.125,part:'slider'}]},
        {id:'b',colliders:[{shape:'box',halfExtents:[0.125,0.1252,0.125],part:'floor'}]}
    ]};
    const poses = Array.from({length:8},(_,i) => frame(i*35,(i%2)*0.00001,0.25));
    poses.push(frame(280,0,0.24));
    const r = review(m,poses,{budget:200});
    assert.ok(!r.exhausted && r.probes < 200,JSON.stringify(r));
    assert.equal(r.unresolved,0);
    assert.ok(r.hit.time > 245 && r.hit.time < 246,JSON.stringify(r));
    assert.deepEqual(r.hit.parts,['slider','floor']);
    // Keep an inward motion of only a few nanometres distinguishable
    // from a stationary gap on a much longer sideways slide.
    const inward = frame(35,0.001,0.25);
    inward.snapshot.bodies = Float64Array.from(inward.snapshot.bodies);
    inward.snapshot.bodies[1] -= 4e-9;
    const touch = review(m,[poses[0],inward]);
    assert.ok(touch.hit.time > 8 && touch.hit.time < 9,JSON.stringify(touch));
    for (const shape of [
        {shape:'box',halfExtents:[0.02,0.125,0.02]},
        {shape:'cylinder',radius:0.02,halfHeight:0.125}
    ]) {
        m.bodies[0].colliders = [{...shape,part:'slider'}];
        const reversed = finish(reviewTravel(m,poses,'b','a',{budget:200}));
        assert.ok(!reversed.exhausted && !reversed.unresolved,JSON.stringify(reversed));
        assert.deepEqual(reversed.hit.parts,['floor','slider']);
        assert.equal(reversed.hit.time,r.hit.time);
    }
});

test('a tiny turn of a long arm cannot give a false endpoint-only contact time', () => {
    const m = structuredClone(rig);
    for (const body of m.bodies) body.colliders[0].position = [1,0,0];
    const poses = [frame(0,0),frame(100,0)];
    for (const f of poses) {
        f.snapshot.bodies = Float64Array.from(f.snapshot.bodies);
        f.snapshot.bodies[1] = 0.0078 + 11e-9;
    }
    // At 16 nrad the normalized quaternion dot product rounds to one.
    // The outer corner at 1.002 m still moves 16.032 nm towards the post.
    poses[1].snapshot.bodies[5] = -8e-9;
    const crossing = 100 * 12 / 16.032;
    for (const [first,second] of [['a','b'],['b','a']]) {
        // The opposite quaternion sign represents exactly the same motion.
        if (first === 'b') poses[1].snapshot.bodies.set([0,0,8e-9,-1],3);
        const r = finish(reviewTravel(m,poses,first,second));
        assert.equal(r.unresolved,0);
        assert.ok(r.hit.earliestPossibleTime <= crossing && crossing <= r.hit.time, JSON.stringify(r));
        assert.ok(r.hit.time-r.hit.earliestPossibleTime <= 100/1024);
    }
});

test('a fixed face can rule out a shallow graze but a closer approach still blocks a later bound', () => {
    const graze = depth => {
        const poses = [frame(0,-0.0038),frame(35,-0.0038,0.0000001),frame(70,0)];
        poses[1].snapshot.bodies = Float64Array.from(poses[1].snapshot.bodies);
        poses[1].snapshot.bodies[0] = -0.0038 + depth;
        return review(rig,poses);
    };
    // Both approaches stay short of the overlap test's 1 nm cutoff.
    for (const depth of [0.4e-9,0.8e-9]) {
        const shallow = graze(depth);
        assert.equal(shallow.unresolved,0);
        assert.ok(shallow.hit.earliestPossibleTime >= 35);
    }
    // Ten femtometres below the cutoff is inside the roundoff guard.
    const result = graze(1e-9 - 1e-14);
    assert.ok(result.unresolved > 0 && result.hit.time > 35);
    assert.equal(Object.hasOwn(result.hit,'earliestPossibleTime'),false);
});

test('exhausted work cannot certify a witnessed hit', () => {
    const limited = review(rig,frames,{budget:12});
    assert.ok(limited.exhausted && limited.hit);
    assert.equal(Object.hasOwn(limited.hit,'earliestPossibleTime'),false);
});

test('first-frame overlap is witnessed even when an unwrapped hinge suppresses its bound', () => {
    const m = {bodies:[{...rig.bodies[0],motion:'dynamic'},{...rig.bodies[1],motion:'static'}]};
    const poses = [frame(12,0),frame(47,0)];
    const pair = review(m,poses);
    assert.equal(pair.unresolved,0);
    assert.equal(pair.hit.time,12);
    assert.equal(pair.hit.earliestPossibleTime,12);
    assert.deepEqual(finish(reviewRobotTravel(m,poses)).findings[0].hit,pair.hit);

    m.joints = [{type:'hinge',body1:'world',body2:'a'}];
    poses[0].joints = [0,0];
    poses[1].joints = [2*Math.PI,0];
    const robot = finish(reviewRobotTravel(m,poses));
    assert.equal(robot.findings.length,1);
    for (const result of [review(m,poses),robot.findings[0]]) {
        assert.equal(result.ambiguous,1);
        assert.equal(result.unresolved,1);
        assert.equal(result.hit.time,12);
        assert.equal(Object.hasOwn(result.hit,'earliestPossibleTime'),false);
    }
});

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

const armAndFloor = {bodies:[
    {id:'a',colliders:[{...box('arm'),position:[1,0,0]}]},
    {id:'b',colliders:[{shape:'box',position:[0,-0.01,0],halfExtents:[3,0.01,3]}]}
]};

// The lowest corner reaches the floor after the 0.2 mm allowance and 1 nm cushion.
const armHeight = (angle,fraction,drift) => 1.002*Math.sin(angle*fraction) +
    0.004*Math.cos(angle*fraction) + drift*fraction - 0.000200001;

test('a rotating box brackets the analytic onset against a fixed floor', () => {
    const duration = 100;
    for (const angle of [16e-9,30e-9,4e-7,1e-6,5e-6,1e-5,1e-4,0.03,0.6]) {
        for (const drift of [0,angle/4,2*angle]) for (let k=1; k<50; k++) {
            const crossing = duration*k/50;
            const y = armHeight(angle,k/50,drift);
            for (const sign of [-1,1]) {
                const poses = [0,1].map(t => ({
                    t:duration*t,snapshot:{bodyIds:['a','b'],bodies:Float64Array.of(
                        0,y-drift*t,0,0,0,-sign*Math.sin(angle*t/2),t ? sign*Math.cos(angle*t/2) : 1,
                        0,0,0,0,0,0,1
                    )}
                }));
                for (const [first,second] of [['a','b'],['b','a']]) {
                    const r = finish(reviewTravel(armAndFloor,poses,first,second));
                    const details = JSON.stringify({angle,crossing,drift,sign,first,r});
                    assert.ok(r.hit && !r.exhausted && !r.unresolved,details);
                    const {earliestPossibleTime,time} = r.hit;
                    assert.ok(earliestPossibleTime <= crossing+1e-6 && crossing <= time+1e-6,details);
                    assert.ok(time >= earliestPossibleTime && time-earliestPossibleTime <= duration/1024,details);
                }
            }
        }
    }
});

test('a translating inclined floor retains a bound until coordinate precision matters', () => {
    const tilt = 0.9, angle = 16e-9, crossing = 0.49;
    const height = armHeight(angle,crossing,0);
    const run = origin => review(armAndFloor,[0,1].map(t => {
        // Both move together. In the floor's frame only the arm rotates.
        const x = origin+0.2*t, y = -origin+0.6*t, turn = tilt-angle*t;
        return {t:100*t,snapshot:{bodyIds:['a','b'],bodies:Float64Array.of(
            x-height*Math.sin(tilt),y+height*Math.cos(tilt),0,0,0,Math.sin(turn/2),Math.cos(turn/2),
            x,y,0,0,0,Math.sin(tilt/2),Math.cos(tilt/2)
        )}};
    }));
    const near = run(100);
    assert.equal(near.unresolved,0);
    assert.ok(near.hit.earliestPossibleTime <= 49 && near.hit.time >= 49);
    const far = run(10000);
    assert.ok(far.hit && far.unresolved > 0 && !far.exhausted);
    assert.equal(Object.hasOwn(far.hit,'earliestPossibleTime'),false);
});
