var Cm = Object.defineProperty;
var Om = (e, t, n) => t in e ? Cm(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Me = (e, t, n) => Om(e, typeof t != "symbol" ? t + "" : t, n);
import { t as T, d_ as Uu, d$ as Fm, bi as Rm, J as us, e0 as Dm, e1 as Ue, e2 as Xs, e3 as _o, e4 as ga, e5 as Rt, e6 as ba, e7 as tn, e8 as zm, e9 as Lm, ea as Bm, eb as Um, ec as _l, ed as jm, ee as dn, ef as Co, eg as zn, eh as Kn, ei as Gm, ej as ya, ek as Ma, el as Vm, em as Xm, u as Bt, en as Ha, eo as Ms, ep as Ka, eq as Wc, dG as mn, er as Ho, es as ai, et as ao, eu as Hm, ev as Km, ew as Mo, ex as $i, ey as qc, ez as Cl, eA as wa, eB as Lr, eC as Us, eD as Wm, eE as kr, eF as co, eG as Wa, eH as ju, eI as qm, eJ as Gu, eK as Vu, eL as Ym, eM as Pr, eN as Zm, eO as Br, eP as Jm, eQ as Qm, eR as ep, eS as tp, eT as Xu, eU as Hu, eV as np, eW as Yc, eX as op, eY as sp, eZ as Gt, e_ as pr, e$ as Ku, f0 as Wu, f1 as qu, aI as gr, aG as Yu, E as Ji, f2 as Zu, cX as rp, f3 as Ol, f4 as br, f5 as Fl, f6 as ip, cV as ap, dZ as cp, f7 as Qi, f8 as lp, bQ as Rl, f9 as ea, bq as Qe, fa as Ju, fb as Qu, fc as qa, aH as fp, fd as tr, dc as up, fe as Ei, ff as Nr, O as ta, fg as Si, fh as Ya, fi as hp, fj as eh, fk as dp, fl as mp, aF as pp, fm as wo, fn as gp, fo as Zs, bS as Ai, cQ as Zc, fp as bp, fq as yp, fr as Mp, fs as wp, ft as th, fu as Dl, fv as va, fw as zl, fx as vp, fy as xp, fz as $p, fA as Ep, fB as Sp, fC as Ap, fD as Tp, L as Za, fE as Ip, fF as kp, fG as Pp, bJ as nr, fH as Np, fI as _p, fJ as Jc, A as Cp, dV as Op, dC as Fp, dE as Rp, de as Qc, X as ye, fK as el, dU as Dp, dA as zp, fL as na, cr as Ll, fM as nh, fN as Bl, fO as Lp, fP as Bp, fQ as Ul, bC as xa, F as Ln, fR as Ur, fS as Up, fT as jp, fU as Gp, bR as Vp, e as Xp } from "../geometry.worker-BPPNxvyh.js";
const Hp = 1, $a = 1e-6, jr = (e) => [...e.matchAll(/'((?:[^']|'')*)'/g)].map((t) => t[1].replace(/''/g, "'"));
function Kp(e) {
  const t = /HEADER\s*;([\s\S]*?)ENDSEC\s*;/i.exec(e.slice(0, 65536))?.[1] ?? "", n = (f) => new RegExp(`${f}\\s*\\(([\\s\\S]*?)\\)\\s*;`, "i").exec(t)?.[1], o = n("FILE_DESCRIPTION"), s = n("FILE_NAME"), r = n("FILE_SCHEMA"), i = s ? jr(s) : [], a = o ? jr(o) : [], c = (f, h) => h && h.trim() ? { [f]: h.trim().slice(0, 200) } : {}, l = s ? [...s.matchAll(/\(([^()]*)\)/g)].map((f) => f[0]) : [], u = s ? jr(s.replace(/\([^()]*\)/g, "")) : [];
  return {
    schema: r ? jr(r).map((f) => f.trim()).filter(Boolean) : [],
    ...c("description", a[0]),
    ...c("name", i[0]),
    ...c("timestamp", i[1]),
    ...l.length >= 2 ? { ...c("preprocessor", u[2]), ...c("originatingSystem", u[3]) } : {}
  };
}
const Sn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Hs = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], on = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], or = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Wp = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ja = (e) => Math.hypot(e[0], e[1], e[2]), Ko = (e) => or(e, 1 / (Ja(e) || 1)), tl = (e) => (e.surface === "cylinder" || e.surface === "cone") && !!e.axis;
function qp(e, t, n) {
  const { m: o, d: s } = Uu(e, t, n.face), r = n.at ?? [0, 0, 0];
  return [0, 1, 2].map((i) => o[3 * i] * r[0] + o[3 * i + 1] * r[1] + o[3 * i + 2] * r[2] + s[i]);
}
function Yp(e, t, n, o) {
  const s = Uu(e, t, n.name), r = [o.point[0], o.point[1], o.point[2]];
  if (!tl(n))
    return { ...Fm(s, o), origin: r };
  const i = Ko(o.normal), a = s.m, c = Ko(n.axis.direction), l = [0, 1, 2].map((d) => a[d] * c[0] + a[3 + d] * c[1] + a[6 + d] * c[2]), u = [2, 0, 1].reduce((d, m) => Math.abs(l[m]) > Math.abs(l[d]) + 1e-6 ? m : d), f = Ko(on(c, i, -Sn(c, i))), h = l[u] < 0 ? or(f, -1) : f;
  return { origin: r, u: Ko(Wp(h, i)), v: h, n: i };
}
function Zp(e, t) {
  if (!tl(e))
    throw new Error(T("Only a cylinder or cone can be unrolled."));
  const { origin: n, u: o, v: s, n: r } = t, { origin: i } = e.axis, a = Ko(e.axis.direction), c = Hs(n, i), l = on(i, a, Sn(c, a)), u = Hs(n, l), f = Ja(u), h = Ko(u), d = Sn(r, h) > 0 ? 1 : -1, m = (E) => {
    const x = Hs(E, i);
    return Math.atan2(Sn(x, o), Sn(x, h));
  };
  if (Math.abs(Sn(a, r)) < 1e-9)
    return { at: (E, x, A) => {
      const S = E / f, I = f + d * A;
      return on(on(on(l, s, x), h, I * Math.cos(S)), o, I * Math.sin(S));
    }, back: (E) => [m(E) * f, Sn(Hs(E, l), s)], round: () => 2 * Math.PI * f, bend: () => d / f };
  const p = Math.abs(Sn(r, a)), b = Math.sqrt(1 - p * p), g = f / p, M = Sn(s, h) < 0 ? 1 : -1, y = M * g, w = or(Ko(on(s, h, -Sn(s, h))), -M), v = on(n, s, y), $ = (E, x) => {
    const A = (y - x) * M;
    return { l: Math.hypot(E, A), a: Math.atan2(E, A) / p };
  };
  return {
    at: (E, x, A) => {
      const { l: S, a: I } = $(E, x), P = on(or(h, Math.cos(I)), o, Math.sin(I));
      return on(on(on(v, w, S * b), P, S * p), on(or(P, b), w, -p), d * A);
    },
    back: (E) => {
      const x = m(E) * p, A = Hs(E, v), S = Sn(A, w), I = Ja(on(A, w, -S)), P = S * b + I * p;
      return [P * Math.sin(x), y - M * P * Math.cos(x)];
    },
    round: (E) => 2 * Math.PI * p * Math.abs(y - E),
    bend: (E) => d * b / (p * Math.max(1e-9, Math.abs(y - E))),
    tip: y
  };
}
function Jp(e, ...t) {
  const n = /* @__PURE__ */ new Set(), o = (f) => {
    n.has(f) || !e.nodes[f] || (n.add(f), us(e.nodes[f]).forEach(o));
  };
  t.forEach(o);
  const { joints: s, tracers: r, drawings: i, assembly: a, modelSource: c, ...l } = e, u = [...n].flatMap((f) => {
    const h = e.nodes[f];
    return h.kind === "instance" && !t.includes(h.source) ? [h.source] : h.kind === "loft" ? Rm(h).filter((d) => !t.includes(d)) : [];
  });
  return {
    ...l,
    roots: [...t, ...new Set(u)],
    nodes: Object.fromEntries([...n].map((f) => [f, e.nodes[f]])),
    ...e.parametric ? { parametric: { ...e.parametric, bindings: e.parametric.bindings.filter((f) => n.has(f.nodeId)) } } : {}
  };
}
const Ks = (e, t) => e.map((n, o) => n - t[o]), Gr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], jl = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function Qp(e, t) {
  const n = (s) => [t.positions[3 * s], t.positions[3 * s + 1], t.positions[3 * s + 2]];
  let o = 1 / 0;
  for (let s = 0; s < t.indices.length; s += 3) {
    const r = [n(t.indices[s]), n(t.indices[s + 1]), n(t.indices[s + 2])], i = jl(Ks(r[1], r[0]), Ks(r[2], r[0])), a = Math.hypot(...i);
    if (a < 1e-18)
      continue;
    let c = !0;
    for (let l = 0; l < 3; l++) {
      const u = r[l], f = Ks(r[(l + 1) % 3], u), h = Ks([...e], u);
      Gr(jl(f, h), i) < 0 && (c = !1);
      const d = Math.max(0, Math.min(1, Gr(h, f) / (Gr(f, f) || 1)));
      o = Math.min(o, Math.hypot(...h.map((m, p) => m - d * f[p])));
    }
    c && (o = Math.min(o, Math.abs(Gr(Ks([...e], r[0]), i)) / a));
  }
  return o;
}
const rt = (e) => Number(e.toFixed(9)) + 0, Oo = (e) => {
  for (; ; ) {
    const t = Math.random().toString(36).slice(2, 8);
    if (t.length === 6 && !e(t))
      return t;
  }
}, ho = (e) => /^([0-9a-z]{6})x\d+$/.exec(e)?.[1] ?? e, Gl = (e) => ({ kind: "drawing", id: e, points: {}, curves: [] });
function Vl(e) {
  const t = {};
  for (const n in e.points)
    t[n] = [e.points[n][0], e.points[n][1]];
  return { ...e, points: t, curves: e.curves.map((n) => ({ ...n })), ...e.rules ? { rules: e.rules.map((n) => n.kind === "fix" ? { ...n, at: [n.at[0], n.at[1]] } : { ...n }) } : {}, ...e.areas ? { areas: structuredClone(e.areas) } : {}, ...e.made ? { made: structuredClone(e.made) } : {} };
}
class e1 {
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
    const n = Vl(t);
    this.id = n.id, this.points = n.points, this.curves = n.curves, this.rules = n.rules ?? [], this.areas = n.areas, this.made = n.made ?? [];
  }
  get profile() {
    return Vl({ kind: "drawing", id: this.id, points: this.points, curves: this.curves, ...this.rules.length ? { rules: this.rules } : {}, ...this.areas?.length ? { areas: this.areas } : {}, ...this.made.length ? { made: this.made } : {} });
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
    const n = Oo((o) => Object.hasOwn(this.points, o));
    return this.points[n] = [rt(t[0]), rt(t[1])], n;
  }
  newCurve() {
    return Oo((t) => this.curves.some((n) => n.id === t));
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
  rule(t, n = Oo((o) => this.rules.some((s) => ho(s.id) === o))) {
    const o = (r) => {
      const { id: i, value: a, at: c, ...l } = r, u = [l.a, l.b].filter(Boolean).sort();
      return JSON.stringify([l.kind, ...u, l.point, l.curve, l.about]);
    }, s = this.rules.find((r) => o(r) === o(t));
    return s ? ("value" in t && "value" in s && (s.value = t.value), s.id) : (this.rules.push({ id: n, ...t }), n);
  }
  /** Changes a size, and the sizes that belong to it. */
  setValue(t, n) {
    const o = ho(t);
    for (const s of this.rules)
      ho(s.id) === o && "value" in s && (s.value = n);
  }
  removeRule(t) {
    const n = ho(t);
    this.rules = this.rules.filter((o) => ho(o.id) !== n), this.prune();
  }
  /** Takes away what nothing uses any more: rules about parts that are gone, then points without a curve or a use. */
  prune() {
    const t = new Set(this.curves.map((o) => o.id));
    this.rules = this.rules.filter((o) => {
      const { points: s, curves: r } = Xs(o);
      return s.every((i) => Object.hasOwn(this.points, i)) && r.every((i) => t.has(i));
    }), this.pruneMakers();
    const n = /* @__PURE__ */ new Set([...this.curves.flatMap(_o), ...this.made.flatMap(ga)]);
    for (let o = !0; o; ) {
      o = !1;
      for (const s of Object.keys(this.points)) {
        if (n.has(s))
          continue;
        const r = this.rules.filter((a) => Xs(a).points.includes(s)), i = r.filter((a) => a.kind === "on").length;
        i >= 2 && r.length > i || (delete this.points[s], this.rules = this.rules.filter((a) => !r.includes(a)), o = !0);
      }
    }
  }
  remove(t) {
    const n = new Set(t);
    for (const o of this.made)
      if (o.kind === "curve" && !Rt(this, o.id).some((s) => n.has(s.id))) {
        const s = o.through.filter((r) => !n.has(r));
        s.length < o.through.length && s.length >= (o.closed ? 3 : 2) && (o.handles = o.handles?.filter((r, i) => !n.has(o.through[i])), o.through = s);
      }
    for (const o of this.made)
      if (Rt(this, o.id).some((s) => n.has(s.id))) {
        if (o.kind === "face") {
          for (const s of Rt(this, o.id))
            n.has(s.id) && (o.edges[ba(s.id)] = null);
          for (const s of Rt(this, o.id))
            o.edges[ba(s.id)] || n.add(s.id);
          continue;
        }
        for (const s of Rt(this, o.id))
          n.add(s.id);
        if (o.kind === "curve" || o.kind === "text")
          for (const s of ga(o))
            this.curves.some((r) => tn(this, r.id) !== o && _o(r).includes(s)) || (this.rules = this.rules.filter((r) => !(r.kind === "fix" && r.point === s)));
      }
    this.curves = this.curves.filter((o) => !n.has(o.id) && !_o(o).some((s) => n.has(s))), this.rules = this.rules.filter((o) => !n.has(o.id)), this.prune();
  }
  /** Two points become one. */
  merge(t, n) {
    if (t === n)
      return;
    if (tn(this, n)) {
      if (tn(this, t))
        return;
      [t, n] = [n, t];
    }
    const o = (s) => s === n ? t : s;
    this.curves = this.curves.map((s) => s.kind === "circle" ? { ...s, center: o(s.center) } : { ...s, from: o(s.from), to: o(s.to) }).filter((s) => s.kind === "circle" || s.from !== s.to), this.rules = this.rules.map((s) => {
      const r = { ...s };
      if (Xs(s).points.length)
        for (const i of ["a", "b", "point"])
          r[i] === n && (r[i] = t);
      return r;
    }).filter((s) => !("a" in s && s.a === s.b)), this.rules = this.rules.filter((s) => !((s.kind === "on" || s.kind === "midpoint" || s.kind === "line-distance") && _o(this.curves.find((r) => r.id === s.curve) ?? { kind: "line", from: "", to: "" }).includes(s.point)));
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
    return tn(this, t) ?? this.made.find((n) => n.id === t);
  }
  newMaker() {
    return Oo((t) => this.made.some((n) => n.id === t) || this.curves.some((n) => n.id.startsWith(t)));
  }
  /** Works out again what is made of what has changed. */
  remake(t) {
    this.take(zm(this.profile, t));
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
    this.made = this.made.filter((o) => !t.size || !this.curves.some((s) => tn({ made: [o] }, s.id)) && !((o.kind === "rows" || o.kind === "round") && o.of.some((s) => t.has(s) || this.made.some((r) => r.id === s))) ? !1 : (o.kind === "rows" || o.kind === "round") && (o.of = o.of.filter((s) => t.has(s) || this.made.some((r) => r.id === s && !n.includes(s))), !o.of.length) ? (n.push(o.id), !1) : ga(o).every((s) => Object.hasOwn(this.points, s)));
  }
  /** The lines stay, what made them goes: from now on they are lines like others. */
  release(t) {
    const n = this.maker(t);
    if (n) {
      for (const o of this.made)
        (o.kind === "rows" || o.kind === "round") && o.of.includes(n.id) ? o.of = o.of.flatMap((s) => s === n.id ? Rt(this, s).map((r) => r.id) : [s]) : o.kind === "text" && o.along?.includes(n.id) && (o.along = o.along.flatMap((s) => s === n.id ? Rt(this, s).map((r) => r.id) : [s]));
      this.made = this.made.filter((o) => o !== n);
    }
  }
  /** Curves chosen for a maker: a maker of which all is chosen by its name, so that it may change later. */
  sourcesOf(t) {
    const n = /* @__PURE__ */ new Set();
    for (const s of t) {
      const r = tn(this, s);
      n.add(r && Rt(this, r.id).every((i) => t.includes(i.id)) ? r.id : s);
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
    return this.made.push({ id: i, kind: "curve", through: [...t], ...o ? { closed: !0 } : {}, ...s ? { handles: s } : {} }), this.remake(n), r && this.setConstruction(Rt(this, i).map((a) => a.id), !0), i;
  }
  /** The handles of a curve as they are, also those that follow by themselves. */
  handles(t) {
    const n = this.maker(t);
    return n?.kind === "curve" ? Lm(n.through.map((o) => this.points[o]), n.handles, !!n.closed) : [];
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
    const c = { at: [...this.points[t]], size: i(s.size), angle: i(s.angle, "deg") }, l = Bm(a, r, c);
    if (!l.curves.length)
      throw new Error(T("Enter text containing visible characters"));
    const u = Rt(this, a)[0]?.construction, f = { id: a, kind: "text", at: t, ...s, drawn: c, ...n?.length ? { along: [...n], ...o ? { flip: !0 } : {}, letters: Um(r, c) } : {} }, h = this.made.findIndex((m) => m.id === a);
    if (h < 0 ? this.made.push(f) : this.made[h] = f, h >= 0 && n?.some((m) => this.made.findIndex((p) => p.id === m) > h)) {
      const m = /* @__PURE__ */ new Set([a]);
      for (let p = 0; p < m.size; ) {
        p = m.size;
        for (const b of this.made)
          (b.kind === "rows" || b.kind === "round") && b.of.some((g) => m.has(g) || m.has(tn(this, g)?.id ?? "")) && m.add(b.id);
      }
      this.made = [...this.made.filter((p) => !m.has(p.id)), ...this.made.filter((p) => m.has(p.id))];
    }
    if (u)
      for (const m of l.curves)
        m.construction = !0;
    const d = this.profile;
    return _l(d, a, l), this.take(d), this.remake(i), a;
  }
  /** The line that text at this place follows: the one it lies on or, at an end, the only one that ends there. */
  lineAt(t) {
    const n = t.point ? this.at(t.point).map((s) => s.id) : t.middle ? [t.middle] : t.on ?? [], o = [...new Set(n.flatMap((s) => {
      const r = tn(this, s);
      return !this.curves.some((i) => i.id === s) || r?.kind === "text" ? [] : r?.kind === "curve" ? [r.id] : [s];
    }))];
    return o.length === 1 ? o : void 0;
  }
  /** Edges of the face as lines that follow the body. `lines` gives the curves of an edge; returned: the curves of each added edge. */
  useFaceEdges(t, n, o) {
    const s = (u) => Ha(u);
    let r = this.made.find((u) => u.kind === "face" && u.body === o?.body && u.edges.every((f) => !f || !!n(f)));
    r || (r = { id: this.newMaker(), kind: "face", edges: [] }, this.made.push(r)), o && Object.assign(r, { body: o.body, place: [...o.place], was: o.was });
    const i = t.map((u) => {
      const f = r.edges.findIndex((h) => h && s(h) === s(u));
      return f >= 0 ? f : r.edges.push(u) - 1;
    }), a = new Set(this.curves.filter((u) => u.construction).map((u) => u.id)), c = this.profile, l = jm(r.id, r.edges.map((u) => u ? n(u) : void 0));
    for (const u of l.curves)
      a.has(u.id) && (u.construction = !0);
    return _l(c, r.id, l), this.take(c), i.map((u) => Rt(this, r.id).filter((f) => ba(f.id) === u).map((f) => f.id));
  }
  /** One more point on a curve with handles, where it is met; its shape stays nearly the same. */
  addThrough(t, n, o) {
    const s = this.maker(t);
    if (s?.kind !== "curve")
      return;
    const r = Rt(this, s.id), i = r.map((l, u) => ({ i: u, n: Co(dn(this, l) ?? { type: "line", a: [1e9, 0], b: [1e9, 1] }, n), s: dn(this, l) })).filter((l) => l.s).sort((l, u) => l.n.d - u.n.d)[0];
    if (!i?.s)
      return;
    const a = Math.floor(i.i / (r.length / (s.closed ? s.through.length : s.through.length - 1))), c = this.point(zn(i.s, i.n.u));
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
    const s = Ue(t, n), r = Math.atan2(n[1] - t[1], n[0] - t[0]), i = this.circle(this.point(t), s, !0), a = Array.from({ length: o }, (l, u) => this.point(u ? [t[0] + s * Math.cos(r + u * Kn / o), t[1] + s * Math.sin(r + u * Kn / o)] : n)), c = a.map((l, u) => this.line(l, a[(u + 1) % o]));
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
      const { middle: m, bulges: p } = Gm(s[d], s[(d + 1) % r], l[d], l[(d + 1) % r]), b = this.point(m);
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
    const r = (n[0] - t[0]) / s, i = (n[1] - t[1]) / s, a = 16, c = (u, f) => [u * r - f * i, u * i + f * r], l = Array.from({ length: a }, (u, f) => f * Kn / a);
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
      const s = dn(this, t);
      if (s?.type === "arc") {
        const r = Co(s, this.points[o]).u;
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
    const [r, i] = this.corner(t), a = this.points[t], c = [r, i].map((b) => dn(this, b)), l = (b) => b.type === "line" ? [1, -1].map((g) => {
      const M = Ue(b.a, b.b), y = -(b.b[1] - b.a[1]) / M * n * g, w = (b.b[0] - b.a[0]) / M * n * g;
      return { type: "line", a: [b.a[0] + y, b.a[1] + w], b: [b.b[0] + y, b.b[1] + w] };
    }) : [b.radius + n, Math.abs(b.radius - n)].filter((g) => g > 1e-6).map((g) => ({ ...b, radius: g }));
    let u;
    for (const b of l(c[0]))
      for (const g of l(c[1]))
        for (const M of ya(b, g)) {
          const y = c.map((w) => {
            const v = Co(w, M);
            return Math.abs(v.d - n) < 1e-6 && v.u > 1e-9 && v.u < 0.999999999 ? zn(w, v.u) : void 0;
          });
          y[0] && y[1] && (!u || Ue(M, a) < u.d) && (u = { c: M, touch: y, d: Ue(M, a) });
        }
    if (!u)
      throw new Error(T`A radius of ${n} mm does not fit in this corner.`);
    const [f, h] = u.touch.map((b) => this.point(b)), d = Math.atan2(u.touch[0][1] - u.c[1], u.touch[0][0] - u.c[0]);
    let m = Math.atan2(u.touch[1][1] - u.c[1], u.touch[1][0] - u.c[0]) - d;
    m > Math.PI && (m -= Kn), m < -Math.PI && (m += Kn), this.endAt(r, r.from === t ? "from" : "to", f), this.endAt(i, i.from === t ? "from" : "to", h);
    const p = this.arc(f, h, Math.tan(m / 4));
    return this.keepsCorner(t, r.id, i.id), this.rule({ kind: "tangent", a: r.id, b: p }), this.rule({ kind: "tangent", a: i.id, b: p }), this.rule({ kind: "radius", curve: p, value: o }, s), this.prune(), p;
  }
  /** Several corners with one radius that is changed as one. */
  fillets(t, n, o = n) {
    const s = Oo((r) => this.rules.some((i) => ho(i.id) === r));
    return t.map((r, i) => this.fillet(r, n, o, `${s}x${i}`));
  }
  /** Cuts a corner off, `size` along both sides. */
  chamfer(t, n, o = n) {
    const [s, r] = this.corner(t), i = this.points[t], a = [s, r].map((u) => {
      const f = dn(this, u);
      if (f.type !== "line")
        throw new Error(T("A bevel goes between two straight lines."));
      if (Ue(f.a, f.b) <= n + 1e-6)
        throw new Error(T`A bevel of ${n} mm does not fit in this corner.`);
      const h = u.from === t ? f.b : f.a, d = Ue(i, h);
      return this.point([i[0] + (h[0] - i[0]) * n / d, i[1] + (h[1] - i[1]) * n / d]);
    });
    this.endAt(s, s.from === t ? "from" : "to", a[0]), this.endAt(r, r.from === t ? "from" : "to", a[1]);
    const c = this.line(a[0], a[1]), l = Oo((u) => this.rules.some((f) => ho(f.id) === u));
    return this.keepsCorner(t, s.id, r.id), a.forEach((u, f) => this.rule({ kind: "distance", a: t, b: u, value: o }, `${l}x${f}`)), c;
  }
  /** Where other curves cut this one (0 to 1 along it), its ends left out. */
  cutsOf(t, n) {
    const o = dn(this, this.curve(t));
    if (!o)
      return [];
    const s = o.type === "arc" && o.full, r = [];
    for (const i of n) {
      if (i.id === t)
        continue;
      const a = dn(this, i);
      if (!a)
        continue;
      const c = ya(o, a).filter((l) => Co(a, l).d < 1e-5);
      (a.type === "line" || !a.full) && c.push(zn(a, 0), zn(a, 1));
      for (const l of c) {
        const u = Co(o, l);
        u.d < 1e-5 && (s || u.u > 1e-6 && u.u < 1 - 1e-6) && !r.some((f) => Math.abs(f.u - u.u) < 1e-6) && r.push({ u: u.u, by: i });
      }
    }
    return r.sort((i, a) => i.u - a.u);
  }
  /** Which stretch of a curve `trim` would take away at a place (0 to 1 along it; the end may pass 1 on a circle). */
  trimSpan(t, n, o = []) {
    const s = this.curve(t), r = dn(this, s);
    if (!r)
      return;
    const i = this.cutsOf(t, [...this.curves.filter((c) => !c.construction), ...o]).map((c) => c.u), a = Co(r, n).u;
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
    const s = this.curve(t), r = dn(this, s), i = this.trimSpan(t, n, o);
    if (!r || !i || i.from <= 0 && i.to >= 1) {
      this.remove([t]);
      return;
    }
    const a = this.cutsOf(t, this.curves.filter((p) => !p.construction)), c = (p) => a.find((b) => Math.abs(b.u - p % 1) < 1e-6)?.by, l = (p) => {
      const b = this.point(zn(r, p % 1)), g = c(p);
      return g && !_o(g).includes(b) && this.rule({ kind: "on", point: b, curve: g.id }), b;
    };
    if (s.kind === "circle") {
      const p = l(i.to), b = l(i.from), g = Math.tan(Kn * (1 - (i.to - i.from)) / 4);
      this.curves = this.curves.map((M) => M.id === t ? { id: t, kind: "arc", from: p, to: b, bulge: g, ...M.construction ? { construction: !0 } : {} } : M), this.prune();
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
    const o = this.open(t), s = dn(this, o), r = Co(s, n).u;
    if (r < 1e-6 || r > 1 - 1e-6)
      throw new Error(T("Choose a place between the ends of the line."));
    const i = this.point(zn(s, r)), { to: a } = o;
    return o.to = i, o.kind === "arc" && s.type === "arc" ? (o.bulge = Math.tan(s.sweep * r / 4), this.arc(i, a, Math.tan(s.sweep * (1 - r) / 4), o.construction)) : this.line(i, a, o.construction), this.rules = this.rules.filter((c) => Ma(this.profile, c, (l) => typeof l == "number" ? l : NaN) < 1e-5 || "value" in c && typeof c.value == "string"), this.prune(), i;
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
    const s = Oo((g) => this.rules.some((M) => ho(M.id) === g)), r = this.curve(t[0]);
    if (r.kind === "circle") {
      const g = r.radius - n;
      if (g < 5e-3)
        throw new Error(T("This offset leaves nothing. Try a smaller distance."));
      const M = this.circle(r.center, g);
      return this.sized(r, g, o, s, n), [M];
    }
    const i = t.map((g) => this.open(g)), a = i.length, c = (g, M) => [g.from, g.to].find((y) => y === M.from || y === M.to), l = a === 1 ? i[0].from : (() => {
      const g = c(i[0], i[1]);
      return a === 2 && [i[1].from, i[1].to].includes(i[0].from) && [i[1].from, i[1].to].includes(i[0].to) ? i[0].from : i[0].from === g ? i[0].to : i[0].from;
    })(), u = [];
    let f = l;
    for (const g of i) {
      const M = g.from === f, y = M ? g.to : g.from;
      u.push({ c: g, on: M, a: f, b: y }), f = y;
    }
    const h = f === l && a > 1, d = u.map(({ c: g, on: M, a: y, b: w }) => {
      const v = this.points[y], $ = this.points[w], E = dn(this, g);
      if (E.type === "line") {
        const S = Ue(v, $), I = -($[1] - v[1]) / S * n, P = ($[0] - v[0]) / S * n;
        return { type: "line", a: [v[0] + I, v[1] + P], b: [$[0] + I, $[1] + P] };
      }
      const x = M ? E.sweep : -E.sweep, A = E.radius - n * Math.sign(x);
      if (A < 5e-3)
        throw new Error(T("This offset leaves nothing. Try a smaller distance."));
      return { type: "arc", center: E.center, radius: A, start: M ? E.start : E.start + E.sweep, sweep: x, full: !1 };
    }), m = (g, M) => {
      const y = d[g], w = d[M], v = zn(y, 1), $ = zn(w, 0);
      if (Ue(v, $) < 1e-6)
        return v;
      const E = (A) => A.type === "arc" ? { ...A, full: !0 } : A, x = ya(E(y), E(w)).sort((A, S) => Ue(A, v) + Ue(A, $) - Ue(S, v) - Ue(S, $))[0];
      if (!x || Ue(x, v) > 40 * Math.abs(n))
        throw new Error(T("These lines cannot be offset that far."));
      return x;
    }, p = [];
    for (let g = 0; g <= a; g++)
      p.push(g === 0 ? h ? m(a - 1, 0) : zn(d[0], 0) : g === a ? h ? p[0] : zn(d[a - 1], 1) : m(g - 1, g));
    d.forEach((g, M) => {
      const y = p[M], w = p[M + 1];
      if (g.type === "line" ? (w[0] - y[0]) * (g.b[0] - g.a[0]) + (w[1] - y[1]) * (g.b[1] - g.a[1]) <= 1e-9 : Ue(y, w) < 1e-6)
        throw new Error(T("This offset leaves nothing. Try a smaller distance."));
    });
    const b = p.map((g, M) => M === a && h ? "" : this.point(g));
    return h && (b[a] = b[0]), d.map((g, M) => {
      const y = u[M].c;
      if (g.type === "line") {
        const E = this.line(b[M], b[M + 1]);
        return this.rule({ kind: "parallel", a: y.id, b: E }), this.rule({ kind: "line-distance", point: b[M], curve: y.id, value: o }, `${s}x${M}`), E;
      }
      const w = (E) => Math.atan2(E[1] - g.center[1], E[0] - g.center[0]);
      let v = w(p[M + 1]) - w(p[M]);
      for (; v * Math.sign(g.sweep) <= 0; )
        v += Kn * Math.sign(g.sweep);
      for (; Math.abs(v) > Kn; )
        v -= Kn * Math.sign(v);
      const $ = this.arc(b[M], b[M + 1], Math.tan(v / 4));
      return this.rule({ kind: "concentric", a: y.id, b: $ }), $;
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
        const u = Rt(this, l.id);
        if (l.kind !== "text" && l.kind !== "curve" || !u.length || !u.every((d) => t.includes(d.id)))
          continue;
        const f = this.newMaker(), h = (d) => {
          if (tn(this, d) !== l)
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
        const u = Xs(l);
        if (l.kind === "fix" || !u.points.every((d) => s.has(d)) || !u.curves.every((d) => r.has(d)))
          continue;
        const f = { ...l };
        delete f.id;
        for (const d of ["a", "b", "point", "curve", "about"]) {
          const m = f[d];
          typeof m == "string" && (f[d] = (u.points.includes(m) ? s : r).get(m) ?? m);
        }
        const h = { ...f };
        Ma(this.profile, h, (d) => typeof d == "number" ? d : NaN) < 1e-5 && this.rule(f);
      }
    return { curves: r, points: s };
  }
  /** The other side of a line; both sides stay the same. */
  mirror(t, n) {
    const o = dn(this, this.curve(n));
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
      const d = tn(this, h);
      return d ? [[d.id, d]] : [];
    }));
    if (r.size) {
      const h = n([0, 0]), d = (M, y) => {
        const w = n([M, y]);
        return [w[0] - h[0], w[1] - h[1]];
      }, m = d(1, 0), p = Math.atan2(m[1], m[0]) * 180 / Math.PI;
      t = t.filter((M) => !tn(this, M));
      const b = /* @__PURE__ */ new Set();
      for (const M of r.values()) {
        if (M.kind === "text" && !o.turned) {
          b.add(M.at);
          const w = o.value ?? ((v) => Number(v));
          s !== 1 && (M.size = rt(w(M.size) * s)), Math.abs(p) > 1e-9 && (M.angle = rt(w(M.angle, "deg") + p));
          continue;
        }
        if (M.kind === "curve") {
          M.through.forEach((w) => b.add(w)), M.handles = M.handles?.map((w) => w && [...d(w[0], w[1]), ...d(w[2], w[3])].map(rt));
          continue;
        }
        if ((M.kind === "rows" || M.kind === "round") && Vm(this, M.of).every((v) => t.includes(v.id) || r.has(tn(this, v.id)?.id ?? "")) && !o.turned && (M.kind === "round" || s === 1 && Math.abs(p) < 1e-9)) {
          M.kind === "round" && b.add(M.middle);
          continue;
        }
        const y = Rt(this, M.id).map((w) => w.id);
        this.release(M.id), t = [...t, ...y];
      }
      const g = new Set(t.map((M) => this.curve(M)).flatMap(_o));
      for (const M of b)
        if (!g.has(M) && !tn(this, M)) {
          const y = n(this.points[M]);
          this.points[M] = [rt(y[0]), rt(y[1])], this.rules = this.rules.filter((w) => !(w.kind === "fix" && w.point === M));
        }
    }
    const { scale: i = 1, value: a = (h) => typeof h == "number" ? h : NaN } = o, c = t.map((h) => this.curve(h)), l = new Set(c.flatMap(_o)), u = new Set(t);
    for (const h of this.rules)
      if (i !== 1 && "value" in h && h.kind !== "angle") {
        const { points: d, curves: m } = Xs(h);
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
        return Ma(f, h, a) < 1e-4;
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
    return Xm(this).ends;
  }
}
function t1(e, t) {
  if (e.kind === "drawing")
    return structuredClone(e);
  if (e.kind === "space")
    return Gl(e.id);
  const n = new e1(Gl(e.id)), o = (l) => Bt(l, t), s = (l, u, f) => {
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
    s(Dm(e, t), e.bulges, !1);
  else
    for (const l of e.kind === "region" ? e.loops : [e]) {
      if (l.kind === "circle") {
        r(l.center, l.radius);
        continue;
      }
      const { ids: u, curves: f } = s(l.points, l.bulges, !0);
      u.forEach((p, b) => {
        const g = u[(b + 1) % u.length], M = n.points[p], y = n.points[g];
        n.curve(f[b]).kind === "line" && (M[1] === y[1] ? n.rule({ kind: "horizontal", a: p, b: g }) : M[0] === y[0] && n.rule({ kind: "vertical", a: p, b: g }));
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
const nn = (e) => {
  const t = Number(e);
  return Number.isFinite(t) ? t : NaN;
};
function n1(e, t = { maxLoops: 16, maxPoints: 256 }) {
  const n = Ms(e.properties.get("Geometry")?.element, "GeometryList");
  if (!n)
    return { problem: T("the sketch has no geometry") };
  const o = [], s = [], r = /* @__PURE__ */ new Set();
  for (const f of Ka(n, "Geometry")) {
    const h = f.attributes.type ?? "";
    if (!(Ms(f, "Construction")?.attributes.value === "1" || /1.$/.test(Ka(Ms(f, "GeoExtensions"), "GeoExtension").find((m) => m.attributes.type === "Sketcher::SketchGeometryExtension")?.attributes.geometryModeFlags ?? "") || h === "Part::GeomPoint"))
      if (h === "Part::GeomLineSegment") {
        const m = Ms(f, "LineSegment");
        if (!m) {
          r.add(h);
          continue;
        }
        const p = [nn(m.attributes.StartX), nn(m.attributes.StartY)], b = [nn(m.attributes.EndX), nn(m.attributes.EndY)];
        if ([...p, ...b].some(Number.isNaN))
          return { problem: T("a line of the sketch has no valid ends") };
        if (Math.hypot(b[0] - p[0], b[1] - p[1]) < 1e-9)
          continue;
        o.push({ a: p, b, bulge: 0 });
      } else if (h === "Part::GeomArcOfCircle" || h === "Part::GeomCircle") {
        const m = Ms(f, h === "Part::GeomCircle" ? "Circle" : "ArcOfCircle");
        if (!m) {
          r.add(h);
          continue;
        }
        const p = [nn(m.attributes.CenterX), nn(m.attributes.CenterY)], b = nn(m.attributes.Radius), g = nn(m.attributes.NormalZ), M = nn(m.attributes.AngleXU) || 0;
        if (p.some(Number.isNaN) || !(b > 0))
          return { problem: T("an arc of the sketch has no valid centre or radius") };
        if (Math.abs(nn(m.attributes.NormalX) || 0) > 1e-9 || Math.abs(nn(m.attributes.NormalY) || 0) > 1e-9 || !(Math.abs(g) > 0.999999))
          return { problem: T("an arc of the sketch does not lie in the sketch plane") };
        if (h === "Part::GeomCircle") {
          s.push({ kind: "circle", center: p, radius: b });
          continue;
        }
        const y = g > 0 ? 1 : -1, w = nn(m.attributes.StartAngle), v = nn(m.attributes.EndAngle);
        if (Number.isNaN(w) || Number.isNaN(v))
          return { problem: T("an arc of the sketch has no valid angles") };
        let $ = v - w;
        for (; $ <= 0; )
          $ += 2 * Math.PI;
        for (; $ > 2 * Math.PI; )
          $ -= 2 * Math.PI;
        const E = (x) => {
          const A = M + y * x;
          return [p[0] + b * Math.cos(A), p[1] + b * Math.sin(A)];
        };
        o.push({ a: E(w), b: E(w + $), bulge: y * Math.tan($ / 4) });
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
      for (let y = 0; y < o.length; y++)
        !l[y] && (u(o[y].a, m) || u(o[y].b, m)) && b.push(y);
      if (b.length !== 1)
        return { problem: b.length ? T("the sketch outline branches (more than two sides meet at a point)") : T("the sketch outline does not close") };
      const g = b[0], M = o[g];
      l[g] = !0, u(M.a, m) ? (h.push(M.a), d.push(M.bulge), m = M.b) : (h.push(M.b), d.push(M.bulge ? -M.bulge : 0), m = M.a);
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
function o1(e) {
  if (e.kind === "circle")
    return Array.from({ length: 48 }, (n, o) => [e.center[0] + e.radius * Math.cos(o * Math.PI / 24), e.center[1] + e.radius * Math.sin(o * Math.PI / 24)]);
  const t = [];
  return e.points.forEach((n, o) => {
    t.push(n);
    const s = e.points[(o + 1) % e.points.length], r = e.bulges[o];
    r && t.push([(n[0] + s[0] + (s[1] - n[1]) * r) / 2, (n[1] + s[1] - (s[0] - n[0]) * r) / 2]);
  }), t;
}
const s1 = ([e, t], n) => {
  let o = !1;
  for (let s = 0, r = n.length - 1; s < n.length; r = s++) {
    const [i, a] = n[s], [c, l] = n[r];
    a > t != l > t && e < i + (t - a) * (c - i) / (l - a) && (o = !o);
  }
  return o;
}, r1 = (e) => Math.abs(e.reduce((t, [n, o], s) => {
  const [r, i] = e[(s + 1) % e.length];
  return t + n * i - r * o;
}, 0) / 2);
function i1(e) {
  const t = e.map(o1), n = t.map(r1), o = (a) => e[a].kind === "circle" ? [e[a].center[0] + e[a].radius, e[a].center[1]] : t[a][0], s = e.map((a, c) => e.map((l, u) => u).filter((l) => l !== c && n[l] > n[c] && s1(o(c), t[l]))), r = s.map((a) => a.length), i = /* @__PURE__ */ new Map();
  return e.forEach((a, c) => {
    r[c] % 2 === 0 && i.set(c, [a]);
  }), e.forEach((a, c) => {
    if (r[c] % 2 === 0)
      return;
    const l = s[c].filter((u) => r[u] === r[c] - 1).sort((u, f) => n[u] - n[f])[0];
    i.get(l)?.push(a);
  }), [...i.values()];
}
const a1 = /^(App::(Origin|Line|Plane|Point)|Part::Datum|PartDesign::(Plane|Line|Point|CoordinateSystem|ShapeBinder|SubShapeBinder))/, ci = /* @__PURE__ */ new Set(["App::Part", "App::DocumentObjectGroup", "App::DocumentObjectGroupPython"]), c1 = /* @__PURE__ */ new Set(["mm", "cm", "m", "in", "deg", "rad"]), Qa = (e, t) => [
  e[3] * t[0] + e[0] * t[3] + e[1] * t[2] - e[2] * t[1],
  e[3] * t[1] - e[0] * t[2] + e[1] * t[3] + e[2] * t[0],
  e[3] * t[2] + e[0] * t[1] - e[1] * t[0] + e[2] * t[3],
  e[3] * t[3] - e[0] * t[0] - e[1] * t[1] - e[2] * t[2]
], oa = (e, t) => {
  const n = Qa(Qa(e, [t[0], t[1], t[2], 0]), [-e[0], -e[1], -e[2], e[3]]);
  return [n[0], n[1], n[2]];
};
function Pn(e, t) {
  const n = oa(e.rotation, t.position);
  return { position: [n[0] + e.position[0], n[1] + e.position[1], n[2] + e.position[2]], rotation: Qa(e.rotation, t.rotation) };
}
function l1(e) {
  const t = [-e.rotation[0], -e.rotation[1], -e.rotation[2], e.rotation[3]];
  return { position: oa(t, [-e.position[0], -e.position[1], -e.position[2]]), rotation: t };
}
const Hw = (e) => e.position.every((t) => Math.abs(t) < 1e-12) && Math.abs(Math.abs(e.rotation[3]) - 1) < 1e-12;
function f1(e, t) {
  let n = e.replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z]+/, "").slice(0, 36) || "p";
  (c1.has(n) || ["constructor", "prototype"].includes(n)) && (n = `${n}_`);
  let o = n;
  for (let s = 2; t.has(o); s++)
    o = `${n.slice(0, 34)}_${s}`;
  return t.add(o), o;
}
const u1 = { "": { unit: "scalar", factor: 1 }, mm: { unit: "mm", factor: 1 }, cm: { unit: "mm", factor: 10 }, m: { unit: "mm", factor: 1e3 }, in: { unit: "mm", factor: 25.4 }, '"': { unit: "mm", factor: 25.4 }, ft: { unit: "mm", factor: 304.8 }, "°": { unit: "deg", factor: 1 }, deg: { unit: "deg", factor: 1 }, rad: { unit: "deg", factor: 180 / Math.PI } };
function h1(e) {
  const t = /^=?\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*(mm|cm|m|in|"|ft|°|deg|rad)?\s*$/.exec(e.trim());
  if (!t)
    return;
  const n = u1[t[2] ?? ""];
  return { value: Number(t[1]) * n.factor, unit: n.unit };
}
function d1(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = [], s = /* @__PURE__ */ new Set(), r = (i, a, c, l) => {
    const u = f1(a, s);
    t.push({ name: u, source: `${i.label}.${a}`, value: c, unit: l });
    for (const f of /* @__PURE__ */ new Set([i.name, i.label]))
      for (const h of [`${f}.${a}`, `<<${f}>>.${a}`])
        n.set(h, u);
  };
  for (const i of e.objects)
    if (i.type === "Spreadsheet::Sheet") {
      const a = Ms(i.properties.get("cells")?.element, "Cells"), c = [];
      for (const l of Ka(a, "Cell")) {
        const u = l.attributes.alias, f = l.attributes.content ?? "", h = l.attributes.address ?? "";
        if (!u)
          continue;
        const d = i.properties.get(u) ?? i.properties.get(h);
        let m = ao(d), p = /Length|Distance/.test(d?.type ?? "") ? "mm" : /Angle/.test(d?.type ?? "") ? "deg" : "scalar";
        const b = h1(f);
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
        const c = ao(a);
        c !== void 0 && r(i, a.name, c, /Length|Distance/.test(a.type) ? "mm" : /Angle/.test(a.type) ? "deg" : "scalar");
      }
  return { params: t, refs: n, notes: o };
}
function oh(e, t, n) {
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
function Ea(e, t, n, o) {
  const s = ao(e.properties.get(t)) ?? 0, r = qc(e).get(t);
  if (r === void 0)
    return { value: s };
  const i = oh(r, n);
  return i ? { value: s, expression: i } : { value: s, unbound: r };
}
function m1(e, t, n) {
  const o = ai(t.properties.get("Shape")), s = t.type, r = ai(t.properties.get("AddSubShape")), i = /^PartDesign::(Pocket|Groove|Hole|Subtractive)/.test(s) ? "subtract" : /^PartDesign::(Pad|Revolution|Additive|Loft|Pipe|Helix)/.test(s) ? "union" : void 0, a = r && i ? { tool: { shape: r, operation: i } } : {};
  if (s === "PartDesign::Pad" || s === "PartDesign::Pocket") {
    const c = Cl(t.properties.get("Profile")), l = c ? e.byName.get(c.object) : void 0, u = Ho(l?.properties.get("Placement")) ?? mn;
    let f;
    const h = l ? l.type !== "Sketcher::SketchObject" ? { problem: T`its profile is a ${l.type}, not a sketch` } : c.subs.some((E) => E) ? { problem: T("it uses only some faces of its sketch") } : n1(l) : { problem: T("its profile is missing") };
    Math.abs(ao(t.properties.get("TaperAngle")) ?? 0) > 1e-9 || Math.abs(ao(t.properties.get("TaperAngle2")) ?? 0) > 1e-9 ? f = T("it is tapered") : Mo(t.properties.get("UseCustomVector")) ? f = T("it runs along a custom direction") : Math.abs(ao(t.properties.get("Offset")) ?? 0) > 1e-9 && (f = T("it has an offset"));
    const d = wa(t.properties.get("SideType")) ?? "0", m = /two/i.test(d) || d === "1", p = /symm/i.test(d) || d === "2", b = m ? "TwoLengths" : wa(t.properties.get("Type")) ?? "0", g = l ? [...Lr(l.properties.get("AttachmentSupport")), ...Lr(l.properties.get("Support"))] : [], M = [...new Set(g.map((E) => E.object))];
    let y = M.length === 1 ? M[0] : void 0, w, v;
    const $ = (E) => {
      const x = qc(E);
      for (const [A, S] of [["AttachmentOffset.Base.z", "AttachmentOffset"], ["Placement.Base.z", "Placement"]]) {
        const I = x.get(A);
        if (I === void 0)
          continue;
        const P = Ho(E.properties.get(S))?.position[2] ?? 0, C = oh(I, n);
        return C ? { value: P, expression: C } : { value: P, unbound: I };
      }
    };
    if (l && (v = $(l)), y) {
      const E = e.byName.get(y);
      if (E?.type === "PartDesign::Plane") {
        w = E.label, v || (v = $(E));
        const x = [...new Set([...Lr(E.properties.get("AttachmentSupport")), ...Lr(E.properties.get("Support"))].map((A) => A.object))];
        y = x.length === 1 ? x[0] : void 0;
      } else if (E && !/^App::(Origin|Plane|Line|Point)$/.test(E.type)) {
        const x = g.find((A) => A.object === y && A.sub)?.sub;
        w = x ? `${E.label} (${x})` : E.label;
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
      length: Ea(t, "Length", n),
      length2: Ea(t, "Length2", n),
      midplane: p || !!Mo(t.properties.get("Midplane")),
      reversed: !!Mo(t.properties.get("Reversed")),
      ...y ? { attachedTo: y } : {},
      ...w ? { attachedLabel: w } : {},
      ...v ? { planeOffset: v } : {},
      ...f ? { problem: f } : {},
      ...a
    };
  }
  if (s === "PartDesign::Fillet" || s === "PartDesign::Chamfer") {
    const c = Cl(t.properties.get("Base")), l = !!Mo(t.properties.get("UseAllEdges")), u = s === "PartDesign::Chamfer" ? wa(t.properties.get("ChamferType")) : void 0, f = c ? ai(e.byName.get(c.object)?.properties.get("Shape")) : void 0;
    return {
      kind: s === "PartDesign::Fillet" ? "fillet" : "chamfer",
      object: t,
      shape: o,
      base: c?.object,
      ...f ? { baseShape: f } : {},
      edges: c?.subs.filter((h) => h) ?? [],
      allEdges: l,
      size: Ea(t, s === "PartDesign::Fillet" ? "Radius" : "Size", n),
      ...u !== void 0 ? { chamferType: u } : {}
    };
  }
  return { kind: "other", object: t, shape: o, ...a };
}
function p1(e, t, n, o) {
  const s = e.byName.get($i(t.properties.get("Tip")) ?? "");
  if (!s)
    return;
  const r = [];
  for (let c = s; c; ) {
    if (r.includes(c) || r.length > 1e4)
      return;
    r.unshift(c);
    const l = $i(c.properties.get("BaseFeature"));
    if (c = l ? e.byName.get(l) : void 0, c && !Wc(t.properties.get("Group")).includes(c.name)) {
      r.unshift(c);
      break;
    }
  }
  const i = r.filter((c) => !Mo(c.properties.get("Suppressed"))).map((c) => m1(e, c, n)), a = r.filter((c) => Mo(c.properties.get("Suppressed")));
  return a.length && o.push(T`${t.label}: ${a.length} suppressed features are left out, as in FreeCAD (${a.map((c) => c.label).slice(0, 6).join(", ")}).`), i;
}
function sh(e, t, n = 0) {
  const o = (c) => ao(e.properties.get(c)), s = Ho(e.properties.get("Placement")) ?? mn, r = [...qc(e).values()], i = (c, l) => {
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
    const l = (e.properties.has("Shapes") ? Wc(e.properties.get("Shapes")) : [$i(e.properties.get("Base")), $i(e.properties.get("Tool"))].filter((f) => !!f)).map((f) => t.byName.get(f));
    if (l.length < 2 || l.some((f) => !f))
      return;
    const u = l.map((f) => sh(f, t, n + 1));
    return u.some((f) => !f) ? void 0 : { kind: "boolean", operation: a, operands: u, labels: l.map((f) => f.label), placement: s, unbound: r };
  }
}
function g1(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.objects)
    if (!(ci.has(n.type) || n.type === "PartDesign::Body" || n.type.startsWith("App::Link")))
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
function b1(e) {
  const t = [], n = [], o = [], s = [], { params: r, refs: i, notes: a } = d1(e);
  t.push(...a);
  const c = /* @__PURE__ */ new Map();
  for (const p of e.objects)
    if (ci.has(p.type) || p.type === "PartDesign::Body")
      for (const b of Wc(p.properties.get("Group")))
        c.has(b) || c.set(b, p);
  const l = (p) => {
    const b = [];
    for (let g = c.get(p.name); g && b.length < 64 && !b.includes(g); g = c.get(g.name))
      b.unshift(g);
    return b;
  }, u = g1(e);
  let f = 0, h = 0;
  const d = /* @__PURE__ */ new Set(), m = (p) => e.views.get(p.name)?.visible ?? Mo(p.properties.get("Visibility"));
  for (const p of e.objects) {
    const b = p.type, g = l(p), M = g.some((I) => I.type === "PartDesign::Body");
    if (a1.test(b) || M || ci.has(b)) {
      ci.has(b) || f++;
      continue;
    }
    if (b === "Spreadsheet::Sheet" || b === "App::VarSet" || b === "App::TextDocument" || b === "App::MaterialObjectPython" || b.startsWith("TechDraw::"))
      continue;
    if (b === "Sketcher::SketchObject") {
      u.has(p.name) || n.push({ label: p.label, type: b, reason: T("a sketch on its own (no solid)") });
      continue;
    }
    if (b === "App::Link") {
      let I = mn;
      for (const _ of g)
        _.type === "App::Part" && (I = Pn(I, Ho(_.properties.get("Placement")) ?? mn));
      const C = ((_) => {
        let k = _, N = mn, O = !1;
        const F = /* @__PURE__ */ new Set();
        for (let D = 0; D < 8; D++) {
          if (F.has(k.name))
            return T("the link refers to itself");
          if (F.add(k.name), (ao(k.properties.get("ElementCount")) ?? 0) > 0)
            return T("link arrays are not imported yet");
          const z = ao(k.properties.get("Scale")), R = Hm(k.properties.get("ScaleVector"));
          if (z !== void 0 && Math.abs(z - 1) > 1e-9 || R && R.some((H) => Math.abs(H - 1) > 1e-9))
            return T("scaled links are not imported yet");
          const L = Km(k.properties.get("LinkedObject"));
          if (L?.file)
            return T("links to objects in other files are not imported");
          if (!L?.object)
            return T("its linked object is missing");
          if (L.sub)
            return T("links to sub-elements are not imported yet");
          const B = e.byName.get(L.object);
          if (!B)
            return T("its linked object is missing");
          const j = Ho(k.properties.get("Placement")) ?? mn, X = !!Mo(k.properties.get("LinkTransform"));
          if (N = D === 0 ? j : O ? Pn(N, j) : N, O = (D === 0 || O) && X, B.type !== "App::Link") {
            const H = e.views.get(_.name);
            return { object: _, name: _.label, target: B.name, ...H?.color ? { color: H.color } : {}, placement: I, linkPlacement: N, linkTransform: O, hidden: m(_) === !1, groups: g.map((Z) => Z.label) };
          }
          k = B;
        }
        return T("the link chain is too deep");
      })(p);
      typeof C == "string" ? n.push({ label: p.label, type: b, reason: C }) : s.push(C);
      continue;
    }
    const y = ai(p.properties.get("Shape")), w = b === "PartDesign::Body";
    if (!p.properties.has("Shape")) {
      b.startsWith("App::Link") ? n.push({ label: p.label, type: b, reason: T("links to other objects are not imported yet") }) : (h++, d.add(b));
      continue;
    }
    const v = m(p);
    if (!w && u.has(p.name) && v !== !0)
      continue;
    if (!y) {
      n.push({ label: p.label, type: b, reason: T("the file holds no shape for it (save it in FreeCAD after a recompute)") });
      continue;
    }
    let $ = mn;
    for (const I of g)
      I.type === "App::Part" && ($ = Pn($, Ho(I.properties.get("Placement")) ?? mn));
    const E = e.views.get(p.name), x = w ? p1(e, p, i, t) : void 0, A = sh(p, e), S = Ho(p.properties.get("Placement")) ?? mn;
    o.push({
      object: p,
      name: p.label,
      ...E?.color ? { color: E.color } : {},
      ...E?.faceColorCount ? { faceColorCount: E.faceColorCount, faceColors: E.faceColors } : {},
      shape: y,
      placement: $,
      bodyPlacement: w ? S : mn,
      ownPlacement: S,
      hidden: v === !1,
      ...x ? { steps: x } : {},
      groups: g.map((I) => I.label),
      ...A ? { primitive: A } : {}
    });
  }
  return h && t.push(T`${h} objects without a shape (${[...d].slice(0, 8).join(", ")}) are not imported.`), { bodies: o, links: s, parameters: r, leftOut: n, construction: f, notes: t };
}
var U = class extends Error {
  constructor(t, n, o) {
    super(n, o);
    Me(this, "code");
    this.name = "ExactKernelError", this.code = t;
  }
}, rh = class {
  constructor(e) {
    Me(this, "id");
    this.id = e;
  }
}, y1 = class {
  constructor(e) {
    Me(this, "name");
    this.name = e;
  }
}, M1 = class {
  constructor(e, t) {
    Me(this, "type");
    Me(this, "value");
    this.type = e, this.value = t;
  }
}, w1 = /^(PRODUCT|PRODUCT_DEFINITION|PRODUCT_DEFINITION_FORMATION|PRODUCT_DEFINITION_FORMATION_WITH_SPECIFIED_SOURCE|PRODUCT_DEFINITION_SHAPE|SHAPE_DEFINITION_REPRESENTATION|NEXT_ASSEMBLY_USAGE_OCCURRENCE|ASSEMBLY_USAGE_OCCURRENCE|PRODUCT_DEFINITION_USAGE|CONTEXT_DEPENDENT_SHAPE_REPRESENTATION|SHAPE_REPRESENTATION_RELATIONSHIP|REPRESENTATION_RELATIONSHIP|CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP|MAPPED_ITEM|REPRESENTATION_MAP|MANIFOLD_SOLID_BREP|BREP_WITH_VOIDS|SHELL_BASED_SURFACE_MODEL|[A-Z_]*REPRESENTATION)$/, Xl = ["SHAPE_REPRESENTATION_RELATIONSHIP", "REPRESENTATION_RELATIONSHIP", "CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP"], v1 = /* @__PURE__ */ new Set(["MANIFOLD_SOLID_BREP", "BREP_WITH_VOIDS", "SHELL_BASED_SURFACE_MODEL"]), Hl = class {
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
      return this.at += o[0].length, new rh(Number(o[1]));
    }
    if (e === "'") return this.string();
    if (e === ".") {
      const o = this.text.indexOf(".", this.at + 1);
      if (o < 0) throw new SyntaxError("bad enumeration");
      const s = this.text.slice(this.at + 1, o);
      return this.at = o + 1, new y1(s);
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
      return new M1(t[0].toUpperCase(), o.length === 1 ? o[0] : o);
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
      return x1(e);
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
function x1(e) {
  return e.includes("\\") ? e.replace(/\\X2\\((?:[0-9A-Fa-f]{4})*)\\X0\\/g, (t, n) => String.fromCharCode(...(n.match(/.{4}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X4\\((?:[0-9A-Fa-f]{8})*)\\X0\\/g, (t, n) => String.fromCodePoint(...(n.match(/.{8}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X\\([0-9A-Fa-f]{2})/g, (t, n) => String.fromCharCode(parseInt(n, 16))).replace(/\\S\\(.)/g, (t, n) => String.fromCharCode(n.charCodeAt(0) + 128)).replace(/\\\\/g, "\\") : e;
}
function $1(e) {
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
      const p = new Hl(h);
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
    if (!d || !w1.test(d)) continue;
    const m = new Hl(h);
    m.at = d.length, m.space(), o.set(f, { type: d, args: m.list() });
  }
  return { simple: o, complex: s };
}
var Je = (e) => e instanceof rh ? e.id : void 0, ds = (e) => typeof e == "string" && e.trim() ? e : void 0;
function ih(e) {
  const { simple: t, complex: n } = $1(e), o = (E) => E === void 0 ? void 0 : t.get(E), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = (E, x) => {
    if (!Array.isArray(x)) return;
    const A = /* @__PURE__ */ new Set();
    for (const S of x) {
      const I = Je(S);
      if (I === void 0) continue;
      A.add(I);
      const P = r.get(I);
      P ? P.push(E) : r.set(I, [E]);
    }
    s.set(E, A);
  };
  for (const [E, x] of t) x.type.endsWith("REPRESENTATION") && x.args.length >= 2 && i(E, x.args[1]);
  for (const [E, x] of n) for (const [A, S] of x) if (A.endsWith("REPRESENTATION") && S.length >= 2 && !s.has(E)) {
    const I = /* @__PURE__ */ new Set();
    for (const P of Array.isArray(S[1]) ? S[1] : []) {
      const C = Je(P);
      C !== void 0 && I.add(C);
    }
    s.set(E, I);
  }
  const a = (E) => {
    const x = o(E);
    if (!x || !x.type.includes("PRODUCT_DEFINITION") || x.type.includes("SHAPE")) return null;
    const A = o(Je(x.args[2])), S = o(Je(A?.args[2]));
    return S ? ds(S.args[1]) ?? ds(S.args[0]) ?? null : null;
  }, c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const [, E] of t) {
    if (E.type !== "SHAPE_DEFINITION_REPRESENTATION") continue;
    const x = o(Je(E.args[0])), A = Je(E.args[1]);
    if (!x || A === void 0) continue;
    const S = Je(x.args[2]), I = o(S);
    if (!I || !I.type.includes("PRODUCT_DEFINITION") || I.type.includes("SHAPE")) continue;
    x.type === "PRODUCT_DEFINITION_SHAPE" && (c.set(S, A), u.set(A, S));
    const P = a(S);
    P && l.set(A, P);
  }
  for (let E = 0; E < 4; E++) {
    let x = !1;
    for (const [, A] of t) {
      if (!Xl.includes(A.type) || A.args.length < 4) continue;
      const S = Je(A.args[2]), I = Je(A.args[3]);
      if (!(S === void 0 || I === void 0))
        for (const [P, C] of [[S, I], [I, S]]) !l.has(P) && l.has(C) && (l.set(P, l.get(C)), x = !0);
    }
    if (!x) break;
  }
  const f = /* @__PURE__ */ new Map();
  for (const [, E] of t) {
    if (E.type !== "CONTEXT_DEPENDENT_SHAPE_REPRESENTATION") continue;
    const x = Je(E.args[0]), A = o(Je(E.args[1])), S = o(Je(A?.args[2]));
    x !== void 0 && S && (S.type.includes("ASSEMBLY_USAGE_OCCURRENCE") || S.type === "PRODUCT_DEFINITION_USAGE") && f.set(x, S);
  }
  const h = /* @__PURE__ */ new Map(), d = (E, x, A) => {
    const S = h.get(E);
    S ? S.push([x, A]) : h.set(E, [[x, A]]);
  };
  for (const [E, x] of n) {
    const A = x.get("REPRESENTATION_RELATIONSHIP"), S = x.get("REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION");
    if (!A || !S) continue;
    const I = Je(A[2]), P = Je(A[3]);
    if (I === void 0 || P === void 0) continue;
    const C = o(Je(S[0]));
    if (C && C.type !== "ITEM_DEFINED_TRANSFORMATION") continue;
    let _ = I, k = P;
    const N = f.get(E);
    if (N) {
      const F = Je(N.args[3]), D = Je(N.args[4]);
      (F !== void 0 && c.get(F) === I || D !== void 0 && c.get(D) === P) && ([_, k] = [P, I]);
    }
    const O = N ? { product: a(Je(N.args[4])) ?? l.get(_) ?? null, instance: ds(N.args[1]) ?? ds(N.args[0]) ?? null } : { product: l.get(_) ?? null, instance: null };
    d(_, k, O);
  }
  const m = new Set(c.values());
  for (const [E, x] of t)
    if (Xl.includes(x.type) && x.args.length >= 4) {
      const A = Je(x.args[2]), S = Je(x.args[3]);
      if (A === void 0 || S === void 0) continue;
      m.has(A) && !m.has(S) ? d(S, A, null) : m.has(S) && !m.has(A) ? d(A, S, null) : d(S, A, null);
    } else if (x.type === "MAPPED_ITEM") {
      const A = o(Je(x.args[1])), S = Je(A?.args[1]);
      if (S === void 0) continue;
      for (const [I, P] of s) P.has(E) && d(S, I, { product: l.get(S) ?? null, instance: ds(x.args[0]) ?? null });
    }
  const p = /* @__PURE__ */ new Map(), b = (E, x = 0) => {
    const A = p.get(E);
    if (A) return A;
    const S = h.get(E);
    if (x > 32 || !S) return [[{ product: l.get(E) ?? null, instance: null }]];
    const I = [];
    for (const [C, _] of S) for (const k of b(C, x + 1)) I.push([...k, _]);
    const P = I.length ? I : [[{ product: l.get(E) ?? null, instance: null }]];
    return p.set(E, P), P;
  }, g = /* @__PURE__ */ new Map(), M = (E, x = 0) => {
    if (!g.has(E)) {
      g.set(E, !1);
      let A = m.has(E);
      if (!A && x < 32) {
        for (const [S] of h.get(E) ?? []) if (M(S, x + 1)) {
          A = !0;
          break;
        }
      }
      g.set(E, A);
    }
    return g.get(E);
  }, y = [], w = [], v = [];
  let $ = !1;
  for (const [E, x] of t) {
    if (!v1.has(x.type)) continue;
    const A = r.get(E) ?? [], S = A.filter((N) => M(N)), I = S.length ? S : A;
    let P = "";
    for (const N of I) {
      const O = l.get(N);
      if (O !== void 0) {
        P = O;
        break;
      }
    }
    const C = ds(x.args[0]) ?? (P || null), _ = /* @__PURE__ */ new Set(), k = [];
    for (const N of I) for (const O of b(N)) {
      const F = O.filter((z) => z !== null), D = JSON.stringify(F);
      _.has(D) || (_.add(D), k.push(F));
    }
    k.length || k.push([{ product: P || null, instance: null }]);
    for (const N of k)
      N.length > 1 && ($ = !0), y.push(N), w.push(C), v.push(E);
  }
  return { bodies: y, names: w, solids: v, assembly: $ };
}
var Ti = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
function Ii(e, t) {
  const n = new Array(12);
  for (let o = 0; o < 3; o++) for (let s = 0; s < 4; s++)
    n[o * 4 + s] = e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0);
  return n;
}
function E1(e) {
  const [t, n, o, , s, r, i, , a, c, l] = e, u = t * (r * l - i * c) - n * (s * l - i * a) + o * (s * c - r * a);
  if (!Number.isFinite(u) || Math.abs(u) < 1e-300) throw new po("a location of the .brep file cannot be inverted");
  const f = [(r * l - i * c) / u, (o * c - n * l) / u, (n * i - o * r) / u, (i * a - s * l) / u, (t * l - o * a) / u, (o * s - t * i) / u, (s * c - r * a) / u, (n * a - t * c) / u, (t * r - n * s) / u], h = [e[3], e[7], e[11]];
  return [f[0], f[1], f[2], -(f[0] * h[0] + f[1] * h[1] + f[2] * h[2]), f[3], f[4], f[5], -(f[3] * h[0] + f[4] * h[1] + f[5] * h[2]), f[6], f[7], f[8], -(f[6] * h[0] + f[7] * h[1] + f[8] * h[2])];
}
function S1(e, t) {
  const n = t < 0 ? E1(e) : e;
  let o = Ti;
  for (let s = Math.abs(t); s > 0; s--) o = Ii(o, n);
  return o;
}
var Kl = (e, t) => e.every((n, o) => Math.abs(n - Ti[o]) <= (o % 4 === 3 ? t : 1e-9)), po = class extends Error {
}, Wl = 2e6, A1 = 1e3, T1 = /* @__PURE__ */ new Set(["Ve", "Ed", "Wi", "Fa", "Sh", "So", "CS", "Co"]), I1 = /^[01]{7}$/, ql = /^([+\-ie])(\d+)$/;
function k1(e, t) {
  const n = Number(/^Locations\s+(\d+)\s*$/.exec(e[t])[1]), o = [];
  let s = t + 1;
  for (; s < e.length && !/^Curve2ds\b/.test(e[s]); ) o.push(...e[s++].trim().split(/\s+/).filter(Boolean));
  const r = [Ti];
  let i = 0;
  const a = () => {
    if (i >= o.length) throw new po("the Locations section of the .brep file is cut short");
    return Number(o[i++]);
  };
  for (let c = 0; c < n; c++) {
    const l = a();
    if (l === 1) {
      const u = [];
      for (let f = 0; f < 12; f++) u.push(a());
      if (u.some((f) => !Number.isFinite(f))) throw new po(`location ${c + 1} of the .brep file is not a matrix of numbers`);
      r.push(u);
    } else if (l === 2) {
      let u = Ti;
      for (let f = a(); f !== 0; f = a()) {
        const h = a();
        if (!Number.isInteger(f) || f < 1 || f > c || !Number.isInteger(h) || Math.abs(h) > A1) throw new po(`location ${c + 1} of the .brep file refers to a location that is not above it`);
        u = Ii(S1(r[f], h), u);
      }
      r.push(u);
    } else throw new po(`location ${c + 1} of the .brep file is of an unknown kind (${l})`);
  }
  if (i !== o.length) throw new po("the Locations section of the .brep file holds more than it lists");
  return { matrices: r, end: s };
}
var Yl = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17);
function Zl(e) {
  const t = e.split(/\r?\n/), n = t.findIndex((k) => /^Locations\s+\d+\s*$/.test(k)), o = t.findIndex((k) => /^TShapes\s+\d+\s*$/.test(k));
  if (n < 0 || o < 0 || o < n) return e;
  const s = Number(/CASCADE Topology V(\d+)/.exec(e)?.[1] ?? 1), { matrices: r, end: i } = k1(t, n);
  if (r.length === 1) return e;
  const a = Number(/^TShapes\s+(\d+)/.exec(t[o])[1]), c = [];
  let l = o + 1;
  const u = (k) => {
    throw new po(`the shapes section of the .brep file ${k}`);
  };
  for (; c.length < a; ) {
    for (; l < t.length && !t[l].trim(); ) l++;
    const k = t[l]?.trim();
    (!k || !T1.has(k)) && u(`has "${k ?? "end of file"}" where shape ${c.length + 1} of ${a} should begin`), l++;
    const N = [];
    for (; l < t.length && !I1.test(t[l].trim()); ) N.push(t[l++]);
    l >= t.length && u(`is cut short in shape ${c.length + 1}`);
    const O = t[l++].trim(), F = [];
    for (; ; ) {
      l >= t.length && u(`is cut short in shape ${c.length + 1}`);
      const D = t[l++].trim().split(/\s+/).filter(Boolean);
      let z = !1;
      for (let R = 0; R < D.length; R++) {
        if (D[R] === "*") {
          z = !0, R !== D.length - 1 && u(`has text after the end of shape ${c.length + 1}`);
          break;
        }
        const L = ql.exec(D[R]), B = Number(D[R + 1]);
        (!L || !Number.isInteger(B) || B < 0 || B >= r.length) && u(`has a malformed sub-shape in shape ${c.length + 1}`);
        const j = Number(L[2]);
        (j < 1 || j > a) && u(`refers to shape ${j} of ${a}`), F.push({ orientation: L[1], shape: j, location: B }), R++;
      }
      if (z) break;
    }
    c.push({ kind: k, data: N, flags: O, uses: F });
  }
  let f = t.length - 1;
  for (; f >= l && !t[f].trim(); ) f--;
  const h = (t[f] ?? "").trim().split(/\s+/), d = ql.exec(h[0] ?? ""), m = Number(h[1]);
  if (f < l || h.length !== 2 || !d || !Number.isInteger(m) || m < 0 || m >= r.length) return e;
  const p = Number(d[2]);
  if (p < 1 || p > a || !m && c.every((k) => k.uses.every((N) => !N.location))) return e;
  const b = (k) => a - k, g = 1e-9 * Math.max(1, ...r.map((k) => Math.max(Math.abs(k[3]), Math.abs(k[7]), Math.abs(k[11])))), M = (k, N) => k.every((O, F) => Math.abs(O - N[F]) <= (F % 4 === 3 ? g : 1e-9)), y = [], w = (k) => {
    if (Kl(k, g)) return 0;
    for (let O = 1; O < r.length; O++) if (M(r[O], k)) return O;
    const N = y.findIndex((O) => M(O, k));
    return N >= 0 ? r.length + N : (y.push(k), r.length + y.length - 1);
  }, v = (k, N) => {
    const O = Number(N);
    return (!Number.isInteger(O) || O < 0 || O >= r.length) && u(`names location ${N}, which is not listed`), String(w(Ii(k, r[O])));
  };
  function $(k, N) {
    const O = [], F = k.data;
    if (k.kind === "Ve") {
      let D = 0;
      for (; D < F.length && !F[D].trim(); ) O.push(F[D++]);
      O.push(F[D++]);
      const z = F[D++].trim().split(/\s+/).map(Number);
      for ((z.length !== 3 || z.some((R) => !Number.isFinite(R))) && u("has a vertex without a point"), O.push([0, 1, 2].map((R) => Yl(N[R * 4] * z[0] + N[R * 4 + 1] * z[1] + N[R * 4 + 2] * z[2] + N[R * 4 + 3])).join(" ")); D < F.length; D++) {
        const R = F[D].trim().split(/\s+/).filter(Boolean);
        R.length >= 4 && !(R.length === 2 && R[0] === "0") ? (R[R.length - 1] = v(N, R[R.length - 1]), O.push(R.join(" "))) : O.push(F[D]);
      }
      return O;
    }
    if (k.kind === "Ed") {
      let D = 0;
      for (; D < F.length && !F[D].trim(); ) O.push(F[D++]);
      for (O.push(F[D++]); D < F.length; D++) {
        const z = F[D].trim().split(/\s+/).filter(Boolean), R = z[0];
        if (z.length === 1 && R === "0") {
          O.push(F[D]);
          continue;
        }
        if (!z.length) {
          O.push(F[D]);
          continue;
        }
        if (!(R === "5" || R === "6" || R === "7")) {
          if (R === "1" || R === "2" || R === "3") {
            z[z.length - 3] = v(N, z[z.length - 3]), O.push(z.join(" ")), (R === "2" || R === "3") && s >= 2 && D + 1 < F.length && F[D + 1].trim().split(/\s+/).length === 4 && O.push(F[++D]);
            continue;
          }
          if (R === "4") {
            z[z.length - 1] = v(N, z[z.length - 1]), z[z.length - 3] = v(N, z[z.length - 3]), O.push(z.join(" "));
            continue;
          }
          u(`has an edge representation of an unknown kind (${R})`);
        }
      }
      return O;
    }
    if (k.kind === "Fa") {
      let D = 0;
      for (; D < F.length && !F[D].trim(); ) O.push(F[D++]);
      const z = F[D++].trim().split(/\s+/);
      for (z.length !== 4 && u("has a face without its surface"), z[3] = v(N, z[3]), O.push(z.join(" ")); D < F.length; D++) /^\s*2\s+\d+\s*$/.test(F[D]) || O.push(F[D]);
      return O;
    }
    return F;
  }
  const E = [], x = c.map(() => []);
  let A = 0;
  const S = (k, N) => {
    const O = x[k].find((R) => M(R.place, N));
    if (O) return O.index;
    ++A > Wl && u(`uses its shapes at more than ${Wl} places`);
    const F = c[k], D = F.uses.map((R) => (b(R.shape) >= k && u(`lists shape ${R.shape} after its parent`), { orientation: R.orientation, shape: S(b(R.shape), Ii(N, r[R.location])), location: 0 })), z = Kl(N, g) ? F.data : $(F, N);
    return E.push({ shape: F, data: z, uses: D }), x[k].push({ place: N, index: E.length - 1 }), E.length - 1;
  }, I = S(b(p), r[m]), P = E.length, C = (k) => P - k, _ = t.slice(0, n);
  _.push(`Locations ${r.length - 1 + y.length}`, ...t.slice(n + 1, i));
  for (const k of y) _.push("1", ...[0, 1, 2].map((N) => [0, 1, 2, 3].map((O) => Yl(k[N * 4 + O])).join(" ")));
  _.push(...t.slice(i, o), `TShapes ${P}`);
  for (const { shape: k, data: N, uses: O } of E)
    _.push(k.kind, ...N, k.flags, `${O.map((F) => `${F.orientation}${C(F.shape)} 0`).join(" ")}${O.length ? " " : ""}*`);
  return _.push("", `${d[1]}${C(I)} 0`, ""), _.join(`
`);
}
function P1(e) {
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
function N1(e, t) {
  const n = e.length, o = [0, 0, 0], s = [0, 0, 0];
  for (let E = 0; E < n; E++) for (let x = 0; x < 3; x++)
    o[x] += e[E][x] / n, s[x] += t[E][x] / n;
  const r = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let E = 0; E < n; E++) for (let x = 0; x < 3; x++) for (let A = 0; A < 3; A++) r[x][A] += (e[E][x] - o[x]) * (t[E][A] - s[A]);
  const [[i, a, c], [l, u, f], [h, d, m]] = r, p = P1([
    [i + u + m, f - d, h - c, a - l],
    [f - d, i - u - m, a + l, h + c],
    [h - c, a + l, -i + u - m, f + d],
    [a - l, h + c, f + d, -i - u + m]
  ]), b = Math.hypot(...p), [g, M, y, w] = p.map((E) => E / b), v = [
    [1 - 2 * (y * y + w * w), 2 * (M * y - g * w), 2 * (M * w + g * y)],
    [2 * (M * y + g * w), 1 - 2 * (M * M + w * w), 2 * (y * w - g * M)],
    [2 * (M * w - g * y), 2 * (y * w + g * M), 1 - 2 * (M * M + y * y)]
  ], $ = ah(v, o);
  return { rotation: v, translation: [s[0] - $[0], s[1] - $[1], s[2] - $[2]] };
}
var ah = (e, t) => [
  e[0][0] * t[0] + e[0][1] * t[1] + e[0][2] * t[2],
  e[1][0] * t[0] + e[1][1] * t[1] + e[1][2] * t[2],
  e[2][0] * t[0] + e[2][1] * t[1] + e[2][2] * t[2]
], Jl = (e, t) => {
  const n = ah(e.rotation, t);
  return [n[0] + e.translation[0], n[1] + e.translation[1], n[2] + e.translation[2]];
};
function _1(e, t) {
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
function C1(e, t, n = 1e-6) {
  if (e.faces !== t.faces || e.edges !== t.edges || e.vertices.length !== t.vertices.length || Math.abs(e.volume - t.volume) > n * Math.max(Math.abs(e.volume), 1)) return null;
  let o = 0;
  for (const f of [...e.vertices, ...t.vertices]) o = Math.max(o, Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2]));
  o = Math.max(1, o);
  const s = [...e.vertices, e.centroid], r = [...t.vertices, t.centroid];
  if (!_1(s, o)) return null;
  const i = N1(s, r), a = n * o, c = (f, h) => Math.hypot(f[0] - h[0], f[1] - h[1], f[2] - h[2]);
  if (e.vertices.some((f, h) => c(Jl(i, f), t.vertices[h]) > a) || c(Jl(i, e.centroid), t.centroid) > a) return null;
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
  throw new U("invalid-input", e);
};
function ve(e, ...t) {
  for (const n of t) (typeof n != "number" || !Number.isFinite(n)) && V(`${e} must be finite numbers (got ${String(n)}).`);
}
function Ne(e, ...t) {
  ve(e, ...t);
  for (const n of t) n > 0 || V(`${e} must be positive (got ${n}).`);
}
function ln(e, t) {
  if (!Array.isArray(t) || t.length !== 3) return V(`${e} must be a 3-vector.`);
  ve(e, ...t);
  const n = Math.hypot(t[0], t[1], t[2]);
  return n > 1e-12 || V(`${e} must be a non-zero vector.`), [t[0] / n, t[1] / n, t[2] / n];
}
function an(e, t) {
  return !Array.isArray(t) || t.length !== 3 ? V(`${e} must be a 3D point.`) : (ve(e, ...t), t);
}
function O1(e) {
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
function ch(e, t) {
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
var bn = (e) => ({ part: e, dispose: () => e.dispose() }), kt = (e, t, n) => ({ sketch: e, outline: t, polygon: n, dispose: () => {
  e.dispose(), t?.dispose();
} }), Js = (e) => ({ shell: e, dispose: () => e.dispose() }), me = (e) => {
  const t = e;
  return t?.part ?? V(t?.shell ? "This is an open sheet, not a solid." : "Not a solid of this kernel.");
}, Et = (e) => {
  const t = e;
  return t?.shell ?? V(t?.part ? "This is a solid, not a sheet." : "Not a sheet of this kernel.");
}, nl = (e) => {
  const t = e;
  return t?.part ?? t?.shell ?? V("Not a solid or sheet of this kernel.");
}, Ye = (e) => e?.sketch ?? V("Not a profile of this kernel."), yr = (e) => e?.outline, Ql = (e) => e?.polygon, Se = (e) => [e[0], e[1], e[2]];
function W(e, t) {
  try {
    return t();
  } catch (n) {
    if (n instanceof U) throw n;
    const o = n instanceof Error ? n.message : String(n);
    throw new U("kernel-failure", `SMLib ${e} failed: ${o}`, { cause: n });
  }
}
var F1 = (e) => Array.isArray(e) && typeof e[0] == "number" || !!e && typeof e == "object" && "faceNormal" in e;
function sa(e, t) {
  const n = [...e.faces()];
  return (!Array.isArray(t) || !t.length) && V("Select at least one face."), new Set(t).size !== t.length && V("Each face may be selected once."), t.map((o) => Number.isInteger(o) && n[o] || V(`Face index ${o} is not a face of this body (it has ${n.length}).`));
}
function R1(e) {
  const t = (r, i) => {
    if (!(i instanceof e.Part)) throw new U("kernel-failure", `SMLib ${r} did not produce a solid (got ${i?.constructor?.name ?? typeof i}).`);
    return bn(i);
  }, n = (r, i) => {
    const { faceNormal: a, outermost: c } = Array.isArray(i) ? { faceNormal: i, outermost: !1 } : i, l = ln("Face normal", a), u = (h) => {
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
    if (i && typeof i == "object" && "faceIndices" in i) return sa(r, i.faceIndices);
    const a = F1(i) ? [i] : i;
    return Array.isArray(a) || V("Select faces by a normal, a { faceNormal } selector, a list of those, or { faceIndices }."), a.map((c) => n(r, c));
  }, sheet: (r, i) => {
    if (!(i instanceof e.Shell)) throw new U("kernel-failure", `SMLib ${r} did not produce a sheet (got ${i?.constructor?.name ?? typeof i}).`);
    return Js(i);
  } };
}
var Mr = 1e-7, ef = 0.1, bt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Vt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], St = (e, t) => [e[0] * t, e[1] * t, e[2] * t], ht = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], lh = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], ki = (e) => Math.sqrt(ht(e, e)), kn = (e, t) => ki(bt(e, t)), ol = (e) => St(e, 1 / ki(e));
function D1(e, t, n, o) {
  const s = bt(e, t), r = Math.cos(o), i = Math.sin(o);
  return Vt(t, Vt(Vt(St(s, r), St(lh(n, s), i)), St(n, ht(n, s) * (1 - r))));
}
function fh(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let s = 0; s < e.length; s++) {
    const r = e[s], i = e[(s + 1) % e.length], a = kn(r, i);
    t += a, n = Vt(n, St(Vt(r, i), a / 2)), o = Vt(o, [(r[1] - i[1]) * (r[2] + i[2]), (r[2] - i[2]) * (r[0] + i[0]), (r[0] - i[0]) * (r[1] + i[1])]);
  }
  return { pos: St(n, 1 / t), axis: ol(o) };
}
function tf(e, t, n) {
  let o = Vt(e, bt(n.pos, t.pos)), s = t.axis, r = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, ht(s, r))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4) return o;
  const a = bt(n.pos, t.pos);
  ht(a, s) < -1e-7 && (s = St(s, -1)), ht(a, r) < 1e-7 && (r = St(r, -1));
  const c = lh(s, r), l = Vt(St(r, ht(a, s)), St(s, -ht(a, r))), u = ht(l, s), f = ht(l, r), h = u * f > 0 && Math.abs(u) > 1e-4 && Math.abs(f) > 1e-4 ? -1 : 1, d = Math.acos(Math.max(-1, Math.min(1, ht(s, r) / (ki(s) * ki(r)))));
  return o = D1(o, n.pos, ol(c), d * h), o;
}
function z1(e, t, n, o) {
  const s = bt(t, e), r = bt(o, n), i = bt(e, n), a = ht(s, s), c = ht(s, r), l = ht(r, r), u = ht(s, i), f = ht(r, i), h = a * l - c * c;
  if (!(h <= 1e-24 * a * l))
    return { s: (c * f - l * u) / h, t: (a * f - c * u) / h };
}
function nf(e, t, n) {
  const o = bt(n, t);
  return ht(bt(e, t), o) / ht(o, o);
}
function L1(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], s = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: f } of e) for (let h = 0; h < 3; h++)
    o[h] = Math.min(o[h], f[h]), s[h] = Math.max(s[h], f[h]);
  const r = Math.hypot(s[0] - o[0], s[1] - o[1], s[2] - o[2]), i = Vt(t, St(ol(bt(n, t)), r)), a = [], c = (f) => f > 0 && f < 1;
  for (const f of e) for (const h of [t, i]) a.push({ vertex: f, p: f.p, d: kn(h, f.p) });
  for (let f = 0; f < e.length; f++) {
    const h = e[f].p, d = e[(f + 1) % e.length].p;
    for (const m of [t, i]) {
      const p = nf(m, h, d);
      if (c(p)) {
        const b = Vt(h, St(bt(d, h), p));
        a.push({ edge: f, t: p, p: b, d: kn(m, b) });
      }
    }
  }
  for (const f of e) {
    const h = nf(f.p, t, i);
    c(h) && a.push({ vertex: f, p: f.p, d: kn(f.p, Vt(t, St(bt(i, t), h))) });
  }
  for (let f = 0; f < e.length; f++) {
    const h = e[f].p, d = e[(f + 1) % e.length].p, m = z1(t, i, h, d);
    if (!m || !c(m.s) || !c(m.t)) continue;
    const p = Vt(h, St(bt(d, h), m.t));
    a.push({ edge: f, t: m.t, p, d: kn(p, Vt(t, St(bt(i, t), m.s))) });
  }
  if (!a.length) return;
  const l = Math.min(...a.map((f) => f.d));
  let u;
  for (const f of a) f.d <= l + Mr && (!u || kn(n, f.p) < kn(n, u.p)) && (u = f);
  return u;
}
function of(e, t, n, o, s) {
  const r = L1(e, t, n);
  if (!r) return;
  if (r.vertex) return r.vertex;
  const i = r.edge, a = e[i], c = e[(i + 1) % e.length], l = r.t;
  let u;
  if (l < ef ? u = a : 1 - l < ef && (u = c), u && !o(u)) return u;
  const f = kn(a.p, c.p);
  if (l * f < Mr || (1 - l) * f < Mr) return u;
  const h = { id: s(), p: r.p };
  return e.splice(i + 1, 0, h), h;
}
function B1(e, t = "authored") {
  const n = e.length;
  if (n < 2) return e.map((b) => [...b]);
  if (e.every((b) => b.length === e[0].length)) return t === "closest" ? U1(e) : e.map((b) => [...b]);
  let o = 0;
  const s = () => o++, r = e.map((b) => b.map((g) => ({ id: s(), p: g }))), i = e.map(fh), a = e.reduce((b, g) => b + g.length, 0), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (let b = n - 1; b > 0; b--) {
    const g = [...r[b]];
    if (g.length > a) return;
    for (const M of g) {
      const y = tf(M.p, i[b], i[b - 1]);
      if (kn(y, i[b - 1].pos) <= Mr) continue;
      const w = of(r[b - 1], i[b - 1].pos, y, (v) => l.has(v.id), s);
      if (!w) return;
      c.set(M.id, w.id), l.add(w.id);
    }
  }
  const u = /* @__PURE__ */ new Map();
  for (const [b, g] of c) u.has(g) || u.set(g, b);
  const f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const b of r[0]) {
    const g = [b.id];
    h.set(b.id, b.id);
    let M = b.id;
    for (; g.length < n && u.has(M) && (M = u.get(M), M !== b.id); )
      g.push(M), h.set(M, b.id);
    f.set(b.id, g);
  }
  const d = r[0].length;
  for (let b = 0; b < n - 1; b++) {
    const g = [...r[b]];
    if (g.length > a || g.length > d) return;
    for (const M of g) {
      const y = h.get(M.id);
      if (y === void 0) return;
      const w = f.get(y), v = new Set(r[b + 1].map((x) => x.id));
      if (w.some((x) => v.has(x))) continue;
      const $ = tf(M.p, i[b], i[b + 1]);
      if (kn($, i[b + 1].pos) <= Mr) continue;
      const E = of(r[b + 1], i[b + 1].pos, $, (x) => h.has(x.id), s);
      if (!E) return;
      w.push(E.id), h.set(E.id, y);
    }
  }
  const m = r[0], p = [m.map((b) => b.p)];
  for (let b = 1; b < n; b++) {
    const g = r[b];
    if (g.length !== m.length) return;
    const M = f.get(m[0].id)?.[b], y = f.get(m[1].id)?.[b], w = g.findIndex((x) => x.id === M), v = g.findIndex((x) => x.id === y);
    if (w < 0 || v < 0) return;
    const $ = g.length, E = (w + 1) % $ === v ? 1 : (v + 1) % $ === w ? -1 : 0;
    if (!E) return;
    p.push(Array.from({ length: $ }, (x, A) => g[((w + E * A) % $ + $) % $].p));
  }
  return p;
}
function U1(e) {
  return hh(e).map((t, n) => uh(e[n], t));
}
var uh = (e, { start: t, forward: n }) => Array.from({ length: e.length }, (o, s) => e[n ? (t + s) % e.length : ((t - s) % e.length + e.length) % e.length]);
function hh(e, t = e.map(fh)) {
  const n = t[0], o = [{ start: 0, forward: !0 }];
  let s = e[0], r = n.pos;
  for (let i = 1; i < e.length; i++) {
    const a = e[i], c = a.length;
    let l = t[i].pos;
    const u = bt(l, r);
    l = bt(l, St(n.axis, ht(u, n.axis)));
    const f = bt(r, l);
    let h = 1 / 0, d = 0, m = !0;
    const p = (g) => {
      let M = 0;
      for (let y = 0; y < c; y++) M += kn(s[y], Vt(a[g(y)], f));
      return M;
    };
    for (let g = 0; g < c; g++) {
      const M = p((w) => (g + w) % c);
      M < h && (h = M, d = g, m = !0);
      const y = p((w) => ((g - w) % c + c) % c);
      y < h && (h = y, d = g, m = !1);
    }
    const b = { start: d, forward: m };
    o.push(b), s = uh(a, b), r = l;
  }
  return o;
}
var sl = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], ec = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Vn = (e) => [e.x, e.y, e.z], wr = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-15 ? [e[0] / t, e[1] / t, e[2] / t] : null;
}, oo = (e, ...t) => {
  const n = [e[0], e[1], e[2]];
  for (const [o, s] of t)
    n[0] += o * s[0], n[1] += o * s[1], n[2] += o * s[2];
  return n;
};
function dh(e) {
  const t = e.bbox(), n = Math.max(1, t.diagonal), o = 1e-7 * n, s = { min: [1 / 0, 1 / 0, 1 / 0], max: [-1 / 0, -1 / 0, -1 / 0], tol: o };
  for (const r of e.vertices()) Dn(s, [r.x, r.y, r.z]);
  for (const r of e.edges({ seams: !0 })) j1(r, s);
  for (const r of e.faces()) H1(r, s);
  return Number.isFinite(s.min[0]) ? { min: s.min, max: s.max } : { min: [t.min.x, t.min.y, t.min.z], max: [t.max.x, t.max.y, t.max.z] };
}
function Dn(e, t) {
  for (let n = 0; n < 3; n++)
    t[n] < e.min[n] && (e.min[n] = t[n]), t[n] > e.max[n] && (e.max[n] = t[n]);
}
var _r = (e, t) => t.some((n, o) => n < e.min[o] - e.tol || n > e.max[o] + e.tol), mh = (e, t) => t.some((n) => _r(e, [n.x, n.y, n.z]));
function j1(e, t) {
  Dn(t, Vn(e.start)), Dn(t, Vn(e.end));
  const n = e.geomType;
  if (n === "line" || n === "circle" && G1(e, t)) return;
  let o = null;
  try {
    if (o = e.nurbs(), !mh(t, o.points)) return;
  } catch {
  }
  sf(n === "bspline" && o ? X1(o) : { t0: 0, t1: 1, spans: 1, at: (s) => Vn(e.pointAt(s)) }, t);
}
function G1(e, t) {
  const n = Vn(e.arcCenter), o = wr(Vn(e.normal)), s = e.radius;
  if (!o) return !1;
  for (const r of sl) {
    const i = wr(oo(r, [-ec(r, o), o]));
    if (i)
      for (const a of [1, -1]) {
        const c = oo(n, [a * s, i]);
        _r(t, c) && (e.isClosed || e.distanceTo(c) <= t.tol) && Dn(t, c);
      }
  }
  return !0;
}
function sf(e, t) {
  const n = Math.min(1024, Math.max(64, 8 * e.spans)), o = (e.t1 - e.t0) / n, s = [], r = (i) => i === n ? e.t1 : e.t0 + i * o;
  for (let i = 0; i <= n; i++) {
    const a = e.at(r(i));
    s.push(a), Dn(t, a);
  }
  for (let i = 0; i < 3; i++) for (const a of [1, -1]) {
    let c = 0;
    for (let u = 1; u <= n; u++) a * s[u][i] > a * s[c][i] && (c = u);
    V1((u) => {
      const f = e.at(u);
      return Dn(t, f), a * f[i];
    }, r(Math.max(0, c - 1)), r(Math.min(n, c + 1)));
  }
}
function V1(e, t, n) {
  const o = (Math.sqrt(5) - 1) / 2, s = 1e-12 * Math.max(1, Math.abs(t), Math.abs(n));
  let r = n - o * (n - t), i = t + o * (n - t), a = e(r), c = e(i);
  for (let l = 0; l < 60 && n - t > s; l++)
    a < c ? (t = r, r = i, a = c, i = t + o * (n - t), c = e(i)) : (n = i, i = r, c = a, r = n - o * (n - t), a = e(r));
}
function X1(e) {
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
      const b = n[p + h - t], g = n[p + 1 + h - m] - b, M = g > 0 ? (f - b) / g : 0;
      for (let y = 0; y < 4; y++) l[p][y] = (1 - M) * l[p - 1][y] + M * l[p][y];
    }
    const d = l[t];
    return [d[0] / d[3], d[1] / d[3], d[2] / d[3]];
  };
  return { t0: i, t1: a, spans: Math.max(1, c), at: u };
}
function H1(e, t) {
  const n = e.geomType;
  if (n === "plane" || n === "cylinder" || n === "cone" || n === "extrusion") return;
  const o = (s) => _r(t, s) && e.distanceTo(s) <= t.tol;
  if (n === "sphere") return K1(e, t, o);
  if (!(n === "torus" && W1(e, t, o)) && !e.isPlanar) {
    try {
      const s = e.nurbs();
      if (s.degrees[0] === 1 || s.degrees[1] === 1 || !mh(t, s.points.flat())) return;
    } catch {
    }
    Y1(e, t);
  }
}
function K1(e, t, n) {
  const o = Vn(e.axis.origin), s = e.radius;
  for (const r of sl) for (const i of [1, -1]) {
    const a = oo(o, [i * s, r]);
    n(a) && Dn(t, a);
  }
}
function W1(e, t, n) {
  const o = e.axis, s = Vn(o.origin), r = wr(Vn(o.direction)), i = e.majorRadius, a = e.radius;
  if (!r) return !1;
  for (const c of sl) {
    const l = wr(oo(c, [-ec(c, r), r]));
    if (l && Math.abs(ec(c, r)) < 1 - 1e-12)
      for (const u of [1, -1]) for (const f of [1, -1]) {
        const h = oo(s, [u * i, l], [f * a, c]);
        n(h) && Dn(t, h);
      }
    else q1(s, r, i, a, t, n);
  }
  return !0;
}
function q1(e, t, n, o, s, r) {
  const i = wr(Math.abs(t[0]) < 0.9 ? oo([1, 0, 0], [-t[0], t]) : oo([0, 1, 0], [-t[1], t])), a = [t[1] * i[2] - t[2] * i[1], t[2] * i[0] - t[0] * i[2], t[0] * i[1] - t[1] * i[0]];
  for (const c of [1, -1])
    if (_r(s, oo(e, [c * o, t])))
      for (let l = 0; l < 72; l++) {
        const u = 2 * Math.PI * l / 72, f = oo(e, [n * Math.cos(u), i], [n * Math.sin(u), a], [c * o, t]);
        if (r(f)) {
          Dn(s, f);
          break;
        }
      }
}
function Y1(e, t) {
  const o = [];
  for (let s = 0; s <= 24; s++) for (let r = 0; r <= 24; r++) o.push({ u: s / 24, v: r / 24, p: Vn(e.positionAt(s / 24, r / 24)) });
  for (let s = 0; s < 3; s++) for (const r of [1, -1]) {
    const a = o.filter((l) => _r(t, l.p)).sort((l, u) => r * u.p[s] - r * l.p[s]).find((l) => e.distanceTo(l.p) <= t.tol);
    if (!a) continue;
    Dn(t, a.p);
    const c = Z1(e, a, s, r, 1 / 24);
    e.distanceTo(c) <= t.tol && Dn(t, c);
  }
}
function Z1(e, t, n, o, s) {
  let { u: r, v: i } = t, a = o * t.p[n], c = t.p;
  for (let l = s; l > 1e-9; l /= 2)
    for (let u = !0, f = 0; u && f < 64; f++) {
      u = !1;
      for (const [h, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const m = Math.min(1, Math.max(0, r + h * l)), p = Math.min(1, Math.max(0, i + d * l)), b = Vn(e.positionAt(m, p));
        o * b[n] > a && (r = m, i = p, a = o * b[n], c = b, u = !0);
      }
    }
  return c;
}
var rf = 1024, go = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Wt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Pi = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function ph(e) {
  const n = 1e-9 * Math.max(1, ...e.flatMap((r) => r.map(Math.abs))), o = J1(e, n);
  if (o.length > rf) throw new U("unsupported", `Hull of ${o.length} distinct vertices exceeds the exact hull budget (${rf}).`);
  if (o.length < 4) throw new U("invalid-input", "A hull needs at least four non-coplanar points.");
  const s = Q1(o, n);
  return e0(o, s, Math.min(n, 1e-9));
}
function J1(e, t) {
  const n = Math.max(t * 4, 1e-300), o = /* @__PURE__ */ new Map(), s = [];
  for (const r of e) {
    const i = r.map((l) => Math.floor(l / n));
    let a = !1;
    for (let l = -1; l <= 1 && !a; l++) for (let u = -1; u <= 1 && !a; u++) for (let f = -1; f <= 1 && !a; f++)
      for (const h of o.get(`${i[0] + l},${i[1] + u},${i[2] + f}`) ?? []) if (Math.hypot(...go(r, h)) <= t) {
        a = !0;
        break;
      }
    if (a) continue;
    const c = i.join(",");
    (o.get(c) ?? o.set(c, []).get(c)).push(r), s.push(r);
  }
  return s;
}
function af(e, t, n, o) {
  const s = Pi(go(e[n], e[t]), go(e[o], e[t])), r = Math.hypot(...s), i = r > 0 ? [s[0] / r, s[1] / r, s[2] / r] : [0, 0, 0], a = [(e[t][0] + e[n][0] + e[o][0]) / 3, (e[t][1] + e[n][1] + e[o][1]) / 3, (e[t][2] + e[n][2] + e[o][2]) / 3];
  return { v: [t, n, o], n: i, d: Wt(i, a), area: r / 2, alive: !0 };
}
function Q1(e, t) {
  const n = e.length;
  let o = 0;
  for (let g = 1; g < n; g++) e[g][0] < e[o][0] && (o = g);
  let s = -1, r = -1;
  for (let g = 0; g < n; g++) {
    const M = Math.hypot(...go(e[g], e[o]));
    M > r && (r = M, s = g);
  }
  let i = -1;
  r = -1;
  const a = go(e[s], e[o]);
  for (let g = 0; g < n; g++) {
    const M = Math.hypot(...Pi(a, go(e[g], e[o])));
    M > r && (r = M, i = g);
  }
  if (!(r > t * Math.hypot(...a))) throw new U("invalid-input", "The hull is flat (all points collinear).");
  const c = af(e, o, s, i);
  let l = -1;
  r = -1;
  for (let g = 0; g < n; g++) {
    const M = Math.abs(Wt(c.n, e[g]) - c.d);
    M > r && (r = M, l = g);
  }
  if (!(r > t)) throw new U("invalid-input", "The hull is flat (all points coplanar).");
  const u = [], f = /* @__PURE__ */ new Map(), h = (g, M, y) => {
    const w = af(e, g, M, y), v = u.length;
    return u.push(w), f.set(g * n + M, v), f.set(M * n + y, v), f.set(y * n + g, v), v;
  }, d = (g) => {
    const M = u[g];
    M.alive = !1;
    const [y, w, v] = M.v;
    for (const $ of [y * n + w, w * n + v, v * n + y]) f.get($) === g && f.delete($);
  };
  Wt(c.n, e[l]) - c.d > 0 ? (h(o, i, s), h(o, s, l), h(s, i, l), h(i, o, l)) : (h(o, s, i), h(o, l, s), h(s, l, i), h(i, l, o));
  const m = /* @__PURE__ */ new Set([o, s, i, l]), p = e.reduce((g, M) => [g[0] + M[0] / n, g[1] + M[1] / n, g[2] + M[2] / n], [0, 0, 0]), b = [...e.keys()].filter((g) => !m.has(g)).sort((g, M) => Math.hypot(...go(e[M], p)) - Math.hypot(...go(e[g], p)));
  for (const g of b) {
    const M = e[g];
    let y = -1, w = t;
    for (let x = 0; x < u.length; x++) {
      const A = u[x];
      if (!A.alive) continue;
      const S = Wt(A.n, M) - A.d;
      S > w && (w = S, y = x);
    }
    if (y < 0) continue;
    const v = /* @__PURE__ */ new Set([y]), $ = [y];
    for (; $.length; ) {
      const x = $.pop(), [A, S, I] = u[x].v;
      for (const [P, C] of [[A, S], [S, I], [I, A]]) {
        const _ = f.get(C * n + P);
        _ === void 0 || v.has(_) || Wt(u[_].n, M) - u[_].d > t && (v.add(_), $.push(_));
      }
    }
    const E = [];
    for (const x of v) {
      const [A, S, I] = u[x].v;
      for (const [P, C] of [[A, S], [S, I], [I, A]]) {
        const _ = f.get(C * n + P);
        (_ === void 0 || !v.has(_)) && E.push([P, C]);
      }
    }
    for (const x of v) d(x);
    for (const [x, A] of E) h(x, A, g);
  }
  return u.filter((g) => g.alive);
}
function e0(e, t, n) {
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
    for (let M = 0; M < b.length; M++) {
      const [y, w, v] = t[b[M]].v;
      for (const [$, E] of [[y, w], [w, v], [v, y]]) {
        const x = s.get(E * o + $);
        if (x === void 0 || r[x] >= 0) continue;
        const A = t[x];
        Wt(A.n, d) < 1 - 1e-6 || A.v.some((S) => Math.abs(Wt(d, e[S]) - m) > n) || (r[x] = p, b.push(x));
      }
    }
    const g = b.length > 1 ? t0(b.map((M) => t[M].v), o) : t[h].v.slice();
    if (g) i.push(g);
    else {
      r[h] = p, i.push(t[h].v.slice());
      for (const M of b.slice(1))
        r[M] = i.length, i.push(t[M].v.slice());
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
function t0(e, t) {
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
function n0(e, t, n = 1e-9) {
  const o = [];
  for (const s of t) {
    const r = rl(e, s);
    if (s.length === 3 || !r) {
      o.push([...s]);
      continue;
    }
    const i = s.reduce((a, c) => a + Wt(r, e[c]), 0) / s.length;
    if (s.every((a) => Math.abs(Wt(r, e[a]) - i) <= n)) {
      o.push([...s]);
      continue;
    }
    o.push(...o0(e, s, r));
  }
  return o;
}
function rl(e, t) {
  const n = [0, 0, 0];
  for (let s = 0; s < t.length; s++) {
    const r = e[t[s]], i = e[t[(s + 1) % t.length]];
    n[0] += (r[1] - i[1]) * (r[2] + i[2]), n[1] += (r[2] - i[2]) * (r[0] + i[0]), n[2] += (r[0] - i[0]) * (r[1] + i[1]);
  }
  const o = Math.hypot(...n);
  return o > 0 ? [n[0] / o, n[1] / o, n[2] / o] : null;
}
function o0(e, t, n) {
  const o = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], s = Pi(n, o), r = Math.hypot(...s), i = [s[0] / r, s[1] / r, s[2] / r], a = Pi(n, i), c = new Map(t.map((m) => [m, [Wt(e[m], i), Wt(e[m], a)]])), l = (m, p, b) => {
    const [g, M] = c.get(m), [y, w] = c.get(p), [v, $] = c.get(b);
    return (y - g) * ($ - M) - (w - M) * (v - g);
  }, u = (m, p, b, g) => l(p, b, m) >= 0 && l(b, g, m) >= 0 && l(g, p, m) >= 0, f = [...t], h = [];
  let d = 0;
  for (; f.length > 3 && d++ < 10 * t.length * t.length; ) {
    let m = !1;
    for (let p = 0; p < f.length; p++) {
      const b = f[(p + f.length - 1) % f.length], g = f[p], M = f[(p + 1) % f.length];
      if (!(l(b, g, M) <= 0) && !f.some((y) => y !== b && y !== g && y !== M && u(y, b, g, M))) {
        h.push([b, g, M]), f.splice(p, 1), m = !0;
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
function s0(e, t) {
  const n = Math.max(1, ...e.flatMap((s) => s.map(Math.abs))), o = 1e-9 * n;
  for (const s of t) {
    const r = [0, 0, 0];
    for (let l = 0; l < s.length; l++) {
      const u = e[s[l]], f = e[s[(l + 1) % s.length]];
      r[0] += (u[1] - f[1]) * (u[2] + f[2]), r[1] += (u[2] - f[2]) * (u[0] + f[0]), r[2] += (u[0] - f[0]) * (u[1] + f[1]);
    }
    const i = Math.hypot(...r);
    if (!(i > 0)) return !1;
    const a = [r[0] / i, r[1] / i, r[2] / i], c = Wt(a, e[s[0]]);
    if (s.some((l) => Math.abs(Wt(a, e[l]) - c) > o) || e.some((l) => Wt(a, l) - c > o)) return !1;
  }
  return !0;
}
var Vr = (e) => {
  throw new U("kernel-failure", e);
}, r0 = (e) => `(${e.map((t) => +t.toPrecision(4)).join(", ")})`;
function gh(e, t, n = 1e-6) {
  const o = t.length / 3, s = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (let b = 0; b < e.length; b++)
    s[b % 3] = Math.min(s[b % 3], e[b]), r[b % 3] = Math.max(r[b % 3], e[b]);
  const i = Math.max(...r.map((b, g) => b - s[g])), a = 1e-7 * i, c = /* @__PURE__ */ new Map(), l = new Int32Array(e.length / 3);
  for (let b = 0; b < l.length; b++) {
    const g = [0, 1, 2].map((M) => Math.round(e[3 * b + M] / (10 * a))).join();
    c.has(g) || c.set(g, c.size), l[b] = c.get(g);
  }
  const u = (b, g) => {
    const M = 3 * t[3 * b + g];
    return [e[M], e[M + 1], e[M + 2]];
  }, f = new Float64Array(6 * o);
  let h = 0;
  for (let b = 0; b < o; b++) for (let g = 0; g < 3; g++) {
    const M = [u(b, 0)[g], u(b, 1)[g], u(b, 2)[g]];
    f[6 * b + g] = Math.min(...M), f[6 * b + 3 + g] = Math.max(...M), h += (f[6 * b + 3 + g] - f[6 * b + g]) / (3 * o);
  }
  const d = Math.max(2 * h, i / 96), m = /* @__PURE__ */ new Map(), p = Math.ceil(i / d) + 2;
  for (let b = 0; b < o; b++) {
    const g = (w, v) => Math.floor((f[6 * b + v + w] - s[w]) / d), M = [];
    for (let w = g(0, 0); w <= g(0, 3); w++) for (let v = g(1, 0); v <= g(1, 3); v++) for (let $ = g(2, 0); $ <= g(2, 3); $++) M.push((w * p + v) * p + $);
    const y = /* @__PURE__ */ new Set();
    for (const w of M) for (const v of m.get(w) ?? []) {
      if (y.has(v)) continue;
      y.add(v);
      let $ = !1;
      for (let I = 0; I < 3 && !$; I++) $ = f[6 * b + I] > f[6 * v + 3 + I] || f[6 * v + I] > f[6 * b + 3 + I];
      if ($) continue;
      const E = [0, 1, 2].map((I) => l[t[3 * b + I]]), x = [0, 1, 2].map((I) => l[t[3 * v + I]]);
      if (E.some((I) => x.includes(I))) continue;
      const A = [0, 1, 2].map((I) => u(b, I)), S = [0, 1, 2].map((I) => u(v, I));
      for (let I = 0; I < 3; I++) {
        const P = cf(A[I], A[(I + 1) % 3], S, a, n) ?? cf(S[I], S[(I + 1) % 3], A, a, n);
        if (P) return P;
      }
    }
    for (const w of M) {
      const v = m.get(w);
      v ? v.push(b) : m.set(w, [b]);
    }
  }
  return null;
}
function cf(e, t, [n, o, s], r, i) {
  const a = o[0] - n[0], c = o[1] - n[1], l = o[2] - n[2], u = s[0] - n[0], f = s[1] - n[1], h = s[2] - n[2], d = c * h - l * f, m = l * u - a * h, p = a * f - c * u, b = d * d + m * m + p * p, g = Math.sqrt(b);
  if (!(g > r * r)) return null;
  const M = ((e[0] - n[0]) * d + (e[1] - n[1]) * m + (e[2] - n[2]) * p) / g, y = ((t[0] - n[0]) * d + (t[1] - n[1]) * m + (t[2] - n[2]) * p) / g;
  if (Math.abs(M) <= r || Math.abs(y) <= r || M > 0 == y > 0) return null;
  const w = M / (M - y), v = e[0] + (t[0] - e[0]) * w, $ = e[1] + (t[1] - e[1]) * w, E = e[2] + (t[2] - e[2]) * w, x = v - n[0], A = $ - n[1], S = E - n[2], I = ((A * h - S * f) * d + (S * u - x * h) * m + (x * f - A * u) * p) / b, P = ((c * S - l * A) * d + (l * x - a * S) * m + (a * A - c * x) * p) / b;
  return I > i && P > i && I + P < 1 - i ? [v, $, E] : null;
}
function bh(e, t, n, o, s) {
  t.isValid() || Vr(`The ${n} did not give a valid closed solid. ${s}`);
  const r = e.scope(() => t.solids().length);
  r !== 1 && Vr(`The ${n} fell into ${r} pieces. ${s}`);
  const i = t.volume;
  (!(i > 0) || !(Math.abs(i - o.volume) <= o.tolerance * Math.abs(o.volume) + (o.slack ?? 0))) && Vr(`The ${n} has a volume of ${+i.toPrecision(7)} mm^3 where its shape should have ${+o.volume.toPrecision(7)} mm^3, so it was refused. ${s}`);
  const a = t.bbox(), c = Math.hypot(a.max.x - a.min.x, a.max.y - a.min.y, a.max.z - a.min.z);
  let l = null;
  for (const u of [2e-3, 2e-4])
    if (l = e.scope(() => {
      const f = t.mesh(u * c, 15);
      return gh(f.vertices, f.triangles);
    }), !l) return;
  Vr(`The ${n} runs through itself near ${r0(l)}. ${s}`);
}
var is = (e) => {
  throw new U("invalid-input", e);
}, Xn = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Fn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], _s = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], sr = 1e-9, lf = 3;
function i0(e, t) {
  const n = Array.isArray(e) ? [e] : e && typeof e == "object" && "outer" in e ? [e.outer, ...e.holes ?? []] : [null];
  for (const o of n)
    (!Array.isArray(o) || o.length < 3 || o.some((s) => !Number.isInteger(s) || s < 0 || s >= t)) && is("Polyhedron faces must index at least three existing points.");
  return n;
}
function a0(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.map((s, r) => {
    const i = s.join();
    return n.get(i) ?? (n.set(i, r), r);
  });
  return t.map((s) => s.map((r) => r.map((i) => o[i])));
}
function yh(e, t) {
  const n = [0, 0, 0];
  for (const o of t) for (let s = 1; s + 1 < o.length; s++) {
    const r = _s(Xn(e[o[s]], e[o[0]]), Xn(e[o[s + 1]], e[o[0]]));
    n[0] += r[0], n[1] += r[1], n[2] += r[2];
  }
  return n;
}
function Mh(e, t) {
  const n = rl(e, t[0]), o = [...new Set(t.flat())];
  if (!n) return null;
  const s = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], r = _s(n, s), i = Math.hypot(...r), a = [r[0] / i, r[1] / i, r[2] / i], c = _s(n, a), l = e[o[0]], u = [];
  for (const f of [o.map(() => 1), o.map((h) => Fn(Xn(e[h], l), a)), o.map((h) => Fn(Xn(e[h], l), c))]) {
    const h = Float64Array.from(f), d = Math.hypot(...h);
    Ni(u, h), Ni(u, h);
    const m = Math.hypot(...h);
    m > 1e-9 * d && u.push(h.map((p) => p / m));
  }
  return { ids: o, n, basis: u };
}
function Ni(e, t) {
  for (const n of e) {
    let o = 0;
    for (let s = 0; s < t.length; s++) o += n[s] * t[s];
    for (let s = 0; s < t.length; s++) t[s] -= o * n[s];
  }
}
function wh(e, t) {
  const n = e[t.ids[0]], o = Float64Array.from(t.ids, (s) => Fn(Xn(e[s], n), t.n));
  return Ni(t.basis, o), o;
}
function c0(e, t) {
  if (t.length === 1 && t[0].length === 3) return 0;
  const n = Mh(e, t);
  return n ? wh(e, n).reduce((o, s) => Math.max(o, Math.abs(s)), 0) : 0;
}
function l0(e, t) {
  const n = e.map((r) => [r[0], r[1], r[2]]), o = t.filter((r) => r.length > 1 || r[0].length > 3), s = 3 * e.length;
  for (let r = 0; r < 12; r++) {
    const i = o.map((p) => Mh(n, p)).filter((p) => p !== null), a = i.map((p) => wh(n, p).map((b) => -b));
    if (a.every((p) => p.every((b) => Math.abs(b) <= sr / 20))) return n;
    const c = (p) => {
      const b = new Float64Array(s);
      return i.forEach((g, M) => g.ids.forEach((y, w) => {
        for (let v = 0; v < 3; v++) b[3 * y + v] += g.n[v] * p[M][w];
      })), b;
    }, l = (p) => p.reduce((b, g) => b + g * g, 0), u = new Float64Array(s);
    let f = c(a), h = f.slice(), d = l(f);
    const m = 1e-24 * d;
    for (let p = 0; p < 4e3 && d > m; p++) {
      const b = i.map((v) => {
        const $ = Float64Array.from(v.ids, (E) => h[3 * E] * v.n[0] + h[3 * E + 1] * v.n[1] + h[3 * E + 2] * v.n[2]);
        return Ni(v.basis, $), $;
      }), g = b.reduce((v, $) => v + l($), 0);
      if (!(g > 0)) break;
      const M = d / g;
      for (let v = 0; v < s; v++) u[v] += M * h[v];
      a.forEach((v, $) => {
        for (let E = 0; E < v.length; E++) v[E] -= M * b[$][E];
      }), f = c(a);
      const y = l(f), w = y / d;
      d = y, h = h.map((v, $) => f[$] + w * v);
    }
    n.forEach((p, b) => {
      for (let g = 0; g < 3; g++) p[g] += u[3 * b + g];
    });
  }
  return null;
}
function f0(e, t, n) {
  const o = t.map((r) => c0(e, r));
  let s = t.flatMap((r, i) => o[i] <= Math.max(n, sr) ? [r] : tc(e, r));
  if (n <= sr || o.every((r) => r <= sr)) return { points: e, faces: s };
  for (let r = 0; r < 12; r++) {
    const i = l0(e, s), a = /* @__PURE__ */ new Set();
    if (i && i.forEach((h, d) => {
      Math.hypot(...Xn(h, e[d])) > lf * n && a.add(d);
    }), i && !a.size) return { points: i, faces: s };
    const c = (h) => h.reduce((d, m) => d + m.length, 0), l = s.filter((h) => c(h) > 3 && (!i || h.some((d) => d.some((m) => a.has(m)))));
    if (!l.length) break;
    const u = Math.min(...l.map(c)), f = new Set(l.filter((h) => c(h) === u));
    s = s.flatMap((h) => f.has(h) ? tc(e, h) : [h]);
  }
  return is(`The vertices cannot be moved onto their faces within ${lf} times the tolerance of ${n}.`);
}
function tc(e, t) {
  const n = rl(e, t[0]);
  if (!n) return is("A polyhedron face has no area.");
  if (t.length === 1 && t[0].length === 3) return [t];
  const o = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], s = _s(n, o), r = Math.hypot(...s), i = [s[0] / r, s[1] / r, s[2] / r], a = _s(n, i), c = new Map(t.flat().map(($) => [$, [Fn(e[$], i), Fn(e[$], a)]])), l = ($, E, x) => {
    const [A, S] = c.get($), [I, P] = c.get(E), [C, _] = c.get(x);
    return (I - A) * (_ - S) - (P - S) * (C - A);
  }, u = () => is("A polyhedron face whose vertices do not lie in one plane could not be split into triangles: its loops cross or touch.");
  let f = [...t[0]];
  const h = ($) => $.reduce((E, x) => c.get(x)[0] > c.get(E)[0] ? x : E, $[0]), d = t.slice(1).map(($) => ({ h: $, m: h($) })).sort(($, E) => c.get(E.m)[0] - c.get($.m)[0]), m = ($, E, x, A) => x !== $ && x !== E && A !== $ && A !== E && l($, E, x) * l($, E, A) <= 0 && l(x, A, $) * l(x, A, E) <= 0;
  d.forEach(({ h: $, m: E }, x) => {
    const A = f.map((C, _) => ({ i: C, pos: _, d: Math.hypot(c.get(C)[0] - c.get(E)[0], c.get(C)[1] - c.get(E)[1]) })).sort((C, _) => C.d - _.d), S = [f, ...d.slice(x).map((C) => C.h)], I = A.find(({ i: C, pos: _ }) => {
      if (S.some((O) => O.some((F, D) => m(E, C, F, O[(D + 1) % O.length])))) return !1;
      const k = f[(_ + f.length - 1) % f.length], N = f[(_ + 1) % f.length];
      return l(k, C, N) > 0 ? l(k, C, E) > 0 && l(C, N, E) > 0 : l(k, C, E) > 0 || l(C, N, E) > 0;
    });
    if (!I) return u();
    const P = $.indexOf(E);
    f = [...f.slice(0, I.pos + 1), ...$.slice(P), ...$.slice(0, P + 1), ...f.slice(I.pos)];
  });
  const p = f.map(($) => ({ i: $, x: c.get($)[0], y: c.get($)[1], quality: 0, block: null, gone: !1, fresh: !1 }));
  p.forEach(($, E) => {
    $.prev = p[(E + p.length - 1) % p.length], $.next = p[(E + 1) % p.length];
  });
  const b = ($, E) => ($.x - E.x) ** 2 + ($.y - E.y) ** 2, g = ($, E, x) => (E.x - $.x) * (x.y - $.y) - (E.y - $.y) * (x.x - $.x), M = ($) => {
    const E = $.prev, x = $.next, A = g(E, $, x);
    if ($.fresh = !0, $.block = null, $.quality = A > 0 ? A / (b(E, $) + b($, x) + b(E, x)) : 0, $.quality > 0) {
      for (let S = x.next; S !== E; S = S.next)
        if (S.i !== E.i && S.i !== $.i && S.i !== x.i && g(E, $, S) >= 0 && g($, x, S) >= 0 && g(x, E, S) >= 0) {
          $.block = S;
          break;
        }
    }
  }, y = [];
  let w = p[0];
  for (let $ = p.length; $ > 3; $--) {
    let E = null, x = w;
    do
      (!x.fresh || x.block?.gone) && M(x), !x.block && x.quality > (E?.quality ?? 0) && (E = x), x = x.next;
    while (x !== w);
    if (!E) return u();
    y.push([[E.prev.i, E.i, E.next.i]]), E.gone = !0, E.prev.next = E.next, E.next.prev = E.prev, E.prev.fresh = E.next.fresh = !1, w = E.next;
  }
  y.push([[w.prev.i, w.i, w.next.i]]);
  const v = ($) => $.reduce((E, x) => E + Fn(yh(e, x), n), 0);
  return Math.abs(v(y) - v([t])) <= 1e-9 * Math.abs(v([[t[0]]])) ? y : u();
}
function u0(e, t) {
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
      const m = yh(e, d);
      f += Fn(Xn(e[d[0][0]], l), m) / 6, h += Math.hypot(...m);
      for (let p = 0; p < 3; p++) u[p] += m[p];
    }
    return { faces: i, volume: f, closed: Math.hypot(...u) <= 1e-6 * h, box: [a, c] };
  });
}
function h0(e, t, n) {
  if (n.some((s, r) => s < t.box[0][r] || s > t.box[1][r])) return !1;
  let o = 0;
  for (const s of t.faces) for (const r of s) for (let i = 1; i + 1 < r.length; i++) {
    const a = Xn(e[r[0]], n), c = Xn(e[r[i]], n), l = Xn(e[r[i + 1]], n), u = Math.hypot(...a), f = Math.hypot(...c), h = Math.hypot(...l);
    o += 2 * Math.atan2(Fn(a, _s(c, l)), u * f * h + Fn(a, c) * h + Fn(c, l) * u + Fn(l, a) * f);
  }
  return Math.abs(o) > 2 * Math.PI;
}
function d0(e, t) {
  const n = (r, i) => r !== i && Math.abs(r.volume) < Math.abs(i.volume) && h0(e, i, e[r.faces[0][0][0]]), o = t.filter((r) => r.volume > 0).map((r) => ({ body: r, voids: [] })), s = (r) => t.filter((i) => n(r, i)).sort((i, a) => Math.abs(i.volume) - Math.abs(a.volume))[0];
  for (const r of t) {
    const i = s(r);
    if (r.volume > 0) {
      i && i.volume > 0 && is("One shell of the polyhedron lies inside another and points outwards too; the faces of a void must point into the void.");
      continue;
    }
    const a = o.find((c) => c.body === i);
    if (!a) return is("A shell of the polyhedron points inwards (its faces run clockwise seen from outside) and does not lie inside a body.");
    a.voids.push(r);
  }
  return o;
}
function m0(e, t) {
  const n = gh(e.flat(), t.flatMap((o) => tc(e, o)).flat(2), -1e-9);
  n && is(`The polyhedron faces run through each other near (${n.map((o) => +o.toPrecision(4)).join(", ")}).`);
}
var st = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], xe = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], at = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Pe = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ft = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ke = (e) => Math.hypot(e[0], e[1], e[2]), yt = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), fo = (e) => at(e, 1 / Ke(e)), vh = (e, t, n) => st(at(e, 1 - n), t, n), Qn = (e) => [e.x, e.y, e.z];
function _i(e, t, n) {
  const o = Math.cos(n);
  return st(st(at(e, o), Ft(t, e), Math.sin(n)), t, Pe(t, e) * (1 - o));
}
var Jo = (e, t = 1) => [e[0] * t, e[1] * t, e[2] * t, t], fn = (e) => [e[0] / e[3], e[1] / e[3], e[2] / e[3]], ra = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n, e[3] + (t[3] - e[3]) * n];
function p0(e, t) {
  const n = [], o = [];
  let s = e;
  for (; s.length; )
    n.push(s[0]), o.unshift(s.at(-1)), s = s.slice(1).map((r, i) => ra(s[i], r, t));
  return [n, o];
}
function g0(e) {
  const t = e.length;
  return Array.from({ length: t + 1 }, (n, o) => o === 0 ? e[0] : o === t ? e[t - 1] : ra(e[o], e[o - 1], o / t));
}
function b0(e, t) {
  let n = e;
  for (; n.length <= t; ) n = g0(n);
  return n;
}
function y0(e) {
  const t = e.length - 1, n = e[0][3], o = e[t][3];
  return n === 1 && o === 1 ? e : e.map((s, r) => {
    const i = 1 / (n ** ((t - r) / t) * o ** (r / t));
    return [s[0] * i, s[1] * i, s[2] * i, s[3] * i];
  });
}
function To(e, t) {
  const n = e.length - 1;
  let o = e, s = [0, 0, 0, 0], r = [0, 0, 0, 0];
  for (let f = n; f > 0; f--)
    f === 2 && (s = [0, 1, 2, 3].map((h) => n * (n - 1) * (o[2][h] - 2 * o[1][h] + o[0][h]))), f === 1 && (r = [0, 1, 2, 3].map((h) => n * (o[1][h] - o[0][h]))), o = o.slice(1).map((h, d) => ra(o[d], h, t));
  const i = o[0], a = i[3], c = fn(i), l = [0, 1, 2].map((f) => (r[f] - r[3] * c[f]) / a), u = [0, 1, 2].map((f) => (s[f] - 2 * r[3] * l[f] - s[3] * c[f]) / a);
  return [c, l, u];
}
function xh(e, t, n, o) {
  const s = n.map((l, u) => Jo(l, o?.[u] ?? 1)), r = t[e], i = t[n.length], a = [0], c = [];
  for (let l = e; l < n.length; l++) {
    const u = t[l], f = t[l + 1];
    f - u > 1e-12 * (i - r) && (c.push(Array.from({ length: e + 1 }, (h, d) => {
      const m = Array.from({ length: e + 1 }, (p, b) => s[l - e + b]);
      for (let p = 1; p <= e; p++) {
        const b = p <= e - d ? u : f;
        for (let g = e; g >= p; g--) {
          const M = t[l - e + g], y = t[l + 1 + g - p];
          m[g] = ra(m[g - 1], m[g], (b - M) / (y - M));
        }
      }
      return m[e];
    })), a.push((f - r) / (i - r)));
  }
  return a[a.length - 1] = 1, { breaks: a, segments: c };
}
function M0(e, t) {
  let n = 0;
  for (; n < e.segments.length - 1 && t >= e.breaks[n + 1]; ) n++;
  return [n, Math.max(0, Math.min(1, (t - e.breaks[n]) / (e.breaks[n + 1] - e.breaks[n])))];
}
function nc(e, t) {
  const [n, o] = M0(e, t);
  return To(e.segments[n], o)[0];
}
function $h(e, t, n = 1e-9) {
  const o = [...e.breaks], s = [...e.segments];
  for (const r of t) {
    if (o.some((a) => Math.abs(a - r) <= n)) continue;
    const i = o.findIndex((a) => a > r) - 1;
    s.splice(i, 1, ...p0(s[i], (r - o[i]) / (o[i + 1] - o[i]))), o.splice(i + 1, 0, r);
  }
  return { breaks: o, segments: s };
}
function w0(e, t, n) {
  const o = $h(e, [t, n].filter((l) => l > 1e-9 && l < 0.999999999)), s = (l) => o.breaks.findIndex((u) => Math.abs(u - l) <= 2e-9), r = s(t), i = s(n), a = o.breaks[r], c = o.breaks[i];
  return { breaks: o.breaks.slice(r, i + 1).map((l) => (l - a) / (c - a)), segments: o.segments.slice(r, i) };
}
var oc = (e) => ({ breaks: e.breaks.map((t) => 1 - t).reverse(), segments: e.segments.map((t) => [...t].reverse()).reverse() }), Ci = (() => {
  const e = Math.sqrt(5 - 2 * Math.sqrt(1.4285714285714286)) / 3, t = Math.sqrt(5 + 2 * Math.sqrt(10 / 7)) / 3, n = (322 + 13 * Math.sqrt(70)) / 900, o = (322 - 13 * Math.sqrt(70)) / 900;
  return [[-t, o], [-e, n], [0, 128 / 225], [e, n], [t, o]].map(([s, r]) => [(1 + s) / 2, r / 2]);
})(), v0 = class Eh {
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
      r && this.joins.push({ at: o, turn: Cr(To(t[r - 1], 1)[1], To(s, 0)[1]) });
      for (let i = 0; i < n; i++) {
        const a = i / n, c = (i + 1) / n, l = Sa(s, a, c);
        this.cells.push({ segment: s, t0: a, t1: c, s0: o, s1: o + l }), o += l;
      }
    }), this.length = o;
  }
  reversed() {
    return new Eh(this.segments.map((t) => [...t].reverse()).reverse());
  }
  /** Points along the curve, `n` (even) steps per segment, each with its share `ds` of the length (Simpson's
   * rule); the first point of a segment carries the turn (radians) from the segment before. */
  *walk(t) {
    let n = 0;
    for (let o = 0; o < this.segments.length; o++) {
      const s = this.segments[o];
      for (let r = 0; r <= t; r++) {
        r && (n += Sa(s, (r - 1) / t, r / t));
        const { speed: i, ...a } = ff(s, r / t);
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
      const b = (Sa(r, i, f) - u) / (Ke(To(r, f)[1]) || 1);
      if (f = Math.max(i, Math.min(a, f - b)), Math.abs(b) < 1e-15) break;
    }
    const { point: h, tangent: d, curvature: m } = ff(r, f);
    return { point: h, tangent: d, curvature: m };
  }
};
function ff(e, t) {
  const [n, o, s] = To(e, t), r = Ke(o), i = at(o, 1 / r);
  return { point: n, tangent: i, curvature: at(st(s, i, -Pe(s, i)), 1 / (r * r)), speed: r };
}
function Sa(e, t, n) {
  let o = 0;
  for (const [s, r] of Ci) o += r * Ke(To(e, t + (n - t) * s)[1]);
  return o * (n - t);
}
var Cr = (e, t) => Math.atan2(Ke(Ft(e, t)), Pe(e, t));
function x0(e, t) {
  const n = e.length - 1, o = t[0].length, s = e[1] - e[0], r = e[n] - e[n - 1], i = (u) => {
    const f = vr(e, t, u, u);
    return u.map((h, d) => (6 * (t[1][d] - t[0][d]) / s - 4 * f[0][d] - 2 * f[1][d]) / s - (2 * f[n - 1][d] + 4 * f[n][d] - 6 * (t[n][d] - t[n - 1][d]) / r) / r);
  }, a = i(new Float64Array(o)), c = i(new Float64Array(o).fill(1)), l = a.map((u, f) => u / (u - c[f]));
  return vr(e, t, l, l);
}
function vr(e, t, n, o) {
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
function Or(e, t, n, o, s, r, i) {
  const a = t - e, c = (i - e) / a, l = 1 - c, u = l * l * (1 + 2 * c), f = c * c * (1 + 2 * l), h = a * c * l * l, d = -a * c * c * l;
  return Float64Array.from({ length: n.length }, (m, p) => u * n[p] + f * o[p] + h * s[p] + d * r[p]);
}
function Sh(e, t, n = !1) {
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
var $0 = 1e-4, E0 = 16, uf = (e) => `(${e.map((t) => +t.toPrecision(4)).join(", ")})`;
function Aa(e, t, n) {
  const o = Ft(t, n), s = Ke(o);
  return s < 1e-15 ? e : _i(e, at(o, 1 / s), Math.atan2(s, Pe(t, n)));
}
function S0(e, t, n, o) {
  const { up: s, twist: r = 0, scale: i, orient: a = !0, corners: c } = o, l = s === "fixed", u = e.extrude(t, 1).massProperties(1), f = u.volume, h = t.bbox(), d = o.anchor === "origin" ? [0, 0, 0] : Array.isArray(o.anchor) ? [o.anchor[0], o.anchor[1], 0] : [(h.min.x + h.max.x) / 2, (h.min.y + h.max.y) / 2, 0], m = (_) => [_[0] - d[0], _[1] - d[1], 0], p = [...t.faces()].flatMap((_) => [..._.outerWire().edges()]).flatMap((_) => Array.from({ length: _.geomType === "line" ? 1 : 24 }, (k, N) => m(Qn(_.pointAt(N / 24))))), b = A0(i), g = at(m(Qn(u.center)), f), M = n.at(0).tangent, y = r === 0 && i === void 0 && s === void 0;
  let w = [0, 0, M[2] < 0 ? -1 : 1], v = M;
  const $ = w[2], E = (_) => a ? Aa(_, w, M) : _;
  let x = E([1, 0, 0]), A = E([0, 1, 0]);
  w = E(w);
  let S, I = 0, P = a || l;
  const C = T0(n);
  for (const _ of n.walk(E0)) {
    if (_.turn > $0)
      if (c === "pieces") P = !1;
      else {
        if (!C || !y) throw new U("unsupported", `The sweep path has a corner near ${uf(_.point)}, which can be mitred only on a path in one plane, without twist, scale or an up direction. Let its pieces meet in one direction (a spline takes startTangent and endTangent), round the corner, or sweep in 'pieces'.`);
        {
          const z = fo(xe(_.tangent, at(v, Pe(_.tangent, v))));
          I -= 2 * Math.tan(_.turn / 2) * Pe(st(at(x, g[0]), A, g[1]), z);
        }
      }
    if (typeof s == "object" || s === "frenet") {
      const z = s === "frenet" ? _.curvature : s, R = xe(z, at(_.tangent, Pe(z, _.tangent)));
      if (Ke(R) > 1e-9 * Ke(z)) {
        const L = fo(R), B = Ft(_.tangent, L);
        S ?? (S = [Pe(x, L), Pe(x, B)]), x = st(at(L, S[0]), B, S[1]), A = at(Ft(_.tangent, x), $);
      } else P = !1;
    } else l || (x = Aa(x, v, _.tangent), A = Aa(A, v, _.tangent));
    v = _.tangent;
    const k = b(_.s / n.length), N = r * Math.PI / 180 * _.s / n.length;
    if (l) {
      I += _.ds * f * k ** 2 * Math.abs(Pe(w, v));
      continue;
    }
    const O = Pe(N ? _i(x, v, N) : x, _.curvature), F = Pe(N ? _i(A, v, N) : A, _.curvature), D = k * Math.max(...p.map((z) => z[0] * O + z[1] * F));
    if (P && D >= 1 - 1e-6) {
      const z = 1 / Ke(_.curvature);
      throw new U("kernel-failure", `The sweep path bends too tightly near ${uf(_.point)}: its radius there is ${+z.toPrecision(3)} mm, and the profile reaches ${+(D * z).toPrecision(3)} mm towards the inside. Use a gentler curve or a smaller profile.`);
    }
    I += _.ds * (f * k ** 2 - k ** 3 * (g[0] * O + g[1] * F));
  }
  return (_) => bh(e, _, "sweep", { volume: P ? I : _.volume, tolerance: 1e-4 }, "Use a gentler path or a smaller profile, and keep the path clear of itself.");
}
function A0(e) {
  if (e === void 0) return () => 1;
  if (!Array.isArray(e[0])) {
    const [r, i] = e;
    return (a) => r + (i - r) * a;
  }
  const t = e, n = t.map((r) => r[0]), o = t.map((r) => r[1]), s = Sh(n, o, !0);
  return (r) => {
    let i = 0;
    for (; i < n.length - 2 && r > n[i + 1]; ) i++;
    return Or(n[i], n[i + 1], [o[i]], [o[i + 1]], [s[i]], [s[i + 1]], r)[0];
  };
}
function T0(e) {
  const t = [...e.walk(8)].map((a) => a.point), n = t[0], o = t.reduce((a, c) => Ke(xe(c, n)) > Ke(xe(a, n)) ? c : a, n), s = xe(o, n);
  if (Ke(s) === 0) return !0;
  const r = t.reduce((a, c) => {
    const l = Ft(s, xe(c, n));
    return Ke(l) > Ke(a) ? l : a;
  }, [0, 0, 0]);
  if (Ke(r) <= 1e-9 * Ke(s) ** 2) return !0;
  const i = fo(r);
  return Cr(s, i) > 0 && t.every((a) => Math.abs(Pe(xe(a, n), i)) <= 1e-6 * e.length);
}
var eo = (e) => [e.x, e.y, e.z], hf = (e) => e._identity(), df = 48;
function I0(e) {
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
      for (let M = 0; M < 4; M++) c[m][M] = (1 - g) * c[m - 1][M] + g * c[m][M];
    }
    const h = c[t];
    return [h[0] / h[3], h[1] / h[3], h[2] / h[3]];
  };
}
function k0(e, t) {
  const n = eo(e.start), o = eo(e.end);
  if (t === "line") return [n, o];
  let s = (a) => eo(e.pointAt(a)), r = 16;
  if (t === "circle") {
    const a = e.length / (2 * Math.PI * Math.max(e.radius, 1e-12));
    r = Math.max(4, Math.min(df, Math.ceil(48 * a)));
  } else if (t === "bspline")
    try {
      const a = e.nurbs(), c = I0(a), l = c(0), u = (f, h) => Math.hypot(f[0] - h[0], f[1] - h[1], f[2] - h[2]);
      s = u(l, n) <= u(l, o) ? c : (f) => c(1 - f), r = Math.max(8, Math.min(df, 4 * (a.points.length - a.degree)));
    } catch {
    }
  const i = [n];
  for (let a = 1; a < r; a++) i.push(s(a / r));
  return i.push(o), i;
}
function Ah(e) {
  const t = [...e.faces()], n = /* @__PURE__ */ new Map(), o = t.map((r, i) => {
    n.set(hf(r), i);
    const a = r.geomType, c = r.interiorPoint(), l = { index: i, name: r.name, surface: a, area: r.area, point: eo(c), normal: eo(r.normalAt(c)) };
    if (a === "cylinder" || a === "cone" || a === "sphere" || a === "torus") {
      const u = r.axis;
      return { ...l, radius: r.radius, axis: { origin: eo(u.origin), direction: eo(u.direction) } };
    }
    return l;
  }), s = [...e.edges()].map((r, i) => {
    const a = r.geomType, c = k0(r, a), l = [...r.faces()].map((f) => n.get(hf(f))).filter((f) => f !== void 0), u = { index: i, curve: a, faces: l, length: r.length, closed: r.isClosed, points: c };
    return a === "circle" ? { ...u, radius: r.radius, center: eo(r.arcCenter), axis: eo(r.normal) } : u;
  });
  return { faces: o, edges: s };
}
function P0(e, t) {
  const n = [...e.faces()];
  if (t.length !== n.length) throw new RangeError(`nameFaces: ${t.length} names for ${n.length} faces.`);
  const o = t.flatMap((r, i) => r === null ? [] : [i]);
  return o.length ? e._withFaceAttrs("named", o.map((r) => n[r]), null, o.map((r) => t[r])) : e;
}
function il(e, t) {
  const n = [...e.edges()];
  if (!t.length) throw new RangeError("Select at least one edge.");
  if (new Set(t).size !== t.length) throw new RangeError("Each edge may be selected once.");
  return t.map((o) => {
    if (!Number.isInteger(o) || o < 0 || o >= n.length) throw new RangeError(`Edge index ${o} is not an edge of this solid (it has ${n.length}).`);
    return n[o];
  });
}
var mf = 1e-6;
function Th(e, t, n, o) {
  const [s, r] = o;
  return s || r ? e.Spline([t, ...n], { tangents: [s ?? null, r ?? null] }) : e.Spline(t, ...n);
}
function sc(e, t, n, o) {
  (!Number.isInteger(o) || o < 1 || o > 32) && V(`${e}: the degree must be a whole number from 1 to 32.`), (!Array.isArray(t) || t.length !== n + o + 1) && V(`${e}: ${n} control points of degree ${o} need ${n + o + 1} knots.`), ve(`${e} knots`, ...t), t.some((s, r) => r > 0 && s < t[r - 1]) && V(`${e}: the knots must not decrease.`);
}
function Ih(e, t, n) {
  const o = n.points.map((c) => an("NURBS point", c));
  sc("A NURBS curve", n.knots, o.length, n.degree), n.weights && (n.weights.length !== o.length && V("A NURBS curve needs one weight per control point."), Ne("NURBS weights", ...n.weights));
  const s = e.Edge.fromNurbs({ degree: n.degree, knots: [...n.knots], points: o.map(Se), weights: n.weights ? [...n.weights] : null }), r = s.pointAt(0), i = s.pointAt(1), a = o.at(-1);
  return Math.hypot(r.x - t[0], r.y - t[1], r.z - t[2]) > mf && V("A NURBS curve must start where the path before it ends."), Math.hypot(i.x - a[0], i.y - a[1], i.z - a[2]) > mf && V("A NURBS curve must end at its last control point (repeat the end knots degree + 1 times)."), s;
}
function N0(e, t, n) {
  if (n.kind === "line") {
    const o = Se(an("Curve point", n.to));
    return { edge: e.Line(t, o), to: o };
  }
  if (n.kind === "arc") {
    const o = Se(an("Curve point", n.to));
    return { edge: e.ThreePointArc(t, Se(an("Arc point", n.via)), o), to: o };
  }
  if (n.kind === "spline") {
    (!Array.isArray(n.through) || !n.through.length) && V("A spline needs at least one point.");
    const o = n.through.map((r) => Se(an("Spline point", r))), s = [n.startTangent, n.endTangent].map((r) => r && ln("Spline tangent", r));
    return { edge: Th(e, t, o, s), to: o.at(-1) };
  }
  return n.kind === "nurbs" ? (n.curve?.points?.length || V("A NURBS curve needs control points."), { edge: Ih(e, t, n.curve), to: Se(n.curve.points.at(-1)) }) : V(`Unknown curve segment kind '${n.kind}'.`);
}
function _0(e, t) {
  (!Array.isArray(t.segments) || !t.segments.length) && V("A curve needs at least one segment.");
  let n = Se(an("Curve start", t.start));
  return t.segments.map((o) => {
    const { edge: s, to: r } = N0(e, n, o);
    return n = r, s;
  });
}
var C0 = (e) => !!e && typeof e == "object" && "edgeIndices" in e;
function al(e, t) {
  if ((!t || typeof t != "object") && V("A curve is { start, segments } or { body, edgeIndices }."), !C0(t)) return _0(e, t);
  try {
    return il(nl(t.body), t.edgeIndices);
  } catch (n) {
    if (n instanceof RangeError) return V(n.message);
    throw n;
  }
}
function rc(e, t) {
  const n = al(e, t);
  return n.length === 1 ? n[0] : new e.Wire(n);
}
function kh(e, t) {
  const n = e.map((i) => {
    const a = i.nurbs();
    return xh(a.degree, [...a.knots], a.points.map(Qn), a.weights ? [...a.weights] : null);
  }), o = (i) => [nc(i, 0), nc(i, 1)], s = [...n], r = [s.shift()];
  for (; s.length; ) {
    const i = o(r.at(-1))[1], a = o(r[0])[0];
    let c = -1, l = 0;
    s.forEach((f, h) => {
      const [d, m] = o(f);
      [yt(d, i), yt(m, i), yt(m, a), yt(d, a)].forEach((p, b) => {
        c < 0 && p < 1e-6 && (c = h, l = b);
      });
    }), c < 0 && V(`The pieces of ${t} do not join end to end.`);
    const u = s.splice(c, 1)[0];
    l < 2 ? r.push(l ? oc(u) : u) : r.unshift(l === 3 ? oc(u) : u);
  }
  return new v0(r.flatMap((i) => i.segments));
}
function O0(e) {
  if (e === void 0) return null;
  if (!Array.isArray(e) || e.length < 2) return V("The sweep scale must be [start, end] or [fraction, scale] pairs.");
  if (!Array.isArray(e[0]))
    return e.length !== 2 && V("The sweep scale must be [start, end] or [fraction, scale] pairs."), Ne("Sweep scale", ...e), [...e];
  const t = e;
  for (const [n, o] of t)
    ve("Sweep scale fraction", n), (n < 0 || n > 1) && V("Sweep scale fractions run from 0 to 1."), Ne("Sweep scale", o);
  return t.some(([n], o) => o > 0 && n <= t[o - 1][0]) && V("Sweep scale fractions must increase."), t.map(([n, o]) => [n, o]);
}
function F0(e) {
  const { up: t, twist: n, anchor: o, orient: s, corners: r } = e, i = {};
  t === "fixed" ? i.translational = !0 : t === "frenet" ? i.up = "frenet" : t !== void 0 && (i.up = ln("Sweep up direction", t)), n !== void 0 && (ve("Sweep twist", n), i.twist = n);
  const a = O0(e.scale);
  return a && (i.scale = a), o === "origin" ? i.anchor = [0, 0, 0] : o === "centre" ? i.anchor = "center" : o !== void 0 && ((!Array.isArray(o) || o.length !== 2) && V("The sweep anchor must be 'centre', 'origin' or a 2D point."), ve("Sweep anchor", ...o), i.anchor = [o[0], o[1], 0]), s !== void 0 && (i.orient = s), r !== void 0 && r !== "mitre" && r !== "pieces" && V("Sweep corners must be 'mitre' or 'pieces'."), r !== void 0 && (i.sharpCorners = r === "mitre"), i;
}
function R0(e, t) {
  if (!t || typeof t != "object") return V("A helix is { radius, pitch, turns }.");
  Ne("Helix radius, pitch and turns", t.radius, t.pitch, t.turns), t.endRadius !== void 0 && Ne("Helix end radius", t.endRadius), t.turns > 1e3 && V("A helix takes at most 1,000 turns.");
  const n = Se(t.origin === void 0 ? [0, 0, 0] : an("Helix origin", t.origin)), o = t.axis === void 0 ? [0, 0, 1] : ln("Helix axis", t.axis);
  return e.Helix(t.pitch, t.pitch * t.turns, t.radius, { center: n, direction: o, endRadius: t.endRadius ?? null, leftHanded: !!t.leftHanded });
}
var li = (e) => Array.isArray(e), ic = (e) => "helix" in e, D0 = (e) => !li(e) && (ic(e) || e.segments.some((t) => t.kind === "spline" || t.kind === "nurbs"));
function z0({ sm: e, solid: t }, n, o, s) {
  if (li(o)) {
    o.length < 2 && V("A sweep rail needs at least two points.");
    for (const a of o) ve("Sweep rail points", ...a);
  } else (!o || typeof o != "object") && V("A sweep rail is a list of points, { start, segments } or { helix }.");
  const r = F0(s), { check: i = D0(o) } = s;
  return typeof i != "boolean" && V("The sweep check option must be true or false."), W("sweep", () => e.scope(() => {
    const a = li(o) ? o.length === 2 ? e.Line(Se(o[0]), Se(o[1])) : e.Polyline(o.map(Se)) : ic(o) ? R0(e, o.helix) : rc(e, o), c = Ye(n);
    if (!i) return t("sweep", e.sweep(c, a, r));
    const l = s.up ?? (!li(o) && ic(o) ? o.helix.axis ?? [0, 0, 1] : void 0), u = S0(e, c, kh(a instanceof e.Edge ? [a] : [...a.edges()], "the path"), { ...s, up: l }), f = e.sweep(c, a, r);
    return f instanceof e.Part && u(f), t("sweep", f);
  }));
}
function L0(e) {
  const t = e.length;
  if (t < 4) return null;
  let n = 1;
  for (const s of e) n = Math.max(n, Math.abs(s[0]), Math.abs(s[1]));
  const o = B0(e, 1e-9 * n);
  for (let s = 0; s < t; s++) {
    for (let r = s + 2; r < t; r++) {
      const i = s === 0 && r === t - 1 ? null : o.edgesCross(s, r);
      if (i) return { edges: [s, r], at: i };
    }
    for (let r = 0; r < t; r++) if (o.passesThrough(s, r)) return { edges: [s, (r - 1 + t) % t], at: [e[r][0], e[r][1]] };
  }
  return null;
}
function B0(e, t) {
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
var wt = (e) => [e[0], e[1], 0];
function U0(e, t) {
  return e.kind === "spline" ? t("Spline point", e.through.at(-1) ?? V("A spline needs at least one point.")) : e.kind === "nurbs" ? t("NURBS point", e.points?.at(-1) ?? V("A NURBS curve needs control points.")) : t("Path point", e.to);
}
function j0(e, t, n) {
  let o = t;
  const s = [], r = (i, a) => ((!Array.isArray(a) || a.length !== 2) && V(`${i} must be a 2D point.`), ve(i, a[0], a[1]), a);
  for (const i of n) {
    const a = U0(i, r);
    i.kind === "line" ? s.push(e.Line(wt(o), wt(a))) : i.kind === "arc" ? s.push(e.ThreePointArc(wt(o), wt(r("Arc point", i.via)), wt(a))) : i.kind === "radiusArc" ? (ve("Arc radius", i.radius), s.push(e.RadiusArc(wt(o), wt(a), i.radius))) : i.kind === "sagittaArc" ? (ve("Arc sagitta", i.sagitta), s.push(e.SagittaArc(wt(o), wt(a), i.sagitta))) : i.kind === "spline" ? s.push(Th(e, wt(o), i.through.map((c) => wt(r("Spline point", c))), [i.startTangent, i.endTangent].map((c) => c && wt(r("Spline tangent", c))))) : i.kind === "nurbs" ? s.push(Ih(e, wt(o), { ...i, points: i.points.map((c) => wt(r("NURBS point", c))) })) : V(`Unknown path segment kind '${i.kind}'.`), o = a;
  }
  return Math.hypot(o[0] - t[0], o[1] - t[1]) > 1e-9 && s.push(e.Line(wt(o), wt(t))), s;
}
function pf(e, t) {
  const n = L0(t);
  if (!n) return;
  const [o, s] = n.at.map((r) => +r.toPrecision(6));
  V(`The ${e} crosses itself at (${o}, ${s}), so it bounds no region. Reorder its points so no edges cross, or give each region its own contour.`);
}
function G0(e) {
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
function V0(e) {
  return {
    polygon(t) {
      (!Array.isArray(t) || !t.length) && V("A polygon profile needs at least one contour.");
      for (const n of t) {
        (!Array.isArray(n) || n.length < 3) && V("Each polygon contour needs at least three points.");
        for (const o of n) ve("Polygon points", o[0], o[1]);
        pf("polygon contour", n);
      }
      return W("Polygon", () => {
        const n = t.map((s) => e.Polygon(s.map((r) => [r[0], r[1]]))).sort((s, r) => r.area - s.area), o = t.length === 1 ? t[0].filter((s, r, i) => r < i.length - 1 || s[0] !== i[0][0] || s[1] !== i[0][1]) : void 0;
        return kt(n.length === 1 ? n[0] : e.xor(n[0], ...n.slice(1)), void 0, o?.map((s) => [s[0], s[1], 0]));
      });
    },
    circle(t) {
      return Ne("Circle radius", t), W("Circle", () => kt(e.Circle(t)));
    },
    rectangle(t, n, o) {
      return Ne("Rectangle size", t, n), W("Rectangle", () => kt(o ? e.Rectangle(t, n) : e.Rectangle(t, n, { align: "min" })));
    },
    roundedRectangle(t, n, o) {
      return Ne("Rounded rectangle size and radius", t, n, o), o >= Math.min(t, n) / 2 && V("The corner radius must be below half the short side."), W("RoundedRectangle", () => kt(e.RoundedRectangle(t, n, o)));
    },
    path(t, n) {
      return (!Array.isArray(n) || !n.length) && V("A path profile needs at least one segment."), ve("Path start", ...Array.isArray(t) ? t : [NaN]), W("path", () => {
        const o = j0(e, t, n), s = G0(o);
        pf("path outline", s);
        const r = s.length === o.length ? s.map(([i, a]) => [i, a, 0]) : void 0;
        return kt(e.makeFace(new e.Wire(o)), new e.Wire(o), r);
      });
    },
    text(t, n) {
      (typeof t != "string" || !t.length) && V("Text must be a non-empty string."), Ne("Text size", n);
      try {
        return kt(e.Text(t, n));
      } catch (o) {
        if (o instanceof e.FontError) throw new U("unsupported", `Text needs a font, and this package ships none (the upstream default font is left out): ${o.message}`, { cause: o });
        return W("Text", () => {
          throw o;
        });
      }
    },
    union: (t, ...n) => W("fuse (2D)", () => kt(n.length ? e.fuse(Ye(t), ...n.map(Ye)) : Ye(t))),
    subtract: (t, ...n) => W("cut (2D)", () => kt(n.length ? e.cut(Ye(t), ...n.map(Ye)) : Ye(t))),
    intersect: (t, ...n) => W("intersect (2D)", () => kt(n.length ? e.intersect(Ye(t), ...n.map(Ye)) : Ye(t))),
    hull: (...t) => (t.length || V("A hull needs at least one profile."), W("Hull (2D)", () => kt(e.Hull(...t.map(Ye))))),
    translate: (t, [n, o]) => (ve("Profile offset", n, o), W("translate (2D)", () => kt(Ye(t).translate([n, o, 0])))),
    rotate: (t, n) => (ve("Profile angle", n), W("rotate (2D)", () => kt(Ye(t).rotate(e.Axis.Z, n)))),
    scale: (t, [n, o]) => (ve("Profile scale", n, o), (n === 0 || o === 0) && V("A zero profile scale flattens the profile."), W("scale (2D)", () => kt(Ye(t).scale([n, o, 1])))),
    offset: (t, n, o) => (ve("Profile offset distance", n), W("offset (2D)", () => kt(e.offset(Ye(t), n, { corners: o ? "round" : "sharp" })))),
    bounds: (t) => {
      const n = Ye(t).bbox();
      return { min: [n.min.x, n.min.y], max: [n.max.x, n.max.y] };
    },
    area: (t) => W("area (2D)", () => Ye(t).area)
  };
}
var gf = 1e-3, X0 = 1e-6, H0 = 1e-4, K0 = 1e-4, Oi = (e) => {
  throw new U("unsupported", e);
}, Fi = (e) => {
  throw new U("kernel-failure", e);
};
function W0(e) {
  ve("Loft section position", ...e.at);
  const t = e.normal === void 0 ? [0, 0, 1] : ln("Loft section normal", e.normal), n = e.xAxis === void 0 ? Math.abs(t[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0] : ln("Loft section X axis", e.xAxis), o = st(n, t, -Pe(n, t));
  Ke(o) < 1e-6 && V("A loft section's X axis must not run along its normal.");
  const s = fo(o);
  return { origin: Se(e.at), x: s, y: Ft(t, s), n: t };
}
var qt = (e, t) => e.kind === "line" ? vh(e.a, e.b, t) : e.kind === "curve" ? nc(e.chain, t) : fi(e, e.a0 + (e.a1 - e.a0) * t), fi = (e, t) => st(st(e.c, e.x, e.r * Math.cos(t)), e.y, e.r * Math.sin(t));
function Wo(e, t, n) {
  return t === 0 && n === 1 ? e : e.kind === "line" ? { kind: "line", a: qt(e, t), b: qt(e, n) } : e.kind === "curve" ? { kind: "curve", chain: w0(e.chain, t, n) } : { ...e, a0: e.a0 + (e.a1 - e.a0) * t, a1: e.a0 + (e.a1 - e.a0) * n };
}
var q0 = (e) => e.kind === "line" ? { kind: "line", a: e.b, b: e.a } : e.kind === "arc" ? { ...e, a0: e.a1, a1: e.a0 } : { kind: "curve", chain: oc(e.chain) }, rn = 64;
function rr(e, t = 1) {
  if (e.kind === "line") return yt(e.a, e.b) * t;
  if (e.kind === "arc") return e.r * Math.abs(e.a1 - e.a0) * t;
  let n = 0, o = qt(e, 0);
  for (let s = 1; s <= rn * 4; s++) {
    const r = qt(e, t * s / (rn * 4));
    n += yt(o, r), o = r;
  }
  return n;
}
function Y0(e) {
  if (e.geomType === "line") return { kind: "line", a: Qn(e.start), b: Qn(e.end) };
  if (e.geomType === "circle") {
    const n = Qn(e.arcCenter), o = e.radius, s = fo(xe(Qn(e.pointAt(0)), n)), r = xe(Qn(e.pointAt(0.25)), n), i = fo(st(r, s, -Pe(r, s)));
    return { kind: "arc", c: n, x: s, y: i, r: o, a0: 0, a1: e.length / o };
  }
  const t = e.nurbs();
  return { kind: "curve", chain: xh(t.degree, [...t.knots], t.points.map(Qn), t.weights ? [...t.weights] : null) };
}
function bf(e, t, n, o) {
  const s = e.map(Y0);
  s.forEach((c, l) => {
    yt(qt(c, 1), qt(s[(l + 1) % s.length], 0)) > 1e-6 && Oi(`Loft section ${n + 1} is not one closed chain of edges.`);
  });
  let r = [0, 0, 0], i = qt(s[0], 0);
  for (const c of s) for (let l = 1; l <= rn; l++) {
    const u = qt(c, l / rn);
    r = st(r, Ft(xe(i, t.origin), xe(u, t.origin))), i = u;
  }
  return { pieces: Pe(r, t.n) > 0 === o ? s : s.map(q0).reverse(), seamless: s.length === 1 && s[0].kind === "arc" };
}
function yf(e, t, n, o) {
  const s = W0(t), r = new e.Location(new e.Plane(s.origin, s.x, s.n)), i = yr(t.profile), a = [...Ye(t.profile).faces()];
  a.length !== 1 && Oi(`Loft section ${n + 1} has ${a.length} regions; rails, end tangents and tilted sections need one.`);
  const c = [...a[0].innerWires()], l = i ?? a[0].outerWire(), u = bf([...l.moved(r).edges()], s, n, o), f = c.map((h) => bf([...h.moved(r).edges()], s, n, o));
  return { frame: s, outer: u, holes: f, centre: ir(u) };
}
function ir(e) {
  let t = [0, 0, 0], n = 0;
  for (const o of e.pieces) {
    const s = rr(o);
    for (let r = 0; r < rn; r++) t = st(t, qt(o, (r + 0.5) / rn), s / rn);
    n += s;
  }
  return at(t, 1 / n);
}
function Z0(e, t) {
  let n = { piece: 0, t: 0, gap: 1 / 0 };
  return e.pieces.forEach((o, s) => {
    const r = (c) => yt(qt(o, c), t);
    let i = 0;
    for (let c = 1; c <= rn; c++) r(c / rn) < r(i / rn) && (i = c);
    const a = Ph(r, Math.max(0, i - 1) / rn, Math.min(rn, i + 1) / rn);
    for (const c of [a, 0, 1]) r(c) < n.gap + (c === a ? 0 : H0) && (n = { piece: s, t: c, gap: r(c) });
  }), n.t > 1 - 1e-9 && (n = { ...n, piece: (n.piece + 1) % e.pieces.length, t: 0 }), n;
}
function Ph(e, t, n) {
  const o = (Math.sqrt(5) - 1) / 2;
  let s = t, r = n, i = r - o * (r - s), a = s + o * (r - s), c = e(i), l = e(a);
  for (let u = 0; u < 80 && r - s > 1e-14; u++)
    c <= l ? (r = a, a = i, l = c, i = r - o * (r - s), c = e(i)) : (s = i, i = a, c = l, a = s + o * (r - s), l = e(a));
  return (s + r) / 2;
}
function J0(e, t, n) {
  const o = Math.max(256, 128 * (e.joins.length + 1)), s = Array.from({ length: o + 1 }, (a, c) => e.length * c / o), r = s.map((a) => e.at(a).point), i = t.map((a, c) => {
    const l = (m) => Pe(xe(m, a.frame.origin), a.frame.n), u = r.map(l), f = [];
    let h = 1 / 0;
    const d = (m) => {
      const p = { s: m, ...Z0(a.outer, e.at(m).point) };
      h = Math.min(h, p.gap), p.gap <= gf && !f.some((b) => Math.abs(b.s - m) < 1e-6 * e.length) && f.push(p);
    };
    d(0), d(e.length);
    for (let m = 0; m < o; m++)
      if (u[m] * u[m + 1] <= 0) {
        let p = s[m], b = s[m + 1];
        const g = Math.sign(u[m]) || -Math.sign(u[m + 1]);
        for (let M = 0; M < 60; M++) {
          const y = (p + b) / 2;
          Math.sign(l(e.at(y).point)) === g ? p = y : b = y;
        }
        d((p + b) / 2);
      } else m && Math.abs(u[m]) <= Math.abs(u[m - 1]) && Math.abs(u[m]) <= Math.abs(u[m + 1]) && d(Ph((p) => Math.abs(l(e.at(p).point)), s[m - 1], s[m + 1]));
    return f.length || V(`Rail ${n + 1} does not touch the outline of section ${c + 1}: it passes ${+h.toPrecision(3)} mm from it. A rail must run through every section's outline (within ${gf} mm).`), f.sort((m, p) => m.s - p.s);
  });
  for (const a of [!1, !0]) {
    const c = [], l = [];
    let u = a ? 1 / 0 : -1 / 0;
    for (const f of i) {
      const h = a ? f.filter((d) => d.s < u - 1e-9).at(-1) : f.find((d) => d.s > u + 1e-9);
      if (!h) break;
      u = h.s, c.push(a ? e.length - u : u), l.push(h);
    }
    if (c.length === t.length) return { curve: a ? e.reversed() : e, at: c, stations: l, points: l.map((f, h) => qt(t[h].outer.pieces[f.piece], f.t)) };
  }
  return V(`Rail ${n + 1} does not pass the sections in their order.`);
}
function Nh(e, t) {
  const n = e.pieces.length;
  if (e.seamless) {
    const o = e.pieces[0];
    return t.map((s, r) => {
      const i = t[(r + 1) % t.length], a = i.t > s.t + 1e-12 ? i.t : i.t + 1;
      return [Wo(o, s.t, a)];
    });
  }
  return t.map((o, s) => {
    const r = t[(s + 1) % t.length], i = [];
    if (r.piece === o.piece && r.t > o.t) return [Wo(e.pieces[o.piece], o.t, r.t)];
    i.push(Wo(e.pieces[o.piece], o.t, 1));
    for (let c = (o.piece + 1) % n; c !== r.piece; c = (c + 1) % n) i.push(e.pieces[c]);
    return r.t > 1e-12 && i.push(Wo(e.pieces[r.piece], 0, r.t)), i;
  });
}
var Xr = (e) => e.piece + e.t;
function Q0(e, t) {
  if (t.length < 2) return [...t];
  const n = [...t].sort((o, s) => Xr(o.stations[0]) - Xr(s.stations[0]));
  return e.forEach((o, s) => {
    const r = o.outer.pieces.length, i = Xr(n[0].stations[s]), a = n.map((c) => (Xr(c.stations[s]) - i + r) % r);
    a.some((c, l) => l > 0 && c <= a[l - 1] + 1e-6) && V(`The rails meet or change their order round section ${s + 1}. Each rail needs its own place on every section, in the same order.`);
  }), n;
}
function eg(e) {
  if (e.every((o) => o.length === e[0].length)) return e.map((o) => [...o]);
  const t = e.map((o) => {
    const s = o.map((a) => rr(a)), r = s.reduce((a, c) => a + c, 0);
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
      const m = rr(d);
      let p = 0, b = 1;
      for (let g = 0; g < 40; g++) {
        const M = (p + b) / 2;
        rr(d, M) < h * m ? p = M : b = M;
      }
      return (p + b) / 2;
    };
    return Wo(o[l], u(a), u(r));
  }));
}
function tg(e, t) {
  const n = Math.max(1, ...e.map((c) => c.kind === "arc" ? Math.ceil(Math.abs(c.a1 - c.a0) / (Math.PI / 2) - 1e-9) : 1)), o = Array.from({ length: n + 1 }, (c, l) => l / n), s = e.map((c) => c.kind === "curve" ? c.chain : { breaks: o, segments: o.slice(1).map((l, u) => c.kind === "line" ? [Jo(qt(c, o[u])), Jo(qt(c, l))] : ng(c, o[u], l)) }), r = [];
  for (const c of s.flatMap((l) => l.breaks).sort((l, u) => l - u)) (!r.length || c > r.at(-1) + 1e-7) && r.push(c);
  r[r.length - 1] = 1;
  const i = s.map((c) => $h(c, r, 1e-7).segments.map(y0)), a = Math.max(t, ...i.flat().map((c) => c.length - 1));
  return { degree: a, breaks: r, controls: i.map((c) => c.flatMap((l, u) => {
    const f = b0(l, a);
    return u ? f.slice(1) : f;
  })) };
}
function ng(e, t, n) {
  const o = e.a0 + (e.a1 - e.a0) * t, s = e.a0 + (e.a1 - e.a0) * n, r = Math.cos((s - o) / 2);
  return [Jo(fi(e, o)), Jo(fi({ ...e, r: e.r / r }, (o + s) / 2), r), Jo(fi(e, s))];
}
function ui(e, t) {
  let n = 0;
  for (; n < e.v.length - 2 && t > e.v[n + 1]; ) n++;
  if (!e.ruled) return Or(e.v[n], e.v[n + 1], e.rows[n], e.rows[n + 1], e.slopes[n], e.slopes[n + 1], t);
  const o = (t - e.v[n]) / (e.v[n + 1] - e.v[n]);
  return e.rows[n].map((s, r) => s + (e.rows[n + 1][r] - s) * o);
}
function ac(e, t, n) {
  const o = Cr(e, t), s = o > Math.PI - 1e-9 ? Ft(e, n) : Ft(e, t);
  return Ke(s) < 1e-12 ? { axis: [0, 0, 0], angle: 0 } : { axis: fo(s), angle: o };
}
function Mf(e, t, n, o, s, r) {
  const i = t === "start" ? xe(o.centre, n.centre) : xe(n.centre, o.centre), a = typeof e == "object" && !Array.isArray(e) ? e : { direction: e }, { direction: c = "normal", magnitude: l = 1 } = a ?? {};
  (typeof l != "number" || !Number.isFinite(l) || !(l > 0) || l > 100) && V(`The ${t} tangent's magnitude must be a positive number, at most 100.`);
  const u = n.frame.n, f = Pe(i, u);
  let h;
  c === "normal" ? (Math.abs(f) < 1e-6 * Ke(i) && V(`The neighbour of the ${t} section lies in its plane, so 'normal' has no side to point to: give a direction.`), h = at(u, Math.sign(f))) : (h = ln(`The ${t} tangent`, c), Math.abs(Pe(h, u)) < 0.02 && V(`The ${t} tangent runs along the plane of its section; it must cross it.`), Math.abs(f) >= 1e-6 * Ke(i) && Pe(h, u) * f < 0 && V(`The ${t} tangent points back: it gives the direction of travel from the first section to the last.`));
  const d = (y) => at(y.frame.n, Pe(y.frame.n, i) < -1e-9 * Ke(i) ? -1 : 1), m = d(n), p = d(o), { axis: b, angle: g } = t === "start" ? ac(m, p, i) : ac(p, m, i), M = 4 * Math.tan(g / 4) / s;
  return { along: h, strength: l * r, lead: at(Ft(m, b), M / Pe(h, m)), centre: n.centre };
}
function og(e, t, n, o, s, r) {
  const i = Math.max(1e-9, ...e.map((p) => yt(p, n))), a = (p) => {
    const b = xe(p, n);
    return [1, Pe(b, o) / i, Pe(b, s) / i];
  }, c = e.map(a), l = r ? 1e-7 : 1e-12, u = [0, 1, 2].map((p) => [0, 1, 2].map((b) => c.reduce((g, [, M, y]) => {
    const w = r ? [1, -M, -y] : [1, M, y];
    return g + w[p] * w[b];
  }, p === b ? l : 0))), f = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], h = (p) => p.reduce((b, g, M) => st(b, f[M], g), [0, 0, 0]), d = wf(u, [[1, 0, 0], [0, 1, 0], [0, 0, 1]]), m = c.map((p) => d.map((b) => b.reduce((g, M, y) => g + M * p[y], 0)));
  for (let p = 0; p < 2; p++) {
    const b = e.map((M, y) => xe(xe(t[y], M), h(c[y])));
    (r ? wf(c.map((M) => m.map((y) => y.reduce((w, v, $) => w + v * M[$], 0))), b) : b).forEach((M, y) => [0, 1, 2].forEach((w) => {
      f[w] = st(f[w], M, m[y][w]);
    }));
  }
  return (p) => st(p, h(a(p)));
}
function wf(e, t) {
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
function sg(e, t, n) {
  const o = t.length, s = e.rail[n], r = n + 1 < o ? e.rail[n + 1] : e.total, i = (m) => {
    const p = (m % o + o) % o, b = e.rail[p], g = p + 1 < o ? e.rail[p + 1] : e.total;
    return at(xe(t[(p + 1) % o], t[p]), 1 / (g - b));
  }, a = (m, p) => e.smooth[(m % o + o) % o] ? at(st(i(m - 1), i(m)), 0.5) : p, c = i(n), l = a(n, c), u = a(n + 1, c), f = t[n], h = t[(n + 1) % o], d = r - s;
  return (m) => {
    const p = (m - s) / d, b = [...Or(s, r, f, h, l, u, m)], g = [0, 1, 2].map((M) => 6 * p * (1 - p) * (h[M] - f[M]) / d + (1 - p) * (1 - 3 * p) * l[M] + p * (3 * p - 2) * u[M]);
    return [b, g];
  };
}
function rg(e, t, n) {
  const o = t.length, s = !!n.closed, r = t.map(($, E) => yf(e, $, E, !0)), i = r.map(({ frame: $ }, E) => {
    const x = r[s ? (E + o - 1) % o : Math.max(0, E - 1)], A = r[s ? (E + 1) % o : Math.min(o - 1, E + 1)], S = Pe(xe(A.centre, x.centre), $.n);
    return Math.abs(S) > 1e-9 ? S > 0 : !0;
  }), a = r.map(($, E) => i[E] ? $ : yf(e, t[E], E, !1));
  s && (a.push(a[0]), i.push(i[0]));
  const c = Q0(a, n.rails.map(($, E) => J0($, a, E))), l = a[0].holes.length;
  a.some(($) => $.holes.length !== l) && Oi("A loft needs the same number of holes in every section."), l && cc(c) && Oi("A loft of sections with holes takes at most three rails, not in one line.");
  const u = a.slice(1).map(($, E) => yt($.centre, a[E].centre)), f = u.reduce(($, E) => $ + E, 0);
  u.some(($) => !($ > 1e-6)) && V("Two neighbouring loft sections have the same centre: give them different places.");
  let h = 0;
  const d = [0, ...u.map(($) => (h += $) / f)];
  d[d.length - 1] = 1;
  const m = n.start === void 0 ? void 0 : Mf(n.start, "start", a[0], a[1], d[1], f), p = n.end === void 0 ? void 0 : Mf(n.end, "end", a.at(-1), a.at(-2), 1 - d.at(-2), f), b = a.map(($, E) => at($.frame.n, i[E] ? 1 : -1)), g = { v: d, start: m, end: p, ruled: n.ruled, closed: s }, M = xf(a.map(($) => $.outer), c.length ? c.map(($) => $.stations) : [vf(a.map(($) => $.outer), b, n.closest, s)], g, cc(c)), y = c.length ? ag(a, c, M, d) : void 0;
  let { part: w, volume: v } = $f(e, M, a, y);
  for (const $ of ig(a, s)) {
    const E = xf($, [vf($, b, n.closest, s)], g, !1), x = $f(e, E, a, y, !0);
    w = e.cut(w, x.part), v -= x.volume;
  }
  return bh(e, w, "loft", { volume: v, tolerance: 1e-5 }, c.length ? "Move the rails or add a section between." : s ? "Put the sections in order round the ring, or add a section between." : "Use a smaller tangent magnitude, or move the sections apart."), w;
}
function cc(e) {
  return e.length < 3 ? !1 : e.length > 3 || e[0].points.some((t, n) => {
    const o = xe(e[1].points[n], t), s = xe(e[2].points[n], t);
    return Ke(Ft(o, s)) < 0.02 * Math.max(Ke(o), Ke(s), yt(o, s)) ** 2;
  });
}
function ig(e, t) {
  const n = t ? e.slice(1, -1) : e.slice(1), o = e.map(() => /* @__PURE__ */ new Set());
  return e[0].holes.map((s) => {
    const r = [s];
    let i = xe(ir(s), e[0].centre);
    return n.forEach((a, c) => {
      const l = (f) => yt(xe(ir(f), a.centre), i), u = a.holes.filter((f) => !o[c].has(f)).sort((f, h) => l(f) - l(h))[0];
      o[c].add(u), r.push(u), i = xe(ir(u), a.centre);
    }), t && r.push(s), r;
  });
}
function vf(e, t, n, o) {
  const r = e.map(ir), i = e.map(() => ({ piece: 0, t: 0 })), a = (u, f) => {
    const h = Nh(e[u], [f])[0], d = h.map((p) => rr(p)), m = d.reduce((p, b) => p + b, 0);
    return Array.from({ length: 32 }, (p, b) => {
      let g = m * b / 32, M = 0;
      for (; M < h.length - 1 && g > d[M]; ) g -= d[M++];
      return xe(qt(h[M], Math.min(1, g / d[M])), r[u]);
    });
  }, c = Math.max(0, e.findIndex((u) => !u.seamless)), l = (u, f) => {
    const h = e[u], d = a(f, i[f]), { axis: m, angle: p } = ac(t[f], t[u], xe(r[u], r[f])), b = p ? d.map((g) => _i(g, m, p)) : d;
    if (h.seamless) {
      const g = h.pieces[0], M = Math.atan2(Pe(b[0], g.y), Pe(b[0], g.x)), y = (M - g.a0) / (g.a1 - g.a0);
      i[u] = { piece: 0, t: (y % 1 + 1) % 1 }, (i[u].t > 1 - 1e-9 || i[u].t < 1e-9) && (i[u].t = 0);
    } else if (n) {
      const g = h.pieces.map((M, y) => ({ piece: y, far: a(u, { piece: y, t: 0 }).reduce((w, v, $) => w + yt(v, b[$]) ** 2, 0) }));
      i[u] = { piece: g.reduce((M, y) => y.far < M.far * (1 - 1e-9) ? y : M).piece, t: 0 };
    }
  };
  for (let u = c + 1; u < e.length; u++) l(u, u - 1);
  for (let u = c - 1; u >= 0; u--) l(u, u + 1);
  return o && (i[i.length - 1] = i[0]), i;
}
function xf(e, t, n, o) {
  const s = e.map((l, u) => Nh(l, t.map((f) => f[u]))), r = [];
  let i = 0;
  t.forEach((l, u) => {
    let f = eg(s.map((h) => h[u]));
    t.length === 1 && f[0].length === 1 && (f = f.map(([h]) => [Wo(h, 0, 0.5), Wo(h, 0.5, 1)])), f[0].forEach((h, d) => {
      const m = tg(f.map((p) => p[d]), o ? 3 : 1);
      r.push({ column: m, run: u, offset: i }), i += m.controls[0].length;
    });
  });
  const a = e.map((l, u) => Float64Array.from(r.flatMap((f) => f.column.controls[u].flat()))), c = (l, u) => u && Float64Array.from(l, (f, h) => {
    const d = l.subarray(h - h % 4, h - h % 4 + 4);
    return h % 4 < 3 ? d[3] * u.along[h % 4] * (u.strength + Pe(xe(fn(d), u.centre), u.lead)) : 0;
  });
  return { columns: r, width: i, closed: n.closed, base: { v: n.v, rows: a, slopes: n.ruled ? [] : n.closed ? x0(n.v, a) : vr(n.v, a, c(a[0], n.start), c(a.at(-1), n.end)), ruled: n.ruled } };
}
function ag(e, t, n, o) {
  const s = t.map((b, g) => n.columns.find((M) => M.run === g).offset), r = t.map((b) => Sh(o, b.at)), i = (b, g) => {
    let M = 0;
    for (; M < o.length - 2 && g > o[M + 1]; ) M++;
    const y = t[b];
    return Or(o[M], o[M + 1], [y.at[M]], [y.at[M + 1]], [r[b][M]], [r[b][M + 1]], g)[0];
  }, a = t.map((b) => b.at.map((g, M) => xe(b.points[M], b.curve.at(g).point))), c = (b, g, M) => {
    let y = 0;
    for (; y < o.length - 2 && g > o[y + 1]; ) y++;
    return st(t[b].curve.at(i(b, g), M).point, vh(a[b][y], a[b][y + 1], (g - o[y]) / (o[y + 1] - o[y])));
  }, l = t.flatMap((b, g) => b.curve.joins.filter((M) => M.at > b.at[0] + 1e-9 && M.at < b.at.at(-1) - 1e-9).map((M) => {
    let y = 0, w = 1;
    for (let $ = 0; $ < 60; $++) {
      const E = (y + w) / 2;
      i(g, E) < M.at ? y = E : w = E;
    }
    const v = (y + w) / 2;
    return { v: o.find(($) => Math.abs($ - v) < 1e-9) ?? v, crease: M.turn > K0 };
  })), u = (b) => b.sort((g, M) => g - M).filter((g, M, y) => M === 0 || g > y[M - 1] + 1e-9), f = { v: o, rows: e.map((b) => Float64Array.from(b.centre)), slopes: [], ruled: !0 }, h = { v: o, rows: e.map((b, g) => {
    const M = xe(e[Math.min(g + 1, e.length - 1)].centre, e[Math.max(0, g - 1)].centre);
    return Float64Array.from(at(b.frame.n, Math.sign(Pe(b.frame.n, M)) || 1));
  }), slopes: [], ruled: !0 };
  for (const b of [f, h])
    b.slopes = vr(o, b.rows), b.ruled = !1;
  const d = cc(t) ? cg(n, s) : void 0;
  return { move: (b, g, M, y, w) => {
    const v = y === n ? g : ui(n.base, b), $ = s.map((k) => fn(v.subarray(4 * k, 4 * k + 4))), E = t.map((k, N) => c(N, b, M)), x = [...ui(f, b)], A = fo([...ui(h, b)]), S = fo(st(e[0].frame.x, A, -Pe(e[0].frame.x, A))), I = og($, E, x, S, Ft(A, S), !d), P = new Float64Array(g.length), C = Array.from({ length: g.length / 4 }, (k, N) => fn(g.subarray(4 * N, 4 * N + 4))), _ = C.map(I);
    return d && !w && lg(n, d, $.map((k, N) => xe(E[N], I(k))), C, _), _.forEach((k, N) => P.set(Jo(k, g[4 * N + 3]), 4 * N)), P;
  }, check: (b) => {
    for (let g = 0; g <= 200; g++) t.forEach((M, y) => {
      const w = b(g / 200), v = fn(w.subarray(4 * s[y], 4 * s[y] + 4)), $ = yt(v, c(y, g / 200, !1));
      $ > 1e-4 && Fi(`The loft leaves rail ${y + 1} by ${+$.toPrecision(3)} mm. Use a smoother rail, or add a section.`);
    });
  }, zones: u([...o, ...l.map((b) => b.v)]), creases: u(l.filter((b) => b.crease).map((b) => b.v)) };
}
function cg(e, t) {
  const n = new Array(e.width).fill(0), o = e.base.rows;
  for (const c of o) {
    let l = 0, u;
    for (let f = 0; f < e.width; f++) {
      const h = fn(c.subarray(4 * f, 4 * f + 4));
      u && (l += yt(u, h)), u = h, n[f] += l / o.length;
    }
  }
  const s = o[0], r = (c) => fn(s.subarray(4 * c, 4 * c + 4)), i = e.width, a = t.map((c) => {
    const l = c || i;
    return Cr(xe(r(l - 1), r(l - 2)), xe(r(c + 1), r(c))) < 1e-3;
  });
  return { s: n, rail: t.map((c) => n[c]), total: n[i - 1], smooth: a };
}
function lg(e, t, n, o, s) {
  for (const { column: r, run: i, offset: a } of e.columns) {
    const c = sg(t, n, i), l = r.degree, u = r.controls[0].length;
    for (let f = 0; f < u; f++) {
      const h = a + f, d = f % l, m = d === 1 ? h - 1 : d === l - 1 ? h + 1 : h, [p, b] = c(t.s[m]);
      s[h] = st(st(s[h], p), b, m === h ? 0 : Math.sign(h - m) * yt(o[h], o[m]));
    }
  }
}
var _h = (e, t) => {
  let n = 0;
  for (; n < e.nodes.length - 2 && t > e.nodes[n + 1]; ) n++;
  return Or(e.nodes[n], e.nodes[n + 1], e.rows[n], e.rows[n + 1], e.right[n], e.left[n + 1], t);
};
function fg(e, t, n) {
  const { base: o } = e;
  if (!t)
    return o.ruled ? o.v.slice(1).map((i, a) => {
      const c = [o.rows[a], o.rows[a + 1]], l = c[0].map((u, f) => (c[1][f] - u) / (i - o.v[a]));
      return { nodes: [o.v[a], i], rows: c, left: [l, l], right: [l, l] };
    }) : [{ nodes: o.v, rows: o.rows, left: o.slopes, right: o.slopes }];
  const s = [];
  let r;
  return t.zones.slice(1).forEach((i, a) => {
    const c = t.zones[a], l = ug((f) => t.move(f, ui(o, f), f === i, e, n), c, i);
    if (!r || t.creases.includes(c)) {
      r = l, s.push(r);
      return;
    }
    const u = r.left.at(-1).map((f, h) => (f + l.right[0][h]) / 2);
    r.left[r.left.length - 1] = u, l.right = [u, ...l.right.slice(1)], r.nodes.push(...l.nodes.slice(1)), r.rows.push(...l.rows.slice(1)), r.left.push(...l.left.slice(1)), r.right[r.right.length - 1] = l.right[0], r.right.push(...l.right.slice(1));
  }), s;
}
function ug(e, t, n) {
  const o = (n - t) * 1e-3, s = (l, u) => {
    const f = [0, 1, 2, 3, 4].map((h) => e(l + u * h * o));
    return f[0].map((h, d) => u * (-25 * h + 48 * f[1][d] - 36 * f[2][d] + 16 * f[3][d] - 3 * f[4][d]) / (12 * o));
  }, r = s(t, 1), i = s(n, -1);
  let a = 4, c = Array.from({ length: a + 1 }, (l, u) => e(u === a ? n : t + (n - t) * u / a));
  for (; ; ) {
    const l = c.map((m, p) => p === a ? n : t + (n - t) * p / a), u = vr(l, c, r, i), f = { nodes: l, rows: c, left: [...u], right: [...u] }, h = l.slice(1).map((m, p) => e((m + l[p]) / 2)), d = Math.max(...h.map((m, p) => {
      const b = _h(f, (l[p] + l[p + 1]) / 2);
      let g = 0;
      for (let M = 0; M < m.length; M += 4) g = Math.max(g, yt(fn(m.subarray(M, M + 4)), fn(b.subarray(M, M + 4))));
      return g;
    }));
    if (d <= X0) return f;
    if (a >= 256) return Fi(`The loft cannot follow its rails closely enough (${+d.toPrecision(2)} mm off). Use smoother rails, or add a section where they turn sharply.`);
    c = c.flatMap((m, p) => p < a ? [m, h[p]] : [m]), a *= 2;
  }
}
function $f(e, t, n, o, s = !1) {
  const r = fg(t, o, s), i = n[0].centre, a = [];
  o && !s && o.check((f) => _h(r.find((h) => f <= h.nodes.at(-1)) ?? r.at(-1), f));
  let c = 0;
  const l = [[], []];
  for (const f of r) for (const { column: h, offset: d } of t.columns) {
    const m = Array.from({ length: h.controls[0].length }, (g, M) => {
      const y = (E) => f.nodes[E + 1] - f.nodes[E], w = (E, x, A) => E[x][4 * (d + M) + A], v = (E, x, A) => [0, 1, 2, 3].map((S) => w(f.rows, E, S) + A * w(x, E, S)), $ = [v(0, f.right, 0)];
      for (let E = 0; E < f.nodes.length - 1; E++) $.push(v(E, f.right, y(E) / 3), v(E + 1, f.left, -y(E) / 3));
      return $.push(v(f.nodes.length - 1, f.left, 0)), $;
    });
    m.some((g) => g.some((M) => !(M[3] > 1e-6))) && Fi("The loft sections are too different to run smoothly into each other. Add a section between them.");
    const p = [f.nodes[0], f.nodes[0], ...f.nodes.flatMap((g) => [g, g]), f.nodes.at(-1), f.nodes.at(-1)], b = h.degree;
    for (const [g, M] of hg(h, m)) {
      const y = m.slice(g * b, M * b + 1), w = h.breaks.slice(g, M + 1), v = [w[0], ...w.flatMap((x) => Array(b).fill(x)), w.at(-1)], $ = y.some((x) => x.some((A) => Math.abs(A[3] - 1) > 1e-12));
      a.push(e.Shell.fromNurbs({ degrees: [b, 3], knots: [v, p], points: y.map((x) => x.map(fn)), weights: $ ? y.map((x) => x.map((A) => A[3])) : null })), c += dg(y, b, M - g, f.nodes, i);
      const E = (x) => e.Edge.fromNurbs({ degree: b, knots: v, points: y.map((A) => fn(A.at(x))), weights: $ ? y.map((A) => A.at(x)[3]) : null });
      t.closed || (f === r[0] && l[0].push(E(0)), f === r.at(-1) && l[1].push(E(-1)));
    }
  }
  c = Math.abs(t.closed ? c : c + Ef(t, r[0].rows[0], i, -1) + Ef(t, r.at(-1).rows.at(-1), i, 1));
  const u = e.stitch(...a, ...t.closed ? [] : l.map((f) => e.makeFace(new e.Wire(f))));
  return u instanceof e.Part ? { part: u, volume: c } : Fi("The loft does not close around a volume. Check that its sections and rails do not cross.");
}
function hg(e, t) {
  const n = e.degree, o = e.breaks.length - 1, s = [0];
  for (let r = 1; r < o; r++)
    t[0].some((a, c) => {
      const [l, u, f] = [t[r * n - 1][c], t[r * n][c], t[r * n + 1][c]].map(fn);
      return Cr(xe(u, l), xe(f, u)) > 1e-6;
    }) && s.push(r);
  return [...s.map((r, i) => [r, s[i + 1] ?? o])];
}
function dg(e, t, n, o, s) {
  let r = 0;
  const i = o.length - 1, a = e.map((c) => {
    const l = [];
    let u = c[0];
    for (let f = 0; f < i; f++) {
      const h = c[1 + 2 * f], d = c[2 + 2 * f], m = c[3 + 2 * f], p = o[f + 1] - o[f], b = (o[f + 2] ?? 0) - o[f + 1], g = f === i - 1 ? m : d.map((M, y) => (M * b + m[y] * p) / (p + b));
      l.push([u, h, d, g]), u = g;
    }
    return l;
  });
  for (let c = 0; c < i; c++) for (let l = 0; l < n; l++) {
    const u = a.slice(l * t, l * t + t + 1).map((f) => f[c]);
    for (const f of [0, 0.5]) for (const [h, d] of Ci) {
      const m = f + h / 2, p = u.map((M) => Ta(M, m)), b = p.map((M) => M[0]), g = p.map((M) => M[1]);
      for (const M of [0, 0.5]) for (const [y, w] of Ci) {
        const v = M + y / 2, [$, E] = To(b, v), x = Ta(g, v)[0], A = Ta(b, v)[0][3], S = [0, 1, 2].map((I) => (x[I] - x[3] * $[I]) / A);
        r += w * d / 4 * Pe(xe($, s), Ft(E, S)) / 3;
      }
    }
  }
  return r;
}
function Ta(e, t) {
  let n = [...e], o = [0, 0, 0, 0];
  const s = e.length - 1;
  for (let r = s; r > 0; r--)
    r === 1 && (o = [0, 1, 2, 3].map((i) => s * (n[1][i] - n[0][i]))), n = n.slice(1).map((i, a) => [0, 1, 2, 3].map((c) => n[a][c] + (i[c] - n[a][c]) * t));
  return [n[0], o];
}
function Ef(e, t, n, o) {
  let s = [0, 0, 0];
  const r = fn(t.subarray(0, 4));
  for (const { column: i, offset: a } of e.columns) for (let c = 0; c < i.breaks.length - 1; c++) {
    const l = Array.from({ length: i.degree + 1 }, (u, f) => [...t.subarray(4 * (a + c * i.degree + f), 4 * (a + c * i.degree + f) + 4)]);
    for (const u of [0, 0.5]) for (const [f, h] of Ci) {
      const [d, m] = To(l, u + f / 2);
      s = st(s, Ft(xe(d, r), m), h / 4);
    }
  }
  return o * Pe(s, xe(r, n)) / 3;
}
var Ee = (e) => [e.x, e.y, e.z], Yt = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], Bn = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Un = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], hi = (e, t) => [
  e[1] * t[2] - e[2] * t[1],
  e[2] * t[0] - e[0] * t[2],
  e[0] * t[1] - e[1] * t[0]
], Fr = (e) => Math.hypot(e[0], e[1], e[2]), Pt = (e, t) => Fr(Bn(e, t)), xt = (e) => {
  const t = Fr(e);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, As = (e) => `${Math.round(e[0] * 1e3)},${Math.round(e[1] * 1e3)},${Math.round(e[2] * 1e3)}`, di = (e) => {
  const t = As(Ee(e.pointAt(0))), n = As(Ee(e.pointAt(1))), o = As(Ee(e.pointAt(0.5)));
  return t < n ? `${t}|${o}|${n}` : `${n}|${o}|${t}`;
};
function ms(e, t, n, o) {
  if (Fr(hi(Bn(n, t), Bn(o, t))) < 1e-9) return null;
  const s = e.Polyline(t, n, o, { close: !0 });
  return e.fill([s], { tangent: !1 });
}
function mg(e, t, n, o) {
  const s = Yt(t, n), r = Fr(s);
  if (r < 1e-9) return Yt(e, t, o);
  const i = 1 + Un(t, n), a = i >= 0.25 ? o / i : Math.min(2.5 * o, o / Math.max(0.1, i)) / (r / 2);
  return i >= 0.25 ? Yt(e, s, a) : Yt(e, xt(s), Math.min(2.5 * o, o / Math.max(0.2, r / 2)));
}
function pg(e, t) {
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
function gg(e, t, n) {
  const o = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], s = [0, 0, 0];
  for (const c of t)
    for (let l = 0; l < 3; l++) {
      s[l] += c[l] * n;
      for (let u = 0; u < 3; u++) o[l][u] += c[l] * c[u];
    }
  const r = xt(t.reduce((c, l) => Yt(c, l), [0, 0, 0])), i = pg(o, s);
  if (i && Fr(i) <= 2.5 * n && Un(i, r) > 0)
    return Yt(e, i);
  const a = Math.max(0.4, Math.min(...t.map((c) => Un(c, r))));
  return Yt(e, r, n / a);
}
function Sf(e, t, n, o, s) {
  const r = di(n), i = Ee(n.pointAt(0)), a = Ee(n.pointAt(1)), c = Ee(n.pointAt(0.5)), l = xt(Ee(t.normalAt(i))), u = xt(Ee(t.normalAt(a))), f = xt(Ee(t.normalAt(c))), h = Yt(i, l, o * s), d = Yt(a, u, o * s), m = Yt(c, f, o * s), p = Ee(t.center());
  for (const b of e.faces()) {
    if (Pt(Ee(b.center()), p) < 1e-3) continue;
    const g = [...b.edges()];
    if (!g.some((v) => di(v) === r)) continue;
    let y = null, w = 1 / 0;
    for (const v of g) {
      if (di(v) === r) continue;
      const $ = Ee(v.pointAt(0.5)), E = Ee(v.pointAt(0)), x = Ee(v.pointAt(1)), A = Math.min(Pt(E, h) + Pt(x, d), Pt(E, d) + Pt(x, h)), S = Pt($, m) + A * 0.5;
      S < w && (w = S, y = v);
    }
    if (y && w < Math.max(0.5, s * 0.5))
      return { wall: b, offsetEdge: y };
  }
  return null;
}
function Af(e, t, n) {
  const o = Ee(e.pointAt(0)), s = Ee(e.pointAt(1)), r = Pt(s, t) < Pt(o, t), i = [];
  for (let a = 0; a < n; a++) {
    const c = r ? 1 - a / (n - 1) : a / (n - 1);
    i.push(Ee(e.pointAt(c)));
  }
  return i;
}
function Ia(e, t, n, o = !1) {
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
    for (const M of s[g].edges()) {
      const y = di(M);
      let w = c.get(y);
      w || (w = { edge: M, faceIndices: [] }, c.set(y, w)), w.faceIndices.includes(g) || w.faceIndices.push(g);
    }
  const l = s.map((g) => Ee(g.center())), u = [];
  let f = !1;
  for (const { edge: g, faceIndices: M } of c.values()) {
    if (M.length !== 2) continue;
    const [y, w] = M, v = Ee(g.pointAt(0.5)), $ = xt(Ee(s[y].normalAt(v))).map((Z) => Z * r), E = xt(Ee(s[w].normalAt(v))).map((Z) => Z * r);
    if (Un($, E) > 1 - 1e-6) continue;
    const x = xt(Bn(Ee(g.pointAt(0.55)), Ee(g.pointAt(0.45))));
    let A = xt(hi(E, x));
    if (Un(A, Bn(l[w], v)) < 0 && (A = [-A[0], -A[1], -A[2]]), Un($, A) >= -1e-4) {
      f = !0;
      continue;
    }
    const S = Sf(a[y], s[y], g, r, i), I = Sf(a[w], s[w], g, r, i);
    if (!S || !I)
      throw new Error("Could not locate crease side wall on thickened face.");
    const P = Ee(g.pointAt(0)), C = Ee(g.pointAt(1)), _ = Yt(P, Bn(C, P), 0.5), k = Pt(v, _) < 1e-5 * Math.max(1, Pt(P, C)), N = k ? 2 : 9, O = Yt(P, xt(Ee(s[y].normalAt(P))), r * i), F = Yt(P, xt(Ee(s[w].normalAt(P))), r * i), D = Pt(Ee(S.offsetEdge.pointAt(1)), O) < Pt(Ee(S.offsetEdge.pointAt(0)), O), z = Pt(Ee(I.offsetEdge.pointAt(1)), F) < Pt(Ee(I.offsetEdge.pointAt(0)), F), R = Af(S.offsetEdge, O, N), L = Af(I.offsetEdge, F, N), B = [];
    for (let Z = 0; Z < N; Z++) {
      const ae = Z / (N - 1), ce = Ee(g.pointAt(ae)), G = xt(Bn(R[Z], ce)), K = xt(Bn(L[Z], ce));
      B.push(mg(ce, G, K, i));
    }
    const j = [...B].reverse(), X = k ? e.Line(B[0], B[1]) : e.Spline(...B), H = k ? e.Line(j[0], j[1]) : e.Spline(...j);
    u.push({
      edge: g,
      fa: y,
      fb: w,
      wallA: S.wall,
      wallB: I.wall,
      offsetEdgeA: S.offsetEdge,
      offsetEdgeB: I.offsetEdge,
      revA: D,
      revB: z,
      mitreEdge: X,
      mitreEdgeRev: H,
      p0: P,
      p1: C,
      pa0: R[0],
      pa1: R[N - 1],
      pb0: L[0],
      pb1: L[N - 1],
      m0: B[0],
      m1: B[N - 1]
    });
  }
  const h = /* @__PURE__ */ new Map();
  for (const g of u)
    for (const [M, y] of [[g.p0, 0], [g.p1, 1]]) {
      const w = As(M);
      let v = h.get(w);
      v || (v = { pos: M, creases: [] }, h.set(w, v)), v.creases.push({ crease: g, end: y });
    }
  const d = (g, M) => {
    if (g.creases.length < 2) return null;
    const y = g.pos, w = /* @__PURE__ */ new Set(), v = [], $ = /* @__PURE__ */ new Set(), E = (O, F) => {
      const D = As(O);
      $.has(D) || ($.add(D), v.push({ pt: O, isMitre: F }));
    };
    for (const { crease: O, end: F } of g.creases)
      w.add(O.fa), w.add(O.fb), E(F === 0 ? O.pa0 : O.pa1, !1), E(F === 0 ? O.pb0 : O.pb1, !1), E(F === 0 ? O.m0 : O.m1, !0);
    if (v.length < 3) return null;
    const x = [...w].map((O) => xt(Ee(s[O].normalAt(y))).map((F) => F * r)), A = xt(x.reduce((O, F) => Yt(O, F), [0, 0, 0])), S = gg(y, x, i), I = Math.abs(A[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], P = xt(hi(A, I)), C = hi(A, P);
    v.sort((O, F) => {
      const D = Bn(O.pt, y), z = Bn(F.pt, y);
      return Math.atan2(Un(D, C), Un(D, P)) - Math.atan2(Un(z, C), Un(z, P));
    });
    const _ = [], k = [];
    for (let O = 0; O < v.length; O++) {
      const F = v[O].pt, D = v[(O + 1) % v.length].pt, z = ms(e, S, F, D);
      if (z && _.push(z), M) {
        const R = ms(e, y, F, D);
        R && k.push(R);
      }
    }
    if (!M) return _;
    const [N] = e.stitch(..._, ...k, { report: !0 });
    return N instanceof e.Part ? N : null;
  };
  if (!f && u.length > 0) {
    const g = [];
    for (const v of u)
      g.push(v.wallA, v.wallB);
    const M = (v) => g.some(($) => $.equals(v)), y = [];
    for (const v of a)
      for (const $ of v.faces())
        M($) || y.push($.toShell());
    for (const v of u) {
      y.push(e.ruled(v.offsetEdgeA, v.revA ? v.mitreEdgeRev : v.mitreEdge)), y.push(e.ruled(v.revB ? v.mitreEdgeRev : v.mitreEdge, v.offsetEdgeB));
      for (const [$, E, x, A] of [
        [v.p0, v.pa0, v.pb0, v.m0],
        [v.p1, v.pa1, v.pb1, v.m1]
      ]) {
        const S = h.get(As($));
        if (!S || S.creases.length < 2) {
          const I = ms(e, $, E, A), P = ms(e, $, A, x);
          I && y.push(I), P && y.push(P);
        }
      }
    }
    for (const v of h.values()) {
      const $ = d(v, !1);
      $ && y.push(...$);
    }
    const [w] = e.stitch(...y, { tolerance: 1e-3, report: !0 });
    if (w instanceof e.Part) return w;
  }
  const m = [...a];
  for (const g of u) {
    const M = [
      g.wallA.toShell(),
      g.wallB.toShell(),
      e.ruled(g.offsetEdgeA, g.revA ? g.mitreEdgeRev : g.mitreEdge),
      e.ruled(g.revB ? g.mitreEdgeRev : g.mitreEdge, g.offsetEdgeB)
    ];
    for (const [w, v, $, E] of [
      [g.p0, g.pa0, g.pb0, g.m0],
      [g.p1, g.pa1, g.pb1, g.m1]
    ]) {
      const x = ms(e, w, v, E), A = ms(e, w, E, $);
      x && M.push(x), A && M.push(A);
    }
    const [y] = e.stitch(...M, { tolerance: 1e-3, report: !0 });
    y instanceof e.Part && m.push(y);
  }
  for (const g of h.values()) {
    const M = d(g, !0);
    M && m.push(M);
  }
  let p = m[0];
  const b = m.slice(1);
  for (; b.length; ) {
    let g = !1;
    for (let M = 0; M < b.length; M++)
      try {
        p = e.fuse(p, b[M]), b.splice(M, 1), g = !0;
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
function Tf(e, t, n) {
  const o = t.map((i) => ({ c: Ee(i.center()), area: i.area })), s = Math.min(0.25 * Math.abs(n), 0.1), r = [];
  for (const i of e.faces()) {
    const a = Ee(i.center()), c = i.area;
    o.some((u) => Pt(a, u.c) < s && Math.abs(c - u.area) < 0.01 * Math.max(1, u.area)) || r.push(i.toShell());
  }
  return r;
}
function bg(e, t, n, o) {
  return e.scope(() => {
    if (!o) return Ia(e, t, n);
    const s = n / 2, r = Ia(e, t, s, !0), i = Ia(e, t, -s, !0), a = [...t.faces()], c = [...Tf(r, a, s), ...Tf(i, a, s)], [l] = e.stitch(...c, { tolerance: 1e-3, report: !0 });
    return l instanceof e.Part ? l : e.fuse(r, i);
  });
}
var Ws = (e) => [e.x, e.y, e.z], Ri = 1e5;
function Ch(e, t, n) {
  return !Array.isArray(t) || t.length < n || t.some((o) => !Array.isArray(o) || o.length !== t[0].length) || t[0].length < n ? V(`${e} needs at least ${n} x ${n} points, in rows of equal length.`) : (t.length * t[0].length > Ri && V(`${e} takes at most ${Ri.toLocaleString("en")} points.`), t.map((o) => o.map((s) => Se(an(`${e} points`, s)))));
}
function yg({ sm: e, sheet: t }) {
  return {
    grid: (n, o = {}) => {
      const s = Ch("A surface grid", n, 4);
      return W("surface", () => t("surface", e.surface(s, { interpolate: o.interpolate ?? !0 })));
    },
    fitPoints: (n, o = {}) => {
      (!Array.isArray(n) || n.length < 4 || n.length > Ri) && V(`A point cloud needs from 4 to ${Ri.toLocaleString("en")} points.`);
      const s = n.map((i) => Se(an("Cloud points", i))), r = Mg(o);
      return W("surface", () => {
        const [i, a] = e.surface(s, { ...r, report: !0 }), c = { maxDistance: a.maxDistance, rmsDistance: a.rmsDistance, distances: [...a.distances] };
        return { sheet: t("surface", i), report: c };
      });
    },
    nurbs: (n) => {
      const o = wg(n);
      return W("nurbsSurface", () => t("nurbsSurface", e.Shell.fromNurbs(o)));
    },
    ruled: (n, o) => W("ruled", () => e.scope(() => t("ruled", e.ruled(rc(e, n), rc(e, o))))),
    fill: (n, o = {}) => {
      (!Array.isArray(n) || !n.length) && V("A fill needs the curves around it.");
      const s = o.tangent ?? n.every((r) => "edgeIndices" in r);
      return W("fill", () => e.scope(() => t("fill", e.fill(n.flatMap((r) => al(e, r)), { tangent: s }))));
    },
    facesOf: (n, o) => W("stitch", () => {
      const s = sa(nl(n), o), r = e.stitch(...s);
      return r instanceof e.Part && V("These faces close around a volume: they are a solid, not a sheet."), t("stitch", r);
    })
  };
}
function Mg({ controls: e, smoothing: t }) {
  const n = e === void 0 ? [] : typeof e == "number" ? [e] : [...e];
  return (n.some((o) => !Number.isInteger(o) || o < 4 || o > 64) || n.length > 2) && V("A fitted surface takes from 4 to 64 control points each way."), t !== void 0 && !(t >= 0 && t <= 1) && V("The smoothing must lie between 0 and 1."), { ...e === void 0 ? {} : { controls: typeof e == "number" ? e : [e[0], e[1]] }, ...t === void 0 ? {} : { smoothing: t } };
}
function wg(e) {
  if (!e || !Array.isArray(e.degrees) || !Array.isArray(e.knots)) return V("NURBS surface data is { degrees, knots, points, weights }.");
  const t = Ch("A NURBS surface", e.points, 2), [n, o] = e.degrees;
  sc("A NURBS surface along u", e.knots[0], t.length, n), sc("A NURBS surface along v", e.knots[1], t[0].length, o);
  const s = e.weights ?? null;
  if (s) {
    (s.length !== t.length || s.some((r) => r.length !== t[0].length)) && V("A NURBS surface needs one weight per control point, in the same rows.");
    for (const r of s) Ne("NURBS weights", ...r);
  }
  return { degrees: [n, o], knots: [[...e.knots[0]], [...e.knots[1]]], points: t, weights: s?.map((r) => [...r]) ?? null };
}
function vg({ sm: e, sheet: t, solid: n }) {
  return {
    stitch: (o, s = {}) => ((!Array.isArray(o) || !o.length) && V("Stitching needs at least one sheet."), s.tolerance !== void 0 && Ne("Stitch tolerance", s.tolerance), W("stitch", () => {
      const [r, i] = e.stitch(...o.map(Et), { tolerance: s.tolerance ?? null, report: !0 }), a = { sewnEdges: i.sewnEdges, openEdges: i.openEdges, maxGap: i.maxGap, turnedFaces: i.turnedFaces, tolerance: i.tolerance };
      return r instanceof e.Part ? { kind: "solid", solid: bn(r), report: a } : { kind: "sheet", sheet: t("stitch", r), report: a };
    })),
    fillet: (o, s, r, i = {}) => {
      Ne("Surface fillet radius", r);
      const { radius2: a, shape: c = "round", sides: l = [1, 1], trim: u = !1 } = i;
      return c !== "round" && c !== "chamfer" && V("A surface fillet's shape must be 'round' or 'chamfer'."), a !== void 0 && (Ne("Surface fillet radius2", a), c !== "chamfer" && V("Only a chamfer takes a second distance.")), (!Array.isArray(l) || l.length !== 2 || l.some((f) => f !== 1 && f !== -1)) && V("The sides of a surface fillet are 1 or -1, one per face."), W("surfaceFillet", () => t("surfaceFillet", e.surfaceFillet(Et(o), Et(s), r, { radius2: a ?? null, shape: c, sides: [l[0], l[1]], trim: u })));
    },
    thicken: (o, s, r = {}) => {
      ve("Sheet thickness", s), s === 0 && V("The sheet thickness must not be 0.");
      const i = r.both ?? !1;
      return W("thicken", () => {
        const a = Et(o);
        try {
          return n("thicken", e.thicken(a, s, { both: i }));
        } catch (c) {
          if ([...a.faces()].length < 2) throw c;
          try {
            return n("thicken", bg(e, a, s, i));
          } catch {
            throw c;
          }
        }
      });
    },
    split: (o, s) => W("split", () => {
      const [r, i] = e.split(me(o), Et(s), "both");
      return [n("split", r), n("split", i)];
    }),
    trim: (o, s, r) => (r !== "outside" && r !== "inside" && V("Trim keeps the part 'outside' or 'inside' the solid."), W("trim", () => {
      const i = Et(o), a = me(s), c = r === "outside" ? e.cut(i, a) : e.intersect(i, a);
      return [...c.faces()].length || V(`Nothing of the sheet lies ${r} the solid.`), t("trim", c);
    }))
  };
}
function xg({ sm: e }) {
  return {
    translate: (t, n) => (ve("Translation", ...n), W("translate", () => Js(Et(t).translate(Se(n))))),
    rotate: (t, n, o, s = [0, 0, 0]) => {
      const r = ln("Rotation axis", n);
      return ve("Rotation angle and pivot", o, ...s), W("rotate", () => Js(Et(t).rotate(new e.Axis(Se(s), r), o)));
    },
    mirror: (t, n, o = [0, 0, 0]) => {
      const s = ln("Mirror normal", n);
      return ve("Mirror origin", ...o), W("mirror", () => Js(Et(t).mirror(new e.Plane(Se(o), void 0, s))));
    },
    scale: (t, n) => (ve("Scale factors", ...n), n.some((o) => o === 0) && V("A zero scale factor flattens the sheet."), W("scale", () => Js(Et(t).scale(Se(n), [0, 0, 0]))))
  };
}
function $g({ sm: e }, t) {
  const n = (o, s) => sa(nl(o), [s])[0];
  return {
    area: (o) => W("area", () => Et(o).area),
    // The box takes its points from faces, edges and vertices, which a sheet has as a solid does.
    bbox: (o) => W("bbox", () => dh(Et(o))),
    problems: (o) => W("check", () => Et(o).check().map((s) => s.message)),
    topology: (o) => W("topology", () => e.scope(() => Ah(Et(o)))),
    tessellate: (o, s = {}) => {
      const { tolerance: r, angle: i } = t(s);
      return W("mesh", () => e.scope(() => {
        const a = Et(o).mesh(r, i), c = Float64Array.from(a.vertices), l = Uint32Array.from(a.triangles);
        return { positions: c, normals: ch(c, l), indices: l };
      }));
    },
    exportStep: (o, s = {}) => {
      const r = s.name ?? "sheet";
      return (typeof r != "string" || !r || r.length > 1e3) && V("The sheet name must have 1 to 1,000 characters."), W("toStep", () => e.toStep(Et(o), { name: r }));
    },
    nurbsOf: (o, s) => W("nurbs", () => {
      const r = n(o, s).nurbs();
      return { degrees: [r.degrees[0], r.degrees[1]], knots: [[...r.knots[0]], [...r.knots[1]]], points: r.points.map((i) => i.map(Ws)), weights: r.weights?.map((i) => [...i]) ?? null };
    }),
    curvatureAt: (o, s, r) => {
      const i = r === void 0 ? null : Se(an("Curvature point", r));
      return W("curvatureAt", () => {
        const a = n(o, s).curvatureAt(i);
        return { k1: a.k1, k2: a.k2, direction1: Ws(a.dir1), direction2: Ws(a.dir2), normal: Ws(a.normal), point: Ws(a.point), mean: a.mean, gaussian: a.gaussian };
      });
    }
  };
}
function Eg(e, t) {
  return { ...yg(e), ...vg(e), ...xg(e), ...$g(e, t) };
}
var xr = (e) => [e.x, e.y, e.z], Sg = 0.44, If = 0.11, Ag = (e, t) => Math.min(0.5, Math.max(0, (0.65 + 0.5 * Math.log10(e / t)) / 2));
function ar(e) {
  return (typeof e != "number" || !(e >= 0 && e <= 1)) && V(`A K-factor lies between 0 and 1 (got ${String(e)}).`), e;
}
function Oh(e) {
  if (e === void 0) return null;
  if (typeof e == "number") return ar(e);
  if (e === "din6935") return e;
  if (Array.isArray(e)) {
    const n = e;
    (!n.length || n.some((o) => !Array.isArray(o) || o.length !== 2)) && V("A K-factor table holds [radius / thickness, k] pairs.");
    for (const [o, s] of n)
      Ne("K-factor table ratios", o), ar(s);
    return n.map(([o, s]) => [o, s]);
  }
  const t = e?.byRadius;
  return !t || typeof t != "object" ? V("The K-factor must be a number, 'din6935', [radius / thickness, k] pairs or { byRadius }.") : new Map(Object.entries(t).map(([n, o]) => (Ne("K-factor radii", Number(n)), [Number(n), ar(o)])));
}
var kf = (e) => e === void 0 ? {} : { kFactor: ar(e) };
function Pf(e) {
  ve("Bend radius", e), e < If && V(`The inside bend radius must be at least ${If} mm.`);
}
function Nf(e, t) {
  try {
    return il(e, t);
  } catch (n) {
    if (n instanceof RangeError) return V(n.message);
    throw n;
  }
}
var Fh = (e) => ({
  angle: e.angle,
  radius: e.radius,
  thickness: e.thickness,
  kFactor: e.kFactor,
  length: e.length,
  allowance: e.allowance,
  axis: e.axis ? { origin: xr(e.axis.origin), direction: xr(e.axis.direction) } : null
});
function Tg(e) {
  const t = e.line ?? V("The flat pattern gives a bend without a line.");
  return { ...Fh(e), line: [xr(t.start), xr(t.end)], direction: e.direction === "down" ? "down" : "up" };
}
function _f(e, t) {
  return { kFactor: Oh(t.kFactor), fixed: t.fixedFace === void 0 ? null : sa(e, [t.fixedFace])[0] };
}
function Ig({ sm: e, solid: t }) {
  const n = (o, s, r) => {
    if (s && typeof s == "object" && "edgeIndex" in s) return Nf(o, [s.edgeIndex])[0];
    if (!Array.isArray(s) || s.length !== 2) return V("A fold line is two points or { edgeIndex }.");
    const [i, a] = s.map((l) => Se(an("Fold line points", l))), c = [a[0] - i[0], a[1] - i[1], a[2] - i[2]];
    return Math.hypot(...c) > 1e-9 || V("The two points of a fold line must differ."), r ? e.Line(i, a) : new e.Axis(i, c);
  };
  return {
    fold: (o, s, r, i) => {
      ve("Fold angle", r), (r === 0 || Math.abs(r) > 180) && V("The fold angle must lie between -180 and 180 degrees and not be 0."), Pf(i?.radius);
      const { radius: a, kFactor: c, partial: l = !1 } = i, u = i.fixed === void 0 ? null : Se(an("Fixed point", i.fixed));
      return W("fold", () => {
        const f = me(o);
        return t("fold", e.fold(f, n(f, s, l), r, { radius: a, ...kf(c), fixed: u, partial: l }));
      });
    },
    flange: (o, s, r, i) => {
      Ne("Flange length", r), Pf(i?.radius);
      const { radius: a, angle: c = 90, kFactor: l } = i;
      return ve("Flange angle", c), (c === 0 || Math.abs(c) >= 180) && V("The flange angle must lie between -180 and 180 degrees and not be 0."), W("flange", () => {
        const u = me(o), f = Nf(u, s);
        return t("flange", e.flange(u, f.length === 1 ? f[0] : new e.ShapeList(...f), r, { radius: a, angle: c, ...kf(l) }));
      });
    }
  };
}
function kg(e, t) {
  const n = e.includes(`\r
`) ? `\r
` : `
`, o = e.split(n), s = [];
  for (let b = 0; b + 1 < o.length; b += 2) s.push([o[b], o[b + 1]]);
  const r = (b, g, M) => s[b]?.[0].trim() === g && (M === void 0 || s[b][1] === M), i = (b, g, M) => {
    for (let y = b; y < s.length; y++) if (r(y, g, M)) return y;
    throw new Error(`the DXF writer wrote no ${M}`);
  };
  let a = 0;
  for (let b = i(0, "2", "ENTITIES"); !r(b, "0", "ENDSEC"); b++) r(b, "8", "0") && (s[b][1] = t[a++] ?? "0");
  if (a !== t.length) throw new Error(`the DXF writer wrote ${a} bend lines of ${t.length}`);
  const c = i(0, "2", "LAYER"), l = i(c, "2", "0"), u = i(0, "9", "$HANDSEED") + 1;
  let f = l, h = l + 1;
  for (; !r(f, "0"); ) f--;
  for (; !r(h, "0"); ) h++;
  let d = parseInt(s[u][1], 16);
  const m = [...new Set(t)].flatMap((b) => s.slice(f, h).map(([g, M]) => [g, g.trim() === "5" ? (d++).toString(16).toUpperCase() : g.trim() === "2" ? b : M])), p = s.findIndex((b, g) => g > c && r(g, "70"));
  return s[p][1] = String(Number(s[p][1]) + new Set(t).size), s[u][1] = d.toString(16).toUpperCase(), s.splice(h, 0, ...m), s.flat().join(n) + n;
}
function Pg({ sm: e, solid: t }) {
  return {
    bends: (n, o = {}) => W("bends", () => me(n).bends({ kFactor: Oh(o.kFactor) }).map(Fh)),
    unfold: (n, o = {}) => W("unfold", () => {
      const s = me(n);
      return t("unfold", e.unfold(s, _f(s, o)));
    }),
    flatPattern: (n, o = {}) => W("flatPattern", () => {
      const s = me(n), r = e.flatPattern(s, _f(s, o)), i = bn(r.part), a = kt(r.outline);
      return {
        solid: i,
        outline: a,
        bends: r.bends.map(Tg),
        thickness: r.thickness,
        kFactor: r.kFactor,
        size: xr(r.size),
        dispose: () => {
          i.dispose(), a.dispose();
        }
      };
    }),
    flatPatternDxf: (n, o = {}) => {
      const { unit: s = "mm", curves: r = "exact", bendLines: i = !0 } = o;
      return ["mm", "cm", "m", "inch", "ft"].includes(s) || V("The DXF unit must be mm, cm, m, inch or ft."), r !== "exact" && r !== "arcs" && V("DXF curves must be 'exact' or 'arcs'."), W("toDxf", () => e.scope(() => {
        const a = i ? n.bends : [], c = e.toDxf([Ye(n.outline).named("OUTLINE"), ...a.map((l) => e.Line(Se(l.line[0]), Se(l.line[1])))], { unit: s, curves: r });
        return a.length ? kg(c, a.map((l) => l.direction === "up" ? "BEND_UP" : "BEND_DOWN")) : c;
      }));
    }
  };
}
function Ng({ sm: e }) {
  const t = (n, o) => {
    Ne("Bend angle, radius and thickness", n, o?.radius, o?.thickness);
    const { radius: s, thickness: r } = o;
    return { radius: s, thickness: r, kFactor: o.kFactor === "din6935" ? Ag(s, r) : ar(o.kFactor ?? Sg) };
  };
  return {
    bendAllowance: (n, o) => {
      const s = t(n, o);
      return W("bendAllowance", () => e.bendAllowance(n, s));
    },
    bendDeduction: (n, o) => {
      const s = t(n, o);
      return n >= 180 && V("A bend deduction exists below 180 degrees only."), W("bendDeduction", () => e.bendDeduction(n, s));
    }
  };
}
var _g = (e) => ({ ...Ig(e), ...Pg(e), ...Ng(e) }), Cg = 0.01, Og = 10, Fg = "MIT AND Apache-2.0", Uo = 65536, lc, ps, Rg = () => new URL("" + new URL("smlibwasm-Dzc0A-Ai.wasm", import.meta.url).href, import.meta.url);
async function Dg(e) {
  if (e.wasmModule) return e.wasmModule;
  if (e.wasmBinary) return e.wasmBinary;
  const t = Rg(), n = e.locateFile ? e.locateFile("smlibwasm.wasm", new URL(".", t).href) : t.href, o = !!globalThis.process?.versions?.node;
  if (n.startsWith("file:") || o && !/^[a-z]+:/i.test(n)) {
    const { readFile: r } = await import("../geometry.worker-BPPNxvyh.js").then(function(a) {
      return a.fV;
    }), { fileURLToPath: i } = await import("../geometry.worker-BPPNxvyh.js").then(function(a) {
      return a.fV;
    });
    return r(n.startsWith("file:") ? i(n) : n);
  }
  const s = await fetch(n);
  if (!s.ok) throw new Error(`fetching ${n}: ${s.status} ${s.statusText}`);
  return new Uint8Array(await s.arrayBuffer());
}
var Wn = { module: "a", name: "D" };
function zg(e, t, n) {
  const o = Math.floor(t / Uo);
  return (s, r) => {
    let i;
    const a = s[Wn.module], c = a?.[Wn.name];
    return a && typeof c == "function" && (a[Wn.name] = (l) => {
      i = l >>> 0;
      try {
        return c(l);
      } finally {
        i = void 0;
      }
    }), (async () => {
      if (!a || typeof c != "function") throw new Error(`the loader has no heap-resize import ${Wn.module}.${Wn.name} to hold the memory ceiling with`);
      const l = await Dg(e), u = l instanceof WebAssembly.Module ? l : await WebAssembly.compile(l);
      if (!WebAssembly.Module.imports(u).some((m) => m.module === Wn.module && m.name === Wn.name && m.kind === "function"))
        throw new Error(`the module imports no function ${Wn.module}.${Wn.name}: it is not the pinned smlibwasm build`);
      const f = await WebAssembly.instantiate(u, s), h = Object.values(f.exports).find((m) => m instanceof WebAssembly.Memory);
      if (!h) throw new Error("the module exports no memory");
      if (h.buffer.byteLength > o * Uo) throw new Error(`the memory ceiling ${t} bytes is below the module's initial ${h.buffer.byteLength} bytes`);
      const d = h.grow.bind(h);
      Object.defineProperty(h, "grow", {
        configurable: !0,
        value: (m) => {
          const p = h.buffer.byteLength / Uo;
          if (i === void 0 || Math.ceil(i / Uo) > o || p >= o) throw new RangeError(`WebAssembly memory ceiling of ${o * Uo} bytes reached`);
          return d(Math.min(m, o - p));
        }
      }), r(f);
    })().catch((l) => n(l instanceof Error ? l : new Error(String(l)))), {};
  };
}
async function Lg(e) {
  const { init: t } = await import("./chunk-WNM5TYC5-D_2oVo6v.js").then(function(r) {
    return r.c;
  }), { maxMemoryBytes: n, ...o } = e, s = { ...o };
  delete s.guardSeconds;
  try {
    if (n === void 0) return await t(s);
    (!(n > 0) || !Number.isFinite(n)) && V("maxMemoryBytes must be a positive number of bytes.");
    const r = Math.floor(n / Uo) * Uo;
    if (ps)
      return r !== ps.bytes && V(`The kernel was loaded with a memory ceiling of ${ps.bytes} bytes; it loads once per process or worker.`), await ps.loaded;
    let i = () => {
    };
    const a = new Promise((l, u) => {
      i = u;
    }), c = Promise.race([t({ instantiateWasm: zg(s, n, i) }), a]);
    ps = { bytes: r, loaded: c };
    try {
      const l = await c;
      return lc = r, l;
    } catch (l) {
      throw ps = void 0, l;
    }
  } catch (r) {
    throw r instanceof U ? r : new U("invalid-input", `Could not load SMLib: ${r instanceof Error ? r.message : String(r)}`, { cause: r });
  }
}
var fc = (e) => {
  const t = e.tolerance ?? Cg, n = e.angleDeg ?? Og;
  return Ne("Tessellation tolerance and angle", t, n), { tolerance: t, angle: n };
}, ka = 1e-6;
function Hr(e, t, n, o) {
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
function Bg({ sm: e, solid: t }) {
  return {
    box(n) {
      return Ne("Box size", ...n), W("Box", () => t("Box", e.Box(n[0], n[1], n[2])));
    },
    cylinder(n, o) {
      return Ne("Cylinder radius and height", n, o), W("Cylinder", () => t("Cylinder", e.Cylinder(n, o)));
    },
    cone(n, o, s) {
      return ve("Cone radii", n, o), Ne("Cone height", s), (n < 0 || o < 0 || !(n > 0 || o > 0)) && V("Cone radii must be non-negative and not both zero."), W("Cone", () => t("Cone", n === o ? e.Cylinder(n, s) : e.Cone(n, o, s)));
    },
    sphere(n) {
      return Ne("Sphere radius", n), W("Sphere", () => t("Sphere", e.Sphere(n)));
    },
    torus(n, o) {
      return Ne("Torus radii", n, o), o >= n && V("The tube radius must be smaller than the major radius."), W("Torus", () => t("Torus", e.Torus(n, o)));
    },
    polyhedron(n, o, s = {}) {
      (!Array.isArray(n) || n.length < 4 || !Array.isArray(o) || o.length < 4) && V("A polyhedron needs at least four points and four faces.");
      for (const d of n) ve("Polyhedron points", d[0], d[1], d[2]);
      const r = o.map((d) => i0(d, n.length)), { tolerance: i } = s;
      i !== void 0 && Ne("Polyhedron tolerance", i);
      const a = i === void 0 && r.every((d) => d.length === 1), c = a ? r : a0(n, r), l = a ? { points: n, faces: n0(n, r.map((d) => d[0])).map((d) => [d]) } : f0(n, c, i ?? sr), u = u0(l.points, l.faces), f = u.every((d) => d.closed);
      if (a && (u.length === 1 || !f || u.every((d) => d.volume < 0))) return W("stitch (polyhedron)", () => e.scope(() => bn(Hr(e, l.points, l.faces))));
      f || V("The polyhedron faces do not close around a valid solid.");
      const h = d0(l.points, u);
      return m0(l.points, l.faces), W("stitch (polyhedron)", () => e.scope(() => {
        const d = (y) => y.faces.map((w) => w.map((v) => [...v].reverse())), m = h.filter((y) => !y.voids.length).flatMap((y) => y.body.faces), p = [];
        m.length && p.push(Hr(e, l.points, m, ka));
        for (const { body: y, voids: w } of h) w.length && p.push(Hr(e, l.points, y.faces, ka).cut(Hr(e, l.points, w.flatMap(d), ka)));
        const b = p.reduce((y, w) => y.fuse(w)), g = u.reduce((y, w) => y + w.volume, 0), M = u.reduce((y, w) => y + Math.abs(w.volume), 0);
        if (!(b instanceof e.Part) || !b.isValid() || b.solids().length !== h.length) return V("The polyhedron faces do not close around a valid solid.");
        if (!(Math.abs(b.volume - g) <= 1e-7 * M)) throw new U("kernel-failure", `The polyhedron came out with a volume of ${b.volume} where its faces enclose ${g}, so it was refused.`);
        return bn(b);
      }));
    }
  };
}
function Rh(e, t, n) {
  return (B1(t, n) ?? V("The loft sections cannot be matched vertex to vertex.")).map((s) => new e.Wire(s.map((r, i) => e.Line(Se(r), Se(s[(i + 1) % s.length])))));
}
var Ug = 1e-6, Fo = (e) => [e.x, e.y, e.z];
function jg(e, t) {
  const n = t.map((a, c) => Gg(a, c));
  if (n.every((a) => a.every((c) => c.geomType === "line")))
    return Rh(e, n.map((a) => a.map((c) => Fo(c.start))), "closest");
  if (n.some((a) => a.length !== n[0].length))
    throw new U("unsupported", `Loft pairing 'closest' matches sections with different edge counts (${n.map((a) => a.length).join(", ")}) only when every edge is straight; these have curved edges. Use pairing 'authored', or give the sections equal edge counts.`);
  const o = (a) => a.some((c, l) => {
    const u = a[(l + a.length - 1) % a.length].tangentAt(1), f = c.tangentAt(0);
    return Math.acos(Math.max(-1, Math.min(1, u.x * f.x + u.y * f.y + u.z * f.z))) > Ug;
  });
  if (!n.some(o)) return;
  const s = n.map((a) => ({ pos: Vg(a), axis: [0, 0, 1] })), r = hh(n.map((a) => a.map((c) => Fo(c.start))), s), i = t.map((a) => !!yr(a.profile));
  return n.map((a, c) => {
    const { start: l, forward: u } = r[c], f = a.length, h = Array.from({ length: f }, (d, m) => u ? a[(l + m) % f] : a[((l - 1 - m) % f + f) % f]);
    return new e.Wire(h.map((d) => {
      const [m, p] = u ? [d.start, d.end] : [d.end, d.start];
      if (d.geomType === "line") return e.Line(Fo(m), Fo(p));
      if (d.geomType === "circle") return e.ThreePointArc(Fo(m), Fo(d.pointAt(0.5)), Fo(p));
      if (u && i[c]) return d;
      throw new U("unsupported", `Loft pairing 'closest' would run section ${c + 1} ${u ? "from another vertex" : "the other way round"}, and it has a ${d.geomType} edge, which this kernel re-starts only as drawn in a path profile; it re-starts lines and circular arcs. Use pairing 'authored', or draw the section from the vertex and in the direction it pairs with.`);
    }));
  });
}
function Gg(e, t) {
  const n = (i) => {
    throw new U("unsupported", `Loft pairing 'closest' needs single-outline sections; section ${t + 1} ${i}. Use pairing 'authored' for it.`);
  };
  let o = yr(e.profile);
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
function Vg(e) {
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
function Xg(e) {
  const { sm: t, solid: n } = e;
  return {
    extrude(o, s) {
      return Ne("Extrusion height", s), W("extrude", () => n("extrude", t.extrude(Ye(o), s)));
    },
    revolve(o, s) {
      return ve("Revolution angle", s), (s === 0 || Math.abs(s) > 360) && V("Revolution angle must be in (0, 360] degrees in magnitude."), W("revolve", () => t.scope(() => {
        const r = Ye(o).rotate(t.Axis.X, 90), i = t.revolve(r, t.Axis.Z, Math.abs(s));
        return n("revolve", s < 0 ? i.mirror(new t.Plane([0, 0, 0], void 0, [0, 1, 0])) : i);
      }));
    },
    loft(o, s = {}) {
      (!Array.isArray(o) || o.length < 2) && V("A loft needs at least two sections.");
      for (const u of o) ve("Loft section position", ...u.at);
      const r = s.pairing ?? "authored";
      r !== "authored" && r !== "closest" && V(`Unknown loft pairing '${String(r)}' (authored or closest).`);
      const { rails: i, startTangent: a, endTangent: c } = s, l = a !== void 0 || c !== void 0;
      if (i !== void 0 && (!Array.isArray(i) || !i.length) && V("Loft rails are a list of at least one curve."), s.ruled && (i || l) && V("A ruled loft runs straight from section to section: it takes no rails and no end tangents."), i && l) throw new U("unsupported", "A loft takes rails or end tangents, not both: along rails, the rails set the direction at the ends.");
      if (s.closed && (i || l)) throw new U("unsupported", "A closed loft has no ends: it takes no rails and no end tangents.");
      return s.closed && o.length < 3 && V("A closed loft needs at least three sections."), W("loft", () => t.scope(() => {
        const u = !!s.ruled;
        if (i || l || s.closed || o.some((p) => p.normal !== void 0 || p.xAxis !== void 0)) {
          const p = (i ?? []).map((b, g) => kh(al(t, b), `rail ${g + 1}`));
          return n("loft", rg(t, o, { rails: p, start: a, end: c, ruled: u, closest: r === "closest", closed: !!s.closed }));
        }
        const f = o.map((p) => Ql(p.profile)?.length), h = f.some((p) => p !== f[0]);
        if (f.every((p) => p !== void 0) && (h || r === "closest"))
          return n("loft", t.loft(Rh(t, o.map((p) => Ql(p.profile).map((b) => [b[0] + p.at[0], b[1] + p.at[1], b[2] + p.at[2]])), r), { ruled: u }));
        if (r === "closest") {
          const p = jg(t, o);
          if (p) return n("loft", t.loft(p, { ruled: u }));
        }
        const m = (o.every((p) => yr(p.profile)) ? o.map((p) => yr(p.profile).translate(Se(p.at))) : void 0) ?? o.map((p) => Ye(p.profile).translate(Se(p.at)));
        return n("loft", t.loft(m, { ruled: u }));
      }));
    },
    sweep: (o, s, r = {}) => z0(e, o, s, r)
  };
}
function Hg({ sm: e, solid: t }) {
  return {
    union: (n, ...o) => W("fuse", () => t("fuse", o.length ? e.fuse(me(n), ...o.map(me)) : me(n))),
    subtract: (n, ...o) => W("cut", () => t("cut", o.length ? e.cut(me(n), ...o.map(me)) : me(n))),
    intersect: (n, ...o) => W("intersect", () => t("intersect", o.length ? e.intersect(me(n), ...o.map(me)) : me(n))),
    splitByPlane: (n, o, s) => {
      const r = ln("Split normal", o);
      return ve("Split offset", s), W("split", () => {
        const [i, a] = e.split(me(n), new e.Plane([r[0] * s, r[1] * s, r[2] * s], void 0, r), "both");
        return [t("split", i), t("split", a)];
      });
    },
    translate: (n, o) => (ve("Translation", ...o), W("translate", () => bn(me(n).translate(Se(o))))),
    rotate: (n, o, s, r = [0, 0, 0]) => {
      const i = ln("Rotation axis", o);
      return ve("Rotation angle and pivot", s, ...r), W("rotate", () => bn(me(n).rotate(new e.Axis(Se(r), i), s)));
    },
    mirror: (n, o, s = [0, 0, 0]) => {
      const r = ln("Mirror normal", o);
      return ve("Mirror origin", ...s), W("mirror", () => bn(me(n).mirror(new e.Plane(Se(s), void 0, r))));
    },
    scale: (n, o) => (ve("Scale factors", ...o), o.some((s) => s === 0) && V("A zero scale factor flattens the solid."), W("scale", () => bn(me(n).scale(Se(o), [0, 0, 0]))))
  };
}
function Kg(e) {
  const { sm: t, solid: n, face: o, faces: s } = e, r = (i, a) => {
    if (a === "all") return i.edges();
    if (a && typeof a == "object" && "edgeIndices" in a) {
      Array.isArray(a.edgeIndices) || V("edgeIndices must be an array of edge indices.");
      try {
        return il(i, a.edgeIndices);
      } catch (c) {
        throw c instanceof RangeError && V(c.message), c;
      }
    }
    return o(i, a).edges();
  };
  return {
    fillet: (i, a, c = "all", l) => (typeof a == "number" ? Ne("Fillet radius", a) : a && typeof a == "object" && "start" in a && "end" in a ? (Ne("Fillet start radius", a.start), Ne("Fillet end radius", a.end)) : V("Fillet radius must be a positive number or { start, end }."), l?.setback !== void 0 && Ne("Fillet setback", l.setback), W("fillet", () => n("fillet", l ? t.fillet(r(me(i), c), a, l) : t.fillet(r(me(i), c), a)))),
    chamfer: (i, a, c = "all", l) => (Ne("Chamfer distance", a), l && Wg(l), W("chamfer", () => {
      const u = me(i), f = r(u, c);
      return l ? n("chamfer", t.chamfer(f, a, { length2: l.distance2 ?? null, angle: l.angle ?? null, reference: s(u, l.reference) })) : n("chamfer", t.chamfer(f, a));
    })),
    draft: (i, a, c, l) => {
      ve("Draft angle", c), (c === 0 || Math.abs(c) >= 90) && V("The draft angle must lie between -90 and 90 degrees and not be 0.");
      const u = ln("Pull direction", l?.normal), f = an("Neutral plane origin", l.origin);
      return W("draft", () => {
        const h = me(i), d = s(h, a);
        return d.length || V("Select at least one face."), n("draft", t.draft(h, d, c, new t.Plane(Se(f), void 0, u)));
      });
    },
    topology: (i) => W("topology", () => t.scope(() => Ah(me(i)))),
    nameFaces: (i, a) => ((!Array.isArray(a) || a.some((c) => c !== null && typeof c != "string")) && V("Face names must be strings or null."), W("named", () => {
      try {
        return n("named", P0(me(i), a));
      } catch (c) {
        throw c instanceof RangeError && V(c.message), c;
      }
    })),
    shell: (i, a, c = [], l = {}) => {
      Ne("Shell thickness", a);
      const { direction: u = "inward", corners: f } = l;
      return u !== "inward" && u !== "outward" && V("The shell direction must be 'inward' or 'outward'."), f !== void 0 && f !== "round" && f !== "sharp" && V("Shell corners must be 'round' or 'sharp'."), W("shell", () => {
        const h = me(i), d = s(h, c);
        return n("shell", t.shell(h, a, d.length ? d : null, { outward: u === "outward", corners: f ?? null }));
      });
    },
    removeFillets: (i, a, c = {}) => {
      const { partial: l = !1 } = c;
      return typeof l != "boolean" && V("removeFillets partial option must be a boolean."), W("removeFillets", () => {
        const u = me(i), f = a === void 0 ? null : s(u, a);
        return f && !f.length && V("Select at least one fillet face."), n("removeFillets", t.removeFillets(u, f, { partial: l }));
      });
    },
    removeFaces: (i, a, c = {}) => {
      const { partial: l = !1 } = c;
      return typeof l != "boolean" && V("removeFaces partial option must be a boolean."), W("removeFaces", () => {
        const u = me(i), f = s(u, a);
        return f.length || V("Select at least one face."), n("removeFaces", t.removeFaces(u, f, { partial: l }));
      });
    },
    offsetFaces: (i, a, c) => (ve("Face offset distance", c), c === 0 && V("Face offset distance must be non-zero."), W("offsetFaces", () => {
      const l = me(i), u = s(l, a);
      return u.length || V("Select at least one face."), n("offsetFaces", t.offsetFaces(l, u, c));
    }))
  };
}
function Wg(e) {
  e.distance2 === void 0 == (e.angle === void 0) && V("An asymmetric chamfer takes either distance2 or angle."), e.distance2 !== void 0 && Ne("Chamfer distance2", e.distance2), e.angle !== void 0 && !(e.angle > 0 && e.angle < 90) && V("The chamfer angle must lie between 0 and 90 degrees."), e.reference || V("An asymmetric chamfer needs the reference face its distance is measured on.");
}
function qg({ sm: e }) {
  return {
    volume: (t) => W("volume", () => me(t).volume),
    area: (t) => W("area", () => me(t).area),
    // Not SMLib's bbox(): it misses interior extremes of some rotated spheres (see bbox.ts).
    bbox: (t) => W("bbox", () => dh(me(t))),
    massProperties: (t) => W("massProperties", () => {
      const n = me(t).massProperties(1), o = n.inertia, s = (c, l) => (o[c][l] + o[l][c]) / 2, r = [[o[0][0], s(0, 1), s(0, 2)], [s(0, 1), o[1][1], s(1, 2)], [s(0, 2), s(1, 2), o[2][2]]], { values: i, vectors: a } = O1(r);
      return { volume: n.volume, centroid: [n.center.x, n.center.y, n.center.z], inertia: r, principalMoments: i, principalAxes: a };
    }),
    isValid: (t) => W("isValid", () => me(t).isValid()),
    solidCount: (t) => W("solids", () => e.scope(() => me(t).solids().length)),
    components: (t) => W("solids", () => [...me(t).solids()].map(bn))
  };
}
var cl = () => {
}, Cf = 1e3, Yg = "ISO-10303-21", Zg = /END-ISO-10303-21;\s*$/;
function Jg(e) {
  let t = e.length;
  for (; t > 0 && (e.charCodeAt(t - 1) === 0 || e.charCodeAt(t - 1) === 26); ) t--;
  return e.slice(0, t);
}
function Dh(e) {
  if (typeof e == "string") return e;
  if (e instanceof Uint8Array) {
    let t = "";
    for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
    return t;
  }
  return V("STEP input must be text or bytes (a Uint8Array).");
}
function Qg(e, t, n) {
  const o = Dh(t);
  o.length || V("STEP input must not be empty."), o.replace(/^\uFEFF|^\xEF\xBB\xBF/, "").trimStart().startsWith(Yg) || V("This is not a STEP file: it does not start with ISO-10303-21."), Zg.test(Jg(o)) || V("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).");
  const s = [];
  let r;
  e.setWarningHandler((u) => {
    s.push(String(u));
  });
  try {
    r = e.fromStep(o, { strict: !0 });
  } catch (u) {
    const f = u instanceof Error ? u.message : String(u);
    throw u instanceof e.KernelError ? new U("kernel-failure", `SMLib fromStep failed: ${f}`, { cause: u }) : u instanceof e.ModelingError ? new U("unsupported", /holds no B-rep/.test(f) ? "The STEP file holds no solid (no B-rep body)." : `The STEP file cannot be read exactly: ${f.replace(/^import STEP: /, "")}`, { cause: u }) : new U("invalid-input", `The STEP file is malformed: ${f}`, { cause: u });
  } finally {
    e.setWarningHandler(cl);
  }
  const i = Array.isArray(r) ? [...r] : [r], a = () => i.forEach((u) => u?.dispose?.());
  try {
    if (!i.length) throw new U("unsupported", "The STEP file holds no solid (no B-rep body).");
    if (i.length > n) throw new U("unsupported", `The STEP file holds ${i.length} bodies; at most ${n} can be imported.`);
    const u = (f, h) => f.name ? `body ${h + 1} ('${f.name}')` : `body ${h + 1}`;
    i.forEach((f, h) => {
      if (!(f instanceof e.Part)) {
        const p = f instanceof e.Shell ? "an open surface (a sheet), not a closed solid" : `not a solid (${f?.constructor?.name ?? typeof f})`;
        throw new U("unsupported", `The STEP file's ${u(f, h)} is ${p}.`);
      }
      const d = W("isValid", () => f.isValid()), m = d ? W("volume", () => f.volume) : 0;
      if (!d || !(m > 0)) throw new U("unsupported", `The STEP file's ${u(f, h)} is not a valid closed solid, even after repair.`);
    });
  } catch (u) {
    throw a(), u;
  }
  const c = i.map((u) => {
    const f = u.color;
    return { solid: bn(u), name: typeof u.name == "string" && u.name ? u.name : null, color: f ? [Number(f[0]), Number(f[1]), Number(f[2])] : null, occurrence: null, instanceOf: null, placement: null };
  });
  let l = "unknown";
  try {
    const u = ih(o);
    u.bodies.length === c.length && u.names.every((f, h) => f === c[h].name) ? (c.forEach((f, h) => {
      f.occurrence = u.bodies[h];
    }), l = u.assembly ? "assembly" : "flat", ab(e, i, u.solids, c, s)) : s.push(`The product structure was not kept: it lists ${u.bodies.length} bodies where the reader built ${c.length}, or names them differently; the bodies are imported without it.`);
  } catch (u) {
    s.push(`The product structure was not kept: ${u instanceof Error ? u.message : String(u)}.`);
  }
  return { bodies: c, notes: s, structure: l };
}
var eb = (e) => (e instanceof Error ? e.message : String(e)).replace(/^fromBrep: /, "");
function tb(e) {
  return String.fromCharCode(...e.subarray(0, 512)).includes("CASCADE Topology");
}
function Of(e, t, n) {
  const o = [];
  let s;
  e.setWarningHandler((c) => {
    o.push(String(c).replace(/^fromBrep: /, ""));
  });
  try {
    s = e.fromBrep(t, { strict: !0, check: !0, heal: n });
  } finally {
    e.setWarningHandler(cl);
  }
  const r = Array.isArray(s) ? [...s] : [s], i = r.filter((c) => c instanceof e.Part);
  r.filter((c) => !(c instanceof e.Part)).forEach((c) => c?.dispose?.());
  const a = i.filter((c) => W("isValid", () => c.isValid()) && W("volume", () => c.volume) > 0).length;
  return { parts: i, valid: a, shells: r.length - i.length, notes: o };
}
function nb(e, t) {
  const n = eb(t);
  return t instanceof e.KernelError ? new U("kernel-failure", `SMLib fromBrep failed: ${n}`, { cause: t }) : t instanceof e.ModelingError ? new U("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : /holds no solid, shell or face/.test(n) ? new U("unsupported", "The .brep file holds no faces (only wires, edges or points).", { cause: t }) : /has no "CASCADE Topology" banner/.test(n) ? new U("invalid-input", 'This is not a .brep file: it has no "CASCADE Topology" banner.', { cause: t }) : /the shape is broken/.test(n) ? new U("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : new U("invalid-input", `The .brep file is malformed: ${n}`, { cause: t });
}
function ob(e, t, n) {
  typeof t != "string" && !(t instanceof Uint8Array) && V(".brep input must be text or bytes (a Uint8Array)."), t.length || V("The .brep file is empty.");
  let o = t;
  try {
    typeof t == "string" ? o = Zl(t) : tb(t) && (o = Zl(Dh(t)));
  } catch (f) {
    throw f instanceof po ? new U("invalid-input", `The .brep file is malformed: ${f.message}.`, { cause: f }) : f;
  }
  const s = (f) => f.forEach((h) => h.dispose());
  let r, i;
  try {
    r = Of(e, o, !1);
  } catch (f) {
    i = nb(e, f);
  }
  if (i ? /cannot be read exactly: the shape is broken/.test(i.message) : r.shells > 0 || r.valid < r.parts.length) {
    let f;
    try {
      f = Of(e, o, !0);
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
    if (c.length > n) throw new U("unsupported", `The .brep file holds ${c.length} solids; at most ${n} can be imported.`);
    c.forEach((f, h) => {
      const d = W("isValid", () => f.isValid()), m = d ? W("volume", () => f.volume) : 0;
      if (!d || !(m > 0)) throw new U("unsupported", `The .brep file's solid ${h + 1} is not a valid closed solid.`);
    });
  } catch (f) {
    throw s(c), f;
  }
  return { bodies: c.map((f) => ({ solid: bn(f) })), sheets: l, notes: u };
}
function sb(e, t) {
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
var Pa = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17).replace("e", "E"), rb = (e) => `'${e.replace(/'/g, "''")}'`;
function ib(e, t, n) {
  const s = W("toStep", () => e.scope(() => {
    const d = /* @__PURE__ */ new Map(), m = t.map(({ part: p, name: b, color: g, solid: M }) => {
      let y = d.get(M);
      if (!y) {
        let w = b === void 0 ? p : p.named(b);
        g !== void 0 && (w = w.colored([g[0], g[1], g[2]])), d.set(M, y = w);
      }
      return y;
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
    throw new U("kernel-failure", `exportStep: the assembly writer wrote ${l.length} placements for ${t.length} bodies.`);
  const f = [], h = (d) => (f.push(`#${++a}=${d};`), a);
  return t.forEach((d, m) => {
    const p = d.placement;
    if (p) {
      const b = /,#(\d+)\);$/.exec(s[l[m]]), g = b ? i.get(Number(b[1])) : void 0;
      if (g === void 0 || !/^#\d+=AXIS2_PLACEMENT_3D\(/.test(s[g])) throw new U("kernel-failure", "exportStep: unexpected assembly placement.");
      const M = p.rotation, y = p.translation, w = h(`CARTESIAN_POINT('',(${y.map(Pa).join(",")}))`), v = h(`DIRECTION('',(${[M[0][2], M[1][2], M[2][2]].map(Pa).join(",")}))`), $ = h(`DIRECTION('',(${[M[0][0], M[1][0], M[2][0]].map(Pa).join(",")}))`);
      s[g] = s[g].replace(/=AXIS2_PLACEMENT_3D\(.*\);$/, `=AXIS2_PLACEMENT_3D('',#${w},#${v},#${$});`);
    }
    d.name !== void 0 && (s[u[m]] = s[u[m]].replace(/^(#\d+=NEXT_ASSEMBLY_USAGE_OCCURRENCE\('[^']*',)'(?:[^']|'')*'/, (b, g) => g + rb(d.name)));
  }), s.splice(c, 0, ...f), s.join(`
`);
}
function ab(e, t, n, o, s) {
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = new Set(n.filter((u, f) => n.indexOf(u) !== f)), c = (u) => {
    let f = i.get(u);
    return f || (f = W("massProperties", () => e.scope(() => {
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
    const d = C1(c(h), c(f));
    d ? (o[f].instanceOf = h, o[f].placement = d) : l++;
  }), l && s.push(`${l} occurrences of repeated parts are not placed copies of their first occurrence on the geometry (mirrored, or read differently); they are imported as bodies of their own.`);
}
var Ff = 1e3;
function Rf(e, t) {
  if (e !== void 0)
    return (typeof e != "string" || !e.length || e.length > Ff || [...e].some((n) => n.charCodeAt(0) < 32 || n.charCodeAt(0) === 127)) && V(`${t} must be a non-empty string of at most ${Ff} characters without control characters.`), e;
}
function cb(e, t, n) {
  (!n || typeof n != "object") && V("exportStep options must be an object.");
  const o = Rf(n.product, "The STEP product name");
  if (!Array.isArray(t)) {
    const i = me(t);
    return W("toStep", () => e.toStep(i, o === void 0 ? {} : { name: o }));
  }
  const s = t;
  s.length || V("exportStep needs at least one body.");
  const r = s.map((i, a) => {
    (!i || typeof i != "object") && V(`exportStep body ${a + 1} must be { solid, name?, color? }.`);
    const c = me(i.solid), l = Rf(i.name, `The name of STEP body ${a + 1}`), u = i.color;
    u !== void 0 && (!Array.isArray(u) || u.length !== 3 || u.some((h) => typeof h != "number" || !(h >= 0 && h <= 1))) && V(`The colour of STEP body ${a + 1} must be [r, g, b] with each from 0 to 1.`);
    const f = i.placement === void 0 ? void 0 : sb(i.placement, a);
    return { part: c, name: l, color: u, placement: f, solid: i.solid };
  });
  return r.some((i) => i.placement !== void 0) ? ib(e, r, o) : W("toStep", () => e.scope(() => {
    const i = r.map(({ part: c, name: l, color: u }) => {
      let f = l === void 0 ? c : c.named(l);
      return u !== void 0 && (f = f.colored([u[0], u[1], u[2]])), f;
    }), a = o ?? (r.length === 1 ? r[0].name : void 0);
    return e.toStep(i, a === void 0 ? {} : { name: a });
  }));
}
function lb({ sm: e, solid: t }) {
  return {
    tessellate: (n, o = {}) => {
      const { tolerance: s, angle: r } = fc(o);
      return W("mesh", () => e.scope(() => {
        const i = me(n).mesh(s, r), a = Float64Array.from(i.vertices), c = Uint32Array.from(i.triangles);
        return { positions: a, normals: ch(a, c), indices: c };
      }));
    },
    exportStl: (n, o = {}) => {
      const { tolerance: s, angle: r } = fc(o);
      return W("toStl", () => e.toStl(me(n), { tolerance: s, angle: r }));
    },
    exportStep: (n, o = {}) => cb(e, n, o),
    importStep: (n) => ((typeof n != "string" || !n.length) && V("STEP input must be non-empty text."), W("fromStep", () => {
      const o = e.fromStep(n);
      if (Array.isArray(o) && o.length && o.every((s) => s instanceof e.Part)) {
        const s = o;
        return t("fromStep", s.length === 1 ? s[0] : e.fuse(s[0], ...s.slice(1)));
      }
      return t("fromStep", o);
    })),
    importStepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? Cf;
      return (!Number.isInteger(s) || s < 1) && V("maxBodies must be a positive whole number."), Qg(e, n, s);
    },
    importBrepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? Cf;
      return (!Number.isInteger(s) || s < 1) && V("maxBodies must be a positive whole number."), ob(e, n, s);
    }
  };
}
async function fb(e = {}) {
  const t = await Lg(e);
  e.guardSeconds !== void 0 && (e.guardSeconds >= 0 || V("guardSeconds must be 0 or more."), t.setGuardSeconds(e.guardSeconds)), t.setWarningHandler(cl);
  const n = R1(t);
  return {
    name: "@classcad/smlibwasm",
    version: t.version,
    licence: Fg,
    profile: V0(t),
    ...Bg(n),
    ...Xg(n),
    ...Hg(n),
    ...Kg(n),
    sheet: Eg(n, fc),
    sheetMetal: _g(n),
    ...qg(n),
    ...lb(n),
    memory: () => {
      const o = t.memoryUsage();
      return { used: o.used, heap: o.heap, handles: o.handles };
    },
    scope: (o) => t.scope(o),
    setGuardSeconds: (o) => (Number(o) >= 0 || V("The guard must be 0 or more seconds."), t.setGuardSeconds(o)),
    guardSeconds: () => t.GUARD_SECONDS,
    ...lc !== void 0 ? { maxMemoryBytes: lc } : {}
  };
}
const zh = "@crispcad/exact-kernel", Lh = "0.1.25", Bh = "smlib", Uh = Object.freeze({ id: Bh, package: zh, version: Lh }), ub = 1e-6, jh = (e, t) => e ? t && t.d < e.d - ub ? t : e : t, hb = (e, t) => e && { d: e.d, id: t + e.id, ...e.corner ? { corner: t + e.corner } : {} };
function ll(e, t, n) {
  const o = n[0] - t[0], s = n[1] - t[1], r = o * o + s * s, i = r ? ((e[0] - t[0]) * o + (e[1] - t[1]) * s) / r : 0, a = Math.max(0, Math.min(1, i));
  return { d: Math.hypot(e[0] - t[0] - a * o, e[1] - t[1] - a * s), corner: a !== i || a === 0 || a === 1 };
}
function Gh(e, t, n, o) {
  const [s, r] = t, i = n[0] - s, a = n[1] - r, c = o[0] - s, l = o[1] - r, u = 2 * (i * l - a * c);
  if (Math.abs(u) < 1e-12)
    return ll(e, t, o);
  const f = s + (l * (i * i + a * a) - a * (c * c + l * l)) / u, h = r + (i * (c * c + l * l) - c * (i * i + a * a)) / u, d = Math.hypot(s - f, r - h), m = (y) => Math.atan2(y[1] - h, y[0] - f), p = (y) => (y % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), b = m(t), g = p(m(n) - b) < p(m(o) - b), M = (y) => p(g ? m(y) - b : b - m(y));
  return M(e) <= M(o) ? { d: Math.abs(Math.hypot(e[0] - f, e[1] - h) - d), corner: !1 } : { d: Math.min(Math.hypot(e[0] - t[0], e[1] - t[1]), Math.hypot(e[0] - o[0], e[1] - o[1])), corner: !0 };
}
const vo = (e, t = "", n) => (o) => {
  let s;
  const r = e.length;
  for (let i = 0; i < r; i++) {
    const a = e[i], c = e[(i + 1) % r], l = n?.[i] ?? 0, { d: u, corner: f } = l ? Gh(o, a, kr(e[i], e[(i + 1) % r], l), c) : ll(o, a, c), h = Math.hypot(o[0] - a[0], o[1] - a[1]) <= Math.hypot(o[0] - c[0], o[1] - c[1]) ? i : (i + 1) % r;
    s = jh(s, { d: u, id: `${t}${i}.${r}`, ...f ? { corner: `${t}${h}.${r}` } : {} });
  }
  return s;
}, mi = (e, t, n) => (o) => ({ d: Math.abs(Math.hypot(o[0] - e, o[1] - t) - n), id: "c" }), cr = (e) => (t, n) => e.reduce((o, { source: s, prefix: r }) => jh(o, hb(s(t, n), r)), void 0);
function Ts(e, t) {
  const n = e.profile, o = t;
  switch (n.kind) {
    case "rectangle": {
      const s = o(n.width) / 2, r = o(n.depth) / 2;
      return vo([[-s, -r], [s, -r], [s, r], [-s, r]], "s");
    }
    case "circle":
      return mi(n.center?.[0] ?? 0, n.center?.[1] ?? 0, o(n.radius));
    case "outline":
      return vo(n.points, "s", n.bulges);
    case "region":
      return cr(n.loops.map((s, r) => ({ prefix: `l${r}.${n.loops.length}.`, source: s.kind === "circle" ? mi(o(s.center[0]), o(s.center[1]), o(s.radius)) : vo(s.points, "s", s.bulges) })));
    // A side is named after the curve that made it: what else is drawn does not rename it.
    case "drawing":
      return cr(n.curves.filter((s) => !s.construction).map((s) => ({ prefix: `k${s.id}.`, source: s.kind === "circle" ? mi(n.points[s.center][0], n.points[s.center][1], s.radius) : db(n.points[s.from], n.points[s.to], s.kind === "arc" ? s.bulge : 0) })));
    default:
      return () => {
      };
  }
}
const db = (e, t, n) => (o) => ({ d: (n ? Gh(o, e, kr([e[0], e[1]], [t[0], t[1]], n), t) : ll(o, e, t)).d, id: "s" }), Vh = (e) => vo(e, "s"), mb = (e, t) => (n, o) => e([n[0] - t, n[1]], o && [[o[0][0] - t, o[0][1]], [o[1][0] - t, o[1][1]]]);
function qo(e, t) {
  const n = (o, s, r) => {
    const i = qo(o, t);
    return (a, c) => {
      const l = i(s(a), c && [s(c[0]), s(c[1])]);
      return l && { ...l, d: l.d * r };
    };
  };
  switch (e.kind) {
    case "polygon":
      return e.arcs ? vo(e.arcs.points, "s", e.arcs.bulges) : e.contours.length === 1 ? vo(e.contours[0], "s") : cr(e.contours.map((o, s) => ({ prefix: "", source: vo(o, `s${s}.`) })));
    case "circle":
      return mi(0, 0, e.radius);
    case "rectangle": {
      const [o, s] = e.size, r = e.center ? -o / 2 : 0, i = e.center ? -s / 2 : 0;
      return vo([[r, i], [r + o, i], [r + o, i + s], [r, i + s]], "s");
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
      return cr(e.profiles.map((o, s) => ({ prefix: `p${s}.`, source: qo(o, t) })));
    case "offset": {
      const o = qo(e.profile, t), s = Math.abs(e.distance);
      return (r) => {
        const i = o(r);
        return i && { d: Math.abs(i.d - s), id: i.corner ? `v.${i.corner}` : `o.${i.id}` };
      };
    }
    case "hull": {
      const o = cr(e.profiles.map((s, r) => ({ prefix: `p${r}.`, source: qo(s, t) })));
      return (s, r) => {
        const i = o(s);
        if (i && i.d < 1e-5 || !r)
          return i;
        const a = t(e), [c, l] = r, u = a && [(a.min[0] + a.max[0]) / 2, (a.min[1] + a.max[1]) / 2], f = r.map((h) => {
          const d = o(h);
          return d?.corner ?? d?.id ?? "";
        });
        return u && (l[0] - c[0]) * (u[1] - c[1]) - (l[1] - c[1]) * (u[0] - c[0]) < 0 && f.reverse(), { d: 0, id: `h${Us(f.join("+")).slice(0, 8)}` };
      };
    }
    default:
      return () => {
      };
  }
}
const Yo = (e, t) => e.localeCompare(t, "en", { numeric: !0 }), Di = (e) => e.length === 2 ? e[0].map((t, n) => (t + e[1][n]) / 2) : e[Math.floor(e.length / 2)], gs = (e) => Math.round(e * 1e5) / 1e5 + 0;
function Hn(e, t, n, o, s = "") {
  const r = n.faces.map(o), i = ia(n), a = n.faces.map((c, l) => l).filter((c) => !r[c]).sort((c, l) => uc(i[c], i[l]) || n.faces[c].area - n.faces[l].area);
  return a.forEach((c, l) => {
    r[c] = `w${l}.${a.length}`;
  }), e.nameFaces(t, r.map((c) => s + c));
}
const uc = (e, t) => gs(e[0]) - gs(t[0]) || gs(e[1]) - gs(t[1]) || gs(e[2]) - gs(t[2]);
function ia(e) {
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
function Io(e, t, n, o = "") {
  const s = e.topology(t), r = s.edges.reduce((c, l) => l.points.reduce((u, f) => Math.max(u, Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2])), c), 1), i = (c) => Math.abs(c[2]) < 1e-7 * r, a = s.faces.map(() => []);
  for (const c of s.edges) {
    if (!c.points.every(i))
      continue;
    const l = Di(c.points), u = c.points[0], f = c.points.at(-1), h = n([l[0], l[1]], [[u[0], u[1]], [f[0], f[1]]]);
    if (h && h.d < 1e-4 * r)
      for (const d of c.faces)
        a[d].push(h.id);
  }
  return Hn(e, t, s, (c) => c.surface === "plane" && Math.abs(c.normal[2]) > 1 - 1e-9 ? i(c.point) ? "b" : "t" : [...new Set(a[c.index])].sort(Yo)[0], o);
}
function pb(e, t, n, o, s = "") {
  const r = e.topology(t), i = r.edges.reduce((l, u) => u.points.reduce((f, h) => {
    const d = n(h);
    return Math.max(f, Math.abs(d[0]), Math.abs(d[1]));
  }, l), 1), a = r.faces.map(() => []);
  for (const l of r.edges) {
    const u = o(n(Di(l.points))), f = n(l.points[0]), h = n(l.points.at(-1));
    if (!(!l.closed && Math.hypot(f[0] - h[0], f[1] - h[1]) < 1e-6 * i))
      for (const m of l.faces)
        a[m].push(u && u.d < 2e-4 * i ? u.id : "");
  }
  const c = r.faces.map((l) => {
    const u = o(n(l.point));
    return u && u.d < 2e-4 * i ? u.id : void 0;
  });
  return Hn(e, t, r, (l) => c[l.index] && a[l.index].every(Boolean) ? [...new Set(a[l.index])].sort(Yo)[0] : void 0, s);
}
function hc(e, t, n, o, s = "") {
  const r = e.topology(t), i = o ? -1 : 1;
  return Hn(e, t, r, (a) => {
    const [c, l, u] = a.point;
    return a.surface === "plane" && Math.abs(a.normal[2]) < 1e-9 && Math.abs(c * a.normal[0] + l * a.normal[1]) < 1e-6 * Math.max(1, Math.hypot(c, l)) ? Math.abs(l) < 1e-6 * Math.max(1, Math.abs(c)) && c * i > 0 ? "b" : "t" : n([i * Math.hypot(c, l), u])?.id;
  }, s);
}
const Xh = (e, t, n = "") => {
  const { faces: o } = e.topology(t);
  return e.nameFaces(t, o.map((s) => `${n}${s.index}.${o.length}`));
}, dc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], as = (e, t) => e.map((n, o) => n - t[o]), Xt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function gb(e, t, n, o, s = "") {
  const r = e.topology(t), i = n.reduce((f, h) => Math.max(f, ...h.map(Math.abs)), 1), a = 1e-6 * i, c = o.map((f) => {
    let h = [0, 0, 0];
    for (let m = 0; m < f.length; m++) {
      const p = n[f[m]], b = n[f[(m + 1) % f.length]], g = dc(p, b);
      h = h.map((M, y) => M + g[y]);
    }
    const d = Math.hypot(...h) || 1;
    return { normal: h.map((m) => m / d), offset: Xt(h.map((m) => m / d), n[f[0]]) };
  }), l = o.map((f, h) => h), u = (f) => l[f] === f ? f : l[f] = u(l[f]);
  if (r.faces.length !== o.length) {
    const f = /* @__PURE__ */ new Map();
    o.forEach((h, d) => h.forEach((m, p) => {
      const b = h[(p + 1) % h.length], g = m < b ? `${m},${b}` : `${b},${m}`, M = f.get(g);
      if (M === void 0)
        f.set(g, d);
      else if (Xt(c[d].normal, c[M].normal) > 1 - 1e-9 && Math.abs(c[d].offset - c[M].offset) < a) {
        const [y, w] = [u(d), u(M)].sort((v, $) => v - $);
        l[w] = y;
      }
    }));
  }
  return Hn(e, t, r, (f) => {
    let h = -1, d = 1 / 0;
    return o.forEach((m, p) => {
      const { normal: b, offset: g } = c[p];
      if (Xt(b, f.normal) < 1 - 1e-6 || Math.abs(Xt(b, f.point) - g) > a)
        return;
      let M = 0;
      for (let y = 0; y < m.length; y++) {
        const w = n[m[y]], v = n[m[(y + 1) % m.length]], $ = as(v, w);
        M = Math.max(M, -Xt(dc($, as(f.point, w)), b) / (Math.hypot(...$) || 1));
      }
      M < d - a && (d = M, h = p);
    }), h < 0 ? void 0 : `p${u(h)}.${o.length}`;
  }, s);
}
function bb(e, t, n, o = "") {
  const s = n.reduce((r, i) => Math.max(r, ...i.map(Math.abs)), 1);
  return Hn(e, t, e.topology(t), (r) => {
    const i = n.flatMap((a, c) => Math.abs(Xt(as(a, r.point), r.normal)) < 1e-6 * s ? [c] : []);
    return i.length > 2 ? `h${Us(i.join()).slice(0, 8)}` : void 0;
  }, o);
}
function Df(e, t, n, o = "") {
  const s = e.topology(t), r = n.flat().reduce((l, u) => Math.max(l, ...u.map(Math.abs)), 1), i = (l, u) => Math.hypot(l[0] - u[0], l[1] - u[1], l[2] - u[2]) < 1e-5 * r, a = s.faces.map(() => []);
  for (const l of s.edges) {
    const u = l.points[0], f = l.points.at(-1);
    n.forEach((h, d) => h.forEach((m, p) => {
      const b = h[0][2], g = (w) => [w[0], w[1], b], M = g(m), y = g(h[(p + 1) % h.length]);
      if (i(u, M) && i(f, y) || i(u, y) && i(f, M))
        for (const w of l.faces)
          a[w].push(`l${d}.${p}.${h.length}`);
    }));
  }
  const c = n[0][0][2];
  return Hn(e, t, s, (l) => {
    const u = l.point[2];
    return l.surface === "plane" && Math.abs(l.normal[2]) > 1 - 1e-9 ? Math.abs(u - c) < 1e-5 * r ? "b" : "t" : [...new Set(a[l.index])].sort(Yo)[0];
  }, o);
}
function yb(e, t, n, o = "", s) {
  var u;
  const r = e.topology(t), i = r.edges.reduce((f, h) => h.points.reduce((d, m) => Math.max(d, ...m.map(Math.abs)), f), 1), a = r.faces.map(() => []), c = ({ origin: f, u: h, v: d, n: m }, p) => {
    const b = as(p, f);
    return [Xt(b, h), Xt(b, d), Xt(b, m)];
  };
  n.forEach(({ frame: f, source: h }, d) => {
    for (const m of r.edges) {
      const p = m.points.map((w) => c(f, w));
      if (!p.every((w) => Math.abs(w[2]) < 1e-6 * i))
        continue;
      const b = Di(p), g = p[0], M = p.at(-1), y = h([b[0], b[1]], [[g[0], g[1]], [M[0], M[1]]]);
      if (y && y.d < 1e-4 * i)
        for (const w of m.faces)
          a[w].push(d ? `r${d}.${y.id}` : y.id);
    }
  });
  const l = (f, h) => f.surface === "plane" && Math.abs(Xt(f.normal, n[h].frame.n)) > 1 - 1e-9 && Math.abs(c(n[h].frame, f.point)[2]) < 1e-6 * i;
  if (s === "smooth") {
    const { frame: f, source: h } = n[0], d = e.nameFaces(t, r.faces.map((b, g) => `f${g}`)), m = r.faces.map(() => {
    }), p = e.topology(e.splitByPlane(d, [...f.n], Xt(f.origin, f.n))[0]);
    for (const b of p.edges) {
      const g = b.points.map(($) => c(f, $));
      if (!g.every(($) => Math.abs($[2]) < 1e-5 * i))
        continue;
      const M = Di(g), y = g[0], w = g.at(-1), v = h([M[0], M[1]], [[y[0], y[1]], [w[0], w[1]]]);
      if (v && v.d < 1e-4 * i)
        for (const $ of b.faces) {
          const E = /^f(\d+)$/.exec(p.faces[$].name ?? "");
          E && (m[u = Number(E[1])] ?? (m[u] = v.id));
        }
    }
    return Hn(e, t, r, (b) => m[b.index], o);
  }
  if (s) {
    const f = n.length, h = ia(r), d = (p) => n[p % f].middle ?? n[p % f].frame.origin, m = n.map((p, b) => {
      const g = d(b), M = d(b + 1);
      return [0, 1, 2].map((y) => (g[y] + M[y]) / 2);
    });
    return Hn(e, t, r, (p) => {
      const b = m.map((y) => Math.hypot(...as(h[p.index], y))), g = b.indexOf(Math.min(...b));
      return a[p.index].filter((y) => g ? y.startsWith(`r${g}.`) : !/^r\d/.test(y)).sort(Yo)[0] ?? a[p.index].sort(Yo)[0];
    }, o);
  }
  return Hn(e, t, r, (f) => l(f, 0) ? "b" : l(f, n.length - 1) ? "t" : a[f.index].filter((h) => !/^r\d/.test(h)).sort(Yo)[0] ?? a[f.index].sort(Yo)[0], o);
}
function Mb(e, t, n = "") {
  const o = e.topology(t), { min: s, max: r } = e.bbox(t), i = ia(o);
  return Hn(e, t, o, (a) => "n" + [0, 1, 2].map((c) => {
    const l = (i[a.index][c] - (s[c] + r[c]) / 2) / ((r[c] - s[c]) / 2);
    return l > 0.2 ? "p" : l < -0.2 ? "m" : "o";
  }).join(""), n);
}
const fl = (e) => e.kind === "hull" ? [] : "shapes" in e ? e.shapes : "shape" in e ? [e.shape] : [];
function Hh(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), o = (s, r, i) => {
    const a = fl(s), c = `${r}>${Wm(s, !a.length) ?? s.kind}`;
    if (a.length)
      return a.forEach((f, h) => o(f, c, `${i}/${h}`));
    const l = Us(c).slice(0, 10), u = t.get(l);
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
function wb(e, t, n, o, s, r) {
  const i = e.topology(t), a = i.faces.filter((f) => !f.name);
  if (!a.length || a.length > 2e3)
    return t;
  const c = i.faces.map(() => null);
  if (s === "shell") {
    const f = e.topology(n).faces.filter((p) => co(p.name)), h = 1e-5 * Math.max(1, r), d = (p, b) => Math.abs(Xt(p, b)) / (Math.hypot(...p) * Math.hypot(...b) || 1) > 1 - 1e-9, m = (p, b) => {
      if (p.surface !== b.surface)
        return !1;
      if (p.surface === "plane")
        return Xt(p.normal, b.normal) < -1 + 1e-9 && Math.abs(Math.abs(Xt(as(b.point, p.point), p.normal)) - r) < h;
      if (!p.axis || !b.axis || p.radius === void 0 || b.radius === void 0 || Math.abs(Math.abs(p.radius - b.radius) - r) > h)
        return !1;
      const g = as(b.axis.origin, p.axis.origin);
      return p.surface === "cylinder" ? d(p.axis.direction, b.axis.direction) && Math.hypot(...dc(g, p.axis.direction)) < h * Math.hypot(...p.axis.direction) : (p.surface === "sphere" || p.surface === "torus" && d(p.axis.direction, b.axis.direction)) && Math.hypot(...g) < h;
    };
    for (const p of a) {
      const b = f.filter((g) => m(g, p));
      b.length === 1 && (c[p.index] = Wa(o, "along", [b[0].name]));
    }
  } else {
    const f = i.faces.map(() => /* @__PURE__ */ new Set());
    for (const h of i.edges)
      if (h.faces.length === 2) {
        const [d, m] = h.faces;
        for (const [p, b] of [[d, m], [m, d]]) {
          const g = i.faces[b].name;
          co(g) && f[p].add(g);
        }
      }
    for (const h of a)
      f[h.index].size > 1 && (c[h.index] = Wa(o, "between", [...f[h.index]]));
  }
  const l = /* @__PURE__ */ new Map();
  for (const f of c)
    f && l.set(f, (l.get(f) ?? 0) + 1);
  const u = c.map((f) => f && l.get(f) === 1 && f.length <= ju && co(f) ? f : null);
  return u.some(Boolean) ? e.nameFaces(t, u) : t;
}
function zi(e) {
  const t = ia(e), n = e.faces.map((a, c) => c).filter((a) => !e.faces[a].name).sort((a, c) => uc(t[a], t[c])), o = e.faces.map((a, c) => a.name ?? `w${n.indexOf(c)}.${n.length}`), s = /* @__PURE__ */ new Map();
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
    const c = a.map((u) => Us([...i[u]].sort().join("&")).slice(0, 8)), l = /* @__PURE__ */ new Map();
    a.forEach((u, f) => {
      const h = l.get(c[f]);
      h ? h.push(u) : l.set(c[f], [u]);
    });
    for (const [u, f] of l)
      f.length === 1 ? r[f[0]] += `~${u}` : [...f].sort((h, d) => uc(t[h], t[d]) || e.faces[h].area - e.faces[d].area).forEach((h, d) => {
        r[h] += `~${u}~w${d}.${f.length}`;
      });
  }
  return r;
}
function Kh(e) {
  return !["extrude", "profile-extrude", "union", "intersect", "hull", "repeat", "rib"].includes(e.kind) && fl(e).every(Kh);
}
const Kr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], zf = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function vb(e, t, n, o) {
  if (!(e instanceof U))
    return e;
  const { code: s, message: r } = e, i = (c) => new U(s, c, { cause: e }), a = /^Rail (\d+) does not touch the outline of section (\d+): it passes ([\d.e+-]+) mm/.exec(r);
  return a ? i(T`“${n[Number(a[1]) - 1]}” passes ${Number(a[3]).toPrecision(2)} mm from the outline of “${t[Number(a[2]) - 1]}”. A guide curve must touch every outline.`) : /runs through itself/.test(r) ? i(o ? T("The ring would run through itself. Put the sketches in order round it, or add one between.") : T("The loft would run through itself. Put the sketches in order from one end to the other, hold the direction less strongly, or move them further apart.")) : /same centre/.test(r) ? i(T("Two neighbouring sketches have the same centre. Move one of them, or give it an offset.")) : /more than three rails/.test(r) ? i(T("Sketches with holes take up to three guide curves.")) : e;
}
function xb(e, t, n, o) {
  return (s, r) => {
    const i = e.topology(o(s)).faces.filter((h) => h.name === r), a = Gu(t, s, r, Vu(i, () => Pr(t, r))), { m: c, d: l } = Ym(t, n, s), u = (h) => [0, 1, 2].map((d) => c[3 * d] * h[0] + c[3 * d + 1] * h[1] + c[3 * d + 2] * h[2]), f = (h) => {
      const d = Math.hypot(...h);
      return h.map((m) => m / d);
    };
    return { origin: u(a.origin).map((h, d) => h + l[d]), u: f(u(a.u)), v: f(u(a.v)), n: f(u(a.n)) };
  };
}
function $b(e, t, { origin: n, u: o, v: s }) {
  const { min: r, max: i } = e.profile.bounds(t), a = (r[0] + i[0]) / 2, c = (r[1] + i[1]) / 2;
  return n.map((l, u) => l + o[u] * a + s[u] * c);
}
function Eb(e, t, n, o, s, r) {
  const i = qm(n, t, xb(e, t, n.id, r)), { guides: a, start: c, end: l, straight: u, ring: f } = i, h = i.sections.map((y) => ({ sketch: y.sketch, frame: y.frame })), d = h.map(({ sketch: y }) => o(y)), m = (y) => y === void 0 ? void 0 : { direction: "normal", magnitude: y }, p = m(c), b = m(l);
  let g;
  try {
    g = e.loft(h.map(({ frame: y }, w) => ({ profile: d[w], at: y.origin, normal: y.n, xAxis: y.u })), { pairing: "closest", ...f ? { closed: !0 } : {}, ...u ? { ruled: !0 } : {}, ...a.length ? { rails: a.map((y) => y.path) } : {}, ...p ? { startTangent: p } : {}, ...b ? { endTangent: b } : {} });
  } catch (y) {
    throw vb(y, h.map((w) => w.sketch.name), a.map((w) => w.sketch.name), f);
  }
  const M = e.topology(g).faces;
  if (f && M.some((y) => y.surface === "plane" && h.some(({ frame: { origin: w, n: v } }, $) => Math.abs(Kr(y.normal, v)) > 1 - 1e-9 && Math.abs(Kr(zf(y.point, w), v)) < 1e-9 && e.profile.area(d[$]) <= y.area * (1 + 1e-6))))
    throw new U("kernel-failure", T("The loft did not close into a ring. It was not used."));
  if (!f)
    for (const y of [0, h.length - 1]) {
      const { frame: { origin: w, n: v }, sketch: $ } = h[y], E = e.profile.area(d[y]), x = Math.sqrt(E), A = M.filter((S) => S.surface === "plane" && Math.abs(Kr(S.normal, v)) > 1 - 1e-9 && Math.abs(Kr(zf(S.point, w), v)) < 1e-6 * Math.max(1, x));
      if (Math.abs(A.reduce((S, I) => S + I.area, 0) - E) > 1e-5 * E)
        throw new U("kernel-failure", T`The loft does not end in the outline of “${$.name}”. It was not used.`);
    }
  return s ? yb(e, g, h.map(({ sketch: y, frame: w }, v) => ({ frame: w, source: s(y), middle: $b(e, d[v], w) })), "", f && (u ? "straight" : "smooth")) : g;
}
function Wh(e, t, n, o) {
  return e.scope(() => {
    const s = e.bbox(t), r = (g) => new U("invalid-input", g);
    let i;
    try {
      i = Zm(n, s);
    } catch (g) {
      throw r(g instanceof Error ? g.message : String(g));
    }
    const a = (g) => {
      const M = o(g);
      if (!M)
        throw r(Br.empty());
      return M;
    }, c = a(i.tool), l = i.probes.map(a), u = e.volume(t);
    let f;
    try {
      f = e.components(e.subtract(c, t));
    } catch (g) {
      throw g instanceof Error && /empty|nothing/i.test(g.message) ? r(Br.empty()) : g;
    }
    const h = (g, M) => {
      const y = e.bbox(g), w = e.bbox(M);
      if ([0, 1, 2].some((v) => y.max[v] < w.min[v] || w.max[v] < y.min[v]))
        return !1;
      try {
        return e.volume(e.intersect(g, M)) > e.volume(M) * 1e-3;
      } catch (v) {
        if (v instanceof Error && /empty|nothing/i.test(v.message))
          return !1;
        throw v;
      }
    }, d = f.filter((g) => l.some((M) => h(g, M)));
    if (!d.length)
      throw r(Br.empty());
    if (d.some((g) => Jm(e.bbox(g), s)))
      throw r(Br.open());
    const m = e.union(t, ...d), p = d.reduce((g, M) => g + e.volume(M), u), b = e.volume(m);
    if (!e.isValid(m) || e.solidCount(m) > e.solidCount(t) || Math.abs(b - p) > 1e-6 * p)
      throw new U("kernel-failure", `The rib did not join the body (volume ${b}, expected ${p}).`);
    return m;
  });
}
const In = 5, Sb = 16, Ab = (e, t) => [e * Math.cos(t), e * Math.sin(t)];
function qh(e, t) {
  const n = Math.max(2, Math.ceil(e * Sb - 1e-9)), o = n + In - 1, s = [...Array(In + 1).fill(0), ...Array.from({ length: n - 1 }, (c, l) => (l + 1) / n), ...Array(In + 1).fill(1)], r = Array.from({ length: o + 1 }, (c, l) => s.slice(l + 1, l + 1 + In).reduce((u, f) => u + f, 0) / In), i = r.map((c) => {
    let l = In;
    for (; l < o && c >= s[l + 1]; )
      l++;
    const u = [1];
    for (let f = 1; f <= In; f++) {
      let h = 0;
      for (let d = 0; d < f; d++) {
        const m = s[l + d + 1] - c, p = c - s[l + 1 - f + d], b = u[d] / (m + p);
        u[d] = h + m * b, h = p * b;
      }
      u[f] = h;
    }
    return new Map(u.map((f, h) => [l - In + h, f]));
  }), a = r.map((c) => t.map((l) => l(c)));
  for (let c = 0; c <= o; c++) {
    const l = i[c], u = l.get(c);
    for (let f = c + 1; f <= Math.min(o, c + In); f++) {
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
function Yh(e, t, n, o) {
  const s = Math.max(1, Math.ceil(Math.abs(o - n) / (Math.PI / 2) - 1e-9)), r = (o - n) / s / 2, i = Math.cos(r), a = (f, h) => {
    const d = Ab(f, h);
    return [e[0] + d[0], e[1] + d[1]];
  }, c = [a(t, n)], l = [1], u = [0, 0, 0];
  for (let f = 0; f < s; f++) {
    const h = n + r * (2 * f + 1);
    c.push(a(t / i, h), a(t, h + r)), l.push(i, 1), u.push(f + 1, f + 1);
  }
  return u.push(s), { degree: 2, knots: u, points: c, weights: l };
}
function Tb(e, t, n, o) {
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
function Zh(e, t, n, o) {
  const s = e.sheet.stitch(t, { tolerance: 1e-5 * Math.max(1, n) });
  if (s.kind !== "solid")
    throw new U("kernel-failure", "The faces of the helical body did not close to a solid.");
  const { solid: r } = s, i = e.volume(r);
  if (!e.isValid(r) || !(i > 0) || o !== void 0 && !(Math.abs(i / o - 1) <= 2e-5))
    throw r.dispose(), new U("kernel-failure", `The helical body came out wrong (volume ${i}${o === void 0 ? "" : `, expected ${o}`}).`);
  return r;
}
function Jh(e, t) {
  const n = e.extrude(t, 1), o = e.topology(n).faces.find((s) => s.surface === "plane" && s.normal[2] < -0.999);
  if (!o)
    throw new U("kernel-failure", "The end face of the helical body could not be made.");
  return e.sheet.facesOf(n, [o.index]);
}
const Qh = (e) => e * 180 / Math.PI, Qs = 2;
function Ib(e, t) {
  return e.scope(() => {
    const { crestRadius: n, rootRadius: o, crest: s, root: r, pitch: i, from: a, to: c, left: l } = t, u = l ? -1 : 1, f = 2 * Math.PI / i, h = s / 2, d = (i - r) / 2, m = e.translate(e.box([4 * n, 4 * n, c - a]), [0, 0, (a + c) / 2]), p = [[n, -h, n, h], [n, h, o, d], [o, d, o, d + r], [o, -d, n, -h]], b = i / Qs, g = (P) => (P % b + b) % b, M = [a, c].flatMap((P) => [h, -h, d, -d].map((C) => g(P + C))).sort((P, C) => P - C);
    let y = 0, w = -1;
    M.forEach((P, C) => {
      const _ = C + 1 < M.length ? M[C + 1] : M[0] + b;
      _ - P > w && (w = _ - P, y = g((P + _) / 2));
    });
    const v = u * 2 * Math.PI / Qs, { knots: $, values: [E, x, A] } = qh(1 / Qs, [(P) => Math.cos(v * P), (P) => Math.sin(v * P), (P) => b * P]), S = [];
    for (const [P, C, _, k] of p) {
      const N = Math.min(C, k), O = Math.max(C, k);
      for (let F = Math.floor((a - O - y) / b) - 1; y + F * b + N < c; F++) {
        const D = y + F * b;
        if (D + b + O <= a)
          continue;
        const z = u * D * f, R = Math.cos(z), L = Math.sin(z), B = e.sheet.nurbs({ degrees: [1, In], knots: [[0, 0, 1, 1], $], points: [[P, C], [_, k]].map(([j, X]) => E.map((H, Z) => [j * (R * H - L * x[Z]), j * (L * H + R * x[Z]), D + X + A[Z]])) });
        S.push(D + N > a && D + b + O < c ? B : e.sheet.trim(B, m, "inside"));
      }
    }
    const I = (P) => {
      const C = [];
      for (const [k, N, O, F] of p) {
        const D = [N, ...Array.from({ length: Qs + 2 }, (z, R) => P - (y + b * (Math.ceil((P - N - y) / b) - R))).filter((z) => z > N && z < F), F];
        for (let z = 0; z + 1 < D.length; z++) {
          const [R, L] = [D[z], D[z + 1]], B = (j) => k + (O - k) * (j - N) / (F - N);
          C.push(k === O ? Yh([0, 0], k, R * f, L * f) : Tb(B(R), R * f, B(L), L * f));
        }
      }
      C.forEach((k, N) => {
        C[(N + 1) % C.length].points[0] = k.points[k.points.length - 1];
      });
      const _ = Jh(e, e.profile.path(C[0].points[0], C.map((k) => ({ kind: "nurbs", ...k }))));
      return e.sheet.translate(e.sheet.rotate(u > 0 ? e.sheet.mirror(_, [0, 1, 0]) : _, [0, 0, 1], Qh(u * P * f)), [0, 0, P]);
    };
    return Zh(e, [...S, I(a), I(c)], n, ep(t));
  });
}
function kb(e, t) {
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
      throw new U("unsupported", "A coil can be wound exactly from profiles of straight lines and circular arcs only.");
    const c = [s.center[0], s.center[1]], l = (d) => Math.atan2(d[1] - c[1], d[0] - c[0]);
    let u = 0;
    for (let d = 1; d < r.length; d++) {
      let m = l(r[d]) - l(r[d - 1]);
      m > Math.PI && (m -= 2 * Math.PI), m < -Math.PI && (m += 2 * Math.PI), u += m;
    }
    s.closed && (u = Math.sign(u || 1) * 2 * Math.PI);
    const f = Math.max(1, Math.ceil(Math.abs(u) / Math.PI - 1e-9)), h = l(i);
    for (let d = 0; d < f; d++) {
      const m = Yh(c, s.radius, h + u * d / f, h + u * (d + 1) / f);
      s.closed || (d || (m.points[0] = i), d === f - 1 && (m.points[m.points.length - 1] = a)), o.push(m);
    }
  }
  return o;
}
function Li(e, t, n) {
  const o = e.profile.bounds(t);
  return Qm(n, o.min, o.max), e.scope(() => {
    const { turns: s, pitch: r } = n, i = n.left ? -1 : 1, a = (m) => i * 2 * Math.PI * s * m, c = (m) => tp(n, m), l = (m) => Xu(n, c(m)), u = kb(e, t), f = Math.max(1, Math.ceil(s * Qs - 1e-9)), h = [];
    for (let m = 0; m < f; m++) {
      const p = (E) => (m + E) / f, { knots: b, values: [g, M, y, w, v, $] } = qh(s / f, [(E) => Math.sin(a(p(E))), (E) => c(p(E)) * Math.cos(a(p(E))), (E) => c(p(E)) * Math.sin(a(p(E))), (E) => l(p(E)), (E) => r * s * p(E), (E) => Math.cos(a(p(E)))]);
      for (const E of u)
        h.push(e.sheet.nurbs({ degrees: [E.degree, In], knots: [E.knots, b], points: E.points.map(([x, A]) => $.map((S, I) => [M[I] + x * S, y[I] + x * g[I], v[I] + A * w[I]])), weights: E.weights ? E.weights.map((x) => $.map(() => x)) : null }));
    }
    const d = (m) => {
      const p = e.sheet.rotate(Jh(e, e.profile.translate(l(m) === 1 ? t : e.profile.scale(t, [1, l(m)]), [c(m), 0])), [1, 0, 0], 90);
      return e.sheet.translate(e.sheet.rotate(p, [0, 0, 1], Qh(a(m))), [0, 0, r * s * m]);
    };
    return Zh(e, [...h, d(0), d(1)], Math.max(n.radius, n.endRadius));
  });
}
function Pb(e, t, n) {
  const o = (s) => t[s % t.length];
  return e.profile.path(o(n[0].from), n.map(({ from: s, sides: r, arc: i, spline: a, starts: c, ends: l }) => {
    const u = o(s + r);
    return i ? { kind: "arc", via: o(s + (r >> 1)), to: u } : a ? { kind: "spline", through: Array.from({ length: r }, (f, h) => o(s + h + 1)), ...c ? { startTangent: c } : {}, ...l ? { endTangent: l } : {} } : { kind: "line", to: u };
  }));
}
function ul(e, t) {
  const n = (i, [a, c]) => "circle" in i ? Math.hypot(a - i.circle.at[0], c - i.circle.at[1]) < i.circle.radius : i.points.reduce((l, [u, f], h) => {
    const [d, m] = i.points[(h + 1) % i.points.length];
    return f > c != m > c && a < (d - u) * (c - f) / (m - f) + u ? !l : l;
  }, !1), o = (i) => "circle" in i ? [i.circle.at[0] + i.circle.radius, i.circle.at[1]] : i.points[0], s = t.map((i) => ({ loop: i, depth: t.filter((a) => a !== i && n(a, o(i))).length })).sort((i, a) => i.depth - a.depth);
  let r;
  for (const { loop: i, depth: a } of s) {
    const c = "circle" in i ? e.profile.translate(e.profile.circle(i.circle.radius), i.circle.at) : i.curves ? Pb(e, i.points, i.curves) : e.profile.polygon([i.points]);
    r = r ? a % 2 ? e.profile.subtract(r, c) : e.profile.union(r, c) : c;
  }
  return r;
}
const mc = (e, t, n) => n === 2 ? t : e.rotate(t, [1, 1, 1], n === 0 ? 120 : 240);
function Nb(e, t, n) {
  const { radius: o, pitch: s, turns: r, left: i } = t, a = i ? -1 : 1, c = s / (2 * Math.PI), l = { radius: o, endRadius: o, pitch: s, turns: r, left: i, segments: 48 }, u = e.profile.circle(n), f = (1.5 * n * c / o + 0.05 * n) / (o - n), h = (f * (o + n)) ** 2 / (2 * o), d = Math.min(1.2 * n, s * o / Math.hypot(o, c) / 2);
  if (!(d > 1.02 * n + h))
    return Li(e, u, l);
  const m = e.translate(e.rotate(Li(e, u, { ...l, turns: r + f / Math.PI }), [0, 0, 1], -a * f * 180 / Math.PI), [0, 0, -f * c]), p = 2 * f * (o + n) + n / 2, b = (g) => e.translate(e.rotate(e.translate(e.box([2 * d, p, 2 * d]), [0, g * p / 2, 0]), [1, 0, 0], Math.atan2(c, a * o) * 180 / Math.PI), [o, 0, 0]);
  return e.subtract(m, b(-1), e.translate(e.rotate(b(1), [0, 0, 1], a * r * 360), [0, 0, r * s]));
}
function ed(e, t) {
  const { radius: n, pitch: o, turns: s, left: r, start: i, base: a, section: c } = t, l = (d) => {
    const m = i ? e.rotate(d, [0, 0, 1], i * 180 / Math.PI) : d;
    return a ? e.translate(m, [0, 0, a]) : m;
  }, u = () => ul(e, "loops" in c ? c.loops.map((d) => sp(d, 1e-5 * Math.max(1, n))) : []);
  if (!o)
    return l(e.revolve("wire" in c ? e.profile.translate(e.profile.circle(c.wire), [n, 0]) : u(), s * 360));
  if ("wire" in c)
    return l(Nb(e, t, c.wire));
  const f = { radius: n, endRadius: n, pitch: o, turns: s, left: r }, h = e.profile.polygon(c.loops.map((d) => d.map(([m, p]) => [m - n, p / Xu(f, n)])));
  return l(Li(e, h, f));
}
function _b(e) {
  const t = e.flatMap((n, o) => {
    if ("circle" in n)
      return [{ id: `c${o}`, far: ([a, c]) => Math.abs(Math.hypot(a - n.circle.at[0], c - n.circle.at[1]) - n.circle.radius) }];
    const { points: s } = n, r = s.length, i = n.curves ?? s.map((a, c) => ({ from: c, sides: 1 }));
    return i.map(({ from: a, sides: c }, l) => ({ id: `s${o}.${l}.${i.length}`, far: ([u, f]) => {
      let h = 1 / 0;
      for (let d = a; d < a + c; d++) {
        const [m, p] = s[d % r], [b, g] = s[(d + 1) % r], M = b - m, y = g - p, w = Math.max(0, Math.min(1, ((u - m) * M + (f - p) * y) / (M * M + y * y)));
        h = Math.min(h, Math.hypot(u - m - w * M, f - p - w * y));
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
function Cb(e, t, n) {
  const { radius: o, pitch: s, turns: r, left: i, start: a, base: c, section: l } = n, u = i ? -1 : 1, f = 2 * Math.PI, h = s ? Math.max(1, Math.ceil(r * 2 - 1e-9)) : 1, d = "loops" in l ? l.loops.flatMap((m, p) => m.map((b, g) => ({ id: `s${p}.${g}.${m.length}`, a: b, b: m[(g + 1) % m.length] }))) : [];
  return e.nameFaces(t, e.topology(t).faces.map(({ surface: m, point: [p, b, g], normal: M }) => {
    const y = Math.hypot(p, b), w = (M[1] * p - M[0] * b) / y * u;
    if (m === "plane" && Math.abs(w) > 0.5)
      return w > 0 ? "t" : "b";
    const v = (u * (Math.atan2(b, p) - a) / f % 1 + 1) % 1;
    let $ = { d: 1 / 0, turn: 0, id: "c" };
    for (let E = -1; E <= (s ? r + 1 : 0); E++) {
      const x = g - c - s * (v + E);
      if ("wire" in l) {
        const A = Math.abs(Math.hypot(y - o, x) - l.wire);
        A < $.d && ($ = { d: A, turn: E, id: "c" });
      }
      for (const { id: A, a: S, b: I } of d) {
        const P = I[0] - S[0], C = I[1] - S[1], _ = Math.max(0, Math.min(1, ((y - S[0]) * P + (x - S[1]) * C) / (P * P + C * C))), k = Math.hypot(y - S[0] - _ * P, x - S[1] - _ * C);
        k < $.d && ($ = { d: k, turn: E, id: A });
      }
    }
    return `l${Math.max(0, Math.min(h - 1, Math.floor((v + $.turn) / r * h)))}.${$.id}`;
  }));
}
function Ob({ steps: e, section: t }) {
  const n = (o) => Math.sin(2 * Math.PI / o) / (2 * Math.PI / o);
  return 1 / n(e) / n("wire" in t ? t.sides : Math.max(16, ...t.loops.map((o) => o.length)));
}
function Fb(e, t, n) {
  const o = Yc(t, n);
  if (!(o?.kind !== "layers" && o?.kind !== "wound"))
    try {
      let s = 0;
      for (let c = 0; c < n.length; c += 3) {
        const [l, u, f] = [0, 1, 2].map((h) => [0, 1, 2].map((d) => t[3 * n[c + h] + d]));
        s += (l[0] * (u[1] * f[2] - u[2] * f[1]) + l[1] * (u[2] * f[0] - u[0] * f[2]) + l[2] * (u[0] * f[1] - u[1] * f[0])) / 6;
      }
      if (o.kind === "wound") {
        const c = ed(e, o), l = e.volume(c) / s;
        return l > 1 - 1e-3 && l < Ob(o) + 1e-3 ? Cb(e, c, o) : void 0;
      }
      let r = 0;
      const i = o.layers.map(({ from: c, to: l, loops: u }, f) => {
        for (const h of u)
          r += (l - c) * ("circle" in h ? (Math.PI - h.circle.sides / 2 * Math.sin(2 * Math.PI / h.circle.sides)) * h.circle.radius ** 2 : h.curves ? op(h.points, h.curves).area : 0);
        return e.translate(Io(e, e.extrude(ul(e, u), l - c), _b(u), o.layers.length > 1 ? `l${f}.` : ""), [0, 0, c]);
      }), a = i.length > 1 ? e.union(i[0], ...i.slice(1)) : i[0];
      return Math.abs(e.volume(a) - s) > r * 1.01 + 1e-6 * s ? void 0 : mc(e, a, o.axis);
    } catch (s) {
      if (s instanceof U)
        return;
      throw s;
    }
}
function Rb(e, t, n, o = !1) {
  let s;
  try {
    s = o ? { kind: "faces", ...Hu(t, n) } : np(t, n);
  } catch (r) {
    throw new U("unsupported", r instanceof Error ? r.message : String(r), { cause: r });
  }
  if (s.kind === "turned") {
    const r = e.revolve(e.profile.polygon(s.contours), 360);
    return mc(e, s.at.some((i) => i !== 0) ? e.translate(r, [s.at[0], s.at[1], 0]) : r, s.axis);
  }
  if (s.kind === "wound")
    return ed(e, s);
  if (s.kind === "layers") {
    const [r, ...i] = s.layers.map(({ from: a, to: c, loops: l }) => e.translate(e.extrude(ul(e, l), c - a), [0, 0, a]));
    return mc(e, i.length ? e.union(r, ...i) : r, s.axis);
  }
  return e.polyhedron(s.points, s.faces.map((r) => r.holes.length ? r : r.outer), { tolerance: 2e-5 });
}
const Db = 1e-4;
function zb(e) {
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
const Lb = (e) => e.transform.position.every((t) => !t) && e.transform.rotation.every((t) => !t) && e.transform.scale.every((t) => t === 1);
function td(e, t) {
  const n = e.nodes[t];
  if (n.kind !== "boolean" || n.operation !== "union" || n.useHoleRoles)
    return;
  const o = [], s = [], r = (i) => {
    const a = e.nodes[i], c = a.kind === "mesh" && !a.surface ? zb(a) : void 0;
    c ? o.push(c) : a.kind === "boolean" && a.operation === "union" && !a.useHoleRoles && Lb(a) ? a.inputs.forEach(r) : s.push(i);
  };
  return n.inputs.forEach(r), { boxes: o, others: s };
}
function nd(e, t) {
  const n = td(e, t)?.boxes;
  if (!n || n.length < 2)
    return;
  const o = 1e-5, s = 5e-4, r = (c) => n.some(({ lo: l, hi: u }) => c.every((f, h) => f > l[h] && f < u[h])), i = [];
  for (let c = 0; c < n.length; c++)
    for (let l = 0; l < c; l++) {
      const u = n[c], f = n[l], h = [0, 1, 2].map((w) => Math.abs(u.hi[w] - f.lo[w]) < o ? 1 : Math.abs(f.hi[w] - u.lo[w]) < o ? -1 : u.hi[w] > f.lo[w] && f.hi[w] > u.lo[w] ? 0 : NaN);
      if (h.some(Number.isNaN) || h.filter(Boolean).length !== 2)
        continue;
      const d = h.indexOf(0), [m, p] = [(d + 1) % 3, (d + 2) % 3], b = Math.max(u.lo[d], f.lo[d]), g = Math.min(u.hi[d], f.hi[d]);
      if (g - b < o || i.some((w) => w.axis === d && Math.abs(w.lo - u.lo[d]) < o && Math.abs(w.hi - u.hi[d]) < o))
        continue;
      const M = [0, 0, 0];
      if (M[m] = h[m] > 0 ? u.hi[m] : u.lo[m], M[p] = h[p] > 0 ? u.hi[p] : u.lo[p], [0.02, 0.5, 0.98].some((w) => [1, -1].every((v) => {
        const $ = [...M];
        return $[d] = b + (g - b) * w, $[m] += v * h[m] * s, $[p] -= v * h[p] * s, !r($);
      })))
        for (const w of [u, f])
          i.push({ axis: d, lo: w.lo[d], hi: w.hi[d] });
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
      return f[b] ? m + Math.sign(m - g) * Db : m;
    }) };
  }
  return { ...e, nodes: a };
}
function Lf(e, t) {
  let n = e;
  const o = /* @__PURE__ */ new Set(), s = (r) => {
    o.has(r) || !n.nodes[r] || (o.add(r), n = nd(n, r) ?? n, us(n.nodes[r]).forEach(s));
  };
  return s(t), n;
}
const Bb = 8, Ub = 2e6;
function jb(e, t = 1e-6) {
  const n = [0, 1, 2].map((M) => e.flatMap((y) => [y.lo[M], y.hi[M]]).sort((y, w) => y - w).reduce((y, w) => ((!y.length || w - y[y.length - 1] > t) && y.push(w), y), [])), o = n.map((M) => M.length - 1);
  if (o.some((M) => M < 1) || o[0] * o[1] * o[2] > Ub)
    return;
  const s = (M, y) => {
    const w = n[M];
    let v = 0, $ = w.length - 1;
    for (; v < $; ) {
      const E = v + $ + 1 >> 1;
      w[E] <= y + t / 2 ? v = E : $ = E - 1;
    }
    return v;
  }, r = new Uint32Array(o[0] * o[1] * o[2]), i = (M) => M.some((y, w) => y < 0 || y >= o[w]) ? 0 : r[(M[2] * o[1] + M[1]) * o[0] + M[0]];
  let a = 0;
  for (const [M, { lo: y, hi: w }] of e.entries()) {
    const v = [0, 1, 2].map((E) => s(E, y[E])), $ = [0, 1, 2].map((E) => s(E, w[E]));
    for (let E = v[2]; E < $[2]; E++)
      for (let x = v[1]; x < $[1]; x++)
        for (let A = v[0]; A < $[0]; A++) {
          const S = (E * o[1] + x) * o[0] + A;
          r[S] || (r[S] = M + 1, a += (n[0][A + 1] - n[0][A]) * (n[1][x + 1] - n[1][x]) * (n[2][E + 1] - n[2][E]));
        }
  }
  const c = [], l = /* @__PURE__ */ new Map(), u = [], f = /* @__PURE__ */ new Set(), h = (M) => (M[2] * (o[1] + 1) + M[1]) * (o[0] + 1) + M[0], d = (M) => {
    const y = M % (o[0] + 1), w = (M - y) / (o[0] + 1), v = w % (o[1] + 1);
    return [y, v, (w - v) / (o[1] + 1)];
  }, m = (M) => {
    const y = d(M);
    let w = l.get(M);
    return w === void 0 && (w = c.push([n[0][y[0]], n[1][y[1]], n[2][y[2]]]) - 1, l.set(M, w)), w;
  };
  for (let M = 0; M < 3; M++) {
    const y = (M + 1) % 3, w = (M + 2) % 3, v = o[y], $ = o[w];
    for (let E = 0; E <= o[M]; E++)
      for (const x of [0, 1]) {
        const A = new Uint32Array(v * $);
        let S = !1;
        for (let P = 0; P < $; P++)
          for (let C = 0; C < v; C++) {
            const _ = [0, 0, 0];
            _[M] = E, _[y] = C, _[w] = P;
            const k = i(_);
            _[M] = E - 1;
            const N = i(_);
            (x ? N && !k : k && !N) && (A[P * v + C] = x ? N : k, S = !0);
          }
        if (!S)
          continue;
        const I = new Int32Array(v * $).fill(-1);
        for (let P = 0; P < A.length; P++) {
          if (!A[P] || I[P] >= 0)
            continue;
          const C = [P];
          I[P] = P;
          let _ = A[P];
          for (let L = 0; L < C.length; L++) {
            const B = C[L] % v, j = (C[L] - B) / v;
            _ = Math.min(_, A[C[L]]);
            for (const [X, H] of [[B - 1, j], [B + 1, j], [B, j - 1], [B, j + 1]])
              X >= 0 && H >= 0 && X < v && H < $ && A[H * v + X] && I[H * v + X] < 0 && (I[H * v + X] = P, C.push(H * v + X));
          }
          const k = /* @__PURE__ */ new Map(), N = (L, B) => B * (v + 1) + L, O = (L, B) => L >= 0 && B >= 0 && L < v && B < $ && I[B * v + L] === P;
          let F = !1;
          const D = (L, B) => {
            k.has(L) && (F = !0), k.set(L, B);
          };
          for (const L of C) {
            const B = L % v, j = (L - B) / v;
            O(B, j - 1) || D(N(B, j), N(B + 1, j)), O(B + 1, j) || D(N(B + 1, j), N(B + 1, j + 1)), O(B, j + 1) || D(N(B + 1, j + 1), N(B, j + 1)), O(B - 1, j) || D(N(B, j + 1), N(B, j));
          }
          if (F)
            return;
          let z = [];
          const R = [];
          for (; k.size; ) {
            const [L] = k.keys(), B = [];
            for (let Z = L; k.has(Z); ) {
              B.push(Z);
              const ae = k.get(Z);
              k.delete(Z), Z = ae;
            }
            const j = (Z) => [Z % (v + 1), Math.floor(Z / (v + 1))];
            let X = 0;
            const H = B.map((Z, ae) => {
              const [ce, G] = j(B[(ae || B.length) - 1]), [K, te] = j(Z), [ee, re] = j(B[(ae + 1) % B.length]), ge = [0, 0, 0];
              X += K * re - ee * te, ge[M] = E, ge[y] = K, ge[w] = te;
              const Ae = h(ge);
              return (K - ce) * (re - te) !== (te - G) * (ee - K) && f.add(Ae), Ae;
            });
            x || H.reverse(), X > 0 ? z = H : R.push(H);
          }
          u.push({ outer: z, holes: R, box: _ - 1, side: 2 * M + x });
        }
      }
  }
  const p = (M) => M.filter((y) => f.has(y)).map(m), b = u.map((M) => ({ ...M, outer: p(M.outer), holes: M.holes.map(p) })), g = /* @__PURE__ */ new Set();
  for (const { outer: M, holes: y } of b)
    for (const w of [M, ...y])
      for (let v = 0; v < w.length; v++) {
        const $ = `${w[v]},${w[(v + 1) % w.length]}`;
        if (g.has($))
          return;
        g.add($);
      }
  for (const M of g) {
    const [y, w] = M.split(",");
    if (!g.has(`${w},${y}`))
      return;
  }
  return { points: c, faces: b, volume: a };
}
function Gb(e, t, n) {
  const o = jb(t);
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
    const u = e.nameFaces(a, r.map(({ box: f, side: h }) => Gt(t[f].id, `p${h}.6`)));
    return e.nameFaces(u, zi(e.topology(u)));
  } catch (a) {
    if (a instanceof U)
      return;
    throw a;
  }
}
const ct = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], it = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Qo = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ct = (e) => Math.hypot(e[0], e[1], e[2]), pc = (e, t) => [e[0] * t, e[1] * t, e[2] * t], ko = (e) => pc(e, 1 / (Ct(e) || 1));
function Vb(e, { edges: t, faces: n }, o, s, r) {
  const i = t[o];
  if (i?.curve !== "line" || i.faces.length !== 2)
    return;
  const a = r ? i.faces.map((k) => r(k)) : void 0, c = a && (a[0] ?? (a[1] && [a[1][1], a[1][0]]));
  if (r && (!c || a[0] && a[1]))
    return;
  const [l, u] = c ?? [s, s], [f, h] = i.faces.map((k) => n[k]);
  if (f.surface !== "plane" || h.surface !== "plane")
    return;
  const d = i.points[0], m = i.points[i.points.length - 1], p = Ct(ct(m, d)), b = ko(ct(m, d)), g = 1e-6 * Math.max(1, p);
  let M = 0;
  const y = [0, 0];
  for (const [k, N, O] of [[0, d, pc(b, -1)], [1, m, b]]) {
    let F = !0;
    for (const [D, z] of t.entries()) {
      if (D === o)
        continue;
      const R = z.points, L = R.length - 1, B = Ct(ct(R[0], N)) < g ? 0 : Ct(ct(R[L], N)) < g ? L : -1;
      if (B < 0 || L < 1)
        continue;
      const j = ko(ct(R[B ? L - 1 : 1], R[B]));
      z.curve !== "line" && it(j, O) > 0.9 && !z.faces.some((X) => i.faces.includes(X)) ? (M++, y[k] = Math.max(y[k], ...R.map((X) => it(ct(X, N), O)))) : Math.abs(it(j, O)) > 1e-3 && (F = !1);
    }
    if (!y[k] && !F)
      return;
  }
  if (!M)
    return;
  const w = (k, N) => {
    const O = ko(Qo(k.normal, b));
    return it(O, N.normal) < 0 ? O : pc(O, -1);
  }, v = w(f, h), $ = w(h, f);
  if (!(it(v, h.normal) < -1e-3) || !(it($, f.normal) < -1e-3))
    return;
  const E = it(Qo(v, $), b) < 0, x = v, A = Qo(b, x), S = (k) => [it(k, x), it(k, A)], I = (k, N) => [v[0] * k + $[0] * N, v[1] * k + $[1] * N, v[2] * k + $[2] * N], P = Math.max(0.01, Math.min(l, u) * 0.05), C = [I(l + P, -P * u / l), I(-P * l / u, u + P), I(-P * Math.max(1, l / u), -P * Math.max(1, u / l))].map(S), _ = e.extrude(e.profile.polygon([E ? [...C].reverse() : C]), p + y[0] + y[1] + (y[0] ? P : 0) + (y[1] ? P : 0));
  return pi(e, _, x, A, b, [0, 1, 2].map((k) => d[k] - b[k] * (y[0] + (y[0] ? P : 0))));
}
function Xb({ edges: e }, t) {
  const n = [];
  for (const [o, s] of e.entries()) {
    if (!s.faces.includes(t))
      continue;
    const r = s.points, i = s.closed ? [] : [r[0], r[r.length - 1]], a = 1e-5 * Math.max(1, ...r[0].map(Math.abs)), c = n.filter((l) => l.ends.some((u) => i.some((f) => Ct(ct(u, f)) < a)));
    n.push({ edges: [...c.flatMap((l) => l.edges), o], ends: [...c.flatMap((l) => l.ends), ...i], size: 0 });
    for (const l of c)
      n.splice(n.indexOf(l), 1);
  }
  for (const o of n) {
    const s = o.edges.flatMap((r) => e[r].points);
    o.size = Ct([0, 1, 2].map((r) => Math.max(...s.map((i) => i[r])) - Math.min(...s.map((i) => i[r]))));
  }
  return n.sort((o, s) => s.size - o.size).map((o) => o.edges);
}
const Hb = (e, t) => e.slice(1).reduce((n, o, s) => {
  const r = e[s], i = ct(o, r), a = it(i, i), c = a ? Math.max(0, Math.min(1, it(ct(t, r), i) / a)) : 0;
  return Math.min(n, Ct(ct(t, [r[0] + i[0] * c, r[1] + i[1] * c, r[2] + i[2] * c])));
}, 1 / 0);
function od(e, t, n, o, s = !1, r = 0) {
  const i = [], a = /* @__PURE__ */ new Set();
  for (const [c, l] of t.faces.entries()) {
    if (l.surface !== "plane" || !t.edges.some((f, h) => f.curve !== "line" && f.curve !== "circle" && f.faces.includes(c) && n.includes(h)))
      continue;
    const u = Xb(t, c);
    for (const [f, h] of u.entries())
      if (h.every((d) => n.includes(d) && !a.has(d))) {
        const d = Kb(e, t, c, h, o, s, r, f ? u.filter((m) => m !== h).flat().map((m) => ({ edge: m, chosen: n.includes(m) })) : void 0);
        d && (i.push(d), h.forEach((m) => a.add(m)));
      }
  }
  return i.length ? { cuts: i, rest: n.filter((c) => !a.has(c)) } : void 0;
}
function Kb(e, { edges: t, faces: n }, o, s, r, i, a, c) {
  const l = ko(n[o].normal), u = s.map(($) => t[$]), f = u.find(($) => $.curve === "circle") ?? u.find(($) => Wb($.points)), h = f && sd(f.points);
  if (!h)
    return;
  const d = ko(ct(f.points[0], h)), m = Qo(l, d), p = ($) => {
    const E = ct($, h);
    return [Math.hypot(it(E, d), it(E, m)), Math.atan2(it(E, m), it(E, d))];
  }, b = Math.max(...u.flatMap(($) => $.points.map((E) => p(E)[0]))), g = 1e-3 * b, M = 2 * Math.PI;
  let y = 0;
  for (const $ of u) {
    if ($.curve === "circle" || $.curve === "line")
      continue;
    const E = $.points.map(p), x = [E[0][1]];
    for (let _ = 1; _ < E.length; _++)
      x.push(x[_ - 1] + E[_][1] - E[_ - 1][1] - M * Math.round((E[_][1] - E[_ - 1][1]) / M));
    if (E.every((_) => Math.abs(_[0] - E[0][0]) < 1e-5 * b))
      continue;
    const A = E.length - 1, S = x[A] - x[0], I = (E[A][0] - E[0][0]) / S;
    if (!(Math.abs(S) > 0.1 && Math.abs(I) > 1e-6) || E.some((_, k) => Math.abs(_[0] - E[0][0] - I * (x[k] - x[0])) > g))
      return;
    const P = $.faces.find((_) => _ !== o);
    if (!t.some((_) => _.faces.includes(P) && _.points.some((k) => {
      const [N, O] = p(k), F = ((O - x[0]) * Math.sign(S) % M + M) % M;
      return F < Math.abs(S) && Math.abs(N - E[0][0] - I * Math.sign(S) * F) > 10 * g;
    })))
      return;
    y++;
  }
  if (!y || !(r < b))
    return;
  const w = Math.max(0.05, r * 0.1);
  if (c) {
    const $ = Math.min(...u.flatMap((P) => P.points.map((C) => p(C)[0]))), E = Math.max(...t.flatMap((P) => P.points.map((C) => -it(ct(C, h), l))));
    if (!($ > g) || !(r < E) || c.some(({ edge: P, chosen: C }) => Hb(t[P].points, h) <= $ + r * (C ? 2 : 1) + g))
      return;
    const x = (P) => pi(e, a ? e.rotate(P, [0, 0, 1], a * 37) : P, d, m, l, h);
    if (!i)
      return x(e.revolve(e.profile.polygon([[[0, -r - $], [$ + r + w, w], [0, w]]]), 360));
    const A = r * (1 + a) * 1e-3, S = e.translate(e.subtract(e.cylinder($ + 3 * r, 6 * r), e.cylinder($ - A, 8 * r)), [0, 0, A - 3 * r]), I = e.topology(S).edges.flatMap((P, C) => P.points.every((_) => Math.abs(_[2] - A) < 1e-6 * Math.max(1, r) && Math.hypot(_[0], _[1]) < $ + r) ? [C] : []);
    return x(e.subtract(e.translate(e.cylinder($ + r + w, r + w), [0, 0, (w - r) / 2]), e.fillet(S, r, { edgeIndices: I })));
  }
  if (i) {
    const $ = e.fillet(e.translate(e.cylinder(b, 6 * r), [0, 0, -3 * r]), r, { faceNormal: [0, 0, 1] });
    return pi(e, e.subtract(e.translate(e.cylinder(b + w, r + w), [0, 0, (w - r) / 2]), $), d, m, l, h);
  }
  const v = e.revolve(e.profile.polygon([[[Math.max(0, b - r - w), w], [b + w, -r - w], [b + w, w]]]), 360);
  return pi(e, v, d, m, l, h);
}
function sd(e) {
  if (e.length < 3)
    return;
  const t = e[0], n = ct(e[Math.floor(e.length / 3)], t), o = ct(e[Math.floor(e.length * 2 / 3)], t), s = Qo(n, o), r = it(s, s);
  if (!(r > 1e-18))
    return;
  const i = Qo(s, n), a = Qo(o, s), c = it(o, o) / (2 * r), l = it(n, n) / (2 * r);
  return [0, 1, 2].map((u) => t[u] + i[u] * c + a[u] * l);
}
function Wb(e) {
  const t = e.length > 4 ? sd(e) : void 0;
  if (!t)
    return !1;
  const n = Ct(ct(e[0], t));
  return e.every((o) => Math.abs(Ct(ct(o, t)) - n) < 1e-6 * n) && Ct(ct(e[e.length - 1], e[0])) > 0.05 * n;
}
function pi(e, t, n, o, s, r) {
  const i = n[0] + o[1] + s[2], a = Math.acos(Math.max(-1, Math.min(1, (i - 1) / 2)));
  let c = [o[2] - s[1], s[0] - n[2], n[1] - o[0]], l = t;
  return a > 1e-12 && (Ct(c) < 1e-6 && (c = [[n[0] + 1, n[1], n[2]], [o[0], o[1] + 1, o[2]], [s[0], s[1], s[2] + 1]].reduce((f, h) => Ct(h) > Ct(f) ? h : f)), l = e.rotate(l, ko(c), a * 180 / Math.PI)), e.translate(l, r);
}
function rd({ edges: e, faces: t }, n) {
  if ("edgeIndices" in n)
    return n.edgeIndices;
  const o = ko(n.faceNormal), s = t.flatMap((r, i) => r.surface === "plane" && Ct(ct(ko(r.normal), o)) < 1e-6 ? [i] : []);
  return s.length === 1 ? e.flatMap((r, i) => r.faces.includes(s[0]) ? [i] : []) : void 0;
}
function id(e, t, n, o, s) {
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
      if (!(u instanceof U))
        throw u;
    }
  }
  throw s;
}
function qb(e, t, n, o) {
  try {
    return e.fillet(t, n, o);
  } catch (s) {
    if (!(s instanceof U) || s.code !== "kernel-failure" || !o || o === "all" || typeof n != "number")
      throw s;
    const r = e.topology(t), i = rd(r, o), a = i && id(e, t, (c) => od(e, r, i, n, !0, c), (c) => e.fillet(t, n, { edgeIndices: c }), s);
    if (!a)
      throw s;
    return a;
  }
}
function $r(e, t, n, o, s) {
  try {
    return e.chamfer(t, n, o, s);
  } catch (r) {
    if (!(r instanceof U) || r.code !== "kernel-failure" || !o || o === "all")
      throw r;
    const i = e.topology(t), a = rd(i, o);
    if (!a)
      throw r;
    const c = s && ("faceIndices" in s.reference ? s.reference.faceIndices : void 0);
    if (s && !c)
      throw r;
    const l = s ? void 0 : id(e, t, (g) => od(e, i, a, n, !1, g), (g) => $r(e, t, n, { edgeIndices: g }), r);
    if (l)
      return l;
    const u = (g) => {
      if (!s)
        return n;
      if (s.distance2 !== void 0)
        return s.distance2;
      const [M, y] = i.edges[g].faces.map(($) => i.faces[$].normal), w = Math.PI - Math.acos(Math.max(-1, Math.min(1, it(M, y)))), v = s.angle * Math.PI / 180;
      return n * Math.sin(v) / Math.sin(Math.PI - w - v);
    }, f = [], h = [];
    for (const g of a) {
      const M = Vb(e, i, g, n, c && ((y) => c.includes(y) ? [n, u(g)] : void 0));
      M ? f.push(M) : h.push(g);
    }
    if (!f.length)
      throw r;
    const d = e.bbox(t), m = Math.min(...i.edges.filter((g, M) => a.includes(M)).flatMap((g) => g.faces.flatMap((M) => i.edges.filter((y) => y.faces.includes(M) && y.curve === "line").map((y) => y.length))), Ct(ct(d.max, d.min)));
    if (Math.max(n, ...a.map(u)) >= m || a.some((g) => !(u(g) > 0)))
      throw r;
    const p = h.length ? e.chamfer(t, n, { edgeIndices: h }, s) : t, b = e.subtract(p, ...f);
    if (e.solidCount(b) !== e.solidCount(p) || !(e.volume(b) < e.volume(p)))
      throw r;
    return b;
  }
}
const ad = 8, Nn = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), lr = (e, t) => e.x === t.x && e.y === t.y;
function Yb(e, t) {
  let n = 0;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++)
    n += e[2 * t[s]] * e[2 * t[o] + 1] - e[2 * t[o]] * e[2 * t[s] + 1];
  return n / 2;
}
function Bf(e, t, n) {
  let o, s;
  for (const r of t) {
    const i = { i: r, x: e[2 * r], y: e[2 * r + 1], removed: !1 };
    o ? (s.next = i, i.prev = s) : o = i, s = i, n.push(i);
  }
  return s.next = o, o.prev = s, o;
}
function Na(e, t) {
  const n = e.prev, o = e.next;
  return Nn(n, e, o) >= 0 ? Nn(e, o, t) > 0 && Nn(e, t, n) > 0 : !(Nn(e, n, t) > 0 && Nn(e, t, o) > 0);
}
function cd(e, t, n, o, s) {
  const r = Nn(e, t, o), i = Nn(t, n, o), a = Nn(n, e, o);
  return s ? r > 0 && i > 0 && a > 0 : r >= 0 && i >= 0 && a >= 0;
}
function Zb(e, t, n) {
  const o = { ...e }, s = { ...t }, r = e.next, i = t.prev;
  e.next = t, t.prev = e, o.next = r, r.prev = o, s.next = o, o.prev = s, i.next = s, s.prev = i, n.push(o, s);
}
function Jb(e, t) {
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
    const [l, u, f] = Nn(e, r, n) > 0 ? [e, r, n] : [e, n, r];
    s = t;
    do {
      if (s !== n && !lr(s, n) && cd(l, u, f, s, !1) && !(s.x === e.x && s.y === e.y)) {
        const h = Math.hypot(s.x - e.x, s.y - e.y), d = (s.x - e.x) / h;
        (d > a || d === a && h < c) && Na(s, e) && (i = s, a = d, c = h);
      }
      s = s.next;
    } while (s !== t);
  }
  if (!Na(i, e)) {
    s = t;
    do {
      if (lr(s, i) && Na(s, e))
        return s;
      s = s.next;
    } while (s !== t);
    return;
  }
  return i;
}
function ld(e, t) {
  if (!t.length || t.some((x) => x.length < 3))
    return null;
  const n = [], o = t.map((x) => Yb(e, x));
  if (!(Math.abs(o[0]) > 0))
    return null;
  const s = t.map((x, A) => A === 0 == o[A] > 0 ? x : [...x].reverse()), r = Bf(e, s[0], n), i = s.slice(1).map((x) => {
    const A = Bf(e, x, n);
    let S = A, I = A.next;
    for (; I !== A; )
      (I.x > S.x || I.x === S.x && I.y > S.y) && (S = I), I = I.next;
    return S;
  });
  i.sort((x, A) => A.x - x.x || A.y - x.y);
  for (const x of i) {
    const A = Jb(x, r);
    if (!A)
      return null;
    Zb(A, x, n);
  }
  let a = 1 / 0, c = 1 / 0, l = -1 / 0, u = -1 / 0;
  for (const x of n)
    x.x < a && (a = x.x), x.y < c && (c = x.y), x.x > l && (l = x.x), x.y > u && (u = x.y);
  const f = Math.max(1, Math.min(1024, Math.ceil(Math.sqrt(n.length / 2)))), h = (l - a) / f || 1, d = (u - c) / f || 1, m = (x, A, S) => Math.min(f - 1, Math.max(0, Math.floor((x - A) / S))), p = Array.from({ length: f * f }, () => []);
  for (const x of n)
    p[m(x.y, c, d) * f + m(x.x, a, h)].push(x);
  const b = (x, A) => {
    const S = x.prev, I = x.next, P = Nn(S, x, I);
    if (A ? P < 0 : P <= 0)
      return !1;
    const C = m(Math.min(S.x, x.x, I.x), a, h), _ = m(Math.max(S.x, x.x, I.x), a, h), k = m(Math.min(S.y, x.y, I.y), c, d), N = m(Math.max(S.y, x.y, I.y), c, d);
    for (let O = k; O <= N; O++)
      for (let F = C; F <= _; F++)
        for (const D of p[O * f + F])
          if (!(D.removed || D === S || D === x || D === I || lr(D, S) || lr(D, x) || lr(D, I)) && cd(S, x, I, D, !1))
            return !1;
    return !0;
  }, g = [];
  let M = r, y = M, w = !1, v = 0;
  {
    let x = r;
    do
      v++, x = x.next;
    while (x !== r);
  }
  for (; v > 3; ) {
    if (b(M, w)) {
      g.push(M.prev.i, M.i, M.next.i), M.removed = !0, M.prev.next = M.next, M.next.prev = M.prev, v--, M = M.next, y = M, w = !1;
      continue;
    }
    if (M = M.next, M === y) {
      if (w)
        return null;
      w = !0;
    }
  }
  if (Nn(M.prev, M, M.next) < 0)
    return null;
  g.push(M.prev.i, M.i, M.next.i);
  const $ = o.reduce((x, A, S) => x + (S === 0 ? Math.abs(A) : -Math.abs(A)), 0);
  let E = 0;
  for (let x = 0; x < g.length; x += 3) {
    const A = g[x], S = g[x + 1], I = g[x + 2];
    E += ((e[2 * S] - e[2 * A]) * (e[2 * I + 1] - e[2 * A + 1]) - (e[2 * S + 1] - e[2 * A + 1]) * (e[2 * I] - e[2 * A])) / 2;
  }
  return Math.abs(E - $) <= 1e-9 * Math.abs(o[0]) + 1e-12 ? g : null;
}
const fd = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
class Cs {
  constructor() {
    Me(this, "buckets", /* @__PURE__ */ new Map());
  }
  static hash(t, n, o) {
    return Math.imul(t | 0, 73856093) ^ Math.imul(n | 0, 19349663) ^ Math.imul(o | 0, 83492791) ^ Math.imul(Math.floor(t / 4294967296) | 0, 2654435761);
  }
  get(t, n, o) {
    const s = this.buckets.get(Cs.hash(t, n, o));
    if (s) {
      for (let r = 0; r < s.length; r += 4)
        if (s[r] === t && s[r + 1] === n && s[r + 2] === o)
          return s[r + 3];
    }
  }
  set(t, n, o, s) {
    const r = Cs.hash(t, n, o), i = this.buckets.get(r);
    i ? i.push(t, n, o, s) : this.buckets.set(r, [t, n, o, s]);
  }
}
const xo = (e, t) => e * 67108864 + t, Zi = class Zi {
  constructor() {
    Me(this, "positions", []);
    Me(this, "cells", new Cs());
  }
  add(t, n, o) {
    const s = Zi.Q, r = Math.round(t / s), i = Math.round(n / s), a = Math.round(o / s);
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
Me(Zi, "Q", 1e-6);
let gc = Zi;
function Qb(e) {
  const t = fd(e);
  if (!t)
    return !1;
  for (const n of t.faces())
    if (n.geomType === "plane" && n.wires().length >= ad)
      return !0;
  return !1;
}
function Mn(e, t, n) {
  const o = fd(t);
  if (!o)
    return;
  const s = [...o.faces()], r = new gc(), i = [], a = n.faces ? [] : void 0, c = a ? new Map(s.map((g, M) => [g._identity(), M])) : void 0;
  let l = 0;
  const u = (g) => {
    if (a && c)
      for (l = c.get(g._identity()); a.length < i.length / 3; )
        a.push(l);
  }, f = /* @__PURE__ */ new Map(), h = (g) => {
    const M = new Uint32Array(g.vertices.length / 3);
    for (let v = 0; v < M.length; v++)
      M[v] = r.add(g.vertices[3 * v], g.vertices[3 * v + 1], g.vertices[3 * v + 2]);
    const y = /* @__PURE__ */ new Set(), w = [];
    for (let v = 0; v < g.triangles.length; v += 3) {
      const $ = M[g.triangles[v]], E = M[g.triangles[v + 1]], x = M[g.triangles[v + 2]];
      $ === E || E === x || x === $ || (i.push($, E, x), y.add(xo($, E)), y.add(xo(E, x)), y.add(xo(x, $)));
    }
    for (const v of y) {
      const $ = Math.floor(v / 67108864), E = v - $ * 67108864;
      y.has(xo(E, $)) || w.push([$, E]);
    }
    return w;
  }, d = [], m = n.bands !== !1 ? ty(s, n) : /* @__PURE__ */ new Map();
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
    const M = oy(g, r, f), y = g.normalAt(), w = [y.x, y.y, y.z], v = Math.abs(w[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], $ = aa(es(v, w)), E = es(w, $);
    let x = null;
    if (M && M.length === g.wires().length) {
      const A = [...new Set(M.flat())], S = new Map(A.map((C, _) => [C, _])), I = new Float64Array(2 * A.length);
      A.forEach((C, _) => {
        const k = r.positions;
        I[2 * _] = k[3 * C] * $[0] + k[3 * C + 1] * $[1] + k[3 * C + 2] * $[2], I[2 * _ + 1] = k[3 * C] * E[0] + k[3 * C + 1] * E[1] + k[3 * C + 2] * E[2];
      });
      const P = ld(I, M.map((C) => C.map((_) => S.get(_))));
      P && (x = P.map((C) => A[C]));
    }
    x ? i.push(...x) : (b++, h(g.mesh(n.tolerance, n.angleDeg))), u(g);
  }
  return { positions: r.positions, indices: i, planar: d.length - b, planarFallbacks: b, bands: p, ...a ? { faceOf: a } : {} };
}
const ey = (e, t) => `${Math.round(e.x * 1e6)},${Math.round(e.y * 1e6)},${Math.round(e.z * 1e6)},${Math.round(t * 1e6)}`, zo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], bs = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function ty(e, t) {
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
      c.push({ center: [m.x, m.y, m.z], radius: b, normal: aa([p.x, p.y, p.z]) }), l.push(ey(m, b)), u.push(d[0]);
    }
    if (c.length !== 2 || l[0] === l[1] || Math.abs(zo(c[0].normal, c[1].normal)) < 1 - 1e-9)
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
      const l = ny(c, t);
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
function ny(e, t) {
  const n = e[0].circles[0].center, o = e[0].circles[0].normal, s = Math.max(1, ...e.flatMap((b) => b.circles.map((g) => g.radius))), r = (b) => {
    const g = bs(b, n), M = zo(g, o);
    return [Math.hypot(g[0] - M * o[0], g[1] - M * o[1], g[2] - M * o[2]), M];
  }, i = t.angleDeg * Math.PI / 180, a = /* @__PURE__ */ new Map();
  for (const b of e) {
    for (const O of b.circles) {
      if (Math.abs(zo(O.normal, o)) < 1 - 1e-9)
        return;
      const F = bs(O.center, n), D = zo(F, o);
      if (Math.hypot(F[0] - D * o[0], F[1] - D * o[1], F[2] - D * o[2]) > 1e-7 * s)
        return;
    }
    const [g, M] = [b.circles[0].radius, zo(bs(b.circles[0].center, n), o)], [y, w] = [b.circles[1].radius, zo(bs(b.circles[1].center, n), o)], v = 1e-6 * s, $ = b.samples.map(r), [E, x] = $[0];
    let A;
    const S = y - g, I = w - M, P = E - g, C = x - M, _ = 2 * (S * C - I * P), k = Math.hypot(S, I);
    if (!(k > v))
      return;
    const N = Math.abs(_) / k <= 2 * v;
    if (N || b.face.geomType === "cylinder" || b.face.geomType === "cone") {
      if (!N)
        return;
      for (const [O, F] of $)
        if (Math.abs((O - g) * I - (F - M) * S) / k > v)
          return;
      if (b.face.geomType === "cylinder" && (Math.abs(g - y) > v || Math.abs(b.face.radius - g) > v))
        return;
      A = [[g, M], [y, w]];
    } else {
      const O = S * S + I * I, F = P * P + C * C, D = (C * O - I * F) / _, z = (S * F - P * O) / _, R = g + D, L = M + z, B = Math.hypot(D, z);
      if (!(B > v) || !Number.isFinite(B))
        return;
      for (const [G, K] of $)
        if (Math.abs(Math.hypot(G - R, K - L) - B) > v)
          return;
      const j = (G, K) => Math.atan2(K - L, G - R), X = (G) => (G % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), H = j(g, M);
      let Z = X(j(y, w) - H);
      X(j(E, x) - H) > Z && (Z -= 2 * Math.PI);
      for (const [G, K] of $)
        if ((Z > 0 ? X(j(G, K) - H) : X(H - j(G, K))) > Math.abs(Z) + 1e-9)
          return;
      const ae = Math.min(i, 2 * Math.acos(Math.max(-1, 1 - t.tolerance / B))), ce = Math.max(1, Math.ceil(Math.abs(Z) / ae - 1e-9));
      A = Array.from({ length: ce + 1 }, (G, K) => K === 0 ? [g, M] : K === ce ? [y, w] : [R + B * Math.cos(H + Z * K / ce), L + B * Math.sin(H + Z * K / ce)]);
    }
    if (A.some(([O]) => !(O > v)))
      return;
    a.set(b.id, A);
  }
  const c = [...a.values()].flat().map(([b]) => b), l = Math.max(8, Math.ceil(360 / t.angleDeg - 1e-9), ...c.map((b) => Math.ceil(Math.PI / Math.max(Math.acos(Math.max(-1, 1 - t.tolerance / b)), 1e-9))));
  if (l > 4096)
    return;
  const u = Math.abs(o[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], f = aa(es(u, o)), h = es(o, f), d = Array.from({ length: l }, (b, g) => Math.cos(2 * Math.PI * g / l)), m = Array.from({ length: l }, (b, g) => Math.sin(2 * Math.PI * g / l)), p = /* @__PURE__ */ new Map();
  for (const b of e) {
    const g = a.get(b.id), M = new Float64Array(3 * l * g.length);
    g.forEach(([k, N], O) => {
      for (let F = 0; F < l; F++)
        for (let D = 0; D < 3; D++)
          M[3 * (O * l + F) + D] = n[D] + N * o[D] + k * (d[F] * f[D] + m[F] * h[D]);
    });
    const y = Math.floor((g.length - 1) / 2), w = y * l, v = w + 1, $ = w + l + 1, E = (k) => [M[3 * k], M[3 * k + 1], M[3 * k + 2]], x = E(w), A = E(v), S = E($), I = [0, 1, 2].map((k) => (x[k] + A[k] + S[k]) / 3);
    let P;
    try {
      P = b.face.normalAt(I);
    } catch {
      return;
    }
    const C = zo(es(bs(A, x), bs(S, x)), [P.x, P.y, P.z]);
    if (!C)
      return;
    const _ = new Uint32Array(6 * l * (g.length - 1));
    for (let k = 0; k + 1 < g.length; k++)
      for (let N = 0; N < l; N++) {
        const O = k * l + N, F = k * l + (N + 1) % l, D = O + l, z = F + l;
        _.set(C > 0 ? [O, F, z, O, z, D] : [O, z, F, O, D, z], 6 * (k * l + N));
      }
    p.set(b.id, { vertices: M, triangles: _ });
  }
  return p;
}
const es = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], aa = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return e.map((n) => n / t);
};
function oy(e, t, n) {
  const o = e._identity(), s = e.normalAt(), r = /* @__PURE__ */ new Set(), i = t.positions;
  let a;
  const c = /* @__PURE__ */ new Set();
  for (const v of e.edges()) {
    const $ = [...v.faces()].filter((x) => x._identity() !== o);
    if ($.length !== 1)
      return;
    const E = $[0];
    if (E.geomType === "plane") {
      if (!(v._isStraight ? v._isStraight() : v.geomType === "line"))
        return;
      const x = v.start, A = v.end, S = t.add(x.x, x.y, x.z), I = t.add(A.x, A.y, A.z);
      a ?? (a = s.x * x.x + s.y * x.y + s.z * x.z), S !== I && r.add(S < I ? `${S},${I}` : `${I},${S}`);
    } else if (c.add(E._identity()), a === void 0) {
      const x = v.start;
      a = s.x * x.x + s.y * x.y + s.z * x.z;
    }
  }
  if (a === void 0)
    return;
  const l = 2e-5 + 1e-9 * Math.abs(a), u = (v) => Math.abs(s.x * i[3 * v] + s.y * i[3 * v + 1] + s.z * i[3 * v + 2] - a) <= l;
  for (const v of c) {
    const $ = n.get(v);
    if (!$)
      return;
    for (const [E, x] of $)
      u(E) && u(x) && r.add(E < x ? `${E},${x}` : `${x},${E}`);
  }
  const f = /* @__PURE__ */ new Map();
  for (const v of r) {
    const [$, E] = v.split(",").map(Number);
    for (const [x, A] of [[$, E], [E, $]]) {
      const S = f.get(x);
      S ? S.push(A) : f.set(x, [A]);
    }
  }
  for (const v of f.values())
    if (v.length !== 2)
      return;
  const h = [], d = /* @__PURE__ */ new Set();
  for (const v of f.keys()) {
    if (d.has(v))
      continue;
    const $ = [v];
    d.add(v);
    let E = v, x = f.get(v)[0];
    for (; x !== v; ) {
      if (d.has(x))
        return;
      $.push(x), d.add(x);
      const [A, S] = f.get(x), I = A === E ? S : A;
      E = x, x = I;
    }
    if ($.length < 3)
      return;
    h.push($);
  }
  const m = Math.abs(s.x) < 0.9 ? [1, 0, 0] : [0, 1, 0], p = [s.x, s.y, s.z], b = aa(es(m, p)), g = es(p, b), M = (v) => {
    let $ = 0;
    for (let E = 0, x = v.length - 1; E < v.length; x = E++) {
      const A = v[x], S = v[E], I = i[3 * A] * b[0] + i[3 * A + 1] * b[1] + i[3 * A + 2] * b[2], P = i[3 * A] * g[0] + i[3 * A + 1] * g[1] + i[3 * A + 2] * g[2], C = i[3 * S] * b[0] + i[3 * S + 1] * b[1] + i[3 * S + 2] * b[2], _ = i[3 * S] * g[0] + i[3 * S + 1] * g[1] + i[3 * S + 2] * g[2];
      $ += I * _ - C * P;
    }
    return Math.abs($);
  }, y = h.map(M), w = y.indexOf(Math.max(...y));
  return [h[w], ...h.filter((v, $) => $ !== w)];
}
const _a = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function bc(e, t) {
  const n = [], o = [], s = new Cs(), r = new Uint32Array(e.positions.length / 3);
  for (let a = 0; a < r.length; a++) {
    const c = Math.round(e.positions[3 * a] * 1e6), l = Math.round(e.positions[3 * a + 1] * 1e6), u = Math.round(e.positions[3 * a + 2] * 1e6);
    let f = s.get(c, l, u);
    f === void 0 && (f = n.length / 3, s.set(c, l, u, f), n.push(_a(e.positions[3 * a]), _a(e.positions[3 * a + 1]), _a(e.positions[3 * a + 2]))), r[a] = f;
  }
  const i = /* @__PURE__ */ new Map();
  for (let a = 0; a < e.indices.length; a += 3) {
    const c = r[e.indices[a]], l = r[e.indices[a + 1]], u = r[e.indices[a + 2]];
    if (!(c === l || l === u || u === c)) {
      o.push(c, l, u);
      for (const f of [xo(c, l), xo(l, u), xo(u, c)])
        i.set(f, (i.get(f) ?? 0) + 1);
    }
  }
  for (const [a, c] of i) {
    const l = Math.floor(a / 67108864), u = a - l * 67108864;
    if (c !== 1 || i.get(xo(u, l)) !== 1)
      throw new U("kernel-failure", T`${t}: the exact tessellation is not a closed surface, so it cannot be displayed.`);
  }
  if (n.length > Ku || o.length > Wu)
    throw new U("unsupported", T`${t}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`);
  if (o.length < 12)
    throw new U("kernel-failure", T`${t}: the exact result has no displayable solid.`);
  return { positions: n, indices: o };
}
function _n(e, t, n, o = pr) {
  if (Qb(t))
    for (const s of [!0, !1])
      try {
        const r = Mn(e, t, { ...o, bands: s });
        if (!r)
          break;
        if (r.bands && r.planarFallbacks)
          continue;
        return bc(r, n);
      } catch (r) {
        if (r instanceof U && r.code === "unsupported")
          throw r;
      }
  return bc(e.tessellate(t, o), n);
}
function Er({ positions: e, indices: t }) {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const [s, r, i] = [3 * t[o], 3 * t[o + 1], 3 * t[o + 2]];
    n += e[s] * (e[r + 1] * e[i + 2] - e[r + 2] * e[i + 1]) - e[s + 1] * (e[r] * e[i + 2] - e[r + 2] * e[i]) + e[s + 2] * (e[r] * e[i + 1] - e[r + 1] * e[i]);
  }
  return n / 6;
}
class Os extends U {
  constructor(n, o, s, r = T("It was not used, and nothing was changed.")) {
    const i = s ?? T("Change the order in which its parts are joined, or export STL.");
    super("kernel-failure", `${o} ${r} ${i}`);
    Me(this, "bodyName");
    Me(this, "finding");
    Me(this, "wayOut");
    this.bodyName = n, this.finding = o, this.name = "CrossCheckError", this.wayOut = i;
  }
}
const ca = /* @__PURE__ */ new WeakMap();
function ud(e, t, n) {
  ca.set(e, { mesh: t, ...n ? { observe: n } : {}, volumes: /* @__PURE__ */ new WeakMap(), moved: /* @__PURE__ */ new WeakMap(), seen: /* @__PURE__ */ new Map(), agreed: /* @__PURE__ */ new Set() });
}
const Uf = 64;
function sy(e, t) {
  const n = {}, o = (s) => {
    n[s] || (n[s] = e.nodes[s], us(e.nodes[s]).forEach(o));
  };
  return o(t), Zu({ ...e, roots: [t], nodes: n, assembly: void 0 });
}
const ry = (e) => ca.has(e), jf = (e) => {
  const t = Math.abs(e) * 100;
  return t >= 10 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toPrecision(2);
}, er = (e, t) => Math.max(...[0, 1, 2].flatMap((n) => [Math.abs(e.min[n] - t.min[n]), Math.abs(e.max[n] - t.max[n])])), Fs = (e) => Math.max(...[0, 1, 2].flatMap((t) => [Math.abs(e.min[t]), Math.abs(e.max[t])]));
function yc(e, t, n = 5, o = 1 / 0) {
  const s = e.bbox(t), r = [...s.min], i = [...s.max], { positions: a } = e.tessellate(t, { tolerance: Math.min(o, Math.max(...r.map((c, l) => i[l] - c)) * 2e-4), angleDeg: n });
  for (let c = 0; c < a.length; c++)
    r[c % 3] = Math.min(r[c % 3], a[c]), i[c % 3] = Math.max(i[c % 3], a[c]);
  return { min: r, max: i };
}
const iy = /* @__PURE__ */ new Set(["plane", "cylinder", "cone", "sphere", "torus"]), ay = (e, t) => e.topology(t).faces.every((n) => iy.has(n.surface)) ? e.bbox(t) : yc(e, t, 20);
function hd(e, t, n, o = "", s = "", r) {
  const i = e.volume(t);
  let a = e.bbox(t);
  const c = e.solidCount(t), l = Math.max(Fs(a), Fs(n.bounds)), u = n.area * l * 12e-8 + 1e-7 * n.volume, f = n.faceting.volume + u, h = 4 * n.faceting.sag + l * 1e-6 + 1e-4;
  let d = er(a, n.bounds);
  if (d > h && (a = yc(e, t), d = er(a, n.bounds)), d > h && (a = yc(e, t, 20, Math.max(h / 2, l * 1e-5)), d = er(a, n.bounds)), d > h && r) {
    const M = r(), y = er(a, M.bounds);
    M.faceting.sag <= n.faceting.sag / 4 && y <= 0.4 * d && (d = Math.min(y, h));
  }
  const m = i - n.volume, { most: p, least: b } = n.solids, g = Math.abs(m) <= f ? d <= h ? c < b || c > p ? "solids" : void 0 : "box" : m < 0 ? "smaller" : "larger";
  return { id: o, name: s, volume: i, meshVolume: n.volume, volumeLimit: f, boxShift: d, boxLimit: h, solids: c, meshSolids: n.solids, ...g ? { fault: g } : {} };
}
function cy(e) {
  const { name: t, fault: n } = e, o = e.volume / e.meshVolume - 1;
  throw new Os(t, n === "smaller" ? T`The exact result of “${t}” is ${jf(o)} % smaller than the model.` : n === "larger" ? T`The exact result of “${t}” is ${jf(o)} % larger than the model.` : n === "box" ? T`The exact result of “${t}” reaches ${e.boxShift.toPrecision(2)} mm further or less far than the model.` : T`The exact result of “${t}” has ${e.solids} separate solids, the model has ${e.meshSolids.most}.`);
}
function ly(e, t, n, o, s) {
  const { positions: r, indices: i } = o, a = Er(o), c = qu(r, i), l = Math.min(1.5 * c.sag, s), u = [1 / 0, 1 / 0, 1 / 0], f = u.map((p) => -p);
  for (let p = 0; p < r.length; p++)
    u[p % 3] = Math.min(u[p % 3], r[p]), f[p % 3] = Math.max(f[p % 3], r[p]);
  const h = Fs(n), d = l * c.area + h * h * h * 1e-9 + 1e-6 * Math.abs(a), m = er(n, { min: u, max: f });
  if (!(Math.abs(t - a) <= d && m <= 4 * s + 1e-6 * h))
    throw new U("kernel-failure", T`${e}: the kernel gives it ${t.toPrecision(6)} mm³, but its surface encloses ${a.toPrecision(6)} mm³, so the body in this file is damaged or was read wrongly. It was not imported. Import it as a mesh (STL, 3MF) instead.`);
}
function fy(e, t, n, o, s) {
  const { positions: r, normals: i, indices: a } = e.tessellate(t, { tolerance: o * 1e-3, angleDeg: 10 }), c = o * 1e-6;
  let l = 0, u = 0;
  const f = e.topology(t).faces.flatMap(({ surface: m, point: p, normal: b, radius: g, axis: M }) => {
    const y = (w, v) => ($, E) => {
      for (let A = 0; A < 3; A++)
        E[A] = r[$ + A] - w[A];
      if (v) {
        const A = E[0] * v[0] + E[1] * v[1] + E[2] * v[2];
        for (let S = 0; S < 3; S++)
          E[S] -= A * v[S];
      }
      const x = Math.hypot(E[0], E[1], E[2]);
      if (Math.abs(x - g) > c)
        return !1;
      for (let A = 0; A < 3; A++)
        E[A] /= x;
      return !0;
    };
    return m === "plane" ? [(w, v) => (v[0] = b[0], v[1] = b[1], v[2] = b[2], Math.abs((r[w] - p[0]) * b[0] + (r[w + 1] - p[1]) * b[1] + (r[w + 2] - p[2]) * b[2]) <= c)] : m === "sphere" && g ? [y(p.map((w, v) => w - g * b[v])), y(p.map((w, v) => w + g * b[v]))] : m === "cylinder" && g && M ? [y(M.origin, M.direction)] : [];
  }), h = [0, 1, 2].map(() => [0, 0, 0]);
  let d = 0;
  for (let m = 0; m < a.length; m += 3) {
    const p = [3 * a[m], 3 * a[m + 1], 3 * a[m + 2]], [b, g, M] = p, y = r[g] - r[b], w = r[g + 1] - r[b + 1], v = r[g + 2] - r[b + 2], $ = r[M] - r[b], E = r[M + 1] - r[b + 1], x = r[M + 2] - r[b + 2], A = w * x - v * E, S = v * $ - y * x, I = y * E - w * $, P = Math.hypot(A, S, I);
    if (l += (r[b] * A + r[b + 1] * S + r[b + 2] * I) / 6, u += P / 2, !(P > 0))
      continue;
    let C = !1;
    for (let k = 0; k < f.length && !C; k++) {
      const N = (d + k) % f.length;
      if (!p.every((F, D) => f[N](F, h[D])))
        continue;
      const O = h.map((F) => (F[0] * A + F[1] * S + F[2] * I) / P);
      if (O.every((F) => Math.abs(F) > 0.9 && F * O[0] > 0)) {
        if (O[0] < 0)
          for (const F of h)
            for (let D = 0; D < 3; D++)
              F[D] *= -1;
        d = N, C = !0;
      }
    }
    C || p.forEach((k, N) => {
      for (let O = 0; O < 3; O++)
        h[N][O] = i[k + O];
    });
    const _ = (k, N) => [0, 1, 2].reduce((O, F) => O + (r[p[N] + F] - r[p[k] + F]) * (h[N][F] - h[k][F]), 0);
    l += P / 48 * (_(0, 1) + _(1, 2) + _(2, 0));
  }
  return Math.abs(n - l) <= 1.5 * o * 2e-5 * u + s ** 3 * 1e-9 + 1e-6 * n;
}
function uy(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u]));
  if (fy(e, n, o, r, Fs(s)))
    return;
  const i = e.tessellate(n, { tolerance: r * 2e-5, angleDeg: 2 }), a = Er(i), c = qu(i.positions, i.indices), l = 1.5 * Math.min(c.sag, r * 2e-5) * c.area + Fs(s) ** 3 * 1e-9 + 1e-6 * o;
  if (Math.abs(o - a) > l)
    throw new Os(t, T`The exact volume of “${t}” (${o.toPrecision(7)} mm³) does not fit its own surface, which encloses ${a.toPrecision(7)} mm³.`, T("This happens at rounded corners that are not square. Its shape is right: STEP export works, and the mesh measures are closer."), T("No exact measure is given."));
}
function hy(e) {
  const t = ca.get(e);
  if (!t)
    return;
  const n = /* @__PURE__ */ new Map();
  return {
    body(o, s, r) {
      const i = o.nodes[s];
      if (i.kind === "exact-feature" || i.kind === "loft" || i.kind === "code" && Ji(i.program).usesExactPostOp)
        return;
      const a = sy(o, s);
      if (!t.observe && t.agreed.has(a))
        return;
      let c = t.seen.get(a);
      c || (c = t.mesh.witness(Lf(o, s), s, new Map([...n].map(([u, f]) => [u, f()])), e.volume(r)), t.seen.set(a, c), t.seen.size > Uf && t.seen.delete(t.seen.keys().next().value));
      const l = hd(e, r, c, s, i.name, () => t.mesh.witness(Lf(o, s), s, new Map([...n].map(([u, f]) => [u, f()])), e.volume(r) * 1e-3));
      t.observe?.(l), l.fault && cy(l), t.agreed.add(a), t.agreed.size > Uf && t.agreed.delete(t.agreed.values().next().value);
    },
    feature(o, s, r, i, a, c) {
      my(e, s.name, r, i, a), this.shown(o, s, c);
    },
    shown(o, s, r) {
      let i;
      n.set(s.id, () => i || (i = { ...(s.kind === "exact-feature" && s.display?.sourceKey === gr(o, s.id) || s.kind === "loft" && s.display?.sourceKey === Yu(o, s.id) ? s.display : void 0) ?? r(), sag: dy }));
    }
  };
}
const dy = 0.01;
function my(e, t, n, o, s) {
  if (n.sheet || n.sketchId || n.surface)
    return;
  const r = e.volume(o), i = e.volume(s), a = e.bbox(o), c = e.bbox(s), l = Math.max(Fs(a), 1), u = e.topology(o), f = u.faces.reduce((w, v) => w + v.area, 0), h = u.edges.reduce((w, v) => w + v.length, 0), d = (w) => {
    throw new Os(t, w, T("Try another size, or choose fewer edges or faces."));
  }, m = Math.max(...[0, 1, 2].flatMap((w) => [a.min[w] - c.min[w], c.max[w] - a.max[w]])), p = n.size, b = 1e-6 * (r + f * l * 0.01) + 1e-6, g = (w, v, $) => {
    i >= w - b && i <= v + b || d(T`The exact result of “${t}” has ${i.toPrecision(6)} mm³. From ${r.toPrecision(6)} mm³ this step can make ${Math.max(0, w).toPrecision(6)} to ${v.toPrecision(6)} mm³.`), m > $ + 1e-4 + 1e-6 * l && d(T`The exact result of “${t}” reaches ${m.toPrecision(2)} mm further than this step can.`), e.solidCount(s) !== e.solidCount(o) && n.operation !== "shell" && d(T`The exact result of “${t}” has ${e.solidCount(s)} separate solids, before it there were ${e.solidCount(o)}.`);
  };
  if (n.operation === "fillet" || n.operation === "chamfer") {
    const w = n.operation === "chamfer" ? n.distance2 ?? (n.angle !== void 0 ? p * Math.tan(n.angle * Math.PI / 180) : p) : n.endSize ?? p, v = 2.5 * p * Math.max(p, w) * h;
    return g(r - v, r + v, 0);
  }
  if (n.operation === "shell") {
    const w = f * p, v = p * p * h * 2 + 8 * p ** 3;
    return n.direction === "outward" ? g(0, w + v, p) : g(0, Math.min(r, w + v), 0);
  }
  if (n.operation === "remove-faces" || n.operation === "remove-fillets" || n.operation === "offset-faces") {
    i > 0 || d(T`The exact result of “${t}” has no volume left.`), e.solidCount(s) !== e.solidCount(o) && d(T`The exact result of “${t}” has ${e.solidCount(s)} separate solids, before it there were ${e.solidCount(o)}.`);
    return;
  }
  const M = Math.hypot(...[0, 1, 2].map((w) => a.max[w] - a.min[w])), y = M * Math.tan(Math.abs(p) * Math.PI / 180);
  g(r - f * y, r + f * y, y);
}
const dd = /* @__PURE__ */ new WeakSet(), md = 2e-3, py = (e) => (dd.add(e), e);
function hl(e) {
  const t = ca.get(e);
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
    throw new U("kernel-failure", c);
  }, s = (c, ...l) => {
    const u = e.union(c, ...l);
    if (!l.length)
      return u;
    const f = [c, ...l], h = f.map(n), d = h.reduce((g, M) => g + M, 0), m = Math.max(...h), p = n(u), b = (f.some((g) => dd.has(g)) ? md : 1e-6) * d;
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
const Mc = 16, wc = 2048, dt = (e) => {
  throw new U("unsupported", e);
}, cs = (e) => {
  throw new U("invalid-input", e);
};
function Zo(e, t) {
  t < Mc && dt(`${e} with ${t} segments is ambiguous for an exact kernel (a polygon or a circle?); use ${Mc}+ segments for a true circle, or polygon2d/polyhedron for a polygonal shape.`);
}
const gy = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], vc = (e, t) => {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 4; s++)
      n.push(e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0));
  return n;
}, ys = (e, t) => [0, 1, 2].map((n) => e[n * 4] * t[0] + e[n * 4 + 1] * t[1] + e[n * 4 + 2] * t[2] + e[n * 4 + 3]), Gf = (e) => [1, 0, 0, e[0], 0, 1, 0, e[1], 0, 0, 1, e[2]], by = (e) => [e[0], 0, 0, 0, 0, e[1], 0, 0, 0, 0, e[2], 0];
function gi(e, t) {
  const n = Math.hypot(...e);
  n > 0 || cs("Rotation axis must be non-zero.");
  const [o, s, r] = e.map((u) => u / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), l = 1 - a;
  return [l * o * o + a, l * o * s - c * r, l * o * r + c * s, 0, l * o * s + c * r, l * s * s + a, l * s * r - c * o, 0, l * o * r - c * s, l * s * r + c * o, l * r * r + a, 0];
}
const yy = (e) => vc(gi([0, 0, 1], e[2]), vc(gi([0, 1, 0], e[1]), gi([1, 0, 0], e[0])));
function My(e) {
  const t = Math.hypot(...e);
  t > 0 || cs("Mirror normal must be non-zero.");
  const [n, o, s] = e.map((r) => r / t);
  return [1 - 2 * n * n, -2 * n * o, -2 * n * s, 0, -2 * n * o, 1 - 2 * o * o, -2 * o * s, 0, -2 * n * s, -2 * o * s, 1 - 2 * s * s, 0];
}
function wy(e) {
  const [t, n, o, , s, r, i, , a, c, l] = e, u = Math.max(-1, Math.min(1, (t + r + l - 1) / 2)), f = Math.acos(u);
  if (f < 1e-15)
    return null;
  let h = [c - i, o - a, s - n];
  return Math.hypot(...h) < 1e-9 && (h = [[t + 1, s, a], [n, r + 1, c], [o, i, l + 1]].reduce((m, p) => Math.hypot(...p) > Math.hypot(...m) ? p : m)), { axis: h, degrees: f * 180 / Math.PI };
}
function vy(e) {
  const t = [0, 1, 2].map((i) => [e[i], e[4 + i], e[8 + i]]), n = t.map((i) => Math.hypot(...i));
  n.some((i) => !(i > 1e-12)) && cs("Affine matrix is singular.");
  for (const [i, a] of [[0, 1], [0, 2], [1, 2]]) {
    const c = t[i][0] * t[a][0] + t[i][1] * t[a][1] + t[i][2] * t[a][2];
    Math.abs(c) > 1e-9 * n[i] * n[a] && dt("Affine transforms with shear (non-orthogonal columns) have no exact B-rep lowering here.");
  }
  const o = t[0][0] * (t[1][1] * t[2][2] - t[1][2] * t[2][1]) - t[1][0] * (t[0][1] * t[2][2] - t[0][2] * t[2][1]) + t[2][0] * (t[0][1] * t[1][2] - t[0][2] * t[1][1]), s = [n[0], n[1], o < 0 ? -n[2] : n[2]], r = [0, 1, 2].flatMap((i) => [e[i * 4] / s[0], e[i * 4 + 1] / s[1], e[i * 4 + 2] / s[2], 0]);
  return { scale: s, rotation: r, translate: [e[3], e[7], e[11]] };
}
function pd(e, t, n, o) {
  const s = e.map((i, a) => {
    if (!i)
      return 0;
    const c = o[a] - n[a];
    return c < 1e-12 && cs("Cannot resize a degenerate shape."), i / c;
  }), r = Math.max(...s) || 1;
  return s.map((i, a) => e[a] ? i : t?.[a] ? r : 1);
}
function xy(e, { points: t, bulges: n }) {
  return e.profile.path(t[0], t.map((o, s) => {
    const r = t[(s + 1) % t.length];
    return n[s] ? { kind: "arc", via: kr(o, r, n[s]), to: r } : { kind: "line", to: r };
  }));
}
function $y(e, t) {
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
const Ey = ([e, t], n) => n.reduce((o, [s, r], i) => {
  const [a, c] = n[(i + 1) % n.length];
  return r > t != c > t && e < (a - s) * (t - r) / (c - r) + s ? !o : o;
}, !1);
function Sy(e, t) {
  const n = cp(t).map((o) => {
    const s = o.map((i) => ({ outline: i, depth: o.filter((a) => a !== i && Ey(i.start, a.points)).length })).sort((i, a) => i.depth - a.depth);
    let r;
    for (const { outline: i, depth: a } of s) {
      const c = $y(e, i);
      r = r ? a % 2 ? e.profile.subtract(r, c) : e.profile.union(r, c) : c;
    }
    return r;
  });
  return n.length ? e.profile.union(n[0], ...n.slice(1)) : null;
}
function pn(e, t) {
  switch (t.kind) {
    case "empty":
      return null;
    case "polygon":
      return t.arcs ? xy(e, t.arcs) : e.profile.polygon(t.contours);
    case "circle":
      return Zo("circle2d", t.segments), e.profile.circle(t.radius);
    case "rectangle":
      return e.profile.rectangle(t.size[0], t.size[1], t.center);
    case "move": {
      const n = pn(e, t.profile);
      return n && e.profile.translate(n, t.vector);
    }
    case "rotate": {
      const n = pn(e, t.profile);
      return n && e.profile.rotate(n, t.angle);
    }
    case "scale": {
      const n = pn(e, t.profile);
      return n && e.profile.scale(n, t.vector);
    }
    case "affine": {
      const n = pn(e, t.profile);
      if (!n)
        return null;
      const [o, s, r, i, a, c] = t.matrix, l = Math.hypot(o, i), u = Math.hypot(s, a);
      l > 1e-12 && u > 1e-12 || cs("2D affine matrix is singular."), Math.abs(o * s + i * a) > 1e-9 * l * u && dt("2D affine transforms with shear have no exact lowering here.");
      const f = o * a - s * i;
      return e.profile.translate(e.profile.rotate(e.profile.scale(n, [l, f < 0 ? -u : u]), Math.atan2(i, o) * 180 / Math.PI), [r, c]);
    }
    case "resize": {
      const n = pn(e, t.profile);
      if (!n)
        return null;
      const o = e.profile.bounds(n), s = pd(t.size, t.auto, o.min, o.max);
      return e.profile.scale(n, [s[0], s[1]]);
    }
    case "offset": {
      t.round && Zo("offset2d", t.segments);
      const n = pn(e, t.profile);
      return n && e.profile.offset(n, t.distance, t.round);
    }
    case "text":
      return Sy(e, t);
    case "minkowski":
      return dt("minkowski2d has no exact lowering (planar Minkowski sums of curved profiles are not exposed by this kernel adapter).");
    case "union":
    case "subtract":
    case "intersect":
    case "hull": {
      const n = t.profiles.map((r) => pn(e, r)), o = n.filter((r) => r !== null);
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
      return dt(`Profile '${t.kind}' has no exact lowering.`);
  }
}
function ws(e) {
  switch (e.kind) {
    case "polygon":
      return e.arcs && dt("hull of an extruded outline with arcs has no exact lowering (only straight-edged profiles)."), e.contours.flat();
    case "rectangle": {
      const [t, n] = e.size, o = e.center ? -t / 2 : 0, s = e.center ? -n / 2 : 0;
      return [[o, s], [o + t, s], [o + t, s + n], [o, s + n]];
    }
    case "move":
      return ws(e.profile).map(([t, n]) => [t + e.vector[0], n + e.vector[1]]);
    case "scale":
      return ws(e.profile).map(([t, n]) => [t * e.vector[0], n * e.vector[1]]);
    case "rotate": {
      const t = e.angle * Math.PI / 180, n = Math.cos(t), o = Math.sin(t);
      return ws(e.profile).map(([s, r]) => [n * s - o * r, o * s + n * r]);
    }
    case "affine": {
      const t = e.matrix;
      return ws(e.profile).map(([n, o]) => [t[0] * n + t[1] * o + t[2], t[3] * n + t[4] * o + t[5]]);
    }
    case "union":
    case "hull":
      return e.profiles.flatMap(ws);
    case "empty":
      return [];
    default:
      return dt(`hull of an extruded '${e.kind}' profile has no exact lowering (only straight-edged profiles).`);
  }
}
function xc(e, t, n) {
  const o = (s, r) => xc(r, vc(t, s), n);
  switch (e.kind) {
    case "empty":
      return;
    case "union":
    case "hull":
      for (const s of e.shapes)
        xc(s, t, n);
      return;
    case "move":
      return o(Gf(e.vector), e.shape);
    case "rotate":
      return o(yy(e.vector), e.shape);
    case "scale":
      return o(by(e.vector), e.shape);
    case "mirror":
      return o(My(e.vector), e.shape);
    case "axisRotate":
      return o(gi(e.vector, e.angle), e.shape);
    case "affine":
      return o(e.matrix.slice(0, 12), e.shape);
    case "repeat":
      for (let s = 0; s < e.count; s++)
        o(Gf(e.step.map((r) => r * s)), e.shape);
      return;
    case "box": {
      const [s, r, i] = e.size.map((a) => a / 2);
      for (const a of [-s, s])
        for (const c of [-r, r])
          for (const l of [-i, i])
            n.points.push(ys(t, [a, c, l]));
      return;
    }
    case "polyhedron":
      for (const s of e.points)
        n.points.push(ys(t, s));
      return;
    case "extrude":
      for (const [s, r] of e.points)
        for (const i of [0, e.height])
          n.points.push(ys(t, [s, r, i]));
      return;
    case "profile-extrude": {
      e.twist !== 0 && dt("hull of a twisted extrusion has no exact lowering.");
      for (const [s, r] of ws(e.profile))
        n.points.push(ys(t, [s, r, 0])), n.points.push(ys(t, [s * e.scaleTop[0], r * e.scaleTop[1], e.height]));
      return;
    }
    case "sphere": {
      Zo("sphere", e.segments);
      const s = [0, 1, 2].map((r) => Math.hypot(t[r], t[4 + r], t[8 + r]));
      Math.max(...s) - Math.min(...s) > 1e-12 * Math.max(...s) && dt("hull of a non-uniformly scaled sphere (an ellipsoid) has no exact lowering."), n.spheres.push({ centre: ys(t, [0, 0, 0]), radius: e.radius * s[0] });
      return;
    }
    default:
      dt(`hull of '${e.kind}' has no exact lowering (supported: polyhedral solids, or equal spheres at the corners of a box).`);
  }
}
function Ay(e, t, n) {
  const o = { points: [], spheres: [] };
  for (const m of t)
    xc(m, gy, o);
  if (o.points.length && o.spheres.length && dt("hull mixing spheres and polyhedral solids has no exact lowering."), o.points.length) {
    const m = ph(o.points), p = e.polyhedron(m.points, m.faces);
    return n === void 0 ? p : bb(e, p, o.points, n);
  }
  if (!o.spheres.length)
    return null;
  const s = o.spheres[0].radius;
  o.spheres.some((m) => Math.abs(m.radius - s) > 1e-12 * s) && dt("hull of spheres with different radii has no exact lowering.");
  const r = o.spheres.map((m) => m.centre), i = [0, 1, 2].map((m) => Math.min(...r.map((p) => p[m]))), a = [0, 1, 2].map((m) => Math.max(...r.map((p) => p[m]))), c = a.map((m, p) => m - i[p]), l = 1e-9 * Math.max(1, ...c);
  if (c.every((m) => m <= l))
    return e.translate(n === void 0 ? e.sphere(s) : Xh(e, e.sphere(s), n), i);
  const u = (m) => [m & 1 ? a[0] : i[0], m & 2 ? a[1] : i[1], m & 4 ? a[2] : i[2]];
  (![0, 1, 2, 3, 4, 5, 6, 7].every((m) => r.some((p) => p.every((b, g) => Math.abs(b - u(m)[g]) <= l))) || c.some((m) => m <= l)) && dt("hull of spheres is lowered exactly only when the centres span an axis-aligned box (an all-edge fillet).");
  const h = e.box(c.map((m) => m + 2 * s)), d = e.fillet(h, s, "all");
  return e.translate(n === void 0 ? d : Mb(e, d, n), i.map((m, p) => m + c[p] / 2));
}
function dl(e, t, n) {
  const o = e.profile.bounds(t), s = o.max[0] <= 0;
  o.min[0] < -1e-8 && !s && cs("Revolved profiles must stay on one side of the radial axis.");
  const r = Math.abs(n);
  r > 360 && cs("Revolution angle exceeds 360 degrees.");
  let i = e.revolve(s ? e.profile.scale(t, [-1, 1]) : t, n);
  return s && r !== 360 && (i = e.rotate(i, [0, 0, 1], 180)), i;
}
function Sr(e, t, n) {
  const { scale: o, rotation: s, translate: r } = vy(n);
  let i = o.every((c) => Math.abs(c - 1) < 1e-15) ? t : e.scale(t, o);
  const a = wy(s);
  return a && (i = e.rotate(i, a.axis, a.degrees)), r.some((c) => c !== 0) ? e.translate(i, r) : i;
}
function so(e, t, n) {
  const o = n && ("names" in n ? n : { names: n, at: "", calls: "" }), s = o && `${o.calls}>${Ol(t) ?? ""}`, r = (u) => o && { names: o.names, at: `${o.at}/${u}`, calls: s }, i = (u, f = r(0)) => so(e, u, f), a = o && fl(t).length === 0 ? o.names.prefix(o.at) : void 0, c = (u) => {
    if (a === void 0)
      return u;
    const { faces: f } = e.topology(u), h = Us(s);
    for (const d of f)
      o.names.origins.set(`${a}${d.index}.${f.length}`, `${h}.${d.index}/${f.length}`);
    return Xh(e, u, a);
  }, l = (u) => {
    const f = pn(e, u);
    return f ? e.profile.bounds(f) : void 0;
  };
  switch (t.kind) {
    case "empty":
      return null;
    case "box":
      return c(e.box(t.size));
    case "cylinder":
      return Zo("cylinder", t.segments), c(e.cylinder(t.radius, t.height));
    case "frustum":
      return Zo("frustum", t.segments), c(e.cone(t.bottom, t.top, t.height));
    case "sphere":
      return Zo("sphere", t.segments), c(e.sphere(t.radius));
    case "extrude": {
      const u = e.extrude(e.profile.polygon([t.points]), t.height);
      return a === void 0 ? u : Io(e, u, Vh(t.points), a);
    }
    case "profile-extrude": {
      t.twist !== 0 && dt("Twisted extrusions (extrudeProfile twist) have no exact lowering yet (would need a helical sweep)."), (t.scaleTop[0] !== 1 || t.scaleTop[1] !== 1) && dt("Tapered extrusions (extrudeProfile top scale) have no exact lowering yet (would need a ruled loft).");
      const u = pn(e, t.profile), f = u && e.extrude(u, t.height);
      return f && a !== void 0 ? Io(e, f, qo(t.profile, l), a) : f;
    }
    case "revolve": {
      if (Zo("revolve", t.segments), t.angle === 0)
        return null;
      const u = pn(e, t.profile), f = u && dl(e, u, t.angle);
      return f && a !== void 0 ? hc(e, f, qo(t.profile, l), e.profile.bounds(u).max[0] <= 0, a) : f;
    }
    case "sweep": {
      if (t.profile.kind === "subtract" && br(t.sweep).closed) {
        const [f, ...h] = t.profile.profiles.map((m) => so(e, { ...t, profile: m })), d = h.filter((m) => !!m);
        if (!f || !d.length)
          return f;
        try {
          return e.subtract(f, ...d);
        } catch (m) {
          const { segments: p } = t.sweep.path, { breaks: b, runs: g } = br(t.sweep);
          if (!(m instanceof U) || !b.length || !Fl(t.profile))
            throw m;
          for (const { at: M, segment: y } of g.slice(1)) {
            const w = { ...t.sweep, path: { start: M, segments: [...p.slice(y), ...p.slice(0, y)] } };
            try {
              return e.subtract(f, ...t.profile.profiles.slice(1).map((v) => so(e, { ...t, sweep: w, profile: v })).filter((v) => !!v));
            } catch (v) {
              if (!(v instanceof U))
                throw v;
            }
          }
          throw m;
        }
      }
      const u = pn(e, t.profile);
      return u && Fy(e, u, t.sweep, Fl(t.profile) ? t.profile : void 0, (f) => a === void 0 ? f : Io(e, f, qo(t.profile, l), a));
    }
    case "rib": {
      const u = i(t.shape);
      return u && Wh(e, u, t.rib, (f) => so(e, f));
    }
    case "thread":
      return c(Ib(e, t.thread));
    case "coil": {
      const u = pn(e, t.profile);
      return u && c(Li(e, u, t.coil));
    }
    case "polyhedron": {
      if (t.smooth) {
        const f = Ry(e, t.smooth, t.closest);
        return a === void 0 ? f : Df(e, f, t.closest ?? t.smooth, a);
      }
      if (t.ruled) {
        const f = Iy(e, t.closest ?? t.ruled, t.points, t.faces, t.closest ? "closest" : "authored");
        return a === void 0 ? f : Df(e, f, t.closest ?? t.ruled, a);
      }
      const u = (f) => a === void 0 ? f : gb(e, f, t.points, t.faces, a);
      if (t.faces.length > wc && dt(`A polyhedron of ${t.faces.length} faces exceeds the exact faceted-solid budget (${wc} faces).`), s0(t.points, t.faces)) {
        const f = ph(t.points);
        return u(e.polyhedron(f.points, f.faces));
      }
      return u(e.polyhedron(t.points, t.faces));
    }
    case "union":
    case "subtract":
    case "intersect": {
      const u = ([b, g]) => b.kind === "union" ? b.shapes.flatMap((M, y) => u([M, g && { names: g.names, at: `${g.at}/${y}`, calls: `${g.calls}>${Ol(b) ?? ""}` }])) : [[b, g]], f = t.shapes.map((b, g) => [b, r(g)]), d = (t.kind === "subtract" ? [f[0], ...f.slice(1).flatMap(u)] : f).map(([b, g]) => i(b, g)), m = d.filter((b) => b !== null);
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
      return Ay(e, t.shapes, a);
    case "minkowski":
      return dt("minkowski has no exact lowering (a general Minkowski sum is not a B-rep operation of this adapter; use fillet/offset intent instead).");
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
      return u && Sr(e, u, t.matrix.slice(0, 12));
    }
    case "resize": {
      const u = i(t.shape);
      if (!u)
        return null;
      const f = e.bbox(u);
      return e.scale(u, pd(t.vector, t.auto, f.min, f.max));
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
      return t.kind === "fillet" ? e.fillet(u, t.endSize !== void 0 ? { start: t.size, end: t.endSize } : t.size, d) : t.kind === "chamfer" ? $r(e, u, t.size, d) : e.shell(u, t.size, h ? [h] : []);
    }
    default:
      return dt(`CAD Script '${t.kind}' has no exact lowering.`);
  }
}
function Ty(e, t) {
  let n = 0;
  for (const o of t)
    for (let s = 1; s + 1 < o.length; s++) {
      const r = e[o[0]], i = e[o[s]], a = e[o[s + 1]];
      n += r[0] * (i[1] * a[2] - i[2] * a[1]) - r[1] * (i[0] * a[2] - i[2] * a[0]) + r[2] * (i[0] * a[1] - i[1] * a[0]);
    }
  return n / 6;
}
function Iy(e, t, n, o, s = "authored") {
  const r = e.loft(t.map((c) => ({ profile: e.profile.polygon([c.map((l) => [l[0], l[1]])]), at: [0, 0, c[0][2]] })), s === "closest" ? { ruled: !0, pairing: s } : { ruled: !0 }), i = Ty(n, o), a = e.volume(r);
  if (!(Math.abs(a - i) <= 1e-7 * Math.abs(i)))
    throw r.dispose(), new U("kernel-failure", `The ruled loft's volume ${a} differs from its faceted volume ${i}; the kernel did not keep the vertex correspondence.`);
  return r;
}
const gt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], nt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], vn = (e, t, n) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], jo = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Yn = (e) => {
  const t = Math.hypot(...e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
};
function ky(e) {
  const { path: { start: t, segments: n } } = e, o = [t, ...n.flatMap((i) => i.kind === "arc" ? [i.via, i.to] : [i.to])], s = Math.max(1, ...o.flat().map(Math.abs));
  let r;
  for (let i = 2; i < o.length && !r; i++) {
    const [a, c] = [gt(o[i - 1], o[i - 2]), gt(o[i], o[i - 1])], l = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
    Math.hypot(...l) > 1e-6 * Math.hypot(...a) * Math.hypot(...c) && (r = Yn(l));
  }
  return !r || o.every((i) => Math.abs(nt(gt(i, t), r)) <= 1e-6 * s);
}
const Py = (e) => {
  const t = (n) => !!n && typeof n == "object" && (n.kind === "sweep" && (n.sweep?.path.segments.length ?? 0) > Bi || n.kind === "sweep" && br(n.sweep).breaks.length > 0 || (Array.isArray(n) ? n : Object.values(n)).some(t));
  return t(e);
}, Bi = 6, ts = (e, t, n) => {
  const o = Math.cos(n), s = Math.sin(n), r = jo(t, e), i = nt(t, e) * (1 - o);
  return [e[0] * o + r[0] * s + t[0] * i, e[1] * o + r[1] * s + t[1] * i, e[2] * o + r[2] * s + t[2] * i];
};
function ml(e) {
  let t = [0, 0, 0], n = [1, 0, 0], o = [0, 1, 0], s = [0, 0, 1];
  return e.map((r) => {
    const i = { at: t, u: n, v: o, w: s }, a = r.kind === "arc" ? Qi([...t], { via: [...r.via], to: [...r.to] }) : void 0;
    if (a) {
      const c = Yn(jo(a.x, a.y));
      n = ts(n, c, a.angle), o = ts(o, c, a.angle), s = ts(s, c, a.angle);
    }
    return t = r.to, i;
  });
}
function gd(e, t, n, { at: o, u: s, v: r, w: i }, a = 0) {
  const c = (l) => {
    const u = gt(l, o);
    return [nt(s, u), nt(r, u), nt(i, u)];
  };
  return Sr(e, e.sweep(t, { start: [0, 0, 0], segments: n.map((l) => l.kind === "arc" ? { kind: "arc", via: c(l.via), to: c(l.to) } : { kind: "line", to: c(l.to) }) }, { anchor: "origin", ...a ? { twist: a } : {} }), [s[0], r[0], i[0], o[0], s[1], r[1], i[1], o[1], s[2], r[2], i[2], o[2]]);
}
const bd = (e, t, n, o) => e.sheet.facesOf(t, e.topology(t).faces.flatMap((s, r) => s.surface === "plane" && o.some((i) => Math.abs(nt(s.normal, i.w)) > 1 - 1e-7 && Math.abs(nt(gt(s.point, i.at), i.w)) < 1e-6 && Math.hypot(...gt(s.point, i.at)) <= n) ? [] : [r])), yd = (e, t) => {
  const n = e.profile.bounds(t);
  return 2 * Math.hypot(...[0, 1].map((o) => Math.max(Math.abs(n.min[o]), Math.abs(n.max[o])))) + 1e-6;
};
function Ny(e, t, n, o) {
  const s = ml(n), r = n.length, i = [0];
  n.forEach((h, d) => {
    const m = h.kind === "arc" ? Qi([...s[d].at], { via: [...h.via], to: [...h.to] }) : void 0;
    i.push(i[d] + (m ? m.angle * Math.hypot(...m.x) : Math.hypot(...gt(h.to, s[d].at))));
  });
  const a = Math.max(2, Math.ceil(r / (Bi - 1))), c = Array.from({ length: a + 1 }, (h, d) => Math.round(r * d / a)), l = (h) => -o * i[h] / i[r], u = yd(e, t), f = e.sheet.stitch(c.slice(1).map((h, d) => {
    const m = s[c[d]], p = { ...m, u: ts(m.u, m.w, l(c[d])), v: ts(m.v, m.w, l(c[d])) };
    return bd(e, gd(e, t, n.slice(c[d], h), p, (l(h) - l(c[d])) * 180 / Math.PI), u, [m, s[h % r]]);
  }));
  if (f.kind !== "solid" || e.solidCount(f.solid) !== 1)
    throw new U("kernel-failure", "The pieces of the closed sweep do not fit together.");
  return f.solid;
}
function Md(e, t, n, o) {
  const s = n.length, r = () => e.sweep(t, { start: [0, 0, 0], segments: [...n] }, { anchor: "origin" });
  if (s <= Bi || Math.hypot(...n[s - 1].to) < 1e-6)
    return r();
  const i = ml(n);
  try {
    const a = yd(e, t), c = o ? 1 : Math.ceil((s - 4) / (Bi - 1)), l = [0, 2, ...Array.from({ length: c - 1 }, (h, d) => 2 + Math.round((s - 4) * (d + 1) / c)), s - 2, s], u = l.slice(1).map((h, d) => bd(e, gd(e, t, n.slice(l[d], h), i[l[d]]), a, [...d ? [i[l[d]]] : [], ...h < s ? [i[h]] : []])), f = e.sheet.stitch(u);
    if (f.kind === "solid" && e.solidCount(f.solid) === 1)
      return f.solid;
  } catch (a) {
    if (!(a instanceof U))
      throw a;
  }
  return r();
}
function _y(e) {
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
function wd(e, t, n) {
  if (t.kind === "circle") {
    const r = (i) => [t.radius * Math.cos(i), t.radius * Math.sin(i)];
    return e.profile.path(r(n[0]), n.map((i, a) => {
      const c = n[(a + 1) % n.length];
      return { kind: "arc", via: r((i + (c > i ? c : c + 2 * Math.PI)) / 2), to: r(c) };
    }));
  }
  const [o, ...s] = t.profiles.map((r) => wd(e, r, n));
  return s.length ? t.kind === "union" ? e.profile.union(o, ...s) : t.kind === "intersect" ? e.profile.intersect(o, ...s) : e.profile.subtract(o, ...s) : o;
}
function Cy(e, t, n) {
  try {
    const o = t.map((g) => e.topology(g)), s = t.map(() => /* @__PURE__ */ new Set()), r = (g) => (g || t.length) - 1;
    for (const [g, M] of n.entries())
      if (M)
        for (const y of [r(g), g]) {
          const { at: w, normal: v } = M, $ = (x) => Math.hypot(...gt(x.point, w)), E = o[y].faces.filter((x) => x.surface === "plane" && Math.abs(nt(x.normal, v)) > 1 - 1e-7 && Math.abs(nt(gt(x.point, w), v)) < 1e-4).sort((x, A) => $(x) - $(A));
          if (!E.length)
            return;
          s[y].add(E[0].index);
        }
    const i = t.map((g, M) => e.sheet.facesOf(g, o[M].faces.flatMap((y) => s[M].has(y.index) ? [] : [y.index]))), a = [], c = (g, M) => Math.hypot(...gt(g, M)), l = (g) => g.points[0], u = (g) => g.points[g.points.length - 1], f = (g) => g.points[g.points.length >> 1], h = (g, M) => c(l(g), l(M)) + c(u(g), u(M)), d = (g, M) => c(l(g), u(M)) + c(u(g), l(M)), m = /* @__PURE__ */ new Map(), p = (g) => {
      let M = m.get(g);
      return M || m.set(g, M = e.sheet.topology(g).edges), M;
    };
    for (const [g, M] of n.entries()) {
      if (!M)
        continue;
      const { at: y, normal: w, bend: v, wide: $ } = M, E = i[r(g)], x = i[g], A = (C) => p(C).filter((_) => _.faces.length === 1 && _.points.every((k) => Math.abs(nt(gt(k, y), w)) < 1e-4 && c(k, y) < $)), S = (C, _) => {
        const k = e.sheet.mirror(C, v, y), N = A(k).find((O) => d(_, O) < 1e-4 && c(f(_), f(O)) < 0.1 * _.length && Math.abs(_.length - O.length) < 1e-5 * _.length);
        return N && { body: k, edgeIndices: [N.index] };
      }, I = A(E), P = new Set(A(x));
      if (!I.length || !P.size)
        return;
      if (I.length !== P.size) {
        const C = [I, [...P]].map((_) => _.reduce((k, N) => k + N.length, 0));
        if (Math.abs(C[0] - C[1]) > 1e-5 * C[0])
          return;
        continue;
      }
      for (const C of I) {
        const _ = (z) => c(f(C), f(z)) + Math.min(h(C, z), d(C, z)), k = [...P].reduce((z, R) => _(R) < _(z) ? R : z);
        if (P.delete(k), Math.min(h(C, k), d(C, k)) < 1e-4 && Math.abs(C.length - k.length) <= 1e-5 * C.length)
          continue;
        const N = { body: E, edgeIndices: [C.index] }, O = { body: x, edgeIndices: [k.index] };
        if (h(C, k) < d(C, k)) {
          a.push(e.sheet.ruled(N, O));
          continue;
        }
        const F = S(x, k), D = F ? void 0 : S(E, C);
        if (!F && !D)
          return;
        a.push(e.sheet.ruled(D ?? N, F ?? O));
      }
    }
    const b = e.sheet.stitch([...i, ...a]);
    return b.kind === "solid" ? b.solid : void 0;
  } catch (o) {
    if (o instanceof U)
      return;
    throw o;
  }
}
function Oy(e, t, n, o) {
  const s = br(n), { closed: r } = s, { segments: i } = n.path, a = s.breaks.length > 0, c = r && !s.cornerAtStart ? s.runs.slice(1) : [...s.runs], l = i.length;
  if (r && a && c.length === 1) {
    const [$] = c, E = [...i.slice($.segment), ...i.slice(0, $.segment)], x = E.length >> 1, A = (_) => [nt($.u, _), nt($.v, _), nt($.along, _)], S = (_) => vn(vn(vn([0, 0, 0], $.u, _[0]), $.v, _[1]), $.along, _[2]), I = (_) => A(gt(_, $.at)), P = ml(E.map((_) => _.kind === "arc" ? { kind: "arc", via: I(_.via), to: I(_.to) } : { kind: "line", to: I(_.to) }))[x], C = { segment: ($.segment + x) % l, at: E[x - 1].to, u: S(P.u), v: S(P.v), along: S(P.w), smooth: !0 };
    C.segment > $.segment ? c.push(C) : c.unshift(C);
  }
  const u = e.profile.bounds(t), f = Math.hypot(Math.max(Math.abs(u.min[0]), Math.abs(u.max[0])), Math.max(Math.abs(u.min[1]), Math.abs(u.max[1]))), h = ($, E) => [u.min[0], u.max[0]].flatMap((x) => [u.min[1], u.max[1]].map((A) => vn(vn([0, 0, 0], $, x), E, A))), d = ($) => {
    const { at: E, u: x, v: A, along: S } = c[$], I = c[$].segment || l, P = i[I - 1], C = I > 1 ? i[I - 2].to : n.path.start, _ = P.kind === "arc" ? Qi(C, P) : void 0, k = Yn(_ ? jo(jo(_.x, _.y), gt(P.to, _.centre)) : gt(P.to, C)), N = Math.max(-1, Math.min(1, nt(k, S))), O = Yn([k[0] + S[0], k[1] + S[1], k[2] + S[2]]), F = Yn(jo(k, S)), D = -Math.acos(N), z = (R) => {
      const L = R === "end" ? { at: E, along: k, normal: O } : { at: E, along: vn([0, 0, 0], S, -1), normal: vn([0, 0, 0], O, -1) };
      return c[$].smooth ? { ...L, size: { extra: f, x: [...x], y: [...jo(L.normal, x)], wide: 1.5 * f, high: 1.5 * f, deep: 1.5 * f } } : { ...L, size: lp(L, R === "end" ? h(ts(x, F, D), ts(A, F, D)) : h(x, A)) };
    };
    return { into: k, normal: O, offset: nt(O, E), extra: f * Math.sqrt((1 - N) / (1 + N)) * 1.01 + 0.01, cut: z };
  }, m = ({ at: $, normal: E, size: { x, y: A, wide: S, high: I, deep: P } }) => {
    const C = vn($, E, P / 2);
    return Sr(e, e.box([2 * S, 2 * I, P]), [x[0], A[0], E[0], C[0], x[1], A[1], E[1], C[1], x[2], A[2], E[2], C[2]]);
  }, p = a && o && !s.closing ? c.map(($, E) => E || r ? $.smooth ? $.u : Yn(jo(d(E).into, $.along)) : void 0) : [], b = p.length ? _y(p.flatMap(($, E) => $ && !c[E].smooth ? [Math.atan2(nt($, c[E].v), nt($, c[E].u))] : [])) : void 0, g = c.map(($, E) => {
    const x = E || r ? d(E) : void 0, A = E + 1 < c.length || r ? d((E + 1) % c.length) : void 0, { u: S, v: I, along: P } = $, C = [...i.slice($.segment, c[E + 1]?.segment), ...E === c.length - 1 ? i.slice(0, c[0].segment) : []], _ = C[0], k = C[C.length - 1], N = a ? [x?.cut("begin"), A?.cut("end")] : [], O = N[0]?.size.extra ?? x?.extra ?? 0, F = N[1]?.size.extra ?? A?.extra ?? 0, D = O ? vn($.at, P, -O) : $.at, z = (B) => {
      const j = gt(B, D);
      return [nt(S, j), nt(I, j), nt(P, j)];
    }, R = C.map((B) => {
      const j = z(A && B === k && B.kind === "line" ? vn(B.to, A.into, F) : B.to);
      return B.kind === "arc" ? { kind: "arc", via: z(B.via), to: j } : { kind: "line", to: j };
    });
    for (let B = R.length - 1; B > 0; B--) {
      const [j, X] = [R[B - 1], R[B]], H = R[B - 2]?.to ?? [0, 0, 0];
      j.kind === "line" && X.kind === "line" && nt(Yn(gt(j.to, H)), Yn(gt(X.to, j.to))) > 1 - 1e-9 && R.splice(B - 1, 1);
    }
    x && _.kind === "arc" && R.unshift({ kind: "line", to: z($.at) }), A && k.kind === "arc" && R.push({ kind: "line", to: z(vn(k.to, A.into, F)) });
    let L = Sr(e, Md(e, b ? wd(e, o, b) : t, R, !!o), [S[0], I[0], P[0], D[0], S[1], I[1], P[1], D[1], S[2], I[2], P[2], D[2]]);
    if (a) {
      const B = N.flatMap((j) => j ? [m(j)] : []);
      return py(B.length ? e.subtract(L, ...B) : L);
    }
    return x && (L = e.splitByPlane(L, x.normal, x.offset)[0]), A && (L = e.splitByPlane(L, A.normal, A.offset)[1]), L;
  }), M = g.reduce(($, E) => $ + e.volume(E), 0), y = (a ? md : 1e-6) * M, w = b && Cy(e, g, c.map(($, E) => E || r ? { at: $.at, normal: d(E).normal, bend: p[E], wide: 1.2 * Math.hypot(d(E).extra, f) } : void 0));
  if (w && e.solidCount(w) === 1 && Math.abs(e.volume(w) - M) <= y)
    return w;
  const v = e.union(g[0], ...g.slice(1));
  if (e.solidCount(v) !== 1 || Math.abs(e.volume(v) - M) > y)
    throw new U("kernel-failure", "The parts of the sweep between its corners overlap or do not meet.");
  return v;
}
function Fy(e, t, n, o, s) {
  const r = br(n), i = !!o;
  if (r.breaks.length || r.runs.length > 1 && !ky(n))
    return Oy(e, t, n, o);
  const { origin: a, u: c, v: l, along: u } = r, f = (m) => {
    const p = [m[0] - a[0], m[1] - a[1], m[2] - a[2]], b = (g) => g[0] * p[0] + g[1] * p[1] + g[2] * p[2];
    return [b(c), b(l), b(u)];
  }, h = { start: [0, 0, 0], segments: n.path.segments.map((m) => m.kind === "arc" ? { kind: "arc", via: f(m.via), to: f(m.to) } : { kind: "line", to: f(m.to) }) }, d = r.closing && !i ? Ny(e, t, h.segments, r.closing) : r.runs.length === 1 && !n.twist && n.scale === 1 ? Md(e, t, h.segments, i) : e.sweep(t, h, { anchor: "origin", ...n.twist ? { twist: n.twist } : {}, ...n.scale !== 1 ? { scale: [1, n.scale] } : {} });
  return Sr(e, s(d), [c[0], l[0], u[0], a[0], c[1], l[1], u[1], a[1], c[2], l[2], u[2], a[2]]);
}
function Ry(e, t, n) {
  const o = e.loft((n ?? t).map((i) => ({ profile: e.profile.polygon([i.map((a) => [a[0], a[1]])]), at: [0, 0, i[0][2]] })), n ? { ruled: !1, pairing: "closest" } : { ruled: !1 }), s = ip(ap(t)), r = e.volume(o);
  if (!(Math.abs(r - s) <= 1e-7 * Math.abs(s)))
    throw o.dispose(), new U("kernel-failure", `The smooth loft's volume ${r} differs from the volume ${s} of the surface CAD Script defines; the kernel built another surface.`);
  return o;
}
function Dy(e, t) {
  let n;
  try {
    n = Ji(t).shape;
  } catch (s) {
    throw s instanceof rp ? new U("invalid-input", `CAD Script: ${s.message}`, { cause: s }) : s;
  }
  const o = e.scope(() => so(e, n));
  if (!o)
    throw new U("invalid-input", "The program produces no solid.");
  if (!(e.volume(o) > 0))
    throw o.dispose(), new U("kernel-failure", "The exact result has no positive volume.");
  return o;
}
const zy = (e) => ({ version: 1, language: "brickwright-cad-script", source: e, parameters: {} }), Is = 1048576, pl = 4, vd = Object.freeze({ maxFeatureEdges: 400, maxShellFaces: 160, maxMemoryBytes: 512 * Is, recycleAboveBytes: 192 * Is, requestTimeoutMs: 6e4, maxStepImportBytes: 4 * Is }), Ly = Object.freeze({ maxFeatureEdges: 1e3, maxShellFaces: 500, maxMemoryBytes: 2048 * Is, recycleAboveBytes: 512 * Is, requestTimeoutMs: 12e4, maxStepImportBytes: 16 * Is }), By = Object.freeze({ maxFeatureEdges: 1 / 0, maxShellFaces: 1 / 0, maxMemoryBytes: 1 / 0, recycleAboveBytes: 1 / 0, requestTimeoutMs: 1 / 0, maxStepImportBytes: 1 / 0 });
function Uy(e, t = vd) {
  const n = { ...t };
  for (const o of Object.keys(t)) {
    const s = e?.[o];
    typeof s == "number" && s > 0 && (n[o] = s);
  }
  return Object.freeze(n);
}
function xd(e) {
  const t = e.requestTimeoutMs;
  return Number.isFinite(t) && t > 0 ? Math.max(1, Math.floor(t / 2e3)) : void 0;
}
function $d(e) {
  const t = xd(e);
  return { ...Number.isFinite(e.maxMemoryBytes) && e.maxMemoryBytes > 0 ? { maxMemoryBytes: e.maxMemoryBytes } : {}, ...t !== void 0 ? { guardSeconds: t } : {} };
}
function Zn(e) {
  for (let t = e, n = 0; t && n < 8; t = t.cause, n++) {
    if (typeof WebAssembly < "u" && t instanceof WebAssembly.RuntimeError || t instanceof RangeError && /memory|allocat/i.test(t.message))
      return !0;
    const o = t instanceof Error ? t.message : typeof t == "string" ? t : "";
    if (/\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed/i.test(o))
      return !0;
  }
  return !1;
}
const jy = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
function Gy(e, t) {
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
function Ed(e, t, n = "all") {
  const o = jy(e);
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
    const c = Gy(s, n);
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
  return { edges: i, curvedEdges: a, faces: s.length, weightedEdges: i - a + pl * a };
}
function Sd(e, t, n, o) {
  if (!Number.isFinite(o.maxFeatureEdges) && !Number.isFinite(o.maxShellFaces))
    return;
  const s = Ed(e, t, n);
  if (s) {
    if (t === "shell") {
      if (s.faces > o.maxShellFaces)
        throw new U("unsupported", T`Shelling a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Shell a simpler body, or add the holes after shelling.`);
    } else if (t === "draft") {
      if (s.faces > o.maxShellFaces)
        throw new U("unsupported", T`Drafting a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Draft a simpler body, or add the details after the draft. The model was not changed.`);
    } else if (s.weightedEdges > o.maxFeatureEdges) {
      const r = Math.floor(o.maxFeatureEdges / pl), i = o.maxFeatureEdges;
      throw new U("unsupported", t === "fillet" ? T`Rounding ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.` : T`Beveling ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.`);
    }
    return s;
  }
}
const Vy = 6, Xy = 250, Ui = (e) => e.part ?? e, Hy = /* @__PURE__ */ new Set(["exact-feature", "loft", "surface", "rib"]), Vf = /* @__PURE__ */ new WeakMap();
function Ky(e) {
  const t = Vf.get(e);
  if (t !== void 0)
    return t;
  const n = (s) => typeof s == "string" ? s.length < 4e3 && (s.match(/[a-zA-Z0-9][a-zA-Z0-9_-]*:f\d+/g) ?? []).some((r) => Ju(e, r)) : Array.isArray(s) ? typeof s[0] != "number" && s.some(n) : !!s && typeof s == "object" && !ArrayBuffer.isView(s) && Object.values(s).some(n), o = n(e);
  return Object.isFrozen(e) && Vf.set(e, o), o;
}
const Wy = (e, t) => t == null ? e : { ...e, name: t || null }, Ca = (e, t) => (t ? "named " : "plain ") + e;
function qy(e, t = Xy) {
  const n = /* @__PURE__ */ new Map(), o = e.maxMemoryBytes;
  let s = [], r = 0;
  const i = () => {
    for (const { solid: p } of n.values())
      p.dispose();
    n.clear();
  }, a = {
    key(p, b, g, M) {
      for (let x = g; x !== b; ) {
        const A = p.nodes[x];
        if (A?.kind !== "exact-feature" || Rl(A.operation)) {
          if (p.nodes[b].kind === "exact-feature")
            return;
          break;
        }
        x = A.source;
      }
      if (Ky(p))
        return;
      const y = {};
      let w = !1;
      const v = (x) => {
        if (y[x])
          return;
        const A = p.nodes[x];
        y[x] = A, Hy.has(A.kind) ? w = !0 : us(A).forEach(v);
      };
      let $ = b;
      for (let x = p.nodes[$]; x.kind === "exact-feature"; x = p.nodes[$]) {
        if (Rl(x.operation))
          return;
        const { display: A, ...S } = x;
        y[$] = S, $ = x.source;
      }
      if (v($), w)
        return;
      const E = ea(p);
      return JSON.stringify([M ?? "", Object.keys(y).filter((x) => E.has(x)), Zu({ ...p, id: "", roots: [b], nodes: { ...y, [b]: { ...y[b], transform: Qe() } }, assembly: void 0 }), y[b].transform]);
    },
    find(p, b) {
      const g = (w) => {
        const v = n.get(w);
        return v && (n.delete(w), n.set(w, v)), v;
      }, M = g(Ca(p, b));
      if (M || b)
        return M;
      const y = g(Ca(p, !0));
      return y && { solid: e.nameFaces(y.solid, e.topology(y.solid).faces.map(() => "")), notes: y.notes };
    },
    offer(p, b, g, M, y) {
      const w = Ca(p, b);
      !r || y < t || [...n.values(), ...s.map(([, v]) => v)].some((v) => Ui(v.solid) === Ui(g)) || s.push([w, { solid: g, notes: M }]);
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
      const { result: g } = e.scope(() => ({ result: p(), offered: s.map(([, { solid: y }]) => y) }));
      if (r === 1) {
        for (const [M, y] of s)
          n.get(M)?.solid.dispose(), n.delete(M), n.set(M, y);
        s = [];
        for (const [M, { solid: y }] of n) {
          if (n.size <= Vy)
            break;
          n.delete(M), y.dispose();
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
      let M = b.get(g);
      return M === void 0 && (M = p(g), b.set(g, M)), M;
    } };
  }, u = l((p) => e.topology(p)), f = l((p) => e.volume(p)), h = l((p) => e.bbox(p)), d = (p, b) => {
    const g = e.nameFaces(p, b), M = u.known.get(p), y = f.known.get(p), w = h.known.get(p);
    return g === p || (M && u.known.set(g, { ...M, faces: M.faces.map((v, $) => Wy(v, b[$])) }), y !== void 0 && f.known.set(g, y), w && h.known.set(g, w)), g;
  }, m = Object.fromEntries(Object.entries({ scope: c, topology: u.of, volume: f.of, bbox: h.of, nameFaces: d }).map(([p, b]) => [p, { value: b, enumerable: !0, configurable: !0, writable: !0 }]));
  return { kernel: Object.create(e, m), kept: a };
}
const Rn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], gn = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Nt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Cn = (e) => Math.hypot(e[0], e[1], e[2]), bo = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2] + e.t[n]), Rs = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2]), Xf = (e, t) => ({ r: [0, 1, 2].map((n) => [0, 1, 2].map((o) => e.r[n][0] * t.r[0][o] + e.r[n][1] * t.r[1][o] + e.r[n][2] * t.r[2][o])), t: bo(e, t.t) }), Hf = (e) => {
  const t = [0, 1, 2].map((o) => [0, 1, 2].map((s) => e.r[s][o])), n = [0, 1, 2].map((o) => -(t[o][0] * e.t[0] + t[o][1] * e.t[1] + t[o][2] * e.t[2]));
  return { r: t, t: n };
}, bi = { r: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], t: [0, 0, 0] };
function Yy(e) {
  const { o: t, u: n, v: o } = e.flat, { origin: s, u: r, v: i } = e.frame, a = [0, 1, 2].map((h) => r[h] * n[0] + i[h] * o[0]), c = [0, 1, 2].map((h) => r[h] * n[1] + i[h] * o[1]), l = gn(a, c), u = [0, 1, 2].map((h) => [a[h], c[h], l[h]]), f = Rs({ r: u }, [t[0], t[1], 0]);
  return { r: u, t: Nt(s, f) };
}
function Ad(e) {
  const t = e.r[0][0] + e.r[1][1] + e.r[2][2], n = Math.acos(Math.max(-1, Math.min(1, (t - 1) / 2)));
  if (n < 1e-9)
    return;
  let o = [e.r[2][1] - e.r[1][2], e.r[0][2] - e.r[2][0], e.r[1][0] - e.r[0][1]];
  Cn(o) < 1e-9 && (o = [0, 1, 2].map((g) => [0, 1, 2].map((M) => e.r[M][g] + (M === g ? 1 : 0))).sort((g, M) => Cn(M) - Cn(g))[0]);
  const s = o.map((b) => b / Cn(o)), r = Rn(e.t, s), i = Nt(e.t, s.map((b) => b * r)), a = Math.abs(s[0]) < 0.9 ? gn(s, [1, 0, 0]) : gn(s, [0, 1, 0]), c = a.map((b) => b / Cn(a)), l = gn(s, c), u = Nt(c, Rs(e, c)), f = Nt(l, Rs(e, l)), h = Rn(gn(u, f), s);
  if (Math.abs(h) < 1e-12)
    return;
  const d = Rn(gn(i, f), s) / h, m = Rn(gn(u, i), s) / h;
  return { c: [0, 1, 2].map((b) => c[b] * d + l[b] * m), w: s, angle: n };
}
function Zy(e, t) {
  if (t >= 1)
    return e;
  const n = Ad(e);
  if (!n)
    return { r: bi.r, t: e.t.map((g) => g * t) };
  const { c: o, w: s, angle: r } = n, i = Rn(e.t, s), a = Math.abs(s[0]) < 0.9 ? gn(s, [1, 0, 0]) : gn(s, [0, 1, 0]), c = a.map((g) => g / Cn(a)), l = r * t, u = Math.cos(l), f = Math.sin(l), h = [[0, -s[2], s[1]], [s[2], 0, -s[0]], [-s[1], s[0], 0]], d = [0, 1, 2].map((g) => [0, 1, 2].map((M) => (g === M ? u : 0) + f * h[g][M] + (1 - u) * s[g] * s[M])), p = (Rn(gn(c, Rs(e, c)), s) >= 0 ? 1 : -1) > 0 ? d : [0, 1, 2].map((g) => [0, 1, 2].map((M) => (g === M ? u : 0) - f * h[g][M] + (1 - u) * s[g] * s[M])), b = Nt(o, Rs({ r: p }, o)).map((g, M) => g + s[M] * i * t);
  return { r: p, t: b };
}
function Kf(e, t) {
  const [n, o, s] = t, r = gn(Nt(o, n), Nt(s, n)), i = Cn(r);
  if (i < 1e-12)
    return !1;
  const a = e.map((c) => Rn(Nt(c, n), r) / i);
  return [0, 1, 2].some((c) => {
    const l = (c + 1) % 3;
    if (!(a[c] > 1e-5 && a[l] < -1e-5 || a[c] < -1e-5 && a[l] > 1e-5))
      return !1;
    const u = a[c] / (a[c] - a[l]), f = [0, 1, 2].map((h) => e[c][h] + (e[l][h] - e[c][h]) * u);
    return [[n, o], [o, s], [s, n]].every(([h, d]) => Rn(gn(Nt(d, h), Nt(f, h)), r) > -1e-9 * i);
  });
}
function Wf(e, t, n, o) {
  const s = [];
  for (const i of e) {
    const a = (i[0][0] + i[1][0] + i[2][0]) / 3, c = (i[0][1] + i[1][1] + i[2][1]) / 3, l = (h) => [h[0] + (a - h[0]) * 1e-3, h[1] + (c - h[1]) * 1e-3, 0], u = i.map(l), f = u.map((h) => [h[0] + n[0] * t * 0.999, h[1] + n[1] * t * 0.999, h[2] + n[2] * t * 0.999]);
    s.push(u.map((h) => bo(o, h)), f.map((h) => bo(o, h)));
  }
  const r = s.map((i) => ({ min: [0, 1, 2].map((a) => Math.min(i[0][a], i[1][a], i[2][a])), max: [0, 1, 2].map((a) => Math.max(i[0][a], i[1][a], i[2][a])) }));
  return { faces: s, boxes: r, min: [0, 1, 2].map((i) => Math.min(...r.map((a) => a.min[i]))), max: [0, 1, 2].map((i) => Math.max(...r.map((a) => a.max[i]))) };
}
const Oa = (e, t) => [0, 1, 2].every((n) => e.min[n] <= t.max[n] && t.min[n] <= e.max[n]), qf = (e, t) => Oa(e, t) && e.faces.some((n, o) => Oa(e.boxes[o], t) && t.faces.some((s, r) => Oa(e.boxes[o], t.boxes[r]) && (Kf(n, s) || Kf(s, n))));
function Jy(e, t, n, o = 2e4) {
  const s = e.map(Yy), r = t.map((_) => _.from !== _.to && e[_.from] && e[_.to]), i = e.map(() => -1);
  t.forEach((_, k) => {
    r[k] && i[_.to] < 0 && _.to !== 0 && (i[_.to] = k);
  });
  const a = t.map((_, k) => r[k] ? Xf(Hf(s[_.from]), s[_.to]) : bi), c = e.map((_, k) => {
    const N = Rs(Hf(s[k]), _.frame.n.map((F) => -F)), O = Cn(N) || 1;
    return N.map((F) => F / O);
  }), l = (_) => {
    const k = [];
    for (let N = _, O = 0; i[N] >= 0 && O < 1e3; O++)
      k.unshift(i[N]), N = t[i[N]].from;
    return k;
  }, u = e.map((_, k) => l(k)), f = (_, k, N, O = 1) => u[_].reduce((F, D) => Xf(F, D === N ? Zy(a[D], O) : k.has(D) ? a[D] : bi), bi), h = (_, k) => t.some((N, O) => r[O] && (N.from === _ && N.to === k || N.from === k && N.to === _)), d = e.flatMap((_) => _.triangles.flat()), m = d.length ? Math.hypot(Math.max(...d.map((_) => _[0])) - Math.min(...d.map((_) => _[0])), Math.max(...d.map((_) => _[1])) - Math.min(...d.map((_) => _[1]))) : 100, p = Math.max(m, 20), b = t.map((_, k) => {
    if (!r[k])
      return;
    const N = Ad(a[k]);
    if (!N)
      return;
    const O = e[_.to].triangles.flat(), F = e[_.from].triangles.flat();
    if (!O.length || !F.length)
      return;
    let D = 1 / 0, z = -1 / 0, R = 0, L = 0, B = 0, j = 0;
    for (const ne of O) {
      const be = [ne[0], ne[1], 0], ue = Rn(Nt(be, N.c), N.w);
      ue < D && (D = ue), ue > z && (z = ue), R += ne[0], L += ne[1];
    }
    for (const ne of F)
      B += ne[0], j += ne[1];
    R /= O.length, L /= O.length, B /= F.length, j /= F.length;
    const X = Math.min(1, (z - D) * 0.1);
    if (z - D <= X * 2 + 1e-3)
      return;
    const H = (D + z) / 2, Z = [N.c[0] + N.w[0] * H, N.c[1] + N.w[1] * H, N.c[2] + N.w[2] * H], ae = (ne) => {
      const be = Nt(ne, Z), ue = Rn(be, N.w), Te = Nt(be, N.w.map((fe) => fe * ue)), Be = Cn(Te) || 1;
      return Te.map((fe) => fe / Be);
    }, ce = ae([B, j, 0]), G = ae(bo(a[k], [R, L, 0])), K = [ce[0] + G[0], ce[1] + G[1], ce[2] + G[2]], te = Cn(K), ee = te > 1e-6 ? K.map((ne) => ne / te) : Rn(Nt(bo(a[k], [R, L, 0]), [R, L, 0]), c[_.from]) >= 0 ? c[_.from] : c[_.from].map((ne) => -ne), re = Math.max(n * 2, 0.5), ge = (ne, be) => [N.c[0] + N.w[0] * ne + ee[0] * be, N.c[1] + N.w[1] * ne + ee[1] * be, N.c[2] + N.w[2] * ne + ee[2] * be], Ae = ge(D + X, re), qe = ge(z - X, re), Ge = ge(z - X, re + p), Q = ge(D + X, re + p);
    return [[Ae, qe, Ge], [Ae, Ge, Q]];
  }), g = (_) => {
    const k = _.map((N) => ({ min: [0, 1, 2].map((O) => Math.min(N[0][O], N[1][O], N[2][O])), max: [0, 1, 2].map((O) => Math.max(N[0][O], N[1][O], N[2][O])) }));
    return { faces: _, boxes: k, min: [0, 1, 2].map((N) => Math.min(...k.map((O) => O.min[N]))), max: [0, 1, 2].map((N) => Math.max(...k.map((O) => O.max[N]))) };
  };
  let M = 0;
  function y(_, k) {
    const N = e.map((D, z) => u[z].includes(_));
    let O = 0;
    e.forEach((D, z) => {
      if (!N[z])
        return;
      const R = f(z, k, _, 0), L = f(z, k, _, 1);
      for (const B of D.triangles)
        for (const j of B) {
          const X = [j[0], j[1], 0];
          O = Math.max(O, Cn(Nt(bo(L, X), bo(R, X))));
        }
    });
    const F = Math.max(4, Math.min(48, Math.ceil(O * 1.6 / Math.max(n, 1e-3))));
    for (let D = 1; D <= F; D++) {
      const z = D / F;
      M++;
      const R = e.map((L, B) => Wf(L.triangles, n, c[B], f(B, k, _, z)));
      for (let L = 0; L < e.length; L++)
        if (N[L]) {
          for (let B = 0; B < e.length; B++)
            if (!N[B] && !h(L, B) && qf(R[L], R[B]))
              return B;
        }
    }
    return -1;
  }
  function w(_) {
    const k = /* @__PURE__ */ new Set(), N = [];
    for (const O of _) {
      const F = b[O];
      if (F) {
        const D = e.map((L, B) => Wf(L.triangles, n, c[B], f(B, k, O, 1))), z = f(t[O].from, k, O, 1), R = g(F.map((L) => L.map((B) => bo(z, B))));
        for (let L = 0; L < e.length; L++)
          if (L !== t[O].from && L !== t[O].to && qf(R, D[L])) {
            N.push({ bend: O, region: L });
            break;
          }
      }
      k.add(O);
    }
    return N;
  }
  const v = t.map((_, k) => k).filter((_) => r[_]), $ = [], E = /* @__PURE__ */ new Set();
  let x = !0;
  for (const _ of v) {
    const k = y(_, E);
    if (k >= 0) {
      $.push({ bend: _, region: k }), x = !1;
      break;
    }
    E.add(_);
  }
  if (x) {
    const _ = w(v);
    return { steps: v, blocked: $, ..._.length ? { toolingBlocked: _ } : {} };
  }
  const A = [], S = /* @__PURE__ */ new Set(), I = () => {
    if (A.length === v.length)
      return !0;
    for (const _ of v)
      if (!(S.has(_) || M > o) && !(y(_, S) >= 0)) {
        if (S.add(_), A.push(_), I())
          return !0;
        S.delete(_), A.pop();
      }
    return !1;
  };
  if (I()) {
    const _ = w(A);
    return { steps: [...A], blocked: $, ..._.length ? { toolingBlocked: _ } : {} };
  }
  const P = new Set(v), C = [];
  for (const _ of v) {
    P.delete(_);
    const k = y(_, P);
    k >= 0 && C.push({ bend: _, region: k }), P.add(_);
  }
  return { blocked: C.length ? C : $ };
}
const Y = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], le = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], ie = (e, t) => le(e, t, -1), Ve = (e, t) => [e[0] * t, e[1] * t, e[2] * t], At = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], un = (e) => Math.hypot(e[0], e[1], e[2]), ft = (e) => Ve(e, 1 / (un(e) || 1)), Zt = Math.PI / 180, $e = (e) => {
  throw new U("invalid-input", e);
}, Ot = /* @__PURE__ */ new WeakMap(), Qy = (e) => Ot.get(e);
function ro(e, t) {
  const n = e && Ot.get(e);
  return n && e !== t && Ot.set(t, n), t;
}
function Yf(e, t, n, o, s = 1) {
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
function e2(e, t) {
  const n = Ot.get(e)?.bends.find((o) => o.feature === t);
  return n && { radius: n.radius, kFactor: n.kFactor, kSource: n.din ? "din6935" : "feature", allowance: n.allowance, ...n.position ? { bendPosition: n.position, cutBack: n.cutBack ?? 0 } : {} };
}
const Rr = (e, t, n) => [e.o[0] + t * e.u[0] + n * e.v[0], e.o[1] + t * e.u[1] + n * e.v[1]], Ds = (e, t, n) => [t * e.u[0] + n * e.v[0], t * e.u[1] + n * e.v[1]], zs = (e, t) => {
  const n = ie(t, e.origin);
  return [Y(n, e.u), Y(n, e.v)];
}, $c = (e, t, n) => le(le(e.origin, e.u, t), e.v, n), Po = (e) => Ot.get(e) ?? $e(T("This body is not sheet metal. Make a sheet of a flat plate first (sheetmetal plate).")), yn = (e, t, n) => Math.abs(e - t) <= 1e-6 * Math.max(1, n);
function t2(e, t, n) {
  const o = () => $e(T("A sheet is a flat plate of one thickness: extrude a closed sketch, and round or bevel its edges after bending."));
  if (e.solidCount(t) !== 1)
    return $e(T("A sheet is one piece; this body has several."));
  const { faces: s } = e.topology(t), r = s.filter((g) => g.surface === "plane").sort((g, M) => M.area - g.area)[0];
  if (!r)
    return o();
  const i = s.filter((g) => g.surface === "plane" && Y(g.normal, r.normal) < -1 + 1e-9 && yn(g.area, r.area, r.area)).sort((g, M) => Y(ie(r.point, M.point), r.normal) - Y(ie(r.point, g.point), r.normal))[0], a = i ? Y(ie(r.point, i.point), r.normal) : 0;
  if (!i || !(a > 0) || !yn(e.volume(t), a * r.area, a * r.area))
    return o();
  const c = [0, 1, 2].reduce((g, M) => Math.abs(r.normal[M]) > Math.abs(r.normal[g]) + 1e-9 ? M : g, 0), l = r.normal[c] > 0 ? r : i, u = l === r ? i : r, f = ft(l.normal);
  if (!l.name || !u.name)
    return o();
  const h = c === 0 ? [0, 1, 0] : [1, 0, 0], d = ft(le(h, f, -Y(h, f))), m = c === 2 ? [0, 1, 0] : [0, 0, 1], p = ft(le(le(m, f, -Y(m, f)), d, -Y(m, d))), b = e.nameFaces(t, s.map(() => null));
  return Ot.set(b, { thickness: a, radius: n.size, kFactor: n.kFactor ?? Qu, regions: [{ feature: "", a: l.name, b: u.name, frame: { origin: Ve(f, Y(f, l.point)), u: d, v: p, n: f }, flat: { o: [0, 0], u: [1, 0], v: [0, 1] } }], bends: [] }), b;
}
function gl(e, t, n, o) {
  const s = n.radius ?? t.radius, r = n.kFactor ?? t.kFactor, { thickness: i } = t;
  s >= qa || $e(T`The inside radius of a bend must be at least ${qa} mm.`);
  const a = r === "din6935" ? (e.sheetMetal.bendAllowance(90, { radius: s, thickness: i, kFactor: "din6935" }) / (90 * Zt) - s) / i : r;
  return { angle: o, radius: s, kFactor: a, din: r === "din6935", allowance: o * Zt * (s + a * i) };
}
const _e = (e) => String(Number(e.toFixed(3)));
function bl(e, t) {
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
const yl = (e, t, n) => {
  const o = e.bbox(t), s = e.bbox(n);
  if ([0, 1, 2].some((i) => o.max[i] <= s.min[i] || s.max[i] <= o.min[i]))
    return 0;
  const r = e.intersect(t, n);
  return Math.abs(e.volume(r));
};
function wn(e, t, { u: n, v: o }, s) {
  const r = At(n, o), i = [[n[0], o[0], r[0]], [n[1], o[1], r[1]], [n[2], o[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.max(-1, Math.min(1, (a - 1) / 2)), l = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]], u = un(l) / 2;
  let f = t;
  if (u > 1e-12)
    f = e.rotate(f, ft(l), Math.atan2(u, c) / Zt);
  else if (c < 0) {
    const h = [0, 1, 2].reduce((m, p) => i[p][p] > i[m][m] ? p : m, 0), d = [0, 1, 2].map((m) => (i[m][h] + (h === m ? 1 : 0)) / 2);
    f = e.rotate(f, ft(d), 180);
  }
  return e.translate(f, [s[0], s[1], s[2]]);
}
function n2(e, t, n) {
  const o = Mn(e, t, { tolerance: 0.02, angleDeg: 10, faces: !0 });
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
    const [c, l, u] = a.p, f = At(ie(l, c), ie(u, c)), h = un(f);
    if (h < 1e-12)
      return !1;
    const d = i.p.map((m) => Y(ie(m, c), f) / h);
    return [0, 1, 2].some((m) => {
      const p = (m + 1) % 3, b = d[m], g = d[p];
      if (!(b > 1e-5 && g < -1e-5 || b < -1e-5 && g > 1e-5))
        return !1;
      const M = le(i.p[m], ie(i.p[p], i.p[m]), b / (b - g));
      return [[c, l], [l, u], [u, c]].every(([y, w]) => Y(At(ie(w, y), ie(M, y)), f) >= 0);
    });
  };
  return s[0].some((i) => s[1].some((a) => [0, 1, 2].every((c) => i.min[c] < a.max[c] && a.min[c] < i.max[c]) && (r(i, a) || r(a, i))));
}
const Td = (e, t, n) => e.name === t.name && e.surface === t.surface && yn(e.area, t.area, e.area) && (e.surface !== "plane" ? yn(e.radius ?? 0, t.radius ?? 0, n) : Y(e.normal, t.normal) > 1 - 1e-9 && Math.abs(Y(ie(e.point, t.point), e.normal)) < 1e-6 * Math.max(1, n)), Ls = (e) => e.edges.reduce((t, n) => n.points.reduce((o, s) => Math.max(o, Math.abs(s[0]), Math.abs(s[1]), Math.abs(s[2])), t), 1);
function la(e, t, n, o, s) {
  const r = n.faces.filter((i, a) => !co(s[a] ?? i.name)).sort((i, a) => i.point[0] - a.point[0] || i.point[1] - a.point[1] || i.point[2] - a.point[2]);
  return r.forEach((i, a) => {
    s[i.index] = Gt(o, `w${a}.${r.length}`);
  }), e.nameFaces(t, s);
}
function Zf(e, t, n) {
  const o = t.edges[n], s = o.faces.map((l) => t.faces[l].name), r = e.regions.findIndex((l) => s.includes(l.a) || s.includes(l.b)), i = e.regions[r], a = i && o.faces.find((l) => [i.a, i.b].includes(t.faces[l].name)), c = o.faces.find((l) => l !== a);
  return !i || a === void 0 || c === void 0 || o.curve !== "line" || Math.abs(Y(t.faces[c].normal, t.faces[a].normal)) > 1e-6 || t.faces[c].surface !== "plane" ? $e(T("A flange stands on a straight edge between a flat side of the sheet and its rim. Choose such an edge.")) : { p: o.points[0], q: o.points.at(-1), region: r, top: t.faces[a].name === i.a };
}
function ns(e, t, n, o = [0, 0, 0]) {
  const s = ft(ie(n.q, n.p)), r = le(n.p, o), i = n.top ? t.regions[n.region].a : t.regions[n.region].b, a = (c) => un(At(ie(c, r), s)) < 1e-5 * Math.max(1, un(r));
  return e.edges.flatMap((c) => c.curve === "line" && c.faces.some((l) => e.faces[l].name === i && e.faces[l].surface === "plane") && a(c.points[0]) && a(c.points.at(-1)) ? [{ index: c.index, p: c.points[0], q: c.points.at(-1) }] : []);
}
function o2(e, t) {
  const n = [], o = [], s = (i) => o[i] === i ? i : o[i] = s(o[i]), r = (i) => {
    const a = n.findIndex((c) => un(ie(c, i)) < 1e-6 * Math.max(1, un(i)));
    return a >= 0 ? a : (n.push(i), o.push(n.length - 1), n.length - 1);
  };
  for (const i of e.edges)
    i.faces.includes(t) && (o[s(r(i.points[0]))] = s(r(i.points.at(-1))));
  return new Set(o.map((i, a) => s(a))).size;
}
function Id(e, t, n, o, s, r, i) {
  const a = Po(n), c = e.topology(n), l = 4 * Ls(c), u = ft(ie(s.q, s.p)), f = At(r, u), h = (N) => Y(ie(N, s.p), r), d = Ve(le(s.p, s.q), 0.5), m = s.top ? a.regions[s.region].a : a.regions[s.region].b, p = (N, O) => wn(e, e.translate(e.extrude(e.profile.polygon([[[N[0], N[1]], [O[0], N[1]], [O[0], O[1]], [N[0], O[1]]]]), O[2] - N[2]), [0, 0, N[2]]), { u: r, v: u, origin: le(s.p, [0, 0, 0]) }, s.p), b = e.components(e.intersect(n, p([-i, -l, -l], [1, l, l]))), g = b.find((N) => ns(e.topology(N), a, s).some((O) => Y(ie(O.p, d), u) * Y(ie(O.q, d), u) <= 0));
  if (!g)
    throw new U("kernel-failure", T("The sheet could not be cut back for this bend. The model was not changed."));
  const M = e.topology(g), y = M.edges.flatMap((N) => N.points), w = new Set(M.faces.map((N) => N.name)), v = () => $e(T`The outside size can only stay if the sheet is cut back by ${_e(i)} mm for this bend, and there is not that much sheet here. Bend it at the edge (position edge), or use a smaller radius or angle.`);
  for (const N of a.bends)
    if ((w.has(N.inner) || w.has(N.outer)) && Math.abs(Y(N.along, r)) < 1 - 1e-7)
      return Math.abs(Y(N.along, r)) < 1e-7 ? $e(T`The outside size can only stay if the sheet is cut back by ${_e(i)} mm, and the bend of ${t.nodes[N.feature]?.name ?? N.feature} lies there. Bend it at the edge (position edge), or use a smaller radius or angle.`) : $e(T`This flange meets ${t.nodes[N.feature]?.name ?? N.feature} at a corner that is not square. There the outside size cannot be kept yet. At corners under 90° both can bend at the edge (position edge); at wider ones flanges side by side are not possible yet.`);
  if (y.some((N) => h(N) > 1e-5))
    return $e(T`Beside this bend the sheet stands still, so it would tear. Cut a slot at both ends of the bend first, from the edge to at least ${_e(i)} mm past where the bend starts, or bend along a whole side.`);
  const $ = (N) => {
    const O = N.map((F) => F.name?.split("/").pop().split(":")[0]).map((F) => F && t.nodes[F]).find((F) => F && F.kind === "exact-feature");
    return $e(T`${O ? O.name : T("A hole")} lies where this flange bends, because the outside size stays and the sheet is cut back by ${_e(i)} mm. Move it, or bend at the edge (position edge).`);
  }, E = M.faces.filter((N) => i2(t, N.name) === "cutout"), x = b.length === 1 ? p([-i, Math.min(...y.map((N) => Y(ie(N, s.p), u))) - 1, Math.min(...y.map((N) => Y(ie(N, s.p), f))) - 1], [1, Math.max(...y.map((N) => Y(ie(N, s.p), u))) + 1, Math.max(...y.map((N) => Y(ie(N, s.p), f))) + 1]) : g;
  if (ns(M, a, s).length > 1 || M.faces.some((N) => N.name === m && N.surface === "plane" && o2(M, N.index) > 1))
    return $(E);
  let A;
  try {
    A = e.subtract(n, x);
  } catch {
    return v();
  }
  if (!(e.volume(A) > 1e-6) || e.solidCount(A) !== 1)
    return v();
  const S = e.topology(A), I = ns(S, a, s, Ve(r, -i));
  if (!I.length)
    return v();
  if (I.length > 1)
    return $(E);
  const P = (N, O) => new Set(N.edges.filter((F) => F.faces.includes(O)).flatMap((F) => F.faces).filter((F) => F !== O).map((F) => N.faces[F].name)), C = (N, O) => N.faces.filter((F) => F.surface === "plane" && Y(F.normal, r) > 1 - 1e-7 && Math.abs(h(F.point) - O) < 1e-5), _ = C(c, 0).map((N) => ({ name: N.name, next: P(c, N.index) })), k = S.faces.map(() => null);
  for (const N of C(S, -i)) {
    const O = P(S, N.index);
    let F = null, D = 0;
    for (const z of _) {
      const R = [...z.next].filter((L) => L && O.has(L)).length;
      R > D && (D = R, F = z.name);
    }
    F && (k[N.index] = F);
  }
  return ro(n, la(e, A, S, o, k));
}
function s2(e, t) {
  const n = _d(e, e.nodes[t]?.source ?? ""), o = n.map((c) => e.nodes[c]);
  let s = -1;
  o.forEach((c, l) => {
    c?.kind === "exact-feature" && r2(c.operation) && (s = l);
  });
  const r = (c) => c?.kind === "exact-feature" && (c.operation === "fillet" || c.operation === "chamfer") || c?.kind === "boolean" && c.operation === "subtract", i = s < 0 ? [] : o.slice(s + 1), a = [...i].reverse().find((c) => c && !r(c)) ?? i[0];
  a && $e(T`${a.name} broke the sheet: after it the body is no longer one sheet of one thickness. Cut sheet metal with Cut-out (sheetmetal cut), straight through a flat part of the sheet, then ${e.nodes[t]?.name ?? t} can follow.`);
}
const r2 = (e) => e === "sheet" || e === "flange" || e === "bend" || e === "cutout", i2 = (e, t) => {
  const n = t ? e.nodes[t.split("/").pop().split(":")[0]] : void 0;
  return n?.kind === "exact-feature" ? n.operation : void 0;
};
function a2(e, t, n, o, s, r, i) {
  const a = Po(n), { thickness: c } = a, l = s.angle, u = gl(e, a, s, l), { radius: f, allowance: h } = u, d = a.regions[r.region], m = (f + c) * Math.tan(l * Zt / 2), p = s.size;
  if (p <= m + 1e-6 && $e(T`This flange must be longer than ${_e(m)} mm: that much of its length is the bend itself (radius ${_e(f)}, thickness ${_e(c)}, ${_e(l)}°).`), s.inset)
    return Pd(e, t, n, o, s, r, i, { steps: [{ arc: l, r: f }, { line: p - m }], reach: s.bendPosition === "inward" ? m : 0, kind: "flange", inset: s.inset, ...s.relief ? { relief: s.relief } : {}, setback: m });
  const b = () => $e(T("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), g = e.topology(n), [M, ...y] = ns(g, a, r).filter((de) => [de.p, de.q].every((Mt) => Y(ie(Mt, r.p), ie(Mt, r.q)) < 1e-6));
  if (!M || y.length)
    return b();
  const w = ft(g.edges[M.index].faces.map((de) => g.faces[de]).find((de) => de.name !== d.a && de.name !== d.b).normal), v = s.bendPosition === "inward", $ = v ? Id(e, t, n, o, { ...r, p: M.p, q: M.q }, w, m) : n, E = v ? e.topology($) : g, x = v ? ns(E, a, { ...r, p: M.p, q: M.q }, Ve(w, -m))[0] : M;
  if (!x)
    return b();
  const A = x.index;
  let [S, I] = [x.p, x.q];
  const P = ft(ie(I, S)), C = Y(P, d.frame.u), _ = Y(P, d.frame.v);
  (Math.abs(C) > 1e-9 ? C < 0 : _ < 0) && ([S, I] = [I, S]);
  const k = ft(ie(I, S)), N = un(ie(I, S)), O = r.top ? d.frame.n : Ve(d.frame.n, -1), F = Y(ie(S, d.frame.origin), k), D = Math.cos(l * Zt), z = Math.sin(l * Zt), R = le(Ve(w, D), O, z), L = le(Ve(O, D), w, -z), B = le(S, O, f), j = le(B, L, -(r.top ? f : f + c)), X = { origin: le(j, R, -m), u: k, v: R, n: r.top ? L : Ve(L, -1) }, H = { ...X, origin: le(X.origin, k, -F) }, Z = Math.min(1e-3, c / 100), ae = e.translate(e.extrude(e.profile.polygon([[[Z, m + Z], [N - Z, m + Z], [N - Z, p - Z], [Z, p - Z]]]), c - 2 * Z), [0, 0, Z]), ce = Y(At(X.u, X.v), X.n) > 0 ? Ve(X.n, -c) : [0, 0, 0];
  p - m > 2 * Z && N > 2 * Z && yl(e, wn(e, ae, X, le(X.origin, ce)), $) > 1e-6 && $e(T("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  let G;
  try {
    G = e.sheetMetal.flange($, [A], p, { radius: f, angle: l, kFactor: u.kFactor });
  } catch (de) {
    return /holds more than the sheet/i.test(de instanceof Error ? de.message : "") ? $e(T("Another bend or flange reaches beside this edge. At a corner wider than 90° leave a gap between the two flanges: an inset of at least 0.05 mm at that end (--inset).")) : bl(de, h);
  }
  const K = e.volume(G) - e.volume($), te = N * c * (p - m + l * Zt * (f + c / 2));
  if (Math.abs(K - te) > 1e-5 * te)
    throw new U("kernel-failure", T`The exact kernel built a flange of ${_e(K)} mm³ instead of ${_e(te)} mm³. The model was not changed.`);
  const ee = e.topology(G), re = Ls(ee), ge = Gt(o, `fbi${i}`), Ae = Gt(o, `fbo${i}`), qe = ee.faces.map((de) => {
    if (E.faces.some((se) => Td(se, de, re)))
      return null;
    const Mt = (se) => Gt(o, se + i), It = (se, De) => de.surface === "plane" && Y(de.normal, se) > 1 - 1e-7 && Math.abs(Y(ie(de.point, De), se)) < 1e-5 * re;
    if (de.surface === "cylinder")
      return yn(de.radius ?? 0, f, re) ? ge : yn(de.radius ?? 0, f + c, re) ? Ae : null;
    const mt = le(B, L, -f);
    if (It(L, mt))
      return Mt("fi");
    if (It(Ve(L, -1), le(B, L, -(f + c))))
      return Mt("fo");
    if (It(R, le(H.origin, R, p)))
      return Mt("fe");
    const tt = It(Ve(k, -1), S) ? "s" : It(k, I) ? "z" : void 0, q = ee.edges.filter((se) => se.faces.includes(de.index)).flatMap((se) => se.faces).map((se) => ee.faces[se]).filter((se) => se.surface === "cylinder");
    return tt ? Mt([f, f + c].every((se) => q.some((De) => yn(De.radius ?? 0, se, re))) ? `fb${tt}` : `f${tt}`) : null;
  }), Ge = la(e, G, ee, o, qe), Q = d.flat, ne = zs(d.frame, S), be = Rr(Q, ne[0], ne[1]), ue = Ds(Q, Y(k, d.frame.u), Y(k, d.frame.v)), Te = Ds(Q, Y(w, d.frame.u), Y(w, d.frame.v)), Be = h - m, fe = Gt(o, `fi${i}`), et = Gt(o, `fo${i}`);
  return Ot.set(Ge, {
    ...a,
    regions: [...a.regions, { feature: o, a: r.top ? fe : et, b: r.top ? et : fe, frame: H, flat: { o: [be[0] + Te[0] * Be - ue[0] * F, be[1] + Te[1] * Be - ue[1] * F], u: ue, v: Te } }],
    bends: [...a.bends, { feature: o, inner: ge, outer: Ae, ...u, position: s.bendPosition, cutBack: s.bendPosition === "inward" ? m : 0, axis: B, along: k, start: Ve(O, -1), out: w, from: r.region, to: a.regions.length, strip: { o: be, u: ue, v: Te, from: 0, to: N }, up: r.top }]
  }), Ge;
}
const Ec = (e, t) => [e[0] * Math.cos(t) - e[1] * Math.sin(t), e[0] * Math.sin(t) + e[1] * Math.cos(t)];
function Ml(e, t) {
  let n = [0, 0], o = [1, 0];
  const s = [];
  for (const r of e) {
    const i = [-o[1], o[0]];
    if ("line" in r) {
      s.push({ start: n, d: o, left: i, line: r.line }), n = [n[0] + o[0] * r.line, n[1] + o[1] * r.line];
      continue;
    }
    const a = r.arc > 0, c = a ? r.r : r.r + t, l = a ? [n[0] + i[0] * c, n[1] + i[1] * c] : [n[0] - i[0] * c, n[1] - i[1] * c], u = r.arc * Zt;
    s.push({ start: n, d: o, left: i, arc: { center: l, sweep: u, r: r.r, ref: c } });
    const f = Ec([n[0] - l[0], n[1] - l[1]], u);
    n = [l[0] + f[0], l[1] + f[1]], o = Ec(o, u);
  }
  return { pieces: s, end: n, d: o };
}
function wl(e, { pieces: t }, n) {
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
      const b = Ec([m[0] - l[0], m[1] - l[1]], u * p);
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
function c2(e, t) {
  const { hem: n, size: o, gap: s = 0, angle: r = 180 } = e;
  if (n === "single" || n === "double") {
    const d = s / 2, m = d + t, p = n === "single" ? o - m : o - 2 * m;
    return p > 1e-6 || $e(n === "single" ? T`This hem must be longer than ${_e(m)} mm: that much of its length is the fold (gap ${_e(s)}, thickness ${_e(t)}).` : T`This double hem must be longer than ${_e(2 * m)} mm: that much of its length are its two folds (gap ${_e(s)}, thickness ${_e(t)}).`), { steps: n === "single" ? [{ arc: 180, r: d }, { line: p }] : [{ arc: 180, r: d }, { line: p }, { arc: -180, r: d }, { line: p + m }], reach: m };
  }
  const i = o, a = i + t;
  if (n === "rolled")
    return { steps: [{ arc: r, r: i }], reach: a };
  const c = r * Zt, l = i - i * Math.cos(c), u = i - (i + t) * Math.cos(c), f = Math.min(l, u), h = (f - s) / -Math.sin(c);
  return s < 1e-3 && $e(T("A teardrop hem needs a gap between its end and the sheet, at least 0.001 mm: touching, it would not be one solid.")), h > 1e-6 || $e(T`At ${_e(r)}° the end of this teardrop hem is closer than ${_e(s)} mm to the sheet already. Turn it less or make the gap smaller.`), { steps: [{ arc: r, r: i }, { line: h }], reach: a };
}
function l2(e, t, n, o, s, r, i) {
  const { steps: a, reach: c } = c2(s, Po(n).thickness);
  return Pd(e, t, n, o, s, r, i, { steps: a, reach: c, kind: "hem" });
}
function f2(e, t, n, o, s) {
  s.kind === "round" && $e(T("A corner relief is rectangular or tear: a round one would have to be wrapped onto the bends, and the exact kernel cannot cut that so that the part still lays flat."));
  const r = Po(n), { thickness: i } = r, a = r.bends.filter((d) => d.feature === o), c = s.kind === "tear" ? kd / 2 : s.size < 0 ? i : s.size;
  let l = n, u = 0;
  const f = /* @__PURE__ */ new Set(), h = Math.min(0.01, i / 50);
  for (const d of a)
    for (const m of r.bends) {
      if (d === m || d.from !== m.from)
        continue;
      const p = [r.bends.indexOf(d), r.bends.indexOf(m)].sort().join();
      if (f.has(p) || (f.add(p), Math.abs(Y(d.along, m.along)) > 1 - 1e-6))
        continue;
      const { frame: b } = r.regions[d.from], g = (j) => le(j.axis, j.start, j.radius), M = zs(b, g(d)), y = zs(b, g(m)), w = [Y(d.along, b.u), Y(d.along, b.v)], v = [Y(m.along, b.u), Y(m.along, b.v)], $ = w[0] * v[1] - w[1] * v[0];
      if (Math.abs($) < 1e-9)
        continue;
      const E = ((y[0] - M[0]) * v[1] - (y[1] - M[1]) * v[0]) / $, x = [M[0] + w[0] * E, M[1] + w[1] * E], A = (j) => Y(ie($c(b, x[0], x[1]), j.axis), j.along), S = (j) => Math.min(Math.abs(A(j) - j.strip.from), Math.abs(A(j) - j.strip.to)) <= c + 2 * (Math.max(d.radius, m.radius) + i) + 1e-6;
      if (!S(d) || !S(m))
        continue;
      const I = [], P = (j) => {
        const X = [Y(j.out, b.u), Y(j.out, b.v)];
        return [-X[0], -X[1]];
      }, C = P(m), _ = P(d), k = [w[0] * (Y(C, w) >= 0 ? 1 : -1), w[1] * (Y(C, w) >= 0 ? 1 : -1)], N = [v[0] * (Y(_, v) >= 0 ? 1 : -1), v[1] * (Y(_, v) >= 0 ? 1 : -1)], O = x, F = c, D = [O, [O[0] + k[0] * F, O[1] + k[1] * F], [O[0] + (k[0] + N[0]) * F, O[1] + (k[1] + N[1]) * F], [O[0] + N[0] * F, O[1] + N[1] * F]], z = Y(At(b.u, b.v), b.n) > 0, R = i + 2 * h;
      I.push(wn(e, e.translate(e.extrude(e.profile.polygon([D.map((j) => [j[0], j[1]])]), R), [0, 0, z ? -i - h : -h]), b, b.origin));
      for (const [j, X] of [[d, k], [m, N]]) {
        const H = j.angle, Z = Ve(j.start, -1), ae = j.out, ce = At(ae, Z), G = A(j), K = Math.sign(X[0] * Y(j.along, b.u) + X[1] * Y(j.along, b.v)) || 1, te = G, ee = G + K * c, re = Math.min(0.5, H / 10), ge = e.extrude(wl(e, Ml([{ arc: H + re, r: j.radius - h }], i + 2 * h), i + 2 * h), c), Ae = le(le(j.axis, j.start, j.radius - h), j.along, Y(ce, j.along) > 0 ? Math.min(te, ee) : Math.max(te, ee));
        I.push(e.rotate(wn(e, ge, { u: ae, v: Z }, Ae), [j.along[0], j.along[1], j.along[2]], -re * (Y(At(j.start, j.out), j.along) > 0 ? 1 : -1), [j.axis[0], j.axis[1], j.axis[2]]));
      }
      const L = e.volume(l), B = e.subtract(l, ...I);
      e.solidCount(B) !== 1 && $e(T("This corner relief would cut the sheet apart. Make it smaller.")), L - e.volume(B) > 1e-9 && (l = ro(n, B), u++);
    }
  return u || $e(T("There is no corner here where this flange meets another: a corner relief needs two bends whose lines meet at their ends.")), l;
}
const kd = 0.1;
function Pd(e, t, n, o, s, r, i, a) {
  const c = Po(n), { thickness: l } = c, u = c.regions[r.region], { steps: f, reach: h, kind: d } = a, m = d === "hem", p = () => $e(m ? T("An earlier hem of this feature took an edge away. Give the edges to separate hem features.") : T("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), b = e.topology(n), [g, ...M] = ns(b, c, r).filter((Q) => [Q.p, Q.q].every((ne) => Y(ie(ne, r.p), ie(ne, r.q)) < 1e-6));
  if (!g || M.length)
    return p();
  const y = ft(b.edges[g.index].faces.map((Q) => b.faces[Q]).find((Q) => Q.name !== u.a && Q.name !== u.b).normal);
  let w, v, $;
  const E = (Q, ne) => {
    const be = ft(ie(ne, Q)), ue = Y(be, u.frame.u), Te = Y(be, u.frame.v);
    return (Math.abs(ue) > 1e-9 ? ue < 0 : Te < 0) ? [ne, Q] : [Q, ne];
  }, [x, A] = a.inset ?? [0, 0];
  if (a.inset) {
    [v, $] = E(g.p, g.q);
    const Q = un(ie($, v));
    if (Q - x - A > 1e-3 || $e(T`This edge is ${_e(Q)} mm long: there is nothing left of it between the two insets.`), w = n, h > 0) {
      const ne = a.relief ?? { kind: "rectangular", width: -1, depth: -1 }, be = ne.kind === "tear" ? kd : ne.width < 0 ? l : ne.width, ue = ne.kind === "tear" ? 0 : ne.depth < 0 ? l : ne.depth, Te = x > 1e-9 ? x - be : -1, Be = Q - A + (A > 1e-9 ? be : 1), fe = [e.profile.polygon([[[-h, Te], [1, Te], [1, Be], [-h, Be]]])];
      for (const [It, mt, tt] of [[x, x - be, x], [A, Q - A, Q - A + be]])
        It <= 1e-9 || ue <= 0 || (ne.kind === "round" && ue > be / 2 ? fe.push(e.profile.polygon([[[-(h + ue - be / 2), mt], [-h, mt], [-h, tt], [-(h + ue - be / 2), tt]]]), e.profile.translate(e.profile.circle(be / 2), [-(h + ue - be / 2), (mt + tt) / 2])) : fe.push(e.profile.polygon([[[-(h + ue), mt], [-h, mt], [-h, tt], [-(h + ue), tt]]])));
      const et = 4 * Ls(b), de = wn(e, e.translate(e.extrude(e.profile.union(fe[0], ...fe.slice(1)), 2 * et), [0, 0, -et]), { u: y, v: ft(ie($, v)) }, v), Mt = e.subtract(n, de);
      e.solidCount(Mt) !== 1 && $e(T("The notch for this flange and its reliefs would cut the sheet apart. Make the reliefs smaller, or the insets larger.")), w = ro(n, Mt);
    }
    v = le(v, y, -h), $ = le($, y, -h);
  } else {
    w = h > 0 ? Id(e, t, n, o, { ...r, p: g.p, q: g.q }, y, h) : n;
    const Q = h > 0 ? ns(e.topology(w), c, { ...r, p: g.p, q: g.q }, Ve(y, -h))[0] : g;
    if (!Q)
      return p();
    [v, $] = E(Q.p, Q.q);
  }
  const S = e.topology(w), I = ft(ie($, v)), P = un(ie($, v)), C = P - x - A, _ = r.top ? u.frame.n : Ve(u.frame.n, -1), k = Y(ie(v, u.frame.origin), I), N = Ml(f, l), O = (Q, ne, be = 0) => le(le(le(v, y, Q), _, ne), I, be), F = (Q) => le(Ve(y, Q[0]), _, Q[1]);
  let D;
  try {
    D = e.extrude(wl(e, N, l), C);
  } catch {
    return $e(m ? T("This hem turns so far that it runs into itself. Turn it less, or make it larger.") : T("This flange could not be built. Make it longer, or bend it less."));
  }
  const z = At(y, _);
  D = wn(e, D, { u: y, v: _ }, Y(z, I) > 0 ? le(v, I, x) : le($, I, -A)), yl(e, D, w) > 1e-6 && $e(m ? T("This hem would run into another part of the sheet. Make it smaller, or turn it less.") : T("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  const R = e.union(w, D), L = N.pieces.reduce((Q, ne) => Q + (ne.line ?? Math.abs(ne.arc.sweep) * (ne.arc.r + l / 2)), 0), B = e.volume(R) - e.volume(w), j = C * l * L;
  if (e.solidCount(R) !== 1 || Math.abs(B - j) > 1e-5 * j)
    throw new U("kernel-failure", m ? T`The exact kernel built a hem of ${_e(B)} mm³ instead of ${_e(j)} mm³. The model was not changed.` : T`The exact kernel built a flange of ${_e(B)} mm³ instead of ${_e(j)} mm³. The model was not changed.`);
  const X = e.topology(R), H = Ls(X), Z = (Q) => Gt(o, `${Q}${i}`), ae = (Q, ne) => m ? Gt(o, `h${Q}${i}.${ne}`) : Gt(o, `${Q === "r" ? "fi" : Q === "o" ? "fo" : Q === "bi" ? "fbi" : "fbo"}${i}`), ce = Ds(u.flat, Y(y, u.frame.u), Y(y, u.frame.v)), G = Ds(u.flat, Y(I, u.frame.u), Y(I, u.frame.v)), K = zs(u.frame, v), te = Rr(u.flat, K[0], K[1]), ee = [], re = [];
  let ge = 0, Ae = r.region;
  const qe = X.faces.map((Q) => {
    if (S.faces.some((ue) => Td(ue, Q, H)))
      return null;
    for (const [ue, Te] of N.pieces.entries()) {
      if (Te.arc && Q.surface === "cylinder" && Q.axis && Math.abs(Y(ft(Q.axis.direction), I)) > 1 - 1e-9 && un(At(ie(Q.axis.origin, O(...Te.arc.center)), I)) < 1e-5 * H) {
        if (yn(Q.radius ?? 0, Te.arc.r, H))
          return ae("bi", ue);
        if (yn(Q.radius ?? 0, Te.arc.r + l, H))
          return ae("bo", ue);
      }
      if (Te.line !== void 0 && Q.surface === "plane") {
        const Be = F(Te.left), fe = O(...Te.start), et = Y(ie(Q.point, fe), F(Te.d));
        if (et < -1e-6 * H || et > Te.line + 1e-6 * H)
          continue;
        if (Y(Q.normal, Be) > 1 - 1e-7 && Math.abs(Y(ie(Q.point, fe), Be)) < 1e-5 * H)
          return ae("r", ue);
        if (Y(Q.normal, Be) < -1 + 1e-7 && Math.abs(Y(ie(Q.point, le(fe, Be, -l)), Be)) < 1e-5 * H)
          return ae("o", ue);
      }
    }
    const ne = N.d, be = O(...N.end);
    return Q.surface === "plane" && Y(Q.normal, F(ne)) > 1 - 1e-7 && Math.abs(Y(ie(Q.point, be), F(ne))) < 1e-5 * H ? Z(m ? "he" : "fe") : null;
  }), Ge = la(e, R, X, o, qe);
  for (const [Q, ne] of N.pieces.entries()) {
    if (ne.line !== void 0) {
      const tt = !m && !ee.length ? a.setback ?? 0 : 0, q = F(ne.left), se = O(...ne.start), De = r.top ? se : le(se, q, -l), uo = F(ne.d), Gs = r.top ? q : Ve(q, -1), Dr = [te[0] + ce[0] * (ge - tt) - G[0] * k, te[1] + ce[1] * (ge - tt) - G[1] * k];
      ee.push({ feature: o, a: r.top ? ae("r", Q) : ae("o", Q), b: r.top ? ae("o", Q) : ae("r", Q), frame: { origin: le(le(De, I, -k), uo, -tt), u: I, v: uo, n: Gs }, flat: { o: Dr, u: G, v: ce } }), Ae = c.regions.length + ee.length - 1, ge += ne.line;
      continue;
    }
    const { center: be, sweep: ue, r: Te } = ne.arc, Be = gl(e, c, { ...s, radius: Te }, Math.abs(ue) / Zt), fe = O(...be), et = O(...ne.start), de = ue > 0, Mt = ae("bi", Q), It = ae("bo", Q), mt = N.pieces[Q + 1]?.line !== void 0 ? c.regions.length + ee.length : Ae;
    re.push({ feature: o, inner: Mt, outer: It, ...Be, ...m ? {} : { position: s.bendPosition, cutBack: h }, axis: fe, along: I, start: ft(ie(et, fe)), out: F(ne.d), from: Ae, to: mt, strip: { o: [te[0] + ce[0] * ge, te[1] + ce[1] * ge], u: G, v: ce, from: x, to: P - A }, up: de === r.top }), ge += Be.allowance;
  }
  return Ot.set(Ge, { ...c, regions: [...c.regions, ...ee], bends: [...c.bends, ...re] }), Ge;
}
const u2 = (e, t, n) => {
  const o = Math.atan2(Y(e, n), Y(e, t));
  return o < -1e-9 ? o + 2 * Math.PI : o;
};
function h2(e, t, { from: n, along: o, normal: s, out: r, allowance: i, radius: a, thickness: c }) {
  const l = le(n, r, -i / 2), u = 4 * Ls(e.topology(t)), f = s, h = (I, P) => wn(e, e.translate(e.extrude(e.profile.polygon([[[I, -u], [P, -u], [P, u], [I, u]]]), 2 * u), [0, 0, -u]), { u: r, v: o }, l), d = e.intersect(t, h(-u, 0)), m = e.intersect(t, h(0, i)), p = e.intersect(t, h(i, u)), b = e.topology(m).edges.flatMap((I) => I.points).map((I) => Y(ie(I, l), o)), g = Math.min(...b), M = Math.max(...b), y = M - g;
  if (!(e.volume(d) > 1e-9) || !(e.volume(p) > 1e-9) || !(e.volume(m) > 1e-9))
    return bl(new Error("does not cut the sheet in two"), i);
  (e.solidCount(m) !== 1 || Math.abs(e.volume(m) - y * i * c) > 1e-6 * y * i * c) && $e(T("A fold of 180° needs the sheet whole across the bend: no hole or notch may reach into it. Move the line, or fold it less."));
  const w = Ml([{ arc: 180, r: a }], c);
  let v = wn(e, e.extrude(wl(e, w, c), y), { u: r, v: f }, l);
  const $ = At(r, f), E = Y($, o) > 0;
  v = e.translate(v, Ve(o, E ? g : M));
  const x = le(l, f, a), A = e.rotate(e.translate(p, Ve(r, -i)), [o[0], o[1], o[2]], 180, [x[0], x[1], x[2]]);
  yl(e, A, d) > 1e-6 && $e(T("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const S = e.union(d, v, A);
  if (e.solidCount(S) !== 1 || !e.isValid(S))
    throw new U("kernel-failure", T("The fold of 180° could not be built as one valid solid. The model was not changed."));
  return S;
}
function d2(e, t, n, o, s) {
  const r = Po(t), { thickness: i } = r, a = o.size, c = gl(e, r, o, a), { radius: l, allowance: u } = c, f = r.regions[s.region], { frame: h } = f, [d, m, p, b] = o.line, g = s.top ? h.n : Ve(h.n, -1), M = s.top ? 0 : -i, y = (q) => le(q, h.n, M), w = y($c(h, d, m)), v = y($c(h, p, b)), $ = ft(ie(v, w)), E = At($, g), x = o.moves === "left" ? Ve(E, -1) : E, A = e.topology(t), S = le(w, x, -u);
  let I;
  if (a >= 180 - 1e-9)
    I = h2(e, t, { from: w, along: $, normal: g, out: x, allowance: u, radius: l, thickness: i });
  else
    try {
      I = e.sheetMetal.fold(t, [w, v], a, { radius: l, kFactor: c.kFactor, fixed: S });
    } catch (q) {
      return bl(q, u);
    }
  const P = le(w, x, -u / 2), C = le(P, g, l), _ = Math.cos(a * Zt), k = Math.sin(a * Zt), N = (q) => {
    const se = Y(q, x), De = Y(q, g);
    return le(le(le(q, x, se * (_ - 1) - De * k), g, De * (_ - 1) + se * k), $, 0);
  }, O = (q) => le(C, N(ie(le(q, x, -u), C))), F = e.volume(t), D = a * Zt * i * i * Math.abs(0.5 - c.kFactor), z = e.topology(I), R = Ls(z), L = A.edges.filter((q) => q.faces.some((se) => A.faces[se].name === f.a)).flatMap((q) => q.points.map((se) => Y(ie(se, w), $))), B = Math.min(...L), j = Math.max(...L);
  if (Math.abs(e.volume(I) - F) > 3 * D * (j - B) + 1e-5 * F)
    throw new U("kernel-failure", T`The exact kernel folded ${_e(F)} mm³ into ${_e(e.volume(I))} mm³. The model was not changed.`);
  const X = (q, se) => q.surface === "cylinder" && yn(q.radius ?? 0, se, R) && !!q.axis && Math.abs(Y(ft(q.axis.direction), $)) > 1 - 1e-9 && un(At(ie(q.axis.origin, C), $)) < 1e-5 * R, H = z.faces.map((q) => X(q, l) ? "inner" : X(q, l + i) ? "outer" : "rest"), Z = z.faces.map(() => /* @__PURE__ */ new Set());
  for (const q of z.edges)
    for (const se of q.faces)
      for (const De of q.faces)
        se !== De && Z[se].add(De);
  const ae = new Set(z.faces.flatMap((q, se) => H[se] !== "rest" || [...Z[se]].some((De) => H[De] === "inner") && [...Z[se]].some((De) => H[De] === "outer") ? [se] : [])), ce = /* @__PURE__ */ new Set(), G = [], K = N(g), te = O(le(w, x, u / 2));
  for (z.faces.forEach((q, se) => {
    if (!(H[se] !== "rest" || q.surface !== "plane" || ![...Z[se]].some((De) => H[De] !== "rest")))
      for (const [De, uo] of [[K, 0], [Ve(K, -1), -i]])
        Y(q.normal, De) > 1 - 1e-7 && Math.abs(Y(ie(q.point, le(te, K, uo)), De)) < 1e-5 * R && Y(ie(q.point, te), N(x)) > -1e-6 * R && G.push(se);
  }); G.length; ) {
    const q = G.pop();
    ce.has(q) || ae.has(q) || (ce.add(q), G.push(...Z[q]));
  }
  n2(e, I, (q) => ce.has(q) ? 1 : ae.has(q) ? void 0 : 0) && $e(T("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const ee = new Set(z.faces.flatMap((q, se) => !ce.has(se) && !ae.has(se) && q.name ? [q.name] : [])), re = (q) => Gt(n, q), ge = s.top ? f.a : f.b, Ae = s.top ? f.b : f.a, qe = new Set(z.faces.flatMap((q, se) => ce.has(se) && q.name ? [q.name] : [])), Ge = re("fbi0"), Q = re("fbo0"), ne = (q, se) => {
    const De = Wa(n, q, [se]);
    return De.length <= ju && co(De) ? De : "";
  }, be = z.faces.map((q, se) => H[se] === "inner" ? Ge : H[se] === "outer" ? Q : ce.has(se) ? q.name === ge ? re("fi0") : q.name === Ae ? re("fo0") : q.name && ee.has(q.name) ? ne("along", q.name) : null : ae.has(se) && q.name && (ee.has(q.name) || qe.has(q.name)) ? ne("between", q.name) : null), ue = la(e, I, z, n, be), Te = (q) => ({ origin: O(q.origin), u: N(q.u), v: N(q.v), n: N(q.n) }), Be = r.regions.map((q, se) => se !== s.region && qe.has(q.a) ? { ...q, frame: Te(q.frame) } : q), fe = Be.length, et = r.bends.map((q) => qe.has(q.inner) ? { ...q, axis: O(q.axis), along: N(q.along), start: N(q.start), out: N(q.out), from: q.from === s.region ? fe : q.from, to: q.to === s.region ? fe : q.to } : q), de = zs(h, P), Mt = Ds(f.flat, Y($, h.u), Y($, h.v)), It = Ds(f.flat, Y(x, h.u), Y(x, h.v)), mt = re("fi0"), tt = re("fo0");
  return Ot.set(ue, {
    ...r,
    regions: [...Be, { feature: n, a: s.top ? mt : tt, b: s.top ? tt : mt, frame: Te(h), flat: f.flat }],
    bends: [...et, { feature: n, inner: Ge, outer: Q, ...c, axis: C, along: $, start: Ve(g, -1), out: x, from: s.region, to: fe, strip: { o: Rr(f.flat, de[0], de[1]), u: Mt, v: It, from: B, to: j }, up: s.top }]
  }), ue;
}
function Nd(e, t) {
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
function m2(e) {
  const { size: t, height: n, loops: o } = e;
  if (!o)
    return n !== void 0 ? { kind: "rectangle", width: t, depth: n } : { kind: "circle", radius: t / 2, segments: 64 };
  const s = o.map((i, a) => i.kind === "circle" ? { kind: "circle", id: `l${a}`, center: [i.center[0] * t, i.center[1] * t], radius: i.radius * t, segments: 64 } : { kind: "outline", id: `l${a}`, points: i.points.map(([c, l]) => [c * t, l * t]), ...i.bulges ? { bulges: i.bulges } : {} });
  if (s.length > 1)
    return { kind: "region", loops: s };
  const [r] = s;
  return r.kind === "circle" ? { kind: "circle", center: r.center, radius: r.radius, segments: 64 } : { kind: "outline", points: r.points, ...r.bulges ? { bulges: r.bulges } : {} };
}
function p2(e, t, n, o, s, r, i) {
  const a = Po(n), { thickness: c } = a, l = a.regions[r.region], [u, f] = s.at, h = { version: 1, id: "cut", name: "", plane: "XY", profile: m2(s) }, d = Math.min(0.05, qa / 4), m = e.profile.translate(s.angle ? e.profile.rotate(i(h), s.angle) : i(h), [u, f]), p = e.extrude(i(h), c + 2 * d);
  let b = Io(e, p, Ts(h, (S) => Number(S)), `${o}:g`);
  s.angle && (b = e.rotate(b, [0, 0, 1], s.angle));
  const { frame: g } = l, M = Y(At(g.u, g.v), g.n) > 0, y = wn(e, e.translate(b, [u, f, 0]), g, le(g.origin, g.n, M ? -c - d : d)), w = e.tessellate(e.extrude(m, 1), { tolerance: 0.01, angleDeg: 5 }), v = [];
  for (let S = 0; S < w.indices.length; S += 3) {
    const I = [0, 1, 2].map((P) => {
      const C = 3 * w.indices[S + P];
      return [w.positions[C], w.positions[C + 1], w.positions[C + 2]];
    });
    I.every((P) => Math.abs(P[2]) < 1e-9) && v.push(I.map((P) => Rr(l.flat, P[0], P[1])));
  }
  for (const S of a.bends) {
    if (S.from !== r.region && S.to !== r.region)
      continue;
    const { o: I, u: P, v: C, from: _, to: k } = S.strip, N = (F, D) => [I[0] + F * P[0] + D * C[0], I[1] + F * P[1] + D * C[1]], O = [N(_, 0), N(k, 0), N(k, S.allowance), N(_, S.allowance)];
    v.reduce((F, D) => F + Nd(D, O), 0) > 1e-6 && $e(T`This cut-out reaches into the bend of ${t.nodes[S.feature]?.name ?? S.feature}. Move it, or cut it into the flat sheet before that bend (a cut-out may run across the line of a later bend).`);
  }
  const $ = e.volume(n), E = e.subtract(n, y), x = $ - e.volume(E), A = e.profile.area(m) * c;
  if (x > 1e-6 || $e(T("This cut-out misses the sheet.")), x > A * (1 + 1e-5) + 1e-6)
    throw new U("kernel-failure", T`The exact kernel cut ${_e(x)} mm³ out of the sheet instead of at most ${_e(A)} mm³. The model was not changed.`);
  return e.solidCount(E) !== 1 && $e(T("This cut-out would cut the sheet into pieces.")), ro(n, E);
}
function g2(e, t, n, o, s, r) {
  if (s.operation === "sheet") {
    const c = t2(e, n, s), l = Ot.get(c);
    return Ot.set(c, { ...l, regions: l.regions.map((u) => ({ ...u, feature: o })) }), c;
  }
  Ot.has(n) || s2(t, o);
  const i = Po(n);
  if (s.operation === "flange") {
    const c = e.topology(n), u = r.edges().map((f) => Zf(i, c, f)).reduce((f, h, d) => a2(e, t, f, o, s, h, d), n);
    return s.cornerRelief ? f2(e, t, u, o, s.cornerRelief) : u;
  }
  if (s.operation === "hem") {
    const c = e.topology(n);
    return r.edges().map((u) => Zf(i, c, u)).reduce((u, f, h) => l2(e, t, u, o, s, f, h), n);
  }
  const a = () => {
    if (!s.on)
      return { region: 0, top: !0 };
    const { faces: c } = e.topology(n), l = new Set(r.faces([s.on]).map((f) => c[f].name)), u = i.regions.findIndex((f) => l.has(f.a) || l.has(f.b));
    return u < 0 ? $e(T("Choose a flat side of the sheet, not its rim or a bend.")) : { region: u, top: l.has(i.regions[u].a) };
  };
  return s.operation === "bend" ? d2(e, n, o, s, a()) : p2(e, t, n, o, s, a(), r.profile);
}
function b2(e, t, n) {
  const o = Mn(e, t, { tolerance: 0.02, angleDeg: 5, faces: !0 }), { faces: s } = e.topology(t);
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
      const [l, u] = zs(a.frame, c);
      return Rr(a.flat, l, u);
    })),
    ...n.bends.map((a) => i(a.feature, a.inner, "cylinder", (c) => {
      const l = ie(c, a.axis), u = Math.min(1, u2(l, a.start, a.out) / (a.angle * Zt)) * a.allowance, f = Y(l, a.along), { o: h, u: d, v: m } = a.strip;
      return [h[0] + f * d[0] + u * m[0], h[1] + f * d[1] + u * m[1]];
    }))
  ];
}
function y2(e, t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((o, s) => t.slice(s + 1).forEach((r) => {
    if (o.box[0] >= r.box[2] || r.box[0] >= o.box[2] || o.box[1] >= r.box[3] || r.box[1] >= o.box[3])
      return;
    let i = 0;
    const a = /* @__PURE__ */ new Set();
    if (o.triangles.forEach((u, f) => r.triangles.forEach((h, d) => {
      const m = Nd(u, h);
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
function M2(e, t, n, o, s) {
  const r = Ot.get(o), i = e.topology(o), a = t.nodes[n].name, c = r ? { regions: r.regions.map(({ feature: v, a: $, b: E, frame: x }) => ({ feature: v, a: $, b: E, ...x })), defaults: { radius: r.radius, kFactor: r.kFactor } } : {};
  if (s.partsOnly)
    return { id: n, name: a, thickness: r?.thickness ?? 0, size: [0, 0], area: 0, outline: [], bends: [], overlaps: [], ...c };
  const l = r ? b2(e, o, r) : [], u = r ? y2(t, l) : [], f = r && i.faces.filter((v) => v.name === r.regions[0].b && v.surface === "plane").sort((v, $) => $.area - v.area)[0], h = e.sheetMetal.flatPattern(o, { ...f ? { fixedFace: f.index } : {}, ...r ? {} : { kFactor: s.kFactor ?? Qu } }), d = e.sheetMetal.bends(o);
  if (r && !u.length) {
    const v = (x) => {
      const A = /* @__PURE__ */ new Map();
      for (const S of x)
        S.name && S.surface === "plane" && A.set(S.name, (A.get(S.name) ?? 0) + S.area);
      return A;
    }, $ = v(i.faces), E = v(e.topology(h.solid).faces);
    for (const x of r.regions)
      for (const A of [x.a, x.b]) {
        const S = $.get(A);
        if (S !== void 0 && !yn(S, E.get(A) ?? 0, S))
          throw new U("kernel-failure", T`The flat pattern is not complete: ${t.nodes[x.feature]?.name ?? x.feature} has ${_e(S)} mm² on the bent part and ${_e(E.get(A) ?? 0)} mm² in the flat.`);
      }
  }
  const m = [], p = h.bends.map((v, $) => {
    const E = d.length === h.bends.length ? d[$]?.axis : void 0, x = E && r?.bends.find((A) => yn(A.radius, v.radius, 1) && Math.abs(Y(ft(E.direction), A.along)) > 1 - 1e-7 && un(At(ie(E.origin, A.axis), A.along)) < 1e-4);
    return m.push(x || void 0), {
      ...x ? { feature: x.feature, name: t.nodes[x.feature]?.name ?? x.feature } : {},
      angle: v.angle,
      radius: v.radius,
      kFactor: v.kFactor,
      kSource: x ? x.din ? "din6935" : "feature" : s.kFactor === "din6935" ? "din6935" : "assumed",
      allowance: v.allowance,
      length: v.length,
      direction: v.direction,
      line: [[v.line[0][0], v.line[0][1]], [v.line[1][0], v.line[1][1]]],
      ...x ? { marks: i.edges.filter((A) => A.faces.some((S) => i.faces[S].name === x.inner || i.faces[S].name === x.outer)).map((A) => A.points.flat()) } : {}
    };
  }), b = e.topology(h.solid), g = b.faces.map((v) => v.surface === "plane" && v.normal[2] < -1 + 1e-9), M = b.edges.filter((v) => v.faces.filter(($) => g[$]).length === 1).map((v) => v.points.flatMap(($) => [$[0], $[1]]));
  let y;
  if (s.order && r && r.bends.length && r.bends.every((v) => m.includes(v))) {
    const v = Jy(r.regions.map((x, A) => ({ frame: x.frame, flat: x.flat, triangles: l[A]?.triangles ?? [] })), r.bends, r.thickness), $ = (x) => m.indexOf(r.bends[x]), E = (x) => t.nodes[r.regions[x].feature]?.name ?? r.regions[x].feature;
    y = { ...v.steps ? { steps: v.steps.map($) } : {}, blocked: v.blocked.map(({ bend: x, region: A }) => ({ bend: $(x), by: E(A) })) };
  }
  let w;
  if (s.dxf && !u.length) {
    const v = s.kerfMm && s.kerfMm > 0 ? s.kerfMm : 0;
    if (v > 0) {
      const $ = e.profile.offset(h.outline, v / 2, !1);
      try {
        w = e.sheetMetal.flatPatternDxf({ ...h, outline: $ }, { bendLines: !!s.bendLines });
      } finally {
        $.dispose();
      }
    } else
      w = e.sheetMetal.flatPatternDxf(h, { bendLines: !!s.bendLines });
  }
  return { id: n, name: a, thickness: h.thickness, size: [h.size[0], h.size[1]], area: e.profile.area(h.outline), outline: M, bends: p, overlaps: u, ...c, ...y ? { order: y } : {}, ...w !== void 0 ? { dxf: w } : {} };
}
function _d(e, t) {
  const n = [];
  for (let o = t; o && e.nodes[o] && !n.includes(o); ) {
    n.unshift(o);
    const s = e.nodes[o];
    o = s.source ?? s.inputs?.[0];
  }
  return n;
}
function Cd(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (s?.kind !== "exact-feature" && s?.kind !== "loft" && s?.kind !== "code")
    throw new U("invalid-input", T`${n} is not an exact feature`);
  const r = Dt(e, t, n, { local: !0, limits: o.limits, breps: o.breps });
  if (!e.isValid(r))
    throw new U("kernel-failure", T`${s.name}: the exact result is not a valid closed solid.`);
  const i = _n(e, r, s.name);
  if (s.kind === "code")
    return { display: { sourceKey: fp(s.program), ...i }, volume: e.volume(r) };
  if (s.kind === "loft")
    return { display: { sourceKey: Yu(t, n), ...i }, volume: e.volume(r) };
  const a = e2(r, n), c = s.sketchId ? e.solidCount(r) : 1;
  return { display: { sourceKey: gr(t, n), ...i }, volume: e.volume(r), ...a ? { bend: a } : {}, ...c > 1 ? { pieces: c } : {} };
}
const Sc = 2e3, Ac = 6e3, ji = 4e5;
function fa(e) {
  const t = Math.hypot(...e.max.map((n, o) => n - e.min[o]));
  return Math.min(0.05, Math.max(0.01, t * 2e-4));
}
const w2 = (e) => e.flatMap((t) => [t[0], t[1], t[2]]);
function v2(e, t) {
  if (!e || !t)
    return;
  const n = e.lastIndexOf("/") + 1, o = t.get(e.slice(n));
  return o && e.slice(0, n) + o;
}
function Od(e, t, n, o, s = { triangles: ji }, r) {
  const i = r && Wd(r), a = e.topology(t);
  if (a.faces.length > Sc || a.edges.length > Ac)
    throw new U("unsupported", T`${o} has ${a.faces.length} faces and ${a.edges.length} edges, more than an exact drawing takes (${Sc} and ${Ac}).`);
  const c = e.bbox(t), l = { min: [...c.min], max: [...c.max] }, u = fa(l);
  let f = Mn(e, t, { tolerance: u, angleDeg: 10, faces: !0 });
  if (f?.bands && f.planarFallbacks && (f = Mn(e, t, { tolerance: u, angleDeg: 10, bands: !1, faces: !0 })), !f?.faceOf)
    throw new U("unsupported", T`${o}: the exact kernel did not mesh the body face by face.`);
  const h = f.indices.length / 3;
  if (h > s.triangles)
    throw new U("unsupported", T`${o}: the exact drawing would need more than ${ji} triangles.`);
  return s.triangles -= h, {
    id: n,
    name: o,
    tolerance: u,
    bounds: l,
    faces: a.faces.map((d) => {
      const m = v2(d.name, r?.origins), p = d.name ? i?.(d.name) : void 0;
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
      points: w2(d.points),
      closed: d.closed,
      length: d.length,
      ...d.curve === "circle" && d.radius !== void 0 && d.center && d.axis ? { circle: { center: [...d.center], radius: d.radius, axis: [...d.axis] } } : {}
    })),
    mesh: { positions: Float64Array.from(f.positions), indices: Uint32Array.from(f.indices), faceOf: Uint32Array.from(f.faceOf) }
  };
}
function Fd(e, t, n, o) {
  const s = [], r = [], i = { triangles: ji };
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      s.push(e.scope(() => {
        const l = ss(), u = ha(e, t, a, { limits: o.limits, breps: o.breps, named: !0, notes: l });
        if (!e.isValid(u))
          throw new U("kernel-failure", T`${c}: the exact result is not a valid closed solid.`);
        return Od(e, u, a, c, i, l);
      }));
    } catch (l) {
      if (o.fatal(l))
        throw l;
      const u = l instanceof ks ? l.diagnostic.code : l instanceof U ? l.code : "kernel-failure";
      r.push({ id: a, name: c, code: u, message: l instanceof Error ? l.message : String(l) });
    }
  }
  return { bodies: s, failures: r };
}
const x2 = /#(\d+)\s*=\s*([^';]*(?:'[^']*'[^';]*)*);/g, $2 = { PLANE: "plane", CYLINDRICAL_SURFACE: "cylinder", CONICAL_SURFACE: "cone", SPHERICAL_SURFACE: "sphere", TOROIDAL_SURFACE: "torus" }, E2 = { red: "#ff0000", green: "#00ff00", blue: "#0000ff", yellow: "#ffff00", magenta: "#ff00ff", cyan: "#00ffff", black: "#000000", white: "#ffffff" }, Ar = (e) => e === void 0 ? "" : /^[A-Za-z0-9_]*/.exec(e)[0].toUpperCase(), Es = (e) => e === void 0 ? [] : Array.from(e.replace(/'[^']*'/g, "''").matchAll(/#(\d+)/g), (t) => Number(t[1])), S2 = (e) => Math.round(Math.min(1, Math.max(0, e)) * 255).toString(16).padStart(2, "0");
function Rd(e) {
  const t = e.includes("/*") ? e.replace(/\/\*[\s\S]*?\*\//g, "") : e, n = /* @__PURE__ */ new Map();
  for (const o of t.matchAll(x2))
    n.set(Number(o[1]), o[2].trim());
  return n;
}
function Dd(e, t) {
  const n = [], o = [];
  for (const s of Es(e.get(t))) {
    const r = Ar(e.get(s)) === "ORIENTED_CLOSED_SHELL" ? Es(e.get(s))[0] : s, i = Es(e.get(r));
    n.push(...i), o.push(...i.map(() => r));
  }
  return { ids: n, shells: o, kinds: n.map((s) => $2[Ar(e.get(Es(e.get(s)).at(-1) ?? -1))]) };
}
const A2 = (e) => /^(MANIFOLD_SOLID_BREP|BREP_WITH_VOIDS|FACETED_BREP)$/.test(Ar(e));
function T2(e, t) {
  if (!/STYLED_ITEM/i.test(e))
    return t.map(() => {
    });
  const n = Rd(e), o = /* @__PURE__ */ new Map(), s = (l, u = 0) => {
    if (o.has(l))
      return o.get(l);
    const f = n.get(l), h = Ar(f);
    let d;
    if (h === "COLOUR_RGB") {
      const m = f.replace(/'[^']*'/g, "").match(/[-+\d.][-+\d.eE]*/g)?.map(Number) ?? [];
      m.length === 3 && m.every(Number.isFinite) && (d = "#" + m.map(S2).join(""));
    } else if (h === "DRAUGHTING_PRE_DEFINED_COLOUR")
      d = E2[/'([^']*)'/.exec(f)?.[1].trim().toLowerCase() ?? ""];
    else if (f && u < 12 && !/^(CURVE|POINT|TEXT|SYMBOL)_/.test(h)) {
      for (const m of Es(f))
        if (d = s(m, u + 1))
          break;
    }
    return o.set(l, d), d;
  }, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const l of n.values()) {
    const u = Ar(l);
    if (u !== "STYLED_ITEM" && u !== "OVER_RIDING_STYLED_ITEM")
      continue;
    const f = /^\w+\s*\(\s*'[^']*'(?:'[^']*')*\s*,\s*\(([^)]*)\)\s*,\s*#(\d+)/.exec(l);
    if (f)
      for (const h of Es(f[1])) {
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
      const { ids: u, shells: f, kinds: h } = Dd(n, l), d = u.map((m, p) => c(m) ?? c(f[p]));
      a.set(l, d.some(Boolean) ? { ids: u, kinds: h, colours: d } : void 0);
    }
    return a.get(l);
  });
}
const zd = (e, t) => e.length === t.ids.length && t.kinds.every((n, o) => n === void 0 || n === e[o].surface);
function vl(e, t, n) {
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
  if (a.length > tr && s !== i && (i = s, a = r(s)), a.length > tr) {
    const c = new Set([...a].sort((l, u) => e[u[0]].area - e[l[0]].area).slice(0, tr));
    a = a.filter((l) => c.has(l));
  }
  return { color: i, looks: a };
}
function Ld(e, t, n, o, s) {
  const r = e.bbox(n), i = { tolerance: fa({ min: [...r.min], max: [...r.max] }), angleDeg: 15, faces: !0 }, a = Mn(e, t, i), c = Mn(e, n, i);
  if (!a?.faceOf || !c?.faceOf)
    return;
  const l = Array.from(c.positions);
  if (s)
    for (let m = 0; m < l.length; m += 3) {
      const p = s([l[m], l[m + 1], l[m + 2]]);
      for (let b = 0; b < 3; b++)
        l[m + b] = p[b];
    }
  const u = up(a, { positions: l, indices: c.indices, face: c.faceOf }), f = e.topology(t).faces.map((m) => m.name), h = /* @__PURE__ */ new Map(), d = a.positions;
  return u.forEach((m, p) => {
    const b = f[a.faceOf[p]], g = m < 0 ? void 0 : o[m];
    if (!b)
      return;
    const [M, y, w] = [0, 1, 2].map((A) => 3 * a.indices[3 * p + A]), v = [0, 1, 2].map((A) => d[y + A] - d[M + A]), $ = [0, 1, 2].map((A) => d[w + A] - d[M + A]), E = Math.hypot(v[1] * $[2] - v[2] * $[1], v[2] * $[0] - v[0] * $[2], v[0] * $[1] - v[1] * $[0]), x = h.get(b) ?? /* @__PURE__ */ new Map();
    h.set(b, x), x.set(g ?? "", (x.get(g ?? "") ?? 0) + E);
  }), new Map([...h].flatMap(([m, p]) => {
    const [b] = [...p].sort((g, M) => M[1] - g[1])[0];
    return b ? [[m, b]] : [];
  }));
}
function I2(e, t) {
  const n = t.flatMap((g, M) => g.colours?.some(Boolean) ? [M] : []);
  if (!n.length)
    return { step: e, lost: [] };
  const o = Rd(e), s = [...o].flatMap(([g, M]) => A2(M) ? [g] : []), r = [], i = /* @__PURE__ */ new Map(), a = [], c = [];
  let l = 0;
  for (const g of o.keys())
    l = Math.max(l, g);
  const u = (g) => (a.push(`#${++l}=${g};`), l), f = (g) => {
    let M = i.get(g);
    if (M === void 0) {
      const y = u(`COLOUR_RGB('',${[1, 3, 5].map((v) => (parseInt(g.slice(v, v + 2), 16) / 255).toFixed(6)).join(",")})`), w = u(`FILL_AREA_STYLE('',(#${u(`FILL_AREA_STYLE_COLOUR('',#${y})`)}))`);
      i.set(g, M = u(`PRESENTATION_STYLE_ASSIGNMENT((#${u(`SURFACE_STYLE_USAGE(.BOTH.,#${u(`SURFACE_SIDE_STYLE('',(#${u(`SURFACE_STYLE_FILL_AREA(#${w})`)}))`)})`)}))`));
    }
    return M;
  }, h = /(MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION\s*\(\s*'[^']*'\s*,\s*\([^)]*)\)/.exec(e), d = s.length === t.reduce((g, M) => g + M.pieces, 0);
  let m = 0;
  if (t.forEach((g, M) => {
    const y = s.slice(m, m += g.pieces);
    if (!n.includes(M))
      return;
    const w = y.map(($) => Dd(o, $)), v = { ids: w.flatMap(($) => $.ids), kinds: w.flatMap(($) => $.kinds) };
    if (!h || !d || !zd(g.faces, v)) {
      r.push(M);
      return;
    }
    v.ids.forEach(($, E) => {
      const x = g.colours[E];
      x && c.push(u(`STYLED_ITEM('color',(#${f(x)}),#${$})`));
    });
  }), !c.length)
    return { step: e, lost: r };
  const p = e.replace(h[0], () => `${h[1]},${c.map((g) => `#${g}`).join(",")})`), b = p.lastIndexOf("ENDSEC;");
  return { step: `${p.slice(0, b)}${a.join(`
`)}
${p.slice(b)}`, lost: r };
}
const Jf = 1e-7, Qf = 1e-6, Tc = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, eu = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12), Ic = (e) => [e[0], e[1], e[2]], k2 = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function Bd(e, t, n) {
  const o = { of: n.map(() => {
  }), lost: [] };
  let s, r;
  try {
    if (s = new TextDecoder("latin1").decode(t), !/STYLED_ITEM/.test(s))
      return o;
    r = ih(s).solids;
  } catch {
    return o;
  }
  if (r.length !== n.length)
    return o;
  const i = [], a = T2(s, r);
  return { lost: i, of: n.map(({ solid: c, instanceOf: l }, u) => {
    const f = typeof l == "number" ? void 0 : a[u];
    if (f) {
      if (!zd(e.topology(c).faces, f)) {
        i.push(u);
        return;
      }
      return f.colours;
    }
  }) };
}
function xl(e) {
  if (!(e instanceof U))
    return e;
  const t = e.message;
  let n, o;
  return /^This is not a STEP file/.test(t) ? o = T("This is not a STEP file: it does not start with ISO-10303-21.") : /^The STEP file is incomplete/.test(t) ? o = T("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).") : /^STEP input must not be empty/.test(t) ? o = T("The STEP file is empty.") : /^The STEP file holds no solid/.test(t) ? o = T("The STEP file holds no solid (no B-rep body).") : (n = /^The STEP file is malformed: ([\s\S]*)$/.exec(t)) ? o = T`The STEP file is malformed: ${n[1]}` : (n = /^The STEP file cannot be read exactly: ([\s\S]*)$/.exec(t)) ? o = T`The STEP file cannot be read exactly, so nothing was imported: ${n[1]}` : (n = /^The STEP file's (.*) is an open surface \(a sheet\), not a closed solid\.$/.exec(t)) ? o = T`The STEP file's ${n[1]} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (n = /^The STEP file's (.*) is not a valid closed solid, even after repair\.$/.exec(t)) ? o = T`The STEP file's ${n[1]} is not a valid closed solid, even after repair, so nothing was imported.` : (n = /^The STEP file holds (\d+) bodies; at most (\d+) can be imported\.$/.exec(t)) && (o = T`The STEP file holds ${n[1]} bodies; at most ${n[2]} can be imported at once.`), o ? new U(e.code, o, { cause: e }) : e;
}
function Ud(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new U("invalid-input", T("The STEP file is empty."));
  if (t.byteLength > Ei)
    throw new U("unsupported", T`The STEP file is larger than ${Ei / 1048576} MiB.`);
  let s;
  o?.({ phase: "read", done: 0, total: 1 });
  try {
    s = e.importStepBodies(t, { maxBodies: Nr });
  } catch (u) {
    throw xl(u);
  }
  const r = n.replace(/\.(step|stp)$/i, "") || "STEP body", i = s.bodies.length, a = Bd(e, t, s.bodies), c = [...s.notes], l = s.bodies.map(({ solid: u, name: f, color: h, occurrence: d, instanceOf: m, placement: p }, b) => {
    o?.({ phase: "body", done: b, total: i });
    const g = k2(f) || (i > 1 ? `${r} ${b + 1}` : r), M = { name: g, occurrence: d ? d.map(($) => ({ product: $.product, instance: $.instance })) : null, color: Tc(h) };
    if (typeof m == "number" && p) {
      const $ = p.rotation;
      return { ...M, copyOf: { source: m, transform: { position: Ic(p.translation), rotation: ta([$[0][0], $[0][1], $[0][2], $[1][0], $[1][1], $[1][2], $[2][0], $[2][1], $[2][2]]), scale: [1, 1, 1] } } };
    }
    const y = a.of[b];
    if (a.lost.includes(b) && c.push(`The face colours of ${g} were not kept`), !y)
      return { ...M, body: Qt(e, u, g) };
    const { color: w, looks: v } = vl(e.topology(u).faces, y, M.color);
    return { ...M, color: w, body: Qt(e, u, g), ...v.length ? { looks: v } : {} };
  });
  return o?.({ phase: "body", done: i, total: i }), { bodies: l, notes: c };
}
function Qt(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  if (i.length > Si)
    throw new U("unsupported", T`${n}: its exact B-rep is larger than ${Si / 1048576} MiB as STEP, so it cannot be stored in the model.`);
  const a = _n(e, t, n, Ya);
  return ly(n, o, r, a, Ya.tolerance), { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: Ic(r.min), max: Ic(r.max) }, display: a };
}
function Tr(e, t, n) {
  const o = e.importStepBodies(t.brep.text, { maxBodies: 1 });
  if (o.bodies.length !== 1)
    throw new U("kernel-failure", T`${n}: the stored exact B-rep does not hold exactly one solid.`);
  const s = o.bodies[0].solid, r = e.bbox(s), i = t.measures;
  if (eu(e.volume(s), i.volume) > Jf || eu(e.area(s), i.area) > Jf || [0, 1, 2].some((a) => Math.abs(r.min[a] - i.min[a]) > Qf || Math.abs(r.max[a] - i.max[a]) > Qf))
    throw s.dispose(), new U("kernel-failure", T`${n}: its stored exact B-rep does not read back as it was imported (volume, area or box differ), so exact work on it is refused. Import the STEP file again.`);
  return s;
}
const P2 = 8, tu = (e) => JSON.stringify(e);
function fr(e, t = 16, n) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), r = (a, c) => Tr(e, a, c), i = (a) => `${hp(a)}|${JSON.stringify(a.measures)}`;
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
          const p = tu(m);
          if (o.has(p)) {
            const b = o.get(p);
            o.delete(p), o.set(p, b), l.add(p);
            continue;
          }
          try {
            const { shape: b } = Ji(m);
            if (!Py(b))
              continue;
            const g = Hh(b), M = e.scope(() => so(e, b, g));
            M && (o.set(p, { solid: M, shape: b, names: g }), l.add(p));
          } catch (b) {
            if (Zn(b))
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
        if (o.size <= Math.max(P2, l.size))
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
      return o.get(tu(a));
    },
    /** Joined bodies that took long to build (kept-solids.ts). */
    kept: n,
    /** Whether this cache frees `solid`. */
    owns(a) {
      const c = Ui(a);
      return [...s.values(), ...[...o.values()].map((l) => l.solid)].some((l) => Ui(l) === c);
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
const ua = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], lo = (e) => {
  throw new U("invalid-input", e);
};
function N2(e, t, n, o, s) {
  const r = e.topology(o).faces.filter((c) => c.name === s.face);
  r.length || lo(T`The face ${Pr(t, s.face)} no longer exists after a change. Choose another face; nothing was rebuilt.`);
  const i = qp(t, n.source, s);
  let a;
  for (const c of r) {
    const l = e.sheet.curvatureAt(o, c.index, i), u = Math.hypot(...l.point.map((f, h) => f - i[h]));
    (!a || u < a.d) && (a = { d: u, face: c, at: { point: [...l.point], normal: [...l.normal] } });
  }
  return { face: a.face, pieces: r.map((c) => c.index), frame: Yp(t, n.source, { ...a.face, name: s.face }, a.at) };
}
const jd = Math.PI / 16;
function nu(e) {
  const t = (r, i, a, c) => ({ at: (l) => [r[0] + i * Math.cos(a + c * l), r[1] + i * Math.sin(a + c * l)], turn: Math.abs(c), pieces: Math.max(1, Math.ceil(Math.abs(c) / jd)) });
  if (e.kind === "circle")
    return [0, 1].map((r) => t(e.center, e.radius, r * Math.PI, Math.PI));
  const n = e.points.length, o = e.points.map((r, i) => {
    const a = e.points[(i + 1) % n], c = e.bulges[i] ?? 0, l = c ? dp(r, a, c) : void 0;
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
const Gi = (e, t) => {
  const n = e.at(Math.max(0, t - 1e-4)), o = e.at(Math.min(1, t + 1e-4)), s = Math.hypot(o[0] - n[0], o[1] - n[1]) || 1;
  return [(o[0] - n[0]) / s, (o[1] - n[1]) / s];
};
function _2(e) {
  const t = (s) => {
    const r = Gi(e[(s + e.length - 1) % e.length], 1), i = Gi(e[s], 0);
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
function C2(e, t, n, o, s) {
  const r = [t[0].at(0)];
  let i = 1 / 0;
  for (const d of t) {
    const m = d.at(0), p = d.at(1), b = Math.hypot(p[0] - m[0], p[1] - m[1]) * Math.max(Math.abs(n.bend(m[1])), Math.abs(n.bend(p[1]))), g = Math.min(64, Math.max(d.pieces, Math.ceil(b / 0.15)));
    if (g === 1 && d.turn && i + d.turn + b <= jd) {
      r[r.length - 1] = p, i += d.turn + b;
      continue;
    }
    for (let M = 1; M <= g; M++)
      r.push(d.at(M / g));
    i = g === 1 && d.turn ? d.turn + b : 1 / 0;
  }
  const a = r.length - 1, c = [0];
  for (let d = 1; d <= a; d++)
    c.push(c[d - 1] + Math.hypot(r[d][0] - r[d - 1][0], r[d][1] - r[d - 1][1]));
  const l = c[a], u = c.map((d) => d / l), f = [Gi(t[0], 0), Gi(t[t.length - 1], 1)], h = (d) => {
    const m = r.map(([y, w]) => n.at(y, w, d)), p = new Array(a + 1);
    [0, a].forEach((y, w) => {
      const [v, $] = r[y], [E, x] = f[w], A = 1e-4 * l, S = n.at(v - E * A, $ - x * A, d), I = n.at(v + E * A, $ + x * A, d);
      p[y] = I.map((P, C) => (P - S[C]) / 2e-4);
    });
    const b = [], g = [];
    for (let y = 1; y < a; y++) {
      const w = u[y] - u[y - 1], v = u[y + 1] - u[y], $ = [0, 1, 2].map((x) => 3 * (v * (m[y][x] - m[y - 1][x]) / w + w * (m[y + 1][x] - m[y][x]) / v) - (y === 1 ? v * p[0][x] : 0) - (y === a - 1 ? w * p[a][x] : 0)), E = 2 * (w + v) - (y > 1 ? v * b[y - 1] : 0);
      b[y] = w / E, g[y] = $.map((x, A) => (x - (y > 1 ? v * g[y - 1][A] : 0)) / E);
    }
    for (let y = a - 1; y > 0; y--)
      p[y] = y === a - 1 ? g[y] : g[y].map((w, v) => w - b[y] * p[y + 1][v]);
    const M = [m[0], m[0].map((y, w) => y + p[0][w] * u[1] / 3)];
    for (let y = 1; y < a; y++) {
      const w = u[y - 1], v = u[y] - w;
      let $ = [m[y - 1], m[y - 1].map((E, x) => E + p[y - 1][x] * v / 3), m[y].map((E, x) => E - p[y][x] * v / 3), m[y]];
      for (const E of [w, u[y], u[y + 1]]) {
        const x = (E - w) / v;
        $ = $.slice(1).map((A, S) => A.map((I, P) => $[S][P] * (1 - x) + I * x));
      }
      M.push($[0]);
    }
    return M.push(m[a].map((y, w) => y - p[a][w] * (u[a] - u[a - 1]) / 3), m[a]), M;
  };
  return e.sheet.nurbs({ degrees: [1, 3], knots: [[0, 0, 1, 1], [0, 0, 0, 0, ...u.slice(1, -1), 1, 1, 1, 1]], points: [h(o), h(s)] });
}
function O2(e, t, n) {
  const { faces: o, edges: s } = e.topology(t), r = new Set(n);
  for (let i = !0; i; ) {
    i = !1;
    for (const a of s) {
      const [c, l] = a.faces;
      if (a.faces.length !== 2 || r.has(c) === r.has(l) || o[c].surface === "plane" || o[l].surface === "plane")
        continue;
      const u = a.points[a.points.length >> 1], f = e.sheet.curvatureAt(t, c, u).normal, h = e.sheet.curvatureAt(t, l, u).normal;
      ua(f, h) > Math.cos(Math.PI / 180) && (r.add(c), r.add(l), i = !0);
    }
  }
  return [...r].sort((i, a) => i - a);
}
const kc = () => T("The face cannot be moved that far here. Choose a smaller distance.");
function Gd(e, t, n, o) {
  let s;
  const r = e.sheet.facesOf(t, n), i = e.topology(t).faces.find((c) => c.index === n[0]), a = ua(e.sheet.curvatureAt(r, 0, i.point).normal, e.sheet.curvatureAt(t, i.index, i.point).normal) < 0;
  try {
    s = e.sheet.thicken(r, a ? -o : o);
  } catch (c) {
    throw c instanceof U && !/close around a volume/.test(c.message) ? new U(c.code, kc(), { cause: c }) : c;
  }
  return e.isValid(s) || lo(kc()), s;
}
function F2(e, t, n, o, s, r, i) {
  const a = eh(t1(s.profile, r)).map(({ outer: x, holes: A }) => ({ outer: nu(x), holes: A.map(nu) })), c = a.flatMap((x) => x.outer.flatMap((A) => Array.from({ length: 9 }, (S, I) => A.at(I / 8)))), l = c.map((x) => x[0]), u = c.map((x) => x[1]), f = Math.min(...u), h = Math.max(...u);
  o.tip !== void 0 && o.tip > f == o.tip < h && lo(T("The sketch reaches over the tip of the cone. Move it away from the tip or make it smaller.")), Math.max(...l) - Math.min(...l) > 0.995 * Math.min(o.round(f), o.round(h)) && lo(T("The sketch is longer than the way round the face. Make it smaller."));
  const d = Math.max(Math.abs(o.bend(f)), Math.abs(o.bend(h))), m = o.bend(f) > 0 ? -1 : 1, p = 0.98 / d;
  Math.sign(i) === m && Math.abs(i) >= 0.95 / d && lo(kc());
  const b = Math.max(0.5, 0.2 * Math.abs(i)), g = (x) => Math.sign(x) === m ? Math.sign(x) * Math.min(Math.abs(x), p) : x, M = g(Math.min(0, i) - b), y = g(Math.max(0, i) + b), w = Gd(e, t, n, i), v = (x, A) => {
    const S = e.sheet.stitch(_2(A).map((I) => C2(e, I, o, M, y)));
    if (S.kind !== "sheet")
      throw new U("kernel-failure", T("The outline could not be rolled onto the face."));
    try {
      return e.sheet.split(x, S.sheet);
    } catch (I) {
      throw I instanceof U && /does not cut through/.test(I.message) ? new U("invalid-input", T("The sketch does not lie on the face. Move it, or choose another spot."), { cause: I }) : I;
    }
  }, $ = a.map(({ outer: x, holes: A }) => A.reduce((S, I) => v(S, I)[1], v(w, x)[0])), E = a.reduce((x, A) => x + [A.outer, ...A.holes].reduce((S, I, P) => S + (P ? -1 : 1) * I.reduce((C, _) => {
    for (let k = 0; k < 32; k++) {
      const N = _.at(k / 32), O = _.at((k + 1) / 32);
      C += (N[0] * O[1] - N[1] * O[0]) / 2;
    }
    return C;
  }, 0), 0), 0);
  return { tools: $, most: E * Math.abs(i) * (1 + (Math.sign(i) === m ? 0 : Math.abs(i) * d / 2)) };
}
function R2(e, t, n, o, s, r, i) {
  const a = (f, h) => {
    const d = e.intersect(Gd(e, f, h, i), o);
    return e.components(d).filter((m) => D2(e, m, f, h, r));
  }, c = O2(e, t, n), l = () => {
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
  return lo(T("The sketch does not lie on the face. Move it, or choose another spot."));
}
function D2(e, t, n, o, s) {
  const r = e.massProperties(t).centroid;
  let i;
  for (const a of o) {
    const c = e.sheet.curvatureAt(n, a, r), l = Math.hypot(...c.point.map((u, f) => u - r[f]));
    (!i || l < i.d) && (i = { d: l, normal: c.normal });
  }
  return !!i && ua(i.normal, s.n) > 0;
}
function z2(e, t, n, o, s, r, i) {
  const { face: a, pieces: c, frame: l } = N2(e, t, n, o, r.plane), u = s.operation === "extrude", f = e.volume(o), h = u ? s.size : -s.size, d = `${n.id}:g`, { min: m, max: p } = e.bbox(o), b = [0, 1, 2, 3, 4, 5, 6, 7].map((P) => ua([P & 1 ? p[0] : m[0], P & 2 ? p[1] : m[1], P & 4 ? p[2] : m[2]].map((C, _) => C - l.origin[_]), l.n)), g = Math.min(...b, 0) - Math.abs(h) - 1, M = Math.max(...b, 0) + Math.abs(h) + 1, y = Ts(r, (P) => Bt(P, t)), w = (P) => e.translate(e.extrude(P, M - g), [0, 0, g]), v = () => wn(e, e.translate(Io(e, e.extrude(i(r), M - g), y, d), [0, 0, g]), l, l.origin);
  let $, E;
  if (s.through)
    $ = [v()];
  else if (tl(a) && !s.projected) {
    const P = Zp(a, l), C = F2(e, o, c, P, r, t, h);
    $ = C.tools.map((_) => pb(e, _, (k) => P.back(k), y, d)), E = C.most;
  } else {
    const { min: P, max: C } = e.profile.bounds(i(r)), _ = 3 * Math.abs(h) + 0.3 * Math.max(C[0] - P[0], C[1] - P[1]), k = wn(e, w(e.profile.translate(e.profile.rectangle(C[0] - P[0] + 2 * _, C[1] - P[1] + 2 * _, !0), [(P[0] + C[0]) / 2, (P[1] + C[1]) / 2])), l, l.origin);
    $ = R2(e, o, c, v(), k, l, h);
  }
  const x = e.solidCount(o), A = u ? e.union(o, ...$) : e.subtract(o, ...$), S = Math.abs(e.volume(A) - f);
  S > 1e-9 || lo(u ? T("This extrusion adds nothing to the body: it lies inside it.") : T("This cut misses the body: draw the sketch where the face is.")), u && e.solidCount(A) > x && lo(T("This extrusion does not touch the body: draw the sketch where the face is.")), e.volume(A) > 1e-9 || lo(T("This cut takes away the whole body."));
  const I = (P) => String(Number(P.toPrecision(6)));
  if (E !== void 0 && S > E * (1 + 1e-3) + 1e-6)
    throw new U("kernel-failure", u ? T`The exact kernel added ${I(S)} mm³ instead of at most ${I(E)} mm³. The model was not changed.` : T`The exact kernel cut ${I(S)} mm³ out of the body instead of at most ${I(E)} mm³. The model was not changed.`);
  return A;
}
const Wr = (e) => String(Number(e.toPrecision(6))), L2 = 1;
function B2(e, t, n, o, s) {
  if (typeof s.plane != "object")
    throw new U("invalid-input", T`${n.name}: its sketch does not lie on a face.`);
  if (typeof s.plane != "object" || !("face" in s.plane))
    throw new U("invalid-input", T("Sketch does not lie on a face."));
  const r = s.plane.face, i = e.topology(o).faces.filter((a) => a.name === r);
  try {
    return Gu(t, n.source, r, Vu(i, () => Pr(t, r)));
  } catch (a) {
    throw new U("invalid-input", a instanceof Error ? a.message : String(a));
  }
}
function U2(e, t, n) {
  const { min: o, max: s } = e.bbox(t), r = [0, 1, 2, 3, 4, 5, 6, 7].map((a) => [a & 1 ? s[0] : o[0], a & 2 ? s[1] : o[1], a & 4 ? s[2] : o[2]]), i = (a) => [0, 1, 2].reduce((c, l) => c + (a[l] - n.origin[l]) * n.n[l], 0);
  return Math.max(0, -Math.min(...r.map(i))) + L2;
}
function ou(e, t, n, o, s, r, i, a) {
  const c = Io(e, e.extrude(s, a - i), Ts(o, (l) => Bt(l, t)), `${n}:g`);
  return wn(e, e.translate(c, [0, 0, i]), r, r.origin);
}
function j2(e, t, n, o, s, r) {
  const i = mp(t, s.sketchId, n.name);
  if (typeof i.plane == "object" && "at" in i.plane)
    return z2(e, t, n, o, s, i, r);
  const a = B2(e, t, n, o, i), c = r(i), l = e.profile.area(c), u = e.volume(o), f = e.solidCount(o), h = (y) => {
    throw new U("invalid-input", y);
  };
  if (s.operation === "extrude") {
    const y = ou(e, t, n.id, i, c, a, 0, s.size), w = e.union(o, y), v = e.volume(w) - u, $ = l * s.size;
    if (e.solidCount(w) > f && h(T("This extrusion does not touch the body: draw the sketch where the face is.")), v > 1e-9 || h(T("This extrusion adds nothing to the body: it lies inside it.")), v > $ * (1 + 1e-6) + 1e-6)
      throw new U("kernel-failure", T`The exact kernel added ${Wr(v)} mm³ instead of at most ${Wr($)} mm³. The model was not changed.`);
    return w;
  }
  const d = s.through ? U2(e, o, a) : s.size, m = ou(e, t, n.id, i, c, a, -d, 0), p = e.subtract(o, m), b = u - e.volume(p), g = l * d;
  if (b > 1e-9 || h(T("This cut misses the body: draw the sketch where the face is.")), b > g * (1 + 1e-6) + 1e-6)
    throw new U("kernel-failure", T`The exact kernel cut ${Wr(b)} mm³ out of the body instead of at most ${Wr(g)} mm³. The model was not changed.`);
  e.volume(p) > 1e-9 || h(T("This cut takes away the whole body."));
  const M = Qy(o);
  return M && e.solidCount(p) === f && Math.abs(b - l * M.thickness) <= 1e-6 * Math.max(1, b) && ro(o, p), p;
}
const Ir = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Vi = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], $l = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], os = (e) => Math.hypot(e[0], e[1], e[2]), G2 = 500, V2 = (e) => {
  const t = e[0], n = Ir(e[e.length - 1], t), o = os(n);
  return o > 0 && e.every((s) => os($l(Ir(s, t), n)) / o < 1e-7 * Math.max(1, o));
};
function X2({ edges: e, faces: t }) {
  if (t.length > G2 || e.some((i) => i.faces.length !== 2 || !V2(i.points)))
    return;
  const n = t.map(() => []);
  for (const i of e)
    for (const a of i.faces)
      n[a].push(i.points[0], i.points[i.points.length - 1]);
  const o = Math.max(1, ...n.flat().map(os)), s = 1e-7 * o;
  if (t.some((i, a) => n[a].some((c) => Math.abs(Vi(Ir(c, i.point), i.normal)) > s)))
    return;
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i, a) => {
    const [c, l] = i.faces.map((u) => t[u].normal);
    Vi(c, l) > 0 && os($l(c, l)) < 1e-7 && r.add(a);
  }), r.size ? r : void 0;
}
function H2(e, t, n, o, s) {
  const r = _n(e, t, ""), i = Hu(r.positions, r.indices), a = e.volume(t);
  let c = e.polyhedron(i.points, i.faces.map((p) => p.holes.length ? p : p.outer), { tolerance: 2e-5 });
  if (!e.isValid(c) || Math.abs(e.volume(c) - a) > 1e-6 * a)
    return;
  const l = e.topology(c), u = 1e-5 * Math.max(1, ...i.points.map(os)), f = (p) => [p.points[0], p.points[p.points.length - 1]], h = /* @__PURE__ */ new Map(), d = l.faces.map(() => null);
  for (const [p, b] of n.edges.entries()) {
    if (o.has(p))
      continue;
    const [g, M] = f(b), y = l.edges.findIndex((w) => {
      const [v, $] = f(w), E = Ir($, v), x = os(E);
      return [g, M].every((A) => {
        const S = Ir(A, v), I = Vi(S, E) / x;
        return I > -u && I < x + u && os($l(S, E)) / x < u;
      });
    });
    if (y < 0)
      return;
    h.set(y, [...h.get(y) ?? [], p]);
    for (const w of b.faces)
      for (const v of l.edges[y].faces)
        Vi(n.faces[w].normal, l.faces[v].normal) > 1 - 1e-9 && (d[v] ?? (d[v] = n.faces[w].name));
  }
  let m = s;
  if (s && s !== "all" && "edgeIndices" in s) {
    const p = new Set(s.edgeIndices), b = [];
    for (const [g, M] of h) {
      const y = M.filter((w) => p.has(w)).length;
      if (y && y < M.length)
        return;
      y && b.push(g);
    }
    if (!b.length)
      return;
    m = { edgeIndices: b };
  }
  return d.some(Boolean) && (c = e.nameFaces(c, d)), { solid: c, edges: m };
}
function su(e, t, n, o) {
  let s, r;
  const i = () => (s = e.topology(t), r = X2(s), r);
  let a, c;
  try {
    a = o(t, n);
  } catch (l) {
    if (!(l instanceof U) || l.code !== "kernel-failure")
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
      return e.tessellate(a, pr), a;
    } catch (l) {
      c = l;
    }
  try {
    const l = H2(e, t, s, r, n);
    if (l) {
      const u = o(l.solid, l.edges);
      return e.tessellate(u, pr), u;
    }
  } catch {
  }
  if (a)
    return a;
  throw c;
}
const Xe = (e, t = "invalid-input") => {
  throw new U(t, e);
}, Pc = (e) => {
  const t = [e.start, ...e.segments.map(K2)], n = [];
  for (let o = e.segments.length - 1; o >= 0; o--) {
    const s = e.segments[o], r = t[o];
    n.push(s.kind === "line" ? { kind: "line", to: r } : s.kind === "arc" ? { kind: "arc", via: s.via, to: r } : { kind: "spline", through: [...s.through.slice(0, -1).reverse(), r] });
  }
  return { start: Zs(e), segments: n };
}, K2 = (e) => e.kind === "spline" ? e.through[e.through.length - 1] : e.to, W2 = (e, t) => {
  const n = (o) => [o[0] + t[0], o[1] + t[1], o[2] + t[2]];
  return { start: n(e.start), segments: e.segments.map((o) => o.kind === "line" ? { kind: "line", to: n(o.to) } : o.kind === "arc" ? { kind: "arc", via: n(o.via), to: n(o.to) } : { kind: "spline", through: o.through.map(n) }) };
}, qs = (e) => ({ start: e.start, segments: e.segments.map((t) => t.kind === "spline" ? { kind: "spline", through: t.through } : t) }), Ht = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), ur = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], qr = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], vs = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], jt = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n];
function q2(e, t, n, o = 32) {
  const s = ur(t, e), r = ur(n, e), i = qr(s, r), a = vs(i, i);
  if (a < 1e-18)
    return [t, n];
  const c = vs(s, s), l = vs(r, r), u = qr(r, i), f = qr(i, s), h = [e[0] + (c * u[0] + l * f[0]) / (2 * a), e[1] + (c * u[1] + l * f[1]) / (2 * a), e[2] + (c * u[2] + l * f[2]) / (2 * a)], d = Ht(e, h);
  if (!(d > 1e-12))
    return [t, n];
  const m = [(e[0] - h[0]) / d, (e[1] - h[1]) / d, (e[2] - h[2]) / d], p = Math.sqrt(a), b = [i[0] / p, i[1] / p, i[2] / p];
  let g = qr(b, m);
  const M = ($) => {
    const E = ur($, h), x = Math.atan2(vs(E, g), vs(E, m));
    return x < 0 ? x + 2 * Math.PI : x;
  }, y = M(t);
  let w = M(n);
  y > w && (g = [-g[0], -g[1], -g[2]], w = 2 * Math.PI - w);
  const v = [];
  for (let $ = 1; $ <= o; $++) {
    const E = w * ($ / o), x = Math.cos(E), A = Math.sin(E);
    v.push($ === o ? n : [h[0] + d * (x * m[0] + A * g[0]), h[1] + d * (x * m[1] + A * g[1]), h[2] + d * (x * m[2] + A * g[2])]);
  }
  return v;
}
function Y2(e, t = 16) {
  if (e.length <= 2)
    return e.slice(1);
  const n = e.length, o = [[2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1], 2 * e[0][2] - e[1][2]], ...e, [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1], 2 * e[n - 1][2] - e[n - 2][2]]], s = [];
  for (let r = 0; r < n - 1; r++) {
    const i = o[r], a = o[r + 1], c = o[r + 2], l = o[r + 3], u = 0, f = u + Math.max(1e-6, Math.sqrt(Ht(i, a))), h = f + Math.max(1e-6, Math.sqrt(Ht(a, c))), d = h + Math.max(1e-6, Math.sqrt(Ht(c, l)));
    for (let m = 1; m <= t; m++) {
      if (m === t) {
        s.push(c);
        continue;
      }
      const p = f + (h - f) * (m / t), b = jt(i, a, (p - u) / (f - u)), g = jt(a, c, (p - f) / (h - f)), M = jt(c, l, (p - h) / (d - h)), y = jt(b, g, (p - u) / (h - u)), w = jt(g, M, (p - f) / (d - f));
      s.push(jt(y, w, (p - f) / (h - f)));
    }
  }
  return s;
}
function $o(e, t) {
  const n = [e.start];
  let o = e.start;
  for (const c of e.segments)
    if (c.kind === "line") {
      for (let l = 1; l <= 16; l++)
        n.push(l === 16 ? c.to : jt(o, c.to, l / 16));
      o = c.to;
    } else c.kind === "arc" ? (n.push(...q2(o, c.via, c.to)), o = c.to) : (n.push(...Y2([o, ...c.through])), o = c.through[c.through.length - 1]);
  const s = [0];
  for (let c = 1; c < n.length; c++)
    s.push(s[c - 1] + Ht(n[c - 1], n[c]));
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
    i.push(jt(n[a], n[a + 1], f));
  }
  return i.push(n[n.length - 1]), i;
}
function Z2(e, t = 13) {
  const n = $o(e[0], t), o = $o(e[1], t), s = $o(Pc(e[2]), t), r = $o(Pc(e[3]), t), i = n[0], a = n[t - 1], c = s[t - 1], l = s[0], u = [];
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
function Yr(e, t, n) {
  const o = e.length;
  if (o === 2) {
    const a = e[1] - e[0], c = a > 1e-12 ? (n - e[0]) / a : 0;
    return jt(t[0], t[1], c);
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
function J2(e, t) {
  let n = 0, o = 0, s = 1 / 0;
  for (let r = 0; r < e.length; r++)
    for (let i = 0; i < t.length; i++) {
      const a = e[r][0] - t[i][0], c = e[r][1] - t[i][1], l = e[r][2] - t[i][2], u = a * a + c * c + l * l;
      u < s && (s = u, n = r, o = i);
    }
  return { ua: n / (e.length - 1), ub: o / (t.length - 1), point: jt(e[n], t[o], 0.5), dist: Math.sqrt(s) };
}
function Q2(e, t, n, o = 9) {
  const s = e.length, r = t.length, i = 65, a = e.map((y) => $o(y, i)), c = t.map((y) => $o(y, i)), l = Math.max(1, ...[...a, ...c].flat().flatMap((y) => y.map(Math.abs))), u = Math.max(0.25, 0.01 * l), f = Array.from({ length: s }, () => new Array(r)), h = new Array(r).fill(0), d = new Array(s).fill(0);
  for (let y = 0; y < s; y++)
    for (let w = 0; w < r; w++) {
      const v = J2(a[y], c[w]);
      v.dist > u && Xe(T`${n}: U curve ${y + 1} and V curve ${w + 1} miss by ${v.dist.toPrecision(3)} mm. All U and V curves of a network must intersect.`), f[y][w] = v.point, h[w] += v.ua, d[y] += v.ub;
    }
  const m = h.map((y, w) => w === 0 ? 0 : w === r - 1 ? 1 : y / s), p = d.map((y, w) => w === 0 ? 0 : w === s - 1 ? 1 : y / r);
  for (let y = 1; y < r; y++)
    m[y] > m[y - 1] + 1e-6 || Xe(T`${n}: V curves must cross the U curves in strictly increasing order.`);
  for (let y = 1; y < s; y++)
    p[y] > p[y - 1] + 1e-6 || Xe(T`${n}: U curves must cross the V curves in strictly increasing order.`);
  const b = e.map((y) => $o(y, o)), g = t.map((y) => $o(y, o)), M = [];
  for (let y = 0; y < o; y++) {
    const w = y / (o - 1), v = [];
    for (let $ = 0; $ < o; $++) {
      const E = $ / (o - 1), x = Yr(p, b.map((I) => I[$]), w), A = Yr(m, g.map((I) => I[y]), E), S = Yr(p, f.map((I) => Yr(m, I, E)), w);
      v.push([x[0] + A[0] - S[0], x[1] + A[1] - S[1], x[2] + A[2] - S[2]]);
    }
    M.push(v);
  }
  return M;
}
function eM(e, t, n) {
  const o = (m, p, b, g) => {
    const M = m[g];
    let y = p;
    if (b >= M)
      y = g - 1;
    else
      for (; y < g - 1 && m[y + 1] <= b; )
        y++;
    const w = new Array(p + 1).fill(0);
    w[0] = 1;
    const v = new Array(p + 1).fill(0), $ = new Array(p + 1).fill(0);
    for (let E = 1; E <= p; E++) {
      v[E] = b - m[y + 1 - E], $[E] = m[y + E] - b;
      let x = 0;
      for (let A = 0; A < E; A++) {
        const S = $[A + 1] + v[E - A], I = S ? w[A] / S : 0;
        w[A] = x + $[A + 1] * I, x = v[E - A] * I;
      }
      w[E] = x;
    }
    return { k: y, N: w };
  }, [s, r] = e.degrees, i = e.points.length, a = e.points[0].length, c = o(e.knots[0], s, t, i), l = o(e.knots[1], r, n, a);
  let u = 0, f = 0, h = 0, d = 0;
  for (let m = 0; m <= s; m++)
    for (let p = 0; p <= r; p++) {
      const b = c.k - s + m, g = l.k - r + p, M = e.points[b][g], y = (e.weights ? e.weights[b][g] : 1) * c.N[m] * l.N[p];
      u += y * M[0], f += y * M[1], h += y * M[2], d += y;
    }
  return d > 1e-15 ? [u / d, f / d, h / d] : [u, f, h];
}
function Zr(e, t, n) {
  let o = 3 * e[0] - 4 * t[0] + n[0], s = 3 * e[1] - 4 * t[1] + n[1], r = 3 * e[2] - 4 * t[2] + n[2], i = Math.hypot(o, s, r);
  return i < 1e-12 && (o = e[0] - t[0], s = e[1] - t[1], r = e[2] - t[2], i = Math.hypot(o, s, r)), i > 1e-12 ? [o / i, s / i, r / i] : [0, 0, 0];
}
function tM(e, t, n, o, s) {
  e.sheet.topology(n).faces.length !== 1 && Xe(T`${t}: only a single-face sheet can be extended.`);
  const i = e.sheet.nurbsOf(n, 0), [a, c] = i.degrees, l = i.points.length, u = i.points[0].length, f = i.knots[0][a], h = i.knots[0][l], d = i.knots[1][c], m = i.knots[1][u], p = 7;
  let b = Array.from({ length: p }, (y, w) => {
    const v = d + (m - d) * (w / (p - 1));
    return Array.from({ length: p }, ($, E) => eM(i, f + (h - f) * (E / (p - 1)), v));
  });
  const g = (y, w, v) => [y[0] + w[0] * v, y[1] + w[1] * v, y[2] + w[2] * v];
  if ((s === "all" || s === "u0") && (b = b.map((y) => [g(y[0], Zr(y[0], y[1], y[2]), o), ...y])), (s === "all" || s === "u1") && (b = b.map((y) => {
    const w = y.length - 1;
    return [...y, g(y[w], Zr(y[w], y[w - 1], y[w - 2]), o)];
  })), s === "all" || s === "v0") {
    const y = b[0].length;
    b = [Array.from({ length: y }, (v, $) => g(b[0][$], Zr(b[0][$], b[1][$], b[2][$]), o)), ...b];
  }
  if (s === "all" || s === "v1") {
    const y = b.length - 1, w = b[0].length, v = Array.from({ length: w }, ($, E) => g(b[y][E], Zr(b[y][E], b[y - 1][E], b[y - 2][E]), o));
    b = [...b, v];
  }
  const M = e.sheet.grid(b);
  return ls(e, t, M), M;
}
function nM(e, t) {
  const n = Ht(e.start, t.start) + Ht(Zs(e), Zs(t));
  return Ht(e.start, Zs(t)) + Ht(Zs(e), t.start) < n - 1e-9 ? { b: Pc(t), turned: !0 } : { b: t, turned: !1 };
}
function Ys(e, t, n) {
  const { scale: o, rotation: s, position: r } = n.transform;
  let i = t;
  return o.some((a) => a !== 1) && (i = e.sheet.scale(i, o)), [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, c) => {
    s[c] && (i = e.sheet.rotate(i, a, s[c]));
  }), r.some((a) => a !== 0) && (i = e.sheet.translate(i, r)), i;
}
function Vd(e, t = 45) {
  const n = e.length, o = e[0]?.length ?? 0, s = Math.cos(t * Math.PI / 180), r = (c, l, u) => {
    const f = ur(l, c), h = ur(u, l), d = Math.hypot(f[0], f[1], f[2]), m = Math.hypot(h[0], h[1], h[2]);
    return d > 1e-6 && m > 1e-6 ? vs(f, h) / (d * m) < s : null;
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
function ru(e) {
  return e.length >= 4 ? [...e] : e.length === 2 ? [e[0], jt(e[0], e[1], 1 / 3), jt(e[0], e[1], 2 / 3), e[1]] : [e[0], jt(e[0], e[1], 0.5), e[1], jt(e[1], e[2], 0.5), e[2]];
}
function oM(e, t) {
  const n = t.length, o = t[0]?.length ?? 0, { rows: s, cols: r } = Vd(t);
  if (!s.length && !r.length)
    return e.sheet.grid(t);
  const i = [0, ...s, n - 1], a = [0, ...r, o - 1];
  if ((i.length - 1) * (a.length - 1) > 64)
    return e.sheet.grid(t);
  const c = [];
  for (let u = 0; u < i.length - 1; u++)
    for (let f = 0; f < a.length - 1; f++) {
      const h = t.slice(i[u], i[u + 1] + 1).map((b) => ru(b.slice(a[f], a[f + 1] + 1))), d = h[0].length, m = Array.from({ length: d }, (b, g) => ru(h.map((M) => M[g]))), p = Array.from({ length: m[0].length }, (b, g) => Array.from({ length: d }, (M, y) => m[y][g]));
      c.push(e.sheet.grid(p));
    }
  const l = e.sheet.stitch(c);
  return l.kind === "sheet" ? l.sheet : e.sheet.grid(t);
}
function Xd(e, t, n) {
  let o, s, r = !1;
  switch (n.from) {
    case "grid":
      o = oM(e, n.rows);
      break;
    case "cloud": {
      const i = n.points, a = [0, 1, 2].map((h) => Math.min(...i.map((d) => d[h]))), c = [0, 1, 2].map((h) => Math.max(...i.map((d) => d[h]))), l = Math.hypot(...c.map((h, d) => h - a[d])), u = e.sheet.fitPoints(i, { ...n.controls !== void 0 ? { controls: n.controls } : {}, ...n.smoothing !== void 0 ? { smoothing: n.smoothing } : {} });
      o = u.sheet, s = { maxDistance: u.report.maxDistance, rmsDistance: u.report.rmsDistance };
      const f = n.tolerance ?? gp(l);
      s.maxDistance <= f || Xe(T`${n.name}: the points lie up to ${s.maxDistance.toPrecision(3)} mm from the fitted surface, more than the ${f.toPrecision(3)} mm allowed. They are no surface seen from one side (a height field). Give them as rows (a grid), or allow more with --tolerance.`);
      break;
    }
    case "between": {
      const i = nM(n.curves[0], n.curves[1]);
      r = i.turned, o = e.sheet.ruled(qs(n.curves[0]), qs(i.b));
      break;
    }
    case "along": {
      const i = Bt(n.distance, t), a = n.direction.map((c) => c * i);
      o = e.sheet.ruled(qs(n.curves[0]), qs(W2(n.curves[0], a)));
      break;
    }
    case "fill":
      o = e.sheet.fill(n.curves.map(qs), { tangent: !1 });
      break;
    case "coons":
      o = e.sheet.grid(Z2(n.curves));
      break;
    case "network":
      o = e.sheet.grid(Q2(n.uCurves, n.vCurves, n.name));
      break;
  }
  return ls(e, n.name, o), { sheet: o, ...s ? { fit: s } : {}, ...r ? { turned: r } : {} };
}
function ls(e, t, n) {
  const o = e.sheet.problems(n);
  o.length && Xe(T`${t}: the kernel finds the surface faulty (${o.slice(0, 3).join("; ")}). It was not used.`, "kernel-failure");
  const s = e.sheet.bbox(n), r = Math.max(1e-6, ...[0, 1, 2].map((l) => s.max[l] - s.min[l])), i = e.sheet.area(n), a = e.sheet.tessellate(n, { tolerance: r * 1e-4, angleDeg: 5 }), c = Hd(a);
  Math.abs(i - c) <= 0.01 * i + r * r * 1e-9 || Xe(T`${t}: the kernel gives the surface ${i.toPrecision(6)} mm², but its mesh has ${c.toPrecision(6)} mm². It was not used.`, "kernel-failure");
}
const Hd = ({ positions: e, indices: t }) => {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const s = 3 * t[o], r = 3 * t[o + 1], i = 3 * t[o + 2], a = [e[r] - e[s], e[r + 1] - e[s + 1], e[r + 2] - e[s + 2]], c = [e[i] - e[s], e[i + 1] - e[s + 1], e[i + 2] - e[s + 2]];
    n += Math.hypot(a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]) / 2;
  }
  return n;
};
function Eo(e, t, n, o) {
  const s = o.cache.get(n);
  if (s)
    return s;
  const r = t.nodes[n];
  let i;
  if (r?.kind === "surface")
    i = Ys(e, Xd(e, t, r).sheet, r);
  else if (r?.kind === "exact-feature" && r.operation === "join") {
    const a = El(e, t, r, wo(r, t).surface, o);
    if (a.kind === "solid")
      return Xe(T`${r.name} is closed: it is a solid now, not a sheet. Use it as a body.`);
    i = Ys(e, a.sheet, r);
  } else if (r?.kind === "exact-feature" && r.operation === "sheet-fillet") {
    const a = wo(r, t).surface, c = Eo(e, t, r.source, o), l = Eo(e, t, r.others[0], o);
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
    ls(e, r.name, u), i = Ys(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "trim") {
    const a = wo(r, t).surface, c = Eo(e, t, r.source, o), l = o.solid(r.others[0]), u = e.sheet.trim(c, l, a.keep === "inside" ? "inside" : "outside");
    ls(e, r.name, u), i = Ys(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "extend") {
    const a = wo(r, t).surface, c = Eo(e, t, r.source, o), l = a.keep ?? "all";
    i = Ys(e, tM(e, r.name, c, a.size, l), r);
  } else
    return Xe(T`${r?.name ?? n} is a solid, not a sheet. Thicken, join and cut take sheets; use Split for a flat cut of a solid.`);
  return o.cache.set(n, i), i;
}
function Kd(e) {
  const t = e.edges.filter((a) => a.faces.length === 1), n = new Set(t.map((a) => a.index)), o = [], s = (a) => {
    const c = e.edges[a].points;
    return [c[0], c[c.length - 1]];
  }, r = Math.max(1, ...t.flatMap((a) => a.points.flatMap((c) => c.map(Math.abs)))), i = 1e-6 * r;
  for (; n.size; ) {
    const a = n.values().next().value;
    n.delete(a);
    const c = [a];
    let [l, u] = s(a);
    for (let f = !0; f && Ht(l, u) > i; ) {
      f = !1;
      for (const h of n) {
        const [d, m] = s(h);
        if (Ht(d, u) <= i)
          u = m;
        else if (Ht(m, u) <= i)
          u = d;
        else if (Ht(d, l) <= i)
          l = m;
        else if (Ht(m, l) <= i)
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
function sM(e, t) {
  const n = t.flatMap((c) => e.edges[c].points), o = n.length, s = [0, 1, 2].map((c) => n.reduce((l, u) => l + u[c], 0) / o), r = [0, 0, 0];
  for (let c = 0; c < o; c++) {
    const l = n[c], u = n[(c + 1) % o];
    r[0] += (l[1] - u[1]) * (l[2] + u[2]), r[1] += (l[2] - u[2]) * (l[0] + u[0]), r[2] += (l[0] - u[0]) * (l[1] + u[1]);
  }
  const i = Math.hypot(...r), a = Math.max(...[0, 1, 2].map((c) => Math.max(...n.map((l) => l[c])) - Math.min(...n.map((l) => l[c]))));
  return i < 1e-12 ? { off: 1 / 0, size: a } : { off: Math.max(...n.map((c) => Math.abs(c.reduce((l, u, f) => l + (u - s[f]) * r[f], 0)) / i)), size: a };
}
function El(e, t, n, o, s) {
  const r = [n.source, ...n.others ?? []].map((m) => Eo(e, t, m, s)), i = o.size;
  let a = e.sheet.stitch(r, { tolerance: i }), c = r.reduce((m, p) => m + e.sheet.area(p), 0);
  if (o.close && a.kind === "sheet") {
    const m = a.sheet, p = e.sheet.topology(m), b = [];
    for (const g of Kd(p)) {
      const { off: M, size: y } = sM(p, g);
      M <= Math.max(1e-6 * y, i) || Xe(T`${n.name}: an opening of ${y.toPrecision(3)} mm is not flat (${M === 1 / 0 ? "its edges do not go round" : `${M.toPrecision(2)} mm out of its plane`}), so it cannot be capped. Fill it with a surface (surface fill) and join that.`), b.push(e.sheet.fill([{ body: m, edgeIndices: g }], { tangent: !1 }));
    }
    c += b.reduce((g, M) => g + e.sheet.area(M), 0), b.length && (a = e.sheet.stitch([m, ...b], { tolerance: i }));
  }
  if (a.kind === "sheet")
    return ls(e, n.name, a.sheet), { kind: "sheet", sheet: a.sheet, open: a.report.openEdges };
  const l = a.solid, u = e.volume(l), f = e.bbox(l), h = Math.max(...[0, 1, 2].map((m) => f.max[m] - f.min[m]));
  (!(u > 1e-6 * h ** 3) || !e.isValid(l)) && Xe(T`${n.name}: the pieces close, but around no volume (${u.toPrecision(3)} mm³): some lie on each other. Leave out the doubled piece.`);
  const d = e.area(l);
  return Math.abs(d - c) <= 1e-6 * c + 1e-9 || Xe(T`${n.name}: the joined body has ${d.toPrecision(7)} mm² of surface, its pieces ${c.toPrecision(7)} mm². It was not used.`, "kernel-failure"), Sl(e, n.name, l, u), { kind: "solid", solid: l, open: 0 };
}
function rM(e, t, n, o) {
  Sl(e, t, n, o);
}
function Sl(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u])), i = r * 1e-4, a = e.tessellate(n, { tolerance: i, angleDeg: 5 }), c = Er(a), l = Hd(a);
  Math.abs(o - c) <= 1.5 * i * l + 1e-6 * o || Xe(T`${t}: the kernel gives it ${o.toPrecision(7)} mm³, but its surface encloses ${c.toPrecision(7)} mm³. It was not used.`, "kernel-failure");
}
function iM(e, t, n, o, s) {
  if (o.operation === "thicken") {
    const p = Eo(e, t, n.source, s), b = e.sheet.area(p), g = Math.abs(o.size), M = e.sheet.thicken(p, o.size, o.both ? { both: !0 } : {}), y = e.volume(M), w = e.sheet.bbox(p), v = e.bbox(M);
    (!e.isValid(M) || e.solidCount(M) !== 1) && Xe(T`${n.name}: the thickened sheet is not one closed solid.`, "kernel-failure");
    const $ = e.sheet.topology(p).edges.reduce((S, I) => S + (I.faces.length === 1 ? I.length : 0), 0), E = (e.area(M) - $ * g) / 2, x = E * g;
    y >= 0.5 * b * g && y <= 1.5 * b * g && Math.abs(y - x) <= 0.02 * x || Xe(T`${n.name}: a sheet of ${b.toPrecision(6)} mm² thickened by ${g} mm has ${y.toPrecision(6)} mm³; its surface says ${x.toPrecision(6)} mm³. It was not used.`, "kernel-failure");
    const A = Math.max(...[0, 1, 2].flatMap((S) => [w.min[S] - v.min[S], v.max[S] - w.max[S]]));
    return A > g * (1 + 1e-6) + 1e-4 && Xe(T`${n.name}: the thickened sheet reaches ${A.toPrecision(3)} mm beyond the sheet, more than its thickness. It was not used.`, "kernel-failure"), Sl(e, n.name, M, y), M;
  }
  if (o.operation === "join") {
    const p = El(e, t, n, o, s);
    return p.kind === "sheet" && Xe(T`${n.name}: ${p.open} edges are still open, so it is a sheet, not a solid. Join the missing pieces, or close flat openings (surface close). ${Ai(n)}`), p.solid;
  }
  (o.operation === "sheet-fillet" || o.operation === "trim" || o.operation === "extend") && Xe(Ai(n));
  const r = s.solid(n.source), i = Eo(e, t, n.others[0], s);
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
const aM = (e, t, n) => e.nameFaces(t, zi(e.topology(t)).map((o) => Gt(n, o)));
function Fa(e, t, n) {
  const o = e.sheet.tessellate(t, pr), s = [], r = [], i = new Cs(), a = new Uint32Array(o.positions.length / 3), c = (u) => {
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
  r.length || Xe(T`${n}: the surface has no area to show.`, "kernel-failure"), (s.length > Ku || r.length > Wu) && Xe(T`${n}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`, "unsupported");
  const l = e.sheet.topology(t).edges.filter((u) => u.faces.length === 1).slice(0, 4096).map((u) => u.points.slice(0, 1e3).flatMap((f) => f.map(c)));
  return { positions: s, indices: r, sheet: !0, ...l.length ? { openEdges: l } : {} };
}
function cM(e, t, n, o) {
  const s = t.nodes[n];
  if (s?.kind === "surface") {
    const i = Xd(e, t, s);
    return { display: { sourceKey: pp(t, n), ...Fa(e, i.sheet, s.name), ...i.fit ? { fit: i.fit } : {} }, area: e.sheet.area(i.sheet) };
  }
  if (s?.kind !== "exact-feature")
    return;
  if (s.operation === "sheet-fillet" || s.operation === "trim" || s.operation === "extend") {
    const i = Eo(e, t, n, o);
    return { display: { sourceKey: gr(t, n), ...Fa(e, i, s.name) }, area: e.sheet.area(i) };
  }
  if (s.operation !== "join")
    return;
  const r = El(e, t, s, wo(s, t).surface, o);
  if (r.kind !== "solid")
    return { display: { sourceKey: gr(t, n), ...Fa(e, r.sheet, s.name) }, area: e.sheet.area(r.sheet) };
}
class ks extends U {
  constructor(n, o) {
    super(n.code, n.message, o);
    Me(this, "diagnostic");
    this.diagnostic = n, this.name = "ExactLoweringError";
  }
}
const Go = (e) => {
  throw new U("unsupported", e);
};
function iu(e, t, n) {
  if (!n?.some((s) => s !== 0))
    return Dl([...t]), e.profile.polygon([t]);
  Dl([...t], [...n]);
  const o = t.map((s, r) => {
    const i = t[(r + 1) % t.length], a = n[r] ?? 0;
    return a ? { kind: "arc", via: kr(s, i, a), to: i } : { kind: "line", to: i };
  });
  return e.profile.path(t[0], o);
}
const Ra = (e, t, n) => {
  const o = e.profile.circle(n);
  return t[0] || t[1] ? e.profile.translate(o, [t[0], t[1]]) : o;
};
function xs(e, t, n) {
  const o = t.profile;
  switch (o.kind) {
    case "rectangle":
      return e.profile.rectangle(Bt(o.width, n), Bt(o.depth, n), !0);
    case "circle":
      return Ra(e, o.center ?? [0, 0], Bt(o.radius, n));
    case "outline":
      return iu(e, o.points, o.bulges);
    case "region": {
      wp(o.loops, (i) => Bt(i, n));
      const s = (i) => i.kind === "circle" ? Ra(e, [Bt(i.center[0], n), Bt(i.center[1], n)], Bt(i.radius, n)) : iu(e, i.points, i.bulges), r = o.loops.map(s).map((i) => ({ profile: i, area: e.profile.area(i) })).sort((i, a) => a.area - i.area);
      return e.profile.subtract(r[0].profile, ...r.slice(1).map((i) => i.profile));
    }
    case "drawing": {
      const s = (i) => i.kind === "circle" ? Ra(e, i.center, i.radius) : e.profile.path(i.points[0], i.points.map((a, c) => {
        const l = i.points[(c + 1) % i.points.length], u = i.bulges[c];
        return u ? { kind: "arc", via: kr(a, l, u), to: l } : { kind: "line", to: l };
      })), r = eh(o).map(({ outer: i, holes: a }) => a.length ? e.profile.subtract(s(i), ...a.map(s)) : s(i));
      return r.length > 1 ? e.profile.union(r[0], ...r.slice(1)) : r[0];
    }
    case "path":
      return Go("Close the sketch path before creating a solid.");
    default:
      return Go(`Sketch profile '${o.kind}' has no exact lowering.`);
  }
}
function Ro(e, t, n) {
  let o = t;
  return [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((s, r) => {
    n[r] && (o = e.rotate(o, s, n[r]));
  }), o;
}
const ss = () => ({ origins: /* @__PURE__ */ new Map(), old: /* @__PURE__ */ new Map() }), lM = /* @__PURE__ */ new Set(["box", "cylinder", "sphere", "hole", "code", "extrusion", "revolution", "loft", "exact-body", "mesh"]);
function fM(e, t, n, o, s, r = !1) {
  const i = e.topology(t), { faces: a } = i, { id: c } = n;
  if (r)
    return o.unsteady = !0, e.nameFaces(t, zi(i).map((h) => Gt(c, h)));
  if (Pp.has(n.kind)) {
    if (n.kind !== "exact-body")
      for (const h of a)
        o.origins.set(nr(c, h.index), `${c}~${n.kind}.${h.index}/${a.length}`);
    return e.nameFaces(t, a.map((h) => nr(c, h.index)));
  }
  const l = zi(i).map((h) => Gt(c, h)), u = s ? Kh(s.shape) : n.kind !== "extrusion" && n.kind !== "loft", f = n.kind === "code" ? Us(n.program.version + n.program.source) : "";
  return u || (o.unsteady = !0), l.forEach((h, d) => {
    o.old.set(nr(c, d), { name: h, sure: u });
    const m = s && a[d].name && s.names.origins.get(a[d].name);
    m && o.origins.set(h, `${c}~${f}.${m}`);
  }), e.nameFaces(t, l);
}
const uM = (e, t, n, o) => e.nameFaces(t, e.topology(t).faces.map((s) => co(s.name) ? kp(n, o, s.name) : null));
function Ps(e, t, n, o) {
  return Mp(e.topology(n), o, (s) => Pr(t, s));
}
function hM(e, t) {
  const n = t.lastIndexOf("/") + 1, o = e.old.get(t.slice(n));
  return o ? { name: t.slice(0, n) + o.name, sure: o.sure } : void 0;
}
function Wd(e) {
  const t = new Map([...e.old].map(([n, { name: o, sure: s }]) => [o, { name: n, sure: s }]));
  return (n) => {
    const o = n.lastIndexOf("/") + 1, s = t.get(n.slice(o));
    return s && { name: n.slice(0, o) + s.name, sure: s.sure };
  };
}
function Al(e, t, n, o, s, r) {
  const i = Zc(n.edges) ? n.edges.group : void 0;
  if (i)
    return bp(e.topology(o), i, t, n);
  if (!s.some((v) => yp(t, v)))
    return Ps(e, t, o, s);
  let a = !0;
  const c = s.map((v) => ({ ...v, faces: v.faces.map(($) => {
    if (!Ju(t, $))
      return $;
    const E = hM(r, $);
    return E?.sure || (a = !1), E?.name ?? $;
  }).sort() }));
  if (a)
    return Ps(e, t, o, c);
  const l = () => {
    throw new th([], T("Its edges were chosen in an older version by face numbers that can change, and nothing shows any more which edges were meant. Choose the edges again; nothing was rebuilt."));
  }, { display: u } = n;
  if (!u || u.sourceKey !== gr(t, n.id))
    return l();
  const f = e.topology(o), h = f.edges.reduce((v, $) => $.points.reduce((E, x) => Math.max(E, ...x.map(Math.abs)), v), 1), { size: d, endSize: m, operation: p } = wo(n, t), b = 2 * pr.tolerance, g = f.edges.flatMap((v, $) => {
    const E = v.points.length, x = v.curve === "line", A = x ? [v.points[0].map((S, I) => (S + v.points[E - 1][I]) / 2)] : Array.from({ length: Math.min(5, E) }, (S, I) => v.points[Math.round((E - 1) * (0.3 + 0.1 * I))]);
    return Math.max(...A.map((S) => Qp(S, u))) > (x ? 1e-5 * h : b) ? [$] : [];
  }), M = Er(u), y = (v) => {
    if (!v.every(($) => g.includes($)))
      return !1;
    try {
      const $ = p === "fillet" ? e.fillet(o, m !== void 0 ? { start: d, end: m } : d, { edgeIndices: v }) : $r(e, o, d, { edgeIndices: v });
      return Math.abs(Er(_n(e, $, n.name)) - M) <= 1e-6 * Math.abs(M);
    } catch {
      return !1;
    }
  };
  let w;
  try {
    w = Ps(e, t, o, c);
  } catch {
  }
  return w && y(w) ? w : g.length === s.length && y(g) ? g : l();
}
function Tl(e, t, n, o) {
  const { faces: s } = e.topology(n), r = /* @__PURE__ */ new Set();
  for (const i of o) {
    let a;
    if ("face" in i) {
      if (a = s.flatMap((c) => c.name === i.face ? [c.index] : []), !a.length)
        throw new U("invalid-input", T`The face ${Pr(t, i.face)} no longer exists after an upstream change. Choose the face again; nothing was rebuilt.`);
    } else {
      const [c, l, u] = i.faceNormal, f = (p) => p[0] * c + p[1] * l + p[2] * u, h = s.filter((p) => p.surface === "plane" && f(p.normal) > 1 - 1e-9), d = Math.max(...h.map((p) => f(p.point))), m = i.outermost ? h.filter((p) => d - f(p.point) < 1e-6 * Math.max(1, Math.abs(d))) : h;
      if (!m.length || !i.outermost && m.length > 1)
        throw new U("invalid-input", m.length ? T`Several flat faces look in the direction ${i.faceNormal.join(", ")}; choose one by its name.` : T`No flat face looks in the direction ${i.faceNormal.join(", ")}.`);
      a = m.map((p) => p.index);
    }
    for (const c of a)
      r.add(c);
  }
  return [...r];
}
function dM(e, t, n, o) {
  if ("origin" in o)
    return o;
  const { faces: s } = e.topology(n), [r, ...i] = Tl(e, t, n, [o]).map((c) => s[c]), a = (c) => c.surface === "plane" && c.normal.every((l, u) => Math.abs(l - r.normal[u]) < 1e-9) && Math.abs(c.normal.reduce((l, u, f) => l + u * (c.point[f] - r.point[f]), 0)) < 1e-6;
  if (r.surface !== "plane" || !i.every(a))
    throw new U("invalid-input", T("The face that keeps its size must be flat."));
  return { origin: r.point, normal: r.normal.map((c) => -c) };
}
const mM = (e) => e === "fillet" || e === "chamfer";
function au(e, t, n, o, s) {
  const { operation: r, size: i } = o, a = (c) => ({ faceIndices: Tl(e, t, n, c) });
  if (r === "fillet")
    return o.endSize === void 0 ? su(e, n, s, (c, l) => qb(e, c, i, l)) : e.fillet(n, { start: i, end: o.endSize }, s);
  if (r === "chamfer") {
    if (!o.measuredOn)
      return su(e, n, s, (l, u) => $r(e, l, i, u));
    const c = a(o.measuredOn);
    return $r(e, n, i, s, o.angle !== void 0 ? { angle: o.angle, reference: c } : { distance2: o.distance2, reference: c });
  }
  if (r === "shell") {
    const { openFaces: c = [], direction: l, corners: u } = o, f = { ...l ? { direction: l } : {}, ...u ? { corners: u } : {} };
    return c.every((h) => "faceNormal" in h) ? e.shell(n, i, c, f) : e.shell(n, i, a(c), f);
  }
  return r === "remove-faces" ? e.removeFaces(n, a(o.faces)) : r === "remove-fillets" ? e.removeFillets(n, o.faces?.length ? a(o.faces) : void 0) : r === "offset-faces" ? e.offsetFaces(n, a(o.faces), i) : e.draft(n, a(o.faces), i, dM(e, t, n, o.neutral));
}
const cu = /* @__PURE__ */ new WeakMap(), pM = (e) => {
  let t = cu.get(e);
  return t || (t = /* @__PURE__ */ new Map(), cu.set(e, t)), t;
}, gM = (e, t, n, o) => o.form || !Yc(n.positions, n.indices) || ea(t).has(n.id) ? void 0 : Fb(e, n.positions, n.indices), Nc = (e, t) => {
  const n = e.nodes[t];
  return n.kind === "mesh" ? !n.surface && !!Yc(n.positions, n.indices) && !ea(e).has(t) : us(n).some((o) => Nc(e, o));
}, qd = (e, t) => e.nodes[t].kind === "mesh" || us(e.nodes[t]).some((n) => qd(e, n)), bM = /* @__PURE__ */ new Set(["boolean", "pattern", "mesh", "extrusion", "revolution", "code", "exact-feature"]);
function vt(e, t, n, o, s, r, i = !1, a, c = ss(), l) {
  const u = i ? "named:" + n : n, f = s.get(u);
  if (f)
    return f;
  const h = t.nodes[n], d = bM.has(h.kind) && a?.kept, m = d ? d.key(t, n, o, c.form) : void 0, p = m && (h.kind === "exact-feature" ? JSON.stringify(r ?? null) : "") + m;
  if (d && p !== void 0) {
    const b = d.find(p, i);
    if (b)
      return lu(c, b.notes), s.set(u, b.solid), b.solid;
    const g = { ...ss(), ...c.form ? { form: c.form } : {} }, M = performance.now(), y = fu(e, t, n, o, s, r, i, a, g, l);
    return lu(c, g), a.owns(y) || d.offer(p, i, y, g, performance.now() - M), y;
  }
  return fu(e, t, n, o, s, r, i, a, c, l);
}
function lu(e, t) {
  for (const [n, o] of t.origins)
    e.origins.set(n, o);
  for (const [n, o] of t.old)
    e.old.set(n, o);
  t.unsteady && (e.unsteady = !0);
}
function fu(e, t, n, o, s, r, i, a, c, l) {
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
        const y = Tp(f);
        h = e.revolve(e.profile.polygon([y]), 360), i && (h = hc(e, h, Vh(y), !1));
        break;
      }
      case "code": {
        const y = a?.script(f.program);
        if (y) {
          i ? (d = y, h = y.solid) : h = e.nameFaces(y.solid, e.topology(y.solid).faces.map(() => ""));
          break;
        }
        const { shape: w } = Ji(f.program), v = i ? Hh(w) : void 0, $ = so(e, w, v);
        if (v && (d = { shape: w, names: v }), !$)
          throw new U("invalid-input", "Code produces no printable solid.");
        h = $;
        break;
      }
      case "extrusion": {
        const { distance: y, start: w, plane: v, datumTransform: $ } = Ap(f, t), E = t.sketches[f.sketchId];
        h = e.extrude(xs(e, E, t), y), i && (h = Io(e, h, Ts(E, (x) => Bt(x, t)))), w && (h = e.translate(h, [0, 0, w])), v === "XZ" ? h = Ro(e, h, [90, 0, 0]) : v === "YZ" && (h = Ro(e, h, [90, 0, 90])), $ && ($.rotation.some((x) => x !== 0) && (h = Ro(e, h, $.rotation)), $.position.some((x) => x !== 0) && (h = e.translate(h, $.position)));
        break;
      }
      case "revolution": {
        const { plane: y, datumTransform: w, angle: v, axisOffset: $ } = Sp(f, t);
        let E = xs(e, t.sketches[f.sketchId], t);
        $ && (E = e.profile.translate(E, [-$, 0])), h = dl(e, E, v), i && (h = hc(e, h, mb(Ts(t.sketches[f.sketchId], (x) => Bt(x, t)), -$), e.profile.bounds(E).max[0] <= 0)), y === "XY" ? h = Ro(e, h, [-90, 0, 0]) : y === "YZ" && (h = Ro(e, h, [0, 0, 90])), $ && (h = e.translate(h, y === "YZ" ? [0, $, 0] : [$, 0, 0])), w && (w.rotation.some((x) => x !== 0) && (h = Ro(e, h, w.rotation)), w.position.some((x) => x !== 0) && (h = e.translate(h, w.position)));
        break;
      }
      case "loft": {
        const y = Eb(e, t, f, (w) => xs(e, w, t), i ? (w) => Ts(w, (v) => Bt(v, t)) : void 0, (w) => vt(e, t, w, o, s, r, !0, a, c, l));
        l?.shown(t, f, () => _n(e, y, f.name)), h = y;
        break;
      }
      case "mirror": {
        if (f.suppressed) {
          h = vt(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const { axis: y, offset: w } = Ep(f, t), v = [0, 0, 0];
        v[y] = 1;
        const $ = vt(e, t, f.source, o, s, r, i, a, c, l);
        if (h = e.mirror($, v), w) {
          const x = [0, 0, 0];
          x[y] = 2 * w, h = e.translate(h, x);
        }
        const E = (x) => x.map((A, S) => S === y ? -A : A);
        Yf($, h, E, (x) => E(x).map((A, S) => S === y ? A + 2 * w : A));
        break;
      }
      case "rib": {
        const y = vt(e, t, f.source, o, s, r, i, a, c, l);
        h = f.suppressed ? y : Wh(e, y, $p(f, t), (w) => so(e, w)), f.suppressed || (c.unsteady = !0);
        break;
      }
      case "split": {
        if (f.suppressed) {
          h = vt(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const { normal: y, offset: w } = xp(f, t), v = vt(e, t, f.source, o, s, r, i, a, c, l), $ = () => new U("invalid-input", f.side === "positive" ? T("Nothing of the body lies on the + side of the split plane") : T("Nothing of the body lies on the − side of the split plane"));
        let E;
        try {
          E = e.splitByPlane(v, y, w);
        } catch (x) {
          throw x instanceof Error && /nothing of the part lies/i.test(x.message) ? $() : x;
        }
        if (h = f.side === "positive" ? E[0] : E[1], e.solidCount(h) < 1 || !(e.volume(h) > 1e-8))
          throw $();
        ro(v, h);
        break;
      }
      case "pattern": {
        if (f.suppressed) {
          h = vt(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const y = vp(f, t), w = vt(e, t, f.source, o, s, r, i, a, c, l), v = [w];
        if (y.mode === "linear")
          for (let $ = 1; $ < y.count; $++) {
            const E = [0, 0, 0];
            E[y.axis] = $ * y.spacing, v.push(e.translate(w, E));
          }
        else {
          const $ = y.sweep / (Math.abs(y.sweep) === 360 ? y.count : y.count - 1), E = [0, 0, 0];
          E[y.axis] = 1;
          for (let x = 1; x < y.count; x++)
            v.push(e.rotate(w, E, x * $, y.center));
        }
        i && v.forEach(($, E) => {
          v[E] = uM(e, $, n, E);
        }), h = e.union(v[0], ...v.slice(1)), c.unsteady = !0;
        break;
      }
      case "boolean": {
        (f.useHoleRoles || f.operation !== "subtract") && (c.unsteady = !0);
        const y = zl(t, n, !!c.form);
        if (y)
          return Go(y);
        const w = nd(t, n), v = c.form ? void 0 : td(w ?? t, n);
        if (v && v.boxes.length >= Bb && !v.boxes.some((E) => ea(t).has(E.id))) {
          const E = Gb(e, v.boxes, i);
          if (E)
            try {
              h = v.others.length ? e.union(E, ...v.others.map((x) => vt(e, w ?? t, x, o, w ? /* @__PURE__ */ new Map() : s, r, i, a, c, l))) : E;
              break;
            } catch (x) {
              if (!(x instanceof U) || x.code !== "kernel-failure")
                throw x;
            }
        }
        const $ = (E, x, A = t) => {
          let S;
          const I = f.inputs.map((P) => vt(e, A, P, o, E, r, i, a, x, l));
          if (f.useHoleRoles) {
            const P = I.filter((k, N) => t.nodes[f.inputs[N]].role !== "hole"), C = I.filter((k, N) => t.nodes[f.inputs[N]].role === "hole");
            P.length || Go("A combination of holes only has no solid to export.");
            const _ = P.length > 1 ? e.union(P[0], ...P.slice(1)) : P[0];
            S = C.length ? e.subtract(_, ...C) : _, P.length === 1 && ro(_, S);
          } else
            S = f.operation === "union" ? e.union(I[0], ...I.slice(1)) : f.operation === "subtract" ? e.subtract(I[0], ...I.slice(1)) : e.intersect(I[0], ...I.slice(1));
          return !f.useHoleRoles && f.operation === "subtract" && ro(I[0], S), S;
        };
        try {
          h = w ? $(/* @__PURE__ */ new Map(), c, w) : $(s, c);
        } catch (E) {
          if (c.form === "flat" || !(E instanceof U) || E.code !== "kernel-failure" || !qd(t, n) || zl(t, n, !0))
            throw E;
          const x = ["round", "flat"].slice(c.form || !Nc(t, n) ? 1 : 0);
          let A;
          for (const S of x)
            try {
              A = $(/* @__PURE__ */ new Map(), { ...c, form: S }, w ?? t);
              break;
            } catch {
            }
          if (!A)
            throw E;
          h = A;
        }
        break;
      }
      case "exact-feature": {
        if (f.suppressed) {
          h = vt(e, t, f.source, o, s, r, i, a, c, l);
          break;
        }
        const y = wo(f, t);
        if (y.surface) {
          const E = { solid: (x) => {
            const A = vt(e, t, x, o, s, r, i, a, c, l);
            return l?.body(t, x, A), A;
          }, cache: pM(s) };
          h = iM(e, t, f, y.surface, E), l?.feature(t, f, y, h, h, () => _n(e, h, f.name)), i && (h = aM(e, h, f.id)), c.unsteady = !0;
          break;
        }
        const w = Zc(y.edges) ? y.edges.references : void 0;
        let v = vt(e, t, f.source, o, s, r, i || !!w || !!y.sheet || !!y.sketchId || va(y).length > 0, a, c, l);
        if (l?.body(t, f.source, v), y.sheet) {
          h = g2(e, t, v, n, y.sheet, { edges: () => Ps(e, t, v, w), faces: (E) => Tl(e, t, v, E), profile: (E) => xs(e, E, t) }), l?.feature(t, f, y, v, h, () => _n(e, h, f.name));
          break;
        }
        if (y.sketchId) {
          h = j2(e, t, f, v, y, (E) => xs(e, E, t)), l?.feature(t, f, y, v, h, () => _n(e, h, f.name));
          break;
        }
        const $ = w ? { edgeIndices: Al(e, t, f, v, w, c) } : y.edges;
        r && Sd(v, y.operation, $, r);
        try {
          h = au(e, t, v, y, $);
        } catch (E) {
          if (w || va(y).length || c.form || !(E instanceof U) || E.code !== "kernel-failure" || /is too large; the rounds/.test(E.message) || !Nc(t, f.source))
            throw E;
          try {
            v = vt(e, t, f.source, o, /* @__PURE__ */ new Map(), r, i, a, { ...c, form: "round" }, l), h = au(e, t, v, y, $);
          } catch {
            throw E;
          }
        }
        l?.feature(t, f, y, v, h, () => _n(e, h, f.name)), (i || w || va(y).length) && (h = wb(e, h, v, f.id, y.operation, y.size)), mM(y.operation) && ro(v, h);
        break;
      }
      case "exact-body":
        h = a ? a.solid(f) : fr(e, 0).solid(f);
        break;
      case "instance": {
        const y = t.nodes[f.source], w = (i ? "named:" : "") + "local:" + f.source;
        let v = s.get(w);
        if (!v) {
          const $ = { ...t, nodes: { ...t.nodes, [y.id]: { ...y, transform: { ...Qe(), scale: [...y.transform.scale] } } } };
          v = vt(e, $, y.id, o, /* @__PURE__ */ new Map(), r, i, a, c, l), s.set(w, v);
        }
        h = v;
        break;
      }
      case "surface":
        return Go(Ai(f));
      case "mesh":
        h = f.surface ? Go("Reference surfaces have no exact solid.") : (m = gM(e, t, f, c)) ?? Rb(e, f.positions, f.indices, c.form === "flat");
        break;
      default:
        return Go(`'${f.kind}' has no exact lowering.`);
    }
    i && lM.has(f.kind) && (h = fM(e, h, f, c, d, !!m));
    const { scale: p, rotation: b, position: g } = f.transform, M = h;
    if (p.some((y) => y !== 1) && (h = e.scale(h, p)), h = Ro(e, h, b), g.some((y) => y !== 0) && (h = e.translate(h, g)), h !== M && p.every((y) => y === p[0])) {
      const y = Za(b), w = (v) => [0, 1, 2].map(($) => y[3 * $] * v[0] + y[3 * $ + 1] * v[1] + y[3 * $ + 2] * v[2]);
      Yf(M, h, w, (v) => w(v).map(($, E) => $ * p[0] + g[E]), p[0]);
    }
  } catch (p) {
    if (p instanceof ks)
      throw p;
    const b = p instanceof U ? p.code : "invalid-input";
    if (p instanceof th)
      throw new ks({ code: "invalid-input", bodyId: o, nodeId: n, feature: f.kind, reason: p.code, ...p instanceof Ip ? { counts: { chosen: p.count, found: p.found } } : {}, message: `${f.name}: ${p.message}` }, { cause: p });
    let g = p instanceof Error ? p.message : String(p);
    const M = /the kernel did not finish within ([\d.]+) s/.exec(g);
    throw M && (g = T`The exact kernel stopped this step at its own ${M[1]} s limit, so it was not built. The model was not changed. Try a simpler body.`), new ks({ code: b, bodyId: o, nodeId: n, feature: f.kind, message: `${f.name} (${f.kind}): ${g}` }, { cause: p });
  }
  return s.set(u, h), h;
}
function Yd(e, t, n, o, s, r) {
  const i = hy(e), a = vt(hl(e), t, n, o, /* @__PURE__ */ new Map(), r.limits, s, r.breps, r.notes, i);
  return i?.body(t, n, a), a;
}
function ha(e, t, n, o = {}) {
  if (!t.roots.includes(n))
    throw new U("invalid-input", `${n} is not a top-level body.`);
  return Yd(e, t, n, n, !!o.named, o);
}
function Dt(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (!s)
    throw new U("invalid-input", `${n} is not a node of this model.`);
  const r = o.local ? { ...t, nodes: { ...t.nodes, [n]: { ...s, transform: Qe() } } } : t, i = t.roots.find((a) => a === n) ?? n;
  return Yd(e, r, n, i, !!o.named, o);
}
const Jr = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], _c = (e) => Math.hypot(...e), uu = (e) => {
  const t = _c(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, yM = Math.PI / 180, Da = 5e-3;
function Zd(e, t) {
  const n = e.map((i) => ({ a: i.spot(0), b: i.spot(1), in: uu(Jr(i.spot(2e-3), i.spot(0))), out: uu(Jr(i.spot(1), i.spot(0.998))) })), o = e.map((i) => i.straight || i.arc ? 1 : 4), s = (i) => {
    const a = (i + 1) % e.length, c = _c(Jr(n[i].b, n[a].a));
    return { gap: c, smooth: c < Da && _c(Jr(n[i].out, n[a].in)) < yM };
  };
  let r = [];
  for (let i = 0; ; i++) {
    r = [];
    const a = [];
    e.forEach((h, d) => {
      const m = d || t ? s((d + e.length - 1) % e.length) : void 0;
      a.push(r.length), r.push({ at: m && m.gap < Da ? n[d].a.map((p, b) => (p + n[(d + e.length - 1) % e.length].b[b]) / 2) : n[d].a, ...m?.smooth ? { smooth: !0 } : {}, ...h.straight ? { straight: !0 } : h.arc ? { through: h.spot(0.5) } : {} });
      for (let p = 1; p < o[d]; p++)
        r.push({ at: h.spot((1 - Math.cos(Math.PI * p / o[d])) / 2), smooth: !0 });
      d + 1 < e.length || t ? s(d).gap >= Da && r.push({ at: n[d].b, straight: !0 }) : r.push({ at: n[d].b });
    });
    const c = Np({ points: r, ...t ? { closed: !0 } : {} }, (h) => h), l = c.segments, u = (h) => h ? l[h - 1].to : c.start;
    let f = !0;
    if (e.forEach((h, d) => {
      if (h.straight || h.arc)
        return;
      const m = c.from[a[d]], p = a[d] + o[d], b = c.from[p] ?? l.length;
      let g = 0;
      for (let M = 0; M < o[d]; M++) {
        const y = h.spot((1 - Math.cos(Math.PI * (M + 0.5) / o[d])) / 2);
        let w = 1 / 0;
        for (let v = m; v < b; v++)
          w = Math.min(w, _p(y, u(v), l[v]));
        g = Math.max(g, w);
      }
      g > 0.01 && o[d] < 64 && (o[d] *= 2, f = !1);
    }), f || i > 5)
      break;
  }
  return { points: r, closed: t };
}
const Do = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], mo = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], xn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], $s = (e) => Math.hypot(...e), MM = (e) => {
  const t = $s(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, wM = (e) => {
  throw new U("invalid-input", e);
};
function vM(e, t, n, o) {
  const s = n.segments.map((R, L) => L ? n.segments[L - 1].to : n.start), r = n.segments.length, i = n.segments.map((R, L) => R.kind === "arc" ? Qi(s[L], R) : void 0), a = (R) => {
    const L = Math.min(r - 1, Math.max(0, Math.floor(R))), B = R - L, j = i[L];
    return j ? mo(mo(j.centre, j.x, Math.cos(j.angle * B)), j.y, Math.sin(j.angle * B)) : mo(s[L], Do(n.segments[L].to, s[L]), B);
  }, { min: c, max: l } = e.bbox(t), u = Math.hypot(...l.map((R, L) => R - c[L])), f = Mn(e, t, { tolerance: Math.max(1e-3, u * 2e-4), angleDeg: 10, faces: !0, bands: !1 });
  if (!f?.faceOf)
    throw new U("unsupported", T("The faces of this body could not be read."));
  const h = e.topology(t).faces, d = MM(Math.abs(o[2]) < 0.9 ? [o[1], -o[0], 0] : [0, o[2], -o[1]]), m = [o[1] * d[2] - o[2] * d[1], o[2] * d[0] - o[0] * d[2], o[0] * d[1] - o[1] * d[0]], p = Array.from({ length: r * 16 + 1 }, (R, L) => a(L / 16)).map((R) => [xn(R, d), xn(R, m)]), b = [0, 1].map((R) => Math.min(...p.map((L) => L[R])) - u * 0.01), g = [0, 1].map((R) => Math.max(...p.map((L) => L[R])) + u * 0.01), M = [], { positions: y, indices: w, faceOf: v } = f;
  for (let R = 0; R < w.length / 3; R++) {
    const L = [0, 1, 2].map((j) => {
      const X = 3 * w[3 * R + j], H = [y[X], y[X + 1], y[X + 2]];
      return [xn(H, d), xn(H, m), -xn(H, o)];
    });
    if ([0, 1].some((j) => L.every((X) => X[j] < b[j]) || L.every((X) => X[j] > g[j])))
      continue;
    const B = (L[1][0] - L[0][0]) * (L[2][1] - L[0][1]) - (L[1][1] - L[0][1]) * (L[2][0] - L[0][0]);
    Math.abs(B) < 1e-14 || M.push([...L[0], ...L[1], ...L[2], B, v[R]]);
  }
  const $ = (R) => {
    const L = xn(R, d), B = xn(R, m);
    let j = -1 / 0, X = -1;
    for (const H of M) {
      const Z = ((L - H[0]) * (H[7] - H[1]) - (B - H[1]) * (H[6] - H[0])) / H[9], ae = ((H[3] - H[0]) * (B - H[1]) - (H[4] - H[1]) * (L - H[0])) / H[9];
      if (Z < -1e-9 || ae < -1e-9 || Z + ae > 1 + 1e-9)
        continue;
      const ce = H[2] + Z * (H[5] - H[2]) + ae * (H[8] - H[2]);
      ce > j + 1e-9 && (j = ce, X = H[10]);
    }
    return X < 0 ? void 0 : { face: X, at: mo(mo(mo([0, 0, 0], d, L), m, B), o, -j) };
  }, E = ({ face: R, at: L }) => {
    const B = h[R];
    if (B.surface === "plane") {
      const X = xn(o, B.normal);
      return Math.abs(X) < 1e-9 ? L : mo(L, o, xn(Do([...B.point], L), B.normal) / X);
    }
    let j = L;
    for (let X = 0; X < 12; X++) {
      const H = e.sheet.curvatureAt(t, R, j), Z = xn(o, H.normal);
      if (Math.abs(Z) < 1e-4)
        break;
      const ae = xn(Do([...H.point], j), H.normal) / Z;
      if (Math.abs(ae) > u * 0.05 || (j = mo(j, o, ae), Math.abs(ae) < 1e-9))
        break;
    }
    return j;
  }, x = /* @__PURE__ */ new Map(), A = (R) => (x.has(R) || x.set(R, $(a(R))), x.get(R)), S = (R) => A(R)?.face ?? -1, I = [], P = (R, L) => {
    const B = S(R), j = S(L);
    if (B === j)
      return;
    if (L - R < 1e-9) {
      I.push((R + L) / 2);
      return;
    }
    const X = (R + L) / 2;
    P(R, X), P(X, L);
  }, C = [];
  for (let R = 0; R < r; R++) {
    const L = i[R], B = L ? L.angle * $s(L.x) : $s(Do(n.segments[R].to, s[R])), j = Math.min(128, Math.max(16, Math.ceil(B / u * 100), L ? Math.ceil(L.angle / 0.1) : 0));
    I.length = 0;
    for (let H = 0; H < j; H++)
      P(R + H / j, R + (H + 1) / j);
    const X = [R, ...I, R + 1];
    for (let H = 0; H + 1 < X.length; H++)
      X[H + 1] - X[H] > 1e-8 && C.push({ from: X[H], to: X[H + 1], face: S((X[H] + X[H + 1]) / 2) });
  }
  const _ = (R) => R.face < 0;
  for (let R = C.length - 1; R >= 0; R--)
    _(C[R]) && $s(Do(a(C[R].to), a(C[R].from))) < 1e-4 && C[R].to - C[R].from < 0.5 && C.splice(R, 1);
  const k = C.some(_), N = $s(Do(a(r), n.start)) < 1e-7;
  if (N && k && !_(C[0])) {
    const R = C.findIndex(_);
    C.push(...C.splice(0, R));
  }
  const O = [];
  C.forEach((R, L) => {
    _(R) || ((!L || _(C[L - 1])) && O.push([]), O[O.length - 1].push(R));
  });
  const F = O.filter((R) => R.some((L) => $s(Do(a(L.to), a(R[0].from))) > 0.02 || L.to - L.from > 0.5));
  if (F.length || wM(T("The line does not lie over the body.")), F.length > Jc || F.some((R) => R.length > 120))
    throw new U("unsupported", T("The line crosses too many faces."));
  const D = (R, L) => {
    const B = R.from + (R.to - R.from) * Math.max(1e-7, Math.min(0.9999999, L)), j = $(a(B));
    return E(j && j.face === R.face ? j : { face: R.face, at: j?.at ?? A((R.from + R.to) / 2).at });
  }, z = (R, L) => Zd(R.map((B) => ({ spot: (j) => D(B, j), straight: h[B.face].surface === "plane" && !i[Math.floor((B.from + B.to) / 2)] })), L);
  return { pieces: F.map((R) => z(R, N && !k)), cut: k };
}
const $t = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Vo = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], Cc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], yo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ns = (e) => Math.hypot(...e), Jd = (e) => {
  const t = Ns(e) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}, Il = 2e-3;
function xM(e) {
  if (e.curve !== "circle" || !e.center || !e.radius || e.points.length < 3)
    return;
  const t = [...e.center], n = e.points.map((f) => [...f]), o = $t(n[0], t), s = Ns(o), r = Jd(Cc(o, $t(n[1], t))), i = Cc(r, o), a = e.length / s, c = (f) => Vo(Vo(t, o, Math.cos(f)), i, Math.sin(f));
  if (!(Math.abs(s - e.radius) < 1e-6 * Math.max(1, s)) || a > 2 * Math.PI + 1e-6 || Ns($t(c(a), n[n.length - 1])) > 1e-5 * Math.max(1, s))
    return;
  const l = Math.max(1, Math.ceil(a / (2 * Math.PI / 3) - 1e-9)), u = (f) => f <= 0 ? n[0] : f >= 1 ? n[n.length - 1] : c(a * f);
  return Array.from({ length: l }, (f, h) => {
    const d = (m) => u((h + m) / l);
    return { edge: e.index, spot: d, straight: !1, arc: !0, ends: [d(0), d(1)] };
  });
}
function $M(e, t, n, o) {
  const s = (u) => {
    const f = Math.max(0, u - 1), h = Math.min(e.length - 1, u + 1);
    if (f === u || h === u) {
      const g = t[h] - t[f] || 1;
      return $t(e[h], e[f]).map((M) => M / g);
    }
    const d = t[u] - t[f], m = t[h] - t[u], p = $t(e[u], e[f]), b = $t(e[h], e[u]);
    return [0, 1, 2].map((g) => (p[g] / d * m + b[g] / m * d) / (d + m));
  }, r = t[n] - t[n - 1] || 1, i = (o - t[n - 1]) / r, a = 1 - i, c = s(n - 1), l = s(n);
  return [0, 1, 2].map((u) => a * a * (1 + 2 * i) * e[n - 1][u] + i * a * a * r * c[u] + i * i * (3 - 2 * i) * e[n][u] - i * i * a * r * l[u]);
}
function Qd(e, t, n, o, s) {
  const r = (p, b) => {
    const g = n[p];
    if (g.surface === "plane")
      return { point: Vo(b, [...g.normal], -yo($t(b, [...g.point]), g.normal)), normal: [...g.normal] };
    const M = e.sheet.curvatureAt(t, p, b);
    return { point: [...M.point], normal: [...M.normal] };
  }, i = (p, b) => {
    let g = b;
    const M = p.length;
    for (let y = 0; y < 12; y++) {
      const w = r(p.faces[0], g), v = r(p.faces[1], g), $ = yo(w.normal, v.normal), E = 1 - $ * $;
      if (E < 1e-5)
        return g;
      const x = yo($t(w.point, g), w.normal), A = yo($t(v.point, g), v.normal), S = Vo(Vo([0, 0, 0], w.normal, (x - $ * A) / E), v.normal, (A - $ * x) / E), I = Ns(S);
      if (!(I < M * 0.1))
        return b;
      if (g = Vo(g, S), I < 1e-9)
        break;
    }
    return g;
  }, a = o.flatMap((p) => {
    const b = s ? xM(p) : void 0;
    if (b)
      return b;
    const g = p.points.map(($) => [...$]), M = [0];
    for (let $ = 1; $ < g.length; $++)
      M.push(M[$ - 1] + Ns($t(g[$], g[$ - 1])));
    const y = M[M.length - 1], w = /* @__PURE__ */ new Map(), v = ($) => {
      if ($ <= 0)
        return g[0];
      if ($ >= 1)
        return g[g.length - 1];
      const E = w.get($);
      if (E)
        return E;
      let x = 1;
      for (; x < g.length - 1 && M[x] < $ * y; )
        x++;
      const A = s && g.length > 3 ? $M(g, M, x, $ * y) : Vo(g[x - 1], $t(g[x], g[x - 1]), ($ * y - M[x - 1]) / (M[x] - M[x - 1] || 1)), S = p.curve === "line" ? A : i(p, A);
      return w.set($, S), S;
    };
    return [{ edge: p.index, spot: v, straight: p.curve === "line", ends: [g[0], g[g.length - 1]] }];
  }), c = a.flatMap((p, b) => [0, 1].map((g) => ({ line: b, side: g, at: p.ends[g], out: Jd($t(p.spot(g ? 1 - 2e-3 : 2e-3), p.ends[g])) }))), l = /* @__PURE__ */ new Map(), u = [];
  for (const p of c) {
    const b = u.find((g) => Ns($t(g[0].at, p.at)) < Il);
    b ? b.push(p) : u.push([p]);
  }
  for (const p of u) {
    const b = p.flatMap((g, M) => p.slice(M + 1).map((y) => ({ x: g, y, turn: yo(g.out, y.out) }))).sort((g, M) => g.turn - M.turn);
    for (const { x: g, y: M } of b)
      !l.has(g) && !l.has(M) && (l.set(g, M), l.set(M, g));
  }
  const f = (p, b) => c[2 * p + b], h = /* @__PURE__ */ new Set(), d = [], m = (p) => {
    const b = [];
    let g = p;
    for (; g && !h.has(g.line); )
      h.add(g.line), b.push({ line: g.line, side: g.side }), g = l.get(f(g.line, g.side ? 0 : 1));
    const M = g === p, y = M && b.length < 3 ? 2 : 1, w = b.flatMap(({ line: v, side: $ }) => {
      const { straight: E, arc: x, spot: A } = a[v], S = $ ? (I) => A(1 - I) : A;
      return x ? Array.from({ length: y }, (I, P) => ({ straight: !1, arc: !0, spot: (C) => S((P + C) / y) })) : [{ straight: E, spot: S }];
    });
    d.push({ ...Zd(w, M), edges: [...new Set(b.map(({ line: v }) => a[v].edge))] });
  };
  for (const p of c)
    !h.has(p.line) && !l.has(p) && m(p);
  for (const p of c)
    h.has(p.line) || m(p);
  return d;
}
function EM(e, t, n) {
  const o = () => {
    throw new U("invalid-input", T("The two bodies do not cut through each other."));
  }, s = [t, n].map((w) => e.bbox(w));
  [0, 1, 2].some((w) => s[0].min[w] >= s[1].max[w] || s[1].min[w] >= s[0].max[w]) && o();
  const r = (w, v) => e.nameFaces(w, e.topology(w).faces.map(($, E) => v + E)), i = r(t, "a"), a = r(n, "b");
  let c;
  try {
    c = e.intersect(i, a);
  } catch (w) {
    if (w instanceof U && /empty|no common|nothing/i.test(w.message))
      return o();
    throw w;
  }
  const { faces: l, edges: u } = e.topology(c), f = (w) => l[w]?.name?.[0], h = [i, a].map((w) => e.topology(w).faces.filter((v) => v.surface === "plane")), d = (w, v) => yo(w.normal, v.normal) > 1 - 1e-9 && Math.abs(yo($t([...w.point], [...v.point]), w.normal)) < 1e-6, m = /* @__PURE__ */ new Map(), p = (w, v) => {
    const $ = h[w].filter((C) => d(v, C)).map((C) => C.index);
    if (!$.length)
      return !1;
    m.has(w) || m.set(w, Mn(e, [i, a][w], { tolerance: 0.05, angleDeg: 15, faces: !0, bands: !1 }));
    const E = m.get(w);
    if (!E?.faceOf)
      return !0;
    const { positions: x, indices: A, faceOf: S } = E, I = [...v.point], P = (C) => [x[3 * A[C]], x[3 * A[C] + 1], x[3 * A[C] + 2]];
    for (let C = 0; C < S.length; C++)
      if ($.includes(S[C])) {
        const _ = [P(3 * C), P(3 * C + 1), P(3 * C + 2)];
        if (_.every((k, N) => yo(Cc($t(_[(N + 1) % 3], k), $t(I, k)), v.normal) >= -1e-6))
          return !0;
      }
    return !1;
  }, b = l.map((w) => w.surface === "plane" && p(0, w) && p(1, w)), g = u.filter((w) => !w.faces.some((v) => b[v]) && w.length > Il && w.faces.length === 2 && f(w.faces[0]) !== void 0 && f(w.faces[1]) !== void 0 && f(w.faces[0]) !== f(w.faces[1]));
  if (g.length || o(), g.length > 400)
    throw new U("unsupported", T("The bodies meet along too many edges."));
  const M = Qd(e, c, l, g, !1);
  if (M.length > Jc)
    throw new U("unsupported", T("The bodies meet along too many edges."));
  const y = (w) => [0, 1, 2].map((v) => Math.round(w.points.reduce(($, E) => $ + E.at[v], 0) / w.points.length * 10));
  return M.map((w) => ({ q: w, m: y(w) })).sort((w, v) => w.m[0] - v.m[0] || w.m[1] - v.m[1] || w.m[2] - v.m[2]).map(({ q: { points: w, closed: v } }) => ({ points: w, closed: v }));
}
function SM(e, t, n) {
  const { faces: o, edges: s } = e.topology(t), r = [...new Set(n)].map((a) => s[a]).filter((a) => a.length > Il), i = Qd(e, t, o, r, !0);
  if (!i.length || i.length > Jc)
    throw new U("unsupported", T("Choose edges that go on from one another."));
  return i.map((a) => ({ ...a, edges: a.edges.map((c) => n.indexOf(c)) }));
}
const em = 5, Oc = 4e3, hu = (e) => ({
  surface: e.surface,
  point: [...e.point],
  normal: [...e.normal],
  ...e.radius !== void 0 ? { radius: e.radius } : {},
  ...e.axis ? { axis: { origin: [...e.axis.origin], direction: [...e.axis.direction] } } : {}
});
function tm(e, t, n, o) {
  const s = e.bbox(t), r = s.max[n] - s.min[n], i = Math.max(1e-9, r * 1e-12);
  if (!(o > s.min[n] + i && o < s.max[n] - i))
    return [];
  const a = [n === 0 ? 1 : 0, n === 1 ? 1 : 0, 0];
  let c;
  try {
    c = e.splitByPlane(t, a, o);
  } catch (h) {
    if (h instanceof U && /nothing of the part lies/.test(h.message))
      return [];
    throw h;
  }
  const l = e.topology(c[0]), u = new Set(l.faces.filter((h) => h.surface === "plane" && h.normal[n] < -1 + 1e-9 && Math.abs(h.point[n] - o) <= Math.max(1e-7, Math.abs(o) * 1e-12)).map((h) => h.index));
  if (!u.size)
    return [];
  const f = l.edges.filter((h) => h.faces.some((d) => u.has(d)) && !h.faces.every((d) => u.has(d)));
  if (f.length > Oc)
    throw new U("unsupported", T`The section's cut face has ${f.length} edges, more than ${Oc}.`);
  return f.map((h) => {
    const d = h.faces.find((b) => u.has(b)), m = h.faces.find((b) => !u.has(b)), p = [hu(l.faces[d]), ...m !== void 0 ? [hu(l.faces[m])] : []];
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
function nm(e, t, n, o, s) {
  if (o.axis !== 0 && o.axis !== 1 || !Array.isArray(o.positions) || !o.positions.length || o.positions.length > em || !o.positions.every((a) => typeof a == "number" && Number.isFinite(a) && Math.abs(a) <= 1e5))
    throw new U("invalid-input", T("Give the section axis and up to five cut positions."));
  const r = [], i = [];
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      r.push(e.scope(() => {
        const l = ha(e, t, a, { limits: s.limits, breps: s.breps });
        if (!e.isValid(l))
          throw new U("kernel-failure", T`${c}: the exact result is not a valid closed solid.`);
        return { id: a, name: c, legs: o.positions.map((u) => tm(e, l, o.axis, u)) };
      }));
    } catch (l) {
      if (s.fatal(l))
        throw l;
      const u = l instanceof ks ? l.diagnostic.code : l instanceof U ? l.code : "kernel-failure";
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
const Fc = 16 * 1024 * 1024, Rc = 2e5, AM = 1e6, TM = { 1: 25.4, 2: 1, 4: 304.8, 5: 1609344, 6: 1e3, 7: 1e6, 8: 0.0254, 9: 1e-3, 10: 10, 11: 254e-7 }, IM = { IN: 25.4, INCH: 25.4, MM: 1, FT: 304.8, MI: 1609344, M: 1e3, KM: 1e6, MIL: 0.0254, UM: 1e-3, MICRON: 1e-3, CM: 10, UIN: 254e-7 };
function hr(e) {
  const t = e.replace(/\s+/g, "").replace(/[dD]/, "E");
  return t ? /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t) ? Number(t) : NaN : NaN;
}
function om(e, t, n, o = AM) {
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
const qn = (e, t) => e.slice(t * 8, t * 8 + 8), $n = (e) => {
  const t = e.trim();
  if (!t)
    return 0;
  const n = Number(t);
  return Number.isInteger(n) ? n : NaN;
};
function kM(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 65536)
    t += String.fromCharCode(...e.subarray(o, Math.min(e.length, o + 65536)));
  let n = t.split(/\r\n|\n|\r/);
  return n.length && n[n.length - 1] === "" && n.pop(), n.length === 1 && n[0].length > 80 && n[0].length % 80 === 0 && (n = n[0].match(/[\s\S]{80}/g)), n.map((o) => o.length < 80 ? o.padEnd(80, " ") : o);
}
function sm(e) {
  if (!e.byteLength)
    throw new J(T("The IGES file is empty."));
  if (e.byteLength > Fc)
    throw new J(T`The IGES file is larger than ${Fc / 1048576} MiB.`);
  const t = kM(e), n = t[0] ?? "";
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
    return { letter: d[0], count: $n(d.slice(1)) };
  });
  for (const { letter: h, count: d } of i)
    if (h in o && o[h].length !== d)
      throw new J(T`The IGES file is incomplete: its Terminate section counts ${d} ${h} records but the file has ${o[h].length} (was it cut short?).`);
  if (o.D.length % 2)
    throw new J(T("The IGES file is malformed: its Directory Entry section has an odd number of records."));
  const a = o.D.length / 2;
  if (a > Rc)
    throw new J(T`The IGES file has ${a} entities; at most ${Rc} can be read.`);
  const c = PM(o.G.map((h) => h.slice(0, 72)).join("")), l = [];
  for (let h = 0; h < a; h++) {
    const d = o.D[2 * h], m = o.D[2 * h + 1], p = qn(d, 8).trim().padStart(8, "0"), b = {
      de: 2 * h + 1,
      type: $n(qn(d, 0)),
      form: $n(qn(m, 4)),
      transform: $n(qn(d, 6)),
      color: $n(qn(m, 2)),
      blank: $n(p.slice(0, 2)),
      subordinate: $n(p.slice(2, 4)),
      use: $n(p.slice(4, 6)),
      label: qn(m, 7).trim(),
      subscript: $n(qn(m, 8)),
      parameterStart: $n(qn(d, 1)),
      parameterLines: $n(qn(m, 3))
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
      for (let M = h.parameterStart - 1; M < h.parameterStart - 1 + h.parameterLines; M++)
        m += u[M].slice(0, 64);
      const { parameters: p } = om(m, c.parameterDelimiter, c.recordDelimiter);
      if (hr(p[0]?.text ?? "") !== h.type)
        throw new J(T`The IGES file is malformed: directory entry ${h.de} names entity ${h.type} but its parameters start with ${p[0]?.text ?? ""}.`);
      const g = p.slice(1);
      return f.set(h.de, g), g;
    }
  };
}
function PM(e) {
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
  const r = e[t] === o ? [] : om(e.slice(t + 1), n, o, 64).parameters, i = (d) => r[d - 3], a = (d) => i(d)?.text ?? "", c = (d, m) => {
    const p = i(d);
    if (!p || !p.text)
      return m;
    const b = hr(p.text);
    return Number.isFinite(b) ? b : m;
  }, l = c(14, 1), u = a(15).trim().toUpperCase();
  let f = l === 3 ? IM[u.replace(/[^A-Z]/g, "")] : TM[l];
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
const Re = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Ce = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Ie = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Oe = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ze = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], ke = (e) => Math.hypot(e[0], e[1], e[2]), je = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), We = (e) => {
  const t = ke(e);
  return t > 0 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 0];
};
function dr(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return We(Ze(e, t));
}
const An = 2 * Math.PI, za = { m: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] }, NM = (e) => ({ m: [e, 0, 0, 0, e, 0, 0, 0, e], t: [0, 0, 0] }), So = (e, t) => [e.m[0] * t[0] + e.m[1] * t[1] + e.m[2] * t[2], e.m[3] * t[0] + e.m[4] * t[1] + e.m[5] * t[2], e.m[6] * t[0] + e.m[7] * t[1] + e.m[8] * t[2]], Lt = (e, t) => Re(So(e, t), e.t);
function Qr(e, t) {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 3; s++)
      n.push(e.m[3 * o] * t.m[s] + e.m[3 * o + 1] * t.m[3 + s] + e.m[3 * o + 2] * t.m[6 + s]);
  return { m: n, t: Lt(e, t.t) };
}
const La = (e) => e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6]);
function yi(e) {
  const t = [0, 1, 2].map((s) => [e.m[s], e.m[3 + s], e.m[6 + s]]), n = ke(t[0]);
  return n > 0 && t.every((s) => Math.abs(ke(s) - n) <= 1e-9 * n) && Math.abs(Oe(t[0], t[1])) <= 1e-9 * n * n && Math.abs(Oe(t[0], t[2])) <= 1e-9 * n * n && Math.abs(Oe(t[1], t[2])) <= 1e-9 * n * n ? n : null;
}
function Xi(e, t, n, o) {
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
function Hi(e, t, n, o) {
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
function _M(e, t) {
  const n = e.poles.length, o = Xi(e.knots, e.degree, n, t), s = Hi(e.knots, e.degree, o, t);
  let r = 0, i = 0, a = 0, c = 0;
  for (let l = 0; l <= e.degree; l++) {
    const u = o - e.degree + l, f = (e.weights ? e.weights[u] : 1) * s[l], h = e.poles[u];
    r += h[0] * f, i += h[1] * f, a += h[2] * f, c += f;
  }
  return [r / c, i / c, a / c];
}
function CM(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = Xi(e.knotsU, e.degreeU, o, t), i = Xi(e.knotsV, e.degreeV, s, n), a = Hi(e.knotsU, e.degreeU, r, t), c = Hi(e.knotsV, e.degreeV, i, n);
  let l = 0, u = 0, f = 0, h = 0;
  for (let d = 0; d <= e.degreeU; d++)
    for (let m = 0; m <= e.degreeV; m++) {
      const p = r - e.degreeU + d, b = i - e.degreeV + m, g = (e.weights ? e.weights[p][b] : 1) * a[d] * c[m], M = e.poles[p][b];
      l += M[0] * g, u += M[1] * g, f += M[2] * g, h += g;
    }
  return [l / h, u / h, f / h];
}
function ei(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = t === "u", i = r ? e.degreeU : e.degreeV, a = r ? e.knotsU : e.knotsV, l = Xi(a, i, r ? o : s, n), u = Hi(a, i, l, n), f = r ? s : o, h = [], d = [];
  for (let p = 0; p < f; p++) {
    let b = 0, g = 0, M = 0, y = 0;
    for (let w = 0; w <= i; w++) {
      const v = l - i + w, [$, E] = r ? [v, p] : [p, v], x = (e.weights ? e.weights[$][E] : 1) * u[w], A = e.poles[$][E];
      b += A[0] * x, g += A[1] * x, M += A[2] * x, y += x;
    }
    h.push([b / y, g / y, M / y]), d.push(y);
  }
  const m = d.some((p) => Math.abs(p - d[0]) > 1e-12 * Math.abs(d[0]));
  return { degree: r ? e.degreeV : e.degreeU, knots: r ? [...e.knotsV] : [...e.knotsU], poles: h, weights: m ? d : null };
}
function Ut(e) {
  return e.kind === "line" ? [0, 1] : e.kind === "circle" ? [e.a0, e.a1] : [e.t0, e.t1];
}
function He(e, t) {
  if (e.kind === "line")
    return Re(e.p, Ie(Ce(e.q, e.p), t));
  if (e.kind === "circle") {
    const n = Ze(e.n, e.x);
    return Re(e.c, Re(Ie(e.x, e.r * Math.cos(t)), Ie(n, e.r * Math.sin(t))));
  }
  return _M(e, t);
}
function rm(e) {
  if (e.kind === "line")
    return 3;
  if (e.kind === "circle")
    return Math.max(5, Math.ceil((e.a1 - e.a0) / An * 48) + 1);
  const t = new Set(e.knots.filter((n) => n > e.t0 && n < e.t1)).size + 1;
  return Math.min(400, Math.max(9, t * Math.max(4, 2 * e.degree) + 1));
}
function Lo(e, t) {
  if (e.kind === "line")
    return { kind: "line", p: Lt(t, e.p), q: Lt(t, e.q) };
  if (e.kind === "nurbs")
    return { ...e, poles: e.poles.map((r) => Lt(t, r)) };
  const n = yi(t);
  if (n === null)
    return Lo(Ki(e), t);
  const o = We(So(t, e.x)), s = We(So(t, Ze(e.n, e.x)));
  return { kind: "circle", c: Lt(t, e.c), n: We(Ze(o, s)), x: o, r: e.r * n, a0: e.a0, a1: e.a1 };
}
function Ki(e) {
  const t = e.a1 - e.a0, n = Math.max(1, Math.ceil(t / (Math.PI / 2) - 1e-9)), o = t / n, s = Math.cos(o / 2), r = Ze(e.n, e.x), i = (u, f) => Re(e.c, Re(Ie(e.x, f * Math.cos(u)), Ie(r, f * Math.sin(u)))), a = [], c = [], l = [0, 0, 0];
  for (let u = 0; u < n; u++) {
    const f = e.a0 + u * o;
    u === 0 && (a.push(i(f, e.r)), c.push(1)), a.push(i(f + o / 2, e.r / s)), c.push(s), a.push(i(f + o, e.r)), c.push(1), u > 0 && l.push(u / n, u / n);
  }
  return l.push(1, 1, 1), { kind: "nurbs", degree: 2, knots: l, poles: a, weights: c, t0: 0, t1: 1 };
}
function du(e) {
  return e.kind === "nurbs" ? e : e.kind === "circle" ? Ki(e) : { kind: "nurbs", degree: 1, knots: [0, 0, 1, 1], poles: [e.p, e.q], weights: null, t0: 0, t1: 1 };
}
const OM = (e, t, n, o) => {
  const s = Ce(e, t), r = Math.cos(o), i = Math.sin(o);
  return Re(t, Re(Re(Ie(s, r), Ie(Ze(n, s), i)), Ie(n, Oe(n, s) * (1 - r))));
};
function Kt(e, t, n) {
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
      return OM(He(e.curve, n), e.p, e.d, t);
    case "extrusion":
      return Re(He(e.curve, t), Ie(e.d, n));
    case "nurbs":
      return CM(e, t, n);
  }
}
function da(e) {
  switch (e.kind) {
    case "revolution": {
      const t = Ut(e.curve);
      return { u: [0, An], v: t, periodU: An, periodV: mu(e.curve) ? t[1] - t[0] : 0 };
    }
    case "extrusion": {
      const t = Ut(e.curve);
      return { u: t, v: [0, 1], periodU: mu(e.curve) ? t[1] - t[0] : 0, periodV: 0 };
    }
    case "nurbs": {
      const t = [e.knotsU[e.degreeU], e.knotsU[e.poles.length]], n = [e.knotsV[e.degreeV], e.knotsV[e.poles[0].length]], o = Math.max(1e-12, ...e.poles.flat().map((r) => Math.abs(r[0]) + Math.abs(r[1]) + Math.abs(r[2]))), s = (r) => [0, 0.25, 0.5, 0.75, 1].every((i) => {
        const a = r === "u" ? Kt(e, t[0], n[0] + i * (n[1] - n[0])) : Kt(e, t[0] + i * (t[1] - t[0]), n[0]), c = r === "u" ? Kt(e, t[1], n[0] + i * (n[1] - n[0])) : Kt(e, t[0] + i * (t[1] - t[0]), n[1]);
        return je(a, c) <= 1e-9 * o;
      });
      return { u: t, v: n, periodU: s("u") ? t[1] - t[0] : 0, periodV: s("v") ? n[1] - n[0] : 0 };
    }
    case "torus":
      return { u: [0, An], v: [0, An], periodU: An, periodV: An };
    case "sphere":
      return { u: [0, An], v: [-Math.PI / 2, Math.PI / 2], periodU: An, periodV: 0 };
    case "cylinder":
    case "cone":
      return { u: [0, An], v: [-1, 1], periodU: An, periodV: 0 };
    case "plane":
      return { u: [-1, 1], v: [-1, 1], periodU: 0, periodV: 0 };
  }
}
function mu(e) {
  const [t, n] = Ut(e), o = He(e, t), s = He(e, n);
  return je(o, s) <= 1e-9 * Math.max(1, ke(o));
}
function im(e, t, n) {
  const o = da(e), s = 1e-6 * Math.max(1e-3, o.u[1] - o.u[0]), r = 1e-6 * Math.max(1e-3, o.v[1] - o.v[0]), i = Kt(e, t, n), a = (p) => e.kind === "nurbs" ? Math.min(o.u[1], Math.max(o.u[0], p)) : p, c = (p) => e.kind === "nurbs" ? Math.min(o.v[1], Math.max(o.v[0], p)) : p, l = a(t - s), u = a(t + s), f = c(n - r), h = c(n + r), d = Ie(Ce(Kt(e, u, n), Kt(e, l, n)), 1 / (u - l || 1)), m = Ie(Ce(Kt(e, t, h), Kt(e, t, f)), 1 / (h - f || 1));
  return { p: i, su: d, sv: m };
}
function FM(e, t) {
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
function RM(e, t, n, o = 0) {
  const s = FM(e, t);
  if (s)
    return { u: s[0], v: s[1], gap: je(Kt(e, s[0], s[1]), t) };
  const r = da(e), i = (l, u) => {
    for (let f = 0; f < 40; f++) {
      const { p: h, su: d, sv: m } = im(e, l, u), p = Ce(h, t), b = Oe(d, d), g = Oe(d, m), M = Oe(m, m), y = -Oe(d, p), w = -Oe(m, p), v = b * M - g * g;
      if (!(Math.abs(v) > 1e-300))
        break;
      let $ = (y * M - g * w) / v, E = (b * w - g * y) / v;
      const x = (r.u[1] - r.u[0]) / 2, A = (r.v[1] - r.v[0]) / 2;
      if (Math.abs($) > x && ($ = Math.sign($) * x), Math.abs(E) > A && (E = Math.sign(E) * A), l += $, u += E, e.kind === "nurbs") {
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
    return { u: l, v: u, gap: je(Kt(e, l, u), t) };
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
  const c = Math.max(1, ke(t));
  if (!a || a.gap > Math.max(o, 1e-7 * c)) {
    let u = [r.u[0], r.v[0]], f = 1 / 0;
    for (let d = 0; d <= 16; d++)
      for (let m = 0; m <= 16; m++) {
        const p = r.u[0] + (r.u[1] - r.u[0]) * d / 16, b = r.v[0] + (r.v[1] - r.v[0]) * m / 16, g = je(Kt(e, p, b), t);
        g < f && (f = g, u = [p, b]);
      }
    const h = i(u[0], u[1]);
    (!a || h.gap < a.gap) && (a = h);
  }
  return a;
}
function DM(e, t, n = 0) {
  const o = da(e), s = Math.max(1e-9, ...t.map((g) => je(g, t[0]))), r = [], i = [];
  let a, c = !1, l = !1, u = 0;
  for (const g of t) {
    const M = RM(e, g, a, n);
    u = Math.max(u, M.gap);
    const { su: y, sv: w } = im(e, M.u, M.v);
    if (ke(Ze(y, w)) <= 1e-10 * Math.max(ke(y) * ke(w), 1e-300) || ke(y) < 1e-9 * s && o.periodU > 0 || ke(w) < 1e-9 * s && o.periodV > 0) {
      c = !0;
      continue;
    }
    let $ = M.u, E = M.v;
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
      return { kind: "wrap", along: "u", advance: Math.sign(d), across: r.reduce((g, M) => g + M[1], 0) / r.length, gap: u };
    if (m && !d)
      return { kind: "wrap", along: "v", advance: Math.sign(m), across: r.reduce((g, M) => g + M[0], 0) / r.length, gap: u };
  }
  let b = 0;
  for (let g = 0; g < r.length; g++) {
    const M = r[g], y = r[(g + 1) % r.length];
    b += M[0] * y[1] - y[0] * M[1];
  }
  return { kind: "closed", area: b / 2, gap: u };
}
function pt(e) {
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
const Ba = (e) => `'${e.replace(/[^\x20-\x7e]/g, "_").replace(/\\/g, "\\\\").replace(/'/g, "''")}'`, Ua = (e) => e ? ".T." : ".F.";
function ja(e) {
  const t = [], n = [];
  for (const o of e)
    t.length && o === t[t.length - 1] ? n[n.length - 1]++ : (t.push(o), n.push(1));
  return { values: t, mults: n };
}
function zM(e, t) {
  const n = [];
  let o = 1;
  const s = (k) => {
    const N = o++;
    return n.push(`#${N}=${k};`), N;
  }, r = (k) => `#${k}`, i = (k) => s(`CARTESIAN_POINT('',(${k.map(pt).join(",")}))`), a = (k) => {
    const N = We(k);
    return s(`DIRECTION('',(${N.map(pt).join(",")}))`);
  }, c = (k, N, O) => s(`AXIS2_PLACEMENT_3D('',${r(i(k))},${r(a(N))},${r(a(O))})`), l = s("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");
  s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,${r(l)})`);
  const u = s(`PRODUCT_CONTEXT('',${r(l)},'mechanical')`), f = s(`PRODUCT('iges','iges','',(${r(u)}))`);
  s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${r(f)}))`);
  const h = s(`PRODUCT_DEFINITION_FORMATION('','',${r(f)})`), d = s(`PRODUCT_DEFINITION_CONTEXT('part definition',${r(l)},'design')`), m = s(`PRODUCT_DEFINITION('design','',${r(h)},${r(d)})`), p = s(`PRODUCT_DEFINITION_SHAPE('','',${r(m)})`), b = s("(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))"), g = s("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))"), M = s("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())"), y = s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-7),${r(b)},'distance_accuracy_value','confusion accuracy')`), w = s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((${r(y)})) GLOBAL_UNIT_ASSIGNED_CONTEXT((${r(b)},${r(g)},${r(M)})) REPRESENTATION_CONTEXT('Context #1','3D Context with UNIT and UNCERTAINTY'))`), v = c([0, 0, 0], [0, 0, 1], [1, 0, 0]), $ = (k) => {
    if (k.kind === "line") {
      const D = [k.q[0] - k.p[0], k.q[1] - k.p[1], k.q[2] - k.p[2]], z = ke(D);
      return s(`LINE('',${r(i(k.p))},${r(s(`VECTOR('',${r(a(D))},${pt(z)})`))})`);
    }
    if (k.kind === "circle")
      return s(`CIRCLE('',${r(c(k.c, k.n, k.x))},${pt(k.r)})`);
    const N = k.poles.map((D) => r(i(D))).join(","), { values: O, mults: F } = ja(k.knots);
    return k.weights ? s(`(BOUNDED_CURVE() B_SPLINE_CURVE(${k.degree},(${N}),.UNSPECIFIED.,.F.,.F.) B_SPLINE_CURVE_WITH_KNOTS((${F.join(",")}),(${O.map(pt).join(",")}),.UNSPECIFIED.) CURVE() GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_CURVE((${k.weights.map(pt).join(",")})) REPRESENTATION_ITEM(''))`) : s(`B_SPLINE_CURVE_WITH_KNOTS('',${k.degree},(${N}),.UNSPECIFIED.,.F.,.F.,(${F.join(",")}),(${O.map(pt).join(",")}),.UNSPECIFIED.)`);
  }, E = (k) => {
    switch (k.kind) {
      case "plane":
        return s(`PLANE('',${r(c(k.o, k.n, k.x))})`);
      case "cylinder":
        return s(`CYLINDRICAL_SURFACE('',${r(c(k.o, k.z, k.x))},${pt(k.r)})`);
      case "cone":
        return s(`CONICAL_SURFACE('',${r(c(k.o, k.z, k.x))},${pt(k.r)},${pt(k.semiAngle)})`);
      case "sphere":
        return s(`SPHERICAL_SURFACE('',${r(c(k.o, k.z, k.x))},${pt(k.r)})`);
      case "torus":
        return s(`TOROIDAL_SURFACE('',${r(c(k.o, k.z, k.x))},${pt(k.major)},${pt(k.minor)})`);
      case "revolution":
        return s(`SURFACE_OF_REVOLUTION('',${r($(k.curve))},${r(s(`AXIS1_PLACEMENT('',${r(i(k.p))},${r(a(k.d))})`))})`);
      case "extrusion":
        return s(`SURFACE_OF_LINEAR_EXTRUSION('',${r($(k.curve))},${r(s(`VECTOR('',${r(a(k.d))},${pt(ke(k.d))})`))})`);
      case "nurbs": {
        const N = `(${k.poles.map((z) => `(${z.map((R) => r(i(R))).join(",")})`).join(",")})`, O = ja(k.knotsU), F = ja(k.knotsV), D = `(${O.mults.join(",")}),(${F.mults.join(",")}),(${O.values.map(pt).join(",")}),(${F.values.map(pt).join(",")})`;
        return k.weights ? s(`(BOUNDED_SURFACE() B_SPLINE_SURFACE(${k.degreeU},${k.degreeV},${N},.UNSPECIFIED.,.F.,.F.,.F.) B_SPLINE_SURFACE_WITH_KNOTS(${D},.UNSPECIFIED.) GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_SURFACE((${k.weights.map((z) => `(${z.map(pt).join(",")})`).join(",")})) REPRESENTATION_ITEM('') SURFACE())`) : s(`B_SPLINE_SURFACE_WITH_KNOTS('',${k.degreeU},${k.degreeV},${N},.UNSPECIFIED.,.F.,.F.,.F.,${D},.UNSPECIFIED.)`);
      }
    }
  }, x = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), S = (k) => {
    let N = x.get(k);
    return N === void 0 && (N = s(`VERTEX_POINT('',${r(i(e.vertices[k].point))})`), x.set(k, N)), N;
  }, I = (k) => {
    let N = A.get(k);
    if (N === void 0) {
      const O = e.edges[k];
      N = s(`EDGE_CURVE('',${r(S(O.start))},${r(S(O.end))},${r($(O.curve))},.T.)`), A.set(k, N);
    }
    return N;
  }, P = (k) => {
    const N = k.faces.map((O) => {
      const F = E(O.surface), D = O.bounds.map((z) => {
        const R = z.edges.map((B) => s(`ORIENTED_EDGE('',*,*,${r(I(B.edge))},${Ua(B.sense)})`)), L = s(`EDGE_LOOP('',(${R.map(r).join(",")}))`);
        return s(`${z.outer ? "FACE_OUTER_BOUND" : "FACE_BOUND"}('',${r(L)},${Ua(z.orientation)})`);
      });
      return s(`ADVANCED_FACE('',(${D.map(r).join(",")}),${r(F)},${Ua(O.sameSense)})`);
    });
    return s(`CLOSED_SHELL('',(${N.map(r).join(",")}))`);
  }, C = e.bodies.map((k) => {
    const N = P(k.shell);
    if (!k.voids.length)
      return s(`MANIFOLD_SOLID_BREP(${Ba(k.name)},${r(N)})`);
    const O = k.voids.map((F) => s(`ORIENTED_CLOSED_SHELL('',*,${r(P(F))},.F.)`));
    return s(`BREP_WITH_VOIDS(${Ba(k.name)},${r(N)},(${O.map(r).join(",")}))`);
  }), _ = s(`ADVANCED_BREP_SHAPE_REPRESENTATION('iges',(${[v, ...C].map(r).join(",")}),${r(w)})`);
  return s(`SHAPE_DEFINITION_REPRESENTATION(${r(p)},${r(_)})`), [
    "ISO-10303-21;",
    "HEADER;",
    "FILE_DESCRIPTION(('CrispCAD IGES import'),'2;1');",
    `FILE_NAME(${Ba(t)},'',(''),(''),'CrispCAD IGES reader','','');`,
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
const Bo = 64, Mi = 2e4, Dc = 1e3, Tn = 25e4, Ga = 16, pu = 64 * 1024 * 1024, am = {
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
}, LM = {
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
}, cm = (e) => (Cp() === "de" ? LM[e] : am[e]) ?? T("unknown entity"), oe = (e) => T`entity ${e.type} (${cm(e.type)}) at directory entry ${e.de}`, BM = /* @__PURE__ */ new Set([100, 102, 104, 106, 110, 112, 116, 123, 126, 130, 142]), UM = /* @__PURE__ */ new Set([108, 114, 118, 120, 122, 128, 143, 144, 190, 192, 194, 196, 198]), jM = { 1: "#000000", 2: "#ff0000", 3: "#00ff00", 4: "#0000ff", 5: "#ffff00", 6: "#ff00ff", 7: "#00ffff", 8: "#ffffff" }, zt = (e, t) => {
  const [n, o] = Ut(e.curve);
  return He(e.curve, e.reversed ? o + (n - o) * t : n + (o - n) * t);
}, zc = (e) => ({ curve: e.curve, reversed: !e.reversed });
function lm(e, t) {
  const n = sm(e);
  return new GM(n, t).run();
}
class GM {
  constructor(t, n) {
    Me(this, "file");
    Me(this, "fileName");
    Me(this, "unit");
    Me(this, "used", /* @__PURE__ */ new Set());
    Me(this, "matrices", /* @__PURE__ */ new Map());
    Me(this, "instances", 0);
    Me(this, "notes", []);
    this.file = t, this.fileName = n, this.unit = NM(t.global.unitMm / t.global.modelScale);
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
      throw new J(T`The IGES file is malformed: ${oe(t)} is missing parameter ${o + 1}.`);
    }
    const i = hr(r.text);
    if (!Number.isFinite(i) || r.string)
      throw new J(T`The IGES file is malformed: parameter ${o + 1} of ${oe(t)} is not a number.`);
    return i;
  }
  int(t, n, o, s) {
    const r = this.num(t, n, o, s);
    if (!Number.isInteger(r))
      throw new J(T`The IGES file is malformed: parameter ${o + 1} of ${oe(t)} is not an integer.`);
    return r;
  }
  count(t, n, o, s) {
    const r = this.int(t, n, o);
    if (r < 0 || r > s)
      throw new J(T`The IGES file is malformed: parameter ${o + 1} of ${oe(t)} is out of range.`);
    return r;
  }
  ref(t, n, o) {
    const s = Math.abs(this.int(t, n, o)), r = this.file.entity(s);
    if (!r)
      throw new J(T`The IGES file is malformed: ${oe(t)} points to directory entry ${s}, which does not exist.`);
    return r;
  }
  point(t, n, o) {
    return [this.num(t, n, o), this.num(t, n, o + 1), this.num(t, n, o + 2)];
  }
  unsupported(t, n) {
    throw new J(T`${oe(t)}: ${n}`, "unsupported");
  }
  // ------------------------------------------------------------ placement
  /** The entity's own transformation (its 124 chain), definition space → parent space. */
  matrix(t, n = 0) {
    if (!t.transform)
      return za;
    const o = this.matrices.get(t.de);
    if (o)
      return o;
    if (n > Ga)
      throw new J(T`The IGES file is malformed: the transformation matrices of ${oe(t)} are nested too deep or form a cycle.`);
    const s = this.file.entity(t.transform);
    if (!s || s.type !== 124)
      throw new J(T`The IGES file is malformed: ${oe(t)} names directory entry ${t.transform} as its transformation, which is not a transformation matrix (124).`);
    this.used.add(s.de);
    const r = this.params(s), i = Array.from({ length: 12 }, (l, u) => this.num(s, r, u)), a = { m: [i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t: [i[3], i[7], i[11]] };
    if (!a.m.every(Number.isFinite) || Math.abs(a.m[0] * (a.m[4] * a.m[8] - a.m[5] * a.m[7]) - a.m[1] * (a.m[3] * a.m[8] - a.m[5] * a.m[6]) + a.m[2] * (a.m[3] * a.m[7] - a.m[4] * a.m[6])) < 1e-12)
      throw new J(T`${oe(s)} is singular, so the geometry it places cannot be read.`, "unsupported");
    const c = Qr(this.matrix(s, n + 1), a);
    return this.matrices.set(t.de, c), c;
  }
  place(t, n) {
    return this.used.add(n.de), Qr(t, this.matrix(n));
  }
  // ------------------------------------------------------------ curves
  /** The curve entity as segments in parent space, in the order and direction it runs. */
  curve(t, n, o = 0) {
    if (o > Ga)
      throw new J(T`The IGES file is malformed: composite curves are nested too deep or form a cycle at ${oe(t)}.`);
    const s = this.place(n, t), r = this.params(t);
    switch (t.type) {
      case 110:
        return t.form !== 0 && this.unsupported(t, T("an unbounded line cannot bound a face.")), [{ curve: { kind: "line", p: Lt(s, this.point(t, r, 0)), q: Lt(s, this.point(t, r, 3)) }, reversed: !1 }];
      case 100: {
        const i = this.num(t, r, 0), a = [this.num(t, r, 1), this.num(t, r, 2), i], c = [this.num(t, r, 3), this.num(t, r, 4), i], l = [this.num(t, r, 5), this.num(t, r, 6), i], u = je(a, c);
        if (!(u > 0))
          throw new J(T`The IGES file is malformed: ${oe(t)} has zero radius.`);
        const f = We(Ce(c, a)), h = Ze([0, 0, 1], f), d = Ce(l, a);
        let m = Math.atan2(Oe(d, h), Oe(d, f));
        return m <= 1e-12 && (m += 2 * Math.PI), [{ curve: Lo({ kind: "circle", c: a, n: [0, 0, 1], x: f, r: u, a0: 0, a1: m }, s), reversed: !1 }];
      }
      case 104:
        return [{ curve: Lo(this.conicArc(t, r), s), reversed: !1 }];
      case 112:
        return [{ curve: Lo(this.parametricSplineCurve(t, r), s), reversed: !1 }];
      case 126:
        return [{ curve: Lo(this.bsplineCurve(t, r), s), reversed: !1 }];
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
          throw new J(T`The IGES file is malformed: ${oe(t)} has an unknown interpretation flag.`);
        t.form === 63 && c.length > 1 && je(c[0], c[c.length - 1]) > 0 && c.push(c[0]);
        const l = [];
        for (let u = 0; u + 1 < c.length; u++)
          je(c[u], c[u + 1]) > 0 && l.push({ curve: { kind: "line", p: Lt(s, c[u]), q: Lt(s, c[u + 1]) }, reversed: !1 });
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
    if (o < 1 || s < 1 || s > 25 || o + 1 > Tn || s > o)
      throw new J(o + 1 > Tn ? T`${oe(t)} has more than ${Tn} control points.` : T`The IGES file is malformed: ${oe(t)} has an invalid degree or control point count.`, o + 1 > Tn ? "unsupported" : "invalid-input");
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
      throw new J(T`The IGES file is malformed: ${oe(t)} has a weight that is not positive.`);
    if (!(f > u) || u < a[s] - 1e-9 * Math.abs(a[s] || 1) || f > a[o + 1] + 1e-9 * Math.abs(a[o + 1] || 1))
      throw new J(T`The IGES file is malformed: ${oe(t)} has a parameter range outside its knots.`);
    const h = !r && c.some((d) => Math.abs(d - c[0]) > 1e-12 * c[0]);
    return { kind: "nurbs", degree: s, knots: a, poles: l, weights: h ? c : null, t0: Math.max(u, a[s]), t1: Math.min(f, a[o + 1]) };
  }
  /** Entity 104 (conic arc): A x² + B xy + C y² + D x + E y + F = 0 in z = ZT from (X1,Y1) to (X2,Y2),
   * converted exactly to a rational quadratic NURBS curve (clean-room IGES 5.3 analytic conic math). */
  conicArc(t, n) {
    const o = this.num(t, n, 0), s = this.num(t, n, 1), r = this.num(t, n, 2), i = this.num(t, n, 3), a = this.num(t, n, 4), c = this.num(t, n, 5), l = this.num(t, n, 6), u = this.num(t, n, 7), f = this.num(t, n, 8), h = this.num(t, n, 9), d = this.num(t, n, 10), m = s * s - 4 * o * r, p = Math.max(Math.abs(o), Math.abs(s), Math.abs(r), 1);
    if (t.form === 1 || t.form === 0 && m < -1e-12 * p * p) {
      const ce = Math.abs(s) > 1e-14 || Math.abs(o - r) > 1e-14 ? 0.5 * Math.atan2(s, o - r) : 0, G = Math.cos(ce), K = Math.sin(ce), te = o * G * G + s * G * K + r * K * K, ee = o * K * K - s * G * K + r * G * G, re = i * G + a * K, ge = -i * K + a * G;
      if (Math.abs(te) < 1e-14 || Math.abs(ee) < 1e-14 || te * ee <= 0)
        throw new J(T`The IGES file is malformed: ${oe(t)} is a degenerate ellipse.`);
      const Ae = -re / (2 * te), qe = -ge / (2 * ee), Ge = c - te * Ae * Ae - ee * qe * qe, Q = -Ge / te, ne = -Ge / ee;
      if (!(Q > 0 && ne > 0))
        throw new J(T`The IGES file is malformed: ${oe(t)} has non-positive ellipse axes.`);
      const be = Math.sqrt(Q), ue = Math.sqrt(ne), Te = (en, No) => [en * G + No * K - Ae, -en * K + No * G - qe], Be = (en, No) => {
        const zr = en + Ae, Vs = No + qe;
        return [zr * G - Vs * K, zr * K + Vs * G, l];
      }, [fe, et] = Te(u, f), [de, Mt] = Te(h, d), It = Math.atan2(et / ue, fe / be);
      let mt = Math.atan2(Mt / ue, de / be) - It;
      mt <= 1e-12 && (mt += 2 * Math.PI);
      const tt = Math.max(1, Math.ceil(mt / (Math.PI / 2))), q = mt / tt, se = Math.cos(q / 2), De = [], uo = [], Gs = [0, 0, 0], Dr = (en) => Be(be * Math.cos(en), ue * Math.sin(en));
      De.push(Dr(It)), uo.push(1);
      for (let en = 0; en < tt; en++) {
        const No = It + en * q, zr = No + q, Vs = No + q / 2;
        De.push(Be(be * Math.cos(Vs) / se, ue * Math.sin(Vs) / se), Dr(zr)), uo.push(se, 1);
        const pa = (en + 1) / tt;
        Gs.push(pa, pa), en === tt - 1 && Gs.push(pa);
      }
      return { kind: "nurbs", degree: 2, knots: Gs, poles: De, weights: uo, t0: 0, t1: 1 };
    }
    const b = (ce, G) => [2 * o * ce + s * G + i, s * ce + 2 * r * G + a], g = b(u, f), M = b(h, d), y = -g[1], w = g[0], v = -M[1], $ = M[0], E = y * $ - w * v;
    if (Math.abs(E) < 1e-14)
      throw new J(T`The IGES file is malformed: ${oe(t)} has parallel endpoint tangents.`);
    const x = h - u, A = d - f, S = (x * $ - A * v) / E, I = u + S * y, P = f + S * w, C = [u, f, l], _ = [I, P, l], k = [h, d, l];
    if (t.form === 3 || t.form === 0 && Math.abs(m) <= 1e-12 * p * p)
      return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [C, _, k], weights: null, t0: 0, t1: 1 };
    const N = (u + h) / 2, O = (f + d) / 2, F = I - N, D = P - O, z = o * F * F + s * F * D + r * D * D, R = 2 * o * N * F + s * (N * D + O * F) + 2 * r * O * D + i * F + a * D, L = o * N * N + s * N * O + r * O * O + i * N + a * O + c, B = R * R - 4 * z * L;
    if (!(B >= 0) || Math.abs(z) < 1e-14)
      throw new J(T`The IGES file is malformed: ${oe(t)} is a degenerate hyperbola.`);
    const j = Math.sqrt(B), X = (-R + j) / (2 * z), H = (-R - j) / (2 * z), Z = [X, H].find((ce) => ce > 1e-9 && ce < 1 - 1e-9);
    if (Z === void 0)
      throw new J(T`The IGES file is malformed: ${oe(t)} has endpoints on different hyperbola branches.`);
    const ae = Z / (1 - Z);
    return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [C, _, k], weights: [1, ae, 1], t0: 0, t1: 1 };
  }
  /** Entity 112 (parametric spline curve): piecewise cubic polynomials converted exactly to degree-3 NURBS. */
  parametricSplineCurve(t, n) {
    const o = this.count(t, n, 3, 1e5);
    if (3 * o + 1 > Tn)
      throw new J(T`${oe(t)} has more than ${Tn} control points.`, "unsupported");
    const s = [];
    for (let c = 0; c <= o; c++)
      s.push(this.num(t, n, 4 + c));
    for (let c = 1; c <= o; c++)
      if (!(s[c] > s[c - 1]))
        throw new J(T`The IGES file is malformed: the breakpoints of ${oe(t)} must strictly increase.`);
    const r = [], i = [s[0], s[0], s[0], s[0]];
    let a = 5 + o;
    for (let c = 0; c < o; c++) {
      const l = s[c + 1] - s[c], u = l * l, f = u * l, h = this.num(t, n, a++), d = this.num(t, n, a++), m = this.num(t, n, a++), p = this.num(t, n, a++), b = this.num(t, n, a++), g = this.num(t, n, a++), M = this.num(t, n, a++), y = this.num(t, n, a++), w = this.num(t, n, a++), v = this.num(t, n, a++), $ = this.num(t, n, a++), E = this.num(t, n, a++), x = [h, b, w], A = [h + d * l / 3, b + g * l / 3, w + v * l / 3], S = [h + 2 * d * l / 3 + m * u / 3, b + 2 * g * l / 3 + M * u / 3, w + 2 * v * l / 3 + $ * u / 3], I = [h + d * l + m * u + p * f, b + g * l + M * u + y * f, w + v * l + $ * u + E * f];
      c === 0 && r.push(x), r.push(A, S, I), i.push(s[c + 1], s[c + 1], s[c + 1]), c === o - 1 && i.push(s[c + 1]);
    }
    return { kind: "nurbs", degree: 3, knots: i, poles: r, weights: null, t0: s[0], t1: s[o] };
  }
  /** Entity 114 (parametric spline surface): piecewise bicubic polynomials converted exactly to degree-(3,3) NURBS. */
  parametricSplineSurface(t, n, o) {
    const s = this.count(t, n, 2, 1e4), r = this.count(t, n, 3, 1e4);
    if ((3 * s + 1) * (3 * r + 1) > Tn)
      throw new J(T`${oe(t)} has more than ${Tn} control points.`, "unsupported");
    const i = [], a = [];
    let c = 4;
    for (let y = 0; y <= s; y++)
      i.push(this.num(t, n, c++));
    for (let y = 0; y <= r; y++)
      a.push(this.num(t, n, c++));
    for (let y = 1; y <= s; y++)
      if (!(i[y] > i[y - 1]))
        throw new J(T`The IGES file is malformed: the U breakpoints of ${oe(t)} must strictly increase.`);
    for (let y = 1; y <= r; y++)
      if (!(a[y] > a[y - 1]))
        throw new J(T`The IGES file is malformed: the V breakpoints of ${oe(t)} must strictly increase.`);
    const l = [[1, 0, 0, 0], [1, 1 / 3, 0, 0], [1, 2 / 3, 1 / 3, 0], [1, 1, 1, 1]], u = Array.from({ length: 3 * s + 1 }, () => Array.from({ length: 3 * r + 1 }, () => [0, 0, 0])), f = c;
    for (let y = 0; y < s; y++) {
      const w = i[y + 1] - i[y], v = [1, w, w * w, w * w * w];
      for (let $ = 0; $ < r; $++) {
        const E = a[$ + 1] - a[$], x = [1, E, E * E, E * E * E], A = f + (y * (r + 1) + $) * 48, S = (_) => {
          const k = A + _ * 16, N = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let F = 0; F < 4; F++)
            for (let D = 0; D < 4; D++)
              N[D][F] = this.num(t, n, k + F * 4 + D) * v[D] * x[F];
          const O = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let F = 0; F < 4; F++)
            for (let D = 0; D < 4; D++) {
              let z = 0;
              for (let R = 0; R < 4; R++)
                for (let L = 0; L < 4; L++)
                  z += l[F][R] * N[R][L] * l[D][L];
              O[F][D] = z;
            }
          return O;
        }, I = S(0), P = S(1), C = S(2);
        for (let _ = 0; _ < 4; _++)
          for (let k = 0; k < 4; k++)
            u[y * 3 + _][$ * 3 + k] = Lt(o, [I[_][k], P[_][k], C[_][k]]);
      }
    }
    const h = [i[0], i[0], i[0], i[0]], d = [a[0], a[0], a[0], a[0]];
    for (let y = 1; y <= s; y++)
      h.push(i[y], i[y], i[y]), y === s && h.push(i[y]);
    for (let y = 1; y <= r; y++)
      d.push(a[y], a[y], a[y]), y === r && d.push(a[y]);
    const m = { kind: "nurbs", degreeU: 3, degreeV: 3, knotsU: h, knotsV: d, poles: u, weights: null }, p = i[0], b = i[s], g = a[0], M = a[r];
    return { surface: m, boundary: () => {
      const y = (w, v, $, E) => ({ curve: { kind: "nurbs", ...ei(m, w, v), t0: Math.min($, E), t1: Math.max($, E) }, reversed: $ > E });
      return [y("v", g, p, b), y("u", b, g, M), y("v", M, b, p), y("u", p, M, g)];
    } };
  }
  checkKnots(t, n) {
    for (let o = 1; o < n.length; o++)
      if (!(n[o] >= n[o - 1]))
        throw new J(T`The IGES file is malformed: the knots of ${oe(t)} decrease.`);
  }
  /** The one curve a surface is built from; `refusal` says which one is composite. */
  single(t, n, o) {
    n.length !== 1 && this.unsupported(t, o);
    const s = n[0];
    return s.reversed ? Lc(s.curve) : s.curve;
  }
  // ------------------------------------------------------------ surfaces
  /** The surface entity in parent space, and its natural boundary (when it has one). */
  surface(t, n) {
    const o = this.place(n, t), s = this.params(t);
    switch (t.type) {
      case 128: {
        const r = this.int(t, s, 0), i = this.int(t, s, 1), a = this.int(t, s, 2), c = this.int(t, s, 3);
        if (r < 1 || i < 1 || a < 1 || c < 1 || a > 25 || c > 25 || a > r || c > i)
          throw new J(T`The IGES file is malformed: ${oe(t)} has an invalid degree or control point count.`);
        if ((r + 1) * (i + 1) > Tn)
          throw new J(T`${oe(t)} has more than ${Tn} control points.`, "unsupported");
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
            m[S][A] = Lt(o, this.point(t, s, u)), u += 3;
        if (d.flat().some((A) => !(A > 0)))
          throw new J(T`The IGES file is malformed: ${oe(t)} has a weight that is not positive.`);
        const p = this.num(t, s, u, f[a]), b = this.num(t, s, u + 1, f[r + 1]), g = this.num(t, s, u + 2, h[c]), M = this.num(t, s, u + 3, h[i + 1]), y = !l && d.flat().some((A) => Math.abs(A - d[0][0]) > 1e-12 * d[0][0]), w = { kind: "nurbs", degreeU: a, degreeV: c, knotsU: f, knotsV: h, poles: m, weights: y ? d : null }, v = Math.max(p, f[a]), $ = Math.min(b, f[r + 1]), E = Math.max(g, h[c]), x = Math.min(M, h[i + 1]);
        if (!($ > v && x > E))
          throw new J(T`The IGES file is malformed: ${oe(t)} has an empty parameter range.`);
        return { surface: w, boundary: () => {
          const A = (S, I, P, C) => ({ curve: { kind: "nurbs", ...ei(w, S, I), t0: Math.min(P, C), t1: Math.max(P, C) }, reversed: P > C });
          return [A("v", E, v, $), A("u", $, E, x), A("v", x, $, v), A("u", v, x, E)];
        } };
      }
      case 108: {
        const r = [this.num(t, s, 0), this.num(t, s, 1), this.num(t, s, 2)], i = this.num(t, s, 3), a = ke(r);
        if (!(a > 0))
          throw new J(T`The IGES file is malformed: ${oe(t)} has no normal.`);
        const c = We(r), l = Ie(c, i / a), u = dr(c), f = Ze(c, u), h = fm(Lt(o, l), So(o, u), So(o, f)), d = t.form === 1 ? () => (this.int(t, s, 4, 0) || this.unsupported(t, T("the bounded plane has no boundary curve.")), this.curve(this.ref(t, s, 4), o)) : null;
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
        const r = this.single(t, this.curve(this.ref(t, s, 0), o), T("its directrix is a composite curve; only a single line, arc or B-spline curve is supported there.")), [i] = Ut(r), a = He(r, i), c = Lt(o, this.point(t, s, 1)), l = Ce(c, a);
        if (!(ke(l) > 0))
          throw new J(T`The IGES file is malformed: ${oe(t)} has a zero-length generatrix.`);
        return { surface: YM(r, l), boundary: () => {
          const u = Lo(r, { m: za.m, t: l }), [f, h] = Ut(r), d = He(r, f), m = He(r, h);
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
        throw new J(T`The IGES file is malformed: ${oe(t)} needs a point (116) as parameter ${c + 1}.`);
      return Lt(this.place(o, l), this.point(l, this.params(l), 0));
    }, r = (c) => {
      const l = this.ref(t, n, c);
      if (l.type !== 123)
        throw new J(T`The IGES file is malformed: ${oe(t)} needs a direction (123) as parameter ${c + 1}.`);
      const u = We(So(this.place(o, l), this.point(l, this.params(l), 0)));
      if (!(ke(u) > 0))
        throw new J(T`The IGES file is malformed: ${oe(t)} has a zero direction.`);
      return u;
    }, i = (c, l) => {
      if (!(t.form === 1 && this.int(t, n, l, 0) !== 0))
        return dr(c);
      const f = r(l);
      return We(Ce(f, Ie(c, Oe(f, c))));
    }, a = WM(o);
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
          throw new J(T`The IGES file is malformed: ${oe(t)} has a semi-angle outside 0°–90°.`);
        return { kind: "cone", o: c, z: l, x: i(l, 4), r: u, semiAngle: f };
      }
      case 196: {
        const c = s(0), l = this.num(t, n, 1) * a, u = t.form === 1 ? r(2) : We(So(o, [0, 0, 1]));
        return { kind: "sphere", o: c, z: u, x: t.form === 1 ? i(u, 3) : dr(u), r: l };
      }
      default: {
        const c = s(0), l = r(1), u = this.num(t, n, 2) * a, f = this.num(t, n, 3) * a;
        return { kind: "torus", o: c, z: l, x: i(l, 4), major: u, minor: f };
      }
    }
  }
  ruled(t, n, o) {
    let s = this.single(t, this.curve(this.ref(t, n, 0), o), T("its first curve is a composite curve; only a single line, arc or B-spline curve is supported there.")), r = this.single(t, this.curve(this.ref(t, n, 1), o), T("its second curve is a composite curve; only a single line, arc or B-spline curve is supported there."));
    this.int(t, n, 2, 0) === 1 && (r = Lc(r));
    const i = this.int(t, n, 3, 0);
    let a, c;
    if (s.kind === "line" && r.kind === "line")
      a = du(s), c = du(r);
    else if (s.kind === "circle" && r.kind === "circle" && Math.abs(s.a1 - s.a0 - (r.a1 - r.a0)) < 1e-9)
      a = Ki(s), c = Ki(r);
    else if (s.kind === "nurbs" && r.kind === "nurbs")
      a = yu(s), c = yu(r), (a.degree !== c.degree || a.knots.length !== c.knots.length || a.knots.some((f, h) => Math.abs(f - c.knots[h]) > 1e-9)) && this.unsupported(t, T("its two B-spline curves have different degrees or knots; only compatible curves can be ruled exactly.")), i !== 1 && this.notes.push(T`${oe(t)}: ruled by equal parameter (the file asks for equal arc length).`);
    else
      return this.unsupported(t, T("it rules curves of different kinds (or arcs of different sweep); only two lines, two arcs of equal sweep or two compatible B-spline curves can be ruled exactly."));
    const l = a.weights || c.weights ? a.poles.map((f, h) => [a.weights?.[h] ?? 1, c.weights?.[h] ?? 1]) : null;
    return { surface: { kind: "nurbs", degreeU: a.degree, degreeV: 1, knotsU: [...a.knots], knotsV: [0, 0, 1, 1], poles: a.poles.map((f, h) => [f, c.poles[h]]), weights: l }, boundary: () => {
      const [, f] = Ut(s), [h] = Ut(s), [d, m] = Ut(r), p = [{ curve: s, reversed: !1 }], b = { curve: { kind: "line", p: He(s, f), q: He(r, m) }, reversed: !1 }, g = { curve: { kind: "line", p: He(s, h), q: He(r, d) }, reversed: !0 };
      return p.push(b, { curve: r, reversed: !0 }, g), p;
    } };
  }
  revolution(t, n, o) {
    const s = this.ref(t, n, 0);
    if (s.type !== 110)
      throw new J(T`The IGES file is malformed: the axis of ${oe(t)} is not a line (110).`);
    const r = this.single(t, this.curve(s, o), T("its axis is a composite curve; only a single line is supported there."));
    if (r.kind !== "line")
      throw new J(T`The IGES file is malformed: the axis of ${oe(t)} is not a line (110).`);
    const i = this.single(t, this.curve(this.ref(t, n, 1), o), T("its generatrix is a composite curve; only a single line, arc or B-spline curve is supported there.")), a = this.num(t, n, 2, 0), c = this.num(t, n, 3, 2 * Math.PI);
    if (!(c > a) || c - a > 2 * Math.PI + 1e-9)
      throw new J(T`The IGES file is malformed: ${oe(t)} has invalid start and end angles.`);
    const l = r.p, u = We(Ce(r.q, r.p));
    if (!(ke(Ce(r.q, r.p)) > 0))
      throw new J(T`The IGES file is malformed: the axis of ${oe(t)} has zero length.`);
    return { surface: qM(l, u, i), boundary: () => {
      const [h, d] = Ut(i), m = He(i, h), p = He(i, d), b = (v) => Lo(i, KM(l, u, v)), g = (v) => {
        const $ = Re(l, Ie(u, Oe(Ce(v, l), u))), E = je(v, $);
        if (E <= 1e-9 * Math.max(1, ke(v)))
          return null;
        const x = We(Ce(v, $));
        return { kind: "circle", c: $, n: u, x, r: E, a0: a, a1: c };
      }, M = [], y = g(m), w = g(p);
      return y && M.push({ curve: y, reversed: !1 }), M.push({ curve: b(c), reversed: !1 }), w && M.push({ curve: w, reversed: !0 }), M.push({ curve: b(a), reversed: !0 }), M;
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
          throw new J(T`The IGES file is malformed: ${oe(t)} names a boundary that is not a boundary entity (141).`);
        const d = this.place(o, h), m = this.params(h), p = this.count(h, m, 3, 1e5), b = [];
        let g = 4;
        for (let M = 0; M < p; M++) {
          const y = this.ref(h, m, g), w = this.int(h, m, g + 1, 1), v = this.count(h, m, g + 2, 1e3), $ = this.curve(y, d);
          b.push(...w === 2 ? $.reverse().map(zc) : $);
          for (let E = 0; E < v; E++)
            this.used.add(Math.abs(this.int(h, m, g + 3 + E)));
          g += 3 + v;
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
    return this.int(t, r, 3, 0) ? this.curve(this.ref(t, r, 3), s) : ((!this.int(t, r, 2, 0) || o.kind !== "nurbs") && this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only.")), this.curve(this.ref(t, r, 2), za).map((l) => {
      const [u, f] = Ut(l.curve), h = zt(l, 0), d = zt(l, 1);
      (l.curve.kind !== "line" && !(l.curve.kind === "nurbs" && l.curve.degree === 1 && l.curve.poles.length === 2) || u === f) && this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
      const m = 1e-9 * Math.max(1, Math.abs(h[0]) + Math.abs(h[1]));
      let p;
      return Math.abs(h[0] - d[0]) <= m ? (p = { kind: "nurbs", ...ei(o, "u", h[0]), t0: Math.min(h[1], d[1]), t1: Math.max(h[1], d[1]) }, { curve: p, reversed: h[1] > d[1] }) : Math.abs(h[1] - d[1]) <= m ? (p = { kind: "nurbs", ...ei(o, "v", h[1]), t0: Math.min(h[0], d[0]), t1: Math.max(h[0], d[0]) }, { curve: p, reversed: h[0] > d[0] }) : this.unsupported(t, T("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
    }));
  }
  /** The faces of a shell (514), with the file's orientation flags. */
  shellFaces(t, n, o) {
    if (t.type !== 514)
      throw new J(T`The IGES file is malformed: ${oe(t)} is not a shell (514).`);
    const s = this.place(n, t), r = this.params(t), i = this.count(t, r, 0, Mi), a = [];
    for (let c = 0; c < i; c++) {
      const l = this.ref(t, r, 1 + 2 * c), u = this.int(t, r, 2 + 2 * c, 1) !== 0;
      if (l.type !== 510)
        throw new J(T`The IGES file is malformed: ${oe(t)} names a face that is not a face (510).`);
      a.push(this.brepFace(l, s, u === o));
    }
    return a;
  }
  brepFace(t, n, o) {
    const s = this.place(n, t), r = this.params(t), i = this.ref(t, r, 0), { surface: a } = this.surface(i, s), c = this.count(t, r, 1, 1e5), l = this.int(t, r, 2, 1) !== 0, u = [];
    for (let f = 0; f < c; f++) {
      const h = this.ref(t, r, 3 + f);
      if (h.type !== 508)
        throw new J(T`The IGES file is malformed: ${oe(t)} names a loop that is not a loop (508).`);
      u.push({ segs: this.brepLoop(h, s), outer: l && f === 0 });
    }
    return { surface: a, loops: u, source: t, color: t.color, ...[128, 108, 190].includes(i.type) ? { outward: o } : {} };
  }
  brepLoop(t, n) {
    const o = this.place(n, t), s = this.params(t), r = this.count(t, s, 0, 1e5), i = [];
    let a = 1;
    for (let c = 0; c < r; c++) {
      const l = this.int(t, s, a), u = this.ref(t, s, a + 1), f = this.int(t, s, a + 2), h = this.int(t, s, a + 3, 1) !== 0, d = this.count(t, s, a + 4, 1e3);
      for (let y = 0; y < d; y++)
        this.used.add(Math.abs(this.int(t, s, a + 6 + 2 * y, 0)));
      if (a += 5 + 2 * d, l === 1) {
        this.used.add(u.de);
        continue;
      }
      if (u.type !== 504)
        throw new J(T`The IGES file is malformed: ${oe(t)} names an edge list that is not an edge list (504).`);
      const m = this.place(o, u), p = this.params(u), b = this.count(u, p, 0, 1e6);
      if (f < 1 || f > b)
        throw new J(T`The IGES file is malformed: ${oe(t)} names edge ${f} of a list of ${b}.`);
      const g = 1 + 5 * (f - 1), M = this.curve(this.ref(u, p, g), m);
      for (const y of [g + 1, g + 3])
        this.used.add(Math.abs(this.int(u, p, y, 0)));
      i.push(...h ? M : M.reverse().map(zc));
    }
    return i;
  }
  // ------------------------------------------------------------ the file
  run() {
    const t = this.file, n = t.global, o = this.roots(), s = [], r = [], i = /* @__PURE__ */ new Map(), a = (x, A) => {
      const S = `${x.type}|${A}`, I = i.get(S) ?? { type: x.type, reason: A, des: [] };
      I.des.push(x.de), i.set(S, I);
    }, c = (x, A, S, I) => {
      if (x.type === 186) {
        const P = this.place(A, x), C = this.params(x), _ = this.int(x, C, 1, 1) !== 0, k = this.count(x, C, 2, 1e3), N = this.shellFaces(this.ref(x, C, 0), P, _), O = [];
        for (let F = 0; F < k; F++)
          O.push(this.shellFaces(this.ref(x, C, 3 + 2 * F), P, this.int(x, C, 4 + 2 * F, 1) !== 0 === _));
        s.push({ faces: N, voids: O, source: x, name: Mu(x), color: x.color, ...I ? { subfig: { key: I, affine: P } } : {} });
      } else if (x.type === 514) {
        if (x.form !== 1) {
          a(x, T("an open shell, not a solid"));
          return;
        }
        s.push({ faces: this.shellFaces(x, A, !0), voids: [], source: x, name: Mu(x), color: x.color, ...I ? { subfig: { key: I, affine: A } } : {} });
      } else if (x.type === 408) {
        if (++this.instances > Dc)
          throw new J(T`The IGES file places more than ${Dc} subfigure instances.`, "unsupported");
        if (S > Ga)
          throw new J(T`The IGES file is malformed: subfigures are nested too deep or form a cycle at ${oe(x)}.`);
        const P = this.params(x), C = this.ref(x, P, 0);
        if (C.type !== 308)
          throw new J(T`The IGES file is malformed: ${oe(x)} does not name a subfigure definition (308).`);
        const _ = [this.num(x, P, 1, 0), this.num(x, P, 2, 0), this.num(x, P, 3, 0)], k = this.num(x, P, 4, 1);
        if (!(k > 0))
          throw new J(T`The IGES file is malformed: ${oe(x)} has a scale that is not positive.`);
        const N = Qr(this.place(A, x), { m: [k, 0, 0, 0, k, 0, 0, 0, k], t: _ }), O = this.place(N, C), F = this.params(C), D = this.count(C, F, 2, 1e6);
        for (let z = 0; z < D; z++)
          c(this.ref(C, F, 3 + z), O, S + 1, I ? `${I}/${C.de}:${z}` : `${C.de}:${z}`);
      } else if (x.type === 308)
        a(x, T("a subfigure definition without an instance"));
      else if (UM.has(x.type)) {
        if (x.type === 108 && x.form !== 1 || x.type >= 190) {
          a(x, T("an unbounded surface"));
          return;
        }
        r.push(this.face(x, A));
      } else BM.has(x.type) ? a(x, T("wireframe geometry (curves and points are not imported)")) : x.type === 124 || x.type === 314 || x.type === 406 || x.type === 402 || x.type === 0 ? a(x, T("not geometry")) : x.type >= 200 ? a(x, T("annotation or structure, not geometry")) : a(x, T("not supported by this reader"));
    };
    for (const x of o) {
      if (x.blank === 1 && x.type !== 408) {
        a(x, T("hidden (blanked)"));
        continue;
      }
      if (x.use === 6 || x.use === 5) {
        a(x, T("construction or parameter-space geometry"));
        continue;
      }
      c(x, this.unit, 0);
    }
    const l = [], u = n.unitsFlag === 3 ? n.unitsName : { 1: "inch", 2: "mm", 4: "foot", 5: "mile", 6: "metre", 7: "km", 8: "mil", 9: "micron", 10: "cm", 11: "microinch" }[n.unitsFlag], f = n.unitMm / n.modelScale;
    l.push(T`IGES file from ${(n.system || n.preprocessor || "an unnamed system").trim()}: ${t.entities.length} entities, units ${u}${f !== 1 ? T` (× ${mr(f)} to millimetres${n.modelScale !== 1 ? T`, model scale ${mr(n.modelScale)}` : ""})` : ""}.`);
    const h = this.tolerance([...s.flatMap((x) => [...x.faces, ...x.voids.flat()]), ...r]), d = { vertices: [], edges: [], bodies: [] }, m = [], p = this.fileName.replace(/\.(igs|iges)$/i, "") || "IGES body";
    let b = 0;
    const g = (x, A, S, I) => {
      if (b += A.faces.length + S.reduce((P, C) => P + C.faces.length, 0), b > Mi)
        throw new J(T`The IGES file's solids have more than ${Mi} faces.`, "unsupported");
      if (m.length >= Bo)
        throw new J(T`The IGES file holds more than ${Bo} solids; at most ${Bo} can be imported at once.`, "unsupported");
      d.bodies.push({ name: x, shell: A, voids: S }), m.push({ name: x, color: I, faces: A.faces.length });
    }, M = (x, A) => {
      const S = yi(x), I = yi(A);
      if (S === null || I === null || Math.abs(S - I) > 1e-7 * Math.max(S, 1) || La(x) * La(A) <= 0)
        return null;
      const P = 1 / (S * S), C = x.m, _ = [C[0] * P, C[3] * P, C[6] * P, C[1] * P, C[4] * P, C[7] * P, C[2] * P, C[5] * P, C[8] * P], k = [-(_[0] * x.t[0] + _[1] * x.t[1] + _[2] * x.t[2]), -(_[3] * x.t[0] + _[4] * x.t[1] + _[5] * x.t[2]), -(_[6] * x.t[0] + _[7] * x.t[1] + _[8] * x.t[2])], N = Qr(A, { m: _, t: k }), O = yi(N);
      return O !== null && Math.abs(O - 1) <= 1e-6 && La(N) > 0 ? N : null;
    }, y = /* @__PURE__ */ new Map(), w = [];
    for (const x of s) {
      const A = x.subfig ? y.get(x.subfig.key) : void 0, S = A && x.subfig ? M(A.affine, x.subfig.affine) : null;
      if (A && S) {
        if (m.length >= Bo)
          throw new J(T`The IGES file holds more than ${Bo} solids; at most ${Bo} can be imported at once.`, "unsupported");
        m.push({ name: x.name, color: this.color(x.color), faces: x.faces.length, copyOf: { source: A.bodyIndex, affine: S } });
        continue;
      }
      const I = m.length, P = new gu(h, d), C = P.shell(x.faces, "solid", oe(x.source)), _ = x.voids.map((k) => P.shell(k, "solid", oe(x.source)));
      g(x.name, C, _, this.color(x.color)), x.subfig && !y.has(x.subfig.key) && y.set(x.subfig.key, { bodyIndex: I, affine: x.subfig.affine }), w.push(T`${x.faces.length} faces from ${oe(x.source)}`);
    }
    if (r.length) {
      const x = new gu(h, d), A = x.groups(r), S = A.filter((I) => !I.closed);
      if (S.length) {
        const I = S.flatMap((C) => C.faces), P = I.slice(0, 6).map((C) => oe(C.source)).join("; ");
        throw new J(T`${I.length} of the file's ${r.length} surfaces do not close into a solid (${S.reduce((C, _) => C + _.openEdges, 0)} open edges; ${P}${I.length > 6 ? " …" : ""}). The exact kernel imports closed solids only, so nothing was imported.`, "unsupported");
      }
      for (const I of A) {
        const P = x.shell(I.faces, "pool", oe(I.faces[0].source)), C = new Set(I.faces.map((_) => _.color));
        g("", P, [], C.size === 1 ? this.color(I.faces[0].color) : null), w.push(T`${I.faces.length} surfaces stitched into a closed shell (${[...new Set(I.faces.map((_) => _.source.type))].sort().map((_) => `${_}`).join(", ")})`);
      }
    }
    if (!d.bodies.length) {
      const x = [...i.values()].map((A) => `${A.des.length} × ${A.type}`).join(", ");
      throw new J(T`The IGES file holds no solid and no surfaces that close into one${x ? T` (it holds ${x})` : ""}, so nothing was imported.`, "unsupported");
    }
    const v = m.map((x, A) => x.name || (m.length > 1 ? `${p} ${A + 1}` : p));
    m.forEach((x, A) => {
      x.name = v[A];
    });
    let $ = 0;
    d.bodies = m.flatMap((x, A) => x.copyOf ? [] : [{ ...d.bodies[$++], name: v[A] }]), l.push(T`Closed solids: ${m.length} (${w.join("; ")}).`);
    for (const x of i.values()) {
      const A = x.des.slice(0, 8).join(", ") + (x.des.length > 8 ? " …" : "");
      l.push(T`Not imported: ${x.des.length} × entity ${x.type} (${cm(x.type)}), ${x.reason}: directory entries ${A}.`);
    }
    l.push(...this.notes);
    const E = zM(d, this.fileName);
    if (E.length > pu)
      throw new J(T`The IGES file's solids are larger than ${pu / 1048576} MiB as STEP.`, "unsupported");
    return { step: E, bodies: m, report: l };
  }
  /** Independent entities not referenced by another entity's structure. */
  roots() {
    const t = /* @__PURE__ */ new Set(), n = (s, r) => {
      const i = this.params(s);
      for (const a of r) {
        const c = hr(i[a]?.text ?? "");
        Number.isInteger(c) && c && t.add(Math.abs(c));
      }
    }, o = (s, r, i = 1) => Array.from({ length: Math.max(0, r) }, (a, c) => s + c * i);
    for (const s of this.file.entities) {
      const r = (i) => {
        const a = hr(this.params(s)[i]?.text ?? "");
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
      return jM[t] ?? null;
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
          for (const l of [zt(c, 0), zt(c, 0.5)])
            for (let u = 0; u < 3; u++)
              n[u] = Math.min(n[u], l[u]), o[u] = Math.max(o[u], l[u]);
    const s = Number.isFinite(n[0]) ? je(n, o) : 1, r = this.file.global.resolution * this.file.global.unitMm / this.file.global.modelScale;
    return Math.min(Math.max(r, 1e-6 * s, 1e-9), 1e-3 * s || 1e-3);
  }
}
class gu {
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
      let s = o.segs.map((i) => ({ seg: i, from: this.vertex(zt(i, 0)), to: this.vertex(zt(i, 1)) }));
      if (s = s.filter((i) => !(i.from === i.to && je(zt(i.seg, 0.5), this.model.vertices[i.from].point) <= this.tol && je(zt(i.seg, 0.25), this.model.vertices[i.from].point) <= this.tol)), !s.length)
        throw new J(T`${n}: a face boundary has no length.`, "unsupported");
      const r = (i) => ({ seg: zc(i.seg), from: i.to, to: i.from });
      s.length > 1 && s[0].to !== s[1].from && s[0].to !== s[1].to && (s[0].from === s[1].from || s[0].from === s[1].to) && (s[0] = r(s[0]));
      for (let i = 1; i < s.length; i++) {
        if (s[i].from === s[i - 1].to)
          continue;
        if (s[i].to === s[i - 1].to) {
          s[i] = r(s[i]);
          continue;
        }
        const a = Math.min(je(this.model.vertices[s[i].from].point, this.model.vertices[s[i - 1].to].point), je(this.model.vertices[s[i].to].point, this.model.vertices[s[i - 1].to].point));
        throw new J(T`${n}: a face boundary is not connected (a gap of ${mr(a)} mm).`, "unsupported");
      }
      if (s[s.length - 1].to !== s[0].from) {
        const i = je(this.model.vertices[s[s.length - 1].to].point, this.model.vertices[s[0].from].point);
        throw new J(T`${n}: a face boundary does not close (a gap of ${mr(i)} mm).`, "unsupported");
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
    const n = Math.max(10 * this.tol, 1e-9), o = (s, r) => vi(r.seg.curve, zt(s.seg, 0.5)) <= n && vi(s.seg.curve, zt(r.seg, 0.5)) <= n;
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
        const d = f.seg.curve, [m, p] = Ut(d);
        for (const b of l) {
          if (b === f.from || b === f.to)
            continue;
          const g = this.model.vertices[b].point, M = wi(d, g);
          if (je(He(d, M), g) > this.tol || je(He(d, m), g) <= this.tol || je(He(d, p), g) <= this.tol)
            continue;
          const y = { curve: bu(d, m, M), reversed: f.seg.reversed }, w = { curve: bu(d, M, p), reversed: f.seg.reversed }, v = f.seg.reversed ? [{ seg: w, from: f.from, to: b }, { seg: y, from: b, to: f.to }] : [{ seg: y, from: f.from, to: b }, { seg: w, from: b, to: f.to }];
          h.splice(h.indexOf(f), 1, ...v), u = !0;
          break;
        }
      }
      if (!u)
        return;
    }
  }
  /** The model edge a piece runs along (made on first use), and whether it runs the edge's way. */
  edge(t) {
    const n = t.from < t.to ? `${t.from}-${t.to}` : `${t.to}-${t.from}`, o = zt(t.seg, 0.5), s = Math.max(10 * this.tol, 1e-9);
    for (const a of this.edgeIndex.get(n) ?? []) {
      const c = this.model.edges[a];
      if (vi(c.curve, o) > s || HM(t.seg, He(c.curve, XM(c.curve))) > s)
        continue;
      if (c.start !== c.end)
        return { edge: a, sense: t.from === c.start };
      const l = wi(c.curve, zt(t.seg, 0.25)), u = wi(c.curve, zt(t.seg, 0.75));
      return { edge: a, sense: l < u };
    }
    const r = t.seg.reversed ? Lc(t.seg.curve) : t.seg.curve, i = this.model.edges.length;
    return this.model.edges.push({ curve: r, start: t.from, end: t.to }), (this.edgeIndex.get(n) ?? this.edgeIndex.set(n, []).get(n)).push(i), { edge: i, sense: !0 };
  }
  /** Faces grouped by shared edges, each group closed or not. */
  groups(t) {
    const n = t.map((a) => this.chain(a, oe(a.source)));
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
    const s = t.map((m) => this.chain(m, oe(m.source)));
    this.splitTJunctions(s);
    const r = /* @__PURE__ */ new Map(), i = s.map((m, p) => m.map((b, g) => ({
      edges: b.map((M, y) => {
        const w = this.edge(M);
        return (r.get(w.edge) ?? r.set(w.edge, []).get(w.edge)).push({ face: p, loop: g, index: y, sense: w.sense }), w;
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
      const b = s[p].map((y) => {
        const w = [];
        for (const $ of y) {
          const E = rm($.seg.curve);
          for (let x = 0; x < E - 1; x++)
            w.push(zt($.seg, x / (E - 1)));
        }
        const v = DM(m.surface, w, this.tol);
        if (v.gap > Math.max(100 * this.tol, 1e-6))
          throw new J(T`${oe(m.source)}: its boundary lies up to ${mr(v.gap)} mm off its surface.`, "unsupported");
        return v;
      }), g = b.filter((y) => y.kind === "wrap"), M = g.length ? g.reduce((y, w) => y + w.across, 0) / g.length : 0;
      b.forEach((y, w) => {
        const v = i[p][w];
        if (y.kind === "closed")
          Math.abs(y.area) > 0 && (v.orientation = y.area > 0 === (v.outer || b.length === 1));
        else if (g.length > 1) {
          const $ = y.across < M, E = y.along === "u" ? $ ? 1 : -1 : $ ? -1 : 1;
          v.orientation = y.advance === E;
        } else if (n === "solid")
          m.outward === !1 && (c[p] = !1);
        else {
          const $ = da(m.surface), E = VM(m.surface, y.along, $), x = y.along === "u" ? E : -E;
          v.orientation = y.advance === x;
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
        for (const { face: g, same: M } of f[b]) {
          const y = l[b] ^ (M ? 1 : 0);
          if (!u[g])
            u[g] = !0, l[g] = y, p.push(g);
          else if (l[g] !== y)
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
function VM(e, t, n) {
  const o = t === "u" ? n.v : n.u, s = (r) => {
    const i = [0, 0.25, 0.5, 0.75].map((a) => t === "u" ? Kt(e, n.u[0] + a * (n.u[1] - n.u[0]), r) : Kt(e, r, n.v[0] + a * (n.v[1] - n.v[0])));
    return Math.max(...i.map((a) => je(a, i[0])));
  };
  return s(o[1]) < s(o[0]) ? 1 : -1;
}
function bu(e, t, n) {
  return e.kind === "line" ? { kind: "line", p: He(e, t), q: He(e, n) } : e.kind === "circle" ? { ...e, a0: t, a1: n } : { ...e, t0: t, t1: n };
}
function XM(e) {
  const [t, n] = Ut(e);
  return (t + n) / 2;
}
function wi(e, t) {
  const [n, o] = Ut(e), s = Math.max(32, 2 * rm(e));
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
const vi = (e, t) => je(He(e, wi(e, t)), t), HM = (e, t) => vi(e.curve, t);
function Lc(e) {
  if (e.kind === "line")
    return { kind: "line", p: e.q, q: e.p };
  if (e.kind === "circle") {
    const r = Ie(e.n, -1), i = Ze(e.n, e.x), a = Re(Ie(e.x, Math.cos(e.a1)), Ie(i, Math.sin(e.a1)));
    return { kind: "circle", c: e.c, n: r, x: We(a), r: e.r, a0: 0, a1: e.a1 - e.a0 };
  }
  const [t, n] = [e.t0, e.t1], o = e.knots.length, s = e.knots.map((r, i) => -e.knots[o - 1 - i]);
  return { kind: "nurbs", degree: e.degree, knots: s, poles: [...e.poles].reverse(), weights: e.weights ? [...e.weights].reverse() : null, t0: -n, t1: -t };
}
function yu(e) {
  const t = e.knots[e.degree], n = e.knots[e.poles.length];
  return Math.abs(e.t0 - t) > 1e-9 * (Math.abs(t) + 1) || Math.abs(e.t1 - n) > 1e-9 * (Math.abs(n) + 1) ? e : { ...e, knots: e.knots.map((o) => (o - t) / (n - t)), t0: 0, t1: 1 };
}
function KM(e, t, n) {
  const o = Math.cos(n), s = Math.sin(n), [r, i, a] = t, c = 1 - o, l = [o + r * r * c, r * i * c - a * s, r * a * c + i * s, i * r * c + a * s, o + i * i * c, i * a * c - r * s, a * r * c - i * s, a * i * c + r * s, o + a * a * c];
  return { m: l, t: Ce(e, So({ m: l }, e)) };
}
const WM = (e) => Math.cbrt(Math.abs(e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6])));
function fm(e, t, n) {
  const o = We(Ze(t, n));
  return { kind: "plane", o: e, n: o, x: We(t) };
}
function qM(e, t, n) {
  const o = (s) => Re(e, Ie(t, Oe(Ce(s, e), t)));
  if (n.kind === "line") {
    const s = Ce(n.q, n.p), r = ke(s), i = We(s), a = Ce(n.p, o(n.p)), c = Math.abs(Oe(Ze(t, a), i)) <= 1e-12 * Math.max(1, ke(a)) * r / r, l = Oe(i, t);
    if (c && Math.abs(Math.abs(l) - 1) < 1e-12 && ke(a) > 0)
      return { kind: "cylinder", o: o(n.p), z: t, x: We(a), r: ke(a) };
    if (c && Math.abs(l) < 1e-12) {
      const u = o(n.p), f = ke(a) > ke(Ce(n.q, o(n.q))) ? We(a) : We(Ce(n.q, o(n.q)));
      return { kind: "plane", o: u, n: t, x: ke(f) > 0 ? f : dr(t) };
    }
    if (c) {
      const u = ke(a), f = ke(Ce(n.q, o(n.q))), h = u >= f ? n.p : n.q, d = u >= f ? n.q : n.p, m = Math.max(u, f);
      if (m > 0) {
        const p = We(Ce(o(h), o(d))), b = ke(p) > 0 ? p : t, g = Math.atan2(Math.abs(u - f), Math.abs(Oe(Ce(h, d), t)));
        if (g > 1e-12 && g < Math.PI / 2 - 1e-12)
          return { kind: "cone", o: o(h), z: b, x: We(Ce(h, o(h))), r: m, semiAngle: g };
      }
    }
  }
  if (n.kind === "circle") {
    const s = Math.abs(Oe(n.n, t)) < 1e-12, r = Ce(n.c, o(n.c)), i = s && Math.abs(Oe(Ce(n.c, e), n.n)) <= 1e-9 * Math.max(1, n.r);
    if (i && ke(r) <= 1e-9 * Math.max(1, n.r))
      return { kind: "sphere", o: n.c, z: t, x: dr(t), r: n.r };
    if (i && ke(r) > n.r)
      return { kind: "torus", o: o(n.c), z: t, x: We(r), major: ke(r), minor: n.r };
  }
  return { kind: "revolution", p: e, d: t, curve: n };
}
function YM(e, t) {
  if (e.kind === "line") {
    const n = Ce(e.q, e.p);
    if (ke(Ze(n, t)) > 0)
      return fm(e.p, n, t);
  }
  if (e.kind === "circle" && ke(Ze(e.n, We(t))) < 1e-12) {
    const n = We(t);
    return { kind: "cylinder", o: e.c, z: n, x: e.x, r: e.r };
  }
  return { kind: "extrusion", curve: e, d: t };
}
const Mu = (e) => {
  const t = e.label.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return t && e.subscript ? `${t} ${e.subscript}` : t;
}, mr = (e) => Number(e.toPrecision(6)).toString(), Bc = (e) => /\.(igs|iges)$/i.test(e);
function ZM(e, t) {
  if (!(e instanceof U))
    return e;
  const n = e.message;
  let o, s;
  const r = (i) => t[Number(i) - 1] ?? i;
  return (o = /^The STEP file's body (\d+)[^]*is an open surface/.exec(n)) ? s = T`The IGES file's solid ${r(o[1])} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (o = /^The STEP file's body (\d+)[^]*is not a valid closed solid/.exec(n)) ? s = T`The IGES file's solid ${r(o[1])} is not a valid closed solid, even after repair, so nothing was imported.` : s = T`The exact kernel could not build the IGES file's solids, so nothing was imported: ${n}`, new U(e.code, s, { cause: e });
}
function um(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new U("invalid-input", T("The IGES file is empty."));
  o?.({ phase: "read", done: 0, total: 1 });
  let s;
  try {
    s = lm(t, n);
  } catch (u) {
    throw u instanceof J ? new U(u.code, u.message, { cause: u }) : u;
  }
  const r = s.bodies.filter((u) => !u.copyOf).map((u) => u.name);
  let i;
  try {
    i = e.importStepBodies(s.step, { maxBodies: Nr });
  } catch (u) {
    throw ZM(u, r);
  }
  if (i.bodies.length !== r.length)
    throw new U("kernel-failure", T`The exact kernel built ${i.bodies.length} solids from the IGES file's ${r.length}, so nothing was imported.`);
  const a = s.bodies.length;
  let c = 0;
  const l = s.bodies.map((u, f) => {
    if (o?.({ phase: "body", done: f, total: a }), u.copyOf) {
      const { source: p, affine: b } = u.copyOf, g = b.m;
      return { name: u.name, occurrence: null, color: u.color, copyOf: { source: p, transform: { position: [b.t[0], b.t[1], b.t[2]], rotation: ta([g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8]]), scale: [1, 1, 1] } } };
    }
    const { solid: h } = i.bodies[c++], d = e.volume(h), m = e.area(h);
    if (!(d > 0) || !(m > 0))
      throw new U("kernel-failure", T`The IGES file's solid ${u.name} reads inside out (volume ${d}, area ${m}), so nothing was imported.`);
    return { name: u.name, occurrence: null, color: u.color, body: Qt(e, h, u.name) };
  });
  return o?.({ phase: "body", done: a, total: a }), { bodies: l, notes: i.notes, report: [...s.report] };
}
const wu = 1e-6, vu = 1e-4, JM = 1e-7, QM = 1e-6;
function hn(e, t, n) {
  const o = e.volume(t), s = e.volume(n), r = e.bbox(t), i = e.bbox(n), a = Math.abs(o - s) / Math.max(Math.abs(s), 1e-12);
  let c = 0;
  for (let h = 0; h < 3; h++)
    c = Math.max(c, Math.abs(r.min[h] - i.min[h]), Math.abs(r.max[h] - i.max[h]));
  const l = Math.max(...[0, 1, 2].map((h) => i.max[h] - i.min[h]));
  if (a > wu * 100 || c > vu * 100 + l * 1e-3)
    return { volume: a, box: c, mismatch: NaN, same: !1 };
  const u = (h, d) => {
    try {
      const m = e.subtract(h, d);
      return e.solidCount(m) ? e.volume(m) : 0;
    } catch (m) {
      if (m instanceof U && /empty|nothing|no solid/i.test(m.message))
        return 0;
      throw m;
    }
  }, f = u(t, n) + u(n, t);
  return { volume: a, box: c, mismatch: f, same: a <= wu && c <= vu + l * JM && f <= QM * Math.max(s, 1e-9) };
}
function Fe(e) {
  const t = e instanceof Error ? e.message : String(e);
  return /\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed|cancel/i.test(t) || typeof WebAssembly < "u" && e instanceof WebAssembly.RuntimeError ? !0 : e instanceof U ? e.code !== "unsupported" && e.code !== "invalid-input" && e.code !== "kernel-failure" : !(e instanceof Error);
}
const xu = 1e-5, $u = 1e-4, Eu = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12);
function hm(e, t, n) {
  try {
    return e.scope(() => Tr(e, t, n)), t;
  } catch (o) {
    if (!(o instanceof U && o.code === "kernel-failure" && !Fe(o)))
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
      if (!(r > 0) || Eu(r, c.volume) > xu || Eu(i, c.area) > xu || [0, 1, 2].some((u) => Math.abs(a.min[u] - c.min[u]) > $u || Math.abs(a.max[u] - c.max[u]) > $u))
        return null;
      const l = { ...t, measures: { volume: r, area: i, min: [a.min[0], a.min[1], a.min[2]], max: [a.max[0], a.max[1], a.max[2]] } };
      return Tr(e, l, n), l;
    });
  } catch (o) {
    if (o instanceof U && !Fe(o))
      return null;
    throw o;
  }
}
const ew = "#ccccd0", tw = (e) => {
  const [t, n, o, s] = e;
  return [1 - 2 * (n * n + o * o), 2 * (t * n - o * s), 2 * (t * o + n * s), 2 * (t * n + o * s), 1 - 2 * (t * t + o * o), 2 * (n * o - t * s), 2 * (t * o - n * s), 2 * (n * o + t * s), 1 - 2 * (t * t + n * n)];
}, rs = (e) => ({ position: [...e.position], rotation: ta(tw(e.rotation)), scale: [1, 1, 1] }), lt = (e) => String(Number(e.toPrecision(6)) + 0), Su = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "FreeCAD body";
function nw(e, t) {
  if (typeof e.importBrepBodies != "function")
    throw new U("unsupported", T("This exact kernel cannot read FreeCAD shapes (.brep); it needs @crispcad/exact-kernel 0.1.16 or later."));
  return t.byteLength ? e.importBrepBodies(t, { maxBodies: Nr }) : { bodies: [], sheets: 0, notes: [] };
}
const ut = (e, ...t) => ({ constant: e, terms: t.filter(([n]) => n !== 0).map(([n, o]) => ({ factor: n, scalar: o })) }), jn = (e) => e.constant + e.terms.reduce((t, { factor: n, scalar: o }) => t + n * o.value, 0), ow = (e) => e.terms.some((t) => t.scalar.expression !== void 0);
function Va(e) {
  if (!ow(e))
    return;
  const t = e.terms.map(({ factor: n, scalar: o }) => {
    const s = o.expression ?? `${lt(o.value)} mm`, r = /^[A-Za-z_][A-Za-z0-9_]*$/.test(s) ? s : `(${s})`;
    return n === 1 ? r : `${lt(n)} * ${r}`;
  });
  return Math.abs(e.constant) > 1e-12 && t.push(`${lt(e.constant)} mm`), t.join(" + ").replace(/\+ -/g, "- ");
}
const sw = (e, t) => ({ constant: e.constant - t.constant, terms: [...e.terms, ...t.terms.map((n) => ({ factor: -n.factor, scalar: n.scalar }))] });
function rw(e, t) {
  const n = e.length, o = e.length2, s = e.kind === "pocket", r = [], i = (p, b, g) => {
    jn(b) - jn(p) > 1e-9 && !r.some((M) => Math.abs(jn(M.from) - jn(p)) < 1e-9 && Math.abs(jn(M.to) - jn(b)) < 1e-9) && r.push({ from: p, to: b, label: g });
  }, a = (s ? -1 : 1) * (e.reversed ? -1 : 1), c = e.type.toLowerCase(), l = c === "1" && s || /through/.test(c), u = c === "4" || /two/.test(c);
  if (l)
    return e.midplane && i(ut(-t), ut(t), T("through all, both ways")), i(a > 0 ? ut(0) : ut(-t), a > 0 ? ut(t) : ut(0), T("through all")), i(ut(-t), ut(t), T("through all, both ways")), r;
  if (!(c === "0" || c === "length" || u))
    return r;
  const f = (p) => p > 0 ? { from: ut(0), to: ut(0, [1, n]) } : { from: ut(0, [-1, n]), to: ut(0) }, h = { from: ut(0, [-0.5, n]), to: ut(0, [0.5, n]) };
  u && i(a > 0 ? ut(0, [-1, o]) : ut(0, [-1, n]), a > 0 ? ut(0, [1, n]) : ut(0, [1, o]), T("two lengths")), e.midplane && i(h.from, h.to, T("symmetric"));
  const d = f(a);
  i(d.from, d.to, T("one way")), i(h.from, h.to, T("symmetric"));
  const m = f(-a);
  return i(m.from, m.to, T("the other way")), r.slice(0, 4);
}
function iw(e) {
  const t = (n) => n.kind === "circle" ? { kind: "circle", id: ye(), center: [n.center[0], n.center[1]], radius: n.radius, segments: 64 } : { kind: "outline", id: ye(), points: n.points.map((o) => [o[0], o[1]]), bulges: [...n.bulges] };
  return e.length === 1 ? t(e[0]) : { kind: "region", id: ye(), loops: e.map(t) };
}
function aw(e, t, n) {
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
function dm(e, t, n, o, s = {}) {
  const r = e;
  let i;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    i = Op(t, s.limits ?? Fp);
  } catch (S) {
    throw S instanceof Rp ? new U("invalid-input", S.message, { cause: S }) : S;
  }
  const a = b1(i), c = Qc(t), l = { format: "brickwright-cad", version: el, units: "mm", id: ye(), title: n.replace(/\.fcstd$/i, ""), nodes: {}, roots: [] }, u = [], f = [], h = [], d = [...a.leftOut], m = [], p = /* @__PURE__ */ new Map(), b = [], g = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), y = (S) => {
    if (!S)
      return T("the file holds no shape for it");
    const I = M.get(S);
    if (I)
      return I;
    const P = i.file(S);
    if (!P)
      return T`the file lacks its shape ${S}`;
    try {
      const C = nw(r, P);
      return M.set(S, C), C;
    } catch (C) {
      if (Fe(C) || !(C instanceof U))
        throw C;
      return C.message.replace(/^The \.brep file/, T("its stored shape"));
    }
  };
  a.parameters.length && (l.parametric = { version: 1, parameters: Object.fromEntries(a.parameters.map((S) => [S.name, { expression: S.unit === "scalar" ? lt(S.value) : `${lt(S.value)} ${S.unit}`, unit: S.unit }])), bindings: [] });
  const w = a.bodies.length;
  a.bodies.forEach((S, I) => {
    s.progress?.({ phase: "body", done: I, total: w });
    const P = Su(S.name), C = S.color ?? ew, _ = rs(Pn(S.placement, S.bodyPlacement));
    let k = [], N = mn;
    const O = S.steps?.length ? fw(r, S, P, C, o, y, (F) => i.file(F), f, l) : void 0;
    if (O?.current) {
      Object.assign(l.nodes, O.nodes), l.sketches = { ...l.sketches ?? {}, ...O.sketches }, O.bindings.length && (l.parametric ?? (l.parametric = { version: 1, parameters: {}, bindings: [] }), l.parametric.bindings.push(...O.bindings)), h.push(...O.features);
      const F = l.nodes[O.current];
      l.nodes[O.current] = { ...F, name: P, color: C, transform: _ }, k = [O.current], O.unbound.length && u.push(T`${P}: these FreeCAD expressions could not be written as CrispCAD parameters and were imported as their values: ${[...new Set(O.unbound)].slice(0, 6).join("; ")}.`);
      for (const D of O.fixedAttachments ?? [])
        u.push(T`${P} › ${D.feature}: its sketch is attached to ${D.attachedTo} and stays where FreeCAD placed it.`);
    } else {
      const F = y(S.shape);
      if (typeof F == "string") {
        d.push({ label: S.name, type: S.object.type, reason: F });
        return;
      }
      if (!F.bodies.length) {
        d.push({ label: S.name, type: S.object.type, reason: F.sheets ? T("its shape is an open surface, not a closed solid") : T("its shape holds no solid") });
        return;
      }
      if (S.primitive && F.bodies.length === 1) {
        const z = lw(e, S, P, C, F.bodies[0].solid, o, l, f);
        if (z) {
          Object.assign(l.nodes, z.nodes), k.push(z.root.id);
          const R = S.primitive;
          N = R.kind === "box" ? { position: [R.size[0] / 2, R.size[1] / 2, R.size[2] / 2], rotation: [0, 0, 0, 1] } : R.kind === "cylinder" ? { position: [0, 0, R.height / 2], rotation: [0, 0, 0, 1] } : mn;
        }
      }
      const D = rs(S.placement);
      if (!k.length)
        try {
          N = l1(S.ownPlacement), F.bodies.forEach(({ solid: z }, R) => {
            const L = F.bodies.length > 1 ? `${P} ${R + 1}` : P, B = ye(), j = Qt(e, z, L), X = hm(e, j, L);
            if (!X) {
              l.nodes[B] = { id: B, name: L, color: C, transform: { ...D }, kind: "mesh", positions: [...j.display.positions], indices: [...j.display.indices] }, b.push(L), k.push(B);
              return;
            }
            l.nodes[B] = { id: B, name: L, color: C, transform: { ...D }, kind: "exact-body", bodyVersion: 1, ...X, origin: { file: n.split(/[\\/]/).pop().slice(-255), sha256: c, bytes: t.byteLength, body: I + 1, bodies: Math.max(w, I + 1) } }, k.push(B);
          });
        } catch (z) {
          if (z instanceof U && (z.code === "unsupported" || z.code === "invalid-input")) {
            d.push({ label: S.name, type: S.object.type, reason: z.message });
            for (const R of k)
              delete l.nodes[R];
            return;
          }
          throw z;
        }
      F.sheets && u.push(T`${P}: ${F.sheets} open surfaces of its shape are not imported (only closed solids are).`);
    }
    if (S.faceColors && S.faceColorCount && S.faceColorCount > 1) {
      const F = k.length === 1 && cw(e, S, C, y(S.shape), l, k[0], o);
      u.push(F ? T`${P}: kept the FreeCAD colours of single faces (${F}).` : T`${P}: has ${S.faceColorCount} face colours that could not be matched to its faces; it has one colour (the first is used).`);
    }
    if (k.length === 1 && g.set(S.object.name, { rootId: k[0], color: C, ownPlacement: S.ownPlacement, localBase: N }), l.roots.push(...k), S.hidden && m.push(...k), S.groups.length) {
      const F = S.groups.join("\0");
      p.set(F, [...p.get(F) ?? [], ...k]);
    }
  });
  let v = 0;
  for (const S of a.links) {
    const I = g.get(S.target);
    if (!I) {
      d.push({ label: S.name, type: S.object.type, reason: T("its linked object was not imported as a body") });
      continue;
    }
    if (v >= Ll) {
      d.push({ label: S.name, type: S.object.type, reason: T`At most ${Ll} linked instances` });
      continue;
    }
    const P = ye(), C = S.linkTransform ? Pn(S.placement, Pn(S.linkPlacement, I.ownPlacement)) : Pn(S.placement, S.linkPlacement);
    if (l.nodes[P] = { id: P, name: Su(S.name), color: S.color ?? I.color, transform: rs(Pn(C, I.localBase)), kind: "instance", instanceVersion: 1, source: I.rootId }, l.roots.push(P), v++, S.hidden && m.push(P), S.groups.length) {
      const _ = S.groups.join("\0");
      p.set(_, [...p.get(_) ?? [], P]);
    }
  }
  if (s.progress?.({ phase: "body", done: w, total: w }), !l.roots.length)
    throw new U("unsupported", a.leftOut.length || d.length ? T`The FreeCAD file holds nothing CrispCAD can import as a solid: ${d.slice(0, 4).map((S) => `${S.label} (${S.reason})`).join("; ")}.` : T("The FreeCAD file holds no solid."));
  if (p.size || m.length) {
    const S = [], I = /* @__PURE__ */ new Map();
    for (const [P, C] of p) {
      const _ = P.split("\0");
      let k;
      _.forEach((N, O) => {
        const F = _.slice(0, O + 1).join("\0");
        let D = I.get(F);
        D || (D = ye(), I.set(F, D), S.push({ id: D, name: N.slice(0, 160) || T("FreeCAD part"), members: [], ...k ? { parent: k } : {} })), k = D;
      }), S.find((N) => N.id === k).members.push(...C);
    }
    l.assembly = { version: 1, ...S.length ? { groups: S } : {}, ...m.length ? { suppressed: m } : {} };
  }
  const $ = f.filter((S) => S.outcome === "replayed").length, E = f.filter((S) => S.outcome === "tool" || S.outcome === "change").length, x = f.length - $ - E;
  u.unshift(T`Read ${n} (FreeCAD ${i.programVersion || "?"}): ${l.roots.length} bodies, ${a.parameters.length} parameters.`), f.length && u.push(T`PartDesign steps: ${$} replayed as CrispCAD features and matching FreeCAD's stored shapes, ${E} added as FreeCAD's shapes for the step, ${x} taken from the stored shapes or not kept.`);
  for (const S of f) {
    const I = S.difference ? T` (volume ${S.difference.volume.toExponential(1)}, box ${lt(S.difference.box)} mm, difference ${Number.isNaN(S.difference.mismatch) ? "–" : lt(S.difference.mismatch)} mm³)` : "";
    u.push(S.outcome === "replayed" ? S.reason ? T`  ${S.body} › ${S.feature}: replayed (${S.reason})${I}.` : T`  ${S.body} › ${S.feature}: replayed${I}.` : S.outcome === "tool" ? T`  ${S.body} › ${S.feature}: FreeCAD's tool shape for this step, as an exact body, joined or cut by a CrispCAD Boolean (${S.reason ?? ""})${I}.` : S.outcome === "change" ? T`  ${S.body} › ${S.feature}: the change FreeCAD made in this step, as exact bodies joined or cut by CrispCAD Booleans (${S.reason ?? ""})${I}.` : S.outcome === "superseded" ? T`  ${S.body} › ${S.feature}: replayed, but not kept: a later step uses FreeCAD's whole shape.` : T`  ${S.body} › ${S.feature}: stored shape used: ${S.reason ?? ""}${I}.`);
  }
  for (const S of a.parameters)
    u.push(T`Parameter ${S.name} = ${lt(S.value)}${S.unit === "scalar" ? "" : " " + S.unit} (from ${S.source}).`);
  for (const S of a.notes)
    u.push(S);
  const A = /* @__PURE__ */ new Map();
  for (const S of d)
    A.set(S.reason, [...A.get(S.reason) ?? [], S.label]);
  for (const [S, I] of A)
    u.push(I.length <= 4 ? T`Not imported: ${I.join(", ")} (${S}).` : T`Not imported: ${I.length} objects (${S}): ${I.slice(0, 6).join(", ")} …`);
  return a.construction && u.push(T`${a.construction} construction objects, sketches and features inside bodies are part of the bodies above, not bodies of their own.`), b.length && u.push(T`Imported as meshes, not exact bodies (their exact shape does not read back the same once stored, so exact work on them would not be exact): ${b.slice(0, 8).join(", ")}${b.length > 8 ? " …" : ""}.`), i.hasGui || u.push(T("The file was saved without its view settings (GuiDocument.xml), so it has no colours.")), { fragment: l, report: u, steps: f, bodies: l.roots.length, features: h };
}
function cw(e, t, n, o, s, r, i) {
  if (typeof o == "string" || o.bodies.length !== 1)
    return;
  const { solid: a } = o.bodies[0], { faces: c } = e.topology(a), l = s.nodes[r];
  if (c.length !== t.faceColors.length || l.kind === "mesh")
    return;
  const { looks: u } = vl(c, t.faceColors, n);
  let f = [];
  if (l.kind === "exact-body")
    f = u.map(([h, d]) => ({ face: nr(r, h), color: d }));
  else
    try {
      const h = [];
      for (const [m, p] of u)
        h[m] = p;
      f = [...Ld(e, i.lower(Jp(s, r), r, !0), a, h, (m) => oa(t.placement.rotation, m).map((b, g) => b + t.placement.position[g])) ?? []].filter(([m]) => co(m)).slice(0, tr).map(([m, p]) => ({ face: m, color: p }));
    } catch (h) {
      if (Fe(h))
        throw h;
      return;
    }
  if (f.length)
    return s.nodes[r] = { ...l, looks: f }, f.length;
}
function lw(e, t, n, o, s, r, i, a) {
  const c = t.primitive, l = {}, u = (p, b) => {
    const g = ye();
    if (p.kind === "boolean") {
      const w = p.operands.map((v, $) => u(v, p.labels[$]).id);
      return l[g] = { id: g, name: b, color: o, transform: rs(p.placement), kind: "boolean", operation: p.operation, inputs: w };
    }
    const M = p.kind === "box" ? [p.size[0] / 2, p.size[1] / 2, p.size[2] / 2] : p.kind === "cylinder" ? [0, 0, p.height / 2] : [0, 0, 0], y = p.kind === "box" ? { kind: "box", size: [...p.size] } : p.kind === "cylinder" ? { kind: "cylinder", radius: p.radius, height: p.height, segments: 64 } : { kind: "sphere", radius: p.radius, segments: 64 };
    return l[g] = { id: g, name: b, color: o, transform: rs(Pn(p.placement, { position: M, rotation: [0, 0, 0, 1] })), ...y };
  }, f = u(c, n), h = (p) => [...p.unbound, ...p.kind === "boolean" ? p.operands.flatMap(h) : []], d = (p, b, g) => a.push({ body: n, feature: t.object.label, type: t.object.type, outcome: p, ...b ? { reason: b } : {}, ...g ? { difference: g } : {} }), m = c.kind === "boolean" ? T("Boolean") : c.kind;
  try {
    const p = r.lower({ ...i, nodes: l, roots: [f.id], sketches: {} }, f.id, !1), b = hn(e, p, s), g = { volume: b.volume, box: b.box, mismatch: b.mismatch };
    if (!b.same) {
      d("stored", T`the ${m} differs from the stored shape`, g);
      return;
    }
    const M = h(c);
    d("replayed", M.length ? T`expressions kept as values: ${M.join("; ")}` : void 0, g);
    const y = { ...f, transform: rs(Pn(t.placement, c.kind === "boolean" ? c.placement : Pn(c.placement, { position: c.kind === "box" ? [c.size[0] / 2, c.size[1] / 2, c.size[2] / 2] : c.kind === "cylinder" ? [0, 0, c.height / 2] : [0, 0, 0], rotation: [0, 0, 0, 1] }))) };
    return { root: y, nodes: { ...l, [f.id]: y } };
  } catch (p) {
    if (Fe(p))
      throw p;
    d("stored", T`the kernel could not build the ${m}: ${Wi(p)}`);
    return;
  }
}
function fw(e, t, n, o, s, r, i, a, c) {
  const l = t.steps, u = [], f = { nodes: {}, sketches: {}, bindings: [], features: [], unbound: [] }, h = () => ({ ...c, nodes: { ...f.nodes }, sketches: { ...f.sketches }, roots: f.current ? [f.current] : [], ...c.parametric ? { parametric: { ...c.parametric, bindings: [...c.parametric.bindings, ...f.bindings] } } : {} }), d = (w) => {
    const v = r(w);
    return typeof v == "string" ? v : v.bodies.length !== 1 ? v.bodies.length ? T`its stored shape holds ${v.bodies.length} solids` : T("its stored shape holds no solid") : v.bodies[0].solid;
  }, m = (w, v, $) => {
    const E = d(w.shape);
    if (u.push({ body: n, feature: w.object.label, type: w.object.type, outcome: "stored", reason: v, ...$ ? { difference: $ } : {} }), typeof E == "string")
      return !1;
    const x = ye(), A = Qt(e, E, w.object.label), S = hm(e, A, w.object.label);
    return S ? (f.nodes = {}, f.sketches = {}, f.bindings = [], f.features = [], f.ends = [], f.fixedAttachments = [], f.nodes[x] = { id: x, name: `${w.object.label}`, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...S }, f.current = x, !0) : (u[u.length - 1] = { ...u[u.length - 1], reason: T`${v}; its stored shape does not read back exactly, so the body is FreeCAD's result` }, !1);
  }, p = (w, v, $, E) => {
    if (!f.current && v.operation === "subtract")
      return { ok: !1, reason: E };
    const x = d(v.shape);
    if (typeof x == "string")
      return { ok: !1, reason: E };
    const A = ye(), S = { ...f.nodes };
    S[A] = { id: A, name: T`${w.object.label} (FreeCAD shape)`, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, x, w.object.label) };
    let I = A;
    if (f.current) {
      const C = ye();
      S[C] = { id: C, name: w.object.label, color: o, transform: Qe(), kind: "boolean", operation: v.operation, inputs: [f.current, A] }, I = C;
    }
    const P = { nodes: f.nodes, current: f.current };
    try {
      Object.assign(f, { nodes: S, current: I });
      let C;
      try {
        C = s.lower(h(), I, !1);
      } finally {
        Object.assign(f, P);
      }
      const _ = hn(e, C, $), k = { volume: _.volume, box: _.box, mismatch: _.mismatch };
      return _.same ? { ok: !0, state: { ...f, nodes: S, current: I }, difference: k, reason: E } : { ok: !1, reason: E, difference: k };
    } catch (C) {
      if (Fe(C))
        throw C;
      return { ok: !1, reason: E };
    }
  }, b = (w, v, $) => {
    if (!f.current)
      return { ok: !1, reason: $ };
    let E;
    try {
      E = s.lower(h(), f.current, !1);
    } catch (k) {
      if (Fe(k))
        throw k;
      return { ok: !1, reason: $ };
    }
    const x = (k) => {
      const N = e.volume(v);
      return e.solidCount(k) ? e.components(k).filter((O) => e.volume(O) > 1e-9 * Math.max(N, 1)) : [];
    };
    let A, S;
    try {
      A = x(e.subtract(v, E)), S = x(e.subtract(E, v));
    } catch (k) {
      if (Fe(k))
        throw k;
      return { ok: !1, reason: $ };
    }
    if (!A.length && !S.length || A.length + S.length > 64)
      return { ok: !1, reason: $ };
    const I = { ...f.nodes }, P = (k, N) => {
      const O = ye();
      return I[O] = { id: O, name: N, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, k, N) }, O;
    };
    let C = f.current;
    try {
      if (S.length) {
        const k = S.map((O, F) => P(O, T`${w.object.label}: removed ${F + 1}`)), N = ye();
        I[N] = { id: N, name: w.object.label, color: o, transform: Qe(), kind: "boolean", operation: "subtract", inputs: [C, ...k] }, C = N;
      }
      if (A.length) {
        const k = A.map((O, F) => P(O, T`${w.object.label}: added ${F + 1}`)), N = ye();
        I[N] = { id: N, name: w.object.label, color: o, transform: Qe(), kind: "boolean", operation: "union", inputs: [C, ...k] }, C = N;
      }
    } catch (k) {
      if (k instanceof U && !Fe(k))
        return { ok: !1, reason: $ };
      throw k;
    }
    const _ = { nodes: f.nodes, current: f.current };
    try {
      Object.assign(f, { nodes: I, current: C });
      let k;
      try {
        k = s.lower(h(), C, !1);
      } finally {
        Object.assign(f, _);
      }
      const N = hn(e, k, v), O = { volume: N.volume, box: N.box, mismatch: N.mismatch };
      return N.same ? { ok: !0, state: { ...f, nodes: I, current: C }, difference: O, reason: $ } : { ok: !1, reason: $, difference: O };
    } catch (k) {
      if (Fe(k))
        throw k;
      return { ok: !1, reason: $ };
    }
  };
  let g = !0;
  for (const w of l) {
    const v = d(w.shape);
    if (typeof v == "string") {
      u.push({ body: n, feature: w.object.label, type: w.object.type, outcome: "stored", reason: v }), g = !1;
      break;
    }
    let $;
    w.kind === "other" ? $ = { ok: !1, reason: T`CrispCAD does not replay ${w.object.type.replace(/^PartDesign::/, "")} features yet` } : "problem" in w && w.problem ? $ = { ok: !1, reason: w.problem } : $ = w.kind === "fillet" || w.kind === "chamfer" ? hw(e, w, f, h, s, v, o, i) : uw(e, w, f, h, s, v, o);
    let E = "replayed";
    const x = "tool" in w ? w.tool : void 0;
    if (!$.ok && x) {
      const A = p(w, x, v, $.reason);
      A.ok && ($ = A, E = "tool");
    }
    if (!$.ok && f.current) {
      const A = b(w, v, $.reason);
      A.ok && ($ = A, E = "change");
    }
    if ($.ok)
      Object.assign(f, $.state), u.push({ body: n, feature: w.object.label, type: w.object.type, outcome: E, difference: $.difference, ...E !== "replayed" && $.reason ? { reason: $.reason } : {} });
    else if (!m(w, $.reason, $.difference)) {
      g = !1;
      break;
    }
  }
  const M = g ? u.map((w) => w.outcome).lastIndexOf("stored") : u.length, y = u.map((w, v) => v < M && w.outcome !== "stored" ? { ...w, outcome: "superseded" } : w);
  return a.push(...y), g && y.some((w) => w.outcome === "replayed" || w.outcome === "tool" || w.outcome === "change") ? f : void 0;
}
const Wi = (e) => e instanceof Error ? e.message : String(e);
function uw(e, t, n, o, s, r, i) {
  if ("problem" in t.loops)
    return { ok: !1, reason: t.loops.problem };
  if (t.kind === "pocket" && !n.current)
    return { ok: !1, reason: T("a pocket without a body before it") };
  const a = e.bbox(r), c = 2 * Math.hypot(a.max[0] - a.min[0], a.max[1] - a.min[1], a.max[2] - a.min[2]) + 10, l = rw(t, c);
  if (!l.length)
    return { ok: !1, reason: T`CrispCAD does not replay a ${t.kind} of type ${t.type} (up to a face or shape)` };
  const u = oa(t.plane.rotation, [0, 0, 1]), f = [t.length, t.length2, ...t.planeOffset ? [t.planeOffset] : []].filter((y) => y.unbound).map((y) => y.unbound), h = (y, w) => y[0] * w[0] + y[1] * w[1] + y[2] * w[2], d = h(u, t.plane.position), m = t.planeOffset?.value ?? 0, p = t.attachedTo ? (n.ends ?? []).find((y) => y.feature === t.attachedTo && Math.abs(Math.abs(h(y.normal, u)) - 1) < 1e-9 && Math.abs(h(y.normal, t.plane.position) - (y.value + (h(y.normal, u) > 0 ? m : -m))) < 1e-6 * Math.max(1, Math.abs(y.value), Math.abs(m))) : void 0, b = t.planeOffset?.expression, g = [...n.fixedAttachments ?? [], ...!p && !b && t.attachedLabel ? [{ feature: t.object.label, attachedTo: t.attachedLabel }] : []];
  let M;
  for (const y of l) {
    const w = jn(y.from), v = jn(y.to) - w, $ = t.plane.position.map((z, R) => z + u[R] * w), E = { ...rs(t.plane), position: $ }, x = Va(sw(y.to, y.from)), A = Va(y.from), S = i1(t.loops.loops), I = {}, P = { ...n.nodes }, C = [], _ = [];
    S.forEach((z, R) => {
      const L = ye(), B = ye();
      I[L] = { version: 1, id: L, name: (t.sketch?.label ?? T("Sketch")) + (S.length > 1 ? ` ${R + 1}` : ""), plane: "XY", profile: iw(z) }, P[B] = { id: B, name: t.object.label + (S.length > 1 ? ` ${R + 1}` : ""), color: i, transform: { ...E, position: [...$] }, kind: "extrusion", featureVersion: 1, sketchId: L, distance: x ?? v, symmetric: !1 }, (A || p || b) && ["positionX", "positionY", "positionZ"].forEach((j, X) => {
        const H = [`${lt(t.plane.position[X])} mm`];
        A && Math.abs(u[X]) > 1e-12 ? H.push(`${lt(u[X])} * (${A})`) : Math.abs(u[X] * w) > 1e-12 && H.push(`${lt(u[X] * w)} mm`), p && Math.abs(p.normal[X]) > 1e-12 && H.push(`${lt(p.normal[X])} * ((${p.expression}) - ${lt(p.value)} mm)`), b && Math.abs(u[X]) > 1e-12 && H.push(`${lt(u[X])} * ((${b}) - ${lt(m)} mm)`), H.length > 1 && C.push({ nodeId: B, property: j, expression: H.join(" + ") });
      }), _.push(B);
    });
    let k = _[0];
    if (n.current || _.length > 1) {
      const z = ye();
      P[z] = { id: z, name: t.object.label, color: i, transform: Qe(), kind: "boolean", operation: t.kind === "pad" || !n.current ? "union" : "subtract", inputs: n.current ? [n.current, ..._] : _ }, k = z;
    }
    const N = p ? `(${p.expression})${h(p.normal, u) < 0 ? " * -1" : ""}` : void 0, O = N && b ? `(${N}) + (${b})` : N ?? (b ? `${lt(d - m)} mm + (${b})` : void 0), F = [...n.ends ?? []];
    for (const z of [y.from, y.to]) {
      const R = Va(z);
      !R && !O || F.push({ feature: t.object.name, normal: u, value: d + jn(z), expression: `${O ?? `${lt(d)} mm`} + ${R ?? `${lt(jn(z))} mm`}` });
    }
    const D = { ...n, nodes: P, sketches: { ...n.sketches, ...I }, bindings: [...n.bindings, ...C], current: k, unbound: [...n.unbound, ...f], ends: F, fixedAttachments: g };
    try {
      const z = { nodes: n.nodes, sketches: n.sketches, bindings: n.bindings, current: n.current };
      Object.assign(n, { nodes: D.nodes, sketches: D.sketches, bindings: D.bindings, current: D.current });
      let R;
      try {
        R = s.lower(o(), k, !1);
      } finally {
        Object.assign(n, z);
      }
      const L = hn(e, R, r), B = { volume: L.volume, box: L.box, mismatch: L.mismatch };
      if (L.same)
        return { ok: !0, state: D, difference: B };
      M = { ok: !1, reason: T`the replayed ${t.kind} differs from the stored shape (tried: ${l.map((j) => j.label).join(", ")})`, difference: M && !M.ok && M.difference && M.difference.volume < B.volume ? M.difference : B };
    } catch (z) {
      if (Fe(z))
        throw z;
      M = { ok: !1, reason: T`the kernel could not build the replayed ${t.kind}: ${Wi(z)}` };
    }
  }
  return M;
}
function hw(e, t, n, o, s, r, i, a) {
  if (!n.current)
    return { ok: !1, reason: T`a ${t.kind} without a body before it` };
  if (t.kind === "chamfer" && t.chamferType !== void 0 && !/^(0|Equal distance)$/i.test(t.chamferType))
    return { ok: !1, reason: T`CrispCAD replays chamfers of equal distances only (this one: ${t.chamferType})` };
  if (!(t.size.value > 0))
    return { ok: !1, reason: T`its size is ${lt(t.size.value)} mm` };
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
      p = Dp(m);
    } catch (v) {
      if (v instanceof zp)
        return { ok: !1, reason: v.message };
      throw v;
    }
    let b, g;
    try {
      b = s.lower(o(), n.current, !0), g = e.topology(b);
    } catch (v) {
      if (Fe(v))
        throw v;
      return { ok: !1, reason: T`the kernel could not build the body before it: ${Wi(v)}` };
    }
    const M = e.bbox(b), y = Math.max(1, ...[0, 1, 2].map((v) => Math.max(Math.abs(M.min[v]), Math.abs(M.max[v])))), w = [];
    for (const v of t.edges) {
      const $ = /^Edge(\d+)$/.exec(v);
      if (!$)
        return { ok: !1, reason: T`it names ${v}, not an edge` };
      const E = p.edges[Number($[1]) - 1];
      if (!E)
        return { ok: !1, reason: T`${v} does not exist on the stored shape of the feature before it` };
      const x = aw(g, E, y);
      if (typeof x == "string")
        return { ok: !1, reason: x };
      const A = na(g, x);
      if (!A.reference)
        return { ok: !1, reason: A.reason === "seam" ? T`${v} is a seam` : T`${v} lies on a face without a stable name (a rounding made before it)` };
      w.push(A.reference);
    }
    l = { references: w };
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
    const p = hn(e, m, r), b = { volume: p.volume, box: p.box, mismatch: p.mismatch };
    return p.same ? { ok: !0, state: h, difference: b } : { ok: !1, reason: T`the replayed ${t.kind} differs from the stored shape`, difference: b };
  } catch (m) {
    if (Fe(m))
      throw m;
    return { ok: !1, reason: T`the kernel could not build the replayed ${t.kind}: ${Wi(m)}` };
  }
}
const Uc = 1500, dw = 6e4, Xa = 48, ot = 0.2, mw = "#ccccd0", we = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], pe = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Jt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], ze = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Tt = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Le = (e) => Math.hypot(e[0], e[1], e[2]), _t = (e) => {
  const t = Le(e);
  return [e[0] / t, e[1] / t, e[2] / t];
}, he = (e) => String(Number(e.toPrecision(6)) + 0), Bs = (e) => `${he(e)} mm`, Au = (e) => Math.abs(e) < 1e-12 ? "0" : e.toExponential(1), Tu = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function mm(e) {
  const t = _t(e);
  for (const n of t)
    if (Math.abs(n) > 1e-9)
      return n < 0 ? ze(t, -1) : t;
  return t;
}
const cn = (e, t, n = 1e-6) => Le(Tt(e, t)) <= n;
function hs(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return _t(Tt(e, t));
}
function kl(e, t, n, o) {
  const s = [t[0], n[0], o[0], t[1], n[1], o[1], t[2], n[2], o[2]];
  return { position: [...e], rotation: ta(s), scale: [1, 1, 1] };
}
function io(e, t, n, o, s, r) {
  const i = [[o[0], s[0], r[0]], [o[1], s[1], r[1]], [o[2], s[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.acos(Math.max(-1, Math.min(1, (a - 1) / 2)));
  let l = t;
  if (c > 1e-12) {
    let u = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]];
    if (Le(u) < 1e-9) {
      const f = [[i[0][0] + 1, i[0][1], i[0][2]], [i[1][0], i[1][1] + 1, i[1][2]], [i[2][0], i[2][1], i[2][2] + 1]], h = [0, 1, 2].map((d) => [f[0][d], f[1][d], f[2][d]]);
      u = h.reduce((d, m) => Le(m) > Le(d) ? m : d, h[0]);
    }
    l = e.rotate(t, _t(u), c * 180 / Math.PI, [0, 0, 0]);
  }
  return Le(n) > 0 ? e.translate(l, n) : l;
}
function js(e) {
  if (e.curve === "line")
    return e.points.length >= 2;
  if (e.curve !== "bspline" || e.points.length < 2)
    return !1;
  const t = e.points[0], n = e.points[e.points.length - 1], o = pe(n, t), s = Le(o);
  if (s < 1e-12)
    return !1;
  const r = ze(o, 1 / s);
  return e.points.every((i) => Le(On(i, t, r)) <= 1e-7 * Math.max(1, s));
}
function no(e, t) {
  const n = e.topology(t), o = n.faces.map(() => []);
  for (const i of n.edges)
    for (const a of i.faces)
      o[a]?.push(i.index);
  const s = e.bbox(t), r = Math.max(1, ...[0, 1, 2].map((i) => s.max[i] - s.min[i]));
  return { topology: n, faceEdges: o, span: r, tol: 1e-6 * r + 1e-7 };
}
const jc = (e, t) => e.faceEdges[t].flatMap((n) => e.topology.edges[n].points);
function qi(e, t, n, o) {
  let s = 1 / 0, r = -1 / 0;
  for (const i of jc(e, t)) {
    const a = we(pe(i, n), o);
    s = Math.min(s, a), r = Math.max(r, a);
  }
  return [s, r];
}
const On = (e, t, n) => {
  const o = pe(e, t);
  return pe(o, ze(n, we(o, n)));
};
function pm(e) {
  if (!e.axis)
    return !1;
  const t = e.axis.origin, n = _t(e.axis.direction);
  return we(e.normal, On(e.point, t, n)) < 0;
}
function pw(e, t, n) {
  const o = hs(n), s = Tt(n, o), r = e.map((a) => {
    const c = On(a, t, n);
    return Le(c) < 1e-12 ? NaN : Math.atan2(we(c, s), we(c, o));
  }).filter((a) => !Number.isNaN(a)).sort((a, c) => a - c);
  if (r.length < 3)
    return !1;
  let i = r[0] + 2 * Math.PI - r[r.length - 1];
  for (let a = 1; a < r.length; a++)
    i = Math.max(i, r[a] - r[a - 1]);
  return i < 40 * Math.PI / 180;
}
function gw(e, t, n, o) {
  for (const s of e.faceEdges[t]) {
    const r = e.topology.edges[s];
    if (r.curve === "circle" && r.center && r.radius !== void 0 && Math.abs(we(pe(r.center, n.origin), n.dir) - o) <= e.tol * 10)
      return r.radius;
  }
}
function gm(e) {
  const { topology: t, tol: n } = e, o = t.faces, s = [], r = (c) => {
    const l = mm(c.axis.direction), u = c.axis.origin;
    return { dir: l, o: u, found: s.find((f) => cn(f.dir, l, 1e-6) && Le(On(u, f.origin, f.dir)) <= n * 100) };
  }, i = [];
  for (const c of o) {
    if (c.surface !== "cylinder" && c.surface !== "cone" || !c.axis)
      continue;
    if (c.surface === "cone" && Le(On(c.point, c.axis.origin, _t(c.axis.direction))) <= n * 10) {
      i.push(c);
      continue;
    }
    if (!pm(c))
      continue;
    const { dir: l, o: u, found: f } = r(c);
    f ? f.faces.push(c.index) : s.push({ origin: pe(u, ze(l, we(u, l))), dir: l, faces: [c.index] });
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
      let [m, p] = qi(e, h, c.origin, c.dir);
      if (d.surface === "cone" && p - m <= n * 10) {
        const w = m, v = gw(e, h, c, w), $ = Le(On(d.normal, [0, 0, 0], c.dir)), E = Math.abs(we(d.normal, c.dir));
        if (v !== void 0 && E > 1e-9) {
          const x = we(pe(d.point, c.origin), c.dir), A = w + Math.sign(x - w || 1) * v * $ / E;
          m = Math.min(w, A), p = Math.max(w, A);
        }
      }
      const b = (w) => {
        for (const E of e.faceEdges[h]) {
          const x = t.edges[E];
          if (x.curve === "circle" && x.center && x.radius !== void 0 && Math.abs(we(pe(x.center, c.origin), c.dir) - w) <= n * 10)
            return x.radius;
        }
        if (d.surface === "cylinder")
          return d.radius;
        let v = 0, $ = 0;
        for (const E of jc(e, h))
          Math.abs(we(pe(E, c.origin), c.dir) - w) <= n * 10 && (v += Le(On(E, c.origin, c.dir)), $++);
        return $ ? v / $ : 0;
      }, g = d.surface === "cylinder" ? d.radius : b(m), M = d.surface === "cylinder" ? d.radius : b(p), y = l.find((w) => w.kind === d.surface && Math.abs(w.s0 - m) <= n * 10 && Math.abs(w.s1 - p) <= n * 10 && Math.abs(w.r0 - g) <= n * 10 && Math.abs(w.r1 - M) <= n * 10);
      y ? y.faces.push(h) : l.push({ kind: d.surface, faces: [h], s0: m, s1: p, r0: g, r1: M });
    }
    const u = l.filter((h) => pw(h.faces.flatMap((d) => jc(e, d)), c.origin, c.dir));
    u.sort((h, d) => h.s0 - d.s0);
    const f = [];
    for (const h of u) {
      const d = f[f.length - 1];
      d && Math.abs(d[d.length - 1].s1 - h.s0) <= n * 10 ? d.push(h) : f.push([h]);
    }
    for (const h of f) {
      const d = h[0], m = h[h.length - 1], p = (F, D, z) => {
        if (F.kind === "cone" && z <= n * 10)
          return "tip";
        for (const R of F.faces)
          for (const L of e.faceEdges[R]) {
            const B = t.edges[L];
            if (!(B.curve !== "circle" || !B.center || Math.abs(we(pe(B.center, c.origin), c.dir) - D) > n * 10))
              for (const j of B.faces) {
                if (F.faces.includes(j))
                  continue;
                const X = o[j];
                if (X.surface === "plane" && cn(X.normal, c.dir, 1e-6) && e.faceEdges[j].every((H) => {
                  const Z = t.edges[H];
                  return Z.curve === "circle" && Z.center && Le(On(Z.center, c.origin, c.dir)) <= n * 10 && Math.abs(we(pe(Z.center, c.origin), c.dir) - D) <= n * 10;
                }))
                  return "floor";
              }
          }
        return "open";
      }, b = p(d, d.s0, d.r0), g = p(m, m.s1, m.r1);
      if (b !== "open" && g !== "open")
        continue;
      const M = b === "open" && (g !== "open" ? !0 : d.r0 > m.r1 + n * 10), y = M ? c.dir : ze(c.dir, -1), w = M ? d.s0 : m.s1, v = Jt(c.origin, ze(c.dir, w)), E = (M ? h : [...h].reverse()).map((F) => M ? { kind: F.kind, from: F.s0 - w, to: F.s1 - w, r0: F.r0, r1: F.r1 } : { kind: F.kind, from: w - F.s1, to: w - F.s0, r0: F.r1, r1: F.r0 }), x = b === "open" && g === "open", A = m.s1 - d.s0, S = b === "tip" || g === "tip", I = [];
      let P = E;
      const C = (F, D, z) => !!D && F.kind === "cone" && D.kind === "cylinder" && Math.abs((z === "in" ? F.r0 - F.r1 : F.r1 - F.r0) - (F.to - F.from)) <= n * 100 && Math.abs((z === "in" ? F.r1 : F.r0) - D.r0) <= n * 100 && F.to - F.from > n * 100;
      C(P[0], P[1], "in") && (I.push({ at: "mouth", size: P[0].to - P[0].from }), P = P.slice(1));
      const _ = P[P.length - 1];
      x && P.length > 1 && C(_, P[P.length - 2], "out") && (I.push({ at: "end", size: _.to - _.from }), P = P.slice(0, -1));
      let k;
      if (P.length >= 2 && P[0].kind === "cone" && P[1].kind === "cylinder" && P[0].r0 > P[0].r1 + n * 10 && P[0].r1 > n * 10 && Math.abs(P[0].r1 - P[1].r0) <= n * 100 && P[0].to - P[0].from > n * 10) {
        const F = P[0], D = F.to - F.from, z = F.r0 * D / (F.r0 - F.r1);
        (x || z <= A + n * 10) && (k = { radius: F.r0, depth: D, angle: 2 * Math.atan2(F.r0 - F.r1, D) * 180 / Math.PI }, P = P.slice(1));
      }
      let N;
      if (S && P.length >= 2) {
        const F = P[P.length - 1], D = P[P.length - 2];
        if (F.kind === "cone" && D.kind === "cylinder" && F.r1 <= n * 10 && F.r0 > n * 10 && Math.abs(F.r0 - D.r0) <= n * 100 && F.to - F.from > n * 10) {
          const z = F.to - F.from;
          N = { radius: F.r0, depth: z, angle: 2 * Math.atan2(F.r0, z) * 180 / Math.PI, at: F.from }, P = P.slice(0, -1);
        }
      }
      const O = (!S || !!N) && P.length > 0 && P.every((F) => F.kind === "cylinder") && P.every((F, D) => D === 0 || F.r0 < P[D - 1].r0 - n * 10);
      a.push({ faces: h.flatMap((F) => F.faces), mouth: v, dir: y, segments: E, through: x, length: A, tip: S, plain: O, core: P, rims: I, ...k ? { countersink: k } : {}, ...N ? { drillTip: N } : {} });
    }
  }
  return a;
}
function Pl(e, t) {
  const n = hs(t.dir), o = Tt(t.dir, n), s = t.segments.map((r) => {
    const i = r.to - r.from, a = r.kind === "cylinder" ? e.cylinder(r.r0, i) : e.cone(Math.max(r.r0, 0), Math.max(r.r1, 0), i);
    return io(e, a, Jt(t.mouth, ze(t.dir, (r.from + r.to) / 2)), n, o, t.dir);
  });
  return s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function bm(e) {
  return e.core.map((t, n) => ({ radius: t.r0, length: ot + (e.through && n === e.core.length - 1 ? e.length + ot : t.to) }));
}
function ym(e, t) {
  const n = hs(t.dir), o = Tt(t.dir, n), s = bm(t).map((r) => io(e, e.cylinder(r.radius, r.length), Jt(t.mouth, ze(t.dir, r.length / 2 - ot)), n, o, t.dir));
  if (t.countersink) {
    const r = t.countersink.radius / Math.tan(t.countersink.angle * Math.PI / 360);
    s.push(io(e, e.cone(t.countersink.radius, 0, r), Jt(t.mouth, ze(t.dir, r / 2)), n, o, t.dir)), s.push(io(e, e.cylinder(t.countersink.radius, ot), Jt(t.mouth, ze(t.dir, -ot / 2)), n, o, t.dir));
  }
  return t.drillTip && s.push(io(e, e.cone(t.drillTip.radius, 0, t.drillTip.depth), Jt(t.mouth, ze(t.dir, t.drillTip.at + t.drillTip.depth / 2)), n, o, t.dir)), s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function Nl(e, t) {
  const n = hs(t.dir), o = Tt(t.dir, n), s = Pl(e, t), r = t.segments[0].r0, i = io(e, e.cylinder(r, ot), Jt(t.mouth, ze(t.dir, -ot / 2)), n, o, t.dir);
  let a = e.union(s, i);
  if (t.through) {
    const c = t.segments[t.segments.length - 1];
    a = e.union(a, io(e, e.cylinder(c.r1, ot), Jt(t.mouth, ze(t.dir, t.length + ot / 2)), n, o, t.dir));
  }
  return a;
}
const bw = (e) => `${e.through ? "T" : "B"}|${e.tip ? "P" : ""}|${e.segments.map((t) => `${t.kind[1]}${t.r0.toFixed(4)}/${t.r1.toFixed(4)}@${t.from.toFixed(4)}-${t.to.toFixed(4)}`).join(";")}${e.through ? `|${e.length.toFixed(4)}` : ""}`;
function Iu(e, t, n) {
  const { topology: o } = e, s = e.faceEdges[t].map((a) => o.edges[a]).filter((a) => js(a) && cn(_t(pe(a.points[a.points.length - 1], a.points[0])), n, 1e-6)), r = /* @__PURE__ */ new Set();
  for (const a of s)
    for (const c of a.faces)
      c !== t && r.add(c);
  const i = [...r];
  if (i.length === 2 && i.every((a) => o.faces[a].surface === "plane"))
    return [i[0], i[1]];
}
function ku(e, t, n, o, s) {
  const r = Tt(t, o);
  if (Le(r) < 1e-9)
    return;
  const i = we(t, pe(e, s)), a = we(o, pe(n, s)), c = we(t, o), l = 1 - c * c, u = (i - c * a) / l, f = (a - c * i) / l;
  return Jt(s, Jt(ze(t, u), ze(o, f)));
}
function yw(e, t) {
  const n = e.topology.faces[t], o = e.tol * 10;
  if (n.surface === "cylinder" && n.axis && n.radius) {
    const s = _t(n.axis.direction), r = n.axis.origin, i = n.radius, a = Iu(e, t, s);
    if (!a)
      return;
    const [c, l] = a.map((w) => e.topology.faces[w]), u = we(pe(r, c.point), c.normal), f = we(pe(r, l.point), l.normal);
    if (Math.abs(Math.abs(u) - i) > o || Math.abs(Math.abs(f) - i) > o || !cn(Tt(c.normal, l.normal), s, 1e-4) && Le(Tt(c.normal, l.normal)) > 1e-9)
      return;
    const h = ku(c.point, c.normal, l.point, l.normal, r);
    if (!h)
      return;
    const d = pe(r, ze(c.normal, u)), m = pe(r, ze(l.normal, f));
    if (Le(On(h, r, s)) < 1e-9)
      return;
    const p = Jt(r, ze(_t(On(h, r, s)), i)), [b, g] = qi(e, t, r, s), M = (w) => pe(w, ze(s, we(pe(w, r), s))), y = M(h);
    return { kind: "fillet", face: t, size: i, corner: y, dir: s, s0: b, s1: g, convex: !pm(n), points: [y, M(d), M(m)], arcMiddle: M(p) };
  }
  if (n.surface === "plane") {
    const s = e.faceEdges[t].map((x) => e.topology.edges[x]).filter(js);
    if (s.length !== 4)
      return;
    const r = [...s].sort((x, A) => A.length - x.length), i = _t(pe(r[0].points[r[0].points.length - 1], r[0].points[0])), a = Iu(e, t, i);
    if (!a)
      return;
    const [c, l] = a.map((x) => e.topology.faces[x]);
    if (cn(c.normal, n.normal, 1e-6) || cn(l.normal, n.normal, 1e-6))
      return;
    const u = r[0].points[0], f = ku(c.point, c.normal, l.point, l.normal, u);
    if (!f)
      return;
    const h = (x) => {
      const A = s.find((S) => S.faces.includes(x) && cn(_t(pe(S.points[S.points.length - 1], S.points[0])), i, 1e-6));
      return A ? A.points[0] : void 0;
    }, d = h(a[0]), m = h(a[1]);
    if (!d || !m)
      return;
    const p = (x) => pe(x, ze(i, we(pe(x, u), i))), b = p(f), g = p(d), M = p(m), y = Le(pe(g, b)), w = Le(pe(M, b)), v = we(n.normal, pe(b, g)) > 0, [$, E] = qi(e, t, u, i);
    return { kind: "chamfer", face: t, size: Math.min(y, w), ...Math.abs(y - w) > o ? { size2: Math.max(y, w) } : {}, corner: b, dir: i, s0: $, s1: E, convex: v, points: [b, g, M] };
  }
}
function Pu(e, t) {
  const n = t.points[0], o = t.dir, s = we(Tt(pe(t.points[1], n), pe(t.points[2], n)), o), [r, i] = s >= 0 ? [t.points[1], t.points[2]] : [t.points[2], t.points[1]], a = _t(pe(r, n)), c = _t(Tt(o, a)), l = (m) => [we(pe(m, n), a), we(pe(m, n), c)], u = l(r), f = l(i), h = t.arcMiddle ? [{ kind: "line", to: u }, { kind: "arc", via: l(t.arcMiddle), to: f }, { kind: "line", to: [0, 0] }] : [{ kind: "line", to: u }, { kind: "line", to: f }, { kind: "line", to: [0, 0] }], d = e.profile.path([0, 0], h);
  return io(e, e.extrude(d, t.s1 - t.s0), Jt(n, ze(o, t.s0)), a, c, o);
}
const Ss = (e, t, n) => Math.hypot(e[0] - t[0], e[1] - t[1]) <= n;
function Yi(e) {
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
function ma(e) {
  if (e.kind === "circle")
    return e;
  let t = e.points, n = e.bulges;
  if (Yi(e) < 0) {
    const s = t.length;
    t = [...t].reverse(), n = t.map((r, i) => -(e.bulges[(s - 2 - i + s) % s] ?? 0));
  }
  let o = 0;
  return t.forEach((s, r) => {
    const i = t[o];
    (s[0] < i[0] - 1e-7 || Math.abs(s[0] - i[0]) <= 1e-7 && s[1] < i[1]) && (o = r);
  }), { kind: "outline", points: [...t.slice(o), ...t.slice(0, o)], bulges: [...n.slice(o), ...n.slice(0, o)] };
}
function ti(e, t, n) {
  return e.kind !== t.kind ? !1 : e.kind === "circle" && t.kind === "circle" ? Ss(e.center, t.center, n) && Math.abs(e.radius - t.radius) <= n : e.kind !== "outline" || t.kind !== "outline" || e.points.length !== t.points.length ? !1 : e.points.every((o, s) => Ss(o, t.points[s], n) && Math.abs((e.bulges[s] ?? 0) - (t.bulges[s] ?? 0)) <= 1e-6);
}
function Mm(e) {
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
function Mw(e, t) {
  let n = !1;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
    const r = t[o], i = t[s];
    r[1] > e[1] != i[1] > e[1] && e[0] < (i[0] - r[0]) * (e[1] - r[1]) / (i[1] - r[1]) + r[0] && (n = !n);
  }
  return n;
}
function Nu(e, t) {
  if (e.kind === "circle")
    return [...e.center];
  const n = Mm(ma(e));
  let o = 0, s = -1;
  for (let l = 0; l < n.length; l++) {
    const u = n[l], f = n[(l + 1) % n.length], h = Math.hypot(f[0] - u[0], f[1] - u[1]);
    h > s && (s = h, o = l);
  }
  const r = n[o], i = n[(o + 1) % n.length], a = s, c = Math.max(t * 100, Math.min(a * 0.01, 0.01));
  return [(r[0] + i[0]) / 2 - (i[1] - r[1]) / a * c, (r[1] + i[1]) / 2 + (i[0] - r[0]) / a * c];
}
const Gc = (e, t) => t.kind === "circle" ? Math.hypot(e[0] - t.center[0], e[1] - t.center[1]) < t.radius : Mw(e, Mm(t)), _u = (e, t) => t.some((n) => Gc(e, n.outer) && !n.inner.some((o) => Gc(e, o)));
function wm(e, t, n, o, s) {
  const { topology: r } = e, i = (u) => [we(u, n), we(u, o)], a = [], c = [];
  for (const u of e.faceEdges[t]) {
    const f = r.edges[u], h = f.points;
    if (f.curve === "circle" && f.center && f.radius !== void 0) {
      if (f.closed) {
        c.push({ kind: "circle", center: i(f.center), radius: f.radius });
        continue;
      }
      const d = i(f.center), m = i(h[0]), p = i(h[h.length - 1]), b = i(h[Math.floor(h.length / 2)]), g = ($) => Math.atan2($[1] - d[1], $[0] - d[0]), M = ($) => ($ % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), y = M(g(p) - g(m)), v = M(g(b) - g(m)) < y ? y : -(2 * Math.PI - y);
      a.push({ a: m, b: p, bulge: Math.tan(v / 4) });
    } else if (js(f))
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
    for (let m = 0; m < a.length && !Ss(d, f[0], s * 100); m++) {
      let p = -1, b = !1;
      for (let M = 0; M < a.length && p < 0; M++)
        l.has(M) || (Ss(a[M].a, d, s * 100) ? p = M : Ss(a[M].b, d, s * 100) && (p = M, b = !0));
      if (p < 0)
        throw new Error(T("its section does not close"));
      l.add(p);
      const g = a[p];
      f.push(b ? g.b : g.a), h.push(b ? -g.bulge : g.bulge), d = b ? g.a : g.b;
    }
    if (!Ss(d, f[0], s * 100))
      throw new Error(T("its section does not close"));
    c.push(ma({ kind: "outline", points: f, bulges: h }));
  }
  return c;
}
function ni(e, t, n, o, s) {
  let r;
  if (t.kind === "circle")
    r = e.profile.translate(e.profile.circle(t.radius), t.center);
  else {
    const i = ma(t), a = i.points, c = a.length, l = [];
    for (let u = 0; u < c; u++) {
      const f = a[u], h = a[(u + 1) % c], d = i.bulges[u] ?? 0;
      if (!d) {
        l.push({ kind: "line", to: h });
        continue;
      }
      const m = 4 * Math.atan(d), p = Math.hypot(h[0] - f[0], h[1] - f[1]), b = p / (2 * Math.sin(Math.abs(m) / 2)), g = [(f[0] + h[0]) / 2, (f[1] + h[1]) / 2], M = -(h[1] - f[1]) / p, y = (h[0] - f[0]) / p, w = b * Math.cos(Math.abs(m) / 2) * Math.sign(m), v = [g[0] + M * w, g[1] + y * w], $ = Math.atan2(f[1] - v[1], f[0] - v[0]) + m / 2;
      l.push({ kind: "arc", via: [v[0] + b * Math.cos($), v[1] + b * Math.sin($)], to: h });
    }
    r = e.profile.path(a[0], l);
  }
  return io(e, e.extrude(r, s), ze(n.d, o), n.u, n.v, n.d);
}
function ww(e, t, n) {
  let o = t;
  const s = [];
  for (let r = 0; r < 12; r++) {
    const i = no(e, o), { topology: a, tol: c } = i, l = e.volume(o);
    let u = !1;
    for (const f of a.faces) {
      if (f.surface !== "plane" || Math.abs(we(f.normal, n)) > 1e-6)
        continue;
      const h = _t(f.normal), d = we(f.point, h), m = /* @__PURE__ */ new Set();
      for (const x of i.faceEdges[f.index])
        for (const A of a.edges[x].faces)
          A !== f.index && m.add(A);
      if (!m.size)
        continue;
      const p = [...m];
      if (!p.every((x) => {
        const A = a.faces[x];
        return A.surface === "plane" ? Math.abs(we(A.normal, h)) < 1e-6 : A.surface === "cylinder" && A.axis ? cn(A.axis.direction, h, 1e-6) : !1;
      }))
        continue;
      const g = p.map((x) => qi(i, x, [0, 0, 0], h)), M = g.every(([x, A]) => x >= d - c * 10 && A > d + c * 10), y = !M && g.every(([x, A]) => A <= d + c * 10 && x < d - c * 10);
      if (!M && !y)
        continue;
      const { u: w, v } = Vc(i, h);
      let $;
      try {
        $ = wm(i, f.index, w, v, c);
      } catch {
        continue;
      }
      if ($.length !== 1)
        continue;
      const E = $[0];
      if (M) {
        const x = Math.min(...g.map(([, S]) => S)), A = x - d;
        if (!(A > c * 10))
          continue;
        try {
          const S = ni(e, E, { d: h, u: w, v }, d, A), I = ni(e, E, { d: h, u: w, v }, d, A + ot), P = e.union(o, S);
          if (!hn(e, e.subtract(P, I), o).same)
            continue;
          o = P, s.push({ kind: "pocket", frame: { d: h, u: w, v }, loop: E, from: x, distance: A }), u = !0;
          break;
        } catch (S) {
          if (Fe(S))
            throw S;
          continue;
        }
      } else {
        const x = Math.max(...g.map(([I]) => I)), A = d - x;
        if (!(A > c * 10))
          continue;
        let S = 1 / 0;
        for (const I of a.edges)
          for (const P of I.points)
            S = Math.min(S, we(P, h));
        if (x <= S + c * 10)
          continue;
        try {
          const I = ni(e, E, { d: h, u: w, v }, x, A);
          if (e.volume(I) >= 0.5 * l)
            continue;
          const P = ni(e, E, { d: h, u: w, v }, x, A + ot), C = e.subtract(o, P);
          if (!hn(e, e.union(C, I), o).same)
            continue;
          o = C, s.push({ kind: "boss", frame: { d: h, u: w, v }, loop: E, from: x, distance: A }), u = !0;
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
function Cu(e, t, n, o, s, r, i) {
  const [, a] = e.splitByPlane(t, n, r), c = no(e, a), { topology: l } = c, u = [];
  for (const f of l.faces) {
    if (f.surface !== "plane" || we(f.normal, n) < 1 - 1e-9 || Math.abs(we(f.point, n) - r) > i * 10)
      continue;
    const h = wm(c, f.index, o, s, i);
    h.length && (h.sort((d, m) => Math.abs(Yi(m)) - Math.abs(Yi(d))), u.push({ outer: h[0], inner: h.slice(1) }));
  }
  return u;
}
function oi(e, t, n) {
  return e.topology.faces.map((o) => n.has(o.index) ? "wall" : o.surface === "plane" ? cn(o.normal, t, 1e-7) ? "cap" : Math.abs(we(o.normal, t)) < 1e-7 ? "wall" : "blend" : (o.surface === "cylinder" || o.surface === "extrusion") && o.axis && cn(o.axis.direction, t, 1e-7) ? "wall" : o.surface === "cylinder" ? "blend" : "other");
}
function Ou(e) {
  const t = [], n = (o) => {
    const s = mm(o);
    t.some((r) => cn(r, s, 1e-7)) || t.push(s);
  };
  for (const o of e.topology.faces)
    o.surface === "plane" && n(o.normal);
  for (const o of e.topology.faces)
    o.surface === "cylinder" && o.axis && n(o.axis.direction);
  return t.slice(0, 24);
}
function si(e, t, n) {
  const o = [];
  return e.topology.faces.forEach((s, r) => {
    if (n[r] === "cap") {
      const i = we(s.point, t);
      o.some((a) => Math.abs(a - i) <= e.tol * 10) || o.push(i);
    }
  }), o.sort((s, r) => s - r);
}
function Vc(e, t) {
  const n = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], o = n.findIndex((i) => cn(i, t, 1e-9));
  if (o >= 0) {
    const i = n[(o + 1) % 3];
    return { u: i, v: Tt(t, i) };
  }
  let s;
  for (const i of e.topology.faces)
    i.surface === "plane" && Math.abs(we(i.normal, t)) < 1e-7 && (!s || i.area > s.area) && (s = i);
  const r = s ? _t(Tt(s.normal, t)) : hs(t);
  return { u: r, v: Tt(t, r) };
}
function vm(e, t) {
  let n = t.slice(0, 36);
  for (let o = 2; e.used.has(n); o++)
    n = `${t.slice(0, 32)}_${o}`;
  return e.used.add(n), n;
}
function Gn(e, t, n) {
  const o = vm(e, t);
  return e.parameters[o] = { expression: Bs(n), unit: "mm" }, o;
}
function Fu(e, t, n) {
  const o = Math.abs(n - Math.round(n * 10) / 10) < 1e-3 ? Math.round(n * 10) / 10 : n, s = vm(e, t);
  return e.parameters[s] = { expression: `${he(o)} deg`, unit: "deg" }, s;
}
function vw(e, t) {
  const n = (o) => {
    if (o.kind === "circle")
      return { kind: "circle", id: ye(), center: [o.center[0], t ? -o.center[1] : o.center[1]], radius: o.radius, segments: 64 };
    const s = o.points.map((a) => [a[0], t ? -a[1] : a[1]]), r = o.bulges.map((a) => t ? -a : a), i = ma({ kind: "outline", points: s, bulges: r });
    return { kind: "outline", id: ye(), points: i.points.map((a) => [a[0], a[1]]), bulges: [...i.bulges] };
  };
  return e.length === 1 ? n(e[0]) : { kind: "region", id: ye(), loops: e.map(n) };
}
function Xo(e, t, n, o, s, r, i, a = !1) {
  const c = ye(), l = ye(), { d: u, u: f, v: h } = s, d = vw(o, a);
  e.sketches[c] = { version: 1, id: c, name: t, plane: "XY", profile: d };
  const m = a ? ze(u, -1) : u, p = a ? ze(h, -1) : h;
  return e.nodes[l] = { id: l, name: t, color: n, transform: kl(ze(u, r), f, p, m), kind: "extrusion", featureVersion: 1, sketchId: c, distance: i, symmetric: !1 }, l;
}
function Ao(e, t, n, o, s) {
  if (s.length === 1)
    return s[0];
  const r = ye();
  return e.nodes[r] = { id: r, name: t, color: n, transform: Qe(), kind: "boolean", operation: o, inputs: s }, r;
}
function xw(e, t, n, o, s, r) {
  const i = ye(), a = ye(), c = hs(o.dir), l = Tt(o.dir, c);
  return e.sketches[i] = { version: 1, id: i, name: t, plane: "XY", profile: { kind: "circle", id: ye(), radius: s, segments: 64 } }, e.nodes[a] = { id: a, name: t, color: n, transform: kl(pe(o.mouth, ze(o.dir, ot)), c, l, o.dir), kind: "extrusion", featureVersion: 1, sketchId: i, distance: r, symmetric: !1 }, a;
}
function Ru(e, t, n, o, s, r, i, a, c, l, u) {
  const f = s === "tip" ? -0.02 : -0.1;
  let h = s === "tip" ? e.drillTipSketch : e.countersinkSketch;
  h || (h = ye(), e.sketches[h] = { version: 1, id: h, name: s === "tip" ? T("Drill point cone") : T("Countersink cone"), plane: "XZ", profile: { kind: "outline", id: ye(), points: [[0, f], [1, f], [1, 0], [0, 1]], bulges: [0, 0, 0, 0] } }, s === "tip" ? e.drillTipSketch = h : e.countersinkSketch = h);
  const d = ye(), m = hs(o.dir), p = Tt(o.dir, m), b = { ...kl(r, m, p, o.dir), scale: [i, i, a] };
  e.nodes[d] = { id: d, name: t, color: n, transform: b, kind: "revolution", featureVersion: 1, sketchId: h, angle: 360, axisOffset: 0 };
  const g = `(${c} / 2) / (1 mm)`, M = `(${c} / (2 * tan(${l} / 2))) / (1 mm)`;
  return e.bindings.push({ nodeId: d, property: "scaleX", expression: g }, { nodeId: d, property: "scaleY", expression: g }, { nodeId: d, property: "scaleZ", expression: M }), u && ["positionX", "positionY", "positionZ"].forEach((y, w) => {
    Math.abs(o.dir[w]) > 1e-12 && e.bindings.push({ nodeId: d, property: y, expression: `${Bs(o.mouth[w])} + ${he(o.dir[w])} * ${u}` });
  }), d;
}
function Jn(e) {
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
function $w(e) {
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
function Ew(e, t, n) {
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
        const M = n.topology.edges[g];
        M.curve === "circle" && M.radius !== void 0 && (!M.closed && M.radius < p ? p = M.radius : M.closed && b.push(M.radius));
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
  if (!e.isValid(s) || hn(e, s, t).same)
    return;
  const r = no(e, s), i = Math.max(n.tol * 20, 1e-4), a = o.filter((m) => !r.topology.faces.some((p) => p.surface === m.surface && p.radius !== void 0 && Math.abs(p.radius - m.radius) <= i)), c = a.length ? a : o, l = (m) => {
    const p = m.points[0], b = m.points[m.points.length - 1];
    return m.points.length <= 2 || js(m) ? [(p[0] + b[0]) / 2, (p[1] + b[1]) / 2, (p[2] + b[2]) / 2] : m.points[Math.floor(m.points.length / 2)];
  }, u = n.topology.edges.map((m) => ({ a: m.points[0], b: m.points[m.points.length - 1], mid: l(m), curve: m.curve, center: m.center, radius: m.radius })), f = (m, p) => Le(pe(m, p)) <= i, h = (m) => {
    const p = m.points[0], b = m.points[m.points.length - 1], g = l(m);
    return u.some((M) => m.curve === "circle" && M.curve === "circle" && m.center && M.center && m.radius !== void 0 && M.radius !== void 0 && m.closed ? f(m.center, M.center) && Math.abs(m.radius - M.radius) <= i : f(g, M.mid) && (f(p, M.a) && f(b, M.b) || f(p, M.b) && f(b, M.a)));
  }, d = [];
  for (const m of r.topology.edges) {
    if (!m.points.length || h(m))
      continue;
    const p = m.points[0], b = m.points[m.points.length - 1], g = l(m);
    let M = c[0], y = 1 / 0;
    for (const w of c) {
      const v = Math.min(Le(pe(g, w.point)), Le(pe(p, w.point)), Le(pe(b, w.point)));
      v < y && (y = v, M = w);
    }
    d.push({ radius: M.radius, a: p, b, mid: g, curve: m.curve, ...m.center ? { center: m.center } : {}, ...m.radius !== void 0 ? { edgeRadius: m.radius } : {} });
  }
  return d.length ? { sharp: s, edges: d } : void 0;
}
function Sw(e, t, n, o, s, r, i, a, c, l) {
  const u = /* @__PURE__ */ new Map();
  for (const b of o) {
    const g = b.radius.toFixed(4);
    u.set(g, [...u.get(g) ?? [], b]);
  }
  let f = n, h = l;
  const d = [], m = [], p = (b, g) => Le(pe(b, g)) <= c * 20;
  for (const b of u.values()) {
    const g = b[0].radius, M = i.lower(fs(t, f), f, !0), y = e.topology(M), w = [];
    for (const E of b) {
      const x = y.edges.filter((A) => {
        if (!A.points.length)
          return !1;
        if (E.curve === "circle" && E.center && E.edgeRadius !== void 0)
          return A.curve === "circle" && !!A.center && A.radius !== void 0 && p(A.center, E.center) && Math.abs(A.radius - E.edgeRadius) <= c * 20;
        const S = A.points[0], I = A.points[A.points.length - 1], P = A.points.length <= 2 || js(A) ? [(S[0] + I[0]) / 2, (S[1] + I[1]) / 2, (S[2] + I[2]) / 2] : A.points[Math.floor(A.points.length / 2)];
        return p(P, E.mid) && (p(S, E.a) && p(I, E.b) || p(S, E.b) && p(I, E.a));
      });
      if (!x.length)
        throw new Error(T`the edge of a ${"fillet"} was not found on the rebuilt part`);
      for (const A of x) {
        const S = na(y, A.index);
        if (!S.reference)
          throw new Error(T`an edge of a ${"fillet"} has no stable name on the rebuilt part`);
        w.some((I) => JSON.stringify(I) === JSON.stringify(S.reference)) || w.push(S.reference);
      }
    }
    const v = Gn(t, a(`fillet${++h}_r`), g), $ = ye();
    t.nodes[$] = { id: $, name: T`Fillet R${he(g)}`, color: r, transform: Qe(), kind: "exact-feature", featureVersion: 1, source: f, operation: "fillet", size: v, edges: { references: w } }, f = $, d.push($), m.push({ body: s, kind: "fillet", label: T`R${he(g)} mm on ${w.length} edges`, parameters: [v], outcome: "rebuilt" });
  }
  return { root: f, ids: d, features: m };
}
function Aw(e, t, n, o, s, r, i) {
  const a = no(e, t), c = a.topology.faces.length, l = [], u = (G, K) => {
    const te = ye();
    return { root: te, nodes: { [te]: { id: te, name: n, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, t, n) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: n, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: G }], body: { name: n, outcome: "imported", faces: c, leftover: c, reason: G, ...K ? { difference: K } : {} }, exactFeatures: [] };
  };
  if (c > Uc)
    return u(T`it has ${c} faces; features are recognised in parts of up to ${Uc}`);
  const f = (G) => i + G, h = performance.now() + dw, d = [], m = [], p = [];
  for (const G of gm(a))
    try {
      p.push({ hole: G, fill: Pl(e, G), cutter: G.plain && !G.rims.length ? ym(e, G) : Nl(e, G) });
    } catch (K) {
      if (Fe(K))
        throw K;
      m.push({ hole: G, reason: K instanceof Error ? K.message : String(K) });
    }
  const b = (G) => {
    try {
      return hn(e, e.subtract(e.union(t, ...G.map((K) => K.fill)), ...G.map((K) => K.cutter)), t).same;
    } catch (K) {
      if (Fe(K))
        throw K;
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
  const M = d.length ? no(e, g) : a;
  let y, w = T("no flat faces to extrude from"), v = [], $ = g, E = [], x = [];
  const A = Ou(M).map((G) => {
    const K = oi(M, G, /* @__PURE__ */ new Set());
    return { d: G, roles: K, others: K.filter((te) => te === "other").length, blends: K.filter((te) => te === "blend").length, levels: si(M, G, K).length };
  }).sort((G, K) => G.others - K.others || G.blends - K.blends || G.levels - K.levels);
  for (const G of A.slice(0, 4)) {
    const K = ww(e, g, G.d), te = K.features.length ? K.base : g, ee = K.features.length ? no(e, te) : M, re = K.features.length ? oi(ee, G.d, /* @__PURE__ */ new Set()) : G.roles, ge = re.filter((fe) => fe === "other").length;
    if (ge) {
      w = T`${ge} of its faces are neither flat nor cylinders along one direction`;
      continue;
    }
    const Ae = [];
    let qe = 0;
    if (re.forEach((fe, et) => {
      if (fe !== "blend")
        return;
      const de = yw(ee, et);
      de ? Ae.push(de) : qe++;
    }), qe) {
      w = T`${qe} of its faces are curved or sloped in a way not recognised (not a fillet or chamfer of a straight edge between two flat faces)`;
      continue;
    }
    let Ge = te;
    if (Ae.length)
      try {
        const fe = Ae.filter((de) => de.convex).map((de) => Pu(e, de)), et = Ae.filter((de) => !de.convex).map((de) => Pu(e, de));
        fe.length && (Ge = e.union(Ge, ...fe)), et.length && (Ge = e.subtract(Ge, ...et));
      } catch (fe) {
        if (Fe(fe))
          throw fe;
        w = T`its fillets and chamfers could not be filled to sharp edges: ${fe instanceof Error ? fe.message : String(fe)}`;
        continue;
      }
    const Q = Ae.length ? no(e, Ge) : ee, ne = oi(Q, G.d, /* @__PURE__ */ new Set()), be = ne.filter((fe) => fe !== "cap" && fe !== "wall").length;
    if (be) {
      w = T`${be} of its faces remain after filling its fillets and chamfers (corners where roundings meet)`;
      continue;
    }
    const ue = si(Q, G.d, ne);
    if (ue.length < 2) {
      w = T("it has no flat faces across the direction to extrude along");
      continue;
    }
    if (ue.length - 1 > Xa) {
      w = T`it has ${ue.length - 1} levels; at most ${Xa} are recognised`;
      continue;
    }
    const { u: Te, v: Be } = Vc(Q, G.d);
    try {
      const fe = ue.slice(0, -1).map((et, de) => Cu(e, Ge, G.d, Te, Be, (et + ue[de + 1]) / 2, Q.tol));
      y = { d: G.d, u: Te, v: Be, levels: ue, slabs: fe }, v = Ae, $ = Ge, E = K.features;
      break;
    } catch (fe) {
      if (Fe(fe))
        throw fe;
      w = fe instanceof Error ? fe.message : String(fe);
    }
  }
  if (!y) {
    const G = Ew(e, g, M);
    if (G) {
      const K = no(e, G.sharp), te = Ou(K).map((ee) => {
        const re = oi(K, ee, /* @__PURE__ */ new Set());
        return { d: ee, roles: re, others: re.filter((ge) => ge === "other").length, blends: re.filter((ge) => ge === "blend").length, levels: si(K, ee, re).length };
      }).sort((ee, re) => ee.others - re.others || ee.blends - re.blends || ee.levels - re.levels);
      for (const ee of te.slice(0, 4)) {
        if (ee.others || ee.blends)
          continue;
        const re = si(K, ee.d, ee.roles);
        if (re.length < 2 || re.length - 1 > Xa)
          continue;
        const { u: ge, v: Ae } = Vc(K, ee.d);
        try {
          const qe = re.slice(0, -1).map((Ge, Q) => Cu(e, G.sharp, ee.d, ge, Ae, (Ge + re[Q + 1]) / 2, K.tol));
          y = { d: ee.d, u: ge, v: Ae, levels: re, slabs: qe }, v = [], $ = G.sharp, E = [], x = G.edges;
          break;
        } catch (qe) {
          if (Fe(qe))
            throw qe;
        }
      }
    }
  }
  const S = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: r }, I = Math.max(a.tol * 100, 1e-5);
  let P, C = [];
  if (y)
    try {
      const G = Tw(S, y, n, o, I, f), K = s.lower(fs(S, G.root), G.root, !1), te = hn(e, K, $);
      te.same ? (P = G.root, C = G.features.map((ee) => ({ ...ee, body: n }))) : w = T`its outlines rebuilt differ from it (volume ${te.volume.toExponential(1)}, box ${he(te.box)} mm)`;
    } catch (G) {
      if (Fe(G))
        throw G;
      w = G instanceof Error ? G.message : String(G);
    }
  let _ = [], k = [];
  if (P && (v.length || x.length))
    try {
      if (v.length) {
        const G = Iw(e, S, P, v, n, o, s, f, I);
        P = G.root, _ = G.ids, k = G.features;
      }
      if (x.length) {
        const G = k.filter((te) => te.kind === "fillet").length, K = Sw(e, S, P, x, n, o, s, f, I, G);
        P = K.root, _ = [..._, ...K.ids], k = [...k, ...K.features];
      }
    } catch (G) {
      if (Fe(G))
        throw G;
      w = T`its fillets and chamfers could not be placed on the rebuilt edges: ${G instanceof Error ? G.message : String(G)}`, P = void 0, C = [], _ = [], k = [];
    }
  if (P && E.length) {
    let G = C.filter((te) => te.kind === "boss").length, K = C.filter((te) => te.kind === "pocket").length;
    for (let te = E.length - 1; te >= 0; te--) {
      const ee = E[te];
      if (ee.kind === "boss") {
        G++;
        const re = Gn(S, f(`boss${G}_height`), ee.distance), ge = Xo(S, `${T("Boss")} ${G}`, o, [ee.loop], ee.frame, ee.from, re);
        P = Ao(S, T("Base and bosses"), o, "union", [P, ge]), C.push({ body: n, kind: "boss", label: T`${Jn(ee.loop)}, ${he(ee.distance)} mm high, from ${he(ee.from)} mm`, parameters: [re], outcome: "rebuilt" });
      } else {
        K++;
        const re = Gn(S, f(`pocket${K}_depth`), ee.distance), ge = Xo(S, `${T("Pocket")} ${K}`, o, [ee.loop], ee.frame, ee.from + ot, `${re} + ${Bs(ot)}`, !0);
        P = Ao(S, T("Pockets and cut-outs"), o, "subtract", [P, ge]), C.push({ body: n, kind: "pocket", label: T`${Jn(ee.loop)}, ${he(ee.distance)} mm deep, from the side`, parameters: [re], outcome: "rebuilt" });
      }
    }
  }
  const N = ye();
  if (!P) {
    for (const G of Object.keys(S.nodes))
      delete S.nodes[G];
    for (const G of Object.keys(S.sketches))
      delete S.sketches[G];
    for (const G of Object.keys(S.parameters))
      delete S.parameters[G], r.delete(G);
    S.bindings.length = 0, S.drillTipSketch = void 0, S.countersinkSketch = void 0, S.nodes[N] = { id: N, name: d.length ? T`${n} (imported shape, holes filled)` : T`${n} (imported shape)`, color: o, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, g, n) }, P = N;
  }
  const O = { nodes: new Set(Object.keys(S.nodes)), sketches: new Set(Object.keys(S.sketches)), parameters: new Set(Object.keys(S.parameters)), bindings: S.bindings.length };
  let F = Xc(e, S, d.map((G) => G.hole), m, n, o, f), D = !1, z = F.cutters.length ? Ao(S, n, o, "subtract", [P, ...F.cutters]) : P;
  if (F.rims.length)
    try {
      const G = xm(e, S, z, F.rims, n, o, s, I);
      z = G.root, _ = [..._, ...G.ids];
    } catch (G) {
      if (Fe(G))
        throw G;
      for (const K of Object.keys(S.nodes))
        O.nodes.has(K) || delete S.nodes[K];
      for (const K of Object.keys(S.sketches))
        O.sketches.has(K) || delete S.sketches[K];
      for (const K of Object.keys(S.parameters))
        O.parameters.has(K) || (delete S.parameters[K], r.delete(K));
      S.bindings.length = O.bindings, S.drillTipSketch = void 0, S.countersinkSketch = void 0, F = Xc(e, S, d.map((K) => K.hole), m, n, o, f, !0), D = !0, z = F.cutters.length ? Ao(S, n, o, "subtract", [P, ...F.cutters]) : P;
    }
  const R = F.features;
  z === P && S.nodes[z] && (S.nodes[z] = { ...S.nodes[z], name: n });
  const L = (G) => hn(e, s.lower(fs(S, G), G, !1), t);
  let B;
  try {
    B = L(z);
  } catch (G) {
    if (Fe(G))
      throw G;
    const K = T`the rebuilt part could not be built: ${G instanceof Error ? G.message : String(G)}`;
    return P !== N && d.length ? Du(e, t, g, n, o, s, r, i, d, m, a, K) : u(K);
  }
  const j = (G) => ({ volume: G.volume, box: G.box, mismatch: G.mismatch });
  if (!B.same)
    return P !== N && d.length ? Du(e, t, g, n, o, s, r, i, d, m, a, T("the rebuilt outline did not hold together with the holes")) : u(T`the rebuilt part differs from the imported one (volume ${B.volume.toExponential(1)}, box ${he(B.box)} mm)`, j(B));
  const X = P !== N;
  S.nodes[z] && (S.nodes[z] = { ...S.nodes[z], name: n }), l.push(...X ? C : [{ body: n, kind: "imported", label: T("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: w }], ...k, ...R);
  const H = [...d.map((G) => G.hole).filter((G) => !G.plain || D && G.rims.length), ...m.map((G) => G.hole)], Z = X ? H.reduce((G, K) => G + K.faces.length, 0) : Math.max(0, c - d.reduce((G, K) => G + K.hole.faces.length, 0)), ae = X && !m.length && R.every((G) => G.outcome === "rebuilt") ? "rebuilt" : d.length || X ? "partial" : "imported";
  if (ae === "imported")
    return u(w, j(B));
  const ce = X ? ae === "partial" ? T`holes kept as the imported shape: ${H.length}` : void 0 : w;
  return { root: z, nodes: S.nodes, sketches: S.sketches, parameters: S.parameters, bindings: S.bindings, features: l, body: { name: n, outcome: ae, faces: c, leftover: Z, ...ce ? { reason: ce } : {}, difference: j(B) }, exactFeatures: _ };
}
function Du(e, t, n, o, s, r, i, a, c, l, u, f) {
  const h = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: i }, d = ye();
  h.nodes[d] = { id: d, name: T`${o} (imported shape, holes filled)`, color: s, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, n, o) };
  const m = Xc(e, h, c.map((v) => v.hole), l, o, s, (v) => a + v), p = m.cutters, b = [{ body: o, kind: "imported", label: T("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: f }, ...m.features];
  let g = Ao(h, o, s, "subtract", [d, ...p]), M = [];
  if (m.rims.length)
    try {
      const v = xm(e, h, g, m.rims, o, s, r, Math.max(u.tol * 100, 1e-5));
      g = v.root, M = v.ids;
    } catch (v) {
      if (Fe(v))
        throw v;
    }
  let y;
  try {
    y = hn(e, r.lower(fs(h, g), g, !1), t);
  } catch (v) {
    if (Fe(v))
      throw v;
    const $ = v instanceof Error ? v.message : String(v);
    f.includes($) || (f = T`${f}; with its holes cut again: ${$}`);
  }
  const w = u.topology.faces.length;
  if (!y?.same) {
    for (const $ of Object.keys(h.parameters))
      i.delete($);
    const v = ye();
    return { root: v, nodes: { [v]: { id: v, name: o, color: s, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, t, o) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: o, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: f }], body: { name: o, outcome: "imported", faces: w, leftover: w, reason: f }, exactFeatures: [] };
  }
  return h.nodes[g] = { ...h.nodes[g], name: o }, { root: g, nodes: h.nodes, sketches: h.sketches, parameters: h.parameters, bindings: h.bindings, features: b, body: { name: o, outcome: "partial", faces: w, leftover: Math.max(0, w - c.reduce((v, $) => v + $.hole.faces.length, 0)), reason: f, difference: { volume: y.volume, box: y.box, mismatch: y.mismatch } }, exactFeatures: M };
}
function xm(e, t, n, o, s, r, i, a) {
  const c = /* @__PURE__ */ new Map();
  for (const { hole: f, rims: h } of o)
    for (const d of h)
      c.set(d.parameter, [...c.get(d.parameter) ?? [], { hole: f, at: d.at }]);
  let l = n;
  const u = [];
  for (const [f, h] of c) {
    const d = e.topology(i.lower(fs(t, l), l, !0)), m = [];
    for (const { hole: g, at: M } of h) {
      const y = M === "mouth" ? g.mouth : Jt(g.mouth, ze(g.dir, g.length)), w = M === "mouth" ? g.core[0].r0 : g.core[g.core.length - 1].r0, v = d.edges.filter(($) => $.curve === "circle" && $.center && $.radius !== void 0 && Math.abs($.radius - w) <= a * 10 && Le(pe($.center, y)) <= a * 10);
      if (!v.length)
        throw new Error(T`the edge of a ${"chamfer"} was not found on the rebuilt part`);
      for (const $ of v) {
        const E = na(d, $.index);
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
function Xc(e, t, n, o, s, r, i, a = !1) {
  const c = /* @__PURE__ */ new Map();
  for (const d of n) {
    const m = bw(d);
    c.set(m, [...c.get(m) ?? [], d]);
  }
  const l = [], u = [], f = [];
  let h = 0;
  for (const d of c.values()) {
    h++;
    const m = d[0], p = zu(m, d.length);
    if (!m.plain || a && m.rims.length) {
      d.forEach((E, x) => {
        const A = ye(), S = T`Hole ${h}.${x + 1} (imported shape)`;
        t.nodes[A] = { id: A, name: S, color: r, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, Nl(e, E), S) }, l.push(A);
      }), u.push({ body: s, kind: "hole", label: p, parameters: [], outcome: "imported", reason: m.plain ? T("its rim chamfers could not be placed on the rebuilt part") : m.tip ? T("a drill point is kept as the imported shape") : T("cones (countersinks) and holes that widen inward are kept as the imported shape") });
      continue;
    }
    const b = [], g = m.core.length;
    let M, y;
    m.countersink && (M = Gn(t, i(`hole${h}_cs_d`), m.countersink.radius * 2), y = Fu(t, i(`hole${h}_cs_angle`), m.countersink.angle), b.push(M, y));
    const w = m.core.map((E, x) => {
      const A = g === 1 ? "" : x === 0 && g === 2 ? "_cb" : g > 2 ? `_${x + 1}` : "", S = Gn(t, i(`hole${h}${A}_d`), E.r0 * 2);
      b.push(S);
      const I = x === g - 1 && m.through ? void 0 : Gn(t, i(`hole${h}${A}_depth`), E.to);
      return I && b.push(I), { d: S, depth: I };
    });
    let v;
    m.drillTip && (v = Fu(t, i(`hole${h}_tip_angle`), m.drillTip.angle), b.push(v)), d.forEach((E, x) => {
      const A = d.length > 1 ? `${T("Hole")} ${h}.${x + 1}` : `${T("Hole")} ${h}`;
      if (bm(E).forEach((S, I) => {
        const { d: P, depth: C } = w[I];
        l.push(xw(t, I === 0 && g > 1 ? `${A} ${T("counterbore")}` : A, r, E, `${P} / 2`, C ? `${C} + ${Bs(ot)}` : S.length));
      }), E.countersink && M && y) {
        const S = E.countersink.radius / Math.tan(E.countersink.angle * Math.PI / 360);
        l.push(Ru(t, `${A} ${T("countersink")}`, r, E, "countersink", E.mouth, E.countersink.radius, S, M, y));
      }
      if (E.drillTip && v) {
        const S = w[w.length - 1];
        l.push(Ru(t, `${A} ${T("drill point")}`, r, E, "tip", Jt(E.mouth, ze(E.dir, E.drillTip.at)), E.drillTip.radius, E.drillTip.depth, S.d, v, S.depth));
      }
    });
    const $ = /* @__PURE__ */ new Map();
    for (const E of m.rims) {
      const x = E.size.toFixed(5);
      if (!$.has(x)) {
        const A = Gn(t, i(`hole${h}_chamfer${$.size ? `_${$.size + 1}` : ""}`), E.size);
        $.set(x, A), b.push(A);
      }
    }
    if (m.rims.length)
      for (const E of d)
        f.push({ hole: E, rims: E.rims.map((x) => ({ ...x, parameter: $.get(x.size.toFixed(5)) })) });
    u.push({ body: s, kind: "hole", label: p, parameters: b, outcome: "rebuilt" });
  }
  for (const { hole: d, reason: m } of o)
    u.push({ body: s, kind: "hole", label: zu(d, 1), parameters: [], outcome: "imported", reason: m });
  return { cutters: l, features: u, rims: f };
}
function zu(e, t) {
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
function fs(e, t) {
  return {
    format: "brickwright-cad",
    version: el,
    units: "mm",
    id: "step-features",
    title: "step-features",
    nodes: { ...e.nodes },
    sketches: { ...e.sketches },
    roots: [t],
    ...Object.keys(e.parameters).length ? { parametric: { version: 1, parameters: { ...e.parameters }, bindings: [...e.bindings] } } : {}
  };
}
function Tw(e, t, n, o, s, r) {
  const { slabs: i, levels: a } = t, c = { d: t.d, u: t.u, v: t.v }, l = i.length, u = [];
  let f = 0, h = 0, d = -1;
  i.forEach((N, O) => N.forEach((F, D) => {
    const z = Math.abs(Yi(F.outer));
    z > d && (d = z, f = O, h = D);
  }));
  const m = i[f][h].outer, p = (N) => i[N].some((O) => ti(O.outer, m, s));
  let b = f, g = f;
  for (; b > 0 && p(b - 1); )
    b--;
  for (; g < l - 1 && p(g + 1); )
    g++;
  const M = a[g + 1] - a[b], y = Xo(e, T("Base"), o, [m], c, a[b], M), w = $w(m);
  u.push({ body: n, kind: "base", label: w.length ? T`${Jn(m)}, ${he(M)} mm, rounded corners R${w.map(he).join("/")} mm in the sketch` : T`${Jn(m)}, ${he(M)} mm`, parameters: [], outcome: "rebuilt" });
  const v = i.map((N, O) => N.map((F) => O >= b && O <= g && ti(F.outer, m, s))), $ = [];
  let E = 0;
  i.forEach((N, O) => N.forEach((F, D) => {
    if (v[O][D])
      return;
    let z = O;
    v[O][D] = !0;
    for (let j = O + 1; j < l; j++) {
      const X = i[j].findIndex((H, Z) => !v[j][Z] && ti(H.outer, F.outer, s));
      if (X < 0)
        break;
      v[j][X] = !0, z = j;
    }
    E++;
    const R = a[z + 1] - a[O], L = Gn(e, r(`boss${E}_height`), R), B = Xo(e, `${T("Boss")} ${E}`, o, [F.outer], c, a[O], L);
    $.push({ id: B, outer: F.outer, slab: O }), u.push({ body: n, kind: "boss", label: T`${Jn(F.outer)}, ${he(R)} mm high, from ${he(a[O])} mm`, parameters: [L], outcome: "rebuilt" });
  }));
  const x = i.map((N) => N.map((O) => O.inner.map(() => !1))), A = [];
  let S = 0, I = 0;
  i.forEach((N, O) => N.forEach((F, D) => F.inner.forEach((z, R) => {
    if (x[O][D][R])
      return;
    x[O][D][R] = !0;
    const L = (te) => {
      for (let ee = 0; ee < i[te].length; ee++) {
        const re = i[te][ee].inner.findIndex((ge, Ae) => !x[te][ee][Ae] && ti(ge, z, s));
        if (re >= 0)
          return [ee, re];
      }
    };
    let B = O;
    for (let te = O + 1; te < l; te++) {
      const ee = L(te);
      if (!ee)
        break;
      x[te][ee[0]][ee[1]] = !0, B = te;
    }
    const j = Nu(z, s), X = B === l - 1 || !_u(j, i[B + 1]), H = O === 0 || !_u(j, i[O - 1]);
    if (!X && !H)
      throw new Error(T`a hollow inside it (${Jn(z)}) opens to no side`);
    const Z = a[O], ae = a[B + 1];
    if (X && H) {
      I++, A.push({ id: Xo(e, `${T("Cut-out")} ${I}`, o, [z], c, Z - ot, ae - Z + 2 * ot), loop: z, slabs: [O, B] }), u.push({ body: n, kind: "cut-out", label: T`${Jn(z)}, through ${he(ae - Z)} mm`, parameters: [], outcome: "rebuilt" });
      return;
    }
    S++;
    const ce = ae - Z, G = Gn(e, r(`pocket${S}_depth`), ce), K = X ? Xo(e, `${T("Pocket")} ${S}`, o, [z], c, ae + ot, `${G} + ${Bs(ot)}`, !0) : Xo(e, `${T("Pocket")} ${S}`, o, [z], c, Z - ot, `${G} + ${Bs(ot)}`);
    A.push({ id: K, loop: z, slabs: [O, B] }), u.push({ body: n, kind: "pocket", label: X ? T`${Jn(z)}, ${he(ce)} mm deep, from the top` : T`${Jn(z)}, ${he(ce)} mm deep, from the bottom`, parameters: [G], outcome: "rebuilt" });
  })));
  const P = (N) => A.some((O) => N.slab >= O.slabs[0] && N.slab <= O.slabs[1] + 1 && Gc(Nu(N.outer, s), O.loop)), C = $.filter((N) => !P(N)), _ = $.filter((N) => P(N));
  let k = Ao(e, T("Base and bosses"), o, "union", [y, ...C.map((N) => N.id)]);
  return A.length && (k = Ao(e, T("Pockets and cut-outs"), o, "subtract", [k, ...A.map((N) => N.id)])), _.length && (k = Ao(e, T("Bosses in pockets"), o, "union", [k, ..._.map((N) => N.id)])), { root: k, features: u };
}
function Iw(e, t, n, o, s, r, i, a, c) {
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
    const b = p[0], g = i.lower(fs(t, u), u, !0), M = e.topology(g), y = [];
    for (const E of p) {
      const x = M.edges.filter((A) => {
        if (!js(A))
          return !1;
        const S = A.points[0], I = A.points[A.points.length - 1];
        if (!cn(_t(pe(I, S)), E.dir, 1e-6))
          return !1;
        const P = (k) => Le(On(k, E.corner, E.dir));
        if (P(S) > c * 10 || P(I) > c * 10)
          return !1;
        const C = we(pe(S, E.corner), E.dir), _ = we(pe(I, E.corner), E.dir);
        return Math.min(Math.max(C, _), E.s1) - Math.max(Math.min(C, _), E.s0) > c;
      });
      if (!x.length)
        throw new Error(T`the edge of a ${E.kind} was not found on the rebuilt part`);
      for (const A of x) {
        const S = na(M, A.index);
        if (!S.reference)
          throw new Error(T`an edge of a ${E.kind} has no stable name on the rebuilt part`);
        y.some((I) => JSON.stringify(I) === JSON.stringify(S.reference)) || y.push(S.reference);
      }
    }
    const w = b.kind === "fillet" ? ++d : ++m, v = Gn(t, a(b.kind === "fillet" ? `fillet${w}_r` : `chamfer${w}_d`), b.size), $ = ye();
    t.nodes[$] = { id: $, name: b.kind === "fillet" ? T`Fillet R${he(b.size)}` : T`Chamfer ${he(b.size)} mm`, color: r, transform: Qe(), kind: "exact-feature", featureVersion: 1, source: u, operation: b.kind, size: v, edges: { references: y } }, u = $, f.push($), h.push({ body: s, kind: b.kind, label: b.kind === "fillet" ? T`R${he(b.size)} mm on ${y.length} edges` : T`${he(b.size)} mm on ${y.length} edges`, parameters: [v], outcome: "rebuilt" });
  }
  return { root: u, ids: f, features: h };
}
function $m(e, t, n, o, s = {}) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new U("invalid-input", T("The STEP file is empty."));
  let r;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    r = e.importStepBodies(t, { maxBodies: Nr });
  } catch (M) {
    throw xl(M);
  }
  const i = n.replace(/\.(step|stp)$/i, "") || "STEP body", a = r.bodies.length, c = new Set(s.usedParameters ?? []), l = { format: "brickwright-cad", version: el, units: "mm", id: ye(), title: i, nodes: {}, roots: [], sketches: {} }, u = {}, f = [], h = [], d = [], m = [], p = /* @__PURE__ */ new Set(), b = Bd(e, t, r.bodies.map(({ solid: M, name: y }) => ({ solid: M, name: y }))), g = [];
  return r.bodies.forEach(({ solid: M, name: y, color: w }, v) => {
    s.progress?.({ phase: "body", done: v, total: a });
    let $ = Tu(y) || (a > 1 ? `${i} ${v + 1}` : i);
    for (let I = 2; p.has($); I++)
      $ = `${Tu(y) || i} (${I})`;
    p.add($);
    const E = a > 1 ? `b${v + 1}_` : "", x = b.of[v] && vl(e.topology(M).faces, b.of[v], Tc(w)), A = x?.color ?? Tc(w) ?? mw;
    b.lost.includes(v) && g.push($);
    let S;
    try {
      S = Aw(e, M, $, A, o, c, E);
    } catch (I) {
      if (Fe(I))
        throw I;
      const P = T`recognising its features failed in the kernel: ${I instanceof Error ? I.message : String(I)}`, C = ye(), _ = e.topology(M).faces.length;
      S = { root: C, nodes: { [C]: { id: C, name: $, color: A, transform: Qe(), kind: "exact-body", bodyVersion: 1, ...Qt(e, M, $) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: $, kind: "imported", label: T("the whole body, as imported"), parameters: [], outcome: "imported", reason: P }], body: { name: $, outcome: "imported", faces: _, leftover: _, reason: P }, exactFeatures: [] };
    }
    if (x?.looks.length) {
      const I = kw(e, S, M, x.looks, o);
      I ? S.nodes = { ...S.nodes, [S.root]: { ...S.nodes[S.root], looks: I } } : g.push($);
    }
    Object.assign(l.nodes, S.nodes), Object.assign(l.sketches, S.sketches), Object.assign(u, S.parameters), f.push(...S.bindings), l.roots.push(S.root), h.push(...S.features), d.push(S.body), m.push(...S.exactFeatures);
  }), s.progress?.({ phase: "body", done: a, total: a }), Object.keys(u).length && (l.parametric = { version: 1, parameters: u, bindings: f }), { fragment: l, report: [...Em(n, h, d), ...g.map((M) => T`${M}: the colours of its faces could not be matched to them, so it has one colour.`)], features: h, bodies: d, exactFeatures: m };
}
function kw(e, t, n, o, s) {
  if (t.nodes[t.root].kind === "exact-body")
    return o.map(([r, i]) => ({ face: nr(t.root, r), color: i }));
  try {
    const r = [];
    for (const [c, l] of o)
      r[c] = l;
    const i = s.lower(fs({ nodes: t.nodes, sketches: t.sketches, parameters: t.parameters, bindings: t.bindings, used: /* @__PURE__ */ new Set() }, t.root), t.root, !0), a = Ld(e, i, n, r);
    return a?.size ? [...a].filter(([c]) => co(c)).slice(0, tr).map(([c, l]) => ({ face: c, color: l })) : void 0;
  } catch (r) {
    if (Fe(r))
      throw r;
    return;
  }
}
function Em(e, t, n) {
  const o = n.filter((a) => a.outcome === "rebuilt").length, s = n.filter((a) => a.outcome === "partial").length, r = [T`Read ${e} into features: ${n.length} bodies, ${o} rebuilt from features, ${s} in part, ${n.length - o - s} as imported.`], i = { base: T("Base"), hole: T("Hole"), pocket: T("Pocket"), "cut-out": T("Cut-out"), boss: T("Boss"), fillet: T("Fillet"), chamfer: T("Chamfer"), imported: T("Imported shape") };
  for (const a of n) {
    const c = a.difference ? T` (volume ${Au(a.difference.volume)}, box ${Au(a.difference.box)} mm, difference ${Number.isNaN(a.difference.mismatch) ? "–" : he(a.difference.mismatch)} mm³)` : "";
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
function Pw(e, t) {
  return gm(no(e, t)).map((n) => ({ through: n.through, plain: n.plain, tip: n.tip, segments: n.segments, rims: n.rims, fill: Pl(e, n), cutter: n.plain && !n.rims.length ? ym(e, n) : Nl(e, n) }));
}
const Nw = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, _w = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function Hc(e, t, n) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new U("invalid-input", T("The STEP file is empty."));
  if (t.byteLength > Ei)
    throw new U("unsupported", T`The STEP file is larger than ${Ei / 1048576} MiB.`);
  let o;
  try {
    o = e.importStepBodies(t, { maxBodies: Nr });
  } catch (a) {
    throw xl(a);
  }
  const s = n.replace(/\.(step|stp)$/i, "") || "STEP body", r = o.bodies.map(({ solid: a, name: c, color: l }, u) => {
    var b, g;
    const f = e.topology(a), h = e.bbox(a), d = e.massProperties(a), m = {}, p = {};
    for (const M of f.faces) {
      const y = m[b = M.surface] ?? (m[b] = { count: 0, areaMm2: 0 });
      y.count++, y.areaMm2 += M.area;
    }
    for (const M of f.edges) {
      const y = p[g = M.curve] ?? (p[g] = { count: 0, lengthMm: 0 });
      y.count++, y.lengthMm += M.length;
    }
    return {
      name: _w(c) || (o.bodies.length > 1 ? `${s} ${u + 1}` : s),
      color: Nw(l),
      valid: e.isValid(a),
      solids: e.solidCount(a),
      volumeMm3: e.volume(a),
      areaMm2: e.area(a),
      bounds: { min: [...h.min], max: [...h.max] },
      centroid: [...d.centroid],
      principalMoments: [...d.principalMoments].sort((M, y) => M - y),
      faces: { total: f.faces.length, bySurface: m, smallestMm2: f.faces.length ? Math.min(...f.faces.map((M) => M.area)) : 0 },
      edges: {
        total: f.edges.length,
        byCurve: p,
        closed: f.edges.filter((M) => M.closed).length,
        free: f.edges.filter((M) => M.faces.length !== 2).length,
        shortestMm: f.edges.length ? Math.min(...f.edges.map((M) => M.length)) : 0
      }
    };
  }), i = new TextDecoder("latin1").decode(t.subarray(0, 64 * 1024));
  return {
    version: Hp,
    file: { name: n, bytes: t.byteLength, sha256: Qc(t), header: Kp(i) },
    bodies: r,
    notes: [...o.notes],
    totals: { volumeMm3: r.reduce((a, c) => a + c.volumeMm3, 0), areaMm2: r.reduce((a, c) => a + c.areaMm2, 0), faces: r.reduce((a, c) => a + c.faces.total, 0), edges: r.reduce((a, c) => a + c.edges.total, 0) },
    disclaimer: T("Evidence from the exact kernel’s reading of the file: measures and topology as read, not a certificate of the design or of the exporting system.")
  };
}
const sn = (e, t = "kernel-failure") => {
  throw new U(t, e);
}, Lu = 64;
function Sm(e, t, n = {}) {
  return e.scope(() => {
    const o = n.name ?? T("Freeform"), s = performance.now(), r = [], i = t.points.length, a = t.points[0]?.length ?? 0;
    (i < 2 || a < (t.closed ? 3 : 2)) && sn(T("A cage needs at least two rows and two columns of points (a tube three columns)."), "invalid-input");
    const c = nh(t);
    c.length > Lu && sn(T`The cage has ${c.length} pieces between its creases; at most ${Lu} are built.`, "unsupported");
    const l = [];
    let u = 0;
    const f = [0, 1, 2].map((y) => Math.max(...t.points.flat().map((w) => w[y])) - Math.min(...t.points.flat().map((w) => w[y]))), h = Math.max(1, ...f);
    for (const [y, w] of c.entries()) {
      const v = e.sheet.nurbs({ degrees: [3, 3], knots: [w.knots[0], w.knots[1]], points: w.points });
      ls(e, `${o} ${y + 1}`, v);
      const $ = e.sheet.nurbsOf(v, 0), E = w.knots[0], x = w.knots[1];
      for (const A of [0, 0.25, 0.5, 0.75, 1])
        for (const S of [0, 0.3, 0.6, 1]) {
          const I = E[0] + (E[E.length - 1] - E[0]) * A, P = x[0] + (x[x.length - 1] - x[0]) * S, C = Bl(w, I, P), _ = Bl({ knots: [$.knots[0], $.knots[1]], points: $.points }, $.knots[0][0] + ($.knots[0][$.knots[0].length - 1] - $.knots[0][0]) * A, $.knots[1][0] + ($.knots[1][$.knots[1].length - 1] - $.knots[1][0]) * S);
          u = Math.max(u, Math.hypot(C[0] - _[0], C[1] - _[1], C[2] - _[2]));
        }
      l.push(v);
    }
    u <= 1e-6 * h || sn(T`${o}: the kernel's surface lies ${u.toPrecision(3)} mm from the cage's. It was not used.`), r.push(T`${c.length} exact NURBS faces; each passes the kernel's checks, and its points lie within ${Math.max(u, 1e-12).toPrecision(2)} mm of the preview's surface.`);
    const d = 1e-4 * h;
    let m = e.sheet.stitch(l, { tolerance: d }), p;
    if (t.closed) {
      if (m.kind !== "sheet")
        return sn(T`${o}: the tube closed without its ends. It was not used.`);
      const y = m.sheet, w = e.sheet.topology(y), v = Kd(w);
      v.length !== 2 && sn(T`${o}: the surface has ${v.length} open loops where a tube has two (its ends). The cage may cross itself.`);
      const $ = v.map((E) => e.sheet.fill([{ body: y, edgeIndices: E }], { tangent: !1 }));
      if ($.forEach((E, x) => {
        try {
          ls(e, `${o} ${T("cap")} ${x + 1}`, E);
        } catch (A) {
          if (!/parallel/i.test(String(A)))
            throw A;
        }
      }), m = e.sheet.stitch([y, ...$], { tolerance: d }), m.kind !== "solid")
        return sn(T`${o}: ${m.report.openEdges} edges stay open after its ends were filled, so it is not a solid. Its cage may cross itself.`);
      p = m.solid, r.push(T`Sewn into one closed solid: ${m.report.sewnEdges} edges sewn, none open, the widest gap ${m.report.maxGap.toPrecision(2)} mm; both ends filled.`);
    } else {
      if (m.kind !== "sheet")
        return sn(T`${o}: the sheet closed on itself. It was not used.`);
      const y = n.thickness ?? 2;
      Math.abs(y) >= 0.2 && Math.abs(y) <= 100 || sn(T("Thicken the sheet by 0.2 to 100 mm."), "invalid-input");
      const w = m.sheet, v = e.sheet.area(w), $ = e.sheet.topology(w).edges.reduce((P, C) => P + (C.faces.length === 1 ? C.length : 0), 0);
      let E = !1;
      try {
        p = e.sheet.thicken(w, y);
      } catch (P) {
        if (!(P instanceof U))
          throw P;
        p = Cw(e, t, y, o, d), E = !0;
      }
      const x = e.volume(p), A = (e.area(p) - $ * Math.abs(y)) / 2, S = A * Math.abs(y), I = E ? 0.08 : 0.02;
      x >= 0.5 * v * Math.abs(y) && x <= 1.5 * v * Math.abs(y) && Math.abs(x - S) <= I * S || sn(T`${o}: a sheet of ${v.toPrecision(6)} mm² thickened by ${Math.abs(y)} mm has ${x.toPrecision(6)} mm³; its surface says ${S.toPrecision(6)} mm³. It was not used.`), r.push(E ? T`Sheet of ${v.toFixed(1)} mm² with creases: the kernel cannot offset it, so the cage was moved by ${Math.abs(y)} mm and the two layers closed by walls (the thickness is close to, not exactly, ${Math.abs(y)} mm): ${x.toFixed(1)} mm³, ${(100 * Math.abs(x - S) / S).toFixed(2)} % from area × thickness.` : T`Sheet of ${v.toFixed(1)} mm² thickened by ${Math.abs(y)} mm (an exact offset): ${x.toFixed(1)} mm³, ${(100 * Math.abs(x - S) / S).toFixed(2)} % from area × thickness.`);
    }
    (!e.isValid(p) || e.solidCount(p) !== 1) && sn(T`${o}: the result is not one valid closed solid. It was not used.`);
    const b = e.volume(p);
    if (rM(e, o, p, b), r.push(T`One valid solid of ${b.toFixed(1)} mm³, the volume its own fine mesh encloses.`), t.closed) {
      const y = Lp(t, 32), w = Math.abs(b - y) / b, v = [0, i - 1].map((x) => {
        const A = t.points[x].map((S) => S[2]);
        return Math.max(...A) - Math.min(...A);
      }), E = 0.01 + Math.max(...v) / Math.max(1e-6, f[2]) * 0.5;
      w <= E || sn(T`${o}: the exact solid has ${b.toFixed(1)} mm³, the preview ${y.toFixed(1)} mm³ (${(w * 100).toFixed(1)} % apart). It was not used.`), r.push(T`The preview with flat ends encloses ${y.toFixed(1)} mm³: ${(w * 100).toFixed(2)} % from the exact volume.`);
    }
    const g = performance.now(), M = Ow(e, p, o);
    return Tr(e, M, o).dispose(), r.push(T`Written as STEP (${Math.round(M.brep.text.length / 1024)} KB) and read back with the same volume, area and box; its display mesh is closed.`), { body: M, kind: t.closed ? "tube" : "sheet", pieces: c.length, checks: r, timing: { buildMs: g - s, checkMs: performance.now() - g } };
  });
}
function Cw(e, t, n, o, s) {
  const r = Bp(t, n), i = [];
  for (const f of [t, r])
    for (const h of nh(f))
      i.push(e.sheet.nurbs({ degrees: [3, 3], knots: [h.knots[0], h.knots[1]], points: h.points }));
  const a = t.points.length, c = t.points[0].length, l = (f) => ({ start: f.points[0], segments: [{ kind: "nurbs", curve: { degree: 3, knots: f.knots, points: f.points } }] });
  for (const [f, h] of [["row", 0], ["row", a - 1], ["column", 0], ["column", c - 1]]) {
    const d = Ul(t, f, h), m = Ul(r, f, h);
    d.forEach((p, b) => i.push(e.sheet.ruled(l(p), l(m[b]))));
  }
  const u = e.sheet.stitch(i, { tolerance: s });
  return u.kind !== "solid" ? sn(T`${o}: the two layers and their walls leave ${u.report.openEdges} edges open, so it is no solid. Thicken it less.`) : u.solid;
}
function Ow(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  i.length > Si && sn(T`${n}: its exact B-rep is larger than ${Si / 1048576} MiB as STEP, so it cannot be stored in the model.`, "unsupported");
  const a = _n(e, t, n, Ya), c = (l) => [l[0], l[1], l[2]];
  return { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: c(r.min), max: c(r.max) }, display: a };
}
const to = 64, Am = 64 * 1024 * 1024, xi = 5e3, Tm = 4e5;
function Im(e, t) {
  let n;
  if (t?.length) {
    n = [...new Set(t)];
    for (const o of n) {
      if (!e.roots.includes(o))
        throw new U("invalid-input", T`Unknown object id: ${o}`);
      const s = e.nodes[o];
      if (Vp(e, o))
        throw new U("invalid-input", Ai(s));
      if (s.reference)
        throw new U("invalid-input", T`${s.name} is a reference body and is never exported or measured.`);
      if (s.role === "hole")
        throw new U("invalid-input", T`${s.name} is a hole body; combine it with a solid first.`);
    }
  } else
    n = Xp(e).filter((o) => !e.nodes[o].reference && e.nodes[o].role !== "hole");
  if (!n.length)
    throw new U("invalid-input", T("The design has no solid bodies to export"));
  if (n.length > to)
    throw new U("invalid-input", T`Exact commands are limited to ${to} bodies.`);
  return n;
}
function En(e, t) {
  const n = /* @__PURE__ */ new Set(), o = (s) => {
    n.has(s) || (n.add(s), us(e.nodes[s]).forEach(o));
  };
  return t.forEach(o), [...n].map((s) => e.nodes[s]);
}
const Fw = (e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), Rw = { rotation: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], translation: [0, 0, 0] };
function Dw(e, t) {
  const n = /* @__PURE__ */ new Map(), o = (s) => [[s[0], s[1], s[2]], [s[3], s[4], s[5]], [s[6], s[7], s[8]]];
  for (const s of t) {
    const r = e.nodes[s];
    if (r?.kind !== "instance" || !t.includes(r.source))
      continue;
    const i = o(Za(e.nodes[r.source].transform.rotation)), a = o(Za(r.transform.rotation)), c = [0, 1, 2].map((h) => [0, 1, 2].map((d) => a[h][0] * i[d][0] + a[h][1] * i[d][1] + a[h][2] * i[d][2])), l = e.nodes[r.source].transform.position, u = r.transform.position, f = [0, 1, 2].map((h) => u[h] - (c[h][0] * l[0] + c[h][1] * l[1] + c[h][2] * l[2]));
    n.set(s, { source: r.source, placement: { rotation: c, translation: f } });
  }
  return n.size ? n : void 0;
}
const Kc = (e) => [0, 1, 2].map((t) => Math.round(e.reduce((n, o) => n + o[t], 0) / e.length * 1e5) / 1e5), km = (e, t) => e[0] - t[0] || e[1] - t[1] || e[2] - t[2];
function Bu(e, t) {
  const n = e.edges.map((s, r) => r);
  if (!t.unsteady)
    return n;
  const o = e.edges.map((s) => Kc(s.points));
  return n.sort((s, r) => km(o[s], o[r]) || e.edges[s].length - e.edges[r].length);
}
function zw(e, t) {
  if (!t.unsteady)
    return e.faces;
  const n = e.faces.map(() => []);
  for (const s of e.edges)
    for (const r of s.faces)
      n[r].push(Kc(s.points));
  const o = n.map((s, r) => s.length ? Kc(s) : [...e.faces[r].point]);
  return e.faces.map((s, r) => r).sort((s, r) => km(o[s], o[r]) || e.faces[s].area - e.faces[r].area).map((s) => e.faces[s]);
}
const Lw = (e, t) => [.../* @__PURE__ */ new Set([...e.keys(), ...t.keys()])].every((n) => e.get(n)?.color === t.get(n)?.color), Bw = (e) => e.length > 0 && e.length <= 1e3 && ![...e].some((t) => t.charCodeAt(0) < 32 || t.charCodeAt(0) === 127);
function Pm(e, t, n = e.maxMemoryBytes) {
  const { kernel: o, kept: s } = qy(e);
  ud(o, t);
  const r = Object.freeze({ ...Uh, smlib: o.version, licence: o.licence }), i = fr(o, void 0, s), a = (l, u) => {
    const f = Ln(l), h = Im(f, u);
    return i.warm(En(f, h)), { doc: f, targets: h };
  }, c = ({ doc: l, targets: u }, f = {}) => ({ doc: l, targets: u, solids: u.map((h) => {
    const d = ha(o, l, h, { ...f, breps: i });
    if (!o.isValid(d))
      throw new U("kernel-failure", T`${l.nodes[h].name}: the exact result is not a valid closed solid.`);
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
          const M = ay(o, b), y = o.massProperties(b), w = o.volume(b);
          return En(d, [m[g]]).some((v) => v.kind === "exact-feature") && uy(o, d.nodes[m[g]].name, b, w), { id: m[g], name: d.nodes[m[g]].name, volume: w, area: o.area(b), bounds: { min: [...M.min], max: [...M.max] }, centroid: [...y.centroid], solids: o.solidCount(b) };
        }) };
      });
    },
    edges(l, u, f = {}) {
      const h = Ln(l), d = [...new Set(u)];
      if (!d.length)
        throw new U("invalid-input", T("Name or select the bodies whose edges to list."));
      if (d.length > to)
        throw new U("invalid-input", T`Exact commands are limited to ${to} bodies.`);
      for (const m of d)
        if (!h.nodes[m] || !h.roots.includes(m) && !Object.values(h.nodes).some((p) => p.kind === "exact-feature" && p.source === m))
          throw new U("invalid-input", T`Unknown object id: ${m}`);
      return i.warm(En(h, d)), { kernel: r, bodies: d.map((m) => o.scope(() => {
        const p = ss(), b = Dt(o, h, m, { named: !0, limits: f.limits, breps: i, notes: p }), g = o.topology(b);
        if (g.edges.length > xi)
          throw new U("unsupported", T`${h.nodes[m].name} has ${g.edges.length} edges, more than ${xi} can be listed. Fillet every edge or a face instead.`);
        const M = Ur(g);
        return { id: m, name: h.nodes[m].name, edges: Bu(g, p).map((y, w) => {
          const v = g.edges[y], $ = M[y];
          return { number: w + 1, curve: v.curve, length: v.length, points: v.points.map((E) => [...E]), ...$.reference ? { reference: $.reference } : { unreferable: $.reason } };
        }) };
      })) };
    },
    edgeCurves(l, u, f, h = {}) {
      const d = Ln(l), [m] = u;
      if (u.length !== 1 || !d.roots.includes(m) || !f?.length)
        throw new U("invalid-input", T("Choose edges that go on from one another."));
      return i.warm(En(d, [m])), { kernel: r, ...o.scope(() => {
        const p = Dt(o, d, m, { named: !0, limits: h.limits, breps: i });
        return { pieces: SM(o, p, Ps(o, d, p, f)) };
      }) };
    },
    meetCurves(l, u, f = {}) {
      const h = Ln(l);
      if (u.length !== 2 || u[0] === u[1] || u.some((d) => !h.roots.includes(d)))
        throw new U("invalid-input", T("Name two bodies."));
      return i.warm(En(h, [...u])), { kernel: r, ...o.scope(() => {
        const [d, m] = u.map((p) => Dt(o, h, p, { named: !0, limits: f.limits, breps: i }));
        return { pieces: EM(o, d, m) };
      }) };
    },
    layCurve(l, u, f, h = {}) {
      const d = Ln(l), [m] = u;
      if (u.length !== 1 || !d.roots.includes(m) || !f || !Array.isArray(f.path?.segments) || !f.path.segments.length || f.path.segments.length > Gp)
        throw new U("invalid-input", T("Name one body and a line to lay onto it."));
      return i.warm(En(d, [m])), { kernel: r, ...o.scope(() => vM(o, Dt(o, d, m, { named: !0, limits: h.limits, breps: i }), f.path, [...f.down])) };
    },
    flatPatterns(l, u, f, h = {}) {
      const { doc: d, targets: m } = a(l, u);
      return { kernel: r, bodies: m.map((p) => o.scope(() => {
        const b = Dt(o, d, p, { named: !0, limits: h.limits, breps: i });
        try {
          return M2(o, d, p, b, f);
        } catch (g) {
          if (Zn(g))
            throw g;
          const M = _d(d, p), y = (x) => {
            try {
              return o.scope(() => {
                const A = Dt(o, d, x, { named: !0, limits: h.limits, breps: i });
                o.sheetMetal.flatPattern(A);
              }), !0;
            } catch (A) {
              if (Zn(A))
                throw A;
              return !1;
            }
          }, w = M.map(y), v = w.lastIndexOf(!0), $ = v >= 0 && v < M.length - 1 ? d.nodes[M[v + 1]] : void 0, E = g instanceof Error ? g.message : String(g);
          throw new U("invalid-input", $ ? T`${d.nodes[p].name} cannot be laid flat since ${$.name}: it changes the sheet in a way that has no flat form. Cut sheet metal with a cut-out (sheetmetal cut), straight through the sheet. (${E})` : T`${d.nodes[p].name} cannot be laid flat: it is not a sheet of one thickness with round bends. (${E})`);
        }
      })) };
    },
    edgeNames(l, u, f = {}) {
      const h = Ln(l);
      return i.warm(En(h, u)), { kernel: r, features: u.map((d) => o.scope(() => {
        const m = h.nodes[d];
        if (m?.kind !== "exact-feature")
          throw new U("invalid-input", T`${d} is not an exact feature`);
        const p = wo(m, h).edges;
        if (!Zc(p))
          return { id: d };
        try {
          const b = ss(), g = Dt(o, h, m.source, { named: !0, limits: f.limits, breps: i, notes: b }), M = p.group ? jp(o.topology(g), p.group, h) : Al(o, h, m, g, p.references, b), y = Ur(o.topology(g));
          return { id: d, references: M.map((w) => y[w].reference) };
        } catch (b) {
          if (Zn(b))
            throw b;
          return { id: d, problem: b instanceof Error ? b.message : String(b) };
        }
      })) };
    },
    featureDisplays(l, u, f = {}) {
      const h = Ln(l), d = u?.length ? [...new Set(u)] : Up(h);
      if (d.length > to)
        throw new U("invalid-input", T`Exact commands are limited to ${to} bodies.`);
      for (const m of d)
        if (h.nodes[m]?.kind !== "exact-feature" && h.nodes[m]?.kind !== "surface" && h.nodes[m]?.kind !== "loft" && h.nodes[m]?.kind !== "code")
          throw new U("invalid-input", T`${m} is not an exact feature`);
      return i.warm(En(h, d)), { kernel: r, features: d.map((m) => o.scope(() => {
        const p = { ...h, nodes: { ...h.nodes, [m]: { ...h.nodes[m], transform: Qe() } } }, b = cM(o, p, m, { solid: (g) => Dt(o, p, g, { limits: f.limits, breps: i }), cache: /* @__PURE__ */ new Map() });
        return b ? { id: m, name: h.nodes[m].name, display: { ...b.display, sourceKey: b.display.sourceKey }, volume: 0, area: b.area } : { id: m, name: h.nodes[m].name, ...Cd(o, h, m, { ...f, breps: i }) };
      })) };
    },
    drawing(l, u, f = {}) {
      const { doc: h, targets: d } = a(l, u);
      return { kernel: r, ...Fd(o, h, d, { limits: f.limits, breps: i, fatal: Zn }) };
    },
    section(l, u, f, h = {}) {
      const { doc: d, targets: m } = a(l, u);
      return { kernel: r, ...nm(o, d, m, f, { limits: h.limits, breps: i, fatal: Zn }) };
    },
    faces(l, u, f = {}, h = !1) {
      const d = Ln(l), m = [...new Set(u)];
      if (!m.length)
        throw new U("invalid-input", T("Name or select the bodies whose faces to list."));
      if (m.length > to)
        throw new U("invalid-input", T`Exact commands are limited to ${to} bodies.`);
      for (const g of m)
        if (!d.roots.includes(g))
          throw new U("invalid-input", T`Unknown object id: ${g}`);
      i.warm(En(d, m));
      const p = { triangles: Tm }, b = (g, M, y) => {
        const w = o.bbox(g), v = fa({ min: [...w.min], max: [...w.max] });
        let $ = Mn(o, g, { tolerance: v, angleDeg: 15, faces: !0 });
        if ($?.bands && $.planarFallbacks && ($ = Mn(o, g, { tolerance: v, angleDeg: 15, bands: !1, faces: !0 })), !$?.faceOf || $.indices.length / 3 > y.triangles)
          return {};
        y.triangles -= $.indices.length / 3;
        const E = new Map(M.map((S, I) => [S.name, I])), A = o.topology(g).faces.map((S) => S.name ? E.get(S.name) ?? -1 : -1);
        return { mesh: { positions: Float32Array.from($.positions), indices: Uint32Array.from($.indices), face: Int32Array.from($.faceOf, (S) => A[S] ?? -1) } };
      };
      return { kernel: r, bodies: m.map((g) => o.scope(() => {
        const M = ss(), y = Dt(o, d, g, { named: !0, limits: f.limits, breps: i, notes: M }), w = /* @__PURE__ */ new Map(), v = o.topology(y), $ = Wd(M);
        let E = 0;
        for (const S of zw(v, M)) {
          if (!S.name || !co(S.name)) {
            E++;
            continue;
          }
          const I = w.get(S.name), P = $(S.name), C = { name: S.name, ...P ? { old: P } : {}, surface: S.surface, area: S.area, point: [...S.point], normal: [...S.normal], ...S.radius !== void 0 ? { radius: S.radius } : {}, ...S.axis ? { axis: { origin: [...S.axis.origin], direction: [...S.axis.direction] } } : {} };
          I ? w.set(S.name, { ...C.area > I.area ? C : I, area: I.area + C.area }) : w.set(S.name, C);
        }
        const x = [...w.values()];
        let A;
        if (v.edges.length <= xi) {
          const S = Ur(v), I = Ur({ faces: v.faces.map((P) => ({ name: P.name && ($(P.name)?.name ?? P.name) })), edges: v.edges }, !0);
          A = Bu(v, M).flatMap((P, C) => {
            const _ = v.edges[P], k = S[P].reference;
            if (!k)
              return [];
            const N = I[P].reference, O = _.faces.map((z) => $(v.faces[z].name)), F = N && O.some(Boolean) ? { name: Ha(N), sure: O.every((z) => !z || z.sure) } : void 0, D = { name: Ha(k), ...F ? { old: F } : {}, number: C + 1, length: _.length };
            if (_.curve === "line" && _.points.length >= 2) {
              const z = _.points[0], R = _.points[_.points.length - 1], L = [R[0] - z[0], R[1] - z[1], R[2] - z[2]], B = Math.hypot(L[0], L[1], L[2]);
              return B > 1e-12 ? [{ ...D, curve: "line", point: [z[0], z[1], z[2]], direction: [L[0] / B, L[1] / B, L[2] / B] }] : [];
            }
            return _.curve === "circle" && _.center && _.axis && _.radius !== void 0 ? [{ ...D, curve: "circle", point: [..._.center], direction: [..._.axis], radius: _.radius }] : [];
          });
        }
        return { id: g, name: d.nodes[g].name, faces: x, ...A ? { edges: A } : {}, unnamed: E, ...h ? b(y, x, p) : {} };
      })) };
    },
    importStep(l, u, f = {}) {
      const h = f.limits?.maxStepImportBytes;
      if (h !== void 0 && l.byteLength > h)
        throw new U("unsupported", Bc(u) ? T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports IGES files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer.` : T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      return Bc(u) ? { kernel: r, ...o.scope(() => um(o, l, u, f.progress)) } : { kernel: r, ...o.scope(() => Ud(o, l, u, f.progress)) };
    },
    importFreecad(l, u, f = {}) {
      const h = f.limits?.maxStepImportBytes;
      if (h !== void 0 && l.byteLength > h)
        throw new U("unsupported", T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports FreeCAD files of up to ${Math.round(h / 1048576)} MiB. Import it on a computer.`);
      const d = o.scope(() => {
        const p = fr(o, Number.MAX_SAFE_INTEGER);
        return dm(o, l, u, { lower: (b, g, M) => {
          const y = Ln(b);
          return p.warm(En(y, [g])), Dt(o, y, g, { named: M, limits: f.limits, breps: p });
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
          if (Zn(p))
            throw p;
        }
      return { kernel: r, fragment: m, report: d.report, steps: d.steps };
    },
    importStepFeatures(l, u, f, h = {}) {
      const d = h.limits?.maxStepImportBytes;
      if (d !== void 0 && l.byteLength > d)
        throw new U("unsupported", T`${u} is ${(l.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(d / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      const m = o.scope(() => {
        const b = fr(o, Number.MAX_SAFE_INTEGER);
        return $m(o, l, u, { lower: (g, M, y) => {
          const w = Ln(g);
          return b.warm(En(w, [M])), Dt(o, w, M, { named: y, limits: h.limits, breps: b });
        } }, { usedParameters: f, progress: h.progress });
      });
      let p = m.fragment;
      if (m.exactFeatures.length)
        try {
          const b = this.featureDisplays(p, m.exactFeatures, h).features;
          p = { ...p, nodes: { ...p.nodes } };
          for (const g of b) {
            const M = p.nodes[g.id];
            M?.kind === "exact-feature" && (p.nodes[g.id] = { ...M, display: g.display });
          }
        } catch (b) {
          if (Zn(b))
            throw b;
        }
      return { kernel: r, fragment: p, report: m.report, features: m.features, bodies: m.bodies };
    },
    stepEvidence(l, u = {}) {
      if ("bytes" in l) {
        const w = u.limits?.maxStepImportBytes;
        if (w !== void 0 && l.bytes.byteLength > w)
          throw new U("unsupported", T`${l.file} is ${(l.bytes.byteLength / 1048576).toFixed(1)} MiB; this device reads STEP files of up to ${Math.round(w / 1048576)} MiB.`);
        return { kernel: r, evidence: o.scope(() => Hc(o, l.bytes, l.file)) };
      }
      const f = this.measure(l.doc, l.ids, u), h = f.bodies.map((w) => {
        const v = this.exportStep(l.doc, [w.id], u).step, $ = new TextEncoder().encode(v);
        return { id: w.id, bytes: $, evidence: o.scope(() => Hc(o, $, w.name + ".step")) };
      });
      for (const w of h)
        if (w.evidence.bodies.length !== 1)
          throw new U("kernel-failure", T`The STEP file read back with ${w.evidence.bodies.length} bodies instead of ${1}.`);
      const d = (l.doc.title.replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g, "-").trim().slice(0, 230) || "design") + ".step", m = new Uint8Array(h.reduce((w, v) => w + v.bytes.byteLength, 0));
      let p = 0;
      for (const w of h)
        m.set(w.bytes, p), p += w.bytes.byteLength;
      const b = h.map((w) => w.evidence.bodies[0]), g = {
        ...h[0].evidence,
        file: { name: d, bytes: m.byteLength, sha256: Qc(m), header: h[0].evidence.file.header },
        bodies: b,
        notes: h.flatMap((w) => w.evidence.notes),
        totals: { volumeMm3: b.reduce((w, v) => w + v.volumeMm3, 0), areaMm2: b.reduce((w, v) => w + v.areaMm2, 0), faces: b.reduce((w, v) => w + v.faces.total, 0), edges: b.reduce((w, v) => w + v.edges.total, 0) }
      }, M = (w, v) => Math.abs(w - v) / Math.max(Math.abs(w), 1e-12), y = f.bodies.map((w, v) => {
        const $ = b[v], E = M(w.volume, $.volumeMm3), x = M(w.area, $.areaMm2);
        return { id: w.id, name: w.name, volumeMm3: w.volume, readVolumeMm3: $.volumeMm3, areaMm2: w.area, readAreaMm2: $.areaMm2, volumeDeviation: E, areaDeviation: x, pass: $.valid && E <= $a && x <= $a };
      });
      return { kernel: r, evidence: { ...g, roundTrip: { tolerance: $a, bodies: y, pass: y.every((w) => w.pass) } } };
    },
    exportStep(l, u, f) {
      const h = a(l, u);
      return o.scope(() => {
        const d = /* @__PURE__ */ new Map(), m = (A, S) => {
          const I = xa(A, S);
          if (![...I.values()].some((_) => _.color))
            return;
          const P = Dt(o, A, S, { named: !0, limits: f?.limits, breps: i }), C = o.topology(P).faces.map((_) => _.name ? I.get(_.name)?.color : void 0);
          if (o.isValid(P))
            return d.set(P, C), P;
        }, { doc: p, targets: b, solids: g } = (() => {
          try {
            const A = c(h, f);
            return { ...A, solids: A.solids.map((S, I) => m(A.doc, A.targets[I]) ?? S) };
          } catch (A) {
            throw A instanceof Os ? new Os(A.bodyName, A.finding, A.wayOut, T("STEP export was stopped; nothing was written.")) : A;
          }
        })(), M = Dw(p, b);
        for (const [A, { source: S }] of M ?? [])
          Lw(xa(p, A), xa(p, S)) || M.delete(A);
        if (g.length > 1 && !M) {
          const A = g.reduce((I, P) => I + o.solidCount(P), 0), S = hl(o).union(g[0], ...g.slice(1));
          if (o.solidCount(S) !== A) {
            for (let I = 0; I < g.length; I++)
              for (let P = I + 1; P < g.length; P++)
                if (o.solidCount(o.union(g[I], g[P])) < o.solidCount(g[I]) + o.solidCount(g[P]))
                  throw new U("unsupported", T`${p.nodes[b[I]].name} and ${p.nodes[b[P]].name} touch or overlap, so one STEP file would merge them. Export them separately or combine them first.`);
            throw new U("unsupported", T("Selected bodies touch or overlap, so one STEP file would merge them. Export them separately or combine them first."));
          }
        }
        const y = b.map((A, S) => {
          const I = { name: p.nodes[A].name, color: Fw(p.nodes[A].color) }, P = M?.get(A);
          return M ? P ? { ...I, solid: g[b.indexOf(P.source)], placement: P.placement } : { ...I, solid: g[S], placement: Rw } : { ...I, solid: g[S] };
        }), w = [...new Set(y.map((A) => A.solid))], { step: v, lost: $ } = I2(o.exportStep(y, b.length > 1 && Bw(p.title) ? { product: p.title } : {}), w.map((A) => {
          const S = d.get(A);
          return { faces: S ? o.topology(A).faces : [], pieces: o.solidCount(A), ...S ? { colours: S } : {} };
        })), E = y.flatMap((A) => $.includes(w.indexOf(A.solid)) ? [A.name] : []), x = new TextEncoder().encode(v).byteLength;
        if (x > Am)
          throw new U("unsupported", T("The STEP file exceeds 64 MiB."));
        return { kernel: r, bodies: b.map((A) => ({ id: A, name: p.nodes[A].name })), step: v, bytes: x, ...E.length ? { plain: E } : {} };
      });
    }
  };
}
let ri;
function Nm(e = {}) {
  const { mesh: t, ...n } = e;
  return ri ?? (ri = Promise.all([fb(n), t ?? import("../dist-BVpnmHMu.js").then((o) => o.createGeometryKernel())]).then(([o, s]) => Pm(o, s), (o) => {
    throw ri = void 0, o;
  })), ri;
}
const Uw = (e) => {
  if (!e.section)
    throw new U("invalid-input", T("Give the section axis and up to five cut positions."));
  return e.section;
}, ii = (e) => {
  const t = e.step?.bytes;
  if (t instanceof Uint8Array)
    return t;
  if (t instanceof ArrayBuffer)
    return new Uint8Array(t);
  throw new U("invalid-input", T("Give the STEP file to import."));
};
function jw(e, t) {
  if (!t.freeform)
    throw new U("invalid-input", T("Give the cage to build."));
  const { cage: n, thickness: o, name: s } = t.freeform, r = Sm(e.kernel, n, { ...o !== void 0 ? { thickness: o } : {}, ...s ? { name: s } : {} });
  return { body: r.body, kind: r.kind, pieces: r.pieces, checks: r.checks, buildMs: r.timing.buildMs, checkMs: r.timing.checkMs };
}
function _m(e, t, n = 0, o = {}) {
  const s = performance.now();
  return { ...t.operation === "measure" ? { operation: "measure", ...e.measure(t.document, t.bodies, o) } : t.operation === "feature-display" ? { operation: "feature-display", ...e.featureDisplays(t.document, t.bodies, o) } : t.operation === "edge-names" ? { operation: "edge-names", ...e.edgeNames(t.document, t.bodies, o) } : t.operation === "flat-pattern" ? { operation: "flat-pattern", ...e.flatPatterns(t.document, t.bodies, t.flat ?? {}, o) } : t.operation === "edges" ? { operation: "edges", ...e.edges(t.document, t.bodies, o) } : t.operation === "drawing" ? { operation: "drawing", ...e.drawing(t.document, t.bodies, o) } : t.operation === "section" ? { operation: "section", ...e.section(t.document, t.bodies, Uw(t), o) } : t.operation === "import-step" || t.operation === "import-iges" ? { operation: t.operation, ...e.importStep(ii(t), t.step.name, o) } : t.operation === "import-freecad" ? { operation: "import-freecad", ...e.importFreecad(ii(t), t.step.name, o) } : t.operation === "import-step-features" ? { operation: "import-step-features", ...e.importStepFeatures(ii(t), t.step.name, Object.keys(t.document.parametric?.parameters ?? {}), o) } : t.operation === "faces" ? { operation: "faces", ...e.faces(t.document, t.bodies, o, t.faceMesh === !0) } : t.operation === "edge-curves" ? { operation: "edge-curves", ...e.edgeCurves(t.document, t.bodies, t.along, o) } : t.operation === "meet-curves" ? { operation: "meet-curves", ...e.meetCurves(t.document, t.bodies, o) } : t.operation === "lay-curve" ? { operation: "lay-curve", ...e.layCurve(t.document, t.bodies, t.curve, o) } : t.operation === "freeform" ? { operation: "freeform", kernel: e.info, ...jw(e, t) } : t.operation === "step-evidence" ? { operation: "step-evidence", ...e.stepEvidence(t.step ? { bytes: ii(t), file: t.step.name } : { doc: t.document, ids: t.bodies }, o) } : { operation: "export-step", ...e.exportStep(t.document, t.bodies, o) }, timing: { loadMs: n, runMs: performance.now() - s, memoryBytes: e.kernel.memory().heap } };
}
function Gw(e = {}) {
  const { limits: t, ...n } = e, o = { ...t && typeof t.maxMemoryBytes == "number" && typeof t.requestTimeoutMs == "number" ? $d(t) : {}, ...n }, s = () => new Error(T("Request cancelled"));
  return {
    async run(r, i) {
      if (i?.aborted)
        throw s();
      const a = performance.now(), c = await Nm(o), l = performance.now();
      if (i?.aborted || (await new Promise((f) => setTimeout(f, 0)), i?.aborted))
        throw s();
      const u = _m(c, r, l - a, { limits: t });
      if (i?.aborted)
        throw s();
      return u;
    }
  };
}
var Kw = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  CURVED_EDGE_WEIGHT: pl,
  CrossCheckError: Os,
  EXACT_KERNEL_ID: Bh,
  EXACT_KERNEL_PACKAGE: zh,
  EXACT_KERNEL_VERSION: Lh,
  EXACT_LIMITS_DESKTOP: Ly,
  EXACT_LIMITS_NONE: By,
  EXACT_LIMITS_TABLET: vd,
  ExactKernelError: U,
  ExactLoweringError: ks,
  IGES_ENTITY_NAMES: am,
  MANY_LOOPS: ad,
  MAX_DRAWING_EDGES: Ac,
  MAX_DRAWING_FACES: Sc,
  MAX_DRAWING_TRIANGLES: ji,
  MAX_EXACT_BODIES: to,
  MAX_IGES_BODIES: Bo,
  MAX_IGES_ENTITIES: Rc,
  MAX_IGES_FACES: Mi,
  MAX_IGES_IMPORT_BYTES: Fc,
  MAX_IGES_INSTANCES: Dc,
  MAX_IGES_POLES: Tn,
  MAX_LISTED_EDGES: xi,
  MAX_PICK_TRIANGLES: Tm,
  MAX_POLYHEDRON_FACES: wc,
  MAX_RECOGNISED_FACES: Uc,
  MAX_SECTION_EDGES: Oc,
  MAX_SECTION_PLANES: em,
  MAX_STEP_BYTES: Am,
  MIN_EXACT_SEGMENTS: Mc,
  buildFreeform: Sm,
  cadScript: zy,
  checkExactFeatureCost: Sd,
  checkedKernel: hl,
  compareSolids: hn,
  compareWithMesh: hd,
  createBrepCache: fr,
  createExactBackend: Nm,
  createExactBackendFromKernel: Pm,
  createInThreadExactHost: Gw,
  detectGridCreases: Vd,
  displayMesh: bc,
  displayTessellation: _n,
  drawingMeshTolerance: fa,
  evaluateCadScript: Dy,
  exactDrawingBody: Od,
  exactDrawingData: Fd,
  exactFeatureCost: Ed,
  exactFeatureDisplay: Cd,
  exactGuardSeconds: xd,
  exactKernelIdentity: Uh,
  exactKernelOptions: $d,
  exactSectionData: nm,
  exactTargets: Im,
  faceNotes: ss,
  facewiseMesh: Mn,
  featureEdges: Al,
  guardKernel: ud,
  igesToStep: lm,
  importFreecadFile: dm,
  importIgesBodies: um,
  importStepBodies: Ud,
  importStepFeatures: $m,
  isFatalExactError: Zn,
  isGuarded: ry,
  isIgesFileName: Bc,
  lowerCodeShape: so,
  lowerDocumentBody: ha,
  lowerDocumentNode: Dt,
  readIges: sm,
  readStoredBody: Tr,
  resolveExactLimits: Uy,
  resolveFeatureEdges: Ps,
  revolveProfile: dl,
  runExactRequest: _m,
  sectionEdges: tm,
  sketchProfile: xs,
  stepFeatureReport: Em,
  stepFileEvidence: Hc,
  stepHoles: Pw,
  storedBody: Qt,
  triangulatePolygon: ld
});
export {
  Hw as a,
  Jp as b,
  Pn as c,
  n1 as d,
  Kw as e,
  l1 as i,
  b1 as p,
  oa as r,
  i1 as s
};
