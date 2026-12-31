// SPDX-License-Identifier: BSD-3-Clause
// Review the saved poses only. All lengths in this module are in metres.
// Between samples the origin moves linearly and orientation follows the short arc.
import {BOX_OVERLAP_EPSILON, collidersOf, primitivesOverlap, projectionRadius, roundSeparation} from '../editor/overlap.js';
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
    // The dot can round to ±1 while an offset part still moves several
    // nanometres. Measure the chord to the nearer quaternion instead.
    const sign = dot < 0 ? -1 : 1;
    const chord2 = a.rotation.reduce((s,n,i) => s+(n-sign*b.rotation[i])**2,0);
    const theta = 2*Math.asin(Math.sqrt(chord2)/2);
    return {
        angle:2*theta, travel:vecSub(b.position,a.position),
        positionScale:() => Math.max(vecLen(a.position),vecLen(b.position)),
        at: t => {
            const blend = u => theta < 1e-8 ? u : Math.sin(theta*u)/Math.sin(theta);
            const left = blend(1-t), right = sign*blend(t);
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
    (c.shape === 'sphere' ? 0 : c.halfExtents ? vecLen(c.halfExtents) : Math.hypot(c.radius,c.halfHeight || 0));
const axes = c => c.axes || (c.axis ? [c.axis] : []);
// Any separating direction proves a lower bound. Missing a direction causes
// subdivision or uncertainty, never a clearance certificate.
const separated = (a,b,translation,half,angular,tolerance,turnA,turnB,roundoff) => {
    const delta = vecSub(a.centre,b.centre), x = axes(a), y = axes(b);
    // Perpendicular shafts lose half the allowance from each radius,
    // never from their flat ends. Account for a turn into that case.
    // The projected reduction cannot exceed the ordinary full allowance.
    const crossed = a.axis && b.axis && Math.abs(vecDot(a.axis,b.axis)) <= 1e-9 + half*(turnA+turnB);
    const disk = (axis,n) => Math.sqrt(Math.max(0,1-vecDot(axis,n)**2));
    const test = direction => {
        const size = vecLen(direction);
        if (size < 1e-12) return false;
        const n = vecScale(direction,1/size);
        // Motion parallel to a separating plane cannot close the gap.
        const motion = half*(Math.abs(vecDot(translation,n))+angular);
        const allowance = crossed ? tolerance*(disk(a.axis,n)+disk(b.axis,n))/2 : tolerance;
        const gap = Math.abs(vecDot(delta,n))-projectionRadius(a,n)-projectionRadius(b,n);
        // A nonturning box face remains an axis of the overlap test over
        // the entire span. Compare against that test's actual threshold,
        // leaving room for the other box's motion and floating-point error.
        if (roundoff && ((turnA === 0 && a.axes?.includes(direction)) || (turnB === 0 && b.axes?.includes(direction)))) {
            return gap+tolerance+BOX_OVERLAP_EPSILON > motion+roundoff;
        }
        const slide = motion === 0 && (a.axes?.includes(direction) || b.axes?.includes(direction));
        return gap+allowance > motion+(slide ? -0.5e-9 : 1e-9);
    };
    return test(delta) || x.some(test) || y.some(test) || x.some(u => y.some(v => test(vecCross(u,v)))) ||
        roundSeparation(a,b,test);
};
const placed = (route,t,body) => {
    const p = route.at(t);
    const transform = {position:p.position,rotation:rotationMatrix(p.rotation)};
    // A surviving pair often refers to just one part on a large frame.
    const cache = [];
    return i => {
        if (!cache[i]) cache[i] = collidersOf(transform,{colliders:[body.colliders[i]]})[0];
        return cache[i];
    };
};

// Sweep eight intervals per leaf, then combine adjacent leaves. Each node
// holds one box per collider. Only a disjoint pair of boxes can skip a span.
// For a point at radius r, the second derivative of the rotated point on a
// unit interval is bounded by r θ². Linear interpolation therefore misses
// each coordinate by at most r θ²/8. This encloses the *arc*, even when the
// endpoints are clear. Translation is linear and needs no extra padding.
const BLOCK = 8;
const coordinates = [[1,0,0],[0,1,0],[0,0,1]];
function* sweepBounds (body,frames,cache) {
    if (cache.has(body)) return cache.get(body);
    const count = body.colliders.length, stride = count*6;
    const leaves = 2 ** Math.ceil(Math.log2(Math.ceil(frames.length/BLOCK)));
    const bounds = new Float64Array(2*leaves*stride).fill(Infinity);
    const radii = body.colliders.map(reach);
    let last, previous, work = 0;
    for (let k=0; k<frames.length; k++) {
        const p = pose(frames[k].snapshot,body.id);
        const angle = last ? path(last,p).angle : 0;
        const placed = collidersOf({position:p.position,rotation:rotationMatrix(p.rotation)},body);
        const start = (leaves + Math.floor(k/BLOCK))*stride;
        const current = new Float64Array(stride);
        for (let i=0; i<count; i++) {
            if (!(++work % 256)) yield;
            const pad = radii[i]*angle*angle/8 + 1e-9;
            const c = placed[i];
            // Store minimum and negated maximum so unions use a minimum everywhere.
            for (let j=0; j<3; j++) {
                const r = projectionRadius(c,coordinates[j]), n = i*6+2*j;
                current[n] = c.centre[j]-r;
                current[n+1] = -c.centre[j]-r;
            }
            for (let j=i*6; j<(i+1)*6; j++) {
                const edge = previous ? Math.min(current[j],previous[j]) : current[j];
                bounds[start+j] = Math.min(bounds[start+j],edge-pad);
            }
        }
        last = p;
        previous = current;
    }
    for (let parent=leaves-1; parent>0; parent--) {
        const left = 2*parent*stride;
        for (let i=0; i<stride; i++) {
            if (!(++work % 4096)) yield;
            bounds[parent*stride+i] = Math.min(bounds[left+i],bounds[left+stride+i]);
        }
    }
    const result = {bounds,stride,leaves};
    cache.set(body,result);
    return result;
}
const boxesMeet = (a,b,node,pair) => {
    const x = node*a.stride + 6*pair.i, y = node*b.stride + 6*pair.j;
    for (let i=0; i<6; i+=2) {
        if (a.bounds[x+i]+b.bounds[y+i+1] > -pair.sweepTolerance ||
            b.bounds[y+i]+a.bounds[x+i+1] > -pair.sweepTolerance) return false;
    }
    return true;
};

// Generator so the viewer can yield to input. A hit is an observed proxy
// overlap, possibly at an interpolated pose. Oblique cylinders are conservative.
export function* reviewTravel (mechanism,frames,first,second,options) {
    const pair = yield* checkPair(mechanism,frames,first,second,new Map(),options);
    return withSamplingWarning(pair,first,second,turns(mechanism,frames));
}

// The shortest quaternion arc can hide whole revolutions. An unwrapped
// hinge change of half a turn or more makes the relative path ambiguous.
// Count it once per interval, without inferring which end of the joint moved.
const turns = (mechanism,frames) => {
    const intervals = new Map();
    for (const [j,joint] of (mechanism.joints || []).entries()) {
        if (joint.type !== 'hinge') continue;
        for (let k=1; k<frames.length; k++) {
            const a = frames[k-1].joints, b = frames[k].joints;
            if (!a && !b) continue;
            const delta = b?.[2*j] - a?.[2*j];
            if (!Number.isFinite(delta)) throw new Error('Invalid replay joint');
            if (Math.abs(delta) < Math.PI-1e-6) continue;
            for (const id of [joint.body1,joint.body2]) {
                if (!intervals.has(id)) intervals.set(id,new Set());
                intervals.get(id).add(k);
            }
        }
    }
    return intervals;
};
const withSamplingWarning = (pair,a,b,intervals) => {
    if (pair.excluded || (!intervals.has(a) && !intervals.has(b))) return pair;
    const ambiguous = new Set([...(intervals.get(a) || []),...(intervals.get(b) || [])]).size;
    // The short arc can still witness a contact, but cannot bound its onset.
    if (pair.hit) delete pair.hit.earliestPossibleTime;
    return {...pair,ambiguous,unresolved:pair.unresolved+ambiguous};
}

const MAX_SAMPLES = 1000000;

// Recorders can discard poses as soon as a scan would exceed the same
// collider budget. Keep counting frames and reporting incomplete coverage.
export function robotTravelBudget (mechanism) {
    const bodies = mechanism.bodies;
    const moving = bodies.filter(b => b.motion === 'dynamic').length;
    const total = moving*(bodies.length-moving) + moving*(moving-1)/2;
    const colliders = bodies.reduce((n,b) => n+b.colliders.length,0);
    return {total, maxFrames:Math.floor(MAX_SAMPLES/colliders),
        incomplete:() => ({total,checked:0,excluded:0,probes:0,unresolved:total,exhausted:true,findings:[]})};
}

// Each run owns its cache. A new recording, even with the same bodies,
// cannot reuse an old bound. Only static/static pairs are omitted.
export function* reviewRobotTravel (mechanism,frames,{maxPairs=4096,...options}={}) {
    if (!frames.length || !Number.isInteger(maxPairs) || maxPairs < 1) throw new Error('Invalid robot review');
    const bodies = mechanism.bodies, cache = new Map(), findings = [];
    const {total,maxFrames,incomplete} = robotTravelBudget(mechanism);
    if (frames.length > maxFrames) return incomplete();
    let checked = 0, excluded = 0, probes = 0, unresolved = 0, exhausted = false;
    const result = () => {
        findings.sort((x,y) => (x.hit?.time ?? Infinity) - (y.hit?.time ?? Infinity));
        return {total,checked,excluded,probes,unresolved,exhausted,findings};
    };
    const intervals = turns(mechanism,frames);
    for (let i=0; i<bodies.length; i++) for (let j=0; j<i; j++) {
        const a = bodies[i], b = bodies[j];
        if (a.motion !== 'dynamic' && b.motion !== 'dynamic') continue;
        if (checked >= maxPairs || probes >= 2000000) {
            return {...result(),exhausted:true,unresolved:unresolved+total-checked};
        }
        const first = a.motion === 'dynamic' ? a.id : b.id;
        const second = first === a.id ? b.id : a.id;
        const checkedPair = yield* checkPair(mechanism,frames,first,second,cache,options);
        const pair = withSamplingWarning(checkedPair,first,second,intervals);
        checked++;
        if (pair.excluded) excluded++;
        probes += pair.probes;
        unresolved += pair.unresolved;
        if (pair.exhausted) exhausted = true;
        if (pair.hit || pair.unresolved) findings.push({first,second,...pair});
        yield {checked,total};
    }
    return result();
}

// A tiny distance can still cover most of a frame when a foot settles.
// Refine in time. Keep a conservative lower bound across *all* colliders.
const LEAF = 1/4096;
const MAX_BRACKET = 4*LEAF;
// World coordinates enter only through two linear interpolations, the
// addition of local offsets and the centre difference. Allow 16 epsilons
// on those inputs. The longer chain of quaternion, matrix and projection
// operations acts on local geometry, independent of the world origin.
const boxRoundoff = (scale,r,s) => Number.EPSILON*(16*scale+256*(1+r+s));
function* checkPair (mechanism,frames,first,second,cache,{budget=50000,tolerance=0.0002}={}) {
    const [a,b] = [first,second].map(id => mechanism.bodies.find(body => body.id === id));
    if (!a || !b || a === b || !frames.length || !Number.isInteger(budget) || budget <= 0 ||
        !Number.isFinite(tolerance) || tolerance < 0) throw new Error('Invalid travel request');
    const permit = allowed(mechanism,first,second);
    const pairs = [];
    let probes = 0, unresolved = 0, work = 0;
    for (const [i,x] of a.colliders.entries()) for (const [j,y] of b.colliders.entries()) {
        if (++work > budget) return {probes,unresolved:1,exhausted:true};
        if (!(work % 512)) yield;
        // At a crossed shaft's cap, only the other shaft's radius shrinks.
        // Swept boxes cover many orientations, including perpendicular axes.
        const sweepTolerance = x.shape === 'cylinder' && y.shape === 'cylinder' ? tolerance/2 : tolerance;
        if (permit(x.part,y.part)) pairs.push({i,j,r:reach(x),s:reach(y),sweepTolerance,parts:[x.part,y.part].filter(Boolean)});
    }
    if (!pairs.length) return {excluded:true,probes,unresolved};
    if ((a.colliders.length+b.colliders.length)*frames.length > MAX_SAMPLES) {
        return {probes,unresolved:1,exhausted:true};
    }
    const leftBounds = yield* sweepBounds(a,frames,cache);
    const rightBounds = yield* sweepBounds(b,frames,cache);
    const pending = [[1,pairs]];
    while (pending.length) {
        const [node,candidates] = pending.pop();
        const nearby = [];
        for (const pair of candidates) {
            if (++work > budget) return {probes,unresolved:unresolved+1,exhausted:true};
            if (!(work % 512)) yield;
            if (boxesMeet(leftBounds,rightBounds,node,pair)) nearby.push(pair);
        }
        if (!nearby.length) continue;
        if (node < leftBounds.leaves) {
            pending.push([node*2+1,nearby],[node*2,nearby]);
            continue;
        }
        const begin = (node-leftBounds.leaves)*BLOCK;
        for (let k=begin; k<Math.min(begin+BLOCK,frames.length); k++) {
            const start = frames[Math.max(0,k-1)], end = frames[k];
            const route = id => path(pose(start.snapshot,id),pose(end.snapshot,id));
            const l = route(first), r = route(second);
            const translation = vecSub(l.travel,r.travel), relative = vecLen(translation);
            const fixedFace = l.angle === 0 || r.angle === 0;
            const scale = fixedFace ? Math.max(l.positionScale(),r.positionScale()) : 0;
            // Depth-first in time. Keep a witnessed overlap as the upper bound
            // while checking the earlier half for another part or earlier contact.
            let hit, earliest = Infinity, uncertain = 0;
            // A separation certificate covers the closed interval, including
            // its endpoint. Only an inconclusive span reaching t=1 needs an
            // extra probe of the saved pose. Keep the initial pose explicit.
            const endpoints = [];
            const stack = k ? [[1,1,endpoints],[0,1,nearby]] : [[0,0,nearby]];
            while (stack.length) {
                const [lo,hi,active] = stack.pop(), t = (lo+hi)/2, half = (hi-lo)/2;
                if (!active.length || (hit && lo >= hit.fraction)) continue;
                const left = placed(l,t,a), right = placed(r,t,b), split = [];
                for (const pair of active) {
                    if (probes >= budget) return {probes,unresolved:unresolved+uncertain+1,exhausted:true,hit};
                    if (!(++probes % 128)) yield;
                    const x = left(pair.i), y = right(pair.j);
                    const angular = l.angle*pair.r+r.angle*pair.s;
                    const travel = half*(relative+angular);
                    const hasFace = (l.angle === 0 && x.axes) || (r.angle === 0 && y.axes);
                    const roundoff = hasFace ? boxRoundoff(scale,pair.r,pair.s) : 0;
                    if (separated(x,y,translation,half,angular,tolerance,l.angle,r.angle,roundoff)) continue;
                    const overlap = primitivesOverlap(x,y,tolerance);
                    if (overlap && (!hit || t < hit.fraction)) {
                        hit = {index:Math.max(0,k-1),fraction:t,
                            time:start.t+t*(end.t-start.t),parts:pair.parts};
                    }
                    if (!half || travel === 0) {
                        if (overlap) earliest = Math.min(earliest,lo);
                    } else if (hi-lo > LEAF && (overlap || travel > (roundoff || 1e-9))) {
                        split.push(pair);
                    } else {
                        earliest = Math.min(earliest,lo);
                        if (!overlap) {
                            uncertain++;
                            if (hi === 1) endpoints.push(pair);
                        }
                    }
                }
                if (split.length) stack.push([t,hi,split],[lo,t,split]);
            }
            if (hit) {
                // Every earlier span was separated or is included in this
                // window. A distant near miss must remain an explicit warning.
                earliest = Math.min(earliest,hit.fraction);
                if (!unresolved && hit.fraction-earliest <= MAX_BRACKET) {
                    hit.earliestPossibleTime = start.t+earliest*(end.t-start.t);
                } else unresolved += uncertain;
                return {probes,unresolved,hit};
            }
            unresolved += uncertain;
        }
    }
    return {probes,unresolved};
}
