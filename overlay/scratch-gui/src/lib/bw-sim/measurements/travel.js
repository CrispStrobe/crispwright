// SPDX-License-Identifier: BSD-3-Clause
// Review the saved poses only. All lengths in this module are in metres.
// Between samples the origin moves linearly and orientation follows the short arc.
import {collidersOf, primitivesOverlap} from '../editor/overlap.js';
import {vecSub, vecDot, vecLen, vecCross, vecScale, quatNormalize} from '../mech/vec.js';

export const rotationMatrix = ([x,y,z,w]) => [
    1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w),
    2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w),
    2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)
];
const pose = (snapshot, id) => {
    const n = snapshot.bodyIds.indexOf(id)*7;
    if (n < 0) throw new Error('Missing replay body ' + id);
    const p = Array.from(snapshot.bodies.subarray(n,n+7));
    if (p.length !== 7 || !p.every(Number.isFinite) || Math.hypot(...p.slice(3)) < 0.99) throw new Error('Invalid pose');
    return {position:p.slice(0,3), rotation:quatNormalize(p.slice(3))};
};
const path = (a,b) => {
    const dot = a.rotation.reduce((s,n,i) => s+n*b.rotation[i],0);
    const theta = Math.acos(Math.min(1,Math.abs(dot)));
    return {
        angle:2*theta, travel:vecSub(b.position,a.position),
        at: t => {
            const blend = u => theta < 1e-8 ? u : Math.sin(theta*u)/Math.sin(theta);
            const left = blend(1-t), right = (dot < 0 ? -1 : 1)*blend(t);
            return {position:a.position.map((x,i) => x + (b.position[i]-x)*t),
                rotation:quatNormalize(a.rotation.map((x,i) => left*x + right*b.rotation[i]))};
        }
    };
};
export const previewPose = (a,b,t) => {
    const bodies = new Float32Array(a.bodies.length);
    a.bodyIds.forEach((id,i) => {
        const p = path(pose(a,id),pose(b,id)).at(t);
        bodies.set(p.position,i*7);
        bodies.set(p.rotation,i*7+3);
    });
    return {bodyIds:a.bodyIds,bodies};
};

const allowed = (mechanism,a,b) => {
    const local = mechanism.noCollideParts?.find(([x,y]) => (x === a && y === b) || (x === b && y === a));
    if (local) {
        const [first,,parts,mode] = local;
        return (i,j) => parts.some(([u,v]) => first === a ? u === i && v === j : u === j && v === i) === (mode === 'collide');
    }
    const blocked = mechanism.noCollide?.some(([x,y]) => (x === a && y === b) || (x === b && y === a));
    return () => !blocked;
};
const reach = c => vecLen(c.position || [0,0,0]) +
    (c.halfExtents ? vecLen(c.halfExtents) : Math.hypot(c.radius,c.halfHeight || 0));
const axes = c => c.axes || (c.axis ? [c.axis] : []);
const extent = (c,n) => {
    if (c.axes) return c.axes.reduce((s,x,i) => s+Math.abs(vecDot(x,n))*c.halfExtents[i],0);
    if (!c.axis) return c.radius;
    const k = Math.min(1,Math.abs(vecDot(c.axis,n)));
    return c.halfHeight*k+c.radius*Math.sqrt(1-k*k);
};
// Any separating direction proves a lower bound. Missing a direction causes
// subdivision or uncertainty, never a clearance certificate.
const separated = (a,b,margin) => {
    const delta = vecSub(a.centre,b.centre), x = axes(a), y = axes(b);
    const test = direction => {
        const size = vecLen(direction);
        if (size < 1e-12) return false;
        const n = vecScale(direction,1/size);
        return Math.abs(vecDot(delta,n))-extent(a,n)-extent(b,n) > margin+1e-9;
    };
    return test(delta) || x.some(test) || y.some(test) || x.some(u => y.some(v => test(vecCross(u,v))));
};
const placed = (route,t,body) => {
    const p = route.at(t);
    return collidersOf({...p,rotation:rotationMatrix(p.rotation)},body);
};

// Generator so the viewer can yield to input. A hit is an observed proxy
// overlap, possibly at an interpolated pose. Oblique cylinders are conservative.
export function* reviewTravel (mechanism,frames,first,second,{budget=50000,tolerance=0.0002}={}) {
    const [a,b] = [first,second].map(id => mechanism.bodies.find(body => body.id === id));
    if (!a || !b || a === b || !frames.length || !Number.isInteger(budget) || budget <= 0 ||
        !Number.isFinite(tolerance) || tolerance < 0) throw new Error('Invalid travel request');
    const permit = allowed(mechanism,first,second);
    const pairs = [];
    let probes = 0, unresolved = 0, work = 0;
    for (const [i,x] of a.colliders.entries()) for (const [j,y] of b.colliders.entries()) {
        if (++work > budget) return {probes,unresolved:1,exhausted:true};
        if (!(work % 512)) yield;
        if (permit(x.part,y.part)) pairs.push({i,j,r:reach(x),s:reach(y),parts:[x.part,y.part].filter(Boolean)});
    }
    if (!pairs.length) return {excluded:true,probes,unresolved};
    for (let k=0; k<frames.length; k++) {
        const start = frames[Math.max(0,k-1)], end = frames[k];
        const route = id => path(pose(start.snapshot,id),pose(end.snapshot,id));
        const l = route(first), r = route(second);
        const relative = vecLen(vecSub(l.travel,r.travel));
        // Depth-first in time. Keep a witnessed overlap as the upper bound
        // while checking the earlier half for another part or earlier contact.
        let hit;
        const stack = k ? [[1,1,pairs],[0,1,pairs]] : [[0,0,pairs]];
        while (stack.length) {
            const [lo,hi,active] = stack.pop(), t = (lo+hi)/2, half = (hi-lo)/2;
            if (hit && lo >= hit.fraction) continue;
            const left = placed(l,t,a), right = placed(r,t,b), split = [];
            for (const pair of active) {
                if (probes >= budget) return {probes,unresolved:unresolved+1,exhausted:true,hit};
                if (!(++probes % 256)) yield;
                const x = left[pair.i], y = right[pair.j];
                const travel = half*(relative+l.angle*pair.r+r.angle*pair.s);
                if (separated(x,y,travel-tolerance)) continue;
                if (primitivesOverlap(x,y,tolerance)) {
                    hit = {index:Math.max(0,k-1),fraction:t,
                        time:start.t+t*(end.t-start.t),parts:pair.parts};
                    if (travel >= 0.00001 && half >= 1/4096) split.push(pair);
                    continue;
                }
                if (!half) continue;
                if (travel < 0.00001 || half < 1/4096) unresolved++;
                else split.push(pair);
            }
            if (split.length) stack.push([t,hi,split],[lo,t,split]);
        }
        if (hit) return {probes,unresolved,hit};
    }
    return {probes,unresolved};
}
