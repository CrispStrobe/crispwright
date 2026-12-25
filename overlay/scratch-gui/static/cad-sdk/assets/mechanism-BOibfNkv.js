import { p as L, e as F, M as I, t as _, j as D, s as q, f as g, m as E, g as z, h as G } from "./geometry.worker-BPPNxvyh.js";
function k(c, h) {
  const j = new Float32Array(c.positions.length), f = [1 / 0, 1 / 0, 1 / 0], M = [-1 / 0, -1 / 0, -1 / 0];
  for (let n = 0; n < j.length; n += 3) {
    const d = G(h, [c.positions[n], c.positions[n + 1], c.positions[n + 2]]);
    for (let i = 0; i < 3; i++)
      j[n + i] = d[i], d[i] < f[i] && (f[i] = d[i]), d[i] > M[i] && (M[i] = d[i]);
  }
  return { ...c, positions: j, bounds: { min: f, max: M } };
}
function Q(c, h, j, f) {
  const M = new Set(F(h)), n = D(h), d = j.bodies.filter((m) => M.has(m.id) && !m.reference && !m.hole && m.indices.length).map((m) => f[m.id] ? k(m, f[m.id]) : m), i = c(d, { shapes: !0, minVolumeMm3: 1e-3 });
  return { ...i, interfering: i.interfering.filter((m) => !n.has(g(m.a, m.b))) };
}
function U(c, h, j, f, M) {
  const n = L(h, f.joint, f.range), d = new Set(F(h)), i = j.bodies.filter((e) => d.has(e.id) && !e.reference && !e.hole && e.indices.length);
  if (i.length > I.maxBodies)
    throw new Error(_`The mechanism check is limited to ${I.maxBodies} bodies`);
  const m = D(h), x = new Map(i.map((e) => [e.id, e.name])), b = /* @__PURE__ */ new Set([...n.moving, ...n.coupled.flatMap((e) => e.moving)]), u = q(n.range, f.steps ?? I.defaultSteps), p = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  let B = 0;
  for (let e = 0; e < i.length; e++)
    for (let l = e + 1; l < i.length; l++)
      m.has(g(i[e].id, i[l].id)) && B++;
  const N = (e, l, r, a) => {
    for (const t of r.interfering) {
      const o = g(t.a, t.b);
      if (m.has(o) || a && !b.has(t.a) && !b.has(t.b))
        continue;
      const s = p.get(o);
      s ? (s.firstAt = Math.min(s.firstAt, e), s.lastAt = Math.max(s.lastAt, e), s.poses++, s.maxVolumeMm3 = Math.max(s.maxVolumeMm3, t.volumeMm3), s.atRest || (s.atRest = l)) : p.set(o, { a: t.a, b: t.b, aName: x.get(t.a) ?? t.a, bName: x.get(t.b) ?? t.b, firstAt: e, lastAt: e, poses: 1, maxVolumeMm3: t.volumeMm3, atRest: l });
    }
    for (const t of r.closerThanClearance) {
      const o = g(t.a, t.b);
      if (m.has(o) || p.has(o) || a && !b.has(t.a) && !b.has(t.b))
        continue;
      const s = v.get(o);
      (!s || t.gapMm < s.gapMm) && v.set(o, { a: t.a, b: t.b, aName: x.get(t.a) ?? t.a, bName: x.get(t.b) ?? t.b, at: e, gapMm: t.gapMm });
    }
  }, w = { minVolumeMm3: f.minVolumeMm3 ?? 1e-3, ...f.clearanceMm ? { clearanceMm: f.clearanceMm } : {} };
  N(0, !0, c(i, w), !1);
  const y = [], P = new Map(i.map((e) => [e.id, e]));
  for (const e of u) {
    if (M?.throwIfAborted(), Math.abs(e) < 1e-12) {
      const t = /* @__PURE__ */ new Set();
      for (const o of p.values())
        o.atRest && (b.has(o.a) || b.has(o.b)) && t.add(g(o.a, o.b));
      y.push(t);
      continue;
    }
    const l = E(h, n, e), r = i.map((t) => {
      const o = l.get(t.id);
      return o ? k(t, o) : t;
    }), a = c(r, w);
    N(e, !1, a, !0), y.push(new Set(a.interfering.map((t) => g(t.a, t.b)).filter((t) => !m.has(t) && p.has(t) && (b.has(p.get(t).a) || b.has(p.get(t).b)))));
  }
  const A = I.refineRounds;
  let R = 0, S = 0;
  const H = (e, l, r) => {
    R++;
    const a = E(h, n, r), t = [P.get(e), P.get(l)].map((s) => {
      const C = a.get(s.id);
      return C ? k(s, C) : s;
    }), o = c(t, { minVolumeMm3: w.minVolumeMm3 }).interfering[0];
    if (o) {
      const s = p.get(g(e, l));
      s && (s.maxVolumeMm3 = Math.max(s.maxVolumeMm3, o.volumeMm3));
    }
    return !!o;
  }, $ = (e, l) => {
    let r = u[l], a = u[l + 1];
    const t = y[l].has(g(e.a, e.b));
    if (R + A > I.maxRefinementSamples)
      return t ? r : a;
    for (let o = 0; o < A; o++) {
      M?.throwIfAborted();
      const s = (r + a) / 2;
      H(e.a, e.b, s) === t ? r = s : a = s;
    }
    return S = Math.max(S, a - r), t ? r : a;
  };
  for (const e of p.values()) {
    const l = g(e.a, e.b), r = [];
    let a;
    for (let t = 0; t < u.length; t++) {
      const o = y[t]?.has(l) ?? !1;
      o && a === void 0 && (a = t > 0 ? $(e, t - 1) : u[t]), !o && a !== void 0 && (r.push({ from: a, to: $(e, t - 1) }), a = void 0);
    }
    a !== void 0 && r.push({ from: a, to: u[u.length - 1] }), r.length && (e.stretches = r, e.firstAt = Math.min(r[0].from, e.atRest ? 0 : 1 / 0), e.lastAt = Math.max(r[r.length - 1].to, e.atRest ? 0 : -1 / 0));
  }
  const J = u.length > 1 ? (n.range[1] - n.range[0]) / (u.length - 1) : 0, K = n.unit === "deg" ? n.coupled.map((e) => ({ joint: e.joint.id, name: x.get(e.joint.bodyB) ?? e.joint.bodyB, degreesPerStep: Math.abs(e.ratio * J) })).filter((e) => e.degreesPerStep > I.coarseDegrees) : [], T = [...p.values()];
  for (const e of p.keys())
    v.delete(e);
  const V = {
    joint: n.joint.id,
    jointName: `${n.joint.kind} ${x.get(n.joint.bodyA) ?? n.joint.bodyA} – ${x.get(n.joint.bodyB) ?? n.joint.bodyB}`,
    unit: n.unit,
    range: n.range,
    samples: u.length,
    moving: n.moving,
    coupled: n.coupled.map((e) => ({ joint: e.joint.id, ratio: e.ratio })),
    collisions: T,
    near: [...v.values()],
    skippedPairs: B,
    clear: !T.length,
    refineRounds: A,
    resolution: S,
    refinementSamples: R,
    coarse: K
  };
  return V.suggestedRange = z(V, f.margin), V;
}
export {
  U as checkMechanism,
  Q as overlapsInPose
};
