// SPDX-License-Identifier: BSD-3-Clause
// ROBOT-MATS floors: the 'obstacle-slalom' and 'mission-cargo' world mats (bw-sim/world/mats.js) are the
// Robot Lab challenge mats of the same ids (lib/robot-challenge-mats.js) as 3D floors: the gates and zones
// painted where the challenge mat has them, the obstacles standing as static bodies at the same places,
// one world challenge each. Geometry only (compile, colorAt, the judges): no Jolt, so it runs in the unit shards.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createMat, MATS} from '../overlay/scratch-gui/src/lib/bw-sim/world/mats.js';
import {placeOnStart, driveAnchor} from '../overlay/scratch-gui/src/lib/bw-sim/world/place.js';
import {compile} from '../overlay/scratch-gui/src/lib/bw-sim/mech/compile.js';
import {challengesFor, createChallengeRun} from '../overlay/scratch-gui/src/lib/bw-sim/world/challenges.js';
import {getChallengeMat} from '../overlay/scratch-gui/src/lib/robot-challenge-mats.js';
import {worldToMatPlane} from '../overlay/scratch-gui/src/lib/robot-mat-telemetry.js';

const json = p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
const CATALOG = new Map(json('overlay/scratch-gui/src/lib/bw-sim/part-meta/parts.json').parts.map(p => [p.part, p]));
const MODEL = json('test/fixtures/bw-sim/driving-base.json');
const robotAt = ([x, z], half = 0.05) => [[x - half, z - half], [x + half, z - half], [x - half, z + half], [x + half, z + half]];
/** World metres of a plane point (mm). */
const world = (px, py) => [(px - 600) / 1000, (400 - py) / 1000];
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);

test('both mats are listed, sized like the challenge mat, and start where it starts', () => {
    for (const id of ['obstacle-slalom', 'mission-cargo']) {
        const entry = MATS.find(m => m.id === id);
        assert.ok(entry?.title.en && entry.title.de, `${id}: both titles`);
        const mat = createMat(id), challenge = getChallengeMat(id);
        assert.deepEqual(mat.sizeM.map(m => Math.round(m * 1000)), [challenge.dimensions.width, challenge.dimensions.height]);
        const start = worldToMatPlane(id, mat.startPose.x, mat.startPose.z);
        assert.deepEqual(start, {x: challenge.startPose.x, y: challenge.startPose.y}, `${id}: start`);
        assert.equal(mat.startPose.heading, 0, 'heading +x like the mat');
        assert.equal(mat.colorAt(mat.startPose.x, mat.startPose.z).color, 10, 'the start is on white');
    }
    assert.equal(challengesFor('obstacle-slalom').map(c => c.id).join(), 'slalom-run');
    assert.equal(challengesFor('mission-cargo').map(c => c.id).join(), 'cargo-run');
});

test('the obstacles are static boxes standing where the challenge mat draws them', () => {
    for (const id of ['obstacle-slalom', 'mission-cargo']) {
        const mat = createMat(id), challenge = getChallengeMat(id);
        assert.equal(mat.obstacles.length, challenge.obstacles.length, id);
        for (const o of challenge.obstacles) {
            const body = mat.obstacles.find(b => b.id === o.id.replace(/^obs-/, ''));
            assert.ok(body, `${id}: body for ${o.id}`);
            assert.equal(body.shape, 'box');
            const [x, , z] = body.position;
            const [sx, , sz] = body.size;
            const plane = worldToMatPlane(id, x, z);
            if (o.type === 'circle') {
                near(plane.x, o.cx, 1, `${o.id} x`); near(plane.y, o.cy, 1, `${o.id} y`);
                // The world has boxes only: a pylon is the square of the circle's area.
                near(sx * sz, Math.PI * (o.r / 1000) ** 2, 1e-4, `${o.id} area`);
            } else {
                near(plane.x, o.x + o.width / 2, 1, `${o.id} x`); near(plane.y, o.y + o.height / 2, 1, `${o.id} y`);
                near(sx * 1000, o.width, 1, `${o.id} width`); near(sz * 1000, o.height, 1, `${o.id} depth`);
            }
            assert.ok(body.position[1] === 0 && body.size[1] > 0, 'stands on the floor');
        }
    }
});

