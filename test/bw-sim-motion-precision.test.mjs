// SPDX-License-Identifier: BSD-3-Clause
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPhysicsCore,loadJolt} from '../overlay/scratch-gui/src/lib/bw-sim/physics/jolt-core.js';
import {checkTransfer} from '../overlay/scratch-gui/src/lib/bw-sim/physics/motion-precision.js';

const J = await loadJolt();
const rad = Math.PI / 180;
const rotor = (axis = [0,1,0], offset, limits) => ({
    version: 1, gravity: [0,0,0], gears: [], diagnostics: [],
    bodies: [{id:'rotor',motion:'dynamic',position:[0,0,0],rotation:[0,0,0,1],massKg:0.00105,
        colliders:[{shape:'box',halfExtents:[0.005,0.005,0.005],...(offset ? {position:offset} : {})}],
        parts:[],angularDamping:0,linearDamping:0}],
    joints:[{id:'j',type:'hinge',body1:'rotor',body2:'world',point:offset || [0,0,0],axis,
        ...(limits ? {limits} : {}),motor:{port:'A',maxTorqueNm:0.01,maxSpeedRadPerSec:20}}]
});
const run = (core, speed, seconds = 1) => {
    core.setMotor('j',{mode:'velocity',radPerSec:speed * rad});
    core.step(seconds);
    return core.jointState('j').angle / rad;
};

test('signed slow drives, stationary and normal controls at four solver rates', () => {
    for (const stepHz of [200,400,800,1600]) for (const speed of [-0.005,0,0.005,0.01,0.012,0.05,1]) {
        const c = createPhysicsCore(J,rotor(),{stepHz});
        try {
            const travel = run(c,speed);
            assert.ok(Math.abs(travel - speed) < 0.000005, JSON.stringify({stepHz,speed,travel}));
            const d = c.bodyDynamics('rotor');
            assert.ok(d.smallInertiaRepaired && !d.inertiaAdjusted && d.transferError < 1e-6);
            assert.ok(Math.abs(d.inertiaKgM2[1][1] / 1.75e-8 - 1) < 1e-6);
            d.colliderInertiaKgM2[0][0] = 0;
            assert.ok(c.bodyDynamics('rotor').colliderInertiaKgM2[0][0] > 0);
        } finally { c.destroy(); }
    }
    const original = createPhysicsCore(J,rotor(),{stepHz:200,experiments:{smallRotations:false}});
    try {
        assert.equal(run(original,0.005),0);
        assert.ok(original.jointDynamics('j').angularVelocityRadS > 0);
    } finally { original.destroy(); }
});

test('slow travel at a tilted starting pose survives float rounding in either direction', () => {
    for (const rotation of [[0.5,0.5,0.5,0.5], [0,Math.SQRT1_2,0,Math.SQRT1_2]]) {
        for (const stepHz of [200,1600]) for (const speed of [0.0005,0.005,-0.005]) {
            const m = rotor();
            m.bodies[0].rotation = rotation;
            const c = createPhysicsCore(J,m,{stepHz});
            try {
                const travel = run(c,speed);
                assert.ok(Math.abs(travel - speed) < 1e-5, JSON.stringify({rotation,stepHz,speed,travel}));
            } finally { c.destroy(); }
        }
    }
});

test('rollback restores a pending increment smaller than one float at the shaft angle', () => {
    const m = rotor(), dt = 1/1600;
    m.bodies[0].rotation = [0.5,0.5,0.5,0.5];
    const c = createPhysicsCore(J,m,{stepHz:1600});
    try {
        const pose = () => c.bodyPose('rotor').rotation;
        const start = pose();
        run(c,0.005,dt);
        assert.deepEqual(pose(),start);
        c.checkpoint();
        c.step(dt);
        const next = pose();
        assert.notDeepEqual(next,start);
        run(c,-30,10*dt);
        c.rollback();
        c.step(dt);
        assert.deepEqual(pose(),next);
    } finally { c.destroy(); }
});

