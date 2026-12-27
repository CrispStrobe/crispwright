// SPDX-License-Identifier: BSD-3-Clause

// Only fixed-axis gear trains with a separate static obstacle qualify. Rolling
// resistance, native rotors and other couplings have their own step contracts.
export const fixedGearContacts = (m, experiments) => {
    if (experiments.fixedGearImpact === false || experiments.collisionSteps ||
        experiments.contactCache === false || m.rotor === 'native' || !m.actuators.length ||
        !m.couplings.length || m.couplings.some(c => c.kind !== 'gear') ||
        m.bodies.some(b => b.rollingResistance > 0)) return null;
    const shafts = new Set(m.bodies.filter(b => b.motion === 'dynamic').map(b => b.id));
    const frames = new Set();
    const pivots = new Set();
    for (const j of m.joints) {
        const a = shafts.has(j.body1), b = shafts.has(j.body2);
        if (j.type !== 'hinge' || a === b) return null;
        pivots.add(a ? j.body1 : j.body2);
        frames.add(a ? j.body2 : j.body1);
    }
    if (!shafts.size || pivots.size !== shafts.size) return null;
    const stops = m.bodies.filter(b => b.motion === 'static' && b.id !== 'ground' && !frames.has(b.id));
    if (!stops.length) return null;
    return {shafts, stops};
};

// Use Jolt's previous (including speculative) contact, never a particular wall
// coordinate. Change step size by at most a factor of two to keep warm starts
// well conditioned. A sudden return from 8 slices to 1 kicked a stopped arm
// back into motion. Hold for six steps across zero-speed crossings on rebound.
export const gearImpactSchedule = (plan, bodies, hinges, system) => {
    const shafts = [...plan.shafts].map(id => bodies.get(id).bodyID);
    const stops = plan.stops.map(b => bodies.get(b.id).bodyID);
    const moving = () => {
        for (const h of hinges.values()) if (Math.abs(h.velocity) > 0.1) return true;
        return false;
    };
    const contact = () => shafts.some(a => stops.some(b => system.WereBodiesInContact(a, b)));
    let hold = 0, count = 1;
    return {
        next () {
            if (moving() && contact()) hold = 6;
            count = hold ? Math.min(32, count * 2) : Math.max(1, count / 2);
            if (hold) hold--;
            return count;
        },
        save: () => [hold, count],
        restore: state => { [hold, count] = state; }
    };
};