test('gates and zones are painted where the challenge mat has them', () => {
    const slalom = createMat('obstacle-slalom'), sc = getChallengeMat('obstacle-slalom');
    for (const g of sc.gates) {
        const [x, z] = world(g.x, g.y);
        assert.equal(slalom.colorAt(x + (g.radius - 3) / 1000, z).color, 3, `${g.id} ring is blue`);
        assert.equal(slalom.colorAt(x, z).color, 10, `${g.id} centre is open floor`);
        assert.equal(slalom.colorAt(x + (g.radius + 20) / 1000, z).color, 10, `${g.id} outside the ring`);
    }
    const [gx, gz] = world(sc.goalZone.cx, sc.goalZone.cy);
    assert.equal(slalom.colorAt(gx, gz).color, 6, 'goal zone is green');
    assert.equal(slalom.colorAt(gx - 0.07, gz).color, 10, 'just outside the goal zone');

    const cargo = createMat('mission-cargo'), cc = getChallengeMat('mission-cargo');
    const colours = {pickup: 7, 'delivery-a': 3, 'delivery-b': 6, parking: 9};
    for (const z of cc.zones) {
        const [cx, cz] = world(z.cx, z.cy);
        assert.equal(cargo.colorAt(cx, cz).color, colours[z.id], `${z.id} colour`);
        assert.equal(cargo.colorAt(...world(z.x + 2, z.y + 2)).color, colours[z.id], `${z.id} corner inside`);
        assert.equal(cargo.colorAt(...world(z.x - 4, z.y - 4)).color, 10, `${z.id} corner outside`);
    }

    // paint agrees with colorAt
    for (const mat of [slalom, cargo]) {
        const pxPerM = 100, width = 160, height = 120;
        const img = {width, height, data: new Uint8ClampedArray(width * height * 4)};
        mat.paint(img, pxPerM);
        for (let y = 0; y < height; y += 7) {
            for (let x = 0; x < width; x += 5) {
                const c = mat.colorAt((x - width / 2 + 0.5) / pxPerM, (y - height / 2 + 0.5) / pxPerM);
                assert.equal(img.data[(y * width + x) * 4], Math.min(255, Math.round(c.rgb[0] / 4)), `${mat.id} ${x},${y}`);
                assert.equal(img.data[(y * width + x) * 4 + 3], 255);
            }
        }
    }
});

test('compiled with the mat, the obstacles are static world bodies and the S1 base clears them at the start', () => {
    for (const id of ['obstacle-slalom', 'mission-cargo']) {
        const mat = createMat(id);
        const placed = placeOnStart(MODEL, mat.startPose, driveAnchor(MODEL, CATALOG));
        const mech = compile(placed, CATALOG, {obstacles: mat.obstacles});
        assert.deepEqual(mech.diagnostics.filter(d => d.severity === 'error'), [], id);
        const bodies = mech.bodies.filter(b => b.id.startsWith('obstacle:'));
        assert.deepEqual(bodies.map(b => b.id).sort(), mat.obstacles.map(o => `obstacle:${o.id}`).sort());
        for (const b of bodies) assert.equal(b.motion, 'static', b.id);
    }
});

// ---- the world challenges ----
const play = (id, points, {touching = () => ({}), step = 0.1} = {}) => {
    const run = createChallengeRun(id);
    let out = run.result, last = 0;
    for (const [tS, p] of points) {
        for (let t = last + step; t <= tS + 1e-9 && out.status === 'running'; t += step) out = run.step({tS: Math.round(t * 1000) / 1000, points: robotAt(p), touching: touching(t)});
        last = tS;
    }
    return out;
};

test('slalom-run: the four gates in order, then the goal zone; out of order, short, or touching an obstacle is not done', () => {
    const sc = getChallengeMat('obstacle-slalom');
    const gates = sc.gates.map(g => world(g.x, g.y));
    const goal = world(sc.goalZone.cx, sc.goalZone.cy);
    const route = [[0, world(110, 400)], ...gates.map((g, i) => [(i + 1) * 5, g]), [25, goal]];
    const done = play('slalom-run', route);
    assert.equal(done.status, 'done');
    // The scripted robot jumps from gate to gate: done on the first sample after it stands in the goal zone.
    assert.deepEqual([done.value, done.stars], [20.1, 3]);
    assert.equal(play('slalom-run', [[0, world(110, 400)], [10, gates[1]], [20, gates[0]], [30, goal]], {step: 0.1}).status, 'running', 'gate 2 before gate 1 does not count');
    assert.equal(play('slalom-run', [[0, world(110, 400)], [10, goal]]).status, 'running', 'the goal zone alone is not enough');
    const hit = play('slalom-run', route, {touching: t => ({'barrier-b': t > 7})});
    assert.deepEqual([hit.status, hit.why], ['failed', 'hitObstacle']);
    assert.equal(play('slalom-run', [[0, world(110, 400)], [200, world(110, 400)]]).why, 'timeUp');
});

test('cargo-run: pickup, both pads, then the bay; the bay or a pad first does not count; the divider fails the run', () => {
    const cc = getChallengeMat('mission-cargo');
    const at = id => { const z = cc.zones.find(zone => zone.id === id); return world(z.cx, z.cy); };
    const start = world(130, 660);
    const full = [[0, start], [10, at('pickup')], [20, at('delivery-a')], [30, at('delivery-b')], [40, at('parking')]];
    const done = play('cargo-run', full);
    assert.deepEqual([done.status, done.value, done.stars], ['done', 30.1, 3]);
    assert.equal(play('cargo-run', [[0, start], [10, at('delivery-a')], [20, at('delivery-b')], [30, at('parking')]]).status, 'running', 'no cargo picked up');
    assert.equal(play('cargo-run', [[0, start], [10, at('pickup')], [20, at('delivery-a')], [30, at('parking')]]).status, 'running', 'one pad only');
    const orderFree = play('cargo-run', [[0, start], [10, at('pickup')], [20, at('delivery-b')], [30, at('delivery-a')], [40, at('parking')]]);
    assert.equal(orderFree.status, 'done', 'the pads in either order');
    const hit = play('cargo-run', full, {touching: t => ({'crate-divider': t > 15})});
    assert.deepEqual([hit.status, hit.why], ['failed', 'hitObstacle']);
    const partial = play('cargo-run', [[0, start], [10, at('pickup')], [20, at('delivery-a')]]);
    assert.equal(partial.status, 'running');
    assert.equal(partial.progress, 0.5);
});
