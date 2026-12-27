// SPDX-License-Identifier: BSD-3-Clause
// Copyright (c) 2026 Brickwright contributors
//
// Ropes (editor/rope-path.js, kinds/rope.js, physics/rope.js; architecture M10): a winch — a bush
// on an axle turning in a clamped beam is the drum — and a brick hung from it on a rope. No ground,
// so the brick hangs. A motor holding the drum holds the brick; turning it winds the brick up or
// lets it down by r·Δθ; a free drum is turned by the weight (the rope's tension on the drum).
import {createRopes} from '../overlay/scratch-gui/src/lib/bw-sim/physics/rope.js';
import {createMeasurementReader, ropeBinding} from '../overlay/scratch-gui/src/lib/bw-sim/measurements/readings.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ropeTie, ropePoints} from '../overlay/scratch-gui/src/lib/bw-sim/editor/rope-path.js';
import {createEditor} from '../overlay/scratch-gui/src/lib/bw-sim/editor/editor-state.js';
import {parseModel, serializeModel} from '../overlay/scratch-gui/src/lib/bw-sim/model/ldraw-model.js';
import {validatePlacedModel} from '../overlay/scratch-gui/src/lib/bw-sim/contracts.js';
import {compile} from '../overlay/scratch-gui/src/lib/bw-sim/mech/compile.js';
import {loadJolt, createPhysicsCore} from '../overlay/scratch-gui/src/lib/bw-sim/physics/jolt-core.js';
import {STEP_MS} from '../overlay/scratch-gui/src/lib/bw-sim/hub-bridge.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = p => JSON.parse(readFileSync(path.join(ROOT, p), 'utf8'));
const CATALOG = new Map(json('overlay/scratch-gui/src/lib/bw-sim/part-meta/parts.json').parts.map(p => [p.part, p]));
const HZ = 1000 / STEP_MS;
const I = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const LDU_M = 0.0004;

/** A beam with its holes along x, an 8L axle through its middle hole, a bush on the axle (the drum), a brick below. */
const winch = () => ({version: 1, parts: [
    {id: 'frame', part: '32524.dat', position: [0, 0, 0], rotation: [0, 1, 0, -1, 0, 0, 0, 0, 1]},
    {id: 'axle', part: '3707.dat', position: [60, 0, 0], rotation: I},
    {id: 'drum', part: '3713.dat', position: [50, 0, 0], rotation: [0, 0, 1, 0, 1, 0, -1, 0, 0]},
    {id: 'hook', part: '3001.dat', position: [50, 200, 0], rotation: I}]});
const tied = () => {
    const m = winch();
    const r = ropeTie(m, CATALOG, ['drum', 'hook']);
    assert.ok(!r.error, JSON.stringify(r));
    return {...m, ropes: [{id: 'r1', around: r.around, lengthLdu: r.lengthLdu}]};
};

test('a rope tied from a drum to a hook: taut, through LDraw and back, gone with its hook', () => {
    const r = ropeTie(winch(), CATALOG, ['drum', 'hook']);
    const pts = ropePoints(winch(), CATALOG, ['drum', 'hook']);
    assert.deepEqual(pts[0], [50, 0, 0], 'from the drum\'s centre');
    assert.ok(pts[1][1] > 150 && pts[1][1] < 200, `to the brick's top: ${pts[1]}`);
    assert.ok(Math.abs(r.lengthLdu - Math.hypot(...pts[1].map((v, i) => v - pts[0][i]))) < 0.1);
    assert.equal(ropeTie(winch(), CATALOG, ['hook', 'drum']).error, 'drumNotRound', 'a brick is no drum');
    assert.equal(ropeTie(winch(), CATALOG, ['drum']).error, 'needTwo');
    const model = tied();
    assert.deepEqual(validatePlacedModel(model, CATALOG), []);
    // Hung on the rope, the hook is held: not a loose part (it is, without the rope).
    assert.ok(compile(winch(), CATALOG, {version: 2}).diagnostics.some(d => d.code === 'loose-part'));
    assert.ok(!compile(model, CATALOG, {version: 2}).diagnostics.some(d => d.code === 'loose-part'), 'the rope holds the hook');
    const text = serializeModel(model);
    assert.match(text, /^0 !BW ROPE r1 [\d.]+ drum hook\r?$/m);
    assert.deepEqual(parseModel(text).model.ropes, model.ropes);
    const ed = createEditor({model: winch(), catalog: CATALOG});
    ed.apply({type: 'addRope', around: ['drum', 'hook'], lengthLdu: r.lengthLdu});
    ed.apply({type: 'delete', id: 'hook'});
    assert.equal(ed.model.ropes, undefined);
    ed.undo();
    assert.equal(ed.model.ropes.length, 1);
});

