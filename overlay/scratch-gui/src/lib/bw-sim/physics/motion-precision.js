// SPDX-License-Identifier: BSD-3-Clause

// Verify the collider transfer before any rotor, screw or gear conditioning.
// Use the entire tensor so a swapped eigenbasis cannot pass on moments alone.
export const checkTransfer = (id, mass, solverMass, expected, actual) => {
    const reference = expected.flat();
    const relativeError = Math.hypot(...actual.flat().map((v, i) => v - reference[i])) / Math.hypot(...reference);
    if (!(Math.abs(solverMass / mass - 1) <= 1e-5 && relativeError <= 1e-4)) {
        throw new Error(`Invalid native mass or inertia for ${id} (relative tensor error ${relativeError})`);
    }
    return relativeError;
};

// Jolt can return a nonzero solved rate and skip a sub-microradian increment.
// Never overwrite a native rotation or a constraint's position correction.
// At a tilted pose even nonzero quaternion components can round back
// to their previous floats. Keep the unrounded orientation as long as
// its float representation still matches the native pose.
export const trackRotations = (J, api, bodies) => {
    const samples = bodies.map(body => ({body, before: new Float32Array(4), precise: null}));
    return {
        // Each update replaces its array. A checkpoint can keep the old
        // references, including increments that have not moved a float yet.
        save: () => samples.map(s => s.precise),
        restore: saved => samples.forEach((s,i) => { s.precise = saved[i]; }),
        capture () {
            for (const {body, before} of samples) {
                const q = body.GetRotation();
                before[0] = q.GetX(); before[1] = q.GetY(); before[2] = q.GetZ(); before[3] = q.GetW();
            }
        },
        finish (dt) {
            for (const sample of samples) {
                const {body, before, precise} = sample;
                sample.precise = null;
                if (!body.IsActive()) continue;
                const v = body.GetAngularVelocity();
                const x = v.GetX() * dt, y = v.GetY() * dt, z = v.GetZ() * dt;
                const square = x*x + y*y + z*z;
                if (!(square > 1e-24 && square <= 1e-12)) continue;
                const q = body.GetRotation();
                if (q.GetX() !== before[0] || q.GetY() !== before[1] ||
                    q.GetZ() !== before[2] || q.GetW() !== before[3]) continue;
                const [a,b,c,d] = precise && precise.every((n,i) => Math.fround(n) === before[i]) ? precise : before;
                // World angular velocity multiplies on the left.
                const delta = [a + (x*d + y*c - z*b)/2, b + (y*d + z*a - x*c)/2,
                    c + (z*d + x*b - y*a)/2, d - (x*a + y*b + z*c)/2];
                const length = Math.hypot(...delta);
                sample.precise = delta.map(n => n / length);
                const next = sample.precise.map(Math.fround);
                if (next.every((n,i) => n === before[i])) continue;
                const [i,j,k,w] = next;
                // SetPositionAndRotation takes the shape origin. Hold the solved COM fixed.
                const local = body.GetShape().GetCenterOfMass(), center = body.GetCenterOfMassPosition();
                const u = local.GetX(), v2 = local.GetY(), r = local.GetZ();
                const tx = 2*(j*r - k*v2), ty = 2*(k*u - i*r), tz = 2*(i*v2 - j*u);
                const pos = new J.RVec3(center.GetX() - (u + w*tx + j*tz - k*ty),
                    center.GetY() - (v2 + w*ty + k*tx - i*tz), center.GetZ() - (r + w*tz + i*ty - j*tx));
                const rot = new J.Quat(...next);
                try { api.SetPositionAndRotation(body.GetID(), pos, rot, J.EActivation_DontActivate); }
                finally { J.destroy(rot); J.destroy(pos); }
            }
        }
    };
};

// Pair mean effort over the fixed step with the final rate for the power
// display. For work each impulse uses the rates at its own two endpoints.
export const jointEffort = (J, entry, constraint, angular, t, dt, sum) => {
    const off = constraint.GetMotorState() === J.EMotorState_Off;
    const impulse = sum ? sum.impulse : constraint.GetTotalLambdaMotor();
    const limitImpulse = sum ? sum.limit : angular ?
        constraint.GetTotalLambdaRotationLimits() : constraint.GetTotalLambdaPositionLimits();
    const motor = off ? 0 : impulse / dt;
    const passive = off ? impulse / dt : 0;
    const work = sum ? sum.work : impulse * (entry.stepStartVelocity + entry.velocity) / 2;
    const result = {
        t, mode: entry.mode, stepSeconds: dt,
        motorPowerW: motor * entry.velocity,
        stepStartVelocity: sum ? sum.start : entry.stepStartVelocity,
        motorWorkJ: off ? 0 : work,
        ...(angular ? {motorTorqueNm: motor, passiveTorqueNm: passive, limitTorqueNm: limitImpulse / dt,
            angularVelocityRadS: entry.velocity} : {motorForceN: motor, passiveForceN: passive,
            limitForceN: limitImpulse / dt, linearVelocityMS: entry.velocity})
    };
    if (sum) {
        result.solverSteps = sum.slices.length;
        if (!off) result.motorSlices = sum.slices;
    }
    return result;
};
