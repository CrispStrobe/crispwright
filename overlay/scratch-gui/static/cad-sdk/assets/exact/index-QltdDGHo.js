var up = Object.defineProperty;
var hp = (e, t, n) => t in e ? up(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Me = (e, t, n) => hp(e, typeof t != "symbol" ? t + "" : t, n);
import { t as T, ei as yh, ej as dp, bo as mp, ek as dl, Q as Fo, el as pp, em as Ue, en as Js, eo as Do, ep as _a, eq as Dt, er as Ca, es as on, et as gp, eu as bp, ev as yp, ew as Mp, ex as ef, ey as wp, ez as pn, eA as Lo, eB as Ln, eC as Yn, eD as xp, eE as Oa, eF as Fa, eG as vp, eH as $p, o as jt, eI as fc, eJ as As, eK as uc, eL as ml, dX as gn, eM as Jo, eN as Mi, eO as fo, eP as Ep, eQ as Sp, eR as $o, eS as Ri, eT as pl, eU as tf, eV as Ra, eW as Zr, eX as Ws, eY as Ap, eZ as jr, e_ as Hn, e$ as zi, f0 as gl, f1 as Mh, f2 as hc, f3 as Xt, f4 as Tp, f5 as Ip, f6 as Pp, f7 as bl, f8 as Sr, f9 as Oo, fa as Np, fb as kp, fc as Jr, fd as _p, fe as Cp, ff as Op, fg as Fp, fh as wh, fi as xh, fj as Rp, fk as yl, fl as zp, fm as Dp, fn as Ar, fo as vh, fp as $h, fq as Eh, aO as Tr, aM as Sh, K as ma, fr as Ah, db as Lp, fs as nf, ft as Ir, fu as of, fv as Bp, d9 as Up, eh as jp, fw as pa, fx as Gp, bW as sf, fy as ga, bw as Qe, aR as Vp, fz as Di, fA as Th, aN as Xp, fB as ur, dt as Hp, fC as Li, fD as Gr, V as ba, fE as Bi, fF as dc, fG as Kp, fH as Ih, fI as Wp, fJ as qp, c7 as Yp, fK as Zp, aL as Jp, fL as Eo, fM as Qp, fN as ar, bY as Ui, d4 as Ml, fO as e1, fP as t1, fQ as n1, fR as o1, fS as Ph, fT as rf, fU as za, fV as s1, fW as af, fX as r1, fY as Nh, fZ as cf, f_ as i1, f$ as a1, g0 as c1, g1 as l1, g2 as f1, g3 as u1, cc as h1, g4 as d1, U as mc, g5 as m1, g6 as p1, g7 as g1, g8 as b1, g9 as y1, ga as M1, bP as hr, gb as w1, gc as x1, gd as wl, v as v1, ec as $1, dT as E1, dV as S1, dv as xl, _ as ye, ge as vl, eb as A1, dQ as T1, gf as ya, cz as lf, gg as kh, gh as ff, gi as I1, gj as P1, gk as uf, bI as Da, L as Bn, gl as Qr, gm as N1, gn as k1, go as _1, bX as C1, f as O1 } from "../geometry.worker-CO2F0IWI.js";
const F1 = 1, La = 1e-6, ei = (e) => [...e.matchAll(/'((?:[^']|'')*)'/g)].map((t) => t[1].replace(/''/g, "'"));
function R1(e) {
  const t = /HEADER\s*;([\s\S]*?)ENDSEC\s*;/i.exec(e.slice(0, 65536))?.[1] ?? "", n = (f) => new RegExp(`${f}\\s*\\(([\\s\\S]*?)\\)\\s*;`, "i").exec(t)?.[1], o = n("FILE_DESCRIPTION"), s = n("FILE_NAME"), r = n("FILE_SCHEMA"), i = s ? ei(s) : [], a = o ? ei(o) : [], c = (f, h) => h && h.trim() ? { [f]: h.trim().slice(0, 200) } : {}, l = s ? [...s.matchAll(/\(([^()]*)\)/g)].map((f) => f[0]) : [], u = s ? ei(s.replace(/\([^()]*\)/g, "")) : [];
  return {
    schema: r ? ei(r).map((f) => f.trim()).filter(Boolean) : [],
    ...c("description", a[0]),
    ...c("name", i[0]),
    ...c("timestamp", i[1]),
    ...l.length >= 2 ? { ...c("preprocessor", u[2]), ...c("originatingSystem", u[3]) } : {}
  };
}
const An = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Qs = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], rn = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], dr = (e, t) => [e[0] * t, e[1] * t, e[2] * t], z1 = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], pc = (e) => Math.hypot(e[0], e[1], e[2]), Qo = (e) => dr(e, 1 / (pc(e) || 1)), $l = (e) => (e.surface === "cylinder" || e.surface === "cone") && !!e.axis;
function D1(e, t, n) {
  const { m: o, d: s } = yh(e, t, n.face), r = n.at ?? [0, 0, 0];
  return [0, 1, 2].map((i) => o[3 * i] * r[0] + o[3 * i + 1] * r[1] + o[3 * i + 2] * r[2] + s[i]);
}
function L1(e, t, n, o) {
  const s = yh(e, t, n.name), r = [o.point[0], o.point[1], o.point[2]];
  if (!$l(n))
    return { ...dp(s, o), origin: r };
  const i = Qo(o.normal), a = s.m, c = Qo(n.axis.direction), l = [0, 1, 2].map((d) => a[d] * c[0] + a[3 + d] * c[1] + a[6 + d] * c[2]), u = [2, 0, 1].reduce((d, m) => Math.abs(l[m]) > Math.abs(l[d]) + 1e-6 ? m : d), f = Qo(rn(c, i, -An(c, i))), h = l[u] < 0 ? dr(f, -1) : f;
  return { origin: r, u: Qo(z1(h, i)), v: h, n: i };
}
function B1(e, t) {
  if (!$l(e))
    throw new Error(T("Only a cylinder or cone can be unrolled."));
  const { origin: n, u: o, v: s, n: r } = t, { origin: i } = e.axis, a = Qo(e.axis.direction), c = Qs(n, i), l = rn(i, a, An(c, a)), u = Qs(n, l), f = pc(u), h = Qo(u), d = An(r, h) > 0 ? 1 : -1, m = (E) => {
    const v = Qs(E, i);
    return Math.atan2(An(v, o), An(v, h));
  };
  if (Math.abs(An(a, r)) < 1e-9)
    return { at: (E, v, A) => {
      const S = E / f, I = f + d * A;
      return rn(rn(rn(l, s, v), h, I * Math.cos(S)), o, I * Math.sin(S));
    }, back: (E) => [m(E) * f, An(Qs(E, l), s)], round: () => 2 * Math.PI * f, bend: () => d / f };
  const p = Math.abs(An(r, a)), b = Math.sqrt(1 - p * p), g = f / p, y = An(s, h) < 0 ? 1 : -1, w = y * g, M = dr(Qo(rn(s, h, -An(s, h))), -y), x = rn(n, s, w), $ = (E, v) => {
    const A = (w - v) * y;
    return { l: Math.hypot(E, A), a: Math.atan2(E, A) / p };
  };
  return {
    at: (E, v, A) => {
      const { l: S, a: I } = $(E, v), N = rn(dr(h, Math.cos(I)), o, Math.sin(I));
      return rn(rn(rn(x, M, S * b), N, S * p), rn(dr(N, b), M, -p), d * A);
    },
    back: (E) => {
      const v = m(E) * p, A = Qs(E, x), S = An(A, M), I = pc(rn(A, M, -S)), N = S * b + I * p;
      return [N * Math.sin(v), w - y * N * Math.cos(v)];
    },
    round: (E) => 2 * Math.PI * p * Math.abs(w - E),
    bend: (E) => d * b / (p * Math.max(1e-9, Math.abs(w - E))),
    tip: w
  };
}
function U1(e, ...t) {
  const n = /* @__PURE__ */ new Set(), o = (f) => {
    n.has(f) || !e.nodes[f] || (n.add(f), Fo(e.nodes[f]).forEach(o));
  };
  t.forEach(o);
  const { joints: s, tracers: r, drawings: i, assembly: a, modelSource: c, ...l } = e, u = [...n].flatMap((f) => {
    const h = e.nodes[f];
    if (h.kind === "instance" && !t.includes(h.source))
      return [h.source];
    if (h.kind === "loft")
      return mp(h).filter((d) => !t.includes(d));
    if (h.kind === "exact-feature" && h.upTo) {
      const d = dl(e, f, h.upTo);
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
const er = (e, t) => e.map((n, o) => n - t[o]), ti = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], hf = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function j1(e, t) {
  const n = (s) => [t.positions[3 * s], t.positions[3 * s + 1], t.positions[3 * s + 2]];
  let o = 1 / 0;
  for (let s = 0; s < t.indices.length; s += 3) {
    const r = [n(t.indices[s]), n(t.indices[s + 1]), n(t.indices[s + 2])], i = hf(er(r[1], r[0]), er(r[2], r[0])), a = Math.hypot(...i);
    if (a < 1e-18)
      continue;
    let c = !0;
    for (let l = 0; l < 3; l++) {
      const u = r[l], f = er(r[(l + 1) % 3], u), h = er([...e], u);
      ti(hf(f, h), i) < 0 && (c = !1);
      const d = Math.max(0, Math.min(1, ti(h, f) / (ti(f, f) || 1)));
      o = Math.min(o, Math.hypot(...h.map((m, p) => m - d * f[p])));
    }
    c && (o = Math.min(o, Math.abs(ti(er([...e], r[0]), i)) / a));
  }
  return o;
}
const rt = (e) => Number(e.toFixed(9)) + 0, Bo = (e) => {
  for (; ; ) {
    const t = Math.random().toString(36).slice(2, 8);
    if (t.length === 6 && !e(t))
      return t;
  }
}, po = (e) => /^([0-9a-z]{6})x\d+$/.exec(e)?.[1] ?? e, df = (e) => ({ kind: "drawing", id: e, points: {}, curves: [] });
function mf(e) {
  const t = {};
  for (const n in e.points)
    t[n] = [e.points[n][0], e.points[n][1]];
  return { ...e, points: t, curves: e.curves.map((n) => ({ ...n })), ...e.rules ? { rules: e.rules.map((n) => n.kind === "fix" ? { ...n, at: [n.at[0], n.at[1]] } : { ...n }) } : {}, ...e.areas ? { areas: structuredClone(e.areas) } : {}, ...e.made ? { made: structuredClone(e.made) } : {} };
}
class G1 {
  constructor(t) {
    Me(this, "points");
    Me(this, "curves");
    Me(this, "rules");
    Me(this, "areas");
    /** What made some of the curves (sketch-made.ts). */
    Me(this, "made");
    Me(this, "id");
    // ---- Parts ----
    /** Where each curve was found last; checked at every use, since the list changes. */
    Me(this, "places", /* @__PURE__ */ new Map());
    const n = mf(t);
    this.id = n.id, this.points = n.points, this.curves = n.curves, this.rules = n.rules ?? [], this.areas = n.areas, this.made = n.made ?? [];
  }
  get profile() {
    return mf({ kind: "drawing", id: this.id, points: this.points, curves: this.curves, ...this.rules.length ? { rules: this.rules } : {}, ...this.areas?.length ? { areas: this.areas } : {}, ...this.made.length ? { made: this.made } : {} });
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
      if (Ue(s, t) < 1e-6)
        return o;
    const n = Bo((o) => Object.hasOwn(this.points, o));
    return this.points[n] = [rt(t[0]), rt(t[1])], n;
  }
  newCurve() {
    return Bo((t) => this.curves.some((n) => n.id === t));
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
    return this.curves.push({ id: s, kind: "circle", center: t, radius: rt(n), ...o ? { construction: !0 } : {} }), s;
  }
  /** Adds a rule unless the same is there. */
  rule(t, n = Bo((o) => this.rules.some((s) => po(s.id) === o))) {
    const o = (r) => {
      const { id: i, value: a, at: c, ...l } = r, u = [l.a, l.b].filter(Boolean).sort();
      return JSON.stringify([l.kind, ...u, l.point, l.curve, l.about]);
    }, s = this.rules.find((r) => o(r) === o(t));
    return s ? ("value" in t && "value" in s && (s.value = t.value), s.id) : (this.rules.push({ id: n, ...t }), n);
  }
  /** Changes a size, and the sizes that belong to it. */
  setValue(t, n) {
    const o = po(t);
    for (const s of this.rules)
      po(s.id) === o && "value" in s && (s.value = n);
  }
  removeRule(t) {
    const n = po(t);
    this.rules = this.rules.filter((o) => po(o.id) !== n), this.prune();
  }
  /** Takes away what nothing uses any more: rules about parts that are gone, then points without a curve or a use. */
  prune() {
    const t = new Set(this.curves.map((o) => o.id));
    this.rules = this.rules.filter((o) => {
      const { points: s, curves: r } = Js(o);
      return s.every((i) => Object.hasOwn(this.points, i)) && r.every((i) => t.has(i));
    }), this.pruneMakers();
    const n = /* @__PURE__ */ new Set([...this.curves.flatMap(Do), ...this.made.flatMap(_a)]);
    for (let o = !0; o; ) {
      o = !1;
      for (const s of Object.keys(this.points)) {
        if (n.has(s))
          continue;
        const r = this.rules.filter((a) => Js(a).points.includes(s)), i = r.filter((a) => a.kind === "on").length;
        i >= 2 && r.length > i || (delete this.points[s], this.rules = this.rules.filter((a) => !r.includes(a)), o = !0);
      }
    }
  }
  remove(t) {
    const n = new Set(t);
    for (const o of this.made)
      if (o.kind === "curve" && !Dt(this, o.id).some((s) => n.has(s.id))) {
        const s = o.through.filter((r) => !n.has(r));
        s.length < o.through.length && s.length >= (o.closed ? 3 : 2) && (o.handles = o.handles?.filter((r, i) => !n.has(o.through[i])), o.through = s);
      }
    for (const o of this.made)
      if (Dt(this, o.id).some((s) => n.has(s.id))) {
        if (o.kind === "face") {
          for (const s of Dt(this, o.id))
            n.has(s.id) && (o.edges[Ca(s.id)] = null);
          for (const s of Dt(this, o.id))
            o.edges[Ca(s.id)] || n.add(s.id);
          continue;
        }
        for (const s of Dt(this, o.id))
          n.add(s.id);
        if (o.kind === "curve" || o.kind === "text")
          for (const s of _a(o))
            this.curves.some((r) => on(this, r.id) !== o && Do(r).includes(s)) || (this.rules = this.rules.filter((r) => !(r.kind === "fix" && r.point === s)));
      }
    this.curves = this.curves.filter((o) => !n.has(o.id) && !Do(o).some((s) => n.has(s))), this.rules = this.rules.filter((o) => !n.has(o.id)), this.prune();
  }
  /** Two points become one. */
  merge(t, n) {
    if (t === n)
      return;
    if (on(this, n)) {
      if (on(this, t))
        return;
      [t, n] = [n, t];
    }
    const o = (s) => s === n ? t : s;
    this.curves = this.curves.map((s) => s.kind === "circle" ? { ...s, center: o(s.center) } : { ...s, from: o(s.from), to: o(s.to) }).filter((s) => s.kind === "circle" || s.from !== s.to), this.rules = this.rules.map((s) => {
      const r = { ...s };
      if (Js(s).points.length)
        for (const i of ["a", "b", "point"])
          r[i] === n && (r[i] = t);
      return r;
    }).filter((s) => !("a" in s && s.a === s.b)), this.rules = this.rules.filter((s) => !((s.kind === "on" || s.kind === "midpoint" || s.kind === "line-distance") && Do(this.curves.find((r) => r.id === s.curve) ?? { kind: "line", from: "", to: "" }).includes(s.point)));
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
    return on(this, t) ?? this.made.find((n) => n.id === t);
  }
  newMaker() {
    return Bo((t) => this.made.some((n) => n.id === t) || this.curves.some((n) => n.id.startsWith(t)));
  }
  /** Works out again what is made of what has changed. */
  remake(t) {
    this.take(gp(this.profile, t));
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
    this.made = this.made.filter((o) => !t.size || !this.curves.some((s) => on({ made: [o] }, s.id)) && !((o.kind === "rows" || o.kind === "round") && o.of.some((s) => t.has(s) || this.made.some((r) => r.id === s))) ? !1 : (o.kind === "rows" || o.kind === "round") && (o.of = o.of.filter((s) => t.has(s) || this.made.some((r) => r.id === s && !n.includes(s))), !o.of.length) ? (n.push(o.id), !1) : _a(o).every((s) => Object.hasOwn(this.points, s)));
  }
  /** The lines stay, what made them goes: from now on they are lines like others. */
  release(t) {
    const n = this.maker(t);
    if (n) {
      for (const o of this.made)
        (o.kind === "rows" || o.kind === "round") && o.of.includes(n.id) ? o.of = o.of.flatMap((s) => s === n.id ? Dt(this, s).map((r) => r.id) : [s]) : o.kind === "text" && o.along?.includes(n.id) && (o.along = o.along.flatMap((s) => s === n.id ? Dt(this, s).map((r) => r.id) : [s]));
      this.made = this.made.filter((o) => o !== n);
    }
  }
  /** Curves chosen for a maker: a maker of which all is chosen by its name, so that it may change later. */
  sourcesOf(t) {
    const n = /* @__PURE__ */ new Set();
    for (const s of t) {
      const r = on(this, s);
      n.add(r && Dt(this, r.id).every((i) => t.includes(i.id)) ? r.id : s);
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
    return this.made.push({ id: i, kind: "curve", through: [...t], ...o ? { closed: !0 } : {}, ...s ? { handles: s } : {} }), this.remake(n), r && this.setConstruction(Dt(this, i).map((a) => a.id), !0), i;
  }
  /** The handles of a curve as they are, also those that follow by themselves. */
  handles(t) {
    const n = this.maker(t);
    return n?.kind === "curve" ? bp(n.through.map((o) => this.points[o]), n.handles, !!n.closed) : [];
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
    u[2 * o] = rt(s[0]), u[2 * o + 1] = rt(s[1]);
    const b = Math.hypot(u[f], u[f + 1]);
    !i && p && h > 1e-9 && (u[f] = rt(-s[0] / h * b), u[f + 1] = rt(-s[1] / h * b)), l[n] = u, a.handles = l, this.remake(r);
  }
  /** Text with its lower left corner at a point. `letters`: its outlines at size 1. */
  text(t, { along: n, flip: o, ...s }, r, i, a = this.newMaker()) {
    const c = { at: [...this.points[t]], size: i(s.size), angle: i(s.angle, "deg") }, l = yp(a, r, c);
    if (!l.curves.length)
      throw new Error(T("Enter text containing visible characters"));
    const u = Dt(this, a)[0]?.construction, f = { id: a, kind: "text", at: t, ...s, drawn: c, ...n?.length ? { along: [...n], ...o ? { flip: !0 } : {}, letters: Mp(r, c) } : {} }, h = this.made.findIndex((m) => m.id === a);
    if (h < 0 ? this.made.push(f) : this.made[h] = f, h >= 0 && n?.some((m) => this.made.findIndex((p) => p.id === m) > h)) {
      const m = /* @__PURE__ */ new Set([a]);
      for (let p = 0; p < m.size; ) {
        p = m.size;
        for (const b of this.made)
          (b.kind === "rows" || b.kind === "round") && b.of.some((g) => m.has(g) || m.has(on(this, g)?.id ?? "")) && m.add(b.id);
      }
      this.made = [...this.made.filter((p) => !m.has(p.id)), ...this.made.filter((p) => m.has(p.id))];
    }
    if (u)
      for (const m of l.curves)
        m.construction = !0;
    const d = this.profile;
    return ef(d, a, l), this.take(d), this.remake(i), a;
  }
  /** The line that text at this place follows: the one it lies on or, at an end, the only one that ends there. */
  lineAt(t) {
    const n = t.point ? this.at(t.point).map((s) => s.id) : t.middle ? [t.middle] : t.on ?? [], o = [...new Set(n.flatMap((s) => {
      const r = on(this, s);
      return !this.curves.some((i) => i.id === s) || r?.kind === "text" ? [] : r?.kind === "curve" ? [r.id] : [s];
    }))];
    return o.length === 1 ? o : void 0;
  }
  /** Edges of the face as lines that follow the body. `lines` gives the curves of an edge; returned: the curves of each added edge. */
  useFaceEdges(t, n, o) {
    const s = (u) => fc(u);
    let r = this.made.find((u) => u.kind === "face" && u.body === o?.body && u.edges.every((f) => !f || !!n(f)));
    r || (r = { id: this.newMaker(), kind: "face", edges: [] }, this.made.push(r)), o && Object.assign(r, { body: o.body, place: [...o.place], was: o.was });
    const i = t.map((u) => {
      const f = r.edges.findIndex((h) => h && s(h) === s(u));
      return f >= 0 ? f : r.edges.push(u) - 1;
    }), a = new Set(this.curves.filter((u) => u.construction).map((u) => u.id)), c = this.profile, l = wp(r.id, r.edges.map((u) => u ? n(u) : void 0));
    for (const u of l.curves)
      a.has(u.id) && (u.construction = !0);
    return ef(c, r.id, l), this.take(c), i.map((u) => Dt(this, r.id).filter((f) => Ca(f.id) === u).map((f) => f.id));
  }
  /** One more point on a curve with handles, where it is met; its shape stays nearly the same. */
  addThrough(t, n, o) {
    const s = this.maker(t);
    if (s?.kind !== "curve")
      return;
    const r = Dt(this, s.id), i = r.map((l, u) => ({ i: u, n: Lo(pn(this, l) ?? { type: "line", a: [1e9, 0], b: [1e9, 1] }, n), s: pn(this, l) })).filter((l) => l.s).sort((l, u) => l.n.d - u.n.d)[0];
    if (!i?.s)
      return;
    const a = Math.floor(i.i / (r.length / (s.closed ? s.through.length : s.through.length - 1))), c = this.point(Ln(i.s, i.n.u));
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
    const s = Ue(t, n), r = Math.atan2(n[1] - t[1], n[0] - t[0]), i = this.circle(this.point(t), s, !0), a = Array.from({ length: o }, (l, u) => this.point(u ? [t[0] + s * Math.cos(r + u * Yn / o), t[1] + s * Math.sin(r + u * Yn / o)] : n)), c = a.map((l, u) => this.line(l, a[(u + 1) % o]));
    return a.forEach((l) => this.rule({ kind: "on", point: l, curve: i })), c.slice(1).forEach((l) => this.rule({ kind: "equal", a: c[0], b: l })), { curves: c, corners: a, circle: i };
  }
  star(t, n, o, s = 0.45) {
    if (!Number.isInteger(o) || o < 3 || o > 32)
      throw new Error(T("A star has from 3 to 32 tips."));
    const r = Ue(t, n), i = Math.atan2(n[1] - t[1], n[0] - t[0]), a = this.point(t), c = [this.circle(a, r, !0), this.circle(a, r * s, !0)], l = Array.from({ length: 2 * o }, (f, h) => this.point(h ? [t[0] + r * (h % 2 ? s : 1) * Math.cos(i + h * Math.PI / o), t[1] + r * (h % 2 ? s : 1) * Math.sin(i + h * Math.PI / o)] : n)), u = l.map((f, h) => this.line(f, l[(h + 1) % l.length]));
    return l.forEach((f, h) => this.rule({ kind: "on", point: f, curve: c[h % 2] })), u.slice(1).forEach((f) => this.rule({ kind: "equal", a: u[0], b: f })), { curves: u };
  }
  /** Two half circles of radius `r` round `a` and `b`, joined by lines. */
  slot(t, n, o) {
    const s = Ue(t, n);
    if (s < 0.01 || !(o >= 5e-3))
      throw new Error(T("That slot is too small."));
    const r = -(n[1] - t[1]) / s * o, i = (n[0] - t[0]) / s * o, [a, c, l, u] = [[t[0] - r, t[1] - i], [n[0] - r, n[1] - i], [n[0] + r, n[1] + i], [t[0] + r, t[1] + i]].map((m) => this.point(m)), f = [this.line(a, c), this.arc(c, l, 1), this.line(l, u), this.arc(u, a, 1)];
    f.forEach((m, p) => this.rule({ kind: "tangent", a: m, b: f[(p + 1) % 4] })), this.rule({ kind: "equal", a: f[1], b: f[3] });
    const h = this.point(t), d = this.point(n);
    return this.rule({ kind: "midpoint", point: h, curve: this.line(u, a, !0) }), this.rule({ kind: "midpoint", point: d, curve: this.line(c, l, !0) }), this.line(h, d, !0), { curves: f };
  }
  /** A smooth curve through points, made of arcs that run into each other. */
  smooth(t, n = !1, o) {
    const s = t.filter((d, m) => !m || Ue(d, t[m - 1]) > 5e-3);
    if (n && s.length > 2 && Ue(s[0], s[s.length - 1]) <= 5e-3 && s.pop(), s.length < (n ? 3 : 2))
      throw new Error(T("A curve needs more points."));
    const r = s.length, i = (d) => n ? s[(d + r) % r] : s[Math.max(0, Math.min(r - 1, d))], a = (d) => {
      const m = Math.hypot(d[0], d[1]) || 1;
      return [d[0] / m, d[1] / m];
    }, c = (d, m, p) => {
      const b = Ue(d, m) || 1, g = Ue(m, p) || 1;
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
      const { middle: m, bulges: p } = xp(s[d], s[(d + 1) % r], l[d], l[(d + 1) % r]), b = this.point(m);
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
    const s = Ue(t, n);
    if (!(s >= 5e-3) || !(o >= 5e-3))
      throw new Error(T("That ellipse is too small."));
    if (Math.abs(s - o) < 1e-9)
      return { curves: [this.circle(this.point(t), s)] };
    const r = (n[0] - t[0]) / s, i = (n[1] - t[1]) / s, a = 16, c = (u, f) => [u * r - f * i, u * i + f * r], l = Array.from({ length: a }, (u, f) => f * Yn / a);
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
      const s = pn(this, t);
      if (s?.type === "arc") {
        const r = Lo(s, this.points[o]).u;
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
    const [r, i] = this.corner(t), a = this.points[t], c = [r, i].map((b) => pn(this, b)), l = (b) => b.type === "line" ? [1, -1].map((g) => {
      const y = Ue(b.a, b.b), w = -(b.b[1] - b.a[1]) / y * n * g, M = (b.b[0] - b.a[0]) / y * n * g;
      return { type: "line", a: [b.a[0] + w, b.a[1] + M], b: [b.b[0] + w, b.b[1] + M] };
    }) : [b.radius + n, Math.abs(b.radius - n)].filter((g) => g > 1e-6).map((g) => ({ ...b, radius: g }));
    let u;
    for (const b of l(c[0]))
      for (const g of l(c[1]))
        for (const y of Oa(b, g)) {
          const w = c.map((M) => {
            const x = Lo(M, y);
            return Math.abs(x.d - n) < 1e-6 && x.u > 1e-9 && x.u < 0.999999999 ? Ln(M, x.u) : void 0;
          });
          w[0] && w[1] && (!u || Ue(y, a) < u.d) && (u = { c: y, touch: w, d: Ue(y, a) });
        }
    if (!u)
      throw new Error(T`A radius of ${n} mm does not fit in this corner.`);
    const [f, h] = u.touch.map((b) => this.point(b)), d = Math.atan2(u.touch[0][1] - u.c[1], u.touch[0][0] - u.c[0]);
    let m = Math.atan2(u.touch[1][1] - u.c[1], u.touch[1][0] - u.c[0]) - d;
    m > Math.PI && (m -= Yn), m < -Math.PI && (m += Yn), this.endAt(r, r.from === t ? "from" : "to", f), this.endAt(i, i.from === t ? "from" : "to", h);
    const p = this.arc(f, h, Math.tan(m / 4));
    return this.keepsCorner(t, r.id, i.id), this.rule({ kind: "tangent", a: r.id, b: p }), this.rule({ kind: "tangent", a: i.id, b: p }), this.rule({ kind: "radius", curve: p, value: o }, s), this.prune(), p;
  }
  /** Several corners with one radius that is changed as one. */
  fillets(t, n, o = n) {
    const s = Bo((r) => this.rules.some((i) => po(i.id) === r));
    return t.map((r, i) => this.fillet(r, n, o, `${s}x${i}`));
  }
  /** Cuts a corner off, `size` along both sides. */
  chamfer(t, n, o = n) {
    const [s, r] = this.corner(t), i = this.points[t], a = [s, r].map((u) => {
      const f = pn(this, u);
      if (f.type !== "line")
        throw new Error(T("A bevel goes between two straight lines."));
      if (Ue(f.a, f.b) <= n + 1e-6)
        throw new Error(T`A bevel of ${n} mm does not fit in this corner.`);
      const h = u.from === t ? f.b : f.a, d = Ue(i, h);
      return this.point([i[0] + (h[0] - i[0]) * n / d, i[1] + (h[1] - i[1]) * n / d]);
    });
    this.endAt(s, s.from === t ? "from" : "to", a[0]), this.endAt(r, r.from === t ? "from" : "to", a[1]);
    const c = this.line(a[0], a[1]), l = Bo((u) => this.rules.some((f) => po(f.id) === u));
    return this.keepsCorner(t, s.id, r.id), a.forEach((u, f) => this.rule({ kind: "distance", a: t, b: u, value: o }, `${l}x${f}`)), c;
  }
  /** Where other curves cut this one (0 to 1 along it), its ends left out. */
  cutsOf(t, n) {
    const o = pn(this, this.curve(t));
    if (!o)
      return [];
    const s = o.type === "arc" && o.full, r = [];
    for (const i of n) {
      if (i.id === t)
        continue;
      const a = pn(this, i);
      if (!a)
        continue;
      const c = Oa(o, a).filter((l) => Lo(a, l).d < 1e-5);
      (a.type === "line" || !a.full) && c.push(Ln(a, 0), Ln(a, 1));
      for (const l of c) {
        const u = Lo(o, l);
        u.d < 1e-5 && (s || u.u > 1e-6 && u.u < 1 - 1e-6) && !r.some((f) => Math.abs(f.u - u.u) < 1e-6) && r.push({ u: u.u, by: i });
      }
    }
    return r.sort((i, a) => i.u - a.u);
  }
  /** Which stretch of a curve `trim` would take away at a place (0 to 1 along it; the end may pass 1 on a circle). */
  trimSpan(t, n, o = []) {
    const s = this.curve(t), r = pn(this, s);
    if (!r)
      return;
    const i = this.cutsOf(t, [...this.curves.filter((c) => !c.construction), ...o]).map((c) => c.u), a = Lo(r, n).u;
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
    const s = this.curve(t), r = pn(this, s), i = this.trimSpan(t, n, o);
    if (!r || !i || i.from <= 0 && i.to >= 1) {
      this.remove([t]);
      return;
    }
    const a = this.cutsOf(t, this.curves.filter((p) => !p.construction)), c = (p) => a.find((b) => Math.abs(b.u - p % 1) < 1e-6)?.by, l = (p) => {
      const b = this.point(Ln(r, p % 1)), g = c(p);
      return g && !Do(g).includes(b) && this.rule({ kind: "on", point: b, curve: g.id }), b;
    };
    if (s.kind === "circle") {
      const p = l(i.to), b = l(i.from), g = Math.tan(Yn * (1 - (i.to - i.from)) / 4);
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
    const o = this.open(t), s = pn(this, o), r = Lo(s, n).u;
    if (r < 1e-6 || r > 1 - 1e-6)
      throw new Error(T("Choose a place between the ends of the line."));
    const i = this.point(Ln(s, r)), { to: a } = o;
    return o.to = i, o.kind === "arc" && s.type === "arc" ? (o.bulge = Math.tan(s.sweep * r / 4), this.arc(i, a, Math.tan(s.sweep * (1 - r) / 4), o.construction)) : this.line(i, a, o.construction), this.rules = this.rules.filter((c) => Fa(this.profile, c, (l) => typeof l == "number" ? l : NaN) < 1e-5 || "value" in c && typeof c.value == "string"), this.prune(), i;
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
    const s = Bo((g) => this.rules.some((y) => po(y.id) === g)), r = this.curve(t[0]);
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
      const x = this.points[w], $ = this.points[M], E = pn(this, g);
      if (E.type === "line") {
        const S = Ue(x, $), I = -($[1] - x[1]) / S * n, N = ($[0] - x[0]) / S * n;
        return { type: "line", a: [x[0] + I, x[1] + N], b: [$[0] + I, $[1] + N] };
      }
      const v = y ? E.sweep : -E.sweep, A = E.radius - n * Math.sign(v);
      if (A < 5e-3)
        throw new Error(T("This offset leaves nothing. Try a smaller distance."));
      return { type: "arc", center: E.center, radius: A, start: y ? E.start : E.start + E.sweep, sweep: v, full: !1 };
    }), m = (g, y) => {
      const w = d[g], M = d[y], x = Ln(w, 1), $ = Ln(M, 0);
      if (Ue(x, $) < 1e-6)
        return x;
      const E = (A) => A.type === "arc" ? { ...A, full: !0 } : A, v = Oa(E(w), E(M)).sort((A, S) => Ue(A, x) + Ue(A, $) - Ue(S, x) - Ue(S, $))[0];
      if (!v || Ue(v, x) > 40 * Math.abs(n))
        throw new Error(T("These lines cannot be offset that far."));
      return v;
    }, p = [];
    for (let g = 0; g <= a; g++)
      p.push(g === 0 ? h ? m(a - 1, 0) : Ln(d[0], 0) : g === a ? h ? p[0] : Ln(d[a - 1], 1) : m(g - 1, g));
    d.forEach((g, y) => {
      const w = p[y], M = p[y + 1];
      if (g.type === "line" ? (M[0] - w[0]) * (g.b[0] - g.a[0]) + (M[1] - w[1]) * (g.b[1] - g.a[1]) <= 1e-9 : Ue(w, M) < 1e-6)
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
        x += Yn * Math.sign(g.sweep);
      for (; Math.abs(x) > Yn; )
        x -= Yn * Math.sign(x);
      const $ = this.arc(b[y], b[y + 1], Math.tan(x / 4));
      return this.rule({ kind: "concentric", a: w.id, b: $ }), $;
    });
  }
  sized(t, n, o, s, r) {
    const i = this.curves[this.curves.length - 1];
    this.rule({ kind: "diameter", curve: i.id, value: rt(2 * n) }, s);
  }
  /** Copies of curves with their points moved by `place`; rules among them are copied too when `rules`. */
  copy(t, n, o = {}) {
    const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = (l) => (s.has(l) || s.set(l, this.point(n(this.points[l]))), s.get(l)), a = /* @__PURE__ */ new Map(), c = [];
    if (o.rules && !o.turned && (o.scale ?? 1) === 1)
      for (const l of [...this.made]) {
        const u = Dt(this, l.id);
        if (l.kind !== "text" && l.kind !== "curve" || !u.length || !u.every((d) => t.includes(d.id)))
          continue;
        const f = this.newMaker(), h = (d) => {
          if (on(this, d) !== l)
            return i(d);
          const m = f + d.slice(6);
          if (!s.has(d)) {
            s.set(d, m);
            const p = n(this.points[d]);
            this.points[m] = [rt(p[0]), rt(p[1])];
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
        const u = Js(l);
        if (l.kind === "fix" || !u.points.every((d) => s.has(d)) || !u.curves.every((d) => r.has(d)))
          continue;
        const f = { ...l };
        delete f.id;
        for (const d of ["a", "b", "point", "curve", "about"]) {
          const m = f[d];
          typeof m == "string" && (f[d] = (u.points.includes(m) ? s : r).get(m) ?? m);
        }
        const h = { ...f };
        Fa(this.profile, h, (d) => typeof d == "number" ? d : NaN) < 1e-5 && this.rule(f);
      }
    return { curves: r, points: s };
  }
  /** The other side of a line; both sides stay the same. */
  mirror(t, n) {
    const o = pn(this, this.curve(n));
    if (o?.type !== "line")
      throw new Error(T("Choose a straight line to mirror about."));
    const s = Ue(o.a, o.b), r = (o.b[0] - o.a[0]) / s, i = (o.b[1] - o.a[1]) / s, a = (l) => {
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
      const d = on(this, h);
      return d ? [[d.id, d]] : [];
    }));
    if (r.size) {
      const h = n([0, 0]), d = (y, w) => {
        const M = n([y, w]);
        return [M[0] - h[0], M[1] - h[1]];
      }, m = d(1, 0), p = Math.atan2(m[1], m[0]) * 180 / Math.PI;
      t = t.filter((y) => !on(this, y));
      const b = /* @__PURE__ */ new Set();
      for (const y of r.values()) {
        if (y.kind === "text" && !o.turned) {
          b.add(y.at);
          const M = o.value ?? ((x) => Number(x));
          s !== 1 && (y.size = rt(M(y.size) * s)), Math.abs(p) > 1e-9 && (y.angle = rt(M(y.angle, "deg") + p));
          continue;
        }
        if (y.kind === "curve") {
          y.through.forEach((M) => b.add(M)), y.handles = y.handles?.map((M) => M && [...d(M[0], M[1]), ...d(M[2], M[3])].map(rt));
          continue;
        }
        if ((y.kind === "rows" || y.kind === "round") && vp(this, y.of).every((x) => t.includes(x.id) || r.has(on(this, x.id)?.id ?? "")) && !o.turned && (y.kind === "round" || s === 1 && Math.abs(p) < 1e-9)) {
          y.kind === "round" && b.add(y.middle);
          continue;
        }
        const w = Dt(this, y.id).map((M) => M.id);
        this.release(y.id), t = [...t, ...w];
      }
      const g = new Set(t.map((y) => this.curve(y)).flatMap(Do));
      for (const y of b)
        if (!g.has(y) && !on(this, y)) {
          const w = n(this.points[y]);
          this.points[y] = [rt(w[0]), rt(w[1])], this.rules = this.rules.filter((M) => !(M.kind === "fix" && M.point === y));
        }
    }
    const { scale: i = 1, value: a = (h) => typeof h == "number" ? h : NaN } = o, c = t.map((h) => this.curve(h)), l = new Set(c.flatMap(Do)), u = new Set(t);
    for (const h of this.rules)
      if (i !== 1 && "value" in h && h.kind !== "angle") {
        const { points: d, curves: m } = Js(h);
        d.every((p) => l.has(p)) && m.every((p) => u.has(p)) && (h.value = typeof h.value == "number" ? rt(h.value * i) : `(${h.value}) * ${rt(i)}`);
      }
    for (const h of l) {
      const d = n(this.points[h]);
      this.points[h] = [rt(d[0]), rt(d[1])];
    }
    for (const h of c)
      h.kind === "circle" ? h.radius = rt(h.radius * i) : h.kind === "arc" && o.turned && (h.bulge = -h.bulge);
    this.made.length && this.remake(a);
    const f = this.profile;
    this.rules = this.rules.filter((h) => {
      try {
        return Fa(f, h, a) < 1e-4;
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
      const r = (p) => Ue(this.points[p.from], this.points[p.to]), i = r(o) <= r(s) ? o : s, a = i === o ? s : o, c = this.points[t], l = this.points[i.from === t ? i.to : i.from], u = this.points[a.from === t ? a.to : a.from], f = [c[0] - u[0], c[1] - u[1]], h = [l[0] - c[0], l[1] - c[1]], d = Math.atan2(f[0] * h[1] - f[1] * h[0], f[0] * h[0] + f[1] * h[1]);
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
    const o = this.open(t), s = this.points[o.from], r = this.points[o.to], i = Ue(s, r), a = 2 * ((r[1] - s[1]) * (n[0] - (s[0] + r[0]) / 2) - (r[0] - s[0]) * (n[1] - (s[1] + r[1]) / 2)) / (i * i), c = Math.abs(a) * i / 2 < 0.01 ? 0 : Math.max(-50, Math.min(50, a)), l = (u) => (u.kind === "horizontal" || u.kind === "vertical") && [u.a, u.b].includes(o.from) && [u.a, u.b].includes(o.to);
    this.curves = this.curves.map((u) => u.id !== t ? u : c ? { id: t, kind: "arc", from: o.from, to: o.to, bulge: c, ...o.construction ? { construction: !0 } : {} } : { id: t, kind: "line", from: o.from, to: o.to, ...o.construction ? { construction: !0 } : {} }), o.kind === "line" && c && (this.rules = this.rules.filter((u) => !l(u) && !(["parallel", "perpendicular", "collinear", "angle", "equal", "line-distance"].includes(u.kind) && ("a" in u && (u.a === t || u.b === t) || "curve" in u && u.curve === t)))), o.kind === "arc" && !c && (this.rules = this.rules.filter((u) => !(["radius", "diameter", "concentric", "equal", "tangent"].includes(u.kind) && ("a" in u && (u.a === t || u.b === t) || "curve" in u && u.curve === t))));
  }
  /** Points where nothing is joined: why an area is not closed. */
  get ends() {
    return $p(this).ends;
  }
}
function V1(e, t) {
  if (e.kind === "drawing")
    return structuredClone(e);
  if (e.kind === "space")
    return df(e.id);
  const n = new G1(df(e.id)), o = (l) => jt(l, t), s = (l, u, f) => {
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
    s(pp(e, t), e.bulges, !1);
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
const sn = (e) => {
  const t = Number(e);
  return Number.isFinite(t) ? t : NaN;
};
function X1(e, t = { maxLoops: 16, maxPoints: 256 }) {
  const n = As(e.properties.get("Geometry")?.element, "GeometryList");
  if (!n)
    return { problem: T("the sketch has no geometry") };
  const o = [], s = [], r = /* @__PURE__ */ new Set();
  for (const f of uc(n, "Geometry")) {
    const h = f.attributes.type ?? "";
    if (!(As(f, "Construction")?.attributes.value === "1" || /1.$/.test(uc(As(f, "GeoExtensions"), "GeoExtension").find((m) => m.attributes.type === "Sketcher::SketchGeometryExtension")?.attributes.geometryModeFlags ?? "") || h === "Part::GeomPoint"))
      if (h === "Part::GeomLineSegment") {
        const m = As(f, "LineSegment");
        if (!m) {
          r.add(h);
          continue;
        }
        const p = [sn(m.attributes.StartX), sn(m.attributes.StartY)], b = [sn(m.attributes.EndX), sn(m.attributes.EndY)];
        if ([...p, ...b].some(Number.isNaN))
          return { problem: T("a line of the sketch has no valid ends") };
        if (Math.hypot(b[0] - p[0], b[1] - p[1]) < 1e-9)
          continue;
        o.push({ a: p, b, bulge: 0 });
      } else if (h === "Part::GeomArcOfCircle" || h === "Part::GeomCircle") {
        const m = As(f, h === "Part::GeomCircle" ? "Circle" : "ArcOfCircle");
        if (!m) {
          r.add(h);
          continue;
        }
        const p = [sn(m.attributes.CenterX), sn(m.attributes.CenterY)], b = sn(m.attributes.Radius), g = sn(m.attributes.NormalZ), y = sn(m.attributes.AngleXU) || 0;
        if (p.some(Number.isNaN) || !(b > 0))
          return { problem: T("an arc of the sketch has no valid centre or radius") };
        if (Math.abs(sn(m.attributes.NormalX) || 0) > 1e-9 || Math.abs(sn(m.attributes.NormalY) || 0) > 1e-9 || !(Math.abs(g) > 0.999999))
          return { problem: T("an arc of the sketch does not lie in the sketch plane") };
        if (h === "Part::GeomCircle") {
          s.push({ kind: "circle", center: p, radius: b });
          continue;
        }
        const w = g > 0 ? 1 : -1, M = sn(m.attributes.StartAngle), x = sn(m.attributes.EndAngle);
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
function H1(e) {
  if (e.kind === "circle")
    return Array.from({ length: 48 }, (n, o) => [e.center[0] + e.radius * Math.cos(o * Math.PI / 24), e.center[1] + e.radius * Math.sin(o * Math.PI / 24)]);
  const t = [];
  return e.points.forEach((n, o) => {
    t.push(n);
    const s = e.points[(o + 1) % e.points.length], r = e.bulges[o];
    r && t.push([(n[0] + s[0] + (s[1] - n[1]) * r) / 2, (n[1] + s[1] - (s[0] - n[0]) * r) / 2]);
  }), t;
}
const K1 = ([e, t], n) => {
  let o = !1;
  for (let s = 0, r = n.length - 1; s < n.length; r = s++) {
    const [i, a] = n[s], [c, l] = n[r];
    a > t != l > t && e < i + (t - a) * (c - i) / (l - a) && (o = !o);
  }
  return o;
}, W1 = (e) => Math.abs(e.reduce((t, [n, o], s) => {
  const [r, i] = e[(s + 1) % e.length];
  return t + n * i - r * o;
}, 0) / 2);
function q1(e) {
  const t = e.map(H1), n = t.map(W1), o = (a) => e[a].kind === "circle" ? [e[a].center[0] + e[a].radius, e[a].center[1]] : t[a][0], s = e.map((a, c) => e.map((l, u) => u).filter((l) => l !== c && n[l] > n[c] && K1(o(c), t[l]))), r = s.map((a) => a.length), i = /* @__PURE__ */ new Map();
  return e.forEach((a, c) => {
    r[c] % 2 === 0 && i.set(c, [a]);
  }), e.forEach((a, c) => {
    if (r[c] % 2 === 0)
      return;
    const l = s[c].filter((u) => r[u] === r[c] - 1).sort((u, f) => n[u] - n[f])[0];
    i.get(l)?.push(a);
  }), [...i.values()];
}
const Y1 = /^(App::(Origin|Line|Plane|Point)|Part::Datum|PartDesign::(Plane|Line|Point|CoordinateSystem|ShapeBinder|SubShapeBinder))/, wi = /* @__PURE__ */ new Set(["App::Part", "App::DocumentObjectGroup", "App::DocumentObjectGroupPython"]), Z1 = /* @__PURE__ */ new Set(["mm", "cm", "m", "in", "deg", "rad"]), gc = (e, t) => [
  e[3] * t[0] + e[0] * t[3] + e[1] * t[2] - e[2] * t[1],
  e[3] * t[1] - e[0] * t[2] + e[1] * t[3] + e[2] * t[0],
  e[3] * t[2] + e[0] * t[1] - e[1] * t[0] + e[2] * t[3],
  e[3] * t[3] - e[0] * t[0] - e[1] * t[1] - e[2] * t[2]
], Ma = (e, t) => {
  const n = gc(gc(e, [t[0], t[1], t[2], 0]), [-e[0], -e[1], -e[2], e[3]]);
  return [n[0], n[1], n[2]];
};
function kn(e, t) {
  const n = Ma(e.rotation, t.position);
  return { position: [n[0] + e.position[0], n[1] + e.position[1], n[2] + e.position[2]], rotation: gc(e.rotation, t.rotation) };
}
function J1(e) {
  const t = [-e.rotation[0], -e.rotation[1], -e.rotation[2], e.rotation[3]];
  return { position: Ma(t, [-e.position[0], -e.position[1], -e.position[2]]), rotation: t };
}
const Kx = (e) => e.position.every((t) => Math.abs(t) < 1e-12) && Math.abs(Math.abs(e.rotation[3]) - 1) < 1e-12;
function Q1(e, t) {
  let n = e.replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z]+/, "").slice(0, 36) || "p";
  (Z1.has(n) || ["constructor", "prototype"].includes(n)) && (n = `${n}_`);
  let o = n;
  for (let s = 2; t.has(o); s++)
    o = `${n.slice(0, 34)}_${s}`;
  return t.add(o), o;
}
const e0 = { "": { unit: "scalar", factor: 1 }, mm: { unit: "mm", factor: 1 }, cm: { unit: "mm", factor: 10 }, m: { unit: "mm", factor: 1e3 }, in: { unit: "mm", factor: 25.4 }, '"': { unit: "mm", factor: 25.4 }, ft: { unit: "mm", factor: 304.8 }, "°": { unit: "deg", factor: 1 }, deg: { unit: "deg", factor: 1 }, rad: { unit: "deg", factor: 180 / Math.PI } };
function t0(e) {
  const t = /^=?\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*(mm|cm|m|in|"|ft|°|deg|rad)?\s*$/.exec(e.trim());
  if (!t)
    return;
  const n = e0[t[2] ?? ""];
  return { value: Number(t[1]) * n.factor, unit: n.unit };
}
function n0(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = [], s = /* @__PURE__ */ new Set(), r = (i, a, c, l) => {
    const u = Q1(a, s);
    t.push({ name: u, source: `${i.label}.${a}`, value: c, unit: l });
    for (const f of /* @__PURE__ */ new Set([i.name, i.label]))
      for (const h of [`${f}.${a}`, `<<${f}>>.${a}`])
        n.set(h, u);
  };
  for (const i of e.objects)
    if (i.type === "Spreadsheet::Sheet") {
      const a = As(i.properties.get("cells")?.element, "Cells"), c = [];
      for (const l of uc(a, "Cell")) {
        const u = l.attributes.alias, f = l.attributes.content ?? "", h = l.attributes.address ?? "";
        if (!u)
          continue;
        const d = i.properties.get(u) ?? i.properties.get(h);
        let m = fo(d), p = /Length|Distance/.test(d?.type ?? "") ? "mm" : /Angle/.test(d?.type ?? "") ? "deg" : "scalar";
        const b = t0(f);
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
        const c = fo(a);
        c !== void 0 && r(i, a.name, c, /Length|Distance/.test(a.type) ? "mm" : /Angle/.test(a.type) ? "deg" : "scalar");
      }
  return { params: t, refs: n, notes: o };
}
function _h(e, t, n) {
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
function Ba(e, t, n, o) {
  const s = fo(e.properties.get(t)) ?? 0, r = pl(e).get(t);
  if (r === void 0)
    return { value: s };
  const i = _h(r, n);
  return i ? { value: s, expression: i } : { value: s, unbound: r };
}
function o0(e, t, n) {
  const o = Mi(t.properties.get("Shape")), s = t.type, r = Mi(t.properties.get("AddSubShape")), i = /^PartDesign::(Pocket|Groove|Hole|Subtractive)/.test(s) ? "subtract" : /^PartDesign::(Pad|Revolution|Additive|Loft|Pipe|Helix)/.test(s) ? "union" : void 0, a = r && i ? { tool: { shape: r, operation: i } } : {};
  if (s === "PartDesign::Pad" || s === "PartDesign::Pocket") {
    const c = tf(t.properties.get("Profile")), l = c ? e.byName.get(c.object) : void 0, u = Jo(l?.properties.get("Placement")) ?? gn;
    let f;
    const h = l ? l.type !== "Sketcher::SketchObject" ? { problem: T`its profile is a ${l.type}, not a sketch` } : c.subs.some((E) => E) ? { problem: T("it uses only some faces of its sketch") } : X1(l) : { problem: T("its profile is missing") };
    Math.abs(fo(t.properties.get("TaperAngle")) ?? 0) > 1e-9 || Math.abs(fo(t.properties.get("TaperAngle2")) ?? 0) > 1e-9 ? f = T("it is tapered") : $o(t.properties.get("UseCustomVector")) ? f = T("it runs along a custom direction") : Math.abs(fo(t.properties.get("Offset")) ?? 0) > 1e-9 && (f = T("it has an offset"));
    const d = Ra(t.properties.get("SideType")) ?? "0", m = /two/i.test(d) || d === "1", p = /symm/i.test(d) || d === "2", b = m ? "TwoLengths" : Ra(t.properties.get("Type")) ?? "0", g = l ? [...Zr(l.properties.get("AttachmentSupport")), ...Zr(l.properties.get("Support"))] : [], y = [...new Set(g.map((E) => E.object))];
    let w = y.length === 1 ? y[0] : void 0, M, x;
    const $ = (E) => {
      const v = pl(E);
      for (const [A, S] of [["AttachmentOffset.Base.z", "AttachmentOffset"], ["Placement.Base.z", "Placement"]]) {
        const I = v.get(A);
        if (I === void 0)
          continue;
        const N = Jo(E.properties.get(S))?.position[2] ?? 0, _ = _h(I, n);
        return _ ? { value: N, expression: _ } : { value: N, unbound: I };
      }
    };
    if (l && (x = $(l)), w) {
      const E = e.byName.get(w);
      if (E?.type === "PartDesign::Plane") {
        M = E.label, x || (x = $(E));
        const v = [...new Set([...Zr(E.properties.get("AttachmentSupport")), ...Zr(E.properties.get("Support"))].map((A) => A.object))];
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
      length: Ba(t, "Length", n),
      length2: Ba(t, "Length2", n),
      midplane: p || !!$o(t.properties.get("Midplane")),
      reversed: !!$o(t.properties.get("Reversed")),
      ...w ? { attachedTo: w } : {},
      ...M ? { attachedLabel: M } : {},
      ...x ? { planeOffset: x } : {},
      ...f ? { problem: f } : {},
      ...a
    };
  }
  if (s === "PartDesign::Fillet" || s === "PartDesign::Chamfer") {
    const c = tf(t.properties.get("Base")), l = !!$o(t.properties.get("UseAllEdges")), u = s === "PartDesign::Chamfer" ? Ra(t.properties.get("ChamferType")) : void 0, f = c ? Mi(e.byName.get(c.object)?.properties.get("Shape")) : void 0;
    return {
      kind: s === "PartDesign::Fillet" ? "fillet" : "chamfer",
      object: t,
      shape: o,
      base: c?.object,
      ...f ? { baseShape: f } : {},
      edges: c?.subs.filter((h) => h) ?? [],
      allEdges: l,
      size: Ba(t, s === "PartDesign::Fillet" ? "Radius" : "Size", n),
      ...u !== void 0 ? { chamferType: u } : {}
    };
  }
  return { kind: "other", object: t, shape: o, ...a };
}
function s0(e, t, n, o) {
  const s = e.byName.get(Ri(t.properties.get("Tip")) ?? "");
  if (!s)
    return;
  const r = [];
  for (let c = s; c; ) {
    if (r.includes(c) || r.length > 1e4)
      return;
    r.unshift(c);
    const l = Ri(c.properties.get("BaseFeature"));
    if (c = l ? e.byName.get(l) : void 0, c && !ml(t.properties.get("Group")).includes(c.name)) {
      r.unshift(c);
      break;
    }
  }
  const i = r.filter((c) => !$o(c.properties.get("Suppressed"))).map((c) => o0(e, c, n)), a = r.filter((c) => $o(c.properties.get("Suppressed")));
  return a.length && o.push(T`${t.label}: ${a.length} suppressed features are left out, as in FreeCAD (${a.map((c) => c.label).slice(0, 6).join(", ")}).`), i;
}
function Ch(e, t, n = 0) {
  const o = (c) => fo(e.properties.get(c)), s = Jo(e.properties.get("Placement")) ?? gn, r = [...pl(e).values()], i = (c, l) => {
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
    const l = (e.properties.has("Shapes") ? ml(e.properties.get("Shapes")) : [Ri(e.properties.get("Base")), Ri(e.properties.get("Tool"))].filter((f) => !!f)).map((f) => t.byName.get(f));
    if (l.length < 2 || l.some((f) => !f))
      return;
    const u = l.map((f) => Ch(f, t, n + 1));
    return u.some((f) => !f) ? void 0 : { kind: "boolean", operation: a, operands: u, labels: l.map((f) => f.label), placement: s, unbound: r };
  }
}
function r0(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.objects)
    if (!(wi.has(n.type) || n.type === "PartDesign::Body" || n.type.startsWith("App::Link")))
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
function i0(e) {
  const t = [], n = [], o = [], s = [], { params: r, refs: i, notes: a } = n0(e);
  t.push(...a);
  const c = /* @__PURE__ */ new Map();
  for (const p of e.objects)
    if (wi.has(p.type) || p.type === "PartDesign::Body")
      for (const b of ml(p.properties.get("Group")))
        c.has(b) || c.set(b, p);
  const l = (p) => {
    const b = [];
    for (let g = c.get(p.name); g && b.length < 64 && !b.includes(g); g = c.get(g.name))
      b.unshift(g);
    return b;
  }, u = r0(e);
  let f = 0, h = 0;
  const d = /* @__PURE__ */ new Set(), m = (p) => e.views.get(p.name)?.visible ?? $o(p.properties.get("Visibility"));
  for (const p of e.objects) {
    const b = p.type, g = l(p), y = g.some((I) => I.type === "PartDesign::Body");
    if (Y1.test(b) || y || wi.has(b)) {
      wi.has(b) || f++;
      continue;
    }
    if (b === "Spreadsheet::Sheet" || b === "App::VarSet" || b === "App::TextDocument" || b === "App::MaterialObjectPython" || b.startsWith("TechDraw::"))
      continue;
    if (b === "Sketcher::SketchObject") {
      u.has(p.name) || n.push({ label: p.label, type: b, reason: T("a sketch on its own (no solid)") });
      continue;
    }
    if (b === "App::Link") {
      let I = gn;
      for (const C of g)
        C.type === "App::Part" && (I = kn(I, Jo(C.properties.get("Placement")) ?? gn));
      const _ = ((C) => {
        let P = C, k = gn, F = !1;
        const O = /* @__PURE__ */ new Set();
        for (let R = 0; R < 8; R++) {
          if (O.has(P.name))
            return T("the link refers to itself");
          if (O.add(P.name), (fo(P.properties.get("ElementCount")) ?? 0) > 0)
            return T("link arrays are not imported yet");
          const D = fo(P.properties.get("Scale")), z = Ep(P.properties.get("ScaleVector"));
          if (D !== void 0 && Math.abs(D - 1) > 1e-9 || z && z.some((K) => Math.abs(K - 1) > 1e-9))
            return T("scaled links are not imported yet");
          const L = Sp(P.properties.get("LinkedObject"));
          if (L?.file)
            return T("links to objects in other files are not imported");
          if (!L?.object)
            return T("its linked object is missing");
          if (L.sub)
            return T("links to sub-elements are not imported yet");
          const U = e.byName.get(L.object);
          if (!U)
            return T("its linked object is missing");
          const j = Jo(P.properties.get("Placement")) ?? gn, X = !!$o(P.properties.get("LinkTransform"));
          if (k = R === 0 ? j : F ? kn(k, j) : k, F = (R === 0 || F) && X, U.type !== "App::Link") {
            const K = e.views.get(C.name);
            return { object: C, name: C.label, target: U.name, ...K?.color ? { color: K.color } : {}, placement: I, linkPlacement: k, linkTransform: F, hidden: m(C) === !1, groups: g.map((W) => W.label) };
          }
          P = U;
        }
        return T("the link chain is too deep");
      })(p);
      typeof _ == "string" ? n.push({ label: p.label, type: b, reason: _ }) : s.push(_);
      continue;
    }
    const w = Mi(p.properties.get("Shape")), M = b === "PartDesign::Body";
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
    let $ = gn;
    for (const I of g)
      I.type === "App::Part" && ($ = kn($, Jo(I.properties.get("Placement")) ?? gn));
    const E = e.views.get(p.name), v = M ? s0(e, p, i, t) : void 0, A = Ch(p, e), S = Jo(p.properties.get("Placement")) ?? gn;
    o.push({
      object: p,
      name: p.label,
      ...E?.color ? { color: E.color } : {},
      ...E?.faceColorCount ? { faceColorCount: E.faceColorCount, faceColors: E.faceColors } : {},
      shape: w,
      placement: $,
      bodyPlacement: M ? S : gn,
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
    Me(this, "code");
    this.name = "ExactKernelError", this.code = t;
  }
}, Oh = class {
  constructor(e) {
    Me(this, "id");
    this.id = e;
  }
}, a0 = class {
  constructor(e) {
    Me(this, "name");
    this.name = e;
  }
}, c0 = class {
  constructor(e, t) {
    Me(this, "type");
    Me(this, "value");
    this.type = e, this.value = t;
  }
}, l0 = /^(PRODUCT|PRODUCT_DEFINITION|PRODUCT_DEFINITION_FORMATION|PRODUCT_DEFINITION_FORMATION_WITH_SPECIFIED_SOURCE|PRODUCT_DEFINITION_SHAPE|SHAPE_DEFINITION_REPRESENTATION|NEXT_ASSEMBLY_USAGE_OCCURRENCE|ASSEMBLY_USAGE_OCCURRENCE|PRODUCT_DEFINITION_USAGE|CONTEXT_DEPENDENT_SHAPE_REPRESENTATION|SHAPE_REPRESENTATION_RELATIONSHIP|REPRESENTATION_RELATIONSHIP|CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP|MAPPED_ITEM|REPRESENTATION_MAP|MANIFOLD_SOLID_BREP|BREP_WITH_VOIDS|SHELL_BASED_SURFACE_MODEL|[A-Z_]*REPRESENTATION)$/, pf = ["SHAPE_REPRESENTATION_RELATIONSHIP", "REPRESENTATION_RELATIONSHIP", "CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP"], f0 = /* @__PURE__ */ new Set(["MANIFOLD_SOLID_BREP", "BREP_WITH_VOIDS", "SHELL_BASED_SURFACE_MODEL"]), gf = class {
  constructor(e) {
    Me(this, "text");
    Me(this, "at", 0);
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
      return this.at += o[0].length, new Oh(Number(o[1]));
    }
    if (e === "'") return this.string();
    if (e === ".") {
      const o = this.text.indexOf(".", this.at + 1);
      if (o < 0) throw new SyntaxError("bad enumeration");
      const s = this.text.slice(this.at + 1, o);
      return this.at = o + 1, new a0(s);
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
      return new c0(t[0].toUpperCase(), o.length === 1 ? o[0] : o);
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
      return u0(e);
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
function u0(e) {
  return e.includes("\\") ? e.replace(/\\X2\\((?:[0-9A-Fa-f]{4})*)\\X0\\/g, (t, n) => String.fromCharCode(...(n.match(/.{4}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X4\\((?:[0-9A-Fa-f]{8})*)\\X0\\/g, (t, n) => String.fromCodePoint(...(n.match(/.{8}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X\\([0-9A-Fa-f]{2})/g, (t, n) => String.fromCharCode(parseInt(n, 16))).replace(/\\S\\(.)/g, (t, n) => String.fromCharCode(n.charCodeAt(0) + 128)).replace(/\\\\/g, "\\") : e;
}
function h0(e) {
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
      const p = new gf(h);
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
    if (!d || !l0.test(d)) continue;
    const m = new gf(h);
    m.at = d.length, m.space(), o.set(f, { type: d, args: m.list() });
  }
  return { simple: o, complex: s };
}
var Je = (e) => e instanceof Oh ? e.id : void 0, ws = (e) => typeof e == "string" && e.trim() ? e : void 0;
function Fh(e) {
  const { simple: t, complex: n } = h0(e), o = (E) => E === void 0 ? void 0 : t.get(E), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = (E, v) => {
    if (!Array.isArray(v)) return;
    const A = /* @__PURE__ */ new Set();
    for (const S of v) {
      const I = Je(S);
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
      const _ = Je(N);
      _ !== void 0 && I.add(_);
    }
    s.set(E, I);
  }
  const a = (E) => {
    const v = o(E);
    if (!v || !v.type.includes("PRODUCT_DEFINITION") || v.type.includes("SHAPE")) return null;
    const A = o(Je(v.args[2])), S = o(Je(A?.args[2]));
    return S ? ws(S.args[1]) ?? ws(S.args[0]) ?? null : null;
  }, c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const [, E] of t) {
    if (E.type !== "SHAPE_DEFINITION_REPRESENTATION") continue;
    const v = o(Je(E.args[0])), A = Je(E.args[1]);
    if (!v || A === void 0) continue;
    const S = Je(v.args[2]), I = o(S);
    if (!I || !I.type.includes("PRODUCT_DEFINITION") || I.type.includes("SHAPE")) continue;
    v.type === "PRODUCT_DEFINITION_SHAPE" && (c.set(S, A), u.set(A, S));
    const N = a(S);
    N && l.set(A, N);
  }
  for (let E = 0; E < 4; E++) {
    let v = !1;
    for (const [, A] of t) {
      if (!pf.includes(A.type) || A.args.length < 4) continue;
      const S = Je(A.args[2]), I = Je(A.args[3]);
      if (!(S === void 0 || I === void 0))
        for (const [N, _] of [[S, I], [I, S]]) !l.has(N) && l.has(_) && (l.set(N, l.get(_)), v = !0);
    }
    if (!v) break;
  }
  const f = /* @__PURE__ */ new Map();
  for (const [, E] of t) {
    if (E.type !== "CONTEXT_DEPENDENT_SHAPE_REPRESENTATION") continue;
    const v = Je(E.args[0]), A = o(Je(E.args[1])), S = o(Je(A?.args[2]));
    v !== void 0 && S && (S.type.includes("ASSEMBLY_USAGE_OCCURRENCE") || S.type === "PRODUCT_DEFINITION_USAGE") && f.set(v, S);
  }
  const h = /* @__PURE__ */ new Map(), d = (E, v, A) => {
    const S = h.get(E);
    S ? S.push([v, A]) : h.set(E, [[v, A]]);
  };
  for (const [E, v] of n) {
    const A = v.get("REPRESENTATION_RELATIONSHIP"), S = v.get("REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION");
    if (!A || !S) continue;
    const I = Je(A[2]), N = Je(A[3]);
    if (I === void 0 || N === void 0) continue;
    const _ = o(Je(S[0]));
    if (_ && _.type !== "ITEM_DEFINED_TRANSFORMATION") continue;
    let C = I, P = N;
    const k = f.get(E);
    if (k) {
      const O = Je(k.args[3]), R = Je(k.args[4]);
      (O !== void 0 && c.get(O) === I || R !== void 0 && c.get(R) === N) && ([C, P] = [N, I]);
    }
    const F = k ? { product: a(Je(k.args[4])) ?? l.get(C) ?? null, instance: ws(k.args[1]) ?? ws(k.args[0]) ?? null } : { product: l.get(C) ?? null, instance: null };
    d(C, P, F);
  }
  const m = new Set(c.values());
  for (const [E, v] of t)
    if (pf.includes(v.type) && v.args.length >= 4) {
      const A = Je(v.args[2]), S = Je(v.args[3]);
      if (A === void 0 || S === void 0) continue;
      m.has(A) && !m.has(S) ? d(S, A, null) : m.has(S) && !m.has(A) ? d(A, S, null) : d(S, A, null);
    } else if (v.type === "MAPPED_ITEM") {
      const A = o(Je(v.args[1])), S = Je(A?.args[1]);
      if (S === void 0) continue;
      for (const [I, N] of s) N.has(E) && d(S, I, { product: l.get(S) ?? null, instance: ws(v.args[0]) ?? null });
    }
  const p = /* @__PURE__ */ new Map(), b = (E, v = 0) => {
    const A = p.get(E);
    if (A) return A;
    const S = h.get(E);
    if (v > 32 || !S) return [[{ product: l.get(E) ?? null, instance: null }]];
    const I = [];
    for (const [_, C] of S) for (const P of b(_, v + 1)) I.push([...P, C]);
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
    if (!f0.has(v.type)) continue;
    const A = r.get(E) ?? [], S = A.filter((k) => y(k)), I = S.length ? S : A;
    let N = "";
    for (const k of I) {
      const F = l.get(k);
      if (F !== void 0) {
        N = F;
        break;
      }
    }
    const _ = ws(v.args[0]) ?? (N || null), C = /* @__PURE__ */ new Set(), P = [];
    for (const k of I) for (const F of b(k)) {
      const O = F.filter((D) => D !== null), R = JSON.stringify(O);
      C.has(R) || (C.add(R), P.push(O));
    }
    P.length || P.push([{ product: N || null, instance: null }]);
    for (const k of P)
      k.length > 1 && ($ = !0), w.push(k), M.push(_), x.push(E);
  }
  return { bodies: w, names: M, solids: x, assembly: $ };
}
var ji = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
function Gi(e, t) {
  const n = new Array(12);
  for (let o = 0; o < 3; o++) for (let s = 0; s < 4; s++)
    n[o * 4 + s] = e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0);
  return n;
}
function d0(e) {
  const [t, n, o, , s, r, i, , a, c, l] = e, u = t * (r * l - i * c) - n * (s * l - i * a) + o * (s * c - r * a);
  if (!Number.isFinite(u) || Math.abs(u) < 1e-300) throw new Mo("a location of the .brep file cannot be inverted");
  const f = [(r * l - i * c) / u, (o * c - n * l) / u, (n * i - o * r) / u, (i * a - s * l) / u, (t * l - o * a) / u, (o * s - t * i) / u, (s * c - r * a) / u, (n * a - t * c) / u, (t * r - n * s) / u], h = [e[3], e[7], e[11]];
  return [f[0], f[1], f[2], -(f[0] * h[0] + f[1] * h[1] + f[2] * h[2]), f[3], f[4], f[5], -(f[3] * h[0] + f[4] * h[1] + f[5] * h[2]), f[6], f[7], f[8], -(f[6] * h[0] + f[7] * h[1] + f[8] * h[2])];
}
function m0(e, t) {
  const n = t < 0 ? d0(e) : e;
  let o = ji;
  for (let s = Math.abs(t); s > 0; s--) o = Gi(o, n);
  return o;
}
var bf = (e, t) => e.every((n, o) => Math.abs(n - ji[o]) <= (o % 4 === 3 ? t : 1e-9)), Mo = class extends Error {
}, yf = 2e6, p0 = 1e3, g0 = /* @__PURE__ */ new Set(["Ve", "Ed", "Wi", "Fa", "Sh", "So", "CS", "Co"]), b0 = /^[01]{7}$/, Mf = /^([+\-ie])(\d+)$/;
function y0(e, t) {
  const n = Number(/^Locations\s+(\d+)\s*$/.exec(e[t])[1]), o = [];
  let s = t + 1;
  for (; s < e.length && !/^Curve2ds\b/.test(e[s]); ) o.push(...e[s++].trim().split(/\s+/).filter(Boolean));
  const r = [ji];
  let i = 0;
  const a = () => {
    if (i >= o.length) throw new Mo("the Locations section of the .brep file is cut short");
    return Number(o[i++]);
  };
  for (let c = 0; c < n; c++) {
    const l = a();
    if (l === 1) {
      const u = [];
      for (let f = 0; f < 12; f++) u.push(a());
      if (u.some((f) => !Number.isFinite(f))) throw new Mo(`location ${c + 1} of the .brep file is not a matrix of numbers`);
      r.push(u);
    } else if (l === 2) {
      let u = ji;
      for (let f = a(); f !== 0; f = a()) {
        const h = a();
        if (!Number.isInteger(f) || f < 1 || f > c || !Number.isInteger(h) || Math.abs(h) > p0) throw new Mo(`location ${c + 1} of the .brep file refers to a location that is not above it`);
        u = Gi(m0(r[f], h), u);
      }
      r.push(u);
    } else throw new Mo(`location ${c + 1} of the .brep file is of an unknown kind (${l})`);
  }
  if (i !== o.length) throw new Mo("the Locations section of the .brep file holds more than it lists");
  return { matrices: r, end: s };
}
var wf = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17);
function xf(e) {
  const t = e.split(/\r?\n/), n = t.findIndex((P) => /^Locations\s+\d+\s*$/.test(P)), o = t.findIndex((P) => /^TShapes\s+\d+\s*$/.test(P));
  if (n < 0 || o < 0 || o < n) return e;
  const s = Number(/CASCADE Topology V(\d+)/.exec(e)?.[1] ?? 1), { matrices: r, end: i } = y0(t, n);
  if (r.length === 1) return e;
  const a = Number(/^TShapes\s+(\d+)/.exec(t[o])[1]), c = [];
  let l = o + 1;
  const u = (P) => {
    throw new Mo(`the shapes section of the .brep file ${P}`);
  };
  for (; c.length < a; ) {
    for (; l < t.length && !t[l].trim(); ) l++;
    const P = t[l]?.trim();
    (!P || !g0.has(P)) && u(`has "${P ?? "end of file"}" where shape ${c.length + 1} of ${a} should begin`), l++;
    const k = [];
    for (; l < t.length && !b0.test(t[l].trim()); ) k.push(t[l++]);
    l >= t.length && u(`is cut short in shape ${c.length + 1}`);
    const F = t[l++].trim(), O = [];
    for (; ; ) {
      l >= t.length && u(`is cut short in shape ${c.length + 1}`);
      const R = t[l++].trim().split(/\s+/).filter(Boolean);
      let D = !1;
      for (let z = 0; z < R.length; z++) {
        if (R[z] === "*") {
          D = !0, z !== R.length - 1 && u(`has text after the end of shape ${c.length + 1}`);
          break;
        }
        const L = Mf.exec(R[z]), U = Number(R[z + 1]);
        (!L || !Number.isInteger(U) || U < 0 || U >= r.length) && u(`has a malformed sub-shape in shape ${c.length + 1}`);
        const j = Number(L[2]);
        (j < 1 || j > a) && u(`refers to shape ${j} of ${a}`), O.push({ orientation: L[1], shape: j, location: U }), z++;
      }
      if (D) break;
    }
    c.push({ kind: P, data: k, flags: F, uses: O });
  }
  let f = t.length - 1;
  for (; f >= l && !t[f].trim(); ) f--;
  const h = (t[f] ?? "").trim().split(/\s+/), d = Mf.exec(h[0] ?? ""), m = Number(h[1]);
  if (f < l || h.length !== 2 || !d || !Number.isInteger(m) || m < 0 || m >= r.length) return e;
  const p = Number(d[2]);
  if (p < 1 || p > a || !m && c.every((P) => P.uses.every((k) => !k.location))) return e;
  const b = (P) => a - P, g = 1e-9 * Math.max(1, ...r.map((P) => Math.max(Math.abs(P[3]), Math.abs(P[7]), Math.abs(P[11])))), y = (P, k) => P.every((F, O) => Math.abs(F - k[O]) <= (O % 4 === 3 ? g : 1e-9)), w = [], M = (P) => {
    if (bf(P, g)) return 0;
    for (let F = 1; F < r.length; F++) if (y(r[F], P)) return F;
    const k = w.findIndex((F) => y(F, P));
    return k >= 0 ? r.length + k : (w.push(P), r.length + w.length - 1);
  }, x = (P, k) => {
    const F = Number(k);
    return (!Number.isInteger(F) || F < 0 || F >= r.length) && u(`names location ${k}, which is not listed`), String(M(Gi(P, r[F])));
  };
  function $(P, k) {
    const F = [], O = P.data;
    if (P.kind === "Ve") {
      let R = 0;
      for (; R < O.length && !O[R].trim(); ) F.push(O[R++]);
      F.push(O[R++]);
      const D = O[R++].trim().split(/\s+/).map(Number);
      for ((D.length !== 3 || D.some((z) => !Number.isFinite(z))) && u("has a vertex without a point"), F.push([0, 1, 2].map((z) => wf(k[z * 4] * D[0] + k[z * 4 + 1] * D[1] + k[z * 4 + 2] * D[2] + k[z * 4 + 3])).join(" ")); R < O.length; R++) {
        const z = O[R].trim().split(/\s+/).filter(Boolean);
        z.length >= 4 && !(z.length === 2 && z[0] === "0") ? (z[z.length - 1] = x(k, z[z.length - 1]), F.push(z.join(" "))) : F.push(O[R]);
      }
      return F;
    }
    if (P.kind === "Ed") {
      let R = 0;
      for (; R < O.length && !O[R].trim(); ) F.push(O[R++]);
      for (F.push(O[R++]); R < O.length; R++) {
        const D = O[R].trim().split(/\s+/).filter(Boolean), z = D[0];
        if (D.length === 1 && z === "0") {
          F.push(O[R]);
          continue;
        }
        if (!D.length) {
          F.push(O[R]);
          continue;
        }
        if (!(z === "5" || z === "6" || z === "7")) {
          if (z === "1" || z === "2" || z === "3") {
            D[D.length - 3] = x(k, D[D.length - 3]), F.push(D.join(" ")), (z === "2" || z === "3") && s >= 2 && R + 1 < O.length && O[R + 1].trim().split(/\s+/).length === 4 && F.push(O[++R]);
            continue;
          }
          if (z === "4") {
            D[D.length - 1] = x(k, D[D.length - 1]), D[D.length - 3] = x(k, D[D.length - 3]), F.push(D.join(" "));
            continue;
          }
          u(`has an edge representation of an unknown kind (${z})`);
        }
      }
      return F;
    }
    if (P.kind === "Fa") {
      let R = 0;
      for (; R < O.length && !O[R].trim(); ) F.push(O[R++]);
      const D = O[R++].trim().split(/\s+/);
      for (D.length !== 4 && u("has a face without its surface"), D[3] = x(k, D[3]), F.push(D.join(" ")); R < O.length; R++) /^\s*2\s+\d+\s*$/.test(O[R]) || F.push(O[R]);
      return F;
    }
    return O;
  }
  const E = [], v = c.map(() => []);
  let A = 0;
  const S = (P, k) => {
    const F = v[P].find((z) => y(z.place, k));
    if (F) return F.index;
    ++A > yf && u(`uses its shapes at more than ${yf} places`);
    const O = c[P], R = O.uses.map((z) => (b(z.shape) >= P && u(`lists shape ${z.shape} after its parent`), { orientation: z.orientation, shape: S(b(z.shape), Gi(k, r[z.location])), location: 0 })), D = bf(k, g) ? O.data : $(O, k);
    return E.push({ shape: O, data: D, uses: R }), v[P].push({ place: k, index: E.length - 1 }), E.length - 1;
  }, I = S(b(p), r[m]), N = E.length, _ = (P) => N - P, C = t.slice(0, n);
  C.push(`Locations ${r.length - 1 + w.length}`, ...t.slice(n + 1, i));
  for (const P of w) C.push("1", ...[0, 1, 2].map((k) => [0, 1, 2, 3].map((F) => wf(P[k * 4 + F])).join(" ")));
  C.push(...t.slice(i, o), `TShapes ${N}`);
  for (const { shape: P, data: k, uses: F } of E)
    C.push(P.kind, ...k, P.flags, `${F.map((O) => `${O.orientation}${_(O.shape)} 0`).join(" ")}${F.length ? " " : ""}*`);
  return C.push("", `${d[1]}${_(I)} 0`, ""), C.join(`
`);
}
function M0(e) {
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
function w0(e, t) {
  const n = e.length, o = [0, 0, 0], s = [0, 0, 0];
  for (let E = 0; E < n; E++) for (let v = 0; v < 3; v++)
    o[v] += e[E][v] / n, s[v] += t[E][v] / n;
  const r = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let E = 0; E < n; E++) for (let v = 0; v < 3; v++) for (let A = 0; A < 3; A++) r[v][A] += (e[E][v] - o[v]) * (t[E][A] - s[A]);
  const [[i, a, c], [l, u, f], [h, d, m]] = r, p = M0([
    [i + u + m, f - d, h - c, a - l],
    [f - d, i - u - m, a + l, h + c],
    [h - c, a + l, -i + u - m, f + d],
    [a - l, h + c, f + d, -i - u + m]
  ]), b = Math.hypot(...p), [g, y, w, M] = p.map((E) => E / b), x = [
    [1 - 2 * (w * w + M * M), 2 * (y * w - g * M), 2 * (y * M + g * w)],
    [2 * (y * w + g * M), 1 - 2 * (y * y + M * M), 2 * (w * M - g * y)],
    [2 * (y * M - g * w), 2 * (w * M + g * y), 1 - 2 * (y * y + w * w)]
  ], $ = Rh(x, o);
  return { rotation: x, translation: [s[0] - $[0], s[1] - $[1], s[2] - $[2]] };
}
var Rh = (e, t) => [
  e[0][0] * t[0] + e[0][1] * t[1] + e[0][2] * t[2],
  e[1][0] * t[0] + e[1][1] * t[1] + e[1][2] * t[2],
  e[2][0] * t[0] + e[2][1] * t[1] + e[2][2] * t[2]
], vf = (e, t) => {
  const n = Rh(e.rotation, t);
  return [n[0] + e.translation[0], n[1] + e.translation[1], n[2] + e.translation[2]];
};
function x0(e, t) {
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
function v0(e, t, n = 1e-6) {
  if (e.faces !== t.faces || e.edges !== t.edges || e.vertices.length !== t.vertices.length || Math.abs(e.volume - t.volume) > n * Math.max(Math.abs(e.volume), 1)) return null;
  let o = 0;
  for (const f of [...e.vertices, ...t.vertices]) o = Math.max(o, Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2]));
  o = Math.max(1, o);
  const s = [...e.vertices, e.centroid], r = [...t.vertices, t.centroid];
  if (!x0(s, o)) return null;
  const i = w0(s, r), a = n * o, c = (f, h) => Math.hypot(f[0] - h[0], f[1] - h[1], f[2] - h[2]);
  if (e.vertices.some((f, h) => c(vf(i, f), t.vertices[h]) > a) || c(vf(i, e.centroid), t.centroid) > a) return null;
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
function xe(e, ...t) {
  for (const n of t) (typeof n != "number" || !Number.isFinite(n)) && V(`${e} must be finite numbers (got ${String(n)}).`);
}
function ke(e, ...t) {
  xe(e, ...t);
  for (const n of t) n > 0 || V(`${e} must be positive (got ${n}).`);
}
function un(e, t) {
  if (!Array.isArray(t) || t.length !== 3) return V(`${e} must be a 3-vector.`);
  xe(e, ...t);
  const n = Math.hypot(t[0], t[1], t[2]);
  return n > 1e-12 || V(`${e} must be a non-zero vector.`), [t[0] / n, t[1] / n, t[2] / n];
}
function ln(e, t) {
  return !Array.isArray(t) || t.length !== 3 ? V(`${e} must be a 3D point.`) : (xe(e, ...t), t);
}
function $0(e) {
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
function zh(e, t) {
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
var Mn = (e) => ({ part: e, dispose: () => e.dispose() }), Pt = (e, t, n) => ({ sketch: e, outline: t, polygon: n, dispose: () => {
  e.dispose(), t?.dispose();
} }), cr = (e) => ({ shell: e, dispose: () => e.dispose() }), me = (e) => {
  const t = e;
  return t?.part ?? V(t?.shell ? "This is an open sheet, not a solid." : "Not a solid of this kernel.");
}, Et = (e) => {
  const t = e;
  return t?.shell ?? V(t?.part ? "This is a solid, not a sheet." : "Not a sheet of this kernel.");
}, El = (e) => {
  const t = e;
  return t?.part ?? t?.shell ?? V("Not a solid or sheet of this kernel.");
}, Ye = (e) => e?.sketch ?? V("Not a profile of this kernel."), Pr = (e) => e?.outline, $f = (e) => e?.polygon, Se = (e) => [e[0], e[1], e[2]];
function q(e, t) {
  try {
    return t();
  } catch (n) {
    if (n instanceof B) throw n;
    const o = n instanceof Error ? n.message : String(n);
    throw new B("kernel-failure", `SMLib ${e} failed: ${o}`, { cause: n });
  }
}
var E0 = (e) => Array.isArray(e) && typeof e[0] == "number" || !!e && typeof e == "object" && "faceNormal" in e;
function wa(e, t) {
  const n = [...e.faces()];
  return (!Array.isArray(t) || !t.length) && V("Select at least one face."), new Set(t).size !== t.length && V("Each face may be selected once."), t.map((o) => Number.isInteger(o) && n[o] || V(`Face index ${o} is not a face of this body (it has ${n.length}).`));
}
function S0(e) {
  const t = (r, i) => {
    if (!(i instanceof e.Part)) throw new B("kernel-failure", `SMLib ${r} did not produce a solid (got ${i?.constructor?.name ?? typeof i}).`);
    return Mn(i);
  }, n = (r, i) => {
    const { faceNormal: a, outermost: c } = Array.isArray(i) ? { faceNormal: i, outermost: !1 } : i, l = un("Face normal", a), u = (h) => {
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
    if (i && typeof i == "object" && "faceIndices" in i) return wa(r, i.faceIndices);
    const a = E0(i) ? [i] : i;
    return Array.isArray(a) || V("Select faces by a normal, a { faceNormal } selector, a list of those, or { faceIndices }."), a.map((c) => n(r, c));
  }, sheet: (r, i) => {
    if (!(i instanceof e.Shell)) throw new B("kernel-failure", `SMLib ${r} did not produce a sheet (got ${i?.constructor?.name ?? typeof i}).`);
    return cr(i);
  } };
}
var Nr = 1e-7, Ef = 0.1, yt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Ht = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], St = (e, t) => [e[0] * t, e[1] * t, e[2] * t], dt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Dh = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Vi = (e) => Math.sqrt(dt(e, e)), Nn = (e, t) => Vi(yt(e, t)), Sl = (e) => St(e, 1 / Vi(e));
function A0(e, t, n, o) {
  const s = yt(e, t), r = Math.cos(o), i = Math.sin(o);
  return Ht(t, Ht(Ht(St(s, r), St(Dh(n, s), i)), St(n, dt(n, s) * (1 - r))));
}
function Lh(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let s = 0; s < e.length; s++) {
    const r = e[s], i = e[(s + 1) % e.length], a = Nn(r, i);
    t += a, n = Ht(n, St(Ht(r, i), a / 2)), o = Ht(o, [(r[1] - i[1]) * (r[2] + i[2]), (r[2] - i[2]) * (r[0] + i[0]), (r[0] - i[0]) * (r[1] + i[1])]);
  }
  return { pos: St(n, 1 / t), axis: Sl(o) };
}
function Sf(e, t, n) {
  let o = Ht(e, yt(n.pos, t.pos)), s = t.axis, r = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, dt(s, r))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4) return o;
  const a = yt(n.pos, t.pos);
  dt(a, s) < -1e-7 && (s = St(s, -1)), dt(a, r) < 1e-7 && (r = St(r, -1));
  const c = Dh(s, r), l = Ht(St(r, dt(a, s)), St(s, -dt(a, r))), u = dt(l, s), f = dt(l, r), h = u * f > 0 && Math.abs(u) > 1e-4 && Math.abs(f) > 1e-4 ? -1 : 1, d = Math.acos(Math.max(-1, Math.min(1, dt(s, r) / (Vi(s) * Vi(r)))));
  return o = A0(o, n.pos, Sl(c), d * h), o;
}
function T0(e, t, n, o) {
  const s = yt(t, e), r = yt(o, n), i = yt(e, n), a = dt(s, s), c = dt(s, r), l = dt(r, r), u = dt(s, i), f = dt(r, i), h = a * l - c * c;
  if (!(h <= 1e-24 * a * l))
    return { s: (c * f - l * u) / h, t: (a * f - c * u) / h };
}
function Af(e, t, n) {
  const o = yt(n, t);
  return dt(yt(e, t), o) / dt(o, o);
}
function I0(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], s = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: f } of e) for (let h = 0; h < 3; h++)
    o[h] = Math.min(o[h], f[h]), s[h] = Math.max(s[h], f[h]);
  const r = Math.hypot(s[0] - o[0], s[1] - o[1], s[2] - o[2]), i = Ht(t, St(Sl(yt(n, t)), r)), a = [], c = (f) => f > 0 && f < 1;
  for (const f of e) for (const h of [t, i]) a.push({ vertex: f, p: f.p, d: Nn(h, f.p) });
  for (let f = 0; f < e.length; f++) {
    const h = e[f].p, d = e[(f + 1) % e.length].p;
    for (const m of [t, i]) {
      const p = Af(m, h, d);
      if (c(p)) {
        const b = Ht(h, St(yt(d, h), p));
        a.push({ edge: f, t: p, p: b, d: Nn(m, b) });
      }
    }
  }
  for (const f of e) {
    const h = Af(f.p, t, i);
    c(h) && a.push({ vertex: f, p: f.p, d: Nn(f.p, Ht(t, St(yt(i, t), h))) });
  }
  for (let f = 0; f < e.length; f++) {
    const h = e[f].p, d = e[(f + 1) % e.length].p, m = T0(t, i, h, d);
    if (!m || !c(m.s) || !c(m.t)) continue;
    const p = Ht(h, St(yt(d, h), m.t));
    a.push({ edge: f, t: m.t, p, d: Nn(p, Ht(t, St(yt(i, t), m.s))) });
  }
  if (!a.length) return;
  const l = Math.min(...a.map((f) => f.d));
  let u;
  for (const f of a) f.d <= l + Nr && (!u || Nn(n, f.p) < Nn(n, u.p)) && (u = f);
  return u;
}
function Tf(e, t, n, o, s) {
  const r = I0(e, t, n);
  if (!r) return;
  if (r.vertex) return r.vertex;
  const i = r.edge, a = e[i], c = e[(i + 1) % e.length], l = r.t;
  let u;
  if (l < Ef ? u = a : 1 - l < Ef && (u = c), u && !o(u)) return u;
  const f = Nn(a.p, c.p);
  if (l * f < Nr || (1 - l) * f < Nr) return u;
  const h = { id: s(), p: r.p };
  return e.splice(i + 1, 0, h), h;
}
function P0(e, t = "authored") {
  const n = e.length;
  if (n < 2) return e.map((b) => [...b]);
  if (e.every((b) => b.length === e[0].length)) return t === "closest" ? N0(e) : e.map((b) => [...b]);
  let o = 0;
  const s = () => o++, r = e.map((b) => b.map((g) => ({ id: s(), p: g }))), i = e.map(Lh), a = e.reduce((b, g) => b + g.length, 0), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (let b = n - 1; b > 0; b--) {
    const g = [...r[b]];
    if (g.length > a) return;
    for (const y of g) {
      const w = Sf(y.p, i[b], i[b - 1]);
      if (Nn(w, i[b - 1].pos) <= Nr) continue;
      const M = Tf(r[b - 1], i[b - 1].pos, w, (x) => l.has(x.id), s);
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
      const $ = Sf(y.p, i[b], i[b + 1]);
      if (Nn($, i[b + 1].pos) <= Nr) continue;
      const E = Tf(r[b + 1], i[b + 1].pos, $, (v) => h.has(v.id), s);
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
function N0(e) {
  return Uh(e).map((t, n) => Bh(e[n], t));
}
var Bh = (e, { start: t, forward: n }) => Array.from({ length: e.length }, (o, s) => e[n ? (t + s) % e.length : ((t - s) % e.length + e.length) % e.length]);
function Uh(e, t = e.map(Lh)) {
  const n = t[0], o = [{ start: 0, forward: !0 }];
  let s = e[0], r = n.pos;
  for (let i = 1; i < e.length; i++) {
    const a = e[i], c = a.length;
    let l = t[i].pos;
    const u = yt(l, r);
    l = yt(l, St(n.axis, dt(u, n.axis)));
    const f = yt(r, l);
    let h = 1 / 0, d = 0, m = !0;
    const p = (g) => {
      let y = 0;
      for (let w = 0; w < c; w++) y += Nn(s[w], Ht(a[g(w)], f));
      return y;
    };
    for (let g = 0; g < c; g++) {
      const y = p((M) => (g + M) % c);
      y < h && (h = y, d = g, m = !0);
      const w = p((M) => ((g - M) % c + c) % c);
      w < h && (h = w, d = g, m = !1);
    }
    const b = { start: d, forward: m };
    o.push(b), s = Bh(a, b), r = l;
  }
  return o;
}
var Al = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], bc = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Kn = (e) => [e.x, e.y, e.z], kr = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-15 ? [e[0] / t, e[1] / t, e[2] / t] : null;
}, ao = (e, ...t) => {
  const n = [e[0], e[1], e[2]];
  for (const [o, s] of t)
    n[0] += o * s[0], n[1] += o * s[1], n[2] += o * s[2];
  return n;
};
function jh(e) {
  const t = e.bbox(), n = Math.max(1, t.diagonal), o = 1e-7 * n, s = { min: [1 / 0, 1 / 0, 1 / 0], max: [-1 / 0, -1 / 0, -1 / 0], tol: o };
  for (const r of e.vertices()) Dn(s, [r.x, r.y, r.z]);
  for (const r of e.edges({ seams: !0 })) k0(r, s);
  for (const r of e.faces()) F0(r, s);
  return Number.isFinite(s.min[0]) ? { min: s.min, max: s.max } : { min: [t.min.x, t.min.y, t.min.z], max: [t.max.x, t.max.y, t.max.z] };
}
function Dn(e, t) {
  for (let n = 0; n < 3; n++)
    t[n] < e.min[n] && (e.min[n] = t[n]), t[n] > e.max[n] && (e.max[n] = t[n]);
}
var Vr = (e, t) => t.some((n, o) => n < e.min[o] - e.tol || n > e.max[o] + e.tol), Gh = (e, t) => t.some((n) => Vr(e, [n.x, n.y, n.z]));
function k0(e, t) {
  Dn(t, Kn(e.start)), Dn(t, Kn(e.end));
  const n = e.geomType;
  if (n === "line" || n === "circle" && _0(e, t)) return;
  let o = null;
  try {
    if (o = e.nurbs(), !Gh(t, o.points)) return;
  } catch {
  }
  If(n === "bspline" && o ? O0(o) : { t0: 0, t1: 1, spans: 1, at: (s) => Kn(e.pointAt(s)) }, t);
}
function _0(e, t) {
  const n = Kn(e.arcCenter), o = kr(Kn(e.normal)), s = e.radius;
  if (!o) return !1;
  for (const r of Al) {
    const i = kr(ao(r, [-bc(r, o), o]));
    if (i)
      for (const a of [1, -1]) {
        const c = ao(n, [a * s, i]);
        Vr(t, c) && (e.isClosed || e.distanceTo(c) <= t.tol) && Dn(t, c);
      }
  }
  return !0;
}
function If(e, t) {
  const n = Math.min(1024, Math.max(64, 8 * e.spans)), o = (e.t1 - e.t0) / n, s = [], r = (i) => i === n ? e.t1 : e.t0 + i * o;
  for (let i = 0; i <= n; i++) {
    const a = e.at(r(i));
    s.push(a), Dn(t, a);
  }
  for (let i = 0; i < 3; i++) for (const a of [1, -1]) {
    let c = 0;
    for (let u = 1; u <= n; u++) a * s[u][i] > a * s[c][i] && (c = u);
    C0((u) => {
      const f = e.at(u);
      return Dn(t, f), a * f[i];
    }, r(Math.max(0, c - 1)), r(Math.min(n, c + 1)));
  }
}
function C0(e, t, n) {
  const o = (Math.sqrt(5) - 1) / 2, s = 1e-12 * Math.max(1, Math.abs(t), Math.abs(n));
  let r = n - o * (n - t), i = t + o * (n - t), a = e(r), c = e(i);
  for (let l = 0; l < 60 && n - t > s; l++)
    a < c ? (t = r, r = i, a = c, i = t + o * (n - t), c = e(i)) : (n = i, i = r, c = a, r = n - o * (n - t), a = e(r));
}
function O0(e) {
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
function F0(e, t) {
  const n = e.geomType;
  if (n === "plane" || n === "cylinder" || n === "cone" || n === "extrusion") return;
  const o = (s) => Vr(t, s) && e.distanceTo(s) <= t.tol;
  if (n === "sphere") return R0(e, t, o);
  if (!(n === "torus" && z0(e, t, o)) && !e.isPlanar) {
    try {
      const s = e.nurbs();
      if (s.degrees[0] === 1 || s.degrees[1] === 1 || !Gh(t, s.points.flat())) return;
    } catch {
    }
    L0(e, t);
  }
}
function R0(e, t, n) {
  const o = Kn(e.axis.origin), s = e.radius;
  for (const r of Al) for (const i of [1, -1]) {
    const a = ao(o, [i * s, r]);
    n(a) && Dn(t, a);
  }
}
function z0(e, t, n) {
  const o = e.axis, s = Kn(o.origin), r = kr(Kn(o.direction)), i = e.majorRadius, a = e.radius;
  if (!r) return !1;
  for (const c of Al) {
    const l = kr(ao(c, [-bc(c, r), r]));
    if (l && Math.abs(bc(c, r)) < 1 - 1e-12)
      for (const u of [1, -1]) for (const f of [1, -1]) {
        const h = ao(s, [u * i, l], [f * a, c]);
        n(h) && Dn(t, h);
      }
    else D0(s, r, i, a, t, n);
  }
  return !0;
}
function D0(e, t, n, o, s, r) {
  const i = kr(Math.abs(t[0]) < 0.9 ? ao([1, 0, 0], [-t[0], t]) : ao([0, 1, 0], [-t[1], t])), a = [t[1] * i[2] - t[2] * i[1], t[2] * i[0] - t[0] * i[2], t[0] * i[1] - t[1] * i[0]];
  for (const c of [1, -1])
    if (Vr(s, ao(e, [c * o, t])))
      for (let l = 0; l < 72; l++) {
        const u = 2 * Math.PI * l / 72, f = ao(e, [n * Math.cos(u), i], [n * Math.sin(u), a], [c * o, t]);
        if (r(f)) {
          Dn(s, f);
          break;
        }
      }
}
function L0(e, t) {
  const o = [];
  for (let s = 0; s <= 24; s++) for (let r = 0; r <= 24; r++) o.push({ u: s / 24, v: r / 24, p: Kn(e.positionAt(s / 24, r / 24)) });
  for (let s = 0; s < 3; s++) for (const r of [1, -1]) {
    const a = o.filter((l) => Vr(t, l.p)).sort((l, u) => r * u.p[s] - r * l.p[s]).find((l) => e.distanceTo(l.p) <= t.tol);
    if (!a) continue;
    Dn(t, a.p);
    const c = B0(e, a, s, r, 1 / 24);
    e.distanceTo(c) <= t.tol && Dn(t, c);
  }
}
function B0(e, t, n, o, s) {
  let { u: r, v: i } = t, a = o * t.p[n], c = t.p;
  for (let l = s; l > 1e-9; l /= 2)
    for (let u = !0, f = 0; u && f < 64; f++) {
      u = !1;
      for (const [h, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const m = Math.min(1, Math.max(0, r + h * l)), p = Math.min(1, Math.max(0, i + d * l)), b = Kn(e.positionAt(m, p));
        o * b[n] > a && (r = m, i = p, a = o * b[n], c = b, u = !0);
      }
    }
  return c;
}
var Pf = 1024, wo = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Yt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Xi = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function Vh(e) {
  const n = 1e-9 * Math.max(1, ...e.flatMap((r) => r.map(Math.abs))), o = U0(e, n);
  if (o.length > Pf) throw new B("unsupported", `Hull of ${o.length} distinct vertices exceeds the exact hull budget (${Pf}).`);
  if (o.length < 4) throw new B("invalid-input", "A hull needs at least four non-coplanar points.");
  const s = j0(o, n);
  return G0(o, s, Math.min(n, 1e-9));
}
function U0(e, t) {
  const n = Math.max(t * 4, 1e-300), o = /* @__PURE__ */ new Map(), s = [];
  for (const r of e) {
    const i = r.map((l) => Math.floor(l / n));
    let a = !1;
    for (let l = -1; l <= 1 && !a; l++) for (let u = -1; u <= 1 && !a; u++) for (let f = -1; f <= 1 && !a; f++)
      for (const h of o.get(`${i[0] + l},${i[1] + u},${i[2] + f}`) ?? []) if (Math.hypot(...wo(r, h)) <= t) {
        a = !0;
        break;
      }
    if (a) continue;
    const c = i.join(",");
    (o.get(c) ?? o.set(c, []).get(c)).push(r), s.push(r);
  }
  return s;
}
function Nf(e, t, n, o) {
  const s = Xi(wo(e[n], e[t]), wo(e[o], e[t])), r = Math.hypot(...s), i = r > 0 ? [s[0] / r, s[1] / r, s[2] / r] : [0, 0, 0], a = [(e[t][0] + e[n][0] + e[o][0]) / 3, (e[t][1] + e[n][1] + e[o][1]) / 3, (e[t][2] + e[n][2] + e[o][2]) / 3];
  return { v: [t, n, o], n: i, d: Yt(i, a), area: r / 2, alive: !0 };
}
function j0(e, t) {
  const n = e.length;
  let o = 0;
  for (let g = 1; g < n; g++) e[g][0] < e[o][0] && (o = g);
  let s = -1, r = -1;
  for (let g = 0; g < n; g++) {
    const y = Math.hypot(...wo(e[g], e[o]));
    y > r && (r = y, s = g);
  }
  let i = -1;
  r = -1;
  const a = wo(e[s], e[o]);
  for (let g = 0; g < n; g++) {
    const y = Math.hypot(...Xi(a, wo(e[g], e[o])));
    y > r && (r = y, i = g);
  }
  if (!(r > t * Math.hypot(...a))) throw new B("invalid-input", "The hull is flat (all points collinear).");
  const c = Nf(e, o, s, i);
  let l = -1;
  r = -1;
  for (let g = 0; g < n; g++) {
    const y = Math.abs(Yt(c.n, e[g]) - c.d);
    y > r && (r = y, l = g);
  }
  if (!(r > t)) throw new B("invalid-input", "The hull is flat (all points coplanar).");
  const u = [], f = /* @__PURE__ */ new Map(), h = (g, y, w) => {
    const M = Nf(e, g, y, w), x = u.length;
    return u.push(M), f.set(g * n + y, x), f.set(y * n + w, x), f.set(w * n + g, x), x;
  }, d = (g) => {
    const y = u[g];
    y.alive = !1;
    const [w, M, x] = y.v;
    for (const $ of [w * n + M, M * n + x, x * n + w]) f.get($) === g && f.delete($);
  };
  Yt(c.n, e[l]) - c.d > 0 ? (h(o, i, s), h(o, s, l), h(s, i, l), h(i, o, l)) : (h(o, s, i), h(o, l, s), h(s, l, i), h(i, l, o));
  const m = /* @__PURE__ */ new Set([o, s, i, l]), p = e.reduce((g, y) => [g[0] + y[0] / n, g[1] + y[1] / n, g[2] + y[2] / n], [0, 0, 0]), b = [...e.keys()].filter((g) => !m.has(g)).sort((g, y) => Math.hypot(...wo(e[y], p)) - Math.hypot(...wo(e[g], p)));
  for (const g of b) {
    const y = e[g];
    let w = -1, M = t;
    for (let v = 0; v < u.length; v++) {
      const A = u[v];
      if (!A.alive) continue;
      const S = Yt(A.n, y) - A.d;
      S > M && (M = S, w = v);
    }
    if (w < 0) continue;
    const x = /* @__PURE__ */ new Set([w]), $ = [w];
    for (; $.length; ) {
      const v = $.pop(), [A, S, I] = u[v].v;
      for (const [N, _] of [[A, S], [S, I], [I, A]]) {
        const C = f.get(_ * n + N);
        C === void 0 || x.has(C) || Yt(u[C].n, y) - u[C].d > t && (x.add(C), $.push(C));
      }
    }
    const E = [];
    for (const v of x) {
      const [A, S, I] = u[v].v;
      for (const [N, _] of [[A, S], [S, I], [I, A]]) {
        const C = f.get(_ * n + N);
        (C === void 0 || !x.has(C)) && E.push([N, _]);
      }
    }
    for (const v of x) d(v);
    for (const [v, A] of E) h(v, A, g);
  }
  return u.filter((g) => g.alive);
}
function G0(e, t, n) {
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
        Yt(A.n, d) < 1 - 1e-6 || A.v.some((S) => Math.abs(Yt(d, e[S]) - m) > n) || (r[v] = p, b.push(v));
      }
    }
    const g = b.length > 1 ? V0(b.map((y) => t[y].v), o) : t[h].v.slice();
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
function V0(e, t) {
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
function X0(e, t, n = 1e-9) {
  const o = [];
  for (const s of t) {
    const r = Tl(e, s);
    if (s.length === 3 || !r) {
      o.push([...s]);
      continue;
    }
    const i = s.reduce((a, c) => a + Yt(r, e[c]), 0) / s.length;
    if (s.every((a) => Math.abs(Yt(r, e[a]) - i) <= n)) {
      o.push([...s]);
      continue;
    }
    o.push(...H0(e, s, r));
  }
  return o;
}
function Tl(e, t) {
  const n = [0, 0, 0];
  for (let s = 0; s < t.length; s++) {
    const r = e[t[s]], i = e[t[(s + 1) % t.length]];
    n[0] += (r[1] - i[1]) * (r[2] + i[2]), n[1] += (r[2] - i[2]) * (r[0] + i[0]), n[2] += (r[0] - i[0]) * (r[1] + i[1]);
  }
  const o = Math.hypot(...n);
  return o > 0 ? [n[0] / o, n[1] / o, n[2] / o] : null;
}
function H0(e, t, n) {
  const o = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], s = Xi(n, o), r = Math.hypot(...s), i = [s[0] / r, s[1] / r, s[2] / r], a = Xi(n, i), c = new Map(t.map((m) => [m, [Yt(e[m], i), Yt(e[m], a)]])), l = (m, p, b) => {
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
function K0(e, t) {
  const n = Math.max(1, ...e.flatMap((s) => s.map(Math.abs))), o = 1e-9 * n;
  for (const s of t) {
    const r = [0, 0, 0];
    for (let l = 0; l < s.length; l++) {
      const u = e[s[l]], f = e[s[(l + 1) % s.length]];
      r[0] += (u[1] - f[1]) * (u[2] + f[2]), r[1] += (u[2] - f[2]) * (u[0] + f[0]), r[2] += (u[0] - f[0]) * (u[1] + f[1]);
    }
    const i = Math.hypot(...r);
    if (!(i > 0)) return !1;
    const a = [r[0] / i, r[1] / i, r[2] / i], c = Yt(a, e[s[0]]);
    if (s.some((l) => Math.abs(Yt(a, e[l]) - c) > o) || e.some((l) => Yt(a, l) - c > o)) return !1;
  }
  return !0;
}
var ni = (e) => {
  throw new B("kernel-failure", e);
}, W0 = (e) => `(${e.map((t) => +t.toPrecision(4)).join(", ")})`;
function Xh(e, t, n = 1e-6) {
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
        const N = kf(A[I], A[(I + 1) % 3], S, a, n) ?? kf(S[I], S[(I + 1) % 3], A, a, n);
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
function kf(e, t, [n, o, s], r, i) {
  const a = o[0] - n[0], c = o[1] - n[1], l = o[2] - n[2], u = s[0] - n[0], f = s[1] - n[1], h = s[2] - n[2], d = c * h - l * f, m = l * u - a * h, p = a * f - c * u, b = d * d + m * m + p * p, g = Math.sqrt(b);
  if (!(g > r * r)) return null;
  const y = ((e[0] - n[0]) * d + (e[1] - n[1]) * m + (e[2] - n[2]) * p) / g, w = ((t[0] - n[0]) * d + (t[1] - n[1]) * m + (t[2] - n[2]) * p) / g;
  if (Math.abs(y) <= r || Math.abs(w) <= r || y > 0 == w > 0) return null;
  const M = y / (y - w), x = e[0] + (t[0] - e[0]) * M, $ = e[1] + (t[1] - e[1]) * M, E = e[2] + (t[2] - e[2]) * M, v = x - n[0], A = $ - n[1], S = E - n[2], I = ((A * h - S * f) * d + (S * u - v * h) * m + (v * f - A * u) * p) / b, N = ((c * S - l * A) * d + (l * v - a * S) * m + (a * A - c * v) * p) / b;
  return I > i && N > i && I + N < 1 - i ? [x, $, E] : null;
}
function Hh(e, t, n, o, s) {
  t.isValid() || ni(`The ${n} did not give a valid closed solid. ${s}`);
  const r = e.scope(() => t.solids().length);
  r !== 1 && ni(`The ${n} fell into ${r} pieces. ${s}`);
  const i = t.volume;
  (!(i > 0) || !(Math.abs(i - o.volume) <= o.tolerance * Math.abs(o.volume) + (o.slack ?? 0))) && ni(`The ${n} has a volume of ${+i.toPrecision(7)} mm^3 where its shape should have ${+o.volume.toPrecision(7)} mm^3, so it was refused. ${s}`);
  const a = t.bbox(), c = Math.hypot(a.max.x - a.min.x, a.max.y - a.min.y, a.max.z - a.min.z);
  let l = null;
  for (const u of [2e-3, 2e-4])
    if (l = e.scope(() => {
      const f = t.mesh(u * c, 15);
      return Xh(f.vertices, f.triangles);
    }), !l) return;
  ni(`The ${n} runs through itself near ${W0(l)}. ${s}`);
}
var ds = (e) => {
  throw new B("invalid-input", e);
}, Wn = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Rn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ls = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], mr = 1e-9, _f = 3;
function q0(e, t) {
  const n = Array.isArray(e) ? [e] : e && typeof e == "object" && "outer" in e ? [e.outer, ...e.holes ?? []] : [null];
  for (const o of n)
    (!Array.isArray(o) || o.length < 3 || o.some((s) => !Number.isInteger(s) || s < 0 || s >= t)) && ds("Polyhedron faces must index at least three existing points.");
  return n;
}
function Y0(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.map((s, r) => {
    const i = s.join();
    return n.get(i) ?? (n.set(i, r), r);
  });
  return t.map((s) => s.map((r) => r.map((i) => o[i])));
}
function Kh(e, t) {
  const n = [0, 0, 0];
  for (const o of t) for (let s = 1; s + 1 < o.length; s++) {
    const r = Ls(Wn(e[o[s]], e[o[0]]), Wn(e[o[s + 1]], e[o[0]]));
    n[0] += r[0], n[1] += r[1], n[2] += r[2];
  }
  return n;
}
function Wh(e, t) {
  const n = Tl(e, t[0]), o = [...new Set(t.flat())];
  if (!n) return null;
  const s = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], r = Ls(n, s), i = Math.hypot(...r), a = [r[0] / i, r[1] / i, r[2] / i], c = Ls(n, a), l = e[o[0]], u = [];
  for (const f of [o.map(() => 1), o.map((h) => Rn(Wn(e[h], l), a)), o.map((h) => Rn(Wn(e[h], l), c))]) {
    const h = Float64Array.from(f), d = Math.hypot(...h);
    Hi(u, h), Hi(u, h);
    const m = Math.hypot(...h);
    m > 1e-9 * d && u.push(h.map((p) => p / m));
  }
  return { ids: o, n, basis: u };
}
function Hi(e, t) {
  for (const n of e) {
    let o = 0;
    for (let s = 0; s < t.length; s++) o += n[s] * t[s];
    for (let s = 0; s < t.length; s++) t[s] -= o * n[s];
  }
}
function qh(e, t) {
  const n = e[t.ids[0]], o = Float64Array.from(t.ids, (s) => Rn(Wn(e[s], n), t.n));
  return Hi(t.basis, o), o;
}
function Z0(e, t) {
  if (t.length === 1 && t[0].length === 3) return 0;
  const n = Wh(e, t);
  return n ? qh(e, n).reduce((o, s) => Math.max(o, Math.abs(s)), 0) : 0;
}
function J0(e, t) {
  const n = e.map((r) => [r[0], r[1], r[2]]), o = t.filter((r) => r.length > 1 || r[0].length > 3), s = 3 * e.length;
  for (let r = 0; r < 12; r++) {
    const i = o.map((p) => Wh(n, p)).filter((p) => p !== null), a = i.map((p) => qh(n, p).map((b) => -b));
    if (a.every((p) => p.every((b) => Math.abs(b) <= mr / 20))) return n;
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
        return Hi(x.basis, $), $;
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
function Q0(e, t, n) {
  const o = t.map((r) => Z0(e, r));
  let s = t.flatMap((r, i) => o[i] <= Math.max(n, mr) ? [r] : yc(e, r));
  if (n <= mr || o.every((r) => r <= mr)) return { points: e, faces: s };
  for (let r = 0; r < 12; r++) {
    const i = J0(e, s), a = /* @__PURE__ */ new Set();
    if (i && i.forEach((h, d) => {
      Math.hypot(...Wn(h, e[d])) > _f * n && a.add(d);
    }), i && !a.size) return { points: i, faces: s };
    const c = (h) => h.reduce((d, m) => d + m.length, 0), l = s.filter((h) => c(h) > 3 && (!i || h.some((d) => d.some((m) => a.has(m)))));
    if (!l.length) break;
    const u = Math.min(...l.map(c)), f = new Set(l.filter((h) => c(h) === u));
    s = s.flatMap((h) => f.has(h) ? yc(e, h) : [h]);
  }
  return ds(`The vertices cannot be moved onto their faces within ${_f} times the tolerance of ${n}.`);
}
function yc(e, t) {
  const n = Tl(e, t[0]);
  if (!n) return ds("A polyhedron face has no area.");
  if (t.length === 1 && t[0].length === 3) return [t];
  const o = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], s = Ls(n, o), r = Math.hypot(...s), i = [s[0] / r, s[1] / r, s[2] / r], a = Ls(n, i), c = new Map(t.flat().map(($) => [$, [Rn(e[$], i), Rn(e[$], a)]])), l = ($, E, v) => {
    const [A, S] = c.get($), [I, N] = c.get(E), [_, C] = c.get(v);
    return (I - A) * (C - S) - (N - S) * (_ - A);
  }, u = () => ds("A polyhedron face whose vertices do not lie in one plane could not be split into triangles: its loops cross or touch.");
  let f = [...t[0]];
  const h = ($) => $.reduce((E, v) => c.get(v)[0] > c.get(E)[0] ? v : E, $[0]), d = t.slice(1).map(($) => ({ h: $, m: h($) })).sort(($, E) => c.get(E.m)[0] - c.get($.m)[0]), m = ($, E, v, A) => v !== $ && v !== E && A !== $ && A !== E && l($, E, v) * l($, E, A) <= 0 && l(v, A, $) * l(v, A, E) <= 0;
  d.forEach(({ h: $, m: E }, v) => {
    const A = f.map((_, C) => ({ i: _, pos: C, d: Math.hypot(c.get(_)[0] - c.get(E)[0], c.get(_)[1] - c.get(E)[1]) })).sort((_, C) => _.d - C.d), S = [f, ...d.slice(v).map((_) => _.h)], I = A.find(({ i: _, pos: C }) => {
      if (S.some((F) => F.some((O, R) => m(E, _, O, F[(R + 1) % F.length])))) return !1;
      const P = f[(C + f.length - 1) % f.length], k = f[(C + 1) % f.length];
      return l(P, _, k) > 0 ? l(P, _, E) > 0 && l(_, k, E) > 0 : l(P, _, E) > 0 || l(_, k, E) > 0;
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
  const x = ($) => $.reduce((E, v) => E + Rn(Kh(e, v), n), 0);
  return Math.abs(x(w) - x([t])) <= 1e-9 * Math.abs(x([[t[0]]])) ? w : u();
}
function eg(e, t) {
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
      const m = Kh(e, d);
      f += Rn(Wn(e[d[0][0]], l), m) / 6, h += Math.hypot(...m);
      for (let p = 0; p < 3; p++) u[p] += m[p];
    }
    return { faces: i, volume: f, closed: Math.hypot(...u) <= 1e-6 * h, box: [a, c] };
  });
}
function tg(e, t, n) {
  if (n.some((s, r) => s < t.box[0][r] || s > t.box[1][r])) return !1;
  let o = 0;
  for (const s of t.faces) for (const r of s) for (let i = 1; i + 1 < r.length; i++) {
    const a = Wn(e[r[0]], n), c = Wn(e[r[i]], n), l = Wn(e[r[i + 1]], n), u = Math.hypot(...a), f = Math.hypot(...c), h = Math.hypot(...l);
    o += 2 * Math.atan2(Rn(a, Ls(c, l)), u * f * h + Rn(a, c) * h + Rn(c, l) * u + Rn(l, a) * f);
  }
  return Math.abs(o) > 2 * Math.PI;
}
function ng(e, t) {
  const n = (r, i) => r !== i && Math.abs(r.volume) < Math.abs(i.volume) && tg(e, i, e[r.faces[0][0][0]]), o = t.filter((r) => r.volume > 0).map((r) => ({ body: r, voids: [] })), s = (r) => t.filter((i) => n(r, i)).sort((i, a) => Math.abs(i.volume) - Math.abs(a.volume))[0];
  for (const r of t) {
    const i = s(r);
    if (r.volume > 0) {
      i && i.volume > 0 && ds("One shell of the polyhedron lies inside another and points outwards too; the faces of a void must point into the void.");
      continue;
    }
    const a = o.find((c) => c.body === i);
    if (!a) return ds("A shell of the polyhedron points inwards (its faces run clockwise seen from outside) and does not lie inside a body.");
    a.voids.push(r);
  }
  return o;
}
function og(e, t) {
  const n = Xh(e.flat(), t.flatMap((o) => yc(e, o)).flat(2), -1e-9);
  n && ds(`The polyhedron faces run through each other near (${n.map((o) => +o.toPrecision(4)).join(", ")}).`);
}
var st = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], ve = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], ct = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Ne = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], zt = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ke = (e) => Math.hypot(e[0], e[1], e[2]), Mt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), ho = (e) => ct(e, 1 / Ke(e)), Yh = (e, t, n) => st(ct(e, 1 - n), t, n), oo = (e) => [e.x, e.y, e.z];
function Ki(e, t, n) {
  const o = Math.cos(n);
  return st(st(ct(e, o), zt(t, e), Math.sin(n)), t, Ne(t, e) * (1 - o));
}
var rs = (e, t = 1) => [e[0] * t, e[1] * t, e[2] * t, t], hn = (e) => [e[0] / e[3], e[1] / e[3], e[2] / e[3]], xa = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n, e[3] + (t[3] - e[3]) * n];
function sg(e, t) {
  const n = [], o = [];
  let s = e;
  for (; s.length; )
    n.push(s[0]), o.unshift(s.at(-1)), s = s.slice(1).map((r, i) => xa(s[i], r, t));
  return [n, o];
}
function rg(e) {
  const t = e.length;
  return Array.from({ length: t + 1 }, (n, o) => o === 0 ? e[0] : o === t ? e[t - 1] : xa(e[o], e[o - 1], o / t));
}
function ig(e, t) {
  let n = e;
  for (; n.length <= t; ) n = rg(n);
  return n;
}
function ag(e) {
  const t = e.length - 1, n = e[0][3], o = e[t][3];
  return n === 1 && o === 1 ? e : e.map((s, r) => {
    const i = 1 / (n ** ((t - r) / t) * o ** (r / t));
    return [s[0] * i, s[1] * i, s[2] * i, s[3] * i];
  });
}
function ko(e, t) {
  const n = e.length - 1;
  let o = e, s = [0, 0, 0, 0], r = [0, 0, 0, 0];
  for (let f = n; f > 0; f--)
    f === 2 && (s = [0, 1, 2, 3].map((h) => n * (n - 1) * (o[2][h] - 2 * o[1][h] + o[0][h]))), f === 1 && (r = [0, 1, 2, 3].map((h) => n * (o[1][h] - o[0][h]))), o = o.slice(1).map((h, d) => xa(o[d], h, t));
  const i = o[0], a = i[3], c = hn(i), l = [0, 1, 2].map((f) => (r[f] - r[3] * c[f]) / a), u = [0, 1, 2].map((f) => (s[f] - 2 * r[3] * l[f] - s[3] * c[f]) / a);
  return [c, l, u];
}
function Zh(e, t, n, o) {
  const s = n.map((l, u) => rs(l, o?.[u] ?? 1)), r = t[e], i = t[n.length], a = [0], c = [];
  for (let l = e; l < n.length; l++) {
    const u = t[l], f = t[l + 1];
    f - u > 1e-12 * (i - r) && (c.push(Array.from({ length: e + 1 }, (h, d) => {
      const m = Array.from({ length: e + 1 }, (p, b) => s[l - e + b]);
      for (let p = 1; p <= e; p++) {
        const b = p <= e - d ? u : f;
        for (let g = e; g >= p; g--) {
          const y = t[l - e + g], w = t[l + 1 + g - p];
          m[g] = xa(m[g - 1], m[g], (b - y) / (w - y));
        }
      }
      return m[e];
    })), a.push((f - r) / (i - r)));
  }
  return a[a.length - 1] = 1, { breaks: a, segments: c };
}
function cg(e, t) {
  let n = 0;
  for (; n < e.segments.length - 1 && t >= e.breaks[n + 1]; ) n++;
  return [n, Math.max(0, Math.min(1, (t - e.breaks[n]) / (e.breaks[n + 1] - e.breaks[n])))];
}
function Mc(e, t) {
  const [n, o] = cg(e, t);
  return ko(e.segments[n], o)[0];
}
function Jh(e, t, n = 1e-9) {
  const o = [...e.breaks], s = [...e.segments];
  for (const r of t) {
    if (o.some((a) => Math.abs(a - r) <= n)) continue;
    const i = o.findIndex((a) => a > r) - 1;
    s.splice(i, 1, ...sg(s[i], (r - o[i]) / (o[i + 1] - o[i]))), o.splice(i + 1, 0, r);
  }
  return { breaks: o, segments: s };
}
function lg(e, t, n) {
  const o = Jh(e, [t, n].filter((l) => l > 1e-9 && l < 0.999999999)), s = (l) => o.breaks.findIndex((u) => Math.abs(u - l) <= 2e-9), r = s(t), i = s(n), a = o.breaks[r], c = o.breaks[i];
  return { breaks: o.breaks.slice(r, i + 1).map((l) => (l - a) / (c - a)), segments: o.segments.slice(r, i) };
}
var wc = (e) => ({ breaks: e.breaks.map((t) => 1 - t).reverse(), segments: e.segments.map((t) => [...t].reverse()).reverse() }), Wi = (() => {
  const e = Math.sqrt(5 - 2 * Math.sqrt(1.4285714285714286)) / 3, t = Math.sqrt(5 + 2 * Math.sqrt(10 / 7)) / 3, n = (322 + 13 * Math.sqrt(70)) / 900, o = (322 - 13 * Math.sqrt(70)) / 900;
  return [[-t, o], [-e, n], [0, 128 / 225], [e, n], [t, o]].map(([s, r]) => [(1 + s) / 2, r / 2]);
})(), fg = class Qh {
  constructor(t) {
    Me(this, "length");
    /** Lengths at which pieces join, with the angle (radians) the direction turns there. */
    Me(this, "joins", []);
    Me(this, "cells", []);
    Me(this, "segments");
    this.segments = t;
    const n = 24;
    let o = 0;
    t.forEach((s, r) => {
      r && this.joins.push({ at: o, turn: Xr(ko(t[r - 1], 1)[1], ko(s, 0)[1]) });
      for (let i = 0; i < n; i++) {
        const a = i / n, c = (i + 1) / n, l = Ua(s, a, c);
        this.cells.push({ segment: s, t0: a, t1: c, s0: o, s1: o + l }), o += l;
      }
    }), this.length = o;
  }
  reversed() {
    return new Qh(this.segments.map((t) => [...t].reverse()).reverse());
  }
  /** Points along the curve, `n` (even) steps per segment, each with its share `ds` of the length (Simpson's
   * rule); the first point of a segment carries the turn (radians) from the segment before. */
  *walk(t) {
    let n = 0;
    for (let o = 0; o < this.segments.length; o++) {
      const s = this.segments[o];
      for (let r = 0; r <= t; r++) {
        r && (n += Ua(s, (r - 1) / t, r / t));
        const { speed: i, ...a } = Cf(s, r / t);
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
      const b = (Ua(r, i, f) - u) / (Ke(ko(r, f)[1]) || 1);
      if (f = Math.max(i, Math.min(a, f - b)), Math.abs(b) < 1e-15) break;
    }
    const { point: h, tangent: d, curvature: m } = Cf(r, f);
    return { point: h, tangent: d, curvature: m };
  }
};
function Cf(e, t) {
  const [n, o, s] = ko(e, t), r = Ke(o), i = ct(o, 1 / r);
  return { point: n, tangent: i, curvature: ct(st(s, i, -Ne(s, i)), 1 / (r * r)), speed: r };
}
function Ua(e, t, n) {
  let o = 0;
  for (const [s, r] of Wi) o += r * Ke(ko(e, t + (n - t) * s)[1]);
  return o * (n - t);
}
var Xr = (e, t) => Math.atan2(Ke(zt(e, t)), Ne(e, t));
function ug(e, t) {
  const n = e.length - 1, o = t[0].length, s = e[1] - e[0], r = e[n] - e[n - 1], i = (u) => {
    const f = _r(e, t, u, u);
    return u.map((h, d) => (6 * (t[1][d] - t[0][d]) / s - 4 * f[0][d] - 2 * f[1][d]) / s - (2 * f[n - 1][d] + 4 * f[n][d] - 6 * (t[n][d] - t[n - 1][d]) / r) / r);
  }, a = i(new Float64Array(o)), c = i(new Float64Array(o).fill(1)), l = a.map((u, f) => u / (u - c[f]));
  return _r(e, t, l, l);
}
function _r(e, t, n, o) {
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
function Hr(e, t, n, o, s, r, i) {
  const a = t - e, c = (i - e) / a, l = 1 - c, u = l * l * (1 + 2 * c), f = c * c * (1 + 2 * l), h = a * c * l * l, d = -a * c * c * l;
  return Float64Array.from({ length: n.length }, (m, p) => u * n[p] + f * o[p] + h * s[p] + d * r[p]);
}
function ed(e, t, n = !1) {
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
var hg = 1e-4, dg = 16, Of = (e) => `(${e.map((t) => +t.toPrecision(4)).join(", ")})`;
function ja(e, t, n) {
  const o = zt(t, n), s = Ke(o);
  return s < 1e-15 ? e : Ki(e, ct(o, 1 / s), Math.atan2(s, Ne(t, n)));
}
function mg(e, t, n, o) {
  const { up: s, twist: r = 0, scale: i, orient: a = !0, corners: c } = o, l = s === "fixed", u = e.extrude(t, 1).massProperties(1), f = u.volume, h = t.bbox(), d = o.anchor === "origin" ? [0, 0, 0] : Array.isArray(o.anchor) ? [o.anchor[0], o.anchor[1], 0] : [(h.min.x + h.max.x) / 2, (h.min.y + h.max.y) / 2, 0], m = (C) => [C[0] - d[0], C[1] - d[1], 0], p = [...t.faces()].flatMap((C) => [...C.outerWire().edges()]).flatMap((C) => Array.from({ length: C.geomType === "line" ? 1 : 24 }, (P, k) => m(oo(C.pointAt(k / 24))))), b = pg(i), g = ct(m(oo(u.center)), f), y = n.at(0).tangent, w = r === 0 && i === void 0 && s === void 0;
  let M = [0, 0, y[2] < 0 ? -1 : 1], x = y;
  const $ = M[2], E = (C) => a ? ja(C, M, y) : C;
  let v = E([1, 0, 0]), A = E([0, 1, 0]);
  M = E(M);
  let S, I = 0, N = a || l;
  const _ = gg(n);
  for (const C of n.walk(dg)) {
    if (C.turn > hg)
      if (c === "pieces") N = !1;
      else {
        if (!_ || !w) throw new B("unsupported", `The sweep path has a corner near ${Of(C.point)}, which can be mitred only on a path in one plane, without twist, scale or an up direction. Let its pieces meet in one direction (a spline takes startTangent and endTangent), round the corner, or sweep in 'pieces'.`);
        {
          const D = ho(ve(C.tangent, ct(x, Ne(C.tangent, x))));
          I -= 2 * Math.tan(C.turn / 2) * Ne(st(ct(v, g[0]), A, g[1]), D);
        }
      }
    if (typeof s == "object" || s === "frenet") {
      const D = s === "frenet" ? C.curvature : s, z = ve(D, ct(C.tangent, Ne(D, C.tangent)));
      if (Ke(z) > 1e-9 * Ke(D)) {
        const L = ho(z), U = zt(C.tangent, L);
        S ?? (S = [Ne(v, L), Ne(v, U)]), v = st(ct(L, S[0]), U, S[1]), A = ct(zt(C.tangent, v), $);
      } else N = !1;
    } else l || (v = ja(v, x, C.tangent), A = ja(A, x, C.tangent));
    x = C.tangent;
    const P = b(C.s / n.length), k = r * Math.PI / 180 * C.s / n.length;
    if (l) {
      I += C.ds * f * P ** 2 * Math.abs(Ne(M, x));
      continue;
    }
    const F = Ne(k ? Ki(v, x, k) : v, C.curvature), O = Ne(k ? Ki(A, x, k) : A, C.curvature), R = P * Math.max(...p.map((D) => D[0] * F + D[1] * O));
    if (N && R >= 1 - 1e-6) {
      const D = 1 / Ke(C.curvature);
      throw new B("kernel-failure", `The sweep path bends too tightly near ${Of(C.point)}: its radius there is ${+D.toPrecision(3)} mm, and the profile reaches ${+(R * D).toPrecision(3)} mm towards the inside. Use a gentler curve or a smaller profile.`);
    }
    I += C.ds * (f * P ** 2 - P ** 3 * (g[0] * F + g[1] * O));
  }
  return (C) => Hh(e, C, "sweep", { volume: N ? I : C.volume, tolerance: 1e-4 }, "Use a gentler path or a smaller profile, and keep the path clear of itself.");
}
function pg(e) {
  if (e === void 0) return () => 1;
  if (!Array.isArray(e[0])) {
    const [r, i] = e;
    return (a) => r + (i - r) * a;
  }
  const t = e, n = t.map((r) => r[0]), o = t.map((r) => r[1]), s = ed(n, o, !0);
  return (r) => {
    let i = 0;
    for (; i < n.length - 2 && r > n[i + 1]; ) i++;
    return Hr(n[i], n[i + 1], [o[i]], [o[i + 1]], [s[i]], [s[i + 1]], r)[0];
  };
}
function gg(e) {
  const t = [...e.walk(8)].map((a) => a.point), n = t[0], o = t.reduce((a, c) => Ke(ve(c, n)) > Ke(ve(a, n)) ? c : a, n), s = ve(o, n);
  if (Ke(s) === 0) return !0;
  const r = t.reduce((a, c) => {
    const l = zt(s, ve(c, n));
    return Ke(l) > Ke(a) ? l : a;
  }, [0, 0, 0]);
  if (Ke(r) <= 1e-9 * Ke(s) ** 2) return !0;
  const i = ho(r);
  return Xr(s, i) > 0 && t.every((a) => Math.abs(Ne(ve(a, n), i)) <= 1e-6 * e.length);
}
var so = (e) => [e.x, e.y, e.z], Ff = (e) => e._identity(), Rf = 48;
function bg(e) {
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
function yg(e, t) {
  const n = so(e.start), o = so(e.end);
  if (t === "line") return [n, o];
  let s = (a) => so(e.pointAt(a)), r = 16;
  if (t === "circle") {
    const a = e.length / (2 * Math.PI * Math.max(e.radius, 1e-12));
    r = Math.max(4, Math.min(Rf, Math.ceil(48 * a)));
  } else if (t === "bspline")
    try {
      const a = e.nurbs(), c = bg(a), l = c(0), u = (f, h) => Math.hypot(f[0] - h[0], f[1] - h[1], f[2] - h[2]);
      s = u(l, n) <= u(l, o) ? c : (f) => c(1 - f), r = Math.max(8, Math.min(Rf, 4 * (a.points.length - a.degree)));
    } catch {
    }
  const i = [n];
  for (let a = 1; a < r; a++) i.push(s(a / r));
  return i.push(o), i;
}
function td(e) {
  const t = [...e.faces()], n = /* @__PURE__ */ new Map(), o = t.map((r, i) => {
    n.set(Ff(r), i);
    const a = r.geomType, c = r.interiorPoint(), l = { index: i, name: r.name, surface: a, area: r.area, point: so(c), normal: so(r.normalAt(c)) };
    if (a === "cylinder" || a === "cone" || a === "sphere" || a === "torus") {
      const u = r.axis;
      return { ...l, radius: r.radius, axis: { origin: so(u.origin), direction: so(u.direction) } };
    }
    return l;
  }), s = [...e.edges()].map((r, i) => {
    const a = r.geomType, c = yg(r, a), l = [...r.faces()].map((f) => n.get(Ff(f))).filter((f) => f !== void 0), u = { index: i, curve: a, faces: l, length: r.length, closed: r.isClosed, points: c };
    return a === "circle" ? { ...u, radius: r.radius, center: so(r.arcCenter), axis: so(r.normal) } : u;
  });
  return { faces: o, edges: s };
}
function Mg(e, t) {
  const n = [...e.faces()];
  if (t.length !== n.length) throw new RangeError(`nameFaces: ${t.length} names for ${n.length} faces.`);
  const o = t.flatMap((r, i) => r === null ? [] : [i]);
  return o.length ? e._withFaceAttrs("named", o.map((r) => n[r]), null, o.map((r) => t[r])) : e;
}
function Il(e, t) {
  const n = [...e.edges()];
  if (!t.length) throw new RangeError("Select at least one edge.");
  if (new Set(t).size !== t.length) throw new RangeError("Each edge may be selected once.");
  return t.map((o) => {
    if (!Number.isInteger(o) || o < 0 || o >= n.length) throw new RangeError(`Edge index ${o} is not an edge of this solid (it has ${n.length}).`);
    return n[o];
  });
}
var zf = 1e-6;
function nd(e, t, n, o) {
  const [s, r] = o;
  return s || r ? e.Spline([t, ...n], { tangents: [s ?? null, r ?? null] }) : e.Spline(t, ...n);
}
function xc(e, t, n, o) {
  (!Number.isInteger(o) || o < 1 || o > 32) && V(`${e}: the degree must be a whole number from 1 to 32.`), (!Array.isArray(t) || t.length !== n + o + 1) && V(`${e}: ${n} control points of degree ${o} need ${n + o + 1} knots.`), xe(`${e} knots`, ...t), t.some((s, r) => r > 0 && s < t[r - 1]) && V(`${e}: the knots must not decrease.`);
}
function od(e, t, n) {
  const o = n.points.map((c) => ln("NURBS point", c));
  xc("A NURBS curve", n.knots, o.length, n.degree), n.weights && (n.weights.length !== o.length && V("A NURBS curve needs one weight per control point."), ke("NURBS weights", ...n.weights));
  const s = e.Edge.fromNurbs({ degree: n.degree, knots: [...n.knots], points: o.map(Se), weights: n.weights ? [...n.weights] : null }), r = s.pointAt(0), i = s.pointAt(1), a = o.at(-1);
  return Math.hypot(r.x - t[0], r.y - t[1], r.z - t[2]) > zf && V("A NURBS curve must start where the path before it ends."), Math.hypot(i.x - a[0], i.y - a[1], i.z - a[2]) > zf && V("A NURBS curve must end at its last control point (repeat the end knots degree + 1 times)."), s;
}
function wg(e, t, n) {
  if (n.kind === "line") {
    const o = Se(ln("Curve point", n.to));
    return { edge: e.Line(t, o), to: o };
  }
  if (n.kind === "arc") {
    const o = Se(ln("Curve point", n.to));
    return { edge: e.ThreePointArc(t, Se(ln("Arc point", n.via)), o), to: o };
  }
  if (n.kind === "spline") {
    (!Array.isArray(n.through) || !n.through.length) && V("A spline needs at least one point.");
    const o = n.through.map((r) => Se(ln("Spline point", r))), s = [n.startTangent, n.endTangent].map((r) => r && un("Spline tangent", r));
    return { edge: nd(e, t, o, s), to: o.at(-1) };
  }
  return n.kind === "nurbs" ? (n.curve?.points?.length || V("A NURBS curve needs control points."), { edge: od(e, t, n.curve), to: Se(n.curve.points.at(-1)) }) : V(`Unknown curve segment kind '${n.kind}'.`);
}
function xg(e, t) {
  (!Array.isArray(t.segments) || !t.segments.length) && V("A curve needs at least one segment.");
  let n = Se(ln("Curve start", t.start));
  return t.segments.map((o) => {
    const { edge: s, to: r } = wg(e, n, o);
    return n = r, s;
  });
}
var vg = (e) => !!e && typeof e == "object" && "edgeIndices" in e;
function Pl(e, t) {
  if ((!t || typeof t != "object") && V("A curve is { start, segments } or { body, edgeIndices }."), !vg(t)) return xg(e, t);
  try {
    return Il(El(t.body), t.edgeIndices);
  } catch (n) {
    if (n instanceof RangeError) return V(n.message);
    throw n;
  }
}
function vc(e, t) {
  const n = Pl(e, t);
  return n.length === 1 ? n[0] : new e.Wire(n);
}
function sd(e, t) {
  const n = e.map((i) => {
    const a = i.nurbs();
    return Zh(a.degree, [...a.knots], a.points.map(oo), a.weights ? [...a.weights] : null);
  }), o = (i) => [Mc(i, 0), Mc(i, 1)], s = [...n], r = [s.shift()];
  for (; s.length; ) {
    const i = o(r.at(-1))[1], a = o(r[0])[0];
    let c = -1, l = 0;
    s.forEach((f, h) => {
      const [d, m] = o(f);
      [Mt(d, i), Mt(m, i), Mt(m, a), Mt(d, a)].forEach((p, b) => {
        c < 0 && p < 1e-6 && (c = h, l = b);
      });
    }), c < 0 && V(`The pieces of ${t} do not join end to end.`);
    const u = s.splice(c, 1)[0];
    l < 2 ? r.push(l ? wc(u) : u) : r.unshift(l === 3 ? wc(u) : u);
  }
  return new fg(r.flatMap((i) => i.segments));
}
function $g(e) {
  if (e === void 0) return null;
  if (!Array.isArray(e) || e.length < 2) return V("The sweep scale must be [start, end] or [fraction, scale] pairs.");
  if (!Array.isArray(e[0]))
    return e.length !== 2 && V("The sweep scale must be [start, end] or [fraction, scale] pairs."), ke("Sweep scale", ...e), [...e];
  const t = e;
  for (const [n, o] of t)
    xe("Sweep scale fraction", n), (n < 0 || n > 1) && V("Sweep scale fractions run from 0 to 1."), ke("Sweep scale", o);
  return t.some(([n], o) => o > 0 && n <= t[o - 1][0]) && V("Sweep scale fractions must increase."), t.map(([n, o]) => [n, o]);
}
function Eg(e) {
  const { up: t, twist: n, anchor: o, orient: s, corners: r } = e, i = {};
  t === "fixed" ? i.translational = !0 : t === "frenet" ? i.up = "frenet" : t !== void 0 && (i.up = un("Sweep up direction", t)), n !== void 0 && (xe("Sweep twist", n), i.twist = n);
  const a = $g(e.scale);
  return a && (i.scale = a), o === "origin" ? i.anchor = [0, 0, 0] : o === "centre" ? i.anchor = "center" : o !== void 0 && ((!Array.isArray(o) || o.length !== 2) && V("The sweep anchor must be 'centre', 'origin' or a 2D point."), xe("Sweep anchor", ...o), i.anchor = [o[0], o[1], 0]), s !== void 0 && (i.orient = s), r !== void 0 && r !== "mitre" && r !== "pieces" && V("Sweep corners must be 'mitre' or 'pieces'."), r !== void 0 && (i.sharpCorners = r === "mitre"), i;
}
function Sg(e, t) {
  if (!t || typeof t != "object") return V("A helix is { radius, pitch, turns }.");
  ke("Helix radius, pitch and turns", t.radius, t.pitch, t.turns), t.endRadius !== void 0 && ke("Helix end radius", t.endRadius), t.turns > 1e3 && V("A helix takes at most 1,000 turns.");
  const n = Se(t.origin === void 0 ? [0, 0, 0] : ln("Helix origin", t.origin)), o = t.axis === void 0 ? [0, 0, 1] : un("Helix axis", t.axis);
  return e.Helix(t.pitch, t.pitch * t.turns, t.radius, { center: n, direction: o, endRadius: t.endRadius ?? null, leftHanded: !!t.leftHanded });
}
var xi = (e) => Array.isArray(e), $c = (e) => "helix" in e, Ag = (e) => !xi(e) && ($c(e) || e.segments.some((t) => t.kind === "spline" || t.kind === "nurbs"));
function Tg({ sm: e, solid: t }, n, o, s) {
  if (xi(o)) {
    o.length < 2 && V("A sweep rail needs at least two points.");
    for (const a of o) xe("Sweep rail points", ...a);
  } else (!o || typeof o != "object") && V("A sweep rail is a list of points, { start, segments } or { helix }.");
  const r = Eg(s), { check: i = Ag(o) } = s;
  return typeof i != "boolean" && V("The sweep check option must be true or false."), q("sweep", () => e.scope(() => {
    const a = xi(o) ? o.length === 2 ? e.Line(Se(o[0]), Se(o[1])) : e.Polyline(o.map(Se)) : $c(o) ? Sg(e, o.helix) : vc(e, o), c = Ye(n);
    if (!i) return t("sweep", e.sweep(c, a, r));
    const l = s.up ?? (!xi(o) && $c(o) ? o.helix.axis ?? [0, 0, 1] : void 0), u = mg(e, c, sd(a instanceof e.Edge ? [a] : [...a.edges()], "the path"), { ...s, up: l }), f = e.sweep(c, a, r);
    return f instanceof e.Part && u(f), t("sweep", f);
  }));
}
function Ig(e) {
  const t = e.length;
  if (t < 4) return null;
  let n = 1;
  for (const s of e) n = Math.max(n, Math.abs(s[0]), Math.abs(s[1]));
  const o = Pg(e, 1e-9 * n);
  for (let s = 0; s < t; s++) {
    for (let r = s + 2; r < t; r++) {
      const i = s === 0 && r === t - 1 ? null : o.edgesCross(s, r);
      if (i) return { edges: [s, r], at: i };
    }
    for (let r = 0; r < t; r++) if (o.passesThrough(s, r)) return { edges: [s, (r - 1 + t) % t], at: [e[r][0], e[r][1]] };
  }
  return null;
}
function Pg(e, t) {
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
var xt = (e) => [e[0], e[1], 0];
function Ng(e, t) {
  return e.kind === "spline" ? t("Spline point", e.through.at(-1) ?? V("A spline needs at least one point.")) : e.kind === "nurbs" ? t("NURBS point", e.points?.at(-1) ?? V("A NURBS curve needs control points.")) : t("Path point", e.to);
}
function kg(e, t, n) {
  let o = t;
  const s = [], r = (i, a) => ((!Array.isArray(a) || a.length !== 2) && V(`${i} must be a 2D point.`), xe(i, a[0], a[1]), a);
  for (const i of n) {
    const a = Ng(i, r);
    i.kind === "line" ? s.push(e.Line(xt(o), xt(a))) : i.kind === "arc" ? s.push(e.ThreePointArc(xt(o), xt(r("Arc point", i.via)), xt(a))) : i.kind === "radiusArc" ? (xe("Arc radius", i.radius), s.push(e.RadiusArc(xt(o), xt(a), i.radius))) : i.kind === "sagittaArc" ? (xe("Arc sagitta", i.sagitta), s.push(e.SagittaArc(xt(o), xt(a), i.sagitta))) : i.kind === "spline" ? s.push(nd(e, xt(o), i.through.map((c) => xt(r("Spline point", c))), [i.startTangent, i.endTangent].map((c) => c && xt(r("Spline tangent", c))))) : i.kind === "nurbs" ? s.push(od(e, xt(o), { ...i, points: i.points.map((c) => xt(r("NURBS point", c))) })) : V(`Unknown path segment kind '${i.kind}'.`), o = a;
  }
  return Math.hypot(o[0] - t[0], o[1] - t[1]) > 1e-9 && s.push(e.Line(xt(o), xt(t))), s;
}
function Df(e, t) {
  const n = Ig(t);
  if (!n) return;
  const [o, s] = n.at.map((r) => +r.toPrecision(6));
  V(`The ${e} crosses itself at (${o}, ${s}), so it bounds no region. Reorder its points so no edges cross, or give each region its own contour.`);
}
function _g(e) {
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
function Cg(e) {
  return {
    polygon(t) {
      (!Array.isArray(t) || !t.length) && V("A polygon profile needs at least one contour.");
      for (const n of t) {
        (!Array.isArray(n) || n.length < 3) && V("Each polygon contour needs at least three points.");
        for (const o of n) xe("Polygon points", o[0], o[1]);
        Df("polygon contour", n);
      }
      return q("Polygon", () => {
        const n = t.map((s) => e.Polygon(s.map((r) => [r[0], r[1]]))).sort((s, r) => r.area - s.area), o = t.length === 1 ? t[0].filter((s, r, i) => r < i.length - 1 || s[0] !== i[0][0] || s[1] !== i[0][1]) : void 0;
        return Pt(n.length === 1 ? n[0] : e.xor(n[0], ...n.slice(1)), void 0, o?.map((s) => [s[0], s[1], 0]));
      });
    },
    circle(t) {
      return ke("Circle radius", t), q("Circle", () => Pt(e.Circle(t)));
    },
    rectangle(t, n, o) {
      return ke("Rectangle size", t, n), q("Rectangle", () => Pt(o ? e.Rectangle(t, n) : e.Rectangle(t, n, { align: "min" })));
    },
    roundedRectangle(t, n, o) {
      return ke("Rounded rectangle size and radius", t, n, o), o >= Math.min(t, n) / 2 && V("The corner radius must be below half the short side."), q("RoundedRectangle", () => Pt(e.RoundedRectangle(t, n, o)));
    },
    path(t, n) {
      return (!Array.isArray(n) || !n.length) && V("A path profile needs at least one segment."), xe("Path start", ...Array.isArray(t) ? t : [NaN]), q("path", () => {
        const o = kg(e, t, n), s = _g(o);
        Df("path outline", s);
        const r = s.length === o.length ? s.map(([i, a]) => [i, a, 0]) : void 0;
        return Pt(e.makeFace(new e.Wire(o)), new e.Wire(o), r);
      });
    },
    text(t, n) {
      (typeof t != "string" || !t.length) && V("Text must be a non-empty string."), ke("Text size", n);
      try {
        return Pt(e.Text(t, n));
      } catch (o) {
        if (o instanceof e.FontError) throw new B("unsupported", `Text needs a font, and this package ships none (the upstream default font is left out): ${o.message}`, { cause: o });
        return q("Text", () => {
          throw o;
        });
      }
    },
    union: (t, ...n) => q("fuse (2D)", () => Pt(n.length ? e.fuse(Ye(t), ...n.map(Ye)) : Ye(t))),
    subtract: (t, ...n) => q("cut (2D)", () => Pt(n.length ? e.cut(Ye(t), ...n.map(Ye)) : Ye(t))),
    intersect: (t, ...n) => q("intersect (2D)", () => Pt(n.length ? e.intersect(Ye(t), ...n.map(Ye)) : Ye(t))),
    hull: (...t) => (t.length || V("A hull needs at least one profile."), q("Hull (2D)", () => Pt(e.Hull(...t.map(Ye))))),
    translate: (t, [n, o]) => (xe("Profile offset", n, o), q("translate (2D)", () => Pt(Ye(t).translate([n, o, 0])))),
    rotate: (t, n) => (xe("Profile angle", n), q("rotate (2D)", () => Pt(Ye(t).rotate(e.Axis.Z, n)))),
    scale: (t, [n, o]) => (xe("Profile scale", n, o), (n === 0 || o === 0) && V("A zero profile scale flattens the profile."), q("scale (2D)", () => Pt(Ye(t).scale([n, o, 1])))),
    offset: (t, n, o) => (xe("Profile offset distance", n), q("offset (2D)", () => Pt(e.offset(Ye(t), n, { corners: o ? "round" : "sharp" })))),
    bounds: (t) => {
      const n = Ye(t).bbox();
      return { min: [n.min.x, n.min.y], max: [n.max.x, n.max.y] };
    },
    area: (t) => q("area (2D)", () => Ye(t).area)
  };
}
var Lf = 1e-3, Og = 1e-6, Fg = 1e-4, Rg = 1e-4, qi = (e) => {
  throw new B("unsupported", e);
}, Yi = (e) => {
  throw new B("kernel-failure", e);
};
function zg(e) {
  xe("Loft section position", ...e.at);
  const t = e.normal === void 0 ? [0, 0, 1] : un("Loft section normal", e.normal), n = e.xAxis === void 0 ? Math.abs(t[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0] : un("Loft section X axis", e.xAxis), o = st(n, t, -Ne(n, t));
  Ke(o) < 1e-6 && V("A loft section's X axis must not run along its normal.");
  const s = ho(o);
  return { origin: Se(e.at), x: s, y: zt(t, s), n: t };
}
var Zt = (e, t) => e.kind === "line" ? Yh(e.a, e.b, t) : e.kind === "curve" ? Mc(e.chain, t) : vi(e, e.a0 + (e.a1 - e.a0) * t), vi = (e, t) => st(st(e.c, e.x, e.r * Math.cos(t)), e.y, e.r * Math.sin(t));
function es(e, t, n) {
  return t === 0 && n === 1 ? e : e.kind === "line" ? { kind: "line", a: Zt(e, t), b: Zt(e, n) } : e.kind === "curve" ? { kind: "curve", chain: lg(e.chain, t, n) } : { ...e, a0: e.a0 + (e.a1 - e.a0) * t, a1: e.a0 + (e.a1 - e.a0) * n };
}
var Dg = (e) => e.kind === "line" ? { kind: "line", a: e.b, b: e.a } : e.kind === "arc" ? { ...e, a0: e.a1, a1: e.a0 } : { kind: "curve", chain: wc(e.chain) }, cn = 64;
function pr(e, t = 1) {
  if (e.kind === "line") return Mt(e.a, e.b) * t;
  if (e.kind === "arc") return e.r * Math.abs(e.a1 - e.a0) * t;
  let n = 0, o = Zt(e, 0);
  for (let s = 1; s <= cn * 4; s++) {
    const r = Zt(e, t * s / (cn * 4));
    n += Mt(o, r), o = r;
  }
  return n;
}
function Lg(e) {
  if (e.geomType === "line") return { kind: "line", a: oo(e.start), b: oo(e.end) };
  if (e.geomType === "circle") {
    const n = oo(e.arcCenter), o = e.radius, s = ho(ve(oo(e.pointAt(0)), n)), r = ve(oo(e.pointAt(0.25)), n), i = ho(st(r, s, -Ne(r, s)));
    return { kind: "arc", c: n, x: s, y: i, r: o, a0: 0, a1: e.length / o };
  }
  const t = e.nurbs();
  return { kind: "curve", chain: Zh(t.degree, [...t.knots], t.points.map(oo), t.weights ? [...t.weights] : null) };
}
function Bf(e, t, n, o) {
  const s = e.map(Lg);
  s.forEach((c, l) => {
    Mt(Zt(c, 1), Zt(s[(l + 1) % s.length], 0)) > 1e-6 && qi(`Loft section ${n + 1} is not one closed chain of edges.`);
  });
  let r = [0, 0, 0], i = Zt(s[0], 0);
  for (const c of s) for (let l = 1; l <= cn; l++) {
    const u = Zt(c, l / cn);
    r = st(r, zt(ve(i, t.origin), ve(u, t.origin))), i = u;
  }
  return { pieces: Ne(r, t.n) > 0 === o ? s : s.map(Dg).reverse(), seamless: s.length === 1 && s[0].kind === "arc" };
}
function Uf(e, t, n, o) {
  const s = zg(t), r = new e.Location(new e.Plane(s.origin, s.x, s.n)), i = Pr(t.profile), a = [...Ye(t.profile).faces()];
  a.length !== 1 && qi(`Loft section ${n + 1} has ${a.length} regions; rails, end tangents and tilted sections need one.`);
  const c = [...a[0].innerWires()], l = i ?? a[0].outerWire(), u = Bf([...l.moved(r).edges()], s, n, o), f = c.map((h) => Bf([...h.moved(r).edges()], s, n, o));
  return { frame: s, outer: u, holes: f, centre: gr(u) };
}
function gr(e) {
  let t = [0, 0, 0], n = 0;
  for (const o of e.pieces) {
    const s = pr(o);
    for (let r = 0; r < cn; r++) t = st(t, Zt(o, (r + 0.5) / cn), s / cn);
    n += s;
  }
  return ct(t, 1 / n);
}
function Bg(e, t) {
  let n = { piece: 0, t: 0, gap: 1 / 0 };
  return e.pieces.forEach((o, s) => {
    const r = (c) => Mt(Zt(o, c), t);
    let i = 0;
    for (let c = 1; c <= cn; c++) r(c / cn) < r(i / cn) && (i = c);
    const a = rd(r, Math.max(0, i - 1) / cn, Math.min(cn, i + 1) / cn);
    for (const c of [a, 0, 1]) r(c) < n.gap + (c === a ? 0 : Fg) && (n = { piece: s, t: c, gap: r(c) });
  }), n.t > 1 - 1e-9 && (n = { ...n, piece: (n.piece + 1) % e.pieces.length, t: 0 }), n;
}
function rd(e, t, n) {
  const o = (Math.sqrt(5) - 1) / 2;
  let s = t, r = n, i = r - o * (r - s), a = s + o * (r - s), c = e(i), l = e(a);
  for (let u = 0; u < 80 && r - s > 1e-14; u++)
    c <= l ? (r = a, a = i, l = c, i = r - o * (r - s), c = e(i)) : (s = i, i = a, c = l, a = s + o * (r - s), l = e(a));
  return (s + r) / 2;
}
function Ug(e, t, n) {
  const o = Math.max(256, 128 * (e.joins.length + 1)), s = Array.from({ length: o + 1 }, (a, c) => e.length * c / o), r = s.map((a) => e.at(a).point), i = t.map((a, c) => {
    const l = (m) => Ne(ve(m, a.frame.origin), a.frame.n), u = r.map(l), f = [];
    let h = 1 / 0;
    const d = (m) => {
      const p = { s: m, ...Bg(a.outer, e.at(m).point) };
      h = Math.min(h, p.gap), p.gap <= Lf && !f.some((b) => Math.abs(b.s - m) < 1e-6 * e.length) && f.push(p);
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
      } else m && Math.abs(u[m]) <= Math.abs(u[m - 1]) && Math.abs(u[m]) <= Math.abs(u[m + 1]) && d(rd((p) => Math.abs(l(e.at(p).point)), s[m - 1], s[m + 1]));
    return f.length || V(`Rail ${n + 1} does not touch the outline of section ${c + 1}: it passes ${+h.toPrecision(3)} mm from it. A rail must run through every section's outline (within ${Lf} mm).`), f.sort((m, p) => m.s - p.s);
  });
  for (const a of [!1, !0]) {
    const c = [], l = [];
    let u = a ? 1 / 0 : -1 / 0;
    for (const f of i) {
      const h = a ? f.filter((d) => d.s < u - 1e-9).at(-1) : f.find((d) => d.s > u + 1e-9);
      if (!h) break;
      u = h.s, c.push(a ? e.length - u : u), l.push(h);
    }
    if (c.length === t.length) return { curve: a ? e.reversed() : e, at: c, stations: l, points: l.map((f, h) => Zt(t[h].outer.pieces[f.piece], f.t)) };
  }
  return V(`Rail ${n + 1} does not pass the sections in their order.`);
}
function id(e, t) {
  const n = e.pieces.length;
  if (e.seamless) {
    const o = e.pieces[0];
    return t.map((s, r) => {
      const i = t[(r + 1) % t.length], a = i.t > s.t + 1e-12 ? i.t : i.t + 1;
      return [es(o, s.t, a)];
    });
  }
  return t.map((o, s) => {
    const r = t[(s + 1) % t.length], i = [];
    if (r.piece === o.piece && r.t > o.t) return [es(e.pieces[o.piece], o.t, r.t)];
    i.push(es(e.pieces[o.piece], o.t, 1));
    for (let c = (o.piece + 1) % n; c !== r.piece; c = (c + 1) % n) i.push(e.pieces[c]);
    return r.t > 1e-12 && i.push(es(e.pieces[r.piece], 0, r.t)), i;
  });
}
var oi = (e) => e.piece + e.t;
function jg(e, t) {
  if (t.length < 2) return [...t];
  const n = [...t].sort((o, s) => oi(o.stations[0]) - oi(s.stations[0]));
  return e.forEach((o, s) => {
    const r = o.outer.pieces.length, i = oi(n[0].stations[s]), a = n.map((c) => (oi(c.stations[s]) - i + r) % r);
    a.some((c, l) => l > 0 && c <= a[l - 1] + 1e-6) && V(`The rails meet or change their order round section ${s + 1}. Each rail needs its own place on every section, in the same order.`);
  }), n;
}
function Gg(e) {
  if (e.every((o) => o.length === e[0].length)) return e.map((o) => [...o]);
  const t = e.map((o) => {
    const s = o.map((a) => pr(a)), r = s.reduce((a, c) => a + c, 0);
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
      const m = pr(d);
      let p = 0, b = 1;
      for (let g = 0; g < 40; g++) {
        const y = (p + b) / 2;
        pr(d, y) < h * m ? p = y : b = y;
      }
      return (p + b) / 2;
    };
    return es(o[l], u(a), u(r));
  }));
}
function Vg(e, t) {
  const n = Math.max(1, ...e.map((c) => c.kind === "arc" ? Math.ceil(Math.abs(c.a1 - c.a0) / (Math.PI / 2) - 1e-9) : 1)), o = Array.from({ length: n + 1 }, (c, l) => l / n), s = e.map((c) => c.kind === "curve" ? c.chain : { breaks: o, segments: o.slice(1).map((l, u) => c.kind === "line" ? [rs(Zt(c, o[u])), rs(Zt(c, l))] : Xg(c, o[u], l)) }), r = [];
  for (const c of s.flatMap((l) => l.breaks).sort((l, u) => l - u)) (!r.length || c > r.at(-1) + 1e-7) && r.push(c);
  r[r.length - 1] = 1;
  const i = s.map((c) => Jh(c, r, 1e-7).segments.map(ag)), a = Math.max(t, ...i.flat().map((c) => c.length - 1));
  return { degree: a, breaks: r, controls: i.map((c) => c.flatMap((l, u) => {
    const f = ig(l, a);
    return u ? f.slice(1) : f;
  })) };
}
function Xg(e, t, n) {
  const o = e.a0 + (e.a1 - e.a0) * t, s = e.a0 + (e.a1 - e.a0) * n, r = Math.cos((s - o) / 2);
  return [rs(vi(e, o)), rs(vi({ ...e, r: e.r / r }, (o + s) / 2), r), rs(vi(e, s))];
}
function $i(e, t) {
  let n = 0;
  for (; n < e.v.length - 2 && t > e.v[n + 1]; ) n++;
  if (!e.ruled) return Hr(e.v[n], e.v[n + 1], e.rows[n], e.rows[n + 1], e.slopes[n], e.slopes[n + 1], t);
  const o = (t - e.v[n]) / (e.v[n + 1] - e.v[n]);
  return e.rows[n].map((s, r) => s + (e.rows[n + 1][r] - s) * o);
}
function Ec(e, t, n) {
  const o = Xr(e, t), s = o > Math.PI - 1e-9 ? zt(e, n) : zt(e, t);
  return Ke(s) < 1e-12 ? { axis: [0, 0, 0], angle: 0 } : { axis: ho(s), angle: o };
}
function jf(e, t, n, o, s, r) {
  const i = t === "start" ? ve(o.centre, n.centre) : ve(n.centre, o.centre), a = typeof e == "object" && !Array.isArray(e) ? e : { direction: e }, { direction: c = "normal", magnitude: l = 1 } = a ?? {};
  (typeof l != "number" || !Number.isFinite(l) || !(l > 0) || l > 100) && V(`The ${t} tangent's magnitude must be a positive number, at most 100.`);
  const u = n.frame.n, f = Ne(i, u);
  let h;
  c === "normal" ? (Math.abs(f) < 1e-6 * Ke(i) && V(`The neighbour of the ${t} section lies in its plane, so 'normal' has no side to point to: give a direction.`), h = ct(u, Math.sign(f))) : (h = un(`The ${t} tangent`, c), Math.abs(Ne(h, u)) < 0.02 && V(`The ${t} tangent runs along the plane of its section; it must cross it.`), Math.abs(f) >= 1e-6 * Ke(i) && Ne(h, u) * f < 0 && V(`The ${t} tangent points back: it gives the direction of travel from the first section to the last.`));
  const d = (w) => ct(w.frame.n, Ne(w.frame.n, i) < -1e-9 * Ke(i) ? -1 : 1), m = d(n), p = d(o), { axis: b, angle: g } = t === "start" ? Ec(m, p, i) : Ec(p, m, i), y = 4 * Math.tan(g / 4) / s;
  return { along: h, strength: l * r, lead: ct(zt(m, b), y / Ne(h, m)), centre: n.centre };
}
function Hg(e, t, n, o, s, r) {
  const i = Math.max(1e-9, ...e.map((p) => Mt(p, n))), a = (p) => {
    const b = ve(p, n);
    return [1, Ne(b, o) / i, Ne(b, s) / i];
  }, c = e.map(a), l = r ? 1e-7 : 1e-12, u = [0, 1, 2].map((p) => [0, 1, 2].map((b) => c.reduce((g, [, y, w]) => {
    const M = r ? [1, -y, -w] : [1, y, w];
    return g + M[p] * M[b];
  }, p === b ? l : 0))), f = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], h = (p) => p.reduce((b, g, y) => st(b, f[y], g), [0, 0, 0]), d = Gf(u, [[1, 0, 0], [0, 1, 0], [0, 0, 1]]), m = c.map((p) => d.map((b) => b.reduce((g, y, w) => g + y * p[w], 0)));
  for (let p = 0; p < 2; p++) {
    const b = e.map((y, w) => ve(ve(t[w], y), h(c[w])));
    (r ? Gf(c.map((y) => m.map((w) => w.reduce((M, x, $) => M + x * y[$], 0))), b) : b).forEach((y, w) => [0, 1, 2].forEach((M) => {
      f[M] = st(f[M], y, m[w][M]);
    }));
  }
  return (p) => st(p, h(a(p)));
}
function Gf(e, t) {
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
function Kg(e, t, n) {
  const o = t.length, s = e.rail[n], r = n + 1 < o ? e.rail[n + 1] : e.total, i = (m) => {
    const p = (m % o + o) % o, b = e.rail[p], g = p + 1 < o ? e.rail[p + 1] : e.total;
    return ct(ve(t[(p + 1) % o], t[p]), 1 / (g - b));
  }, a = (m, p) => e.smooth[(m % o + o) % o] ? ct(st(i(m - 1), i(m)), 0.5) : p, c = i(n), l = a(n, c), u = a(n + 1, c), f = t[n], h = t[(n + 1) % o], d = r - s;
  return (m) => {
    const p = (m - s) / d, b = [...Hr(s, r, f, h, l, u, m)], g = [0, 1, 2].map((y) => 6 * p * (1 - p) * (h[y] - f[y]) / d + (1 - p) * (1 - 3 * p) * l[y] + p * (3 * p - 2) * u[y]);
    return [b, g];
  };
}
function Wg(e, t, n) {
  const o = t.length, s = !!n.closed, r = t.map(($, E) => Uf(e, $, E, !0)), i = r.map(({ frame: $ }, E) => {
    const v = r[s ? (E + o - 1) % o : Math.max(0, E - 1)], A = r[s ? (E + 1) % o : Math.min(o - 1, E + 1)], S = Ne(ve(A.centre, v.centre), $.n);
    return Math.abs(S) > 1e-9 ? S > 0 : !0;
  }), a = r.map(($, E) => i[E] ? $ : Uf(e, t[E], E, !1));
  s && (a.push(a[0]), i.push(i[0]));
  const c = jg(a, n.rails.map(($, E) => Ug($, a, E))), l = a[0].holes.length;
  a.some(($) => $.holes.length !== l) && qi("A loft needs the same number of holes in every section."), l && Sc(c) && qi("A loft of sections with holes takes at most three rails, not in one line.");
  const u = a.slice(1).map(($, E) => Mt($.centre, a[E].centre)), f = u.reduce(($, E) => $ + E, 0);
  u.some(($) => !($ > 1e-6)) && V("Two neighbouring loft sections have the same centre: give them different places.");
  let h = 0;
  const d = [0, ...u.map(($) => (h += $) / f)];
  d[d.length - 1] = 1;
  const m = n.start === void 0 ? void 0 : jf(n.start, "start", a[0], a[1], d[1], f), p = n.end === void 0 ? void 0 : jf(n.end, "end", a.at(-1), a.at(-2), 1 - d.at(-2), f), b = a.map(($, E) => ct($.frame.n, i[E] ? 1 : -1)), g = { v: d, start: m, end: p, ruled: n.ruled, closed: s }, y = Xf(a.map(($) => $.outer), c.length ? c.map(($) => $.stations) : [Vf(a.map(($) => $.outer), b, n.closest, s)], g, Sc(c)), w = c.length ? Yg(a, c, y, d) : void 0;
  let { part: M, volume: x } = Hf(e, y, a, w);
  for (const $ of qg(a, s)) {
    const E = Xf($, [Vf($, b, n.closest, s)], g, !1), v = Hf(e, E, a, w, !0);
    M = e.cut(M, v.part), x -= v.volume;
  }
  return Hh(e, M, "loft", { volume: x, tolerance: 1e-5 }, c.length ? "Move the rails or add a section between." : s ? "Put the sections in order round the ring, or add a section between." : "Use a smaller tangent magnitude, or move the sections apart."), M;
}
function Sc(e) {
  return e.length < 3 ? !1 : e.length > 3 || e[0].points.some((t, n) => {
    const o = ve(e[1].points[n], t), s = ve(e[2].points[n], t);
    return Ke(zt(o, s)) < 0.02 * Math.max(Ke(o), Ke(s), Mt(o, s)) ** 2;
  });
}
function qg(e, t) {
  const n = t ? e.slice(1, -1) : e.slice(1), o = e.map(() => /* @__PURE__ */ new Set());
  return e[0].holes.map((s) => {
    const r = [s];
    let i = ve(gr(s), e[0].centre);
    return n.forEach((a, c) => {
      const l = (f) => Mt(ve(gr(f), a.centre), i), u = a.holes.filter((f) => !o[c].has(f)).sort((f, h) => l(f) - l(h))[0];
      o[c].add(u), r.push(u), i = ve(gr(u), a.centre);
    }), t && r.push(s), r;
  });
}
function Vf(e, t, n, o) {
  const r = e.map(gr), i = e.map(() => ({ piece: 0, t: 0 })), a = (u, f) => {
    const h = id(e[u], [f])[0], d = h.map((p) => pr(p)), m = d.reduce((p, b) => p + b, 0);
    return Array.from({ length: 32 }, (p, b) => {
      let g = m * b / 32, y = 0;
      for (; y < h.length - 1 && g > d[y]; ) g -= d[y++];
      return ve(Zt(h[y], Math.min(1, g / d[y])), r[u]);
    });
  }, c = Math.max(0, e.findIndex((u) => !u.seamless)), l = (u, f) => {
    const h = e[u], d = a(f, i[f]), { axis: m, angle: p } = Ec(t[f], t[u], ve(r[u], r[f])), b = p ? d.map((g) => Ki(g, m, p)) : d;
    if (h.seamless) {
      const g = h.pieces[0], y = Math.atan2(Ne(b[0], g.y), Ne(b[0], g.x)), w = (y - g.a0) / (g.a1 - g.a0);
      i[u] = { piece: 0, t: (w % 1 + 1) % 1 }, (i[u].t > 1 - 1e-9 || i[u].t < 1e-9) && (i[u].t = 0);
    } else if (n) {
      const g = h.pieces.map((y, w) => ({ piece: w, far: a(u, { piece: w, t: 0 }).reduce((M, x, $) => M + Mt(x, b[$]) ** 2, 0) }));
      i[u] = { piece: g.reduce((y, w) => w.far < y.far * (1 - 1e-9) ? w : y).piece, t: 0 };
    }
  };
  for (let u = c + 1; u < e.length; u++) l(u, u - 1);
  for (let u = c - 1; u >= 0; u--) l(u, u + 1);
  return o && (i[i.length - 1] = i[0]), i;
}
function Xf(e, t, n, o) {
  const s = e.map((l, u) => id(l, t.map((f) => f[u]))), r = [];
  let i = 0;
  t.forEach((l, u) => {
    let f = Gg(s.map((h) => h[u]));
    t.length === 1 && f[0].length === 1 && (f = f.map(([h]) => [es(h, 0, 0.5), es(h, 0.5, 1)])), f[0].forEach((h, d) => {
      const m = Vg(f.map((p) => p[d]), o ? 3 : 1);
      r.push({ column: m, run: u, offset: i }), i += m.controls[0].length;
    });
  });
  const a = e.map((l, u) => Float64Array.from(r.flatMap((f) => f.column.controls[u].flat()))), c = (l, u) => u && Float64Array.from(l, (f, h) => {
    const d = l.subarray(h - h % 4, h - h % 4 + 4);
    return h % 4 < 3 ? d[3] * u.along[h % 4] * (u.strength + Ne(ve(hn(d), u.centre), u.lead)) : 0;
  });
  return { columns: r, width: i, closed: n.closed, base: { v: n.v, rows: a, slopes: n.ruled ? [] : n.closed ? ug(n.v, a) : _r(n.v, a, c(a[0], n.start), c(a.at(-1), n.end)), ruled: n.ruled } };
}
function Yg(e, t, n, o) {
  const s = t.map((b, g) => n.columns.find((y) => y.run === g).offset), r = t.map((b) => ed(o, b.at)), i = (b, g) => {
    let y = 0;
    for (; y < o.length - 2 && g > o[y + 1]; ) y++;
    const w = t[b];
    return Hr(o[y], o[y + 1], [w.at[y]], [w.at[y + 1]], [r[b][y]], [r[b][y + 1]], g)[0];
  }, a = t.map((b) => b.at.map((g, y) => ve(b.points[y], b.curve.at(g).point))), c = (b, g, y) => {
    let w = 0;
    for (; w < o.length - 2 && g > o[w + 1]; ) w++;
    return st(t[b].curve.at(i(b, g), y).point, Yh(a[b][w], a[b][w + 1], (g - o[w]) / (o[w + 1] - o[w])));
  }, l = t.flatMap((b, g) => b.curve.joins.filter((y) => y.at > b.at[0] + 1e-9 && y.at < b.at.at(-1) - 1e-9).map((y) => {
    let w = 0, M = 1;
    for (let $ = 0; $ < 60; $++) {
      const E = (w + M) / 2;
      i(g, E) < y.at ? w = E : M = E;
    }
    const x = (w + M) / 2;
    return { v: o.find(($) => Math.abs($ - x) < 1e-9) ?? x, crease: y.turn > Rg };
  })), u = (b) => b.sort((g, y) => g - y).filter((g, y, w) => y === 0 || g > w[y - 1] + 1e-9), f = { v: o, rows: e.map((b) => Float64Array.from(b.centre)), slopes: [], ruled: !0 }, h = { v: o, rows: e.map((b, g) => {
    const y = ve(e[Math.min(g + 1, e.length - 1)].centre, e[Math.max(0, g - 1)].centre);
    return Float64Array.from(ct(b.frame.n, Math.sign(Ne(b.frame.n, y)) || 1));
  }), slopes: [], ruled: !0 };
  for (const b of [f, h])
    b.slopes = _r(o, b.rows), b.ruled = !1;
  const d = Sc(t) ? Zg(n, s) : void 0;
  return { move: (b, g, y, w, M) => {
    const x = w === n ? g : $i(n.base, b), $ = s.map((P) => hn(x.subarray(4 * P, 4 * P + 4))), E = t.map((P, k) => c(k, b, y)), v = [...$i(f, b)], A = ho([...$i(h, b)]), S = ho(st(e[0].frame.x, A, -Ne(e[0].frame.x, A))), I = Hg($, E, v, S, zt(A, S), !d), N = new Float64Array(g.length), _ = Array.from({ length: g.length / 4 }, (P, k) => hn(g.subarray(4 * k, 4 * k + 4))), C = _.map(I);
    return d && !M && Jg(n, d, $.map((P, k) => ve(E[k], I(P))), _, C), C.forEach((P, k) => N.set(rs(P, g[4 * k + 3]), 4 * k)), N;
  }, check: (b) => {
    for (let g = 0; g <= 200; g++) t.forEach((y, w) => {
      const M = b(g / 200), x = hn(M.subarray(4 * s[w], 4 * s[w] + 4)), $ = Mt(x, c(w, g / 200, !1));
      $ > 1e-4 && Yi(`The loft leaves rail ${w + 1} by ${+$.toPrecision(3)} mm. Use a smoother rail, or add a section.`);
    });
  }, zones: u([...o, ...l.map((b) => b.v)]), creases: u(l.filter((b) => b.crease).map((b) => b.v)) };
}
function Zg(e, t) {
  const n = new Array(e.width).fill(0), o = e.base.rows;
  for (const c of o) {
    let l = 0, u;
    for (let f = 0; f < e.width; f++) {
      const h = hn(c.subarray(4 * f, 4 * f + 4));
      u && (l += Mt(u, h)), u = h, n[f] += l / o.length;
    }
  }
  const s = o[0], r = (c) => hn(s.subarray(4 * c, 4 * c + 4)), i = e.width, a = t.map((c) => {
    const l = c || i;
    return Xr(ve(r(l - 1), r(l - 2)), ve(r(c + 1), r(c))) < 1e-3;
  });
  return { s: n, rail: t.map((c) => n[c]), total: n[i - 1], smooth: a };
}
function Jg(e, t, n, o, s) {
  for (const { column: r, run: i, offset: a } of e.columns) {
    const c = Kg(t, n, i), l = r.degree, u = r.controls[0].length;
    for (let f = 0; f < u; f++) {
      const h = a + f, d = f % l, m = d === 1 ? h - 1 : d === l - 1 ? h + 1 : h, [p, b] = c(t.s[m]);
      s[h] = st(st(s[h], p), b, m === h ? 0 : Math.sign(h - m) * Mt(o[h], o[m]));
    }
  }
}
var ad = (e, t) => {
  let n = 0;
  for (; n < e.nodes.length - 2 && t > e.nodes[n + 1]; ) n++;
  return Hr(e.nodes[n], e.nodes[n + 1], e.rows[n], e.rows[n + 1], e.right[n], e.left[n + 1], t);
};
function Qg(e, t, n) {
  const { base: o } = e;
  if (!t)
    return o.ruled ? o.v.slice(1).map((i, a) => {
      const c = [o.rows[a], o.rows[a + 1]], l = c[0].map((u, f) => (c[1][f] - u) / (i - o.v[a]));
      return { nodes: [o.v[a], i], rows: c, left: [l, l], right: [l, l] };
    }) : [{ nodes: o.v, rows: o.rows, left: o.slopes, right: o.slopes }];
  const s = [];
  let r;
  return t.zones.slice(1).forEach((i, a) => {
    const c = t.zones[a], l = eb((f) => t.move(f, $i(o, f), f === i, e, n), c, i);
    if (!r || t.creases.includes(c)) {
      r = l, s.push(r);
      return;
    }
    const u = r.left.at(-1).map((f, h) => (f + l.right[0][h]) / 2);
    r.left[r.left.length - 1] = u, l.right = [u, ...l.right.slice(1)], r.nodes.push(...l.nodes.slice(1)), r.rows.push(...l.rows.slice(1)), r.left.push(...l.left.slice(1)), r.right[r.right.length - 1] = l.right[0], r.right.push(...l.right.slice(1));
  }), s;
}
function eb(e, t, n) {
  const o = (n - t) * 1e-3, s = (l, u) => {
    const f = [0, 1, 2, 3, 4].map((h) => e(l + u * h * o));
    return f[0].map((h, d) => u * (-25 * h + 48 * f[1][d] - 36 * f[2][d] + 16 * f[3][d] - 3 * f[4][d]) / (12 * o));
  }, r = s(t, 1), i = s(n, -1);
  let a = 4, c = Array.from({ length: a + 1 }, (l, u) => e(u === a ? n : t + (n - t) * u / a));
  for (; ; ) {
    const l = c.map((m, p) => p === a ? n : t + (n - t) * p / a), u = _r(l, c, r, i), f = { nodes: l, rows: c, left: [...u], right: [...u] }, h = l.slice(1).map((m, p) => e((m + l[p]) / 2)), d = Math.max(...h.map((m, p) => {
      const b = ad(f, (l[p] + l[p + 1]) / 2);
      let g = 0;
      for (let y = 0; y < m.length; y += 4) g = Math.max(g, Mt(hn(m.subarray(y, y + 4)), hn(b.subarray(y, y + 4))));
      return g;
    }));
    if (d <= Og) return f;
    if (a >= 256) return Yi(`The loft cannot follow its rails closely enough (${+d.toPrecision(2)} mm off). Use smoother rails, or add a section where they turn sharply.`);
    c = c.flatMap((m, p) => p < a ? [m, h[p]] : [m]), a *= 2;
  }
}
function Hf(e, t, n, o, s = !1) {
  const r = Qg(t, o, s), i = n[0].centre, a = [];
  o && !s && o.check((f) => ad(r.find((h) => f <= h.nodes.at(-1)) ?? r.at(-1), f));
  let c = 0;
  const l = [[], []];
  for (const f of r) for (const { column: h, offset: d } of t.columns) {
    const m = Array.from({ length: h.controls[0].length }, (g, y) => {
      const w = (E) => f.nodes[E + 1] - f.nodes[E], M = (E, v, A) => E[v][4 * (d + y) + A], x = (E, v, A) => [0, 1, 2, 3].map((S) => M(f.rows, E, S) + A * M(v, E, S)), $ = [x(0, f.right, 0)];
      for (let E = 0; E < f.nodes.length - 1; E++) $.push(x(E, f.right, w(E) / 3), x(E + 1, f.left, -w(E) / 3));
      return $.push(x(f.nodes.length - 1, f.left, 0)), $;
    });
    m.some((g) => g.some((y) => !(y[3] > 1e-6))) && Yi("The loft sections are too different to run smoothly into each other. Add a section between them.");
    const p = [f.nodes[0], f.nodes[0], ...f.nodes.flatMap((g) => [g, g]), f.nodes.at(-1), f.nodes.at(-1)], b = h.degree;
    for (const [g, y] of tb(h, m)) {
      const w = m.slice(g * b, y * b + 1), M = h.breaks.slice(g, y + 1), x = [M[0], ...M.flatMap((v) => Array(b).fill(v)), M.at(-1)], $ = w.some((v) => v.some((A) => Math.abs(A[3] - 1) > 1e-12));
      a.push(e.Shell.fromNurbs({ degrees: [b, 3], knots: [x, p], points: w.map((v) => v.map(hn)), weights: $ ? w.map((v) => v.map((A) => A[3])) : null })), c += nb(w, b, y - g, f.nodes, i);
      const E = (v) => e.Edge.fromNurbs({ degree: b, knots: x, points: w.map((A) => hn(A.at(v))), weights: $ ? w.map((A) => A.at(v)[3]) : null });
      t.closed || (f === r[0] && l[0].push(E(0)), f === r.at(-1) && l[1].push(E(-1)));
    }
  }
  c = Math.abs(t.closed ? c : c + Kf(t, r[0].rows[0], i, -1) + Kf(t, r.at(-1).rows.at(-1), i, 1));
  const u = e.stitch(...a, ...t.closed ? [] : l.map((f) => e.makeFace(new e.Wire(f))));
  return u instanceof e.Part ? { part: u, volume: c } : Yi("The loft does not close around a volume. Check that its sections and rails do not cross.");
}
function tb(e, t) {
  const n = e.degree, o = e.breaks.length - 1, s = [0];
  for (let r = 1; r < o; r++)
    t[0].some((a, c) => {
      const [l, u, f] = [t[r * n - 1][c], t[r * n][c], t[r * n + 1][c]].map(hn);
      return Xr(ve(u, l), ve(f, u)) > 1e-6;
    }) && s.push(r);
  return [...s.map((r, i) => [r, s[i + 1] ?? o])];
}
function nb(e, t, n, o, s) {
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
    for (const f of [0, 0.5]) for (const [h, d] of Wi) {
      const m = f + h / 2, p = u.map((y) => Ga(y, m)), b = p.map((y) => y[0]), g = p.map((y) => y[1]);
      for (const y of [0, 0.5]) for (const [w, M] of Wi) {
        const x = y + w / 2, [$, E] = ko(b, x), v = Ga(g, x)[0], A = Ga(b, x)[0][3], S = [0, 1, 2].map((I) => (v[I] - v[3] * $[I]) / A);
        r += M * d / 4 * Ne(ve($, s), zt(E, S)) / 3;
      }
    }
  }
  return r;
}
function Ga(e, t) {
  let n = [...e], o = [0, 0, 0, 0];
  const s = e.length - 1;
  for (let r = s; r > 0; r--)
    r === 1 && (o = [0, 1, 2, 3].map((i) => s * (n[1][i] - n[0][i]))), n = n.slice(1).map((i, a) => [0, 1, 2, 3].map((c) => n[a][c] + (i[c] - n[a][c]) * t));
  return [n[0], o];
}
function Kf(e, t, n, o) {
  let s = [0, 0, 0];
  const r = hn(t.subarray(0, 4));
  for (const { column: i, offset: a } of e.columns) for (let c = 0; c < i.breaks.length - 1; c++) {
    const l = Array.from({ length: i.degree + 1 }, (u, f) => [...t.subarray(4 * (a + c * i.degree + f), 4 * (a + c * i.degree + f) + 4)]);
    for (const u of [0, 0.5]) for (const [f, h] of Wi) {
      const [d, m] = ko(l, u + f / 2);
      s = st(s, zt(ve(d, r), m), h / 4);
    }
  }
  return o * Ne(s, ve(r, n)) / 3;
}
var Ee = (e) => [e.x, e.y, e.z], Jt = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], Un = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], jn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ei = (e, t) => [
  e[1] * t[2] - e[2] * t[1],
  e[2] * t[0] - e[0] * t[2],
  e[0] * t[1] - e[1] * t[0]
], Kr = (e) => Math.hypot(e[0], e[1], e[2]), Nt = (e, t) => Kr(Un(e, t)), vt = (e) => {
  const t = Kr(e);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, Cs = (e) => `${Math.round(e[0] * 1e3)},${Math.round(e[1] * 1e3)},${Math.round(e[2] * 1e3)}`, Si = (e) => {
  const t = Cs(Ee(e.pointAt(0))), n = Cs(Ee(e.pointAt(1))), o = Cs(Ee(e.pointAt(0.5)));
  return t < n ? `${t}|${o}|${n}` : `${n}|${o}|${t}`;
};
function xs(e, t, n, o) {
  if (Kr(Ei(Un(n, t), Un(o, t))) < 1e-9) return null;
  const s = e.Polyline(t, n, o, { close: !0 });
  return e.fill([s], { tangent: !1 });
}
function ob(e, t, n, o) {
  const s = Jt(t, n), r = Kr(s);
  if (r < 1e-9) return Jt(e, t, o);
  const i = 1 + jn(t, n), a = i >= 0.25 ? o / i : Math.min(2.5 * o, o / Math.max(0.1, i)) / (r / 2);
  return i >= 0.25 ? Jt(e, s, a) : Jt(e, vt(s), Math.min(2.5 * o, o / Math.max(0.2, r / 2)));
}
function sb(e, t) {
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
function rb(e, t, n) {
  const o = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], s = [0, 0, 0];
  for (const c of t)
    for (let l = 0; l < 3; l++) {
      s[l] += c[l] * n;
      for (let u = 0; u < 3; u++) o[l][u] += c[l] * c[u];
    }
  const r = vt(t.reduce((c, l) => Jt(c, l), [0, 0, 0])), i = sb(o, s);
  if (i && Kr(i) <= 2.5 * n && jn(i, r) > 0)
    return Jt(e, i);
  const a = Math.max(0.4, Math.min(...t.map((c) => jn(c, r))));
  return Jt(e, r, n / a);
}
function Wf(e, t, n, o, s) {
  const r = Si(n), i = Ee(n.pointAt(0)), a = Ee(n.pointAt(1)), c = Ee(n.pointAt(0.5)), l = vt(Ee(t.normalAt(i))), u = vt(Ee(t.normalAt(a))), f = vt(Ee(t.normalAt(c))), h = Jt(i, l, o * s), d = Jt(a, u, o * s), m = Jt(c, f, o * s), p = Ee(t.center());
  for (const b of e.faces()) {
    if (Nt(Ee(b.center()), p) < 1e-3) continue;
    const g = [...b.edges()];
    if (!g.some((x) => Si(x) === r)) continue;
    let w = null, M = 1 / 0;
    for (const x of g) {
      if (Si(x) === r) continue;
      const $ = Ee(x.pointAt(0.5)), E = Ee(x.pointAt(0)), v = Ee(x.pointAt(1)), A = Math.min(Nt(E, h) + Nt(v, d), Nt(E, d) + Nt(v, h)), S = Nt($, m) + A * 0.5;
      S < M && (M = S, w = x);
    }
    if (w && M < Math.max(0.5, s * 0.5))
      return { wall: b, offsetEdge: w };
  }
  return null;
}
function qf(e, t, n) {
  const o = Ee(e.pointAt(0)), s = Ee(e.pointAt(1)), r = Nt(s, t) < Nt(o, t), i = [];
  for (let a = 0; a < n; a++) {
    const c = r ? 1 - a / (n - 1) : a / (n - 1);
    i.push(Ee(e.pointAt(c)));
  }
  return i;
}
function Va(e, t, n, o = !1) {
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
      const w = Si(y);
      let M = c.get(w);
      M || (M = { edge: y, faceIndices: [] }, c.set(w, M)), M.faceIndices.includes(g) || M.faceIndices.push(g);
    }
  const l = s.map((g) => Ee(g.center())), u = [];
  let f = !1;
  for (const { edge: g, faceIndices: y } of c.values()) {
    if (y.length !== 2) continue;
    const [w, M] = y, x = Ee(g.pointAt(0.5)), $ = vt(Ee(s[w].normalAt(x))).map((W) => W * r), E = vt(Ee(s[M].normalAt(x))).map((W) => W * r);
    if (jn($, E) > 1 - 1e-6) continue;
    const v = vt(Un(Ee(g.pointAt(0.55)), Ee(g.pointAt(0.45))));
    let A = vt(Ei(E, v));
    if (jn(A, Un(l[M], x)) < 0 && (A = [-A[0], -A[1], -A[2]]), jn($, A) >= -1e-4) {
      f = !0;
      continue;
    }
    const S = Wf(a[w], s[w], g, r, i), I = Wf(a[M], s[M], g, r, i);
    if (!S || !I)
      throw new Error("Could not locate crease side wall on thickened face.");
    const N = Ee(g.pointAt(0)), _ = Ee(g.pointAt(1)), C = Jt(N, Un(_, N), 0.5), P = Nt(x, C) < 1e-5 * Math.max(1, Nt(N, _)), k = P ? 2 : 9, F = Jt(N, vt(Ee(s[w].normalAt(N))), r * i), O = Jt(N, vt(Ee(s[M].normalAt(N))), r * i), R = Nt(Ee(S.offsetEdge.pointAt(1)), F) < Nt(Ee(S.offsetEdge.pointAt(0)), F), D = Nt(Ee(I.offsetEdge.pointAt(1)), O) < Nt(Ee(I.offsetEdge.pointAt(0)), O), z = qf(S.offsetEdge, F, k), L = qf(I.offsetEdge, O, k), U = [];
    for (let W = 0; W < k; W++) {
      const oe = W / (k - 1), ie = Ee(g.pointAt(oe)), G = vt(Un(z[W], ie)), H = vt(Un(L[W], ie));
      U.push(ob(ie, G, H, i));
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
      revA: R,
      revB: D,
      mitreEdge: X,
      mitreEdgeRev: K,
      p0: N,
      p1: _,
      pa0: z[0],
      pa1: z[k - 1],
      pb0: L[0],
      pb1: L[k - 1],
      m0: U[0],
      m1: U[k - 1]
    });
  }
  const h = /* @__PURE__ */ new Map();
  for (const g of u)
    for (const [y, w] of [[g.p0, 0], [g.p1, 1]]) {
      const M = Cs(y);
      let x = h.get(M);
      x || (x = { pos: y, creases: [] }, h.set(M, x)), x.creases.push({ crease: g, end: w });
    }
  const d = (g, y) => {
    if (g.creases.length < 2) return null;
    const w = g.pos, M = /* @__PURE__ */ new Set(), x = [], $ = /* @__PURE__ */ new Set(), E = (F, O) => {
      const R = Cs(F);
      $.has(R) || ($.add(R), x.push({ pt: F, isMitre: O }));
    };
    for (const { crease: F, end: O } of g.creases)
      M.add(F.fa), M.add(F.fb), E(O === 0 ? F.pa0 : F.pa1, !1), E(O === 0 ? F.pb0 : F.pb1, !1), E(O === 0 ? F.m0 : F.m1, !0);
    if (x.length < 3) return null;
    const v = [...M].map((F) => vt(Ee(s[F].normalAt(w))).map((O) => O * r)), A = vt(v.reduce((F, O) => Jt(F, O), [0, 0, 0])), S = rb(w, v, i), I = Math.abs(A[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], N = vt(Ei(A, I)), _ = Ei(A, N);
    x.sort((F, O) => {
      const R = Un(F.pt, w), D = Un(O.pt, w);
      return Math.atan2(jn(R, _), jn(R, N)) - Math.atan2(jn(D, _), jn(D, N));
    });
    const C = [], P = [];
    for (let F = 0; F < x.length; F++) {
      const O = x[F].pt, R = x[(F + 1) % x.length].pt, D = xs(e, S, O, R);
      if (D && C.push(D), y) {
        const z = xs(e, w, O, R);
        z && P.push(z);
      }
    }
    if (!y) return C;
    const [k] = e.stitch(...C, ...P, { report: !0 });
    return k instanceof e.Part ? k : null;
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
        const S = h.get(Cs($));
        if (!S || S.creases.length < 2) {
          const I = xs(e, $, E, A), N = xs(e, $, A, v);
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
      const v = xs(e, M, x, E), A = xs(e, M, E, $);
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
function Yf(e, t, n) {
  const o = t.map((i) => ({ c: Ee(i.center()), area: i.area })), s = Math.min(0.25 * Math.abs(n), 0.1), r = [];
  for (const i of e.faces()) {
    const a = Ee(i.center()), c = i.area;
    o.some((u) => Nt(a, u.c) < s && Math.abs(c - u.area) < 0.01 * Math.max(1, u.area)) || r.push(i.toShell());
  }
  return r;
}
function ib(e, t, n, o) {
  return e.scope(() => {
    if (!o) return Va(e, t, n);
    const s = n / 2, r = Va(e, t, s, !0), i = Va(e, t, -s, !0), a = [...t.faces()], c = [...Yf(r, a, s), ...Yf(i, a, s)], [l] = e.stitch(...c, { tolerance: 1e-3, report: !0 });
    return l instanceof e.Part ? l : e.fuse(r, i);
  });
}
var tr = (e) => [e.x, e.y, e.z], Zi = 1e5;
function cd(e, t, n) {
  return !Array.isArray(t) || t.length < n || t.some((o) => !Array.isArray(o) || o.length !== t[0].length) || t[0].length < n ? V(`${e} needs at least ${n} x ${n} points, in rows of equal length.`) : (t.length * t[0].length > Zi && V(`${e} takes at most ${Zi.toLocaleString("en")} points.`), t.map((o) => o.map((s) => Se(ln(`${e} points`, s)))));
}
function ab({ sm: e, sheet: t }) {
  return {
    grid: (n, o = {}) => {
      const s = cd("A surface grid", n, 4);
      return q("surface", () => t("surface", e.surface(s, { interpolate: o.interpolate ?? !0 })));
    },
    fitPoints: (n, o = {}) => {
      (!Array.isArray(n) || n.length < 4 || n.length > Zi) && V(`A point cloud needs from 4 to ${Zi.toLocaleString("en")} points.`);
      const s = n.map((i) => Se(ln("Cloud points", i))), r = cb(o);
      return q("surface", () => {
        const [i, a] = e.surface(s, { ...r, report: !0 }), c = { maxDistance: a.maxDistance, rmsDistance: a.rmsDistance, distances: [...a.distances] };
        return { sheet: t("surface", i), report: c };
      });
    },
    nurbs: (n) => {
      const o = lb(n);
      return q("nurbsSurface", () => t("nurbsSurface", e.Shell.fromNurbs(o)));
    },
    ruled: (n, o) => q("ruled", () => e.scope(() => t("ruled", e.ruled(vc(e, n), vc(e, o))))),
    fill: (n, o = {}) => {
      (!Array.isArray(n) || !n.length) && V("A fill needs the curves around it.");
      const s = o.tangent ?? n.every((r) => "edgeIndices" in r);
      return q("fill", () => e.scope(() => t("fill", e.fill(n.flatMap((r) => Pl(e, r)), { tangent: s }))));
    },
    facesOf: (n, o) => q("stitch", () => {
      const s = wa(El(n), o), r = e.stitch(...s);
      return r instanceof e.Part && V("These faces close around a volume: they are a solid, not a sheet."), t("stitch", r);
    })
  };
}
function cb({ controls: e, smoothing: t }) {
  const n = e === void 0 ? [] : typeof e == "number" ? [e] : [...e];
  return (n.some((o) => !Number.isInteger(o) || o < 4 || o > 64) || n.length > 2) && V("A fitted surface takes from 4 to 64 control points each way."), t !== void 0 && !(t >= 0 && t <= 1) && V("The smoothing must lie between 0 and 1."), { ...e === void 0 ? {} : { controls: typeof e == "number" ? e : [e[0], e[1]] }, ...t === void 0 ? {} : { smoothing: t } };
}
function lb(e) {
  if (!e || !Array.isArray(e.degrees) || !Array.isArray(e.knots)) return V("NURBS surface data is { degrees, knots, points, weights }.");
  const t = cd("A NURBS surface", e.points, 2), [n, o] = e.degrees;
  xc("A NURBS surface along u", e.knots[0], t.length, n), xc("A NURBS surface along v", e.knots[1], t[0].length, o);
  const s = e.weights ?? null;
  if (s) {
    (s.length !== t.length || s.some((r) => r.length !== t[0].length)) && V("A NURBS surface needs one weight per control point, in the same rows.");
    for (const r of s) ke("NURBS weights", ...r);
  }
  return { degrees: [n, o], knots: [[...e.knots[0]], [...e.knots[1]]], points: t, weights: s?.map((r) => [...r]) ?? null };
}
function fb({ sm: e, sheet: t, solid: n }) {
  return {
    stitch: (o, s = {}) => ((!Array.isArray(o) || !o.length) && V("Stitching needs at least one sheet."), s.tolerance !== void 0 && ke("Stitch tolerance", s.tolerance), q("stitch", () => {
      const [r, i] = e.stitch(...o.map(Et), { tolerance: s.tolerance ?? null, report: !0 }), a = { sewnEdges: i.sewnEdges, openEdges: i.openEdges, maxGap: i.maxGap, turnedFaces: i.turnedFaces, tolerance: i.tolerance };
      return r instanceof e.Part ? { kind: "solid", solid: Mn(r), report: a } : { kind: "sheet", sheet: t("stitch", r), report: a };
    })),
    fillet: (o, s, r, i = {}) => {
      ke("Surface fillet radius", r);
      const { radius2: a, shape: c = "round", sides: l = [1, 1], trim: u = !1 } = i;
      return c !== "round" && c !== "chamfer" && V("A surface fillet's shape must be 'round' or 'chamfer'."), a !== void 0 && (ke("Surface fillet radius2", a), c !== "chamfer" && V("Only a chamfer takes a second distance.")), (!Array.isArray(l) || l.length !== 2 || l.some((f) => f !== 1 && f !== -1)) && V("The sides of a surface fillet are 1 or -1, one per face."), q("surfaceFillet", () => t("surfaceFillet", e.surfaceFillet(Et(o), Et(s), r, { radius2: a ?? null, shape: c, sides: [l[0], l[1]], trim: u })));
    },
    thicken: (o, s, r = {}) => {
      xe("Sheet thickness", s), s === 0 && V("The sheet thickness must not be 0.");
      const i = r.both ?? !1;
      return q("thicken", () => {
        const a = Et(o);
        try {
          return n("thicken", e.thicken(a, s, { both: i }));
        } catch (c) {
          if ([...a.faces()].length < 2) throw c;
          try {
            return n("thicken", ib(e, a, s, i));
          } catch {
            throw c;
          }
        }
      });
    },
    split: (o, s) => q("split", () => {
      const [r, i] = e.split(me(o), Et(s), "both");
      return [n("split", r), n("split", i)];
    }),
    trim: (o, s, r) => (r !== "outside" && r !== "inside" && V("Trim keeps the part 'outside' or 'inside' the solid."), q("trim", () => {
      const i = Et(o), a = me(s), c = r === "outside" ? e.cut(i, a) : e.intersect(i, a);
      return [...c.faces()].length || V(`Nothing of the sheet lies ${r} the solid.`), t("trim", c);
    }))
  };
}
function ub({ sm: e }) {
  return {
    translate: (t, n) => (xe("Translation", ...n), q("translate", () => cr(Et(t).translate(Se(n))))),
    rotate: (t, n, o, s = [0, 0, 0]) => {
      const r = un("Rotation axis", n);
      return xe("Rotation angle and pivot", o, ...s), q("rotate", () => cr(Et(t).rotate(new e.Axis(Se(s), r), o)));
    },
    mirror: (t, n, o = [0, 0, 0]) => {
      const s = un("Mirror normal", n);
      return xe("Mirror origin", ...o), q("mirror", () => cr(Et(t).mirror(new e.Plane(Se(o), void 0, s))));
    },
    scale: (t, n) => (xe("Scale factors", ...n), n.some((o) => o === 0) && V("A zero scale factor flattens the sheet."), q("scale", () => cr(Et(t).scale(Se(n), [0, 0, 0]))))
  };
}
function hb({ sm: e }, t) {
  const n = (o, s) => wa(El(o), [s])[0];
  return {
    area: (o) => q("area", () => Et(o).area),
    // The box takes its points from faces, edges and vertices, which a sheet has as a solid does.
    bbox: (o) => q("bbox", () => jh(Et(o))),
    problems: (o) => q("check", () => Et(o).check().map((s) => s.message)),
    topology: (o) => q("topology", () => e.scope(() => td(Et(o)))),
    tessellate: (o, s = {}) => {
      const { tolerance: r, angle: i } = t(s);
      return q("mesh", () => e.scope(() => {
        const a = Et(o).mesh(r, i), c = Float64Array.from(a.vertices), l = Uint32Array.from(a.triangles);
        return { positions: c, normals: zh(c, l), indices: l };
      }));
    },
    exportStep: (o, s = {}) => {
      const r = s.name ?? "sheet";
      return (typeof r != "string" || !r || r.length > 1e3) && V("The sheet name must have 1 to 1,000 characters."), q("toStep", () => e.toStep(Et(o), { name: r }));
    },
    nurbsOf: (o, s) => q("nurbs", () => {
      const r = n(o, s).nurbs();
      return { degrees: [r.degrees[0], r.degrees[1]], knots: [[...r.knots[0]], [...r.knots[1]]], points: r.points.map((i) => i.map(tr)), weights: r.weights?.map((i) => [...i]) ?? null };
    }),
    curvatureAt: (o, s, r) => {
      const i = r === void 0 ? null : Se(ln("Curvature point", r));
      return q("curvatureAt", () => {
        const a = n(o, s).curvatureAt(i);
        return { k1: a.k1, k2: a.k2, direction1: tr(a.dir1), direction2: tr(a.dir2), normal: tr(a.normal), point: tr(a.point), mean: a.mean, gaussian: a.gaussian };
      });
    }
  };
}
function db(e, t) {
  return { ...ab(e), ...fb(e), ...ub(e), ...hb(e, t) };
}
var Cr = (e) => [e.x, e.y, e.z], mb = 0.44, Zf = 0.11, pb = (e, t) => Math.min(0.5, Math.max(0, (0.65 + 0.5 * Math.log10(e / t)) / 2));
function br(e) {
  return (typeof e != "number" || !(e >= 0 && e <= 1)) && V(`A K-factor lies between 0 and 1 (got ${String(e)}).`), e;
}
function ld(e) {
  if (e === void 0) return null;
  if (typeof e == "number") return br(e);
  if (e === "din6935") return e;
  if (Array.isArray(e)) {
    const n = e;
    (!n.length || n.some((o) => !Array.isArray(o) || o.length !== 2)) && V("A K-factor table holds [radius / thickness, k] pairs.");
    for (const [o, s] of n)
      ke("K-factor table ratios", o), br(s);
    return n.map(([o, s]) => [o, s]);
  }
  const t = e?.byRadius;
  return !t || typeof t != "object" ? V("The K-factor must be a number, 'din6935', [radius / thickness, k] pairs or { byRadius }.") : new Map(Object.entries(t).map(([n, o]) => (ke("K-factor radii", Number(n)), [Number(n), br(o)])));
}
var Jf = (e) => e === void 0 ? {} : { kFactor: br(e) };
function Qf(e) {
  xe("Bend radius", e), e < Zf && V(`The inside bend radius must be at least ${Zf} mm.`);
}
function eu(e, t) {
  try {
    return Il(e, t);
  } catch (n) {
    if (n instanceof RangeError) return V(n.message);
    throw n;
  }
}
var fd = (e) => ({
  angle: e.angle,
  radius: e.radius,
  thickness: e.thickness,
  kFactor: e.kFactor,
  length: e.length,
  allowance: e.allowance,
  axis: e.axis ? { origin: Cr(e.axis.origin), direction: Cr(e.axis.direction) } : null
});
function gb(e) {
  const t = e.line ?? V("The flat pattern gives a bend without a line.");
  return { ...fd(e), line: [Cr(t.start), Cr(t.end)], direction: e.direction === "down" ? "down" : "up" };
}
function tu(e, t) {
  return { kFactor: ld(t.kFactor), fixed: t.fixedFace === void 0 ? null : wa(e, [t.fixedFace])[0] };
}
function bb({ sm: e, solid: t }) {
  const n = (o, s, r) => {
    if (s && typeof s == "object" && "edgeIndex" in s) return eu(o, [s.edgeIndex])[0];
    if (!Array.isArray(s) || s.length !== 2) return V("A fold line is two points or { edgeIndex }.");
    const [i, a] = s.map((l) => Se(ln("Fold line points", l))), c = [a[0] - i[0], a[1] - i[1], a[2] - i[2]];
    return Math.hypot(...c) > 1e-9 || V("The two points of a fold line must differ."), r ? e.Line(i, a) : new e.Axis(i, c);
  };
  return {
    fold: (o, s, r, i) => {
      xe("Fold angle", r), (r === 0 || Math.abs(r) > 180) && V("The fold angle must lie between -180 and 180 degrees and not be 0."), Qf(i?.radius);
      const { radius: a, kFactor: c, partial: l = !1 } = i, u = i.fixed === void 0 ? null : Se(ln("Fixed point", i.fixed));
      return q("fold", () => {
        const f = me(o);
        return t("fold", e.fold(f, n(f, s, l), r, { radius: a, ...Jf(c), fixed: u, partial: l }));
      });
    },
    flange: (o, s, r, i) => {
      ke("Flange length", r), Qf(i?.radius);
      const { radius: a, angle: c = 90, kFactor: l } = i;
      return xe("Flange angle", c), (c === 0 || Math.abs(c) >= 180) && V("The flange angle must lie between -180 and 180 degrees and not be 0."), q("flange", () => {
        const u = me(o), f = eu(u, s);
        return t("flange", e.flange(u, f.length === 1 ? f[0] : new e.ShapeList(...f), r, { radius: a, angle: c, ...Jf(l) }));
      });
    }
  };
}
function yb(e, t) {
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
function Mb({ sm: e, solid: t }) {
  return {
    bends: (n, o = {}) => q("bends", () => me(n).bends({ kFactor: ld(o.kFactor) }).map(fd)),
    unfold: (n, o = {}) => q("unfold", () => {
      const s = me(n);
      return t("unfold", e.unfold(s, tu(s, o)));
    }),
    flatPattern: (n, o = {}) => q("flatPattern", () => {
      const s = me(n), r = e.flatPattern(s, tu(s, o)), i = Mn(r.part), a = Pt(r.outline);
      return {
        solid: i,
        outline: a,
        bends: r.bends.map(gb),
        thickness: r.thickness,
        kFactor: r.kFactor,
        size: Cr(r.size),
        dispose: () => {
          i.dispose(), a.dispose();
        }
      };
    }),
    flatPatternDxf: (n, o = {}) => {
      const { unit: s = "mm", curves: r = "exact", bendLines: i = !0 } = o;
      return ["mm", "cm", "m", "inch", "ft"].includes(s) || V("The DXF unit must be mm, cm, m, inch or ft."), r !== "exact" && r !== "arcs" && V("DXF curves must be 'exact' or 'arcs'."), q("toDxf", () => e.scope(() => {
        const a = i ? n.bends : [], c = e.toDxf([Ye(n.outline).named("OUTLINE"), ...a.map((l) => e.Line(Se(l.line[0]), Se(l.line[1])))], { unit: s, curves: r });
        return a.length ? yb(c, a.map((l) => l.direction === "up" ? "BEND_UP" : "BEND_DOWN")) : c;
      }));
    }
  };
}
function wb({ sm: e }) {
  const t = (n, o) => {
    ke("Bend angle, radius and thickness", n, o?.radius, o?.thickness);
    const { radius: s, thickness: r } = o;
    return { radius: s, thickness: r, kFactor: o.kFactor === "din6935" ? pb(s, r) : br(o.kFactor ?? mb) };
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
var xb = (e) => ({ ...bb(e), ...Mb(e), ...wb(e) }), vb = 0.01, $b = 10, Eb = "MIT AND Apache-2.0", Ko = 65536, Ac, vs, Sb = () => new URL("" + new URL("smlibwasm-Dzc0A-Ai.wasm", import.meta.url).href, import.meta.url);
async function Ab(e) {
  if (e.wasmModule) return e.wasmModule;
  if (e.wasmBinary) return e.wasmBinary;
  const t = Sb(), n = e.locateFile ? e.locateFile("smlibwasm.wasm", new URL(".", t).href) : t.href, o = !!globalThis.process?.versions?.node;
  if (n.startsWith("file:") || o && !/^[a-z]+:/i.test(n)) {
    const { readFile: r } = await import("../geometry.worker-CO2F0IWI.js").then(function(a) {
      return a.gp;
    }), { fileURLToPath: i } = await import("../geometry.worker-CO2F0IWI.js").then(function(a) {
      return a.gp;
    });
    return r(n.startsWith("file:") ? i(n) : n);
  }
  const s = await fetch(n);
  if (!s.ok) throw new Error(`fetching ${n}: ${s.status} ${s.statusText}`);
  return new Uint8Array(await s.arrayBuffer());
}
var Zn = { module: "a", name: "D" };
function Tb(e, t, n) {
  const o = Math.floor(t / Ko);
  return (s, r) => {
    let i;
    const a = s[Zn.module], c = a?.[Zn.name];
    return a && typeof c == "function" && (a[Zn.name] = (l) => {
      i = l >>> 0;
      try {
        return c(l);
      } finally {
        i = void 0;
      }
    }), (async () => {
      if (!a || typeof c != "function") throw new Error(`the loader has no heap-resize import ${Zn.module}.${Zn.name} to hold the memory ceiling with`);
      const l = await Ab(e), u = l instanceof WebAssembly.Module ? l : await WebAssembly.compile(l);
      if (!WebAssembly.Module.imports(u).some((m) => m.module === Zn.module && m.name === Zn.name && m.kind === "function"))
        throw new Error(`the module imports no function ${Zn.module}.${Zn.name}: it is not the pinned smlibwasm build`);
      const f = await WebAssembly.instantiate(u, s), h = Object.values(f.exports).find((m) => m instanceof WebAssembly.Memory);
      if (!h) throw new Error("the module exports no memory");
      if (h.buffer.byteLength > o * Ko) throw new Error(`the memory ceiling ${t} bytes is below the module's initial ${h.buffer.byteLength} bytes`);
      const d = h.grow.bind(h);
      Object.defineProperty(h, "grow", {
        configurable: !0,
        value: (m) => {
          const p = h.buffer.byteLength / Ko;
          if (i === void 0 || Math.ceil(i / Ko) > o || p >= o) throw new RangeError(`WebAssembly memory ceiling of ${o * Ko} bytes reached`);
          return d(Math.min(m, o - p));
        }
      }), r(f);
    })().catch((l) => n(l instanceof Error ? l : new Error(String(l)))), {};
  };
}
async function Ib(e) {
  const { init: t } = await import("./chunk-WNM5TYC5-D_2oVo6v.js").then(function(r) {
    return r.c;
  }), { maxMemoryBytes: n, ...o } = e, s = { ...o };
  delete s.guardSeconds;
  try {
    if (n === void 0) return await t(s);
    (!(n > 0) || !Number.isFinite(n)) && V("maxMemoryBytes must be a positive number of bytes.");
    const r = Math.floor(n / Ko) * Ko;
    if (vs)
      return r !== vs.bytes && V(`The kernel was loaded with a memory ceiling of ${vs.bytes} bytes; it loads once per process or worker.`), await vs.loaded;
    let i = () => {
    };
    const a = new Promise((l, u) => {
      i = u;
    }), c = Promise.race([t({ instantiateWasm: Tb(s, n, i) }), a]);
    vs = { bytes: r, loaded: c };
    try {
      const l = await c;
      return Ac = r, l;
    } catch (l) {
      throw vs = void 0, l;
    }
  } catch (r) {
    throw r instanceof B ? r : new B("invalid-input", `Could not load SMLib: ${r instanceof Error ? r.message : String(r)}`, { cause: r });
  }
}
var Tc = (e) => {
  const t = e.tolerance ?? vb, n = e.angleDeg ?? $b;
  return ke("Tessellation tolerance and angle", t, n), { tolerance: t, angle: n };
}, Xa = 1e-6;
function si(e, t, n, o) {
  const s = e.Sketch._fromWires, r = n.map((a) => {
    const c = a.map((u) => {
      const f = u.map((h) => Se(t[h]));
      return e.Polyline(...f, f[0]);
    });
    if (c.length === 1) return e.makeFace(c[0]);
    const l = s.call(e.Sketch, c);
    return l.faces().length !== 1 && V("The holes of a polyhedron face must lie inside its outline, apart from each other."), l;
  }), i = o === void 0 ? e.stitch(...r) : e.stitch(...r, { tolerance: o });
  return !(i instanceof e.Part) || !i.isValid() ? V("The polyhedron faces do not close around a valid solid.") : i;
}
function Pb({ sm: e, solid: t }) {
  return {
    box(n) {
      return ke("Box size", ...n), q("Box", () => t("Box", e.Box(n[0], n[1], n[2])));
    },
    cylinder(n, o) {
      return ke("Cylinder radius and height", n, o), q("Cylinder", () => t("Cylinder", e.Cylinder(n, o)));
    },
    cone(n, o, s) {
      return xe("Cone radii", n, o), ke("Cone height", s), (n < 0 || o < 0 || !(n > 0 || o > 0)) && V("Cone radii must be non-negative and not both zero."), q("Cone", () => t("Cone", n === o ? e.Cylinder(n, s) : e.Cone(n, o, s)));
    },
    sphere(n) {
      return ke("Sphere radius", n), q("Sphere", () => t("Sphere", e.Sphere(n)));
    },
    torus(n, o) {
      return ke("Torus radii", n, o), o >= n && V("The tube radius must be smaller than the major radius."), q("Torus", () => t("Torus", e.Torus(n, o)));
    },
    polyhedron(n, o, s = {}) {
      (!Array.isArray(n) || n.length < 4 || !Array.isArray(o) || o.length < 4) && V("A polyhedron needs at least four points and four faces.");
      for (const d of n) xe("Polyhedron points", d[0], d[1], d[2]);
      const r = o.map((d) => q0(d, n.length)), { tolerance: i } = s;
      i !== void 0 && ke("Polyhedron tolerance", i);
      const a = i === void 0 && r.every((d) => d.length === 1), c = a ? r : Y0(n, r), l = a ? { points: n, faces: X0(n, r.map((d) => d[0])).map((d) => [d]) } : Q0(n, c, i ?? mr), u = eg(l.points, l.faces), f = u.every((d) => d.closed);
      if (a && (u.length === 1 || !f || u.every((d) => d.volume < 0))) return q("stitch (polyhedron)", () => e.scope(() => Mn(si(e, l.points, l.faces))));
      f || V("The polyhedron faces do not close around a valid solid.");
      const h = ng(l.points, u);
      return og(l.points, l.faces), q("stitch (polyhedron)", () => e.scope(() => {
        const d = (w) => w.faces.map((M) => M.map((x) => [...x].reverse())), m = h.filter((w) => !w.voids.length).flatMap((w) => w.body.faces), p = [];
        m.length && p.push(si(e, l.points, m, Xa));
        for (const { body: w, voids: M } of h) M.length && p.push(si(e, l.points, w.faces, Xa).cut(si(e, l.points, M.flatMap(d), Xa)));
        const b = p.reduce((w, M) => w.fuse(M)), g = u.reduce((w, M) => w + M.volume, 0), y = u.reduce((w, M) => w + Math.abs(M.volume), 0);
        if (!(b instanceof e.Part) || !b.isValid() || b.solids().length !== h.length) return V("The polyhedron faces do not close around a valid solid.");
        if (!(Math.abs(b.volume - g) <= 1e-7 * y)) throw new B("kernel-failure", `The polyhedron came out with a volume of ${b.volume} where its faces enclose ${g}, so it was refused.`);
        return Mn(b);
      }));
    }
  };
}
function ud(e, t, n) {
  return (P0(t, n) ?? V("The loft sections cannot be matched vertex to vertex.")).map((s) => new e.Wire(s.map((r, i) => e.Line(Se(r), Se(s[(i + 1) % s.length])))));
}
var Nb = 1e-6, Uo = (e) => [e.x, e.y, e.z];
function kb(e, t) {
  const n = t.map((a, c) => _b(a, c));
  if (n.every((a) => a.every((c) => c.geomType === "line")))
    return ud(e, n.map((a) => a.map((c) => Uo(c.start))), "closest");
  if (n.some((a) => a.length !== n[0].length))
    throw new B("unsupported", `Loft pairing 'closest' matches sections with different edge counts (${n.map((a) => a.length).join(", ")}) only when every edge is straight; these have curved edges. Use pairing 'authored', or give the sections equal edge counts.`);
  const o = (a) => a.some((c, l) => {
    const u = a[(l + a.length - 1) % a.length].tangentAt(1), f = c.tangentAt(0);
    return Math.acos(Math.max(-1, Math.min(1, u.x * f.x + u.y * f.y + u.z * f.z))) > Nb;
  });
  if (!n.some(o)) return;
  const s = n.map((a) => ({ pos: Cb(a), axis: [0, 0, 1] })), r = Uh(n.map((a) => a.map((c) => Uo(c.start))), s), i = t.map((a) => !!Pr(a.profile));
  return n.map((a, c) => {
    const { start: l, forward: u } = r[c], f = a.length, h = Array.from({ length: f }, (d, m) => u ? a[(l + m) % f] : a[((l - 1 - m) % f + f) % f]);
    return new e.Wire(h.map((d) => {
      const [m, p] = u ? [d.start, d.end] : [d.end, d.start];
      if (d.geomType === "line") return e.Line(Uo(m), Uo(p));
      if (d.geomType === "circle") return e.ThreePointArc(Uo(m), Uo(d.pointAt(0.5)), Uo(p));
      if (u && i[c]) return d;
      throw new B("unsupported", `Loft pairing 'closest' would run section ${c + 1} ${u ? "from another vertex" : "the other way round"}, and it has a ${d.geomType} edge, which this kernel re-starts only as drawn in a path profile; it re-starts lines and circular arcs. Use pairing 'authored', or draw the section from the vertex and in the direction it pairs with.`);
    }));
  });
}
function _b(e, t) {
  const n = (i) => {
    throw new B("unsupported", `Loft pairing 'closest' needs single-outline sections; section ${t + 1} ${i}. Use pairing 'authored' for it.`);
  };
  let o = Pr(e.profile);
  if (!o) {
    const i = [...Ye(e.profile).faces()];
    i.length !== 1 && n(`has ${i.length} regions`), [...i[0].innerWires()].length && n("has holes"), o = i[0].outerWire();
  }
  const s = [...o.translate(Se(e.at)).edges()], r = (i, a) => Math.hypot(i.x - a.x, i.y - a.y, i.z - a.z) <= 1e-7;
  for (let i = 0; i < s.length; i++) {
    const a = s[i], c = s[(i + 1) % s.length];
    r(a.end, c.start) || n("is not one closed chain of edges"), a.isClosed && s.length > 1 && n("has a closed edge among others");
  }
  return s;
}
function Cb(e) {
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
function Ob(e) {
  const { sm: t, solid: n } = e;
  return {
    extrude(o, s) {
      return ke("Extrusion height", s), q("extrude", () => n("extrude", t.extrude(Ye(o), s)));
    },
    revolve(o, s) {
      return xe("Revolution angle", s), (s === 0 || Math.abs(s) > 360) && V("Revolution angle must be in (0, 360] degrees in magnitude."), q("revolve", () => t.scope(() => {
        const r = Ye(o).rotate(t.Axis.X, 90), i = t.revolve(r, t.Axis.Z, Math.abs(s));
        return n("revolve", s < 0 ? i.mirror(new t.Plane([0, 0, 0], void 0, [0, 1, 0])) : i);
      }));
    },
    loft(o, s = {}) {
      (!Array.isArray(o) || o.length < 2) && V("A loft needs at least two sections.");
      for (const u of o) xe("Loft section position", ...u.at);
      const r = s.pairing ?? "authored";
      r !== "authored" && r !== "closest" && V(`Unknown loft pairing '${String(r)}' (authored or closest).`);
      const { rails: i, startTangent: a, endTangent: c } = s, l = a !== void 0 || c !== void 0;
      if (i !== void 0 && (!Array.isArray(i) || !i.length) && V("Loft rails are a list of at least one curve."), s.ruled && (i || l) && V("A ruled loft runs straight from section to section: it takes no rails and no end tangents."), i && l) throw new B("unsupported", "A loft takes rails or end tangents, not both: along rails, the rails set the direction at the ends.");
      if (s.closed && (i || l)) throw new B("unsupported", "A closed loft has no ends: it takes no rails and no end tangents.");
      return s.closed && o.length < 3 && V("A closed loft needs at least three sections."), q("loft", () => t.scope(() => {
        const u = !!s.ruled;
        if (i || l || s.closed || o.some((p) => p.normal !== void 0 || p.xAxis !== void 0)) {
          const p = (i ?? []).map((b, g) => sd(Pl(t, b), `rail ${g + 1}`));
          return n("loft", Wg(t, o, { rails: p, start: a, end: c, ruled: u, closest: r === "closest", closed: !!s.closed }));
        }
        const f = o.map((p) => $f(p.profile)?.length), h = f.some((p) => p !== f[0]);
        if (f.every((p) => p !== void 0) && (h || r === "closest"))
          return n("loft", t.loft(ud(t, o.map((p) => $f(p.profile).map((b) => [b[0] + p.at[0], b[1] + p.at[1], b[2] + p.at[2]])), r), { ruled: u }));
        if (r === "closest") {
          const p = kb(t, o);
          if (p) return n("loft", t.loft(p, { ruled: u }));
        }
        const m = (o.every((p) => Pr(p.profile)) ? o.map((p) => Pr(p.profile).translate(Se(p.at))) : void 0) ?? o.map((p) => Ye(p.profile).translate(Se(p.at)));
        return n("loft", t.loft(m, { ruled: u }));
      }));
    },
    sweep: (o, s, r = {}) => Tg(e, o, s, r)
  };
}
function Fb({ sm: e, solid: t }) {
  return {
    union: (n, ...o) => q("fuse", () => t("fuse", o.length ? e.fuse(me(n), ...o.map(me)) : me(n))),
    subtract: (n, ...o) => q("cut", () => t("cut", o.length ? e.cut(me(n), ...o.map(me)) : me(n))),
    intersect: (n, ...o) => q("intersect", () => t("intersect", o.length ? e.intersect(me(n), ...o.map(me)) : me(n))),
    splitByPlane: (n, o, s) => {
      const r = un("Split normal", o);
      return xe("Split offset", s), q("split", () => {
        const [i, a] = e.split(me(n), new e.Plane([r[0] * s, r[1] * s, r[2] * s], void 0, r), "both");
        return [t("split", i), t("split", a)];
      });
    },
    translate: (n, o) => (xe("Translation", ...o), q("translate", () => Mn(me(n).translate(Se(o))))),
    rotate: (n, o, s, r = [0, 0, 0]) => {
      const i = un("Rotation axis", o);
      return xe("Rotation angle and pivot", s, ...r), q("rotate", () => Mn(me(n).rotate(new e.Axis(Se(r), i), s)));
    },
    mirror: (n, o, s = [0, 0, 0]) => {
      const r = un("Mirror normal", o);
      return xe("Mirror origin", ...s), q("mirror", () => Mn(me(n).mirror(new e.Plane(Se(s), void 0, r))));
    },
    scale: (n, o) => (xe("Scale factors", ...o), o.some((s) => s === 0) && V("A zero scale factor flattens the solid."), q("scale", () => Mn(me(n).scale(Se(o), [0, 0, 0]))))
  };
}
function Rb(e) {
  const { sm: t, solid: n, face: o, faces: s } = e, r = (i, a) => {
    if (a === "all") return i.edges();
    if (a && typeof a == "object" && "edgeIndices" in a) {
      Array.isArray(a.edgeIndices) || V("edgeIndices must be an array of edge indices.");
      try {
        return Il(i, a.edgeIndices);
      } catch (c) {
        throw c instanceof RangeError && V(c.message), c;
      }
    }
    return o(i, a).edges();
  };
  return {
    fillet: (i, a, c = "all", l) => (typeof a == "number" ? ke("Fillet radius", a) : a && typeof a == "object" && "start" in a && "end" in a ? (ke("Fillet start radius", a.start), ke("Fillet end radius", a.end)) : V("Fillet radius must be a positive number or { start, end }."), l?.setback !== void 0 && ke("Fillet setback", l.setback), q("fillet", () => n("fillet", l ? t.fillet(r(me(i), c), a, l) : t.fillet(r(me(i), c), a)))),
    chamfer: (i, a, c = "all", l) => (ke("Chamfer distance", a), l && zb(l), q("chamfer", () => {
      const u = me(i), f = r(u, c);
      return l ? n("chamfer", t.chamfer(f, a, { length2: l.distance2 ?? null, angle: l.angle ?? null, reference: s(u, l.reference) })) : n("chamfer", t.chamfer(f, a));
    })),
    draft: (i, a, c, l) => {
      xe("Draft angle", c), (c === 0 || Math.abs(c) >= 90) && V("The draft angle must lie between -90 and 90 degrees and not be 0.");
      const u = un("Pull direction", l?.normal), f = ln("Neutral plane origin", l.origin);
      return q("draft", () => {
        const h = me(i), d = s(h, a);
        return d.length || V("Select at least one face."), n("draft", t.draft(h, d, c, new t.Plane(Se(f), void 0, u)));
      });
    },
    topology: (i) => q("topology", () => t.scope(() => td(me(i)))),
    nameFaces: (i, a) => ((!Array.isArray(a) || a.some((c) => c !== null && typeof c != "string")) && V("Face names must be strings or null."), q("named", () => {
      try {
        return n("named", Mg(me(i), a));
      } catch (c) {
        throw c instanceof RangeError && V(c.message), c;
      }
    })),
    shell: (i, a, c = [], l = {}) => {
      ke("Shell thickness", a);
      const { direction: u = "inward", corners: f } = l;
      return u !== "inward" && u !== "outward" && V("The shell direction must be 'inward' or 'outward'."), f !== void 0 && f !== "round" && f !== "sharp" && V("Shell corners must be 'round' or 'sharp'."), q("shell", () => {
        const h = me(i), d = s(h, c);
        return n("shell", t.shell(h, a, d.length ? d : null, { outward: u === "outward", corners: f ?? null }));
      });
    },
    removeFillets: (i, a, c = {}) => {
      const { partial: l = !1 } = c;
      return typeof l != "boolean" && V("removeFillets partial option must be a boolean."), q("removeFillets", () => {
        const u = me(i), f = a === void 0 ? null : s(u, a);
        return f && !f.length && V("Select at least one fillet face."), n("removeFillets", t.removeFillets(u, f, { partial: l }));
      });
    },
    removeFaces: (i, a, c = {}) => {
      const { partial: l = !1 } = c;
      return typeof l != "boolean" && V("removeFaces partial option must be a boolean."), q("removeFaces", () => {
        const u = me(i), f = s(u, a);
        return f.length || V("Select at least one face."), n("removeFaces", t.removeFaces(u, f, { partial: l }));
      });
    },
    offsetFaces: (i, a, c) => (xe("Face offset distance", c), c === 0 && V("Face offset distance must be non-zero."), q("offsetFaces", () => {
      const l = me(i), u = s(l, a);
      return u.length || V("Select at least one face."), n("offsetFaces", t.offsetFaces(l, u, c));
    }))
  };
}
function zb(e) {
  e.distance2 === void 0 == (e.angle === void 0) && V("An asymmetric chamfer takes either distance2 or angle."), e.distance2 !== void 0 && ke("Chamfer distance2", e.distance2), e.angle !== void 0 && !(e.angle > 0 && e.angle < 90) && V("The chamfer angle must lie between 0 and 90 degrees."), e.reference || V("An asymmetric chamfer needs the reference face its distance is measured on.");
}
function Db({ sm: e }) {
  return {
    volume: (t) => q("volume", () => me(t).volume),
    area: (t) => q("area", () => me(t).area),
    // Not SMLib's bbox(): it misses interior extremes of some rotated spheres (see bbox.ts).
    bbox: (t) => q("bbox", () => jh(me(t))),
    massProperties: (t) => q("massProperties", () => {
      const n = me(t).massProperties(1), o = n.inertia, s = (c, l) => (o[c][l] + o[l][c]) / 2, r = [[o[0][0], s(0, 1), s(0, 2)], [s(0, 1), o[1][1], s(1, 2)], [s(0, 2), s(1, 2), o[2][2]]], { values: i, vectors: a } = $0(r);
      return { volume: n.volume, centroid: [n.center.x, n.center.y, n.center.z], inertia: r, principalMoments: i, principalAxes: a };
    }),
    isValid: (t) => q("isValid", () => me(t).isValid()),
    solidCount: (t) => q("solids", () => e.scope(() => me(t).solids().length)),
    components: (t) => q("solids", () => [...me(t).solids()].map(Mn))
  };
}
var Nl = () => {
}, nu = 1e3, Lb = "ISO-10303-21", Bb = /END-ISO-10303-21;\s*$/;
function Ub(e) {
  let t = e.length;
  for (; t > 0 && (e.charCodeAt(t - 1) === 0 || e.charCodeAt(t - 1) === 26); ) t--;
  return e.slice(0, t);
}
function hd(e) {
  if (typeof e == "string") return e;
  if (e instanceof Uint8Array) {
    let t = "";
    for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
    return t;
  }
  return V("STEP input must be text or bytes (a Uint8Array).");
}
function jb(e, t, n) {
  const o = hd(t);
  o.length || V("STEP input must not be empty."), o.replace(/^\uFEFF|^\xEF\xBB\xBF/, "").trimStart().startsWith(Lb) || V("This is not a STEP file: it does not start with ISO-10303-21."), Bb.test(Ub(o)) || V("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).");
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
    e.setWarningHandler(Nl);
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
    return { solid: Mn(u), name: typeof u.name == "string" && u.name ? u.name : null, color: f ? [Number(f[0]), Number(f[1]), Number(f[2])] : null, occurrence: null, instanceOf: null, placement: null };
  });
  let l = "unknown";
  try {
    const u = Fh(o);
    u.bodies.length === c.length && u.names.every((f, h) => f === c[h].name) ? (c.forEach((f, h) => {
      f.occurrence = u.bodies[h];
    }), l = u.assembly ? "assembly" : "flat", Yb(e, i, u.solids, c, s)) : s.push(`The product structure was not kept: it lists ${u.bodies.length} bodies where the reader built ${c.length}, or names them differently; the bodies are imported without it.`);
  } catch (u) {
    s.push(`The product structure was not kept: ${u instanceof Error ? u.message : String(u)}.`);
  }
  return { bodies: c, notes: s, structure: l };
}
var Gb = (e) => (e instanceof Error ? e.message : String(e)).replace(/^fromBrep: /, "");
function Vb(e) {
  return String.fromCharCode(...e.subarray(0, 512)).includes("CASCADE Topology");
}
function ou(e, t, n) {
  const o = [];
  let s;
  e.setWarningHandler((c) => {
    o.push(String(c).replace(/^fromBrep: /, ""));
  });
  try {
    s = e.fromBrep(t, { strict: !0, check: !0, heal: n });
  } finally {
    e.setWarningHandler(Nl);
  }
  const r = Array.isArray(s) ? [...s] : [s], i = r.filter((c) => c instanceof e.Part);
  r.filter((c) => !(c instanceof e.Part)).forEach((c) => c?.dispose?.());
  const a = i.filter((c) => q("isValid", () => c.isValid()) && q("volume", () => c.volume) > 0).length;
  return { parts: i, valid: a, shells: r.length - i.length, notes: o };
}
function Xb(e, t) {
  const n = Gb(t);
  return t instanceof e.KernelError ? new B("kernel-failure", `SMLib fromBrep failed: ${n}`, { cause: t }) : t instanceof e.ModelingError ? new B("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : /holds no solid, shell or face/.test(n) ? new B("unsupported", "The .brep file holds no faces (only wires, edges or points).", { cause: t }) : /has no "CASCADE Topology" banner/.test(n) ? new B("invalid-input", 'This is not a .brep file: it has no "CASCADE Topology" banner.', { cause: t }) : /the shape is broken/.test(n) ? new B("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : new B("invalid-input", `The .brep file is malformed: ${n}`, { cause: t });
}
function Hb(e, t, n) {
  typeof t != "string" && !(t instanceof Uint8Array) && V(".brep input must be text or bytes (a Uint8Array)."), t.length || V("The .brep file is empty.");
  let o = t;
  try {
    typeof t == "string" ? o = xf(t) : Vb(t) && (o = xf(hd(t)));
  } catch (f) {
    throw f instanceof Mo ? new B("invalid-input", `The .brep file is malformed: ${f.message}.`, { cause: f }) : f;
  }
  const s = (f) => f.forEach((h) => h.dispose());
  let r, i;
  try {
    r = ou(e, o, !1);
  } catch (f) {
    i = Xb(e, f);
  }
  if (i ? /cannot be read exactly: the shape is broken/.test(i.message) : r.shells > 0 || r.valid < r.parts.length) {
    let f;
    try {
      f = ou(e, o, !0);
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
  return { bodies: c.map((f) => ({ solid: Mn(f) })), sheets: l, notes: u };
}
function Kb(e, t) {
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
var Ha = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17).replace("e", "E"), Wb = (e) => `'${e.replace(/'/g, "''")}'`;
function qb(e, t, n) {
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
      const y = p.rotation, w = p.translation, M = h(`CARTESIAN_POINT('',(${w.map(Ha).join(",")}))`), x = h(`DIRECTION('',(${[y[0][2], y[1][2], y[2][2]].map(Ha).join(",")}))`), $ = h(`DIRECTION('',(${[y[0][0], y[1][0], y[2][0]].map(Ha).join(",")}))`);
      s[g] = s[g].replace(/=AXIS2_PLACEMENT_3D\(.*\);$/, `=AXIS2_PLACEMENT_3D('',#${M},#${x},#${$});`);
    }
    d.name !== void 0 && (s[u[m]] = s[u[m]].replace(/^(#\d+=NEXT_ASSEMBLY_USAGE_OCCURRENCE\('[^']*',)'(?:[^']|'')*'/, (b, g) => g + Wb(d.name)));
  }), s.splice(c, 0, ...f), s.join(`
`);
}
function Yb(e, t, n, o, s) {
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
    const d = v0(c(h), c(f));
    d ? (o[f].instanceOf = h, o[f].placement = d) : l++;
  }), l && s.push(`${l} occurrences of repeated parts are not placed copies of their first occurrence on the geometry (mirrored, or read differently); they are imported as bodies of their own.`);
}
var su = 1e3;
function ru(e, t) {
  if (e !== void 0)
    return (typeof e != "string" || !e.length || e.length > su || [...e].some((n) => n.charCodeAt(0) < 32 || n.charCodeAt(0) === 127)) && V(`${t} must be a non-empty string of at most ${su} characters without control characters.`), e;
}
function Zb(e, t, n) {
  (!n || typeof n != "object") && V("exportStep options must be an object.");
  const o = ru(n.product, "The STEP product name");
  if (!Array.isArray(t)) {
    const i = me(t);
    return q("toStep", () => e.toStep(i, o === void 0 ? {} : { name: o }));
  }
  const s = t;
  s.length || V("exportStep needs at least one body.");
  const r = s.map((i, a) => {
    (!i || typeof i != "object") && V(`exportStep body ${a + 1} must be { solid, name?, color? }.`);
    const c = me(i.solid), l = ru(i.name, `The name of STEP body ${a + 1}`), u = i.color;
    u !== void 0 && (!Array.isArray(u) || u.length !== 3 || u.some((h) => typeof h != "number" || !(h >= 0 && h <= 1))) && V(`The colour of STEP body ${a + 1} must be [r, g, b] with each from 0 to 1.`);
    const f = i.placement === void 0 ? void 0 : Kb(i.placement, a);
    return { part: c, name: l, color: u, placement: f, solid: i.solid };
  });
  return r.some((i) => i.placement !== void 0) ? qb(e, r, o) : q("toStep", () => e.scope(() => {
    const i = r.map(({ part: c, name: l, color: u }) => {
      let f = l === void 0 ? c : c.named(l);
      return u !== void 0 && (f = f.colored([u[0], u[1], u[2]])), f;
    }), a = o ?? (r.length === 1 ? r[0].name : void 0);
    return e.toStep(i, a === void 0 ? {} : { name: a });
  }));
}
function Jb({ sm: e, solid: t }) {
  return {
    tessellate: (n, o = {}) => {
      const { tolerance: s, angle: r } = Tc(o);
      return q("mesh", () => e.scope(() => {
        const i = me(n).mesh(s, r), a = Float64Array.from(i.vertices), c = Uint32Array.from(i.triangles);
        return { positions: a, normals: zh(a, c), indices: c };
      }));
    },
    exportStl: (n, o = {}) => {
      const { tolerance: s, angle: r } = Tc(o);
      return q("toStl", () => e.toStl(me(n), { tolerance: s, angle: r }));
    },
    exportStep: (n, o = {}) => Zb(e, n, o),
    importStep: (n) => ((typeof n != "string" || !n.length) && V("STEP input must be non-empty text."), q("fromStep", () => {
      const o = e.fromStep(n);
      if (Array.isArray(o) && o.length && o.every((s) => s instanceof e.Part)) {
        const s = o;
        return t("fromStep", s.length === 1 ? s[0] : e.fuse(s[0], ...s.slice(1)));
      }
      return t("fromStep", o);
    })),
    importStepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? nu;
      return (!Number.isInteger(s) || s < 1) && V("maxBodies must be a positive whole number."), jb(e, n, s);
    },
    importBrepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? nu;
      return (!Number.isInteger(s) || s < 1) && V("maxBodies must be a positive whole number."), Hb(e, n, s);
    }
  };
}
async function Qb(e = {}) {
  const t = await Ib(e);
  e.guardSeconds !== void 0 && (e.guardSeconds >= 0 || V("guardSeconds must be 0 or more."), t.setGuardSeconds(e.guardSeconds)), t.setWarningHandler(Nl);
  const n = S0(t);
  return {
    name: "@classcad/smlibwasm",
    version: t.version,
    licence: Eb,
    profile: Cg(t),
    ...Pb(n),
    ...Ob(n),
    ...Fb(n),
    ...Rb(n),
    sheet: db(n, Tc),
    sheetMetal: xb(n),
    ...Db(n),
    ...Jb(n),
    memory: () => {
      const o = t.memoryUsage();
      return { used: o.used, heap: o.heap, handles: o.handles };
    },
    scope: (o) => t.scope(o),
    setGuardSeconds: (o) => (Number(o) >= 0 || V("The guard must be 0 or more seconds."), t.setGuardSeconds(o)),
    guardSeconds: () => t.GUARD_SECONDS,
    ...Ac !== void 0 ? { maxMemoryBytes: Ac } : {}
  };
}
const dd = "@crispcad/exact-kernel", md = "0.1.25", pd = "smlib", gd = Object.freeze({ id: pd, package: dd, version: md }), Ai = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ri = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function iu(e, t, n) {
  const o = n * Math.PI / 180, s = Math.cos(o), r = Math.sin(o), i = Ai(t, e) * (1 - s), a = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]];
  return [0, 1, 2].map((c) => e[c] * s + a[c] * r + t[c] * i);
}
function ey(e, t, n) {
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
const go = (e) => new B("kernel-failure", e);
function ty(e, t, n, { shift: o, turn: s }) {
  if (!s && !o.some((_) => _))
    return t;
  const r = new Set(n), i = e.topology(t).faces.map((_) => _.name), a = () => go(T("These faces cannot be moved: choose all faces of one hole, pocket or boss, also its rounded edges.")), c = e.nameFaces(t, i.map((_, C) => `${r.has(C) ? "m" : "b"}${C}`)), l = (_) => e.nameFaces(_, e.topology(_).faces.map((C) => {
    const P = /^[mb](\d+)$/.exec(C.name ?? "");
    return P ? i[Number(P[1])] ?? "" : "";
  })), u = ey(e, c, [...r]);
  if (!u)
    throw a();
  let f = u;
  const h = e.volume(t), d = e.volume(f), m = d > h;
  if (!e.isValid(f) || Math.abs(d - h) < 1e-9 * Math.max(1, h))
    throw a();
  let p = m ? e.subtract(f, c) : e.subtract(c, f);
  if (!e.isValid(p) || Math.abs(e.volume(p) - Math.abs(d - h)) > 1e-6 * Math.max(1, h))
    throw a();
  const b = e.bbox(p), g = b.min.map((_, C) => (_ + b.max[C]) / 2), y = s?.through ?? g, w = (_) => {
    const C = s ? iu(ri(_, y), s.axis, s.angle) : ri(_, y);
    return [C[0] + y[0] + o[0], C[1] + y[1] + o[1], C[2] + y[2] + o[2]];
  }, M = (_) => s ? iu(_, s.axis, s.angle) : _, x = Math.hypot(...ri(b.max, b.min)), $ = (_) => !/^m/.test(_.name ?? ""), E = (_, C) => _.edges.filter((P) => P.faces.includes(C)).flatMap((P) => P.points), v = (_, C) => {
    try {
      p = e.offsetFaces(p, { faceIndices: _ }, C);
    } catch {
      const P = e.topology(p), k = P.edges.some((F) => F.faces.some((O) => _.includes(O)) && F.faces.some((O) => ["torus", "revolution", "sphere", "bspline", "other"].includes(P.faces[O].surface)));
      throw go(k ? T("With a rounded foot or rim it can only move along the face it stands on. Take the rounding off first and add it again afterwards.") : T("It cannot be made long enough to reach the body in its new place."));
    }
  };
  {
    const _ = e.topology(p), C = _.faces.filter((k) => $(k) && k.surface !== "plane").map((k) => k.index), P = Math.max(0, ...C.flatMap((k) => E(_, k)).map((k) => Math.hypot(...ri(w(k), k))));
    P > 1e-7 && v(C, P);
  }
  const A = new Map(e.topology(p).faces.filter((_) => $(_) && _.surface === "plane").map((_) => [_.name, Ai(_.normal, _.point)]));
  for (let _ = 0; ; _++) {
    const C = e.topology(p), P = C.faces.flatMap((F) => {
      if (!$(F) || F.surface !== "plane")
        return [];
      const O = A.get(F.name) - Math.min(...E(C, F.index).map((R) => Ai(F.normal, w(R))));
      return O > 1e-7 * Math.max(1, x) ? [{ face: F, by: O }] : [];
    })[0];
    if (!P)
      break;
    const k = Ai(P.face.normal, M(P.face.normal));
    if (k < 0.05 || _ >= 64)
      throw go(T("Turned this far it no longer meets the face it stands on. Turn it by less."));
    v([P.face.index], P.by / k + Math.max(0.01, 0.01 * x));
  }
  const S = "closing-face";
  p = e.nameFaces(p, e.topology(p).faces.map((_) => $(_) ? S : i[Number(_.name.slice(1))] ?? "")), f = l(f), s && (p = e.rotate(p, s.axis, s.angle, y)), o.some((_) => _) && (p = e.translate(p, o));
  const I = m ? e.subtract(f, p) : e.union(f, p), N = e.volume(I);
  if (m && d - N < 1e-9 * Math.max(1, d))
    throw go(T("In its new place it no longer touches the body."));
  if (!m && e.solidCount(I) > e.solidCount(f))
    throw go(T("In its new place it no longer touches the body."));
  if (m && e.solidCount(I) > e.solidCount(t))
    throw go(T("In its new place it would cut the body into pieces."));
  if (m && e.topology(I).faces.some((_) => _.name === S))
    throw go(T("It cannot be made long enough to reach the body in its new place."));
  if (!e.isValid(I))
    throw go(T("The exact kernel could not put it together again in its new place."));
  return m ? I : e.nameFaces(I, e.topology(I).faces.map((_) => _.name === S ? "" : _.name));
}
const Jn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], nr = (e) => new B("kernel-failure", e);
function ny(e, t, n, o, s, r) {
  const i = [n[1], -n[0], 0], a = Math.hypot(...i), c = Math.atan2(a, n[2]) * 180 / Math.PI, l = a > 1e-12 ? i.map((g) => g / a) : [1, 0, 0];
  let u = c > 1e-9 ? e.rotate(t, l, c) : t;
  const f = e.bbox(u), h = f.max[2] - f.min[2], { faces: d } = e.topology(u);
  if (!d.some((g) => g.name === `f${r}`) || Math.abs(f.max[2] - o) > 1e-6 * Math.max(1, Math.abs(o)) || d.some((g) => g.surface === "plane" ? Math.abs(g.normal[2]) > 1e-9 && Math.abs(g.normal[2]) < 1 - 1e-9 : g.surface !== "cylinder"))
    return;
  const m = e.box([4 * (f.max[0] - f.min[0]) + 1, 4 * (f.max[1] - f.min[1]) + 1, h / 2]), p = e.bbox(m), b = e.intersect(u, e.translate(m, [0, 1].map((g) => (f.min[g] + f.max[g] - p.min[g] - p.max[g]) / 2).concat(f.min[2] - p.min[2])));
  if (!(Math.abs(e.volume(b) * 2 - e.volume(u)) > 1e-7 * e.volume(u)))
    return u = e.translate(u, [0, 0, -f.min[2]]), u = e.scale(u, [1, 1, (h + s) / h]), u = e.translate(u, [0, 0, f.min[2]]), c > 1e-9 ? e.rotate(u, l, -c) : u;
}
function au(e, t, n, o, s = 0) {
  const r = e.topology(t), i = r.faces[n], a = Math.hypot(...o.normal);
  if (i.surface !== "plane")
    throw nr(T("Only a flat face can be laid on another one."));
  const c = i.normal, l = Math.sign(Jn(o.normal, c)) || 1, u = o.normal.map((O) => O / a * l), f = Jn(u, c);
  if (f < 0.05)
    throw nr(T("The two faces stand too steeply to each other: the face would never reach the other plane."));
  const h = Jn(u, o.origin) + s, d = r.edges.filter((O) => O.faces.includes(n)).flatMap((O) => O.points).map((O) => (h - Jn(u, O)) / f), m = Math.max(...d), p = Math.min(...d), b = e.bbox(t), g = Math.hypot(...b.max.map((O, R) => O - b.min[R])), y = 1e-7 * Math.max(1, g);
  if (m < y && p > -y)
    return t;
  const w = e.nameFaces(t, r.faces.map((O, R) => `f${R}`)), M = (O) => e.nameFaces(O, e.topology(O).faces.map((R) => {
    const D = /^f(\d+)$/.exec(R.name ?? "");
    return D ? r.faces[Number(D[1])].name ?? "" : "";
  })), x = (O) => {
    if (Math.abs(O) < y)
      return w;
    try {
      const R = e.offsetFaces(w, { faceIndices: [n] }, O);
      if (e.isValid(R) && e.solidCount(R) === e.solidCount(t) && e.topology(R).faces.some((D) => D.name === `f${n}` && Math.abs(Jn(D.normal, D.point) - Jn(c, i.point) - O) < 1e-5 * Math.max(1, g)))
        return R;
    } catch {
    }
    throw nr(O > 0 ? T("The face cannot grow that far: a neighbouring face ends before it.") : T("The face cannot go in that far: it would swallow a neighbouring face."));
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
      A = ny(e, e.subtract(w, O ? x(-O * Math.min(1, 0.1 * g)) : E), c, Jn(c, i.point), Math.max(0, m) + $, n);
    } catch {
    }
  }
  if (!A)
    throw nr(T("The face cannot grow that far: a neighbouring face ends before it."));
  const S = 4 * (g + Math.abs(m) + $), I = b.min.map((O, R) => (O + b.max[R]) / 2), N = h - Jn(u, I), _ = [-u[1], u[0], 0], C = Math.hypot(..._);
  let P = e.box([S, S, S]);
  const k = e.bbox(P);
  P = e.translate(P, [-(k.min[0] + k.max[0]) / 2, -(k.min[1] + k.max[1]) / 2, -k.min[2]]), C > 1e-12 ? P = e.rotate(P, _.map((O) => O / C), Math.atan2(C, u[2]) * 180 / Math.PI) : u[2] < 0 && (P = e.rotate(P, [1, 0, 0], 180)), P = e.translate(P, I.map((O, R) => O + u[R] * N)), P = e.nameFaces(P, e.topology(P).faces.map((O) => Jn(O.normal, u) < -0.999 ? `f${n}` : ""));
  const F = v ? e.subtract(v, e.intersect(A, P)) : e.union(p < -y ? E : w, e.subtract(A, P));
  if (!e.isValid(F) || e.solidCount(F) !== e.solidCount(t))
    throw nr(T("The exact kernel could not close the body at the other plane."));
  return M(F);
}
const oy = 1e-6, bd = (e, t) => e ? t && t.d < e.d - oy ? t : e : t, sy = (e, t) => e && { d: e.d, id: t + e.id, ...e.corner ? { corner: t + e.corner } : {} };
function kl(e, t, n) {
  const o = n[0] - t[0], s = n[1] - t[1], r = o * o + s * s, i = r ? ((e[0] - t[0]) * o + (e[1] - t[1]) * s) / r : 0, a = Math.max(0, Math.min(1, i));
  return { d: Math.hypot(e[0] - t[0] - a * o, e[1] - t[1] - a * s), corner: a !== i || a === 0 || a === 1 };
}
function yd(e, t, n, o) {
  const [s, r] = t, i = n[0] - s, a = n[1] - r, c = o[0] - s, l = o[1] - r, u = 2 * (i * l - a * c);
  if (Math.abs(u) < 1e-12)
    return kl(e, t, o);
  const f = s + (l * (i * i + a * a) - a * (c * c + l * l)) / u, h = r + (i * (c * c + l * l) - c * (i * i + a * a)) / u, d = Math.hypot(s - f, r - h), m = (w) => Math.atan2(w[1] - h, w[0] - f), p = (w) => (w % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), b = m(t), g = p(m(n) - b) < p(m(o) - b), y = (w) => p(g ? m(w) - b : b - m(w));
  return y(e) <= y(o) ? { d: Math.abs(Math.hypot(e[0] - f, e[1] - h) - d), corner: !1 } : { d: Math.min(Math.hypot(e[0] - t[0], e[1] - t[1]), Math.hypot(e[0] - o[0], e[1] - o[1])), corner: !0 };
}
const So = (e, t = "", n) => (o) => {
  let s;
  const r = e.length;
  for (let i = 0; i < r; i++) {
    const a = e[i], c = e[(i + 1) % r], l = n?.[i] ?? 0, { d: u, corner: f } = l ? yd(o, a, jr(e[i], e[(i + 1) % r], l), c) : kl(o, a, c), h = Math.hypot(o[0] - a[0], o[1] - a[1]) <= Math.hypot(o[0] - c[0], o[1] - c[1]) ? i : (i + 1) % r;
    s = bd(s, { d: u, id: `${t}${i}.${r}`, ...f ? { corner: `${t}${h}.${r}` } : {} });
  }
  return s;
}, Ti = (e, t, n) => (o) => ({ d: Math.abs(Math.hypot(o[0] - e, o[1] - t) - n), id: "c" }), yr = (e) => (t, n) => e.reduce((o, { source: s, prefix: r }) => bd(o, sy(s(t, n), r)), void 0);
function Os(e, t) {
  const n = e.profile, o = t;
  switch (n.kind) {
    case "rectangle": {
      const s = o(n.width) / 2, r = o(n.depth) / 2;
      return So([[-s, -r], [s, -r], [s, r], [-s, r]], "s");
    }
    case "circle":
      return Ti(n.center?.[0] ?? 0, n.center?.[1] ?? 0, o(n.radius));
    case "outline":
      return So(n.points, "s", n.bulges);
    case "region":
      return yr(n.loops.map((s, r) => ({ prefix: `l${r}.${n.loops.length}.`, source: s.kind === "circle" ? Ti(o(s.center[0]), o(s.center[1]), o(s.radius)) : So(s.points, "s", s.bulges) })));
    // A side is named after the curve that made it: what else is drawn does not rename it.
    case "drawing":
      return yr(n.curves.filter((s) => !s.construction).map((s) => ({ prefix: `k${s.id}.`, source: s.kind === "circle" ? Ti(n.points[s.center][0], n.points[s.center][1], s.radius) : ry(n.points[s.from], n.points[s.to], s.kind === "arc" ? s.bulge : 0) })));
    default:
      return () => {
      };
  }
}
const ry = (e, t, n) => (o) => ({ d: (n ? yd(o, e, jr([e[0], e[1]], [t[0], t[1]], n), t) : kl(o, e, t)).d, id: "s" }), Md = (e) => So(e, "s"), iy = (e, t) => (n, o) => e([n[0] - t, n[1]], o && [[o[0][0] - t, o[0][1]], [o[1][0] - t, o[1][1]]]);
function ts(e, t) {
  const n = (o, s, r) => {
    const i = ts(o, t);
    return (a, c) => {
      const l = i(s(a), c && [s(c[0]), s(c[1])]);
      return l && { ...l, d: l.d * r };
    };
  };
  switch (e.kind) {
    case "polygon":
      return e.arcs ? So(e.arcs.points, "s", e.arcs.bulges) : e.contours.length === 1 ? So(e.contours[0], "s") : yr(e.contours.map((o, s) => ({ prefix: "", source: So(o, `s${s}.`) })));
    case "circle":
      return Ti(0, 0, e.radius);
    case "rectangle": {
      const [o, s] = e.size, r = e.center ? -o / 2 : 0, i = e.center ? -s / 2 : 0;
      return So([[r, i], [r + o, i], [r + o, i + s], [r, i + s]], "s");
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
      return yr(e.profiles.map((o, s) => ({ prefix: `p${s}.`, source: ts(o, t) })));
    case "offset": {
      const o = ts(e.profile, t), s = Math.abs(e.distance);
      return (r) => {
        const i = o(r);
        return i && { d: Math.abs(i.d - s), id: i.corner ? `v.${i.corner}` : `o.${i.id}` };
      };
    }
    case "hull": {
      const o = yr(e.profiles.map((s, r) => ({ prefix: `p${r}.`, source: ts(s, t) })));
      return (s, r) => {
        const i = o(s);
        if (i && i.d < 1e-5 || !r)
          return i;
        const a = t(e), [c, l] = r, u = a && [(a.min[0] + a.max[0]) / 2, (a.min[1] + a.max[1]) / 2], f = r.map((h) => {
          const d = o(h);
          return d?.corner ?? d?.id ?? "";
        });
        return u && (l[0] - c[0]) * (u[1] - c[1]) - (l[1] - c[1]) * (u[0] - c[0]) < 0 && f.reverse(), { d: 0, id: `h${Ws(f.join("+")).slice(0, 8)}` };
      };
    }
    default:
      return () => {
      };
  }
}
const ns = (e, t) => e.localeCompare(t, "en", { numeric: !0 }), Ji = (e) => e.length === 2 ? e[0].map((t, n) => (t + e[1][n]) / 2) : e[Math.floor(e.length / 2)], $s = (e) => Math.round(e * 1e5) / 1e5 + 0;
function qn(e, t, n, o, s = "") {
  const r = n.faces.map(o), i = va(n), a = n.faces.map((c, l) => l).filter((c) => !r[c]).sort((c, l) => Ic(i[c], i[l]) || n.faces[c].area - n.faces[l].area);
  return a.forEach((c, l) => {
    r[c] = `w${l}.${a.length}`;
  }), e.nameFaces(t, r.map((c) => s + c));
}
const Ic = (e, t) => $s(e[0]) - $s(t[0]) || $s(e[1]) - $s(t[1]) || $s(e[2]) - $s(t[2]);
function va(e) {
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
function _o(e, t, n, o = "") {
  const s = e.topology(t), r = s.edges.reduce((c, l) => l.points.reduce((u, f) => Math.max(u, Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2])), c), 1), i = (c) => Math.abs(c[2]) < 1e-7 * r, a = s.faces.map(() => []);
  for (const c of s.edges) {
    if (!c.points.every(i))
      continue;
    const l = Ji(c.points), u = c.points[0], f = c.points.at(-1), h = n([l[0], l[1]], [[u[0], u[1]], [f[0], f[1]]]);
    if (h && h.d < 1e-4 * r)
      for (const d of c.faces)
        a[d].push(h.id);
  }
  return qn(e, t, s, (c) => c.surface === "plane" && Math.abs(c.normal[2]) > 1 - 1e-9 ? i(c.point) ? "b" : "t" : [...new Set(a[c.index])].sort(ns)[0], o);
}
function ay(e, t, n, o, s = "") {
  const r = e.topology(t), i = r.edges.reduce((l, u) => u.points.reduce((f, h) => {
    const d = n(h);
    return Math.max(f, Math.abs(d[0]), Math.abs(d[1]));
  }, l), 1), a = r.faces.map(() => []);
  for (const l of r.edges) {
    const u = o(n(Ji(l.points))), f = n(l.points[0]), h = n(l.points.at(-1));
    if (!(!l.closed && Math.hypot(f[0] - h[0], f[1] - h[1]) < 1e-6 * i))
      for (const m of l.faces)
        a[m].push(u && u.d < 2e-4 * i ? u.id : "");
  }
  const c = r.faces.map((l) => {
    const u = o(n(l.point));
    return u && u.d < 2e-4 * i ? u.id : void 0;
  });
  return qn(e, t, r, (l) => c[l.index] && a[l.index].every(Boolean) ? [...new Set(a[l.index])].sort(ns)[0] : void 0, s);
}
function Pc(e, t, n, o, s = "") {
  const r = e.topology(t), i = o ? -1 : 1;
  return qn(e, t, r, (a) => {
    const [c, l, u] = a.point;
    return a.surface === "plane" && Math.abs(a.normal[2]) < 1e-9 && Math.abs(c * a.normal[0] + l * a.normal[1]) < 1e-6 * Math.max(1, Math.hypot(c, l)) ? Math.abs(l) < 1e-6 * Math.max(1, Math.abs(c)) && c * i > 0 ? "b" : "t" : n([i * Math.hypot(c, l), u])?.id;
  }, s);
}
const wd = (e, t, n = "") => {
  const { faces: o } = e.topology(t);
  return e.nameFaces(t, o.map((s) => `${n}${s.index}.${o.length}`));
}, Nc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], ms = (e, t) => e.map((n, o) => n - t[o]), Kt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function cy(e, t, n, o, s = "") {
  const r = e.topology(t), i = n.reduce((f, h) => Math.max(f, ...h.map(Math.abs)), 1), a = 1e-6 * i, c = o.map((f) => {
    let h = [0, 0, 0];
    for (let m = 0; m < f.length; m++) {
      const p = n[f[m]], b = n[f[(m + 1) % f.length]], g = Nc(p, b);
      h = h.map((y, w) => y + g[w]);
    }
    const d = Math.hypot(...h) || 1;
    return { normal: h.map((m) => m / d), offset: Kt(h.map((m) => m / d), n[f[0]]) };
  }), l = o.map((f, h) => h), u = (f) => l[f] === f ? f : l[f] = u(l[f]);
  if (r.faces.length !== o.length) {
    const f = /* @__PURE__ */ new Map();
    o.forEach((h, d) => h.forEach((m, p) => {
      const b = h[(p + 1) % h.length], g = m < b ? `${m},${b}` : `${b},${m}`, y = f.get(g);
      if (y === void 0)
        f.set(g, d);
      else if (Kt(c[d].normal, c[y].normal) > 1 - 1e-9 && Math.abs(c[d].offset - c[y].offset) < a) {
        const [w, M] = [u(d), u(y)].sort((x, $) => x - $);
        l[M] = w;
      }
    }));
  }
  return qn(e, t, r, (f) => {
    let h = -1, d = 1 / 0;
    return o.forEach((m, p) => {
      const { normal: b, offset: g } = c[p];
      if (Kt(b, f.normal) < 1 - 1e-6 || Math.abs(Kt(b, f.point) - g) > a)
        return;
      let y = 0;
      for (let w = 0; w < m.length; w++) {
        const M = n[m[w]], x = n[m[(w + 1) % m.length]], $ = ms(x, M);
        y = Math.max(y, -Kt(Nc($, ms(f.point, M)), b) / (Math.hypot(...$) || 1));
      }
      y < d - a && (d = y, h = p);
    }), h < 0 ? void 0 : `p${u(h)}.${o.length}`;
  }, s);
}
function ly(e, t, n, o = "") {
  const s = n.reduce((r, i) => Math.max(r, ...i.map(Math.abs)), 1);
  return qn(e, t, e.topology(t), (r) => {
    const i = n.flatMap((a, c) => Math.abs(Kt(ms(a, r.point), r.normal)) < 1e-6 * s ? [c] : []);
    return i.length > 2 ? `h${Ws(i.join()).slice(0, 8)}` : void 0;
  }, o);
}
function cu(e, t, n, o = "") {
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
  return qn(e, t, s, (l) => {
    const u = l.point[2];
    return l.surface === "plane" && Math.abs(l.normal[2]) > 1 - 1e-9 ? Math.abs(u - c) < 1e-5 * r ? "b" : "t" : [...new Set(a[l.index])].sort(ns)[0];
  }, o);
}
function fy(e, t, n, o = "", s) {
  var u;
  const r = e.topology(t), i = r.edges.reduce((f, h) => h.points.reduce((d, m) => Math.max(d, ...m.map(Math.abs)), f), 1), a = r.faces.map(() => []), c = ({ origin: f, u: h, v: d, n: m }, p) => {
    const b = ms(p, f);
    return [Kt(b, h), Kt(b, d), Kt(b, m)];
  };
  n.forEach(({ frame: f, source: h }, d) => {
    for (const m of r.edges) {
      const p = m.points.map((M) => c(f, M));
      if (!p.every((M) => Math.abs(M[2]) < 1e-6 * i))
        continue;
      const b = Ji(p), g = p[0], y = p.at(-1), w = h([b[0], b[1]], [[g[0], g[1]], [y[0], y[1]]]);
      if (w && w.d < 1e-4 * i)
        for (const M of m.faces)
          a[M].push(d ? `r${d}.${w.id}` : w.id);
    }
  });
  const l = (f, h) => f.surface === "plane" && Math.abs(Kt(f.normal, n[h].frame.n)) > 1 - 1e-9 && Math.abs(c(n[h].frame, f.point)[2]) < 1e-6 * i;
  if (s === "smooth") {
    const { frame: f, source: h } = n[0], d = e.nameFaces(t, r.faces.map((b, g) => `f${g}`)), m = r.faces.map(() => {
    }), p = e.topology(e.splitByPlane(d, [...f.n], Kt(f.origin, f.n))[0]);
    for (const b of p.edges) {
      const g = b.points.map(($) => c(f, $));
      if (!g.every(($) => Math.abs($[2]) < 1e-5 * i))
        continue;
      const y = Ji(g), w = g[0], M = g.at(-1), x = h([y[0], y[1]], [[w[0], w[1]], [M[0], M[1]]]);
      if (x && x.d < 1e-4 * i)
        for (const $ of b.faces) {
          const E = /^f(\d+)$/.exec(p.faces[$].name ?? "");
          E && (m[u = Number(E[1])] ?? (m[u] = x.id));
        }
    }
    return qn(e, t, r, (b) => m[b.index], o);
  }
  if (s) {
    const f = n.length, h = va(r), d = (p) => n[p % f].middle ?? n[p % f].frame.origin, m = n.map((p, b) => {
      const g = d(b), y = d(b + 1);
      return [0, 1, 2].map((w) => (g[w] + y[w]) / 2);
    });
    return qn(e, t, r, (p) => {
      const b = m.map((w) => Math.hypot(...ms(h[p.index], w))), g = b.indexOf(Math.min(...b));
      return a[p.index].filter((w) => g ? w.startsWith(`r${g}.`) : !/^r\d/.test(w)).sort(ns)[0] ?? a[p.index].sort(ns)[0];
    }, o);
  }
  return qn(e, t, r, (f) => l(f, 0) ? "b" : l(f, n.length - 1) ? "t" : a[f.index].filter((h) => !/^r\d/.test(h)).sort(ns)[0] ?? a[f.index].sort(ns)[0], o);
}
function uy(e, t, n = "") {
  const o = e.topology(t), { min: s, max: r } = e.bbox(t), i = va(o);
  return qn(e, t, o, (a) => "n" + [0, 1, 2].map((c) => {
    const l = (i[a.index][c] - (s[c] + r[c]) / 2) / ((r[c] - s[c]) / 2);
    return l > 0.2 ? "p" : l < -0.2 ? "m" : "o";
  }).join(""), n);
}
const _l = (e) => e.kind === "hull" ? [] : "shapes" in e ? e.shapes : "shape" in e ? [e.shape] : [];
function xd(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), o = (s, r, i) => {
    const a = _l(s), c = `${r}>${Ap(s, !a.length) ?? s.kind}`;
    if (a.length)
      return a.forEach((f, h) => o(f, c, `${i}/${h}`));
    const l = Ws(c).slice(0, 10), u = t.get(l);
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
function hy(e, t, n, o, s, r) {
  const i = e.topology(t), a = i.faces.filter((f) => !f.name);
  if (!a.length || a.length > 2e3)
    return t;
  const c = i.faces.map(() => null);
  if (s === "shell") {
    const f = e.topology(n).faces.filter((p) => Hn(p.name)), h = 1e-5 * Math.max(1, r), d = (p, b) => Math.abs(Kt(p, b)) / (Math.hypot(...p) * Math.hypot(...b) || 1) > 1 - 1e-9, m = (p, b) => {
      if (p.surface !== b.surface)
        return !1;
      if (p.surface === "plane")
        return Kt(p.normal, b.normal) < -1 + 1e-9 && Math.abs(Math.abs(Kt(ms(b.point, p.point), p.normal)) - r) < h;
      if (!p.axis || !b.axis || p.radius === void 0 || b.radius === void 0 || Math.abs(Math.abs(p.radius - b.radius) - r) > h)
        return !1;
      const g = ms(b.axis.origin, p.axis.origin);
      return p.surface === "cylinder" ? d(p.axis.direction, b.axis.direction) && Math.hypot(...Nc(g, p.axis.direction)) < h * Math.hypot(...p.axis.direction) : (p.surface === "sphere" || p.surface === "torus" && d(p.axis.direction, b.axis.direction)) && Math.hypot(...g) < h;
    };
    for (const p of a) {
      const b = f.filter((g) => m(g, p));
      b.length === 1 && (c[p.index] = zi(o, "along", [b[0].name]));
    }
  } else {
    const f = i.faces.map(() => /* @__PURE__ */ new Set());
    for (const h of i.edges)
      if (h.faces.length === 2) {
        const [d, m] = h.faces;
        for (const [p, b] of [[d, m], [m, d]]) {
          const g = i.faces[b].name;
          Hn(g) && f[p].add(g);
        }
      }
    for (const h of a)
      f[h.index].size > 1 && (c[h.index] = zi(o, "between", [...f[h.index]]));
  }
  const l = /* @__PURE__ */ new Map();
  for (const f of c)
    f && l.set(f, (l.get(f) ?? 0) + 1);
  const u = c.map((f) => f && l.get(f) === 1 && f.length <= gl && Hn(f) ? f : null);
  return u.some(Boolean) ? e.nameFaces(t, u) : t;
}
function Qi(e) {
  const t = va(e), n = e.faces.map((a, c) => c).filter((a) => !e.faces[a].name).sort((a, c) => Ic(t[a], t[c])), o = e.faces.map((a, c) => a.name ?? `w${n.indexOf(c)}.${n.length}`), s = /* @__PURE__ */ new Map();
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
    const c = a.map((u) => Ws([...i[u]].sort().join("&")).slice(0, 8)), l = /* @__PURE__ */ new Map();
    a.forEach((u, f) => {
      const h = l.get(c[f]);
      h ? h.push(u) : l.set(c[f], [u]);
    });
    for (const [u, f] of l)
      f.length === 1 ? r[f[0]] += `~${u}` : [...f].sort((h, d) => Ic(t[h], t[d]) || e.faces[h].area - e.faces[d].area).forEach((h, d) => {
        r[h] += `~${u}~w${d}.${f.length}`;
      });
  }
  return r;
}
function vd(e) {
  return !["extrude", "profile-extrude", "union", "intersect", "hull", "repeat", "rib"].includes(e.kind) && _l(e).every(vd);
}
const zn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], yn = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], kt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], _n = (e) => Math.hypot(e[0], e[1], e[2]), xo = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2] + e.t[n]), Bs = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2]), lu = (e, t) => ({ r: [0, 1, 2].map((n) => [0, 1, 2].map((o) => e.r[n][0] * t.r[0][o] + e.r[n][1] * t.r[1][o] + e.r[n][2] * t.r[2][o])), t: xo(e, t.t) }), fu = (e) => {
  const t = [0, 1, 2].map((o) => [0, 1, 2].map((s) => e.r[s][o])), n = [0, 1, 2].map((o) => -(t[o][0] * e.t[0] + t[o][1] * e.t[1] + t[o][2] * e.t[2]));
  return { r: t, t: n };
}, Ii = { r: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], t: [0, 0, 0] };
function dy(e) {
  const { o: t, u: n, v: o } = e.flat, { origin: s, u: r, v: i } = e.frame, a = [0, 1, 2].map((h) => r[h] * n[0] + i[h] * o[0]), c = [0, 1, 2].map((h) => r[h] * n[1] + i[h] * o[1]), l = yn(a, c), u = [0, 1, 2].map((h) => [a[h], c[h], l[h]]), f = Bs({ r: u }, [t[0], t[1], 0]);
  return { r: u, t: kt(s, f) };
}
function $d(e) {
  const t = e.r[0][0] + e.r[1][1] + e.r[2][2], n = Math.acos(Math.max(-1, Math.min(1, (t - 1) / 2)));
  if (n < 1e-9)
    return;
  let o = [e.r[2][1] - e.r[1][2], e.r[0][2] - e.r[2][0], e.r[1][0] - e.r[0][1]];
  _n(o) < 1e-9 && (o = [0, 1, 2].map((g) => [0, 1, 2].map((y) => e.r[y][g] + (y === g ? 1 : 0))).sort((g, y) => _n(y) - _n(g))[0]);
  const s = o.map((b) => b / _n(o)), r = zn(e.t, s), i = kt(e.t, s.map((b) => b * r)), a = Math.abs(s[0]) < 0.9 ? yn(s, [1, 0, 0]) : yn(s, [0, 1, 0]), c = a.map((b) => b / _n(a)), l = yn(s, c), u = kt(c, Bs(e, c)), f = kt(l, Bs(e, l)), h = zn(yn(u, f), s);
  if (Math.abs(h) < 1e-12)
    return;
  const d = zn(yn(i, f), s) / h, m = zn(yn(u, i), s) / h;
  return { c: [0, 1, 2].map((b) => c[b] * d + l[b] * m), w: s, angle: n };
}
function my(e, t) {
  if (t >= 1)
    return e;
  const n = $d(e);
  if (!n)
    return { r: Ii.r, t: e.t.map((g) => g * t) };
  const { c: o, w: s, angle: r } = n, i = zn(e.t, s), a = Math.abs(s[0]) < 0.9 ? yn(s, [1, 0, 0]) : yn(s, [0, 1, 0]), c = a.map((g) => g / _n(a)), l = r * t, u = Math.cos(l), f = Math.sin(l), h = [[0, -s[2], s[1]], [s[2], 0, -s[0]], [-s[1], s[0], 0]], d = [0, 1, 2].map((g) => [0, 1, 2].map((y) => (g === y ? u : 0) + f * h[g][y] + (1 - u) * s[g] * s[y])), p = (zn(yn(c, Bs(e, c)), s) >= 0 ? 1 : -1) > 0 ? d : [0, 1, 2].map((g) => [0, 1, 2].map((y) => (g === y ? u : 0) - f * h[g][y] + (1 - u) * s[g] * s[y])), b = kt(o, Bs({ r: p }, o)).map((g, y) => g + s[y] * i * t);
  return { r: p, t: b };
}
function uu(e, t) {
  const [n, o, s] = t, r = yn(kt(o, n), kt(s, n)), i = _n(r);
  if (i < 1e-12)
    return !1;
  const a = e.map((c) => zn(kt(c, n), r) / i);
  return [0, 1, 2].some((c) => {
    const l = (c + 1) % 3;
    if (!(a[c] > 1e-5 && a[l] < -1e-5 || a[c] < -1e-5 && a[l] > 1e-5))
      return !1;
    const u = a[c] / (a[c] - a[l]), f = [0, 1, 2].map((h) => e[c][h] + (e[l][h] - e[c][h]) * u);
    return [[n, o], [o, s], [s, n]].every(([h, d]) => zn(yn(kt(d, h), kt(f, h)), r) > -1e-9 * i);
  });
}
function hu(e, t, n, o) {
  const s = [];
  for (const i of e) {
    const a = (i[0][0] + i[1][0] + i[2][0]) / 3, c = (i[0][1] + i[1][1] + i[2][1]) / 3, l = (h) => [h[0] + (a - h[0]) * 1e-3, h[1] + (c - h[1]) * 1e-3, 0], u = i.map(l), f = u.map((h) => [h[0] + n[0] * t * 0.999, h[1] + n[1] * t * 0.999, h[2] + n[2] * t * 0.999]);
    s.push(u.map((h) => xo(o, h)), f.map((h) => xo(o, h)));
  }
  const r = s.map((i) => ({ min: [0, 1, 2].map((a) => Math.min(i[0][a], i[1][a], i[2][a])), max: [0, 1, 2].map((a) => Math.max(i[0][a], i[1][a], i[2][a])) }));
  return { faces: s, boxes: r, min: [0, 1, 2].map((i) => Math.min(...r.map((a) => a.min[i]))), max: [0, 1, 2].map((i) => Math.max(...r.map((a) => a.max[i]))) };
}
const Ka = (e, t) => [0, 1, 2].every((n) => e.min[n] <= t.max[n] && t.min[n] <= e.max[n]), du = (e, t) => Ka(e, t) && e.faces.some((n, o) => Ka(e.boxes[o], t) && t.faces.some((s, r) => Ka(e.boxes[o], t.boxes[r]) && (uu(n, s) || uu(s, n))));
function py(e, t, n, o = 2e4) {
  const s = e.map(dy), r = t.map((C) => C.from !== C.to && e[C.from] && e[C.to]), i = e.map(() => -1);
  t.forEach((C, P) => {
    r[P] && i[C.to] < 0 && C.to !== 0 && (i[C.to] = P);
  });
  const a = t.map((C, P) => r[P] ? lu(fu(s[C.from]), s[C.to]) : Ii), c = e.map((C, P) => {
    const k = Bs(fu(s[P]), C.frame.n.map((O) => -O)), F = _n(k) || 1;
    return k.map((O) => O / F);
  }), l = (C) => {
    const P = [];
    for (let k = C, F = 0; i[k] >= 0 && F < 1e3; F++)
      P.unshift(i[k]), k = t[i[k]].from;
    return P;
  }, u = e.map((C, P) => l(P)), f = (C, P, k, F = 1) => u[C].reduce((O, R) => lu(O, R === k ? my(a[R], F) : P.has(R) ? a[R] : Ii), Ii), h = (C, P) => t.some((k, F) => r[F] && (k.from === C && k.to === P || k.from === P && k.to === C)), d = e.flatMap((C) => C.triangles.flat()), m = d.length ? Math.hypot(Math.max(...d.map((C) => C[0])) - Math.min(...d.map((C) => C[0])), Math.max(...d.map((C) => C[1])) - Math.min(...d.map((C) => C[1]))) : 100, p = Math.max(m, 20), b = t.map((C, P) => {
    if (!r[P])
      return;
    const k = $d(a[P]);
    if (!k)
      return;
    const F = e[C.to].triangles.flat(), O = e[C.from].triangles.flat();
    if (!F.length || !O.length)
      return;
    let R = 1 / 0, D = -1 / 0, z = 0, L = 0, U = 0, j = 0;
    for (const ne of F) {
      const be = [ne[0], ne[1], 0], ue = zn(kt(be, k.c), k.w);
      ue < R && (R = ue), ue > D && (D = ue), z += ne[0], L += ne[1];
    }
    for (const ne of O)
      U += ne[0], j += ne[1];
    z /= F.length, L /= F.length, U /= O.length, j /= O.length;
    const X = Math.min(1, (D - R) * 0.1);
    if (D - R <= X * 2 + 1e-3)
      return;
    const K = (R + D) / 2, W = [k.c[0] + k.w[0] * K, k.c[1] + k.w[1] * K, k.c[2] + k.w[2] * K], oe = (ne) => {
      const be = kt(ne, W), ue = zn(be, k.w), Te = kt(be, k.w.map((fe) => fe * ue)), Be = _n(Te) || 1;
      return Te.map((fe) => fe / Be);
    }, ie = oe([U, j, 0]), G = oe(xo(a[P], [z, L, 0])), H = [ie[0] + G[0], ie[1] + G[1], ie[2] + G[2]], te = _n(H), Q = te > 1e-6 ? H.map((ne) => ne / te) : zn(kt(xo(a[P], [z, L, 0]), [z, L, 0]), c[C.from]) >= 0 ? c[C.from] : c[C.from].map((ne) => -ne), ae = Math.max(n * 2, 0.5), ge = (ne, be) => [k.c[0] + k.w[0] * ne + Q[0] * be, k.c[1] + k.w[1] * ne + Q[1] * be, k.c[2] + k.w[2] * ne + Q[2] * be], Ae = ge(R + X, ae), qe = ge(D - X, ae), Ge = ge(D - X, ae + p), ee = ge(R + X, ae + p);
    return [[Ae, qe, Ge], [Ae, Ge, ee]];
  }), g = (C) => {
    const P = C.map((k) => ({ min: [0, 1, 2].map((F) => Math.min(k[0][F], k[1][F], k[2][F])), max: [0, 1, 2].map((F) => Math.max(k[0][F], k[1][F], k[2][F])) }));
    return { faces: C, boxes: P, min: [0, 1, 2].map((k) => Math.min(...P.map((F) => F.min[k]))), max: [0, 1, 2].map((k) => Math.max(...P.map((F) => F.max[k]))) };
  };
  let y = 0;
  function w(C, P) {
    const k = e.map((R, D) => u[D].includes(C));
    let F = 0;
    e.forEach((R, D) => {
      if (!k[D])
        return;
      const z = f(D, P, C, 0), L = f(D, P, C, 1);
      for (const U of R.triangles)
        for (const j of U) {
          const X = [j[0], j[1], 0];
          F = Math.max(F, _n(kt(xo(L, X), xo(z, X))));
        }
    });
    const O = Math.max(4, Math.min(48, Math.ceil(F * 1.6 / Math.max(n, 1e-3))));
    for (let R = 1; R <= O; R++) {
      const D = R / O;
      y++;
      const z = e.map((L, U) => hu(L.triangles, n, c[U], f(U, P, C, D)));
      for (let L = 0; L < e.length; L++)
        if (k[L]) {
          for (let U = 0; U < e.length; U++)
            if (!k[U] && !h(L, U) && du(z[L], z[U]))
              return U;
        }
    }
    return -1;
  }
  function M(C) {
    const P = /* @__PURE__ */ new Set(), k = [];
    for (const F of C) {
      const O = b[F];
      if (O) {
        const R = e.map((L, U) => hu(L.triangles, n, c[U], f(U, P, F, 1))), D = f(t[F].from, P, F, 1), z = g(O.map((L) => L.map((U) => xo(D, U))));
        for (let L = 0; L < e.length; L++)
          if (L !== t[F].from && L !== t[F].to && du(z, R[L])) {
            k.push({ bend: F, region: L });
            break;
          }
      }
      P.add(F);
    }
    return k;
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
  const N = new Set(x), _ = [];
  for (const C of x) {
    N.delete(C);
    const P = w(C, N);
    P >= 0 && _.push({ bend: C, region: P }), N.add(C);
  }
  return { blocked: _.length ? _ : $ };
}
const Ed = 8, Cn = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), Mr = (e, t) => e.x === t.x && e.y === t.y;
function gy(e, t) {
  let n = 0;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++)
    n += e[2 * t[s]] * e[2 * t[o] + 1] - e[2 * t[o]] * e[2 * t[s] + 1];
  return n / 2;
}
function mu(e, t, n) {
  let o, s;
  for (const r of t) {
    const i = { i: r, x: e[2 * r], y: e[2 * r + 1], removed: !1 };
    o ? (s.next = i, i.prev = s) : o = i, s = i, n.push(i);
  }
  return s.next = o, o.prev = s, o;
}
function Wa(e, t) {
  const n = e.prev, o = e.next;
  return Cn(n, e, o) >= 0 ? Cn(e, o, t) > 0 && Cn(e, t, n) > 0 : !(Cn(e, n, t) > 0 && Cn(e, t, o) > 0);
}
function Sd(e, t, n, o, s) {
  const r = Cn(e, t, o), i = Cn(t, n, o), a = Cn(n, e, o);
  return s ? r > 0 && i > 0 && a > 0 : r >= 0 && i >= 0 && a >= 0;
}
function by(e, t, n) {
  const o = { ...e }, s = { ...t }, r = e.next, i = t.prev;
  e.next = t, t.prev = e, o.next = r, r.prev = o, s.next = o, o.prev = s, i.next = s, s.prev = i, n.push(o, s);
}
function yy(e, t) {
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
    const [l, u, f] = Cn(e, r, n) > 0 ? [e, r, n] : [e, n, r];
    s = t;
    do {
      if (s !== n && !Mr(s, n) && Sd(l, u, f, s, !1) && !(s.x === e.x && s.y === e.y)) {
        const h = Math.hypot(s.x - e.x, s.y - e.y), d = (s.x - e.x) / h;
        (d > a || d === a && h < c) && Wa(s, e) && (i = s, a = d, c = h);
      }
      s = s.next;
    } while (s !== t);
  }
  if (!Wa(i, e)) {
    s = t;
    do {
      if (Mr(s, i) && Wa(s, e))
        return s;
      s = s.next;
    } while (s !== t);
    return;
  }
  return i;
}
function Ad(e, t) {
  if (!t.length || t.some((v) => v.length < 3))
    return null;
  const n = [], o = t.map((v) => gy(e, v));
  if (!(Math.abs(o[0]) > 0))
    return null;
  const s = t.map((v, A) => A === 0 == o[A] > 0 ? v : [...v].reverse()), r = mu(e, s[0], n), i = s.slice(1).map((v) => {
    const A = mu(e, v, n);
    let S = A, I = A.next;
    for (; I !== A; )
      (I.x > S.x || I.x === S.x && I.y > S.y) && (S = I), I = I.next;
    return S;
  });
  i.sort((v, A) => A.x - v.x || A.y - v.y);
  for (const v of i) {
    const A = yy(v, r);
    if (!A)
      return null;
    by(A, v, n);
  }
  let a = 1 / 0, c = 1 / 0, l = -1 / 0, u = -1 / 0;
  for (const v of n)
    v.x < a && (a = v.x), v.y < c && (c = v.y), v.x > l && (l = v.x), v.y > u && (u = v.y);
  const f = Math.max(1, Math.min(1024, Math.ceil(Math.sqrt(n.length / 2)))), h = (l - a) / f || 1, d = (u - c) / f || 1, m = (v, A, S) => Math.min(f - 1, Math.max(0, Math.floor((v - A) / S))), p = Array.from({ length: f * f }, () => []);
  for (const v of n)
    p[m(v.y, c, d) * f + m(v.x, a, h)].push(v);
  const b = (v, A) => {
    const S = v.prev, I = v.next, N = Cn(S, v, I);
    if (A ? N < 0 : N <= 0)
      return !1;
    const _ = m(Math.min(S.x, v.x, I.x), a, h), C = m(Math.max(S.x, v.x, I.x), a, h), P = m(Math.min(S.y, v.y, I.y), c, d), k = m(Math.max(S.y, v.y, I.y), c, d);
    for (let F = P; F <= k; F++)
      for (let O = _; O <= C; O++)
        for (const R of p[F * f + O])
          if (!(R.removed || R === S || R === v || R === I || Mr(R, S) || Mr(R, v) || Mr(R, I)) && Sd(S, v, I, R, !1))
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
  if (Cn(y.prev, y, y.next) < 0)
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
const Td = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
class Us {
  constructor() {
    Me(this, "buckets", /* @__PURE__ */ new Map());
  }
  static hash(t, n, o) {
    return Math.imul(t | 0, 73856093) ^ Math.imul(n | 0, 19349663) ^ Math.imul(o | 0, 83492791) ^ Math.imul(Math.floor(t / 4294967296) | 0, 2654435761);
  }
  get(t, n, o) {
    const s = this.buckets.get(Us.hash(t, n, o));
    if (s) {
      for (let r = 0; r < s.length; r += 4)
        if (s[r] === t && s[r + 1] === n && s[r + 2] === o)
          return s[r + 3];
    }
  }
  set(t, n, o, s) {
    const r = Us.hash(t, n, o), i = this.buckets.get(r);
    i ? i.push(t, n, o, s) : this.buckets.set(r, [t, n, o, s]);
  }
}
const Ao = (e, t) => e * 67108864 + t, da = class da {
  constructor() {
    Me(this, "positions", []);
    Me(this, "cells", new Us());
  }
  add(t, n, o) {
    const s = da.Q, r = Math.round(t / s), i = Math.round(n / s), a = Math.round(o / s);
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
Me(da, "Q", 1e-6);
let kc = da;
function My(e) {
  const t = Td(e);
  if (!t)
    return !1;
  for (const n of t.faces())
    if (n.geomType === "plane" && n.wires().length >= Ed)
      return !0;
  return !1;
}
function xn(e, t, n) {
  const o = Td(t);
  if (!o)
    return;
  const s = [...o.faces()], r = new kc(), i = [], a = n.faces ? [] : void 0, c = a ? new Map(s.map((g, y) => [g._identity(), y])) : void 0;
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
      $ === E || E === v || v === $ || (i.push($, E, v), w.add(Ao($, E)), w.add(Ao(E, v)), w.add(Ao(v, $)));
    }
    for (const x of w) {
      const $ = Math.floor(x / 67108864), E = x - $ * 67108864;
      w.has(Ao(E, $)) || M.push([$, E]);
    }
    return M;
  }, d = [], m = n.bands !== !1 ? xy(s, n) : /* @__PURE__ */ new Map();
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
    const y = $y(g, r, f), w = g.normalAt(), M = [w.x, w.y, w.z], x = Math.abs(M[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], $ = $a(is(x, M)), E = is(M, $);
    let v = null;
    if (y && y.length === g.wires().length) {
      const A = [...new Set(y.flat())], S = new Map(A.map((_, C) => [_, C])), I = new Float64Array(2 * A.length);
      A.forEach((_, C) => {
        const P = r.positions;
        I[2 * C] = P[3 * _] * $[0] + P[3 * _ + 1] * $[1] + P[3 * _ + 2] * $[2], I[2 * C + 1] = P[3 * _] * E[0] + P[3 * _ + 1] * E[1] + P[3 * _ + 2] * E[2];
      });
      const N = Ad(I, y.map((_) => _.map((C) => S.get(C))));
      N && (v = N.map((_) => A[_]));
    }
    v ? i.push(...v) : (b++, h(g.mesh(n.tolerance, n.angleDeg))), u(g);
  }
  return { positions: r.positions, indices: i, planar: d.length - b, planarFallbacks: b, bands: p, ...a ? { faceOf: a } : {} };
}
const wy = (e, t) => `${Math.round(e.x * 1e6)},${Math.round(e.y * 1e6)},${Math.round(e.z * 1e6)},${Math.round(t * 1e6)}`, Vo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Es = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function xy(e, t) {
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
      c.push({ center: [m.x, m.y, m.z], radius: b, normal: $a([p.x, p.y, p.z]) }), l.push(wy(m, b)), u.push(d[0]);
    }
    if (c.length !== 2 || l[0] === l[1] || Math.abs(Vo(c[0].normal, c[1].normal)) < 1 - 1e-9)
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
      const l = vy(c, t);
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
function vy(e, t) {
  const n = e[0].circles[0].center, o = e[0].circles[0].normal, s = Math.max(1, ...e.flatMap((b) => b.circles.map((g) => g.radius))), r = (b) => {
    const g = Es(b, n), y = Vo(g, o);
    return [Math.hypot(g[0] - y * o[0], g[1] - y * o[1], g[2] - y * o[2]), y];
  }, i = t.angleDeg * Math.PI / 180, a = /* @__PURE__ */ new Map();
  for (const b of e) {
    for (const F of b.circles) {
      if (Math.abs(Vo(F.normal, o)) < 1 - 1e-9)
        return;
      const O = Es(F.center, n), R = Vo(O, o);
      if (Math.hypot(O[0] - R * o[0], O[1] - R * o[1], O[2] - R * o[2]) > 1e-7 * s)
        return;
    }
    const [g, y] = [b.circles[0].radius, Vo(Es(b.circles[0].center, n), o)], [w, M] = [b.circles[1].radius, Vo(Es(b.circles[1].center, n), o)], x = 1e-6 * s, $ = b.samples.map(r), [E, v] = $[0];
    let A;
    const S = w - g, I = M - y, N = E - g, _ = v - y, C = 2 * (S * _ - I * N), P = Math.hypot(S, I);
    if (!(P > x))
      return;
    const k = Math.abs(C) / P <= 2 * x;
    if (k || b.face.geomType === "cylinder" || b.face.geomType === "cone") {
      if (!k)
        return;
      for (const [F, O] of $)
        if (Math.abs((F - g) * I - (O - y) * S) / P > x)
          return;
      if (b.face.geomType === "cylinder" && (Math.abs(g - w) > x || Math.abs(b.face.radius - g) > x))
        return;
      A = [[g, y], [w, M]];
    } else {
      const F = S * S + I * I, O = N * N + _ * _, R = (_ * F - I * O) / C, D = (S * O - N * F) / C, z = g + R, L = y + D, U = Math.hypot(R, D);
      if (!(U > x) || !Number.isFinite(U))
        return;
      for (const [G, H] of $)
        if (Math.abs(Math.hypot(G - z, H - L) - U) > x)
          return;
      const j = (G, H) => Math.atan2(H - L, G - z), X = (G) => (G % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), K = j(g, y);
      let W = X(j(w, M) - K);
      X(j(E, v) - K) > W && (W -= 2 * Math.PI);
      for (const [G, H] of $)
        if ((W > 0 ? X(j(G, H) - K) : X(K - j(G, H))) > Math.abs(W) + 1e-9)
          return;
      const oe = Math.min(i, 2 * Math.acos(Math.max(-1, 1 - t.tolerance / U))), ie = Math.max(1, Math.ceil(Math.abs(W) / oe - 1e-9));
      A = Array.from({ length: ie + 1 }, (G, H) => H === 0 ? [g, y] : H === ie ? [w, M] : [z + U * Math.cos(K + W * H / ie), L + U * Math.sin(K + W * H / ie)]);
    }
    if (A.some(([F]) => !(F > x)))
      return;
    a.set(b.id, A);
  }
  const c = [...a.values()].flat().map(([b]) => b), l = Math.max(8, Math.ceil(360 / t.angleDeg - 1e-9), ...c.map((b) => Math.ceil(Math.PI / Math.max(Math.acos(Math.max(-1, 1 - t.tolerance / b)), 1e-9))));
  if (l > 4096)
    return;
  const u = Math.abs(o[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], f = $a(is(u, o)), h = is(o, f), d = Array.from({ length: l }, (b, g) => Math.cos(2 * Math.PI * g / l)), m = Array.from({ length: l }, (b, g) => Math.sin(2 * Math.PI * g / l)), p = /* @__PURE__ */ new Map();
  for (const b of e) {
    const g = a.get(b.id), y = new Float64Array(3 * l * g.length);
    g.forEach(([P, k], F) => {
      for (let O = 0; O < l; O++)
        for (let R = 0; R < 3; R++)
          y[3 * (F * l + O) + R] = n[R] + k * o[R] + P * (d[O] * f[R] + m[O] * h[R]);
    });
    const w = Math.floor((g.length - 1) / 2), M = w * l, x = M + 1, $ = M + l + 1, E = (P) => [y[3 * P], y[3 * P + 1], y[3 * P + 2]], v = E(M), A = E(x), S = E($), I = [0, 1, 2].map((P) => (v[P] + A[P] + S[P]) / 3);
    let N;
    try {
      N = b.face.normalAt(I);
    } catch {
      return;
    }
    const _ = Vo(is(Es(A, v), Es(S, v)), [N.x, N.y, N.z]);
    if (!_)
      return;
    const C = new Uint32Array(6 * l * (g.length - 1));
    for (let P = 0; P + 1 < g.length; P++)
      for (let k = 0; k < l; k++) {
        const F = P * l + k, O = P * l + (k + 1) % l, R = F + l, D = O + l;
        C.set(_ > 0 ? [F, O, D, F, D, R] : [F, D, O, F, R, D], 6 * (P * l + k));
      }
    p.set(b.id, { vertices: y, triangles: C });
  }
  return p;
}
const is = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], $a = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return e.map((n) => n / t);
};
function $y(e, t, n) {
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
  const m = Math.abs(s.x) < 0.9 ? [1, 0, 0] : [0, 1, 0], p = [s.x, s.y, s.z], b = $a(is(m, p)), g = is(p, b), y = (x) => {
    let $ = 0;
    for (let E = 0, v = x.length - 1; E < x.length; v = E++) {
      const A = x[v], S = x[E], I = i[3 * A] * b[0] + i[3 * A + 1] * b[1] + i[3 * A + 2] * b[2], N = i[3 * A] * g[0] + i[3 * A + 1] * g[1] + i[3 * A + 2] * g[2], _ = i[3 * S] * b[0] + i[3 * S + 1] * b[1] + i[3 * S + 2] * b[2], C = i[3 * S] * g[0] + i[3 * S + 1] * g[1] + i[3 * S + 2] * g[2];
      $ += I * C - _ * N;
    }
    return Math.abs($);
  }, w = h.map(y), M = w.indexOf(Math.max(...w));
  return [h[M], ...h.filter((x, $) => $ !== M)];
}
const Z = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], le = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], ce = (e, t) => le(e, t, -1), Ve = (e, t) => [e[0] * t, e[1] * t, e[2] * t], At = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], dn = (e) => Math.hypot(e[0], e[1], e[2]), ut = (e) => Ve(e, 1 / (dn(e) || 1)), Qt = Math.PI / 180, $e = (e) => {
  throw new B("invalid-input", e);
}, Ot = /* @__PURE__ */ new WeakMap(), pu = (e) => Ot.get(e);
function Vn(e, t) {
  const n = e && Ot.get(e);
  return n && e !== t && Ot.set(t, n), t;
}
function gu(e, t, n, o, s = 1) {
  const r = Ot.get(e);
  if (!r)
    return t;
  const i = (c) => [c[0] * s, c[1] * s], a = (c) => ({ origin: o(c.origin), u: n(c.u), v: n(c.v), n: n(c.n) });
  return Ot.set(t, {
    ...r,
    thickness: r.thickness * s,
    regions: r.regions.map((c) => ({ ...c, frame: a(c.frame), flat: { ...c.flat, o: i(c.flat.o) } })),
    bends: r.bends.map((c) => ({ ...c, radius: c.radius * s, allowance: c.allowance * s, axis: o(c.axis), along: n(c.along), start: n(c.start), out: n(c.out), strip: { ...c.strip, o: i(c.strip.o), from: c.strip.from * s, to: c.strip.to * s } }))
  }), t;
}
function Ey(e, t) {
  const n = Ot.get(e)?.bends.find((o) => o.feature === t);
  return n && { radius: n.radius, kFactor: n.kFactor, kSource: n.din ? "din6935" : "feature", allowance: n.allowance, ...n.position ? { bendPosition: n.position, cutBack: n.cutBack ?? 0 } : {} };
}
const Wr = (e, t, n) => [e.o[0] + t * e.u[0] + n * e.v[0], e.o[1] + t * e.u[1] + n * e.v[1]], js = (e, t, n) => [t * e.u[0] + n * e.v[0], t * e.u[1] + n * e.v[1]], Gs = (e, t) => {
  const n = ce(t, e.origin);
  return [Z(n, e.u), Z(n, e.v)];
}, _c = (e, t, n) => le(le(e.origin, e.u, t), e.v, n), Ro = (e) => Ot.get(e) ?? $e(T("This body is not sheet metal. Make a sheet of a flat plate first (sheetmetal plate).")), wn = (e, t, n) => Math.abs(e - t) <= 1e-6 * Math.max(1, n);
function Sy(e, t, n) {
  const o = () => $e(T("A sheet is a flat plate of one thickness: extrude a closed sketch, and round or bevel its edges after bending."));
  if (e.solidCount(t) !== 1)
    return $e(T("A sheet is one piece; this body has several."));
  const { faces: s } = e.topology(t), r = s.filter((g) => g.surface === "plane").sort((g, y) => y.area - g.area)[0];
  if (!r)
    return o();
  const i = s.filter((g) => g.surface === "plane" && Z(g.normal, r.normal) < -1 + 1e-9 && wn(g.area, r.area, r.area)).sort((g, y) => Z(ce(r.point, y.point), r.normal) - Z(ce(r.point, g.point), r.normal))[0], a = i ? Z(ce(r.point, i.point), r.normal) : 0;
  if (!i || !(a > 0) || !wn(e.volume(t), a * r.area, a * r.area))
    return o();
  const c = [0, 1, 2].reduce((g, y) => Math.abs(r.normal[y]) > Math.abs(r.normal[g]) + 1e-9 ? y : g, 0), l = r.normal[c] > 0 ? r : i, u = l === r ? i : r, f = ut(l.normal);
  if (!l.name || !u.name)
    return o();
  const h = c === 0 ? [0, 1, 0] : [1, 0, 0], d = ut(le(h, f, -Z(h, f))), m = c === 2 ? [0, 1, 0] : [0, 0, 1], p = ut(le(le(m, f, -Z(m, f)), d, -Z(m, d))), b = e.nameFaces(t, s.map(() => null));
  return Ot.set(b, { thickness: a, radius: n.size, kFactor: n.kFactor ?? Mh, regions: [{ feature: "", a: l.name, b: u.name, frame: { origin: Ve(f, Z(f, l.point)), u: d, v: p, n: f }, flat: { o: [0, 0], u: [1, 0], v: [0, 1] } }], bends: [] }), b;
}
function Cl(e, t, n, o) {
  const s = n.radius ?? t.radius, r = n.kFactor ?? t.kFactor, { thickness: i } = t;
  s >= hc || $e(T`The inside radius of a bend must be at least ${hc} mm.`);
  const a = r === "din6935" ? (e.sheetMetal.bendAllowance(90, { radius: s, thickness: i, kFactor: "din6935" }) / (90 * Qt) - s) / i : r;
  return { angle: o, radius: s, kFactor: a, din: r === "din6935", allowance: o * Qt * (s + a * i) };
}
const _e = (e) => String(Number(e.toFixed(3)));
function Ol(e, t) {
  const n = e instanceof Error ? e.message : String(e);
  if (/not cut free/i.test(n))
    return $e(T`Beside this bend the sheet stands still, so it would tear. Cut a slot at both ends of the bend first, from the edge to at least ${_e(t / 2)} mm past the bend line, or bend along a whole side.`);
  if (/does not cross the sheet/i.test(n))
    return $e(T("The bend line does not cross the sheet."));
  if (/does not cut the sheet in two/i.test(n))
    return $e(T`The bend does not divide the sheet in two. Keep the line at least ${_e(t / 2)} mm away from edges along it, and let it cross the whole sheet.`);
  if (/holds more than the sheet/i.test(n))
    return $e(T("Another bend or flange stands where this bend would be. Move the bend line."));
  throw e;
}
const Fl = (e, t, n) => {
  const o = e.bbox(t), s = e.bbox(n);
  if ([0, 1, 2].some((i) => o.max[i] <= s.min[i] || s.max[i] <= o.min[i]))
    return 0;
  const r = e.intersect(t, n);
  return Math.abs(e.volume(r));
};
function Ft(e, t, { u: n, v: o }, s) {
  const r = At(n, o), i = [[n[0], o[0], r[0]], [n[1], o[1], r[1]], [n[2], o[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.max(-1, Math.min(1, (a - 1) / 2)), l = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]], u = dn(l) / 2;
  let f = t;
  if (u > 1e-12)
    f = e.rotate(f, ut(l), Math.atan2(u, c) / Qt);
  else if (c < 0) {
    const h = [0, 1, 2].reduce((m, p) => i[p][p] > i[m][m] ? p : m, 0), d = [0, 1, 2].map((m) => (i[m][h] + (h === m ? 1 : 0)) / 2);
    f = e.rotate(f, ut(d), 180);
  }
  return e.translate(f, [s[0], s[1], s[2]]);
}
function Ay(e, t, n) {
  const o = xn(e, t, { tolerance: 0.02, angleDeg: 10, faces: !0 });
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
    const [c, l, u] = a.p, f = At(ce(l, c), ce(u, c)), h = dn(f);
    if (h < 1e-12)
      return !1;
    const d = i.p.map((m) => Z(ce(m, c), f) / h);
    return [0, 1, 2].some((m) => {
      const p = (m + 1) % 3, b = d[m], g = d[p];
      if (!(b > 1e-5 && g < -1e-5 || b < -1e-5 && g > 1e-5))
        return !1;
      const y = le(i.p[m], ce(i.p[p], i.p[m]), b / (b - g));
      return [[c, l], [l, u], [u, c]].every(([w, M]) => Z(At(ce(M, w), ce(y, w)), f) >= 0);
    });
  };
  return s[0].some((i) => s[1].some((a) => [0, 1, 2].every((c) => i.min[c] < a.max[c] && a.min[c] < i.max[c]) && (r(i, a) || r(a, i))));
}
const Id = (e, t, n) => e.name === t.name && e.surface === t.surface && wn(e.area, t.area, e.area) && (e.surface !== "plane" ? wn(e.radius ?? 0, t.radius ?? 0, n) : Z(e.normal, t.normal) > 1 - 1e-9 && Math.abs(Z(ce(e.point, t.point), e.normal)) < 1e-6 * Math.max(1, n)), Vs = (e) => e.edges.reduce((t, n) => n.points.reduce((o, s) => Math.max(o, Math.abs(s[0]), Math.abs(s[1]), Math.abs(s[2])), t), 1);
function Ea(e, t, n, o, s) {
  const r = n.faces.filter((i, a) => !Hn(s[a] ?? i.name)).sort((i, a) => i.point[0] - a.point[0] || i.point[1] - a.point[1] || i.point[2] - a.point[2]);
  return r.forEach((i, a) => {
    s[i.index] = Xt(o, `w${a}.${r.length}`);
  }), e.nameFaces(t, s);
}
function bu(e, t, n) {
  const o = t.edges[n], s = o.faces.map((l) => t.faces[l].name), r = e.regions.findIndex((l) => s.includes(l.a) || s.includes(l.b)), i = e.regions[r], a = i && o.faces.find((l) => [i.a, i.b].includes(t.faces[l].name)), c = o.faces.find((l) => l !== a);
  return !i || a === void 0 || c === void 0 || o.curve !== "line" || Math.abs(Z(t.faces[c].normal, t.faces[a].normal)) > 1e-6 || t.faces[c].surface !== "plane" ? $e(T("A flange stands on a straight edge between a flat side of the sheet and its rim. Choose such an edge.")) : { p: o.points[0], q: o.points.at(-1), region: r, top: t.faces[a].name === i.a };
}
function as(e, t, n, o = [0, 0, 0]) {
  const s = ut(ce(n.q, n.p)), r = le(n.p, o), i = n.top ? t.regions[n.region].a : t.regions[n.region].b, a = (c) => dn(At(ce(c, r), s)) < 1e-5 * Math.max(1, dn(r));
  return e.edges.flatMap((c) => c.curve === "line" && c.faces.some((l) => e.faces[l].name === i && e.faces[l].surface === "plane") && a(c.points[0]) && a(c.points.at(-1)) ? [{ index: c.index, p: c.points[0], q: c.points.at(-1) }] : []);
}
function Ty(e, t) {
  const n = [], o = [], s = (i) => o[i] === i ? i : o[i] = s(o[i]), r = (i) => {
    const a = n.findIndex((c) => dn(ce(c, i)) < 1e-6 * Math.max(1, dn(i)));
    return a >= 0 ? a : (n.push(i), o.push(n.length - 1), n.length - 1);
  };
  for (const i of e.edges)
    i.faces.includes(t) && (o[s(r(i.points[0]))] = s(r(i.points.at(-1))));
  return new Set(o.map((i, a) => s(a))).size;
}
function Pd(e, t, n, o, s, r, i) {
  const a = Ro(n), c = e.topology(n), l = 4 * Vs(c), u = ut(ce(s.q, s.p)), f = At(r, u), h = (k) => Z(ce(k, s.p), r), d = Ve(le(s.p, s.q), 0.5), m = s.top ? a.regions[s.region].a : a.regions[s.region].b, p = (k, F) => Ft(e, e.translate(e.extrude(e.profile.polygon([[[k[0], k[1]], [F[0], k[1]], [F[0], F[1]], [k[0], F[1]]]]), F[2] - k[2]), [0, 0, k[2]]), { u: r, v: u, origin: le(s.p, [0, 0, 0]) }, s.p), b = e.components(e.intersect(n, p([-i, -l, -l], [1, l, l]))), g = b.find((k) => as(e.topology(k), a, s).some((F) => Z(ce(F.p, d), u) * Z(ce(F.q, d), u) <= 0));
  if (!g)
    throw new B("kernel-failure", T("The sheet could not be cut back for this bend. The model was not changed."));
  const y = e.topology(g), w = y.edges.flatMap((k) => k.points), M = new Set(y.faces.map((k) => k.name)), x = () => $e(T`The outside size can only stay if the sheet is cut back by ${_e(i)} mm for this bend, and there is not that much sheet here. Bend it at the edge (position edge), or use a smaller radius or angle.`);
  for (const k of a.bends)
    if ((M.has(k.inner) || M.has(k.outer)) && Math.abs(Z(k.along, r)) < 1 - 1e-7)
      return Math.abs(Z(k.along, r)) < 1e-7 ? $e(T`The outside size can only stay if the sheet is cut back by ${_e(i)} mm, and the bend of ${t.nodes[k.feature]?.name ?? k.feature} lies there. Bend it at the edge (position edge), or use a smaller radius or angle.`) : $e(T`This flange meets ${t.nodes[k.feature]?.name ?? k.feature} at a corner that is not square. There the outside size cannot be kept yet. At corners under 90° both can bend at the edge (position edge); at wider ones flanges side by side are not possible yet.`);
  if (w.some((k) => h(k) > 1e-5))
    return $e(T`Beside this bend the sheet stands still, so it would tear. Cut a slot at both ends of the bend first, from the edge to at least ${_e(i)} mm past where the bend starts, or bend along a whole side.`);
  const $ = (k) => {
    const F = k.map((O) => O.name?.split("/").pop().split(":")[0]).map((O) => O && t.nodes[O]).find((O) => O && O.kind === "exact-feature");
    return $e(T`${F ? F.name : T("A hole")} lies where this flange bends, because the outside size stays and the sheet is cut back by ${_e(i)} mm. Move it, or bend at the edge (position edge).`);
  }, E = y.faces.filter((k) => Ny(t, k.name) === "cutout"), v = b.length === 1 ? p([-i, Math.min(...w.map((k) => Z(ce(k, s.p), u))) - 1, Math.min(...w.map((k) => Z(ce(k, s.p), f))) - 1], [1, Math.max(...w.map((k) => Z(ce(k, s.p), u))) + 1, Math.max(...w.map((k) => Z(ce(k, s.p), f))) + 1]) : g;
  if (as(y, a, s).length > 1 || y.faces.some((k) => k.name === m && k.surface === "plane" && Ty(y, k.index) > 1))
    return $(E);
  let A;
  try {
    A = e.subtract(n, v);
  } catch {
    return x();
  }
  if (!(e.volume(A) > 1e-6) || e.solidCount(A) !== 1)
    return x();
  const S = e.topology(A), I = as(S, a, s, Ve(r, -i));
  if (!I.length)
    return x();
  if (I.length > 1)
    return $(E);
  const N = (k, F) => new Set(k.edges.filter((O) => O.faces.includes(F)).flatMap((O) => O.faces).filter((O) => O !== F).map((O) => k.faces[O].name)), _ = (k, F) => k.faces.filter((O) => O.surface === "plane" && Z(O.normal, r) > 1 - 1e-7 && Math.abs(h(O.point) - F) < 1e-5), C = _(c, 0).map((k) => ({ name: k.name, next: N(c, k.index) })), P = S.faces.map(() => null);
  for (const k of _(S, -i)) {
    const F = N(S, k.index);
    let O = null, R = 0;
    for (const D of C) {
      const z = [...D.next].filter((L) => L && F.has(L)).length;
      z > R && (R = z, O = D.name);
    }
    O && (P[k.index] = O);
  }
  return Vn(n, Ea(e, A, S, o, P));
}
function Iy(e, t) {
  const n = Cd(e, e.nodes[t]?.source ?? ""), o = n.map((c) => e.nodes[c]);
  let s = -1;
  o.forEach((c, l) => {
    c?.kind === "exact-feature" && Py(c.operation) && (s = l);
  });
  const r = (c) => c?.kind === "exact-feature" && (c.operation === "fillet" || c.operation === "chamfer") || c?.kind === "boolean" && c.operation === "subtract", i = s < 0 ? [] : o.slice(s + 1), a = [...i].reverse().find((c) => c && !r(c)) ?? i[0];
  a && $e(T`${a.name} broke the sheet: after it the body is no longer one sheet of one thickness. Cut sheet metal with Cut-out (sheetmetal cut), straight through a flat part of the sheet, then ${e.nodes[t]?.name ?? t} can follow.`);
}
const Py = (e) => e === "sheet" || e === "flange" || e === "bend" || e === "cutout", Ny = (e, t) => {
  const n = t ? e.nodes[t.split("/").pop().split(":")[0]] : void 0;
  return n?.kind === "exact-feature" ? n.operation : void 0;
};
function ky(e, t, n, o, s, r, i) {
  const a = Ro(n), { thickness: c } = a, l = s.angle, u = Cl(e, a, s, l), { radius: f, allowance: h } = u, d = a.regions[r.region], m = (f + c) * Math.tan(l * Qt / 2), p = s.size;
  if (p <= m + 1e-6 && $e(T`This flange must be longer than ${_e(m)} mm: that much of its length is the bend itself (radius ${_e(f)}, thickness ${_e(c)}, ${_e(l)}°).`), s.inset)
    return kd(e, t, n, o, s, r, i, { steps: [{ arc: l, r: f }, { line: p - m }], reach: s.bendPosition === "inward" ? m : 0, kind: "flange", inset: s.inset, ...s.relief ? { relief: s.relief } : {}, setback: m });
  const b = () => $e(T("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), g = e.topology(n), [y, ...w] = as(g, a, r).filter((de) => [de.p, de.q].every((wt) => Z(ce(wt, r.p), ce(wt, r.q)) < 1e-6));
  if (!y || w.length)
    return b();
  const M = ut(g.edges[y.index].faces.map((de) => g.faces[de]).find((de) => de.name !== d.a && de.name !== d.b).normal), x = s.bendPosition === "inward", $ = x ? Pd(e, t, n, o, { ...r, p: y.p, q: y.q }, M, m) : n, E = x ? e.topology($) : g, v = x ? as(E, a, { ...r, p: y.p, q: y.q }, Ve(M, -m))[0] : y;
  if (!v)
    return b();
  const A = v.index;
  let [S, I] = [v.p, v.q];
  const N = ut(ce(I, S)), _ = Z(N, d.frame.u), C = Z(N, d.frame.v);
  (Math.abs(_) > 1e-9 ? _ < 0 : C < 0) && ([S, I] = [I, S]);
  const P = ut(ce(I, S)), k = dn(ce(I, S)), F = r.top ? d.frame.n : Ve(d.frame.n, -1), O = Z(ce(S, d.frame.origin), P), R = Math.cos(l * Qt), D = Math.sin(l * Qt), z = le(Ve(M, R), F, D), L = le(Ve(F, R), M, -D), U = le(S, F, f), j = le(U, L, -(r.top ? f : f + c)), X = { origin: le(j, z, -m), u: P, v: z, n: r.top ? L : Ve(L, -1) }, K = { ...X, origin: le(X.origin, P, -O) }, W = Math.min(1e-3, c / 100), oe = e.translate(e.extrude(e.profile.polygon([[[W, m + W], [k - W, m + W], [k - W, p - W], [W, p - W]]]), c - 2 * W), [0, 0, W]), ie = Z(At(X.u, X.v), X.n) > 0 ? Ve(X.n, -c) : [0, 0, 0];
  p - m > 2 * W && k > 2 * W && Fl(e, Ft(e, oe, X, le(X.origin, ie)), $) > 1e-6 && $e(T("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  let G;
  try {
    G = e.sheetMetal.flange($, [A], p, { radius: f, angle: l, kFactor: u.kFactor });
  } catch (de) {
    return /holds more than the sheet/i.test(de instanceof Error ? de.message : "") ? $e(T("Another bend or flange reaches beside this edge. At a corner wider than 90° leave a gap between the two flanges: an inset of at least 0.05 mm at that end (--inset).")) : Ol(de, h);
  }
  const H = e.volume(G) - e.volume($), te = k * c * (p - m + l * Qt * (f + c / 2));
  if (Math.abs(H - te) > 1e-5 * te)
    throw new B("kernel-failure", T`The exact kernel built a flange of ${_e(H)} mm³ instead of ${_e(te)} mm³. The model was not changed.`);
  const Q = e.topology(G), ae = Vs(Q), ge = Xt(o, `fbi${i}`), Ae = Xt(o, `fbo${i}`), qe = Q.faces.map((de) => {
    if (E.faces.some((re) => Id(re, de, ae)))
      return null;
    const wt = (re) => Xt(o, re + i), It = (re, ze) => de.surface === "plane" && Z(de.normal, re) > 1 - 1e-7 && Math.abs(Z(ce(de.point, ze), re)) < 1e-5 * ae;
    if (de.surface === "cylinder")
      return wn(de.radius ?? 0, f, ae) ? ge : wn(de.radius ?? 0, f + c, ae) ? Ae : null;
    const pt = le(U, L, -f);
    if (It(L, pt))
      return wt("fi");
    if (It(Ve(L, -1), le(U, L, -(f + c))))
      return wt("fo");
    if (It(z, le(K.origin, z, p)))
      return wt("fe");
    const tt = It(Ve(P, -1), S) ? "s" : It(P, I) ? "z" : void 0, Y = Q.edges.filter((re) => re.faces.includes(de.index)).flatMap((re) => re.faces).map((re) => Q.faces[re]).filter((re) => re.surface === "cylinder");
    return tt ? wt([f, f + c].every((re) => Y.some((ze) => wn(ze.radius ?? 0, re, ae))) ? `fb${tt}` : `f${tt}`) : null;
  }), Ge = Ea(e, G, Q, o, qe), ee = d.flat, ne = Gs(d.frame, S), be = Wr(ee, ne[0], ne[1]), ue = js(ee, Z(P, d.frame.u), Z(P, d.frame.v)), Te = js(ee, Z(M, d.frame.u), Z(M, d.frame.v)), Be = h - m, fe = Xt(o, `fi${i}`), et = Xt(o, `fo${i}`);
  return Ot.set(Ge, {
    ...a,
    regions: [...a.regions, { feature: o, a: r.top ? fe : et, b: r.top ? et : fe, frame: K, flat: { o: [be[0] + Te[0] * Be - ue[0] * O, be[1] + Te[1] * Be - ue[1] * O], u: ue, v: Te } }],
    bends: [...a.bends, { feature: o, inner: ge, outer: Ae, ...u, position: s.bendPosition, cutBack: s.bendPosition === "inward" ? m : 0, axis: U, along: P, start: Ve(F, -1), out: M, from: r.region, to: a.regions.length, strip: { o: be, u: ue, v: Te, from: 0, to: k }, up: r.top }]
  }), Ge;
}
const Cc = (e, t) => [e[0] * Math.cos(t) - e[1] * Math.sin(t), e[0] * Math.sin(t) + e[1] * Math.cos(t)];
function Rl(e, t) {
  let n = [0, 0], o = [1, 0];
  const s = [];
  for (const r of e) {
    const i = [-o[1], o[0]];
    if ("line" in r) {
      s.push({ start: n, d: o, left: i, line: r.line }), n = [n[0] + o[0] * r.line, n[1] + o[1] * r.line];
      continue;
    }
    const a = r.arc > 0, c = a ? r.r : r.r + t, l = a ? [n[0] + i[0] * c, n[1] + i[1] * c] : [n[0] - i[0] * c, n[1] - i[1] * c], u = r.arc * Qt;
    s.push({ start: n, d: o, left: i, arc: { center: l, sweep: u, r: r.r, ref: c } });
    const f = Cc([n[0] - l[0], n[1] - l[1]], u);
    n = [l[0] + f[0], l[1] + f[1]], o = Cc(o, u);
  }
  return { pieces: s, end: n, d: o };
}
function zl(e, { pieces: t }, n) {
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
      const b = Cc([m[0] - l[0], m[1] - l[1]], u * p);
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
function _y(e, t) {
  const { hem: n, size: o, gap: s = 0, angle: r = 180 } = e;
  if (n === "single" || n === "double") {
    const d = s / 2, m = d + t, p = n === "single" ? o - m : o - 2 * m;
    return p > 1e-6 || $e(n === "single" ? T`This hem must be longer than ${_e(m)} mm: that much of its length is the fold (gap ${_e(s)}, thickness ${_e(t)}).` : T`This double hem must be longer than ${_e(2 * m)} mm: that much of its length are its two folds (gap ${_e(s)}, thickness ${_e(t)}).`), { steps: n === "single" ? [{ arc: 180, r: d }, { line: p }] : [{ arc: 180, r: d }, { line: p }, { arc: -180, r: d }, { line: p + m }], reach: m };
  }
  const i = o, a = i + t;
  if (n === "rolled")
    return { steps: [{ arc: r, r: i }], reach: a };
  const c = r * Qt, l = i - i * Math.cos(c), u = i - (i + t) * Math.cos(c), f = Math.min(l, u), h = (f - s) / -Math.sin(c);
  return s < 1e-3 && $e(T("A teardrop hem needs a gap between its end and the sheet, at least 0.001 mm: touching, it would not be one solid.")), h > 1e-6 || $e(T`At ${_e(r)}° the end of this teardrop hem is closer than ${_e(s)} mm to the sheet already. Turn it less or make the gap smaller.`), { steps: [{ arc: r, r: i }, { line: h }], reach: a };
}
function Cy(e, t, n, o, s, r, i) {
  const { steps: a, reach: c } = _y(s, Ro(n).thickness);
  return kd(e, t, n, o, s, r, i, { steps: a, reach: c, kind: "hem" });
}
function Oy(e, t, n, o, s) {
  s.kind === "round" && $e(T("A corner relief is rectangular or tear: a round one would have to be wrapped onto the bends, and the exact kernel cannot cut that so that the part still lays flat."));
  const r = Ro(n), { thickness: i } = r, a = r.bends.filter((d) => d.feature === o), c = s.kind === "tear" ? Nd / 2 : s.size < 0 ? i : s.size;
  let l = n, u = 0;
  const f = /* @__PURE__ */ new Set(), h = Math.min(0.01, i / 50);
  for (const d of a)
    for (const m of r.bends) {
      if (d === m || d.from !== m.from)
        continue;
      const p = [r.bends.indexOf(d), r.bends.indexOf(m)].sort().join();
      if (f.has(p) || (f.add(p), Math.abs(Z(d.along, m.along)) > 1 - 1e-6))
        continue;
      const { frame: b } = r.regions[d.from], g = (j) => le(j.axis, j.start, j.radius), y = Gs(b, g(d)), w = Gs(b, g(m)), M = [Z(d.along, b.u), Z(d.along, b.v)], x = [Z(m.along, b.u), Z(m.along, b.v)], $ = M[0] * x[1] - M[1] * x[0];
      if (Math.abs($) < 1e-9)
        continue;
      const E = ((w[0] - y[0]) * x[1] - (w[1] - y[1]) * x[0]) / $, v = [y[0] + M[0] * E, y[1] + M[1] * E], A = (j) => Z(ce(_c(b, v[0], v[1]), j.axis), j.along), S = (j) => Math.min(Math.abs(A(j) - j.strip.from), Math.abs(A(j) - j.strip.to)) <= c + 2 * (Math.max(d.radius, m.radius) + i) + 1e-6;
      if (!S(d) || !S(m))
        continue;
      const I = [], N = (j) => {
        const X = [Z(j.out, b.u), Z(j.out, b.v)];
        return [-X[0], -X[1]];
      }, _ = N(m), C = N(d), P = [M[0] * (Z(_, M) >= 0 ? 1 : -1), M[1] * (Z(_, M) >= 0 ? 1 : -1)], k = [x[0] * (Z(C, x) >= 0 ? 1 : -1), x[1] * (Z(C, x) >= 0 ? 1 : -1)], F = v, O = c, R = [F, [F[0] + P[0] * O, F[1] + P[1] * O], [F[0] + (P[0] + k[0]) * O, F[1] + (P[1] + k[1]) * O], [F[0] + k[0] * O, F[1] + k[1] * O]], D = Z(At(b.u, b.v), b.n) > 0, z = i + 2 * h;
      I.push(Ft(e, e.translate(e.extrude(e.profile.polygon([R.map((j) => [j[0], j[1]])]), z), [0, 0, D ? -i - h : -h]), b, b.origin));
      for (const [j, X] of [[d, P], [m, k]]) {
        const K = j.angle, W = Ve(j.start, -1), oe = j.out, ie = At(oe, W), G = A(j), H = Math.sign(X[0] * Z(j.along, b.u) + X[1] * Z(j.along, b.v)) || 1, te = G, Q = G + H * c, ae = Math.min(0.5, K / 10), ge = e.extrude(zl(e, Rl([{ arc: K + ae, r: j.radius - h }], i + 2 * h), i + 2 * h), c), Ae = le(le(j.axis, j.start, j.radius - h), j.along, Z(ie, j.along) > 0 ? Math.min(te, Q) : Math.max(te, Q));
        I.push(e.rotate(Ft(e, ge, { u: oe, v: W }, Ae), [j.along[0], j.along[1], j.along[2]], -ae * (Z(At(j.start, j.out), j.along) > 0 ? 1 : -1), [j.axis[0], j.axis[1], j.axis[2]]));
      }
      const L = e.volume(l), U = e.subtract(l, ...I);
      e.solidCount(U) !== 1 && $e(T("This corner relief would cut the sheet apart. Make it smaller.")), L - e.volume(U) > 1e-9 && (l = Vn(n, U), u++);
    }
  return u || $e(T("There is no corner here where this flange meets another: a corner relief needs two bends whose lines meet at their ends.")), l;
}
const Nd = 0.1;
function kd(e, t, n, o, s, r, i, a) {
  const c = Ro(n), { thickness: l } = c, u = c.regions[r.region], { steps: f, reach: h, kind: d } = a, m = d === "hem", p = () => $e(m ? T("An earlier hem of this feature took an edge away. Give the edges to separate hem features.") : T("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), b = e.topology(n), [g, ...y] = as(b, c, r).filter((ee) => [ee.p, ee.q].every((ne) => Z(ce(ne, r.p), ce(ne, r.q)) < 1e-6));
  if (!g || y.length)
    return p();
  const w = ut(b.edges[g.index].faces.map((ee) => b.faces[ee]).find((ee) => ee.name !== u.a && ee.name !== u.b).normal);
  let M, x, $;
  const E = (ee, ne) => {
    const be = ut(ce(ne, ee)), ue = Z(be, u.frame.u), Te = Z(be, u.frame.v);
    return (Math.abs(ue) > 1e-9 ? ue < 0 : Te < 0) ? [ne, ee] : [ee, ne];
  }, [v, A] = a.inset ?? [0, 0];
  if (a.inset) {
    [x, $] = E(g.p, g.q);
    const ee = dn(ce($, x));
    if (ee - v - A > 1e-3 || $e(T`This edge is ${_e(ee)} mm long: there is nothing left of it between the two insets.`), M = n, h > 0) {
      const ne = a.relief ?? { kind: "rectangular", width: -1, depth: -1 }, be = ne.kind === "tear" ? Nd : ne.width < 0 ? l : ne.width, ue = ne.kind === "tear" ? 0 : ne.depth < 0 ? l : ne.depth, Te = v > 1e-9 ? v - be : -1, Be = ee - A + (A > 1e-9 ? be : 1), fe = [e.profile.polygon([[[-h, Te], [1, Te], [1, Be], [-h, Be]]])];
      for (const [It, pt, tt] of [[v, v - be, v], [A, ee - A, ee - A + be]])
        It <= 1e-9 || ue <= 0 || (ne.kind === "round" && ue > be / 2 ? fe.push(e.profile.polygon([[[-(h + ue - be / 2), pt], [-h, pt], [-h, tt], [-(h + ue - be / 2), tt]]]), e.profile.translate(e.profile.circle(be / 2), [-(h + ue - be / 2), (pt + tt) / 2])) : fe.push(e.profile.polygon([[[-(h + ue), pt], [-h, pt], [-h, tt], [-(h + ue), tt]]])));
      const et = 4 * Vs(b), de = Ft(e, e.translate(e.extrude(e.profile.union(fe[0], ...fe.slice(1)), 2 * et), [0, 0, -et]), { u: w, v: ut(ce($, x)) }, x), wt = e.subtract(n, de);
      e.solidCount(wt) !== 1 && $e(T("The notch for this flange and its reliefs would cut the sheet apart. Make the reliefs smaller, or the insets larger.")), M = Vn(n, wt);
    }
    x = le(x, w, -h), $ = le($, w, -h);
  } else {
    M = h > 0 ? Pd(e, t, n, o, { ...r, p: g.p, q: g.q }, w, h) : n;
    const ee = h > 0 ? as(e.topology(M), c, { ...r, p: g.p, q: g.q }, Ve(w, -h))[0] : g;
    if (!ee)
      return p();
    [x, $] = E(ee.p, ee.q);
  }
  const S = e.topology(M), I = ut(ce($, x)), N = dn(ce($, x)), _ = N - v - A, C = r.top ? u.frame.n : Ve(u.frame.n, -1), P = Z(ce(x, u.frame.origin), I), k = Rl(f, l), F = (ee, ne, be = 0) => le(le(le(x, w, ee), C, ne), I, be), O = (ee) => le(Ve(w, ee[0]), C, ee[1]);
  let R;
  try {
    R = e.extrude(zl(e, k, l), _);
  } catch {
    return $e(m ? T("This hem turns so far that it runs into itself. Turn it less, or make it larger.") : T("This flange could not be built. Make it longer, or bend it less."));
  }
  const D = At(w, C);
  R = Ft(e, R, { u: w, v: C }, Z(D, I) > 0 ? le(x, I, v) : le($, I, -A)), Fl(e, R, M) > 1e-6 && $e(m ? T("This hem would run into another part of the sheet. Make it smaller, or turn it less.") : T("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  const z = e.union(M, R), L = k.pieces.reduce((ee, ne) => ee + (ne.line ?? Math.abs(ne.arc.sweep) * (ne.arc.r + l / 2)), 0), U = e.volume(z) - e.volume(M), j = _ * l * L;
  if (e.solidCount(z) !== 1 || Math.abs(U - j) > 1e-5 * j)
    throw new B("kernel-failure", m ? T`The exact kernel built a hem of ${_e(U)} mm³ instead of ${_e(j)} mm³. The model was not changed.` : T`The exact kernel built a flange of ${_e(U)} mm³ instead of ${_e(j)} mm³. The model was not changed.`);
  const X = e.topology(z), K = Vs(X), W = (ee) => Xt(o, `${ee}${i}`), oe = (ee, ne) => m ? Xt(o, `h${ee}${i}.${ne}`) : Xt(o, `${ee === "r" ? "fi" : ee === "o" ? "fo" : ee === "bi" ? "fbi" : "fbo"}${i}`), ie = js(u.flat, Z(w, u.frame.u), Z(w, u.frame.v)), G = js(u.flat, Z(I, u.frame.u), Z(I, u.frame.v)), H = Gs(u.frame, x), te = Wr(u.flat, H[0], H[1]), Q = [], ae = [];
  let ge = 0, Ae = r.region;
  const qe = X.faces.map((ee) => {
    if (S.faces.some((ue) => Id(ue, ee, K)))
      return null;
    for (const [ue, Te] of k.pieces.entries()) {
      if (Te.arc && ee.surface === "cylinder" && ee.axis && Math.abs(Z(ut(ee.axis.direction), I)) > 1 - 1e-9 && dn(At(ce(ee.axis.origin, F(...Te.arc.center)), I)) < 1e-5 * K) {
        if (wn(ee.radius ?? 0, Te.arc.r, K))
          return oe("bi", ue);
        if (wn(ee.radius ?? 0, Te.arc.r + l, K))
          return oe("bo", ue);
      }
      if (Te.line !== void 0 && ee.surface === "plane") {
        const Be = O(Te.left), fe = F(...Te.start), et = Z(ce(ee.point, fe), O(Te.d));
        if (et < -1e-6 * K || et > Te.line + 1e-6 * K)
          continue;
        if (Z(ee.normal, Be) > 1 - 1e-7 && Math.abs(Z(ce(ee.point, fe), Be)) < 1e-5 * K)
          return oe("r", ue);
        if (Z(ee.normal, Be) < -1 + 1e-7 && Math.abs(Z(ce(ee.point, le(fe, Be, -l)), Be)) < 1e-5 * K)
          return oe("o", ue);
      }
    }
    const ne = k.d, be = F(...k.end);
    return ee.surface === "plane" && Z(ee.normal, O(ne)) > 1 - 1e-7 && Math.abs(Z(ce(ee.point, be), O(ne))) < 1e-5 * K ? W(m ? "he" : "fe") : null;
  }), Ge = Ea(e, z, X, o, qe);
  for (const [ee, ne] of k.pieces.entries()) {
    if (ne.line !== void 0) {
      const tt = !m && !Q.length ? a.setback ?? 0 : 0, Y = O(ne.left), re = F(...ne.start), ze = r.top ? re : le(re, Y, -l), mo = O(ne.d), Ys = r.top ? Y : Ve(Y, -1), qr = [te[0] + ie[0] * (ge - tt) - G[0] * P, te[1] + ie[1] * (ge - tt) - G[1] * P];
      Q.push({ feature: o, a: r.top ? oe("r", ee) : oe("o", ee), b: r.top ? oe("o", ee) : oe("r", ee), frame: { origin: le(le(ze, I, -P), mo, -tt), u: I, v: mo, n: Ys }, flat: { o: qr, u: G, v: ie } }), Ae = c.regions.length + Q.length - 1, ge += ne.line;
      continue;
    }
    const { center: be, sweep: ue, r: Te } = ne.arc, Be = Cl(e, c, { ...s, radius: Te }, Math.abs(ue) / Qt), fe = F(...be), et = F(...ne.start), de = ue > 0, wt = oe("bi", ee), It = oe("bo", ee), pt = k.pieces[ee + 1]?.line !== void 0 ? c.regions.length + Q.length : Ae;
    ae.push({ feature: o, inner: wt, outer: It, ...Be, ...m ? {} : { position: s.bendPosition, cutBack: h }, axis: fe, along: I, start: ut(ce(et, fe)), out: O(ne.d), from: Ae, to: pt, strip: { o: [te[0] + ie[0] * ge, te[1] + ie[1] * ge], u: G, v: ie, from: v, to: N - A }, up: de === r.top }), ge += Be.allowance;
  }
  return Ot.set(Ge, { ...c, regions: [...c.regions, ...Q], bends: [...c.bends, ...ae] }), Ge;
}
const Fy = (e, t, n) => {
  const o = Math.atan2(Z(e, n), Z(e, t));
  return o < -1e-9 ? o + 2 * Math.PI : o;
};
function Ry(e, t, { from: n, along: o, normal: s, out: r, allowance: i, radius: a, thickness: c }) {
  const l = le(n, r, -i / 2), u = 4 * Vs(e.topology(t)), f = s, h = (I, N) => Ft(e, e.translate(e.extrude(e.profile.polygon([[[I, -u], [N, -u], [N, u], [I, u]]]), 2 * u), [0, 0, -u]), { u: r, v: o }, l), d = e.intersect(t, h(-u, 0)), m = e.intersect(t, h(0, i)), p = e.intersect(t, h(i, u)), b = e.topology(m).edges.flatMap((I) => I.points).map((I) => Z(ce(I, l), o)), g = Math.min(...b), y = Math.max(...b), w = y - g;
  if (!(e.volume(d) > 1e-9) || !(e.volume(p) > 1e-9) || !(e.volume(m) > 1e-9))
    return Ol(new Error("does not cut the sheet in two"), i);
  (e.solidCount(m) !== 1 || Math.abs(e.volume(m) - w * i * c) > 1e-6 * w * i * c) && $e(T("A fold of 180° needs the sheet whole across the bend: no hole or notch may reach into it. Move the line, or fold it less."));
  const M = Rl([{ arc: 180, r: a }], c);
  let x = Ft(e, e.extrude(zl(e, M, c), w), { u: r, v: f }, l);
  const $ = At(r, f), E = Z($, o) > 0;
  x = e.translate(x, Ve(o, E ? g : y));
  const v = le(l, f, a), A = e.rotate(e.translate(p, Ve(r, -i)), [o[0], o[1], o[2]], 180, [v[0], v[1], v[2]]);
  Fl(e, A, d) > 1e-6 && $e(T("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const S = e.union(d, x, A);
  if (e.solidCount(S) !== 1 || !e.isValid(S))
    throw new B("kernel-failure", T("The fold of 180° could not be built as one valid solid. The model was not changed."));
  return S;
}
function zy(e, t, n, o, s) {
  const r = Ro(t), { thickness: i } = r, a = o.size, c = Cl(e, r, o, a), { radius: l, allowance: u } = c, f = r.regions[s.region], { frame: h } = f, [d, m, p, b] = o.line, g = s.top ? h.n : Ve(h.n, -1), y = s.top ? 0 : -i, w = (Y) => le(Y, h.n, y), M = w(_c(h, d, m)), x = w(_c(h, p, b)), $ = ut(ce(x, M)), E = At($, g), v = o.moves === "left" ? Ve(E, -1) : E, A = e.topology(t), S = le(M, v, -u);
  let I;
  if (a >= 180 - 1e-9)
    I = Ry(e, t, { from: M, along: $, normal: g, out: v, allowance: u, radius: l, thickness: i });
  else
    try {
      I = e.sheetMetal.fold(t, [M, x], a, { radius: l, kFactor: c.kFactor, fixed: S });
    } catch (Y) {
      return Ol(Y, u);
    }
  const N = le(M, v, -u / 2), _ = le(N, g, l), C = Math.cos(a * Qt), P = Math.sin(a * Qt), k = (Y) => {
    const re = Z(Y, v), ze = Z(Y, g);
    return le(le(le(Y, v, re * (C - 1) - ze * P), g, ze * (C - 1) + re * P), $, 0);
  }, F = (Y) => le(_, k(ce(le(Y, v, -u), _))), O = e.volume(t), R = a * Qt * i * i * Math.abs(0.5 - c.kFactor), D = e.topology(I), z = Vs(D), L = A.edges.filter((Y) => Y.faces.some((re) => A.faces[re].name === f.a)).flatMap((Y) => Y.points.map((re) => Z(ce(re, M), $))), U = Math.min(...L), j = Math.max(...L);
  if (Math.abs(e.volume(I) - O) > 3 * R * (j - U) + 1e-5 * O)
    throw new B("kernel-failure", T`The exact kernel folded ${_e(O)} mm³ into ${_e(e.volume(I))} mm³. The model was not changed.`);
  const X = (Y, re) => Y.surface === "cylinder" && wn(Y.radius ?? 0, re, z) && !!Y.axis && Math.abs(Z(ut(Y.axis.direction), $)) > 1 - 1e-9 && dn(At(ce(Y.axis.origin, _), $)) < 1e-5 * z, K = D.faces.map((Y) => X(Y, l) ? "inner" : X(Y, l + i) ? "outer" : "rest"), W = D.faces.map(() => /* @__PURE__ */ new Set());
  for (const Y of D.edges)
    for (const re of Y.faces)
      for (const ze of Y.faces)
        re !== ze && W[re].add(ze);
  const oe = new Set(D.faces.flatMap((Y, re) => K[re] !== "rest" || [...W[re]].some((ze) => K[ze] === "inner") && [...W[re]].some((ze) => K[ze] === "outer") ? [re] : [])), ie = /* @__PURE__ */ new Set(), G = [], H = k(g), te = F(le(M, v, u / 2));
  for (D.faces.forEach((Y, re) => {
    if (!(K[re] !== "rest" || Y.surface !== "plane" || ![...W[re]].some((ze) => K[ze] !== "rest")))
      for (const [ze, mo] of [[H, 0], [Ve(H, -1), -i]])
        Z(Y.normal, ze) > 1 - 1e-7 && Math.abs(Z(ce(Y.point, le(te, H, mo)), ze)) < 1e-5 * z && Z(ce(Y.point, te), k(v)) > -1e-6 * z && G.push(re);
  }); G.length; ) {
    const Y = G.pop();
    ie.has(Y) || oe.has(Y) || (ie.add(Y), G.push(...W[Y]));
  }
  Ay(e, I, (Y) => ie.has(Y) ? 1 : oe.has(Y) ? void 0 : 0) && $e(T("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const Q = new Set(D.faces.flatMap((Y, re) => !ie.has(re) && !oe.has(re) && Y.name ? [Y.name] : [])), ae = (Y) => Xt(n, Y), ge = s.top ? f.a : f.b, Ae = s.top ? f.b : f.a, qe = new Set(D.faces.flatMap((Y, re) => ie.has(re) && Y.name ? [Y.name] : [])), Ge = ae("fbi0"), ee = ae("fbo0"), ne = (Y, re) => {
    const ze = zi(n, Y, [re]);
    return ze.length <= gl && Hn(ze) ? ze : "";
  }, be = D.faces.map((Y, re) => K[re] === "inner" ? Ge : K[re] === "outer" ? ee : ie.has(re) ? Y.name === ge ? ae("fi0") : Y.name === Ae ? ae("fo0") : Y.name && Q.has(Y.name) ? ne("along", Y.name) : null : oe.has(re) && Y.name && (Q.has(Y.name) || qe.has(Y.name)) ? ne("between", Y.name) : null), ue = Ea(e, I, D, n, be), Te = (Y) => ({ origin: F(Y.origin), u: k(Y.u), v: k(Y.v), n: k(Y.n) }), Be = r.regions.map((Y, re) => re !== s.region && qe.has(Y.a) ? { ...Y, frame: Te(Y.frame) } : Y), fe = Be.length, et = r.bends.map((Y) => qe.has(Y.inner) ? { ...Y, axis: F(Y.axis), along: k(Y.along), start: k(Y.start), out: k(Y.out), from: Y.from === s.region ? fe : Y.from, to: Y.to === s.region ? fe : Y.to } : Y), de = Gs(h, N), wt = js(f.flat, Z($, h.u), Z($, h.v)), It = js(f.flat, Z(v, h.u), Z(v, h.v)), pt = ae("fi0"), tt = ae("fo0");
  return Ot.set(ue, {
    ...r,
    regions: [...Be, { feature: n, a: s.top ? pt : tt, b: s.top ? tt : pt, frame: Te(h), flat: f.flat }],
    bends: [...et, { feature: n, inner: Ge, outer: ee, ...c, axis: _, along: $, start: Ve(g, -1), out: v, from: s.region, to: fe, strip: { o: Wr(f.flat, de[0], de[1]), u: wt, v: It, from: U, to: j }, up: s.top }]
  }), ue;
}
function _d(e, t) {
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
function Dy(e) {
  const { size: t, height: n, loops: o } = e;
  if (!o)
    return n !== void 0 ? { kind: "rectangle", width: t, depth: n } : { kind: "circle", radius: t / 2, segments: 64 };
  const s = o.map((i, a) => i.kind === "circle" ? { kind: "circle", id: `l${a}`, center: [i.center[0] * t, i.center[1] * t], radius: i.radius * t, segments: 64 } : { kind: "outline", id: `l${a}`, points: i.points.map(([c, l]) => [c * t, l * t]), ...i.bulges ? { bulges: i.bulges } : {} });
  if (s.length > 1)
    return { kind: "region", loops: s };
  const [r] = s;
  return r.kind === "circle" ? { kind: "circle", center: r.center, radius: r.radius, segments: 64 } : { kind: "outline", points: r.points, ...r.bulges ? { bulges: r.bulges } : {} };
}
function Ly(e, t, n, o, s, r, i) {
  const a = Ro(n), { thickness: c } = a, l = a.regions[r.region], [u, f] = s.at, h = { version: 1, id: "cut", name: "", plane: "XY", profile: Dy(s) }, d = Math.min(0.05, hc / 4), m = e.profile.translate(s.angle ? e.profile.rotate(i(h), s.angle) : i(h), [u, f]), p = e.extrude(i(h), c + 2 * d);
  let b = _o(e, p, Os(h, (S) => Number(S)), `${o}:g`);
  s.angle && (b = e.rotate(b, [0, 0, 1], s.angle));
  const { frame: g } = l, y = Z(At(g.u, g.v), g.n) > 0, w = Ft(e, e.translate(b, [u, f, 0]), g, le(g.origin, g.n, y ? -c - d : d)), M = e.tessellate(e.extrude(m, 1), { tolerance: 0.01, angleDeg: 5 }), x = [];
  for (let S = 0; S < M.indices.length; S += 3) {
    const I = [0, 1, 2].map((N) => {
      const _ = 3 * M.indices[S + N];
      return [M.positions[_], M.positions[_ + 1], M.positions[_ + 2]];
    });
    I.every((N) => Math.abs(N[2]) < 1e-9) && x.push(I.map((N) => Wr(l.flat, N[0], N[1])));
  }
  for (const S of a.bends) {
    if (S.from !== r.region && S.to !== r.region)
      continue;
    const { o: I, u: N, v: _, from: C, to: P } = S.strip, k = (O, R) => [I[0] + O * N[0] + R * _[0], I[1] + O * N[1] + R * _[1]], F = [k(C, 0), k(P, 0), k(P, S.allowance), k(C, S.allowance)];
    x.reduce((O, R) => O + _d(R, F), 0) > 1e-6 && $e(T`This cut-out reaches into the bend of ${t.nodes[S.feature]?.name ?? S.feature}. Move it, or cut it into the flat sheet before that bend (a cut-out may run across the line of a later bend).`);
  }
  const $ = e.volume(n), E = e.subtract(n, w), v = $ - e.volume(E), A = e.profile.area(m) * c;
  if (v > 1e-6 || $e(T("This cut-out misses the sheet.")), v > A * (1 + 1e-5) + 1e-6)
    throw new B("kernel-failure", T`The exact kernel cut ${_e(v)} mm³ out of the sheet instead of at most ${_e(A)} mm³. The model was not changed.`);
  return e.solidCount(E) !== 1 && $e(T("This cut-out would cut the sheet into pieces.")), Vn(n, E);
}
function By(e, t, n, o, s, r) {
  if (s.operation === "sheet") {
    const c = Sy(e, n, s), l = Ot.get(c);
    return Ot.set(c, { ...l, regions: l.regions.map((u) => ({ ...u, feature: o })) }), c;
  }
  Ot.has(n) || Iy(t, o);
  const i = Ro(n);
  if (s.operation === "flange") {
    const c = e.topology(n), u = r.edges().map((f) => bu(i, c, f)).reduce((f, h, d) => ky(e, t, f, o, s, h, d), n);
    return s.cornerRelief ? Oy(e, t, u, o, s.cornerRelief) : u;
  }
  if (s.operation === "hem") {
    const c = e.topology(n);
    return r.edges().map((u) => bu(i, c, u)).reduce((u, f, h) => Cy(e, t, u, o, s, f, h), n);
  }
  const a = () => {
    if (!s.on)
      return { region: 0, top: !0 };
    const { faces: c } = e.topology(n), l = new Set(r.faces([s.on]).map((f) => c[f].name)), u = i.regions.findIndex((f) => l.has(f.a) || l.has(f.b));
    return u < 0 ? $e(T("Choose a flat side of the sheet, not its rim or a bend.")) : { region: u, top: l.has(i.regions[u].a) };
  };
  return s.operation === "bend" ? zy(e, n, o, s, a()) : Ly(e, t, n, o, s, a(), r.profile);
}
function Uy(e, t, n) {
  const o = xn(e, t, { tolerance: 0.02, angleDeg: 5, faces: !0 }), { faces: s } = e.topology(t);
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
      const [l, u] = Gs(a.frame, c);
      return Wr(a.flat, l, u);
    })),
    ...n.bends.map((a) => i(a.feature, a.inner, "cylinder", (c) => {
      const l = ce(c, a.axis), u = Math.min(1, Fy(l, a.start, a.out) / (a.angle * Qt)) * a.allowance, f = Z(l, a.along), { o: h, u: d, v: m } = a.strip;
      return [h[0] + f * d[0] + u * m[0], h[1] + f * d[1] + u * m[1]];
    }))
  ];
}
function jy(e, t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((o, s) => t.slice(s + 1).forEach((r) => {
    if (o.box[0] >= r.box[2] || r.box[0] >= o.box[2] || o.box[1] >= r.box[3] || r.box[1] >= o.box[3])
      return;
    let i = 0;
    const a = /* @__PURE__ */ new Set();
    if (o.triangles.forEach((u, f) => r.triangles.forEach((h, d) => {
      const m = _d(u, h);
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
function Gy(e, t, n, o, s) {
  const r = Ot.get(o), i = e.topology(o), a = t.nodes[n].name, c = r ? { regions: r.regions.map(({ feature: x, a: $, b: E, frame: v }) => ({ feature: x, a: $, b: E, ...v })), defaults: { radius: r.radius, kFactor: r.kFactor } } : {};
  if (s.partsOnly)
    return { id: n, name: a, thickness: r?.thickness ?? 0, size: [0, 0], area: 0, outline: [], bends: [], overlaps: [], ...c };
  const l = r ? Uy(e, o, r) : [], u = r ? jy(t, l) : [], f = r && i.faces.filter((x) => x.name === r.regions[0].b && x.surface === "plane").sort((x, $) => $.area - x.area)[0], h = e.sheetMetal.flatPattern(o, { ...f ? { fixedFace: f.index } : {}, ...r ? {} : { kFactor: s.kFactor ?? Mh } }), d = e.sheetMetal.bends(o);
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
        if (S !== void 0 && !wn(S, E.get(A) ?? 0, S))
          throw new B("kernel-failure", T`The flat pattern is not complete: ${t.nodes[v.feature]?.name ?? v.feature} has ${_e(S)} mm² on the bent part and ${_e(E.get(A) ?? 0)} mm² in the flat.`);
      }
  }
  const m = [], p = h.bends.map((x, $) => {
    const E = d.length === h.bends.length ? d[$]?.axis : void 0, v = E && r?.bends.find((A) => wn(A.radius, x.radius, 1) && Math.abs(Z(ut(E.direction), A.along)) > 1 - 1e-7 && dn(At(ce(E.origin, A.axis), A.along)) < 1e-4);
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
    const x = py(r.regions.map((v, A) => ({ frame: v.frame, flat: v.flat, triangles: l[A]?.triangles ?? [] })), r.bends, r.thickness), $ = (v) => m.indexOf(r.bends[v]), E = (v) => t.nodes[r.regions[v].feature]?.name ?? r.regions[v].feature;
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
function Cd(e, t) {
  const n = [];
  for (let o = t; o && e.nodes[o] && !n.includes(o); ) {
    n.unshift(o);
    const s = e.nodes[o];
    o = s.source ?? s.inputs?.[0];
  }
  return n;
}
const yu = 8, or = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Mu = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], sr = (e) => new B("invalid-input", e), qa = (e) => new B("kernel-failure", e);
function Vy(e, t) {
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
const ps = (e, t) => e.nx * t[0] + e.ny * t[1] + e.c;
function Xy(e, t) {
  let n = [[-t, -t], [t, -t], [t, t], [-t, t]];
  for (const o of e) {
    const s = [];
    if (n.forEach((r, i) => {
      const a = n[(i + 1) % n.length], c = ps(o, r), l = ps(o, a);
      if (c >= 0 && s.push(r), c > 0 && l < 0 || c < 0 && l > 0) {
        const u = c / (c - l);
        s.push([r[0] + (a[0] - r[0]) * u, r[1] + (a[1] - r[1]) * u]);
      }
    }), n = s, n.length < 3)
      return;
  }
  return n.some((o) => Math.max(Math.abs(o[0]), Math.abs(o[1])) > t * 0.999) ? void 0 : n;
}
function Hy(e, t) {
  let n = [0, 1].map((s) => t.reduce((r, i) => r + i[s], 0) / t.length);
  const o = (s) => e.reduce((r, i) => {
    const a = ps(i, s);
    return a > 0 ? r + Math.log(a) : -1 / 0;
  }, 0);
  for (let s = 0; s < 60; s++) {
    let r = 0, i = 0, a = 0, c = 0, l = 0;
    for (const p of e) {
      const b = ps(p, n), g = p.nx / b, y = p.ny / b;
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
const wu = (e, t) => {
  let n = 1;
  for (let o = 0; o < t; o++)
    n = n * (e - o) / (o + 1);
  return n;
}, xu = (e) => e.map((t, n) => {
  let o = 0;
  for (let s = 0; s <= n; s++)
    o += wu(n, s) / wu(e.length - 1, s) * e[s];
  return o;
});
function Ky(e, t, n, o, s) {
  const [r, i] = [0, 1].map((p) => Math.min(...n.map((b) => b[p]))), [a, c] = [0, 1].map((p) => Math.max(...n.map((b) => b[p]))), l = t.length;
  let u = [[1]];
  for (const p of t) {
    const b = ps(p, [r, i]), g = p.nx * (a - r), y = p.ny * (c - i), w = Array.from({ length: u.length + 1 }, () => new Array(u.length + 1).fill(0));
    u.forEach((M, x) => M.forEach(($, E) => {
      w[x][E] += $ * b, w[x + 1][E] += $ * g, w[x][E + 1] += $ * y;
    })), u = w;
  }
  const f = u.map(xu), h = f[0].map((p, b) => xu(f.map((g) => g[b]))), d = o / Hy(t, n), m = [...new Array(l + 1).fill(0), ...new Array(l + 1).fill(1)];
  return e.sheet.nurbs({ degrees: [l, l], knots: [m, m], points: Array.from({ length: l + 1 }, (p, b) => Array.from({ length: l + 1 }, (g, y) => s(r + (a - r) * b / l, i + (c - i) * y / l, h[y][b] * d))) });
}
function Wy(e, t, n, o, s = "") {
  const { faces: r, edges: i } = e.topology(t), a = r[n];
  if (a.surface !== "plane")
    throw sr(T("Only a flat face can be raised to a dome."));
  const c = a.normal, l = Math.abs(c[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], u = Mu(l, c), f = Math.hypot(...u), h = u.map((R) => R / f), d = Mu(c, h), m = i.filter((R) => R.faces.includes(n)), p = m.flatMap((R) => R.points), b = [0, 1, 2].map((R) => (Math.min(...p.map((D) => D[R])) + Math.max(...p.map((D) => D[R]))) / 2), g = b.map((R, D) => R + c[D] * (or(c, a.point) - or(c, b))), y = (R) => {
    const D = R.map((z, L) => z - g[L]);
    return [or(D, h), or(D, d)];
  }, w = Math.max(...p.map((R) => Math.hypot(...y(R)))), M = 1e-6 * Math.max(1, w), x = (R) => {
    const D = R.flatMap((z) => z.points).map(y);
    return Math.hypot(...[0, 1].map((z) => Math.max(...D.map((L) => L[z])) - Math.min(...D.map((L) => L[z]))));
  }, [$, ...E] = Vy(m, 10 * M).sort((R, D) => x(D) - x(R)), v = Math.abs(o), A = (R, D, z) => g.map((L, U) => L + h[U] * R + d[U] * D + c[U] * z);
  let S, I = !E.length, N;
  const [_] = $;
  if ($.every((R) => R.curve === "circle" && R.center && Math.abs(R.radius - _.radius) < M && Math.hypot(...R.center.map((D, z) => D - _.center[z])) < M)) {
    const R = _.radius, D = _.center;
    if (v > R * (1 + 1e-9))
      throw sr(T`A round face takes a dome of at most half a ball, here ${Number(R.toFixed(3))} mm.`);
    const z = (R * R + v * v) / (2 * v), L = (z - v) * Math.sign(o);
    S = e.translate(e.sphere(z), D.map((W, oe) => W - c[oe] * L));
    const U = 2.5 * z + 1, j = e.box([U, U, 2 * v]), X = e.bbox(j), K = Ft(e, e.translate(j, [-(X.min[0] + X.max[0]) / 2, -(X.min[1] + X.max[1]) / 2, (o > 0 ? 0 : -2 * v) - X.min[2]]), { u: h, v: d }, D);
    S = e.intersect(S, K);
  } else {
    const R = $.flatMap((W) => W.points).map(y), D = [];
    for (const W of $) {
      if (W.curve !== "line") {
        I = !1;
        continue;
      }
      const oe = y(W.points[0]), ie = y(W.points.at(-1)), G = Math.hypot(ie[0] - oe[0], ie[1] - oe[1]);
      let H = { nx: (oe[1] - ie[1]) / G, ny: (ie[0] - oe[0]) / G, c: 0 };
      if (H.c = -(H.nx * oe[0] + H.ny * oe[1]), R.reduce((te, Q) => te + ps(H, Q), 0) < 0 && (H = { nx: -H.nx, ny: -H.ny, c: -H.c }), R.some((te) => ps(H, te) < -10 * M))
        throw sr(T("This face has a corner that points inward. A dome needs a round face or one whose corners all point outward."));
      D.some((te) => Math.abs(te.nx - H.nx) + Math.abs(te.ny - H.ny) < 1e-9 && Math.abs(te.c - H.c) < M) || D.push(H);
    }
    const z = D.length < 3 ? void 0 : Xy(D, 1e3 * Math.max(1, w));
    if (!z)
      throw sr(T("A dome needs a round face, or one with at least three straight sides that enclose it."));
    if (D.length > yu)
      throw sr(T`A dome takes a face with at most ${yu} straight sides; this one has ${D.length}.`);
    const L = Ft(e, e.translate(e.extrude(e.profile.polygon([z]), 4 * v), [0, 0, -2 * v]), { u: h, v: d }, g), U = Ft(e, e.extrude(e.profile.polygon([z]), 1), { u: h, v: d }, g), j = e.sheet.facesOf(U, e.topology(U).faces.filter((W) => or(W.normal, c) < -0.999).map((W) => W.index)), X = e.sheet.trim(Ky(e, D, z, o, A), L, "inside"), K = e.sheet.stitch([j, X], { tolerance: Math.max(1e-5, 1e-6 * w) });
    if (K.kind !== "solid")
      throw qa(T("The exact kernel could not close the dome over this face."));
    S = K.solid, N = X;
  }
  S = e.nameFaces(S, e.topology(S).faces.map((R) => R.surface === "plane" ? null : s || null)), I || (S = e.intersect(S, e.sheet.thicken(e.sheet.facesOf(t, [n]), Math.sign(o) * 1.5 * v)));
  const C = e.volume(t), P = e.volume(S), k = (R) => !!R && e.isValid(R) && e.solidCount(R) === e.solidCount(t) && (e.volume(R) - C) * o > 0;
  let F;
  try {
    F = o > 0 ? e.union(t, S) : e.subtract(t, S);
  } catch (R) {
    if (!(R instanceof B))
      throw R;
  }
  if (!k(F) && I && N)
    try {
      const R = e.sheet.stitch([e.sheet.facesOf(t, r.map((D) => D.index).filter((D) => D !== n)), N], { tolerance: Math.max(1e-5, 1e-6 * w) });
      if (R.kind === "solid" && Math.abs(e.volume(R.solid) - C - Math.sign(o) * P) < 1e-6 * Math.max(1, P)) {
        const D = new Set(r.map((z) => z.name));
        F = e.nameFaces(R.solid, e.topology(R.solid).faces.map((z) => z.surface === "plane" || z.name && D.has(z.name) ? z.name : s || null));
      }
    } catch (R) {
      if (!(R instanceof B))
        throw R;
    }
  const O = F ? e.volume(F) - C : 0;
  if (!k(F))
    throw qa(o > 0 ? T("The exact kernel could not join this dome to the body.") : T("This hollow is too deep: it would cut the body apart."));
  if (o < 0 && Math.abs(O + P) > 1e-6 * Math.max(1, P))
    throw qa(T("This hollow is too deep: it would break through the body."));
  return F;
}
const _t = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function Dl(e, t, n, o, s) {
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
function Od(e, t, n, o) {
  const { min: s, max: r } = e.bbox(t), i = s.map((p, b) => (p + r[b]) / 2), a = Math.hypot(...o), c = o.map((p) => p / a), l = _t(c, n) - _t(c, i), u = 4 * (Math.hypot(...r.map((p, b) => p - s[b])) + Math.abs(l) + 1);
  let f = e.box([u, u, u]);
  const h = e.bbox(f);
  f = e.translate(f, [-(h.min[0] + h.max[0]) / 2, -(h.min[1] + h.max[1]) / 2, -h.min[2]]);
  const d = [-c[1], c[0], 0], m = Math.hypot(...d);
  return m > 1e-12 ? f = e.rotate(f, d.map((p) => p / m), Math.atan2(m, c[2]) * 180 / Math.PI) : c[2] < 0 && (f = e.rotate(f, [1, 0, 0], 180)), e.translate(f, i.map((p, b) => p + c[b] * l));
}
function Oc(e, t) {
  const n = zi(e, "along", [t]);
  return n.length <= gl && Hn(n) ? n : t;
}
const ea = (e, t) => {
  if (!t)
    return !1;
  try {
    const n = e.nodes[Ip(t).node];
    return n?.kind === "exact-feature" && (n.operation === "split-faces" || n.operation === "mark");
  } catch {
    return !1;
  }
};
function Or(e, t) {
  const n = /* @__PURE__ */ new Set(), o = (s) => {
    if (n.has(s))
      return !1;
    n.add(s);
    const r = e.nodes[s];
    return !!r && (r.kind === "exact-feature" && !r.suppressed && (r.operation === "split-faces" || r.operation === "mark") || Fo(r).some(o));
  };
  return o(t);
}
function qy(e, t, n, o) {
  const s = e.topology(n).faces;
  let r = o;
  for (const i of s) {
    if (i.surface !== "plane" || !ea(t, i.name))
      continue;
    const { faces: a } = e.topology(r);
    if (a.some((l) => l.name === i.name))
      continue;
    const c = a.filter((l) => l.surface === "plane" && _t(l.normal, i.normal) > 1 - 1e-9 && Math.abs(_t(i.normal, l.point) - _t(i.normal, i.point)) < 1e-6).map((l) => l.index);
    if (c.length)
      try {
        const l = () => e.sheet.facesOf(n, [i.index]);
        r = Dl(e, r, c, e.union(e.sheet.thicken(l(), 1), e.sheet.thicken(l(), -1)), () => i.name);
      } catch (l) {
        if (!(l instanceof B))
          throw l;
      }
  }
  return r;
}
function Fd({ faces: e, edges: t }, n) {
  const o = Math.hypot(...n), s = n.map((c) => c / o), r = e.filter((c) => c.surface === "plane" && _t(c.normal, s) > 1 - 1e-9), i = Math.max(...r.map((c) => _t(c.point, s))), a = new Set(r.filter((c) => _t(c.point, s) > i - 1e-6).map((c) => c.index));
  return { faceIndices: [...a], edgeIndices: t.filter((c) => c.faces.some((l) => a.has(l)) && !c.faces.every((l) => a.has(l))).map((c) => c.index) };
}
function Yy(e, t, n) {
  const { faces: o, edges: s } = e.topology(n), r = (i) => Number(i.toFixed(6)) + 0;
  return s.filter((i) => i.faces.length === 2 && i.faces[0] !== i.faces[1] && i.faces.some((a) => ea(t, o[a].name))).slice(0, Tp).map((i) => i.points.slice(0, 1e3).flatMap((a) => [...a].map(r))).filter((i) => i.length >= 6);
}
function Zy(e, { faces: t, edges: n }, o) {
  const s = new Set(o), r = (i, a) => t[i].surface === "plane" && t[a].surface === "plane" && _t(t[i].normal, t[a].normal) > 1 - 1e-9 && Math.abs(_t(t[i].normal, t[i].point) - _t(t[i].normal, t[a].point)) < 1e-6;
  return o.filter((i) => n.some((a) => {
    if (a.faces.length !== 2 || !a.faces.includes(i))
      return !1;
    const c = a.faces[0] === i ? a.faces[1] : a.faces[0];
    return c !== i && !s.has(c) && r(i, c) && (ea(e, t[i].name) || ea(e, t[c].name));
  }));
}
function Jy(e, t, n, o) {
  const s = [], { faces: r } = e.topology(t), i = n.map((c) => {
    const { name: l, normal: u, point: f } = r[c], h = e.sheet.thicken(e.sheet.facesOf(t, [c]), o), d = _t(u, f) + o;
    return s.push([l, u, d]), e.nameFaces(h, e.topology(h).faces.map((m) => m.surface === "plane" && Math.abs(Math.abs(_t(m.normal, u)) - 1) < 1e-9 && Math.abs(_t(m.point, u) - d) < 1e-6 ? l : null));
  }), a = o > 0 ? e.union(t, ...i) : e.subtract(t, ...i);
  if (!e.isValid(a) || e.solidCount(a) !== e.solidCount(t) || !((e.volume(a) - e.volume(t)) * o > 0) || !s.every(([c, l, u]) => e.topology(a).faces.some((f) => f.name === c && Math.abs(_t(f.point, l) - u) < 1e-6)))
    throw new B("kernel-failure", o > 0 ? T("The face cannot grow that far: a neighbouring face ends before it.") : T("The face cannot go in that far: it would go through the body."));
  return a;
}
const ii = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], vu = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function Qy(e, t, n, o) {
  if (!(e instanceof B))
    return e;
  const { code: s, message: r } = e, i = (c) => new B(s, c, { cause: e }), a = /^Rail (\d+) does not touch the outline of section (\d+): it passes ([\d.e+-]+) mm/.exec(r);
  return a ? i(T`“${n[Number(a[1]) - 1]}” passes ${Number(a[3]).toPrecision(2)} mm from the outline of “${t[Number(a[2]) - 1]}”. A guide curve must touch every outline.`) : /runs through itself/.test(r) ? i(o ? T("The ring would run through itself. Put the sketches in order round it, or add one between.") : T("The loft would run through itself. Put the sketches in order from one end to the other, hold the direction less strongly, or move them further apart.")) : /same centre/.test(r) ? i(T("Two neighbouring sketches have the same centre. Move one of them, or give it an offset.")) : /more than three rails/.test(r) ? i(T("Sketches with holes take up to three guide curves.")) : e;
}
function e2(e, t, n, o) {
  return (s, r) => {
    const i = e.topology(o(s)).faces.filter((h) => h.name === r), a = bl(t, s, r, Sr(i, () => Oo(t, r))), { m: c, d: l } = Np(t, n, s), u = (h) => [0, 1, 2].map((d) => c[3 * d] * h[0] + c[3 * d + 1] * h[1] + c[3 * d + 2] * h[2]), f = (h) => {
      const d = Math.hypot(...h);
      return h.map((m) => m / d);
    };
    return { origin: u(a.origin).map((h, d) => h + l[d]), u: f(u(a.u)), v: f(u(a.v)), n: f(u(a.n)) };
  };
}
function t2(e, t, { origin: n, u: o, v: s }) {
  const { min: r, max: i } = e.profile.bounds(t), a = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2;
  return n.map((l, u) => l + o[u] * a + s[u] * c);
}
function n2(e, t, n, o, s, r) {
  const i = Pp(n, t, e2(e, t, n.id, r)), { guides: a, start: c, end: l, straight: u, ring: f } = i, h = i.sections.map((w) => ({ sketch: w.sketch, frame: w.frame })), d = h.map(({ sketch: w }) => o(w)), m = (w) => w === void 0 ? void 0 : { direction: "normal", magnitude: w }, p = m(c), b = m(l);
  let g;
  try {
    g = e.loft(h.map(({ frame: w }, M) => ({ profile: d[M], at: w.origin, normal: w.n, xAxis: w.u })), { pairing: "closest", ...f ? { closed: !0 } : {}, ...u ? { ruled: !0 } : {}, ...a.length ? { rails: a.map((w) => w.path) } : {}, ...p ? { startTangent: p } : {}, ...b ? { endTangent: b } : {} });
  } catch (w) {
    throw Qy(w, h.map((M) => M.sketch.name), a.map((M) => M.sketch.name), f);
  }
  const y = e.topology(g).faces;
  if (f && y.some((w) => w.surface === "plane" && h.some(({ frame: { origin: M, n: x } }, $) => Math.abs(ii(w.normal, x)) > 1 - 1e-9 && Math.abs(ii(vu(w.point, M), x)) < 1e-9 && e.profile.area(d[$]) <= w.area * (1 + 1e-6))))
    throw new B("kernel-failure", T("The loft did not close into a ring. It was not used."));
  if (!f)
    for (const w of [0, h.length - 1]) {
      const { frame: { origin: M, n: x }, sketch: $ } = h[w], E = e.profile.area(d[w]), v = Math.sqrt(E), A = y.filter((S) => S.surface === "plane" && Math.abs(ii(S.normal, x)) > 1 - 1e-9 && Math.abs(ii(vu(S.point, M), x)) < 1e-6 * Math.max(1, v));
      if (Math.abs(A.reduce((S, I) => S + I.area, 0) - E) > 1e-5 * E)
        throw new B("kernel-failure", T`The loft does not end in the outline of “${$.name}”. It was not used.`);
    }
  return s ? fy(e, g, h.map(({ sketch: w, frame: M }, x) => ({ frame: M, source: s(w), middle: t2(e, d[x], M) })), "", f && (u ? "straight" : "smooth")) : g;
}
function Rd(e, t, n, o) {
  return e.scope(() => {
    const s = e.bbox(t), r = (g) => new B("invalid-input", g);
    let i;
    try {
      i = kp(n, s);
    } catch (g) {
      throw r(g instanceof Error ? g.message : String(g));
    }
    const a = (g) => {
      const y = o(g);
      if (!y)
        throw r(Jr.empty());
      return y;
    }, c = a(i.tool), l = i.probes.map(a), u = e.volume(t);
    let f;
    try {
      f = e.components(e.subtract(c, t));
    } catch (g) {
      throw g instanceof Error && /empty|nothing/i.test(g.message) ? r(Jr.empty()) : g;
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
      throw r(Jr.empty());
    if (d.some((g) => _p(e.bbox(g), s)))
      throw r(Jr.open());
    const m = e.union(t, ...d), p = d.reduce((g, y) => g + e.volume(y), u), b = e.volume(m);
    if (!e.isValid(m) || e.solidCount(m) > e.solidCount(t) || Math.abs(b - p) > 1e-6 * p)
      throw new B("kernel-failure", `The rib did not join the body (volume ${b}, expected ${p}).`);
    return m;
  });
}
const Pn = 5, o2 = 16, s2 = (e, t) => [e * Math.cos(t), e * Math.sin(t)];
function zd(e, t) {
  const n = Math.max(2, Math.ceil(e * o2 - 1e-9)), o = n + Pn - 1, s = [...Array(Pn + 1).fill(0), ...Array.from({ length: n - 1 }, (c, l) => (l + 1) / n), ...Array(Pn + 1).fill(1)], r = Array.from({ length: o + 1 }, (c, l) => s.slice(l + 1, l + 1 + Pn).reduce((u, f) => u + f, 0) / Pn), i = r.map((c) => {
    let l = Pn;
    for (; l < o && c >= s[l + 1]; )
      l++;
    const u = [1];
    for (let f = 1; f <= Pn; f++) {
      let h = 0;
      for (let d = 0; d < f; d++) {
        const m = s[l + d + 1] - c, p = c - s[l + 1 - f + d], b = u[d] / (m + p);
        u[d] = h + m * b, h = p * b;
      }
      u[f] = h;
    }
    return new Map(u.map((f, h) => [l - Pn + h, f]));
  }), a = r.map((c) => t.map((l) => l(c)));
  for (let c = 0; c <= o; c++) {
    const l = i[c], u = l.get(c);
    for (let f = c + 1; f <= Math.min(o, c + Pn); f++) {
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
function Dd(e, t, n, o) {
  const s = Math.max(1, Math.ceil(Math.abs(o - n) / (Math.PI / 2) - 1e-9)), r = (o - n) / s / 2, i = Math.cos(r), a = (f, h) => {
    const d = s2(f, h);
    return [e[0] + d[0], e[1] + d[1]];
  }, c = [a(t, n)], l = [1], u = [0, 0, 0];
  for (let f = 0; f < s; f++) {
    const h = n + r * (2 * f + 1);
    c.push(a(t / i, h), a(t, h + r)), l.push(i, 1), u.push(f + 1, f + 1);
  }
  return u.push(s), { degree: 2, knots: u, points: c, weights: l };
}
function r2(e, t, n, o) {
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
function Ld(e, t, n, o) {
  const s = e.sheet.stitch(t, { tolerance: 1e-5 * Math.max(1, n) });
  if (s.kind !== "solid")
    throw new B("kernel-failure", "The faces of the helical body did not close to a solid.");
  const { solid: r } = s, i = e.volume(r);
  if (!e.isValid(r) || !(i > 0) || o !== void 0 && !(Math.abs(i / o - 1) <= 2e-5))
    throw r.dispose(), new B("kernel-failure", `The helical body came out wrong (volume ${i}${o === void 0 ? "" : `, expected ${o}`}).`);
  return r;
}
function Bd(e, t) {
  const n = e.extrude(t, 1), o = e.topology(n).faces.find((s) => s.surface === "plane" && s.normal[2] < -0.999);
  if (!o)
    throw new B("kernel-failure", "The end face of the helical body could not be made.");
  return e.sheet.facesOf(n, [o.index]);
}
const Ud = (e) => e * 180 / Math.PI, lr = 2;
function i2(e, t) {
  return e.scope(() => {
    const { crestRadius: n, rootRadius: o, crest: s, root: r, pitch: i, from: a, to: c, left: l } = t, u = l ? -1 : 1, f = 2 * Math.PI / i, h = s / 2, d = (i - r) / 2, m = e.translate(e.box([4 * n, 4 * n, c - a]), [0, 0, (a + c) / 2]), p = [[n, -h, n, h], [n, h, o, d], [o, d, o, d + r], [o, -d, n, -h]], b = i / lr, g = (N) => (N % b + b) % b, y = [a, c].flatMap((N) => [h, -h, d, -d].map((_) => g(N + _))).sort((N, _) => N - _);
    let w = 0, M = -1;
    y.forEach((N, _) => {
      const C = _ + 1 < y.length ? y[_ + 1] : y[0] + b;
      C - N > M && (M = C - N, w = g((N + C) / 2));
    });
    const x = u * 2 * Math.PI / lr, { knots: $, values: [E, v, A] } = zd(1 / lr, [(N) => Math.cos(x * N), (N) => Math.sin(x * N), (N) => b * N]), S = [];
    for (const [N, _, C, P] of p) {
      const k = Math.min(_, P), F = Math.max(_, P);
      for (let O = Math.floor((a - F - w) / b) - 1; w + O * b + k < c; O++) {
        const R = w + O * b;
        if (R + b + F <= a)
          continue;
        const D = u * R * f, z = Math.cos(D), L = Math.sin(D), U = e.sheet.nurbs({ degrees: [1, Pn], knots: [[0, 0, 1, 1], $], points: [[N, _], [C, P]].map(([j, X]) => E.map((K, W) => [j * (z * K - L * v[W]), j * (L * K + z * v[W]), R + X + A[W]])) });
        S.push(R + k > a && R + b + F < c ? U : e.sheet.trim(U, m, "inside"));
      }
    }
    const I = (N) => {
      const _ = [];
      for (const [P, k, F, O] of p) {
        const R = [k, ...Array.from({ length: lr + 2 }, (D, z) => N - (w + b * (Math.ceil((N - k - w) / b) - z))).filter((D) => D > k && D < O), O];
        for (let D = 0; D + 1 < R.length; D++) {
          const [z, L] = [R[D], R[D + 1]], U = (j) => P + (F - P) * (j - k) / (O - k);
          _.push(P === F ? Dd([0, 0], P, z * f, L * f) : r2(U(z), z * f, U(L), L * f));
        }
      }
      _.forEach((P, k) => {
        _[(k + 1) % _.length].points[0] = P.points[P.points.length - 1];
      });
      const C = Bd(e, e.profile.path(_[0].points[0], _.map((P) => ({ kind: "nurbs", ...P }))));
      return e.sheet.translate(e.sheet.rotate(u > 0 ? e.sheet.mirror(C, [0, 1, 0]) : C, [0, 0, 1], Ud(u * N * f)), [0, 0, N]);
    };
    return Ld(e, [...S, I(a), I(c)], n, Op(t));
  });
}
function a2(e, t) {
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
      const m = Dd(c, s.radius, h + u * d / f, h + u * (d + 1) / f);
      s.closed || (d || (m.points[0] = i), d === f - 1 && (m.points[m.points.length - 1] = a)), o.push(m);
    }
  }
  return o;
}
function ta(e, t, n) {
  const o = e.profile.bounds(t);
  return Cp(n, o.min, o.max), e.scope(() => {
    const { turns: s, pitch: r } = n, i = n.left ? -1 : 1, a = (m) => i * 2 * Math.PI * s * m, c = (m) => Fp(n, m), l = (m) => wh(n, c(m)), u = a2(e, t), f = Math.max(1, Math.ceil(s * lr - 1e-9)), h = [];
    for (let m = 0; m < f; m++) {
      const p = (E) => (m + E) / f, { knots: b, values: [g, y, w, M, x, $] } = zd(s / f, [(E) => Math.sin(a(p(E))), (E) => c(p(E)) * Math.cos(a(p(E))), (E) => c(p(E)) * Math.sin(a(p(E))), (E) => l(p(E)), (E) => r * s * p(E), (E) => Math.cos(a(p(E)))]);
      for (const E of u)
        h.push(e.sheet.nurbs({ degrees: [E.degree, Pn], knots: [E.knots, b], points: E.points.map(([v, A]) => $.map((S, I) => [y[I] + v * S, w[I] + v * g[I], x[I] + A * M[I]])), weights: E.weights ? E.weights.map((v) => $.map(() => v)) : null }));
    }
    const d = (m) => {
      const p = e.sheet.rotate(Bd(e, e.profile.translate(l(m) === 1 ? t : e.profile.scale(t, [1, l(m)]), [c(m), 0])), [1, 0, 0], 90);
      return e.sheet.translate(e.sheet.rotate(p, [0, 0, 1], Ud(a(m))), [0, 0, r * s * m]);
    };
    return Ld(e, [...h, d(0), d(1)], Math.max(n.radius, n.endRadius));
  });
}
function c2(e, t, n) {
  const o = (s) => t[s % t.length];
  return e.profile.path(o(n[0].from), n.map(({ from: s, sides: r, arc: i, spline: a, starts: c, ends: l }) => {
    const u = o(s + r);
    return i ? { kind: "arc", via: o(s + (r >> 1)), to: u } : a ? { kind: "spline", through: Array.from({ length: r }, (f, h) => o(s + h + 1)), ...c ? { startTangent: c } : {}, ...l ? { endTangent: l } : {} } : { kind: "line", to: u };
  }));
}
function Ll(e, t) {
  const n = (i, [a, c]) => "circle" in i ? Math.hypot(a - i.circle.at[0], c - i.circle.at[1]) < i.circle.radius : i.points.reduce((l, [u, f], h) => {
    const [d, m] = i.points[(h + 1) % i.points.length];
    return f > c != m > c && a < (d - u) * (c - f) / (m - f) + u ? !l : l;
  }, !1), o = (i) => "circle" in i ? [i.circle.at[0] + i.circle.radius, i.circle.at[1]] : i.points[0], s = t.map((i) => ({ loop: i, depth: t.filter((a) => a !== i && n(a, o(i))).length })).sort((i, a) => i.depth - a.depth);
  let r;
  for (const { loop: i, depth: a } of s) {
    const c = "circle" in i ? e.profile.translate(e.profile.circle(i.circle.radius), i.circle.at) : i.curves ? c2(e, i.points, i.curves) : e.profile.polygon([i.points]);
    r = r ? a % 2 ? e.profile.subtract(r, c) : e.profile.union(r, c) : c;
  }
  return r;
}
const Fc = (e, t, n) => n === 2 ? t : e.rotate(t, [1, 1, 1], n === 0 ? 120 : 240);
function l2(e, t, n) {
  const { radius: o, pitch: s, turns: r, left: i } = t, a = i ? -1 : 1, c = s / (2 * Math.PI), l = { radius: o, endRadius: o, pitch: s, turns: r, left: i, segments: 48 }, u = e.profile.circle(n), f = (1.5 * n * c / o + 0.05 * n) / (o - n), h = (f * (o + n)) ** 2 / (2 * o), d = Math.min(1.2 * n, s * o / Math.hypot(o, c) / 2);
  if (!(d > 1.02 * n + h))
    return ta(e, u, l);
  const m = e.translate(e.rotate(ta(e, u, { ...l, turns: r + f / Math.PI }), [0, 0, 1], -a * f * 180 / Math.PI), [0, 0, -f * c]), p = 2 * f * (o + n) + n / 2, b = (g) => e.translate(e.rotate(e.translate(e.box([2 * d, p, 2 * d]), [0, g * p / 2, 0]), [1, 0, 0], Math.atan2(c, a * o) * 180 / Math.PI), [o, 0, 0]);
  return e.subtract(m, b(-1), e.translate(e.rotate(b(1), [0, 0, 1], a * r * 360), [0, 0, r * s]));
}
function jd(e, t) {
  const { radius: n, pitch: o, turns: s, left: r, start: i, base: a, section: c } = t, l = (d) => {
    const m = i ? e.rotate(d, [0, 0, 1], i * 180 / Math.PI) : d;
    return a ? e.translate(m, [0, 0, a]) : m;
  }, u = () => Ll(e, "loops" in c ? c.loops.map((d) => Dp(d, 1e-5 * Math.max(1, n))) : []);
  if (!o)
    return l(e.revolve("wire" in c ? e.profile.translate(e.profile.circle(c.wire), [n, 0]) : u(), s * 360));
  if ("wire" in c)
    return l(l2(e, t, c.wire));
  const f = { radius: n, endRadius: n, pitch: o, turns: s, left: r }, h = e.profile.polygon(c.loops.map((d) => d.map(([m, p]) => [m - n, p / wh(f, n)])));
  return l(ta(e, h, f));
}
function f2(e) {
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
function u2(e, t, n) {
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
        const N = I[0] - S[0], _ = I[1] - S[1], C = Math.max(0, Math.min(1, ((w - S[0]) * N + (v - S[1]) * _) / (N * N + _ * _))), P = Math.hypot(w - S[0] - C * N, v - S[1] - C * _);
        P < $.d && ($ = { d: P, turn: E, id: A });
      }
    }
    return `l${Math.max(0, Math.min(h - 1, Math.floor((x + $.turn) / r * h)))}.${$.id}`;
  }));
}
function h2({ steps: e, section: t }) {
  const n = (o) => Math.sin(2 * Math.PI / o) / (2 * Math.PI / o);
  return 1 / n(e) / n("wire" in t ? t.sides : Math.max(16, ...t.loops.map((o) => o.length)));
}
function d2(e, t, n) {
  const o = yl(t, n);
  if (!(o?.kind !== "layers" && o?.kind !== "wound"))
    try {
      let s = 0;
      for (let c = 0; c < n.length; c += 3) {
        const [l, u, f] = [0, 1, 2].map((h) => [0, 1, 2].map((d) => t[3 * n[c + h] + d]));
        s += (l[0] * (u[1] * f[2] - u[2] * f[1]) + l[1] * (u[2] * f[0] - u[0] * f[2]) + l[2] * (u[0] * f[1] - u[1] * f[0])) / 6;
      }
      if (o.kind === "wound") {
        const c = jd(e, o), l = e.volume(c) / s;
        return l > 1 - 1e-3 && l < h2(o) + 1e-3 ? u2(e, c, o) : void 0;
      }
      let r = 0;
      const i = o.layers.map(({ from: c, to: l, loops: u }, f) => {
        for (const h of u)
          r += (l - c) * ("circle" in h ? (Math.PI - h.circle.sides / 2 * Math.sin(2 * Math.PI / h.circle.sides)) * h.circle.radius ** 2 : h.curves ? zp(h.points, h.curves).area : 0);
        return e.translate(_o(e, e.extrude(Ll(e, u), l - c), f2(u), o.layers.length > 1 ? `l${f}.` : ""), [0, 0, c]);
      }), a = i.length > 1 ? e.union(i[0], ...i.slice(1)) : i[0];
      return Math.abs(e.volume(a) - s) > r * 1.01 + 1e-6 * s ? void 0 : Fc(e, a, o.axis);
    } catch (s) {
      if (s instanceof B)
        return;
      throw s;
    }
}
function m2(e, t, n, o = !1) {
  let s;
  try {
    s = o ? { kind: "faces", ...xh(t, n) } : Rp(t, n);
  } catch (r) {
    throw new B("unsupported", r instanceof Error ? r.message : String(r), { cause: r });
  }
  if (s.kind === "turned") {
    const r = e.revolve(e.profile.polygon(s.contours), 360);
    return Fc(e, s.at.some((i) => i !== 0) ? e.translate(r, [s.at[0], s.at[1], 0]) : r, s.axis);
  }
  if (s.kind === "wound")
    return jd(e, s);
  if (s.kind === "layers") {
    const [r, ...i] = s.layers.map(({ from: a, to: c, loops: l }) => e.translate(e.extrude(Ll(e, l), c - a), [0, 0, a]));
    return Fc(e, i.length ? e.union(r, ...i) : r, s.axis);
  }
  return e.polyhedron(s.points, s.faces.map((r) => r.holes.length ? r : r.outer), { tolerance: 2e-5 });
}
const p2 = 1e-4;
function g2(e) {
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
const b2 = (e) => e.transform.position.every((t) => !t) && e.transform.rotation.every((t) => !t) && e.transform.scale.every((t) => t === 1);
function Gd(e, t) {
  const n = e.nodes[t];
  if (n.kind !== "boolean" || n.operation !== "union" || n.useHoleRoles)
    return;
  const o = [], s = [], r = (i) => {
    const a = e.nodes[i], c = a.kind === "mesh" && !a.surface ? g2(a) : void 0;
    c ? o.push(c) : a.kind === "boolean" && a.operation === "union" && !a.useHoleRoles && b2(a) ? a.inputs.forEach(r) : s.push(i);
  };
  return n.inputs.forEach(r), { boxes: o, others: s };
}
function Vd(e, t) {
  const n = Gd(e, t)?.boxes;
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
      return f[b] ? m + Math.sign(m - g) * p2 : m;
    }) };
  }
  return { ...e, nodes: a };
}
function $u(e, t) {
  let n = e;
  const o = /* @__PURE__ */ new Set(), s = (r) => {
    o.has(r) || !n.nodes[r] || (o.add(r), n = Vd(n, r) ?? n, Fo(n.nodes[r]).forEach(s));
  };
  return s(t), n;
}
const y2 = 8, M2 = 2e6;
function w2(e, t = 1e-6) {
  const n = [0, 1, 2].map((y) => e.flatMap((w) => [w.lo[y], w.hi[y]]).sort((w, M) => w - M).reduce((w, M) => ((!w.length || M - w[w.length - 1] > t) && w.push(M), w), [])), o = n.map((y) => y.length - 1);
  if (o.some((y) => y < 1) || o[0] * o[1] * o[2] > M2)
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
          for (let _ = 0; _ < x; _++) {
            const C = [0, 0, 0];
            C[y] = E, C[w] = _, C[M] = N;
            const P = i(C);
            C[y] = E - 1;
            const k = i(C);
            (v ? k && !P : P && !k) && (A[N * x + _] = v ? k : P, S = !0);
          }
        if (!S)
          continue;
        const I = new Int32Array(x * $).fill(-1);
        for (let N = 0; N < A.length; N++) {
          if (!A[N] || I[N] >= 0)
            continue;
          const _ = [N];
          I[N] = N;
          let C = A[N];
          for (let L = 0; L < _.length; L++) {
            const U = _[L] % x, j = (_[L] - U) / x;
            C = Math.min(C, A[_[L]]);
            for (const [X, K] of [[U - 1, j], [U + 1, j], [U, j - 1], [U, j + 1]])
              X >= 0 && K >= 0 && X < x && K < $ && A[K * x + X] && I[K * x + X] < 0 && (I[K * x + X] = N, _.push(K * x + X));
          }
          const P = /* @__PURE__ */ new Map(), k = (L, U) => U * (x + 1) + L, F = (L, U) => L >= 0 && U >= 0 && L < x && U < $ && I[U * x + L] === N;
          let O = !1;
          const R = (L, U) => {
            P.has(L) && (O = !0), P.set(L, U);
          };
          for (const L of _) {
            const U = L % x, j = (L - U) / x;
            F(U, j - 1) || R(k(U, j), k(U + 1, j)), F(U + 1, j) || R(k(U + 1, j), k(U + 1, j + 1)), F(U, j + 1) || R(k(U + 1, j + 1), k(U, j + 1)), F(U - 1, j) || R(k(U, j + 1), k(U, j));
          }
          if (O)
            return;
          let D = [];
          const z = [];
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
              const [ie, G] = j(U[(oe || U.length) - 1]), [H, te] = j(W), [Q, ae] = j(U[(oe + 1) % U.length]), ge = [0, 0, 0];
              X += H * ae - Q * te, ge[y] = E, ge[w] = H, ge[M] = te;
              const Ae = h(ge);
              return (H - ie) * (ae - te) !== (te - G) * (Q - H) && f.add(Ae), Ae;
            });
            v || K.reverse(), X > 0 ? D = K : z.push(K);
          }
          u.push({ outer: D, holes: z, box: C - 1, side: 2 * y + v });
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
function x2(e, t, n) {
  const o = w2(t);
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
    const u = e.nameFaces(a, r.map(({ box: f, side: h }) => Xt(t[f].id, `p${h}.6`)));
    return e.nameFaces(u, Qi(e.topology(u)));
  } catch (a) {
    if (a instanceof B)
      return;
    throw a;
  }
}
const lt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], at = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], cs = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Rt = (e) => Math.hypot(e[0], e[1], e[2]), Rc = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Co = (e) => Rc(e, 1 / (Rt(e) || 1));
function v2(e, { edges: t, faces: n }, o, s, r) {
  const i = t[o];
  if (i?.curve !== "line" || i.faces.length !== 2)
    return;
  const a = r ? i.faces.map((P) => r(P)) : void 0, c = a && (a[0] ?? (a[1] && [a[1][1], a[1][0]]));
  if (r && (!c || a[0] && a[1]))
    return;
  const [l, u] = c ?? [s, s], [f, h] = i.faces.map((P) => n[P]);
  if (f.surface !== "plane" || h.surface !== "plane")
    return;
  const d = i.points[0], m = i.points[i.points.length - 1], p = Rt(lt(m, d)), b = Co(lt(m, d)), g = 1e-6 * Math.max(1, p);
  let y = 0;
  const w = [0, 0];
  for (const [P, k, F] of [[0, d, Rc(b, -1)], [1, m, b]]) {
    let O = !0;
    for (const [R, D] of t.entries()) {
      if (R === o)
        continue;
      const z = D.points, L = z.length - 1, U = Rt(lt(z[0], k)) < g ? 0 : Rt(lt(z[L], k)) < g ? L : -1;
      if (U < 0 || L < 1)
        continue;
      const j = Co(lt(z[U ? L - 1 : 1], z[U]));
      D.curve !== "line" && at(j, F) > 0.9 && !D.faces.some((X) => i.faces.includes(X)) ? (y++, w[P] = Math.max(w[P], ...z.map((X) => at(lt(X, k), F)))) : Math.abs(at(j, F)) > 1e-3 && (O = !1);
    }
    if (!w[P] && !O)
      return;
  }
  if (!y)
    return;
  const M = (P, k) => {
    const F = Co(cs(P.normal, b));
    return at(F, k.normal) < 0 ? F : Rc(F, -1);
  }, x = M(f, h), $ = M(h, f);
  if (!(at(x, h.normal) < -1e-3) || !(at($, f.normal) < -1e-3))
    return;
  const E = at(cs(x, $), b) < 0, v = x, A = cs(b, v), S = (P) => [at(P, v), at(P, A)], I = (P, k) => [x[0] * P + $[0] * k, x[1] * P + $[1] * k, x[2] * P + $[2] * k], N = Math.max(0.01, Math.min(l, u) * 0.05), _ = [I(l + N, -N * u / l), I(-N * l / u, u + N), I(-N * Math.max(1, l / u), -N * Math.max(1, u / l))].map(S), C = e.extrude(e.profile.polygon([E ? [..._].reverse() : _]), p + w[0] + w[1] + (w[0] ? N : 0) + (w[1] ? N : 0));
  return Pi(e, C, v, A, b, [0, 1, 2].map((P) => d[P] - b[P] * (w[0] + (w[0] ? N : 0))));
}
function $2({ edges: e }, t) {
  const n = [];
  for (const [o, s] of e.entries()) {
    if (!s.faces.includes(t))
      continue;
    const r = s.points, i = s.closed ? [] : [r[0], r[r.length - 1]], a = 1e-5 * Math.max(1, ...r[0].map(Math.abs)), c = n.filter((l) => l.ends.some((u) => i.some((f) => Rt(lt(u, f)) < a)));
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
const E2 = (e, t) => e.slice(1).reduce((n, o, s) => {
  const r = e[s], i = lt(o, r), a = at(i, i), c = a ? Math.max(0, Math.min(1, at(lt(t, r), i) / a)) : 0;
  return Math.min(n, Rt(lt(t, [r[0] + i[0] * c, r[1] + i[1] * c, r[2] + i[2] * c])));
}, 1 / 0);
function Xd(e, t, n, o, s = !1, r = 0) {
  const i = [], a = /* @__PURE__ */ new Set();
  for (const [c, l] of t.faces.entries()) {
    if (l.surface !== "plane" || !t.edges.some((f, h) => f.curve !== "line" && f.curve !== "circle" && f.faces.includes(c) && n.includes(h)))
      continue;
    const u = $2(t, c);
    for (const [f, h] of u.entries())
      if (h.every((d) => n.includes(d) && !a.has(d))) {
        const d = S2(e, t, c, h, o, s, r, f ? u.filter((m) => m !== h).flat().map((m) => ({ edge: m, chosen: n.includes(m) })) : void 0);
        d && (i.push(d), h.forEach((m) => a.add(m)));
      }
  }
  return i.length ? { cuts: i, rest: n.filter((c) => !a.has(c)) } : void 0;
}
function S2(e, { edges: t, faces: n }, o, s, r, i, a, c) {
  const l = Co(n[o].normal), u = s.map(($) => t[$]), f = u.find(($) => $.curve === "circle") ?? u.find(($) => A2($.points)), h = f && Hd(f.points);
  if (!h)
    return;
  const d = Co(lt(f.points[0], h)), m = cs(l, d), p = ($) => {
    const E = lt($, h);
    return [Math.hypot(at(E, d), at(E, m)), Math.atan2(at(E, m), at(E, d))];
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
      const [k, F] = p(P), O = ((F - v[0]) * Math.sign(S) % y + y) % y;
      return O < Math.abs(S) && Math.abs(k - E[0][0] - I * Math.sign(S) * O) > 10 * g;
    })))
      return;
    w++;
  }
  if (!w || !(r < b))
    return;
  const M = Math.max(0.05, r * 0.1);
  if (c) {
    const $ = Math.min(...u.flatMap((N) => N.points.map((_) => p(_)[0]))), E = Math.max(...t.flatMap((N) => N.points.map((_) => -at(lt(_, h), l))));
    if (!($ > g) || !(r < E) || c.some(({ edge: N, chosen: _ }) => E2(t[N].points, h) <= $ + r * (_ ? 2 : 1) + g))
      return;
    const v = (N) => Pi(e, a ? e.rotate(N, [0, 0, 1], a * 37) : N, d, m, l, h);
    if (!i)
      return v(e.revolve(e.profile.polygon([[[0, -r - $], [$ + r + M, M], [0, M]]]), 360));
    const A = r * (1 + a) * 1e-3, S = e.translate(e.subtract(e.cylinder($ + 3 * r, 6 * r), e.cylinder($ - A, 8 * r)), [0, 0, A - 3 * r]), I = e.topology(S).edges.flatMap((N, _) => N.points.every((C) => Math.abs(C[2] - A) < 1e-6 * Math.max(1, r) && Math.hypot(C[0], C[1]) < $ + r) ? [_] : []);
    return v(e.subtract(e.translate(e.cylinder($ + r + M, r + M), [0, 0, (M - r) / 2]), e.fillet(S, r, { edgeIndices: I })));
  }
  if (i) {
    const $ = e.fillet(e.translate(e.cylinder(b, 6 * r), [0, 0, -3 * r]), r, { faceNormal: [0, 0, 1] });
    return Pi(e, e.subtract(e.translate(e.cylinder(b + M, r + M), [0, 0, (M - r) / 2]), $), d, m, l, h);
  }
  const x = e.revolve(e.profile.polygon([[[Math.max(0, b - r - M), M], [b + M, -r - M], [b + M, M]]]), 360);
  return Pi(e, x, d, m, l, h);
}
function Hd(e) {
  if (e.length < 3)
    return;
  const t = e[0], n = lt(e[Math.floor(e.length / 3)], t), o = lt(e[Math.floor(e.length * 2 / 3)], t), s = cs(n, o), r = at(s, s);
  if (!(r > 1e-18))
    return;
  const i = cs(s, n), a = cs(o, s), c = at(o, o) / (2 * r), l = at(n, n) / (2 * r);
  return [0, 1, 2].map((u) => t[u] + i[u] * c + a[u] * l);
}
function A2(e) {
  const t = e.length > 4 ? Hd(e) : void 0;
  if (!t)
    return !1;
  const n = Rt(lt(e[0], t));
  return e.every((o) => Math.abs(Rt(lt(o, t)) - n) < 1e-6 * n) && Rt(lt(e[e.length - 1], e[0])) > 0.05 * n;
}
function Pi(e, t, n, o, s, r) {
  const i = n[0] + o[1] + s[2], a = Math.acos(Math.max(-1, Math.min(1, (i - 1) / 2)));
  let c = [o[2] - s[1], s[0] - n[2], n[1] - o[0]], l = t;
  return a > 1e-12 && (Rt(c) < 1e-6 && (c = [[n[0] + 1, n[1], n[2]], [o[0], o[1] + 1, o[2]], [s[0], s[1], s[2] + 1]].reduce((f, h) => Rt(h) > Rt(f) ? h : f)), l = e.rotate(l, Co(c), a * 180 / Math.PI)), e.translate(l, r);
}
function Kd({ edges: e, faces: t }, n) {
  if ("edgeIndices" in n)
    return n.edgeIndices;
  const o = Co(n.faceNormal), s = t.flatMap((r, i) => r.surface === "plane" && Rt(lt(Co(r.normal), o)) < 1e-6 ? [i] : []);
  return s.length === 1 ? e.flatMap((r, i) => r.faces.includes(s[0]) ? [i] : []) : void 0;
}
function Wd(e, t, n, o, s) {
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
function T2(e, t, n, o) {
  try {
    return e.fillet(t, n, o);
  } catch (s) {
    if (!(s instanceof B) || s.code !== "kernel-failure" || !o || o === "all" || typeof n != "number")
      throw s;
    const r = e.topology(t), i = Kd(r, o), a = i && Wd(e, t, (c) => Xd(e, r, i, n, !0, c), (c) => e.fillet(t, n, { edgeIndices: c }), s);
    if (!a)
      throw s;
    return a;
  }
}
function Fr(e, t, n, o, s) {
  try {
    return e.chamfer(t, n, o, s);
  } catch (r) {
    if (!(r instanceof B) || r.code !== "kernel-failure" || !o || o === "all")
      throw r;
    const i = e.topology(t), a = Kd(i, o);
    if (!a)
      throw r;
    const c = s && ("faceIndices" in s.reference ? s.reference.faceIndices : void 0);
    if (s && !c)
      throw r;
    const l = s ? void 0 : Wd(e, t, (g) => Xd(e, i, a, n, !1, g), (g) => Fr(e, t, n, { edgeIndices: g }), r);
    if (l)
      return l;
    const u = (g) => {
      if (!s)
        return n;
      if (s.distance2 !== void 0)
        return s.distance2;
      const [y, w] = i.edges[g].faces.map(($) => i.faces[$].normal), M = Math.PI - Math.acos(Math.max(-1, Math.min(1, at(y, w)))), x = s.angle * Math.PI / 180;
      return n * Math.sin(x) / Math.sin(Math.PI - M - x);
    }, f = [], h = [];
    for (const g of a) {
      const y = v2(e, i, g, n, c && ((w) => c.includes(w) ? [n, u(g)] : void 0));
      y ? f.push(y) : h.push(g);
    }
    if (!f.length)
      throw r;
    const d = e.bbox(t), m = Math.min(...i.edges.filter((g, y) => a.includes(y)).flatMap((g) => g.faces.flatMap((y) => i.edges.filter((w) => w.faces.includes(y) && w.curve === "line").map((w) => w.length))), Rt(lt(d.max, d.min)));
    if (Math.max(n, ...a.map(u)) >= m || a.some((g) => !(u(g) > 0)))
      throw r;
    const p = h.length ? e.chamfer(t, n, { edgeIndices: h }, s) : t, b = e.subtract(p, ...f);
    if (e.solidCount(b) !== e.solidCount(p) || !(e.volume(b) < e.volume(p)))
      throw r;
    return b;
  }
}
const Ya = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function zc(e, t) {
  const n = [], o = [], s = new Us(), r = new Uint32Array(e.positions.length / 3);
  for (let a = 0; a < r.length; a++) {
    const c = Math.round(e.positions[3 * a] * 1e6), l = Math.round(e.positions[3 * a + 1] * 1e6), u = Math.round(e.positions[3 * a + 2] * 1e6);
    let f = s.get(c, l, u);
    f === void 0 && (f = n.length / 3, s.set(c, l, u, f), n.push(Ya(e.positions[3 * a]), Ya(e.positions[3 * a + 1]), Ya(e.positions[3 * a + 2]))), r[a] = f;
  }
  const i = /* @__PURE__ */ new Map();
  for (let a = 0; a < e.indices.length; a += 3) {
    const c = r[e.indices[a]], l = r[e.indices[a + 1]], u = r[e.indices[a + 2]];
    if (!(c === l || l === u || u === c)) {
      o.push(c, l, u);
      for (const f of [Ao(c, l), Ao(l, u), Ao(u, c)])
        i.set(f, (i.get(f) ?? 0) + 1);
    }
  }
  for (const [a, c] of i) {
    const l = Math.floor(a / 67108864), u = a - l * 67108864;
    if (c !== 1 || i.get(Ao(u, l)) !== 1)
      throw new B("kernel-failure", T`${t}: the exact tessellation is not a closed surface, so it cannot be displayed.`);
  }
  if (n.length > vh || o.length > $h)
    throw new B("unsupported", T`${t}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`);
  if (o.length < 12)
    throw new B("kernel-failure", T`${t}: the exact result has no displayable solid.`);
  return { positions: n, indices: o };
}
function On(e, t, n, o = Ar) {
  if (My(t))
    for (const s of [!0, !1])
      try {
        const r = xn(e, t, { ...o, bands: s });
        if (!r)
          break;
        if (r.bands && r.planarFallbacks)
          continue;
        return zc(r, n);
      } catch (r) {
        if (r instanceof B && r.code === "unsupported")
          throw r;
      }
  return zc(e.tessellate(t, o), n);
}
function Rr({ positions: e, indices: t }) {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const [s, r, i] = [3 * t[o], 3 * t[o + 1], 3 * t[o + 2]];
    n += e[s] * (e[r + 1] * e[i + 2] - e[r + 2] * e[i + 1]) - e[s + 1] * (e[r] * e[i + 2] - e[r + 2] * e[i]) + e[s + 2] * (e[r] * e[i + 1] - e[r + 1] * e[i]);
  }
  return n / 6;
}
class Xs extends B {
  constructor(n, o, s, r = T("It was not used, and nothing was changed.")) {
    const i = s ?? T("Change the order in which its parts are joined, or export STL.");
    super("kernel-failure", `${o} ${r} ${i}`);
    Me(this, "bodyName");
    Me(this, "finding");
    Me(this, "wayOut");
    this.bodyName = n, this.finding = o, this.name = "CrossCheckError", this.wayOut = i;
  }
}
const Sa = /* @__PURE__ */ new WeakMap();
function qd(e, t, n) {
  Sa.set(e, { mesh: t, ...n ? { observe: n } : {}, volumes: /* @__PURE__ */ new WeakMap(), moved: /* @__PURE__ */ new WeakMap(), seen: /* @__PURE__ */ new Map(), agreed: /* @__PURE__ */ new Set() });
}
const Eu = 64;
function I2(e, t) {
  const n = {}, o = (s) => {
    n[s] || (n[s] = e.nodes[s], Fo(e.nodes[s]).forEach(o));
  };
  return o(t), Ah({ ...e, roots: [t], nodes: n, assembly: void 0 });
}
const P2 = (e) => Sa.has(e), Su = (e) => {
  const t = Math.abs(e) * 100;
  return t >= 10 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toPrecision(2);
}, fr = (e, t) => Math.max(...[0, 1, 2].flatMap((n) => [Math.abs(e.min[n] - t.min[n]), Math.abs(e.max[n] - t.max[n])])), Hs = (e) => Math.max(...[0, 1, 2].flatMap((t) => [Math.abs(e.min[t]), Math.abs(e.max[t])]));
function Dc(e, t, n = 5, o = 1 / 0) {
  const s = e.bbox(t), r = [...s.min], i = [...s.max], { positions: a } = e.tessellate(t, { tolerance: Math.min(o, Math.max(...r.map((c, l) => i[l] - c)) * 2e-4), angleDeg: n });
  for (let c = 0; c < a.length; c++)
    r[c % 3] = Math.min(r[c % 3], a[c]), i[c % 3] = Math.max(i[c % 3], a[c]);
  return { min: r, max: i };
}
const N2 = /* @__PURE__ */ new Set(["plane", "cylinder", "cone", "sphere", "torus"]), k2 = (e, t) => e.topology(t).faces.every((n) => N2.has(n.surface)) ? e.bbox(t) : Dc(e, t, 20);
function Yd(e, t, n, o = "", s = "", r) {
  const i = e.volume(t);
  let a = e.bbox(t);
  const c = e.solidCount(t), l = Math.max(Hs(a), Hs(n.bounds)), u = n.area * l * 12e-8 + 1e-7 * n.volume, f = n.faceting.volume + u, h = 4 * n.faceting.sag + l * 1e-6 + 1e-4;
  let d = fr(a, n.bounds);
  if (d > h && (a = Dc(e, t), d = fr(a, n.bounds)), d > h && (a = Dc(e, t, 20, Math.max(h / 2, l * 1e-5)), d = fr(a, n.bounds)), d > h && r) {
    const y = r(), w = fr(a, y.bounds);
    y.faceting.sag <= n.faceting.sag / 4 && w <= 0.4 * d && (d = Math.min(w, h));
  }
  const m = i - n.volume, { most: p, least: b } = n.solids, g = Math.abs(m) <= f ? d <= h ? c < b || c > p ? "solids" : void 0 : "box" : m < 0 ? "smaller" : "larger";
  return { id: o, name: s, volume: i, meshVolume: n.volume, volumeLimit: f, boxShift: d, boxLimit: h, solids: c, meshSolids: n.solids, ...g ? { fault: g } : {} };
}
function _2(e) {
  const { name: t, fault: n } = e, o = e.volume / e.meshVolume - 1;
  throw new Xs(t, n === "smaller" ? T`The exact result of “${t}” is ${Su(o)} % smaller than the model.` : n === "larger" ? T`The exact result of “${t}” is ${Su(o)} % larger than the model.` : n === "box" ? T`The exact result of “${t}” reaches ${e.boxShift.toPrecision(2)} mm further or less far than the model.` : T`The exact result of “${t}” has ${e.solids} separate solids, the model has ${e.meshSolids.most}.`);
}
function C2(e, t, n, o, s) {
  const { positions: r, indices: i } = o, a = Rr(o), c = Eh(r, i), l = Math.min(1.5 * c.sag, s), u = [1 / 0, 1 / 0, 1 / 0], f = u.map((p) => -p);
  for (let p = 0; p < r.length; p++)
    u[p % 3] = Math.min(u[p % 3], r[p]), f[p % 3] = Math.max(f[p % 3], r[p]);
  const h = Hs(n), d = l * c.area + h * h * h * 1e-9 + 1e-6 * Math.abs(a), m = fr(n, { min: u, max: f });
  if (!(Math.abs(t - a) <= d && m <= 4 * s + 1e-6 * h))
    throw new B("kernel-failure", T`${e}: the kernel gives it ${t.toPrecision(6)} mm³, but its surface encloses ${a.toPrecision(6)} mm³, so the body in this file is damaged or was read wrongly. It was not imported. Import it as a mesh (STL, 3MF) instead.`);
}
function O2(e, t, n, o, s) {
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
    let _ = !1;
    for (let P = 0; P < f.length && !_; P++) {
      const k = (d + P) % f.length;
      if (!p.every((O, R) => f[k](O, h[R])))
        continue;
      const F = h.map((O) => (O[0] * A + O[1] * S + O[2] * I) / N);
      if (F.every((O) => Math.abs(O) > 0.9 && O * F[0] > 0)) {
        if (F[0] < 0)
          for (const O of h)
            for (let R = 0; R < 3; R++)
              O[R] *= -1;
        d = k, _ = !0;
      }
    }
    _ || p.forEach((P, k) => {
      for (let F = 0; F < 3; F++)
        h[k][F] = i[P + F];
    });
    const C = (P, k) => [0, 1, 2].reduce((F, O) => F + (r[p[k] + O] - r[p[P] + O]) * (h[k][O] - h[P][O]), 0);
    l += N / 48 * (C(0, 1) + C(1, 2) + C(2, 0));
  }
  return Math.abs(n - l) <= 1.5 * o * 2e-5 * u + s ** 3 * 1e-9 + 1e-6 * n;
}
function F2(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u]));
  if (O2(e, n, o, r, Hs(s)))
    return;
  const i = e.tessellate(n, { tolerance: r * 2e-5, angleDeg: 2 }), a = Rr(i), c = Eh(i.positions, i.indices), l = 1.5 * Math.min(c.sag, r * 2e-5) * c.area + Hs(s) ** 3 * 1e-9 + 1e-6 * o;
  if (Math.abs(o - a) > l)
    throw new Xs(t, T`The exact volume of “${t}” (${o.toPrecision(7)} mm³) does not fit its own surface, which encloses ${a.toPrecision(7)} mm³.`, T("This happens at rounded corners that are not square. Its shape is right: STEP export works, and the mesh measures are closer."), T("No exact measure is given."));
}
function R2(e) {
  const t = Sa.get(e);
  if (!t)
    return;
  const n = /* @__PURE__ */ new Map();
  return {
    body(o, s, r) {
      const i = o.nodes[s];
      if (i.kind === "exact-feature" || i.kind === "loft" || i.kind === "code" && ma(i.program).usesExactPostOp)
        return;
      const a = I2(o, s);
      if (!t.observe && t.agreed.has(a))
        return;
      let c = t.seen.get(a);
      c || (c = t.mesh.witness($u(o, s), s, new Map([...n].map(([u, f]) => [u, f()])), e.volume(r)), t.seen.set(a, c), t.seen.size > Eu && t.seen.delete(t.seen.keys().next().value));
      const l = Yd(e, r, c, s, i.name, () => t.mesh.witness($u(o, s), s, new Map([...n].map(([u, f]) => [u, f()])), e.volume(r) * 1e-3));
      t.observe?.(l), l.fault && _2(l), t.agreed.add(a), t.agreed.size > Eu && t.agreed.delete(t.agreed.values().next().value);
    },
    feature(o, s, r, i, a, c) {
      D2(e, s.name, r, i, a), this.shown(o, s, c);
    },
    shown(o, s, r) {
      let i;
      n.set(s.id, () => i || (i = { ...(s.kind === "exact-feature" && s.display?.sourceKey === Tr(o, s.id) || s.kind === "loft" && s.display?.sourceKey === Sh(o, s.id) ? s.display : void 0) ?? r(), sag: z2 }));
    }
  };
}
const z2 = 0.01;
function D2(e, t, n, o, s) {
  if (n.sheet || n.sketchId || n.surface)
    return;
  const r = e.volume(o), i = e.volume(s), a = e.bbox(o), c = e.bbox(s), l = Math.max(Hs(a), 1), u = e.topology(o), f = u.faces.reduce((M, x) => M + x.area, 0), h = u.edges.reduce((M, x) => M + x.length, 0), d = (M) => {
    throw new Xs(t, M, T("Try another size, or choose fewer edges or faces."));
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
  if (n.operation === "remove-faces" || n.operation === "remove-fillets" || n.operation === "offset-faces" || n.operation === "move-faces" || n.operation === "replace-faces" || n.operation === "dome-faces" || n.operation === "split-faces") {
    i > 0 || d(T`The exact result of “${t}” has no volume left.`), e.solidCount(s) !== e.solidCount(o) && d(T`The exact result of “${t}” has ${e.solidCount(s)} separate solids, before it there were ${e.solidCount(o)}.`);
    return;
  }
  const y = Math.hypot(...[0, 1, 2].map((M) => a.max[M] - a.min[M])), w = y * Math.tan(Math.abs(p) * Math.PI / 180);
  g(r - f * w, r + f * w, w);
}
const Zd = /* @__PURE__ */ new WeakSet(), Jd = 2e-3, L2 = (e) => (Zd.add(e), e);
function Bl(e) {
  const t = Sa.get(e);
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
    const f = [c, ...l], h = f.map(n), d = h.reduce((g, y) => g + y, 0), m = Math.max(...h), p = n(u), b = (f.some((g) => Zd.has(g)) ? Jd : 1e-6) * d;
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
const Lc = 16, Bc = 2048, mt = (e) => {
  throw new B("unsupported", e);
}, gs = (e) => {
  throw new B("invalid-input", e);
};
function os(e, t) {
  t < Lc && mt(`${e} with ${t} segments is ambiguous for an exact kernel (a polygon or a circle?); use ${Lc}+ segments for a true circle, or polygon2d/polyhedron for a polygonal shape.`);
}
const B2 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], Uc = (e, t) => {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 4; s++)
      n.push(e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0));
  return n;
}, Ss = (e, t) => [0, 1, 2].map((n) => e[n * 4] * t[0] + e[n * 4 + 1] * t[1] + e[n * 4 + 2] * t[2] + e[n * 4 + 3]), Au = (e) => [1, 0, 0, e[0], 0, 1, 0, e[1], 0, 0, 1, e[2]], U2 = (e) => [e[0], 0, 0, 0, 0, e[1], 0, 0, 0, 0, e[2], 0];
function Ni(e, t) {
  const n = Math.hypot(...e);
  n > 0 || gs("Rotation axis must be non-zero.");
  const [o, s, r] = e.map((u) => u / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), l = 1 - a;
  return [l * o * o + a, l * o * s - c * r, l * o * r + c * s, 0, l * o * s + c * r, l * s * s + a, l * s * r - c * o, 0, l * o * r - c * s, l * s * r + c * o, l * r * r + a, 0];
}
const j2 = (e) => Uc(Ni([0, 0, 1], e[2]), Uc(Ni([0, 1, 0], e[1]), Ni([1, 0, 0], e[0])));
function G2(e) {
  const t = Math.hypot(...e);
  t > 0 || gs("Mirror normal must be non-zero.");
  const [n, o, s] = e.map((r) => r / t);
  return [1 - 2 * n * n, -2 * n * o, -2 * n * s, 0, -2 * n * o, 1 - 2 * o * o, -2 * o * s, 0, -2 * n * s, -2 * o * s, 1 - 2 * s * s, 0];
}
function V2(e) {
  const [t, n, o, , s, r, i, , a, c, l] = e, u = Math.max(-1, Math.min(1, (t + r + l - 1) / 2)), f = Math.acos(u);
  if (f < 1e-15)
    return null;
  let h = [c - i, o - a, s - n];
  return Math.hypot(...h) < 1e-9 && (h = [[t + 1, s, a], [n, r + 1, c], [o, i, l + 1]].reduce((m, p) => Math.hypot(...p) > Math.hypot(...m) ? p : m)), { axis: h, degrees: f * 180 / Math.PI };
}
function X2(e) {
  const t = [0, 1, 2].map((i) => [e[i], e[4 + i], e[8 + i]]), n = t.map((i) => Math.hypot(...i));
  n.some((i) => !(i > 1e-12)) && gs("Affine matrix is singular.");
  for (const [i, a] of [[0, 1], [0, 2], [1, 2]]) {
    const c = t[i][0] * t[a][0] + t[i][1] * t[a][1] + t[i][2] * t[a][2];
    Math.abs(c) > 1e-9 * n[i] * n[a] && mt("Affine transforms with shear (non-orthogonal columns) have no exact B-rep lowering here.");
  }
  const o = t[0][0] * (t[1][1] * t[2][2] - t[1][2] * t[2][1]) - t[1][0] * (t[0][1] * t[2][2] - t[0][2] * t[2][1]) + t[2][0] * (t[0][1] * t[1][2] - t[0][2] * t[1][1]), s = [n[0], n[1], o < 0 ? -n[2] : n[2]], r = [0, 1, 2].flatMap((i) => [e[i * 4] / s[0], e[i * 4 + 1] / s[1], e[i * 4 + 2] / s[2], 0]);
  return { scale: s, rotation: r, translate: [e[3], e[7], e[11]] };
}
function Qd(e, t, n, o) {
  const s = e.map((i, a) => {
    if (!i)
      return 0;
    const c = o[a] - n[a];
    return c < 1e-12 && gs("Cannot resize a degenerate shape."), i / c;
  }), r = Math.max(...s) || 1;
  return s.map((i, a) => e[a] ? i : t?.[a] ? r : 1);
}
function H2(e, { points: t, bulges: n }) {
  return e.profile.path(t[0], t.map((o, s) => {
    const r = t[(s + 1) % t.length];
    return n[s] ? { kind: "arc", via: jr(o, r, n[s]), to: r } : { kind: "line", to: r };
  }));
}
function K2(e, t) {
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
const W2 = ([e, t], n) => n.reduce((o, [s, r], i) => {
  const [a, c] = n[(i + 1) % n.length];
  return r > t != c > t && e < (a - s) * (t - r) / (c - r) + s ? !o : o;
}, !1);
function q2(e, t) {
  const n = jp(t).map((o) => {
    const s = o.map((i) => ({ outline: i, depth: o.filter((a) => a !== i && W2(i.start, a.points)).length })).sort((i, a) => i.depth - a.depth);
    let r;
    for (const { outline: i, depth: a } of s) {
      const c = K2(e, i);
      r = r ? a % 2 ? e.profile.subtract(r, c) : e.profile.union(r, c) : c;
    }
    return r;
  });
  return n.length ? e.profile.union(n[0], ...n.slice(1)) : null;
}
function bn(e, t) {
  switch (t.kind) {
    case "empty":
      return null;
    case "polygon":
      return t.arcs ? H2(e, t.arcs) : e.profile.polygon(t.contours);
    case "circle":
      return os("circle2d", t.segments), e.profile.circle(t.radius);
    case "rectangle":
      return e.profile.rectangle(t.size[0], t.size[1], t.center);
    case "move": {
      const n = bn(e, t.profile);
      return n && e.profile.translate(n, t.vector);
    }
    case "rotate": {
      const n = bn(e, t.profile);
      return n && e.profile.rotate(n, t.angle);
    }
    case "scale": {
      const n = bn(e, t.profile);
      return n && e.profile.scale(n, t.vector);
    }
    case "affine": {
      const n = bn(e, t.profile);
      if (!n)
        return null;
      const [o, s, r, i, a, c] = t.matrix, l = Math.hypot(o, i), u = Math.hypot(s, a);
      l > 1e-12 && u > 1e-12 || gs("2D affine matrix is singular."), Math.abs(o * s + i * a) > 1e-9 * l * u && mt("2D affine transforms with shear have no exact lowering here.");
      const f = o * a - s * i;
      return e.profile.translate(e.profile.rotate(e.profile.scale(n, [l, f < 0 ? -u : u]), Math.atan2(i, o) * 180 / Math.PI), [r, c]);
    }
    case "resize": {
      const n = bn(e, t.profile);
      if (!n)
        return null;
      const o = e.profile.bounds(n), s = Qd(t.size, t.auto, o.min, o.max);
      return e.profile.scale(n, [s[0], s[1]]);
    }
    case "offset": {
      t.round && os("offset2d", t.segments);
      const n = bn(e, t.profile);
      return n && e.profile.offset(n, t.distance, t.round);
    }
    case "text":
      return q2(e, t);
    case "minkowski":
      return mt("minkowski2d has no exact lowering (planar Minkowski sums of curved profiles are not exposed by this kernel adapter).");
    case "union":
    case "subtract":
    case "intersect":
    case "hull": {
      const n = t.profiles.map((r) => bn(e, r)), o = n.filter((r) => r !== null);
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
      return mt(`Profile '${t.kind}' has no exact lowering.`);
  }
}
function Ts(e) {
  switch (e.kind) {
    case "polygon":
      return e.arcs && mt("hull of an extruded outline with arcs has no exact lowering (only straight-edged profiles)."), e.contours.flat();
    case "rectangle": {
      const [t, n] = e.size, o = e.center ? -t / 2 : 0, s = e.center ? -n / 2 : 0;
      return [[o, s], [o + t, s], [o + t, s + n], [o, s + n]];
    }
    case "move":
      return Ts(e.profile).map(([t, n]) => [t + e.vector[0], n + e.vector[1]]);
    case "scale":
      return Ts(e.profile).map(([t, n]) => [t * e.vector[0], n * e.vector[1]]);
    case "rotate": {
      const t = e.angle * Math.PI / 180, n = Math.cos(t), o = Math.sin(t);
      return Ts(e.profile).map(([s, r]) => [n * s - o * r, o * s + n * r]);
    }
    case "affine": {
      const t = e.matrix;
      return Ts(e.profile).map(([n, o]) => [t[0] * n + t[1] * o + t[2], t[3] * n + t[4] * o + t[5]]);
    }
    case "union":
    case "hull":
      return e.profiles.flatMap(Ts);
    case "empty":
      return [];
    default:
      return mt(`hull of an extruded '${e.kind}' profile has no exact lowering (only straight-edged profiles).`);
  }
}
function jc(e, t, n) {
  const o = (s, r) => jc(r, Uc(t, s), n);
  switch (e.kind) {
    case "empty":
      return;
    case "union":
    case "hull":
      for (const s of e.shapes)
        jc(s, t, n);
      return;
    case "move":
      return o(Au(e.vector), e.shape);
    case "rotate":
      return o(j2(e.vector), e.shape);
    case "scale":
      return o(U2(e.vector), e.shape);
    case "mirror":
      return o(G2(e.vector), e.shape);
    case "axisRotate":
      return o(Ni(e.vector, e.angle), e.shape);
    case "affine":
      return o(e.matrix.slice(0, 12), e.shape);
    case "repeat":
      for (let s = 0; s < e.count; s++)
        o(Au(e.step.map((r) => r * s)), e.shape);
      return;
    case "box": {
      const [s, r, i] = e.size.map((a) => a / 2);
      for (const a of [-s, s])
        for (const c of [-r, r])
          for (const l of [-i, i])
            n.points.push(Ss(t, [a, c, l]));
      return;
    }
    case "polyhedron":
      for (const s of e.points)
        n.points.push(Ss(t, s));
      return;
    case "extrude":
      for (const [s, r] of e.points)
        for (const i of [0, e.height])
          n.points.push(Ss(t, [s, r, i]));
      return;
    case "profile-extrude": {
      e.twist !== 0 && mt("hull of a twisted extrusion has no exact lowering.");
      for (const [s, r] of Ts(e.profile))
        n.points.push(Ss(t, [s, r, 0])), n.points.push(Ss(t, [s * e.scaleTop[0], r * e.scaleTop[1], e.height]));
      return;
    }
    case "sphere": {
      os("sphere", e.segments);
      const s = [0, 1, 2].map((r) => Math.hypot(t[r], t[4 + r], t[8 + r]));
      Math.max(...s) - Math.min(...s) > 1e-12 * Math.max(...s) && mt("hull of a non-uniformly scaled sphere (an ellipsoid) has no exact lowering."), n.spheres.push({ centre: Ss(t, [0, 0, 0]), radius: e.radius * s[0] });
      return;
    }
    default:
      mt(`hull of '${e.kind}' has no exact lowering (supported: polyhedral solids, or equal spheres at the corners of a box).`);
  }
}
function Y2(e, t, n) {
  const o = { points: [], spheres: [] };
  for (const m of t)
    jc(m, B2, o);
  if (o.points.length && o.spheres.length && mt("hull mixing spheres and polyhedral solids has no exact lowering."), o.points.length) {
    const m = Vh(o.points), p = e.polyhedron(m.points, m.faces);
    return n === void 0 ? p : ly(e, p, o.points, n);
  }
  if (!o.spheres.length)
    return null;
  const s = o.spheres[0].radius;
  o.spheres.some((m) => Math.abs(m.radius - s) > 1e-12 * s) && mt("hull of spheres with different radii has no exact lowering.");
  const r = o.spheres.map((m) => m.centre), i = [0, 1, 2].map((m) => Math.min(...r.map((p) => p[m]))), a = [0, 1, 2].map((m) => Math.max(...r.map((p) => p[m]))), c = a.map((m, p) => m - i[p]), l = 1e-9 * Math.max(1, ...c);
  if (c.every((m) => m <= l))
    return e.translate(n === void 0 ? e.sphere(s) : wd(e, e.sphere(s), n), i);
  const u = (m) => [m & 1 ? a[0] : i[0], m & 2 ? a[1] : i[1], m & 4 ? a[2] : i[2]];
  (![0, 1, 2, 3, 4, 5, 6, 7].every((m) => r.some((p) => p.every((b, g) => Math.abs(b - u(m)[g]) <= l))) || c.some((m) => m <= l)) && mt("hull of spheres is lowered exactly only when the centres span an axis-aligned box (an all-edge fillet).");
  const h = e.box(c.map((m) => m + 2 * s)), d = e.fillet(h, s, "all");
  return e.translate(n === void 0 ? d : uy(e, d, n), i.map((m, p) => m + c[p] / 2));
}
function Ul(e, t, n) {
  const o = e.profile.bounds(t), s = o.max[0] <= 0;
  o.min[0] < -1e-8 && !s && gs("Revolved profiles must stay on one side of the radial axis.");
  const r = Math.abs(n);
  r > 360 && gs("Revolution angle exceeds 360 degrees.");
  let i = e.revolve(s ? e.profile.scale(t, [-1, 1]) : t, n);
  return s && r !== 360 && (i = e.rotate(i, [0, 0, 1], 180)), i;
}
function zr(e, t, n) {
  const { scale: o, rotation: s, translate: r } = X2(n);
  let i = o.every((c) => Math.abs(c - 1) < 1e-15) ? t : e.scale(t, o);
  const a = V2(s);
  return a && (i = e.rotate(i, a.axis, a.degrees)), r.some((c) => c !== 0) ? e.translate(i, r) : i;
}
function co(e, t, n) {
  const o = n && ("names" in n ? n : { names: n, at: "", calls: "" }), s = o && `${o.calls}>${nf(t) ?? ""}`, r = (u) => o && { names: o.names, at: `${o.at}/${u}`, calls: s }, i = (u, f = r(0)) => co(e, u, f), a = o && _l(t).length === 0 ? o.names.prefix(o.at) : void 0, c = (u) => {
    if (a === void 0)
      return u;
    const { faces: f } = e.topology(u), h = Ws(s);
    for (const d of f)
      o.names.origins.set(`${a}${d.index}.${f.length}`, `${h}.${d.index}/${f.length}`);
    return wd(e, u, a);
  }, l = (u) => {
    const f = bn(e, u);
    return f ? e.profile.bounds(f) : void 0;
  };
  switch (t.kind) {
    case "empty":
      return null;
    case "box":
      return c(e.box(t.size));
    case "cylinder":
      return os("cylinder", t.segments), c(e.cylinder(t.radius, t.height));
    case "frustum":
      return os("frustum", t.segments), c(e.cone(t.bottom, t.top, t.height));
    case "sphere":
      return os("sphere", t.segments), c(e.sphere(t.radius));
    case "extrude": {
      const u = e.extrude(e.profile.polygon([t.points]), t.height);
      return a === void 0 ? u : _o(e, u, Md(t.points), a);
    }
    case "profile-extrude": {
      t.twist !== 0 && mt("Twisted extrusions (extrudeProfile twist) have no exact lowering yet (would need a helical sweep)."), (t.scaleTop[0] !== 1 || t.scaleTop[1] !== 1) && mt("Tapered extrusions (extrudeProfile top scale) have no exact lowering yet (would need a ruled loft).");
      const u = bn(e, t.profile), f = u && e.extrude(u, t.height);
      return f && a !== void 0 ? _o(e, f, ts(t.profile, l), a) : f;
    }
    case "revolve": {
      if (os("revolve", t.segments), t.angle === 0)
        return null;
      const u = bn(e, t.profile), f = u && Ul(e, u, t.angle);
      return f && a !== void 0 ? Pc(e, f, ts(t.profile, l), e.profile.bounds(u).max[0] <= 0, a) : f;
    }
    case "sweep": {
      if (t.profile.kind === "subtract" && Ir(t.sweep).closed) {
        const [f, ...h] = t.profile.profiles.map((m) => co(e, { ...t, profile: m })), d = h.filter((m) => !!m);
        if (!f || !d.length)
          return f;
        try {
          return e.subtract(f, ...d);
        } catch (m) {
          const { segments: p } = t.sweep.path, { breaks: b, runs: g } = Ir(t.sweep);
          if (!(m instanceof B) || !b.length || !of(t.profile))
            throw m;
          for (const { at: y, segment: w } of g.slice(1)) {
            const M = { ...t.sweep, path: { start: y, segments: [...p.slice(w), ...p.slice(0, w)] } };
            try {
              return e.subtract(f, ...t.profile.profiles.slice(1).map((x) => co(e, { ...t, sweep: M, profile: x })).filter((x) => !!x));
            } catch (x) {
              if (!(x instanceof B))
                throw x;
            }
          }
          throw m;
        }
      }
      const u = bn(e, t.profile);
      return u && rM(e, u, t.sweep, of(t.profile) ? t.profile : void 0, (f) => a === void 0 ? f : _o(e, f, ts(t.profile, l), a));
    }
    case "rib": {
      const u = i(t.shape);
      return u && Rd(e, u, t.rib, (f) => co(e, f));
    }
    case "thread":
      return c(i2(e, t.thread));
    case "coil": {
      const u = bn(e, t.profile);
      return u && c(ta(e, u, t.coil));
    }
    case "polyhedron": {
      if (t.smooth) {
        const f = iM(e, t.smooth, t.closest);
        return a === void 0 ? f : cu(e, f, t.closest ?? t.smooth, a);
      }
      if (t.ruled) {
        const f = J2(e, t.closest ?? t.ruled, t.points, t.faces, t.closest ? "closest" : "authored");
        return a === void 0 ? f : cu(e, f, t.closest ?? t.ruled, a);
      }
      const u = (f) => a === void 0 ? f : cy(e, f, t.points, t.faces, a);
      if (t.faces.length > Bc && mt(`A polyhedron of ${t.faces.length} faces exceeds the exact faceted-solid budget (${Bc} faces).`), K0(t.points, t.faces)) {
        const f = Vh(t.points);
        return u(e.polyhedron(f.points, f.faces));
      }
      return u(e.polyhedron(t.points, t.faces));
    }
    case "union":
    case "subtract":
    case "intersect": {
      const u = ([b, g]) => b.kind === "union" ? b.shapes.flatMap((y, w) => u([y, g && { names: g.names, at: `${g.at}/${w}`, calls: `${g.calls}>${nf(b) ?? ""}` }])) : [[b, g]], f = t.shapes.map((b, g) => [b, r(g)]), d = (t.kind === "subtract" ? [f[0], ...f.slice(1).flatMap(u)] : f).map(([b, g]) => i(b, g)), m = d.filter((b) => b !== null);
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
      return Y2(e, t.shapes, a);
    case "minkowski":
      return mt("minkowski has no exact lowering (a general Minkowski sum is not a B-rep operation of this adapter; use fillet/offset intent instead).");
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
      return u && zr(e, u, t.matrix.slice(0, 12));
    }
    case "resize": {
      const u = i(t.shape);
      if (!u)
        return null;
      const f = e.bbox(u);
      return e.scale(u, Qd(t.vector, t.auto, f.min, f.max));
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
      return t.kind === "fillet" ? e.fillet(u, t.endSize !== void 0 ? { start: t.size, end: t.endSize } : t.size, d) : t.kind === "chamfer" ? Fr(e, u, t.size, d) : e.shell(u, t.size, h ? [h] : []);
    }
    default:
      return mt(`CAD Script '${t.kind}' has no exact lowering.`);
  }
}
function Z2(e, t) {
  let n = 0;
  for (const o of t)
    for (let s = 1; s + 1 < o.length; s++) {
      const r = e[o[0]], i = e[o[s]], a = e[o[s + 1]];
      n += r[0] * (i[1] * a[2] - i[2] * a[1]) - r[1] * (i[0] * a[2] - i[2] * a[0]) + r[2] * (i[0] * a[1] - i[1] * a[0]);
    }
  return n / 6;
}
function J2(e, t, n, o, s = "authored") {
  const r = e.loft(t.map((c) => ({ profile: e.profile.polygon([c.map((l) => [l[0], l[1]])]), at: [0, 0, c[0][2]] })), s === "closest" ? { ruled: !0, pairing: s } : { ruled: !0 }), i = Z2(n, o), a = e.volume(r);
  if (!(Math.abs(a - i) <= 1e-7 * Math.abs(i)))
    throw r.dispose(), new B("kernel-failure", `The ruled loft's volume ${a} differs from its faceted volume ${i}; the kernel did not keep the vertex correspondence.`);
  return r;
}
const bt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], nt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], vn = (e, t, n) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], Wo = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], eo = (e) => {
  const t = Math.hypot(...e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
};
function Q2(e) {
  const { path: { start: t, segments: n } } = e, o = [t, ...n.flatMap((i) => i.kind === "arc" ? [i.via, i.to] : [i.to])], s = Math.max(1, ...o.flat().map(Math.abs));
  let r;
  for (let i = 2; i < o.length && !r; i++) {
    const [a, c] = [bt(o[i - 1], o[i - 2]), bt(o[i], o[i - 1])], l = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
    Math.hypot(...l) > 1e-6 * Math.hypot(...a) * Math.hypot(...c) && (r = eo(l));
  }
  return !r || o.every((i) => Math.abs(nt(bt(i, t), r)) <= 1e-6 * s);
}
const eM = (e) => {
  const t = (n) => !!n && typeof n == "object" && (n.kind === "sweep" && (n.sweep?.path.segments.length ?? 0) > na || n.kind === "sweep" && Ir(n.sweep).breaks.length > 0 || (Array.isArray(n) ? n : Object.values(n)).some(t));
  return t(e);
}, na = 6, ls = (e, t, n) => {
  const o = Math.cos(n), s = Math.sin(n), r = Wo(t, e), i = nt(t, e) * (1 - o);
  return [e[0] * o + r[0] * s + t[0] * i, e[1] * o + r[1] * s + t[1] * i, e[2] * o + r[2] * s + t[2] * i];
};
function jl(e) {
  let t = [0, 0, 0], n = [1, 0, 0], o = [0, 1, 0], s = [0, 0, 1];
  return e.map((r) => {
    const i = { at: t, u: n, v: o, w: s }, a = r.kind === "arc" ? pa([...t], { via: [...r.via], to: [...r.to] }) : void 0;
    if (a) {
      const c = eo(Wo(a.x, a.y));
      n = ls(n, c, a.angle), o = ls(o, c, a.angle), s = ls(s, c, a.angle);
    }
    return t = r.to, i;
  });
}
function em(e, t, n, { at: o, u: s, v: r, w: i }, a = 0) {
  const c = (l) => {
    const u = bt(l, o);
    return [nt(s, u), nt(r, u), nt(i, u)];
  };
  return zr(e, e.sweep(t, { start: [0, 0, 0], segments: n.map((l) => l.kind === "arc" ? { kind: "arc", via: c(l.via), to: c(l.to) } : { kind: "line", to: c(l.to) }) }, { anchor: "origin", ...a ? { twist: a } : {} }), [s[0], r[0], i[0], o[0], s[1], r[1], i[1], o[1], s[2], r[2], i[2], o[2]]);
}
const tm = (e, t, n, o) => e.sheet.facesOf(t, e.topology(t).faces.flatMap((s, r) => s.surface === "plane" && o.some((i) => Math.abs(nt(s.normal, i.w)) > 1 - 1e-7 && Math.abs(nt(bt(s.point, i.at), i.w)) < 1e-6 && Math.hypot(...bt(s.point, i.at)) <= n) ? [] : [r])), nm = (e, t) => {
  const n = e.profile.bounds(t);
  return 2 * Math.hypot(...[0, 1].map((o) => Math.max(Math.abs(n.min[o]), Math.abs(n.max[o])))) + 1e-6;
};
function tM(e, t, n, o) {
  const s = jl(n), r = n.length, i = [0];
  n.forEach((h, d) => {
    const m = h.kind === "arc" ? pa([...s[d].at], { via: [...h.via], to: [...h.to] }) : void 0;
    i.push(i[d] + (m ? m.angle * Math.hypot(...m.x) : Math.hypot(...bt(h.to, s[d].at))));
  });
  const a = Math.max(2, Math.ceil(r / (na - 1))), c = Array.from({ length: a + 1 }, (h, d) => Math.round(r * d / a)), l = (h) => -o * i[h] / i[r], u = nm(e, t), f = e.sheet.stitch(c.slice(1).map((h, d) => {
    const m = s[c[d]], p = { ...m, u: ls(m.u, m.w, l(c[d])), v: ls(m.v, m.w, l(c[d])) };
    return tm(e, em(e, t, n.slice(c[d], h), p, (l(h) - l(c[d])) * 180 / Math.PI), u, [m, s[h % r]]);
  }));
  if (f.kind !== "solid" || e.solidCount(f.solid) !== 1)
    throw new B("kernel-failure", "The pieces of the closed sweep do not fit together.");
  return f.solid;
}
function om(e, t, n, o) {
  const s = n.length, r = () => e.sweep(t, { start: [0, 0, 0], segments: [...n] }, { anchor: "origin" });
  if (s <= na || Math.hypot(...n[s - 1].to) < 1e-6)
    return r();
  const i = jl(n);
  try {
    const a = nm(e, t), c = o ? 1 : Math.ceil((s - 4) / (na - 1)), l = [0, 2, ...Array.from({ length: c - 1 }, (h, d) => 2 + Math.round((s - 4) * (d + 1) / c)), s - 2, s], u = l.slice(1).map((h, d) => tm(e, em(e, t, n.slice(l[d], h), i[l[d]]), a, [...d ? [i[l[d]]] : [], ...h < s ? [i[h]] : []])), f = e.sheet.stitch(u);
    if (f.kind === "solid" && e.solidCount(f.solid) === 1)
      return f.solid;
  } catch (a) {
    if (!(a instanceof B))
      throw a;
  }
  return r();
}
function nM(e) {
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
function sm(e, t, n) {
  if (t.kind === "circle") {
    const r = (i) => [t.radius * Math.cos(i), t.radius * Math.sin(i)];
    return e.profile.path(r(n[0]), n.map((i, a) => {
      const c = n[(a + 1) % n.length];
      return { kind: "arc", via: r((i + (c > i ? c : c + 2 * Math.PI)) / 2), to: r(c) };
    }));
  }
  const [o, ...s] = t.profiles.map((r) => sm(e, r, n));
  return s.length ? t.kind === "union" ? e.profile.union(o, ...s) : t.kind === "intersect" ? e.profile.intersect(o, ...s) : e.profile.subtract(o, ...s) : o;
}
function oM(e, t, n) {
  try {
    const o = t.map((g) => e.topology(g)), s = t.map(() => /* @__PURE__ */ new Set()), r = (g) => (g || t.length) - 1;
    for (const [g, y] of n.entries())
      if (y)
        for (const w of [r(g), g]) {
          const { at: M, normal: x } = y, $ = (v) => Math.hypot(...bt(v.point, M)), E = o[w].faces.filter((v) => v.surface === "plane" && Math.abs(nt(v.normal, x)) > 1 - 1e-7 && Math.abs(nt(bt(v.point, M), x)) < 1e-4).sort((v, A) => $(v) - $(A));
          if (!E.length)
            return;
          s[w].add(E[0].index);
        }
    const i = t.map((g, y) => e.sheet.facesOf(g, o[y].faces.flatMap((w) => s[y].has(w.index) ? [] : [w.index]))), a = [], c = (g, y) => Math.hypot(...bt(g, y)), l = (g) => g.points[0], u = (g) => g.points[g.points.length - 1], f = (g) => g.points[g.points.length >> 1], h = (g, y) => c(l(g), l(y)) + c(u(g), u(y)), d = (g, y) => c(l(g), u(y)) + c(u(g), l(y)), m = /* @__PURE__ */ new Map(), p = (g) => {
      let y = m.get(g);
      return y || m.set(g, y = e.sheet.topology(g).edges), y;
    };
    for (const [g, y] of n.entries()) {
      if (!y)
        continue;
      const { at: w, normal: M, bend: x, wide: $ } = y, E = i[r(g)], v = i[g], A = (_) => p(_).filter((C) => C.faces.length === 1 && C.points.every((P) => Math.abs(nt(bt(P, w), M)) < 1e-4 && c(P, w) < $)), S = (_, C) => {
        const P = e.sheet.mirror(_, x, w), k = A(P).find((F) => d(C, F) < 1e-4 && c(f(C), f(F)) < 0.1 * C.length && Math.abs(C.length - F.length) < 1e-5 * C.length);
        return k && { body: P, edgeIndices: [k.index] };
      }, I = A(E), N = new Set(A(v));
      if (!I.length || !N.size)
        return;
      if (I.length !== N.size) {
        const _ = [I, [...N]].map((C) => C.reduce((P, k) => P + k.length, 0));
        if (Math.abs(_[0] - _[1]) > 1e-5 * _[0])
          return;
        continue;
      }
      for (const _ of I) {
        const C = (D) => c(f(_), f(D)) + Math.min(h(_, D), d(_, D)), P = [...N].reduce((D, z) => C(z) < C(D) ? z : D);
        if (N.delete(P), Math.min(h(_, P), d(_, P)) < 1e-4 && Math.abs(_.length - P.length) <= 1e-5 * _.length)
          continue;
        const k = { body: E, edgeIndices: [_.index] }, F = { body: v, edgeIndices: [P.index] };
        if (h(_, P) < d(_, P)) {
          a.push(e.sheet.ruled(k, F));
          continue;
        }
        const O = S(v, P), R = O ? void 0 : S(E, _);
        if (!O && !R)
          return;
        a.push(e.sheet.ruled(R ?? k, O ?? F));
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
function sM(e, t, n, o) {
  const s = Ir(n), { closed: r } = s, { segments: i } = n.path, a = s.breaks.length > 0, c = r && !s.cornerAtStart ? s.runs.slice(1) : [...s.runs], l = i.length;
  if (r && a && c.length === 1) {
    const [$] = c, E = [...i.slice($.segment), ...i.slice(0, $.segment)], v = E.length >> 1, A = (C) => [nt($.u, C), nt($.v, C), nt($.along, C)], S = (C) => vn(vn(vn([0, 0, 0], $.u, C[0]), $.v, C[1]), $.along, C[2]), I = (C) => A(bt(C, $.at)), N = jl(E.map((C) => C.kind === "arc" ? { kind: "arc", via: I(C.via), to: I(C.to) } : { kind: "line", to: I(C.to) }))[v], _ = { segment: ($.segment + v) % l, at: E[v - 1].to, u: S(N.u), v: S(N.v), along: S(N.w), smooth: !0 };
    _.segment > $.segment ? c.push(_) : c.unshift(_);
  }
  const u = e.profile.bounds(t), f = Math.hypot(Math.max(Math.abs(u.min[0]), Math.abs(u.max[0])), Math.max(Math.abs(u.min[1]), Math.abs(u.max[1]))), h = ($, E) => [u.min[0], u.max[0]].flatMap((v) => [u.min[1], u.max[1]].map((A) => vn(vn([0, 0, 0], $, v), E, A))), d = ($) => {
    const { at: E, u: v, v: A, along: S } = c[$], I = c[$].segment || l, N = i[I - 1], _ = I > 1 ? i[I - 2].to : n.path.start, C = N.kind === "arc" ? pa(_, N) : void 0, P = eo(C ? Wo(Wo(C.x, C.y), bt(N.to, C.centre)) : bt(N.to, _)), k = Math.max(-1, Math.min(1, nt(P, S))), F = eo([P[0] + S[0], P[1] + S[1], P[2] + S[2]]), O = eo(Wo(P, S)), R = -Math.acos(k), D = (z) => {
      const L = z === "end" ? { at: E, along: P, normal: F } : { at: E, along: vn([0, 0, 0], S, -1), normal: vn([0, 0, 0], F, -1) };
      return c[$].smooth ? { ...L, size: { extra: f, x: [...v], y: [...Wo(L.normal, v)], wide: 1.5 * f, high: 1.5 * f, deep: 1.5 * f } } : { ...L, size: Gp(L, z === "end" ? h(ls(v, O, R), ls(A, O, R)) : h(v, A)) };
    };
    return { into: P, normal: F, offset: nt(F, E), extra: f * Math.sqrt((1 - k) / (1 + k)) * 1.01 + 0.01, cut: D };
  }, m = ({ at: $, normal: E, size: { x: v, y: A, wide: S, high: I, deep: N } }) => {
    const _ = vn($, E, N / 2);
    return zr(e, e.box([2 * S, 2 * I, N]), [v[0], A[0], E[0], _[0], v[1], A[1], E[1], _[1], v[2], A[2], E[2], _[2]]);
  }, p = a && o && !s.closing ? c.map(($, E) => E || r ? $.smooth ? $.u : eo(Wo(d(E).into, $.along)) : void 0) : [], b = p.length ? nM(p.flatMap(($, E) => $ && !c[E].smooth ? [Math.atan2(nt($, c[E].v), nt($, c[E].u))] : [])) : void 0, g = c.map(($, E) => {
    const v = E || r ? d(E) : void 0, A = E + 1 < c.length || r ? d((E + 1) % c.length) : void 0, { u: S, v: I, along: N } = $, _ = [...i.slice($.segment, c[E + 1]?.segment), ...E === c.length - 1 ? i.slice(0, c[0].segment) : []], C = _[0], P = _[_.length - 1], k = a ? [v?.cut("begin"), A?.cut("end")] : [], F = k[0]?.size.extra ?? v?.extra ?? 0, O = k[1]?.size.extra ?? A?.extra ?? 0, R = F ? vn($.at, N, -F) : $.at, D = (U) => {
      const j = bt(U, R);
      return [nt(S, j), nt(I, j), nt(N, j)];
    }, z = _.map((U) => {
      const j = D(A && U === P && U.kind === "line" ? vn(U.to, A.into, O) : U.to);
      return U.kind === "arc" ? { kind: "arc", via: D(U.via), to: j } : { kind: "line", to: j };
    });
    for (let U = z.length - 1; U > 0; U--) {
      const [j, X] = [z[U - 1], z[U]], K = z[U - 2]?.to ?? [0, 0, 0];
      j.kind === "line" && X.kind === "line" && nt(eo(bt(j.to, K)), eo(bt(X.to, j.to))) > 1 - 1e-9 && z.splice(U - 1, 1);
    }
    v && C.kind === "arc" && z.unshift({ kind: "line", to: D($.at) }), A && P.kind === "arc" && z.push({ kind: "line", to: D(vn(P.to, A.into, O)) });
    let L = zr(e, om(e, b ? sm(e, o, b) : t, z, !!o), [S[0], I[0], N[0], R[0], S[1], I[1], N[1], R[1], S[2], I[2], N[2], R[2]]);
    if (a) {
      const U = k.flatMap((j) => j ? [m(j)] : []);
      return L2(U.length ? e.subtract(L, ...U) : L);
    }
    return v && (L = e.splitByPlane(L, v.normal, v.offset)[0]), A && (L = e.splitByPlane(L, A.normal, A.offset)[1]), L;
  }), y = g.reduce(($, E) => $ + e.volume(E), 0), w = (a ? Jd : 1e-6) * y, M = b && oM(e, g, c.map(($, E) => E || r ? { at: $.at, normal: d(E).normal, bend: p[E], wide: 1.2 * Math.hypot(d(E).extra, f) } : void 0));
  if (M && e.solidCount(M) === 1 && Math.abs(e.volume(M) - y) <= w)
    return M;
  const x = e.union(g[0], ...g.slice(1));
  if (e.solidCount(x) !== 1 || Math.abs(e.volume(x) - y) > w)
    throw new B("kernel-failure", "The parts of the sweep between its corners overlap or do not meet.");
  return x;
}
function rM(e, t, n, o, s) {
  const r = Ir(n), i = !!o;
  if (r.breaks.length || r.runs.length > 1 && !Q2(n))
    return sM(e, t, n, o);
  const { origin: a, u: c, v: l, along: u } = r, f = (m) => {
    const p = [m[0] - a[0], m[1] - a[1], m[2] - a[2]], b = (g) => g[0] * p[0] + g[1] * p[1] + g[2] * p[2];
    return [b(c), b(l), b(u)];
  }, h = { start: [0, 0, 0], segments: n.path.segments.map((m) => m.kind === "arc" ? { kind: "arc", via: f(m.via), to: f(m.to) } : { kind: "line", to: f(m.to) }) }, d = r.closing && !i ? tM(e, t, h.segments, r.closing) : r.runs.length === 1 && !n.twist && n.scale === 1 ? om(e, t, h.segments, i) : e.sweep(t, h, { anchor: "origin", ...n.twist ? { twist: n.twist } : {}, ...n.scale !== 1 ? { scale: [1, n.scale] } : {} });
  return zr(e, s(d), [c[0], l[0], u[0], a[0], c[1], l[1], u[1], a[1], c[2], l[2], u[2], a[2]]);
}
function iM(e, t, n) {
  const o = e.loft((n ?? t).map((i) => ({ profile: e.profile.polygon([i.map((a) => [a[0], a[1]])]), at: [0, 0, i[0][2]] })), n ? { ruled: !1, pairing: "closest" } : { ruled: !1 }), s = Bp(Up(t)), r = e.volume(o);
  if (!(Math.abs(r - s) <= 1e-7 * Math.abs(s)))
    throw o.dispose(), new B("kernel-failure", `The smooth loft's volume ${r} differs from the volume ${s} of the surface CAD Script defines; the kernel built another surface.`);
  return o;
}
function aM(e, t) {
  let n;
  try {
    n = ma(t).shape;
  } catch (s) {
    throw s instanceof Lp ? new B("invalid-input", `CAD Script: ${s.message}`, { cause: s }) : s;
  }
  const o = e.scope(() => co(e, n));
  if (!o)
    throw new B("invalid-input", "The program produces no solid.");
  if (!(e.volume(o) > 0))
    throw o.dispose(), new B("kernel-failure", "The exact result has no positive volume.");
  return o;
}
const cM = (e) => ({ version: 1, language: "brickwright-cad-script", source: e, parameters: {} }), Fs = 1048576, Gl = 4, rm = Object.freeze({ maxFeatureEdges: 400, maxShellFaces: 160, maxMemoryBytes: 512 * Fs, recycleAboveBytes: 192 * Fs, requestTimeoutMs: 6e4, maxStepImportBytes: 4 * Fs }), lM = Object.freeze({ maxFeatureEdges: 1e3, maxShellFaces: 500, maxMemoryBytes: 2048 * Fs, recycleAboveBytes: 512 * Fs, requestTimeoutMs: 12e4, maxStepImportBytes: 16 * Fs }), fM = Object.freeze({ maxFeatureEdges: 1 / 0, maxShellFaces: 1 / 0, maxMemoryBytes: 1 / 0, recycleAboveBytes: 1 / 0, requestTimeoutMs: 1 / 0, maxStepImportBytes: 1 / 0 });
function uM(e, t = rm) {
  const n = { ...t };
  for (const o of Object.keys(t)) {
    const s = e?.[o];
    typeof s == "number" && s > 0 && (n[o] = s);
  }
  return Object.freeze(n);
}
function im(e) {
  const t = e.requestTimeoutMs;
  return Number.isFinite(t) && t > 0 ? Math.max(1, Math.floor(t / 2e3)) : void 0;
}
function am(e) {
  const t = im(e);
  return { ...Number.isFinite(e.maxMemoryBytes) && e.maxMemoryBytes > 0 ? { maxMemoryBytes: e.maxMemoryBytes } : {}, ...t !== void 0 ? { guardSeconds: t } : {} };
}
function to(e) {
  for (let t = e, n = 0; t && n < 8; t = t.cause, n++) {
    if (typeof WebAssembly < "u" && t instanceof WebAssembly.RuntimeError || t instanceof RangeError && /memory|allocat/i.test(t.message))
      return !0;
    const o = t instanceof Error ? t.message : typeof t == "string" ? t : "";
    if (/\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed/i.test(o))
      return !0;
  }
  return !1;
}
const hM = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
function dM(e, t) {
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
function cm(e, t, n = "all") {
  const o = hM(e);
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
    const c = dM(s, n);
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
  return { edges: i, curvedEdges: a, faces: s.length, weightedEdges: i - a + Gl * a };
}
function lm(e, t, n, o) {
  if (!Number.isFinite(o.maxFeatureEdges) && !Number.isFinite(o.maxShellFaces))
    return;
  const s = cm(e, t, n);
  if (s) {
    if (t === "shell") {
      if (s.faces > o.maxShellFaces)
        throw new B("unsupported", T`Shelling a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Shell a simpler body, or add the holes after shelling.`);
    } else if (t === "draft") {
      if (s.faces > o.maxShellFaces)
        throw new B("unsupported", T`Drafting a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Draft a simpler body, or add the details after the draft. The model was not changed.`);
    } else if (s.weightedEdges > o.maxFeatureEdges) {
      const r = Math.floor(o.maxFeatureEdges / Gl), i = o.maxFeatureEdges;
      throw new B("unsupported", t === "fillet" ? T`Rounding ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.` : T`Beveling ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.`);
    }
    return s;
  }
}
const mM = 6, pM = 250, oa = (e) => e.part ?? e, gM = /* @__PURE__ */ new Set(["exact-feature", "loft", "surface", "rib"]), Tu = /* @__PURE__ */ new WeakMap();
function bM(e) {
  const t = Tu.get(e);
  if (t !== void 0)
    return t;
  const n = (s) => typeof s == "string" ? s.length < 4e3 && (s.match(/[a-zA-Z0-9][a-zA-Z0-9_-]*:f\d+/g) ?? []).some((r) => Th(e, r)) : Array.isArray(s) ? typeof s[0] != "number" && s.some(n) : !!s && typeof s == "object" && !ArrayBuffer.isView(s) && Object.values(s).some(n), o = n(e);
  return Object.isFrozen(e) && Tu.set(e, o), o;
}
const yM = (e, t) => t == null ? e : { ...e, name: t || null }, Za = (e, t) => (t ? "named " : "plain ") + e;
function MM(e, t = pM) {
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
        if (A?.kind !== "exact-feature" || sf(A.operation)) {
          if (p.nodes[b].kind === "exact-feature")
            return;
          break;
        }
        v = A.source;
      }
      if (bM(p))
        return;
      const w = {};
      let M = !1;
      const x = (v) => {
        if (w[v])
          return;
        const A = p.nodes[v];
        w[v] = A, gM.has(A.kind) || Vp(A).some((S) => {
          const I = p.sketches?.[S];
          return !!I && Di(I.plane);
        }) ? M = !0 : Fo(A).forEach(x);
      };
      let $ = b;
      for (let v = p.nodes[$]; v.kind === "exact-feature"; v = p.nodes[$]) {
        if (sf(v.operation) || v.upTo && dl(p, $, v.upTo))
          return;
        const { display: A, ...S } = v;
        w[$] = S, $ = v.source;
      }
      if (x($), M)
        return;
      const E = ga(p);
      return JSON.stringify([y ?? "", Object.keys(w).filter((v) => E.has(v)), Ah({ ...p, id: "", roots: [b], nodes: { ...w, [b]: { ...w[b], transform: Qe() } }, assembly: void 0 }), w[b].transform]);
    },
    find(p, b) {
      const g = (M) => {
        const x = n.get(M);
        return x && (n.delete(M), n.set(M, x)), x;
      }, y = g(Za(p, b));
      if (y || b)
        return y;
      const w = g(Za(p, !0));
      return w && { solid: e.nameFaces(w.solid, e.topology(w.solid).faces.map(() => "")), notes: w.notes };
    },
    offer(p, b, g, y, w) {
      const M = Za(p, b);
      !r || w < t || [...n.values(), ...s.map(([, x]) => x)].some((x) => oa(x.solid) === oa(g)) || s.push([M, { solid: g, notes: y }]);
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
          if (n.size <= mM)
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
    return g === p || (y && u.known.set(g, { ...y, faces: y.faces.map((x, $) => yM(x, b[$])) }), w !== void 0 && f.known.set(g, w), M && h.known.set(g, M)), g;
  }, m = Object.fromEntries(Object.entries({ scope: c, topology: u.of, volume: f.of, bbox: h.of, nameFaces: d }).map(([p, b]) => [p, { value: b, enumerable: !0, configurable: !0, writable: !0 }]));
  return { kernel: Object.create(e, m), kept: a };
}
function fm(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (s?.kind !== "exact-feature" && s?.kind !== "loft" && s?.kind !== "code")
    throw new B("invalid-input", T`${n} is not an exact feature`);
  const r = Lt(e, t, n, { local: !0, limits: o.limits, breps: o.breps });
  if (!e.isValid(r))
    throw new B("kernel-failure", T`${s.name}: the exact result is not a valid closed solid.`);
  const i = On(e, r, s.name);
  if (s.kind === "code")
    return { display: { sourceKey: Xp(s.program), ...i }, volume: e.volume(r) };
  if (s.kind === "loft")
    return { display: { sourceKey: Sh(t, n), ...i }, volume: e.volume(r) };
  const a = Ey(r, n), c = Or(t, n) ? Yy(e, t, r) : [], l = s.sketchId ? e.solidCount(r) : 1;
  return { display: { sourceKey: Tr(t, n), ...i, ...c.length ? { seams: c } : {} }, volume: e.volume(r), ...a ? { bend: a } : {}, ...l > 1 ? { pieces: l } : {} };
}
const Gc = 2e3, Vc = 6e3, sa = 4e5;
function Aa(e) {
  const t = Math.hypot(...e.max.map((n, o) => n - e.min[o]));
  return Math.min(0.05, Math.max(0.01, t * 2e-4));
}
const wM = (e) => e.flatMap((t) => [t[0], t[1], t[2]]);
function xM(e, t) {
  if (!e || !t)
    return;
  const n = e.lastIndexOf("/") + 1, o = t.get(e.slice(n));
  return o && e.slice(0, n) + o;
}
function um(e, t, n, o, s = { triangles: sa }, r) {
  const i = r && Am(r), a = e.topology(t);
  if (a.faces.length > Gc || a.edges.length > Vc)
    throw new B("unsupported", T`${o} has ${a.faces.length} faces and ${a.edges.length} edges, more than an exact drawing takes (${Gc} and ${Vc}).`);
  const c = e.bbox(t), l = { min: [...c.min], max: [...c.max] }, u = Aa(l);
  let f = xn(e, t, { tolerance: u, angleDeg: 10, faces: !0 });
  if (f?.bands && f.planarFallbacks && (f = xn(e, t, { tolerance: u, angleDeg: 10, bands: !1, faces: !0 })), !f?.faceOf)
    throw new B("unsupported", T`${o}: the exact kernel did not mesh the body face by face.`);
  const h = f.indices.length / 3;
  if (h > s.triangles)
    throw new B("unsupported", T`${o}: the exact drawing would need more than ${sa} triangles.`);
  return s.triangles -= h, {
    id: n,
    name: o,
    tolerance: u,
    bounds: l,
    faces: a.faces.map((d) => {
      const m = xM(d.name, r?.origins), p = d.name ? i?.(d.name) : void 0;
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
      points: wM(d.points),
      closed: d.closed,
      length: d.length,
      ...d.curve === "circle" && d.radius !== void 0 && d.center && d.axis ? { circle: { center: [...d.center], radius: d.radius, axis: [...d.axis] } } : {}
    })),
    mesh: { positions: Float64Array.from(f.positions), indices: Uint32Array.from(f.indices), faceOf: Uint32Array.from(f.faceOf) }
  };
}
function hm(e, t, n, o) {
  const s = [], r = [], i = { triangles: sa };
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      s.push(e.scope(() => {
        const l = us(), u = Ia(e, t, a, { limits: o.limits, breps: o.breps, named: !0, notes: l });
        if (!e.isValid(u))
          throw new B("kernel-failure", T`${c}: the exact result is not a valid closed solid.`);
        return um(e, u, a, c, i, l);
      }));
    } catch (l) {
      if (o.fatal(l))
        throw l;
      const u = l instanceof Rs ? l.diagnostic.code : l instanceof B ? l.code : "kernel-failure";
      r.push({ id: a, name: c, code: u, message: l instanceof Error ? l.message : String(l) });
    }
  }
  return { bodies: s, failures: r };
}
const vM = /#(\d+)\s*=\s*([^';]*(?:'[^']*'[^';]*)*);/g, $M = { PLANE: "plane", CYLINDRICAL_SURFACE: "cylinder", CONICAL_SURFACE: "cone", SPHERICAL_SURFACE: "sphere", TOROIDAL_SURFACE: "torus" }, EM = { red: "#ff0000", green: "#00ff00", blue: "#0000ff", yellow: "#ffff00", magenta: "#ff00ff", cyan: "#00ffff", black: "#000000", white: "#ffffff" }, Dr = (e) => e === void 0 ? "" : /^[A-Za-z0-9_]*/.exec(e)[0].toUpperCase(), ks = (e) => e === void 0 ? [] : Array.from(e.replace(/'[^']*'/g, "''").matchAll(/#(\d+)/g), (t) => Number(t[1])), SM = (e) => Math.round(Math.min(1, Math.max(0, e)) * 255).toString(16).padStart(2, "0");
function dm(e) {
  const t = e.includes("/*") ? e.replace(/\/\*[\s\S]*?\*\//g, "") : e, n = /* @__PURE__ */ new Map();
  for (const o of t.matchAll(vM))
    n.set(Number(o[1]), o[2].trim());
  return n;
}
function mm(e, t) {
  const n = [], o = [];
  for (const s of ks(e.get(t))) {
    const r = Dr(e.get(s)) === "ORIENTED_CLOSED_SHELL" ? ks(e.get(s))[0] : s, i = ks(e.get(r));
    n.push(...i), o.push(...i.map(() => r));
  }
  return { ids: n, shells: o, kinds: n.map((s) => $M[Dr(e.get(ks(e.get(s)).at(-1) ?? -1))]) };
}
const AM = (e) => /^(MANIFOLD_SOLID_BREP|BREP_WITH_VOIDS|FACETED_BREP)$/.test(Dr(e));
function TM(e, t) {
  if (!/STYLED_ITEM/i.test(e))
    return t.map(() => {
    });
  const n = dm(e), o = /* @__PURE__ */ new Map(), s = (l, u = 0) => {
    if (o.has(l))
      return o.get(l);
    const f = n.get(l), h = Dr(f);
    let d;
    if (h === "COLOUR_RGB") {
      const m = f.replace(/'[^']*'/g, "").match(/[-+\d.][-+\d.eE]*/g)?.map(Number) ?? [];
      m.length === 3 && m.every(Number.isFinite) && (d = "#" + m.map(SM).join(""));
    } else if (h === "DRAUGHTING_PRE_DEFINED_COLOUR")
      d = EM[/'([^']*)'/.exec(f)?.[1].trim().toLowerCase() ?? ""];
    else if (f && u < 12 && !/^(CURVE|POINT|TEXT|SYMBOL)_/.test(h)) {
      for (const m of ks(f))
        if (d = s(m, u + 1))
          break;
    }
    return o.set(l, d), d;
  }, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const l of n.values()) {
    const u = Dr(l);
    if (u !== "STYLED_ITEM" && u !== "OVER_RIDING_STYLED_ITEM")
      continue;
    const f = /^\w+\s*\(\s*'[^']*'(?:'[^']*')*\s*,\s*\(([^)]*)\)\s*,\s*#(\d+)/.exec(l);
    if (f)
      for (const h of ks(f[1])) {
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
      const { ids: u, shells: f, kinds: h } = mm(n, l), d = u.map((m, p) => c(m) ?? c(f[p]));
      a.set(l, d.some(Boolean) ? { ids: u, kinds: h, colours: d } : void 0);
    }
    return a.get(l);
  });
}
const pm = (e, t) => e.length === t.ids.length && t.kinds.every((n, o) => n === void 0 || n === e[o].surface);
function Vl(e, t, n) {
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
  if (a.length > ur && s !== i && (i = s, a = r(s)), a.length > ur) {
    const c = new Set([...a].sort((l, u) => e[u[0]].area - e[l[0]].area).slice(0, ur));
    a = a.filter((l) => c.has(l));
  }
  return { color: i, looks: a };
}
function gm(e, t, n, o, s) {
  const r = e.bbox(n), i = { tolerance: Aa({ min: [...r.min], max: [...r.max] }), angleDeg: 15, faces: !0 }, a = xn(e, t, i), c = xn(e, n, i);
  if (!a?.faceOf || !c?.faceOf)
    return;
  const l = Array.from(c.positions);
  if (s)
    for (let m = 0; m < l.length; m += 3) {
      const p = s([l[m], l[m + 1], l[m + 2]]);
      for (let b = 0; b < 3; b++)
        l[m + b] = p[b];
    }
  const u = Hp(a, { positions: l, indices: c.indices, face: c.faceOf }), f = e.topology(t).faces.map((m) => m.name), h = /* @__PURE__ */ new Map(), d = a.positions;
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
function IM(e, t) {
  const n = t.flatMap((g, y) => g.colours?.some(Boolean) ? [y] : []);
  if (!n.length)
    return { step: e, lost: [] };
  const o = dm(e), s = [...o].flatMap(([g, y]) => AM(y) ? [g] : []), r = [], i = /* @__PURE__ */ new Map(), a = [], c = [];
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
    const M = w.map(($) => mm(o, $)), x = { ids: M.flatMap(($) => $.ids), kinds: M.flatMap(($) => $.kinds) };
    if (!h || !d || !pm(g.faces, x)) {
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
const Iu = 1e-7, Pu = 1e-6, Xc = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, Nu = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12), Hc = (e) => [e[0], e[1], e[2]], PM = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function bm(e, t, n) {
  const o = { of: n.map(() => {
  }), lost: [] };
  let s, r;
  try {
    if (s = new TextDecoder("latin1").decode(t), !/STYLED_ITEM/.test(s))
      return o;
    r = Fh(s).solids;
  } catch {
    return o;
  }
  if (r.length !== n.length)
    return o;
  const i = [], a = TM(s, r);
  return { lost: i, of: n.map(({ solid: c, instanceOf: l }, u) => {
    const f = typeof l == "number" ? void 0 : a[u];
    if (f) {
      if (!pm(e.topology(c).faces, f)) {
        i.push(u);
        return;
      }
      return f.colours;
    }
  }) };
}
function Xl(e) {
  if (!(e instanceof B))
    return e;
  const t = e.message;
  let n, o;
  return /^This is not a STEP file/.test(t) ? o = T("This is not a STEP file: it does not start with ISO-10303-21.") : /^The STEP file is incomplete/.test(t) ? o = T("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).") : /^STEP input must not be empty/.test(t) ? o = T("The STEP file is empty.") : /^The STEP file holds no solid/.test(t) ? o = T("The STEP file holds no solid (no B-rep body).") : (n = /^The STEP file is malformed: ([\s\S]*)$/.exec(t)) ? o = T`The STEP file is malformed: ${n[1]}` : (n = /^The STEP file cannot be read exactly: ([\s\S]*)$/.exec(t)) ? o = T`The STEP file cannot be read exactly, so nothing was imported: ${n[1]}` : (n = /^The STEP file's (.*) is an open surface \(a sheet\), not a closed solid\.$/.exec(t)) ? o = T`The STEP file's ${n[1]} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (n = /^The STEP file's (.*) is not a valid closed solid, even after repair\.$/.exec(t)) ? o = T`The STEP file's ${n[1]} is not a valid closed solid, even after repair, so nothing was imported.` : (n = /^The STEP file holds (\d+) bodies; at most (\d+) can be imported\.$/.exec(t)) && (o = T`The STEP file holds ${n[1]} bodies; at most ${n[2]} can be imported at once.`), o ? new B(e.code, o, { cause: e }) : e;
}
function ym(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The STEP file is empty."));
  if (t.byteLength > Li)
    throw new B("unsupported", T`The STEP file is larger than ${Li / 1048576} MiB.`);
  let s;
  o?.({ phase: "read", done: 0, total: 1 });
  try {
    s = e.importStepBodies(t, { maxBodies: Gr });
  } catch (u) {
    throw Xl(u);
  }
  const r = n.replace(/\.(step|stp)$/i, "") || "STEP body", i = s.bodies.length, a = bm(e, t, s.bodies), c = [...s.notes], l = s.bodies.map(({ solid: u, name: f, color: h, occurrence: d, instanceOf: m, placement: p }, b) => {
    o?.({ phase: "body", done: b, total: i });
    const g = PM(f) || (i > 1 ? `${r} ${b + 1}` : r), y = { name: g, occurrence: d ? d.map(($) => ({ product: $.product, instance: $.instance })) : null, color: Xc(h) };
    if (typeof m == "number" && p) {
      const $ = p.rotation;
      return { ...y, copyOf: { source: m, transform: { position: Hc(p.translation), rotation: ba([$[0][0], $[0][1], $[0][2], $[1][0], $[1][1], $[1][2], $[2][0], $[2][1], $[2][2]]), scale: [1, 1, 1] } } };
    }
    const w = a.of[b];
    if (a.lost.includes(b) && c.push(`The face colours of ${g} were not kept`), !w)
      return { ...y, body: tn(e, u, g) };
    const { color: M, looks: x } = Vl(e.topology(u).faces, w, y.color);
    return { ...y, color: M, body: tn(e, u, g), ...x.length ? { looks: x } : {} };
  });
  return o?.({ phase: "body", done: i, total: i }), { bodies: l, notes: c };
}
function tn(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  if (i.length > Bi)
    throw new B("unsupported", T`${n}: its exact B-rep is larger than ${Bi / 1048576} MiB as STEP, so it cannot be stored in the model.`);
  const a = On(e, t, n, dc);
  return C2(n, o, r, a, dc.tolerance), { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: Hc(r.min), max: Hc(r.max) }, display: a };
}
function Lr(e, t, n) {
  const o = e.importStepBodies(t.brep.text, { maxBodies: 1 });
  if (o.bodies.length !== 1)
    throw new B("kernel-failure", T`${n}: the stored exact B-rep does not hold exactly one solid.`);
  const s = o.bodies[0].solid, r = e.bbox(s), i = t.measures;
  if (Nu(e.volume(s), i.volume) > Iu || Nu(e.area(s), i.area) > Iu || [0, 1, 2].some((a) => Math.abs(r.min[a] - i.min[a]) > Pu || Math.abs(r.max[a] - i.max[a]) > Pu))
    throw s.dispose(), new B("kernel-failure", T`${n}: its stored exact B-rep does not read back as it was imported (volume, area or box differ), so exact work on it is refused. Import the STEP file again.`);
  return s;
}
const NM = 8, ku = (e) => JSON.stringify(e);
function wr(e, t = 16, n) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), r = (a, c) => Lr(e, a, c), i = (a) => `${Kp(a)}|${JSON.stringify(a.measures)}`;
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
          const p = ku(m);
          if (o.has(p)) {
            const b = o.get(p);
            o.delete(p), o.set(p, b), l.add(p);
            continue;
          }
          try {
            const { shape: b } = ma(m);
            if (!eM(b))
              continue;
            const g = xd(b), y = e.scope(() => co(e, b, g));
            y && (o.set(p, { solid: y, shape: b, names: g }), l.add(p));
          } catch (b) {
            if (to(b))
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
        if (o.size <= Math.max(NM, l.size))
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
      return o.get(ku(a));
    },
    /** Joined bodies that took long to build (kept-solids.ts). */
    kept: n,
    /** Whether this cache frees `solid`. */
    owns(a) {
      const c = oa(a);
      return [...s.values(), ...[...o.values()].map((l) => l.solid)].some((l) => oa(l) === c);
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
const Ta = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], uo = (e) => {
  throw new B("invalid-input", e);
};
function kM(e, t, n, o, s) {
  const r = e.topology(o).faces.filter((c) => c.name === s.face);
  r.length || uo(T`The face ${Oo(t, s.face)} no longer exists after a change. Choose another face; nothing was rebuilt.`);
  const i = D1(t, n.source, s);
  let a;
  for (const c of r) {
    const l = e.sheet.curvatureAt(o, c.index, i), u = Math.hypot(...l.point.map((f, h) => f - i[h]));
    (!a || u < a.d) && (a = { d: u, face: c, at: { point: [...l.point], normal: [...l.normal] } });
  }
  return { face: a.face, pieces: r.map((c) => c.index), frame: L1(t, n.source, { ...a.face, name: s.face }, a.at) };
}
const Mm = Math.PI / 16;
function _u(e) {
  const t = (r, i, a, c) => ({ at: (l) => [r[0] + i * Math.cos(a + c * l), r[1] + i * Math.sin(a + c * l)], turn: Math.abs(c), pieces: Math.max(1, Math.ceil(Math.abs(c) / Mm)) });
  if (e.kind === "circle")
    return [0, 1].map((r) => t(e.center, e.radius, r * Math.PI, Math.PI));
  const n = e.points.length, o = e.points.map((r, i) => {
    const a = e.points[(i + 1) % n], c = e.bulges[i] ?? 0, l = c ? Wp(r, a, c) : void 0;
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
const ra = (e, t) => {
  const n = e.at(Math.max(0, t - 1e-4)), o = e.at(Math.min(1, t + 1e-4)), s = Math.hypot(o[0] - n[0], o[1] - n[1]) || 1;
  return [(o[0] - n[0]) / s, (o[1] - n[1]) / s];
};
function _M(e) {
  const t = (s) => {
    const r = ra(e[(s + e.length - 1) % e.length], 1), i = ra(e[s], 0);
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
function CM(e, t, n, o, s) {
  const r = [t[0].at(0)];
  let i = 1 / 0;
  for (const d of t) {
    const m = d.at(0), p = d.at(1), b = Math.hypot(p[0] - m[0], p[1] - m[1]) * Math.max(Math.abs(n.bend(m[1])), Math.abs(n.bend(p[1]))), g = Math.min(64, Math.max(d.pieces, Math.ceil(b / 0.15)));
    if (g === 1 && d.turn && i + d.turn + b <= Mm) {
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
  const l = c[a], u = c.map((d) => d / l), f = [ra(t[0], 0), ra(t[t.length - 1], 1)], h = (d) => {
    const m = r.map(([w, M]) => n.at(w, M, d)), p = new Array(a + 1);
    [0, a].forEach((w, M) => {
      const [x, $] = r[w], [E, v] = f[M], A = 1e-4 * l, S = n.at(x - E * A, $ - v * A, d), I = n.at(x + E * A, $ + v * A, d);
      p[w] = I.map((N, _) => (N - S[_]) / 2e-4);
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
function OM(e, t, n) {
  const { faces: o, edges: s } = e.topology(t), r = new Set(n);
  for (let i = !0; i; ) {
    i = !1;
    for (const a of s) {
      const [c, l] = a.faces;
      if (a.faces.length !== 2 || r.has(c) === r.has(l) || o[c].surface === "plane" || o[l].surface === "plane")
        continue;
      const u = a.points[a.points.length >> 1], f = e.sheet.curvatureAt(t, c, u).normal, h = e.sheet.curvatureAt(t, l, u).normal;
      Ta(f, h) > Math.cos(Math.PI / 180) && (r.add(c), r.add(l), i = !0);
    }
  }
  return [...r].sort((i, a) => i - a);
}
const Kc = () => T("The face cannot be moved that far here. Choose a smaller distance.");
function wm(e, t, n, o) {
  let s;
  const r = e.sheet.facesOf(t, n), i = e.topology(t).faces.find((c) => c.index === n[0]), a = Ta(e.sheet.curvatureAt(r, 0, i.point).normal, e.sheet.curvatureAt(t, i.index, i.point).normal) < 0;
  try {
    s = e.sheet.thicken(r, a ? -o : o);
  } catch (c) {
    throw c instanceof B && !/close around a volume/.test(c.message) ? new B(c.code, Kc(), { cause: c }) : c;
  }
  return e.isValid(s) || uo(Kc()), s;
}
function FM(e, t, n, o, s, r, i) {
  const a = Ih(V1(s.profile, r)).map(({ outer: v, holes: A }) => ({ outer: _u(v), holes: A.map(_u) })), c = a.flatMap((v) => v.outer.flatMap((A) => Array.from({ length: 9 }, (S, I) => A.at(I / 8)))), l = c.map((v) => v[0]), u = c.map((v) => v[1]), f = Math.min(...u), h = Math.max(...u);
  o.tip !== void 0 && o.tip > f == o.tip < h && uo(T("The sketch reaches over the tip of the cone. Move it away from the tip or make it smaller.")), Math.max(...l) - Math.min(...l) > 0.995 * Math.min(o.round(f), o.round(h)) && uo(T("The sketch is longer than the way round the face. Make it smaller."));
  const d = Math.max(Math.abs(o.bend(f)), Math.abs(o.bend(h))), m = o.bend(f) > 0 ? -1 : 1, p = 0.98 / d;
  Math.sign(i) === m && Math.abs(i) >= 0.95 / d && uo(Kc());
  const b = Math.max(0.5, 0.2 * Math.abs(i)), g = (v) => Math.sign(v) === m ? Math.sign(v) * Math.min(Math.abs(v), p) : v, y = g(Math.min(0, i) - b), w = g(Math.max(0, i) + b), M = wm(e, t, n, i), x = (v, A) => {
    const S = e.sheet.stitch(_M(A).map((I) => CM(e, I, o, y, w)));
    if (S.kind !== "sheet")
      throw new B("kernel-failure", T("The outline could not be rolled onto the face."));
    try {
      return e.sheet.split(v, S.sheet);
    } catch (I) {
      throw I instanceof B && /does not cut through/.test(I.message) ? new B("invalid-input", T("The sketch does not lie on the face. Move it, or choose another spot."), { cause: I }) : I;
    }
  }, $ = a.map(({ outer: v, holes: A }) => A.reduce((S, I) => x(S, I)[1], x(M, v)[0])), E = a.reduce((v, A) => v + [A.outer, ...A.holes].reduce((S, I, N) => S + (N ? -1 : 1) * I.reduce((_, C) => {
    for (let P = 0; P < 32; P++) {
      const k = C.at(P / 32), F = C.at((P + 1) / 32);
      _ += (k[0] * F[1] - k[1] * F[0]) / 2;
    }
    return _;
  }, 0), 0), 0);
  return { tools: $, most: E * Math.abs(i) * (1 + (Math.sign(i) === m ? 0 : Math.abs(i) * d / 2)) };
}
function RM(e, t, n, o, s, r, i) {
  const a = (f, h) => {
    const d = e.intersect(wm(e, f, h, i), o);
    return e.components(d).filter((m) => zM(e, m, f, h, r));
  }, c = OM(e, t, n), l = () => {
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
  return uo(T("The sketch does not lie on the face. Move it, or choose another spot."));
}
function zM(e, t, n, o, s) {
  const r = e.massProperties(t).centroid;
  let i;
  for (const a of o) {
    const c = e.sheet.curvatureAt(n, a, r), l = Math.hypot(...c.point.map((u, f) => u - r[f]));
    (!i || l < i.d) && (i = { d: l, normal: c.normal });
  }
  return !!i && Ta(i.normal, s.n) > 0;
}
function DM(e, t, n, o, s, r, i) {
  const { face: a, pieces: c, frame: l } = kM(e, t, n, o, r.plane), u = s.operation === "extrude", f = e.volume(o), h = u ? s.size : -s.size, d = `${n.id}:g`, { min: m, max: p } = e.bbox(o), b = [0, 1, 2, 3, 4, 5, 6, 7].map((N) => Ta([N & 1 ? p[0] : m[0], N & 2 ? p[1] : m[1], N & 4 ? p[2] : m[2]].map((_, C) => _ - l.origin[C]), l.n)), g = Math.min(...b, 0) - Math.abs(h) - 1, y = Math.max(...b, 0) + Math.abs(h) + 1, w = Os(r, (N) => jt(N, t)), M = (N) => e.translate(e.extrude(N, y - g), [0, 0, g]), x = () => Ft(e, e.translate(_o(e, e.extrude(i(r), y - g), w, d), [0, 0, g]), l, l.origin);
  let $, E;
  if (s.through)
    $ = [x()];
  else if ($l(a) && !s.projected) {
    const N = B1(a, l), _ = FM(e, o, c, N, r, t, h);
    $ = _.tools.map((C) => ay(e, C, (P) => N.back(P), w, d)), E = _.most;
  } else {
    const { min: N, max: _ } = e.profile.bounds(i(r)), C = 3 * Math.abs(h) + 0.3 * Math.max(_[0] - N[0], _[1] - N[1]), P = Ft(e, M(e.profile.translate(e.profile.rectangle(_[0] - N[0] + 2 * C, _[1] - N[1] + 2 * C, !0), [(N[0] + _[0]) / 2, (N[1] + _[1]) / 2])), l, l.origin);
    $ = RM(e, o, c, x(), P, l, h);
  }
  const v = e.solidCount(o), A = u ? e.union(o, ...$) : e.subtract(o, ...$), S = Math.abs(e.volume(A) - f);
  S > 1e-9 || uo(u ? T("This extrusion adds nothing to the body: it lies inside it.") : T("This cut misses the body: draw the sketch where the face is.")), u && e.solidCount(A) > v && uo(T("This extrusion does not touch the body: draw the sketch where the face is.")), e.volume(A) > 1e-9 || uo(T("This cut takes away the whole body."));
  const I = (N) => String(Number(N.toPrecision(6)));
  if (E !== void 0 && S > E * (1 + 1e-3) + 1e-6)
    throw new B("kernel-failure", u ? T`The exact kernel added ${I(S)} mm³ instead of at most ${I(E)} mm³. The model was not changed.` : T`The exact kernel cut ${I(S)} mm³ out of the body instead of at most ${I(E)} mm³. The model was not changed.`);
  return A;
}
const bo = (e) => String(Number(e.toPrecision(6))), Ja = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], xm = 1;
function Cu(e, t, n, o, s) {
  if (typeof s.plane != "object")
    throw new B("invalid-input", T`${n.name}: its sketch does not lie on a face.`);
  if (typeof s.plane != "object" || !("face" in s.plane))
    throw new B("invalid-input", T("Sketch does not lie on a face."));
  const r = s.plane.face, i = e.topology(o).faces.filter((a) => a.name === r);
  try {
    return bl(t, n.source, r, Sr(i, () => Oo(t, r)));
  } catch (a) {
    throw new B("invalid-input", a instanceof Error ? a.message : String(a));
  }
}
function LM(e, t, n) {
  const { min: o, max: s } = e.bbox(t), r = [0, 1, 2, 3, 4, 5, 6, 7].map((a) => [a & 1 ? s[0] : o[0], a & 2 ? s[1] : o[1], a & 4 ? s[2] : o[2]]), i = (a) => [0, 1, 2].reduce((c, l) => c + (a[l] - n.origin[l]) * n.n[l], 0);
  return Math.max(0, -Math.min(...r.map(i))) + xm;
}
function ss(e, t, n, o, s, r, i, a) {
  const c = _o(e, e.extrude(s, a - i), Os(o, (l) => jt(l, t)), `${n}:g`);
  return Ft(e, e.translate(c, [0, 0, i]), r, r.origin);
}
function BM(e, t, n, o, s, r, i, a, c) {
  const l = i === "extrude" ? r.n : [-r.n[0], -r.n[1], -r.n[2]], u = Math.hypot(...a.normal);
  if (!(u > 1e-12))
    throw new B("invalid-input", T("The target face has no direction."));
  const f = [a.normal[0] / u, a.normal[1] / u, a.normal[2] / u], h = Ja(f, l);
  if (Math.abs(h) < 0.05)
    throw new B("invalid-input", T("The target face is parallel to the extrusion direction and cannot cap it."));
  const d = h > 0 ? f : [-f[0], -f[1], -f[2]], m = Math.abs(h), p = Ja(d, a.point) + c, { contour: b, islands: g = [] } = Yp({ ...o, plane: "XY" }, t), w = [...b, ...g.flatMap((I) => I.contour)].map(([I, N]) => Zp(r, I, N, 0)).map((I) => (p - Ja(d, I)) / m), M = Math.min(...w), x = Math.max(...w);
  if (!(x > 1e-6))
    throw new B("invalid-input", T("The target face lies behind the sketch in this direction."));
  if (M < -1e-6)
    throw new B("invalid-input", T("The target face crosses behind part of the sketch."));
  const $ = 1e-7 * Math.max(1, x);
  if (x - M <= $) {
    const I = (M + x) / 2;
    return { tool: i === "extrude" ? ss(e, t, n, o, s, r, 0, I) : ss(e, t, n, o, s, r, -I, 0), maxDepth: I };
  }
  const E = x + Math.max(1, 0.1 * x), v = i === "extrude" ? ss(e, t, n, o, s, r, 0, E) : ss(e, t, n, o, s, r, -E, 0), A = [a.point[0] + d[0] * c, a.point[1] + d[1] * c, a.point[2] + d[2] * c], S = e.subtract(v, Od(e, v, A, d));
  if (!e.isValid(S) || !(e.volume(S) > 1e-9))
    throw new B("invalid-input", T("The target face lies behind the sketch in this direction."));
  return { tool: S, maxDepth: x };
}
function UM(e, t, n, o, s, r, i) {
  const a = qp(t, s.sketchId, n.name);
  if (typeof a.plane == "object" && "at" in a.plane && s.operation === "mark")
    throw new B("invalid-input", T("Only a sketch on a flat face splits it."));
  if (typeof a.plane == "object" && "at" in a.plane) {
    if (s.upTo)
      throw new B("invalid-input", T("Up to face is only supported for sketches on a flat face."));
    return DM(e, t, n, o, s, a, r);
  }
  if (s.operation === "mark") {
    const M = Cu(e, t, n, o, a), x = a.plane.face, { faces: $ } = e.topology(o), E = Math.hypot(...((v) => v.max.map((A, S) => A - v.min[S]))(e.bbox(o))) + xm;
    return Dl(e, o, $.filter((v) => v.name === x).map((v) => v.index), ss(e, t, n.id, a, r(a), M, -E, E), (v) => Oc(n.id, v));
  }
  const c = Cu(e, t, n, o, a), l = r(a), u = e.profile.area(l), f = e.volume(o), h = e.solidCount(o), d = (M) => {
    throw new B("invalid-input", M);
  };
  if (s.upTo) {
    const M = a.plane.face;
    if ("face" in s.upTo && s.upTo.face === M && d(T("The target face must be different from the sketch face.")), !i)
      throw new B("invalid-input", T("The target face could not be resolved."));
    const x = i(s.upTo), { tool: $, maxDepth: E } = BM(e, t, n.id, a, l, c, s.operation, x, s.size);
    if (s.operation === "extrude") {
      const N = e.union(o, $), _ = e.volume(N) - f, C = u * E;
      if (e.solidCount(N) > h && d(T("This extrusion does not touch the body: draw the sketch where the face is.")), _ > 1e-9 || d(T("This extrusion adds nothing to the body: it lies inside it.")), _ > C * (1 + 1e-6) + 1e-6)
        throw new B("kernel-failure", T`The exact kernel added ${bo(_)} mm³ instead of at most ${bo(C)} mm³. The model was not changed.`);
      return N;
    }
    const v = e.subtract(o, $), A = f - e.volume(v), S = u * E;
    if (A > 1e-9 || d(T("This cut misses the body: draw the sketch where the face is.")), A > S * (1 + 1e-6) + 1e-6)
      throw new B("kernel-failure", T`The exact kernel cut ${bo(A)} mm³ out of the body instead of at most ${bo(S)} mm³. The model was not changed.`);
    e.volume(v) > 1e-9 || d(T("This cut takes away the whole body."));
    const I = pu(o);
    return I && e.solidCount(v) === h && Math.abs(A - u * I.thickness) <= 1e-6 * Math.max(1, A) && Vn(o, v), v;
  }
  if (s.operation === "extrude") {
    const M = ss(e, t, n.id, a, l, c, 0, s.size), x = e.union(o, M), $ = e.volume(x) - f, E = u * s.size;
    if (e.solidCount(x) > h && d(T("This extrusion does not touch the body: draw the sketch where the face is.")), $ > 1e-9 || d(T("This extrusion adds nothing to the body: it lies inside it.")), $ > E * (1 + 1e-6) + 1e-6)
      throw new B("kernel-failure", T`The exact kernel added ${bo($)} mm³ instead of at most ${bo(E)} mm³. The model was not changed.`);
    return x;
  }
  const m = s.through ? LM(e, o, c) : s.size, p = ss(e, t, n.id, a, l, c, -m, 0), b = e.subtract(o, p), g = f - e.volume(b), y = u * m;
  if (g > 1e-9 || d(T("This cut misses the body: draw the sketch where the face is.")), g > y * (1 + 1e-6) + 1e-6)
    throw new B("kernel-failure", T`The exact kernel cut ${bo(g)} mm³ out of the body instead of at most ${bo(y)} mm³. The model was not changed.`);
  e.volume(b) > 1e-9 || d(T("This cut takes away the whole body."));
  const w = pu(o);
  return w && e.solidCount(b) === h && Math.abs(g - u * w.thickness) <= 1e-6 * Math.max(1, g) && Vn(o, b), b;
}
const Br = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], ia = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Hl = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], fs = (e) => Math.hypot(e[0], e[1], e[2]), jM = 500, GM = (e) => {
  const t = e[0], n = Br(e[e.length - 1], t), o = fs(n);
  return o > 0 && e.every((s) => fs(Hl(Br(s, t), n)) / o < 1e-7 * Math.max(1, o));
};
function VM({ edges: e, faces: t }) {
  if (t.length > jM || e.some((i) => i.faces.length !== 2 || !GM(i.points)))
    return;
  const n = t.map(() => []);
  for (const i of e)
    for (const a of i.faces)
      n[a].push(i.points[0], i.points[i.points.length - 1]);
  const o = Math.max(1, ...n.flat().map(fs)), s = 1e-7 * o;
  if (t.some((i, a) => n[a].some((c) => Math.abs(ia(Br(c, i.point), i.normal)) > s)))
    return;
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i, a) => {
    const [c, l] = i.faces.map((u) => t[u].normal);
    ia(c, l) > 0 && fs(Hl(c, l)) < 1e-7 && r.add(a);
  }), r.size ? r : void 0;
}
function XM(e, t, n, o, s) {
  const r = On(e, t, ""), i = xh(r.positions, r.indices), a = e.volume(t);
  let c = e.polyhedron(i.points, i.faces.map((p) => p.holes.length ? p : p.outer), { tolerance: 2e-5 });
  if (!e.isValid(c) || Math.abs(e.volume(c) - a) > 1e-6 * a)
    return;
  const l = e.topology(c), u = 1e-5 * Math.max(1, ...i.points.map(fs)), f = (p) => [p.points[0], p.points[p.points.length - 1]], h = /* @__PURE__ */ new Map(), d = l.faces.map(() => null);
  for (const [p, b] of n.edges.entries()) {
    if (o.has(p))
      continue;
    const [g, y] = f(b), w = l.edges.findIndex((M) => {
      const [x, $] = f(M), E = Br($, x), v = fs(E);
      return [g, y].every((A) => {
        const S = Br(A, x), I = ia(S, E) / v;
        return I > -u && I < v + u && fs(Hl(S, E)) / v < u;
      });
    });
    if (w < 0)
      return;
    h.set(w, [...h.get(w) ?? [], p]);
    for (const M of b.faces)
      for (const x of l.edges[w].faces)
        ia(n.faces[M].normal, l.faces[x].normal) > 1 - 1e-9 && (d[x] ?? (d[x] = n.faces[M].name));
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
function Ou(e, t, n, o) {
  let s, r;
  const i = () => (s = e.topology(t), r = VM(s), r);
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
      return e.tessellate(a, Ar), a;
    } catch (l) {
      c = l;
    }
  try {
    const l = XM(e, t, s, r, n);
    if (l) {
      const u = o(l.solid, l.edges);
      return e.tessellate(u, Ar), u;
    }
  } catch {
  }
  if (a)
    return a;
  throw c;
}
const Xe = (e, t = "invalid-input") => {
  throw new B(t, e);
}, Wc = (e) => {
  const t = [e.start, ...e.segments.map(HM)], n = [];
  for (let o = e.segments.length - 1; o >= 0; o--) {
    const s = e.segments[o], r = t[o];
    n.push(s.kind === "line" ? { kind: "line", to: r } : s.kind === "arc" ? { kind: "arc", via: s.via, to: r } : { kind: "spline", through: [...s.through.slice(0, -1).reverse(), r] });
  }
  return { start: ar(e), segments: n };
}, HM = (e) => e.kind === "spline" ? e.through[e.through.length - 1] : e.to, KM = (e, t) => {
  const n = (o) => [o[0] + t[0], o[1] + t[1], o[2] + t[2]];
  return { start: n(e.start), segments: e.segments.map((o) => o.kind === "line" ? { kind: "line", to: n(o.to) } : o.kind === "arc" ? { kind: "arc", via: n(o.via), to: n(o.to) } : { kind: "spline", through: o.through.map(n) }) };
}, rr = (e) => ({ start: e.start, segments: e.segments.map((t) => t.kind === "spline" ? { kind: "spline", through: t.through } : t) }), Wt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), xr = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], ai = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Is = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Vt = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n];
function WM(e, t, n, o = 32) {
  const s = xr(t, e), r = xr(n, e), i = ai(s, r), a = Is(i, i);
  if (a < 1e-18)
    return [t, n];
  const c = Is(s, s), l = Is(r, r), u = ai(r, i), f = ai(i, s), h = [e[0] + (c * u[0] + l * f[0]) / (2 * a), e[1] + (c * u[1] + l * f[1]) / (2 * a), e[2] + (c * u[2] + l * f[2]) / (2 * a)], d = Wt(e, h);
  if (!(d > 1e-12))
    return [t, n];
  const m = [(e[0] - h[0]) / d, (e[1] - h[1]) / d, (e[2] - h[2]) / d], p = Math.sqrt(a), b = [i[0] / p, i[1] / p, i[2] / p];
  let g = ai(b, m);
  const y = ($) => {
    const E = xr($, h), v = Math.atan2(Is(E, g), Is(E, m));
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
function qM(e, t = 16) {
  if (e.length <= 2)
    return e.slice(1);
  const n = e.length, o = [[2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1], 2 * e[0][2] - e[1][2]], ...e, [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1], 2 * e[n - 1][2] - e[n - 2][2]]], s = [];
  for (let r = 0; r < n - 1; r++) {
    const i = o[r], a = o[r + 1], c = o[r + 2], l = o[r + 3], u = 0, f = u + Math.max(1e-6, Math.sqrt(Wt(i, a))), h = f + Math.max(1e-6, Math.sqrt(Wt(a, c))), d = h + Math.max(1e-6, Math.sqrt(Wt(c, l)));
    for (let m = 1; m <= t; m++) {
      if (m === t) {
        s.push(c);
        continue;
      }
      const p = f + (h - f) * (m / t), b = Vt(i, a, (p - u) / (f - u)), g = Vt(a, c, (p - f) / (h - f)), y = Vt(c, l, (p - h) / (d - h)), w = Vt(b, g, (p - u) / (h - u)), M = Vt(g, y, (p - f) / (d - f));
      s.push(Vt(w, M, (p - f) / (h - f)));
    }
  }
  return s;
}
function To(e, t) {
  const n = [e.start];
  let o = e.start;
  for (const c of e.segments)
    if (c.kind === "line") {
      for (let l = 1; l <= 16; l++)
        n.push(l === 16 ? c.to : Vt(o, c.to, l / 16));
      o = c.to;
    } else c.kind === "arc" ? (n.push(...WM(o, c.via, c.to)), o = c.to) : (n.push(...qM([o, ...c.through])), o = c.through[c.through.length - 1]);
  const s = [0];
  for (let c = 1; c < n.length; c++)
    s.push(s[c - 1] + Wt(n[c - 1], n[c]));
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
    i.push(Vt(n[a], n[a + 1], f));
  }
  return i.push(n[n.length - 1]), i;
}
function YM(e, t = 13) {
  const n = To(e[0], t), o = To(e[1], t), s = To(Wc(e[2]), t), r = To(Wc(e[3]), t), i = n[0], a = n[t - 1], c = s[t - 1], l = s[0], u = [];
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
function ci(e, t, n) {
  const o = e.length;
  if (o === 2) {
    const a = e[1] - e[0], c = a > 1e-12 ? (n - e[0]) / a : 0;
    return Vt(t[0], t[1], c);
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
function ZM(e, t) {
  let n = 0, o = 0, s = 1 / 0;
  for (let r = 0; r < e.length; r++)
    for (let i = 0; i < t.length; i++) {
      const a = e[r][0] - t[i][0], c = e[r][1] - t[i][1], l = e[r][2] - t[i][2], u = a * a + c * c + l * l;
      u < s && (s = u, n = r, o = i);
    }
  return { ua: n / (e.length - 1), ub: o / (t.length - 1), point: Vt(e[n], t[o], 0.5), dist: Math.sqrt(s) };
}
function JM(e, t, n, o = 9) {
  const s = e.length, r = t.length, i = 65, a = e.map((w) => To(w, i)), c = t.map((w) => To(w, i)), l = Math.max(1, ...[...a, ...c].flat().flatMap((w) => w.map(Math.abs))), u = Math.max(0.25, 0.01 * l), f = Array.from({ length: s }, () => new Array(r)), h = new Array(r).fill(0), d = new Array(s).fill(0);
  for (let w = 0; w < s; w++)
    for (let M = 0; M < r; M++) {
      const x = ZM(a[w], c[M]);
      x.dist > u && Xe(T`${n}: U curve ${w + 1} and V curve ${M + 1} miss by ${x.dist.toPrecision(3)} mm. All U and V curves of a network must intersect.`), f[w][M] = x.point, h[M] += x.ua, d[w] += x.ub;
    }
  const m = h.map((w, M) => M === 0 ? 0 : M === r - 1 ? 1 : w / s), p = d.map((w, M) => M === 0 ? 0 : M === s - 1 ? 1 : w / r);
  for (let w = 1; w < r; w++)
    m[w] > m[w - 1] + 1e-6 || Xe(T`${n}: V curves must cross the U curves in strictly increasing order.`);
  for (let w = 1; w < s; w++)
    p[w] > p[w - 1] + 1e-6 || Xe(T`${n}: U curves must cross the V curves in strictly increasing order.`);
  const b = e.map((w) => To(w, o)), g = t.map((w) => To(w, o)), y = [];
  for (let w = 0; w < o; w++) {
    const M = w / (o - 1), x = [];
    for (let $ = 0; $ < o; $++) {
      const E = $ / (o - 1), v = ci(p, b.map((I) => I[$]), M), A = ci(m, g.map((I) => I[w]), E), S = ci(p, f.map((I) => ci(m, I, E)), M);
      x.push([v[0] + A[0] - S[0], v[1] + A[1] - S[1], v[2] + A[2] - S[2]]);
    }
    y.push(x);
  }
  return y;
}
function QM(e, t, n) {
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
function li(e, t, n) {
  let o = 3 * e[0] - 4 * t[0] + n[0], s = 3 * e[1] - 4 * t[1] + n[1], r = 3 * e[2] - 4 * t[2] + n[2], i = Math.hypot(o, s, r);
  return i < 1e-12 && (o = e[0] - t[0], s = e[1] - t[1], r = e[2] - t[2], i = Math.hypot(o, s, r)), i > 1e-12 ? [o / i, s / i, r / i] : [0, 0, 0];
}
function ew(e, t, n, o, s) {
  e.sheet.topology(n).faces.length !== 1 && Xe(T`${t}: only a single-face sheet can be extended.`);
  const i = e.sheet.nurbsOf(n, 0), [a, c] = i.degrees, l = i.points.length, u = i.points[0].length, f = i.knots[0][a], h = i.knots[0][l], d = i.knots[1][c], m = i.knots[1][u], p = 7;
  let b = Array.from({ length: p }, (w, M) => {
    const x = d + (m - d) * (M / (p - 1));
    return Array.from({ length: p }, ($, E) => QM(i, f + (h - f) * (E / (p - 1)), x));
  });
  const g = (w, M, x) => [w[0] + M[0] * x, w[1] + M[1] * x, w[2] + M[2] * x];
  if ((s === "all" || s === "u0") && (b = b.map((w) => [g(w[0], li(w[0], w[1], w[2]), o), ...w])), (s === "all" || s === "u1") && (b = b.map((w) => {
    const M = w.length - 1;
    return [...w, g(w[M], li(w[M], w[M - 1], w[M - 2]), o)];
  })), s === "all" || s === "v0") {
    const w = b[0].length;
    b = [Array.from({ length: w }, (x, $) => g(b[0][$], li(b[0][$], b[1][$], b[2][$]), o)), ...b];
  }
  if (s === "all" || s === "v1") {
    const w = b.length - 1, M = b[0].length, x = Array.from({ length: M }, ($, E) => g(b[w][E], li(b[w][E], b[w - 1][E], b[w - 2][E]), o));
    b = [...b, x];
  }
  const y = e.sheet.grid(b);
  return bs(e, t, y), y;
}
function tw(e, t) {
  const n = Wt(e.start, t.start) + Wt(ar(e), ar(t));
  return Wt(e.start, ar(t)) + Wt(ar(e), t.start) < n - 1e-9 ? { b: Wc(t), turned: !0 } : { b: t, turned: !1 };
}
function ir(e, t, n) {
  const { scale: o, rotation: s, position: r } = n.transform;
  let i = t;
  return o.some((a) => a !== 1) && (i = e.sheet.scale(i, o)), [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, c) => {
    s[c] && (i = e.sheet.rotate(i, a, s[c]));
  }), r.some((a) => a !== 0) && (i = e.sheet.translate(i, r)), i;
}
function vm(e, t = 45) {
  const n = e.length, o = e[0]?.length ?? 0, s = Math.cos(t * Math.PI / 180), r = (c, l, u) => {
    const f = xr(l, c), h = xr(u, l), d = Math.hypot(f[0], f[1], f[2]), m = Math.hypot(h[0], h[1], h[2]);
    return d > 1e-6 && m > 1e-6 ? Is(f, h) / (d * m) < s : null;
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
function Fu(e) {
  return e.length >= 4 ? [...e] : e.length === 2 ? [e[0], Vt(e[0], e[1], 1 / 3), Vt(e[0], e[1], 2 / 3), e[1]] : [e[0], Vt(e[0], e[1], 0.5), e[1], Vt(e[1], e[2], 0.5), e[2]];
}
function nw(e, t) {
  const n = t.length, o = t[0]?.length ?? 0, { rows: s, cols: r } = vm(t);
  if (!s.length && !r.length)
    return e.sheet.grid(t);
  const i = [0, ...s, n - 1], a = [0, ...r, o - 1];
  if ((i.length - 1) * (a.length - 1) > 64)
    return e.sheet.grid(t);
  const c = [];
  for (let u = 0; u < i.length - 1; u++)
    for (let f = 0; f < a.length - 1; f++) {
      const h = t.slice(i[u], i[u + 1] + 1).map((b) => Fu(b.slice(a[f], a[f + 1] + 1))), d = h[0].length, m = Array.from({ length: d }, (b, g) => Fu(h.map((y) => y[g]))), p = Array.from({ length: m[0].length }, (b, g) => Array.from({ length: d }, (y, w) => m[w][g]));
      c.push(e.sheet.grid(p));
    }
  const l = e.sheet.stitch(c);
  return l.kind === "sheet" ? l.sheet : e.sheet.grid(t);
}
function $m(e, t, n) {
  let o, s, r = !1;
  switch (n.from) {
    case "grid":
      o = nw(e, n.rows);
      break;
    case "cloud": {
      const i = n.points, a = [0, 1, 2].map((h) => Math.min(...i.map((d) => d[h]))), c = [0, 1, 2].map((h) => Math.max(...i.map((d) => d[h]))), l = Math.hypot(...c.map((h, d) => h - a[d])), u = e.sheet.fitPoints(i, { ...n.controls !== void 0 ? { controls: n.controls } : {}, ...n.smoothing !== void 0 ? { smoothing: n.smoothing } : {} });
      o = u.sheet, s = { maxDistance: u.report.maxDistance, rmsDistance: u.report.rmsDistance };
      const f = n.tolerance ?? Qp(l);
      s.maxDistance <= f || Xe(T`${n.name}: the points lie up to ${s.maxDistance.toPrecision(3)} mm from the fitted surface, more than the ${f.toPrecision(3)} mm allowed. They are no surface seen from one side (a height field). Give them as rows (a grid), or allow more with --tolerance.`);
      break;
    }
    case "between": {
      const i = tw(n.curves[0], n.curves[1]);
      r = i.turned, o = e.sheet.ruled(rr(n.curves[0]), rr(i.b));
      break;
    }
    case "along": {
      const i = jt(n.distance, t), a = n.direction.map((c) => c * i);
      o = e.sheet.ruled(rr(n.curves[0]), rr(KM(n.curves[0], a)));
      break;
    }
    case "fill":
      o = e.sheet.fill(n.curves.map(rr), { tangent: !1 });
      break;
    case "coons":
      o = e.sheet.grid(YM(n.curves));
      break;
    case "network":
      o = e.sheet.grid(JM(n.uCurves, n.vCurves, n.name));
      break;
  }
  return bs(e, n.name, o), { sheet: o, ...s ? { fit: s } : {}, ...r ? { turned: r } : {} };
}
function bs(e, t, n) {
  const o = e.sheet.problems(n);
  o.length && Xe(T`${t}: the kernel finds the surface faulty (${o.slice(0, 3).join("; ")}). It was not used.`, "kernel-failure");
  const s = e.sheet.bbox(n), r = Math.max(1e-6, ...[0, 1, 2].map((l) => s.max[l] - s.min[l])), i = e.sheet.area(n), a = e.sheet.tessellate(n, { tolerance: r * 1e-4, angleDeg: 5 }), c = Em(a);
  Math.abs(i - c) <= 0.01 * i + r * r * 1e-9 || Xe(T`${t}: the kernel gives the surface ${i.toPrecision(6)} mm², but its mesh has ${c.toPrecision(6)} mm². It was not used.`, "kernel-failure");
}
const Em = ({ positions: e, indices: t }) => {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const s = 3 * t[o], r = 3 * t[o + 1], i = 3 * t[o + 2], a = [e[r] - e[s], e[r + 1] - e[s + 1], e[r + 2] - e[s + 2]], c = [e[i] - e[s], e[i + 1] - e[s + 1], e[i + 2] - e[s + 2]];
    n += Math.hypot(a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]) / 2;
  }
  return n;
};
function Io(e, t, n, o) {
  const s = o.cache.get(n);
  if (s)
    return s;
  const r = t.nodes[n];
  let i;
  if (r?.kind === "surface")
    i = ir(e, $m(e, t, r).sheet, r);
  else if (r?.kind === "exact-feature" && r.operation === "join") {
    const a = Kl(e, t, r, Eo(r, t).surface, o);
    if (a.kind === "solid")
      return Xe(T`${r.name} is closed: it is a solid now, not a sheet. Use it as a body.`);
    i = ir(e, a.sheet, r);
  } else if (r?.kind === "exact-feature" && r.operation === "sheet-fillet") {
    const a = Eo(r, t).surface, c = Io(e, t, r.source, o), l = Io(e, t, r.others[0], o);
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
    bs(e, r.name, u), i = ir(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "trim") {
    const a = Eo(r, t).surface, c = Io(e, t, r.source, o), l = o.solid(r.others[0]), u = e.sheet.trim(c, l, a.keep === "inside" ? "inside" : "outside");
    bs(e, r.name, u), i = ir(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "extend") {
    const a = Eo(r, t).surface, c = Io(e, t, r.source, o), l = a.keep ?? "all";
    i = ir(e, ew(e, r.name, c, a.size, l), r);
  } else
    return Xe(T`${r?.name ?? n} is a solid, not a sheet. Thicken, join and cut take sheets; use Split for a flat cut of a solid.`);
  return o.cache.set(n, i), i;
}
function Sm(e) {
  const t = e.edges.filter((a) => a.faces.length === 1), n = new Set(t.map((a) => a.index)), o = [], s = (a) => {
    const c = e.edges[a].points;
    return [c[0], c[c.length - 1]];
  }, r = Math.max(1, ...t.flatMap((a) => a.points.flatMap((c) => c.map(Math.abs)))), i = 1e-6 * r;
  for (; n.size; ) {
    const a = n.values().next().value;
    n.delete(a);
    const c = [a];
    let [l, u] = s(a);
    for (let f = !0; f && Wt(l, u) > i; ) {
      f = !1;
      for (const h of n) {
        const [d, m] = s(h);
        if (Wt(d, u) <= i)
          u = m;
        else if (Wt(m, u) <= i)
          u = d;
        else if (Wt(d, l) <= i)
          l = m;
        else if (Wt(m, l) <= i)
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
function ow(e, t) {
  const n = t.flatMap((c) => e.edges[c].points), o = n.length, s = [0, 1, 2].map((c) => n.reduce((l, u) => l + u[c], 0) / o), r = [0, 0, 0];
  for (let c = 0; c < o; c++) {
    const l = n[c], u = n[(c + 1) % o];
    r[0] += (l[1] - u[1]) * (l[2] + u[2]), r[1] += (l[2] - u[2]) * (l[0] + u[0]), r[2] += (l[0] - u[0]) * (l[1] + u[1]);
  }
  const i = Math.hypot(...r), a = Math.max(...[0, 1, 2].map((c) => Math.max(...n.map((l) => l[c])) - Math.min(...n.map((l) => l[c]))));
  return i < 1e-12 ? { off: 1 / 0, size: a } : { off: Math.max(...n.map((c) => Math.abs(c.reduce((l, u, f) => l + (u - s[f]) * r[f], 0)) / i)), size: a };
}
function Kl(e, t, n, o, s) {
  const r = [n.source, ...n.others ?? []].map((m) => Io(e, t, m, s)), i = o.size;
  let a = e.sheet.stitch(r, { tolerance: i }), c = r.reduce((m, p) => m + e.sheet.area(p), 0);
  if (o.close && a.kind === "sheet") {
    const m = a.sheet, p = e.sheet.topology(m), b = [];
    for (const g of Sm(p)) {
      const { off: y, size: w } = ow(p, g);
      y <= Math.max(1e-6 * w, i) || Xe(T`${n.name}: an opening of ${w.toPrecision(3)} mm is not flat (${y === 1 / 0 ? "its edges do not go round" : `${y.toPrecision(2)} mm out of its plane`}), so it cannot be capped. Fill it with a surface (surface fill) and join that.`), b.push(e.sheet.fill([{ body: m, edgeIndices: g }], { tangent: !1 }));
    }
    c += b.reduce((g, y) => g + e.sheet.area(y), 0), b.length && (a = e.sheet.stitch([m, ...b], { tolerance: i }));
  }
  if (a.kind === "sheet")
    return bs(e, n.name, a.sheet), { kind: "sheet", sheet: a.sheet, open: a.report.openEdges };
  const l = a.solid, u = e.volume(l), f = e.bbox(l), h = Math.max(...[0, 1, 2].map((m) => f.max[m] - f.min[m]));
  (!(u > 1e-6 * h ** 3) || !e.isValid(l)) && Xe(T`${n.name}: the pieces close, but around no volume (${u.toPrecision(3)} mm³): some lie on each other. Leave out the doubled piece.`);
  const d = e.area(l);
  return Math.abs(d - c) <= 1e-6 * c + 1e-9 || Xe(T`${n.name}: the joined body has ${d.toPrecision(7)} mm² of surface, its pieces ${c.toPrecision(7)} mm². It was not used.`, "kernel-failure"), Wl(e, n.name, l, u), { kind: "solid", solid: l, open: 0 };
}
function sw(e, t, n, o) {
  Wl(e, t, n, o);
}
function Wl(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u])), i = r * 1e-4, a = e.tessellate(n, { tolerance: i, angleDeg: 5 }), c = Rr(a), l = Em(a);
  Math.abs(o - c) <= 1.5 * i * l + 1e-6 * o || Xe(T`${t}: the kernel gives it ${o.toPrecision(7)} mm³, but its surface encloses ${c.toPrecision(7)} mm³. It was not used.`, "kernel-failure");
}
function rw(e, t, n, o, s) {
  if (o.operation === "thicken") {
    const p = Io(e, t, n.source, s), b = e.sheet.area(p), g = Math.abs(o.size), y = e.sheet.thicken(p, o.size, o.both ? { both: !0 } : {}), w = e.volume(y), M = e.sheet.bbox(p), x = e.bbox(y);
    (!e.isValid(y) || e.solidCount(y) !== 1) && Xe(T`${n.name}: the thickened sheet is not one closed solid.`, "kernel-failure");
    const $ = e.sheet.topology(p).edges.reduce((S, I) => S + (I.faces.length === 1 ? I.length : 0), 0), E = (e.area(y) - $ * g) / 2, v = E * g;
    w >= 0.5 * b * g && w <= 1.5 * b * g && Math.abs(w - v) <= 0.02 * v || Xe(T`${n.name}: a sheet of ${b.toPrecision(6)} mm² thickened by ${g} mm has ${w.toPrecision(6)} mm³; its surface says ${v.toPrecision(6)} mm³. It was not used.`, "kernel-failure");
    const A = Math.max(...[0, 1, 2].flatMap((S) => [M.min[S] - x.min[S], x.max[S] - M.max[S]]));
    return A > g * (1 + 1e-6) + 1e-4 && Xe(T`${n.name}: the thickened sheet reaches ${A.toPrecision(3)} mm beyond the sheet, more than its thickness. It was not used.`, "kernel-failure"), Wl(e, n.name, y, w), y;
  }
  if (o.operation === "join") {
    const p = Kl(e, t, n, o, s);
    return p.kind === "sheet" && Xe(T`${n.name}: ${p.open} edges are still open, so it is a sheet, not a solid. Join the missing pieces, or close flat openings (surface close). ${Ui(n)}`), p.solid;
  }
  (o.operation === "sheet-fillet" || o.operation === "trim" || o.operation === "extend") && Xe(Ui(n));
  const r = s.solid(n.source), i = Io(e, t, n.others[0], s);
  let a;
  try {
    a = e.sheet.split(r, i);
  } catch (p) {
    throw p instanceof Error && /does not cut through/i.test(p.message) && Xe(T`${n.name}: the sheet does not cut through the body. Its edges end inside the body or it misses it: make the sheet reach past the body on every side.`), p;
  }
  const c = e.volume(r), [l, u] = a.map((p) => e.volume(p)), f = e.bbox(r), h = Math.max(...[0, 1, 2].map((p) => f.max[p] - f.min[p]));
  l > 1e-9 * h ** 3 && u > 1e-9 * h ** 3 || Xe(T`${n.name}: the sheet does not cut through the body, so nothing is cut off.`), Math.abs(l + u - c) <= 1e-6 * c || Xe(T`${n.name}: the two sides have ${(l + u).toPrecision(7)} mm³ together, the body had ${c.toPrecision(7)} mm³. It was not used.`, "kernel-failure");
  const d = o.keep === "below" ? a[1] : a[0], m = e.bbox(d);
  return [0, 1, 2].some((p) => m.min[p] < f.min[p] - 1e-6 * h - 1e-6 || m.max[p] > f.max[p] + 1e-6 * h + 1e-6) && Xe(T`${n.name}: the side kept reaches out of the body it was cut from. It was not used.`, "kernel-failure"), d;
}
const iw = (e, t, n) => e.nameFaces(t, Qi(e.topology(t)).map((o) => Xt(n, o)));
function Qa(e, t, n) {
  const o = e.sheet.tessellate(t, Ar), s = [], r = [], i = new Us(), a = new Uint32Array(o.positions.length / 3), c = (u) => {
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
  r.length || Xe(T`${n}: the surface has no area to show.`, "kernel-failure"), (s.length > vh || r.length > $h) && Xe(T`${n}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`, "unsupported");
  const l = e.sheet.topology(t).edges.filter((u) => u.faces.length === 1).slice(0, 4096).map((u) => u.points.slice(0, 1e3).flatMap((f) => f.map(c)));
  return { positions: s, indices: r, sheet: !0, ...l.length ? { openEdges: l } : {} };
}
function aw(e, t, n, o) {
  const s = t.nodes[n];
  if (s?.kind === "surface") {
    const i = $m(e, t, s);
    return { display: { sourceKey: Jp(t, n), ...Qa(e, i.sheet, s.name), ...i.fit ? { fit: i.fit } : {} }, area: e.sheet.area(i.sheet) };
  }
  if (s?.kind !== "exact-feature")
    return;
  if (s.operation === "sheet-fillet" || s.operation === "trim" || s.operation === "extend") {
    const i = Io(e, t, n, o);
    return { display: { sourceKey: Tr(t, n), ...Qa(e, i, s.name) }, area: e.sheet.area(i) };
  }
  if (s.operation !== "join")
    return;
  const r = Kl(e, t, s, Eo(s, t).surface, o);
  if (r.kind !== "solid")
    return { display: { sourceKey: Tr(t, n), ...Qa(e, r.sheet, s.name) }, area: e.sheet.area(r.sheet) };
}
class Rs extends B {
  constructor(n, o) {
    super(n.code, n.message, o);
    Me(this, "diagnostic");
    this.diagnostic = n, this.name = "ExactLoweringError";
  }
}
const qo = (e) => {
  throw new B("unsupported", e);
};
function Ru(e, t, n) {
  if (!n?.some((s) => s !== 0))
    return rf([...t]), e.profile.polygon([t]);
  rf([...t], [...n]);
  const o = t.map((s, r) => {
    const i = t[(r + 1) % t.length], a = n[r] ?? 0;
    return a ? { kind: "arc", via: jr(s, i, a), to: i } : { kind: "line", to: i };
  });
  return e.profile.path(t[0], o);
}
const ec = (e, t, n) => {
  const o = e.profile.circle(n);
  return t[0] || t[1] ? e.profile.translate(o, [t[0], t[1]]) : o;
};
function Ps(e, t, n) {
  const o = t.profile;
  switch (o.kind) {
    case "rectangle":
      return e.profile.rectangle(jt(o.width, n), jt(o.depth, n), !0);
    case "circle":
      return ec(e, o.center ?? [0, 0], jt(o.radius, n));
    case "outline":
      return Ru(e, o.points, o.bulges);
    case "region": {
      o1(o.loops, (i) => jt(i, n));
      const s = (i) => i.kind === "circle" ? ec(e, [jt(i.center[0], n), jt(i.center[1], n)], jt(i.radius, n)) : Ru(e, i.points, i.bulges), r = o.loops.map(s).map((i) => ({ profile: i, area: e.profile.area(i) })).sort((i, a) => a.area - i.area);
      return e.profile.subtract(r[0].profile, ...r.slice(1).map((i) => i.profile));
    }
    case "drawing": {
      const s = (i) => i.kind === "circle" ? ec(e, i.center, i.radius) : e.profile.path(i.points[0], i.points.map((a, c) => {
        const l = i.points[(c + 1) % i.points.length], u = i.bulges[c];
        return u ? { kind: "arc", via: jr(a, l, u), to: l } : { kind: "line", to: l };
      })), r = Ih(o).map(({ outer: i, holes: a }) => a.length ? e.profile.subtract(s(i), ...a.map(s)) : s(i));
      return r.length > 1 ? e.profile.union(r[0], ...r.slice(1)) : r[0];
    }
    case "path":
      return qo("Close the sketch path before creating a solid.");
    default:
      return qo(`Sketch profile '${o.kind}' has no exact lowering.`);
  }
}
function jo(e, t, n) {
  let o = t;
  return [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((s, r) => {
    n[r] && (o = e.rotate(o, s, n[r]));
  }), o;
}
const us = () => ({ origins: /* @__PURE__ */ new Map(), old: /* @__PURE__ */ new Map() }), cw = /* @__PURE__ */ new Set(["box", "cylinder", "sphere", "hole", "code", "extrusion", "revolution", "loft", "exact-body", "mesh"]);
function lw(e, t, n, o, s, r = !1) {
  const i = e.topology(t), { faces: a } = i, { id: c } = n;
  if (r)
    return o.unsteady = !0, e.nameFaces(t, Qi(i).map((h) => Xt(c, h)));
  if (M1.has(n.kind)) {
    if (n.kind !== "exact-body")
      for (const h of a)
        o.origins.set(hr(c, h.index), `${c}~${n.kind}.${h.index}/${a.length}`);
    return e.nameFaces(t, a.map((h) => hr(c, h.index)));
  }
  const l = Qi(i).map((h) => Xt(c, h)), u = s ? vd(s.shape) : n.kind !== "extrusion" && n.kind !== "loft", f = n.kind === "code" ? Ws(n.program.version + n.program.source) : "";
  return u || (o.unsteady = !0), l.forEach((h, d) => {
    o.old.set(hr(c, d), { name: h, sure: u });
    const m = s && a[d].name && s.names.origins.get(a[d].name);
    m && o.origins.set(h, `${c}~${f}.${m}`);
  }), e.nameFaces(t, l);
}
const fw = (e, t, n, o) => e.nameFaces(t, e.topology(t).faces.map((s) => Hn(s.name) ? y1(n, o, s.name) : null));
function zs(e, t, n, o) {
  return n1(e.topology(n), o, (s) => Oo(t, s));
}
function uw(e, t) {
  const n = t.lastIndexOf("/") + 1, o = e.old.get(t.slice(n));
  return o ? { name: t.slice(0, n) + o.name, sure: o.sure } : void 0;
}
function Am(e) {
  const t = new Map([...e.old].map(([n, { name: o, sure: s }]) => [o, { name: n, sure: s }]));
  return (n) => {
    const o = n.lastIndexOf("/") + 1, s = t.get(n.slice(o));
    return s && { name: n.slice(0, o) + s.name, sure: s.sure };
  };
}
function ql(e, t, n, o, s, r) {
  const i = Ml(n.edges) ? n.edges.group : void 0;
  if (i)
    return e1(e.topology(o), i, t, n);
  if (!s.some((x) => t1(t, x)))
    return zs(e, t, o, s);
  let a = !0;
  const c = s.map((x) => ({ ...x, faces: x.faces.map(($) => {
    if (!Th(t, $))
      return $;
    const E = uw(r, $);
    return E?.sure || (a = !1), E?.name ?? $;
  }).sort() }));
  if (a)
    return zs(e, t, o, c);
  const l = () => {
    throw new Ph([], T("Its edges were chosen in an older version by face numbers that can change, and nothing shows any more which edges were meant. Choose the edges again; nothing was rebuilt."));
  }, { display: u } = n;
  if (!u || u.sourceKey !== Tr(t, n.id))
    return l();
  const f = e.topology(o), h = f.edges.reduce((x, $) => $.points.reduce((E, v) => Math.max(E, ...v.map(Math.abs)), x), 1), { size: d, endSize: m, operation: p } = Eo(n, t), b = 2 * Ar.tolerance, g = f.edges.flatMap((x, $) => {
    const E = x.points.length, v = x.curve === "line", A = v ? [x.points[0].map((S, I) => (S + x.points[E - 1][I]) / 2)] : Array.from({ length: Math.min(5, E) }, (S, I) => x.points[Math.round((E - 1) * (0.3 + 0.1 * I))]);
    return Math.max(...A.map((S) => j1(S, u))) > (v ? 1e-5 * h : b) ? [$] : [];
  }), y = Rr(u), w = (x) => {
    if (!x.every(($) => g.includes($)))
      return !1;
    try {
      const $ = p === "fillet" ? e.fillet(o, m !== void 0 ? { start: d, end: m } : d, { edgeIndices: x }) : Fr(e, o, d, { edgeIndices: x });
      return Math.abs(Rr(On(e, $, n.name)) - y) <= 1e-6 * Math.abs(y);
    } catch {
      return !1;
    }
  };
  let M;
  try {
    M = zs(e, t, o, c);
  } catch {
  }
  return M && w(M) ? M : g.length === s.length && w(g) ? g : l();
}
function Ur(e, t, n, o) {
  const { faces: s } = e.topology(n), r = /* @__PURE__ */ new Set();
  for (const i of o) {
    let a;
    if ("face" in i) {
      if (a = s.flatMap((c) => c.name === i.face ? [c.index] : []), !a.length)
        throw new B("invalid-input", T`The face ${Oo(t, i.face)} no longer exists after an upstream change. Choose the face again; nothing was rebuilt.`);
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
function hw(e, t, n, o) {
  const s = Ur(e, t, n, o.faces), r = qc(e, t, n, o.neutral);
  if (s.length === 1)
    return au(e, n, s[0], r, o.size);
  const i = e.topology(n).faces.map((l) => l.name), a = (l) => `piece-${l}`;
  let c = e.nameFaces(n, i.map((l, u) => s.includes(u) ? a(u) : l));
  for (const l of s) {
    const u = e.topology(c).faces.findIndex((f) => f.name === a(l));
    u >= 0 && (c = au(e, c, u, r, o.size));
  }
  return e.nameFaces(c, e.topology(c).faces.map((l) => {
    const u = /^piece-(\d+)$/.exec(l.name ?? "");
    return u ? i[Number(u[1])] ?? "" : l.name;
  }));
}
function qc(e, t, n, o) {
  if ("origin" in o)
    return o;
  const { faces: s } = e.topology(n), [r, ...i] = Ur(e, t, n, [o]).map((c) => s[c]), a = (c) => c.surface === "plane" && c.normal.every((l, u) => Math.abs(l - r.normal[u]) < 1e-9) && Math.abs(c.normal.reduce((l, u, f) => l + u * (c.point[f] - r.point[f]), 0)) < 1e-6;
  if (r.surface !== "plane" || !i.every(a))
    throw new B("invalid-input", T("The face that keeps its size must be flat."));
  return { origin: r.point, normal: r.normal.map((c) => -c) };
}
function dw(e, t, n, o) {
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
function mw(e, t, n, o, s) {
  const r = e.topology(n), i = Zy(t, r, o), a = o.filter((c) => !i.includes(c));
  if (!i.length)
    return e.offsetFaces(n, { faceIndices: [...o] }, s);
  if (a.length)
    throw new B("invalid-input", T("Push or pull the pieces of a split face on their own, without other faces."));
  return Jy(e, n, i, s);
}
const pw = (e) => e === "fillet" || e === "chamfer";
function zu(e, t, n, o, s, r) {
  const { operation: i, size: a } = o, c = (l) => ({ faceIndices: Ur(e, t, n, l) });
  if (i === "fillet")
    return o.endSize === void 0 ? Ou(e, n, s, (l, u) => T2(e, l, a, u)) : e.fillet(n, { start: a, end: o.endSize }, s);
  if (i === "chamfer") {
    if (!o.measuredOn)
      return Ou(e, n, s, (u, f) => Fr(e, u, a, f));
    const l = c(o.measuredOn);
    return Fr(e, n, a, s, o.angle !== void 0 ? { angle: o.angle, reference: l } : { distance2: o.distance2, reference: l });
  }
  if (i === "shell") {
    const { openFaces: l = [], direction: u, corners: f } = o, h = { ...u ? { direction: u } : {}, ...f ? { corners: f } : {} };
    if (l.every((d) => "faceNormal" in d)) {
      if (l.length && Or(t, r)) {
        const d = e.topology(n), m = [...new Set(l.flatMap((p) => Fd(d, p.faceNormal).faceIndices))];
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
    return hw(e, t, n, o);
  if (i === "move-faces")
    return ty(e, n, c(o.faces).faceIndices, { shift: o.shift, ...o.turn ? { turn: o.turn } : {} });
  if (i === "offset-faces")
    return mw(e, t, n, c(o.faces).faceIndices, a);
  if (i === "dome-faces") {
    const l = e.topology(n).faces.map((h) => h.name), u = c(o.faces).faceIndices;
    let f = 0;
    return dw(e, n, u, (h, d) => {
      const m = l[u[f++]];
      return Wy(e, h, d, a, m ? Oc(r, m) : "");
    });
  }
  if (i === "split-faces") {
    const { origin: l, normal: u } = qc(e, t, n, o.neutral);
    return Dl(e, n, c(o.faces).faceIndices, Od(e, n, l.map((f, h) => f + u[h] * a), u), (f) => Oc(r, f));
  }
  return e.draft(n, c(o.faces), a, qc(e, t, n, o.neutral));
}
const Du = /* @__PURE__ */ new WeakMap(), gw = (e) => {
  let t = Du.get(e);
  return t || (t = /* @__PURE__ */ new Map(), Du.set(e, t)), t;
}, bw = (e, t, n, o) => o.form || !yl(n.positions, n.indices) || ga(t).has(n.id) ? void 0 : d2(e, n.positions, n.indices), Yc = (e, t) => {
  const n = e.nodes[t];
  return n.kind === "mesh" ? !n.surface && !!yl(n.positions, n.indices) && !ga(e).has(t) : Fo(n).some((o) => Yc(e, o));
}, Tm = (e, t) => e.nodes[t].kind === "mesh" || Fo(e.nodes[t]).some((n) => Tm(e, n)), yw = /* @__PURE__ */ new Set(["boolean", "pattern", "mesh", "extrusion", "revolution", "code", "exact-feature"]);
function it(e, t, n, o, s, r, i = !1, a, c = us(), l) {
  const u = i ? "named:" + n : n, f = s.get(u);
  if (f)
    return f;
  const h = t.nodes[n], d = yw.has(h.kind) && a?.kept, m = d ? d.key(t, n, o, c.form) : void 0, p = m && (h.kind === "exact-feature" ? JSON.stringify(r ?? null) : "") + m;
  if (d && p !== void 0) {
    const b = d.find(p, i);
    if (b)
      return Lu(c, b.notes), s.set(u, b.solid), b.solid;
    const g = { ...us(), ...c.form ? { form: c.form } : {} }, y = performance.now(), w = Uu(e, t, n, o, s, r, i, a, g, l);
    return Lu(c, g), a.owns(w) || d.offer(p, i, w, g, performance.now() - y), w;
  }
  return Uu(e, t, n, o, s, r, i, a, c, l);
}
function Lu(e, t) {
  for (const [n, o] of t.origins)
    e.origins.set(n, o);
  for (const [n, o] of t.old)
    e.old.set(n, o);
  t.unsteady && (e.unsteady = !0);
}
function Bu(e, t, n, o, s) {
  if (!Di(o.plane))
    return;
  if (o.plane.at)
    throw new B("invalid-input", T("A sketch on a curved face cannot be used as a path."));
  const r = o.plane.face, i = p1(t, o.plane, (l) => g1(t, l, o.id));
  if (!i || !t.nodes[i])
    return;
  const a = e.topology(s(i)).faces.filter((l) => l.name === r), c = Sr(a, () => Oo(t, r));
  return b1(bl(t, i, r, c), Nh(t, i, n));
}
function Uu(e, t, n, o, s, r, i, a, c, l) {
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
        const M = d1(f);
        h = e.revolve(e.profile.polygon([M]), 360), i && (h = Pc(e, h, Md(M), !1));
        break;
      }
      case "code": {
        let M = f.program, x = !1;
        if (f.sweep) {
          const S = t.sketches?.[f.sweep.path];
          if (S && Di(S.plane)) {
            const I = Bu(e, t, n, S, (N) => it(e, t, N, o, s, r, !0, a, c, l));
            if (I) {
              const N = h1(t, f.sweep, I, n);
              N.source !== M.source && (M = { ...M, version: N.version, source: N.source }, x = !0);
            }
          }
        }
        const $ = x ? void 0 : a?.script(M);
        if ($) {
          i ? (d = $, h = $.solid) : h = e.nameFaces($.solid, e.topology($.solid).faces.map(() => ""));
          break;
        }
        const { shape: E } = ma(M), v = i ? xd(E) : void 0, A = co(e, E, v);
        if (v && (d = { shape: E, names: v }), !A)
          throw new B("invalid-input", "Code produces no printable solid.");
        h = A;
        break;
      }
      case "extrusion": {
        const { distance: M, start: x, plane: $, datumTransform: E } = u1(f, t), v = t.sketches[f.sketchId];
        h = e.extrude(Ps(e, v, t), M), i && (h = _o(e, h, Os(v, (A) => jt(A, t)))), x && (h = e.translate(h, [0, 0, x])), $ === "XZ" ? h = jo(e, h, [90, 0, 0]) : $ === "YZ" && (h = jo(e, h, [90, 0, 90])), E && (E.rotation.some((A) => A !== 0) && (h = jo(e, h, E.rotation)), E.position.some((A) => A !== 0) && (h = e.translate(h, E.position)));
        break;
      }
      case "revolution": {
        const { plane: M, datumTransform: x, angle: $, axisOffset: E } = f1(f, t);
        let v = Ps(e, t.sketches[f.sketchId], t);
        E && (v = e.profile.translate(v, [-E, 0])), h = Ul(e, v, $), i && (h = Pc(e, h, iy(Os(t.sketches[f.sketchId], (A) => jt(A, t)), -E), e.profile.bounds(v).max[0] <= 0)), M === "XY" ? h = jo(e, h, [-90, 0, 0]) : M === "YZ" && (h = jo(e, h, [0, 0, 90])), E && (h = e.translate(h, M === "YZ" ? [0, E, 0] : [E, 0, 0])), x && (x.rotation.some((A) => A !== 0) && (h = jo(e, h, x.rotation)), x.position.some((A) => A !== 0) && (h = e.translate(h, x.position)));
        break;
      }
      case "loft": {
        const M = n2(e, t, f, (x) => Ps(e, x, t), i ? (x) => Os(x, ($) => jt($, t)) : void 0, (x) => it(e, t, x, o, s, r, !0, a, c, l));
        l?.shown(t, f, () => On(e, M, f.name)), h = M;
        break;
      }
      case "mirror": {
        if (f.suppressed) {
          h = it(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const { axis: M, offset: x } = l1(f, t), $ = [0, 0, 0];
        $[M] = 1;
        const E = it(e, t, f.source, o, s, r, i, a, c, l);
        if (h = e.mirror(E, $), x) {
          const A = [0, 0, 0];
          A[M] = 2 * x, h = e.translate(h, A);
        }
        const v = (A) => A.map((S, I) => I === M ? -S : S);
        gu(E, h, v, (A) => v(A).map((S, I) => I === M ? S + 2 * x : S));
        break;
      }
      case "rib": {
        const M = it(e, t, f.source, o, s, r, i, a, c, l);
        h = f.suppressed ? M : Rd(e, M, c1(f, t), (x) => co(e, x)), f.suppressed || (c.unsteady = !0);
        break;
      }
      case "split": {
        if (f.suppressed) {
          h = it(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const { normal: M, offset: x } = a1(f, t), $ = it(e, t, f.source, o, s, r, i, a, c, l), E = () => new B("invalid-input", f.side === "positive" ? T("Nothing of the body lies on the + side of the split plane") : T("Nothing of the body lies on the − side of the split plane"));
        let v;
        try {
          v = e.splitByPlane($, M, x);
        } catch (A) {
          throw A instanceof Error && /nothing of the part lies/i.test(A.message) ? E() : A;
        }
        if (h = f.side === "positive" ? v[0] : v[1], e.solidCount(h) < 1 || !(e.volume(h) > 1e-8))
          throw E();
        Vn($, h);
        break;
      }
      case "pattern": {
        if (f.suppressed) {
          h = it(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const M = f.pattern.mode === "path" ? t.sketches?.[f.pattern.path] : void 0, x = M && Di(M.plane) ? Bu(e, t, n, M, (A) => it(e, t, A, o, s, r, !0, a, c, l)) : void 0, $ = i1(f, t, x), E = it(e, t, f.source, o, s, r, i, a, c, l), v = [E];
        if ($.mode === "path")
          for (const { axis: A, angle: S, from: I, to: N } of $.moves) {
            const _ = N.map((P, k) => P - I[k]), C = S ? e.rotate(E, A, S, I) : E;
            v.push(e.translate(C, _));
          }
        else if ($.mode === "linear")
          for (let A = 1; A < $.count; A++) {
            const S = [0, 0, 0];
            S[$.axis] = A * $.spacing, v.push(e.translate(E, S));
          }
        else {
          const A = $.sweep / (Math.abs($.sweep) === 360 ? $.count : $.count - 1), S = [0, 0, 0];
          S[$.axis] = 1;
          for (let I = 1; I < $.count; I++)
            v.push(e.rotate(E, S, I * A, $.center));
        }
        i && v.forEach((A, S) => {
          v[S] = fw(e, A, n, S);
        }), h = e.union(v[0], ...v.slice(1)), c.unsteady = !0;
        break;
      }
      case "boolean": {
        (f.useHoleRoles || f.operation !== "subtract") && (c.unsteady = !0);
        const M = cf(t, n, !!c.form);
        if (M)
          return qo(M);
        const x = Vd(t, n), $ = c.form ? void 0 : Gd(x ?? t, n);
        if ($ && $.boxes.length >= y2 && !$.boxes.some((v) => ga(t).has(v.id))) {
          const v = x2(e, $.boxes, i);
          if (v)
            try {
              h = $.others.length ? e.union(v, ...$.others.map((A) => it(e, x ?? t, A, o, x ? /* @__PURE__ */ new Map() : s, r, i, a, c, l))) : v;
              break;
            } catch (A) {
              if (!(A instanceof B) || A.code !== "kernel-failure")
                throw A;
            }
        }
        const E = (v, A, S = t) => {
          let I;
          const N = f.inputs.map((_) => it(e, S, _, o, v, r, i, a, A, l));
          if (f.useHoleRoles) {
            const _ = N.filter((k, F) => t.nodes[f.inputs[F]].role !== "hole"), C = N.filter((k, F) => t.nodes[f.inputs[F]].role === "hole");
            _.length || qo("A combination of holes only has no solid to export.");
            const P = _.length > 1 ? e.union(_[0], ..._.slice(1)) : _[0];
            I = C.length ? e.subtract(P, ...C) : P, _.length === 1 && Vn(P, I);
          } else
            I = f.operation === "union" ? e.union(N[0], ...N.slice(1)) : f.operation === "subtract" ? e.subtract(N[0], ...N.slice(1)) : e.intersect(N[0], ...N.slice(1));
          return !f.useHoleRoles && f.operation === "subtract" && Vn(N[0], I), I;
        };
        try {
          h = x ? E(/* @__PURE__ */ new Map(), c, x) : E(s, c);
        } catch (v) {
          if (c.form === "flat" || !(v instanceof B) || v.code !== "kernel-failure" || !Tm(t, n) || cf(t, n, !0))
            throw v;
          const A = ["round", "flat"].slice(c.form || !Yc(t, n) ? 1 : 0);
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
          h = it(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const M = Eo(f, t);
        if (M.surface) {
          const v = { solid: (A) => {
            const S = it(e, t, A, o, s, r, i, a, c, l);
            return l?.body(t, A, S), S;
          }, cache: gw(s) };
          h = rw(e, t, f, M.surface, v), l?.feature(t, f, M, h, h, () => On(e, h, f.name)), i && (h = iw(e, h, f.id)), c.unsteady = !0;
          break;
        }
        const x = Ml(M.edges) ? M.edges.references : void 0;
        let $ = it(e, t, f.source, o, s, r, i || !!x || !!M.sheet || !!M.sketchId || za(M).length > 0, a, c, l);
        if (l?.body(t, f.source, $), M.sheet) {
          h = By(e, t, $, n, M.sheet, { edges: () => zs(e, t, $, x), faces: (v) => Ur(e, t, $, v), profile: (v) => Ps(e, v, t) }), l?.feature(t, f, M, $, h, () => On(e, h, f.name));
          break;
        }
        if (M.sketchId) {
          h = UM(e, t, f, $, M, (A) => Ps(e, A, t), (A) => {
            const S = dl(t, n, A);
            if (S && t.nodes[S] && "face" in A) {
              const _ = it(e, t, S, o, s, r, !0, a, c, l), C = e.topology(_).faces.filter((K) => K.name === A.face), P = Sr(C, () => Oo(t, A.face)), { m: k, d: F } = s1(af(r1(f.transform)), Nh(t, S, n)), O = P.point, R = P.normal, D = [k[0] * O[0] + k[1] * O[1] + k[2] * O[2] + F[0], k[3] * O[0] + k[4] * O[1] + k[5] * O[2] + F[1], k[6] * O[0] + k[7] * O[1] + k[8] * O[2] + F[2]], { m: z } = af({ m: k, d: F }), L = z[0] * R[0] + z[3] * R[1] + z[6] * R[2], U = z[1] * R[0] + z[4] * R[1] + z[7] * R[2], j = z[2] * R[0] + z[5] * R[1] + z[8] * R[2], X = Math.hypot(L, U, j) || 1;
              return { point: D, normal: [L / X, U / X, j / X] };
            }
            const { faces: I } = e.topology($), N = Ur(e, t, $, [A]).map((_) => I[_]);
            return Sr(N, () => "face" in A ? Oo(t, A.face) : A.faceNormal.join(","));
          }), l?.feature(t, f, M, $, h, () => On(e, h, f.name));
          break;
        }
        let E = x ? { edgeIndices: ql(e, t, f, $, x, c) } : M.edges;
        if (E && typeof E == "object" && "faceNormal" in E && Or(t, f.source)) {
          const { edgeIndices: v } = Fd(e.topology($), E.faceNormal);
          v.length && (E = { edgeIndices: v });
        }
        r && lm($, M.operation, E, r);
        try {
          h = zu(e, t, $, M, E, f.id);
        } catch (v) {
          if (x || za(M).length || c.form || !(v instanceof B) || v.code !== "kernel-failure" || /is too large; the rounds/.test(v.message) || !Yc(t, f.source))
            throw v;
          try {
            $ = it(e, t, f.source, o, /* @__PURE__ */ new Map(), r, i, a, { ...c, form: "round" }, l), h = zu(e, t, $, M, E, f.id);
          } catch {
            throw v;
          }
        }
        l?.feature(t, f, M, $, h, () => On(e, h, f.name)), (i || x || za(M).length) && (h = hy(e, h, $, f.id, M.operation, M.size)), pw(M.operation) && Vn($, h);
        break;
      }
      case "exact-body":
        h = a ? a.solid(f) : wr(e, 0).solid(f);
        break;
      case "instance": {
        const M = t.nodes[f.source], x = (i ? "named:" : "") + "local:" + f.source;
        let $ = s.get(x);
        if (!$) {
          const E = { ...t, nodes: { ...t.nodes, [M.id]: { ...M, transform: { ...Qe(), scale: [...M.transform.scale] } } } };
          $ = it(e, E, M.id, o, /* @__PURE__ */ new Map(), r, i, a, c, l), s.set(x, $);
        }
        h = $;
        break;
      }
      case "surface":
        return qo(Ui(f));
      case "mesh":
        h = f.surface ? qo("Reference surfaces have no exact solid.") : (m = bw(e, t, f, c)) ?? m2(e, f.positions, f.indices, c.form === "flat");
        break;
      default:
        return qo(`'${f.kind}' has no exact lowering.`);
    }
    i && cw.has(f.kind) && (h = lw(e, h, f, c, d, !!m));
    const p = f.kind === "exact-feature" && !f.suppressed && f.operation !== "remove-faces" ? [f.source] : f.kind === "boolean" ? f.operation === "union" || f.useHoleRoles ? f.inputs : f.inputs.slice(0, 1) : [];
    if (i)
      for (const M of p)
        Or(t, M) && t.nodes[M].role !== "hole" && (h = qy(e, t, it(e, t, M, o, s, r, !0, a, c, l), h));
    const { scale: b, rotation: g, position: y } = f.transform, w = h;
    if (b.some((M) => M !== 1) && (h = e.scale(h, b)), h = jo(e, h, g), y.some((M) => M !== 0) && (h = e.translate(h, y)), h !== w && b.every((M) => M === b[0])) {
      const M = mc(g), x = ($) => [0, 1, 2].map((E) => M[3 * E] * $[0] + M[3 * E + 1] * $[1] + M[3 * E + 2] * $[2]);
      gu(w, h, x, ($) => x($).map((E, v) => E * b[0] + y[v]), b[0]);
    }
  } catch (p) {
    if (p instanceof Rs)
      throw p;
    const b = p instanceof B ? p.code : "invalid-input";
    if (p instanceof Ph)
      throw new Rs({ code: "invalid-input", bodyId: o, nodeId: n, feature: f.kind, reason: p.code, ...p instanceof m1 ? { counts: { chosen: p.count, found: p.found } } : {}, message: `${f.name}: ${p.message}` }, { cause: p });
    let g = p instanceof Error ? p.message : String(p);
    const y = /the kernel did not finish within ([\d.]+) s/.exec(g);
    throw y && (g = T`The exact kernel stopped this step at its own ${y[1]} s limit, so it was not built. The model was not changed. Try a simpler body.`), new Rs({ code: b, bodyId: o, nodeId: n, feature: f.kind, message: `${f.name} (${f.kind}): ${g}` }, { cause: p });
  }
  return s.set(u, h), h;
}
function Im(e, t, n, o, s, r) {
  const i = R2(e), a = it(Bl(e), t, n, o, /* @__PURE__ */ new Map(), r.limits, s || Or(t, n), r.breps, r.notes, i);
  return i?.body(t, n, a), a;
}
function Ia(e, t, n, o = {}) {
  if (!t.roots.includes(n))
    throw new B("invalid-input", `${n} is not a top-level body.`);
  return Im(e, t, n, n, !!o.named, o);
}
function Lt(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (!s)
    throw new B("invalid-input", `${n} is not a node of this model.`);
  const r = o.local ? { ...t, nodes: { ...t.nodes, [n]: { ...s, transform: Qe() } } } : t, i = t.roots.find((a) => a === n) ?? n;
  return Im(e, r, n, i, !!o.named, o);
}
const fi = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Zc = (e) => Math.hypot(...e), ju = (e) => {
  const t = Zc(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, Mw = Math.PI / 180, tc = 5e-3;
function Pm(e, t) {
  const n = e.map((i) => ({ a: i.spot(0), b: i.spot(1), in: ju(fi(i.spot(2e-3), i.spot(0))), out: ju(fi(i.spot(1), i.spot(0.998))) })), o = e.map((i) => i.straight || i.arc ? 1 : 4), s = (i) => {
    const a = (i + 1) % e.length, c = Zc(fi(n[i].b, n[a].a));
    return { gap: c, smooth: c < tc && Zc(fi(n[i].out, n[a].in)) < Mw };
  };
  let r = [];
  for (let i = 0; ; i++) {
    r = [];
    const a = [];
    e.forEach((h, d) => {
      const m = d || t ? s((d + e.length - 1) % e.length) : void 0;
      a.push(r.length), r.push({ at: m && m.gap < tc ? n[d].a.map((p, b) => (p + n[(d + e.length - 1) % e.length].b[b]) / 2) : n[d].a, ...m?.smooth ? { smooth: !0 } : {}, ...h.straight ? { straight: !0 } : h.arc ? { through: h.spot(0.5) } : {} });
      for (let p = 1; p < o[d]; p++)
        r.push({ at: h.spot((1 - Math.cos(Math.PI * p / o[d])) / 2), smooth: !0 });
      d + 1 < e.length || t ? s(d).gap >= tc && r.push({ at: n[d].b, straight: !0 }) : r.push({ at: n[d].b });
    });
    const c = w1({ points: r, ...t ? { closed: !0 } : {} }, (h) => h), l = c.segments, u = (h) => h ? l[h - 1].to : c.start;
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
          M = Math.min(M, x1(w, u(x), l[x]));
        g = Math.max(g, M);
      }
      g > 0.01 && o[d] < 64 && (o[d] *= 2, f = !1);
    }), f || i > 5)
      break;
  }
  return { points: r, closed: t };
}
const Go = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], yo = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], $n = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ns = (e) => Math.hypot(...e), ww = (e) => {
  const t = Ns(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, xw = (e) => {
  throw new B("invalid-input", e);
};
function vw(e, t, n, o) {
  const s = n.segments.map((z, L) => L ? n.segments[L - 1].to : n.start), r = n.segments.length, i = n.segments.map((z, L) => z.kind === "arc" ? pa(s[L], z) : void 0), a = (z) => {
    const L = Math.min(r - 1, Math.max(0, Math.floor(z))), U = z - L, j = i[L];
    return j ? yo(yo(j.centre, j.x, Math.cos(j.angle * U)), j.y, Math.sin(j.angle * U)) : yo(s[L], Go(n.segments[L].to, s[L]), U);
  }, { min: c, max: l } = e.bbox(t), u = Math.hypot(...l.map((z, L) => z - c[L])), f = xn(e, t, { tolerance: Math.max(1e-3, u * 2e-4), angleDeg: 10, faces: !0, bands: !1 });
  if (!f?.faceOf)
    throw new B("unsupported", T("The faces of this body could not be read."));
  const h = e.topology(t).faces, d = ww(Math.abs(o[2]) < 0.9 ? [o[1], -o[0], 0] : [0, o[2], -o[1]]), m = [o[1] * d[2] - o[2] * d[1], o[2] * d[0] - o[0] * d[2], o[0] * d[1] - o[1] * d[0]], p = Array.from({ length: r * 16 + 1 }, (z, L) => a(L / 16)).map((z) => [$n(z, d), $n(z, m)]), b = [0, 1].map((z) => Math.min(...p.map((L) => L[z])) - u * 0.01), g = [0, 1].map((z) => Math.max(...p.map((L) => L[z])) + u * 0.01), y = [], { positions: w, indices: M, faceOf: x } = f;
  for (let z = 0; z < M.length / 3; z++) {
    const L = [0, 1, 2].map((j) => {
      const X = 3 * M[3 * z + j], K = [w[X], w[X + 1], w[X + 2]];
      return [$n(K, d), $n(K, m), -$n(K, o)];
    });
    if ([0, 1].some((j) => L.every((X) => X[j] < b[j]) || L.every((X) => X[j] > g[j])))
      continue;
    const U = (L[1][0] - L[0][0]) * (L[2][1] - L[0][1]) - (L[1][1] - L[0][1]) * (L[2][0] - L[0][0]);
    Math.abs(U) < 1e-14 || y.push([...L[0], ...L[1], ...L[2], U, x[z]]);
  }
  const $ = (z) => {
    const L = $n(z, d), U = $n(z, m);
    let j = -1 / 0, X = -1;
    for (const K of y) {
      const W = ((L - K[0]) * (K[7] - K[1]) - (U - K[1]) * (K[6] - K[0])) / K[9], oe = ((K[3] - K[0]) * (U - K[1]) - (K[4] - K[1]) * (L - K[0])) / K[9];
      if (W < -1e-9 || oe < -1e-9 || W + oe > 1 + 1e-9)
        continue;
      const ie = K[2] + W * (K[5] - K[2]) + oe * (K[8] - K[2]);
      ie > j + 1e-9 && (j = ie, X = K[10]);
    }
    return X < 0 ? void 0 : { face: X, at: yo(yo(yo([0, 0, 0], d, L), m, U), o, -j) };
  }, E = ({ face: z, at: L }) => {
    const U = h[z];
    if (U.surface === "plane") {
      const X = $n(o, U.normal);
      return Math.abs(X) < 1e-9 ? L : yo(L, o, $n(Go([...U.point], L), U.normal) / X);
    }
    let j = L;
    for (let X = 0; X < 12; X++) {
      const K = e.sheet.curvatureAt(t, z, j), W = $n(o, K.normal);
      if (Math.abs(W) < 1e-4)
        break;
      const oe = $n(Go([...K.point], j), K.normal) / W;
      if (Math.abs(oe) > u * 0.05 || (j = yo(j, o, oe), Math.abs(oe) < 1e-9))
        break;
    }
    return j;
  }, v = /* @__PURE__ */ new Map(), A = (z) => (v.has(z) || v.set(z, $(a(z))), v.get(z)), S = (z) => A(z)?.face ?? -1, I = [], N = (z, L) => {
    const U = S(z), j = S(L);
    if (U === j)
      return;
    if (L - z < 1e-9) {
      I.push((z + L) / 2);
      return;
    }
    const X = (z + L) / 2;
    N(z, X), N(X, L);
  }, _ = [];
  for (let z = 0; z < r; z++) {
    const L = i[z], U = L ? L.angle * Ns(L.x) : Ns(Go(n.segments[z].to, s[z])), j = Math.min(128, Math.max(16, Math.ceil(U / u * 100), L ? Math.ceil(L.angle / 0.1) : 0));
    I.length = 0;
    for (let K = 0; K < j; K++)
      N(z + K / j, z + (K + 1) / j);
    const X = [z, ...I, z + 1];
    for (let K = 0; K + 1 < X.length; K++)
      X[K + 1] - X[K] > 1e-8 && _.push({ from: X[K], to: X[K + 1], face: S((X[K] + X[K + 1]) / 2) });
  }
  const C = (z) => z.face < 0;
  for (let z = _.length - 1; z >= 0; z--)
    C(_[z]) && Ns(Go(a(_[z].to), a(_[z].from))) < 1e-4 && _[z].to - _[z].from < 0.5 && _.splice(z, 1);
  const P = _.some(C), k = Ns(Go(a(r), n.start)) < 1e-7;
  if (k && P && !C(_[0])) {
    const z = _.findIndex(C);
    _.push(..._.splice(0, z));
  }
  const F = [];
  _.forEach((z, L) => {
    C(z) || ((!L || C(_[L - 1])) && F.push([]), F[F.length - 1].push(z));
  });
  const O = F.filter((z) => z.some((L) => Ns(Go(a(L.to), a(z[0].from))) > 0.02 || L.to - L.from > 0.5));
  if (O.length || xw(T("The line does not lie over the body.")), O.length > wl || O.some((z) => z.length > 120))
    throw new B("unsupported", T("The line crosses too many faces."));
  const R = (z, L) => {
    const U = z.from + (z.to - z.from) * Math.max(1e-7, Math.min(0.9999999, L)), j = $(a(U));
    return E(j && j.face === z.face ? j : { face: z.face, at: j?.at ?? A((z.from + z.to) / 2).at });
  }, D = (z, L) => Pm(z.map((U) => ({ spot: (j) => R(U, j), straight: h[U.face].surface === "plane" && !i[Math.floor((U.from + U.to) / 2)] })), L);
  return { pieces: O.map((z) => D(z, k && !P)), cut: P };
}
const $t = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Yo = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], Jc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], vo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ds = (e) => Math.hypot(...e), Nm = (e) => {
  const t = Ds(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, Yl = 2e-3;
function $w(e) {
  if (e.curve !== "circle" || !e.center || !e.radius || e.points.length < 3)
    return;
  const t = [...e.center], n = e.points.map((f) => [...f]), o = $t(n[0], t), s = Ds(o), r = Nm(Jc(o, $t(n[1], t))), i = Jc(r, o), a = e.length / s, c = (f) => Yo(Yo(t, o, Math.cos(f)), i, Math.sin(f));
  if (!(Math.abs(s - e.radius) < 1e-6 * Math.max(1, s)) || a > 2 * Math.PI + 1e-6 || Ds($t(c(a), n[n.length - 1])) > 1e-5 * Math.max(1, s))
    return;
  const l = Math.max(1, Math.ceil(a / (2 * Math.PI / 3) - 1e-9)), u = (f) => f <= 0 ? n[0] : f >= 1 ? n[n.length - 1] : c(a * f);
  return Array.from({ length: l }, (f, h) => {
    const d = (m) => u((h + m) / l);
    return { edge: e.index, spot: d, straight: !1, arc: !0, ends: [d(0), d(1)] };
  });
}
function Ew(e, t, n, o) {
  const s = (u) => {
    const f = Math.max(0, u - 1), h = Math.min(e.length - 1, u + 1);
    if (f === u || h === u) {
      const g = t[h] - t[f] || 1;
      return $t(e[h], e[f]).map((y) => y / g);
    }
    const d = t[u] - t[f], m = t[h] - t[u], p = $t(e[u], e[f]), b = $t(e[h], e[u]);
    return [0, 1, 2].map((g) => (p[g] / d * m + b[g] / m * d) / (d + m));
  }, r = t[n] - t[n - 1] || 1, i = (o - t[n - 1]) / r, a = 1 - i, c = s(n - 1), l = s(n);
  return [0, 1, 2].map((u) => a * a * (1 + 2 * i) * e[n - 1][u] + i * a * a * r * c[u] + i * i * (3 - 2 * i) * e[n][u] - i * i * a * r * l[u]);
}
function km(e, t, n, o, s) {
  const r = (p, b) => {
    const g = n[p];
    if (g.surface === "plane")
      return { point: Yo(b, [...g.normal], -vo($t(b, [...g.point]), g.normal)), normal: [...g.normal] };
    const y = e.sheet.curvatureAt(t, p, b);
    return { point: [...y.point], normal: [...y.normal] };
  }, i = (p, b) => {
    let g = b;
    const y = p.length;
    for (let w = 0; w < 12; w++) {
      const M = r(p.faces[0], g), x = r(p.faces[1], g), $ = vo(M.normal, x.normal), E = 1 - $ * $;
      if (E < 1e-5)
        return g;
      const v = vo($t(M.point, g), M.normal), A = vo($t(x.point, g), x.normal), S = Yo(Yo([0, 0, 0], M.normal, (v - $ * A) / E), x.normal, (A - $ * v) / E), I = Ds(S);
      if (!(I < y * 0.1))
        return b;
      if (g = Yo(g, S), I < 1e-9)
        break;
    }
    return g;
  }, a = o.flatMap((p) => {
    const b = s ? $w(p) : void 0;
    if (b)
      return b;
    const g = p.points.map(($) => [...$]), y = [0];
    for (let $ = 1; $ < g.length; $++)
      y.push(y[$ - 1] + Ds($t(g[$], g[$ - 1])));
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
      const A = s && g.length > 3 ? Ew(g, y, v, $ * w) : Yo(g[v - 1], $t(g[v], g[v - 1]), ($ * w - y[v - 1]) / (y[v] - y[v - 1] || 1)), S = p.curve === "line" ? A : i(p, A);
      return M.set($, S), S;
    };
    return [{ edge: p.index, spot: x, straight: p.curve === "line", ends: [g[0], g[g.length - 1]] }];
  }), c = a.flatMap((p, b) => [0, 1].map((g) => ({ line: b, side: g, at: p.ends[g], out: Nm($t(p.spot(g ? 1 - 2e-3 : 2e-3), p.ends[g])) }))), l = /* @__PURE__ */ new Map(), u = [];
  for (const p of c) {
    const b = u.find((g) => Ds($t(g[0].at, p.at)) < Yl);
    b ? b.push(p) : u.push([p]);
  }
  for (const p of u) {
    const b = p.flatMap((g, y) => p.slice(y + 1).map((w) => ({ x: g, y: w, turn: vo(g.out, w.out) }))).sort((g, y) => g.turn - y.turn);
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
      return v ? Array.from({ length: w }, (I, N) => ({ straight: !1, arc: !0, spot: (_) => S((N + _) / w) })) : [{ straight: E, spot: S }];
    });
    d.push({ ...Pm(M, y), edges: [...new Set(b.map(({ line: x }) => a[x].edge))] });
  };
  for (const p of c)
    !h.has(p.line) && !l.has(p) && m(p);
  for (const p of c)
    h.has(p.line) || m(p);
  return d;
}
function Sw(e, t, n) {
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
  const { faces: l, edges: u } = e.topology(c), f = (M) => l[M]?.name?.[0], h = [i, a].map((M) => e.topology(M).faces.filter((x) => x.surface === "plane")), d = (M, x) => vo(M.normal, x.normal) > 1 - 1e-9 && Math.abs(vo($t([...M.point], [...x.point]), M.normal)) < 1e-6, m = /* @__PURE__ */ new Map(), p = (M, x) => {
    const $ = h[M].filter((_) => d(x, _)).map((_) => _.index);
    if (!$.length)
      return !1;
    m.has(M) || m.set(M, xn(e, [i, a][M], { tolerance: 0.05, angleDeg: 15, faces: !0, bands: !1 }));
    const E = m.get(M);
    if (!E?.faceOf)
      return !0;
    const { positions: v, indices: A, faceOf: S } = E, I = [...x.point], N = (_) => [v[3 * A[_]], v[3 * A[_] + 1], v[3 * A[_] + 2]];
    for (let _ = 0; _ < S.length; _++)
      if ($.includes(S[_])) {
        const C = [N(3 * _), N(3 * _ + 1), N(3 * _ + 2)];
        if (C.every((P, k) => vo(Jc($t(C[(k + 1) % 3], P), $t(I, P)), x.normal) >= -1e-6))
          return !0;
      }
    return !1;
  }, b = l.map((M) => M.surface === "plane" && p(0, M) && p(1, M)), g = u.filter((M) => !M.faces.some((x) => b[x]) && M.length > Yl && M.faces.length === 2 && f(M.faces[0]) !== void 0 && f(M.faces[1]) !== void 0 && f(M.faces[0]) !== f(M.faces[1]));
  if (g.length || o(), g.length > 400)
    throw new B("unsupported", T("The bodies meet along too many edges."));
  const y = km(e, c, l, g, !1);
  if (y.length > wl)
    throw new B("unsupported", T("The bodies meet along too many edges."));
  const w = (M) => [0, 1, 2].map((x) => Math.round(M.points.reduce(($, E) => $ + E.at[x], 0) / M.points.length * 10));
  return y.map((M) => ({ q: M, m: w(M) })).sort((M, x) => M.m[0] - x.m[0] || M.m[1] - x.m[1] || M.m[2] - x.m[2]).map(({ q: { points: M, closed: x } }) => ({ points: M, closed: x }));
}
function Aw(e, t, n) {
  const { faces: o, edges: s } = e.topology(t), r = [...new Set(n)].map((a) => s[a]).filter((a) => a.length > Yl), i = km(e, t, o, r, !0);
  if (!i.length || i.length > wl)
    throw new B("unsupported", T("Choose edges that go on from one another."));
  return i.map((a) => ({ ...a, edges: a.edges.map((c) => n.indexOf(c)) }));
}
const _m = 5, Qc = 4e3, Gu = (e) => ({
  surface: e.surface,
  point: [...e.point],
  normal: [...e.normal],
  ...e.radius !== void 0 ? { radius: e.radius } : {},
  ...e.axis ? { axis: { origin: [...e.axis.origin], direction: [...e.axis.direction] } } : {}
});
function Cm(e, t, n, o) {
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
  if (f.length > Qc)
    throw new B("unsupported", T`The section's cut face has ${f.length} edges, more than ${Qc}.`);
  return f.map((h) => {
    const d = h.faces.find((b) => u.has(b)), m = h.faces.find((b) => !u.has(b)), p = [Gu(l.faces[d]), ...m !== void 0 ? [Gu(l.faces[m])] : []];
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
function Om(e, t, n, o, s) {
  if (o.axis !== 0 && o.axis !== 1 || !Array.isArray(o.positions) || !o.positions.length || o.positions.length > _m || !o.positions.every((a) => typeof a == "number" && Number.isFinite(a) && Math.abs(a) <= 1e5))
    throw new B("invalid-input", T("Give the section axis and up to five cut positions."));
  const r = [], i = [];
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      r.push(e.scope(() => {
        const l = Ia(e, t, a, { limits: s.limits, breps: s.breps });
        if (!e.isValid(l))
          throw new B("kernel-failure", T`${c}: the exact result is not a valid closed solid.`);
        return { id: a, name: c, legs: o.positions.map((u) => Cm(e, l, o.axis, u)) };
      }));
    } catch (l) {
      if (s.fatal(l))
        throw l;
      const u = l instanceof Rs ? l.diagnostic.code : l instanceof B ? l.code : "kernel-failure";
      i.push({ id: a, name: c, code: u, message: l instanceof Error ? l.message : String(l) });
    }
  }
  return { axis: o.axis, positions: [...o.positions], bodies: r, failures: i };
}
class J extends Error {
  constructor(n, o = "invalid-input") {
    super(n);
    Me(this, "code");
    this.name = "IgesError", this.code = o;
  }
}
const el = 16 * 1024 * 1024, tl = 2e5, Tw = 1e6, Iw = { 1: 25.4, 2: 1, 4: 304.8, 5: 1609344, 6: 1e3, 7: 1e6, 8: 0.0254, 9: 1e-3, 10: 10, 11: 254e-7 }, Pw = { IN: 25.4, INCH: 25.4, MM: 1, FT: 304.8, MI: 1609344, M: 1e3, KM: 1e6, MIL: 0.0254, UM: 1e-3, MICRON: 1e-3, CM: 10, UIN: 254e-7 };
function vr(e) {
  const t = e.replace(/\s+/g, "").replace(/[dD]/, "E");
  return t ? /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t) ? Number(t) : NaN : NaN;
}
function Fm(e, t, n, o = Tw) {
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
const Qn = (e, t) => e.slice(t * 8, t * 8 + 8), En = (e) => {
  const t = e.trim();
  if (!t)
    return 0;
  const n = Number(t);
  return Number.isInteger(n) ? n : NaN;
};
function Nw(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 65536)
    t += String.fromCharCode(...e.subarray(o, Math.min(e.length, o + 65536)));
  let n = t.split(/\r\n|\n|\r/);
  return n.length && n[n.length - 1] === "" && n.pop(), n.length === 1 && n[0].length > 80 && n[0].length % 80 === 0 && (n = n[0].match(/[\s\S]{80}/g)), n.map((o) => o.length < 80 ? o.padEnd(80, " ") : o);
}
function Rm(e) {
  if (!e.byteLength)
    throw new J(T("The IGES file is empty."));
  if (e.byteLength > el)
    throw new J(T`The IGES file is larger than ${el / 1048576} MiB.`);
  const t = Nw(e), n = t[0] ?? "";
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
    return { letter: d[0], count: En(d.slice(1)) };
  });
  for (const { letter: h, count: d } of i)
    if (h in o && o[h].length !== d)
      throw new J(T`The IGES file is incomplete: its Terminate section counts ${d} ${h} records but the file has ${o[h].length} (was it cut short?).`);
  if (o.D.length % 2)
    throw new J(T("The IGES file is malformed: its Directory Entry section has an odd number of records."));
  const a = o.D.length / 2;
  if (a > tl)
    throw new J(T`The IGES file has ${a} entities; at most ${tl} can be read.`);
  const c = kw(o.G.map((h) => h.slice(0, 72)).join("")), l = [];
  for (let h = 0; h < a; h++) {
    const d = o.D[2 * h], m = o.D[2 * h + 1], p = Qn(d, 8).trim().padStart(8, "0"), b = {
      de: 2 * h + 1,
      type: En(Qn(d, 0)),
      form: En(Qn(m, 4)),
      transform: En(Qn(d, 6)),
      color: En(Qn(m, 2)),
      blank: En(p.slice(0, 2)),
      subordinate: En(p.slice(2, 4)),
      use: En(p.slice(4, 6)),
      label: Qn(m, 7).trim(),
      subscript: En(Qn(m, 8)),
      parameterStart: En(Qn(d, 1)),
      parameterLines: En(Qn(m, 3))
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
      const { parameters: p } = Fm(m, c.parameterDelimiter, c.recordDelimiter);
      if (vr(p[0]?.text ?? "") !== h.type)
        throw new J(T`The IGES file is malformed: directory entry ${h.de} names entity ${h.type} but its parameters start with ${p[0]?.text ?? ""}.`);
      const g = p.slice(1);
      return f.set(h.de, g), g;
    }
  };
}
function kw(e) {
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
  const r = e[t] === o ? [] : Fm(e.slice(t + 1), n, o, 64).parameters, i = (d) => r[d - 3], a = (d) => i(d)?.text ?? "", c = (d, m) => {
    const p = i(d);
    if (!p || !p.text)
      return m;
    const b = vr(p.text);
    return Number.isFinite(b) ? b : m;
  }, l = c(14, 1), u = a(15).trim().toUpperCase();
  let f = l === 3 ? Pw[u.replace(/[^A-Z]/g, "")] : Iw[l];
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
const Re = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Ce = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Ie = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Oe = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ze = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Pe = (e) => Math.hypot(e[0], e[1], e[2]), je = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), We = (e) => {
  const t = Pe(e);
  return t > 0 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 0];
};
function $r(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return We(Ze(e, t));
}
const Tn = 2 * Math.PI, nc = { m: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] }, _w = (e) => ({ m: [e, 0, 0, 0, e, 0, 0, 0, e], t: [0, 0, 0] }), Po = (e, t) => [e.m[0] * t[0] + e.m[1] * t[1] + e.m[2] * t[2], e.m[3] * t[0] + e.m[4] * t[1] + e.m[5] * t[2], e.m[6] * t[0] + e.m[7] * t[1] + e.m[8] * t[2]], Ut = (e, t) => Re(Po(e, t), e.t);
function ui(e, t) {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 3; s++)
      n.push(e.m[3 * o] * t.m[s] + e.m[3 * o + 1] * t.m[3 + s] + e.m[3 * o + 2] * t.m[6 + s]);
  return { m: n, t: Ut(e, t.t) };
}
const oc = (e) => e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6]);
function ki(e) {
  const t = [0, 1, 2].map((s) => [e.m[s], e.m[3 + s], e.m[6 + s]]), n = Pe(t[0]);
  return n > 0 && t.every((s) => Math.abs(Pe(s) - n) <= 1e-9 * n) && Math.abs(Oe(t[0], t[1])) <= 1e-9 * n * n && Math.abs(Oe(t[0], t[2])) <= 1e-9 * n * n && Math.abs(Oe(t[1], t[2])) <= 1e-9 * n * n ? n : null;
}
function aa(e, t, n, o) {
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
function ca(e, t, n, o) {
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
function Cw(e, t) {
  const n = e.poles.length, o = aa(e.knots, e.degree, n, t), s = ca(e.knots, e.degree, o, t);
  let r = 0, i = 0, a = 0, c = 0;
  for (let l = 0; l <= e.degree; l++) {
    const u = o - e.degree + l, f = (e.weights ? e.weights[u] : 1) * s[l], h = e.poles[u];
    r += h[0] * f, i += h[1] * f, a += h[2] * f, c += f;
  }
  return [r / c, i / c, a / c];
}
function Ow(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = aa(e.knotsU, e.degreeU, o, t), i = aa(e.knotsV, e.degreeV, s, n), a = ca(e.knotsU, e.degreeU, r, t), c = ca(e.knotsV, e.degreeV, i, n);
  let l = 0, u = 0, f = 0, h = 0;
  for (let d = 0; d <= e.degreeU; d++)
    for (let m = 0; m <= e.degreeV; m++) {
      const p = r - e.degreeU + d, b = i - e.degreeV + m, g = (e.weights ? e.weights[p][b] : 1) * a[d] * c[m], y = e.poles[p][b];
      l += y[0] * g, u += y[1] * g, f += y[2] * g, h += g;
    }
  return [l / h, u / h, f / h];
}
function hi(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = t === "u", i = r ? e.degreeU : e.degreeV, a = r ? e.knotsU : e.knotsV, l = aa(a, i, r ? o : s, n), u = ca(a, i, l, n), f = r ? s : o, h = [], d = [];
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
function Gt(e) {
  return e.kind === "line" ? [0, 1] : e.kind === "circle" ? [e.a0, e.a1] : [e.t0, e.t1];
}
function He(e, t) {
  if (e.kind === "line")
    return Re(e.p, Ie(Ce(e.q, e.p), t));
  if (e.kind === "circle") {
    const n = Ze(e.n, e.x);
    return Re(e.c, Re(Ie(e.x, e.r * Math.cos(t)), Ie(n, e.r * Math.sin(t))));
  }
  return Cw(e, t);
}
function zm(e) {
  if (e.kind === "line")
    return 3;
  if (e.kind === "circle")
    return Math.max(5, Math.ceil((e.a1 - e.a0) / Tn * 48) + 1);
  const t = new Set(e.knots.filter((n) => n > e.t0 && n < e.t1)).size + 1;
  return Math.min(400, Math.max(9, t * Math.max(4, 2 * e.degree) + 1));
}
function Xo(e, t) {
  if (e.kind === "line")
    return { kind: "line", p: Ut(t, e.p), q: Ut(t, e.q) };
  if (e.kind === "nurbs")
    return { ...e, poles: e.poles.map((r) => Ut(t, r)) };
  const n = ki(t);
  if (n === null)
    return Xo(la(e), t);
  const o = We(Po(t, e.x)), s = We(Po(t, Ze(e.n, e.x)));
  return { kind: "circle", c: Ut(t, e.c), n: We(Ze(o, s)), x: o, r: e.r * n, a0: e.a0, a1: e.a1 };
}
function la(e) {
  const t = e.a1 - e.a0, n = Math.max(1, Math.ceil(t / (Math.PI / 2) - 1e-9)), o = t / n, s = Math.cos(o / 2), r = Ze(e.n, e.x), i = (u, f) => Re(e.c, Re(Ie(e.x, f * Math.cos(u)), Ie(r, f * Math.sin(u)))), a = [], c = [], l = [0, 0, 0];
  for (let u = 0; u < n; u++) {
    const f = e.a0 + u * o;
    u === 0 && (a.push(i(f, e.r)), c.push(1)), a.push(i(f + o / 2, e.r / s)), c.push(s), a.push(i(f + o, e.r)), c.push(1), u > 0 && l.push(u / n, u / n);
  }
  return l.push(1, 1, 1), { kind: "nurbs", degree: 2, knots: l, poles: a, weights: c, t0: 0, t1: 1 };
}
function Vu(e) {
  return e.kind === "nurbs" ? e : e.kind === "circle" ? la(e) : { kind: "nurbs", degree: 1, knots: [0, 0, 1, 1], poles: [e.p, e.q], weights: null, t0: 0, t1: 1 };
}
const Fw = (e, t, n, o) => {
  const s = Ce(e, t), r = Math.cos(o), i = Math.sin(o);
  return Re(t, Re(Re(Ie(s, r), Ie(Ze(n, s), i)), Ie(n, Oe(n, s) * (1 - r))));
};
function qt(e, t, n) {
  switch (e.kind) {
    case "plane":
      return Re(e.o, Re(Ie(e.x, t), Ie(Ze(e.n, e.x), n)));
    case "cylinder": {
      const o = Ze(e.z, e.x);
      return Re(e.o, Re(Re(Ie(e.x, e.r * Math.cos(t)), Ie(o, e.r * Math.sin(t))), Ie(e.z, n)));
    }
    case "cone": {
      const o = Ze(e.z, e.x), s = e.r + n * Math.tan(e.semiAngle);
      return Re(e.o, Re(Re(Ie(e.x, s * Math.cos(t)), Ie(o, s * Math.sin(t))), Ie(e.z, n)));
    }
    case "sphere": {
      const o = Ze(e.z, e.x), s = e.r * Math.cos(n);
      return Re(e.o, Re(Re(Ie(e.x, s * Math.cos(t)), Ie(o, s * Math.sin(t))), Ie(e.z, e.r * Math.sin(n))));
    }
    case "torus": {
      const o = Ze(e.z, e.x), s = e.major + e.minor * Math.cos(n);
      return Re(e.o, Re(Re(Ie(e.x, s * Math.cos(t)), Ie(o, s * Math.sin(t))), Ie(e.z, e.minor * Math.sin(n))));
    }
    case "revolution":
      return Fw(He(e.curve, n), e.p, e.d, t);
    case "extrusion":
      return Re(He(e.curve, t), Ie(e.d, n));
    case "nurbs":
      return Ow(e, t, n);
  }
}
function Pa(e) {
  switch (e.kind) {
    case "revolution": {
      const t = Gt(e.curve);
      return { u: [0, Tn], v: t, periodU: Tn, periodV: Xu(e.curve) ? t[1] - t[0] : 0 };
    }
    case "extrusion": {
      const t = Gt(e.curve);
      return { u: t, v: [0, 1], periodU: Xu(e.curve) ? t[1] - t[0] : 0, periodV: 0 };
    }
    case "nurbs": {
      const t = [e.knotsU[e.degreeU], e.knotsU[e.poles.length]], n = [e.knotsV[e.degreeV], e.knotsV[e.poles[0].length]], o = Math.max(1e-12, ...e.poles.flat().map((r) => Math.abs(r[0]) + Math.abs(r[1]) + Math.abs(r[2]))), s = (r) => [0, 0.25, 0.5, 0.75, 1].every((i) => {
        const a = r === "u" ? qt(e, t[0], n[0] + i * (n[1] - n[0])) : qt(e, t[0] + i * (t[1] - t[0]), n[0]), c = r === "u" ? qt(e, t[1], n[0] + i * (n[1] - n[0])) : qt(e, t[0] + i * (t[1] - t[0]), n[1]);
        return je(a, c) <= 1e-9 * o;
      });
      return { u: t, v: n, periodU: s("u") ? t[1] - t[0] : 0, periodV: s("v") ? n[1] - n[0] : 0 };
    }
    case "torus":
      return { u: [0, Tn], v: [0, Tn], periodU: Tn, periodV: Tn };
    case "sphere":
      return { u: [0, Tn], v: [-Math.PI / 2, Math.PI / 2], periodU: Tn, periodV: 0 };
    case "cylinder":
    case "cone":
      return { u: [0, Tn], v: [-1, 1], periodU: Tn, periodV: 0 };
    case "plane":
      return { u: [-1, 1], v: [-1, 1], periodU: 0, periodV: 0 };
  }
}
function Xu(e) {
  const [t, n] = Gt(e), o = He(e, t), s = He(e, n);
  return je(o, s) <= 1e-9 * Math.max(1, Pe(o));
}
function Dm(e, t, n) {
  const o = Pa(e), s = 1e-6 * Math.max(1e-3, o.u[1] - o.u[0]), r = 1e-6 * Math.max(1e-3, o.v[1] - o.v[0]), i = qt(e, t, n), a = (p) => e.kind === "nurbs" ? Math.min(o.u[1], Math.max(o.u[0], p)) : p, c = (p) => e.kind === "nurbs" ? Math.min(o.v[1], Math.max(o.v[0], p)) : p, l = a(t - s), u = a(t + s), f = c(n - r), h = c(n + r), d = Ie(Ce(qt(e, u, n), qt(e, l, n)), 1 / (u - l || 1)), m = Ie(Ce(qt(e, t, h), qt(e, t, f)), 1 / (h - f || 1));
  return { p: i, su: d, sv: m };
}
function Rw(e, t) {
  switch (e.kind) {
    case "plane": {
      const n = Ce(t, e.o);
      return [Oe(n, e.x), Oe(n, Ze(e.n, e.x))];
    }
    case "cylinder":
    case "cone": {
      const n = Ce(t, e.o), o = Ze(e.z, e.x);
      return [Math.atan2(Oe(n, o), Oe(n, e.x)), Oe(n, e.z)];
    }
    case "sphere": {
      const n = Ce(t, e.o), o = Ze(e.z, e.x);
      return [Math.atan2(Oe(n, o), Oe(n, e.x)), Math.asin(Math.max(-1, Math.min(1, Oe(n, e.z) / e.r)))];
    }
    case "torus": {
      const n = Ce(t, e.o), o = Ze(e.z, e.x), s = Oe(n, e.x), r = Oe(n, o);
      return [Math.atan2(r, s), Math.atan2(Oe(n, e.z), Math.hypot(s, r) - e.major)];
    }
    default:
      return null;
  }
}
function zw(e, t, n, o = 0) {
  const s = Rw(e, t);
  if (s)
    return { u: s[0], v: s[1], gap: je(qt(e, s[0], s[1]), t) };
  const r = Pa(e), i = (l, u) => {
    for (let f = 0; f < 40; f++) {
      const { p: h, su: d, sv: m } = Dm(e, l, u), p = Ce(h, t), b = Oe(d, d), g = Oe(d, m), y = Oe(m, m), w = -Oe(d, p), M = -Oe(m, p), x = b * y - g * g;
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
    return { u: l, v: u, gap: je(qt(e, l, u), t) };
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
  const c = Math.max(1, Pe(t));
  if (!a || a.gap > Math.max(o, 1e-7 * c)) {
    let u = [r.u[0], r.v[0]], f = 1 / 0;
    for (let d = 0; d <= 16; d++)
      for (let m = 0; m <= 16; m++) {
        const p = r.u[0] + (r.u[1] - r.u[0]) * d / 16, b = r.v[0] + (r.v[1] - r.v[0]) * m / 16, g = je(qt(e, p, b), t);
        g < f && (f = g, u = [p, b]);
      }
    const h = i(u[0], u[1]);
    (!a || h.gap < a.gap) && (a = h);
  }
  return a;
}
function Dw(e, t, n = 0) {
  const o = Pa(e), s = Math.max(1e-9, ...t.map((g) => je(g, t[0]))), r = [], i = [];
  let a, c = !1, l = !1, u = 0;
  for (const g of t) {
    const y = zw(e, g, a, n);
    u = Math.max(u, y.gap);
    const { su: w, sv: M } = Dm(e, y.u, y.v);
    if (Pe(Ze(w, M)) <= 1e-10 * Math.max(Pe(w) * Pe(M), 1e-300) || Pe(w) < 1e-9 * s && o.periodU > 0 || Pe(M) < 1e-9 * s && o.periodV > 0) {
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
const sc = (e) => `'${e.replace(/[^\x20-\x7e]/g, "_").replace(/\\/g, "\\\\").replace(/'/g, "''")}'`, rc = (e) => e ? ".T." : ".F.";
function ic(e) {
  const t = [], n = [];
  for (const o of e)
    t.length && o === t[t.length - 1] ? n[n.length - 1]++ : (t.push(o), n.push(1));
  return { values: t, mults: n };
}
function Lw(e, t) {
  const n = [];
  let o = 1;
  const s = (P) => {
    const k = o++;
    return n.push(`#${k}=${P};`), k;
  }, r = (P) => `#${P}`, i = (P) => s(`CARTESIAN_POINT('',(${P.map(gt).join(",")}))`), a = (P) => {
    const k = We(P);
    return s(`DIRECTION('',(${k.map(gt).join(",")}))`);
  }, c = (P, k, F) => s(`AXIS2_PLACEMENT_3D('',${r(i(P))},${r(a(k))},${r(a(F))})`), l = s("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");
  s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,${r(l)})`);
  const u = s(`PRODUCT_CONTEXT('',${r(l)},'mechanical')`), f = s(`PRODUCT('iges','iges','',(${r(u)}))`);
  s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${r(f)}))`);
  const h = s(`PRODUCT_DEFINITION_FORMATION('','',${r(f)})`), d = s(`PRODUCT_DEFINITION_CONTEXT('part definition',${r(l)},'design')`), m = s(`PRODUCT_DEFINITION('design','',${r(h)},${r(d)})`), p = s(`PRODUCT_DEFINITION_SHAPE('','',${r(m)})`), b = s("(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))"), g = s("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))"), y = s("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())"), w = s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-7),${r(b)},'distance_accuracy_value','confusion accuracy')`), M = s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((${r(w)})) GLOBAL_UNIT_ASSIGNED_CONTEXT((${r(b)},${r(g)},${r(y)})) REPRESENTATION_CONTEXT('Context #1','3D Context with UNIT and UNCERTAINTY'))`), x = c([0, 0, 0], [0, 0, 1], [1, 0, 0]), $ = (P) => {
    if (P.kind === "line") {
      const R = [P.q[0] - P.p[0], P.q[1] - P.p[1], P.q[2] - P.p[2]], D = Pe(R);
      return s(`LINE('',${r(i(P.p))},${r(s(`VECTOR('',${r(a(R))},${gt(D)})`))})`);
    }
    if (P.kind === "circle")
      return s(`CIRCLE('',${r(c(P.c, P.n, P.x))},${gt(P.r)})`);
    const k = P.poles.map((R) => r(i(R))).join(","), { values: F, mults: O } = ic(P.knots);
    return P.weights ? s(`(BOUNDED_CURVE() B_SPLINE_CURVE(${P.degree},(${k}),.UNSPECIFIED.,.F.,.F.) B_SPLINE_CURVE_WITH_KNOTS((${O.join(",")}),(${F.map(gt).join(",")}),.UNSPECIFIED.) CURVE() GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_CURVE((${P.weights.map(gt).join(",")})) REPRESENTATION_ITEM(''))`) : s(`B_SPLINE_CURVE_WITH_KNOTS('',${P.degree},(${k}),.UNSPECIFIED.,.F.,.F.,(${O.join(",")}),(${F.map(gt).join(",")}),.UNSPECIFIED.)`);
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
        return s(`SURFACE_OF_LINEAR_EXTRUSION('',${r($(P.curve))},${r(s(`VECTOR('',${r(a(P.d))},${gt(Pe(P.d))})`))})`);
      case "nurbs": {
        const k = `(${P.poles.map((D) => `(${D.map((z) => r(i(z))).join(",")})`).join(",")})`, F = ic(P.knotsU), O = ic(P.knotsV), R = `(${F.mults.join(",")}),(${O.mults.join(",")}),(${F.values.map(gt).join(",")}),(${O.values.map(gt).join(",")})`;
        return P.weights ? s(`(BOUNDED_SURFACE() B_SPLINE_SURFACE(${P.degreeU},${P.degreeV},${k},.UNSPECIFIED.,.F.,.F.,.F.) B_SPLINE_SURFACE_WITH_KNOTS(${R},.UNSPECIFIED.) GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_SURFACE((${P.weights.map((D) => `(${D.map(gt).join(",")})`).join(",")})) REPRESENTATION_ITEM('') SURFACE())`) : s(`B_SPLINE_SURFACE_WITH_KNOTS('',${P.degreeU},${P.degreeV},${k},.UNSPECIFIED.,.F.,.F.,.F.,${R},.UNSPECIFIED.)`);
      }
    }
  }, v = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), S = (P) => {
    let k = v.get(P);
    return k === void 0 && (k = s(`VERTEX_POINT('',${r(i(e.vertices[P].point))})`), v.set(P, k)), k;
  }, I = (P) => {
    let k = A.get(P);
    if (k === void 0) {
      const F = e.edges[P];
      k = s(`EDGE_CURVE('',${r(S(F.start))},${r(S(F.end))},${r($(F.curve))},.T.)`), A.set(P, k);
    }
    return k;
  }, N = (P) => {
    const k = P.faces.map((F) => {
      const O = E(F.surface), R = F.bounds.map((D) => {
        const z = D.edges.map((U) => s(`ORIENTED_EDGE('',*,*,${r(I(U.edge))},${rc(U.sense)})`)), L = s(`EDGE_LOOP('',(${z.map(r).join(",")}))`);
        return s(`${D.outer ? "FACE_OUTER_BOUND" : "FACE_BOUND"}('',${r(L)},${rc(D.orientation)})`);
      });
      return s(`ADVANCED_FACE('',(${R.map(r).join(",")}),${r(O)},${rc(F.sameSense)})`);
    });
    return s(`CLOSED_SHELL('',(${k.map(r).join(",")}))`);
  }, _ = e.bodies.map((P) => {
    const k = N(P.shell);
    if (!P.voids.length)
      return s(`MANIFOLD_SOLID_BREP(${sc(P.name)},${r(k)})`);
    const F = P.voids.map((O) => s(`ORIENTED_CLOSED_SHELL('',*,${r(N(O))},.F.)`));
    return s(`BREP_WITH_VOIDS(${sc(P.name)},${r(k)},(${F.map(r).join(",")}))`);
  }), C = s(`ADVANCED_BREP_SHAPE_REPRESENTATION('iges',(${[x, ..._].map(r).join(",")}),${r(M)})`);
  return s(`SHAPE_DEFINITION_REPRESENTATION(${r(p)},${r(C)})`), [
    "ISO-10303-21;",
    "HEADER;",
    "FILE_DESCRIPTION(('CrispCAD IGES import'),'2;1');",
    `FILE_NAME(${sc(t)},'',(''),(''),'CrispCAD IGES reader','','');`,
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
const Ho = 64, _i = 2e4, nl = 1e3, In = 25e4, ac = 16, Hu = 64 * 1024 * 1024, Lm = {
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
}, Bw = {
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
}, Bm = (e) => (v1() === "de" ? Bw[e] : Lm[e]) ?? T("unknown entity"), se = (e) => T`entity ${e.type} (${Bm(e.type)}) at directory entry ${e.de}`, Uw = /* @__PURE__ */ new Set([100, 102, 104, 106, 110, 112, 116, 123, 126, 130, 142]), jw = /* @__PURE__ */ new Set([108, 114, 118, 120, 122, 128, 143, 144, 190, 192, 194, 196, 198]), Gw = { 1: "#000000", 2: "#ff0000", 3: "#00ff00", 4: "#0000ff", 5: "#ffff00", 6: "#ff00ff", 7: "#00ffff", 8: "#ffffff" }, Bt = (e, t) => {
  const [n, o] = Gt(e.curve);
  return He(e.curve, e.reversed ? o + (n - o) * t : n + (o - n) * t);
}, ol = (e) => ({ curve: e.curve, reversed: !e.reversed });
function Um(e, t) {
  const n = Rm(e);
  return new Vw(n, t).run();
}
class Vw {
  constructor(t, n) {
    Me(this, "file");
    Me(this, "fileName");
    Me(this, "unit");
    Me(this, "used", /* @__PURE__ */ new Set());
    Me(this, "matrices", /* @__PURE__ */ new Map());
    Me(this, "instances", 0);
    Me(this, "notes", []);
    this.file = t, this.fileName = n, this.unit = _w(t.global.unitMm / t.global.modelScale);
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
    const i = vr(r.text);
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
      return nc;
    const o = this.matrices.get(t.de);
    if (o)
      return o;
    if (n > ac)
      throw new J(T`The IGES file is malformed: the transformation matrices of ${se(t)} are nested too deep or form a cycle.`);
    const s = this.file.entity(t.transform);
    if (!s || s.type !== 124)
      throw new J(T`The IGES file is malformed: ${se(t)} names directory entry ${t.transform} as its transformation, which is not a transformation matrix (124).`);
    this.used.add(s.de);
    const r = this.params(s), i = Array.from({ length: 12 }, (l, u) => this.num(s, r, u)), a = { m: [i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t: [i[3], i[7], i[11]] };
    if (!a.m.every(Number.isFinite) || Math.abs(a.m[0] * (a.m[4] * a.m[8] - a.m[5] * a.m[7]) - a.m[1] * (a.m[3] * a.m[8] - a.m[5] * a.m[6]) + a.m[2] * (a.m[3] * a.m[7] - a.m[4] * a.m[6])) < 1e-12)
      throw new J(T`${se(s)} is singular, so the geometry it places cannot be read.`, "unsupported");
    const c = ui(this.matrix(s, n + 1), a);
    return this.matrices.set(t.de, c), c;
  }
  place(t, n) {
    return this.used.add(n.de), ui(t, this.matrix(n));
  }
  // ------------------------------------------------------------ curves
  /** The curve entity as segments in parent space, in the order and direction it runs. */
  curve(t, n, o = 0) {
    if (o > ac)
      throw new J(T`The IGES file is malformed: composite curves are nested too deep or form a cycle at ${se(t)}.`);
    const s = this.place(n, t), r = this.params(t);
    switch (t.type) {
      case 110:
        return t.form !== 0 && this.unsupported(t, T("an unbounded line cannot bound a face.")), [{ curve: { kind: "line", p: Ut(s, this.point(t, r, 0)), q: Ut(s, this.point(t, r, 3)) }, reversed: !1 }];
      case 100: {
        const i = this.num(t, r, 0), a = [this.num(t, r, 1), this.num(t, r, 2), i], c = [this.num(t, r, 3), this.num(t, r, 4), i], l = [this.num(t, r, 5), this.num(t, r, 6), i], u = je(a, c);
        if (!(u > 0))
          throw new J(T`The IGES file is malformed: ${se(t)} has zero radius.`);
        const f = We(Ce(c, a)), h = Ze([0, 0, 1], f), d = Ce(l, a);
        let m = Math.atan2(Oe(d, h), Oe(d, f));
        return m <= 1e-12 && (m += 2 * Math.PI), [{ curve: Xo({ kind: "circle", c: a, n: [0, 0, 1], x: f, r: u, a0: 0, a1: m }, s), reversed: !1 }];
      }
      case 104:
        return [{ curve: Xo(this.conicArc(t, r), s), reversed: !1 }];
      case 112:
        return [{ curve: Xo(this.parametricSplineCurve(t, r), s), reversed: !1 }];
      case 126:
        return [{ curve: Xo(this.bsplineCurve(t, r), s), reversed: !1 }];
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
        t.form === 63 && c.length > 1 && je(c[0], c[c.length - 1]) > 0 && c.push(c[0]);
        const l = [];
        for (let u = 0; u + 1 < c.length; u++)
          je(c[u], c[u + 1]) > 0 && l.push({ curve: { kind: "line", p: Ut(s, c[u]), q: Ut(s, c[u + 1]) }, reversed: !1 });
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
    if (o < 1 || s < 1 || s > 25 || o + 1 > In || s > o)
      throw new J(o + 1 > In ? T`${se(t)} has more than ${In} control points.` : T`The IGES file is malformed: ${se(t)} has an invalid degree or control point count.`, o + 1 > In ? "unsupported" : "invalid-input");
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
      const ie = Math.abs(s) > 1e-14 || Math.abs(o - r) > 1e-14 ? 0.5 * Math.atan2(s, o - r) : 0, G = Math.cos(ie), H = Math.sin(ie), te = o * G * G + s * G * H + r * H * H, Q = o * H * H - s * G * H + r * G * G, ae = i * G + a * H, ge = -i * H + a * G;
      if (Math.abs(te) < 1e-14 || Math.abs(Q) < 1e-14 || te * Q <= 0)
        throw new J(T`The IGES file is malformed: ${se(t)} is a degenerate ellipse.`);
      const Ae = -ae / (2 * te), qe = -ge / (2 * Q), Ge = c - te * Ae * Ae - Q * qe * qe, ee = -Ge / te, ne = -Ge / Q;
      if (!(ee > 0 && ne > 0))
        throw new J(T`The IGES file is malformed: ${se(t)} has non-positive ellipse axes.`);
      const be = Math.sqrt(ee), ue = Math.sqrt(ne), Te = (nn, zo) => [nn * G + zo * H - Ae, -nn * H + zo * G - qe], Be = (nn, zo) => {
        const Yr = nn + Ae, Zs = zo + qe;
        return [Yr * G - Zs * H, Yr * H + Zs * G, l];
      }, [fe, et] = Te(u, f), [de, wt] = Te(h, d), It = Math.atan2(et / ue, fe / be);
      let pt = Math.atan2(wt / ue, de / be) - It;
      pt <= 1e-12 && (pt += 2 * Math.PI);
      const tt = Math.max(1, Math.ceil(pt / (Math.PI / 2))), Y = pt / tt, re = Math.cos(Y / 2), ze = [], mo = [], Ys = [0, 0, 0], qr = (nn) => Be(be * Math.cos(nn), ue * Math.sin(nn));
      ze.push(qr(It)), mo.push(1);
      for (let nn = 0; nn < tt; nn++) {
        const zo = It + nn * Y, Yr = zo + Y, Zs = zo + Y / 2;
        ze.push(Be(be * Math.cos(Zs) / re, ue * Math.sin(Zs) / re), qr(Yr)), mo.push(re, 1);
        const ka = (nn + 1) / tt;
        Ys.push(ka, ka), nn === tt - 1 && Ys.push(ka);
      }
      return { kind: "nurbs", degree: 2, knots: Ys, poles: ze, weights: mo, t0: 0, t1: 1 };
    }
    const b = (ie, G) => [2 * o * ie + s * G + i, s * ie + 2 * r * G + a], g = b(u, f), y = b(h, d), w = -g[1], M = g[0], x = -y[1], $ = y[0], E = w * $ - M * x;
    if (Math.abs(E) < 1e-14)
      throw new J(T`The IGES file is malformed: ${se(t)} has parallel endpoint tangents.`);
    const v = h - u, A = d - f, S = (v * $ - A * x) / E, I = u + S * w, N = f + S * M, _ = [u, f, l], C = [I, N, l], P = [h, d, l];
    if (t.form === 3 || t.form === 0 && Math.abs(m) <= 1e-12 * p * p)
      return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [_, C, P], weights: null, t0: 0, t1: 1 };
    const k = (u + h) / 2, F = (f + d) / 2, O = I - k, R = N - F, D = o * O * O + s * O * R + r * R * R, z = 2 * o * k * O + s * (k * R + F * O) + 2 * r * F * R + i * O + a * R, L = o * k * k + s * k * F + r * F * F + i * k + a * F + c, U = z * z - 4 * D * L;
    if (!(U >= 0) || Math.abs(D) < 1e-14)
      throw new J(T`The IGES file is malformed: ${se(t)} is a degenerate hyperbola.`);
    const j = Math.sqrt(U), X = (-z + j) / (2 * D), K = (-z - j) / (2 * D), W = [X, K].find((ie) => ie > 1e-9 && ie < 1 - 1e-9);
    if (W === void 0)
      throw new J(T`The IGES file is malformed: ${se(t)} has endpoints on different hyperbola branches.`);
    const oe = W / (1 - W);
    return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [_, C, P], weights: [1, oe, 1], t0: 0, t1: 1 };
  }
  /** Entity 112 (parametric spline curve): piecewise cubic polynomials converted exactly to degree-3 NURBS. */
  parametricSplineCurve(t, n) {
    const o = this.count(t, n, 3, 1e5);
    if (3 * o + 1 > In)
      throw new J(T`${se(t)} has more than ${In} control points.`, "unsupported");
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
    if ((3 * s + 1) * (3 * r + 1) > In)
      throw new J(T`${se(t)} has more than ${In} control points.`, "unsupported");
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
          const P = A + C * 16, k = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let O = 0; O < 4; O++)
            for (let R = 0; R < 4; R++)
              k[R][O] = this.num(t, n, P + O * 4 + R) * x[R] * v[O];
          const F = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let O = 0; O < 4; O++)
            for (let R = 0; R < 4; R++) {
              let D = 0;
              for (let z = 0; z < 4; z++)
                for (let L = 0; L < 4; L++)
                  D += l[O][z] * k[z][L] * l[R][L];
              F[O][R] = D;
            }
          return F;
        }, I = S(0), N = S(1), _ = S(2);
        for (let C = 0; C < 4; C++)
          for (let P = 0; P < 4; P++)
            u[w * 3 + C][$ * 3 + P] = Ut(o, [I[C][P], N[C][P], _[C][P]]);
      }
    }
    const h = [i[0], i[0], i[0], i[0]], d = [a[0], a[0], a[0], a[0]];
    for (let w = 1; w <= s; w++)
      h.push(i[w], i[w], i[w]), w === s && h.push(i[w]);
    for (let w = 1; w <= r; w++)
      d.push(a[w], a[w], a[w]), w === r && d.push(a[w]);
    const m = { kind: "nurbs", degreeU: 3, degreeV: 3, knotsU: h, knotsV: d, poles: u, weights: null }, p = i[0], b = i[s], g = a[0], y = a[r];
    return { surface: m, boundary: () => {
      const w = (M, x, $, E) => ({ curve: { kind: "nurbs", ...hi(m, M, x), t0: Math.min($, E), t1: Math.max($, E) }, reversed: $ > E });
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
    return s.reversed ? sl(s.curve) : s.curve;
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
        if ((r + 1) * (i + 1) > In)
          throw new J(T`${se(t)} has more than ${In} control points.`, "unsupported");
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
            m[S][A] = Ut(o, this.point(t, s, u)), u += 3;
        if (d.flat().some((A) => !(A > 0)))
          throw new J(T`The IGES file is malformed: ${se(t)} has a weight that is not positive.`);
        const p = this.num(t, s, u, f[a]), b = this.num(t, s, u + 1, f[r + 1]), g = this.num(t, s, u + 2, h[c]), y = this.num(t, s, u + 3, h[i + 1]), w = !l && d.flat().some((A) => Math.abs(A - d[0][0]) > 1e-12 * d[0][0]), M = { kind: "nurbs", degreeU: a, degreeV: c, knotsU: f, knotsV: h, poles: m, weights: w ? d : null }, x = Math.max(p, f[a]), $ = Math.min(b, f[r + 1]), E = Math.max(g, h[c]), v = Math.min(y, h[i + 1]);
        if (!($ > x && v > E))
          throw new J(T`The IGES file is malformed: ${se(t)} has an empty parameter range.`);
        return { surface: M, boundary: () => {
          const A = (S, I, N, _) => ({ curve: { kind: "nurbs", ...hi(M, S, I), t0: Math.min(N, _), t1: Math.max(N, _) }, reversed: N > _ });
          return [A("v", E, x, $), A("u", $, E, v), A("v", v, $, x), A("u", x, v, E)];
        } };
      }
      case 108: {
        const r = [this.num(t, s, 0), this.num(t, s, 1), this.num(t, s, 2)], i = this.num(t, s, 3), a = Pe(r);
        if (!(a > 0))
          throw new J(T`The IGES file is malformed: ${se(t)} has no normal.`);
        const c = We(r), l = Ie(c, i / a), u = $r(c), f = Ze(c, u), h = jm(Ut(o, l), Po(o, u), Po(o, f)), d = t.form === 1 ? () => (this.int(t, s, 4, 0) || this.unsupported(t, T("the bounded plane has no boundary curve.")), this.curve(this.ref(t, s, 4), o)) : null;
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
        const r = this.single(t, this.curve(this.ref(t, s, 0), o), T("its directrix is a composite curve; only a single line, arc or B-spline curve is supported there.")), [i] = Gt(r), a = He(r, i), c = Ut(o, this.point(t, s, 1)), l = Ce(c, a);
        if (!(Pe(l) > 0))
          throw new J(T`The IGES file is malformed: ${se(t)} has a zero-length generatrix.`);
        return { surface: Zw(r, l), boundary: () => {
          const u = Xo(r, { m: nc.m, t: l }), [f, h] = Gt(r), d = He(r, f), m = He(r, h);
          return [{ curve: r, reversed: !1 }, { curve: { kind: "line", p: m, q: Re(m, l) }, reversed: !1 }, { curve: u, reversed: !0 }, { curve: { kind: "line", p: d, q: Re(d, l) }, reversed: !0 }];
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
      return Ut(this.place(o, l), this.point(l, this.params(l), 0));
    }, r = (c) => {
      const l = this.ref(t, n, c);
      if (l.type !== 123)
        throw new J(T`The IGES file is malformed: ${se(t)} needs a direction (123) as parameter ${c + 1}.`);
      const u = We(Po(this.place(o, l), this.point(l, this.params(l), 0)));
      if (!(Pe(u) > 0))
        throw new J(T`The IGES file is malformed: ${se(t)} has a zero direction.`);
      return u;
    }, i = (c, l) => {
      if (!(t.form === 1 && this.int(t, n, l, 0) !== 0))
        return $r(c);
      const f = r(l);
      return We(Ce(f, Ie(c, Oe(f, c))));
    }, a = qw(o);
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
        const c = s(0), l = this.num(t, n, 1) * a, u = t.form === 1 ? r(2) : We(Po(o, [0, 0, 1]));
        return { kind: "sphere", o: c, z: u, x: t.form === 1 ? i(u, 3) : $r(u), r: l };
      }
      default: {
        const c = s(0), l = r(1), u = this.num(t, n, 2) * a, f = this.num(t, n, 3) * a;
        return { kind: "torus", o: c, z: l, x: i(l, 4), major: u, minor: f };
      }
    }
  }
  ruled(t, n, o) {
    let s = this.single(t, this.curve(this.ref(t, n, 0), o), T("its first curve is a composite curve; only a single line, arc or B-spline curve is supported there.")), r = this.single(t, this.curve(this.ref(t, n, 1), o), T("its second curve is a composite curve; only a single line, arc or B-spline curve is supported there."));
    this.int(t, n, 2, 0) === 1 && (r = sl(r));
    const i = this.int(t, n, 3, 0);
    let a, c;
    if (s.kind === "line" && r.kind === "line")
      a = Vu(s), c = Vu(r);
    else if (s.kind === "circle" && r.kind === "circle" && Math.abs(s.a1 - s.a0 - (r.a1 - r.a0)) < 1e-9)
      a = la(s), c = la(r);
    else if (s.kind === "nurbs" && r.kind === "nurbs")
      a = qu(s), c = qu(r), (a.degree !== c.degree || a.knots.length !== c.knots.length || a.knots.some((f, h) => Math.abs(f - c.knots[h]) > 1e-9)) && this.unsupported(t, T("its two B-spline curves have different degrees or knots; only compatible curves can be ruled exactly.")), i !== 1 && this.notes.push(T`${se(t)}: ruled by equal parameter (the file asks for equal arc length).`);
    else
      return this.unsupported(t, T("it rules curves of different kinds (or arcs of different sweep); only two lines, two arcs of equal sweep or two compatible B-spline curves can be ruled exactly."));
    const l = a.weights || c.weights ? a.poles.map((f, h) => [a.weights?.[h] ?? 1, c.weights?.[h] ?? 1]) : null;
    return { surface: { kind: "nurbs", degreeU: a.degree, degreeV: 1, knotsU: [...a.knots], knotsV: [0, 0, 1, 1], poles: a.poles.map((f, h) => [f, c.poles[h]]), weights: l }, boundary: () => {
      const [, f] = Gt(s), [h] = Gt(s), [d, m] = Gt(r), p = [{ curve: s, reversed: !1 }], b = { curve: { kind: "line", p: He(s, f), q: He(r, m) }, reversed: !1 }, g = { curve: { kind: "line", p: He(s, h), q: He(r, d) }, reversed: !0 };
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
    const l = r.p, u = We(Ce(r.q, r.p));
    if (!(Pe(Ce(r.q, r.p)) > 0))
      throw new J(T`The IGES file is malformed: the axis of ${se(t)} has zero length.`);
    return { surface: Yw(l, u, i), boundary: () => {
      const [h, d] = Gt(i), m = He(i, h), p = He(i, d), b = (x) => Xo(i, Ww(l, u, x)), g = (x) => {
        const $ = Re(l, Ie(u, Oe(Ce(x, l), u))), E = je(x, $);
        if (E <= 1e-9 * Math.max(1, Pe(x)))
          return null;
        const v = We(Ce(x, $));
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
          b.push(...M === 2 ? $.reverse().map(ol) : $);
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
    return this.int(t, r, 3, 0) ? this.curve(this.ref(t, r, 3), s) : ((!this.int(t, r, 2, 0) || o.kind !== "nurbs") && this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only.")), this.curve(this.ref(t, r, 2), nc).map((l) => {
      const [u, f] = Gt(l.curve), h = Bt(l, 0), d = Bt(l, 1);
      (l.curve.kind !== "line" && !(l.curve.kind === "nurbs" && l.curve.degree === 1 && l.curve.poles.length === 2) || u === f) && this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
      const m = 1e-9 * Math.max(1, Math.abs(h[0]) + Math.abs(h[1]));
      let p;
      return Math.abs(h[0] - d[0]) <= m ? (p = { kind: "nurbs", ...hi(o, "u", h[0]), t0: Math.min(h[1], d[1]), t1: Math.max(h[1], d[1]) }, { curve: p, reversed: h[1] > d[1] }) : Math.abs(h[1] - d[1]) <= m ? (p = { kind: "nurbs", ...hi(o, "v", h[1]), t0: Math.min(h[0], d[0]), t1: Math.max(h[0], d[0]) }, { curve: p, reversed: h[0] > d[0] }) : this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
    }));
  }
  /** The faces of a shell (514), with the file's orientation flags. */
  shellFaces(t, n, o) {
    if (t.type !== 514)
      throw new J(T`The IGES file is malformed: ${se(t)} is not a shell (514).`);
    const s = this.place(n, t), r = this.params(t), i = this.count(t, r, 0, _i), a = [];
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
      i.push(...h ? y : y.reverse().map(ol));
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
        const N = this.place(A, v), _ = this.params(v), C = this.int(v, _, 1, 1) !== 0, P = this.count(v, _, 2, 1e3), k = this.shellFaces(this.ref(v, _, 0), N, C), F = [];
        for (let O = 0; O < P; O++)
          F.push(this.shellFaces(this.ref(v, _, 3 + 2 * O), N, this.int(v, _, 4 + 2 * O, 1) !== 0 === C));
        s.push({ faces: k, voids: F, source: v, name: Yu(v), color: v.color, ...I ? { subfig: { key: I, affine: N } } : {} });
      } else if (v.type === 514) {
        if (v.form !== 1) {
          a(v, T("an open shell, not a solid"));
          return;
        }
        s.push({ faces: this.shellFaces(v, A, !0), voids: [], source: v, name: Yu(v), color: v.color, ...I ? { subfig: { key: I, affine: A } } : {} });
      } else if (v.type === 408) {
        if (++this.instances > nl)
          throw new J(T`The IGES file places more than ${nl} subfigure instances.`, "unsupported");
        if (S > ac)
          throw new J(T`The IGES file is malformed: subfigures are nested too deep or form a cycle at ${se(v)}.`);
        const N = this.params(v), _ = this.ref(v, N, 0);
        if (_.type !== 308)
          throw new J(T`The IGES file is malformed: ${se(v)} does not name a subfigure definition (308).`);
        const C = [this.num(v, N, 1, 0), this.num(v, N, 2, 0), this.num(v, N, 3, 0)], P = this.num(v, N, 4, 1);
        if (!(P > 0))
          throw new J(T`The IGES file is malformed: ${se(v)} has a scale that is not positive.`);
        const k = ui(this.place(A, v), { m: [P, 0, 0, 0, P, 0, 0, 0, P], t: C }), F = this.place(k, _), O = this.params(_), R = this.count(_, O, 2, 1e6);
        for (let D = 0; D < R; D++)
          c(this.ref(_, O, 3 + D), F, S + 1, I ? `${I}/${_.de}:${D}` : `${_.de}:${D}`);
      } else if (v.type === 308)
        a(v, T("a subfigure definition without an instance"));
      else if (jw.has(v.type)) {
        if (v.type === 108 && v.form !== 1 || v.type >= 190) {
          a(v, T("an unbounded surface"));
          return;
        }
        r.push(this.face(v, A));
      } else Uw.has(v.type) ? a(v, T("wireframe geometry (curves and points are not imported)")) : v.type === 124 || v.type === 314 || v.type === 406 || v.type === 402 || v.type === 0 ? a(v, T("not geometry")) : v.type >= 200 ? a(v, T("annotation or structure, not geometry")) : a(v, T("not supported by this reader"));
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
    l.push(T`IGES file from ${(n.system || n.preprocessor || "an unnamed system").trim()}: ${t.entities.length} entities, units ${u}${f !== 1 ? T` (× ${Er(f)} to millimetres${n.modelScale !== 1 ? T`, model scale ${Er(n.modelScale)}` : ""})` : ""}.`);
    const h = this.tolerance([...s.flatMap((v) => [...v.faces, ...v.voids.flat()]), ...r]), d = { vertices: [], edges: [], bodies: [] }, m = [], p = this.fileName.replace(/\.(igs|iges)$/i, "") || "IGES body";
    let b = 0;
    const g = (v, A, S, I) => {
      if (b += A.faces.length + S.reduce((N, _) => N + _.faces.length, 0), b > _i)
        throw new J(T`The IGES file's solids have more than ${_i} faces.`, "unsupported");
      if (m.length >= Ho)
        throw new J(T`The IGES file holds more than ${Ho} solids; at most ${Ho} can be imported at once.`, "unsupported");
      d.bodies.push({ name: v, shell: A, voids: S }), m.push({ name: v, color: I, faces: A.faces.length });
    }, y = (v, A) => {
      const S = ki(v), I = ki(A);
      if (S === null || I === null || Math.abs(S - I) > 1e-7 * Math.max(S, 1) || oc(v) * oc(A) <= 0)
        return null;
      const N = 1 / (S * S), _ = v.m, C = [_[0] * N, _[3] * N, _[6] * N, _[1] * N, _[4] * N, _[7] * N, _[2] * N, _[5] * N, _[8] * N], P = [-(C[0] * v.t[0] + C[1] * v.t[1] + C[2] * v.t[2]), -(C[3] * v.t[0] + C[4] * v.t[1] + C[5] * v.t[2]), -(C[6] * v.t[0] + C[7] * v.t[1] + C[8] * v.t[2])], k = ui(A, { m: C, t: P }), F = ki(k);
      return F !== null && Math.abs(F - 1) <= 1e-6 && oc(k) > 0 ? k : null;
    }, w = /* @__PURE__ */ new Map(), M = [];
    for (const v of s) {
      const A = v.subfig ? w.get(v.subfig.key) : void 0, S = A && v.subfig ? y(A.affine, v.subfig.affine) : null;
      if (A && S) {
        if (m.length >= Ho)
          throw new J(T`The IGES file holds more than ${Ho} solids; at most ${Ho} can be imported at once.`, "unsupported");
        m.push({ name: v.name, color: this.color(v.color), faces: v.faces.length, copyOf: { source: A.bodyIndex, affine: S } });
        continue;
      }
      const I = m.length, N = new Ku(h, d), _ = N.shell(v.faces, "solid", se(v.source)), C = v.voids.map((P) => N.shell(P, "solid", se(v.source)));
      g(v.name, _, C, this.color(v.color)), v.subfig && !w.has(v.subfig.key) && w.set(v.subfig.key, { bodyIndex: I, affine: v.subfig.affine }), M.push(T`${v.faces.length} faces from ${se(v.source)}`);
    }
    if (r.length) {
      const v = new Ku(h, d), A = v.groups(r), S = A.filter((I) => !I.closed);
      if (S.length) {
        const I = S.flatMap((_) => _.faces), N = I.slice(0, 6).map((_) => se(_.source)).join("; ");
        throw new J(T`${I.length} of the file's ${r.length} surfaces do not close into a solid (${S.reduce((_, C) => _ + C.openEdges, 0)} open edges; ${N}${I.length > 6 ? " …" : ""}). The exact kernel imports closed solids only, so nothing was imported.`, "unsupported");
      }
      for (const I of A) {
        const N = v.shell(I.faces, "pool", se(I.faces[0].source)), _ = new Set(I.faces.map((C) => C.color));
        g("", N, [], _.size === 1 ? this.color(I.faces[0].color) : null), M.push(T`${I.faces.length} surfaces stitched into a closed shell (${[...new Set(I.faces.map((C) => C.source.type))].sort().map((C) => `${C}`).join(", ")})`);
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
      l.push(T`Not imported: ${v.des.length} × entity ${v.type} (${Bm(v.type)}), ${v.reason}: directory entries ${A}.`);
    }
    l.push(...this.notes);
    const E = Lw(d, this.fileName);
    if (E.length > Hu)
      throw new J(T`The IGES file's solids are larger than ${Hu / 1048576} MiB as STEP.`, "unsupported");
    return { step: E, bodies: m, report: l };
  }
  /** Independent entities not referenced by another entity's structure. */
  roots() {
    const t = /* @__PURE__ */ new Set(), n = (s, r) => {
      const i = this.params(s);
      for (const a of r) {
        const c = vr(i[a]?.text ?? "");
        Number.isInteger(c) && c && t.add(Math.abs(c));
      }
    }, o = (s, r, i = 1) => Array.from({ length: Math.max(0, r) }, (a, c) => s + c * i);
    for (const s of this.file.entities) {
      const r = (i) => {
        const a = vr(this.params(s)[i]?.text ?? "");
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
      return Gw[t] ?? null;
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
          for (const l of [Bt(c, 0), Bt(c, 0.5)])
            for (let u = 0; u < 3; u++)
              n[u] = Math.min(n[u], l[u]), o[u] = Math.max(o[u], l[u]);
    const s = Number.isFinite(n[0]) ? je(n, o) : 1, r = this.file.global.resolution * this.file.global.unitMm / this.file.global.modelScale;
    return Math.min(Math.max(r, 1e-6 * s, 1e-9), 1e-3 * s || 1e-3);
  }
}
class Ku {
  constructor(t, n) {
    Me(this, "tol");
    Me(this, "model");
    Me(this, "grid", /* @__PURE__ */ new Map());
    Me(this, "edgeIndex", /* @__PURE__ */ new Map());
    this.tol = t, this.model = n;
  }
  vertex(t) {
    const n = this.tol * 4, o = (f, h, d) => `${f},${h},${d}`, s = Math.floor(t[0] / n), r = Math.floor(t[1] / n), i = Math.floor(t[2] / n);
    let a = -1, c = 1 / 0;
    for (let f = -1; f <= 1; f++)
      for (let h = -1; h <= 1; h++)
        for (let d = -1; d <= 1; d++)
          for (const m of this.grid.get(o(s + f, r + h, i + d)) ?? []) {
            const p = je(this.model.vertices[m].point, t);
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
      let s = o.segs.map((i) => ({ seg: i, from: this.vertex(Bt(i, 0)), to: this.vertex(Bt(i, 1)) }));
      if (s = s.filter((i) => !(i.from === i.to && je(Bt(i.seg, 0.5), this.model.vertices[i.from].point) <= this.tol && je(Bt(i.seg, 0.25), this.model.vertices[i.from].point) <= this.tol)), !s.length)
        throw new J(T`${n}: a face boundary has no length.`, "unsupported");
      const r = (i) => ({ seg: ol(i.seg), from: i.to, to: i.from });
      s.length > 1 && s[0].to !== s[1].from && s[0].to !== s[1].to && (s[0].from === s[1].from || s[0].from === s[1].to) && (s[0] = r(s[0]));
      for (let i = 1; i < s.length; i++) {
        if (s[i].from === s[i - 1].to)
          continue;
        if (s[i].to === s[i - 1].to) {
          s[i] = r(s[i]);
          continue;
        }
        const a = Math.min(je(this.model.vertices[s[i].from].point, this.model.vertices[s[i - 1].to].point), je(this.model.vertices[s[i].to].point, this.model.vertices[s[i - 1].to].point));
        throw new J(T`${n}: a face boundary is not connected (a gap of ${Er(a)} mm).`, "unsupported");
      }
      if (s[s.length - 1].to !== s[0].from) {
        const i = je(this.model.vertices[s[s.length - 1].to].point, this.model.vertices[s[0].from].point);
        throw new J(T`${n}: a face boundary does not close (a gap of ${Er(i)} mm).`, "unsupported");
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
    const n = Math.max(10 * this.tol, 1e-9), o = (s, r) => Oi(r.seg.curve, Bt(s.seg, 0.5)) <= n && Oi(s.seg.curve, Bt(r.seg, 0.5)) <= n;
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
        const d = f.seg.curve, [m, p] = Gt(d);
        for (const b of l) {
          if (b === f.from || b === f.to)
            continue;
          const g = this.model.vertices[b].point, y = Ci(d, g);
          if (je(He(d, y), g) > this.tol || je(He(d, m), g) <= this.tol || je(He(d, p), g) <= this.tol)
            continue;
          const w = { curve: Wu(d, m, y), reversed: f.seg.reversed }, M = { curve: Wu(d, y, p), reversed: f.seg.reversed }, x = f.seg.reversed ? [{ seg: M, from: f.from, to: b }, { seg: w, from: b, to: f.to }] : [{ seg: w, from: f.from, to: b }, { seg: M, from: b, to: f.to }];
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
    const n = t.from < t.to ? `${t.from}-${t.to}` : `${t.to}-${t.from}`, o = Bt(t.seg, 0.5), s = Math.max(10 * this.tol, 1e-9);
    for (const a of this.edgeIndex.get(n) ?? []) {
      const c = this.model.edges[a];
      if (Oi(c.curve, o) > s || Kw(t.seg, He(c.curve, Hw(c.curve))) > s)
        continue;
      if (c.start !== c.end)
        return { edge: a, sense: t.from === c.start };
      const l = Ci(c.curve, Bt(t.seg, 0.25)), u = Ci(c.curve, Bt(t.seg, 0.75));
      return { edge: a, sense: l < u };
    }
    const r = t.seg.reversed ? sl(t.seg.curve) : t.seg.curve, i = this.model.edges.length;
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
          const E = zm($.seg.curve);
          for (let v = 0; v < E - 1; v++)
            M.push(Bt($.seg, v / (E - 1)));
        }
        const x = Dw(m.surface, M, this.tol);
        if (x.gap > Math.max(100 * this.tol, 1e-6))
          throw new J(T`${se(m.source)}: its boundary lies up to ${Er(x.gap)} mm off its surface.`, "unsupported");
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
          const $ = Pa(m.surface), E = Xw(m.surface, w.along, $), v = w.along === "u" ? E : -E;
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
function Xw(e, t, n) {
  const o = t === "u" ? n.v : n.u, s = (r) => {
    const i = [0, 0.25, 0.5, 0.75].map((a) => t === "u" ? qt(e, n.u[0] + a * (n.u[1] - n.u[0]), r) : qt(e, r, n.v[0] + a * (n.v[1] - n.v[0])));
    return Math.max(...i.map((a) => je(a, i[0])));
  };
  return s(o[1]) < s(o[0]) ? 1 : -1;
}
function Wu(e, t, n) {
  return e.kind === "line" ? { kind: "line", p: He(e, t), q: He(e, n) } : e.kind === "circle" ? { ...e, a0: t, a1: n } : { ...e, t0: t, t1: n };
}
function Hw(e) {
  const [t, n] = Gt(e);
  return (t + n) / 2;
}
function Ci(e, t) {
  const [n, o] = Gt(e), s = Math.max(32, 2 * zm(e));
  let r = n, i = 1 / 0;
  for (let l = 0; l <= s; l++) {
    const u = n + (o - n) * l / s, f = je(He(e, u), t);
    f < i && (i = f, r = u);
  }
  let a = Math.max(n, r - (o - n) / s), c = Math.min(o, r + (o - n) / s);
  for (let l = 0; l < 60; l++) {
    const u = a + (c - a) * 0.382, f = a + (c - a) * 0.618;
    je(He(e, u), t) < je(He(e, f), t) ? c = f : a = u;
  }
  return (a + c) / 2;
}
const Oi = (e, t) => je(He(e, Ci(e, t)), t), Kw = (e, t) => Oi(e.curve, t);
function sl(e) {
  if (e.kind === "line")
    return { kind: "line", p: e.q, q: e.p };
  if (e.kind === "circle") {
    const r = Ie(e.n, -1), i = Ze(e.n, e.x), a = Re(Ie(e.x, Math.cos(e.a1)), Ie(i, Math.sin(e.a1)));
    return { kind: "circle", c: e.c, n: r, x: We(a), r: e.r, a0: 0, a1: e.a1 - e.a0 };
  }
  const [t, n] = [e.t0, e.t1], o = e.knots.length, s = e.knots.map((r, i) => -e.knots[o - 1 - i]);
  return { kind: "nurbs", degree: e.degree, knots: s, poles: [...e.poles].reverse(), weights: e.weights ? [...e.weights].reverse() : null, t0: -n, t1: -t };
}
function qu(e) {
  const t = e.knots[e.degree], n = e.knots[e.poles.length];
  return Math.abs(e.t0 - t) > 1e-9 * (Math.abs(t) + 1) || Math.abs(e.t1 - n) > 1e-9 * (Math.abs(n) + 1) ? e : { ...e, knots: e.knots.map((o) => (o - t) / (n - t)), t0: 0, t1: 1 };
}
function Ww(e, t, n) {
  const o = Math.cos(n), s = Math.sin(n), [r, i, a] = t, c = 1 - o, l = [o + r * r * c, r * i * c - a * s, r * a * c + i * s, i * r * c + a * s, o + i * i * c, i * a * c - r * s, a * r * c - i * s, a * i * c + r * s, o + a * a * c];
  return { m: l, t: Ce(e, Po({ m: l }, e)) };
}
const qw = (e) => Math.cbrt(Math.abs(e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6])));
function jm(e, t, n) {
  const o = We(Ze(t, n));
  return { kind: "plane", o: e, n: o, x: We(t) };
}
function Yw(e, t, n) {
  const o = (s) => Re(e, Ie(t, Oe(Ce(s, e), t)));
  if (n.kind === "line") {
    const s = Ce(n.q, n.p), r = Pe(s), i = We(s), a = Ce(n.p, o(n.p)), c = Math.abs(Oe(Ze(t, a), i)) <= 1e-12 * Math.max(1, Pe(a)) * r / r, l = Oe(i, t);
    if (c && Math.abs(Math.abs(l) - 1) < 1e-12 && Pe(a) > 0)
      return { kind: "cylinder", o: o(n.p), z: t, x: We(a), r: Pe(a) };
    if (c && Math.abs(l) < 1e-12) {
      const u = o(n.p), f = Pe(a) > Pe(Ce(n.q, o(n.q))) ? We(a) : We(Ce(n.q, o(n.q)));
      return { kind: "plane", o: u, n: t, x: Pe(f) > 0 ? f : $r(t) };
    }
    if (c) {
      const u = Pe(a), f = Pe(Ce(n.q, o(n.q))), h = u >= f ? n.p : n.q, d = u >= f ? n.q : n.p, m = Math.max(u, f);
      if (m > 0) {
        const p = We(Ce(o(h), o(d))), b = Pe(p) > 0 ? p : t, g = Math.atan2(Math.abs(u - f), Math.abs(Oe(Ce(h, d), t)));
        if (g > 1e-12 && g < Math.PI / 2 - 1e-12)
          return { kind: "cone", o: o(h), z: b, x: We(Ce(h, o(h))), r: m, semiAngle: g };
      }
    }
  }
  if (n.kind === "circle") {
    const s = Math.abs(Oe(n.n, t)) < 1e-12, r = Ce(n.c, o(n.c)), i = s && Math.abs(Oe(Ce(n.c, e), n.n)) <= 1e-9 * Math.max(1, n.r);
    if (i && Pe(r) <= 1e-9 * Math.max(1, n.r))
      return { kind: "sphere", o: n.c, z: t, x: $r(t), r: n.r };
    if (i && Pe(r) > n.r)
      return { kind: "torus", o: o(n.c), z: t, x: We(r), major: Pe(r), minor: n.r };
  }
  return { kind: "revolution", p: e, d: t, curve: n };
}
function Zw(e, t) {
  if (e.kind === "line") {
    const n = Ce(e.q, e.p);
    if (Pe(Ze(n, t)) > 0)
      return jm(e.p, n, t);
  }
  if (e.kind === "circle" && Pe(Ze(e.n, We(t))) < 1e-12) {
    const n = We(t);
    return { kind: "cylinder", o: e.c, z: n, x: e.x, r: e.r };
  }
  return { kind: "extrusion", curve: e, d: t };
}
const Yu = (e) => {
  const t = e.label.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return t && e.subscript ? `${t} ${e.subscript}` : t;
}, Er = (e) => Number(e.toPrecision(6)).toString(), rl = (e) => /\.(igs|iges)$/i.test(e);
function Jw(e, t) {
  if (!(e instanceof B))
    return e;
  const n = e.message;
  let o, s;
  const r = (i) => t[Number(i) - 1] ?? i;
  return (o = /^The STEP file's body (\d+)[^]*is an open surface/.exec(n)) ? s = T`The IGES file's solid ${r(o[1])} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (o = /^The STEP file's body (\d+)[^]*is not a valid closed solid/.exec(n)) ? s = T`The IGES file's solid ${r(o[1])} is not a valid closed solid, even after repair, so nothing was imported.` : s = T`The exact kernel could not build the IGES file's solids, so nothing was imported: ${n}`, new B(e.code, s, { cause: e });
}
function Gm(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The IGES file is empty."));
  o?.({ phase: "read", done: 0, total: 1 });
  let s;
  try {
    s = Um(t, n);
  } catch (u) {
    throw u instanceof J ? new B(u.code, u.message, { cause: u }) : u;
  }
  const r = s.bodies.filter((u) => !u.copyOf).map((u) => u.name);
  let i;
  try {
    i = e.importStepBodies(s.step, { maxBodies: Gr });
  } catch (u) {
    throw Jw(u, r);
  }
  if (i.bodies.length !== r.length)
    throw new B("kernel-failure", T`The exact kernel built ${i.bodies.length} solids from the IGES file's ${r.length}, so nothing was imported.`);
  const a = s.bodies.length;
  let c = 0;
  const l = s.bodies.map((u, f) => {
    if (o?.({ phase: "body", done: f, total: a }), u.copyOf) {
      const { source: p, affine: b } = u.copyOf, g = b.m;
      return { name: u.name, occurrence: null, color: u.color, copyOf: { source: p, transform: { position: [b.t[0], b.t[1], b.t[2]], rotation: ba([g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8]]), scale: [1, 1, 1] } } };
    }
    const { solid: h } = i.bodies[c++], d = e.volume(h), m = e.area(h);
    if (!(d > 0) || !(m > 0))
      throw new B("kernel-failure", T`The IGES file's solid ${u.name} reads inside out (volume ${d}, area ${m}), so nothing was imported.`);
    return { name: u.name, occurrence: null, color: u.color, body: tn(e, h, u.name) };
  });
  return o?.({ phase: "body", done: a, total: a }), { bodies: l, notes: i.notes, report: [...s.report] };
}
const Zu = 1e-6, Ju = 1e-4, Qw = 1e-7, ex = 1e-6;
function mn(e, t, n) {
  const o = e.volume(t), s = e.volume(n), r = e.bbox(t), i = e.bbox(n), a = Math.abs(o - s) / Math.max(Math.abs(s), 1e-12);
  let c = 0;
  for (let h = 0; h < 3; h++)
    c = Math.max(c, Math.abs(r.min[h] - i.min[h]), Math.abs(r.max[h] - i.max[h]));
  const l = Math.max(...[0, 1, 2].map((h) => i.max[h] - i.min[h]));
  if (a > Zu * 100 || c > Ju * 100 + l * 1e-3)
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
  return { volume: a, box: c, mismatch: f, same: a <= Zu && c <= Ju + l * Qw && f <= ex * Math.max(s, 1e-9) };
}
function Fe(e) {
  const t = e instanceof Error ? e.message : String(e);
  return /\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed|cancel/i.test(t) || typeof WebAssembly < "u" && e instanceof WebAssembly.RuntimeError ? !0 : e instanceof B ? e.code !== "unsupported" && e.code !== "invalid-input" && e.code !== "kernel-failure" : !(e instanceof Error);
}
const Qu = 1e-5, eh = 1e-4, th = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12);
function Vm(e, t, n) {
  try {
    return e.scope(() => Lr(e, t, n)), t;
  } catch (o) {
    if (!(o instanceof B && o.code === "kernel-failure" && !Fe(o)))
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
      if (!(r > 0) || th(r, c.volume) > Qu || th(i, c.area) > Qu || [0, 1, 2].some((u) => Math.abs(a.min[u] - c.min[u]) > eh || Math.abs(a.max[u] - c.max[u]) > eh))
        return null;
      const l = { ...t, measures: { volume: r, area: i, min: [a.min[0], a.min[1], a.min[2]], max: [a.max[0], a.max[1], a.max[2]] } };
      return Lr(e, l, n), l;
    });
  } catch (o) {
    if (o instanceof B && !Fe(o))
      return null;
    throw o;
  }
}
const tx = "#ccccd0", nx = (e) => {
  const [t, n, o, s] = e;
  return [1 - 2 * (n * n + o * o), 2 * (t * n - o * s), 2 * (t * o + n * s), 2 * (t * n + o * s), 1 - 2 * (t * t + o * o), 2 * (n * o - t * s), 2 * (t * o - n * s), 2 * (n * o + t * s), 1 - 2 * (t * t + n * n)];
}, hs = (e) => ({ position: [...e.position], rotation: ba(nx(e.rotation)), scale: [1, 1, 1] }), ft = (e) => String(Number(e.toPrecision(6)) + 0), nh = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "FreeCAD body";
function ox(e, t) {
  if (typeof e.importBrepBodies != "function")
    throw new B("unsupported", T("This exact kernel cannot read FreeCAD shapes (.brep); it needs @crispcad/exact-kernel 0.1.16 or later."));
  return t.byteLength ? e.importBrepBodies(t, { maxBodies: Gr }) : { bodies: [], sheets: 0, notes: [] };
}
const ht = (e, ...t) => ({ constant: e, terms: t.filter(([n]) => n !== 0).map(([n, o]) => ({ factor: n, scalar: o })) }), Gn = (e) => e.constant + e.terms.reduce((t, { factor: n, scalar: o }) => t + n * o.value, 0), sx = (e) => e.terms.some((t) => t.scalar.expression !== void 0);
function cc(e) {
  if (!sx(e))
    return;
  const t = e.terms.map(({ factor: n, scalar: o }) => {
    const s = o.expression ?? `${ft(o.value)} mm`, r = /^[A-Za-z_][A-Za-z0-9_]*$/.test(s) ? s : `(${s})`;
    return n === 1 ? r : `${ft(n)} * ${r}`;
  });
  return Math.abs(e.constant) > 1e-12 && t.push(`${ft(e.constant)} mm`), t.join(" + ").replace(/\+ -/g, "- ");
}
const rx = (e, t) => ({ constant: e.constant - t.constant, terms: [...e.terms, ...t.terms.map((n) => ({ factor: -n.factor, scalar: n.scalar }))] });
function ix(e, t) {
  const n = e.length, o = e.length2, s = e.kind === "pocket", r = [], i = (p, b, g) => {
    Gn(b) - Gn(p) > 1e-9 && !r.some((y) => Math.abs(Gn(y.from) - Gn(p)) < 1e-9 && Math.abs(Gn(y.to) - Gn(b)) < 1e-9) && r.push({ from: p, to: b, label: g });
  }, a = (s ? -1 : 1) * (e.reversed ? -1 : 1), c = e.type.toLowerCase(), l = c === "1" && s || /through/.test(c), u = c === "4" || /two/.test(c);
  if (l)
    return e.midplane && i(ht(-t), ht(t), T("through all, both ways")), i(a > 0 ? ht(0) : ht(-t), a > 0 ? ht(t) : ht(0), T("through all")), i(ht(-t), ht(t), T("through all, both ways")), r;
  if (!(c === "0" || c === "length" || u))
    return r;
  const f = (p) => p > 0 ? { from: ht(0), to: ht(0, [1, n]) } : { from: ht(0, [-1, n]), to: ht(0) }, h = { from: ht(0, [-0.5, n]), to: ht(0, [0.5, n]) };
  u && i(a > 0 ? ht(0, [-1, o]) : ht(0, [-1, n]), a > 0 ? ht(0, [1, n]) : ht(0, [1, o]), T("two lengths")), e.midplane && i(h.from, h.to, T("symmetric"));
  const d = f(a);
  i(d.from, d.to, T("one way")), i(h.from, h.to, T("symmetric"));
  const m = f(-a);
  return i(m.from, m.to, T("the other way")), r.slice(0, 4);
}
function ax(e) {
  const t = (n) => n.kind === "circle" ? { kind: "circle", id: ye(), center: [n.center[0], n.center[1]], radius: n.radius, segments: 64 } : { kind: "outline", id: ye(), points: n.points.map((o) => [o[0], o[1]]), bulges: [...n.bulges] };
  return e.length === 1 ? t(e[0]) : { kind: "region", id: ye(), loops: e.map(t) };
}
function cx(e, t, n) {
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
function Xm(e, t, n, o, s = {}) {
  const r = e;
  let i;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    i = $1(t, s.limits ?? E1);
  } catch (S) {
    throw S instanceof S1 ? new B("invalid-input", S.message, { cause: S }) : S;
  }
  const a = i0(i), c = xl(t), l = { format: "brickwright-cad", version: vl, units: "mm", id: ye(), title: n.replace(/\.fcstd$/i, ""), nodes: {}, roots: [] }, u = [], f = [], h = [], d = [...a.leftOut], m = [], p = /* @__PURE__ */ new Map(), b = [], g = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), w = (S) => {
    if (!S)
      return T("the file holds no shape for it");
    const I = y.get(S);
    if (I)
      return I;
    const N = i.file(S);
    if (!N)
      return T`the file lacks its shape ${S}`;
    try {
      const _ = ox(r, N);
      return y.set(S, _), _;
    } catch (_) {
      if (Fe(_) || !(_ instanceof B))
        throw _;
      return _.message.replace(/^The \.brep file/, T("its stored shape"));
    }
  };
  a.parameters.length && (l.parametric = { version: 1, parameters: Object.fromEntries(a.parameters.map((S) => [S.name, { expression: S.unit === "scalar" ? ft(S.value) : `${ft(S.value)} ${S.unit}`, unit: S.unit }])), bindings: [] });
  const M = a.bodies.length;
  a.bodies.forEach((S, I) => {
    s.progress?.({ phase: "body", done: I, total: M });
    const N = nh(S.name), _ = S.color ?? tx, C = hs(kn(S.placement, S.bodyPlacement));
    let P = [], k = gn;
    const F = S.steps?.length ? ux(r, S, N, _, o, w, (O) => i.file(O), f, l) : void 0;
    if (F?.current) {
      Object.assign(l.nodes, F.nodes), l.sketches = { ...l.sketches ?? {}, ...F.sketches }, F.bindings.length && (l.parametric ?? (l.parametric = { version: 1, parameters: {}, bindings: [] }), l.parametric.bindings.push(...F.bindings)), h.push(...F.features);
      const O = l.nodes[F.current];
      l.nodes[F.current] = { ...O, name: N, color: _, transform: C }, P = [F.current], F.unbound.length && u.push(T`${N}: these FreeCAD expressions could not be written as CrispCAD parameters and were imported as their values: ${[...new Set(F.unbound)].slice(0, 6).join("; ")}.`);
      for (const R of F.fixedAttachments ?? [])
        u.push(T`${N} › ${R.feature}: its sketch is attached to ${R.attachedTo} and stays where FreeCAD placed it.`);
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
        const D = fx(e, S, N, _, O.bodies[0].solid, o, l, f);
        if (D) {
          Object.assign(l.nodes, D.nodes), P.push(D.root.id);
          const z = S.primitive;
          k = z.kind === "box" ? { position: [z.size[0] / 2, z.size[1] / 2, z.size[2] / 2], rotation: [0, 0, 0, 1] } : z.kind === "cylinder" ? { position: [0, 0, z.height / 2], rotation: [0, 0, 0, 1] } : gn;
        }
      }
      const R = hs(S.placement);
      if (!P.length)
        try {
          k = J1(S.ownPlacement), O.bodies.forEach(({ solid: D }, z) => {
            const L = O.bodies.length > 1 ? `${N} ${z + 1}` : N, U = ye(), j = tn(e, D, L), X = Vm(e, j, L);
            if (!X) {
              l.nodes[U] = { id: U, name: L, color: _, transform: { ...R }, kind: "mesh", positions: [...j.display.positions], indices: [...j.display.indices] }, b.push(L), P.push(U);
              return;
            }
            l.nodes[U] = { id: U, name: L, color: _, transform: { ...R }, kind: "exact-body", bodyVersion: 1, ...X, origin: { file: n.split(/[\\/]/).pop().slice(-255), sha256: c, bytes: t.byteLength, body: I + 1, bodies: Math.max(M, I + 1) } }, P.push(U);
          });
        } catch (D) {
          if (D instanceof B && (D.code === "unsupported" || D.code === "invalid-input")) {
            d.push({ label: S.name, type: S.object.type, reason: D.message });
            for (const z of P)
              delete l.nodes[z];
            return;
          }
          throw D;
        }
      O.sheets && u.push(T`${N}: ${O.sheets} open surfaces of its shape are not imported (only closed solids are).`);
    }
    if (S.faceColors && S.faceColorCount && S.faceColorCount > 1) {
      const O = P.length === 1 && lx(e, S, _, w(S.shape), l, P[0], o);
      u.push(O ? T`${N}: kept the FreeCAD colours of single faces (${O}).` : T`${N}: has ${S.faceColorCount} face colours that could not be matched to its faces; it has one colour (the first is used).`);
    }
    if (P.length === 1 && g.set(S.object.name, { rootId: P[0], color: _, ownPlacement: S.ownPlacement, localBase: k }), l.roots.push(...P), S.hidden && m.push(...P), S.groups.length) {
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
    if (x >= lf) {
      d.push({ label: S.name, type: S.object.type, reason: T`At most ${lf} linked instances` });
      continue;
    }
    const N = ye(), _ = S.linkTransform ? kn(S.placement, kn(S.linkPlacement, I.ownPlacement)) : kn(S.placement, S.linkPlacement);
    if (l.nodes[N] = { id: N, name: nh(S.name), color: S.color ?? I.color, transform: hs(kn(_, I.localBase)), kind: "instance", instanceVersion: 1, source: I.rootId }, l.roots.push(N), x++, S.hidden && m.push(N), S.groups.length) {
      const C = S.groups.join("\0");
      p.set(C, [...p.get(C) ?? [], N]);
    }
  }
  if (s.progress?.({ phase: "body", done: M, total: M }), !l.roots.length)
    throw new B("unsupported", a.leftOut.length || d.length ? T`The FreeCAD file holds nothing CrispCAD can import as a solid: ${d.slice(0, 4).map((S) => `${S.label} (${S.reason})`).join("; ")}.` : T("The FreeCAD file holds no solid."));
  if (p.size || m.length) {
    const S = [], I = /* @__PURE__ */ new Map();
    for (const [N, _] of p) {
      const C = N.split("\0");
      let P;
      C.forEach((k, F) => {
        const O = C.slice(0, F + 1).join("\0");
        let R = I.get(O);
        R || (R = ye(), I.set(O, R), S.push({ id: R, name: k.slice(0, 160) || T("FreeCAD part"), members: [], ...P ? { parent: P } : {} })), P = R;
      }), S.find((k) => k.id === P).members.push(..._);
    }
    l.assembly = { version: 1, ...S.length ? { groups: S } : {}, ...m.length ? { suppressed: m } : {} };
  }
  const $ = f.filter((S) => S.outcome === "replayed").length, E = f.filter((S) => S.outcome === "tool" || S.outcome === "change").length, v = f.length - $ - E;
  u.unshift(T`Read ${n} (FreeCAD ${i.programVersion || "?"}): ${l.roots.length} bodies, ${a.parameters.length} parameters.`), f.length && u.push(T`PartDesign steps: ${$} replayed as CrispCAD features and matching FreeCAD's stored shapes, ${E} added as FreeCAD's shapes for the step, ${v} taken from the stored shapes or not kept.`);
  for (const S of f) {
    const I = S.difference ? T` (volume ${S.difference.volume.toExponential(1)}, box ${ft(S.difference.box)} mm, difference ${Number.isNaN(S.difference.mismatch) ? "–" : ft(S.difference.mismatch)} mm³)` : "";
    u.push(S.outcome === "replayed" ? S.reason ? T`  ${S.body} › ${S.feature}: replayed (${S.reason})${I}.` : T`  ${S.body} › ${S.feature}: replayed${I}.` : S.outcome === "tool" ? T`  ${S.body} › ${S.feature}: FreeCAD's tool shape for this step, as an exact body, joined or cut by a CrispCAD Boolean (${S.reason ?? ""})${I}.` : S.outcome === "change" ? T`  ${S.body} › ${S.feature}: the change FreeCAD made in this step, as exact bodies joined or cut by CrispCAD Booleans (${S.reason ?? ""})${I}.` : S.outcome === "superseded" ? T`  ${S.body} › ${S.feature}: replayed, but not kept: a later step uses FreeCAD's whole shape.` : T`  ${S.body} › ${S.feature}: stored shape used: ${S.reason ?? ""}${I}.`);
  }
  for (const S of a.parameters)
    u.push(T`Parameter ${S.name} = ${ft(S.value)}${S.unit === "scalar" ? "" : " " + S.unit} (from ${S.source}).`);
  for (const S of a.notes)
    u.push(S);
  const A = /* @__PURE__ */ new Map();
  for (const S of d)
    A.set(S.reason, [...A.get(S.reason) ?? [], S.label]);
  for (const [S, I] of A)
    u.push(I.length <= 4 ? T`Not imported: ${I.join(", ")} (${S}).` : T`Not imported: ${I.length} objects (${S}): ${I.slice(0, 6).join(", ")} …`);
  return a.construction && u.push(T`${a.construction} construction objects, sketches and features inside bodies are part of the bodies above, not bodies of their own.`), b.length && u.push(T`Imported as meshes, not exact bodies (their exact shape does not read back the same once stored, so exact work on them would not be exact): ${b.slice(0, 8).join(", ")}${b.length > 8 ? " …" : ""}.`), i.hasGui || u.push(T("The file was saved without its view settings (GuiDocument.xml), so it has no colours.")), { fragment: l, report: u, steps: f, bodies: l.roots.length, features: h };
}
function lx(e, t, n, o, s, r, i) {
  if (typeof o == "string" || o.bodies.length !== 1)
    return;
  const { solid: a } = o.bodies[0], { faces: c } = e.topology(a), l = s.nodes[r];
  if (c.length !== t.faceColors.length || l.kind === "mesh")
    return;
  const { looks: u } = Vl(c, t.faceColors, n);
  let f = [];
  if (l.kind === "exact-body")
    f = u.map(([h, d]) => ({ face: hr(r, h), color: d }));
  else
    try {
      const h = [];
      for (const [m, p] of u)
        h[m] = p;
      f = [...gm(e, i.lower(U1(s, r), r, !0), a, h, (m) => Ma(t.placement.rotation, m).map((b, g) => b + t.placement.position[g])) ?? []].filter(([m]) => Hn(m)).slice(0, ur).map(([m, p]) => ({ face: m, color: p }));
    } catch (h) {
      if (Fe(h))
        throw h;
      return;
    }
  if (f.length)
    return s.nodes[r] = { ...l, looks: f }, f.length;
}
function fx(e, t, n, o, s, r, i, a) {
  const c = t.primitive, l = {}, u = (p, b) => {
    const g = ye();
    if (p.kind === "boolean") {
      const M = p.operands.map((x, $) => u(x, p.labels[$]).id);
      return l[g] = { id: g, name: b, color: o, transform: hs(p.placement), kind: "boolean", operation: p.operation, inputs: M };
    }
    const y = p.kind === "box" ? [p.size[0] / 2, p.size[1] / 2, p.size[2] / 2] : p.kind === "cylinder" ? [0, 0, p.height / 2] : [0, 0, 0], w = p.kind === "box" ? { kind: "box", size: [...p.size] } : p.kind === "cylinder" ? { kind: "cylinder", radius: p.radius, height: p.height, segments: 64 } : { kind: "sphere", radius: p.radius, segments: 64 };
    return l[g] = { id: g, name: b, color: o, transform: hs(kn(p.placement, { position: y, rotation: [0, 0, 0, 1] })), ...w };
  }, f = u(c, n), h = (p) => [...p.unbound, ...p.kind === "boolean" ? p.operands.flatMap(h) : []], d = (p, b, g) => a.push({ body: n, feature: t.object.label, type: t.object.type, outcome: p, ...b ? { reason: b } : {}, ...g ? { difference: g } : {} }), m = c.kind === "boolean" ? T("Boolean") : c.kind;
  try {
    const p = r.lower({ ...i, nodes: l, roots: [f.id], sketches: {} }, f.id, !1), b = mn(e, p, s), g = { volume: b.volume, box: b.box, mismatch: b.mismatch };
    if (!b.same) {
      d("stored", T`the ${m} differs from the stored shape`, g);
      return;
    }
    const y = h(c);
    d("replayed", y.length ? T`expressions kept as values: ${y.join("; ")}` : void 0, g);
    const w = { ...f, transform: hs(kn(t.placement, c.kind === "boolean" ? c.placement : kn(c.placement, { position: c.kind === "box" ? [c.size[0] / 2, c.size[1] / 2, c.size[2] / 2] : c.kind === "cylinder" ? [0, 0, c.height / 2] : [0, 0, 0], rotation: [0, 0, 0, 1] }))) };
    return { root: w, nodes: { ...l, [f.id]: w } };
  } catch (p) {
    if (Fe(p))
      throw p;
    d("stored", T`the kernel could not build the ${m}: ${fa(p)}`);
    return;
  }
}
function ux(e, t, n, o, s, r, i, a, c) {
  const l = t.steps, u = [], f = { nodes: {}, sketches: {}, bindings: [], features: [], unbound: [] }, h = () => ({ ...c, nodes: { ...f.nodes }, sketches: { ...f.sketches }, roots: f.current ? [f.current] : [], ...c.parametric ? { parametric: { ...c.parametric, bindings: [...c.parametric.bindings, ...f.bindings] } } : {} }), d = (M) => {
    const x = r(M);
    return typeof x == "string" ? x : x.bodies.length !== 1 ? x.bodies.length ? T`its stored shape holds ${x.bodies.length} solids` : T("its stored shape holds no solid") : x.bodies[0].solid;
  }, m = (M, x, $) => {
    const E = d(M.shape);
    if (u.push({ body: n, feature: M.object.label, type: M.object.type, outcome: "stored", reason: x, ...$ ? { difference: $ } : {} }), typeof E == "string")
      return !1;
    const v = ye(), A = tn(e, E, M.object.label), S = Vm(e, A, M.object.label);
    return S ? (f.nodes = {}, f.sketches = {}, f.bindings = [], f.features = [], f.ends = [], f.fixedAttachments = [], f.nodes[v] = { id: v, name: `${M.object.label}`, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...S }, f.current = v, !0) : (u[u.length - 1] = { ...u[u.length - 1], reason: T`${x}; its stored shape does not read back exactly, so the body is FreeCAD's result` }, !1);
  }, p = (M, x, $, E) => {
    if (!f.current && x.operation === "subtract")
      return { ok: !1, reason: E };
    const v = d(x.shape);
    if (typeof v == "string")
      return { ok: !1, reason: E };
    const A = ye(), S = { ...f.nodes };
    S[A] = { id: A, name: T`${M.object.label} (FreeCAD shape)`, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, v, M.object.label) };
    let I = A;
    if (f.current) {
      const _ = ye();
      S[_] = { id: _, name: M.object.label, color: o, transform: Qe(), kind: "boolean", operation: x.operation, inputs: [f.current, A] }, I = _;
    }
    const N = { nodes: f.nodes, current: f.current };
    try {
      Object.assign(f, { nodes: S, current: I });
      let _;
      try {
        _ = s.lower(h(), I, !1);
      } finally {
        Object.assign(f, N);
      }
      const C = mn(e, _, $), P = { volume: C.volume, box: C.box, mismatch: C.mismatch };
      return C.same ? { ok: !0, state: { ...f, nodes: S, current: I }, difference: P, reason: E } : { ok: !1, reason: E, difference: P };
    } catch (_) {
      if (Fe(_))
        throw _;
      return { ok: !1, reason: E };
    }
  }, b = (M, x, $) => {
    if (!f.current)
      return { ok: !1, reason: $ };
    let E;
    try {
      E = s.lower(h(), f.current, !1);
    } catch (P) {
      if (Fe(P))
        throw P;
      return { ok: !1, reason: $ };
    }
    const v = (P) => {
      const k = e.volume(x);
      return e.solidCount(P) ? e.components(P).filter((F) => e.volume(F) > 1e-9 * Math.max(k, 1)) : [];
    };
    let A, S;
    try {
      A = v(e.subtract(x, E)), S = v(e.subtract(E, x));
    } catch (P) {
      if (Fe(P))
        throw P;
      return { ok: !1, reason: $ };
    }
    if (!A.length && !S.length || A.length + S.length > 64)
      return { ok: !1, reason: $ };
    const I = { ...f.nodes }, N = (P, k) => {
      const F = ye();
      return I[F] = { id: F, name: k, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, P, k) }, F;
    };
    let _ = f.current;
    try {
      if (S.length) {
        const P = S.map((F, O) => N(F, T`${M.object.label}: removed ${O + 1}`)), k = ye();
        I[k] = { id: k, name: M.object.label, color: o, transform: Qe(), kind: "boolean", operation: "subtract", inputs: [_, ...P] }, _ = k;
      }
      if (A.length) {
        const P = A.map((F, O) => N(F, T`${M.object.label}: added ${O + 1}`)), k = ye();
        I[k] = { id: k, name: M.object.label, color: o, transform: Qe(), kind: "boolean", operation: "union", inputs: [_, ...P] }, _ = k;
      }
    } catch (P) {
      if (P instanceof B && !Fe(P))
        return { ok: !1, reason: $ };
      throw P;
    }
    const C = { nodes: f.nodes, current: f.current };
    try {
      Object.assign(f, { nodes: I, current: _ });
      let P;
      try {
        P = s.lower(h(), _, !1);
      } finally {
        Object.assign(f, C);
      }
      const k = mn(e, P, x), F = { volume: k.volume, box: k.box, mismatch: k.mismatch };
      return k.same ? { ok: !0, state: { ...f, nodes: I, current: _ }, difference: F, reason: $ } : { ok: !1, reason: $, difference: F };
    } catch (P) {
      if (Fe(P))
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
    M.kind === "other" ? $ = { ok: !1, reason: T`CrispCAD does not replay ${M.object.type.replace(/^PartDesign::/, "")} features yet` } : "problem" in M && M.problem ? $ = { ok: !1, reason: M.problem } : $ = M.kind === "fillet" || M.kind === "chamfer" ? dx(e, M, f, h, s, x, o, i) : hx(e, M, f, h, s, x, o);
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
const fa = (e) => e instanceof Error ? e.message : String(e);
function hx(e, t, n, o, s, r, i) {
  if ("problem" in t.loops)
    return { ok: !1, reason: t.loops.problem };
  if (t.kind === "pocket" && !n.current)
    return { ok: !1, reason: T("a pocket without a body before it") };
  const a = e.bbox(r), c = 2 * Math.hypot(a.max[0] - a.min[0], a.max[1] - a.min[1], a.max[2] - a.min[2]) + 10, l = ix(t, c);
  if (!l.length)
    return { ok: !1, reason: T`CrispCAD does not replay a ${t.kind} of type ${t.type} (up to a face or shape)` };
  const u = Ma(t.plane.rotation, [0, 0, 1]), f = [t.length, t.length2, ...t.planeOffset ? [t.planeOffset] : []].filter((w) => w.unbound).map((w) => w.unbound), h = (w, M) => w[0] * M[0] + w[1] * M[1] + w[2] * M[2], d = h(u, t.plane.position), m = t.planeOffset?.value ?? 0, p = t.attachedTo ? (n.ends ?? []).find((w) => w.feature === t.attachedTo && Math.abs(Math.abs(h(w.normal, u)) - 1) < 1e-9 && Math.abs(h(w.normal, t.plane.position) - (w.value + (h(w.normal, u) > 0 ? m : -m))) < 1e-6 * Math.max(1, Math.abs(w.value), Math.abs(m))) : void 0, b = t.planeOffset?.expression, g = [...n.fixedAttachments ?? [], ...!p && !b && t.attachedLabel ? [{ feature: t.object.label, attachedTo: t.attachedLabel }] : []];
  let y;
  for (const w of l) {
    const M = Gn(w.from), x = Gn(w.to) - M, $ = t.plane.position.map((D, z) => D + u[z] * M), E = { ...hs(t.plane), position: $ }, v = cc(rx(w.to, w.from)), A = cc(w.from), S = q1(t.loops.loops), I = {}, N = { ...n.nodes }, _ = [], C = [];
    S.forEach((D, z) => {
      const L = ye(), U = ye();
      I[L] = { version: 1, id: L, name: (t.sketch?.label ?? T("Sketch")) + (S.length > 1 ? ` ${z + 1}` : ""), plane: "XY", profile: ax(D) }, N[U] = { id: U, name: t.object.label + (S.length > 1 ? ` ${z + 1}` : ""), color: i, transform: { ...E, position: [...$] }, kind: "extrusion", featureVersion: 1, sketchId: L, distance: v ?? x, symmetric: !1 }, (A || p || b) && ["positionX", "positionY", "positionZ"].forEach((j, X) => {
        const K = [`${ft(t.plane.position[X])} mm`];
        A && Math.abs(u[X]) > 1e-12 ? K.push(`${ft(u[X])} * (${A})`) : Math.abs(u[X] * M) > 1e-12 && K.push(`${ft(u[X] * M)} mm`), p && Math.abs(p.normal[X]) > 1e-12 && K.push(`${ft(p.normal[X])} * ((${p.expression}) - ${ft(p.value)} mm)`), b && Math.abs(u[X]) > 1e-12 && K.push(`${ft(u[X])} * ((${b}) - ${ft(m)} mm)`), K.length > 1 && _.push({ nodeId: U, property: j, expression: K.join(" + ") });
      }), C.push(U);
    });
    let P = C[0];
    if (n.current || C.length > 1) {
      const D = ye();
      N[D] = { id: D, name: t.object.label, color: i, transform: Qe(), kind: "boolean", operation: t.kind === "pad" || !n.current ? "union" : "subtract", inputs: n.current ? [n.current, ...C] : C }, P = D;
    }
    const k = p ? `(${p.expression})${h(p.normal, u) < 0 ? " * -1" : ""}` : void 0, F = k && b ? `(${k}) + (${b})` : k ?? (b ? `${ft(d - m)} mm + (${b})` : void 0), O = [...n.ends ?? []];
    for (const D of [w.from, w.to]) {
      const z = cc(D);
      !z && !F || O.push({ feature: t.object.name, normal: u, value: d + Gn(D), expression: `${F ?? `${ft(d)} mm`} + ${z ?? `${ft(Gn(D))} mm`}` });
    }
    const R = { ...n, nodes: N, sketches: { ...n.sketches, ...I }, bindings: [...n.bindings, ..._], current: P, unbound: [...n.unbound, ...f], ends: O, fixedAttachments: g };
    try {
      const D = { nodes: n.nodes, sketches: n.sketches, bindings: n.bindings, current: n.current };
      Object.assign(n, { nodes: R.nodes, sketches: R.sketches, bindings: R.bindings, current: R.current });
      let z;
      try {
        z = s.lower(o(), P, !1);
      } finally {
        Object.assign(n, D);
      }
      const L = mn(e, z, r), U = { volume: L.volume, box: L.box, mismatch: L.mismatch };
      if (L.same)
        return { ok: !0, state: R, difference: U };
      y = { ok: !1, reason: T`the replayed ${t.kind} differs from the stored shape (tried: ${l.map((j) => j.label).join(", ")})`, difference: y && !y.ok && y.difference && y.difference.volume < U.volume ? y.difference : U };
    } catch (D) {
      if (Fe(D))
        throw D;
      y = { ok: !1, reason: T`the kernel could not build the replayed ${t.kind}: ${fa(D)}` };
    }
  }
  return y;
}
function dx(e, t, n, o, s, r, i, a) {
  if (!n.current)
    return { ok: !1, reason: T`a ${t.kind} without a body before it` };
  if (t.kind === "chamfer" && t.chamferType !== void 0 && !/^(0|Equal distance)$/i.test(t.chamferType))
    return { ok: !1, reason: T`CrispCAD replays chamfers of equal distances only (this one: ${t.chamferType})` };
  if (!(t.size.value > 0))
    return { ok: !1, reason: T`its size is ${ft(t.size.value)} mm` };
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
      p = A1(m);
    } catch (x) {
      if (x instanceof T1)
        return { ok: !1, reason: x.message };
      throw x;
    }
    let b, g;
    try {
      b = s.lower(o(), n.current, !0), g = e.topology(b);
    } catch (x) {
      if (Fe(x))
        throw x;
      return { ok: !1, reason: T`the kernel could not build the body before it: ${fa(x)}` };
    }
    const y = e.bbox(b), w = Math.max(1, ...[0, 1, 2].map((x) => Math.max(Math.abs(y.min[x]), Math.abs(y.max[x])))), M = [];
    for (const x of t.edges) {
      const $ = /^Edge(\d+)$/.exec(x);
      if (!$)
        return { ok: !1, reason: T`it names ${x}, not an edge` };
      const E = p.edges[Number($[1]) - 1];
      if (!E)
        return { ok: !1, reason: T`${x} does not exist on the stored shape of the feature before it` };
      const v = cx(g, E, w);
      if (typeof v == "string")
        return { ok: !1, reason: v };
      const A = ya(g, v);
      if (!A.reference)
        return { ok: !1, reason: A.reason === "seam" ? T`${x} is a seam` : T`${x} lies on a face without a stable name (a rounding made before it)` };
      M.push(A.reference);
    }
    l = { references: M };
  }
  const u = ye(), f = { id: u, name: t.object.label, color: i, transform: Qe(), kind: "exact-feature", featureVersion: 1, source: n.current, operation: t.kind, size: t.size.expression ?? t.size.value, edges: l }, h = { ...n, nodes: { ...n.nodes, [u]: f }, current: u, features: [...n.features, u], unbound: [...n.unbound, ...c] }, d = { nodes: n.nodes, current: n.current };
  try {
    Object.assign(n, { nodes: h.nodes, current: u });
    let m;
    try {
      m = s.lower(o(), u, !1);
    } finally {
      Object.assign(n, d);
    }
    const p = mn(e, m, r), b = { volume: p.volume, box: p.box, mismatch: p.mismatch };
    return p.same ? { ok: !0, state: h, difference: b } : { ok: !1, reason: T`the replayed ${t.kind} differs from the stored shape`, difference: b };
  } catch (m) {
    if (Fe(m))
      throw m;
    return { ok: !1, reason: T`the kernel could not build the replayed ${t.kind}: ${fa(m)}` };
  }
}
const il = 1500, mx = 6e4, lc = 48, ot = 0.2, px = "#ccccd0", we = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], pe = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], en = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], De = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Tt = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Le = (e) => Math.hypot(e[0], e[1], e[2]), Ct = (e) => {
  const t = Le(e);
  return [e[0] / t, e[1] / t, e[2] / t];
}, he = (e) => String(Number(e.toPrecision(6)) + 0), Ks = (e) => `${he(e)} mm`, oh = (e) => Math.abs(e) < 1e-12 ? "0" : e.toExponential(1), sh = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function Hm(e) {
  const t = Ct(e);
  for (const n of t)
    if (Math.abs(n) > 1e-9)
      return n < 0 ? De(t, -1) : t;
  return t;
}
const fn = (e, t, n = 1e-6) => Le(Tt(e, t)) <= n;
function Ms(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return Ct(Tt(e, t));
}
function Zl(e, t, n, o) {
  const s = [t[0], n[0], o[0], t[1], n[1], o[1], t[2], n[2], o[2]];
  return { position: [...e], rotation: ba(s), scale: [1, 1, 1] };
}
function lo(e, t, n, o, s, r) {
  const i = [[o[0], s[0], r[0]], [o[1], s[1], r[1]], [o[2], s[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.acos(Math.max(-1, Math.min(1, (a - 1) / 2)));
  let l = t;
  if (c > 1e-12) {
    let u = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]];
    if (Le(u) < 1e-9) {
      const f = [[i[0][0] + 1, i[0][1], i[0][2]], [i[1][0], i[1][1] + 1, i[1][2]], [i[2][0], i[2][1], i[2][2] + 1]], h = [0, 1, 2].map((d) => [f[0][d], f[1][d], f[2][d]]);
      u = h.reduce((d, m) => Le(m) > Le(d) ? m : d, h[0]);
    }
    l = e.rotate(t, Ct(u), c * 180 / Math.PI, [0, 0, 0]);
  }
  return Le(n) > 0 ? e.translate(l, n) : l;
}
function qs(e) {
  if (e.curve === "line")
    return e.points.length >= 2;
  if (e.curve !== "bspline" || e.points.length < 2)
    return !1;
  const t = e.points[0], n = e.points[e.points.length - 1], o = pe(n, t), s = Le(o);
  if (s < 1e-12)
    return !1;
  const r = De(o, 1 / s);
  return e.points.every((i) => Le(Fn(i, t, r)) <= 1e-7 * Math.max(1, s));
}
function io(e, t) {
  const n = e.topology(t), o = n.faces.map(() => []);
  for (const i of n.edges)
    for (const a of i.faces)
      o[a]?.push(i.index);
  const s = e.bbox(t), r = Math.max(1, ...[0, 1, 2].map((i) => s.max[i] - s.min[i]));
  return { topology: n, faceEdges: o, span: r, tol: 1e-6 * r + 1e-7 };
}
const al = (e, t) => e.faceEdges[t].flatMap((n) => e.topology.edges[n].points);
function ua(e, t, n, o) {
  let s = 1 / 0, r = -1 / 0;
  for (const i of al(e, t)) {
    const a = we(pe(i, n), o);
    s = Math.min(s, a), r = Math.max(r, a);
  }
  return [s, r];
}
const Fn = (e, t, n) => {
  const o = pe(e, t);
  return pe(o, De(n, we(o, n)));
};
function Km(e) {
  if (!e.axis)
    return !1;
  const t = e.axis.origin, n = Ct(e.axis.direction);
  return we(e.normal, Fn(e.point, t, n)) < 0;
}
function gx(e, t, n) {
  const o = Ms(n), s = Tt(n, o), r = e.map((a) => {
    const c = Fn(a, t, n);
    return Le(c) < 1e-12 ? NaN : Math.atan2(we(c, s), we(c, o));
  }).filter((a) => !Number.isNaN(a)).sort((a, c) => a - c);
  if (r.length < 3)
    return !1;
  let i = r[0] + 2 * Math.PI - r[r.length - 1];
  for (let a = 1; a < r.length; a++)
    i = Math.max(i, r[a] - r[a - 1]);
  return i < 40 * Math.PI / 180;
}
function bx(e, t, n, o) {
  for (const s of e.faceEdges[t]) {
    const r = e.topology.edges[s];
    if (r.curve === "circle" && r.center && r.radius !== void 0 && Math.abs(we(pe(r.center, n.origin), n.dir) - o) <= e.tol * 10)
      return r.radius;
  }
}
function Wm(e) {
  const { topology: t, tol: n } = e, o = t.faces, s = [], r = (c) => {
    const l = Hm(c.axis.direction), u = c.axis.origin;
    return { dir: l, o: u, found: s.find((f) => fn(f.dir, l, 1e-6) && Le(Fn(u, f.origin, f.dir)) <= n * 100) };
  }, i = [];
  for (const c of o) {
    if (c.surface !== "cylinder" && c.surface !== "cone" || !c.axis)
      continue;
    if (c.surface === "cone" && Le(Fn(c.point, c.axis.origin, Ct(c.axis.direction))) <= n * 10) {
      i.push(c);
      continue;
    }
    if (!Km(c))
      continue;
    const { dir: l, o: u, found: f } = r(c);
    f ? f.faces.push(c.index) : s.push({ origin: pe(u, De(l, we(u, l))), dir: l, faces: [c.index] });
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
      let [m, p] = ua(e, h, c.origin, c.dir);
      if (d.surface === "cone" && p - m <= n * 10) {
        const M = m, x = bx(e, h, c, M), $ = Le(Fn(d.normal, [0, 0, 0], c.dir)), E = Math.abs(we(d.normal, c.dir));
        if (x !== void 0 && E > 1e-9) {
          const v = we(pe(d.point, c.origin), c.dir), A = M + Math.sign(v - M || 1) * x * $ / E;
          m = Math.min(M, A), p = Math.max(M, A);
        }
      }
      const b = (M) => {
        for (const E of e.faceEdges[h]) {
          const v = t.edges[E];
          if (v.curve === "circle" && v.center && v.radius !== void 0 && Math.abs(we(pe(v.center, c.origin), c.dir) - M) <= n * 10)
            return v.radius;
        }
        if (d.surface === "cylinder")
          return d.radius;
        let x = 0, $ = 0;
        for (const E of al(e, h))
          Math.abs(we(pe(E, c.origin), c.dir) - M) <= n * 10 && (x += Le(Fn(E, c.origin, c.dir)), $++);
        return $ ? x / $ : 0;
      }, g = d.surface === "cylinder" ? d.radius : b(m), y = d.surface === "cylinder" ? d.radius : b(p), w = l.find((M) => M.kind === d.surface && Math.abs(M.s0 - m) <= n * 10 && Math.abs(M.s1 - p) <= n * 10 && Math.abs(M.r0 - g) <= n * 10 && Math.abs(M.r1 - y) <= n * 10);
      w ? w.faces.push(h) : l.push({ kind: d.surface, faces: [h], s0: m, s1: p, r0: g, r1: y });
    }
    const u = l.filter((h) => gx(h.faces.flatMap((d) => al(e, d)), c.origin, c.dir));
    u.sort((h, d) => h.s0 - d.s0);
    const f = [];
    for (const h of u) {
      const d = f[f.length - 1];
      d && Math.abs(d[d.length - 1].s1 - h.s0) <= n * 10 ? d.push(h) : f.push([h]);
    }
    for (const h of f) {
      const d = h[0], m = h[h.length - 1], p = (O, R, D) => {
        if (O.kind === "cone" && D <= n * 10)
          return "tip";
        for (const z of O.faces)
          for (const L of e.faceEdges[z]) {
            const U = t.edges[L];
            if (!(U.curve !== "circle" || !U.center || Math.abs(we(pe(U.center, c.origin), c.dir) - R) > n * 10))
              for (const j of U.faces) {
                if (O.faces.includes(j))
                  continue;
                const X = o[j];
                if (X.surface === "plane" && fn(X.normal, c.dir, 1e-6) && e.faceEdges[j].every((K) => {
                  const W = t.edges[K];
                  return W.curve === "circle" && W.center && Le(Fn(W.center, c.origin, c.dir)) <= n * 10 && Math.abs(we(pe(W.center, c.origin), c.dir) - R) <= n * 10;
                }))
                  return "floor";
              }
          }
        return "open";
      }, b = p(d, d.s0, d.r0), g = p(m, m.s1, m.r1);
      if (b !== "open" && g !== "open")
        continue;
      const y = b === "open" && (g !== "open" ? !0 : d.r0 > m.r1 + n * 10), w = y ? c.dir : De(c.dir, -1), M = y ? d.s0 : m.s1, x = en(c.origin, De(c.dir, M)), E = (y ? h : [...h].reverse()).map((O) => y ? { kind: O.kind, from: O.s0 - M, to: O.s1 - M, r0: O.r0, r1: O.r1 } : { kind: O.kind, from: M - O.s1, to: M - O.s0, r0: O.r1, r1: O.r0 }), v = b === "open" && g === "open", A = m.s1 - d.s0, S = b === "tip" || g === "tip", I = [];
      let N = E;
      const _ = (O, R, D) => !!R && O.kind === "cone" && R.kind === "cylinder" && Math.abs((D === "in" ? O.r0 - O.r1 : O.r1 - O.r0) - (O.to - O.from)) <= n * 100 && Math.abs((D === "in" ? O.r1 : O.r0) - R.r0) <= n * 100 && O.to - O.from > n * 100;
      _(N[0], N[1], "in") && (I.push({ at: "mouth", size: N[0].to - N[0].from }), N = N.slice(1));
      const C = N[N.length - 1];
      v && N.length > 1 && _(C, N[N.length - 2], "out") && (I.push({ at: "end", size: C.to - C.from }), N = N.slice(0, -1));
      let P;
      if (N.length >= 2 && N[0].kind === "cone" && N[1].kind === "cylinder" && N[0].r0 > N[0].r1 + n * 10 && N[0].r1 > n * 10 && Math.abs(N[0].r1 - N[1].r0) <= n * 100 && N[0].to - N[0].from > n * 10) {
        const O = N[0], R = O.to - O.from, D = O.r0 * R / (O.r0 - O.r1);
        (v || D <= A + n * 10) && (P = { radius: O.r0, depth: R, angle: 2 * Math.atan2(O.r0 - O.r1, R) * 180 / Math.PI }, N = N.slice(1));
      }
      let k;
      if (S && N.length >= 2) {
        const O = N[N.length - 1], R = N[N.length - 2];
        if (O.kind === "cone" && R.kind === "cylinder" && O.r1 <= n * 10 && O.r0 > n * 10 && Math.abs(O.r0 - R.r0) <= n * 100 && O.to - O.from > n * 10) {
          const D = O.to - O.from;
          k = { radius: O.r0, depth: D, angle: 2 * Math.atan2(O.r0, D) * 180 / Math.PI, at: O.from }, N = N.slice(0, -1);
        }
      }
      const F = (!S || !!k) && N.length > 0 && N.every((O) => O.kind === "cylinder") && N.every((O, R) => R === 0 || O.r0 < N[R - 1].r0 - n * 10);
      a.push({ faces: h.flatMap((O) => O.faces), mouth: x, dir: w, segments: E, through: v, length: A, tip: S, plain: F, core: N, rims: I, ...P ? { countersink: P } : {}, ...k ? { drillTip: k } : {} });
    }
  }
  return a;
}
function Jl(e, t) {
  const n = Ms(t.dir), o = Tt(t.dir, n), s = t.segments.map((r) => {
    const i = r.to - r.from, a = r.kind === "cylinder" ? e.cylinder(r.r0, i) : e.cone(Math.max(r.r0, 0), Math.max(r.r1, 0), i);
    return lo(e, a, en(t.mouth, De(t.dir, (r.from + r.to) / 2)), n, o, t.dir);
  });
  return s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function qm(e) {
  return e.core.map((t, n) => ({ radius: t.r0, length: ot + (e.through && n === e.core.length - 1 ? e.length + ot : t.to) }));
}
function Ym(e, t) {
  const n = Ms(t.dir), o = Tt(t.dir, n), s = qm(t).map((r) => lo(e, e.cylinder(r.radius, r.length), en(t.mouth, De(t.dir, r.length / 2 - ot)), n, o, t.dir));
  if (t.countersink) {
    const r = t.countersink.radius / Math.tan(t.countersink.angle * Math.PI / 360);
    s.push(lo(e, e.cone(t.countersink.radius, 0, r), en(t.mouth, De(t.dir, r / 2)), n, o, t.dir)), s.push(lo(e, e.cylinder(t.countersink.radius, ot), en(t.mouth, De(t.dir, -ot / 2)), n, o, t.dir));
  }
  return t.drillTip && s.push(lo(e, e.cone(t.drillTip.radius, 0, t.drillTip.depth), en(t.mouth, De(t.dir, t.drillTip.at + t.drillTip.depth / 2)), n, o, t.dir)), s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function Ql(e, t) {
  const n = Ms(t.dir), o = Tt(t.dir, n), s = Jl(e, t), r = t.segments[0].r0, i = lo(e, e.cylinder(r, ot), en(t.mouth, De(t.dir, -ot / 2)), n, o, t.dir);
  let a = e.union(s, i);
  if (t.through) {
    const c = t.segments[t.segments.length - 1];
    a = e.union(a, lo(e, e.cylinder(c.r1, ot), en(t.mouth, De(t.dir, t.length + ot / 2)), n, o, t.dir));
  }
  return a;
}
const yx = (e) => `${e.through ? "T" : "B"}|${e.tip ? "P" : ""}|${e.segments.map((t) => `${t.kind[1]}${t.r0.toFixed(4)}/${t.r1.toFixed(4)}@${t.from.toFixed(4)}-${t.to.toFixed(4)}`).join(";")}${e.through ? `|${e.length.toFixed(4)}` : ""}`;
function rh(e, t, n) {
  const { topology: o } = e, s = e.faceEdges[t].map((a) => o.edges[a]).filter((a) => qs(a) && fn(Ct(pe(a.points[a.points.length - 1], a.points[0])), n, 1e-6)), r = /* @__PURE__ */ new Set();
  for (const a of s)
    for (const c of a.faces)
      c !== t && r.add(c);
  const i = [...r];
  if (i.length === 2 && i.every((a) => o.faces[a].surface === "plane"))
    return [i[0], i[1]];
}
function ih(e, t, n, o, s) {
  const r = Tt(t, o);
  if (Le(r) < 1e-9)
    return;
  const i = we(t, pe(e, s)), a = we(o, pe(n, s)), c = we(t, o), l = 1 - c * c, u = (i - c * a) / l, f = (a - c * i) / l;
  return en(s, en(De(t, u), De(o, f)));
}
function Mx(e, t) {
  const n = e.topology.faces[t], o = e.tol * 10;
  if (n.surface === "cylinder" && n.axis && n.radius) {
    const s = Ct(n.axis.direction), r = n.axis.origin, i = n.radius, a = rh(e, t, s);
    if (!a)
      return;
    const [c, l] = a.map((M) => e.topology.faces[M]), u = we(pe(r, c.point), c.normal), f = we(pe(r, l.point), l.normal);
    if (Math.abs(Math.abs(u) - i) > o || Math.abs(Math.abs(f) - i) > o || !fn(Tt(c.normal, l.normal), s, 1e-4) && Le(Tt(c.normal, l.normal)) > 1e-9)
      return;
    const h = ih(c.point, c.normal, l.point, l.normal, r);
    if (!h)
      return;
    const d = pe(r, De(c.normal, u)), m = pe(r, De(l.normal, f));
    if (Le(Fn(h, r, s)) < 1e-9)
      return;
    const p = en(r, De(Ct(Fn(h, r, s)), i)), [b, g] = ua(e, t, r, s), y = (M) => pe(M, De(s, we(pe(M, r), s))), w = y(h);
    return { kind: "fillet", face: t, size: i, corner: w, dir: s, s0: b, s1: g, convex: !Km(n), points: [w, y(d), y(m)], arcMiddle: y(p) };
  }
  if (n.surface === "plane") {
    const s = e.faceEdges[t].map((v) => e.topology.edges[v]).filter(qs);
    if (s.length !== 4)
      return;
    const r = [...s].sort((v, A) => A.length - v.length), i = Ct(pe(r[0].points[r[0].points.length - 1], r[0].points[0])), a = rh(e, t, i);
    if (!a)
      return;
    const [c, l] = a.map((v) => e.topology.faces[v]);
    if (fn(c.normal, n.normal, 1e-6) || fn(l.normal, n.normal, 1e-6))
      return;
    const u = r[0].points[0], f = ih(c.point, c.normal, l.point, l.normal, u);
    if (!f)
      return;
    const h = (v) => {
      const A = s.find((S) => S.faces.includes(v) && fn(Ct(pe(S.points[S.points.length - 1], S.points[0])), i, 1e-6));
      return A ? A.points[0] : void 0;
    }, d = h(a[0]), m = h(a[1]);
    if (!d || !m)
      return;
    const p = (v) => pe(v, De(i, we(pe(v, u), i))), b = p(f), g = p(d), y = p(m), w = Le(pe(g, b)), M = Le(pe(y, b)), x = we(n.normal, pe(b, g)) > 0, [$, E] = ua(e, t, u, i);
    return { kind: "chamfer", face: t, size: Math.min(w, M), ...Math.abs(w - M) > o ? { size2: Math.max(w, M) } : {}, corner: b, dir: i, s0: $, s1: E, convex: x, points: [b, g, y] };
  }
}
function ah(e, t) {
  const n = t.points[0], o = t.dir, s = we(Tt(pe(t.points[1], n), pe(t.points[2], n)), o), [r, i] = s >= 0 ? [t.points[1], t.points[2]] : [t.points[2], t.points[1]], a = Ct(pe(r, n)), c = Ct(Tt(o, a)), l = (m) => [we(pe(m, n), a), we(pe(m, n), c)], u = l(r), f = l(i), h = t.arcMiddle ? [{ kind: "line", to: u }, { kind: "arc", via: l(t.arcMiddle), to: f }, { kind: "line", to: [0, 0] }] : [{ kind: "line", to: u }, { kind: "line", to: f }, { kind: "line", to: [0, 0] }], d = e.profile.path([0, 0], h);
  return lo(e, e.extrude(d, t.s1 - t.s0), en(n, De(o, t.s0)), a, c, o);
}
const _s = (e, t, n) => Math.hypot(e[0] - t[0], e[1] - t[1]) <= n;
function ha(e) {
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
function Na(e) {
  if (e.kind === "circle")
    return e;
  let t = e.points, n = e.bulges;
  if (ha(e) < 0) {
    const s = t.length;
    t = [...t].reverse(), n = t.map((r, i) => -(e.bulges[(s - 2 - i + s) % s] ?? 0));
  }
  let o = 0;
  return t.forEach((s, r) => {
    const i = t[o];
    (s[0] < i[0] - 1e-7 || Math.abs(s[0] - i[0]) <= 1e-7 && s[1] < i[1]) && (o = r);
  }), { kind: "outline", points: [...t.slice(o), ...t.slice(0, o)], bulges: [...n.slice(o), ...n.slice(0, o)] };
}
function di(e, t, n) {
  return e.kind !== t.kind ? !1 : e.kind === "circle" && t.kind === "circle" ? _s(e.center, t.center, n) && Math.abs(e.radius - t.radius) <= n : e.kind !== "outline" || t.kind !== "outline" || e.points.length !== t.points.length ? !1 : e.points.every((o, s) => _s(o, t.points[s], n) && Math.abs((e.bulges[s] ?? 0) - (t.bulges[s] ?? 0)) <= 1e-6);
}
function Zm(e) {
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
function wx(e, t) {
  let n = !1;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
    const r = t[o], i = t[s];
    r[1] > e[1] != i[1] > e[1] && e[0] < (i[0] - r[0]) * (e[1] - r[1]) / (i[1] - r[1]) + r[0] && (n = !n);
  }
  return n;
}
function ch(e, t) {
  if (e.kind === "circle")
    return [...e.center];
  const n = Zm(Na(e));
  let o = 0, s = -1;
  for (let l = 0; l < n.length; l++) {
    const u = n[l], f = n[(l + 1) % n.length], h = Math.hypot(f[0] - u[0], f[1] - u[1]);
    h > s && (s = h, o = l);
  }
  const r = n[o], i = n[(o + 1) % n.length], a = s, c = Math.max(t * 100, Math.min(a * 0.01, 0.01));
  return [(r[0] + i[0]) / 2 - (i[1] - r[1]) / a * c, (r[1] + i[1]) / 2 + (i[0] - r[0]) / a * c];
}
const cl = (e, t) => t.kind === "circle" ? Math.hypot(e[0] - t.center[0], e[1] - t.center[1]) < t.radius : wx(e, Zm(t)), lh = (e, t) => t.some((n) => cl(e, n.outer) && !n.inner.some((o) => cl(e, o)));
function Jm(e, t, n, o, s) {
  const { topology: r } = e, i = (u) => [we(u, n), we(u, o)], a = [], c = [];
  for (const u of e.faceEdges[t]) {
    const f = r.edges[u], h = f.points;
    if (f.curve === "circle" && f.center && f.radius !== void 0) {
      if (f.closed) {
        c.push({ kind: "circle", center: i(f.center), radius: f.radius });
        continue;
      }
      const d = i(f.center), m = i(h[0]), p = i(h[h.length - 1]), b = i(h[Math.floor(h.length / 2)]), g = ($) => Math.atan2($[1] - d[1], $[0] - d[0]), y = ($) => ($ % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), w = y(g(p) - g(m)), x = y(g(b) - g(m)) < w ? w : -(2 * Math.PI - w);
      a.push({ a: m, b: p, bulge: Math.tan(x / 4) });
    } else if (qs(f))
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
    for (let m = 0; m < a.length && !_s(d, f[0], s * 100); m++) {
      let p = -1, b = !1;
      for (let y = 0; y < a.length && p < 0; y++)
        l.has(y) || (_s(a[y].a, d, s * 100) ? p = y : _s(a[y].b, d, s * 100) && (p = y, b = !0));
      if (p < 0)
        throw new Error(T("its section does not close"));
      l.add(p);
      const g = a[p];
      f.push(b ? g.b : g.a), h.push(b ? -g.bulge : g.bulge), d = b ? g.a : g.b;
    }
    if (!_s(d, f[0], s * 100))
      throw new Error(T("its section does not close"));
    c.push(Na({ kind: "outline", points: f, bulges: h }));
  }
  return c;
}
function mi(e, t, n, o, s) {
  let r;
  if (t.kind === "circle")
    r = e.profile.translate(e.profile.circle(t.radius), t.center);
  else {
    const i = Na(t), a = i.points, c = a.length, l = [];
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
  return lo(e, e.extrude(r, s), De(n.d, o), n.u, n.v, n.d);
}
function xx(e, t, n) {
  let o = t;
  const s = [];
  for (let r = 0; r < 12; r++) {
    const i = io(e, o), { topology: a, tol: c } = i, l = e.volume(o);
    let u = !1;
    for (const f of a.faces) {
      if (f.surface !== "plane" || Math.abs(we(f.normal, n)) > 1e-6)
        continue;
      const h = Ct(f.normal), d = we(f.point, h), m = /* @__PURE__ */ new Set();
      for (const v of i.faceEdges[f.index])
        for (const A of a.edges[v].faces)
          A !== f.index && m.add(A);
      if (!m.size)
        continue;
      const p = [...m];
      if (!p.every((v) => {
        const A = a.faces[v];
        return A.surface === "plane" ? Math.abs(we(A.normal, h)) < 1e-6 : A.surface === "cylinder" && A.axis ? fn(A.axis.direction, h, 1e-6) : !1;
      }))
        continue;
      const g = p.map((v) => ua(i, v, [0, 0, 0], h)), y = g.every(([v, A]) => v >= d - c * 10 && A > d + c * 10), w = !y && g.every(([v, A]) => A <= d + c * 10 && v < d - c * 10);
      if (!y && !w)
        continue;
      const { u: M, v: x } = ll(i, h);
      let $;
      try {
        $ = Jm(i, f.index, M, x, c);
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
          const S = mi(e, E, { d: h, u: M, v: x }, d, A), I = mi(e, E, { d: h, u: M, v: x }, d, A + ot), N = e.union(o, S);
          if (!mn(e, e.subtract(N, I), o).same)
            continue;
          o = N, s.push({ kind: "pocket", frame: { d: h, u: M, v: x }, loop: E, from: v, distance: A }), u = !0;
          break;
        } catch (S) {
          if (Fe(S))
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
            S = Math.min(S, we(N, h));
        if (v <= S + c * 10)
          continue;
        try {
          const I = mi(e, E, { d: h, u: M, v: x }, v, A);
          if (e.volume(I) >= 0.5 * l)
            continue;
          const N = mi(e, E, { d: h, u: M, v: x }, v, A + ot), _ = e.subtract(o, N);
          if (!mn(e, e.union(_, I), o).same)
            continue;
          o = _, s.push({ kind: "boss", frame: { d: h, u: M, v: x }, loop: E, from: v, distance: A }), u = !0;
          break;
        } catch (I) {
          if (Fe(I))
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
function fh(e, t, n, o, s, r, i) {
  const [, a] = e.splitByPlane(t, n, r), c = io(e, a), { topology: l } = c, u = [];
  for (const f of l.faces) {
    if (f.surface !== "plane" || we(f.normal, n) < 1 - 1e-9 || Math.abs(we(f.point, n) - r) > i * 10)
      continue;
    const h = Jm(c, f.index, o, s, i);
    h.length && (h.sort((d, m) => Math.abs(ha(m)) - Math.abs(ha(d))), u.push({ outer: h[0], inner: h.slice(1) }));
  }
  return u;
}
function pi(e, t, n) {
  return e.topology.faces.map((o) => n.has(o.index) ? "wall" : o.surface === "plane" ? fn(o.normal, t, 1e-7) ? "cap" : Math.abs(we(o.normal, t)) < 1e-7 ? "wall" : "blend" : (o.surface === "cylinder" || o.surface === "extrusion") && o.axis && fn(o.axis.direction, t, 1e-7) ? "wall" : o.surface === "cylinder" ? "blend" : "other");
}
function uh(e) {
  const t = [], n = (o) => {
    const s = Hm(o);
    t.some((r) => fn(r, s, 1e-7)) || t.push(s);
  };
  for (const o of e.topology.faces)
    o.surface === "plane" && n(o.normal);
  for (const o of e.topology.faces)
    o.surface === "cylinder" && o.axis && n(o.axis.direction);
  return t.slice(0, 24);
}
function gi(e, t, n) {
  const o = [];
  return e.topology.faces.forEach((s, r) => {
    if (n[r] === "cap") {
      const i = we(s.point, t);
      o.some((a) => Math.abs(a - i) <= e.tol * 10) || o.push(i);
    }
  }), o.sort((s, r) => s - r);
}
function ll(e, t) {
  const n = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], o = n.findIndex((i) => fn(i, t, 1e-9));
  if (o >= 0) {
    const i = n[(o + 1) % 3];
    return { u: i, v: Tt(t, i) };
  }
  let s;
  for (const i of e.topology.faces)
    i.surface === "plane" && Math.abs(we(i.normal, t)) < 1e-7 && (!s || i.area > s.area) && (s = i);
  const r = s ? Ct(Tt(s.normal, t)) : Ms(t);
  return { u: r, v: Tt(t, r) };
}
function Qm(e, t) {
  let n = t.slice(0, 36);
  for (let o = 2; e.used.has(n); o++)
    n = `${t.slice(0, 32)}_${o}`;
  return e.used.add(n), n;
}
function Xn(e, t, n) {
  const o = Qm(e, t);
  return e.parameters[o] = { expression: Ks(n), unit: "mm" }, o;
}
function hh(e, t, n) {
  const o = Math.abs(n - Math.round(n * 10) / 10) < 1e-3 ? Math.round(n * 10) / 10 : n, s = Qm(e, t);
  return e.parameters[s] = { expression: `${he(o)} deg`, unit: "deg" }, s;
}
function vx(e, t) {
  const n = (o) => {
    if (o.kind === "circle")
      return { kind: "circle", id: ye(), center: [o.center[0], t ? -o.center[1] : o.center[1]], radius: o.radius, segments: 64 };
    const s = o.points.map((a) => [a[0], t ? -a[1] : a[1]]), r = o.bulges.map((a) => t ? -a : a), i = Na({ kind: "outline", points: s, bulges: r });
    return { kind: "outline", id: ye(), points: i.points.map((a) => [a[0], a[1]]), bulges: [...i.bulges] };
  };
  return e.length === 1 ? n(e[0]) : { kind: "region", id: ye(), loops: e.map(n) };
}
function Zo(e, t, n, o, s, r, i, a = !1) {
  const c = ye(), l = ye(), { d: u, u: f, v: h } = s, d = vx(o, a);
  e.sketches[c] = { version: 1, id: c, name: t, plane: "XY", profile: d };
  const m = a ? De(u, -1) : u, p = a ? De(h, -1) : h;
  return e.nodes[l] = { id: l, name: t, color: n, transform: Zl(De(u, r), f, p, m), kind: "extrusion", featureVersion: 1, sketchId: c, distance: i, symmetric: !1 }, l;
}
function No(e, t, n, o, s) {
  if (s.length === 1)
    return s[0];
  const r = ye();
  return e.nodes[r] = { id: r, name: t, color: n, transform: Qe(), kind: "boolean", operation: o, inputs: s }, r;
}
function $x(e, t, n, o, s, r) {
  const i = ye(), a = ye(), c = Ms(o.dir), l = Tt(o.dir, c);
  return e.sketches[i] = { version: 1, id: i, name: t, plane: "XY", profile: { kind: "circle", id: ye(), radius: s, segments: 64 } }, e.nodes[a] = { id: a, name: t, color: n, transform: Zl(pe(o.mouth, De(o.dir, ot)), c, l, o.dir), kind: "extrusion", featureVersion: 1, sketchId: i, distance: r, symmetric: !1 }, a;
}
function dh(e, t, n, o, s, r, i, a, c, l, u) {
  const f = s === "tip" ? -0.02 : -0.1;
  let h = s === "tip" ? e.drillTipSketch : e.countersinkSketch;
  h || (h = ye(), e.sketches[h] = { version: 1, id: h, name: s === "tip" ? T("Drill point cone") : T("Countersink cone"), plane: "XZ", profile: { kind: "outline", id: ye(), points: [[0, f], [1, f], [1, 0], [0, 1]], bulges: [0, 0, 0, 0] } }, s === "tip" ? e.drillTipSketch = h : e.countersinkSketch = h);
  const d = ye(), m = Ms(o.dir), p = Tt(o.dir, m), b = { ...Zl(r, m, p, o.dir), scale: [i, i, a] };
  e.nodes[d] = { id: d, name: t, color: n, transform: b, kind: "revolution", featureVersion: 1, sketchId: h, angle: 360, axisOffset: 0 };
  const g = `(${c} / 2) / (1 mm)`, y = `(${c} / (2 * tan(${l} / 2))) / (1 mm)`;
  return e.bindings.push({ nodeId: d, property: "scaleX", expression: g }, { nodeId: d, property: "scaleY", expression: g }, { nodeId: d, property: "scaleZ", expression: y }), u && ["positionX", "positionY", "positionZ"].forEach((w, M) => {
    Math.abs(o.dir[M]) > 1e-12 && e.bindings.push({ nodeId: d, property: w, expression: `${Ks(o.mouth[M])} + ${he(o.dir[M])} * ${u}` });
  }), d;
}
function no(e) {
  if (e.kind === "circle")
    return T`circle Ø${he(e.radius * 2)} mm`;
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
      return T`rectangle ${he(Math.hypot(...o[0]))} × ${he(Math.hypot(...o[1]))} mm`;
  }
  return n ? T`outline of ${t - n} straight sides and ${n} arcs` : T`outline of ${t} sides`;
}
function Ex(e) {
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
function Sx(e, t, n) {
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
    if (Fe(m))
      throw m;
    return;
  }
  if (!e.isValid(s) || mn(e, s, t).same)
    return;
  const r = io(e, s), i = Math.max(n.tol * 20, 1e-4), a = o.filter((m) => !r.topology.faces.some((p) => p.surface === m.surface && p.radius !== void 0 && Math.abs(p.radius - m.radius) <= i)), c = a.length ? a : o, l = (m) => {
    const p = m.points[0], b = m.points[m.points.length - 1];
    return m.points.length <= 2 || qs(m) ? [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2, (p[2] + b[2]) / 2] : m.points[Math.floor(m.points.length / 2)];
  }, u = n.topology.edges.map((m) => ({ a: m.points[0], b: m.points[m.points.length - 1], mid: l(m), curve: m.curve, center: m.center, radius: m.radius })), f = (m, p) => Le(pe(m, p)) <= i, h = (m) => {
    const p = m.points[0], b = m.points[m.points.length - 1], g = l(m);
    return u.some((y) => m.curve === "circle" && y.curve === "circle" && m.center && y.center && m.radius !== void 0 && y.radius !== void 0 && m.closed ? f(m.center, y.center) && Math.abs(m.radius - y.radius) <= i : f(g, y.mid) && (f(p, y.a) && f(b, y.b) || f(p, y.b) && f(b, y.a)));
  }, d = [];
  for (const m of r.topology.edges) {
    if (!m.points.length || h(m))
      continue;
    const p = m.points[0], b = m.points[m.points.length - 1], g = l(m);
    let y = c[0], w = 1 / 0;
    for (const M of c) {
      const x = Math.min(Le(pe(g, M.point)), Le(pe(p, M.point)), Le(pe(b, M.point)));
      x < w && (w = x, y = M);
    }
    d.push({ radius: y.radius, a: p, b, mid: g, curve: m.curve, ...m.center ? { center: m.center } : {}, ...m.radius !== void 0 ? { edgeRadius: m.radius } : {} });
  }
  return d.length ? { sharp: s, edges: d } : void 0;
}
function Ax(e, t, n, o, s, r, i, a, c, l) {
  const u = /* @__PURE__ */ new Map();
  for (const b of o) {
    const g = b.radius.toFixed(4);
    u.set(g, [...u.get(g) ?? [], b]);
  }
  let f = n, h = l;
  const d = [], m = [], p = (b, g) => Le(pe(b, g)) <= c * 20;
  for (const b of u.values()) {
    const g = b[0].radius, y = i.lower(ys(t, f), f, !0), w = e.topology(y), M = [];
    for (const E of b) {
      const v = w.edges.filter((A) => {
        if (!A.points.length)
          return !1;
        if (E.curve === "circle" && E.center && E.edgeRadius !== void 0)
          return A.curve === "circle" && !!A.center && A.radius !== void 0 && p(A.center, E.center) && Math.abs(A.radius - E.edgeRadius) <= c * 20;
        const S = A.points[0], I = A.points[A.points.length - 1], N = A.points.length <= 2 || qs(A) ? [(S[0] + I[0]) / 2, (S[1] + I[1]) / 2, (S[2] + I[2]) / 2] : A.points[Math.floor(A.points.length / 2)];
        return p(N, E.mid) && (p(S, E.a) && p(I, E.b) || p(S, E.b) && p(I, E.a));
      });
      if (!v.length)
        throw new Error(T`the edge of a ${"fillet"} was not found on the rebuilt part`);
      for (const A of v) {
        const S = ya(w, A.index);
        if (!S.reference)
          throw new Error(T`an edge of a ${"fillet"} has no stable name on the rebuilt part`);
        M.some((I) => JSON.stringify(I) === JSON.stringify(S.reference)) || M.push(S.reference);
      }
    }
    const x = Xn(t, a(`fillet${++h}_r`), g), $ = ye();
    t.nodes[$] = { id: $, name: T`Fillet R${he(g)}`, color: r, transform: Qe(), kind: "exact-feature", featureVersion: 1, source: f, operation: "fillet", size: x, edges: { references: M } }, f = $, d.push($), m.push({ body: s, kind: "fillet", label: T`R${he(g)} mm on ${M.length} edges`, parameters: [x], outcome: "rebuilt" });
  }
  return { root: f, ids: d, features: m };
}
function Tx(e, t, n, o, s, r, i) {
  const a = io(e, t), c = a.topology.faces.length, l = [], u = (G, H) => {
    const te = ye();
    return { root: te, nodes: { [te]: { id: te, name: n, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, t, n) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: n, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: G }], body: { name: n, outcome: "imported", faces: c, leftover: c, reason: G, ...H ? { difference: H } : {} }, exactFeatures: [] };
  };
  if (c > il)
    return u(T`it has ${c} faces; features are recognised in parts of up to ${il}`);
  const f = (G) => i + G, h = performance.now() + mx, d = [], m = [], p = [];
  for (const G of Wm(a))
    try {
      p.push({ hole: G, fill: Jl(e, G), cutter: G.plain && !G.rims.length ? Ym(e, G) : Ql(e, G) });
    } catch (H) {
      if (Fe(H))
        throw H;
      m.push({ hole: G, reason: H instanceof Error ? H.message : String(H) });
    }
  const b = (G) => {
    try {
      return mn(e, e.subtract(e.union(t, ...G.map((H) => H.fill)), ...G.map((H) => H.cutter)), t).same;
    } catch (H) {
      if (Fe(H))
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
      if (Fe(G))
        throw G;
      d.length = 0, g = t;
    }
  const y = d.length ? io(e, g) : a;
  let w, M = T("no flat faces to extrude from"), x = [], $ = g, E = [], v = [];
  const A = uh(y).map((G) => {
    const H = pi(y, G, /* @__PURE__ */ new Set());
    return { d: G, roles: H, others: H.filter((te) => te === "other").length, blends: H.filter((te) => te === "blend").length, levels: gi(y, G, H).length };
  }).sort((G, H) => G.others - H.others || G.blends - H.blends || G.levels - H.levels);
  for (const G of A.slice(0, 4)) {
    const H = xx(e, g, G.d), te = H.features.length ? H.base : g, Q = H.features.length ? io(e, te) : y, ae = H.features.length ? pi(Q, G.d, /* @__PURE__ */ new Set()) : G.roles, ge = ae.filter((fe) => fe === "other").length;
    if (ge) {
      M = T`${ge} of its faces are neither flat nor cylinders along one direction`;
      continue;
    }
    const Ae = [];
    let qe = 0;
    if (ae.forEach((fe, et) => {
      if (fe !== "blend")
        return;
      const de = Mx(Q, et);
      de ? Ae.push(de) : qe++;
    }), qe) {
      M = T`${qe} of its faces are curved or sloped in a way not recognised (not a fillet or chamfer of a straight edge between two flat faces)`;
      continue;
    }
    let Ge = te;
    if (Ae.length)
      try {
        const fe = Ae.filter((de) => de.convex).map((de) => ah(e, de)), et = Ae.filter((de) => !de.convex).map((de) => ah(e, de));
        fe.length && (Ge = e.union(Ge, ...fe)), et.length && (Ge = e.subtract(Ge, ...et));
      } catch (fe) {
        if (Fe(fe))
          throw fe;
        M = T`its fillets and chamfers could not be filled to sharp edges: ${fe instanceof Error ? fe.message : String(fe)}`;
        continue;
      }
    const ee = Ae.length ? io(e, Ge) : Q, ne = pi(ee, G.d, /* @__PURE__ */ new Set()), be = ne.filter((fe) => fe !== "cap" && fe !== "wall").length;
    if (be) {
      M = T`${be} of its faces remain after filling its fillets and chamfers (corners where roundings meet)`;
      continue;
    }
    const ue = gi(ee, G.d, ne);
    if (ue.length < 2) {
      M = T("it has no flat faces across the direction to extrude along");
      continue;
    }
    if (ue.length - 1 > lc) {
      M = T`it has ${ue.length - 1} levels; at most ${lc} are recognised`;
      continue;
    }
    const { u: Te, v: Be } = ll(ee, G.d);
    try {
      const fe = ue.slice(0, -1).map((et, de) => fh(e, Ge, G.d, Te, Be, (et + ue[de + 1]) / 2, ee.tol));
      w = { d: G.d, u: Te, v: Be, levels: ue, slabs: fe }, x = Ae, $ = Ge, E = H.features;
      break;
    } catch (fe) {
      if (Fe(fe))
        throw fe;
      M = fe instanceof Error ? fe.message : String(fe);
    }
  }
  if (!w) {
    const G = Sx(e, g, y);
    if (G) {
      const H = io(e, G.sharp), te = uh(H).map((Q) => {
        const ae = pi(H, Q, /* @__PURE__ */ new Set());
        return { d: Q, roles: ae, others: ae.filter((ge) => ge === "other").length, blends: ae.filter((ge) => ge === "blend").length, levels: gi(H, Q, ae).length };
      }).sort((Q, ae) => Q.others - ae.others || Q.blends - ae.blends || Q.levels - ae.levels);
      for (const Q of te.slice(0, 4)) {
        if (Q.others || Q.blends)
          continue;
        const ae = gi(H, Q.d, Q.roles);
        if (ae.length < 2 || ae.length - 1 > lc)
          continue;
        const { u: ge, v: Ae } = ll(H, Q.d);
        try {
          const qe = ae.slice(0, -1).map((Ge, ee) => fh(e, G.sharp, Q.d, ge, Ae, (Ge + ae[ee + 1]) / 2, H.tol));
          w = { d: Q.d, u: ge, v: Ae, levels: ae, slabs: qe }, x = [], $ = G.sharp, E = [], v = G.edges;
          break;
        } catch (qe) {
          if (Fe(qe))
            throw qe;
        }
      }
    }
  }
  const S = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: r }, I = Math.max(a.tol * 100, 1e-5);
  let N, _ = [];
  if (w)
    try {
      const G = Ix(S, w, n, o, I, f), H = s.lower(ys(S, G.root), G.root, !1), te = mn(e, H, $);
      te.same ? (N = G.root, _ = G.features.map((Q) => ({ ...Q, body: n }))) : M = T`its outlines rebuilt differ from it (volume ${te.volume.toExponential(1)}, box ${he(te.box)} mm)`;
    } catch (G) {
      if (Fe(G))
        throw G;
      M = G instanceof Error ? G.message : String(G);
    }
  let C = [], P = [];
  if (N && (x.length || v.length))
    try {
      if (x.length) {
        const G = Px(e, S, N, x, n, o, s, f, I);
        N = G.root, C = G.ids, P = G.features;
      }
      if (v.length) {
        const G = P.filter((te) => te.kind === "fillet").length, H = Ax(e, S, N, v, n, o, s, f, I, G);
        N = H.root, C = [...C, ...H.ids], P = [...P, ...H.features];
      }
    } catch (G) {
      if (Fe(G))
        throw G;
      M = T`its fillets and chamfers could not be placed on the rebuilt edges: ${G instanceof Error ? G.message : String(G)}`, N = void 0, _ = [], C = [], P = [];
    }
  if (N && E.length) {
    let G = _.filter((te) => te.kind === "boss").length, H = _.filter((te) => te.kind === "pocket").length;
    for (let te = E.length - 1; te >= 0; te--) {
      const Q = E[te];
      if (Q.kind === "boss") {
        G++;
        const ae = Xn(S, f(`boss${G}_height`), Q.distance), ge = Zo(S, `${T("Boss")} ${G}`, o, [Q.loop], Q.frame, Q.from, ae);
        N = No(S, T("Base and bosses"), o, "union", [N, ge]), _.push({ body: n, kind: "boss", label: T`${no(Q.loop)}, ${he(Q.distance)} mm high, from ${he(Q.from)} mm`, parameters: [ae], outcome: "rebuilt" });
      } else {
        H++;
        const ae = Xn(S, f(`pocket${H}_depth`), Q.distance), ge = Zo(S, `${T("Pocket")} ${H}`, o, [Q.loop], Q.frame, Q.from + ot, `${ae} + ${Ks(ot)}`, !0);
        N = No(S, T("Pockets and cut-outs"), o, "subtract", [N, ge]), _.push({ body: n, kind: "pocket", label: T`${no(Q.loop)}, ${he(Q.distance)} mm deep, from the side`, parameters: [ae], outcome: "rebuilt" });
      }
    }
  }
  const k = ye();
  if (!N) {
    for (const G of Object.keys(S.nodes))
      delete S.nodes[G];
    for (const G of Object.keys(S.sketches))
      delete S.sketches[G];
    for (const G of Object.keys(S.parameters))
      delete S.parameters[G], r.delete(G);
    S.bindings.length = 0, S.drillTipSketch = void 0, S.countersinkSketch = void 0, S.nodes[k] = { id: k, name: d.length ? T`${n} (imported shape, holes filled)` : T`${n} (imported shape)`, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, g, n) }, N = k;
  }
  const F = { nodes: new Set(Object.keys(S.nodes)), sketches: new Set(Object.keys(S.sketches)), parameters: new Set(Object.keys(S.parameters)), bindings: S.bindings.length };
  let O = fl(e, S, d.map((G) => G.hole), m, n, o, f), R = !1, D = O.cutters.length ? No(S, n, o, "subtract", [N, ...O.cutters]) : N;
  if (O.rims.length)
    try {
      const G = ep(e, S, D, O.rims, n, o, s, I);
      D = G.root, C = [...C, ...G.ids];
    } catch (G) {
      if (Fe(G))
        throw G;
      for (const H of Object.keys(S.nodes))
        F.nodes.has(H) || delete S.nodes[H];
      for (const H of Object.keys(S.sketches))
        F.sketches.has(H) || delete S.sketches[H];
      for (const H of Object.keys(S.parameters))
        F.parameters.has(H) || (delete S.parameters[H], r.delete(H));
      S.bindings.length = F.bindings, S.drillTipSketch = void 0, S.countersinkSketch = void 0, O = fl(e, S, d.map((H) => H.hole), m, n, o, f, !0), R = !0, D = O.cutters.length ? No(S, n, o, "subtract", [N, ...O.cutters]) : N;
    }
  const z = O.features;
  D === N && S.nodes[D] && (S.nodes[D] = { ...S.nodes[D], name: n });
  const L = (G) => mn(e, s.lower(ys(S, G), G, !1), t);
  let U;
  try {
    U = L(D);
  } catch (G) {
    if (Fe(G))
      throw G;
    const H = T`the rebuilt part could not be built: ${G instanceof Error ? G.message : String(G)}`;
    return N !== k && d.length ? mh(e, t, g, n, o, s, r, i, d, m, a, H) : u(H);
  }
  const j = (G) => ({ volume: G.volume, box: G.box, mismatch: G.mismatch });
  if (!U.same)
    return N !== k && d.length ? mh(e, t, g, n, o, s, r, i, d, m, a, T("the rebuilt outline did not hold together with the holes")) : u(T`the rebuilt part differs from the imported one (volume ${U.volume.toExponential(1)}, box ${he(U.box)} mm)`, j(U));
  const X = N !== k;
  S.nodes[D] && (S.nodes[D] = { ...S.nodes[D], name: n }), l.push(...X ? _ : [{ body: n, kind: "imported", label: T("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: M }], ...P, ...z);
  const K = [...d.map((G) => G.hole).filter((G) => !G.plain || R && G.rims.length), ...m.map((G) => G.hole)], W = X ? K.reduce((G, H) => G + H.faces.length, 0) : Math.max(0, c - d.reduce((G, H) => G + H.hole.faces.length, 0)), oe = X && !m.length && z.every((G) => G.outcome === "rebuilt") ? "rebuilt" : d.length || X ? "partial" : "imported";
  if (oe === "imported")
    return u(M, j(U));
  const ie = X ? oe === "partial" ? T`holes kept as the imported shape: ${K.length}` : void 0 : M;
  return { root: D, nodes: S.nodes, sketches: S.sketches, parameters: S.parameters, bindings: S.bindings, features: l, body: { name: n, outcome: oe, faces: c, leftover: W, ...ie ? { reason: ie } : {}, difference: j(U) }, exactFeatures: C };
}
function mh(e, t, n, o, s, r, i, a, c, l, u, f) {
  const h = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: i }, d = ye();
  h.nodes[d] = { id: d, name: T`${o} (imported shape, holes filled)`, color: s, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, n, o) };
  const m = fl(e, h, c.map((x) => x.hole), l, o, s, (x) => a + x), p = m.cutters, b = [{ body: o, kind: "imported", label: T("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: f }, ...m.features];
  let g = No(h, o, s, "subtract", [d, ...p]), y = [];
  if (m.rims.length)
    try {
      const x = ep(e, h, g, m.rims, o, s, r, Math.max(u.tol * 100, 1e-5));
      g = x.root, y = x.ids;
    } catch (x) {
      if (Fe(x))
        throw x;
    }
  let w;
  try {
    w = mn(e, r.lower(ys(h, g), g, !1), t);
  } catch (x) {
    if (Fe(x))
      throw x;
    const $ = x instanceof Error ? x.message : String(x);
    f.includes($) || (f = T`${f}; with its holes cut again: ${$}`);
  }
  const M = u.topology.faces.length;
  if (!w?.same) {
    for (const $ of Object.keys(h.parameters))
      i.delete($);
    const x = ye();
    return { root: x, nodes: { [x]: { id: x, name: o, color: s, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, t, o) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: o, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: f }], body: { name: o, outcome: "imported", faces: M, leftover: M, reason: f }, exactFeatures: [] };
  }
  return h.nodes[g] = { ...h.nodes[g], name: o }, { root: g, nodes: h.nodes, sketches: h.sketches, parameters: h.parameters, bindings: h.bindings, features: b, body: { name: o, outcome: "partial", faces: M, leftover: Math.max(0, M - c.reduce((x, $) => x + $.hole.faces.length, 0)), reason: f, difference: { volume: w.volume, box: w.box, mismatch: w.mismatch } }, exactFeatures: y };
}
function ep(e, t, n, o, s, r, i, a) {
  const c = /* @__PURE__ */ new Map();
  for (const { hole: f, rims: h } of o)
    for (const d of h)
      c.set(d.parameter, [...c.get(d.parameter) ?? [], { hole: f, at: d.at }]);
  let l = n;
  const u = [];
  for (const [f, h] of c) {
    const d = e.topology(i.lower(ys(t, l), l, !0)), m = [];
    for (const { hole: g, at: y } of h) {
      const w = y === "mouth" ? g.mouth : en(g.mouth, De(g.dir, g.length)), M = y === "mouth" ? g.core[0].r0 : g.core[g.core.length - 1].r0, x = d.edges.filter(($) => $.curve === "circle" && $.center && $.radius !== void 0 && Math.abs($.radius - M) <= a * 10 && Le(pe($.center, w)) <= a * 10);
      if (!x.length)
        throw new Error(T`the edge of a ${"chamfer"} was not found on the rebuilt part`);
      for (const $ of x) {
        const E = ya(d, $.index);
        if (!E.reference)
          throw new Error(T`an edge of a ${"chamfer"} has no stable name on the rebuilt part`);
        m.push(E.reference);
      }
    }
    const p = ye(), b = Number(t.parameters[f].expression.replace(/ mm$/, ""));
    t.nodes[p] = { id: p, name: T`Chamfer ${he(b)} mm`, color: r, transform: Qe(), kind: "exact-feature", featureVersion: 1, source: l, operation: "chamfer", size: f, edges: { references: m } }, l = p, u.push(p);
  }
  return { root: l, ids: u };
}
function fl(e, t, n, o, s, r, i, a = !1) {
  const c = /* @__PURE__ */ new Map();
  for (const d of n) {
    const m = yx(d);
    c.set(m, [...c.get(m) ?? [], d]);
  }
  const l = [], u = [], f = [];
  let h = 0;
  for (const d of c.values()) {
    h++;
    const m = d[0], p = ph(m, d.length);
    if (!m.plain || a && m.rims.length) {
      d.forEach((E, v) => {
        const A = ye(), S = T`Hole ${h}.${v + 1} (imported shape)`;
        t.nodes[A] = { id: A, name: S, color: r, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, Ql(e, E), S) }, l.push(A);
      }), u.push({ body: s, kind: "hole", label: p, parameters: [], outcome: "imported", reason: m.plain ? T("its rim chamfers could not be placed on the rebuilt part") : m.tip ? T("a drill point is kept as the imported shape") : T("cones (countersinks) and holes that widen inward are kept as the imported shape") });
      continue;
    }
    const b = [], g = m.core.length;
    let y, w;
    m.countersink && (y = Xn(t, i(`hole${h}_cs_d`), m.countersink.radius * 2), w = hh(t, i(`hole${h}_cs_angle`), m.countersink.angle), b.push(y, w));
    const M = m.core.map((E, v) => {
      const A = g === 1 ? "" : v === 0 && g === 2 ? "_cb" : g > 2 ? `_${v + 1}` : "", S = Xn(t, i(`hole${h}${A}_d`), E.r0 * 2);
      b.push(S);
      const I = v === g - 1 && m.through ? void 0 : Xn(t, i(`hole${h}${A}_depth`), E.to);
      return I && b.push(I), { d: S, depth: I };
    });
    let x;
    m.drillTip && (x = hh(t, i(`hole${h}_tip_angle`), m.drillTip.angle), b.push(x)), d.forEach((E, v) => {
      const A = d.length > 1 ? `${T("Hole")} ${h}.${v + 1}` : `${T("Hole")} ${h}`;
      if (qm(E).forEach((S, I) => {
        const { d: N, depth: _ } = M[I];
        l.push($x(t, I === 0 && g > 1 ? `${A} ${T("counterbore")}` : A, r, E, `${N} / 2`, _ ? `${_} + ${Ks(ot)}` : S.length));
      }), E.countersink && y && w) {
        const S = E.countersink.radius / Math.tan(E.countersink.angle * Math.PI / 360);
        l.push(dh(t, `${A} ${T("countersink")}`, r, E, "countersink", E.mouth, E.countersink.radius, S, y, w));
      }
      if (E.drillTip && x) {
        const S = M[M.length - 1];
        l.push(dh(t, `${A} ${T("drill point")}`, r, E, "tip", en(E.mouth, De(E.dir, E.drillTip.at)), E.drillTip.radius, E.drillTip.depth, S.d, x, S.depth));
      }
    });
    const $ = /* @__PURE__ */ new Map();
    for (const E of m.rims) {
      const v = E.size.toFixed(5);
      if (!$.has(v)) {
        const A = Xn(t, i(`hole${h}_chamfer${$.size ? `_${$.size + 1}` : ""}`), E.size);
        $.set(v, A), b.push(A);
      }
    }
    if (m.rims.length)
      for (const E of d)
        f.push({ hole: E, rims: E.rims.map((v) => ({ ...v, parameter: $.get(v.size.toFixed(5)) })) });
    u.push({ body: s, kind: "hole", label: p, parameters: b, outcome: "rebuilt" });
  }
  for (const { hole: d, reason: m } of o)
    u.push({ body: s, kind: "hole", label: ph(d, 1), parameters: [], outcome: "imported", reason: m });
  return { cutters: l, features: u, rims: f };
}
function ph(e, t) {
  const n = t > 1 ? `${t} × ` : "", o = e.through ? T("through") : T`${he(e.drillTip ? e.drillTip.at : e.length)} mm deep`, s = e.rims.length ? T`, rim chamfered ${[...new Set(e.rims.map((c) => he(c.size)))].join("/")} mm` : "";
  if (e.plain) {
    const c = e.core[e.core.length - 1], l = e.core[0], u = e.countersink ? T`, countersunk Ø${he(e.countersink.radius * 2)} mm` : "", f = e.drillTip ? T`, with a drill point` : "";
    return e.core.length === 2 ? T`${n}Ø${he(c.r0 * 2)} mm, ${o}, counterbore Ø${he(l.r0 * 2)} mm × ${he(l.to)} mm` + u + s + f : e.core.length === 1 ? T`${n}Ø${he(c.r0 * 2)} mm, ${o}` + u + s + f : T`${n}stepped hole Ø${e.core.map((h) => he(h.r0 * 2)).join("/")} mm, ${o}` + u + s + f;
  }
  const r = e.segments[0], i = e.segments.find((c) => c.kind === "cylinder") ?? r, a = e.segments.filter((c) => c.kind === "cylinder");
  if (e.tip && a.length && e.segments.slice(0, -1).every((c) => c.kind === "cylinder")) {
    const c = T`${he(a[a.length - 1].to)} mm deep`;
    return a.length === 1 ? T`${n}Ø${he(a[0].r0 * 2)} mm, ${c}, with a drill point` : T`${n}Ø${a.map((l) => he(l.r0 * 2)).join("/")} mm, ${c}, with a drill point`;
  }
  return r.kind === "cone" ? T`${n}Ø${he(i.r0 * 2)} mm, ${o}, countersunk Ø${he(Math.max(r.r0, r.r1) * 2)} mm` : T`${n}stepped hole Ø${e.segments.map((c) => he(Math.max(c.r0, c.r1) * 2)).join("/")} mm, ${o}`;
}
function ys(e, t) {
  return {
    format: "brickwright-cad",
    version: vl,
    units: "mm",
    id: "step-features",
    title: "step-features",
    nodes: { ...e.nodes },
    sketches: { ...e.sketches },
    roots: [t],
    ...Object.keys(e.parameters).length ? { parametric: { version: 1, parameters: { ...e.parameters }, bindings: [...e.bindings] } } : {}
  };
}
function Ix(e, t, n, o, s, r) {
  const { slabs: i, levels: a } = t, c = { d: t.d, u: t.u, v: t.v }, l = i.length, u = [];
  let f = 0, h = 0, d = -1;
  i.forEach((k, F) => k.forEach((O, R) => {
    const D = Math.abs(ha(O.outer));
    D > d && (d = D, f = F, h = R);
  }));
  const m = i[f][h].outer, p = (k) => i[k].some((F) => di(F.outer, m, s));
  let b = f, g = f;
  for (; b > 0 && p(b - 1); )
    b--;
  for (; g < l - 1 && p(g + 1); )
    g++;
  const y = a[g + 1] - a[b], w = Zo(e, T("Base"), o, [m], c, a[b], y), M = Ex(m);
  u.push({ body: n, kind: "base", label: M.length ? T`${no(m)}, ${he(y)} mm, rounded corners R${M.map(he).join("/")} mm in the sketch` : T`${no(m)}, ${he(y)} mm`, parameters: [], outcome: "rebuilt" });
  const x = i.map((k, F) => k.map((O) => F >= b && F <= g && di(O.outer, m, s))), $ = [];
  let E = 0;
  i.forEach((k, F) => k.forEach((O, R) => {
    if (x[F][R])
      return;
    let D = F;
    x[F][R] = !0;
    for (let j = F + 1; j < l; j++) {
      const X = i[j].findIndex((K, W) => !x[j][W] && di(K.outer, O.outer, s));
      if (X < 0)
        break;
      x[j][X] = !0, D = j;
    }
    E++;
    const z = a[D + 1] - a[F], L = Xn(e, r(`boss${E}_height`), z), U = Zo(e, `${T("Boss")} ${E}`, o, [O.outer], c, a[F], L);
    $.push({ id: U, outer: O.outer, slab: F }), u.push({ body: n, kind: "boss", label: T`${no(O.outer)}, ${he(z)} mm high, from ${he(a[F])} mm`, parameters: [L], outcome: "rebuilt" });
  }));
  const v = i.map((k) => k.map((F) => F.inner.map(() => !1))), A = [];
  let S = 0, I = 0;
  i.forEach((k, F) => k.forEach((O, R) => O.inner.forEach((D, z) => {
    if (v[F][R][z])
      return;
    v[F][R][z] = !0;
    const L = (te) => {
      for (let Q = 0; Q < i[te].length; Q++) {
        const ae = i[te][Q].inner.findIndex((ge, Ae) => !v[te][Q][Ae] && di(ge, D, s));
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
    const j = ch(D, s), X = U === l - 1 || !lh(j, i[U + 1]), K = F === 0 || !lh(j, i[F - 1]);
    if (!X && !K)
      throw new Error(T`a hollow inside it (${no(D)}) opens to no side`);
    const W = a[F], oe = a[U + 1];
    if (X && K) {
      I++, A.push({ id: Zo(e, `${T("Cut-out")} ${I}`, o, [D], c, W - ot, oe - W + 2 * ot), loop: D, slabs: [F, U] }), u.push({ body: n, kind: "cut-out", label: T`${no(D)}, through ${he(oe - W)} mm`, parameters: [], outcome: "rebuilt" });
      return;
    }
    S++;
    const ie = oe - W, G = Xn(e, r(`pocket${S}_depth`), ie), H = X ? Zo(e, `${T("Pocket")} ${S}`, o, [D], c, oe + ot, `${G} + ${Ks(ot)}`, !0) : Zo(e, `${T("Pocket")} ${S}`, o, [D], c, W - ot, `${G} + ${Ks(ot)}`);
    A.push({ id: H, loop: D, slabs: [F, U] }), u.push({ body: n, kind: "pocket", label: X ? T`${no(D)}, ${he(ie)} mm deep, from the top` : T`${no(D)}, ${he(ie)} mm deep, from the bottom`, parameters: [G], outcome: "rebuilt" });
  })));
  const N = (k) => A.some((F) => k.slab >= F.slabs[0] && k.slab <= F.slabs[1] + 1 && cl(ch(k.outer, s), F.loop)), _ = $.filter((k) => !N(k)), C = $.filter((k) => N(k));
  let P = No(e, T("Base and bosses"), o, "union", [w, ..._.map((k) => k.id)]);
  return A.length && (P = No(e, T("Pockets and cut-outs"), o, "subtract", [P, ...A.map((k) => k.id)])), C.length && (P = No(e, T("Bosses in pockets"), o, "union", [P, ...C.map((k) => k.id)])), { root: P, features: u };
}
function Px(e, t, n, o, s, r, i, a, c) {
  const l = /* @__PURE__ */ new Map();
  for (const p of o) {
    if (p.size2 !== void 0)
      throw new Error(T`a chamfer of two different distances (${he(p.size)} and ${he(p.size2)} mm)`);
    const b = `${p.kind}|${p.size.toFixed(5)}`;
    l.set(b, [...l.get(b) ?? [], p]);
  }
  let u = n;
  const f = [], h = [];
  let d = 0, m = 0;
  for (const p of l.values()) {
    const b = p[0], g = i.lower(ys(t, u), u, !0), y = e.topology(g), w = [];
    for (const E of p) {
      const v = y.edges.filter((A) => {
        if (!qs(A))
          return !1;
        const S = A.points[0], I = A.points[A.points.length - 1];
        if (!fn(Ct(pe(I, S)), E.dir, 1e-6))
          return !1;
        const N = (P) => Le(Fn(P, E.corner, E.dir));
        if (N(S) > c * 10 || N(I) > c * 10)
          return !1;
        const _ = we(pe(S, E.corner), E.dir), C = we(pe(I, E.corner), E.dir);
        return Math.min(Math.max(_, C), E.s1) - Math.max(Math.min(_, C), E.s0) > c;
      });
      if (!v.length)
        throw new Error(T`the edge of a ${E.kind} was not found on the rebuilt part`);
      for (const A of v) {
        const S = ya(y, A.index);
        if (!S.reference)
          throw new Error(T`an edge of a ${E.kind} has no stable name on the rebuilt part`);
        w.some((I) => JSON.stringify(I) === JSON.stringify(S.reference)) || w.push(S.reference);
      }
    }
    const M = b.kind === "fillet" ? ++d : ++m, x = Xn(t, a(b.kind === "fillet" ? `fillet${M}_r` : `chamfer${M}_d`), b.size), $ = ye();
    t.nodes[$] = { id: $, name: b.kind === "fillet" ? T`Fillet R${he(b.size)}` : T`Chamfer ${he(b.size)} mm`, color: r, transform: Qe(), kind: "exact-feature", featureVersion: 1, source: u, operation: b.kind, size: x, edges: { references: w } }, u = $, f.push($), h.push({ body: s, kind: b.kind, label: b.kind === "fillet" ? T`R${he(b.size)} mm on ${w.length} edges` : T`${he(b.size)} mm on ${w.length} edges`, parameters: [x], outcome: "rebuilt" });
  }
  return { root: u, ids: f, features: h };
}
function tp(e, t, n, o, s = {}) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The STEP file is empty."));
  let r;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    r = e.importStepBodies(t, { maxBodies: Gr });
  } catch (y) {
    throw Xl(y);
  }
  const i = n.replace(/\.(step|stp)$/i, "") || "STEP body", a = r.bodies.length, c = new Set(s.usedParameters ?? []), l = { format: "brickwright-cad", version: vl, units: "mm", id: ye(), title: i, nodes: {}, roots: [], sketches: {} }, u = {}, f = [], h = [], d = [], m = [], p = /* @__PURE__ */ new Set(), b = bm(e, t, r.bodies.map(({ solid: y, name: w }) => ({ solid: y, name: w }))), g = [];
  return r.bodies.forEach(({ solid: y, name: w, color: M }, x) => {
    s.progress?.({ phase: "body", done: x, total: a });
    let $ = sh(w) || (a > 1 ? `${i} ${x + 1}` : i);
    for (let I = 2; p.has($); I++)
      $ = `${sh(w) || i} (${I})`;
    p.add($);
    const E = a > 1 ? `b${x + 1}_` : "", v = b.of[x] && Vl(e.topology(y).faces, b.of[x], Xc(M)), A = v?.color ?? Xc(M) ?? px;
    b.lost.includes(x) && g.push($);
    let S;
    try {
      S = Tx(e, y, $, A, o, c, E);
    } catch (I) {
      if (Fe(I))
        throw I;
      const N = T`recognising its features failed in the kernel: ${I instanceof Error ? I.message : String(I)}`, _ = ye(), C = e.topology(y).faces.length;
      S = { root: _, nodes: { [_]: { id: _, name: $, color: A, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...tn(e, y, $) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: $, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: N }], body: { name: $, outcome: "imported", faces: C, leftover: C, reason: N }, exactFeatures: [] };
    }
    if (v?.looks.length) {
      const I = Nx(e, S, y, v.looks, o);
      I ? S.nodes = { ...S.nodes, [S.root]: { ...S.nodes[S.root], looks: I } } : g.push($);
    }
    Object.assign(l.nodes, S.nodes), Object.assign(l.sketches, S.sketches), Object.assign(u, S.parameters), f.push(...S.bindings), l.roots.push(S.root), h.push(...S.features), d.push(S.body), m.push(...S.exactFeatures);
  }), s.progress?.({ phase: "body", done: a, total: a }), Object.keys(u).length && (l.parametric = { version: 1, parameters: u, bindings: f }), { fragment: l, report: [...np(n, h, d), ...g.map((y) => T`${y}: the colours of its faces could not be matched to them, so it has one colour.`)], features: h, bodies: d, exactFeatures: m };
}
function Nx(e, t, n, o, s) {
  if (t.nodes[t.root].kind === "exact-body")
    return o.map(([r, i]) => ({ face: hr(t.root, r), color: i }));
  try {
    const r = [];
    for (const [c, l] of o)
      r[c] = l;
    const i = s.lower(ys({ nodes: t.nodes, sketches: t.sketches, parameters: t.parameters, bindings: t.bindings, used: /* @__PURE__ */ new Set() }, t.root), t.root, !0), a = gm(e, i, n, r);
    return a?.size ? [...a].filter(([c]) => Hn(c)).slice(0, ur).map(([c, l]) => ({ face: c, color: l })) : void 0;
  } catch (r) {
    if (Fe(r))
      throw r;
    return;
  }
}
function np(e, t, n) {
  const o = n.filter((a) => a.outcome === "rebuilt").length, s = n.filter((a) => a.outcome === "partial").length, r = [T`Read ${e} into features: ${n.length} bodies, ${o} rebuilt from features, ${s} in part, ${n.length - o - s} as imported.`], i = { base: T("Base"), hole: T("Hole"), pocket: T("Pocket"), "cut-out": T("Cut-out"), boss: T("Boss"), fillet: T("Fillet"), chamfer: T("Chamfer"), imported: T("Imported shape") };
  for (const a of n) {
    const c = a.difference ? T` (volume ${oh(a.difference.volume)}, box ${oh(a.difference.box)} mm, difference ${Number.isNaN(a.difference.mismatch) ? "–" : he(a.difference.mismatch)} mm³)` : "";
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
function kx(e, t) {
  return Wm(io(e, t)).map((n) => ({ through: n.through, plain: n.plain, tip: n.tip, segments: n.segments, rims: n.rims, fill: Jl(e, n), cutter: n.plain && !n.rims.length ? Ym(e, n) : Ql(e, n) }));
}
const _x = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, Cx = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function ul(e, t, n) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new B("invalid-input", T("The STEP file is empty."));
  if (t.byteLength > Li)
    throw new B("unsupported", T`The STEP file is larger than ${Li / 1048576} MiB.`);
  let o;
  try {
    o = e.importStepBodies(t, { maxBodies: Gr });
  } catch (a) {
    throw Xl(a);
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
      name: Cx(c) || (o.bodies.length > 1 ? `${s} ${u + 1}` : s),
      color: _x(l),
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
    version: F1,
    file: { name: n, bytes: t.byteLength, sha256: xl(t), header: R1(i) },
    bodies: r,
    notes: [...o.notes],
    totals: { volumeMm3: r.reduce((a, c) => a + c.volumeMm3, 0), areaMm2: r.reduce((a, c) => a + c.areaMm2, 0), faces: r.reduce((a, c) => a + c.faces.total, 0), edges: r.reduce((a, c) => a + c.edges.total, 0) },
    disclaimer: T("Evidence from the exact kernel’s reading of the file: measures and topology as read, not a certificate of the design or of the exporting system.")
  };
}
const an = (e, t = "kernel-failure") => {
  throw new B(t, e);
}, gh = 64;
function op(e, t, n = {}) {
  return e.scope(() => {
    const o = n.name ?? T("Freeform"), s = performance.now(), r = [], i = t.points.length, a = t.points[0]?.length ?? 0;
    (i < 2 || a < (t.closed ? 3 : 2)) && an(T("A cage needs at least two rows and two columns of points (a tube three columns)."), "invalid-input");
    const c = kh(t);
    c.length > gh && an(T`The cage has ${c.length} pieces between its creases; at most ${gh} are built.`, "unsupported");
    const l = [];
    let u = 0;
    const f = [0, 1, 2].map((w) => Math.max(...t.points.flat().map((M) => M[w])) - Math.min(...t.points.flat().map((M) => M[w]))), h = Math.max(1, ...f);
    for (const [w, M] of c.entries()) {
      const x = e.sheet.nurbs({ degrees: [3, 3], knots: [M.knots[0], M.knots[1]], points: M.points });
      bs(e, `${o} ${w + 1}`, x);
      const $ = e.sheet.nurbsOf(x, 0), E = M.knots[0], v = M.knots[1];
      for (const A of [0, 0.25, 0.5, 0.75, 1])
        for (const S of [0, 0.3, 0.6, 1]) {
          const I = E[0] + (E[E.length - 1] - E[0]) * A, N = v[0] + (v[v.length - 1] - v[0]) * S, _ = ff(M, I, N), C = ff({ knots: [$.knots[0], $.knots[1]], points: $.points }, $.knots[0][0] + ($.knots[0][$.knots[0].length - 1] - $.knots[0][0]) * A, $.knots[1][0] + ($.knots[1][$.knots[1].length - 1] - $.knots[1][0]) * S);
          u = Math.max(u, Math.hypot(_[0] - C[0], _[1] - C[1], _[2] - C[2]));
        }
      l.push(x);
    }
    u <= 1e-6 * h || an(T`${o}: the kernel's surface lies ${u.toPrecision(3)} mm from the cage's. It was not used.`), r.push(T`${c.length} exact NURBS faces; each passes the kernel's checks, and its points lie within ${Math.max(u, 1e-12).toPrecision(2)} mm of the preview's surface.`);
    const d = 1e-4 * h;
    let m = e.sheet.stitch(l, { tolerance: d }), p;
    if (t.closed) {
      if (m.kind !== "sheet")
        return an(T`${o}: the tube closed without its ends. It was not used.`);
      const w = m.sheet, M = e.sheet.topology(w), x = Sm(M);
      x.length !== 2 && an(T`${o}: the surface has ${x.length} open loops where a tube has two (its ends). The cage may cross itself.`);
      const $ = x.map((E) => e.sheet.fill([{ body: w, edgeIndices: E }], { tangent: !1 }));
      if ($.forEach((E, v) => {
        try {
          bs(e, `${o} ${T("cap")} ${v + 1}`, E);
        } catch (A) {
          if (!/parallel/i.test(String(A)))
            throw A;
        }
      }), m = e.sheet.stitch([w, ...$], { tolerance: d }), m.kind !== "solid")
        return an(T`${o}: ${m.report.openEdges} edges stay open after its ends were filled, so it is not a solid. Its cage may cross itself.`);
      p = m.solid, r.push(T`Sewn into one closed solid: ${m.report.sewnEdges} edges sewn, none open, the widest gap ${m.report.maxGap.toPrecision(2)} mm; both ends filled.`);
    } else {
      if (m.kind !== "sheet")
        return an(T`${o}: the sheet closed on itself. It was not used.`);
      const w = n.thickness ?? 2;
      Math.abs(w) >= 0.2 && Math.abs(w) <= 100 || an(T("Thicken the sheet by 0.2 to 100 mm."), "invalid-input");
      const M = m.sheet, x = e.sheet.area(M), $ = e.sheet.topology(M).edges.reduce((N, _) => N + (_.faces.length === 1 ? _.length : 0), 0);
      let E = !1;
      try {
        p = e.sheet.thicken(M, w);
      } catch (N) {
        if (!(N instanceof B))
          throw N;
        p = Ox(e, t, w, o, d), E = !0;
      }
      const v = e.volume(p), A = (e.area(p) - $ * Math.abs(w)) / 2, S = A * Math.abs(w), I = E ? 0.08 : 0.02;
      v >= 0.5 * x * Math.abs(w) && v <= 1.5 * x * Math.abs(w) && Math.abs(v - S) <= I * S || an(T`${o}: a sheet of ${x.toPrecision(6)} mm² thickened by ${Math.abs(w)} mm has ${v.toPrecision(6)} mm³; its surface says ${S.toPrecision(6)} mm³. It was not used.`), r.push(E ? T`Sheet of ${x.toFixed(1)} mm² with creases: the kernel cannot offset it, so the cage was moved by ${Math.abs(w)} mm and the two layers closed by walls (the thickness is close to, not exactly, ${Math.abs(w)} mm): ${v.toFixed(1)} mm³, ${(100 * Math.abs(v - S) / S).toFixed(2)} % from area × thickness.` : T`Sheet of ${x.toFixed(1)} mm² thickened by ${Math.abs(w)} mm (an exact offset): ${v.toFixed(1)} mm³, ${(100 * Math.abs(v - S) / S).toFixed(2)} % from area × thickness.`);
    }
    (!e.isValid(p) || e.solidCount(p) !== 1) && an(T`${o}: the result is not one valid closed solid. It was not used.`);
    const b = e.volume(p);
    if (sw(e, o, p, b), r.push(T`One valid solid of ${b.toFixed(1)} mm³, the volume its own fine mesh encloses.`), t.closed) {
      const w = I1(t, 32), M = Math.abs(b - w) / b, x = [0, i - 1].map((v) => {
        const A = t.points[v].map((S) => S[2]);
        return Math.max(...A) - Math.min(...A);
      }), E = 0.01 + Math.max(...x) / Math.max(1e-6, f[2]) * 0.5;
      M <= E || an(T`${o}: the exact solid has ${b.toFixed(1)} mm³, the preview ${w.toFixed(1)} mm³ (${(M * 100).toFixed(1)} % apart). It was not used.`), r.push(T`The preview with flat ends encloses ${w.toFixed(1)} mm³: ${(M * 100).toFixed(2)} % from the exact volume.`);
    }
    const g = performance.now(), y = Fx(e, p, o);
    return Lr(e, y, o).dispose(), r.push(T`Written as STEP (${Math.round(y.brep.text.length / 1024)} KB) and read back with the same volume, area and box; its display mesh is closed.`), { body: y, kind: t.closed ? "tube" : "sheet", pieces: c.length, checks: r, timing: { buildMs: g - s, checkMs: performance.now() - g } };
  });
}
function Ox(e, t, n, o, s) {
  const r = P1(t, n), i = [];
  for (const f of [t, r])
    for (const h of kh(f))
      i.push(e.sheet.nurbs({ degrees: [3, 3], knots: [h.knots[0], h.knots[1]], points: h.points }));
  const a = t.points.length, c = t.points[0].length, l = (f) => ({ start: f.points[0], segments: [{ kind: "nurbs", curve: { degree: 3, knots: f.knots, points: f.points } }] });
  for (const [f, h] of [["row", 0], ["row", a - 1], ["column", 0], ["column", c - 1]]) {
    const d = uf(t, f, h), m = uf(r, f, h);
    d.forEach((p, b) => i.push(e.sheet.ruled(l(p), l(m[b]))));
  }
  const u = e.sheet.stitch(i, { tolerance: s });
  return u.kind !== "solid" ? an(T`${o}: the two layers and their walls leave ${u.report.openEdges} edges open, so it is no solid. Thicken it less.`) : u.solid;
}
function Fx(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  i.length > Bi && an(T`${n}: its exact B-rep is larger than ${Bi / 1048576} MiB as STEP, so it cannot be stored in the model.`, "unsupported");
  const a = On(e, t, n, dc), c = (l) => [l[0], l[1], l[2]];
  return { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: c(r.min), max: c(r.max) }, display: a };
}
const ro = 64, sp = 64 * 1024 * 1024, Fi = 5e3, rp = 4e5;
function ip(e, t) {
  let n;
  if (t?.length) {
    n = [...new Set(t)];
    for (const o of n) {
      if (!e.roots.includes(o))
        throw new B("invalid-input", T`Unknown object id: ${o}`);
      const s = e.nodes[o];
      if (C1(e, o))
        throw new B("invalid-input", Ui(s));
      if (s.reference)
        throw new B("invalid-input", T`${s.name} is a reference body and is never exported or measured.`);
      if (s.role === "hole")
        throw new B("invalid-input", T`${s.name} is a hole body; combine it with a solid first.`);
    }
  } else
    n = O1(e).filter((o) => !e.nodes[o].reference && e.nodes[o].role !== "hole");
  if (!n.length)
    throw new B("invalid-input", T("The design has no solid bodies to export"));
  if (n.length > ro)
    throw new B("invalid-input", T`Exact commands are limited to ${ro} bodies.`);
  return n;
}
function Sn(e, t) {
  const n = /* @__PURE__ */ new Set(), o = (s) => {
    n.has(s) || (n.add(s), Fo(e.nodes[s]).forEach(o));
  };
  return t.forEach(o), [...n].map((s) => e.nodes[s]);
}
const Rx = (e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), zx = { rotation: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], translation: [0, 0, 0] };
function Dx(e, t) {
  const n = /* @__PURE__ */ new Map(), o = (s) => [[s[0], s[1], s[2]], [s[3], s[4], s[5]], [s[6], s[7], s[8]]];
  for (const s of t) {
    const r = e.nodes[s];
    if (r?.kind !== "instance" || !t.includes(r.source))
      continue;
    const i = o(mc(e.nodes[r.source].transform.rotation)), a = o(mc(r.transform.rotation)), c = [0, 1, 2].map((h) => [0, 1, 2].map((d) => a[h][0] * i[d][0] + a[h][1] * i[d][1] + a[h][2] * i[d][2])), l = e.nodes[r.source].transform.position, u = r.transform.position, f = [0, 1, 2].map((h) => u[h] - (c[h][0] * l[0] + c[h][1] * l[1] + c[h][2] * l[2]));
    n.set(s, { source: r.source, placement: { rotation: c, translation: f } });
  }
  return n.size ? n : void 0;
}
const hl = (e) => [0, 1, 2].map((t) => Math.round(e.reduce((n, o) => n + o[t], 0) / e.length * 1e5) / 1e5), ap = (e, t) => e[0] - t[0] || e[1] - t[1] || e[2] - t[2];
function bh(e, t) {
  const n = e.edges.map((s, r) => r);
  if (!t.unsteady)
    return n;
  const o = e.edges.map((s) => hl(s.points));
  return n.sort((s, r) => ap(o[s], o[r]) || e.edges[s].length - e.edges[r].length);
}
function Lx(e, t) {
  if (!t.unsteady)
    return e.faces;
  const n = e.faces.map(() => []);
  for (const s of e.edges)
    for (const r of s.faces)
      n[r].push(hl(s.points));
  const o = n.map((s, r) => s.length ? hl(s) : [...e.faces[r].point]);
  return e.faces.map((s, r) => r).sort((s, r) => ap(o[s], o[r]) || e.faces[s].area - e.faces[r].area).map((s) => e.faces[s]);
}
const Bx = (e, t) => [.../* @__PURE__ */ new Set([...e.keys(), ...t.keys()])].every((n) => e.get(n)?.color === t.get(n)?.color), Ux = (e) => e.length > 0 && e.length <= 1e3 && ![...e].some((t) => t.charCodeAt(0) < 32 || t.charCodeAt(0) === 127);
function cp(e, t, n = e.maxMemoryBytes) {
  const { kernel: o, kept: s } = MM(e);
  qd(o, t);
  const r = Object.freeze({ ...gd, smlib: o.version, licence: o.licence }), i = wr(o, void 0, s), a = (l, u) => {
    const f = Bn(l), h = ip(f, u);
    return i.warm(Sn(f, h)), { doc: f, targets: h };
  }, c = ({ doc: l, targets: u }, f = {}) => ({ doc: l, targets: u, solids: u.map((h) => {
    const d = Ia(o, l, h, { ...f, breps: i });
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
          const y = k2(o, b), w = o.massProperties(b), M = o.volume(b);
          return Sn(d, [m[g]]).some((x) => x.kind === "exact-feature") && F2(o, d.nodes[m[g]].name, b, M), { id: m[g], name: d.nodes[m[g]].name, volume: M, area: o.area(b), bounds: { min: [...y.min], max: [...y.max] }, centroid: [...w.centroid], solids: o.solidCount(b) };
        }) };
      });
    },
    edges(l, u, f = {}) {
      const h = Bn(l), d = [...new Set(u)];
      if (!d.length)
        throw new B("invalid-input", T("Name or select the bodies whose edges to list."));
      if (d.length > ro)
        throw new B("invalid-input", T`Exact commands are limited to ${ro} bodies.`);
      for (const m of d)
        if (!h.nodes[m] || !h.roots.includes(m) && !Object.values(h.nodes).some((p) => p.kind === "exact-feature" && p.source === m))
          throw new B("invalid-input", T`Unknown object id: ${m}`);
      return i.warm(Sn(h, d)), { kernel: r, bodies: d.map((m) => o.scope(() => {
        const p = us(), b = Lt(o, h, m, { named: !0, limits: f.limits, breps: i, notes: p }), g = o.topology(b);
        if (g.edges.length > Fi)
          throw new B("unsupported", T`${h.nodes[m].name} has ${g.edges.length} edges, more than ${Fi} can be listed. Fillet every edge or a face instead.`);
        const y = Qr(g);
        return { id: m, name: h.nodes[m].name, edges: bh(g, p).map((w, M) => {
          const x = g.edges[w], $ = y[w];
          return { number: M + 1, curve: x.curve, length: x.length, points: x.points.map((E) => [...E]), ...$.reference ? { reference: $.reference } : { unreferable: $.reason } };
        }) };
      })) };
    },
    edgeCurves(l, u, f, h = {}) {
      const d = Bn(l), [m] = u;
      if (u.length !== 1 || !d.roots.includes(m) || !f?.length)
        throw new B("invalid-input", T("Choose edges that go on from one another."));
      return i.warm(Sn(d, [m])), { kernel: r, ...o.scope(() => {
        const p = Lt(o, d, m, { named: !0, limits: h.limits, breps: i });
        return { pieces: Aw(o, p, zs(o, d, p, f)) };
      }) };
    },
    meetCurves(l, u, f = {}) {
      const h = Bn(l);
      if (u.length !== 2 || u[0] === u[1] || u.some((d) => !h.roots.includes(d)))
        throw new B("invalid-input", T("Name two bodies."));
      return i.warm(Sn(h, [...u])), { kernel: r, ...o.scope(() => {
        const [d, m] = u.map((p) => Lt(o, h, p, { named: !0, limits: f.limits, breps: i }));
        return { pieces: Sw(o, d, m) };
      }) };
    },
    layCurve(l, u, f, h = {}) {
      const d = Bn(l), [m] = u;
      if (u.length !== 1 || !d.roots.includes(m) || !f || !Array.isArray(f.path?.segments) || !f.path.segments.length || f.path.segments.length > _1)
        throw new B("invalid-input", T("Name one body and a line to lay onto it."));
      return i.warm(Sn(d, [m])), { kernel: r, ...o.scope(() => vw(o, Lt(o, d, m, { named: !0, limits: h.limits, breps: i }), f.path, [...f.down])) };
    },
    flatPatterns(l, u, f, h = {}) {
      const { doc: d, targets: m } = a(l, u);
      return { kernel: r, bodies: m.map((p) => o.scope(() => {
        const b = Lt(o, d, p, { named: !0, limits: h.limits, breps: i });
        try {
          return Gy(o, d, p, b, f);
        } catch (g) {
          if (to(g))
            throw g;
          const y = Cd(d, p), w = (v) => {
            try {
              return o.scope(() => {
                const A = Lt(o, d, v, { named: !0, limits: h.limits, breps: i });
                o.sheetMetal.flatPattern(A);
              }), !0;
            } catch (A) {
              if (to(A))
                throw A;
              return !1;
            }
          }, M = y.map(w), x = M.lastIndexOf(!0), $ = x >= 0 && x < y.length - 1 ? d.nodes[y[x + 1]] : void 0, E = g instanceof Error ? g.message : String(g);
          throw new B("invalid-input", $ ? T`${d.nodes[p].name} cannot be laid flat since ${$.name}: it changes the sheet in a way that has no flat form. Cut sheet metal with a cut-out (sheetmetal cut), straight through the sheet. (${E})` : T`${d.nodes[p].name} cannot be laid flat: it is not a sheet of one thickness with round bends. (${E})`);
        }
      })) };
    },
    edgeNames(l, u, f = {}) {
      const h = Bn(l);
      return i.warm(Sn(h, u)), { kernel: r, features: u.map((d) => o.scope(() => {
        const m = h.nodes[d];
        if (m?.kind !== "exact-feature")
          throw new B("invalid-input", T`${d} is not an exact feature`);
        const p = Eo(m, h).edges;
        if (!Ml(p))
          return { id: d };
        try {
          const b = us(), g = Lt(o, h, m.source, { named: !0, limits: f.limits, breps: i, notes: b }), y = p.group ? k1(o.topology(g), p.group, h) : ql(o, h, m, g, p.references, b), w = Qr(o.topology(g));
          return { id: d, references: y.map((M) => w[M].reference) };
        } catch (b) {
          if (to(b))
            throw b;
          return { id: d, problem: b instanceof Error ? b.message : String(b) };
        }
      })) };
    },
    featureDisplays(l, u, f = {}) {
      const h = Bn(l), d = u?.length ? [...new Set(u)] : N1(h);
      if (d.length > ro)
        throw new B("invalid-input", T`Exact commands are limited to ${ro} bodies.`);
      for (const m of d)
        if (h.nodes[m]?.kind !== "exact-feature" && h.nodes[m]?.kind !== "surface" && h.nodes[m]?.kind !== "loft" && h.nodes[m]?.kind !== "code")
          throw new B("invalid-input", T`${m} is not an exact feature`);
      return i.warm(Sn(h, d)), { kernel: r, features: d.map((m) => o.scope(() => {
        const p = { ...h, nodes: { ...h.nodes, [m]: { ...h.nodes[m], transform: Qe() } } }, b = aw(o, p, m, { solid: (g) => Lt(o, p, g, { limits: f.limits, breps: i }), cache: /* @__PURE__ */ new Map() });
        return b ? { id: m, name: h.nodes[m].name, display: { ...b.display, sourceKey: b.display.sourceKey }, volume: 0, area: b.area } : { id: m, name: h.nodes[m].name, ...fm(o, h, m, { ...f, breps: i }) };
      })) };
    },
    drawing(l, u, f = {}) {
      const { doc: h, targets: d } = a(l, u);
      return { kernel: r, ...hm(o, h, d, { limits: f.limits, breps: i, fatal: to }) };
    },
    section(l, u, f, h = {}) {
      const { doc: d, targets: m } = a(l, u);
      return { kernel: r, ...Om(o, d, m, f, { limits: h.limits, breps: i, fatal: to }) };
    },
    faces(l, u, f = {}, h = !1) {
      const d = Bn(l), m = [...new Set(u)];
      if (!m.length)
        throw new B("invalid-input", T("Name or select the bodies whose faces to list."));
      if (m.length > ro)
        throw new B("invalid-input", T`Exact commands are limited to ${ro} bodies.`);
      for (const g of m)
        if (!d.roots.includes(g))
          throw new B("invalid-input", T`Unknown object id: ${g}`);
      i.warm(Sn(d, m));
      const p = { triangles: rp }, b = (g, y, w) => {
        const M = o.bbox(g), x = Aa({ min: [...M.min], max: [...M.max] });
        let $ = xn(o, g, { tolerance: x, angleDeg: 15, faces: !0 });
        if ($?.bands && $.planarFallbacks && ($ = xn(o, g, { tolerance: x, angleDeg: 15, bands: !1, faces: !0 })), !$?.faceOf || $.indices.length / 3 > w.triangles)
          return {};
        w.triangles -= $.indices.length / 3;
        const E = new Map(y.map((S, I) => [S.name, I])), A = o.topology(g).faces.map((S) => S.name ? E.get(S.name) ?? -1 : -1);
        return { mesh: { positions: Float32Array.from($.positions), indices: Uint32Array.from($.indices), face: Int32Array.from($.faceOf, (S) => A[S] ?? -1) } };
      };
      return { kernel: r, bodies: m.map((g) => o.scope(() => {
        const y = us(), w = Lt(o, d, g, { named: !0, limits: f.limits, breps: i, notes: y }), M = /* @__PURE__ */ new Map(), x = o.topology(w), $ = Am(y);
        let E = 0;
        for (const S of Lx(x, y)) {
          if (!S.name || !Hn(S.name)) {
            E++;
            continue;
          }
          const I = M.get(S.name), N = $(S.name), _ = { name: S.name, ...N ? { old: N } : {}, surface: S.surface, area: S.area, point: [...S.point], normal: [...S.normal], ...S.radius !== void 0 ? { radius: S.radius } : {}, ...S.axis ? { axis: { origin: [...S.axis.origin], direction: [...S.axis.direction] } } : {} };
          I ? M.set(S.name, { ..._.area > I.area ? _ : I, area: I.area + _.area }) : M.set(S.name, _);
        }
        const v = [...M.values()];
        let A;
        if (x.edges.length <= Fi) {
          const S = Qr(x), I = Qr({ faces: x.faces.map((N) => ({ name: N.name && ($(N.name)?.name ?? N.name) })), edges: x.edges }, !0);
          A = bh(x, y).flatMap((N, _) => {
            const C = x.edges[N], P = S[N].reference;
            if (!P)
              return [];
            const k = I[N].reference, F = C.faces.map((D) => $(x.faces[D].name)), O = k && F.some(Boolean) ? { name: fc(k), sure: F.every((D) => !D || D.sure) } : void 0, R = { name: fc(P), ...O ? { old: O } : {}, number: _ + 1, length: C.length };
            if (C.curve === "line" && C.points.length >= 2) {
              const D = C.points[0], z = C.points[C.points.length - 1], L = [z[0] - D[0], z[1] - D[1], z[2] - D[2]], U = Math.hypot(L[0], L[1], L[2]);
              return U > 1e-12 ? [{ ...R, curve: "line", point: [D[0], D[1], D[2]], direction: [L[0] / U, L[1] / U, L[2] / U] }] : [];
            }
            return C.curve === "circle" && C.center && C.axis && C.radius !== void 0 ? [{ ...R, curve: "circle", point: [...C.center], direction: [...C.axis], radius: C.radius }] : [];
          });
        }
        return { id: g, name: d.nodes[g].name, faces: v, ...A ? { edges: A } : {}, unnamed: E, ...h ? b(w, v, p) : {} };
      })) };
    },
    importStep(l, u, f = {}) {
      const h = f.limits?.maxStepImportBytes;
      if (h !== void 0 && l.byteLength > h)
        throw new B("unsupported", rl(u) ? T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports IGES files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer.` : T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      return rl(u) ? { kernel: r, ...o.scope(() => Gm(o, l, u, f.progress)) } : { kernel: r, ...o.scope(() => ym(o, l, u, f.progress)) };
    },
    importFreecad(l, u, f = {}) {
      const h = f.limits?.maxStepImportBytes;
      if (h !== void 0 && l.byteLength > h)
        throw new B("unsupported", T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports FreeCAD files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer.`);
      const d = o.scope(() => {
        const p = wr(o, Number.MAX_SAFE_INTEGER);
        return Xm(o, l, u, { lower: (b, g, y) => {
          const w = Bn(b);
          return p.warm(Sn(w, [g])), Lt(o, w, g, { named: y, limits: f.limits, breps: p });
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
          if (to(p))
            throw p;
        }
      return { kernel: r, fragment: m, report: d.report, steps: d.steps };
    },
    importStepFeatures(l, u, f, h = {}) {
      const d = h.limits?.maxStepImportBytes;
      if (d !== void 0 && l.byteLength > d)
        throw new B("unsupported", T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(d / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      const m = o.scope(() => {
        const b = wr(o, Number.MAX_SAFE_INTEGER);
        return tp(o, l, u, { lower: (g, y, w) => {
          const M = Bn(g);
          return b.warm(Sn(M, [y])), Lt(o, M, y, { named: w, limits: h.limits, breps: b });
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
          if (to(b))
            throw b;
        }
      return { kernel: r, fragment: p, report: m.report, features: m.features, bodies: m.bodies };
    },
    stepEvidence(l, u = {}) {
      if ("bytes" in l) {
        const M = u.limits?.maxStepImportBytes;
        if (M !== void 0 && l.bytes.byteLength > M)
          throw new B("unsupported", T`${l.file} is ${(l.bytes.byteLength / 1048576).toFixed(1)} MiB; this device reads STEP files of up to ${Math.round(M / 1048576)} MiB.`);
        return { kernel: r, evidence: o.scope(() => ul(o, l.bytes, l.file)) };
      }
      const f = this.measure(l.doc, l.ids, u), h = f.bodies.map((M) => {
        const x = this.exportStep(l.doc, [M.id], u).step, $ = new TextEncoder().encode(x);
        return { id: M.id, bytes: $, evidence: o.scope(() => ul(o, $, M.name + ".step")) };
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
        file: { name: d, bytes: m.byteLength, sha256: xl(m), header: h[0].evidence.file.header },
        bodies: b,
        notes: h.flatMap((M) => M.evidence.notes),
        totals: { volumeMm3: b.reduce((M, x) => M + x.volumeMm3, 0), areaMm2: b.reduce((M, x) => M + x.areaMm2, 0), faces: b.reduce((M, x) => M + x.faces.total, 0), edges: b.reduce((M, x) => M + x.edges.total, 0) }
      }, y = (M, x) => Math.abs(M - x) / Math.max(Math.abs(M), 1e-12), w = f.bodies.map((M, x) => {
        const $ = b[x], E = y(M.volume, $.volumeMm3), v = y(M.area, $.areaMm2);
        return { id: M.id, name: M.name, volumeMm3: M.volume, readVolumeMm3: $.volumeMm3, areaMm2: M.area, readAreaMm2: $.areaMm2, volumeDeviation: E, areaDeviation: v, pass: $.valid && E <= La && v <= La };
      });
      return { kernel: r, evidence: { ...g, roundTrip: { tolerance: La, bodies: w, pass: w.every((M) => M.pass) } } };
    },
    exportStep(l, u, f) {
      const h = a(l, u);
      return o.scope(() => {
        const d = /* @__PURE__ */ new Map(), m = (A, S) => {
          const I = Da(A, S);
          if (![...I.values()].some((C) => C.color))
            return;
          const N = Lt(o, A, S, { named: !0, limits: f?.limits, breps: i }), _ = o.topology(N).faces.map((C) => C.name ? I.get(C.name)?.color : void 0);
          if (o.isValid(N))
            return d.set(N, _), N;
        }, { doc: p, targets: b, solids: g } = (() => {
          try {
            const A = c(h, f);
            return { ...A, solids: A.solids.map((S, I) => m(A.doc, A.targets[I]) ?? S) };
          } catch (A) {
            throw A instanceof Xs ? new Xs(A.bodyName, A.finding, A.wayOut, T("STEP export was stopped; nothing was written.")) : A;
          }
        })(), y = Dx(p, b);
        for (const [A, { source: S }] of y ?? [])
          Bx(Da(p, A), Da(p, S)) || y.delete(A);
        if (g.length > 1 && !y) {
          const A = g.reduce((I, N) => I + o.solidCount(N), 0), S = Bl(o).union(g[0], ...g.slice(1));
          if (o.solidCount(S) !== A) {
            for (let I = 0; I < g.length; I++)
              for (let N = I + 1; N < g.length; N++)
                if (o.solidCount(o.union(g[I], g[N])) < o.solidCount(g[I]) + o.solidCount(g[N]))
                  throw new B("unsupported", T`${p.nodes[b[I]].name} and ${p.nodes[b[N]].name} touch or overlap, so one STEP file would merge them. Export them separately or combine them first.`);
            throw new B("unsupported", T("Selected bodies touch or overlap, so one STEP file would merge them. Export them separately or combine them first."));
          }
        }
        const w = b.map((A, S) => {
          const I = { name: p.nodes[A].name, color: Rx(p.nodes[A].color) }, N = y?.get(A);
          return y ? N ? { ...I, solid: g[b.indexOf(N.source)], placement: N.placement } : { ...I, solid: g[S], placement: zx } : { ...I, solid: g[S] };
        }), M = [...new Set(w.map((A) => A.solid))], { step: x, lost: $ } = IM(o.exportStep(w, b.length > 1 && Ux(p.title) ? { product: p.title } : {}), M.map((A) => {
          const S = d.get(A);
          return { faces: S ? o.topology(A).faces : [], pieces: o.solidCount(A), ...S ? { colours: S } : {} };
        })), E = w.flatMap((A) => $.includes(M.indexOf(A.solid)) ? [A.name] : []), v = new TextEncoder().encode(x).byteLength;
        if (v > sp)
          throw new B("unsupported", T("The STEP file exceeds 64 MiB."));
        return { kernel: r, bodies: b.map((A) => ({ id: A, name: p.nodes[A].name })), step: x, bytes: v, ...E.length ? { plain: E } : {} };
      });
    }
  };
}
let bi;
function lp(e = {}) {
  const { mesh: t, ...n } = e;
  return bi ?? (bi = Promise.all([Qb(n), t ?? import("../dist-CN06UZJS.js").then((o) => o.createGeometryKernel())]).then(([o, s]) => cp(o, s), (o) => {
    throw bi = void 0, o;
  })), bi;
}
const jx = (e) => {
  if (!e.section)
    throw new B("invalid-input", T("Give the section axis and up to five cut positions."));
  return e.section;
}, yi = (e) => {
  const t = e.step?.bytes;
  if (t instanceof Uint8Array)
    return t;
  if (t instanceof ArrayBuffer)
    return new Uint8Array(t);
  throw new B("invalid-input", T("Give the STEP file to import."));
};
function Gx(e, t) {
  if (!t.freeform)
    throw new B("invalid-input", T("Give the cage to build."));
  const { cage: n, thickness: o, name: s } = t.freeform, r = op(e.kernel, n, { ...o !== void 0 ? { thickness: o } : {}, ...s ? { name: s } : {} });
  return { body: r.body, kind: r.kind, pieces: r.pieces, checks: r.checks, buildMs: r.timing.buildMs, checkMs: r.timing.checkMs };
}
function fp(e, t, n = 0, o = {}) {
  const s = performance.now();
  return { ...t.operation === "measure" ? { operation: "measure", ...e.measure(t.document, t.bodies, o) } : t.operation === "feature-display" ? { operation: "feature-display", ...e.featureDisplays(t.document, t.bodies, o) } : t.operation === "edge-names" ? { operation: "edge-names", ...e.edgeNames(t.document, t.bodies, o) } : t.operation === "flat-pattern" ? { operation: "flat-pattern", ...e.flatPatterns(t.document, t.bodies, t.flat ?? {}, o) } : t.operation === "edges" ? { operation: "edges", ...e.edges(t.document, t.bodies, o) } : t.operation === "drawing" ? { operation: "drawing", ...e.drawing(t.document, t.bodies, o) } : t.operation === "section" ? { operation: "section", ...e.section(t.document, t.bodies, jx(t), o) } : t.operation === "import-step" || t.operation === "import-iges" ? { operation: t.operation, ...e.importStep(yi(t), t.step.name, o) } : t.operation === "import-freecad" ? { operation: "import-freecad", ...e.importFreecad(yi(t), t.step.name, o) } : t.operation === "import-step-features" ? { operation: "import-step-features", ...e.importStepFeatures(yi(t), t.step.name, Object.keys(t.document.parametric?.parameters ?? {}), o) } : t.operation === "faces" ? { operation: "faces", ...e.faces(t.document, t.bodies, o, t.faceMesh === !0) } : t.operation === "edge-curves" ? { operation: "edge-curves", ...e.edgeCurves(t.document, t.bodies, t.along, o) } : t.operation === "meet-curves" ? { operation: "meet-curves", ...e.meetCurves(t.document, t.bodies, o) } : t.operation === "lay-curve" ? { operation: "lay-curve", ...e.layCurve(t.document, t.bodies, t.curve, o) } : t.operation === "freeform" ? { operation: "freeform", kernel: e.info, ...Gx(e, t) } : t.operation === "step-evidence" ? { operation: "step-evidence", ...e.stepEvidence(t.step ? { bytes: yi(t), file: t.step.name } : { doc: t.document, ids: t.bodies }, o) } : { operation: "export-step", ...e.exportStep(t.document, t.bodies, o) }, timing: { loadMs: n, runMs: performance.now() - s, memoryBytes: e.kernel.memory().heap } };
}
function Vx(e = {}) {
  const { limits: t, ...n } = e, o = { ...t && typeof t.maxMemoryBytes == "number" && typeof t.requestTimeoutMs == "number" ? am(t) : {}, ...n }, s = () => new Error(T("Request cancelled"));
  return {
    async run(r, i) {
      if (i?.aborted)
        throw s();
      const a = performance.now(), c = await lp(o), l = performance.now();
      if (i?.aborted || (await new Promise((f) => setTimeout(f, 0)), i?.aborted))
        throw s();
      const u = fp(c, r, l - a, { limits: t });
      if (i?.aborted)
        throw s();
      return u;
    }
  };
}
var Wx = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  CURVED_EDGE_WEIGHT: Gl,
  CrossCheckError: Xs,
  EXACT_KERNEL_ID: pd,
  EXACT_KERNEL_PACKAGE: dd,
  EXACT_KERNEL_VERSION: md,
  EXACT_LIMITS_DESKTOP: lM,
  EXACT_LIMITS_NONE: fM,
  EXACT_LIMITS_TABLET: rm,
  ExactKernelError: B,
  ExactLoweringError: Rs,
  IGES_ENTITY_NAMES: Lm,
  MANY_LOOPS: Ed,
  MAX_DRAWING_EDGES: Vc,
  MAX_DRAWING_FACES: Gc,
  MAX_DRAWING_TRIANGLES: sa,
  MAX_EXACT_BODIES: ro,
  MAX_IGES_BODIES: Ho,
  MAX_IGES_ENTITIES: tl,
  MAX_IGES_FACES: _i,
  MAX_IGES_IMPORT_BYTES: el,
  MAX_IGES_INSTANCES: nl,
  MAX_IGES_POLES: In,
  MAX_LISTED_EDGES: Fi,
  MAX_PICK_TRIANGLES: rp,
  MAX_POLYHEDRON_FACES: Bc,
  MAX_RECOGNISED_FACES: il,
  MAX_SECTION_EDGES: Qc,
  MAX_SECTION_PLANES: _m,
  MAX_STEP_BYTES: sp,
  MIN_EXACT_SEGMENTS: Lc,
  buildFreeform: op,
  cadScript: cM,
  checkExactFeatureCost: lm,
  checkedKernel: Bl,
  compareSolids: mn,
  compareWithMesh: Yd,
  createBrepCache: wr,
  createExactBackend: lp,
  createExactBackendFromKernel: cp,
  createInThreadExactHost: Vx,
  detectGridCreases: vm,
  displayMesh: zc,
  displayTessellation: On,
  drawingMeshTolerance: Aa,
  evaluateCadScript: aM,
  exactDrawingBody: um,
  exactDrawingData: hm,
  exactFeatureCost: cm,
  exactFeatureDisplay: fm,
  exactGuardSeconds: im,
  exactKernelIdentity: gd,
  exactKernelOptions: am,
  exactSectionData: Om,
  exactTargets: ip,
  faceNotes: us,
  facewiseMesh: xn,
  featureEdges: ql,
  guardKernel: qd,
  igesToStep: Um,
  importFreecadFile: Xm,
  importIgesBodies: Gm,
  importStepBodies: ym,
  importStepFeatures: tp,
  isFatalExactError: to,
  isGuarded: P2,
  isIgesFileName: rl,
  lowerCodeShape: co,
  lowerDocumentBody: Ia,
  lowerDocumentNode: Lt,
  readIges: Rm,
  readStoredBody: Lr,
  resolveExactLimits: uM,
  resolveFeatureEdges: zs,
  revolveProfile: Ul,
  runExactRequest: fp,
  sectionEdges: Cm,
  sketchProfile: Ps,
  stepFeatureReport: np,
  stepFileEvidence: ul,
  stepHoles: kx,
  storedBody: tn,
  triangulatePolygon: Ad
});
export {
  Kx as a,
  U1 as b,
  kn as c,
  X1 as d,
  Wx as e,
  J1 as i,
  i0 as p,
  Ma as r,
  q1 as s
};