/** Runs the winch: the frame clamped, the drum's hinge given `cmd` (or left free); returns the hook's drop and the drum's turn. */
const run = async (cmd, seconds = 1.5) => {
    const mech = compile(tied(), CATALOG, {version: 2, ground: false});
    const rope = mech.couplings.find(c => c.kind === 'rope');
    assert.ok(rope && rope.drumJoint, JSON.stringify(mech.couplings));
    mech.bodies.find(b => b.parts.includes('frame')).motion = 'static';
    const hinge = mech.joints.find(j => j.id === rope.drumJoint);
    if (cmd) {
        const bench = compile(json('test/fixtures/bw-sim/gears/8-24.json'), CATALOG, {version: 2});
        hinge.motor = {...bench.joints.find(j => j.motor).motor};
        mech.actuators = [{...bench.actuators[0], joint: hinge.id}];
    }
    const J = await loadJolt();
    const core = createPhysicsCore(J, mech, {stepHz: HZ});
    const hook = mech.bodies.find(b => b.parts.includes('hook')).id;
    for (let i = 0; i < 0.3 * HZ; i++) core.step(1 / HZ); // the rope takes the weight
    const y0 = core.bodyPose(hook).position[1];
    const a0 = core.jointState(hinge.id).angle;
    if (cmd) core.setMotor(hinge.id, cmd);
    for (let i = 0; i < seconds * HZ; i++) core.step(1 / HZ);
    const out = {rise: core.bodyPose(hook).position[1] - y0, wound: rope.drumSign * (core.jointState(hinge.id).angle - a0), r: rope.radiusM,
        state: core.ropeState()[0]};
    const [reading] = createMeasurementReader({core, mechanism: mech, model: tied()}).read([
        {id: 'rope-load', kind: 'tension', label: 'Hook load', rope: rope.id, binding: ropeBinding(rope), visible: true}
    ]);
    assert.ok(reading.available, reading.reason);
    assert.equal(reading.value, out.state.tension, 'the overlay reports the actual native constraint tension');
    assert.ok(reading.points.every(p => p.every(Number.isFinite)));
    core.destroy();
    return out;
};

test('a motor holding the drum holds the hook; turning it winds the hook up or lets it down by r·Δθ', async t => {
    const held = await run({mode: 'velocity', radPerSec: 0});
    assert.ok(Math.abs(held.rise) < 0.001, `held: moved ${(held.rise * 1000).toFixed(2)} mm`);
    t.diagnostic(`held: ${(held.rise * 1000).toFixed(3)} mm, tension ${held.state.tension.toFixed(3)} N`);
    assert.ok(held.state.tension > 0.01, `the rope carries the brick: ${held.state.tension.toFixed(3)} N`);
    for (const radPerSec of [6, -6]) {
        const r = await run({mode: 'velocity', radPerSec});
        t.diagnostic(`${radPerSec} rad/s: wound ${r.wound.toFixed(2)} rad, rose ${(r.rise * 1000).toFixed(2)} mm vs r·θ ${(r.r * r.wound * 1000).toFixed(2)} mm`);
        assert.ok(Math.abs(r.wound) > 5, `the drum turned ${r.wound.toFixed(2)} rad`);
        assert.ok(Math.abs(r.rise - r.r * r.wound) < Math.max(0.002, Math.abs(r.r * r.wound) * 0.1),
            `${radPerSec > 0 ? '+' : '−'}: the hook rose ${(r.rise * 1000).toFixed(1)} mm for ${(r.r * r.wound * 1000).toFixed(1)} mm of rope wound`);
    }
});

test('a free drum: the hanging weight turns it and the hook sinks by the rope it pays out', async t => {
    const r = await run(null, 0.8);
    t.diagnostic(`free: sank ${(r.rise * 1000).toFixed(2)} mm, r·θ ${(r.r * r.wound * 1000).toFixed(2)} mm`);
    assert.ok(r.rise < -0.003, `the hook sank ${(r.rise * 1000).toFixed(1)} mm`);
    assert.ok(Math.abs(r.rise - r.r * r.wound) < Math.max(0.002, Math.abs(r.rise) * 0.15), `by the rope paid out: ${(r.r * r.wound * 1000).toFixed(1)} mm`);
});


