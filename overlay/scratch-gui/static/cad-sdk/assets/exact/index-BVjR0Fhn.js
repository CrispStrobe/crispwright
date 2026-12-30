var Mp = Object.defineProperty;
var wp = (e, t, n) => t in e ? Mp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var we = (e, t, n) => wp(e, typeof t != "symbol" ? t + "" : t, n);
import { t as T, ex as Sh, ey as xp, bq as vp, ez as vl, U as Go, eA as Pe, eB as Gt, eC as $p, eD as Ep, eE as fn, eF as Si, eG as Xt, eH as Zo, eI as Ut, eJ as Ah, eK as Sp, eL as Ap, eM as rr, eN as Ho, eO as La, eP as Lt, eQ as Ba, eR as cn, eS as Tp, eT as Ip, eU as Pp, eV as Np, eW as lf, eX as _p, eY as kp, eZ as Ua, e_ as Cp, o as Ht, e$ as gc, f0 as Ns, f1 as bc, f2 as $l, ea as wn, f3 as rs, f4 as Ai, f5 as Mo, f6 as Op, f7 as Fp, f8 as ko, f9 as Gi, fa as El, fb as ff, fc as ja, fd as oi, fe as tr, ff as zp, fg as Wr, fh as Zn, fi as Vi, fj as Sl, fk as Th, fl as yc, fm as qt, fn as Rp, fo as Dp, fp as Lp, fq as wa, fr as Vs, fs as xo, ft as Bp, fu as Up, fv as si, fw as jp, fx as Gp, fy as Vp, fz as Xp, fA as Ih, fB as Ph, fC as Hp, fD as Al, fE as Kp, fF as Wp, fG as Or, fH as Nh, fI as _h, fJ as kh, aQ as Fr, aO as Ch, O as xa, fK as Oh, dr as qp, fL as uf, fM as zr, fN as hf, fO as Yp, dp as Zp, ew as Jp, fP as va, fQ as Qp, bZ as df, fR as $a, bz as et, aT as e1, cb as yr, fS as Fh, aP as t1, fT as Mr, dI as n1, fU as Xi, fV as qr, X as Ea, fW as Hi, fX as Mc, fY as o1, fZ as zh, f_ as s1, f$ as r1, c9 as i1, g0 as a1, aN as c1, g1 as Co, g2 as l1, g3 as mr, b$ as Ki, df as Tl, g4 as f1, g5 as u1, g6 as h1, g7 as d1, g8 as Rh, g9 as mf, ga as Ga, gb as m1, gc as pf, gd as p1, ge as Dh, gf, gg as g1, gh as b1, gi as y1, gj as M1, gk as w1, gl as x1, gm as v1, cg as $1, gn as E1, W as wc, go as S1, gp as A1, gq as T1, gr as I1, gs as P1, gt as N1, bS as wr, gu as _1, gv as k1, gw as Il, v as C1, er as O1, e6 as F1, e8 as z1, dK as Pl, a0 as Me, gx as Nl, eq as R1, e3 as D1, gy as Sa, cI as bf, gz as Lh, gA as yf, gB as L1, gC as B1, gD as Mf, bL as Va, Q as jn, gE as ri, gF as U1, gG as j1, gH as G1, b_ as V1, f as X1 } from "../geometry.worker-wA6rM4T3.js";
const Nn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ir = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], un = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], xr = (e, t) => [e[0] * t, e[1] * t, e[2] * t], H1 = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], xc = (e) => Math.hypot(e[0], e[1], e[2]), is = (e) => xr(e, 1 / (xc(e) || 1)), _l = (e) => (e.surface === "cylinder" || e.surface === "cone") && !!e.axis;
function K1(e, t, n) {
  const { m: o, d: s } = Sh(e, t, n.face), r = n.at ?? [0, 0, 0];
  return [0, 1, 2].map((i) => o[3 * i] * r[0] + o[3 * i + 1] * r[1] + o[3 * i + 2] * r[2] + s[i]);
}
function W1(e, t, n, o) {
  const s = Sh(e, t, n.name), r = [o.point[0], o.point[1], o.point[2]];
  if (!_l(n))
    return { ...xp(s, o), origin: r };
  const i = is(o.normal), a = s.m, c = is(n.axis.direction), l = [0, 1, 2].map((d) => a[d] * c[0] + a[3 + d] * c[1] + a[6 + d] * c[2]), u = [2, 0, 1].reduce((d, m) => Math.abs(l[m]) > Math.abs(l[d]) + 1e-6 ? m : d), f = is(un(c, i, -Nn(c, i))), h = l[u] < 0 ? xr(f, -1) : f;
  return { origin: r, u: is(H1(h, i)), v: h, n: i };
}
function q1(e, t) {
  if (!_l(e))
    throw new Error(T("Only a cylinder or cone can be unrolled."));
  const { origin: n, u: o, v: s, n: r } = t, { origin: i } = e.axis, a = is(e.axis.direction), c = ir(n, i), l = un(i, a, Nn(c, a)), u = ir(n, l), f = xc(u), h = is(u), d = Nn(r, h) > 0 ? 1 : -1, m = (E) => {
    const v = ir(E, i);
    return Math.atan2(Nn(v, o), Nn(v, h));
  };
  if (Math.abs(Nn(a, r)) < 1e-9)
    return { at: (E, v, A) => {
      const S = E / f, I = f + d * A;
      return un(un(un(l, s, v), h, I * Math.cos(S)), o, I * Math.sin(S));
    }, back: (E) => [m(E) * f, Nn(ir(E, l), s)], round: () => 2 * Math.PI * f, bend: () => d / f };
  const p = Math.abs(Nn(r, a)), b = Math.sqrt(1 - p * p), g = f / p, y = Nn(s, h) < 0 ? 1 : -1, w = y * g, M = xr(is(un(s, h, -Nn(s, h))), -y), x = un(n, s, w), $ = (E, v) => {
    const A = (w - v) * y;
    return { l: Math.hypot(E, A), a: Math.atan2(E, A) / p };
  };
  return {
    at: (E, v, A) => {
      const { l: S, a: I } = $(E, v), N = un(xr(h, Math.cos(I)), o, Math.sin(I));
      return un(un(un(x, M, S * b), N, S * p), un(xr(N, b), M, -p), d * A);
    },
    back: (E) => {
      const v = m(E) * p, A = ir(E, x), S = Nn(A, M), I = xc(un(A, M, -S)), N = S * b + I * p;
      return [N * Math.sin(v), w - y * N * Math.cos(v)];
    },
    round: (E) => 2 * Math.PI * p * Math.abs(w - E),
    bend: (E) => d * b / (p * Math.max(1e-9, Math.abs(w - E))),
    tip: w
  };
}
function Y1(e, ...t) {
  const n = /* @__PURE__ */ new Set(), o = (f) => {
    n.has(f) || !e.nodes[f] || (n.add(f), Go(e.nodes[f]).forEach(o));
  };
  t.forEach(o);
  const { joints: s, tracers: r, drawings: i, assembly: a, modelSource: c, ...l } = e, u = [...n].flatMap((f) => {
    const h = e.nodes[f];
    if (h.kind === "instance" && !t.includes(h.source))
      return [h.source];
    if (h.kind === "loft")
      return vp(h).filter((d) => !t.includes(d));
    if (h.kind === "exact-feature" && h.upTo) {
      const d = vl(e, f, h.upTo);
      return d && !t.includes(d) ? [d] : [];
    }
    return [];
  });
  return u.forEach(o), {
    ...l,
    roots: [...t, ...new Set(u)],
    nodes: Object.fromEntries([...n].map((f) => [f, e.nodes[f]])),
    ...e.parametric ? { parametric: { ...e.parametric, bindings: e.parametric.bindings.filter((f) => n.has(f.nodeId)) } } : {}
  };
}
const Z1 = 1, Xa = 1e-6, ii = (e) => [...e.matchAll(/'((?:[^']|'')*)'/g)].map((t) => t[1].replace(/''/g, "'"));
function J1(e) {
  const t = /HEADER\s*;([\s\S]*?)ENDSEC\s*;/i.exec(e.slice(0, 65536))?.[1] ?? "", n = (f) => new RegExp(`${f}\\s*\\(([\\s\\S]*?)\\)\\s*;`, "i").exec(t)?.[1], o = n("FILE_DESCRIPTION"), s = n("FILE_NAME"), r = n("FILE_SCHEMA"), i = s ? ii(s) : [], a = o ? ii(o) : [], c = (f, h) => h && h.trim() ? { [f]: h.trim().slice(0, 200) } : {}, l = s ? [...s.matchAll(/\(([^()]*)\)/g)].map((f) => f[0]) : [], u = s ? ii(s.replace(/\([^()]*\)/g, "")) : [];
  return {
    schema: r ? ii(r).map((f) => f.trim()).filter(Boolean) : [],
    ...c("description", a[0]),
    ...c("name", i[0]),
    ...c("timestamp", i[1]),
    ...l.length >= 2 ? { ...c("preprocessor", u[2]), ...c("originatingSystem", u[3]) } : {}
  };
}
function Q1(e) {
  const t = {}, n = [], o = {};
  let s = 0;
  const r = (c, l) => {
    const u = Object.entries(t).find(([, f]) => Pe(f, l) < 1e-4);
    return u ? u[0] : (t[c] = [l[0], l[1]], c);
  }, i = (c, l) => {
    const u = `z${s++}`, f = r(`${u}a`, c), h = r(`${u}b`, l);
    f !== h && n.push({ id: u, kind: "line", from: f, to: h });
  };
  for (const [c, l] of e.entries()) {
    const u = n.length;
    a(l);
    for (const f of n.slice(u))
      o[f.id] = c;
  }
  function a(c) {
    if (c.length < 2)
      return;
    const l = c[0], u = c[c.length - 1], f = Pe(l, u), h = f < 1e-6;
    if (!h && c.every((w) => Math.abs((u[0] - l[0]) * (w[1] - l[1]) - (u[1] - l[1]) * (w[0] - l[0])) / f < 1e-4)) {
      i(l, u);
      return;
    }
    const d = c[Math.floor(c.length / 3)], m = c[Math.floor(2 * c.length / 3)], p = 2 * (l[0] * (d[1] - m[1]) + d[0] * (m[1] - l[1]) + m[0] * (l[1] - d[1])), b = (w) => w[0] ** 2 + w[1] ** 2, g = c.length > 4 && Math.abs(p) > 1e-9 ? [(b(l) * (d[1] - m[1]) + b(d) * (m[1] - l[1]) + b(m) * (l[1] - d[1])) / p, (b(l) * (m[0] - d[0]) + b(d) * (l[0] - m[0]) + b(m) * (d[0] - l[0])) / p] : void 0, y = g ? Pe(g, l) : 0;
    if (g && c.every((w) => Math.abs(Pe(w, g) - y) < 1e-3 * Math.max(1, y * 0.01))) {
      const w = `z${s++}`;
      if (h) {
        n.push({ id: w, kind: "circle", center: r(`${w}m`, g), radius: y });
        return;
      }
      let M = 0;
      for (let x = 1; x < c.length; x++) {
        let $ = Math.atan2(c[x][1] - g[1], c[x][0] - g[0]) - Math.atan2(c[x - 1][1] - g[1], c[x - 1][0] - g[0]);
        $ > Math.PI && ($ -= Gt), $ < -Math.PI && ($ += Gt), M += $;
      }
      n.push({ id: w, kind: "arc", from: r(`${w}a`, l), to: r(`${w}b`, u), bulge: Math.tan(M / 4) });
      return;
    }
    for (let w = 1; w < c.length; w++)
      i(c[w - 1], c[w]);
  }
  return { points: t, curves: n, edge: o };
}
const e0 = 32768, fo = 2 * Zo, Gn = () => new Error(T("Face boundary edges must form one closed outer loop with separate holes.")), t0 = (e) => e.type === "arc" && e.full ? [] : [Ut(e, 0), Ut(e, 1)];
function n0(e, t) {
  if (e.type === "arc" && e.full) {
    const s = t.map(([c, l]) => Math.atan2(l - e.center[1], c - e.center[0])), r = s.slice(1).map((c, l) => (c - s[l] + Gt + Math.PI) % Gt - Math.PI), i = r.reduce((c, l) => c + l, 0), a = Math.sign(i);
    return Math.abs(Math.abs(i) - Gt) * e.radius <= fo && r.every((c) => c * a * e.radius >= -fo) && t.every((c) => Math.abs(Pe(c, e.center) - e.radius) <= fo);
  }
  const n = fo / Sp(e);
  let o = 0;
  for (const s of t) {
    const { u: r, d: i } = Xt(e, s);
    if (i > fo || r + n < o)
      return !1;
    o = Math.max(o, r);
  }
  return !0;
}
function o0(e, t) {
  if (e.length > $p || e.reduce((d, m) => d + m.points.length, 0) > e0)
    throw new Error(T("The face boundary has too many edges or samples."));
  const n = { points: {}, curves: [] }, o = e.map(({ curve: d, points: m }, p) => {
    if (d !== "line" && d !== "circle" && d !== "arc")
      throw new Error(T("Face boundary offset supports straight and circular edges only."));
    const b = m.map((S) => {
      if (S.length !== 3 || !S.every(Number.isFinite))
        throw Gn();
      const [I, N, k] = S.map((_, F) => _ - t.origin[F]), C = ([_, F, O]) => I * _ + N * F + k * O, P = [C(t.u), C(t.v)];
      if (!Ep(P) || !(Math.abs(C(t.n)) <= fo))
        throw Gn();
      return P;
    });
    if (b.length < 2)
      throw Gn();
    const g = b[0], y = b.reduce((S, I) => Math.max(S, Pe(g, I)), 0);
    if (y <= fo)
      throw Gn();
    const w = 100 / y, M = Q1([b.map(([S, I]) => [(S - g[0]) * w, (I - g[1]) * w])]), [x] = M.curves;
    if (M.curves.length !== 1 || d === "line" != (x.kind === "line"))
      throw Gn();
    const $ = `e${p}`, E = (S) => {
      const I = `${$}-${S}`, [N, k] = M.points[S];
      return n.points[I] = [g[0] + N / w, g[1] + k / w], I;
    }, v = x.kind === "circle" ? { ...x, id: $, center: E(x.center), radius: x.radius / w } : { ...x, id: $, from: E(x.from), to: E(x.to) }, A = fn(n, v);
    if (!A || d === "line" != (A.type === "line") || !n0(A, b))
      throw Gn();
    return n.curves.push(v), A;
  }), s = o.map(t0), r = s.flat();
  for (const d of r)
    if (r.filter((m) => m !== d && Pe(d, m) < fo).length !== 1)
      throw Gn();
  for (const [d, m] of o.entries())
    for (let p = d + 1; p < o.length; p++) {
      const b = o[p], g = s[d], y = s[p], w = (M, x) => x.some(($) => Pe(M, $) < fo);
      if (Si(m, b).some((M) => Xt(m, M).d < Zo && Xt(b, M).d < Zo && !(w(M, g) && w(M, y))) || g.some((M) => !w(M, y) && Xt(b, M).d < Zo) || y.some((M) => !w(M, g) && Xt(m, M).d < Zo) || Xt(b, Ut(m, 0.5)).d < Zo || Xt(m, Ut(b, 0.5)).d < Zo)
        throw Gn();
    }
  const { areas: i, ends: a } = Ah(n), c = i.filter((d) => d.depth === 0);
  if (a.length || c.length !== 1 || i.some((d) => d.depth > 1))
    throw Gn();
  const { outer: l, holes: u, area: f } = c[0], h = [...l?.curves ?? [], ...u.flatMap((d) => d.curves)];
  if (!l || !(f > 0) || u.length !== i.length - 1 || h.length !== e.length || new Set(h).size !== e.length)
    throw Gn();
  return { outer: l, holes: u };
}
const ar = (e, t) => e.map((n, o) => n - t[o]), ai = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], wf = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function s0(e, t) {
  const n = (s) => [t.positions[3 * s], t.positions[3 * s + 1], t.positions[3 * s + 2]];
  let o = 1 / 0;
  for (let s = 0; s < t.indices.length; s += 3) {
    const r = [n(t.indices[s]), n(t.indices[s + 1]), n(t.indices[s + 2])], i = wf(ar(r[1], r[0]), ar(r[2], r[0])), a = Math.hypot(...i);
    if (a < 1e-18)
      continue;
    let c = !0;
    for (let l = 0; l < 3; l++) {
      const u = r[l], f = ar(r[(l + 1) % 3], u), h = ar([...e], u);
      ai(wf(f, h), i) < 0 && (c = !1);
      const d = Math.max(0, Math.min(1, ai(h, f) / (ai(f, f) || 1)));
      o = Math.min(o, Math.hypot(...h.map((m, p) => m - d * f[p])));
    }
    c && (o = Math.min(o, Math.abs(ai(ar([...e], r[0]), i)) / a));
  }
  return o;
}
const at = (e) => Number(e.toFixed(9)) + 0, Ko = (e) => {
  for (; ; ) {
    const t = Math.random().toString(36).slice(2, 8);
    if (t.length === 6 && !e(t))
      return t;
  }
}, Eo = (e) => /^([0-9a-z]{6})x\d+$/.exec(e)?.[1] ?? e, xf = (e) => ({ kind: "drawing", id: e, points: {}, curves: [] });
function vf(e) {
  const t = {};
  for (const n in e.points)
    t[n] = [e.points[n][0], e.points[n][1]];
  return { ...e, points: t, curves: e.curves.map((n) => ({ ...n })), ...e.rules ? { rules: e.rules.map((n) => n.kind === "fix" ? { ...n, at: [n.at[0], n.at[1]] } : { ...n }) } : {}, ...e.areas ? { areas: structuredClone(e.areas) } : {}, ...e.made ? { made: structuredClone(e.made) } : {} };
}
class r0 {
  constructor(t) {
    we(this, "points");
    we(this, "curves");
    we(this, "rules");
    we(this, "areas");
    /** What made some of the curves (sketch-made.ts). */
    we(this, "made");
    we(this, "id");
    // ---- Parts ----
    /** Where each curve was found last; checked at every use, since the list changes. */
    we(this, "places", /* @__PURE__ */ new Map());
    const n = vf(t);
    this.id = n.id, this.points = n.points, this.curves = n.curves, this.rules = n.rules ?? [], this.areas = n.areas, this.made = n.made ?? [];
  }
  get profile() {
    return vf({ kind: "drawing", id: this.id, points: this.points, curves: this.curves, ...this.rules.length ? { rules: this.rules } : {}, ...this.areas?.length ? { areas: this.areas } : {}, ...this.made.length ? { made: this.made } : {} });
  }
  curve(t) {
    let n = this.curves[this.places.get(t) ?? -1];
    if (n?.id !== t && (this.places = new Map(this.curves.map((o, s) => [o.id, s])), n = this.curves[this.places.get(t) ?? -1]), !n)
      throw new Error(T("That line is no longer in the sketch."));
    return n;
  }
  open(t) {
    const n = this.curve(t);
    if (n.kind === "circle")
      throw new Error(T("Choose a line or an arc."));
    return n;
  }
  /** The point at a place: one that is there already, or a new one. */
  point(t) {
    for (const [o, s] of Object.entries(this.points))
      if (Pe(s, t) < 1e-6)
        return o;
    const n = Ko((o) => Object.hasOwn(this.points, o));
    return this.points[n] = [at(t[0]), at(t[1])], n;
  }
  newCurve() {
    return Ko((t) => this.curves.some((n) => n.id === t));
  }
  line(t, n, o = !1) {
    if (t === n)
      throw new Error(T("A line needs two different ends."));
    const s = this.curves.find((i) => i.kind === "line" && (i.from === t && i.to === n || i.from === n && i.to === t));
    if (s)
      return s.id;
    const r = this.newCurve();
    return this.curves.push({ id: r, kind: "line", from: t, to: n, ...o ? { construction: !0 } : {} }), r;
  }
  arc(t, n, o, s = !1) {
    if (t === n)
      throw new Error(T("An arc needs two different ends."));
    if (!Number.isFinite(o) || Math.abs(o) < 1e-7)
      return this.line(t, n, s);
    const r = this.newCurve();
    return this.curves.push({ id: r, kind: "arc", from: t, to: n, bulge: o, ...s ? { construction: !0 } : {} }), r;
  }
  circle(t, n, o = !1) {
    if (!(n >= 5e-3))
      throw new Error(T("That circle is too small."));
    const s = this.newCurve();
    return this.curves.push({ id: s, kind: "circle", center: t, radius: at(n), ...o ? { construction: !0 } : {} }), s;
  }
  /** Adds a rule unless the same is there. */
  rule(t, n = Ko((o) => this.rules.some((s) => Eo(s.id) === o))) {
    const o = (r) => {
      const { id: i, value: a, at: c, ...l } = r, u = [l.a, l.b].filter(Boolean).sort();
      return JSON.stringify([l.kind, ...u, l.point, l.curve, l.about]);
    }, s = this.rules.find((r) => o(r) === o(t));
    return s ? ("value" in t && "value" in s && (s.value = t.value), s.id) : (this.rules.push({ id: n, ...t }), n);
  }
  /** Changes a size, and the sizes that belong to it. */
  setValue(t, n) {
    const o = Eo(t);
    for (const s of this.rules)
      Eo(s.id) === o && "value" in s && (s.value = n);
  }
  removeRule(t) {
    const n = Eo(t);
    this.rules = this.rules.filter((o) => Eo(o.id) !== n), this.prune();
  }
  /** Takes away what nothing uses any more: rules about parts that are gone, then points without a curve or a use. */
  prune() {
    const t = new Set(this.curves.map((o) => o.id));
    this.rules = this.rules.filter((o) => {
      const { points: s, curves: r } = rr(o);
      return s.every((i) => Object.hasOwn(this.points, i)) && r.every((i) => t.has(i));
    }), this.pruneMakers();
    const n = /* @__PURE__ */ new Set([...this.curves.flatMap(Ho), ...this.made.flatMap(La)]);
    for (let o = !0; o; ) {
      o = !1;
      for (const s of Object.keys(this.points)) {
        if (n.has(s))
          continue;
        const r = this.rules.filter((a) => rr(a).points.includes(s)), i = r.filter((a) => a.kind === "on").length;
        i >= 2 && r.length > i || (delete this.points[s], this.rules = this.rules.filter((a) => !r.includes(a)), o = !0);
      }
    }
  }
  remove(t) {
    const n = new Set(t);
    for (const o of this.made)
      if (o.kind === "curve" && !Lt(this, o.id).some((s) => n.has(s.id))) {
        const s = o.through.filter((r) => !n.has(r));
        s.length < o.through.length && s.length >= (o.closed ? 3 : 2) && (o.handles = o.handles?.filter((r, i) => !n.has(o.through[i])), o.through = s);
      }
    for (const o of this.made)
      if (Lt(this, o.id).some((s) => n.has(s.id))) {
        if (o.kind === "face") {
          for (const s of Lt(this, o.id))
            n.has(s.id) && (o.edges[Ba(s.id)] = null);
          for (const s of Lt(this, o.id))
            o.edges[Ba(s.id)] || n.add(s.id);
          continue;
        }
        for (const s of Lt(this, o.id))
          n.add(s.id);
        if (o.kind === "curve" || o.kind === "text")
          for (const s of La(o))
            this.curves.some((r) => cn(this, r.id) !== o && Ho(r).includes(s)) || (this.rules = this.rules.filter((r) => !(r.kind === "fix" && r.point === s)));
      }
    this.curves = this.curves.filter((o) => !n.has(o.id) && !Ho(o).some((s) => n.has(s))), this.rules = this.rules.filter((o) => !n.has(o.id)), this.prune();
  }
  /** Two points become one. */
  merge(t, n) {
    if (t === n)
      return;
    if (cn(this, n)) {
      if (cn(this, t))
        return;
      [t, n] = [n, t];
    }
    const o = (s) => s === n ? t : s;
    this.curves = this.curves.map((s) => s.kind === "circle" ? { ...s, center: o(s.center) } : { ...s, from: o(s.from), to: o(s.to) }).filter((s) => s.kind === "circle" || s.from !== s.to), this.rules = this.rules.map((s) => {
      const r = { ...s };
      if (rr(s).points.length)
        for (const i of ["a", "b", "point"])
          r[i] === n && (r[i] = t);
      return r;
    }).filter((s) => !("a" in s && s.a === s.b)), this.rules = this.rules.filter((s) => !((s.kind === "on" || s.kind === "midpoint" || s.kind === "line-distance") && Ho(this.curves.find((r) => r.id === s.curve) ?? { kind: "line", from: "", to: "" }).includes(s.point)));
    for (const s of this.made)
      s.kind === "curve" ? s.through = s.through.map(o) : s.kind === "text" ? s.at = o(s.at) : s.kind === "round" && (s.middle = o(s.middle));
    this.made = this.made.filter((s) => s.kind !== "curve" || new Set(s.through).size === s.through.length), delete this.points[n], this.prune();
  }
  setConstruction(t, n) {
    for (const o of this.curves)
      t.includes(o.id) && (n ? o.construction = !0 : delete o.construction);
  }
  // ---- What makers make (sketch-made.ts) ----
  maker(t) {
    return cn(this, t) ?? this.made.find((n) => n.id === t);
  }
  newMaker() {
    return Ko((t) => this.made.some((n) => n.id === t) || this.curves.some((n) => n.id.startsWith(t)));
  }
  /** Works out again what is made of what has changed. */
  remake(t) {
    this.take(Tp(this.profile, t));
  }
  take(t) {
    for (const n of Object.keys(this.points))
      delete this.points[n];
    Object.assign(this.points, t.points), this.curves = t.curves, this.rules = t.rules ?? [], this.areas = t.areas, this.made = t.made ?? [];
  }
  pruneMakers() {
    const t = new Set(this.curves.map((o) => o.id)), n = [];
    for (const o of this.made)
      o.kind === "text" && o.along && (o.along = o.along.filter((s) => t.has(s) || this.made.some((r) => r.id === s)), o.along.length || (delete o.along, delete o.flip));
    this.made = this.made.filter((o) => !t.size || !this.curves.some((s) => cn({ made: [o] }, s.id)) && !((o.kind === "rows" || o.kind === "round") && o.of.some((s) => t.has(s) || this.made.some((r) => r.id === s))) ? !1 : (o.kind === "rows" || o.kind === "round") && (o.of = o.of.filter((s) => t.has(s) || this.made.some((r) => r.id === s && !n.includes(s))), !o.of.length) ? (n.push(o.id), !1) : La(o).every((s) => Object.hasOwn(this.points, s)));
  }
  /** The lines stay, what made them goes: from now on they are lines like others. */
  release(t) {
    const n = this.maker(t);
    if (n) {
      for (const o of this.made)
        (o.kind === "rows" || o.kind === "round") && o.of.includes(n.id) ? o.of = o.of.flatMap((s) => s === n.id ? Lt(this, s).map((r) => r.id) : [s]) : o.kind === "text" && o.along?.includes(n.id) && (o.along = o.along.flatMap((s) => s === n.id ? Lt(this, s).map((r) => r.id) : [s]));
      this.made = this.made.filter((o) => o !== n);
    }
  }
  /** Curves chosen for a maker: a maker of which all is chosen by its name, so that it may change later. */
  sourcesOf(t) {
    const n = /* @__PURE__ */ new Set();
    for (const s of t) {
      const r = cn(this, s);
      n.add(r && Lt(this, r.id).every((i) => t.includes(i.id)) ? r.id : s);
    }
    const o = [...this.curves.map((s) => s.id), ...this.made.map((s) => s.id)];
    return [...n].sort((s, r) => o.indexOf(s) - o.indexOf(r));
  }
  /** Copies in rows, or round a point: `count` with the original. They follow it, and the count can be changed. */
  repeat(t, n, o) {
    const s = this.sourcesOf(t);
    if (!s.length)
      throw new Error(T("Choose lines first."));
    const r = this.newMaker();
    return this.made.push({ id: r, ...n, of: s }), this.remake(o), r;
  }
  /** A smooth curve through points of the sketch, with handles that can be pulled. */
  curveThrough(t, n, o = !1, s, r = !1) {
    if (t.length < (o ? 3 : 2) || new Set(t).size !== t.length)
      throw new Error(T("A curve needs more points."));
    const i = this.newMaker();
    return this.made.push({ id: i, kind: "curve", through: [...t], ...o ? { closed: !0 } : {}, ...s ? { handles: s } : {} }), this.remake(n), r && this.setConstruction(Lt(this, i).map((a) => a.id), !0), i;
  }
  /** The handles of a curve as they are, also those that follow by themselves. */
  handles(t) {
    const n = this.maker(t);
    return n?.kind === "curve" ? Ip(n.through.map((o) => this.points[o]), n.handles, !!n.closed) : [];
  }
  /** Pulls one handle of a curve. The other one of that point turns along, unless `alone`: then the curve has a corner there. */
  setHandle(t, n, o, s, r, i = !1) {
    const a = this.maker(t);
    if (a?.kind !== "curve" || !a.through[n])
      return;
    const c = this.handles(t), l = (a.handles ?? a.through.map(() => null)).slice();
    if (!s) {
      l[n] = null, a.handles = l.some(Boolean) ? l : void 0, a.handles || delete a.handles, this.remake(r);
      return;
    }
    const u = [...c[n]], f = o ? 0 : 2, h = Math.hypot(s[0], s[1]), d = Math.atan2(u[2 * o + 1], u[2 * o]), m = Math.atan2(u[f + 1], u[f]), p = Math.abs(Math.cos(d - m) + 1) < 1e-6;
    u[2 * o] = at(s[0]), u[2 * o + 1] = at(s[1]);
    const b = Math.hypot(u[f], u[f + 1]);
    !i && p && h > 1e-9 && (u[f] = at(-s[0] / h * b), u[f + 1] = at(-s[1] / h * b)), l[n] = u, a.handles = l, this.remake(r);
  }
  /** Text with its lower left corner at a point. `letters`: its outlines at size 1. */
  text(t, { along: n, flip: o, ...s }, r, i, a = this.newMaker()) {
    const c = { at: [...this.points[t]], size: i(s.size), angle: i(s.angle, "deg") }, l = Pp(a, r, c);
    if (!l.curves.length)
      throw new Error(T("Enter text containing visible characters"));
    const u = Lt(this, a)[0]?.construction, f = { id: a, kind: "text", at: t, ...s, drawn: c, ...n?.length ? { along: [...n], ...o ? { flip: !0 } : {}, letters: Np(r, c) } : {} }, h = this.made.findIndex((m) => m.id === a);
    if (h < 0 ? this.made.push(f) : this.made[h] = f, h >= 0 && n?.some((m) => this.made.findIndex((p) => p.id === m) > h)) {
      const m = /* @__PURE__ */ new Set([a]);
      for (let p = 0; p < m.size; ) {
        p = m.size;
        for (const b of this.made)
          (b.kind === "rows" || b.kind === "round") && b.of.some((g) => m.has(g) || m.has(cn(this, g)?.id ?? "")) && m.add(b.id);
      }
      this.made = [...this.made.filter((p) => !m.has(p.id)), ...this.made.filter((p) => m.has(p.id))];
    }
    if (u)
      for (const m of l.curves)
        m.construction = !0;
    const d = this.profile;
    return lf(d, a, l), this.take(d), this.remake(i), a;
  }
  /** The line that text at this place follows: the one it lies on or, at an end, the only one that ends there. */
  lineAt(t) {
    const n = t.point ? this.at(t.point).map((s) => s.id) : t.middle ? [t.middle] : t.on ?? [], o = [...new Set(n.flatMap((s) => {
      const r = cn(this, s);
      return !this.curves.some((i) => i.id === s) || r?.kind === "text" ? [] : r?.kind === "curve" ? [r.id] : [s];
    }))];
    return o.length === 1 ? o : void 0;
  }
  /** Edges of the face as lines that follow the body. `lines` gives the curves of an edge; returned: the curves of each added edge. */
  useFaceEdges(t, n, o) {
    const s = (u) => gc(u);
    let r = this.made.find((u) => u.kind === "face" && u.body === o?.body && u.edges.every((f) => !f || !!n(f)));
    r || (r = { id: this.newMaker(), kind: "face", edges: [] }, this.made.push(r)), o && Object.assign(r, { body: o.body, place: [...o.place], was: o.was });
    const i = t.map((u) => {
      const f = r.edges.findIndex((h) => h && s(h) === s(u));
      return f >= 0 ? f : r.edges.push(u) - 1;
    }), a = new Set(this.curves.filter((u) => u.construction).map((u) => u.id)), c = this.profile, l = _p(r.id, r.edges.map((u) => u ? n(u) : void 0));
    for (const u of l.curves)
      a.has(u.id) && (u.construction = !0);
    return lf(c, r.id, l), this.take(c), i.map((u) => Lt(this, r.id).filter((f) => Ba(f.id) === u).map((f) => f.id));
  }
  /** One more point on a curve with handles, where it is met; its shape stays nearly the same. */
  addThrough(t, n, o) {
    const s = this.maker(t);
    if (s?.kind !== "curve")
      return;
    const r = Lt(this, s.id), i = r.map((l, u) => ({ i: u, n: Xt(fn(this, l) ?? { type: "line", a: [1e9, 0], b: [1e9, 1] }, n), s: fn(this, l) })).filter((l) => l.s).sort((l, u) => l.n.d - u.n.d)[0];
    if (!i?.s)
      return;
    const a = Math.floor(i.i / (r.length / (s.closed ? s.through.length : s.through.length - 1))), c = this.point(Ut(i.s, i.n.u));
    if (!s.through.includes(c))
      return s.through.splice(a + 1, 0, c), s.handles?.splice(a + 1, 0, null), this.remake(o), c;
  }
  /** Changes how a pattern repeats. */
  setRepeat(t, n, o) {
    const s = this.maker(t);
    s?.kind !== "rows" && s?.kind !== "round" || (Object.assign(s, n), this.remake(o));
  }
  // ---- Shapes ----
  /** From corner to corner. */
  rectangle(t, n) {
    if (Math.abs(t[0] - n[0]) < 5e-3 || Math.abs(t[1] - n[1]) < 5e-3)
      throw new Error(T("That rectangle is too small."));
    const o = [[t[0], t[1]], [n[0], t[1]], [n[0], n[1]], [t[0], n[1]]].map((r) => this.point(r)), s = o.map((r, i) => this.line(r, o[(i + 1) % 4]));
    return o.forEach((r, i) => this.rule({ kind: i % 2 ? "vertical" : "horizontal", a: r, b: o[(i + 1) % 4] })), { curves: s, corners: o };
  }
  /** From the middle to a corner; the middle stays the middle. */
  centredRectangle(t, n) {
    const o = this.rectangle([2 * t[0] - n[0], 2 * t[1] - n[1]], n), s = this.point(t);
    return this.rule({ kind: "midpoint", point: s, curve: this.line(o.corners[0], o.corners[2], !0) }), { ...o, middle: s };
  }
  /** A regular polygon with a corner at `corner`, on a helper circle. */
  polygon(t, n, o) {
    if (!Number.isInteger(o) || o < 3 || o > 64)
      throw new Error(T("A polygon has from 3 to 64 sides."));
    const s = Pe(t, n), r = Math.atan2(n[1] - t[1], n[0] - t[0]), i = this.circle(this.point(t), s, !0), a = Array.from({ length: o }, (l, u) => this.point(u ? [t[0] + s * Math.cos(r + u * Gt / o), t[1] + s * Math.sin(r + u * Gt / o)] : n)), c = a.map((l, u) => this.line(l, a[(u + 1) % o]));
    return a.forEach((l) => this.rule({ kind: "on", point: l, curve: i })), c.slice(1).forEach((l) => this.rule({ kind: "equal", a: c[0], b: l })), { curves: c, corners: a, circle: i };
  }
  star(t, n, o, s = 0.45) {
    if (!Number.isInteger(o) || o < 3 || o > 32)
      throw new Error(T("A star has from 3 to 32 tips."));
    const r = Pe(t, n), i = Math.atan2(n[1] - t[1], n[0] - t[0]), a = this.point(t), c = [this.circle(a, r, !0), this.circle(a, r * s, !0)], l = Array.from({ length: 2 * o }, (f, h) => this.point(h ? [t[0] + r * (h % 2 ? s : 1) * Math.cos(i + h * Math.PI / o), t[1] + r * (h % 2 ? s : 1) * Math.sin(i + h * Math.PI / o)] : n)), u = l.map((f, h) => this.line(f, l[(h + 1) % l.length]));
    return l.forEach((f, h) => this.rule({ kind: "on", point: f, curve: c[h % 2] })), u.slice(1).forEach((f) => this.rule({ kind: "equal", a: u[0], b: f })), { curves: u };
  }
  /** Two half circles of radius `r` round `a` and `b`, joined by lines. */
  slot(t, n, o) {
    const s = Pe(t, n);
    if (s < 0.01 || !(o >= 5e-3))
      throw new Error(T("That slot is too small."));
    const r = -(n[1] - t[1]) / s * o, i = (n[0] - t[0]) / s * o, [a, c, l, u] = [[t[0] - r, t[1] - i], [n[0] - r, n[1] - i], [n[0] + r, n[1] + i], [t[0] + r, t[1] + i]].map((m) => this.point(m)), f = [this.line(a, c), this.arc(c, l, 1), this.line(l, u), this.arc(u, a, 1)];
    f.forEach((m, p) => this.rule({ kind: "tangent", a: m, b: f[(p + 1) % 4] })), this.rule({ kind: "equal", a: f[1], b: f[3] });
    const h = this.point(t), d = this.point(n);
    return this.rule({ kind: "midpoint", point: h, curve: this.line(u, a, !0) }), this.rule({ kind: "midpoint", point: d, curve: this.line(c, l, !0) }), this.line(h, d, !0), { curves: f };
  }
  /** A smooth curve through points, made of arcs that run into each other. */
  smooth(t, n = !1, o) {
    const s = t.filter((d, m) => !m || Pe(d, t[m - 1]) > 5e-3);
    if (n && s.length > 2 && Pe(s[0], s[s.length - 1]) <= 5e-3 && s.pop(), s.length < (n ? 3 : 2))
      throw new Error(T("A curve needs more points."));
    const r = s.length, i = (d) => n ? s[(d + r) % r] : s[Math.max(0, Math.min(r - 1, d))], a = (d) => {
      const m = Math.hypot(d[0], d[1]) || 1;
      return [d[0] / m, d[1] / m];
    }, c = (d, m, p) => {
      const b = Pe(d, m) || 1, g = Pe(m, p) || 1;
      return a([(m[0] - d[0]) / b * g + (p[0] - m[0]) / g * b, (m[1] - d[1]) / b * g + (p[1] - m[1]) / g * b]);
    }, l = o ? [...o] : s.map((d, m) => n || m && m < r - 1 ? c(i(m - 1), d, i(m + 1)) : [0, 0]), u = (d, m) => {
      const [p, b] = a(d), g = 2 * (m[0] * p + m[1] * b);
      return [g * p - m[0], g * b - m[1]];
    };
    if (!n && !o) {
      const d = [s[1][0] - s[0][0], s[1][1] - s[0][1]], m = [s[r - 1][0] - s[r - 2][0], s[r - 1][1] - s[r - 2][1]];
      l[0] = r === 2 ? a(d) : u(d, l[1]), l[r - 1] = r === 2 ? a(m) : u(m, l[r - 2]);
    }
    const f = s.map((d) => this.point(d)), h = [];
    for (let d = 0; d < (n ? r : r - 1); d++) {
      const { middle: m, bulges: p } = kp(s[d], s[(d + 1) % r], l[d], l[(d + 1) % r]), b = this.point(m);
      if (b === f[d] || b === f[(d + 1) % r]) {
        h.push(this.line(f[d], f[(d + 1) % r]));
        continue;
      }
      h.push(this.arc(f[d], b, p[0]), this.arc(b, f[(d + 1) % r], p[1]));
    }
    for (let d = 0; d < h.length - (n ? 0 : 1); d++) {
      const m = h[d], p = h[(d + 1) % h.length];
      (this.curve(m).kind !== "line" || this.curve(p).kind !== "line") && this.rule({ kind: "tangent", a: m, b: p });
    }
    return { curves: h };
  }
  /** An ellipse from its middle, one tip and its other half axis, made of arcs that run into each other. */
  ellipse(t, n, o) {
    const s = Pe(t, n);
    if (!(s >= 5e-3) || !(o >= 5e-3))
      throw new Error(T("That ellipse is too small."));
    if (Math.abs(s - o) < 1e-9)
      return { curves: [this.circle(this.point(t), s)] };
    const r = (n[0] - t[0]) / s, i = (n[1] - t[1]) / s, a = 16, c = (u, f) => [u * r - f * i, u * i + f * r], l = Array.from({ length: a }, (u, f) => f * Gt / a);
    return this.smooth(l.map((u) => {
      const f = c(s * Math.cos(u), o * Math.sin(u));
      return [t[0] + f[0], t[1] + f[1]];
    }), !0, l.map((u) => {
      const f = -s * Math.sin(u), h = o * Math.cos(u), d = Math.hypot(f, h);
      return c(f / d, h / d);
    }));
  }
  // ---- Changing what is drawn ----
  /** The curves that end in a point. */
  at(t) {
    return this.curves.filter((n) => n.kind !== "circle" && !n.construction && (n.from === t || n.to === t));
  }
  /** Moves one end of a curve along the curve to a new place on it. */
  endAt(t, n, o) {
    if (t.kind === "arc") {
      const s = fn(this, t);
      if (s?.type === "arc") {
        const r = Xt(s, this.points[o]).u;
        t.bulge = Math.tan(s.sweep * (n === "to" ? r : 1 - r) / 4);
      }
    }
    t[n] = o;
  }
  corner(t) {
    for (const o of this.at(t))
      this.release(o.id);
    const n = this.at(t);
    if (n.length !== 2)
      throw new Error(T("Choose a corner where two lines meet."));
    return [n[0], n[1]];
  }
  keepsCorner(t, n, o) {
    this.rule({ kind: "on", point: t, curve: n }), this.rule({ kind: "on", point: t, curve: o });
  }
  /** Rounds a corner between lines and arcs. */
  fillet(t, n, o = n, s) {
    const [r, i] = this.corner(t), a = this.points[t], c = [r, i].map((b) => fn(this, b)), l = (b) => b.type === "line" ? [1, -1].map((g) => {
      const y = Pe(b.a, b.b), w = -(b.b[1] - b.a[1]) / y * n * g, M = (b.b[0] - b.a[0]) / y * n * g;
      return { type: "line", a: [b.a[0] + w, b.a[1] + M], b: [b.b[0] + w, b.b[1] + M] };
    }) : [b.radius + n, Math.abs(b.radius - n)].filter((g) => g > 1e-6).map((g) => ({ ...b, radius: g }));
    let u;
    for (const b of l(c[0]))
      for (const g of l(c[1]))
        for (const y of Si(b, g)) {
          const w = c.map((M) => {
            const x = Xt(M, y);
            return Math.abs(x.d - n) < 1e-6 && x.u > 1e-9 && x.u < 0.999999999 ? Ut(M, x.u) : void 0;
          });
          w[0] && w[1] && (!u || Pe(y, a) < u.d) && (u = { c: y, touch: w, d: Pe(y, a) });
        }
    if (!u)
      throw new Error(T`A radius of ${n} mm does not fit in this corner.`);
    const [f, h] = u.touch.map((b) => this.point(b)), d = Math.atan2(u.touch[0][1] - u.c[1], u.touch[0][0] - u.c[0]);
    let m = Math.atan2(u.touch[1][1] - u.c[1], u.touch[1][0] - u.c[0]) - d;
    m > Math.PI && (m -= Gt), m < -Math.PI && (m += Gt), this.endAt(r, r.from === t ? "from" : "to", f), this.endAt(i, i.from === t ? "from" : "to", h);
    const p = this.arc(f, h, Math.tan(m / 4));
    return this.keepsCorner(t, r.id, i.id), this.rule({ kind: "tangent", a: r.id, b: p }), this.rule({ kind: "tangent", a: i.id, b: p }), this.rule({ kind: "radius", curve: p, value: o }, s), this.prune(), p;
  }
  /** Several corners with one radius that is changed as one. */
  fillets(t, n, o = n) {
    const s = Ko((r) => this.rules.some((i) => Eo(i.id) === r));
    return t.map((r, i) => this.fillet(r, n, o, `${s}x${i}`));
  }
  /** Cuts a corner off, `size` along both sides. */
  chamfer(t, n, o = n) {
    const [s, r] = this.corner(t), i = this.points[t], a = [s, r].map((u) => {
      const f = fn(this, u);
      if (f.type !== "line")
        throw new Error(T("A bevel goes between two straight lines."));
      if (Pe(f.a, f.b) <= n + 1e-6)
        throw new Error(T`A bevel of ${n} mm does not fit in this corner.`);
      const h = u.from === t ? f.b : f.a, d = Pe(i, h);
      return this.point([i[0] + (h[0] - i[0]) * n / d, i[1] + (h[1] - i[1]) * n / d]);
    });
    this.endAt(s, s.from === t ? "from" : "to", a[0]), this.endAt(r, r.from === t ? "from" : "to", a[1]);
    const c = this.line(a[0], a[1]), l = Ko((u) => this.rules.some((f) => Eo(f.id) === u));
    return this.keepsCorner(t, s.id, r.id), a.forEach((u, f) => this.rule({ kind: "distance", a: t, b: u, value: o }, `${l}x${f}`)), c;
  }
  /** Where other curves cut this one (0 to 1 along it), its ends left out. */
  cutsOf(t, n) {
    const o = fn(this, this.curve(t));
    if (!o)
      return [];
    const s = o.type === "arc" && o.full, r = [];
    for (const i of n) {
      if (i.id === t)
        continue;
      const a = fn(this, i);
      if (!a)
        continue;
      const c = Si(o, a).filter((l) => Xt(a, l).d < 1e-5);
      (a.type === "line" || !a.full) && c.push(Ut(a, 0), Ut(a, 1));
      for (const l of c) {
        const u = Xt(o, l);
        u.d < 1e-5 && (s || u.u > 1e-6 && u.u < 1 - 1e-6) && !r.some((f) => Math.abs(f.u - u.u) < 1e-6) && r.push({ u: u.u, by: i });
      }
    }
    return r.sort((i, a) => i.u - a.u);
  }
  /** Which stretch of a curve `trim` would take away at a place (0 to 1 along it; the end may pass 1 on a circle). */
  trimSpan(t, n, o = []) {
    const s = this.curve(t), r = fn(this, s);
    if (!r)
      return;
    const i = this.cutsOf(t, [...this.curves.filter((c) => !c.construction), ...o]).map((c) => c.u), a = Xt(r, n).u;
    if (s.kind === "circle") {
      if (i.length < 2)
        return { from: 0, to: 1 };
      const c = i.find((u) => u > a) ?? i[0] + 1, l = [...i].reverse().find((u) => u <= a) ?? i[i.length - 1] - 1;
      return { from: l < 0 ? l + 1 : l, to: l < 0 ? c + 1 : c };
    }
    return { from: [...i].reverse().find((c) => c <= a) ?? 0, to: i.find((c) => c > a) ?? 1 };
  }
  /** Takes away the stretch of a curve between the curves that cut it. */
  trim(t, n, o = []) {
    this.release(t);
    const s = this.curve(t), r = fn(this, s), i = this.trimSpan(t, n, o);
    if (!r || !i || i.from <= 0 && i.to >= 1) {
      this.remove([t]);
      return;
    }
    const a = this.cutsOf(t, this.curves.filter((p) => !p.construction)), c = (p) => a.find((b) => Math.abs(b.u - p % 1) < 1e-6)?.by, l = (p) => {
      const b = this.point(Ut(r, p % 1)), g = c(p);
      return g && !Ho(g).includes(b) && this.rule({ kind: "on", point: b, curve: g.id }), b;
    };
    if (s.kind === "circle") {
      const p = l(i.to), b = l(i.from), g = Math.tan(Gt * (1 - (i.to - i.from)) / 4);
      this.curves = this.curves.map((y) => y.id === t ? { id: t, kind: "arc", from: p, to: b, bulge: g, ...y.construction ? { construction: !0 } : {} } : y), this.prune();
      return;
    }
    const { from: u, to: f } = s, h = r.type === "arc" ? r.sweep : 0, d = this.rules.filter((p) => (p.kind === "horizontal" || p.kind === "vertical") && [p.a, p.b].includes(u) && [p.a, p.b].includes(f)).map((p) => p.kind), m = (p, b) => {
      for (const g of d)
        this.rule({ kind: g, a: p, b });
    };
    if (this.rules = this.rules.filter((p) => !((p.kind === "horizontal" || p.kind === "vertical" || p.kind === "distance") && [p.a, p.b].includes(u) && [p.a, p.b].includes(f))), i.from <= 0) {
      const p = l(i.to);
      s.from = p, s.kind === "arc" && (s.bulge = Math.tan(h * (1 - i.to) / 4)), m(p, f);
    } else {
      const p = l(i.from);
      if (s.to = p, s.kind === "arc" && (s.bulge = Math.tan(h * i.from / 4)), m(u, p), i.to < 1) {
        const b = l(i.to);
        if (s.kind === "arc") {
          const g = this.arc(b, f, Math.tan(h * (1 - i.to) / 4));
          this.rule({ kind: "concentric", a: t, b: g }), this.rule({ kind: "equal", a: t, b: g });
        } else {
          const g = this.line(b, f);
          d.length && m(b, f), this.rule({ kind: "collinear", a: t, b: g });
        }
      }
    }
    this.prune();
  }
  /** Puts a point on a curve, which becomes two. */
  split(t, n) {
    this.release(t);
    const o = this.open(t), s = fn(this, o), r = Xt(s, n).u;
    if (r < 1e-6 || r > 1 - 1e-6)
      throw new Error(T("Choose a place between the ends of the line."));
    const i = this.point(Ut(s, r)), { to: a } = o;
    return o.to = i, o.kind === "arc" && s.type === "arc" ? (o.bulge = Math.tan(s.sweep * r / 4), this.arc(i, a, Math.tan(s.sweep * (1 - r) / 4), o.construction)) : this.line(i, a, o.construction), this.rules = this.rules.filter((c) => Ua(this.profile, c, (l) => typeof l == "number" ? l : NaN) < 1e-5 || "value" in c && typeof c.value == "string"), this.prune(), i;
  }
  /** The curves that hang together with one, in the order they are walked. */
  chain(t) {
    const n = this.curve(t);
    if (n.kind === "circle")
      return [t];
    const o = [t], s = (r, i) => {
      for (let a = r; ; ) {
        const c = this.at(a).filter((l) => !o.includes(l.id));
        if (this.at(a).length !== 2 || c.length !== 1)
          return;
        i(c[0].id), a = c[0].from === a ? c[0].to : c[0].from;
      }
    };
    return s(n.to, (r) => o.push(r)), s(n.from, (r) => o.unshift(r)), o;
  }
  /** A chain of curves again, `distance` beside it: to the left of its way when positive. */
  offset(t, n, o = Math.abs(n)) {
    const s = Ko((g) => this.rules.some((y) => Eo(y.id) === g)), r = this.curve(t[0]);
    if (r.kind === "circle") {
      const g = r.radius - n;
      if (g < 5e-3)
        throw new Error(T("This offset leaves nothing. Try a smaller distance."));
      const y = this.circle(r.center, g);
      return this.sized(r, g, o, s, n), [y];
    }
    const i = t.map((g) => this.open(g)), a = i.length, c = (g, y) => [g.from, g.to].find((w) => w === y.from || w === y.to), l = a === 1 ? i[0].from : (() => {
      const g = c(i[0], i[1]);
      return a === 2 && [i[1].from, i[1].to].includes(i[0].from) && [i[1].from, i[1].to].includes(i[0].to) ? i[0].from : i[0].from === g ? i[0].to : i[0].from;
    })(), u = [];
    let f = l;
    for (const g of i) {
      const y = g.from === f, w = y ? g.to : g.from;
      u.push({ c: g, on: y, a: f, b: w }), f = w;
    }
    const h = f === l && a > 1, d = u.map(({ c: g, on: y, a: w, b: M }) => {
      const x = this.points[w], $ = this.points[M], E = fn(this, g);
      if (E.type === "line") {
        const S = Pe(x, $), I = -($[1] - x[1]) / S * n, N = ($[0] - x[0]) / S * n;
        return { type: "line", a: [x[0] + I, x[1] + N], b: [$[0] + I, $[1] + N] };
      }
      const v = y ? E.sweep : -E.sweep, A = E.radius - n * Math.sign(v);
      if (A < 5e-3)
        throw new Error(T("This offset leaves nothing. Try a smaller distance."));
      return { type: "arc", center: E.center, radius: A, start: y ? E.start : E.start + E.sweep, sweep: v, full: !1 };
    }), m = (g, y) => {
      const w = d[g], M = d[y], x = Ut(w, 1), $ = Ut(M, 0);
      if (Pe(x, $) < 1e-6)
        return x;
      const E = (A) => A.type === "arc" ? { ...A, full: !0 } : A, v = Si(E(w), E(M)).sort((A, S) => Pe(A, x) + Pe(A, $) - Pe(S, x) - Pe(S, $))[0];
      if (!v || Pe(v, x) > 40 * Math.abs(n))
        throw new Error(T("These lines cannot be offset that far."));
      return v;
    }, p = [];
    for (let g = 0; g <= a; g++)
      p.push(g === 0 ? h ? m(a - 1, 0) : Ut(d[0], 0) : g === a ? h ? p[0] : Ut(d[a - 1], 1) : m(g - 1, g));
    d.forEach((g, y) => {
      const w = p[y], M = p[y + 1];
      if (g.type === "line" ? (M[0] - w[0]) * (g.b[0] - g.a[0]) + (M[1] - w[1]) * (g.b[1] - g.a[1]) <= 1e-9 : Pe(w, M) < 1e-6)
        throw new Error(T("This offset leaves nothing. Try a smaller distance."));
    });
    const b = p.map((g, y) => y === a && h ? "" : this.point(g));
    return h && (b[a] = b[0]), d.map((g, y) => {
      const w = u[y].c;
      if (g.type === "line") {
        const E = this.line(b[y], b[y + 1]);
        return this.rule({ kind: "parallel", a: w.id, b: E }), this.rule({ kind: "line-distance", point: b[y], curve: w.id, value: o }, `${s}x${y}`), E;
      }
      const M = (E) => Math.atan2(E[1] - g.center[1], E[0] - g.center[0]);
      let x = M(p[y + 1]) - M(p[y]);
      for (; x * Math.sign(g.sweep) <= 0; )
        x += Gt * Math.sign(g.sweep);
      for (; Math.abs(x) > Gt; )
        x -= Gt * Math.sign(x);
      const $ = this.arc(b[y], b[y + 1], Math.tan(x / 4));
      return this.rule({ kind: "concentric", a: w.id, b: $ }), $;
    });
  }
  sized(t, n, o, s, r) {
    const i = this.curves[this.curves.length - 1];
    this.rule({ kind: "diameter", curve: i.id, value: at(2 * n) }, s);
  }
  /** Copies of curves with their points moved by `place`; rules among them are copied too when `rules`. */
  copy(t, n, o = {}) {
    const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = (l) => (s.has(l) || s.set(l, this.point(n(this.points[l]))), s.get(l)), a = /* @__PURE__ */ new Map(), c = [];
    if (o.rules && !o.turned && (o.scale ?? 1) === 1)
      for (const l of [...this.made]) {
        const u = Lt(this, l.id);
        if (l.kind !== "text" && l.kind !== "curve" || !u.length || !u.every((d) => t.includes(d.id)))
          continue;
        const f = this.newMaker(), h = (d) => {
          if (cn(this, d) !== l)
            return i(d);
          const m = f + d.slice(6);
          if (!s.has(d)) {
            s.set(d, m);
            const p = n(this.points[d]);
            this.points[m] = [at(p[0]), at(p[1])];
          }
          return m;
        };
        for (const d of u) {
          const m = f + d.id.slice(6);
          r.set(d.id, m), this.curves.push(d.kind === "circle" ? { ...d, id: m, center: h(d.center) } : { ...d, id: m, from: h(d.from), to: h(d.to) });
        }
        this.made.push(l.kind === "text" ? { ...l, id: f, at: h(l.at), drawn: { ...l.drawn, at: [...this.points[h(l.at)]] }, ...l.letters ? { letters: l.letters.map((d) => ({ ...d, at: n(d.at) })) } : {} } : { ...structuredClone(l), id: f, through: l.through.map(h) }), a.set(l.id, f), l.kind === "text" && l.along && c.push(f), t = t.filter((d) => !u.some((m) => m.id === d));
      }
    for (const l of t) {
      const u = this.curve(l), f = !!u.construction;
      r.set(l, u.kind === "circle" ? this.circle(i(u.center), u.radius * (o.scale ?? 1), f) : u.kind === "arc" ? this.arc(i(u.from), i(u.to), o.turned ? -u.bulge : u.bulge, f) : this.line(i(u.from), i(u.to), f));
    }
    for (const l of c) {
      const u = this.made.find((h) => h.id === l);
      if (u?.kind !== "text" || !u.along)
        continue;
      const f = u.along.map((h) => a.get(h) ?? r.get(h));
      f.every((h) => h !== void 0) ? u.along = f : this.release(l);
    }
    if (o.rules)
      for (const l of [...this.rules]) {
        const u = rr(l);
        if (l.kind === "fix" || !u.points.every((d) => s.has(d)) || !u.curves.every((d) => r.has(d)))
          continue;
        const f = { ...l };
        delete f.id;
        for (const d of ["a", "b", "point", "curve", "about"]) {
          const m = f[d];
          typeof m == "string" && (f[d] = (u.points.includes(m) ? s : r).get(m) ?? m);
        }
        const h = { ...f };
        Ua(this.profile, h, (d) => typeof d == "number" ? d : NaN) < 1e-5 && this.rule(f);
      }
    return { curves: r, points: s };
  }
  /** The other side of a line; both sides stay the same. */
  mirror(t, n) {
    const o = fn(this, this.curve(n));
    if (o?.type !== "line")
      throw new Error(T("Choose a straight line to mirror about."));
    const s = Pe(o.a, o.b), r = (o.b[0] - o.a[0]) / s, i = (o.b[1] - o.a[1]) / s, a = (l) => {
      const u = (l[0] - o.a[0]) * r + (l[1] - o.a[1]) * i, f = [o.a[0] + u * r, o.a[1] + u * i];
      return [2 * f[0] - l[0], 2 * f[1] - l[1]];
    }, c = this.copy(t.filter((l) => l !== n), a, { turned: !0 });
    for (const [l, u] of c.points)
      l !== u && this.rule({ kind: "symmetric", a: l, b: u, about: n });
    for (const [l, u] of c.curves)
      l !== u && this.curve(l).kind !== "line" && this.rule({ kind: "equal", a: l, b: u });
    return [...c.curves.values()];
  }
  /** Moves, turns, sizes or flips curves; rules that no longer hold are given up, sizes grow along. */
  transform(t, n, o = {}) {
    const { scale: s = 1 } = o, r = new Map(t.flatMap((h) => {
      const d = cn(this, h);
      return d ? [[d.id, d]] : [];
    }));
    if (r.size) {
      const h = n([0, 0]), d = (y, w) => {
        const M = n([y, w]);
        return [M[0] - h[0], M[1] - h[1]];
      }, m = d(1, 0), p = Math.atan2(m[1], m[0]) * 180 / Math.PI;
      t = t.filter((y) => !cn(this, y));
      const b = /* @__PURE__ */ new Set();
      for (const y of r.values()) {
        if (y.kind === "text" && !o.turned) {
          b.add(y.at);
          const M = o.value ?? ((x) => Number(x));
          s !== 1 && (y.size = at(M(y.size) * s)), Math.abs(p) > 1e-9 && (y.angle = at(M(y.angle, "deg") + p));
          continue;
        }
        if (y.kind === "curve") {
          y.through.forEach((M) => b.add(M)), y.handles = y.handles?.map((M) => M && [...d(M[0], M[1]), ...d(M[2], M[3])].map(at));
          continue;
        }
        if ((y.kind === "rows" || y.kind === "round") && Cp(this, y.of).every((x) => t.includes(x.id) || r.has(cn(this, x.id)?.id ?? "")) && !o.turned && (y.kind === "round" || s === 1 && Math.abs(p) < 1e-9)) {
          y.kind === "round" && b.add(y.middle);
          continue;
        }
        const w = Lt(this, y.id).map((M) => M.id);
        this.release(y.id), t = [...t, ...w];
      }
      const g = new Set(t.map((y) => this.curve(y)).flatMap(Ho));
      for (const y of b)
        if (!g.has(y) && !cn(this, y)) {
          const w = n(this.points[y]);
          this.points[y] = [at(w[0]), at(w[1])], this.rules = this.rules.filter((M) => !(M.kind === "fix" && M.point === y));
        }
    }
    const { scale: i = 1, value: a = (h) => typeof h == "number" ? h : NaN } = o, c = t.map((h) => this.curve(h)), l = new Set(c.flatMap(Ho)), u = new Set(t);
    for (const h of this.rules)
      if (i !== 1 && "value" in h && h.kind !== "angle") {
        const { points: d, curves: m } = rr(h);
        d.every((p) => l.has(p)) && m.every((p) => u.has(p)) && (h.value = typeof h.value == "number" ? at(h.value * i) : `(${h.value}) * ${at(i)}`);
      }
    for (const h of l) {
      const d = n(this.points[h]);
      this.points[h] = [at(d[0]), at(d[1])];
    }
    for (const h of c)
      h.kind === "circle" ? h.radius = at(h.radius * i) : h.kind === "arc" && o.turned && (h.bulge = -h.bulge);
    this.made.length && this.remake(a);
    const f = this.profile;
    this.rules = this.rules.filter((h) => {
      try {
        return Ua(f, h, a) < 1e-4;
      } catch {
        return !1;
      }
    }), this.prune();
  }
  /** Whether lines at a point run into each other smoothly; asked to, or to be a corner again. */
  smoothAt(t, n) {
    const [o, s] = this.corner(t);
    if (!n) {
      this.rules = this.rules.filter((r) => !(r.kind === "tangent" && [r.a, r.b].includes(o.id) && [r.a, r.b].includes(s.id)));
      return;
    }
    if (o.kind === "line" && s.kind === "line") {
      const r = (p) => Pe(this.points[p.from], this.points[p.to]), i = r(o) <= r(s) ? o : s, a = i === o ? s : o, c = this.points[t], l = this.points[i.from === t ? i.to : i.from], u = this.points[a.from === t ? a.to : a.from], f = [c[0] - u[0], c[1] - u[1]], h = [l[0] - c[0], l[1] - c[1]], d = Math.atan2(f[0] * h[1] - f[1] * h[0], f[0] * h[0] + f[1] * h[1]);
      if (Math.abs(d) < 1e-6 || Math.abs(d) > Math.PI - 1e-3)
        throw new Error(T("These lines already run straight on."));
      const m = Math.tan(d / 2) * (i.from === t ? 1 : -1);
      this.curves = this.curves.map((p) => p.id === i.id ? { id: p.id, kind: "arc", from: i.from, to: i.to, bulge: m } : p), this.rules = this.rules.filter((p) => !((p.kind === "horizontal" || p.kind === "vertical") && [p.a, p.b].includes(i.from) && [p.a, p.b].includes(i.to)) && !((p.kind === "parallel" || p.kind === "perpendicular" || p.kind === "collinear" || p.kind === "angle" || p.kind === "equal") && (p.a === i.id || p.b === i.id)));
    }
    this.rule({ kind: "tangent", a: o.id, b: s.id });
  }
  /** A line bent into an arc through a place, or an arc bent further. */
  bend(t, n) {
    this.release(t);
    const o = this.open(t), s = this.points[o.from], r = this.points[o.to], i = Pe(s, r), a = 2 * ((r[1] - s[1]) * (n[0] - (s[0] + r[0]) / 2) - (r[0] - s[0]) * (n[1] - (s[1] + r[1]) / 2)) / (i * i), c = Math.abs(a) * i / 2 < 0.01 ? 0 : Math.max(-50, Math.min(50, a)), l = (u) => (u.kind === "horizontal" || u.kind === "vertical") && [u.a, u.b].includes(o.from) && [u.a, u.b].includes(o.to);
    this.curves = this.curves.map((u) => u.id !== t ? u : c ? { id: t, kind: "arc", from: o.from, to: o.to, bulge: c, ...o.construction ? { construction: !0 } : {} } : { id: t, kind: "line", from: o.from, to: o.to, ...o.construction ? { construction: !0 } : {} }), o.kind === "line" && c && (this.rules = this.rules.filter((u) => !l(u) && !(["parallel", "perpendicular", "collinear", "angle", "equal", "line-distance"].includes(u.kind) && ("a" in u && (u.a === t || u.b === t) || "curve" in u && u.curve === t)))), o.kind === "arc" && !c && (this.rules = this.rules.filter((u) => !(["radius", "diameter", "concentric", "equal", "tangent"].includes(u.kind) && ("a" in u && (u.a === t || u.b === t) || "curve" in u && u.curve === t))));
  }
  /** Points where nothing is joined: why an area is not closed. */
  get ends() {
    return Ah(this).ends;
  }
}
function i0(e, t) {
  if (e.kind === "drawing")
    return structuredClone(e);
  if (e.kind === "space")
    return xf(e.id);
  const n = new r0(xf(e.id)), o = (l) => Ht(l, t), s = (l, u, f) => {
    const h = l.map((m) => n.point(m)), d = [];
    for (let m = 0; m < (f ? l.length : l.length - 1); m++)
      d.push(n.arc(h[m], h[(m + 1) % l.length], u?.[m] ?? 0));
    return { ids: h, curves: d };
  }, r = (l, u) => {
    const f = n.circle(n.point([o(l[0]), o(l[1])]), o(u));
    return typeof u == "string" && n.rule({ kind: "radius", curve: f, value: u }), f;
  };
  if (e.kind === "rectangle") {
    const l = o(e.width) / 2, u = o(e.depth) / 2, { corners: f } = n.centredRectangle([0, 0], [l, u]);
    n.rule({ kind: "fix", point: n.point([0, 0]), at: [0, 0] }), n.rule({ kind: "distance", a: f[0], b: f[1], value: e.width }), n.rule({ kind: "distance", a: f[1], b: f[2], value: e.depth });
  } else if (e.kind === "circle")
    r(e.center ?? [0, 0], e.radius);
  else if (e.kind === "path")
    s(Ap(e, t), e.bulges, !1);
  else
    for (const l of e.kind === "region" ? e.loops : [e]) {
      if (l.kind === "circle") {
        r(l.center, l.radius);
        continue;
      }
      const { ids: u, curves: f } = s(l.points, l.bulges, !0);
      u.forEach((p, b) => {
        const g = u[(b + 1) % u.length], y = n.points[p], w = n.points[g];
        n.curve(f[b]).kind === "line" && (y[1] === w[1] ? n.rule({ kind: "horizontal", a: p, b: g }) : y[0] === w[0] && n.rule({ kind: "vertical", a: p, b: g }));
      });
      const h = l.vertexIds, d = (p) => u[h.indexOf(p)], m = (p) => f[h.indexOf(p[0])];
      if (h)
        for (const p of l.relations ?? []) {
          const b = n.curve("edge" in p ? m(p.edge) : f[0]);
          p.kind === "horizontal" || p.kind === "vertical" ? n.rule({ kind: p.kind, a: b.from, b: b.to }) : p.kind === "length" ? n.rule({ kind: "distance", a: b.from, b: b.to, value: p.length }) : p.kind === "radius" ? n.rule({ kind: "radius", curve: b.id, value: p.radius }) : p.kind === "angle" ? n.rule({ kind: "angle", a: b.id, b: m(p.other), value: p.angle }) : p.kind === "midpoint" ? n.rule({ kind: "midpoint", point: d(p.point), curve: b.id }) : p.kind === "symmetric" ? n.rule({ kind: "symmetric", a: d(p.point), b: d(p.otherPoint), about: m(p.axis) }) : "other" in p && n.rule({ kind: p.kind === "arc-tangent" ? "tangent" : p.kind, a: b.id, b: m(p.other) });
        }
    }
  const i = n.profile, a = /* @__PURE__ */ new Map();
  Object.keys(i.points).forEach((l, u) => a.set(l, `p${u + 1}`)), i.curves.forEach((l, u) => a.set(l.id, `c${u + 1}`));
  const c = (l) => a.get(l) ?? l;
  return {
    ...i,
    points: Object.fromEntries(Object.entries(i.points).map(([l, u]) => [c(l), u])),
    curves: i.curves.map((l) => l.kind === "circle" ? { ...l, id: c(l.id), center: c(l.center) } : { ...l, id: c(l.id), from: c(l.from), to: c(l.to) }),
    ...i.rules ? { rules: i.rules.map((l, u) => {
      const f = { ...l };
      for (const h of ["a", "b", "point", "curve", "about"])
        typeof f[h] == "string" && (f[h] = c(f[h]));
      return f.id = `r${u + 1}`, f;
    }) } : {}
  };
}
const ln = (e) => {
  const t = Number(e);
  return Number.isFinite(t) ? t : NaN;
};
function a0(e, t = { maxLoops: 16, maxPoints: 256 }) {
  const n = Ns(e.properties.get("Geometry")?.element, "GeometryList");
  if (!n)
    return { problem: T("the sketch has no geometry") };
  const o = [], s = [], r = /* @__PURE__ */ new Set();
  for (const f of bc(n, "Geometry")) {
    const h = f.attributes.type ?? "";
    if (!(Ns(f, "Construction")?.attributes.value === "1" || /1.$/.test(bc(Ns(f, "GeoExtensions"), "GeoExtension").find((m) => m.attributes.type === "Sketcher::SketchGeometryExtension")?.attributes.geometryModeFlags ?? "") || h === "Part::GeomPoint"))
      if (h === "Part::GeomLineSegment") {
        const m = Ns(f, "LineSegment");
        if (!m) {
          r.add(h);
          continue;
        }
        const p = [ln(m.attributes.StartX), ln(m.attributes.StartY)], b = [ln(m.attributes.EndX), ln(m.attributes.EndY)];
        if ([...p, ...b].some(Number.isNaN))
          return { problem: T("a line of the sketch has no valid ends") };
        if (Math.hypot(b[0] - p[0], b[1] - p[1]) < 1e-9)
          continue;
        o.push({ a: p, b, bulge: 0 });
      } else if (h === "Part::GeomArcOfCircle" || h === "Part::GeomCircle") {
        const m = Ns(f, h === "Part::GeomCircle" ? "Circle" : "ArcOfCircle");
        if (!m) {
          r.add(h);
          continue;
        }
        const p = [ln(m.attributes.CenterX), ln(m.attributes.CenterY)], b = ln(m.attributes.Radius), g = ln(m.attributes.NormalZ), y = ln(m.attributes.AngleXU) || 0;
        if (p.some(Number.isNaN) || !(b > 0))
          return { problem: T("an arc of the sketch has no valid centre or radius") };
        if (Math.abs(ln(m.attributes.NormalX) || 0) > 1e-9 || Math.abs(ln(m.attributes.NormalY) || 0) > 1e-9 || !(Math.abs(g) > 0.999999))
          return { problem: T("an arc of the sketch does not lie in the sketch plane") };
        if (h === "Part::GeomCircle") {
          s.push({ kind: "circle", center: p, radius: b });
          continue;
        }
        const w = g > 0 ? 1 : -1, M = ln(m.attributes.StartAngle), x = ln(m.attributes.EndAngle);
        if (Number.isNaN(M) || Number.isNaN(x))
          return { problem: T("an arc of the sketch has no valid angles") };
        let $ = x - M;
        for (; $ <= 0; )
          $ += 2 * Math.PI;
        for (; $ > 2 * Math.PI; )
          $ -= 2 * Math.PI;
        const E = (v) => {
          const A = y + w * v;
          return [p[0] + b * Math.cos(A), p[1] + b * Math.sin(A)];
        };
        o.push({ a: E(M), b: E(M + $), bulge: w * Math.tan($ / 4) });
      } else
        r.add(h.replace(/^Part::Geom/, ""));
  }
  if (r.size)
    return { problem: T`the sketch has geometry CrispCAD does not replay (${[...r].join(", ")})` };
  const a = 1e-6 * Math.max(1, ...o.flatMap((f) => [...f.a, ...f.b].map(Math.abs))), c = [...s], l = new Array(o.length).fill(!1), u = (f, h) => Math.hypot(f[0] - h[0], f[1] - h[1]) <= a;
  for (let f = 0; f < o.length; f++) {
    if (l[f])
      continue;
    l[f] = !0;
    const h = [o[f].a], d = [o[f].bulge];
    let m = o[f].b;
    for (let p = 0; !u(m, h[0]); p++) {
      if (p > o.length)
        return { problem: T("the sketch outline does not close") };
      const b = [];
      for (let w = 0; w < o.length; w++)
        !l[w] && (u(o[w].a, m) || u(o[w].b, m)) && b.push(w);
      if (b.length !== 1)
        return { problem: b.length ? T("the sketch outline branches (more than two sides meet at a point)") : T("the sketch outline does not close") };
      const g = b[0], y = o[g];
      l[g] = !0, u(y.a, m) ? (h.push(y.a), d.push(y.bulge), m = y.b) : (h.push(y.b), d.push(y.bulge ? -y.bulge : 0), m = y.a);
    }
    if (h.length < 2 || h.length === 2 && d.every((p) => p === 0))
      return { problem: T("the sketch outline does not enclose an area") };
    if (h.length > t.maxPoints)
      return { problem: T`a sketch outline has more than ${t.maxPoints} corners` };
    c.push({ kind: "outline", points: h, bulges: d });
  }
  for (const f of c)
    if (f.kind === "outline") {
      for (let h = 0; h < f.points.length; h++)
        for (let d = h + 1; d < f.points.length; d++)
          if (u(f.points[h], f.points[d]))
            return { problem: T("the sketch outline touches itself") };
    }
  return c.length ? c.length > t.maxLoops ? { problem: T`the sketch has more than ${t.maxLoops} closed outlines` } : { loops: c } : { problem: T("the sketch has no closed outline") };
}
function c0(e) {
  if (e.kind === "circle")
    return Array.from({ length: 48 }, (n, o) => [e.center[0] + e.radius * Math.cos(o * Math.PI / 24), e.center[1] + e.radius * Math.sin(o * Math.PI / 24)]);
  const t = [];
  return e.points.forEach((n, o) => {
    t.push(n);
    const s = e.points[(o + 1) % e.points.length], r = e.bulges[o];
    r && t.push([(n[0] + s[0] + (s[1] - n[1]) * r) / 2, (n[1] + s[1] - (s[0] - n[0]) * r) / 2]);
  }), t;
}
const l0 = ([e, t], n) => {
  let o = !1;
  for (let s = 0, r = n.length - 1; s < n.length; r = s++) {
    const [i, a] = n[s], [c, l] = n[r];
    a > t != l > t && e < i + (t - a) * (c - i) / (l - a) && (o = !o);
  }
  return o;
}, f0 = (e) => Math.abs(e.reduce((t, [n, o], s) => {
  const [r, i] = e[(s + 1) % e.length];
  return t + n * i - r * o;
}, 0) / 2);
function u0(e) {
  const t = e.map(c0), n = t.map(f0), o = (a) => e[a].kind === "circle" ? [e[a].center[0] + e[a].radius, e[a].center[1]] : t[a][0], s = e.map((a, c) => e.map((l, u) => u).filter((l) => l !== c && n[l] > n[c] && l0(o(c), t[l]))), r = s.map((a) => a.length), i = /* @__PURE__ */ new Map();
  return e.forEach((a, c) => {
    r[c] % 2 === 0 && i.set(c, [a]);
  }), e.forEach((a, c) => {
    if (r[c] % 2 === 0)
      return;
    const l = s[c].filter((u) => r[u] === r[c] - 1).sort((u, f) => n[u] - n[f])[0];
    i.get(l)?.push(a);
  }), [...i.values()];
}
const h0 = /^(App::(Origin|Line|Plane|Point)|Part::Datum|PartDesign::(Plane|Line|Point|CoordinateSystem|ShapeBinder|SubShapeBinder))/, Ti = /* @__PURE__ */ new Set(["App::Part", "App::DocumentObjectGroup", "App::DocumentObjectGroupPython"]), d0 = /* @__PURE__ */ new Set(["mm", "cm", "m", "in", "deg", "rad"]), vc = (e, t) => [
  e[3] * t[0] + e[0] * t[3] + e[1] * t[2] - e[2] * t[1],
  e[3] * t[1] - e[0] * t[2] + e[1] * t[3] + e[2] * t[0],
  e[3] * t[2] + e[0] * t[1] - e[1] * t[0] + e[2] * t[3],
  e[3] * t[3] - e[0] * t[0] - e[1] * t[1] - e[2] * t[2]
], Aa = (e, t) => {
  const n = vc(vc(e, [t[0], t[1], t[2], 0]), [-e[0], -e[1], -e[2], e[3]]);
  return [n[0], n[1], n[2]];
};
function Fn(e, t) {
  const n = Aa(e.rotation, t.position);
  return { position: [n[0] + e.position[0], n[1] + e.position[1], n[2] + e.position[2]], rotation: vc(e.rotation, t.rotation) };
}
function m0(e) {
  const t = [-e.rotation[0], -e.rotation[1], -e.rotation[2], e.rotation[3]];
  return { position: Aa(t, [-e.position[0], -e.position[1], -e.position[2]]), rotation: t };
}
const mv = (e) => e.position.every((t) => Math.abs(t) < 1e-12) && Math.abs(Math.abs(e.rotation[3]) - 1) < 1e-12;
function p0(e, t) {
  let n = e.replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z]+/, "").slice(0, 36) || "p";
  (d0.has(n) || ["constructor", "prototype"].includes(n)) && (n = `${n}_`);
  let o = n;
  for (let s = 2; t.has(o); s++)
    o = `${n.slice(0, 34)}_${s}`;
  return t.add(o), o;
}
const g0 = { "": { unit: "scalar", factor: 1 }, mm: { unit: "mm", factor: 1 }, cm: { unit: "mm", factor: 10 }, m: { unit: "mm", factor: 1e3 }, in: { unit: "mm", factor: 25.4 }, '"': { unit: "mm", factor: 25.4 }, ft: { unit: "mm", factor: 304.8 }, "°": { unit: "deg", factor: 1 }, deg: { unit: "deg", factor: 1 }, rad: { unit: "deg", factor: 180 / Math.PI } };
function b0(e) {
  const t = /^=?\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*(mm|cm|m|in|"|ft|°|deg|rad)?\s*$/.exec(e.trim());
  if (!t)
    return;
  const n = g0[t[2] ?? ""];
  return { value: Number(t[1]) * n.factor, unit: n.unit };
}
function y0(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = [], s = /* @__PURE__ */ new Set(), r = (i, a, c, l) => {
    const u = p0(a, s);
    t.push({ name: u, source: `${i.label}.${a}`, value: c, unit: l });
    for (const f of /* @__PURE__ */ new Set([i.name, i.label]))
      for (const h of [`${f}.${a}`, `<<${f}>>.${a}`])
        n.set(h, u);
  };
  for (const i of e.objects)
    if (i.type === "Spreadsheet::Sheet") {
      const a = Ns(i.properties.get("cells")?.element, "Cells"), c = [];
      for (const l of bc(a, "Cell")) {
        const u = l.attributes.alias, f = l.attributes.content ?? "", h = l.attributes.address ?? "";
        if (!u)
          continue;
        const d = i.properties.get(u) ?? i.properties.get(h);
        let m = Mo(d), p = /Length|Distance/.test(d?.type ?? "") ? "mm" : /Angle/.test(d?.type ?? "") ? "deg" : "scalar";
        const b = b0(f);
        if (m === void 0 && b ? (m = b.value, p = b.unit) : b && p === "scalar" && (p = b.unit), m === void 0) {
          c.push(u);
          continue;
        }
        r(i, u, m, p);
      }
      c.length && o.push(T`${i.label}: ${c.length} aliased cells hold no number and were not made parameters (${c.slice(0, 6).join(", ")}).`);
    } else if (i.type === "App::VarSet")
      for (const a of i.properties.values()) {
        if (["Label", "Label2", "ExpressionEngine", "Visibility"].includes(a.name) || !/Float|Length|Distance|Angle|Integer|Quantity|Percent/.test(a.type))
          continue;
        const c = Mo(a);
        c !== void 0 && r(i, a.name, c, /Length|Distance/.test(a.type) ? "mm" : /Angle/.test(a.type) ? "deg" : "scalar");
      }
  return { params: t, refs: n, notes: o };
}
function Bh(e, t, n) {
  let o = "", s = e.trim(), r = !1;
  const i = /^(<<[^>]{1,120}>>|[A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)/;
  for (; s.length; ) {
    let a;
    if (a = /^\s+/.exec(s)) {
      o += " ", s = s.slice(a[0].length);
      continue;
    }
    if (a = i.exec(s)) {
      const c = t.get(`${a[1]}.${a[2]}`);
      if (!c)
        return;
      o += c, r = !0, s = s.slice(a[0].length);
      continue;
    }
    if (a = /^((?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*(mm|cm|m|in|deg|°|rad)?(?![A-Za-z_])/.exec(s)) {
      o += a[2] ? `${a[1]} ${a[2] === "°" ? "deg" : a[2]}` : a[1], s = s.slice(a[0].length);
      continue;
    }
    if (a = /^[-+*/()]/.exec(s)) {
      o += a[0], s = s.slice(1);
      continue;
    }
    return;
  }
  if (r)
    return o.replace(/\s+/g, " ").trim();
}
function Ha(e, t, n, o) {
  const s = Mo(e.properties.get(t)) ?? 0, r = El(e).get(t);
  if (r === void 0)
    return { value: s };
  const i = Bh(r, n);
  return i ? { value: s, expression: i } : { value: s, unbound: r };
}
function M0(e, t, n) {
  const o = Ai(t.properties.get("Shape")), s = t.type, r = Ai(t.properties.get("AddSubShape")), i = /^PartDesign::(Pocket|Groove|Hole|Subtractive)/.test(s) ? "subtract" : /^PartDesign::(Pad|Revolution|Additive|Loft|Pipe|Helix)/.test(s) ? "union" : void 0, a = r && i ? { tool: { shape: r, operation: i } } : {};
  if (s === "PartDesign::Pad" || s === "PartDesign::Pocket") {
    const c = ff(t.properties.get("Profile")), l = c ? e.byName.get(c.object) : void 0, u = rs(l?.properties.get("Placement")) ?? wn;
    let f;
    const h = l ? l.type !== "Sketcher::SketchObject" ? { problem: T`its profile is a ${l.type}, not a sketch` } : c.subs.some((E) => E) ? { problem: T("it uses only some faces of its sketch") } : a0(l) : { problem: T("its profile is missing") };
    Math.abs(Mo(t.properties.get("TaperAngle")) ?? 0) > 1e-9 || Math.abs(Mo(t.properties.get("TaperAngle2")) ?? 0) > 1e-9 ? f = T("it is tapered") : ko(t.properties.get("UseCustomVector")) ? f = T("it runs along a custom direction") : Math.abs(Mo(t.properties.get("Offset")) ?? 0) > 1e-9 && (f = T("it has an offset"));
    const d = ja(t.properties.get("SideType")) ?? "0", m = /two/i.test(d) || d === "1", p = /symm/i.test(d) || d === "2", b = m ? "TwoLengths" : ja(t.properties.get("Type")) ?? "0", g = l ? [...oi(l.properties.get("AttachmentSupport")), ...oi(l.properties.get("Support"))] : [], y = [...new Set(g.map((E) => E.object))];
    let w = y.length === 1 ? y[0] : void 0, M, x;
    const $ = (E) => {
      const v = El(E);
      for (const [A, S] of [["AttachmentOffset.Base.z", "AttachmentOffset"], ["Placement.Base.z", "Placement"]]) {
        const I = v.get(A);
        if (I === void 0)
          continue;
        const N = rs(E.properties.get(S))?.position[2] ?? 0, k = Bh(I, n);
        return k ? { value: N, expression: k } : { value: N, unbound: I };
      }
    };
    if (l && (x = $(l)), w) {
      const E = e.byName.get(w);
      if (E?.type === "PartDesign::Plane") {
        M = E.label, x || (x = $(E));
        const v = [...new Set([...oi(E.properties.get("AttachmentSupport")), ...oi(E.properties.get("Support"))].map((A) => A.object))];
        w = v.length === 1 ? v[0] : void 0;
      } else if (E && !/^App::(Origin|Plane|Line|Point)$/.test(E.type)) {
        const v = g.find((A) => A.object === w && A.sub)?.sub;
        M = v ? `${E.label} (${v})` : E.label;
      }
    }
    return {
      kind: s === "PartDesign::Pad" ? "pad" : "pocket",
      object: t,
      shape: o,
      sketch: l,
      loops: h,
      plane: u,
      type: b,
      length: Ha(t, "Length", n),
      length2: Ha(t, "Length2", n),
      midplane: p || !!ko(t.properties.get("Midplane")),
      reversed: !!ko(t.properties.get("Reversed")),
      ...w ? { attachedTo: w } : {},
      ...M ? { attachedLabel: M } : {},
      ...x ? { planeOffset: x } : {},
      ...f ? { problem: f } : {},
      ...a
    };
  }
  if (s === "PartDesign::Fillet" || s === "PartDesign::Chamfer") {
    const c = ff(t.properties.get("Base")), l = !!ko(t.properties.get("UseAllEdges")), u = s === "PartDesign::Chamfer" ? ja(t.properties.get("ChamferType")) : void 0, f = c ? Ai(e.byName.get(c.object)?.properties.get("Shape")) : void 0;
    return {
      kind: s === "PartDesign::Fillet" ? "fillet" : "chamfer",
      object: t,
      shape: o,
      base: c?.object,
      ...f ? { baseShape: f } : {},
      edges: c?.subs.filter((h) => h) ?? [],
      allEdges: l,
      size: Ha(t, s === "PartDesign::Fillet" ? "Radius" : "Size", n),
      ...u !== void 0 ? { chamferType: u } : {}
    };
  }
  return { kind: "other", object: t, shape: o, ...a };
}
function w0(e, t, n, o) {
  const s = e.byName.get(Gi(t.properties.get("Tip")) ?? "");
  if (!s)
    return;
  const r = [];
  for (let c = s; c; ) {
    if (r.includes(c) || r.length > 1e4)
      return;
    r.unshift(c);
    const l = Gi(c.properties.get("BaseFeature"));
    if (c = l ? e.byName.get(l) : void 0, c && !$l(t.properties.get("Group")).includes(c.name)) {
      r.unshift(c);
      break;
    }
  }
  const i = r.filter((c) => !ko(c.properties.get("Suppressed"))).map((c) => M0(e, c, n)), a = r.filter((c) => ko(c.properties.get("Suppressed")));
  return a.length && o.push(T`${t.label}: ${a.length} suppressed features are left out, as in FreeCAD (${a.map((c) => c.label).slice(0, 6).join(", ")}).`), i;
}
function Uh(e, t, n = 0) {
  const o = (c) => Mo(e.properties.get(c)), s = rs(e.properties.get("Placement")) ?? wn, r = [...El(e).values()], i = (c, l) => {
    const u = o(c);
    return u === void 0 || Math.abs(u - l) < 1e-9;
  };
  if (e.type === "Part::Box") {
    const c = o("Length"), l = o("Width"), u = o("Height");
    if (c && l && u && c > 0 && l > 0 && u > 0)
      return { kind: "box", size: [c, l, u], placement: s, unbound: r };
  }
  if (e.type === "Part::Cylinder" && i("Angle", 360)) {
    const c = o("Radius"), l = o("Height");
    if (c && l && c > 0 && l > 0)
      return { kind: "cylinder", radius: c, height: l, placement: s, unbound: r };
  }
  if (e.type === "Part::Sphere" && i("Angle1", -90) && i("Angle2", 90) && i("Angle3", 360)) {
    const c = o("Radius");
    if (c && c > 0)
      return { kind: "sphere", radius: c, placement: s, unbound: r };
  }
  const a = e.type === "Part::Cut" ? "subtract" : e.type === "Part::Fuse" || e.type === "Part::MultiFuse" ? "union" : e.type === "Part::Common" || e.type === "Part::MultiCommon" ? "intersect" : void 0;
  if (a && t && n < 8) {
    const l = (e.properties.has("Shapes") ? $l(e.properties.get("Shapes")) : [Gi(e.properties.get("Base")), Gi(e.properties.get("Tool"))].filter((f) => !!f)).map((f) => t.byName.get(f));
    if (l.length < 2 || l.some((f) => !f))
      return;
    const u = l.map((f) => Uh(f, t, n + 1));
    return u.some((f) => !f) ? void 0 : { kind: "boolean", operation: a, operands: u, labels: l.map((f) => f.label), placement: s, unbound: r };
  }
}
function x0(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.objects)
    if (!(Ti.has(n.type) || n.type === "PartDesign::Body" || n.type.startsWith("App::Link")))
      for (const o of n.properties.values()) {
        if (!/^App::PropertyLink/.test(o.type) || /Hidden|Child/.test(o.type) || ["ExpressionEngine", "AttachmentSupport", "Support", "MapPathParameter"].includes(o.name))
          continue;
        const s = o.element.children[0];
        if (s)
          if (s.name === "Link" || s.name === "LinkSub")
            s.attributes.value && t.add(s.attributes.value);
          else
            for (const r of s.children) {
              const i = r.attributes.value ?? r.attributes.obj;
              i && t.add(i);
            }
      }
  return t;
}
function v0(e) {
  const t = [], n = [], o = [], s = [], { params: r, refs: i, notes: a } = y0(e);
  t.push(...a);
  const c = /* @__PURE__ */ new Map();
  for (const p of e.objects)
    if (Ti.has(p.type) || p.type === "PartDesign::Body")
      for (const b of $l(p.properties.get("Group")))
        c.has(b) || c.set(b, p);
  const l = (p) => {
    const b = [];
    for (let g = c.get(p.name); g && b.length < 64 && !b.includes(g); g = c.get(g.name))
      b.unshift(g);
    return b;
  }, u = x0(e);
  let f = 0, h = 0;
  const d = /* @__PURE__ */ new Set(), m = (p) => e.views.get(p.name)?.visible ?? ko(p.properties.get("Visibility"));
  for (const p of e.objects) {
    const b = p.type, g = l(p), y = g.some((I) => I.type === "PartDesign::Body");
    if (h0.test(b) || y || Ti.has(b)) {
      Ti.has(b) || f++;
      continue;
    }
    if (b === "Spreadsheet::Sheet" || b === "App::VarSet" || b === "App::TextDocument" || b === "App::MaterialObjectPython" || b.startsWith("TechDraw::"))
      continue;
    if (b === "Sketcher::SketchObject") {
      u.has(p.name) || n.push({ label: p.label, type: b, reason: T("a sketch on its own (no solid)") });
      continue;
    }
    if (b === "App::Link") {
      let I = wn;
      for (const C of g)
        C.type === "App::Part" && (I = Fn(I, rs(C.properties.get("Placement")) ?? wn));
      const k = ((C) => {
        let P = C, _ = wn, F = !1;
        const O = /* @__PURE__ */ new Set();
        for (let z = 0; z < 8; z++) {
          if (O.has(P.name))
            return T("the link refers to itself");
          if (O.add(P.name), (Mo(P.properties.get("ElementCount")) ?? 0) > 0)
            return T("link arrays are not imported yet");
          const D = Mo(P.properties.get("Scale")), R = Op(P.properties.get("ScaleVector"));
          if (D !== void 0 && Math.abs(D - 1) > 1e-9 || R && R.some((K) => Math.abs(K - 1) > 1e-9))
            return T("scaled links are not imported yet");
          const L = Fp(P.properties.get("LinkedObject"));
          if (L?.file)
            return T("links to objects in other files are not imported");
          if (!L?.object)
            return T("its linked object is missing");
          if (L.sub)
            return T("links to sub-elements are not imported yet");
          const U = e.byName.get(L.object);
          if (!U)
            return T("its linked object is missing");
          const j = rs(P.properties.get("Placement")) ?? wn, X = !!ko(P.properties.get("LinkTransform"));
          if (_ = z === 0 ? j : F ? Fn(_, j) : _, F = (z === 0 || F) && X, U.type !== "App::Link") {
            const K = e.views.get(C.name);
            return { object: C, name: C.label, target: U.name, ...K?.color ? { color: K.color } : {}, placement: I, linkPlacement: _, linkTransform: F, hidden: m(C) === !1, groups: g.map((W) => W.label) };
          }
          P = U;
        }
        return T("the link chain is too deep");
      })(p);
      typeof k == "string" ? n.push({ label: p.label, type: b, reason: k }) : s.push(k);
      continue;
    }
    const w = Ai(p.properties.get("Shape")), M = b === "PartDesign::Body";
    if (!p.properties.has("Shape")) {
      b.startsWith("App::Link") ? n.push({ label: p.label, type: b, reason: T("links to other objects are not imported yet") }) : (h++, d.add(b));
      continue;
    }
    const x = m(p);
    if (!M && u.has(p.name) && x !== !0)
      continue;
    if (!w) {
      n.push({ label: p.label, type: b, reason: T("the file holds no shape for it (save it in FreeCAD after a recompute)") });
      continue;
    }
    let $ = wn;
    for (const I of g)
      I.type === "App::Part" && ($ = Fn($, rs(I.properties.get("Placement")) ?? wn));
    const E = e.views.get(p.name), v = M ? w0(e, p, i, t) : void 0, A = Uh(p, e), S = rs(p.properties.get("Placement")) ?? wn;
    o.push({
      object: p,
      name: p.label,
      ...E?.color ? { color: E.color } : {},
      ...E?.faceColorCount ? { faceColorCount: E.faceColorCount, faceColors: E.faceColors } : {},
      shape: w,
      placement: $,
      bodyPlacement: M ? S : wn,
      ownPlacement: S,
      hidden: x === !1,
      ...v ? { steps: v } : {},
      groups: g.map((I) => I.label),
      ...A ? { primitive: A } : {}
    });
  }
  return h && t.push(T`${h} objects without a shape (${[...d].slice(0, 8).join(", ")}) are not imported.`), { bodies: o, links: s, parameters: r, leftOut: n, construction: f, notes: t };
}
var B = class extends Error {
  constructor(t, n, o) {
    super(n, o);
    we(this, "code");
    this.name = "ExactKernelError", this.code = t;
  }
}, jh = class {
  constructor(e) {
    we(this, "id");
    this.id = e;
  }
}, $0 = class {
  constructor(e) {
    we(this, "name");
    this.name = e;
  }
}, E0 = class {
  constructor(e, t) {
    we(this, "type");
    we(this, "value");
    this.type = e, this.value = t;
  }
}, S0 = /^(PRODUCT|PRODUCT_DEFINITION|PRODUCT_DEFINITION_FORMATION|PRODUCT_DEFINITION_FORMATION_WITH_SPECIFIED_SOURCE|PRODUCT_DEFINITION_SHAPE|SHAPE_DEFINITION_REPRESENTATION|NEXT_ASSEMBLY_USAGE_OCCURRENCE|ASSEMBLY_USAGE_OCCURRENCE|PRODUCT_DEFINITION_USAGE|CONTEXT_DEPENDENT_SHAPE_REPRESENTATION|SHAPE_REPRESENTATION_RELATIONSHIP|REPRESENTATION_RELATIONSHIP|CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP|MAPPED_ITEM|REPRESENTATION_MAP|MANIFOLD_SOLID_BREP|BREP_WITH_VOIDS|SHELL_BASED_SURFACE_MODEL|[A-Z_]*REPRESENTATION)$/, $f = ["SHAPE_REPRESENTATION_RELATIONSHIP", "REPRESENTATION_RELATIONSHIP", "CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP"], A0 = /* @__PURE__ */ new Set(["MANIFOLD_SOLID_BREP", "BREP_WITH_VOIDS", "SHELL_BASED_SURFACE_MODEL"]), Ef = class {
  constructor(e) {
    we(this, "text");
    we(this, "at", 0);
    this.text = e;
  }
  space() {
    for (; this.at < this.text.length && this.text.charCodeAt(this.at) <= 32; ) this.at++;
  }
  value() {
    this.space();
    const e = this.text[this.at];
    if (e === "$" || e === "*")
      return this.at++, null;
    if (e === "#") {
      const o = /^#(\d+)/.exec(this.text.slice(this.at, this.at + 24));
      if (!o) throw new SyntaxError("bad reference");
      return this.at += o[0].length, new jh(Number(o[1]));
    }
    if (e === "'") return this.string();
    if (e === ".") {
      const o = this.text.indexOf(".", this.at + 1);
      if (o < 0) throw new SyntaxError("bad enumeration");
      const s = this.text.slice(this.at + 1, o);
      return this.at = o + 1, new $0(s);
    }
    if (e === "(") return this.list();
    if (e === '"') {
      const o = this.text.indexOf('"', this.at + 1);
      return this.at = o + 1, null;
    }
    const t = /^[A-Za-z_][A-Za-z0-9_]*/.exec(this.text.slice(this.at, this.at + 200));
    if (t) {
      if (this.at += t[0].length, this.space(), this.text[this.at] !== "(") throw new SyntaxError("bad typed parameter");
      const o = this.list();
      return new E0(t[0].toUpperCase(), o.length === 1 ? o[0] : o);
    }
    const n = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(this.text.slice(this.at, this.at + 64));
    if (!n) throw new SyntaxError(`unexpected ${JSON.stringify(e)}`);
    return this.at += n[0].length, Number(n[0]);
  }
  string() {
    let e = "";
    for (this.at++; ; ) {
      const t = this.text.indexOf("'", this.at);
      if (t < 0) throw new SyntaxError("unterminated string");
      if (e += this.text.slice(this.at, t), this.at = t + 1, this.text[this.at] === "'") {
        e += "'", this.at++;
        continue;
      }
      return T0(e);
    }
  }
  list() {
    const e = [];
    if (this.at++, this.space(), this.text[this.at] === ")")
      return this.at++, e;
    for (; ; ) {
      e.push(this.value()), this.space();
      const t = this.text[this.at++];
      if (t === ")") return e;
      if (t !== ",") throw new SyntaxError("expected , or )");
    }
  }
};
function T0(e) {
  return e.includes("\\") ? e.replace(/\\X2\\((?:[0-9A-Fa-f]{4})*)\\X0\\/g, (t, n) => String.fromCharCode(...(n.match(/.{4}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X4\\((?:[0-9A-Fa-f]{8})*)\\X0\\/g, (t, n) => String.fromCodePoint(...(n.match(/.{8}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X\\([0-9A-Fa-f]{2})/g, (t, n) => String.fromCharCode(parseInt(n, 16))).replace(/\\S\\(.)/g, (t, n) => String.fromCharCode(n.charCodeAt(0) + 128)).replace(/\\\\/g, "\\") : e;
}
function I0(e) {
  const t = e.replace(/\/\*[\s\S]*?\*\//g, ""), n = t.search(/\bDATA\s*(\([^)]*\))?\s*;/);
  if (n < 0) throw new SyntaxError("no DATA section");
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let r = t.indexOf(";", n) + 1;
  const i = t.length;
  for (; r < i; ) {
    let a = r, c = !1;
    for (; a < i; a++) {
      const p = t.charCodeAt(a);
      if (p === 39) c = !c;
      else if (p === 59 && !c) break;
    }
    const l = t.slice(r, a).trim();
    if (r = a + 1, !l.startsWith("#")) {
      if (/^ENDSEC$/.test(l)) break;
      continue;
    }
    const u = /^#(\d+)\s*=\s*/.exec(l);
    if (!u) continue;
    const f = Number(u[1]), h = l.slice(u[0].length);
    if (h.startsWith("(")) {
      if (!/REPRESENTATION_RELATIONSHIP|REPRESENTATION\s*\(/.test(h)) continue;
      const p = new Ef(h);
      p.at = 1;
      const b = /* @__PURE__ */ new Map();
      for (; p.space(), !(h[p.at] === ")" || p.at >= h.length); ) {
        const g = /^[A-Za-z_][A-Za-z0-9_]*/.exec(h.slice(p.at, p.at + 200));
        if (!g) break;
        p.at += g[0].length, p.space(), b.set(g[0].toUpperCase(), p.list());
      }
      s.set(f, b);
      continue;
    }
    const d = /^[A-Za-z_][A-Za-z0-9_]*/.exec(h)?.[0].toUpperCase();
    if (!d || !S0.test(d)) continue;
    const m = new Ef(h);
    m.at = d.length, m.space(), o.set(f, { type: d, args: m.list() });
  }
  return { simple: o, complex: s };
}
var Qe = (e) => e instanceof jh ? e.id : void 0, Ss = (e) => typeof e == "string" && e.trim() ? e : void 0;
function Gh(e) {
  const { simple: t, complex: n } = I0(e), o = (E) => E === void 0 ? void 0 : t.get(E), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = (E, v) => {
    if (!Array.isArray(v)) return;
    const A = /* @__PURE__ */ new Set();
    for (const S of v) {
      const I = Qe(S);
      if (I === void 0) continue;
      A.add(I);
      const N = r.get(I);
      N ? N.push(E) : r.set(I, [E]);
    }
    s.set(E, A);
  };
  for (const [E, v] of t) v.type.endsWith("REPRESENTATION") && v.args.length >= 2 && i(E, v.args[1]);
  for (const [E, v] of n) for (const [A, S] of v) if (A.endsWith("REPRESENTATION") && S.length >= 2 && !s.has(E)) {
    const I = /* @__PURE__ */ new Set();
    for (const N of Array.isArray(S[1]) ? S[1] : []) {
      const k = Qe(N);
      k !== void 0 && I.add(k);
    }
    s.set(E, I);
  }
  const a = (E) => {
    const v = o(E);
    if (!v || !v.type.includes("PRODUCT_DEFINITION") || v.type.includes("SHAPE")) return null;
    const A = o(Qe(v.args[2])), S = o(Qe(A?.args[2]));
    return S ? Ss(S.args[1]) ?? Ss(S.args[0]) ?? null : null;
  }, c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const [, E] of t) {
    if (E.type !== "SHAPE_DEFINITION_REPRESENTATION") continue;
    const v = o(Qe(E.args[0])), A = Qe(E.args[1]);
    if (!v || A === void 0) continue;
    const S = Qe(v.args[2]), I = o(S);
    if (!I || !I.type.includes("PRODUCT_DEFINITION") || I.type.includes("SHAPE")) continue;
    v.type === "PRODUCT_DEFINITION_SHAPE" && (c.set(S, A), u.set(A, S));
    const N = a(S);
    N && l.set(A, N);
  }
  for (let E = 0; E < 4; E++) {
    let v = !1;
    for (const [, A] of t) {
      if (!$f.includes(A.type) || A.args.length < 4) continue;
      const S = Qe(A.args[2]), I = Qe(A.args[3]);
      if (!(S === void 0 || I === void 0))
        for (const [N, k] of [[S, I], [I, S]]) !l.has(N) && l.has(k) && (l.set(N, l.get(k)), v = !0);
    }
    if (!v) break;
  }
  const f = /* @__PURE__ */ new Map();
  for (const [, E] of t) {
    if (E.type !== "CONTEXT_DEPENDENT_SHAPE_REPRESENTATION") continue;
    const v = Qe(E.args[0]), A = o(Qe(E.args[1])), S = o(Qe(A?.args[2]));
    v !== void 0 && S && (S.type.includes("ASSEMBLY_USAGE_OCCURRENCE") || S.type === "PRODUCT_DEFINITION_USAGE") && f.set(v, S);
  }
  const h = /* @__PURE__ */ new Map(), d = (E, v, A) => {
    const S = h.get(E);
    S ? S.push([v, A]) : h.set(E, [[v, A]]);
  };
  for (const [E, v] of n) {
    const A = v.get("REPRESENTATION_RELATIONSHIP"), S = v.get("REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION");
    if (!A || !S) continue;
    const I = Qe(A[2]), N = Qe(A[3]);
    if (I === void 0 || N === void 0) continue;
    const k = o(Qe(S[0]));
    if (k && k.type !== "ITEM_DEFINED_TRANSFORMATION") continue;
    let C = I, P = N;
    const _ = f.get(E);
    if (_) {
      const O = Qe(_.args[3]), z = Qe(_.args[4]);
      (O !== void 0 && c.get(O) === I || z !== void 0 && c.get(z) === N) && ([C, P] = [N, I]);
    }
    const F = _ ? { product: a(Qe(_.args[4])) ?? l.get(C) ?? null, instance: Ss(_.args[1]) ?? Ss(_.args[0]) ?? null } : { product: l.get(C) ?? null, instance: null };
    d(C, P, F);
  }
  const m = new Set(c.values());
  for (const [E, v] of t)
    if ($f.includes(v.type) && v.args.length >= 4) {
      const A = Qe(v.args[2]), S = Qe(v.args[3]);
      if (A === void 0 || S === void 0) continue;
      m.has(A) && !m.has(S) ? d(S, A, null) : m.has(S) && !m.has(A) ? d(A, S, null) : d(S, A, null);
    } else if (v.type === "MAPPED_ITEM") {
      const A = o(Qe(v.args[1])), S = Qe(A?.args[1]);
      if (S === void 0) continue;
      for (const [I, N] of s) N.has(E) && d(S, I, { product: l.get(S) ?? null, instance: Ss(v.args[0]) ?? null });
    }
  const p = /* @__PURE__ */ new Map(), b = (E, v = 0) => {
    const A = p.get(E);
    if (A) return A;
    const S = h.get(E);
    if (v > 32 || !S) return [[{ product: l.get(E) ?? null, instance: null }]];
    const I = [];
    for (const [k, C] of S) for (const P of b(k, v + 1)) I.push([...P, C]);
    const N = I.length ? I : [[{ product: l.get(E) ?? null, instance: null }]];
    return p.set(E, N), N;
  }, g = /* @__PURE__ */ new Map(), y = (E, v = 0) => {
    if (!g.has(E)) {
      g.set(E, !1);
      let A = m.has(E);
      if (!A && v < 32) {
        for (const [S] of h.get(E) ?? []) if (y(S, v + 1)) {
          A = !0;
          break;
        }
      }
      g.set(E, A);
    }
    return g.get(E);
  }, w = [], M = [], x = [];
  let $ = !1;
  for (const [E, v] of t) {
    if (!A0.has(v.type)) continue;
    const A = r.get(E) ?? [], S = A.filter((_) => y(_)), I = S.length ? S : A;
    let N = "";
    for (const _ of I) {
      const F = l.get(_);
      if (F !== void 0) {
        N = F;
        break;
      }
    }
    const k = Ss(v.args[0]) ?? (N || null), C = /* @__PURE__ */ new Set(), P = [];
    for (const _ of I) for (const F of b(_)) {
      const O = F.filter((D) => D !== null), z = JSON.stringify(O);
      C.has(z) || (C.add(z), P.push(O));
    }
    P.length || P.push([{ product: N || null, instance: null }]);
    for (const _ of P)
      _.length > 1 && ($ = !0), w.push(_), M.push(k), x.push(E);
  }
  return { bodies: w, names: M, solids: x, assembly: $ };
}
var Wi = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
function qi(e, t) {
  const n = new Array(12);
  for (let o = 0; o < 3; o++) for (let s = 0; s < 4; s++)
    n[o * 4 + s] = e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0);
  return n;
}
function P0(e) {
  const [t, n, o, , s, r, i, , a, c, l] = e, u = t * (r * l - i * c) - n * (s * l - i * a) + o * (s * c - r * a);
  if (!Number.isFinite(u) || Math.abs(u) < 1e-300) throw new Io("a location of the .brep file cannot be inverted");
  const f = [(r * l - i * c) / u, (o * c - n * l) / u, (n * i - o * r) / u, (i * a - s * l) / u, (t * l - o * a) / u, (o * s - t * i) / u, (s * c - r * a) / u, (n * a - t * c) / u, (t * r - n * s) / u], h = [e[3], e[7], e[11]];
  return [f[0], f[1], f[2], -(f[0] * h[0] + f[1] * h[1] + f[2] * h[2]), f[3], f[4], f[5], -(f[3] * h[0] + f[4] * h[1] + f[5] * h[2]), f[6], f[7], f[8], -(f[6] * h[0] + f[7] * h[1] + f[8] * h[2])];
}
function N0(e, t) {
  const n = t < 0 ? P0(e) : e;
  let o = Wi;
  for (let s = Math.abs(t); s > 0; s--) o = qi(o, n);
  return o;
}
var Sf = (e, t) => e.every((n, o) => Math.abs(n - Wi[o]) <= (o % 4 === 3 ? t : 1e-9)), Io = class extends Error {
}, Af = 2e6, _0 = 1e3, k0 = /* @__PURE__ */ new Set(["Ve", "Ed", "Wi", "Fa", "Sh", "So", "CS", "Co"]), C0 = /^[01]{7}$/, Tf = /^([+\-ie])(\d+)$/;
function O0(e, t) {
  const n = Number(/^Locations\s+(\d+)\s*$/.exec(e[t])[1]), o = [];
  let s = t + 1;
  for (; s < e.length && !/^Curve2ds\b/.test(e[s]); ) o.push(...e[s++].trim().split(/\s+/).filter(Boolean));
  const r = [Wi];
  let i = 0;
  const a = () => {
    if (i >= o.length) throw new Io("the Locations section of the .brep file is cut short");
    return Number(o[i++]);
  };
  for (let c = 0; c < n; c++) {
    const l = a();
    if (l === 1) {
      const u = [];
      for (let f = 0; f < 12; f++) u.push(a());
      if (u.some((f) => !Number.isFinite(f))) throw new Io(`location ${c + 1} of the .brep file is not a matrix of numbers`);
      r.push(u);
    } else if (l === 2) {
      let u = Wi;
      for (let f = a(); f !== 0; f = a()) {
        const h = a();
        if (!Number.isInteger(f) || f < 1 || f > c || !Number.isInteger(h) || Math.abs(h) > _0) throw new Io(`location ${c + 1} of the .brep file refers to a location that is not above it`);
        u = qi(N0(r[f], h), u);
      }
      r.push(u);
    } else throw new Io(`location ${c + 1} of the .brep file is of an unknown kind (${l})`);
  }
  if (i !== o.length) throw new Io("the Locations section of the .brep file holds more than it lists");
  return { matrices: r, end: s };
}
var If = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17);
function Pf(e) {
  const t = e.split(/\r?\n/), n = t.findIndex((P) => /^Locations\s+\d+\s*$/.test(P)), o = t.findIndex((P) => /^TShapes\s+\d+\s*$/.test(P));
  if (n < 0 || o < 0 || o < n) return e;
  const s = Number(/CASCADE Topology V(\d+)/.exec(e)?.[1] ?? 1), { matrices: r, end: i } = O0(t, n);
  if (r.length === 1) return e;
  const a = Number(/^TShapes\s+(\d+)/.exec(t[o])[1]), c = [];
  let l = o + 1;
  const u = (P) => {
    throw new Io(`the shapes section of the .brep file ${P}`);
  };
  for (; c.length < a; ) {
    for (; l < t.length && !t[l].trim(); ) l++;
    const P = t[l]?.trim();
    (!P || !k0.has(P)) && u(`has "${P ?? "end of file"}" where shape ${c.length + 1} of ${a} should begin`), l++;
    const _ = [];
    for (; l < t.length && !C0.test(t[l].trim()); ) _.push(t[l++]);
    l >= t.length && u(`is cut short in shape ${c.length + 1}`);
    const F = t[l++].trim(), O = [];
    for (; ; ) {
      l >= t.length && u(`is cut short in shape ${c.length + 1}`);
      const z = t[l++].trim().split(/\s+/).filter(Boolean);
      let D = !1;
      for (let R = 0; R < z.length; R++) {
        if (z[R] === "*") {
          D = !0, R !== z.length - 1 && u(`has text after the end of shape ${c.length + 1}`);
          break;
        }
        const L = Tf.exec(z[R]), U = Number(z[R + 1]);
        (!L || !Number.isInteger(U) || U < 0 || U >= r.length) && u(`has a malformed sub-shape in shape ${c.length + 1}`);
        const j = Number(L[2]);
        (j < 1 || j > a) && u(`refers to shape ${j} of ${a}`), O.push({ orientation: L[1], shape: j, location: U }), R++;
      }
      if (D) break;
    }
    c.push({ kind: P, data: _, flags: F, uses: O });
  }
  let f = t.length - 1;
  for (; f >= l && !t[f].trim(); ) f--;
  const h = (t[f] ?? "").trim().split(/\s+/), d = Tf.exec(h[0] ?? ""), m = Number(h[1]);
  if (f < l || h.length !== 2 || !d || !Number.isInteger(m) || m < 0 || m >= r.length) return e;
  const p = Number(d[2]);
  if (p < 1 || p > a || !m && c.every((P) => P.uses.every((_) => !_.location))) return e;
  const b = (P) => a - P, g = 1e-9 * Math.max(1, ...r.map((P) => Math.max(Math.abs(P[3]), Math.abs(P[7]), Math.abs(P[11])))), y = (P, _) => P.every((F, O) => Math.abs(F - _[O]) <= (O % 4 === 3 ? g : 1e-9)), w = [], M = (P) => {
    if (Sf(P, g)) return 0;
    for (let F = 1; F < r.length; F++) if (y(r[F], P)) return F;
    const _ = w.findIndex((F) => y(F, P));
    return _ >= 0 ? r.length + _ : (w.push(P), r.length + w.length - 1);
  }, x = (P, _) => {
    const F = Number(_);
    return (!Number.isInteger(F) || F < 0 || F >= r.length) && u(`names location ${_}, which is not listed`), String(M(qi(P, r[F])));
  };
  function $(P, _) {
    const F = [], O = P.data;
    if (P.kind === "Ve") {
      let z = 0;
      for (; z < O.length && !O[z].trim(); ) F.push(O[z++]);
      F.push(O[z++]);
      const D = O[z++].trim().split(/\s+/).map(Number);
      for ((D.length !== 3 || D.some((R) => !Number.isFinite(R))) && u("has a vertex without a point"), F.push([0, 1, 2].map((R) => If(_[R * 4] * D[0] + _[R * 4 + 1] * D[1] + _[R * 4 + 2] * D[2] + _[R * 4 + 3])).join(" ")); z < O.length; z++) {
        const R = O[z].trim().split(/\s+/).filter(Boolean);
        R.length >= 4 && !(R.length === 2 && R[0] === "0") ? (R[R.length - 1] = x(_, R[R.length - 1]), F.push(R.join(" "))) : F.push(O[z]);
      }
      return F;
    }
    if (P.kind === "Ed") {
      let z = 0;
      for (; z < O.length && !O[z].trim(); ) F.push(O[z++]);
      for (F.push(O[z++]); z < O.length; z++) {
        const D = O[z].trim().split(/\s+/).filter(Boolean), R = D[0];
        if (D.length === 1 && R === "0") {
          F.push(O[z]);
          continue;
        }
        if (!D.length) {
          F.push(O[z]);
          continue;
        }
        if (!(R === "5" || R === "6" || R === "7")) {
          if (R === "1" || R === "2" || R === "3") {
            D[D.length - 3] = x(_, D[D.length - 3]), F.push(D.join(" ")), (R === "2" || R === "3") && s >= 2 && z + 1 < O.length && O[z + 1].trim().split(/\s+/).length === 4 && F.push(O[++z]);
            continue;
          }
          if (R === "4") {
            D[D.length - 1] = x(_, D[D.length - 1]), D[D.length - 3] = x(_, D[D.length - 3]), F.push(D.join(" "));
            continue;
          }
          u(`has an edge representation of an unknown kind (${R})`);
        }
      }
      return F;
    }
    if (P.kind === "Fa") {
      let z = 0;
      for (; z < O.length && !O[z].trim(); ) F.push(O[z++]);
      const D = O[z++].trim().split(/\s+/);
      for (D.length !== 4 && u("has a face without its surface"), D[3] = x(_, D[3]), F.push(D.join(" ")); z < O.length; z++) /^\s*2\s+\d+\s*$/.test(O[z]) || F.push(O[z]);
      return F;
    }
    return O;
  }
  const E = [], v = c.map(() => []);
  let A = 0;
  const S = (P, _) => {
    const F = v[P].find((R) => y(R.place, _));
    if (F) return F.index;
    ++A > Af && u(`uses its shapes at more than ${Af} places`);
    const O = c[P], z = O.uses.map((R) => (b(R.shape) >= P && u(`lists shape ${R.shape} after its parent`), { orientation: R.orientation, shape: S(b(R.shape), qi(_, r[R.location])), location: 0 })), D = Sf(_, g) ? O.data : $(O, _);
    return E.push({ shape: O, data: D, uses: z }), v[P].push({ place: _, index: E.length - 1 }), E.length - 1;
  }, I = S(b(p), r[m]), N = E.length, k = (P) => N - P, C = t.slice(0, n);
  C.push(`Locations ${r.length - 1 + w.length}`, ...t.slice(n + 1, i));
  for (const P of w) C.push("1", ...[0, 1, 2].map((_) => [0, 1, 2, 3].map((F) => If(P[_ * 4 + F])).join(" ")));
  C.push(...t.slice(i, o), `TShapes ${N}`);
  for (const { shape: P, data: _, uses: F } of E)
    C.push(P.kind, ..._, P.flags, `${F.map((O) => `${O.orientation}${k(O.shape)} 0`).join(" ")}${F.length ? " " : ""}*`);
  return C.push("", `${d[1]}${k(I)} 0`, ""), C.join(`
`);
}
function F0(e) {
  const t = e.map((s) => [...s]), n = [0, 1, 2, 3].map((s) => [0, 1, 2, 3].map((r) => s === r ? 1 : 0));
  for (let s = 0; s < 100; s++) {
    let r = 0;
    for (let i = 0; i < 4; i++) for (let a = i + 1; a < 4; a++) r += Math.abs(t[i][a]);
    if (r < 1e-300) break;
    for (let i = 0; i < 4; i++) for (let a = i + 1; a < 4; a++) {
      if (Math.abs(t[i][a]) < 1e-300) continue;
      const c = (t[a][a] - t[i][i]) / (2 * t[i][a]), l = Math.sign(c || 1) / (Math.abs(c) + Math.sqrt(c * c + 1)), u = 1 / Math.sqrt(l * l + 1), f = l * u;
      for (let h = 0; h < 4; h++) {
        const d = t[h][i], m = t[h][a];
        t[h][i] = u * d - f * m, t[h][a] = f * d + u * m;
      }
      for (let h = 0; h < 4; h++) {
        const d = t[i][h], m = t[a][h];
        t[i][h] = u * d - f * m, t[a][h] = f * d + u * m;
      }
      for (let h = 0; h < 4; h++) {
        const d = n[h][i], m = n[h][a];
        n[h][i] = u * d - f * m, n[h][a] = f * d + u * m;
      }
    }
  }
  let o = 0;
  for (let s = 1; s < 4; s++) t[s][s] > t[o][o] && (o = s);
  return [n[0][o], n[1][o], n[2][o], n[3][o]];
}
function z0(e, t) {
  const n = e.length, o = [0, 0, 0], s = [0, 0, 0];
  for (let E = 0; E < n; E++) for (let v = 0; v < 3; v++)
    o[v] += e[E][v] / n, s[v] += t[E][v] / n;
  const r = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let E = 0; E < n; E++) for (let v = 0; v < 3; v++) for (let A = 0; A < 3; A++) r[v][A] += (e[E][v] - o[v]) * (t[E][A] - s[A]);
  const [[i, a, c], [l, u, f], [h, d, m]] = r, p = F0([
    [i + u + m, f - d, h - c, a - l],
    [f - d, i - u - m, a + l, h + c],
    [h - c, a + l, -i + u - m, f + d],
    [a - l, h + c, f + d, -i - u + m]
  ]), b = Math.hypot(...p), [g, y, w, M] = p.map((E) => E / b), x = [
    [1 - 2 * (w * w + M * M), 2 * (y * w - g * M), 2 * (y * M + g * w)],
    [2 * (y * w + g * M), 1 - 2 * (y * y + M * M), 2 * (w * M - g * y)],
    [2 * (y * M - g * w), 2 * (w * M + g * y), 1 - 2 * (y * y + w * w)]
  ], $ = Vh(x, o);
  return { rotation: x, translation: [s[0] - $[0], s[1] - $[1], s[2] - $[2]] };
}
var Vh = (e, t) => [
  e[0][0] * t[0] + e[0][1] * t[1] + e[0][2] * t[2],
  e[1][0] * t[0] + e[1][1] * t[1] + e[1][2] * t[2],
  e[2][0] * t[0] + e[2][1] * t[1] + e[2][2] * t[2]
], Nf = (e, t) => {
  const n = Vh(e.rotation, t);
  return [n[0] + e.translation[0], n[1] + e.translation[1], n[2] + e.translation[2]];
};
function R0(e, t) {
  if (e.length < 3) return !1;
  const n = e[0];
  let o = n, s = 0;
  for (const i of e) {
    const a = Math.hypot(i[0] - n[0], i[1] - n[1], i[2] - n[2]);
    a > s && (s = a, o = i);
  }
  if (s < 1e-6 * t) return !1;
  const r = [o[0] - n[0], o[1] - n[1], o[2] - n[2]];
  for (const i of e) {
    const a = [i[0] - n[0], i[1] - n[1], i[2] - n[2]], c = [r[1] * a[2] - r[2] * a[1], r[2] * a[0] - r[0] * a[2], r[0] * a[1] - r[1] * a[0]];
    if (Math.hypot(c[0], c[1], c[2]) / s > 1e-6 * t) return !0;
  }
  return !1;
}
function D0(e, t, n = 1e-6) {
  if (e.faces !== t.faces || e.edges !== t.edges || e.vertices.length !== t.vertices.length || Math.abs(e.volume - t.volume) > n * Math.max(Math.abs(e.volume), 1)) return null;
  let o = 0;
  for (const f of [...e.vertices, ...t.vertices]) o = Math.max(o, Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2]));
  o = Math.max(1, o);
  const s = [...e.vertices, e.centroid], r = [...t.vertices, t.centroid];
  if (!R0(s, o)) return null;
  const i = z0(s, r), a = n * o, c = (f, h) => Math.hypot(f[0] - h[0], f[1] - h[1], f[2] - h[2]);
  if (e.vertices.some((f, h) => c(Nf(i, f), t.vertices[h]) > a) || c(Nf(i, e.centroid), t.centroid) > a) return null;
  const l = i.rotation;
  let u = 0;
  for (const f of e.inertia) for (const h of f) u = Math.max(u, Math.abs(h));
  for (let f = 0; f < 3; f++) for (let h = 0; h < 3; h++) {
    let d = 0;
    for (let m = 0; m < 3; m++) for (let p = 0; p < 3; p++) d += l[f][m] * e.inertia[m][p] * l[h][p];
    if (Math.abs(d - t.inertia[f][h]) > 1e-5 * Math.max(u, 1e-12)) return null;
  }
  return i;
}
var V = (e) => {
  throw new B("invalid-input", e);
};
function ve(e, ...t) {
  for (const n of t) (typeof n != "number" || !Number.isFinite(n)) && V(`${e} must be finite numbers (got ${String(n)}).`);
}
function Ce(e, ...t) {
  ve(e, ...t);
  for (const n of t) n > 0 || V(`${e} must be positive (got ${n}).`);
}
function gn(e, t) {
  if (!Array.isArray(t) || t.length !== 3) return V(`${e} must be a 3-vector.`);
  ve(e, ...t);
  const n = Math.hypot(t[0], t[1], t[2]);
  return n > 1e-12 || V(`${e} must be a non-zero vector.`), [t[0] / n, t[1] / n, t[2] / n];
}
function mn(e, t) {
  return !Array.isArray(t) || t.length !== 3 ? V(`${e} must be a 3D point.`) : (ve(e, ...t), t);
}
function L0(e) {
  const t = e.map((o) => [...o]), n = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let o = 0; o < 64 && !(Math.abs(t[0][1]) + Math.abs(t[0][2]) + Math.abs(t[1][2]) < 1e-30); o++)
    for (const [r, i] of [[0, 1], [0, 2], [1, 2]]) {
      if (Math.abs(t[r][i]) < 1e-300) continue;
      const a = (t[i][i] - t[r][r]) / (2 * t[r][i]), c = Math.sign(a || 1) / (Math.abs(a) + Math.sqrt(a * a + 1)), l = 1 / Math.sqrt(c * c + 1), u = c * l;
      for (let f = 0; f < 3; f++) {
        const h = t[f][r], d = t[f][i];
        t[f][r] = l * h - u * d, t[f][i] = u * h + l * d;
      }
      for (let f = 0; f < 3; f++) {
        const h = t[r][f], d = t[i][f];
        t[r][f] = l * h - u * d, t[i][f] = u * h + l * d;
      }
      for (let f = 0; f < 3; f++) {
        const h = n[f][r], d = n[f][i];
        n[f][r] = l * h - u * d, n[f][i] = u * h + l * d;
      }
    }
  return { values: [t[0][0], t[1][1], t[2][2]], vectors: [0, 1, 2].map((o) => [n[0][o], n[1][o], n[2][o]]) };
}
function Xh(e, t) {
  const n = new Float64Array(e.length);
  for (let o = 0; o < t.length; o += 3) {
    const s = t[o] * 3, r = t[o + 1] * 3, i = t[o + 2] * 3, a = e[r] - e[s], c = e[r + 1] - e[s + 1], l = e[r + 2] - e[s + 2], u = e[i] - e[s], f = e[i + 1] - e[s + 1], h = e[i + 2] - e[s + 2], d = c * h - l * f, m = l * u - a * h, p = a * f - c * u;
    for (const b of [s, r, i])
      n[b] += d, n[b + 1] += m, n[b + 2] += p;
  }
  for (let o = 0; o < n.length; o += 3) {
    const s = Math.hypot(n[o], n[o + 1], n[o + 2]);
    s > 0 && (n[o] /= s, n[o + 1] /= s, n[o + 2] /= s);
  }
  return n;
}
var $n = (e) => ({ part: e, dispose: () => e.dispose() }), _t = (e, t, n) => ({ sketch: e, outline: t, polygon: n, dispose: () => {
  e.dispose(), t?.dispose();
} }), pr = (e) => ({ shell: e, dispose: () => e.dispose() }), pe = (e) => {
  const t = e;
  return t?.part ?? V(t?.shell ? "This is an open sheet, not a solid." : "Not a solid of this kernel.");
}, At = (e) => {
  const t = e;
  return t?.shell ?? V(t?.part ? "This is a solid, not a sheet." : "Not a sheet of this kernel.");
}, kl = (e) => {
  const t = e;
  return t?.part ?? t?.shell ?? V("Not a solid or sheet of this kernel.");
}, Ze = (e) => e?.sketch ?? V("Not a profile of this kernel."), Rr = (e) => e?.outline, _f = (e) => e?.polygon, Ae = (e) => [e[0], e[1], e[2]];
function q(e, t) {
  try {
    return t();
  } catch (n) {
    if (n instanceof B) throw n;
    const o = n instanceof Error ? n.message : String(n);
    throw new B("kernel-failure", `SMLib ${e} failed: ${o}`, { cause: n });
  }
}
var B0 = (e) => Array.isArray(e) && typeof e[0] == "number" || !!e && typeof e == "object" && "faceNormal" in e;
function Ta(e, t) {
  const n = [...e.faces()];
  return (!Array.isArray(t) || !t.length) && V("Select at least one face."), new Set(t).size !== t.length && V("Each face may be selected once."), t.map((o) => Number.isInteger(o) && n[o] || V(`Face index ${o} is not a face of this body (it has ${n.length}).`));
}
function U0(e) {
  const t = (r, i) => {
    if (!(i instanceof e.Part)) throw new B("kernel-failure", `SMLib ${r} did not produce a solid (got ${i?.constructor?.name ?? typeof i}).`);
    return $n(i);
  }, n = (r, i) => {
    const { faceNormal: a, outermost: c } = Array.isArray(i) ? { faceNormal: i, outermost: !1 } : i, l = gn("Face normal", a), u = (h) => {
      const d = h.center();
      return d.x * l[0] + d.y * l[1] + d.z * l[2];
    }, f = [...r.faces()].filter((h) => {
      if (!h.isPlanar) return !1;
      const d = h.normalAt();
      return d.x * l[0] + d.y * l[1] + d.z * l[2] > 1 - 1e-9;
    });
    return c && f.length ? f.sort((h, d) => u(d) - u(h))[0] : (f.length !== 1 && V(`Expected exactly one planar face with outward normal [${l.join(", ")}], found ${f.length}.`), f[0]);
  };
  return { sm: e, solid: t, face: n, faces: (r, i) => {
    if (i && typeof i == "object" && "faceIndices" in i) return Ta(r, i.faceIndices);
    const a = B0(i) ? [i] : i;
    return Array.isArray(a) || V("Select faces by a normal, a { faceNormal } selector, a list of those, or { faceIndices }."), a.map((c) => n(r, c));
  }, sheet: (r, i) => {
    if (!(i instanceof e.Shell)) throw new B("kernel-failure", `SMLib ${r} did not produce a sheet (got ${i?.constructor?.name ?? typeof i}).`);
    return pr(i);
  } };
}
var Dr = 1e-7, kf = 0.1, Mt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Yt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Tt = (e, t) => [e[0] * t, e[1] * t, e[2] * t], mt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Hh = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Yi = (e) => Math.sqrt(mt(e, e)), On = (e, t) => Yi(Mt(e, t)), Cl = (e) => Tt(e, 1 / Yi(e));
function j0(e, t, n, o) {
  const s = Mt(e, t), r = Math.cos(o), i = Math.sin(o);
  return Yt(t, Yt(Yt(Tt(s, r), Tt(Hh(n, s), i)), Tt(n, mt(n, s) * (1 - r))));
}
function Kh(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let s = 0; s < e.length; s++) {
    const r = e[s], i = e[(s + 1) % e.length], a = On(r, i);
    t += a, n = Yt(n, Tt(Yt(r, i), a / 2)), o = Yt(o, [(r[1] - i[1]) * (r[2] + i[2]), (r[2] - i[2]) * (r[0] + i[0]), (r[0] - i[0]) * (r[1] + i[1])]);
  }
  return { pos: Tt(n, 1 / t), axis: Cl(o) };
}
function Cf(e, t, n) {
  let o = Yt(e, Mt(n.pos, t.pos)), s = t.axis, r = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, mt(s, r))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4) return o;
  const a = Mt(n.pos, t.pos);
  mt(a, s) < -1e-7 && (s = Tt(s, -1)), mt(a, r) < 1e-7 && (r = Tt(r, -1));
  const c = Hh(s, r), l = Yt(Tt(r, mt(a, s)), Tt(s, -mt(a, r))), u = mt(l, s), f = mt(l, r), h = u * f > 0 && Math.abs(u) > 1e-4 && Math.abs(f) > 1e-4 ? -1 : 1, d = Math.acos(Math.max(-1, Math.min(1, mt(s, r) / (Yi(s) * Yi(r)))));
  return o = j0(o, n.pos, Cl(c), d * h), o;
}
function G0(e, t, n, o) {
  const s = Mt(t, e), r = Mt(o, n), i = Mt(e, n), a = mt(s, s), c = mt(s, r), l = mt(r, r), u = mt(s, i), f = mt(r, i), h = a * l - c * c;
  if (!(h <= 1e-24 * a * l))
    return { s: (c * f - l * u) / h, t: (a * f - c * u) / h };
}
function Of(e, t, n) {
  const o = Mt(n, t);
  return mt(Mt(e, t), o) / mt(o, o);
}
function V0(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], s = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: f } of e) for (let h = 0; h < 3; h++)
    o[h] = Math.min(o[h], f[h]), s[h] = Math.max(s[h], f[h]);
  const r = Math.hypot(s[0] - o[0], s[1] - o[1], s[2] - o[2]), i = Yt(t, Tt(Cl(Mt(n, t)), r)), a = [], c = (f) => f > 0 && f < 1;
  for (const f of e) for (const h of [t, i]) a.push({ vertex: f, p: f.p, d: On(h, f.p) });
  for (let f = 0; f < e.length; f++) {
    const h = e[f].p, d = e[(f + 1) % e.length].p;
    for (const m of [t, i]) {
      const p = Of(m, h, d);
      if (c(p)) {
        const b = Yt(h, Tt(Mt(d, h), p));
        a.push({ edge: f, t: p, p: b, d: On(m, b) });
      }
    }
  }
  for (const f of e) {
    const h = Of(f.p, t, i);
    c(h) && a.push({ vertex: f, p: f.p, d: On(f.p, Yt(t, Tt(Mt(i, t), h))) });
  }
  for (let f = 0; f < e.length; f++) {
    const h = e[f].p, d = e[(f + 1) % e.length].p, m = G0(t, i, h, d);
    if (!m || !c(m.s) || !c(m.t)) continue;
    const p = Yt(h, Tt(Mt(d, h), m.t));
    a.push({ edge: f, t: m.t, p, d: On(p, Yt(t, Tt(Mt(i, t), m.s))) });
  }
  if (!a.length) return;
  const l = Math.min(...a.map((f) => f.d));
  let u;
  for (const f of a) f.d <= l + Dr && (!u || On(n, f.p) < On(n, u.p)) && (u = f);
  return u;
}
function Ff(e, t, n, o, s) {
  const r = V0(e, t, n);
  if (!r) return;
  if (r.vertex) return r.vertex;
  const i = r.edge, a = e[i], c = e[(i + 1) % e.length], l = r.t;
  let u;
  if (l < kf ? u = a : 1 - l < kf && (u = c), u && !o(u)) return u;
  const f = On(a.p, c.p);
  if (l * f < Dr || (1 - l) * f < Dr) return u;
  const h = { id: s(), p: r.p };
  return e.splice(i + 1, 0, h), h;
}
function X0(e, t = "authored") {
  const n = e.length;
  if (n < 2) return e.map((b) => [...b]);
  if (e.every((b) => b.length === e[0].length)) return t === "closest" ? H0(e) : e.map((b) => [...b]);
  let o = 0;
  const s = () => o++, r = e.map((b) => b.map((g) => ({ id: s(), p: g }))), i = e.map(Kh), a = e.reduce((b, g) => b + g.length, 0), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (let b = n - 1; b > 0; b--) {
    const g = [...r[b]];
    if (g.length > a) return;
    for (const y of g) {
      const w = Cf(y.p, i[b], i[b - 1]);
      if (On(w, i[b - 1].pos) <= Dr) continue;
      const M = Ff(r[b - 1], i[b - 1].pos, w, (x) => l.has(x.id), s);
      if (!M) return;
      c.set(y.id, M.id), l.add(M.id);
    }
  }
  const u = /* @__PURE__ */ new Map();
  for (const [b, g] of c) u.has(g) || u.set(g, b);
  const f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const b of r[0]) {
    const g = [b.id];
    h.set(b.id, b.id);
    let y = b.id;
    for (; g.length < n && u.has(y) && (y = u.get(y), y !== b.id); )
      g.push(y), h.set(y, b.id);
    f.set(b.id, g);
  }
  const d = r[0].length;
  for (let b = 0; b < n - 1; b++) {
    const g = [...r[b]];
    if (g.length > a || g.length > d) return;
    for (const y of g) {
      const w = h.get(y.id);
      if (w === void 0) return;
      const M = f.get(w), x = new Set(r[b + 1].map((v) => v.id));
      if (M.some((v) => x.has(v))) continue;
      const $ = Cf(y.p, i[b], i[b + 1]);
      if (On($, i[b + 1].pos) <= Dr) continue;
      const E = Ff(r[b + 1], i[b + 1].pos, $, (v) => h.has(v.id), s);
      if (!E) return;
      M.push(E.id), h.set(E.id, w);
    }
  }
  const m = r[0], p = [m.map((b) => b.p)];
  for (let b = 1; b < n; b++) {
    const g = r[b];
    if (g.length !== m.length) return;
    const y = f.get(m[0].id)?.[b], w = f.get(m[1].id)?.[b], M = g.findIndex((v) => v.id === y), x = g.findIndex((v) => v.id === w);
    if (M < 0 || x < 0) return;
    const $ = g.length, E = (M + 1) % $ === x ? 1 : (x + 1) % $ === M ? -1 : 0;
    if (!E) return;
    p.push(Array.from({ length: $ }, (v, A) => g[((M + E * A) % $ + $) % $].p));
  }
  return p;
}
function H0(e) {
  return qh(e).map((t, n) => Wh(e[n], t));
}
var Wh = (e, { start: t, forward: n }) => Array.from({ length: e.length }, (o, s) => e[n ? (t + s) % e.length : ((t - s) % e.length + e.length) % e.length]);
function qh(e, t = e.map(Kh)) {
  const n = t[0], o = [{ start: 0, forward: !0 }];
  let s = e[0], r = n.pos;
  for (let i = 1; i < e.length; i++) {
    const a = e[i], c = a.length;
    let l = t[i].pos;
    const u = Mt(l, r);
    l = Mt(l, Tt(n.axis, mt(u, n.axis)));
    const f = Mt(r, l);
    let h = 1 / 0, d = 0, m = !0;
    const p = (g) => {
      let y = 0;
      for (let w = 0; w < c; w++) y += On(s[w], Yt(a[g(w)], f));
      return y;
    };
    for (let g = 0; g < c; g++) {
      const y = p((M) => (g + M) % c);
      y < h && (h = y, d = g, m = !0);
      const w = p((M) => ((g - M) % c + c) % c);
      w < h && (h = w, d = g, m = !1);
    }
    const b = { start: d, forward: m };
    o.push(b), s = Wh(a, b), r = l;
  }
  return o;
}
var Ol = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], $c = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Jn = (e) => [e.x, e.y, e.z], Lr = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-15 ? [e[0] / t, e[1] / t, e[2] / t] : null;
}, po = (e, ...t) => {
  const n = [e[0], e[1], e[2]];
  for (const [o, s] of t)
    n[0] += o * s[0], n[1] += o * s[1], n[2] += o * s[2];
  return n;
};
function Yh(e) {
  const t = e.bbox(), n = Math.max(1, t.diagonal), o = 1e-7 * n, s = { min: [1 / 0, 1 / 0, 1 / 0], max: [-1 / 0, -1 / 0, -1 / 0], tol: o };
  for (const r of e.vertices()) Un(s, [r.x, r.y, r.z]);
  for (const r of e.edges({ seams: !0 })) K0(r, s);
  for (const r of e.faces()) Z0(r, s);
  return Number.isFinite(s.min[0]) ? { min: s.min, max: s.max } : { min: [t.min.x, t.min.y, t.min.z], max: [t.max.x, t.max.y, t.max.z] };
}
function Un(e, t) {
  for (let n = 0; n < 3; n++)
    t[n] < e.min[n] && (e.min[n] = t[n]), t[n] > e.max[n] && (e.max[n] = t[n]);
}
var Yr = (e, t) => t.some((n, o) => n < e.min[o] - e.tol || n > e.max[o] + e.tol), Zh = (e, t) => t.some((n) => Yr(e, [n.x, n.y, n.z]));
function K0(e, t) {
  Un(t, Jn(e.start)), Un(t, Jn(e.end));
  const n = e.geomType;
  if (n === "line" || n === "circle" && W0(e, t)) return;
  let o = null;
  try {
    if (o = e.nurbs(), !Zh(t, o.points)) return;
  } catch {
  }
  zf(n === "bspline" && o ? Y0(o) : { t0: 0, t1: 1, spans: 1, at: (s) => Jn(e.pointAt(s)) }, t);
}
function W0(e, t) {
  const n = Jn(e.arcCenter), o = Lr(Jn(e.normal)), s = e.radius;
  if (!o) return !1;
  for (const r of Ol) {
    const i = Lr(po(r, [-$c(r, o), o]));
    if (i)
      for (const a of [1, -1]) {
        const c = po(n, [a * s, i]);
        Yr(t, c) && (e.isClosed || e.distanceTo(c) <= t.tol) && Un(t, c);
      }
  }
  return !0;
}
function zf(e, t) {
  const n = Math.min(1024, Math.max(64, 8 * e.spans)), o = (e.t1 - e.t0) / n, s = [], r = (i) => i === n ? e.t1 : e.t0 + i * o;
  for (let i = 0; i <= n; i++) {
    const a = e.at(r(i));
    s.push(a), Un(t, a);
  }
  for (let i = 0; i < 3; i++) for (const a of [1, -1]) {
    let c = 0;
    for (let u = 1; u <= n; u++) a * s[u][i] > a * s[c][i] && (c = u);
    q0((u) => {
      const f = e.at(u);
      return Un(t, f), a * f[i];
    }, r(Math.max(0, c - 1)), r(Math.min(n, c + 1)));
  }
}
function q0(e, t, n) {
  const o = (Math.sqrt(5) - 1) / 2, s = 1e-12 * Math.max(1, Math.abs(t), Math.abs(n));
  let r = n - o * (n - t), i = t + o * (n - t), a = e(r), c = e(i);
  for (let l = 0; l < 60 && n - t > s; l++)
    a < c ? (t = r, r = i, a = c, i = t + o * (n - t), c = e(i)) : (n = i, i = r, c = a, r = n - o * (n - t), a = e(r));
}
function Y0(e) {
  const t = e.degree, n = e.knots, o = e.points.length - 1, s = e.weights, r = e.points.map((f, h) => {
    const d = s ? s[h] : 1;
    return [f.x * d, f.y * d, f.z * d, d];
  }), i = n[t], a = n[o + 1];
  let c = 0;
  for (let f = t; f <= o; f++) n[f + 1] > n[f] && c++;
  const l = Array.from({ length: t + 1 }, () => [0, 0, 0, 0]), u = (f) => {
    f = Math.min(a, Math.max(i, f));
    let h = t;
    for (; h < o && n[h + 1] <= f; ) h++;
    for (let m = 0; m <= t; m++) for (let p = 0; p < 4; p++) l[m][p] = r[m + h - t][p];
    for (let m = 1; m <= t; m++) for (let p = t; p >= m; p--) {
      const b = n[p + h - t], g = n[p + 1 + h - m] - b, y = g > 0 ? (f - b) / g : 0;
      for (let w = 0; w < 4; w++) l[p][w] = (1 - y) * l[p - 1][w] + y * l[p][w];
    }
    const d = l[t];
    return [d[0] / d[3], d[1] / d[3], d[2] / d[3]];
  };
  return { t0: i, t1: a, spans: Math.max(1, c), at: u };
}
function Z0(e, t) {
  const n = e.geomType;
  if (n === "plane" || n === "cylinder" || n === "cone" || n === "extrusion") return;
  const o = (s) => Yr(t, s) && e.distanceTo(s) <= t.tol;
  if (n === "sphere") return J0(e, t, o);
  if (!(n === "torus" && Q0(e, t, o)) && !e.isPlanar) {
    try {
      const s = e.nurbs();
      if (s.degrees[0] === 1 || s.degrees[1] === 1 || !Zh(t, s.points.flat())) return;
    } catch {
    }
    tg(e, t);
  }
}
function J0(e, t, n) {
  const o = Jn(e.axis.origin), s = e.radius;
  for (const r of Ol) for (const i of [1, -1]) {
    const a = po(o, [i * s, r]);
    n(a) && Un(t, a);
  }
}
function Q0(e, t, n) {
  const o = e.axis, s = Jn(o.origin), r = Lr(Jn(o.direction)), i = e.majorRadius, a = e.radius;
  if (!r) return !1;
  for (const c of Ol) {
    const l = Lr(po(c, [-$c(c, r), r]));
    if (l && Math.abs($c(c, r)) < 1 - 1e-12)
      for (const u of [1, -1]) for (const f of [1, -1]) {
        const h = po(s, [u * i, l], [f * a, c]);
        n(h) && Un(t, h);
      }
    else eg(s, r, i, a, t, n);
  }
  return !0;
}
function eg(e, t, n, o, s, r) {
  const i = Lr(Math.abs(t[0]) < 0.9 ? po([1, 0, 0], [-t[0], t]) : po([0, 1, 0], [-t[1], t])), a = [t[1] * i[2] - t[2] * i[1], t[2] * i[0] - t[0] * i[2], t[0] * i[1] - t[1] * i[0]];
  for (const c of [1, -1])
    if (Yr(s, po(e, [c * o, t])))
      for (let l = 0; l < 72; l++) {
        const u = 2 * Math.PI * l / 72, f = po(e, [n * Math.cos(u), i], [n * Math.sin(u), a], [c * o, t]);
        if (r(f)) {
          Un(s, f);
          break;
        }
      }
}
function tg(e, t) {
  const o = [];
  for (let s = 0; s <= 24; s++) for (let r = 0; r <= 24; r++) o.push({ u: s / 24, v: r / 24, p: Jn(e.positionAt(s / 24, r / 24)) });
  for (let s = 0; s < 3; s++) for (const r of [1, -1]) {
    const a = o.filter((l) => Yr(t, l.p)).sort((l, u) => r * u.p[s] - r * l.p[s]).find((l) => e.distanceTo(l.p) <= t.tol);
    if (!a) continue;
    Un(t, a.p);
    const c = ng(e, a, s, r, 1 / 24);
    e.distanceTo(c) <= t.tol && Un(t, c);
  }
}
function ng(e, t, n, o, s) {
  let { u: r, v: i } = t, a = o * t.p[n], c = t.p;
  for (let l = s; l > 1e-9; l /= 2)
    for (let u = !0, f = 0; u && f < 64; f++) {
      u = !1;
      for (const [h, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const m = Math.min(1, Math.max(0, r + h * l)), p = Math.min(1, Math.max(0, i + d * l)), b = Jn(e.positionAt(m, p));
        o * b[n] > a && (r = m, i = p, a = o * b[n], c = b, u = !0);
      }
    }
  return c;
}
var Rf = 1024, Po = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], en = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Zi = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function Jh(e) {
  const n = 1e-9 * Math.max(1, ...e.flatMap((r) => r.map(Math.abs))), o = og(e, n);
  if (o.length > Rf) throw new B("unsupported", `Hull of ${o.length} distinct vertices exceeds the exact hull budget (${Rf}).`);
  if (o.length < 4) throw new B("invalid-input", "A hull needs at least four non-coplanar points.");
  const s = sg(o, n);
  return rg(o, s, Math.min(n, 1e-9));
}
function og(e, t) {
  const n = Math.max(t * 4, 1e-300), o = /* @__PURE__ */ new Map(), s = [];
  for (const r of e) {
    const i = r.map((l) => Math.floor(l / n));
    let a = !1;
    for (let l = -1; l <= 1 && !a; l++) for (let u = -1; u <= 1 && !a; u++) for (let f = -1; f <= 1 && !a; f++)
      for (const h of o.get(`${i[0] + l},${i[1] + u},${i[2] + f}`) ?? []) if (Math.hypot(...Po(r, h)) <= t) {
        a = !0;
        break;
      }
    if (a) continue;
    const c = i.join(",");
    (o.get(c) ?? o.set(c, []).get(c)).push(r), s.push(r);
  }
  return s;
}
function Df(e, t, n, o) {
  const s = Zi(Po(e[n], e[t]), Po(e[o], e[t])), r = Math.hypot(...s), i = r > 0 ? [s[0] / r, s[1] / r, s[2] / r] : [0, 0, 0], a = [(e[t][0] + e[n][0] + e[o][0]) / 3, (e[t][1] + e[n][1] + e[o][1]) / 3, (e[t][2] + e[n][2] + e[o][2]) / 3];
  return { v: [t, n, o], n: i, d: en(i, a), area: r / 2, alive: !0 };
}
function sg(e, t) {
  const n = e.length;
  let o = 0;
  for (let g = 1; g < n; g++) e[g][0] < e[o][0] && (o = g);
  let s = -1, r = -1;
  for (let g = 0; g < n; g++) {
    const y = Math.hypot(...Po(e[g], e[o]));
    y > r && (r = y, s = g);
  }
  let i = -1;
  r = -1;
  const a = Po(e[s], e[o]);
  for (let g = 0; g < n; g++) {
    const y = Math.hypot(...Zi(a, Po(e[g], e[o])));
    y > r && (r = y, i = g);
  }
  if (!(r > t * Math.hypot(...a))) throw new B("invalid-input", "The hull is flat (all points collinear).");
  const c = Df(e, o, s, i);
  let l = -1;
  r = -1;
  for (let g = 0; g < n; g++) {
    const y = Math.abs(en(c.n, e[g]) - c.d);
    y > r && (r = y, l = g);
  }
  if (!(r > t)) throw new B("invalid-input", "The hull is flat (all points coplanar).");
  const u = [], f = /* @__PURE__ */ new Map(), h = (g, y, w) => {
    const M = Df(e, g, y, w), x = u.length;
    return u.push(M), f.set(g * n + y, x), f.set(y * n + w, x), f.set(w * n + g, x), x;
  }, d = (g) => {
    const y = u[g];
    y.alive = !1;
    const [w, M, x] = y.v;
    for (const $ of [w * n + M, M * n + x, x * n + w]) f.get($) === g && f.delete($);
  };
  en(c.n, e[l]) - c.d > 0 ? (h(o, i, s), h(o, s, l), h(s, i, l), h(i, o, l)) : (h(o, s, i), h(o, l, s), h(s, l, i), h(i, l, o));
  const m = /* @__PURE__ */ new Set([o, s, i, l]), p = e.reduce((g, y) => [g[0] + y[0] / n, g[1] + y[1] / n, g[2] + y[2] / n], [0, 0, 0]), b = [...e.keys()].filter((g) => !m.has(g)).sort((g, y) => Math.hypot(...Po(e[y], p)) - Math.hypot(...Po(e[g], p)));
  for (const g of b) {
    const y = e[g];
    let w = -1, M = t;
    for (let v = 0; v < u.length; v++) {
      const A = u[v];
      if (!A.alive) continue;
      const S = en(A.n, y) - A.d;
      S > M && (M = S, w = v);
    }
    if (w < 0) continue;
    const x = /* @__PURE__ */ new Set([w]), $ = [w];
    for (; $.length; ) {
      const v = $.pop(), [A, S, I] = u[v].v;
      for (const [N, k] of [[A, S], [S, I], [I, A]]) {
        const C = f.get(k * n + N);
        C === void 0 || x.has(C) || en(u[C].n, y) - u[C].d > t && (x.add(C), $.push(C));
      }
    }
    const E = [];
    for (const v of x) {
      const [A, S, I] = u[v].v;
      for (const [N, k] of [[A, S], [S, I], [I, A]]) {
        const C = f.get(k * n + N);
        (C === void 0 || !x.has(C)) && E.push([N, k]);
      }
    }
    for (const v of x) d(v);
    for (const [v, A] of E) h(v, A, g);
  }
  return u.filter((g) => g.alive);
}
function rg(e, t, n) {
  const o = e.length, s = /* @__PURE__ */ new Map();
  t.forEach((h, d) => {
    const [m, p, b] = h.v;
    s.set(m * o + p, d), s.set(p * o + b, d), s.set(b * o + m, d);
  });
  const r = new Array(t.length).fill(-1), i = [], a = [...t.keys()].sort((h, d) => t[d].area - t[h].area);
  for (const h of a) {
    if (r[h] >= 0) continue;
    const { n: d, d: m } = t[h], p = i.length, b = [h];
    r[h] = p;
    for (let y = 0; y < b.length; y++) {
      const [w, M, x] = t[b[y]].v;
      for (const [$, E] of [[w, M], [M, x], [x, w]]) {
        const v = s.get(E * o + $);
        if (v === void 0 || r[v] >= 0) continue;
        const A = t[v];
        en(A.n, d) < 1 - 1e-6 || A.v.some((S) => Math.abs(en(d, e[S]) - m) > n) || (r[v] = p, b.push(v));
      }
    }
    const g = b.length > 1 ? ig(b.map((y) => t[y].v), o) : t[h].v.slice();
    if (g) i.push(g);
    else {
      r[h] = p, i.push(t[h].v.slice());
      for (const y of b.slice(1))
        r[y] = i.length, i.push(t[y].v.slice());
    }
  }
  const c = /* @__PURE__ */ new Map();
  for (const h of i) for (const d of h) c.set(d, (c.get(d) ?? 0) + 1);
  const l = i.map((h) => {
    const d = h.filter((m) => (c.get(m) ?? 0) > 2);
    return d.length >= 3 ? d : h;
  }), u = [...new Set(l.flat())].sort((h, d) => h - d), f = new Map(u.map((h, d) => [h, d]));
  return { points: u.map((h) => e[h]), faces: l.map((h) => h.map((d) => f.get(d))) };
}
function ig(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const [i, a, c] of e) for (const [l, u] of [[i, a], [a, c], [c, i]]) n.add(l * t + u);
  const o = /* @__PURE__ */ new Map();
  for (const i of n) {
    const a = Math.floor(i / t), c = i % t;
    if (!n.has(c * t + a)) {
      if (o.has(a)) return null;
      o.set(a, c);
    }
  }
  const s = o.keys().next().value, r = [s];
  for (let i = o.get(s); i !== s; i = o.get(i)) {
    if (i === void 0 || r.length > o.size) return null;
    r.push(i);
  }
  return r.length === o.size ? r : null;
}
function ag(e, t, n = 1e-9) {
  const o = [];
  for (const s of t) {
    const r = Fl(e, s);
    if (s.length === 3 || !r) {
      o.push([...s]);
      continue;
    }
    const i = s.reduce((a, c) => a + en(r, e[c]), 0) / s.length;
    if (s.every((a) => Math.abs(en(r, e[a]) - i) <= n)) {
      o.push([...s]);
      continue;
    }
    o.push(...cg(e, s, r));
  }
  return o;
}
function Fl(e, t) {
  const n = [0, 0, 0];
  for (let s = 0; s < t.length; s++) {
    const r = e[t[s]], i = e[t[(s + 1) % t.length]];
    n[0] += (r[1] - i[1]) * (r[2] + i[2]), n[1] += (r[2] - i[2]) * (r[0] + i[0]), n[2] += (r[0] - i[0]) * (r[1] + i[1]);
  }
  const o = Math.hypot(...n);
  return o > 0 ? [n[0] / o, n[1] / o, n[2] / o] : null;
}
function cg(e, t, n) {
  const o = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], s = Zi(n, o), r = Math.hypot(...s), i = [s[0] / r, s[1] / r, s[2] / r], a = Zi(n, i), c = new Map(t.map((m) => [m, [en(e[m], i), en(e[m], a)]])), l = (m, p, b) => {
    const [g, y] = c.get(m), [w, M] = c.get(p), [x, $] = c.get(b);
    return (w - g) * ($ - y) - (M - y) * (x - g);
  }, u = (m, p, b, g) => l(p, b, m) >= 0 && l(b, g, m) >= 0 && l(g, p, m) >= 0, f = [...t], h = [];
  let d = 0;
  for (; f.length > 3 && d++ < 10 * t.length * t.length; ) {
    let m = !1;
    for (let p = 0; p < f.length; p++) {
      const b = f[(p + f.length - 1) % f.length], g = f[p], y = f[(p + 1) % f.length];
      if (!(l(b, g, y) <= 0) && !f.some((w) => w !== b && w !== g && w !== y && u(w, b, g, y))) {
        h.push([b, g, y]), f.splice(p, 1), m = !0;
        break;
      }
    }
    if (!m) break;
  }
  if (f.length > 3)
    for (let m = 1; m + 1 < f.length; m++) h.push([f[0], f[m], f[m + 1]]);
  else h.push(f);
  return h;
}
function lg(e, t) {
  const n = Math.max(1, ...e.flatMap((s) => s.map(Math.abs))), o = 1e-9 * n;
  for (const s of t) {
    const r = [0, 0, 0];
    for (let l = 0; l < s.length; l++) {
      const u = e[s[l]], f = e[s[(l + 1) % s.length]];
      r[0] += (u[1] - f[1]) * (u[2] + f[2]), r[1] += (u[2] - f[2]) * (u[0] + f[0]), r[2] += (u[0] - f[0]) * (u[1] + f[1]);
    }
    const i = Math.hypot(...r);
    if (!(i > 0)) return !1;
    const a = [r[0] / i, r[1] / i, r[2] / i], c = en(a, e[s[0]]);
    if (s.some((l) => Math.abs(en(a, e[l]) - c) > o) || e.some((l) => en(a, l) - c > o)) return !1;
  }
  return !0;
}
var ci = (e) => {
  throw new B("kernel-failure", e);
}, fg = (e) => `(${e.map((t) => +t.toPrecision(4)).join(", ")})`;
function Qh(e, t, n = 1e-6) {
  const o = t.length / 3, s = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (let b = 0; b < e.length; b++)
    s[b % 3] = Math.min(s[b % 3], e[b]), r[b % 3] = Math.max(r[b % 3], e[b]);
  const i = Math.max(...r.map((b, g) => b - s[g])), a = 1e-7 * i, c = /* @__PURE__ */ new Map(), l = new Int32Array(e.length / 3);
  for (let b = 0; b < l.length; b++) {
    const g = [0, 1, 2].map((y) => Math.round(e[3 * b + y] / (10 * a))).join();
    c.has(g) || c.set(g, c.size), l[b] = c.get(g);
  }
  const u = (b, g) => {
    const y = 3 * t[3 * b + g];
    return [e[y], e[y + 1], e[y + 2]];
  }, f = new Float64Array(6 * o);
  let h = 0;
  for (let b = 0; b < o; b++) for (let g = 0; g < 3; g++) {
    const y = [u(b, 0)[g], u(b, 1)[g], u(b, 2)[g]];
    f[6 * b + g] = Math.min(...y), f[6 * b + 3 + g] = Math.max(...y), h += (f[6 * b + 3 + g] - f[6 * b + g]) / (3 * o);
  }
  const d = Math.max(2 * h, i / 96), m = /* @__PURE__ */ new Map(), p = Math.ceil(i / d) + 2;
  for (let b = 0; b < o; b++) {
    const g = (M, x) => Math.floor((f[6 * b + x + M] - s[M]) / d), y = [];
    for (let M = g(0, 0); M <= g(0, 3); M++) for (let x = g(1, 0); x <= g(1, 3); x++) for (let $ = g(2, 0); $ <= g(2, 3); $++) y.push((M * p + x) * p + $);
    const w = /* @__PURE__ */ new Set();
    for (const M of y) for (const x of m.get(M) ?? []) {
      if (w.has(x)) continue;
      w.add(x);
      let $ = !1;
      for (let I = 0; I < 3 && !$; I++) $ = f[6 * b + I] > f[6 * x + 3 + I] || f[6 * x + I] > f[6 * b + 3 + I];
      if ($) continue;
      const E = [0, 1, 2].map((I) => l[t[3 * b + I]]), v = [0, 1, 2].map((I) => l[t[3 * x + I]]);
      if (E.some((I) => v.includes(I))) continue;
      const A = [0, 1, 2].map((I) => u(b, I)), S = [0, 1, 2].map((I) => u(x, I));
      for (let I = 0; I < 3; I++) {
        const N = Lf(A[I], A[(I + 1) % 3], S, a, n) ?? Lf(S[I], S[(I + 1) % 3], A, a, n);
        if (N) return N;
      }
    }
    for (const M of y) {
      const x = m.get(M);
      x ? x.push(b) : m.set(M, [b]);
    }
  }
  return null;
}
function Lf(e, t, [n, o, s], r, i) {
  const a = o[0] - n[0], c = o[1] - n[1], l = o[2] - n[2], u = s[0] - n[0], f = s[1] - n[1], h = s[2] - n[2], d = c * h - l * f, m = l * u - a * h, p = a * f - c * u, b = d * d + m * m + p * p, g = Math.sqrt(b);
  if (!(g > r * r)) return null;
  const y = ((e[0] - n[0]) * d + (e[1] - n[1]) * m + (e[2] - n[2]) * p) / g, w = ((t[0] - n[0]) * d + (t[1] - n[1]) * m + (t[2] - n[2]) * p) / g;
  if (Math.abs(y) <= r || Math.abs(w) <= r || y > 0 == w > 0) return null;
  const M = y / (y - w), x = e[0] + (t[0] - e[0]) * M, $ = e[1] + (t[1] - e[1]) * M, E = e[2] + (t[2] - e[2]) * M, v = x - n[0], A = $ - n[1], S = E - n[2], I = ((A * h - S * f) * d + (S * u - v * h) * m + (v * f - A * u) * p) / b, N = ((c * S - l * A) * d + (l * v - a * S) * m + (a * A - c * v) * p) / b;
  return I > i && N > i && I + N < 1 - i ? [x, $, E] : null;
}
function ed(e, t, n, o, s) {
  t.isValid() || ci(`The ${n} did not give a valid closed solid. ${s}`);
  const r = e.scope(() => t.solids().length);
  r !== 1 && ci(`The ${n} fell into ${r} pieces. ${s}`);
  const i = t.volume;
  (!(i > 0) || !(Math.abs(i - o.volume) <= o.tolerance * Math.abs(o.volume) + (o.slack ?? 0))) && ci(`The ${n} has a volume of ${+i.toPrecision(7)} mm^3 where its shape should have ${+o.volume.toPrecision(7)} mm^3, so it was refused. ${s}`);
  const a = t.bbox(), c = Math.hypot(a.max.x - a.min.x, a.max.y - a.min.y, a.max.z - a.min.z);
  let l = null;
  for (const u of [2e-3, 2e-4])
    if (l = e.scope(() => {
      const f = t.mesh(u * c, 15);
      return Qh(f.vertices, f.triangles);
    }), !l) return;
  ci(`The ${n} runs through itself near ${fg(l)}. ${s}`);
}
var Ms = (e) => {
  throw new B("invalid-input", e);
}, Qn = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Ln = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Xs = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], vr = 1e-9, Bf = 3;
function ug(e, t) {
  const n = Array.isArray(e) ? [e] : e && typeof e == "object" && "outer" in e ? [e.outer, ...e.holes ?? []] : [null];
  for (const o of n)
    (!Array.isArray(o) || o.length < 3 || o.some((s) => !Number.isInteger(s) || s < 0 || s >= t)) && Ms("Polyhedron faces must index at least three existing points.");
  return n;
}
function hg(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.map((s, r) => {
    const i = s.join();
    return n.get(i) ?? (n.set(i, r), r);
  });
  return t.map((s) => s.map((r) => r.map((i) => o[i])));
}
function td(e, t) {
  const n = [0, 0, 0];
  for (const o of t) for (let s = 1; s + 1 < o.length; s++) {
    const r = Xs(Qn(e[o[s]], e[o[0]]), Qn(e[o[s + 1]], e[o[0]]));
    n[0] += r[0], n[1] += r[1], n[2] += r[2];
  }
  return n;
}
function nd(e, t) {
  const n = Fl(e, t[0]), o = [...new Set(t.flat())];
  if (!n) return null;
  const s = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], r = Xs(n, s), i = Math.hypot(...r), a = [r[0] / i, r[1] / i, r[2] / i], c = Xs(n, a), l = e[o[0]], u = [];
  for (const f of [o.map(() => 1), o.map((h) => Ln(Qn(e[h], l), a)), o.map((h) => Ln(Qn(e[h], l), c))]) {
    const h = Float64Array.from(f), d = Math.hypot(...h);
    Ji(u, h), Ji(u, h);
    const m = Math.hypot(...h);
    m > 1e-9 * d && u.push(h.map((p) => p / m));
  }
  return { ids: o, n, basis: u };
}
function Ji(e, t) {
  for (const n of e) {
    let o = 0;
    for (let s = 0; s < t.length; s++) o += n[s] * t[s];
    for (let s = 0; s < t.length; s++) t[s] -= o * n[s];
  }
}
function od(e, t) {
  const n = e[t.ids[0]], o = Float64Array.from(t.ids, (s) => Ln(Qn(e[s], n), t.n));
  return Ji(t.basis, o), o;
}
function dg(e, t) {
  if (t.length === 1 && t[0].length === 3) return 0;
  const n = nd(e, t);
  return n ? od(e, n).reduce((o, s) => Math.max(o, Math.abs(s)), 0) : 0;
}
function mg(e, t) {
  const n = e.map((r) => [r[0], r[1], r[2]]), o = t.filter((r) => r.length > 1 || r[0].length > 3), s = 3 * e.length;
  for (let r = 0; r < 12; r++) {
    const i = o.map((p) => nd(n, p)).filter((p) => p !== null), a = i.map((p) => od(n, p).map((b) => -b));
    if (a.every((p) => p.every((b) => Math.abs(b) <= vr / 20))) return n;
    const c = (p) => {
      const b = new Float64Array(s);
      return i.forEach((g, y) => g.ids.forEach((w, M) => {
        for (let x = 0; x < 3; x++) b[3 * w + x] += g.n[x] * p[y][M];
      })), b;
    }, l = (p) => p.reduce((b, g) => b + g * g, 0), u = new Float64Array(s);
    let f = c(a), h = f.slice(), d = l(f);
    const m = 1e-24 * d;
    for (let p = 0; p < 4e3 && d > m; p++) {
      const b = i.map((x) => {
        const $ = Float64Array.from(x.ids, (E) => h[3 * E] * x.n[0] + h[3 * E + 1] * x.n[1] + h[3 * E + 2] * x.n[2]);
        return Ji(x.basis, $), $;
      }), g = b.reduce((x, $) => x + l($), 0);
      if (!(g > 0)) break;
      const y = d / g;
      for (let x = 0; x < s; x++) u[x] += y * h[x];
      a.forEach((x, $) => {
        for (let E = 0; E < x.length; E++) x[E] -= y * b[$][E];
      }), f = c(a);
      const w = l(f), M = w / d;
      d = w, h = h.map((x, $) => f[$] + M * x);
    }
    n.forEach((p, b) => {
      for (let g = 0; g < 3; g++) p[g] += u[3 * b + g];
    });
  }
  return null;
}
function pg(e, t, n) {
  const o = t.map((r) => dg(e, r));
  let s = t.flatMap((r, i) => o[i] <= Math.max(n, vr) ? [r] : Ec(e, r));
  if (n <= vr || o.every((r) => r <= vr)) return { points: e, faces: s };
  for (let r = 0; r < 12; r++) {
    const i = mg(e, s), a = /* @__PURE__ */ new Set();
    if (i && i.forEach((h, d) => {
      Math.hypot(...Qn(h, e[d])) > Bf * n && a.add(d);
    }), i && !a.size) return { points: i, faces: s };
    const c = (h) => h.reduce((d, m) => d + m.length, 0), l = s.filter((h) => c(h) > 3 && (!i || h.some((d) => d.some((m) => a.has(m)))));
    if (!l.length) break;
    const u = Math.min(...l.map(c)), f = new Set(l.filter((h) => c(h) === u));
    s = s.flatMap((h) => f.has(h) ? Ec(e, h) : [h]);
  }
  return Ms(`The vertices cannot be moved onto their faces within ${Bf} times the tolerance of ${n}.`);
}
function Ec(e, t) {
  const n = Fl(e, t[0]);
  if (!n) return Ms("A polyhedron face has no area.");
  if (t.length === 1 && t[0].length === 3) return [t];
  const o = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], s = Xs(n, o), r = Math.hypot(...s), i = [s[0] / r, s[1] / r, s[2] / r], a = Xs(n, i), c = new Map(t.flat().map(($) => [$, [Ln(e[$], i), Ln(e[$], a)]])), l = ($, E, v) => {
    const [A, S] = c.get($), [I, N] = c.get(E), [k, C] = c.get(v);
    return (I - A) * (C - S) - (N - S) * (k - A);
  }, u = () => Ms("A polyhedron face whose vertices do not lie in one plane could not be split into triangles: its loops cross or touch.");
  let f = [...t[0]];
  const h = ($) => $.reduce((E, v) => c.get(v)[0] > c.get(E)[0] ? v : E, $[0]), d = t.slice(1).map(($) => ({ h: $, m: h($) })).sort(($, E) => c.get(E.m)[0] - c.get($.m)[0]), m = ($, E, v, A) => v !== $ && v !== E && A !== $ && A !== E && l($, E, v) * l($, E, A) <= 0 && l(v, A, $) * l(v, A, E) <= 0;
  d.forEach(({ h: $, m: E }, v) => {
    const A = f.map((k, C) => ({ i: k, pos: C, d: Math.hypot(c.get(k)[0] - c.get(E)[0], c.get(k)[1] - c.get(E)[1]) })).sort((k, C) => k.d - C.d), S = [f, ...d.slice(v).map((k) => k.h)], I = A.find(({ i: k, pos: C }) => {
      if (S.some((F) => F.some((O, z) => m(E, k, O, F[(z + 1) % F.length])))) return !1;
      const P = f[(C + f.length - 1) % f.length], _ = f[(C + 1) % f.length];
      return l(P, k, _) > 0 ? l(P, k, E) > 0 && l(k, _, E) > 0 : l(P, k, E) > 0 || l(k, _, E) > 0;
    });
    if (!I) return u();
    const N = $.indexOf(E);
    f = [...f.slice(0, I.pos + 1), ...$.slice(N), ...$.slice(0, N + 1), ...f.slice(I.pos)];
  });
  const p = f.map(($) => ({ i: $, x: c.get($)[0], y: c.get($)[1], quality: 0, block: null, gone: !1, fresh: !1 }));
  p.forEach(($, E) => {
    $.prev = p[(E + p.length - 1) % p.length], $.next = p[(E + 1) % p.length];
  });
  const b = ($, E) => ($.x - E.x) ** 2 + ($.y - E.y) ** 2, g = ($, E, v) => (E.x - $.x) * (v.y - $.y) - (E.y - $.y) * (v.x - $.x), y = ($) => {
    const E = $.prev, v = $.next, A = g(E, $, v);
    if ($.fresh = !0, $.block = null, $.quality = A > 0 ? A / (b(E, $) + b($, v) + b(E, v)) : 0, $.quality > 0) {
      for (let S = v.next; S !== E; S = S.next)
        if (S.i !== E.i && S.i !== $.i && S.i !== v.i && g(E, $, S) >= 0 && g($, v, S) >= 0 && g(v, E, S) >= 0) {
          $.block = S;
          break;
        }
    }
  }, w = [];
  let M = p[0];
  for (let $ = p.length; $ > 3; $--) {
    let E = null, v = M;
    do
      (!v.fresh || v.block?.gone) && y(v), !v.block && v.quality > (E?.quality ?? 0) && (E = v), v = v.next;
    while (v !== M);
    if (!E) return u();
    w.push([[E.prev.i, E.i, E.next.i]]), E.gone = !0, E.prev.next = E.next, E.next.prev = E.prev, E.prev.fresh = E.next.fresh = !1, M = E.next;
  }
  w.push([[M.prev.i, M.i, M.next.i]]);
  const x = ($) => $.reduce((E, v) => E + Ln(td(e, v), n), 0);
  return Math.abs(x(w) - x([t])) <= 1e-9 * Math.abs(x([[t[0]]])) ? w : u();
}
function gg(e, t) {
  const n = e.map((i, a) => a), o = /* @__PURE__ */ new Map(), s = (i) => {
    for (; n[i] !== i; ) i = n[i] = n[n[i]];
    return i;
  };
  e.forEach((i, a) => {
    const c = i.map((u) => Math.round(u * 1e6)).join(), l = o.get(c);
    l === void 0 ? o.set(c, a) : n[s(a)] = s(l);
  });
  for (const i of t) for (const a of i) for (const c of a) n[s(c)] = s(i[0][0]);
  const r = /* @__PURE__ */ new Map();
  for (const i of t) {
    const a = s(i[0][0]);
    (r.get(a) ?? r.set(a, []).get(a)).push(i);
  }
  return [...r.values()].map((i) => {
    const a = [1 / 0, 1 / 0, 1 / 0], c = [-1 / 0, -1 / 0, -1 / 0];
    for (const d of i) for (const m of d) for (const p of m) for (let b = 0; b < 3; b++)
      a[b] = Math.min(a[b], e[p][b]), c[b] = Math.max(c[b], e[p][b]);
    const l = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], u = [0, 0, 0];
    let f = 0, h = 0;
    for (const d of i) {
      const m = td(e, d);
      f += Ln(Qn(e[d[0][0]], l), m) / 6, h += Math.hypot(...m);
      for (let p = 0; p < 3; p++) u[p] += m[p];
    }
    return { faces: i, volume: f, closed: Math.hypot(...u) <= 1e-6 * h, box: [a, c] };
  });
}
function bg(e, t, n) {
  if (n.some((s, r) => s < t.box[0][r] || s > t.box[1][r])) return !1;
  let o = 0;
  for (const s of t.faces) for (const r of s) for (let i = 1; i + 1 < r.length; i++) {
    const a = Qn(e[r[0]], n), c = Qn(e[r[i]], n), l = Qn(e[r[i + 1]], n), u = Math.hypot(...a), f = Math.hypot(...c), h = Math.hypot(...l);
    o += 2 * Math.atan2(Ln(a, Xs(c, l)), u * f * h + Ln(a, c) * h + Ln(c, l) * u + Ln(l, a) * f);
  }
  return Math.abs(o) > 2 * Math.PI;
}
function yg(e, t) {
  const n = (r, i) => r !== i && Math.abs(r.volume) < Math.abs(i.volume) && bg(e, i, e[r.faces[0][0][0]]), o = t.filter((r) => r.volume > 0).map((r) => ({ body: r, voids: [] })), s = (r) => t.filter((i) => n(r, i)).sort((i, a) => Math.abs(i.volume) - Math.abs(a.volume))[0];
  for (const r of t) {
    const i = s(r);
    if (r.volume > 0) {
      i && i.volume > 0 && Ms("One shell of the polyhedron lies inside another and points outwards too; the faces of a void must point into the void.");
      continue;
    }
    const a = o.find((c) => c.body === i);
    if (!a) return Ms("A shell of the polyhedron points inwards (its faces run clockwise seen from outside) and does not lie inside a body.");
    a.voids.push(r);
  }
  return o;
}
function Mg(e, t) {
  const n = Qh(e.flat(), t.flatMap((o) => Ec(e, o)).flat(2), -1e-9);
  n && Ms(`The polyhedron faces run through each other near (${n.map((o) => +o.toPrecision(4)).join(", ")}).`);
}
var it = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], $e = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], lt = (e, t) => [e[0] * t, e[1] * t, e[2] * t], ke = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Dt = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], We = (e) => Math.hypot(e[0], e[1], e[2]), wt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), vo = (e) => lt(e, 1 / We(e)), sd = (e, t, n) => it(lt(e, 1 - n), t, n), ao = (e) => [e.x, e.y, e.z];
function Qi(e, t, n) {
  const o = Math.cos(n);
  return it(it(lt(e, o), Dt(t, e), Math.sin(n)), t, ke(t, e) * (1 - o));
}
var us = (e, t = 1) => [e[0] * t, e[1] * t, e[2] * t, t], bn = (e) => [e[0] / e[3], e[1] / e[3], e[2] / e[3]], Ia = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n, e[3] + (t[3] - e[3]) * n];
function wg(e, t) {
  const n = [], o = [];
  let s = e;
  for (; s.length; )
    n.push(s[0]), o.unshift(s.at(-1)), s = s.slice(1).map((r, i) => Ia(s[i], r, t));
  return [n, o];
}
function xg(e) {
  const t = e.length;
  return Array.from({ length: t + 1 }, (n, o) => o === 0 ? e[0] : o === t ? e[t - 1] : Ia(e[o], e[o - 1], o / t));
}
function vg(e, t) {
  let n = e;
  for (; n.length <= t; ) n = xg(n);
  return n;
}
function $g(e) {
  const t = e.length - 1, n = e[0][3], o = e[t][3];
  return n === 1 && o === 1 ? e : e.map((s, r) => {
    const i = 1 / (n ** ((t - r) / t) * o ** (r / t));
    return [s[0] * i, s[1] * i, s[2] * i, s[3] * i];
  });
}
function Bo(e, t) {
  const n = e.length - 1;
  let o = e, s = [0, 0, 0, 0], r = [0, 0, 0, 0];
  for (let f = n; f > 0; f--)
    f === 2 && (s = [0, 1, 2, 3].map((h) => n * (n - 1) * (o[2][h] - 2 * o[1][h] + o[0][h]))), f === 1 && (r = [0, 1, 2, 3].map((h) => n * (o[1][h] - o[0][h]))), o = o.slice(1).map((h, d) => Ia(o[d], h, t));
  const i = o[0], a = i[3], c = bn(i), l = [0, 1, 2].map((f) => (r[f] - r[3] * c[f]) / a), u = [0, 1, 2].map((f) => (s[f] - 2 * r[3] * l[f] - s[3] * c[f]) / a);
  return [c, l, u];
}
function rd(e, t, n, o) {
  const s = n.map((l, u) => us(l, o?.[u] ?? 1)), r = t[e], i = t[n.length], a = [0], c = [];
  for (let l = e; l < n.length; l++) {
    const u = t[l], f = t[l + 1];
    f - u > 1e-12 * (i - r) && (c.push(Array.from({ length: e + 1 }, (h, d) => {
      const m = Array.from({ length: e + 1 }, (p, b) => s[l - e + b]);
      for (let p = 1; p <= e; p++) {
        const b = p <= e - d ? u : f;
        for (let g = e; g >= p; g--) {
          const y = t[l - e + g], w = t[l + 1 + g - p];
          m[g] = Ia(m[g - 1], m[g], (b - y) / (w - y));
        }
      }
      return m[e];
    })), a.push((f - r) / (i - r)));
  }
  return a[a.length - 1] = 1, { breaks: a, segments: c };
}
function Eg(e, t) {
  let n = 0;
  for (; n < e.segments.length - 1 && t >= e.breaks[n + 1]; ) n++;
  return [n, Math.max(0, Math.min(1, (t - e.breaks[n]) / (e.breaks[n + 1] - e.breaks[n])))];
}
function Sc(e, t) {
  const [n, o] = Eg(e, t);
  return Bo(e.segments[n], o)[0];
}
function id(e, t, n = 1e-9) {
  const o = [...e.breaks], s = [...e.segments];
  for (const r of t) {
    if (o.some((a) => Math.abs(a - r) <= n)) continue;
    const i = o.findIndex((a) => a > r) - 1;
    s.splice(i, 1, ...wg(s[i], (r - o[i]) / (o[i + 1] - o[i]))), o.splice(i + 1, 0, r);
  }
  return { breaks: o, segments: s };
}
function Sg(e, t, n) {
  const o = id(e, [t, n].filter((l) => l > 1e-9 && l < 0.999999999)), s = (l) => o.breaks.findIndex((u) => Math.abs(u - l) <= 2e-9), r = s(t), i = s(n), a = o.breaks[r], c = o.breaks[i];
  return { breaks: o.breaks.slice(r, i + 1).map((l) => (l - a) / (c - a)), segments: o.segments.slice(r, i) };
}
var Ac = (e) => ({ breaks: e.breaks.map((t) => 1 - t).reverse(), segments: e.segments.map((t) => [...t].reverse()).reverse() }), ea = (() => {
  const e = Math.sqrt(5 - 2 * Math.sqrt(1.4285714285714286)) / 3, t = Math.sqrt(5 + 2 * Math.sqrt(10 / 7)) / 3, n = (322 + 13 * Math.sqrt(70)) / 900, o = (322 - 13 * Math.sqrt(70)) / 900;
  return [[-t, o], [-e, n], [0, 128 / 225], [e, n], [t, o]].map(([s, r]) => [(1 + s) / 2, r / 2]);
})(), Ag = class ad {
  constructor(t) {
    we(this, "length");
    /** Lengths at which pieces join, with the angle (radians) the direction turns there. */
    we(this, "joins", []);
    we(this, "cells", []);
    we(this, "segments");
    this.segments = t;
    const n = 24;
    let o = 0;
    t.forEach((s, r) => {
      r && this.joins.push({ at: o, turn: Zr(Bo(t[r - 1], 1)[1], Bo(s, 0)[1]) });
      for (let i = 0; i < n; i++) {
        const a = i / n, c = (i + 1) / n, l = Ka(s, a, c);
        this.cells.push({ segment: s, t0: a, t1: c, s0: o, s1: o + l }), o += l;
      }
    }), this.length = o;
  }
  reversed() {
    return new ad(this.segments.map((t) => [...t].reverse()).reverse());
  }
  /** Points along the curve, `n` (even) steps per segment, each with its share `ds` of the length (Simpson's
   * rule); the first point of a segment carries the turn (radians) from the segment before. */
  *walk(t) {
    let n = 0;
    for (let o = 0; o < this.segments.length; o++) {
      const s = this.segments[o];
      for (let r = 0; r <= t; r++) {
        r && (n += Ka(s, (r - 1) / t, r / t));
        const { speed: i, ...a } = Uf(s, r / t);
        yield { s: n, ds: i * (r === 0 || r === t ? 1 : r % 2 ? 4 : 2) / (3 * t), turn: r || !o ? 0 : this.joins[o - 1].turn, first: r === 0, ...a };
      }
    }
  }
  /** Point, unit tangent and curvature vector at length s; `before`: as a join is reached. */
  at(t, n = !1) {
    let o = 0, s = this.cells.length - 1;
    for (; o < s; ) {
      const p = o + s >> 1;
      (n ? this.cells[p].s1 >= t : this.cells[p].s1 > t) ? s = p : o = p + 1;
    }
    const { segment: r, t0: i, t1: a, s0: c, s1: l } = this.cells[o], u = Math.max(0, Math.min(l - c, t - c));
    let f = i + (a - i) * u / (l - c);
    for (let p = 0; p < 8; p++) {
      const b = (Ka(r, i, f) - u) / (We(Bo(r, f)[1]) || 1);
      if (f = Math.max(i, Math.min(a, f - b)), Math.abs(b) < 1e-15) break;
    }
    const { point: h, tangent: d, curvature: m } = Uf(r, f);
    return { point: h, tangent: d, curvature: m };
  }
};
function Uf(e, t) {
  const [n, o, s] = Bo(e, t), r = We(o), i = lt(o, 1 / r);
  return { point: n, tangent: i, curvature: lt(it(s, i, -ke(s, i)), 1 / (r * r)), speed: r };
}
function Ka(e, t, n) {
  let o = 0;
  for (const [s, r] of ea) o += r * We(Bo(e, t + (n - t) * s)[1]);
  return o * (n - t);
}
var Zr = (e, t) => Math.atan2(We(Dt(e, t)), ke(e, t));
function Tg(e, t) {
  const n = e.length - 1, o = t[0].length, s = e[1] - e[0], r = e[n] - e[n - 1], i = (u) => {
    const f = Br(e, t, u, u);
    return u.map((h, d) => (6 * (t[1][d] - t[0][d]) / s - 4 * f[0][d] - 2 * f[1][d]) / s - (2 * f[n - 1][d] + 4 * f[n][d] - 6 * (t[n][d] - t[n - 1][d]) / r) / r);
  }, a = i(new Float64Array(o)), c = i(new Float64Array(o).fill(1)), l = a.map((u, f) => u / (u - c[f]));
  return Br(e, t, l, l);
}
function Br(e, t, n, o) {
  const s = e.length, r = t[0].length, i = (u) => e[u + 1] - e[u], a = (u, f) => (t[u + 1][f] - t[u][f]) / i(u), c = [], l = [];
  for (let u = 0; u < s; u++) {
    const f = u === 0 ? n : u === s - 1 ? o : void 0;
    let h = 0, d = 1, m = 0;
    const p = new Float64Array(r);
    if (f) p.set(f);
    else if (u === 0) {
      d = 2, m = 1;
      for (let g = 0; g < r; g++) p[g] = 3 * a(0, g);
    } else if (u === s - 1) {
      h = 1, d = 2;
      for (let g = 0; g < r; g++) p[g] = 3 * a(s - 2, g);
    } else {
      h = 1 / i(u - 1), m = 1 / i(u), d = 2 * (h + m);
      for (let g = 0; g < r; g++) p[g] = 3 * (a(u - 1, g) * h + a(u, g) * m);
    }
    const b = d - h * (c[u - 1] ?? 0);
    c.push(m / b);
    for (let g = 0; g < r; g++) p[g] = (p[g] - h * (l[u - 1]?.[g] ?? 0)) / b;
    l.push(p);
  }
  for (let u = s - 2; u >= 0; u--) for (let f = 0; f < r; f++) l[u][f] -= c[u] * l[u + 1][f];
  return l;
}
function Jr(e, t, n, o, s, r, i) {
  const a = t - e, c = (i - e) / a, l = 1 - c, u = l * l * (1 + 2 * c), f = c * c * (1 + 2 * l), h = a * c * l * l, d = -a * c * c * l;
  return Float64Array.from({ length: n.length }, (m, p) => u * n[p] + f * o[p] + h * s[p] + d * r[p]);
}
function cd(e, t, n = !1) {
  const o = e.length, s = (a) => e[a + 1] - e[a], r = (a) => (t[a + 1] - t[a]) / s(a), i = (a, c) => {
    if (!n || o < 3) return r(a);
    const l = ((2 * s(a) + s(c)) * r(a) - s(a) * r(c)) / (s(a) + s(c));
    return l * r(a) <= 0 ? 0 : r(a) * r(c) <= 0 && Math.abs(l) > 3 * Math.abs(r(a)) ? 3 * r(a) : l;
  };
  return e.map((a, c) => {
    if (c === 0) return i(0, 1);
    if (c === o - 1) return i(o - 2, o - 3);
    if (r(c - 1) * r(c) <= 0) return 0;
    const l = 2 * s(c) + s(c - 1), u = s(c) + 2 * s(c - 1);
    return (l + u) / (l / r(c - 1) + u / r(c));
  });
}
var Ig = 1e-4, Pg = 16, jf = (e) => `(${e.map((t) => +t.toPrecision(4)).join(", ")})`;
function Wa(e, t, n) {
  const o = Dt(t, n), s = We(o);
  return s < 1e-15 ? e : Qi(e, lt(o, 1 / s), Math.atan2(s, ke(t, n)));
}
function Ng(e, t, n, o) {
  const { up: s, twist: r = 0, scale: i, orient: a = !0, corners: c } = o, l = s === "fixed", u = e.extrude(t, 1).massProperties(1), f = u.volume, h = t.bbox(), d = o.anchor === "origin" ? [0, 0, 0] : Array.isArray(o.anchor) ? [o.anchor[0], o.anchor[1], 0] : [(h.min.x + h.max.x) / 2, (h.min.y + h.max.y) / 2, 0], m = (C) => [C[0] - d[0], C[1] - d[1], 0], p = [...t.faces()].flatMap((C) => [...C.outerWire().edges()]).flatMap((C) => Array.from({ length: C.geomType === "line" ? 1 : 24 }, (P, _) => m(ao(C.pointAt(_ / 24))))), b = _g(i), g = lt(m(ao(u.center)), f), y = n.at(0).tangent, w = r === 0 && i === void 0 && s === void 0;
  let M = [0, 0, y[2] < 0 ? -1 : 1], x = y;
  const $ = M[2], E = (C) => a ? Wa(C, M, y) : C;
  let v = E([1, 0, 0]), A = E([0, 1, 0]);
  M = E(M);
  let S, I = 0, N = a || l;
  const k = kg(n);
  for (const C of n.walk(Pg)) {
    if (C.turn > Ig)
      if (c === "pieces") N = !1;
      else {
        if (!k || !w) throw new B("unsupported", `The sweep path has a corner near ${jf(C.point)}, which can be mitred only on a path in one plane, without twist, scale or an up direction. Let its pieces meet in one direction (a spline takes startTangent and endTangent), round the corner, or sweep in 'pieces'.`);
        {
          const D = vo($e(C.tangent, lt(x, ke(C.tangent, x))));
          I -= 2 * Math.tan(C.turn / 2) * ke(it(lt(v, g[0]), A, g[1]), D);
        }
      }
    if (typeof s == "object" || s === "frenet") {
      const D = s === "frenet" ? C.curvature : s, R = $e(D, lt(C.tangent, ke(D, C.tangent)));
      if (We(R) > 1e-9 * We(D)) {
        const L = vo(R), U = Dt(C.tangent, L);
        S ?? (S = [ke(v, L), ke(v, U)]), v = it(lt(L, S[0]), U, S[1]), A = lt(Dt(C.tangent, v), $);
      } else N = !1;
    } else l || (v = Wa(v, x, C.tangent), A = Wa(A, x, C.tangent));
    x = C.tangent;
    const P = b(C.s / n.length), _ = r * Math.PI / 180 * C.s / n.length;
    if (l) {
      I += C.ds * f * P ** 2 * Math.abs(ke(M, x));
      continue;
    }
    const F = ke(_ ? Qi(v, x, _) : v, C.curvature), O = ke(_ ? Qi(A, x, _) : A, C.curvature), z = P * Math.max(...p.map((D) => D[0] * F + D[1] * O));
    if (N && z >= 1 - 1e-6) {
      const D = 1 / We(C.curvature);
      throw new B("kernel-failure", `The sweep path bends too tightly near ${jf(C.point)}: its radius there is ${+D.toPrecision(3)} mm, and the profile reaches ${+(z * D).toPrecision(3)} mm towards the inside. Use a gentler curve or a smaller profile.`);
    }
    I += C.ds * (f * P ** 2 - P ** 3 * (g[0] * F + g[1] * O));
  }
  return (C) => ed(e, C, "sweep", { volume: N ? I : C.volume, tolerance: 1e-4 }, "Use a gentler path or a smaller profile, and keep the path clear of itself.");
}
function _g(e) {
  if (e === void 0) return () => 1;
  if (!Array.isArray(e[0])) {
    const [r, i] = e;
    return (a) => r + (i - r) * a;
  }
  const t = e, n = t.map((r) => r[0]), o = t.map((r) => r[1]), s = cd(n, o, !0);
  return (r) => {
    let i = 0;
    for (; i < n.length - 2 && r > n[i + 1]; ) i++;
    return Jr(n[i], n[i + 1], [o[i]], [o[i + 1]], [s[i]], [s[i + 1]], r)[0];
  };
}
function kg(e) {
  const t = [...e.walk(8)].map((a) => a.point), n = t[0], o = t.reduce((a, c) => We($e(c, n)) > We($e(a, n)) ? c : a, n), s = $e(o, n);
  if (We(s) === 0) return !0;
  const r = t.reduce((a, c) => {
    const l = Dt(s, $e(c, n));
    return We(l) > We(a) ? l : a;
  }, [0, 0, 0]);
  if (We(r) <= 1e-9 * We(s) ** 2) return !0;
  const i = vo(r);
  return Zr(s, i) > 0 && t.every((a) => Math.abs(ke($e(a, n), i)) <= 1e-6 * e.length);
}
var co = (e) => [e.x, e.y, e.z], Gf = (e) => e._identity(), Vf = 48;
function Cg(e) {
  const t = e.degree, n = e.knots, o = e.points.length - 1, s = e.weights, r = e.points.map((l, u) => {
    const f = s ? s[u] : 1;
    return [l.x * f, l.y * f, l.z * f, f];
  }), i = n[t], a = n[o + 1], c = Array.from({ length: t + 1 }, () => [0, 0, 0, 0]);
  return (l) => {
    const u = Math.min(a, Math.max(i, i + l * (a - i)));
    let f = t;
    for (; f < o && n[f + 1] <= u; ) f++;
    for (let d = 0; d <= t; d++) for (let m = 0; m < 4; m++) c[d][m] = r[d + f - t][m];
    for (let d = 1; d <= t; d++) for (let m = t; m >= d; m--) {
      const p = n[m + f - t], b = n[m + 1 + f - d] - p, g = b > 0 ? (u - p) / b : 0;
      for (let y = 0; y < 4; y++) c[m][y] = (1 - g) * c[m - 1][y] + g * c[m][y];
    }
    const h = c[t];
    return [h[0] / h[3], h[1] / h[3], h[2] / h[3]];
  };
}
function Og(e, t) {
  const n = co(e.start), o = co(e.end);
  if (t === "line") return [n, o];
  let s = (a) => co(e.pointAt(a)), r = 16;
  if (t === "circle") {
    const a = e.length / (2 * Math.PI * Math.max(e.radius, 1e-12));
    r = Math.max(4, Math.min(Vf, Math.ceil(48 * a)));
  } else if (t === "bspline")
    try {
      const a = e.nurbs(), c = Cg(a), l = c(0), u = (f, h) => Math.hypot(f[0] - h[0], f[1] - h[1], f[2] - h[2]);
      s = u(l, n) <= u(l, o) ? c : (f) => c(1 - f), r = Math.max(8, Math.min(Vf, 4 * (a.points.length - a.degree)));
    } catch {
    }
  const i = [n];
  for (let a = 1; a < r; a++) i.push(s(a / r));
  return i.push(o), i;
}
function ld(e) {
  const t = [...e.faces()], n = /* @__PURE__ */ new Map(), o = t.map((r, i) => {
    n.set(Gf(r), i);
    const a = r.geomType, c = r.interiorPoint(), l = { index: i, name: r.name, surface: a, area: r.area, point: co(c), normal: co(r.normalAt(c)) };
    if (a === "cylinder" || a === "cone" || a === "sphere" || a === "torus") {
      const u = r.axis;
      return { ...l, radius: r.radius, axis: { origin: co(u.origin), direction: co(u.direction) } };
    }
    return l;
  }), s = [...e.edges()].map((r, i) => {
    const a = r.geomType, c = Og(r, a), l = [...r.faces()].map((f) => n.get(Gf(f))).filter((f) => f !== void 0), u = { index: i, curve: a, faces: l, length: r.length, closed: r.isClosed, points: c };
    return a === "circle" ? { ...u, radius: r.radius, center: co(r.arcCenter), axis: co(r.normal) } : u;
  });
  return { faces: o, edges: s };
}
function Fg(e, t) {
  const n = [...e.faces()];
  if (t.length !== n.length) throw new RangeError(`nameFaces: ${t.length} names for ${n.length} faces.`);
  const o = t.flatMap((r, i) => r === null ? [] : [i]);
  return o.length ? e._withFaceAttrs("named", o.map((r) => n[r]), null, o.map((r) => t[r])) : e;
}
function zl(e, t) {
  const n = [...e.edges()];
  if (!t.length) throw new RangeError("Select at least one edge.");
  if (new Set(t).size !== t.length) throw new RangeError("Each edge may be selected once.");
  return t.map((o) => {
    if (!Number.isInteger(o) || o < 0 || o >= n.length) throw new RangeError(`Edge index ${o} is not an edge of this solid (it has ${n.length}).`);
    return n[o];
  });
}
var Xf = 1e-6;
function fd(e, t, n, o) {
  const [s, r] = o;
  return s || r ? e.Spline([t, ...n], { tangents: [s ?? null, r ?? null] }) : e.Spline(t, ...n);
}
function Tc(e, t, n, o) {
  (!Number.isInteger(o) || o < 1 || o > 32) && V(`${e}: the degree must be a whole number from 1 to 32.`), (!Array.isArray(t) || t.length !== n + o + 1) && V(`${e}: ${n} control points of degree ${o} need ${n + o + 1} knots.`), ve(`${e} knots`, ...t), t.some((s, r) => r > 0 && s < t[r - 1]) && V(`${e}: the knots must not decrease.`);
}
function ud(e, t, n) {
  const o = n.points.map((c) => mn("NURBS point", c));
  Tc("A NURBS curve", n.knots, o.length, n.degree), n.weights && (n.weights.length !== o.length && V("A NURBS curve needs one weight per control point."), Ce("NURBS weights", ...n.weights));
  const s = e.Edge.fromNurbs({ degree: n.degree, knots: [...n.knots], points: o.map(Ae), weights: n.weights ? [...n.weights] : null }), r = s.pointAt(0), i = s.pointAt(1), a = o.at(-1);
  return Math.hypot(r.x - t[0], r.y - t[1], r.z - t[2]) > Xf && V("A NURBS curve must start where the path before it ends."), Math.hypot(i.x - a[0], i.y - a[1], i.z - a[2]) > Xf && V("A NURBS curve must end at its last control point (repeat the end knots degree + 1 times)."), s;
}
function zg(e, t, n) {
  if (n.kind === "line") {
    const o = Ae(mn("Curve point", n.to));
    return { edge: e.Line(t, o), to: o };
  }
  if (n.kind === "arc") {
    const o = Ae(mn("Curve point", n.to));
    return { edge: e.ThreePointArc(t, Ae(mn("Arc point", n.via)), o), to: o };
  }
  if (n.kind === "spline") {
    (!Array.isArray(n.through) || !n.through.length) && V("A spline needs at least one point.");
    const o = n.through.map((r) => Ae(mn("Spline point", r))), s = [n.startTangent, n.endTangent].map((r) => r && gn("Spline tangent", r));
    return { edge: fd(e, t, o, s), to: o.at(-1) };
  }
  return n.kind === "nurbs" ? (n.curve?.points?.length || V("A NURBS curve needs control points."), { edge: ud(e, t, n.curve), to: Ae(n.curve.points.at(-1)) }) : V(`Unknown curve segment kind '${n.kind}'.`);
}
function Rg(e, t) {
  (!Array.isArray(t.segments) || !t.segments.length) && V("A curve needs at least one segment.");
  let n = Ae(mn("Curve start", t.start));
  return t.segments.map((o) => {
    const { edge: s, to: r } = zg(e, n, o);
    return n = r, s;
  });
}
var Dg = (e) => !!e && typeof e == "object" && "edgeIndices" in e;
function Rl(e, t) {
  if ((!t || typeof t != "object") && V("A curve is { start, segments } or { body, edgeIndices }."), !Dg(t)) return Rg(e, t);
  try {
    return zl(kl(t.body), t.edgeIndices);
  } catch (n) {
    if (n instanceof RangeError) return V(n.message);
    throw n;
  }
}
function Ic(e, t) {
  const n = Rl(e, t);
  return n.length === 1 ? n[0] : new e.Wire(n);
}
function hd(e, t) {
  const n = e.map((i) => {
    const a = i.nurbs();
    return rd(a.degree, [...a.knots], a.points.map(ao), a.weights ? [...a.weights] : null);
  }), o = (i) => [Sc(i, 0), Sc(i, 1)], s = [...n], r = [s.shift()];
  for (; s.length; ) {
    const i = o(r.at(-1))[1], a = o(r[0])[0];
    let c = -1, l = 0;
    s.forEach((f, h) => {
      const [d, m] = o(f);
      [wt(d, i), wt(m, i), wt(m, a), wt(d, a)].forEach((p, b) => {
        c < 0 && p < 1e-6 && (c = h, l = b);
      });
    }), c < 0 && V(`The pieces of ${t} do not join end to end.`);
    const u = s.splice(c, 1)[0];
    l < 2 ? r.push(l ? Ac(u) : u) : r.unshift(l === 3 ? Ac(u) : u);
  }
  return new Ag(r.flatMap((i) => i.segments));
}
function Lg(e) {
  if (e === void 0) return null;
  if (!Array.isArray(e) || e.length < 2) return V("The sweep scale must be [start, end] or [fraction, scale] pairs.");
  if (!Array.isArray(e[0]))
    return e.length !== 2 && V("The sweep scale must be [start, end] or [fraction, scale] pairs."), Ce("Sweep scale", ...e), [...e];
  const t = e;
  for (const [n, o] of t)
    ve("Sweep scale fraction", n), (n < 0 || n > 1) && V("Sweep scale fractions run from 0 to 1."), Ce("Sweep scale", o);
  return t.some(([n], o) => o > 0 && n <= t[o - 1][0]) && V("Sweep scale fractions must increase."), t.map(([n, o]) => [n, o]);
}
function Bg(e) {
  const { up: t, twist: n, anchor: o, orient: s, corners: r } = e, i = {};
  t === "fixed" ? i.translational = !0 : t === "frenet" ? i.up = "frenet" : t !== void 0 && (i.up = gn("Sweep up direction", t)), n !== void 0 && (ve("Sweep twist", n), i.twist = n);
  const a = Lg(e.scale);
  return a && (i.scale = a), o === "origin" ? i.anchor = [0, 0, 0] : o === "centre" ? i.anchor = "center" : o !== void 0 && ((!Array.isArray(o) || o.length !== 2) && V("The sweep anchor must be 'centre', 'origin' or a 2D point."), ve("Sweep anchor", ...o), i.anchor = [o[0], o[1], 0]), s !== void 0 && (i.orient = s), r !== void 0 && r !== "mitre" && r !== "pieces" && V("Sweep corners must be 'mitre' or 'pieces'."), r !== void 0 && (i.sharpCorners = r === "mitre"), i;
}
function Ug(e, t) {
  if (!t || typeof t != "object") return V("A helix is { radius, pitch, turns }.");
  Ce("Helix radius, pitch and turns", t.radius, t.pitch, t.turns), t.endRadius !== void 0 && Ce("Helix end radius", t.endRadius), t.turns > 1e3 && V("A helix takes at most 1,000 turns.");
  const n = Ae(t.origin === void 0 ? [0, 0, 0] : mn("Helix origin", t.origin)), o = t.axis === void 0 ? [0, 0, 1] : gn("Helix axis", t.axis);
  return e.Helix(t.pitch, t.pitch * t.turns, t.radius, { center: n, direction: o, endRadius: t.endRadius ?? null, leftHanded: !!t.leftHanded });
}
var Ii = (e) => Array.isArray(e), Pc = (e) => "helix" in e, jg = (e) => !Ii(e) && (Pc(e) || e.segments.some((t) => t.kind === "spline" || t.kind === "nurbs"));
function Gg({ sm: e, solid: t }, n, o, s) {
  if (Ii(o)) {
    o.length < 2 && V("A sweep rail needs at least two points.");
    for (const a of o) ve("Sweep rail points", ...a);
  } else (!o || typeof o != "object") && V("A sweep rail is a list of points, { start, segments } or { helix }.");
  const r = Bg(s), { check: i = jg(o) } = s;
  return typeof i != "boolean" && V("The sweep check option must be true or false."), q("sweep", () => e.scope(() => {
    const a = Ii(o) ? o.length === 2 ? e.Line(Ae(o[0]), Ae(o[1])) : e.Polyline(o.map(Ae)) : Pc(o) ? Ug(e, o.helix) : Ic(e, o), c = Ze(n);
    if (!i) return t("sweep", e.sweep(c, a, r));
    const l = s.up ?? (!Ii(o) && Pc(o) ? o.helix.axis ?? [0, 0, 1] : void 0), u = Ng(e, c, hd(a instanceof e.Edge ? [a] : [...a.edges()], "the path"), { ...s, up: l }), f = e.sweep(c, a, r);
    return f instanceof e.Part && u(f), t("sweep", f);
  }));
}
function Vg(e) {
  const t = e.length;
  if (t < 4) return null;
  let n = 1;
  for (const s of e) n = Math.max(n, Math.abs(s[0]), Math.abs(s[1]));
  const o = Xg(e, 1e-9 * n);
  for (let s = 0; s < t; s++) {
    for (let r = s + 2; r < t; r++) {
      const i = s === 0 && r === t - 1 ? null : o.edgesCross(s, r);
      if (i) return { edges: [s, r], at: i };
    }
    for (let r = 0; r < t; r++) if (o.passesThrough(s, r)) return { edges: [s, (r - 1 + t) % t], at: [e[r][0], e[r][1]] };
  }
  return null;
}
function Xg(e, t) {
  const n = e.length, o = (a) => e[(a % n + n) % n], s = (a, c, l) => {
    const u = Math.hypot(c[0] - a[0], c[1] - a[1]), f = u <= t ? 0 : ((c[0] - a[0]) * (l[1] - a[1]) - (c[1] - a[1]) * (l[0] - a[0])) / u;
    return Math.abs(f) <= t ? 0 : Math.sign(f);
  }, r = (a, c, l) => {
    const u = Math.hypot(c[0] - a[0], c[1] - a[1]), f = ((l[0] - a[0]) * (c[0] - a[0]) + (l[1] - a[1]) * (c[1] - a[1])) / u;
    return f > t && f < u - t;
  }, i = (a, c, l, u) => {
    for (let f = 1; f < n; f++) {
      const h = s(a, c, o(l + u * f));
      if (h) return h;
    }
    return 0;
  };
  return {
    /** Where edges i and j cross in their interiors, or null. */
    edgesCross(a, c) {
      const l = o(a), u = o(a + 1), f = o(c), h = o(c + 1);
      if (s(l, u, f) * s(l, u, h) >= 0 || s(f, h, l) * s(f, h, u) >= 0) return null;
      const d = (u[0] - l[0]) * (h[1] - f[1]) - (u[1] - l[1]) * (h[0] - f[0]), m = ((f[0] - l[0]) * (h[1] - f[1]) - (f[1] - l[1]) * (h[0] - f[0])) / d;
      return [l[0] + m * (u[0] - l[0]), l[1] + m * (u[1] - l[1])];
    },
    /** Whether vertex k lies inside edge i and the outline passes there from one side to the other. */
    passesThrough(a, c) {
      if (c === a || c === (a + 1) % n) return !1;
      const l = o(a), u = o(a + 1), f = o(c);
      return s(l, u, f) !== 0 || !r(l, u, f) ? !1 : i(l, u, c, -1) * i(l, u, c, 1) < 0;
    }
  };
}
var $t = (e) => [e[0], e[1], 0];
function Hg(e, t) {
  return e.kind === "spline" ? t("Spline point", e.through.at(-1) ?? V("A spline needs at least one point.")) : e.kind === "nurbs" ? t("NURBS point", e.points?.at(-1) ?? V("A NURBS curve needs control points.")) : t("Path point", e.to);
}
function Kg(e, t, n) {
  let o = t;
  const s = [], r = (i, a) => ((!Array.isArray(a) || a.length !== 2) && V(`${i} must be a 2D point.`), ve(i, a[0], a[1]), a);
  for (const i of n) {
    const a = Hg(i, r);
    i.kind === "line" ? s.push(e.Line($t(o), $t(a))) : i.kind === "arc" ? s.push(e.ThreePointArc($t(o), $t(r("Arc point", i.via)), $t(a))) : i.kind === "radiusArc" ? (ve("Arc radius", i.radius), s.push(e.RadiusArc($t(o), $t(a), i.radius))) : i.kind === "sagittaArc" ? (ve("Arc sagitta", i.sagitta), s.push(e.SagittaArc($t(o), $t(a), i.sagitta))) : i.kind === "spline" ? s.push(fd(e, $t(o), i.through.map((c) => $t(r("Spline point", c))), [i.startTangent, i.endTangent].map((c) => c && $t(r("Spline tangent", c))))) : i.kind === "nurbs" ? s.push(ud(e, $t(o), { ...i, points: i.points.map((c) => $t(r("NURBS point", c))) })) : V(`Unknown path segment kind '${i.kind}'.`), o = a;
  }
  return Math.hypot(o[0] - t[0], o[1] - t[1]) > 1e-9 && s.push(e.Line($t(o), $t(t))), s;
}
function Hf(e, t) {
  const n = Vg(t);
  if (!n) return;
  const [o, s] = n.at.map((r) => +r.toPrecision(6));
  V(`The ${e} crosses itself at (${o}, ${s}), so it bounds no region. Reorder its points so no edges cross, or give each region its own contour.`);
}
function Wg(e) {
  const t = [];
  for (const n of e) {
    const o = n.pointAt(0), s = n.pointAt(1), i = Math.abs(n.length - Math.hypot(s.x - o.x, s.y - o.y)) <= 1e-9 * Math.max(1, n.length) ? 1 : 32;
    for (let a = 0; a < i; a++) {
      const c = a ? n.pointAt(a / i) : o;
      t.push([c.x, c.y]);
    }
  }
  return t;
}
function qg(e) {
  return {
    polygon(t) {
      (!Array.isArray(t) || !t.length) && V("A polygon profile needs at least one contour.");
      for (const n of t) {
        (!Array.isArray(n) || n.length < 3) && V("Each polygon contour needs at least three points.");
        for (const o of n) ve("Polygon points", o[0], o[1]);
        Hf("polygon contour", n);
      }
      return q("Polygon", () => {
        const n = t.map((s) => e.Polygon(s.map((r) => [r[0], r[1]]))).sort((s, r) => r.area - s.area), o = t.length === 1 ? t[0].filter((s, r, i) => r < i.length - 1 || s[0] !== i[0][0] || s[1] !== i[0][1]) : void 0;
        return _t(n.length === 1 ? n[0] : e.xor(n[0], ...n.slice(1)), void 0, o?.map((s) => [s[0], s[1], 0]));
      });
    },
    circle(t) {
      return Ce("Circle radius", t), q("Circle", () => _t(e.Circle(t)));
    },
    rectangle(t, n, o) {
      return Ce("Rectangle size", t, n), q("Rectangle", () => _t(o ? e.Rectangle(t, n) : e.Rectangle(t, n, { align: "min" })));
    },
    roundedRectangle(t, n, o) {
      return Ce("Rounded rectangle size and radius", t, n, o), o >= Math.min(t, n) / 2 && V("The corner radius must be below half the short side."), q("RoundedRectangle", () => _t(e.RoundedRectangle(t, n, o)));
    },
    path(t, n) {
      return (!Array.isArray(n) || !n.length) && V("A path profile needs at least one segment."), ve("Path start", ...Array.isArray(t) ? t : [NaN]), q("path", () => {
        const o = Kg(e, t, n), s = Wg(o);
        Hf("path outline", s);
        const r = s.length === o.length ? s.map(([i, a]) => [i, a, 0]) : void 0;
        return _t(e.makeFace(new e.Wire(o)), new e.Wire(o), r);
      });
    },
    text(t, n) {
      (typeof t != "string" || !t.length) && V("Text must be a non-empty string."), Ce("Text size", n);
      try {
        return _t(e.Text(t, n));
      } catch (o) {
        if (o instanceof e.FontError) throw new B("unsupported", `Text needs a font, and this package ships none (the upstream default font is left out): ${o.message}`, { cause: o });
        return q("Text", () => {
          throw o;
        });
      }
    },
    union: (t, ...n) => q("fuse (2D)", () => _t(n.length ? e.fuse(Ze(t), ...n.map(Ze)) : Ze(t))),
    subtract: (t, ...n) => q("cut (2D)", () => _t(n.length ? e.cut(Ze(t), ...n.map(Ze)) : Ze(t))),
    intersect: (t, ...n) => q("intersect (2D)", () => _t(n.length ? e.intersect(Ze(t), ...n.map(Ze)) : Ze(t))),
    hull: (...t) => (t.length || V("A hull needs at least one profile."), q("Hull (2D)", () => _t(e.Hull(...t.map(Ze))))),
    translate: (t, [n, o]) => (ve("Profile offset", n, o), q("translate (2D)", () => _t(Ze(t).translate([n, o, 0])))),
    rotate: (t, n) => (ve("Profile angle", n), q("rotate (2D)", () => _t(Ze(t).rotate(e.Axis.Z, n)))),
    scale: (t, [n, o]) => (ve("Profile scale", n, o), (n === 0 || o === 0) && V("A zero profile scale flattens the profile."), q("scale (2D)", () => _t(Ze(t).scale([n, o, 1])))),
    offset: (t, n, o) => (ve("Profile offset distance", n), q("offset (2D)", () => _t(e.offset(Ze(t), n, { corners: o ? "round" : "sharp" })))),
    bounds: (t) => {
      const n = Ze(t).bbox();
      return { min: [n.min.x, n.min.y], max: [n.max.x, n.max.y] };
    },
    area: (t) => q("area (2D)", () => Ze(t).area)
  };
}
var Kf = 1e-3, Yg = 1e-6, Zg = 1e-4, Jg = 1e-4, ta = (e) => {
  throw new B("unsupported", e);
}, na = (e) => {
  throw new B("kernel-failure", e);
};
function Qg(e) {
  ve("Loft section position", ...e.at);
  const t = e.normal === void 0 ? [0, 0, 1] : gn("Loft section normal", e.normal), n = e.xAxis === void 0 ? Math.abs(t[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0] : gn("Loft section X axis", e.xAxis), o = it(n, t, -ke(n, t));
  We(o) < 1e-6 && V("A loft section's X axis must not run along its normal.");
  const s = vo(o);
  return { origin: Ae(e.at), x: s, y: Dt(t, s), n: t };
}
var tn = (e, t) => e.kind === "line" ? sd(e.a, e.b, t) : e.kind === "curve" ? Sc(e.chain, t) : Pi(e, e.a0 + (e.a1 - e.a0) * t), Pi = (e, t) => it(it(e.c, e.x, e.r * Math.cos(t)), e.y, e.r * Math.sin(t));
function as(e, t, n) {
  return t === 0 && n === 1 ? e : e.kind === "line" ? { kind: "line", a: tn(e, t), b: tn(e, n) } : e.kind === "curve" ? { kind: "curve", chain: Sg(e.chain, t, n) } : { ...e, a0: e.a0 + (e.a1 - e.a0) * t, a1: e.a0 + (e.a1 - e.a0) * n };
}
var eb = (e) => e.kind === "line" ? { kind: "line", a: e.b, b: e.a } : e.kind === "arc" ? { ...e, a0: e.a1, a1: e.a0 } : { kind: "curve", chain: Ac(e.chain) }, dn = 64;
function $r(e, t = 1) {
  if (e.kind === "line") return wt(e.a, e.b) * t;
  if (e.kind === "arc") return e.r * Math.abs(e.a1 - e.a0) * t;
  let n = 0, o = tn(e, 0);
  for (let s = 1; s <= dn * 4; s++) {
    const r = tn(e, t * s / (dn * 4));
    n += wt(o, r), o = r;
  }
  return n;
}
function tb(e) {
  if (e.geomType === "line") return { kind: "line", a: ao(e.start), b: ao(e.end) };
  if (e.geomType === "circle") {
    const n = ao(e.arcCenter), o = e.radius, s = vo($e(ao(e.pointAt(0)), n)), r = $e(ao(e.pointAt(0.25)), n), i = vo(it(r, s, -ke(r, s)));
    return { kind: "arc", c: n, x: s, y: i, r: o, a0: 0, a1: e.length / o };
  }
  const t = e.nurbs();
  return { kind: "curve", chain: rd(t.degree, [...t.knots], t.points.map(ao), t.weights ? [...t.weights] : null) };
}
function Wf(e, t, n, o) {
  const s = e.map(tb);
  s.forEach((c, l) => {
    wt(tn(c, 1), tn(s[(l + 1) % s.length], 0)) > 1e-6 && ta(`Loft section ${n + 1} is not one closed chain of edges.`);
  });
  let r = [0, 0, 0], i = tn(s[0], 0);
  for (const c of s) for (let l = 1; l <= dn; l++) {
    const u = tn(c, l / dn);
    r = it(r, Dt($e(i, t.origin), $e(u, t.origin))), i = u;
  }
  return { pieces: ke(r, t.n) > 0 === o ? s : s.map(eb).reverse(), seamless: s.length === 1 && s[0].kind === "arc" };
}
function qf(e, t, n, o) {
  const s = Qg(t), r = new e.Location(new e.Plane(s.origin, s.x, s.n)), i = Rr(t.profile), a = [...Ze(t.profile).faces()];
  a.length !== 1 && ta(`Loft section ${n + 1} has ${a.length} regions; rails, end tangents and tilted sections need one.`);
  const c = [...a[0].innerWires()], l = i ?? a[0].outerWire(), u = Wf([...l.moved(r).edges()], s, n, o), f = c.map((h) => Wf([...h.moved(r).edges()], s, n, o));
  return { frame: s, outer: u, holes: f, centre: Er(u) };
}
function Er(e) {
  let t = [0, 0, 0], n = 0;
  for (const o of e.pieces) {
    const s = $r(o);
    for (let r = 0; r < dn; r++) t = it(t, tn(o, (r + 0.5) / dn), s / dn);
    n += s;
  }
  return lt(t, 1 / n);
}
function nb(e, t) {
  let n = { piece: 0, t: 0, gap: 1 / 0 };
  return e.pieces.forEach((o, s) => {
    const r = (c) => wt(tn(o, c), t);
    let i = 0;
    for (let c = 1; c <= dn; c++) r(c / dn) < r(i / dn) && (i = c);
    const a = dd(r, Math.max(0, i - 1) / dn, Math.min(dn, i + 1) / dn);
    for (const c of [a, 0, 1]) r(c) < n.gap + (c === a ? 0 : Zg) && (n = { piece: s, t: c, gap: r(c) });
  }), n.t > 1 - 1e-9 && (n = { ...n, piece: (n.piece + 1) % e.pieces.length, t: 0 }), n;
}
function dd(e, t, n) {
  const o = (Math.sqrt(5) - 1) / 2;
  let s = t, r = n, i = r - o * (r - s), a = s + o * (r - s), c = e(i), l = e(a);
  for (let u = 0; u < 80 && r - s > 1e-14; u++)
    c <= l ? (r = a, a = i, l = c, i = r - o * (r - s), c = e(i)) : (s = i, i = a, c = l, a = s + o * (r - s), l = e(a));
  return (s + r) / 2;
}
function ob(e, t, n) {
  const o = Math.max(256, 128 * (e.joins.length + 1)), s = Array.from({ length: o + 1 }, (a, c) => e.length * c / o), r = s.map((a) => e.at(a).point), i = t.map((a, c) => {
    const l = (m) => ke($e(m, a.frame.origin), a.frame.n), u = r.map(l), f = [];
    let h = 1 / 0;
    const d = (m) => {
      const p = { s: m, ...nb(a.outer, e.at(m).point) };
      h = Math.min(h, p.gap), p.gap <= Kf && !f.some((b) => Math.abs(b.s - m) < 1e-6 * e.length) && f.push(p);
    };
    d(0), d(e.length);
    for (let m = 0; m < o; m++)
      if (u[m] * u[m + 1] <= 0) {
        let p = s[m], b = s[m + 1];
        const g = Math.sign(u[m]) || -Math.sign(u[m + 1]);
        for (let y = 0; y < 60; y++) {
          const w = (p + b) / 2;
          Math.sign(l(e.at(w).point)) === g ? p = w : b = w;
        }
        d((p + b) / 2);
      } else m && Math.abs(u[m]) <= Math.abs(u[m - 1]) && Math.abs(u[m]) <= Math.abs(u[m + 1]) && d(dd((p) => Math.abs(l(e.at(p).point)), s[m - 1], s[m + 1]));
    return f.length || V(`Rail ${n + 1} does not touch the outline of section ${c + 1}: it passes ${+h.toPrecision(3)} mm from it. A rail must run through every section's outline (within ${Kf} mm).`), f.sort((m, p) => m.s - p.s);
  });
  for (const a of [!1, !0]) {
    const c = [], l = [];
    let u = a ? 1 / 0 : -1 / 0;
    for (const f of i) {
      const h = a ? f.filter((d) => d.s < u - 1e-9).at(-1) : f.find((d) => d.s > u + 1e-9);
      if (!h) break;
      u = h.s, c.push(a ? e.length - u : u), l.push(h);
    }
    if (c.length === t.length) return { curve: a ? e.reversed() : e, at: c, stations: l, points: l.map((f, h) => tn(t[h].outer.pieces[f.piece], f.t)) };
  }
  return V(`Rail ${n + 1} does not pass the sections in their order.`);
}
function md(e, t) {
  const n = e.pieces.length;
  if (e.seamless) {
    const o = e.pieces[0];
    return t.map((s, r) => {
      const i = t[(r + 1) % t.length], a = i.t > s.t + 1e-12 ? i.t : i.t + 1;
      return [as(o, s.t, a)];
    });
  }
  return t.map((o, s) => {
    const r = t[(s + 1) % t.length], i = [];
    if (r.piece === o.piece && r.t > o.t) return [as(e.pieces[o.piece], o.t, r.t)];
    i.push(as(e.pieces[o.piece], o.t, 1));
    for (let c = (o.piece + 1) % n; c !== r.piece; c = (c + 1) % n) i.push(e.pieces[c]);
    return r.t > 1e-12 && i.push(as(e.pieces[r.piece], 0, r.t)), i;
  });
}
var li = (e) => e.piece + e.t;
function sb(e, t) {
  if (t.length < 2) return [...t];
  const n = [...t].sort((o, s) => li(o.stations[0]) - li(s.stations[0]));
  return e.forEach((o, s) => {
    const r = o.outer.pieces.length, i = li(n[0].stations[s]), a = n.map((c) => (li(c.stations[s]) - i + r) % r);
    a.some((c, l) => l > 0 && c <= a[l - 1] + 1e-6) && V(`The rails meet or change their order round section ${s + 1}. Each rail needs its own place on every section, in the same order.`);
  }), n;
}
function rb(e) {
  if (e.every((o) => o.length === e[0].length)) return e.map((o) => [...o]);
  const t = e.map((o) => {
    const s = o.map((a) => $r(a)), r = s.reduce((a, c) => a + c, 0);
    let i = 0;
    return [0, ...s.map((a) => (i += a) / r)].map((a, c, l) => c === l.length - 1 ? 1 : a);
  }), n = [];
  for (const o of t.flat().sort((s, r) => s - r)) (!n.length || o > n.at(-1) + 1e-6) && n.push(o);
  return n[n.length - 1] = 1, e.map((o, s) => n.slice(1).map((r, i) => {
    const a = n[i], c = t[s];
    let l = 0;
    for (; l < o.length - 1 && c[l + 1] <= a + 1e-6; ) l++;
    const u = (f) => {
      const h = Math.max(0, Math.min(1, (f - c[l]) / (c[l + 1] - c[l]))), d = o[l];
      if (h < 1e-5) return 0;
      if (h > 1 - 1e-5) return 1;
      if (d.kind !== "curve") return h;
      const m = $r(d);
      let p = 0, b = 1;
      for (let g = 0; g < 40; g++) {
        const y = (p + b) / 2;
        $r(d, y) < h * m ? p = y : b = y;
      }
      return (p + b) / 2;
    };
    return as(o[l], u(a), u(r));
  }));
}
function ib(e, t) {
  const n = Math.max(1, ...e.map((c) => c.kind === "arc" ? Math.ceil(Math.abs(c.a1 - c.a0) / (Math.PI / 2) - 1e-9) : 1)), o = Array.from({ length: n + 1 }, (c, l) => l / n), s = e.map((c) => c.kind === "curve" ? c.chain : { breaks: o, segments: o.slice(1).map((l, u) => c.kind === "line" ? [us(tn(c, o[u])), us(tn(c, l))] : ab(c, o[u], l)) }), r = [];
  for (const c of s.flatMap((l) => l.breaks).sort((l, u) => l - u)) (!r.length || c > r.at(-1) + 1e-7) && r.push(c);
  r[r.length - 1] = 1;
  const i = s.map((c) => id(c, r, 1e-7).segments.map($g)), a = Math.max(t, ...i.flat().map((c) => c.length - 1));
  return { degree: a, breaks: r, controls: i.map((c) => c.flatMap((l, u) => {
    const f = vg(l, a);
    return u ? f.slice(1) : f;
  })) };
}
function ab(e, t, n) {
  const o = e.a0 + (e.a1 - e.a0) * t, s = e.a0 + (e.a1 - e.a0) * n, r = Math.cos((s - o) / 2);
  return [us(Pi(e, o)), us(Pi({ ...e, r: e.r / r }, (o + s) / 2), r), us(Pi(e, s))];
}
function Ni(e, t) {
  let n = 0;
  for (; n < e.v.length - 2 && t > e.v[n + 1]; ) n++;
  if (!e.ruled) return Jr(e.v[n], e.v[n + 1], e.rows[n], e.rows[n + 1], e.slopes[n], e.slopes[n + 1], t);
  const o = (t - e.v[n]) / (e.v[n + 1] - e.v[n]);
  return e.rows[n].map((s, r) => s + (e.rows[n + 1][r] - s) * o);
}
function Nc(e, t, n) {
  const o = Zr(e, t), s = o > Math.PI - 1e-9 ? Dt(e, n) : Dt(e, t);
  return We(s) < 1e-12 ? { axis: [0, 0, 0], angle: 0 } : { axis: vo(s), angle: o };
}
function Yf(e, t, n, o, s, r) {
  const i = t === "start" ? $e(o.centre, n.centre) : $e(n.centre, o.centre), a = typeof e == "object" && !Array.isArray(e) ? e : { direction: e }, { direction: c = "normal", magnitude: l = 1 } = a ?? {};
  (typeof l != "number" || !Number.isFinite(l) || !(l > 0) || l > 100) && V(`The ${t} tangent's magnitude must be a positive number, at most 100.`);
  const u = n.frame.n, f = ke(i, u);
  let h;
  c === "normal" ? (Math.abs(f) < 1e-6 * We(i) && V(`The neighbour of the ${t} section lies in its plane, so 'normal' has no side to point to: give a direction.`), h = lt(u, Math.sign(f))) : (h = gn(`The ${t} tangent`, c), Math.abs(ke(h, u)) < 0.02 && V(`The ${t} tangent runs along the plane of its section; it must cross it.`), Math.abs(f) >= 1e-6 * We(i) && ke(h, u) * f < 0 && V(`The ${t} tangent points back: it gives the direction of travel from the first section to the last.`));
  const d = (w) => lt(w.frame.n, ke(w.frame.n, i) < -1e-9 * We(i) ? -1 : 1), m = d(n), p = d(o), { axis: b, angle: g } = t === "start" ? Nc(m, p, i) : Nc(p, m, i), y = 4 * Math.tan(g / 4) / s;
  return { along: h, strength: l * r, lead: lt(Dt(m, b), y / ke(h, m)), centre: n.centre };
}
function cb(e, t, n, o, s, r) {
  const i = Math.max(1e-9, ...e.map((p) => wt(p, n))), a = (p) => {
    const b = $e(p, n);
    return [1, ke(b, o) / i, ke(b, s) / i];
  }, c = e.map(a), l = r ? 1e-7 : 1e-12, u = [0, 1, 2].map((p) => [0, 1, 2].map((b) => c.reduce((g, [, y, w]) => {
    const M = r ? [1, -y, -w] : [1, y, w];
    return g + M[p] * M[b];
  }, p === b ? l : 0))), f = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], h = (p) => p.reduce((b, g, y) => it(b, f[y], g), [0, 0, 0]), d = Zf(u, [[1, 0, 0], [0, 1, 0], [0, 0, 1]]), m = c.map((p) => d.map((b) => b.reduce((g, y, w) => g + y * p[w], 0)));
  for (let p = 0; p < 2; p++) {
    const b = e.map((y, w) => $e($e(t[w], y), h(c[w])));
    (r ? Zf(c.map((y) => m.map((w) => w.reduce((M, x, $) => M + x * y[$], 0))), b) : b).forEach((y, w) => [0, 1, 2].forEach((M) => {
      f[M] = it(f[M], y, m[w][M]);
    }));
  }
  return (p) => it(p, h(a(p)));
}
function Zf(e, t) {
  const n = e.length, o = e.map((s, r) => [...s, ...t[r]]);
  for (let s = 0; s < n; s++) {
    let r = s;
    for (let i = s + 1; i < n; i++) Math.abs(o[i][s]) > Math.abs(o[r][s]) && (r = i);
    [o[s], o[r]] = [o[r], o[s]];
    for (let i = 0; i < n; i++) if (i !== s) {
      const a = o[i][s] / o[s][s];
      o[i] = o[i].map((c, l) => c - a * o[s][l]);
    }
  }
  return o.map((s, r) => s.slice(n).map((i) => i / s[r]));
}
function lb(e, t, n) {
  const o = t.length, s = e.rail[n], r = n + 1 < o ? e.rail[n + 1] : e.total, i = (m) => {
    const p = (m % o + o) % o, b = e.rail[p], g = p + 1 < o ? e.rail[p + 1] : e.total;
    return lt($e(t[(p + 1) % o], t[p]), 1 / (g - b));
  }, a = (m, p) => e.smooth[(m % o + o) % o] ? lt(it(i(m - 1), i(m)), 0.5) : p, c = i(n), l = a(n, c), u = a(n + 1, c), f = t[n], h = t[(n + 1) % o], d = r - s;
  return (m) => {
    const p = (m - s) / d, b = [...Jr(s, r, f, h, l, u, m)], g = [0, 1, 2].map((y) => 6 * p * (1 - p) * (h[y] - f[y]) / d + (1 - p) * (1 - 3 * p) * l[y] + p * (3 * p - 2) * u[y]);
    return [b, g];
  };
}
function fb(e, t, n) {
  const o = t.length, s = !!n.closed, r = t.map(($, E) => qf(e, $, E, !0)), i = r.map(({ frame: $ }, E) => {
    const v = r[s ? (E + o - 1) % o : Math.max(0, E - 1)], A = r[s ? (E + 1) % o : Math.min(o - 1, E + 1)], S = ke($e(A.centre, v.centre), $.n);
    return Math.abs(S) > 1e-9 ? S > 0 : !0;
  }), a = r.map(($, E) => i[E] ? $ : qf(e, t[E], E, !1));
  s && (a.push(a[0]), i.push(i[0]));
  const c = sb(a, n.rails.map(($, E) => ob($, a, E))), l = a[0].holes.length;
  a.some(($) => $.holes.length !== l) && ta("A loft needs the same number of holes in every section."), l && _c(c) && ta("A loft of sections with holes takes at most three rails, not in one line.");
  const u = a.slice(1).map(($, E) => wt($.centre, a[E].centre)), f = u.reduce(($, E) => $ + E, 0);
  u.some(($) => !($ > 1e-6)) && V("Two neighbouring loft sections have the same centre: give them different places.");
  let h = 0;
  const d = [0, ...u.map(($) => (h += $) / f)];
  d[d.length - 1] = 1;
  const m = n.start === void 0 ? void 0 : Yf(n.start, "start", a[0], a[1], d[1], f), p = n.end === void 0 ? void 0 : Yf(n.end, "end", a.at(-1), a.at(-2), 1 - d.at(-2), f), b = a.map(($, E) => lt($.frame.n, i[E] ? 1 : -1)), g = { v: d, start: m, end: p, ruled: n.ruled, closed: s }, y = Qf(a.map(($) => $.outer), c.length ? c.map(($) => $.stations) : [Jf(a.map(($) => $.outer), b, n.closest, s)], g, _c(c)), w = c.length ? hb(a, c, y, d) : void 0;
  let { part: M, volume: x } = eu(e, y, a, w);
  for (const $ of ub(a, s)) {
    const E = Qf($, [Jf($, b, n.closest, s)], g, !1), v = eu(e, E, a, w, !0);
    M = e.cut(M, v.part), x -= v.volume;
  }
  return ed(e, M, "loft", { volume: x, tolerance: 1e-5 }, c.length ? "Move the rails or add a section between." : s ? "Put the sections in order round the ring, or add a section between." : "Use a smaller tangent magnitude, or move the sections apart."), M;
}
function _c(e) {
  return e.length < 3 ? !1 : e.length > 3 || e[0].points.some((t, n) => {
    const o = $e(e[1].points[n], t), s = $e(e[2].points[n], t);
    return We(Dt(o, s)) < 0.02 * Math.max(We(o), We(s), wt(o, s)) ** 2;
  });
}
function ub(e, t) {
  const n = t ? e.slice(1, -1) : e.slice(1), o = e.map(() => /* @__PURE__ */ new Set());
  return e[0].holes.map((s) => {
    const r = [s];
    let i = $e(Er(s), e[0].centre);
    return n.forEach((a, c) => {
      const l = (f) => wt($e(Er(f), a.centre), i), u = a.holes.filter((f) => !o[c].has(f)).sort((f, h) => l(f) - l(h))[0];
      o[c].add(u), r.push(u), i = $e(Er(u), a.centre);
    }), t && r.push(s), r;
  });
}
function Jf(e, t, n, o) {
  const r = e.map(Er), i = e.map(() => ({ piece: 0, t: 0 })), a = (u, f) => {
    const h = md(e[u], [f])[0], d = h.map((p) => $r(p)), m = d.reduce((p, b) => p + b, 0);
    return Array.from({ length: 32 }, (p, b) => {
      let g = m * b / 32, y = 0;
      for (; y < h.length - 1 && g > d[y]; ) g -= d[y++];
      return $e(tn(h[y], Math.min(1, g / d[y])), r[u]);
    });
  }, c = Math.max(0, e.findIndex((u) => !u.seamless)), l = (u, f) => {
    const h = e[u], d = a(f, i[f]), { axis: m, angle: p } = Nc(t[f], t[u], $e(r[u], r[f])), b = p ? d.map((g) => Qi(g, m, p)) : d;
    if (h.seamless) {
      const g = h.pieces[0], y = Math.atan2(ke(b[0], g.y), ke(b[0], g.x)), w = (y - g.a0) / (g.a1 - g.a0);
      i[u] = { piece: 0, t: (w % 1 + 1) % 1 }, (i[u].t > 1 - 1e-9 || i[u].t < 1e-9) && (i[u].t = 0);
    } else if (n) {
      const g = h.pieces.map((y, w) => ({ piece: w, far: a(u, { piece: w, t: 0 }).reduce((M, x, $) => M + wt(x, b[$]) ** 2, 0) }));
      i[u] = { piece: g.reduce((y, w) => w.far < y.far * (1 - 1e-9) ? w : y).piece, t: 0 };
    }
  };
  for (let u = c + 1; u < e.length; u++) l(u, u - 1);
  for (let u = c - 1; u >= 0; u--) l(u, u + 1);
  return o && (i[i.length - 1] = i[0]), i;
}
function Qf(e, t, n, o) {
  const s = e.map((l, u) => md(l, t.map((f) => f[u]))), r = [];
  let i = 0;
  t.forEach((l, u) => {
    let f = rb(s.map((h) => h[u]));
    t.length === 1 && f[0].length === 1 && (f = f.map(([h]) => [as(h, 0, 0.5), as(h, 0.5, 1)])), f[0].forEach((h, d) => {
      const m = ib(f.map((p) => p[d]), o ? 3 : 1);
      r.push({ column: m, run: u, offset: i }), i += m.controls[0].length;
    });
  });
  const a = e.map((l, u) => Float64Array.from(r.flatMap((f) => f.column.controls[u].flat()))), c = (l, u) => u && Float64Array.from(l, (f, h) => {
    const d = l.subarray(h - h % 4, h - h % 4 + 4);
    return h % 4 < 3 ? d[3] * u.along[h % 4] * (u.strength + ke($e(bn(d), u.centre), u.lead)) : 0;
  });
  return { columns: r, width: i, closed: n.closed, base: { v: n.v, rows: a, slopes: n.ruled ? [] : n.closed ? Tg(n.v, a) : Br(n.v, a, c(a[0], n.start), c(a.at(-1), n.end)), ruled: n.ruled } };
}
function hb(e, t, n, o) {
  const s = t.map((b, g) => n.columns.find((y) => y.run === g).offset), r = t.map((b) => cd(o, b.at)), i = (b, g) => {
    let y = 0;
    for (; y < o.length - 2 && g > o[y + 1]; ) y++;
    const w = t[b];
    return Jr(o[y], o[y + 1], [w.at[y]], [w.at[y + 1]], [r[b][y]], [r[b][y + 1]], g)[0];
  }, a = t.map((b) => b.at.map((g, y) => $e(b.points[y], b.curve.at(g).point))), c = (b, g, y) => {
    let w = 0;
    for (; w < o.length - 2 && g > o[w + 1]; ) w++;
    return it(t[b].curve.at(i(b, g), y).point, sd(a[b][w], a[b][w + 1], (g - o[w]) / (o[w + 1] - o[w])));
  }, l = t.flatMap((b, g) => b.curve.joins.filter((y) => y.at > b.at[0] + 1e-9 && y.at < b.at.at(-1) - 1e-9).map((y) => {
    let w = 0, M = 1;
    for (let $ = 0; $ < 60; $++) {
      const E = (w + M) / 2;
      i(g, E) < y.at ? w = E : M = E;
    }
    const x = (w + M) / 2;
    return { v: o.find(($) => Math.abs($ - x) < 1e-9) ?? x, crease: y.turn > Jg };
  })), u = (b) => b.sort((g, y) => g - y).filter((g, y, w) => y === 0 || g > w[y - 1] + 1e-9), f = { v: o, rows: e.map((b) => Float64Array.from(b.centre)), slopes: [], ruled: !0 }, h = { v: o, rows: e.map((b, g) => {
    const y = $e(e[Math.min(g + 1, e.length - 1)].centre, e[Math.max(0, g - 1)].centre);
    return Float64Array.from(lt(b.frame.n, Math.sign(ke(b.frame.n, y)) || 1));
  }), slopes: [], ruled: !0 };
  for (const b of [f, h])
    b.slopes = Br(o, b.rows), b.ruled = !1;
  const d = _c(t) ? db(n, s) : void 0;
  return { move: (b, g, y, w, M) => {
    const x = w === n ? g : Ni(n.base, b), $ = s.map((P) => bn(x.subarray(4 * P, 4 * P + 4))), E = t.map((P, _) => c(_, b, y)), v = [...Ni(f, b)], A = vo([...Ni(h, b)]), S = vo(it(e[0].frame.x, A, -ke(e[0].frame.x, A))), I = cb($, E, v, S, Dt(A, S), !d), N = new Float64Array(g.length), k = Array.from({ length: g.length / 4 }, (P, _) => bn(g.subarray(4 * _, 4 * _ + 4))), C = k.map(I);
    return d && !M && mb(n, d, $.map((P, _) => $e(E[_], I(P))), k, C), C.forEach((P, _) => N.set(us(P, g[4 * _ + 3]), 4 * _)), N;
  }, check: (b) => {
    for (let g = 0; g <= 200; g++) t.forEach((y, w) => {
      const M = b(g / 200), x = bn(M.subarray(4 * s[w], 4 * s[w] + 4)), $ = wt(x, c(w, g / 200, !1));
      $ > 1e-4 && na(`The loft leaves rail ${w + 1} by ${+$.toPrecision(3)} mm. Use a smoother rail, or add a section.`);
    });
  }, zones: u([...o, ...l.map((b) => b.v)]), creases: u(l.filter((b) => b.crease).map((b) => b.v)) };
}
function db(e, t) {
  const n = new Array(e.width).fill(0), o = e.base.rows;
  for (const c of o) {
    let l = 0, u;
    for (let f = 0; f < e.width; f++) {
      const h = bn(c.subarray(4 * f, 4 * f + 4));
      u && (l += wt(u, h)), u = h, n[f] += l / o.length;
    }
  }
  const s = o[0], r = (c) => bn(s.subarray(4 * c, 4 * c + 4)), i = e.width, a = t.map((c) => {
    const l = c || i;
    return Zr($e(r(l - 1), r(l - 2)), $e(r(c + 1), r(c))) < 1e-3;
  });
  return { s: n, rail: t.map((c) => n[c]), total: n[i - 1], smooth: a };
}
function mb(e, t, n, o, s) {
  for (const { column: r, run: i, offset: a } of e.columns) {
    const c = lb(t, n, i), l = r.degree, u = r.controls[0].length;
    for (let f = 0; f < u; f++) {
      const h = a + f, d = f % l, m = d === 1 ? h - 1 : d === l - 1 ? h + 1 : h, [p, b] = c(t.s[m]);
      s[h] = it(it(s[h], p), b, m === h ? 0 : Math.sign(h - m) * wt(o[h], o[m]));
    }
  }
}
var pd = (e, t) => {
  let n = 0;
  for (; n < e.nodes.length - 2 && t > e.nodes[n + 1]; ) n++;
  return Jr(e.nodes[n], e.nodes[n + 1], e.rows[n], e.rows[n + 1], e.right[n], e.left[n + 1], t);
};
function pb(e, t, n) {
  const { base: o } = e;
  if (!t)
    return o.ruled ? o.v.slice(1).map((i, a) => {
      const c = [o.rows[a], o.rows[a + 1]], l = c[0].map((u, f) => (c[1][f] - u) / (i - o.v[a]));
      return { nodes: [o.v[a], i], rows: c, left: [l, l], right: [l, l] };
    }) : [{ nodes: o.v, rows: o.rows, left: o.slopes, right: o.slopes }];
  const s = [];
  let r;
  return t.zones.slice(1).forEach((i, a) => {
    const c = t.zones[a], l = gb((f) => t.move(f, Ni(o, f), f === i, e, n), c, i);
    if (!r || t.creases.includes(c)) {
      r = l, s.push(r);
      return;
    }
    const u = r.left.at(-1).map((f, h) => (f + l.right[0][h]) / 2);
    r.left[r.left.length - 1] = u, l.right = [u, ...l.right.slice(1)], r.nodes.push(...l.nodes.slice(1)), r.rows.push(...l.rows.slice(1)), r.left.push(...l.left.slice(1)), r.right[r.right.length - 1] = l.right[0], r.right.push(...l.right.slice(1));
  }), s;
}
function gb(e, t, n) {
  const o = (n - t) * 1e-3, s = (l, u) => {
    const f = [0, 1, 2, 3, 4].map((h) => e(l + u * h * o));
    return f[0].map((h, d) => u * (-25 * h + 48 * f[1][d] - 36 * f[2][d] + 16 * f[3][d] - 3 * f[4][d]) / (12 * o));
  }, r = s(t, 1), i = s(n, -1);
  let a = 4, c = Array.from({ length: a + 1 }, (l, u) => e(u === a ? n : t + (n - t) * u / a));
  for (; ; ) {
    const l = c.map((m, p) => p === a ? n : t + (n - t) * p / a), u = Br(l, c, r, i), f = { nodes: l, rows: c, left: [...u], right: [...u] }, h = l.slice(1).map((m, p) => e((m + l[p]) / 2)), d = Math.max(...h.map((m, p) => {
      const b = pd(f, (l[p] + l[p + 1]) / 2);
      let g = 0;
      for (let y = 0; y < m.length; y += 4) g = Math.max(g, wt(bn(m.subarray(y, y + 4)), bn(b.subarray(y, y + 4))));
      return g;
    }));
    if (d <= Yg) return f;
    if (a >= 256) return na(`The loft cannot follow its rails closely enough (${+d.toPrecision(2)} mm off). Use smoother rails, or add a section where they turn sharply.`);
    c = c.flatMap((m, p) => p < a ? [m, h[p]] : [m]), a *= 2;
  }
}
function eu(e, t, n, o, s = !1) {
  const r = pb(t, o, s), i = n[0].centre, a = [];
  o && !s && o.check((f) => pd(r.find((h) => f <= h.nodes.at(-1)) ?? r.at(-1), f));
  let c = 0;
  const l = [[], []];
  for (const f of r) for (const { column: h, offset: d } of t.columns) {
    const m = Array.from({ length: h.controls[0].length }, (g, y) => {
      const w = (E) => f.nodes[E + 1] - f.nodes[E], M = (E, v, A) => E[v][4 * (d + y) + A], x = (E, v, A) => [0, 1, 2, 3].map((S) => M(f.rows, E, S) + A * M(v, E, S)), $ = [x(0, f.right, 0)];
      for (let E = 0; E < f.nodes.length - 1; E++) $.push(x(E, f.right, w(E) / 3), x(E + 1, f.left, -w(E) / 3));
      return $.push(x(f.nodes.length - 1, f.left, 0)), $;
    });
    m.some((g) => g.some((y) => !(y[3] > 1e-6))) && na("The loft sections are too different to run smoothly into each other. Add a section between them.");
    const p = [f.nodes[0], f.nodes[0], ...f.nodes.flatMap((g) => [g, g]), f.nodes.at(-1), f.nodes.at(-1)], b = h.degree;
    for (const [g, y] of bb(h, m)) {
      const w = m.slice(g * b, y * b + 1), M = h.breaks.slice(g, y + 1), x = [M[0], ...M.flatMap((v) => Array(b).fill(v)), M.at(-1)], $ = w.some((v) => v.some((A) => Math.abs(A[3] - 1) > 1e-12));
      a.push(e.Shell.fromNurbs({ degrees: [b, 3], knots: [x, p], points: w.map((v) => v.map(bn)), weights: $ ? w.map((v) => v.map((A) => A[3])) : null })), c += yb(w, b, y - g, f.nodes, i);
      const E = (v) => e.Edge.fromNurbs({ degree: b, knots: x, points: w.map((A) => bn(A.at(v))), weights: $ ? w.map((A) => A.at(v)[3]) : null });
      t.closed || (f === r[0] && l[0].push(E(0)), f === r.at(-1) && l[1].push(E(-1)));
    }
  }
  c = Math.abs(t.closed ? c : c + tu(t, r[0].rows[0], i, -1) + tu(t, r.at(-1).rows.at(-1), i, 1));
  const u = e.stitch(...a, ...t.closed ? [] : l.map((f) => e.makeFace(new e.Wire(f))));
  return u instanceof e.Part ? { part: u, volume: c } : na("The loft does not close around a volume. Check that its sections and rails do not cross.");
}
function bb(e, t) {
  const n = e.degree, o = e.breaks.length - 1, s = [0];
  for (let r = 1; r < o; r++)
    t[0].some((a, c) => {
      const [l, u, f] = [t[r * n - 1][c], t[r * n][c], t[r * n + 1][c]].map(bn);
      return Zr($e(u, l), $e(f, u)) > 1e-6;
    }) && s.push(r);
  return [...s.map((r, i) => [r, s[i + 1] ?? o])];
}
function yb(e, t, n, o, s) {
  let r = 0;
  const i = o.length - 1, a = e.map((c) => {
    const l = [];
    let u = c[0];
    for (let f = 0; f < i; f++) {
      const h = c[1 + 2 * f], d = c[2 + 2 * f], m = c[3 + 2 * f], p = o[f + 1] - o[f], b = (o[f + 2] ?? 0) - o[f + 1], g = f === i - 1 ? m : d.map((y, w) => (y * b + m[w] * p) / (p + b));
      l.push([u, h, d, g]), u = g;
    }
    return l;
  });
  for (let c = 0; c < i; c++) for (let l = 0; l < n; l++) {
    const u = a.slice(l * t, l * t + t + 1).map((f) => f[c]);
    for (const f of [0, 0.5]) for (const [h, d] of ea) {
      const m = f + h / 2, p = u.map((y) => qa(y, m)), b = p.map((y) => y[0]), g = p.map((y) => y[1]);
      for (const y of [0, 0.5]) for (const [w, M] of ea) {
        const x = y + w / 2, [$, E] = Bo(b, x), v = qa(g, x)[0], A = qa(b, x)[0][3], S = [0, 1, 2].map((I) => (v[I] - v[3] * $[I]) / A);
        r += M * d / 4 * ke($e($, s), Dt(E, S)) / 3;
      }
    }
  }
  return r;
}
function qa(e, t) {
  let n = [...e], o = [0, 0, 0, 0];
  const s = e.length - 1;
  for (let r = s; r > 0; r--)
    r === 1 && (o = [0, 1, 2, 3].map((i) => s * (n[1][i] - n[0][i]))), n = n.slice(1).map((i, a) => [0, 1, 2, 3].map((c) => n[a][c] + (i[c] - n[a][c]) * t));
  return [n[0], o];
}
function tu(e, t, n, o) {
  let s = [0, 0, 0];
  const r = bn(t.subarray(0, 4));
  for (const { column: i, offset: a } of e.columns) for (let c = 0; c < i.breaks.length - 1; c++) {
    const l = Array.from({ length: i.degree + 1 }, (u, f) => [...t.subarray(4 * (a + c * i.degree + f), 4 * (a + c * i.degree + f) + 4)]);
    for (const u of [0, 0.5]) for (const [f, h] of ea) {
      const [d, m] = Bo(l, u + f / 2);
      s = it(s, Dt($e(d, r), m), h / 4);
    }
  }
  return o * ke(s, $e(r, n)) / 3;
}
var Se = (e) => [e.x, e.y, e.z], nn = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], Vn = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Xn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], _i = (e, t) => [
  e[1] * t[2] - e[2] * t[1],
  e[2] * t[0] - e[0] * t[2],
  e[0] * t[1] - e[1] * t[0]
], Qr = (e) => Math.hypot(e[0], e[1], e[2]), kt = (e, t) => Qr(Vn(e, t)), Et = (e) => {
  const t = Qr(e);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, Rs = (e) => `${Math.round(e[0] * 1e3)},${Math.round(e[1] * 1e3)},${Math.round(e[2] * 1e3)}`, ki = (e) => {
  const t = Rs(Se(e.pointAt(0))), n = Rs(Se(e.pointAt(1))), o = Rs(Se(e.pointAt(0.5)));
  return t < n ? `${t}|${o}|${n}` : `${n}|${o}|${t}`;
};
function As(e, t, n, o) {
  if (Qr(_i(Vn(n, t), Vn(o, t))) < 1e-9) return null;
  const s = e.Polyline(t, n, o, { close: !0 });
  return e.fill([s], { tangent: !1 });
}
function Mb(e, t, n, o) {
  const s = nn(t, n), r = Qr(s);
  if (r < 1e-9) return nn(e, t, o);
  const i = 1 + Xn(t, n), a = i >= 0.25 ? o / i : Math.min(2.5 * o, o / Math.max(0.1, i)) / (r / 2);
  return i >= 0.25 ? nn(e, s, a) : nn(e, Et(s), Math.min(2.5 * o, o / Math.max(0.2, r / 2)));
}
function wb(e, t) {
  const n = e.map((o, s) => [...o, t[s]]);
  for (let o = 0; o < 3; o++) {
    let s = o;
    for (let i = o + 1; i < 3; i++)
      Math.abs(n[i][o]) > Math.abs(n[s][o]) && (s = i);
    if (Math.abs(n[s][o]) < 1e-10) return null;
    [n[o], n[s]] = [n[s], n[o]];
    const r = n[o][o];
    for (let i = o; i < 4; i++) n[o][i] /= r;
    for (let i = 0; i < 3; i++) {
      if (i === o) continue;
      const a = n[i][o];
      for (let c = o; c < 4; c++) n[i][c] -= a * n[o][c];
    }
  }
  return [n[0][3], n[1][3], n[2][3]];
}
function xb(e, t, n) {
  const o = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], s = [0, 0, 0];
  for (const c of t)
    for (let l = 0; l < 3; l++) {
      s[l] += c[l] * n;
      for (let u = 0; u < 3; u++) o[l][u] += c[l] * c[u];
    }
  const r = Et(t.reduce((c, l) => nn(c, l), [0, 0, 0])), i = wb(o, s);
  if (i && Qr(i) <= 2.5 * n && Xn(i, r) > 0)
    return nn(e, i);
  const a = Math.max(0.4, Math.min(...t.map((c) => Xn(c, r))));
  return nn(e, r, n / a);
}
function nu(e, t, n, o, s) {
  const r = ki(n), i = Se(n.pointAt(0)), a = Se(n.pointAt(1)), c = Se(n.pointAt(0.5)), l = Et(Se(t.normalAt(i))), u = Et(Se(t.normalAt(a))), f = Et(Se(t.normalAt(c))), h = nn(i, l, o * s), d = nn(a, u, o * s), m = nn(c, f, o * s), p = Se(t.center());
  for (const b of e.faces()) {
    if (kt(Se(b.center()), p) < 1e-3) continue;
    const g = [...b.edges()];
    if (!g.some((x) => ki(x) === r)) continue;
    let w = null, M = 1 / 0;
    for (const x of g) {
      if (ki(x) === r) continue;
      const $ = Se(x.pointAt(0.5)), E = Se(x.pointAt(0)), v = Se(x.pointAt(1)), A = Math.min(kt(E, h) + kt(v, d), kt(E, d) + kt(v, h)), S = kt($, m) + A * 0.5;
      S < M && (M = S, w = x);
    }
    if (w && M < Math.max(0.5, s * 0.5))
      return { wall: b, offsetEdge: w };
  }
  return null;
}
function ou(e, t, n) {
  const o = Se(e.pointAt(0)), s = Se(e.pointAt(1)), r = kt(s, t) < kt(o, t), i = [];
  for (let a = 0; a < n; a++) {
    const c = r ? 1 - a / (n - 1) : a / (n - 1);
    i.push(Se(e.pointAt(c)));
  }
  return i;
}
function Ya(e, t, n, o = !1) {
  if (o)
    try {
      return e.thicken(t, n, { both: !1 });
    } catch {
    }
  const s = [...t.faces()];
  if (s.length < 2)
    return e.thicken(t, n, { both: !1 });
  const r = Math.sign(n), i = Math.abs(n), a = s.map((g) => e.thicken(g.toShell(), n, { both: !1 })), c = /* @__PURE__ */ new Map();
  for (let g = 0; g < s.length; g++)
    for (const y of s[g].edges()) {
      const w = ki(y);
      let M = c.get(w);
      M || (M = { edge: y, faceIndices: [] }, c.set(w, M)), M.faceIndices.includes(g) || M.faceIndices.push(g);
    }
  const l = s.map((g) => Se(g.center())), u = [];
  let f = !1;
  for (const { edge: g, faceIndices: y } of c.values()) {
    if (y.length !== 2) continue;
    const [w, M] = y, x = Se(g.pointAt(0.5)), $ = Et(Se(s[w].normalAt(x))).map((W) => W * r), E = Et(Se(s[M].normalAt(x))).map((W) => W * r);
    if (Xn($, E) > 1 - 1e-6) continue;
    const v = Et(Vn(Se(g.pointAt(0.55)), Se(g.pointAt(0.45))));
    let A = Et(_i(E, v));
    if (Xn(A, Vn(l[M], x)) < 0 && (A = [-A[0], -A[1], -A[2]]), Xn($, A) >= -1e-4) {
      f = !0;
      continue;
    }
    const S = nu(a[w], s[w], g, r, i), I = nu(a[M], s[M], g, r, i);
    if (!S || !I)
      throw new Error("Could not locate crease side wall on thickened face.");
    const N = Se(g.pointAt(0)), k = Se(g.pointAt(1)), C = nn(N, Vn(k, N), 0.5), P = kt(x, C) < 1e-5 * Math.max(1, kt(N, k)), _ = P ? 2 : 9, F = nn(N, Et(Se(s[w].normalAt(N))), r * i), O = nn(N, Et(Se(s[M].normalAt(N))), r * i), z = kt(Se(S.offsetEdge.pointAt(1)), F) < kt(Se(S.offsetEdge.pointAt(0)), F), D = kt(Se(I.offsetEdge.pointAt(1)), O) < kt(Se(I.offsetEdge.pointAt(0)), O), R = ou(S.offsetEdge, F, _), L = ou(I.offsetEdge, O, _), U = [];
    for (let W = 0; W < _; W++) {
      const oe = W / (_ - 1), ie = Se(g.pointAt(oe)), G = Et(Vn(R[W], ie)), H = Et(Vn(L[W], ie));
      U.push(Mb(ie, G, H, i));
    }
    const j = [...U].reverse(), X = P ? e.Line(U[0], U[1]) : e.Spline(...U), K = P ? e.Line(j[0], j[1]) : e.Spline(...j);
    u.push({
      edge: g,
      fa: w,
      fb: M,
      wallA: S.wall,
      wallB: I.wall,
      offsetEdgeA: S.offsetEdge,
      offsetEdgeB: I.offsetEdge,
      revA: z,
      revB: D,
      mitreEdge: X,
      mitreEdgeRev: K,
      p0: N,
      p1: k,
      pa0: R[0],
      pa1: R[_ - 1],
      pb0: L[0],
      pb1: L[_ - 1],
      m0: U[0],
      m1: U[_ - 1]
    });
  }
  const h = /* @__PURE__ */ new Map();
  for (const g of u)
    for (const [y, w] of [[g.p0, 0], [g.p1, 1]]) {
      const M = Rs(y);
      let x = h.get(M);
      x || (x = { pos: y, creases: [] }, h.set(M, x)), x.creases.push({ crease: g, end: w });
    }
  const d = (g, y) => {
    if (g.creases.length < 2) return null;
    const w = g.pos, M = /* @__PURE__ */ new Set(), x = [], $ = /* @__PURE__ */ new Set(), E = (F, O) => {
      const z = Rs(F);
      $.has(z) || ($.add(z), x.push({ pt: F, isMitre: O }));
    };
    for (const { crease: F, end: O } of g.creases)
      M.add(F.fa), M.add(F.fb), E(O === 0 ? F.pa0 : F.pa1, !1), E(O === 0 ? F.pb0 : F.pb1, !1), E(O === 0 ? F.m0 : F.m1, !0);
    if (x.length < 3) return null;
    const v = [...M].map((F) => Et(Se(s[F].normalAt(w))).map((O) => O * r)), A = Et(v.reduce((F, O) => nn(F, O), [0, 0, 0])), S = xb(w, v, i), I = Math.abs(A[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], N = Et(_i(A, I)), k = _i(A, N);
    x.sort((F, O) => {
      const z = Vn(F.pt, w), D = Vn(O.pt, w);
      return Math.atan2(Xn(z, k), Xn(z, N)) - Math.atan2(Xn(D, k), Xn(D, N));
    });
    const C = [], P = [];
    for (let F = 0; F < x.length; F++) {
      const O = x[F].pt, z = x[(F + 1) % x.length].pt, D = As(e, S, O, z);
      if (D && C.push(D), y) {
        const R = As(e, w, O, z);
        R && P.push(R);
      }
    }
    if (!y) return C;
    const [_] = e.stitch(...C, ...P, { report: !0 });
    return _ instanceof e.Part ? _ : null;
  };
  if (!f && u.length > 0) {
    const g = [];
    for (const x of u)
      g.push(x.wallA, x.wallB);
    const y = (x) => g.some(($) => $.equals(x)), w = [];
    for (const x of a)
      for (const $ of x.faces())
        y($) || w.push($.toShell());
    for (const x of u) {
      w.push(e.ruled(x.offsetEdgeA, x.revA ? x.mitreEdgeRev : x.mitreEdge)), w.push(e.ruled(x.revB ? x.mitreEdgeRev : x.mitreEdge, x.offsetEdgeB));
      for (const [$, E, v, A] of [
        [x.p0, x.pa0, x.pb0, x.m0],
        [x.p1, x.pa1, x.pb1, x.m1]
      ]) {
        const S = h.get(Rs($));
        if (!S || S.creases.length < 2) {
          const I = As(e, $, E, A), N = As(e, $, A, v);
          I && w.push(I), N && w.push(N);
        }
      }
    }
    for (const x of h.values()) {
      const $ = d(x, !1);
      $ && w.push(...$);
    }
    const [M] = e.stitch(...w, { tolerance: 1e-3, report: !0 });
    if (M instanceof e.Part) return M;
  }
  const m = [...a];
  for (const g of u) {
    const y = [
      g.wallA.toShell(),
      g.wallB.toShell(),
      e.ruled(g.offsetEdgeA, g.revA ? g.mitreEdgeRev : g.mitreEdge),
      e.ruled(g.revB ? g.mitreEdgeRev : g.mitreEdge, g.offsetEdgeB)
    ];
    for (const [M, x, $, E] of [
      [g.p0, g.pa0, g.pb0, g.m0],
      [g.p1, g.pa1, g.pb1, g.m1]
    ]) {
      const v = As(e, M, x, E), A = As(e, M, E, $);
      v && y.push(v), A && y.push(A);
    }
    const [w] = e.stitch(...y, { tolerance: 1e-3, report: !0 });
    w instanceof e.Part && m.push(w);
  }
  for (const g of h.values()) {
    const y = d(g, !0);
    y && m.push(y);
  }
  let p = m[0];
  const b = m.slice(1);
  for (; b.length; ) {
    let g = !1;
    for (let y = 0; y < b.length; y++)
      try {
        p = e.fuse(p, b[y]), b.splice(y, 1), g = !0;
        break;
      } catch {
      }
    if (!g) {
      p = e.fuse(p, ...b);
      break;
    }
  }
  return p;
}
function su(e, t, n) {
  const o = t.map((i) => ({ c: Se(i.center()), area: i.area })), s = Math.min(0.25 * Math.abs(n), 0.1), r = [];
  for (const i of e.faces()) {
    const a = Se(i.center()), c = i.area;
    o.some((u) => kt(a, u.c) < s && Math.abs(c - u.area) < 0.01 * Math.max(1, u.area)) || r.push(i.toShell());
  }
  return r;
}
function vb(e, t, n, o) {
  return e.scope(() => {
    if (!o) return Ya(e, t, n);
    const s = n / 2, r = Ya(e, t, s, !0), i = Ya(e, t, -s, !0), a = [...t.faces()], c = [...su(r, a, s), ...su(i, a, s)], [l] = e.stitch(...c, { tolerance: 1e-3, report: !0 });
    return l instanceof e.Part ? l : e.fuse(r, i);
  });
}
var cr = (e) => [e.x, e.y, e.z], oa = 1e5;
function gd(e, t, n) {
  return !Array.isArray(t) || t.length < n || t.some((o) => !Array.isArray(o) || o.length !== t[0].length) || t[0].length < n ? V(`${e} needs at least ${n} x ${n} points, in rows of equal length.`) : (t.length * t[0].length > oa && V(`${e} takes at most ${oa.toLocaleString("en")} points.`), t.map((o) => o.map((s) => Ae(mn(`${e} points`, s)))));
}
function $b({ sm: e, sheet: t }) {
  return {
    grid: (n, o = {}) => {
      const s = gd("A surface grid", n, 4);
      return q("surface", () => t("surface", e.surface(s, { interpolate: o.interpolate ?? !0 })));
    },
    fitPoints: (n, o = {}) => {
      (!Array.isArray(n) || n.length < 4 || n.length > oa) && V(`A point cloud needs from 4 to ${oa.toLocaleString("en")} points.`);
      const s = n.map((i) => Ae(mn("Cloud points", i))), r = Eb(o);
      return q("surface", () => {
        const [i, a] = e.surface(s, { ...r, report: !0 }), c = { maxDistance: a.maxDistance, rmsDistance: a.rmsDistance, distances: [...a.distances] };
        return { sheet: t("surface", i), report: c };
      });
    },
    nurbs: (n) => {
      const o = Sb(n);
      return q("nurbsSurface", () => t("nurbsSurface", e.Shell.fromNurbs(o)));
    },
    ruled: (n, o) => q("ruled", () => e.scope(() => t("ruled", e.ruled(Ic(e, n), Ic(e, o))))),
    fill: (n, o = {}) => {
      (!Array.isArray(n) || !n.length) && V("A fill needs the curves around it.");
      const s = o.tangent ?? n.every((r) => "edgeIndices" in r);
      return q("fill", () => e.scope(() => t("fill", e.fill(n.flatMap((r) => Rl(e, r)), { tangent: s }))));
    },
    facesOf: (n, o) => q("stitch", () => {
      const s = Ta(kl(n), o), r = e.stitch(...s);
      return r instanceof e.Part && V("These faces close around a volume: they are a solid, not a sheet."), t("stitch", r);
    })
  };
}
function Eb({ controls: e, smoothing: t }) {
  const n = e === void 0 ? [] : typeof e == "number" ? [e] : [...e];
  return (n.some((o) => !Number.isInteger(o) || o < 4 || o > 64) || n.length > 2) && V("A fitted surface takes from 4 to 64 control points each way."), t !== void 0 && !(t >= 0 && t <= 1) && V("The smoothing must lie between 0 and 1."), { ...e === void 0 ? {} : { controls: typeof e == "number" ? e : [e[0], e[1]] }, ...t === void 0 ? {} : { smoothing: t } };
}
function Sb(e) {
  if (!e || !Array.isArray(e.degrees) || !Array.isArray(e.knots)) return V("NURBS surface data is { degrees, knots, points, weights }.");
  const t = gd("A NURBS surface", e.points, 2), [n, o] = e.degrees;
  Tc("A NURBS surface along u", e.knots[0], t.length, n), Tc("A NURBS surface along v", e.knots[1], t[0].length, o);
  const s = e.weights ?? null;
  if (s) {
    (s.length !== t.length || s.some((r) => r.length !== t[0].length)) && V("A NURBS surface needs one weight per control point, in the same rows.");
    for (const r of s) Ce("NURBS weights", ...r);
  }
  return { degrees: [n, o], knots: [[...e.knots[0]], [...e.knots[1]]], points: t, weights: s?.map((r) => [...r]) ?? null };
}
function Ab({ sm: e, sheet: t, solid: n }) {
  return {
    stitch: (o, s = {}) => ((!Array.isArray(o) || !o.length) && V("Stitching needs at least one sheet."), s.tolerance !== void 0 && Ce("Stitch tolerance", s.tolerance), q("stitch", () => {
      const [r, i] = e.stitch(...o.map(At), { tolerance: s.tolerance ?? null, report: !0 }), a = { sewnEdges: i.sewnEdges, openEdges: i.openEdges, maxGap: i.maxGap, turnedFaces: i.turnedFaces, tolerance: i.tolerance };
      return r instanceof e.Part ? { kind: "solid", solid: $n(r), report: a } : { kind: "sheet", sheet: t("stitch", r), report: a };
    })),
    fillet: (o, s, r, i = {}) => {
      Ce("Surface fillet radius", r);
      const { radius2: a, shape: c = "round", sides: l = [1, 1], trim: u = !1 } = i;
      return c !== "round" && c !== "chamfer" && V("A surface fillet's shape must be 'round' or 'chamfer'."), a !== void 0 && (Ce("Surface fillet radius2", a), c !== "chamfer" && V("Only a chamfer takes a second distance.")), (!Array.isArray(l) || l.length !== 2 || l.some((f) => f !== 1 && f !== -1)) && V("The sides of a surface fillet are 1 or -1, one per face."), q("surfaceFillet", () => t("surfaceFillet", e.surfaceFillet(At(o), At(s), r, { radius2: a ?? null, shape: c, sides: [l[0], l[1]], trim: u })));
    },
    thicken: (o, s, r = {}) => {
      ve("Sheet thickness", s), s === 0 && V("The sheet thickness must not be 0.");
      const i = r.both ?? !1;
      return q("thicken", () => {
        const a = At(o);
        try {
          return n("thicken", e.thicken(a, s, { both: i }));
        } catch (c) {
          if ([...a.faces()].length < 2) throw c;
          try {
            return n("thicken", vb(e, a, s, i));
          } catch {
            throw c;
          }
        }
      });
    },
    split: (o, s) => q("split", () => {
      const [r, i] = e.split(pe(o), At(s), "both");
      return [n("split", r), n("split", i)];
    }),
    trim: (o, s, r) => (r !== "outside" && r !== "inside" && V("Trim keeps the part 'outside' or 'inside' the solid."), q("trim", () => {
      const i = At(o), a = pe(s), c = r === "outside" ? e.cut(i, a) : e.intersect(i, a);
      return [...c.faces()].length || V(`Nothing of the sheet lies ${r} the solid.`), t("trim", c);
    }))
  };
}
function Tb({ sm: e }) {
  return {
    translate: (t, n) => (ve("Translation", ...n), q("translate", () => pr(At(t).translate(Ae(n))))),
    rotate: (t, n, o, s = [0, 0, 0]) => {
      const r = gn("Rotation axis", n);
      return ve("Rotation angle and pivot", o, ...s), q("rotate", () => pr(At(t).rotate(new e.Axis(Ae(s), r), o)));
    },
    mirror: (t, n, o = [0, 0, 0]) => {
      const s = gn("Mirror normal", n);
      return ve("Mirror origin", ...o), q("mirror", () => pr(At(t).mirror(new e.Plane(Ae(o), void 0, s))));
    },
    scale: (t, n) => (ve("Scale factors", ...n), n.some((o) => o === 0) && V("A zero scale factor flattens the sheet."), q("scale", () => pr(At(t).scale(Ae(n), [0, 0, 0]))))
  };
}
function Ib({ sm: e }, t) {
  const n = (o, s) => Ta(kl(o), [s])[0];
  return {
    area: (o) => q("area", () => At(o).area),
    // The box takes its points from faces, edges and vertices, which a sheet has as a solid does.
    bbox: (o) => q("bbox", () => Yh(At(o))),
    problems: (o) => q("check", () => At(o).check().map((s) => s.message)),
    topology: (o) => q("topology", () => e.scope(() => ld(At(o)))),
    tessellate: (o, s = {}) => {
      const { tolerance: r, angle: i } = t(s);
      return q("mesh", () => e.scope(() => {
        const a = At(o).mesh(r, i), c = Float64Array.from(a.vertices), l = Uint32Array.from(a.triangles);
        return { positions: c, normals: Xh(c, l), indices: l };
      }));
    },
    exportStep: (o, s = {}) => {
      const r = s.name ?? "sheet";
      return (typeof r != "string" || !r || r.length > 1e3) && V("The sheet name must have 1 to 1,000 characters."), q("toStep", () => e.toStep(At(o), { name: r }));
    },
    nurbsOf: (o, s) => q("nurbs", () => {
      const r = n(o, s).nurbs();
      return { degrees: [r.degrees[0], r.degrees[1]], knots: [[...r.knots[0]], [...r.knots[1]]], points: r.points.map((i) => i.map(cr)), weights: r.weights?.map((i) => [...i]) ?? null };
    }),
    curvatureAt: (o, s, r) => {
      const i = r === void 0 ? null : Ae(mn("Curvature point", r));
      return q("curvatureAt", () => {
        const a = n(o, s).curvatureAt(i);
        return { k1: a.k1, k2: a.k2, direction1: cr(a.dir1), direction2: cr(a.dir2), normal: cr(a.normal), point: cr(a.point), mean: a.mean, gaussian: a.gaussian };
      });
    }
  };
}
function Pb(e, t) {
  return { ...$b(e), ...Ab(e), ...Tb(e), ...Ib(e, t) };
}
var Ur = (e) => [e.x, e.y, e.z], Nb = 0.44, ru = 0.11, _b = (e, t) => Math.min(0.5, Math.max(0, (0.65 + 0.5 * Math.log10(e / t)) / 2));
function Sr(e) {
  return (typeof e != "number" || !(e >= 0 && e <= 1)) && V(`A K-factor lies between 0 and 1 (got ${String(e)}).`), e;
}
function bd(e) {
  if (e === void 0) return null;
  if (typeof e == "number") return Sr(e);
  if (e === "din6935") return e;
  if (Array.isArray(e)) {
    const n = e;
    (!n.length || n.some((o) => !Array.isArray(o) || o.length !== 2)) && V("A K-factor table holds [radius / thickness, k] pairs.");
    for (const [o, s] of n)
      Ce("K-factor table ratios", o), Sr(s);
    return n.map(([o, s]) => [o, s]);
  }
  const t = e?.byRadius;
  return !t || typeof t != "object" ? V("The K-factor must be a number, 'din6935', [radius / thickness, k] pairs or { byRadius }.") : new Map(Object.entries(t).map(([n, o]) => (Ce("K-factor radii", Number(n)), [Number(n), Sr(o)])));
}
var iu = (e) => e === void 0 ? {} : { kFactor: Sr(e) };
function au(e) {
  ve("Bend radius", e), e < ru && V(`The inside bend radius must be at least ${ru} mm.`);
}
function cu(e, t) {
  try {
    return zl(e, t);
  } catch (n) {
    if (n instanceof RangeError) return V(n.message);
    throw n;
  }
}
var yd = (e) => ({
  angle: e.angle,
  radius: e.radius,
  thickness: e.thickness,
  kFactor: e.kFactor,
  length: e.length,
  allowance: e.allowance,
  axis: e.axis ? { origin: Ur(e.axis.origin), direction: Ur(e.axis.direction) } : null
});
function kb(e) {
  const t = e.line ?? V("The flat pattern gives a bend without a line.");
  return { ...yd(e), line: [Ur(t.start), Ur(t.end)], direction: e.direction === "down" ? "down" : "up" };
}
function lu(e, t) {
  return { kFactor: bd(t.kFactor), fixed: t.fixedFace === void 0 ? null : Ta(e, [t.fixedFace])[0] };
}
function Cb({ sm: e, solid: t }) {
  const n = (o, s, r) => {
    if (s && typeof s == "object" && "edgeIndex" in s) return cu(o, [s.edgeIndex])[0];
    if (!Array.isArray(s) || s.length !== 2) return V("A fold line is two points or { edgeIndex }.");
    const [i, a] = s.map((l) => Ae(mn("Fold line points", l))), c = [a[0] - i[0], a[1] - i[1], a[2] - i[2]];
    return Math.hypot(...c) > 1e-9 || V("The two points of a fold line must differ."), r ? e.Line(i, a) : new e.Axis(i, c);
  };
  return {
    fold: (o, s, r, i) => {
      ve("Fold angle", r), (r === 0 || Math.abs(r) > 180) && V("The fold angle must lie between -180 and 180 degrees and not be 0."), au(i?.radius);
      const { radius: a, kFactor: c, partial: l = !1 } = i, u = i.fixed === void 0 ? null : Ae(mn("Fixed point", i.fixed));
      return q("fold", () => {
        const f = pe(o);
        return t("fold", e.fold(f, n(f, s, l), r, { radius: a, ...iu(c), fixed: u, partial: l }));
      });
    },
    flange: (o, s, r, i) => {
      Ce("Flange length", r), au(i?.radius);
      const { radius: a, angle: c = 90, kFactor: l } = i;
      return ve("Flange angle", c), (c === 0 || Math.abs(c) >= 180) && V("The flange angle must lie between -180 and 180 degrees and not be 0."), q("flange", () => {
        const u = pe(o), f = cu(u, s);
        return t("flange", e.flange(u, f.length === 1 ? f[0] : new e.ShapeList(...f), r, { radius: a, angle: c, ...iu(l) }));
      });
    }
  };
}
function Ob(e, t) {
  const n = e.includes(`\r
`) ? `\r
` : `
`, o = e.split(n), s = [];
  for (let b = 0; b + 1 < o.length; b += 2) s.push([o[b], o[b + 1]]);
  const r = (b, g, y) => s[b]?.[0].trim() === g && (y === void 0 || s[b][1] === y), i = (b, g, y) => {
    for (let w = b; w < s.length; w++) if (r(w, g, y)) return w;
    throw new Error(`the DXF writer wrote no ${y}`);
  };
  let a = 0;
  for (let b = i(0, "2", "ENTITIES"); !r(b, "0", "ENDSEC"); b++) r(b, "8", "0") && (s[b][1] = t[a++] ?? "0");
  if (a !== t.length) throw new Error(`the DXF writer wrote ${a} bend lines of ${t.length}`);
  const c = i(0, "2", "LAYER"), l = i(c, "2", "0"), u = i(0, "9", "$HANDSEED") + 1;
  let f = l, h = l + 1;
  for (; !r(f, "0"); ) f--;
  for (; !r(h, "0"); ) h++;
  let d = parseInt(s[u][1], 16);
  const m = [...new Set(t)].flatMap((b) => s.slice(f, h).map(([g, y]) => [g, g.trim() === "5" ? (d++).toString(16).toUpperCase() : g.trim() === "2" ? b : y])), p = s.findIndex((b, g) => g > c && r(g, "70"));
  return s[p][1] = String(Number(s[p][1]) + new Set(t).size), s[u][1] = d.toString(16).toUpperCase(), s.splice(h, 0, ...m), s.flat().join(n) + n;
}
function Fb({ sm: e, solid: t }) {
  return {
    bends: (n, o = {}) => q("bends", () => pe(n).bends({ kFactor: bd(o.kFactor) }).map(yd)),
    unfold: (n, o = {}) => q("unfold", () => {
      const s = pe(n);
      return t("unfold", e.unfold(s, lu(s, o)));
    }),
    flatPattern: (n, o = {}) => q("flatPattern", () => {
      const s = pe(n), r = e.flatPattern(s, lu(s, o)), i = $n(r.part), a = _t(r.outline);
      return {
        solid: i,
        outline: a,
        bends: r.bends.map(kb),
        thickness: r.thickness,
        kFactor: r.kFactor,
        size: Ur(r.size),
        dispose: () => {
          i.dispose(), a.dispose();
        }
      };
    }),
    flatPatternDxf: (n, o = {}) => {
      const { unit: s = "mm", curves: r = "exact", bendLines: i = !0 } = o;
      return ["mm", "cm", "m", "inch", "ft"].includes(s) || V("The DXF unit must be mm, cm, m, inch or ft."), r !== "exact" && r !== "arcs" && V("DXF curves must be 'exact' or 'arcs'."), q("toDxf", () => e.scope(() => {
        const a = i ? n.bends : [], c = e.toDxf([Ze(n.outline).named("OUTLINE"), ...a.map((l) => e.Line(Ae(l.line[0]), Ae(l.line[1])))], { unit: s, curves: r });
        return a.length ? Ob(c, a.map((l) => l.direction === "up" ? "BEND_UP" : "BEND_DOWN")) : c;
      }));
    }
  };
}
function zb({ sm: e }) {
  const t = (n, o) => {
    Ce("Bend angle, radius and thickness", n, o?.radius, o?.thickness);
    const { radius: s, thickness: r } = o;
    return { radius: s, thickness: r, kFactor: o.kFactor === "din6935" ? _b(s, r) : Sr(o.kFactor ?? Nb) };
  };
  return {
    bendAllowance: (n, o) => {
      const s = t(n, o);
      return q("bendAllowance", () => e.bendAllowance(n, s));
    },
    bendDeduction: (n, o) => {
      const s = t(n, o);
      return n >= 180 && V("A bend deduction exists below 180 degrees only."), q("bendDeduction", () => e.bendDeduction(n, s));
    }
  };
}
var Rb = (e) => ({ ...Cb(e), ...Fb(e), ...zb(e) }), Db = 0.01, Lb = 10, Bb = "MIT AND Apache-2.0", ts = 65536, kc, Ts, Ub = () => new URL("" + new URL("smlibwasm-Dzc0A-Ai.wasm", import.meta.url).href, import.meta.url);
async function jb(e) {
  if (e.wasmModule) return e.wasmModule;
  if (e.wasmBinary) return e.wasmBinary;
  const t = Ub(), n = e.locateFile ? e.locateFile("smlibwasm.wasm", new URL(".", t).href) : t.href, o = !!globalThis.process?.versions?.node;
  if (n.startsWith("file:") || o && !/^[a-z]+:/i.test(n)) {
    const { readFile: r } = await import("../geometry.worker-wA6rM4T3.js").then(function(a) {
      return a.gI;
    }), { fileURLToPath: i } = await import("../geometry.worker-wA6rM4T3.js").then(function(a) {
      return a.gI;
    });
    return r(n.startsWith("file:") ? i(n) : n);
  }
  const s = await fetch(n);
  if (!s.ok) throw new Error(`fetching ${n}: ${s.status} ${s.statusText}`);
  return new Uint8Array(await s.arrayBuffer());
}
var no = { module: "a", name: "D" };
function Gb(e, t, n) {
  const o = Math.floor(t / ts);
  return (s, r) => {
    let i;
    const a = s[no.module], c = a?.[no.name];
    return a && typeof c == "function" && (a[no.name] = (l) => {
      i = l >>> 0;
      try {
        return c(l);
      } finally {
        i = void 0;
      }
    }), (async () => {
      if (!a || typeof c != "function") throw new Error(`the loader has no heap-resize import ${no.module}.${no.name} to hold the memory ceiling with`);
      const l = await jb(e), u = l instanceof WebAssembly.Module ? l : await WebAssembly.compile(l);
      if (!WebAssembly.Module.imports(u).some((m) => m.module === no.module && m.name === no.name && m.kind === "function"))
        throw new Error(`the module imports no function ${no.module}.${no.name}: it is not the pinned smlibwasm build`);
      const f = await WebAssembly.instantiate(u, s), h = Object.values(f.exports).find((m) => m instanceof WebAssembly.Memory);
      if (!h) throw new Error("the module exports no memory");
      if (h.buffer.byteLength > o * ts) throw new Error(`the memory ceiling ${t} bytes is below the module's initial ${h.buffer.byteLength} bytes`);
      const d = h.grow.bind(h);
      Object.defineProperty(h, "grow", {
        configurable: !0,
        value: (m) => {
          const p = h.buffer.byteLength / ts;
          if (i === void 0 || Math.ceil(i / ts) > o || p >= o) throw new RangeError(`WebAssembly memory ceiling of ${o * ts} bytes reached`);
          return d(Math.min(m, o - p));
        }
      }), r(f);
    })().catch((l) => n(l instanceof Error ? l : new Error(String(l)))), {};
  };
}
async function Vb(e) {
  const { init: t } = await import("./chunk-WNM5TYC5-D_2oVo6v.js").then(function(r) {
    return r.c;
  }), { maxMemoryBytes: n, ...o } = e, s = { ...o };
  delete s.guardSeconds;
  try {
    if (n === void 0) return await t(s);
    (!(n > 0) || !Number.isFinite(n)) && V("maxMemoryBytes must be a positive number of bytes.");
    const r = Math.floor(n / ts) * ts;
    if (Ts)
      return r !== Ts.bytes && V(`The kernel was loaded with a memory ceiling of ${Ts.bytes} bytes; it loads once per process or worker.`), await Ts.loaded;
    let i = () => {
    };
    const a = new Promise((l, u) => {
      i = u;
    }), c = Promise.race([t({ instantiateWasm: Gb(s, n, i) }), a]);
    Ts = { bytes: r, loaded: c };
    try {
      const l = await c;
      return kc = r, l;
    } catch (l) {
      throw Ts = void 0, l;
    }
  } catch (r) {
    throw r instanceof B ? r : new B("invalid-input", `Could not load SMLib: ${r instanceof Error ? r.message : String(r)}`, { cause: r });
  }
}
var Cc = (e) => {
  const t = e.tolerance ?? Db, n = e.angleDeg ?? Lb;
  return Ce("Tessellation tolerance and angle", t, n), { tolerance: t, angle: n };
}, Za = 1e-6;
function fi(e, t, n, o) {
  const s = e.Sketch._fromWires, r = n.map((a) => {
    const c = a.map((u) => {
      const f = u.map((h) => Ae(t[h]));
      return e.Polyline(...f, f[0]);
    });
    if (c.length === 1) return e.makeFace(c[0]);
    const l = s.call(e.Sketch, c);
    return l.faces().length !== 1 && V("The holes of a polyhedron face must lie inside its outline, apart from each other."), l;
  }), i = o === void 0 ? e.stitch(...r) : e.stitch(...r, { tolerance: o });
  return !(i instanceof e.Part) || !i.isValid() ? V("The polyhedron faces do not close around a valid solid.") : i;
}
function Xb({ sm: e, solid: t }) {
  return {
    box(n) {
      return Ce("Box size", ...n), q("Box", () => t("Box", e.Box(n[0], n[1], n[2])));
    },
    cylinder(n, o) {
      return Ce("Cylinder radius and height", n, o), q("Cylinder", () => t("Cylinder", e.Cylinder(n, o)));
    },
    cone(n, o, s) {
      return ve("Cone radii", n, o), Ce("Cone height", s), (n < 0 || o < 0 || !(n > 0 || o > 0)) && V("Cone radii must be non-negative and not both zero."), q("Cone", () => t("Cone", n === o ? e.Cylinder(n, s) : e.Cone(n, o, s)));
    },
    sphere(n) {
      return Ce("Sphere radius", n), q("Sphere", () => t("Sphere", e.Sphere(n)));
    },
    torus(n, o) {
      return Ce("Torus radii", n, o), o >= n && V("The tube radius must be smaller than the major radius."), q("Torus", () => t("Torus", e.Torus(n, o)));
    },
    polyhedron(n, o, s = {}) {
      (!Array.isArray(n) || n.length < 4 || !Array.isArray(o) || o.length < 4) && V("A polyhedron needs at least four points and four faces.");
      for (const d of n) ve("Polyhedron points", d[0], d[1], d[2]);
      const r = o.map((d) => ug(d, n.length)), { tolerance: i } = s;
      i !== void 0 && Ce("Polyhedron tolerance", i);
      const a = i === void 0 && r.every((d) => d.length === 1), c = a ? r : hg(n, r), l = a ? { points: n, faces: ag(n, r.map((d) => d[0])).map((d) => [d]) } : pg(n, c, i ?? vr), u = gg(l.points, l.faces), f = u.every((d) => d.closed);
      if (a && (u.length === 1 || !f || u.every((d) => d.volume < 0))) return q("stitch (polyhedron)", () => e.scope(() => $n(fi(e, l.points, l.faces))));
      f || V("The polyhedron faces do not close around a valid solid.");
      const h = yg(l.points, u);
      return Mg(l.points, l.faces), q("stitch (polyhedron)", () => e.scope(() => {
        const d = (w) => w.faces.map((M) => M.map((x) => [...x].reverse())), m = h.filter((w) => !w.voids.length).flatMap((w) => w.body.faces), p = [];
        m.length && p.push(fi(e, l.points, m, Za));
        for (const { body: w, voids: M } of h) M.length && p.push(fi(e, l.points, w.faces, Za).cut(fi(e, l.points, M.flatMap(d), Za)));
        const b = p.reduce((w, M) => w.fuse(M)), g = u.reduce((w, M) => w + M.volume, 0), y = u.reduce((w, M) => w + Math.abs(M.volume), 0);
        if (!(b instanceof e.Part) || !b.isValid() || b.solids().length !== h.length) return V("The polyhedron faces do not close around a valid solid.");
        if (!(Math.abs(b.volume - g) <= 1e-7 * y)) throw new B("kernel-failure", `The polyhedron came out with a volume of ${b.volume} where its faces enclose ${g}, so it was refused.`);
        return $n(b);
      }));
    }
  };
}
function Md(e, t, n) {
  return (X0(t, n) ?? V("The loft sections cannot be matched vertex to vertex.")).map((s) => new e.Wire(s.map((r, i) => e.Line(Ae(r), Ae(s[(i + 1) % s.length])))));
}
var Hb = 1e-6, Wo = (e) => [e.x, e.y, e.z];
function Kb(e, t) {
  const n = t.map((a, c) => Wb(a, c));
  if (n.every((a) => a.every((c) => c.geomType === "line")))
    return Md(e, n.map((a) => a.map((c) => Wo(c.start))), "closest");
  if (n.some((a) => a.length !== n[0].length))
    throw new B("unsupported", `Loft pairing 'closest' matches sections with different edge counts (${n.map((a) => a.length).join(", ")}) only when every edge is straight; these have curved edges. Use pairing 'authored', or give the sections equal edge counts.`);
  const o = (a) => a.some((c, l) => {
    const u = a[(l + a.length - 1) % a.length].tangentAt(1), f = c.tangentAt(0);
    return Math.acos(Math.max(-1, Math.min(1, u.x * f.x + u.y * f.y + u.z * f.z))) > Hb;
  });
  if (!n.some(o)) return;
  const s = n.map((a) => ({ pos: qb(a), axis: [0, 0, 1] })), r = qh(n.map((a) => a.map((c) => Wo(c.start))), s), i = t.map((a) => !!Rr(a.profile));
  return n.map((a, c) => {
    const { start: l, forward: u } = r[c], f = a.length, h = Array.from({ length: f }, (d, m) => u ? a[(l + m) % f] : a[((l - 1 - m) % f + f) % f]);
    return new e.Wire(h.map((d) => {
      const [m, p] = u ? [d.start, d.end] : [d.end, d.start];
      if (d.geomType === "line") return e.Line(Wo(m), Wo(p));
      if (d.geomType === "circle") return e.ThreePointArc(Wo(m), Wo(d.pointAt(0.5)), Wo(p));
      if (u && i[c]) return d;
      throw new B("unsupported", `Loft pairing 'closest' would run section ${c + 1} ${u ? "from another vertex" : "the other way round"}, and it has a ${d.geomType} edge, which this kernel re-starts only as drawn in a path profile; it re-starts lines and circular arcs. Use pairing 'authored', or draw the section from the vertex and in the direction it pairs with.`);
    }));
  });
}
function Wb(e, t) {
  const n = (i) => {
    throw new B("unsupported", `Loft pairing 'closest' needs single-outline sections; section ${t + 1} ${i}. Use pairing 'authored' for it.`);
  };
  let o = Rr(e.profile);
  if (!o) {
    const i = [...Ze(e.profile).faces()];
    i.length !== 1 && n(`has ${i.length} regions`), [...i[0].innerWires()].length && n("has holes"), o = i[0].outerWire();
  }
  const s = [...o.translate(Ae(e.at)).edges()], r = (i, a) => Math.hypot(i.x - a.x, i.y - a.y, i.z - a.z) <= 1e-7;
  for (let i = 0; i < s.length; i++) {
    const a = s[i], c = s[(i + 1) % s.length];
    r(a.end, c.start) || n("is not one closed chain of edges"), a.isClosed && s.length > 1 && n("has a closed edge among others");
  }
  return s;
}
function qb(e) {
  let n = 0;
  const o = [0, 0, 0];
  for (const s of e) {
    const r = s.length;
    for (let i = 0; i <= 64; i++) {
      const a = (i === 0 || i === 64 ? 1 : i % 2 ? 4 : 2) * r / 192, c = s.pointAt(i / 64);
      o[0] += a * c.x, o[1] += a * c.y, o[2] += a * c.z;
    }
    n += r;
  }
  return [o[0] / n, o[1] / n, o[2] / n];
}
function Yb(e) {
  const { sm: t, solid: n } = e;
  return {
    extrude(o, s) {
      return Ce("Extrusion height", s), q("extrude", () => n("extrude", t.extrude(Ze(o), s)));
    },
    revolve(o, s) {
      return ve("Revolution angle", s), (s === 0 || Math.abs(s) > 360) && V("Revolution angle must be in (0, 360] degrees in magnitude."), q("revolve", () => t.scope(() => {
        const r = Ze(o).rotate(t.Axis.X, 90), i = t.revolve(r, t.Axis.Z, Math.abs(s));
        return n("revolve", s < 0 ? i.mirror(new t.Plane([0, 0, 0], void 0, [0, 1, 0])) : i);
      }));
    },
    loft(o, s = {}) {
      (!Array.isArray(o) || o.length < 2) && V("A loft needs at least two sections.");
      for (const u of o) ve("Loft section position", ...u.at);
      const r = s.pairing ?? "authored";
      r !== "authored" && r !== "closest" && V(`Unknown loft pairing '${String(r)}' (authored or closest).`);
      const { rails: i, startTangent: a, endTangent: c } = s, l = a !== void 0 || c !== void 0;
      if (i !== void 0 && (!Array.isArray(i) || !i.length) && V("Loft rails are a list of at least one curve."), s.ruled && (i || l) && V("A ruled loft runs straight from section to section: it takes no rails and no end tangents."), i && l) throw new B("unsupported", "A loft takes rails or end tangents, not both: along rails, the rails set the direction at the ends.");
      if (s.closed && (i || l)) throw new B("unsupported", "A closed loft has no ends: it takes no rails and no end tangents.");
      return s.closed && o.length < 3 && V("A closed loft needs at least three sections."), q("loft", () => t.scope(() => {
        const u = !!s.ruled;
        if (i || l || s.closed || o.some((p) => p.normal !== void 0 || p.xAxis !== void 0)) {
          const p = (i ?? []).map((b, g) => hd(Rl(t, b), `rail ${g + 1}`));
          return n("loft", fb(t, o, { rails: p, start: a, end: c, ruled: u, closest: r === "closest", closed: !!s.closed }));
        }
        const f = o.map((p) => _f(p.profile)?.length), h = f.some((p) => p !== f[0]);
        if (f.every((p) => p !== void 0) && (h || r === "closest"))
          return n("loft", t.loft(Md(t, o.map((p) => _f(p.profile).map((b) => [b[0] + p.at[0], b[1] + p.at[1], b[2] + p.at[2]])), r), { ruled: u }));
        if (r === "closest") {
          const p = Kb(t, o);
          if (p) return n("loft", t.loft(p, { ruled: u }));
        }
        const m = (o.every((p) => Rr(p.profile)) ? o.map((p) => Rr(p.profile).translate(Ae(p.at))) : void 0) ?? o.map((p) => Ze(p.profile).translate(Ae(p.at)));
        return n("loft", t.loft(m, { ruled: u }));
      }));
    },
    sweep: (o, s, r = {}) => Gg(e, o, s, r)
  };
}
function Zb({ sm: e, solid: t }) {
  return {
    union: (n, ...o) => q("fuse", () => t("fuse", o.length ? e.fuse(pe(n), ...o.map(pe)) : pe(n))),
    subtract: (n, ...o) => q("cut", () => t("cut", o.length ? e.cut(pe(n), ...o.map(pe)) : pe(n))),
    intersect: (n, ...o) => q("intersect", () => t("intersect", o.length ? e.intersect(pe(n), ...o.map(pe)) : pe(n))),
    splitByPlane: (n, o, s) => {
      const r = gn("Split normal", o);
      return ve("Split offset", s), q("split", () => {
        const [i, a] = e.split(pe(n), new e.Plane([r[0] * s, r[1] * s, r[2] * s], void 0, r), "both");
        return [t("split", i), t("split", a)];
      });
    },
    translate: (n, o) => (ve("Translation", ...o), q("translate", () => $n(pe(n).translate(Ae(o))))),
    rotate: (n, o, s, r = [0, 0, 0]) => {
      const i = gn("Rotation axis", o);
      return ve("Rotation angle and pivot", s, ...r), q("rotate", () => $n(pe(n).rotate(new e.Axis(Ae(r), i), s)));
    },
    mirror: (n, o, s = [0, 0, 0]) => {
      const r = gn("Mirror normal", o);
      return ve("Mirror origin", ...s), q("mirror", () => $n(pe(n).mirror(new e.Plane(Ae(s), void 0, r))));
    },
    scale: (n, o) => (ve("Scale factors", ...o), o.some((s) => s === 0) && V("A zero scale factor flattens the solid."), q("scale", () => $n(pe(n).scale(Ae(o), [0, 0, 0]))))
  };
}
function Jb(e) {
  const { sm: t, solid: n, face: o, faces: s } = e, r = (i, a) => {
    if (a === "all") return i.edges();
    if (a && typeof a == "object" && "edgeIndices" in a) {
      Array.isArray(a.edgeIndices) || V("edgeIndices must be an array of edge indices.");
      try {
        return zl(i, a.edgeIndices);
      } catch (c) {
        throw c instanceof RangeError && V(c.message), c;
      }
    }
    return o(i, a).edges();
  };
  return {
    fillet: (i, a, c = "all", l) => (typeof a == "number" ? Ce("Fillet radius", a) : a && typeof a == "object" && "start" in a && "end" in a ? (Ce("Fillet start radius", a.start), Ce("Fillet end radius", a.end)) : V("Fillet radius must be a positive number or { start, end }."), l?.setback !== void 0 && Ce("Fillet setback", l.setback), q("fillet", () => n("fillet", l ? t.fillet(r(pe(i), c), a, l) : t.fillet(r(pe(i), c), a)))),
    chamfer: (i, a, c = "all", l) => (Ce("Chamfer distance", a), l && Qb(l), q("chamfer", () => {
      const u = pe(i), f = r(u, c);
      return l ? n("chamfer", t.chamfer(f, a, { length2: l.distance2 ?? null, angle: l.angle ?? null, reference: s(u, l.reference) })) : n("chamfer", t.chamfer(f, a));
    })),
    draft: (i, a, c, l) => {
      ve("Draft angle", c), (c === 0 || Math.abs(c) >= 90) && V("The draft angle must lie between -90 and 90 degrees and not be 0.");
      const u = gn("Pull direction", l?.normal), f = mn("Neutral plane origin", l.origin);
      return q("draft", () => {
        const h = pe(i), d = s(h, a);
        return d.length || V("Select at least one face."), n("draft", t.draft(h, d, c, new t.Plane(Ae(f), void 0, u)));
      });
    },
    topology: (i) => q("topology", () => t.scope(() => ld(pe(i)))),
    nameFaces: (i, a) => ((!Array.isArray(a) || a.some((c) => c !== null && typeof c != "string")) && V("Face names must be strings or null."), q("named", () => {
      try {
        return n("named", Fg(pe(i), a));
      } catch (c) {
        throw c instanceof RangeError && V(c.message), c;
      }
    })),
    shell: (i, a, c = [], l = {}) => {
      Ce("Shell thickness", a);
      const { direction: u = "inward", corners: f } = l;
      return u !== "inward" && u !== "outward" && V("The shell direction must be 'inward' or 'outward'."), f !== void 0 && f !== "round" && f !== "sharp" && V("Shell corners must be 'round' or 'sharp'."), q("shell", () => {
        const h = pe(i), d = s(h, c);
        return n("shell", t.shell(h, a, d.length ? d : null, { outward: u === "outward", corners: f ?? null }));
      });
    },
    removeFillets: (i, a, c = {}) => {
      const { partial: l = !1 } = c;
      return typeof l != "boolean" && V("removeFillets partial option must be a boolean."), q("removeFillets", () => {
        const u = pe(i), f = a === void 0 ? null : s(u, a);
        return f && !f.length && V("Select at least one fillet face."), n("removeFillets", t.removeFillets(u, f, { partial: l }));
      });
    },
    removeFaces: (i, a, c = {}) => {
      const { partial: l = !1 } = c;
      return typeof l != "boolean" && V("removeFaces partial option must be a boolean."), q("removeFaces", () => {
        const u = pe(i), f = s(u, a);
        return f.length || V("Select at least one face."), n("removeFaces", t.removeFaces(u, f, { partial: l }));
      });
    },
    offsetFaces: (i, a, c) => (ve("Face offset distance", c), c === 0 && V("Face offset distance must be non-zero."), q("offsetFaces", () => {
      const l = pe(i), u = s(l, a);
      return u.length || V("Select at least one face."), n("offsetFaces", t.offsetFaces(l, u, c));
    }))
  };
}
function Qb(e) {
  e.distance2 === void 0 == (e.angle === void 0) && V("An asymmetric chamfer takes either distance2 or angle."), e.distance2 !== void 0 && Ce("Chamfer distance2", e.distance2), e.angle !== void 0 && !(e.angle > 0 && e.angle < 90) && V("The chamfer angle must lie between 0 and 90 degrees."), e.reference || V("An asymmetric chamfer needs the reference face its distance is measured on.");
}
function ey({ sm: e }) {
  return {
    volume: (t) => q("volume", () => pe(t).volume),
    area: (t) => q("area", () => pe(t).area),
    // Not SMLib's bbox(): it misses interior extremes of some rotated spheres (see bbox.ts).
    bbox: (t) => q("bbox", () => Yh(pe(t))),
    massProperties: (t) => q("massProperties", () => {
      const n = pe(t).massProperties(1), o = n.inertia, s = (c, l) => (o[c][l] + o[l][c]) / 2, r = [[o[0][0], s(0, 1), s(0, 2)], [s(0, 1), o[1][1], s(1, 2)], [s(0, 2), s(1, 2), o[2][2]]], { values: i, vectors: a } = L0(r);
      return { volume: n.volume, centroid: [n.center.x, n.center.y, n.center.z], inertia: r, principalMoments: i, principalAxes: a };
    }),
    isValid: (t) => q("isValid", () => pe(t).isValid()),
    solidCount: (t) => q("solids", () => e.scope(() => pe(t).solids().length)),
    components: (t) => q("solids", () => [...pe(t).solids()].map($n))
  };
}
var Dl = () => {
}, fu = 1e3, ty = "ISO-10303-21", ny = /END-ISO-10303-21;\s*$/;
function oy(e) {
  let t = e.length;
  for (; t > 0 && (e.charCodeAt(t - 1) === 0 || e.charCodeAt(t - 1) === 26); ) t--;
  return e.slice(0, t);
}
function wd(e) {
  if (typeof e == "string") return e;
  if (e instanceof Uint8Array) {
    let t = "";
    for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
    return t;
  }
  return V("STEP input must be text or bytes (a Uint8Array).");
}
function sy(e, t, n) {
  const o = wd(t);
  o.length || V("STEP input must not be empty."), o.replace(/^\uFEFF|^\xEF\xBB\xBF/, "").trimStart().startsWith(ty) || V("This is not a STEP file: it does not start with ISO-10303-21."), ny.test(oy(o)) || V("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).");
  const s = [];
  let r;
  e.setWarningHandler((u) => {
    s.push(String(u));
  });
  try {
    r = e.fromStep(o, { strict: !0 });
  } catch (u) {
    const f = u instanceof Error ? u.message : String(u);
    throw u instanceof e.KernelError ? new B("kernel-failure", `SMLib fromStep failed: ${f}`, { cause: u }) : u instanceof e.ModelingError ? new B("unsupported", /holds no B-rep/.test(f) ? "The STEP file holds no solid (no B-rep body)." : `The STEP file cannot be read exactly: ${f.replace(/^import STEP: /, "")}`, { cause: u }) : new B("invalid-input", `The STEP file is malformed: ${f}`, { cause: u });
  } finally {
    e.setWarningHandler(Dl);
  }
  const i = Array.isArray(r) ? [...r] : [r], a = () => i.forEach((u) => u?.dispose?.());
  try {
    if (!i.length) throw new B("unsupported", "The STEP file holds no solid (no B-rep body).");
    if (i.length > n) throw new B("unsupported", `The STEP file holds ${i.length} bodies; at most ${n} can be imported.`);
    const u = (f, h) => f.name ? `body ${h + 1} ('${f.name}')` : `body ${h + 1}`;
    i.forEach((f, h) => {
      if (!(f instanceof e.Part)) {
        const p = f instanceof e.Shell ? "an open surface (a sheet), not a closed solid" : `not a solid (${f?.constructor?.name ?? typeof f})`;
        throw new B("unsupported", `The STEP file's ${u(f, h)} is ${p}.`);
      }
      const d = q("isValid", () => f.isValid()), m = d ? q("volume", () => f.volume) : 0;
      if (!d || !(m > 0)) throw new B("unsupported", `The STEP file's ${u(f, h)} is not a valid closed solid, even after repair.`);
    });
  } catch (u) {
    throw a(), u;
  }
  const c = i.map((u) => {
    const f = u.color;
    return { solid: $n(u), name: typeof u.name == "string" && u.name ? u.name : null, color: f ? [Number(f[0]), Number(f[1]), Number(f[2])] : null, occurrence: null, instanceOf: null, placement: null };
  });
  let l = "unknown";
  try {
    const u = Gh(o);
    u.bodies.length === c.length && u.names.every((f, h) => f === c[h].name) ? (c.forEach((f, h) => {
      f.occurrence = u.bodies[h];
    }), l = u.assembly ? "assembly" : "flat", hy(e, i, u.solids, c, s)) : s.push(`The product structure was not kept: it lists ${u.bodies.length} bodies where the reader built ${c.length}, or names them differently; the bodies are imported without it.`);
  } catch (u) {
    s.push(`The product structure was not kept: ${u instanceof Error ? u.message : String(u)}.`);
  }
  return { bodies: c, notes: s, structure: l };
}
var ry = (e) => (e instanceof Error ? e.message : String(e)).replace(/^fromBrep: /, "");
function iy(e) {
  return String.fromCharCode(...e.subarray(0, 512)).includes("CASCADE Topology");
}
function uu(e, t, n) {
  const o = [];
  let s;
  e.setWarningHandler((c) => {
    o.push(String(c).replace(/^fromBrep: /, ""));
  });
  try {
    s = e.fromBrep(t, { strict: !0, check: !0, heal: n });
  } finally {
    e.setWarningHandler(Dl);
  }
  const r = Array.isArray(s) ? [...s] : [s], i = r.filter((c) => c instanceof e.Part);
  r.filter((c) => !(c instanceof e.Part)).forEach((c) => c?.dispose?.());
  const a = i.filter((c) => q("isValid", () => c.isValid()) && q("volume", () => c.volume) > 0).length;
  return { parts: i, valid: a, shells: r.length - i.length, notes: o };
}
function ay(e, t) {
  const n = ry(t);
  return t instanceof e.KernelError ? new B("kernel-failure", `SMLib fromBrep failed: ${n}`, { cause: t }) : t instanceof e.ModelingError ? new B("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : /holds no solid, shell or face/.test(n) ? new B("unsupported", "The .brep file holds no faces (only wires, edges or points).", { cause: t }) : /has no "CASCADE Topology" banner/.test(n) ? new B("invalid-input", 'This is not a .brep file: it has no "CASCADE Topology" banner.', { cause: t }) : /the shape is broken/.test(n) ? new B("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : new B("invalid-input", `The .brep file is malformed: ${n}`, { cause: t });
}
function cy(e, t, n) {
  typeof t != "string" && !(t instanceof Uint8Array) && V(".brep input must be text or bytes (a Uint8Array)."), t.length || V("The .brep file is empty.");
  let o = t;
  try {
    typeof t == "string" ? o = Pf(t) : iy(t) && (o = Pf(wd(t)));
  } catch (f) {
    throw f instanceof Io ? new B("invalid-input", `The .brep file is malformed: ${f.message}.`, { cause: f }) : f;
  }
  const s = (f) => f.forEach((h) => h.dispose());
  let r, i;
  try {
    r = uu(e, o, !1);
  } catch (f) {
    i = ay(e, f);
  }
  if (i ? /cannot be read exactly: the shape is broken/.test(i.message) : r.shells > 0 || r.valid < r.parts.length) {
    let f;
    try {
      f = uu(e, o, !0);
    } catch {
    }
    const h = r ? { parts: r.parts.length, valid: r.valid, shells: r.shells } : { parts: 0, valid: 0, shells: 0 };
    if (f && f.valid === f.parts.length && f.parts.length >= h.parts && f.valid > h.valid && f.parts.length + f.shells >= h.parts + h.shells) {
      r && s(r.parts);
      const d = i ? `refused it (${i.message.replace(/^The \.brep file cannot be read exactly: /, "")})` : `gave ${h.valid} valid solids, ${h.parts - h.valid} invalid and ${h.shells} shells`;
      f.notes.unshift(`Read with the kernel's healer: the reader alone ${d}; healed, ${f.valid} valid solids and ${f.shells} shells.`), r = f, i = void 0;
    } else f && s(f.parts);
  }
  if (i) throw i;
  const { parts: c, shells: l, notes: u } = r;
  try {
    if (c.length > n) throw new B("unsupported", `The .brep file holds ${c.length} solids; at most ${n} can be imported.`);
    c.forEach((f, h) => {
      const d = q("isValid", () => f.isValid()), m = d ? q("volume", () => f.volume) : 0;
      if (!d || !(m > 0)) throw new B("unsupported", `The .brep file's solid ${h + 1} is not a valid closed solid.`);
    });
  } catch (f) {
    throw s(c), f;
  }
  return { bodies: c.map((f) => ({ solid: $n(f) })), sheets: l, notes: u };
}
function ly(e, t) {
  const n = () => V(`The placement of STEP body ${t + 1} must be { rotation: 3 rows of 3 numbers, proper and orthonormal, translation: [x, y, z] }.`);
  (!e || typeof e != "object" || !Array.isArray(e.rotation) || e.rotation.length !== 3 || !Array.isArray(e.translation) || e.translation.length !== 3) && n();
  const o = e.rotation;
  (o.some((r) => !Array.isArray(r) || r.length !== 3 || r.some((i) => typeof i != "number" || !Number.isFinite(i))) || e.translation.some((r) => typeof r != "number" || !Number.isFinite(r))) && n();
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) {
    const a = o[0][r] * o[0][i] + o[1][r] * o[1][i] + o[2][r] * o[2][i];
    Math.abs(a - (r === i ? 1 : 0)) > 1e-9 && n();
  }
  return o[0][0] * (o[1][1] * o[2][2] - o[1][2] * o[2][1]) - o[0][1] * (o[1][0] * o[2][2] - o[1][2] * o[2][0]) + o[0][2] * (o[1][0] * o[2][1] - o[1][1] * o[2][0]) < 0 && n(), e;
}
var Ja = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17).replace("e", "E"), fy = (e) => `'${e.replace(/'/g, "''")}'`;
function uy(e, t, n) {
  const s = q("toStep", () => e.scope(() => {
    const d = /* @__PURE__ */ new Map(), m = t.map(({ part: p, name: b, color: g, solid: y }) => {
      let w = d.get(y);
      if (!w) {
        let M = b === void 0 ? p : p.named(b);
        g !== void 0 && (M = M.colored([g[0], g[1], g[2]])), d.set(y, w = M);
      }
      return w;
    });
    return e.toStep(m, { name: n ?? "assembly", assembly: !0 });
  })).split(`
`), r = /^#(\d+)=(.*);$/, i = /* @__PURE__ */ new Map();
  let a = 0;
  s.forEach((d, m) => {
    const p = r.exec(d);
    p && (i.set(Number(p[1]), m), a = Math.max(a, Number(p[1])));
  });
  const c = s.lastIndexOf("ENDSEC;"), l = [], u = [];
  if (s.forEach((d, m) => {
    /^#\d+=ITEM_DEFINED_TRANSFORMATION\(/.test(d) ? l.push(m) : /^#\d+=NEXT_ASSEMBLY_USAGE_OCCURRENCE\(/.test(d) && u.push(m);
  }), l.length !== t.length || u.length !== t.length || c < 0)
    throw new B("kernel-failure", `exportStep: the assembly writer wrote ${l.length} placements for ${t.length} bodies.`);
  const f = [], h = (d) => (f.push(`#${++a}=${d};`), a);
  return t.forEach((d, m) => {
    const p = d.placement;
    if (p) {
      const b = /,#(\d+)\);$/.exec(s[l[m]]), g = b ? i.get(Number(b[1])) : void 0;
      if (g === void 0 || !/^#\d+=AXIS2_PLACEMENT_3D\(/.test(s[g])) throw new B("kernel-failure", "exportStep: unexpected assembly placement.");
      const y = p.rotation, w = p.translation, M = h(`CARTESIAN_POINT('',(${w.map(Ja).join(",")}))`), x = h(`DIRECTION('',(${[y[0][2], y[1][2], y[2][2]].map(Ja).join(",")}))`), $ = h(`DIRECTION('',(${[y[0][0], y[1][0], y[2][0]].map(Ja).join(",")}))`);
      s[g] = s[g].replace(/=AXIS2_PLACEMENT_3D\(.*\);$/, `=AXIS2_PLACEMENT_3D('',#${M},#${x},#${$});`);
    }
    d.name !== void 0 && (s[u[m]] = s[u[m]].replace(/^(#\d+=NEXT_ASSEMBLY_USAGE_OCCURRENCE\('[^']*',)'(?:[^']|'')*'/, (b, g) => g + fy(d.name)));
  }), s.splice(c, 0, ...f), s.join(`
`);
}
function hy(e, t, n, o, s) {
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = new Set(n.filter((u, f) => n.indexOf(u) !== f)), c = (u) => {
    let f = i.get(u);
    return f || (f = q("massProperties", () => e.scope(() => {
      const h = t[u], d = h.massProperties(1), m = d.inertia;
      return {
        vertices: [...h.vertices()].map((p) => {
          const b = p.point;
          return [b.x, b.y, b.z];
        }),
        edges: h.edges().length,
        faces: h.faces().length,
        volume: d.volume,
        centroid: [d.center.x, d.center.y, d.center.z],
        inertia: [0, 1, 2].map((p) => [0, 1, 2].map((b) => (m[p][b] + m[b][p]) / 2))
      };
    })), i.set(u, f)), f;
  };
  let l = 0;
  n.forEach((u, f) => {
    if (!a.has(u)) return;
    const h = r.get(u);
    if (h === void 0) {
      r.set(u, f);
      return;
    }
    const d = D0(c(h), c(f));
    d ? (o[f].instanceOf = h, o[f].placement = d) : l++;
  }), l && s.push(`${l} occurrences of repeated parts are not placed copies of their first occurrence on the geometry (mirrored, or read differently); they are imported as bodies of their own.`);
}
var hu = 1e3;
function du(e, t) {
  if (e !== void 0)
    return (typeof e != "string" || !e.length || e.length > hu || [...e].some((n) => n.charCodeAt(0) < 32 || n.charCodeAt(0) === 127)) && V(`${t} must be a non-empty string of at most ${hu} characters without control characters.`), e;
}
function dy(e, t, n) {
  (!n || typeof n != "object") && V("exportStep options must be an object.");
  const o = du(n.product, "The STEP product name");
  if (!Array.isArray(t)) {
    const i = pe(t);
    return q("toStep", () => e.toStep(i, o === void 0 ? {} : { name: o }));
  }
  const s = t;
  s.length || V("exportStep needs at least one body.");
  const r = s.map((i, a) => {
    (!i || typeof i != "object") && V(`exportStep body ${a + 1} must be { solid, name?, color? }.`);
    const c = pe(i.solid), l = du(i.name, `The name of STEP body ${a + 1}`), u = i.color;
    u !== void 0 && (!Array.isArray(u) || u.length !== 3 || u.some((h) => typeof h != "number" || !(h >= 0 && h <= 1))) && V(`The colour of STEP body ${a + 1} must be [r, g, b] with each from 0 to 1.`);
    const f = i.placement === void 0 ? void 0 : ly(i.placement, a);
    return { part: c, name: l, color: u, placement: f, solid: i.solid };
  });
  return r.some((i) => i.placement !== void 0) ? uy(e, r, o) : q("toStep", () => e.scope(() => {
    const i = r.map(({ part: c, name: l, color: u }) => {
      let f = l === void 0 ? c : c.named(l);
      return u !== void 0 && (f = f.colored([u[0], u[1], u[2]])), f;
    }), a = o ?? (r.length === 1 ? r[0].name : void 0);
    return e.toStep(i, a === void 0 ? {} : { name: a });
  }));
}
function my({ sm: e, solid: t }) {
  return {
    tessellate: (n, o = {}) => {
      const { tolerance: s, angle: r } = Cc(o);
      return q("mesh", () => e.scope(() => {
        const i = pe(n).mesh(s, r), a = Float64Array.from(i.vertices), c = Uint32Array.from(i.triangles);
        return { positions: a, normals: Xh(a, c), indices: c };
      }));
    },
    exportStl: (n, o = {}) => {
      const { tolerance: s, angle: r } = Cc(o);
      return q("toStl", () => e.toStl(pe(n), { tolerance: s, angle: r }));
    },
    exportStep: (n, o = {}) => dy(e, n, o),
    importStep: (n) => ((typeof n != "string" || !n.length) && V("STEP input must be non-empty text."), q("fromStep", () => {
      const o = e.fromStep(n);
      if (Array.isArray(o) && o.length && o.every((s) => s instanceof e.Part)) {
        const s = o;
        return t("fromStep", s.length === 1 ? s[0] : e.fuse(s[0], ...s.slice(1)));
      }
      return t("fromStep", o);
    })),
    importStepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? fu;
      return (!Number.isInteger(s) || s < 1) && V("maxBodies must be a positive whole number."), sy(e, n, s);
    },
    importBrepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? fu;
      return (!Number.isInteger(s) || s < 1) && V("maxBodies must be a positive whole number."), cy(e, n, s);
    }
  };
}
async function py(e = {}) {
  const t = await Vb(e);
  e.guardSeconds !== void 0 && (e.guardSeconds >= 0 || V("guardSeconds must be 0 or more."), t.setGuardSeconds(e.guardSeconds)), t.setWarningHandler(Dl);
  const n = U0(t);
  return {
    name: "@classcad/smlibwasm",
    version: t.version,
    licence: Bb,
    profile: qg(t),
    ...Xb(n),
    ...Yb(n),
    ...Zb(n),
    ...Jb(n),
    sheet: Pb(n, Cc),
    sheetMetal: Rb(n),
    ...ey(n),
    ...my(n),
    memory: () => {
      const o = t.memoryUsage();
      return { used: o.used, heap: o.heap, handles: o.handles };
    },
    scope: (o) => t.scope(o),
    setGuardSeconds: (o) => (Number(o) >= 0 || V("The guard must be 0 or more seconds."), t.setGuardSeconds(o)),
    guardSeconds: () => t.GUARD_SECONDS,
    ...kc !== void 0 ? { maxMemoryBytes: kc } : {}
  };
}
const xd = "@crispcad/exact-kernel", vd = "0.1.25", $d = "smlib", Ed = Object.freeze({ id: $d, package: xd, version: vd }), Ci = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ui = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function mu(e, t, n) {
  const o = n * Math.PI / 180, s = Math.cos(o), r = Math.sin(o), i = Ci(t, e) * (1 - s), a = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
  return [0, 1, 2].map((c) => e[c] * s + a[c] * r + t[c] * i);
}
function gy(e, t, n) {
  try {
    return e.removeFaces(t, { faceIndices: n });
  } catch {
  }
  const { faces: o } = e.topology(t);
  for (const s of [["torus", "revolution", "sphere", "bspline", "offset", "other"], ["torus", "revolution", "sphere", "bspline", "offset", "other", "cylinder"]]) {
    const r = n.filter((i) => s.includes(o[i].surface));
    if (!(!r.length || r.length === n.length))
      try {
        const i = e.removeFaces(t, { faceIndices: r });
        return e.removeFaces(i, { faceIndices: e.topology(i).faces.filter((a) => /^m/.test(a.name ?? "")).map((a) => a.index) });
      } catch {
      }
  }
}
const So = (e) => new B("kernel-failure", e);
function by(e, t, n, { shift: o, turn: s }) {
  if (!s && !o.some((k) => k))
    return t;
  const r = new Set(n), i = e.topology(t).faces.map((k) => k.name), a = () => So(T("These faces cannot be moved: choose all faces of one hole, pocket or boss, also its rounded edges.")), c = e.nameFaces(t, i.map((k, C) => `${r.has(C) ? "m" : "b"}${C}`)), l = (k) => e.nameFaces(k, e.topology(k).faces.map((C) => {
    const P = /^[mb](\d+)$/.exec(C.name ?? "");
    return P ? i[Number(P[1])] ?? "" : "";
  })), u = gy(e, c, [...r]);
  if (!u)
    throw a();
  let f = u;
  const h = e.volume(t), d = e.volume(f), m = d > h;
  if (!e.isValid(f) || Math.abs(d - h) < 1e-9 * Math.max(1, h))
    throw a();
  let p = m ? e.subtract(f, c) : e.subtract(c, f);
  if (!e.isValid(p) || Math.abs(e.volume(p) - Math.abs(d - h)) > 1e-6 * Math.max(1, h))
    throw a();
  const b = e.bbox(p), g = b.min.map((k, C) => (k + b.max[C]) / 2), y = s?.through ?? g, w = (k) => {
    const C = s ? mu(ui(k, y), s.axis, s.angle) : ui(k, y);
    return [C[0] + y[0] + o[0], C[1] + y[1] + o[1], C[2] + y[2] + o[2]];
  }, M = (k) => s ? mu(k, s.axis, s.angle) : k, x = Math.hypot(...ui(b.max, b.min)), $ = (k) => !/^m/.test(k.name ?? ""), E = (k, C) => k.edges.filter((P) => P.faces.includes(C)).flatMap((P) => P.points), v = (k, C) => {
    try {
      p = e.offsetFaces(p, { faceIndices: k }, C);
    } catch {
      const P = e.topology(p), _ = P.edges.some((F) => F.faces.some((O) => k.includes(O)) && F.faces.some((O) => ["torus", "revolution", "sphere", "bspline", "other"].includes(P.faces[O].surface)));
      throw So(_ ? T("With a rounded foot or rim it can only move along the face it stands on. Take the rounding off first and add it again afterwards.") : T("It cannot be made long enough to reach the body in its new place."));
    }
  };
  {
    const k = e.topology(p), C = k.faces.filter((_) => $(_) && _.surface !== "plane").map((_) => _.index), P = Math.max(0, ...C.flatMap((_) => E(k, _)).map((_) => Math.hypot(...ui(w(_), _))));
    P > 1e-7 && v(C, P);
  }
  const A = new Map(e.topology(p).faces.filter((k) => $(k) && k.surface === "plane").map((k) => [k.name, Ci(k.normal, k.point)]));
  for (let k = 0; ; k++) {
    const C = e.topology(p), P = C.faces.flatMap((F) => {
      if (!$(F) || F.surface !== "plane")
        return [];
      const O = A.get(F.name) - Math.min(...E(C, F.index).map((z) => Ci(F.normal, w(z))));
      return O > 1e-7 * Math.max(1, x) ? [{ face: F, by: O }] : [];
    })[0];
    if (!P)
      break;
    const _ = Ci(P.face.normal, M(P.face.normal));
    if (_ < 0.05 || k >= 64)
      throw So(T("Turned this far it no longer meets the face it stands on. Turn it by less."));
    v([P.face.index], P.by / _ + Math.max(0.01, 0.01 * x));
  }
  const S = "closing-face";
  p = e.nameFaces(p, e.topology(p).faces.map((k) => $(k) ? S : i[Number(k.name.slice(1))] ?? "")), f = l(f), s && (p = e.rotate(p, s.axis, s.angle, y)), o.some((k) => k) && (p = e.translate(p, o));
  const I = m ? e.subtract(f, p) : e.union(f, p), N = e.volume(I);
  if (m && d - N < 1e-9 * Math.max(1, d))
    throw So(T("In its new place it no longer touches the body."));
  if (!m && e.solidCount(I) > e.solidCount(f))
    throw So(T("In its new place it no longer touches the body."));
  if (m && e.solidCount(I) > e.solidCount(t))
    throw So(T("In its new place it would cut the body into pieces."));
  if (m && e.topology(I).faces.some((k) => k.name === S))
    throw So(T("It cannot be made long enough to reach the body in its new place."));
  if (!e.isValid(I))
    throw So(T("The exact kernel could not put it together again in its new place."));
  return m ? I : e.nameFaces(I, e.topology(I).faces.map((k) => k.name === S ? "" : k.name));
}
const oo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], lr = (e) => new B("kernel-failure", e);
function yy(e, t, n, o, s, r) {
  const i = [n[1], -n[0], 0], a = Math.hypot(...i), c = Math.atan2(a, n[2]) * 180 / Math.PI, l = a > 1e-12 ? i.map((g) => g / a) : [1, 0, 0];
  let u = c > 1e-9 ? e.rotate(t, l, c) : t;
  const f = e.bbox(u), h = f.max[2] - f.min[2], { faces: d } = e.topology(u);
  if (!d.some((g) => g.name === `f${r}`) || Math.abs(f.max[2] - o) > 1e-6 * Math.max(1, Math.abs(o)) || d.some((g) => g.surface === "plane" ? Math.abs(g.normal[2]) > 1e-9 && Math.abs(g.normal[2]) < 1 - 1e-9 : g.surface !== "cylinder"))
    return;
  const m = e.box([4 * (f.max[0] - f.min[0]) + 1, 4 * (f.max[1] - f.min[1]) + 1, h / 2]), p = e.bbox(m), b = e.intersect(u, e.translate(m, [0, 1].map((g) => (f.min[g] + f.max[g] - p.min[g] - p.max[g]) / 2).concat(f.min[2] - p.min[2])));
  if (!(Math.abs(e.volume(b) * 2 - e.volume(u)) > 1e-7 * e.volume(u)))
    return u = e.translate(u, [0, 0, -f.min[2]]), u = e.scale(u, [1, 1, (h + s) / h]), u = e.translate(u, [0, 0, f.min[2]]), c > 1e-9 ? e.rotate(u, l, -c) : u;
}
function pu(e, t, n, o, s = 0) {
  const r = e.topology(t), i = r.faces[n], a = Math.hypot(...o.normal);
  if (i.surface !== "plane")
    throw lr(T("Only a flat face can be laid on another one."));
  const c = i.normal, l = Math.sign(oo(o.normal, c)) || 1, u = o.normal.map((O) => O / a * l), f = oo(u, c);
  if (f < 0.05)
    throw lr(T("The two faces stand too steeply to each other: the face would never reach the other plane."));
  const h = oo(u, o.origin) + s, d = r.edges.filter((O) => O.faces.includes(n)).flatMap((O) => O.points).map((O) => (h - oo(u, O)) / f), m = Math.max(...d), p = Math.min(...d), b = e.bbox(t), g = Math.hypot(...b.max.map((O, z) => O - b.min[z])), y = 1e-7 * Math.max(1, g);
  if (m < y && p > -y)
    return t;
  const w = e.nameFaces(t, r.faces.map((O, z) => `f${z}`)), M = (O) => e.nameFaces(O, e.topology(O).faces.map((z) => {
    const D = /^f(\d+)$/.exec(z.name ?? "");
    return D ? r.faces[Number(D[1])].name ?? "" : "";
  })), x = (O) => {
    if (Math.abs(O) < y)
      return w;
    try {
      const z = e.offsetFaces(w, { faceIndices: [n] }, O);
      if (e.isValid(z) && e.solidCount(z) === e.solidCount(t) && e.topology(z).faces.some((D) => D.name === `f${n}` && Math.abs(oo(D.normal, D.point) - oo(c, i.point) - O) < 1e-5 * Math.max(1, g)))
        return z;
    } catch {
    }
    throw lr(O > 0 ? T("The face cannot grow that far: a neighbouring face ends before it.") : T("The face cannot go in that far: it would swallow a neighbouring face."));
  }, $ = Math.max(0.01, 0.01 * g);
  if (m - p < y)
    try {
      return M(x((m + p) / 2));
    } catch (O) {
      if (m < y)
        throw O;
    }
  const E = x(Math.min(0, p) - Math.min($, 1e-3));
  let v;
  try {
    v = x(Math.max(0, m) + $);
  } catch (O) {
    if (m < y)
      throw O;
  }
  let A = v && e.subtract(v, E);
  for (const O of p < -y ? [0] : [1, 0.1, 0.01]) {
    if (A)
      break;
    try {
      A = yy(e, e.subtract(w, O ? x(-O * Math.min(1, 0.1 * g)) : E), c, oo(c, i.point), Math.max(0, m) + $, n);
    } catch {
    }
  }
  if (!A)
    throw lr(T("The face cannot grow that far: a neighbouring face ends before it."));
  const S = 4 * (g + Math.abs(m) + $), I = b.min.map((O, z) => (O + b.max[z]) / 2), N = h - oo(u, I), k = [-u[1], u[0], 0], C = Math.hypot(...k);
  let P = e.box([S, S, S]);
  const _ = e.bbox(P);
  P = e.translate(P, [-(_.min[0] + _.max[0]) / 2, -(_.min[1] + _.max[1]) / 2, -_.min[2]]), C > 1e-12 ? P = e.rotate(P, k.map((O) => O / C), Math.atan2(C, u[2]) * 180 / Math.PI) : u[2] < 0 && (P = e.rotate(P, [1, 0, 0], 180)), P = e.translate(P, I.map((O, z) => O + u[z] * N)), P = e.nameFaces(P, e.topology(P).faces.map((O) => oo(O.normal, u) < -0.999 ? `f${n}` : ""));
  const F = v ? e.subtract(v, e.intersect(A, P)) : e.union(p < -y ? E : w, e.subtract(A, P));
  if (!e.isValid(F) || e.solidCount(F) !== e.solidCount(t))
    throw lr(T("The exact kernel could not close the body at the other plane."));
  return M(F);
}
const My = 1e-6, Sd = (e, t) => e ? t && t.d < e.d - My ? t : e : t, wy = (e, t) => e && { d: e.d, id: t + e.id, ...e.corner ? { corner: t + e.corner } : {} };
function Ll(e, t, n) {
  const o = n[0] - t[0], s = n[1] - t[1], r = o * o + s * s, i = r ? ((e[0] - t[0]) * o + (e[1] - t[1]) * s) / r : 0, a = Math.max(0, Math.min(1, i));
  return { d: Math.hypot(e[0] - t[0] - a * o, e[1] - t[1] - a * s), corner: a !== i || a === 0 || a === 1 };
}
function Ad(e, t, n, o) {
  const [s, r] = t, i = n[0] - s, a = n[1] - r, c = o[0] - s, l = o[1] - r, u = 2 * (i * l - a * c);
  if (Math.abs(u) < 1e-12)
    return Ll(e, t, o);
  const f = s + (l * (i * i + a * a) - a * (c * c + l * l)) / u, h = r + (i * (c * c + l * l) - c * (i * i + a * a)) / u, d = Math.hypot(s - f, r - h), m = (w) => Math.atan2(w[1] - h, w[0] - f), p = (w) => (w % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), b = m(t), g = p(m(n) - b) < p(m(o) - b), y = (w) => p(g ? m(w) - b : b - m(w));
  return y(e) <= y(o) ? { d: Math.abs(Math.hypot(e[0] - f, e[1] - h) - d), corner: !1 } : { d: Math.min(Math.hypot(e[0] - t[0], e[1] - t[1]), Math.hypot(e[0] - o[0], e[1] - o[1])), corner: !0 };
}
const Oo = (e, t = "", n) => (o) => {
  let s;
  const r = e.length;
  for (let i = 0; i < r; i++) {
    const a = e[i], c = e[(i + 1) % r], l = n?.[i] ?? 0, { d: u, corner: f } = l ? Ad(o, a, Wr(e[i], e[(i + 1) % r], l), c) : Ll(o, a, c), h = Math.hypot(o[0] - a[0], o[1] - a[1]) <= Math.hypot(o[0] - c[0], o[1] - c[1]) ? i : (i + 1) % r;
    s = Sd(s, { d: u, id: `${t}${i}.${r}`, ...f ? { corner: `${t}${h}.${r}` } : {} });
  }
  return s;
}, Ar = (e, t, n) => (o) => ({ d: Math.abs(Math.hypot(o[0] - e, o[1] - t) - n), id: "c" }), Tr = (e) => (t, n) => e.reduce((o, { source: s, prefix: r }) => Sd(o, wy(s(t, n), r)), void 0);
function Ds(e, t) {
  const n = e.profile, o = t;
  switch (n.kind) {
    case "rectangle": {
      const s = o(n.width) / 2, r = o(n.depth) / 2;
      return Oo([[-s, -r], [s, -r], [s, r], [-s, r]], "s");
    }
    case "circle":
      return Ar(n.center?.[0] ?? 0, n.center?.[1] ?? 0, o(n.radius));
    case "outline":
      return Oo(n.points, "s", n.bulges);
    case "region":
      return Tr(n.loops.map((s, r) => ({ prefix: `l${r}.${n.loops.length}.`, source: s.kind === "circle" ? Ar(o(s.center[0]), o(s.center[1]), o(s.radius)) : Oo(s.points, "s", s.bulges) })));
    // A side is named after the curve that made it: what else is drawn does not rename it.
    case "drawing":
      return Tr(n.curves.filter((s) => !s.construction).map((s) => ({ prefix: `k${s.id}.`, source: s.kind === "circle" ? Ar(n.points[s.center][0], n.points[s.center][1], s.radius) : xy(n.points[s.from], n.points[s.to], s.kind === "arc" ? s.bulge : 0) })));
    default:
      return () => {
      };
  }
}
const xy = (e, t, n) => (o) => ({ d: (n ? Ad(o, e, Wr([e[0], e[1]], [t[0], t[1]], n), t) : Ll(o, e, t)).d, id: "s" }), Td = (e) => Oo(e, "s"), vy = (e, t) => (n, o) => e([n[0] - t, n[1]], o && [[o[0][0] - t, o[0][1]], [o[1][0] - t, o[1][1]]]);
function uo(e, t) {
  const n = (o, s, r) => {
    const i = uo(o, t);
    return (a, c) => {
      const l = i(s(a), c && [s(c[0]), s(c[1])]);
      return l && { ...l, d: l.d * r };
    };
  };
  switch (e.kind) {
    case "polygon":
      return e.arcs ? Oo(e.arcs.points, "s", e.arcs.bulges) : e.contours.length === 1 ? Oo(e.contours[0], "s") : Tr(e.contours.map((o, s) => ({ prefix: "", source: Oo(o, `s${s}.`) })));
    case "circle":
      return Ar(0, 0, e.radius);
    case "rectangle": {
      const [o, s] = e.size, r = e.center ? -o / 2 : 0, i = e.center ? -s / 2 : 0;
      return Oo([[r, i], [r + o, i], [r + o, i + s], [r, i + s]], "s");
    }
    case "move":
      return n(e.profile, (o) => [o[0] - e.vector[0], o[1] - e.vector[1]], 1);
    case "scale":
      return n(e.profile, (o) => [o[0] / e.vector[0], o[1] / e.vector[1]], Math.sqrt(Math.abs(e.vector[0] * e.vector[1])));
    case "rotate": {
      const o = e.angle * Math.PI / 180, s = Math.cos(o), r = Math.sin(o);
      return n(e.profile, (i) => [s * i[0] + r * i[1], s * i[1] - r * i[0]], 1);
    }
    case "affine": {
      const [o, s, r, i, a, c] = e.matrix, l = o * a - s * i;
      return n(e.profile, (u) => {
        const f = u[0] - r, h = u[1] - c;
        return [(a * f - s * h) / l, (o * h - i * f) / l];
      }, Math.sqrt(Math.abs(l)));
    }
    case "resize": {
      const o = t(e.profile), s = t(e);
      if (!o || !s)
        return () => {
        };
      const r = [0, 1].map((i) => (s.max[i] - s.min[i]) / (o.max[i] - o.min[i]));
      return n(e.profile, (i) => [i[0] / r[0], i[1] / r[1]], Math.sqrt(r[0] * r[1]));
    }
    case "union":
    case "subtract":
    case "intersect":
      return Tr(e.profiles.map((o, s) => ({ prefix: `p${s}.`, source: uo(o, t) })));
    case "offset": {
      const o = uo(e.profile, t), s = Math.abs(e.distance);
      return (r) => {
        const i = o(r);
        return i && { d: Math.abs(i.d - s), id: i.corner ? `v.${i.corner}` : `o.${i.id}` };
      };
    }
    case "minkowski": {
      const o = (c) => {
        if (c.kind === "circle")
          return { r: c.radius, c: [0, 0] };
        if (c.kind === "move") {
          const l = o(c.profile);
          return l && { r: l.r, c: [l.c[0] + c.vector[0], l.c[1] + c.vector[1]] };
        }
      };
      let s = 0, r = 0, i = 0;
      const a = [];
      for (const c of e.profiles) {
        const l = o(c);
        l ? (s += l.r, r += l.c[0], i += l.c[1]) : a.push(c);
      }
      if (!a.length && s > 0)
        return Ar(r, i, s);
      if (a.length === 1) {
        const c = uo(a[0], t);
        return (l) => {
          const u = c([l[0] - r, l[1] - i]);
          return u && { d: Math.abs(u.d - s), id: s > 0 ? u.corner ? `v.${u.corner}` : `o.${u.id}` : u.id };
        };
      }
      return () => {
      };
    }
    case "hull": {
      const o = Tr(e.profiles.map((s, r) => ({ prefix: `p${r}.`, source: uo(s, t) })));
      return (s, r) => {
        const i = o(s);
        if (i && i.d < 1e-5 || !r)
          return i;
        const a = t(e), [c, l] = r, u = a && [(a.min[0] + a.max[0]) / 2, (a.min[1] + a.max[1]) / 2], f = r.map((h) => {
          const d = o(h);
          return d?.corner ?? d?.id ?? "";
        });
        return u && (l[0] - c[0]) * (u[1] - c[1]) - (l[1] - c[1]) * (u[0] - c[0]) < 0 && f.reverse(), { d: 0, id: `h${tr(f.join("+")).slice(0, 8)}` };
      };
    }
    default:
      return () => {
      };
  }
}
const cs = (e, t) => e.localeCompare(t, "en", { numeric: !0 }), sa = (e) => e.length === 2 ? e[0].map((t, n) => (t + e[1][n]) / 2) : e[Math.floor(e.length / 2)], Is = (e) => Math.round(e * 1e5) / 1e5 + 0;
function eo(e, t, n, o, s = "") {
  const r = n.faces.map(o), i = Pa(n), a = n.faces.map((c, l) => l).filter((c) => !r[c]).sort((c, l) => Oc(i[c], i[l]) || n.faces[c].area - n.faces[l].area);
  return a.forEach((c, l) => {
    r[c] = `w${l}.${a.length}`;
  }), e.nameFaces(t, r.map((c) => s + c));
}
const Oc = (e, t) => Is(e[0]) - Is(t[0]) || Is(e[1]) - Is(t[1]) || Is(e[2]) - Is(t[2]);
function Pa(e) {
  const t = e.faces.map(() => [0, 0, 0]), n = e.faces.map(() => 0);
  for (const o of e.edges) {
    const s = [0, 1, 2].map((r) => o.points.reduce((i, a) => i + a[r], 0) / o.points.length);
    for (const r of o.faces) {
      n[r] += o.length;
      for (let i = 0; i < 3; i++)
        t[r][i] += s[i] * o.length;
    }
  }
  return t.map((o, s) => n[s] ? o.map((r) => r / n[s]) : [...e.faces[s].point]);
}
function to(e, t, n, o = "") {
  const s = e.topology(t), r = s.edges.reduce((c, l) => l.points.reduce((u, f) => Math.max(u, Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2])), c), 1), i = (c) => Math.abs(c[2]) < 1e-7 * r, a = s.faces.map(() => []);
  for (const c of s.edges) {
    if (!c.points.every(i))
      continue;
    const l = sa(c.points), u = c.points[0], f = c.points.at(-1), h = n([l[0], l[1]], [[u[0], u[1]], [f[0], f[1]]]);
    if (h && h.d < 1e-4 * r)
      for (const d of c.faces)
        a[d].push(h.id);
  }
  return eo(e, t, s, (c) => c.surface === "plane" && Math.abs(c.normal[2]) > 1 - 1e-9 ? i(c.point) ? "b" : "t" : [...new Set(a[c.index])].sort(cs)[0], o);
}
function $y(e, t, n, o, s = "") {
  const r = e.topology(t), i = r.edges.reduce((l, u) => u.points.reduce((f, h) => {
    const d = n(h);
    return Math.max(f, Math.abs(d[0]), Math.abs(d[1]));
  }, l), 1), a = r.faces.map(() => []);
  for (const l of r.edges) {
    const u = o(n(sa(l.points))), f = n(l.points[0]), h = n(l.points.at(-1));
    if (!(!l.closed && Math.hypot(f[0] - h[0], f[1] - h[1]) < 1e-6 * i))
      for (const m of l.faces)
        a[m].push(u && u.d < 2e-4 * i ? u.id : "");
  }
  const c = r.faces.map((l) => {
    const u = o(n(l.point));
    return u && u.d < 2e-4 * i ? u.id : void 0;
  });
  return eo(e, t, r, (l) => c[l.index] && a[l.index].every(Boolean) ? [...new Set(a[l.index])].sort(cs)[0] : void 0, s);
}
function Fc(e, t, n, o, s = "") {
  const r = e.topology(t), i = o ? -1 : 1;
  return eo(e, t, r, (a) => {
    const [c, l, u] = a.point;
    return a.surface === "plane" && Math.abs(a.normal[2]) < 1e-9 && Math.abs(c * a.normal[0] + l * a.normal[1]) < 1e-6 * Math.max(1, Math.hypot(c, l)) ? Math.abs(l) < 1e-6 * Math.max(1, Math.abs(c)) && c * i > 0 ? "b" : "t" : n([i * Math.hypot(c, l), u])?.id;
  }, s);
}
const Id = (e, t, n = "") => {
  const { faces: o } = e.topology(t);
  return e.nameFaces(t, o.map((s) => `${n}${s.index}.${o.length}`));
}, zc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], ws = (e, t) => e.map((n, o) => n - t[o]), Zt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function Ey(e, t, n, o, s = "") {
  const r = e.topology(t), i = n.reduce((f, h) => Math.max(f, ...h.map(Math.abs)), 1), a = 1e-6 * i, c = o.map((f) => {
    let h = [0, 0, 0];
    for (let m = 0; m < f.length; m++) {
      const p = n[f[m]], b = n[f[(m + 1) % f.length]], g = zc(p, b);
      h = h.map((y, w) => y + g[w]);
    }
    const d = Math.hypot(...h) || 1;
    return { normal: h.map((m) => m / d), offset: Zt(h.map((m) => m / d), n[f[0]]) };
  }), l = o.map((f, h) => h), u = (f) => l[f] === f ? f : l[f] = u(l[f]);
  if (r.faces.length !== o.length) {
    const f = /* @__PURE__ */ new Map();
    o.forEach((h, d) => h.forEach((m, p) => {
      const b = h[(p + 1) % h.length], g = m < b ? `${m},${b}` : `${b},${m}`, y = f.get(g);
      if (y === void 0)
        f.set(g, d);
      else if (Zt(c[d].normal, c[y].normal) > 1 - 1e-9 && Math.abs(c[d].offset - c[y].offset) < a) {
        const [w, M] = [u(d), u(y)].sort((x, $) => x - $);
        l[M] = w;
      }
    }));
  }
  return eo(e, t, r, (f) => {
    let h = -1, d = 1 / 0;
    return o.forEach((m, p) => {
      const { normal: b, offset: g } = c[p];
      if (Zt(b, f.normal) < 1 - 1e-6 || Math.abs(Zt(b, f.point) - g) > a)
        return;
      let y = 0;
      for (let w = 0; w < m.length; w++) {
        const M = n[m[w]], x = n[m[(w + 1) % m.length]], $ = ws(x, M);
        y = Math.max(y, -Zt(zc($, ws(f.point, M)), b) / (Math.hypot(...$) || 1));
      }
      y < d - a && (d = y, h = p);
    }), h < 0 ? void 0 : `p${u(h)}.${o.length}`;
  }, s);
}
function Sy(e, t, n, o = "") {
  const s = n.reduce((r, i) => Math.max(r, ...i.map(Math.abs)), 1);
  return eo(e, t, e.topology(t), (r) => {
    const i = n.flatMap((a, c) => Math.abs(Zt(ws(a, r.point), r.normal)) < 1e-6 * s ? [c] : []);
    return i.length > 2 ? `h${tr(i.join()).slice(0, 8)}` : void 0;
  }, o);
}
function gu(e, t, n, o = "") {
  const s = e.topology(t), r = n.flat().reduce((l, u) => Math.max(l, ...u.map(Math.abs)), 1), i = (l, u) => Math.hypot(l[0] - u[0], l[1] - u[1], l[2] - u[2]) < 1e-5 * r, a = s.faces.map(() => []);
  for (const l of s.edges) {
    const u = l.points[0], f = l.points.at(-1);
    n.forEach((h, d) => h.forEach((m, p) => {
      const b = h[0][2], g = (M) => [M[0], M[1], b], y = g(m), w = g(h[(p + 1) % h.length]);
      if (i(u, y) && i(f, w) || i(u, w) && i(f, y))
        for (const M of l.faces)
          a[M].push(`l${d}.${p}.${h.length}`);
    }));
  }
  const c = n[0][0][2];
  return eo(e, t, s, (l) => {
    const u = l.point[2];
    return l.surface === "plane" && Math.abs(l.normal[2]) > 1 - 1e-9 ? Math.abs(u - c) < 1e-5 * r ? "b" : "t" : [...new Set(a[l.index])].sort(cs)[0];
  }, o);
}
function Ay(e, t, n, o = "", s) {
  var u;
  const r = e.topology(t), i = r.edges.reduce((f, h) => h.points.reduce((d, m) => Math.max(d, ...m.map(Math.abs)), f), 1), a = r.faces.map(() => []), c = ({ origin: f, u: h, v: d, n: m }, p) => {
    const b = ws(p, f);
    return [Zt(b, h), Zt(b, d), Zt(b, m)];
  };
  n.forEach(({ frame: f, source: h }, d) => {
    for (const m of r.edges) {
      const p = m.points.map((M) => c(f, M));
      if (!p.every((M) => Math.abs(M[2]) < 1e-6 * i))
        continue;
      const b = sa(p), g = p[0], y = p.at(-1), w = h([b[0], b[1]], [[g[0], g[1]], [y[0], y[1]]]);
      if (w && w.d < 1e-4 * i)
        for (const M of m.faces)
          a[M].push(d ? `r${d}.${w.id}` : w.id);
    }
  });
  const l = (f, h) => f.surface === "plane" && Math.abs(Zt(f.normal, n[h].frame.n)) > 1 - 1e-9 && Math.abs(c(n[h].frame, f.point)[2]) < 1e-6 * i;
  if (s === "smooth") {
    const { frame: f, source: h } = n[0], d = e.nameFaces(t, r.faces.map((b, g) => `f${g}`)), m = r.faces.map(() => {
    }), p = e.topology(e.splitByPlane(d, [...f.n], Zt(f.origin, f.n))[0]);
    for (const b of p.edges) {
      const g = b.points.map(($) => c(f, $));
      if (!g.every(($) => Math.abs($[2]) < 1e-5 * i))
        continue;
      const y = sa(g), w = g[0], M = g.at(-1), x = h([y[0], y[1]], [[w[0], w[1]], [M[0], M[1]]]);
      if (x && x.d < 1e-4 * i)
        for (const $ of b.faces) {
          const E = /^f(\d+)$/.exec(p.faces[$].name ?? "");
          E && (m[u = Number(E[1])] ?? (m[u] = x.id));
        }
    }
    return eo(e, t, r, (b) => m[b.index], o);
  }
  if (s) {
    const f = n.length, h = Pa(r), d = (p) => n[p % f].middle ?? n[p % f].frame.origin, m = n.map((p, b) => {
      const g = d(b), y = d(b + 1);
      return [0, 1, 2].map((w) => (g[w] + y[w]) / 2);
    });
    return eo(e, t, r, (p) => {
      const b = m.map((w) => Math.hypot(...ws(h[p.index], w))), g = b.indexOf(Math.min(...b));
      return a[p.index].filter((w) => g ? w.startsWith(`r${g}.`) : !/^r\d/.test(w)).sort(cs)[0] ?? a[p.index].sort(cs)[0];
    }, o);
  }
  return eo(e, t, r, (f) => l(f, 0) ? "b" : l(f, n.length - 1) ? "t" : a[f.index].filter((h) => !/^r\d/.test(h)).sort(cs)[0] ?? a[f.index].sort(cs)[0], o);
}
function Ty(e, t, n = "") {
  const o = e.topology(t), { min: s, max: r } = e.bbox(t), i = Pa(o);
  return eo(e, t, o, (a) => "n" + [0, 1, 2].map((c) => {
    const l = (i[a.index][c] - (s[c] + r[c]) / 2) / ((r[c] - s[c]) / 2);
    return l > 0.2 ? "p" : l < -0.2 ? "m" : "o";
  }).join(""), n);
}
const Bl = (e) => e.kind === "hull" ? [] : "shapes" in e ? e.shapes : "shape" in e ? [e.shape] : [];
function Pd(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), o = (s, r, i) => {
    const a = Bl(s), c = `${r}>${zp(s, !a.length) ?? s.kind}`;
    if (a.length)
      return a.forEach((f, h) => o(f, c, `${i}/${h}`));
    const l = tr(c).slice(0, 10), u = t.get(l);
    n.set(i, l), u ? u.push(i) : t.set(l, [i]);
  };
  return o(e, "", ""), {
    origins: /* @__PURE__ */ new Map(),
    prefix(s) {
      const r = n.get(s), i = t.get(r);
      return r + (i.length > 1 ? `x${i.indexOf(s)}.${i.length}` : "") + ".";
    }
  };
}
function Iy(e, t, n, o, s, r) {
  const i = e.topology(t), a = i.faces.filter((f) => !f.name);
  if (!a.length || a.length > 2e3)
    return t;
  const c = i.faces.map(() => null);
  if (s === "shell") {
    const f = e.topology(n).faces.filter((p) => Zn(p.name)), h = 1e-5 * Math.max(1, r), d = (p, b) => Math.abs(Zt(p, b)) / (Math.hypot(...p) * Math.hypot(...b) || 1) > 1 - 1e-9, m = (p, b) => {
      if (p.surface !== b.surface)
        return !1;
      if (p.surface === "plane")
        return Zt(p.normal, b.normal) < -1 + 1e-9 && Math.abs(Math.abs(Zt(ws(b.point, p.point), p.normal)) - r) < h;
      if (!p.axis || !b.axis || p.radius === void 0 || b.radius === void 0 || Math.abs(Math.abs(p.radius - b.radius) - r) > h)
        return !1;
      const g = ws(b.axis.origin, p.axis.origin);
      return p.surface === "cylinder" ? d(p.axis.direction, b.axis.direction) && Math.hypot(...zc(g, p.axis.direction)) < h * Math.hypot(...p.axis.direction) : (p.surface === "sphere" || p.surface === "torus" && d(p.axis.direction, b.axis.direction)) && Math.hypot(...g) < h;
    };
    for (const p of a) {
      const b = f.filter((g) => m(g, p));
      b.length === 1 && (c[p.index] = Vi(o, "along", [b[0].name]));
    }
  } else {
    const f = i.faces.map(() => /* @__PURE__ */ new Set());
    for (const h of i.edges)
      if (h.faces.length === 2) {
        const [d, m] = h.faces;
        for (const [p, b] of [[d, m], [m, d]]) {
          const g = i.faces[b].name;
          Zn(g) && f[p].add(g);
        }
      }
    for (const h of a)
      f[h.index].size > 1 && (c[h.index] = Vi(o, "between", [...f[h.index]]));
  }
  const l = /* @__PURE__ */ new Map();
  for (const f of c)
    f && l.set(f, (l.get(f) ?? 0) + 1);
  const u = c.map((f) => f && l.get(f) === 1 && f.length <= Sl && Zn(f) ? f : null);
  return u.some(Boolean) ? e.nameFaces(t, u) : t;
}
function ra(e) {
  const t = Pa(e), n = e.faces.map((a, c) => c).filter((a) => !e.faces[a].name).sort((a, c) => Oc(t[a], t[c])), o = e.faces.map((a, c) => a.name ?? `w${n.indexOf(c)}.${n.length}`), s = /* @__PURE__ */ new Map();
  o.forEach((a, c) => {
    const l = s.get(a);
    l ? l.push(c) : s.set(a, [c]);
  });
  const r = [...o];
  if ([...s.values()].every((a) => a.length === 1))
    return r;
  const i = e.faces.map(() => /* @__PURE__ */ new Set());
  for (const a of e.edges)
    if (a.faces.length === 2) {
      const [c, l] = a.faces;
      c !== l && (i[c].add(o[l]), i[l].add(o[c]));
    }
  for (const a of s.values()) {
    if (a.length === 1)
      continue;
    const c = a.map((u) => tr([...i[u]].sort().join("&")).slice(0, 8)), l = /* @__PURE__ */ new Map();
    a.forEach((u, f) => {
      const h = l.get(c[f]);
      h ? h.push(u) : l.set(c[f], [u]);
    });
    for (const [u, f] of l)
      f.length === 1 ? r[f[0]] += `~${u}` : [...f].sort((h, d) => Oc(t[h], t[d]) || e.faces[h].area - e.faces[d].area).forEach((h, d) => {
        r[h] += `~${u}~w${d}.${f.length}`;
      });
  }
  return r;
}
function Nd(e) {
  return !["extrude", "profile-extrude", "union", "intersect", "hull", "repeat", "rib"].includes(e.kind) && Bl(e).every(Nd);
}
const Bn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], xn = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ct = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], zn = (e) => Math.hypot(e[0], e[1], e[2]), No = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2] + e.t[n]), Hs = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2]), bu = (e, t) => ({ r: [0, 1, 2].map((n) => [0, 1, 2].map((o) => e.r[n][0] * t.r[0][o] + e.r[n][1] * t.r[1][o] + e.r[n][2] * t.r[2][o])), t: No(e, t.t) }), yu = (e) => {
  const t = [0, 1, 2].map((o) => [0, 1, 2].map((s) => e.r[s][o])), n = [0, 1, 2].map((o) => -(t[o][0] * e.t[0] + t[o][1] * e.t[1] + t[o][2] * e.t[2]));
  return { r: t, t: n };
}, Oi = { r: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], t: [0, 0, 0] };
function Py(e) {
  const { o: t, u: n, v: o } = e.flat, { origin: s, u: r, v: i } = e.frame, a = [0, 1, 2].map((h) => r[h] * n[0] + i[h] * o[0]), c = [0, 1, 2].map((h) => r[h] * n[1] + i[h] * o[1]), l = xn(a, c), u = [0, 1, 2].map((h) => [a[h], c[h], l[h]]), f = Hs({ r: u }, [t[0], t[1], 0]);
  return { r: u, t: Ct(s, f) };
}
function _d(e) {
  const t = e.r[0][0] + e.r[1][1] + e.r[2][2], n = Math.acos(Math.max(-1, Math.min(1, (t - 1) / 2)));
  if (n < 1e-9)
    return;
  let o = [e.r[2][1] - e.r[1][2], e.r[0][2] - e.r[2][0], e.r[1][0] - e.r[0][1]];
  zn(o) < 1e-9 && (o = [0, 1, 2].map((g) => [0, 1, 2].map((y) => e.r[y][g] + (y === g ? 1 : 0))).sort((g, y) => zn(y) - zn(g))[0]);
  const s = o.map((b) => b / zn(o)), r = Bn(e.t, s), i = Ct(e.t, s.map((b) => b * r)), a = Math.abs(s[0]) < 0.9 ? xn(s, [1, 0, 0]) : xn(s, [0, 1, 0]), c = a.map((b) => b / zn(a)), l = xn(s, c), u = Ct(c, Hs(e, c)), f = Ct(l, Hs(e, l)), h = Bn(xn(u, f), s);
  if (Math.abs(h) < 1e-12)
    return;
  const d = Bn(xn(i, f), s) / h, m = Bn(xn(u, i), s) / h;
  return { c: [0, 1, 2].map((b) => c[b] * d + l[b] * m), w: s, angle: n };
}
function Ny(e, t) {
  if (t >= 1)
    return e;
  const n = _d(e);
  if (!n)
    return { r: Oi.r, t: e.t.map((g) => g * t) };
  const { c: o, w: s, angle: r } = n, i = Bn(e.t, s), a = Math.abs(s[0]) < 0.9 ? xn(s, [1, 0, 0]) : xn(s, [0, 1, 0]), c = a.map((g) => g / zn(a)), l = r * t, u = Math.cos(l), f = Math.sin(l), h = [[0, -s[2], s[1]], [s[2], 0, -s[0]], [-s[1], s[0], 0]], d = [0, 1, 2].map((g) => [0, 1, 2].map((y) => (g === y ? u : 0) + f * h[g][y] + (1 - u) * s[g] * s[y])), p = (Bn(xn(c, Hs(e, c)), s) >= 0 ? 1 : -1) > 0 ? d : [0, 1, 2].map((g) => [0, 1, 2].map((y) => (g === y ? u : 0) - f * h[g][y] + (1 - u) * s[g] * s[y])), b = Ct(o, Hs({ r: p }, o)).map((g, y) => g + s[y] * i * t);
  return { r: p, t: b };
}
function Mu(e, t) {
  const [n, o, s] = t, r = xn(Ct(o, n), Ct(s, n)), i = zn(r);
  if (i < 1e-12)
    return !1;
  const a = e.map((c) => Bn(Ct(c, n), r) / i);
  return [0, 1, 2].some((c) => {
    const l = (c + 1) % 3;
    if (!(a[c] > 1e-5 && a[l] < -1e-5 || a[c] < -1e-5 && a[l] > 1e-5))
      return !1;
    const u = a[c] / (a[c] - a[l]), f = [0, 1, 2].map((h) => e[c][h] + (e[l][h] - e[c][h]) * u);
    return [[n, o], [o, s], [s, n]].every(([h, d]) => Bn(xn(Ct(d, h), Ct(f, h)), r) > -1e-9 * i);
  });
}
function wu(e, t, n, o) {
  const s = [];
  for (const i of e) {
    const a = (i[0][0] + i[1][0] + i[2][0]) / 3, c = (i[0][1] + i[1][1] + i[2][1]) / 3, l = (h) => [h[0] + (a - h[0]) * 1e-3, h[1] + (c - h[1]) * 1e-3, 0], u = i.map(l), f = u.map((h) => [h[0] + n[0] * t * 0.999, h[1] + n[1] * t * 0.999, h[2] + n[2] * t * 0.999]);
    s.push(u.map((h) => No(o, h)), f.map((h) => No(o, h)));
  }
  const r = s.map((i) => ({ min: [0, 1, 2].map((a) => Math.min(i[0][a], i[1][a], i[2][a])), max: [0, 1, 2].map((a) => Math.max(i[0][a], i[1][a], i[2][a])) }));
  return { faces: s, boxes: r, min: [0, 1, 2].map((i) => Math.min(...r.map((a) => a.min[i]))), max: [0, 1, 2].map((i) => Math.max(...r.map((a) => a.max[i]))) };
}
const Qa = (e, t) => [0, 1, 2].every((n) => e.min[n] <= t.max[n] && t.min[n] <= e.max[n]), xu = (e, t) => Qa(e, t) && e.faces.some((n, o) => Qa(e.boxes[o], t) && t.faces.some((s, r) => Qa(e.boxes[o], t.boxes[r]) && (Mu(n, s) || Mu(s, n))));
function _y(e, t, n, o = 2e4) {
  const s = e.map(Py), r = t.map((C) => C.from !== C.to && e[C.from] && e[C.to]), i = e.map(() => -1);
  t.forEach((C, P) => {
    r[P] && i[C.to] < 0 && C.to !== 0 && (i[C.to] = P);
  });
  const a = t.map((C, P) => r[P] ? bu(yu(s[C.from]), s[C.to]) : Oi), c = e.map((C, P) => {
    const _ = Hs(yu(s[P]), C.frame.n.map((O) => -O)), F = zn(_) || 1;
    return _.map((O) => O / F);
  }), l = (C) => {
    const P = [];
    for (let _ = C, F = 0; i[_] >= 0 && F < 1e3; F++)
      P.unshift(i[_]), _ = t[i[_]].from;
    return P;
  }, u = e.map((C, P) => l(P)), f = (C, P, _, F = 1) => u[C].reduce((O, z) => bu(O, z === _ ? Ny(a[z], F) : P.has(z) ? a[z] : Oi), Oi), h = (C, P) => t.some((_, F) => r[F] && (_.from === C && _.to === P || _.from === P && _.to === C)), d = e.flatMap((C) => C.triangles.flat()), m = d.length ? Math.hypot(Math.max(...d.map((C) => C[0])) - Math.min(...d.map((C) => C[0])), Math.max(...d.map((C) => C[1])) - Math.min(...d.map((C) => C[1]))) : 100, p = Math.max(m, 20), b = t.map((C, P) => {
    if (!r[P])
      return;
    const _ = _d(a[P]);
    if (!_)
      return;
    const F = e[C.to].triangles.flat(), O = e[C.from].triangles.flat();
    if (!F.length || !O.length)
      return;
    let z = 1 / 0, D = -1 / 0, R = 0, L = 0, U = 0, j = 0;
    for (const ne of F) {
      const ye = [ne[0], ne[1], 0], he = Bn(Ct(ye, _.c), _.w);
      he < z && (z = he), he > D && (D = he), R += ne[0], L += ne[1];
    }
    for (const ne of O)
      U += ne[0], j += ne[1];
    R /= F.length, L /= F.length, U /= O.length, j /= O.length;
    const X = Math.min(1, (D - z) * 0.1);
    if (D - z <= X * 2 + 1e-3)
      return;
    const K = (z + D) / 2, W = [_.c[0] + _.w[0] * K, _.c[1] + _.w[1] * K, _.c[2] + _.w[2] * K], oe = (ne) => {
      const ye = Ct(ne, W), he = Bn(ye, _.w), Ie = Ct(ye, _.w.map((ue) => ue * he)), je = zn(Ie) || 1;
      return Ie.map((ue) => ue / je);
    }, ie = oe([U, j, 0]), G = oe(No(a[P], [R, L, 0])), H = [ie[0] + G[0], ie[1] + G[1], ie[2] + G[2]], te = zn(H), Q = te > 1e-6 ? H.map((ne) => ne / te) : Bn(Ct(No(a[P], [R, L, 0]), [R, L, 0]), c[C.from]) >= 0 ? c[C.from] : c[C.from].map((ne) => -ne), ae = Math.max(n * 2, 0.5), be = (ne, ye) => [_.c[0] + _.w[0] * ne + Q[0] * ye, _.c[1] + _.w[1] * ne + Q[1] * ye, _.c[2] + _.w[2] * ne + Q[2] * ye], Te = be(z + X, ae), Ye = be(D - X, ae), Ve = be(D - X, ae + p), ee = be(z + X, ae + p);
    return [[Te, Ye, Ve], [Te, Ve, ee]];
  }), g = (C) => {
    const P = C.map((_) => ({ min: [0, 1, 2].map((F) => Math.min(_[0][F], _[1][F], _[2][F])), max: [0, 1, 2].map((F) => Math.max(_[0][F], _[1][F], _[2][F])) }));
    return { faces: C, boxes: P, min: [0, 1, 2].map((_) => Math.min(...P.map((F) => F.min[_]))), max: [0, 1, 2].map((_) => Math.max(...P.map((F) => F.max[_]))) };
  };
  let y = 0;
  function w(C, P) {
    const _ = e.map((z, D) => u[D].includes(C));
    let F = 0;
    e.forEach((z, D) => {
      if (!_[D])
        return;
      const R = f(D, P, C, 0), L = f(D, P, C, 1);
      for (const U of z.triangles)
        for (const j of U) {
          const X = [j[0], j[1], 0];
          F = Math.max(F, zn(Ct(No(L, X), No(R, X))));
        }
    });
    const O = Math.max(4, Math.min(48, Math.ceil(F * 1.6 / Math.max(n, 1e-3))));
    for (let z = 1; z <= O; z++) {
      const D = z / O;
      y++;
      const R = e.map((L, U) => wu(L.triangles, n, c[U], f(U, P, C, D)));
      for (let L = 0; L < e.length; L++)
        if (_[L]) {
          for (let U = 0; U < e.length; U++)
            if (!_[U] && !h(L, U) && xu(R[L], R[U]))
              return U;
        }
    }
    return -1;
  }
  function M(C) {
    const P = /* @__PURE__ */ new Set(), _ = [];
    for (const F of C) {
      const O = b[F];
      if (O) {
        const z = e.map((L, U) => wu(L.triangles, n, c[U], f(U, P, F, 1))), D = f(t[F].from, P, F, 1), R = g(O.map((L) => L.map((U) => No(D, U))));
        for (let L = 0; L < e.length; L++)
          if (L !== t[F].from && L !== t[F].to && xu(R, z[L])) {
            _.push({ bend: F, region: L });
            break;
          }
      }
      P.add(F);
    }
    return _;
  }
  const x = t.map((C, P) => P).filter((C) => r[C]), $ = [], E = /* @__PURE__ */ new Set();
  let v = !0;
  for (const C of x) {
    const P = w(C, E);
    if (P >= 0) {
      $.push({ bend: C, region: P }), v = !1;
      break;
    }
    E.add(C);
  }
  if (v) {
    const C = M(x);
    return { steps: x, blocked: $, ...C.length ? { toolingBlocked: C } : {} };
  }
  const A = [], S = /* @__PURE__ */ new Set(), I = () => {
    if (A.length === x.length)
      return !0;
    for (const C of x)
      if (!(S.has(C) || y > o) && !(w(C, S) >= 0)) {
        if (S.add(C), A.push(C), I())
          return !0;
        S.delete(C), A.pop();
      }
    return !1;
  };
  if (I()) {
    const C = M(A);
    return { steps: [...A], blocked: $, ...C.length ? { toolingBlocked: C } : {} };
  }
  const N = new Set(x), k = [];
  for (const C of x) {
    N.delete(C);
    const P = w(C, N);
    P >= 0 && k.push({ bend: C, region: P }), N.add(C);
  }
  return { blocked: k.length ? k : $ };
}
const kd = 8, Rn = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), Ir = (e, t) => e.x === t.x && e.y === t.y;
function ky(e, t) {
  let n = 0;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++)
    n += e[2 * t[s]] * e[2 * t[o] + 1] - e[2 * t[o]] * e[2 * t[s] + 1];
  return n / 2;
}
function vu(e, t, n) {
  let o, s;
  for (const r of t) {
    const i = { i: r, x: e[2 * r], y: e[2 * r + 1], removed: !1 };
    o ? (s.next = i, i.prev = s) : o = i, s = i, n.push(i);
  }
  return s.next = o, o.prev = s, o;
}
function ec(e, t) {
  const n = e.prev, o = e.next;
  return Rn(n, e, o) >= 0 ? Rn(e, o, t) > 0 && Rn(e, t, n) > 0 : !(Rn(e, n, t) > 0 && Rn(e, t, o) > 0);
}
function Cd(e, t, n, o, s) {
  const r = Rn(e, t, o), i = Rn(t, n, o), a = Rn(n, e, o);
  return s ? r > 0 && i > 0 && a > 0 : r >= 0 && i >= 0 && a >= 0;
}
function Cy(e, t, n) {
  const o = { ...e }, s = { ...t }, r = e.next, i = t.prev;
  e.next = t, t.prev = e, o.next = r, r.prev = o, s.next = o, o.prev = s, i.next = s, s.prev = i, n.push(o, s);
}
function Oy(e, t) {
  let n, o = 1 / 0, s = t;
  do {
    const l = s.next;
    if (s.y <= e.y && e.y < l.y || l.y <= e.y && e.y < s.y) {
      const u = s.y === e.y ? s.x : l.y === e.y ? l.x : s.x + (e.y - s.y) * (l.x - s.x) / (l.y - s.y);
      if (u === e.x)
        return;
      u > e.x && u < o && (o = u, n = s.y === e.y ? s : l.y === e.y ? l : s.x > l.x ? s : l);
    }
    s = l;
  } while (s !== t);
  if (!n)
    return;
  const r = { x: o, y: e.y };
  let i = n, a = -1 / 0, c = 1 / 0;
  if (n.x !== o || n.y !== e.y) {
    a = (n.x - e.x) / Math.hypot(n.x - e.x, n.y - e.y), c = Math.hypot(n.x - e.x, n.y - e.y);
    const [l, u, f] = Rn(e, r, n) > 0 ? [e, r, n] : [e, n, r];
    s = t;
    do {
      if (s !== n && !Ir(s, n) && Cd(l, u, f, s, !1) && !(s.x === e.x && s.y === e.y)) {
        const h = Math.hypot(s.x - e.x, s.y - e.y), d = (s.x - e.x) / h;
        (d > a || d === a && h < c) && ec(s, e) && (i = s, a = d, c = h);
      }
      s = s.next;
    } while (s !== t);
  }
  if (!ec(i, e)) {
    s = t;
    do {
      if (Ir(s, i) && ec(s, e))
        return s;
      s = s.next;
    } while (s !== t);
    return;
  }
  return i;
}
function Od(e, t) {
  if (!t.length || t.some((v) => v.length < 3))
    return null;
  const n = [], o = t.map((v) => ky(e, v));
  if (!(Math.abs(o[0]) > 0))
    return null;
  const s = t.map((v, A) => A === 0 == o[A] > 0 ? v : [...v].reverse()), r = vu(e, s[0], n), i = s.slice(1).map((v) => {
    const A = vu(e, v, n);
    let S = A, I = A.next;
    for (; I !== A; )
      (I.x > S.x || I.x === S.x && I.y > S.y) && (S = I), I = I.next;
    return S;
  });
  i.sort((v, A) => A.x - v.x || A.y - v.y);
  for (const v of i) {
    const A = Oy(v, r);
    if (!A)
      return null;
    Cy(A, v, n);
  }
  let a = 1 / 0, c = 1 / 0, l = -1 / 0, u = -1 / 0;
  for (const v of n)
    v.x < a && (a = v.x), v.y < c && (c = v.y), v.x > l && (l = v.x), v.y > u && (u = v.y);
  const f = Math.max(1, Math.min(1024, Math.ceil(Math.sqrt(n.length / 2)))), h = (l - a) / f || 1, d = (u - c) / f || 1, m = (v, A, S) => Math.min(f - 1, Math.max(0, Math.floor((v - A) / S))), p = Array.from({ length: f * f }, () => []);
  for (const v of n)
    p[m(v.y, c, d) * f + m(v.x, a, h)].push(v);
  const b = (v, A) => {
    const S = v.prev, I = v.next, N = Rn(S, v, I);
    if (A ? N < 0 : N <= 0)
      return !1;
    const k = m(Math.min(S.x, v.x, I.x), a, h), C = m(Math.max(S.x, v.x, I.x), a, h), P = m(Math.min(S.y, v.y, I.y), c, d), _ = m(Math.max(S.y, v.y, I.y), c, d);
    for (let F = P; F <= _; F++)
      for (let O = k; O <= C; O++)
        for (const z of p[F * f + O])
          if (!(z.removed || z === S || z === v || z === I || Ir(z, S) || Ir(z, v) || Ir(z, I)) && Cd(S, v, I, z, !1))
            return !1;
    return !0;
  }, g = [];
  let y = r, w = y, M = !1, x = 0;
  {
    let v = r;
    do
      x++, v = v.next;
    while (v !== r);
  }
  for (; x > 3; ) {
    if (b(y, M)) {
      g.push(y.prev.i, y.i, y.next.i), y.removed = !0, y.prev.next = y.next, y.next.prev = y.prev, x--, y = y.next, w = y, M = !1;
      continue;
    }
    if (y = y.next, y === w) {
      if (M)
        return null;
      M = !0;
    }
  }
  if (Rn(y.prev, y, y.next) < 0)
    return null;
  g.push(y.prev.i, y.i, y.next.i);
  const $ = o.reduce((v, A, S) => v + (S === 0 ? Math.abs(A) : -Math.abs(A)), 0);
  let E = 0;
  for (let v = 0; v < g.length; v += 3) {
    const A = g[v], S = g[v + 1], I = g[v + 2];
    E += ((e[2 * S] - e[2 * A]) * (e[2 * I + 1] - e[2 * A + 1]) - (e[2 * S + 1] - e[2 * A + 1]) * (e[2 * I] - e[2 * A])) / 2;
  }
  return Math.abs(E - $) <= 1e-9 * Math.abs(o[0]) + 1e-12 ? g : null;
}
const Fd = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
class Ks {
  constructor() {
    we(this, "buckets", /* @__PURE__ */ new Map());
  }
  static hash(t, n, o) {
    return Math.imul(t | 0, 73856093) ^ Math.imul(n | 0, 19349663) ^ Math.imul(o | 0, 83492791) ^ Math.imul(Math.floor(t / 4294967296) | 0, 2654435761);
  }
  get(t, n, o) {
    const s = this.buckets.get(Ks.hash(t, n, o));
    if (s) {
      for (let r = 0; r < s.length; r += 4)
        if (s[r] === t && s[r + 1] === n && s[r + 2] === o)
          return s[r + 3];
    }
  }
  set(t, n, o, s) {
    const r = Ks.hash(t, n, o), i = this.buckets.get(r);
    i ? i.push(t, n, o, s) : this.buckets.set(r, [t, n, o, s]);
  }
}
const Fo = (e, t) => e * 67108864 + t, Ma = class Ma {
  constructor() {
    we(this, "positions", []);
    we(this, "cells", new Ks());
  }
  add(t, n, o) {
    const s = Ma.Q, r = Math.round(t / s), i = Math.round(n / s), a = Math.round(o / s);
    let c = this.cells.get(r, i, a);
    if (c !== void 0)
      return c;
    const l = t / s - r, u = n / s - i, f = o / s - a, h = Math.abs(l) > 0.4 ? Math.sign(l) : 0, d = Math.abs(u) > 0.4 ? Math.sign(u) : 0, m = Math.abs(f) > 0.4 ? Math.sign(f) : 0;
    if (h || d || m) {
      for (const p of h ? [0, h] : [0])
        for (const b of d ? [0, d] : [0])
          for (const g of m ? [0, m] : [0])
            if (c = this.cells.get(r + p, i + b, a + g), c !== void 0)
              return this.cells.set(r, i, a, c), c;
    }
    return c = this.positions.length / 3, this.positions.push(t, n, o), this.cells.set(r, i, a, c), c;
  }
};
we(Ma, "Q", 1e-6);
let Rc = Ma;
function Fy(e) {
  const t = Fd(e);
  if (!t)
    return !1;
  for (const n of t.faces())
    if (n.geomType === "plane" && n.wires().length >= kd)
      return !0;
  return !1;
}
function Sn(e, t, n) {
  const o = Fd(t);
  if (!o)
    return;
  const s = [...o.faces()], r = new Rc(), i = [], a = n.faces ? [] : void 0, c = a ? new Map(s.map((g, y) => [g._identity(), y])) : void 0;
  let l = 0;
  const u = (g) => {
    if (a && c)
      for (l = c.get(g._identity()); a.length < i.length / 3; )
        a.push(l);
  }, f = /* @__PURE__ */ new Map(), h = (g) => {
    const y = new Uint32Array(g.vertices.length / 3);
    for (let x = 0; x < y.length; x++)
      y[x] = r.add(g.vertices[3 * x], g.vertices[3 * x + 1], g.vertices[3 * x + 2]);
    const w = /* @__PURE__ */ new Set(), M = [];
    for (let x = 0; x < g.triangles.length; x += 3) {
      const $ = y[g.triangles[x]], E = y[g.triangles[x + 1]], v = y[g.triangles[x + 2]];
      $ === E || E === v || v === $ || (i.push($, E, v), w.add(Fo($, E)), w.add(Fo(E, v)), w.add(Fo(v, $)));
    }
    for (const x of w) {
      const $ = Math.floor(x / 67108864), E = x - $ * 67108864;
      w.has(Fo(E, $)) || M.push([$, E]);
    }
    return M;
  }, d = [], m = n.bands !== !1 ? Ry(s, n) : /* @__PURE__ */ new Map();
  for (const g of s) {
    if (g.geomType === "plane") {
      d.push(g);
      continue;
    }
    f.set(g._identity(), h(m.get(g._identity()) ?? g.mesh(n.tolerance, n.angleDeg))), u(g);
  }
  const p = m.size;
  let b = 0;
  for (const g of d) {
    const y = Ly(g, r, f), w = g.normalAt(), M = [w.x, w.y, w.z], x = Math.abs(M[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], $ = Na(hs(x, M)), E = hs(M, $);
    let v = null;
    if (y && y.length === g.wires().length) {
      const A = [...new Set(y.flat())], S = new Map(A.map((k, C) => [k, C])), I = new Float64Array(2 * A.length);
      A.forEach((k, C) => {
        const P = r.positions;
        I[2 * C] = P[3 * k] * $[0] + P[3 * k + 1] * $[1] + P[3 * k + 2] * $[2], I[2 * C + 1] = P[3 * k] * E[0] + P[3 * k + 1] * E[1] + P[3 * k + 2] * E[2];
      });
      const N = Od(I, y.map((k) => k.map((C) => S.get(C))));
      N && (v = N.map((k) => A[k]));
    }
    v ? i.push(...v) : (b++, h(g.mesh(n.tolerance, n.angleDeg))), u(g);
  }
  return { positions: r.positions, indices: i, planar: d.length - b, planarFallbacks: b, bands: p, ...a ? { faceOf: a } : {} };
}
const zy = (e, t) => `${Math.round(e.x * 1e6)},${Math.round(e.y * 1e6)},${Math.round(e.z * 1e6)},${Math.round(t * 1e6)}`, Jo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ps = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function Ry(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) {
    const r = s.geomType;
    if (r !== "cylinder" && r !== "cone" && r !== "torus" && r !== "revolution")
      continue;
    const i = [...s.edges()], a = s._identity();
    if (i.length !== 2)
      continue;
    const c = [], l = [], u = [];
    for (const h of i) {
      if (h.geomType !== "circle" || !h.isClosed)
        break;
      const d = [...h.faces()].filter((g) => g._identity() !== a);
      if (d.length !== 1)
        break;
      const m = h.arcCenter, p = h.normal, b = h.radius;
      if (!(b > 0))
        break;
      c.push({ center: [m.x, m.y, m.z], radius: b, normal: Na([p.x, p.y, p.z]) }), l.push(zy(m, b)), u.push(d[0]);
    }
    if (c.length !== 2 || l[0] === l[1] || Math.abs(Jo(c[0].normal, c[1].normal)) < 1 - 1e-9)
      continue;
    let f;
    try {
      f = [0.5, 0.1, 0.25, 0.4, 0.6, 0.75, 0.9].map((h) => {
        const d = s.positionAt(h, h);
        return [d.x, d.y, d.z];
      });
    } catch {
      continue;
    }
    n.set(a, { face: s, id: a, keys: l, others: u, circles: c, samples: f });
  }
  const o = /* @__PURE__ */ new Map();
  for (; ; ) {
    for (let c = !0; c; ) {
      c = !1;
      for (const [l, u] of n)
        u.others.some((f) => f.geomType !== "plane" && !n.has(f._identity())) && (n.delete(l), c = !0);
    }
    const s = /* @__PURE__ */ new Map(), r = (c) => {
      let l = s.get(c) ?? c;
      for (; l !== (s.get(l) ?? l); )
        l = s.get(l);
      return s.set(c, l), l;
    };
    for (const c of n.values()) {
      const l = r(c.keys[0]), u = r(c.keys[1]);
      l !== u && s.set(l, u);
    }
    const i = /* @__PURE__ */ new Map();
    for (const c of n.values()) {
      const l = r(c.keys[0]), u = i.get(l);
      u ? u.push(c) : i.set(l, [c]);
    }
    const a = [];
    o.clear();
    for (const c of i.values()) {
      const l = Dy(c, t);
      if (l)
        for (const [u, f] of l)
          o.set(u, f);
      else
        a.push(...c.map((u) => u.id));
    }
    if (!a.length)
      return o;
    for (const c of a)
      n.delete(c);
  }
}
function Dy(e, t) {
  const n = e[0].circles[0].center, o = e[0].circles[0].normal, s = Math.max(1, ...e.flatMap((b) => b.circles.map((g) => g.radius))), r = (b) => {
    const g = Ps(b, n), y = Jo(g, o);
    return [Math.hypot(g[0] - y * o[0], g[1] - y * o[1], g[2] - y * o[2]), y];
  }, i = t.angleDeg * Math.PI / 180, a = /* @__PURE__ */ new Map();
  for (const b of e) {
    for (const F of b.circles) {
      if (Math.abs(Jo(F.normal, o)) < 1 - 1e-9)
        return;
      const O = Ps(F.center, n), z = Jo(O, o);
      if (Math.hypot(O[0] - z * o[0], O[1] - z * o[1], O[2] - z * o[2]) > 1e-7 * s)
        return;
    }
    const [g, y] = [b.circles[0].radius, Jo(Ps(b.circles[0].center, n), o)], [w, M] = [b.circles[1].radius, Jo(Ps(b.circles[1].center, n), o)], x = 1e-6 * s, $ = b.samples.map(r), [E, v] = $[0];
    let A;
    const S = w - g, I = M - y, N = E - g, k = v - y, C = 2 * (S * k - I * N), P = Math.hypot(S, I);
    if (!(P > x))
      return;
    const _ = Math.abs(C) / P <= 2 * x;
    if (_ || b.face.geomType === "cylinder" || b.face.geomType === "cone") {
      if (!_)
        return;
      for (const [F, O] of $)
        if (Math.abs((F - g) * I - (O - y) * S) / P > x)
          return;
      if (b.face.geomType === "cylinder" && (Math.abs(g - w) > x || Math.abs(b.face.radius - g) > x))
        return;
      A = [[g, y], [w, M]];
    } else {
      const F = S * S + I * I, O = N * N + k * k, z = (k * F - I * O) / C, D = (S * O - N * F) / C, R = g + z, L = y + D, U = Math.hypot(z, D);
      if (!(U > x) || !Number.isFinite(U))
        return;
      for (const [G, H] of $)
        if (Math.abs(Math.hypot(G - R, H - L) - U) > x)
          return;
      const j = (G, H) => Math.atan2(H - L, G - R), X = (G) => (G % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), K = j(g, y);
      let W = X(j(w, M) - K);
      X(j(E, v) - K) > W && (W -= 2 * Math.PI);
      for (const [G, H] of $)
        if ((W > 0 ? X(j(G, H) - K) : X(K - j(G, H))) > Math.abs(W) + 1e-9)
          return;
      const oe = Math.min(i, 2 * Math.acos(Math.max(-1, 1 - t.tolerance / U))), ie = Math.max(1, Math.ceil(Math.abs(W) / oe - 1e-9));
      A = Array.from({ length: ie + 1 }, (G, H) => H === 0 ? [g, y] : H === ie ? [w, M] : [R + U * Math.cos(K + W * H / ie), L + U * Math.sin(K + W * H / ie)]);
    }
    if (A.some(([F]) => !(F > x)))
      return;
    a.set(b.id, A);
  }
  const c = [...a.values()].flat().map(([b]) => b), l = Math.max(8, Math.ceil(360 / t.angleDeg - 1e-9), ...c.map((b) => Math.ceil(Math.PI / Math.max(Math.acos(Math.max(-1, 1 - t.tolerance / b)), 1e-9))));
  if (l > 4096)
    return;
  const u = Math.abs(o[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], f = Na(hs(u, o)), h = hs(o, f), d = Array.from({ length: l }, (b, g) => Math.cos(2 * Math.PI * g / l)), m = Array.from({ length: l }, (b, g) => Math.sin(2 * Math.PI * g / l)), p = /* @__PURE__ */ new Map();
  for (const b of e) {
    const g = a.get(b.id), y = new Float64Array(3 * l * g.length);
    g.forEach(([P, _], F) => {
      for (let O = 0; O < l; O++)
        for (let z = 0; z < 3; z++)
          y[3 * (F * l + O) + z] = n[z] + _ * o[z] + P * (d[O] * f[z] + m[O] * h[z]);
    });
    const w = Math.floor((g.length - 1) / 2), M = w * l, x = M + 1, $ = M + l + 1, E = (P) => [y[3 * P], y[3 * P + 1], y[3 * P + 2]], v = E(M), A = E(x), S = E($), I = [0, 1, 2].map((P) => (v[P] + A[P] + S[P]) / 3);
    let N;
    try {
      N = b.face.normalAt(I);
    } catch {
      return;
    }
    const k = Jo(hs(Ps(A, v), Ps(S, v)), [N.x, N.y, N.z]);
    if (!k)
      return;
    const C = new Uint32Array(6 * l * (g.length - 1));
    for (let P = 0; P + 1 < g.length; P++)
      for (let _ = 0; _ < l; _++) {
        const F = P * l + _, O = P * l + (_ + 1) % l, z = F + l, D = O + l;
        C.set(k > 0 ? [F, O, D, F, D, z] : [F, D, O, F, z, D], 6 * (P * l + _));
      }
    p.set(b.id, { vertices: y, triangles: C });
  }
  return p;
}
const hs = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Na = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return e.map((n) => n / t);
};
function Ly(e, t, n) {
  const o = e._identity(), s = e.normalAt(), r = /* @__PURE__ */ new Set(), i = t.positions;
  let a;
  const c = /* @__PURE__ */ new Set();
  for (const x of e.edges()) {
    const $ = [...x.faces()].filter((v) => v._identity() !== o);
    if ($.length !== 1)
      return;
    const E = $[0];
    if (E.geomType === "plane") {
      if (!(x._isStraight ? x._isStraight() : x.geomType === "line"))
        return;
      const v = x.start, A = x.end, S = t.add(v.x, v.y, v.z), I = t.add(A.x, A.y, A.z);
      a ?? (a = s.x * v.x + s.y * v.y + s.z * v.z), S !== I && r.add(S < I ? `${S},${I}` : `${I},${S}`);
    } else if (c.add(E._identity()), a === void 0) {
      const v = x.start;
      a = s.x * v.x + s.y * v.y + s.z * v.z;
    }
  }
  if (a === void 0)
    return;
  const l = 2e-5 + 1e-9 * Math.abs(a), u = (x) => Math.abs(s.x * i[3 * x] + s.y * i[3 * x + 1] + s.z * i[3 * x + 2] - a) <= l;
  for (const x of c) {
    const $ = n.get(x);
    if (!$)
      return;
    for (const [E, v] of $)
      u(E) && u(v) && r.add(E < v ? `${E},${v}` : `${v},${E}`);
  }
  const f = /* @__PURE__ */ new Map();
  for (const x of r) {
    const [$, E] = x.split(",").map(Number);
    for (const [v, A] of [[$, E], [E, $]]) {
      const S = f.get(v);
      S ? S.push(A) : f.set(v, [A]);
    }
  }
  for (const x of f.values())
    if (x.length !== 2)
      return;
  const h = [], d = /* @__PURE__ */ new Set();
  for (const x of f.keys()) {
    if (d.has(x))
      continue;
    const $ = [x];
    d.add(x);
    let E = x, v = f.get(x)[0];
    for (; v !== x; ) {
      if (d.has(v))
        return;
      $.push(v), d.add(v);
      const [A, S] = f.get(v), I = A === E ? S : A;
      E = v, v = I;
    }
    if ($.length < 3)
      return;
    h.push($);
  }
  const m = Math.abs(s.x) < 0.9 ? [1, 0, 0] : [0, 1, 0], p = [s.x, s.y, s.z], b = Na(hs(m, p)), g = hs(p, b), y = (x) => {
    let $ = 0;
    for (let E = 0, v = x.length - 1; E < x.length; v = E++) {
      const A = x[v], S = x[E], I = i[3 * A] * b[0] + i[3 * A + 1] * b[1] + i[3 * A + 2] * b[2], N = i[3 * A] * g[0] + i[3 * A + 1] * g[1] + i[3 * A + 2] * g[2], k = i[3 * S] * b[0] + i[3 * S + 1] * b[1] + i[3 * S + 2] * b[2], C = i[3 * S] * g[0] + i[3 * S + 1] * g[1] + i[3 * S + 2] * g[2];
      $ += I * C - k * N;
    }
    return Math.abs($);
  }, w = h.map(y), M = w.indexOf(Math.max(...w));
  return [h[M], ...h.filter((x, $) => $ !== M)];
}
const Z = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], fe = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], ce = (e, t) => fe(e, t, -1), Xe = (e, t) => [e[0] * t, e[1] * t, e[2] * t], It = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], yn = (e) => Math.hypot(e[0], e[1], e[2]), ht = (e) => Xe(e, 1 / (yn(e) || 1)), on = Math.PI / 180, Ee = (e) => {
  throw new B("invalid-input", e);
}, zt = /* @__PURE__ */ new WeakMap(), Dc = (e) => zt.get(e);
function qn(e, t) {
  const n = e && zt.get(e);
  return n && e !== t && zt.set(t, n), t;
}
function $u(e, t, n, o, s = 1) {
  const r = zt.get(e);
  if (!r)
    return t;
  const i = (c) => [c[0] * s, c[1] * s], a = (c) => ({ origin: o(c.origin), u: n(c.u), v: n(c.v), n: n(c.n) });
  return zt.set(t, {
    ...r,
    thickness: r.thickness * s,
    regions: r.regions.map((c) => ({ ...c, frame: a(c.frame), flat: { ...c.flat, o: i(c.flat.o) } })),
    bends: r.bends.map((c) => ({ ...c, radius: c.radius * s, allowance: c.allowance * s, axis: o(c.axis), along: n(c.along), start: n(c.start), out: n(c.out), strip: { ...c.strip, o: i(c.strip.o), from: c.strip.from * s, to: c.strip.to * s } }))
  }), t;
}
function By(e, t) {
  const n = zt.get(e)?.bends.find((o) => o.feature === t);
  return n && { radius: n.radius, kFactor: n.kFactor, kSource: n.din ? "din6935" : "feature", allowance: n.allowance, ...n.position ? { bendPosition: n.position, cutBack: n.cutBack ?? 0 } : {} };
}
const ei = (e, t, n) => [e.o[0] + t * e.u[0] + n * e.v[0], e.o[1] + t * e.u[1] + n * e.v[1]], Ws = (e, t, n) => [t * e.u[0] + n * e.v[0], t * e.u[1] + n * e.v[1]], qs = (e, t) => {
  const n = ce(t, e.origin);
  return [Z(n, e.u), Z(n, e.v)];
}, Lc = (e, t, n) => fe(fe(e.origin, e.u, t), e.v, n), Vo = (e) => zt.get(e) ?? Ee(T("This body is not sheet metal. Make a sheet of a flat plate first (sheetmetal plate).")), En = (e, t, n) => Math.abs(e - t) <= 1e-6 * Math.max(1, n);
function Uy(e, t, n) {
  const o = () => Ee(T("A sheet is a flat plate of one thickness: extrude a closed sketch, and round or bevel its edges after bending."));
  if (e.solidCount(t) !== 1)
    return Ee(T("A sheet is one piece; this body has several."));
  const { faces: s } = e.topology(t), r = s.filter((g) => g.surface === "plane").sort((g, y) => y.area - g.area)[0];
  if (!r)
    return o();
  const i = s.filter((g) => g.surface === "plane" && Z(g.normal, r.normal) < -1 + 1e-9 && En(g.area, r.area, r.area)).sort((g, y) => Z(ce(r.point, y.point), r.normal) - Z(ce(r.point, g.point), r.normal))[0], a = i ? Z(ce(r.point, i.point), r.normal) : 0;
  if (!i || !(a > 0) || !En(e.volume(t), a * r.area, a * r.area))
    return o();
  const c = [0, 1, 2].reduce((g, y) => Math.abs(r.normal[y]) > Math.abs(r.normal[g]) + 1e-9 ? y : g, 0), l = r.normal[c] > 0 ? r : i, u = l === r ? i : r, f = ht(l.normal);
  if (!l.name || !u.name)
    return o();
  const h = c === 0 ? [0, 1, 0] : [1, 0, 0], d = ht(fe(h, f, -Z(h, f))), m = c === 2 ? [0, 1, 0] : [0, 0, 1], p = ht(fe(fe(m, f, -Z(m, f)), d, -Z(m, d))), b = e.nameFaces(t, s.map(() => null));
  return zt.set(b, { thickness: a, radius: n.size, kFactor: n.kFactor ?? Th, regions: [{ feature: "", a: l.name, b: u.name, frame: { origin: Xe(f, Z(f, l.point)), u: d, v: p, n: f }, flat: { o: [0, 0], u: [1, 0], v: [0, 1] } }], bends: [] }), b;
}
function Ul(e, t, n, o) {
  const s = n.radius ?? t.radius, r = n.kFactor ?? t.kFactor, { thickness: i } = t;
  s >= yc || Ee(T`The inside radius of a bend must be at least ${yc} mm.`);
  const a = r === "din6935" ? (e.sheetMetal.bendAllowance(90, { radius: s, thickness: i, kFactor: "din6935" }) / (90 * on) - s) / i : r;
  return { angle: o, radius: s, kFactor: a, din: r === "din6935", allowance: o * on * (s + a * i) };
}
const Oe = (e) => String(Number(e.toFixed(3)));
function jl(e, t) {
  const n = e instanceof Error ? e.message : String(e);
  if (/not cut free/i.test(n))
    return Ee(T`Beside this bend the sheet stands still, so it would tear. Cut a slot at both ends of the bend first, from the edge to at least ${Oe(t / 2)} mm past the bend line, or bend along a whole side.`);
  if (/does not cross the sheet/i.test(n))
    return Ee(T("The bend line does not cross the sheet."));
  if (/does not cut the sheet in two/i.test(n))
    return Ee(T`The bend does not divide the sheet in two. Keep the line at least ${Oe(t / 2)} mm away from edges along it, and let it cross the whole sheet.`);
  if (/holds more than the sheet/i.test(n))
    return Ee(T("Another bend or flange stands where this bend would be. Move the bend line."));
  throw e;
}
const Gl = (e, t, n) => {
  const o = e.bbox(t), s = e.bbox(n);
  if ([0, 1, 2].some((i) => o.max[i] <= s.min[i] || s.max[i] <= o.min[i]))
    return 0;
  const r = e.intersect(t, n);
  return Math.abs(e.volume(r));
};
function xt(e, t, { u: n, v: o }, s) {
  const r = It(n, o), i = [[n[0], o[0], r[0]], [n[1], o[1], r[1]], [n[2], o[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.max(-1, Math.min(1, (a - 1) / 2)), l = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]], u = yn(l) / 2;
  let f = t;
  if (u > 1e-12)
    f = e.rotate(f, ht(l), Math.atan2(u, c) / on);
  else if (c < 0) {
    const h = [0, 1, 2].reduce((m, p) => i[p][p] > i[m][m] ? p : m, 0), d = [0, 1, 2].map((m) => (i[m][h] + (h === m ? 1 : 0)) / 2);
    f = e.rotate(f, ht(d), 180);
  }
  return e.translate(f, [s[0], s[1], s[2]]);
}
function jy(e, t, n) {
  const o = Sn(e, t, { tolerance: 0.02, angleDeg: 10, faces: !0 });
  if (!o?.faceOf)
    return !1;
  const s = [[], []];
  for (let i = 0; i < o.faceOf.length; i++) {
    const a = n(o.faceOf[i]);
    if (a === void 0)
      continue;
    const c = [0, 1, 2].map((l) => {
      const u = 3 * o.indices[3 * i + l];
      return [o.positions[u], o.positions[u + 1], o.positions[u + 2]];
    });
    s[a].push({ p: c, min: [0, 1, 2].map((l) => Math.min(c[0][l], c[1][l], c[2][l])), max: [0, 1, 2].map((l) => Math.max(c[0][l], c[1][l], c[2][l])) });
  }
  const r = (i, a) => {
    const [c, l, u] = a.p, f = It(ce(l, c), ce(u, c)), h = yn(f);
    if (h < 1e-12)
      return !1;
    const d = i.p.map((m) => Z(ce(m, c), f) / h);
    return [0, 1, 2].some((m) => {
      const p = (m + 1) % 3, b = d[m], g = d[p];
      if (!(b > 1e-5 && g < -1e-5 || b < -1e-5 && g > 1e-5))
        return !1;
      const y = fe(i.p[m], ce(i.p[p], i.p[m]), b / (b - g));
      return [[c, l], [l, u], [u, c]].every(([w, M]) => Z(It(ce(M, w), ce(y, w)), f) >= 0);
    });
  };
  return s[0].some((i) => s[1].some((a) => [0, 1, 2].every((c) => i.min[c] < a.max[c] && a.min[c] < i.max[c]) && (r(i, a) || r(a, i))));
}
const zd = (e, t, n) => e.name === t.name && e.surface === t.surface && En(e.area, t.area, e.area) && (e.surface !== "plane" ? En(e.radius ?? 0, t.radius ?? 0, n) : Z(e.normal, t.normal) > 1 - 1e-9 && Math.abs(Z(ce(e.point, t.point), e.normal)) < 1e-6 * Math.max(1, n)), Ys = (e) => e.edges.reduce((t, n) => n.points.reduce((o, s) => Math.max(o, Math.abs(s[0]), Math.abs(s[1]), Math.abs(s[2])), t), 1);
function _a(e, t, n, o, s) {
  const r = n.faces.filter((i, a) => !Zn(s[a] ?? i.name)).sort((i, a) => i.point[0] - a.point[0] || i.point[1] - a.point[1] || i.point[2] - a.point[2]);
  return r.forEach((i, a) => {
    s[i.index] = qt(o, `w${a}.${r.length}`);
  }), e.nameFaces(t, s);
}
function Eu(e, t, n) {
  const o = t.edges[n], s = o.faces.map((l) => t.faces[l].name), r = e.regions.findIndex((l) => s.includes(l.a) || s.includes(l.b)), i = e.regions[r], a = i && o.faces.find((l) => [i.a, i.b].includes(t.faces[l].name)), c = o.faces.find((l) => l !== a);
  return !i || a === void 0 || c === void 0 || o.curve !== "line" || Math.abs(Z(t.faces[c].normal, t.faces[a].normal)) > 1e-6 || t.faces[c].surface !== "plane" ? Ee(T("A flange stands on a straight edge between a flat side of the sheet and its rim. Choose such an edge.")) : { p: o.points[0], q: o.points.at(-1), region: r, top: t.faces[a].name === i.a };
}
function ds(e, t, n, o = [0, 0, 0]) {
  const s = ht(ce(n.q, n.p)), r = fe(n.p, o), i = n.top ? t.regions[n.region].a : t.regions[n.region].b, a = (c) => yn(It(ce(c, r), s)) < 1e-5 * Math.max(1, yn(r));
  return e.edges.flatMap((c) => c.curve === "line" && c.faces.some((l) => e.faces[l].name === i && e.faces[l].surface === "plane") && a(c.points[0]) && a(c.points.at(-1)) ? [{ index: c.index, p: c.points[0], q: c.points.at(-1) }] : []);
}
function Gy(e, t) {
  const n = [], o = [], s = (i) => o[i] === i ? i : o[i] = s(o[i]), r = (i) => {
    const a = n.findIndex((c) => yn(ce(c, i)) < 1e-6 * Math.max(1, yn(i)));
    return a >= 0 ? a : (n.push(i), o.push(n.length - 1), n.length - 1);
  };
  for (const i of e.edges)
    i.faces.includes(t) && (o[s(r(i.points[0]))] = s(r(i.points.at(-1))));
  return new Set(o.map((i, a) => s(a))).size;
}
function Rd(e, t, n, o, s, r, i) {
  const a = Vo(n), c = e.topology(n), l = 4 * Ys(c), u = ht(ce(s.q, s.p)), f = It(r, u), h = (_) => Z(ce(_, s.p), r), d = Xe(fe(s.p, s.q), 0.5), m = s.top ? a.regions[s.region].a : a.regions[s.region].b, p = (_, F) => xt(e, e.translate(e.extrude(e.profile.polygon([[[_[0], _[1]], [F[0], _[1]], [F[0], F[1]], [_[0], F[1]]]]), F[2] - _[2]), [0, 0, _[2]]), { u: r, v: u, origin: fe(s.p, [0, 0, 0]) }, s.p), b = e.components(e.intersect(n, p([-i, -l, -l], [1, l, l]))), g = b.find((_) => ds(e.topology(_), a, s).some((F) => Z(ce(F.p, d), u) * Z(ce(F.q, d), u) <= 0));
  if (!g)
    throw new B("kernel-failure", T("The sheet could not be cut back for this bend. The model was not changed."));
  const y = e.topology(g), w = y.edges.flatMap((_) => _.points), M = new Set(y.faces.map((_) => _.name)), x = () => Ee(T`The outside size can only stay if the sheet is cut back by ${Oe(i)} mm for this bend, and there is not that much sheet here. Bend it at the edge (position edge), or use a smaller radius or angle.`);
  for (const _ of a.bends)
    if ((M.has(_.inner) || M.has(_.outer)) && Math.abs(Z(_.along, r)) < 1 - 1e-7)
      return Math.abs(Z(_.along, r)) < 1e-7 ? Ee(T`The outside size can only stay if the sheet is cut back by ${Oe(i)} mm, and the bend of ${t.nodes[_.feature]?.name ?? _.feature} lies there. Bend it at the edge (position edge), or use a smaller radius or angle.`) : Ee(T`This flange meets ${t.nodes[_.feature]?.name ?? _.feature} at a corner that is not square. There the outside size cannot be kept yet. At corners under 90° both can bend at the edge (position edge); at wider ones flanges side by side are not possible yet.`);
  if (w.some((_) => h(_) > 1e-5))
    return Ee(T`Beside this bend the sheet stands still, so it would tear. Cut a slot at both ends of the bend first, from the edge to at least ${Oe(i)} mm past where the bend starts, or bend along a whole side.`);
  const $ = (_) => {
    const F = _.map((O) => O.name?.split("/").pop().split(":")[0]).map((O) => O && t.nodes[O]).find((O) => O && O.kind === "exact-feature");
    return Ee(T`${F ? F.name : T("A hole")} lies where this flange bends, because the outside size stays and the sheet is cut back by ${Oe(i)} mm. Move it, or bend at the edge (position edge).`);
  }, E = y.faces.filter((_) => Hy(t, _.name) === "cutout"), v = b.length === 1 ? p([-i, Math.min(...w.map((_) => Z(ce(_, s.p), u))) - 1, Math.min(...w.map((_) => Z(ce(_, s.p), f))) - 1], [1, Math.max(...w.map((_) => Z(ce(_, s.p), u))) + 1, Math.max(...w.map((_) => Z(ce(_, s.p), f))) + 1]) : g;
  if (ds(y, a, s).length > 1 || y.faces.some((_) => _.name === m && _.surface === "plane" && Gy(y, _.index) > 1))
    return $(E);
  let A;
  try {
    A = e.subtract(n, v);
  } catch {
    return x();
  }
  if (!(e.volume(A) > 1e-6) || e.solidCount(A) !== 1)
    return x();
  const S = e.topology(A), I = ds(S, a, s, Xe(r, -i));
  if (!I.length)
    return x();
  if (I.length > 1)
    return $(E);
  const N = (_, F) => new Set(_.edges.filter((O) => O.faces.includes(F)).flatMap((O) => O.faces).filter((O) => O !== F).map((O) => _.faces[O].name)), k = (_, F) => _.faces.filter((O) => O.surface === "plane" && Z(O.normal, r) > 1 - 1e-7 && Math.abs(h(O.point) - F) < 1e-5), C = k(c, 0).map((_) => ({ name: _.name, next: N(c, _.index) })), P = S.faces.map(() => null);
  for (const _ of k(S, -i)) {
    const F = N(S, _.index);
    let O = null, z = 0;
    for (const D of C) {
      const R = [...D.next].filter((L) => L && F.has(L)).length;
      R > z && (z = R, O = D.name);
    }
    O && (P[_.index] = O);
  }
  return qn(n, _a(e, A, S, o, P));
}
function Vy(e, t) {
  const n = Ud(e, e.nodes[t]?.source ?? ""), o = n.map((c) => e.nodes[c]);
  let s = -1;
  o.forEach((c, l) => {
    c?.kind === "exact-feature" && Xy(c.operation) && (s = l);
  });
  const r = (c) => c?.kind === "exact-feature" && (c.operation === "fillet" || c.operation === "chamfer") || c?.kind === "boolean" && c.operation === "subtract", i = s < 0 ? [] : o.slice(s + 1), a = [...i].reverse().find((c) => c && !r(c)) ?? i[0];
  a && Ee(T`${a.name} broke the sheet: after it the body is no longer one sheet of one thickness. Cut sheet metal with Cut-out (sheetmetal cut), straight through a flat part of the sheet, then ${e.nodes[t]?.name ?? t} can follow.`);
}
const Xy = (e) => e === "sheet" || e === "flange" || e === "bend" || e === "cutout", Hy = (e, t) => {
  const n = t ? e.nodes[t.split("/").pop().split(":")[0]] : void 0;
  return n?.kind === "exact-feature" ? n.operation : void 0;
};
function Ky(e, t, n, o, s, r, i) {
  const a = Vo(n), { thickness: c } = a, l = s.angle, u = Ul(e, a, s, l), { radius: f, allowance: h } = u, d = a.regions[r.region], m = (f + c) * Math.tan(l * on / 2), p = s.size;
  if (p <= m + 1e-6 && Ee(T`This flange must be longer than ${Oe(m)} mm: that much of its length is the bend itself (radius ${Oe(f)}, thickness ${Oe(c)}, ${Oe(l)}°).`), s.inset)
    return Ld(e, t, n, o, s, r, i, { steps: [{ arc: l, r: f }, { line: p - m }], reach: s.bendPosition === "inward" ? m : 0, kind: "flange", inset: s.inset, ...s.relief ? { relief: s.relief } : {}, setback: m });
  const b = () => Ee(T("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), g = e.topology(n), [y, ...w] = ds(g, a, r).filter((me) => [me.p, me.q].every((vt) => Z(ce(vt, r.p), ce(vt, r.q)) < 1e-6));
  if (!y || w.length)
    return b();
  const M = ht(g.edges[y.index].faces.map((me) => g.faces[me]).find((me) => me.name !== d.a && me.name !== d.b).normal), x = s.bendPosition === "inward", $ = x ? Rd(e, t, n, o, { ...r, p: y.p, q: y.q }, M, m) : n, E = x ? e.topology($) : g, v = x ? ds(E, a, { ...r, p: y.p, q: y.q }, Xe(M, -m))[0] : y;
  if (!v)
    return b();
  const A = v.index;
  let [S, I] = [v.p, v.q];
  const N = ht(ce(I, S)), k = Z(N, d.frame.u), C = Z(N, d.frame.v);
  (Math.abs(k) > 1e-9 ? k < 0 : C < 0) && ([S, I] = [I, S]);
  const P = ht(ce(I, S)), _ = yn(ce(I, S)), F = r.top ? d.frame.n : Xe(d.frame.n, -1), O = Z(ce(S, d.frame.origin), P), z = Math.cos(l * on), D = Math.sin(l * on), R = fe(Xe(M, z), F, D), L = fe(Xe(F, z), M, -D), U = fe(S, F, f), j = fe(U, L, -(r.top ? f : f + c)), X = { origin: fe(j, R, -m), u: P, v: R, n: r.top ? L : Xe(L, -1) }, K = { ...X, origin: fe(X.origin, P, -O) }, W = Math.min(1e-3, c / 100), oe = e.translate(e.extrude(e.profile.polygon([[[W, m + W], [_ - W, m + W], [_ - W, p - W], [W, p - W]]]), c - 2 * W), [0, 0, W]), ie = Z(It(X.u, X.v), X.n) > 0 ? Xe(X.n, -c) : [0, 0, 0];
  p - m > 2 * W && _ > 2 * W && Gl(e, xt(e, oe, X, fe(X.origin, ie)), $) > 1e-6 && Ee(T("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  let G;
  try {
    G = e.sheetMetal.flange($, [A], p, { radius: f, angle: l, kFactor: u.kFactor });
  } catch (me) {
    return /holds more than the sheet/i.test(me instanceof Error ? me.message : "") ? Ee(T("Another bend or flange reaches beside this edge. At a corner wider than 90° leave a gap between the two flanges: an inset of at least 0.05 mm at that end (--inset).")) : jl(me, h);
  }
  const H = e.volume(G) - e.volume($), te = _ * c * (p - m + l * on * (f + c / 2));
  if (Math.abs(H - te) > 1e-5 * te)
    throw new B("kernel-failure", T`The exact kernel built a flange of ${Oe(H)} mm³ instead of ${Oe(te)} mm³. The model was not changed.`);
  const Q = e.topology(G), ae = Ys(Q), be = qt(o, `fbi${i}`), Te = qt(o, `fbo${i}`), Ye = Q.faces.map((me) => {
    if (E.faces.some((re) => zd(re, me, ae)))
      return null;
    const vt = (re) => qt(o, re + i), Nt = (re, Le) => me.surface === "plane" && Z(me.normal, re) > 1 - 1e-7 && Math.abs(Z(ce(me.point, Le), re)) < 1e-5 * ae;
    if (me.surface === "cylinder")
      return En(me.radius ?? 0, f, ae) ? be : En(me.radius ?? 0, f + c, ae) ? Te : null;
    const pt = fe(U, L, -f);
    if (Nt(L, pt))
      return vt("fi");
    if (Nt(Xe(L, -1), fe(U, L, -(f + c))))
      return vt("fo");
    if (Nt(R, fe(K.origin, R, p)))
      return vt("fe");
    const nt = Nt(Xe(P, -1), S) ? "s" : Nt(P, I) ? "z" : void 0, Y = Q.edges.filter((re) => re.faces.includes(me.index)).flatMap((re) => re.faces).map((re) => Q.faces[re]).filter((re) => re.surface === "cylinder");
    return nt ? vt([f, f + c].every((re) => Y.some((Le) => En(Le.radius ?? 0, re, ae))) ? `fb${nt}` : `f${nt}`) : null;
  }), Ve = _a(e, G, Q, o, Ye), ee = d.flat, ne = qs(d.frame, S), ye = ei(ee, ne[0], ne[1]), he = Ws(ee, Z(P, d.frame.u), Z(P, d.frame.v)), Ie = Ws(ee, Z(M, d.frame.u), Z(M, d.frame.v)), je = h - m, ue = qt(o, `fi${i}`), tt = qt(o, `fo${i}`);
  return zt.set(Ve, {
    ...a,
    regions: [...a.regions, { feature: o, a: r.top ? ue : tt, b: r.top ? tt : ue, frame: K, flat: { o: [ye[0] + Ie[0] * je - he[0] * O, ye[1] + Ie[1] * je - he[1] * O], u: he, v: Ie } }],
    bends: [...a.bends, { feature: o, inner: be, outer: Te, ...u, position: s.bendPosition, cutBack: s.bendPosition === "inward" ? m : 0, axis: U, along: P, start: Xe(F, -1), out: M, from: r.region, to: a.regions.length, strip: { o: ye, u: he, v: Ie, from: 0, to: _ }, up: r.top }]
  }), Ve;
}
const Bc = (e, t) => [e[0] * Math.cos(t) - e[1] * Math.sin(t), e[0] * Math.sin(t) + e[1] * Math.cos(t)];
function Vl(e, t) {
  let n = [0, 0], o = [1, 0];
  const s = [];
  for (const r of e) {
    const i = [-o[1], o[0]];
    if ("line" in r) {
      s.push({ start: n, d: o, left: i, line: r.line }), n = [n[0] + o[0] * r.line, n[1] + o[1] * r.line];
      continue;
    }
    const a = r.arc > 0, c = a ? r.r : r.r + t, l = a ? [n[0] + i[0] * c, n[1] + i[1] * c] : [n[0] - i[0] * c, n[1] - i[1] * c], u = r.arc * on;
    s.push({ start: n, d: o, left: i, arc: { center: l, sweep: u, r: r.r, ref: c } });
    const f = Bc([n[0] - l[0], n[1] - l[1]], u);
    n = [l[0] + f[0], l[1] + f[1]], o = Bc(o, u);
  }
  return { pieces: s, end: n, d: o };
}
function Xl(e, { pieces: t }, n) {
  const o = [], s = [];
  let r = [0, -n];
  const i = [r];
  for (const c of t) {
    if (c.line !== void 0) {
      const m = [c.start[0] + c.d[0] * c.line, c.start[1] + c.d[1] * c.line];
      o.push({ kind: "line", to: [m[0], m[1]] }), r = [r[0] + c.d[0] * c.line, r[1] + c.d[1] * c.line], i.push(r), s.push({ kind: "line", to: [0, 0] });
      continue;
    }
    const { center: l, sweep: u, ref: f } = c.arc, h = (m, p) => {
      const b = Bc([m[0] - l[0], m[1] - l[1]], u * p);
      return [l[0] + b[0], l[1] + b[1]];
    };
    o.push({ kind: "arc", via: h(c.start, 0.5), to: h(c.start, 1) });
    const d = r;
    r = h(d, 1), i.push(r), s.push({ kind: "arc", via: h(d, 0.5), to: [0, 0] });
  }
  const a = [...o, { kind: "line", to: [i.at(-1)[0], i.at(-1)[1]] }];
  for (let c = s.length - 1; c >= 0; c--) {
    const l = i[c], u = s[c];
    a.push(u.kind === "arc" ? { kind: "arc", via: u.via, to: [l[0], l[1]] } : { kind: "line", to: [l[0], l[1]] });
  }
  return a.push({ kind: "line", to: [0, 0] }), e.profile.path([0, 0], a);
}
function Wy(e, t) {
  const { hem: n, size: o, gap: s = 0, angle: r = 180 } = e;
  if (n === "single" || n === "double") {
    const d = s / 2, m = d + t, p = n === "single" ? o - m : o - 2 * m;
    return p > 1e-6 || Ee(n === "single" ? T`This hem must be longer than ${Oe(m)} mm: that much of its length is the fold (gap ${Oe(s)}, thickness ${Oe(t)}).` : T`This double hem must be longer than ${Oe(2 * m)} mm: that much of its length are its two folds (gap ${Oe(s)}, thickness ${Oe(t)}).`), { steps: n === "single" ? [{ arc: 180, r: d }, { line: p }] : [{ arc: 180, r: d }, { line: p }, { arc: -180, r: d }, { line: p + m }], reach: m };
  }
  const i = o, a = i + t;
  if (n === "rolled")
    return { steps: [{ arc: r, r: i }], reach: a };
  const c = r * on, l = i - i * Math.cos(c), u = i - (i + t) * Math.cos(c), f = Math.min(l, u), h = (f - s) / -Math.sin(c);
  return s < 1e-3 && Ee(T("A teardrop hem needs a gap between its end and the sheet, at least 0.001 mm: touching, it would not be one solid.")), h > 1e-6 || Ee(T`At ${Oe(r)}° the end of this teardrop hem is closer than ${Oe(s)} mm to the sheet already. Turn it less or make the gap smaller.`), { steps: [{ arc: r, r: i }, { line: h }], reach: a };
}
function qy(e, t, n, o, s, r, i) {
  const { steps: a, reach: c } = Wy(s, Vo(n).thickness);
  return Ld(e, t, n, o, s, r, i, { steps: a, reach: c, kind: "hem" });
}
function Yy(e, t, n, o, s) {
  s.kind === "round" && Ee(T("A corner relief is rectangular or tear: a round one would have to be wrapped onto the bends, and the exact kernel cannot cut that so that the part still lays flat."));
  const r = Vo(n), { thickness: i } = r, a = r.bends.filter((d) => d.feature === o), c = s.kind === "tear" ? Dd / 2 : s.size < 0 ? i : s.size;
  let l = n, u = 0;
  const f = /* @__PURE__ */ new Set(), h = Math.min(0.01, i / 50);
  for (const d of a)
    for (const m of r.bends) {
      if (d === m || d.from !== m.from)
        continue;
      const p = [r.bends.indexOf(d), r.bends.indexOf(m)].sort().join();
      if (f.has(p) || (f.add(p), Math.abs(Z(d.along, m.along)) > 1 - 1e-6))
        continue;
      const { frame: b } = r.regions[d.from], g = (j) => fe(j.axis, j.start, j.radius), y = qs(b, g(d)), w = qs(b, g(m)), M = [Z(d.along, b.u), Z(d.along, b.v)], x = [Z(m.along, b.u), Z(m.along, b.v)], $ = M[0] * x[1] - M[1] * x[0];
      if (Math.abs($) < 1e-9)
        continue;
      const E = ((w[0] - y[0]) * x[1] - (w[1] - y[1]) * x[0]) / $, v = [y[0] + M[0] * E, y[1] + M[1] * E], A = (j) => Z(ce(Lc(b, v[0], v[1]), j.axis), j.along), S = (j) => Math.min(Math.abs(A(j) - j.strip.from), Math.abs(A(j) - j.strip.to)) <= c + 2 * (Math.max(d.radius, m.radius) + i) + 1e-6;
      if (!S(d) || !S(m))
        continue;
      const I = [], N = (j) => {
        const X = [Z(j.out, b.u), Z(j.out, b.v)];
        return [-X[0], -X[1]];
      }, k = N(m), C = N(d), P = [M[0] * (Z(k, M) >= 0 ? 1 : -1), M[1] * (Z(k, M) >= 0 ? 1 : -1)], _ = [x[0] * (Z(C, x) >= 0 ? 1 : -1), x[1] * (Z(C, x) >= 0 ? 1 : -1)], F = v, O = c, z = [F, [F[0] + P[0] * O, F[1] + P[1] * O], [F[0] + (P[0] + _[0]) * O, F[1] + (P[1] + _[1]) * O], [F[0] + _[0] * O, F[1] + _[1] * O]], D = Z(It(b.u, b.v), b.n) > 0, R = i + 2 * h;
      I.push(xt(e, e.translate(e.extrude(e.profile.polygon([z.map((j) => [j[0], j[1]])]), R), [0, 0, D ? -i - h : -h]), b, b.origin));
      for (const [j, X] of [[d, P], [m, _]]) {
        const K = j.angle, W = Xe(j.start, -1), oe = j.out, ie = It(oe, W), G = A(j), H = Math.sign(X[0] * Z(j.along, b.u) + X[1] * Z(j.along, b.v)) || 1, te = G, Q = G + H * c, ae = Math.min(0.5, K / 10), be = e.extrude(Xl(e, Vl([{ arc: K + ae, r: j.radius - h }], i + 2 * h), i + 2 * h), c), Te = fe(fe(j.axis, j.start, j.radius - h), j.along, Z(ie, j.along) > 0 ? Math.min(te, Q) : Math.max(te, Q));
        I.push(e.rotate(xt(e, be, { u: oe, v: W }, Te), [j.along[0], j.along[1], j.along[2]], -ae * (Z(It(j.start, j.out), j.along) > 0 ? 1 : -1), [j.axis[0], j.axis[1], j.axis[2]]));
      }
      const L = e.volume(l), U = e.subtract(l, ...I);
      e.solidCount(U) !== 1 && Ee(T("This corner relief would cut the sheet apart. Make it smaller.")), L - e.volume(U) > 1e-9 && (l = qn(n, U), u++);
    }
  return u || Ee(T("There is no corner here where this flange meets another: a corner relief needs two bends whose lines meet at their ends.")), l;
}
const Dd = 0.1;
function Ld(e, t, n, o, s, r, i, a) {
  const c = Vo(n), { thickness: l } = c, u = c.regions[r.region], { steps: f, reach: h, kind: d } = a, m = d === "hem", p = () => Ee(m ? T("An earlier hem of this feature took an edge away. Give the edges to separate hem features.") : T("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), b = e.topology(n), [g, ...y] = ds(b, c, r).filter((ee) => [ee.p, ee.q].every((ne) => Z(ce(ne, r.p), ce(ne, r.q)) < 1e-6));
  if (!g || y.length)
    return p();
  const w = ht(b.edges[g.index].faces.map((ee) => b.faces[ee]).find((ee) => ee.name !== u.a && ee.name !== u.b).normal);
  let M, x, $;
  const E = (ee, ne) => {
    const ye = ht(ce(ne, ee)), he = Z(ye, u.frame.u), Ie = Z(ye, u.frame.v);
    return (Math.abs(he) > 1e-9 ? he < 0 : Ie < 0) ? [ne, ee] : [ee, ne];
  }, [v, A] = a.inset ?? [0, 0];
  if (a.inset) {
    [x, $] = E(g.p, g.q);
    const ee = yn(ce($, x));
    if (ee - v - A > 1e-3 || Ee(T`This edge is ${Oe(ee)} mm long: there is nothing left of it between the two insets.`), M = n, h > 0) {
      const ne = a.relief ?? { kind: "rectangular", width: -1, depth: -1 }, ye = ne.kind === "tear" ? Dd : ne.width < 0 ? l : ne.width, he = ne.kind === "tear" ? 0 : ne.depth < 0 ? l : ne.depth, Ie = v > 1e-9 ? v - ye : -1, je = ee - A + (A > 1e-9 ? ye : 1), ue = [e.profile.polygon([[[-h, Ie], [1, Ie], [1, je], [-h, je]]])];
      for (const [Nt, pt, nt] of [[v, v - ye, v], [A, ee - A, ee - A + ye]])
        Nt <= 1e-9 || he <= 0 || (ne.kind === "round" && he > ye / 2 ? ue.push(e.profile.polygon([[[-(h + he - ye / 2), pt], [-h, pt], [-h, nt], [-(h + he - ye / 2), nt]]]), e.profile.translate(e.profile.circle(ye / 2), [-(h + he - ye / 2), (pt + nt) / 2])) : ue.push(e.profile.polygon([[[-(h + he), pt], [-h, pt], [-h, nt], [-(h + he), nt]]])));
      const tt = 4 * Ys(b), me = xt(e, e.translate(e.extrude(e.profile.union(ue[0], ...ue.slice(1)), 2 * tt), [0, 0, -tt]), { u: w, v: ht(ce($, x)) }, x), vt = e.subtract(n, me);
      e.solidCount(vt) !== 1 && Ee(T("The notch for this flange and its reliefs would cut the sheet apart. Make the reliefs smaller, or the insets larger.")), M = qn(n, vt);
    }
    x = fe(x, w, -h), $ = fe($, w, -h);
  } else {
    M = h > 0 ? Rd(e, t, n, o, { ...r, p: g.p, q: g.q }, w, h) : n;
    const ee = h > 0 ? ds(e.topology(M), c, { ...r, p: g.p, q: g.q }, Xe(w, -h))[0] : g;
    if (!ee)
      return p();
    [x, $] = E(ee.p, ee.q);
  }
  const S = e.topology(M), I = ht(ce($, x)), N = yn(ce($, x)), k = N - v - A, C = r.top ? u.frame.n : Xe(u.frame.n, -1), P = Z(ce(x, u.frame.origin), I), _ = Vl(f, l), F = (ee, ne, ye = 0) => fe(fe(fe(x, w, ee), C, ne), I, ye), O = (ee) => fe(Xe(w, ee[0]), C, ee[1]);
  let z;
  try {
    z = e.extrude(Xl(e, _, l), k);
  } catch {
    return Ee(m ? T("This hem turns so far that it runs into itself. Turn it less, or make it larger.") : T("This flange could not be built. Make it longer, or bend it less."));
  }
  const D = It(w, C);
  z = xt(e, z, { u: w, v: C }, Z(D, I) > 0 ? fe(x, I, v) : fe($, I, -A)), Gl(e, z, M) > 1e-6 && Ee(m ? T("This hem would run into another part of the sheet. Make it smaller, or turn it less.") : T("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  const R = e.union(M, z), L = _.pieces.reduce((ee, ne) => ee + (ne.line ?? Math.abs(ne.arc.sweep) * (ne.arc.r + l / 2)), 0), U = e.volume(R) - e.volume(M), j = k * l * L;
  if (e.solidCount(R) !== 1 || Math.abs(U - j) > 1e-5 * j)
    throw new B("kernel-failure", m ? T`The exact kernel built a hem of ${Oe(U)} mm³ instead of ${Oe(j)} mm³. The model was not changed.` : T`The exact kernel built a flange of ${Oe(U)} mm³ instead of ${Oe(j)} mm³. The model was not changed.`);
  const X = e.topology(R), K = Ys(X), W = (ee) => qt(o, `${ee}${i}`), oe = (ee, ne) => m ? qt(o, `h${ee}${i}.${ne}`) : qt(o, `${ee === "r" ? "fi" : ee === "o" ? "fo" : ee === "bi" ? "fbi" : "fbo"}${i}`), ie = Ws(u.flat, Z(w, u.frame.u), Z(w, u.frame.v)), G = Ws(u.flat, Z(I, u.frame.u), Z(I, u.frame.v)), H = qs(u.frame, x), te = ei(u.flat, H[0], H[1]), Q = [], ae = [];
  let be = 0, Te = r.region;
  const Ye = X.faces.map((ee) => {
    if (S.faces.some((he) => zd(he, ee, K)))
      return null;
    for (const [he, Ie] of _.pieces.entries()) {
      if (Ie.arc && ee.surface === "cylinder" && ee.axis && Math.abs(Z(ht(ee.axis.direction), I)) > 1 - 1e-9 && yn(It(ce(ee.axis.origin, F(...Ie.arc.center)), I)) < 1e-5 * K) {
        if (En(ee.radius ?? 0, Ie.arc.r, K))
          return oe("bi", he);
        if (En(ee.radius ?? 0, Ie.arc.r + l, K))
          return oe("bo", he);
      }
      if (Ie.line !== void 0 && ee.surface === "plane") {
        const je = O(Ie.left), ue = F(...Ie.start), tt = Z(ce(ee.point, ue), O(Ie.d));
        if (tt < -1e-6 * K || tt > Ie.line + 1e-6 * K)
          continue;
        if (Z(ee.normal, je) > 1 - 1e-7 && Math.abs(Z(ce(ee.point, ue), je)) < 1e-5 * K)
          return oe("r", he);
        if (Z(ee.normal, je) < -1 + 1e-7 && Math.abs(Z(ce(ee.point, fe(ue, je, -l)), je)) < 1e-5 * K)
          return oe("o", he);
      }
    }
    const ne = _.d, ye = F(..._.end);
    return ee.surface === "plane" && Z(ee.normal, O(ne)) > 1 - 1e-7 && Math.abs(Z(ce(ee.point, ye), O(ne))) < 1e-5 * K ? W(m ? "he" : "fe") : null;
  }), Ve = _a(e, R, X, o, Ye);
  for (const [ee, ne] of _.pieces.entries()) {
    if (ne.line !== void 0) {
      const nt = !m && !Q.length ? a.setback ?? 0 : 0, Y = O(ne.left), re = F(...ne.start), Le = r.top ? re : fe(re, Y, -l), $o = O(ne.d), or = r.top ? Y : Xe(Y, -1), ti = [te[0] + ie[0] * (be - nt) - G[0] * P, te[1] + ie[1] * (be - nt) - G[1] * P];
      Q.push({ feature: o, a: r.top ? oe("r", ee) : oe("o", ee), b: r.top ? oe("o", ee) : oe("r", ee), frame: { origin: fe(fe(Le, I, -P), $o, -nt), u: I, v: $o, n: or }, flat: { o: ti, u: G, v: ie } }), Te = c.regions.length + Q.length - 1, be += ne.line;
      continue;
    }
    const { center: ye, sweep: he, r: Ie } = ne.arc, je = Ul(e, c, { ...s, radius: Ie }, Math.abs(he) / on), ue = F(...ye), tt = F(...ne.start), me = he > 0, vt = oe("bi", ee), Nt = oe("bo", ee), pt = _.pieces[ee + 1]?.line !== void 0 ? c.regions.length + Q.length : Te;
    ae.push({ feature: o, inner: vt, outer: Nt, ...je, ...m ? {} : { position: s.bendPosition, cutBack: h }, axis: ue, along: I, start: ht(ce(tt, ue)), out: O(ne.d), from: Te, to: pt, strip: { o: [te[0] + ie[0] * be, te[1] + ie[1] * be], u: G, v: ie, from: v, to: N - A }, up: me === r.top }), be += je.allowance;
  }
  return zt.set(Ve, { ...c, regions: [...c.regions, ...Q], bends: [...c.bends, ...ae] }), Ve;
}
const Zy = (e, t, n) => {
  const o = Math.atan2(Z(e, n), Z(e, t));
  return o < -1e-9 ? o + 2 * Math.PI : o;
};
function Jy(e, t, { from: n, along: o, normal: s, out: r, allowance: i, radius: a, thickness: c }) {
  const l = fe(n, r, -i / 2), u = 4 * Ys(e.topology(t)), f = s, h = (I, N) => xt(e, e.translate(e.extrude(e.profile.polygon([[[I, -u], [N, -u], [N, u], [I, u]]]), 2 * u), [0, 0, -u]), { u: r, v: o }, l), d = e.intersect(t, h(-u, 0)), m = e.intersect(t, h(0, i)), p = e.intersect(t, h(i, u)), b = e.topology(m).edges.flatMap((I) => I.points).map((I) => Z(ce(I, l), o)), g = Math.min(...b), y = Math.max(...b), w = y - g;
  if (!(e.volume(d) > 1e-9) || !(e.volume(p) > 1e-9) || !(e.volume(m) > 1e-9))
    return jl(new Error("does not cut the sheet in two"), i);
  (e.solidCount(m) !== 1 || Math.abs(e.volume(m) - w * i * c) > 1e-6 * w * i * c) && Ee(T("A fold of 180° needs the sheet whole across the bend: no hole or notch may reach into it. Move the line, or fold it less."));
  const M = Vl([{ arc: 180, r: a }], c);
  let x = xt(e, e.extrude(Xl(e, M, c), w), { u: r, v: f }, l);
  const $ = It(r, f), E = Z($, o) > 0;
  x = e.translate(x, Xe(o, E ? g : y));
  const v = fe(l, f, a), A = e.rotate(e.translate(p, Xe(r, -i)), [o[0], o[1], o[2]], 180, [v[0], v[1], v[2]]);
  Gl(e, A, d) > 1e-6 && Ee(T("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const S = e.union(d, x, A);
  if (e.solidCount(S) !== 1 || !e.isValid(S))
    throw new B("kernel-failure", T("The fold of 180° could not be built as one valid solid. The model was not changed."));
  return S;
}
function Qy(e, t, n, o, s) {
  const r = Vo(t), { thickness: i } = r, a = o.size, c = Ul(e, r, o, a), { radius: l, allowance: u } = c, f = r.regions[s.region], { frame: h } = f, [d, m, p, b] = o.line, g = s.top ? h.n : Xe(h.n, -1), y = s.top ? 0 : -i, w = (Y) => fe(Y, h.n, y), M = w(Lc(h, d, m)), x = w(Lc(h, p, b)), $ = ht(ce(x, M)), E = It($, g), v = o.moves === "left" ? Xe(E, -1) : E, A = e.topology(t), S = fe(M, v, -u);
  let I;
  if (a >= 180 - 1e-9)
    I = Jy(e, t, { from: M, along: $, normal: g, out: v, allowance: u, radius: l, thickness: i });
  else
    try {
      I = e.sheetMetal.fold(t, [M, x], a, { radius: l, kFactor: c.kFactor, fixed: S });
    } catch (Y) {
      return jl(Y, u);
    }
  const N = fe(M, v, -u / 2), k = fe(N, g, l), C = Math.cos(a * on), P = Math.sin(a * on), _ = (Y) => {
    const re = Z(Y, v), Le = Z(Y, g);
    return fe(fe(fe(Y, v, re * (C - 1) - Le * P), g, Le * (C - 1) + re * P), $, 0);
  }, F = (Y) => fe(k, _(ce(fe(Y, v, -u), k))), O = e.volume(t), z = a * on * i * i * Math.abs(0.5 - c.kFactor), D = e.topology(I), R = Ys(D), L = A.edges.filter((Y) => Y.faces.some((re) => A.faces[re].name === f.a)).flatMap((Y) => Y.points.map((re) => Z(ce(re, M), $))), U = Math.min(...L), j = Math.max(...L);
  if (Math.abs(e.volume(I) - O) > 3 * z * (j - U) + 1e-5 * O)
    throw new B("kernel-failure", T`The exact kernel folded ${Oe(O)} mm³ into ${Oe(e.volume(I))} mm³. The model was not changed.`);
  const X = (Y, re) => Y.surface === "cylinder" && En(Y.radius ?? 0, re, R) && !!Y.axis && Math.abs(Z(ht(Y.axis.direction), $)) > 1 - 1e-9 && yn(It(ce(Y.axis.origin, k), $)) < 1e-5 * R, K = D.faces.map((Y) => X(Y, l) ? "inner" : X(Y, l + i) ? "outer" : "rest"), W = D.faces.map(() => /* @__PURE__ */ new Set());
  for (const Y of D.edges)
    for (const re of Y.faces)
      for (const Le of Y.faces)
        re !== Le && W[re].add(Le);
  const oe = new Set(D.faces.flatMap((Y, re) => K[re] !== "rest" || [...W[re]].some((Le) => K[Le] === "inner") && [...W[re]].some((Le) => K[Le] === "outer") ? [re] : [])), ie = /* @__PURE__ */ new Set(), G = [], H = _(g), te = F(fe(M, v, u / 2));
  for (D.faces.forEach((Y, re) => {
    if (!(K[re] !== "rest" || Y.surface !== "plane" || ![...W[re]].some((Le) => K[Le] !== "rest")))
      for (const [Le, $o] of [[H, 0], [Xe(H, -1), -i]])
        Z(Y.normal, Le) > 1 - 1e-7 && Math.abs(Z(ce(Y.point, fe(te, H, $o)), Le)) < 1e-5 * R && Z(ce(Y.point, te), _(v)) > -1e-6 * R && G.push(re);
  }); G.length; ) {
    const Y = G.pop();
    ie.has(Y) || oe.has(Y) || (ie.add(Y), G.push(...W[Y]));
  }
  jy(e, I, (Y) => ie.has(Y) ? 1 : oe.has(Y) ? void 0 : 0) && Ee(T("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const Q = new Set(D.faces.flatMap((Y, re) => !ie.has(re) && !oe.has(re) && Y.name ? [Y.name] : [])), ae = (Y) => qt(n, Y), be = s.top ? f.a : f.b, Te = s.top ? f.b : f.a, Ye = new Set(D.faces.flatMap((Y, re) => ie.has(re) && Y.name ? [Y.name] : [])), Ve = ae("fbi0"), ee = ae("fbo0"), ne = (Y, re) => {
    const Le = Vi(n, Y, [re]);
    return Le.length <= Sl && Zn(Le) ? Le : "";
  }, ye = D.faces.map((Y, re) => K[re] === "inner" ? Ve : K[re] === "outer" ? ee : ie.has(re) ? Y.name === be ? ae("fi0") : Y.name === Te ? ae("fo0") : Y.name && Q.has(Y.name) ? ne("along", Y.name) : null : oe.has(re) && Y.name && (Q.has(Y.name) || Ye.has(Y.name)) ? ne("between", Y.name) : null), he = _a(e, I, D, n, ye), Ie = (Y) => ({ origin: F(Y.origin), u: _(Y.u), v: _(Y.v), n: _(Y.n) }), je = r.regions.map((Y, re) => re !== s.region && Ye.has(Y.a) ? { ...Y, frame: Ie(Y.frame) } : Y), ue = je.length, tt = r.bends.map((Y) => Ye.has(Y.inner) ? { ...Y, axis: F(Y.axis), along: _(Y.along), start: _(Y.start), out: _(Y.out), from: Y.from === s.region ? ue : Y.from, to: Y.to === s.region ? ue : Y.to } : Y), me = qs(h, N), vt = Ws(f.flat, Z($, h.u), Z($, h.v)), Nt = Ws(f.flat, Z(v, h.u), Z(v, h.v)), pt = ae("fi0"), nt = ae("fo0");
  return zt.set(he, {
    ...r,
    regions: [...je, { feature: n, a: s.top ? pt : nt, b: s.top ? nt : pt, frame: Ie(h), flat: f.flat }],
    bends: [...tt, { feature: n, inner: Ve, outer: ee, ...c, axis: k, along: $, start: Xe(g, -1), out: v, from: s.region, to: ue, strip: { o: ei(f.flat, me[0], me[1]), u: vt, v: Nt, from: U, to: j }, up: s.top }]
  }), he;
}
function Bd(e, t) {
  const n = t.reduce((s, [r, i], a) => {
    const [c, l] = t[(a + 1) % t.length];
    return s + r * l - c * i;
  }, 0) < 0 ? -1 : 1;
  let o = [...e];
  for (let s = 0; s < t.length && o.length; s++) {
    const [r, i] = t[s], [a, c] = t[(s + 1) % t.length], l = ([f, h]) => n * ((a - r) * (h - i) - (c - i) * (f - r)), u = [];
    o.forEach((f, h) => {
      const d = o[(h + 1) % o.length], m = l(f), p = l(d);
      if (m >= 0 && u.push(f), m > 0 && p < 0 || m < 0 && p > 0) {
        const b = m / (m - p);
        u.push([f[0] + b * (d[0] - f[0]), f[1] + b * (d[1] - f[1])]);
      }
    }), o = u;
  }
  return Math.abs(o.reduce((s, [r, i], a) => {
    const [c, l] = o[(a + 1) % o.length];
    return s + r * l - c * i;
  }, 0)) / 2;
}
function eM(e) {
  const { size: t, height: n, loops: o } = e;
  if (!o)
    return n !== void 0 ? { kind: "rectangle", width: t, depth: n } : { kind: "circle", radius: t / 2, segments: 64 };
  const s = o.map((i, a) => i.kind === "circle" ? { kind: "circle", id: `l${a}`, center: [i.center[0] * t, i.center[1] * t], radius: i.radius * t, segments: 64 } : { kind: "outline", id: `l${a}`, points: i.points.map(([c, l]) => [c * t, l * t]), ...i.bulges ? { bulges: i.bulges } : {} });
  if (s.length > 1)
    return { kind: "region", loops: s };
  const [r] = s;
  return r.kind === "circle" ? { kind: "circle", center: r.center, radius: r.radius, segments: 64 } : { kind: "outline", points: r.points, ...r.bulges ? { bulges: r.bulges } : {} };
}
function tM(e, t, n, o, s, r, i) {
  const a = Vo(n), { thickness: c } = a, l = a.regions[r.region], [u, f] = s.at, h = { version: 1, id: "cut", name: "", plane: "XY", profile: eM(s) }, d = Math.min(0.05, yc / 4), m = e.profile.translate(s.angle ? e.profile.rotate(i(h), s.angle) : i(h), [u, f]), p = e.extrude(i(h), c + 2 * d);
  let b = to(e, p, Ds(h, (S) => Number(S)), `${o}:g`);
  s.angle && (b = e.rotate(b, [0, 0, 1], s.angle));
  const { frame: g } = l, y = Z(It(g.u, g.v), g.n) > 0, w = xt(e, e.translate(b, [u, f, 0]), g, fe(g.origin, g.n, y ? -c - d : d)), M = e.tessellate(e.extrude(m, 1), { tolerance: 0.01, angleDeg: 5 }), x = [];
  for (let S = 0; S < M.indices.length; S += 3) {
    const I = [0, 1, 2].map((N) => {
      const k = 3 * M.indices[S + N];
      return [M.positions[k], M.positions[k + 1], M.positions[k + 2]];
    });
    I.every((N) => Math.abs(N[2]) < 1e-9) && x.push(I.map((N) => ei(l.flat, N[0], N[1])));
  }
  for (const S of a.bends) {
    if (S.from !== r.region && S.to !== r.region)
      continue;
    const { o: I, u: N, v: k, from: C, to: P } = S.strip, _ = (O, z) => [I[0] + O * N[0] + z * k[0], I[1] + O * N[1] + z * k[1]], F = [_(C, 0), _(P, 0), _(P, S.allowance), _(C, S.allowance)];
    x.reduce((O, z) => O + Bd(z, F), 0) > 1e-6 && Ee(T`This cut-out reaches into the bend of ${t.nodes[S.feature]?.name ?? S.feature}. Move it, or cut it into the flat sheet before that bend (a cut-out may run across the line of a later bend).`);
  }
  const $ = e.volume(n), E = e.subtract(n, w), v = $ - e.volume(E), A = e.profile.area(m) * c;
  if (v > 1e-6 || Ee(T("This cut-out misses the sheet.")), v > A * (1 + 1e-5) + 1e-6)
    throw new B("kernel-failure", T`The exact kernel cut ${Oe(v)} mm³ out of the sheet instead of at most ${Oe(A)} mm³. The model was not changed.`);
  return e.solidCount(E) !== 1 && Ee(T("This cut-out would cut the sheet into pieces.")), qn(n, E);
}
function nM(e, t, n, o, s, r) {
  if (s.operation === "sheet") {
    const c = Uy(e, n, s), l = zt.get(c);
    return zt.set(c, { ...l, regions: l.regions.map((u) => ({ ...u, feature: o })) }), c;
  }
  zt.has(n) || Vy(t, o);
  const i = Vo(n);
  if (s.operation === "flange") {
    const c = e.topology(n), u = r.edges().map((f) => Eu(i, c, f)).reduce((f, h, d) => Ky(e, t, f, o, s, h, d), n);
    return s.cornerRelief ? Yy(e, t, u, o, s.cornerRelief) : u;
  }
  if (s.operation === "hem") {
    const c = e.topology(n);
    return r.edges().map((u) => Eu(i, c, u)).reduce((u, f, h) => qy(e, t, u, o, s, f, h), n);
  }
  const a = () => {
    if (!s.on)
      return { region: 0, top: !0 };
    const { faces: c } = e.topology(n), l = new Set(r.faces([s.on]).map((f) => c[f].name)), u = i.regions.findIndex((f) => l.has(f.a) || l.has(f.b));
    return u < 0 ? Ee(T("Choose a flat side of the sheet, not its rim or a bend.")) : { region: u, top: l.has(i.regions[u].a) };
  };
  return s.operation === "bend" ? Qy(e, n, o, s, a()) : tM(e, t, n, o, s, a(), r.profile);
}
function oM(e, t, n) {
  const o = Sn(e, t, { tolerance: 0.02, angleDeg: 5, faces: !0 }), { faces: s } = e.topology(t);
  if (!o?.faceOf)
    return [];
  const r = /* @__PURE__ */ new Map();
  o.faceOf.forEach((a, c) => {
    const l = [0, 1, 2].map((f) => {
      const h = 3 * o.indices[3 * c + f];
      return [o.positions[h], o.positions[h + 1], o.positions[h + 2]];
    }), u = r.get(a);
    u ? u.push(l) : r.set(a, [l]);
  });
  const i = (a, c, l, u) => {
    const f = s.filter((m) => m.name === c && m.surface === l).flatMap((m) => r.get(m.index) ?? []), h = f.map((m) => m.map(u)), d = h.flat();
    return { feature: a, triangles: h, bent: f, box: d.reduce((m, [p, b]) => [Math.min(m[0], p), Math.min(m[1], b), Math.max(m[2], p), Math.max(m[3], b)], [1 / 0, 1 / 0, -1 / 0, -1 / 0]) };
  };
  return [
    ...n.regions.map((a) => i(a.feature, a.a, "plane", (c) => {
      const [l, u] = qs(a.frame, c);
      return ei(a.flat, l, u);
    })),
    ...n.bends.map((a) => i(a.feature, a.inner, "cylinder", (c) => {
      const l = ce(c, a.axis), u = Math.min(1, Zy(l, a.start, a.out) / (a.angle * on)) * a.allowance, f = Z(l, a.along), { o: h, u: d, v: m } = a.strip;
      return [h[0] + f * d[0] + u * m[0], h[1] + f * d[1] + u * m[1]];
    }))
  ];
}
function sM(e, t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((o, s) => t.slice(s + 1).forEach((r) => {
    if (o.box[0] >= r.box[2] || r.box[0] >= o.box[2] || o.box[1] >= r.box[3] || r.box[1] >= o.box[3])
      return;
    let i = 0;
    const a = /* @__PURE__ */ new Set();
    if (o.triangles.forEach((u, f) => r.triangles.forEach((h, d) => {
      const m = Bd(u, h);
      m > 1e-6 && (i += m, a.add(o.bent[f]), a.add(r.bent[d]));
    })), i < 0.01)
      return;
    const c = [o.feature, r.feature].sort().join("|"), l = n.get(c);
    if (l) {
      l.area += i;
      for (const u of a)
        l.marks.add(u);
    } else
      n.set(c, { a: o.feature, b: r.feature, area: i, marks: a });
  })), [...n.values()].map(({ a: o, b: s, area: r, marks: i }) => ({ features: [o, s], names: [e.nodes[o]?.name ?? o, e.nodes[s]?.name ?? s], area: r, marks: [...i].flatMap((a) => a.flatMap((c) => [c[0], c[1], c[2]])) }));
}
function rM(e, t, n, o, s) {
  const r = zt.get(o), i = e.topology(o), a = t.nodes[n].name, c = r ? { regions: r.regions.map(({ feature: x, a: $, b: E, frame: v }) => ({ feature: x, a: $, b: E, ...v })), defaults: { radius: r.radius, kFactor: r.kFactor } } : {};
  if (s.partsOnly)
    return { id: n, name: a, thickness: r?.thickness ?? 0, size: [0, 0], area: 0, outline: [], bends: [], overlaps: [], ...c };
  const l = r ? oM(e, o, r) : [], u = r ? sM(t, l) : [], f = r && i.faces.filter((x) => x.name === r.regions[0].b && x.surface === "plane").sort((x, $) => $.area - x.area)[0], h = e.sheetMetal.flatPattern(o, { ...f ? { fixedFace: f.index } : {}, ...r ? {} : { kFactor: s.kFactor ?? Th } }), d = e.sheetMetal.bends(o);
  if (r && !u.length) {
    const x = (v) => {
      const A = /* @__PURE__ */ new Map();
      for (const S of v)
        S.name && S.surface === "plane" && A.set(S.name, (A.get(S.name) ?? 0) + S.area);
      return A;
    }, $ = x(i.faces), E = x(e.topology(h.solid).faces);
    for (const v of r.regions)
      for (const A of [v.a, v.b]) {
        const S = $.get(A);
        if (S !== void 0 && !En(S, E.get(A) ?? 0, S))
          throw new B("kernel-failure", T`The flat pattern is not complete: ${t.nodes[v.feature]?.name ?? v.feature} has ${Oe(S)} mm² on the bent part and ${Oe(E.get(A) ?? 0)} mm² in the flat.`);
      }
  }
  const m = [], p = h.bends.map((x, $) => {
    const E = d.length === h.bends.length ? d[$]?.axis : void 0, v = E && r?.bends.find((A) => En(A.radius, x.radius, 1) && Math.abs(Z(ht(E.direction), A.along)) > 1 - 1e-7 && yn(It(ce(E.origin, A.axis), A.along)) < 1e-4);
    return m.push(v || void 0), {
      ...v ? { feature: v.feature, name: t.nodes[v.feature]?.name ?? v.feature } : {},
      angle: x.angle,
      radius: x.radius,
      kFactor: x.kFactor,
      kSource: v ? v.din ? "din6935" : "feature" : s.kFactor === "din6935" ? "din6935" : "assumed",
      allowance: x.allowance,
      length: x.length,
      direction: x.direction,
      line: [[x.line[0][0], x.line[0][1]], [x.line[1][0], x.line[1][1]]],
      ...v ? { marks: i.edges.filter((A) => A.faces.some((S) => i.faces[S].name === v.inner || i.faces[S].name === v.outer)).map((A) => A.points.flat()) } : {}
    };
  }), b = e.topology(h.solid), g = b.faces.map((x) => x.surface === "plane" && x.normal[2] < -1 + 1e-9), y = b.edges.filter((x) => x.faces.filter(($) => g[$]).length === 1).map((x) => x.points.flatMap(($) => [$[0], $[1]]));
  let w;
  if (s.order && r && r.bends.length && r.bends.every((x) => m.includes(x))) {
    const x = _y(r.regions.map((v, A) => ({ frame: v.frame, flat: v.flat, triangles: l[A]?.triangles ?? [] })), r.bends, r.thickness), $ = (v) => m.indexOf(r.bends[v]), E = (v) => t.nodes[r.regions[v].feature]?.name ?? r.regions[v].feature;
    w = { ...x.steps ? { steps: x.steps.map($) } : {}, blocked: x.blocked.map(({ bend: v, region: A }) => ({ bend: $(v), by: E(A) })) };
  }
  let M;
  if (s.dxf && !u.length) {
    const x = s.kerfMm && s.kerfMm > 0 ? s.kerfMm : 0;
    if (x > 0) {
      const $ = e.profile.offset(h.outline, x / 2, !1);
      try {
        M = e.sheetMetal.flatPatternDxf({ ...h, outline: $ }, { bendLines: !!s.bendLines });
      } finally {
        $.dispose();
      }
    } else
      M = e.sheetMetal.flatPatternDxf(h, { bendLines: !!s.bendLines });
  }
  return { id: n, name: a, thickness: h.thickness, size: [h.size[0], h.size[1]], area: e.profile.area(h.outline), outline: y, bends: p, overlaps: u, ...c, ...w ? { order: w } : {}, ...M !== void 0 ? { dxf: M } : {} };
}
function Ud(e, t) {
  const n = [];
  for (let o = t; o && e.nodes[o] && !n.includes(o); ) {
    n.unshift(o);
    const s = e.nodes[o];
    o = s.source ?? s.inputs?.[0];
  }
  return n;
}
const Su = 8, fr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Au = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], ur = (e) => new B("invalid-input", e), tc = (e) => new B("kernel-failure", e);
function iM(e, t) {
  const n = new Set(e), o = [], s = (r, i) => Math.hypot(r[0] - i[0], r[1] - i[1], r[2] - i[2]) < t;
  for (; n.size; ) {
    const [r] = n;
    n.delete(r);
    const i = [r], a = [r.points[0], r.points.at(-1)];
    for (let c = !0; c; ) {
      c = !1;
      for (const l of n) {
        const u = l.points[0], f = l.points.at(-1);
        [u, f].some((h) => a.some((d) => s(h, d))) && (n.delete(l), i.push(l), a.push(u, f), c = !0);
      }
    }
    o.push(i);
  }
  return o;
}
const xs = (e, t) => e.nx * t[0] + e.ny * t[1] + e.c;
function aM(e, t) {
  let n = [[-t, -t], [t, -t], [t, t], [-t, t]];
  for (const o of e) {
    const s = [];
    if (n.forEach((r, i) => {
      const a = n[(i + 1) % n.length], c = xs(o, r), l = xs(o, a);
      if (c >= 0 && s.push(r), c > 0 && l < 0 || c < 0 && l > 0) {
        const u = c / (c - l);
        s.push([r[0] + (a[0] - r[0]) * u, r[1] + (a[1] - r[1]) * u]);
      }
    }), n = s, n.length < 3)
      return;
  }
  return n.some((o) => Math.max(Math.abs(o[0]), Math.abs(o[1])) > t * 0.999) ? void 0 : n;
}
function cM(e, t) {
  let n = [0, 1].map((s) => t.reduce((r, i) => r + i[s], 0) / t.length);
  const o = (s) => e.reduce((r, i) => {
    const a = xs(i, s);
    return a > 0 ? r + Math.log(a) : -1 / 0;
  }, 0);
  for (let s = 0; s < 60; s++) {
    let r = 0, i = 0, a = 0, c = 0, l = 0;
    for (const p of e) {
      const b = xs(p, n), g = p.nx / b, y = p.ny / b;
      r += g, i += y, a += g * g, c += g * y, l += y * y;
    }
    const u = a * l - c * c, f = (l * r - c * i) / u, h = (a * i - c * r) / u, d = o(n);
    let m = 1;
    for (; m > 1e-9 && !(o([n[0] + f * m, n[1] + h * m]) >= d); )
      m /= 2;
    if (n = [n[0] + f * m, n[1] + h * m], Math.hypot(f, h) < 1e-13 * (1 + Math.hypot(...n)))
      break;
  }
  return Math.exp(o(n));
}
const Tu = (e, t) => {
  let n = 1;
  for (let o = 0; o < t; o++)
    n = n * (e - o) / (o + 1);
  return n;
}, Iu = (e) => e.map((t, n) => {
  let o = 0;
  for (let s = 0; s <= n; s++)
    o += Tu(n, s) / Tu(e.length - 1, s) * e[s];
  return o;
});
function lM(e, t, n, o, s) {
  const [r, i] = [0, 1].map((p) => Math.min(...n.map((b) => b[p]))), [a, c] = [0, 1].map((p) => Math.max(...n.map((b) => b[p]))), l = t.length;
  let u = [[1]];
  for (const p of t) {
    const b = xs(p, [r, i]), g = p.nx * (a - r), y = p.ny * (c - i), w = Array.from({ length: u.length + 1 }, () => new Array(u.length + 1).fill(0));
    u.forEach((M, x) => M.forEach(($, E) => {
      w[x][E] += $ * b, w[x + 1][E] += $ * g, w[x][E + 1] += $ * y;
    })), u = w;
  }
  const f = u.map(Iu), h = f[0].map((p, b) => Iu(f.map((g) => g[b]))), d = o / cM(t, n), m = [...new Array(l + 1).fill(0), ...new Array(l + 1).fill(1)];
  return e.sheet.nurbs({ degrees: [l, l], knots: [m, m], points: Array.from({ length: l + 1 }, (p, b) => Array.from({ length: l + 1 }, (g, y) => s(r + (a - r) * b / l, i + (c - i) * y / l, h[y][b] * d))) });
}
function fM(e, t, n, o, s = "") {
  const { faces: r, edges: i } = e.topology(t), a = r[n];
  if (a.surface !== "plane")
    throw ur(T("Only a flat face can be raised to a dome."));
  const c = a.normal, l = Math.abs(c[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], u = Au(l, c), f = Math.hypot(...u), h = u.map((z) => z / f), d = Au(c, h), m = i.filter((z) => z.faces.includes(n)), p = m.flatMap((z) => z.points), b = [0, 1, 2].map((z) => (Math.min(...p.map((D) => D[z])) + Math.max(...p.map((D) => D[z]))) / 2), g = b.map((z, D) => z + c[D] * (fr(c, a.point) - fr(c, b))), y = (z) => {
    const D = z.map((R, L) => R - g[L]);
    return [fr(D, h), fr(D, d)];
  }, w = Math.max(...p.map((z) => Math.hypot(...y(z)))), M = 1e-6 * Math.max(1, w), x = (z) => {
    const D = z.flatMap((R) => R.points).map(y);
    return Math.hypot(...[0, 1].map((R) => Math.max(...D.map((L) => L[R])) - Math.min(...D.map((L) => L[R]))));
  }, [$, ...E] = iM(m, 10 * M).sort((z, D) => x(D) - x(z)), v = Math.abs(o), A = (z, D, R) => g.map((L, U) => L + h[U] * z + d[U] * D + c[U] * R);
  let S, I = !E.length, N;
  const [k] = $;
  if ($.every((z) => z.curve === "circle" && z.center && Math.abs(z.radius - k.radius) < M && Math.hypot(...z.center.map((D, R) => D - k.center[R])) < M)) {
    const z = k.radius, D = k.center;
    if (v > z * (1 + 1e-9))
      throw ur(T`A round face takes a dome of at most half a ball, here ${Number(z.toFixed(3))} mm.`);
    const R = (z * z + v * v) / (2 * v), L = (R - v) * Math.sign(o);
    S = e.translate(e.sphere(R), D.map((W, oe) => W - c[oe] * L));
    const U = 2.5 * R + 1, j = e.box([U, U, 2 * v]), X = e.bbox(j), K = xt(e, e.translate(j, [-(X.min[0] + X.max[0]) / 2, -(X.min[1] + X.max[1]) / 2, (o > 0 ? 0 : -2 * v) - X.min[2]]), { u: h, v: d }, D);
    S = e.intersect(S, K);
  } else {
    const z = $.flatMap((W) => W.points).map(y), D = [];
    for (const W of $) {
      if (W.curve !== "line") {
        I = !1;
        continue;
      }
      const oe = y(W.points[0]), ie = y(W.points.at(-1)), G = Math.hypot(ie[0] - oe[0], ie[1] - oe[1]);
      let H = { nx: (oe[1] - ie[1]) / G, ny: (ie[0] - oe[0]) / G, c: 0 };
      if (H.c = -(H.nx * oe[0] + H.ny * oe[1]), z.reduce((te, Q) => te + xs(H, Q), 0) < 0 && (H = { nx: -H.nx, ny: -H.ny, c: -H.c }), z.some((te) => xs(H, te) < -10 * M))
        throw ur(T("This face has a corner that points inward. A dome needs a round face or one whose corners all point outward."));
      D.some((te) => Math.abs(te.nx - H.nx) + Math.abs(te.ny - H.ny) < 1e-9 && Math.abs(te.c - H.c) < M) || D.push(H);
    }
    const R = D.length < 3 ? void 0 : aM(D, 1e3 * Math.max(1, w));
    if (!R)
      throw ur(T("A dome needs a round face, or one with at least three straight sides that enclose it."));
    if (D.length > Su)
      throw ur(T`A dome takes a face with at most ${Su} straight sides; this one has ${D.length}.`);
    const L = xt(e, e.translate(e.extrude(e.profile.polygon([R]), 4 * v), [0, 0, -2 * v]), { u: h, v: d }, g), U = xt(e, e.extrude(e.profile.polygon([R]), 1), { u: h, v: d }, g), j = e.sheet.facesOf(U, e.topology(U).faces.filter((W) => fr(W.normal, c) < -0.999).map((W) => W.index)), X = e.sheet.trim(lM(e, D, R, o, A), L, "inside"), K = e.sheet.stitch([j, X], { tolerance: Math.max(1e-5, 1e-6 * w) });
    if (K.kind !== "solid")
      throw tc(T("The exact kernel could not close the dome over this face."));
    S = K.solid, N = X;
  }
  S = e.nameFaces(S, e.topology(S).faces.map((z) => z.surface === "plane" ? null : s || null)), I || (S = e.intersect(S, e.sheet.thicken(e.sheet.facesOf(t, [n]), Math.sign(o) * 1.5 * v)));
  const C = e.volume(t), P = e.volume(S), _ = (z) => !!z && e.isValid(z) && e.solidCount(z) === e.solidCount(t) && (e.volume(z) - C) * o > 0;
  let F;
  try {
    F = o > 0 ? e.union(t, S) : e.subtract(t, S);
  } catch (z) {
    if (!(z instanceof B))
      throw z;
  }
  if (!_(F) && I && N)
    try {
      const z = e.sheet.stitch([e.sheet.facesOf(t, r.map((D) => D.index).filter((D) => D !== n)), N], { tolerance: Math.max(1e-5, 1e-6 * w) });
      if (z.kind === "solid" && Math.abs(e.volume(z.solid) - C - Math.sign(o) * P) < 1e-6 * Math.max(1, P)) {
        const D = new Set(r.map((R) => R.name));
        F = e.nameFaces(z.solid, e.topology(z.solid).faces.map((R) => R.surface === "plane" || R.name && D.has(R.name) ? R.name : s || null));
      }
    } catch (z) {
      if (!(z instanceof B))
        throw z;
    }
  const O = F ? e.volume(F) - C : 0;
  if (!_(F))
    throw tc(o > 0 ? T("The exact kernel could not join this dome to the body.") : T("This hollow is too deep: it would cut the body apart."));
  if (o < 0 && Math.abs(O + P) > 1e-6 * Math.max(1, P))
    throw tc(T("This hollow is too deep: it would break through the body."));
  return F;
}
const Ot = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function Hl(e, t, n, o, s) {
  const { faces: r } = e.topology(t), i = new Set(n), a = r.map((d) => d.index).filter((d) => !i.has(d)), c = a.length ? [e.sheet.facesOf(t, a)] : [], l = e.nameFaces(t, r.map((d) => d.name && i.has(d.index) ? s(d.name) : d.name));
  let u = 0;
  for (const d of i) {
    const m = (x) => e.sheet.facesOf(x, [d]), p = r.length === 1, b = r[d].area, g = 1e-7 * b, y = (x) => {
      const $ = x === "inside" ? l : t;
      try {
        const E = p ? ((v) => e.sheet.facesOf(v, e.topology(v).faces.filter((A) => A.name === e.topology($).faces[d].name).map((A) => A.index)))(x === "inside" ? e.intersect($, o) : e.subtract($, o)) : e.sheet.trim(m($), o, x);
        return e.sheet.area(E) > g ? E : void 0;
      } catch (E) {
        if (E instanceof B)
          return;
        throw E;
      }
    }, w = y("inside"), M = y("outside");
    if (!w || !M) {
      p || c.push(m(t));
      continue;
    }
    if (Math.abs(e.sheet.area(w) + e.sheet.area(M) - b) > 1e-6 * Math.max(1, b))
      throw new B("kernel-failure", T("The exact kernel could not split this face."));
    c.push(w, M), u++;
  }
  if (!u)
    throw new B("invalid-input", T("The cut does not run across the chosen face."));
  const f = e.sheet.stitch(c), h = e.volume(t);
  if (f.kind !== "solid" || !e.isValid(f.solid) || e.solidCount(f.solid) !== e.solidCount(t) || Math.abs(e.volume(f.solid) - h) > 1e-6 * Math.max(1, h))
    throw new B("kernel-failure", T("The exact kernel could not split this face."));
  return f.solid;
}
function jd(e, t, n, o) {
  const { min: s, max: r } = e.bbox(t), i = s.map((p, b) => (p + r[b]) / 2), a = Math.hypot(...o), c = o.map((p) => p / a), l = Ot(c, n) - Ot(c, i), u = 4 * (Math.hypot(...r.map((p, b) => p - s[b])) + Math.abs(l) + 1);
  let f = e.box([u, u, u]);
  const h = e.bbox(f);
  f = e.translate(f, [-(h.min[0] + h.max[0]) / 2, -(h.min[1] + h.max[1]) / 2, -h.min[2]]);
  const d = [-c[1], c[0], 0], m = Math.hypot(...d);
  return m > 1e-12 ? f = e.rotate(f, d.map((p) => p / m), Math.atan2(m, c[2]) * 180 / Math.PI) : c[2] < 0 && (f = e.rotate(f, [1, 0, 0], 180)), e.translate(f, i.map((p, b) => p + c[b] * l));
}
function Uc(e, t) {
  const n = Vi(e, "along", [t]);
  return n.length <= Sl && Zn(n) ? n : t;
}
const ia = (e, t) => {
  if (!t)
    return !1;
  try {
    const n = e.nodes[Dp(t).node];
    return n?.kind === "exact-feature" && (n.operation === "split-faces" || n.operation === "mark");
  } catch {
    return !1;
  }
};
function jr(e, t) {
  const n = /* @__PURE__ */ new Set(), o = (s) => {
    if (n.has(s))
      return !1;
    n.add(s);
    const r = e.nodes[s];
    return !!r && (r.kind === "exact-feature" && !r.suppressed && (r.operation === "split-faces" || r.operation === "mark") || Go(r).some(o));
  };
  return o(t);
}
function uM(e, t, n, o) {
  const s = e.topology(n).faces;
  let r = o;
  for (const i of s) {
    if (i.surface !== "plane" || !ia(t, i.name))
      continue;
    const { faces: a } = e.topology(r);
    if (a.some((l) => l.name === i.name))
      continue;
    const c = a.filter((l) => l.surface === "plane" && Ot(l.normal, i.normal) > 1 - 1e-9 && Math.abs(Ot(i.normal, l.point) - Ot(i.normal, i.point)) < 1e-6).map((l) => l.index);
    if (c.length)
      try {
        const l = () => e.sheet.facesOf(n, [i.index]);
        r = Hl(e, r, c, e.union(e.sheet.thicken(l(), 1), e.sheet.thicken(l(), -1)), () => i.name);
      } catch (l) {
        if (!(l instanceof B))
          throw l;
      }
  }
  return r;
}
function Gd({ faces: e, edges: t }, n) {
  const o = Math.hypot(...n), s = n.map((c) => c / o), r = e.filter((c) => c.surface === "plane" && Ot(c.normal, s) > 1 - 1e-9), i = Math.max(...r.map((c) => Ot(c.point, s))), a = new Set(r.filter((c) => Ot(c.point, s) > i - 1e-6).map((c) => c.index));
  return { faceIndices: [...a], edgeIndices: t.filter((c) => c.faces.some((l) => a.has(l)) && !c.faces.every((l) => a.has(l))).map((c) => c.index) };
}
function hM(e, t, n) {
  const { faces: o, edges: s } = e.topology(n), r = (i) => Number(i.toFixed(6)) + 0;
  return s.filter((i) => i.faces.length === 2 && i.faces[0] !== i.faces[1] && i.faces.some((a) => ia(t, o[a].name))).slice(0, Rp).map((i) => i.points.slice(0, 1e3).flatMap((a) => [...a].map(r))).filter((i) => i.length >= 6);
}
function dM(e, { faces: t, edges: n }, o) {
  const s = new Set(o), r = (i, a) => t[i].surface === "plane" && t[a].surface === "plane" && Ot(t[i].normal, t[a].normal) > 1 - 1e-9 && Math.abs(Ot(t[i].normal, t[i].point) - Ot(t[i].normal, t[a].point)) < 1e-6;
  return o.filter((i) => n.some((a) => {
    if (a.faces.length !== 2 || !a.faces.includes(i))
      return !1;
    const c = a.faces[0] === i ? a.faces[1] : a.faces[0];
    return c !== i && !s.has(c) && r(i, c) && (ia(e, t[i].name) || ia(e, t[c].name));
  }));
}
function mM(e, t, n, o) {
  const s = [], { faces: r } = e.topology(t), i = n.map((c) => {
    const { name: l, normal: u, point: f } = r[c], h = e.sheet.thicken(e.sheet.facesOf(t, [c]), o), d = Ot(u, f) + o;
    return s.push([l, u, d]), e.nameFaces(h, e.topology(h).faces.map((m) => m.surface === "plane" && Math.abs(Math.abs(Ot(m.normal, u)) - 1) < 1e-9 && Math.abs(Ot(m.point, u) - d) < 1e-6 ? l : null));
  }), a = o > 0 ? e.union(t, ...i) : e.subtract(t, ...i);
  if (!e.isValid(a) || e.solidCount(a) !== e.solidCount(t) || !((e.volume(a) - e.volume(t)) * o > 0) || !s.every(([c, l, u]) => e.topology(a).faces.some((f) => f.name === c && Math.abs(Ot(f.point, l) - u) < 1e-6)))
    throw new B("kernel-failure", o > 0 ? T("The face cannot grow that far: a neighbouring face ends before it.") : T("The face cannot go in that far: it would go through the body."));
  return a;
}
const hi = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Pu = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function pM(e, t, n, o) {
  if (!(e instanceof B))
    return e;
  const { code: s, message: r } = e, i = (c) => new B(s, c, { cause: e }), a = /^Rail (\d+) does not touch the outline of section (\d+): it passes ([\d.e+-]+) mm/.exec(r);
  return a ? i(T`“${n[Number(a[1]) - 1]}” passes ${Number(a[3]).toPrecision(2)} mm from the outline of “${t[Number(a[2]) - 1]}”. A guide curve must touch every outline.`) : /runs through itself/.test(r) ? i(o ? T("The ring would run through itself. Put the sketches in order round it, or add one between.") : T("The loft would run through itself. Put the sketches in order from one end to the other, hold the direction less strongly, or move them further apart.")) : /same centre/.test(r) ? i(T("Two neighbouring sketches have the same centre. Move one of them, or give it an offset.")) : /more than three rails/.test(r) ? i(T("Sketches with holes take up to three guide curves.")) : e;
}
function gM(e, t, n, o) {
  return (s, r) => {
    const i = e.topology(o(s)).faces.filter((h) => h.name === r), a = wa(t, s, r, Vs(i, () => xo(t, r))), { m: c, d: l } = Bp(t, n, s), u = (h) => [0, 1, 2].map((d) => c[3 * d] * h[0] + c[3 * d + 1] * h[1] + c[3 * d + 2] * h[2]), f = (h) => {
      const d = Math.hypot(...h);
      return h.map((m) => m / d);
    };
    return { origin: u(a.origin).map((h, d) => h + l[d]), u: f(u(a.u)), v: f(u(a.v)), n: f(u(a.n)) };
  };
}
function bM(e, t, { origin: n, u: o, v: s }) {
  const { min: r, max: i } = e.profile.bounds(t), a = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2;
  return n.map((l, u) => l + o[u] * a + s[u] * c);
}
function yM(e, t, n, o, s, r) {
  const i = Lp(n, t, gM(e, t, n.id, r)), { guides: a, start: c, end: l, straight: u, ring: f } = i, h = i.sections.map((w) => ({ sketch: w.sketch, frame: w.frame })), d = h.map(({ sketch: w }) => o(w)), m = (w) => w === void 0 ? void 0 : { direction: "normal", magnitude: w }, p = m(c), b = m(l);
  let g;
  try {
    g = e.loft(h.map(({ frame: w }, M) => ({ profile: d[M], at: w.origin, normal: w.n, xAxis: w.u })), { pairing: "closest", ...f ? { closed: !0 } : {}, ...u ? { ruled: !0 } : {}, ...a.length ? { rails: a.map((w) => w.path) } : {}, ...p ? { startTangent: p } : {}, ...b ? { endTangent: b } : {} });
  } catch (w) {
    throw pM(w, h.map((M) => M.sketch.name), a.map((M) => M.sketch.name), f);
  }
  const y = e.topology(g).faces;
  if (f && y.some((w) => w.surface === "plane" && h.some(({ frame: { origin: M, n: x } }, $) => Math.abs(hi(w.normal, x)) > 1 - 1e-9 && Math.abs(hi(Pu(w.point, M), x)) < 1e-9 && e.profile.area(d[$]) <= w.area * (1 + 1e-6))))
    throw new B("kernel-failure", T("The loft did not close into a ring. It was not used."));
  if (!f)
    for (const w of [0, h.length - 1]) {
      const { frame: { origin: M, n: x }, sketch: $ } = h[w], E = e.profile.area(d[w]), v = Math.sqrt(E), A = y.filter((S) => S.surface === "plane" && Math.abs(hi(S.normal, x)) > 1 - 1e-9 && Math.abs(hi(Pu(S.point, M), x)) < 1e-6 * Math.max(1, v));
      if (Math.abs(A.reduce((S, I) => S + I.area, 0) - E) > 1e-5 * E)
        throw new B("kernel-failure", T`The loft does not end in the outline of “${$.name}”. It was not used.`);
    }
  return s ? Ay(e, g, h.map(({ sketch: w, frame: M }, x) => ({ frame: M, source: s(w), middle: bM(e, d[x], M) })), "", f && (u ? "straight" : "smooth")) : g;
}
function Vd(e, t, n, o) {
  return e.scope(() => {
    const s = e.bbox(t), r = (g) => new B("invalid-input", g);
    let i;
    try {
      i = Up(n, s);
    } catch (g) {
      throw r(g instanceof Error ? g.message : String(g));
    }
    const a = (g) => {
      const y = o(g);
      if (!y)
        throw r(si.empty());
      return y;
    }, c = a(i.tool), l = i.probes.map(a), u = e.volume(t);
    let f;
    try {
      f = e.components(e.subtract(c, t));
    } catch (g) {
      throw g instanceof Error && /empty|nothing/i.test(g.message) ? r(si.empty()) : g;
    }
    const h = (g, y) => {
      const w = e.bbox(g), M = e.bbox(y);
      if ([0, 1, 2].some((x) => w.max[x] < M.min[x] || M.max[x] < w.min[x]))
        return !1;
      try {
        return e.volume(e.intersect(g, y)) > e.volume(y) * 1e-3;
      } catch (x) {
        if (x instanceof Error && /empty|nothing/i.test(x.message))
          return !1;
        throw x;
      }
    }, d = f.filter((g) => l.some((y) => h(g, y)));
    if (!d.length)
      throw r(si.empty());
    if (d.some((g) => jp(e.bbox(g), s)))
      throw r(si.open());
    const m = e.union(t, ...d), p = d.reduce((g, y) => g + e.volume(y), u), b = e.volume(m);
    if (!e.isValid(m) || e.solidCount(m) > e.solidCount(t) || Math.abs(b - p) > 1e-6 * p)
      throw new B("kernel-failure", `The rib did not join the body (volume ${b}, expected ${p}).`);
    return m;
  });
}
const Cn = 5, MM = 16, wM = (e, t) => [e * Math.cos(t), e * Math.sin(t)];
function Xd(e, t) {
  const n = Math.max(2, Math.ceil(e * MM - 1e-9)), o = n + Cn - 1, s = [...Array(Cn + 1).fill(0), ...Array.from({ length: n - 1 }, (c, l) => (l + 1) / n), ...Array(Cn + 1).fill(1)], r = Array.from({ length: o + 1 }, (c, l) => s.slice(l + 1, l + 1 + Cn).reduce((u, f) => u + f, 0) / Cn), i = r.map((c) => {
    let l = Cn;
    for (; l < o && c >= s[l + 1]; )
      l++;
    const u = [1];
    for (let f = 1; f <= Cn; f++) {
      let h = 0;
      for (let d = 0; d < f; d++) {
        const m = s[l + d + 1] - c, p = c - s[l + 1 - f + d], b = u[d] / (m + p);
        u[d] = h + m * b, h = p * b;
      }
      u[f] = h;
    }
    return new Map(u.map((f, h) => [l - Cn + h, f]));
  }), a = r.map((c) => t.map((l) => l(c)));
  for (let c = 0; c <= o; c++) {
    const l = i[c], u = l.get(c);
    for (let f = c + 1; f <= Math.min(o, c + Cn); f++) {
      const h = i[f], d = (h.get(c) ?? 0) / u;
      if (d) {
        for (const [m, p] of l)
          m >= c && h.set(m, (h.get(m) ?? 0) - d * p);
        a[c].forEach((m, p) => {
          a[f][p] -= d * m;
        });
      }
    }
  }
  for (let c = o; c >= 0; c--) {
    const l = i[c], u = l.get(c);
    for (const [f, h] of l)
      f > c && a[f].forEach((d, m) => {
        a[c][m] -= h * d;
      });
    a[c] = a[c].map((f) => f / u);
  }
  return { knots: s, values: t.map((c, l) => a.map((u) => u[l])) };
}
function Hd(e, t, n, o) {
  const s = Math.max(1, Math.ceil(Math.abs(o - n) / (Math.PI / 2) - 1e-9)), r = (o - n) / s / 2, i = Math.cos(r), a = (f, h) => {
    const d = wM(f, h);
    return [e[0] + d[0], e[1] + d[1]];
  }, c = [a(t, n)], l = [1], u = [0, 0, 0];
  for (let f = 0; f < s; f++) {
    const h = n + r * (2 * f + 1);
    c.push(a(t / i, h), a(t, h + r)), l.push(i, 1), u.push(f + 1, f + 1);
  }
  return u.push(s), { degree: 2, knots: u, points: c, weights: l };
}
function xM(e, t, n, o) {
  const s = (n - e) / (o - t), r = Math.max(1, Math.ceil(Math.abs(o - t) / 0.6)), i = (o - t) / r, a = [], c = Array(6).fill(0), l = (u) => {
    const f = e + s * (u - t), h = Math.cos(u), d = Math.sin(u);
    return { p: [f * h, f * d], d: [s * h - f * d, s * d + f * h], e: [-2 * s * d - f * h, 2 * s * h - f * d] };
  };
  for (let u = 0; u < r; u++) {
    const f = l(t + i * u), h = l(t + i * (u + 1)), d = (m) => [m(0), m(1)];
    a.push(...u ? [] : [d((m) => f.p[m])], d((m) => f.p[m] + f.d[m] * i / 5), d((m) => f.p[m] + 2 * f.d[m] * i / 5 + f.e[m] * i * i / 20), d((m) => h.p[m] - 2 * h.d[m] * i / 5 + h.e[m] * i * i / 20), d((m) => h.p[m] - h.d[m] * i / 5), d((m) => h.p[m])), c.push(...Array(5).fill(u + 1));
  }
  return c.push(r), { degree: 5, knots: c, points: a };
}
function Kd(e, t, n, o) {
  const s = e.sheet.stitch(t, { tolerance: 1e-5 * Math.max(1, n) });
  if (s.kind !== "solid")
    throw new B("kernel-failure", "The faces of the helical body did not close to a solid.");
  const { solid: r } = s, i = e.volume(r);
  if (!e.isValid(r) || !(i > 0) || o !== void 0 && !(Math.abs(i / o - 1) <= 2e-5))
    throw r.dispose(), new B("kernel-failure", `The helical body came out wrong (volume ${i}${o === void 0 ? "" : `, expected ${o}`}).`);
  return r;
}
function Wd(e, t) {
  const n = e.extrude(t, 1), o = e.topology(n).faces.find((s) => s.surface === "plane" && s.normal[2] < -0.999);
  if (!o)
    throw new B("kernel-failure", "The end face of the helical body could not be made.");
  return e.sheet.facesOf(n, [o.index]);
}
const qd = (e) => e * 180 / Math.PI, gr = 2;
function vM(e, t) {
  return e.scope(() => {
    const { crestRadius: n, rootRadius: o, crest: s, root: r, pitch: i, from: a, to: c, left: l } = t, u = l ? -1 : 1, f = 2 * Math.PI / i, h = s / 2, d = (i - r) / 2, m = e.translate(e.box([4 * n, 4 * n, c - a]), [0, 0, (a + c) / 2]), p = [[n, -h, n, h], [n, h, o, d], [o, d, o, d + r], [o, -d, n, -h]], b = i / gr, g = (N) => (N % b + b) % b, y = [a, c].flatMap((N) => [h, -h, d, -d].map((k) => g(N + k))).sort((N, k) => N - k);
    let w = 0, M = -1;
    y.forEach((N, k) => {
      const C = k + 1 < y.length ? y[k + 1] : y[0] + b;
      C - N > M && (M = C - N, w = g((N + C) / 2));
    });
    const x = u * 2 * Math.PI / gr, { knots: $, values: [E, v, A] } = Xd(1 / gr, [(N) => Math.cos(x * N), (N) => Math.sin(x * N), (N) => b * N]), S = [];
    for (const [N, k, C, P] of p) {
      const _ = Math.min(k, P), F = Math.max(k, P);
      for (let O = Math.floor((a - F - w) / b) - 1; w + O * b + _ < c; O++) {
        const z = w + O * b;
        if (z + b + F <= a)
          continue;
        const D = u * z * f, R = Math.cos(D), L = Math.sin(D), U = e.sheet.nurbs({ degrees: [1, Cn], knots: [[0, 0, 1, 1], $], points: [[N, k], [C, P]].map(([j, X]) => E.map((K, W) => [j * (R * K - L * v[W]), j * (L * K + R * v[W]), z + X + A[W]])) });
        S.push(z + _ > a && z + b + F < c ? U : e.sheet.trim(U, m, "inside"));
      }
    }
    const I = (N) => {
      const k = [];
      for (const [P, _, F, O] of p) {
        const z = [_, ...Array.from({ length: gr + 2 }, (D, R) => N - (w + b * (Math.ceil((N - _ - w) / b) - R))).filter((D) => D > _ && D < O), O];
        for (let D = 0; D + 1 < z.length; D++) {
          const [R, L] = [z[D], z[D + 1]], U = (j) => P + (F - P) * (j - _) / (O - _);
          k.push(P === F ? Hd([0, 0], P, R * f, L * f) : xM(U(R), R * f, U(L), L * f));
        }
      }
      k.forEach((P, _) => {
        k[(_ + 1) % k.length].points[0] = P.points[P.points.length - 1];
      });
      const C = Wd(e, e.profile.path(k[0].points[0], k.map((P) => ({ kind: "nurbs", ...P }))));
      return e.sheet.translate(e.sheet.rotate(u > 0 ? e.sheet.mirror(C, [0, 1, 0]) : C, [0, 0, 1], qd(u * N * f)), [0, 0, N]);
    };
    return Kd(e, [...S, I(a), I(c)], n, Vp(t));
  });
}
function $M(e, t) {
  const n = e.extrude(t, 1), o = [];
  for (const s of e.topology(n).edges) {
    if (s.points.some((d) => Math.abs(d[2]) > 1e-9))
      continue;
    const r = s.points.map((d) => [d[0], d[1]]), i = r[0], a = r[r.length - 1];
    if (s.curve === "line") {
      o.push({ degree: 1, knots: [0, 0, 1, 1], points: [i, a] });
      continue;
    }
    if (s.curve !== "circle" || !s.center || s.radius === void 0)
      throw new B("unsupported", "A coil can be wound exactly from profiles of straight lines and circular arcs only.");
    const c = [s.center[0], s.center[1]], l = (d) => Math.atan2(d[1] - c[1], d[0] - c[0]);
    let u = 0;
    for (let d = 1; d < r.length; d++) {
      let m = l(r[d]) - l(r[d - 1]);
      m > Math.PI && (m -= 2 * Math.PI), m < -Math.PI && (m += 2 * Math.PI), u += m;
    }
    s.closed && (u = Math.sign(u || 1) * 2 * Math.PI);
    const f = Math.max(1, Math.ceil(Math.abs(u) / Math.PI - 1e-9)), h = l(i);
    for (let d = 0; d < f; d++) {
      const m = Hd(c, s.radius, h + u * d / f, h + u * (d + 1) / f);
      s.closed || (d || (m.points[0] = i), d === f - 1 && (m.points[m.points.length - 1] = a)), o.push(m);
    }
  }
  return o;
}
function aa(e, t, n) {
  const o = e.profile.bounds(t);
  return Gp(n, o.min, o.max), e.scope(() => {
    const { turns: s, pitch: r } = n, i = n.left ? -1 : 1, a = (m) => i * 2 * Math.PI * s * m, c = (m) => Xp(n, m), l = (m) => Ih(n, c(m)), u = $M(e, t), f = Math.max(1, Math.ceil(s * gr - 1e-9)), h = [];
    for (let m = 0; m < f; m++) {
      const p = (E) => (m + E) / f, { knots: b, values: [g, y, w, M, x, $] } = Xd(s / f, [(E) => Math.sin(a(p(E))), (E) => c(p(E)) * Math.cos(a(p(E))), (E) => c(p(E)) * Math.sin(a(p(E))), (E) => l(p(E)), (E) => r * s * p(E), (E) => Math.cos(a(p(E)))]);
      for (const E of u)
        h.push(e.sheet.nurbs({ degrees: [E.degree, Cn], knots: [E.knots, b], points: E.points.map(([v, A]) => $.map((S, I) => [y[I] + v * S, w[I] + v * g[I], x[I] + A * M[I]])), weights: E.weights ? E.weights.map((v) => $.map(() => v)) : null }));
    }
    const d = (m) => {
      const p = e.sheet.rotate(Wd(e, e.profile.translate(l(m) === 1 ? t : e.profile.scale(t, [1, l(m)]), [c(m), 0])), [1, 0, 0], 90);
      return e.sheet.translate(e.sheet.rotate(p, [0, 0, 1], qd(a(m))), [0, 0, r * s * m]);
    };
    return Kd(e, [...h, d(0), d(1)], Math.max(n.radius, n.endRadius));
  });
}
function EM(e, t, n) {
  const o = (s) => t[s % t.length];
  return e.profile.path(o(n[0].from), n.map(({ from: s, sides: r, arc: i, spline: a, starts: c, ends: l }) => {
    const u = o(s + r);
    return i ? { kind: "arc", via: o(s + (r >> 1)), to: u } : a ? { kind: "spline", through: Array.from({ length: r }, (f, h) => o(s + h + 1)), ...c ? { startTangent: c } : {}, ...l ? { endTangent: l } : {} } : { kind: "line", to: u };
  }));
}
function Kl(e, t) {
  const n = (i, [a, c]) => "circle" in i ? Math.hypot(a - i.circle.at[0], c - i.circle.at[1]) < i.circle.radius : i.points.reduce((l, [u, f], h) => {
    const [d, m] = i.points[(h + 1) % i.points.length];
    return f > c != m > c && a < (d - u) * (c - f) / (m - f) + u ? !l : l;
  }, !1), o = (i) => "circle" in i ? [i.circle.at[0] + i.circle.radius, i.circle.at[1]] : i.points[0], s = t.map((i) => ({ loop: i, depth: t.filter((a) => a !== i && n(a, o(i))).length })).sort((i, a) => i.depth - a.depth);
  let r;
  for (const { loop: i, depth: a } of s) {
    const c = "circle" in i ? e.profile.translate(e.profile.circle(i.circle.radius), i.circle.at) : i.curves ? EM(e, i.points, i.curves) : e.profile.polygon([i.points]);
    r = r ? a % 2 ? e.profile.subtract(r, c) : e.profile.union(r, c) : c;
  }
  return r;
}
const jc = (e, t, n) => n === 2 ? t : e.rotate(t, [1, 1, 1], n === 0 ? 120 : 240);
function SM(e, t, n) {
  const { radius: o, pitch: s, turns: r, left: i } = t, a = i ? -1 : 1, c = s / (2 * Math.PI), l = { radius: o, endRadius: o, pitch: s, turns: r, left: i, segments: 48 }, u = e.profile.circle(n), f = (1.5 * n * c / o + 0.05 * n) / (o - n), h = (f * (o + n)) ** 2 / (2 * o), d = Math.min(1.2 * n, s * o / Math.hypot(o, c) / 2);
  if (!(d > 1.02 * n + h))
    return aa(e, u, l);
  const m = e.translate(e.rotate(aa(e, u, { ...l, turns: r + f / Math.PI }), [0, 0, 1], -a * f * 180 / Math.PI), [0, 0, -f * c]), p = 2 * f * (o + n) + n / 2, b = (g) => e.translate(e.rotate(e.translate(e.box([2 * d, p, 2 * d]), [0, g * p / 2, 0]), [1, 0, 0], Math.atan2(c, a * o) * 180 / Math.PI), [o, 0, 0]);
  return e.subtract(m, b(-1), e.translate(e.rotate(b(1), [0, 0, 1], a * r * 360), [0, 0, r * s]));
}
function Yd(e, t) {
  const { radius: n, pitch: o, turns: s, left: r, start: i, base: a, section: c } = t, l = (d) => {
    const m = i ? e.rotate(d, [0, 0, 1], i * 180 / Math.PI) : d;
    return a ? e.translate(m, [0, 0, a]) : m;
  }, u = () => Kl(e, "loops" in c ? c.loops.map((d) => Wp(d, 1e-5 * Math.max(1, n))) : []);
  if (!o)
    return l(e.revolve("wire" in c ? e.profile.translate(e.profile.circle(c.wire), [n, 0]) : u(), s * 360));
  if ("wire" in c)
    return l(SM(e, t, c.wire));
  const f = { radius: n, endRadius: n, pitch: o, turns: s, left: r }, h = e.profile.polygon(c.loops.map((d) => d.map(([m, p]) => [m - n, p / Ih(f, n)])));
  return l(aa(e, h, f));
}
function AM(e) {
  const t = e.flatMap((n, o) => {
    if ("circle" in n)
      return [{ id: `c${o}`, far: ([a, c]) => Math.abs(Math.hypot(a - n.circle.at[0], c - n.circle.at[1]) - n.circle.radius) }];
    const { points: s } = n, r = s.length, i = n.curves ?? s.map((a, c) => ({ from: c, sides: 1 }));
    return i.map(({ from: a, sides: c }, l) => ({ id: `s${o}.${l}.${i.length}`, far: ([u, f]) => {
      let h = 1 / 0;
      for (let d = a; d < a + c; d++) {
        const [m, p] = s[d % r], [b, g] = s[(d + 1) % r], y = b - m, w = g - p, M = Math.max(0, Math.min(1, ((u - m) * y + (f - p) * w) / (y * y + w * w)));
        h = Math.min(h, Math.hypot(u - m - M * y, f - p - M * w));
      }
      return h;
    } }));
  });
  return (n) => {
    let o = "", s = 1 / 0;
    for (const r of t) {
      const i = r.far(n);
      i < s && (s = i, o = r.id);
    }
    return o ? { d: 0, id: o } : void 0;
  };
}
function TM(e, t, n) {
  const { radius: o, pitch: s, turns: r, left: i, start: a, base: c, section: l } = n, u = i ? -1 : 1, f = 2 * Math.PI, h = s ? Math.max(1, Math.ceil(r * 2 - 1e-9)) : 1, d = "loops" in l ? l.loops.flatMap((m, p) => m.map((b, g) => ({ id: `s${p}.${g}.${m.length}`, a: b, b: m[(g + 1) % m.length] }))) : [];
  return e.nameFaces(t, e.topology(t).faces.map(({ surface: m, point: [p, b, g], normal: y }) => {
    const w = Math.hypot(p, b), M = (y[1] * p - y[0] * b) / w * u;
    if (m === "plane" && Math.abs(M) > 0.5)
      return M > 0 ? "t" : "b";
    const x = (u * (Math.atan2(b, p) - a) / f % 1 + 1) % 1;
    let $ = { d: 1 / 0, turn: 0, id: "c" };
    for (let E = -1; E <= (s ? r + 1 : 0); E++) {
      const v = g - c - s * (x + E);
      if ("wire" in l) {
        const A = Math.abs(Math.hypot(w - o, v) - l.wire);
        A < $.d && ($ = { d: A, turn: E, id: "c" });
      }
      for (const { id: A, a: S, b: I } of d) {
        const N = I[0] - S[0], k = I[1] - S[1], C = Math.max(0, Math.min(1, ((w - S[0]) * N + (v - S[1]) * k) / (N * N + k * k))), P = Math.hypot(w - S[0] - C * N, v - S[1] - C * k);
        P < $.d && ($ = { d: P, turn: E, id: A });
      }
    }
    return `l${Math.max(0, Math.min(h - 1, Math.floor((x + $.turn) / r * h)))}.${$.id}`;
  }));
}
function IM({ steps: e, section: t }) {
  const n = (o) => Math.sin(2 * Math.PI / o) / (2 * Math.PI / o);
  return 1 / n(e) / n("wire" in t ? t.sides : Math.max(16, ...t.loops.map((o) => o.length)));
}
function PM(e, t, n) {
  const o = Al(t, n);
  if (!(o?.kind !== "layers" && o?.kind !== "wound"))
    try {
      let s = 0;
      for (let c = 0; c < n.length; c += 3) {
        const [l, u, f] = [0, 1, 2].map((h) => [0, 1, 2].map((d) => t[3 * n[c + h] + d]));
        s += (l[0] * (u[1] * f[2] - u[2] * f[1]) + l[1] * (u[2] * f[0] - u[0] * f[2]) + l[2] * (u[0] * f[1] - u[1] * f[0])) / 6;
      }
      if (o.kind === "wound") {
        const c = Yd(e, o), l = e.volume(c) / s;
        return l > 1 - 1e-3 && l < IM(o) + 1e-3 ? TM(e, c, o) : void 0;
      }
      let r = 0;
      const i = o.layers.map(({ from: c, to: l, loops: u }, f) => {
        for (const h of u)
          r += (l - c) * ("circle" in h ? (Math.PI - h.circle.sides / 2 * Math.sin(2 * Math.PI / h.circle.sides)) * h.circle.radius ** 2 : h.curves ? Kp(h.points, h.curves).area : 0);
        return e.translate(to(e, e.extrude(Kl(e, u), l - c), AM(u), o.layers.length > 1 ? `l${f}.` : ""), [0, 0, c]);
      }), a = i.length > 1 ? e.union(i[0], ...i.slice(1)) : i[0];
      return Math.abs(e.volume(a) - s) > r * 1.01 + 1e-6 * s ? void 0 : jc(e, a, o.axis);
    } catch (s) {
      if (s instanceof B)
        return;
      throw s;
    }
}
function NM(e, t, n, o = !1) {
  let s;
  try {
    s = o ? { kind: "faces", ...Ph(t, n) } : Hp(t, n);
  } catch (r) {
    throw new B("unsupported", r instanceof Error ? r.message : String(r), { cause: r });
  }
  if (s.kind === "turned") {
    const r = e.revolve(e.profile.polygon(s.contours), 360);
    return jc(e, s.at.some((i) => i !== 0) ? e.translate(r, [s.at[0], s.at[1], 0]) : r, s.axis);
  }
  if (s.kind === "wound")
    return Yd(e, s);
  if (s.kind === "layers") {
    const [r, ...i] = s.layers.map(({ from: a, to: c, loops: l }) => e.translate(e.extrude(Kl(e, l), c - a), [0, 0, a]));
    return jc(e, i.length ? e.union(r, ...i) : r, s.axis);
  }
  return e.polyhedron(s.points, s.faces.map((r) => r.holes.length ? r : r.outer), { tolerance: 2e-5 });
}
const _M = 1e-4;
function kM(e) {
  const { transform: { position: t, rotation: n, scale: o }, positions: s, indices: r } = e;
  if (s.length > 108 || r.length !== 36 || n.some((u) => u) || o.some((u) => u !== 1))
    return;
  const i = [1 / 0, 1 / 0, 1 / 0], a = [-1 / 0, -1 / 0, -1 / 0];
  s.forEach((u, f) => {
    i[f % 3] = Math.min(i[f % 3], u), a[f % 3] = Math.max(a[f % 3], u);
  });
  const c = 1e-6 * Math.max(1, ...a.map((u, f) => u - i[f])), l = /* @__PURE__ */ new Set();
  for (let u = 0; u < s.length; u += 3) {
    let f = "";
    for (let h = 0; h < 3; h++) {
      const d = s[u + h];
      if (Math.abs(d - i[h]) <= c)
        f += "0";
      else if (Math.abs(d - a[h]) <= c)
        f += "1";
      else
        return;
    }
    l.add(f);
  }
  return l.size === 8 ? { id: e.id, lo: i.map((u, f) => u + t[f]), hi: a.map((u, f) => u + t[f]) } : void 0;
}
const CM = (e) => e.transform.position.every((t) => !t) && e.transform.rotation.every((t) => !t) && e.transform.scale.every((t) => t === 1);
function Zd(e, t) {
  const n = e.nodes[t];
  if (n.kind !== "boolean" || n.operation !== "union" || n.useHoleRoles)
    return;
  const o = [], s = [], r = (i) => {
    const a = e.nodes[i], c = a.kind === "mesh" && !a.surface ? kM(a) : void 0;
    c ? o.push(c) : a.kind === "boolean" && a.operation === "union" && !a.useHoleRoles && CM(a) ? a.inputs.forEach(r) : s.push(i);
  };
  return n.inputs.forEach(r), { boxes: o, others: s };
}
function Jd(e, t) {
  const n = Zd(e, t)?.boxes;
  if (!n || n.length < 2)
    return;
  const o = 1e-5, s = 5e-4, r = (c) => n.some(({ lo: l, hi: u }) => c.every((f, h) => f > l[h] && f < u[h])), i = [];
  for (let c = 0; c < n.length; c++)
    for (let l = 0; l < c; l++) {
      const u = n[c], f = n[l], h = [0, 1, 2].map((M) => Math.abs(u.hi[M] - f.lo[M]) < o ? 1 : Math.abs(f.hi[M] - u.lo[M]) < o ? -1 : u.hi[M] > f.lo[M] && f.hi[M] > u.lo[M] ? 0 : NaN);
      if (h.some(Number.isNaN) || h.filter(Boolean).length !== 2)
        continue;
      const d = h.indexOf(0), [m, p] = [(d + 1) % 3, (d + 2) % 3], b = Math.max(u.lo[d], f.lo[d]), g = Math.min(u.hi[d], f.hi[d]);
      if (g - b < o || i.some((M) => M.axis === d && Math.abs(M.lo - u.lo[d]) < o && Math.abs(M.hi - u.hi[d]) < o))
        continue;
      const y = [0, 0, 0];
      if (y[m] = h[m] > 0 ? u.hi[m] : u.lo[m], y[p] = h[p] > 0 ? u.hi[p] : u.lo[p], [0.02, 0.5, 0.98].some((M) => [1, -1].every((x) => {
        const $ = [...y];
        return $[d] = b + (g - b) * M, $[m] += x * h[m] * s, $[p] -= x * h[p] * s, !r($);
      })))
        for (const M of [u, f])
          i.push({ axis: d, lo: M.lo[d], hi: M.hi[d] });
    }
  if (!i.length)
    return;
  const a = { ...e.nodes };
  for (const { id: c, lo: l, hi: u } of n) {
    const f = [0, 1, 2].map((m) => i.some((p) => p.axis !== m && Math.abs(p.lo - l[p.axis]) < o && Math.abs(p.hi - u[p.axis]) < o));
    if (!f.some(Boolean))
      continue;
    const h = a[c], d = h.transform.position;
    a[c] = { ...h, positions: h.positions.map((m, p) => {
      const b = p % 3, g = (l[b] + u[b]) / 2 - d[b];
      return f[b] ? m + Math.sign(m - g) * _M : m;
    }) };
  }
  return { ...e, nodes: a };
}
function Nu(e, t) {
  let n = e;
  const o = /* @__PURE__ */ new Set(), s = (r) => {
    o.has(r) || !n.nodes[r] || (o.add(r), n = Jd(n, r) ?? n, Go(n.nodes[r]).forEach(s));
  };
  return s(t), n;
}
const OM = 8, FM = 2e6;
function zM(e, t = 1e-6) {
  const n = [0, 1, 2].map((y) => e.flatMap((w) => [w.lo[y], w.hi[y]]).sort((w, M) => w - M).reduce((w, M) => ((!w.length || M - w[w.length - 1] > t) && w.push(M), w), [])), o = n.map((y) => y.length - 1);
  if (o.some((y) => y < 1) || o[0] * o[1] * o[2] > FM)
    return;
  const s = (y, w) => {
    const M = n[y];
    let x = 0, $ = M.length - 1;
    for (; x < $; ) {
      const E = x + $ + 1 >> 1;
      M[E] <= w + t / 2 ? x = E : $ = E - 1;
    }
    return x;
  }, r = new Uint32Array(o[0] * o[1] * o[2]), i = (y) => y.some((w, M) => w < 0 || w >= o[M]) ? 0 : r[(y[2] * o[1] + y[1]) * o[0] + y[0]];
  let a = 0;
  for (const [y, { lo: w, hi: M }] of e.entries()) {
    const x = [0, 1, 2].map((E) => s(E, w[E])), $ = [0, 1, 2].map((E) => s(E, M[E]));
    for (let E = x[2]; E < $[2]; E++)
      for (let v = x[1]; v < $[1]; v++)
        for (let A = x[0]; A < $[0]; A++) {
          const S = (E * o[1] + v) * o[0] + A;
          r[S] || (r[S] = y + 1, a += (n[0][A + 1] - n[0][A]) * (n[1][v + 1] - n[1][v]) * (n[2][E + 1] - n[2][E]));
        }
  }
  const c = [], l = /* @__PURE__ */ new Map(), u = [], f = /* @__PURE__ */ new Set(), h = (y) => (y[2] * (o[1] + 1) + y[1]) * (o[0] + 1) + y[0], d = (y) => {
    const w = y % (o[0] + 1), M = (y - w) / (o[0] + 1), x = M % (o[1] + 1);
    return [w, x, (M - x) / (o[1] + 1)];
  }, m = (y) => {
    const w = d(y);
    let M = l.get(y);
    return M === void 0 && (M = c.push([n[0][w[0]], n[1][w[1]], n[2][w[2]]]) - 1, l.set(y, M)), M;
  };
  for (let y = 0; y < 3; y++) {
    const w = (y + 1) % 3, M = (y + 2) % 3, x = o[w], $ = o[M];
    for (let E = 0; E <= o[y]; E++)
      for (const v of [0, 1]) {
        const A = new Uint32Array(x * $);
        let S = !1;
        for (let N = 0; N < $; N++)
          for (let k = 0; k < x; k++) {
            const C = [0, 0, 0];
            C[y] = E, C[w] = k, C[M] = N;
            const P = i(C);
            C[y] = E - 1;
            const _ = i(C);
            (v ? _ && !P : P && !_) && (A[N * x + k] = v ? _ : P, S = !0);
          }
        if (!S)
          continue;
        const I = new Int32Array(x * $).fill(-1);
        for (let N = 0; N < A.length; N++) {
          if (!A[N] || I[N] >= 0)
            continue;
          const k = [N];
          I[N] = N;
          let C = A[N];
          for (let L = 0; L < k.length; L++) {
            const U = k[L] % x, j = (k[L] - U) / x;
            C = Math.min(C, A[k[L]]);
            for (const [X, K] of [[U - 1, j], [U + 1, j], [U, j - 1], [U, j + 1]])
              X >= 0 && K >= 0 && X < x && K < $ && A[K * x + X] && I[K * x + X] < 0 && (I[K * x + X] = N, k.push(K * x + X));
          }
          const P = /* @__PURE__ */ new Map(), _ = (L, U) => U * (x + 1) + L, F = (L, U) => L >= 0 && U >= 0 && L < x && U < $ && I[U * x + L] === N;
          let O = !1;
          const z = (L, U) => {
            P.has(L) && (O = !0), P.set(L, U);
          };
          for (const L of k) {
            const U = L % x, j = (L - U) / x;
            F(U, j - 1) || z(_(U, j), _(U + 1, j)), F(U + 1, j) || z(_(U + 1, j), _(U + 1, j + 1)), F(U, j + 1) || z(_(U + 1, j + 1), _(U, j + 1)), F(U - 1, j) || z(_(U, j + 1), _(U, j));
          }
          if (O)
            return;
          let D = [];
          const R = [];
          for (; P.size; ) {
            const [L] = P.keys(), U = [];
            for (let W = L; P.has(W); ) {
              U.push(W);
              const oe = P.get(W);
              P.delete(W), W = oe;
            }
            const j = (W) => [W % (x + 1), Math.floor(W / (x + 1))];
            let X = 0;
            const K = U.map((W, oe) => {
              const [ie, G] = j(U[(oe || U.length) - 1]), [H, te] = j(W), [Q, ae] = j(U[(oe + 1) % U.length]), be = [0, 0, 0];
              X += H * ae - Q * te, be[y] = E, be[w] = H, be[M] = te;
              const Te = h(be);
              return (H - ie) * (ae - te) !== (te - G) * (Q - H) && f.add(Te), Te;
            });
            v || K.reverse(), X > 0 ? D = K : R.push(K);
          }
          u.push({ outer: D, holes: R, box: C - 1, side: 2 * y + v });
        }
      }
  }
  const p = (y) => y.filter((w) => f.has(w)).map(m), b = u.map((y) => ({ ...y, outer: p(y.outer), holes: y.holes.map(p) })), g = /* @__PURE__ */ new Set();
  for (const { outer: y, holes: w } of b)
    for (const M of [y, ...w])
      for (let x = 0; x < M.length; x++) {
        const $ = `${M[x]},${M[(x + 1) % M.length]}`;
        if (g.has($))
          return;
        g.add($);
      }
  for (const y of g) {
    const [w, M] = y.split(",");
    if (!g.has(`${M},${w}`))
      return;
  }
  return { points: c, faces: b, volume: a };
}
function RM(e, t, n) {
  const o = zM(t);
  if (!o)
    return;
  const { points: s, faces: r, volume: i } = o;
  try {
    const a = e.polyhedron(s, r.map((f) => f.holes.length ? f : f.outer), { tolerance: 1e-6 });
    if (Math.abs(e.volume(a) / i - 1) > 1e-9 || !e.isValid(a))
      return;
    if (!n)
      return a;
    const c = e.topology(a).faces, l = s.reduce((f, h) => Math.max(f, ...h.map(Math.abs)), 1);
    if (c.length !== r.length || c.some(({ normal: f, point: h }, d) => {
      const { side: m, outer: p } = r[d], b = m >> 1;
      return f[b] * (m & 1 ? 1 : -1) < 0.999 || Math.abs(h[b] - s[p[0]][b]) > 1e-6 * l;
    }))
      return;
    const u = e.nameFaces(a, r.map(({ box: f, side: h }) => qt(t[f].id, `p${h}.6`)));
    return e.nameFaces(u, ra(e.topology(u)));
  } catch (a) {
    if (a instanceof B)
      return;
    throw a;
  }
}
const ft = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], ct = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ms = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Rt = (e) => Math.hypot(e[0], e[1], e[2]), Gc = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Uo = (e) => Gc(e, 1 / (Rt(e) || 1));
function DM(e, { edges: t, faces: n }, o, s, r) {
  const i = t[o];
  if (i?.curve !== "line" || i.faces.length !== 2)
    return;
  const a = r ? i.faces.map((P) => r(P)) : void 0, c = a && (a[0] ?? (a[1] && [a[1][1], a[1][0]]));
  if (r && (!c || a[0] && a[1]))
    return;
  const [l, u] = c ?? [s, s], [f, h] = i.faces.map((P) => n[P]);
  if (f.surface !== "plane" || h.surface !== "plane")
    return;
  const d = i.points[0], m = i.points[i.points.length - 1], p = Rt(ft(m, d)), b = Uo(ft(m, d)), g = 1e-6 * Math.max(1, p);
  let y = 0;
  const w = [0, 0];
  for (const [P, _, F] of [[0, d, Gc(b, -1)], [1, m, b]]) {
    let O = !0;
    for (const [z, D] of t.entries()) {
      if (z === o)
        continue;
      const R = D.points, L = R.length - 1, U = Rt(ft(R[0], _)) < g ? 0 : Rt(ft(R[L], _)) < g ? L : -1;
      if (U < 0 || L < 1)
        continue;
      const j = Uo(ft(R[U ? L - 1 : 1], R[U]));
      D.curve !== "line" && ct(j, F) > 0.9 && !D.faces.some((X) => i.faces.includes(X)) ? (y++, w[P] = Math.max(w[P], ...R.map((X) => ct(ft(X, _), F)))) : Math.abs(ct(j, F)) > 1e-3 && (O = !1);
    }
    if (!w[P] && !O)
      return;
  }
  if (!y)
    return;
  const M = (P, _) => {
    const F = Uo(ms(P.normal, b));
    return ct(F, _.normal) < 0 ? F : Gc(F, -1);
  }, x = M(f, h), $ = M(h, f);
  if (!(ct(x, h.normal) < -1e-3) || !(ct($, f.normal) < -1e-3))
    return;
  const E = ct(ms(x, $), b) < 0, v = x, A = ms(b, v), S = (P) => [ct(P, v), ct(P, A)], I = (P, _) => [x[0] * P + $[0] * _, x[1] * P + $[1] * _, x[2] * P + $[2] * _], N = Math.max(0.01, Math.min(l, u) * 0.05), k = [I(l + N, -N * u / l), I(-N * l / u, u + N), I(-N * Math.max(1, l / u), -N * Math.max(1, u / l))].map(S), C = e.extrude(e.profile.polygon([E ? [...k].reverse() : k]), p + w[0] + w[1] + (w[0] ? N : 0) + (w[1] ? N : 0));
  return Fi(e, C, v, A, b, [0, 1, 2].map((P) => d[P] - b[P] * (w[0] + (w[0] ? N : 0))));
}
function LM({ edges: e }, t) {
  const n = [];
  for (const [o, s] of e.entries()) {
    if (!s.faces.includes(t))
      continue;
    const r = s.points, i = s.closed ? [] : [r[0], r[r.length - 1]], a = 1e-5 * Math.max(1, ...r[0].map(Math.abs)), c = n.filter((l) => l.ends.some((u) => i.some((f) => Rt(ft(u, f)) < a)));
    n.push({ edges: [...c.flatMap((l) => l.edges), o], ends: [...c.flatMap((l) => l.ends), ...i], size: 0 });
    for (const l of c)
      n.splice(n.indexOf(l), 1);
  }
  for (const o of n) {
    const s = o.edges.flatMap((r) => e[r].points);
    o.size = Rt([0, 1, 2].map((r) => Math.max(...s.map((i) => i[r])) - Math.min(...s.map((i) => i[r]))));
  }
  return n.sort((o, s) => s.size - o.size).map((o) => o.edges);
}
const BM = (e, t) => e.slice(1).reduce((n, o, s) => {
  const r = e[s], i = ft(o, r), a = ct(i, i), c = a ? Math.max(0, Math.min(1, ct(ft(t, r), i) / a)) : 0;
  return Math.min(n, Rt(ft(t, [r[0] + i[0] * c, r[1] + i[1] * c, r[2] + i[2] * c])));
}, 1 / 0);
function Qd(e, t, n, o, s = !1, r = 0) {
  const i = [], a = /* @__PURE__ */ new Set();
  for (const [c, l] of t.faces.entries()) {
    if (l.surface !== "plane" || !t.edges.some((f, h) => f.curve !== "line" && f.curve !== "circle" && f.faces.includes(c) && n.includes(h)))
      continue;
    const u = LM(t, c);
    for (const [f, h] of u.entries())
      if (h.every((d) => n.includes(d) && !a.has(d))) {
        const d = UM(e, t, c, h, o, s, r, f ? u.filter((m) => m !== h).flat().map((m) => ({ edge: m, chosen: n.includes(m) })) : void 0);
        d && (i.push(d), h.forEach((m) => a.add(m)));
      }
  }
  return i.length ? { cuts: i, rest: n.filter((c) => !a.has(c)) } : void 0;
}
function UM(e, { edges: t, faces: n }, o, s, r, i, a, c) {
  const l = Uo(n[o].normal), u = s.map(($) => t[$]), f = u.find(($) => $.curve === "circle") ?? u.find(($) => jM($.points)), h = f && em(f.points);
  if (!h)
    return;
  const d = Uo(ft(f.points[0], h)), m = ms(l, d), p = ($) => {
    const E = ft($, h);
    return [Math.hypot(ct(E, d), ct(E, m)), Math.atan2(ct(E, m), ct(E, d))];
  }, b = Math.max(...u.flatMap(($) => $.points.map((E) => p(E)[0]))), g = 1e-3 * b, y = 2 * Math.PI;
  let w = 0;
  for (const $ of u) {
    if ($.curve === "circle" || $.curve === "line")
      continue;
    const E = $.points.map(p), v = [E[0][1]];
    for (let C = 1; C < E.length; C++)
      v.push(v[C - 1] + E[C][1] - E[C - 1][1] - y * Math.round((E[C][1] - E[C - 1][1]) / y));
    if (E.every((C) => Math.abs(C[0] - E[0][0]) < 1e-5 * b))
      continue;
    const A = E.length - 1, S = v[A] - v[0], I = (E[A][0] - E[0][0]) / S;
    if (!(Math.abs(S) > 0.1 && Math.abs(I) > 1e-6) || E.some((C, P) => Math.abs(C[0] - E[0][0] - I * (v[P] - v[0])) > g))
      return;
    const N = $.faces.find((C) => C !== o);
    if (!t.some((C) => C.faces.includes(N) && C.points.some((P) => {
      const [_, F] = p(P), O = ((F - v[0]) * Math.sign(S) % y + y) % y;
      return O < Math.abs(S) && Math.abs(_ - E[0][0] - I * Math.sign(S) * O) > 10 * g;
    })))
      return;
    w++;
  }
  if (!w || !(r < b))
    return;
  const M = Math.max(0.05, r * 0.1);
  if (c) {
    const $ = Math.min(...u.flatMap((N) => N.points.map((k) => p(k)[0]))), E = Math.max(...t.flatMap((N) => N.points.map((k) => -ct(ft(k, h), l))));
    if (!($ > g) || !(r < E) || c.some(({ edge: N, chosen: k }) => BM(t[N].points, h) <= $ + r * (k ? 2 : 1) + g))
      return;
    const v = (N) => Fi(e, a ? e.rotate(N, [0, 0, 1], a * 37) : N, d, m, l, h);
    if (!i)
      return v(e.revolve(e.profile.polygon([[[0, -r - $], [$ + r + M, M], [0, M]]]), 360));
    const A = r * (1 + a) * 1e-3, S = e.translate(e.subtract(e.cylinder($ + 3 * r, 6 * r), e.cylinder($ - A, 8 * r)), [0, 0, A - 3 * r]), I = e.topology(S).edges.flatMap((N, k) => N.points.every((C) => Math.abs(C[2] - A) < 1e-6 * Math.max(1, r) && Math.hypot(C[0], C[1]) < $ + r) ? [k] : []);
    return v(e.subtract(e.translate(e.cylinder($ + r + M, r + M), [0, 0, (M - r) / 2]), e.fillet(S, r, { edgeIndices: I })));
  }
  if (i) {
    const $ = e.fillet(e.translate(e.cylinder(b, 6 * r), [0, 0, -3 * r]), r, { faceNormal: [0, 0, 1] });
    return Fi(e, e.subtract(e.translate(e.cylinder(b + M, r + M), [0, 0, (M - r) / 2]), $), d, m, l, h);
  }
  const x = e.revolve(e.profile.polygon([[[Math.max(0, b - r - M), M], [b + M, -r - M], [b + M, M]]]), 360);
  return Fi(e, x, d, m, l, h);
}
function em(e) {
  if (e.length < 3)
    return;
  const t = e[0], n = ft(e[Math.floor(e.length / 3)], t), o = ft(e[Math.floor(e.length * 2 / 3)], t), s = ms(n, o), r = ct(s, s);
  if (!(r > 1e-18))
    return;
  const i = ms(s, n), a = ms(o, s), c = ct(o, o) / (2 * r), l = ct(n, n) / (2 * r);
  return [0, 1, 2].map((u) => t[u] + i[u] * c + a[u] * l);
}
function jM(e) {
  const t = e.length > 4 ? em(e) : void 0;
  if (!t)
    return !1;
  const n = Rt(ft(e[0], t));
  return e.every((o) => Math.abs(Rt(ft(o, t)) - n) < 1e-6 * n) && Rt(ft(e[e.length - 1], e[0])) > 0.05 * n;
}
function Fi(e, t, n, o, s, r) {
  const i = n[0] + o[1] + s[2], a = Math.acos(Math.max(-1, Math.min(1, (i - 1) / 2)));
  let c = [o[2] - s[1], s[0] - n[2], n[1] - o[0]], l = t;
  return a > 1e-12 && (Rt(c) < 1e-6 && (c = [[n[0] + 1, n[1], n[2]], [o[0], o[1] + 1, o[2]], [s[0], s[1], s[2] + 1]].reduce((f, h) => Rt(h) > Rt(f) ? h : f)), l = e.rotate(l, Uo(c), a * 180 / Math.PI)), e.translate(l, r);
}
function tm({ edges: e, faces: t }, n) {
  if ("edgeIndices" in n)
    return n.edgeIndices;
  const o = Uo(n.faceNormal), s = t.flatMap((r, i) => r.surface === "plane" && Rt(ft(Uo(r.normal), o)) < 1e-6 ? [i] : []);
  return s.length === 1 ? e.flatMap((r, i) => r.faces.includes(s[0]) ? [i] : []) : void 0;
}
function nm(e, t, n, o, s) {
  let r;
  for (let i = 0; i < 3; i++) {
    const a = n(i);
    if (!a)
      return;
    const { cuts: c, rest: l } = a;
    r ?? (r = l.length ? o(l) : t);
    try {
      const u = e.subtract(r, ...c);
      if (e.solidCount(u) === e.solidCount(t) && e.volume(u) < e.volume(r) && e.isValid(u))
        return u;
    } catch (u) {
      if (!(u instanceof B))
        throw u;
    }
  }
  throw s;
}
function GM(e, t, n, o) {
  try {
    return e.fillet(t, n, o);
  } catch (s) {
    if (!(s instanceof B) || s.code !== "kernel-failure" || !o || o === "all" || typeof n != "number")
      throw s;
    const r = e.topology(t), i = tm(r, o), a = i && nm(e, t, (c) => Qd(e, r, i, n, !0, c), (c) => e.fillet(t, n, { edgeIndices: c }), s);
    if (!a)
      throw s;
    return a;
  }
}
function Gr(e, t, n, o, s) {
  try {
    return e.chamfer(t, n, o, s);
  } catch (r) {
    if (!(r instanceof B) || r.code !== "kernel-failure" || !o || o === "all")
      throw r;
    const i = e.topology(t), a = tm(i, o);
    if (!a)
      throw r;
    const c = s && ("faceIndices" in s.reference ? s.reference.faceIndices : void 0);
    if (s && !c)
      throw r;
    const l = s ? void 0 : nm(e, t, (g) => Qd(e, i, a, n, !1, g), (g) => Gr(e, t, n, { edgeIndices: g }), r);
    if (l)
      return l;
    const u = (g) => {
      if (!s)
        return n;
      if (s.distance2 !== void 0)
        return s.distance2;
      const [y, w] = i.edges[g].faces.map(($) => i.faces[$].normal), M = Math.PI - Math.acos(Math.max(-1, Math.min(1, ct(y, w)))), x = s.angle * Math.PI / 180;
      return n * Math.sin(x) / Math.sin(Math.PI - M - x);
    }, f = [], h = [];
    for (const g of a) {
      const y = DM(e, i, g, n, c && ((w) => c.includes(w) ? [n, u(g)] : void 0));
      y ? f.push(y) : h.push(g);
    }
    if (!f.length)
      throw r;
    const d = e.bbox(t), m = Math.min(...i.edges.filter((g, y) => a.includes(y)).flatMap((g) => g.faces.flatMap((y) => i.edges.filter((w) => w.faces.includes(y) && w.curve === "line").map((w) => w.length))), Rt(ft(d.max, d.min)));
    if (Math.max(n, ...a.map(u)) >= m || a.some((g) => !(u(g) > 0)))
      throw r;
    const p = h.length ? e.chamfer(t, n, { edgeIndices: h }, s) : t, b = e.subtract(p, ...f);
    if (e.solidCount(b) !== e.solidCount(p) || !(e.volume(b) < e.volume(p)))
      throw r;
    return b;
  }
}
const nc = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function Vc(e, t) {
  const n = [], o = [], s = new Ks(), r = new Uint32Array(e.positions.length / 3);
  for (let a = 0; a < r.length; a++) {
    const c = Math.round(e.positions[3 * a] * 1e6), l = Math.round(e.positions[3 * a + 1] * 1e6), u = Math.round(e.positions[3 * a + 2] * 1e6);
    let f = s.get(c, l, u);
    f === void 0 && (f = n.length / 3, s.set(c, l, u, f), n.push(nc(e.positions[3 * a]), nc(e.positions[3 * a + 1]), nc(e.positions[3 * a + 2]))), r[a] = f;
  }
  const i = /* @__PURE__ */ new Map();
  for (let a = 0; a < e.indices.length; a += 3) {
    const c = r[e.indices[a]], l = r[e.indices[a + 1]], u = r[e.indices[a + 2]];
    if (!(c === l || l === u || u === c)) {
      o.push(c, l, u);
      for (const f of [Fo(c, l), Fo(l, u), Fo(u, c)])
        i.set(f, (i.get(f) ?? 0) + 1);
    }
  }
  for (const [a, c] of i) {
    const l = Math.floor(a / 67108864), u = a - l * 67108864;
    if (c !== 1 || i.get(Fo(u, l)) !== 1)
      throw new B("kernel-failure", T`${t}: the exact tessellation is not a closed surface, so it cannot be displayed.`);
  }
  if (n.length > Nh || o.length > _h)
    throw new B("unsupported", T`${t}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`);
  if (o.length < 12)
    throw new B("kernel-failure", T`${t}: the exact result has no displayable solid.`);
  return { positions: n, indices: o };
}
function vn(e, t, n, o = Or) {
  if (Fy(t))
    for (const s of [!0, !1])
      try {
        const r = Sn(e, t, { ...o, bands: s });
        if (!r)
          break;
        if (r.bands && r.planarFallbacks)
          continue;
        return Vc(r, n);
      } catch (r) {
        if (r instanceof B && r.code === "unsupported")
          throw r;
      }
  return Vc(e.tessellate(t, o), n);
}
function Vr({ positions: e, indices: t }) {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const [s, r, i] = [3 * t[o], 3 * t[o + 1], 3 * t[o + 2]];
    n += e[s] * (e[r + 1] * e[i + 2] - e[r + 2] * e[i + 1]) - e[s + 1] * (e[r] * e[i + 2] - e[r + 2] * e[i]) + e[s + 2] * (e[r] * e[i + 1] - e[r + 1] * e[i]);
  }
  return n / 6;
}
class Zs extends B {
  constructor(n, o, s, r = T("It was not used, and nothing was changed.")) {
    const i = s ?? T("Change the order in which its parts are joined, or export STL.");
    super("kernel-failure", `${o} ${r} ${i}`);
    we(this, "bodyName");
    we(this, "finding");
    we(this, "wayOut");
    this.bodyName = n, this.finding = o, this.name = "CrossCheckError", this.wayOut = i;
  }
}
const ka = /* @__PURE__ */ new WeakMap();
function om(e, t, n) {
  ka.set(e, { mesh: t, ...n ? { observe: n } : {}, volumes: /* @__PURE__ */ new WeakMap(), moved: /* @__PURE__ */ new WeakMap(), seen: /* @__PURE__ */ new Map(), agreed: /* @__PURE__ */ new Set() });
}
const _u = 64;
function VM(e, t) {
  const n = {}, o = (s) => {
    n[s] || (n[s] = e.nodes[s], Go(e.nodes[s]).forEach(o));
  };
  return o(t), Oh({ ...e, roots: [t], nodes: n, assembly: void 0 });
}
const XM = (e) => ka.has(e), ku = (e) => {
  const t = Math.abs(e) * 100;
  return t >= 10 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toPrecision(2);
}, br = (e, t) => Math.max(...[0, 1, 2].flatMap((n) => [Math.abs(e.min[n] - t.min[n]), Math.abs(e.max[n] - t.max[n])])), Js = (e) => Math.max(...[0, 1, 2].flatMap((t) => [Math.abs(e.min[t]), Math.abs(e.max[t])]));
function Xc(e, t, n = 5, o = 1 / 0) {
  const s = e.bbox(t), r = [...s.min], i = [...s.max], { positions: a } = e.tessellate(t, { tolerance: Math.min(o, Math.max(...r.map((c, l) => i[l] - c)) * 2e-4), angleDeg: n });
  for (let c = 0; c < a.length; c++)
    r[c % 3] = Math.min(r[c % 3], a[c]), i[c % 3] = Math.max(i[c % 3], a[c]);
  return { min: r, max: i };
}
const HM = /* @__PURE__ */ new Set(["plane", "cylinder", "cone", "sphere", "torus"]), KM = (e, t) => e.topology(t).faces.every((n) => HM.has(n.surface)) ? e.bbox(t) : Xc(e, t, 20);
function sm(e, t, n, o = "", s = "", r) {
  const i = e.volume(t);
  let a = e.bbox(t);
  const c = e.solidCount(t), l = Math.max(Js(a), Js(n.bounds)), u = n.area * l * 12e-8 + 1e-7 * n.volume, f = n.faceting.volume + u, h = 4 * n.faceting.sag + l * 1e-6 + 1e-4;
  let d = br(a, n.bounds);
  if (d > h && (a = Xc(e, t), d = br(a, n.bounds)), d > h && (a = Xc(e, t, 20, Math.max(h / 2, l * 1e-5)), d = br(a, n.bounds)), d > h && r) {
    const y = r(), w = br(a, y.bounds);
    y.faceting.sag <= n.faceting.sag / 4 && w <= 0.4 * d && (d = Math.min(w, h));
  }
  const m = i - n.volume, { most: p, least: b } = n.solids, g = Math.abs(m) <= f ? d <= h ? c < b || c > p ? "solids" : void 0 : "box" : m < 0 ? "smaller" : "larger";
  return { id: o, name: s, volume: i, meshVolume: n.volume, volumeLimit: f, boxShift: d, boxLimit: h, solids: c, meshSolids: n.solids, ...g ? { fault: g } : {} };
}
function WM(e) {
  const { name: t, fault: n } = e, o = e.volume / e.meshVolume - 1;
  throw new Zs(t, n === "smaller" ? T`The exact result of “${t}” is ${ku(o)} % smaller than the model.` : n === "larger" ? T`The exact result of “${t}” is ${ku(o)} % larger than the model.` : n === "box" ? T`The exact result of “${t}” reaches ${e.boxShift.toPrecision(2)} mm further or less far than the model.` : T`The exact result of “${t}” has ${e.solids} separate solids, the model has ${e.meshSolids.most}.`);
}
function qM(e, t, n, o, s) {
  const { positions: r, indices: i } = o, a = Vr(o), c = kh(r, i), l = Math.min(1.5 * c.sag, s), u = [1 / 0, 1 / 0, 1 / 0], f = u.map((p) => -p);
  for (let p = 0; p < r.length; p++)
    u[p % 3] = Math.min(u[p % 3], r[p]), f[p % 3] = Math.max(f[p % 3], r[p]);
  const h = Js(n), d = l * c.area + h * h * h * 1e-9 + 1e-6 * Math.abs(a), m = br(n, { min: u, max: f });
  if (!(Math.abs(t - a) <= d && m <= 4 * s + 1e-6 * h))
    throw new B("kernel-failure", T`${e}: the kernel gives it ${t.toPrecision(6)} mm³, but its surface encloses ${a.toPrecision(6)} mm³, so the body in this file is damaged or was read wrongly. It was not imported. Import it as a mesh (STL, 3MF) instead.`);
}
function YM(e, t, n, o, s) {
  const { positions: r, normals: i, indices: a } = e.tessellate(t, { tolerance: o * 1e-3, angleDeg: 10 }), c = o * 1e-6;
  let l = 0, u = 0;
  const f = e.topology(t).faces.flatMap(({ surface: m, point: p, normal: b, radius: g, axis: y }) => {
    const w = (M, x) => ($, E) => {
      for (let A = 0; A < 3; A++)
        E[A] = r[$ + A] - M[A];
      if (x) {
        const A = E[0] * x[0] + E[1] * x[1] + E[2] * x[2];
        for (let S = 0; S < 3; S++)
          E[S] -= A * x[S];
      }
      const v = Math.hypot(E[0], E[1], E[2]);
      if (Math.abs(v - g) > c)
        return !1;
      for (let A = 0; A < 3; A++)
        E[A] /= v;
      return !0;
    };
    return m === "plane" ? [(M, x) => (x[0] = b[0], x[1] = b[1], x[2] = b[2], Math.abs((r[M] - p[0]) * b[0] + (r[M + 1] - p[1]) * b[1] + (r[M + 2] - p[2]) * b[2]) <= c)] : m === "sphere" && g ? [w(p.map((M, x) => M - g * b[x])), w(p.map((M, x) => M + g * b[x]))] : m === "cylinder" && g && y ? [w(y.origin, y.direction)] : [];
  }), h = [0, 1, 2].map(() => [0, 0, 0]);
  let d = 0;
  for (let m = 0; m < a.length; m += 3) {
    const p = [3 * a[m], 3 * a[m + 1], 3 * a[m + 2]], [b, g, y] = p, w = r[g] - r[b], M = r[g + 1] - r[b + 1], x = r[g + 2] - r[b + 2], $ = r[y] - r[b], E = r[y + 1] - r[b + 1], v = r[y + 2] - r[b + 2], A = M * v - x * E, S = x * $ - w * v, I = w * E - M * $, N = Math.hypot(A, S, I);
    if (l += (r[b] * A + r[b + 1] * S + r[b + 2] * I) / 6, u += N / 2, !(N > 0))
      continue;
    let k = !1;
    for (let P = 0; P < f.length && !k; P++) {
      const _ = (d + P) % f.length;
      if (!p.every((O, z) => f[_](O, h[z])))
        continue;
      const F = h.map((O) => (O[0] * A + O[1] * S + O[2] * I) / N);
      if (F.every((O) => Math.abs(O) > 0.9 && O * F[0] > 0)) {
        if (F[0] < 0)
          for (const O of h)
            for (let z = 0; z < 3; z++)
              O[z] *= -1;
        d = _, k = !0;
      }
    }
    k || p.forEach((P, _) => {
      for (let F = 0; F < 3; F++)
        h[_][F] = i[P + F];
    });
    const C = (P, _) => [0, 1, 2].reduce((F, O) => F + (r[p[_] + O] - r[p[P] + O]) * (h[_][O] - h[P][O]), 0);
    l += N / 48 * (C(0, 1) + C(1, 2) + C(2, 0));
  }
  return Math.abs(n - l) <= 1.5 * o * 2e-5 * u + s ** 3 * 1e-9 + 1e-6 * n;
}
function ZM(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u]));
  if (YM(e, n, o, r, Js(s)))
    return;
  const i = e.tessellate(n, { tolerance: r * 2e-5, angleDeg: 2 }), a = Vr(i), c = kh(i.positions, i.indices), l = 1.5 * Math.min(c.sag, r * 2e-5) * c.area + Js(s) ** 3 * 1e-9 + 1e-6 * o;
  if (Math.abs(o - a) > l)
    throw new Zs(t, T`The exact volume of “${t}” (${o.toPrecision(7)} mm³) does not fit its own surface, which encloses ${a.toPrecision(7)} mm³.`, T("This happens at rounded corners that are not square. Its shape is right: STEP export works, and the mesh measures are closer."), T("No exact measure is given."));
}
function JM(e) {
  const t = ka.get(e);
  if (!t)
    return;
  const n = /* @__PURE__ */ new Map();
  return {
    body(o, s, r) {
      const i = o.nodes[s];
      if (i.kind === "exact-feature" || i.kind === "loft" || i.kind === "code" && xa(i.program).usesExactPostOp)
        return;
      const a = VM(o, s);
      if (!t.observe && t.agreed.has(a))
        return;
      let c = t.seen.get(a);
      c || (c = t.mesh.witness(Nu(o, s), s, new Map([...n].map(([u, f]) => [u, f()])), e.volume(r)), t.seen.set(a, c), t.seen.size > _u && t.seen.delete(t.seen.keys().next().value));
      const l = sm(e, r, c, s, i.name, () => t.mesh.witness(Nu(o, s), s, new Map([...n].map(([u, f]) => [u, f()])), e.volume(r) * 1e-3));
      t.observe?.(l), l.fault && WM(l), t.agreed.add(a), t.agreed.size > _u && t.agreed.delete(t.agreed.values().next().value);
    },
    feature(o, s, r, i, a, c) {
      e2(e, s.name, r, i, a), this.shown(o, s, c);
    },
    shown(o, s, r) {
      let i;
      n.set(s.id, () => i || (i = { ...(s.kind === "exact-feature" && s.display?.sourceKey === Fr(o, s.id) || s.kind === "loft" && s.display?.sourceKey === Ch(o, s.id) ? s.display : void 0) ?? r(), sag: QM }));
    }
  };
}
const QM = 0.01;
function e2(e, t, n, o, s) {
  if (n.sheet || n.sketchId || n.surface)
    return;
  const r = e.volume(o), i = e.volume(s), a = e.bbox(o), c = e.bbox(s), l = Math.max(Js(a), 1), u = e.topology(o), f = u.faces.reduce((M, x) => M + x.area, 0), h = u.edges.reduce((M, x) => M + x.length, 0), d = (M) => {
    throw new Zs(t, M, T("Try another size, or choose fewer edges or faces."));
  }, m = Math.max(...[0, 1, 2].flatMap((M) => [a.min[M] - c.min[M], c.max[M] - a.max[M]])), p = n.size, b = 1e-6 * (r + f * l * 0.01) + 1e-6, g = (M, x, $) => {
    i >= M - b && i <= x + b || d(T`The exact result of “${t}” has ${i.toPrecision(6)} mm³. From ${r.toPrecision(6)} mm³ this step can make ${Math.max(0, M).toPrecision(6)} to ${x.toPrecision(6)} mm³.`), m > $ + 1e-4 + 1e-6 * l && d(T`The exact result of “${t}” reaches ${m.toPrecision(2)} mm further than this step can.`), e.solidCount(s) !== e.solidCount(o) && n.operation !== "shell" && d(T`The exact result of “${t}” has ${e.solidCount(s)} separate solids, before it there were ${e.solidCount(o)}.`);
  };
  if (n.operation === "fillet" || n.operation === "chamfer") {
    const M = n.operation === "chamfer" ? n.distance2 ?? (n.angle !== void 0 ? p * Math.tan(n.angle * Math.PI / 180) : p) : n.endSize ?? p, x = 2.5 * p * Math.max(p, M) * h;
    return g(r - x, r + x, 0);
  }
  if (n.operation === "shell") {
    const M = f * p, x = p * p * h * 2 + 8 * p ** 3;
    return n.direction === "outward" ? g(0, M + x, p) : g(0, Math.min(r, M + x), 0);
  }
  if (n.operation === "remove-faces" || n.operation === "remove-fillets" || n.operation === "offset-faces" || n.operation === "offset-pull" || n.operation === "move-faces" || n.operation === "replace-faces" || n.operation === "dome-faces" || n.operation === "split-faces") {
    i > 0 || d(T`The exact result of “${t}” has no volume left.`), e.solidCount(s) !== e.solidCount(o) && d(T`The exact result of “${t}” has ${e.solidCount(s)} separate solids, before it there were ${e.solidCount(o)}.`);
    return;
  }
  const y = Math.hypot(...[0, 1, 2].map((M) => a.max[M] - a.min[M])), w = y * Math.tan(Math.abs(p) * Math.PI / 180);
  g(r - f * w, r + f * w, w);
}
const rm = /* @__PURE__ */ new WeakSet(), im = 2e-3, t2 = (e) => (rm.add(e), e);
function Wl(e) {
  const t = ka.get(e);
  if (!t)
    return e;
  const n = (c) => {
    let l = t.volumes.get(c);
    if (l === void 0) {
      const u = t.moved.get(c);
      l = u ? n(u) : e.volume(c), t.volumes.set(c, l);
    }
    return l;
  }, o = (c) => {
    throw new B("kernel-failure", c);
  }, s = (c, ...l) => {
    const u = e.union(c, ...l);
    if (!l.length)
      return u;
    const f = [c, ...l], h = f.map(n), d = h.reduce((g, y) => g + y, 0), m = Math.max(...h), p = n(u), b = (f.some((g) => rm.has(g)) ? im : 1e-6) * d;
    return p < m - b && o(T`The exact kernel joined ${f.length} parts into a body of ${p.toPrecision(6)} mm³, less than the largest of them (${m.toPrecision(6)} mm³). Change the order in which they are joined, or export STL.`), p > d + b && o(T`The exact kernel joined ${f.length} parts into a body of ${p.toPrecision(6)} mm³, more than all of them together (${d.toPrecision(6)} mm³). Change the order in which they are joined, or export STL.`), u;
  }, r = (c, ...l) => {
    const u = e.subtract(c, ...l);
    if (!l.length)
      return u;
    const f = n(c), h = n(u), d = l.reduce((p, b) => p + n(b), 0), m = 1e-6 * f + 1e-6 * Math.min(d, f);
    return (h > f + m || h < f - d - m) && o(T`The exact kernel cut a body of ${f.toPrecision(6)} mm³ down to ${h.toPrecision(6)} mm³ with tools of ${d.toPrecision(6)} mm³, which cannot be. Change the order of the cuts, or export STL.`), u;
  }, i = (c, ...l) => {
    const u = e.intersect(c, ...l), f = Math.min(...[c, ...l].map(n)), h = n(u);
    return h > f * (1 + 1e-6) && o(T`The exact kernel found a common part of ${h.toPrecision(6)} mm³ for bodies of which one has only ${f.toPrecision(6)} mm³. Export STL instead.`), u;
  }, a = /* @__PURE__ */ new Set(["translate", "rotate", "mirror"]);
  return new Proxy(e, { get: (c, l) => {
    if (l === "union")
      return s;
    if (l === "subtract")
      return r;
    if (l === "intersect")
      return i;
    const u = Reflect.get(c, l, c);
    return a.has(l) ? (f, ...h) => {
      const d = u.call(c, f, ...h);
      return d !== f && t.moved.set(d, f), d;
    } : typeof u == "function" ? u.bind(c) : u;
  } });
}
const Hc = 16, Kc = 2048, st = (e) => {
  throw new B("unsupported", e);
}, jo = (e) => {
  throw new B("invalid-input", e);
};
function go(e, t) {
  t < Hc && st(`${e} with ${t} segments is ambiguous for an exact kernel (a polygon or a circle?); use ${Hc}+ segments for a true circle, or polygon2d/polyhedron for a polygonal shape.`);
}
const n2 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], Wc = (e, t) => {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 4; s++)
      n.push(e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0));
  return n;
}, Kn = (e, t) => [0, 1, 2].map((n) => e[n * 4] * t[0] + e[n * 4 + 1] * t[1] + e[n * 4 + 2] * t[2] + e[n * 4 + 3]), Cu = (e) => [1, 0, 0, e[0], 0, 1, 0, e[1], 0, 0, 1, e[2]], o2 = (e) => [e[0], 0, 0, 0, 0, e[1], 0, 0, 0, 0, e[2], 0];
function zi(e, t) {
  const n = Math.hypot(...e);
  n > 0 || jo("Rotation axis must be non-zero.");
  const [o, s, r] = e.map((u) => u / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), l = 1 - a;
  return [l * o * o + a, l * o * s - c * r, l * o * r + c * s, 0, l * o * s + c * r, l * s * s + a, l * s * r - c * o, 0, l * o * r - c * s, l * s * r + c * o, l * r * r + a, 0];
}
const s2 = (e) => Wc(zi([0, 0, 1], e[2]), Wc(zi([0, 1, 0], e[1]), zi([1, 0, 0], e[0])));
function r2(e) {
  const t = Math.hypot(...e);
  t > 0 || jo("Mirror normal must be non-zero.");
  const [n, o, s] = e.map((r) => r / t);
  return [1 - 2 * n * n, -2 * n * o, -2 * n * s, 0, -2 * n * o, 1 - 2 * o * o, -2 * o * s, 0, -2 * n * s, -2 * o * s, 1 - 2 * s * s, 0];
}
function i2(e) {
  const [t, n, o, , s, r, i, , a, c, l] = e, u = Math.max(-1, Math.min(1, (t + r + l - 1) / 2)), f = Math.acos(u);
  if (f < 1e-15)
    return null;
  let h = [c - i, o - a, s - n];
  return Math.hypot(...h) < 1e-9 && (h = [[t + 1, s, a], [n, r + 1, c], [o, i, l + 1]].reduce((m, p) => Math.hypot(...p) > Math.hypot(...m) ? p : m)), { axis: h, degrees: f * 180 / Math.PI };
}
function a2(e) {
  const t = [0, 1, 2].map((i) => [e[i], e[4 + i], e[8 + i]]), n = t.map((i) => Math.hypot(...i));
  n.some((i) => !(i > 1e-12)) && jo("Affine matrix is singular.");
  for (const [i, a] of [[0, 1], [0, 2], [1, 2]]) {
    const c = t[i][0] * t[a][0] + t[i][1] * t[a][1] + t[i][2] * t[a][2];
    Math.abs(c) > 1e-9 * n[i] * n[a] && st("Affine transforms with shear (non-orthogonal columns) have no exact B-rep lowering here.");
  }
  const o = t[0][0] * (t[1][1] * t[2][2] - t[1][2] * t[2][1]) - t[1][0] * (t[0][1] * t[2][2] - t[0][2] * t[2][1]) + t[2][0] * (t[0][1] * t[1][2] - t[0][2] * t[1][1]), s = [n[0], n[1], o < 0 ? -n[2] : n[2]], r = [0, 1, 2].flatMap((i) => [e[i * 4] / s[0], e[i * 4 + 1] / s[1], e[i * 4 + 2] / s[2], 0]);
  return { scale: s, rotation: r, translate: [e[3], e[7], e[11]] };
}
function am(e, t, n, o) {
  const s = e.map((i, a) => {
    if (!i)
      return 0;
    const c = o[a] - n[a];
    return c < 1e-12 && jo("Cannot resize a degenerate shape."), i / c;
  }), r = Math.max(...s) || 1;
  return s.map((i, a) => e[a] ? i : t?.[a] ? r : 1);
}
function c2(e, { points: t, bulges: n }) {
  return e.profile.path(t[0], t.map((o, s) => {
    const r = t[(s + 1) % t.length];
    return n[s] ? { kind: "arc", via: Wr(o, r, n[s]), to: r } : { kind: "line", to: r };
  }));
}
function l2(e, t) {
  let n = t.start;
  const o = [];
  for (const { to: s, controls: r } of t.pieces) {
    if (Math.hypot(s[0] - n[0], s[1] - n[1]) < 1e-9 && !r.length)
      continue;
    if (r.some((a) => Math.abs((s[0] - n[0]) * (a[1] - n[1]) - (s[1] - n[1]) * (a[0] - n[0])) > 1e-9 * Math.max(1, Math.hypot(s[0] - n[0], s[1] - n[1])))) {
      const a = r.length + 1;
      o.push({ kind: "nurbs", degree: a, points: [n, ...r, s], knots: [...Array(a + 1).fill(0), ...Array(a + 1).fill(1)] });
    } else
      o.push({ kind: "line", to: s });
    n = s;
  }
  return e.profile.path(t.start, o);
}
const f2 = ([e, t], n) => n.reduce((o, [s, r], i) => {
  const [a, c] = n[(i + 1) % n.length];
  return r > t != c > t && e < (a - s) * (t - r) / (c - r) + s ? !o : o;
}, !1);
function u2(e, t) {
  const n = Jp(t).map((o) => {
    const s = o.map((i) => ({ outline: i, depth: o.filter((a) => a !== i && f2(i.start, a.points)).length })).sort((i, a) => i.depth - a.depth);
    let r;
    for (const { outline: i, depth: a } of s) {
      const c = l2(e, i);
      r = r ? a % 2 ? e.profile.subtract(r, c) : e.profile.union(r, c) : c;
    }
    return r;
  });
  return n.length ? e.profile.union(n[0], ...n.slice(1)) : null;
}
function Ou(e, t) {
  const n = e.profile.bounds(t), o = n.max[0] - n.min[0], s = n.max[1] - n.min[1], r = Math.max(1, o, s), i = e.profile.translate(e.profile.rectangle(o + 2 * r, s + 2 * r, !0), [(n.min[0] + n.max[0]) / 2, (n.min[1] + n.max[1]) / 2]);
  return e.profile.intersect(i, t);
}
function ls(e) {
  switch (e.kind) {
    case "circle":
      return go("circle2d", e.segments), { radius: e.radius, center: [0, 0] };
    case "move": {
      const t = ls(e.profile);
      return t && { radius: t.radius, center: [t.center[0] + e.vector[0], t.center[1] + e.vector[1]] };
    }
    case "rotate": {
      const t = ls(e.profile);
      if (!t)
        return;
      const n = e.angle * Math.PI / 180, o = Math.cos(n), s = Math.sin(n);
      return { radius: t.radius, center: [o * t.center[0] - s * t.center[1], s * t.center[0] + o * t.center[1]] };
    }
    case "scale": {
      const [t, n] = e.vector;
      if (Math.abs(Math.abs(t) - Math.abs(n)) > 1e-9 * Math.max(1, Math.abs(t), Math.abs(n)))
        return;
      const o = ls(e.profile);
      return o && { radius: o.radius * Math.abs(t), center: [o.center[0] * t, o.center[1] * n] };
    }
    case "affine": {
      const [t, n, o, s, r, i] = e.matrix, a = Math.hypot(t, s), c = Math.hypot(n, r);
      if (Math.abs(t * n + s * r) > 1e-9 * a * c || Math.abs(a - c) > 1e-9 * Math.max(1, a, c))
        return;
      const l = ls(e.profile);
      return l && {
        radius: l.radius * a,
        center: [t * l.center[0] + n * l.center[1] + o, s * l.center[0] + r * l.center[1] + i]
      };
    }
    default:
      return;
  }
}
function Ri(e) {
  switch (e.kind) {
    case "rectangle":
      return { size: [e.size[0], e.size[1]], center: e.center ? [0, 0] : [e.size[0] / 2, e.size[1] / 2] };
    case "move": {
      const t = Ri(e.profile);
      return t && { size: t.size, center: [t.center[0] + e.vector[0], t.center[1] + e.vector[1]] };
    }
    case "scale": {
      const t = Ri(e.profile);
      return t && {
        size: [t.size[0] * Math.abs(e.vector[0]), t.size[1] * Math.abs(e.vector[1])],
        center: [t.center[0] * e.vector[0], t.center[1] * e.vector[1]]
      };
    }
    case "rotate": {
      const t = Math.round(e.angle / 90);
      if (Math.abs(e.angle - t * 90) > 1e-9)
        return;
      const n = Ri(e.profile);
      if (!n)
        return;
      const o = t * Math.PI / 2, s = Math.round(Math.cos(o)), r = Math.round(Math.sin(o));
      return {
        size: Math.abs(t) % 2 === 1 ? [n.size[1], n.size[0]] : n.size,
        center: [s * n.center[0] - r * n.center[1], r * n.center[0] + s * n.center[1]]
      };
    }
    default:
      return;
  }
}
function bt(e, t) {
  switch (t.kind) {
    case "empty":
      return null;
    case "polygon":
      return t.arcs ? c2(e, t.arcs) : e.profile.polygon(t.contours);
    case "circle":
      return go("circle2d", t.segments), e.profile.circle(t.radius);
    case "rectangle":
      return e.profile.rectangle(t.size[0], t.size[1], t.center);
    case "move": {
      const n = bt(e, t.profile);
      return n && e.profile.translate(n, t.vector);
    }
    case "rotate": {
      const n = bt(e, t.profile);
      return n && e.profile.rotate(n, t.angle);
    }
    case "scale": {
      const n = bt(e, t.profile);
      if (!n)
        return null;
      const o = e.profile.scale(n, t.vector);
      return t.vector[0] * t.vector[1] < 0 ? Ou(e, o) : o;
    }
    case "affine": {
      const n = bt(e, t.profile);
      if (!n)
        return null;
      const [o, s, r, i, a, c] = t.matrix, l = Math.hypot(o, i), u = Math.hypot(s, a);
      l > 1e-12 && u > 1e-12 || jo("2D affine matrix is singular."), Math.abs(o * s + i * a) > 1e-9 * l * u && st("2D affine transforms with shear have no exact lowering here.");
      const f = o * a - s * i, h = e.profile.translate(e.profile.rotate(e.profile.scale(n, [l, f < 0 ? -u : u]), Math.atan2(i, o) * 180 / Math.PI), [r, c]);
      return f < 0 ? Ou(e, h) : h;
    }
    case "resize": {
      const n = bt(e, t.profile);
      if (!n)
        return null;
      const o = e.profile.bounds(n), s = am(t.size, t.auto, o.min, o.max);
      return e.profile.scale(n, [s[0], s[1]]);
    }
    case "offset": {
      t.round && go("offset2d", t.segments);
      const n = bt(e, t.profile);
      return n && e.profile.offset(n, t.distance, t.round);
    }
    case "text":
      return u2(e, t);
    case "minkowski": {
      if (!t.profiles.length || t.profiles.some((a) => a.kind === "empty"))
        return null;
      let n = 0, o = 0, s = 0;
      const r = [];
      for (const a of t.profiles) {
        const c = ls(a);
        c ? (n += c.radius, o += c.center[0], s += c.center[1]) : r.push(a);
      }
      if (!r.length) {
        if (!(n > 0))
          return null;
        const a = e.profile.circle(n);
        return o || s ? e.profile.translate(a, [o, s]) : a;
      }
      if (r.length === 1) {
        const a = bt(e, r[0]);
        if (!a)
          return null;
        const c = n > 0 ? e.profile.offset(a, n, !0) : a;
        return o || s ? e.profile.translate(c, [o, s]) : c;
      }
      const i = r.map(Ri);
      if (i.every((a) => !!a)) {
        const a = i.reduce((d, m) => d + m.size[0], 0), c = i.reduce((d, m) => d + m.size[1], 0), l = i.reduce((d, m) => d + m.center[0], o), u = i.reduce((d, m) => d + m.center[1], s);
        if (!(a > 0 && c > 0))
          return null;
        const f = e.profile.rectangle(a, c, !0), h = n > 0 ? e.profile.offset(f, n, !0) : f;
        return l || u ? e.profile.translate(h, [l, u]) : h;
      }
      return st("minkowski2d has no exact lowering (planar Minkowski sums of curved profiles are not exposed by this kernel adapter).");
    }
    case "union":
    case "subtract":
    case "intersect":
    case "hull": {
      const n = t.profiles.map((r) => bt(e, r)), o = n.filter((r) => r !== null);
      if (t.kind === "union")
        return o.length ? e.profile.union(o[0], ...o.slice(1)) : null;
      if (t.kind === "hull")
        return o.length ? e.profile.hull(...o) : null;
      if (t.kind === "intersect")
        return n.some((r) => r === null) || !o.length ? null : e.profile.intersect(o[0], ...o.slice(1));
      if (!n[0])
        return null;
      const s = n.slice(1).filter((r) => r !== null);
      return s.length ? e.profile.subtract(n[0], ...s) : n[0];
    }
    default:
      return st(`Profile '${t.kind}' has no exact lowering.`);
  }
}
function _s(e) {
  switch (e.kind) {
    case "polygon":
      return e.arcs ? null : e.contours.flat();
    case "rectangle": {
      const [t, n] = e.size, o = e.center ? -t / 2 : 0, s = e.center ? -n / 2 : 0;
      return [[o, s], [o + t, s], [o + t, s + n], [o, s + n]];
    }
    case "move": {
      const t = _s(e.profile);
      return t && t.map(([n, o]) => [n + e.vector[0], o + e.vector[1]]);
    }
    case "scale": {
      const t = _s(e.profile);
      return t && t.map(([n, o]) => [n * e.vector[0], o * e.vector[1]]);
    }
    case "rotate": {
      const t = _s(e.profile);
      if (!t)
        return null;
      const n = e.angle * Math.PI / 180, o = Math.cos(n), s = Math.sin(n);
      return t.map(([r, i]) => [o * r - s * i, s * r + o * i]);
    }
    case "affine": {
      const t = _s(e.profile);
      if (!t)
        return null;
      const n = e.matrix;
      return t.map(([o, s]) => [n[0] * o + n[1] * s + n[2], n[3] * o + n[4] * s + n[5]]);
    }
    case "union":
    case "hull": {
      const t = [];
      for (const n of e.profiles) {
        const o = _s(n);
        if (!o)
          return null;
        t.push(...o);
      }
      return t;
    }
    case "empty":
      return [];
    default:
      return null;
  }
}
function h2(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  if (!(t > 1e-12))
    return null;
  const n = [e[0] / t, e[1] / t, e[2] / t];
  if (Math.abs(n[2]) > 1 - 1e-9)
    return [0, 0, 1];
  for (let o = 0; o < 3; o++)
    if (Math.abs(n[o]) > 1e-9)
      return n[o] < 0 ? [-n[0], -n[1], -n[2]] : n;
  return n;
}
function d2(e) {
  if (Math.abs(e[2]) > 1 - 1e-9)
    return { u: [1, 0, 0], v: [0, 1, 0] };
  const t = Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], n = Hn(ho(t, e));
  return { u: n, v: ho(e, n) };
}
function m2(e, t, n, o) {
  const s = e.m, r = [[s[0], s[4], s[8]], [s[1], s[5], s[9]], [s[2], s[6], s[10]]], i = r.map((h) => Math.hypot(h[0], h[1], h[2]));
  if (i.some((h) => !(h > 1e-12)))
    return null;
  if (e.kind === "cylinder") {
    if (Math.abs(le(r[2], t)) < (1 - 1e-7) * i[2] || Math.abs(le(r[0], t)) > 1e-7 * i[0] || Math.abs(le(r[1], t)) > 1e-7 * i[1] || Math.abs(le(r[0], r[1])) > 1e-7 * i[0] * i[1] || Math.abs(i[0] - i[1]) > 1e-7 * Math.max(i[0], i[1]))
      return null;
    const h = Kn(s, [0, 0, 0]), d = le(h, t), m = i[2] * e.height / 2, p = le(h, n), b = le(h, o), g = { kind: "circle", radius: e.radius * i[0], segments: e.segments };
    return { zMin: d - m, zMax: d + m, profile: p || b ? { kind: "move", vector: [p, b], profile: g } : g };
  }
  if (e.kind === "box") {
    const h = r.findIndex((A, S) => Math.abs(le(A, t)) > 0.9999999 * i[S]);
    if (h < 0)
      return null;
    const [d, m] = [0, 1, 2].filter((A) => A !== h);
    if (Math.abs(le(r[d], t)) > 1e-7 * i[d] || Math.abs(le(r[m], t)) > 1e-7 * i[m])
      return null;
    const p = Kn(s, [0, 0, 0]), b = le(p, t), g = i[h] * e.size[h] / 2, y = le(p, n), w = le(p, o), M = [le(r[d], n) * e.size[d] / 2, le(r[d], o) * e.size[d] / 2], x = [le(r[m], n) * e.size[m] / 2, le(r[m], o) * e.size[m] / 2], $ = M[0] * x[1] - M[1] * x[0];
    if (Math.abs($) <= 1e-12)
      return null;
    const E = $ < 0 ? -1 : 1, v = [
      [y - M[0] - E * x[0], w - M[1] - E * x[1]],
      [y + M[0] - E * x[0], w + M[1] - E * x[1]],
      [y + M[0] + E * x[0], w + M[1] + E * x[1]],
      [y - M[0] + E * x[0], w - M[1] + E * x[1]]
    ];
    return { zMin: b - g, zMax: b + g, profile: { kind: "polygon", contours: [v] } };
  }
  if (Math.abs(le(r[2], t)) < (1 - 1e-7) * i[2] || Math.abs(le(r[0], t)) > 1e-7 * i[0] || Math.abs(le(r[1], t)) > 1e-7 * i[1] || Math.abs(le(r[0], r[1])) > 1e-7 * i[0] * i[1])
    return null;
  const a = Kn(s, [0, 0, 0]), c = Kn(s, [0, 0, e.height]), l = le(a, t), u = le(c, t), f = [le(r[0], n), le(r[1], n), le(a, n), le(r[0], o), le(r[1], o), le(a, o)];
  return { zMin: Math.min(l, u), zMax: Math.max(l, u), profile: { kind: "affine", matrix: f, profile: e.profile } };
}
function qc(e, t, n) {
  const o = (s, r) => qc(r, Wc(t, s), n);
  switch (e.kind) {
    case "empty":
      return;
    case "union":
    case "hull":
      for (const s of e.shapes)
        qc(s, t, n);
      return;
    case "move":
      return o(Cu(e.vector), e.shape);
    case "rotate":
      return o(s2(e.vector), e.shape);
    case "scale":
      return o(o2(e.vector), e.shape);
    case "mirror":
      return o(r2(e.vector), e.shape);
    case "axisRotate":
      return o(zi(e.vector, e.angle), e.shape);
    case "affine":
      return o(e.matrix.slice(0, 12), e.shape);
    case "repeat":
      for (let s = 0; s < e.count; s++)
        o(Cu(e.step.map((r) => r * s)), e.shape);
      return;
    case "box": {
      const [s, r, i] = e.size.map((a) => a / 2);
      for (const a of [-s, s])
        for (const c of [-r, r])
          for (const l of [-i, i])
            n.points.push(Kn(t, [a, c, l]));
      n.slabs.push({ kind: "box", m: t, size: e.size });
      return;
    }
    case "cylinder": {
      go("cylinder", e.segments), n.hasCurvedPrism = !0, n.slabs.push({ kind: "cylinder", m: t, radius: e.radius, height: e.height, segments: e.segments });
      return;
    }
    case "polyhedron":
      n.hasNonSlab = !0;
      for (const s of e.points)
        n.points.push(Kn(t, s));
      return;
    case "extrude":
      for (const [s, r] of e.points)
        for (const i of [0, e.height])
          n.points.push(Kn(t, [s, r, i]));
      n.slabs.push({ kind: "profile", m: t, height: e.height, profile: { kind: "polygon", contours: [e.points] } });
      return;
    case "profile-extrude": {
      e.twist !== 0 && st("hull of a twisted extrusion has no exact lowering.");
      const s = e.scaleTop[0] === 1 && e.scaleTop[1] === 1, r = _s(e.profile);
      if (r) {
        for (const [i, a] of r)
          n.points.push(Kn(t, [i, a, 0])), n.points.push(Kn(t, [i * e.scaleTop[0], a * e.scaleTop[1], e.height]));
        s ? n.slabs.push({ kind: "profile", m: t, height: e.height, profile: e.profile }) : n.hasNonSlab = !0;
        return;
      }
      s || st("hull of a tapered curved extrusion has no exact lowering."), n.hasCurvedPrism = !0, n.slabs.push({ kind: "profile", m: t, height: e.height, profile: e.profile });
      return;
    }
    case "sphere": {
      go("sphere", e.segments);
      const s = [0, 1, 2].map((r) => Math.hypot(t[r], t[4 + r], t[8 + r]));
      Math.max(...s) - Math.min(...s) > 1e-12 * Math.max(...s) && st("hull of a non-uniformly scaled sphere (an ellipsoid) has no exact lowering."), n.spheres.push({ centre: Kn(t, [0, 0, 0]), radius: e.radius * s[0] });
      return;
    }
    default:
      st(`hull of '${e.kind}' has no exact lowering (supported: polyhedral solids, co-planar parallel cylinders/prisms, or equal spheres at the corners of a box).`);
  }
}
function p2(e, t, n, o) {
  const s = { points: [], spheres: [], slabs: [], hasCurvedPrism: !1, hasNonSlab: !1 };
  for (const p of t)
    qc(p, n2, s);
  if (s.hasCurvedPrism) {
    (s.spheres.length || s.hasNonSlab || !s.slabs.length) && st("hull mixing curved prisms with spheres or non-planar solids has no exact lowering.");
    const p = s.slabs.find((P) => P.kind !== "box"), b = h2([p.m[2], p.m[6], p.m[10]]);
    if (!b)
      return jo("Hull prism has singular transform.");
    const { u: g, v: y } = d2(b), w = s.slabs.map((P) => m2(P, b, g, y));
    w.some((P) => !P) && st("hull of cylinders or curved prisms is lowered exactly only when all prisms share a parallel axis without shear.");
    const M = w, x = M[0].zMin, $ = M[0].zMax, E = $ - x;
    if (!(E > 1e-9))
      return null;
    const v = 1e-6 * Math.max(1, E, Math.abs(x), Math.abs($));
    M.some((P) => Math.abs(P.zMin - x) > v || Math.abs(P.zMax - $) > v) && st("hull of cylinders or curved prisms is lowered exactly only when all prisms share the same start and end planes.");
    const A = M.map((P) => P.profile), S = A.length === 1 ? A[0] : { kind: "hull", profiles: A }, I = bt(e, S);
    if (!I)
      return null;
    const N = e.extrude(I, E), k = o === void 0 ? N : to(e, N, uo(S, n), o), C = [b[0] * x, b[1] * x, b[2] * x];
    return Qs(e, k, [g[0], y[0], b[0], C[0], g[1], y[1], b[1], C[1], g[2], y[2], b[2], C[2]]);
  }
  if (s.points.length && s.spheres.length && st("hull mixing spheres and polyhedral solids has no exact lowering."), s.points.length) {
    const p = Jh(s.points), b = e.polyhedron(p.points, p.faces);
    return o === void 0 ? b : Sy(e, b, s.points, o);
  }
  if (!s.spheres.length)
    return null;
  const r = s.spheres[0].radius;
  s.spheres.some((p) => Math.abs(p.radius - r) > 1e-12 * r) && st("hull of spheres with different radii has no exact lowering.");
  const i = s.spheres.map((p) => p.centre), a = [0, 1, 2].map((p) => Math.min(...i.map((b) => b[p]))), c = [0, 1, 2].map((p) => Math.max(...i.map((b) => b[p]))), l = c.map((p, b) => p - a[b]), u = 1e-9 * Math.max(1, ...l);
  if (l.every((p) => p <= u))
    return e.translate(o === void 0 ? e.sphere(r) : Id(e, e.sphere(r), o), a);
  const f = (p) => [p & 1 ? c[0] : a[0], p & 2 ? c[1] : a[1], p & 4 ? c[2] : a[2]];
  (![0, 1, 2, 3, 4, 5, 6, 7].every((p) => i.some((b) => b.every((g, y) => Math.abs(g - f(p)[y]) <= u))) || l.some((p) => p <= u)) && st("hull of spheres is lowered exactly only when the centres span an axis-aligned box (an all-edge fillet).");
  const d = e.box(l.map((p) => p + 2 * r)), m = e.fillet(d, r, "all");
  return e.translate(o === void 0 ? m : Ty(e, m, o), a.map((p, b) => p + l[b] / 2));
}
function g2(e, t) {
  const [n, o] = t.scaleTop, s = n !== 1 || o !== 1, r = t.twist !== 0;
  if (!s && !r) {
    const l = bt(e, t.profile);
    return l && e.extrude(l, t.height);
  }
  const i = Math.abs(n - o) <= 1e-12 * Math.max(1, Math.abs(n), Math.abs(o)), a = { start: [0, 0, 0], segments: [{ kind: "line", to: [0, 0, t.height] }] };
  if (r) {
    (!i || !(n > 0)) && st("Twisted extrusions with non-uniform or zero top scale have no exact lowering yet.");
    const l = (u) => {
      const f = bt(e, u);
      return f ? e.sweep(f, a, { anchor: "origin", twist: t.twist, ...n !== 1 ? { scale: [1, n] } : {} }) : null;
    };
    if (t.profile.kind === "subtract")
      try {
        return l(t.profile);
      } catch (u) {
        if (!(u instanceof B))
          throw u;
        const [f, ...h] = t.profile.profiles.map(l), d = h.filter((m) => !!m);
        return f ? d.length ? e.subtract(f, ...d) : f : null;
      }
    return l(t.profile);
  }
  if (n === 0 && o === 0) {
    const l = ls(t.profile);
    if (l && Math.hypot(l.center[0], l.center[1]) < 1e-9)
      return e.translate(e.cone(l.radius, 0, t.height), [0, 0, t.height / 2]);
    st("Tapered extrusions to a sharp point (scale 0) have exact lowering for centered circles only.");
  }
  if (n > 0 && o > 0 || st("Tapered extrusions with a zero axis scale have no exact lowering yet."), i) {
    const l = ls(t.profile);
    if (l && Math.hypot(l.center[0], l.center[1]) < 1e-9)
      return e.translate(e.cone(l.radius, l.radius * n, t.height), [0, 0, t.height / 2]);
    const u = (f) => {
      const h = bt(e, f);
      return h ? e.sweep(h, a, { anchor: "origin", scale: [1, n] }) : null;
    };
    if (t.profile.kind === "subtract")
      try {
        return u(t.profile);
      } catch (f) {
        if (!(f instanceof B))
          throw f;
        const [h, ...d] = t.profile.profiles.map(u), m = d.filter((p) => !!p);
        return h ? m.length ? e.subtract(h, ...m) : h : null;
      }
    return u(t.profile);
  }
  const c = (l) => {
    if (l.kind === "subtract") {
      const [f, ...h] = l.profiles.map(c), d = h.filter((m) => !!m);
      return f ? d.length ? e.subtract(f, ...d) : f : null;
    }
    if (l.kind === "union") {
      const f = l.profiles.map(c).filter((h) => !!h);
      return f.length ? e.union(f[0], ...f.slice(1)) : null;
    }
    const u = bt(e, l);
    return u ? e.loft([
      { profile: u, at: [0, 0, 0] },
      { profile: e.profile.scale(u, [n, o]), at: [0, 0, t.height] }
    ], { ruled: !0 }) : null;
  };
  return c(t.profile);
}
function ql(e, t, n) {
  const o = e.profile.bounds(t), s = o.max[0] <= 0;
  o.min[0] < -1e-8 && !s && jo("Revolved profiles must stay on one side of the radial axis.");
  const r = Math.abs(n);
  r > 360 && jo("Revolution angle exceeds 360 degrees.");
  let i = e.revolve(s ? e.profile.scale(t, [-1, 1]) : t, n);
  return s && r !== 360 && (i = e.rotate(i, [0, 0, 1], 180)), i;
}
function Qs(e, t, n) {
  const { scale: o, rotation: s, translate: r } = a2(n);
  let i = o.every((c) => Math.abs(c - 1) < 1e-15) ? t : e.scale(t, o);
  const a = i2(s);
  return a && (i = e.rotate(i, a.axis, a.degrees)), r.some((c) => c !== 0) ? e.translate(i, r) : i;
}
function bo(e, t, n) {
  const o = n && ("names" in n ? n : { names: n, at: "", calls: "" }), s = o && `${o.calls}>${uf(t) ?? ""}`, r = (u) => o && { names: o.names, at: `${o.at}/${u}`, calls: s }, i = (u, f = r(0)) => bo(e, u, f), a = o && Bl(t).length === 0 ? o.names.prefix(o.at) : void 0, c = (u) => {
    if (a === void 0)
      return u;
    const { faces: f } = e.topology(u), h = tr(s);
    for (const d of f)
      o.names.origins.set(`${a}${d.index}.${f.length}`, `${h}.${d.index}/${f.length}`);
    return Id(e, u, a);
  }, l = (u) => {
    const f = bt(e, u);
    return f ? e.profile.bounds(f) : void 0;
  };
  switch (t.kind) {
    case "empty":
      return null;
    case "box":
      return c(e.box(t.size));
    case "cylinder":
      return go("cylinder", t.segments), c(e.cylinder(t.radius, t.height));
    case "frustum":
      return go("frustum", t.segments), c(e.cone(t.bottom, t.top, t.height));
    case "sphere":
      return go("sphere", t.segments), c(e.sphere(t.radius));
    case "extrude": {
      const u = e.extrude(e.profile.polygon([t.points]), t.height);
      return a === void 0 ? u : to(e, u, Td(t.points), a);
    }
    case "profile-extrude": {
      const u = g2(e, t);
      return u && a !== void 0 ? to(e, u, uo(t.profile, l), a) : u;
    }
    case "revolve": {
      if (go("revolve", t.segments), t.angle === 0)
        return null;
      const u = bt(e, t.profile), f = u && ql(e, u, t.angle);
      return f && a !== void 0 ? Fc(e, f, uo(t.profile, l), e.profile.bounds(u).max[0] <= 0, a) : f;
    }
    case "sweep": {
      if (t.profile.kind === "subtract" && zr(t.sweep).closed) {
        const [f, ...h] = t.profile.profiles.map((m) => bo(e, { ...t, profile: m })), d = h.filter((m) => !!m);
        if (!f || !d.length)
          return f;
        try {
          return e.subtract(f, ...d);
        } catch (m) {
          const { segments: p } = t.sweep.path, { breaks: b, runs: g } = zr(t.sweep);
          if (!(m instanceof B) || !b.length || !hf(t.profile))
            throw m;
          for (const { at: y, segment: w } of g.slice(1)) {
            const M = { ...t.sweep, path: { start: y, segments: [...p.slice(w), ...p.slice(0, w)] } };
            try {
              return e.subtract(f, ...t.profile.profiles.slice(1).map((x) => bo(e, { ...t, sweep: M, profile: x })).filter((x) => !!x));
            } catch (x) {
              if (!(x instanceof B))
                throw x;
            }
          }
          throw m;
        }
      }
      const u = bt(e, t.profile);
      return u && S2(e, u, t.sweep, hf(t.profile) ? t.profile : void 0, (f) => a === void 0 ? f : to(e, f, uo(t.profile, l), a));
    }
    case "rib": {
      const u = i(t.shape);
      return u && Vd(e, u, t.rib, (f) => bo(e, f));
    }
    case "thread":
      return c(vM(e, t.thread));
    case "coil": {
      const u = bt(e, t.profile);
      return u && c(aa(e, u, t.coil));
    }
    case "polyhedron": {
      if (t.smooth) {
        const f = A2(e, t.smooth, t.closest);
        return a === void 0 ? f : gu(e, f, t.closest ?? t.smooth, a);
      }
      if (t.ruled) {
        const f = y2(e, t.closest ?? t.ruled, t.points, t.faces, t.closest ? "closest" : "authored");
        return a === void 0 ? f : gu(e, f, t.closest ?? t.ruled, a);
      }
      const u = (f) => a === void 0 ? f : Ey(e, f, t.points, t.faces, a);
      if (t.faces.length > Kc && st(`A polyhedron of ${t.faces.length} faces exceeds the exact faceted-solid budget (${Kc} faces).`), lg(t.points, t.faces)) {
        const f = Jh(t.points);
        return u(e.polyhedron(f.points, f.faces));
      }
      return u(e.polyhedron(t.points, t.faces));
    }
    case "union":
    case "subtract":
    case "intersect": {
      const u = ([b, g]) => b.kind === "union" ? b.shapes.flatMap((y, w) => u([y, g && { names: g.names, at: `${g.at}/${w}`, calls: `${g.calls}>${uf(b) ?? ""}` }])) : [[b, g]], f = t.shapes.map((b, g) => [b, r(g)]), d = (t.kind === "subtract" ? [f[0], ...f.slice(1).flatMap(u)] : f).map(([b, g]) => i(b, g)), m = d.filter((b) => b !== null);
      if (t.kind === "union")
        return m.length ? e.union(m[0], ...m.slice(1)) : null;
      if (t.kind === "intersect")
        return d.some((b) => b === null) || !m.length ? null : e.intersect(m[0], ...m.slice(1));
      if (!d[0])
        return null;
      const p = d.slice(1).filter((b) => b !== null);
      return p.length ? e.subtract(d[0], ...p) : d[0];
    }
    case "hull":
      return p2(e, t.shapes, l, a);
    case "minkowski":
      return st("minkowski has no exact lowering (a general Minkowski sum is not a B-rep operation of this adapter; use fillet/offset intent instead).");
    case "move": {
      const u = i(t.shape);
      return u && e.translate(u, t.vector);
    }
    case "rotate": {
      const u = i(t.shape);
      if (!u)
        return null;
      let f = u;
      for (const [h, d] of [[[1, 0, 0], t.vector[0]], [[0, 1, 0], t.vector[1]], [[0, 0, 1], t.vector[2]]])
        d && (f = e.rotate(f, h, d));
      return f;
    }
    case "scale": {
      const u = i(t.shape);
      return u && e.scale(u, t.vector);
    }
    case "mirror": {
      const u = i(t.shape);
      return u && e.mirror(u, t.vector);
    }
    case "axisRotate": {
      const u = i(t.shape);
      return u && (t.angle ? e.rotate(u, t.vector, t.angle) : u);
    }
    case "affine": {
      const u = i(t.shape);
      return u && Qs(e, u, t.matrix.slice(0, 12));
    }
    case "resize": {
      const u = i(t.shape);
      if (!u)
        return null;
      const f = e.bbox(u);
      return e.scale(u, am(t.vector, t.auto, f.min, f.max));
    }
    case "repeat": {
      const u = t.count >= 1 ? i(t.shape) : null;
      if (!u)
        return null;
      const f = o && e.topology(u).faces.map((m) => m.name);
      if (o)
        for (const m of f) {
          const p = m && o.names.origins.get(m);
          if (p)
            for (let b = 0; b < t.count; b++)
              o.names.origins.set(`${m}~${b}`, `${p}~${b}`);
        }
      const h = (m) => f ? e.nameFaces(u, f.map((p) => p && `${p}~${m}`)) : u, d = Array.from({ length: t.count }, (m, p) => p === 0 ? h(p) : e.translate(h(p), t.step.map((b) => b * p)));
      return d.length > 1 ? e.union(d[0], ...d.slice(1)) : d[0];
    }
    case "fillet":
    case "chamfer":
    case "shell": {
      const u = i(t.shape);
      if (!u)
        return null;
      const f = {
        top: [0, 0, 1],
        bottom: [0, 0, -1],
        front: [0, -1, 0],
        back: [0, 1, 0],
        right: [1, 0, 0],
        left: [-1, 0, 0]
      }, h = t.face ? { faceNormal: f[t.face], outermost: !0 } : void 0, d = t.edgeIndices?.length ? { edgeIndices: t.edgeIndices } : h ?? "all";
      return t.kind === "fillet" ? e.fillet(u, t.endSize !== void 0 ? { start: t.size, end: t.endSize } : t.size, d) : t.kind === "chamfer" ? Gr(e, u, t.size, d) : e.shell(u, t.size, h ? [h] : []);
    }
    default:
      return st(`CAD Script '${t.kind}' has no exact lowering.`);
  }
}
function b2(e, t) {
  let n = 0;
  for (const o of t)
    for (let s = 1; s + 1 < o.length; s++) {
      const r = e[o[0]], i = e[o[s]], a = e[o[s + 1]];
      n += r[0] * (i[1] * a[2] - i[2] * a[1]) - r[1] * (i[0] * a[2] - i[2] * a[0]) + r[2] * (i[0] * a[1] - i[1] * a[0]);
    }
  return n / 6;
}
function y2(e, t, n, o, s = "authored") {
  const r = e.loft(t.map((c) => ({ profile: e.profile.polygon([c.map((l) => [l[0], l[1]])]), at: [0, 0, c[0][2]] })), s === "closest" ? { ruled: !0, pairing: s } : { ruled: !0 }), i = b2(n, o), a = e.volume(r);
  if (!(Math.abs(a - i) <= 1e-7 * Math.abs(i)))
    throw r.dispose(), new B("kernel-failure", `The ruled loft's volume ${a} differs from its faceted volume ${i}; the kernel did not keep the vertex correspondence.`);
  return r;
}
const yt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], le = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], An = (e, t, n) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], ho = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Hn = (e) => {
  const t = Math.hypot(...e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
};
function M2(e) {
  const { path: { start: t, segments: n } } = e, o = [t, ...n.flatMap((i) => i.kind === "arc" ? [i.via, i.to] : [i.to])], s = Math.max(1, ...o.flat().map(Math.abs));
  let r;
  for (let i = 2; i < o.length && !r; i++) {
    const [a, c] = [yt(o[i - 1], o[i - 2]), yt(o[i], o[i - 1])], l = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
    Math.hypot(...l) > 1e-6 * Math.hypot(...a) * Math.hypot(...c) && (r = Hn(l));
  }
  return !r || o.every((i) => Math.abs(le(yt(i, t), r)) <= 1e-6 * s);
}
const w2 = (e) => {
  const t = (n) => !!n && typeof n == "object" && (n.kind === "sweep" && (n.sweep?.path.segments.length ?? 0) > ca || n.kind === "sweep" && zr(n.sweep).breaks.length > 0 || (Array.isArray(n) ? n : Object.values(n)).some(t));
  return t(e);
}, ca = 6, ps = (e, t, n) => {
  const o = Math.cos(n), s = Math.sin(n), r = ho(t, e), i = le(t, e) * (1 - o);
  return [e[0] * o + r[0] * s + t[0] * i, e[1] * o + r[1] * s + t[1] * i, e[2] * o + r[2] * s + t[2] * i];
};
function Yl(e) {
  let t = [0, 0, 0], n = [1, 0, 0], o = [0, 1, 0], s = [0, 0, 1];
  return e.map((r) => {
    const i = { at: t, u: n, v: o, w: s }, a = r.kind === "arc" ? va([...t], { via: [...r.via], to: [...r.to] }) : void 0;
    if (a) {
      const c = Hn(ho(a.x, a.y));
      n = ps(n, c, a.angle), o = ps(o, c, a.angle), s = ps(s, c, a.angle);
    }
    return t = r.to, i;
  });
}
function cm(e, t, n, { at: o, u: s, v: r, w: i }, a = 0) {
  const c = (l) => {
    const u = yt(l, o);
    return [le(s, u), le(r, u), le(i, u)];
  };
  return Qs(e, e.sweep(t, { start: [0, 0, 0], segments: n.map((l) => l.kind === "arc" ? { kind: "arc", via: c(l.via), to: c(l.to) } : { kind: "line", to: c(l.to) }) }, { anchor: "origin", ...a ? { twist: a } : {} }), [s[0], r[0], i[0], o[0], s[1], r[1], i[1], o[1], s[2], r[2], i[2], o[2]]);
}
const lm = (e, t, n, o) => e.sheet.facesOf(t, e.topology(t).faces.flatMap((s, r) => s.surface === "plane" && o.some((i) => Math.abs(le(s.normal, i.w)) > 1 - 1e-7 && Math.abs(le(yt(s.point, i.at), i.w)) < 1e-6 && Math.hypot(...yt(s.point, i.at)) <= n) ? [] : [r])), fm = (e, t) => {
  const n = e.profile.bounds(t);
  return 2 * Math.hypot(...[0, 1].map((o) => Math.max(Math.abs(n.min[o]), Math.abs(n.max[o])))) + 1e-6;
};
function x2(e, t, n, o) {
  const s = Yl(n), r = n.length, i = [0];
  n.forEach((h, d) => {
    const m = h.kind === "arc" ? va([...s[d].at], { via: [...h.via], to: [...h.to] }) : void 0;
    i.push(i[d] + (m ? m.angle * Math.hypot(...m.x) : Math.hypot(...yt(h.to, s[d].at))));
  });
  const a = Math.max(2, Math.ceil(r / (ca - 1))), c = Array.from({ length: a + 1 }, (h, d) => Math.round(r * d / a)), l = (h) => -o * i[h] / i[r], u = fm(e, t), f = e.sheet.stitch(c.slice(1).map((h, d) => {
    const m = s[c[d]], p = { ...m, u: ps(m.u, m.w, l(c[d])), v: ps(m.v, m.w, l(c[d])) };
    return lm(e, cm(e, t, n.slice(c[d], h), p, (l(h) - l(c[d])) * 180 / Math.PI), u, [m, s[h % r]]);
  }));
  if (f.kind !== "solid" || e.solidCount(f.solid) !== 1)
    throw new B("kernel-failure", "The pieces of the closed sweep do not fit together.");
  return f.solid;
}
function um(e, t, n, o) {
  const s = n.length, r = () => e.sweep(t, { start: [0, 0, 0], segments: [...n] }, { anchor: "origin" });
  if (s <= ca || Math.hypot(...n[s - 1].to) < 1e-6)
    return r();
  const i = Yl(n);
  try {
    const a = fm(e, t), c = o ? 1 : Math.ceil((s - 4) / (ca - 1)), l = [0, 2, ...Array.from({ length: c - 1 }, (h, d) => 2 + Math.round((s - 4) * (d + 1) / c)), s - 2, s], u = l.slice(1).map((h, d) => lm(e, cm(e, t, n.slice(l[d], h), i[l[d]]), a, [...d ? [i[l[d]]] : [], ...h < s ? [i[h]] : []])), f = e.sheet.stitch(u);
    if (f.kind === "solid" && e.solidCount(f.solid) === 1)
      return f.solid;
  } catch (a) {
    if (!(a instanceof B))
      throw a;
  }
  return r();
}
function v2(e) {
  const t = [], n = 2 * Math.PI, o = (r) => {
    const i = (r % n + n) % n;
    t.some((a) => {
      const c = Math.abs(a - i);
      return Math.min(c, n - c) < 1e-6;
    }) || t.push(i);
  };
  for (const r of e)
    o(r), o(r + Math.PI);
  const s = [...t];
  for (let r = 0; r < t.length && t.length <= 16; r++)
    for (const i of s)
      o(2 * i + Math.PI - t[r]);
  return (t.length <= 16 ? t : s).sort((r, i) => r - i);
}
function hm(e, t, n) {
  if (t.kind === "circle") {
    const r = (i) => [t.radius * Math.cos(i), t.radius * Math.sin(i)];
    return e.profile.path(r(n[0]), n.map((i, a) => {
      const c = n[(a + 1) % n.length];
      return { kind: "arc", via: r((i + (c > i ? c : c + 2 * Math.PI)) / 2), to: r(c) };
    }));
  }
  const [o, ...s] = t.profiles.map((r) => hm(e, r, n));
  return s.length ? t.kind === "union" ? e.profile.union(o, ...s) : t.kind === "intersect" ? e.profile.intersect(o, ...s) : e.profile.subtract(o, ...s) : o;
}
function $2(e, t, n) {
  try {
    const o = t.map((g) => e.topology(g)), s = t.map(() => /* @__PURE__ */ new Set()), r = (g) => (g || t.length) - 1;
    for (const [g, y] of n.entries())
      if (y)
        for (const w of [r(g), g]) {
          const { at: M, normal: x } = y, $ = (v) => Math.hypot(...yt(v.point, M)), E = o[w].faces.filter((v) => v.surface === "plane" && Math.abs(le(v.normal, x)) > 1 - 1e-7 && Math.abs(le(yt(v.point, M), x)) < 1e-4).sort((v, A) => $(v) - $(A));
          if (!E.length)
            return;
          s[w].add(E[0].index);
        }
    const i = t.map((g, y) => e.sheet.facesOf(g, o[y].faces.flatMap((w) => s[y].has(w.index) ? [] : [w.index]))), a = [], c = (g, y) => Math.hypot(...yt(g, y)), l = (g) => g.points[0], u = (g) => g.points[g.points.length - 1], f = (g) => g.points[g.points.length >> 1], h = (g, y) => c(l(g), l(y)) + c(u(g), u(y)), d = (g, y) => c(l(g), u(y)) + c(u(g), l(y)), m = /* @__PURE__ */ new Map(), p = (g) => {
      let y = m.get(g);
      return y || m.set(g, y = e.sheet.topology(g).edges), y;
    };
    for (const [g, y] of n.entries()) {
      if (!y)
        continue;
      const { at: w, normal: M, bend: x, wide: $ } = y, E = i[r(g)], v = i[g], A = (k) => p(k).filter((C) => C.faces.length === 1 && C.points.every((P) => Math.abs(le(yt(P, w), M)) < 1e-4 && c(P, w) < $)), S = (k, C) => {
        const P = e.sheet.mirror(k, x, w), _ = A(P).find((F) => d(C, F) < 1e-4 && c(f(C), f(F)) < 0.1 * C.length && Math.abs(C.length - F.length) < 1e-5 * C.length);
        return _ && { body: P, edgeIndices: [_.index] };
      }, I = A(E), N = new Set(A(v));
      if (!I.length || !N.size)
        return;
      if (I.length !== N.size) {
        const k = [I, [...N]].map((C) => C.reduce((P, _) => P + _.length, 0));
        if (Math.abs(k[0] - k[1]) > 1e-5 * k[0])
          return;
        continue;
      }
      for (const k of I) {
        const C = (D) => c(f(k), f(D)) + Math.min(h(k, D), d(k, D)), P = [...N].reduce((D, R) => C(R) < C(D) ? R : D);
        if (N.delete(P), Math.min(h(k, P), d(k, P)) < 1e-4 && Math.abs(k.length - P.length) <= 1e-5 * k.length)
          continue;
        const _ = { body: E, edgeIndices: [k.index] }, F = { body: v, edgeIndices: [P.index] };
        if (h(k, P) < d(k, P)) {
          a.push(e.sheet.ruled(_, F));
          continue;
        }
        const O = S(v, P), z = O ? void 0 : S(E, k);
        if (!O && !z)
          return;
        a.push(e.sheet.ruled(z ?? _, O ?? F));
      }
    }
    const b = e.sheet.stitch([...i, ...a]);
    return b.kind === "solid" ? b.solid : void 0;
  } catch (o) {
    if (o instanceof B)
      return;
    throw o;
  }
}
function E2(e, t, n, o) {
  const s = zr(n), { closed: r } = s, { segments: i } = n.path, a = s.breaks.length > 0, c = r && !s.cornerAtStart ? s.runs.slice(1) : [...s.runs], l = i.length;
  if (r && a && c.length === 1) {
    const [$] = c, E = [...i.slice($.segment), ...i.slice(0, $.segment)], v = E.length >> 1, A = (C) => [le($.u, C), le($.v, C), le($.along, C)], S = (C) => An(An(An([0, 0, 0], $.u, C[0]), $.v, C[1]), $.along, C[2]), I = (C) => A(yt(C, $.at)), N = Yl(E.map((C) => C.kind === "arc" ? { kind: "arc", via: I(C.via), to: I(C.to) } : { kind: "line", to: I(C.to) }))[v], k = { segment: ($.segment + v) % l, at: E[v - 1].to, u: S(N.u), v: S(N.v), along: S(N.w), smooth: !0 };
    k.segment > $.segment ? c.push(k) : c.unshift(k);
  }
  const u = e.profile.bounds(t), f = Math.hypot(Math.max(Math.abs(u.min[0]), Math.abs(u.max[0])), Math.max(Math.abs(u.min[1]), Math.abs(u.max[1]))), h = ($, E) => [u.min[0], u.max[0]].flatMap((v) => [u.min[1], u.max[1]].map((A) => An(An([0, 0, 0], $, v), E, A))), d = ($) => {
    const { at: E, u: v, v: A, along: S } = c[$], I = c[$].segment || l, N = i[I - 1], k = I > 1 ? i[I - 2].to : n.path.start, C = N.kind === "arc" ? va(k, N) : void 0, P = Hn(C ? ho(ho(C.x, C.y), yt(N.to, C.centre)) : yt(N.to, k)), _ = Math.max(-1, Math.min(1, le(P, S))), F = Hn([P[0] + S[0], P[1] + S[1], P[2] + S[2]]), O = Hn(ho(P, S)), z = -Math.acos(_), D = (R) => {
      const L = R === "end" ? { at: E, along: P, normal: F } : { at: E, along: An([0, 0, 0], S, -1), normal: An([0, 0, 0], F, -1) };
      return c[$].smooth ? { ...L, size: { extra: f, x: [...v], y: [...ho(L.normal, v)], wide: 1.5 * f, high: 1.5 * f, deep: 1.5 * f } } : { ...L, size: Qp(L, R === "end" ? h(ps(v, O, z), ps(A, O, z)) : h(v, A)) };
    };
    return { into: P, normal: F, offset: le(F, E), extra: f * Math.sqrt((1 - _) / (1 + _)) * 1.01 + 0.01, cut: D };
  }, m = ({ at: $, normal: E, size: { x: v, y: A, wide: S, high: I, deep: N } }) => {
    const k = An($, E, N / 2);
    return Qs(e, e.box([2 * S, 2 * I, N]), [v[0], A[0], E[0], k[0], v[1], A[1], E[1], k[1], v[2], A[2], E[2], k[2]]);
  }, p = a && o && !s.closing ? c.map(($, E) => E || r ? $.smooth ? $.u : Hn(ho(d(E).into, $.along)) : void 0) : [], b = p.length ? v2(p.flatMap(($, E) => $ && !c[E].smooth ? [Math.atan2(le($, c[E].v), le($, c[E].u))] : [])) : void 0, g = c.map(($, E) => {
    const v = E || r ? d(E) : void 0, A = E + 1 < c.length || r ? d((E + 1) % c.length) : void 0, { u: S, v: I, along: N } = $, k = [...i.slice($.segment, c[E + 1]?.segment), ...E === c.length - 1 ? i.slice(0, c[0].segment) : []], C = k[0], P = k[k.length - 1], _ = a ? [v?.cut("begin"), A?.cut("end")] : [], F = _[0]?.size.extra ?? v?.extra ?? 0, O = _[1]?.size.extra ?? A?.extra ?? 0, z = F ? An($.at, N, -F) : $.at, D = (U) => {
      const j = yt(U, z);
      return [le(S, j), le(I, j), le(N, j)];
    }, R = k.map((U) => {
      const j = D(A && U === P && U.kind === "line" ? An(U.to, A.into, O) : U.to);
      return U.kind === "arc" ? { kind: "arc", via: D(U.via), to: j } : { kind: "line", to: j };
    });
    for (let U = R.length - 1; U > 0; U--) {
      const [j, X] = [R[U - 1], R[U]], K = R[U - 2]?.to ?? [0, 0, 0];
      j.kind === "line" && X.kind === "line" && le(Hn(yt(j.to, K)), Hn(yt(X.to, j.to))) > 1 - 1e-9 && R.splice(U - 1, 1);
    }
    v && C.kind === "arc" && R.unshift({ kind: "line", to: D($.at) }), A && P.kind === "arc" && R.push({ kind: "line", to: D(An(P.to, A.into, O)) });
    let L = Qs(e, um(e, b ? hm(e, o, b) : t, R, !!o), [S[0], I[0], N[0], z[0], S[1], I[1], N[1], z[1], S[2], I[2], N[2], z[2]]);
    if (a) {
      const U = _.flatMap((j) => j ? [m(j)] : []);
      return t2(U.length ? e.subtract(L, ...U) : L);
    }
    return v && (L = e.splitByPlane(L, v.normal, v.offset)[0]), A && (L = e.splitByPlane(L, A.normal, A.offset)[1]), L;
  }), y = g.reduce(($, E) => $ + e.volume(E), 0), w = (a ? im : 1e-6) * y, M = b && $2(e, g, c.map(($, E) => E || r ? { at: $.at, normal: d(E).normal, bend: p[E], wide: 1.2 * Math.hypot(d(E).extra, f) } : void 0));
  if (M && e.solidCount(M) === 1 && Math.abs(e.volume(M) - y) <= w)
    return M;
  const x = e.union(g[0], ...g.slice(1));
  if (e.solidCount(x) !== 1 || Math.abs(e.volume(x) - y) > w)
    throw new B("kernel-failure", "The parts of the sweep between its corners overlap or do not meet.");
  return x;
}
function S2(e, t, n, o, s) {
  const r = zr(n), i = !!o;
  if (r.breaks.length || r.runs.length > 1 && !M2(n))
    return E2(e, t, n, o);
  const { origin: a, u: c, v: l, along: u } = r, f = (m) => {
    const p = [m[0] - a[0], m[1] - a[1], m[2] - a[2]], b = (g) => g[0] * p[0] + g[1] * p[1] + g[2] * p[2];
    return [b(c), b(l), b(u)];
  }, h = { start: [0, 0, 0], segments: n.path.segments.map((m) => m.kind === "arc" ? { kind: "arc", via: f(m.via), to: f(m.to) } : { kind: "line", to: f(m.to) }) }, d = r.closing && !i ? x2(e, t, h.segments, r.closing) : r.runs.length === 1 && !n.twist && n.scale === 1 ? um(e, t, h.segments, i) : e.sweep(t, h, { anchor: "origin", ...n.twist ? { twist: n.twist } : {}, ...n.scale !== 1 ? { scale: [1, n.scale] } : {} });
  return Qs(e, s(d), [c[0], l[0], u[0], a[0], c[1], l[1], u[1], a[1], c[2], l[2], u[2], a[2]]);
}
function A2(e, t, n) {
  const o = e.loft((n ?? t).map((i) => ({ profile: e.profile.polygon([i.map((a) => [a[0], a[1]])]), at: [0, 0, i[0][2]] })), n ? { ruled: !1, pairing: "closest" } : { ruled: !1 }), s = Yp(Zp(t)), r = e.volume(o);
  if (!(Math.abs(r - s) <= 1e-7 * Math.abs(s)))
    throw o.dispose(), new B("kernel-failure", `The smooth loft's volume ${r} differs from the volume ${s} of the surface CAD Script defines; the kernel built another surface.`);
  return o;
}
function T2(e, t) {
  let n;
  try {
    n = xa(t).shape;
  } catch (s) {
    throw s instanceof qp ? new B("invalid-input", `CAD Script: ${s.message}`, { cause: s }) : s;
  }
  const o = e.scope(() => bo(e, n));
  if (!o)
    throw new B("invalid-input", "The program produces no solid.");
  if (!(e.volume(o) > 0))
    throw o.dispose(), new B("kernel-failure", "The exact result has no positive volume.");
  return o;
}
const I2 = (e) => ({ version: 1, language: "brickwright-cad-script", source: e, parameters: {} }), Ls = 1048576, Zl = 4, dm = Object.freeze({ maxFeatureEdges: 400, maxShellFaces: 160, maxMemoryBytes: 512 * Ls, recycleAboveBytes: 192 * Ls, requestTimeoutMs: 6e4, maxStepImportBytes: 4 * Ls }), P2 = Object.freeze({ maxFeatureEdges: 1e3, maxShellFaces: 500, maxMemoryBytes: 2048 * Ls, recycleAboveBytes: 512 * Ls, requestTimeoutMs: 12e4, maxStepImportBytes: 16 * Ls }), N2 = Object.freeze({ maxFeatureEdges: 1 / 0, maxShellFaces: 1 / 0, maxMemoryBytes: 1 / 0, recycleAboveBytes: 1 / 0, requestTimeoutMs: 1 / 0, maxStepImportBytes: 1 / 0 });
function _2(e, t = dm) {
  const n = { ...t };
  for (const o of Object.keys(t)) {
    const s = e?.[o];
    typeof s == "number" && s > 0 && (n[o] = s);
  }
  return Object.freeze(n);
}
function mm(e) {
  const t = e.requestTimeoutMs;
  return Number.isFinite(t) && t > 0 ? Math.max(1, Math.floor(t / 2e3)) : void 0;
}
function pm(e) {
  const t = mm(e);
  return { ...Number.isFinite(e.maxMemoryBytes) && e.maxMemoryBytes > 0 ? { maxMemoryBytes: e.maxMemoryBytes } : {}, ...t !== void 0 ? { guardSeconds: t } : {} };
}
function ro(e) {
  for (let t = e, n = 0; t && n < 8; t = t.cause, n++) {
    if (typeof WebAssembly < "u" && t instanceof WebAssembly.RuntimeError || t instanceof RangeError && /memory|allocat/i.test(t.message))
      return !0;
    const o = t instanceof Error ? t.message : typeof t == "string" ? t : "";
    if (/\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed/i.test(o))
      return !0;
  }
  return !1;
}
const k2 = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
function C2(e, t) {
  const [n, o, s] = t.faceNormal, r = Math.hypot(n, o, s);
  if (!(r > 0))
    return;
  const i = [n / r, o / r, s / r], a = e.filter((l) => {
    if (l.isPlanar === !1 || l.isPlanar === void 0 && l.geomType !== "plane")
      return !1;
    const u = l.normalAt();
    return u.x * i[0] + u.y * i[1] + u.z * i[2] > 1 - 1e-9;
  });
  if (!t.outermost)
    return a.length === 1 ? a[0] : void 0;
  const c = (l) => {
    const u = l.center?.();
    return u ? u.x * i[0] + u.y * i[1] + u.z * i[2] : 0;
  };
  return a.sort((l, u) => c(u) - c(l))[0];
}
function gm(e, t, n = "all") {
  const o = k2(e);
  if (!o)
    return;
  const s = [...o.faces()];
  let r;
  if (t !== "shell" && t !== "draft" && n !== "all" && "edgeIndices" in n) {
    if (!o.edges)
      return;
    const c = [...o.edges()];
    r = n.edgeIndices.map((l) => c[l]).filter(Boolean);
  } else if (t !== "shell" && t !== "draft" && n !== "all") {
    const c = C2(s, n);
    if (!c)
      return { edges: 0, curvedEdges: 0, faces: s.length, weightedEdges: 0 };
    r = c.edges();
  } else if (o.edges)
    r = o.edges();
  else {
    const c = /* @__PURE__ */ new Map();
    let l = 0;
    for (const u of s)
      for (const f of u.edges())
        c.set(f._identity?.() ?? String(l++), f);
    r = c.values();
  }
  let i = 0, a = 0;
  for (const c of r)
    i++, c.geomType !== "line" && a++;
  return { edges: i, curvedEdges: a, faces: s.length, weightedEdges: i - a + Zl * a };
}
function Yc(e, t, n, o) {
  if (!Number.isFinite(o.maxFeatureEdges) && !Number.isFinite(o.maxShellFaces))
    return;
  const s = gm(e, t, n);
  if (s) {
    if (t === "shell") {
      if (s.faces > o.maxShellFaces)
        throw new B("unsupported", T`Shelling a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Shell a simpler body, or add the holes after shelling.`);
    } else if (t === "draft") {
      if (s.faces > o.maxShellFaces)
        throw new B("unsupported", T`Drafting a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Draft a simpler body, or add the details after the draft. The model was not changed.`);
    } else if (s.weightedEdges > o.maxFeatureEdges) {
      const r = Math.floor(o.maxFeatureEdges / Zl), i = o.maxFeatureEdges;
      throw new B("unsupported", t === "fillet" ? T`Rounding ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.` : T`Beveling ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.`);
    }
    return s;
  }
}
const O2 = 6, F2 = 250, la = (e) => e.part ?? e, z2 = /* @__PURE__ */ new Set(["exact-feature", "loft", "surface", "rib"]), Fu = /* @__PURE__ */ new WeakMap();
function R2(e) {
  const t = Fu.get(e);
  if (t !== void 0)
    return t;
  const n = (s) => typeof s == "string" ? s.length < 4e3 && (s.match(/[a-zA-Z0-9][a-zA-Z0-9_-]*:f\d+/g) ?? []).some((r) => Fh(e, r)) : Array.isArray(s) ? typeof s[0] != "number" && s.some(n) : !!s && typeof s == "object" && !ArrayBuffer.isView(s) && Object.values(s).some(n), o = n(e);
  return Object.isFrozen(e) && Fu.set(e, o), o;
}
const D2 = (e, t) => t == null ? e : { ...e, name: t || null }, oc = (e, t) => (t ? "named " : "plain ") + e;
function L2(e, t = F2) {
  const n = /* @__PURE__ */ new Map(), o = e.maxMemoryBytes;
  let s = [], r = 0;
  const i = () => {
    for (const { solid: p } of n.values())
      p.dispose();
    n.clear();
  }, a = {
    key(p, b, g, y) {
      for (let v = g; v !== b; ) {
        const A = p.nodes[v];
        if (A?.kind !== "exact-feature" || df(A.operation)) {
          if (p.nodes[b].kind === "exact-feature")
            return;
          break;
        }
        v = A.source;
      }
      if (R2(p))
        return;
      const w = {};
      let M = !1;
      const x = (v) => {
        if (w[v])
          return;
        const A = p.nodes[v];
        w[v] = A, z2.has(A.kind) || e1(A).some((S) => {
          const I = p.sketches?.[S];
          return !!I && yr(I.plane);
        }) ? M = !0 : Go(A).forEach(x);
      };
      let $ = b;
      for (let v = p.nodes[$]; v.kind === "exact-feature"; v = p.nodes[$]) {
        if (df(v.operation) || v.upTo && vl(p, $, v.upTo))
          return;
        const { display: A, ...S } = v;
        w[$] = S, $ = v.source;
      }
      if (x($), M)
        return;
      const E = $a(p);
      return JSON.stringify([y ?? "", Object.keys(w).filter((v) => E.has(v)), Oh({ ...p, id: "", roots: [b], nodes: { ...w, [b]: { ...w[b], transform: et() } }, assembly: void 0 }), w[b].transform]);
    },
    find(p, b) {
      const g = (M) => {
        const x = n.get(M);
        return x && (n.delete(M), n.set(M, x)), x;
      }, y = g(oc(p, b));
      if (y || b)
        return y;
      const w = g(oc(p, !0));
      return w && { solid: e.nameFaces(w.solid, e.topology(w.solid).faces.map(() => "")), notes: w.notes };
    },
    offer(p, b, g, y, w) {
      const M = oc(p, b);
      !r || w < t || [...n.values(), ...s.map(([, x]) => x)].some((x) => la(x.solid) === la(g)) || s.push([M, { solid: g, notes: y }]);
    },
    get size() {
      return n.size;
    },
    clear: i
  }, c = (p) => {
    !r && o && n.size && e.memory().used > o / 2 && i();
    const b = s.length;
    r++;
    try {
      const { result: g } = e.scope(() => ({ result: p(), offered: s.map(([, { solid: w }]) => w) }));
      if (r === 1) {
        for (const [y, w] of s)
          n.get(y)?.solid.dispose(), n.delete(y), n.set(y, w);
        s = [];
        for (const [y, { solid: w }] of n) {
          if (n.size <= O2)
            break;
          n.delete(y), w.dispose();
        }
      }
      return g;
    } catch (g) {
      throw s.length = b, g;
    } finally {
      r--;
    }
  }, l = (p) => {
    const b = /* @__PURE__ */ new WeakMap();
    return { known: b, of: (g) => {
      let y = b.get(g);
      return y === void 0 && (y = p(g), b.set(g, y)), y;
    } };
  }, u = l((p) => e.topology(p)), f = l((p) => e.volume(p)), h = l((p) => e.bbox(p)), d = (p, b) => {
    const g = e.nameFaces(p, b), y = u.known.get(p), w = f.known.get(p), M = h.known.get(p);
    return g === p || (y && u.known.set(g, { ...y, faces: y.faces.map((x, $) => D2(x, b[$])) }), w !== void 0 && f.known.set(g, w), M && h.known.set(g, M)), g;
  }, m = Object.fromEntries(Object.entries({ scope: c, topology: u.of, volume: f.of, bbox: h.of, nameFaces: d }).map(([p, b]) => [p, { value: b, enumerable: !0, configurable: !0, writable: !0 }]));
  return { kernel: Object.create(e, m), kept: a };
}
function bm(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (s?.kind !== "exact-feature" && s?.kind !== "loft" && s?.kind !== "code")
    throw new B("invalid-input", T`${n} is not an exact feature`);
  const r = Bt(e, t, n, { local: !0, limits: o.limits, breps: o.breps });
  if (!e.isValid(r))
    throw new B("kernel-failure", T`${s.name}: the exact result is not a valid closed solid.`);
  const i = vn(e, r, s.name);
  if (s.kind === "code")
    return { display: { sourceKey: t1(s.program), ...i }, volume: e.volume(r) };
  if (s.kind === "loft")
    return { display: { sourceKey: Ch(t, n), ...i }, volume: e.volume(r) };
  const a = By(r, n), c = jr(t, n) ? hM(e, t, r) : [], l = s.sketchId ? e.solidCount(r) : 1;
  return { display: { sourceKey: Fr(t, n), ...i, ...c.length ? { seams: c } : {} }, volume: e.volume(r), ...a ? { bend: a } : {}, ...l > 1 ? { pieces: l } : {} };
}
const Zc = 2e3, Jc = 6e3, fa = 4e5;
function Ca(e) {
  const t = Math.hypot(...e.max.map((n, o) => n - e.min[o]));
  return Math.min(0.05, Math.max(0.01, t * 2e-4));
}
const B2 = (e) => e.flatMap((t) => [t[0], t[1], t[2]]);
function U2(e, t) {
  if (!e || !t)
    return;
  const n = e.lastIndexOf("/") + 1, o = t.get(e.slice(n));
  return o && e.slice(0, n) + o;
}
function ym(e, t, n, o, s = { triangles: fa }, r) {
  const i = r && Om(r), a = e.topology(t);
  if (a.faces.length > Zc || a.edges.length > Jc)
    throw new B("unsupported", T`${o} has ${a.faces.length} faces and ${a.edges.length} edges, more than an exact drawing takes (${Zc} and ${Jc}).`);
  const c = e.bbox(t), l = { min: [...c.min], max: [...c.max] }, u = Ca(l);
  let f = Sn(e, t, { tolerance: u, angleDeg: 10, faces: !0 });
  if (f?.bands && f.planarFallbacks && (f = Sn(e, t, { tolerance: u, angleDeg: 10, bands: !1, faces: !0 })), !f?.faceOf)
    throw new B("unsupported", T`${o}: the exact kernel did not mesh the body face by face.`);
  const h = f.indices.length / 3;
  if (h > s.triangles)
    throw new B("unsupported", T`${o}: the exact drawing would need more than ${fa} triangles.`);
  return s.triangles -= h, {
    id: n,
    name: o,
    tolerance: u,
    bounds: l,
    faces: a.faces.map((d) => {
      const m = U2(d.name, r?.origins), p = d.name ? i?.(d.name) : void 0;
      return {
        surface: d.surface,
        ...d.name ? { name: d.name } : {},
        ...m ? { origin: m } : {},
        ...p ? { old: p } : {},
        point: [...d.point],
        normal: [...d.normal],
        ...d.radius !== void 0 ? { radius: d.radius } : {},
        ...d.axis ? { axis: { origin: [...d.axis.origin], direction: [...d.axis.direction] } } : {}
      };
    }),
    edges: a.edges.map((d) => ({
      curve: d.curve,
      faces: [...d.faces],
      points: B2(d.points),
      closed: d.closed,
      length: d.length,
      ...d.curve === "circle" && d.radius !== void 0 && d.center && d.axis ? { circle: { center: [...d.center], radius: d.radius, axis: [...d.axis] } } : {}
    })),
    mesh: { positions: Float64Array.from(f.positions), indices: Uint32Array.from(f.indices), faceOf: Uint32Array.from(f.faceOf) }
  };
}
function Mm(e, t, n, o) {
  const s = [], r = [], i = { triangles: fa };
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      s.push(e.scope(() => {
        const l = bs(), u = Fa(e, t, a, { limits: o.limits, breps: o.breps, named: !0, notes: l });
        if (!e.isValid(u))
          throw new B("kernel-failure", T`${c}: the exact result is not a valid closed solid.`);
        return ym(e, u, a, c, i, l);
      }));
    } catch (l) {
      if (o.fatal(l))
        throw l;
      const u = l instanceof Bs ? l.diagnostic.code : l instanceof B ? l.code : "kernel-failure";
      r.push({ id: a, name: c, code: u, message: l instanceof Error ? l.message : String(l) });
    }
  }
  return { bodies: s, failures: r };
}
const j2 = /#(\d+)\s*=\s*([^';]*(?:'[^']*'[^';]*)*);/g, G2 = { PLANE: "plane", CYLINDRICAL_SURFACE: "cylinder", CONICAL_SURFACE: "cone", SPHERICAL_SURFACE: "sphere", TOROIDAL_SURFACE: "torus" }, V2 = { red: "#ff0000", green: "#00ff00", blue: "#0000ff", yellow: "#ffff00", magenta: "#ff00ff", cyan: "#00ffff", black: "#000000", white: "#ffffff" }, Xr = (e) => e === void 0 ? "" : /^[A-Za-z0-9_]*/.exec(e)[0].toUpperCase(), Fs = (e) => e === void 0 ? [] : Array.from(e.replace(/'[^']*'/g, "''").matchAll(/#(\d+)/g), (t) => Number(t[1])), X2 = (e) => Math.round(Math.min(1, Math.max(0, e)) * 255).toString(16).padStart(2, "0");
function wm(e) {
  const t = e.includes("/*") ? e.replace(/\/\*[\s\S]*?\*\//g, "") : e, n = /* @__PURE__ */ new Map();
  for (const o of t.matchAll(j2))
    n.set(Number(o[1]), o[2].trim());
  return n;
}
function xm(e, t) {
  const n = [], o = [];
  for (const s of Fs(e.get(t))) {
    const r = Xr(e.get(s)) === "ORIENTED_CLOSED_SHELL" ? Fs(e.get(s))[0] : s, i = Fs(e.get(r));
    n.push(...i), o.push(...i.map(() => r));
  }
  return { ids: n, shells: o, kinds: n.map((s) => G2[Xr(e.get(Fs(e.get(s)).at(-1) ?? -1))]) };
}
const H2 = (e) => /^(MANIFOLD_SOLID_BREP|BREP_WITH_VOIDS|FACETED_BREP)$/.test(Xr(e));
function K2(e, t) {
  if (!/STYLED_ITEM/i.test(e))
    return t.map(() => {
    });
  const n = wm(e), o = /* @__PURE__ */ new Map(), s = (l, u = 0) => {
    if (o.has(l))
      return o.get(l);
    const f = n.get(l), h = Xr(f);
    let d;
    if (h === "COLOUR_RGB") {
      const m = f.replace(/'[^']*'/g, "").match(/[-+\d.][-+\d.eE]*/g)?.map(Number) ?? [];
      m.length === 3 && m.every(Number.isFinite) && (d = "#" + m.map(X2).join(""));
    } else if (h === "DRAUGHTING_PRE_DEFINED_COLOUR")
      d = V2[/'([^']*)'/.exec(f)?.[1].trim().toLowerCase() ?? ""];
    else if (f && u < 12 && !/^(CURVE|POINT|TEXT|SYMBOL)_/.test(h)) {
      for (const m of Fs(f))
        if (d = s(m, u + 1))
          break;
    }
    return o.set(l, d), d;
  }, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const l of n.values()) {
    const u = Xr(l);
    if (u !== "STYLED_ITEM" && u !== "OVER_RIDING_STYLED_ITEM")
      continue;
    const f = /^\w+\s*\(\s*'[^']*'(?:'[^']*')*\s*,\s*\(([^)]*)\)\s*,\s*#(\d+)/.exec(l);
    if (f)
      for (const h of Fs(f[1])) {
        const d = s(h);
        if (d) {
          (u === "STYLED_ITEM" ? r : i).set(Number(f[2]), d);
          break;
        }
      }
  }
  const a = /* @__PURE__ */ new Map(), c = (l) => i.get(l) ?? r.get(l);
  return t.map((l) => {
    if (!a.has(l)) {
      const { ids: u, shells: f, kinds: h } = xm(n, l), d = u.map((m, p) => c(m) ?? c(f[p]));
      a.set(l, d.some(Boolean) ? { ids: u, kinds: h, colours: d } : void 0);
    }
    return a.get(l);
  });
}
const vm = (e, t) => e.length === t.ids.length && t.kinds.every((n, o) => n === void 0 || n === e[o].surface);
function Jl(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  e.forEach((c, l) => {
    const u = t[l] ?? n;
    u && o.set(u, (o.get(u) ?? 0) + c.area);
  });
  const s = [...o].sort((c, l) => l[1] - c[1])[0]?.[0] ?? n, r = (c) => e.flatMap((l, u) => {
    const f = t[u] ?? n;
    return f && f !== c ? [[u, f]] : [];
  });
  let i = n ?? s, a = r(i);
  if (a.length > Mr && s !== i && (i = s, a = r(s)), a.length > Mr) {
    const c = new Set([...a].sort((l, u) => e[u[0]].area - e[l[0]].area).slice(0, Mr));
    a = a.filter((l) => c.has(l));
  }
  return { color: i, looks: a };
}
function $m(e, t, n, o, s) {
  const r = e.bbox(n), i = { tolerance: Ca({ min: [...r.min], max: [...r.max] }), angleDeg: 15, faces: !0 }, a = Sn(e, t, i), c = Sn(e, n, i);
  if (!a?.faceOf || !c?.faceOf)
    return;
  const l = Array.from(c.positions);
  if (s)
    for (let m = 0; m < l.length; m += 3) {
      const p = s([l[m], l[m + 1], l[m + 2]]);
      for (let b = 0; b < 3; b++)
        l[m + b] = p[b];
    }
  const u = n1(a, { positions: l, indices: c.indices, face: c.faceOf }), f = e.topology(t).faces.map((m) => m.name), h = /* @__PURE__ */ new Map(), d = a.positions;
  return u.forEach((m, p) => {
    const b = f[a.faceOf[p]], g = m < 0 ? void 0 : o[m];
    if (!b)
      return;
    const [y, w, M] = [0, 1, 2].map((A) => 3 * a.indices[3 * p + A]), x = [0, 1, 2].map((A) => d[w + A] - d[y + A]), $ = [0, 1, 2].map((A) => d[M + A] - d[y + A]), E = Math.hypot(x[1] * $[2] - x[2] * $[1], x[2] * $[0] - x[0] * $[2], x[0] * $[1] - x[1] * $[0]), v = h.get(b) ?? /* @__PURE__ */ new Map();
    h.set(b, v), v.set(g ?? "", (v.get(g ?? "") ?? 0) + E);
  }), new Map([...h].flatMap(([m, p]) => {
    const [b] = [...p].sort((g, y) => y[1] - g[1])[0];
    return b ? [[m, b]] : [];
  }));
}
function W2(e, t) {
  const n = t.flatMap((g, y) => g.colours?.some(Boolean) ? [y] : []);
  if (!n.length)
    return { step: e, lost: [] };
  const o = wm(e), s = [...o].flatMap(([g, y]) => H2(y) ? [g] : []), r = [], i = /* @__PURE__ */ new Map(), a = [], c = [];
  let l = 0;
  for (const g of o.keys())
    l = Math.max(l, g);
  const u = (g) => (a.push(`#${++l}=${g};`), l), f = (g) => {
    let y = i.get(g);
    if (y === void 0) {
      const w = u(`COLOUR_RGB('',${[1, 3, 5].map((x) => (parseInt(g.slice(x, x + 2), 16) / 255).toFixed(6)).join(",")})`), M = u(`FILL_AREA_STYLE('',(#${u(`FILL_AREA_STYLE_COLOUR('',#${w})`)}))`);
      i.set(g, y = u(`PRESENTATION_STYLE_ASSIGNMENT((#${u(`SURFACE_STYLE_USAGE(.BOTH.,#${u(`SURFACE_SIDE_STYLE('',(#${u(`SURFACE_STYLE_FILL_AREA(#${M})`)}))`)})`)}))`));
    }
    return y;
  }, h = /(MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION\s*\(\s*'[^']*'\s*,\s*\([^)]*)\)/.exec(e), d = s.length === t.reduce((g, y) => g + y.pieces, 0);
  let m = 0;
  if (t.forEach((g, y) => {
    const w = s.slice(m, m += g.pieces);
    if (!n.includes(y))
      return;
    const M = w.map(($) => xm(o, $)), x = { ids: M.flatMap(($) => $.ids), kinds: M.flatMap(($) => $.kinds) };
    if (!h || !d || !vm(g.faces, x)) {
      r.push(y);
      return;
    }
    x.ids.forEach(($, E) => {
      const v = g.colours[E];
      v && c.push(u(`STYLED_ITEM('color',(#${f(v)}),#${$})`));
    });
  }), !c.length)
    return { step: e, lost: r };
  const p = e.replace(h[0], () => `${h[1]},${c.map((g) => `#${g}`).join(",")})`), b = p.lastIndexOf("ENDSEC;");
  return { step: `${p.slice(0, b)}${a.join(`
`)}
${p.slice(b)}`, lost: r };
}
const zu = 1e-7, Ru = 1e-6, Qc = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, Du = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12), el = (e) => [e[0], e[1], e[2]], q2 = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function Em(e, t, n) {
  const o = { of: n.map(() => {
  }), lost: [] };
  let s, r;
  try {
    if (s = new TextDecoder("latin1").decode(t), !/STYLED_ITEM/.test(s))
      return o;
    r = Gh(s).solids;
  } catch {
    return o;
  }
  if (r.length !== n.length)
    return o;
  const i = [], a = K2(s, r);
  return { lost: i, of: n.map(({ solid: c, instanceOf: l }, u) => {
    const f = typeof l == "number" ? void 0 : a[u];
    if (f) {
      if (!vm(e.topology(c).faces, f)) {
        i.push(u);
        return;
      }
      return f.colours;
    }
  }) };
}
function Ql(e) {
  if (!(e instanceof B))
    return e;
  const t = e.message;
  let n, o;
  return /^This is not a STEP file/.test(t) ? o = T("This is not a STEP file: it does not start with ISO-10303-21.") : /^The STEP file is incomplete/.test(t) ? o = T("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).") : /^STEP input must not be empty/.test(t) ? o = T("The STEP file is empty.") : /^The STEP file holds no solid/.test(t) ? o = T("The STEP file holds no solid (no B-rep body).") : (n = /^The STEP file is malformed: ([\s\S]*)$/.exec(t)) ? o = T`The STEP file is malformed: ${n[1]}` : (n = /^The STEP file cannot be read exactly: ([\s\S]*)$/.exec(t)) ? o = T`The STEP file cannot be read exactly, so nothing was imported: ${n[1]}` : (n = /^The STEP file's (.*) is an open surface \(a sheet\), not a closed solid\.$/.exec(t)) ? o = T`The STEP file's ${n[1]} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (n = /^The STEP file's (.*) is not a valid closed solid, even after repair\.$/.exec(t)) ? o = T`The STEP file's ${n[1]} is not a valid closed solid, even after repair, so nothing was imported.` : (n = /^The STEP file holds (\d+) bodies; at most (\d+) can be imported\.$/.exec(t)) && (o = T`The STEP file holds ${n[1]} bodies; at most ${n[2]} can be imported at once.`), o ? new B(e.code, o, { cause: e }) : e;
}
function Sm(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The STEP file is empty."));
  if (t.byteLength > Xi)
    throw new B("unsupported", T`The STEP file is larger than ${Xi / 1048576} MiB.`);
  let s;
  o?.({ phase: "read", done: 0, total: 1 });
  try {
    s = e.importStepBodies(t, { maxBodies: qr });
  } catch (u) {
    throw Ql(u);
  }
  const r = n.replace(/\.(step|stp)$/i, "") || "STEP body", i = s.bodies.length, a = Em(e, t, s.bodies), c = [...s.notes], l = s.bodies.map(({ solid: u, name: f, color: h, occurrence: d, instanceOf: m, placement: p }, b) => {
    o?.({ phase: "body", done: b, total: i });
    const g = q2(f) || (i > 1 ? `${r} ${b + 1}` : r), y = { name: g, occurrence: d ? d.map(($) => ({ product: $.product, instance: $.instance })) : null, color: Qc(h) };
    if (typeof m == "number" && p) {
      const $ = p.rotation;
      return { ...y, copyOf: { source: m, transform: { position: el(p.translation), rotation: Ea([$[0][0], $[0][1], $[0][2], $[1][0], $[1][1], $[1][2], $[2][0], $[2][1], $[2][2]]), scale: [1, 1, 1] } } };
    }
    const w = a.of[b];
    if (a.lost.includes(b) && c.push(`The face colours of ${g} were not kept`), !w)
      return { ...y, body: rn(e, u, g) };
    const { color: M, looks: x } = Jl(e.topology(u).faces, w, y.color);
    return { ...y, color: M, body: rn(e, u, g), ...x.length ? { looks: x } : {} };
  });
  return o?.({ phase: "body", done: i, total: i }), { bodies: l, notes: c };
}
function rn(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  if (i.length > Hi)
    throw new B("unsupported", T`${n}: its exact B-rep is larger than ${Hi / 1048576} MiB as STEP, so it cannot be stored in the model.`);
  const a = vn(e, t, n, Mc);
  return qM(n, o, r, a, Mc.tolerance), { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: el(r.min), max: el(r.max) }, display: a };
}
function Hr(e, t, n) {
  const o = e.importStepBodies(t.brep.text, { maxBodies: 1 });
  if (o.bodies.length !== 1)
    throw new B("kernel-failure", T`${n}: the stored exact B-rep does not hold exactly one solid.`);
  const s = o.bodies[0].solid, r = e.bbox(s), i = t.measures;
  if (Du(e.volume(s), i.volume) > zu || Du(e.area(s), i.area) > zu || [0, 1, 2].some((a) => Math.abs(r.min[a] - i.min[a]) > Ru || Math.abs(r.max[a] - i.max[a]) > Ru))
    throw s.dispose(), new B("kernel-failure", T`${n}: its stored exact B-rep does not read back as it was imported (volume, area or box differ), so exact work on it is refused. Import the STEP file again.`);
  return s;
}
const Y2 = 8, Lu = (e) => JSON.stringify(e);
function Pr(e, t = 16, n) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), r = (a, c) => Hr(e, a, c), i = (a) => `${o1(a)}|${JSON.stringify(a.measures)}`;
  return {
    /** Read every exact body of `nodes` that is not cached yet. Call outside `k.scope`. The bodies of
     * this request are all kept (a 58-body STEP board measured with only 16 kept read 42 of them
     * twice); older ones are dropped down to `capacity`. */
    warm(a) {
      const c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
      for (const u of a) {
        if (u.kind === "code") {
          const { program: m } = u;
          if (!m.source.includes("sweep"))
            continue;
          const p = Lu(m);
          if (o.has(p)) {
            const b = o.get(p);
            o.delete(p), o.set(p, b), l.add(p);
            continue;
          }
          try {
            const { shape: b } = xa(m);
            if (!w2(b))
              continue;
            const g = Pd(b), y = e.scope(() => bo(e, b, g));
            y && (o.set(p, { solid: y, shape: b, names: g }), l.add(p));
          } catch (b) {
            if (ro(b))
              throw b;
          }
          continue;
        }
        if (u.kind !== "exact-body")
          continue;
        const f = u, h = i(f), d = s.get(h);
        if (c.add(h), d) {
          s.delete(h), s.set(h, d);
          continue;
        }
        s.set(h, r(f, f.name));
      }
      for (const [u, f] of s) {
        if (s.size <= Math.max(t, c.size))
          break;
        c.has(u) || (s.delete(u), f.dispose());
      }
      for (const [u, { solid: f }] of o) {
        if (o.size <= Math.max(Y2, l.size))
          break;
        l.has(u) || (o.delete(u), f.dispose());
      }
    },
    /** The cached solid, or one read now (owned by the caller's scope). */
    solid(a) {
      return s.get(i(a)) ?? r(a, a.name);
    },
    /** A script's solid with its faces named, when it is one that takes long to build. */
    script(a) {
      return o.get(Lu(a));
    },
    /** Joined bodies that took long to build (kept-solids.ts). */
    kept: n,
    /** Whether this cache frees `solid`. */
    owns(a) {
      const c = la(a);
      return [...s.values(), ...[...o.values()].map((l) => l.solid)].some((l) => la(l) === c);
    },
    get size() {
      return s.size;
    },
    clear() {
      n?.clear();
      for (const { solid: a } of o.values())
        a.dispose();
      o.clear();
      for (const a of s.values())
        a.dispose();
      s.clear();
    }
  };
}
const Oa = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], wo = (e) => {
  throw new B("invalid-input", e);
};
function Z2(e, t, n, o, s) {
  const r = e.topology(o).faces.filter((c) => c.name === s.face);
  r.length || wo(T`The face ${xo(t, s.face)} no longer exists after a change. Choose another face; nothing was rebuilt.`);
  const i = K1(t, n.source, s);
  let a;
  for (const c of r) {
    const l = e.sheet.curvatureAt(o, c.index, i), u = Math.hypot(...l.point.map((f, h) => f - i[h]));
    (!a || u < a.d) && (a = { d: u, face: c, at: { point: [...l.point], normal: [...l.normal] } });
  }
  return { face: a.face, pieces: r.map((c) => c.index), frame: W1(t, n.source, { ...a.face, name: s.face }, a.at) };
}
const Am = Math.PI / 16;
function Bu(e) {
  const t = (r, i, a, c) => ({ at: (l) => [r[0] + i * Math.cos(a + c * l), r[1] + i * Math.sin(a + c * l)], turn: Math.abs(c), pieces: Math.max(1, Math.ceil(Math.abs(c) / Am)) });
  if (e.kind === "circle")
    return [0, 1].map((r) => t(e.center, e.radius, r * Math.PI, Math.PI));
  const n = e.points.length, o = e.points.map((r, i) => {
    const a = e.points[(i + 1) % n], c = e.bulges[i] ?? 0, l = c ? s1(r, a, c) : void 0;
    return l ? t(l.center, l.radius, l.start, l.sweep) : { at: (u) => [r[0] + (a[0] - r[0]) * u, r[1] + (a[1] - r[1]) * u], pieces: 1, turn: 0 };
  });
  let s = 0;
  for (const r of o)
    for (let i = 0; i < 16; i++) {
      const a = r.at(i / 16), c = r.at((i + 1) / 16);
      s += a[0] * c[1] - a[1] * c[0];
    }
  return s >= 0 ? o : o.reverse().map((r) => ({ ...r, at: (i) => r.at(1 - i) }));
}
const ua = (e, t) => {
  const n = e.at(Math.max(0, t - 1e-4)), o = e.at(Math.min(1, t + 1e-4)), s = Math.hypot(o[0] - n[0], o[1] - n[1]) || 1;
  return [(o[0] - n[0]) / s, (o[1] - n[1]) / s];
};
function J2(e) {
  const t = (s) => {
    const r = ua(e[(s + e.length - 1) % e.length], 1), i = ua(e[s], 0);
    return r[0] * i[0] + r[1] * i[1] < Math.cos(Math.PI / 180);
  }, n = Math.max(0, e.findIndex((s, r) => t(r))), o = [];
  for (let s = 0; s < e.length; s++) {
    const r = (n + s) % e.length;
    (!s || t(r)) && o.push([]), o[o.length - 1].push(e[r]);
  }
  if (o.length === 1) {
    const [s] = o, r = s.length >> 1;
    return r ? [s.slice(0, r), s.slice(r)] : [[{ ...s[0], at: (i) => s[0].at(i / 2) }], [{ ...s[0], at: (i) => s[0].at(0.5 + i / 2) }]];
  }
  return o;
}
function Q2(e, t, n, o, s) {
  const r = [t[0].at(0)];
  let i = 1 / 0;
  for (const d of t) {
    const m = d.at(0), p = d.at(1), b = Math.hypot(p[0] - m[0], p[1] - m[1]) * Math.max(Math.abs(n.bend(m[1])), Math.abs(n.bend(p[1]))), g = Math.min(64, Math.max(d.pieces, Math.ceil(b / 0.15)));
    if (g === 1 && d.turn && i + d.turn + b <= Am) {
      r[r.length - 1] = p, i += d.turn + b;
      continue;
    }
    for (let y = 1; y <= g; y++)
      r.push(d.at(y / g));
    i = g === 1 && d.turn ? d.turn + b : 1 / 0;
  }
  const a = r.length - 1, c = [0];
  for (let d = 1; d <= a; d++)
    c.push(c[d - 1] + Math.hypot(r[d][0] - r[d - 1][0], r[d][1] - r[d - 1][1]));
  const l = c[a], u = c.map((d) => d / l), f = [ua(t[0], 0), ua(t[t.length - 1], 1)], h = (d) => {
    const m = r.map(([w, M]) => n.at(w, M, d)), p = new Array(a + 1);
    [0, a].forEach((w, M) => {
      const [x, $] = r[w], [E, v] = f[M], A = 1e-4 * l, S = n.at(x - E * A, $ - v * A, d), I = n.at(x + E * A, $ + v * A, d);
      p[w] = I.map((N, k) => (N - S[k]) / 2e-4);
    });
    const b = [], g = [];
    for (let w = 1; w < a; w++) {
      const M = u[w] - u[w - 1], x = u[w + 1] - u[w], $ = [0, 1, 2].map((v) => 3 * (x * (m[w][v] - m[w - 1][v]) / M + M * (m[w + 1][v] - m[w][v]) / x) - (w === 1 ? x * p[0][v] : 0) - (w === a - 1 ? M * p[a][v] : 0)), E = 2 * (M + x) - (w > 1 ? x * b[w - 1] : 0);
      b[w] = M / E, g[w] = $.map((v, A) => (v - (w > 1 ? x * g[w - 1][A] : 0)) / E);
    }
    for (let w = a - 1; w > 0; w--)
      p[w] = w === a - 1 ? g[w] : g[w].map((M, x) => M - b[w] * p[w + 1][x]);
    const y = [m[0], m[0].map((w, M) => w + p[0][M] * u[1] / 3)];
    for (let w = 1; w < a; w++) {
      const M = u[w - 1], x = u[w] - M;
      let $ = [m[w - 1], m[w - 1].map((E, v) => E + p[w - 1][v] * x / 3), m[w].map((E, v) => E - p[w][v] * x / 3), m[w]];
      for (const E of [M, u[w], u[w + 1]]) {
        const v = (E - M) / x;
        $ = $.slice(1).map((A, S) => A.map((I, N) => $[S][N] * (1 - v) + I * v));
      }
      y.push($[0]);
    }
    return y.push(m[a].map((w, M) => w - p[a][M] * (u[a] - u[a - 1]) / 3), m[a]), y;
  };
  return e.sheet.nurbs({ degrees: [1, 3], knots: [[0, 0, 1, 1], [0, 0, 0, 0, ...u.slice(1, -1), 1, 1, 1, 1]], points: [h(o), h(s)] });
}
function ew(e, t, n) {
  const { faces: o, edges: s } = e.topology(t), r = new Set(n);
  for (let i = !0; i; ) {
    i = !1;
    for (const a of s) {
      const [c, l] = a.faces;
      if (a.faces.length !== 2 || r.has(c) === r.has(l) || o[c].surface === "plane" || o[l].surface === "plane")
        continue;
      const u = a.points[a.points.length >> 1], f = e.sheet.curvatureAt(t, c, u).normal, h = e.sheet.curvatureAt(t, l, u).normal;
      Oa(f, h) > Math.cos(Math.PI / 180) && (r.add(c), r.add(l), i = !0);
    }
  }
  return [...r].sort((i, a) => i - a);
}
const tl = () => T("The face cannot be moved that far here. Choose a smaller distance.");
function Tm(e, t, n, o) {
  let s;
  const r = e.sheet.facesOf(t, n), i = e.topology(t).faces.find((c) => c.index === n[0]), a = Oa(e.sheet.curvatureAt(r, 0, i.point).normal, e.sheet.curvatureAt(t, i.index, i.point).normal) < 0;
  try {
    s = e.sheet.thicken(r, a ? -o : o);
  } catch (c) {
    throw c instanceof B && !/close around a volume/.test(c.message) ? new B(c.code, tl(), { cause: c }) : c;
  }
  return e.isValid(s) || wo(tl()), s;
}
function tw(e, t, n, o, s, r, i) {
  const a = zh(i0(s.profile, r)).map(({ outer: v, holes: A }) => ({ outer: Bu(v), holes: A.map(Bu) })), c = a.flatMap((v) => v.outer.flatMap((A) => Array.from({ length: 9 }, (S, I) => A.at(I / 8)))), l = c.map((v) => v[0]), u = c.map((v) => v[1]), f = Math.min(...u), h = Math.max(...u);
  o.tip !== void 0 && o.tip > f == o.tip < h && wo(T("The sketch reaches over the tip of the cone. Move it away from the tip or make it smaller.")), Math.max(...l) - Math.min(...l) > 0.995 * Math.min(o.round(f), o.round(h)) && wo(T("The sketch is longer than the way round the face. Make it smaller."));
  const d = Math.max(Math.abs(o.bend(f)), Math.abs(o.bend(h))), m = o.bend(f) > 0 ? -1 : 1, p = 0.98 / d;
  Math.sign(i) === m && Math.abs(i) >= 0.95 / d && wo(tl());
  const b = Math.max(0.5, 0.2 * Math.abs(i)), g = (v) => Math.sign(v) === m ? Math.sign(v) * Math.min(Math.abs(v), p) : v, y = g(Math.min(0, i) - b), w = g(Math.max(0, i) + b), M = Tm(e, t, n, i), x = (v, A) => {
    const S = e.sheet.stitch(J2(A).map((I) => Q2(e, I, o, y, w)));
    if (S.kind !== "sheet")
      throw new B("kernel-failure", T("The outline could not be rolled onto the face."));
    try {
      return e.sheet.split(v, S.sheet);
    } catch (I) {
      throw I instanceof B && /does not cut through/.test(I.message) ? new B("invalid-input", T("The sketch does not lie on the face. Move it, or choose another spot."), { cause: I }) : I;
    }
  }, $ = a.map(({ outer: v, holes: A }) => A.reduce((S, I) => x(S, I)[1], x(M, v)[0])), E = a.reduce((v, A) => v + [A.outer, ...A.holes].reduce((S, I, N) => S + (N ? -1 : 1) * I.reduce((k, C) => {
    for (let P = 0; P < 32; P++) {
      const _ = C.at(P / 32), F = C.at((P + 1) / 32);
      k += (_[0] * F[1] - _[1] * F[0]) / 2;
    }
    return k;
  }, 0), 0), 0);
  return { tools: $, most: E * Math.abs(i) * (1 + (Math.sign(i) === m ? 0 : Math.abs(i) * d / 2)) };
}
function nw(e, t, n, o, s, r, i) {
  const a = (f, h) => {
    const d = e.intersect(Tm(e, f, h, i), o);
    return e.components(d).filter((m) => ow(e, m, f, h, r));
  }, c = ew(e, t, n), l = () => {
    const f = e.intersect(t, s), h = new Set(e.topology(t).faces.filter((m) => c.includes(m.index)).map((m) => m.name)), d = e.topology(f).faces.filter((m) => h.has(m.name) && m.surface !== "plane").map((m) => m.index);
    return a(f, d);
  };
  let u;
  for (const f of [() => a(t, c), l, ...c.length > n.length ? [() => a(t, n)] : []])
    try {
      const h = f();
      if (h.length)
        return h;
    } catch (h) {
      u = h;
    }
  if (u)
    throw u;
  return wo(T("The sketch does not lie on the face. Move it, or choose another spot."));
}
function ow(e, t, n, o, s) {
  const r = e.massProperties(t).centroid;
  let i;
  for (const a of o) {
    const c = e.sheet.curvatureAt(n, a, r), l = Math.hypot(...c.point.map((u, f) => u - r[f]));
    (!i || l < i.d) && (i = { d: l, normal: c.normal });
  }
  return !!i && Oa(i.normal, s.n) > 0;
}
function sw(e, t, n, o, s, r, i) {
  const { face: a, pieces: c, frame: l } = Z2(e, t, n, o, r.plane), u = s.operation === "extrude", f = e.volume(o), h = u ? s.size : -s.size, d = `${n.id}:g`, { min: m, max: p } = e.bbox(o), b = [0, 1, 2, 3, 4, 5, 6, 7].map((N) => Oa([N & 1 ? p[0] : m[0], N & 2 ? p[1] : m[1], N & 4 ? p[2] : m[2]].map((k, C) => k - l.origin[C]), l.n)), g = Math.min(...b, 0) - Math.abs(h) - 1, y = Math.max(...b, 0) + Math.abs(h) + 1, w = Ds(r, (N) => Ht(N, t)), M = (N) => e.translate(e.extrude(N, y - g), [0, 0, g]), x = () => xt(e, e.translate(to(e, e.extrude(i(r), y - g), w, d), [0, 0, g]), l, l.origin);
  let $, E;
  if (s.through)
    $ = [x()];
  else if (_l(a) && !s.projected) {
    const N = q1(a, l), k = tw(e, o, c, N, r, t, h);
    $ = k.tools.map((C) => $y(e, C, (P) => N.back(P), w, d)), E = k.most;
  } else {
    const { min: N, max: k } = e.profile.bounds(i(r)), C = 3 * Math.abs(h) + 0.3 * Math.max(k[0] - N[0], k[1] - N[1]), P = xt(e, M(e.profile.translate(e.profile.rectangle(k[0] - N[0] + 2 * C, k[1] - N[1] + 2 * C, !0), [(N[0] + k[0]) / 2, (N[1] + k[1]) / 2])), l, l.origin);
    $ = nw(e, o, c, x(), P, l, h);
  }
  const v = e.solidCount(o), A = u ? e.union(o, ...$) : e.subtract(o, ...$), S = Math.abs(e.volume(A) - f);
  S > 1e-9 || wo(u ? T("This extrusion adds nothing to the body: it lies inside it.") : T("This cut misses the body: draw the sketch where the face is.")), u && e.solidCount(A) > v && wo(T("This extrusion does not touch the body: draw the sketch where the face is.")), e.volume(A) > 1e-9 || wo(T("This cut takes away the whole body."));
  const I = (N) => String(Number(N.toPrecision(6)));
  if (E !== void 0 && S > E * (1 + 1e-3) + 1e-6)
    throw new B("kernel-failure", u ? T`The exact kernel added ${I(S)} mm³ instead of at most ${I(E)} mm³. The model was not changed.` : T`The exact kernel cut ${I(S)} mm³ out of the body instead of at most ${I(E)} mm³. The model was not changed.`);
  return A;
}
const Ao = (e) => String(Number(e.toPrecision(6))), sc = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Im = 1;
function Uu(e, t, n, o, s) {
  if (typeof s.plane != "object")
    throw new B("invalid-input", T`${n.name}: its sketch does not lie on a face.`);
  if (typeof s.plane != "object" || !("face" in s.plane))
    throw new B("invalid-input", T("Sketch does not lie on a face."));
  const r = s.plane.face, i = e.topology(o).faces.filter((a) => a.name === r);
  try {
    return wa(t, n.source, r, Vs(i, () => xo(t, r)));
  } catch (a) {
    throw new B("invalid-input", a instanceof Error ? a.message : String(a));
  }
}
function rw(e, t, n) {
  const { min: o, max: s } = e.bbox(t), r = [0, 1, 2, 3, 4, 5, 6, 7].map((a) => [a & 1 ? s[0] : o[0], a & 2 ? s[1] : o[1], a & 4 ? s[2] : o[2]]), i = (a) => [0, 1, 2].reduce((c, l) => c + (a[l] - n.origin[l]) * n.n[l], 0);
  return Math.max(0, -Math.min(...r.map(i))) + Im;
}
function fs(e, t, n, o, s, r, i, a) {
  const c = to(e, e.extrude(s, a - i), Ds(o, (l) => Ht(l, t)), `${n}:g`);
  return xt(e, e.translate(c, [0, 0, i]), r, r.origin);
}
function iw(e, t, n, o, s, r, i, a, c) {
  const l = i === "extrude" ? r.n : [-r.n[0], -r.n[1], -r.n[2]], u = Math.hypot(...a.normal);
  if (!(u > 1e-12))
    throw new B("invalid-input", T("The target face has no direction."));
  const f = [a.normal[0] / u, a.normal[1] / u, a.normal[2] / u], h = sc(f, l);
  if (Math.abs(h) < 0.05)
    throw new B("invalid-input", T("The target face is parallel to the extrusion direction and cannot cap it."));
  const d = h > 0 ? f : [-f[0], -f[1], -f[2]], m = Math.abs(h), p = sc(d, a.point) + c, { contour: b, islands: g = [] } = i1({ ...o, plane: "XY" }, t), w = [...b, ...g.flatMap((I) => I.contour)].map(([I, N]) => a1(r, I, N, 0)).map((I) => (p - sc(d, I)) / m), M = Math.min(...w), x = Math.max(...w);
  if (!(x > 1e-6))
    throw new B("invalid-input", T("The target face lies behind the sketch in this direction."));
  if (M < -1e-6)
    throw new B("invalid-input", T("The target face crosses behind part of the sketch."));
  const $ = 1e-7 * Math.max(1, x);
  if (x - M <= $) {
    const I = (M + x) / 2;
    return { tool: i === "extrude" ? fs(e, t, n, o, s, r, 0, I) : fs(e, t, n, o, s, r, -I, 0), maxDepth: I };
  }
  const E = x + Math.max(1, 0.1 * x), v = i === "extrude" ? fs(e, t, n, o, s, r, 0, E) : fs(e, t, n, o, s, r, -E, 0), A = [a.point[0] + d[0] * c, a.point[1] + d[1] * c, a.point[2] + d[2] * c], S = e.subtract(v, jd(e, v, A, d));
  if (!e.isValid(S) || !(e.volume(S) > 1e-9))
    throw new B("invalid-input", T("The target face lies behind the sketch in this direction."));
  return { tool: S, maxDepth: x };
}
function aw(e, t, n, o, s, r, i) {
  const a = r1(t, s.sketchId, n.name);
  if (typeof a.plane == "object" && "at" in a.plane && s.operation === "mark")
    throw new B("invalid-input", T("Only a sketch on a flat face splits it."));
  if (typeof a.plane == "object" && "at" in a.plane) {
    if (s.upTo)
      throw new B("invalid-input", T("Up to face is only supported for sketches on a flat face."));
    return sw(e, t, n, o, s, a, r);
  }
  if (s.operation === "mark") {
    const M = Uu(e, t, n, o, a), x = a.plane.face, { faces: $ } = e.topology(o), E = Math.hypot(...((v) => v.max.map((A, S) => A - v.min[S]))(e.bbox(o))) + Im;
    return Hl(e, o, $.filter((v) => v.name === x).map((v) => v.index), fs(e, t, n.id, a, r(a), M, -E, E), (v) => Uc(n.id, v));
  }
  const c = Uu(e, t, n, o, a), l = r(a), u = e.profile.area(l), f = e.volume(o), h = e.solidCount(o), d = (M) => {
    throw new B("invalid-input", M);
  };
  if (s.upTo) {
    const M = a.plane.face;
    if ("face" in s.upTo && s.upTo.face === M && d(T("The target face must be different from the sketch face.")), !i)
      throw new B("invalid-input", T("The target face could not be resolved."));
    const x = i(s.upTo), { tool: $, maxDepth: E } = iw(e, t, n.id, a, l, c, s.operation, x, s.size);
    if (s.operation === "extrude") {
      const N = e.union(o, $), k = e.volume(N) - f, C = u * E;
      if (e.solidCount(N) > h && d(T("This extrusion does not touch the body: draw the sketch where the face is.")), k > 1e-9 || d(T("This extrusion adds nothing to the body: it lies inside it.")), k > C * (1 + 1e-6) + 1e-6)
        throw new B("kernel-failure", T`The exact kernel added ${Ao(k)} mm³ instead of at most ${Ao(C)} mm³. The model was not changed.`);
      return N;
    }
    const v = e.subtract(o, $), A = f - e.volume(v), S = u * E;
    if (A > 1e-9 || d(T("This cut misses the body: draw the sketch where the face is.")), A > S * (1 + 1e-6) + 1e-6)
      throw new B("kernel-failure", T`The exact kernel cut ${Ao(A)} mm³ out of the body instead of at most ${Ao(S)} mm³. The model was not changed.`);
    e.volume(v) > 1e-9 || d(T("This cut takes away the whole body."));
    const I = Dc(o);
    return I && e.solidCount(v) === h && Math.abs(A - u * I.thickness) <= 1e-6 * Math.max(1, A) && qn(o, v), v;
  }
  if (s.operation === "extrude") {
    const M = fs(e, t, n.id, a, l, c, 0, s.size), x = e.union(o, M), $ = e.volume(x) - f, E = u * s.size;
    if (e.solidCount(x) > h && d(T("This extrusion does not touch the body: draw the sketch where the face is.")), $ > 1e-9 || d(T("This extrusion adds nothing to the body: it lies inside it.")), $ > E * (1 + 1e-6) + 1e-6)
      throw new B("kernel-failure", T`The exact kernel added ${Ao($)} mm³ instead of at most ${Ao(E)} mm³. The model was not changed.`);
    return x;
  }
  const m = s.through ? rw(e, o, c) : s.size, p = fs(e, t, n.id, a, l, c, -m, 0), b = e.subtract(o, p), g = f - e.volume(b), y = u * m;
  if (g > 1e-9 || d(T("This cut misses the body: draw the sketch where the face is.")), g > y * (1 + 1e-6) + 1e-6)
    throw new B("kernel-failure", T`The exact kernel cut ${Ao(g)} mm³ out of the body instead of at most ${Ao(y)} mm³. The model was not changed.`);
  e.volume(b) > 1e-9 || d(T("This cut takes away the whole body."));
  const w = Dc(o);
  return w && e.solidCount(b) === h && Math.abs(g - u * w.thickness) <= 1e-6 * Math.max(1, g) && qn(o, b), b;
}
function cw(e, t, n, o, s, r, i) {
  const a = (F) => {
    throw new B("invalid-input", F);
  };
  Dc(o) && a(T("Offset and pull needs a solid other than a sheet-metal part."));
  const c = e.topology(o), l = r.map((F) => c.faces[F]), u = l[0]?.name;
  if (!u || l.some((F) => F.name !== u))
    throw new B("invalid-input", T("Choose one named flat face to offset and pull."));
  const f = wa(t, n.source, u, Vs(l, () => xo(t, u))), h = new Set(r), d = c.edges.filter((F) => F.faces.filter((O) => h.has(O)).length === 1), { outer: m, holes: p } = o0(d, f), b = s.distance2, g = Math.abs(s.size), y = i(m), { min: w, max: M } = e.profile.bounds(y), x = () => a(T("The boundary offset removes the profile. Use a smaller inward offset."));
  b < 0 && -2 * b >= Math.min(M[0] - w[0], M[1] - w[1]) - 1e-8 && x();
  let $;
  if (m.kind === "circle" && b) {
    const F = m.radius + b;
    F <= 1e-6 && x(), $ = i({ ...m, radius: F });
  } else
    $ = b ? e.profile.offset(y, b, !1) : y;
  const E = p.length ? e.profile.subtract($, ...p.map(i)) : $, v = e.profile.area(E);
  v > 1e-8 || x();
  const A = to(e, e.extrude(E, g), () => {
  }, `${n.id}:g`), S = s.size > 0, I = xt(e, S ? A : e.translate(A, [0, 0, -g]), f, f.origin), N = e.volume(o), k = S ? e.union(o, I) : e.subtract(o, I), C = e.volume(k), P = S ? C - N : N - C;
  C > 1e-9 || a(T("This recess would remove the whole body. Use a shallower pull distance.")), P > 1e-9 || a(T("The offset profile adds or removes no material. Change the offset or pull distance.")), e.solidCount(k) !== e.solidCount(o) && a(T("The offset and pull would disconnect the body. Change the offset or pull distance."));
  const _ = v * g;
  if (P > _ + Math.max(1e-6, _ * 1e-6) || !e.isValid(k))
    throw new B("kernel-failure", T("The offset and pull did not produce a valid solid."));
  return k;
}
const Kr = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], ha = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ef = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], gs = (e) => Math.hypot(e[0], e[1], e[2]), lw = 500, fw = (e) => {
  const t = e[0], n = Kr(e[e.length - 1], t), o = gs(n);
  return o > 0 && e.every((s) => gs(ef(Kr(s, t), n)) / o < 1e-7 * Math.max(1, o));
};
function uw({ edges: e, faces: t }) {
  if (t.length > lw || e.some((i) => i.faces.length !== 2 || !fw(i.points)))
    return;
  const n = t.map(() => []);
  for (const i of e)
    for (const a of i.faces)
      n[a].push(i.points[0], i.points[i.points.length - 1]);
  const o = Math.max(1, ...n.flat().map(gs)), s = 1e-7 * o;
  if (t.some((i, a) => n[a].some((c) => Math.abs(ha(Kr(c, i.point), i.normal)) > s)))
    return;
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i, a) => {
    const [c, l] = i.faces.map((u) => t[u].normal);
    ha(c, l) > 0 && gs(ef(c, l)) < 1e-7 && r.add(a);
  }), r.size ? r : void 0;
}
function hw(e, t, n, o, s) {
  const r = vn(e, t, ""), i = Ph(r.positions, r.indices), a = e.volume(t);
  let c = e.polyhedron(i.points, i.faces.map((p) => p.holes.length ? p : p.outer), { tolerance: 2e-5 });
  if (!e.isValid(c) || Math.abs(e.volume(c) - a) > 1e-6 * a)
    return;
  const l = e.topology(c), u = 1e-5 * Math.max(1, ...i.points.map(gs)), f = (p) => [p.points[0], p.points[p.points.length - 1]], h = /* @__PURE__ */ new Map(), d = l.faces.map(() => null);
  for (const [p, b] of n.edges.entries()) {
    if (o.has(p))
      continue;
    const [g, y] = f(b), w = l.edges.findIndex((M) => {
      const [x, $] = f(M), E = Kr($, x), v = gs(E);
      return [g, y].every((A) => {
        const S = Kr(A, x), I = ha(S, E) / v;
        return I > -u && I < v + u && gs(ef(S, E)) / v < u;
      });
    });
    if (w < 0)
      return;
    h.set(w, [...h.get(w) ?? [], p]);
    for (const M of b.faces)
      for (const x of l.edges[w].faces)
        ha(n.faces[M].normal, l.faces[x].normal) > 1 - 1e-9 && (d[x] ?? (d[x] = n.faces[M].name));
  }
  let m = s;
  if (s && s !== "all" && "edgeIndices" in s) {
    const p = new Set(s.edgeIndices), b = [];
    for (const [g, y] of h) {
      const w = y.filter((M) => p.has(M)).length;
      if (w && w < y.length)
        return;
      w && b.push(g);
    }
    if (!b.length)
      return;
    m = { edgeIndices: b };
  }
  return d.some(Boolean) && (c = e.nameFaces(c, d)), { solid: c, edges: m };
}
function ju(e, t, n, o) {
  let s, r;
  const i = () => (s = e.topology(t), r = uw(s), r);
  let a, c;
  try {
    a = o(t, n);
  } catch (l) {
    if (!(l instanceof B) || l.code !== "kernel-failure")
      throw l;
    c = l;
  }
  if (!i()) {
    if (a)
      return a;
    throw c;
  }
  if (a)
    try {
      return e.tessellate(a, Or), a;
    } catch (l) {
      c = l;
    }
  try {
    const l = hw(e, t, s, r, n);
    if (l) {
      const u = o(l.solid, l.edges);
      return e.tessellate(u, Or), u;
    }
  } catch {
  }
  if (a)
    return a;
  throw c;
}
const He = (e, t = "invalid-input") => {
  throw new B(t, e);
}, nl = (e) => {
  const t = [e.start, ...e.segments.map(dw)], n = [];
  for (let o = e.segments.length - 1; o >= 0; o--) {
    const s = e.segments[o], r = t[o];
    n.push(s.kind === "line" ? { kind: "line", to: r } : s.kind === "arc" ? { kind: "arc", via: s.via, to: r } : { kind: "spline", through: [...s.through.slice(0, -1).reverse(), r] });
  }
  return { start: mr(e), segments: n };
}, dw = (e) => e.kind === "spline" ? e.through[e.through.length - 1] : e.to, mw = (e, t) => {
  const n = (o) => [o[0] + t[0], o[1] + t[1], o[2] + t[2]];
  return { start: n(e.start), segments: e.segments.map((o) => o.kind === "line" ? { kind: "line", to: n(o.to) } : o.kind === "arc" ? { kind: "arc", via: n(o.via), to: n(o.to) } : { kind: "spline", through: o.through.map(n) }) };
}, hr = (e) => ({ start: e.start, segments: e.segments.map((t) => t.kind === "spline" ? { kind: "spline", through: t.through } : t) }), Jt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), Nr = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], di = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], ks = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Wt = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n];
function pw(e, t, n, o = 32) {
  const s = Nr(t, e), r = Nr(n, e), i = di(s, r), a = ks(i, i);
  if (a < 1e-18)
    return [t, n];
  const c = ks(s, s), l = ks(r, r), u = di(r, i), f = di(i, s), h = [e[0] + (c * u[0] + l * f[0]) / (2 * a), e[1] + (c * u[1] + l * f[1]) / (2 * a), e[2] + (c * u[2] + l * f[2]) / (2 * a)], d = Jt(e, h);
  if (!(d > 1e-12))
    return [t, n];
  const m = [(e[0] - h[0]) / d, (e[1] - h[1]) / d, (e[2] - h[2]) / d], p = Math.sqrt(a), b = [i[0] / p, i[1] / p, i[2] / p];
  let g = di(b, m);
  const y = ($) => {
    const E = Nr($, h), v = Math.atan2(ks(E, g), ks(E, m));
    return v < 0 ? v + 2 * Math.PI : v;
  }, w = y(t);
  let M = y(n);
  w > M && (g = [-g[0], -g[1], -g[2]], M = 2 * Math.PI - M);
  const x = [];
  for (let $ = 1; $ <= o; $++) {
    const E = M * ($ / o), v = Math.cos(E), A = Math.sin(E);
    x.push($ === o ? n : [h[0] + d * (v * m[0] + A * g[0]), h[1] + d * (v * m[1] + A * g[1]), h[2] + d * (v * m[2] + A * g[2])]);
  }
  return x;
}
function gw(e, t = 16) {
  if (e.length <= 2)
    return e.slice(1);
  const n = e.length, o = [[2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1], 2 * e[0][2] - e[1][2]], ...e, [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1], 2 * e[n - 1][2] - e[n - 2][2]]], s = [];
  for (let r = 0; r < n - 1; r++) {
    const i = o[r], a = o[r + 1], c = o[r + 2], l = o[r + 3], u = 0, f = u + Math.max(1e-6, Math.sqrt(Jt(i, a))), h = f + Math.max(1e-6, Math.sqrt(Jt(a, c))), d = h + Math.max(1e-6, Math.sqrt(Jt(c, l)));
    for (let m = 1; m <= t; m++) {
      if (m === t) {
        s.push(c);
        continue;
      }
      const p = f + (h - f) * (m / t), b = Wt(i, a, (p - u) / (f - u)), g = Wt(a, c, (p - f) / (h - f)), y = Wt(c, l, (p - h) / (d - h)), w = Wt(b, g, (p - u) / (h - u)), M = Wt(g, y, (p - f) / (d - f));
      s.push(Wt(w, M, (p - f) / (h - f)));
    }
  }
  return s;
}
function zo(e, t) {
  const n = [e.start];
  let o = e.start;
  for (const c of e.segments)
    if (c.kind === "line") {
      for (let l = 1; l <= 16; l++)
        n.push(l === 16 ? c.to : Wt(o, c.to, l / 16));
      o = c.to;
    } else c.kind === "arc" ? (n.push(...pw(o, c.via, c.to)), o = c.to) : (n.push(...gw([o, ...c.through])), o = c.through[c.through.length - 1]);
  const s = [0];
  for (let c = 1; c < n.length; c++)
    s.push(s[c - 1] + Jt(n[c - 1], n[c]));
  const r = s[s.length - 1];
  if (!(r > 1e-12))
    return Array.from({ length: t }, () => [...e.start]);
  const i = [n[0]];
  let a = 0;
  for (let c = 1; c < t - 1; c++) {
    const l = r * (c / (t - 1));
    for (; a + 1 < s.length - 1 && s[a + 1] < l; )
      a++;
    const u = s[a + 1] - s[a], f = u > 1e-12 ? (l - s[a]) / u : 0;
    i.push(Wt(n[a], n[a + 1], f));
  }
  return i.push(n[n.length - 1]), i;
}
function bw(e, t = 13) {
  const n = zo(e[0], t), o = zo(e[1], t), s = zo(nl(e[2]), t), r = zo(nl(e[3]), t), i = n[0], a = n[t - 1], c = s[t - 1], l = s[0], u = [];
  for (let f = 0; f < t; f++) {
    const h = f / (t - 1), d = [];
    for (let m = 0; m < t; m++) {
      const p = m / (t - 1);
      d.push([0, 1, 2].map((b) => (1 - h) * n[m][b] + h * s[m][b] + (1 - p) * r[f][b] + p * o[f][b] - (1 - p) * (1 - h) * i[b] - p * (1 - h) * a[b] - p * h * c[b] - (1 - p) * h * l[b]));
    }
    u.push(d);
  }
  return u;
}
function mi(e, t, n) {
  const o = e.length;
  if (o === 2) {
    const a = e[1] - e[0], c = a > 1e-12 ? (n - e[0]) / a : 0;
    return Wt(t[0], t[1], c);
  }
  let s = 0;
  if (n >= e[o - 1])
    s = o - 2;
  else
    for (; s < o - 2 && e[s + 1] < n; )
      s++;
  const r = [];
  for (let a = 0; a < o - 1; a++)
    r.push(Math.max(1e-9, e[a + 1] - e[a]));
  const i = [0, 0, 0];
  for (let a = 0; a < 3; a++) {
    const c = new Array(o).fill(0), l = new Array(o).fill(0), u = new Array(o).fill(1), f = new Array(o).fill(0), h = new Array(o).fill(0);
    for (let g = 1; g < o - 1; g++)
      l[g] = 3 / r[g] * (t[g + 1][a] - t[g][a]) - 3 / r[g - 1] * (t[g][a] - t[g - 1][a]);
    for (let g = 1; g < o - 1; g++)
      u[g] = 2 * (e[g + 1] - e[g - 1]) - r[g - 1] * f[g - 1], f[g] = r[g] / u[g], h[g] = (l[g] - r[g - 1] * h[g - 1]) / u[g];
    for (let g = o - 2; g >= 1; g--)
      c[g] = h[g] - f[g] * c[g + 1];
    const d = r[s], m = n - e[s], p = (t[s + 1][a] - t[s][a]) / d - d * (c[s + 1] + 2 * c[s]) / 3, b = (c[s + 1] - c[s]) / (3 * d);
    i[a] = t[s][a] + p * m + c[s] * m * m + b * m * m * m;
  }
  return i;
}
function yw(e, t) {
  let n = 0, o = 0, s = 1 / 0;
  for (let r = 0; r < e.length; r++)
    for (let i = 0; i < t.length; i++) {
      const a = e[r][0] - t[i][0], c = e[r][1] - t[i][1], l = e[r][2] - t[i][2], u = a * a + c * c + l * l;
      u < s && (s = u, n = r, o = i);
    }
  return { ua: n / (e.length - 1), ub: o / (t.length - 1), point: Wt(e[n], t[o], 0.5), dist: Math.sqrt(s) };
}
function Mw(e, t, n, o = 9) {
  const s = e.length, r = t.length, i = 65, a = e.map((w) => zo(w, i)), c = t.map((w) => zo(w, i)), l = Math.max(1, ...[...a, ...c].flat().flatMap((w) => w.map(Math.abs))), u = Math.max(0.25, 0.01 * l), f = Array.from({ length: s }, () => new Array(r)), h = new Array(r).fill(0), d = new Array(s).fill(0);
  for (let w = 0; w < s; w++)
    for (let M = 0; M < r; M++) {
      const x = yw(a[w], c[M]);
      x.dist > u && He(T`${n}: U curve ${w + 1} and V curve ${M + 1} miss by ${x.dist.toPrecision(3)} mm. All U and V curves of a network must intersect.`), f[w][M] = x.point, h[M] += x.ua, d[w] += x.ub;
    }
  const m = h.map((w, M) => M === 0 ? 0 : M === r - 1 ? 1 : w / s), p = d.map((w, M) => M === 0 ? 0 : M === s - 1 ? 1 : w / r);
  for (let w = 1; w < r; w++)
    m[w] > m[w - 1] + 1e-6 || He(T`${n}: V curves must cross the U curves in strictly increasing order.`);
  for (let w = 1; w < s; w++)
    p[w] > p[w - 1] + 1e-6 || He(T`${n}: U curves must cross the V curves in strictly increasing order.`);
  const b = e.map((w) => zo(w, o)), g = t.map((w) => zo(w, o)), y = [];
  for (let w = 0; w < o; w++) {
    const M = w / (o - 1), x = [];
    for (let $ = 0; $ < o; $++) {
      const E = $ / (o - 1), v = mi(p, b.map((I) => I[$]), M), A = mi(m, g.map((I) => I[w]), E), S = mi(p, f.map((I) => mi(m, I, E)), M);
      x.push([v[0] + A[0] - S[0], v[1] + A[1] - S[1], v[2] + A[2] - S[2]]);
    }
    y.push(x);
  }
  return y;
}
function ww(e, t, n) {
  const o = (m, p, b, g) => {
    const y = m[g];
    let w = p;
    if (b >= y)
      w = g - 1;
    else
      for (; w < g - 1 && m[w + 1] <= b; )
        w++;
    const M = new Array(p + 1).fill(0);
    M[0] = 1;
    const x = new Array(p + 1).fill(0), $ = new Array(p + 1).fill(0);
    for (let E = 1; E <= p; E++) {
      x[E] = b - m[w + 1 - E], $[E] = m[w + E] - b;
      let v = 0;
      for (let A = 0; A < E; A++) {
        const S = $[A + 1] + x[E - A], I = S ? M[A] / S : 0;
        M[A] = v + $[A + 1] * I, v = x[E - A] * I;
      }
      M[E] = v;
    }
    return { k: w, N: M };
  }, [s, r] = e.degrees, i = e.points.length, a = e.points[0].length, c = o(e.knots[0], s, t, i), l = o(e.knots[1], r, n, a);
  let u = 0, f = 0, h = 0, d = 0;
  for (let m = 0; m <= s; m++)
    for (let p = 0; p <= r; p++) {
      const b = c.k - s + m, g = l.k - r + p, y = e.points[b][g], w = (e.weights ? e.weights[b][g] : 1) * c.N[m] * l.N[p];
      u += w * y[0], f += w * y[1], h += w * y[2], d += w;
    }
  return d > 1e-15 ? [u / d, f / d, h / d] : [u, f, h];
}
function pi(e, t, n) {
  let o = 3 * e[0] - 4 * t[0] + n[0], s = 3 * e[1] - 4 * t[1] + n[1], r = 3 * e[2] - 4 * t[2] + n[2], i = Math.hypot(o, s, r);
  return i < 1e-12 && (o = e[0] - t[0], s = e[1] - t[1], r = e[2] - t[2], i = Math.hypot(o, s, r)), i > 1e-12 ? [o / i, s / i, r / i] : [0, 0, 0];
}
function xw(e, t, n, o, s) {
  e.sheet.topology(n).faces.length !== 1 && He(T`${t}: only a single-face sheet can be extended.`);
  const i = e.sheet.nurbsOf(n, 0), [a, c] = i.degrees, l = i.points.length, u = i.points[0].length, f = i.knots[0][a], h = i.knots[0][l], d = i.knots[1][c], m = i.knots[1][u], p = 7;
  let b = Array.from({ length: p }, (w, M) => {
    const x = d + (m - d) * (M / (p - 1));
    return Array.from({ length: p }, ($, E) => ww(i, f + (h - f) * (E / (p - 1)), x));
  });
  const g = (w, M, x) => [w[0] + M[0] * x, w[1] + M[1] * x, w[2] + M[2] * x];
  if ((s === "all" || s === "u0") && (b = b.map((w) => [g(w[0], pi(w[0], w[1], w[2]), o), ...w])), (s === "all" || s === "u1") && (b = b.map((w) => {
    const M = w.length - 1;
    return [...w, g(w[M], pi(w[M], w[M - 1], w[M - 2]), o)];
  })), s === "all" || s === "v0") {
    const w = b[0].length;
    b = [Array.from({ length: w }, (x, $) => g(b[0][$], pi(b[0][$], b[1][$], b[2][$]), o)), ...b];
  }
  if (s === "all" || s === "v1") {
    const w = b.length - 1, M = b[0].length, x = Array.from({ length: M }, ($, E) => g(b[w][E], pi(b[w][E], b[w - 1][E], b[w - 2][E]), o));
    b = [...b, x];
  }
  const y = e.sheet.grid(b);
  return vs(e, t, y), y;
}
function vw(e, t) {
  const n = Jt(e.start, t.start) + Jt(mr(e), mr(t));
  return Jt(e.start, mr(t)) + Jt(mr(e), t.start) < n - 1e-9 ? { b: nl(t), turned: !0 } : { b: t, turned: !1 };
}
function dr(e, t, n) {
  const { scale: o, rotation: s, position: r } = n.transform;
  let i = t;
  return o.some((a) => a !== 1) && (i = e.sheet.scale(i, o)), [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, c) => {
    s[c] && (i = e.sheet.rotate(i, a, s[c]));
  }), r.some((a) => a !== 0) && (i = e.sheet.translate(i, r)), i;
}
function Pm(e, t = 45) {
  const n = e.length, o = e[0]?.length ?? 0, s = Math.cos(t * Math.PI / 180), r = (c, l, u) => {
    const f = Nr(l, c), h = Nr(u, l), d = Math.hypot(f[0], f[1], f[2]), m = Math.hypot(h[0], h[1], h[2]);
    return d > 1e-6 && m > 1e-6 ? ks(f, h) / (d * m) < s : null;
  }, i = [], a = [];
  for (let c = 1; c < n - 1; c++) {
    let l = !1, u = !0;
    for (let f = 0; f < o; f++) {
      const h = r(e[c - 1][f], e[c][f], e[c + 1][f]);
      if (h !== null && (l = !0, !h)) {
        u = !1;
        break;
      }
    }
    l && u && i.push(c);
  }
  for (let c = 1; c < o - 1; c++) {
    let l = !1, u = !0;
    for (let f = 0; f < n; f++) {
      const h = r(e[f][c - 1], e[f][c], e[f][c + 1]);
      if (h !== null && (l = !0, !h)) {
        u = !1;
        break;
      }
    }
    l && u && a.push(c);
  }
  return { rows: i, cols: a };
}
function Gu(e) {
  return e.length >= 4 ? [...e] : e.length === 2 ? [e[0], Wt(e[0], e[1], 1 / 3), Wt(e[0], e[1], 2 / 3), e[1]] : [e[0], Wt(e[0], e[1], 0.5), e[1], Wt(e[1], e[2], 0.5), e[2]];
}
function $w(e, t) {
  const n = t.length, o = t[0]?.length ?? 0, { rows: s, cols: r } = Pm(t);
  if (!s.length && !r.length)
    return e.sheet.grid(t);
  const i = [0, ...s, n - 1], a = [0, ...r, o - 1];
  if ((i.length - 1) * (a.length - 1) > 64)
    return e.sheet.grid(t);
  const c = [];
  for (let u = 0; u < i.length - 1; u++)
    for (let f = 0; f < a.length - 1; f++) {
      const h = t.slice(i[u], i[u + 1] + 1).map((b) => Gu(b.slice(a[f], a[f + 1] + 1))), d = h[0].length, m = Array.from({ length: d }, (b, g) => Gu(h.map((y) => y[g]))), p = Array.from({ length: m[0].length }, (b, g) => Array.from({ length: d }, (y, w) => m[w][g]));
      c.push(e.sheet.grid(p));
    }
  const l = e.sheet.stitch(c);
  return l.kind === "sheet" ? l.sheet : e.sheet.grid(t);
}
function Nm(e, t, n) {
  let o, s, r = !1;
  switch (n.from) {
    case "grid":
      o = $w(e, n.rows);
      break;
    case "cloud": {
      const i = n.points, a = [0, 1, 2].map((h) => Math.min(...i.map((d) => d[h]))), c = [0, 1, 2].map((h) => Math.max(...i.map((d) => d[h]))), l = Math.hypot(...c.map((h, d) => h - a[d])), u = e.sheet.fitPoints(i, { ...n.controls !== void 0 ? { controls: n.controls } : {}, ...n.smoothing !== void 0 ? { smoothing: n.smoothing } : {} });
      o = u.sheet, s = { maxDistance: u.report.maxDistance, rmsDistance: u.report.rmsDistance };
      const f = n.tolerance ?? l1(l);
      s.maxDistance <= f || He(T`${n.name}: the points lie up to ${s.maxDistance.toPrecision(3)} mm from the fitted surface, more than the ${f.toPrecision(3)} mm allowed. They are no surface seen from one side (a height field). Give them as rows (a grid), or allow more with --tolerance.`);
      break;
    }
    case "between": {
      const i = vw(n.curves[0], n.curves[1]);
      r = i.turned, o = e.sheet.ruled(hr(n.curves[0]), hr(i.b));
      break;
    }
    case "along": {
      const i = Ht(n.distance, t), a = n.direction.map((c) => c * i);
      o = e.sheet.ruled(hr(n.curves[0]), hr(mw(n.curves[0], a)));
      break;
    }
    case "fill":
      o = e.sheet.fill(n.curves.map(hr), { tangent: !1 });
      break;
    case "coons":
      o = e.sheet.grid(bw(n.curves));
      break;
    case "network":
      o = e.sheet.grid(Mw(n.uCurves, n.vCurves, n.name));
      break;
  }
  return vs(e, n.name, o), { sheet: o, ...s ? { fit: s } : {}, ...r ? { turned: r } : {} };
}
function vs(e, t, n) {
  const o = e.sheet.problems(n);
  o.length && He(T`${t}: the kernel finds the surface faulty (${o.slice(0, 3).join("; ")}). It was not used.`, "kernel-failure");
  const s = e.sheet.bbox(n), r = Math.max(1e-6, ...[0, 1, 2].map((l) => s.max[l] - s.min[l])), i = e.sheet.area(n), a = e.sheet.tessellate(n, { tolerance: r * 1e-4, angleDeg: 5 }), c = _m(a);
  Math.abs(i - c) <= 0.01 * i + r * r * 1e-9 || He(T`${t}: the kernel gives the surface ${i.toPrecision(6)} mm², but its mesh has ${c.toPrecision(6)} mm². It was not used.`, "kernel-failure");
}
const _m = ({ positions: e, indices: t }) => {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const s = 3 * t[o], r = 3 * t[o + 1], i = 3 * t[o + 2], a = [e[r] - e[s], e[r + 1] - e[s + 1], e[r + 2] - e[s + 2]], c = [e[i] - e[s], e[i + 1] - e[s + 1], e[i + 2] - e[s + 2]];
    n += Math.hypot(a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]) / 2;
  }
  return n;
};
function Ro(e, t, n, o) {
  const s = o.cache.get(n);
  if (s)
    return s;
  const r = t.nodes[n];
  let i;
  if (r?.kind === "surface")
    i = dr(e, Nm(e, t, r).sheet, r);
  else if (r?.kind === "exact-feature" && r.operation === "join") {
    const a = tf(e, t, r, Co(r, t).surface, o);
    if (a.kind === "solid")
      return He(T`${r.name} is closed: it is a solid now, not a sheet. Use it as a body.`);
    i = dr(e, a.sheet, r);
  } else if (r?.kind === "exact-feature" && r.operation === "sheet-fillet") {
    const a = Co(r, t).surface, c = Ro(e, t, r.source, o), l = Ro(e, t, r.others[0], o);
    let u, f;
    for (const h of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
      try {
        u = e.sheet.fillet(c, l, a.size, { trim: !0, sides: h });
        break;
      } catch (d) {
        f ?? (f = d);
      }
    if (!u)
      throw f;
    vs(e, r.name, u), i = dr(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "trim") {
    const a = Co(r, t).surface, c = Ro(e, t, r.source, o), l = o.solid(r.others[0]), u = e.sheet.trim(c, l, a.keep === "inside" ? "inside" : "outside");
    vs(e, r.name, u), i = dr(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "extend") {
    const a = Co(r, t).surface, c = Ro(e, t, r.source, o), l = a.keep ?? "all";
    i = dr(e, xw(e, r.name, c, a.size, l), r);
  } else
    return He(T`${r?.name ?? n} is a solid, not a sheet. Thicken, join and cut take sheets; use Split for a flat cut of a solid.`);
  return o.cache.set(n, i), i;
}
function km(e) {
  const t = e.edges.filter((a) => a.faces.length === 1), n = new Set(t.map((a) => a.index)), o = [], s = (a) => {
    const c = e.edges[a].points;
    return [c[0], c[c.length - 1]];
  }, r = Math.max(1, ...t.flatMap((a) => a.points.flatMap((c) => c.map(Math.abs)))), i = 1e-6 * r;
  for (; n.size; ) {
    const a = n.values().next().value;
    n.delete(a);
    const c = [a];
    let [l, u] = s(a);
    for (let f = !0; f && Jt(l, u) > i; ) {
      f = !1;
      for (const h of n) {
        const [d, m] = s(h);
        if (Jt(d, u) <= i)
          u = m;
        else if (Jt(m, u) <= i)
          u = d;
        else if (Jt(d, l) <= i)
          l = m;
        else if (Jt(m, l) <= i)
          l = d;
        else
          continue;
        c.push(h), n.delete(h), f = !0;
        break;
      }
    }
    o.push(c);
  }
  return o;
}
function Ew(e, t) {
  const n = t.flatMap((c) => e.edges[c].points), o = n.length, s = [0, 1, 2].map((c) => n.reduce((l, u) => l + u[c], 0) / o), r = [0, 0, 0];
  for (let c = 0; c < o; c++) {
    const l = n[c], u = n[(c + 1) % o];
    r[0] += (l[1] - u[1]) * (l[2] + u[2]), r[1] += (l[2] - u[2]) * (l[0] + u[0]), r[2] += (l[0] - u[0]) * (l[1] + u[1]);
  }
  const i = Math.hypot(...r), a = Math.max(...[0, 1, 2].map((c) => Math.max(...n.map((l) => l[c])) - Math.min(...n.map((l) => l[c]))));
  return i < 1e-12 ? { off: 1 / 0, size: a } : { off: Math.max(...n.map((c) => Math.abs(c.reduce((l, u, f) => l + (u - s[f]) * r[f], 0)) / i)), size: a };
}
function tf(e, t, n, o, s) {
  const r = [n.source, ...n.others ?? []].map((m) => Ro(e, t, m, s)), i = o.size;
  let a = e.sheet.stitch(r, { tolerance: i }), c = r.reduce((m, p) => m + e.sheet.area(p), 0);
  if (o.close && a.kind === "sheet") {
    const m = a.sheet, p = e.sheet.topology(m), b = [];
    for (const g of km(p)) {
      const { off: y, size: w } = Ew(p, g);
      y <= Math.max(1e-6 * w, i) || He(T`${n.name}: an opening of ${w.toPrecision(3)} mm is not flat (${y === 1 / 0 ? "its edges do not go round" : `${y.toPrecision(2)} mm out of its plane`}), so it cannot be capped. Fill it with a surface (surface fill) and join that.`), b.push(e.sheet.fill([{ body: m, edgeIndices: g }], { tangent: !1 }));
    }
    c += b.reduce((g, y) => g + e.sheet.area(y), 0), b.length && (a = e.sheet.stitch([m, ...b], { tolerance: i }));
  }
  if (a.kind === "sheet")
    return vs(e, n.name, a.sheet), { kind: "sheet", sheet: a.sheet, open: a.report.openEdges };
  const l = a.solid, u = e.volume(l), f = e.bbox(l), h = Math.max(...[0, 1, 2].map((m) => f.max[m] - f.min[m]));
  (!(u > 1e-6 * h ** 3) || !e.isValid(l)) && He(T`${n.name}: the pieces close, but around no volume (${u.toPrecision(3)} mm³): some lie on each other. Leave out the doubled piece.`);
  const d = e.area(l);
  return Math.abs(d - c) <= 1e-6 * c + 1e-9 || He(T`${n.name}: the joined body has ${d.toPrecision(7)} mm² of surface, its pieces ${c.toPrecision(7)} mm². It was not used.`, "kernel-failure"), nf(e, n.name, l, u), { kind: "solid", solid: l, open: 0 };
}
function Sw(e, t, n, o) {
  nf(e, t, n, o);
}
function nf(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u])), i = r * 1e-4, a = e.tessellate(n, { tolerance: i, angleDeg: 5 }), c = Vr(a), l = _m(a);
  Math.abs(o - c) <= 1.5 * i * l + 1e-6 * o || He(T`${t}: the kernel gives it ${o.toPrecision(7)} mm³, but its surface encloses ${c.toPrecision(7)} mm³. It was not used.`, "kernel-failure");
}
function Aw(e, t, n, o, s) {
  if (o.operation === "thicken") {
    const p = Ro(e, t, n.source, s), b = e.sheet.area(p), g = Math.abs(o.size), y = e.sheet.thicken(p, o.size, o.both ? { both: !0 } : {}), w = e.volume(y), M = e.sheet.bbox(p), x = e.bbox(y);
    (!e.isValid(y) || e.solidCount(y) !== 1) && He(T`${n.name}: the thickened sheet is not one closed solid.`, "kernel-failure");
    const $ = e.sheet.topology(p).edges.reduce((S, I) => S + (I.faces.length === 1 ? I.length : 0), 0), E = (e.area(y) - $ * g) / 2, v = E * g;
    w >= 0.5 * b * g && w <= 1.5 * b * g && Math.abs(w - v) <= 0.02 * v || He(T`${n.name}: a sheet of ${b.toPrecision(6)} mm² thickened by ${g} mm has ${w.toPrecision(6)} mm³; its surface says ${v.toPrecision(6)} mm³. It was not used.`, "kernel-failure");
    const A = Math.max(...[0, 1, 2].flatMap((S) => [M.min[S] - x.min[S], x.max[S] - M.max[S]]));
    return A > g * (1 + 1e-6) + 1e-4 && He(T`${n.name}: the thickened sheet reaches ${A.toPrecision(3)} mm beyond the sheet, more than its thickness. It was not used.`, "kernel-failure"), nf(e, n.name, y, w), y;
  }
  if (o.operation === "join") {
    const p = tf(e, t, n, o, s);
    return p.kind === "sheet" && He(T`${n.name}: ${p.open} edges are still open, so it is a sheet, not a solid. Join the missing pieces, or close flat openings (surface close). ${Ki(n)}`), p.solid;
  }
  (o.operation === "sheet-fillet" || o.operation === "trim" || o.operation === "extend") && He(Ki(n));
  const r = s.solid(n.source), i = Ro(e, t, n.others[0], s);
  let a;
  try {
    a = e.sheet.split(r, i);
  } catch (p) {
    throw p instanceof Error && /does not cut through/i.test(p.message) && He(T`${n.name}: the sheet does not cut through the body. Its edges end inside the body or it misses it: make the sheet reach past the body on every side.`), p;
  }
  const c = e.volume(r), [l, u] = a.map((p) => e.volume(p)), f = e.bbox(r), h = Math.max(...[0, 1, 2].map((p) => f.max[p] - f.min[p]));
  l > 1e-9 * h ** 3 && u > 1e-9 * h ** 3 || He(T`${n.name}: the sheet does not cut through the body, so nothing is cut off.`), Math.abs(l + u - c) <= 1e-6 * c || He(T`${n.name}: the two sides have ${(l + u).toPrecision(7)} mm³ together, the body had ${c.toPrecision(7)} mm³. It was not used.`, "kernel-failure");
  const d = o.keep === "below" ? a[1] : a[0], m = e.bbox(d);
  return [0, 1, 2].some((p) => m.min[p] < f.min[p] - 1e-6 * h - 1e-6 || m.max[p] > f.max[p] + 1e-6 * h + 1e-6) && He(T`${n.name}: the side kept reaches out of the body it was cut from. It was not used.`, "kernel-failure"), d;
}
const Tw = (e, t, n) => e.nameFaces(t, ra(e.topology(t)).map((o) => qt(n, o)));
function rc(e, t, n) {
  const o = e.sheet.tessellate(t, Or), s = [], r = [], i = new Ks(), a = new Uint32Array(o.positions.length / 3), c = (u) => {
    const f = Math.round(u * 1e6) / 1e6;
    return Object.is(f, -0) ? 0 : f;
  };
  for (let u = 0; u < a.length; u++) {
    const f = Math.round(o.positions[3 * u] * 1e6), h = Math.round(o.positions[3 * u + 1] * 1e6), d = Math.round(o.positions[3 * u + 2] * 1e6);
    let m = i.get(f, h, d);
    m === void 0 && (m = s.length / 3, i.set(f, h, d, m), s.push(c(o.positions[3 * u]), c(o.positions[3 * u + 1]), c(o.positions[3 * u + 2]))), a[u] = m;
  }
  for (let u = 0; u < o.indices.length; u += 3) {
    const f = a[o.indices[u]], h = a[o.indices[u + 1]], d = a[o.indices[u + 2]];
    f !== h && h !== d && d !== f && r.push(f, h, d);
  }
  r.length || He(T`${n}: the surface has no area to show.`, "kernel-failure"), (s.length > Nh || r.length > _h) && He(T`${n}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`, "unsupported");
  const l = e.sheet.topology(t).edges.filter((u) => u.faces.length === 1).slice(0, 4096).map((u) => u.points.slice(0, 1e3).flatMap((f) => f.map(c)));
  return { positions: s, indices: r, sheet: !0, ...l.length ? { openEdges: l } : {} };
}
function Iw(e, t, n, o) {
  const s = t.nodes[n];
  if (s?.kind === "surface") {
    const i = Nm(e, t, s);
    return { display: { sourceKey: c1(t, n), ...rc(e, i.sheet, s.name), ...i.fit ? { fit: i.fit } : {} }, area: e.sheet.area(i.sheet) };
  }
  if (s?.kind !== "exact-feature")
    return;
  if (s.operation === "sheet-fillet" || s.operation === "trim" || s.operation === "extend") {
    const i = Ro(e, t, n, o);
    return { display: { sourceKey: Fr(t, n), ...rc(e, i, s.name) }, area: e.sheet.area(i) };
  }
  if (s.operation !== "join")
    return;
  const r = tf(e, t, s, Co(s, t).surface, o);
  if (r.kind !== "solid")
    return { display: { sourceKey: Fr(t, n), ...rc(e, r.sheet, s.name) }, area: e.sheet.area(r.sheet) };
}
class Bs extends B {
  constructor(n, o) {
    super(n.code, n.message, o);
    we(this, "diagnostic");
    this.diagnostic = n, this.name = "ExactLoweringError";
  }
}
const ns = (e) => {
  throw new B("unsupported", e);
};
function Vu(e, t, n) {
  if (!n?.some((s) => s !== 0))
    return mf([...t]), e.profile.polygon([t]);
  mf([...t], [...n]);
  const o = t.map((s, r) => {
    const i = t[(r + 1) % t.length], a = n[r] ?? 0;
    return a ? { kind: "arc", via: Wr(s, i, a), to: i } : { kind: "line", to: i };
  });
  return e.profile.path(t[0], o);
}
const ol = (e, t, n) => {
  const o = e.profile.circle(n);
  return t[0] || t[1] ? e.profile.translate(o, [t[0], t[1]]) : o;
}, Cm = (e, t) => t.kind === "circle" ? ol(e, t.center, t.radius) : e.profile.path(t.points[0], t.points.map((n, o) => {
  const s = t.points[(o + 1) % t.points.length], r = t.bulges[o];
  return r ? { kind: "arc", via: Wr(n, s, r), to: s } : { kind: "line", to: s };
}));
function Cs(e, t, n) {
  const o = t.profile;
  switch (o.kind) {
    case "rectangle":
      return e.profile.rectangle(Ht(o.width, n), Ht(o.depth, n), !0);
    case "circle":
      return ol(e, o.center ?? [0, 0], Ht(o.radius, n));
    case "outline":
      return Vu(e, o.points, o.bulges);
    case "region": {
      d1(o.loops, (i) => Ht(i, n));
      const s = (i) => i.kind === "circle" ? ol(e, [Ht(i.center[0], n), Ht(i.center[1], n)], Ht(i.radius, n)) : Vu(e, i.points, i.bulges), r = o.loops.map(s).map((i) => ({ profile: i, area: e.profile.area(i) })).sort((i, a) => a.area - i.area);
      return e.profile.subtract(r[0].profile, ...r.slice(1).map((i) => i.profile));
    }
    case "drawing": {
      const s = (i) => Cm(e, i), r = zh(o).map(({ outer: i, holes: a }) => a.length ? e.profile.subtract(s(i), ...a.map(s)) : s(i));
      return r.length > 1 ? e.profile.union(r[0], ...r.slice(1)) : r[0];
    }
    case "path":
      return ns("Close the sketch path before creating a solid.");
    default:
      return ns(`Sketch profile '${o.kind}' has no exact lowering.`);
  }
}
function qo(e, t, n) {
  let o = t;
  return [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((s, r) => {
    n[r] && (o = e.rotate(o, s, n[r]));
  }), o;
}
const bs = () => ({ origins: /* @__PURE__ */ new Map(), old: /* @__PURE__ */ new Map() }), Pw = /* @__PURE__ */ new Set(["box", "cylinder", "sphere", "hole", "code", "extrusion", "revolution", "loft", "exact-body", "mesh"]);
function Nw(e, t, n, o, s, r = !1) {
  const i = e.topology(t), { faces: a } = i, { id: c } = n;
  if (r)
    return o.unsteady = !0, e.nameFaces(t, ra(i).map((h) => qt(c, h)));
  if (N1.has(n.kind)) {
    if (n.kind !== "exact-body")
      for (const h of a)
        o.origins.set(wr(c, h.index), `${c}~${n.kind}.${h.index}/${a.length}`);
    return e.nameFaces(t, a.map((h) => wr(c, h.index)));
  }
  const l = ra(i).map((h) => qt(c, h)), u = s ? Nd(s.shape) : n.kind !== "extrusion" && n.kind !== "loft", f = n.kind === "code" ? tr(n.program.version + n.program.source) : "";
  return u || (o.unsteady = !0), l.forEach((h, d) => {
    o.old.set(wr(c, d), { name: h, sure: u });
    const m = s && a[d].name && s.names.origins.get(a[d].name);
    m && o.origins.set(h, `${c}~${f}.${m}`);
  }), e.nameFaces(t, l);
}
const _w = (e, t, n, o) => e.nameFaces(t, e.topology(t).faces.map((s) => Zn(s.name) ? P1(n, o, s.name) : null));
function Us(e, t, n, o) {
  return h1(e.topology(n), o, (s) => xo(t, s));
}
function kw(e, t) {
  const n = t.lastIndexOf("/") + 1, o = e.old.get(t.slice(n));
  return o ? { name: t.slice(0, n) + o.name, sure: o.sure } : void 0;
}
function Om(e) {
  const t = new Map([...e.old].map(([n, { name: o, sure: s }]) => [o, { name: n, sure: s }]));
  return (n) => {
    const o = n.lastIndexOf("/") + 1, s = t.get(n.slice(o));
    return s && { name: n.slice(0, o) + s.name, sure: s.sure };
  };
}
function of(e, t, n, o, s, r) {
  const i = Tl(n.edges) ? n.edges.group : void 0;
  if (i)
    return f1(e.topology(o), i, t, n);
  if (!s.some((x) => u1(t, x)))
    return Us(e, t, o, s);
  let a = !0;
  const c = s.map((x) => ({ ...x, faces: x.faces.map(($) => {
    if (!Fh(t, $))
      return $;
    const E = kw(r, $);
    return E?.sure || (a = !1), E?.name ?? $;
  }).sort() }));
  if (a)
    return Us(e, t, o, c);
  const l = () => {
    throw new Rh([], T("Its edges were chosen in an older version by face numbers that can change, and nothing shows any more which edges were meant. Choose the edges again; nothing was rebuilt."));
  }, { display: u } = n;
  if (!u || u.sourceKey !== Fr(t, n.id))
    return l();
  const f = e.topology(o), h = f.edges.reduce((x, $) => $.points.reduce((E, v) => Math.max(E, ...v.map(Math.abs)), x), 1), { size: d, endSize: m, operation: p } = Co(n, t), b = 2 * Or.tolerance, g = f.edges.flatMap((x, $) => {
    const E = x.points.length, v = x.curve === "line", A = v ? [x.points[0].map((S, I) => (S + x.points[E - 1][I]) / 2)] : Array.from({ length: Math.min(5, E) }, (S, I) => x.points[Math.round((E - 1) * (0.3 + 0.1 * I))]);
    return Math.max(...A.map((S) => s0(S, u))) > (v ? 1e-5 * h : b) ? [$] : [];
  }), y = Vr(u), w = (x) => {
    if (!x.every(($) => g.includes($)))
      return !1;
    try {
      const $ = p === "fillet" ? e.fillet(o, m !== void 0 ? { start: d, end: m } : d, { edgeIndices: x }) : Gr(e, o, d, { edgeIndices: x });
      return Math.abs(Vr(vn(e, $, n.name)) - y) <= 1e-6 * Math.abs(y);
    } catch {
      return !1;
    }
  };
  let M;
  try {
    M = Us(e, t, o, c);
  } catch {
  }
  return M && w(M) ? M : g.length === s.length && w(g) ? g : l();
}
function js(e, t, n, o) {
  const { faces: s } = e.topology(n), r = /* @__PURE__ */ new Set();
  for (const i of o) {
    let a;
    if ("face" in i) {
      if (a = s.flatMap((c) => c.name === i.face ? [c.index] : []), !a.length)
        throw new B("invalid-input", T`The face ${xo(t, i.face)} no longer exists after an upstream change. Choose the face again; nothing was rebuilt.`);
    } else {
      const [c, l, u] = i.faceNormal, f = (p) => p[0] * c + p[1] * l + p[2] * u, h = s.filter((p) => p.surface === "plane" && f(p.normal) > 1 - 1e-9), d = Math.max(...h.map((p) => f(p.point))), m = i.outermost ? h.filter((p) => d - f(p.point) < 1e-6 * Math.max(1, Math.abs(d))) : h;
      if (!m.length || !i.outermost && m.length > 1)
        throw new B("invalid-input", m.length ? T`Several flat faces look in the direction ${i.faceNormal.join(", ")}; choose one by its name.` : T`No flat face looks in the direction ${i.faceNormal.join(", ")}.`);
      a = m.map((p) => p.index);
    }
    for (const c of a)
      r.add(c);
  }
  return [...r];
}
function Cw(e, t, n, o) {
  const s = js(e, t, n, o.faces), r = sl(e, t, n, o.neutral);
  if (s.length === 1)
    return pu(e, n, s[0], r, o.size);
  const i = e.topology(n).faces.map((l) => l.name), a = (l) => `piece-${l}`;
  let c = e.nameFaces(n, i.map((l, u) => s.includes(u) ? a(u) : l));
  for (const l of s) {
    const u = e.topology(c).faces.findIndex((f) => f.name === a(l));
    u >= 0 && (c = pu(e, c, u, r, o.size));
  }
  return e.nameFaces(c, e.topology(c).faces.map((l) => {
    const u = /^piece-(\d+)$/.exec(l.name ?? "");
    return u ? i[Number(u[1])] ?? "" : l.name;
  }));
}
function sl(e, t, n, o) {
  if ("origin" in o)
    return o;
  const { faces: s } = e.topology(n), [r, ...i] = js(e, t, n, [o]).map((c) => s[c]), a = (c) => c.surface === "plane" && c.normal.every((l, u) => Math.abs(l - r.normal[u]) < 1e-9) && Math.abs(c.normal.reduce((l, u, f) => l + u * (c.point[f] - r.point[f]), 0)) < 1e-6;
  if (r.surface !== "plane" || !i.every(a))
    throw new B("invalid-input", T("The face that keeps its size must be flat."));
  return { origin: r.point, normal: r.normal.map((c) => -c) };
}
function Ow(e, t, n, o) {
  if (n.length === 1)
    return o(t, n[0]);
  const s = e.topology(t).faces.map((a) => a.name), r = (a) => `piece-${a}`;
  let i = e.nameFaces(t, s.map((a, c) => n.includes(c) ? r(c) : a));
  for (const a of n) {
    const c = e.topology(i).faces.findIndex((l) => l.name === r(a));
    c >= 0 && (i = o(i, c));
  }
  return e.nameFaces(i, e.topology(i).faces.map((a) => {
    const c = /^piece-(\d+)$/.exec(a.name ?? "");
    return c ? s[Number(c[1])] ?? "" : a.name;
  }));
}
function Fw(e, t, n, o, s) {
  const r = e.topology(n), i = dM(t, r, o), a = o.filter((c) => !i.includes(c));
  if (!i.length)
    return e.offsetFaces(n, { faceIndices: [...o] }, s);
  if (a.length)
    throw new B("invalid-input", T("Push or pull the pieces of a split face on their own, without other faces."));
  return mM(e, n, i, s);
}
const zw = (e) => e === "fillet" || e === "chamfer";
function Xu(e, t, n, o, s, r) {
  const { operation: i, size: a } = o, c = (l) => ({ faceIndices: js(e, t, n, l) });
  if (i === "fillet")
    return o.endSize === void 0 ? ju(e, n, s, (l, u) => GM(e, l, a, u)) : e.fillet(n, { start: a, end: o.endSize }, s);
  if (i === "chamfer") {
    if (!o.measuredOn)
      return ju(e, n, s, (u, f) => Gr(e, u, a, f));
    const l = c(o.measuredOn);
    return Gr(e, n, a, s, o.angle !== void 0 ? { angle: o.angle, reference: l } : { distance2: o.distance2, reference: l });
  }
  if (i === "shell") {
    const { openFaces: l = [], direction: u, corners: f } = o, h = { ...u ? { direction: u } : {}, ...f ? { corners: f } : {} };
    if (l.every((d) => "faceNormal" in d)) {
      if (l.length && jr(t, r)) {
        const d = e.topology(n), m = [...new Set(l.flatMap((p) => Gd(d, p.faceNormal).faceIndices))];
        if (m.length)
          return e.shell(n, a, { faceIndices: m }, h);
      }
      return e.shell(n, a, l, h);
    }
    return e.shell(n, a, c(l), h);
  }
  if (i === "remove-faces")
    return e.removeFaces(n, c(o.faces));
  if (i === "remove-fillets")
    return e.removeFillets(n, o.faces?.length ? c(o.faces) : void 0);
  if (i === "replace-faces")
    return Cw(e, t, n, o);
  if (i === "move-faces")
    return by(e, n, c(o.faces).faceIndices, { shift: o.shift, ...o.turn ? { turn: o.turn } : {} });
  if (i === "offset-faces")
    return Fw(e, t, n, c(o.faces).faceIndices, a);
  if (i === "dome-faces") {
    const l = e.topology(n).faces.map((h) => h.name), u = c(o.faces).faceIndices;
    let f = 0;
    return Ow(e, n, u, (h, d) => {
      const m = l[u[f++]];
      return fM(e, h, d, a, m ? Uc(r, m) : "");
    });
  }
  if (i === "split-faces") {
    const { origin: l, normal: u } = sl(e, t, n, o.neutral);
    return Hl(e, n, c(o.faces).faceIndices, jd(e, n, l.map((f, h) => f + u[h] * a), u), (f) => Uc(r, f));
  }
  return e.draft(n, c(o.faces), a, sl(e, t, n, o.neutral));
}
const Hu = /* @__PURE__ */ new WeakMap(), Rw = (e) => {
  let t = Hu.get(e);
  return t || (t = /* @__PURE__ */ new Map(), Hu.set(e, t)), t;
}, Dw = (e, t, n, o) => o.form || !Al(n.positions, n.indices) || $a(t).has(n.id) ? void 0 : PM(e, n.positions, n.indices), rl = (e, t) => {
  const n = e.nodes[t];
  return n.kind === "mesh" ? !n.surface && !!Al(n.positions, n.indices) && !$a(e).has(t) : Go(n).some((o) => rl(e, o));
}, Fm = (e, t) => e.nodes[t].kind === "mesh" || Go(e.nodes[t]).some((n) => Fm(e, n)), Lw = /* @__PURE__ */ new Set(["boolean", "pattern", "mesh", "extrusion", "revolution", "code", "exact-feature"]);
function ot(e, t, n, o, s, r, i = !1, a, c = bs(), l) {
  const u = i ? "named:" + n : n, f = s.get(u);
  if (f)
    return f;
  const h = t.nodes[n], d = Lw.has(h.kind) && a?.kept, m = d ? d.key(t, n, o, c.form) : void 0, p = m && (h.kind === "exact-feature" ? JSON.stringify(r ?? null) : "") + m;
  if (d && p !== void 0) {
    const b = d.find(p, i);
    if (b)
      return Ku(c, b.notes), s.set(u, b.solid), b.solid;
    const g = { ...bs(), ...c.form ? { form: c.form } : {} }, y = performance.now(), w = Wu(e, t, n, o, s, r, i, a, g, l);
    return Ku(c, g), a.owns(w) || d.offer(p, i, w, g, performance.now() - y), w;
  }
  return Wu(e, t, n, o, s, r, i, a, c, l);
}
function Ku(e, t) {
  for (const [n, o] of t.origins)
    e.origins.set(n, o);
  for (const [n, o] of t.old)
    e.old.set(n, o);
  t.unsteady && (e.unsteady = !0);
}
function ic(e, t, n, o, s) {
  if (!yr(o.plane))
    return;
  if (o.plane.at)
    throw new B("invalid-input", T("A sketch on a curved face cannot be used as a path."));
  const r = o.plane.face, i = A1(t, o.plane, (l) => T1(t, l, o.id));
  if (!i || !t.nodes[i])
    return;
  const a = e.topology(s(i)).faces.filter((l) => l.name === r), c = Vs(a, () => xo(t, r));
  return I1(wa(t, i, r, c), Dh(t, i, n));
}
function Wu(e, t, n, o, s, r, i, a, c, l) {
  const u = i ? "named:" + n : n, f = t.nodes[n];
  let h, d, m;
  try {
    switch (f.kind) {
      case "box":
        h = e.box(f.size);
        break;
      case "cylinder":
        h = e.cylinder(f.radius, f.height);
        break;
      case "sphere":
        h = e.sphere(f.radius);
        break;
      // A standard hole: the same profile Manifold revolves; SMLib makes its walls true cylinders and cones.
      case "hole": {
        const M = E1(f);
        h = e.revolve(e.profile.polygon([M]), 360), i && (h = Fc(e, h, Td(M), !1));
        break;
      }
      case "code": {
        let M = f.program, x = !1;
        if (f.sweep) {
          const S = t.sketches?.[f.sweep.path];
          if (S && yr(S.plane)) {
            const I = ic(e, t, n, S, (N) => ot(e, t, N, o, s, r, !0, a, c, l));
            if (I) {
              const N = $1(t, f.sweep, I, n);
              N.source !== M.source && (M = { ...M, version: N.version, source: N.source }, x = !0);
            }
          }
        }
        const $ = x ? void 0 : a?.script(M);
        if ($) {
          i ? (d = $, h = $.solid) : h = e.nameFaces($.solid, e.topology($.solid).faces.map(() => ""));
          break;
        }
        const { shape: E } = xa(M), v = i ? Pd(E) : void 0, A = bo(e, E, v);
        if (v && (d = { shape: E, names: v }), !A)
          throw new B("invalid-input", "Code produces no printable solid.");
        h = A;
        break;
      }
      case "extrusion": {
        const { distance: M, start: x, plane: $, datumTransform: E } = v1(f, t), v = t.sketches[f.sketchId];
        h = e.extrude(Cs(e, v, t), M), i && (h = to(e, h, Ds(v, (A) => Ht(A, t)))), x && (h = e.translate(h, [0, 0, x])), $ === "XZ" ? h = qo(e, h, [90, 0, 0]) : $ === "YZ" && (h = qo(e, h, [90, 0, 90])), E && (E.rotation.some((A) => A !== 0) && (h = qo(e, h, E.rotation)), E.position.some((A) => A !== 0) && (h = e.translate(h, E.position)));
        break;
      }
      case "revolution": {
        const M = t.sketches[f.sketchId], x = M && yr(M.plane) ? ic(e, t, n, M, (k) => ot(e, t, k, o, s, r, !0, a, c, l)) : void 0, { plane: $, datumTransform: E, angle: v, axisOffset: A, axis2d: S, revolveFrame: I } = x1(f, t, x);
        let N = Cs(e, M, t);
        if (S ? ((S.origin[0] || S.origin[1]) && (N = e.profile.translate(N, [-S.origin[0], -S.origin[1]])), Math.abs(S.angleDeg) > 1e-9 && (N = e.profile.rotate(N, S.angleDeg))) : A && (N = e.profile.translate(N, [-A, 0])), h = ql(e, N, v), i) {
          const k = Ds(M, (P) => Ht(P, t)), C = S ? ([P, _]) => k([S.origin[0] + P * S.radial[0] + _ * S.dir[0], S.origin[1] + P * S.radial[1] + _ * S.dir[1]]) : vy(k, -A);
          h = Fc(e, h, C, e.profile.bounds(N).max[0] <= 0);
        }
        I ? h = xt(e, h, I, I.origin) : ($ === "XY" ? h = qo(e, h, [-90, 0, 0]) : $ === "YZ" && (h = qo(e, h, [0, 0, 90])), A && (h = e.translate(h, $ === "YZ" ? [0, A, 0] : [A, 0, 0])), E && (E.rotation.some((k) => k !== 0) && (h = qo(e, h, E.rotation)), E.position.some((k) => k !== 0) && (h = e.translate(h, E.position))));
        break;
      }
      case "loft": {
        const M = yM(e, t, f, (x) => Cs(e, x, t), i ? (x) => Ds(x, ($) => Ht($, t)) : void 0, (x) => ot(e, t, x, o, s, r, !0, a, c, l));
        l?.shown(t, f, () => vn(e, M, f.name)), h = M;
        break;
      }
      case "mirror": {
        if (f.suppressed) {
          h = ot(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const { axis: M, offset: x } = w1(f, t), $ = [0, 0, 0];
        $[M] = 1;
        const E = ot(e, t, f.source, o, s, r, i, a, c, l);
        if (h = e.mirror(E, $), x) {
          const A = [0, 0, 0];
          A[M] = 2 * x, h = e.translate(h, A);
        }
        const v = (A) => A.map((S, I) => I === M ? -S : S);
        $u(E, h, v, (A) => v(A).map((S, I) => I === M ? S + 2 * x : S));
        break;
      }
      case "rib": {
        const M = ot(e, t, f.source, o, s, r, i, a, c, l);
        h = f.suppressed ? M : Vd(e, M, M1(f, t), (x) => bo(e, x)), f.suppressed || (c.unsteady = !0);
        break;
      }
      case "split": {
        if (f.suppressed) {
          h = ot(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const { normal: M, offset: x } = y1(f, t), $ = ot(e, t, f.source, o, s, r, i, a, c, l), E = () => new B("invalid-input", f.side === "positive" ? T("Nothing of the body lies on the + side of the split plane") : T("Nothing of the body lies on the − side of the split plane"));
        let v;
        try {
          v = e.splitByPlane($, M, x);
        } catch (A) {
          throw A instanceof Error && /nothing of the part lies/i.test(A.message) ? E() : A;
        }
        if (h = f.side === "positive" ? v[0] : v[1], e.solidCount(h) < 1 || !(e.volume(h) > 1e-8))
          throw E();
        qn($, h);
        break;
      }
      case "pattern": {
        if (f.suppressed) {
          h = ot(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const M = g1(f.pattern), x = M ? t.sketches?.[M] : void 0, $ = x && yr(x.plane) ? ic(e, t, n, x, (S) => ot(e, t, S, o, s, r, !0, a, c, l)) : void 0, E = b1(f, t, $), v = ot(e, t, f.source, o, s, r, i, a, c, l), A = E.mode === "points" ? E.copies.map(({ offset: S }) => e.translate(v, S)) : [v];
        if (E.mode === "path")
          for (const { axis: S, angle: I, from: N, to: k } of E.moves) {
            const C = k.map((_, F) => _ - N[F]), P = I ? e.rotate(v, S, I, N) : v;
            A.push(e.translate(P, C));
          }
        else if (E.mode === "linear")
          for (const { offset: S } of E.copies.slice(1))
            A.push(e.translate(v, S));
        else if (E.mode === "circular") {
          const S = E.sweep / (Math.abs(E.sweep) === 360 ? E.count : E.count - 1), I = [0, 0, 0];
          I[E.axis] = 1;
          for (let N = 1; N < E.count; N++)
            A.push(e.rotate(v, I, N * S, E.center));
        }
        i && A.forEach((S, I) => {
          A[I] = _w(e, S, n, E.mode === "linear" || E.mode === "points" ? E.copies[I].index : I);
        }), h = e.union(A[0], ...A.slice(1)), c.unsteady = !0;
        break;
      }
      case "boolean": {
        (f.useHoleRoles || f.operation !== "subtract") && (c.unsteady = !0);
        const M = gf(t, n, !!c.form);
        if (M)
          return ns(M);
        const x = Jd(t, n), $ = c.form ? void 0 : Zd(x ?? t, n);
        if ($ && $.boxes.length >= OM && !$.boxes.some((v) => $a(t).has(v.id))) {
          const v = RM(e, $.boxes, i);
          if (v)
            try {
              h = $.others.length ? e.union(v, ...$.others.map((A) => ot(e, x ?? t, A, o, x ? /* @__PURE__ */ new Map() : s, r, i, a, c, l))) : v;
              break;
            } catch (A) {
              if (!(A instanceof B) || A.code !== "kernel-failure")
                throw A;
            }
        }
        const E = (v, A, S = t) => {
          let I;
          const N = f.inputs.map((k) => ot(e, S, k, o, v, r, i, a, A, l));
          if (f.useHoleRoles) {
            const k = N.filter((_, F) => t.nodes[f.inputs[F]].role !== "hole"), C = N.filter((_, F) => t.nodes[f.inputs[F]].role === "hole");
            k.length || ns("A combination of holes only has no solid to export.");
            const P = k.length > 1 ? e.union(k[0], ...k.slice(1)) : k[0];
            I = C.length ? e.subtract(P, ...C) : P, k.length === 1 && qn(P, I);
          } else
            I = f.operation === "union" ? e.union(N[0], ...N.slice(1)) : f.operation === "subtract" ? e.subtract(N[0], ...N.slice(1)) : e.intersect(N[0], ...N.slice(1));
          return !f.useHoleRoles && f.operation === "subtract" && qn(N[0], I), I;
        };
        try {
          h = x ? E(/* @__PURE__ */ new Map(), c, x) : E(s, c);
        } catch (v) {
          if (c.form === "flat" || !(v instanceof B) || v.code !== "kernel-failure" || !Fm(t, n) || gf(t, n, !0))
            throw v;
          const A = ["round", "flat"].slice(c.form || !rl(t, n) ? 1 : 0);
          let S;
          for (const I of A)
            try {
              S = E(/* @__PURE__ */ new Map(), { ...c, form: I }, x ?? t);
              break;
            } catch {
            }
          if (!S)
            throw v;
          h = S;
        }
        break;
      }
      case "exact-feature": {
        if (f.suppressed) {
          h = ot(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const M = Co(f, t);
        if (M.surface) {
          const v = { solid: (A) => {
            const S = ot(e, t, A, o, s, r, i, a, c, l);
            return l?.body(t, A, S), S;
          }, cache: Rw(s) };
          h = Aw(e, t, f, M.surface, v), l?.feature(t, f, M, h, h, () => vn(e, h, f.name)), i && (h = Tw(e, h, f.id)), c.unsteady = !0;
          break;
        }
        const x = Tl(M.edges) ? M.edges.references : void 0;
        let $ = ot(e, t, f.source, o, s, r, i || !!x || !!M.sheet || !!M.sketchId || M.operation === "offset-pull" || Ga(M).length > 0, a, c, l);
        if (l?.body(t, f.source, $), M.sheet) {
          h = nM(e, t, $, n, M.sheet, { edges: () => Us(e, t, $, x), faces: (v) => js(e, t, $, v), profile: (v) => Cs(e, v, t) }), l?.feature(t, f, M, $, h, () => vn(e, h, f.name));
          break;
        }
        if (M.sketchId) {
          h = aw(e, t, f, $, M, (A) => Cs(e, A, t), (A) => {
            const S = vl(t, n, A);
            if (S && t.nodes[S] && "face" in A) {
              const k = ot(e, t, S, o, s, r, !0, a, c, l), C = e.topology(k).faces.filter((K) => K.name === A.face), P = Vs(C, () => xo(t, A.face)), { m: _, d: F } = m1(pf(p1(f.transform)), Dh(t, S, n)), O = P.point, z = P.normal, D = [_[0] * O[0] + _[1] * O[1] + _[2] * O[2] + F[0], _[3] * O[0] + _[4] * O[1] + _[5] * O[2] + F[1], _[6] * O[0] + _[7] * O[1] + _[8] * O[2] + F[2]], { m: R } = pf({ m: _, d: F }), L = R[0] * z[0] + R[3] * z[1] + R[6] * z[2], U = R[1] * z[0] + R[4] * z[1] + R[7] * z[2], j = R[2] * z[0] + R[5] * z[1] + R[8] * z[2], X = Math.hypot(L, U, j) || 1;
              return { point: D, normal: [L / X, U / X, j / X] };
            }
            const { faces: I } = e.topology($), N = js(e, t, $, [A]).map((k) => I[k]);
            return Vs(N, () => "face" in A ? xo(t, A.face) : A.faceNormal.join(","));
          }), l?.feature(t, f, M, $, h, () => vn(e, h, f.name));
          break;
        }
        if (M.operation === "offset-pull") {
          r && Yc($, M.operation, void 0, r), h = cw(e, t, f, $, M, js(e, t, $, M.faces), (v) => Cm(e, v)), l?.feature(t, f, M, $, h, () => vn(e, h, f.name)), c.unsteady = !0;
          break;
        }
        let E = x ? { edgeIndices: of(e, t, f, $, x, c) } : M.edges;
        if (E && typeof E == "object" && "faceNormal" in E && jr(t, f.source)) {
          const { edgeIndices: v } = Gd(e.topology($), E.faceNormal);
          v.length && (E = { edgeIndices: v });
        }
        r && Yc($, M.operation, E, r);
        try {
          h = Xu(e, t, $, M, E, f.id);
        } catch (v) {
          if (x || Ga(M).length || c.form || !(v instanceof B) || v.code !== "kernel-failure" || /is too large; the rounds/.test(v.message) || !rl(t, f.source))
            throw v;
          try {
            $ = ot(e, t, f.source, o, /* @__PURE__ */ new Map(), r, i, a, { ...c, form: "round" }, l), h = Xu(e, t, $, M, E, f.id);
          } catch {
            throw v;
          }
        }
        l?.feature(t, f, M, $, h, () => vn(e, h, f.name)), (i || x || Ga(M).length) && (h = Iy(e, h, $, f.id, M.operation, M.size)), zw(M.operation) && qn($, h);
        break;
      }
      case "exact-body":
        h = a ? a.solid(f) : Pr(e, 0).solid(f);
        break;
      case "instance": {
        const M = t.nodes[f.source], x = (i ? "named:" : "") + "local:" + f.source;
        let $ = s.get(x);
        if (!$) {
          const E = { ...t, nodes: { ...t.nodes, [M.id]: { ...M, transform: { ...et(), scale: [...M.transform.scale] } } } };
          $ = ot(e, E, M.id, o, /* @__PURE__ */ new Map(), r, i, a, c, l), s.set(x, $);
        }
        h = $;
        break;
      }
      case "surface":
        return ns(Ki(f));
      case "mesh":
        h = f.surface ? ns("Reference surfaces have no exact solid.") : (m = Dw(e, t, f, c)) ?? NM(e, f.positions, f.indices, c.form === "flat");
        break;
      default:
        return ns(`'${f.kind}' has no exact lowering.`);
    }
    i && Pw.has(f.kind) && (h = Nw(e, h, f, c, d, !!m));
    const p = f.kind === "exact-feature" && !f.suppressed && f.operation !== "remove-faces" ? [f.source] : f.kind === "boolean" ? f.operation === "union" || f.useHoleRoles ? f.inputs : f.inputs.slice(0, 1) : [];
    if (i)
      for (const M of p)
        jr(t, M) && t.nodes[M].role !== "hole" && (h = uM(e, t, ot(e, t, M, o, s, r, !0, a, c, l), h));
    const { scale: b, rotation: g, position: y } = f.transform, w = h;
    if (b.some((M) => M !== 1) && (h = e.scale(h, b)), h = qo(e, h, g), y.some((M) => M !== 0) && (h = e.translate(h, y)), h !== w && b.every((M) => M === b[0])) {
      const M = wc(g), x = ($) => [0, 1, 2].map((E) => M[3 * E] * $[0] + M[3 * E + 1] * $[1] + M[3 * E + 2] * $[2]);
      $u(w, h, x, ($) => x($).map((E, v) => E * b[0] + y[v]), b[0]);
    }
  } catch (p) {
    if (p instanceof Bs)
      throw p;
    const b = p instanceof B ? p.code : "invalid-input";
    if (p instanceof Rh)
      throw new Bs({ code: "invalid-input", bodyId: o, nodeId: n, feature: f.kind, reason: p.code, ...p instanceof S1 ? { counts: { chosen: p.count, found: p.found } } : {}, message: `${f.name}: ${p.message}` }, { cause: p });
    let g = p instanceof Error ? p.message : String(p);
    const y = /the kernel did not finish within ([\d.]+) s/.exec(g);
    throw y && (g = T`The exact kernel stopped this step at its own ${y[1]} s limit, so it was not built. The model was not changed. Try a simpler body.`), new Bs({ code: b, bodyId: o, nodeId: n, feature: f.kind, message: `${f.name} (${f.kind}): ${g}` }, { cause: p });
  }
  return s.set(u, h), h;
}
function zm(e, t, n, o, s, r) {
  const i = JM(e), a = ot(Wl(e), t, n, o, /* @__PURE__ */ new Map(), r.limits, s || jr(t, n), r.breps, r.notes, i);
  return i?.body(t, n, a), a;
}
function Fa(e, t, n, o = {}) {
  if (!t.roots.includes(n))
    throw new B("invalid-input", `${n} is not a top-level body.`);
  return zm(e, t, n, n, !!o.named, o);
}
function Bt(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (!s)
    throw new B("invalid-input", `${n} is not a node of this model.`);
  const r = o.local ? { ...t, nodes: { ...t.nodes, [n]: { ...s, transform: et() } } } : t, i = t.roots.find((a) => a === n) ?? n;
  return zm(e, r, n, i, !!o.named, o);
}
const gi = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], il = (e) => Math.hypot(...e), qu = (e) => {
  const t = il(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, Bw = Math.PI / 180, ac = 5e-3;
function Rm(e, t) {
  const n = e.map((i) => ({ a: i.spot(0), b: i.spot(1), in: qu(gi(i.spot(2e-3), i.spot(0))), out: qu(gi(i.spot(1), i.spot(0.998))) })), o = e.map((i) => i.straight || i.arc ? 1 : 4), s = (i) => {
    const a = (i + 1) % e.length, c = il(gi(n[i].b, n[a].a));
    return { gap: c, smooth: c < ac && il(gi(n[i].out, n[a].in)) < Bw };
  };
  let r = [];
  for (let i = 0; ; i++) {
    r = [];
    const a = [];
    e.forEach((h, d) => {
      const m = d || t ? s((d + e.length - 1) % e.length) : void 0;
      a.push(r.length), r.push({ at: m && m.gap < ac ? n[d].a.map((p, b) => (p + n[(d + e.length - 1) % e.length].b[b]) / 2) : n[d].a, ...m?.smooth ? { smooth: !0 } : {}, ...h.straight ? { straight: !0 } : h.arc ? { through: h.spot(0.5) } : {} });
      for (let p = 1; p < o[d]; p++)
        r.push({ at: h.spot((1 - Math.cos(Math.PI * p / o[d])) / 2), smooth: !0 });
      d + 1 < e.length || t ? s(d).gap >= ac && r.push({ at: n[d].b, straight: !0 }) : r.push({ at: n[d].b });
    });
    const c = _1({ points: r, ...t ? { closed: !0 } : {} }, (h) => h), l = c.segments, u = (h) => h ? l[h - 1].to : c.start;
    let f = !0;
    if (e.forEach((h, d) => {
      if (h.straight || h.arc)
        return;
      const m = c.from[a[d]], p = a[d] + o[d], b = c.from[p] ?? l.length;
      let g = 0;
      for (let y = 0; y < o[d]; y++) {
        const w = h.spot((1 - Math.cos(Math.PI * (y + 0.5) / o[d])) / 2);
        let M = 1 / 0;
        for (let x = m; x < b; x++)
          M = Math.min(M, k1(w, u(x), l[x]));
        g = Math.max(g, M);
      }
      g > 0.01 && o[d] < 64 && (o[d] *= 2, f = !1);
    }), f || i > 5)
      break;
  }
  return { points: r, closed: t };
}
const Yo = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], To = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], Tn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Os = (e) => Math.hypot(...e), Uw = (e) => {
  const t = Os(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, jw = (e) => {
  throw new B("invalid-input", e);
};
function Gw(e, t, n, o) {
  const s = n.segments.map((R, L) => L ? n.segments[L - 1].to : n.start), r = n.segments.length, i = n.segments.map((R, L) => R.kind === "arc" ? va(s[L], R) : void 0), a = (R) => {
    const L = Math.min(r - 1, Math.max(0, Math.floor(R))), U = R - L, j = i[L];
    return j ? To(To(j.centre, j.x, Math.cos(j.angle * U)), j.y, Math.sin(j.angle * U)) : To(s[L], Yo(n.segments[L].to, s[L]), U);
  }, { min: c, max: l } = e.bbox(t), u = Math.hypot(...l.map((R, L) => R - c[L])), f = Sn(e, t, { tolerance: Math.max(1e-3, u * 2e-4), angleDeg: 10, faces: !0, bands: !1 });
  if (!f?.faceOf)
    throw new B("unsupported", T("The faces of this body could not be read."));
  const h = e.topology(t).faces, d = Uw(Math.abs(o[2]) < 0.9 ? [o[1], -o[0], 0] : [0, o[2], -o[1]]), m = [o[1] * d[2] - o[2] * d[1], o[2] * d[0] - o[0] * d[2], o[0] * d[1] - o[1] * d[0]], p = Array.from({ length: r * 16 + 1 }, (R, L) => a(L / 16)).map((R) => [Tn(R, d), Tn(R, m)]), b = [0, 1].map((R) => Math.min(...p.map((L) => L[R])) - u * 0.01), g = [0, 1].map((R) => Math.max(...p.map((L) => L[R])) + u * 0.01), y = [], { positions: w, indices: M, faceOf: x } = f;
  for (let R = 0; R < M.length / 3; R++) {
    const L = [0, 1, 2].map((j) => {
      const X = 3 * M[3 * R + j], K = [w[X], w[X + 1], w[X + 2]];
      return [Tn(K, d), Tn(K, m), -Tn(K, o)];
    });
    if ([0, 1].some((j) => L.every((X) => X[j] < b[j]) || L.every((X) => X[j] > g[j])))
      continue;
    const U = (L[1][0] - L[0][0]) * (L[2][1] - L[0][1]) - (L[1][1] - L[0][1]) * (L[2][0] - L[0][0]);
    Math.abs(U) < 1e-14 || y.push([...L[0], ...L[1], ...L[2], U, x[R]]);
  }
  const $ = (R) => {
    const L = Tn(R, d), U = Tn(R, m);
    let j = -1 / 0, X = -1;
    for (const K of y) {
      const W = ((L - K[0]) * (K[7] - K[1]) - (U - K[1]) * (K[6] - K[0])) / K[9], oe = ((K[3] - K[0]) * (U - K[1]) - (K[4] - K[1]) * (L - K[0])) / K[9];
      if (W < -1e-9 || oe < -1e-9 || W + oe > 1 + 1e-9)
        continue;
      const ie = K[2] + W * (K[5] - K[2]) + oe * (K[8] - K[2]);
      ie > j + 1e-9 && (j = ie, X = K[10]);
    }
    return X < 0 ? void 0 : { face: X, at: To(To(To([0, 0, 0], d, L), m, U), o, -j) };
  }, E = ({ face: R, at: L }) => {
    const U = h[R];
    if (U.surface === "plane") {
      const X = Tn(o, U.normal);
      return Math.abs(X) < 1e-9 ? L : To(L, o, Tn(Yo([...U.point], L), U.normal) / X);
    }
    let j = L;
    for (let X = 0; X < 12; X++) {
      const K = e.sheet.curvatureAt(t, R, j), W = Tn(o, K.normal);
      if (Math.abs(W) < 1e-4)
        break;
      const oe = Tn(Yo([...K.point], j), K.normal) / W;
      if (Math.abs(oe) > u * 0.05 || (j = To(j, o, oe), Math.abs(oe) < 1e-9))
        break;
    }
    return j;
  }, v = /* @__PURE__ */ new Map(), A = (R) => (v.has(R) || v.set(R, $(a(R))), v.get(R)), S = (R) => A(R)?.face ?? -1, I = [], N = (R, L) => {
    const U = S(R), j = S(L);
    if (U === j)
      return;
    if (L - R < 1e-9) {
      I.push((R + L) / 2);
      return;
    }
    const X = (R + L) / 2;
    N(R, X), N(X, L);
  }, k = [];
  for (let R = 0; R < r; R++) {
    const L = i[R], U = L ? L.angle * Os(L.x) : Os(Yo(n.segments[R].to, s[R])), j = Math.min(128, Math.max(16, Math.ceil(U / u * 100), L ? Math.ceil(L.angle / 0.1) : 0));
    I.length = 0;
    for (let K = 0; K < j; K++)
      N(R + K / j, R + (K + 1) / j);
    const X = [R, ...I, R + 1];
    for (let K = 0; K + 1 < X.length; K++)
      X[K + 1] - X[K] > 1e-8 && k.push({ from: X[K], to: X[K + 1], face: S((X[K] + X[K + 1]) / 2) });
  }
  const C = (R) => R.face < 0;
  for (let R = k.length - 1; R >= 0; R--)
    C(k[R]) && Os(Yo(a(k[R].to), a(k[R].from))) < 1e-4 && k[R].to - k[R].from < 0.5 && k.splice(R, 1);
  const P = k.some(C), _ = Os(Yo(a(r), n.start)) < 1e-7;
  if (_ && P && !C(k[0])) {
    const R = k.findIndex(C);
    k.push(...k.splice(0, R));
  }
  const F = [];
  k.forEach((R, L) => {
    C(R) || ((!L || C(k[L - 1])) && F.push([]), F[F.length - 1].push(R));
  });
  const O = F.filter((R) => R.some((L) => Os(Yo(a(L.to), a(R[0].from))) > 0.02 || L.to - L.from > 0.5));
  if (O.length || jw(T("The line does not lie over the body.")), O.length > Il || O.some((R) => R.length > 120))
    throw new B("unsupported", T("The line crosses too many faces."));
  const z = (R, L) => {
    const U = R.from + (R.to - R.from) * Math.max(1e-7, Math.min(0.9999999, L)), j = $(a(U));
    return E(j && j.face === R.face ? j : { face: R.face, at: j?.at ?? A((R.from + R.to) / 2).at });
  }, D = (R, L) => Rm(R.map((U) => ({ spot: (j) => z(U, j), straight: h[U.face].surface === "plane" && !i[Math.floor((U.from + U.to) / 2)] })), L);
  return { pieces: O.map((R) => D(R, _ && !P)), cut: P };
}
const St = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], os = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], al = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], _o = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Gs = (e) => Math.hypot(...e), Dm = (e) => {
  const t = Gs(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, sf = 2e-3;
function Vw(e) {
  if (e.curve !== "circle" || !e.center || !e.radius || e.points.length < 3)
    return;
  const t = [...e.center], n = e.points.map((f) => [...f]), o = St(n[0], t), s = Gs(o), r = Dm(al(o, St(n[1], t))), i = al(r, o), a = e.length / s, c = (f) => os(os(t, o, Math.cos(f)), i, Math.sin(f));
  if (!(Math.abs(s - e.radius) < 1e-6 * Math.max(1, s)) || a > 2 * Math.PI + 1e-6 || Gs(St(c(a), n[n.length - 1])) > 1e-5 * Math.max(1, s))
    return;
  const l = Math.max(1, Math.ceil(a / (2 * Math.PI / 3) - 1e-9)), u = (f) => f <= 0 ? n[0] : f >= 1 ? n[n.length - 1] : c(a * f);
  return Array.from({ length: l }, (f, h) => {
    const d = (m) => u((h + m) / l);
    return { edge: e.index, spot: d, straight: !1, arc: !0, ends: [d(0), d(1)] };
  });
}
function Xw(e, t, n, o) {
  const s = (u) => {
    const f = Math.max(0, u - 1), h = Math.min(e.length - 1, u + 1);
    if (f === u || h === u) {
      const g = t[h] - t[f] || 1;
      return St(e[h], e[f]).map((y) => y / g);
    }
    const d = t[u] - t[f], m = t[h] - t[u], p = St(e[u], e[f]), b = St(e[h], e[u]);
    return [0, 1, 2].map((g) => (p[g] / d * m + b[g] / m * d) / (d + m));
  }, r = t[n] - t[n - 1] || 1, i = (o - t[n - 1]) / r, a = 1 - i, c = s(n - 1), l = s(n);
  return [0, 1, 2].map((u) => a * a * (1 + 2 * i) * e[n - 1][u] + i * a * a * r * c[u] + i * i * (3 - 2 * i) * e[n][u] - i * i * a * r * l[u]);
}
function Lm(e, t, n, o, s) {
  const r = (p, b) => {
    const g = n[p];
    if (g.surface === "plane")
      return { point: os(b, [...g.normal], -_o(St(b, [...g.point]), g.normal)), normal: [...g.normal] };
    const y = e.sheet.curvatureAt(t, p, b);
    return { point: [...y.point], normal: [...y.normal] };
  }, i = (p, b) => {
    let g = b;
    const y = p.length;
    for (let w = 0; w < 12; w++) {
      const M = r(p.faces[0], g), x = r(p.faces[1], g), $ = _o(M.normal, x.normal), E = 1 - $ * $;
      if (E < 1e-5)
        return g;
      const v = _o(St(M.point, g), M.normal), A = _o(St(x.point, g), x.normal), S = os(os([0, 0, 0], M.normal, (v - $ * A) / E), x.normal, (A - $ * v) / E), I = Gs(S);
      if (!(I < y * 0.1))
        return b;
      if (g = os(g, S), I < 1e-9)
        break;
    }
    return g;
  }, a = o.flatMap((p) => {
    const b = s ? Vw(p) : void 0;
    if (b)
      return b;
    const g = p.points.map(($) => [...$]), y = [0];
    for (let $ = 1; $ < g.length; $++)
      y.push(y[$ - 1] + Gs(St(g[$], g[$ - 1])));
    const w = y[y.length - 1], M = /* @__PURE__ */ new Map(), x = ($) => {
      if ($ <= 0)
        return g[0];
      if ($ >= 1)
        return g[g.length - 1];
      const E = M.get($);
      if (E)
        return E;
      let v = 1;
      for (; v < g.length - 1 && y[v] < $ * w; )
        v++;
      const A = s && g.length > 3 ? Xw(g, y, v, $ * w) : os(g[v - 1], St(g[v], g[v - 1]), ($ * w - y[v - 1]) / (y[v] - y[v - 1] || 1)), S = p.curve === "line" ? A : i(p, A);
      return M.set($, S), S;
    };
    return [{ edge: p.index, spot: x, straight: p.curve === "line", ends: [g[0], g[g.length - 1]] }];
  }), c = a.flatMap((p, b) => [0, 1].map((g) => ({ line: b, side: g, at: p.ends[g], out: Dm(St(p.spot(g ? 1 - 2e-3 : 2e-3), p.ends[g])) }))), l = /* @__PURE__ */ new Map(), u = [];
  for (const p of c) {
    const b = u.find((g) => Gs(St(g[0].at, p.at)) < sf);
    b ? b.push(p) : u.push([p]);
  }
  for (const p of u) {
    const b = p.flatMap((g, y) => p.slice(y + 1).map((w) => ({ x: g, y: w, turn: _o(g.out, w.out) }))).sort((g, y) => g.turn - y.turn);
    for (const { x: g, y } of b)
      !l.has(g) && !l.has(y) && (l.set(g, y), l.set(y, g));
  }
  const f = (p, b) => c[2 * p + b], h = /* @__PURE__ */ new Set(), d = [], m = (p) => {
    const b = [];
    let g = p;
    for (; g && !h.has(g.line); )
      h.add(g.line), b.push({ line: g.line, side: g.side }), g = l.get(f(g.line, g.side ? 0 : 1));
    const y = g === p, w = y && b.length < 3 ? 2 : 1, M = b.flatMap(({ line: x, side: $ }) => {
      const { straight: E, arc: v, spot: A } = a[x], S = $ ? (I) => A(1 - I) : A;
      return v ? Array.from({ length: w }, (I, N) => ({ straight: !1, arc: !0, spot: (k) => S((N + k) / w) })) : [{ straight: E, spot: S }];
    });
    d.push({ ...Rm(M, y), edges: [...new Set(b.map(({ line: x }) => a[x].edge))] });
  };
  for (const p of c)
    !h.has(p.line) && !l.has(p) && m(p);
  for (const p of c)
    h.has(p.line) || m(p);
  return d;
}
function Hw(e, t, n) {
  const o = () => {
    throw new B("invalid-input", T("The two bodies do not cut through each other."));
  }, s = [t, n].map((M) => e.bbox(M));
  [0, 1, 2].some((M) => s[0].min[M] >= s[1].max[M] || s[1].min[M] >= s[0].max[M]) && o();
  const r = (M, x) => e.nameFaces(M, e.topology(M).faces.map(($, E) => x + E)), i = r(t, "a"), a = r(n, "b");
  let c;
  try {
    c = e.intersect(i, a);
  } catch (M) {
    if (M instanceof B && /empty|no common|nothing/i.test(M.message))
      return o();
    throw M;
  }
  const { faces: l, edges: u } = e.topology(c), f = (M) => l[M]?.name?.[0], h = [i, a].map((M) => e.topology(M).faces.filter((x) => x.surface === "plane")), d = (M, x) => _o(M.normal, x.normal) > 1 - 1e-9 && Math.abs(_o(St([...M.point], [...x.point]), M.normal)) < 1e-6, m = /* @__PURE__ */ new Map(), p = (M, x) => {
    const $ = h[M].filter((k) => d(x, k)).map((k) => k.index);
    if (!$.length)
      return !1;
    m.has(M) || m.set(M, Sn(e, [i, a][M], { tolerance: 0.05, angleDeg: 15, faces: !0, bands: !1 }));
    const E = m.get(M);
    if (!E?.faceOf)
      return !0;
    const { positions: v, indices: A, faceOf: S } = E, I = [...x.point], N = (k) => [v[3 * A[k]], v[3 * A[k] + 1], v[3 * A[k] + 2]];
    for (let k = 0; k < S.length; k++)
      if ($.includes(S[k])) {
        const C = [N(3 * k), N(3 * k + 1), N(3 * k + 2)];
        if (C.every((P, _) => _o(al(St(C[(_ + 1) % 3], P), St(I, P)), x.normal) >= -1e-6))
          return !0;
      }
    return !1;
  }, b = l.map((M) => M.surface === "plane" && p(0, M) && p(1, M)), g = u.filter((M) => !M.faces.some((x) => b[x]) && M.length > sf && M.faces.length === 2 && f(M.faces[0]) !== void 0 && f(M.faces[1]) !== void 0 && f(M.faces[0]) !== f(M.faces[1]));
  if (g.length || o(), g.length > 400)
    throw new B("unsupported", T("The bodies meet along too many edges."));
  const y = Lm(e, c, l, g, !1);
  if (y.length > Il)
    throw new B("unsupported", T("The bodies meet along too many edges."));
  const w = (M) => [0, 1, 2].map((x) => Math.round(M.points.reduce(($, E) => $ + E.at[x], 0) / M.points.length * 10));
  return y.map((M) => ({ q: M, m: w(M) })).sort((M, x) => M.m[0] - x.m[0] || M.m[1] - x.m[1] || M.m[2] - x.m[2]).map(({ q: { points: M, closed: x } }) => ({ points: M, closed: x }));
}
function Kw(e, t, n) {
  const { faces: o, edges: s } = e.topology(t), r = [...new Set(n)].map((a) => s[a]).filter((a) => a.length > sf), i = Lm(e, t, o, r, !0);
  if (!i.length || i.length > Il)
    throw new B("unsupported", T("Choose edges that go on from one another."));
  return i.map((a) => ({ ...a, edges: a.edges.map((c) => n.indexOf(c)) }));
}
const Bm = 5, cl = 4e3, Yu = (e) => ({
  surface: e.surface,
  point: [...e.point],
  normal: [...e.normal],
  ...e.radius !== void 0 ? { radius: e.radius } : {},
  ...e.axis ? { axis: { origin: [...e.axis.origin], direction: [...e.axis.direction] } } : {}
});
function Um(e, t, n, o) {
  const s = e.bbox(t), r = s.max[n] - s.min[n], i = Math.max(1e-9, r * 1e-12);
  if (!(o > s.min[n] + i && o < s.max[n] - i))
    return [];
  const a = [n === 0 ? 1 : 0, n === 1 ? 1 : 0, 0];
  let c;
  try {
    c = e.splitByPlane(t, a, o);
  } catch (h) {
    if (h instanceof B && /nothing of the part lies/.test(h.message))
      return [];
    throw h;
  }
  const l = e.topology(c[0]), u = new Set(l.faces.filter((h) => h.surface === "plane" && h.normal[n] < -1 + 1e-9 && Math.abs(h.point[n] - o) <= Math.max(1e-7, Math.abs(o) * 1e-12)).map((h) => h.index));
  if (!u.size)
    return [];
  const f = l.edges.filter((h) => h.faces.some((d) => u.has(d)) && !h.faces.every((d) => u.has(d)));
  if (f.length > cl)
    throw new B("unsupported", T`The section's cut face has ${f.length} edges, more than ${cl}.`);
  return f.map((h) => {
    const d = h.faces.find((b) => u.has(b)), m = h.faces.find((b) => !u.has(b)), p = [Yu(l.faces[d]), ...m !== void 0 ? [Yu(l.faces[m])] : []];
    return {
      curve: h.curve,
      faces: p.map((b, g) => g),
      points: h.points.flatMap((b) => [b[0], b[1], b[2]]),
      closed: h.closed,
      length: h.length,
      surfaces: p,
      ...h.curve === "circle" && h.radius !== void 0 && h.center && h.axis ? { circle: { center: [...h.center], radius: h.radius, axis: [...h.axis] } } : {}
    };
  });
}
function jm(e, t, n, o, s) {
  if (o.axis !== 0 && o.axis !== 1 || !Array.isArray(o.positions) || !o.positions.length || o.positions.length > Bm || !o.positions.every((a) => typeof a == "number" && Number.isFinite(a) && Math.abs(a) <= 1e5))
    throw new B("invalid-input", T("Give the section axis and up to five cut positions."));
  const r = [], i = [];
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      r.push(e.scope(() => {
        const l = Fa(e, t, a, { limits: s.limits, breps: s.breps });
        if (!e.isValid(l))
          throw new B("kernel-failure", T`${c}: the exact result is not a valid closed solid.`);
        return { id: a, name: c, legs: o.positions.map((u) => Um(e, l, o.axis, u)) };
      }));
    } catch (l) {
      if (s.fatal(l))
        throw l;
      const u = l instanceof Bs ? l.diagnostic.code : l instanceof B ? l.code : "kernel-failure";
      i.push({ id: a, name: c, code: u, message: l instanceof Error ? l.message : String(l) });
    }
  }
  return { axis: o.axis, positions: [...o.positions], bodies: r, failures: i };
}
class J extends Error {
  constructor(n, o = "invalid-input") {
    super(n);
    we(this, "code");
    this.name = "IgesError", this.code = o;
  }
}
const ll = 16 * 1024 * 1024, fl = 2e5, Ww = 1e6, qw = { 1: 25.4, 2: 1, 4: 304.8, 5: 1609344, 6: 1e3, 7: 1e6, 8: 0.0254, 9: 1e-3, 10: 10, 11: 254e-7 }, Yw = { IN: 25.4, INCH: 25.4, MM: 1, FT: 304.8, MI: 1609344, M: 1e3, KM: 1e6, MIL: 0.0254, UM: 1e-3, MICRON: 1e-3, CM: 10, UIN: 254e-7 };
function _r(e) {
  const t = e.replace(/\s+/g, "").replace(/[dD]/, "E");
  return t ? /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t) ? Number(t) : NaN : NaN;
}
function Gm(e, t, n, o = Ww) {
  const s = [];
  let r = 0;
  const i = e.length;
  for (; ; ) {
    if (s.length > o)
      throw new J(T`An IGES entity has more than ${o} parameters.`);
    for (; r < i && e[r] === " "; )
      r++;
    const a = /^(\d+)[Hh]/.exec(e.slice(r, r + 12));
    let c;
    if (a) {
      const u = Number(a[1]), f = r + a[0].length;
      if (f + u > i)
        throw new J(T("The IGES file is malformed: a Hollerith string runs past the end of its section."));
      for (c = { text: e.slice(f, f + u), string: !0 }, r = f + u; r < i && e[r] === " "; )
        r++;
    } else {
      let u = r;
      for (; u < i && e[u] !== t && e[u] !== n; )
        u++;
      c = { text: e.slice(r, u).trim(), string: !1 }, r = u;
    }
    if (s.push(c), r >= i)
      return { parameters: s, end: i };
    const l = e[r++];
    if (l === n)
      return { parameters: s, end: r };
    if (l !== t)
      throw new J(T("The IGES file is malformed: a parameter is followed by text that is not a delimiter."));
  }
}
const so = (e, t) => e.slice(t * 8, t * 8 + 8), In = (e) => {
  const t = e.trim();
  if (!t)
    return 0;
  const n = Number(t);
  return Number.isInteger(n) ? n : NaN;
};
function Zw(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 65536)
    t += String.fromCharCode(...e.subarray(o, Math.min(e.length, o + 65536)));
  let n = t.split(/\r\n|\n|\r/);
  return n.length && n[n.length - 1] === "" && n.pop(), n.length === 1 && n[0].length > 80 && n[0].length % 80 === 0 && (n = n[0].match(/[\s\S]{80}/g)), n.map((o) => o.length < 80 ? o.padEnd(80, " ") : o);
}
function Vm(e) {
  if (!e.byteLength)
    throw new J(T("The IGES file is empty."));
  if (e.byteLength > ll)
    throw new J(T`The IGES file is larger than ${ll / 1048576} MiB.`);
  const t = Zw(e), n = t[0] ?? "";
  if (n[72] === "B" || n[72] === "C")
    throw new J(T("This IGES file uses the binary or compressed form; only the fixed 80-column ASCII form can be read."));
  const o = { S: [], G: [], D: [], P: [], T: [] };
  let s = "";
  for (const h of t) {
    if (h.length > 80 && h.slice(80).trim())
      throw new J(T("This is not an IGES file: its records are longer than 80 columns."));
    const d = h[72];
    if (!(d in o))
      throw new J(T("This is not an IGES file: a record has no section letter (S, G, D, P or T) in column 73."));
    if (s[s.length - 1] !== d) {
      if (s.includes(d))
        throw new J(T("This is not an IGES file: its sections are not in the order Start, Global, Directory, Parameter, Terminate."));
      s += d;
    }
    o[d].push(h);
  }
  if (!/^S?GDPT$/.test(s) && !/^S?GT$/.test(s))
    throw new J(s.includes("T") ? T("This is not an IGES file: its sections are not in the order Start, Global, Directory, Parameter, Terminate.") : T("The IGES file is incomplete: it has no Terminate section (was it cut short?)."));
  const r = o.T[0], i = [0, 1, 2, 3].map((h) => {
    const d = r.slice(h * 8, h * 8 + 8);
    return { letter: d[0], count: In(d.slice(1)) };
  });
  for (const { letter: h, count: d } of i)
    if (h in o && o[h].length !== d)
      throw new J(T`The IGES file is incomplete: its Terminate section counts ${d} ${h} records but the file has ${o[h].length} (was it cut short?).`);
  if (o.D.length % 2)
    throw new J(T("The IGES file is malformed: its Directory Entry section has an odd number of records."));
  const a = o.D.length / 2;
  if (a > fl)
    throw new J(T`The IGES file has ${a} entities; at most ${fl} can be read.`);
  const c = Jw(o.G.map((h) => h.slice(0, 72)).join("")), l = [];
  for (let h = 0; h < a; h++) {
    const d = o.D[2 * h], m = o.D[2 * h + 1], p = so(d, 8).trim().padStart(8, "0"), b = {
      de: 2 * h + 1,
      type: In(so(d, 0)),
      form: In(so(m, 4)),
      transform: In(so(d, 6)),
      color: In(so(m, 2)),
      blank: In(p.slice(0, 2)),
      subordinate: In(p.slice(2, 4)),
      use: In(p.slice(4, 6)),
      label: so(m, 7).trim(),
      subscript: In(so(m, 8)),
      parameterStart: In(so(d, 1)),
      parameterLines: In(so(m, 3))
    };
    if (![b.type, b.form, b.transform, b.color, b.parameterStart, b.parameterLines].every(Number.isFinite) || b.type < 0)
      throw new J(T`The IGES file is malformed: directory entry ${b.de} is not a valid entry.`);
    l.push({ ...b, subscript: Number.isFinite(b.subscript) ? b.subscript : 0 });
  }
  const u = o.P, f = /* @__PURE__ */ new Map();
  return {
    start: o.S.map((h) => h.slice(0, 72).trimEnd()).join(`
`).trim(),
    global: c,
    entities: l,
    entity(h) {
      if (!(!Number.isInteger(h) || h < 1 || h % 2 !== 1))
        return l[(h - 1) / 2];
    },
    parameters(h) {
      const d = f.get(h.de);
      if (d)
        return d;
      if (h.parameterStart < 1 || h.parameterLines < 1 || h.parameterStart - 1 + h.parameterLines > u.length)
        throw new J(T`The IGES file is malformed: the parameters of entity ${h.type} (directory entry ${h.de}) lie outside the Parameter Data section.`);
      let m = "";
      for (let y = h.parameterStart - 1; y < h.parameterStart - 1 + h.parameterLines; y++)
        m += u[y].slice(0, 64);
      const { parameters: p } = Gm(m, c.parameterDelimiter, c.recordDelimiter);
      if (_r(p[0]?.text ?? "") !== h.type)
        throw new J(T`The IGES file is malformed: directory entry ${h.de} names entity ${h.type} but its parameters start with ${p[0]?.text ?? ""}.`);
      const g = p.slice(1);
      return f.set(h.de, g), g;
    }
  };
}
function Jw(e) {
  let t = 0, n = ",", o = ";";
  const s = (d) => {
    if (e.startsWith("1H", t) || e.startsWith("1h", t)) {
      const m = e[t + 2];
      return t += 3, m;
    }
    return d;
  };
  if (n = s(","), e[t] !== n)
    throw new J(T("The IGES file is malformed: its Global section does not start with the parameter delimiter."));
  if (t++, o = s(";"), n === o)
    throw new J(T("The IGES file is malformed: its parameter and record delimiters are the same character."));
  if (e[t] !== n && e[t] !== o)
    throw new J(T("The IGES file is malformed: its Global section does not start with the parameter delimiter."));
  const r = e[t] === o ? [] : Gm(e.slice(t + 1), n, o, 64).parameters, i = (d) => r[d - 3], a = (d) => i(d)?.text ?? "", c = (d, m) => {
    const p = i(d);
    if (!p || !p.text)
      return m;
    const b = _r(p.text);
    return Number.isFinite(b) ? b : m;
  }, l = c(14, 1), u = a(15).trim().toUpperCase();
  let f = l === 3 ? Yw[u.replace(/[^A-Z]/g, "")] : qw[l];
  if (f === void 0)
    throw new J(l === 3 ? T`The IGES file's units (${u || "?"}) are not known.` : T`The IGES file's units flag ${l} is not defined.`);
  const h = c(13, 1);
  if (!(h > 0))
    throw new J(T("The IGES file is malformed: its model space scale is not positive."));
  return {
    parameterDelimiter: n,
    recordDelimiter: o,
    senderProductId: a(3),
    fileName: a(4),
    system: a(5),
    preprocessor: a(6),
    modelScale: h,
    unitsFlag: l,
    unitsName: u,
    unitMm: f,
    resolution: Math.abs(c(19, 0)),
    maxCoordinate: Math.abs(c(20, 0)),
    version: c(23, 0)
  };
}
const De = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Fe = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Ne = (e, t) => [e[0] * t, e[1] * t, e[2] * t], ze = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Je = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], _e = (e) => Math.hypot(e[0], e[1], e[2]), Ge = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), qe = (e) => {
  const t = _e(e);
  return t > 0 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 0];
};
function kr(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return qe(Je(e, t));
}
const _n = 2 * Math.PI, cc = { m: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] }, Qw = (e) => ({ m: [e, 0, 0, 0, e, 0, 0, 0, e], t: [0, 0, 0] }), Do = (e, t) => [e.m[0] * t[0] + e.m[1] * t[1] + e.m[2] * t[2], e.m[3] * t[0] + e.m[4] * t[1] + e.m[5] * t[2], e.m[6] * t[0] + e.m[7] * t[1] + e.m[8] * t[2]], Vt = (e, t) => De(Do(e, t), e.t);
function bi(e, t) {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 3; s++)
      n.push(e.m[3 * o] * t.m[s] + e.m[3 * o + 1] * t.m[3 + s] + e.m[3 * o + 2] * t.m[6 + s]);
  return { m: n, t: Vt(e, t.t) };
}
const lc = (e) => e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6]);
function Di(e) {
  const t = [0, 1, 2].map((s) => [e.m[s], e.m[3 + s], e.m[6 + s]]), n = _e(t[0]);
  return n > 0 && t.every((s) => Math.abs(_e(s) - n) <= 1e-9 * n) && Math.abs(ze(t[0], t[1])) <= 1e-9 * n * n && Math.abs(ze(t[0], t[2])) <= 1e-9 * n * n && Math.abs(ze(t[1], t[2])) <= 1e-9 * n * n ? n : null;
}
function da(e, t, n, o) {
  const s = t, r = n;
  if (o >= e[r])
    return r - 1;
  if (o <= e[s])
    return s;
  let i = s, a = r;
  for (; a - i > 1; ) {
    const c = i + a >> 1;
    o < e[c] ? a = c : i = c;
  }
  for (; i < r - 1 && e[i + 1] <= o; )
    i++;
  return i;
}
function ma(e, t, n, o) {
  const s = [1], r = [0], i = [0];
  for (let a = 1; a <= t; a++) {
    r[a] = o - e[n + 1 - a], i[a] = e[n + a] - o;
    let c = 0;
    for (let l = 0; l < a; l++) {
      const u = i[l + 1] + r[a - l], f = u !== 0 ? s[l] / u : 0;
      s[l] = c + i[l + 1] * f, c = r[a - l] * f;
    }
    s[a] = c;
  }
  return s;
}
function ex(e, t) {
  const n = e.poles.length, o = da(e.knots, e.degree, n, t), s = ma(e.knots, e.degree, o, t);
  let r = 0, i = 0, a = 0, c = 0;
  for (let l = 0; l <= e.degree; l++) {
    const u = o - e.degree + l, f = (e.weights ? e.weights[u] : 1) * s[l], h = e.poles[u];
    r += h[0] * f, i += h[1] * f, a += h[2] * f, c += f;
  }
  return [r / c, i / c, a / c];
}
function tx(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = da(e.knotsU, e.degreeU, o, t), i = da(e.knotsV, e.degreeV, s, n), a = ma(e.knotsU, e.degreeU, r, t), c = ma(e.knotsV, e.degreeV, i, n);
  let l = 0, u = 0, f = 0, h = 0;
  for (let d = 0; d <= e.degreeU; d++)
    for (let m = 0; m <= e.degreeV; m++) {
      const p = r - e.degreeU + d, b = i - e.degreeV + m, g = (e.weights ? e.weights[p][b] : 1) * a[d] * c[m], y = e.poles[p][b];
      l += y[0] * g, u += y[1] * g, f += y[2] * g, h += g;
    }
  return [l / h, u / h, f / h];
}
function yi(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = t === "u", i = r ? e.degreeU : e.degreeV, a = r ? e.knotsU : e.knotsV, l = da(a, i, r ? o : s, n), u = ma(a, i, l, n), f = r ? s : o, h = [], d = [];
  for (let p = 0; p < f; p++) {
    let b = 0, g = 0, y = 0, w = 0;
    for (let M = 0; M <= i; M++) {
      const x = l - i + M, [$, E] = r ? [x, p] : [p, x], v = (e.weights ? e.weights[$][E] : 1) * u[M], A = e.poles[$][E];
      b += A[0] * v, g += A[1] * v, y += A[2] * v, w += v;
    }
    h.push([b / w, g / w, y / w]), d.push(w);
  }
  const m = d.some((p) => Math.abs(p - d[0]) > 1e-12 * Math.abs(d[0]));
  return { degree: r ? e.degreeV : e.degreeU, knots: r ? [...e.knotsV] : [...e.knotsU], poles: h, weights: m ? d : null };
}
function Kt(e) {
  return e.kind === "line" ? [0, 1] : e.kind === "circle" ? [e.a0, e.a1] : [e.t0, e.t1];
}
function Ke(e, t) {
  if (e.kind === "line")
    return De(e.p, Ne(Fe(e.q, e.p), t));
  if (e.kind === "circle") {
    const n = Je(e.n, e.x);
    return De(e.c, De(Ne(e.x, e.r * Math.cos(t)), Ne(n, e.r * Math.sin(t))));
  }
  return ex(e, t);
}
function Xm(e) {
  if (e.kind === "line")
    return 3;
  if (e.kind === "circle")
    return Math.max(5, Math.ceil((e.a1 - e.a0) / _n * 48) + 1);
  const t = new Set(e.knots.filter((n) => n > e.t0 && n < e.t1)).size + 1;
  return Math.min(400, Math.max(9, t * Math.max(4, 2 * e.degree) + 1));
}
function Qo(e, t) {
  if (e.kind === "line")
    return { kind: "line", p: Vt(t, e.p), q: Vt(t, e.q) };
  if (e.kind === "nurbs")
    return { ...e, poles: e.poles.map((r) => Vt(t, r)) };
  const n = Di(t);
  if (n === null)
    return Qo(pa(e), t);
  const o = qe(Do(t, e.x)), s = qe(Do(t, Je(e.n, e.x)));
  return { kind: "circle", c: Vt(t, e.c), n: qe(Je(o, s)), x: o, r: e.r * n, a0: e.a0, a1: e.a1 };
}
function pa(e) {
  const t = e.a1 - e.a0, n = Math.max(1, Math.ceil(t / (Math.PI / 2) - 1e-9)), o = t / n, s = Math.cos(o / 2), r = Je(e.n, e.x), i = (u, f) => De(e.c, De(Ne(e.x, f * Math.cos(u)), Ne(r, f * Math.sin(u)))), a = [], c = [], l = [0, 0, 0];
  for (let u = 0; u < n; u++) {
    const f = e.a0 + u * o;
    u === 0 && (a.push(i(f, e.r)), c.push(1)), a.push(i(f + o / 2, e.r / s)), c.push(s), a.push(i(f + o, e.r)), c.push(1), u > 0 && l.push(u / n, u / n);
  }
  return l.push(1, 1, 1), { kind: "nurbs", degree: 2, knots: l, poles: a, weights: c, t0: 0, t1: 1 };
}
function Zu(e) {
  return e.kind === "nurbs" ? e : e.kind === "circle" ? pa(e) : { kind: "nurbs", degree: 1, knots: [0, 0, 1, 1], poles: [e.p, e.q], weights: null, t0: 0, t1: 1 };
}
const nx = (e, t, n, o) => {
  const s = Fe(e, t), r = Math.cos(o), i = Math.sin(o);
  return De(t, De(De(Ne(s, r), Ne(Je(n, s), i)), Ne(n, ze(n, s) * (1 - r))));
};
function Qt(e, t, n) {
  switch (e.kind) {
    case "plane":
      return De(e.o, De(Ne(e.x, t), Ne(Je(e.n, e.x), n)));
    case "cylinder": {
      const o = Je(e.z, e.x);
      return De(e.o, De(De(Ne(e.x, e.r * Math.cos(t)), Ne(o, e.r * Math.sin(t))), Ne(e.z, n)));
    }
    case "cone": {
      const o = Je(e.z, e.x), s = e.r + n * Math.tan(e.semiAngle);
      return De(e.o, De(De(Ne(e.x, s * Math.cos(t)), Ne(o, s * Math.sin(t))), Ne(e.z, n)));
    }
    case "sphere": {
      const o = Je(e.z, e.x), s = e.r * Math.cos(n);
      return De(e.o, De(De(Ne(e.x, s * Math.cos(t)), Ne(o, s * Math.sin(t))), Ne(e.z, e.r * Math.sin(n))));
    }
    case "torus": {
      const o = Je(e.z, e.x), s = e.major + e.minor * Math.cos(n);
      return De(e.o, De(De(Ne(e.x, s * Math.cos(t)), Ne(o, s * Math.sin(t))), Ne(e.z, e.minor * Math.sin(n))));
    }
    case "revolution":
      return nx(Ke(e.curve, n), e.p, e.d, t);
    case "extrusion":
      return De(Ke(e.curve, t), Ne(e.d, n));
    case "nurbs":
      return tx(e, t, n);
  }
}
function za(e) {
  switch (e.kind) {
    case "revolution": {
      const t = Kt(e.curve);
      return { u: [0, _n], v: t, periodU: _n, periodV: Ju(e.curve) ? t[1] - t[0] : 0 };
    }
    case "extrusion": {
      const t = Kt(e.curve);
      return { u: t, v: [0, 1], periodU: Ju(e.curve) ? t[1] - t[0] : 0, periodV: 0 };
    }
    case "nurbs": {
      const t = [e.knotsU[e.degreeU], e.knotsU[e.poles.length]], n = [e.knotsV[e.degreeV], e.knotsV[e.poles[0].length]], o = Math.max(1e-12, ...e.poles.flat().map((r) => Math.abs(r[0]) + Math.abs(r[1]) + Math.abs(r[2]))), s = (r) => [0, 0.25, 0.5, 0.75, 1].every((i) => {
        const a = r === "u" ? Qt(e, t[0], n[0] + i * (n[1] - n[0])) : Qt(e, t[0] + i * (t[1] - t[0]), n[0]), c = r === "u" ? Qt(e, t[1], n[0] + i * (n[1] - n[0])) : Qt(e, t[0] + i * (t[1] - t[0]), n[1]);
        return Ge(a, c) <= 1e-9 * o;
      });
      return { u: t, v: n, periodU: s("u") ? t[1] - t[0] : 0, periodV: s("v") ? n[1] - n[0] : 0 };
    }
    case "torus":
      return { u: [0, _n], v: [0, _n], periodU: _n, periodV: _n };
    case "sphere":
      return { u: [0, _n], v: [-Math.PI / 2, Math.PI / 2], periodU: _n, periodV: 0 };
    case "cylinder":
    case "cone":
      return { u: [0, _n], v: [-1, 1], periodU: _n, periodV: 0 };
    case "plane":
      return { u: [-1, 1], v: [-1, 1], periodU: 0, periodV: 0 };
  }
}
function Ju(e) {
  const [t, n] = Kt(e), o = Ke(e, t), s = Ke(e, n);
  return Ge(o, s) <= 1e-9 * Math.max(1, _e(o));
}
function Hm(e, t, n) {
  const o = za(e), s = 1e-6 * Math.max(1e-3, o.u[1] - o.u[0]), r = 1e-6 * Math.max(1e-3, o.v[1] - o.v[0]), i = Qt(e, t, n), a = (p) => e.kind === "nurbs" ? Math.min(o.u[1], Math.max(o.u[0], p)) : p, c = (p) => e.kind === "nurbs" ? Math.min(o.v[1], Math.max(o.v[0], p)) : p, l = a(t - s), u = a(t + s), f = c(n - r), h = c(n + r), d = Ne(Fe(Qt(e, u, n), Qt(e, l, n)), 1 / (u - l || 1)), m = Ne(Fe(Qt(e, t, h), Qt(e, t, f)), 1 / (h - f || 1));
  return { p: i, su: d, sv: m };
}
function ox(e, t) {
  switch (e.kind) {
    case "plane": {
      const n = Fe(t, e.o);
      return [ze(n, e.x), ze(n, Je(e.n, e.x))];
    }
    case "cylinder":
    case "cone": {
      const n = Fe(t, e.o), o = Je(e.z, e.x);
      return [Math.atan2(ze(n, o), ze(n, e.x)), ze(n, e.z)];
    }
    case "sphere": {
      const n = Fe(t, e.o), o = Je(e.z, e.x);
      return [Math.atan2(ze(n, o), ze(n, e.x)), Math.asin(Math.max(-1, Math.min(1, ze(n, e.z) / e.r)))];
    }
    case "torus": {
      const n = Fe(t, e.o), o = Je(e.z, e.x), s = ze(n, e.x), r = ze(n, o);
      return [Math.atan2(r, s), Math.atan2(ze(n, e.z), Math.hypot(s, r) - e.major)];
    }
    default:
      return null;
  }
}
function sx(e, t, n, o = 0) {
  const s = ox(e, t);
  if (s)
    return { u: s[0], v: s[1], gap: Ge(Qt(e, s[0], s[1]), t) };
  const r = za(e), i = (l, u) => {
    for (let f = 0; f < 40; f++) {
      const { p: h, su: d, sv: m } = Hm(e, l, u), p = Fe(h, t), b = ze(d, d), g = ze(d, m), y = ze(m, m), w = -ze(d, p), M = -ze(m, p), x = b * y - g * g;
      if (!(Math.abs(x) > 1e-300))
        break;
      let $ = (w * y - g * M) / x, E = (b * M - g * w) / x;
      const v = (r.u[1] - r.u[0]) / 2, A = (r.v[1] - r.v[0]) / 2;
      if (Math.abs($) > v && ($ = Math.sign($) * v), Math.abs(E) > A && (E = Math.sign(E) * A), l += $, u += E, e.kind === "nurbs") {
        if (r.periodU) {
          for (; l < r.u[0]; )
            l += r.periodU;
          for (; l > r.u[1]; )
            l -= r.periodU;
        } else
          l = Math.min(r.u[1], Math.max(r.u[0], l));
        if (r.periodV) {
          for (; u < r.v[0]; )
            u += r.periodV;
          for (; u > r.v[1]; )
            u -= r.periodV;
        } else
          u = Math.min(r.v[1], Math.max(r.v[0], u));
      }
      if (Math.abs($) < 1e-12 * (r.u[1] - r.u[0] + 1) && Math.abs(E) < 1e-12 * (r.v[1] - r.v[0] + 1))
        break;
    }
    return { u: l, v: u, gap: Ge(Qt(e, l, u), t) };
  };
  let a;
  if (n) {
    let [l, u] = n;
    if (e.kind === "nurbs") {
      if (r.periodU) {
        for (; l < r.u[0]; )
          l += r.periodU;
        for (; l > r.u[1]; )
          l -= r.periodU;
      } else
        l = Math.min(r.u[1], Math.max(r.u[0], l));
      if (r.periodV) {
        for (; u < r.v[0]; )
          u += r.periodV;
        for (; u > r.v[1]; )
          u -= r.periodV;
      } else
        u = Math.min(r.v[1], Math.max(r.v[0], u));
    }
    a = i(l, u);
  }
  const c = Math.max(1, _e(t));
  if (!a || a.gap > Math.max(o, 1e-7 * c)) {
    let u = [r.u[0], r.v[0]], f = 1 / 0;
    for (let d = 0; d <= 16; d++)
      for (let m = 0; m <= 16; m++) {
        const p = r.u[0] + (r.u[1] - r.u[0]) * d / 16, b = r.v[0] + (r.v[1] - r.v[0]) * m / 16, g = Ge(Qt(e, p, b), t);
        g < f && (f = g, u = [p, b]);
      }
    const h = i(u[0], u[1]);
    (!a || h.gap < a.gap) && (a = h);
  }
  return a;
}
function rx(e, t, n = 0) {
  const o = za(e), s = Math.max(1e-9, ...t.map((g) => Ge(g, t[0]))), r = [], i = [];
  let a, c = !1, l = !1, u = 0;
  for (const g of t) {
    const y = sx(e, g, a, n);
    u = Math.max(u, y.gap);
    const { su: w, sv: M } = Hm(e, y.u, y.v);
    if (_e(Je(w, M)) <= 1e-10 * Math.max(_e(w) * _e(M), 1e-300) || _e(w) < 1e-9 * s && o.periodU > 0 || _e(M) < 1e-9 * s && o.periodV > 0) {
      c = !0;
      continue;
    }
    let $ = y.u, E = y.v;
    a && (o.periodU && ($ += Math.round((a[0] - $) / o.periodU) * o.periodU), o.periodV && (E += Math.round((a[1] - E) / o.periodV) * o.periodV)), c && (r.length ? i.push(r.length) : l = !0), c = !1, r.push([$, E]), a = [$, E];
  }
  if (c && (l = !0), r.length < 3)
    return { kind: "closed", area: 0, gap: u };
  const f = r[r.length - 1][0] - r[0][0], h = r[r.length - 1][1] - r[0][1], d = o.periodU ? Math.round(f / o.periodU) : 0, m = o.periodV ? Math.round(h / o.periodV) : 0, p = i.length + (l ? 1 : 0);
  if ((d || m) && p === 1) {
    if (i.length)
      for (let g = i[0]; g < r.length; g++)
        r[g][0] -= d * o.periodU, r[g][1] -= m * o.periodV;
  } else {
    if (d && !m)
      return { kind: "wrap", along: "u", advance: Math.sign(d), across: r.reduce((g, y) => g + y[1], 0) / r.length, gap: u };
    if (m && !d)
      return { kind: "wrap", along: "v", advance: Math.sign(m), across: r.reduce((g, y) => g + y[0], 0) / r.length, gap: u };
  }
  let b = 0;
  for (let g = 0; g < r.length; g++) {
    const y = r[g], w = r[(g + 1) % r.length];
    b += y[0] * w[1] - w[0] * y[1];
  }
  return { kind: "closed", area: b / 2, gap: u };
}
function gt(e) {
  if (!Number.isFinite(e))
    throw new Error("non-finite number in STEP output");
  if (Object.is(e, -0) || e === 0)
    return "0.";
  let t = String(e).toUpperCase();
  if (!t.includes(".")) {
    const n = t.indexOf("E");
    t = n < 0 ? t + "." : t.slice(0, n) + "." + t.slice(n);
  }
  return t;
}
const fc = (e) => `'${e.replace(/[^\x20-\x7e]/g, "_").replace(/\\/g, "\\\\").replace(/'/g, "''")}'`, uc = (e) => e ? ".T." : ".F.";
function hc(e) {
  const t = [], n = [];
  for (const o of e)
    t.length && o === t[t.length - 1] ? n[n.length - 1]++ : (t.push(o), n.push(1));
  return { values: t, mults: n };
}
function ix(e, t) {
  const n = [];
  let o = 1;
  const s = (P) => {
    const _ = o++;
    return n.push(`#${_}=${P};`), _;
  }, r = (P) => `#${P}`, i = (P) => s(`CARTESIAN_POINT('',(${P.map(gt).join(",")}))`), a = (P) => {
    const _ = qe(P);
    return s(`DIRECTION('',(${_.map(gt).join(",")}))`);
  }, c = (P, _, F) => s(`AXIS2_PLACEMENT_3D('',${r(i(P))},${r(a(_))},${r(a(F))})`), l = s("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");
  s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,${r(l)})`);
  const u = s(`PRODUCT_CONTEXT('',${r(l)},'mechanical')`), f = s(`PRODUCT('iges','iges','',(${r(u)}))`);
  s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${r(f)}))`);
  const h = s(`PRODUCT_DEFINITION_FORMATION('','',${r(f)})`), d = s(`PRODUCT_DEFINITION_CONTEXT('part definition',${r(l)},'design')`), m = s(`PRODUCT_DEFINITION('design','',${r(h)},${r(d)})`), p = s(`PRODUCT_DEFINITION_SHAPE('','',${r(m)})`), b = s("(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))"), g = s("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))"), y = s("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())"), w = s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-7),${r(b)},'distance_accuracy_value','confusion accuracy')`), M = s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((${r(w)})) GLOBAL_UNIT_ASSIGNED_CONTEXT((${r(b)},${r(g)},${r(y)})) REPRESENTATION_CONTEXT('Context #1','3D Context with UNIT and UNCERTAINTY'))`), x = c([0, 0, 0], [0, 0, 1], [1, 0, 0]), $ = (P) => {
    if (P.kind === "line") {
      const z = [P.q[0] - P.p[0], P.q[1] - P.p[1], P.q[2] - P.p[2]], D = _e(z);
      return s(`LINE('',${r(i(P.p))},${r(s(`VECTOR('',${r(a(z))},${gt(D)})`))})`);
    }
    if (P.kind === "circle")
      return s(`CIRCLE('',${r(c(P.c, P.n, P.x))},${gt(P.r)})`);
    const _ = P.poles.map((z) => r(i(z))).join(","), { values: F, mults: O } = hc(P.knots);
    return P.weights ? s(`(BOUNDED_CURVE() B_SPLINE_CURVE(${P.degree},(${_}),.UNSPECIFIED.,.F.,.F.) B_SPLINE_CURVE_WITH_KNOTS((${O.join(",")}),(${F.map(gt).join(",")}),.UNSPECIFIED.) CURVE() GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_CURVE((${P.weights.map(gt).join(",")})) REPRESENTATION_ITEM(''))`) : s(`B_SPLINE_CURVE_WITH_KNOTS('',${P.degree},(${_}),.UNSPECIFIED.,.F.,.F.,(${O.join(",")}),(${F.map(gt).join(",")}),.UNSPECIFIED.)`);
  }, E = (P) => {
    switch (P.kind) {
      case "plane":
        return s(`PLANE('',${r(c(P.o, P.n, P.x))})`);
      case "cylinder":
        return s(`CYLINDRICAL_SURFACE('',${r(c(P.o, P.z, P.x))},${gt(P.r)})`);
      case "cone":
        return s(`CONICAL_SURFACE('',${r(c(P.o, P.z, P.x))},${gt(P.r)},${gt(P.semiAngle)})`);
      case "sphere":
        return s(`SPHERICAL_SURFACE('',${r(c(P.o, P.z, P.x))},${gt(P.r)})`);
      case "torus":
        return s(`TOROIDAL_SURFACE('',${r(c(P.o, P.z, P.x))},${gt(P.major)},${gt(P.minor)})`);
      case "revolution":
        return s(`SURFACE_OF_REVOLUTION('',${r($(P.curve))},${r(s(`AXIS1_PLACEMENT('',${r(i(P.p))},${r(a(P.d))})`))})`);
      case "extrusion":
        return s(`SURFACE_OF_LINEAR_EXTRUSION('',${r($(P.curve))},${r(s(`VECTOR('',${r(a(P.d))},${gt(_e(P.d))})`))})`);
      case "nurbs": {
        const _ = `(${P.poles.map((D) => `(${D.map((R) => r(i(R))).join(",")})`).join(",")})`, F = hc(P.knotsU), O = hc(P.knotsV), z = `(${F.mults.join(",")}),(${O.mults.join(",")}),(${F.values.map(gt).join(",")}),(${O.values.map(gt).join(",")})`;
        return P.weights ? s(`(BOUNDED_SURFACE() B_SPLINE_SURFACE(${P.degreeU},${P.degreeV},${_},.UNSPECIFIED.,.F.,.F.,.F.) B_SPLINE_SURFACE_WITH_KNOTS(${z},.UNSPECIFIED.) GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_SURFACE((${P.weights.map((D) => `(${D.map(gt).join(",")})`).join(",")})) REPRESENTATION_ITEM('') SURFACE())`) : s(`B_SPLINE_SURFACE_WITH_KNOTS('',${P.degreeU},${P.degreeV},${_},.UNSPECIFIED.,.F.,.F.,.F.,${z},.UNSPECIFIED.)`);
      }
    }
  }, v = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), S = (P) => {
    let _ = v.get(P);
    return _ === void 0 && (_ = s(`VERTEX_POINT('',${r(i(e.vertices[P].point))})`), v.set(P, _)), _;
  }, I = (P) => {
    let _ = A.get(P);
    if (_ === void 0) {
      const F = e.edges[P];
      _ = s(`EDGE_CURVE('',${r(S(F.start))},${r(S(F.end))},${r($(F.curve))},.T.)`), A.set(P, _);
    }
    return _;
  }, N = (P) => {
    const _ = P.faces.map((F) => {
      const O = E(F.surface), z = F.bounds.map((D) => {
        const R = D.edges.map((U) => s(`ORIENTED_EDGE('',*,*,${r(I(U.edge))},${uc(U.sense)})`)), L = s(`EDGE_LOOP('',(${R.map(r).join(",")}))`);
        return s(`${D.outer ? "FACE_OUTER_BOUND" : "FACE_BOUND"}('',${r(L)},${uc(D.orientation)})`);
      });
      return s(`ADVANCED_FACE('',(${z.map(r).join(",")}),${r(O)},${uc(F.sameSense)})`);
    });
    return s(`CLOSED_SHELL('',(${_.map(r).join(",")}))`);
  }, k = e.bodies.map((P) => {
    const _ = N(P.shell);
    if (!P.voids.length)
      return s(`MANIFOLD_SOLID_BREP(${fc(P.name)},${r(_)})`);
    const F = P.voids.map((O) => s(`ORIENTED_CLOSED_SHELL('',*,${r(N(O))},.F.)`));
    return s(`BREP_WITH_VOIDS(${fc(P.name)},${r(_)},(${F.map(r).join(",")}))`);
  }), C = s(`ADVANCED_BREP_SHAPE_REPRESENTATION('iges',(${[x, ...k].map(r).join(",")}),${r(M)})`);
  return s(`SHAPE_DEFINITION_REPRESENTATION(${r(p)},${r(C)})`), [
    "ISO-10303-21;",
    "HEADER;",
    "FILE_DESCRIPTION(('CrispCAD IGES import'),'2;1');",
    `FILE_NAME(${fc(t)},'',(''),(''),'CrispCAD IGES reader','','');`,
    "FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));",
    "ENDSEC;",
    "DATA;",
    ...n,
    "ENDSEC;",
    "END-ISO-10303-21;",
    ""
  ].join(`
`);
}
const es = 64, Li = 2e4, ul = 1e3, kn = 25e4, dc = 16, Qu = 64 * 1024 * 1024, Km = {
  0: "null entity",
  100: "circular arc",
  102: "composite curve",
  104: "conic arc",
  106: "copious data",
  108: "plane",
  110: "line",
  112: "parametric spline curve",
  114: "parametric spline surface",
  116: "point",
  118: "ruled surface",
  120: "surface of revolution",
  122: "tabulated cylinder",
  123: "direction",
  124: "transformation matrix",
  125: "flash",
  126: "rational B-spline curve",
  128: "rational B-spline surface",
  130: "offset curve",
  132: "connect point",
  134: "node",
  136: "finite element",
  138: "nodal displacement and rotation",
  140: "offset surface",
  141: "boundary",
  142: "curve on a parametric surface",
  143: "bounded surface",
  144: "trimmed surface",
  146: "nodal results",
  148: "element results",
  150: "block",
  152: "right angular wedge",
  154: "right circular cylinder",
  156: "right circular cone frustum",
  158: "sphere",
  160: "torus",
  162: "solid of revolution",
  164: "solid of linear extrusion",
  168: "ellipsoid",
  180: "boolean tree",
  182: "selected component",
  184: "solid assembly",
  186: "manifold solid B-rep object",
  190: "plane surface",
  192: "right circular cylindrical surface",
  194: "right circular conical surface",
  196: "spherical surface",
  198: "toroidal surface",
  202: "angular dimension",
  204: "curve dimension",
  206: "diameter dimension",
  208: "flag note",
  210: "general label",
  212: "general note",
  213: "new general note",
  214: "leader (arrow)",
  216: "linear dimension",
  218: "ordinate dimension",
  220: "point dimension",
  222: "radius dimension",
  228: "general symbol",
  230: "sectioned area",
  302: "associativity definition",
  304: "line font definition",
  306: "macro definition",
  308: "subfigure definition",
  310: "text font definition",
  312: "text display template",
  314: "color definition",
  316: "units data",
  320: "network subfigure definition",
  322: "attribute table definition",
  402: "associativity instance",
  404: "drawing",
  406: "property",
  408: "singular subfigure instance",
  410: "view",
  412: "rectangular array subfigure instance",
  414: "circular array subfigure instance",
  416: "external reference",
  418: "nodal load/constraint",
  420: "network subfigure instance",
  422: "attribute table instance",
  430: "solid instance",
  502: "vertex list",
  504: "edge list",
  508: "loop",
  510: "face",
  514: "shell"
}, ax = {
  0: "Null-Entität",
  100: "Kreisbogen",
  102: "zusammengesetzte Kurve",
  104: "Kegelschnittbogen",
  106: "Copious Data",
  108: "Ebene",
  110: "Linie",
  112: "parametrische Spline-Kurve",
  114: "parametrische Spline-Fläche",
  116: "Punkt",
  118: "Regelfläche",
  120: "Rotationsfläche",
  122: "tabellierter Zylinder",
  123: "Richtung",
  124: "Transformationsmatrix",
  125: "Flash",
  126: "rationale B-Spline-Kurve",
  128: "rationale B-Spline-Fläche",
  130: "Offsetkurve",
  132: "Verbindungspunkt",
  134: "Knoten",
  136: "finites Element",
  138: "Knotenverschiebung und -drehung",
  140: "Offsetfläche",
  141: "Rand",
  142: "Kurve auf einer parametrischen Fläche",
  143: "begrenzte Fläche",
  144: "getrimmte Fläche",
  146: "Knotenergebnisse",
  148: "Elementergebnisse",
  150: "Quader",
  152: "rechtwinkliger Keil",
  154: "gerader Kreiszylinder",
  156: "gerader Kreiskegelstumpf",
  158: "Kugel",
  160: "Torus",
  162: "Rotationskörper",
  164: "Extrusionskörper",
  168: "Ellipsoid",
  180: "boolescher Baum",
  182: "ausgewählte Komponente",
  184: "Körperbaugruppe",
  186: "B-Rep-Volumenkörper (Manifold Solid)",
  190: "ebene Fläche",
  192: "gerade Kreiszylinderfläche",
  194: "gerade Kreiskegelfläche",
  196: "Kugelfläche",
  198: "Torusfläche",
  202: "Winkelmaß",
  204: "Kurvenmaß",
  206: "Durchmessermaß",
  208: "Fahnennotiz",
  210: "allgemeine Beschriftung",
  212: "allgemeine Notiz",
  213: "neue allgemeine Notiz",
  214: "Hinweislinie (Pfeil)",
  216: "Längenmaß",
  218: "Ordinatenmaß",
  220: "Punktmaß",
  222: "Radiusmaß",
  228: "allgemeines Symbol",
  230: "Schnittfläche",
  302: "Assoziativitätsdefinition",
  304: "Linienartdefinition",
  306: "Makrodefinition",
  308: "Unterfigur-Definition",
  310: "Schriftdefinition",
  312: "Textanzeigevorlage",
  314: "Farbdefinition",
  316: "Einheitendaten",
  320: "Netzwerk-Unterfigur-Definition",
  322: "Attributtabellendefinition",
  402: "Assoziativitätsinstanz",
  404: "Zeichnung",
  406: "Eigenschaft",
  408: "einzelne Unterfigur-Instanz",
  410: "Ansicht",
  412: "rechteckige Unterfigur-Anordnung",
  414: "kreisförmige Unterfigur-Anordnung",
  416: "externer Verweis",
  418: "Knotenlast/-randbedingung",
  420: "Netzwerk-Unterfigur-Instanz",
  422: "Attributtabelleninstanz",
  430: "Körperinstanz",
  502: "Eckpunktliste",
  504: "Kantenliste",
  508: "Schleife",
  510: "Fläche",
  514: "Schale"
}, Wm = (e) => (C1() === "de" ? ax[e] : Km[e]) ?? T("unknown entity"), se = (e) => T`entity ${e.type} (${Wm(e.type)}) at directory entry ${e.de}`, cx = /* @__PURE__ */ new Set([100, 102, 104, 106, 110, 112, 116, 123, 126, 130, 142]), lx = /* @__PURE__ */ new Set([108, 114, 118, 120, 122, 128, 143, 144, 190, 192, 194, 196, 198]), fx = { 1: "#000000", 2: "#ff0000", 3: "#00ff00", 4: "#0000ff", 5: "#ffff00", 6: "#ff00ff", 7: "#00ffff", 8: "#ffffff" }, jt = (e, t) => {
  const [n, o] = Kt(e.curve);
  return Ke(e.curve, e.reversed ? o + (n - o) * t : n + (o - n) * t);
}, hl = (e) => ({ curve: e.curve, reversed: !e.reversed });
function qm(e, t) {
  const n = Vm(e);
  return new ux(n, t).run();
}
class ux {
  constructor(t, n) {
    we(this, "file");
    we(this, "fileName");
    we(this, "unit");
    we(this, "used", /* @__PURE__ */ new Set());
    we(this, "matrices", /* @__PURE__ */ new Map());
    we(this, "instances", 0);
    we(this, "notes", []);
    this.file = t, this.fileName = n, this.unit = Qw(t.global.unitMm / t.global.modelScale);
  }
  // ------------------------------------------------------------ parameters
  params(t) {
    return this.file.parameters(t);
  }
  num(t, n, o, s) {
    const r = n[o];
    if (!r || r.text === "") {
      if (s !== void 0)
        return s;
      throw new J(T`The IGES file is malformed: ${se(t)} is missing parameter ${o + 1}.`);
    }
    const i = _r(r.text);
    if (!Number.isFinite(i) || r.string)
      throw new J(T`The IGES file is malformed: parameter ${o + 1} of ${se(t)} is not a number.`);
    return i;
  }
  int(t, n, o, s) {
    const r = this.num(t, n, o, s);
    if (!Number.isInteger(r))
      throw new J(T`The IGES file is malformed: parameter ${o + 1} of ${se(t)} is not an integer.`);
    return r;
  }
  count(t, n, o, s) {
    const r = this.int(t, n, o);
    if (r < 0 || r > s)
      throw new J(T`The IGES file is malformed: parameter ${o + 1} of ${se(t)} is out of range.`);
    return r;
  }
  ref(t, n, o) {
    const s = Math.abs(this.int(t, n, o)), r = this.file.entity(s);
    if (!r)
      throw new J(T`The IGES file is malformed: ${se(t)} points to directory entry ${s}, which does not exist.`);
    return r;
  }
  point(t, n, o) {
    return [this.num(t, n, o), this.num(t, n, o + 1), this.num(t, n, o + 2)];
  }
  unsupported(t, n) {
    throw new J(T`${se(t)}: ${n}`, "unsupported");
  }
  // ------------------------------------------------------------ placement
  /** The entity's own transformation (its 124 chain), definition space → parent space. */
  matrix(t, n = 0) {
    if (!t.transform)
      return cc;
    const o = this.matrices.get(t.de);
    if (o)
      return o;
    if (n > dc)
      throw new J(T`The IGES file is malformed: the transformation matrices of ${se(t)} are nested too deep or form a cycle.`);
    const s = this.file.entity(t.transform);
    if (!s || s.type !== 124)
      throw new J(T`The IGES file is malformed: ${se(t)} names directory entry ${t.transform} as its transformation, which is not a transformation matrix (124).`);
    this.used.add(s.de);
    const r = this.params(s), i = Array.from({ length: 12 }, (l, u) => this.num(s, r, u)), a = { m: [i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t: [i[3], i[7], i[11]] };
    if (!a.m.every(Number.isFinite) || Math.abs(a.m[0] * (a.m[4] * a.m[8] - a.m[5] * a.m[7]) - a.m[1] * (a.m[3] * a.m[8] - a.m[5] * a.m[6]) + a.m[2] * (a.m[3] * a.m[7] - a.m[4] * a.m[6])) < 1e-12)
      throw new J(T`${se(s)} is singular, so the geometry it places cannot be read.`, "unsupported");
    const c = bi(this.matrix(s, n + 1), a);
    return this.matrices.set(t.de, c), c;
  }
  place(t, n) {
    return this.used.add(n.de), bi(t, this.matrix(n));
  }
  // ------------------------------------------------------------ curves
  /** The curve entity as segments in parent space, in the order and direction it runs. */
  curve(t, n, o = 0) {
    if (o > dc)
      throw new J(T`The IGES file is malformed: composite curves are nested too deep or form a cycle at ${se(t)}.`);
    const s = this.place(n, t), r = this.params(t);
    switch (t.type) {
      case 110:
        return t.form !== 0 && this.unsupported(t, T("an unbounded line cannot bound a face.")), [{ curve: { kind: "line", p: Vt(s, this.point(t, r, 0)), q: Vt(s, this.point(t, r, 3)) }, reversed: !1 }];
      case 100: {
        const i = this.num(t, r, 0), a = [this.num(t, r, 1), this.num(t, r, 2), i], c = [this.num(t, r, 3), this.num(t, r, 4), i], l = [this.num(t, r, 5), this.num(t, r, 6), i], u = Ge(a, c);
        if (!(u > 0))
          throw new J(T`The IGES file is malformed: ${se(t)} has zero radius.`);
        const f = qe(Fe(c, a)), h = Je([0, 0, 1], f), d = Fe(l, a);
        let m = Math.atan2(ze(d, h), ze(d, f));
        return m <= 1e-12 && (m += 2 * Math.PI), [{ curve: Qo({ kind: "circle", c: a, n: [0, 0, 1], x: f, r: u, a0: 0, a1: m }, s), reversed: !1 }];
      }
      case 104:
        return [{ curve: Qo(this.conicArc(t, r), s), reversed: !1 }];
      case 112:
        return [{ curve: Qo(this.parametricSplineCurve(t, r), s), reversed: !1 }];
      case 126:
        return [{ curve: Qo(this.bsplineCurve(t, r), s), reversed: !1 }];
      case 102: {
        const i = this.count(t, r, 0, 1e5), a = [];
        for (let c = 0; c < i; c++)
          a.push(...this.curve(this.ref(t, r, 1 + c), s, o + 1));
        return a;
      }
      case 106: {
        const i = this.int(t, r, 0), a = this.count(t, r, 1, 1e6);
        [11, 12, 13, 63].includes(t.form) || this.unsupported(t, T("copious data that is a set of points, not a polyline, cannot bound a face."));
        const c = [];
        if (i === 1) {
          const u = this.num(t, r, 2);
          for (let f = 0; f < a; f++)
            c.push([this.num(t, r, 3 + 2 * f), this.num(t, r, 4 + 2 * f), u]);
        } else if (i === 2)
          for (let u = 0; u < a; u++)
            c.push(this.point(t, r, 2 + 3 * u));
        else if (i === 3)
          for (let u = 0; u < a; u++)
            c.push(this.point(t, r, 2 + 6 * u));
        else
          throw new J(T`The IGES file is malformed: ${se(t)} has an unknown interpretation flag.`);
        t.form === 63 && c.length > 1 && Ge(c[0], c[c.length - 1]) > 0 && c.push(c[0]);
        const l = [];
        for (let u = 0; u + 1 < c.length; u++)
          Ge(c[u], c[u + 1]) > 0 && l.push({ curve: { kind: "line", p: Vt(s, c[u]), q: Vt(s, c[u + 1]) }, reversed: !1 });
        return l;
      }
      case 142:
        return this.int(t, r, 3, 0) || this.unsupported(t, T("the curve on a surface has no model-space curve.")), this.curve(this.ref(t, r, 3), s, o + 1);
      default:
        return this.unsupported(t, T("this curve type is not supported."));
    }
  }
  bsplineCurve(t, n) {
    const o = this.int(t, n, 0), s = this.int(t, n, 1);
    if (o < 1 || s < 1 || s > 25 || o + 1 > kn || s > o)
      throw new J(o + 1 > kn ? T`${se(t)} has more than ${kn} control points.` : T`The IGES file is malformed: ${se(t)} has an invalid degree or control point count.`, o + 1 > kn ? "unsupported" : "invalid-input");
    const r = this.int(t, n, 4, 0) === 1;
    let i = 6;
    const a = [];
    for (let d = 0; d < o + s + 2; d++)
      a.push(this.num(t, n, i++));
    const c = [];
    for (let d = 0; d <= o; d++)
      c.push(this.num(t, n, i++));
    const l = [];
    for (let d = 0; d <= o; d++)
      l.push(this.point(t, n, i)), i += 3;
    const u = this.num(t, n, i), f = this.num(t, n, i + 1);
    if (this.checkKnots(t, a), c.some((d) => !(d > 0)))
      throw new J(T`The IGES file is malformed: ${se(t)} has a weight that is not positive.`);
    if (!(f > u) || u < a[s] - 1e-9 * Math.abs(a[s] || 1) || f > a[o + 1] + 1e-9 * Math.abs(a[o + 1] || 1))
      throw new J(T`The IGES file is malformed: ${se(t)} has a parameter range outside its knots.`);
    const h = !r && c.some((d) => Math.abs(d - c[0]) > 1e-12 * c[0]);
    return { kind: "nurbs", degree: s, knots: a, poles: l, weights: h ? c : null, t0: Math.max(u, a[s]), t1: Math.min(f, a[o + 1]) };
  }
  /** Entity 104 (conic arc): A x² + B xy + C y² + D x + E y + F = 0 in z = ZT from (X1,Y1) to (X2,Y2),
   * converted exactly to a rational quadratic NURBS curve (clean-room IGES 5.3 analytic conic math). */
  conicArc(t, n) {
    const o = this.num(t, n, 0), s = this.num(t, n, 1), r = this.num(t, n, 2), i = this.num(t, n, 3), a = this.num(t, n, 4), c = this.num(t, n, 5), l = this.num(t, n, 6), u = this.num(t, n, 7), f = this.num(t, n, 8), h = this.num(t, n, 9), d = this.num(t, n, 10), m = s * s - 4 * o * r, p = Math.max(Math.abs(o), Math.abs(s), Math.abs(r), 1);
    if (t.form === 1 || t.form === 0 && m < -1e-12 * p * p) {
      const ie = Math.abs(s) > 1e-14 || Math.abs(o - r) > 1e-14 ? 0.5 * Math.atan2(s, o - r) : 0, G = Math.cos(ie), H = Math.sin(ie), te = o * G * G + s * G * H + r * H * H, Q = o * H * H - s * G * H + r * G * G, ae = i * G + a * H, be = -i * H + a * G;
      if (Math.abs(te) < 1e-14 || Math.abs(Q) < 1e-14 || te * Q <= 0)
        throw new J(T`The IGES file is malformed: ${se(t)} is a degenerate ellipse.`);
      const Te = -ae / (2 * te), Ye = -be / (2 * Q), Ve = c - te * Te * Te - Q * Ye * Ye, ee = -Ve / te, ne = -Ve / Q;
      if (!(ee > 0 && ne > 0))
        throw new J(T`The IGES file is malformed: ${se(t)} has non-positive ellipse axes.`);
      const ye = Math.sqrt(ee), he = Math.sqrt(ne), Ie = (an, Xo) => [an * G + Xo * H - Te, -an * H + Xo * G - Ye], je = (an, Xo) => {
        const ni = an + Te, sr = Xo + Ye;
        return [ni * G - sr * H, ni * H + sr * G, l];
      }, [ue, tt] = Ie(u, f), [me, vt] = Ie(h, d), Nt = Math.atan2(tt / he, ue / ye);
      let pt = Math.atan2(vt / he, me / ye) - Nt;
      pt <= 1e-12 && (pt += 2 * Math.PI);
      const nt = Math.max(1, Math.ceil(pt / (Math.PI / 2))), Y = pt / nt, re = Math.cos(Y / 2), Le = [], $o = [], or = [0, 0, 0], ti = (an) => je(ye * Math.cos(an), he * Math.sin(an));
      Le.push(ti(Nt)), $o.push(1);
      for (let an = 0; an < nt; an++) {
        const Xo = Nt + an * Y, ni = Xo + Y, sr = Xo + Y / 2;
        Le.push(je(ye * Math.cos(sr) / re, he * Math.sin(sr) / re), ti(ni)), $o.push(re, 1);
        const Da = (an + 1) / nt;
        or.push(Da, Da), an === nt - 1 && or.push(Da);
      }
      return { kind: "nurbs", degree: 2, knots: or, poles: Le, weights: $o, t0: 0, t1: 1 };
    }
    const b = (ie, G) => [2 * o * ie + s * G + i, s * ie + 2 * r * G + a], g = b(u, f), y = b(h, d), w = -g[1], M = g[0], x = -y[1], $ = y[0], E = w * $ - M * x;
    if (Math.abs(E) < 1e-14)
      throw new J(T`The IGES file is malformed: ${se(t)} has parallel endpoint tangents.`);
    const v = h - u, A = d - f, S = (v * $ - A * x) / E, I = u + S * w, N = f + S * M, k = [u, f, l], C = [I, N, l], P = [h, d, l];
    if (t.form === 3 || t.form === 0 && Math.abs(m) <= 1e-12 * p * p)
      return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [k, C, P], weights: null, t0: 0, t1: 1 };
    const _ = (u + h) / 2, F = (f + d) / 2, O = I - _, z = N - F, D = o * O * O + s * O * z + r * z * z, R = 2 * o * _ * O + s * (_ * z + F * O) + 2 * r * F * z + i * O + a * z, L = o * _ * _ + s * _ * F + r * F * F + i * _ + a * F + c, U = R * R - 4 * D * L;
    if (!(U >= 0) || Math.abs(D) < 1e-14)
      throw new J(T`The IGES file is malformed: ${se(t)} is a degenerate hyperbola.`);
    const j = Math.sqrt(U), X = (-R + j) / (2 * D), K = (-R - j) / (2 * D), W = [X, K].find((ie) => ie > 1e-9 && ie < 1 - 1e-9);
    if (W === void 0)
      throw new J(T`The IGES file is malformed: ${se(t)} has endpoints on different hyperbola branches.`);
    const oe = W / (1 - W);
    return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [k, C, P], weights: [1, oe, 1], t0: 0, t1: 1 };
  }
  /** Entity 112 (parametric spline curve): piecewise cubic polynomials converted exactly to degree-3 NURBS. */
  parametricSplineCurve(t, n) {
    const o = this.count(t, n, 3, 1e5);
    if (3 * o + 1 > kn)
      throw new J(T`${se(t)} has more than ${kn} control points.`, "unsupported");
    const s = [];
    for (let c = 0; c <= o; c++)
      s.push(this.num(t, n, 4 + c));
    for (let c = 1; c <= o; c++)
      if (!(s[c] > s[c - 1]))
        throw new J(T`The IGES file is malformed: the breakpoints of ${se(t)} must strictly increase.`);
    const r = [], i = [s[0], s[0], s[0], s[0]];
    let a = 5 + o;
    for (let c = 0; c < o; c++) {
      const l = s[c + 1] - s[c], u = l * l, f = u * l, h = this.num(t, n, a++), d = this.num(t, n, a++), m = this.num(t, n, a++), p = this.num(t, n, a++), b = this.num(t, n, a++), g = this.num(t, n, a++), y = this.num(t, n, a++), w = this.num(t, n, a++), M = this.num(t, n, a++), x = this.num(t, n, a++), $ = this.num(t, n, a++), E = this.num(t, n, a++), v = [h, b, M], A = [h + d * l / 3, b + g * l / 3, M + x * l / 3], S = [h + 2 * d * l / 3 + m * u / 3, b + 2 * g * l / 3 + y * u / 3, M + 2 * x * l / 3 + $ * u / 3], I = [h + d * l + m * u + p * f, b + g * l + y * u + w * f, M + x * l + $ * u + E * f];
      c === 0 && r.push(v), r.push(A, S, I), i.push(s[c + 1], s[c + 1], s[c + 1]), c === o - 1 && i.push(s[c + 1]);
    }
    return { kind: "nurbs", degree: 3, knots: i, poles: r, weights: null, t0: s[0], t1: s[o] };
  }
  /** Entity 114 (parametric spline surface): piecewise bicubic polynomials converted exactly to degree-(3,3) NURBS. */
  parametricSplineSurface(t, n, o) {
    const s = this.count(t, n, 2, 1e4), r = this.count(t, n, 3, 1e4);
    if ((3 * s + 1) * (3 * r + 1) > kn)
      throw new J(T`${se(t)} has more than ${kn} control points.`, "unsupported");
    const i = [], a = [];
    let c = 4;
    for (let w = 0; w <= s; w++)
      i.push(this.num(t, n, c++));
    for (let w = 0; w <= r; w++)
      a.push(this.num(t, n, c++));
    for (let w = 1; w <= s; w++)
      if (!(i[w] > i[w - 1]))
        throw new J(T`The IGES file is malformed: the U breakpoints of ${se(t)} must strictly increase.`);
    for (let w = 1; w <= r; w++)
      if (!(a[w] > a[w - 1]))
        throw new J(T`The IGES file is malformed: the V breakpoints of ${se(t)} must strictly increase.`);
    const l = [[1, 0, 0, 0], [1, 1 / 3, 0, 0], [1, 2 / 3, 1 / 3, 0], [1, 1, 1, 1]], u = Array.from({ length: 3 * s + 1 }, () => Array.from({ length: 3 * r + 1 }, () => [0, 0, 0])), f = c;
    for (let w = 0; w < s; w++) {
      const M = i[w + 1] - i[w], x = [1, M, M * M, M * M * M];
      for (let $ = 0; $ < r; $++) {
        const E = a[$ + 1] - a[$], v = [1, E, E * E, E * E * E], A = f + (w * (r + 1) + $) * 48, S = (C) => {
          const P = A + C * 16, _ = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let O = 0; O < 4; O++)
            for (let z = 0; z < 4; z++)
              _[z][O] = this.num(t, n, P + O * 4 + z) * x[z] * v[O];
          const F = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let O = 0; O < 4; O++)
            for (let z = 0; z < 4; z++) {
              let D = 0;
              for (let R = 0; R < 4; R++)
                for (let L = 0; L < 4; L++)
                  D += l[O][R] * _[R][L] * l[z][L];
              F[O][z] = D;
            }
          return F;
        }, I = S(0), N = S(1), k = S(2);
        for (let C = 0; C < 4; C++)
          for (let P = 0; P < 4; P++)
            u[w * 3 + C][$ * 3 + P] = Vt(o, [I[C][P], N[C][P], k[C][P]]);
      }
    }
    const h = [i[0], i[0], i[0], i[0]], d = [a[0], a[0], a[0], a[0]];
    for (let w = 1; w <= s; w++)
      h.push(i[w], i[w], i[w]), w === s && h.push(i[w]);
    for (let w = 1; w <= r; w++)
      d.push(a[w], a[w], a[w]), w === r && d.push(a[w]);
    const m = { kind: "nurbs", degreeU: 3, degreeV: 3, knotsU: h, knotsV: d, poles: u, weights: null }, p = i[0], b = i[s], g = a[0], y = a[r];
    return { surface: m, boundary: () => {
      const w = (M, x, $, E) => ({ curve: { kind: "nurbs", ...yi(m, M, x), t0: Math.min($, E), t1: Math.max($, E) }, reversed: $ > E });
      return [w("v", g, p, b), w("u", b, g, y), w("v", y, b, p), w("u", p, y, g)];
    } };
  }
  checkKnots(t, n) {
    for (let o = 1; o < n.length; o++)
      if (!(n[o] >= n[o - 1]))
        throw new J(T`The IGES file is malformed: the knots of ${se(t)} decrease.`);
  }
  /** The one curve a surface is built from; `refusal` says which one is composite. */
  single(t, n, o) {
    n.length !== 1 && this.unsupported(t, o);
    const s = n[0];
    return s.reversed ? dl(s.curve) : s.curve;
  }
  // ------------------------------------------------------------ surfaces
  /** The surface entity in parent space, and its natural boundary (when it has one). */
  surface(t, n) {
    const o = this.place(n, t), s = this.params(t);
    switch (t.type) {
      case 128: {
        const r = this.int(t, s, 0), i = this.int(t, s, 1), a = this.int(t, s, 2), c = this.int(t, s, 3);
        if (r < 1 || i < 1 || a < 1 || c < 1 || a > 25 || c > 25 || a > r || c > i)
          throw new J(T`The IGES file is malformed: ${se(t)} has an invalid degree or control point count.`);
        if ((r + 1) * (i + 1) > kn)
          throw new J(T`${se(t)} has more than ${kn} control points.`, "unsupported");
        const l = this.int(t, s, 6, 0) === 1;
        let u = 9;
        const f = [], h = [];
        for (let A = 0; A < r + a + 2; A++)
          f.push(this.num(t, s, u++));
        for (let A = 0; A < i + c + 2; A++)
          h.push(this.num(t, s, u++));
        this.checkKnots(t, f), this.checkKnots(t, h);
        const d = Array.from({ length: r + 1 }, () => []), m = Array.from({ length: r + 1 }, () => []);
        for (let A = 0; A <= i; A++)
          for (let S = 0; S <= r; S++)
            d[S][A] = this.num(t, s, u++);
        for (let A = 0; A <= i; A++)
          for (let S = 0; S <= r; S++)
            m[S][A] = Vt(o, this.point(t, s, u)), u += 3;
        if (d.flat().some((A) => !(A > 0)))
          throw new J(T`The IGES file is malformed: ${se(t)} has a weight that is not positive.`);
        const p = this.num(t, s, u, f[a]), b = this.num(t, s, u + 1, f[r + 1]), g = this.num(t, s, u + 2, h[c]), y = this.num(t, s, u + 3, h[i + 1]), w = !l && d.flat().some((A) => Math.abs(A - d[0][0]) > 1e-12 * d[0][0]), M = { kind: "nurbs", degreeU: a, degreeV: c, knotsU: f, knotsV: h, poles: m, weights: w ? d : null }, x = Math.max(p, f[a]), $ = Math.min(b, f[r + 1]), E = Math.max(g, h[c]), v = Math.min(y, h[i + 1]);
        if (!($ > x && v > E))
          throw new J(T`The IGES file is malformed: ${se(t)} has an empty parameter range.`);
        return { surface: M, boundary: () => {
          const A = (S, I, N, k) => ({ curve: { kind: "nurbs", ...yi(M, S, I), t0: Math.min(N, k), t1: Math.max(N, k) }, reversed: N > k });
          return [A("v", E, x, $), A("u", $, E, v), A("v", v, $, x), A("u", x, v, E)];
        } };
      }
      case 108: {
        const r = [this.num(t, s, 0), this.num(t, s, 1), this.num(t, s, 2)], i = this.num(t, s, 3), a = _e(r);
        if (!(a > 0))
          throw new J(T`The IGES file is malformed: ${se(t)} has no normal.`);
        const c = qe(r), l = Ne(c, i / a), u = kr(c), f = Je(c, u), h = Ym(Vt(o, l), Do(o, u), Do(o, f)), d = t.form === 1 ? () => (this.int(t, s, 4, 0) || this.unsupported(t, T("the bounded plane has no boundary curve.")), this.curve(this.ref(t, s, 4), o)) : null;
        return { surface: h, boundary: d };
      }
      case 190:
      case 192:
      case 194:
      case 196:
      case 198:
        return { surface: this.analytic(t, s, o), boundary: null };
      case 114:
        return this.parametricSplineSurface(t, s, o);
      case 118:
        return this.ruled(t, s, o);
      case 120:
        return this.revolution(t, s, o);
      case 122: {
        const r = this.single(t, this.curve(this.ref(t, s, 0), o), T("its directrix is a composite curve; only a single line, arc or B-spline curve is supported there.")), [i] = Kt(r), a = Ke(r, i), c = Vt(o, this.point(t, s, 1)), l = Fe(c, a);
        if (!(_e(l) > 0))
          throw new J(T`The IGES file is malformed: ${se(t)} has a zero-length generatrix.`);
        return { surface: yx(r, l), boundary: () => {
          const u = Qo(r, { m: cc.m, t: l }), [f, h] = Kt(r), d = Ke(r, f), m = Ke(r, h);
          return [{ curve: r, reversed: !1 }, { curve: { kind: "line", p: m, q: De(m, l) }, reversed: !1 }, { curve: u, reversed: !0 }, { curve: { kind: "line", p: d, q: De(d, l) }, reversed: !0 }];
        } };
      }
      default:
        return this.unsupported(t, T("this surface type is not supported."));
    }
  }
  /** 190–198: the analytic surfaces a B-rep face may lie on (unbounded). */
  analytic(t, n, o) {
    const s = (c) => {
      const l = this.ref(t, n, c);
      if (l.type !== 116)
        throw new J(T`The IGES file is malformed: ${se(t)} needs a point (116) as parameter ${c + 1}.`);
      return Vt(this.place(o, l), this.point(l, this.params(l), 0));
    }, r = (c) => {
      const l = this.ref(t, n, c);
      if (l.type !== 123)
        throw new J(T`The IGES file is malformed: ${se(t)} needs a direction (123) as parameter ${c + 1}.`);
      const u = qe(Do(this.place(o, l), this.point(l, this.params(l), 0)));
      if (!(_e(u) > 0))
        throw new J(T`The IGES file is malformed: ${se(t)} has a zero direction.`);
      return u;
    }, i = (c, l) => {
      if (!(t.form === 1 && this.int(t, n, l, 0) !== 0))
        return kr(c);
      const f = r(l);
      return qe(Fe(f, Ne(c, ze(f, c))));
    }, a = gx(o);
    switch (t.type) {
      case 190: {
        const c = s(0), l = r(1), u = i(l, 2);
        return { kind: "plane", o: c, n: l, x: u };
      }
      case 192: {
        const c = s(0), l = r(1), u = this.num(t, n, 2) * a;
        return { kind: "cylinder", o: c, z: l, x: i(l, 3), r: u };
      }
      case 194: {
        const c = s(0), l = r(1), u = this.num(t, n, 2) * a, f = this.num(t, n, 3) * Math.PI / 180;
        if (!(f > 0 && f < Math.PI / 2))
          throw new J(T`The IGES file is malformed: ${se(t)} has a semi-angle outside 0°–90°.`);
        return { kind: "cone", o: c, z: l, x: i(l, 4), r: u, semiAngle: f };
      }
      case 196: {
        const c = s(0), l = this.num(t, n, 1) * a, u = t.form === 1 ? r(2) : qe(Do(o, [0, 0, 1]));
        return { kind: "sphere", o: c, z: u, x: t.form === 1 ? i(u, 3) : kr(u), r: l };
      }
      default: {
        const c = s(0), l = r(1), u = this.num(t, n, 2) * a, f = this.num(t, n, 3) * a;
        return { kind: "torus", o: c, z: l, x: i(l, 4), major: u, minor: f };
      }
    }
  }
  ruled(t, n, o) {
    let s = this.single(t, this.curve(this.ref(t, n, 0), o), T("its first curve is a composite curve; only a single line, arc or B-spline curve is supported there.")), r = this.single(t, this.curve(this.ref(t, n, 1), o), T("its second curve is a composite curve; only a single line, arc or B-spline curve is supported there."));
    this.int(t, n, 2, 0) === 1 && (r = dl(r));
    const i = this.int(t, n, 3, 0);
    let a, c;
    if (s.kind === "line" && r.kind === "line")
      a = Zu(s), c = Zu(r);
    else if (s.kind === "circle" && r.kind === "circle" && Math.abs(s.a1 - s.a0 - (r.a1 - r.a0)) < 1e-9)
      a = pa(s), c = pa(r);
    else if (s.kind === "nurbs" && r.kind === "nurbs")
      a = nh(s), c = nh(r), (a.degree !== c.degree || a.knots.length !== c.knots.length || a.knots.some((f, h) => Math.abs(f - c.knots[h]) > 1e-9)) && this.unsupported(t, T("its two B-spline curves have different degrees or knots; only compatible curves can be ruled exactly.")), i !== 1 && this.notes.push(T`${se(t)}: ruled by equal parameter (the file asks for equal arc length).`);
    else
      return this.unsupported(t, T("it rules curves of different kinds (or arcs of different sweep); only two lines, two arcs of equal sweep or two compatible B-spline curves can be ruled exactly."));
    const l = a.weights || c.weights ? a.poles.map((f, h) => [a.weights?.[h] ?? 1, c.weights?.[h] ?? 1]) : null;
    return { surface: { kind: "nurbs", degreeU: a.degree, degreeV: 1, knotsU: [...a.knots], knotsV: [0, 0, 1, 1], poles: a.poles.map((f, h) => [f, c.poles[h]]), weights: l }, boundary: () => {
      const [, f] = Kt(s), [h] = Kt(s), [d, m] = Kt(r), p = [{ curve: s, reversed: !1 }], b = { curve: { kind: "line", p: Ke(s, f), q: Ke(r, m) }, reversed: !1 }, g = { curve: { kind: "line", p: Ke(s, h), q: Ke(r, d) }, reversed: !0 };
      return p.push(b, { curve: r, reversed: !0 }, g), p;
    } };
  }
  revolution(t, n, o) {
    const s = this.ref(t, n, 0);
    if (s.type !== 110)
      throw new J(T`The IGES file is malformed: the axis of ${se(t)} is not a line (110).`);
    const r = this.single(t, this.curve(s, o), T("its axis is a composite curve; only a single line is supported there."));
    if (r.kind !== "line")
      throw new J(T`The IGES file is malformed: the axis of ${se(t)} is not a line (110).`);
    const i = this.single(t, this.curve(this.ref(t, n, 1), o), T("its generatrix is a composite curve; only a single line, arc or B-spline curve is supported there.")), a = this.num(t, n, 2, 0), c = this.num(t, n, 3, 2 * Math.PI);
    if (!(c > a) || c - a > 2 * Math.PI + 1e-9)
      throw new J(T`The IGES file is malformed: ${se(t)} has invalid start and end angles.`);
    const l = r.p, u = qe(Fe(r.q, r.p));
    if (!(_e(Fe(r.q, r.p)) > 0))
      throw new J(T`The IGES file is malformed: the axis of ${se(t)} has zero length.`);
    return { surface: bx(l, u, i), boundary: () => {
      const [h, d] = Kt(i), m = Ke(i, h), p = Ke(i, d), b = (x) => Qo(i, px(l, u, x)), g = (x) => {
        const $ = De(l, Ne(u, ze(Fe(x, l), u))), E = Ge(x, $);
        if (E <= 1e-9 * Math.max(1, _e(x)))
          return null;
        const v = qe(Fe(x, $));
        return { kind: "circle", c: $, n: u, x: v, r: E, a0: a, a1: c };
      }, y = [], w = g(m), M = g(p);
      return w && y.push({ curve: w, reversed: !1 }), y.push({ curve: b(c), reversed: !1 }), M && y.push({ curve: M, reversed: !0 }), y.push({ curve: b(a), reversed: !0 }), y;
    } };
  }
  // ------------------------------------------------------------ faces
  /** A trimmed (144), bounded (143) or untrimmed surface as one face. */
  face(t, n) {
    const o = this.place(n, t), s = this.params(t);
    if (t.type === 144) {
      const a = this.ref(t, s, 0), { surface: c, boundary: l } = this.surface(a, o), u = this.int(t, s, 1, 0), f = this.count(t, s, 2, 1e5), h = [];
      u === 0 ? (l || this.unsupported(t, T("its surface is unbounded and the trimmed surface gives no outer boundary.")), h.push({ segs: l(), outer: !0 })) : h.push({ segs: this.boundaryCurve(this.ref(t, s, 3), o, c), outer: !0 });
      for (let d = 0; d < f; d++)
        h.push({ segs: this.boundaryCurve(this.ref(t, s, 4 + d), o, c), outer: !1 });
      return { surface: c, loops: h, source: t, color: t.color };
    }
    if (t.type === 143) {
      const a = this.ref(t, s, 1), { surface: c } = this.surface(a, o), l = this.count(t, s, 2, 1e5), u = [];
      for (let f = 0; f < l; f++) {
        const h = this.ref(t, s, 3 + f);
        if (h.type !== 141)
          throw new J(T`The IGES file is malformed: ${se(t)} names a boundary that is not a boundary entity (141).`);
        const d = this.place(o, h), m = this.params(h), p = this.count(h, m, 3, 1e5), b = [];
        let g = 4;
        for (let y = 0; y < p; y++) {
          const w = this.ref(h, m, g), M = this.int(h, m, g + 1, 1), x = this.count(h, m, g + 2, 1e3), $ = this.curve(w, d);
          b.push(...M === 2 ? $.reverse().map(hl) : $);
          for (let E = 0; E < x; E++)
            this.used.add(Math.abs(this.int(h, m, g + 3 + E)));
          g += 3 + x;
        }
        u.push({ segs: b, outer: f === 0 });
      }
      return u.length || this.unsupported(t, T("the bounded surface has no boundary.")), { surface: c, loops: u, source: t, color: t.color };
    }
    const { surface: r, boundary: i } = this.surface(t, n);
    return i || this.unsupported(t, T("an unbounded surface cannot be a face on its own.")), { surface: r, loops: [{ segs: i(), outer: !0 }], source: t, color: t.color };
  }
  /** A 142 curve on a surface (or a plain curve) bounding a trimmed surface. */
  boundaryCurve(t, n, o) {
    if (t.type !== 142)
      return this.curve(t, n);
    const s = this.place(n, t), r = this.params(t);
    return this.int(t, r, 3, 0) ? this.curve(this.ref(t, r, 3), s) : ((!this.int(t, r, 2, 0) || o.kind !== "nurbs") && this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only.")), this.curve(this.ref(t, r, 2), cc).map((l) => {
      const [u, f] = Kt(l.curve), h = jt(l, 0), d = jt(l, 1);
      (l.curve.kind !== "line" && !(l.curve.kind === "nurbs" && l.curve.degree === 1 && l.curve.poles.length === 2) || u === f) && this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
      const m = 1e-9 * Math.max(1, Math.abs(h[0]) + Math.abs(h[1]));
      let p;
      return Math.abs(h[0] - d[0]) <= m ? (p = { kind: "nurbs", ...yi(o, "u", h[0]), t0: Math.min(h[1], d[1]), t1: Math.max(h[1], d[1]) }, { curve: p, reversed: h[1] > d[1] }) : Math.abs(h[1] - d[1]) <= m ? (p = { kind: "nurbs", ...yi(o, "v", h[1]), t0: Math.min(h[0], d[0]), t1: Math.max(h[0], d[0]) }, { curve: p, reversed: h[0] > d[0] }) : this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
    }));
  }
  /** The faces of a shell (514), with the file's orientation flags. */
  shellFaces(t, n, o) {
    if (t.type !== 514)
      throw new J(T`The IGES file is malformed: ${se(t)} is not a shell (514).`);
    const s = this.place(n, t), r = this.params(t), i = this.count(t, r, 0, Li), a = [];
    for (let c = 0; c < i; c++) {
      const l = this.ref(t, r, 1 + 2 * c), u = this.int(t, r, 2 + 2 * c, 1) !== 0;
      if (l.type !== 510)
        throw new J(T`The IGES file is malformed: ${se(t)} names a face that is not a face (510).`);
      a.push(this.brepFace(l, s, u === o));
    }
    return a;
  }
  brepFace(t, n, o) {
    const s = this.place(n, t), r = this.params(t), i = this.ref(t, r, 0), { surface: a } = this.surface(i, s), c = this.count(t, r, 1, 1e5), l = this.int(t, r, 2, 1) !== 0, u = [];
    for (let f = 0; f < c; f++) {
      const h = this.ref(t, r, 3 + f);
      if (h.type !== 508)
        throw new J(T`The IGES file is malformed: ${se(t)} names a loop that is not a loop (508).`);
      u.push({ segs: this.brepLoop(h, s), outer: l && f === 0 });
    }
    return { surface: a, loops: u, source: t, color: t.color, ...[128, 108, 190].includes(i.type) ? { outward: o } : {} };
  }
  brepLoop(t, n) {
    const o = this.place(n, t), s = this.params(t), r = this.count(t, s, 0, 1e5), i = [];
    let a = 1;
    for (let c = 0; c < r; c++) {
      const l = this.int(t, s, a), u = this.ref(t, s, a + 1), f = this.int(t, s, a + 2), h = this.int(t, s, a + 3, 1) !== 0, d = this.count(t, s, a + 4, 1e3);
      for (let w = 0; w < d; w++)
        this.used.add(Math.abs(this.int(t, s, a + 6 + 2 * w, 0)));
      if (a += 5 + 2 * d, l === 1) {
        this.used.add(u.de);
        continue;
      }
      if (u.type !== 504)
        throw new J(T`The IGES file is malformed: ${se(t)} names an edge list that is not an edge list (504).`);
      const m = this.place(o, u), p = this.params(u), b = this.count(u, p, 0, 1e6);
      if (f < 1 || f > b)
        throw new J(T`The IGES file is malformed: ${se(t)} names edge ${f} of a list of ${b}.`);
      const g = 1 + 5 * (f - 1), y = this.curve(this.ref(u, p, g), m);
      for (const w of [g + 1, g + 3])
        this.used.add(Math.abs(this.int(u, p, w, 0)));
      i.push(...h ? y : y.reverse().map(hl));
    }
    return i;
  }
  // ------------------------------------------------------------ the file
  run() {
    const t = this.file, n = t.global, o = this.roots(), s = [], r = [], i = /* @__PURE__ */ new Map(), a = (v, A) => {
      const S = `${v.type}|${A}`, I = i.get(S) ?? { type: v.type, reason: A, des: [] };
      I.des.push(v.de), i.set(S, I);
    }, c = (v, A, S, I) => {
      if (v.type === 186) {
        const N = this.place(A, v), k = this.params(v), C = this.int(v, k, 1, 1) !== 0, P = this.count(v, k, 2, 1e3), _ = this.shellFaces(this.ref(v, k, 0), N, C), F = [];
        for (let O = 0; O < P; O++)
          F.push(this.shellFaces(this.ref(v, k, 3 + 2 * O), N, this.int(v, k, 4 + 2 * O, 1) !== 0 === C));
        s.push({ faces: _, voids: F, source: v, name: oh(v), color: v.color, ...I ? { subfig: { key: I, affine: N } } : {} });
      } else if (v.type === 514) {
        if (v.form !== 1) {
          a(v, T("an open shell, not a solid"));
          return;
        }
        s.push({ faces: this.shellFaces(v, A, !0), voids: [], source: v, name: oh(v), color: v.color, ...I ? { subfig: { key: I, affine: A } } : {} });
      } else if (v.type === 408) {
        if (++this.instances > ul)
          throw new J(T`The IGES file places more than ${ul} subfigure instances.`, "unsupported");
        if (S > dc)
          throw new J(T`The IGES file is malformed: subfigures are nested too deep or form a cycle at ${se(v)}.`);
        const N = this.params(v), k = this.ref(v, N, 0);
        if (k.type !== 308)
          throw new J(T`The IGES file is malformed: ${se(v)} does not name a subfigure definition (308).`);
        const C = [this.num(v, N, 1, 0), this.num(v, N, 2, 0), this.num(v, N, 3, 0)], P = this.num(v, N, 4, 1);
        if (!(P > 0))
          throw new J(T`The IGES file is malformed: ${se(v)} has a scale that is not positive.`);
        const _ = bi(this.place(A, v), { m: [P, 0, 0, 0, P, 0, 0, 0, P], t: C }), F = this.place(_, k), O = this.params(k), z = this.count(k, O, 2, 1e6);
        for (let D = 0; D < z; D++)
          c(this.ref(k, O, 3 + D), F, S + 1, I ? `${I}/${k.de}:${D}` : `${k.de}:${D}`);
      } else if (v.type === 308)
        a(v, T("a subfigure definition without an instance"));
      else if (lx.has(v.type)) {
        if (v.type === 108 && v.form !== 1 || v.type >= 190) {
          a(v, T("an unbounded surface"));
          return;
        }
        r.push(this.face(v, A));
      } else cx.has(v.type) ? a(v, T("wireframe geometry (curves and points are not imported)")) : v.type === 124 || v.type === 314 || v.type === 406 || v.type === 402 || v.type === 0 ? a(v, T("not geometry")) : v.type >= 200 ? a(v, T("annotation or structure, not geometry")) : a(v, T("not supported by this reader"));
    };
    for (const v of o) {
      if (v.blank === 1 && v.type !== 408) {
        a(v, T("hidden (blanked)"));
        continue;
      }
      if (v.use === 6 || v.use === 5) {
        a(v, T("construction or parameter-space geometry"));
        continue;
      }
      c(v, this.unit, 0);
    }
    const l = [], u = n.unitsFlag === 3 ? n.unitsName : { 1: "inch", 2: "mm", 4: "foot", 5: "mile", 6: "metre", 7: "km", 8: "mil", 9: "micron", 10: "cm", 11: "microinch" }[n.unitsFlag], f = n.unitMm / n.modelScale;
    l.push(T`IGES file from ${(n.system || n.preprocessor || "an unnamed system").trim()}: ${t.entities.length} entities, units ${u}${f !== 1 ? T` (× ${Cr(f)} to millimetres${n.modelScale !== 1 ? T`, model scale ${Cr(n.modelScale)}` : ""})` : ""}.`);
    const h = this.tolerance([...s.flatMap((v) => [...v.faces, ...v.voids.flat()]), ...r]), d = { vertices: [], edges: [], bodies: [] }, m = [], p = this.fileName.replace(/\.(igs|iges)$/i, "") || "IGES body";
    let b = 0;
    const g = (v, A, S, I) => {
      if (b += A.faces.length + S.reduce((N, k) => N + k.faces.length, 0), b > Li)
        throw new J(T`The IGES file's solids have more than ${Li} faces.`, "unsupported");
      if (m.length >= es)
        throw new J(T`The IGES file holds more than ${es} solids; at most ${es} can be imported at once.`, "unsupported");
      d.bodies.push({ name: v, shell: A, voids: S }), m.push({ name: v, color: I, faces: A.faces.length });
    }, y = (v, A) => {
      const S = Di(v), I = Di(A);
      if (S === null || I === null || Math.abs(S - I) > 1e-7 * Math.max(S, 1) || lc(v) * lc(A) <= 0)
        return null;
      const N = 1 / (S * S), k = v.m, C = [k[0] * N, k[3] * N, k[6] * N, k[1] * N, k[4] * N, k[7] * N, k[2] * N, k[5] * N, k[8] * N], P = [-(C[0] * v.t[0] + C[1] * v.t[1] + C[2] * v.t[2]), -(C[3] * v.t[0] + C[4] * v.t[1] + C[5] * v.t[2]), -(C[6] * v.t[0] + C[7] * v.t[1] + C[8] * v.t[2])], _ = bi(A, { m: C, t: P }), F = Di(_);
      return F !== null && Math.abs(F - 1) <= 1e-6 && lc(_) > 0 ? _ : null;
    }, w = /* @__PURE__ */ new Map(), M = [];
    for (const v of s) {
      const A = v.subfig ? w.get(v.subfig.key) : void 0, S = A && v.subfig ? y(A.affine, v.subfig.affine) : null;
      if (A && S) {
        if (m.length >= es)
          throw new J(T`The IGES file holds more than ${es} solids; at most ${es} can be imported at once.`, "unsupported");
        m.push({ name: v.name, color: this.color(v.color), faces: v.faces.length, copyOf: { source: A.bodyIndex, affine: S } });
        continue;
      }
      const I = m.length, N = new eh(h, d), k = N.shell(v.faces, "solid", se(v.source)), C = v.voids.map((P) => N.shell(P, "solid", se(v.source)));
      g(v.name, k, C, this.color(v.color)), v.subfig && !w.has(v.subfig.key) && w.set(v.subfig.key, { bodyIndex: I, affine: v.subfig.affine }), M.push(T`${v.faces.length} faces from ${se(v.source)}`);
    }
    if (r.length) {
      const v = new eh(h, d), A = v.groups(r), S = A.filter((I) => !I.closed);
      if (S.length) {
        const I = S.flatMap((k) => k.faces), N = I.slice(0, 6).map((k) => se(k.source)).join("; ");
        throw new J(T`${I.length} of the file's ${r.length} surfaces do not close into a solid (${S.reduce((k, C) => k + C.openEdges, 0)} open edges; ${N}${I.length > 6 ? " …" : ""}). The exact kernel imports closed solids only, so nothing was imported.`, "unsupported");
      }
      for (const I of A) {
        const N = v.shell(I.faces, "pool", se(I.faces[0].source)), k = new Set(I.faces.map((C) => C.color));
        g("", N, [], k.size === 1 ? this.color(I.faces[0].color) : null), M.push(T`${I.faces.length} surfaces stitched into a closed shell (${[...new Set(I.faces.map((C) => C.source.type))].sort().map((C) => `${C}`).join(", ")})`);
      }
    }
    if (!d.bodies.length) {
      const v = [...i.values()].map((A) => `${A.des.length} × ${A.type}`).join(", ");
      throw new J(T`The IGES file holds no solid and no surfaces that close into one${v ? T` (it holds ${v})` : ""}, so nothing was imported.`, "unsupported");
    }
    const x = m.map((v, A) => v.name || (m.length > 1 ? `${p} ${A + 1}` : p));
    m.forEach((v, A) => {
      v.name = x[A];
    });
    let $ = 0;
    d.bodies = m.flatMap((v, A) => v.copyOf ? [] : [{ ...d.bodies[$++], name: x[A] }]), l.push(T`Closed solids: ${m.length} (${M.join("; ")}).`);
    for (const v of i.values()) {
      const A = v.des.slice(0, 8).join(", ") + (v.des.length > 8 ? " …" : "");
      l.push(T`Not imported: ${v.des.length} × entity ${v.type} (${Wm(v.type)}), ${v.reason}: directory entries ${A}.`);
    }
    l.push(...this.notes);
    const E = ix(d, this.fileName);
    if (E.length > Qu)
      throw new J(T`The IGES file's solids are larger than ${Qu / 1048576} MiB as STEP.`, "unsupported");
    return { step: E, bodies: m, report: l };
  }
  /** Independent entities not referenced by another entity's structure. */
  roots() {
    const t = /* @__PURE__ */ new Set(), n = (s, r) => {
      const i = this.params(s);
      for (const a of r) {
        const c = _r(i[a]?.text ?? "");
        Number.isInteger(c) && c && t.add(Math.abs(c));
      }
    }, o = (s, r, i = 1) => Array.from({ length: Math.max(0, r) }, (a, c) => s + c * i);
    for (const s of this.file.entities) {
      const r = (i) => {
        const a = _r(this.params(s)[i]?.text ?? "");
        return Number.isInteger(a) ? a : 0;
      };
      try {
        switch (s.type) {
          case 102:
            n(s, o(1, r(0)));
            break;
          case 108:
            s.form === 1 && n(s, [4]);
            break;
          case 118:
            n(s, [0, 1]);
            break;
          case 120:
            n(s, [0, 1]);
            break;
          case 122:
            n(s, [0]);
            break;
          case 142:
            n(s, [1, 2, 3]);
            break;
          case 143:
            n(s, [1, ...o(3, r(2))]);
            break;
          case 144:
            n(s, [0, 3, ...o(4, r(2))]);
            break;
          case 141:
            n(s, [2]);
            break;
          case 186:
            n(s, [0, ...o(3, r(2), 2)]);
            break;
          case 514:
            n(s, o(1, r(0), 2));
            break;
          case 510:
            n(s, [0, ...o(3, r(1))]);
            break;
          case 308:
            n(s, o(3, r(2)));
            break;
          case 408:
            n(s, [0]);
            break;
          case 190:
          case 192:
          case 194:
          case 196:
          case 198:
            n(s, [0, 1, 2, 3, 4].filter((i) => i < this.params(s).length));
            break;
        }
      } catch {
      }
    }
    return this.file.entities.filter((s) => s.subordinate === 0 && !t.has(s.de) && s.type !== 124 && s.type !== 314 && !this.isDependentKind(s));
  }
  isDependentKind(t) {
    return [141, 142, 502, 504, 508, 510].includes(t.type);
  }
  color(t) {
    if (t > 0)
      return fx[t] ?? null;
    if (t < 0) {
      const n = this.file.entity(-t);
      if (!n || n.type !== 314)
        return null;
      try {
        const o = this.params(n);
        return "#" + [0, 1, 2].map((r) => Math.round(Math.min(100, Math.max(0, this.num(n, o, r))) * 2.55)).map((r) => r.toString(16).padStart(2, "0")).join("");
      } catch {
        return null;
      }
    }
    return null;
  }
  tolerance(t) {
    let n = [1 / 0, 1 / 0, 1 / 0], o = [-1 / 0, -1 / 0, -1 / 0];
    for (const i of t)
      for (const a of i.loops)
        for (const c of a.segs)
          for (const l of [jt(c, 0), jt(c, 0.5)])
            for (let u = 0; u < 3; u++)
              n[u] = Math.min(n[u], l[u]), o[u] = Math.max(o[u], l[u]);
    const s = Number.isFinite(n[0]) ? Ge(n, o) : 1, r = this.file.global.resolution * this.file.global.unitMm / this.file.global.modelScale;
    return Math.min(Math.max(r, 1e-6 * s, 1e-9), 1e-3 * s || 1e-3);
  }
}
class eh {
  constructor(t, n) {
    we(this, "tol");
    we(this, "model");
    we(this, "grid", /* @__PURE__ */ new Map());
    we(this, "edgeIndex", /* @__PURE__ */ new Map());
    this.tol = t, this.model = n;
  }
  vertex(t) {
    const n = this.tol * 4, o = (f, h, d) => `${f},${h},${d}`, s = Math.floor(t[0] / n), r = Math.floor(t[1] / n), i = Math.floor(t[2] / n);
    let a = -1, c = 1 / 0;
    for (let f = -1; f <= 1; f++)
      for (let h = -1; h <= 1; h++)
        for (let d = -1; d <= 1; d++)
          for (const m of this.grid.get(o(s + f, r + h, i + d)) ?? []) {
            const p = Ge(this.model.vertices[m].point, t);
            p <= this.tol && p < c && (a = m, c = p);
          }
    if (a >= 0)
      return a;
    const l = this.model.vertices.length;
    this.model.vertices.push({ point: t });
    const u = o(s, r, i);
    return (this.grid.get(u) ?? this.grid.set(u, []).get(u)).push(l), l;
  }
  /** Loops chained head to tail, without degenerate pieces; each piece with its end vertices. */
  chain(t, n) {
    return t.loops.map((o) => {
      let s = o.segs.map((i) => ({ seg: i, from: this.vertex(jt(i, 0)), to: this.vertex(jt(i, 1)) }));
      if (s = s.filter((i) => !(i.from === i.to && Ge(jt(i.seg, 0.5), this.model.vertices[i.from].point) <= this.tol && Ge(jt(i.seg, 0.25), this.model.vertices[i.from].point) <= this.tol)), !s.length)
        throw new J(T`${n}: a face boundary has no length.`, "unsupported");
      const r = (i) => ({ seg: hl(i.seg), from: i.to, to: i.from });
      s.length > 1 && s[0].to !== s[1].from && s[0].to !== s[1].to && (s[0].from === s[1].from || s[0].from === s[1].to) && (s[0] = r(s[0]));
      for (let i = 1; i < s.length; i++) {
        if (s[i].from === s[i - 1].to)
          continue;
        if (s[i].to === s[i - 1].to) {
          s[i] = r(s[i]);
          continue;
        }
        const a = Math.min(Ge(this.model.vertices[s[i].from].point, this.model.vertices[s[i - 1].to].point), Ge(this.model.vertices[s[i].to].point, this.model.vertices[s[i - 1].to].point));
        throw new J(T`${n}: a face boundary is not connected (a gap of ${Cr(a)} mm).`, "unsupported");
      }
      if (s[s.length - 1].to !== s[0].from) {
        const i = Ge(this.model.vertices[s[s.length - 1].to].point, this.model.vertices[s[0].from].point);
        throw new J(T`${n}: a face boundary does not close (a gap of ${Cr(i)} mm).`, "unsupported");
      }
      return s;
    });
  }
  /**
    * Faces that meet at a T-junction (one face's edge runs along two edges of its neighbours, a
    * vertex of theirs lying inside it) share no edge as written: split such pieces at those
    * vertices, so every piece meets exactly one other. Only pieces that match no other are
    * looked at, and only against the ends of other unmatched pieces.
    */
  splitTJunctions(t) {
    const n = Math.max(10 * this.tol, 1e-9), o = (s, r) => Ui(r.seg.curve, jt(s.seg, 0.5)) <= n && Ui(s.seg.curve, jt(r.seg, 0.5)) <= n;
    for (let s = 0; s < 8; s++) {
      const r = [];
      for (const f of t)
        for (const h of f)
          for (const d of h)
            r.push({ piece: d, loop: h });
      const i = /* @__PURE__ */ new Map(), a = (f) => f.from < f.to ? `${f.from}-${f.to}` : `${f.to}-${f.from}`;
      for (const { piece: f } of r)
        (i.get(a(f)) ?? i.set(a(f), []).get(a(f))).push(f);
      const c = r.filter(({ piece: f }) => !(i.get(a(f)) ?? []).some((h) => h !== f && o(f, h)));
      if (!c.length)
        return;
      const l = [...new Set(c.flatMap(({ piece: f }) => [f.from, f.to]))];
      if (c.length * l.length > 2e6)
        return;
      let u = !1;
      for (const { piece: f, loop: h } of c) {
        const d = f.seg.curve, [m, p] = Kt(d);
        for (const b of l) {
          if (b === f.from || b === f.to)
            continue;
          const g = this.model.vertices[b].point, y = Bi(d, g);
          if (Ge(Ke(d, y), g) > this.tol || Ge(Ke(d, m), g) <= this.tol || Ge(Ke(d, p), g) <= this.tol)
            continue;
          const w = { curve: th(d, m, y), reversed: f.seg.reversed }, M = { curve: th(d, y, p), reversed: f.seg.reversed }, x = f.seg.reversed ? [{ seg: M, from: f.from, to: b }, { seg: w, from: b, to: f.to }] : [{ seg: w, from: f.from, to: b }, { seg: M, from: b, to: f.to }];
          h.splice(h.indexOf(f), 1, ...x), u = !0;
          break;
        }
      }
      if (!u)
        return;
    }
  }
  /** The model edge a piece runs along (made on first use), and whether it runs the edge's way. */
  edge(t) {
    const n = t.from < t.to ? `${t.from}-${t.to}` : `${t.to}-${t.from}`, o = jt(t.seg, 0.5), s = Math.max(10 * this.tol, 1e-9);
    for (const a of this.edgeIndex.get(n) ?? []) {
      const c = this.model.edges[a];
      if (Ui(c.curve, o) > s || mx(t.seg, Ke(c.curve, dx(c.curve))) > s)
        continue;
      if (c.start !== c.end)
        return { edge: a, sense: t.from === c.start };
      const l = Bi(c.curve, jt(t.seg, 0.25)), u = Bi(c.curve, jt(t.seg, 0.75));
      return { edge: a, sense: l < u };
    }
    const r = t.seg.reversed ? dl(t.seg.curve) : t.seg.curve, i = this.model.edges.length;
    return this.model.edges.push({ curve: r, start: t.from, end: t.to }), (this.edgeIndex.get(n) ?? this.edgeIndex.set(n, []).get(n)).push(i), { edge: i, sense: !0 };
  }
  /** Faces grouped by shared edges, each group closed or not. */
  groups(t) {
    const n = t.map((a) => this.chain(a, se(a.source)));
    this.splitTJunctions(n);
    const o = t.map((a, c) => c), s = (a) => o[a] === a ? a : o[a] = s(o[a]), r = /* @__PURE__ */ new Map();
    n.forEach((a, c) => {
      for (const l of a)
        for (const u of l) {
          const { edge: f } = this.edge(u);
          (r.get(f) ?? r.set(f, []).get(f)).push(c);
        }
    });
    for (const a of r.values())
      for (const c of a)
        o[s(c)] = s(a[0]);
    const i = /* @__PURE__ */ new Map();
    t.forEach((a, c) => {
      const l = s(c);
      (i.get(l) ?? i.set(l, { faces: [], closed: !0, openEdges: 0 }).get(l)).faces.push(a);
    });
    for (const [a, c] of r)
      if (c.length !== 2) {
        const l = i.get(s(c[0]));
        l.closed = !1, l.openEdges++;
      }
    return [...i.values()];
  }
  /** One closed shell: faces with their loops oriented on their surfaces and against each other. */
  shell(t, n, o) {
    const s = t.map((m) => this.chain(m, se(m.source)));
    this.splitTJunctions(s);
    const r = /* @__PURE__ */ new Map(), i = s.map((m, p) => m.map((b, g) => ({
      edges: b.map((y, w) => {
        const M = this.edge(y);
        return (r.get(M.edge) ?? r.set(M.edge, []).get(M.edge)).push({ face: p, loop: g, index: w, sense: M.sense }), M;
      }),
      orientation: !0,
      outer: t[p].loops[g].outer
    })));
    let a = 0;
    for (const m of r.values())
      m.length !== 2 && a++;
    if (a)
      throw new J(T`${o}: the shell is not closed (${a} edges are not shared by exactly two faces), so it is not a solid.`, "unsupported");
    const c = t.map(() => !0);
    t.forEach((m, p) => {
      const b = s[p].map((w) => {
        const M = [];
        for (const $ of w) {
          const E = Xm($.seg.curve);
          for (let v = 0; v < E - 1; v++)
            M.push(jt($.seg, v / (E - 1)));
        }
        const x = rx(m.surface, M, this.tol);
        if (x.gap > Math.max(100 * this.tol, 1e-6))
          throw new J(T`${se(m.source)}: its boundary lies up to ${Cr(x.gap)} mm off its surface.`, "unsupported");
        return x;
      }), g = b.filter((w) => w.kind === "wrap"), y = g.length ? g.reduce((w, M) => w + M.across, 0) / g.length : 0;
      b.forEach((w, M) => {
        const x = i[p][M];
        if (w.kind === "closed")
          Math.abs(w.area) > 0 && (x.orientation = w.area > 0 === (x.outer || b.length === 1));
        else if (g.length > 1) {
          const $ = w.across < y, E = w.along === "u" ? $ ? 1 : -1 : $ ? -1 : 1;
          x.orientation = w.advance === E;
        } else if (n === "solid")
          m.outward === !1 && (c[p] = !1);
        else {
          const $ = za(m.surface), E = hx(m.surface, w.along, $), v = w.along === "u" ? E : -E;
          x.orientation = w.advance === v;
        }
      });
    });
    const l = t.map(() => 0), u = t.map(() => !1), f = t.map(() => []), h = (m) => m.sense === i[m.face][m.loop].orientation;
    for (const [, m] of r) {
      const [p, b] = m;
      if (p.face === b.face)
        continue;
      const g = h(p) === h(b);
      f[p.face].push({ face: b.face, same: g }), f[b.face].push({ face: p.face, same: g });
    }
    for (let m = 0; m < t.length; m++) {
      if (u[m])
        continue;
      u[m] = !0;
      const p = [m];
      for (; p.length; ) {
        const b = p.pop();
        for (const { face: g, same: y } of f[b]) {
          const w = l[b] ^ (y ? 1 : 0);
          if (!u[g])
            u[g] = !0, l[g] = w, p.push(g);
          else if (l[g] !== w)
            throw new J(T`${o}: its faces cannot be oriented consistently (the shell is not orientable or its faces are joined wrongly).`, "unsupported");
        }
      }
    }
    if (n === "solid") {
      let m = 0, p = 0;
      if (t.forEach((b, g) => {
        b.outward !== void 0 && (c[g] !== !!l[g] === b.outward ? m++ : p++);
      }), p > m)
        for (let b = 0; b < l.length; b++)
          l[b] ^= 1;
    }
    return { faces: t.map((m, p) => ({
      surface: m.surface,
      sameSense: c[p] !== !!l[p],
      bounds: i[p].map((b) => ({ edges: b.edges, orientation: b.orientation !== !!l[p], outer: b.outer }))
    })) };
  }
}
function hx(e, t, n) {
  const o = t === "u" ? n.v : n.u, s = (r) => {
    const i = [0, 0.25, 0.5, 0.75].map((a) => t === "u" ? Qt(e, n.u[0] + a * (n.u[1] - n.u[0]), r) : Qt(e, r, n.v[0] + a * (n.v[1] - n.v[0])));
    return Math.max(...i.map((a) => Ge(a, i[0])));
  };
  return s(o[1]) < s(o[0]) ? 1 : -1;
}
function th(e, t, n) {
  return e.kind === "line" ? { kind: "line", p: Ke(e, t), q: Ke(e, n) } : e.kind === "circle" ? { ...e, a0: t, a1: n } : { ...e, t0: t, t1: n };
}
function dx(e) {
  const [t, n] = Kt(e);
  return (t + n) / 2;
}
function Bi(e, t) {
  const [n, o] = Kt(e), s = Math.max(32, 2 * Xm(e));
  let r = n, i = 1 / 0;
  for (let l = 0; l <= s; l++) {
    const u = n + (o - n) * l / s, f = Ge(Ke(e, u), t);
    f < i && (i = f, r = u);
  }
  let a = Math.max(n, r - (o - n) / s), c = Math.min(o, r + (o - n) / s);
  for (let l = 0; l < 60; l++) {
    const u = a + (c - a) * 0.382, f = a + (c - a) * 0.618;
    Ge(Ke(e, u), t) < Ge(Ke(e, f), t) ? c = f : a = u;
  }
  return (a + c) / 2;
}
const Ui = (e, t) => Ge(Ke(e, Bi(e, t)), t), mx = (e, t) => Ui(e.curve, t);
function dl(e) {
  if (e.kind === "line")
    return { kind: "line", p: e.q, q: e.p };
  if (e.kind === "circle") {
    const r = Ne(e.n, -1), i = Je(e.n, e.x), a = De(Ne(e.x, Math.cos(e.a1)), Ne(i, Math.sin(e.a1)));
    return { kind: "circle", c: e.c, n: r, x: qe(a), r: e.r, a0: 0, a1: e.a1 - e.a0 };
  }
  const [t, n] = [e.t0, e.t1], o = e.knots.length, s = e.knots.map((r, i) => -e.knots[o - 1 - i]);
  return { kind: "nurbs", degree: e.degree, knots: s, poles: [...e.poles].reverse(), weights: e.weights ? [...e.weights].reverse() : null, t0: -n, t1: -t };
}
function nh(e) {
  const t = e.knots[e.degree], n = e.knots[e.poles.length];
  return Math.abs(e.t0 - t) > 1e-9 * (Math.abs(t) + 1) || Math.abs(e.t1 - n) > 1e-9 * (Math.abs(n) + 1) ? e : { ...e, knots: e.knots.map((o) => (o - t) / (n - t)), t0: 0, t1: 1 };
}
function px(e, t, n) {
  const o = Math.cos(n), s = Math.sin(n), [r, i, a] = t, c = 1 - o, l = [o + r * r * c, r * i * c - a * s, r * a * c + i * s, i * r * c + a * s, o + i * i * c, i * a * c - r * s, a * r * c - i * s, a * i * c + r * s, o + a * a * c];
  return { m: l, t: Fe(e, Do({ m: l }, e)) };
}
const gx = (e) => Math.cbrt(Math.abs(e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6])));
function Ym(e, t, n) {
  const o = qe(Je(t, n));
  return { kind: "plane", o: e, n: o, x: qe(t) };
}
function bx(e, t, n) {
  const o = (s) => De(e, Ne(t, ze(Fe(s, e), t)));
  if (n.kind === "line") {
    const s = Fe(n.q, n.p), r = _e(s), i = qe(s), a = Fe(n.p, o(n.p)), c = Math.abs(ze(Je(t, a), i)) <= 1e-12 * Math.max(1, _e(a)) * r / r, l = ze(i, t);
    if (c && Math.abs(Math.abs(l) - 1) < 1e-12 && _e(a) > 0)
      return { kind: "cylinder", o: o(n.p), z: t, x: qe(a), r: _e(a) };
    if (c && Math.abs(l) < 1e-12) {
      const u = o(n.p), f = _e(a) > _e(Fe(n.q, o(n.q))) ? qe(a) : qe(Fe(n.q, o(n.q)));
      return { kind: "plane", o: u, n: t, x: _e(f) > 0 ? f : kr(t) };
    }
    if (c) {
      const u = _e(a), f = _e(Fe(n.q, o(n.q))), h = u >= f ? n.p : n.q, d = u >= f ? n.q : n.p, m = Math.max(u, f);
      if (m > 0) {
        const p = qe(Fe(o(h), o(d))), b = _e(p) > 0 ? p : t, g = Math.atan2(Math.abs(u - f), Math.abs(ze(Fe(h, d), t)));
        if (g > 1e-12 && g < Math.PI / 2 - 1e-12)
          return { kind: "cone", o: o(h), z: b, x: qe(Fe(h, o(h))), r: m, semiAngle: g };
      }
    }
  }
  if (n.kind === "circle") {
    const s = Math.abs(ze(n.n, t)) < 1e-12, r = Fe(n.c, o(n.c)), i = s && Math.abs(ze(Fe(n.c, e), n.n)) <= 1e-9 * Math.max(1, n.r);
    if (i && _e(r) <= 1e-9 * Math.max(1, n.r))
      return { kind: "sphere", o: n.c, z: t, x: kr(t), r: n.r };
    if (i && _e(r) > n.r)
      return { kind: "torus", o: o(n.c), z: t, x: qe(r), major: _e(r), minor: n.r };
  }
  return { kind: "revolution", p: e, d: t, curve: n };
}
function yx(e, t) {
  if (e.kind === "line") {
    const n = Fe(e.q, e.p);
    if (_e(Je(n, t)) > 0)
      return Ym(e.p, n, t);
  }
  if (e.kind === "circle" && _e(Je(e.n, qe(t))) < 1e-12) {
    const n = qe(t);
    return { kind: "cylinder", o: e.c, z: n, x: e.x, r: e.r };
  }
  return { kind: "extrusion", curve: e, d: t };
}
const oh = (e) => {
  const t = e.label.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return t && e.subscript ? `${t} ${e.subscript}` : t;
}, Cr = (e) => Number(e.toPrecision(6)).toString(), ml = (e) => /\.(igs|iges)$/i.test(e);
function Mx(e, t) {
  if (!(e instanceof B))
    return e;
  const n = e.message;
  let o, s;
  const r = (i) => t[Number(i) - 1] ?? i;
  return (o = /^The STEP file's body (\d+)[^]*is an open surface/.exec(n)) ? s = T`The IGES file's solid ${r(o[1])} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (o = /^The STEP file's body (\d+)[^]*is not a valid closed solid/.exec(n)) ? s = T`The IGES file's solid ${r(o[1])} is not a valid closed solid, even after repair, so nothing was imported.` : s = T`The exact kernel could not build the IGES file's solids, so nothing was imported: ${n}`, new B(e.code, s, { cause: e });
}
function Zm(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The IGES file is empty."));
  o?.({ phase: "read", done: 0, total: 1 });
  let s;
  try {
    s = qm(t, n);
  } catch (u) {
    throw u instanceof J ? new B(u.code, u.message, { cause: u }) : u;
  }
  const r = s.bodies.filter((u) => !u.copyOf).map((u) => u.name);
  let i;
  try {
    i = e.importStepBodies(s.step, { maxBodies: qr });
  } catch (u) {
    throw Mx(u, r);
  }
  if (i.bodies.length !== r.length)
    throw new B("kernel-failure", T`The exact kernel built ${i.bodies.length} solids from the IGES file's ${r.length}, so nothing was imported.`);
  const a = s.bodies.length;
  let c = 0;
  const l = s.bodies.map((u, f) => {
    if (o?.({ phase: "body", done: f, total: a }), u.copyOf) {
      const { source: p, affine: b } = u.copyOf, g = b.m;
      return { name: u.name, occurrence: null, color: u.color, copyOf: { source: p, transform: { position: [b.t[0], b.t[1], b.t[2]], rotation: Ea([g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8]]), scale: [1, 1, 1] } } };
    }
    const { solid: h } = i.bodies[c++], d = e.volume(h), m = e.area(h);
    if (!(d > 0) || !(m > 0))
      throw new B("kernel-failure", T`The IGES file's solid ${u.name} reads inside out (volume ${d}, area ${m}), so nothing was imported.`);
    return { name: u.name, occurrence: null, color: u.color, body: rn(e, h, u.name) };
  });
  return o?.({ phase: "body", done: a, total: a }), { bodies: l, notes: i.notes, report: [...s.report] };
}
const sh = 1e-6, rh = 1e-4, wx = 1e-7, xx = 1e-6;
function Mn(e, t, n) {
  const o = e.volume(t), s = e.volume(n), r = e.bbox(t), i = e.bbox(n), a = Math.abs(o - s) / Math.max(Math.abs(s), 1e-12);
  let c = 0;
  for (let h = 0; h < 3; h++)
    c = Math.max(c, Math.abs(r.min[h] - i.min[h]), Math.abs(r.max[h] - i.max[h]));
  const l = Math.max(...[0, 1, 2].map((h) => i.max[h] - i.min[h]));
  if (a > sh * 100 || c > rh * 100 + l * 1e-3)
    return { volume: a, box: c, mismatch: NaN, same: !1 };
  const u = (h, d) => {
    try {
      const m = e.subtract(h, d);
      return e.solidCount(m) ? e.volume(m) : 0;
    } catch (m) {
      if (m instanceof B && /empty|nothing|no solid/i.test(m.message))
        return 0;
      throw m;
    }
  }, f = u(t, n) + u(n, t);
  return { volume: a, box: c, mismatch: f, same: a <= sh && c <= rh + l * wx && f <= xx * Math.max(s, 1e-9) };
}
function Re(e) {
  const t = e instanceof Error ? e.message : String(e);
  return /\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed|cancel/i.test(t) || typeof WebAssembly < "u" && e instanceof WebAssembly.RuntimeError ? !0 : e instanceof B ? e.code !== "unsupported" && e.code !== "invalid-input" && e.code !== "kernel-failure" : !(e instanceof Error);
}
const ih = 1e-5, ah = 1e-4, ch = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12);
function Jm(e, t, n) {
  try {
    return e.scope(() => Hr(e, t, n)), t;
  } catch (o) {
    if (!(o instanceof B && o.code === "kernel-failure" && !Re(o)))
      throw o;
  }
  try {
    return e.scope(() => {
      const o = e.importStepBodies(t.brep.text, { maxBodies: 1 });
      if (o.bodies.length !== 1)
        return null;
      const s = o.bodies[0].solid;
      if (!e.isValid(s))
        return null;
      const r = e.volume(s), i = e.area(s), a = e.bbox(s), c = t.measures;
      if (!(r > 0) || ch(r, c.volume) > ih || ch(i, c.area) > ih || [0, 1, 2].some((u) => Math.abs(a.min[u] - c.min[u]) > ah || Math.abs(a.max[u] - c.max[u]) > ah))
        return null;
      const l = { ...t, measures: { volume: r, area: i, min: [a.min[0], a.min[1], a.min[2]], max: [a.max[0], a.max[1], a.max[2]] } };
      return Hr(e, l, n), l;
    });
  } catch (o) {
    if (o instanceof B && !Re(o))
      return null;
    throw o;
  }
}
const vx = "#ccccd0", $x = (e) => {
  const [t, n, o, s] = e;
  return [1 - 2 * (n * n + o * o), 2 * (t * n - o * s), 2 * (t * o + n * s), 2 * (t * n + o * s), 1 - 2 * (t * t + o * o), 2 * (n * o - t * s), 2 * (t * o - n * s), 2 * (n * o + t * s), 1 - 2 * (t * t + n * n)];
}, ys = (e) => ({ position: [...e.position], rotation: Ea($x(e.rotation)), scale: [1, 1, 1] }), ut = (e) => String(Number(e.toPrecision(6)) + 0), lh = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "FreeCAD body";
function Ex(e, t) {
  if (typeof e.importBrepBodies != "function")
    throw new B("unsupported", T("This exact kernel cannot read FreeCAD shapes (.brep); it needs @crispcad/exact-kernel 0.1.16 or later."));
  return t.byteLength ? e.importBrepBodies(t, { maxBodies: qr }) : { bodies: [], sheets: 0, notes: [] };
}
const dt = (e, ...t) => ({ constant: e, terms: t.filter(([n]) => n !== 0).map(([n, o]) => ({ factor: n, scalar: o })) }), Wn = (e) => e.constant + e.terms.reduce((t, { factor: n, scalar: o }) => t + n * o.value, 0), Sx = (e) => e.terms.some((t) => t.scalar.expression !== void 0);
function mc(e) {
  if (!Sx(e))
    return;
  const t = e.terms.map(({ factor: n, scalar: o }) => {
    const s = o.expression ?? `${ut(o.value)} mm`, r = /^[A-Za-z_][A-Za-z0-9_]*$/.test(s) ? s : `(${s})`;
    return n === 1 ? r : `${ut(n)} * ${r}`;
  });
  return Math.abs(e.constant) > 1e-12 && t.push(`${ut(e.constant)} mm`), t.join(" + ").replace(/\+ -/g, "- ");
}
const Ax = (e, t) => ({ constant: e.constant - t.constant, terms: [...e.terms, ...t.terms.map((n) => ({ factor: -n.factor, scalar: n.scalar }))] });
function Tx(e, t) {
  const n = e.length, o = e.length2, s = e.kind === "pocket", r = [], i = (p, b, g) => {
    Wn(b) - Wn(p) > 1e-9 && !r.some((y) => Math.abs(Wn(y.from) - Wn(p)) < 1e-9 && Math.abs(Wn(y.to) - Wn(b)) < 1e-9) && r.push({ from: p, to: b, label: g });
  }, a = (s ? -1 : 1) * (e.reversed ? -1 : 1), c = e.type.toLowerCase(), l = c === "1" && s || /through/.test(c), u = c === "4" || /two/.test(c);
  if (l)
    return e.midplane && i(dt(-t), dt(t), T("through all, both ways")), i(a > 0 ? dt(0) : dt(-t), a > 0 ? dt(t) : dt(0), T("through all")), i(dt(-t), dt(t), T("through all, both ways")), r;
  if (!(c === "0" || c === "length" || u))
    return r;
  const f = (p) => p > 0 ? { from: dt(0), to: dt(0, [1, n]) } : { from: dt(0, [-1, n]), to: dt(0) }, h = { from: dt(0, [-0.5, n]), to: dt(0, [0.5, n]) };
  u && i(a > 0 ? dt(0, [-1, o]) : dt(0, [-1, n]), a > 0 ? dt(0, [1, n]) : dt(0, [1, o]), T("two lengths")), e.midplane && i(h.from, h.to, T("symmetric"));
  const d = f(a);
  i(d.from, d.to, T("one way")), i(h.from, h.to, T("symmetric"));
  const m = f(-a);
  return i(m.from, m.to, T("the other way")), r.slice(0, 4);
}
function Ix(e) {
  const t = (n) => n.kind === "circle" ? { kind: "circle", id: Me(), center: [n.center[0], n.center[1]], radius: n.radius, segments: 64 } : { kind: "outline", id: Me(), points: n.points.map((o) => [o[0], o[1]]), bulges: [...n.bulges] };
  return e.length === 1 ? t(e[0]) : { kind: "region", id: Me(), loops: e.map(t) };
}
function Px(e, t, n) {
  const o = 1e-5 * n + 1e-6, s = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) <= o, r = (a, c) => {
    let l = 1 / 0;
    for (let u = 1; u < c.length; u++) {
      const f = c[u - 1], h = c[u], d = [h[0] - f[0], h[1] - f[1], h[2] - f[2]], m = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], p = m ? Math.max(0, Math.min(1, ((a[0] - f[0]) * d[0] + (a[1] - f[1]) * d[1] + (a[2] - f[2]) * d[2]) / m)) : 0;
      l = Math.min(l, Math.hypot(f[0] + p * d[0] - a[0], f[1] + p * d[1] - a[1], f[2] + p * d[2] - a[2]));
    }
    return l;
  }, i = [];
  return e.edges.forEach((a, c) => {
    const l = a.points;
    if (!l.length)
      return;
    const u = l[0], f = l[l.length - 1];
    (s(u, t.start) && s(f, t.end) || s(u, t.end) && s(f, t.start)) && (t.middle && r(t.middle, l) > Math.max(o, 0.02 * a.length) || i.push(c));
  }), i.length === 1 ? i[0] : i.length ? T`more than one edge of the replayed body lies where ${"Edge" + t.index} is` : T`${"Edge" + t.index} has no counterpart on the replayed body`;
}
function Qm(e, t, n, o, s = {}) {
  const r = e;
  let i;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    i = O1(t, s.limits ?? F1);
  } catch (S) {
    throw S instanceof z1 ? new B("invalid-input", S.message, { cause: S }) : S;
  }
  const a = v0(i), c = Pl(t), l = { format: "brickwright-cad", version: Nl, units: "mm", id: Me(), title: n.replace(/\.fcstd$/i, ""), nodes: {}, roots: [] }, u = [], f = [], h = [], d = [...a.leftOut], m = [], p = /* @__PURE__ */ new Map(), b = [], g = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), w = (S) => {
    if (!S)
      return T("the file holds no shape for it");
    const I = y.get(S);
    if (I)
      return I;
    const N = i.file(S);
    if (!N)
      return T`the file lacks its shape ${S}`;
    try {
      const k = Ex(r, N);
      return y.set(S, k), k;
    } catch (k) {
      if (Re(k) || !(k instanceof B))
        throw k;
      return k.message.replace(/^The \.brep file/, T("its stored shape"));
    }
  };
  a.parameters.length && (l.parametric = { version: 1, parameters: Object.fromEntries(a.parameters.map((S) => [S.name, { expression: S.unit === "scalar" ? ut(S.value) : `${ut(S.value)} ${S.unit}`, unit: S.unit }])), bindings: [] });
  const M = a.bodies.length;
  a.bodies.forEach((S, I) => {
    s.progress?.({ phase: "body", done: I, total: M });
    const N = lh(S.name), k = S.color ?? vx, C = ys(Fn(S.placement, S.bodyPlacement));
    let P = [], _ = wn;
    const F = S.steps?.length ? kx(r, S, N, k, o, w, (O) => i.file(O), f, l) : void 0;
    if (F?.current) {
      Object.assign(l.nodes, F.nodes), l.sketches = { ...l.sketches ?? {}, ...F.sketches }, F.bindings.length && (l.parametric ?? (l.parametric = { version: 1, parameters: {}, bindings: [] }), l.parametric.bindings.push(...F.bindings)), h.push(...F.features);
      const O = l.nodes[F.current];
      l.nodes[F.current] = { ...O, name: N, color: k, transform: C }, P = [F.current], F.unbound.length && u.push(T`${N}: these FreeCAD expressions could not be written as CrispCAD parameters and were imported as their values: ${[...new Set(F.unbound)].slice(0, 6).join("; ")}.`);
      for (const z of F.fixedAttachments ?? [])
        u.push(T`${N} › ${z.feature}: its sketch is attached to ${z.attachedTo} and stays where FreeCAD placed it.`);
    } else {
      const O = w(S.shape);
      if (typeof O == "string") {
        d.push({ label: S.name, type: S.object.type, reason: O });
        return;
      }
      if (!O.bodies.length) {
        d.push({ label: S.name, type: S.object.type, reason: O.sheets ? T("its shape is an open surface, not a closed solid") : T("its shape holds no solid") });
        return;
      }
      if (S.primitive && O.bodies.length === 1) {
        const D = _x(e, S, N, k, O.bodies[0].solid, o, l, f);
        if (D) {
          Object.assign(l.nodes, D.nodes), P.push(D.root.id);
          const R = S.primitive;
          _ = R.kind === "box" ? { position: [R.size[0] / 2, R.size[1] / 2, R.size[2] / 2], rotation: [0, 0, 0, 1] } : R.kind === "cylinder" ? { position: [0, 0, R.height / 2], rotation: [0, 0, 0, 1] } : wn;
        }
      }
      const z = ys(S.placement);
      if (!P.length)
        try {
          _ = m0(S.ownPlacement), O.bodies.forEach(({ solid: D }, R) => {
            const L = O.bodies.length > 1 ? `${N} ${R + 1}` : N, U = Me(), j = rn(e, D, L), X = Jm(e, j, L);
            if (!X) {
              l.nodes[U] = { id: U, name: L, color: k, transform: { ...z }, kind: "mesh", positions: [...j.display.positions], indices: [...j.display.indices] }, b.push(L), P.push(U);
              return;
            }
            l.nodes[U] = { id: U, name: L, color: k, transform: { ...z }, kind: "exact-body", bodyVersion: 1, ...X, origin: { file: n.split(/[\\/]/).pop().slice(-255), sha256: c, bytes: t.byteLength, body: I + 1, bodies: Math.max(M, I + 1) } }, P.push(U);
          });
        } catch (D) {
          if (D instanceof B && (D.code === "unsupported" || D.code === "invalid-input")) {
            d.push({ label: S.name, type: S.object.type, reason: D.message });
            for (const R of P)
              delete l.nodes[R];
            return;
          }
          throw D;
        }
      O.sheets && u.push(T`${N}: ${O.sheets} open surfaces of its shape are not imported (only closed solids are).`);
    }
    if (S.faceColors && S.faceColorCount && S.faceColorCount > 1) {
      const O = P.length === 1 && Nx(e, S, k, w(S.shape), l, P[0], o);
      u.push(O ? T`${N}: kept the FreeCAD colours of single faces (${O}).` : T`${N}: has ${S.faceColorCount} face colours that could not be matched to its faces; it has one colour (the first is used).`);
    }
    if (P.length === 1 && g.set(S.object.name, { rootId: P[0], color: k, ownPlacement: S.ownPlacement, localBase: _ }), l.roots.push(...P), S.hidden && m.push(...P), S.groups.length) {
      const O = S.groups.join("\0");
      p.set(O, [...p.get(O) ?? [], ...P]);
    }
  });
  let x = 0;
  for (const S of a.links) {
    const I = g.get(S.target);
    if (!I) {
      d.push({ label: S.name, type: S.object.type, reason: T("its linked object was not imported as a body") });
      continue;
    }
    if (x >= bf) {
      d.push({ label: S.name, type: S.object.type, reason: T`At most ${bf} linked instances` });
      continue;
    }
    const N = Me(), k = S.linkTransform ? Fn(S.placement, Fn(S.linkPlacement, I.ownPlacement)) : Fn(S.placement, S.linkPlacement);
    if (l.nodes[N] = { id: N, name: lh(S.name), color: S.color ?? I.color, transform: ys(Fn(k, I.localBase)), kind: "instance", instanceVersion: 1, source: I.rootId }, l.roots.push(N), x++, S.hidden && m.push(N), S.groups.length) {
      const C = S.groups.join("\0");
      p.set(C, [...p.get(C) ?? [], N]);
    }
  }
  if (s.progress?.({ phase: "body", done: M, total: M }), !l.roots.length)
    throw new B("unsupported", a.leftOut.length || d.length ? T`The FreeCAD file holds nothing CrispCAD can import as a solid: ${d.slice(0, 4).map((S) => `${S.label} (${S.reason})`).join("; ")}.` : T("The FreeCAD file holds no solid."));
  if (p.size || m.length) {
    const S = [], I = /* @__PURE__ */ new Map();
    for (const [N, k] of p) {
      const C = N.split("\0");
      let P;
      C.forEach((_, F) => {
        const O = C.slice(0, F + 1).join("\0");
        let z = I.get(O);
        z || (z = Me(), I.set(O, z), S.push({ id: z, name: _.slice(0, 160) || T("FreeCAD part"), members: [], ...P ? { parent: P } : {} })), P = z;
      }), S.find((_) => _.id === P).members.push(...k);
    }
    l.assembly = { version: 1, ...S.length ? { groups: S } : {}, ...m.length ? { suppressed: m } : {} };
  }
  const $ = f.filter((S) => S.outcome === "replayed").length, E = f.filter((S) => S.outcome === "tool" || S.outcome === "change").length, v = f.length - $ - E;
  u.unshift(T`Read ${n} (FreeCAD ${i.programVersion || "?"}): ${l.roots.length} bodies, ${a.parameters.length} parameters.`), f.length && u.push(T`PartDesign steps: ${$} replayed as CrispCAD features and matching FreeCAD's stored shapes, ${E} added as FreeCAD's shapes for the step, ${v} taken from the stored shapes or not kept.`);
  for (const S of f) {
    const I = S.difference ? T` (volume ${S.difference.volume.toExponential(1)}, box ${ut(S.difference.box)} mm, difference ${Number.isNaN(S.difference.mismatch) ? "–" : ut(S.difference.mismatch)} mm³)` : "";
    u.push(S.outcome === "replayed" ? S.reason ? T`  ${S.body} › ${S.feature}: replayed (${S.reason})${I}.` : T`  ${S.body} › ${S.feature}: replayed${I}.` : S.outcome === "tool" ? T`  ${S.body} › ${S.feature}: FreeCAD's tool shape for this step, as an exact body, joined or cut by a CrispCAD Boolean (${S.reason ?? ""})${I}.` : S.outcome === "change" ? T`  ${S.body} › ${S.feature}: the change FreeCAD made in this step, as exact bodies joined or cut by CrispCAD Booleans (${S.reason ?? ""})${I}.` : S.outcome === "superseded" ? T`  ${S.body} › ${S.feature}: replayed, but not kept: a later step uses FreeCAD's whole shape.` : T`  ${S.body} › ${S.feature}: stored shape used: ${S.reason ?? ""}${I}.`);
  }
  for (const S of a.parameters)
    u.push(T`Parameter ${S.name} = ${ut(S.value)}${S.unit === "scalar" ? "" : " " + S.unit} (from ${S.source}).`);
  for (const S of a.notes)
    u.push(S);
  const A = /* @__PURE__ */ new Map();
  for (const S of d)
    A.set(S.reason, [...A.get(S.reason) ?? [], S.label]);
  for (const [S, I] of A)
    u.push(I.length <= 4 ? T`Not imported: ${I.join(", ")} (${S}).` : T`Not imported: ${I.length} objects (${S}): ${I.slice(0, 6).join(", ")} …`);
  return a.construction && u.push(T`${a.construction} construction objects, sketches and features inside bodies are part of the bodies above, not bodies of their own.`), b.length && u.push(T`Imported as meshes, not exact bodies (their exact shape does not read back the same once stored, so exact work on them would not be exact): ${b.slice(0, 8).join(", ")}${b.length > 8 ? " …" : ""}.`), i.hasGui || u.push(T("The file was saved without its view settings (GuiDocument.xml), so it has no colours.")), { fragment: l, report: u, steps: f, bodies: l.roots.length, features: h };
}
function Nx(e, t, n, o, s, r, i) {
  if (typeof o == "string" || o.bodies.length !== 1)
    return;
  const { solid: a } = o.bodies[0], { faces: c } = e.topology(a), l = s.nodes[r];
  if (c.length !== t.faceColors.length || l.kind === "mesh")
    return;
  const { looks: u } = Jl(c, t.faceColors, n);
  let f = [];
  if (l.kind === "exact-body")
    f = u.map(([h, d]) => ({ face: wr(r, h), color: d }));
  else
    try {
      const h = [];
      for (const [m, p] of u)
        h[m] = p;
      f = [...$m(e, i.lower(Y1(s, r), r, !0), a, h, (m) => Aa(t.placement.rotation, m).map((b, g) => b + t.placement.position[g])) ?? []].filter(([m]) => Zn(m)).slice(0, Mr).map(([m, p]) => ({ face: m, color: p }));
    } catch (h) {
      if (Re(h))
        throw h;
      return;
    }
  if (f.length)
    return s.nodes[r] = { ...l, looks: f }, f.length;
}
function _x(e, t, n, o, s, r, i, a) {
  const c = t.primitive, l = {}, u = (p, b) => {
    const g = Me();
    if (p.kind === "boolean") {
      const M = p.operands.map((x, $) => u(x, p.labels[$]).id);
      return l[g] = { id: g, name: b, color: o, transform: ys(p.placement), kind: "boolean", operation: p.operation, inputs: M };
    }
    const y = p.kind === "box" ? [p.size[0] / 2, p.size[1] / 2, p.size[2] / 2] : p.kind === "cylinder" ? [0, 0, p.height / 2] : [0, 0, 0], w = p.kind === "box" ? { kind: "box", size: [...p.size] } : p.kind === "cylinder" ? { kind: "cylinder", radius: p.radius, height: p.height, segments: 64 } : { kind: "sphere", radius: p.radius, segments: 64 };
    return l[g] = { id: g, name: b, color: o, transform: ys(Fn(p.placement, { position: y, rotation: [0, 0, 0, 1] })), ...w };
  }, f = u(c, n), h = (p) => [...p.unbound, ...p.kind === "boolean" ? p.operands.flatMap(h) : []], d = (p, b, g) => a.push({ body: n, feature: t.object.label, type: t.object.type, outcome: p, ...b ? { reason: b } : {}, ...g ? { difference: g } : {} }), m = c.kind === "boolean" ? T("Boolean") : c.kind;
  try {
    const p = r.lower({ ...i, nodes: l, roots: [f.id], sketches: {} }, f.id, !1), b = Mn(e, p, s), g = { volume: b.volume, box: b.box, mismatch: b.mismatch };
    if (!b.same) {
      d("stored", T`the ${m} differs from the stored shape`, g);
      return;
    }
    const y = h(c);
    d("replayed", y.length ? T`expressions kept as values: ${y.join("; ")}` : void 0, g);
    const w = { ...f, transform: ys(Fn(t.placement, c.kind === "boolean" ? c.placement : Fn(c.placement, { position: c.kind === "box" ? [c.size[0] / 2, c.size[1] / 2, c.size[2] / 2] : c.kind === "cylinder" ? [0, 0, c.height / 2] : [0, 0, 0], rotation: [0, 0, 0, 1] }))) };
    return { root: w, nodes: { ...l, [f.id]: w } };
  } catch (p) {
    if (Re(p))
      throw p;
    d("stored", T`the kernel could not build the ${m}: ${ga(p)}`);
    return;
  }
}
function kx(e, t, n, o, s, r, i, a, c) {
  const l = t.steps, u = [], f = { nodes: {}, sketches: {}, bindings: [], features: [], unbound: [] }, h = () => ({ ...c, nodes: { ...f.nodes }, sketches: { ...f.sketches }, roots: f.current ? [f.current] : [], ...c.parametric ? { parametric: { ...c.parametric, bindings: [...c.parametric.bindings, ...f.bindings] } } : {} }), d = (M) => {
    const x = r(M);
    return typeof x == "string" ? x : x.bodies.length !== 1 ? x.bodies.length ? T`its stored shape holds ${x.bodies.length} solids` : T("its stored shape holds no solid") : x.bodies[0].solid;
  }, m = (M, x, $) => {
    const E = d(M.shape);
    if (u.push({ body: n, feature: M.object.label, type: M.object.type, outcome: "stored", reason: x, ...$ ? { difference: $ } : {} }), typeof E == "string")
      return !1;
    const v = Me(), A = rn(e, E, M.object.label), S = Jm(e, A, M.object.label);
    return S ? (f.nodes = {}, f.sketches = {}, f.bindings = [], f.features = [], f.ends = [], f.fixedAttachments = [], f.nodes[v] = { id: v, name: `${M.object.label}`, color: o, transform: et(), kind: "exact-body", bodyVersion: 1, ...S }, f.current = v, !0) : (u[u.length - 1] = { ...u[u.length - 1], reason: T`${x}; its stored shape does not read back exactly, so the body is FreeCAD's result` }, !1);
  }, p = (M, x, $, E) => {
    if (!f.current && x.operation === "subtract")
      return { ok: !1, reason: E };
    const v = d(x.shape);
    if (typeof v == "string")
      return { ok: !1, reason: E };
    const A = Me(), S = { ...f.nodes };
    S[A] = { id: A, name: T`${M.object.label} (FreeCAD shape)`, color: o, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, v, M.object.label) };
    let I = A;
    if (f.current) {
      const k = Me();
      S[k] = { id: k, name: M.object.label, color: o, transform: et(), kind: "boolean", operation: x.operation, inputs: [f.current, A] }, I = k;
    }
    const N = { nodes: f.nodes, current: f.current };
    try {
      Object.assign(f, { nodes: S, current: I });
      let k;
      try {
        k = s.lower(h(), I, !1);
      } finally {
        Object.assign(f, N);
      }
      const C = Mn(e, k, $), P = { volume: C.volume, box: C.box, mismatch: C.mismatch };
      return C.same ? { ok: !0, state: { ...f, nodes: S, current: I }, difference: P, reason: E } : { ok: !1, reason: E, difference: P };
    } catch (k) {
      if (Re(k))
        throw k;
      return { ok: !1, reason: E };
    }
  }, b = (M, x, $) => {
    if (!f.current)
      return { ok: !1, reason: $ };
    let E;
    try {
      E = s.lower(h(), f.current, !1);
    } catch (P) {
      if (Re(P))
        throw P;
      return { ok: !1, reason: $ };
    }
    const v = (P) => {
      const _ = e.volume(x);
      return e.solidCount(P) ? e.components(P).filter((F) => e.volume(F) > 1e-9 * Math.max(_, 1)) : [];
    };
    let A, S;
    try {
      A = v(e.subtract(x, E)), S = v(e.subtract(E, x));
    } catch (P) {
      if (Re(P))
        throw P;
      return { ok: !1, reason: $ };
    }
    if (!A.length && !S.length || A.length + S.length > 64)
      return { ok: !1, reason: $ };
    const I = { ...f.nodes }, N = (P, _) => {
      const F = Me();
      return I[F] = { id: F, name: _, color: o, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, P, _) }, F;
    };
    let k = f.current;
    try {
      if (S.length) {
        const P = S.map((F, O) => N(F, T`${M.object.label}: removed ${O + 1}`)), _ = Me();
        I[_] = { id: _, name: M.object.label, color: o, transform: et(), kind: "boolean", operation: "subtract", inputs: [k, ...P] }, k = _;
      }
      if (A.length) {
        const P = A.map((F, O) => N(F, T`${M.object.label}: added ${O + 1}`)), _ = Me();
        I[_] = { id: _, name: M.object.label, color: o, transform: et(), kind: "boolean", operation: "union", inputs: [k, ...P] }, k = _;
      }
    } catch (P) {
      if (P instanceof B && !Re(P))
        return { ok: !1, reason: $ };
      throw P;
    }
    const C = { nodes: f.nodes, current: f.current };
    try {
      Object.assign(f, { nodes: I, current: k });
      let P;
      try {
        P = s.lower(h(), k, !1);
      } finally {
        Object.assign(f, C);
      }
      const _ = Mn(e, P, x), F = { volume: _.volume, box: _.box, mismatch: _.mismatch };
      return _.same ? { ok: !0, state: { ...f, nodes: I, current: k }, difference: F, reason: $ } : { ok: !1, reason: $, difference: F };
    } catch (P) {
      if (Re(P))
        throw P;
      return { ok: !1, reason: $ };
    }
  };
  let g = !0;
  for (const M of l) {
    const x = d(M.shape);
    if (typeof x == "string") {
      u.push({ body: n, feature: M.object.label, type: M.object.type, outcome: "stored", reason: x }), g = !1;
      break;
    }
    let $;
    M.kind === "other" ? $ = { ok: !1, reason: T`CrispCAD does not replay ${M.object.type.replace(/^PartDesign::/, "")} features yet` } : "problem" in M && M.problem ? $ = { ok: !1, reason: M.problem } : $ = M.kind === "fillet" || M.kind === "chamfer" ? Ox(e, M, f, h, s, x, o, i) : Cx(e, M, f, h, s, x, o);
    let E = "replayed";
    const v = "tool" in M ? M.tool : void 0;
    if (!$.ok && v) {
      const A = p(M, v, x, $.reason);
      A.ok && ($ = A, E = "tool");
    }
    if (!$.ok && f.current) {
      const A = b(M, x, $.reason);
      A.ok && ($ = A, E = "change");
    }
    if ($.ok)
      Object.assign(f, $.state), u.push({ body: n, feature: M.object.label, type: M.object.type, outcome: E, difference: $.difference, ...E !== "replayed" && $.reason ? { reason: $.reason } : {} });
    else if (!m(M, $.reason, $.difference)) {
      g = !1;
      break;
    }
  }
  const y = g ? u.map((M) => M.outcome).lastIndexOf("stored") : u.length, w = u.map((M, x) => x < y && M.outcome !== "stored" ? { ...M, outcome: "superseded" } : M);
  return a.push(...w), g && w.some((M) => M.outcome === "replayed" || M.outcome === "tool" || M.outcome === "change") ? f : void 0;
}
const ga = (e) => e instanceof Error ? e.message : String(e);
function Cx(e, t, n, o, s, r, i) {
  if ("problem" in t.loops)
    return { ok: !1, reason: t.loops.problem };
  if (t.kind === "pocket" && !n.current)
    return { ok: !1, reason: T("a pocket without a body before it") };
  const a = e.bbox(r), c = 2 * Math.hypot(a.max[0] - a.min[0], a.max[1] - a.min[1], a.max[2] - a.min[2]) + 10, l = Tx(t, c);
  if (!l.length)
    return { ok: !1, reason: T`CrispCAD does not replay a ${t.kind} of type ${t.type} (up to a face or shape)` };
  const u = Aa(t.plane.rotation, [0, 0, 1]), f = [t.length, t.length2, ...t.planeOffset ? [t.planeOffset] : []].filter((w) => w.unbound).map((w) => w.unbound), h = (w, M) => w[0] * M[0] + w[1] * M[1] + w[2] * M[2], d = h(u, t.plane.position), m = t.planeOffset?.value ?? 0, p = t.attachedTo ? (n.ends ?? []).find((w) => w.feature === t.attachedTo && Math.abs(Math.abs(h(w.normal, u)) - 1) < 1e-9 && Math.abs(h(w.normal, t.plane.position) - (w.value + (h(w.normal, u) > 0 ? m : -m))) < 1e-6 * Math.max(1, Math.abs(w.value), Math.abs(m))) : void 0, b = t.planeOffset?.expression, g = [...n.fixedAttachments ?? [], ...!p && !b && t.attachedLabel ? [{ feature: t.object.label, attachedTo: t.attachedLabel }] : []];
  let y;
  for (const w of l) {
    const M = Wn(w.from), x = Wn(w.to) - M, $ = t.plane.position.map((D, R) => D + u[R] * M), E = { ...ys(t.plane), position: $ }, v = mc(Ax(w.to, w.from)), A = mc(w.from), S = u0(t.loops.loops), I = {}, N = { ...n.nodes }, k = [], C = [];
    S.forEach((D, R) => {
      const L = Me(), U = Me();
      I[L] = { version: 1, id: L, name: (t.sketch?.label ?? T("Sketch")) + (S.length > 1 ? ` ${R + 1}` : ""), plane: "XY", profile: Ix(D) }, N[U] = { id: U, name: t.object.label + (S.length > 1 ? ` ${R + 1}` : ""), color: i, transform: { ...E, position: [...$] }, kind: "extrusion", featureVersion: 1, sketchId: L, distance: v ?? x, symmetric: !1 }, (A || p || b) && ["positionX", "positionY", "positionZ"].forEach((j, X) => {
        const K = [`${ut(t.plane.position[X])} mm`];
        A && Math.abs(u[X]) > 1e-12 ? K.push(`${ut(u[X])} * (${A})`) : Math.abs(u[X] * M) > 1e-12 && K.push(`${ut(u[X] * M)} mm`), p && Math.abs(p.normal[X]) > 1e-12 && K.push(`${ut(p.normal[X])} * ((${p.expression}) - ${ut(p.value)} mm)`), b && Math.abs(u[X]) > 1e-12 && K.push(`${ut(u[X])} * ((${b}) - ${ut(m)} mm)`), K.length > 1 && k.push({ nodeId: U, property: j, expression: K.join(" + ") });
      }), C.push(U);
    });
    let P = C[0];
    if (n.current || C.length > 1) {
      const D = Me();
      N[D] = { id: D, name: t.object.label, color: i, transform: et(), kind: "boolean", operation: t.kind === "pad" || !n.current ? "union" : "subtract", inputs: n.current ? [n.current, ...C] : C }, P = D;
    }
    const _ = p ? `(${p.expression})${h(p.normal, u) < 0 ? " * -1" : ""}` : void 0, F = _ && b ? `(${_}) + (${b})` : _ ?? (b ? `${ut(d - m)} mm + (${b})` : void 0), O = [...n.ends ?? []];
    for (const D of [w.from, w.to]) {
      const R = mc(D);
      !R && !F || O.push({ feature: t.object.name, normal: u, value: d + Wn(D), expression: `${F ?? `${ut(d)} mm`} + ${R ?? `${ut(Wn(D))} mm`}` });
    }
    const z = { ...n, nodes: N, sketches: { ...n.sketches, ...I }, bindings: [...n.bindings, ...k], current: P, unbound: [...n.unbound, ...f], ends: O, fixedAttachments: g };
    try {
      const D = { nodes: n.nodes, sketches: n.sketches, bindings: n.bindings, current: n.current };
      Object.assign(n, { nodes: z.nodes, sketches: z.sketches, bindings: z.bindings, current: z.current });
      let R;
      try {
        R = s.lower(o(), P, !1);
      } finally {
        Object.assign(n, D);
      }
      const L = Mn(e, R, r), U = { volume: L.volume, box: L.box, mismatch: L.mismatch };
      if (L.same)
        return { ok: !0, state: z, difference: U };
      y = { ok: !1, reason: T`the replayed ${t.kind} differs from the stored shape (tried: ${l.map((j) => j.label).join(", ")})`, difference: y && !y.ok && y.difference && y.difference.volume < U.volume ? y.difference : U };
    } catch (D) {
      if (Re(D))
        throw D;
      y = { ok: !1, reason: T`the kernel could not build the replayed ${t.kind}: ${ga(D)}` };
    }
  }
  return y;
}
function Ox(e, t, n, o, s, r, i, a) {
  if (!n.current)
    return { ok: !1, reason: T`a ${t.kind} without a body before it` };
  if (t.kind === "chamfer" && t.chamferType !== void 0 && !/^(0|Equal distance)$/i.test(t.chamferType))
    return { ok: !1, reason: T`CrispCAD replays chamfers of equal distances only (this one: ${t.chamferType})` };
  if (!(t.size.value > 0))
    return { ok: !1, reason: T`its size is ${ut(t.size.value)} mm` };
  const c = t.size.unbound ? [t.size.unbound] : [];
  let l;
  if (t.allEdges)
    l = "all";
  else {
    if (!t.edges.length)
      return { ok: !1, reason: T("it names no edges") };
    const m = t.baseShape ? a(t.baseShape) : void 0;
    if (!m)
      return { ok: !1, reason: T("the shape of the feature it rounds is not stored") };
    let p;
    try {
      p = R1(m);
    } catch (x) {
      if (x instanceof D1)
        return { ok: !1, reason: x.message };
      throw x;
    }
    let b, g;
    try {
      b = s.lower(o(), n.current, !0), g = e.topology(b);
    } catch (x) {
      if (Re(x))
        throw x;
      return { ok: !1, reason: T`the kernel could not build the body before it: ${ga(x)}` };
    }
    const y = e.bbox(b), w = Math.max(1, ...[0, 1, 2].map((x) => Math.max(Math.abs(y.min[x]), Math.abs(y.max[x])))), M = [];
    for (const x of t.edges) {
      const $ = /^Edge(\d+)$/.exec(x);
      if (!$)
        return { ok: !1, reason: T`it names ${x}, not an edge` };
      const E = p.edges[Number($[1]) - 1];
      if (!E)
        return { ok: !1, reason: T`${x} does not exist on the stored shape of the feature before it` };
      const v = Px(g, E, w);
      if (typeof v == "string")
        return { ok: !1, reason: v };
      const A = Sa(g, v);
      if (!A.reference)
        return { ok: !1, reason: A.reason === "seam" ? T`${x} is a seam` : T`${x} lies on a face without a stable name (a rounding made before it)` };
      M.push(A.reference);
    }
    l = { references: M };
  }
  const u = Me(), f = { id: u, name: t.object.label, color: i, transform: et(), kind: "exact-feature", featureVersion: 1, source: n.current, operation: t.kind, size: t.size.expression ?? t.size.value, edges: l }, h = { ...n, nodes: { ...n.nodes, [u]: f }, current: u, features: [...n.features, u], unbound: [...n.unbound, ...c] }, d = { nodes: n.nodes, current: n.current };
  try {
    Object.assign(n, { nodes: h.nodes, current: u });
    let m;
    try {
      m = s.lower(o(), u, !1);
    } finally {
      Object.assign(n, d);
    }
    const p = Mn(e, m, r), b = { volume: p.volume, box: p.box, mismatch: p.mismatch };
    return p.same ? { ok: !0, state: h, difference: b } : { ok: !1, reason: T`the replayed ${t.kind} differs from the stored shape`, difference: b };
  } catch (m) {
    if (Re(m))
      throw m;
    return { ok: !1, reason: T`the kernel could not build the replayed ${t.kind}: ${ga(m)}` };
  }
}
const pl = 1500, Fx = 6e4, pc = 48, rt = 0.2, zx = "#ccccd0", xe = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ge = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], sn = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Be = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Pt = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ue = (e) => Math.hypot(e[0], e[1], e[2]), Ft = (e) => {
  const t = Ue(e);
  return [e[0] / t, e[1] / t, e[2] / t];
}, de = (e) => String(Number(e.toPrecision(6)) + 0), er = (e) => `${de(e)} mm`, fh = (e) => Math.abs(e) < 1e-12 ? "0" : e.toExponential(1), uh = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function ep(e) {
  const t = Ft(e);
  for (const n of t)
    if (Math.abs(n) > 1e-9)
      return n < 0 ? Be(t, -1) : t;
  return t;
}
const pn = (e, t, n = 1e-6) => Ue(Pt(e, t)) <= n;
function Es(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return Ft(Pt(e, t));
}
function rf(e, t, n, o) {
  const s = [t[0], n[0], o[0], t[1], n[1], o[1], t[2], n[2], o[2]];
  return { position: [...e], rotation: Ea(s), scale: [1, 1, 1] };
}
function yo(e, t, n, o, s, r) {
  const i = [[o[0], s[0], r[0]], [o[1], s[1], r[1]], [o[2], s[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.acos(Math.max(-1, Math.min(1, (a - 1) / 2)));
  let l = t;
  if (c > 1e-12) {
    let u = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]];
    if (Ue(u) < 1e-9) {
      const f = [[i[0][0] + 1, i[0][1], i[0][2]], [i[1][0], i[1][1] + 1, i[1][2]], [i[2][0], i[2][1], i[2][2] + 1]], h = [0, 1, 2].map((d) => [f[0][d], f[1][d], f[2][d]]);
      u = h.reduce((d, m) => Ue(m) > Ue(d) ? m : d, h[0]);
    }
    l = e.rotate(t, Ft(u), c * 180 / Math.PI, [0, 0, 0]);
  }
  return Ue(n) > 0 ? e.translate(l, n) : l;
}
function nr(e) {
  if (e.curve === "line")
    return e.points.length >= 2;
  if (e.curve !== "bspline" || e.points.length < 2)
    return !1;
  const t = e.points[0], n = e.points[e.points.length - 1], o = ge(n, t), s = Ue(o);
  if (s < 1e-12)
    return !1;
  const r = Be(o, 1 / s);
  return e.points.every((i) => Ue(Dn(i, t, r)) <= 1e-7 * Math.max(1, s));
}
function mo(e, t) {
  const n = e.topology(t), o = n.faces.map(() => []);
  for (const i of n.edges)
    for (const a of i.faces)
      o[a]?.push(i.index);
  const s = e.bbox(t), r = Math.max(1, ...[0, 1, 2].map((i) => s.max[i] - s.min[i]));
  return { topology: n, faceEdges: o, span: r, tol: 1e-6 * r + 1e-7 };
}
const gl = (e, t) => e.faceEdges[t].flatMap((n) => e.topology.edges[n].points);
function ba(e, t, n, o) {
  let s = 1 / 0, r = -1 / 0;
  for (const i of gl(e, t)) {
    const a = xe(ge(i, n), o);
    s = Math.min(s, a), r = Math.max(r, a);
  }
  return [s, r];
}
const Dn = (e, t, n) => {
  const o = ge(e, t);
  return ge(o, Be(n, xe(o, n)));
};
function tp(e) {
  if (!e.axis)
    return !1;
  const t = e.axis.origin, n = Ft(e.axis.direction);
  return xe(e.normal, Dn(e.point, t, n)) < 0;
}
function Rx(e, t, n) {
  const o = Es(n), s = Pt(n, o), r = e.map((a) => {
    const c = Dn(a, t, n);
    return Ue(c) < 1e-12 ? NaN : Math.atan2(xe(c, s), xe(c, o));
  }).filter((a) => !Number.isNaN(a)).sort((a, c) => a - c);
  if (r.length < 3)
    return !1;
  let i = r[0] + 2 * Math.PI - r[r.length - 1];
  for (let a = 1; a < r.length; a++)
    i = Math.max(i, r[a] - r[a - 1]);
  return i < 40 * Math.PI / 180;
}
function Dx(e, t, n, o) {
  for (const s of e.faceEdges[t]) {
    const r = e.topology.edges[s];
    if (r.curve === "circle" && r.center && r.radius !== void 0 && Math.abs(xe(ge(r.center, n.origin), n.dir) - o) <= e.tol * 10)
      return r.radius;
  }
}
function np(e) {
  const { topology: t, tol: n } = e, o = t.faces, s = [], r = (c) => {
    const l = ep(c.axis.direction), u = c.axis.origin;
    return { dir: l, o: u, found: s.find((f) => pn(f.dir, l, 1e-6) && Ue(Dn(u, f.origin, f.dir)) <= n * 100) };
  }, i = [];
  for (const c of o) {
    if (c.surface !== "cylinder" && c.surface !== "cone" || !c.axis)
      continue;
    if (c.surface === "cone" && Ue(Dn(c.point, c.axis.origin, Ft(c.axis.direction))) <= n * 10) {
      i.push(c);
      continue;
    }
    if (!tp(c))
      continue;
    const { dir: l, o: u, found: f } = r(c);
    f ? f.faces.push(c.index) : s.push({ origin: ge(u, Be(l, xe(u, l))), dir: l, faces: [c.index] });
  }
  for (const c of i) {
    const l = r(c).found;
    l && e.faceEdges[c.index].some((u) => t.edges[u].faces.some((f) => l.faces.includes(f))) && l.faces.push(c.index);
  }
  const a = [];
  for (const c of s) {
    const l = [];
    for (const h of c.faces) {
      const d = o[h];
      let [m, p] = ba(e, h, c.origin, c.dir);
      if (d.surface === "cone" && p - m <= n * 10) {
        const M = m, x = Dx(e, h, c, M), $ = Ue(Dn(d.normal, [0, 0, 0], c.dir)), E = Math.abs(xe(d.normal, c.dir));
        if (x !== void 0 && E > 1e-9) {
          const v = xe(ge(d.point, c.origin), c.dir), A = M + Math.sign(v - M || 1) * x * $ / E;
          m = Math.min(M, A), p = Math.max(M, A);
        }
      }
      const b = (M) => {
        for (const E of e.faceEdges[h]) {
          const v = t.edges[E];
          if (v.curve === "circle" && v.center && v.radius !== void 0 && Math.abs(xe(ge(v.center, c.origin), c.dir) - M) <= n * 10)
            return v.radius;
        }
        if (d.surface === "cylinder")
          return d.radius;
        let x = 0, $ = 0;
        for (const E of gl(e, h))
          Math.abs(xe(ge(E, c.origin), c.dir) - M) <= n * 10 && (x += Ue(Dn(E, c.origin, c.dir)), $++);
        return $ ? x / $ : 0;
      }, g = d.surface === "cylinder" ? d.radius : b(m), y = d.surface === "cylinder" ? d.radius : b(p), w = l.find((M) => M.kind === d.surface && Math.abs(M.s0 - m) <= n * 10 && Math.abs(M.s1 - p) <= n * 10 && Math.abs(M.r0 - g) <= n * 10 && Math.abs(M.r1 - y) <= n * 10);
      w ? w.faces.push(h) : l.push({ kind: d.surface, faces: [h], s0: m, s1: p, r0: g, r1: y });
    }
    const u = l.filter((h) => Rx(h.faces.flatMap((d) => gl(e, d)), c.origin, c.dir));
    u.sort((h, d) => h.s0 - d.s0);
    const f = [];
    for (const h of u) {
      const d = f[f.length - 1];
      d && Math.abs(d[d.length - 1].s1 - h.s0) <= n * 10 ? d.push(h) : f.push([h]);
    }
    for (const h of f) {
      const d = h[0], m = h[h.length - 1], p = (O, z, D) => {
        if (O.kind === "cone" && D <= n * 10)
          return "tip";
        for (const R of O.faces)
          for (const L of e.faceEdges[R]) {
            const U = t.edges[L];
            if (!(U.curve !== "circle" || !U.center || Math.abs(xe(ge(U.center, c.origin), c.dir) - z) > n * 10))
              for (const j of U.faces) {
                if (O.faces.includes(j))
                  continue;
                const X = o[j];
                if (X.surface === "plane" && pn(X.normal, c.dir, 1e-6) && e.faceEdges[j].every((K) => {
                  const W = t.edges[K];
                  return W.curve === "circle" && W.center && Ue(Dn(W.center, c.origin, c.dir)) <= n * 10 && Math.abs(xe(ge(W.center, c.origin), c.dir) - z) <= n * 10;
                }))
                  return "floor";
              }
          }
        return "open";
      }, b = p(d, d.s0, d.r0), g = p(m, m.s1, m.r1);
      if (b !== "open" && g !== "open")
        continue;
      const y = b === "open" && (g !== "open" ? !0 : d.r0 > m.r1 + n * 10), w = y ? c.dir : Be(c.dir, -1), M = y ? d.s0 : m.s1, x = sn(c.origin, Be(c.dir, M)), E = (y ? h : [...h].reverse()).map((O) => y ? { kind: O.kind, from: O.s0 - M, to: O.s1 - M, r0: O.r0, r1: O.r1 } : { kind: O.kind, from: M - O.s1, to: M - O.s0, r0: O.r1, r1: O.r0 }), v = b === "open" && g === "open", A = m.s1 - d.s0, S = b === "tip" || g === "tip", I = [];
      let N = E;
      const k = (O, z, D) => !!z && O.kind === "cone" && z.kind === "cylinder" && Math.abs((D === "in" ? O.r0 - O.r1 : O.r1 - O.r0) - (O.to - O.from)) <= n * 100 && Math.abs((D === "in" ? O.r1 : O.r0) - z.r0) <= n * 100 && O.to - O.from > n * 100;
      k(N[0], N[1], "in") && (I.push({ at: "mouth", size: N[0].to - N[0].from }), N = N.slice(1));
      const C = N[N.length - 1];
      v && N.length > 1 && k(C, N[N.length - 2], "out") && (I.push({ at: "end", size: C.to - C.from }), N = N.slice(0, -1));
      let P;
      if (N.length >= 2 && N[0].kind === "cone" && N[1].kind === "cylinder" && N[0].r0 > N[0].r1 + n * 10 && N[0].r1 > n * 10 && Math.abs(N[0].r1 - N[1].r0) <= n * 100 && N[0].to - N[0].from > n * 10) {
        const O = N[0], z = O.to - O.from, D = O.r0 * z / (O.r0 - O.r1);
        (v || D <= A + n * 10) && (P = { radius: O.r0, depth: z, angle: 2 * Math.atan2(O.r0 - O.r1, z) * 180 / Math.PI }, N = N.slice(1));
      }
      let _;
      if (S && N.length >= 2) {
        const O = N[N.length - 1], z = N[N.length - 2];
        if (O.kind === "cone" && z.kind === "cylinder" && O.r1 <= n * 10 && O.r0 > n * 10 && Math.abs(O.r0 - z.r0) <= n * 100 && O.to - O.from > n * 10) {
          const D = O.to - O.from;
          _ = { radius: O.r0, depth: D, angle: 2 * Math.atan2(O.r0, D) * 180 / Math.PI, at: O.from }, N = N.slice(0, -1);
        }
      }
      const F = (!S || !!_) && N.length > 0 && N.every((O) => O.kind === "cylinder") && N.every((O, z) => z === 0 || O.r0 < N[z - 1].r0 - n * 10);
      a.push({ faces: h.flatMap((O) => O.faces), mouth: x, dir: w, segments: E, through: v, length: A, tip: S, plain: F, core: N, rims: I, ...P ? { countersink: P } : {}, ..._ ? { drillTip: _ } : {} });
    }
  }
  return a;
}
function af(e, t) {
  const n = Es(t.dir), o = Pt(t.dir, n), s = t.segments.map((r) => {
    const i = r.to - r.from, a = r.kind === "cylinder" ? e.cylinder(r.r0, i) : e.cone(Math.max(r.r0, 0), Math.max(r.r1, 0), i);
    return yo(e, a, sn(t.mouth, Be(t.dir, (r.from + r.to) / 2)), n, o, t.dir);
  });
  return s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function op(e) {
  return e.core.map((t, n) => ({ radius: t.r0, length: rt + (e.through && n === e.core.length - 1 ? e.length + rt : t.to) }));
}
function sp(e, t) {
  const n = Es(t.dir), o = Pt(t.dir, n), s = op(t).map((r) => yo(e, e.cylinder(r.radius, r.length), sn(t.mouth, Be(t.dir, r.length / 2 - rt)), n, o, t.dir));
  if (t.countersink) {
    const r = t.countersink.radius / Math.tan(t.countersink.angle * Math.PI / 360);
    s.push(yo(e, e.cone(t.countersink.radius, 0, r), sn(t.mouth, Be(t.dir, r / 2)), n, o, t.dir)), s.push(yo(e, e.cylinder(t.countersink.radius, rt), sn(t.mouth, Be(t.dir, -rt / 2)), n, o, t.dir));
  }
  return t.drillTip && s.push(yo(e, e.cone(t.drillTip.radius, 0, t.drillTip.depth), sn(t.mouth, Be(t.dir, t.drillTip.at + t.drillTip.depth / 2)), n, o, t.dir)), s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function cf(e, t) {
  const n = Es(t.dir), o = Pt(t.dir, n), s = af(e, t), r = t.segments[0].r0, i = yo(e, e.cylinder(r, rt), sn(t.mouth, Be(t.dir, -rt / 2)), n, o, t.dir);
  let a = e.union(s, i);
  if (t.through) {
    const c = t.segments[t.segments.length - 1];
    a = e.union(a, yo(e, e.cylinder(c.r1, rt), sn(t.mouth, Be(t.dir, t.length + rt / 2)), n, o, t.dir));
  }
  return a;
}
const Lx = (e) => `${e.through ? "T" : "B"}|${e.tip ? "P" : ""}|${e.segments.map((t) => `${t.kind[1]}${t.r0.toFixed(4)}/${t.r1.toFixed(4)}@${t.from.toFixed(4)}-${t.to.toFixed(4)}`).join(";")}${e.through ? `|${e.length.toFixed(4)}` : ""}`;
function hh(e, t, n) {
  const { topology: o } = e, s = e.faceEdges[t].map((a) => o.edges[a]).filter((a) => nr(a) && pn(Ft(ge(a.points[a.points.length - 1], a.points[0])), n, 1e-6)), r = /* @__PURE__ */ new Set();
  for (const a of s)
    for (const c of a.faces)
      c !== t && r.add(c);
  const i = [...r];
  if (i.length === 2 && i.every((a) => o.faces[a].surface === "plane"))
    return [i[0], i[1]];
}
function dh(e, t, n, o, s) {
  const r = Pt(t, o);
  if (Ue(r) < 1e-9)
    return;
  const i = xe(t, ge(e, s)), a = xe(o, ge(n, s)), c = xe(t, o), l = 1 - c * c, u = (i - c * a) / l, f = (a - c * i) / l;
  return sn(s, sn(Be(t, u), Be(o, f)));
}
function Bx(e, t) {
  const n = e.topology.faces[t], o = e.tol * 10;
  if (n.surface === "cylinder" && n.axis && n.radius) {
    const s = Ft(n.axis.direction), r = n.axis.origin, i = n.radius, a = hh(e, t, s);
    if (!a)
      return;
    const [c, l] = a.map((M) => e.topology.faces[M]), u = xe(ge(r, c.point), c.normal), f = xe(ge(r, l.point), l.normal);
    if (Math.abs(Math.abs(u) - i) > o || Math.abs(Math.abs(f) - i) > o || !pn(Pt(c.normal, l.normal), s, 1e-4) && Ue(Pt(c.normal, l.normal)) > 1e-9)
      return;
    const h = dh(c.point, c.normal, l.point, l.normal, r);
    if (!h)
      return;
    const d = ge(r, Be(c.normal, u)), m = ge(r, Be(l.normal, f));
    if (Ue(Dn(h, r, s)) < 1e-9)
      return;
    const p = sn(r, Be(Ft(Dn(h, r, s)), i)), [b, g] = ba(e, t, r, s), y = (M) => ge(M, Be(s, xe(ge(M, r), s))), w = y(h);
    return { kind: "fillet", face: t, size: i, corner: w, dir: s, s0: b, s1: g, convex: !tp(n), points: [w, y(d), y(m)], arcMiddle: y(p) };
  }
  if (n.surface === "plane") {
    const s = e.faceEdges[t].map((v) => e.topology.edges[v]).filter(nr);
    if (s.length !== 4)
      return;
    const r = [...s].sort((v, A) => A.length - v.length), i = Ft(ge(r[0].points[r[0].points.length - 1], r[0].points[0])), a = hh(e, t, i);
    if (!a)
      return;
    const [c, l] = a.map((v) => e.topology.faces[v]);
    if (pn(c.normal, n.normal, 1e-6) || pn(l.normal, n.normal, 1e-6))
      return;
    const u = r[0].points[0], f = dh(c.point, c.normal, l.point, l.normal, u);
    if (!f)
      return;
    const h = (v) => {
      const A = s.find((S) => S.faces.includes(v) && pn(Ft(ge(S.points[S.points.length - 1], S.points[0])), i, 1e-6));
      return A ? A.points[0] : void 0;
    }, d = h(a[0]), m = h(a[1]);
    if (!d || !m)
      return;
    const p = (v) => ge(v, Be(i, xe(ge(v, u), i))), b = p(f), g = p(d), y = p(m), w = Ue(ge(g, b)), M = Ue(ge(y, b)), x = xe(n.normal, ge(b, g)) > 0, [$, E] = ba(e, t, u, i);
    return { kind: "chamfer", face: t, size: Math.min(w, M), ...Math.abs(w - M) > o ? { size2: Math.max(w, M) } : {}, corner: b, dir: i, s0: $, s1: E, convex: x, points: [b, g, y] };
  }
}
function mh(e, t) {
  const n = t.points[0], o = t.dir, s = xe(Pt(ge(t.points[1], n), ge(t.points[2], n)), o), [r, i] = s >= 0 ? [t.points[1], t.points[2]] : [t.points[2], t.points[1]], a = Ft(ge(r, n)), c = Ft(Pt(o, a)), l = (m) => [xe(ge(m, n), a), xe(ge(m, n), c)], u = l(r), f = l(i), h = t.arcMiddle ? [{ kind: "line", to: u }, { kind: "arc", via: l(t.arcMiddle), to: f }, { kind: "line", to: [0, 0] }] : [{ kind: "line", to: u }, { kind: "line", to: f }, { kind: "line", to: [0, 0] }], d = e.profile.path([0, 0], h);
  return yo(e, e.extrude(d, t.s1 - t.s0), sn(n, Be(o, t.s0)), a, c, o);
}
const zs = (e, t, n) => Math.hypot(e[0] - t[0], e[1] - t[1]) <= n;
function ya(e) {
  if (e.kind === "circle")
    return Math.PI * e.radius * e.radius;
  let t = 0;
  const n = e.points.length;
  for (let o = 0; o < n; o++) {
    const s = e.points[o], r = e.points[(o + 1) % n], i = e.bulges[o] ?? 0;
    if (t += (s[0] * r[1] - r[0] * s[1]) / 2, i) {
      const a = Math.hypot(r[0] - s[0], r[1] - s[1]), c = 4 * Math.atan(Math.abs(i)), l = a / (2 * Math.sin(c / 2));
      t += Math.sign(i) * l * l / 2 * (c - Math.sin(c));
    }
  }
  return t;
}
function Ra(e) {
  if (e.kind === "circle")
    return e;
  let t = e.points, n = e.bulges;
  if (ya(e) < 0) {
    const s = t.length;
    t = [...t].reverse(), n = t.map((r, i) => -(e.bulges[(s - 2 - i + s) % s] ?? 0));
  }
  let o = 0;
  return t.forEach((s, r) => {
    const i = t[o];
    (s[0] < i[0] - 1e-7 || Math.abs(s[0] - i[0]) <= 1e-7 && s[1] < i[1]) && (o = r);
  }), { kind: "outline", points: [...t.slice(o), ...t.slice(0, o)], bulges: [...n.slice(o), ...n.slice(0, o)] };
}
function Mi(e, t, n) {
  return e.kind !== t.kind ? !1 : e.kind === "circle" && t.kind === "circle" ? zs(e.center, t.center, n) && Math.abs(e.radius - t.radius) <= n : e.kind !== "outline" || t.kind !== "outline" || e.points.length !== t.points.length ? !1 : e.points.every((o, s) => zs(o, t.points[s], n) && Math.abs((e.bulges[s] ?? 0) - (t.bulges[s] ?? 0)) <= 1e-6);
}
function rp(e) {
  if (e.kind === "circle")
    return Array.from({ length: 64 }, (o, s) => [e.center[0] + e.radius * Math.cos(s * Math.PI / 32), e.center[1] + e.radius * Math.sin(s * Math.PI / 32)]);
  const t = [], n = e.points.length;
  for (let o = 0; o < n; o++) {
    const s = e.points[o], r = e.points[(o + 1) % n], i = e.bulges[o] ?? 0;
    if (t.push(s), !i)
      continue;
    const a = 4 * Math.atan(i), c = Math.hypot(r[0] - s[0], r[1] - s[1]), l = c / (2 * Math.sin(Math.abs(a) / 2)), u = [(s[0] + r[0]) / 2, (s[1] + r[1]) / 2], f = -(r[1] - s[1]) / c, h = (r[0] - s[0]) / c, d = l * Math.cos(Math.abs(a) / 2) * Math.sign(a), m = [u[0] + f * d, u[1] + h * d], p = Math.atan2(s[1] - m[1], s[0] - m[0]);
    for (let b = 1; b < 16; b++) {
      const g = p + a * b / 16;
      t.push([m[0] + l * Math.cos(g), m[1] + l * Math.sin(g)]);
    }
  }
  return t;
}
function Ux(e, t) {
  let n = !1;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
    const r = t[o], i = t[s];
    r[1] > e[1] != i[1] > e[1] && e[0] < (i[0] - r[0]) * (e[1] - r[1]) / (i[1] - r[1]) + r[0] && (n = !n);
  }
  return n;
}
function ph(e, t) {
  if (e.kind === "circle")
    return [...e.center];
  const n = rp(Ra(e));
  let o = 0, s = -1;
  for (let l = 0; l < n.length; l++) {
    const u = n[l], f = n[(l + 1) % n.length], h = Math.hypot(f[0] - u[0], f[1] - u[1]);
    h > s && (s = h, o = l);
  }
  const r = n[o], i = n[(o + 1) % n.length], a = s, c = Math.max(t * 100, Math.min(a * 0.01, 0.01));
  return [(r[0] + i[0]) / 2 - (i[1] - r[1]) / a * c, (r[1] + i[1]) / 2 + (i[0] - r[0]) / a * c];
}
const bl = (e, t) => t.kind === "circle" ? Math.hypot(e[0] - t.center[0], e[1] - t.center[1]) < t.radius : Ux(e, rp(t)), gh = (e, t) => t.some((n) => bl(e, n.outer) && !n.inner.some((o) => bl(e, o)));
function ip(e, t, n, o, s) {
  const { topology: r } = e, i = (u) => [xe(u, n), xe(u, o)], a = [], c = [];
  for (const u of e.faceEdges[t]) {
    const f = r.edges[u], h = f.points;
    if (f.curve === "circle" && f.center && f.radius !== void 0) {
      if (f.closed) {
        c.push({ kind: "circle", center: i(f.center), radius: f.radius });
        continue;
      }
      const d = i(f.center), m = i(h[0]), p = i(h[h.length - 1]), b = i(h[Math.floor(h.length / 2)]), g = ($) => Math.atan2($[1] - d[1], $[0] - d[0]), y = ($) => ($ % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), w = y(g(p) - g(m)), x = y(g(b) - g(m)) < w ? w : -(2 * Math.PI - w);
      a.push({ a: m, b: p, bulge: Math.tan(x / 4) });
    } else if (nr(f))
      a.push({ a: i(h[0]), b: i(h[h.length - 1]), bulge: 0 });
    else
      throw new Error(T`its section holds a ${f.curve} curve, which an outline cannot hold`);
  }
  const l = /* @__PURE__ */ new Set();
  for (let u = 0; u < a.length; u++) {
    if (l.has(u))
      continue;
    l.add(u);
    const f = [a[u].a], h = [a[u].bulge];
    let d = a[u].b;
    for (let m = 0; m < a.length && !zs(d, f[0], s * 100); m++) {
      let p = -1, b = !1;
      for (let y = 0; y < a.length && p < 0; y++)
        l.has(y) || (zs(a[y].a, d, s * 100) ? p = y : zs(a[y].b, d, s * 100) && (p = y, b = !0));
      if (p < 0)
        throw new Error(T("its section does not close"));
      l.add(p);
      const g = a[p];
      f.push(b ? g.b : g.a), h.push(b ? -g.bulge : g.bulge), d = b ? g.a : g.b;
    }
    if (!zs(d, f[0], s * 100))
      throw new Error(T("its section does not close"));
    c.push(Ra({ kind: "outline", points: f, bulges: h }));
  }
  return c;
}
function wi(e, t, n, o, s) {
  let r;
  if (t.kind === "circle")
    r = e.profile.translate(e.profile.circle(t.radius), t.center);
  else {
    const i = Ra(t), a = i.points, c = a.length, l = [];
    for (let u = 0; u < c; u++) {
      const f = a[u], h = a[(u + 1) % c], d = i.bulges[u] ?? 0;
      if (!d) {
        l.push({ kind: "line", to: h });
        continue;
      }
      const m = 4 * Math.atan(d), p = Math.hypot(h[0] - f[0], h[1] - f[1]), b = p / (2 * Math.sin(Math.abs(m) / 2)), g = [(f[0] + h[0]) / 2, (f[1] + h[1]) / 2], y = -(h[1] - f[1]) / p, w = (h[0] - f[0]) / p, M = b * Math.cos(Math.abs(m) / 2) * Math.sign(m), x = [g[0] + y * M, g[1] + w * M], $ = Math.atan2(f[1] - x[1], f[0] - x[0]) + m / 2;
      l.push({ kind: "arc", via: [x[0] + b * Math.cos($), x[1] + b * Math.sin($)], to: h });
    }
    r = e.profile.path(a[0], l);
  }
  return yo(e, e.extrude(r, s), Be(n.d, o), n.u, n.v, n.d);
}
function jx(e, t, n) {
  let o = t;
  const s = [];
  for (let r = 0; r < 12; r++) {
    const i = mo(e, o), { topology: a, tol: c } = i, l = e.volume(o);
    let u = !1;
    for (const f of a.faces) {
      if (f.surface !== "plane" || Math.abs(xe(f.normal, n)) > 1e-6)
        continue;
      const h = Ft(f.normal), d = xe(f.point, h), m = /* @__PURE__ */ new Set();
      for (const v of i.faceEdges[f.index])
        for (const A of a.edges[v].faces)
          A !== f.index && m.add(A);
      if (!m.size)
        continue;
      const p = [...m];
      if (!p.every((v) => {
        const A = a.faces[v];
        return A.surface === "plane" ? Math.abs(xe(A.normal, h)) < 1e-6 : A.surface === "cylinder" && A.axis ? pn(A.axis.direction, h, 1e-6) : !1;
      }))
        continue;
      const g = p.map((v) => ba(i, v, [0, 0, 0], h)), y = g.every(([v, A]) => v >= d - c * 10 && A > d + c * 10), w = !y && g.every(([v, A]) => A <= d + c * 10 && v < d - c * 10);
      if (!y && !w)
        continue;
      const { u: M, v: x } = yl(i, h);
      let $;
      try {
        $ = ip(i, f.index, M, x, c);
      } catch {
        continue;
      }
      if ($.length !== 1)
        continue;
      const E = $[0];
      if (y) {
        const v = Math.min(...g.map(([, S]) => S)), A = v - d;
        if (!(A > c * 10))
          continue;
        try {
          const S = wi(e, E, { d: h, u: M, v: x }, d, A), I = wi(e, E, { d: h, u: M, v: x }, d, A + rt), N = e.union(o, S);
          if (!Mn(e, e.subtract(N, I), o).same)
            continue;
          o = N, s.push({ kind: "pocket", frame: { d: h, u: M, v: x }, loop: E, from: v, distance: A }), u = !0;
          break;
        } catch (S) {
          if (Re(S))
            throw S;
          continue;
        }
      } else {
        const v = Math.max(...g.map(([I]) => I)), A = d - v;
        if (!(A > c * 10))
          continue;
        let S = 1 / 0;
        for (const I of a.edges)
          for (const N of I.points)
            S = Math.min(S, xe(N, h));
        if (v <= S + c * 10)
          continue;
        try {
          const I = wi(e, E, { d: h, u: M, v: x }, v, A);
          if (e.volume(I) >= 0.5 * l)
            continue;
          const N = wi(e, E, { d: h, u: M, v: x }, v, A + rt), k = e.subtract(o, N);
          if (!Mn(e, e.union(k, I), o).same)
            continue;
          o = k, s.push({ kind: "boss", frame: { d: h, u: M, v: x }, loop: E, from: v, distance: A }), u = !0;
          break;
        } catch (I) {
          if (Re(I))
            throw I;
          continue;
        }
      }
    }
    if (!u)
      break;
  }
  return { base: o, features: s };
}
function bh(e, t, n, o, s, r, i) {
  const [, a] = e.splitByPlane(t, n, r), c = mo(e, a), { topology: l } = c, u = [];
  for (const f of l.faces) {
    if (f.surface !== "plane" || xe(f.normal, n) < 1 - 1e-9 || Math.abs(xe(f.point, n) - r) > i * 10)
      continue;
    const h = ip(c, f.index, o, s, i);
    h.length && (h.sort((d, m) => Math.abs(ya(m)) - Math.abs(ya(d))), u.push({ outer: h[0], inner: h.slice(1) }));
  }
  return u;
}
function xi(e, t, n) {
  return e.topology.faces.map((o) => n.has(o.index) ? "wall" : o.surface === "plane" ? pn(o.normal, t, 1e-7) ? "cap" : Math.abs(xe(o.normal, t)) < 1e-7 ? "wall" : "blend" : (o.surface === "cylinder" || o.surface === "extrusion") && o.axis && pn(o.axis.direction, t, 1e-7) ? "wall" : o.surface === "cylinder" ? "blend" : "other");
}
function yh(e) {
  const t = [], n = (o) => {
    const s = ep(o);
    t.some((r) => pn(r, s, 1e-7)) || t.push(s);
  };
  for (const o of e.topology.faces)
    o.surface === "plane" && n(o.normal);
  for (const o of e.topology.faces)
    o.surface === "cylinder" && o.axis && n(o.axis.direction);
  return t.slice(0, 24);
}
function vi(e, t, n) {
  const o = [];
  return e.topology.faces.forEach((s, r) => {
    if (n[r] === "cap") {
      const i = xe(s.point, t);
      o.some((a) => Math.abs(a - i) <= e.tol * 10) || o.push(i);
    }
  }), o.sort((s, r) => s - r);
}
function yl(e, t) {
  const n = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], o = n.findIndex((i) => pn(i, t, 1e-9));
  if (o >= 0) {
    const i = n[(o + 1) % 3];
    return { u: i, v: Pt(t, i) };
  }
  let s;
  for (const i of e.topology.faces)
    i.surface === "plane" && Math.abs(xe(i.normal, t)) < 1e-7 && (!s || i.area > s.area) && (s = i);
  const r = s ? Ft(Pt(s.normal, t)) : Es(t);
  return { u: r, v: Pt(t, r) };
}
function ap(e, t) {
  let n = t.slice(0, 36);
  for (let o = 2; e.used.has(n); o++)
    n = `${t.slice(0, 32)}_${o}`;
  return e.used.add(n), n;
}
function Yn(e, t, n) {
  const o = ap(e, t);
  return e.parameters[o] = { expression: er(n), unit: "mm" }, o;
}
function Mh(e, t, n) {
  const o = Math.abs(n - Math.round(n * 10) / 10) < 1e-3 ? Math.round(n * 10) / 10 : n, s = ap(e, t);
  return e.parameters[s] = { expression: `${de(o)} deg`, unit: "deg" }, s;
}
function Gx(e, t) {
  const n = (o) => {
    if (o.kind === "circle")
      return { kind: "circle", id: Me(), center: [o.center[0], t ? -o.center[1] : o.center[1]], radius: o.radius, segments: 64 };
    const s = o.points.map((a) => [a[0], t ? -a[1] : a[1]]), r = o.bulges.map((a) => t ? -a : a), i = Ra({ kind: "outline", points: s, bulges: r });
    return { kind: "outline", id: Me(), points: i.points.map((a) => [a[0], a[1]]), bulges: [...i.bulges] };
  };
  return e.length === 1 ? n(e[0]) : { kind: "region", id: Me(), loops: e.map(n) };
}
function ss(e, t, n, o, s, r, i, a = !1) {
  const c = Me(), l = Me(), { d: u, u: f, v: h } = s, d = Gx(o, a);
  e.sketches[c] = { version: 1, id: c, name: t, plane: "XY", profile: d };
  const m = a ? Be(u, -1) : u, p = a ? Be(h, -1) : h;
  return e.nodes[l] = { id: l, name: t, color: n, transform: rf(Be(u, r), f, p, m), kind: "extrusion", featureVersion: 1, sketchId: c, distance: i, symmetric: !1 }, l;
}
function Lo(e, t, n, o, s) {
  if (s.length === 1)
    return s[0];
  const r = Me();
  return e.nodes[r] = { id: r, name: t, color: n, transform: et(), kind: "boolean", operation: o, inputs: s }, r;
}
function Vx(e, t, n, o, s, r) {
  const i = Me(), a = Me(), c = Es(o.dir), l = Pt(o.dir, c);
  return e.sketches[i] = { version: 1, id: i, name: t, plane: "XY", profile: { kind: "circle", id: Me(), radius: s, segments: 64 } }, e.nodes[a] = { id: a, name: t, color: n, transform: rf(ge(o.mouth, Be(o.dir, rt)), c, l, o.dir), kind: "extrusion", featureVersion: 1, sketchId: i, distance: r, symmetric: !1 }, a;
}
function wh(e, t, n, o, s, r, i, a, c, l, u) {
  const f = s === "tip" ? -0.02 : -0.1;
  let h = s === "tip" ? e.drillTipSketch : e.countersinkSketch;
  h || (h = Me(), e.sketches[h] = { version: 1, id: h, name: s === "tip" ? T("Drill point cone") : T("Countersink cone"), plane: "XZ", profile: { kind: "outline", id: Me(), points: [[0, f], [1, f], [1, 0], [0, 1]], bulges: [0, 0, 0, 0] } }, s === "tip" ? e.drillTipSketch = h : e.countersinkSketch = h);
  const d = Me(), m = Es(o.dir), p = Pt(o.dir, m), b = { ...rf(r, m, p, o.dir), scale: [i, i, a] };
  e.nodes[d] = { id: d, name: t, color: n, transform: b, kind: "revolution", featureVersion: 1, sketchId: h, angle: 360, axisOffset: 0 };
  const g = `(${c} / 2) / (1 mm)`, y = `(${c} / (2 * tan(${l} / 2))) / (1 mm)`;
  return e.bindings.push({ nodeId: d, property: "scaleX", expression: g }, { nodeId: d, property: "scaleY", expression: g }, { nodeId: d, property: "scaleZ", expression: y }), u && ["positionX", "positionY", "positionZ"].forEach((w, M) => {
    Math.abs(o.dir[M]) > 1e-12 && e.bindings.push({ nodeId: d, property: w, expression: `${er(o.mouth[M])} + ${de(o.dir[M])} * ${u}` });
  }), d;
}
function io(e) {
  if (e.kind === "circle")
    return T`circle Ø${de(e.radius * 2)} mm`;
  const t = e.points.length, n = e.bulges.filter((o) => Math.abs(o) > 1e-12).length;
  if (t === 4 && !n) {
    const o = e.points.map((r, i) => {
      const a = e.points[(i + 1) % 4];
      return [a[0] - r[0], a[1] - r[1]];
    });
    if (o.every((r, i) => {
      const a = o[(i + 1) % 4];
      return Math.abs(r[0] * a[0] + r[1] * a[1]) <= 1e-6 * Math.hypot(...r) * Math.hypot(...a);
    }))
      return T`rectangle ${de(Math.hypot(...o[0]))} × ${de(Math.hypot(...o[1]))} mm`;
  }
  return n ? T`outline of ${t - n} straight sides and ${n} arcs` : T`outline of ${t} sides`;
}
function Xx(e) {
  if (e.kind !== "outline")
    return [];
  const t = [];
  return e.points.forEach((n, o) => {
    const s = e.points[(o + 1) % e.points.length], r = e.bulges[o];
    if (!r)
      return;
    const i = 4 * Math.atan(Math.abs(r)), a = Math.hypot(s[0] - n[0], s[1] - n[1]) / (2 * Math.sin(i / 2));
    t.some((c) => Math.abs(c - a) < 1e-6) || t.push(a);
  }), t;
}
function Hx(e, t, n) {
  if (typeof e.removeFillets != "function")
    return;
  const o = [];
  for (const m of n.topology.faces)
    if (m.surface === "cylinder" && m.radius)
      o.push({ point: m.point, radius: m.radius, surface: m.surface });
    else if (m.surface !== "plane" && m.surface !== "cylinder") {
      let p = 1 / 0;
      const b = [];
      for (const g of n.faceEdges[m.index]) {
        const y = n.topology.edges[g];
        y.curve === "circle" && y.radius !== void 0 && (!y.closed && y.radius < p ? p = y.radius : y.closed && b.push(y.radius));
      }
      if (!Number.isFinite(p) && b.length >= 2) {
        const g = Math.max(...b) - Math.min(...b);
        g > n.tol * 10 && (p = g);
      }
      Number.isFinite(p) && p > n.tol * 10 && o.push({ point: m.point, radius: p, surface: m.surface });
    }
  if (!o.length)
    return;
  let s;
  try {
    s = e.removeFillets(t, void 0, { partial: !0 });
  } catch (m) {
    if (Re(m))
      throw m;
    return;
  }
  if (!e.isValid(s) || Mn(e, s, t).same)
    return;
  const r = mo(e, s), i = Math.max(n.tol * 20, 1e-4), a = o.filter((m) => !r.topology.faces.some((p) => p.surface === m.surface && p.radius !== void 0 && Math.abs(p.radius - m.radius) <= i)), c = a.length ? a : o, l = (m) => {
    const p = m.points[0], b = m.points[m.points.length - 1];
    return m.points.length <= 2 || nr(m) ? [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2, (p[2] + b[2]) / 2] : m.points[Math.floor(m.points.length / 2)];
  }, u = n.topology.edges.map((m) => ({ a: m.points[0], b: m.points[m.points.length - 1], mid: l(m), curve: m.curve, center: m.center, radius: m.radius })), f = (m, p) => Ue(ge(m, p)) <= i, h = (m) => {
    const p = m.points[0], b = m.points[m.points.length - 1], g = l(m);
    return u.some((y) => m.curve === "circle" && y.curve === "circle" && m.center && y.center && m.radius !== void 0 && y.radius !== void 0 && m.closed ? f(m.center, y.center) && Math.abs(m.radius - y.radius) <= i : f(g, y.mid) && (f(p, y.a) && f(b, y.b) || f(p, y.b) && f(b, y.a)));
  }, d = [];
  for (const m of r.topology.edges) {
    if (!m.points.length || h(m))
      continue;
    const p = m.points[0], b = m.points[m.points.length - 1], g = l(m);
    let y = c[0], w = 1 / 0;
    for (const M of c) {
      const x = Math.min(Ue(ge(g, M.point)), Ue(ge(p, M.point)), Ue(ge(b, M.point)));
      x < w && (w = x, y = M);
    }
    d.push({ radius: y.radius, a: p, b, mid: g, curve: m.curve, ...m.center ? { center: m.center } : {}, ...m.radius !== void 0 ? { edgeRadius: m.radius } : {} });
  }
  return d.length ? { sharp: s, edges: d } : void 0;
}
function Kx(e, t, n, o, s, r, i, a, c, l) {
  const u = /* @__PURE__ */ new Map();
  for (const b of o) {
    const g = b.radius.toFixed(4);
    u.set(g, [...u.get(g) ?? [], b]);
  }
  let f = n, h = l;
  const d = [], m = [], p = (b, g) => Ue(ge(b, g)) <= c * 20;
  for (const b of u.values()) {
    const g = b[0].radius, y = i.lower($s(t, f), f, !0), w = e.topology(y), M = [];
    for (const E of b) {
      const v = w.edges.filter((A) => {
        if (!A.points.length)
          return !1;
        if (E.curve === "circle" && E.center && E.edgeRadius !== void 0)
          return A.curve === "circle" && !!A.center && A.radius !== void 0 && p(A.center, E.center) && Math.abs(A.radius - E.edgeRadius) <= c * 20;
        const S = A.points[0], I = A.points[A.points.length - 1], N = A.points.length <= 2 || nr(A) ? [(S[0] + I[0]) / 2, (S[1] + I[1]) / 2, (S[2] + I[2]) / 2] : A.points[Math.floor(A.points.length / 2)];
        return p(N, E.mid) && (p(S, E.a) && p(I, E.b) || p(S, E.b) && p(I, E.a));
      });
      if (!v.length)
        throw new Error(T`the edge of a ${"fillet"} was not found on the rebuilt part`);
      for (const A of v) {
        const S = Sa(w, A.index);
        if (!S.reference)
          throw new Error(T`an edge of a ${"fillet"} has no stable name on the rebuilt part`);
        M.some((I) => JSON.stringify(I) === JSON.stringify(S.reference)) || M.push(S.reference);
      }
    }
    const x = Yn(t, a(`fillet${++h}_r`), g), $ = Me();
    t.nodes[$] = { id: $, name: T`Fillet R${de(g)}`, color: r, transform: et(), kind: "exact-feature", featureVersion: 1, source: f, operation: "fillet", size: x, edges: { references: M } }, f = $, d.push($), m.push({ body: s, kind: "fillet", label: T`R${de(g)} mm on ${M.length} edges`, parameters: [x], outcome: "rebuilt" });
  }
  return { root: f, ids: d, features: m };
}
function Wx(e, t, n, o, s, r, i) {
  const a = mo(e, t), c = a.topology.faces.length, l = [], u = (G, H) => {
    const te = Me();
    return { root: te, nodes: { [te]: { id: te, name: n, color: o, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, t, n) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: n, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: G }], body: { name: n, outcome: "imported", faces: c, leftover: c, reason: G, ...H ? { difference: H } : {} }, exactFeatures: [] };
  };
  if (c > pl)
    return u(T`it has ${c} faces; features are recognised in parts of up to ${pl}`);
  const f = (G) => i + G, h = performance.now() + Fx, d = [], m = [], p = [];
  for (const G of np(a))
    try {
      p.push({ hole: G, fill: af(e, G), cutter: G.plain && !G.rims.length ? sp(e, G) : cf(e, G) });
    } catch (H) {
      if (Re(H))
        throw H;
      m.push({ hole: G, reason: H instanceof Error ? H.message : String(H) });
    }
  const b = (G) => {
    try {
      return Mn(e, e.subtract(e.union(t, ...G.map((H) => H.fill)), ...G.map((H) => H.cutter)), t).same;
    } catch (H) {
      if (Re(H))
        throw H;
      return !1;
    }
  };
  if (p.length && b(p))
    d.push(...p);
  else
    for (const G of p) {
      if (performance.now() > h) {
        m.push({ hole: G.hole, reason: T("not checked: the time for recognising this body ran out") });
        continue;
      }
      b([G]) ? d.push(G) : m.push({ hole: G.hole, reason: T("cutting it again does not give the imported shape (something else lies along its line)") });
    }
  let g = t;
  if (d.length)
    try {
      g = e.union(t, ...d.map((G) => G.fill));
    } catch (G) {
      if (Re(G))
        throw G;
      d.length = 0, g = t;
    }
  const y = d.length ? mo(e, g) : a;
  let w, M = T("no flat faces to extrude from"), x = [], $ = g, E = [], v = [];
  const A = yh(y).map((G) => {
    const H = xi(y, G, /* @__PURE__ */ new Set());
    return { d: G, roles: H, others: H.filter((te) => te === "other").length, blends: H.filter((te) => te === "blend").length, levels: vi(y, G, H).length };
  }).sort((G, H) => G.others - H.others || G.blends - H.blends || G.levels - H.levels);
  for (const G of A.slice(0, 4)) {
    const H = jx(e, g, G.d), te = H.features.length ? H.base : g, Q = H.features.length ? mo(e, te) : y, ae = H.features.length ? xi(Q, G.d, /* @__PURE__ */ new Set()) : G.roles, be = ae.filter((ue) => ue === "other").length;
    if (be) {
      M = T`${be} of its faces are neither flat nor cylinders along one direction`;
      continue;
    }
    const Te = [];
    let Ye = 0;
    if (ae.forEach((ue, tt) => {
      if (ue !== "blend")
        return;
      const me = Bx(Q, tt);
      me ? Te.push(me) : Ye++;
    }), Ye) {
      M = T`${Ye} of its faces are curved or sloped in a way not recognised (not a fillet or chamfer of a straight edge between two flat faces)`;
      continue;
    }
    let Ve = te;
    if (Te.length)
      try {
        const ue = Te.filter((me) => me.convex).map((me) => mh(e, me)), tt = Te.filter((me) => !me.convex).map((me) => mh(e, me));
        ue.length && (Ve = e.union(Ve, ...ue)), tt.length && (Ve = e.subtract(Ve, ...tt));
      } catch (ue) {
        if (Re(ue))
          throw ue;
        M = T`its fillets and chamfers could not be filled to sharp edges: ${ue instanceof Error ? ue.message : String(ue)}`;
        continue;
      }
    const ee = Te.length ? mo(e, Ve) : Q, ne = xi(ee, G.d, /* @__PURE__ */ new Set()), ye = ne.filter((ue) => ue !== "cap" && ue !== "wall").length;
    if (ye) {
      M = T`${ye} of its faces remain after filling its fillets and chamfers (corners where roundings meet)`;
      continue;
    }
    const he = vi(ee, G.d, ne);
    if (he.length < 2) {
      M = T("it has no flat faces across the direction to extrude along");
      continue;
    }
    if (he.length - 1 > pc) {
      M = T`it has ${he.length - 1} levels; at most ${pc} are recognised`;
      continue;
    }
    const { u: Ie, v: je } = yl(ee, G.d);
    try {
      const ue = he.slice(0, -1).map((tt, me) => bh(e, Ve, G.d, Ie, je, (tt + he[me + 1]) / 2, ee.tol));
      w = { d: G.d, u: Ie, v: je, levels: he, slabs: ue }, x = Te, $ = Ve, E = H.features;
      break;
    } catch (ue) {
      if (Re(ue))
        throw ue;
      M = ue instanceof Error ? ue.message : String(ue);
    }
  }
  if (!w) {
    const G = Hx(e, g, y);
    if (G) {
      const H = mo(e, G.sharp), te = yh(H).map((Q) => {
        const ae = xi(H, Q, /* @__PURE__ */ new Set());
        return { d: Q, roles: ae, others: ae.filter((be) => be === "other").length, blends: ae.filter((be) => be === "blend").length, levels: vi(H, Q, ae).length };
      }).sort((Q, ae) => Q.others - ae.others || Q.blends - ae.blends || Q.levels - ae.levels);
      for (const Q of te.slice(0, 4)) {
        if (Q.others || Q.blends)
          continue;
        const ae = vi(H, Q.d, Q.roles);
        if (ae.length < 2 || ae.length - 1 > pc)
          continue;
        const { u: be, v: Te } = yl(H, Q.d);
        try {
          const Ye = ae.slice(0, -1).map((Ve, ee) => bh(e, G.sharp, Q.d, be, Te, (Ve + ae[ee + 1]) / 2, H.tol));
          w = { d: Q.d, u: be, v: Te, levels: ae, slabs: Ye }, x = [], $ = G.sharp, E = [], v = G.edges;
          break;
        } catch (Ye) {
          if (Re(Ye))
            throw Ye;
        }
      }
    }
  }
  const S = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: r }, I = Math.max(a.tol * 100, 1e-5);
  let N, k = [];
  if (w)
    try {
      const G = qx(S, w, n, o, I, f), H = s.lower($s(S, G.root), G.root, !1), te = Mn(e, H, $);
      te.same ? (N = G.root, k = G.features.map((Q) => ({ ...Q, body: n }))) : M = T`its outlines rebuilt differ from it (volume ${te.volume.toExponential(1)}, box ${de(te.box)} mm)`;
    } catch (G) {
      if (Re(G))
        throw G;
      M = G instanceof Error ? G.message : String(G);
    }
  let C = [], P = [];
  if (N && (x.length || v.length))
    try {
      if (x.length) {
        const G = Yx(e, S, N, x, n, o, s, f, I);
        N = G.root, C = G.ids, P = G.features;
      }
      if (v.length) {
        const G = P.filter((te) => te.kind === "fillet").length, H = Kx(e, S, N, v, n, o, s, f, I, G);
        N = H.root, C = [...C, ...H.ids], P = [...P, ...H.features];
      }
    } catch (G) {
      if (Re(G))
        throw G;
      M = T`its fillets and chamfers could not be placed on the rebuilt edges: ${G instanceof Error ? G.message : String(G)}`, N = void 0, k = [], C = [], P = [];
    }
  if (N && E.length) {
    let G = k.filter((te) => te.kind === "boss").length, H = k.filter((te) => te.kind === "pocket").length;
    for (let te = E.length - 1; te >= 0; te--) {
      const Q = E[te];
      if (Q.kind === "boss") {
        G++;
        const ae = Yn(S, f(`boss${G}_height`), Q.distance), be = ss(S, `${T("Boss")} ${G}`, o, [Q.loop], Q.frame, Q.from, ae);
        N = Lo(S, T("Base and bosses"), o, "union", [N, be]), k.push({ body: n, kind: "boss", label: T`${io(Q.loop)}, ${de(Q.distance)} mm high, from ${de(Q.from)} mm`, parameters: [ae], outcome: "rebuilt" });
      } else {
        H++;
        const ae = Yn(S, f(`pocket${H}_depth`), Q.distance), be = ss(S, `${T("Pocket")} ${H}`, o, [Q.loop], Q.frame, Q.from + rt, `${ae} + ${er(rt)}`, !0);
        N = Lo(S, T("Pockets and cut-outs"), o, "subtract", [N, be]), k.push({ body: n, kind: "pocket", label: T`${io(Q.loop)}, ${de(Q.distance)} mm deep, from the side`, parameters: [ae], outcome: "rebuilt" });
      }
    }
  }
  const _ = Me();
  if (!N) {
    for (const G of Object.keys(S.nodes))
      delete S.nodes[G];
    for (const G of Object.keys(S.sketches))
      delete S.sketches[G];
    for (const G of Object.keys(S.parameters))
      delete S.parameters[G], r.delete(G);
    S.bindings.length = 0, S.drillTipSketch = void 0, S.countersinkSketch = void 0, S.nodes[_] = { id: _, name: d.length ? T`${n} (imported shape, holes filled)` : T`${n} (imported shape)`, color: o, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, g, n) }, N = _;
  }
  const F = { nodes: new Set(Object.keys(S.nodes)), sketches: new Set(Object.keys(S.sketches)), parameters: new Set(Object.keys(S.parameters)), bindings: S.bindings.length };
  let O = Ml(e, S, d.map((G) => G.hole), m, n, o, f), z = !1, D = O.cutters.length ? Lo(S, n, o, "subtract", [N, ...O.cutters]) : N;
  if (O.rims.length)
    try {
      const G = cp(e, S, D, O.rims, n, o, s, I);
      D = G.root, C = [...C, ...G.ids];
    } catch (G) {
      if (Re(G))
        throw G;
      for (const H of Object.keys(S.nodes))
        F.nodes.has(H) || delete S.nodes[H];
      for (const H of Object.keys(S.sketches))
        F.sketches.has(H) || delete S.sketches[H];
      for (const H of Object.keys(S.parameters))
        F.parameters.has(H) || (delete S.parameters[H], r.delete(H));
      S.bindings.length = F.bindings, S.drillTipSketch = void 0, S.countersinkSketch = void 0, O = Ml(e, S, d.map((H) => H.hole), m, n, o, f, !0), z = !0, D = O.cutters.length ? Lo(S, n, o, "subtract", [N, ...O.cutters]) : N;
    }
  const R = O.features;
  D === N && S.nodes[D] && (S.nodes[D] = { ...S.nodes[D], name: n });
  const L = (G) => Mn(e, s.lower($s(S, G), G, !1), t);
  let U;
  try {
    U = L(D);
  } catch (G) {
    if (Re(G))
      throw G;
    const H = T`the rebuilt part could not be built: ${G instanceof Error ? G.message : String(G)}`;
    return N !== _ && d.length ? xh(e, t, g, n, o, s, r, i, d, m, a, H) : u(H);
  }
  const j = (G) => ({ volume: G.volume, box: G.box, mismatch: G.mismatch });
  if (!U.same)
    return N !== _ && d.length ? xh(e, t, g, n, o, s, r, i, d, m, a, T("the rebuilt outline did not hold together with the holes")) : u(T`the rebuilt part differs from the imported one (volume ${U.volume.toExponential(1)}, box ${de(U.box)} mm)`, j(U));
  const X = N !== _;
  S.nodes[D] && (S.nodes[D] = { ...S.nodes[D], name: n }), l.push(...X ? k : [{ body: n, kind: "imported", label: T("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: M }], ...P, ...R);
  const K = [...d.map((G) => G.hole).filter((G) => !G.plain || z && G.rims.length), ...m.map((G) => G.hole)], W = X ? K.reduce((G, H) => G + H.faces.length, 0) : Math.max(0, c - d.reduce((G, H) => G + H.hole.faces.length, 0)), oe = X && !m.length && R.every((G) => G.outcome === "rebuilt") ? "rebuilt" : d.length || X ? "partial" : "imported";
  if (oe === "imported")
    return u(M, j(U));
  const ie = X ? oe === "partial" ? T`holes kept as the imported shape: ${K.length}` : void 0 : M;
  return { root: D, nodes: S.nodes, sketches: S.sketches, parameters: S.parameters, bindings: S.bindings, features: l, body: { name: n, outcome: oe, faces: c, leftover: W, ...ie ? { reason: ie } : {}, difference: j(U) }, exactFeatures: C };
}
function xh(e, t, n, o, s, r, i, a, c, l, u, f) {
  const h = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: i }, d = Me();
  h.nodes[d] = { id: d, name: T`${o} (imported shape, holes filled)`, color: s, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, n, o) };
  const m = Ml(e, h, c.map((x) => x.hole), l, o, s, (x) => a + x), p = m.cutters, b = [{ body: o, kind: "imported", label: T("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: f }, ...m.features];
  let g = Lo(h, o, s, "subtract", [d, ...p]), y = [];
  if (m.rims.length)
    try {
      const x = cp(e, h, g, m.rims, o, s, r, Math.max(u.tol * 100, 1e-5));
      g = x.root, y = x.ids;
    } catch (x) {
      if (Re(x))
        throw x;
    }
  let w;
  try {
    w = Mn(e, r.lower($s(h, g), g, !1), t);
  } catch (x) {
    if (Re(x))
      throw x;
    const $ = x instanceof Error ? x.message : String(x);
    f.includes($) || (f = T`${f}; with its holes cut again: ${$}`);
  }
  const M = u.topology.faces.length;
  if (!w?.same) {
    for (const $ of Object.keys(h.parameters))
      i.delete($);
    const x = Me();
    return { root: x, nodes: { [x]: { id: x, name: o, color: s, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, t, o) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: o, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: f }], body: { name: o, outcome: "imported", faces: M, leftover: M, reason: f }, exactFeatures: [] };
  }
  return h.nodes[g] = { ...h.nodes[g], name: o }, { root: g, nodes: h.nodes, sketches: h.sketches, parameters: h.parameters, bindings: h.bindings, features: b, body: { name: o, outcome: "partial", faces: M, leftover: Math.max(0, M - c.reduce((x, $) => x + $.hole.faces.length, 0)), reason: f, difference: { volume: w.volume, box: w.box, mismatch: w.mismatch } }, exactFeatures: y };
}
function cp(e, t, n, o, s, r, i, a) {
  const c = /* @__PURE__ */ new Map();
  for (const { hole: f, rims: h } of o)
    for (const d of h)
      c.set(d.parameter, [...c.get(d.parameter) ?? [], { hole: f, at: d.at }]);
  let l = n;
  const u = [];
  for (const [f, h] of c) {
    const d = e.topology(i.lower($s(t, l), l, !0)), m = [];
    for (const { hole: g, at: y } of h) {
      const w = y === "mouth" ? g.mouth : sn(g.mouth, Be(g.dir, g.length)), M = y === "mouth" ? g.core[0].r0 : g.core[g.core.length - 1].r0, x = d.edges.filter(($) => $.curve === "circle" && $.center && $.radius !== void 0 && Math.abs($.radius - M) <= a * 10 && Ue(ge($.center, w)) <= a * 10);
      if (!x.length)
        throw new Error(T`the edge of a ${"chamfer"} was not found on the rebuilt part`);
      for (const $ of x) {
        const E = Sa(d, $.index);
        if (!E.reference)
          throw new Error(T`an edge of a ${"chamfer"} has no stable name on the rebuilt part`);
        m.push(E.reference);
      }
    }
    const p = Me(), b = Number(t.parameters[f].expression.replace(/ mm$/, ""));
    t.nodes[p] = { id: p, name: T`Chamfer ${de(b)} mm`, color: r, transform: et(), kind: "exact-feature", featureVersion: 1, source: l, operation: "chamfer", size: f, edges: { references: m } }, l = p, u.push(p);
  }
  return { root: l, ids: u };
}
function Ml(e, t, n, o, s, r, i, a = !1) {
  const c = /* @__PURE__ */ new Map();
  for (const d of n) {
    const m = Lx(d);
    c.set(m, [...c.get(m) ?? [], d]);
  }
  const l = [], u = [], f = [];
  let h = 0;
  for (const d of c.values()) {
    h++;
    const m = d[0], p = vh(m, d.length);
    if (!m.plain || a && m.rims.length) {
      d.forEach((E, v) => {
        const A = Me(), S = T`Hole ${h}.${v + 1} (imported shape)`;
        t.nodes[A] = { id: A, name: S, color: r, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, cf(e, E), S) }, l.push(A);
      }), u.push({ body: s, kind: "hole", label: p, parameters: [], outcome: "imported", reason: m.plain ? T("its rim chamfers could not be placed on the rebuilt part") : m.tip ? T("a drill point is kept as the imported shape") : T("cones (countersinks) and holes that widen inward are kept as the imported shape") });
      continue;
    }
    const b = [], g = m.core.length;
    let y, w;
    m.countersink && (y = Yn(t, i(`hole${h}_cs_d`), m.countersink.radius * 2), w = Mh(t, i(`hole${h}_cs_angle`), m.countersink.angle), b.push(y, w));
    const M = m.core.map((E, v) => {
      const A = g === 1 ? "" : v === 0 && g === 2 ? "_cb" : g > 2 ? `_${v + 1}` : "", S = Yn(t, i(`hole${h}${A}_d`), E.r0 * 2);
      b.push(S);
      const I = v === g - 1 && m.through ? void 0 : Yn(t, i(`hole${h}${A}_depth`), E.to);
      return I && b.push(I), { d: S, depth: I };
    });
    let x;
    m.drillTip && (x = Mh(t, i(`hole${h}_tip_angle`), m.drillTip.angle), b.push(x)), d.forEach((E, v) => {
      const A = d.length > 1 ? `${T("Hole")} ${h}.${v + 1}` : `${T("Hole")} ${h}`;
      if (op(E).forEach((S, I) => {
        const { d: N, depth: k } = M[I];
        l.push(Vx(t, I === 0 && g > 1 ? `${A} ${T("counterbore")}` : A, r, E, `${N} / 2`, k ? `${k} + ${er(rt)}` : S.length));
      }), E.countersink && y && w) {
        const S = E.countersink.radius / Math.tan(E.countersink.angle * Math.PI / 360);
        l.push(wh(t, `${A} ${T("countersink")}`, r, E, "countersink", E.mouth, E.countersink.radius, S, y, w));
      }
      if (E.drillTip && x) {
        const S = M[M.length - 1];
        l.push(wh(t, `${A} ${T("drill point")}`, r, E, "tip", sn(E.mouth, Be(E.dir, E.drillTip.at)), E.drillTip.radius, E.drillTip.depth, S.d, x, S.depth));
      }
    });
    const $ = /* @__PURE__ */ new Map();
    for (const E of m.rims) {
      const v = E.size.toFixed(5);
      if (!$.has(v)) {
        const A = Yn(t, i(`hole${h}_chamfer${$.size ? `_${$.size + 1}` : ""}`), E.size);
        $.set(v, A), b.push(A);
      }
    }
    if (m.rims.length)
      for (const E of d)
        f.push({ hole: E, rims: E.rims.map((v) => ({ ...v, parameter: $.get(v.size.toFixed(5)) })) });
    u.push({ body: s, kind: "hole", label: p, parameters: b, outcome: "rebuilt" });
  }
  for (const { hole: d, reason: m } of o)
    u.push({ body: s, kind: "hole", label: vh(d, 1), parameters: [], outcome: "imported", reason: m });
  return { cutters: l, features: u, rims: f };
}
function vh(e, t) {
  const n = t > 1 ? `${t} × ` : "", o = e.through ? T("through") : T`${de(e.drillTip ? e.drillTip.at : e.length)} mm deep`, s = e.rims.length ? T`, rim chamfered ${[...new Set(e.rims.map((c) => de(c.size)))].join("/")} mm` : "";
  if (e.plain) {
    const c = e.core[e.core.length - 1], l = e.core[0], u = e.countersink ? T`, countersunk Ø${de(e.countersink.radius * 2)} mm` : "", f = e.drillTip ? T`, with a drill point` : "";
    return e.core.length === 2 ? T`${n}Ø${de(c.r0 * 2)} mm, ${o}, counterbore Ø${de(l.r0 * 2)} mm × ${de(l.to)} mm` + u + s + f : e.core.length === 1 ? T`${n}Ø${de(c.r0 * 2)} mm, ${o}` + u + s + f : T`${n}stepped hole Ø${e.core.map((h) => de(h.r0 * 2)).join("/")} mm, ${o}` + u + s + f;
  }
  const r = e.segments[0], i = e.segments.find((c) => c.kind === "cylinder") ?? r, a = e.segments.filter((c) => c.kind === "cylinder");
  if (e.tip && a.length && e.segments.slice(0, -1).every((c) => c.kind === "cylinder")) {
    const c = T`${de(a[a.length - 1].to)} mm deep`;
    return a.length === 1 ? T`${n}Ø${de(a[0].r0 * 2)} mm, ${c}, with a drill point` : T`${n}Ø${a.map((l) => de(l.r0 * 2)).join("/")} mm, ${c}, with a drill point`;
  }
  return r.kind === "cone" ? T`${n}Ø${de(i.r0 * 2)} mm, ${o}, countersunk Ø${de(Math.max(r.r0, r.r1) * 2)} mm` : T`${n}stepped hole Ø${e.segments.map((c) => de(Math.max(c.r0, c.r1) * 2)).join("/")} mm, ${o}`;
}
function $s(e, t) {
  return {
    format: "brickwright-cad",
    version: Nl,
    units: "mm",
    id: "step-features",
    title: "step-features",
    nodes: { ...e.nodes },
    sketches: { ...e.sketches },
    roots: [t],
    ...Object.keys(e.parameters).length ? { parametric: { version: 1, parameters: { ...e.parameters }, bindings: [...e.bindings] } } : {}
  };
}
function qx(e, t, n, o, s, r) {
  const { slabs: i, levels: a } = t, c = { d: t.d, u: t.u, v: t.v }, l = i.length, u = [];
  let f = 0, h = 0, d = -1;
  i.forEach((_, F) => _.forEach((O, z) => {
    const D = Math.abs(ya(O.outer));
    D > d && (d = D, f = F, h = z);
  }));
  const m = i[f][h].outer, p = (_) => i[_].some((F) => Mi(F.outer, m, s));
  let b = f, g = f;
  for (; b > 0 && p(b - 1); )
    b--;
  for (; g < l - 1 && p(g + 1); )
    g++;
  const y = a[g + 1] - a[b], w = ss(e, T("Base"), o, [m], c, a[b], y), M = Xx(m);
  u.push({ body: n, kind: "base", label: M.length ? T`${io(m)}, ${de(y)} mm, rounded corners R${M.map(de).join("/")} mm in the sketch` : T`${io(m)}, ${de(y)} mm`, parameters: [], outcome: "rebuilt" });
  const x = i.map((_, F) => _.map((O) => F >= b && F <= g && Mi(O.outer, m, s))), $ = [];
  let E = 0;
  i.forEach((_, F) => _.forEach((O, z) => {
    if (x[F][z])
      return;
    let D = F;
    x[F][z] = !0;
    for (let j = F + 1; j < l; j++) {
      const X = i[j].findIndex((K, W) => !x[j][W] && Mi(K.outer, O.outer, s));
      if (X < 0)
        break;
      x[j][X] = !0, D = j;
    }
    E++;
    const R = a[D + 1] - a[F], L = Yn(e, r(`boss${E}_height`), R), U = ss(e, `${T("Boss")} ${E}`, o, [O.outer], c, a[F], L);
    $.push({ id: U, outer: O.outer, slab: F }), u.push({ body: n, kind: "boss", label: T`${io(O.outer)}, ${de(R)} mm high, from ${de(a[F])} mm`, parameters: [L], outcome: "rebuilt" });
  }));
  const v = i.map((_) => _.map((F) => F.inner.map(() => !1))), A = [];
  let S = 0, I = 0;
  i.forEach((_, F) => _.forEach((O, z) => O.inner.forEach((D, R) => {
    if (v[F][z][R])
      return;
    v[F][z][R] = !0;
    const L = (te) => {
      for (let Q = 0; Q < i[te].length; Q++) {
        const ae = i[te][Q].inner.findIndex((be, Te) => !v[te][Q][Te] && Mi(be, D, s));
        if (ae >= 0)
          return [Q, ae];
      }
    };
    let U = F;
    for (let te = F + 1; te < l; te++) {
      const Q = L(te);
      if (!Q)
        break;
      v[te][Q[0]][Q[1]] = !0, U = te;
    }
    const j = ph(D, s), X = U === l - 1 || !gh(j, i[U + 1]), K = F === 0 || !gh(j, i[F - 1]);
    if (!X && !K)
      throw new Error(T`a hollow inside it (${io(D)}) opens to no side`);
    const W = a[F], oe = a[U + 1];
    if (X && K) {
      I++, A.push({ id: ss(e, `${T("Cut-out")} ${I}`, o, [D], c, W - rt, oe - W + 2 * rt), loop: D, slabs: [F, U] }), u.push({ body: n, kind: "cut-out", label: T`${io(D)}, through ${de(oe - W)} mm`, parameters: [], outcome: "rebuilt" });
      return;
    }
    S++;
    const ie = oe - W, G = Yn(e, r(`pocket${S}_depth`), ie), H = X ? ss(e, `${T("Pocket")} ${S}`, o, [D], c, oe + rt, `${G} + ${er(rt)}`, !0) : ss(e, `${T("Pocket")} ${S}`, o, [D], c, W - rt, `${G} + ${er(rt)}`);
    A.push({ id: H, loop: D, slabs: [F, U] }), u.push({ body: n, kind: "pocket", label: X ? T`${io(D)}, ${de(ie)} mm deep, from the top` : T`${io(D)}, ${de(ie)} mm deep, from the bottom`, parameters: [G], outcome: "rebuilt" });
  })));
  const N = (_) => A.some((F) => _.slab >= F.slabs[0] && _.slab <= F.slabs[1] + 1 && bl(ph(_.outer, s), F.loop)), k = $.filter((_) => !N(_)), C = $.filter((_) => N(_));
  let P = Lo(e, T("Base and bosses"), o, "union", [w, ...k.map((_) => _.id)]);
  return A.length && (P = Lo(e, T("Pockets and cut-outs"), o, "subtract", [P, ...A.map((_) => _.id)])), C.length && (P = Lo(e, T("Bosses in pockets"), o, "union", [P, ...C.map((_) => _.id)])), { root: P, features: u };
}
function Yx(e, t, n, o, s, r, i, a, c) {
  const l = /* @__PURE__ */ new Map();
  for (const p of o) {
    if (p.size2 !== void 0)
      throw new Error(T`a chamfer of two different distances (${de(p.size)} and ${de(p.size2)} mm)`);
    const b = `${p.kind}|${p.size.toFixed(5)}`;
    l.set(b, [...l.get(b) ?? [], p]);
  }
  let u = n;
  const f = [], h = [];
  let d = 0, m = 0;
  for (const p of l.values()) {
    const b = p[0], g = i.lower($s(t, u), u, !0), y = e.topology(g), w = [];
    for (const E of p) {
      const v = y.edges.filter((A) => {
        if (!nr(A))
          return !1;
        const S = A.points[0], I = A.points[A.points.length - 1];
        if (!pn(Ft(ge(I, S)), E.dir, 1e-6))
          return !1;
        const N = (P) => Ue(Dn(P, E.corner, E.dir));
        if (N(S) > c * 10 || N(I) > c * 10)
          return !1;
        const k = xe(ge(S, E.corner), E.dir), C = xe(ge(I, E.corner), E.dir);
        return Math.min(Math.max(k, C), E.s1) - Math.max(Math.min(k, C), E.s0) > c;
      });
      if (!v.length)
        throw new Error(T`the edge of a ${E.kind} was not found on the rebuilt part`);
      for (const A of v) {
        const S = Sa(y, A.index);
        if (!S.reference)
          throw new Error(T`an edge of a ${E.kind} has no stable name on the rebuilt part`);
        w.some((I) => JSON.stringify(I) === JSON.stringify(S.reference)) || w.push(S.reference);
      }
    }
    const M = b.kind === "fillet" ? ++d : ++m, x = Yn(t, a(b.kind === "fillet" ? `fillet${M}_r` : `chamfer${M}_d`), b.size), $ = Me();
    t.nodes[$] = { id: $, name: b.kind === "fillet" ? T`Fillet R${de(b.size)}` : T`Chamfer ${de(b.size)} mm`, color: r, transform: et(), kind: "exact-feature", featureVersion: 1, source: u, operation: b.kind, size: x, edges: { references: w } }, u = $, f.push($), h.push({ body: s, kind: b.kind, label: b.kind === "fillet" ? T`R${de(b.size)} mm on ${w.length} edges` : T`${de(b.size)} mm on ${w.length} edges`, parameters: [x], outcome: "rebuilt" });
  }
  return { root: u, ids: f, features: h };
}
function lp(e, t, n, o, s = {}) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The STEP file is empty."));
  let r;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    r = e.importStepBodies(t, { maxBodies: qr });
  } catch (y) {
    throw Ql(y);
  }
  const i = n.replace(/\.(step|stp)$/i, "") || "STEP body", a = r.bodies.length, c = new Set(s.usedParameters ?? []), l = { format: "brickwright-cad", version: Nl, units: "mm", id: Me(), title: i, nodes: {}, roots: [], sketches: {} }, u = {}, f = [], h = [], d = [], m = [], p = /* @__PURE__ */ new Set(), b = Em(e, t, r.bodies.map(({ solid: y, name: w }) => ({ solid: y, name: w }))), g = [];
  return r.bodies.forEach(({ solid: y, name: w, color: M }, x) => {
    s.progress?.({ phase: "body", done: x, total: a });
    let $ = uh(w) || (a > 1 ? `${i} ${x + 1}` : i);
    for (let I = 2; p.has($); I++)
      $ = `${uh(w) || i} (${I})`;
    p.add($);
    const E = a > 1 ? `b${x + 1}_` : "", v = b.of[x] && Jl(e.topology(y).faces, b.of[x], Qc(M)), A = v?.color ?? Qc(M) ?? zx;
    b.lost.includes(x) && g.push($);
    let S;
    try {
      S = Wx(e, y, $, A, o, c, E);
    } catch (I) {
      if (Re(I))
        throw I;
      const N = T`recognising its features failed in the kernel: ${I instanceof Error ? I.message : String(I)}`, k = Me(), C = e.topology(y).faces.length;
      S = { root: k, nodes: { [k]: { id: k, name: $, color: A, transform: et(), kind: "exact-body", bodyVersion: 1, ...rn(e, y, $) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: $, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: N }], body: { name: $, outcome: "imported", faces: C, leftover: C, reason: N }, exactFeatures: [] };
    }
    if (v?.looks.length) {
      const I = Zx(e, S, y, v.looks, o);
      I ? S.nodes = { ...S.nodes, [S.root]: { ...S.nodes[S.root], looks: I } } : g.push($);
    }
    Object.assign(l.nodes, S.nodes), Object.assign(l.sketches, S.sketches), Object.assign(u, S.parameters), f.push(...S.bindings), l.roots.push(S.root), h.push(...S.features), d.push(S.body), m.push(...S.exactFeatures);
  }), s.progress?.({ phase: "body", done: a, total: a }), Object.keys(u).length && (l.parametric = { version: 1, parameters: u, bindings: f }), { fragment: l, report: [...fp(n, h, d), ...g.map((y) => T`${y}: the colours of its faces could not be matched to them, so it has one colour.`)], features: h, bodies: d, exactFeatures: m };
}
function Zx(e, t, n, o, s) {
  if (t.nodes[t.root].kind === "exact-body")
    return o.map(([r, i]) => ({ face: wr(t.root, r), color: i }));
  try {
    const r = [];
    for (const [c, l] of o)
      r[c] = l;
    const i = s.lower($s({ nodes: t.nodes, sketches: t.sketches, parameters: t.parameters, bindings: t.bindings, used: /* @__PURE__ */ new Set() }, t.root), t.root, !0), a = $m(e, i, n, r);
    return a?.size ? [...a].filter(([c]) => Zn(c)).slice(0, Mr).map(([c, l]) => ({ face: c, color: l })) : void 0;
  } catch (r) {
    if (Re(r))
      throw r;
    return;
  }
}
function fp(e, t, n) {
  const o = n.filter((a) => a.outcome === "rebuilt").length, s = n.filter((a) => a.outcome === "partial").length, r = [T`Read ${e} into features: ${n.length} bodies, ${o} rebuilt from features, ${s} in part, ${n.length - o - s} as imported.`], i = { base: T("Base"), hole: T("Hole"), pocket: T("Pocket"), "cut-out": T("Cut-out"), boss: T("Boss"), fillet: T("Fillet"), chamfer: T("Chamfer"), imported: T("Imported shape") };
  for (const a of n) {
    const c = a.difference ? T` (volume ${fh(a.difference.volume)}, box ${fh(a.difference.box)} mm, difference ${Number.isNaN(a.difference.mismatch) ? "–" : de(a.difference.mismatch)} mm³)` : "";
    r.push(a.outcome === "rebuilt" ? T`${a.name}: rebuilt from features, matching the imported solid${c}.` : a.outcome === "partial" ? T`${a.name}: in part; ${a.leftover} of ${a.faces} faces stay the imported shape (${a.reason ?? ""})${c}.` : T`${a.name}: imported as it is (${a.reason ?? ""}).`);
    for (const l of t.filter((u) => u.body === a.name)) {
      if (l.kind === "imported" && a.outcome === "imported")
        continue;
      const u = l.parameters.length ? T` · parameters ${l.parameters.join(", ")}` : "";
      r.push(l.outcome === "rebuilt" ? `  ${i[l.kind]}: ${l.label}${u}` : T`  ${i[l.kind]}: ${l.label}, kept as the imported shape (${l.reason ?? ""})`);
    }
  }
  return r;
}
function Jx(e, t) {
  return np(mo(e, t)).map((n) => ({ through: n.through, plain: n.plain, tip: n.tip, segments: n.segments, rims: n.rims, fill: af(e, n), cutter: n.plain && !n.rims.length ? sp(e, n) : cf(e, n) }));
}
const Qx = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, ev = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function wl(e, t, n) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The STEP file is empty."));
  if (t.byteLength > Xi)
    throw new B("unsupported", T`The STEP file is larger than ${Xi / 1048576} MiB.`);
  let o;
  try {
    o = e.importStepBodies(t, { maxBodies: qr });
  } catch (a) {
    throw Ql(a);
  }
  const s = n.replace(/\.(step|stp)$/i, "") || "STEP body", r = o.bodies.map(({ solid: a, name: c, color: l }, u) => {
    var b, g;
    const f = e.topology(a), h = e.bbox(a), d = e.massProperties(a), m = {}, p = {};
    for (const y of f.faces) {
      const w = m[b = y.surface] ?? (m[b] = { count: 0, areaMm2: 0 });
      w.count++, w.areaMm2 += y.area;
    }
    for (const y of f.edges) {
      const w = p[g = y.curve] ?? (p[g] = { count: 0, lengthMm: 0 });
      w.count++, w.lengthMm += y.length;
    }
    return {
      name: ev(c) || (o.bodies.length > 1 ? `${s} ${u + 1}` : s),
      color: Qx(l),
      valid: e.isValid(a),
      solids: e.solidCount(a),
      volumeMm3: e.volume(a),
      areaMm2: e.area(a),
      bounds: { min: [...h.min], max: [...h.max] },
      centroid: [...d.centroid],
      principalMoments: [...d.principalMoments].sort((y, w) => y - w),
      faces: { total: f.faces.length, bySurface: m, smallestMm2: f.faces.length ? Math.min(...f.faces.map((y) => y.area)) : 0 },
      edges: {
        total: f.edges.length,
        byCurve: p,
        closed: f.edges.filter((y) => y.closed).length,
        free: f.edges.filter((y) => y.faces.length !== 2).length,
        shortestMm: f.edges.length ? Math.min(...f.edges.map((y) => y.length)) : 0
      }
    };
  }), i = new TextDecoder("latin1").decode(t.subarray(0, 64 * 1024));
  return {
    version: Z1,
    file: { name: n, bytes: t.byteLength, sha256: Pl(t), header: J1(i) },
    bodies: r,
    notes: [...o.notes],
    totals: { volumeMm3: r.reduce((a, c) => a + c.volumeMm3, 0), areaMm2: r.reduce((a, c) => a + c.areaMm2, 0), faces: r.reduce((a, c) => a + c.faces.total, 0), edges: r.reduce((a, c) => a + c.edges.total, 0) },
    disclaimer: T("Evidence from the exact kernel’s reading of the file: measures and topology as read, not a certificate of the design or of the exporting system.")
  };
}
const hn = (e, t = "kernel-failure") => {
  throw new B(t, e);
}, $h = 64;
function up(e, t, n = {}) {
  return e.scope(() => {
    const o = n.name ?? T("Freeform"), s = performance.now(), r = [], i = t.points.length, a = t.points[0]?.length ?? 0;
    (i < 2 || a < (t.closed ? 3 : 2)) && hn(T("A cage needs at least two rows and two columns of points (a tube three columns)."), "invalid-input");
    const c = Lh(t);
    c.length > $h && hn(T`The cage has ${c.length} pieces between its creases; at most ${$h} are built.`, "unsupported");
    const l = [];
    let u = 0;
    const f = [0, 1, 2].map((w) => Math.max(...t.points.flat().map((M) => M[w])) - Math.min(...t.points.flat().map((M) => M[w]))), h = Math.max(1, ...f);
    for (const [w, M] of c.entries()) {
      const x = e.sheet.nurbs({ degrees: [3, 3], knots: [M.knots[0], M.knots[1]], points: M.points });
      vs(e, `${o} ${w + 1}`, x);
      const $ = e.sheet.nurbsOf(x, 0), E = M.knots[0], v = M.knots[1];
      for (const A of [0, 0.25, 0.5, 0.75, 1])
        for (const S of [0, 0.3, 0.6, 1]) {
          const I = E[0] + (E[E.length - 1] - E[0]) * A, N = v[0] + (v[v.length - 1] - v[0]) * S, k = yf(M, I, N), C = yf({ knots: [$.knots[0], $.knots[1]], points: $.points }, $.knots[0][0] + ($.knots[0][$.knots[0].length - 1] - $.knots[0][0]) * A, $.knots[1][0] + ($.knots[1][$.knots[1].length - 1] - $.knots[1][0]) * S);
          u = Math.max(u, Math.hypot(k[0] - C[0], k[1] - C[1], k[2] - C[2]));
        }
      l.push(x);
    }
    u <= 1e-6 * h || hn(T`${o}: the kernel's surface lies ${u.toPrecision(3)} mm from the cage's. It was not used.`), r.push(T`${c.length} exact NURBS faces; each passes the kernel's checks, and its points lie within ${Math.max(u, 1e-12).toPrecision(2)} mm of the preview's surface.`);
    const d = 1e-4 * h;
    let m = e.sheet.stitch(l, { tolerance: d }), p;
    if (t.closed) {
      if (m.kind !== "sheet")
        return hn(T`${o}: the tube closed without its ends. It was not used.`);
      const w = m.sheet, M = e.sheet.topology(w), x = km(M);
      x.length !== 2 && hn(T`${o}: the surface has ${x.length} open loops where a tube has two (its ends). The cage may cross itself.`);
      const $ = x.map((E) => e.sheet.fill([{ body: w, edgeIndices: E }], { tangent: !1 }));
      if ($.forEach((E, v) => {
        try {
          vs(e, `${o} ${T("cap")} ${v + 1}`, E);
        } catch (A) {
          if (!/parallel/i.test(String(A)))
            throw A;
        }
      }), m = e.sheet.stitch([w, ...$], { tolerance: d }), m.kind !== "solid")
        return hn(T`${o}: ${m.report.openEdges} edges stay open after its ends were filled, so it is not a solid. Its cage may cross itself.`);
      p = m.solid, r.push(T`Sewn into one closed solid: ${m.report.sewnEdges} edges sewn, none open, the widest gap ${m.report.maxGap.toPrecision(2)} mm; both ends filled.`);
    } else {
      if (m.kind !== "sheet")
        return hn(T`${o}: the sheet closed on itself. It was not used.`);
      const w = n.thickness ?? 2;
      Math.abs(w) >= 0.2 && Math.abs(w) <= 100 || hn(T("Thicken the sheet by 0.2 to 100 mm."), "invalid-input");
      const M = m.sheet, x = e.sheet.area(M), $ = e.sheet.topology(M).edges.reduce((N, k) => N + (k.faces.length === 1 ? k.length : 0), 0);
      let E = !1;
      try {
        p = e.sheet.thicken(M, w);
      } catch (N) {
        if (!(N instanceof B))
          throw N;
        p = tv(e, t, w, o, d), E = !0;
      }
      const v = e.volume(p), A = (e.area(p) - $ * Math.abs(w)) / 2, S = A * Math.abs(w), I = E ? 0.08 : 0.02;
      v >= 0.5 * x * Math.abs(w) && v <= 1.5 * x * Math.abs(w) && Math.abs(v - S) <= I * S || hn(T`${o}: a sheet of ${x.toPrecision(6)} mm² thickened by ${Math.abs(w)} mm has ${v.toPrecision(6)} mm³; its surface says ${S.toPrecision(6)} mm³. It was not used.`), r.push(E ? T`Sheet of ${x.toFixed(1)} mm² with creases: the kernel cannot offset it, so the cage was moved by ${Math.abs(w)} mm and the two layers closed by walls (the thickness is close to, not exactly, ${Math.abs(w)} mm): ${v.toFixed(1)} mm³, ${(100 * Math.abs(v - S) / S).toFixed(2)} % from area × thickness.` : T`Sheet of ${x.toFixed(1)} mm² thickened by ${Math.abs(w)} mm (an exact offset): ${v.toFixed(1)} mm³, ${(100 * Math.abs(v - S) / S).toFixed(2)} % from area × thickness.`);
    }
    (!e.isValid(p) || e.solidCount(p) !== 1) && hn(T`${o}: the result is not one valid closed solid. It was not used.`);
    const b = e.volume(p);
    if (Sw(e, o, p, b), r.push(T`One valid solid of ${b.toFixed(1)} mm³, the volume its own fine mesh encloses.`), t.closed) {
      const w = L1(t, 32), M = Math.abs(b - w) / b, x = [0, i - 1].map((v) => {
        const A = t.points[v].map((S) => S[2]);
        return Math.max(...A) - Math.min(...A);
      }), E = 0.01 + Math.max(...x) / Math.max(1e-6, f[2]) * 0.5;
      M <= E || hn(T`${o}: the exact solid has ${b.toFixed(1)} mm³, the preview ${w.toFixed(1)} mm³ (${(M * 100).toFixed(1)} % apart). It was not used.`), r.push(T`The preview with flat ends encloses ${w.toFixed(1)} mm³: ${(M * 100).toFixed(2)} % from the exact volume.`);
    }
    const g = performance.now(), y = nv(e, p, o);
    return Hr(e, y, o).dispose(), r.push(T`Written as STEP (${Math.round(y.brep.text.length / 1024)} KB) and read back with the same volume, area and box; its display mesh is closed.`), { body: y, kind: t.closed ? "tube" : "sheet", pieces: c.length, checks: r, timing: { buildMs: g - s, checkMs: performance.now() - g } };
  });
}
function tv(e, t, n, o, s) {
  const r = B1(t, n), i = [];
  for (const f of [t, r])
    for (const h of Lh(f))
      i.push(e.sheet.nurbs({ degrees: [3, 3], knots: [h.knots[0], h.knots[1]], points: h.points }));
  const a = t.points.length, c = t.points[0].length, l = (f) => ({ start: f.points[0], segments: [{ kind: "nurbs", curve: { degree: 3, knots: f.knots, points: f.points } }] });
  for (const [f, h] of [["row", 0], ["row", a - 1], ["column", 0], ["column", c - 1]]) {
    const d = Mf(t, f, h), m = Mf(r, f, h);
    d.forEach((p, b) => i.push(e.sheet.ruled(l(p), l(m[b]))));
  }
  const u = e.sheet.stitch(i, { tolerance: s });
  return u.kind !== "solid" ? hn(T`${o}: the two layers and their walls leave ${u.report.openEdges} edges open, so it is no solid. Thicken it less.`) : u.solid;
}
function nv(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  i.length > Hi && hn(T`${n}: its exact B-rep is larger than ${Hi / 1048576} MiB as STEP, so it cannot be stored in the model.`, "unsupported");
  const a = vn(e, t, n, Mc), c = (l) => [l[0], l[1], l[2]];
  return { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: c(r.min), max: c(r.max) }, display: a };
}
const lo = 64, hp = 64 * 1024 * 1024, ji = 5e3, dp = 4e5;
function mp(e, t) {
  let n;
  if (t?.length) {
    n = [...new Set(t)];
    for (const o of n) {
      if (!e.roots.includes(o))
        throw new B("invalid-input", T`Unknown object id: ${o}`);
      const s = e.nodes[o];
      if (V1(e, o))
        throw new B("invalid-input", Ki(s));
      if (s.reference)
        throw new B("invalid-input", T`${s.name} is a reference body and is never exported or measured.`);
      if (s.role === "hole")
        throw new B("invalid-input", T`${s.name} is a hole body; combine it with a solid first.`);
    }
  } else
    n = X1(e).filter((o) => !e.nodes[o].reference && e.nodes[o].role !== "hole");
  if (!n.length)
    throw new B("invalid-input", T("The design has no solid bodies to export"));
  if (n.length > lo)
    throw new B("invalid-input", T`Exact commands are limited to ${lo} bodies.`);
  return n;
}
function Pn(e, t) {
  const n = /* @__PURE__ */ new Set(), o = (s) => {
    n.has(s) || (n.add(s), Go(e.nodes[s]).forEach(o));
  };
  return t.forEach(o), [...n].map((s) => e.nodes[s]);
}
const ov = (e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), sv = { rotation: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], translation: [0, 0, 0] };
function rv(e, t) {
  const n = /* @__PURE__ */ new Map(), o = (s) => [[s[0], s[1], s[2]], [s[3], s[4], s[5]], [s[6], s[7], s[8]]];
  for (const s of t) {
    const r = e.nodes[s];
    if (r?.kind !== "instance" || !t.includes(r.source))
      continue;
    const i = o(wc(e.nodes[r.source].transform.rotation)), a = o(wc(r.transform.rotation)), c = [0, 1, 2].map((h) => [0, 1, 2].map((d) => a[h][0] * i[d][0] + a[h][1] * i[d][1] + a[h][2] * i[d][2])), l = e.nodes[r.source].transform.position, u = r.transform.position, f = [0, 1, 2].map((h) => u[h] - (c[h][0] * l[0] + c[h][1] * l[1] + c[h][2] * l[2]));
    n.set(s, { source: r.source, placement: { rotation: c, translation: f } });
  }
  return n.size ? n : void 0;
}
const xl = (e) => [0, 1, 2].map((t) => Math.round(e.reduce((n, o) => n + o[t], 0) / e.length * 1e5) / 1e5), pp = (e, t) => e[0] - t[0] || e[1] - t[1] || e[2] - t[2];
function Eh(e, t) {
  const n = e.edges.map((s, r) => r);
  if (!t.unsteady)
    return n;
  const o = e.edges.map((s) => xl(s.points));
  return n.sort((s, r) => pp(o[s], o[r]) || e.edges[s].length - e.edges[r].length);
}
function iv(e, t) {
  if (!t.unsteady)
    return e.faces;
  const n = e.faces.map(() => []);
  for (const s of e.edges)
    for (const r of s.faces)
      n[r].push(xl(s.points));
  const o = n.map((s, r) => s.length ? xl(s) : [...e.faces[r].point]);
  return e.faces.map((s, r) => r).sort((s, r) => pp(o[s], o[r]) || e.faces[s].area - e.faces[r].area).map((s) => e.faces[s]);
}
const av = (e, t) => [.../* @__PURE__ */ new Set([...e.keys(), ...t.keys()])].every((n) => e.get(n)?.color === t.get(n)?.color), cv = (e) => e.length > 0 && e.length <= 1e3 && ![...e].some((t) => t.charCodeAt(0) < 32 || t.charCodeAt(0) === 127);
function gp(e, t, n = e.maxMemoryBytes) {
  const { kernel: o, kept: s } = L2(e);
  om(o, t);
  const r = Object.freeze({ ...Ed, smlib: o.version, licence: o.licence }), i = Pr(o, void 0, s), a = (l, u) => {
    const f = jn(l), h = mp(f, u);
    return i.warm(Pn(f, h)), { doc: f, targets: h };
  }, c = ({ doc: l, targets: u }, f = {}) => ({ doc: l, targets: u, solids: u.map((h) => {
    const d = Fa(o, l, h, { ...f, breps: i });
    if (!o.isValid(d))
      throw new B("kernel-failure", T`${l.nodes[h].name}: the exact result is not a valid closed solid.`);
    return d;
  }) });
  return {
    kernel: o,
    info: r,
    ...n ? { memoryCapBytes: n } : {},
    forgetSolids() {
      i.clear();
    },
    measure(l, u, f) {
      const h = a(l, u);
      return o.scope(() => {
        const { doc: d, targets: m, solids: p } = c(h, f);
        return { kernel: r, bodies: p.map((b, g) => {
          const y = KM(o, b), w = o.massProperties(b), M = o.volume(b);
          return Pn(d, [m[g]]).some((x) => x.kind === "exact-feature") && ZM(o, d.nodes[m[g]].name, b, M), { id: m[g], name: d.nodes[m[g]].name, volume: M, area: o.area(b), bounds: { min: [...y.min], max: [...y.max] }, centroid: [...w.centroid], solids: o.solidCount(b) };
        }) };
      });
    },
    edges(l, u, f = {}) {
      const h = jn(l), d = [...new Set(u)];
      if (!d.length)
        throw new B("invalid-input", T("Name or select the bodies whose edges to list."));
      if (d.length > lo)
        throw new B("invalid-input", T`Exact commands are limited to ${lo} bodies.`);
      for (const m of d)
        if (!h.nodes[m] || !h.roots.includes(m) && !Object.values(h.nodes).some((p) => p.kind === "exact-feature" && p.source === m))
          throw new B("invalid-input", T`Unknown object id: ${m}`);
      return i.warm(Pn(h, d)), { kernel: r, bodies: d.map((m) => o.scope(() => {
        const p = bs(), b = Bt(o, h, m, { named: !0, limits: f.limits, breps: i, notes: p }), g = o.topology(b);
        if (g.edges.length > ji)
          throw new B("unsupported", T`${h.nodes[m].name} has ${g.edges.length} edges, more than ${ji} can be listed. Fillet every edge or a face instead.`);
        const y = ri(g);
        return { id: m, name: h.nodes[m].name, edges: Eh(g, p).map((w, M) => {
          const x = g.edges[w], $ = y[w];
          return { number: M + 1, curve: x.curve, length: x.length, points: x.points.map((E) => [...E]), ...$.reference ? { reference: $.reference } : { unreferable: $.reason } };
        }) };
      })) };
    },
    edgeCurves(l, u, f, h = {}) {
      const d = jn(l), [m] = u;
      if (u.length !== 1 || !d.roots.includes(m) || !f?.length)
        throw new B("invalid-input", T("Choose edges that go on from one another."));
      return i.warm(Pn(d, [m])), { kernel: r, ...o.scope(() => {
        const p = Bt(o, d, m, { named: !0, limits: h.limits, breps: i });
        return { pieces: Kw(o, p, Us(o, d, p, f)) };
      }) };
    },
    meetCurves(l, u, f = {}) {
      const h = jn(l);
      if (u.length !== 2 || u[0] === u[1] || u.some((d) => !h.roots.includes(d)))
        throw new B("invalid-input", T("Name two bodies."));
      return i.warm(Pn(h, [...u])), { kernel: r, ...o.scope(() => {
        const [d, m] = u.map((p) => Bt(o, h, p, { named: !0, limits: f.limits, breps: i }));
        return { pieces: Hw(o, d, m) };
      }) };
    },
    layCurve(l, u, f, h = {}) {
      const d = jn(l), [m] = u;
      if (u.length !== 1 || !d.roots.includes(m) || !f || !Array.isArray(f.path?.segments) || !f.path.segments.length || f.path.segments.length > G1)
        throw new B("invalid-input", T("Name one body and a line to lay onto it."));
      return i.warm(Pn(d, [m])), { kernel: r, ...o.scope(() => Gw(o, Bt(o, d, m, { named: !0, limits: h.limits, breps: i }), f.path, [...f.down])) };
    },
    flatPatterns(l, u, f, h = {}) {
      const { doc: d, targets: m } = a(l, u);
      return { kernel: r, bodies: m.map((p) => o.scope(() => {
        const b = Bt(o, d, p, { named: !0, limits: h.limits, breps: i });
        try {
          return rM(o, d, p, b, f);
        } catch (g) {
          if (ro(g))
            throw g;
          const y = Ud(d, p), w = (v) => {
            try {
              return o.scope(() => {
                const A = Bt(o, d, v, { named: !0, limits: h.limits, breps: i });
                o.sheetMetal.flatPattern(A);
              }), !0;
            } catch (A) {
              if (ro(A))
                throw A;
              return !1;
            }
          }, M = y.map(w), x = M.lastIndexOf(!0), $ = x >= 0 && x < y.length - 1 ? d.nodes[y[x + 1]] : void 0, E = g instanceof Error ? g.message : String(g);
          throw new B("invalid-input", $ ? T`${d.nodes[p].name} cannot be laid flat since ${$.name}: it changes the sheet in a way that has no flat form. Cut sheet metal with a cut-out (sheetmetal cut), straight through the sheet. (${E})` : T`${d.nodes[p].name} cannot be laid flat: it is not a sheet of one thickness with round bends. (${E})`);
        }
      })) };
    },
    edgeNames(l, u, f = {}) {
      const h = jn(l);
      return i.warm(Pn(h, u)), { kernel: r, features: u.map((d) => o.scope(() => {
        const m = h.nodes[d];
        if (m?.kind !== "exact-feature")
          throw new B("invalid-input", T`${d} is not an exact feature`);
        const p = Co(m, h).edges;
        if (!Tl(p))
          return { id: d };
        try {
          const b = bs(), g = Bt(o, h, m.source, { named: !0, limits: f.limits, breps: i, notes: b }), y = p.group ? j1(o.topology(g), p.group, h) : of(o, h, m, g, p.references, b), w = ri(o.topology(g));
          return { id: d, references: y.map((M) => w[M].reference) };
        } catch (b) {
          if (ro(b))
            throw b;
          return { id: d, problem: b instanceof Error ? b.message : String(b) };
        }
      })) };
    },
    featureDisplays(l, u, f = {}) {
      const h = jn(l), d = u?.length ? [...new Set(u)] : U1(h);
      if (d.length > lo)
        throw new B("invalid-input", T`Exact commands are limited to ${lo} bodies.`);
      for (const m of d)
        if (h.nodes[m]?.kind !== "exact-feature" && h.nodes[m]?.kind !== "surface" && h.nodes[m]?.kind !== "loft" && h.nodes[m]?.kind !== "code")
          throw new B("invalid-input", T`${m} is not an exact feature`);
      return i.warm(Pn(h, d)), { kernel: r, features: d.map((m) => o.scope(() => {
        const p = { ...h, nodes: { ...h.nodes, [m]: { ...h.nodes[m], transform: et() } } }, b = Iw(o, p, m, { solid: (g) => Bt(o, p, g, { limits: f.limits, breps: i }), cache: /* @__PURE__ */ new Map() });
        return b ? { id: m, name: h.nodes[m].name, display: { ...b.display, sourceKey: b.display.sourceKey }, volume: 0, area: b.area } : { id: m, name: h.nodes[m].name, ...bm(o, h, m, { ...f, breps: i }) };
      })) };
    },
    drawing(l, u, f = {}) {
      const { doc: h, targets: d } = a(l, u);
      return { kernel: r, ...Mm(o, h, d, { limits: f.limits, breps: i, fatal: ro }) };
    },
    section(l, u, f, h = {}) {
      const { doc: d, targets: m } = a(l, u);
      return { kernel: r, ...jm(o, d, m, f, { limits: h.limits, breps: i, fatal: ro }) };
    },
    faces(l, u, f = {}, h = !1) {
      const d = jn(l), m = [...new Set(u)];
      if (!m.length)
        throw new B("invalid-input", T("Name or select the bodies whose faces to list."));
      if (m.length > lo)
        throw new B("invalid-input", T`Exact commands are limited to ${lo} bodies.`);
      for (const g of m)
        if (!d.roots.includes(g))
          throw new B("invalid-input", T`Unknown object id: ${g}`);
      i.warm(Pn(d, m));
      const p = { triangles: dp }, b = (g, y, w) => {
        const M = o.bbox(g), x = Ca({ min: [...M.min], max: [...M.max] });
        let $ = Sn(o, g, { tolerance: x, angleDeg: 15, faces: !0 });
        if ($?.bands && $.planarFallbacks && ($ = Sn(o, g, { tolerance: x, angleDeg: 15, bands: !1, faces: !0 })), !$?.faceOf || $.indices.length / 3 > w.triangles)
          return {};
        w.triangles -= $.indices.length / 3;
        const E = new Map(y.map((S, I) => [S.name, I])), A = o.topology(g).faces.map((S) => S.name ? E.get(S.name) ?? -1 : -1);
        return { mesh: { positions: Float32Array.from($.positions), indices: Uint32Array.from($.indices), face: Int32Array.from($.faceOf, (S) => A[S] ?? -1) } };
      };
      return { kernel: r, bodies: m.map((g) => o.scope(() => {
        const y = bs(), w = Bt(o, d, g, { named: !0, limits: f.limits, breps: i, notes: y }), M = /* @__PURE__ */ new Map(), x = o.topology(w), $ = Om(y);
        let E = 0;
        for (const S of iv(x, y)) {
          if (!S.name || !Zn(S.name)) {
            E++;
            continue;
          }
          const I = M.get(S.name), N = $(S.name), k = { name: S.name, ...N ? { old: N } : {}, surface: S.surface, area: S.area, point: [...S.point], normal: [...S.normal], ...S.radius !== void 0 ? { radius: S.radius } : {}, ...S.axis ? { axis: { origin: [...S.axis.origin], direction: [...S.axis.direction] } } : {} };
          I ? M.set(S.name, { ...k.area > I.area ? k : I, area: I.area + k.area }) : M.set(S.name, k);
        }
        const v = [...M.values()];
        let A;
        if (x.edges.length <= ji) {
          const S = ri(x), I = ri({ faces: x.faces.map((N) => ({ name: N.name && ($(N.name)?.name ?? N.name) })), edges: x.edges }, !0);
          A = Eh(x, y).flatMap((N, k) => {
            const C = x.edges[N], P = S[N].reference;
            if (!P)
              return [];
            const _ = I[N].reference, F = C.faces.map((D) => $(x.faces[D].name)), O = _ && F.some(Boolean) ? { name: gc(_), sure: F.every((D) => !D || D.sure) } : void 0, z = { name: gc(P), ...O ? { old: O } : {}, number: k + 1, length: C.length };
            if (C.curve === "line" && C.points.length >= 2) {
              const D = C.points[0], R = C.points[C.points.length - 1], L = [R[0] - D[0], R[1] - D[1], R[2] - D[2]], U = Math.hypot(L[0], L[1], L[2]);
              return U > 1e-12 ? [{ ...z, curve: "line", point: [D[0], D[1], D[2]], direction: [L[0] / U, L[1] / U, L[2] / U] }] : [];
            }
            return C.curve === "circle" && C.center && C.axis && C.radius !== void 0 ? [{ ...z, curve: "circle", point: [...C.center], direction: [...C.axis], radius: C.radius }] : [];
          });
        }
        return { id: g, name: d.nodes[g].name, faces: v, ...A ? { edges: A } : {}, unnamed: E, ...h ? b(w, v, p) : {} };
      })) };
    },
    importStep(l, u, f = {}) {
      const h = f.limits?.maxStepImportBytes;
      if (h !== void 0 && l.byteLength > h)
        throw new B("unsupported", ml(u) ? T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports IGES files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer.` : T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      return ml(u) ? { kernel: r, ...o.scope(() => Zm(o, l, u, f.progress)) } : { kernel: r, ...o.scope(() => Sm(o, l, u, f.progress)) };
    },
    importFreecad(l, u, f = {}) {
      const h = f.limits?.maxStepImportBytes;
      if (h !== void 0 && l.byteLength > h)
        throw new B("unsupported", T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports FreeCAD files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer.`);
      const d = o.scope(() => {
        const p = Pr(o, Number.MAX_SAFE_INTEGER);
        return Qm(o, l, u, { lower: (b, g, y) => {
          const w = jn(b);
          return p.warm(Pn(w, [g])), Bt(o, w, g, { named: y, limits: f.limits, breps: p });
        } }, { progress: f.progress });
      });
      let m = d.fragment;
      if (d.features.length)
        try {
          const p = this.featureDisplays(m, d.features, f).features;
          m = { ...m, nodes: { ...m.nodes } };
          for (const b of p) {
            const g = m.nodes[b.id];
            g?.kind === "exact-feature" && (m.nodes[b.id] = { ...g, display: b.display });
          }
        } catch (p) {
          if (ro(p))
            throw p;
        }
      return { kernel: r, fragment: m, report: d.report, steps: d.steps };
    },
    importStepFeatures(l, u, f, h = {}) {
      const d = h.limits?.maxStepImportBytes;
      if (d !== void 0 && l.byteLength > d)
        throw new B("unsupported", T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(d / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      const m = o.scope(() => {
        const b = Pr(o, Number.MAX_SAFE_INTEGER);
        return lp(o, l, u, { lower: (g, y, w) => {
          const M = jn(g);
          return b.warm(Pn(M, [y])), Bt(o, M, y, { named: w, limits: h.limits, breps: b });
        } }, { usedParameters: f, progress: h.progress });
      });
      let p = m.fragment;
      if (m.exactFeatures.length)
        try {
          const b = this.featureDisplays(p, m.exactFeatures, h).features;
          p = { ...p, nodes: { ...p.nodes } };
          for (const g of b) {
            const y = p.nodes[g.id];
            y?.kind === "exact-feature" && (p.nodes[g.id] = { ...y, display: g.display });
          }
        } catch (b) {
          if (ro(b))
            throw b;
        }
      return { kernel: r, fragment: p, report: m.report, features: m.features, bodies: m.bodies };
    },
    stepEvidence(l, u = {}) {
      if ("bytes" in l) {
        const M = u.limits?.maxStepImportBytes;
        if (M !== void 0 && l.bytes.byteLength > M)
          throw new B("unsupported", T`${l.file} is ${(l.bytes.byteLength / 1048576).toFixed(1)} MiB; this device reads STEP files of up to ${Math.round(M / 1048576)} MiB.`);
        return { kernel: r, evidence: o.scope(() => wl(o, l.bytes, l.file)) };
      }
      const f = this.measure(l.doc, l.ids, u), h = f.bodies.map((M) => {
        const x = this.exportStep(l.doc, [M.id], u).step, $ = new TextEncoder().encode(x);
        return { id: M.id, bytes: $, evidence: o.scope(() => wl(o, $, M.name + ".step")) };
      });
      for (const M of h)
        if (M.evidence.bodies.length !== 1)
          throw new B("kernel-failure", T`The STEP file read back with ${M.evidence.bodies.length} bodies instead of ${1}.`);
      const d = (l.doc.title.replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g, "-").trim().slice(0, 230) || "design") + ".step", m = new Uint8Array(h.reduce((M, x) => M + x.bytes.byteLength, 0));
      let p = 0;
      for (const M of h)
        m.set(M.bytes, p), p += M.bytes.byteLength;
      const b = h.map((M) => M.evidence.bodies[0]), g = {
        ...h[0].evidence,
        file: { name: d, bytes: m.byteLength, sha256: Pl(m), header: h[0].evidence.file.header },
        bodies: b,
        notes: h.flatMap((M) => M.evidence.notes),
        totals: { volumeMm3: b.reduce((M, x) => M + x.volumeMm3, 0), areaMm2: b.reduce((M, x) => M + x.areaMm2, 0), faces: b.reduce((M, x) => M + x.faces.total, 0), edges: b.reduce((M, x) => M + x.edges.total, 0) }
      }, y = (M, x) => Math.abs(M - x) / Math.max(Math.abs(M), 1e-12), w = f.bodies.map((M, x) => {
        const $ = b[x], E = y(M.volume, $.volumeMm3), v = y(M.area, $.areaMm2);
        return { id: M.id, name: M.name, volumeMm3: M.volume, readVolumeMm3: $.volumeMm3, areaMm2: M.area, readAreaMm2: $.areaMm2, volumeDeviation: E, areaDeviation: v, pass: $.valid && E <= Xa && v <= Xa };
      });
      return { kernel: r, evidence: { ...g, roundTrip: { tolerance: Xa, bodies: w, pass: w.every((M) => M.pass) } } };
    },
    exportStep(l, u, f) {
      const h = a(l, u);
      return o.scope(() => {
        const d = /* @__PURE__ */ new Map(), m = (A, S) => {
          const I = Va(A, S);
          if (![...I.values()].some((C) => C.color))
            return;
          const N = Bt(o, A, S, { named: !0, limits: f?.limits, breps: i }), k = o.topology(N).faces.map((C) => C.name ? I.get(C.name)?.color : void 0);
          if (o.isValid(N))
            return d.set(N, k), N;
        }, { doc: p, targets: b, solids: g } = (() => {
          try {
            const A = c(h, f);
            return { ...A, solids: A.solids.map((S, I) => m(A.doc, A.targets[I]) ?? S) };
          } catch (A) {
            throw A instanceof Zs ? new Zs(A.bodyName, A.finding, A.wayOut, T("STEP export was stopped; nothing was written.")) : A;
          }
        })(), y = rv(p, b);
        for (const [A, { source: S }] of y ?? [])
          av(Va(p, A), Va(p, S)) || y.delete(A);
        if (g.length > 1 && !y) {
          const A = g.reduce((I, N) => I + o.solidCount(N), 0), S = Wl(o).union(g[0], ...g.slice(1));
          if (o.solidCount(S) !== A) {
            for (let I = 0; I < g.length; I++)
              for (let N = I + 1; N < g.length; N++)
                if (o.solidCount(o.union(g[I], g[N])) < o.solidCount(g[I]) + o.solidCount(g[N]))
                  throw new B("unsupported", T`${p.nodes[b[I]].name} and ${p.nodes[b[N]].name} touch or overlap, so one STEP file would merge them. Export them separately or combine them first.`);
            throw new B("unsupported", T("Selected bodies touch or overlap, so one STEP file would merge them. Export them separately or combine them first."));
          }
        }
        const w = b.map((A, S) => {
          const I = { name: p.nodes[A].name, color: ov(p.nodes[A].color) }, N = y?.get(A);
          return y ? N ? { ...I, solid: g[b.indexOf(N.source)], placement: N.placement } : { ...I, solid: g[S], placement: sv } : { ...I, solid: g[S] };
        }), M = [...new Set(w.map((A) => A.solid))], { step: x, lost: $ } = W2(o.exportStep(w, b.length > 1 && cv(p.title) ? { product: p.title } : {}), M.map((A) => {
          const S = d.get(A);
          return { faces: S ? o.topology(A).faces : [], pieces: o.solidCount(A), ...S ? { colours: S } : {} };
        })), E = w.flatMap((A) => $.includes(M.indexOf(A.solid)) ? [A.name] : []), v = new TextEncoder().encode(x).byteLength;
        if (v > hp)
          throw new B("unsupported", T("The STEP file exceeds 64 MiB."));
        return { kernel: r, bodies: b.map((A) => ({ id: A, name: p.nodes[A].name })), step: x, bytes: v, ...E.length ? { plain: E } : {} };
      });
    }
  };
}
let $i;
function bp(e = {}) {
  const { mesh: t, ...n } = e;
  return $i ?? ($i = Promise.all([py(n), t ?? import("../dist-DEpgfsM0.js").then((o) => o.createGeometryKernel())]).then(([o, s]) => gp(o, s), (o) => {
    throw $i = void 0, o;
  })), $i;
}
const lv = (e) => {
  if (!e.section)
    throw new B("invalid-input", T("Give the section axis and up to five cut positions."));
  return e.section;
}, Ei = (e) => {
  const t = e.step?.bytes;
  if (t instanceof Uint8Array)
    return t;
  if (t instanceof ArrayBuffer)
    return new Uint8Array(t);
  throw new B("invalid-input", T("Give the STEP file to import."));
};
function fv(e, t) {
  if (!t.freeform)
    throw new B("invalid-input", T("Give the cage to build."));
  const { cage: n, thickness: o, name: s } = t.freeform, r = up(e.kernel, n, { ...o !== void 0 ? { thickness: o } : {}, ...s ? { name: s } : {} });
  return { body: r.body, kind: r.kind, pieces: r.pieces, checks: r.checks, buildMs: r.timing.buildMs, checkMs: r.timing.checkMs };
}
function yp(e, t, n = 0, o = {}) {
  const s = performance.now();
  return { ...t.operation === "measure" ? { operation: "measure", ...e.measure(t.document, t.bodies, o) } : t.operation === "feature-display" ? { operation: "feature-display", ...e.featureDisplays(t.document, t.bodies, o) } : t.operation === "edge-names" ? { operation: "edge-names", ...e.edgeNames(t.document, t.bodies, o) } : t.operation === "flat-pattern" ? { operation: "flat-pattern", ...e.flatPatterns(t.document, t.bodies, t.flat ?? {}, o) } : t.operation === "edges" ? { operation: "edges", ...e.edges(t.document, t.bodies, o) } : t.operation === "drawing" ? { operation: "drawing", ...e.drawing(t.document, t.bodies, o) } : t.operation === "section" ? { operation: "section", ...e.section(t.document, t.bodies, lv(t), o) } : t.operation === "import-step" || t.operation === "import-iges" ? { operation: t.operation, ...e.importStep(Ei(t), t.step.name, o) } : t.operation === "import-freecad" ? { operation: "import-freecad", ...e.importFreecad(Ei(t), t.step.name, o) } : t.operation === "import-step-features" ? { operation: "import-step-features", ...e.importStepFeatures(Ei(t), t.step.name, Object.keys(t.document.parametric?.parameters ?? {}), o) } : t.operation === "faces" ? { operation: "faces", ...e.faces(t.document, t.bodies, o, t.faceMesh === !0) } : t.operation === "edge-curves" ? { operation: "edge-curves", ...e.edgeCurves(t.document, t.bodies, t.along, o) } : t.operation === "meet-curves" ? { operation: "meet-curves", ...e.meetCurves(t.document, t.bodies, o) } : t.operation === "lay-curve" ? { operation: "lay-curve", ...e.layCurve(t.document, t.bodies, t.curve, o) } : t.operation === "freeform" ? { operation: "freeform", kernel: e.info, ...fv(e, t) } : t.operation === "step-evidence" ? { operation: "step-evidence", ...e.stepEvidence(t.step ? { bytes: Ei(t), file: t.step.name } : { doc: t.document, ids: t.bodies }, o) } : { operation: "export-step", ...e.exportStep(t.document, t.bodies, o) }, timing: { loadMs: n, runMs: performance.now() - s, memoryBytes: e.kernel.memory().heap } };
}
function uv(e = {}) {
  const { limits: t, ...n } = e, o = { ...t && typeof t.maxMemoryBytes == "number" && typeof t.requestTimeoutMs == "number" ? pm(t) : {}, ...n }, s = () => new Error(T("Request cancelled"));
  return {
    async run(r, i) {
      if (i?.aborted)
        throw s();
      const a = performance.now(), c = await bp(o), l = performance.now();
      if (i?.aborted || (await new Promise((f) => setTimeout(f, 0)), i?.aborted))
        throw s();
      const u = yp(c, r, l - a, { limits: t });
      if (i?.aborted)
        throw s();
      return u;
    }
  };
}
var pv = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  CURVED_EDGE_WEIGHT: Zl,
  CrossCheckError: Zs,
  EXACT_KERNEL_ID: $d,
  EXACT_KERNEL_PACKAGE: xd,
  EXACT_KERNEL_VERSION: vd,
  EXACT_LIMITS_DESKTOP: P2,
  EXACT_LIMITS_NONE: N2,
  EXACT_LIMITS_TABLET: dm,
  ExactKernelError: B,
  ExactLoweringError: Bs,
  IGES_ENTITY_NAMES: Km,
  MANY_LOOPS: kd,
  MAX_DRAWING_EDGES: Jc,
  MAX_DRAWING_FACES: Zc,
  MAX_DRAWING_TRIANGLES: fa,
  MAX_EXACT_BODIES: lo,
  MAX_IGES_BODIES: es,
  MAX_IGES_ENTITIES: fl,
  MAX_IGES_FACES: Li,
  MAX_IGES_IMPORT_BYTES: ll,
  MAX_IGES_INSTANCES: ul,
  MAX_IGES_POLES: kn,
  MAX_LISTED_EDGES: ji,
  MAX_PICK_TRIANGLES: dp,
  MAX_POLYHEDRON_FACES: Kc,
  MAX_RECOGNISED_FACES: pl,
  MAX_SECTION_EDGES: cl,
  MAX_SECTION_PLANES: Bm,
  MAX_STEP_BYTES: hp,
  MIN_EXACT_SEGMENTS: Hc,
  buildFreeform: up,
  cadScript: I2,
  checkExactFeatureCost: Yc,
  checkedKernel: Wl,
  compareSolids: Mn,
  compareWithMesh: sm,
  createBrepCache: Pr,
  createExactBackend: bp,
  createExactBackendFromKernel: gp,
  createInThreadExactHost: uv,
  detectGridCreases: Pm,
  displayMesh: Vc,
  displayTessellation: vn,
  drawingMeshTolerance: Ca,
  evaluateCadScript: T2,
  exactDrawingBody: ym,
  exactDrawingData: Mm,
  exactFeatureCost: gm,
  exactFeatureDisplay: bm,
  exactGuardSeconds: mm,
  exactKernelIdentity: Ed,
  exactKernelOptions: pm,
  exactSectionData: jm,
  exactTargets: mp,
  faceNotes: bs,
  facewiseMesh: Sn,
  featureEdges: of,
  guardKernel: om,
  igesToStep: qm,
  importFreecadFile: Qm,
  importIgesBodies: Zm,
  importStepBodies: Sm,
  importStepFeatures: lp,
  isFatalExactError: ro,
  isGuarded: XM,
  isIgesFileName: ml,
  lowerCodeShape: bo,
  lowerDocumentBody: Fa,
  lowerDocumentNode: Bt,
  readIges: Vm,
  readStoredBody: Hr,
  resolveExactLimits: _2,
  resolveFeatureEdges: Us,
  revolveProfile: ql,
  runExactRequest: yp,
  sectionEdges: Um,
  sketchProfile: Cs,
  stepFeatureReport: fp,
  stepFileEvidence: wl,
  stepHoles: Jx,
  storedBody: rn,
  triangulatePolygon: Od
});
export {
  mv as a,
  Y1 as b,
  Fn as c,
  a0 as d,
  pv as e,
  m0 as i,
  v0 as p,
  Aa as r,
  u0 as s
};