test('offset compound origin, oblique hinge and discarded worker steps', () => {
    const k = Math.sqrt(0.5), offset = [0.02,0.01,-0.01];
    const c = createPhysicsCore(J,rotor([k,k,0],offset),{stepHz:200});
    try {
        c.checkpoint();
        const travel = run(c,0.005), pose = c.bodyPose('rotor');
        assert.ok(Math.abs(travel - 0.005) < 1e-5, String(travel));
        assert.ok(Math.hypot(...pose.position) > 1e-7);
        const center = c.bodyDynamics('rotor').centerOfMassWorld;
        assert.ok(Math.hypot(...center.map((x,i) => x - offset[i])) < 1e-7);
        c.rollback();
        assert.equal(run(c,0.005),travel);
        assert.deepEqual(c.bodyPose('rotor'),pose);
    } finally { c.destroy(); }
});

test('motion respects a hinge stop and a sleeping body stays still', () => {
    const c = createPhysicsCore(J,rotor(undefined,undefined,[-0.001,0.001]),{stepHz:200});
    try {
        run(c,2,0.3);
        assert.ok(run(c,0.005) < 0.06);
    } finally { c.destroy(); }
    const rest = createPhysicsCore(J,rotor(),{experiments:{sleeping:true}});
    try {
        rest.step(2);
        assert.deepEqual(rest.bodyPose('rotor').rotation,[0,0,0,1]);
    } finally { rest.destroy(); }
});

test('wrong eigenbasis, invalid mass, native overflow and invalid rates fail closed', () => {
    const a = [[1,0,0],[0,2,0],[0,0,3]];
    for (const [m,I] of [[1,[[2,0,0],[0,1,0],[0,0,3]]],[NaN,a],[1,[[Infinity,0,0],a[1],a[2]]]]) {
        assert.throws(() => checkTransfer('b',1,m,a,I),/inertia for b/);
    }
    assert.throws(() => createPhysicsCore(J,rotor(),{experiments:{lightLinks:{velocity:256}}}),/iteration/);
    assert.throws(() => createPhysicsCore(J,rotor(),{stepHz:0}),/rate/);
});

test('motor impulse matches the signed change in angular momentum of a cube', () => {
    const c = createPhysicsCore(J,rotor(),{stepHz:400});
    try {
        let impulse = 0;
        c.observeFixedSteps(({stepSeconds}) => { impulse += c.jointDynamics('j').motorTorqueNm * stepSeconds; });
        run(c,-30,0.1);
        const momentum = 1.75e-8 * c.jointState('j').velocity;
        assert.ok(impulse < 0 && Math.abs(impulse/momentum-1) < 1e-4);
    } finally { c.destroy(); }
});

test('hold torque balances a 100 g mass on a 100 mm lever', () => {
    const m = rotor([0,0,1]);
    m.gravity = [0,-9.81,0];
    m.bodies[0].massKg = 0.1;
    m.bodies[0].position = [0.1,0,0];
    m.bodies[0].colliders[0].halfExtents = [0.02,0.02,0.02];
    m.joints[0].motor.maxTorqueNm = 0.3;
    const c = createPhysicsCore(J,m,{stepHz:200});
    try {
        c.setMotor('j',{mode:'hold'});
        c.step(0.5);
        const torque = c.jointDynamics('j').motorTorqueNm;
        assert.ok(Math.abs(torque + 0.0981) < 0.001,String(torque));
        assert.ok(Math.abs(c.jointState('j').angle)<0.001);
    } finally { c.destroy(); }
});

test('velocity commands are clipped symmetrically at the hinge speed limit', () => {
    for (const sign of [-1,1]) {
        const c = createPhysicsCore(J,rotor(),{stepHz:200});
        try {
            run(c,sign * 2000,0.02);
            assert.ok(Math.abs(c.jointState('j').velocity - sign * 20) < 1e-4);
        } finally { c.destroy(); }
    }
});