test('rope construction never reads destroyed settings and observes the retained native impulse', () => {
    const dead=new WeakSet();
    class Vector {
        constructor(x=0,y=0,z=0){this.v=[x,y,z];}
        GetX(){return this.v[0];} GetY(){return this.v[1];} GetZ(){return this.v[2];} GetW(){return 1;}
        Set(...v){this.v=v;}
    }
    const native={GetMaxDistance:()=>.1,GetTotalLambdaPosition:()=>.001,GetLastVelocityImpulse:()=>.002};
    class Settings {
        set mMaxDistance(v){this.max=v;}
        get mMaxDistance(){assert.ok(!dead.has(this),'settings have been destroyed');return this.max;}
        Create(){return native;}
    }
    const J={DistanceConstraintSettings:Settings,DistanceConstraint:class{},RVec3:Vector,Vec3:Vector,
        castObject:x=>x,destroy:x=>dead.add(x)};
    const core=createRopes({J,couplings:[{points:[{body:'frame',local:[0,0,0]}],hook:{body:'load',local:[0,0,0]},lengthM:.1,radiusM:.0028,drumJoint:null}],
        hingeMap:new Map(),jointMap:new Map(),bodyIdOf:id=>id,bodyOf:id=>id,
        bodyInterface:{GetPosition:id=>new Vector(0,id==='load'?-.1:0,0),GetRotation:()=>new Vector()},
        physicsSystem:{AddConstraint:c=>assert.equal(c,native)},allConstraints:[],dt:.005});
    assert.deepEqual(core.state(),[{free:.1,tension:.4}]);
    core.destroy();
});

test('a hoist stop is optional, binds by rope id, and survives edits and LDraw round trips', () => {
    const model = tied();
    const text = serializeModel(model);
    const stop = '0 !BW HOIST_STOP r1 80';
    assert.doesNotMatch(text,/HOIST_STOP/);
    const parsed = parseModel(stop+'\n'+text);
    assert.deepEqual(parsed.refusals,[]);
    const ed = createEditor({model:parsed.model, catalog:CATALOG});
    assert.equal(ed.model.ropes[0].minFreeLdu,80);
    const rope = compile(ed.model,CATALOG,{version:2}).couplings.find(c => c.kind === 'rope');
    assert.equal(rope.minFreeM,0.032);
    for (const bad of ['r1 NaN','r1 Infinity','r1 0','r1 -10','r1 4.99','r1 500','r1 8 trailing','r2 8','r1 40\n'+stop]) {
        assert.ok(parseModel(text+'\n0 !BW HOIST_STOP '+bad).refusals.some(e => e.code === 'bad-hoist-stop'),bad);
    }
    const change = minFreeLdu => ed.apply({type:'setHoistStop',id:'r1',minFreeLdu});
    for (const bad of [NaN,Infinity,-Infinity,0,4.99,model.ropes[0].lengthLdu]) {
        assert.throws(() => change(bad),/bad hoist stop/);
        assert.ok(validatePlacedModel({...model,ropes:[{...model.ropes[0], minFreeLdu:bad}]},CATALOG)
            .some(issue => issue.includes('minFreeLdu')));
    }
    assert.equal(ed.canUndo,false);
    change(95);
    assert.match(serializeModel(ed.model),/^0 !BW HOIST_STOP r1 95$/m);
    change(null);
    assert.deepEqual(ed.model.ropes,model.ropes);
    ed.undo();
    assert.equal(ed.model.ropes[0].minFreeLdu,95);
    ed.undo();
    assert.equal(ed.model.ropes[0].minFreeLdu,80);
    ed.redo();
    assert.equal(parseModel(serializeModel(ed.model)).model.ropes[0].minFreeLdu,95);
});

test('direct winch stops winding, allows reverse, and follows both motor command modes', async () => {
    const J = await loadJolt();
    for (const mode of ['velocity','position']) {
        const model = tied();
        model.ropes[0].minFreeLdu = 100;
        const m = compile(model,CATALOG,{version:2,ground:false});
        const rope=m.couplings.find(c => c.kind==='rope');
        m.bodies.find(b=>b.parts.includes('frame')).motion='static';
        const bench=compile(json('test/fixtures/bw-sim/gears/8-24.json'),CATALOG,{version:2});
        const hinge=m.joints.find(j => j.id===rope.drumJoint);
        hinge.motor={...bench.joints.find(j=>j.motor).motor};
        m.actuators=[{...bench.actuators[0],joint:hinge.id}];
        const core=createPhysicsCore(J,m,{stepHz:HZ});
        try {
            const drive = sign => core.setMotor(hinge.id,mode==='velocity' ?
                {mode,radPerSec:sign*rope.drumSign*6} : {mode,rad:sign*rope.drumSign*30,radPerSec:6});
            drive(1);
            core.step(3);
            const held=core.ropeState()[0].free;
            assert.ok(Math.abs(held-0.04)<0.001,mode+' held at '+held);
            drive(-1);
            core.step(0.7);
            assert.ok(core.ropeState()[0].free > held+0.009,mode+' releases for payout');
        } finally {core.destroy();}
    }
});
