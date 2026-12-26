var Fl = Object.defineProperty;
var Bl = (e, t, n) => t in e ? Fl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Fe = (e, t, n) => Bl(e, typeof t != "symbol" ? t + "" : t, n);
import { u as Pt, t as h, C as Bt, E as Mi, P as $i, H as ki, R as $o, F as Ht, N as qo, G as hn, J as ic, K as ac, L as ht, O as ws, Q as Yo, T as Fn, U as Wr, V as Ur, W as cc, X as zl, Y as ke, Z as Ul, _ as Vl, $ as vi, a0 as zs, a1 as Jl, a2 as Si, a3 as Ei, a4 as Xr, a5 as Ai, a6 as Ci, a7 as lc, a8 as Ii, a9 as Us, aa as Kl, ab as kn, ac as Oi, ad as ko, ae as ql, af as xs, ag as uc, ah as vo, ai as Yl, aj as ji, ak as Gl, al as Di, am as fc, an as Wl, ao as Xl, ap as Hl, aq as Zl, v as mr, ar as Ni, as as Ql, at as So, au as Ti, av as _i, aw as eu, ax as tu, ay as nu, az as ru, aA as su, aB as ou, aC as iu, aD as dc, aE as hc, aF as Rn, aG as au, aH as cu, aI as lu, aJ as uu, aK as er, aL as fu, aM as Tr, aN as Go, aO as Wo, aP as Ms, aQ as Xo, aR as du, aS as hu, aT as mu, aU as pu, aV as gu, aW as mc, aX as bu, aY as yu, aZ as wu, a_ as xu, a$ as Mu, b0 as $u, b1 as ku, b2 as vu, b3 as Su, b4 as Eu, b5 as Hr, b6 as pc, b7 as gc, b8 as Au, b9 as Pi, ba as Cu, bb as Iu, bc as Ri, bd as bc, be as an, bf as Li, bg as Ou, bh as Fi, bi as tr, bj as ju, bk as Du, bl as Nu, bm as yc, bn as wc, bo as xc, bp as Mc, bq as $c, br as ct, bs as Bi, bt as Tu, bu as Zr, bv as _u, bw as zi, bx as Eo, by as Pu, bz as Vs, bA as Ui, bB as Ru, bC as Lu, bD as kc, bE as Vr, bF as vc, bG as Fu, bH as Vi, bI as Ji, bJ as Ki, bK as Bu, bL as qi, bM as fs, bN as Sc, bO as Ao, bP as Ec, bQ as Ac, bR as zu, bS as Sr, bT as Yi, bU as Gi, bV as Wi, bW as Xi, bX as Hi, bY as Zi, bZ as Qi, b_ as Uu, b$ as Vu, c0 as Ju, c1 as Ku, c2 as qu, c3 as Js, c4 as Yu, c5 as ea, c6 as Gu, c7 as ta, c8 as na, c9 as ra, ca as Wu, cb as sa, cc as oa, cd as ia, ce as aa, cf as Xu, cg as Hu, ch as Zu, ci as Qu, cj as ca, ck as ef, cl as la, cm as ua, cn as fa, co as tf, cp as nf, cq as rf, cr as sf, cs as of, ct as $s, cu as af, cv as cf, cw as lf, cx as uf, cy as ff, cz as df, cA as hf, cB as mf, cC as pf, cD as gf, cE as bf, cF as yf, cG as wf, cH as xf, cI as Cc, cJ as Ic, cK as Mf, cL as $f, cM as kf, cN as vf, cO as Sf, cP as Ef, cQ as Af, cR as Cf, cS as If, cT as Of, cU as jf, cV as Oc, cW as jc, cX as Df, cY as Nf, cZ as Tf, c_ as _f, c$ as Pf, d0 as Rf, d1 as xr, d2 as gr, d3 as ds, d4 as Dc, d5 as Ho, d6 as _r, d7 as da, d8 as Lf, d9 as Ff, da as Bf, db as zf, dc as Uf, dd as Qt, de as Mr, df as Nc, dg as Vf, dh as Jf, di as Kf, dj as qf, dk as Tc, dl as Zo, w as Yf, k as Gf, dm as Zt, dn as Wf, dp as Kt, dq as Xf, dr as ha, ds as _c, dt as Pc, du as _t, dv as Hf, dw as En, dx as Co, dy as Zf, dz as Qf, dA as Ks, dB as Rr, dC as ed, dD as td, dE as nd, dF as rd, dG as sd, q as ma } from "./geometry.worker-PtO-K-kY.js";
import { dH as Xp, dI as Hp, dJ as Zp, dK as Qp, dL as e0, dM as t0, dN as n0, dO as r0, dP as s0, a as o0, d as i0, S as a0, c as c0, e as l0, dQ as u0, b as f0, dR as d0, dS as h0, dT as m0, dU as p0, dV as g0, dW as b0, dX as y0, dY as w0, n as x0, dZ as M0, d_ as $0, d$ as k0, e0 as v0, e1 as S0, e2 as E0, e3 as A0, e4 as C0, e5 as I0, e6 as O0, e7 as j0 } from "./geometry.worker-PtO-K-kY.js";
import { D as N0, P as T0, T as _0, b as P0, c as R0 } from "./printability-DsQLrhhU.js";
import { t as od, b as Io, a as id, m as Rc, S as ad, c as cd, w as ld, n as ud } from "./mesh-repair-SLRul77O.js";
import { r as F0 } from "./mesh-repair-SLRul77O.js";
import { inspectBodies as Qo, massProperties as ei } from "./inspect-CDuJrYz-.js";
import { exportMeshIssues as z0, formatExportMeshIssues as U0, symmetricEigen as V0 } from "./inspect-CDuJrYz-.js";
import { MAX_MANUFACTURING_FINDINGS as K0, checkManufacturing as q0 } from "./manufacturing-CvgLdCwB.js";
import { inspectSurfaceBlends as G0 } from "./blends-g8FsooMk.js";
import { MAX_OVERLAP_BODIES as X0, materialMeasures as H0 } from "./materials-CN9CC_pL.js";
import { checkMechanism as Q0, overlapsInPose as eg } from "./mechanism-DFxp3OIk.js";
import { b as fd } from "./exact/index-DbgDWBN3.js";
import { c as ng, i as rg, a as sg, p as og, r as ig, s as ag, d as cg } from "./exact/index-DbgDWBN3.js";
import { measureDesign as ug } from "./design-measure-CLUzIN7I.js";
import { D as dg, b as hg, r as mg } from "./booklet-BvjKQCOG.js";
const dd = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]), At = (e) => !!e && typeof e == "object" && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
function Ke(e) {
  throw new Error(`Invalid session command: ${e}`);
}
const qn = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(e) && !dd.has(e);
function ln(e, t) {
  Object.keys(e).some((n) => !t.includes(n)) && Ke("unsupported property");
}
function pa(e) {
  (!Array.isArray(e) || e.length > 2e3 || !Array.from(e).every(qn) || new Set(e).size !== e.length) && Ke("expected distinct object identifiers");
}
function hd(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  function s(r) {
    if (!(r === null || typeof r == "string" || typeof r == "boolean")) {
      if (typeof r == "number") {
        Number.isFinite(r) || Ke("numbers must be finite");
        return;
      }
      !Array.isArray(r) && !At(r) && Ke("values must be JSON data"), n.push({ value: r });
    }
  }
  for (s(e); n.length; ) {
    const r = n.pop();
    if (r.exit) {
      t.delete(r.value);
      continue;
    }
    t.has(r.value) && Ke("values must not be cyclic"), t.add(r.value), n.push({ value: r.value, exit: !0 });
    for (const o of Array.isArray(r.value) ? r.value : Object.values(r.value))
      s(o);
  }
}
function ga(e) {
  (!At(e) || typeof e.present != "boolean") && Ke("expected a before/after value"), ln(e, e.present ? ["present", "value"] : ["present"]), e.present && (Object.hasOwn(e, "value") || Ke("missing value"), hd(e.value));
}
const Lc = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,96}$/.test(e);
function ba(e) {
  (!Array.isArray(e) || e.length > 2e3) && Ke("expected joint relationships");
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    At(n) || Ke("expected joint relationship"), ln(n, ["id", "bodyA", "bodyB"]), (!Lc(n.id) || t.has(n.id) || !qn(n.bodyA) || !qn(n.bodyB) || n.bodyA === n.bodyB) && Ke("invalid joint relationship"), t.add(n.id);
}
const md = /^[A-Za-z0-9@][A-Za-z0-9@/._+-]{0,127}$/;
function Fc(e) {
  At(e) || Ke("expected kernel identity"), ln(e, ["id", "package", "version"]), [e.id, e.package, e.version].every((t) => typeof t == "string" && md.test(t)) || Ke("invalid kernel identity");
}
function pd(e) {
  if (At(e) || Ke("expected command context"), ln(e, ["sketchJoints", "bodyOperations", "kernel"]), e.sketchJoints === void 0 && e.bodyOperations === void 0 && e.kernel === void 0 && Ke("expected command read dependencies"), e.kernel !== void 0 && Fc(e.kernel), e.sketchJoints !== void 0) {
    (!Array.isArray(e.sketchJoints) || !e.sketchJoints.length || e.sketchJoints.length > 256) && Ke("expected sketch joint context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.sketchJoints)
      At(n) || Ke("expected sketch joint context"), ln(n, ["sketchId", "joints"]), (!qn(n.sketchId) || t.has(n.sketchId)) && Ke("expected distinct sketch identifiers"), t.add(n.sketchId), ba(n.joints);
  }
  if (e.bodyOperations !== void 0) {
    (!Array.isArray(e.bodyOperations) || !e.bodyOperations.length || e.bodyOperations.length > 2e3) && Ke("expected body operation context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.bodyOperations) {
      At(n) || Ke("expected body operation context"), ln(n, ["bodyId", "kind", "joints", "tracers"]), (!qn(n.bodyId) || t.has(n.bodyId) || n.kind !== "mirror" && n.kind !== "pattern") && Ke("expected distinct body operation identifiers"), t.add(n.bodyId), ba(n.joints), (!Array.isArray(n.tracers) || n.tracers.length > 32) && Ke("expected tracer relationships");
      const s = /* @__PURE__ */ new Set();
      for (const r of n.tracers)
        At(r) || Ke("expected tracer relationship"), ln(r, ["id", "bodyId"]), (!Lc(r.id) || s.has(r.id) || !qn(r.bodyId)) && Ke("invalid tracer relationship"), s.add(r.id);
    }
  }
}
function ks(e) {
  if ((!At(e) || e.version !== 1) && Ke("unsupported command version"), e.kind === "undo" || e.kind === "redo")
    return ln(e, ["version", "kind"]), { version: 1, kind: e.kind };
  if (e.kind === "select")
    return ln(e, ["version", "kind", "ids"]), pa(e.ids), { version: 1, kind: "select", ids: [...e.ids] };
  e.kind !== "apply" && Ke("unknown command kind"), ln(e, ["version", "kind", "projectId", "label", "changes", "selection", "context"]), (!qn(e.projectId) || typeof e.label != "string") && Ke("missing project identity or label"), pa(e.selection), e.context !== void 0 && pd(e.context), (!Array.isArray(e.changes) || !e.changes.length) && Ke("expected document changes");
  const t = [];
  for (const r of e.changes) {
    At(r) || Ke("expected a property change"), ln(r, ["path", "before", "after"]);
    const o = r.path;
    (!Array.isArray(o) || !o.length || o.length > 128 || !Array.from(o).every((i) => typeof i == "string")) && Ke("invalid property path"), o[0] === "id" && Ke("commands must preserve the project identity"), ga(r.before), ga(r.after), bn(r.before, r.after) && Ke("empty property change"), t.push(o);
  }
  const n = t.map((r) => JSON.stringify(r)).sort();
  new Set(n).size !== n.length && Ke("duplicate property path");
  const s = new Set(n);
  for (const r of t)
    for (let o = 1; o < r.length; o++)
      s.has(JSON.stringify(r.slice(0, o))) && Ke("overlapping property paths");
  return structuredClone(e);
}
function gd(e) {
  const t = ks(e);
  return t.kind === "undo" || t.kind === "redo" ? t.kind : t.kind === "select" ? `select ${JSON.stringify(t.ids)}` : `apply ${JSON.stringify(t)}`;
}
function bd(e) {
  const t = /^(\S+)(?:\s+([\s\S]*))?$/.exec(e.trim());
  t || Ke("expected a command");
  const n = t[1].toLowerCase(), s = t[2];
  if (n === "undo" || n === "redo")
    return s && Ke(`${n} does not accept arguments`), { version: 1, kind: n };
  n !== "apply" && n !== "select" && Ke("expected apply, select, undo or redo"), s || Ke("missing JSON arguments");
  let r;
  try {
    r = JSON.parse(s);
  } catch {
    Ke("malformed JSON arguments");
  }
  if (n === "select")
    return ks({ version: 1, kind: "select", ids: r });
  const o = ks(r);
  return o.kind !== "apply" && Ke("apply requires a document command"), o;
}
const Bc = (e) => JSON.parse(JSON.stringify(e)), ya = (e) => e === void 0 ? { present: !1 } : { present: !0, value: Bc(e) };
function bn(e, t) {
  if (e === t)
    return !0;
  const n = (a) => typeof a == "number" && !Number.isFinite(a) ? null : a && typeof a == "object" && !Array.isArray(a) && !At(a) ? Bc(a) : a, s = n(e), r = n(t);
  if (s === r)
    return !0;
  if (Array.isArray(s) || Array.isArray(r)) {
    if (!Array.isArray(s) || !Array.isArray(r) || s.length !== r.length)
      return !1;
    for (let a = 0; a < s.length; a++)
      if (!bn(s[a] === void 0 ? null : s[a], r[a] === void 0 ? null : r[a]))
        return !1;
    return !0;
  }
  if (!At(s) || !At(r))
    return !1;
  const o = Object.keys(s).filter((a) => s[a] !== void 0), i = Object.keys(r).filter((a) => r[a] !== void 0);
  return o.length === i.length && o.every((a) => Object.hasOwn(r, a) && bn(s[a], r[a]));
}
function zc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function s(r) {
    if (n.has(r))
      return n.get(r);
    const o = e.nodes[r], i = !!o && (o.kind === "extrusion" || o.kind === "revolution" ? o.sketchId === t : Pt(o).some(s));
    return n.set(r, i), i;
  }
  return (e.joints ?? []).filter((r) => s(r.bodyA) || s(r.bodyB)).map(({ id: r, bodyA: o, bodyB: i }) => ({ id: r, bodyA: o, bodyB: i })).sort((r, o) => r.id < o.id ? -1 : r.id > o.id ? 1 : 0);
}
function Uc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function s(o) {
    if (n.has(o))
      return n.get(o);
    const i = o === t || Pt(e.nodes[o]).some(s);
    return n.set(o, i), i;
  }
  const r = (o, i) => o.id < i.id ? -1 : o.id > i.id ? 1 : 0;
  return {
    joints: (e.joints ?? []).filter((o) => s(o.bodyA) || s(o.bodyB)).map(({ id: o, bodyA: i, bodyB: a }) => ({ id: o, bodyA: i, bodyB: a })).sort(r),
    tracers: (e.tracers ?? []).filter((o) => s(o.bodyId)).map(({ id: o, bodyId: i }) => ({ id: o, bodyId: i })).sort(r)
  };
}
function wa(e) {
  if (e?.kind === "mirror")
    return { kind: e.kind, source: e.source, plane: e.plane, offset: e.offset };
  if (e?.kind === "pattern")
    return { kind: e.kind, source: e.source, pattern: e.pattern };
}
function yd(e, t, n, s, r) {
  e.id !== t.id && Ke("commands must preserve the project identity");
  const o = [];
  function i(d, x, w) {
    if (!bn(d, x)) {
      if (At(d) && At(x) && w.length < 128) {
        for (const E of /* @__PURE__ */ new Set([...Object.keys(d), ...Object.keys(x)]))
          i(Object.hasOwn(d, E) ? d[E] : void 0, Object.hasOwn(x, E) ? x[E] : void 0, [...w, E]);
        return;
      }
      o.push({ path: w, before: ya(d), after: ya(x) });
    }
  }
  i(e, t, []);
  const a = Object.entries(e.sketches ?? {}).filter(([d, x]) => !bn(x, t.sketches?.[d])).map(([d]) => ({ sketchId: d, joints: zc(e, d) })), c = Object.values(e.nodes).flatMap((d) => d.kind !== "mirror" && d.kind !== "pattern" || bn(wa(d), wa(t.nodes[d.id])) ? [] : [{ bodyId: d.id, kind: d.kind, ...Uc(e, d.id) }]);
  return {
    version: 1,
    kind: "apply",
    projectId: e.id,
    label: n,
    changes: o,
    selection: [...s],
    ...a.length || c.length || r ? { context: {
      ...a.length ? { sketchJoints: a } : {},
      ...c.length ? { bodyOperations: c } : {},
      ...r ? { kernel: { id: r.id, package: r.package, version: r.version } } : {}
    } } : {}
  };
}
function xa(e, t) {
  let n = e;
  for (const s of t.slice(0, -1)) {
    if (!At(n) || !Object.hasOwn(n, s))
      throw new Error(`Recorded command is stale at ${t.join(".")}`);
    n = n[s];
  }
  if (!At(n))
    throw new Error(`Recorded command is stale at ${t.join(".")}`);
  return { parent: n, key: t[t.length - 1] };
}
function wd(e, t = {}) {
  const n = e.context?.kernel;
  if (!n)
    return;
  const s = (t.kernels ?? []).find((r) => r.id === n.id && r.package === n.package);
  if (!s)
    throw new Error(`Recorded command was built with the ${n.id} kernel (${n.package} ${n.version}), which this host does not provide`);
  if (s.version !== n.version)
    throw new Error(`Recorded command is stale: it was built with ${n.package} ${n.version}, but this host has ${s.version}`);
}
function xd(e, t, n = {}) {
  if (t.projectId !== e.id)
    throw new Error("Recorded command belongs to a different project");
  wd(t, n);
  for (const r of t.context?.sketchJoints ?? [])
    if (!e.sketches || !Object.hasOwn(e.sketches, r.sketchId) || !bn(zc(e, r.sketchId), r.joints))
      throw new Error(`Recorded command is stale: joint relationships changed for sketch ${r.sketchId}`);
  for (const r of t.context?.bodyOperations ?? [])
    if (e.nodes[r.bodyId]?.kind !== r.kind || !bn(Uc(e, r.bodyId), { joints: r.joints, tracers: r.tracers }))
      throw new Error(`Recorded command is stale: joint or tracer relationships changed for ${r.kind} ${r.bodyId}`);
  for (const r of t.changes) {
    const { parent: o, key: i } = xa(e, r.path), a = Object.hasOwn(o, i) ? o[i] : void 0;
    if (r.before.present ? a === void 0 || !bn(a, r.before.value) : a !== void 0)
      throw new Error(`Recorded command is stale at ${r.path.join(".")}`);
  }
  const s = structuredClone(e);
  for (const r of t.changes) {
    const { parent: o, key: i } = xa(s, r.path);
    r.after.present ? Object.defineProperty(o, i, { value: structuredClone(r.after.value), enumerable: !0, writable: !0, configurable: !0 }) : delete o[i];
  }
  return s.id !== e.id && Ke("commands must preserve the project identity"), (!At(s.nodes) || !t.selection.every((r) => Object.hasOwn(s.nodes, r))) && Ke("selection refers to a missing object"), s;
}
function Ma(e, t) {
  const n = gd(e);
  function s(r) {
    if (!(!r || typeof r != "object" || Object.isFrozen(r))) {
      Object.freeze(r);
      for (const o of Object.values(r))
        s(o);
    }
  }
  return s(e), Object.freeze({ command: e, text: n, summary: t });
}
const $a = 1e4, qs = (e, t) => `${Math.round(e * $a)},${Math.round(t * $a)}`, Lr = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function ka(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const [s, r] = e[n], [o, i] = e[(n + 1) % e.length];
    t += s * i - o * r;
  }
  return 0.5 * t;
}
function Md(e, t = 1e-3) {
  const n = e.map(([r, o]) => [Lr(r), Lr(o)]);
  let s = !0;
  for (; s && n.length > 3; ) {
    s = !1;
    for (let r = 0; r < n.length; r++) {
      const o = n[(r - 1 + n.length) % n.length], i = n[r], a = n[(r + 1) % n.length], c = a[0] - o[0], d = a[1] - o[1], x = Math.hypot(c, d);
      if (x < 1e-9) {
        n.splice(r, 1), s = !0;
        break;
      }
      if (Math.abs((i[0] - o[0]) * d - (i[1] - o[1]) * c) / x <= t) {
        n.splice(r, 1), s = !0;
        break;
      }
    }
  }
  return n;
}
function $d(e, t) {
  if (e.length < 12 || t.length < 12 || t.length % 3 !== 0)
    throw new Error(h("This mesh has too few triangles to convert to a solid."));
  let n = 1 / 0, s = -1 / 0;
  for (let N = 2; N < e.length; N += 3) {
    const C = e[N];
    C < n && (n = C), C > s && (s = C);
  }
  const r = s - n;
  if (!(r >= 0.05 && r <= 1e5))
    throw new Error(h("This mesh is too flat or out of range to convert to an extrusion solid."));
  const o = Math.max(1e-3, r * 1e-4), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let c = 0, d = 0, x = 0;
  const w = (N, C) => {
    const _ = `${C}|${N}`, B = a.get(_) ?? 0;
    if (B > 0)
      B === 1 ? a.delete(_) : a.set(_, B - 1);
    else {
      const A = `${N}|${C}`;
      a.set(A, (a.get(A) ?? 0) + 1);
    }
  };
  for (let N = 0; N < t.length; N += 3) {
    const C = t[N] * 3, _ = t[N + 1] * 3, B = t[N + 2] * 3, A = e[C], D = e[C + 1], Z = e[C + 2], ee = e[_], H = e[_ + 1], W = e[_ + 2], X = e[B], te = e[B + 1], ie = e[B + 2], le = ee - A, ce = H - D, ue = W - Z, l = X - A, p = te - D, f = ie - Z, u = ce * f - ue * p, y = ue * l - le * f, $ = le * p - ce * l, T = Math.hypot(u, y, $);
    if (T < 1e-10)
      continue;
    const q = $ / T;
    if (q > 0.995 && Math.abs(Z - s) <= o && Math.abs(W - s) <= o && Math.abs(ie - s) <= o) {
      c++;
      const F = qs(A, D), G = qs(ee, H), K = qs(X, te);
      i.has(F) || i.set(F, [A, D]), i.has(G) || i.set(G, [ee, H]), i.has(K) || i.set(K, [X, te]), F !== G && w(F, G), G !== K && w(G, K), K !== F && w(K, F);
    } else if (q < -0.995 && Math.abs(Z - n) <= o && Math.abs(W - n) <= o && Math.abs(ie - n) <= o)
      d++;
    else if (Math.abs(q) < 0.02)
      x++;
    else
      throw new Error(h("This mesh is not a flat Z-extrusion (prismatic shape) and cannot be converted automatically."));
  }
  if (!c || !d || !x)
    throw new Error(h("This mesh is missing top, bottom, or side walls needed for prismatic conversion."));
  const E = /* @__PURE__ */ new Map();
  for (const [N, C] of a) {
    const [_, B] = N.split("|");
    for (let A = 0; A < C; A++) {
      const D = E.get(_);
      D ? D.push(B) : E.set(_, [B]);
    }
  }
  const k = [];
  for (; E.size; ) {
    const N = E.keys().next().value, C = [N];
    let _ = N;
    for (let A = 0; A < 4096; A++) {
      const D = E.get(_);
      if (!D || !D.length)
        throw new Error(h("The mesh top boundary is not closed and cannot be converted to an extrusion solid."));
      const Z = D.pop();
      if (D.length || E.delete(_), Z === N)
        break;
      C.push(Z), _ = Z;
    }
    if (C.length < 3)
      continue;
    const B = Md(C.map((A) => i.get(A)));
    B.length >= 3 && k.push(B);
  }
  const b = k.filter((N) => ka(N) > 1e-6), P = k.filter((N) => ka(N) < -1e-6);
  if (b.length !== 1)
    throw new Error(h("Prismatic conversion currently supports meshes with a single outer contour."));
  if (P.length > 15)
    throw new Error(h("Prismatic conversion supports at most 15 interior holes."));
  if (b[0].length > 256 || P.some((N) => N.length > 256))
    throw new Error(h("The extracted 2D contour exceeds 256 corners."));
  return { zMin: Lr(n), zMax: Lr(s), height: Lr(r), outer: b[0], holes: P };
}
const Ys = /* @__PURE__ */ new WeakMap();
function Kn(e) {
  if (Ys.has(e))
    return Ys.get(e);
  let t;
  try {
    const n = Ht(e);
    t = { loft: n.usesLoft, smooth: n.usesSmoothLoft, pairing: n.usesLoftPairing, sweep: n.usesSweep, path: n.usesPath, helix: n.usesHelix, rib: n.usesRib };
  } catch {
    t = void 0;
  }
  return t !== void 0 && Object.isFrozen(e) && Ys.set(e, t), t;
}
function Vc(e) {
  return Kn(e)?.loft;
}
function Jc(e) {
  return Kn(e)?.smooth;
}
function Kc(e) {
  return Kn(e)?.pairing;
}
function qc(e) {
  return e.version === 1 && Vc(e) === !0;
}
function kd(e, t) {
  let n = !1, s = !1, r = !1, o = !1, i = !1, a = !1, c = !1;
  for (const [d, x] of Object.entries(t.nodes)) {
    if (x.kind !== "code")
      continue;
    s || (s = Jc(x.program) === !0), r || (r = Kc(x.program) === !0), o || (o = Kn(x.program)?.sweep === !0), i || (i = Kn(x.program)?.path === !0), a || (a = Kn(x.program)?.helix === !0), c || (c = Kn(x.program)?.rib === !0);
    const w = e.nodes[d], E = w?.kind === "code" ? w.program : void 0;
    if (E && (E === x.program || Bt(E, x.program))) {
      n || (n = x.program.version === 2);
      continue;
    }
    let k = x.program.version;
    E && k === 1 && !qc(E) && (k = 2), k === 2 && Vc(x.program) === !1 && (k = 1), k !== x.program.version && (t.nodes[d] = { ...x, program: { ...x.program, version: k } }), n || (n = k === 2);
  }
  n && t.version < 42 && (t.version = 42), s && t.version < 43 && (t.version = 43), r && t.version < 46 && (t.version = 46), o && t.version < Mi && (t.version = Mi), i && t.version < $i && (t.version = $i), a && t.version < ki && (t.version = ki), c && t.version < $o && (t.version = $o);
}
function Oo(e) {
  if (e) {
    if (e.kind === "boolean")
      return e.inputs[0];
    if (e.kind === "exact-feature" || e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib")
      return e.source;
  }
}
function vs(e, t) {
  const n = [];
  for (let s = t, r = 0; !e.roots.includes(s) && r < 64; r++) {
    const o = Object.values(e.nodes).find((i) => Pt(i).includes(s));
    if (!o)
      break;
    n.push(o.id), s = o.id;
  }
  return n;
}
function vd(e, t, n, s = 0) {
  const r = structuredClone(e), o = r.nodes[t];
  if (!o)
    throw new Error(h`Step not found: ${t}`);
  const i = o.kind === "boolean" ? o.inputs[s] : Oo(o);
  if (i) {
    const d = n(i);
    return r.nodes[d.id] = d, o.kind === "boolean" ? o.inputs = o.inputs.map((x, w) => w === s ? d.id : x) : (o.kind === "exact-feature" || o.kind === "mirror" || o.kind === "pattern" || o.kind === "split" || o.kind === "rib") && (o.source = d.id), { document: r, insertedId: d.id, downstream: [t, ...vs(r, t)] };
  }
  const a = n(t);
  r.nodes[a.id] = a;
  const c = Object.values(r.nodes).find((d) => d.id !== a.id && Pt(d).includes(t));
  return c ? (c.kind === "boolean" ? c.inputs = c.inputs.map((d) => d === t ? a.id : d) : c.kind === "exact-feature" ? (c.source === t && (c.source = a.id), c.others && (c.others = c.others.map((d) => d === t ? a.id : d))) : (c.kind === "mirror" || c.kind === "pattern" || c.kind === "split" || c.kind === "rib") && c.source === t && (c.source = a.id), { document: r, insertedId: a.id, downstream: [c.id, ...vs(r, c.id)] }) : (r.roots = r.roots.map((d) => d === t ? a.id : d), { document: r, insertedId: a.id, downstream: [] });
}
function Yc(e) {
  return e ? e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib" || e.kind === "exact-feature" && !e.others?.length : !1;
}
function jo(e, t) {
  const n = [], s = /* @__PURE__ */ new Set();
  for (let r = t; r !== void 0 && e.nodes[r] && !s.has(r); r = Oo(e.nodes[r]))
    s.add(r), n.unshift(r);
  for (; ; ) {
    const r = n[n.length - 1], o = Object.values(e.nodes).find((i) => Oo(i) === r && !s.has(i.id));
    if (!o)
      return n;
    s.add(o.id), n.push(o.id);
  }
}
function ti(e, t) {
  const n = jo(e, t), s = n.indexOf(t), r = (a) => a > 0 && a < n.length && Yc(e.nodes[n[a]]);
  if (!r(s))
    return;
  let o = s, i = s;
  for (; r(o - 1); )
    o--;
  for (; r(i + 1); )
    i++;
  return { from: s, first: o, last: i };
}
const Sd = /* @__PURE__ */ new Set(["positionX", "positionY", "positionZ", "rotationX", "rotationY", "rotationZ", "scaleX", "scaleY", "scaleZ"]), Ed = ["transform", "color", "finish", "physics", "role", "reference"];
function Gc(e, t, n) {
  if (!e.nodes[t])
    throw new Error(h`Step not found: ${t}`);
  const s = ti(e, t);
  if (!s)
    throw new Error(h("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  if (!Number.isInteger(n) || n === s.from)
    throw new Error(h("The step is there already."));
  if (n < s.first)
    throw new Error(h("Cannot reorder past a base solid or multi-input feature."));
  if (n > s.last)
    throw new Error(s.last === jo(e, t).length - 1 ? h("This step is already at the end of its feature chain.") : h("Cannot reorder past a base solid or multi-input feature."));
  const r = jo(e, t), o = [...r];
  o.splice(s.from, 1), o.splice(n, 0, t);
  const i = Math.min(s.from, n), a = Math.max(s.from, n), c = r[a], d = o[a], x = { ...e.nodes }, w = (P) => e.nodes[P];
  for (let P = i; P <= a; P++) {
    const N = { ...w(o[P]), source: o[P - 1] }, C = w(r[P]);
    for (const _ of Ed)
      C[_] === void 0 ? delete N[_] : N[_] = structuredClone(C[_]);
    N.kind === "exact-feature" && delete N.display, x[o[P]] = N;
  }
  const E = w(c), k = e.nodes[E.source];
  (!e.nodes[E.source] || !E.name.includes(k.name) && E.kind !== "rib") && (x[d] = { ...x[d], name: E.name }, x[c] = { ...x[c], name: e.nodes[d].name });
  const b = { ...e, nodes: x };
  if (c !== d) {
    const P = (C) => C === c ? d : Array.isArray(C) ? C.map(P) : C && typeof C == "object" ? Object.fromEntries(Object.entries(C).map(([_, B]) => [_, P(B)])) : C, N = new Set(r.slice(0, a + 1));
    for (const [C, _] of Object.entries(x)) {
      if (N.has(C))
        continue;
      const B = _;
      let A;
      for (const D of ["source", "inputs", "others", "sections"])
        B[D] !== void 0 && JSON.stringify(B[D]).includes(c) && (A ?? (A = { ...B }), A[D] = P(B[D]));
      A && (x[C] = A);
    }
    b.roots = e.roots.map((C) => C === c ? d : C);
    for (const C of ["assembly", "joints", "tracers", "drawings", "requirements", "instructions", "simulation", "sketches"])
      e[C] && (b[C] = P(e[C]));
  }
  e.parametric && (b.parametric = { ...e.parametric, bindings: e.parametric.bindings.map((P) => {
    const N = Sd.has(P.property) ? r.indexOf(P.nodeId) : -1;
    return N >= i && N <= a ? { ...P, nodeId: o[N] } : P;
  }) });
  for (const P of [...o.slice(a + 1), ...vs(b, o[o.length - 1])]) {
    const N = x[P];
    if (N?.kind === "exact-feature" && N.display) {
      const C = { ...N };
      delete C.display, x[P] = C;
    }
  }
  return structuredClone(b);
}
function Ad(e, t, n) {
  const s = ti(e, t);
  if (!s)
    throw new Error(h("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  return Gc(e, t, s.from + (n === "earlier" ? -1 : 1));
}
const Cd = { stl: "sidecar", "3mf": "embedded", obj: "comments", urdf: "comments", mjcf: "comments", sdf: "comments", step: "comments", ldraw: "comments", dxf: "comments" }, Do = (e, t) => e.roots.includes(t) && !e.nodes[t].reference && e.nodes[t].role !== "hole", Wc = (e) => typeof e == "string" && !!e.trim() && e.length <= 4096 && !/[\u0000-\u001f]/.test(e);
function Xc(e, t, n) {
  const s = hn(e), r = (n?.length ? n : s.roots).filter((w) => Do(s, w)), o = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  if (s.version >= 5) {
    const w = (E) => {
      if (i.has(E))
        return;
      i.add(E);
      const k = s.nodes[E], b = [...k.provenance ?? []];
      o.push({ id: E, provenanceIds: b }), b.forEach((P) => a.add(P)), ac(k).forEach(w);
    };
    r.forEach(w);
  }
  const c = (s.version >= 5 ? s.provenance?.records ?? [] : []).filter((w) => a.has(w.id)), d = c.length > 0, x = Cd[t];
  return { format: t, rootIds: r, attributed: d, records: c, nodes: o, carrier: x, terms: ic(c), notesRequired: d && (x === "sidecar" || x === "embedded") };
}
function Id(e, t, n = {}) {
  const s = Xc(e, t, n.rootIds);
  if (s.terms.nonCommercial.length && !n.nonCommercial)
    throw new qo(s.terms.nonCommercial, "export");
  if (s.notesRequired && !Wc(n.modificationNotes))
    throw new Error(h("Describe changes since insertion accurately (modificationNotes), including when unchanged."));
  return s;
}
function Od(e, t) {
  const [n, s, r] = e.scale, o = Math.abs(n - s) < 1e-9 && Math.abs(s - r) < 1e-9, i = t.rotation.some((w) => Math.abs(w) > 1e-9);
  if (!o && i)
    throw new Error(h("The feature was stretched after it was made, so it cannot be removed. Reset its scale first."));
  const a = ws(e.rotation), c = ws(t.rotation), d = [0, 1, 2].flatMap((w) => [0, 1, 2].map((E) => a[3 * w] * c[E] + a[3 * w + 1] * c[3 + E] + a[3 * w + 2] * c[6 + E])), x = e.rotation.every((w) => w === 0) ? [...t.rotation] : i ? Yo(d) : [...e.rotation];
  return { position: Fn(t.position, e), rotation: x, scale: t.scale.map((w, E) => w * e.scale[E]) };
}
function jd(e, t) {
  const n = e.nodes[t];
  if (n?.kind !== "exact-feature")
    throw new Error(h("Select an exact feature"));
  const s = e.nodes[n.source], r = e.roots.indexOf(t), o = (x) => x === t ? s.id : Array.isArray(x) ? x.map(o) : x && typeof x == "object" ? Object.fromEntries(Object.entries(x).map(([w, E]) => [w, o(E)])) : x, { physics: i, role: a, ...c } = s, d = new Set(e.roots.filter((x) => x !== t).map((x) => e.nodes[x].name));
  e.nodes[s.id] = {
    ...c,
    color: n.color,
    transform: Od(n.transform, s.transform),
    ...n.physics ? { physics: n.physics } : {},
    ...n.role ? { role: n.role } : {},
    ...r >= 0 ? { name: ht(s.name, d) } : {}
  };
  for (const x of Object.values(e.nodes))
    x.id !== t && ("source" in x && x.source === t || Pt(x).includes(t)) && (e.nodes[x.id] = { ...x, ..."source" in x && x.source === t ? { source: s.id } : {}, ..."inputs" in x ? { inputs: x.inputs.map((w) => w === t ? s.id : w) } : {} });
  r >= 0 && (e.roots[r] = s.id), delete e.nodes[t];
  for (const x of n.others ?? [])
    !e.roots.includes(x) && !Object.values(e.nodes).some((w) => Pt(w).includes(x)) && e.roots.splice(r >= 0 ? e.roots.indexOf(s.id) + 1 : e.roots.length, 0, x);
  e.parametric && (e.parametric.bindings = e.parametric.bindings.filter((x) => x.nodeId !== t));
  for (const x of ["assembly", "joints", "tracers", "drawings"])
    e[x] && (e[x] = o(e[x]));
  return s.id;
}
function Hc(e, t, n) {
  const s = [];
  for (const o of e) {
    const i = { ...structuredClone(o), id: ke(), bodyA: t.get(o.bodyA), bodyB: t.get(o.bodyB) };
    i.control && [...n, ...s].some((a) => a.control?.port === i.control.port) && (i.control = { port: bc([...n, ...s]) }), s.push(i);
  }
  const r = new Map(e.map((o, i) => [o.id, s[i].id]));
  for (const o of s)
    if (o.gearMesh) {
      const i = r.get(o.gearMesh.joint);
      i ? o.gearMesh = { ...o.gearMesh, joint: i } : delete o.gearMesh;
    }
  return s;
}
function ze(e, t) {
  if (!(e.version >= t)) {
    if (kn(e), e.version < 6 && Object.hasOwn(e, "modelSource"))
      throw new Error(h("Legacy modelSource data cannot be overwritten"));
    Rn(e), e.version = t;
  }
}
function _n(e, t) {
  if (So(t).some((n) => du(n.relations)) && ze(e, hu), t.kind === "space")
    ze(e, bu(t) ? mu : t.meets || yu(t) ? pu : wu(t) ? gu : mc);
  else if (t.kind === "drawing")
    ze(e, vu(t).length ? xu : Su(t) ? Mu : t.made?.length ? $u : ku);
  else if (t.kind === "region" && t.edgeMatches !== void 0)
    ze(e, 38);
  else if (t.kind === "region" && t.placements !== void 0)
    ze(e, Array.isArray(t.placements) && t.placements.some((n) => n?.referenceEdge !== void 0 || n?.targetEdge !== void 0) ? 37 : 36);
  else if (t.kind === "region" && Eu(t))
    ze(e, 35);
  else if (t.kind === "outline" && t.relations !== void 0) {
    const n = new Set(t.relations.map((s) => s.kind));
    ze(e, n.has("arc-tangent") ? 34 : n.has("tangent") ? 33 : n.has("radius") ? 32 : 31);
  } else t.kind === "path" ? ze(e, t.segmentConstraints !== void 0 ? 28 : t.anchors !== void 0 || t.vertexIds !== void 0 ? 16 : 15) : e.version < 3 && (e.version = 3);
}
function va(e, t, n, s, r) {
  return ze(e, 12), e.nodes[t] = {
    id: t,
    kind: "revolution",
    featureVersion: 1,
    sketchId: n,
    angle: s.angle,
    ...s.axisOffset === void 0 ? {} : { axisOffset: s.axisOffset },
    name: ht(h("Revolution"), new Set(e.roots.map((o) => e.nodes[o].name))),
    color: "#eea52b",
    transform: { ...ct(), position: r }
  }, e.roots.push(t), [t];
}
const Zc = (e) => e === "rib" ? {
  selection: h("Select one top-level body for the rib"),
  joints: h("Detach this body’s joints before adding a rib"),
  tracers: h("Remove this body’s motion tracers before adding a rib")
} : e === "split" ? {
  selection: h("Select one top-level body to split"),
  joints: h("Detach this body’s joints before splitting it"),
  tracers: h("Remove this body’s motion tracers before splitting it")
} : e === "mirror" ? {
  selection: h("Select one top-level body to mirror"),
  joints: h("Detach this body’s joints before mirroring"),
  tracers: h("Remove this body’s motion tracers before mirroring")
} : e === "exact-feature" ? {
  selection: h("Select a top-level body for the exact feature"),
  joints: h("Detach this body’s joints before adding an exact feature"),
  tracers: h("Remove this body’s motion tracers before adding an exact feature")
} : {
  selection: h("Select one top-level body to pattern"),
  joints: h("Detach this body’s joints before patterning"),
  tracers: h("Remove this body’s motion tracers before patterning")
}, No = (e, t) => e === "thicken" ? h`Thickened ${t}` : e === "join" ? h`Join of ${t}` : e === "split" ? h`${t}, cut` : e === "sheet-fillet" ? h`Fillet of ${t}` : e === "trim" ? h`${t} trimmed` : e === "extend" ? h`${t} extended` : e === "fillet" ? h`Fillet of ${t}` : e === "chamfer" ? h`Chamfer of ${t}` : e === "shell" ? h`Shell of ${t}` : e === "draft" ? h`Draft of ${t}` : e === "remove-faces" ? h`Defeatured ${t}` : e === "remove-fillets" ? h`Unfilleted ${t}` : e === "offset-faces" ? h`Push-pull on ${t}` : e === "move-faces" ? h`${t}, moved faces` : e === "replace-faces" ? h`${t}, replaced face` : e === "dome-faces" ? h`Dome on ${t}` : e === "split-faces" || e === "mark" ? h`${t}, split face` : e === "sheet" ? h`Sheet of ${t}` : e === "flange" ? h("Flange") : e === "bend" ? h("Bend") : e === "hem" ? h("Hem") : e === "extrude" ? h`Extrusion on ${t}` : e === "cut" ? h`Cut in ${t}` : h("Cut-out"), To = (e) => Mf(e.operation) ? ff : e.operation === "replace-faces" ? df : $f(e) ? hf : kf(e) ? mf : vf(e) ? pf : Sf(e) ? gf : Ec(e) ? fs : Ac(e) ? Sc : Ef(e) ? bf : Af(e) ? yf : Cf(e) ? wf : If(e) ? xf : Of(e) ? Ao : jf(e) ? vo : Oc(e) ? Cc : jc(e) ? xs : Df(e.edges) ? Ic : 41;
function nr(e, t, n) {
  const { kind: s, source: r } = n, o = e.nodes[r], i = e.roots.indexOf(r), a = Zc(s);
  if (i < 0 || !o || o.reference)
    throw new Error(a.selection);
  if (e.joints?.some((x) => x.bodyA === r || x.bodyB === r))
    throw new Error(a.joints);
  if (e.tracers?.some((x) => x.bodyId === r))
    throw new Error(a.tracers);
  ze(e, s === "mirror" ? 13 : s === "pattern" ? 14 : s === "rib" ? $o : To(n));
  const c = o.physics, d = s === "mirror" ? h`Mirror of ${o.name}` : s === "pattern" ? h`Pattern of ${o.name}` : s === "rib" ? o.name : No(n.operation, o.name);
  return e.nodes[t] = {
    ...n,
    id: t,
    name: ht(d, new Set(e.roots.map((x) => e.nodes[x].name))),
    color: o.color,
    transform: ct(),
    ...o.role ? { role: o.role } : {},
    ...c ? { physics: {
      version: 1,
      motion: c.motion,
      densityKgM3: c.densityKgM3,
      friction: c.friction,
      restitution: c.restitution,
      intent: "rigid",
      ...c.material ? { material: c.material } : {}
    } } : {}
  }, e.roots[i] = t, [t];
}
function rr(e, t, n) {
  sn(e, t);
  const s = Zc(n), r = (o, i = /* @__PURE__ */ new Set()) => o === t ? !0 : i.has(o) ? !1 : (i.add(o), Pt(e.nodes[o]).some((a) => r(a, i)));
  if (e.joints?.some((o) => r(o.bodyA) || r(o.bodyB)))
    throw new Error(s.joints);
  if (e.tracers?.some((o) => r(o.bodyId)))
    throw new Error(s.tracers);
}
const Ss = (e, t, n) => t === n || Pt(e.nodes[t]).some((s) => Ss(e, s, n));
function sr(e) {
  return Object.fromEntries(Eo.filter((t) => e[t] !== void 0).map((t) => [t, structuredClone(e[t])]));
}
const hs = (e) => ({
  ...e,
  ...e.provenance !== void 0 ? { provenance: structuredClone(e.provenance) } : {},
  transform: { position: [...e.transform.position], rotation: [...e.transform.rotation], scale: [...e.transform.scale] },
  ...e.kind === "box" ? { size: [...e.size] } : {},
  ...e.kind === "boolean" ? { inputs: [...e.inputs] } : {},
  ...e.kind === "split" ? { normal: [...e.normal] } : {}
}), Dd = (e, t) => e.kind === "mesh" && t.kind === "mesh" ? e.positions !== t.positions && (e.positions.length !== t.positions.length || !e.positions.every((n, s) => n === t.positions[s])) || e.indices !== t.indices && (e.indices.length !== t.indices.length || !e.indices.every((n, s) => n === t.indices[s])) ? !1 : Bt({ ...e, positions: null, indices: null }, { ...t, positions: null, indices: null }) : Bt(e, t);
function Gs(e, t) {
  for (const n of Object.keys(e))
    delete e[n];
  for (const [n, s] of Object.entries(t))
    Object.defineProperty(e, n, { value: s, enumerable: !0, writable: !0, configurable: !0 });
}
function sn(e, t) {
  for (const n of Object.values(e.nodes)) {
    if (!n.generator || n.id === t)
      continue;
    const s = /* @__PURE__ */ new Set(), r = (o) => {
      if (o === t)
        return !0;
      if (s.has(o))
        return !1;
      s.add(o);
      const i = e.nodes[o];
      return Pt(i).some(r);
    };
    if (r(n.id))
      throw new Error(h`Edit ${n.name} through its shape parameters, or detach its generator first`);
  }
}
function ms(e, t) {
  const n = (s) => {
    const r = e.nodes[s];
    return r.kind === "loft" || r.kind === "code" ? Tr(r).includes(t) : Go(r) || r.kind === "rib" && r.sketchId === t ? r.sketchId === t : Pt(r).some(n);
  };
  if (e.joints?.some((s) => n(s.bodyA) || n(s.bodyB)))
    throw new Error(h("Detach joints before editing their sketches"));
}
function or(e, t, n) {
  const s = e.sketches?.[t];
  if (!s)
    throw new Error(h("Sketch does not exist"));
  ms(e, t);
  const r = { ...s, ...structuredClone(n) };
  if (r.profile.id !== s.profile.id || r.profile.kind !== s.profile.kind && r.profile.kind !== "drawing")
    throw new Error(h("Keep sketch profile identity and kind when editing"));
  n.profile && (_n(e, r.profile), r.profile.kind === s.profile.kind && fu(s.profile, r.profile, ke)), r.artworkProfile !== void 0 && e.version < 40 ? e.version = 40 : r.artworkSourceId !== void 0 && e.version < 39 && (e.version = 39), e.sketches[t] = r;
}
function Ws(e) {
  const t = [];
  for (const [n, s] of Object.entries(e.sketches ?? {})) {
    if (s.profile?.kind !== "region" || s.profile.placements === void 0)
      continue;
    const r = su(s.profile, (o) => mr(o, e));
    r !== s.profile && (e.sketches[n] = { ...s, profile: r }, t.push(n));
  }
  return t;
}
const Sa = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "drawing" && !tu(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []), Ea = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "space" && !nu(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []);
function Qr(e, t) {
  return Object.values(t.sketches ?? {}).flatMap((n) => So(n.profile).flatMap((s) => {
    if (!s.relations?.length)
      return [];
    const r = e.sketches?.[n.id]?.profile, o = r && So(r).find((w) => w.id === s.id), i = s === o || Bt(s, o);
    if (i && t.parametric === e.parametric)
      return [];
    const a = Ti(s, (w) => mr(w, t), (w) => mr(w, t, "deg"));
    if (i && Bt(a, Ti(s, (w) => mr(w, e), (w) => mr(w, e, "deg"))))
      return [];
    const c = { points: s.points, constraints: a.filter((w) => !_i(w)) }, d = a.filter(_i), x = fc(c, s.points);
    return x && eu(s.points, s.bulges, d) ? [] : [{ sketch: n, profile: s, request: c, curves: d, chordsSatisfied: x }];
  }));
}
function Aa(e, t, n, s, r = !1) {
  const o = new Map(Object.keys(t.nodes).map((w) => [w, ke()]));
  Math.max(e.version, t.version) >= 5 && (kn(e), kn(t)), t.version >= 8 && e.version < 8 && Rn(e), !e.roots.length && e.simulation === void 0 && t.version >= 8 && t.simulation && (e.simulation = structuredClone(t.simulation)), e.version = Math.max(e.version, t.version);
  const i = new Map((t.version >= 5 ? t.provenance?.records ?? [] : []).map((w) => [w.id, ke()]));
  t.version >= 5 && t.provenance && (e.provenance = { version: 1, records: [...e.provenance?.records ?? [], ...t.provenance.records.map((w) => ({ ...structuredClone(w), id: i.get(w.id) }))] });
  const a = new Map(Object.keys(t.sketches ?? {}).map((w) => [w, ke()])), c = /* @__PURE__ */ new Map();
  for (const w of new Set(Object.values(t.sketches ?? {}).flatMap((E) => typeof E.plane == "object" && "datum" in E.plane ? [E.plane.datum] : []))) {
    const E = t.datumPlanes?.[w];
    if (!E)
      continue;
    if (Bt(e.datumPlanes?.[w], E)) {
      c.set(w, w);
      continue;
    }
    const k = ke();
    c.set(w, k), e.datumPlanes = { ...e.datumPlanes, [k]: { ...structuredClone(E), id: k, name: ht(E.name, new Set(Object.values(e.datumPlanes ?? {}).map((b) => b.name))) } };
  }
  for (const [w, E] of Object.entries(t.sketches ?? {})) {
    e.sketches ?? (e.sketches = {});
    const k = structuredClone(E);
    k.id = a.get(w), k.profile.id = ke(), delete k.artworkSourceId, delete k.artworkProfile, typeof k.plane == "object" && "face" in k.plane ? k.plane = { ...k.plane, face: Xo(k.plane.face, (b) => o.get(b)) } : typeof k.plane == "object" && (k.plane = { datum: c.get(k.plane.datum) ?? k.plane.datum }), k.profile.kind === "drawing" && xc(k.profile, (b) => o.get(b)), k.profile.kind === "space" && k.profile.on && (k.profile.on.sketch = a.get(k.profile.on.sketch) ?? k.profile.on.sketch), e.sketches[k.id] = k;
  }
  const d = new Set(e.roots.map((w) => e.nodes[w].name));
  for (const [w, E] of Object.entries(t.nodes)) {
    const k = hs(E);
    t.version >= 5 && k.provenance && (k.provenance = k.provenance.map((b) => i.get(b))), k.id = o.get(w), (Go(k) || k.kind === "rib") && (k.sketchId = a.get(k.sketchId)), k.kind === "loft" && Mc(k, (b) => a.get(b), (b) => o.get(b)), k.kind === "code" && k.sweep && (k.sweep = $c(k.sweep, (b) => a.get(b))), k.kind === "exact-feature" && k.sketchId && (k.sketchId = a.get(k.sketchId)), k.kind === "boolean" && (k.inputs = k.inputs.map((b) => o.get(b))), (k.kind === "mirror" || k.kind === "split" || k.kind === "rib" || k.kind === "pattern" || k.kind === "exact-feature" || k.kind === "instance") && (k.source = o.get(k.source)), k.kind === "exact-feature" && Object.assign(k, Ms(k, (b) => o.get(b))), t.roots.includes(w) && n(k), e.nodes[k.id] = k;
  }
  Wo(e, o.values(), (w) => o.get(w)), yc(t, e, o, a.values()), t.parametric || wc(t, e, o);
  const x = t.roots.map((w) => o.get(w));
  e.roots.push(...x);
  for (const w of x)
    e.nodes[w].name = ht(e.nodes[w].name, d), d.add(e.nodes[w].name);
  if (s && cf(e, t, o, s, a, [...c.values()].filter((w) => !t.datumPlanes?.[w])), t.version >= 8 && t.tracers?.length && (e.version < 8 && Rn(e), e.tracers = [...e.tracers ?? [], ...t.tracers.map((w) => ({ ...structuredClone(w), id: ke(), bodyId: o.get(w.bodyId) }))]), t.joints?.length && (e.joints = [...e.joints ?? [], ...Hc(t.joints, o, e.joints ?? [])]), t.assembly?.groups?.length) {
    const w = new Map(t.assembly.groups.map((b) => [b.id, ke()])), E = e.assembly ?? { version: 1 }, k = (t.assembly.views ?? []).map((b) => ({ ...structuredClone(b), id: ke(), steps: b.steps.map((P) => ({ ...structuredClone(P), id: ke(), ...P.group !== void 0 ? { group: w.get(P.group) } : {}, ...P.bodies ? { bodies: P.bodies.map((N) => o.get(N)) } : {} })) }));
    e.assembly = { ...E, groups: [...E.groups ?? [], ...t.assembly.groups.map((b) => ({ ...structuredClone(b), id: w.get(b.id), members: b.members.map((P) => o.get(P)), ...b.parent !== void 0 ? { parent: w.get(b.parent) } : {} }))], ...k.length ? { views: [...E.views ?? [], ...k] } : {} };
  }
  if (t.assembly?.mates?.length) {
    const w = e.assembly ?? { version: 1 };
    e.assembly = { ...w, mates: [...w.mates ?? [], ...lf(t.assembly.mates, o, ke)] };
  }
  if (t.instructions && (e.instructions = uf(e.instructions, t.instructions, o, ke)), r && t.assembly?.suppressed?.length) {
    const w = e.assembly ?? { version: 1 };
    e.assembly = { ...w, suppressed: [...w.suppressed ?? [], ...t.assembly.suppressed.map((E) => o.get(E))] };
  }
  return x;
}
function Nd(e, t) {
  const n = Fn(t.position, { ...e, scale: [1, 1, 1] });
  return t.rotation.every((s) => s === 0) ? { position: n, rotation: [...e.rotation], scale: [...t.scale] } : { position: n, rotation: Yo(Td(ws(e.rotation), ws(t.rotation))), scale: [...t.scale] };
}
const Td = (e, t) => {
  const n = new Array(9).fill(0);
  for (let s = 0; s < 3; s++)
    for (let r = 0; r < 3; r++)
      for (let o = 0; o < 3; o++)
        n[s * 3 + r] += e[s * 3 + o] * t[o * 3 + r];
  return n;
}, on = (e) => e.assembly ?? { version: 1 };
function _d(e, t, n) {
  ze(e, 50);
  const s = on(e), r = t.map(() => ke()), o = t.map((i, a) => {
    if (i.parent !== void 0 && !(i.parent >= 0 && i.parent < a))
      throw new Error("Import groups must list parents first");
    return { id: r[a], name: i.name.trim().slice(0, 160) || h("STEP assembly"), members: i.members.map((c) => n[c]), ...i.parent !== void 0 ? { parent: r[i.parent] } : {}, ...i.source ? { source: structuredClone(i.source) } : {} };
  });
  e.assembly = { ...s, groups: [...s.groups ?? [], ...o] };
}
function Ca(e, t) {
  const n = e.nodes[t], s = n.kind === "instance" ? e.nodes[n.source] : n, r = ke();
  if (s.reference || n.role === "hole" || s.role === "hole")
    throw new Error(h("A hole or a reference helper cannot be kept as a tool"));
  if (Object.values(e.nodes).filter((o) => o.kind === "instance").length >= $s)
    throw new Error(h`At most ${$s} linked instances`);
  return ze(e, af), e.nodes[r] = { id: r, kind: "instance", instanceVersion: 1, source: s.id, name: n.name, color: n.color, transform: { position: [...n.transform.position], rotation: [...n.transform.rotation], scale: [1, 1, 1] } }, r;
}
function Qc(e, t, n) {
  if (!e.roots.includes(t)) {
    Wo(e, Object.keys(e.nodes).filter((s) => s !== t && ![...n.values()].includes(s) && Ss(e, s, t)), (s) => n.get(s));
    for (const [s, r] of Object.entries(e.nodes)) {
      if (r.kind !== "exact-feature" || !Ss(e, r.source, t))
        continue;
      e.nodes[s] = Ms(r, (i) => n.get(i));
      const o = r.sketchId ? e.sketches?.[r.sketchId] : void 0;
      o && typeof o.plane == "object" && "face" in o.plane && (e.sketches[r.sketchId] = { ...o, plane: { ...o.plane, face: Xo(o.plane.face, (i) => n.get(i)) } });
    }
  }
}
function Pd(e, t) {
  const n = [...e.roots, ...Object.keys(e.nodes).filter((o) => !e.roots.includes(o))].filter((o) => e.nodes[o]?.kind === "instance");
  if (!n.length)
    return;
  const s = new Set(e.roots), r = (o) => o.transform.scale.every((i) => i === 1);
  for (const o of n) {
    const i = e.nodes[o];
    if (i?.kind !== "instance" || s.has(i.source) && e.nodes[i.source].kind !== "instance")
      continue;
    const a = i.source, c = e.nodes[a];
    if (c) {
      const x = e.roots.filter((k) => Pt(e.nodes[k]).includes(a)), w = x.length === 1 ? e.nodes[x[0]] : void 0;
      if (!!w && r(w) && (w.kind === "exact-feature" || w.kind === "boolean" && w.inputs[0] === a && (w.operation === "subtract" || !!w.useHoleRoles && w.inputs.slice(1).every((k) => e.nodes[k].role === "hole"))) && !ou(e, w.id, o)) {
        e.nodes[o] = { ...i, source: w.id, transform: iu(i.transform, c.transform) };
        continue;
      }
    }
    const d = dc(e, o, c ? e : t, ke);
    Qc(e, o, d), e.assembly?.mates?.length && (e.assembly = { ...e.assembly, mates: hc(e.assembly.mates, o, (x) => d.get(x)) });
  }
}
const el = (e) => /\bfit\s*"/.test(e.source), ir = /* @__PURE__ */ new Map();
function ps(e) {
  if (!el(e))
    return;
  if (ir.has(e.source))
    return ir.get(e.source);
  let t;
  try {
    t = Ht({ ...e, parameters: {} }).fits;
  } catch {
    t = void 0;
  }
  return ir.size > 64 && ir.delete(ir.keys().next().value), ir.set(e.source, t), t;
}
function Rd(e, t) {
  const n = Nf(e), s = n ? ps(t) : void 0;
  if (!(!n || !s))
    for (const [r, o] of Object.entries(s)) {
      const i = lc(o);
      if (!i)
        throw new Error(h`There is no fit “${o}”; printer fits lists them.`);
      const a = t.parameters[r];
      if (a !== void 0 && a.replace(/\s+/g, " ").trim() !== Tf(_f(n, i).value))
        throw new Error(h`${r} comes from the printer profile ${n.name} (fit “${i.name}”); change it there.`);
    }
}
function js(e = Ur(), t = {}) {
  const n = Object.freeze((t.kernels ?? []).map((l) => (Fc(l), Object.freeze({ id: l.id, package: l.package, version: l.version }))));
  let s;
  function r(l, p, f) {
    const u = l.nodes[p];
    if (u?.kind !== "exact-feature" && u?.kind !== "surface" && u?.kind !== "loft" && u?.kind !== "code")
      throw new Error(h("Select an exact feature"));
    if (!s)
      throw new Error(h("Exact display meshes can only be committed by the exact kernel."));
    const y = u.kind === "surface" ? au(l, p) : u.kind === "loft" ? cu(l, p) : u.kind === "code" ? lu(u.program) : uu(l, p);
    if (f.sourceKey !== y)
      throw new Error(h("The model changed while the exact kernel was running. Recompute the exact features again."));
    if (u.kind === "code") {
      l.version = Math.max(l.version, er), l.nodes[p] = { ...u, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) } };
      return;
    }
    if (u.kind === "loft") {
      u.display = { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) };
      return;
    }
    const $ = f.sheet ? { sheet: !0, ...f.openEdges?.length ? { openEdges: f.openEdges.map((F) => Array.from(F)) } : {} } : {}, T = f.fit ? { fit: { maxDistance: f.fit.maxDistance, rmsDistance: f.fit.rmsDistance } } : {}, q = { ...u, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices), ...$, ...T, ...f.seams?.length ? { seams: f.seams.map((F) => Array.from(F)) } : {} } };
    u.kind === "exact-feature" && u.operation === "join" && (f.sheet ? q.reference = !0 : delete q.reference), l.nodes[p] = q;
  }
  let o = Wr(hn(e)), i = [], a = 0, c = "Opened", d = !1, x = !1;
  const w = [], E = [], k = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), P = (l) => {
    for (const p of [...b])
      try {
        p(l);
      } catch {
      }
  }, N = (l, p) => {
    b.size && P(Ma(l, p));
  }, C = () => ({ document: o, selection: Object.freeze([...i]), revision: a, canUndo: !!w.length, canRedo: !!E.length, label: c }), _ = () => {
    for (const l of [...k])
      l(C());
  }, B = () => ({ document: o, selection: [...i], label: c });
  function A(l, p, f) {
    const u = { ...o, ...o.version >= 8 && o.tracers ? { tracers: structuredClone(o.tracers) } : {}, roots: [...o.roots], ...o.joints ? { joints: structuredClone(o.joints) } : {}, ...o.parametric ? { parametric: structuredClone(o.parametric) } : {}, ...o.sketches ? { sketches: structuredClone(o.sketches) } : {}, ...o.datumPlanes ? { datumPlanes: structuredClone(o.datumPlanes) } : {}, nodes: Object.fromEntries(Object.entries(o.nodes).map(([K, re]) => [K, hs(re)])) }, y = p(u);
    Pd(u, o);
    const $ = Ws(u);
    Si(u), Ei(u), (u.printers || Object.values(u.nodes).some((K) => K.kind === "code" && el(K.program) || K.kind === "hole" && !!K.standard.printerFit)) && (u.version < Xr && ze(u, Xr), Ai(u, ps)), u.printers && u.version < Ci && u.printers.profiles.some((K) => Object.keys(K.fits).some((re) => lc(re)?.kind === "play")) && ze(u, Ci), u.version < Ii && (u.printers?.profiles.some((K) => Object.keys(K.fits).some(Us)) || Object.values(u.nodes).some((K) => K.kind === "hole" && !!K.standard.printerFit && Us(K.standard.printerFit) || K.kind === "code" && Object.values(ps(K.program) ?? {}).some(Us))) && ze(u, Ii), kd(o, u), Kl(u), (d || u.version >= 6 && u.modelSource) && (kn(u), u.version = Math.max(6, u.version), u.modelSource = { version: 1, language: "brickwright-design", source: Oi(u.modelSource?.source, u) }), u.version < ko && ql(u) && ze(u, ko), u.version < xs && uc(u) && ze(u, xs), u.version < vo && Yl(u) && ze(u, vo), u.version < ji && Gl(u) && ze(u, ji), zs(u);
    for (const K of $)
      ms(u, K);
    if (f && !Bt(u, f))
      throw new Error("Recorded command no longer matches the current model rules");
    for (const [K, re] of Object.entries(u.nodes)) {
      const J = o.nodes[K];
      J && Dd(re, J) && (u.nodes[K] = J);
    }
    const T = (K) => {
      const { nodes: re, ...J } = K;
      return J;
    };
    if (bn(T(u), T(o)) && Object.keys(u.nodes).length === Object.keys(o.nodes).length && Object.entries(u.nodes).every(([K, re]) => o.nodes[K] === re))
      return;
    const q = Wr(u), F = y ?? i.filter((K) => !!q.nodes[K]), G = b.size ? Ma(yd(o, q, l, F, s), l) : void 0;
    w.push(B()), w.length > 100 && w.shift(), E.length = 0, o = q, i = F, c = l, a++, G && P(G), _();
  }
  function D(l, p, f = []) {
    A(l, (u) => {
      const y = structuredClone(u.printers ?? { profiles: [] });
      if (p(y), y.profiles.length > Di)
        throw new Error(h`At most ${Di} printer profiles`);
      if (y.active !== void 0 && !y.profiles.some(($) => $.id === y.active) && delete y.active, y.profiles.length ? u.printers = y : delete u.printers, f.length) {
        u.version < Xr && ze(u, Xr), Ai(u, ps);
        for (const { id: $, display: T } of f)
          r(u, $, T);
      }
    });
  }
  function Z(l, p = /* @__PURE__ */ new Map(), f = []) {
    A("Edit parameters", (u) => {
      u.version === 1 && (u.version = 2), u.version < Ni && l.bindings.some((y) => Ql(y.property) !== void 0) && (kn(u), u.version = Ni), u.parametric = structuredClone(l);
      for (const [y, $] of p)
        or(u, y, { profile: $ });
      if (f.length) {
        Si(u);
        for (const { id: y, display: $ } of f)
          r(u, y, $);
      }
    });
  }
  function ee(l, p) {
    if (p.throwIfAborted(), x || a !== l)
      throw new Error(h("The model changed while solving outline constraints. Apply again."));
  }
  async function H(l, p, f, u, y) {
    ee(y, u);
    const $ = /* @__PURE__ */ new Map();
    for (const { sketch: T, profile: q, request: F, curves: G, chordsSatisfied: K } of Qr(l, p))
      try {
        const re = K ? q.points : await f(structuredClone(F), u);
        if (ee(y, u), !fc(F, re))
          throw new Error(h("The solved outline did not meet every constraint."));
        const J = Wl(re, q.bulges, G), ae = { ...q, points: structuredClone(re), ...J ? { bulges: J } : {} }, pe = $.get(T.id) ?? T.profile;
        $.set(T.id, pe.kind === "region" ? { ...pe, loops: pe.loops.map((ve) => ve.id === q.id ? ae : ve) } : ae);
      } catch (re) {
        ee(y, u);
        const J = re instanceof Error ? re.message : String(re);
        throw new Error(h`Outline “${T.name}”: ${J}`);
      }
    for (const { sketch: T, profile: q } of Ea(p))
      try {
        $.set(T.id, await Xl(q, p, f, u)), ee(y, u);
      } catch (F) {
        ee(y, u);
        const G = F instanceof Error ? F.message : String(F);
        throw new Error(h`Sketch “${T.name}”: ${G}`);
      }
    for (const { sketch: T, profile: q } of Sa(p))
      try {
        $.set(T.id, await Hl(q, p, f, u)), ee(y, u);
      } catch (F) {
        ee(y, u);
        const G = F instanceof Error ? F.message : String(F);
        throw new Error(h`Sketch “${T.name}”: ${G}`);
      }
    for (const T of Object.values(p.sketches ?? {})) {
      const q = $.get(T.id) ?? T.profile;
      if (!(q?.kind !== "region" || q.edgeMatches === void 0))
        try {
          const F = await Zl(q, (G) => mr(G, p), async (G, K) => (ee(y, K), f(G, K)), u);
          ee(y, u), F !== q && $.set(T.id, F);
        } catch (F) {
          ee(y, u);
          const G = F instanceof Error ? F.message : String(F);
          throw new Error(h`Outline “${T.name}”: ${G}`);
        }
    }
    return $;
  }
  const W = /* @__PURE__ */ new WeakSet(), X = () => {
    if (o.version < 6 && Object.hasOwn(o, "modelSource"))
      throw new Error(h("Legacy modelSource data cannot be overwritten"));
    kn(o);
  };
  function te(l, p) {
    if (X(), p.expectedRevision !== void 0 && p.expectedRevision !== a)
      throw new Error(h("The design changed while editing source. Reload or merge your draft."));
    let f = ru(l, o, { regenerate: p.regenerate });
    for (const [$, T] of Object.entries(o.nodes)) {
      const q = f.nodes[$];
      if (q && o.version >= 5 && T.provenance?.some((F) => !q.provenance?.includes(F)))
        throw new Error(h("Keep source attribution on retained geometry"));
    }
    for (const $ of Object.values(f.nodes))
      if ($.kind === "boolean" && $.inputs.some((T) => f.nodes[T]?.reference))
        throw new Error(h("Reference helpers cannot be combined into printable solids"));
    const u = [], y = ($) => {
      const { name: T, color: q, finish: F, looks: G, transform: K, physics: re, provenance: J, generator: ae, ...pe } = $;
      return pe;
    };
    for (const [$, T] of Object.entries(o.nodes)) {
      const q = f.nodes[$];
      if (!T.generator || !q?.generator)
        continue;
      const F = /* @__PURE__ */ new Set(), G = (K) => {
        if (F.has(K))
          return;
        F.add(K);
        const re = o.nodes[K];
        Pt(re).forEach(G);
      };
      G($);
      for (const K of F)
        if (K !== $ && !Bt(o.nodes[K], f.nodes[K]))
          throw new Error(h("Edit generated construction through its recipe, or detach the generator"));
      if (!Bt(y(T), y(q)))
        throw new Error(h("Edit generated construction through its recipe, or detach the generator"));
      Bt(T.generator, q.generator) || u.push($);
    }
    for (const [$, T] of Object.entries(f.nodes))
      T.generator && !o.nodes[$]?.generator && u.push($);
    for (const [$, T] of Object.entries(o.nodes))
      T.generator && f.nodes[$] && !f.nodes[$].generator && f.nodes[$].physics && (f.nodes[$].physics = { ...f.nodes[$].physics, sourcePreset: void 0 });
    if (u.length) {
      if (!p.regenerate)
        throw new Error(h("Generator source edits need the shape reconstruction callback"));
      const $ = { ...f };
      delete $.modelSource;
      const T = js($);
      try {
        for (const q of u)
          T.replaceGenerated(q, p.regenerate(f.nodes[q].generator, f.nodes[q].name));
        f = structuredClone(T.state.document);
      } finally {
        T.dispose();
      }
    }
    return delete f.modelSource, f;
  }
  function ie(l, p, f) {
    if (x || a !== f)
      throw new Error(h("The design changed while editing source. Reload or merge your draft."));
    p.modelSource = { version: 1, language: "brickwright-design", source: Oi(l, p) };
    const u = Object.freeze({ document: Wr(hn(p)), revision: f });
    return W.add(u), u;
  }
  function le(l, p = {}) {
    const f = a, u = o, y = te(l, p);
    if (vi(y), Qr(u, y).length)
      throw new Error(h("This source edit requires solving its outline constraints."));
    const $ = Ws(y);
    zs(y);
    for (const T of $)
      ms(y, T);
    return ie(l, y, f);
  }
  const ce = (l, p, f, u) => {
    if (f === void 0)
      return l.roots.push(...p), p;
    const y = l.nodes[f];
    if (!y || !l.roots.includes(f))
      throw new Error(h("Choose a top-level body for the hole"));
    if (y.reference || y.role === "hole")
      throw new Error(h("Holes cut solid bodies, not reference helpers or other holes"));
    const $ = JSON.stringify(y.transform) === JSON.stringify(ct());
    if (y.kind === "boolean" && y.useHoleRoles && $ && y.inputs.length + p.length <= 100)
      return y.inputs = [...y.inputs, ...p], p;
    if (l.joints?.some((F) => F.bodyA === f || F.bodyB === f))
      throw new Error(h("Detach the selected bodies’ joints before combining them"));
    const T = ke(), q = y.physics ?? an();
    return l.nodes[T] = { id: T, kind: "boolean", operation: "union", inputs: [f, ...p], useHoleRoles: !0, name: y.name, color: y.color, transform: ct(), physics: { ...q, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0 } }, y.name = ht(h`${y.name} body`, u), l.roots.splice(l.roots.indexOf(f), 1, T), p;
  }, ue = {
    get state() {
      return C();
    },
    // Labels describe the actions restored by each undo/redo, without copying geometry.
    get history() {
      return { past: w.map((l, p) => w[p + 1]?.label ?? c), future: [...E].reverse().map((l) => l.label) };
    },
    /** The model as it was `steps` Undo steps ago (1: before the last edit), read-only; undefined
     * past the start of the history. For comparisons (`diff undo <n>`); it changes nothing. */
    pastDocument(l) {
      return Number.isSafeInteger(l) && l >= 1 ? w[w.length - l]?.document : void 0;
    },
    get modelSource() {
      return o.version >= 6 && o.modelSource ? o.modelSource.source : Jl(o);
    },
    enableModelSource() {
      X(), d = !0;
    },
    /** True after `enableModelSource`: every commit keeps the model source up to date. */
    get modelSourceLive() {
      return d;
    },
    prepareModelSource: le,
    async prepareModelSourceWithOutlineSolve(l, p, f, u) {
      const y = a, $ = o;
      ee(y, u);
      const T = te(l, p);
      vi(T);
      const q = await H($, T, f, u, y);
      ee(y, u);
      for (const [G, K] of q)
        T.sketches[G] = { ...T.sketches[G], profile: K };
      const F = Ws(T);
      zs(T);
      for (const G of /* @__PURE__ */ new Set([...q.keys(), ...F]))
        ms(T, G);
      return ie(l, T, y);
    },
    applyPreparedModelSource(l) {
      if (x || !W.has(l) || l.revision !== a)
        throw new Error(h("The design changed while editing source. Reload or merge your draft."));
      const p = a;
      return A("Edit model source", (f) => (Gs(f, structuredClone(l.document)), i.filter((u) => !!f.nodes[u]))), W.delete(l), a !== p;
    },
    applyModelSource(l, p = {}) {
      return ue.applyPreparedModelSource(le(l, p));
    },
    subscribe(l) {
      return k.add(l), () => {
        k.delete(l);
      };
    },
    /** Stream accepted model actions; this transient journal is not saved in the model. */
    subscribeCommands(l) {
      return b.add(l), () => {
        b.delete(l);
      };
    },
    /** Kernels this session accepts in recorded commands. */
    get kernels() {
      return n;
    },
    /** Commits made while `run` executes contain this kernel's output; their records carry its
     * identity so replay can refuse another kernel version. The kernel must be one of `kernels`. */
    withKernel(l, p) {
      const f = n.find((y) => y.id === l.id && y.package === l.package && y.version === l.version);
      if (!f)
        throw new Error(`This session does not provide the ${l.id} kernel (${l.package} ${l.version})`);
      if (s && s !== f)
        throw new Error("Only one kernel can record an edit");
      const u = s;
      s = f;
      try {
        return p();
      } finally {
        s = u;
      }
    },
    /** Replay data through the same validation and Undo boundary used by the GUI. */
    executeCommand(l) {
      const p = typeof l == "string" ? bd(l) : ks(l), f = a;
      if (p.kind === "undo")
        return ue.undo(), a !== f;
      if (p.kind === "redo")
        return ue.redo(), a !== f;
      if (p.kind === "select") {
        if (!p.ids.every((T) => Object.hasOwn(o.nodes, T)))
          throw new Error("Select existing objects");
        const $ = !Bt(i, p.ids);
        return ue.select(p.ids), $;
      }
      const u = xd(o, p, { kernels: n }), y = () => A(p.label, ($) => (Gs($, structuredClone(u)), [...p.selection]), u);
      return p.context?.kernel ? ue.withKernel(p.context.kernel, y) : y(), a !== f;
    },
    select(l) {
      const p = [...new Set(l)].filter((f) => Object.hasOwn(o.nodes, f));
      Bt(p, i) || (i = p, N({ version: 1, kind: "select", ids: [...i] }, i.length ? `Select ${i.length} object${i.length === 1 ? "" : "s"}` : "Clear selection"), _());
    },
    /** Record reviewed source metadata for existing geometry; no fetching or insertion. */
    attachProvenance(l, p) {
      A("Record model provenance", (f) => {
        if (!l.length || !l.every(($) => Object.hasOwn(f.nodes, $)))
          throw new Error("Select existing objects for model provenance");
        kn(f);
        const u = structuredClone(p), y = f.provenance?.records.find(($) => $.id === u.id);
        if (y && JSON.stringify(y) !== JSON.stringify(u))
          throw new Error("Source record identity already exists with different metadata");
        f.version = Math.max(f.version, 5), f.provenance = { version: 1, records: [...f.provenance?.records ?? [], ...y ? [] : [u]] };
        for (const $ of l)
          f.nodes[$].provenance = [.../* @__PURE__ */ new Set([...f.nodes[$].provenance ?? [], u.id])];
      });
    },
    rename(l) {
      A("Rename design", (p) => {
        p.title = l;
      });
    },
    /** One atomic assembly edit, preserving project identity and all prior Undo.
     * A fully mutable candidate keeps extension code away from frozen snapshots. */
    editAssembly(l, p, f = {}) {
      if (f.expectedRevision !== void 0 && f.expectedRevision !== a)
        throw new Error(h("The design changed before this edit could be applied."));
      const u = structuredClone(o);
      if (p(u) !== void 0)
        throw new Error("Assembly edits must finish synchronously");
      if (u.id !== o.id)
        throw new Error("Assembly edits must keep the project identity");
      A(l, ($) => {
        Gs($, u);
      });
    },
    /** Groups top-level bodies under a name, in one Undo step (document version 50). The bodies
     * leave any group they were in. Returns the new group's id. */
    groupBodies(l, p, f = {}) {
      const u = ke();
      return A("Group bodies", (y) => {
        const $ = [...new Set(p)];
        if (!$.length || !$.every((G) => y.roots.includes(G)))
          throw new Error(h("Select top-level bodies to group"));
        const T = l.trim();
        if (!T || T.length > 160 || /[\u0000-\u001f]/.test(T))
          throw new Error(h("Name the group (at most 160 characters)"));
        ze(y, 50);
        const q = on(y);
        if (f.parent !== void 0 && !q.groups?.some((G) => G.id === f.parent))
          throw new Error(h("The parent group does not exist"));
        const F = (q.groups ?? []).map((G) => ({ ...G, members: G.members.filter((K) => !$.includes(K)) }));
        return F.push({ id: u, name: T, members: $, ...f.parent !== void 0 ? { parent: f.parent } : {} }), y.assembly = { ...q, groups: F }, $;
      }), u;
    },
    renameGroup(l, p) {
      A("Rename group", (f) => {
        const u = p.trim();
        if (!u || u.length > 160 || /[\u0000-\u001f]/.test(u))
          throw new Error(h("Name the group (at most 160 characters)"));
        const y = on(f);
        if (!y.groups?.some(($) => $.id === l))
          throw new Error(h("The group does not exist"));
        f.assembly = { ...y, groups: y.groups.map(($) => $.id === l ? { ...$, name: u } : $) };
      });
    },
    /** Linked instances of a top-level body (document version 51), one per placement (rotation and
     * position; an instance of an instance links to its source). One Undo step; returns the ids. */
    addInstances(l, p, f = {}) {
      const u = p.map(() => ke());
      return A("Add linked instances", (y) => {
        const $ = y.nodes[l];
        if (!$ || !y.roots.includes(l))
          throw new Error(h("Select a top-level body to link"));
        const T = $.kind === "instance" ? y.nodes[$.source] : $;
        if (T.reference || T.role === "hole")
          throw new Error(h("Reference helpers and holes cannot have linked instances"));
        if (!p.length)
          throw new Error(h("Give at least one placement"));
        if (Object.values(y.nodes).filter((F) => F.kind === "instance").length + p.length > $s)
          throw new Error(h`At most ${$s} linked instances`);
        ze(y, Ki);
        const q = new Set(y.roots.map((F) => y.nodes[F].name));
        return p.forEach((F, G) => {
          const K = ht(f.names?.[G]?.trim() || h`${T.name} instance`, q);
          q.add(K), y.nodes[u[G]] = { id: u[G], kind: "instance", instanceVersion: 1, source: T.id, name: K, color: T.color, transform: { position: [...F.position], rotation: [...F.rotation], scale: [1, 1, 1] }, ...T.physics ? { physics: structuredClone(T.physics) } : {} }, y.roots.push(u[G]);
        }), u;
      }), u;
    },
    /** Makes linked instances independent copies of their source (same shape and place), in one Undo step. */
    unlinkInstances(l) {
      A("Unlink instances", (p) => {
        const f = [...new Set(l)];
        if (!f.length || !f.every((u) => p.nodes[u]?.kind === "instance"))
          throw new Error(h("Select linked instances"));
        for (const u of f) {
          const y = dc(p, u, p, ke);
          Qc(p, u, y), p.assembly?.mates?.length && (p.assembly = { ...p.assembly, mates: hc(p.assembly.mates, u, ($) => y.get($)) });
        }
        return f;
      });
    },
    /** Replaces the mates (document version 51) and moves bodies to the placements solved for them,
     * in one Undo step. */
    setMates(l, p, f = []) {
      A(l, (u) => {
        p.length && ze(u, of(p));
        const y = on(u), $ = { ...y };
        p.length ? $.mates = structuredClone([...p]) : delete $.mates, u.assembly = $;
        for (const { id: T, transform: q } of f) {
          if (!u.roots.includes(T))
            throw new Error(h("Object does not exist"));
          const F = { ...u.nodes[T], transform: structuredClone(q) };
          Zr(u, F), u.nodes[T] = F;
        }
      });
    },
    /** Sets the bodies the mates never move (document version 53). With none, each connected set
     * of mated bodies keeps the first body of its first mate in place, as before. Moves nothing. */
    setGroundedBodies(l) {
      A("Ground bodies", (p) => {
        const f = [...new Set(l)];
        if (f.some(($) => !p.roots.includes($)))
          throw new Error(h("Object does not exist"));
        const u = on(p), y = { ...u };
        f.length ? (ze(p, sf), y.grounded = f) : delete y.grounded, p.assembly = y;
      });
    },
    /** Dissolves a group: its bodies and subgroups move to its parent (or the top level). */
    ungroup(l) {
      A("Ungroup", (p) => {
        const f = on(p), u = f.groups?.find((T) => T.id === l);
        if (!u)
          throw new Error(h("The group does not exist"));
        let y = f.groups.filter((T) => T.id !== l).map((T) => T.parent === l ? u.parent !== void 0 ? { ...T, parent: u.parent } : (({ parent: q, ...F }) => F)(T) : T);
        u.parent !== void 0 && (y = y.map((T) => T.id === u.parent ? { ...T, members: [...T.members, ...u.members] } : T));
        const $ = f.views?.map((T) => ({ ...T, steps: T.steps.flatMap((q) => {
          if (q.group !== l)
            return [q];
          const F = rf(f, l);
          return F.length ? [{ id: q.id, bodies: F, direction: q.direction, distance: q.distance }] : [];
        }) }));
        p.assembly = { ...f, groups: y, ...$ ? { views: $ } : {} };
      });
    },
    /** Adds an exploded view, or replaces the one with the same id. */
    setExplodedView(l) {
      A("Edit exploded view", (p) => {
        ze(p, 50);
        const f = on(p), u = f.views ?? [], y = structuredClone(l);
        p.assembly = { ...f, views: u.some(($) => $.id === l.id) ? u.map(($) => $.id === l.id ? y : $) : [...u, y] };
      });
    },
    removeExplodedView(l) {
      A("Remove exploded view", (p) => {
        const f = on(p);
        if (!f.views?.some((u) => u.id === l))
          throw new Error(h("The exploded view does not exist"));
        p.assembly = { ...f, views: f.views.filter((u) => u.id !== l) };
      });
    },
    /** Leaves top-level bodies out of the model (or puts them back), in one Undo step. */
    setSuppressed(l, p) {
      A(p ? "Suppress bodies" : "Unsuppress bodies", (f) => {
        const u = [...new Set(l)];
        if (!u.length || !u.every((q) => f.roots.includes(q)))
          throw new Error(h("Select top-level bodies"));
        p && ze(f, 50);
        const y = on(f), $ = new Set(y.suppressed ?? []);
        for (const q of u)
          p ? $.add(q) : $.delete(q);
        if (p && f.roots.every((q) => $.has(q)))
          throw new Error(h("At least one body must stay in the model"));
        const T = { ...y };
        $.size ? T.suppressed = f.roots.filter((q) => $.has(q)) : delete T.suppressed, f.assembly = T;
      });
    },
    /** Saves the current parameters and suppression as a named configuration (replacing one of
     * that name), and makes it the active one. Returns its id. */
    saveConfiguration(l) {
      let p = ke();
      return A("Save configuration", (f) => {
        ze(f, 50);
        const u = on(f), y = u.configurations?.find((T) => T.name === l.trim());
        y && (p = y.id);
        const $ = nf(f, l, p);
        if (!y && (u.configurations?.length ?? 0) >= 64)
          throw new Error(h("At most 64 configurations"));
        f.assembly = { ...u, configurations: y ? u.configurations.map((T) => T.id === p ? $ : T) : [...u.configurations ?? [], $], active: p };
      }), p;
    },
    /** Switches to a configuration: its parameter values and suppressed bodies, in one Undo step. */
    useConfiguration(l) {
      const p = o.assembly?.configurations?.find((f) => f.id === l || f.name === l);
      if (!p)
        throw new Error(h`Unknown configuration: ${l}`);
      if (Qr(o, { ...o, parametric: o.parametric ? { ...o.parametric, parameters: Object.fromEntries(Object.entries(o.parametric.parameters).map(([f, u]) => [f, p.parameters[f] !== void 0 ? { ...u, expression: p.parameters[f] } : u])) } : void 0 }).length)
        throw new Error(h("This configuration changes parameters that drive constrained outlines; apply it from the Parameters panel."));
      A("Use configuration", (f) => {
        tf(f, p);
      });
    },
    removeConfiguration(l) {
      A("Remove configuration", (p) => {
        const f = on(p), u = f.configurations?.find(($) => $.id === l || $.name === l);
        if (!u)
          throw new Error(h`Unknown configuration: ${l}`);
        const y = { ...f, configurations: f.configurations.filter(($) => $ !== u) };
        y.active === u.id && delete y.active, p.assembly = y;
      });
    },
    /** `newSheetId`: the id of a new sheet (a replayed `drawing new`); otherwise a fresh one. */
    saveDrawingSheet(l, p, f) {
      const u = p ?? f ?? ke();
      return A(p ? "Edit drawing sheet" : "Add drawing sheet", (y) => {
        const $ = na(l.source), T = na(l.source) ? void 0 : ra(y, l.source);
        if ($ ? !Wu(y) : !T)
          throw new Error(h("Choose an available drawing source."));
        const q = y.drawings ?? [];
        if (p && !q.some((z) => z.id === u))
          throw new Error(h("Drawing sheet does not exist."));
        if (!p && q.some((z) => z.id === u))
          throw new Error(h`A drawing sheet with id ${u} exists.`);
        const F = { ...structuredClone(l), id: u }, G = F.annotations?.filter((z) => [z.from, z.to].some((de) => sa(de) || oa(de))) ?? [], K = G.filter((z) => z.sketchId === T?.sketch.id), re = F.dimensionSets?.filter((z) => z.sketchId === T?.sketch.id && [z.origin, ...z.anchors].some(sa)) ?? [];
        if (T && (K.length || re.length)) {
          const z = ia(T.sketch.profile, ke);
          for (const de of K)
            de.from = z.get(de.from) ?? de.from, de.to && (de.to = z.get(de.to) ?? de.to);
          for (const de of re)
            de.origin = z.get(de.origin) ?? de.origin, de.anchors = de.anchors.map((U) => z.get(U) ?? U);
        }
        const J = /* @__PURE__ */ new Map(), ae = (Array.isArray(F.distanceDimensions) ? F.distanceDimensions : []).flatMap((z) => [z?.from, z?.to]).flatMap((z) => z && "curve" in z ? [{ bodyId: z.bodyId, source: z.curve }] : []);
        for (const z of [...Array.isArray(F.curveDimensions) ? F.curveDimensions : [], ...ae]) {
          const de = z?.source;
          if (!de || de === "cylinder" || aa(de) || !oa(de.anchor))
            continue;
          const U = ra(y, { ...de, featureId: z.bodyId });
          if (!U)
            continue;
          let fe = J.get(de.sketchId);
          fe || (fe = ia(U.sketch.profile, ke), J.set(de.sketchId, fe)), de.anchor = fe.get(de.anchor) ?? de.anchor;
        }
        const pe = F.annotations?.some((z) => z.kind === "aligned"), ve = F.annotations?.some((z) => z.kind === "radius" || z.kind === "arc-length"), Ie = F.explode !== void 0 ? 50 : F.exactEdges !== void 0 || F.autoDimensions !== void 0 ? Xu : F.titleBlock !== void 0 ? 29 : $ ? F.curveDimensions !== void 0 ? 27 : F.section?.additionalJogs !== void 0 ? 26 : F.edgeDimensions !== void 0 ? 25 : F.section?.jog !== void 0 ? 24 : F.section !== void 0 ? 23 : F.partsList === void 0 ? 21 : 22 : ve ? 20 : pe ? 19 : G.length ? 18 : F.section?.jog !== void 0 ? 17 : F.annotations !== void 0 ? 11 : F.section ? 10 : 9, L = F.dimensionSets !== void 0 ? Hu : F.zones !== void 0 ? Zu : F.datums !== void 0 || F.tolerances !== void 0 ? Qu : Ie;
        y.version < L && (y.version = L), (F.distanceDimensions !== void 0 || Array.isArray(F.edgeDimensions) && F.edgeDimensions.some((z) => z?.faces !== void 0) || Array.isArray(F.curveDimensions) && F.curveDimensions.some((z) => z?.source && aa(z.source))) && y.version < ca && (y.version = ca), ef(F) && y.version < la && (y.version = la), F.bendTable !== void 0 && y.version < ua && (y.version = ua), F.holeTable !== void 0 && y.version < fa && (y.version = fa), y.drawings = p ? q.map((z) => z.id === u ? F : z) : [...q, F];
      }), u;
    },
    removeDrawingSheet(l) {
      A("Remove drawing sheet", (p) => {
        if (!p.drawings?.some((f) => f.id === l))
          throw new Error(h("Drawing sheet does not exist."));
        p.drawings = p.drawings.filter((f) => f.id !== l);
      });
    },
    setParametric(l, p) {
      if (Qr(o, { ...o, parametric: l }).length || Sa({ ...o, parametric: l }).length || Ea({ ...o, parametric: l }).length)
        throw new Error(h("This parameter edit requires solving its outline constraints."));
      Z(l, /* @__PURE__ */ new Map(), p);
    },
    async setParametricWithOutlineSolve(l, p, f) {
      const u = a, y = structuredClone(l), $ = await H(o, { ...o, parametric: y }, p, f, u);
      ee(u, f), Z(y, $);
    },
    /** Cubes become Boxes of the same size, whose edges are independent. */
    unlinkCubes(l = i) {
      A("Release cube edges", (p) => {
        const f = l.filter((u) => p.nodes[u] && ta(p.nodes[u]));
        if (!f.length)
          throw new Error(h("Select a Cube"));
        for (const u of f) {
          sn(p, u);
          const y = p.nodes[u];
          delete y.generator, y.physics && (y.physics = { ...y.physics, sourcePreset: void 0 });
        }
      });
    },
    detachGenerator(l) {
      A("Detach shape generator", (p) => {
        if (!p.nodes[l]?.generator)
          throw new Error(h("No generator to detach"));
        if (ta(p.nodes[l]))
          throw new Error(h("Cube edges are linked; use a Box for independent dimensions"));
        delete p.nodes[l].generator, p.nodes[l].physics && (p.nodes[l].physics = { ...p.nodes[l].physics, sourcePreset: void 0 });
      });
    },
    replaceGenerated(l, p, f = {}) {
      const u = hn(p);
      if (u.roots.length !== 1 || u.joints?.length || u.parametric || u.sketches || u.version >= 5 && u.provenance)
        throw new Error(h("Expected one generated body"));
      A(f.label ?? "Edit shape parameters", (y) => {
        y.version >= 5 && kn(u);
        const $ = y.nodes[l];
        if (!$)
          throw new Error(h("Object does not exist"));
        if (f.resetScale && y.parametric?.bindings.some((J) => J.nodeId === l && ["scaleX", "scaleY", "scaleZ"].includes(J.property)))
          throw new Error(h("Detach driving scale expressions before rebuilding"));
        if (f.resetScale) {
          const J = /* @__PURE__ */ new Set(), ae = (pe) => {
            if (!J.has(pe)) {
              J.add(pe);
              for (const ve of Object.values(y.nodes))
                if (Pt(ve).includes(pe)) {
                  if (ve.transform.scale.some((Ie) => Math.abs(Ie - 1) > 1e-9))
                    throw new Error(h("Reset parent scaling before rebuilding this body"));
                  ae(ve.id);
                }
            }
          };
          ae(l);
        }
        const T = /* @__PURE__ */ new Set(), q = (J) => {
          if (T.has(J))
            return;
          T.add(J);
          const ae = y.nodes[J];
          Pt(ae).forEach(q);
        };
        if (q(l), y.parametric?.bindings.some((J) => T.has(J.nodeId) && J.nodeId !== l))
          throw new Error(h("Detach driving expressions on the construction operands before regenerating"));
        const F = (J, ae = /* @__PURE__ */ new Set()) => {
          if (J === l)
            return !0;
          if (ae.has(J))
            return !1;
          ae.add(J);
          const pe = y.nodes[J];
          return Pt(pe).some((ve) => F(ve, ae));
        };
        if (y.joints?.some((J) => F(J.bodyA) || F(J.bodyB)))
          throw new Error(h("Detach joints before regenerating their bodies"));
        const G = new Map(Object.keys(u.nodes).map((J) => [J, J === u.roots[0] ? l : ke()]));
        for (const [J, ae] of Object.entries(u.nodes)) {
          const pe = hs(ae);
          pe.id = G.get(J), pe.kind === "boolean" && (pe.inputs = pe.inputs.map((ve) => G.get(ve))), (pe.kind === "mirror" || pe.kind === "split" || pe.kind === "rib" || pe.kind === "pattern" || pe.kind === "exact-feature") && (pe.source = G.get(pe.source)), pe.kind === "exact-feature" && Object.assign(pe, Ms(pe, (ve) => G.get(ve))), y.nodes[pe.id] = pe;
        }
        const K = y.version >= 5 ? [...new Set([...T].flatMap((J) => o.nodes[J]?.provenance ?? []))] : [];
        y.version < 5 && Object.hasOwn($, "provenance") && (y.nodes[l].provenance = structuredClone($.provenance));
        const re = y.nodes[l];
        return K.length && (re.provenance = K), re.name = $.name, re.color = $.color, $.finish && (re.finish = $.finish), $.role && (re.role = $.role), re.transform = structuredClone($.transform), f.resetScale && (re.transform.scale = [1, 1, 1]), $.physics && re.physics && (re.physics = { ...re.physics, densityKgM3: $.physics.densityKgM3, friction: $.physics.friction, restitution: $.physics.restitution, motion: $.physics.motion }), y.version === 1 && (y.version = 2), tr(y), [l];
      });
    },
    /** Convert a Z-prismatic imported triangle mesh into an editable sketch + extrusion solid in one Undo step (PLAN.md P44d). */
    convertMeshToSolid(l) {
      const p = ke();
      return A("Convert mesh to solid", (f) => {
        const u = f.nodes[l];
        if (!u || u.kind !== "mesh" || u.surface || !f.roots.includes(l))
          throw new Error(h("Select one imported triangle mesh body to convert."));
        if (f.joints?.some((G) => G.bodyA === l || G.bodyB === l))
          throw new Error(h("Detach this body’s joints before converting it."));
        const y = $d(u.positions, u.indices), $ = ke(), T = ke();
        ze(f, y.holes.length ? 32 : 12), f.sketches ?? (f.sketches = {}), f.sketches[$] = {
          version: 1,
          id: $,
          name: h`${u.name} profile`,
          plane: "XY",
          profile: y.holes.length ? { kind: "region", id: T, loops: [{ kind: "outline", id: ke(), points: y.outer.map((G) => [G[0], G[1]]) }, ...y.holes.map((G) => ({ kind: "outline", id: ke(), points: G.map((K) => [K[0], K[1]]) }))] } : { kind: "outline", id: T, points: y.outer.map((G) => [G[0], G[1]]) }
        };
        const q = structuredClone(u.transform);
        if (Math.abs(y.zMin) > 1e-9) {
          const [G, K, re] = q.rotation.map((z) => z * Math.PI / 180), J = y.zMin * q.scale[2], ae = -J * Math.sin(G), pe = J * Math.cos(G), ve = pe * Math.sin(K), Ie = pe * Math.cos(K), L = ve * Math.cos(re) - ae * Math.sin(re), R = ve * Math.sin(re) + ae * Math.cos(re);
          q.position = [q.position[0] + L, q.position[1] + R, q.position[2] + Ie];
        }
        f.nodes[p] = {
          id: p,
          kind: "extrusion",
          featureVersion: 1,
          sketchId: $,
          distance: y.height,
          symmetric: !1,
          name: u.name,
          color: u.color,
          transform: q,
          ...u.physics ? { physics: structuredClone(u.physics) } : {}
        };
        const F = f.roots.indexOf(l);
        return f.roots.splice(F, 1, p), delete f.nodes[l], [p];
      }), p;
    },
    addCode(l, p = "Code object", f = {}) {
      const u = ke();
      return A("Add code object", (y) => {
        const $ = Ht(l), T = $.usesExactPostOp ? er : $.usesSmoothLoft ? 43 : $.usesLoft && l.version === 2 ? 42 : 4;
        return y.version = Math.max(y.version, T), y.nodes[u] = { id: u, kind: "code", program: structuredClone(l), name: ht(p, new Set(y.roots.map((q) => y.nodes[q].name))), color: "#76b7ce", transform: f.transform ? structuredClone(f.transform) : { ...ct(), position: f.position ?? [0, 0, 0] } }, f.cutter ? (y.nodes[u] = { ...y.nodes[u], color: "#7d8794", role: "hole" }, ce(y, [u], f.cutter.target, new Set(Object.values(y.nodes).map((q) => q.name)))) : (y.roots.push(u), [u]);
      }), u;
    },
    /** `above`: exact features built on the object, computed again for the new program, in the same Undo step. */
    updateCode(l, p, f = []) {
      A("Edit code object", (u) => {
        Rd(u, p);
        const y = u.nodes[l];
        if (y?.kind !== "code")
          throw new Error(h("Select a code object"));
        sn(u, l), Ht(p).usesExactPostOp && (u.version = Math.max(u.version, er));
        const T = { ...y, program: structuredClone(p) };
        "display" in T && !Bt(y.program, p) && delete T.display, y.program.source !== p.source && delete T.sweep, Zr(u, T), T.physics && !Bt(y.program, p) && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), u.nodes[l] = T;
        for (const { id: q, display: F } of f)
          r(u, q, F);
      });
    },
    /** Rebuild the revision-1 (triangulated) lofts of these code objects, or of every code object,
     * as ruled surfaces (CAD Script revision 2): one Undo step that changes their geometry. */
    upgradeLofts(l) {
      let p = [];
      return A("Upgrade lofts to ruled surfaces", (f) => {
        const u = l ? [...new Set(l)] : Object.keys(f.nodes);
        if (l && u.some((y) => f.nodes[y]?.kind !== "code"))
          throw new Error(h("Select a code object"));
        if (p = u.filter((y) => {
          const $ = f.nodes[y];
          return $.kind === "code" && qc($.program);
        }), !p.length)
          throw new Error(h("No triangulated lofts to upgrade"));
        for (const y of p) {
          sn(f, y);
          const $ = f.nodes[y], T = { ...$, program: { ...structuredClone($.program), version: 2 } };
          T.physics && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), f.nodes[y] = T;
        }
      }), p;
    },
    /** A pipe or sweep that follows its sketches (document version 98). */
    addSweep(l, p, f = []) {
      const u = ke();
      return A("Add sweep", (y) => {
        ze(y, mc);
        const $ = [];
        for (const T of [l.path, ...f]) {
          const q = $.length ? ke() : u, F = ea({ ...l, path: T }), G = Gu(y, F);
          $.push(q), y.nodes[q] = { id: q, kind: "code", program: { version: G.version, language: "brickwright-cad-script", parameters: {}, source: G.source }, sweep: F, name: ht(p ?? (F.profile === void 0 ? h("Pipe") : h("Sweep")), new Set(y.roots.map((K) => y.nodes[K].name))), color: "#76b7ce", transform: ct() }, y.roots.push(q);
        }
        return $;
      }), u;
    },
    editSweep(l, p, f) {
      A("Edit sweep", (u) => {
        const y = u.nodes[l];
        if (y?.kind !== "code" || !y.sweep)
          throw new Error(h("Select a pipe or sweep that follows a line"));
        sn(u, l), u.nodes[l] = { ...y, sweep: ea(p), ...f ? { name: f } : {} };
      });
    },
    addDatumPlane(l) {
      const p = ke();
      return A("Add datum plane", (f) => {
        f.version = Math.max(f.version, er), f.datumPlanes ?? (f.datumPlanes = {});
        const u = new Set(Object.values(f.datumPlanes).map(($) => $.name)), y = {
          version: 1,
          id: p,
          name: ht(l.name?.trim() || `${l.base} datum`, u),
          base: l.base,
          offset: l.offset ?? 0,
          ...l.angleX !== void 0 && l.angleX !== 0 ? { angleX: l.angleX } : {},
          ...l.angleY !== void 0 && l.angleY !== 0 ? { angleY: l.angleY } : {},
          ...l.angleZ !== void 0 && l.angleZ !== 0 ? { angleZ: l.angleZ } : {}
        };
        f.datumPlanes[p] = y;
      }), p;
    },
    updateDatumPlane(l, p) {
      A("Edit datum plane", (f) => {
        const u = f.datumPlanes?.[l];
        if (!u)
          throw new Error(h`Datum plane not found: ${l}`);
        f.datumPlanes[l] = { ...u, ...p };
      });
    },
    deleteDatumPlane(l) {
      A("Delete datum plane", (p) => {
        if (!p.datumPlanes?.[l])
          throw new Error(h`Datum plane not found: ${l}`);
        const f = Object.values(p.sketches ?? {}).find((u) => Js(u.plane) && u.plane.datum === l);
        if (f)
          throw new Error(h`Datum plane is used by sketch ${f.name}.`);
        delete p.datumPlanes[l], Object.keys(p.datumPlanes).length || delete p.datumPlanes;
      });
    },
    /** `above`: the exact features that follow from it, computed already, in the same Undo step. */
    setFeatureSuppressed(l, p, f = []) {
      A(p ? "Suppress feature step" : "Unsuppress feature step", (u) => {
        const y = u.nodes[l];
        if (!Yc(y))
          throw new Error(h("Only single-input feature steps (mirror, pattern, split, exact feature) can be suppressed."));
        if (p)
          u.version = Math.max(u.version, Yu), u.nodes[l] = { ...y, suppressed: !0 };
        else {
          const $ = { ...y };
          delete $.suppressed, u.nodes[l] = $;
        }
        for (const $ of vs(u, l)) {
          const T = u.nodes[$];
          if (T?.kind === "exact-feature" && "display" in T) {
            const q = { ...T };
            delete q.display, u.nodes[$] = q;
          }
        }
        for (const $ of f)
          r(u, $.id, $.display);
      });
    },
    reorderFeatureStep(l, p) {
      A(p === "earlier" ? "Move feature step earlier" : "Move feature step later", (f) => {
        Object.assign(f, Ad(f, l, p));
      });
    },
    /** Move a step to place `to` of its body's steps (0 is the base) in one Undo step; `above` as with setFeatureSuppressed. */
    moveFeatureStep(l, p, f = []) {
      A(p < (ti(o, l)?.from ?? 0) ? "Move feature step earlier" : "Move feature step later", (u) => {
        Object.assign(u, Gc(u, l, p));
        for (const y of f)
          r(u, y.id, y.display);
      });
    },
    /** The parts of a line laid onto a body, new or anew, and those that are gone, in one Undo step. */
    saveCurves(l, p = []) {
      const f = l.map((u) => u.id ?? ke());
      return A(l.some((u) => u.id) || p.length ? "Edit sketch" : "Add sketch", (u) => {
        u.sketches ?? (u.sketches = {}), l.forEach(({ id: y, profile: $, name: T, plane: q }, F) => {
          y ? or(u, y, { profile: $, name: T, plane: q }) : (_n(u, $), u.sketches[f[F]] = { version: 1, id: f[F], name: T, plane: q, profile: structuredClone($) });
        });
        for (const y of p) {
          const $ = Object.values(u.nodes).find((T) => Tr(T).includes(y));
          if ($)
            throw new Error(h`${$.name} follows “${u.sketches[y].name}”, a part of the line that is no longer on the body. Delete it first.`);
          delete u.sketches[y];
        }
      }), f;
    },
    addSketch(l, p = {}) {
      const f = ke();
      return A("Add sketch", (u) => {
        _n(u, l), u.sketches ?? (u.sketches = {}), Js(p.plane) && (u.version = Math.max(u.version, er));
        const y = p.artworkSourceId === void 0 ? {} : { artworkSourceId: p.artworkSourceId };
        p.artworkProfile !== void 0 && u.version < 40 ? u.version = 40 : p.artworkSourceId !== void 0 && u.version < 39 && (u.version = 39), u.sketches[f] = {
          version: 1,
          id: f,
          name: p.name ?? "Sketch",
          plane: p.plane ?? "XY",
          profile: structuredClone(l),
          ...y,
          ...p.artworkProfile === void 0 ? {} : { artworkProfile: structuredClone(p.artworkProfile) }
        };
      }), f;
    },
    extrudeSketch(l, p = {}) {
      const f = ke();
      return A("Extrude sketch", (u) => (u.version = Math.max(u.version, 3), u.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: l, distance: p.distance ?? 10, symmetric: p.symmetric ?? !1, name: ht(h("Extrusion"), new Set(u.roots.map((y) => u.nodes[y].name))), color: "#eea52b", transform: ct() }, u.roots.push(f), [f])), f;
    },
    addSketchExtrusion(l, p = {}) {
      const f = ke(), u = ke();
      return A("Add sketch extrusion", (y) => (_n(y, l), Js(p.plane) && (y.version = Math.max(y.version, er)), y.sketches ?? (y.sketches = {}), y.sketches[f] = { version: 1, id: f, name: p.name ?? "Sketch", plane: p.plane ?? "XY", profile: structuredClone(l) }, y.nodes[u] = { id: u, kind: "extrusion", featureVersion: 1, sketchId: f, distance: p.distance ?? 10, symmetric: p.symmetric ?? !1, name: ht(h("Extrusion"), new Set(y.roots.map(($) => y.nodes[$].name))), color: "#eea52b", transform: { ...ct(), position: p.position ?? [0, 0, 0] } }, y.roots.push(u), [u])), u;
    },
    revolveSketch(l, p) {
      const f = ke();
      return A("Revolve sketch", (u) => va(u, f, l, p, p.position ?? [0, 0, 0])), f;
    },
    addSketchRevolution(l, p) {
      const f = ke(), u = ke();
      return A("Revolve sketch", (y) => (_n(y, l), y.sketches ?? (y.sketches = {}), y.sketches[u] = { version: 1, id: u, name: p.name, plane: p.plane, profile: structuredClone(l) }, va(y, f, u, p, p.position ?? [0, 0, 0]))), f;
    },
    editRevolution(l, p) {
      A("Edit sketch revolution", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "revolution")
          throw new Error(h("Object is not a revolution"));
        sn(f, l), p.sketch && or(f, u.sketchId, p.sketch), u.angle = p.angle, p.axisOffset === void 0 ? delete u.axisOffset : u.axisOffset = p.axisOffset;
      });
    },
    closeSketchPath(l, p, f) {
      A("Close sketch path", (u) => {
        const y = u.sketches?.[l];
        if (y?.profile.kind !== "path" || y.profile.id !== p.id)
          throw new Error(h("Select an open sketch path"));
        Ku({ ...y, ...f, profile: p }, u);
        const $ = qu(p, u);
        u.sketches[l] = { ...y, name: f.name, plane: f.plane, profile: $ };
      });
    },
    removeSketchPath(l) {
      A("Delete sketch path", (p) => {
        if (!p.sketches?.[l] || !Ju(p.sketches[l].profile))
          throw new Error(h("Select an open sketch path"));
        const f = Object.values(p.nodes).find(($) => $.kind === "code" && Tr($).includes(l));
        if (f)
          throw new Error(h`${f.name} follows this line. Delete it first.`);
        const u = Object.values(p.nodes).find(($) => $.kind === "rib" && $.sketchId === l);
        if (u)
          throw new Error(h`${u.name} follows this line. Delete the rib first.`);
        const y = Object.values(p.nodes).find(($) => $.kind === "loft" && Tr($).includes(l));
        if (y)
          throw new Error(h`${y.name} follows this line. Delete the loft first.`);
        delete p.sketches[l];
      });
    },
    updateSketch(l, p) {
      A("Edit sketch", (f) => {
        or(f, l, p);
      });
    },
    editExtrusion(l, p) {
      A("Edit sketch extrusion", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "extrusion")
          throw new Error(h("Object is not an extrusion"));
        sn(f, l), p.sketch && or(f, u.sketchId, p.sketch), u.distance = p.distance, u.symmetric = p.symmetric;
      });
    },
    mirrorBody(l, p) {
      const f = ke();
      return A("Mirror body", (u) => nr(u, f, { kind: "mirror", source: l, plane: p.plane, offset: p.offset })), f;
    },
    editMirror(l, p) {
      A("Edit mirror", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "mirror")
          throw new Error(h("Select a mirrored body"));
        rr(f, l, u.kind), u.plane = p.plane, u.offset = p.offset;
      });
    },
    /** Split a top-level body at the plane `dot(point, n) = offset` (n the normalised `normal`,
     * world millimetres) into split nodes on the same source (document version 49), in one Undo
     * step: `both` (the default) replaces the body with its two sides, `positive` or `negative`
     * keeps one. Returns the new body ids, positive side first. */
    splitBody(l, p) {
      const f = !p.keep || p.keep === "both" ? ["positive", "negative"] : [p.keep], u = f.map(() => ke());
      return A("Split body", (y) => {
        const $ = y.nodes[l], T = y.roots.indexOf(l);
        if (T < 0 || !$ || $.reference)
          throw new Error(h("Select one top-level body to split"));
        if ($.role === "hole")
          throw new Error(h("Hole cutters cannot be split; split the body they cut"));
        if (y.joints?.some((G) => G.bodyA === l || G.bodyB === l))
          throw new Error(h("Detach this body’s joints before splitting it"));
        if (y.tracers?.some((G) => G.bodyId === l))
          throw new Error(h("Remove this body’s motion tracers before splitting it"));
        if (!(Math.hypot(...p.normal) > 1e-9) || !p.normal.every(Number.isFinite))
          throw new Error(h("The split plane needs a non-zero normal"));
        ze(y, Uu);
        const q = new Set(y.roots.map((G) => y.nodes[G].name)), F = $.physics;
        return f.forEach((G, K) => {
          const re = ht(Vu($.name, G), q);
          q.add(re), y.nodes[u[K]] = {
            id: u[K],
            kind: "split",
            splitVersion: 1,
            source: l,
            normal: [...p.normal],
            offset: p.offset,
            side: G,
            name: re,
            color: $.color,
            transform: ct(),
            ...F ? { physics: { version: 1, motion: F.motion, densityKgM3: F.densityKgM3, friction: F.friction, restitution: F.restitution, intent: "rigid", ...F.material ? { material: F.material } : {} } } : {}
          };
        }), y.roots.splice(T, 1, ...u), u;
      }), u;
    },
    /** Split a top-level body by another one (document version 101 when the tool stays): what lies `outside` the tool, what
     * lies `inside` it, or both, in one Undo step. Every part follows later edits of the body and of the tool's shape. */
    splitByBody(l, p, f = {}) {
      const u = !f.keep || f.keep === "both" ? ["outside", "inside"] : [f.keep], y = u.map(() => ke());
      return A("Split body", ($) => {
        const T = $.nodes[l], q = $.roots.indexOf(l);
        if (l === p || q < 0 || !$.roots.includes(p) || T.reference || $.nodes[p].reference)
          throw new Error(h("Select the body to split, then the body that cuts it"));
        if (T.role === "hole" || $.nodes[p].role === "hole")
          throw new Error(h("Hole cutters cannot be split; split the body they cut"));
        if (T.kind === "instance")
          throw new Error(h("Unlink this instance before splitting it"));
        const F = f.keepTool ? [l] : [l, p];
        if ($.joints?.some((re) => F.includes(re.bodyA) || F.includes(re.bodyB)))
          throw new Error(h("Detach this body’s joints before splitting it"));
        if ($.tracers?.some((re) => F.includes(re.bodyId)))
          throw new Error(h("Remove this body’s motion tracers before splitting it"));
        const G = new Set($.roots.map((re) => $.nodes[re].name)), K = T.physics;
        return u.forEach((re, J) => {
          const ae = ht(re === "outside" ? h`${T.name} (outside)` : h`${T.name} (inside)`, G);
          G.add(ae);
          const pe = f.keepTool || $.nodes[p].kind === "instance";
          $.nodes[y[J]] = {
            id: y[J],
            kind: "boolean",
            operation: re === "outside" ? "subtract" : "intersect",
            inputs: [l, pe ? Ca($, p) : p],
            name: ae,
            color: T.color,
            transform: ct(),
            ...K ? { physics: { version: 1, motion: K.motion, densityKgM3: K.densityKgM3, friction: K.friction, restitution: K.restitution, intent: "rigid", ...K.material ? { material: K.material } : {} } } : {}
          };
        }), $.roots.splice(q, 1, ...y), f.keepTool || ($.roots = $.roots.filter((re) => re !== p), tr($)), y;
      }), y;
    },
    /** Move a split's plane. The other side of the same split (a split node on the same source
     * with the same plane) moves with it, so the two halves stay complementary. */
    editSplit(l, p) {
      A("Edit split", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "split")
          throw new Error(h("Select a split body"));
        if (!(Math.hypot(...p.normal) > 1e-9) || !p.normal.every(Number.isFinite))
          throw new Error(h("The split plane needs a non-zero normal"));
        const y = (T) => T.kind === "split" && T.source === u.source && T.offset === u.offset && T.normal.every((q, F) => q === u.normal[F]), $ = Object.values(f.nodes).filter(y);
        for (const T of $) {
          rr(f, T.id, "split");
          const q = f.nodes[T.id];
          q.normal = [...p.normal], q.offset = p.offset;
        }
      });
    },
    /** A wall along an open sketch line, joined to the body it runs through (rib-feature.ts, document version 91). The body keeps its name. */
    addRib(l, p, f) {
      const u = ke();
      return A("Add rib", (y) => {
        if (y.nodes[l]?.role === "hole")
          throw new Error(h("Select one top-level body for the rib"));
        const $ = nr(y, u, { kind: "rib", ribVersion: 1, source: l, ...Qi(p) });
        return y.nodes[u].name = f ?? y.nodes[l].name, $;
      }), u;
    },
    editRib(l, p) {
      A("Edit rib", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "rib")
          throw new Error(h("Select a body with a rib"));
        rr(f, l, u.kind), delete u.draft, Object.assign(u, Qi(p));
      });
    },
    patternBody(l, p) {
      const f = ke();
      return A("Pattern body", (u) => nr(u, f, { kind: "pattern", source: l, pattern: structuredClone(p) })), f;
    },
    editPattern(l, p) {
      A("Edit pattern", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "pattern")
          throw new Error(h("Select a patterned body"));
        rr(f, l, u.kind), u.pattern = structuredClone(p);
      });
    },
    /** Exact fillet, chamfer, shell or draft of top-level bodies, in one Undo step (document version 41).
     * A `display` mesh is accepted only inside `withKernel` and only for the current model. */
    addExactFeatures(l) {
      if (!l.length)
        throw new Error(h("Select a top-level body for the exact feature"));
      const p = l.map((y) => y.id ?? ke()), u = new Set(l.map((y) => y.settings.operation)).size === 1 ? l[0].settings.operation : void 0;
      return A(u === "fillet" ? "Fillet body" : u === "chamfer" ? "Chamfer body" : u === "shell" ? "Shell body" : u === "draft" ? "Draft body" : u === "sheet" ? "Make sheet metal" : u === "flange" ? "Add flange" : u === "bend" ? "Bend sheet" : u === "cutout" ? "Cut sheet" : u === "extrude" ? "Extrude on face" : u === "cut" ? "Cut into face" : "Add exact features", (y) => (l.forEach(($, T) => {
        if (Object.hasOwn(y.nodes, p[T]))
          throw new Error(h("Object identity already exists"));
        nr(y, p[T], { kind: "exact-feature", featureVersion: 1, source: $.source, ...sr($.settings) }), $.display && r(y, p[T], $.display);
      }), p)), p;
    },
    /** Insert a new exact feature before `targetId` in one Undo step (P19, no new document version). */
    insertExactFeatureBefore(l, p, f = []) {
      const u = p.id ?? ke();
      let y = [];
      return A("Insert exact feature before step", ($) => {
        if (Object.hasOwn($.nodes, u))
          throw new Error(h("Object identity already exists"));
        const T = $.nodes[l];
        if (!T)
          throw new Error(h`Step not found: ${l}`);
        ze($, To(p.settings));
        const q = vd($, l, (G) => {
          const K = $.nodes[G], re = new Set(Object.values($.nodes).map((J) => J.name));
          return {
            kind: "exact-feature",
            featureVersion: 1,
            id: u,
            source: G,
            ...sr(p.settings),
            name: ht(No(p.settings.operation, K?.name ?? T.name), re),
            color: K?.color ?? T.color,
            transform: ct()
          };
        });
        $.nodes = q.document.nodes, $.roots = q.document.roots, y = q.downstream, p.display && r($, u, p.display);
        for (const G of f)
          r($, G.id, G.display);
        const F = new Set(f.map((G) => G.id));
        for (const G of y) {
          const K = $.nodes[G];
          K?.kind === "exact-feature" && !F.has(G) && delete K.display;
        }
      }), { id: u, downstream: y };
    },
    /** A plate of sheet metal in one Undo step (document version 61): a closed sketch extruded by the thickness,
     * as a sheet with its bend radius and K-factor. `sketch` is one of the model, or a new outline. */
    addSheetPlate(l) {
      const p = l.id ?? ke(), f = l.plateId ?? ke(), u = typeof l.sketch == "string" ? l.sketch : l.sketchId ?? ke();
      return A("Make sheet metal", (y) => {
        if ([p, f].some(($) => Object.hasOwn(y.nodes, $)))
          throw new Error(h("Object identity already exists"));
        return typeof l.sketch != "string" && (_n(y, l.sketch), y.sketches ?? (y.sketches = {}), y.sketches[u] = { version: 1, id: u, name: h("Plate"), plane: "XY", profile: structuredClone(l.sketch) }), y.version = Math.max(y.version, 3), y.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: u, distance: l.thickness, symmetric: !1, name: ht(h("Plate"), new Set(y.roots.map(($) => y.nodes[$].name))), color: "#9aa7b4", transform: { ...ct(), ...l.position ? { position: [...l.position] } : {} }, ...l.physics ? { physics: structuredClone(l.physics) } : {} }, y.roots.push(f), nr(y, p, { kind: "exact-feature", featureVersion: 1, source: f, ...sr(l.settings) }), y.nodes[p].name = ht(h("Sheet"), new Set(y.roots.filter(($) => $ !== p).map(($) => y.nodes[$].name))), l.display && r(y, p, l.display), [p];
      }), p;
    },
    /** A sketch on a face of a top-level body, extruded from it or cut into it, in one Undo step (document version 62).
     * `sketch` is a sketch of the model that lies on a face of `source`, or a new one. */
    addFaceSketchFeature(l) {
      const p = l.id ?? ke(), f = typeof l.sketch == "string" ? l.sketch : l.sketchId ?? ke();
      if (!Vl(l.settings.operation))
        throw new Error(h("Extrude or cut a sketch on a face."));
      return A(l.settings.operation === "cut" ? "Cut into face" : l.settings.operation === "mark" ? "Split face" : "Extrude on face", (u) => {
        if (Object.hasOwn(u.nodes, p))
          throw new Error(h("Object identity already exists"));
        if (typeof l.sketch != "string") {
          if (u.sketches?.[f])
            throw new Error(h("Object identity already exists"));
          _n(u, l.sketch.profile), u.sketches ?? (u.sketches = {}), u.sketches[f] = { version: 1, id: f, name: l.sketch.name ?? h("Sketch on face"), plane: qi(l.sketch.plane), profile: structuredClone(l.sketch.profile) };
        }
        return nr(u, p, { kind: "exact-feature", featureVersion: 1, source: l.source, ...sr({ ...l.settings, sketchId: f }) }), l.display && r(u, p, l.display), [p];
      }), p;
    },
    /** A sheet (document version 63) made from points or curves, as a reference body in one Undo step. */
    addSurface(l) {
      const p = l.id ?? ke();
      return A("Add surface", (f) => {
        if (Object.hasOwn(f.nodes, p))
          throw new Error(h("Object identity already exists"));
        ze(f, l.definition.from === "network" ? fs : l.definition.from === "coons" ? Wi : Ao);
        const u = Gi(l.definition, f);
        delete u.distanceValue;
        const y = ht(l.name?.trim() || h("Surface"), new Set(f.roots.map(($) => f.nodes[$].name)));
        return f.nodes[p] = { id: p, kind: "surface", surfaceVersion: 1, ...u, name: y, color: l.color ?? "#5fa8d3", reference: !0, transform: ct() }, f.roots.push(p), l.display && r(f, p, l.display), [p];
      }), p;
    },
    /** A body through closed sketches where they lie (loft-feature.ts, document version 94). */
    addLoft(l, p = {}) {
      const f = p.id ?? ke();
      return A("Loft sketches", (u) => {
        if (Object.hasOwn(u.nodes, f))
          throw new Error(h("Object identity already exists"));
        const y = Xi(Hi(u, l));
        return ze(u, Zi(y)), u.nodes[f] = { id: f, kind: "loft", loftVersion: 1, ...y, name: ht(p.name?.trim() || h("Loft"), new Set(u.roots.map(($) => u.nodes[$].name))), color: "#eea52b", transform: ct() }, u.roots.push(f), p.display && r(u, f, p.display), [f];
      }), f;
    },
    /** Change a loft. `above`: what is made of it, computed again, in the same Undo step. */
    editLoft(l, p, f = {}) {
      A("Edit loft", (u) => {
        const y = u.nodes[l];
        if (y?.kind !== "loft")
          throw new Error(h("Select a loft"));
        sn(u, l);
        for (const T of [...zi, "display"])
          delete y[T];
        const $ = Xi(Hi(u, p));
        ze(u, Zi($)), Object.assign(y, $), f.name?.trim() && (y.name = f.name.trim()), f.display && r(u, l, f.display);
        for (const T of f.above ?? [])
          r(u, T.id, T.display);
      });
    },
    /** Change what a surface is made from. `above`: what is made of it, computed again, in the same Undo step. */
    editSurface(l, p, f, u = []) {
      A("Edit surface", (y) => {
        const $ = y.nodes[l];
        if ($?.kind !== "surface")
          throw new Error(h("Select a surface"));
        sn(y, l);
        const T = Gi(p, y);
        delete T.distanceValue, T.from === "network" ? ze(y, fs) : T.from === "coons" && ze(y, Wi);
        const { id: q, name: F, color: G, transform: K, reference: re, provenance: J, physics: ae } = $;
        y.nodes[l] = { id: l, kind: "surface", surfaceVersion: 1, ...T, name: F, color: G, transform: K, reference: re, ...J ? { provenance: J } : {}, ...ae ? { physics: ae } : {} }, f && r(y, l, f);
        for (const pe of u)
          r(y, pe.id, pe.display);
      });
    },
    /** Thicken, join or split with sheets (document version 63), in one Undo step. The bodies an entry uses (`source`, `others`)
     * leave the top level; the new ones take the place of the first. Two cuts may share their source and sheet (both sides). */
    addSurfaceFeatures(l) {
      if (!l.length)
        throw new Error(h("Select a sheet"));
      const p = l.map((u) => u.id ?? ke()), f = l[0].settings.operation;
      return A(f === "thicken" ? "Thicken sheet" : f === "join" ? "Join sheets" : f === "sheet-fillet" ? "Fillet sheets" : f === "trim" ? "Trim sheet" : f === "extend" ? "Extend sheet" : "Cut with a sheet", (u) => {
        const y = [...new Set(l.flatMap((F) => [F.source, ...F.others ?? []]))], $ = new Set(u.roots.map((F) => u.nodes[F].name));
        for (const F of y) {
          if (!u.roots.includes(F))
            throw new Error(h("Select top-level bodies"));
          if (u.joints?.some((G) => G.bodyA === F || G.bodyB === F))
            throw new Error(h("Detach this body’s joints before adding an exact feature"));
          if (u.tracers?.some((G) => G.bodyId === F))
            throw new Error(h("Remove this body’s motion tracers before adding an exact feature"));
          if (u.nodes[F].role === "hole")
            throw new Error(h("Hole cutters cannot be split; split the body they cut"));
        }
        ze(u, l.some((F) => Ec(F.settings)) ? fs : l.some((F) => Ac(F.settings)) ? Sc : Ao);
        const T = u.roots.indexOf(l[0].source), q = [];
        return l.forEach((F, G) => {
          const { operation: K } = F.settings, re = u.nodes[F.source], J = K === "split" ? F.others ?? [] : K === "trim" ? [F.source] : [F.source, ...F.others ?? []];
          if (!zu(K))
            throw new Error(h("Choose thicken, join or cut"));
          if (Object.hasOwn(u.nodes, p[G]))
            throw new Error(h("Object identity already exists"));
          for (const ve of J)
            if (Sr(u, ve) === !1)
              throw new Error(h`${u.nodes[ve].name} is a solid, not a sheet. Thicken, join and cut take sheets.`);
          if (K === "split" && (Sr(u, F.source) !== !1 || re.reference))
            throw new Error(Sr(u, F.source) ? Yi(re) : h("Reference helpers cannot be combined into printable solids"));
          if (K === "trim") {
            const ve = F.others?.[0] ? u.nodes[F.others[0]] : void 0;
            if (!ve || Sr(u, ve.id) !== !1 || ve.reference)
              throw new Error(ve && Sr(u, ve.id) ? Yi(ve) : h("Reference helpers cannot be combined into printable solids"));
          }
          const ae = re.physics, pe = ht(K === "join" && !F.others?.length ? h`${re.name}, closed` : K === "split" ? F.settings.keep === "below" ? h`${re.name} below the sheet` : h`${re.name} above the sheet` : No(K, re.name), $);
          $.add(pe), u.nodes[p[G]] = {
            kind: "exact-feature",
            featureVersion: 1,
            source: F.source,
            ...F.others?.length ? { others: [...F.others] } : {},
            ...sr(F.settings),
            id: p[G],
            name: pe,
            color: K === "thicken" ? "#8fa3b5" : re.color,
            transform: ct(),
            ...K === "join" || K === "sheet-fillet" || K === "trim" || K === "extend" ? { reference: !0 } : {},
            ...ae && K === "split" ? { physics: structuredClone(ae) } : {}
          }, F.display && r(u, p[G], F.display), q.push(p[G]);
        }), u.roots = u.roots.filter((F) => !y.includes(F)), u.roots.splice(Math.min(T, u.roots.length), 0, ...q), p;
      }), p;
    },
    /** Change an exact feature's settings. Without a new display the old mesh is dropped (stale). */
    /** `above`: features made on it, computed again for the new settings, in the same Undo step. `thickness`: of the plate a sheet is made of. */
    editExactFeature(l, p, f, u = [], y, $) {
      A("Edit exact feature", (T) => {
        const q = T.nodes[l];
        if (q?.kind !== "exact-feature")
          throw new Error(h("Select an exact feature"));
        if ($) {
          if (!q.sketchId)
            throw new Error(h("Only an extrusion or cut on a face has a sketch"));
          if ($.plane !== void 0 && typeof $.plane != "object")
            throw new Error(h("Choose another face; the sketch stays on a face."));
          const G = T.sketches?.[q.sketchId];
          let K = $.plane ? { ...$, plane: qi($.plane) } : { ...$ };
          if (K.profile && G && K.profile.kind !== G.profile.kind) {
            _n(T, K.profile), T.sketches[q.sketchId] = { ...G, profile: { ...structuredClone(K.profile), id: G.profile.id } };
            const { profile: re, ...J } = K;
            K = J;
          } else K.profile && G && (K = { ...K, profile: { ...K.profile, id: G.profile.id } });
          or(T, q.sketchId, K);
        }
        rr(T, l, q.kind), ze(T, To(p));
        const F = { ...q };
        delete F.display;
        for (const G of Eo)
          delete F[G];
        if (T.nodes[l] = { ...F, ...sr(p) }, y !== void 0) {
          const G = T.nodes[q.source];
          if (G.kind !== "extrusion")
            throw new Error(h("Only a plate drawn as a sketch has a thickness to change here. Change the body the sheet was made of."));
          T.nodes[G.id] = { ...G, distance: y };
        }
        f && r(T, l, f);
        for (const G of u)
          r(T, G.id, G.display);
      });
    },
    /** Take an exact feature out again: its source takes its place. `above`: the features made on it, computed again. */
    removeExactFeature(l, p = []) {
      A("Remove exact feature", (f) => {
        if (f.nodes[l]?.kind !== "exact-feature")
          throw new Error(h("Select an exact feature"));
        rr(f, l, "exact-feature");
        const u = f.roots.find(($) => Ss(f, $, l)), y = jd(f, l);
        for (const { id: $, display: T } of p)
          r(f, $, T);
        return [u === void 0 || u === l ? y : u];
      });
    },
    /** Bodies read from a STEP file by the exact kernel, as `exact-body` nodes in one Undo step
     * (document version 45). Only inside `withKernel`: the B-rep and display are the kernel's. */
    /** With `groups` (a STEP file's product structure), the bodies are grouped as the file
     * assembles them: each group lists the indices of its entries and of its parent group. */
    addExactBodies(l, p = "Import STEP", f = []) {
      if (!l.length)
        throw new Error(h("The STEP file holds no solid to import."));
      if (!s)
        throw new Error(h("Imported exact bodies can only be committed by the exact kernel."));
      l.forEach((y, $) => {
        if (y.copyOf && !(Number.isInteger(y.copyOf.source) && y.copyOf.source >= 0 && y.copyOf.source < $ && !l[y.copyOf.source].copyOf))
          throw new Error(h("A repeated part must follow the body it repeats."));
      });
      const u = l.map((y) => y.id ?? ke());
      return A(p, (y) => {
        const $ = l.some((q) => !q.copyOf && q.body.freeform) ? Vi : l.some((q) => q.copyOf) ? Ki : 45;
        ze(y, $), l.some((q) => !q.copyOf && q.looks?.length) && ze(y, Vs);
        const T = new Set(y.roots.map((q) => y.nodes[q].name));
        return l.forEach((q, F) => {
          if (Object.hasOwn(y.nodes, u[F]))
            throw new Error(h("Object identity already exists"));
          const G = ht(q.name.trim() || h("STEP body"), T);
          T.add(G);
          const K = q.color && /^#[0-9a-fA-F]{6}$/.test(q.color) ? q.color : "#9aa7b4";
          if (q.copyOf) {
            const { position: re, rotation: J } = q.copyOf.transform;
            y.nodes[u[F]] = { id: u[F], kind: "instance", instanceVersion: 1, source: u[q.copyOf.source], name: G, color: K, transform: { position: [...re], rotation: [...J], scale: [1, 1, 1] } };
          } else
            y.nodes[u[F]] = {
              ...Ji(q.body),
              id: u[F],
              name: G,
              color: K,
              ...q.looks?.length ? { looks: q.looks.map(([re, J]) => ({ face: Bu(u[F], re), color: J })) } : {},
              transform: { ...ct(), position: q.position ? [...q.position] : [0, 0, 0] }
            };
          y.roots.push(u[F]);
        }), f.length && _d(y, f, u), u;
      }), u;
    },
    /** Replace an existing exact-body's B-rep, display and saved freeform cage in one Undo step (P12d slice 1). */
    updateExactBody(l, p, f = "Edit freeform") {
      if (!s)
        throw new Error(h("Imported exact bodies can only be committed by the exact kernel."));
      A(f, (u) => {
        const y = u.nodes[l];
        if (y?.kind !== "exact-body")
          throw new Error(h("Select an exact body"));
        p.freeform && ze(u, Vi);
        const { name: $, color: T, transform: q, reference: F, role: G, provenance: K, physics: re } = y;
        u.nodes[l] = { ...Ji(p), id: l, name: $, color: T, transform: q, ...F ? { reference: F } : {}, ...G ? { role: G } : {}, ...K ? { provenance: K } : {}, ...re ? { physics: re } : {} };
      });
    },
    /** Commit display meshes the exact kernel computed for the current model, in one Undo step. */
    /** With `edges`, the feature's edges as they are named now (it was chosen before document version 59). */
    setExactFeatureDisplays(l, p) {
      !l.length && !p?.size || A("Recompute exact features", (f) => {
        for (const [u, y] of p ?? [])
          f.sketches?.[u] && (f.sketches[u] = { ...f.sketches[u], profile: structuredClone(y) });
        p?.size && Ei(f);
        for (const { id: u, edges: y } of l)
          if (y) {
            const $ = f.nodes[u];
            if ($?.kind !== "exact-feature")
              throw new Error(h("Select an exact feature"));
            f.nodes[u] = { ...$, edges: Fu(y, !0) };
          }
        for (const { id: u, display: y } of l)
          r(f, u, y);
      });
    },
    fragment(l = i) {
      return Ul(o, l);
    },
    insert(l, p = [0, 0, 0], f = {}) {
      const u = hn(l);
      if (u.parametric && !f.mergeParameters)
        throw new Error(h("Enable parameter namespace merging when inserting a parametric model"));
      const y = f.replace ?? [];
      A(f.label ?? "Add shape", ($) => {
        if (y.length) {
          if (y.some((T) => !$.roots.includes(T)))
            throw new Error(h("Select a top-level body"));
          $.roots = $.roots.filter((T) => !y.includes(T)), $.joints && ($.joints = Hr($.joints.filter((T) => $.roots.includes(T.bodyA) && $.roots.includes(T.bodyB)))), tr($);
        }
        return Aa($, u, (T) => {
          T.transform.position = T.transform.position.map((q, F) => q + p[F]);
        }, f.mergeParameters ? p : void 0, f.keepSuppressed);
      });
    },
    /** Records where bodies come from and under which licence (document version 56). Exports carry it. */
    recordLicence(l, p) {
      if (!l.length || l.some((f) => !o.roots.includes(f)))
        throw new Error(h("Select top-level bodies, or name them"));
      A("Record source and licence", (f) => {
        kn(f), f.version = Math.max(Vr, f.version);
        const u = new TextEncoder().encode(JSON.stringify(l.map(($) => o.nodes[$]))), y = vc(p, { bytes: u, format: "crispcad-body" }, "Recorded for the body as it was in CrispCAD at this time");
        f.provenance = { version: 1, records: [...(f.provenance?.records ?? []).map(($) => structuredClone($)), y] };
        for (const $ of l)
          f.nodes[$] = { ...f.nodes[$], provenance: [...f.nodes[$].provenance ?? [], y.id] };
        return [...l];
      });
    },
    /** Takes back licences the user recorded. Records from a library or an imported file stay. */
    clearRecordedLicence(l) {
      const p = new Set((o.version >= 5 ? o.provenance?.records ?? [] : []).filter((u) => u.asset.licence.review === "declared" && u.selectedFile.format === "crispcad-body").map((u) => u.id)), f = l.filter((u) => o.nodes[u]?.provenance?.some((y) => p.has(y)));
      return f.length && A("Remove recorded licence", (u) => {
        for (const y of f) {
          const { provenance: $, ...T } = u.nodes[y], q = $.filter((F) => !p.has(F));
          u.nodes[y] = { ...T, ...q.length ? { provenance: q } : {} };
        }
        return Bi(u), u.provenance?.records.length || delete u.provenance, [...l];
      }), f.length;
    },
    /** Standard parts (fasteners.ts) placed by world transforms, in one Undo step. Each fragment
     * root gets `transform` composed with its own. Returns the new root ids. */
    insertPlaced(l, p = "Insert standard parts") {
      if (!l.length)
        throw new Error(h("Nothing to insert"));
      const f = l.map((y) => hn(y.fragment));
      if (f.some((y) => y.parametric))
        throw new Error(h("Enable parameter namespace merging when inserting a parametric model"));
      let u = [];
      return A(p, (y) => (u = f.flatMap(($, T) => Aa(y, $, (q) => {
        q.transform = Nd(l[T].transform, q.transform);
      })), u)), u;
    },
    /** Standard holes (`hole` nodes, document version 47) in one Undo step. With `target`, the
     * holes cut that top-level body: they join it when it is already a solid/hole union, otherwise
     * the body and the holes become one. Returns the hole ids. */
    addStandardHoles(l, p, f = "Add standard hole") {
      if (!l.length)
        throw new Error(h("Nothing to insert"));
      const u = l.map(() => ke());
      return A(f, (y) => {
        ze(y, 47);
        const $ = new Set(Object.values(y.nodes).map((T) => T.name));
        return l.forEach((T, q) => {
          const F = ht(T.name ?? h`${T.hole.standard.thread} hole`, $);
          $.add(F), y.nodes[u[q]] = { ...structuredClone(T.hole), id: u[q], name: F, color: "#7d8794", role: "hole", transform: structuredClone(T.transform) };
        }), ce(y, u, p, $);
      }), u;
    },
    add(l, p = {}) {
      const f = ke();
      return A(`Add ${l.kind}`, (u) => (u.nodes[f] = { ...structuredClone(l), id: f, name: ht(p.name ?? `${l.kind[0].toUpperCase()}${l.kind.slice(1)}`, new Set(u.roots.map((y) => u.nodes[y].name))), color: p.color ?? "#eea52b", transform: structuredClone(p.transform ?? ct()) }, u.roots.push(f), [f])), f;
    },
    /** Colour and finish of whole bodies (document version 103). `finish: null`: like the body they were made from; `faces: null`: no face looks different any more. */
    dressBodies(l, p = i) {
      A("Change finish", (f) => {
        const u = [...new Set(p)];
        if (!u.length || !u.every((y) => f.roots.includes(y)))
          throw new Error(h("Select a top-level body"));
        if (l.finish != null && !Ru(l.finish))
          throw new Error(h`A finish is one of ${Lu.join(", ")}.`);
        if (l.finish !== void 0 && u.some((y) => f.nodes[y].reference))
          throw new Error(h("Reference helpers have no finish."));
        l.finish && ze(f, Vs);
        for (const y of u) {
          if (l.faces === null) {
            const T = [...kc(f, y).keys()];
            T.length && Ui(f, y, T, { color: null, finish: null });
          }
          const $ = { ...f.nodes[y], ...l.color ? { color: l.color.toLowerCase() } : {} };
          l.finish === null ? delete $.finish : l.finish && ($.finish = l.finish), f.nodes[y] = $;
        }
      });
    },
    /** Colour or finish of single faces, by their stable names (document version 103). */
    paintFaces(l, p, f) {
      A("Paint faces", (u) => {
        ze(u, Vs), Ui(u, l, p, f);
      });
    },
    update(l, p) {
      A("Edit object", (f) => {
        if (!f.nodes[l])
          throw new Error(h("Object does not exist"));
        if (sn(f, l), f.version >= 5 && "provenance" in p)
          throw new Error("Use attachProvenance to record sources");
        if ("looks" in p || "finish" in p)
          throw new Error(h("Change how a body looks with paintFaces or dressBodies"));
        if ("program" in p)
          throw new Error(h("Use updateCode to edit a code program"));
        if ("generator" in p)
          throw new Error(h("Use shape regeneration to change generator inputs"));
        if (f.nodes[l].kind === "exact-body" && ["brep", "display", "measures", "origin", "bodyVersion"].some((y) => y in p))
          throw new Error(h("An imported exact body keeps its B-rep; import the STEP file again to replace it"));
        if (f.nodes[l].kind === "surface" && ["display", "surfaceVersion", "reference", ..._u].some((y) => y in p))
          throw new Error(h("A surface is a sheet: it stays a reference body. Change what it is made from with surface edit."));
        if (f.nodes[l].kind === "loft" && ["display", "loftVersion", ...zi].some((y) => y in p))
          throw new Error(h("Change a loft with Edit loft"));
        if (f.nodes[l].kind === "exact-feature" && ["display", "source", "others", "featureVersion", ...Eo].some((y) => y in p))
          throw new Error(h("Edit an exact feature with Edit exact feature, or recompute it with the exact kernel"));
        if (p.id && p.id !== l || p.kind && p.kind !== f.nodes[l].kind)
          throw new Error(h("Cannot change object identity or kind"));
        p.physics?.massOverride !== void 0 && ze(f, Li), p.physics?.collisionMode !== void 0 && ze(f, Fi);
        const u = Pu(f.nodes[l], { ...f.nodes[l], ...structuredClone(p) });
        Zr(f, u), f.nodes[l] = u;
      });
    },
    transform(l) {
      A("Transform selection", (p) => {
        for (const { id: f, transform: u } of l) {
          if (!p.nodes[f])
            throw new Error(h("Object does not exist"));
          sn(p, f);
          const y = { ...p.nodes[f], transform: Tu(p.nodes[f], structuredClone(u)) };
          Zr(p, y), p.nodes[f] = y;
        }
      });
    },
    setRole(l, p = i) {
      A("Change solid/hole role", (f) => {
        const u = [...new Set(p)];
        if (!u.length || !u.every((y) => f.roots.includes(y)))
          throw new Error(h("Select a top-level body"));
        if (u.some((y) => f.nodes[y].reference))
          throw new Error(h("Reference helpers cannot be hole cutters"));
        if (l === "hole" && f.joints?.some((y) => u.includes(y.bodyA) || u.includes(y.bodyB)))
          throw new Error(h("Detach the selected bodies’ joints before changing them to holes"));
        f.version = Math.max(f.version, 7);
        for (const y of u)
          f.nodes[y] = { ...f.nodes[y], role: l };
        tr(f);
      });
    },
    /** `keepTools`: the bodies after the first stay as they are (document version 101). The cut follows their shape, not their place. */
    combine(l, p = i, f = {}) {
      const u = [...new Set(p)], y = ke(), $ = f.keepTools ? u.slice(1) : [];
      if ($.length && l === "union")
        throw new Error(h("Only cutting and intersecting can keep the tool"));
      return A(l === "subtract" ? "Subtract (first selected is the base)" : l, (T) => {
        if (u.length < 2 || !u.every((Ie) => T.roots.includes(Ie)))
          throw new Error(h("Select at least two top-level bodies"));
        if (u.some((Ie) => T.nodes[Ie].reference))
          throw new Error(h("Reference helpers cannot be combined into printable solids"));
        const q = u.filter((Ie) => !$.includes(Ie)), F = q.find((Ie) => T.nodes[Ie].kind === "instance");
        if (F)
          throw new Error(h`${T.nodes[F].name} must stay a top-level body; unlink it before combining or changing it`);
        if (T.joints?.some((Ie) => q.includes(Ie.bodyA) || q.includes(Ie.bodyB)))
          throw new Error(h("Detach the selected bodies’ joints before combining them"));
        const G = l === "union" ? u.filter((Ie) => T.nodes[Ie].role === "hole") : [], K = u.filter((Ie) => !G.includes(Ie)), re = G.length > 0, J = K.length ? K : u, ae = J[0], pe = T.nodes[ae].physics ?? an();
        if (J.some((Ie) => {
          if ($.includes(Ie))
            return !1;
          const L = T.nodes[Ie].physics ?? an();
          return L.densityKgM3 !== pe.densityKgM3 || L.friction !== pe.friction || L.restitution !== pe.restitution || L.motion !== pe.motion;
        }))
          throw new Error(h("Combined solids must share density, contact material and motion type. Keep different materials as separate bodies."));
        T.nodes[y] = { id: y, kind: "boolean", operation: l, inputs: u.map((Ie) => $.includes(Ie) ? Ca(T, Ie) : Ie), ...re ? { useHoleRoles: !0, ...K.length ? {} : { role: "hole" } } : {}, name: l[0].toUpperCase() + l.slice(1), color: T.nodes[ae].color, transform: ct(), physics: { ...pe, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0, massOverride: void 0 } }, re && (T.version = Math.max(T.version, 7));
        const ve = Math.min(...u.map((Ie) => T.roots.indexOf(Ie)));
        return T.roots = T.roots.filter((Ie) => !q.includes(Ie)), T.roots.splice(Math.min(ve, T.roots.length), 0, y), [y];
      }), y;
    },
    separate(l) {
      A("Separate operands", (p) => {
        const f = p.nodes[l];
        if (f?.kind !== "boolean" || !p.roots.includes(l))
          throw new Error(h("Select a top-level operation"));
        if (p.joints?.some((y) => y.bodyA === l || y.bodyB === l))
          throw new Error(h("Detach this body’s joints before separating its operands"));
        if (JSON.stringify(f.transform) !== JSON.stringify(ct()))
          throw new Error(h("Reset the operation transform before separating its operands"));
        if (p.version >= 5 && f.provenance)
          for (const y of f.inputs)
            p.nodes[y].provenance = [.../* @__PURE__ */ new Set([...p.nodes[y].provenance ?? [], ...f.provenance])];
        const u = f.inputs.filter((y) => p.nodes[y].kind !== "instance");
        return p.roots.splice(p.roots.indexOf(l), 1, ...u), tr(p), Bi(p), p.parametric && (p.parametric.bindings = p.parametric.bindings.filter((y) => y.nodeId !== l)), u;
      });
    },
    duplicate(l = i, p) {
      A("Duplicate", (f) => {
        const u = l.filter((re) => f.roots.includes(re));
        if (!u.length)
          throw new Error(h("Select a top-level body"));
        const y = p?.position?.[0] ?? 10, $ = p?.position?.[1] ?? 0, T = p?.position?.[2] ?? 0, q = f.parametric?.bindings.slice() ?? [], F = [], G = /* @__PURE__ */ new Map(), K = /* @__PURE__ */ new Map();
        for (const re of u) {
          const J = /* @__PURE__ */ new Map(), ae = (Ie) => {
            if (J.has(Ie))
              return J.get(Ie);
            const L = ke();
            J.set(Ie, L);
            const R = hs(f.nodes[Ie]);
            if (R.id = L, R.kind === "boolean" && (R.inputs = R.inputs.map(ae)), (R.kind === "mirror" || R.kind === "split" || R.kind === "rib" || R.kind === "pattern" || R.kind === "exact-feature") && (R.source = ae(R.source)), R.kind === "exact-feature" && Object.assign(R, Ms(R, (de) => J.get(de))), R.kind === "exact-feature" && R.sketchId && f.sketches?.[R.sketchId]) {
              const de = structuredClone(f.sketches[R.sketchId]);
              de.id = ke(), de.profile.id = ke(), delete de.artworkSourceId, delete de.artworkProfile, typeof de.plane == "object" && "face" in de.plane && (de.plane = { ...de.plane, face: Xo(de.plane.face, (U) => J.get(U)) }), de.profile.kind === "drawing" && xc(de.profile, (U) => J.get(U)), f.sketches[de.id] = de, R.sketchId = de.id;
            }
            const z = (de) => {
              let U = G.get(de);
              if (!U) {
                U = ke(), G.set(de, U);
                const fe = structuredClone(f.sketches[de]);
                fe.id = U, fe.profile.id = ke(), delete fe.artworkSourceId, delete fe.artworkProfile, f.sketches[U] = fe;
              }
              return U;
            };
            return (Go(R) || R.kind === "rib") && (R.sketchId = z(R.sketchId)), R.kind === "loft" && Mc(R, z), R.kind === "code" && R.sweep && (R.sweep = $c(R.sweep, z)), f.nodes[L] = R, L;
          }, pe = ae(re);
          Du(f, J), Wo(f, J.values(), (Ie) => J.get(Ie));
          const ve = f.nodes[pe];
          ve.name = ht(ve.name.replace(/(?: copy| Kopie)(?: \d+)?$/, "") + h(" copy"), new Set(f.roots.map((Ie) => f.nodes[Ie].name))), ve.transform.position[0] += y, ve.transform.position[1] += $, ve.transform.position[2] += T, p?.rotation && (ve.transform.rotation[0] += p.rotation[0], ve.transform.rotation[1] += p.rotation[1], ve.transform.rotation[2] += p.rotation[2]), p?.scale && (ve.transform.scale[0] *= p.scale[0], ve.transform.scale[1] *= p.scale[1], ve.transform.scale[2] *= p.scale[2]), f.roots.push(pe), F.push(pe);
          for (const [Ie, L] of J)
            K.set(Ie, L);
          f.parametric && f.parametric.bindings.push(...q.filter((Ie) => J.has(Ie.nodeId)).map((Ie) => ({ ...Ie, nodeId: J.get(Ie.nodeId), expression: Ie.nodeId === re && Ie.property === "positionX" && y !== 0 ? Nu(Ie.expression, f.parametric, y) : Ie.expression })));
        }
        if (yc(f, f, K, [...K.values()].flatMap((re) => Tr(f.nodes[re]))), wc(f, f, K), f.version >= 8 && f.tracers) {
          const re = f.tracers.slice();
          f.tracers.push(...re.filter((J) => K.has(J.bodyId)).map((J) => ({ ...structuredClone(J), id: ke(), bodyId: K.get(J.bodyId) })));
        }
        return f.joints && f.joints.push(...Hc(f.joints.filter((re) => u.includes(re.bodyA) && u.includes(re.bodyB)), K, f.joints)), F;
      });
    },
    remove(l = i, p = "Delete") {
      A(p, (f) => {
        if (!l.some((y) => f.roots.includes(y)))
          throw new Error(h("Select a top-level body"));
        f.roots = f.roots.filter((y) => !l.includes(y)), f.joints && (f.joints = Hr(f.joints.filter((y) => f.roots.includes(y.bodyA) && f.roots.includes(y.bodyB))));
        const u = f.nodes;
        f.nodes = { ...u }, tr(f);
        for (const y of Object.values(f.nodes))
          if (y.kind === "loft") {
            const $ = ju(y).find((T) => !f.nodes[T]);
            if ($)
              throw new Error(h`${y.name} starts at a face of ${u[$].name}. Delete it as well, or take that sketch out of it first.`);
          }
        return [];
      });
    },
    setInitialVelocity(l, p, f) {
      A("Set initial velocity", (u) => {
        if (Rn(u), !u.roots.includes(l))
          throw new Error(h("Select a top-level body"));
        u.nodes[l].physics = { ...u.nodes[l].physics ?? an(), initialVelocityMmS: [...p], initialAngularVelocityDps: [...f] };
      });
    },
    setSimulation(l) {
      A("Configure simulation", (p) => {
        Rn(p), (l.ignoreJointedCollisions !== void 0 || l.collisionExclusions !== void 0) && ze(p, Fi), p.simulation = structuredClone(l);
      });
    },
    applyPhysicsMaterial(l, p = i) {
      A("Change physics material", (f) => {
        if (!p.length)
          throw new Error(h("Select a top-level body"));
        for (const u of p) {
          if (!f.roots.includes(u) || f.nodes[u].reference || f.nodes[u].role === "hole")
            throw new Error(h("Select a top-level body"));
          f.nodes[u].physics = Ou(f.nodes[u].physics ?? an(), l);
        }
      });
    },
    /** Set or clear explicit mass, centre-of-mass or inertia overrides (document version 78). */
    setMassOverride(l, p) {
      A(p ? "Set mass override" : "Clear mass override", (f) => {
        if (!f.roots.includes(l) || f.nodes[l].reference || f.nodes[l].role === "hole")
          throw new Error(h("Select a top-level body"));
        const u = f.nodes[l].physics ?? an();
        if (p === void 0) {
          const $ = { ...u };
          delete $.massOverride, f.nodes[l].physics = $;
          return;
        }
        ze(f, Li);
        const y = {};
        p.massKg !== void 0 && (y.massKg = p.massKg), p.centerOfMassMm !== void 0 && (y.centerOfMassMm = [...p.centerOfMassMm]), p.inertiaKgMm2 !== void 0 && (y.inertiaKgMm2 = [...p.inertiaKgMm2]), f.nodes[l].physics = { ...u, massOverride: y };
      });
    },
    addJoint(l, p, f, u, y, $ = {}) {
      let T = "";
      return A("Add connector", (q) => {
        Rn(q);
        const F = Ri(q, l, p, f, u, y, $);
        ["hinge", "slider"].includes(l) && (F.control = { port: bc(q.joints ?? []) }), T = F.id, (q.joints ?? (q.joints = [])).push(F);
      }), T;
    },
    moveJoint(l, p, f) {
      A("Move connector", (u) => {
        const y = u.joints?.find((T) => T.id === l);
        if (!y)
          throw new Error(h("Unknown connector"));
        const $ = Ri(u, y.kind, y.bodyA, y.bodyB, p, f);
        for (const T of ["anchorA", "anchorB", "axisA", "axisB"])
          y[T] = $[T];
      });
    },
    updateJoint(l, p) {
      A("Edit connector", (f) => {
        const u = f.joints?.find((y) => y.id === l);
        if (!u)
          throw new Error(h("Unknown connector"));
        (p.spring !== void 0 || p.drive !== void 0) && ze(f, Iu), Object.assign(u, structuredClone(p)), "spring" in p && p.spring === void 0 && delete u.spring, "drive" in p && p.drive === void 0 && delete u.drive;
      });
    },
    /** Printer profiles (document version 69): one Undo step each. The active one sizes every script parameter that names a fit. */
    editPrinters(l, p, f = []) {
      D(l, p, f);
    },
    addPrinterProfile(l, p = !0) {
      const f = l.id ?? ke();
      return D("Add printer profile", (u) => {
        if (u.profiles.some((y) => y.id === f))
          throw new Error(h("That printer profile exists already"));
        u.profiles.push(structuredClone({ ...l, id: f })), p && (u.active = f);
      }), f;
    },
    /** Requirements kept in the model (document version 64): one Undo step each; returns the new one's id. */
    addRequirement(l) {
      const p = l.id ?? ke();
      return A("Add requirement", (f) => {
        ze(f, l.face !== void 0 || l.direction !== void 0 ? Pi : Cu), f.requirements = [...f.requirements ?? [], structuredClone({ ...l, id: p })];
      }), p;
    },
    updateRequirement(l, p) {
      A("Edit requirement", (f) => {
        const u = f.requirements ?? [], y = u.findIndex((T) => T.id === l);
        if (y < 0)
          throw new Error(h("No such requirement"));
        const $ = { ...u[y], ...structuredClone(p) };
        for (const T of Object.keys($))
          $[T] === void 0 && delete $[T];
        ($.face !== void 0 || $.direction !== void 0) && ze(f, Pi), f.requirements = u.map((T, q) => q === y ? $ : T);
      });
    },
    /** Building instructions (document version 66): the whole block replaced in one Undo step; undefined removes it. */
    setInstructions(l, p = "Edit building steps") {
      A(p, (f) => {
        if (!l) {
          delete f.instructions;
          return;
        }
        ze(f, l.steps.some((u) => u.view !== void 0) ? pc : gc), f.instructions = structuredClone(l), Au(f);
      });
    },
    removeRequirement(l) {
      A("Remove requirement", (p) => {
        const f = p.requirements ?? [];
        if (!f.some((y) => y.id === l))
          throw new Error(h("No such requirement"));
        const u = f.filter((y) => y.id !== l);
        u.length ? p.requirements = u : delete p.requirements;
      });
    },
    removeJoint(l) {
      A("Remove connector", (p) => {
        p.joints && (p.joints = Hr(p.joints.filter((f) => f.id !== l)));
      });
    },
    /** Couple two hinges as meshing gears: ω(second) = ratio · ω(first), relative to each hinge frame. */
    meshGears(l, p, f) {
      A("Mesh gears", (u) => {
        const y = u.joints?.find((T) => T.id === l), $ = u.joints?.find((T) => T.id === p);
        if (y?.kind !== "hinge" || $?.kind !== "hinge" || y === $)
          throw new Error(h("Choose two different hinge connectors"));
        if (!Number.isFinite(f) || Math.abs(f) < 1e-3 || Math.abs(f) > 1e3)
          throw new Error(h("Gear ratio must be between 0.001 and 1000 in magnitude"));
        Rn(u), delete $.gearMesh, y.gearMesh = { joint: $.id, ratio: f };
      });
    },
    unmeshGears(l) {
      A("Unmesh gears", (p) => {
        const f = p.joints?.find((u) => u.id === l);
        if (!f?.gearMesh)
          throw new Error(h("This connector has no gear mesh"));
        delete f.gearMesh;
      });
    },
    addTracer(l, p, f = "#ef8354") {
      let u = "";
      return A("Add motion tracer", (y) => {
        Rn(y), u = ke(), (y.tracers ?? (y.tracers = [])).push({ id: u, bodyId: l, point: [...p], color: f });
      }), u;
    },
    removeTracer(l) {
      A("Remove motion tracer", (p) => {
        p.version >= 8 && (p.tracers = p.tracers?.filter((f) => f.id !== l));
      });
    },
    setMotorPort(l, p) {
      A("Configure motor port", (f) => {
        const u = f.joints?.find((y) => y.id === l);
        if (!u || !["hinge", "slider"].includes(u.kind))
          throw new Error(h("Unknown hinge joint"));
        p === null ? delete u.control : u.control = { port: p };
      });
    },
    detachJoints(l = i) {
      A("Detach joints", (p) => {
        p.joints && (p.joints = Hr(p.joints.filter((f) => !l.includes(f.bodyA) && !l.includes(f.bodyB))));
      });
    },
    undo() {
      const l = w.pop();
      if (!l)
        return;
      const p = c;
      E.push(B()), { document: o, selection: i, label: c } = l, a++, N({ version: 1, kind: "undo" }, `Undo: ${p}`), _();
    },
    redo() {
      const l = E.pop();
      l && (w.push(B()), { document: o, selection: i, label: c } = l, a++, N({ version: 1, kind: "redo" }, `Redo: ${c}`), _());
    },
    /** Takes another state of this project (from a connected agent) as one Undo step. */
    replaceDocument(l, p) {
      const f = hn(l);
      if (f.id !== o.id)
        throw new Error(h("The change belongs to another project."));
      A(p, (u) => {
        const y = u;
        for (const $ of Object.keys(y))
          delete y[$];
        return Object.assign(y, structuredClone(f)), i.filter(($) => f.roots.includes($));
      });
    },
    load(l) {
      o = Wr(typeof l == "string" ? zl(l) : hn(l)), d = !1, i = [], w.length = 0, E.length = 0, c = "Opened", a++, _();
    },
    serialize() {
      return cc(o);
    },
    dispose() {
      x = !0, k.clear(), b.clear(), w.length = 0, E.length = 0;
    }
  };
  return ue;
}
const br = { value: -1 / 0, exact: !0 }, Es = { value: 1 / 0, exact: !1 }, es = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ni = (e) => 1e-9 * (1 + Math.abs(e)), Ia = /* @__PURE__ */ new WeakMap();
function Ld(e) {
  let t = Ia.get(e);
  return t || (t = Rf(e), Ia.set(e, t)), t;
}
function _o(e) {
  if (!e.length)
    return br;
  const t = Math.max(...e.map((n) => n.value));
  return { value: t, exact: t === -1 / 0 || e.some((n) => n.exact && n.value >= t - ni(t)) };
}
function tl(e) {
  const [t, ...n] = e;
  return !t || t.value === -1 / 0 ? br : { value: t.value, exact: t.exact && n.every((s) => s.value < t.value - ni(t.value)) };
}
const nl = (e) => ({ value: e.reduce((t, n) => t + n.value, 0), exact: e.every((t) => t.exact) }), rl = (e) => e.length === 1 ? e[0] : { value: Math.min(...e.map((t) => t.value)), exact: !1 };
function Fd(e) {
  const t = e * Math.PI / 180;
  return [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)];
}
function Oa(e, t) {
  const n = Math.hypot(...e), [s, r, o] = e.map((x) => x / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), d = 1 - a;
  return [d * s * s + a, d * s * r - c * o, d * s * o + c * r, d * s * r + c * o, d * r * r + a, d * r * o - c * s, d * s * o - c * r, d * r * o + c * s, d * o * o + a];
}
const Xs = (e, t) => [e[0] * t[0] + e[3] * t[1] + e[6] * t[2], e[1] * t[0] + e[4] * t[1] + e[7] * t[2], e[2] * t[0] + e[5] * t[1] + e[8] * t[2]];
function qt(e, t) {
  const [n, s] = t;
  switch (e.kind) {
    case "empty":
      return br;
    case "polygon": {
      let r = -1 / 0;
      for (const o of e.contours)
        for (const i of o)
          r = Math.max(r, i[0] * n + i[1] * s);
      return { value: r, exact: !0 };
    }
    case "circle":
      return { value: e.radius * Math.hypot(n, s), exact: !0 };
    case "rectangle":
      return e.center ? { value: Math.abs(n) * e.size[0] / 2 + Math.abs(s) * e.size[1] / 2, exact: !0 } : { value: Math.max(0, n * e.size[0]) + Math.max(0, s * e.size[1]), exact: !0 };
    case "move": {
      const r = qt(e.profile, t);
      return { value: r.value + n * e.vector[0] + s * e.vector[1], exact: r.exact };
    }
    case "scale":
      return qt(e.profile, [n * e.vector[0], s * e.vector[1]]);
    case "rotate": {
      const [r, o, i, a] = Fd(e.angle);
      return qt(e.profile, [r * n + i * s, o * n + a * s]);
    }
    case "affine": {
      const r = e.matrix, o = qt(e.profile, [r[0] * n + r[3] * s, r[1] * n + r[4] * s]);
      return { value: o.value + n * r[2] + s * r[5], exact: o.exact };
    }
    case "offset": {
      const r = qt(e.profile, t);
      return e.distance >= 0 && e.round ? { value: r.value + e.distance * Math.hypot(n, s), exact: r.exact } : e.distance <= 0 ? { value: r.value, exact: e.distance === 0 && r.exact } : Es;
    }
    case "union":
    case "hull":
      return _o(e.profiles.map((r) => qt(r, t)));
    case "subtract":
      return tl(e.profiles.map((r) => qt(r, t)));
    case "intersect":
      return rl(e.profiles.map((r) => qt(r, t)));
    case "minkowski":
      return nl(e.profiles.map((r) => qt(r, t)));
    default:
      return Es;
  }
}
function Ft(e, t) {
  const [n, s, r] = t, o = Math.hypot(n, s);
  switch (e.kind) {
    case "empty":
      return br;
    case "box":
      return { value: Math.abs(n) * e.size[0] / 2 + Math.abs(s) * e.size[1] / 2 + Math.abs(r) * e.size[2] / 2, exact: !0 };
    case "cylinder":
      return { value: e.radius * o + Math.abs(r) * e.height / 2, exact: !0 };
    case "frustum":
      return { value: Math.max(e.bottom * o - r * e.height / 2, e.top * o + r * e.height / 2), exact: !0 };
    case "sphere":
      return { value: e.radius * Math.hypot(n, s, r), exact: !0 };
    case "polyhedron": {
      if (e.smooth)
        return { value: Pf(Ld(e.smooth), t), exact: !0 };
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, es(a, t));
      return { value: i, exact: !0 };
    }
    case "extrude": {
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, a[0] * n + a[1] * s);
      return { value: i + Math.max(0, r * e.height), exact: !0 };
    }
    case "profile-extrude": {
      if (e.twist !== 0 || e.scaleTop[0] !== 1 || e.scaleTop[1] !== 1)
        return Es;
      const i = qt(e.profile, [n, s]);
      return { value: i.value + Math.max(0, r * e.height), exact: i.exact };
    }
    case "revolve": {
      if (e.angle === 0)
        return br;
      const i = Math.min(Math.abs(e.angle), 360) * Math.PI / 180, [a, c] = e.angle > 0 ? [0, i] : [-i, 0], d = (N) => n * Math.cos(N) + s * Math.sin(N), x = Math.atan2(s, n), w = (N) => i >= 2 * Math.PI - 1e-12 || [N - 2 * Math.PI, N, N + 2 * Math.PI].some((C) => C >= a && C <= c), E = w(x) ? o : Math.max(d(a), d(c)), k = w(x + Math.PI) ? -o : Math.min(d(a), d(c)), b = _o([qt(e.profile, [E, r]), qt(e.profile, [k, r])]), P = qt(e.profile, [-1, 0]);
      return { value: b.value, exact: b.exact && P.exact && P.value <= ni(0) };
    }
    case "move": {
      const i = Ft(e.shape, t);
      return { value: i.value + es(t, e.vector), exact: i.exact };
    }
    case "scale":
      return Ft(e.shape, [n * e.vector[0], s * e.vector[1], r * e.vector[2]]);
    case "rotate": {
      let i = t;
      for (const [a, c] of [[[0, 0, 1], e.vector[2]], [[0, 1, 0], e.vector[1]], [[1, 0, 0], e.vector[0]]])
        c && (i = Xs(Oa(a, c), i));
      return Ft(e.shape, i);
    }
    case "axisRotate":
      return Ft(e.shape, Xs(Oa(e.vector, e.angle), t));
    case "mirror": {
      const i = Math.hypot(...e.vector);
      if (i < 1e-12)
        return Ft(e.shape, t);
      const a = e.vector.map((d) => d / i), c = 2 * es(a, t);
      return Ft(e.shape, [n - c * a[0], s - c * a[1], r - c * a[2]]);
    }
    case "affine": {
      const i = e.matrix, a = Ft(e.shape, Xs([i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t));
      return { value: a.value + n * i[3] + s * i[7] + r * i[11], exact: a.exact };
    }
    case "repeat": {
      if (e.count < 1)
        return br;
      const i = Ft(e.shape, t);
      return { value: i.value + Math.max(0, (e.count - 1) * es(t, e.step)), exact: i.exact };
    }
    case "union":
    case "hull":
      return _o(e.shapes.map((i) => Ft(i, t)));
    case "subtract":
      return tl(e.shapes.map((i) => Ft(i, t)));
    case "intersect":
      return rl(e.shapes.map((i) => Ft(i, t)));
    case "minkowski":
      return nl(e.shapes.map((i) => Ft(i, t)));
    default:
      return Es;
  }
}
function Hs(e) {
  const t = [], n = [], s = { min: [], max: [] };
  for (let r = 0; r < 3; r++) {
    const o = [0, 0, 0];
    o[r] = 1;
    const i = Ft(e, o);
    o[r] = -1;
    const a = Ft(e, o);
    n.push(i.exact && Number.isFinite(i.value) ? i.value : void 0), t.push(a.exact && Number.isFinite(a.value) ? -a.value : void 0), s.max.push(i.value), s.min.push(-a.value);
  }
  return { min: t, max: n, limit: s };
}
async function sl(e, t) {
  const n = hn(e);
  if (n.version < 5)
    throw new Error("No recorded library provenance for selected geometry; legacy fields are opaque.");
  if (!["stl", "3mf"].includes(t.format) || typeof t.filename != "string" || !t.filename.trim() || t.filename.length > 240 || /[\u0000-\u001f\u007f/\\]/.test(t.filename) || !(t.format === "stl" ? /\.stl$/i : /\.model$/i).test(t.filename))
    throw new Error("Attribution requires an STL or 3MF model part filename without a path.");
  if (!(t.bytes instanceof Uint8Array) || !t.bytes.byteLength)
    throw new Error("Attribution requires nonempty export bytes.");
  if (!Wc(t.modificationNotes))
    throw new Error("Explicit export modification notes are required.");
  const s = [...t.rootIds ?? n.roots.filter((b) => Do(n, b))];
  if (!s.length || new Set(s).size !== s.length || s.some((b) => !Do(n, b)))
    throw new Error("Attribution requires distinct printable document roots.");
  const r = Xc(n, t.format, s), o = [...r.records], i = r.nodes.map(({ id: b, provenanceIds: P }) => ({ id: b, provenanceIds: [...P] }));
  if (!o.length)
    throw new Error("No recorded library provenance for selected geometry.");
  const a = t.bytes.slice(), { filename: c, format: d } = t, x = t.modificationNotes, w = new TextEncoder().encode(cc(n)), [E, k] = await Promise.all([xr(a), xr(w)]);
  return {
    format: "brickwright-model-attribution",
    version: 1,
    scope: "recorded-library-provenance",
    geometryBinding: "caller-supplied-export",
    output: { filename: c, format: d, sha256: E, bytes: a.byteLength, units: "mm", modificationNotes: x },
    project: { id: n.id, title: n.title, sha256: k, hashEncoding: "utf8-serializeDocument" },
    rootIds: s,
    nodes: i,
    records: o,
    ...r.terms.nonCommercial.length ? { nonCommercialUseConfirmed: !0 } : {}
  };
}
function Bd(e) {
  const t = [
    `Credits and licences for: ${e.project.title}`,
    "",
    `This model contains ${e.records.length} recorded source${e.records.length === 1 ? "" : "s"}. Keep these credits with the model when you share it.`,
    `Changes before this export: ${e.output.modificationNotes}`,
    ""
  ], n = ic(e.records);
  n.nonCommercial.length && t.push(`Non-commercial use only: ${n.nonCommercial.join(", ")}. Exported after the user confirmed non-commercial use.`, "");
  for (const { asset: s, selectedFile: r, modificationNotes: o } of e.records)
    t.push(`${s.title} (version ${s.version})`, `  Author: ${s.author}`, `  Licence: ${s.licence.spdx}`, `  Attribution: ${s.licence.attribution}`, `  Source: ${s.sourceUrl}`, `  File: ${r.url ?? r.path} (SHA-256 ${r.sha256})`, `  Changes when inserted: ${o}`, "");
  return t.join(`
`);
}
class ja {
  constructor(t, n) {
    Fe(this, "source");
    Fe(this, "color");
    this.source = t, this.color = n;
  }
}
class rn {
  constructor(t, n) {
    Fe(this, "points");
    Fe(this, "source");
    this.points = t, this.source = n ?? `polygon2d([${t.map((s) => "[" + s.join(", ") + "]").join(", ")}])`;
  }
}
class ts {
  constructor(t) {
    Fe(this, "points");
    this.points = t;
  }
}
let zn = class {
  constructor(t, n) {
    Fe(this, "node");
    Fe(this, "scope");
    this.node = t, this.scope = n;
  }
}, wn = class {
  constructor(t, n) {
    Fe(this, "path");
    Fe(this, "receiver");
    this.path = t, this.receiver = n;
  }
}, zd = class {
  constructor(t) {
    Fe(this, "value");
    this.value = t;
  }
}, ns = class {
  constructor(t) {
    Fe(this, "parent");
    Fe(this, "values", /* @__PURE__ */ new Map());
    Fe(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
};
const Zs = Object.freeze({ steps: 2e4, loopIterations: 64, arrayItems: 256, callDepth: 32, astDepth: 128, astNodes: 8192 });
function Ud(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new gr(h("Expected source text"), 0, "");
  let s = 0, r = 0, o = 0, i = !1, a = !1;
  const c = (L, R, z = "invalid-source") => {
    throw new gr(L, R?.start ?? o, e, z);
  }, d = (L, R) => c(h`Unsupported JSCAD feature “${L}”`, R, "unsupported-feature"), x = (L) => {
    o = L.start, ++s > Zs.steps && c(h("JSCAD evaluation budget exceeded"), L, "resource-limit");
  };
  new TextEncoder().encode(e).length > ds.sourceBytes && c(h("Source exceeds 32 KiB"));
  let w;
  try {
    w = Dc(e, { ecmaVersion: 2022, sourceType: "module" });
  } catch (L) {
    return L instanceof RangeError && c(h("JSCAD syntax nesting limit exceeded"), void 0, "resource-limit"), c(h("Invalid JavaScript syntax"), { start: L.pos ?? 0 });
  }
  const E = [{ node: w, depth: 0 }];
  let k = 0;
  for (; E.length; ) {
    const L = E.pop();
    (++k > 8192 || L.depth > 128) && c(h("JSCAD syntax tree limit exceeded"), L.node, "resource-limit");
    for (const R of Object.values(L.node))
      for (const z of Array.isArray(R) ? R : [R])
        z && typeof z == "object" && typeof z.type == "string" && E.push({ node: z, depth: L.depth + 1 });
  }
  const b = (L) => (["__proto__", "prototype", "constructor"].includes(L) && d(L), L), P = () => /* @__PURE__ */ Object.create(null), N = (L) => typeof L == "object" && L !== null && Object.getPrototypeOf(L) === null, C = (L) => ((typeof L != "number" || !Number.isFinite(L) || Math.abs(L) > 1e9) && c(h("Expected a finite JSCAD number")), L), _ = (L) => ((!Array.isArray(L) || L.length > Zs.arrayItems) && c(h("Expected a bounded JSCAD array")), L), B = (L, R = 3) => {
    const z = _(L);
    return z.length !== R && c(h`Expected a JSCAD vector with ${R} components`), z.map(C);
  }, A = (L) => (L.length > Zs.arrayItems && c(h("JSCAD array limit exceeded"), void 0, "resource-limit"), L), D = (L, R) => (L.length > ds.sourceBytes && c(h("JSCAD expanded source limit exceeded"), void 0, "resource-limit"), new ja(L, R));
  function Z(L) {
    const R = [], z = (de, U = 0) => {
      if (U > 32 && c(h("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(de))
        for (const fe of de)
          z(fe, U + 1);
      else de instanceof ja ? R.push(de) : c(h("Expected JSCAD solid geometry"));
      R.length > 256 && c(h("JSCAD array limit exceeded"), void 0, "resource-limit");
    };
    for (const de of L)
      z(de);
    return R;
  }
  const ee = (L) => (L.length > ds.sourceBytes && c(h("JSCAD generated profile exceeds source budget"), void 0, "resource-limit"), new rn([], L)), H = (L, R) => (R.length || c(h("JSCAD construction returned no solids")), R.length === 1 && L !== "hull" ? R[0] : D(`${L}(${R.map((z) => z.source).join(", ")})`)), W = new ns(), X = P(), te = P();
  X.exports = te, W.values.set("module", X), W.values.set("exports", te), W.values.set("require", new wn("require")), W.values.set("Math", new wn("Math")), W.values.set("undefined", void 0);
  function ie(L, R) {
    b(R);
    const z = L.find(R);
    return z || c(h`Unknown JSCAD name “${R}”`), z.values.get(R);
  }
  function le(L, R) {
    if (b(R), L instanceof wn)
      return L.path === "Math" && R === "PI" ? Math.PI : L.path === "Math" && R === "E" ? Math.E : new wn(L.path ? `${L.path}.${R}` : R);
    if (Array.isArray(L)) {
      if (R === "length")
        return L.length;
      if (["push", "concat", "map", "slice"].includes(R))
        return new wn(`array.${R}`, L);
      if (/^\d+$/.test(R))
        return L[Number(R)];
    }
    return N(L) ? L[R] : d(`property ${R}`);
  }
  function ce(L, R) {
    const z = L.computed ? f(L.property, R) : L.property.name;
    return typeof z != "string" && typeof z != "number" && d("computed property", L), b(String(z));
  }
  function ue(L, R, z, de = !1) {
    if (L.type === "Identifier") {
      b(L.name), z.values.set(L.name, R), de && z.constants.add(L.name);
      return;
    }
    if (L.type === "AssignmentPattern") {
      ue(L.left, R === void 0 ? f(L.right, z) : R, z, de);
      return;
    }
    if (L.type === "ObjectPattern") {
      for (const U of L.properties)
        (U.type !== "Property" || U.computed) && d("destructuring", U), ue(U.value, le(R, String(U.key.name ?? U.key.value)), z, de);
      return;
    }
    if (L.type === "ArrayPattern") {
      const U = _(R);
      L.elements.forEach((fe, be) => {
        fe && ue(fe, U[be], z, de);
      });
      return;
    }
    d(L.type, L);
  }
  function l(L, R, z) {
    if (L.type === "Identifier") {
      const de = z.find(b(L.name));
      de || c(h`Unknown JSCAD name “${L.name}”`, L), de.constants.has(L.name) && d("const reassignment", L), de.values.set(L.name, R);
      return;
    }
    if (L.type === "MemberExpression") {
      const de = f(L.object, z), U = ce(L, z);
      if (N(de)) {
        de[U] = R;
        return;
      }
      if (Array.isArray(de) && /^\d+$/.test(U) && Number(U) < 256) {
        de[Number(U)] = R;
        return;
      }
    }
    d("assignment target", L);
  }
  function p(L, R, z) {
    if (["===", "=="].includes(L))
      return R === z;
    if (["!==", "!="].includes(L))
      return R !== z;
    const de = C(R), U = C(z);
    switch (L) {
      case "+":
        return C(de + U);
      case "-":
        return C(de - U);
      case "*":
        return C(de * U);
      case "/":
        return C(de / U);
      case "%":
        return C(de % U);
      case "**":
        return C(de ** U);
      case "<":
        return de < U;
      case "<=":
        return de <= U;
      case ">":
        return de > U;
      case ">=":
        return de >= U;
    }
    return d(L);
  }
  function f(L, R) {
    switch (x(L), L.type) {
      case "Literal":
        return L.value === null || ["boolean", "string", "number"].includes(typeof L.value) ? (typeof L.value == "number" && C(L.value), typeof L.value == "string" && L.value.length > 1024 && d("long string", L), L.value) : d("literal", L);
      case "Identifier":
        return ie(R, L.name);
      case "ArrayExpression": {
        const z = [];
        for (const de of L.elements)
          de || d("array holes", L), de.type === "SpreadElement" ? z.push(..._(f(de.argument, R))) : z.push(f(de, R)), A(z);
        return z;
      }
      case "ObjectExpression": {
        const z = P();
        for (const de of L.properties) {
          if (de.type === "SpreadElement") {
            const U = f(de.argument, R);
            if (!N(U))
              return d("object spread requires a record", de);
            for (const [fe, be] of Object.entries(U))
              z[b(fe)] = be;
            continue;
          }
          (de.type !== "Property" || de.kind !== "init" || de.method || de.computed) && d("object property", de), z[b(String(de.key.name ?? de.key.value))] = f(de.value, R);
        }
        return z;
      }
      case "MemberExpression":
        return le(f(L.object, R), ce(L, R));
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return (L.async || L.generator) && d("async/generator", L), new zn(L, R);
      case "CallExpression": {
        const z = f(L.callee, R), de = [];
        for (const U of L.arguments)
          U.type === "SpreadElement" ? de.push(..._(f(U.argument, R))) : de.push(f(U, R)), A(de);
        return o = L.start, $(z, de);
      }
      case "BinaryExpression":
        return p(L.operator, f(L.left, R), f(L.right, R));
      case "LogicalExpression": {
        const z = f(L.left, R);
        return L.operator === "&&" ? z && f(L.right, R) : L.operator === "||" ? z || f(L.right, R) : z ?? f(L.right, R);
      }
      case "ConditionalExpression":
        return f(f(L.test, R) ? L.consequent : L.alternate, R);
      case "UnaryExpression": {
        const z = f(L.argument, R);
        return L.operator === "!" ? !z : L.operator === "-" ? C(-C(z)) : L.operator === "+" ? C(z) : d(L.operator, L);
      }
      case "AssignmentExpression": {
        const z = L.operator === "=" ? f(L.right, R) : p(L.operator.slice(0, -1), f(L.left, R), f(L.right, R));
        return l(L.left, z, R), z;
      }
      case "UpdateExpression": {
        const z = C(f(L.argument, R)), de = z + (L.operator === "++" ? 1 : -1);
        return l(L.argument, de, R), L.prefix ? de : z;
      }
      default:
        return d(L.type, L);
    }
  }
  function u(L, R) {
    for (const z of L)
      z.type === "FunctionDeclaration" && ((z.async || z.generator) && d("async/generator", z), R.values.set(b(z.id.name), new zn(z, R)));
    for (const z of L) {
      const de = y(z, R);
      if (de)
        return de;
    }
  }
  function y(L, R) {
    switch (x(L), L.type) {
      case "VariableDeclaration":
        for (const z of L.declarations)
          ue(z.id, z.init ? f(z.init, R) : void 0, R, L.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        f(L.expression, R);
        return;
      case "ReturnStatement":
        return new zd(L.argument ? f(L.argument, R) : void 0);
      case "BlockStatement":
        return u(L.body, new ns(R));
      case "EmptyStatement":
        return;
      case "IfStatement":
        return f(L.test, R) ? y(L.consequent, R) : L.alternate ? y(L.alternate, R) : void 0;
      case "ForStatement": {
        const z = new ns(R);
        L.init && (L.init.type === "VariableDeclaration" ? y(L.init, z) : f(L.init, z));
        let de = 0;
        for (; !L.test || f(L.test, z); ) {
          ++de > 64 && c(h("JSCAD loop limit exceeded"), L, "resource-limit");
          const U = y(L.body, z);
          if (U)
            return U;
          L.update && f(L.update, z);
        }
        return;
      }
      case "ImportDeclaration":
        if (L.source.value !== "@jscad/modeling")
          return d(`import ${L.source.value}`, L);
        for (const z of L.specifiers)
          ue(z.local, z.type === "ImportSpecifier" ? le(new wn(""), z.imported.name) : new wn(""), R);
        return;
      case "ExportNamedDeclaration":
        if (L.source)
          return d("re-export", L);
        if (L.declaration) {
          y(L.declaration, R);
          const z = X.exports;
          if (!N(z))
            return d("module exports", L);
          if (L.declaration.type === "VariableDeclaration")
            for (const de of L.declaration.declarations) {
              if (de.id.type !== "Identifier")
                return d("export destructuring", de);
              z[de.id.name] = ie(R, de.id.name);
            }
          else
            z[L.declaration.id.name] = ie(R, L.declaration.id.name);
        } else
          for (const z of L.specifiers) {
            if (!N(X.exports))
              return d("module exports", L);
            X.exports[z.exported.name] = ie(R, z.local.name);
          }
        return;
      case "ExportDefaultDeclaration": {
        if (!N(X.exports))
          return d("module exports", L);
        X.exports.main = L.declaration.type === "FunctionDeclaration" ? new zn(L.declaration, R) : f(L.declaration, R);
        return;
      }
      default:
        return d(L.type, L);
    }
  }
  function $(L, R) {
    ++r > 32 && c(h("JSCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (L instanceof zn) {
        const U = new ns(L.scope);
        return L.node.id && U.values.set(L.node.id.name, L), L.node.params.forEach((fe, be) => ue(fe, R[be], U)), L.node.body.type === "BlockStatement" ? u(L.node.body.body, U)?.value : f(L.node.body, U);
      }
      if (!(L instanceof wn))
        return d("call target");
      let z = L.path;
      if (z === "require")
        return R.length !== 1 || R[0] !== "@jscad/modeling" ? d("require outside @jscad/modeling") : new wn("");
      if (/^transforms\.(mirror|scale)[XYZ]$/.test(z)) {
        const U = "XYZ".indexOf(z.at(-1));
        if (z.startsWith("transforms.mirror")) {
          const fe = P();
          fe.normal = [0, 0, 0].map((be, ge) => ge === U ? 1 : 0), R = [fe, ...R], z = "transforms.mirror";
        } else {
          const fe = C(R[0]);
          if (fe <= 0)
            return d("axis scale requires a positive factor");
          R = [[1, 1, 1].map((be, ge) => ge === U ? fe : 1), ...R.slice(1)], z = "transforms.scale";
        }
      }
      if (z.startsWith("transforms.")) {
        const U = [], fe = (be, ge = 0) => {
          ge > 32 && c(h("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(be) ? be.forEach((xe) => fe(xe, ge + 1)) : (U.push(be), A(U));
        };
        R.slice(1).forEach((be) => fe(be)), R = [R[0], ...U];
      }
      if (z.startsWith("Math.")) {
        const fe = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot }[z.slice(5)];
        return fe ? C(fe(...R.map(C))) : d(z);
      }
      if (z === "utils.degToRad")
        return C(R[0]) * Math.PI / 180;
      if (z === "utils.radToDeg")
        return C(R[0]) * 180 / Math.PI;
      if (L.receiver) {
        const U = L.receiver;
        switch (z) {
          case "array.push":
            return A([...U, ...R]), U.push(...R), U.length;
          case "array.concat":
            return A(U.concat(...R.map((fe) => Array.isArray(fe) ? fe : [fe])));
          case "array.slice":
            return U.slice(R[0] === void 0 ? 0 : C(R[0]), R[1] === void 0 ? void 0 : C(R[1]));
          case "array.map":
            return A(U.map((fe, be) => $(R[0], [fe, be, U])));
        }
        return d(z);
      }
      if (z.startsWith("maths.vec2.")) {
        const U = z.slice(11);
        if (U === "create")
          return [0, 0];
        const fe = _(R[0]);
        if (fe.length !== 2)
          return d(z);
        let be;
        if (U === "fromAngleRadians") {
          const ge = C(R[1]);
          be = [Math.cos(ge), Math.sin(ge)];
        } else if (U === "normal") {
          const ge = B(R[1], 2);
          be = [-ge[1], ge[0]];
        } else if (U === "scale") {
          const ge = B(R[1], 2), xe = C(R[2]);
          be = ge.map((De) => De * xe);
        } else
          return d(z);
        return fe[0] = C(be[0]), fe[1] = C(be[1]), fe;
      }
      if (["primitives.rectangle", "primitives.circle", "primitives.ellipse"].includes(z)) {
        const U = R[0] === void 0 ? P() : R[0];
        if (!N(U) || R.length > 1)
          return d(`${z} arguments`);
        const fe = z === "primitives.rectangle", be = fe ? ["size", "center"] : ["radius", "center", "segments"];
        for (const Ae of Object.keys(U))
          if (!be.includes(Ae))
            return d(`${z}.${Ae}`);
        const ge = B(U.center ?? [0, 0], 2), xe = fe ? B(U.size ?? [2, 2], 2) : z === "primitives.circle" ? [C(U.radius ?? 1), C(U.radius ?? 1)] : B(U.radius ?? [1, 1], 2);
        if (xe.some((Ae) => Ae <= 0) && c(h("Expected positive JSCAD profile dimensions")), fe) {
          const [Ae, _e] = xe.map((Ve) => Ve / 2);
          return new rn([[-Ae, -_e], [Ae, -_e], [Ae, _e], [-Ae, _e]].map((Ve) => Ve.map((qe, Qe) => C(qe + ge[Qe]))));
        }
        const De = C(U.segments ?? 32);
        return (!Number.isInteger(De) || De < 3 || De > 256) && c(h("JSCAD profile segments must be an integer from 3 to 256")), new rn(Array.from({ length: De }, (Ae, _e) => {
          const Ve = 2 * Math.PI * _e / De;
          return [C(ge[0] + xe[0] * Math.cos(Ve)), C(ge[1] + xe[1] * Math.sin(Ve))];
        }));
      }
      if (z.startsWith("transforms.") && R.slice(1).some((U) => U instanceof rn)) {
        const U = R.slice(1);
        if (!U.length || !U.every((Ae) => Ae instanceof rn))
          return d(`${z} mixed profiles/solids`);
        if (z === "transforms.transform") {
          const Ae = _(R[0]).map(C);
          if (Ae.length !== 16 || [Ae[2], Ae[6], Ae[14]].some((Ve) => Ve !== 0) || Ae[3] !== 0 || Ae[7] !== 0 || Ae[11] !== 0 || Ae[15] !== 1)
            return d("profile affine matrix");
          const _e = U.map((Ve) => ee(`affine2d(${[Ae[0], Ae[4], Ae[12], Ae[1], Ae[5], Ae[13]].join(",")}, ${Ve.source})`));
          return _e.length === 1 ? _e[0] : _e;
        }
        if (z === "transforms.mirror") {
          const Ae = R[0];
          if (!N(Ae) || Object.keys(Ae).some((Mt) => !["normal", "origin"].includes(Mt)))
            return d(z + " options");
          const _e = B(Ae.normal ?? [0, 0, 1]), Ve = B(Ae.origin ?? [0, 0, 0]);
          if (Ve[2] !== 0 || _e[2] !== 0 && (_e[0] !== 0 || _e[1] !== 0))
            return d("profile mirror outside XY plane");
          if (_e[2] !== 0)
            return R.length === 2 ? R[1] : R.slice(1);
          const [qe, Qe] = _e, Le = qe * qe + Qe * Qe;
          Le || c(h("Transform axis must be nonzero"));
          const We = [1 - 2 * qe * qe / Le, -2 * qe * Qe / Le, 0, -2 * qe * Qe / Le, 1 - 2 * Qe * Qe / Le, 0];
          We[2] = Ve[0] - We[0] * Ve[0] - We[1] * Ve[1], We[5] = Ve[1] - We[3] * Ve[0] - We[4] * Ve[1];
          const $t = U.map((Mt) => ee(`affine2d(${We.join(",")}, ${Mt.source})`));
          return $t.length === 1 ? $t[0] : $t;
        }
        const fe = z.slice(11);
        let be = [0, 0], ge = [1, 1], xe = 0;
        if (fe === "translate") {
          const Ae = _(R[0]);
          Ae.length === 3 && C(Ae[2]) === 0 ? be = B(Ae.slice(0, 2), 2) : be = B(Ae, 2);
        } else if (fe === "translateX" || fe === "translateY")
          be[fe === "translateX" ? 0 : 1] = C(R[0]);
        else if (fe === "scale") {
          const Ae = _(R[0]);
          if (Ae.length > 3)
            return d("scale factor vector");
          if (ge = B([...Ae, ...Array(3 - Ae.length).fill(1)]).slice(0, 2), ge.some((_e) => _e === 0))
            return new rn([]);
        } else if (fe === "rotateZ")
          xe = C(R[0]);
        else if (fe === "rotate") {
          const Ae = B(R[0]);
          if (Ae[0] !== 0 || Ae[1] !== 0)
            return d("profile rotation outside XY plane");
          xe = Ae[2];
        } else
          return d(z);
        const De = U.map((Ae) => ee(`move2d(${be.join(", ")}, rotate2d(${xe * 180 / Math.PI}, scale2d(${ge.join(", ")}, ${Ae.source})))`));
        return De.length === 1 ? De[0] : De;
      }
      if (z === "geometries.geom3.create")
        return R.length ? d("geom3.create with polygons") : D("empty()");
      if (z === "primitives.polyhedron") {
        const U = R[0];
        if (!N(U) || Object.keys(U).some((xe) => !["points", "faces", "orientation"].includes(xe)) || R.length !== 1)
          return d("polyhedron options");
        const fe = _(U.points).map((xe) => B(xe)), be = _(U.faces).map((xe) => _(xe).map(C)), ge = U.orientation ?? "outward";
        return ["outward", "inward"].includes(ge) ? D(`polyhedron([${fe.map((xe) => "[" + xe.join(",") + "]").join(",")}],[${be.map((xe) => "[" + (ge === "inward" ? [...xe].reverse() : xe).join(",") + "]").join(",")}])`) : d("polyhedron orientation");
      }
      if (z === "primitives.polygon") {
        const U = R[0];
        return !N(U) || Object.keys(U).some((fe) => !["points", "closed"].includes(fe)) || U.closed === !1 ? d("primitives.polygon options") : new rn(_(U.points).map((fe) => B(fe, 2)));
      }
      if (["maths.mat4.create", "maths.mat4.fromTranslation", "maths.mat4.fromScaling"].includes(z)) {
        const U = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        if (z === "maths.mat4.create")
          return R.length ? d(z) : U;
        const fe = _(R[0]), be = B(R[1]);
        if (fe.length !== 16 || R.length !== 2)
          return d(z);
        if (z === "maths.mat4.fromTranslation")
          for (let ge = 0; ge < 3; ge++)
            U[12 + ge] = be[ge];
        else
          for (let ge = 0; ge < 3; ge++)
            U[ge * 5] = be[ge];
        return U.forEach((ge, xe) => fe[xe] = ge), fe;
      }
      if (z === "extrusions.slice.transform") {
        const U = _(R[0]).map(C), fe = R[1];
        return R.length !== 2 || !(fe instanceof ts) || U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1 ? d("slice affine matrix") : new ts(fe.points.map((be) => [0, 1, 2].map((ge) => C(U[ge] * be[0] + U[4 + ge] * be[1] + U[8 + ge] * be[2] + U[12 + ge]))));
      }
      if (z === "extrusions.slice.fromPoints") {
        if (R.length !== 1)
          return d(z);
        const U = _(R[0]).map((fe) => {
          const be = _(fe);
          return be.length === 2 ? [...B(be, 2), 0] : B(be);
        });
        return U.length < 3 && c(h("Loft needs matching planar XY sections ordered along Z")), new ts(U);
      }
      if (z === "extrusions.extrudeFromSlices") {
        const U = R[0];
        if (!N(U) || R.length !== 2 || Object.keys(U).some((xe) => !["numberOfSlices", "callback", "capStart", "capEnd", "close", "repair"].includes(xe)) || !(U.callback instanceof zn))
          return d("extrudeFromSlices options/callback");
        if (U.capStart !== void 0 && U.capStart !== !0 || U.capEnd !== void 0 && U.capEnd !== !0 || U.close !== void 0 && U.close !== !1 || U.repair !== void 0 && typeof U.repair != "boolean")
          return d("uncapped or closed slice loft");
        const fe = C(U.numberOfSlices ?? 2);
        (!Number.isInteger(fe) || fe < 2) && c(h("Loft needs matching planar XY sections ordered along Z")), fe > 128 && c(h("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        const be = [];
        let ge = 0;
        for (let xe = 0; xe < fe; xe++) {
          const De = $(U.callback, [xe / (fe - 1), xe, R[1]]);
          if (De === null) {
            if (xe === 0 || xe === fe - 1)
              return d("skipped loft end cap");
            continue;
          }
          if (!(De instanceof ts))
            return d("extrudeFromSlices callback must return a slice or null");
          be.push(De.points), ge += De.points.length, ge > 4096 && c(h("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        }
        if (be.length >= 2) {
          const xe = be[0], De = xe[0];
          if (xe.reduce((_e, Ve, qe) => {
            const Qe = xe[(qe + 1) % xe.length];
            return _e + (Ve[0] - De[0]) * (Qe[1] - De[1]) - (Qe[0] - De[0]) * (Ve[1] - De[1]);
          }, 0) * (be.at(-1)[0][2] - De[2]) < 0)
            return d("inside-out slice loft");
        }
        return D(`loft([${be.map((xe) => "[" + xe.map((De) => "[" + De.join(",") + "]").join(",") + "]").join(",")}])`);
      }
      if (z === "extrusions.extrudeLinear") {
        const U = R[0], fe = R[1];
        return !N(U) || !(fe instanceof rn) || Object.keys(U).some((be) => !["height", "twistAngle", "twistSteps"].includes(be)) || R.length !== 2 ? d("extrusions.extrudeLinear options/profile") : (C(U.twistAngle ?? 0) !== 0 && (a = !0), D(`extrudeProfile(${C(U.height ?? 1)}, ${fe.source}, ${C(U.twistAngle ?? 0) * 180 / Math.PI}, ${C(U.twistSteps ?? 1)})`));
      }
      if (z === "extrusions.extrudeRotate") {
        const U = R[0], fe = R[1];
        if (!N(U) || !(fe instanceof rn) || Object.keys(U).some((xe) => !["angle", "startAngle", "segments", "overflow"].includes(xe)) || R.length !== 2 || U.overflow !== void 0 && U.overflow !== "cap")
          return d("extrusions.extrudeRotate options/profile");
        a = !0;
        const be = C(U.angle ?? 2 * Math.PI), ge = C(U.startAngle ?? 0);
        return be <= 0 || be > 2 * Math.PI || ge < 0 || ge + be > 2 * Math.PI + 1e-10 ? d("extrudeRotate angle interval") : D(`rotate([0,0,${ge * 180 / Math.PI}], revolve(${fe.source}, ${be * 180 / Math.PI}, ${C(U.segments ?? 12)}))`);
      }
      if (z === "geometries.geom2.create")
        return R.length ? d("geom2.create with sides") : ee("union2d()");
      if (["hulls.hull", "hulls.hullChain", "booleans.union", "booleans.subtract", "booleans.intersect"].includes(z)) {
        const U = [], fe = (be) => {
          Array.isArray(be) ? be.forEach(fe) : U.push(be);
        };
        if (R.forEach(fe), U.some((be) => be instanceof rn)) {
          if (!U.every((xe) => xe instanceof rn))
            return d("mixed 2D profiles and 3D solids");
          const be = U, ge = z === "hulls.hull" ? "hull2d" : z === "booleans.subtract" ? "subtract2d" : z === "booleans.intersect" ? "intersect2d" : "union2d";
          return z === "hulls.hullChain" ? be.length < 2 ? d("hullChain needs two profiles") : ee(`union2d(${be.slice(1).map((xe, De) => `hull2d(${be[De].source},${xe.source})`).join(",")})`) : ee(`${ge}(${be.map((xe) => xe.source).join(",")})`);
        }
        if (z === "hulls.hullChain") {
          const be = Z(R);
          return be.length < 2 ? d("hullChain needs two solids") : H("union", be.slice(1).map((ge, xe) => H("hull", [be[xe], ge])));
        }
      }
      if (z === "hulls.hull")
        return H("hull", Z(R));
      const de = { "booleans.union": "union", "booleans.subtract": "subtract", "booleans.intersect": "intersect" };
      if (de[z])
        return H(de[z], Z(R));
      if (z === "colors.colorize") {
        i = !0;
        const U = B(R[0], Array.isArray(R[0]) ? R[0].length : 3);
        if (U.length < 3 || U.length > 4 || U.some((ge) => ge < 0 || ge > 1) || U.length === 4 && U[3] !== 1)
          return d("colorize alpha/color");
        const fe = "#" + U.slice(0, 3).map((ge) => Math.round(ge * 255).toString(16).padStart(2, "0")).join(""), be = Z(R.slice(1)).map((ge) => D(ge.source, fe));
        return be.length === 1 ? be[0] : be;
      }
      if (z === "primitives.torus") {
        const U = R[0] === void 0 ? P() : R[0];
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !["innerRadius", "outerRadius", "innerSegments", "outerSegments", "innerRotation", "outerRotation", "startAngle"].includes(ge)))
          return d("torus options");
        const fe = C(U.outerRotation ?? 2 * Math.PI), be = C(U.startAngle ?? 0);
        return fe <= 0 || fe > 2 * Math.PI || be < 0 || be >= 2 * Math.PI ? d("torus angle interval") : D(`torus(${C(U.outerRadius ?? 4)},${C(U.innerRadius ?? 1)},${C(U.innerSegments ?? 32)},${C(U.outerSegments ?? 32)},${C(U.innerRotation ?? 0) * 180 / Math.PI},${fe * 180 / Math.PI},${be * 180 / Math.PI})`);
      }
      if (z === "primitives.ellipsoid" || z === "primitives.roundedCylinder") {
        const U = R[0] === void 0 ? P() : R[0], fe = z === "primitives.ellipsoid";
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !(fe ? ["radius", "center", "segments"] : ["radius", "height", "roundRadius", "center", "segments"]).includes(ge)))
          return d(z + " options");
        let be = fe ? `ellipsoid(${B(U.radius ?? [1, 1, 1]).join(",")},${C(U.segments ?? 32)})` : `roundedCylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},${C(U.roundRadius ?? 0.2)},${C(U.segments ?? 32)})`;
        return !fe && U.roundRadius === 0 && (be = `cylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},32)`), U.center !== void 0 && (be = `move([${B(U.center).join(",")}],${be})`), D(be);
      }
      if (z.startsWith("primitives.")) {
        const U = R[0] === void 0 ? P() : R[0];
        if (!N(U) || R.length > 1)
          return d(`${z} arguments`);
        const fe = z.slice(11), be = fe === "cuboid" ? ["size", "center"] : fe === "cube" ? ["size", "center"] : fe === "cylinder" ? ["radius", "height", "segments", "center"] : fe === "sphere" ? ["radius", "segments", "center"] : fe === "cylinderElliptic" ? ["startRadius", "endRadius", "height", "segments", "center", "startAngle", "endAngle"] : [];
        if (!be.length)
          return d(z);
        for (const De of Object.keys(U))
          if (!be.includes(De))
            return d(`${z}.${De}`);
        const ge = C(U.segments ?? 32);
        let xe;
        if (fe === "cube") {
          const De = C(U.size ?? 2);
          xe = `box(${De}, ${De}, ${De})`;
        } else if (fe === "cuboid")
          xe = `box(${B(U.size ?? [2, 2, 2]).join(", ")})`;
        else if (fe === "cylinderElliptic") {
          const De = B(U.startRadius ?? [1, 1], 2), Ae = B(U.endRadius ?? [1, 1], 2), _e = U.startAngle !== void 0 || U.endAngle !== void 0;
          if ([De, Ae].some((Ve) => Ve.some((qe) => qe === 0) && Ve.some((qe) => qe > 0)))
            return d("cylinderElliptic line end");
          if (_e || De[0] !== De[1] || Ae[0] !== Ae[1]) {
            if (!Number.isInteger(ge))
              return d("fractional elliptic tessellation");
            const Ve = C(U.startAngle ?? 0), qe = C(U.endAngle ?? 2 * Math.PI);
            if (Ve < 0 || qe < 0)
              return d(h("Negative elliptical angles are not supported"));
            const Qe = 2 * Math.PI;
            let Le = qe % Qe - Ve % Qe;
            Le <= 0 && (Le += Qe);
            const We = Math.floor(ge * Le / Qe);
            if (We < 1)
              return d(h("Elliptical sector needs at least one angular segment"));
            xe = `ellipticFrustum(${De.join(",")},${Ae.join(",")},${C(U.height ?? 2)},${ge}${_e ? `,${Ve * 180 / Math.PI},${(Le === Qe ? Ve : qe) * 180 / Math.PI},${We}` : ""})`;
          } else
            xe = `frustum(${De[0]},${Ae[0]},${C(U.height ?? 2)},${ge})`;
        } else fe === "cylinder" ? xe = `cylinder(${C(U.radius ?? 1)}, ${C(U.height ?? 2)}, ${ge})` : xe = `sphere(${C(U.radius ?? 1)}, ${ge})`;
        return U.center !== void 0 && (xe = `move([${B(U.center).join(", ")}], ${xe})`), D(xe);
      }
      if (z === "transforms.transform") {
        const U = _(R[0]).map(C);
        if (U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1)
          return d("affine matrix");
        const fe = [U[0], U[4], U[8], U[12], U[1], U[5], U[9], U[13], U[2], U[6], U[10], U[14]], be = Z(R.slice(1)).map((ge) => D(`affine([${fe.join(",")}],${ge.source})`, ge.color));
        return be.length === 1 ? be[0] : be;
      }
      if (z === "transforms.mirror") {
        const U = R[0];
        if (!N(U) || Object.keys(U).some((xe) => !["normal", "origin"].includes(xe)))
          return d(z + " options");
        const fe = B(U.normal ?? [0, 0, 1]), be = B(U.origin ?? [0, 0, 0]), ge = Z(R.slice(1)).map((xe) => D(`move([${be.join(",")}],mirror([${fe.join(",")}],move([${be.map((De) => -De).join(",")}],${xe.source})))`, xe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      if (z.startsWith("transforms.")) {
        const U = z.slice(11), fe = U.startsWith("translate") ? "move" : U.startsWith("rotate") ? "rotate" : U === "scale" ? "scale" : void 0;
        if (!fe)
          return d(z);
        let be;
        if (U === "scale") {
          const xe = _(R[0]);
          if (xe.length > 3)
            return d("scale factor vector");
          be = B([...xe, ...Array(3 - xe.length).fill(1)]);
        } else if (["translate", "rotate"].includes(U))
          be = B(R[0]);
        else if (/^(translate|rotate)[XYZ]$/.test(U))
          be = [0, 0, 0], be["XYZ".indexOf(U.at(-1))] = C(R[0]);
        else
          return d(z);
        fe === "rotate" && (be = be.map((xe) => xe * 180 / Math.PI));
        const ge = Z(R.slice(1)).map((xe) => D(`${fe}([${be.join(", ")}], ${xe.source})`, xe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      return d(z);
    } finally {
      r--;
    }
  }
  u(w.body, W);
  const T = b(n.entryPoint ?? "main"), q = X.exports, F = q instanceof zn && T === "main" ? q : N(q) ? q[T] : void 0;
  F instanceof zn || c(h`JSCAD file must export the function “${T}”`);
  const G = P(), K = {}, re = /* @__PURE__ */ new Map();
  if (N(q) && q.getParameterDefinitions) {
    const L = _($(q.getParameterDefinitions, []));
    for (const R of L)
      (!N(R) || typeof R.name != "string") && c(h("Invalid JSCAD parameter definition")), R.type !== "group" && (b(R.name), ["number", "boolean", "string"].includes(typeof R.initial) || c(h("JSCAD parameter needs a scalar initial value")), Object.hasOwn(G, R.name) && c(h("Duplicate JSCAD parameter definition")), re.set(R.name, R), G[R.name] = R.initial, K[R.name] = R.initial);
  }
  for (const [L, R] of Object.entries(t)) {
    Object.hasOwn(G, L) || c(h`Unknown JSCAD parameter “${L}”`);
    let z = R;
    typeof G[L] == "number" && typeof R == "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(R.trim()) && (z = Number(R)), typeof G[L] == "boolean" && typeof R == "string" && ["true", "false"].includes(R.trim()) && (z = R.trim() === "true"), typeof z != typeof G[L] && c(h`Invalid JSCAD parameter “${L}”`), typeof z == "number" && C(z), G[L] = z, K[L] = z;
  }
  for (const [L, R] of re) {
    const z = G[L];
    typeof z == "number" && (R.type === "int" && !Number.isInteger(z) || typeof R.min == "number" && z < R.min || typeof R.max == "number" && z > R.max) && c(h`JSCAD parameter “${L}” is outside its declared range`), Array.isArray(R.values) && !R.values.includes(z) && c(h`Invalid JSCAD parameter “${L}”`);
  }
  const J = n.arguments ? [...n.arguments] : [G];
  if (n.arguments) {
    J.length > 64 && c(h("JSCAD argument limit exceeded"));
    for (const L of J)
      typeof L == "number" ? C(L) : (typeof L != "string" && typeof L != "boolean" || typeof L == "string" && L.length > 1024) && c(h("Invalid JSCAD entry argument"));
  }
  const ae = Z([$(F, J)]);
  ae.length || c(h("JSCAD construction returned no solids"));
  const pe = [h("JSCAD conversion is an evaluated snapshot; keep the original source for parametric edits.")];
  a && pe.push(h("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.")), ae.length > 1 && pe.push(h("Multiple JSCAD outputs are combined into one rigid body in the code editor.")), i && pe.push(h("Only whole-output JSCAD colours are retained in conversion metadata; face colours are not converted."));
  const ve = pe.map((L, R) => ({ id: R === 0 ? "jscad.parameters.snapshot" : L === h("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.") ? "jscad.extrusion.tessellation" : L === h("Multiple JSCAD outputs are combined into one rigid body in the code editor.") ? "jscad.outputs.combined" : "jscad.appearance.face-colours", message: L })), Ie = (L) => {
    const R = { version: 1, language: "brickwright-cad-script", parameters: {}, source: `// Converted JSCAD snapshot. Units: millimetres; rotations converted to degrees.
${ve.map((z) => "// Import notice: " + JSON.stringify(z)).join(`
`)}
return ${L.source.replace(/,\s*(?=(?:box|cylinder|sphere|move|rotate|scale|union|subtract|intersect)\()/g, `,
  `)};
` };
    try {
      Ht(R);
    } catch (z) {
      c(h`Converted JSCAD construction: ${z instanceof gr ? z.detail : z instanceof Error ? z.message : String(z)}`, F.node);
    }
    return R;
  };
  return { program: Ie(H("union", ae)), outputs: ae.map((L) => ({ program: Ie(L), ...L.color ? { color: L.color } : {} })), warnings: pe, notices: ve, parameters: K, evaluatedSnapshot: !0 };
}
const Fr = 60, Vd = /* @__PURE__ */ new Set([
  "box",
  "cylinder",
  "frustum",
  "sphere",
  "torus",
  "ellipsoid",
  "roundedCylinder",
  "ellipticFrustum",
  "extrude",
  "extrudeProfile",
  "revolve",
  "loft",
  "smoothLoft",
  "polyhedron",
  "hull",
  "minkowski",
  "union",
  "subtract",
  "intersect",
  "move",
  "rotate",
  "scale",
  "mirror",
  "axisRotate",
  "resize",
  "affine",
  "repeat"
]);
function Jd(e) {
  let t = 0;
  const n = () => {
    for (; /\s/.test(e[t] ?? ""); )
      t++;
  };
  function s() {
    n();
    const i = t, a = /^[A-Za-z][A-Za-z0-9_]*/.exec(e.slice(t, t + 64))?.[0];
    if (a && e[t + a.length] === "(") {
      const c = r(a);
      if (n(), t >= e.length || e[t] === "," || e[t] === ")")
        return c;
      t = i;
    }
    for (let c = 0; t < e.length; t++) {
      const d = e[t];
      if (d === '"') {
        for (t++; t < e.length && e[t] !== '"'; t++)
          e[t] === "\\" && t++;
        continue;
      }
      if (d === "(" || d === "[")
        c++;
      else if (d === ")" || d === "]") {
        if (!c)
          break;
        c--;
      } else if (d === "," && !c)
        break;
    }
    return e.slice(i, t).trim();
  }
  function r(i) {
    t += i.length + 1;
    const a = [];
    if (n(), e[t] === ")")
      t++;
    else
      for (; ; ) {
        a.push(s()), n();
        const c = e[t++];
        if (c === ")")
          break;
        if (c !== ",")
          throw new SyntaxError("Unexpected end of a CAD Script call");
      }
    return hr(i, a);
  }
  const o = s();
  if (typeof o == "string")
    throw new SyntaxError("Expected a CAD Script call");
  return o;
}
const hr = (e, t) => ({ name: e, args: t, text: `${e}(${t.map((n) => typeof n == "string" ? n : n.text).join(", ")})` });
function gs(e) {
  const t = e.args.map((n) => typeof n == "string" ? n : gs(n));
  if (e.name === "union" && t.length > Fr)
    return gs(hr("union", Da(t).map((n) => n.length === 1 ? n[0] : hr("union", n))));
  if (e.name === "subtract" && t.length > Fr) {
    const [n, ...s] = t;
    return hr("subtract", [n, ...Da(s).map((r) => r.length === 1 ? r[0] : gs(hr("union", r)))]);
  }
  return hr(e.name, t);
}
const Da = (e) => Array.from({ length: Math.ceil(e.length / Fr) }, (t, n) => e.slice(n * Fr, (n + 1) * Fr));
function Kd(e) {
  const t = gs(Jd(e)), n = /* @__PURE__ */ new Map(), s = (d) => {
    const x = (n.get(d.text) ?? 0) + 1;
    if (n.set(d.text, x), x === 1)
      for (const w of d.args)
        typeof w != "string" && s(w);
  };
  s(t);
  const r = /* @__PURE__ */ new Map(), o = [], i = ds.statements - 1, a = (d) => {
    const x = r.get(d.text);
    if (x)
      return x;
    const w = `${d.name}(${d.args.map((k) => typeof k == "string" ? k : a(k)).join(", ")})`;
    if (d === t || n.get(d.text) < 2 || !Vd.has(d.name) || w.length < 24 || o.length >= i)
      return w;
    const E = `part${r.size + 1}`;
    return r.set(d.text, E), o.push(`let ${E} = ${w};`), E;
  }, c = a(t);
  return [...o, `return ${c};`].join(`
`);
}
const Po = 24, qd = 0.01, Yd = 64, Ut = (e, t) => [e[0] - t[0], e[1] - t[1]], Wn = (e) => Math.hypot(e[0], e[1]), An = (e) => {
  const t = Wn(e);
  return [e[0] / t, e[1] / t];
};
function ri(e, t, n = Po, s = qd, r = Yd) {
  const o = Math.abs(t), i = Math.ceil(n * o / Math.PI), a = e > s && o > 1e-9 ? Math.ceil(o / (2 * Math.acos(Math.max(-1, 1 - s / e)))) : 2, c = Math.max(2, Math.min(r, Math.max(i, a)));
  return c % 2 === 1 && c < r ? c + 1 : c;
}
function ol(e, t, n, s) {
  const r = Wn(Ut(e, n)), o = Math.atan2(e[1] - n[1], e[0] - n[0]), i = ri(r, s), a = Ut(t, n), c = Math.sign(s);
  return { points: Array.from({ length: i }, (d, x) => x === i - 1 ? t : [n[0] + r * Math.cos(o + s * (x + 1) / i), n[1] + r * Math.sin(o + s * (x + 1) / i)]), tangent: An([-a[1] * c, a[0] * c]) };
}
function si(e, t, n) {
  const s = Ut(t, e), r = Wn(s), o = An(s);
  if (Math.abs(n) < 1e-12)
    return { points: [t], tangent: o };
  const i = Math.abs(n), a = (r * r / 4 + i * i) / (2 * i), c = [-o[1], o[0]], d = Math.sign(n), x = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2], w = [x[0] + c[0] * d * (i - a), x[1] + c[1] * d * (i - a)];
  return ol(e, t, w, -d * 4 * Math.atan(2 * i / r));
}
const Gd = (e, t, n) => si(e, t, -n * Wn(Ut(t, e)) / 2);
function Wd(e, t, n) {
  const s = Wn(Ut(t, e)) / 2, r = Math.abs(n);
  if (!(s < 1e-9 || r < s - 1e-9))
    return si(e, t, Math.sign(n) * (r - Math.sqrt(Math.max(0, r * r - s * s))));
}
function Xd(e, t, n) {
  const s = An(n), r = Ut(t, e), o = [-s[1], s[0]], i = o[0] * r[0] + o[1] * r[1], a = s[0] * r[0] + s[1] * r[1];
  if (Math.abs(i) < 1e-9 * Math.max(1, Wn(r)) && a > 0)
    return { points: [t], tangent: s };
  const c = (r[0] * r[0] + r[1] * r[1]) / (2 * i), d = [e[0] + o[0] * c, e[1] + o[1] * c];
  return ol(e, t, d, 2 * Math.atan2(i, a));
}
function Hd(e) {
  const n = Array.from({ length: 32 }, (r, o) => {
    let i = e;
    const a = (o + 1) / 32;
    for (; i.length > 1; )
      i = i.slice(1).map((c, d) => [i[d][0] + (c[0] - i[d][0]) * a, i[d][1] + (c[1] - i[d][1]) * a]);
    return i[0];
  });
  n[31] = e.at(-1);
  let s = e.length - 2;
  for (; s > 0 && Wn(Ut(e.at(-1), e[s])) < 1e-12; )
    s--;
  return { points: n, tangent: An(Ut(e.at(-1), e[s])) };
}
function Zd(e, t, n, s, r, o) {
  const i = r * Math.PI / 180, a = Math.cos(i), c = Math.sin(i);
  return Array.from({ length: o }, (d, x) => {
    const w = 2 * Math.PI * x / o, E = n * Math.cos(w), k = s * Math.sin(w);
    return [e + E * a - k * c, t + E * c + k * a];
  });
}
function Qd(e, t, n, s, r, o, i) {
  const a = r * Math.PI / 180, c = Math.cos(a), d = Math.sin(a), x = (e[0] - t[0]) / 2, w = (e[1] - t[1]) / 2, E = c * x + d * w, k = -d * x + c * w, b = Math.max(1, Math.sqrt(E * E / (n * n) + k * k / (s * s)));
  n *= b, s *= b;
  const P = Math.sqrt(Math.max(0, (n * n * s * s - n * n * k * k - s * s * E * E) / (n * n * k * k + s * s * E * E))) * (o === !i ? -1 : 1), N = P * n * k / s, C = -P * s * E / n, _ = [c * N - d * C + (e[0] + t[0]) / 2, d * N + c * C + (e[1] + t[1]) / 2], B = Math.atan2((k - C) / s, (E - N) / n), A = Math.atan2((-k - C) / s, (-E - N) / n);
  let D = A - B;
  i && D > 0 && (D -= 2 * Math.PI), !i && D < 0 && (D += 2 * Math.PI);
  const Z = (te) => [_[0] + n * Math.cos(te) * c - s * Math.sin(te) * d, _[1] + n * Math.cos(te) * d + s * Math.sin(te) * c], ee = ri(Math.max(n, s), D), H = Math.sign(D), W = -n * Math.sin(A) * H, X = s * Math.cos(A) * H;
  return { points: Array.from({ length: ee }, (te, ie) => ie === ee - 1 ? t : Z(B + D * (ie + 1) / ee)), tangent: An([W * c - X * d, W * d + X * c]) };
}
function eh(e, t, n, s, r) {
  const o = r * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = n / 2, d = [];
  for (const [x, w] of [[s / 2, -Math.PI / 2], [-s / 2, Math.PI / 2]])
    for (let E = 0; E <= Po; E++) {
      const k = w + Math.PI * E / Po, b = x + c * Math.cos(k), P = c * Math.sin(k);
      d.push([e + b * i - P * a, t + b * a + P * i]);
    }
  return d;
}
const th = (e) => e.reduce((t, n, s) => {
  const r = e[(s + 1) % e.length];
  return t + n[0] * r[1] - r[0] * n[1];
}, 0) / 2;
function nh(e, t) {
  const n = Math.sign(th(e)), s = e.length, r = e.map((o, i) => {
    const a = An(Ut(o, e[(i + s - 1) % s])), c = An(Ut(e[(i + 1) % s], o)), d = [-a[1] * n, a[0] * n], x = [-c[1] * n, c[0] * n], w = 1 + d[0] * x[0] + d[1] * x[1];
    return w < 1e-6 ? [NaN, NaN] : [o[0] + t * (d[0] + x[0]) / w, o[1] + t * (d[1] + x[1]) / w];
  });
  for (let o = 0; o < s; o++) {
    const i = Ut(e[(o + 1) % s], e[o]), a = Ut(r[(o + 1) % s], r[o]);
    if (!(i[0] * a[0] + i[1] * a[1] > 1e-9))
      return;
  }
  return r;
}
function rh(e, t) {
  const n = t / 2, s = [], r = [];
  for (let o = 0; o < e.length; o++) {
    const i = o ? An(Ut(e[o], e[o - 1])) : void 0, a = o + 1 < e.length ? An(Ut(e[o + 1], e[o])) : void 0, c = i ?? a, d = a ?? i, x = 1 + c[0] * d[0] + c[1] * d[1];
    if (x < 2 / 64)
      return;
    const w = [-(c[1] + d[1]) * n / x, (c[0] + d[0]) * n / x];
    s.push([e[o][0] + w[0], e[o][1] + w[1]]), r.unshift([e[o][0] - w[0], e[o][1] - w[1]]);
  }
  return [...s, ...r];
}
const Br = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], il = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], Na = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ro = (e) => Math.hypot(e[0], e[1], e[2]), al = (e) => {
  const t = Ro(e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
}, sh = (e, t) => e.map((n) => Br(n, t) + n[3]), oh = (e, t) => e.map((n) => Br(n, t)), fn = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
};
function ih(e, t) {
  const n = [0, 1, 2].map((d) => t.map((x) => x[d])), s = Ro(n[0]), r = 1e-9 * Math.max(1, s * s);
  if (n.some((d) => Math.abs(Ro(d) - s) > r) || Math.abs(Br(n[0], n[1])) + Math.abs(Br(n[0], n[2])) + Math.abs(Br(n[1], n[2])) > r)
    return;
  const o = e.patch, i = (d) => sh(t, d), a = (d) => al(oh(t, d)), c = o.kind === "segment" ? { kind: o.kind, a: i(o.a), b: i(o.b) } : o.kind === "circle" ? { kind: o.kind, center: i(o.center), axis: a(o.axis), radius: o.radius * s } : o.kind === "disc" ? { kind: o.kind, origin: i(o.origin), normal: a(o.normal), radius: o.radius * s } : o.kind === "plane" ? { kind: o.kind, origin: i(o.origin), normal: a(o.normal) } : o.kind === "prism" ? { ...o, origin: i(o.origin), x: a(o.x), y: a(o.y), axis: a(o.axis), from: o.from * s, to: o.to * s, outlines: o.outlines.map((d) => d.map((x) => x.map((w) => w * s))) } : { ...o, origin: i(o.origin), axis: a(o.axis), radius: o.radius * s, from: o.from * s, to: o.to * s };
  return { ...e, patch: c };
}
function ah(e, t, n) {
  const s = [], r = (a, c, d) => [[e, t][a][0], [e, t][c][1], [e, t][d][2]], o = (a, c, d) => s.push({ owners: [], slot: a, patch: { kind: "segment", a: c, b: d } });
  for (const [a, c] of [[0, 0], [1, 0], [1, 1], [0, 1]])
    o("corner", r(a, c, 0), r(a, c, 1));
  for (const [a, c] of [[1, "top-perimeter"], [0, "bottom-perimeter"]])
    o(c, r(0, 0, a), r(1, 0, a)), o(c, r(1, 0, a), r(1, 1, a)), o(c, r(1, 1, a), r(0, 1, a)), o(c, r(0, 1, a), r(0, 0, a));
  const i = [["left", 0, -1], ["right", 0, 1], ["front", 1, -1], ["back", 1, 1], ["bottom", 2, -1], ["top", 2, 1]].map(([a, c, d]) => {
    const x = [0, 0, 0];
    return x[c] = d, { owners: [], slot: `side:${a}`, patch: { kind: "plane", origin: [...d > 0 ? t : e], normal: x } };
  });
  return { origin: n, labels: [...s, ...i] };
}
function ch({ diameter: e, counterbore: t, countersink: n, tip: s }, r, o, i) {
  const a = (d, x, w) => `move([0, 0, ${fn((x + w) / 2)}], cylinder(${fn(d)}, ${fn(x - w)}))`, c = [a(e / 2, o, -r - i)];
  if (t && c.push(a(t.diameter / 2, o, -t.depth)), n) {
    const { diameter: x, slope: w } = n, E = (x - e) / 2 / w + 0.01;
    c.push(`move([0, 0, ${fn(0.01 - E / 2)}], frustum(${fn(e / 2)}, ${fn(x / 2 + 0.01 * w)}, ${fn(E)}))`);
  }
  return s !== void 0 && c.push(`move([0, 0, ${fn(-r - s / 2)}], frustum(0, ${fn(e / 2)}, ${fn(s)}))`), c;
}
function lh(e, t, n, s, r, o) {
  const i = e.diameter / 2, a = (E) => il(n, s, E), c = (E, k) => ({ owners: t, slot: E, patch: k }), d = (E, k, b) => c(E, { kind: "circle", center: a(k), axis: s, radius: b }), x = e.countersink?.diameter ?? e.counterbore?.diameter ?? e.diameter, w = [
    // The far part of a through bore has another name in kernelCAD.
    c("wall", { kind: "cylinder", origin: n, axis: s, radius: i, from: 0, to: o ? 0.75 * r : r }),
    d("entry-rim", 0, x / 2)
  ];
  if (o ? w.push(d("exit-rim", r, i)) : e.tip !== void 0 ? w.push(c("floor", { kind: "cone", origin: n, axis: s, radius: i, from: r - 0.05, to: r + e.tip })) : w.push(c("floor", { kind: "disc", origin: a(r), normal: s, radius: i }), d("floor-rim", r, i)), e.counterbore) {
    const { diameter: E, depth: k } = e.counterbore;
    w.push(c("counterbore-wall", { kind: "cylinder", origin: n, axis: s, radius: E / 2, from: 0, to: k }), c("counterbore-floor", { kind: "disc", origin: a(k), normal: s, radius: E / 2 }));
  }
  return e.countersink && w.push(c("countersink-cone", { kind: "cone", origin: n, axis: s, radius: e.countersink.diameter / 2, from: 0, to: r })), w;
}
function uh(e, t, n, s, r, o, i, a) {
  const c = Math.max(0, ...t.flat().map((d) => Math.hypot(d[0], d[1])));
  return [{ owners: e, slot: "wall", patch: { kind: "prism", origin: n, x: s, y: r, axis: o, from: 1e-3, to: i - 1e-3, outlines: t } }, ...a ? [] : [{ owners: e, slot: "floor", patch: { kind: "disc", origin: il(n, o, i), normal: o, radius: c } }]];
}
function fh(e) {
  const t = [0, 1, 2].find((s) => Math.abs(e[s]) > 0.999);
  if (t !== void 0)
    return t === 2 ? { u: [1, 0, 0], v: [0, 1, 0] } : t === 0 ? { u: [0, 1, 0], v: [0, 0, 1] } : { u: [1, 0, 0], v: [0, 0, 1] };
  const n = al(Na(Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e));
  return { u: n, v: Na(e, n) };
}
class Ot {
  constructor(t, n, s = !1) {
    Fe(this, "target");
    Fe(this, "ast");
    Fe(this, "lenient");
    this.target = t, this.ast = n, this.lenient = s;
  }
}
const Ta = ["face", "edge", "vertex", "connector", "part", "solid"];
function dh(e, t) {
  return t.length ? new Ot(e, { op: "entityFilter", query: t.length === 1 ? t[0].ast : { op: "intersection", queries: t.map((n) => n.ast) }, kind: e }) : new Ot(e, { op: "everything", kind: e });
}
function hh(e) {
  const t = (n) => {
    switch (n.op) {
      case "nothing":
        return "nothing()";
      case "everything":
        return `everything(${n.kind})`;
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return `${n.op}("${n.id}"${n.kind ? `, ${n.kind}` : ""})`;
      case "containsPoint":
        return `containsPoint([${n.point.join(",")}])`;
      case "closestTo":
        return `closestTo([${n.point.join(",")}]${n.k !== void 0 ? `, ${n.k}` : ""})`;
      case "geometryType":
        return `geometryType(${n.geomType})`;
      case "withLabel":
        return `withLabel("${n.label}")`;
      case "withFeatureName":
        return `withFeatureName("${n.name}")`;
      case "fromString":
        return `fromString("${n.ref}")`;
      case "ownedByPart":
      case "ownerPart":
        return `${n.op}(${t(n.query)})`;
      case "union":
      case "intersection":
        return `${n.op}(${n.queries.map(t).join(", ")})`;
      case "subtraction":
        return `subtraction(${t(n.a)}, ${t(n.b)})`;
      case "nthElement":
        return `nthElement(${t(n.query)}, ${n.index})`;
      case "entityFilter":
        return n.query.op === "intersection" ? `${n.kind}(${n.query.queries.map(t).join(", ")})` : n.query.op === "everything" && n.query.kind === n.kind ? `${n.kind}()` : `${n.kind}(${t(n.query)})`;
    }
  };
  return `@kcq[${t(e.ast)}]`;
}
const Dn = /\bkcadFeature_(\d+)\b/, Qs = (e) => `kcadFeature_${e}`;
function Lo(e, t, n, s = /* @__PURE__ */ new Set()) {
  if (e.includes(t))
    return !0;
  for (const r of e.matchAll(/\bkcadFeature_(\d+)\b/g)) {
    const o = Number(r[1]);
    if (!s.has(o) && (s.add(o), n[o] && Lo(n[o].source, t, n, s)))
      return !0;
  }
  return !1;
}
const mh = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], ph = (e, t) => e.map((n) => [0, 1, 2, 3].map((s) => n[0] * t[0][s] + n[1] * t[1][s] + n[2] * t[2][s] + (s === 3 ? n[3] : 0))), cl = (e) => {
  const t = Math.hypot(...e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
};
function gh(e) {
  const t = /^\s*([A-Za-z_]\w*)\s*\(/.exec(e);
  if (!t || !e.trimEnd().endsWith(")"))
    return;
  const n = [];
  let s = 0, r = t[0].length;
  const o = e.lastIndexOf(")");
  for (let i = r; i < o; i++) {
    const a = e[i];
    "([{".includes(a) ? s++ : ")]}".includes(a) ? s-- : a === "," && s === 0 && (n.push(e.slice(r, i)), r = i + 1);
  }
  return n.push(e.slice(r, o)), { name: t[1], args: n.map((i) => i.trim()) };
}
const Er = (e) => JSON.parse(e);
function bh(e, t) {
  const [n, s, r] = cl(e), o = t * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = 1 - i;
  return [[c * n * n + i, c * n * s - a * r, c * n * r + a * s, 0], [c * n * s + a * r, c * s * s + i, c * s * r - a * n, 0], [c * n * r - a * s, c * s * r + a * n, c * r * r + i, 0]];
}
function yh(e, t) {
  switch (e) {
    case "move": {
      const n = Er(t[0]);
      return [[1, 0, 0, n[0]], [0, 1, 0, n[1]], [0, 0, 1, n[2]]];
    }
    case "axisRotate":
      return bh(Er(t[0]), Number(t[1]));
    case "scale": {
      const [n, s, r] = Er(t[0]);
      return [[n, 0, 0, 0], [0, s, 0, 0], [0, 0, r, 0]];
    }
    case "mirror": {
      const [n, s, r] = cl(Er(t[0]));
      return [[1 - 2 * n * n, -2 * n * s, -2 * n * r, 0], [-2 * n * s, 1 - 2 * s * s, -2 * s * r, 0], [-2 * n * r, -2 * s * r, 1 - 2 * r * r, 0]];
    }
    case "affine": {
      const n = Er(t[0]);
      return [n.slice(0, 4), n.slice(4, 8), n.slice(8, 12)];
    }
    default:
      return;
  }
}
function wh(e, t, n, s) {
  const r = [], o = /* @__PURE__ */ new Map();
  for (const c of t) {
    const d = o.get(c.origin);
    d ? d.push(...c.labels) : o.set(c.origin, [...c.labels]);
  }
  const i = (c, d, x) => {
    for (const w of c) {
      const E = ih(w, x);
      E && r.push({ ...E, origin: d });
    }
  }, a = (c, d, x) => {
    const w = c.trim();
    if (x > 400 || r.length > 2e4)
      return;
    i(o.get(w) ?? [], w, d);
    const E = /^kcadFeature_(\d+)$/.exec(w);
    if (E) {
      const P = Number(E[1]);
      i(s[P] ?? [], w, d), n[P] && a(n[P].source, d, x + 1);
      return;
    }
    const k = gh(w);
    if (!k)
      return;
    const b = yh(k.name, k.args);
    if (b)
      a(k.args.at(-1), ph(d, b), x + 1);
    else if (["union", "subtract", "intersect"].includes(k.name))
      for (const P of k.args)
        a(P, d, x + 1);
  };
  return a(e, mh, 0), r;
}
const Pn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function ll(e, t, n, s) {
  let r = t;
  for (; r < n - 1 && e[r + 1] <= s; )
    r++;
  const o = [1], i = [], a = [];
  for (let c = 1; c <= t; c++) {
    i[c] = s - e[r + 1 - c], a[c] = e[r + c] - s;
    let d = 0;
    for (let x = 0; x < c; x++) {
      const w = a[x + 1] + i[c - x], E = w ? o[x] / w : 0;
      o[x] = d + a[x + 1] * E, d = i[c - x] * E;
    }
    o[c] = d;
  }
  return { first: r - t, values: o };
}
function xh(e, t) {
  const n = e.length, s = e.map((r, o) => [...r, ...t[o]]);
  for (let r = 0; r < n; r++) {
    let o = r;
    for (let i = r + 1; i < n; i++)
      Math.abs(s[i][r]) > Math.abs(s[o][r]) && (o = i);
    if (Math.abs(s[o][r]) < 1e-12)
      return;
    [s[r], s[o]] = [s[o], s[r]];
    for (let i = r + 1; i < n; i++) {
      const a = s[i][r] / s[r][r];
      if (a)
        for (let c = r; c < s[i].length; c++)
          s[i][c] -= a * s[r][c];
    }
  }
  for (let r = n - 1; r >= 0; r--)
    for (let o = n; o < s[r].length; o++) {
      for (let i = r + 1; i < n; i++)
        s[r][o] -= s[r][i] * s[i][o];
      s[r][o] /= s[r][r];
    }
  return s.map((r) => r.slice(n));
}
function eo(e, t, n, s, r) {
  const o = e.length + (r ? 2 : 0), i = (x) => {
    const { first: w, values: E } = ll(n, s, o, x), k = Array(o).fill(0);
    return E.forEach((b, P) => {
      k[w + P] = b;
    }), k;
  }, a = t.map(i), c = e.map((x) => [...x]);
  if (r) {
    const x = (k, b) => {
      const P = Array(o).fill(0);
      return P[k] = -1, P[b] = 1, P;
    }, w = n[s + 1] / s, E = (1 - n[n.length - s - 2]) / s;
    a.splice(1, 0, x(0, 1)), c.splice(1, 0, r[0].map((k) => k * w)), a.splice(a.length - 1, 0, x(o - 2, o - 1)), c.splice(c.length - 1, 0, r[1].map((k) => k * E));
  }
  const d = xh(a, c);
  return d && { degree: s, knots: n, points: d };
}
function Mh(e, t, n) {
  const s = e.length, r = e.slice(1).map((d, x) => Pn(d, e[x])), o = r.reduce((d, x) => d + x, 0);
  if (s < 2 || r.some((d) => !(d > 1e-9)))
    return;
  const i = [0];
  for (const d of r)
    i.push(i[i.length - 1] + d / o);
  i[s - 1] = 1;
  const a = (d, x) => [...Array(d + 1).fill(0), ...x, ...Array(d + 1).fill(1)];
  if (t || n) {
    const d = Math.min(3, Math.max(1, s - 1)), x = (b, P, N) => {
      const C = b ?? [N[0] - P[0], N[1] - P[1]], _ = Math.hypot(C[0], C[1]);
      return _ > 1e-12 ? C.map((B) => B / _ * Pn(P, N)) : void 0;
    }, w = x(t, e[0], e[1]), E = x(n, e[s - 2], e[s - 1]);
    if (!w || !E)
      return;
    const k = Array.from({ length: s - d + 1 }, (b, P) => i.slice(P, P + d).reduce((N, C) => N + C, 0) / d);
    return eo(e, i, a(d, k), d, [w, E]);
  }
  if (s === 2)
    return { degree: 1, knots: [0, 0, 1, 1], points: e };
  if (s === 3) {
    const d = i[1], x = (k) => {
      const b = [0, 1].map((N) => e[0][N] * (2 * k - d - 1) / d + e[1][N] * (2 * k - 1) / (d * (d - 1)) + e[2][N] * (2 * k - d) / (1 - d)), P = Math.hypot(b[0], b[1]);
      return P > 1e-12 ? b.map((N) => N / P * o) : void 0;
    }, w = x(0), E = x(1);
    return w && E && eo(e, i, a(3, [d]), 3, [w, E]);
  }
  const c = Array.from({ length: s - 4 }, (d, x) => {
    const w = (s - 1) * (x + 1) / (s - 3), E = Math.floor(w);
    return i[E] + (w - E) * ((i[E + 1] ?? 1) - i[E]);
  });
  return eo(e, i, a(3, c), 3);
}
function $h(e, t = 3, n, s) {
  const r = e.length;
  if (!Number.isInteger(t) || t < 1 || t > 25 || r < t + 1 || n && (n.length !== r || n.some((i) => !(i > 0))))
    return;
  const o = s ?? [...Array(t + 1).fill(0), ...Array.from({ length: r - t - 1 }, (i, a) => (a + 1) / (r - t)), ...Array(t + 1).fill(1)];
  if (!(o.length !== r + t + 1 || o.some((i, a) => !Number.isFinite(i) || a > 0 && i < o[a - 1]) || !(o[r] > o[t])))
    return { degree: t, knots: o, points: e, ...n ? { weights: n } : {} };
}
const kh = (e, t, n, s) => ({ degree: 3, knots: [0, 0, 0, 0, 1, 1, 1, 1], points: [e, t, n, s] });
function rs({ degree: e, knots: t, points: n, weights: s }, r) {
  const { first: o, values: i } = ll(t, e, n.length, r), a = n[0].map(() => 0);
  let c = 0;
  return i.forEach((d, x) => {
    const w = d * (s?.[o + x] ?? 1);
    c += w, n[o + x].forEach((E, k) => {
      a[k] += w * E;
    });
  }), a.map((d) => d / c);
}
function vh(e, t = 64) {
  const { degree: n, knots: s, points: r } = e, o = s[n], i = s[r.length], a = rs(e, i), c = rs(e, o), d = r.reduce((P, N) => Math.max(P, Math.abs((N[0] - c[0]) * (a[1] - c[1]) - (N[1] - c[1]) * (a[0] - c[0])) / (Pn(c, a) || 1)), 0), x = r.reduce((P, N) => Math.max(P, Pn(N, c)), 0);
  if (n === 1 && r.length === 2 || Pn(c, a) > 1e-9 * x && d < 1e-9 * x)
    return [a];
  const w = [...new Set(s.slice(n, r.length + 1))], E = Math.max(3, Math.ceil(t / (w.length - 1))), k = [];
  for (let P = 1; P < w.length; P++)
    for (let N = 1; N <= E; N++)
      k.push(N === E ? rs(e, w[P]) : rs(e, w[P - 1] + (w[P] - w[P - 1]) * N / E));
  const b = [c, ...k];
  return k.map((P, N) => {
    if (N === k.length - 1)
      return P;
    const C = b[N], _ = k[N + 1], B = Pn(C, P), A = Pn(P, _), D = Pn(C, _);
    if (!(B > 0 && A > 0 && D > 0))
      return P;
    const Z = -(_[1] - C[1]) / D, ee = (_[0] - C[0]) / D, H = (P[0] - C[0]) * Z + (P[1] - C[1]) * ee, W = H * (B * B - B * A + A * A) / (6 * B * A);
    return [P[0] + W * Z, P[1] + W * ee];
  });
}
const zr = 1e-7, _a = 0.1, It = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], zt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Dt = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Et = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ul = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], As = (e) => Math.sqrt(Et(e, e)), cn = (e, t) => As(It(e, t)), oi = (e) => Dt(e, 1 / As(e));
function Sh(e, t, n, s) {
  const r = It(e, t), o = Math.cos(s), i = Math.sin(s);
  return zt(t, zt(zt(Dt(r, o), Dt(ul(n, r), i)), Dt(n, Et(n, r) * (1 - o))));
}
function Cs(e) {
  let t = 0, n = [0, 0, 0], s = [0, 0, 0];
  for (let r = 0; r < e.length; r++) {
    const o = e[r], i = e[(r + 1) % e.length], a = cn(o, i);
    t += a, n = zt(n, Dt(zt(o, i), a / 2)), s = zt(s, [(o[1] - i[1]) * (o[2] + i[2]), (o[2] - i[2]) * (o[0] + i[0]), (o[0] - i[0]) * (o[1] + i[1])]);
  }
  return { pos: Dt(n, 1 / t), axis: oi(s) };
}
function Pa(e, t, n) {
  let s = zt(e, It(n.pos, t.pos)), r = t.axis, o = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, Et(r, o))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4)
    return s;
  const a = It(n.pos, t.pos);
  Et(a, r) < -1e-7 && (r = Dt(r, -1)), Et(a, o) < 1e-7 && (o = Dt(o, -1));
  const c = ul(r, o), d = zt(Dt(o, Et(a, r)), Dt(r, -Et(a, o))), x = Et(d, r), w = Et(d, o), E = x * w > 0 && Math.abs(x) > 1e-4 && Math.abs(w) > 1e-4 ? -1 : 1, k = Math.acos(Math.max(-1, Math.min(1, Et(r, o) / (As(r) * As(o)))));
  return s = Sh(s, n.pos, oi(c), k * E), s;
}
function Eh(e, t, n, s) {
  const r = It(t, e), o = It(s, n), i = It(e, n), a = Et(r, r), c = Et(r, o), d = Et(o, o), x = Et(r, i), w = Et(o, i), E = a * d - c * c;
  if (!(E <= 1e-24 * a * d))
    return { s: (c * w - d * x) / E, t: (a * w - c * x) / E };
}
function Ra(e, t, n) {
  const s = It(n, t);
  return Et(It(e, t), s) / Et(s, s);
}
function Ah(e, t, n) {
  const s = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: w } of e)
    for (let E = 0; E < 3; E++)
      s[E] = Math.min(s[E], w[E]), r[E] = Math.max(r[E], w[E]);
  const o = Math.hypot(r[0] - s[0], r[1] - s[1], r[2] - s[2]), i = zt(t, Dt(oi(It(n, t)), o)), a = [], c = (w) => w > 0 && w < 1;
  for (const w of e)
    for (const E of [t, i])
      a.push({ vertex: w, p: w.p, d: cn(E, w.p) });
  for (let w = 0; w < e.length; w++) {
    const E = e[w].p, k = e[(w + 1) % e.length].p;
    for (const b of [t, i]) {
      const P = Ra(b, E, k);
      if (c(P)) {
        const N = zt(E, Dt(It(k, E), P));
        a.push({ edge: w, t: P, p: N, d: cn(b, N) });
      }
    }
  }
  for (const w of e) {
    const E = Ra(w.p, t, i);
    c(E) && a.push({ vertex: w, p: w.p, d: cn(w.p, zt(t, Dt(It(i, t), E))) });
  }
  for (let w = 0; w < e.length; w++) {
    const E = e[w].p, k = e[(w + 1) % e.length].p, b = Eh(t, i, E, k);
    if (!b || !c(b.s) || !c(b.t))
      continue;
    const P = zt(E, Dt(It(k, E), b.t));
    a.push({ edge: w, t: b.t, p: P, d: cn(P, zt(t, Dt(It(i, t), b.s))) });
  }
  if (!a.length)
    return;
  const d = Math.min(...a.map((w) => w.d));
  let x;
  for (const w of a)
    w.d <= d + zr && (!x || cn(n, w.p) < cn(n, x.p)) && (x = w);
  return x;
}
function La(e, t, n, s, r) {
  const o = Ah(e, t, n);
  if (!o)
    return;
  if (o.vertex)
    return o.vertex;
  const i = o.edge, a = e[i], c = e[(i + 1) % e.length], d = o.t;
  let x;
  if (d < _a ? x = a : 1 - d < _a && (x = c), x && !s(x))
    return x;
  const w = cn(a.p, c.p);
  if (d * w < zr || (1 - d) * w < zr)
    return x;
  const E = { id: r(), p: o.p };
  return e.splice(i + 1, 0, E), E;
}
function Fa(e, t = "authored") {
  const n = e.length;
  if (n < 2)
    return e.map((N) => [...N]);
  if (e.every((N) => N.length === e[0].length))
    return t === "closest" ? fl(e) : e.map((N) => [...N]);
  let s = 0;
  const r = () => s++, o = e.map((N) => N.map((C) => ({ id: r(), p: C }))), i = e.map(Cs), a = e.reduce((N, C) => N + C.length, 0), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
  for (let N = n - 1; N > 0; N--) {
    const C = [...o[N]];
    if (C.length > a)
      return;
    for (const _ of C) {
      const B = Pa(_.p, i[N], i[N - 1]);
      if (cn(B, i[N - 1].pos) <= zr)
        continue;
      const A = La(o[N - 1], i[N - 1].pos, B, (D) => d.has(D.id), r);
      if (!A)
        return;
      c.set(_.id, A.id), d.add(A.id);
    }
  }
  const x = /* @__PURE__ */ new Map();
  for (const [N, C] of c)
    x.has(C) || x.set(C, N);
  const w = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map();
  for (const N of o[0]) {
    const C = [N.id];
    E.set(N.id, N.id);
    let _ = N.id;
    for (; C.length < n && x.has(_) && (_ = x.get(_), _ !== N.id); )
      C.push(_), E.set(_, N.id);
    w.set(N.id, C);
  }
  const k = o[0].length;
  for (let N = 0; N < n - 1; N++) {
    const C = [...o[N]];
    if (C.length > a || C.length > k)
      return;
    for (const _ of C) {
      const B = E.get(_.id);
      if (B === void 0)
        return;
      const A = w.get(B), D = new Set(o[N + 1].map((H) => H.id));
      if (A.some((H) => D.has(H)))
        continue;
      const Z = Pa(_.p, i[N], i[N + 1]);
      if (cn(Z, i[N + 1].pos) <= zr)
        continue;
      const ee = La(o[N + 1], i[N + 1].pos, Z, (H) => E.has(H.id), r);
      if (!ee)
        return;
      A.push(ee.id), E.set(ee.id, B);
    }
  }
  const b = o[0], P = [b.map((N) => N.p)];
  for (let N = 1; N < n; N++) {
    const C = o[N];
    if (C.length !== b.length)
      return;
    const _ = w.get(b[0].id)?.[N], B = w.get(b[1].id)?.[N], A = C.findIndex((H) => H.id === _), D = C.findIndex((H) => H.id === B);
    if (A < 0 || D < 0)
      return;
    const Z = C.length, ee = (A + 1) % Z === D ? 1 : (D + 1) % Z === A ? -1 : 0;
    if (!ee)
      return;
    P.push(Array.from({ length: Z }, (H, W) => C[((A + ee * W) % Z + Z) % Z].p));
  }
  return P;
}
function fl(e) {
  const t = Cs(e[0]), n = [[...e[0]]];
  let s = t.pos;
  for (let r = 1; r < e.length; r++) {
    const o = e[r], i = o.length, a = n[r - 1];
    let c = Cs(o).pos;
    const d = It(c, s);
    c = It(c, Dt(t.axis, Et(d, t.axis)));
    const x = It(s, c);
    let w = 1 / 0, E = 0, k = !0;
    const b = (P) => {
      let N = 0;
      for (let C = 0; C < i; C++)
        N += cn(a[C], zt(o[P(C)], x));
      return N;
    };
    for (let P = 0; P < i; P++) {
      const N = b((_) => (P + _) % i);
      N < w && (w = N, E = P, k = !0);
      const C = b((_) => ((P - _) % i + i) % i);
      C < w && (w = C, E = P, k = !1);
    }
    n.push(Array.from({ length: i }, (P, N) => o[k ? (E + N) % i : ((E - N) % i + i) % i])), s = c;
  }
  return n;
}
const Ba = (e) => Cs(e).pos, ii = [1, 0, 0, 0, 1, 0, 0, 0, 1], dl = () => ({ R: ii, t: [0, 0, 0] }), Pr = (e) => ({ R: ii, t: [e[0], e[1], e[2]] }), Ln = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, Ch = (e, t) => [
  e[0] * t[0] + e[1] * t[3] + e[2] * t[6],
  e[0] * t[1] + e[1] * t[4] + e[2] * t[7],
  e[0] * t[2] + e[1] * t[5] + e[2] * t[8],
  e[3] * t[0] + e[4] * t[3] + e[5] * t[6],
  e[3] * t[1] + e[4] * t[4] + e[5] * t[7],
  e[3] * t[2] + e[4] * t[5] + e[5] * t[8],
  e[6] * t[0] + e[7] * t[3] + e[8] * t[6],
  e[6] * t[1] + e[7] * t[4] + e[8] * t[7],
  e[6] * t[2] + e[7] * t[5] + e[8] * t[8]
], ai = (e, t) => [
  e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  e[3] * t[0] + e[4] * t[1] + e[5] * t[2],
  e[6] * t[0] + e[7] * t[1] + e[8] * t[2]
], pr = (e, t) => {
  const n = ai(e.R, t.t);
  return { R: Ch(e.R, t.R), t: [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]] };
}, ss = (e, t) => {
  const n = ai(e.R, t);
  return [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]];
}, to = (e, t) => Ln(ai(e.R, t));
function bs(e, t) {
  if (Math.abs(t) < 1e-12)
    return dl();
  const [n, s, r] = Ln(e), o = t * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = 1 - i;
  return { R: [
    i + n * n * c,
    n * s * c - r * a,
    n * r * c + s * a,
    s * n * c + r * a,
    i + s * s * c,
    s * r * c - n * a,
    r * n * c - s * a,
    r * s * c + n * a,
    i + r * r * c
  ], t: [0, 0, 0] };
}
function za(e, t, n) {
  return pr(pr(bs([1, 0, 0], e), bs([0, 1, 0], t)), bs([0, 0, 1], n));
}
function Ih(e) {
  let t = 0;
  for (let x = 0; x < 9; x++)
    t = Math.max(t, Math.abs(e[x] - ii[x]));
  if (t < 1e-11)
    return;
  const n = Math.max(-1, Math.min(1, (e[0] + e[4] + e[8] - 1) / 2)), s = Math.acos(n), r = s * 180 / Math.PI, o = Math.sin(s);
  if (Math.abs(o) > 1e-8)
    return { axis: Ln([(e[7] - e[5]) / (2 * o), (e[2] - e[6]) / (2 * o), (e[3] - e[1]) / (2 * o)]), deg: r };
  const i = Math.max(0, (e[0] + 1) / 2), a = Math.max(0, (e[4] + 1) / 2), c = Math.max(0, (e[8] + 1) / 2);
  if (i >= a && i >= c) {
    const x = Math.sqrt(i);
    return { axis: Ln([x, (e[1] + e[3]) / (4 * x), (e[2] + e[6]) / (4 * x)]), deg: 180 };
  }
  if (a >= c) {
    const x = Math.sqrt(a);
    return { axis: Ln([(e[1] + e[3]) / (4 * x), x, (e[5] + e[7]) / (4 * x)]), deg: 180 };
  }
  const d = Math.sqrt(c);
  return { axis: Ln([(e[2] + e[6]) / (4 * d), (e[5] + e[7]) / (4 * d), d]), deg: 180 };
}
function Oh(e, t, n, s) {
  const r = s ? -1 : 1;
  switch (e) {
    case "fastened":
    case "planar":
      return dl();
    case "revolute":
    case "cylindrical":
    case "pin_slot":
      return bs(n, r * (typeof t == "number" ? t : 0));
    case "prismatic": {
      const o = Ln(n), i = r * (typeof t == "number" ? t : 0);
      return Pr([o[0] * i, o[1] * i, o[2] * i]);
    }
    case "ball": {
      const o = Array.isArray(t) ? t : [0, 0, 0];
      return s ? za(-o[0], -o[1], -o[2]) : za(o[0], o[1], o[2]);
    }
  }
}
function jh(e, t) {
  const n = t.length, s = e.map((r, o) => [...r, t[o]]);
  for (let r = 0; r < n; r++) {
    let o = r;
    for (let a = r + 1; a < n; a++)
      Math.abs(s[a][r]) > Math.abs(s[o][r]) && (o = a);
    if (Math.abs(s[o][r]) < 1e-14)
      return;
    o !== r && ([s[r], s[o]] = [s[o], s[r]]);
    const i = s[r][r];
    for (let a = r; a <= n; a++)
      s[r][a] /= i;
    for (let a = 0; a < n; a++) {
      if (a === r)
        continue;
      const c = s[a][r];
      if (!(Math.abs(c) < 1e-16))
        for (let d = r; d <= n; d++)
          s[a][d] -= c * s[r][d];
    }
  }
  return s.map((r) => r[n]);
}
function Dh(e, t, n, s) {
  const r = new Map(e.map((_) => [_.name, _])), o = /* @__PURE__ */ new Map();
  for (const _ of e)
    o.set(_.name, []);
  for (const _ of t)
    o.get(_.partA)?.push({ mate: _, neighbor: _.partB, partIsA: !0 }), o.get(_.partB)?.push({ mate: _, neighbor: _.partA, partIsA: !1 });
  const i = [], a = [], c = [], d = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set();
  for (const _ of e) {
    if (d.has(_.name))
      continue;
    i.push(_), d.add(_.name);
    const B = [_.name];
    for (let A = 0; A < B.length; A++) {
      const D = B[A], Z = r.get(D);
      for (const ee of o.get(D) ?? []) {
        if (x.has(ee.mate))
          continue;
        x.add(ee.mate);
        const H = ee.partIsA ? ee.mate.connA : ee.mate.connB, W = ee.partIsA ? ee.mate.connB : ee.mate.connA, X = r.get(ee.neighbor), te = {
          parent: D,
          child: ee.neighbor,
          mate: ee.mate,
          partIsA: ee.partIsA,
          parentConn: Z.connectors.get(H),
          childConn: X.connectors.get(W)
        };
        if (d.has(ee.neighbor)) {
          c.push(te);
          continue;
        }
        d.add(ee.neighbor), a.push(te), B.push(ee.neighbor);
      }
    }
  }
  const w = (_) => {
    const B = /* @__PURE__ */ new Map();
    for (const A of i)
      B.set(A.name, Pr(A.at));
    for (const A of a) {
      const D = B.get(A.parent), Z = _.has(A.mate) ? _.get(A.mate) : A.mate.pose, ee = Oh(A.mate.kind, Z, A.parentConn.axis, !A.partIsA), H = pr(pr(pr(D, Pr(A.parentConn.origin)), ee), Pr([-A.childConn.origin[0], -A.childConn.origin[1], -A.childConn.origin[2]]));
      B.set(A.child, H);
    }
    return B;
  }, E = (_) => {
    const B = [];
    let A = 0, D;
    for (const Z of c) {
      const ee = ss(_.get(Z.parent), Z.parentConn.origin), H = ss(_.get(Z.child), Z.childConn.origin);
      let W = H[0] - ee[0], X = H[1] - ee[1], te = H[2] - ee[2];
      if (Z.mate.kind === "prismatic" || Z.mate.kind === "pin_slot") {
        const le = to(_.get(Z.parent), Z.parentConn.axis), ce = W * le[0] + X * le[1] + te * le[2];
        let ue = 0;
        Z.mate.limitsMm && (ce < Z.mate.limitsMm[0] ? ue = ce - Z.mate.limitsMm[0] : ce > Z.mate.limitsMm[1] && (ue = ce - Z.mate.limitsMm[1]));
        const l = ce - ue;
        W -= l * le[0], X -= l * le[1], te -= l * le[2];
      }
      const ie = Math.hypot(W, X, te);
      ie > A && (A = ie, D = Z), B.push(W, X, te);
    }
    return { vec: B, maxGap: A, worst: D };
  }, k = /* @__PURE__ */ new Map();
  let b = w(k);
  if (c.length) {
    let _ = E(b);
    if (_.maxGap > 1e-4) {
      const B = a.filter((ee) => ee.mate.pose === void 0 && (ee.mate.kind === "revolute" || ee.mate.kind === "cylindrical" || ee.mate.kind === "pin_slot" || ee.mate.kind === "prismatic")), A = (ee, H) => ee.mate.kind === "prismatic" && ee.mate.limitsMm ? Math.max(ee.mate.limitsMm[0], Math.min(ee.mate.limitsMm[1], H)) : ee.mate.kind !== "prismatic" && ee.mate.limitsDeg ? Math.max(ee.mate.limitsDeg[0], Math.min(ee.mate.limitsDeg[1], H)) : H, D = (ee) => {
        if (!B.length)
          return;
        const H = B.length, W = B.map((ce) => A(ce, ee)), X = (ce) => {
          const ue = /* @__PURE__ */ new Map();
          for (let l = 0; l < H; l++)
            ue.set(B[l].mate, ce[l]);
          return E(w(ue));
        };
        let te = X(W), ie = te.vec.reduce((ce, ue) => ce + ue * ue, 0), le = 0.01;
        for (let ce = 0; ce < 80 && te.maxGap > 1e-6; ce++) {
          const ue = te.vec.length, l = 1e-4, p = Array.from({ length: ue }, () => new Array(H).fill(0));
          for (let F = 0; F < H; F++) {
            const G = W.slice();
            G[F] += l;
            const K = X(G).vec;
            for (let re = 0; re < ue; re++)
              p[re][F] = (K[re] - te.vec[re]) / l;
          }
          const f = Array.from({ length: H }, (F, G) => Array.from({ length: H }, (K, re) => {
            let J = 0;
            for (let ae = 0; ae < ue; ae++)
              J += p[ae][G] * p[ae][re];
            return G === re ? J + le : J;
          })), u = Array.from({ length: H }, (F, G) => {
            let K = 0;
            for (let re = 0; re < ue; re++)
              K -= p[re][G] * te.vec[re];
            return K;
          }), y = jh(f, u);
          if (!y) {
            le *= 10;
            continue;
          }
          const $ = W.map((F, G) => A(B[G], F + Math.max(-30, Math.min(30, y[G])))), T = X($), q = T.vec.reduce((F, G) => F + G * G, 0);
          if (q < ie) {
            for (let F = 0; F < H; F++)
              W[F] = $[F];
            te = T, ie = q, le = Math.max(1e-6, le * 0.3);
          } else
            le = Math.min(1e6, le * 5);
        }
        return { vals: W, maxGap: te.maxGap };
      };
      let Z;
      for (const ee of [0, 15, -15]) {
        const H = D(ee);
        if (H && (!Z || H.maxGap < Z.maxGap) && (Z = H), Z && Z.maxGap <= 1e-5)
          break;
      }
      Z && Z.maxGap <= 1e-3 && (B.forEach((ee, H) => k.set(ee.mate, Z.vals[H])), b = w(k), _ = E(b)), _.maxGap > 1e-3 && s(_.worst.mate.name);
    }
  }
  for (const _ of e) {
    if (!_.connectParent || o.get(_.name)?.length)
      continue;
    const B = r.get(_.connectParent), A = B ? b.get(B.name) : void 0;
    if (B && A) {
      const D = [_.at[0] - B.at[0], _.at[1] - B.at[1], _.at[2] - B.at[2]];
      b.set(_.name, pr(A, Pr(D)));
    }
  }
  const P = [], N = /* @__PURE__ */ new Set(), C = (_, B, A) => `${_ < B ? `${_}|${B}` : `${B}|${_}`}|${A}`;
  for (const _ of t) {
    const B = r.get(_.partA), A = B?.connectors.get(_.connA), D = b.get(_.partA);
    if (!B || !A || !D)
      continue;
    const Z = _.kind === "revolute" || _.kind === "cylindrical" || _.kind === "pin_slot" ? "hinge" : _.kind === "prismatic" ? "slider" : _.kind === "ball" ? "pivot" : "fixed", ee = Z === "hinge" && _.limitsDeg ? [_.limitsDeg[0] * Math.PI / 180, _.limitsDeg[1] * Math.PI / 180] : Z === "slider" && _.limitsMm ? [_.limitsMm[0], _.limitsMm[1]] : void 0;
    P.push({ name: _.name, kind: Z, partA: _.partA, partB: _.partB, anchor: ss(D, A.origin), axis: to(D, A.axis), ...ee ? { limits: ee } : {} }), N.add(C(_.partA, _.partB, _.name));
  }
  for (const _ of n) {
    const B = C(_.partA, _.partB, _.name);
    if (N.has(B))
      continue;
    const A = b.get(_.partA), D = r.get(_.partA), Z = A && D ? ss(A, [_.anchor[0] - D.at[0], _.anchor[1] - D.at[1], _.anchor[2] - D.at[2]]) : _.anchor, ee = A ? to(A, _.axis) : Ln(_.axis);
    P.push({ name: _.name, kind: "fixed", partA: _.partA, partB: _.partB, anchor: Z, axis: ee }), N.add(B);
  }
  return { transforms: b, joints: P };
}
class no {
  constructor(t) {
    Fe(this, "regex");
    this.regex = t;
  }
}
class ro {
  constructor() {
    Fe(this, "map", /* @__PURE__ */ new Map());
  }
}
class xn {
  constructor(t, n, s, r) {
    Fe(this, "source");
    Fe(this, "color");
    Fe(this, "op");
    Fe(this, "frame");
    this.source = t, this.color = n, this.op = s, this.frame = r;
  }
}
class ft {
  constructor(t, n, s, r = [], o) {
    Fe(this, "contours");
    Fe(this, "circle");
    Fe(this, "expression");
    Fe(this, "labels");
    Fe(this, "ring");
    this.contours = t, this.circle = n, this.expression = s, this.labels = r, this.ring = o;
  }
}
class Ua {
  constructor(t, n) {
    Fe(this, "shape");
    Fe(this, "edges");
    this.shape = t, this.edges = n;
  }
}
class so {
  constructor() {
    Fe(this, "contours", []);
    /** Per contour, the points at which a drawn line or curve starts. */
    Fe(this, "starts", []);
    /** Direction at the pen, for tangentArc. */
    Fe(this, "tangent");
    /** Named segments. */
    Fe(this, "labels", []);
  }
}
class ar {
  constructor(t, n, s, r, o) {
    Fe(this, "assembly");
    Fe(this, "partName");
    Fe(this, "connector");
    Fe(this, "worldOrigin");
    Fe(this, "axis");
    this.assembly = t, this.partName = n, this.connector = s, this.worldOrigin = r, this.axis = o;
  }
}
class os {
  constructor(t, n) {
    Fe(this, "assembly");
    Fe(this, "entry");
    this.assembly = t, this.entry = n;
  }
}
class Ar {
  constructor(t) {
    Fe(this, "name");
    Fe(this, "parts", []);
    Fe(this, "mates", []);
    Fe(this, "connections", []);
    this.name = t;
  }
}
class Cr {
  constructor(t, n) {
    Fe(this, "node");
    Fe(this, "scope");
    this.node = t, this.scope = n;
  }
}
class dt {
  constructor(t, n) {
    Fe(this, "path");
    Fe(this, "receiver");
    this.path = t, this.receiver = n;
  }
}
class Un {
  constructor(t, n) {
    Fe(this, "lower");
    Fe(this, "upper");
    this.lower = t, this.upper = n;
  }
}
class oo {
  constructor(t) {
    Fe(this, "value");
    this.value = t;
  }
}
class Nn {
  constructor(t) {
    Fe(this, "parent");
    Fe(this, "values", /* @__PURE__ */ new Map());
    Fe(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
}
const it = Object.freeze({ sourceBytes: 65536, expandedBytes: 2 * 1024 * 1024, steps: 4e5, loopIterations: 1024, arrayItems: 4096, callDepth: 64, astNodes: 4e4, arcSegments: 16, defaultSegments: 48 }), Se = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
}, at = (e) => `[${e.map(Se).join(", ")}]`, Ir = (e) => String(Object.is(e, -0) ? 0 : e);
function is(e) {
  const t = `return ${e};`;
  try {
    return Ht({ version: _r, language: "brickwright-cad-script", parameters: {}, source: t }), t;
  } catch (n) {
    if (!(n instanceof gr) || n.code !== "resource-limit")
      throw n;
    return Kd(e);
  }
}
function Nh(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new gr(h("Expected source text"), 0, "");
  let s = 0, r = 0, o = 0, i;
  const a = /* @__PURE__ */ new Set(), c = [], d = [], x = [], w = [], E = { hole: 0, holes: 0, cutout: 0 }, k = (g, m, O = "invalid-source") => {
    throw new gr(g, m?.start ?? o, e, O);
  }, b = (g, m) => k(h`Unsupported kernelCAD feature “${g}”`, m, "unsupported-feature"), P = (g) => {
    o = g.start, ++s > it.steps && k(h("kernelCAD evaluation budget exceeded"), g, "resource-limit");
  };
  new TextEncoder().encode(e).length > it.sourceBytes && k(h("kernelCAD source exceeds 64 KiB"));
  const N = e.replace(/^export default /m, "return         ");
  let C;
  try {
    C = Dc(N, { ecmaVersion: 2022, sourceType: "script", allowReturnOutsideFunction: !0, allowAwaitOutsideFunction: !0 });
  } catch (g) {
    return g instanceof RangeError && k(h("kernelCAD syntax nesting limit exceeded"), void 0, "resource-limit"), k(h("Invalid JavaScript syntax; strip TypeScript annotations first"), { start: g.pos ?? 0 });
  }
  {
    const g = [C];
    let m = 0;
    for (; g.length; ) {
      const O = g.pop();
      ++m > it.astNodes && k(h("kernelCAD syntax tree limit exceeded"), O, "resource-limit");
      for (const v of Object.values(O))
        for (const se of Array.isArray(v) ? v : [v])
          se && typeof se == "object" && typeof se.type == "string" && g.push(se);
    }
  }
  const _ = (g) => (["__proto__", "prototype", "constructor"].includes(g) && b(g), g), B = () => /* @__PURE__ */ Object.create(null), A = (g) => typeof g == "object" && g !== null && Object.getPrototypeOf(g) === null, D = (g) => (g instanceof Un && b("shape.boundingBox side of a cut, intersected or partially revolved solid whose extreme is not certain"), typeof g == "string" && g.trim() !== "" && Number.isFinite(Number(g)) ? Number(g) : ((typeof g != "number" || !Number.isFinite(g) || Math.abs(g) > 1e9) && k(h("Expected a finite kernelCAD number")), g)), Z = (g) => typeof g == "number" && (g === 1 / 0 || g === -1 / 0) ? g : D(g), ee = (g) => typeof g == "number" && Number.isFinite(g) && Math.abs(g) <= Number.MAX_SAFE_INTEGER ? g : D(g), H = (g) => Array.isArray(g) ? g.map(H) : g !== null && typeof g == "object" ? Object.assign(B(), Object.fromEntries(Object.entries(g).filter(([m, O]) => _(m) && O !== void 0).map(([m, O]) => [m, H(O)]))) : g, W = (g) => ((!Array.isArray(g) || g.length > it.arrayItems) && k(h("Expected a bounded kernelCAD array")), g), X = (g, m = 3) => {
    const O = W(g);
    return O.length !== m && k(h`Expected a kernelCAD vector with ${m} components`), O.map(D);
  }, te = (g) => (g.length > it.arrayItems && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit"), g), ie = (g, m, O, v) => (g.length > it.expandedBytes && k(h("kernelCAD expanded source limit exceeded"), void 0, "resource-limit"), new xn(g, m, O, v)), le = (g) => (g instanceof xn || k(h("Expected kernelCAD solid geometry")), g), ce = (g, m, O) => {
    if (g === void 0)
      return B();
    if (!A(g))
      return b(`${O} options`);
    for (const v of Object.keys(g))
      m.includes(v) || b(`${O} option ${v}`);
    return g;
  }, ue = (g) => {
    if (g === void 0)
      return it.defaultSegments;
    const m = Math.round(D(g));
    return (m < 3 || m > 512) && k(h("kernelCAD segment count must be from 3 to 512")), m;
  };
  let l;
  const p = /* @__PURE__ */ Object.create(null), f = new Nn();
  for (const g of ["Math", "Object", "Number", "String", "Array", "meta", "param", "params", "presets", "assembly", "sheetMetal", "box", "cylinder", "sphere", "torus", "path", "helix", "extrudePolygon", "extrudeRect", "extrudeCircle", "extrudeRoundedRect", "filletPolygon", "prismSide", "prismSideY", "prismFront", "prismPlan", "union", "rib", "sketch", "spurGear", "Promise", "dfmSpec", "setCameraTarget", "setCameraDistance", "setRenderEnvironment", "animationView", "selectEdges", "JSON", "spring"])
    f.values.set(g, new dt(g));
  f.values.set("undefined", void 0), f.values.set("q", new dt("q")), f.values.set("kc", new dt("kc")), f.values.set("Infinity", 1 / 0);
  function u(g, m) {
    _(m);
    const O = g.find(m);
    return O || k(h`Unknown kernelCAD name “${m}”`), O.values.get(m);
  }
  function y(g, m, O) {
    if (_(m), g instanceof dt) {
      if (g.path === "Math" && m in { PI: 1, E: 1, SQRT2: 1, SQRT1_2: 1 })
        return Math[m];
      if (g.path === "kc" && m === "q")
        return new dt("q");
      if (g.receiver === void 0)
        return new dt(`${g.path}.${m}`);
    }
    if ((typeof g == "number" || typeof g == "string" || typeof g == "boolean") && m === "value")
      return g;
    if (typeof g == "string") {
      if (m === "length")
        return g.length;
      if (/^\d+$/.test(m))
        return g[Number(m)];
      if (["startsWith", "endsWith", "includes", "toUpperCase", "toLowerCase", "slice", "padStart", "split", "replace", "replaceAll", "trim"].includes(m))
        return new dt(`string.${m}`, g);
    }
    if (typeof g == "number" && ["toFixed", "add", "subtract", "multiply", "divide", "negate", "min", "max", "abs", "clamp"].includes(m))
      return new dt(`number.${m}`, g);
    if (g instanceof no && m === "test")
      return new dt("pattern.test", g);
    if (g instanceof ro) {
      if (m === "size")
        return g.map.size;
      if (["get", "set", "has", "keys", "values", "entries", "forEach"].includes(m))
        return new dt(`map.${m}`, g);
    }
    if (Array.isArray(g)) {
      if (m === "length")
        return g.length;
      if (["push", "concat", "map", "forEach", "slice", "filter", "reduce", "some", "every", "find", "findIndex", "includes", "indexOf", "splice", "join", "flatMap", "flat", "reverse", "fill", "at", "entries", "unshift", "sort"].includes(m))
        return new dt(`array.${m}`, g);
      if (/^\d+$/.test(m))
        return g[Number(m)];
    }
    if (g instanceof Ot)
      return m === "_kind" ? "kc.query" : m === "target" ? g.target : m === "lenient" ? g.lenient || void 0 : m === "ast" ? H(g.ast) : ["and", "or", "minus", "asLenient", "nth", "toString", "toJSON"].includes(m) ? new dt(`Query.${m}`, g) : b(`query ${m}`, O);
    if (g instanceof xn && m === "id") {
      let se = w.indexOf(g.source);
      return se < 0 && (se = w.push(g.source) - 1), `shape-${se + 1}`;
    }
    if (g instanceof os)
      return m === "name" ? g.entry.name : new dt(`PartRef.${m}`, g);
    if (g instanceof ar)
      return m === "partName" ? g.partName : m === "connector" ? g.connector : m === "origin" ? [...g.worldOrigin] : m === "axis" ? [...g.axis] : b(`connector property ${m}`, O);
    const v = g instanceof xn ? "Shape" : g instanceof ft ? "Sketch" : g instanceof so ? "PathBuilder" : g instanceof Ar ? "Assembly" : void 0;
    return v ? new dt(`${v}.${m}`, g) : A(g) ? g[m] : g == null ? k(h`Cannot read “${m}” of nothing`, O) : b(`property ${m}`, O);
  }
  function $(g, m) {
    const O = g.computed ? G(g.property, m) : g.property.name;
    return typeof O != "string" && typeof O != "number" && b("computed property", g), _(String(O));
  }
  function T(g, m, O, v = !1) {
    if (g.type === "Identifier") {
      _(g.name), O.values.set(g.name, m), v && O.constants.add(g.name);
      return;
    }
    if (g.type === "AssignmentPattern") {
      T(g.left, m === void 0 ? G(g.right, O) : m, O, v);
      return;
    }
    if (g.type === "ObjectPattern") {
      for (const se of g.properties)
        (se.type !== "Property" || se.computed) && b("destructuring", se), T(se.value, y(m, String(se.key.name ?? se.key.value)), O, v);
      return;
    }
    if (g.type === "ArrayPattern") {
      const se = W(m);
      g.elements.forEach((he, ye) => {
        he && (he.type === "RestElement" ? T(he.argument, se.slice(ye), O, v) : T(he, se[ye], O, v));
      });
      return;
    }
    b(g.type, g);
  }
  function q(g, m, O) {
    if (g.type === "Identifier") {
      const v = O.find(_(g.name));
      v || k(h`Unknown kernelCAD name “${g.name}”`, g), v.constants.has(g.name) && b("const reassignment", g), v.values.set(g.name, m);
      return;
    }
    if (g.type === "MemberExpression") {
      const v = G(g.object, O), se = $(g, O);
      if (A(v)) {
        v[se] = m;
        return;
      }
      if (Array.isArray(v) && /^\d+$/.test(se) && Number(se) < it.arrayItems) {
        v[Number(se)] = m;
        return;
      }
    }
    b("assignment target", g);
  }
  function F(g, m, O) {
    if (g === "===")
      return m === O;
    if (g === "!==")
      return m !== O;
    if (g === "==")
      return m == O;
    if (g === "!=")
      return m != O;
    if (g === "+" && (typeof m == "string" || typeof O == "string"))
      return String(m) + String(O);
    const v = ["<", "<=", ">", ">="].includes(g), se = v ? Z(m) : ee(m), he = v ? Z(O) : ee(O);
    switch (g) {
      case "+":
        return se + he;
      case "-":
        return se - he;
      case "*":
        return se * he;
      case "/":
        return se / he;
      case "%":
        return se % he;
      case "**":
        return se ** he;
      case "<":
        return se < he;
      case "<=":
        return se <= he;
      case ">":
        return se > he;
      case ">=":
        return se >= he;
    }
    return b(g);
  }
  function G(g, m) {
    switch (P(g), g.type) {
      case "Literal":
        if (g.value === null || ["boolean", "string", "number"].includes(typeof g.value))
          return g.value;
        if (g.regex) {
          const { pattern: O, flags: v } = g.regex;
          return (O.length > 1024 || !/^[gimsu]*$/.test(v)) && b("regular expression", g), new no(new RegExp(O, v.replace("g", "")));
        }
        return b("literal", g);
      case "TemplateLiteral":
        return g.quasis.map((O, v) => O.value.cooked + (v < g.expressions.length ? String(G(g.expressions[v], m)) : "")).join("");
      case "Identifier":
        return u(m, g.name);
      case "ArrayExpression": {
        const O = [];
        for (const v of g.elements)
          v || b("array holes", g), v.type === "SpreadElement" ? O.push(...W(G(v.argument, m))) : O.push(G(v, m)), te(O);
        return O;
      }
      case "ObjectExpression": {
        const O = B();
        for (const v of g.properties) {
          if (v.type === "SpreadElement") {
            const he = G(v.argument, m);
            if (!A(he))
              return b("object spread", v);
            for (const [ye, Me] of Object.entries(he))
              O[_(ye)] = Me;
            continue;
          }
          (v.type !== "Property" || v.kind !== "init" || v.method) && b("object property", v);
          const se = v.computed ? String(G(v.key, m)) : String(v.key.name ?? v.key.value);
          O[_(se)] = G(v.value, m);
        }
        return O;
      }
      case "MemberExpression": {
        const O = G(g.object, m);
        return g.optional && O == null ? void 0 : y(O, $(g, m), g);
      }
      case "ChainExpression":
        return G(g.expression, m);
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return g.generator && b("generator", g), new Cr(g, m);
      case "CallExpression": {
        const O = G(g.callee, m);
        if (g.optional && O == null)
          return;
        const v = [];
        for (const se of g.arguments)
          se.type === "SpreadElement" ? v.push(...W(G(se.argument, m))) : v.push(G(se, m)), te(v);
        return o = g.start, wt(O, v);
      }
      case "NewExpression": {
        if (g.callee.type === "Identifier" && g.callee.name === "Array") {
          const v = g.arguments.map((se) => G(se, m));
          return wt(new dt("Array"), v);
        }
        if (g.callee.type !== "Identifier" || g.callee.name !== "Map")
          return b("new", g);
        const O = new ro();
        if (g.arguments[0])
          for (const v of W(G(g.arguments[0], m))) {
            const [se, he] = W(v);
            typeof se != "string" && typeof se != "number" && b("Map key", g), O.map.set(se, he);
          }
        return O;
      }
      case "BinaryExpression":
        if (g.operator === "in") {
          const O = G(g.left, m), v = G(g.right, m);
          return (typeof O == "string" || typeof O == "number") && A(v) ? Object.hasOwn(v, _(String(O))) : typeof O == "number" && Array.isArray(v) ? Number.isInteger(O) && O >= 0 && O < v.length : b("in", g);
        }
        return g.operator === "instanceof" ? b(g.operator, g) : F(g.operator, G(g.left, m), G(g.right, m));
      case "LogicalExpression": {
        const O = G(g.left, m);
        return g.operator === "&&" ? O && G(g.right, m) : g.operator === "||" ? O || G(g.right, m) : O ?? G(g.right, m);
      }
      case "ConditionalExpression":
        return G(G(g.test, m) ? g.consequent : g.alternate, m);
      case "UnaryExpression": {
        const O = G(g.argument, m);
        return g.operator === "!" ? !O : g.operator === "void" ? void 0 : g.operator === "-" ? -D(O) : g.operator === "+" ? D(O) : g.operator === "typeof" ? O instanceof Cr || O instanceof dt ? "function" : O === null ? "object" : typeof O : b(g.operator, g);
      }
      case "AssignmentExpression": {
        if (["&&=", "||=", "??="].includes(g.operator))
          return b(g.operator, g);
        const O = g.operator === "=" ? G(g.right, m) : F(g.operator.slice(0, -1), G(g.left, m), G(g.right, m));
        return q(g.left, O, m), O;
      }
      case "UpdateExpression": {
        const O = D(G(g.argument, m)), v = O + (g.operator === "++" ? 1 : -1);
        return q(g.argument, v, m), g.prefix ? v : O;
      }
      case "AwaitExpression":
        return G(g.argument, m);
      // every value is already evaluated; await is the identity
      case "SequenceExpression": {
        let O;
        for (const v of g.expressions)
          O = G(v, m);
        return O;
      }
      default:
        return b(g.type, g);
    }
  }
  function K(g, m) {
    for (const O of g)
      O.type === "FunctionDeclaration" && (O.generator && b("generator", O), m.values.set(_(O.id.name), new Cr(O, m)));
    for (const O of g) {
      const v = J(O, m);
      if (v)
        return v;
    }
  }
  function re(g, m) {
    const O = J(g, m);
    if (O !== "continue")
      return O;
  }
  function J(g, m) {
    switch (P(g), g.type) {
      case "VariableDeclaration":
        for (const O of g.declarations)
          T(O.id, O.init ? G(O.init, m) : void 0, m, g.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        i = G(g.expression, m);
        return;
      case "ReturnStatement":
        return new oo(g.argument ? G(g.argument, m) : void 0);
      case "BlockStatement":
        return K(g.body, new Nn(m));
      case "EmptyStatement":
        return;
      case "BreakStatement":
        return g.label && b("labelled break", g), "break";
      case "ContinueStatement":
        return g.label && b("labelled continue", g), "continue";
      case "IfStatement":
        return G(g.test, m) ? J(g.consequent, m) : g.alternate ? J(g.alternate, m) : void 0;
      case "ForStatement": {
        const O = new Nn(m);
        g.init && (g.init.type === "VariableDeclaration" ? J(g.init, O) : G(g.init, O));
        const v = g.init?.type === "VariableDeclaration" && g.init.kind === "let", se = (Me) => {
          if (!v)
            return Me;
          const M = new Nn(m);
          for (const [I, j] of Me.values)
            M.values.set(I, j);
          return M;
        };
        let he = se(O), ye = 0;
        for (; !g.test || G(g.test, he); ) {
          ++ye > it.loopIterations && k(h("kernelCAD loop limit exceeded"), g, "resource-limit");
          const Me = re(g.body, he);
          if (Me === "break")
            break;
          if (Me)
            return Me;
          he = se(he), g.update && G(g.update, he);
        }
        return;
      }
      case "ForOfStatement": {
        const O = G(g.right, m), v = typeof O == "string" ? [...O] : W(O);
        v.length > it.loopIterations && k(h("kernelCAD loop limit exceeded"), g, "resource-limit");
        for (const se of v) {
          const he = new Nn(m);
          g.left.type !== "VariableDeclaration" && b("for-of target", g), T(g.left.declarations[0].id, se, he, g.left.kind === "const");
          const ye = re(g.body, he);
          if (ye === "break")
            break;
          if (ye)
            return ye;
        }
        return;
      }
      case "WhileStatement": {
        let O = 0;
        for (; G(g.test, m); ) {
          ++O > it.loopIterations && k(h("kernelCAD loop limit exceeded"), g, "resource-limit");
          const v = re(g.body, new Nn(m));
          if (v === "break")
            break;
          if (v)
            return v;
        }
        return;
      }
      case "ThrowStatement":
        return k(h("kernelCAD source threw an error"), g);
      case "SwitchStatement": {
        const O = G(g.discriminant, m), v = new Nn(m);
        let se = !1;
        for (const he of g.cases) {
          if (se || (se = he.test === null ? !1 : G(he.test, v) === O), !se)
            continue;
          const ye = K(he.consequent, v);
          if (ye === "break")
            return;
          if (ye)
            return ye;
        }
        if (!se) {
          const he = g.cases.findIndex((ye) => ye.test === null);
          if (he >= 0)
            for (const ye of g.cases.slice(he)) {
              const Me = K(ye.consequent, v);
              if (Me === "break")
                return;
              if (Me)
                return Me;
            }
        }
        return;
      }
      default:
        return b(g.type, g);
    }
  }
  const ae = (g) => D(g);
  function pe(g, m, O, v) {
    Math.hypot(...m) < 1e-12 && k(h("Transform axis must be nonzero"));
    let se = `axisRotate(${at(m)}, ${Se(O)}, ${g.source})`;
    if (v !== void 0) {
      const he = X(v);
      se = `move(${at(he)}, axisRotate(${at(m)}, ${Se(O)}, move(${at(he.map((ye) => -ye))}, ${g.source})))`;
    }
    return ie(se, g.color);
  }
  function ve(g, m, O) {
    const [v, se] = g, [he, ye] = O, [Me, M] = m, I = 2 * (v * (ye - M) + he * (M - se) + Me * (se - ye));
    if (Math.abs(I) < 1e-12)
      return [m];
    const j = ((v * v + se * se) * (ye - M) + (he * he + ye * ye) * (M - se) + (Me * Me + M * M) * (se - ye)) / I, S = ((v * v + se * se) * (Me - he) + (he * he + ye * ye) * (v - Me) + (Me * Me + M * M) * (he - v)) / I, V = Math.hypot(v - j, se - S), Y = (Oe, Ne) => Math.atan2(Ne - S, Oe - j), Q = Y(v, se), oe = (Oe) => {
      for (; Oe < 0; )
        Oe += 2 * Math.PI;
      for (; Oe >= 2 * Math.PI; )
        Oe -= 2 * Math.PI;
      return Oe;
    }, ne = oe(Y(he, ye) - Q), me = oe(Y(Me, M) - Q), $e = ne <= me ? me : me - 2 * Math.PI, we = ri(V, $e, it.arcSegments);
    return Array.from({ length: we }, (Oe, Ne) => Ne === we - 1 ? m : [j + V * Math.cos(Q + $e * (Ne + 1) / we), S + V * Math.sin(Q + $e * (Ne + 1) / we)]);
  }
  const Ie = (g) => `polygonGenerated2d(pointConcat(${Array.from({ length: Math.ceil(g.length / 256) }, (m, O) => `pointConcat(${g.slice(O * 256, O * 256 + 256).map((v) => `point(${Se(v[0])}, ${Se(v[1])})`).join(", ")})`).join(", ")}))`;
  function L(g) {
    if (g.length > 1024)
      return [g];
    let m = 0;
    for (const Me of g)
      m = Math.max(m, Math.abs(Me[0]), Math.abs(Me[1]));
    const O = 1e-9 * Math.max(1, m), v = g.slice();
    for (let Me = 0, M = !0; M && Me < 64; Me++) {
      M = !1;
      for (let I = 0; I < v.length && !M; I++)
        for (let j = 0; j < v.length && !M; j++) {
          const S = v[j], V = v[(j + 1) % v.length];
          if (I === j || I === (j + 1) % v.length)
            continue;
          const Y = V[0] - S[0], Q = V[1] - S[1], oe = Y * Y + Q * Q;
          if (oe < O * O)
            continue;
          const ne = ((v[I][0] - S[0]) * Y + (v[I][1] - S[1]) * Q) / oe;
          ne <= 1e-9 || ne >= 1 - 1e-9 || Math.hypot(S[0] + ne * Y - v[I][0], S[1] + ne * Q - v[I][1]) < O && (v.splice(j + 1, 0, [...v[I]]), M = !0);
        }
    }
    const se = (Me) => Me.reduce((M, I, j) => {
      const S = Me[(j + 1) % Me.length];
      return M + I[0] * S[1] - S[0] * I[1];
    }, 0) / 2, he = (Me, M) => {
      const I = Me.filter((j, S) => Math.hypot(j[0] - Me[(S + 1) % Me.length][0], j[1] - Me[(S + 1) % Me.length][1]) >= O);
      if (I.length < 3 || Math.abs(se(I)) < O)
        return [];
      if (M < 64) {
        for (let j = 0; j < I.length; j++)
          for (let S = j + 2; S < I.length; S++)
            if (!(j === 0 && S === I.length - 1) && Math.hypot(I[j][0] - I[S][0], I[j][1] - I[S][1]) < O)
              return [...he(I.slice(j, S), M + 1), ...he([...I.slice(S), ...I.slice(0, j)], M + 1)];
      }
      return [I];
    }, ye = he(v, 0);
    return ye.length ? ye : [g];
  }
  const R = (g) => {
    if (g.expression)
      return g.expression;
    if (!g.circle && g.contours.length === 1) {
      const m = L(g.contours[0]);
      if (m.length > 1 || m[0] !== g.contours[0] && m[0].length !== g.contours[0].length)
        return z(new ft(m));
    }
    return z(g);
  }, z = (g) => g.circle ? `move2d(${Se(g.circle.cx)}, ${Se(g.circle.cy)}, circle2d(${Se(g.circle.r)}))` : g.contours.length === 1 && g.contours[0].length > 256 ? Ie(g.contours[0]) : g.contours.length === 1 ? `polygon2d(${JSON.stringify(g.contours[0].map((m) => m.map((O) => Number(Se(O)))))})` : `polygon2d(${JSON.stringify(g.contours.flat().map((m) => m.map((O) => Number(Se(O)))))}, ${JSON.stringify(g.contours.reduce((m, O) => {
    const v = m.flat().length;
    return m.push(O.map((se, he) => v + he)), m;
  }, []))})`;
  function de(g, m, O) {
    if (g.length < 3 || m === 0)
      return g;
    const v = [];
    for (let se = 0; se < g.length; se++) {
      const he = g[(se + g.length - 1) % g.length], ye = g[se], Me = g[(se + 1) % g.length], M = [he[0] - ye[0], he[1] - ye[1]], I = [Me[0] - ye[0], Me[1] - ye[1]], j = Math.hypot(...M), S = Math.hypot(...I);
      if (j < 1e-12 || S < 1e-12) {
        v.push(ye);
        continue;
      }
      const V = [M[0] / j, M[1] / j], Y = [I[0] / S, I[1] / S], Q = Math.max(-1, Math.min(1, V[0] * Y[0] + V[1] * Y[1])), oe = Math.acos(Q);
      if (oe < 1e-6 || Math.PI - oe < 1e-6) {
        v.push(ye);
        continue;
      }
      let ne = m / Math.tan(oe / 2);
      ne = Math.min(ne, j / 2, S / 2);
      const me = ne * Math.tan(oe / 2), $e = [ye[0] + V[0] * ne, ye[1] + V[1] * ne], we = [ye[0] + Y[0] * ne, ye[1] + Y[1] * ne], Oe = [V[0] + Y[0], V[1] + Y[1]], Ne = Math.hypot(...Oe), Je = me / Math.sin(oe / 2), Te = [ye[0] + Oe[0] / Ne * Je, ye[1] + Oe[1] / Ne * Je], Ye = Math.atan2($e[1] - Te[1], $e[0] - Te[0]);
      let et = Math.atan2(we[1] - Te[1], we[0] - Te[0]) - Ye;
      for (; et > Math.PI; )
        et -= 2 * Math.PI;
      for (; et < -Math.PI; )
        et += 2 * Math.PI;
      for (let Ue = 0; Ue <= O; Ue++)
        v.push([Te[0] + me * Math.cos(Ye + et * Ue / O), Te[1] + me * Math.sin(Ye + et * Ue / O)]);
    }
    return v.length > it.arrayItems && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit"), v;
  }
  const U = /* @__PURE__ */ new WeakMap(), fe = /* @__PURE__ */ new WeakMap(), be = (g) => g.reduce((m, O, v) => {
    const se = g[(v + 1) % g.length];
    return m + O[0] * se[1] - se[0] * O[1];
  }, 0);
  function ge(g, m, O = 6, v = 24) {
    const se = be(g) < 0 ? g.slice().reverse() : g, he = se.length;
    se.some((S) => m.radius + S[0] <= 0) && k(h("kernelCAD helix sweep profile crosses the helix axis"));
    const ye = Math.max(2, Math.ceil(m.turns * v)), Me = Math.max(1, Math.min(Math.floor((512 - 2 * he) / (2 * he)), Math.floor((512 - he) / he) - 1)), M = (S) => {
      const V = 2 * Math.PI * m.turns * S / ye, Y = m.start + V, Q = Math.cos(Y), oe = Math.sin(Y), ne = m.pitch * V / (2 * Math.PI);
      return se.map(([me, $e]) => [(m.radius + me) * Q, (m.radius + me) * oe, $e + ne]);
    }, I = [], j = [];
    {
      const S = se.map((oe, ne) => ne), V = (oe, ne, me) => (ne[0] - oe[0]) * (me[1] - oe[1]) - (ne[1] - oe[1]) * (me[0] - oe[0]), Y = (oe, ne, me, $e) => V(ne, me, oe) >= -1e-12 && V(me, $e, oe) >= -1e-12 && V($e, ne, oe) >= -1e-12;
      let Q = S.length * S.length + 4;
      for (; S.length > 3 && Q-- > 0; ) {
        let oe = !1;
        for (let ne = 0; ne < S.length; ne++) {
          const me = S[(ne + S.length - 1) % S.length], $e = S[ne], we = S[(ne + 1) % S.length];
          if (!(V(se[me], se[$e], se[we]) <= 1e-12) && !S.some((Oe) => Oe !== me && Oe !== $e && Oe !== we && Y(se[Oe], se[me], se[$e], se[we]))) {
            j.push([me, $e, we]), S.splice(ne, 1), oe = !0;
            break;
          }
        }
        if (!oe)
          break;
      }
      S.length === 3 && j.push([S[0], S[1], S[2]]);
    }
    for (let S = 0; S < ye; S += Me) {
      const V = Math.min(ye, S + Me), Y = [], Q = [];
      for (let me = S; me <= V; me++)
        Y.push(...M(me));
      for (let me = 0; me < V - S; me++)
        for (let $e = 0; $e < he; $e++) {
          const we = ($e + 1) % he, Oe = me * he + $e, Ne = me * he + we, Je = (me + 1) * he + we, Te = (me + 1) * he + $e;
          Q.push([Oe, Ne, Je], [Oe, Je, Te]);
        }
      const oe = (V - S) * he;
      for (const [me, $e, we] of j)
        Q.push([we, $e, me], [oe + me, oe + $e, oe + we]);
      let ne = 0;
      for (const me of Q)
        for (let $e = 1; $e + 1 < me.length; $e++) {
          const [we, Oe, Ne] = [Y[me[0]], Y[me[$e]], Y[me[$e + 1]]];
          ne += we[0] * (Oe[1] * Ne[2] - Oe[2] * Ne[1]) - we[1] * (Oe[0] * Ne[2] - Oe[2] * Ne[0]) + we[2] * (Oe[0] * Ne[1] - Oe[1] * Ne[0]);
        }
      if (ne < 0)
        for (const me of Q)
          me.reverse();
      I.push(`polyhedron(${JSON.stringify(Y.map((me) => me.map(($e) => O === 6 ? Number(Se($e)) : Number($e.toFixed(O)) + 0)))}, ${JSON.stringify(Q)})`);
    }
    return I.length === 1 ? I[0] : `union(${I.join(", ")})`;
  }
  function xe(g, m) {
    const O = g.reduce((Y, Q) => Y + Q.length, 0), v = Math.max(6, Math.min(24, Math.floor(190 / (Math.max(1, O) * Math.max(0.5, m.turns)))));
    if (g.length === 1)
      return ge(g[0], m, 6, v);
    const se = (Y, Q) => {
      let oe = !1;
      for (let ne = 0, me = Q.length - 1; ne < Q.length; me = ne++) {
        const [$e, we] = Q[ne], [Oe, Ne] = Q[me];
        we > Y[1] != Ne > Y[1] && Y[0] < (Oe - $e) * (Y[1] - we) / (Ne - we) + $e && (oe = !oe);
      }
      return oe;
    }, he = [], ye = [];
    for (let Y = 0; Y < g.length; Y++) {
      let Q = 0;
      for (let oe = 0; oe < g.length; oe++)
        Y !== oe && se(g[Y][0], g[oe]) && Q++;
      Q % 2 === 0 ? he.push(g[Y]) : ye.push(g[Y]);
    }
    if (!he.length)
      return ge(g[0], m, 6, v);
    const Me = he.map((Y) => ge(Y, m, 6, v)), M = Me.length === 1 ? Me[0] : `union(${Me.join(", ")})`;
    if (!ye.length)
      return M;
    const I = Math.min(5e-3, Math.max(1e-3, m.turns * 2e-3)), j = { radius: m.radius, pitch: m.pitch, turns: m.turns + 2 * I, start: m.start - 2 * Math.PI * I }, S = ye.map((Y) => ge(Y.map(([Q, oe]) => [Q, oe - m.pitch * I]), j, 6, v)), V = S.length === 1 ? S[0] : `union(${S.join(", ")})`;
    return `subtract(${M}, ${V})`;
  }
  function De(g, m) {
    const O = 2 * Math.PI, v = (Me) => (Me % O + O) % O, se = g.map((Me, M) => {
      const I = Ba(Me), j = be(Me) > 0, S = (oe) => v(Math.atan2(oe[1] - I[1], oe[0] - I[0])), V = j ? Me : Me.slice().reverse(), Y = new Set(j ? m[M] : m[M].map((oe) => Me.length - 1 - oe)), Q = V.map(S);
      return { points: V, corners: Y, angles: Q, seen: V.every((oe, ne) => {
        const me = v(Q[(ne + 1) % V.length] - Q[ne]);
        return me > 1e-9 && me < Math.PI;
      }) };
    });
    if (se.some((Me) => !Me.seen))
      return;
    const he = [];
    for (const Me of se)
      for (const M of Me.corners)
        he.some((I) => Math.abs(v(I - Me.angles[M] + Math.PI) - Math.PI) < 1e-6) || he.push(Me.angles[M]);
    if (he.sort((Me, M) => Me - M), he.length < 3 || he.length > 256)
      return;
    const ye = se.map(({ points: Me, corners: M, angles: I }) => {
      const j = [], S = [], V = [];
      he.forEach((Q, oe) => {
        const ne = v(he[(oe + 1) % he.length] - Q) || O;
        S.push(j.length);
        const me = I.findIndex(($e) => Math.abs(v($e - Q + Math.PI) - Math.PI) < 1e-6);
        if (me >= 0)
          j.push(Me[me]), V.push(me);
        else {
          const $e = I.findIndex((Ue, Ge) => v(Q - Ue) < v(I[(Ge + 1) % I.length] - Ue)), we = Me[$e], Oe = Me[($e + 1) % Me.length], Ne = [-Math.sin(Q), Math.cos(Q)], Je = Ba(Me), Te = (we[0] - Je[0]) * Ne[0] + (we[1] - Je[1]) * Ne[1], Ye = (Oe[0] - Je[0]) * Ne[0] + (Oe[1] - Je[1]) * Ne[1], et = Te / (Te - Ye);
          j.push(we.map((Ue, Ge) => Ue + (Oe[Ge] - Ue) * et)), V.push($e + et);
        }
        I.map(($e, we) => ({ i: we, d: v($e - Q) })).filter(($e) => $e.d > 1e-6 && $e.d < ne - 1e-6 && !M.has($e.i)).sort(($e, we) => $e.d - we.d).forEach(($e) => {
          j.push(Me[$e.i]), V.push($e.i);
        });
      });
      const Y = Me.length;
      return { ring: j, marks: S, at: V.map((Q) => Q % Y) };
    });
    return { rings: ye.map((Me) => Me.ring), starts: ye.map((Me) => Me.marks), at: ye.map((Me) => Me.at) };
  }
  function Ae(g, m, O, v) {
    const se = m.map((I, j) => I.map((S) => [g[j][S][0], g[j][S][1], g[j][S][2]])), he = !O && se[0].length > 2 ? fl(se) : se, ye = se[0].length, Me = g.map((I, j) => {
      const S = he[j].map((Y) => se[j].indexOf(Y)), V = (S[1] - S[0] + ye) % ye === 1;
      return S.map((Y, Q) => {
        const oe = m[j][V ? Y : S[(Q + 1) % ye]], ne = m[j][V ? (Y + 1) % ye : Y], me = (ne - oe + I.length) % I.length || I.length, $e = Array.from({ length: me + 1 }, (we, Oe) => {
          const Ne = (oe + Oe) % I.length;
          return { p: I[Ne], f: Oe / me, w: O?.[j][Ne] };
        });
        if (O && me > 1) {
          const we = v[j], Oe = $e[0].w, Ne = (Te) => ((Te - Oe) % we + we) % we || 0, Je = Ne($e[me].w) || we;
          for (const Te of $e.slice(1, -1))
            Te.f = Ne(Te.w) / Je;
        }
        return V ? $e : $e.reverse().map((we) => ({ ...we, f: 1 - we.f }));
      });
    }), M = (I, j) => {
      let S = 0;
      for (; S < I.length - 2 && I[S + 1].f <= j + 1e-12; )
        S++;
      const V = (j - I[S].f) / (I[S + 1].f - I[S].f);
      return V < 1e-9 ? I[S].p : I[S].p.map((Y, Q) => Y + (I[S + 1].p[Q] - Y) * V);
    };
    return Me.map((I) => I.flatMap((j, S) => {
      const V = Math.max(...Me.map((Y) => Y[S].length - 1));
      return Array.from({ length: V }, (Y, Q) => M(j, Q / V));
    }));
  }
  function _e(g, m, O) {
    const v = Fa(g, "closest");
    if (!v)
      return b("loft sections that the polar rule cannot match");
    const se = [], he = [], ye = (S) => se.push([...S]) - 1, Me = v.map((S) => S.map(ye)), M = Me[0].length;
    for (let S = 0; S + 1 < v.length; S++)
      for (let V = 0; V < M; V++) {
        const Y = (V + 1) % M, Q = Me[S][V], oe = Me[S][Y], ne = Me[S + 1][Y], me = Me[S + 1][V];
        if (Ff(se[Q], se[oe], se[ne], se[me])) {
          const $e = ye([0, 1, 2].map((we) => (se[Q][we] + se[oe][we] + se[ne][we] + se[me][we]) / 4));
          he.push([Q, oe, $e], [oe, ne, $e], [ne, me, $e], [me, Q, $e]);
        } else
          he.push([Q, oe, ne], [Q, ne, me]);
      }
    const I = (S, V, Y) => {
      const Q = ye(V ?? [0, 1, 2].map((oe) => S.reduce((ne, me) => ne + se[me][oe], 0) / S.length));
      for (let oe = 0; oe < M; oe++) {
        const ne = [S[oe], S[(oe + 1) % M], Q];
        he.push(Y ? ne.reverse() : ne);
      }
    };
    if (I(Me[0], m, !0), I(Me.at(-1), O, !1), se.length > 512 || he.length > 512)
      return b("loft over the CAD Script polyhedron limits");
    let j = 0;
    for (const [S, V, Y] of he) {
      const [Q, oe, ne] = [se[S], se[V], se[Y]];
      j += Q[0] * (oe[1] * ne[2] - oe[2] * ne[1]) - Q[1] * (oe[0] * ne[2] - oe[2] * ne[0]) + Q[2] * (oe[0] * ne[1] - oe[1] * ne[0]);
    }
    if (j < 0)
      for (const S of he)
        S.reverse();
    return `polyhedron(${JSON.stringify(se.map((S) => S.map((V) => Number(Se(V)))))}, ${JSON.stringify(he)})`;
  }
  function Ve(g, m, O) {
    const v = () => b("sweep along a rail other than an exact helix");
    if (O.section !== void 0 || O.spine !== void 0 && O.spine !== "polyline" && O.spine !== "smooth" || O.transitionMode !== void 0 && O.transitionMode !== "right" && O.transitionMode !== "round" || !Array.isArray(m))
      return v();
    const se = (je, Re, rt = 1) => je.map((ot, tt) => ot + Re[tt] * rt), he = (je, Re) => je.reduce((rt, ot, tt) => rt + ot * Re[tt], 0), ye = (je) => Math.hypot(...je), Me = (je) => je.map((Re) => Re / ye(je)), M = (je, Re) => [je[1] * Re[2] - je[2] * Re[1], je[2] * Re[0] - je[0] * Re[2], je[0] * Re[1] - je[1] * Re[0]], I = m.map((je) => X(je)), j = D(O.bendRadius ?? 0);
    if (I.length < 2 || I.length > 256)
      return v();
    if (O.spine === "smooth" && I.length > 2)
      return b("sweep along a smooth rail");
    if (ye(I[0]) > 1e-9)
      return b("sweep along a rail that does not start at the origin");
    const S = I.slice(1).map((je, Re) => se(je, I[Re], -1));
    S.some((je) => ye(je) < 1e-9) && k(h("A kernelCAD rail needs distinct points"));
    const V = S.map(Me), Y = !g.circle && !g.expression && g.contours.length === 1 && U.has(g.contours[0]) ? g.contours[0] : void 0, Q = Y ? Math.hypot(Y[0][0], Y[0][1]) : 0, ne = !!Y && Q > 0 && Y.every((je, Re) => {
      const rt = Y[(Re + 1) % Y.length], ot = Math.abs(je[0] * rt[1] - je[1] * rt[0]) / Q ** 2;
      return Math.abs(Math.hypot(je[0], je[1]) - Q) < 1e-9 * Q && ot < Math.sin(Math.PI / 12) && je[0] * rt[0] + je[1] * rt[1] > 0;
    }) ? Q : g.circle && Math.hypot(g.circle.cx, g.circle.cy) < 1e-9 ? g.circle.r : void 0, me = Math.abs(V[0][2]) > 1 - 1e-12, $e = (je) => Math.max(96, Math.min(256, Math.ceil(12 * Math.PI / je))), we = 0.2, Oe = (je, Re, rt) => {
      const ot = he(Re, rt), tt = M(Re, rt), kt = ye(tt);
      if (kt < 1e-12)
        return je;
      const Lt = tt.map((nn) => nn / kt);
      return se(se(je.map((nn) => nn * ot), M(Lt, je), kt), Lt, he(Lt, je) * (1 - ot));
    };
    let Ne = [0, 0];
    if (ne === void 0 && !g.ring && !me) {
      if (g.expression || g.contours.length !== 1)
        return b("sweep of a profile with holes to the side");
      const je = g.contours[0], Re = U.get(je)?.map((rt) => je[rt]) ?? je;
      Ne = g.circle ? [g.circle.cx, g.circle.cy] : [0, 1].map((rt) => Re.reduce((ot, tt) => ot + tt[rt], 0) / Re.length);
    }
    const Je = V[0].map((je) => -je), Te = (je) => me ? je : Oe(je, [0, 0, 1], Je);
    let Ye = Te([1, 0, 0]), et = Te([0, 1, 0]), Ue = se([Ne[0], Ne[1], 0], Te([-Ne[0], -Ne[1], 0]));
    const Ge = he(Ue, V[0]);
    Ue = se(Ue, V[0], -Ge);
    const Ee = g.contours[0]?.length && !g.expression ? g.contours.flat() : void 0, Ce = (je) => se(se(Ue, Ye, je[0]), et, je[1]), Be = ne ?? g.ring?.outer ?? (Ee ? Math.max(...Ee.map((je) => ye(Ce(je)))) : void 0), Pe = (je, Re, rt, ot, tt) => `affine([${[0, 1, 2].flatMap((kt) => [Re[kt], rt[kt], ot[kt], je[kt]]).map((kt) => Ir(Math.abs(kt) < 1e-15 ? 0 : kt)).join(", ")}], ${tt})`, Xe = (je) => {
      const Re = Me(M(je, Math.abs(je[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
      return [Re, M(je, Re)];
    }, lt = S.map((je, Re) => [Re ? 0 : Ge, ye(je) + (Re === S.length - 1 ? Ge : 0)]), Yt = S.map(() => 0), yn = S.map(() => []), jn = [], qr = [], Bn = 4 * ((Be ?? 0) + Math.abs(Ge) + S.reduce((je, Re) => je + ye(Re), 0)), Yr = ne === void 0 ? R(g) : `circle2d(${Se(ne)}, ${it.defaultSegments})`;
    qr.push({ x: Ye, y: et, at: Ue });
    for (let je = 1; je < S.length; je++) {
      const Re = V[je - 1], rt = V[je], ot = Math.acos(Math.max(-1, Math.min(1, he(Re, rt)))), tt = qr[je - 1];
      if (qr.push({ x: Oe(tt.x, Re, rt), y: Oe(tt.y, Re, rt), at: Oe(tt.at, Re, rt) }), ot < 1e-9)
        continue;
      if (Math.PI - ot < 0.02)
        return b("sweep rail that turns back on itself");
      if (Be === void 0)
        return b("sweep of a combined profile round a corner");
      const kt = Me(se(rt, Re, -he(Re, rt))), Lt = kt.map((vt) => -vt), nn = M(Lt, Re), kr = (vt) => `affine2d(${[he(tt.x, Lt), he(tt.y, Lt), vt + he(tt.at, Lt), he(tt.x, nn), he(tt.y, nn), he(tt.at, nn)].map((un) => Ir(Math.abs(un) < 1e-15 ? 0 : un)).join(", ")}, ${Yr})`, Qn = ne !== void 0;
      if (j > 0 && ot >= 0.08) {
        j <= (Qn ? ne : Ee ? Math.max(...Ee.map((un) => he(se(se(tt.at, tt.x, un[0]), tt.y, un[1]), kt))) : Be) && k(h("The kernelCAD bend radius must be larger than the pipe"));
        const vt = j * Math.tan(ot / 2);
        Yt[je - 1] += vt, Yt[je] += vt, lt[je - 1][1] -= vt, lt[je][0] += vt, jn.push(Pe(se(se(I[je], Re, -vt), kt, j), Lt, Re, nn, `revolve(${Qn ? `move2d(${Se(j)}, 0, ${Yr})` : kr(j)}, ${Se(ot * 180 / Math.PI)}, ${$e(ot)})`));
      } else if (O.transitionMode === "round" && ot >= we) {
        if (!Ee && ne === void 0 && !g.ring)
          return v();
        (Qn || !Ee || Ee.some((vt) => he(se(se(tt.at, tt.x, vt[0]), tt.y, vt[1]), Lt) > 1e-9)) && jn.push(Pe(I[je], Lt, Re, nn, `revolve(intersect2d(${Qn ? Yr : kr(0)}, move2d(${Se(Bn / 2)}, 0, rectangle2d(${Se(Bn)}, ${Se(2 * Bn)}, true))), ${Se(ot * 180 / Math.PI)}, ${$e(ot)})`));
      } else {
        const vt = Me(se(Re, rt)), un = Be * Math.tan(ot / 2) + Be / 10, Gr = (vr) => {
          const [Rl, Ll] = Xe(vr);
          return Pe(se(I[je], vr, Bn / 2), Rl, Ll, vr, `box(${Se(Bn)}, ${Se(Bn)}, ${Se(Bn)})`);
        };
        lt[je - 1][1] += un, lt[je][0] -= un, yn[je - 1].push(Gr(vt)), yn[je].push(Gr(vt.map((vr) => -vr)));
      }
    }
    return S.some((je, Re) => Yt[Re] > ye(je) + 1e-9) && k(h("A leg of the kernelCAD rail is too short for its bends")), S.forEach((je, Re) => {
      const [rt, ot] = lt[Re], tt = ot - rt;
      if (tt < 1e-9)
        return;
      const { x: kt, y: Lt, at: nn } = qr[Re], kr = M(kt, Lt), Qn = he(kr, V[Re]) > 0, vt = ne !== void 0 ? (() => {
        const [un, Gr] = Xe(V[Re]);
        return Pe(se(I[Re], V[Re], (rt + ot) / 2), un, Gr, V[Re], `cylinder(${Se(ne)}, ${Se(tt)})`);
      })() : Pe(se(se(I[Re], nn), V[Re], Qn ? rt : ot), kt, Lt, kr, `extrudeProfile(${Se(tt)}, ${Yr})`);
      jn.push(yn[Re].length ? `subtract(${vt}, ${yn[Re].join(", ")})` : vt);
    }), ie(jn.length === 1 ? jn[0] : `union(${jn.join(", ")})`, void 0, jn.length === 1 ? void 0 : { kind: "union", items: jn });
  }
  const qe = { xy: [0, 0, 1], xz: [0, 1, 0], yz: [1, 0, 0] };
  function Qe(g, m) {
    if (typeof g == "string" && qe[g])
      return { normal: qe[g], origin: [0, 0, 0] };
    if (A(g) && typeof g.plane == "string" && qe[g.plane] && Object.keys(g).every((O) => O === "plane" || O === "offset")) {
      const O = qe[g.plane], v = D(g.offset ?? 0);
      return { normal: O, origin: O.map((se) => se * v) };
    }
    if (m === "mirror" && A(g) && g.normal !== void 0 && Object.keys(g).every((O) => O === "normal" || O === "origin")) {
      const O = X(g.normal);
      return Math.hypot(...O) < 1e-12 && k(h("Transform axis must be nonzero")), { normal: O, origin: X(g.origin) };
    }
    return b(`${m} plane`);
  }
  const Le = (g, { normal: m, origin: O }) => O.every((v) => v === 0) ? `mirror(${at(m)}, ${g.source})` : `move(${at(O)}, mirror(${at(m)}, move(${at(O.map((v) => -v))}, ${g.source})))`, We = (g, m, O, v) => g.expression ? new ft([], void 0, O(g.expression)) : new ft(g.contours.map((se) => {
    const he = se.map(m), ye = U.get(se);
    return ye && U.set(he, ye), he;
  }), g.circle && v?.(g.circle));
  function $t(g, m, O, v) {
    const se = ce(O, v === "extrude" ? ["twistAngle", "taperDeg", "symmetric", "faceLabels"] : ["twistAngle", "faceLabels"], v), he = D(se.twistAngle ?? 0), ye = D(se.taperDeg ?? 0), Me = se.symmetric === !0;
    if (m <= 0 && k(h("Expected a positive kernelCAD extrusion depth")), (he !== 0 || Me) && ye !== 0 || he !== 0 && Me)
      return b(`${v} with two of twistAngle, taperDeg and symmetric`);
    let M;
    if (ye !== 0) {
      Math.abs(ye) >= 90 && k(h("Expected a kernelCAD taper between -90 and 90 degrees"));
      const j = m * Math.tan(ye * Math.PI / 180);
      if (g.circle) {
        const S = g.circle.r - j;
        S <= 0 && k(h("The kernelCAD taper closes the profile")), M = `move(${at([g.circle.cx, g.circle.cy, m / 2])}, frustum(${Se(g.circle.r)}, ${Se(S)}, ${Se(m)}))`;
      } else {
        if (g.expression || g.contours.length !== 1 || g.contours[0].length > 256)
          return b(`${v} taperDeg of a profile with holes`);
        const S = nh(g.contours[0], j);
        if (!S)
          return k(h("The kernelCAD taper closes the profile"));
        M = `loft([[${g.contours[0].map((V) => at([V[0], V[1], 0])).join(", ")}], [${S.map((V) => at([V[0], V[1], m])).join(", ")}]])`;
      }
    } else
      M = he === 0 ? `extrudeProfile(${Se(m)}, ${R(g)})` : `extrudeProfile(${Se(m)}, ${R(g)}, ${Se(he)}, ${Math.min(4096, Math.max(1, Math.ceil(Math.abs(he))))})`;
    const I = ie(Me ? `move(${at([0, 0, -m / 2])}, ${M})` : M);
    for (const { name: j, from: S, to: V } of g.labels) {
      const Y = (Q, oe) => [0, 1].map((ne) => Q(S[ne], V[ne]) + oe);
      x.push({ origin: I.source, name: j, edges: { within: { min: [...Y(Math.min, -1e-3), -1e-3], max: [...Y(Math.max, 1e-3), m + 1e-3] } } });
    }
    return Mt(I.source, se.faceLabels), I;
  }
  function Mt(g, m) {
    if (m !== void 0) {
      if (!A(m))
        return b("faceLabels");
      for (const [O, v] of Object.entries(m))
        x.push({ origin: g, name: O, face: Vt(v, "faceLabels") });
    }
  }
  function st(g, m) {
    if (Dn.test(g.source))
      return b(`${m} after a fillet, chamfer, shell or draft`);
    let O;
    try {
      O = Ht({ version: _r, language: "brickwright-cad-script", parameters: {}, source: is(g.source) }).shape;
    } catch {
      return b(`${m} of a part over the CAD Script limits`);
    }
    const v = Hs(O);
    return [...v.min, ...v.max].some((se) => se === void 0) ? b(`${m} of a cut or intersected solid whose bounds are not certain`) : { min: v.min, max: v.max };
  }
  const en = { top: [2, 1, 0, 1], bottom: [2, -1, 0, 1], front: [1, -1, 0, 2], back: [1, 1, 0, 2], left: [0, -1, 1, 2], right: [0, 1, 1, 2] }, tn = (g, m, O, v) => v ? !1 : n.features ? !0 : b(typeof O == "string" && O in en ? `shape.${m} on a solid other than a box or cylinder` : `${m} face ${typeof O == "string" ? O : "selector"}`);
  function Cn(g, m) {
    if (typeof m != "string" || !g.frame)
      return;
    const O = x.filter((j) => j.name === m && j.face && Lo(g.source, j.origin, c)), v = O.length === 1 ? O[0].face : void 0, se = v && "side" in v ? v.side : m, he = en[se];
    if (!he)
      return;
    const [ye, Me, M, I] = he;
    return { frame: g.frame, n: ye, sign: Me, ua: M, va: I };
  }
  const Jr = (g, m, O) => g === 2 ? m > 0 ? O : `axisRotate([1, 0, 0], 180, ${O})` : g === 1 ? `axisRotate([1, 0, 0], ${m > 0 ? -90 : 90}, ${O})` : m > 0 ? `axisRotate([1, 1, 1], 120, ${O})` : `axisRotate([0, 0, 1], 90, axisRotate([1, 0, 0], -90, ${O}))`, In = (g, m, O, v) => Array.from({ length: v }, (se, he) => [g + O * Math.cos(2 * Math.PI * he / v), m + O * Math.sin(2 * Math.PI * he / v)]), Il = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }, Xn = (g, m) => {
    if (typeof g == "string") {
      const v = /^([+-]?)([xyz])$/i.exec(g);
      return v ? Il[v[2].toUpperCase()].map((se) => v[1] === "-" ? -se : se) : b(`${m} ${g}`);
    }
    const O = X(g);
    return Math.hypot(...O) < 1e-12 && k(h("Transform axis must be nonzero")), O;
  }, mi = (g) => {
    const m = ["atX", "atY", "atZ"].map((O) => g[O] === void 0 ? void 0 : D(g[O]));
    return m.some((O) => O !== void 0) ? { at: m } : {};
  }, $r = (g, m) => g[m] === void 0 ? {} : { [m]: D(g[m]) }, Ol = { PLANE: "plane", CYLINDER: "cylinder", CYLINDRE: "cylinder", CONE: "cone", SPHERE: "sphere", TORUS: "torus" };
  function Vt(g, m) {
    if (g instanceof Ot)
      return g.target !== "face" && g.target !== "any" ? b(`${m} face by a query for ${g.target}s`) : { query: g.ast };
    if (typeof g == "string") {
      if (g in en)
        return { side: g };
      const ye = /^@kc\[([^/\]]+)\/(?:face|edge)\/([^/\]]+)\]$/.exec(g), Me = /^([A-Za-z][\w-]*)\.(.+)$/.exec(g);
      return ye ? { label: ye[2], ...ye[1] === "base" ? {} : { owner: ye[1] } } : Me ? { label: Me[2], owner: Me[1] } : /^[\w-]+$/.test(g) ? { label: g } : b(`${m} at the named face '${g}'`);
    }
    const O = A(g) ? ce(g, ["atX", "atY", "atZ", "containsPoint", "byNormal", "parallelTo", "parallel", "extreme", "minArea", "maxArea", "ofSurfaceType", "tolerance"], `${m} face`) : b(`${m} face`), v = O.parallelTo ?? O.parallel, se = { XY: [0, 0, 1], XZ: [0, 1, 0], YZ: [1, 0, 0] }, he = O.ofSurfaceType === void 0 ? void 0 : Ol[String(O.ofSurfaceType)] ?? b(`${m} face of type ${String(O.ofSurfaceType)}`);
    return {
      ...mi(O),
      ...O.containsPoint === void 0 ? {} : { contains: X(O.containsPoint) },
      ...O.byNormal === void 0 ? {} : { normal: Xn(O.byNormal, `${m} face normal`) },
      ...v === void 0 ? {} : { parallel: typeof v == "string" && se[v] || Xn(v, `${m} face`) },
      ...O.extreme === void 0 ? {} : { extreme: Xn(O.extreme, `${m} face`) },
      ...$r(O, "minArea"),
      ...$r(O, "maxArea"),
      ...$r(O, "tolerance"),
      ...he ? { surface: he } : {}
    };
  }
  const jl = { LINE: "line", CIRCLE: "circle", ELLIPSE: "ellipse" };
  function Ns(g, m, O) {
    if (g === void 0)
      return { all: !0 };
    if (g instanceof Ot)
      return g.target === "edge" ? { query: g.ast } : { faces: [Vt(g, m)] };
    if (g instanceof Ua)
      return O && g.shape.source === O.source ? g.edges : b(`${m} edges selected on another shape`);
    if (typeof g == "string")
      return { faces: [Vt(g, m)] };
    if (!A(g))
      return b(`${m} edges chosen by a query object or an earlier selection`);
    if ("face" in g)
      return ce(g, ["face"], `${m} edges`), { faces: (Array.isArray(g.face) ? g.face : [g.face]).map((I) => Vt(I, m)) };
    const v = ce(g, ["atX", "atY", "atZ", "near", "within", "parallel", "parallelTo", "perpendicular", "perpendicularTo", "convex", "concave", "ofCurveType", "tolerance", "angleTolerance", "ofFace"], `${m} edges`), se = v.parallel ?? v.parallelTo, he = v.perpendicular ?? v.perpendicularTo, ye = v.ofCurveType === void 0 ? void 0 : jl[String(v.ofCurveType)] ?? b(`${m} edges of type ${String(v.ofCurveType)}`);
    for (const I of ["convex", "concave"])
      if (v[I] !== void 0 && typeof v[I] != "boolean")
        return b(`${m} edges option ${I}`);
    const Me = v.convex !== void 0 ? v.convex : v.concave !== void 0 ? !v.concave : void 0;
    if (v.convex !== void 0 && v.concave !== void 0 && v.convex === v.concave)
      return b(`${m} edges both convex and concave`);
    let M;
    if (v.within !== void 0) {
      const I = ce(v.within, ["min", "max", "xMin", "xMax", "yMin", "yMax", "zMin", "zMax"], `${m} edges within`), j = (S, V) => I[S] !== void 0 ? X(I[S]) : ["x", "y", "z"].map((Y) => I[Y + V] === void 0 ? void 0 : D(I[Y + V]));
      M = { min: j("min", "Min"), max: j("max", "Max") };
    }
    return {
      ...mi(v),
      ...se === void 0 ? {} : { parallel: Xn(se, `${m} edges along`) },
      ...he === void 0 ? {} : { perpendicular: Xn(he, `${m} edges across`) },
      ...Me === void 0 ? {} : { convex: Me },
      ...ye ? { curve: ye } : {},
      ...$r(v, "tolerance"),
      ...$r(v, "angleTolerance"),
      ...M ? { within: M } : {},
      ...v.ofFace === void 0 ? {} : { ofFace: Vt(v.ofFace, m) }
    };
  }
  function Dl(g, m, O) {
    const v = `shape.${m}`, se = e.slice(0, o).split(`
`).length, he = (M) => {
      const I = D(M);
      return I >= 0.01 && I <= 1e4 || k(h("Fillet and chamfer sizes must be between 0.01 and 10000 mm")), I;
    };
    if (m === "draft") {
      const M = ce(O[1], ["face", "neutralPlane", "pullDir"], v), I = D(O[0]);
      if (Math.abs(I) >= 0.01 && Math.abs(I) <= 89 || k(h("The draft angle must be between 0.01 and 89 degrees, or negative to tilt the other way")), M.face === void 0)
        return b(`${v} without a face`);
      c.push({ operation: m, source: g.source, line: se, draft: { angle: I, faces: (Array.isArray(M.face) ? M.face : [M.face]).map((j) => Vt(j, v)), ...M.neutralPlane === void 0 ? {} : { neutral: Vt(M.neutralPlane, v) }, ...M.pullDir === void 0 ? {} : { pull: Xn(M.pullDir, `${v} pull direction`) } } });
    } else if (m === "shell") {
      const M = ce(O[1], ["face", "direction", "closed"], v);
      if (M.direction !== void 0 && M.direction !== "inward" && M.direction !== "outward")
        return b(`${v} direction ${String(M.direction)}`);
      if (M.face === void 0 != (M.closed === !0))
        return b(`${v} without an open face`);
      c.push({ operation: m, source: g.source, wall: he(O[0]), open: M.face === void 0 ? [] : (Array.isArray(M.face) ? M.face : [M.face]).map((I) => Vt(I, v)), ...M.direction === "outward" ? { outward: !0 } : {}, line: se });
    } else if (Array.isArray(O[0])) {
      const M = m === "fillet" ? "radius" : "distance";
      O[0].length || k(h("Expected a bounded kernelCAD array")), c.push({ operation: m, source: g.source, line: se, groups: O[0].map((I) => {
        const j = ce(I, ["edges", M], `${v} group`);
        return { size: he(j[M]), edges: Ns(j.edges, v, g) };
      }) });
    } else {
      if (A(O[0]) || m === "fillet" && O.length > 2)
        return b(`${v} with a radius that changes along the edge`);
      let M;
      if (O[2] !== void 0) {
        const I = ce(O[2], ["distance2", "angleDeg", "face"], v);
        if (I.distance2 === void 0 == (I.angleDeg === void 0))
          return b(`${v} without one second leg`);
        const j = I.face ?? (typeof O[1] == "string" ? O[1] : A(O[1]) && Object.keys(O[1]).length === 1 ? O[1].face : void 0);
        if (j === void 0 || Array.isArray(j))
          return b(`${v} with two legs and no face to measure on`);
        M = { ...I.distance2 !== void 0 ? { distance2: he(I.distance2) } : { angle: D(I.angleDeg) }, on: Vt(j, v) };
      }
      c.push({ operation: m, source: g.source, line: se, groups: [{ size: he(O[0]), edges: Ns(O[1], v, g) }], ...M ? { leg: M } : {} });
    }
    c.length > 64 && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit");
    const ye = c.at(-1).groups, Me = m !== "shell" && m !== "draft" && ye?.length === 1 && ("all" in ye[0].edges || Object.keys(ye[0].edges).every((M) => ["parallel", "convex", "tolerance", "angleTolerance"].includes(M)));
    return ie(Qs(c.length - 1), g.color, void 0, Me ? g.frame : void 0);
  }
  function pi(g, m) {
    return c.push({ operation: m.pad ? "pad" : "cut", source: g.source, line: e.slice(0, o).split(`
`).length, place: m }), c.length > 64 && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit"), ie(Qs(c.length - 1), g.color, void 0, m.pad ? void 0 : g.frame);
  }
  const On = (g) => g instanceof Ot ? g : b("query argument");
  function Ts(g, m, O) {
    const v = (ye) => typeof ye == "string" ? ye : b(`query ${g} argument`), se = (ye) => new Ot("any", ye), he = (ye) => ye === void 0 ? {} : { kind: Ta.find((Me) => Me === ye) ?? b("query kind") };
    if (O) {
      if (g === "asLenient")
        return new Ot(O.target, O.ast, !0);
      if (g === "toString")
        return hh(O);
      if (g === "toJSON")
        return H({ _kind: "kc.query", target: O.target, ast: O.ast, ...O.lenient ? { lenient: !0 } : {} });
      if (g === "nth")
        return new Ot(O.target, { op: "nthElement", query: O.ast, index: D(m[0]) }, O.lenient);
      const ye = On(m[0]).ast;
      return new Ot(O.target, g === "minus" ? { op: "subtraction", a: O.ast, b: ye } : { op: g === "and" ? "intersection" : "union", queries: [O.ast, ye] }, O.lenient);
    }
    if (Ta.some((ye) => ye === g))
      return dh(g, m.map(On));
    switch (g) {
      case "nothing":
        return se({ op: "nothing" });
      case "everything": {
        const ye = he(m[0]).kind;
        return ye ? new Ot(ye, { op: "everything", kind: ye }) : b("query kind");
      }
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return se({ op: g, id: v(m[0]), ...he(m[1]) });
      case "ownedByPart":
        return se({ op: g, query: On(m[0]).ast });
      case "ownerPart":
        return new Ot("part", { op: g, query: On(m[0]).ast });
      case "union":
      case "intersection": {
        const ye = m.map(On);
        return ye.length ? new Ot(ye[0].target, { op: g, queries: ye.map((Me) => Me.ast) }) : b(`query ${g} of nothing`);
      }
      case "subtraction": {
        const [ye, Me] = [On(m[0]), On(m[1])];
        return new Ot(ye.target, { op: g, a: ye.ast, b: Me.ast });
      }
      case "containsPoint":
        return se({ op: g, query: { op: "nothing" }, point: X(m[0]) });
      case "closestTo":
        return se({ op: g, query: { op: "nothing" }, point: X(m[0]), ...m[1] === void 0 ? {} : { k: D(m[1]) } });
      case "geometryType":
        return se({ op: g, query: { op: "nothing" }, geomType: v(m[0]) });
      case "withLabel":
        return se({ op: g, query: { op: "nothing" }, label: v(m[0]) });
      case "withFeatureName":
        return se({ op: g, query: { op: "nothing" }, name: v(m[0]) });
      case "nthElement": {
        const ye = On(m[0]);
        return new Ot(ye.target, { op: g, query: ye.ast, index: D(m[1]) });
      }
      case "fromString":
        return se({ op: g, ref: v(m[0]) });
      default:
        return b(`query ${g}`);
    }
  }
  const Kr = (g) => g instanceof Ot ? Kr(Ts("toJSON", [], g)) : Array.isArray(g) ? g.map(Kr) : A(g) ? Object.fromEntries(Object.entries(g).map(([m, O]) => [m, Kr(O)])) : g == null || ["number", "string", "boolean"].includes(typeof g) ? g : b("JSON.stringify of a shape"), gi = /* @__PURE__ */ new Map();
  function Nl(g) {
    const m = ce(g[1], ["thickness", "kFactor", "faceLabels"], "sheetMetal");
    if (!(g[0] instanceof ft))
      return b("sheetMetal of something other than a closed profile");
    const O = D(m.kFactor);
    O >= 0 && O <= 1 || k(h("The K-factor must be between 0 (inside) and 1 (outside)."));
    const v = $t(g[0], D(m.thickness), void 0, "sheetMetal");
    return gi.set(v.source, O), v;
  }
  function Tl(g, m) {
    const O = e.slice(0, o).split(`
`).length;
    if (!A(m[0]) || Object.keys(m[0]).length !== 1 || m[0].atX === void 0 && m[0].atY === void 0)
      return b("shape.bend at something other than { atX } or { atY }");
    const v = m[0].atX !== void 0 ? "x" : "y", se = D(m[0].atX ?? m[0].atY), he = D(m[1]), ye = D(m[2]);
    let Me = g.source, M = !0;
    for (let j = Dn.exec(Me); j; j = Dn.exec(Me)) {
      const S = c[Number(j[1])];
      S.bend && (M = !1), Me = S.source;
    }
    const I = [...gi].filter(([j]) => Me.includes(j));
    return I.length !== 1 ? b("shape.bend of something other than one sheetMetal() blank") : (c.push({ operation: "bend", source: g.source, line: O, bend: { axis: v, at: se, angle: he, radius: ye, kFactor: I[0][1], first: M } }), c.length > 64 && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit"), ie(Qs(c.length - 1), g.color));
  }
  function wt(g, m) {
    ++r > it.callDepth && k(h("kernelCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (g instanceof Cr) {
        const M = new Nn(g.scope);
        if (g.node.id && M.values.set(g.node.id.name, g), g.node.params.forEach((j, S) => {
          j.type === "RestElement" ? T(j.argument, m.slice(S), M) : T(j, m[S], M);
        }), g.node.body.type !== "BlockStatement")
          return G(g.node.body, M);
        const I = K(g.node.body.body, M);
        return I instanceof oo ? I.value : void 0;
      }
      if (!(g instanceof dt))
        return b("call target");
      const O = g.path, v = g.receiver;
      if (O.startsWith("Math.")) {
        const I = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, exp: Math.exp, log: Math.log, log2: Math.log2, log10: Math.log10, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh }[O.slice(5)];
        if (!I)
          return b(O);
        if ((O === "Math.min" || O === "Math.max") && m.some((j) => j instanceof Un)) {
          const j = m.filter((Q) => !(Q instanceof Un)).map(Z), S = m.filter((Q) => Q instanceof Un), V = O === "Math.min", Y = V ? Math.min(...j) : Math.max(...j);
          return j.length && S.every((Q) => V ? Q.lower >= Y : Q.upper <= Y) ? Y : new Un(V ? Math.min(Y, ...S.map((Q) => Q.lower)) : Math.max(Y, ...S.map((Q) => Q.lower)), V ? Math.min(Y, ...S.map((Q) => Q.upper)) : Math.max(Y, ...S.map((Q) => Q.upper)));
        }
        return I(...m.map(Z));
      }
      if (O.startsWith("q."))
        return Ts(O.slice(2), m);
      if (O.startsWith("Query."))
        return Ts(O.slice(6), m, v);
      switch (O) {
        case "JSON.stringify":
          return m.length !== 1 ? b("JSON.stringify options") : JSON.stringify(Kr(m[0]));
        case "JSON.parse": {
          if (m.length !== 1 || typeof m[0] != "string")
            return b("JSON.parse options");
          let M;
          try {
            M = JSON.parse(m[0]);
          } catch {
            return k(h("kernelCAD source threw an error"));
          }
          return H(M);
        }
        case "spring": {
          const M = ce(m[0], ["length", "coilRadius", "wireRadius", "turns", "axis", "endStyle", "pointsPerTurn"], "spring"), [I, j, S, V] = ["length", "coilRadius", "wireRadius", "turns"].map((Ue) => D(M[Ue])), Y = M.axis ?? "Z", Q = I / V;
          if (I > 0 && S > 0 && V > 0 && j > S || k(h("Expected a kernelCAD spring with positive sizes and a wire thinner than its coil")), M.endStyle !== void 0 && M.endStyle !== "open" || !["X", "Y", "Z"].includes(Y))
            return b("spring option endStyle or axis");
          const oe = Math.atan(Q / (2 * Math.PI * j));
          if (Q * Math.cos(oe) <= 2 * S)
            return b("spring whose coils touch");
          const ne = Math.ceil(V * 3 - 1e-9), me = V / ne, $e = Math.max(2, Math.ceil(me * 24 - 1e-9)), we = (Ue) => Math.sqrt(Ue / Math.sin(Ue)), Oe = we(2 * Math.PI * me / $e), Ne = S * we(Math.PI / 10);
          if (ne > 400)
            return b("spring with more than 133 turns");
          const Je = Array.from({ length: 20 }, (Ue, Ge) => {
            const Ee = 2 * Math.PI * Ge / 20, Ce = j + Ne * Math.cos(Ee), Be = -Ne * Math.sin(Ee) * Math.sin(oe), Pe = Ne * Math.sin(Ee) * Math.cos(oe);
            return [Math.hypot(Ce, Be) * Oe - j, Pe - Q * Math.atan2(Be, Ce) / (2 * Math.PI)];
          }), Te = ge(Je, { radius: j, pitch: Q, turns: me, start: 0 }, 10), Ye = Array.from({ length: ne }, (Ue, Ge) => Ge ? `move([0, 0, ${Ir(Ge * me * Q)}], axisRotate([0, 0, 1], ${Ir(Ge * me * 360)}, ${Te}))` : Te), et = Ye.length === 1 ? Te : `union(${Ye.join(", ")})`;
          return ie(Y === "Z" ? et : Y === "X" ? `axisRotate([0, 1, 0], 90, ${et})` : `axisRotate([1, 0, 0], -90, ${et})`);
        }
        case "selectEdges": {
          if (!n.features)
            return b("selectEdges");
          const M = le(m[0]);
          return new Ua(M, Ns(m[1], "selectEdges", M));
        }
        case "Array": {
          if (m.length !== 1 || typeof m[0] != "number")
            return te([...m]);
          const M = m[0];
          return (!Number.isInteger(M) || M < 0 || M > it.arrayItems) && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: M }, () => {
          });
        }
        case "Number":
          return Number(m[0]);
        case "String":
          return String(m[0]);
        case "Number.isFinite":
          return typeof m[0] == "number" && Number.isFinite(m[0]);
        case "Array.isArray":
          return Array.isArray(m[0]);
        case "Array.from": {
          const M = m[0];
          if (!A(M) || typeof M.length != "number")
            return b("Array.from source");
          const I = D(M.length);
          return (I < 0 || I > it.arrayItems) && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: I }, (j, S) => m[1] === void 0 ? void 0 : wt(m[1], [void 0, S]));
        }
        case "Object.entries":
          return A(m[0]) ? Object.entries(m[0]).map(([M, I]) => [M, I]) : b("Object.entries source");
        case "Object.keys":
          return A(m[0]) ? Object.keys(m[0]) : b("Object.keys source");
        case "Object.values":
          return A(m[0]) ? Object.values(m[0]) : b("Object.values source");
        case "meta":
          if (!A(m[0]))
            return b("meta arguments");
          l = m[0];
          return;
        case "presets":
          return;
        case "param": {
          const M = m[0];
          if (typeof M != "string")
            return b("param name");
          const I = Object.hasOwn(t, M) ? t[M] : m[1];
          if (!["number", "string", "boolean"].includes(typeof I))
            return b("param default");
          const j = A(m[2]) ? m[2] : void 0;
          return typeof I == "number" && j && (typeof j.min == "number" && I < j.min || typeof j.max == "number" && I > j.max) && k(h`kernelCAD parameter “${M}” is outside its declared range`), p[M] = I, I;
        }
        case "params": {
          if (!A(m[0]))
            return b("params declaration");
          const M = B();
          for (const [I, j] of Object.entries(m[0])) {
            const S = Object.hasOwn(t, I) ? t[I] : A(j) ? j.default : j;
            if (!["number", "string", "boolean"].includes(typeof S))
              return b("params default");
            p[I] = S, M[I] = S;
          }
          return M;
        }
        case "Promise.all":
          return m[0];
        case "Promise.resolve":
          return m[0];
        case "assembly":
          return new Ar(typeof m[0] == "string" ? m[0] : "model");
        case "box": {
          const [M, I, j] = m.slice(0, 3).map(D);
          (M === 0 || I === 0 || j === 0) && k(h("Expected nonzero kernelCAD box dimensions"));
          const S = m[4] === void 0 ? void 0 : ce(m[4], ["faceLabels"], "box").faceLabels, V = `box(${Se(Math.abs(M))}, ${Se(Math.abs(I))}, ${Se(Math.abs(j))})`, Y = [M, I, j], Q = m[3] === !0 ? { min: Y.map((ne) => -Math.abs(ne) / 2), max: Y.map((ne) => Math.abs(ne) / 2) } : { min: Y.map((ne) => Math.min(0, ne)), max: Y.map((ne) => Math.max(0, ne)) }, oe = ie(m[3] === !0 ? V : `move(${at([M / 2, I / 2, j / 2])}, ${V})`, void 0, void 0, Q);
          return d.push(ah(Q.min, Q.max, oe.source)), Mt(oe.source, S), oe;
        }
        case "cylinder": {
          const M = D(m[0]), I = D(m[1]);
          (M <= 0 || I <= 0) && k(h("Expected positive kernelCAD cylinder dimensions")), A(m[2]) && b("cylinder options in the segments argument");
          const j = m[3] === void 0 ? void 0 : ce(m[3], ["faceLabels"], "cylinder").faceLabels, S = ie(`move([0, 0, ${Se(M / 2)}], cylinder(${Se(I)}, ${Se(M)}))`, void 0, void 0, { min: [-I, -I, 0], max: [I, I, M] });
          return Mt(S.source, j), d.push({ origin: S.source, labels: [["top", M, 1], ["bottom", 0, -1]].map(([V, Y, Q]) => ({ owners: [], slot: `side:${V}`, patch: { kind: "plane", origin: [0, 0, Y], normal: [0, 0, Q] } })) }), S;
        }
        case "sphere": {
          const M = D(m[0]);
          return M <= 0 && k(h("Expected a positive kernelCAD sphere radius")), ie(`sphere(${Se(M)}, ${it.defaultSegments})`);
        }
        case "torus": {
          const M = D(m[0]), I = D(m[1]);
          return (M <= I || I <= 0) && k(h("Expected a kernelCAD torus with a positive tube inside its ring")), m[2] === void 0 ? ie(`torus(${Se(M)}, ${Se(I)})`) : ie(`revolve(${R(new ft([In(M, 0, I, ue(m[2]))]))}, 360)`);
        }
        case "extrudePolygon": {
          const M = W(m[0]).map((j) => X(j, 2)), I = D(m[1]);
          return $t(new ft([M]), I, m[2], "extrudePolygon");
        }
        case "extrudeRect": {
          const [M, I, j] = m.slice(0, 3).map(D);
          return $t(new ft([], void 0, `rectangle2d(${Se(M)}, ${Se(I)}, true)`), j, m[3], "extrudeRect");
        }
        case "extrudeCircle": {
          const [M, I] = m.slice(0, 2).map(D);
          return $t(new ft([], void 0, `circle2d(${Se(M)}, ${it.defaultSegments})`), I, m[2], "extrudeCircle");
        }
        case "sheetMetal":
          return Nl(m);
        case "path":
          return new so();
        case "union": {
          const M = m.flat().map(le);
          return M.length || k(h("Expected kernelCAD solid geometry")), M.length === 1 ? M[0] : wt(new dt("Shape.union", M[0]), M.slice(1));
        }
        case "dfmSpec":
        case "setCameraTarget":
        case "setCameraDistance":
        case "setRenderEnvironment":
        case "animationView":
          a.add(h`Ignored kernelCAD metadata ${O}()`);
          return;
        case "spurGear": {
          const M = ce(m[0], ["module", "teeth", "faceWidth", "bore", "backlash", "pressureAngle", "faceLabels"], "spurGear"), I = D(M.faceWidth), j = D(M.bore ?? 0), S = `spurGear2d(${Se(D(M.module))}, ${Se(D(M.teeth))}, ${Se(D(M.pressureAngle ?? 20))}, ${Se(D(M.backlash ?? 0.05 * D(M.module)))})`;
          return I > 0 || k(h("Expected a positive kernelCAD extrusion depth")), ie(`extrudeProfile(${Se(I)}, ${j > 0 ? `subtract2d(${S}, circle2d(${Se(j / 2)}, ${it.defaultSegments}))` : S})`);
        }
        case "sketch.text": {
          if (typeof m[0] != "string" || !m[0].trim())
            return b("sketch.text content");
          const M = ce(m[1], ["size", "align", "position", "rotation"], "sketch.text"), I = D(M.size), j = M.align === void 0 ? "left" : String(M.align), [S, V] = M.position === void 0 ? [0, 0] : X(M.position, 2);
          return (I <= 0 || !["left", "center", "right"].includes(j)) && k(h("Invalid kernelCAD text size or alignment")), a.add(h("Text is drawn in CrispCAD’s own sans font; letter shapes and widths can differ from kernelCAD’s")), new ft([], void 0, `move2d(${Se(S)}, ${Se(V)}, rotate2d(${Se(D(M.rotation ?? 0))}, text2d(${JSON.stringify(m[0])}, ${Se(I)}, "sans", "${j}", "baseline", 1, 8)))`);
        }
        case "rib": {
          const M = le(m[0]), I = W(m[1]).map((Y) => X(Y, 2)), j = ce(m[2], ["thickness", "height", "startZ"], "rib"), S = D(j.startZ ?? 0);
          (I.length < 2 || !(D(j.thickness) > 0 && D(j.height) > 0)) && k(h("Invalid kernelCAD rib"));
          const V = rh(I, D(j.thickness));
          return V ? wt(new dt("Shape.union", M), [ie(`move(${at([0, 0, S])}, extrudeProfile(${Se(D(j.height))}, ${R(new ft([V]))}))`)]) : b("rib with a bend too sharp to mitre");
        }
        // helix(): the rail points as the source builds them, remembered as a helix for sweep(rail, {spine:'helix'}).
        case "helix": {
          const M = ce(m[0], ["radius", "pitch", "turns", "axis", "pointsPerTurn", "startAngle"], "helix"), I = D(M.radius), j = D(M.pitch), S = D(M.turns), V = M.pointsPerTurn === void 0 ? 32 : D(M.pointsPerTurn), Y = M.startAngle === void 0 ? 0 : D(M.startAngle), Q = M.axis === void 0 ? "Z" : String(M.axis);
          if (I > 0 && j > 0 && S > 0 && V >= 1 || k(h("Expected a kernelCAD helix with positive radius, pitch and turns")), Q !== "Z")
            return b("helix axis other than Z");
          const oe = Math.round(S * V) + 1;
          if (oe > 4096)
            return b("helix with more than 4,096 rail points");
          const ne = Array.from({ length: oe }, (me, $e) => {
            const we = 2 * Math.PI * $e / V + Y;
            return [I * Math.cos(we), I * Math.sin(we), j * $e / V];
          });
          return fe.set(ne, { radius: I, pitch: j, turns: S, start: Y }), ne;
        }
        case "extrudeRoundedRect": {
          const [M, I, j, S] = m.slice(0, 4).map(D), V = ce(m[4], ["axis", "twistAngle", "faceLabels"], "extrudeRoundedRect"), Y = V.axis === void 0 ? "z" : V.axis;
          if (V.twistAngle !== void 0 && D(V.twistAngle) !== 0 && b("extrudeRoundedRect twistAngle"), Y !== "x" && Y !== "y" && Y !== "z")
            return b(`extrudeRoundedRect axis ${String(Y)}`);
          (M <= 0 || I <= 0 || S <= 0 || j < 0) && k(h("Invalid kernelCAD rounded rectangle"));
          const Q = Math.min(j, Math.min(M, I) / 2 * 0.9999), oe = Q === 0 ? `extrudeProfile(${Se(S)}, rectangle2d(${Se(M)}, ${Se(I)}, true))` : `extrudeProfile(${Se(S)}, offset2d(${Se(Q)}, 1, ${it.defaultSegments}, rectangle2d(${Se(M - 2 * Q)}, ${Se(I - 2 * Q)}, true)))`;
          return ie(Y === "z" ? oe : Y === "x" ? `axisRotate([1, 1, 1], 120, ${oe})` : `axisRotate([1, 0, 0], -90, ${oe})`);
        }
        // Mask prisms: a polygon extruded by the span between two bounds, then turned onto its view.
        case "prismSide":
        case "prismSideY":
        case "prismFront":
        case "prismPlan": {
          const M = W(m[0]).map((Q) => X(Q, 2));
          M.length < 3 && k(h("kernelCAD path needs at least three points"));
          const I = O === "prismSide" ? m[1] === void 0 ? 1200 : D(m[1]) : 0, [j, S] = O === "prismSide" ? [-I, I] : [D(m[1]), D(m[2])];
          S - j > 0 || k(h("Expected a positive kernelCAD extrusion depth"));
          const V = ie(`extrudeProfile(${Se(S - j)}, ${R(new ft([M]))})`);
          if (O === "prismPlan")
            return ie(`move(${at([0, 0, j])}, ${V.source})`);
          const Y = pe(V, [1, 0, 0], 90);
          return ie(O === "prismFront" ? `move(${at([j, 0, 0])}, ${pe(Y, [0, 0, 1], 90).source})` : `move(${at([0, S, 0])}, ${Y.source})`);
        }
        case "filletPolygon": {
          const M = W(m[0]).map((V) => X(V, 2)), I = D(m[1]), j = ce(m[2], ["segments"], "filletPolygon"), S = j.segments === void 0 ? 8 : Math.max(1, Math.min(64, Math.round(D(j.segments))));
          return I < 0 && k(h("Invalid kernelCAD fillet radius")), de(M, I, S);
        }
      }
      if (v instanceof so) {
        const M = v.contours, I = () => {
          const j = M.at(-1);
          return j?.length || k(h("kernelCAD path needs moveTo first")), v.starts.at(-1).push(j.length - 1), j;
        };
        switch (O) {
          case "PathBuilder.moveTo":
            return M.push([[D(m[0]), D(m[1])]]), v.starts.push([]), v.tangent = void 0, v;
          case "PathBuilder.lineTo": {
            const j = I(), S = j.at(-1), V = [D(m[0]), D(m[1])];
            return Math.hypot(V[0] - S[0], V[1] - S[1]) > 1e-12 && (v.tangent = [V[0] - S[0], V[1] - S[1]]), j.push(V), v;
          }
          case "PathBuilder.threePointsArc": {
            const j = I(), S = j.at(-1), V = [D(m[0]), D(m[1])], Y = [D(m[2]), D(m[3])];
            j.push(...ve(S, V, Y));
            const Q = [V[0] - S[0], V[1] - S[1]], oe = [Y[0] - S[0], Y[1] - S[1]], ne = [V[0] - Y[0], V[1] - Y[1]], me = Math.atan2(oe[0] * ne[1] - oe[1] * ne[0], oe[0] * ne[0] + oe[1] * ne[1]), $e = Math.cos(me), we = Math.sin(me);
            return v.tangent = [Q[0] * $e - Q[1] * we, Q[0] * we + Q[1] * $e], v;
          }
          case "PathBuilder.spline":
          case "PathBuilder.nurbsSegment":
          case "PathBuilder.smoothSpline": {
            const j = I(), S = j.at(-1), V = O.slice(12), Y = (ne) => ne === void 0 ? void 0 : X(ne, 2);
            let Q, oe;
            if (V === "smoothSpline") {
              const ne = ce(m[2], ["startTangent", "endTangent"], V), me = [D(m[0]), D(m[1])], $e = Math.hypot(me[0] - S[0], me[1] - S[1]) / 4, we = (Je) => {
                const Te = Math.hypot(Je[0], Je[1]);
                return Te > 1e-9 ? Je.map((Ye) => Ye / Te) : k(h("Transform axis must be nonzero"));
              }, Oe = we(Y(ne.startTangent) ?? v.tangent ?? [1, 0]), Ne = we(Y(ne.endTangent) ?? [1, 0]);
              $e < 1e-9 && k(h("A kernelCAD arc needs two different end points")), Q = kh(S, [S[0] + Oe[0] * $e, S[1] + Oe[1] * $e], [me[0] - Ne[0] * $e, me[1] - Ne[1] * $e], me), oe = Ne;
            } else {
              const ne = W(m[0]).map((we) => X(we, 2)), me = ce(m[1], V === "spline" ? ["startTangent", "endTangent", "tension"] : ["degree", "weights", "knots"], `path.${V}`);
              (!ne.length || Math.hypot(ne[0][0] - S[0], ne[0][1] - S[1]) > 1e-6) && k(h("A kernelCAD spline must start where the path is")), ne.length > 512 && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit");
              const $e = (we) => we === void 0 ? void 0 : W(we).map(D);
              Q = V === "spline" ? Mh(ne, Y(me.startTangent), Y(me.endTangent)) : $h(ne, me.degree === void 0 ? 3 : D(me.degree), $e(me.weights), $e(me.knots));
            }
            return Q ? (j.push(...vh(Q)), v.tangent = oe, v) : b(`path.${V} with these points`);
          }
          case "PathBuilder.sagittaArc":
          case "PathBuilder.bulgeArc":
          case "PathBuilder.radiusArc":
          case "PathBuilder.tangentArc":
          case "PathBuilder.bezierTo":
          case "PathBuilder.quadraticTo":
          case "PathBuilder.ellipseArc": {
            const j = I(), S = j.at(-1), V = O.slice(12);
            let Y;
            if (V === "bezierTo" || V === "quadraticTo")
              Y = Hd([S, ...m.slice(0, V === "bezierTo" ? 3 : 2).map((Q) => X(Q, 2))]);
            else {
              const Q = [D(m[0]), D(m[1])];
              if (Math.hypot(Q[0] - S[0], Q[1] - S[1]) < 1e-9 && k(h("A kernelCAD arc needs two different end points")), V === "tangentArc")
                v.tangent || k(h("kernelCAD tangentArc needs a segment before it")), Y = Xd(S, Q, v.tangent);
              else if (V === "ellipseArc") {
                const oe = ce(m[4], ["rotationDeg", "largeArc", "clockwise"], "ellipseArc"), ne = D(m[2]), me = D(m[3]);
                (ne <= 0 || me <= 0) && k(h("Expected positive kernelCAD ellipse radii")), Y = Qd(S, Q, ne, me, D(oe.rotationDeg ?? 0), oe.largeArc === !0, oe.clockwise === !0);
              } else
                Y = V === "sagittaArc" ? si(S, Q, D(m[2])) : V === "bulgeArc" ? Gd(S, Q, D(m[2])) : Wd(S, Q, D(m[2]));
              if (!Y)
                return k(h("The radius of a kernelCAD radiusArc is smaller than half its chord"));
            }
            return j.push(...Y.points), v.tangent = Y.tangent, v;
          }
          case "PathBuilder.ellipse": {
            const [j, S, V, Y] = m.slice(0, 4).map(D), Q = ce(m[4], ["rotationDeg"], "ellipse");
            return (V <= 0 || Y <= 0) && k(h("Expected positive kernelCAD ellipse radii")), new ft([Zd(j, S, V, Y, D(Q.rotationDeg ?? 0), it.defaultSegments)]);
          }
          case "PathBuilder.slot": {
            const j = ce(m[2], ["width", "centerDistance", "length", "angleDeg"], "slot"), S = D(j.width);
            j.length === void 0 == (j.centerDistance === void 0) && k(h("A kernelCAD slot takes either centerDistance or length"));
            const V = j.length === void 0 ? D(j.centerDistance) : D(j.length) - S;
            return S > 0 && V > 0 || k(h("Expected a kernelCAD slot longer than it is wide")), new ft([eh(D(m[0]), D(m[1]), S, V, D(j.angleDeg ?? 0))]);
          }
          case "PathBuilder.label": {
            const j = M.at(-1), S = v.starts.at(-1)?.at(-1), V = S === void 0 ? void 0 : j?.[S], Y = j?.at(-1);
            return typeof m[0] == "string" && V && Y && v.labels.push({ name: m[0], from: [...V], to: [...Y] }), v;
          }
          case "PathBuilder.close": {
            const j = M.map((S, V) => {
              const Y = S.slice(), Q = v.starts[V].slice();
              return Y.length > 1 && Math.hypot(Y[0][0] - Y.at(-1)[0], Y[0][1] - Y.at(-1)[1]) < 1e-9 ? Y.pop() : Q.push(Y.length - 1), Y.length < 3 && k(h("kernelCAD path needs at least three points")), Q.length < Y.length && U.set(Y, Q), Y;
            });
            return j.length || k(h("kernelCAD path needs moveTo first")), new ft(j, void 0, void 0, [...v.labels]);
          }
          case "PathBuilder.circle": {
            const [j, S, V] = m.slice(0, 3).map(D);
            return V <= 0 && k(h("Expected a positive kernelCAD circle radius")), new ft([In(j, S, V, ue(m[3]))], m[3] === void 0 ? { cx: j, cy: S, r: V } : void 0);
          }
        }
        return b(O.replace("PathBuilder.", "path."));
      }
      if (v instanceof ft) {
        switch (O) {
          // A sweep along an exact helix is a screw motion of the section (the source places it, then turns it
          // about Z while it rises pitch per turn). A transverse section (in XY, origin on the axis) is a twisted
          // extrusion; an axial one (x radial from the helix start point, y along the axis) is written as the
          // swept polyhedron, in pieces within the polyhedron limits.
          case "Sketch.sweep": {
            const M = ce(m[1], ["spine", "section", "bendRadius", "transitionMode", "frenet", "faceLabels"], "sweep"), I = Array.isArray(m[0]) ? fe.get(m[0]) : void 0;
            if (M.spine !== "helix" || !I)
              return Ve(v, m[0], M);
            const j = M.section === void 0 ? "axial" : String(M.section), S = I.pitch * I.turns, V = I.start * 180 / Math.PI;
            if (j === "transverse")
              return ie(`axisRotate([0, 0, 1], ${Se(V)}, extrudeProfile(${Se(S)}, ${R(v)}, ${Se(360 * I.turns)}, ${Math.min(4096, Math.max(1, Math.ceil(I.turns * 360)))}))`);
            j !== "axial" && k(h("Expected a kernelCAD sweep section of axial or transverse"));
            const Y = v.ring ? [In(0, 0, v.ring.outer, 10), In(0, 0, v.ring.inner, 10)] : v.circle ? [In(v.circle.cx, v.circle.cy, v.circle.r, 12)] : v.expression ? [] : v.contours;
            return !Y.length || Y.some((Q) => Q.length < 3 || Q.length > 64) ? b("axial helix sweep of a profile with over 64 points or boolean expression") : ie(xe(Y, I));
          }
          case "Sketch.extrude":
            return $t(v, D(m[0]), m[1], "extrude");
          case "Sketch.translate": {
            const M = D(m[0]), I = D(m[1]);
            return We(v, (j) => [j[0] + M, j[1] + I], (j) => `move2d(${Se(M)}, ${Se(I)}, ${j})`, (j) => ({ ...j, cx: j.cx + M, cy: j.cy + I }));
          }
          case "Sketch.rotate": {
            const M = D(m[0]), [I, j] = m[1] === void 0 ? [0, 0] : X(m[1], 2), S = Math.cos(M * Math.PI / 180), V = Math.sin(M * Math.PI / 180), Y = (Q, oe) => [I + (Q - I) * S - (oe - j) * V, j + (Q - I) * V + (oe - j) * S];
            return We(v, (Q) => Y(Q[0], Q[1]), (Q) => `move2d(${Se(I)}, ${Se(j)}, rotate2d(${Se(M)}, move2d(${Se(-I)}, ${Se(-j)}, ${Q})))`, (Q) => {
              const [oe, ne] = Y(Q.cx, Q.cy);
              return { ...Q, cx: oe, cy: ne };
            });
          }
          case "Sketch.scale": {
            const M = D(m[0]), [I, j] = m[1] === void 0 ? [0, 0] : X(m[1], 2);
            return M <= 0 && k(h("Expected a positive kernelCAD scale")), We(v, (S) => [I + (S[0] - I) * M, j + (S[1] - j) * M], (S) => `move2d(${Se(I * (1 - M))}, ${Se(j * (1 - M))}, scale2d(${Se(M)}, ${Se(M)}, ${S}))`, (S) => ({ cx: I + (S.cx - I) * M, cy: j + (S.cy - j) * M, r: S.r * M }));
          }
          case "Sketch.reflect": {
            const M = typeof m[0] == "string" ? { axis: m[0], offset: 0 } : A(m[0]) ? m[0] : B(), I = M.axis, j = D(M.offset ?? 0);
            if (I !== "x" && I !== "y")
              return b("sketch.reflect axis");
            const S = I === "y";
            return We(v, (V) => S ? [2 * j - V[0], V[1]] : [V[0], 2 * j - V[1]], (V) => `move2d(${S ? Se(2 * j) : 0}, ${S ? 0 : Se(2 * j)}, scale2d(${S ? -1 : 1}, ${S ? 1 : -1}, ${V}))`, (V) => S ? { ...V, cx: 2 * j - V.cx } : { ...V, cy: 2 * j - V.cy });
          }
          case "Sketch.offset": {
            const M = D(m[0]), I = ce(m[1], ["corners"], "offset"), j = I.corners === void 0 ? "round" : I.corners;
            if (j !== "round" && j !== "sharp")
              return b("offset corners");
            if (M === 0)
              return v;
            if (v.circle) {
              v.circle.r + M <= 0 && k(h("The kernelCAD offset leaves nothing of the profile"));
              const S = { ...v.circle, r: v.circle.r + M };
              return new ft([In(S.cx, S.cy, S.r, it.defaultSegments)], S);
            }
            return new ft([], void 0, `offset2d(${Se(M)}, ${j === "round" ? 1 : 0}, ${it.defaultSegments}, ${R(v)})`);
          }
          case "Sketch.union":
          case "Sketch.subtract":
          case "Sketch.intersect": {
            const M = m.flat();
            if (!M.length || !M.every((Y) => Y instanceof ft))
              return b(`${O.slice(7)} of something other than sketches`);
            const I = (Y) => Y.circle && Math.hypot(Y.circle.cx, Y.circle.cy) < 1e-9 ? Y.circle.r : 0, [j, S] = [v, M[0]].map(I), V = O === "Sketch.subtract" && M.length === 1 && S > 0 && j > S ? { outer: j, inner: S } : void 0;
            return new ft([], void 0, `${O.slice(7)}2d(${[v, ...M].map(R).join(", ")})`, [], V);
          }
          case "Sketch.revolve": {
            const M = ce(m[0], ["angleDeg", "symmetric", "axis", "faceLabels"], "revolve"), I = M.angleDeg === void 0 ? 360 : D(M.angleDeg), j = `revolve(${R(v)}, ${Se(I)}, ${it.defaultSegments})`;
            if (M.axis !== void 0) {
              const S = ce(M.axis, ["through", "direction"], "revolve axis"), [V, Y] = X(S.through ?? [0, 0], 2), Q = X(S.direction, 2), oe = Math.hypot(Q[0], Q[1]);
              if (I !== 360 || oe < 1e-12)
                return b("part turn about a given axis");
              const [ne, me] = [Q[0] / oe, Q[1] / oe];
              if (v.expression || !v.contours.length)
                return b("revolve of a combined profile about a given axis");
              const $e = v.contours.flat().map(([Oe, Ne]) => (Oe - V) * me - (Ne - Y) * ne), we = Math.min(...$e) < -1e-9 ? -1 : 1;
              return we < 0 && Math.max(...$e) > 1e-9 ? b("revolve of a profile that crosses its axis") : ie(`affine([${[we * me, 0, ne, V, -we * ne, 0, me, Y, 0, -we, 0, 0].map(Se).join(", ")}], revolve(affine2d(${[we * me, -we * ne, -we * (V * me - Y * ne), ne, me, -(V * ne + Y * me)].map(Se).join(", ")}, ${R(v)}), 360, ${it.defaultSegments}))`);
            }
            return ie(M.symmetric === !0 && I !== 360 ? `axisRotate([0, 0, 1], ${Se(-I / 2)}, ${j})` : j);
          }
          case "Sketch.loft": {
            const M = Array.isArray(m[0]) ? m[0] : [m[0]], I = ce(m[1], ["spacing", "planes", "ruled", "startPoint", "endPoint", "twistCenter"], "loft"), j = I.spacing === void 0 ? 10 : D(I.spacing), S = [v, ...M];
            if (S.length === 2 && I.planes === void 0 && I.startPoint === void 0 && I.endPoint === void 0 && S.every((Ee) => Ee instanceof ft && Ee.ring)) {
              const [Ee, Ce] = S.map((Pe) => Pe.ring), Be = (Pe, Xe) => `frustum(${Se(Pe)}, ${Se(Xe)}, ${Se(j)})`;
              return ie(`move([0, 0, ${Se(j / 2)}], subtract(${Be(Ee.outer, Ce.outer)}, ${Be(Ee.inner, Ce.inner)}))`);
            }
            if (!S.every((Ee) => Ee instanceof ft && Ee.contours.length === 1))
              return b("loft sections");
            let V = S.map(() => 0);
            const Y = I.twistCenter === void 0 ? [0, 0] : X(I.twistCenter, 2), Q = ([Ee, Ce], Be) => {
              if (!Be)
                return [Ee, Ce];
              const Pe = Be * Math.PI / 180, Xe = Math.cos(Pe), lt = Math.sin(Pe), Yt = Ee - Y[0], yn = Ce - Y[1];
              return [Y[0] + Yt * Xe - yn * lt, Y[1] + Yt * lt + yn * Xe];
            };
            let oe = "XY", ne = S.map((Ee, Ce) => [0, 0, Ce * j]);
            if (I.planes !== void 0) {
              const Ee = W(I.planes).map((Ce) => !A(Ce) || !["XY", "YZ", "XZ"].includes(Ce.plane) || Object.keys(Ce).some((Be) => !["plane", "origin", "rotationDeg"].includes(Be)) ? b("loft plane options") : { plane: Ce.plane, origin: Ce.origin === void 0 ? [0, 0, 0] : X(Ce.origin), turn: Ce.rotationDeg === void 0 ? 0 : D(Ce.rotationDeg) });
              if (Ee.length === S.length ? V = Ee.map((Ce) => Ce.turn) : Ee.length === S.length - 1 && (V = [0, ...Ee.map((Ce) => Ce.turn)]), new Set(Ee.map((Ce) => Ce.plane)).size > 1)
                return b("loft through planes of different orientations");
              if (oe = Ee[0]?.plane ?? "XY", Ee.length === S.length)
                ne = Ee.map((Ce) => Ce.origin);
              else if (Ee.length === S.length - 1)
                ne = [[0, 0, 0], ...Ee.map((Ce) => Ce.origin)];
              else
                return b("loft plane count");
            }
            const me = (Ee, Ce, [Be, Pe, Xe]) => oe === "XY" ? [Ee + Be, Ce + Pe, Xe] : oe === "YZ" ? [Ee + Pe, Ce + Xe, Be] : [Ee + Be, Ce + Xe, -Pe], $e = (Ee) => oe === "XY" ? Ee : oe === "YZ" ? `axisRotate([1, 1, 1], 120, ${Ee})` : `axisRotate([1, 0, 0], 90, ${Ee})`;
            let we = S.map((Ee, Ce) => Ee.contours[0].map((Be) => {
              const [Pe, Xe] = Q(Be, V[Ce]);
              return me(Pe, Xe, ne[Ce]);
            }));
            const Oe = S.map((Ee) => U.get(Ee.contours[0]));
            let Ne = !1;
            const Je = S.map((Ee) => !!Ee.circle);
            if (Oe.some(Boolean) || Je.some(Boolean) && !Je.every(Boolean)) {
              const Ee = we.map((Ce, Be) => Je[Be] ? [0] : Oe[Be] ?? Ce.map((Pe, Xe) => Xe));
              if (Ee.every((Ce) => Ce.length === Ee[0].length))
                Ee[0].length > 1 && (we = Ae(we, Ee), Ne = !0);
              else {
                const Ce = De(we, Ee);
                Ce && (we = Ae(Ce.rings, Ce.starts, Ce.at, we.map((Be) => Be.length)), Ne = !0);
              }
            }
            const Te = I.ruled !== !0 && S.length > 2, Ye = we.map((Ee) => Ee[0][2]), et = Ye.every((Ee, Ce) => Ce === 0 || Ee > Ye[Ce - 1]) || Ye.every((Ee, Ce) => Ce === 0 || Ee < Ye[Ce - 1]);
            if (I.startPoint !== void 0 || I.endPoint !== void 0 || !et) {
              if (Te)
                return b("smooth loft with point ends or sections out of order");
              const Ee = [I.startPoint, I.endPoint].map((Ce) => {
                if (Ce === void 0)
                  return;
                const [Be, Pe, Xe] = X(Ce);
                return oe === "XY" ? [Be, Pe, Xe] : oe === "YZ" ? [Pe, Xe, Be] : [Be, Xe, -Pe];
              });
              return ie($e(_e(we, Ee[0], Ee[1])));
            }
            if (Ne)
              return ie($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ee) => `[${Ee.map((Ce) => at(Ce)).join(", ")}]`).join(", ")}])`));
            if (new Set(we.map((Ee) => Ee.length)).size !== 1) {
              const Ee = Fa(we);
              return Ee ? (we = Ee.map((Ce) => Ce.map((Be) => [...Be])), ie($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ce) => `[${Ce.map((Be) => at(Be)).join(", ")}]`).join(", ")}])`))) : b("loft sections with different point counts that the polar rule cannot match");
            }
            const Ue = we.map((Ee) => Ee.map((Ce) => Ce.map((Be) => Number(Se(Be))))), Ge = JSON.stringify(da(we)) !== JSON.stringify(da(Ue));
            return ie($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ee) => `[${Ee.map((Ce) => Ge ? `[${Ce.map(Ir).join(", ")}]` : at(Ce)).join(", ")}]`).join(", ")}], {pairing: "closest"})`));
          }
        }
        return b(O.replace("Sketch.", "sketch."));
      }
      if (v instanceof xn) {
        switch (O) {
          case "Shape.translate": {
            const M = Array.isArray(m[0]) ? X(m[0]) : [0, 1, 2].map((I) => D(m[I] ?? 0));
            return ie(`move(${at(M)}, ${v.source})`, v.color, void 0, v.frame && { min: v.frame.min.map((I, j) => I + M[j]), max: v.frame.max.map((I, j) => I + M[j]) });
          }
          case "Shape.rotate":
            return pe(v, X(m[0]), ae(m[1]), m[2]);
          case "Shape.rotateX":
            return pe(v, [1, 0, 0], ae(m[0]), m[1]);
          case "Shape.rotateY":
            return pe(v, [0, 1, 0], ae(m[0]), m[1]);
          case "Shape.rotateZ":
            return pe(v, [0, 0, 1], ae(m[0]), m[1]);
          case "Shape.alongAxis": {
            const M = X(m[0]), I = Math.hypot(...M);
            I < 1e-12 && k(h("Transform axis must be nonzero"));
            const [j, S, V] = M.map((Y) => Y / I);
            return V > 1 - 1e-12 ? v : V < -1 + 1e-12 ? pe(v, [1, 0, 0], 180) : pe(v, [-S, j, 0], Math.acos(V) * 180 / Math.PI);
          }
          case "Shape.scale": {
            const M = Array.isArray(m[0]) ? X(m[0]) : m.length >= 3 ? m.slice(0, 3).map(D) : Array(3).fill(D(m[0]));
            return M.every((I) => I === 1) ? v : ie(`scale(${at(M)}, ${v.source})`, v.color);
          }
          case "Shape.color":
            return typeof m[0] != "string" ? b("color value") : ie(v.source, m[0], v.op, v.frame);
          case "Shape.union":
          case "Shape.subtract":
          case "Shape.intersect": {
            const M = m.flat().map(le);
            if (!M.length)
              return v;
            const I = O.slice(6);
            if (I === "intersect")
              return ie(`intersect(${[v, ...M].map((Y) => Y.source).join(", ")})`, v.color);
            const j = v.op?.kind === I ? v.op.items : [v.source], S = M.flatMap((Y) => I === "union" && Y.op?.kind === "union" ? Y.op.items : [Y.source]), V = [...j, ...S];
            return ie(`${I}(${V.join(", ")})`, v.color, { kind: I, items: V });
          }
          case "Shape.hole":
          case "Shape.holes":
          case "Shape.threadedHole": {
            const M = O.slice(6), I = Cn(v, m[0]), j = ["diameter", "depth", "name", "counterbore", "countersink", "drillPoint", "thread", "upToFace", "enabled"], S = ce(m[1], O === "Shape.hole" ? ["u", "v", "at", ...j] : O === "Shape.holes" ? ["positions", ...j] : ["u", "v", "spec", "depth", "name", "modeled"], M), V = M === "holes" ? "holes" : "hole", Y = [`${V}${++E[V]}`, ...typeof S.name == "string" ? [S.name] : []];
            if (S.enabled === !1)
              return v;
            if (S.enabled !== void 0 && S.enabled !== !0)
              return b(`${M} option enabled`);
            const Q = O === "Shape.holes" ? W(S.positions).map((Pe) => A(Pe) ? [D(Pe.u ?? 0), D(Pe.v ?? 0)] : b("holes position")) : [[D(S.u ?? 0), D(S.v ?? 0)]];
            let oe;
            if (O === "Shape.threadedHole" || S.thread !== void 0 && S.thread !== !1) {
              const Pe = O === "Shape.threadedHole" ? /^M(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?$/.exec(String(S.spec)) : null, Xe = A(S.thread) ? S.thread : B();
              if (O === "Shape.threadedHole" && !Pe)
                return b(`thread ${String(S.spec)}`);
              if (S.modeled === !0 || Xe.modeled === !0)
                return b("modelled thread in a hole");
              oe = Pe ? Number(Pe[1]) : D(S.diameter);
              const lt = Lf[`M${oe}`]?.pitch, Yt = Pe?.[2] ? Number(Pe[2]) : Xe.pitch === void 0 ? lt : D(Xe.pitch);
              if (!Yt)
                return b(`thread pitch of M${oe}`);
              oe -= 1.0825 * Yt, a.add(h("Tapped holes are drilled to the thread’s minor diameter; the thread itself is not modelled"));
            } else
              oe = D(S.diameter);
            oe > 0 || k(h("Expected a positive kernelCAD hole diameter"));
            const ne = S.upToFace === void 0 && (S.depth === void 0 || S.depth === "through"), me = ne || S.upToFace !== void 0 ? void 0 : D(S.depth);
            me !== void 0 && !(me > 0) && k(h("Expected a positive kernelCAD hole depth"));
            const $e = { diameter: oe };
            if (S.counterbore !== void 0) {
              const Pe = ce(S.counterbore, ["diameter", "depth"], "counterbore"), Xe = D(Pe.diameter), lt = D(Pe.depth);
              Xe > oe && lt > 0 || k(h("A kernelCAD counterbore must be wider than its hole")), $e.counterbore = { diameter: Xe, depth: lt };
            }
            if (S.countersink !== void 0) {
              const Pe = ce(S.countersink, ["diameter", "angleDeg"], "countersink"), Xe = D(Pe.diameter), lt = Math.tan(D(Pe.angleDeg ?? 90) * Math.PI / 360);
              Xe > oe && lt > 0 || k(h("A kernelCAD countersink must be wider than its hole")), $e.countersink = { diameter: Xe, slope: lt };
            }
            if (S.drillPoint !== void 0 && S.drillPoint !== !1) {
              me === void 0 && k(h("A kernelCAD drill point needs a numeric depth"));
              const Pe = S.drillPoint === !0 ? B() : ce(S.drillPoint, ["angleDeg"], "drillPoint");
              $e.tip = oe / 2 / Math.tan(D(Pe.angleDeg ?? 118) * Math.PI / 360);
            }
            if (tn(v, M, m[0], !!I && S.at === void 0 && S.upToFace === void 0)) {
              const Pe = S.at === void 0 ? void 0 : A(S.at) ? (() => {
                const Xe = ce(S.at, ["angleDeg", "z"], "hole at");
                return { angle: D(Xe.angleDeg), z: D(Xe.z) };
              })() : X(S.at);
              return pi(v, { face: Vt(m[0], M), owners: Y, hole: $e, ...Pe ? { at: Pe } : { positions: Q }, ...me !== void 0 ? { depth: me } : {}, ...S.upToFace === void 0 ? {} : { upTo: Vt(S.upToFace, M) } });
            }
            const { frame: we, n: Oe, sign: Ne, ua: Je, va: Te } = I, Ye = we.max[Oe] - we.min[Oe], et = me ?? Ye, Ue = Math.min(et, Ye), Ge = ch($e, Ue, 1, et >= Ye ? 1 : 0), Ee = [0, 0, 0];
            Ee[Oe] = -Ne;
            const Ce = Q.flatMap(([Pe, Xe]) => {
              const lt = [0, 0, 0];
              lt[Je] = (we.min[Je] + we.max[Je]) / 2 + Pe, lt[Te] = (we.min[Te] + we.max[Te]) / 2 + Xe, lt[Oe] = Ne > 0 ? we.max[Oe] : we.min[Oe], (lt[Je] < we.min[Je] || lt[Je] > we.max[Je] || lt[Te] < we.min[Te] || lt[Te] > we.max[Te]) && k(h("kernelCAD hole centre lies off its face"));
              const Yt = Ge.map((yn) => `move(${at(lt)}, ${Jr(Oe, Ne, yn)})`);
              return d.push({ origin: Yt[0], labels: lh($e, Y, lt, Ee, Ue, et >= Ye) }), Yt;
            }), Be = [...v.op?.kind === "subtract" ? v.op.items : [v.source], ...Ce];
            return ie(`subtract(${Be.join(", ")})`, v.color, { kind: "subtract", items: Be }, we);
          }
          case "Shape.cutout":
          case "Shape.pad": {
            const M = O === "Shape.pad", I = O.slice(6), j = m[0], S = ce(m[1], ["face", "depth", "name", "enabled", "upToFace"], I);
            if (!(j instanceof ft))
              return b(`${I} of something other than a closed profile`);
            const V = M ? [] : [`cutout${++E.cutout}`, ...typeof S.name == "string" ? [S.name] : []];
            if (S.enabled === !1)
              return v;
            if (S.enabled !== void 0 && S.enabled !== !0)
              return b(`${I} option enabled`);
            const Y = Cn(v, S.face), Q = !M && S.upToFace === void 0 && (S.depth === void 0 || S.depth === "through"), oe = Q || S.upToFace !== void 0 ? void 0 : D(S.depth);
            if (oe !== void 0 && !(oe > 0) && k(h("Expected a positive kernelCAD hole depth")), tn(v, I, S.face, !!Y && S.upToFace === void 0))
              return pi(v, { face: Vt(S.face, I), owners: V, profile: R(j), outlines: j.expression ? [] : j.contours, ...M ? { pad: M } : {}, ...oe !== void 0 ? { depth: oe } : {}, ...S.upToFace === void 0 ? {} : { upTo: Vt(S.upToFace, I) } });
            const { frame: ne, n: me, sign: $e, ua: we, va: Oe } = Y, Ne = ne.max[me] - ne.min[me], Je = oe ?? Ne + 1, Te = [0, 0, 0];
            Te[we] = (ne.min[we] + ne.max[we]) / 2, Te[Oe] = (ne.min[Oe] + ne.max[Oe]) / 2, Te[me] = $e > 0 ? ne.max[me] : ne.min[me];
            const Ye = `extrudeProfile(${Se(Je + (M ? 0.01 : 1))}, ${R(j)})`, et = `move(${at(Te)}, ${Jr(me, $e, `move(${at([0, 0, M ? -0.01 : -Je])}, ${Ye})`)})`;
            if (M)
              return ie(`union(${[...v.op?.kind === "union" ? v.op.items : [v.source], et].join(", ")})`, v.color);
            const Ue = [0, 0, 0];
            Ue[me] = $e;
            const { u: Ge } = fh(Ue), Ee = [Ue[1] * Ge[2] - Ue[2] * Ge[1], Ue[2] * Ge[0] - Ue[0] * Ge[2], Ue[0] * Ge[1] - Ue[1] * Ge[0]];
            j.expression || d.push({ origin: et, labels: uh(V, j.contours, Te, Ge, Ee, Ue.map((Be) => -Be), Math.min(Je, Ne), Je >= Ne) });
            const Ce = [...v.op?.kind === "subtract" ? v.op.items : [v.source], et];
            return ie(`subtract(${Ce.join(", ")})`, v.color, { kind: "subtract", items: Ce }, ne);
          }
          case "Shape.fillet":
          case "Shape.chamfer":
          case "Shape.shell":
          case "Shape.draft":
            return n.features ? Dl(v, O.slice(6), m) : b(O.replace("Shape.", "shape."));
          case "Shape.bend":
            return n.features ? Tl(v, m) : b("shape.bend");
          case "Shape.flattenPattern":
            return b("shape.flattenPattern (leave it out: sheetmetal flat unfolds the converted part)");
          case "Shape.finish": {
            const M = A(m[1]) ? m[1] : B();
            return a.add(h`Ignored kernelCAD metadata ${O.slice(6)}()`), typeof M.color == "string" ? ie(v.source, M.color, v.op, v.frame) : v;
          }
          case "Shape.mirror":
            return ie(`union(${v.source}, ${Le(v, Qe(m[0], "mirror"))})`, v.color);
          case "Shape.reflect":
            return ie(Le(v, Qe(m[0], "reflect")), v.color);
          case "Shape.patternLinear":
          case "Shape.patternGrid":
          case "Shape.patternCircular": {
            const M = [], I = (V) => M.push(V.every((Y) => Y === 0) ? v.source : `move(${at(V)}, ${v.source})`), j = (V) => {
              const Y = D(V);
              return (!Number.isInteger(Y) || Y < 1) && k(h("Expected a whole kernelCAD pattern count")), Y;
            }, S = (V) => {
              const Y = ce(V, ["count", "direction", "spacing"], "pattern"), Q = X(Y.direction), oe = D(Y.spacing);
              return { n: j(Y.count), step: Q.map((ne) => ne * oe) };
            };
            if (O === "Shape.patternLinear") {
              const { n: V, step: Y } = S(m[0]);
              for (let Q = 0; Q < V; Q++)
                I(Y.map((oe) => oe * Q));
            } else if (O === "Shape.patternGrid") {
              const V = ce(m[0], ["x", "y"], "patternGrid"), Y = S(V.x), Q = S(V.y);
              for (let oe = 0; oe < Y.n; oe++)
                for (let ne = 0; ne < Q.n; ne++)
                  I(Y.step.map((me, $e) => me * oe + Q.step[$e] * ne));
            } else {
              const V = ce(m[0], ["count", "axis", "angleDeg", "pivot"], "patternCircular"), Y = j(V.count), Q = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], "-X": [-1, 0, 0], "-Y": [0, -1, 0], "-Z": [0, 0, -1] }, oe = typeof V.axis == "string" ? Q[V.axis] ?? b("pattern axis") : X(V.axis), ne = D(V.angleDeg ?? 360);
              for (let me = 0; me < Y; me++)
                M.push(me ? pe(v, oe, ne / Y * me, V.pivot).source : v.source);
            }
            return M.length === 1 ? v : ie(`union(${M.join(", ")})`, v.color, { kind: "union", items: M });
          }
          // The half space of a plane as a block far larger than any part within the CAD Script limits.
          case "Shape.splitByPlane": {
            const M = X(m[0]), I = Math.hypot(...M), j = D(m[1]);
            I < 1e-12 && k(h("Transform axis must be nonzero"));
            const S = M.map((oe) => oe / I), V = 2e4, Y = ie(`move([0, 0, ${V / 2}], box(${V}, ${V}, ${V}))`), Q = `move(${at(S.map((oe) => oe * j / I))}, ${wt(new dt("Shape.alongAxis", Y), [S]).source})`;
            return [ie(`intersect(${v.source}, ${Q})`, v.color), ie(`subtract(${v.source}, ${Q})`, v.color)];
          }
          case "Shape.split": {
            const M = le(m[0]), I = ce(m[1], ["keep"], "split");
            return I.keep === "intersection" ? ie(`intersect(${v.source}, ${M.source})`, v.color) : I.keep === "a_only" ? ie(`subtract(${v.source}, ${M.source})`, v.color) : I.keep === "b_only" ? ie(`subtract(${M.source}, ${v.source})`, M.color) : b("shape.split that keeps all parts");
          }
          case "Shape.recenter": {
            const M = ce(m[0], ["x", "y", "z"], "recenter"), I = st(v, "shape.recenter");
            return wt(new dt("Shape.translate", v), ["x", "y", "z"].map((j, S) => M[j] === !1 ? 0 : -(I.min[S] + I.max[S]) / 2));
          }
          case "Shape.seatOnFloor": {
            const M = ce(m[0], ["center"], "seatOnFloor"), I = st(v, "shape.seatOnFloor"), j = M.center !== !1;
            return wt(new dt("Shape.translate", v), [j ? -(I.min[0] + I.max[0]) / 2 : 0, j ? -(I.min[1] + I.max[1]) / 2 : 0, -I.min[2]]);
          }
          case "Shape.boundingBox": {
            if (ce(m[0], ["exact"], "boundingBox").exact !== !0)
              return b("shape.boundingBox without { exact: true } (padded kernel bounds)");
            if (Dn.test(v.source))
              return b("shape.boundingBox after a fillet, chamfer, shell or draft");
            let I;
            try {
              I = Ht({ version: _r, language: "brickwright-cad-script", parameters: {}, source: is(v.source) }).shape;
            } catch {
              return b("shape.boundingBox of a part over the CAD Script limits");
            }
            const j = Hs(I), S = (Q, oe, ne) => Q === void 0 ? new Un(oe, ne) : Number(Se(Q)), V = (Q) => j.min.map((oe, ne) => oe === void 0 || j.max[ne] === void 0 ? new Un(-1 / 0, 1 / 0) : Number(Se(Q(oe, j.max[ne])))), Y = B();
            return Y.min = j.min.map((Q, oe) => S(Q, j.limit.min[oe], 1 / 0)), Y.max = j.max.map((Q, oe) => S(Q, -1 / 0, j.limit.max[oe])), Y.size = V((Q, oe) => oe - Q), Y.center = V((Q, oe) => (Q + oe) / 2), Y;
          }
          case "Shape.name":
          case "Shape.label":
          case "Shape.material":
          case "Shape.tag":
          case "Shape.datum":
          case "Shape.tolerance":
          case "Shape.dimension":
            return a.add(h`Ignored kernelCAD metadata ${O.slice(6)}()`), v;
        }
        return b(O.replace("Shape.", "shape."));
      }
      const se = (M) => {
        switch (M.kind) {
          case "cylinder":
          case "cone": {
            const I = (M.from + M.to) / 2;
            return { origin: [M.origin[0] + M.axis[0] * I, M.origin[1] + M.axis[1] * I, M.origin[2] + M.axis[2] * I], axis: [M.axis[0], M.axis[1], M.axis[2]] };
          }
          case "disc":
          case "plane":
            return { origin: [M.origin[0], M.origin[1], M.origin[2]], axis: [M.normal[0], M.normal[1], M.normal[2]] };
          case "circle":
            return { origin: [M.center[0], M.center[1], M.center[2]], axis: [M.axis[0], M.axis[1], M.axis[2]] };
          case "segment": {
            const I = M.b[0] - M.a[0], j = M.b[1] - M.a[1], S = M.b[2] - M.a[2], V = Math.hypot(I, j, S);
            return V < 1e-12 ? void 0 : { origin: [(M.a[0] + M.b[0]) / 2, (M.a[1] + M.b[1]) / 2, (M.a[2] + M.b[2]) / 2], axis: [I / V, j / V, S / V] };
          }
          case "prism": {
            const I = (M.from + M.to) / 2;
            return { origin: [M.origin[0] + M.axis[0] * I, M.origin[1] + M.axis[1] * I, M.origin[2] + M.axis[2] * I], axis: [M.axis[0], M.axis[1], M.axis[2]] };
          }
        }
      }, he = (M) => {
        const I = [], j = /* @__PURE__ */ new Set();
        let S = M, V = 0;
        for (; Dn.test(S) && V++ < 32; )
          S = S.replace(/\bkcadFeature_(\d+)\b/g, (Y, Q) => {
            const oe = Number(Q), ne = c[oe];
            return !ne || j.has(oe) ? Y : (j.add(oe), I.push(ne), ne.source);
          });
        return { baseSource: S, applied: I };
      }, ye = (M, I) => {
        const j = M.trim(), S = /^(?:@kc\[[^/\]]+\/face\/)?(top|bottom|front|back|left|right|center)\]?$/i.exec(j), V = /^(?:@kc\[[^/\]]+\/face\/|(?:[A-Za-z][\w-]*)\.)?(inner-(?:top|bottom|front|back|left|right)|cavity|inner-floor)\]?$/i.exec(j);
        if (S || V) {
          const { baseSource: we, applied: Oe } = he(I.source);
          if (!Dn.test(we)) {
            let Ne;
            try {
              Ne = Ht({ version: _r, language: "brickwright-cad-script", parameters: {}, source: is(we) }).shape;
            } catch {
              Ne = void 0;
            }
            if (Ne) {
              const Je = Hs(Ne);
              if (!Je.min.some((Te) => Te === void 0) && !Je.max.some((Te) => Te === void 0)) {
                const Te = [...Je.min], Ye = [...Je.max], et = Oe.filter((Ce) => Ce.operation === "shell" && typeof Ce.wall == "number" && Ce.wall > 0);
                for (const Ce of et)
                  if (Ce.outward) {
                    const Be = new Set((Ce.open ?? []).map((Pe) => "side" in Pe ? Pe.side : void 0));
                    Be.has("left") || (Te[0] -= Ce.wall), Be.has("right") || (Ye[0] += Ce.wall), Be.has("front") || (Te[1] -= Ce.wall), Be.has("back") || (Ye[1] += Ce.wall), Be.has("bottom") || (Te[2] -= Ce.wall), Be.has("top") || (Ye[2] += Ce.wall);
                  }
                const Ue = (Te[0] + Ye[0]) / 2, Ge = (Te[1] + Ye[1]) / 2, Ee = (Te[2] + Ye[2]) / 2;
                if (S)
                  switch (S[1].toLowerCase()) {
                    case "top":
                      return { origin: [Ue, Ge, Ye[2]], axis: [0, 0, 1] };
                    case "bottom":
                      return { origin: [Ue, Ge, Te[2]], axis: [0, 0, -1] };
                    case "front":
                      return { origin: [Ue, Te[1], Ee], axis: [0, -1, 0] };
                    case "back":
                      return { origin: [Ue, Ye[1], Ee], axis: [0, 1, 0] };
                    case "left":
                      return { origin: [Te[0], Ge, Ee], axis: [-1, 0, 0] };
                    case "right":
                      return { origin: [Ye[0], Ge, Ee], axis: [1, 0, 0] };
                    case "center":
                      return { origin: [Ue, Ge, Ee], axis: [0, 0, 1] };
                  }
                else if (V && et.length) {
                  const Ce = et[0].wall, Be = et[0].outward ? 0 : Ce, Pe = V[1].toLowerCase();
                  if (Pe === "inner-bottom" || Pe === "inner-floor")
                    return { origin: [Ue, Ge, Te[2] + Be], axis: [0, 0, 1] };
                  if (Pe === "inner-top" || Pe === "cavity")
                    return { origin: [Ue, Ge, Ye[2] - Be], axis: [0, 0, -1] };
                  if (Pe === "inner-front")
                    return { origin: [Ue, Te[1] + Be, Ee], axis: [0, 1, 0] };
                  if (Pe === "inner-back")
                    return { origin: [Ue, Ye[1] - Be, Ee], axis: [0, -1, 0] };
                  if (Pe === "inner-left")
                    return { origin: [Te[0] + Be, Ge, Ee], axis: [1, 0, 0] };
                  if (Pe === "inner-right")
                    return { origin: [Ye[0] - Be, Ge, Ee], axis: [-1, 0, 0] };
                }
              }
            }
          }
        }
        const Y = /^@kc\[([^/\]]+)\/(face|edge)\/([^/\]]+)\]$/.exec(j), Q = Y ? null : /^([A-Za-z][\w-]*)\.(.+)$/.exec(j);
        let oe = Y ? Y[1] === "base" ? void 0 : Y[1] : Q ? Q[1] : void 0, ne = Y ? Y[3] : Q ? Q[2] : /^[\w-]+$/.test(j) ? j : void 0;
        if (!ne)
          return;
        if (!oe) {
          const we = x.filter((Oe) => Oe.name === ne && Oe.face && Lo(I.source, Oe.origin, c));
          if (we.length === 1 && we[0].face) {
            const Oe = we[0].face;
            if ("side" in Oe && Oe.side)
              return ye(Oe.side, I);
            "label" in Oe && Oe.label && (oe = Oe.owner, ne = Oe.label);
          }
        }
        const $e = wh(I.source, d, c, []).filter((we) => oe && !we.owners.includes(oe) ? !1 : we.slot === ne || we.slot === `side:${ne}`);
        if ($e.length === 1)
          return se($e[0].patch);
      }, Me = (M, I) => {
        if (!A(M))
          return b("connector definition");
        const j = M.origin;
        let S, V = [0, 0, 1];
        if (Array.isArray(j))
          S = X(j);
        else if (A(j) && j.kind === "vec3")
          S = X(j.value);
        else if (typeof j == "string" || A(j) && j.kind === "topology") {
          const oe = typeof j == "string" ? j : typeof j.ref == "string" ? j.ref : typeof j.id == "string" ? j.id : "", ne = oe ? ye(oe, I) : void 0;
          if (!ne)
            return b("topology connector origin");
          S = ne.origin, V = ne.axis;
        } else
          S = [0, 0, 0];
        const Y = M.axis ?? M.normal, Q = Y !== void 0 ? X(Y) : V;
        return { origin: S, axis: Q };
      };
      if (v instanceof os) {
        if (O === "PartRef.connector") {
          const M = m[0];
          if (typeof M != "string")
            return b("connector name");
          if (m.length >= 2 && m[1] !== void 0)
            return v.entry.connectors.set(M, Me(m[1], v.entry.rawShape)), v;
          const I = v.entry.connectors.get(M);
          if (!I)
            return k(h`Unknown connector “${M}” on part “${v.entry.name}”`);
          const j = [v.entry.at[0] + I.origin[0], v.entry.at[1] + I.origin[1], v.entry.at[2] + I.origin[2]];
          return new ar(v.assembly, v.entry.name, M, j, I.axis);
        }
        return ["PartRef.part", "PartRef.model", "PartRef.mate", "PartRef.connect", "PartRef.place", "PartRef.coupleMates"].includes(O) ? wt(new dt(`Assembly.${O.slice(8)}`, v.assembly), m) : b(O.replace("PartRef.", "part."));
      }
      if (v instanceof Ar) {
        switch (O) {
          case "Assembly.part": {
            const M = m[0];
            if (typeof M != "string")
              return b("part name");
            const I = m[1] instanceof Cr ? wt(m[1], []) : m[1];
            if (I instanceof Ar)
              return b("nested assembly");
            const j = le(I), S = A(m[2]) ? m[2] : void 0, V = /* @__PURE__ */ new Map();
            if (S && A(S.connectors))
              for (const [ne, me] of Object.entries(S.connectors))
                V.set(ne, Me(me, j));
            let Y = [0, 0, 0], Q;
            if (S && S.connect !== void 0) {
              if (S.at !== void 0)
                return k(h("assembly.part cannot combine at and connect"));
              if (!A(S.connect) || typeof S.connect.connector != "string" || !(S.connect.to instanceof ar))
                return b("assembly part option connect");
              const ne = S.connect.to;
              if (ne.assembly !== v)
                return k(h("Connected parts must belong to the same assembly"));
              const me = V.get(S.connect.connector);
              if (!me)
                return k(h`Unknown connector “${S.connect.connector}” on part “${M}”`);
              Y = [ne.worldOrigin[0] - me.origin[0], ne.worldOrigin[1] - me.origin[1], ne.worldOrigin[2] - me.origin[2]], Q = ne.partName;
              const $e = typeof S.connect.name == "string" ? S.connect.name : `${ne.partName}.${ne.connector}-${M}.${S.connect.connector}`;
              v.connections.push({ name: $e, partA: ne.partName, partB: M, anchor: ne.worldOrigin, axis: ne.axis });
            } else S && S.at !== void 0 && (Y = X(S.at));
            const oe = { name: M, rawShape: j, shape: j, at: Y, connectors: V, ...Q ? { connectParent: Q } : {} };
            return v.parts.push(oe), new os(v, oe);
          }
          case "Assembly.model":
            return v;
          case "Assembly.connect": {
            const M = typeof m[0] == "string" ? m[0] : "connect", I = m[1], j = m[2];
            return !(I instanceof ar) || !(j instanceof ar) ? b("assembly.connect") : I.assembly !== v || j.assembly !== v ? k(h("Connected parts must belong to the same assembly")) : (v.connections.some((V) => V.partA === I.partName && V.partB === j.partName || V.partA === j.partName && V.partB === I.partName) || v.connections.push({ name: M, partA: I.partName, partB: j.partName, anchor: I.worldOrigin, axis: I.axis }), v);
          }
          case "Assembly.connector":
            return a.add(h`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.mate": {
            const M = (ne) => {
              if (ne instanceof ar)
                return { part: ne.partName, conn: ne.connector };
              if (typeof ne == "string") {
                const me = ne.indexOf(".");
                if (me > 0 && me < ne.length - 1)
                  return { part: ne.slice(0, me), conn: ne.slice(me + 1) };
              }
            }, I = typeof m[0] == "string" ? m[0] : "mate", j = M(m[1]), S = M(m[2]), V = typeof m[3] == "string" ? m[3] : "fastened", Y = m.find(A), Q = j ? v.parts.find((ne) => ne.name === j.part) : void 0, oe = S ? v.parts.find((ne) => ne.name === S.part) : void 0;
            if (Q && oe && j && S && Q.connectors.has(j.conn) && oe.connectors.has(S.conn)) {
              if (!["fastened", "planar", "revolute", "prismatic", "cylindrical", "pin_slot", "ball"].includes(V))
                return b(`assembly.mate kind ${V}`);
              const me = Y?.pose === void 0 ? void 0 : Array.isArray(Y.pose) ? X(Y.pose) : D(Y.pose), $e = Y?.limitsDeg !== void 0 && Array.isArray(Y.limitsDeg) && Y.limitsDeg.length === 2 ? [D(Y.limitsDeg[0]), D(Y.limitsDeg[1])] : void 0, we = Y?.limitsMm !== void 0 && Array.isArray(Y.limitsMm) && Y.limitsMm.length === 2 ? [D(Y.limitsMm[0]), D(Y.limitsMm[1])] : void 0;
              return v.mates.push({ name: I, partA: Q.name, connA: j.conn, partB: oe.name, connB: S.conn, kind: V, ...me !== void 0 ? { pose: me } : {}, ...$e ? { limitsDeg: $e } : {}, ...we ? { limitsMm: we } : {} }), v;
            }
            return Y && Y.pose !== void 0 && D(Y.pose) !== 0 ? b("assembly.mate with a nonzero pose") : (a.add(h`Ignored kernelCAD assembly mate(); parts keep their authored placement`), v);
          }
          case "Assembly.coupleMates":
            return a.add(h`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.place":
            return a.add(h`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
        }
        return b(O.replace("Assembly.", "assembly."));
      }
      if (Array.isArray(v)) {
        const M = v, I = m[0];
        switch (O) {
          case "array.push":
            return te([...M, ...m]), M.push(...m), M.length;
          case "array.concat":
            return te(M.concat(...m.map((j) => Array.isArray(j) ? j : [j])));
          case "array.slice":
            return M.slice(m[0] === void 0 ? 0 : D(m[0]), m[1] === void 0 ? void 0 : D(m[1]));
          case "array.map":
            return M.map((j, S) => wt(I, [j, S, M]));
          case "array.flatMap":
            return te(M.flatMap((j, S) => {
              const V = wt(I, [j, S, M]);
              return Array.isArray(V) ? V : [V];
            }));
          case "array.forEach":
            M.forEach((j, S) => wt(I, [j, S, M]));
            return;
          case "array.filter":
            return M.filter((j, S) => wt(I, [j, S, M]));
          case "array.some":
            return M.some((j, S) => wt(I, [j, S, M]));
          case "array.every":
            return M.every((j, S) => wt(I, [j, S, M]));
          case "array.find":
            return M.find((j, S) => wt(I, [j, S, M]));
          case "array.findIndex":
            return M.findIndex((j, S) => wt(I, [j, S, M]));
          case "array.splice": {
            const j = D(m[0]), S = m.length > 1 ? D(m[1]) : M.length;
            return te([...M, ...m.slice(2)]), M.splice(j, S, ...m.slice(2));
          }
          case "array.reduce": {
            let j = m.length > 1 ? m[1] : M[0];
            for (let S = m.length > 1 ? 0 : 1; S < M.length; S++)
              j = wt(I, [j, M[S], S, M]);
            return j;
          }
          case "array.includes":
            return M.includes(m[0]);
          case "array.indexOf":
            return M.indexOf(m[0]);
          case "array.join":
            return M.map(String).join(m[0] === void 0 ? "," : String(m[0]));
          case "array.flat":
            return te(M.flat());
          case "array.reverse":
            return M.reverse();
          case "array.at":
            return M.at(D(m[0]));
          case "array.fill":
            return M.fill(m[0]);
          case "array.entries":
            return M.map((j, S) => [S, j]);
          case "array.unshift":
            return te([...m, ...M]), M.unshift(...m), M.length;
          case "array.sort":
            return I === void 0 ? !M.every((j) => typeof j == "number") && !M.every((j) => typeof j == "string") ? b("sort without comparator") : M.sort() : M.sort((j, S) => D(wt(I, [j, S])));
        }
      }
      if (typeof v == "string") {
        const M = v;
        switch (O) {
          case "string.startsWith":
            return M.startsWith(String(m[0]));
          case "string.endsWith":
            return M.endsWith(String(m[0]));
          case "string.includes":
            return M.includes(String(m[0]));
          case "string.toUpperCase":
            return M.toUpperCase();
          case "string.toLowerCase":
            return M.toLowerCase();
          case "string.trim":
            return M.trim();
          case "string.slice":
            return M.slice(m[0] === void 0 ? 0 : D(m[0]), m[1] === void 0 ? void 0 : D(m[1]));
          case "string.padStart":
            return M.padStart(D(m[0]), m[1] === void 0 ? " " : String(m[1]));
          case "string.split":
            return M.split(String(m[0]));
          case "string.replace":
          case "string.replaceAll":
            return typeof m[0] != "string" || typeof m[1] != "string" ? b(`${O} with a non-string pattern or replacement`) : O === "string.replace" ? M.replace(m[0], m[1]) : M.replaceAll(m[0], m[1]);
        }
      }
      if (O === "number.toFixed")
        return D(v).toFixed(m[0] === void 0 ? 0 : D(m[0]));
      if (typeof v == "number" && O.startsWith("number.")) {
        const M = v, I = () => D(m[0]);
        switch (O) {
          case "number.add":
            return M + I();
          case "number.subtract":
            return M - I();
          case "number.multiply":
            return M * I();
          case "number.divide":
            return M / I();
          case "number.negate":
            return -M;
          case "number.abs":
            return Math.abs(M);
          case "number.min":
            return Math.min(M, I());
          case "number.max":
            return Math.max(M, I());
          case "number.clamp":
            return Math.max(I(), Math.min(D(m[1]), M));
        }
      }
      if (v instanceof no && O === "pattern.test") {
        const M = String(m[0]);
        return M.length > 256 ? b("long regular-expression subject") : v.regex.test(M);
      }
      if (v instanceof ro) {
        const M = v.map, I = (j) => typeof j != "string" && typeof j != "number" ? b("Map key") : j;
        switch (O) {
          case "map.get":
            return M.get(I(m[0]));
          case "map.has":
            return M.has(I(m[0]));
          case "map.set":
            return M.size >= it.arrayItems && k(h("kernelCAD array limit exceeded"), void 0, "resource-limit"), M.set(I(m[0]), m[1]), v;
          case "map.keys":
            return [...M.keys()];
          case "map.values":
            return [...M.values()];
          case "map.entries":
            return [...M.entries()].map(([j, S]) => [j, S]);
          case "map.forEach":
            M.forEach((j, S) => wt(m[0], [j, S]));
            return;
        }
      }
      return b(O);
    } finally {
      r--;
    }
  }
  const _s = K(C.body, f), bi = typeof l?.license == "string" ? l.license : n.ownWork ? "" : "CC-BY-4.0", Hn = (g) => typeof g == "string" && g.trim() ? g : void 0, Ps = bi ? Ho(bi, Hn(l?.title) ?? Hn(l?.name) ?? h("kernelCAD script"), n) : void 0, _l = C.body.at(-1), Rt = _s instanceof oo ? _s.value : !_s && _l?.type === "ExpressionStatement" && i instanceof xn ? i : void 0, Pl = Array.isArray(Rt) && Rt.length && Rt.every((g) => g instanceof xn) ? Rt.map((g, m) => ({ name: `part ${m + 1}`, shape: g })) : A(Rt) && Object.keys(Rt).length && Object.values(Rt).every((g) => g instanceof xn) ? Object.entries(Rt).map(([g, m]) => ({ name: g, shape: m })) : void 0;
  let Rs;
  const yi = (g) => {
    const m = Dh(g.parts, g.mates, g.connections, (O) => b(`closed mate loop ${O}`));
    return m.joints.length && (Rs = m.joints), g.parts.map((O) => {
      const v = m.transforms.get(O.name);
      if (!v)
        return { name: O.name, shape: O.rawShape };
      const se = Ih(v.R);
      let he = se ? pe(O.rawShape, se.axis, se.deg) : O.rawShape;
      return Math.hypot(v.t[0], v.t[1], v.t[2]) > 1e-12 && (he = wt(new dt("Shape.translate", he), [v.t])), { name: O.name, shape: he };
    });
  }, wi = Pl ?? (Rt instanceof Ar ? yi(Rt) : Rt instanceof os ? yi(Rt.assembly) : Rt instanceof xn ? [{ name: typeof l?.name == "string" ? l.name : "model", shape: Rt }] : k(h("kernelCAD source must return a shape or an assembly model"))), Ls = [], Fs = [], xi = [], Bs = wi.some((g) => Dn.test(g.shape.source));
  for (const g of wi) {
    if (Bs && xi.push({ name: g.name, ...g.shape.color ? { color: g.shape.color } : {}, expression: g.shape.source }), Dn.test(g.shape.source))
      continue;
    const m = { version: _r, language: "brickwright-cad-script", parameters: {}, source: is(g.shape.source) };
    try {
      Ht(m).usesLoft || (m.version = 1), Ls.push({ name: g.name, ...g.shape.color ? { color: g.shape.color } : {}, program: m });
    } catch (O) {
      Fs.push({ name: g.name, reason: O instanceof Error ? O.message : String(O) });
    }
  }
  !Ls.length && !Bs && k(h`No kernelCAD part fits the CAD Script limits: ${Fs[0]?.reason ?? ""}`, void 0, "resource-limit");
  const Zn = (g) => typeof g == "string" ? g : void 0;
  return { ...Zn(l?.name) ? { name: Zn(l?.name) } : {}, ...Zn(l?.title) ? { title: Zn(l?.title) } : {}, ...Zn(l?.description) ? { description: Zn(l?.description) } : {}, license: Ps?.id ?? "", ...Ps ? { terms: Ps } : {}, ...Hn(l?.author) ? { author: Hn(l?.author) } : {}, .../^https:\/\/\S+$/.test(Hn(l?.source) ?? "") ? { sourceUrl: Hn(l?.source) } : {}, parts: Ls, skippedParts: Fs, warnings: [...a], parameters: { ...p }, ...Rs ? { joints: Rs } : {}, ...Bs ? { features: c, featureParts: xi, labels: { births: d, aliases: x, ids: w } } : {} };
}
const Th = (e) => typeof e == "string" && /^#[0-9a-fA-F]{6}$/.test(e);
function _h(e, t, n = {}) {
  const s = {}, r = new Map(e.params.map((i) => [i.name, i])), o = (i, a) => {
    const c = r.get(i);
    c && (c.type === "number" && typeof a == "number" && Number.isFinite(a) ? s[i] = Math.min(c.max, Math.max(c.min, a)) : c.type === "color" && Th(a) ? s[i] = a.toLowerCase() : (c.type === "choice" && typeof a == "string" && c.choices.includes(a) || c.type === "boolean" && typeof a == "boolean") && (s[i] = a));
  };
  for (const i of e.params)
    s[i.name] = i.default;
  if (t !== void 0) {
    const i = e.presets[t];
    if (!i)
      throw new Error(h`Unknown preset ${t}`);
    for (const [a, c] of Object.entries(i))
      o(a, c);
  }
  for (const [i, a] of Object.entries(n))
    o(i, a);
  return s;
}
async function Ph(e, t) {
  if (await xr(new TextEncoder().encode(e.script)) !== e.scriptSha256)
    throw new Error(h("Model catalog file does not match its SHA-256"));
  const n = Nh(e.script, t);
  if (n.license !== "CC0-1.0")
    throw new Error(h`kernelCAD content licence ${n.license} is not accepted; only CC0-1.0 and MIT models can be imported`);
  return n;
}
function Rh(e, t, n) {
  const { commit: s, committedOn: r, repository: o } = e.source, i = e.kits.find((c) => c.id === t.kit), a = `${o}/blob/${s}/${n.path}`;
  return {
    id: `kcad-${t.kit}-${t.id}`.slice(0, 96),
    version: `${o.split("/").pop()}@${s.slice(0, 12)}`,
    title: t.title,
    author: "CrispCAD kernel lab catalog contributors",
    sourceUrl: a,
    sourceRevision: { repositoryUrl: o, commit: s },
    licence: {
      spdx: "CC0-1.0",
      scope: "asset",
      attribution: `“${t.title}” (${i?.title ?? t.kit} kit) from the CrispCAD kernel lab model catalog, ${n.path} at ${s}. Dedicated to the public domain under CC0-1.0, as declared by the model's meta().`,
      evidenceUrl: a,
      capturedOn: r,
      review: "accepted",
      reviewer: "Catalog build licence gate (scripts/build-kcad-catalog.mjs): the lab index and meta() declare CC0-1.0"
    },
    original: { url: a, format: "kcad-ts", sha256: n.sourceSha256, bytes: n.sourceBytes },
    derivatives: [],
    modificationNotes: "TypeScript annotations and comments stripped when the catalog was built; the script is converted by the bounded interpreter to editable CAD Script (an evaluated snapshot at the chosen parameters), one code body per assembly part.",
    conversion: { sourceUnits: "mm", unitAssumption: "Catalog models are authored in millimetres with Z up.", sourceUpAxis: "Z", toMillimetresZUp: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] }
  };
}
const Va = "#76b7ce", Ja = (e) => {
  if (!e)
    return Va;
  const t = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(e);
  return t ? `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase() : /^#[0-9a-f]{6}$/i.test(e) ? e.toLowerCase() : Va;
};
function Lh(e, t, n = {}) {
  const s = ke(), r = {}, o = [];
  if (e.features && !n.built)
    throw new Error(h("This kernelCAD script uses fillets, chamfers, shells or drafts, which need the exact kernel."));
  let i = n.provenance ? n.provenance.asset.licence.review === "declared" ? Vr : 5 : 4;
  const a = (w) => {
    w.version === 2 && (i = Math.max(i, 42)), Jc(w) && (i = Math.max(i, 43)), Kc(w) && (i = Math.max(i, 46));
  }, c = (w, E) => E === 1 ? t : `${t} · ${w}`, d = /* @__PURE__ */ new Map();
  for (const w of n.built ?? []) {
    i = Math.max(i, Ic, ...Object.values(w.nodes).some((E) => E.kind === "exact-feature" && Bf(E.edges)) ? [ko] : [], ...Object.values(w.nodes).some((E) => E.kind === "exact-feature" && jc(E)) || uc({ nodes: w.nodes }) ? [xs] : [], ...Object.values(w.nodes).some((E) => E.kind === "exact-feature" && Oc(E)) ? [Cc] : []);
    for (const [E, k] of Object.entries(w.nodes)) {
      const b = E === w.root, P = { ...k, ...b ? { name: c(w.name, n.built.length), color: Ja(w.color) } : {}, ...n.provenance ? { provenance: [s] } : {} };
      P.kind === "code" && a(P.program), r[E] = P;
    }
    o.push(w.root), d.set(w.name, w.root);
  }
  for (const w of n.built ? [] : e.parts) {
    const E = ke(), k = n.header ? { ...w.program, source: `${n.header}${w.program.source}` } : w.program;
    a(k), r[E] = { id: E, kind: "code", program: k, name: c(w.name, e.parts.length), color: Ja(w.color), transform: ct(), ...n.provenance ? { provenance: [s] } : {} }, o.push(E), d.set(w.name, E);
  }
  const x = [];
  for (const w of e.joints ?? []) {
    const E = d.get(w.partA), k = d.get(w.partB);
    !E || !k || E === k || x.push({ id: ke(), kind: w.kind, bodyA: E, bodyB: k, anchorA: [...w.anchor], anchorB: [...w.anchor], axisA: [...w.axis], axisB: [...w.axis], ...w.limits ? { limits: [...w.limits] } : {} });
  }
  return x.length && (i = Math.max(i, x.some((w) => w.kind === "slider" || w.kind === "pivot") ? 8 : 6)), {
    format: "brickwright-cad",
    id: ke(),
    version: i,
    title: t,
    units: "mm",
    roots: o,
    nodes: r,
    ...x.length ? { joints: x } : {},
    ...n.provenance ? { provenance: { version: 1, records: [{ id: s, ...n.provenance }] } } : {}
  };
}
const hl = 8 * 1024 * 1024, as = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Fh(e, t, n = {}) {
  const s = (k) => new Error(h`The credits in this 3MF (Metadata/attribution.json) are damaged: ${k}. Nothing was imported, so that no credit is lost.`);
  if (e.byteLength > hl)
    throw s(h("too large"));
  let r;
  try {
    r = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(e));
  } catch {
    throw s(h("not readable JSON"));
  }
  if (!as(r) || r.format !== "brickwright-model-attribution")
    return;
  if (r.version !== 1 || !Array.isArray(r.records) || !r.records.length || r.records.length > 1e3)
    throw s(h("unknown version or no records"));
  let o;
  try {
    const k = r.records.map((b) => as(b) ? b.id : void 0);
    zf({ version: Vr, nodes: { body: { provenance: k } }, provenance: { version: 1, records: r.records } }), o = structuredClone(r.records);
  } catch (k) {
    throw s(k instanceof Error ? k.message.slice(0, 300) : String(k));
  }
  const i = [];
  for (const { asset: k } of o) {
    const b = Ho(k.licence.spdx, k.title, { nonCommercial: !0 });
    b.nonCommercial && i.push(`${k.title} (${b.id})`), k.licence.review = "declared", k.licence.reviewer = "Stated by the imported 3MF; not verified again";
  }
  if (i.length && !n.nonCommercial)
    throw new qo([...new Set(i)], "import");
  const a = new Set(o.map((k) => k.id)), c = [...a], d = as(r.output) ? r.output : {}, x = d.sha256 !== t, w = /* @__PURE__ */ new Map();
  let E = !x && Array.isArray(r.objects);
  if (E)
    for (const k of r.objects) {
      if (!as(k) || !Number.isSafeInteger(k.object) || !Array.isArray(k.provenanceIds) || !k.provenanceIds.every((b) => typeof b == "string" && a.has(b))) {
        E = !1;
        break;
      }
      w.set(String(k.object), [...new Set(k.provenanceIds)]);
    }
  return { records: o, changed: x, recordsOf: (k) => E ? w.get(k) ?? c : c };
}
function Bh(e) {
  e = e.filter((o) => !o.reference && !o.hole);
  const t = e.reduce((o, i) => o + i.indices.length / 3, 0);
  if (!t)
    throw new Error(h("The design has no solid triangles to export"));
  const n = new Uint8Array(84 + t * 50), s = new DataView(n.buffer);
  n.set(new TextEncoder().encode("Brickwright CAD | millimetres")), s.setUint32(80, t, !0);
  let r = 84;
  for (const o of e)
    for (let i = 0; i < o.indices.length; i += 3) {
      const a = [0, 1, 2].map((E) => Array.from(o.positions.subarray(o.indices[i + E] * 3, o.indices[i + E] * 3 + 3))), c = a[1].map((E, k) => E - a[0][k]), d = a[2].map((E, k) => E - a[0][k]), x = [c[1] * d[2] - c[2] * d[1], c[2] * d[0] - c[0] * d[2], c[0] * d[1] - c[1] * d[0]], w = Math.hypot(...x) || 1;
      [...x.map((E) => E / w), ...a.flat()].forEach((E, k) => s.setFloat32(r + k * 4, E, !0)), r += 50;
    }
  return n;
}
function ml(e) {
  if (e.byteLength > 16 * 1024 * 1024)
    throw new Error(h("STL exceeds 16 MiB"));
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = [], s = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (s && e.length === 84 + s * 50)
    for (let o = 0; o < s; o++)
      for (let i = 0; i < 9; i++)
        n.push(t.getFloat32(84 + o * 50 + 12 + i * 4, !0));
  else {
    const o = new TextDecoder().decode(e);
    if (!/^\s*solid\b/i.test(o) || !/endsolid/i.test(o))
      throw new Error(h("Not a valid binary or ASCII STL"));
    const i = [...o.matchAll(/\bvertex\s+([^\s]+)\s+([^\s]+)\s+([^\s]+)/gi)];
    for (const a of i)
      n.push(Number(a[1]), Number(a[2]), Number(a[3]));
  }
  if (n.length < 36 || n.length % 9 || n.length > 75e4 || n.some((o) => !Number.isFinite(o) || Math.abs(o) > 1e6))
    throw new Error(h("STL has invalid or excessive triangle data"));
  const r = pl(n);
  return { positions: n, indices: Array.from({ length: n.length / 3 }, (o, i) => i), ...r ? { reoriented: r } : {} };
}
function pl(e) {
  const t = e.length / 9, n = (N) => `${e[3 * N]},${e[3 * N + 1]},${e[3 * N + 2]}`, s = /* @__PURE__ */ new Map(), r = (N) => {
    const C = n(N);
    let _ = s.get(C);
    return _ === void 0 && (_ = s.size, s.set(C, _)), _;
  }, o = Array.from({ length: t }, (N, C) => [r(3 * C), r(3 * C + 1), r(3 * C + 2)]), i = Array.from({ length: s.size }, (N, C) => C), a = (N) => {
    for (; i[N] !== N; )
      N = i[N] = i[i[N]];
    return N;
  };
  for (const [N, C, _] of o)
    i[a(C)] = a(N), i[a(_)] = a(N);
  const c = /* @__PURE__ */ new Map();
  if (o.forEach(([N], C) => {
    const _ = a(N), B = c.get(_);
    B ? B.push(C) : c.set(_, [C]);
  }), c.size < 2)
    return 0;
  const d = (N, C) => [e[9 * N + 3 * C], e[9 * N + 3 * C + 1], e[9 * N + 3 * C + 2]], x = (N) => {
    const C = /* @__PURE__ */ new Map();
    for (const _ of N)
      for (let B = 0; B < 3; B++) {
        const A = o[_][B], D = o[_][(B + 1) % 3], Z = A < D ? `${A}|${D}` : `${D}|${A}`;
        C.set(Z, (C.get(Z) ?? 0) + 1);
      }
    return [...C.values()].every((_) => _ === 2);
  }, w = (N) => {
    let C = 0;
    for (const _ of N) {
      const [B, A, D] = [0, 1, 2].map((Z) => d(_, Z));
      C += B[0] * (A[1] * D[2] - A[2] * D[1]) - B[1] * (A[0] * D[2] - A[2] * D[0]) + B[2] * (A[0] * D[1] - A[1] * D[0]);
    }
    return C / 6;
  }, E = [0.8017837, 0.5345225, 0.2672612], k = (N, C) => {
    let _ = 0;
    for (const B of C) {
      const [A, D, Z] = [0, 1, 2].map((ue) => d(B, ue)), ee = [D[0] - A[0], D[1] - A[1], D[2] - A[2]], H = [Z[0] - A[0], Z[1] - A[1], Z[2] - A[2]], W = [E[1] * H[2] - E[2] * H[1], E[2] * H[0] - E[0] * H[2], E[0] * H[1] - E[1] * H[0]], X = ee[0] * W[0] + ee[1] * W[1] + ee[2] * W[2];
      if (Math.abs(X) < 1e-12)
        continue;
      const te = [N[0] - A[0], N[1] - A[1], N[2] - A[2]], ie = (te[0] * W[0] + te[1] * W[1] + te[2] * W[2]) / X;
      if (ie < 0 || ie > 1)
        continue;
      const le = [te[1] * ee[2] - te[2] * ee[1], te[2] * ee[0] - te[0] * ee[2], te[0] * ee[1] - te[1] * ee[0]], ce = (E[0] * le[0] + E[1] * le[1] + E[2] * le[2]) / X;
      ce < 0 || ie + ce > 1 || (H[0] * le[0] + H[1] * le[1] + H[2] * le[2]) / X > 1e-9 && _++;
    }
    return _ % 2 === 1;
  }, b = [...c.values()].filter(x);
  let P = 0;
  for (const N of b) {
    const C = d(N[0], 0), _ = b.filter((B) => B !== N && k(C, B)).length;
    if (w(N) > 0 != (_ % 2 === 0)) {
      for (const B of N)
        for (let A = 0; A < 3; A++) {
          const D = 9 * B + 3 + A, Z = 9 * B + 6 + A;
          [e[D], e[Z]] = [e[Z], e[D]];
        }
      P++;
    }
  }
  return P;
}
const Ka = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), cs = (e) => /^#[0-9a-f]{6}$/i.test(e) ? e.toUpperCase() : "#CCCCCC";
function gl(e, t = []) {
  if (e = e.filter((a) => !a.reference && !a.hole && a.indices.length > 0), !e.some((a) => a.indices.length))
    throw new Error(h("The design has no solid triangles to export"));
  const n = [...new Set(e.flatMap((a) => [cs(a.color), ...new Set((a.faceColors ?? []).flatMap((c) => c ? [cs(c)] : []))]))], s = (a, c) => {
    const d = a.faceColors?.[c];
    return d ? ` pid="1" p1="${n.indexOf(cs(d))}"` : "";
  }, o = `<basematerials id="1">${n.map((a) => `<base name="${a}" displaycolor="${a}"/>`).join("")}</basematerials>` + e.map((a, c) => `<object id="${c + 2}" type="model" name="${Ka(a.name)}" pid="1" pindex="${n.indexOf(cs(a.color))}"><mesh><vertices>${Array.from({ length: a.positions.length / 3 }, (d, x) => `<vertex x="${a.positions[x * 3]}" y="${a.positions[x * 3 + 1]}" z="${a.positions[x * 3 + 2]}"/>`).join("")}</vertices><triangles>${Array.from({ length: a.indices.length / 3 }, (d, x) => `<triangle v1="${a.indices[x * 3]}" v2="${a.indices[x * 3 + 1]}" v3="${a.indices[x * 3 + 2]}"${s(a, x)}/>`).join("")}</triangles></mesh></object>`).join(""), i = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">${t.map(([a, c]) => `<metadata name="${a}">${Ka(c)}</metadata>`).join("")}<resources>${o}</resources><build>${e.map((a, c) => `<item objectid="${c + 2}"/>`).join("")}</build></model>`;
  return Qt(i);
}
const Fo = '<?xml version="1.0"?>', Bo = "http://schemas.openxmlformats.org/package/2006/relationships";
function bl(e, t = "", n = {}) {
  return Mr({ "[Content_Types].xml": Qt(`${Fo}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>${t}</Types>`), "_rels/.rels": Qt(`${Fo}<Relationships xmlns="${Bo}"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`), "3D/3dmodel.model": e, ...n });
}
function Mp(e) {
  return bl(gl(e));
}
const zo = Object.freeze({ credits: "Metadata/credits.txt", manifest: "Metadata/attribution.json" });
async function $p(e, t, n, s) {
  const r = [...new Set(n.records.map((E) => E.asset.author))].join("; "), o = [...new Set(n.records.map((E) => E.asset.licence.spdx))].join(", "), i = gl(t, [
    ["Title", e.title],
    ["Application", "CrispCAD"],
    ["Copyright", `Contains sources by: ${r}`],
    ["LicenseTerms", `Contains sources under ${o}. Full credits, licences and changes: ${zo.credits} in this package.`]
  ]), a = await sl(e, { filename: "3dmodel.model", format: "3mf", bytes: i, modificationNotes: s, rootIds: n.rootIds });
  a.objects = t.filter((E) => !E.reference && !E.hole && E.indices.length > 0).map((E, k) => ({ object: k + 2, provenanceIds: Uf(e, [E.id]).map((b) => b.id) }));
  const c = `${Bo}/mustpreserve`, { credits: d, manifest: x } = zo, w = bl(i, '<Default Extension="txt" ContentType="text/plain"/><Default Extension="json" ContentType="application/json"/>', {
    "3D/_rels/3dmodel.model.rels": Qt(`${Fo}<Relationships xmlns="${Bo}"><Relationship Target="/${d}" Id="credits" Type="${c}"/><Relationship Target="/${x}" Id="attribution" Type="${c}"/></Relationships>`),
    [d]: Qt(Bd(a)),
    [x]: Qt(JSON.stringify(a, null, 2))
  });
  if (w.byteLength > 64 * 1024 * 1024)
    throw new Error(h("The 3MF with its attribution exceeds 64 MiB; no export was delivered."));
  return { bytes: w, sidecar: a };
}
async function kp(e, t, n, s) {
  const r = Bh(t), o = await sl(e, { filename: n, format: "stl", bytes: r, modificationNotes: s }), i = Qt(JSON.stringify(o, null, 2));
  if (r.byteLength + i.byteLength > 64 * 1024 * 1024)
    throw new Error(h("STL and attribution exceed 64 MiB; no export was delivered."));
  const a = Mr({ [n]: r, [`${n}.attribution.json`]: i });
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(h("STL and attribution exceed 64 MiB; no export was delivered."));
  return a;
}
const zh = "brickwright-stl-quality/1", Is = 16 * 1024 * 1024, yr = 83333, io = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?", Uh = new RegExp(`^(${io})\\s+(${io})\\s+(${io})$`);
function yl(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (n && e.length === 84 + n * 50) {
    if (n > yr)
      throw new Error("Triangle analysis budget exceeded.");
    const c = [];
    for (let d = 0; d < n; d++)
      for (let x = 0; x < 12; x++) {
        const w = t.getFloat32(84 + d * 50 + x * 4, !0);
        if (!Number.isFinite(w))
          throw new Error("Non-finite STL data.");
        x >= 3 && c.push(w);
      }
    return c;
  }
  const r = new TextDecoder("utf-8", { fatal: !0 }).decode(e).split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
  let o = 0;
  if (!/^solid(?:\s.*)?$/i.test(r[o++] ?? ""))
    throw new Error("Invalid STL header or binary length.");
  const i = [], a = (c) => {
    const d = r[o++] ?? "", x = c.exec(d), w = x && Uh.exec(d.slice(x[0].length));
    if (!w)
      throw new Error("Invalid ASCII STL facet.");
    const E = w.slice(1).map(Number);
    if (!E.every(Number.isFinite))
      throw new Error("Non-finite STL data.");
    return E;
  };
  for (; /^facet\b/i.test(r[o] ?? ""); ) {
    if (i.length / 9 >= yr)
      throw new Error("Triangle analysis budget exceeded.");
    if (a(/^facet\s+normal\s+/i), !/^outer\s+loop$/i.test(r[o++] ?? ""))
      throw new Error("Missing STL outer loop.");
    for (let c = 0; c < 3; c++)
      i.push(...a(/^vertex\s+/i));
    if (!/^endloop$/i.test(r[o++] ?? "") || !/^endfacet$/i.test(r[o++] ?? ""))
      throw new Error("Incomplete STL facet.");
  }
  if (!i.length || !/^endsolid(?:\s.*)?$/i.test(r[o++] ?? "") || o !== r.length)
    throw new Error("Incomplete STL or trailing data.");
  return i;
}
async function Vh(e, t) {
  const n = Array.from(t.toMillimetresZUp), s = t.checkedOn, r = t.maxTriangles ?? yr, o = t.maxExtentMm ?? 1e3, i = n[0] * (n[5] * n[10] - n[9] * n[6]) - n[4] * (n[1] * n[10] - n[9] * n[2]) + n[8] * (n[1] * n[6] - n[5] * n[2]);
  if (n.length !== 16 || !n.every(Number.isFinite) || n[3] !== 0 || n[7] !== 0 || n[11] !== 0 || n[15] !== 1 || !Number.isFinite(i) || i === 0)
    throw new Error("An invertible source-to-mm affine conversion is required.");
  if (!Number.isSafeInteger(r) || r < 1 || r > yr || !Number.isFinite(o) || o <= 0)
    throw new Error("Invalid mesh admission limits.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(s)) || new Date(s).toISOString().slice(0, 10) !== s)
    throw new Error("A valid quality capture date is required.");
  if (e.byteLength > Is)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  const a = new Uint8Array(e), c = {
    fileSha256: await xr(a),
    toolVersion: zh,
    checkedOn: s,
    policy: { maxTriangles: r, maxExtentMm: o, toMillimetresZUp: n, maxAnalysisBytes: Is, maxAnalysisTriangles: yr },
    checks: { parseable: "unchecked", closedPositiveVolume: "unchecked", withinSizeLimits: "unchecked", withinTriangleLimits: "unchecked" },
    diagnostics: []
  };
  let d;
  try {
    d = yl(a);
  } catch (B) {
    const A = B instanceof Error ? B.message : "STL parse failed.";
    return A.includes("budget exceeded") ? c.checks.withinTriangleLimits = "fail" : c.checks.parseable = "fail", c.diagnostics.push(A), c;
  }
  c.checks.parseable = "pass", c.triangles = d.length / 9, c.checks.withinTriangleLimits = c.triangles <= r ? "pass" : "fail";
  const x = [], w = /* @__PURE__ */ new Map(), E = [], k = [1 / 0, 1 / 0, 1 / 0], b = [-1 / 0, -1 / 0, -1 / 0];
  for (let B = 0; B < d.length; B += 3) {
    const [A, D, Z] = d.slice(B, B + 3), ee = [0, 1, 2].map((X) => n[X] * A + n[X + 4] * D + n[X + 8] * Z + n[X + 12]);
    if (!ee.every(Number.isFinite))
      return c.checks.withinSizeLimits = "fail", c.diagnostics.push("Conversion exceeds finite coordinate range."), c;
    for (let X = 0; X < 3; X++)
      k[X] = Math.min(k[X], ee[X]), b[X] = Math.max(b[X], ee[X]);
    const H = ee.join(",");
    let W = w.get(H);
    W === void 0 && (W = x.length, w.set(H, W), x.push(ee)), B % 9 === 0 && E.push([]), E[E.length - 1].push(W);
  }
  c.boundsMm = { min: k, max: b }, c.checks.withinSizeLimits = b.every((B, A) => B - k[A] <= o) ? "pass" : "fail";
  const P = /* @__PURE__ */ new Map(), N = x.map(() => /* @__PURE__ */ new Map());
  let C = !0, _ = 0;
  for (const B of E) {
    const [A, D, Z] = B.map((W) => x[W].map((X, te) => X - k[te])), ee = D.map((W, X) => W - A[X]), H = Z.map((W, X) => W - A[X]);
    Math.hypot(ee[1] * H[2] - ee[2] * H[1], ee[2] * H[0] - ee[0] * H[2], ee[0] * H[1] - ee[1] * H[0]) === 0 && (C = !1), _ += (A[0] * (D[1] * Z[2] - D[2] * Z[1]) + A[1] * (D[2] * Z[0] - D[0] * Z[2]) + A[2] * (D[0] * Z[1] - D[1] * Z[0])) / 6;
    for (let W = 0; W < 3; W++) {
      const X = B[W], te = B[(W + 1) % 3], ie = B[(W + 2) % 3], le = X < te ? `${X},${te}` : `${te},${X}`, ce = P.get(le) ?? { count: 0, direction: 0 };
      ce.count++, ce.direction += X < te ? 1 : -1, P.set(le, ce);
      for (const [ue, l] of [[te, ie], [ie, te]]) {
        const p = N[X].get(ue) ?? [];
        p.push(l), N[X].set(ue, p);
      }
    }
  }
  [...P.values()].some((B) => B.count !== 2 || B.direction !== 0) && (C = !1);
  for (const B of N) {
    if ([...B.values()].some((Z) => Z.length !== 2)) {
      C = !1;
      break;
    }
    const A = /* @__PURE__ */ new Set(), D = [B.keys().next().value];
    for (; D.length; ) {
      const Z = D.pop();
      A.has(Z) || (A.add(Z), D.push(...B.get(Z)));
    }
    if (A.size !== B.size) {
      C = !1;
      break;
    }
  }
  return c.signedVolumeMm3 = _, c.checks.closedPositiveVolume = C && Number.isFinite(_) && _ > 0 ? "pass" : "fail", c.checks.closedPositiveVolume === "fail" && c.diagnostics.push("Mesh must have nondegenerate, consistently oriented closed manifold topology and positive signed volume."), Object.values(c.checks).every((B) => B !== "unchecked") && (c.quality = {
    fileSha256: c.fileSha256,
    toolVersion: c.toolVersion,
    checkedOn: c.checkedOn,
    screeningPolicy: structuredClone(c.policy),
    parseable: !0,
    closedPositiveVolume: c.checks.closedPositiveVolume === "pass",
    withinSizeLimits: c.checks.withinSizeLimits === "pass",
    withinTriangleLimits: c.checks.withinTriangleLimits === "pass"
  }), c;
}
async function vp(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = r.signal, i = e.state, a = Nc(t);
  if (!a.valid)
    throw new Error(`Invalid model library catalogue: ${a.errors.join(" ")}`);
  const c = a.catalogue.assets.find((ie) => ie.id === n.assetId);
  if (!c)
    throw new Error("Unknown model library asset.");
  const d = n.file, x = d === "original" ? c.original : d && typeof d == "object" && Number.isInteger(d.derivative) && d.derivative >= 0 ? c.derivatives[d.derivative] : void 0;
  if (!x || x.format !== "stl")
    throw new Error("Select one original or derivative STL file.");
  if (x.bytes > Is || s.byteLength > Is)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  if (s.byteLength !== x.bytes)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const w = c.quality, E = w?.screeningPolicy;
  if (!w || w.fileSha256 !== x.sha256 || !w.parseable || !w.closedPositiveVolume || !w.withinSizeLimits || !w.withinTriangleLimits || !E)
    throw new Error("Selected STL requires passing curated quality and a reproducible screening policy.");
  if (s.byteLength > E.maxAnalysisBytes)
    throw new Error("STL exceeds its curated analysis byte budget.");
  const k = Array.from(r.toMillimetresZUp);
  if (JSON.stringify(k) !== JSON.stringify(E.toMillimetresZUp))
    throw new Error("Selected STL conversion must match its curated screening policy.");
  const b = r.checkedOn, P = r.modificationNotes, N = r.evaluate;
  if (typeof P != "string" || !P.trim() || P.length > 4096 || /[\u0000-\u001f]/.test(P))
    throw new Error("Explicit incorporation modification notes are required.");
  const C = r.maxTriangles ?? Math.min(E.maxTriangles, E.maxAnalysisTriangles, yr), _ = r.maxExtentMm ?? E.maxExtentMm;
  if (C > E.maxTriangles || _ > E.maxExtentMm)
    throw new Error("Insertion limits cannot relax the curated screening policy.");
  const B = new Uint8Array(s);
  if (await xr(B) !== x.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const A = await Vh(B, { toMillimetresZUp: k, checkedOn: b, maxTriangles: C, maxExtentMm: _ });
  if (!Object.values(A.checks).every((ie) => ie === "pass"))
    throw new Error(`Selected STL failed fresh quality screening. ${A.diagnostics.join(" ")}`);
  o?.throwIfAborted();
  const D = yl(B), Z = [];
  for (let ie = 0; ie < D.length; ie += 3) {
    const [le, ce, ue] = D.slice(ie, ie + 3);
    for (let l = 0; l < 3; l++)
      Z.push(k[l] * le + k[l + 4] * ce + k[l + 8] * ue + k[l + 12]);
  }
  const ee = ke(), H = ke(), W = { format: "brickwright-cad", id: ke(), version: 5, title: c.title, units: "mm", roots: [ee], nodes: {
    [ee]: {
      id: ee,
      kind: "mesh",
      name: c.title,
      color: "#eea52b",
      transform: ct(),
      positions: Z,
      indices: Array.from({ length: Z.length / 3 }, (ie, le) => le),
      provenance: [H]
    }
  }, provenance: { version: 1, records: [{ id: H, asset: c, selectedFile: x, modificationNotes: P }] } }, X = js(i.document);
  try {
    X.insert(W, [0, 0, 0], { label: "Insert library model" });
    const le = (await N(X.state.document)).bodies.find((ce) => ce.id === X.state.selection[0]);
    if (!le || !Number.isFinite(le.volume) || le.volume <= 0 || !le.indices.length || !le.positions.every(Number.isFinite))
      throw new Error("Selected STL did not produce a finite positive-volume kernel body.");
  } finally {
    X.dispose();
  }
  o?.throwIfAborted();
  const te = e.state;
  if (te.document !== i.document || te.revision !== i.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  return e.insert(W, [0, 0, 0], { label: "Insert library model" }), A;
}
async function Sp(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = e.state, i = r.signal, a = r.evaluate, c = r.modificationNotes;
  if (typeof c != "string" || !c.trim() || c.length > 4096 || /[\u0000-\u001f]/.test(c))
    throw new Error("Explicit incorporation modification notes are required.");
  const d = Nc(t);
  if (!d.valid)
    throw new Error(`Invalid model library catalogue: ${d.errors.join(" ")}`);
  const x = d.catalogue.assets.find((W) => W.id === n.assetId);
  if (!x)
    throw new Error("Unknown model library asset.");
  const w = n.file === "original" ? x.original : n.file === "editableSource" ? x.editableSource : void 0;
  if (!w?.path || !["cad-script", "openscad", "jscad"].includes(w.format))
    throw new Error("Select a local editable CAD Script, supported OpenSCAD or JSCAD source.");
  if (w.bytes > 32768 || s.byteLength !== w.bytes)
    throw new Error("Source exceeds 32 KiB or file size mismatch.");
  if (JSON.stringify(x.conversion.toMillimetresZUp) !== JSON.stringify([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) || x.conversion.sourceUnits !== "mm" || x.conversion.sourceUpAxis !== "Z")
    throw new Error("Editable source requires millimetres/Z-up identity conversion.");
  const E = s.slice();
  if (await xr(E) !== w.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const k = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(E), b = w.format === "jscad" ? Ud(k) : void 0, P = x.sourceBundle, N = P?.dependencies.map((W) => {
    const X = r.sourceFiles?.get(W.file.path);
    if (!X || X.byteLength !== W.file.bytes)
      throw new Error("OpenSCAD dependency is not available offline or its size differs.");
    return { path: W.path, source: new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(X.slice()), sha256: W.file.sha256 };
  }), C = P ? await Vf({ version: 1, rootPath: P.rootPath, files: [{ path: P.rootPath, source: k, sha256: w.sha256 }, ...N] }) : void 0;
  i?.throwIfAborted();
  const _ = C ? C.program : b ? b.program : w.format === "openscad" ? Jf(k) : { version: 1, language: "brickwright-cad-script", source: k, parameters: {} }, B = w.format === "openscad" ? Kf(_) : b?.warnings ?? [], A = c + (w.format === "openscad" ? " OpenSCAD translated to editable CAD Script by the supported subset importer." : b ? ` JSCAD converted by the bounded subset interpreter to an editable CAD Script evaluated snapshot with default parameters ${JSON.stringify(b.parameters)}. Original JavaScript parameter definitions are not retained in the code node; no collision qualification.` : "") + (B.length ? " " + B.join(" ") : "");
  if (A.length > 4096)
    throw new Error("Incorporation modification notes exceed the provenance limit after recording source conversion.");
  Ht(_);
  const D = ke(), Z = ke(), ee = { format: "brickwright-cad", id: ke(), version: 5, title: x.title, units: "mm", roots: [D], nodes: {
    [D]: { id: D, kind: "code", program: _, name: x.title, color: "#76b7ce", transform: ct(), provenance: [Z] }
  }, provenance: { version: 1, records: [{ id: Z, asset: x, selectedFile: w, modificationNotes: A }] } }, H = js(o.document);
  try {
    H.insert(ee, [0, 0, 0], { label: "Insert library source" }), i?.throwIfAborted();
    const X = (await a(H.state.document)).bodies.find((te) => te.id === H.state.selection[0]);
    if (!X || !Number.isFinite(X.volume) || X.volume <= 0 || !X.indices.length || !X.positions.every(Number.isFinite))
      throw new Error("Selected source did not produce a finite positive-volume kernel body.");
  } finally {
    H.dispose();
  }
  if (i?.throwIfAborted(), e.state.document !== o.document || e.state.revision !== o.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  e.insert(ee, [0, 0, 0], { label: "Insert library source" });
}
async function Jh(e, t, n, s = {}) {
  if (n.id !== t.id)
    throw new Error(h("Catalog entry and model differ"));
  const r = _h(n, s.preset, s.values), o = await Ph(n, r), i = Rh(e, t, n), a = Object.entries(r).filter(([x, w]) => n.params.find((E) => E.name === x)?.default !== w), c = [
    `Converted at ${a.length ? `parameters ${JSON.stringify(Object.fromEntries(a))}` : "the default parameters"}${s.preset ? ` (preset ${s.preset})` : ""} into ${o.parts.length} CAD Script code bod${o.parts.length === 1 ? "y" : "ies"}.`,
    o.skippedParts.length ? `Parts over CAD Script limits left out: ${o.skippedParts.map((x) => x.name).join(", ")}.` : "",
    s.notes?.trim() ?? ""
  ].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g, " ").slice(0, 4e3);
  return { fragment: Lh(o, t.title, { provenance: { asset: i, selectedFile: i.original, modificationNotes: c } }), skipped: o.skippedParts, values: r };
}
async function Ep(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = e.state, { fragment: i, skipped: a, values: c } = await Jh(t, n, s, r), d = js(o.document);
  try {
    d.insert(i, [0, 0, 0], { label: "Insert catalog model" }), r.signal?.throwIfAborted();
    const x = new Set(d.state.selection), E = (await r.evaluate(d.state.document)).bodies.filter((k) => x.has(k.id));
    if (E.length !== i.roots.length || E.some((k) => !Number.isFinite(k.volume) || k.volume <= 0 || !k.indices.length))
      throw new Error(h("The catalog model did not produce a finite positive-volume body for every part."));
  } finally {
    d.dispose();
  }
  if (r.signal?.throwIfAborted(), e.state.document !== o.document || e.state.revision !== o.revision)
    throw new Error(h("Project changed during model library insertion; retry against the current revision."));
  return e.insert(i, [0, 0, 0], { label: "Insert catalog model" }), { ids: [...e.state.selection], parts: i.roots.length, skipped: a, values: c };
}
const Kh = 5e-3;
function qh({ positions: e, indices: t }) {
  const n = /* @__PURE__ */ new Map(), s = new Int32Array(e.length / 3);
  for (let a = 0; a < s.length; a++) {
    const c = `${e[3 * a]},${e[3 * a + 1]},${e[3 * a + 2]}`;
    let d = n.get(c);
    d === void 0 && (d = n.size, n.set(c, d)), s[a] = d;
  }
  const r = Int32Array.from({ length: n.size }, (a, c) => c), o = (a) => {
    for (; r[a] !== a; )
      r[a] = r[r[a]], a = r[a];
    return a;
  };
  for (let a = 0; a < t.length; a += 3) {
    const c = o(s[t[a]]);
    for (const d of [1, 2]) {
      const x = o(s[t[a + d]]);
      c !== x && (r[x] = c);
    }
  }
  const i = /* @__PURE__ */ new Set();
  for (let a = 0; a < t.length; a++)
    i.add(o(s[t[a]]));
  return i.size;
}
const Yh = { polygon: "polygon2d", circle: "circle2d", rectangle: "rectangle2d", text: "text2d" };
function Uo(e, t, n) {
  const s = Yh[e.kind];
  if (s && t.set(s, (t.get(s) ?? 0) + n), "profiles" in e)
    for (const r of e.profiles)
      Uo(r, t, n);
  else "profile" in e && Uo(e.profile, t, n);
}
function ys(e, t = /* @__PURE__ */ new Map(), n = 1) {
  const s = (r) => t.set(r, (t.get(r) ?? 0) + n);
  switch (e.kind) {
    case "box":
    case "cylinder":
    case "frustum":
    case "sphere":
    case "polyhedron":
    case "extrude":
    case "thread":
      s(e.kind);
      break;
    case "profile-extrude":
    case "revolve":
    case "sweep":
    case "coil":
      Uo(e.profile, t, n);
      break;
    case "repeat":
      ys(e.shape, t, n * e.count);
      break;
    default:
      if ("shapes" in e)
        for (const r of e.shapes)
          ys(r, t, n);
      else "shape" in e && ys(e.shape, t, n);
  }
  return t;
}
const qa = (e, t) => {
  const n = e.nodes[t];
  if (n?.kind === "code")
    try {
      return ys(Ht(n.program).shape);
    } catch {
      return;
    }
};
function Ap(e, t) {
  const n = (d) => new Map(d.bodies.map((x) => [x.id, { volume: x.volume, pieces: qh(x) }])), s = n(e), r = n(t), o = [], i = [], a = /* @__PURE__ */ new Set(), c = (d) => {
    a.has(d) || !t.document.nodes[d] || (a.add(d), ac(t.document.nodes[d]).forEach(c));
  };
  t.document.roots.forEach(c);
  for (const d of e.document.roots) {
    const x = e.document.nodes[d], w = s.get(d);
    if (!x)
      continue;
    const E = w?.volume ?? 0, k = w?.pieces ?? 0;
    if (!t.document.roots.includes(d)) {
      a.has(d) || o.push({ id: d, name: x.name, kind: "body", volumeBefore: E, piecesBefore: k });
      continue;
    }
    const b = r.get(d);
    if (!w || !b)
      continue;
    const P = b.volume < w.volume * (1 - Kh), N = b.pieces < w.pieces;
    if (b.pieces > w.pieces && i.push({ id: d, name: t.document.nodes[d].name, piecesBefore: w.pieces, piecesAfter: b.pieces }), !P && !N)
      continue;
    const C = qa(e.document, d), _ = qa(t.document, d);
    if (C && _) {
      const B = [...C].filter(([A, D]) => (_.get(A) ?? 0) < D).map(([A, D]) => `${A} ${D} → ${_.get(A) ?? 0}`);
      B.length && o.push({ id: d, name: x.name, kind: "part", parts: B, volumeBefore: E, volumeAfter: b.volume, piecesBefore: k, piecesAfter: b.pieces });
    } else N && P && o.push({ id: d, name: x.name, kind: "part", volumeBefore: E, volumeAfter: b.volume, piecesBefore: k, piecesAfter: b.pieces });
  }
  for (const d of t.document.roots)
    if (!e.document.roots.includes(d)) {
      const x = r.get(d);
      x && x.pieces > 1 && i.push({ id: d, name: t.document.nodes[d].name, piecesAfter: x.pieces });
    }
  return { losses: o, pieces: i };
}
function Cp(e) {
  if (e.kind === "body")
    return h`${e.name} (${e.id}) is gone.`;
  const t = e.volumeAfter === void 0 ? "" : h` Volume ${e.volumeBefore.toFixed(1)} → ${e.volumeAfter.toFixed(1)} mm³.`, n = e.piecesAfter !== void 0 && e.piecesAfter !== e.piecesBefore ? h` Separate pieces ${e.piecesBefore} → ${e.piecesAfter}.` : "";
  return (e.parts?.length ? h`${e.name} (${e.id}) has fewer parts: ${e.parts.join(", ")}.` : h`${e.name} (${e.id}) has lost a piece.`) + t + n;
}
function Ip(e) {
  return e.piecesBefore === void 0 ? h`${e.name} (${e.id}) consists of ${e.piecesAfter} separate pieces.` : h`${e.name} (${e.id}) now consists of ${e.piecesAfter} separate pieces (before: ${e.piecesBefore}).`;
}
async function Op(e, t, n, s) {
  const r = [], o = [];
  for (const i of t) {
    const a = e.nodes[i.id] && !i.reference && !i.hole && i.indices.length ? kc(e, i.id) : void 0;
    if (!a || ![...a.values()].some((c) => c.color)) {
      r.push(i);
      continue;
    }
    try {
      const c = await n?.run({ operation: "faces", document: fd(e, i.id), bodies: [i.id], faceMesh: !0 }, s), d = c?.operation === "faces" ? c.bodies[0] : void 0;
      if (!d?.mesh)
        throw new Error("no faces");
      const x = qf(i, d.mesh);
      r.push({ ...i, faceColors: Array.from(x, (w) => w < 0 ? void 0 : a.get(d.faces[w].name)?.color) });
    } catch (c) {
      if (s?.aborted)
        throw c;
      o.push(i.name), r.push(i);
    }
  }
  return { bodies: r, plain: o };
}
const jp = ["obj", "ply", "3mf"], wl = 16 * 1024 * 1024, Gn = 75e4, Ya = 256, ci = (e, t, n) => "#" + [e, t, n].map((s) => Math.max(0, Math.min(255, Math.round(s))).toString(16).padStart(2, "0")).join("");
function li(e, t) {
  const n = e.filter((r) => r.positions.length >= 9);
  if (!n.length)
    throw new Error(h`The ${t} file has no triangles.`);
  if (n.length > Ya)
    throw new Error(h`The ${t} file has more than ${Ya} objects.`);
  if (n.reduce((r, o) => r + o.positions.length, 0) > Gn || n.some((r) => r.positions.some((o) => !Number.isFinite(o) || Math.abs(o) > 1e6)))
    throw new Error(h`The ${t} file has invalid or excessive triangle data.`);
  return n.map((r) => {
    const o = pl(r.positions);
    return { ...r, indices: Array.from({ length: r.positions.length / 3 }, (i, a) => a), ...o ? { reoriented: o } : {} };
  });
}
const ui = (e, t) => {
  if (e.byteLength > wl)
    throw new Error(h`The ${t} file exceeds 16 MiB.`);
};
function xl(e, t, n = {}) {
  const s = /\.(obj|ply|3mf)$/i.exec(e)?.[1].toLowerCase();
  return s === "obj" ? Hh(t, n.mtl) : s === "ply" ? em(t) : s === "3mf" ? om(t) : void 0;
}
function Dp(e, t, n = {}) {
  const s = e.replace(/^.*[\\/]/, "").replace(/\.(stl|obj|ply|3mf)$/i, "");
  let r;
  if (/\.stl$/i.test(e)) {
    if (t.byteLength > wl)
      throw new Error(h`The ${"STL"} file exceeds 16 MiB.`);
    const { positions: w, indices: E, reoriented: k } = ml(t);
    r = [{ name: s, positions: w, indices: E, ...k ? { reoriented: k } : {} }];
  } else
    r = xl(e, t, n);
  if (!r)
    return;
  const o = /\.3mf$/i.test(e) ? Gh(t, n) : void 0, i = /* @__PURE__ */ new Set(), a = Ur(s), c = /* @__PURE__ */ new Set(), d = [];
  let x = 0;
  for (const w of r) {
    const E = ke(), k = (w.name.trim() || s).slice(0, 150);
    let b = k;
    for (let N = 2; c.has(b); N++)
      b = `${k} ${N}`;
    c.add(b), a.nodes[E] = { positions: w.positions, indices: w.indices, id: E, kind: "mesh", name: b, color: w.color ?? "#eea52b", transform: ct() }, Wh(w) || (Object.assign(a.nodes[E], { reference: !0, surface: !0 }), d.push(b), a.version = Math.max(a.version, 30));
    const P = o?.recordsOf(w.objectId ?? "") ?? [];
    P.length && (a.nodes[E].provenance = [...P], P.forEach((N) => i.add(N))), a.roots.push(E), x += w.reoriented ?? 0;
  }
  return i.size && (a.version = Vr, a.provenance = { version: 1, records: o.records.filter((w) => i.has(w.id)) }), { fragment: a, reoriented: x, ...d.length ? { open: d } : {}, ...i.size ? { attribution: { records: i.size, changed: o.changed } } : {} };
}
function Gh(e, t) {
  const n = zo.manifest.toLowerCase(), s = "3d/3dmodel.model", r = (d) => d.replace(/^\/+/, "").toLowerCase(), o = (d) => {
    if (d > hl)
      throw new Error(h("The credits in this 3MF (Metadata/attribution.json) are too large to read. Nothing was imported, so that no credit is lost."));
    return !0;
  }, i = Tc(e, { filter: (d) => r(d.name) === s || r(d.name) === n && o(d.originalSize) }), a = (d) => Object.entries(i).find(([x]) => r(x) === d)?.[1], c = a(n);
  return c && Fh(c, Zo(a(s) ?? new Uint8Array()), t);
}
function Wh(e) {
  const t = Yf({ positions: new Float32Array(e.positions), indices: new Uint32Array(e.indices) });
  if (!Gf(t).watertight)
    return !1;
  const n = t.vertices, s = t.triangles;
  let r = 0;
  for (let o = 0; o < s.length; o += 3) {
    const i = s[o] * 3, a = s[o + 1] * 3, c = s[o + 2] * 3;
    r += n[i] * (n[a + 1] * n[c + 2] - n[a + 2] * n[c + 1]) - n[i + 1] * (n[a] * n[c + 2] - n[a + 2] * n[c]) + n[i + 2] * (n[a] * n[c + 1] - n[a + 1] * n[c]);
  }
  return r > 0;
}
function Xh(e) {
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const s of e.split(/\r?\n/)) {
    const r = s.trim(), [o, ...i] = r.split(/\s+/);
    if (o === "newmtl")
      n = i.join(" ");
    else if (o === "Kd" && n !== void 0) {
      const [a, c, d] = i.map(Number);
      [a, c, d].every(Number.isFinite) && t.set(n, ci(a * 255, c * 255, d * 255));
    }
  }
  return t;
}
function Hh(e, t) {
  ui(e, "OBJ");
  const n = new TextDecoder().decode(e), s = t ? Xh(t) : /* @__PURE__ */ new Map(), r = [], o = [], i = [];
  let a, c = "", d, x = !1;
  const w = () => (a || (a = { name: c, positions: [], indices: [] }, d && s.has(d) && (a.color = s.get(d)), i.push(a)), a), E = (k) => {
    const b = Number(k.split("/")[0]), P = b < 0 ? r.length / 3 + b : b - 1;
    if (!Number.isInteger(b) || b === 0 || P < 0 || P >= r.length / 3)
      throw new Error(h("The OBJ file has a face that references a missing vertex."));
    return P;
  };
  for (const k of n.split(/\r?\n/)) {
    const b = k.replace(/#.*/, "").trim();
    if (!b)
      continue;
    const [P, ...N] = b.split(/\s+/);
    if (P === "v") {
      const C = N.map(Number);
      if (C.length < 3 || C.slice(0, 3).some((_) => !Number.isFinite(_)))
        throw new Error(h("The OBJ file has an invalid vertex."));
      if (r.push(C[0], C[1], C[2]), o.push(C.length >= 6 && C.slice(3, 6).every(Number.isFinite) ? C.slice(3, 6) : void 0), r.length > Gn * 4)
        throw new Error(h`The ${"OBJ"} file has invalid or excessive triangle data.`);
    } else if (P === "o" || P === "g") {
      const C = N.join(" ").trim();
      a && a.positions.length && (a = void 0), c = C, a && (a.name = C);
    } else if (P === "usemtl")
      d = N.join(" "), a && a.positions.length && s.has(d) && a.color !== s.get(d) ? a = void 0 : a && !a.positions.length && s.has(d) && (a.color = s.get(d));
    else if (P === "f") {
      const C = N.map(E);
      if (C.length < 3)
        continue;
      const _ = w();
      x = !0;
      for (let B = 1; B + 1 < C.length; B++)
        for (const A of [C[0], C[B], C[B + 1]]) {
          _.positions.push(r[3 * A], r[3 * A + 1], r[3 * A + 2]);
          const D = o[A];
          D && (_.colorSum ?? (_.colorSum = [0, 0, 0]), _.colorCount = (_.colorCount ?? 0) + 1, D.forEach((Z, ee) => _.colorSum[ee] += Z));
        }
      if (_.positions.length > Gn)
        throw new Error(h`The ${"OBJ"} file has invalid or excessive triangle data.`);
    }
  }
  if (!x)
    throw new Error(h`The ${"OBJ"} file has no triangles.`);
  return li(i.map(({ colorSum: k, colorCount: b, ...P }) => ({ ...P, ...!P.color && k && b ? { color: ci(...k.map((N) => N / b * 255)) } : {} })), "OBJ");
}
function Zh(e, t = "model.mtl") {
  if (e = e.filter((c) => !c.reference && !c.hole && c.indices.length > 0), !e.length)
    throw new Error(h("The design has no solid triangles to export"));
  const n = [...new Set(e.map((c) => (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase()))], s = (c) => "color_" + c.slice(1), r = ["# CrispCAD OBJ, millimetres", `mtllib ${t}`];
  let o = 1;
  const i = (c) => String(+c.toPrecision(9));
  for (const c of e) {
    const d = (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase();
    r.push(`o ${c.name.replace(/[\r\n]+/g, " ") || "Body"}`, `usemtl ${s(d)}`);
    for (let x = 0; x < c.positions.length; x += 3)
      r.push(`v ${i(c.positions[x])} ${i(c.positions[x + 1])} ${i(c.positions[x + 2])}`);
    for (let x = 0; x < c.indices.length; x += 3)
      r.push(`f ${c.indices[x] + o} ${c.indices[x + 1] + o} ${c.indices[x + 2] + o}`);
    o += c.positions.length / 3;
  }
  const a = ["# CrispCAD materials", ...n.flatMap((c) => {
    const [d, x, w] = [1, 3, 5].map((E) => parseInt(c.slice(E, E + 2), 16) / 255);
    return [`newmtl ${s(c)}`, `Kd ${+d.toFixed(6)} ${+x.toFixed(6)} ${+w.toFixed(6)}`, "Ka 0 0 0", "Ks 0 0 0", "d 1", "illum 1", ""];
  })];
  return { obj: r.join(`
`) + `
`, mtl: a.join(`
`) };
}
function Np(e, t, n = []) {
  const { obj: s, mtl: r } = Zh(e, `${t}.mtl`);
  return Mr({ [`${t}.obj`]: Qt(n.map((o) => `# ${o}
`).join("") + s), [`${t}.mtl`]: Qt(r) });
}
const Vo = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }, Qh = {
  char: (e, t) => e.getInt8(t),
  int8: (e, t) => e.getInt8(t),
  uchar: (e, t) => e.getUint8(t),
  uint8: (e, t) => e.getUint8(t),
  short: (e, t, n) => e.getInt16(t, n),
  int16: (e, t, n) => e.getInt16(t, n),
  ushort: (e, t, n) => e.getUint16(t, n),
  uint16: (e, t, n) => e.getUint16(t, n),
  int: (e, t, n) => e.getInt32(t, n),
  int32: (e, t, n) => e.getInt32(t, n),
  uint: (e, t, n) => e.getUint32(t, n),
  uint32: (e, t, n) => e.getUint32(t, n),
  float: (e, t, n) => e.getFloat32(t, n),
  float32: (e, t, n) => e.getFloat32(t, n),
  double: (e, t, n) => e.getFloat64(t, n),
  float64: (e, t, n) => e.getFloat64(t, n)
}, ao = (e) => Object.hasOwn(Vo, e), Nt = (e) => new Error(h`The PLY file cannot be read: ${e}`);
function em(e) {
  ui(e, "PLY");
  const t = new TextDecoder("latin1").decode(e.subarray(0, Math.min(e.length, 1048576))), n = t.search(/^end_header[ \t]*\r?$/m);
  if (!/^﻿?ply\r?\n/.test(t) || n < 0)
    throw Nt("no ply header");
  const s = t.indexOf(`
`, n) + 1;
  let r;
  const o = [];
  for (const te of t.slice(0, s).split(/\r?\n/).map((ie) => ie.trim()).slice(1)) {
    if (!te || te === "end_header" || /^(comment|obj_info)\b/.test(te))
      continue;
    const ie = te.split(/\s+/);
    if (ie[0] === "format") {
      if (!["ascii", "binary_little_endian", "binary_big_endian"].includes(ie[1]) || ie[2] !== "1.0")
        throw Nt(te);
      r = ie[1];
    } else if (ie[0] === "element") {
      const le = Number(ie[2]);
      if (ie.length !== 3 || !Number.isSafeInteger(le) || le < 0)
        throw Nt(te);
      o.push({ name: ie[1], count: le, properties: [] });
    } else if (ie[0] === "property") {
      const le = o.at(-1);
      if (!le)
        throw Nt(te);
      if (ie[1] === "list") {
        if (ie.length !== 5 || !ao(ie[2]) || !ao(ie[3]))
          throw Nt(te);
        le.properties.push({ kind: "list", countType: ie[2], itemType: ie[3], name: ie[4] });
      } else {
        if (ie.length !== 3 || !ao(ie[1]))
          throw Nt(te);
        le.properties.push({ kind: "scalar", type: ie[1], name: ie[2] });
      }
    } else
      throw Nt(te);
  }
  if (!r)
    throw Nt("no format");
  const i = o.find((te) => te.name === "vertex"), a = o.find((te) => te.name === "face");
  if (!i?.count || !a?.count)
    throw Nt(h("it needs vertex and face elements"));
  if (i.count * 3 > Gn * 4)
    throw new Error(h`The ${"PLY"} file has invalid or excessive triangle data.`);
  const c = (te) => i.properties.findIndex((ie) => ie.kind === "scalar" && ie.name === te), [d, x, w, E, k, b] = ["x", "y", "z", "red", "green", "blue"].map(c);
  if (d < 0 || x < 0 || w < 0)
    throw Nt(h("vertices need x, y and z"));
  const P = a.properties.findIndex((te) => te.kind === "list" && (te.name === "vertex_indices" || te.name === "vertex_index"));
  if (P < 0)
    throw Nt(h("faces need vertex_indices"));
  const N = r === "ascii" ? new TextDecoder().decode(e.subarray(s)).split(/\s+/).filter(Boolean) : void 0, C = new DataView(e.buffer, e.byteOffset, e.byteLength), _ = r === "binary_little_endian";
  let B = 0, A = s;
  const D = (te) => {
    let ie;
    if (N) {
      if (B >= N.length)
        throw Nt(h("the data ends early"));
      ie = Number(N[B++]);
    } else {
      if (A + Vo[te] > C.byteLength)
        throw Nt(h("the data ends early"));
      ie = Qh[te](C, A, _), A += Vo[te];
    }
    if (!Number.isFinite(ie))
      throw Nt(h("a value is not a number"));
    return ie;
  }, Z = [], ee = new Float64Array(i.count * 3), H = [0, 0, 0];
  let W = 0;
  const X = E >= 0 && i.properties[E].type.startsWith("float") ? 255 : 1;
  for (const te of o)
    for (let ie = 0; ie < te.count; ie++) {
      const le = [];
      let ce;
      for (const [ue, l] of te.properties.entries()) {
        if (l.kind === "scalar") {
          le[ue] = D(l.type);
          continue;
        }
        const p = D(l.countType);
        if (!Number.isSafeInteger(p) || p < 0 || p > 1e6)
          throw Nt(h("a list has an invalid length"));
        const f = [];
        for (let u = 0; u < p; u++)
          f.push(D(l.itemType));
        te === a && ue === P && (ce = f);
      }
      if (te === i)
        ee.set([le[d], le[x], le[w]], 3 * ie), E >= 0 && k >= 0 && b >= 0 && (H[0] += le[E] * X, H[1] += le[k] * X, H[2] += le[b] * X, W++);
      else if (te === a && ce) {
        if (ce.some((ue) => !Number.isInteger(ue) || ue < 0 || ue >= i.count))
          throw new Error(h("The PLY file has a face that references a missing vertex."));
        for (let ue = 1; ue + 1 < ce.length; ue++)
          for (const l of [ce[0], ce[ue], ce[ue + 1]])
            Z.push(ee[3 * l], ee[3 * l + 1], ee[3 * l + 2]);
        if (Z.length > Gn)
          throw new Error(h`The ${"PLY"} file has invalid or excessive triangle data.`);
      }
    }
  return li([{ name: "", positions: Z, indices: [], ...W ? { color: ci(H[0] / W, H[1] / W, H[2] / W) } : {} }], "PLY");
}
const tm = { micron: 1e-3, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1e3 }, Vn = `(?:[^<>"']|"[^"<]*"|'[^'<]*')*`;
function pt(e, t) {
  for (const n of e.matchAll(/(?:^|\s)([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    if (n[1] === t)
      return n[2] ?? n[3];
}
const nm = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function co(e) {
  if (e === void 0)
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length !== 12 || t.some((n) => !Number.isFinite(n)))
    throw new Error(h("The 3MF file has an invalid transform."));
  return [t[0], t[3], t[6], t[9], t[1], t[4], t[7], t[10], t[2], t[5], t[8], t[11]];
}
function rm(e, t) {
  const n = new Array(12).fill(0);
  for (let s = 0; s < 3; s++) {
    for (let r = 0; r < 3; r++)
      n[s * 4 + r] = e[s * 4] * t[r] + e[s * 4 + 1] * t[4 + r] + e[s * 4 + 2] * t[8 + r];
    n[s * 4 + 3] = e[s * 4] * t[3] + e[s * 4 + 1] * t[7] + e[s * 4 + 2] * t[11] + e[s * 4 + 3];
  }
  return n;
}
const Ga = (e) => e[0] * (e[5] * e[10] - e[6] * e[9]) - e[1] * (e[4] * e[10] - e[6] * e[8]) + e[2] * (e[4] * e[9] - e[5] * e[8]), sm = (e) => e && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e) ? e.slice(0, 7).toLowerCase() : void 0;
function om(e) {
  ui(e, "3MF");
  let t;
  try {
    t = Tc(e);
  } catch {
    throw new Error(h("The 3MF file is not a readable ZIP archive."));
  }
  const n = (b) => `/${b.replace(/^\/+/, "")}`.toLowerCase(), s = new Map(Object.keys(t).map((b) => [n(b), b])), r = (b) => {
    const P = s.get(n(b));
    return P === void 0 ? void 0 : new TextDecoder().decode(t[P]);
  };
  let o;
  const i = r("_rels/.rels");
  if (i)
    for (const b of i.matchAll(/<Relationship\b([^>]*)\/?>/gi)) {
      const P = pt(b[1], "Target");
      if (P && /3dmodel$/.test(pt(b[1], "Type") ?? "") && s.has(n(P))) {
        o = P;
        break;
      }
    }
  if (o ?? (o = s.has(n("3D/3dmodel.model")) ? "3D/3dmodel.model" : void 0), !o || r(o) === void 0)
    throw new Error(h("The 3MF file has no 3D model part."));
  const a = /* @__PURE__ */ new Map(), c = (b) => {
    const P = a.get(n(b));
    if (P)
      return P;
    const N = r(b);
    if (N === void 0)
      throw new Error(h`The 3MF file is missing the model part ${b}.`);
    const C = new RegExp(`<model\\b(${Vn})>`, "i").exec(N)?.[1] ?? "", _ = tm[pt(C, "unit") ?? "millimeter"];
    if (_ === void 0)
      throw new Error(h("The 3MF file uses an unsupported unit."));
    const B = [...C.matchAll(/(?:^|\s)xmlns:([A-Za-z_][\w.-]*)\s*=\s*"([^"]*)"/g)].find((W) => W[2] === "http://schemas.microsoft.com/3dmanufacturing/production/2015/06")?.[1], A = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<(?:[\\w]+:)?(basematerials|colorgroup)\\b(${Vn})>([\\s\\S]*?)</(?:[\\w]+:)?\\1\\s*>`, "gi"))) {
      const X = pt(W[2], "id");
      X && A.set(X, [...W[3].matchAll(new RegExp(`<(?:[\\w]+:)?(?:base|color)\\b(${Vn})/?>`, "gi"))].map((te) => sm(pt(te[1], "displaycolor") ?? pt(te[1], "color")) ?? ""));
    }
    const D = (W, X) => W === void 0 ? void 0 : A.get(W)?.[Number(X ?? 0)] || void 0, Z = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<object\\b(${Vn})>([\\s\\S]*?)</object\\s*>`, "gi"))) {
      const X = pt(W[1], "id");
      if (!X)
        continue;
      const te = { name: pt(W[1], "name") !== void 0 ? nm(pt(W[1], "name")) : void 0, color: D(pt(W[1], "pid"), pt(W[1], "pindex")) }, ie = /<mesh\b[^>]*>([\s\S]*?)<\/mesh\s*>/i.exec(W[2])?.[1];
      if (ie !== void 0) {
        const le = [];
        for (const l of ie.matchAll(/<vertex\b([^>]*)\/?\s*>/gi))
          le.push(...["x", "y", "z"].map((p) => Number(pt(l[1], p))));
        if (le.some((l) => !Number.isFinite(l)))
          throw new Error(h("The 3MF file has invalid vertex coordinates."));
        const ce = [], ue = [];
        for (const l of ie.matchAll(/<triangle\b([^>]*)\/?\s*>/gi)) {
          const p = ["v1", "v2", "v3"].map((f) => Number(pt(l[1], f)));
          if (p.some((f) => !Number.isInteger(f) || f < 0 || f >= le.length / 3))
            throw new Error(h("The 3MF file has a triangle that references a missing vertex."));
          if (ce.push(p), ue.push(D(pt(l[1], "pid") ?? pt(W[1], "pid"), pt(l[1], "p1"))), ce.length * 9 > Gn)
            throw new Error(h`The ${"3MF"} file has invalid or excessive triangle data.`);
        }
        te.mesh = { vertices: le, triangles: ce, colors: ue };
      } else {
        const le = /<components\b[^>]*>([\s\S]*?)<\/components\s*>/i.exec(W[2])?.[1] ?? "";
        te.components = [...le.matchAll(new RegExp(`<component\\b(${Vn})>`, "gi"))].map((ce) => ({ objectId: pt(ce[1], "objectid") ?? "", ...B && pt(ce[1], `${B}:path`) ? { path: pt(ce[1], `${B}:path`) } : {}, transform: co(pt(ce[1], "transform")) }));
      }
      Z.set(X, te);
    }
    const ee = new RegExp(`<build\\b${Vn}(?:/\\s*>|>([\\s\\S]*?)</build\\s*>)`, "i").exec(N), H = { unit: _, objects: Z, ...ee ? { build: ee[1] ?? "" } : {}, ...B ? { pathAttribute: `${B}:path` } : {} };
    return a.set(n(b), H), H;
  }, d = c(o), x = [];
  let w = 0;
  const E = (b, P, N, C, _) => {
    if (_ > 64)
      throw new Error(h("The 3MF file nests components too deeply."));
    const B = P ? c(P) : d, A = B.objects.get(b);
    if (!A)
      throw new Error(h`The 3MF file references a missing object ${b}.`);
    if (C.color ?? (C.color = A.color), A.components) {
      for (const H of A.components)
        E(H.objectId, H.path ?? P, rm(N, H.transform), C, _ + 1);
      return;
    }
    const D = A.mesh, Z = Ga(N) < 0, ee = d.unit;
    if (Ga(N) === 0)
      throw new Error(h("The 3MF file has an invalid transform."));
    if (C.color ?? (C.color = D.colors.find(Boolean)), w += D.triangles.length, w * 9 > Gn)
      throw new Error(h`The ${"3MF"} file has invalid or excessive triangle data.`);
    for (const [H, W, X] of D.triangles)
      for (const te of Z ? [H, X, W] : [H, W, X]) {
        const ie = D.vertices[3 * te], le = D.vertices[3 * te + 1], ce = D.vertices[3 * te + 2];
        C.positions.push((N[0] * ie + N[1] * le + N[2] * ce + N[3]) * ee, (N[4] * ie + N[5] * le + N[6] * ce + N[7]) * ee, (N[8] * ie + N[9] * le + N[10] * ce + N[11]) * ee);
      }
  }, k = d.build !== void 0 ? [...d.build.matchAll(new RegExp(`<item\\b(${Vn})>`, "gi"))].map((b) => ({ objectId: pt(b[1], "objectid") ?? "", path: d.pathAttribute ? pt(b[1], d.pathAttribute) : void 0, transform: co(pt(b[1], "transform")) })) : [...d.objects.keys()].map((b) => ({ objectId: b, path: void 0, transform: co(void 0) }));
  for (const b of k) {
    const N = { name: (b.path ? c(b.path) : d).objects.get(b.objectId)?.name?.trim() || h`Object ${b.objectId}`, positions: [], indices: [], ...b.path ? {} : { objectId: b.objectId } };
    E(b.objectId, b.path, b.transform, N, 0), x.push(N);
  }
  return li(x, "3MF");
}
const gt = 1e-3, im = 1e-3, cr = 1e-6, lo = 1e-9, uo = 1e-12, am = 1e-6, fo = 1e-9, Tt = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), ls = (e, t) => {
  const s = e.trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || t;
  return /^[a-zA-Z_]/.test(s) ? s : `_${s}`;
}, mt = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : e;
  return Number(t.toFixed(9)).toString();
}, Jn = (e) => `${mt(e[0])} ${mt(e[1])} ${mt(e[2])}`;
function cm(e) {
  const t = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());
  return t ? `${mt(parseInt(t[1], 16) / 255)} ${mt(parseInt(t[2], 16) / 255)} ${mt(parseInt(t[3], 16) / 255)} 1` : "0.8 0.8 0.8 1";
}
function lm(e, t) {
  const n = e.indices.length / 3, s = new Uint8Array(84 + n * 50), r = new DataView(s.buffer);
  s.set(new TextEncoder().encode("CrispCAD URDF | metres")), r.setUint32(80, n, !0);
  const o = e.positions, i = e.indices, a = t[0], c = t[1], d = t[2];
  let x = 84;
  for (let w = 0; w < i.length; w += 3) {
    const E = i[w] * 3, k = i[w + 1] * 3, b = i[w + 2] * 3, P = o[E] * gt - a, N = o[E + 1] * gt - c, C = o[E + 2] * gt - d, _ = o[k] * gt - a, B = o[k + 1] * gt - c, A = o[k + 2] * gt - d, D = o[b] * gt - a, Z = o[b + 1] * gt - c, ee = o[b + 2] * gt - d, H = _ - P, W = B - N, X = A - C, te = D - P, ie = Z - N, le = ee - C, ce = W * le - X * ie, ue = X * te - H * le, l = H * ie - W * te, p = Math.hypot(ce, ue, l) || 1;
    r.setFloat32(x, ce / p, !0), r.setFloat32(x + 4, ue / p, !0), r.setFloat32(x + 8, l / p, !0), r.setFloat32(x + 12, P, !0), r.setFloat32(x + 16, N, !0), r.setFloat32(x + 20, C, !0), r.setFloat32(x + 24, _, !0), r.setFloat32(x + 28, B, !0), r.setFloat32(x + 32, A, !0), r.setFloat32(x + 36, D, !0), r.setFloat32(x + 40, Z, !0), r.setFloat32(x + 44, ee, !0), x += 50;
  }
  return s;
}
const um = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
};
function fm(e, t, n = {}) {
  const s = t.filter((ue) => !ue.reference && !ue.hole && ue.indices.length > 0);
  if (!s.length)
    throw new Error(h("The design has no solid triangles to export"));
  const r = ls(n.name ?? e.title ?? "robot", "robot"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = an().densityKgM3, a = /* @__PURE__ */ new Set(["world"]), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const ue of s) {
    d.set(ue.id, ue);
    const l = ls(ue.name || ue.id, "link");
    let p = l, f = 2;
    for (; a.has(p); )
      p = `${l}_${f++}`;
    a.add(p), c.set(ue.id, p);
  }
  const x = (e.joints ?? []).filter((ue) => d.has(ue.bodyA) && d.has(ue.bodyB)), w = /* @__PURE__ */ new Map();
  for (const ue of s)
    w.set(ue.id, []);
  for (const ue of x)
    w.get(ue.bodyA).push({ joint: ue, other: ue.bodyB, reversed: !1 }), w.get(ue.bodyB).push({ joint: ue, other: ue.bodyA, reversed: !0 });
  const E = [...s].sort((ue, l) => {
    const p = e.nodes[ue.id]?.physics?.motion === "static" ? 0 : 1, f = e.nodes[l.id]?.physics?.motion === "static" ? 0 : 1;
    return p - f;
  }).map((ue) => ue.id), k = /* @__PURE__ */ new Set(), b = [], P = [], N = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), _ = (ue, l) => {
    const p = e.nodes[ue.bodyA], f = e.nodes[ue.bodyB], u = l ? f : p, y = l ? ue.anchorB : ue.anchorA, $ = l ? ue.axisB : ue.axisA, T = u ? Fn(y, u.transform) : y, q = u ? Zt($, u.transform.rotation) : $, F = um(l ? [-q[0], -q[1], -q[2]] : q);
    return {
      anchorM: [T[0] * gt, T[1] * gt, T[2] * gt],
      axisWorld: F
    };
  };
  for (const ue of E) {
    if (k.has(ue))
      continue;
    k.add(ue), b.push(ue), C.set(ue, [0, 0, 0]);
    const l = [ue];
    for (; l.length; ) {
      const p = l.shift();
      for (const f of w.get(p) ?? []) {
        if (k.has(f.other))
          continue;
        k.add(f.other), N.add(f.joint.id);
        const { anchorM: u, axisWorld: y } = _(f.joint, f.reversed);
        C.set(f.other, u), P.push({
          joint: f.joint,
          parentId: p,
          childId: f.other,
          reversed: f.reversed,
          anchorM: u,
          axisWorld: y
        }), l.push(f.other);
      }
    }
  }
  const B = x.filter((ue) => !N.has(ue.id)).map((ue) => ue.id), A = Qo(s), D = new Map(A.map((ue) => [ue.id, ue])), Z = {}, ee = [], H = ['<?xml version="1.0" encoding="UTF-8"?>'];
  if (n.credits?.length)
    for (const ue of n.credits)
      H.push(`<!-- ${ue.replace(/--/g, "- -")} -->`);
  B.length && H.push(`<!-- Note: URDF is a kinematic tree; closed-loop joints omitted: ${B.map((ue) => ue.replace(/--/g, "- -")).join(", ")} -->`), H.push(`<robot name="${Tt(r)}">`);
  const W = b.length > 1;
  W && H.push('  <link name="world"/>');
  let X = 0;
  for (const ue of s) {
    const l = c.get(ue.id), p = C.get(ue.id) ?? [0, 0, 0], f = `${o}/${l}.stl`;
    Z[f] = lm(ue, p);
    const u = e.nodes[ue.id], y = u?.physics?.densityKgM3 ?? i, $ = u?.physics?.massOverride, T = D.get(ue.id), q = T ? ei(T, y) : null, F = q ? Math.max(lo, Math.abs(q.massG) * im) : lo, G = $?.massKg !== void 0 ? Math.max(lo, $.massKg) : F;
    X += G;
    const K = $?.centerOfMassMm && u ? Fn($.centerOfMassMm, u.transform) : q ? q.centroidMm : null, re = K ? [
      K[0] * gt - p[0],
      K[1] * gt - p[1],
      K[2] * gt - p[2]
    ] : [0, 0, 0];
    let J = q?.inertiaKgMm2;
    if ($?.inertiaKgMm2 && u) {
      const [de, U, fe] = $.inertiaKgMm2, be = Zt([1, 0, 0], u.transform.rotation), ge = Zt([0, 1, 0], u.transform.rotation), xe = Zt([0, 0, 1], u.transform.rotation);
      J = [0, 1, 2].map((De) => [0, 1, 2].map((Ae) => be[De] * de * be[Ae] + ge[De] * U * ge[Ae] + xe[De] * fe * xe[Ae]));
    } else if ($?.massKg !== void 0 && J && F > 0) {
      const de = G / F;
      J = J.map((U) => U.map((fe) => fe * de));
    }
    const ae = Math.max(uo, (J?.[0]?.[0] ?? 0) * cr), pe = Math.max(uo, (J?.[1]?.[1] ?? 0) * cr), ve = Math.max(uo, (J?.[2]?.[2] ?? 0) * cr), Ie = (J?.[0]?.[1] ?? 0) * cr, L = (J?.[0]?.[2] ?? 0) * cr, R = (J?.[1]?.[2] ?? 0) * cr;
    H.push(`  <link name="${Tt(l)}">`), H.push("    <inertial>"), H.push(`      <origin xyz="${Jn(re)}" rpy="0 0 0"/>`), H.push(`      <mass value="${mt(G)}"/>`), H.push(`      <inertia ixx="${mt(ae)}" ixy="${mt(Ie)}" ixz="${mt(L)}" iyy="${mt(pe)}" iyz="${mt(R)}" izz="${mt(ve)}"/>`), H.push("    </inertial>"), H.push("    <visual>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push(`      <material name="${Tt(l)}_mat"><color rgba="${cm(ue.color)}"/></material>`), H.push("    </visual>");
    const z = u?.physics?.collisionMode ?? "compound";
    if (z === "box") {
      const de = [
        (ue.bounds.min[0] + ue.bounds.max[0]) * 0.5 * gt - p[0],
        (ue.bounds.min[1] + ue.bounds.max[1]) * 0.5 * gt - p[1],
        (ue.bounds.min[2] + ue.bounds.max[2]) * 0.5 * gt - p[2]
      ], U = [
        Math.max(1e-6, (ue.bounds.max[0] - ue.bounds.min[0]) * gt),
        Math.max(1e-6, (ue.bounds.max[1] - ue.bounds.min[1]) * gt),
        Math.max(1e-6, (ue.bounds.max[2] - ue.bounds.min[2]) * gt)
      ];
      H.push("    <collision>"), H.push(`      <origin xyz="${Jn(de)}" rpy="0 0 0"/>`), H.push(`      <geometry><box size="${Jn(U)}"/></geometry>`), H.push("    </collision>");
    } else z !== "none" && (H.push("    <collision>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push("    </collision>"));
    H.push("  </link>"), ee.push({ id: ue.id, linkName: l, meshFile: f, massKg: G, originM: p });
  }
  const te = /* @__PURE__ */ new Set(), ie = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Map();
  for (const ue of P) {
    const l = ls(ue.joint.id, "joint");
    let p = l, f = 2;
    for (; te.has(p); )
      p = `${l}_${f++}`;
    te.add(p), ie.set(ue.joint.id, p), le.set(ue.joint.id, ue.reversed);
  }
  const ce = [];
  if (W)
    for (const ue of b) {
      const l = c.get(ue), p = ls(`world_to_${l}`, "world_joint");
      H.push(`  <joint name="${Tt(p)}" type="fixed">`), H.push('    <parent link="world"/>'), H.push(`    <child link="${Tt(l)}"/>`), H.push('    <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push("  </joint>"), ce.push({ id: p, urdfName: p, type: "fixed", parent: "world", child: l });
    }
  for (const ue of P) {
    const { joint: l, parentId: p, childId: f, reversed: u, anchorM: y, axisWorld: $ } = ue, T = c.get(p), q = c.get(f), F = C.get(p) ?? [0, 0, 0], G = [
      y[0] - F[0],
      y[1] - F[1],
      y[2] - F[2]
    ], K = ie.get(l.id);
    if (l.kind === "pivot") {
      const ae = `${K}_pivot_x`, pe = `${K}_pivot_y`;
      for (const R of [ae, pe])
        H.push(`  <link name="${Tt(R)}">`), H.push("    <inertial>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <mass value="${mt(am)}"/>`), H.push(`      <inertia ixx="${mt(fo)}" ixy="0" ixz="0" iyy="${mt(fo)}" iyz="0" izz="${mt(fo)}"/>`), H.push("    </inertial>"), H.push("  </link>");
      const ve = [
        [`${K}_rx`, T, ae, G, [1, 0, 0]],
        [`${K}_ry`, ae, pe, [0, 0, 0], [0, 1, 0]],
        [`${K}_rz`, pe, q, [0, 0, 0], [0, 0, 1]]
      ], Ie = l.coneAngle !== void 0, L = Ie ? "revolute" : "continuous";
      for (const [R, z, de, U, fe] of ve)
        H.push(`  <joint name="${Tt(R)}" type="${L}">`), H.push(`    <parent link="${Tt(z)}"/>`), H.push(`    <child link="${Tt(de)}"/>`), H.push(`    <origin xyz="${Jn(U)}" rpy="0 0 0"/>`), H.push(`    <axis xyz="${Jn(fe)}"/>`), Ie ? H.push(`    <limit lower="${mt(-l.coneAngle)}" upper="${mt(l.coneAngle)}" effort="10" velocity="6"/>`) : H.push('    <limit effort="10" velocity="6"/>'), H.push("  </joint>");
      ce.push({ id: l.id, urdfName: K, type: "pivot-3dof", parent: T, child: q });
      continue;
    }
    const re = l.limits ? u ? [-l.limits[1], -l.limits[0]] : l.limits : void 0;
    let J;
    if (l.kind === "fixed" ? J = "fixed" : l.kind === "slider" ? J = "prismatic" : J = re ? "revolute" : "continuous", H.push(`  <joint name="${Tt(K)}" type="${J}">`), H.push(`    <parent link="${Tt(T)}"/>`), H.push(`    <child link="${Tt(q)}"/>`), H.push(`    <origin xyz="${Jn(G)}" rpy="0 0 0"/>`), J !== "fixed" && H.push(`    <axis xyz="${Jn($)}"/>`), J === "revolute" && re)
      H.push(`    <limit lower="${mt(re[0])}" upper="${mt(re[1])}" effort="10" velocity="6"/>`);
    else if (J === "continuous")
      H.push('    <limit effort="10" velocity="6"/>');
    else if (J === "prismatic") {
      const ae = (re ? re[0] : -1e3) * gt, pe = (re ? re[1] : 1e3) * gt;
      H.push(`    <limit lower="${mt(ae)}" upper="${mt(pe)}" effort="50" velocity="1"/>`);
    }
    if (l.gearMesh && ie.has(l.gearMesh.joint)) {
      const ae = ie.get(l.gearMesh.joint), pe = u !== !!le.get(l.gearMesh.joint) ? -1 : 1, ve = l.gearMesh.ratio * pe;
      H.push(`    <mimic joint="${Tt(ae)}" multiplier="${mt(ve)}" offset="0"/>`);
    }
    H.push("  </joint>"), ce.push({ id: l.id, urdfName: K, type: J, parent: T, child: q });
  }
  return H.push("</robot>"), {
    urdf: `${H.join(`
`)}
`,
    meshes: Z,
    report: {
      robotName: r,
      links: ee,
      joints: ce,
      omittedLoopJoints: B,
      totalMassKg: X
    }
  };
}
function Tp(e, t, n = {}) {
  const { urdf: s, meshes: r, report: o } = fm(e, t, n), i = {
    [`${o.robotName}.urdf`]: Qt(s),
    ...r
  }, a = Mr(i);
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(h("The URDF archive exceeds 64 MiB; no export was delivered."));
  return { bytes: a, report: o };
}
const bt = 1e-3, dm = 1e-3, lr = 1e-6, ho = 1e-9, mo = 1e-12;
function He(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Or(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function Wa(e, t) {
  let n = e, s = 2;
  for (; t.has(n); )
    n = `${e}_${s++}`;
  return t.add(n), n;
}
function jt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Tn(e) {
  return e.map(jt).join(" ");
}
function hm(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16), s = (n >> 16 & 255) / 255, r = (n >> 8 & 255) / 255, o = (n & 255) / 255;
  return `${jt(s)} ${jt(r)} ${jt(o)} 1`;
}
function mm(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function pm(e, t) {
  const { positions: n, indices: s } = e, r = Math.floor(s.length / 3), o = new ArrayBuffer(84 + r * 50), i = new DataView(o), a = new TextEncoder().encode(`CrispCAD MJCF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(o, 0, a.length).set(a), i.setUint32(80, r, !0);
  let c = 84;
  for (let d = 0; d < s.length; d += 3) {
    const x = s[d] * 3, w = s[d + 1] * 3, E = s[d + 2] * 3, k = n[x] * bt - t[0], b = n[x + 1] * bt - t[1], P = n[x + 2] * bt - t[2], N = n[w] * bt - t[0], C = n[w + 1] * bt - t[1], _ = n[w + 2] * bt - t[2], B = n[E] * bt - t[0], A = n[E + 1] * bt - t[1], D = n[E + 2] * bt - t[2], Z = N - k, ee = C - b, H = _ - P, W = B - k, X = A - b, te = D - P;
    let ie = ee * te - H * X, le = H * W - Z * te, ce = Z * X - ee * W;
    const ue = Math.hypot(ie, le, ce);
    ue > 0 ? (ie /= ue, le /= ue, ce /= ue) : (ie = 0, le = 0, ce = 0), i.setFloat32(c, ie, !0), c += 4, i.setFloat32(c, le, !0), c += 4, i.setFloat32(c, ce, !0), c += 4, i.setFloat32(c, k, !0), c += 4, i.setFloat32(c, b, !0), c += 4, i.setFloat32(c, P, !0), c += 4, i.setFloat32(c, N, !0), c += 4, i.setFloat32(c, C, !0), c += 4, i.setFloat32(c, _, !0), c += 4, i.setFloat32(c, B, !0), c += 4, i.setFloat32(c, A, !0), c += 4, i.setFloat32(c, D, !0), c += 4, i.setUint16(c, 0, !0), c += 2;
  }
  return new Uint8Array(o);
}
function gm(e, t, n = {}) {
  const s = t.filter(($) => !$.reference && !$.hole && $.indices.length > 0);
  if (!s.length)
    throw new Error(h("There are no solid bodies to export"));
  const r = Or(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = Wf(e), a = new Map(s.map(($) => [$.id, $])), c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
  for (const $ of s)
    d.set($.id, Wa(Or($.name, `body_${$.id.slice(0, 6)}`), c));
  const x = (e.joints ?? []).filter(($) => a.has($.bodyA) && a.has($.bodyB)), w = /* @__PURE__ */ new Map();
  for (const $ of s)
    w.set($.id, []);
  for (const $ of x)
    w.get($.bodyA).push($), w.get($.bodyB).push($);
  const E = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Set(), P = [], N = [], C = ($) => e.nodes[$]?.physics?.motion === "static", _ = [...s.map(($) => $.id)].sort(($, T) => Number(C(T)) - Number(C($))), B = ($, T) => {
    const q = T ? $.bodyB : $.bodyA, F = e.nodes[q], G = T ? $.anchorB : $.anchorA, K = T ? $.axisB : $.axisA, re = F ? Fn(G, F.transform) : G, J = F ? Zt(K, F.transform.rotation) : K, ae = mm(T ? [-J[0], -J[1], -J[2]] : J);
    return {
      anchorWorldM: [re[0] * bt, re[1] * bt, re[2] * bt],
      axisWorld: ae
    };
  };
  for (const $ of _) {
    if (E.has($))
      continue;
    E.add($), N.push($);
    const T = [$];
    for (; T.length; ) {
      const q = T.shift();
      for (const F of w.get(q) ?? []) {
        if (b.has(F.id))
          continue;
        const G = F.bodyA === q ? F.bodyB : F.bodyA;
        if (E.has(G))
          continue;
        E.add(G), b.add(F.id);
        const K = F.bodyB === q, { anchorWorldM: re, axisWorld: J } = B(F, K), ae = k.get(q) ?? [];
        ae.push({ joint: F, parentId: q, childId: G, flipped: K, anchorWorldM: re, axisWorld: J }), k.set(q, ae), T.push(G);
      }
    }
  }
  for (const $ of x)
    b.has($.id) || P.push($);
  const A = /* @__PURE__ */ new Map();
  for (const $ of N) {
    A.set($, [0, 0, 0]);
    const T = [$];
    for (; T.length; ) {
      const q = T.pop();
      for (const F of k.get(q) ?? [])
        A.set(F.childId, F.anchorWorldM), T.push(F.childId);
    }
  }
  const D = Qo(s), Z = new Map(D.map(($) => [$.id, $])), ee = an().densityKgM3, H = {}, W = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Map(), te = [];
  let ie = 0;
  const le = ['<?xml version="1.0" encoding="utf-8"?>'];
  le.push("<!-- Generated by CrispCAD (MJCF / MuJoCo XML) -->");
  for (const $ of n.credits ?? [])
    le.push(`<!-- ${$.replace(/--/g, "- -")} -->`);
  le.push(`<mujoco model="${He(r)}">`), le.push(`  <compiler angle="radian" meshdir="${He(o)}" autolimits="true"/>`), le.push(`  <option gravity="${Tn(i.gravity)}" timestep="0.005"/>`), le.push("  <asset>");
  for (const $ of s) {
    const T = d.get($.id), q = A.get($.id) ?? [0, 0, 0], F = `${T}.stl`;
    H[`${o}/${F}`] = pm($, q), le.push(`    <mesh name="${He(T)}_mesh" file="${He(F)}"/>`);
  }
  le.push("  </asset>");
  const ce = ($, T, q, F) => {
    const G = a.get($), K = e.nodes[$], re = d.get($), J = A.get($) ?? [0, 0, 0], ae = [
      J[0] - T[0],
      J[1] - T[1],
      J[2] - T[2]
    ];
    if (le.push(`${F}<body name="${He(re)}" pos="${Tn(ae)}">`), !q)
      C($) || le.push(`${F}  <freejoint name="${He(re)}_free"/>`);
    else if (q.joint.kind !== "fixed") {
      const Le = q.joint, We = Wa(Or(Le.control?.port ? `joint_${Le.control.port}` : `${Le.kind}_${re}`, `joint_${Le.id.slice(0, 6)}`), W);
      X.set(Le.id, We);
      const $t = Le.kind === "hinge" ? "hinge" : Le.kind === "slider" ? "slide" : "ball", Mt = [`name="${He(We)}"`, `type="${$t}"`, 'pos="0 0 0"'];
      if ($t !== "ball" && Mt.push(`axis="${Tn(q.axisWorld)}"`), Le.limits && (Le.kind === "hinge" || Le.kind === "slider")) {
        const st = Le.kind === "slider" ? bt : 1, [en, tn] = q.flipped ? [-Le.limits[1] * st, -Le.limits[0] * st] : [Le.limits[0] * st, Le.limits[1] * st];
        Mt.push('limited="true"', `range="${jt(en)} ${jt(tn)}"`);
      } else Le.kind === "pivot" && Le.coneAngle !== void 0 && Mt.push('limited="true"', `range="0 ${jt(Le.coneAngle)}"`);
      if (Le.spring && (Le.spring.stiffness > 0 && Mt.push(`stiffness="${jt(Le.spring.stiffness)}"`), Le.spring.damping > 0 && Mt.push(`damping="${jt(Le.spring.damping)}"`), Le.spring.rest !== void 0)) {
        const st = (Le.kind === "slider" ? Le.spring.rest * bt : Le.spring.rest) * (q.flipped ? -1 : 1);
        Mt.push(`springref="${jt(st)}"`);
      }
      if (le.push(`${F}  <joint ${Mt.join(" ")}/>`), Le.drive) {
        const st = jt(Le.drive.maxEffort);
        Le.drive.mode === "position" ? te.push(`    <position name="${He(We)}_act" joint="${He(We)}" kp="20" forcerange="-${st} ${st}"/>`) : Le.drive.mode === "velocity" ? te.push(`    <velocity name="${He(We)}_act" joint="${He(We)}" kv="5" forcerange="-${st} ${st}"/>`) : te.push(`    <motor name="${He(We)}_act" joint="${He(We)}" ctrlrange="-${st} ${st}" forcerange="-${st} ${st}"/>`);
      } else if (Le.control?.port) {
        const st = Le.kind === "slider" ? "10" : "1";
        te.push(`    <velocity name="${He(We)}_motor" joint="${He(We)}" kv="5" forcerange="-${st} ${st}"/>`);
      }
    }
    const pe = K?.physics?.densityKgM3 ?? ee, ve = K?.physics?.massOverride, Ie = Z.get($), L = Ie ? ei(Ie, pe) : null, R = L ? Math.max(ho, Math.abs(L.massG) * dm) : ho, z = ve?.massKg !== void 0 ? Math.max(ho, ve.massKg) : R;
    ie += z;
    const de = ve?.centerOfMassMm && K ? Fn(ve.centerOfMassMm, K.transform) : L ? L.centroidMm : null, U = de ? [de[0] * bt - J[0], de[1] * bt - J[1], de[2] * bt - J[2]] : [0, 0, 0];
    let fe = L?.inertiaKgMm2;
    if (ve?.inertiaKgMm2 && K) {
      const [Le, We, $t] = ve.inertiaKgMm2, Mt = Zt([1, 0, 0], K.transform.rotation), st = Zt([0, 1, 0], K.transform.rotation), en = Zt([0, 0, 1], K.transform.rotation);
      fe = [0, 1, 2].map((tn) => [0, 1, 2].map((Cn) => Mt[tn] * Le * Mt[Cn] + st[tn] * We * st[Cn] + en[tn] * $t * en[Cn]));
    } else if (ve?.massKg !== void 0 && fe && R > 0) {
      const Le = z / R;
      fe = fe.map((We) => We.map(($t) => $t * Le));
    }
    const be = Math.max(mo, (fe?.[0]?.[0] ?? 0) * lr), ge = Math.max(mo, (fe?.[1]?.[1] ?? 0) * lr), xe = Math.max(mo, (fe?.[2]?.[2] ?? 0) * lr), De = (fe?.[0]?.[1] ?? 0) * lr, Ae = (fe?.[0]?.[2] ?? 0) * lr, _e = (fe?.[1]?.[2] ?? 0) * lr;
    le.push(`${F}  <inertial pos="${Tn(U)}" mass="${jt(z)}" fullinertia="${Tn([be, ge, xe, De, Ae, _e])}"/>`);
    const Ve = K?.physics?.collisionMode ?? "compound", qe = K?.physics?.friction ?? an().friction, Qe = hm(G.color);
    if (Ve === "none")
      le.push(`${F}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
    else if (Ve === "box") {
      le.push(`${F}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
      const Le = [
        (G.bounds.min[0] + G.bounds.max[0]) * 0.5 * bt - J[0],
        (G.bounds.min[1] + G.bounds.max[1]) * 0.5 * bt - J[1],
        (G.bounds.min[2] + G.bounds.max[2]) * 0.5 * bt - J[2]
      ], We = [
        Math.max(1e-5, (G.bounds.max[0] - G.bounds.min[0]) * 0.5 * bt),
        Math.max(1e-5, (G.bounds.max[1] - G.bounds.min[1]) * 0.5 * bt),
        Math.max(1e-5, (G.bounds.max[2] - G.bounds.min[2]) * 0.5 * bt)
      ];
      le.push(`${F}  <geom name="${He(re)}_col" type="box" pos="${Tn(Le)}" size="${Tn(We)}" friction="${jt(qe)} 0.005 0.0001" rgba="0 0 0 0"/>`);
    } else
      le.push(`${F}  <geom name="${He(re)}_geom" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" friction="${jt(qe)} 0.005 0.0001"/>`);
    for (const Le of k.get($) ?? [])
      ce(Le.childId, J, Le, `${F}  `);
    le.push(`${F}</body>`);
  };
  le.push("  <worldbody>"), i.ground !== !1 && le.push(`    <geom name="ground" type="plane" pos="0 0 0" size="2 2 0.01" friction="${jt(i.groundFriction)} 0.005 0.0001" rgba="0.85 0.87 0.9 1"/>`);
  for (const $ of N)
    ce($, [0, 0, 0], void 0, "    ");
  le.push("  </worldbody>");
  const ue = /* @__PURE__ */ new Set(), l = [], p = ($, T) => {
    if ($ === T || !d.has($) || !d.has(T))
      return;
    const q = $ < T ? `${$}\0${T}` : `${T}\0${$}`;
    ue.has(q) || (ue.add(q), l.push(`    <exclude body1="${He(d.get($))}" body2="${He(d.get(T))}"/>`));
  };
  for (const [$, T] of i.collisionExclusions ?? [])
    p($, T);
  for (const $ of x)
    ($.collideConnected === !1 || i.ignoreJointedCollisions === !0 && $.collideConnected !== !0) && p($.bodyA, $.bodyB);
  l.length && (le.push("  <contact>"), le.push(...l), le.push("  </contact>"));
  const f = [], u = [], y = [];
  for (const $ of P) {
    const T = d.get($.bodyA), q = d.get($.bodyB), F = `loop_${Or($.id, "joint")}`;
    if (u.push($.id), $.kind === "fixed")
      f.push(`    <weld name="${He(F)}" body1="${He(T)}" body2="${He(q)}"/>`);
    else {
      const { anchorWorldM: G } = B($, !1), K = A.get($.bodyA) ?? [0, 0, 0], re = [
        G[0] - K[0],
        G[1] - K[1],
        G[2] - K[2]
      ];
      f.push(`    <connect name="${He(F)}" body1="${He(T)}" body2="${He(q)}" anchor="${Tn(re)}"/>`);
    }
  }
  for (const $ of x) {
    if ($.kind !== "hinge" || !$.gearMesh)
      continue;
    const T = X.get($.id), q = X.get($.gearMesh.joint);
    if (!T || !q)
      continue;
    const F = `gear_${Or($.id, "pair")}`;
    y.push($.id), f.push(`    <joint name="${He(F)}" joint1="${He(q)}" joint2="${He(T)}" polycoef="0 ${jt($.gearMesh.ratio)} 0 0 0"/>`);
  }
  return f.length && (le.push("  <equality>"), le.push(...f), le.push("  </equality>")), te.length && (le.push("  <actuator>"), le.push(...te), le.push("  </actuator>")), le.push("</mujoco>"), {
    xml: `${le.join(`
`)}
`,
    meshes: H,
    report: {
      modelName: r,
      bodyCount: s.length,
      treeJointCount: b.size,
      loopEqualityConstraints: u,
      gearEqualityConstraints: y,
      actuatorCount: te.length,
      contactExclusionCount: l.length,
      totalMassKg: ie
    }
  };
}
function _p(e, t, n = {}) {
  const { xml: s, meshes: r, report: o } = gm(e, t, n), i = { [`${o.modelName}.xml`]: Qt(s) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: Mr(i, { level: 6 }), report: o };
}
const yt = 1e-3, bm = 1e-3, ur = 1e-6, po = 1e-9, go = 1e-12;
function Gt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function bo(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function Xa(e, t) {
  let n = e, s = 2;
  for (; t.has(n); )
    n = `${e}_${s++}`;
  return t.add(n), n;
}
function xt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function jr(e) {
  return e.map(xt).join(" ");
}
function ym(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16);
  return `${xt((n >> 16 & 255) / 255)} ${xt((n >> 8 & 255) / 255)} ${xt((n & 255) / 255)} 1`;
}
function wm(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function xm(e) {
  const { positions: t, indices: n } = e, s = Math.floor(n.length / 3), r = new ArrayBuffer(84 + s * 50), o = new DataView(r), i = new TextEncoder().encode(`CrispCAD SDF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(r, 0, i.length).set(i), o.setUint32(80, s, !0);
  let a = 84;
  for (let c = 0; c < n.length; c += 3) {
    const d = n[c] * 3, x = n[c + 1] * 3, w = n[c + 2] * 3, E = t[d] * yt, k = t[d + 1] * yt, b = t[d + 2] * yt, P = t[x] * yt, N = t[x + 1] * yt, C = t[x + 2] * yt, _ = t[w] * yt, B = t[w + 1] * yt, A = t[w + 2] * yt, D = P - E, Z = N - k, ee = C - b, H = _ - E, W = B - k, X = A - b;
    let te = Z * X - ee * W, ie = ee * H - D * X, le = D * W - Z * H;
    const ce = Math.hypot(te, ie, le);
    ce > 0 ? (te /= ce, ie /= ce, le /= ce) : (te = 0, ie = 0, le = 0), o.setFloat32(a, te, !0), a += 4, o.setFloat32(a, ie, !0), a += 4, o.setFloat32(a, le, !0), a += 4, o.setFloat32(a, E, !0), a += 4, o.setFloat32(a, k, !0), a += 4, o.setFloat32(a, b, !0), a += 4, o.setFloat32(a, P, !0), a += 4, o.setFloat32(a, N, !0), a += 4, o.setFloat32(a, C, !0), a += 4, o.setFloat32(a, _, !0), a += 4, o.setFloat32(a, B, !0), a += 4, o.setFloat32(a, A, !0), a += 4, o.setUint16(a, 0, !0), a += 2;
  }
  return new Uint8Array(r);
}
function Mm(e, t, n = {}) {
  const s = t.filter((C) => !C.reference && !C.hole && C.indices.length > 0);
  if (!s.length)
    throw new Error(h("There are no solid bodies to export"));
  const r = bo(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = new Map(s.map((C) => [C.id, C])), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const C of s)
    c.set(C.id, Xa(bo(C.name, `link_${C.id.slice(0, 6)}`), a));
  const d = Qo(s), x = new Map(d.map((C) => [C.id, C])), w = an().densityKgM3, E = {};
  let k = 0;
  const b = ['<?xml version="1.0" encoding="utf-8"?>'];
  b.push("<!-- Generated by CrispCAD (SDFormat 1.9) -->");
  for (const C of n.credits ?? [])
    b.push(`<!-- ${C.replace(/--/g, "- -")} -->`);
  b.push('<sdf version="1.9">'), b.push(`  <model name="${Gt(r)}">`);
  for (const C of s) {
    const _ = c.get(C.id), B = e.nodes[C.id], A = `${o}/${_}.stl`;
    E[A] = xm(C);
    const D = B?.physics?.densityKgM3 ?? w, Z = B?.physics?.massOverride, ee = x.get(C.id), H = ee ? ei(ee, D) : null, W = H ? Math.max(po, Math.abs(H.massG) * bm) : po, X = Z?.massKg !== void 0 ? Math.max(po, Z.massKg) : W;
    k += X;
    const te = Z?.centerOfMassMm && B ? Fn(Z.centerOfMassMm, B.transform) : H ? H.centroidMm : null, ie = te ? [te[0] * yt, te[1] * yt, te[2] * yt] : [0, 0, 0];
    let le = H?.inertiaKgMm2;
    if (Z?.inertiaKgMm2 && B) {
      const [q, F, G] = Z.inertiaKgMm2, K = Zt([1, 0, 0], B.transform.rotation), re = Zt([0, 1, 0], B.transform.rotation), J = Zt([0, 0, 1], B.transform.rotation);
      le = [0, 1, 2].map((ae) => [0, 1, 2].map((pe) => K[ae] * q * K[pe] + re[ae] * F * re[pe] + J[ae] * G * J[pe]));
    } else if (Z?.massKg !== void 0 && le && W > 0) {
      const q = X / W;
      le = le.map((F) => F.map((G) => G * q));
    }
    const ce = Math.max(go, (le?.[0]?.[0] ?? 0) * ur), ue = Math.max(go, (le?.[1]?.[1] ?? 0) * ur), l = Math.max(go, (le?.[2]?.[2] ?? 0) * ur), p = (le?.[0]?.[1] ?? 0) * ur, f = (le?.[0]?.[2] ?? 0) * ur, u = (le?.[1]?.[2] ?? 0) * ur, y = B?.physics?.friction ?? an().friction, $ = B?.physics?.collisionMode ?? "compound", T = ym(C.color);
    if (b.push(`    <link name="${Gt(_)}">`), b.push("      <pose>0 0 0 0 0 0</pose>"), b.push("      <inertial>"), b.push(`        <pose>${jr(ie)} 0 0 0</pose>`), b.push(`        <mass>${xt(X)}</mass>`), b.push("        <inertia>"), b.push(`          <ixx>${xt(ce)}</ixx><ixy>${xt(p)}</ixy><ixz>${xt(f)}</ixz>`), b.push(`          <iyy>${xt(ue)}</iyy><iyz>${xt(u)}</iyz><izz>${xt(l)}</izz>`), b.push("        </inertia>"), b.push("      </inertial>"), b.push(`      <visual name="${Gt(_)}_visual">`), b.push(`        <geometry><mesh><uri>${Gt(A)}</uri></mesh></geometry>`), b.push(`        <material><ambient>${T}</ambient><diffuse>${T}</diffuse></material>`), b.push("      </visual>"), $ === "box") {
      const q = (C.bounds.min[0] + C.bounds.max[0]) * 0.5 * yt, F = (C.bounds.min[1] + C.bounds.max[1]) * 0.5 * yt, G = (C.bounds.min[2] + C.bounds.max[2]) * 0.5 * yt, K = Math.max(1e-6, (C.bounds.max[0] - C.bounds.min[0]) * yt), re = Math.max(1e-6, (C.bounds.max[1] - C.bounds.min[1]) * yt), J = Math.max(1e-6, (C.bounds.max[2] - C.bounds.min[2]) * yt);
      b.push(`      <collision name="${Gt(_)}_collision">`), b.push(`        <pose>${jr([q, F, G])} 0 0 0</pose>`), b.push(`        <geometry><box><size>${jr([K, re, J])}</size></box></geometry>`), b.push(`        <surface><friction><ode><mu>${xt(y)}</mu><mu2>${xt(y)}</mu2></ode></friction></surface>`), b.push("      </collision>");
    } else $ !== "none" && (b.push(`      <collision name="${Gt(_)}_collision">`), b.push(`        <geometry><mesh><uri>${Gt(A)}</uri></mesh></geometry>`), b.push(`        <surface><friction><ode><mu>${xt(y)}</mu><mu2>${xt(y)}</mu2></ode></friction></surface>`), b.push("      </collision>"));
    b.push("    </link>"), B?.physics?.motion === "static" && (b.push(`    <joint name="${Gt(_)}_world_fixed" type="fixed">`), b.push("      <parent>world</parent>"), b.push(`      <child>${Gt(_)}</child>`), b.push("    </joint>"));
  }
  const P = (e.joints ?? []).filter((C) => i.has(C.bodyA) && i.has(C.bodyB)), N = /* @__PURE__ */ new Set();
  for (const C of P) {
    const _ = c.get(C.bodyA), B = c.get(C.bodyB), A = Xa(bo(C.control?.port ? `joint_${C.control.port}` : `${C.kind}_${_}_${B}`, `joint_${C.id.slice(0, 6)}`), N), D = C.kind === "hinge" ? "revolute" : C.kind === "slider" ? "prismatic" : C.kind === "pivot" ? "ball" : "fixed", Z = e.nodes[C.bodyA], ee = Z ? Fn(C.anchorA, Z.transform) : C.anchorA, H = [ee[0] * yt, ee[1] * yt, ee[2] * yt], W = wm(Z ? Zt(C.axisA, Z.transform.rotation) : C.axisA);
    if (b.push(`    <joint name="${Gt(A)}" type="${D}">`), b.push(`      <pose>${jr(H)} 0 0 0</pose>`), b.push(`      <parent>${Gt(_)}</parent>`), b.push(`      <child>${Gt(B)}</child>`), D === "revolute" || D === "prismatic") {
      if (b.push("      <axis>"), b.push(`        <xyz>${jr(W)}</xyz>`), C.limits) {
        const X = C.kind === "slider" ? yt : 1;
        b.push("        <limit>"), b.push(`          <lower>${xt(C.limits[0] * X)}</lower>`), b.push(`          <upper>${xt(C.limits[1] * X)}</upper>`), C.drive && b.push(`          <effort>${xt(C.drive.maxEffort)}</effort>`), b.push("        </limit>");
      }
      if (C.spring) {
        if (b.push("        <dynamics>"), C.spring.damping > 0 && b.push(`          <damping>${xt(C.spring.damping)}</damping>`), C.spring.stiffness > 0 && b.push(`          <spring_stiffness>${xt(C.spring.stiffness)}</spring_stiffness>`), C.spring.rest !== void 0) {
          const X = C.kind === "slider" ? C.spring.rest * yt : C.spring.rest;
          b.push(`          <spring_reference>${xt(X)}</spring_reference>`);
        }
        b.push("        </dynamics>");
      }
      b.push("      </axis>");
    }
    b.push("    </joint>");
  }
  return b.push("  </model>"), b.push("</sdf>"), {
    sdf: `${b.join(`
`)}
`,
    meshes: E,
    report: {
      modelName: r,
      linkCount: s.length,
      jointCount: P.length,
      totalMassKg: k
    }
  };
}
function Pp(e, t, n = {}) {
  const { sdf: s, meshes: r, report: o } = Mm(e, t, n), i = { [`${o.modelName}.sdf`]: Qt(s) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: Mr(i, { level: 6 }), report: o };
}
const gn = 1048576, Rp = Object.freeze({ maxFileBytes: 16 * gn, maxProjectJsonBytes: 16 * gn, maxEntries: 4096, maxExpandedBytes: 64 * gn, maxEntryBytes: 16 * gn, maxRatio: 1e3, maxNodes: 2e3, maxStates: 5001, maxDepth: 16, maxMeshCoordinates: 75e4 }), Ml = Object.freeze({ maxFileBytes: 64 * gn, maxProjectJsonBytes: 64 * gn, maxEntries: 4096, maxExpandedBytes: 256 * gn, maxEntryBytes: 64 * gn, maxRatio: 1e3, maxNodes: 1e4, maxStates: 5001, maxDepth: 32, maxMeshCoordinates: 3e6 }), $m = ["com.layerling.project", "com.sketchforge.project"], yo = 4, Jt = (e) => !!e && typeof e == "object" && !Array.isArray(e), dn = (e, t = 512) => typeof e == "string" && e.length > 0 && e.length <= t, Ze = (e) => {
  throw new Kt(h`The .lyl file is malformed: ${e}.`);
}, km = ["x", "z", "elevation", "rotation", "rotationX", "rotationZ"], vm = ["width", "depth", "height"];
function Sm(e, t = Ml) {
  if (!e.byteLength)
    throw new Kt(h("The .lyl file is empty."));
  if (e.byteLength > t.maxFileBytes)
    throw new Kt(h`The .lyl file is larger than ${Math.floor(t.maxFileBytes / gn)} MiB.`);
  if (e.find((W) => W > 32) === 123)
    throw new Kt(h("This is a plain-JSON layerling prototype file (format version 0). Open it in layerling and save it again to get a current .lyl file."));
  const s = Xf(e, t), r = s.get("project.json") ?? Ze(h("project.json is missing"));
  if (r.size > t.maxProjectJsonBytes)
    throw new Kt(h`project.json in the .lyl file is larger than ${Math.floor(t.maxProjectJsonBytes / gn)} MiB.`);
  let o;
  try {
    o = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(ha(e, r)));
  } catch (W) {
    if (W instanceof Kt)
      throw W;
    Ze(h("project.json is not valid JSON"));
  }
  Jt(o) || Ze(h("project.json is not an object"));
  const i = o;
  if (!$m.includes(i.schema))
    throw new Kt(h`The .lyl file is not a layerling project (schema ${String(i.schema).slice(0, 60)}).`);
  const a = i.formatVersion, c = i.minimumReaderVersion ?? a;
  if ((!Number.isInteger(a) || a < 1 || !Number.isInteger(c) || c < 1) && Ze(h("the format version")), a > yo || c > yo)
    throw new Kt(h`The .lyl file needs a reader for format version ${Math.max(a, c)}; CrispCAD reads versions 1 to ${yo}.`);
  const d = Jt(i.metadata) ? i.metadata : {};
  i.assets !== void 0 && !Array.isArray(i.assets) && Ze(h("the asset list"));
  const x = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map();
  for (const W of i.assets ?? []) {
    (!Jt(W) || !dn(W.id, 200) || !dn(W.kind, 64) || !dn(W.path, 400) || !Number.isInteger(W.byteLength) || W.byteLength < 0 || typeof W.sha256 != "string" || !/^[0-9a-f]{64}$/.test(W.sha256)) && Ze(h("an asset record"));
    const X = W;
    x.has(X.id) && Ze(h`asset ${X.id} is listed twice`), X.path.startsWith("assets/") || Ze(h`asset ${X.id} lies outside assets/`);
    const te = s.get(X.path) ?? Ze(h`asset ${X.id} is missing`);
    te.size !== X.byteLength && Ze(h`asset ${X.id} has the wrong length`), X.kind === "attachment" && a < 3 && Ze(h("attachments in a package older than version 3")), x.set(X.id, X), w.set(X.id, te);
  }
  const E = /* @__PURE__ */ new Map();
  for (const [W, X] of w) {
    const te = ha(e, X);
    Zo(te) !== x.get(W).sha256 && Ze(h`asset ${W} does not match its SHA-256`), (x.get(W).kind === "derived-mesh" || x.get(W).kind === "source") && E.set(W, te);
  }
  const k = (W) => E.get(W) ?? Ze(h`asset ${W} is not geometry`);
  i.attachments !== void 0 && (Array.isArray(i.attachments) || Ze(h("the attachment list")), a < 3 && i.attachments.length && Ze(h("attachments in a package older than version 3"))), (!Array.isArray(i.states) || !i.states.length) && Ze(h("the state list"));
  const b = i.states;
  if (b.length > t.maxStates)
    throw new Kt(h`The .lyl file has more than ${t.maxStates} undo states.`);
  const P = /* @__PURE__ */ new Set();
  for (const W of b)
    (!Jt(W) || !dn(W.id, 200)) && Ze(h("a state")), P.has(W.id) && Ze(h("a state is listed twice")), P.add(W.id);
  let N = i.sceneStateId;
  if (N === void 0 && Jt(i.history) && Array.isArray(i.history.entries) && Number.isInteger(i.history.index)) {
    const W = i.history.entries[i.history.index];
    Jt(W) && (N = W.stateId);
  }
  N === void 0 && b.length === 1 && (N = b[0].id), (!dn(N, 200) || !P.has(N)) && Ze(h("the current state is missing"));
  const C = b.find((W) => W.id === N);
  if ((!Array.isArray(C.nodes) || !Array.isArray(C.rootNodeIds)) && Ze(h("the current state has no nodes")), C.nodes.length > t.maxNodes)
    throw new Kt(h`The .lyl file has more than ${t.maxNodes} objects.`);
  const _ = /* @__PURE__ */ new Map();
  for (const W of C.nodes) {
    (!Jt(W) || !dn(W.nodeId, 1024) || !Jt(W.definition)) && Ze(h("an object node"));
    const X = W, te = X.definition;
    _.has(X.nodeId) && Ze(h`object ${String(X.nodeId).slice(0, 80)} is listed twice`), dn(te.kind, 64) || Ze(h`object ${String(te.name ?? X.nodeId).slice(0, 80)} has no kind`);
    for (const le of km)
      te[le] !== void 0 && (typeof te[le] != "number" || !Number.isFinite(te[le]) || Math.abs(te[le]) > 1e7) && Ze(h`object ${String(te.name ?? X.nodeId).slice(0, 80)} has an invalid ${le}`);
    for (const le of vm)
      (typeof te[le] != "number" || !Number.isFinite(te[le]) || te[le] < 0 || te[le] > 1e7) && Ze(h`object ${String(te.name ?? X.nodeId).slice(0, 80)} has an invalid ${le}`);
    if (X.importedMesh !== void 0) {
      Jt(X.importedMesh) || Ze(h("an imported mesh record"));
      const le = X.importedMesh;
      for (const ce of ["meshAssetId", "sourceAssetId"])
        le[ce] !== void 0 && (!dn(le[ce], 200) || !x.has(le[ce])) && Ze(h`object ${String(te.name ?? X.nodeId).slice(0, 80)} refers to a missing asset`);
    }
    const ie = X.groupedShapeNodeIds ?? [];
    (!Array.isArray(ie) || ie.some((le) => !dn(le, 1024))) && Ze(h("a group member list")), _.set(X.nodeId, { nodeId: X.nodeId, objectType: typeof X.objectType == "string" ? X.objectType : "native", definition: te, ...X.importedMesh ? { importedMesh: X.importedMesh } : {}, children: ie, raw: X });
  }
  const B = C.rootNodeIds;
  B.some((W) => typeof W != "string" || !_.has(W)) && Ze(h("a top-level object is missing")), new Set(B).size !== B.length && Ze(h("a top-level object is listed twice"));
  const A = /* @__PURE__ */ new Map();
  for (const W of _.values())
    for (const X of W.children)
      _.has(X) || Ze(h`group ${String(W.definition.name ?? W.nodeId).slice(0, 80)} has a missing member`), (A.has(X) || B.includes(X)) && Ze(h("an object belongs to two groups")), A.set(X, W.nodeId);
  const D = (W) => {
    let X = 0;
    for (let te = W; te !== void 0 && !(++X > t.maxDepth + 1); te = A.get(te))
      ;
    return X;
  };
  for (const W of _.keys())
    if (D(W) > t.maxDepth)
      throw new Kt(h`Groups in the .lyl file nest deeper than ${t.maxDepth} levels (or form a cycle).`);
  const Z = /* @__PURE__ */ new Set(), ee = (W) => {
    if (!Z.has(W)) {
      Z.add(W);
      for (const X of _.get(W).children)
        ee(X);
    }
  };
  B.forEach((W) => ee(W));
  for (const W of _.keys())
    Z.has(W) || Ze(h("an object belongs to no group and is not top-level"));
  const H = (W) => Array.isArray(W) ? W : [];
  return {
    name: dn(d.projectName, 200) ? d.projectName : "",
    formatVersion: a,
    schema: i.schema,
    ...typeof i.createdWithVersion == "string" ? { createdWithVersion: i.createdWithVersion.slice(0, 40) } : {},
    ...typeof d.units == "string" ? { units: d.units } : {},
    roots: B,
    nodes: _,
    assets: x,
    groups: H(i.groups).filter(Jt),
    features: H(i.features).filter(Jt),
    sketches: H(i.sketches).length,
    exactCad: H(i.exactCad).length,
    attachments: H(i.attachments).length,
    states: b.length,
    workplanes: H(i.workplanes).filter((W) => Jt(W) && W.kind !== "base").length,
    editor: Jt(i.editor) ? i.editor : void 0,
    thumbnail: s.has("thumbnail.png"),
    asset: k
  };
}
const $l = [1, 0, 0, 0, 1, 0, 0, 0, 1], wr = (e, t) => {
  const n = new Array(9).fill(0);
  for (let s = 0; s < 3; s++)
    for (let r = 0; r < 3; r++)
      for (let o = 0; o < 3; o++)
        n[s * 3 + r] += e[s * 3 + o] * t[o * 3 + r];
  return n;
}, Os = (e, t) => [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]], kl = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], vl = (e) => [e[0], e[3], e[6], e[1], e[4], e[7], e[2], e[5], e[8]];
function wo(e, t) {
  const n = t * Math.PI / 180, s = Math.cos(n), r = Math.sin(n);
  return e === "x" ? [1, 0, 0, 0, s, -r, 0, r, s] : e === "y" ? [s, 0, r, 0, 1, 0, -r, 0, s] : [s, -r, 0, r, s, 0, 0, 0, 1];
}
const Jo = [1, 0, 0, 0, 0, -1, 0, 1, 0], Em = (e) => Os(Jo, e), Yn = (e) => Math.abs(e) < 1e-9 ? 0 : Number(e.toFixed(9)), Am = { origin: [0, 0, 0], R: $l, scale: [1, 1, 1] }, nt = (e, t, n = 0) => typeof e[t] == "number" && Number.isFinite(e[t]) ? e[t] : n, Cm = (e) => typeof e.color == "string" && /^#[0-9a-fA-F]{6}$/.test(e.color) ? e.color.toLowerCase() : "#9aa7b4", Im = (e, t) => (typeof e.name == "string" && e.name.trim() ? e.name.trim() : t).replace(/[\u0000-\u001f]/g, " ").slice(0, 150), Om = /* @__PURE__ */ new Set(["id", "name", "kind", "color", "x", "z", "elevation", "size", "width", "depth", "height", "rotation", "rotationX", "rotationZ", "locked", "hidden", "hole", "steps", "segments", "transparent"]), Sl = (e) => e == null || e === !1 || e === 0 || e === "" || Array.isArray(e) && !e.length || typeof e == "object" && e !== null && !Array.isArray(e) && !Object.keys(e).length, Wt = (e, t) => {
  const n = _c(e);
  return Pc({ ...n, values: { ...n.values, ...t } });
}, Mn = 32, jm = {
  box: { keys: ["radius"], build: (e, t, n, s) => ({ node: { kind: "box", size: [t, s, n] } }) },
  cylinder: { keys: [], build: (e, t, n, s, r) => Math.abs(t - s) < 1e-9 ? { node: { kind: "cylinder", radius: t / 2, height: n, segments: 64 } } : r(Wt("ellipse", { width: t, depth: s, height: n, segments: Mn })) },
  ellipse: { keys: [], build: (e, t, n, s, r) => r(Wt("ellipse", { width: t, depth: s, height: n, segments: Mn })) },
  sphere: { keys: [], build: (e, t, n, s) => ({ node: { kind: "sphere", radius: t / 2, segments: 48 }, scale: [1, s / t, n / t] }) },
  cone: { keys: ["topRadius", "baseRadius"], build: (e, t, n, s, r) => {
    const o = nt(e, "baseRadius", t / 2), i = o > 0 ? nt(e, "topRadius", 0) / o * t / 2 : 0, a = i > 1e-9 ? r(Wt("frustum", { bottomDiameter: t, topDiameter: 2 * i, height: n, segments: Mn })) : r(Wt("cone", { diameter: t, height: n, segments: Mn }));
    return a && { ...a, scale: [1, s / t, 1] };
  } },
  halfSphere: { keys: [], build: (e, t, n, s, r) => {
    const o = r(Wt("hemisphere", { radius: t / 2, profileSegments: 16, segments: Mn }));
    return o && { ...o, scale: [1, s / t, n / (t / 2)] };
  } },
  paraboloid: { keys: [], build: (e, t, n, s, r) => {
    const o = r(Wt("paraboloid", { diameter: t, height: n, profileSegments: 16, segments: Mn }));
    return o && { ...o, scale: [1, s / t, 1] };
  } },
  torus: { keys: ["torusTubeRatio"], build: (e, t, n, s, r) => {
    const o = n / 2, i = t / 2 - o;
    if (!(i > o * 0.05))
      return;
    const a = r(Wt("torus", { majorRadius: i, tubeRadius: o, segments: Mn, tubeSegments: 24 }));
    return a && { ...a, scale: [1, s / t, 1] };
  } },
  tube: { keys: ["bevel"], build: (e, t, n, s, r) => {
    const o = nt(e, "bevel", t / 4);
    if (!(o > 0 && o < t / 2))
      return;
    const i = r(Wt("tube", { outerDiameter: t, wallThickness: o, height: n, segments: Mn }));
    return i && { ...i, scale: [1, s / t, 1] };
  } },
  polygon: { keys: ["sides", "polygonRoof"], build: (e, t, n, s, r) => {
    const o = Math.round(nt(e, "sides", 6));
    if (o < 3 || o > 32)
      return;
    const i = r(Wt("polygon", { diameter: 2, height: n, sides: o }));
    if (!i)
      return;
    const a = Array.from({ length: o }, (w, E) => Math.sin(2 * Math.PI * E / o)), c = Array.from({ length: o }, (w, E) => -Math.cos(2 * Math.PI * E / o)), d = Math.max(...a) - Math.min(...a), x = Math.max(...c) - Math.min(...c);
    return { ...i, scale: [t / d, s / x, 1] };
  } },
  pyramid: { keys: ["sides", "topWidth", "topDepth"], build: (e, t, n, s, r) => {
    const o = Math.round(nt(e, "sides", 4)), i = Math.max(0, nt(e, "topWidth", 0)), a = Math.max(0, nt(e, "topDepth", 0));
    if (!(o < 3 || o > 32))
      return o === 4 && i === 0 && a === 0 ? r(Wt("pyramid", { width: t, depth: s, height: n })) : { node: Nm(t, s, n, o, i, a), mesh: !0 };
  } },
  roundRoof: { keys: [], build: (e, t, n, s) => ({ node: Tm(t, s, n, Math.max(12, Math.min(64, Math.round(nt(e, "segments", Mn))))), mesh: !0 }) },
  text: { keys: ["text", "font", "bevel"], build: (e, t, n, s, r) => {
    const o = typeof e.text == "string" ? e.text.replace(/[\u0000-\u001f]/g, " ").trim() : "";
    if (!o || [...o].length > 48)
      return;
    const i = String(e.font ?? "").toLowerCase(), a = /serif/.test(i) ? "serif" : /mono/.test(i) ? "mono" : /block/.test(i) && /^[A-Z0-9 .-]{1,24}$/i.test(o) ? "block" : "sans", c = Math.min(40, Math.max(3, s)), d = Math.min(8, Math.max(0.5, n)), x = _c("text"), w = r(Pc({ ...x, text: o, font: a, values: { ...x.values, textHeight: c, textDepth: d } }));
    return w && { ...w, scale: [1, s / c, n / d] };
  } },
  wedge: { keys: [], build: (e, t, n, s, r) => r(Wt("wedge", { width: t, depth: s, height: n })) },
  // Layerling rounds the upright edges only (topBottomFillet rounds top and bottom, listed if set);
  // CrispCAD's rounded-box rounds every edge, so the body is built as a prism mesh of that outline.
  roundedBox: { keys: ["cornerFillet", "roundedBoxQuality"], build: (e, t, n, s) => ({ node: Dm(t, s, n, Math.min(Math.max(nt(e, "cornerFillet", 0), 0), t / 2, s / 2), Math.max(2, Math.min(32, Math.round(nt(e, "roundedBoxQuality", 8))))), mesh: !0 }) },
  slot: { keys: ["bevel"], build: (e, t, n, s, r) => t >= s ? r(Wt("capsule", { length: t, width: s, height: n, segments: 24 })) : void 0 }
};
function Dm(e, t, n, s, r) {
  const o = [], i = [[e / 2 - s, t / 2 - s, 0], [-e / 2 + s, t / 2 - s, 90], [-e / 2 + s, -t / 2 + s, 180], [e / 2 - s, -t / 2 + s, 270]];
  for (const [w, E, k] of i)
    for (let b = 0; b <= (s > 0 ? r : 0); b++) {
      const P = (k + 90 * b / r) * Math.PI / 180;
      o.push([w + s * Math.cos(P), E + s * Math.sin(P)]);
    }
  const a = [], c = o.length, d = -n / 2, x = n / 2;
  for (let w = 0; w < c; w++) {
    const [E, k] = o[w], [b, P] = o[(w + 1) % c];
    a.push(0, 0, x, E, k, x, b, P, x, 0, 0, d, b, P, d, E, k, d, E, k, d, b, P, d, b, P, x, E, k, d, b, P, x, E, k, x);
  }
  return { kind: "mesh", positions: a.map(Yn), indices: Ds(a) };
}
function Nm(e, t, n, s, r, o) {
  const i = (E, k) => {
    if (s === 4)
      return [[-E, -k], [E, -k], [E, k], [-E, k]];
    const b = Array.from({ length: s }, (D, Z) => [Math.sin(2 * Math.PI * Z / s), -Math.cos(2 * Math.PI * Z / s)]), P = b.map((D) => D[0]), N = b.map((D) => D[1]), C = (Math.min(...P) + Math.max(...P)) / 2, _ = (Math.min(...N) + Math.max(...N)) / 2, B = (Math.max(...P) - Math.min(...P)) / 2 || 1, A = (Math.max(...N) - Math.min(...N)) / 2 || 1;
    return b.map(([D, Z]) => [(D - C) / B * E, (Z - _) / A * k]);
  }, a = i(e / 2, t / 2), c = -n / 2, d = n / 2, x = [], w = r > 1e-9 && o > 1e-9;
  for (let E = 0; E < s; E++) {
    const [k, b] = a[E], [P, N] = a[(E + 1) % s];
    x.push(0, 0, c, P, N, c, k, b, c);
  }
  if (w) {
    const E = i(r / 2, o / 2);
    for (let k = 0; k < s; k++) {
      const [b, P] = a[k], [N, C] = a[(k + 1) % s], [_, B] = E[k], [A, D] = E[(k + 1) % s];
      x.push(b, P, c, N, C, c, A, D, d, b, P, c, A, D, d, _, B, d), x.push(0, 0, d, _, B, d, A, D, d);
    }
  } else
    for (let E = 0; E < s; E++) {
      const [k, b] = a[E], [P, N] = a[(E + 1) % s];
      x.push(k, b, c, P, N, c, 0, 0, d);
    }
  return { kind: "mesh", positions: x.map(Yn), indices: Ds(x) };
}
function Tm(e, t, n, s) {
  const r = Array.from({ length: s + 1 }, (b, P) => {
    const N = Math.PI * P / s;
    return [e / 2 * Math.cos(N), -n / 2 + n * Math.sin(N)];
  }), o = -t / 2, i = t / 2, a = 0, c = [], d = (b, P) => {
    for (let A = 0; A < s; A++) {
      const [D, Z] = r[A], [ee, H] = r[A + 1];
      P ? c.push(0, b, a, ee, b, H, D, b, Z) : c.push(0, b, a, D, b, Z, ee, b, H);
    }
    const [N, C] = r[s], [_, B] = r[0];
    P ? c.push(0, b, a, _, b, B, N, b, C) : c.push(0, b, a, N, b, C, _, b, B);
  };
  d(o, !1), d(i, !0);
  for (let b = 0; b < s; b++) {
    const [P, N] = r[b], [C, _] = r[b + 1];
    c.push(P, o, N, P, i, N, C, i, _, P, o, N, C, i, _, C, o, _);
  }
  const [x, w] = r[0], [E, k] = r[s];
  return c.push(E, o, k, x, i, w, x, o, w, E, o, k, E, i, k, x, i, w), { kind: "mesh", positions: c.map(Yn), indices: Ds(c) };
}
function _m(e, t) {
  const n = [];
  return e === "box" && nt(t, "radius") > 0 && n.push(h("rounded edges")), ["cylinder", "ellipse", "slot"].includes(e) && nt(t, "bevel") > 0 && n.push(h("bevelled edges")), e === "roundedBox" && nt(t, "topBottomFillet") > 0 && n.push(h("rounded top and bottom")), n;
}
function Ct(e, t, n, s = 1) {
  const r = e.get(t) ?? { count: 0, names: [] };
  r.count += s, r.names.length < 5 && n && !r.names.includes(n) && r.names.push(n), e.set(t, r);
}
function Pm(e, t) {
  const n = wr(wr(wo("x", nt(e, "rotationX")), wo("y", nt(e, "rotation"))), wo("z", nt(e, "rotationZ"))), s = t.scale, r = Math.abs(s[0] - s[1]) < 1e-9 && Math.abs(s[1] - s[2]) < 1e-9;
  let o = [nt(e, "width"), nt(e, "height"), nt(e, "depth")], i = !0;
  if (r)
    o = [o[0] * s[0], o[1] * s[0], o[2] * s[0]];
  else if (n.every((d) => Math.abs(d) < 1e-9 || Math.abs(Math.abs(d) - 1) < 1e-9)) {
    const d = vl(n).map(Math.abs), x = Os(d, s);
    o = [o[0] * x[0], o[1] * x[1], o[2] * x[2]];
  } else
    i = !1;
  const a = [nt(e, "x") * s[0], (nt(e, "elevation") + nt(e, "height") / 2) * s[1], nt(e, "z") * s[2]];
  return { centre: kl(t.origin, Os(t.R, a)), R: wr(t.R, n), size: o, scaled: !r || Math.abs(s[0] - 1) > 1e-9, ok: i };
}
function Ha(e, t, n = [1, 1, 1], s = $l) {
  const r = Yo(wr(wr(wr(Jo, t), vl(Jo)), s));
  return { position: Em(e).map(Yn), rotation: r.map(Yn), scale: n.map((o) => Yn(o)) };
}
function Rm(e) {
  if (e.length < 16)
    return;
  const t = new TextDecoder().decode(e.subarray(0, 8));
  if (t !== "LYLMSH1\0" && t !== "SKFMSH1\0")
    return;
  const n = new DataView(e.buffer, e.byteOffset, e.byteLength), s = n.getUint32(8, !0), r = n.getUint32(12, !0);
  if (s % 9 || s === 0 || r !== 0 && r !== s || e.length !== 16 + 8 * (s + r))
    return;
  const o = new Array(s);
  for (let i = 0; i < s; i++) {
    const a = n.getFloat64(16 + 8 * i, !0);
    if (!Number.isFinite(a) || Math.abs(a) > 1e7)
      return;
    o[i] = a;
  }
  return o;
}
function El(e) {
  const t = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (let s = 0; s < e.length; s += 3)
    for (let r = 0; r < 3; r++)
      t[r] = Math.min(t[r], e[s + r]), n[r] = Math.max(n[r], e[s + r]);
  return { min: t, max: n };
}
function Lm(e, t) {
  const n = El(e), s = n.min.map((a, c) => (a + n.max[c]) / 2), r = n.min.map((a, c) => n.max[c] - a), o = [t[0], t[2], t[1]], i = r.map((a, c) => a > 1e-12 ? o[c] / a : 1);
  return e.map((a, c) => Yn((a - s[c % 3]) * i[c % 3]));
}
const Ds = (e) => Array.from({ length: e.length / 3 }, (t, n) => n);
function Fm(e, t) {
  const n = t.importedMesh, s = t.definition, r = typeof n?.meshAssetId == "string" ? n.meshAssetId : void 0, o = typeof n?.sourceAssetId == "string" ? n.sourceAssetId : void 0;
  if (o) {
    const i = e.project.assets.get(o), a = String(i.sourceFormat ?? i.path.split(".").pop() ?? "").toLowerCase(), c = e.project.asset(o);
    if (["stl", "obj", "3mf"].includes(a)) {
      let d;
      try {
        a === "stl" ? d = ml(c).positions : d = (xl(`source.${a}`, c) ?? []).flatMap((x) => x.positions);
      } catch {
        if (!r)
          return { reason: h`${a.toUpperCase()} source that cannot be read` };
        d = [];
      }
      if (d.length) {
        const x = [nt(n, "baseWidth", NaN), nt(n, "baseDepth", NaN), nt(n, "baseHeight", NaN)], w = El(d), E = w.min.map((b, P) => w.max[P] - b), k = (b) => x.every((P, N) => !Number.isFinite(P) || Math.abs(P - b[N]) <= 1e-3 * Math.max(1, P));
        if (!k(E) && k([E[0], E[2], E[1]]))
          for (let b = 0; b < d.length; b += 3) {
            const P = d[b + 1];
            d[b + 1] = -d[b + 2], d[b + 2] = P;
          }
        return { positions: d };
      }
    } else if (!r)
      return { reason: h`${a.toUpperCase() || "?"} source (import it on its own)` };
  }
  if (r) {
    const i = Rm(e.project.asset(r));
    if (!i)
      return { reason: h("mesh asset in an unknown layout") };
    const a = new Array(i.length);
    for (let c = 0; c < i.length; c += 3)
      a[c] = i[c], a[c + 1] = -i[c + 2], a[c + 2] = i[c + 1];
    return { positions: a };
  }
  return { reason: h`${String(s.kind)} without geometry` };
}
function us(e, t) {
  const n = ke();
  return e.fragment.nodes[n] = { ...t, id: n }, n;
}
function Bm(e) {
  return (t) => {
    if (!e.generated)
      return;
    const n = e.generated(t, t.preset), s = n.nodes[n.roots[0]];
    if (n.roots.length !== 1 || !s)
      return;
    const { id: r, name: o, color: i, transform: a, ...c } = s;
    return { node: c, version: n.version, preset: !0 };
  };
}
function Za(e, t, n, s) {
  for (const [r, o] of Object.entries(t))
    Om.has(r) || s.includes(r) || r.startsWith("grouped") || r === "groupOperation" || r === "multicolor" || Sl(o) || Ct(e.simplified, h`setting ${r}`, n);
}
function Ko(e, t, n, s, r) {
  const o = e.project.nodes.get(t), i = o.definition, a = String(i.kind), c = Im(i, a), d = Pm(i, n), x = Cm(i), w = i.hole === !0 ? { role: "hole" } : {};
  i.locked === !0 && Ct(e.simplified, h("lock"), c), i.hidden === !0 && s && Ct(e.simplified, h("hidden state of a group member"), c);
  const E = e.project.features.some((A) => A.outputObjectId === i.id && !["group", "boolean-subtraction", "boolean-intersection", "boolean-union"].includes(String(A.type))), k = o.children.length > 0, b = (A) => {
    const D = Fm(e, o);
    if ("reason" in D)
      return Ct(e.skipped, A ?? D.reason, c), [];
    if (!d.ok)
      return Ct(e.skipped, h("turned member of a group resized out of proportion"), c), [];
    if (e.coordinates += D.positions.length, e.coordinates > e.limits.maxMeshCoordinates)
      throw new Kt(h`The meshes in the .lyl file have more than ${e.limits.maxMeshCoordinates / 3} vertices.`);
    const Z = Lm(D.positions, d.size);
    return e.meshes++, A && Ct(e.simplified, A, c), [us(e, { kind: "mesh", positions: Z, indices: Ds(Z), name: c, color: x, ...w, transform: Ha(d.centre, d.R) })];
  };
  if (k) {
    const A = String(i.groupOperation ?? "group"), D = e.project.groups.find((ce) => ce.objectId === i.id || ce.nodeId === t), Z = String(D?.operation ?? ""), ee = { origin: kl(d.centre, Os(d.R, [0, -d.size[1] / 2, 0])), R: d.R, scale: [1, 1, 1].map((ce, ue) => {
      const l = nt(i, ["groupedBaseWidth", "groupedBaseHeight", "groupedBaseDepth"][ue], NaN), p = [nt(i, "width"), nt(i, "height"), nt(i, "depth")][ue];
      return Number.isFinite(l) && l > 1e-12 ? d.size[ue] / l : d.size[ue] / Math.max(p, 1e-12);
    }) };
    if (A === "bundle" && !s) {
      if (E)
        return b(h("bundle with a baked edge treatment, kept as a mesh"));
      const ce = ke(), ue = [];
      e.groupsOut.push({ id: ce, name: c, members: ue, ...r ? { parent: r } : {} }), e.bundles++;
      for (const l of o.children)
        ue.push(...Ko(e, l, ee, !1, ce));
      return i.hidden === !0 && e.suppressed.push(...ue), [];
    }
    const H = A === "intersect" || A === "intersection" || Z === "boolean-intersection";
    if (E || !(A === "group" || A === "bundle" || H))
      return b(E ? h("group with a baked edge treatment, kept as a mesh") : h`group operation ${A}, kept as a mesh`);
    const X = { nodes: new Set(Object.keys(e.fragment.nodes)), skipped: structuredClone([...e.skipped]), simplified: structuredClone([...e.simplified]), counts: [e.editable, e.meshes, e.groups, e.coordinates] }, te = o.children.flatMap((ce) => Ko(e, ce, ee, !0));
    if (te.length !== o.children.length || A === "bundle" && o.children.some((ce) => e.project.nodes.get(ce).definition.hole === !0)) {
      for (const ce of Object.keys(e.fragment.nodes))
        X.nodes.has(ce) || delete e.fragment.nodes[ce];
      e.skipped.clear();
      for (const [ce, ue] of X.skipped)
        e.skipped.set(ce, ue);
      e.simplified.clear();
      for (const [ce, ue] of X.simplified)
        e.simplified.set(ce, ue);
      return [e.editable, e.meshes, e.groups, e.coordinates] = X.counts, b(h("group with parts that cannot be rebuilt, kept as a mesh"));
    }
    e.groups++;
    const le = te.some((ce) => e.fragment.nodes[ce].role === "hole");
    if (H)
      return [us(e, { kind: "boolean", operation: "intersect", inputs: te, name: c, color: x, ...w, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
    if (A === "bundle")
      for (const ce of te)
        delete e.fragment.nodes[ce].role;
    return [us(e, { kind: "boolean", operation: "union", inputs: te, ...le ? { useHoleRoles: !0 } : {}, name: c, color: x, ...w, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
  }
  if (o.importedMesh && (o.importedMesh.sourceAssetId || o.importedMesh.meshAssetId) || a === "mesh")
    return Za(e, i, c, []), b(E ? h("baked edge treatment, kept as a mesh") : void 0);
  const P = jm[a];
  if (!P)
    return Ct(e.skipped, h`shape ${a}`, c), [];
  if (!d.ok)
    return Ct(e.skipped, h("turned member of a group resized out of proportion"), c), [];
  const [N, C, _] = d.size;
  if (!(N > 0 && C > 0 && _ > 0))
    return Ct(e.skipped, h`${a} without size`, c), [];
  let B;
  try {
    B = P.build(i, N, C, _, Bm(e));
  } catch {
    B = void 0;
  }
  if (!B)
    return Ct(e.skipped, e.generated ? h`shape ${a} with these settings` : h`shape ${a} (no shape generator in this host)`, c), [];
  Za(e, i, c, P.keys);
  for (const A of _m(a, i))
    Ct(e.simplified, `${a}: ${A}`, c);
  return B.version && (e.version = Math.max(e.version, B.version)), B.mesh ? (e.meshes++, e.coordinates += B.node.positions.length) : e.editable++, [us(e, { ...B.node, name: c, color: x, ...w, transform: Ha(d.centre, d.R, B.scale ?? [1, 1, 1], B.local) })];
}
function Lp(e, t, n = {}) {
  const s = n.limits ?? Ml, r = Sm(t, s), o = (r.name || e.replace(/^.*[\\/]/, "").replace(/\.(lyl|skf)$/i, "") || "Layerling").slice(0, 150), i = Ur(o), a = { project: r, limits: s, ...n.generated ? { generated: n.generated } : {}, fragment: i, skipped: /* @__PURE__ */ new Map(), simplified: /* @__PURE__ */ new Map(), coordinates: 0, editable: 0, meshes: 0, groups: 0, bundles: 0, version: 7, groupsOut: [], suppressed: [] };
  for (const w of r.roots) {
    const E = Ko(a, w, Am, !1);
    i.roots.push(...E), r.nodes.get(w).definition.hidden === !0 && a.suppressed.push(...E);
  }
  for (const w of a.groupsOut)
    for (const E of w.members)
      i.roots.includes(E) || i.roots.push(E);
  const c = a.groupsOut.filter((w) => w.members.length || a.groupsOut.some((E) => E.parent === w.id));
  (c.length || a.suppressed.length) && (a.version = Math.max(a.version, 50), i.assembly = { version: 1, ...c.length ? { groups: c.map((w) => ({ id: w.id, name: w.name, members: w.members, ...w.parent ? { parent: w.parent } : {} })) } : {}, ...a.suppressed.length ? { suppressed: [...a.suppressed] } : {} }), i.version = a.version, r.states > 1 && Ct(a.skipped, h("undo states"), "", r.states - 1), r.sketches && Ct(a.skipped, h("sketch records"), "", r.sketches), r.exactCad && Ct(a.skipped, h("exact B-rep records"), "", r.exactCad), r.attachments && Ct(a.skipped, h("attachments"), "", r.attachments), r.workplanes && Ct(a.skipped, h("offset workplanes"), "", r.workplanes);
  const d = r.editor ?? {};
  for (const w of ["tapeMeasurements", "savedViews", "cornerRulers", "notes"])
    Sl(d[w]) || Ct(a.skipped, h`editor state ${w}`, "");
  if (!i.roots.length)
    throw new Kt(h("The .lyl file holds no object CrispCAD can import."));
  const x = (w) => [...w].map(([E, k]) => ({ kind: E, count: k.count, names: k.names }));
  return { fragment: i, report: { project: o, formatVersion: r.formatVersion, ...r.createdWithVersion ? { createdWithVersion: r.createdWithVersion } : {}, bodies: i.roots.length, editable: a.editable, meshes: a.meshes, groups: a.groups, bundles: a.bundles, suppressed: a.suppressed.length, skipped: x(a.skipped), simplified: x(a.simplified) } };
}
function Fp(e) {
  const t = [h`Imported ${e.project} (layerling format ${e.formatVersion}): ${e.bodies} bodies; ${e.editable} editable shapes, ${e.meshes} meshes, ${e.groups} groups rebuilt from their parts, ${e.bundles} bundles as assembly groups.`];
  e.suppressed && t.push(h`${e.suppressed} hidden bodies imported suppressed.`);
  const n = (s) => `${s.kind} (${s.count})${s.names.length ? ": " + s.names.join(", ") : ""}`;
  return e.skipped.length && t.push(h("Not carried over:"), ...e.skipped.map((s) => "  " + n(s))), e.simplified.length && t.push(h("Carried over, but without:"), ...e.simplified.map((s) => "  " + n(s))), t.join(`
`);
}
const fi = "https://library.ldraw.org", di = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" }, Al = "Not affiliated with or endorsed by LDraw.org. LEGO® and Technic are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this project. LDraw™ is a trademark of the Estate of James Jessiman.", hi = "The LDraw files were combined and converted to a triangle mesh in millimetres (1 LDU = 0.4 mm, Z up) by CrispCAD; vertices were welded, T-junctions split and open loops capped so that each part is a closed solid where possible.", zm = ["parts/s/", "parts/", "p/48/", "p/8/", "p/", "models/"], Qa = (e) => {
  const t = zm.findIndex((n) => e.startsWith(n));
  return t === 1 ? 0 : t === 0 ? 1 : t < 0 ? 9 : t;
}, Um = (e) => Object.keys(di).filter((t) => e?.includes(t)), $n = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
function ec(e) {
  const t = e.filter((i) => i.source === "library").sort((i, a) => Qa(i.rel) - Qa(a.rel) || i.rel.localeCompare(a.rel)).map((i) => ({
    rel: i.rel,
    title: $n(i.header.title),
    author: $n(i.header.author ?? "unknown"),
    editors: i.header.editors.map($n),
    license: $n(i.header.license ?? "see CAreadme.txt"),
    licenses: Um(i.header.license),
    url: `${fi}/library/${/^Unofficial_/i.test(i.header.org ?? "") ? "unofficial" : "official"}/${i.rel}`
  })), n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const a = /^(.*?)\s*\[([^\]]+)\]$/.exec(i.author);
    a && a[1] && n.set(a[2].toLowerCase(), i.author);
  }
  for (const i of t)
    i.editors = [...new Set(i.editors.map((a) => n.get(a.toLowerCase()) ?? a))].filter((a) => a !== i.author);
  const s = e.filter((i) => i.source === "local").map((i) => ({ name: i.name, title: $n(i.header.title), author: i.header.author ? $n(i.header.author) : null, license: i.header.license ? $n(i.header.license) : null })), r = [...new Set(t.flatMap((i) => [i.author, ...i.editors]))].sort((i, a) => i.localeCompare(a)), o = [...new Set(t.flatMap((i) => i.licenses))];
  return { library: t, local: s, authors: r, licenses: o, unlicensed: t.filter((i) => !i.licenses.includes("CC BY 4.0")).map((i) => i.rel) };
}
function Vm(e, { title: t, libraryDate: n = "" }) {
  const s = [`Credits and licences for: ${t}`, ""];
  if (e.library.length) {
    s.push(`This 3D model is an adaptation of ${e.library.length} files of the LDraw.org Parts Library`, `(${fi}${n ? `, library update ${n}` : ""}), made with CrispCAD.`, "", `Changes: ${hi}`, "", "The source files are licensed as stated on each file below:", ...e.licenses.map((r) => `  ${r}: ${di[r]}`), "  (CC BY 2.0 and CC BY 4.0: parts of the file are under either licence, see CAreadme.txt in the library)", "", `Authors: ${e.authors.join(", ")}`, "", "Files used (path - title - author [later edits] - licence - source):");
    for (const r of e.library)
      s.push(`  ${r.rel} - ${r.title} - ${r.author}${r.editors.length ? ` [edits: ${r.editors.join(", ")}]` : ""} - ${r.license} - ${r.url}`);
    s.push("");
  }
  if (e.local.length) {
    s.push("Files of the model itself (not from the LDraw library; a licence is what the file states):");
    for (const r of e.local)
      s.push(`  ${r.name}${r.title ? ` - ${r.title}` : ""}${r.author ? ` - ${r.author}` : ""}${r.license ? ` - ${r.license}` : ""}`);
    s.push("");
  }
  return s.push(Al, ""), s.join(`
`);
}
function xo(e, t, n = ", ") {
  let s = "";
  for (let r = 0; r < e.length; r++) {
    const o = e.length - r, i = ` and ${o} more`, a = (s ? s + n : "") + e[r];
    if (a.length + (o > 1 ? ` and ${o - 1} more`.length : 0) > t)
      return s ? s + i : e[0].slice(0, Math.max(0, t - i.length)) + i;
    s = a;
  }
  return s;
}
const Jm = (e = /* @__PURE__ */ new Date()) => e.toISOString().slice(0, 10);
function Km(e, t, n, s) {
  if (!e.library.length || e.unlicensed.length)
    return null;
  const r = e.library.find((C) => C.rel === t.rel) ?? e.library[0], o = n(r.rel);
  if (!o)
    return null;
  const i = new TextEncoder().encode(o), a = $n(t.title || r.title || r.rel).slice(0, 200) || r.rel, c = s.libraryDate ? `library update ${s.libraryDate}` : "LDraw.org Parts Library", d = e.licenses.includes("CC BY 2.0"), x = `"${a}" (${r.rel}) adapted from ${e.library.length} file${e.library.length === 1 ? "" : "s"} of the LDraw.org Parts Library (${fi}, ${c}). Licensed under CC BY 4.0 (${di["CC BY 4.0"]})${d ? "; some files also under CC BY 2.0 (see CAreadme.txt)" : ""}. Authors: `, w = ". Files: ", E = `. ${Al}`, k = 4e3 - x.length - w.length - E.length, b = xo(e.authors, Math.floor(k * 0.6)), P = xo(e.library.map((C) => C.rel), k - b.length);
  return {
    id: `ldraw-${r.rel.replace(/\.dat$/i, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`.replace(/-+$/, "").slice(0, 96),
    version: $n(s.libraryDate ? `LDraw.org Parts Library ${s.libraryDate}` : "LDraw.org Parts Library").slice(0, 96),
    title: a,
    author: xo(e.authors, 1e3) || "unknown",
    sourceUrl: r.url,
    licence: {
      spdx: "CC-BY-4.0",
      scope: "asset",
      attribution: x + b + w + P + E,
      evidenceUrl: r.url,
      capturedOn: s.date,
      review: "accepted",
      reviewer: "CrispCAD LDraw import licence gate: every library file used carries a !LICENSE line naming CC BY 4.0"
    },
    // The original is the main library file exactly as it was read.
    original: { url: r.url, format: "ldraw", sha256: Zo(i), bytes: i.length },
    derivatives: [],
    modificationNotes: hi,
    conversion: { sourceUnits: "ldu", unitAssumption: "1 LDU = 0.4 mm (LDraw convention).", sourceUpAxis: "-Y", toMillimetresZUp: [0.4, 0, 0, 0, 0, 0, -0.4, 0, 0, 0.4, 0, 0, 0, 0, 0, 1] }
  };
}
function qm(e) {
  const t = [...e.matchAll(/\bCC0\b(?:[ -]?1\.0)?|\bCC[ -]BY(?:[ -](?:NC|ND|SA))*[ -]\d\.\d\b/gi)].map((n) => n[0]);
  return t.length ? t : /^redistributable under ccal version 2\.0\b/i.test(e) ? ["CC BY 2.0"] : [e.replace(/\s*:\s*see \S+\s*$/i, "")];
}
const tc = (e) => Number(e.noDerivatives) * 4 + Number(e.nonCommercial) * 2 + Number(e.shareAlike);
function Ym(e, t) {
  const n = e.header.license?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!n)
    return { kind: "none" };
  const s = n.length > 120 ? n.slice(0, 119) + "…" : n;
  if (/\bnot\s+redistributable\b|\ball rights reserved\b|\bno redistribution\b/i.test(n))
    throw new _t(h`${t}: its licence line says “${s}”, so it must not be passed on, and CrispCAD does not import it. Ask its author for another licence, or use another part.`);
  const r = qm(n), o = r.map(Hf);
  if (e.source === "library" && /^(?!Unofficial_)/i.test(e.header.org ?? "Unofficial_") && o.every((c) => c && /^CC-BY-[24]\.0$/.test(c.id)) && o.some((c) => c.id === "CC-BY-4.0"))
    return { kind: "official" };
  const a = r.map((c, d) => ({ id: o[d] ? c : s, terms: o[d] })).sort((c, d) => (d.terms ? tc(d.terms) : 9) - (c.terms ? tc(c.terms) : 9))[0];
  return { kind: "stated", terms: Ho(a.id, t, { nonCommercial: !0 }) };
}
function Gm(e, t) {
  const n = /* @__PURE__ */ new Map(), s = [];
  for (const { name: r, title: o, origin: i } of e) {
    const a = Ym(i, o);
    n.set(r, a), a.kind === "stated" && a.terms.nonCommercial && s.push(`${o} (${a.terms.id})`);
  }
  if (s.length && !t.nonCommercial) {
    const r = [...new Set(s)];
    throw new qo(r.length > 20 ? [...r.slice(0, 20), h`${r.length - 20} more`] : r, "import");
  }
  return n;
}
const Wm = Object.freeze({ maxModelBytes: 16 * 1048576, maxFiles: 6e3, maxFileBytes: 8 * 1048576, maxTotalBytes: 128 * 1048576, maxTriangles: 15e5, maxParts: 3e3 }), Bp = Object.freeze({ maxModelBytes: 4 * 1048576, maxFiles: 2e3, maxFileBytes: 4 * 1048576, maxTotalBytes: 32 * 1048576, maxTriangles: 4e5, maxParts: 600 });
class nc extends _t {
  constructor(n, s) {
    const r = n.slice(0, 12).join(", ") + (n.length > 12 ? ", …" : "");
    super(s ? h`The LDraw library and the model do not have ${n.length} needed files: ${r}. Nothing was imported.` : h`The model needs LDraw library files (${r}), and no LDraw library is chosen. Nothing was imported.`);
    Fe(this, "missing");
    Fe(this, "hadLibrary");
    this.missing = n, this.hadLibrary = s, this.name = "LdrawMissingError";
  }
}
const rc = /* @__PURE__ */ new WeakMap();
async function Xm(e) {
  if (!e)
    return /* @__PURE__ */ new Map();
  let t = rc.get(e);
  return t || rc.set(e, t = e.has("ldconfig.ldr") ? ed(await e.read("ldconfig.ldr")) : /* @__PURE__ */ new Map()), t;
}
const Dr = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/^[~_=|]+/, "").replace(/\s+/g, " ").trim(), Mo = (e) => {
  const t = Math.round(e * 1e4) / 1e4;
  return t === 0 ? 0 : t;
};
function Hm(e) {
  const t = e.trim().replace(/\.dat$/i, "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t))
    throw new _t(h`${e.slice(0, 80)} is not an LDraw part number (for example 3001 or 3062b).`);
  return `${t}.dat`;
}
async function zp(e, t, n, s = 256) {
  const r = /^\s*0\s+FILE\s/m.test(t) ? Co(t) : null, o = new Set(r ? r.files.keys() : [En(e)]), i = [], a = /* @__PURE__ */ new Set(), c = Rr(t.split(/\r?\n/));
  for (; c.length; ) {
    const d = c.pop(), x = En(d);
    if (o.has(x) || a.has(x))
      continue;
    a.add(x);
    const w = await n(d);
    if (w === null)
      continue;
    if (i.length >= s)
      throw new _t(h`The model uses more than ${s} files beside it.`);
    const E = /^\s*0\s+FILE\s/m.test(w) ? Co(w) : null, k = E ? E.files.get(E.main) : w;
    if (i.push(`0 FILE ${x}
${k}
0 NOFILE`), c.push(...Rr(k.split(/\r?\n/))), E)
      for (const [b, P] of E.files)
        b !== E.main && !o.has(b) && !a.has(b) && (a.add(b), i.push(`0 FILE ${b}
${P}
0 NOFILE`), c.push(...Rr(P.split(/\r?\n/))));
  }
  return i.length ? [r ? t : `0 FILE ${En(e)}
${t}
0 NOFILE`, ...i].join(`
`) : t;
}
const Zm = 5e-3, fr = "__root__";
async function Up(e, t, n = {}) {
  const s = n.limits ?? Wm, r = new Map([...n.local ?? []].map(([J, ae]) => [En(J), ae])), o = n.colour ?? ("part" in t ? "71" : "16");
  if (!/^(?:\d{1,5}|0x2[0-9A-Fa-f]{6})$/.test(o))
    throw new _t(h`${o} is not an LDraw colour code.`);
  if (n.at && !n.at.every((J) => Number.isFinite(J) && Math.abs(J) <= 1e5))
    throw new _t(h("The position needs three numbers in millimetres."));
  let i, a;
  if ("part" in t) {
    if (a = Hm(t.part), i = a.replace(/\.dat$/, ""), !e)
      throw new nc([a], !1);
    if (!e.has("parts/" + a))
      throw new _t(h`Part ${i} is not in the LDraw library (${e.label}).`);
  } else {
    if (new TextEncoder().encode(t.text).length > s.maxModelBytes)
      throw new _t(h`The LDraw model is larger than ${Math.floor(s.maxModelBytes / 1048576)} MiB.`);
    if (t.text.includes("\0") || !/^\s*[0-5]\s/m.test(t.text))
      throw new _t(h("This is not an LDraw file: no line starts with an LDraw line type (0 to 5)."));
    i = Dr(t.name.replace(/^.*[\\/]/, "").replace(/\.(ldr|mpd|dat)$/i, "")) || "LDraw", a = fr;
    const J = /^\s*0\s+FILE\s/m.test(t.text) ? Co(t.text) : null;
    if (J)
      for (const [ae, pe] of J.files)
        r.set(ae, pe);
    r.set(fr, J ? J.files.get(J.main) : t.text);
  }
  const c = [`1 ${o} 0 0 0 1 0 0 0 1 0 0 0 1 ${a}`], d = new Zf(e, { local: r, ...n.loadLocal ? { loadLocal: n.loadLocal } : {}, limits: s });
  await d.prefetch(c);
  const x = { uncertified: 0, missing: /* @__PURE__ */ new Set(), names: /* @__PURE__ */ new Map([[0, i]]), instances: 0, placements: /* @__PURE__ */ new Map(), containers: /* @__PURE__ */ new Map(), steps: /* @__PURE__ */ new Map() }, w = Qf(d, c, x, s);
  if (x.missing.size)
    throw new nc([...x.missing], !!e);
  const E = (J) => {
    const ae = d.origin.get(J)?.header, pe = Dr(ae?.title ?? ""), ve = J === fr ? i : J;
    return pe && pe !== ve ? `${pe} (${ve})` : ve;
  }, k = Gm([...d.origin].map(([J, ae]) => ({ name: J, title: E(J), origin: ae })), { nonCommercial: n.nonCommercial });
  if (!w.length)
    throw new _t(h("The LDraw model has no surfaces."));
  const b = od(w), P = Io(b), N = n.at ?? [0, 0, 0], C = [N[0] - (P.min[0] + P.max[0]) / 2, N[1] - (P.min[1] + P.max[1]) / 2, N[2] - P.min[2]];
  for (const { v: J } of b)
    for (let ae = 0; ae < 9; ae++)
      J[ae] += C[ae % 3];
  const _ = id(b, { names: x.names, base: i, placements: x.placements, shift: C }).filter((J) => J.mesh.faces.length), B = await Xm(e);
  if (!_.length)
    throw new _t(h("The LDraw model has no surfaces."));
  const A = (J) => [...J].filter((ae) => ae !== fr).flatMap((ae) => {
    const pe = d.origin.get(ae);
    return pe ? [{ name: ae, ...pe }] : [];
  }), D = n.date ?? Jm(), Z = e?.date, ee = new Map([...d.origin.values()].filter((J) => J.source === "library").map((J) => [J.rel, J.text])), H = /* @__PURE__ */ new Map(), W = Ur(i), X = { version: 1, records: [] }, te = (J) => Dr(d.origin.get(En(J.instance ? J.name : a))?.header.title ?? ""), ie = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Map();
  for (const [J, ae] of x.names)
    J && ie.add(En(ae));
  const ce = (J, ae) => {
    let pe = H.get(J);
    if (pe)
      return pe;
    const ve = ae();
    return ve ? (pe = ke(), H.set(J, pe), X.records.push({ ...ve, id: pe }), pe) : null;
  }, ue = (J) => {
    const ae = J.instance ? En(J.name) : a, pe = J.instance ? x.containers.get(J.instance) ?? [] : [], ve = [J.instance ? ae : "", ...pe].join(`
`), Ie = le.get(ve);
    if (Ie)
      return Ie;
    const L = [.../* @__PURE__ */ new Set([...d.closure(ae, J.instance ? void 0 : ie), ...pe])], R = (be) => k.get(be), z = [], de = ec(A(L.filter((be) => R(be)?.kind === "official"))), U = d.origin.get(ae);
    if (de.library.length) {
      const be = R(ae)?.kind === "official", ge = ce(`official
${be ? ae : ""}
${de.library.map((xe) => xe.rel).join(`
`)}`, () => {
        const xe = Km(de, { title: be ? te(J) || i : "", ...be ? { rel: U.rel } : {} }, (De) => ee.get(De), { date: D, ...Z ? { libraryDate: Z } : {} });
        return xe && { asset: xe, selectedFile: { ...xe.original }, modificationNotes: xe.modificationNotes };
      });
      ge && z.push(ge);
    }
    const fe = /* @__PURE__ */ new Map();
    for (const be of L) {
      const ge = R(be);
      if (ge?.kind === "stated") {
        const xe = fe.get(ge.terms.id);
        xe ? xe.push(be) : fe.set(ge.terms.id, [be]);
      }
    }
    for (const [be, ge] of fe)
      z.push(ce(`${be}
${ge.slice().sort().join(`
`)}`, () => {
        const xe = d.origin.get(ge[0]), De = [...new Set(ge.map((_e) => Dr(d.origin.get(_e).header.author ?? "")).filter(Boolean))], Ae = k.get(ge[0]);
        return vc({ title: ge.length > 1 ? `${E(ge[0])} and ${ge.length - 1} more files` : E(ge[0]), author: De.join("; "), licence: Ae.terms }, { bytes: new TextEncoder().encode(xe.text), format: "ldraw" }, `${hi} Files: ${ge.map((_e) => _e === fr ? i : _e).join(", ")}`, /* @__PURE__ */ new Date(`${D}T00:00:00Z`));
      }));
    return le.set(ve, z), z;
  }, l = /* @__PURE__ */ new Set(), p = [], f = /* @__PURE__ */ new Map(), u = {}, y = [], $ = (J, ae, pe, ve) => {
    let Ie = ae.slice(0, 150) || i;
    for (let ge = 2; l.has(Ie); ge++)
      Ie = `${ae.slice(0, 140)} ${ge}`;
    l.add(Ie);
    const L = [], R = [];
    for (const { mesh: ge } of J) {
      const xe = L.length;
      for (const De of ge.verts)
        L.push(De);
      for (const [De, Ae, _e] of ge.faces)
        R.push(De + xe, Ae + xe, _e + xe);
    }
    const z = [1 / 0, 1 / 0, 1 / 0], de = [-1 / 0, -1 / 0, -1 / 0];
    for (const ge of L)
      for (let xe = 0; xe < 3; xe++)
        z[xe] = Math.min(z[xe], ge[xe]), de[xe] = Math.max(de[xe], ge[xe]);
    const U = z.map((ge, xe) => Mo((ge + de[xe]) / 2)), fe = ke(), be = [...new Set(J.flatMap(ue))];
    if (W.nodes[fe] = {
      id: fe,
      kind: "mesh",
      name: Ie,
      color: `#${Ks(B, pe).hex.toLowerCase()}`,
      transform: { ...ct(), position: U },
      positions: L.flatMap((ge) => ge.map((xe, De) => Mo(xe - U[De]))),
      indices: R,
      ...ve ? { surface: !0 } : {},
      ...ve || n.reference ? { reference: !0 } : {},
      ...be.length ? { provenance: be } : {}
    }, W.roots.push(fe), J.length === 1 && n.split !== "colour") {
      const ge = J[0];
      f.set(ge.instance, fe);
      const xe = ge.instance ? En(ge.name).replace(/\.dat$/, "") : "", De = Ks(B, pe), Ae = te(ge);
      xe && td.test(xe) && nd.test(pe) && (u[fe] = { part: xe, colour: pe, colourName: De.name.slice(0, 64), ...Ae ? { title: Ae.slice(0, 160) } : {} });
    }
    if (!ve) {
      const ge = (_e) => +J.reduce((Ve, qe) => Ve + _e(qe), 0).toFixed(2), xe = J.reduce((_e, Ve) => _e + Ve.report.volume, 0), De = J.reduce((_e, Ve) => _e + Ve.doubled * Ve.report.volume, 0) / xe, Ae = { name: Ie, closedSide: J.some((_e) => _e.visible.count > 0 || (_e.repair?.look.unfinished ?? 0) > ad), closedMm2: ge((_e) => _e.visible.areaMm2), hiddenMm2: ge((_e) => _e.repair?.unseenMm2 ?? 0), sheetsMm2: ge((_e) => _e.repair?.sheets.areaMm2 ?? 0), countedTwice: De >= Zm ? +(De * 100).toFixed(1) : 0 };
      (Ae.closedSide || Ae.hiddenMm2 >= 1 || Ae.sheetsMm2 || Ae.countedTwice) && y.push(Ae);
    }
    ve && (p.push({ name: Ie, openEdges: J.reduce((ge, xe) => ge + xe.report.boundaryEdges + xe.report.nonManifoldEdges, 0), reason: J[0].reason ?? "unclosed" }), W.version = 30);
  }, T = (J) => J.report.watertight && Rc({ ...J.mesh, verts: J.mesh.verts.map((ae) => ae.map(Mo)) }).watertight, q = (J) => {
    const ae = te(J), pe = J.instance ? J.name.replace(/^.*[\\/]/, "").replace(/\.(dat|ldr)$/i, "") : "";
    return ae && pe ? `${ae} (${pe})` : pe || i;
  };
  if (n.split === "colour") {
    const J = /* @__PURE__ */ new Map();
    for (const ae of _)
      if (T(ae)) {
        const pe = J.get(ae.colour);
        pe ? pe.push(ae) : J.set(ae.colour, [ae]);
      }
    for (const [ae, pe] of J)
      $(pe, `${i} ${Ks(B, ae).name.replace(/_/g, " ")}`, ae, !1);
    for (const ae of _)
      T(ae) || $([ae], q(ae), ae.colour, !0);
  } else
    for (const J of _)
      $([J], q(J), J.colour, !T(J));
  const F = n.split === "colour" ? null : ep(x.steps, f, W.roots, (J) => d.get(J) ?? [], d, (J) => Dr(d.origin.get(J)?.header.title ?? "") || J.replace(/\.(ldr|dat|mpd)$/i, ""), a);
  if (F && (!("part" in t) && F.steps.length || Object.keys(u).length)) {
    const J = "part" in t ? [] : F.steps, ae = J.some((pe) => pe.view !== void 0);
    W.instructions = { version: 1, steps: J, ...F.subassemblies.length && !("part" in t) ? { subassemblies: F.subassemblies } : {}, ...Object.keys(u).length ? { parts: u } : {} }, W.version = Math.max(W.version, ae ? pc : gc);
  }
  if (X.records.length) {
    W.provenance = X;
    const J = X.records.some((ae) => ae.asset.licence.review === "declared");
    W.version = Math.max(W.version, J ? Vr : 5);
  }
  const G = d.origin.get(fr), K = ec([...A(d.origin.keys()), ...G?.header.license ? [{ name: i, ...G }] : []]), re = {
    title: i,
    bodies: W.roots.length,
    parts: x.instances,
    triangles: _.reduce((J, ae) => J + ae.mesh.faces.length, 0),
    sizeMm: P.size.map((J) => +J.toFixed(2)),
    holesCapped: _.reduce((J, ae) => J + ae.holes.capped, 0),
    surfaces: p,
    approximate: y,
    multicoloured: _.filter((J) => new Set(J.mesh.faces.map((ae) => ae[3])).size > 1).length,
    uncertifiedFaces: x.uncertified,
    ...e ? { library: e.label } : {},
    filesRead: d.fetched,
    credits: {
      files: K.library.length,
      authors: K.authors,
      licences: K.licenses,
      unlicensed: [...k].filter(([J, ae]) => ae.kind === "none" && d.origin.get(J).source === "library").map(([J]) => d.origin.get(J).rel),
      own: K.local.filter((J) => k.get(J.name)?.kind === "none").map((J) => J.name),
      stated: [...k].flatMap(([J, ae]) => ae.kind === "stated" ? [{ name: E(J), licence: ae.terms.id }] : [])
    },
    steps: F && !("part" in t) ? F.fileSteps : 0,
    subassemblies: F && !("part" in t) ? F.subassemblies.length : 0
  };
  return { fragment: W, report: re, creditsText: Vm(K, { title: i, ...Z ? { libraryDate: Z } : {} }) };
}
function Qm(e) {
  let t = 0, n = !1;
  for (const s of e)
    sd(s) ? (n && t++, n = !1) : /^\s*1\s/.test(s) && (n = !0);
  return t + (n ? 1 : 0);
}
function ep(e, t, n, s, r, o, i) {
  const a = /* @__PURE__ */ new Map(), c = (B, A = 0) => {
    const D = a.get(B);
    if (D !== void 0)
      return D;
    if (A > 64)
      return 0;
    let Z = 0;
    for (const ee of Rr(s(B)))
      Z += r.isPart(ee) ? 1 : c(En(ee), A + 1);
    return a.set(B, Z), Z;
  }, d = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), w = (B, A, D) => {
    let Z = x.get(B);
    Z || x.set(B, Z = /* @__PURE__ */ new Map());
    const ee = Z.get(A);
    ee ? ee.push(D) : Z.set(A, [D]);
  }, E = /* @__PURE__ */ new Set();
  for (const [B, A] of [...t].sort((D, Z) => D[0] - Z[0])) {
    const D = (e.get(B) ?? []).filter((W) => W.file !== "");
    if (!D.length) {
      w("", 0, A), E.add(A);
      continue;
    }
    let Z = "", ee = D[0].step, H;
    for (let W = 1; W < D.length && !H; W++) {
      const X = D[W].file;
      if (r.origin.get(X)?.source === "local" && Rr(s(D[W - 1].file)).length < 2) {
        ee = D[W].step;
        continue;
      }
      if (r.origin.get(X)?.source !== "local" || c(X) < 2)
        continue;
      const te = `${Z}>${ee}>${X}`;
      let ie = d.get(te);
      if (ie || d.set(te, ie = { key: te, file: X, parent: Z, step: ee, uses: [], copies: [], id: ke() }), ie.uses.includes(D[W].use) || ie.uses.push(D[W].use), D[W].use !== ie.uses[0]) {
        H = ie;
        break;
      }
      Z = te, ee = D[W].step;
    }
    H ? H.copies.push(A) : w(Z, ee, A), E.add(A);
  }
  for (const B of n)
    E.has(B) || w("", 0, B);
  const k = /* @__PURE__ */ new Map(), b = (B, A) => {
    let D = k.get(B);
    return D || k.set(B, D = rd(s(B))), D.get(A);
  }, P = [], N = [], C = (B, A, D = 0) => {
    if (D > 64)
      return;
    const Z = x.get(B) ?? /* @__PURE__ */ new Map(), ee = [...d.values()].filter((X) => X.parent === B), H = [.../* @__PURE__ */ new Set([...Z.keys(), ...ee.map((X) => X.step)])].sort((X, te) => X - te), W = A ? A.file : i;
    for (const X of H) {
      const te = ee.filter((ce) => ce.step === X);
      for (const ce of te)
        N.push({ id: ce.id, name: o(ce.file).slice(0, 160), ...ce.uses.length > 1 ? { count: Math.min(ce.uses.length, 999) } : {}, ...ce.copies.length ? { copies: ce.copies } : {} }), C(ce.key, ce, D + 1);
      const ie = Z.get(X) ?? [], le = b(W, X);
      (ie.length || te.length) && P.push({ id: ke(), bodies: ie, ...A ? { sub: A.id } : {}, ...te.length ? { add: te.map((ce) => ce.id) } : {}, ...le ? { view: le } : {} });
    }
  };
  C("");
  const _ = [...r.origin].some(([B, A]) => A.source === "local" && Qm(s(B)) > 1);
  return { steps: P, subassemblies: N, fileSteps: _ ? P.length : 0 };
}
function Vp(e) {
  const t = (s, r = 8) => s.slice(0, r).join(", ") + (s.length > r ? ", …" : ""), n = (s, r) => s.length ? [r(t(s))] : [];
  return [
    h`Imported ${e.title} (LDraw): ${e.bodies} bodies from ${e.parts} parts, ${e.triangles} triangles, ${e.sizeMm.join(" × ")} mm.`,
    ...e.surfaces.length ? [h`${e.surfaces.length} parts came in as reference surfaces (shown, not printed or exported).`] : [],
    ...n(e.surfaces.filter((s) => s.reason === "opening").map((s) => s.name), (s) => h`Open, because closing them would cover something one can see: ${s}.`),
    ...n(e.surfaces.filter((s) => s.reason === "unclosed").map((s) => s.name), (s) => h`Open, because their gaps do not bound a surface: ${s}.`),
    ...n(e.approximate.filter((s) => s.closedSide).map((s) => s.closedMm2 ? `${s.name} (${s.closedMm2} mm²)` : s.name), (s) => h`Closed where the file leaves a side open, so the volume is approximate: ${s}.`),
    ...n(e.approximate.filter((s) => s.hiddenMm2 >= 1).map((s) => `${s.name} (${s.hiddenMm2} mm²)`), (s) => h`Closed inside, where nobody sees it, so the volume is approximate: ${s}.`),
    ...n(e.approximate.filter((s) => s.sheetsMm2).map((s) => `${s.name} (${s.sheetsMm2} mm²)`), (s) => h`Sheets without thickness made ${cd} mm thick: ${s}.`),
    ...n(e.approximate.filter((s) => s.countedTwice).map((s) => `${s.name} (${s.countedTwice} %)`), (s) => h`Volume too large by what overlapping shapes count twice: ${s}.`),
    ...e.multicoloured ? [h`${e.multicoloured} parts have several colours; each body has the one with the largest area.`] : [],
    ...e.steps ? [h`Building steps: ${e.steps} in the file${e.subassemblies ? h`, ${e.subassemblies} sub-assemblies` : ""}; steps lists them, the instructions panel makes a booklet.`] : e.subassemblies ? [h`No building steps in the file; ${e.subassemblies} sub-models became sub-assemblies. Order the steps by hand (steps).`] : [],
    ...e.uncertifiedFaces ? [h`${e.uncertifiedFaces} faces came from files without BFC certification (winding as authored).`] : [],
    ...e.library && e.filesRead ? [h`Library: ${e.library}, ${e.filesRead} files read.`] : [],
    ...e.credits.files ? [h`Credits: ${e.credits.files} files of the LDraw.org Parts Library (${e.credits.licences.join(", ")}) by ${t(e.credits.authors, 12)}. Keep the credits with the mesh when you share it; they are saved with the bodies.`] : [],
    ...e.credits.unlicensed.length ? [h`Library files without a licence line, so without recorded credits: ${t(e.credits.unlicensed)}. Check their licence before sharing.`] : [],
    ...e.credits.stated.length ? [h`Licences the files state, recorded with the bodies and not verified: ${t(e.credits.stated.map((s) => `${s.name}: ${s.licence}`))}.`] : []
  ].join(`
`);
}
const sc = 5e5, dr = (e, t = 240) => e.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
function tp(e) {
  const t = (Math.round(e * 1e4) / 1e4).toFixed(4).replace(/\.?0+$/, "");
  return t === "-0" ? "0" : t;
}
function np(e) {
  return `${e.replace(/\.dat$/i, "").normalize("NFKD").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).toLowerCase() || "part"}.dat`;
}
function rp(e, t = {}) {
  const n = e.filter((b) => b.indices.length);
  if (!n.length)
    throw new _t(h("There is no solid body to export as an LDraw part."));
  if (n.reduce((b, P) => b + P.indices.length / 3, 0) > sc)
    throw new _t(h`The bodies have more than ${sc} triangles, the limit for an LDraw part.`);
  const s = t.edgeAngle ?? 30;
  if (!Number.isFinite(s) || s < 0 || s > 180)
    throw new _t(h("The edge angle must be between 0 and 180 degrees."));
  const r = new Set(n.map((b) => b.color.toLowerCase())).size > 1, o = 1 / ma, i = n.map((b) => {
    const P = r && /^#[0-9a-f]{6}$/i.test(b.color) ? `0x2${b.color.slice(1).toUpperCase()}` : "16", N = b.positions, C = [];
    for (let _ = 0; _ < b.indices.length; _ += 3) {
      const B = [];
      for (let A = 0; A < 3; A++) {
        const D = b.indices[_ + A] * 3;
        B.push(N[D] * o, -N[D + 2] * o, N[D + 1] * o);
      }
      C.push({ c: P, v: B });
    }
    return C;
  }), a = i.flat();
  if ((t.origin ?? "bottom-center") === "bottom-center") {
    const { min: b, max: P } = Io(a), N = [-(b[0] + P[0]) / 2, -P[1], -(b[2] + P[2]) / 2];
    for (const { v: C } of a)
      for (let _ = 0; _ < 9; _++)
        C[_] += N[_ % 3];
  }
  const { size: c } = Io(a), d = np(t.name ?? t.title ?? n[0].name), x = [`0 ${dr(t.title ?? n[0].name) || "Part"}`, `0 Name: ${d}`, `0 Author: ${dr(t.author ?? "") || "CrispCAD user"}`, "0 !LDRAW_ORG Unofficial_Part"];
  t.license && dr(t.license) && x.push(`0 !LICENSE ${dr(t.license)}`), x.push("", "0 BFC CERTIFY CCW", "", "0 // Exported by CrispCAD");
  for (const b of t.credits ?? [])
    for (const P of b.split(/\r?\n/))
      dr(P, 4100) && x.push(`0 // ${dr(P, 4100)}`);
  const w = { triangles: 0, edgeLines: 0, conditionalLines: 0, sizeLdu: c.map((b) => +b.toFixed(2)), sizeMm: [c[0], c[2], c[1]].map((b) => +(b * ma).toFixed(2)), watertight: !0, boundaryEdges: 0, nonManifoldEdges: 0, inconsistentlyOrientedEdges: 0 }, E = [], k = Math.cos(s * Math.PI / 180);
  for (const b of i) {
    const P = ld(b, 1e-3), { verts: N, faces: C } = P, _ = (Z) => N[Z].map(tp).join(" "), B = Rc(P);
    w.triangles += C.length, w.boundaryEdges += B.boundaryEdges, w.nonManifoldEdges += B.nonManifoldEdges, w.inconsistentlyOrientedEdges += B.inconsistentlyOrientedEdges, B.watertight || (w.watertight = !1);
    for (const [Z, ee, H, W] of C)
      x.push(`3 ${W} ${_(Z)} ${_(ee)} ${_(H)}`);
    const A = C.map(([Z, ee, H]) => ud([...N[Z], ...N[ee], ...N[H]])), D = /* @__PURE__ */ new Map();
    C.forEach(([Z, ee, H], W) => {
      for (const [X, te, ie] of [[Z, ee, H], [ee, H, Z], [H, Z, ee]]) {
        const le = X < te ? `${X},${te}` : `${te},${X}`;
        let ce = D.get(le);
        ce || D.set(le, ce = { p: X, q: te, faces: [] }), ce.faces.push({ f: W, opposite: ie });
      }
    });
    for (const Z of D.values()) {
      const ee = A[Z.faces[0].f], H = Z.faces[1] && A[Z.faces[1].f], W = ee && H ? ee[0] * H[0] + ee[1] * H[1] + ee[2] * H[2] : 1;
      Z.faces.length !== 2 || W < k ? (E.push(`2 24 ${_(Z.p)} ${_(Z.q)}`), w.edgeLines++) : t.conditionalLines && W < 0.99999 && (E.push(`5 24 ${_(Z.p)} ${_(Z.q)} ${_(Z.faces[0].opposite)} ${_(Z.faces[1].opposite)}`), w.conditionalLines++);
    }
  }
  return E.length && x.push(""), { name: d, mime: "application/x-ldraw", text: [...x, ...E].join(`\r
`) + `\r
`, report: w };
}
function Jp(e) {
  const t = e.report;
  return [
    h`${e.name}: ${t.triangles} triangles, ${t.edgeLines} edge lines, ${t.conditionalLines} conditional lines, ${t.sizeMm.join(" × ")} mm (${t.sizeLdu.join(" × ")} LDU).`,
    ...t.watertight ? [] : [h`Not a closed solid: ${t.boundaryEdges} open, ${t.nonManifoldEdges} non-manifold edges.`]
  ].join(`
`);
}
function Kp(e, t, n, s = {}) {
  const r = n.length ? t.filter((w) => n.includes(w.id)) : t.filter((w) => !w.reference && !w.hole), o = r.find((w) => w.reference || w.hole);
  if (o)
    throw new _t(h`${o.name} is a reference body or a hole and cannot be exported as an LDraw part.`);
  const i = Id(e, "ldraw", { rootIds: r.map((w) => w.id), nonCommercial: s.nonCommercial }).records.flatMap(({ asset: w, modificationNotes: E }) => [
    `Contains "${w.title}" by ${w.author} (${w.sourceUrl}), licence ${w.licence.spdx}.`,
    `Attribution: ${w.licence.attribution}`,
    `Changes: ${E} Exported from a CrispCAD model, possibly edited further.`
  ]), a = s.title ?? (r.length === 1 ? r[0].name : e.title), { keepOrigin: c, nonCommercial: d, ...x } = s;
  return rp(r, { ...x, title: a, ...c ? { origin: "keep" } : {}, credits: i });
}
class vn extends Error {
  constructor(t) {
    super(t), this.name = "KicadError";
  }
}
function sp(e, t = 64) {
  const n = [];
  let s, r = 0;
  const o = e.length;
  for (; r < o; ) {
    const i = e[r];
    if (i <= " ") {
      r++;
      continue;
    }
    if (i === ";") {
      for (; r < o && e[r] !== `
`; )
        r++;
      continue;
    }
    if (i === "(") {
      if (n.length >= t)
        throw new vn(h("The KiCad PCB file is nested too deeply."));
      const c = [];
      if (n.length)
        n[n.length - 1].push(c);
      else {
        if (s !== void 0)
          throw new vn(h("The KiCad PCB file has unexpected trailing data."));
        s = c;
      }
      n.push(c), r++;
      continue;
    }
    if (i === ")") {
      if (!n.length)
        throw new vn(h("The KiCad PCB file has an unmatched closing parenthesis."));
      n.pop(), r++;
      continue;
    }
    if (!n.length)
      throw new vn(h("The KiCad PCB file must start with (kicad_pcb ...)."));
    if (i === '"') {
      r++;
      let c = "", d = !1;
      for (; r < o; ) {
        const x = e[r++];
        if (x === "\\" && r < o) {
          const w = e[r++];
          c += w === "n" ? `
` : w === "r" ? "\r" : w === "t" ? "	" : w;
        } else if (x === '"') {
          d = !0;
          break;
        } else
          c += x;
      }
      if (!d)
        throw new vn(h("The KiCad PCB file has an unterminated string."));
      n[n.length - 1].push(c);
      continue;
    }
    const a = r;
    for (; r < o && e[r] > " " && e[r] !== "(" && e[r] !== ")" && e[r] !== '"'; )
      r++;
    n[n.length - 1].push(e.slice(a, r));
  }
  if (n.length || !Array.isArray(s) || s[0] !== "kicad_pcb")
    throw new vn(h("The file is not a valid KiCad PCB (.kicad_pcb)."));
  return s;
}
const Cl = (e) => Array.isArray(e), ut = (e, t) => e.find((n) => Array.isArray(n) && n[0] === t), Sn = (e, t) => e.filter((n) => Array.isArray(n) && n[0] === t), mn = (e, t) => {
  if (!e || typeof e[t] != "string")
    return;
  const n = Number(e[t]);
  return Number.isFinite(n) ? n : void 0;
}, Xt = (e, t) => e && typeof e[t] == "string" ? e[t] : void 0, St = (e) => {
  const t = mn(e, 1), n = mn(e, 2);
  return t !== void 0 && n !== void 0 ? [t, -n] : void 0;
}, pn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function Nr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const s = e[n], r = e[(n + 1) % e.length];
    t += s[0] * r[1] - r[0] * s[1];
  }
  return t / 2;
}
function op(e, t, n, s = 16) {
  const r = e[0], o = e[1], i = t[0], a = t[1], c = n[0], d = n[1], x = 2 * (r * (a - d) + i * (d - o) + c * (o - a));
  if (Math.abs(x) < 1e-9)
    return [e, t, n];
  const w = r * r + o * o, E = i * i + a * a, k = c * c + d * d, b = (w * (a - d) + E * (d - o) + k * (o - a)) / x, P = (w * (c - i) + E * (r - c) + k * (i - r)) / x, N = Math.hypot(r - b, o - P), C = Math.atan2(o - P, r - b), _ = Math.atan2(a - P, i - b), B = Math.atan2(d - P, c - b), A = (X) => (X % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), D = A(_ - C), Z = A(B - C), ee = D <= Z ? Z : Z - 2 * Math.PI, H = Math.max(4, Math.min(48, Math.ceil(Math.abs(ee) / (2 * Math.PI) * s * 4))), W = [];
  for (let X = 0; X <= H; X++) {
    const te = C + ee * X / H;
    W.push([b + N * Math.cos(te), P + N * Math.sin(te)]);
  }
  return W[0] = e, W[W.length - 1] = n, W;
}
function ip(e, t = 0.08) {
  const n = e.map((r) => [...r]), s = [];
  for (; n.length; ) {
    const r = n.shift();
    let o = !0;
    for (; o; ) {
      o = !1;
      const i = r[r.length - 1], a = r[0];
      if (r.length >= 3 && pn(a, i) <= t)
        break;
      let c = -1, d = t, x = !1;
      for (let w = 0; w < n.length; w++) {
        const E = n[w], k = pn(i, E[0]), b = pn(i, E[E.length - 1]);
        k <= d && (d = k, c = w, x = !1), b <= d && (d = b, c = w, x = !0);
      }
      if (c >= 0) {
        const w = n.splice(c, 1)[0];
        x && w.reverse(), r.push(...w.slice(1)), o = !0;
      }
    }
    if (r.length >= 4 && pn(r[0], r[r.length - 1]) <= t && r.pop(), r.length >= 3) {
      const i = [];
      for (const a of r)
        (!i.length || pn(i[i.length - 1], a) > 1e-4) && i.push(a);
      i.length >= 3 && pn(i[0], i[i.length - 1]) <= 1e-4 && i.pop(), i.length >= 3 && s.push(i);
    }
  }
  return s;
}
function ap(e, t, n = 48) {
  const s = [];
  for (let r = 0; r < n; r++) {
    const o = 2 * Math.PI * r / n;
    s.push([e[0] + t * Math.cos(o), e[1] + t * Math.sin(o)]);
  }
  return s;
}
function cp(e, t, n = 24) {
  const s = t / 2, r = Math.max(0, e / 2 - s), o = [], i = Math.max(6, Math.round(n / 2));
  for (let a = 0; a <= i; a++) {
    const c = -Math.PI / 2 + Math.PI * a / i;
    o.push([r + s * Math.cos(c), s * Math.sin(c)]);
  }
  for (let a = 0; a <= i; a++) {
    const c = Math.PI / 2 + Math.PI * a / i;
    o.push([-r + s * Math.cos(c), s * Math.sin(c)]);
  }
  return o;
}
function lp(e) {
  for (const t of Sn(e, "property")) {
    const n = (Xt(t, 1) ?? "").trim().toLowerCase();
    if (n === "height" || n === "height_mm" || n === "3d_height" || n === "z_height") {
      const s = (Xt(t, 2) ?? "").trim().replace(/\s*mm$/i, ""), r = Number(s);
      if (Number.isFinite(r) && r > 0 && r <= 500)
        return r;
    }
  }
}
function up(e, t, n, s) {
  const r = t.toLowerCase(), o = e.toUpperCase();
  return /mountinghole|fiducial|testpoint|logo|silkscreen/.test(r) || /^(H|MH|TP|FID)\d/.test(o) ? 0 : /usb|hdmi|rj45|ethernet|jack|barrel|dc_jack|jst|molex|pinheader|pinsocket|terminalblock|din|sma|bnc/.test(r) || /^(J|CN|CON|P)\d/.test(o) ? /usb_c|usb-c/.test(r) ? 3.5 : 8.5 : /sw_|switch|button|tact|push|slide/.test(r) || /^(SW|BTN|S)\d/.test(o) ? 5 : /relay|transformer|buzzer|speaker|battery|holder/.test(r) ? 10 : /cp_radial|electrolytic|to-220|to-92|dip|sip/.test(r) ? 8 : /qfn|qfp|soic|tssop|ssop|bga|sot|ic|esp32|stm32|atmega|mcu/.test(r) || /^(U|IC)\d/.test(o) ? Math.min(4, Math.max(1.2, Math.min(n, s) * 0.25)) : /led|diode|0402|0603|0805|1206/.test(r) || /^(R|C|L|D|LED|FB|Q)\d/.test(o) ? 1.5 : 2.5;
}
function oc(e, t) {
  const n = t * Math.PI / 180, s = Math.cos(n), r = Math.sin(n);
  return [e[0] * s - e[1] * r, e[0] * r + e[1] * s];
}
function fp(e, t) {
  const n = t === "bottom" ? [["B.CrtYd"], ["B.Fab"], ["B.SilkS", "B.Silkscreen"]] : [["F.CrtYd"], ["F.Fab"], ["F.SilkS", "F.Silkscreen"]];
  for (const a of n) {
    let c = 1 / 0, d = -1 / 0, x = 1 / 0, w = -1 / 0;
    const E = (b, P) => {
      b < c && (c = b), b > d && (d = b), P < x && (x = P), P > w && (w = P);
    }, k = (b) => {
      const P = Xt(ut(b, "layer"), 1);
      return P !== void 0 && a.includes(P);
    };
    for (const b of e) {
      if (!Cl(b))
        continue;
      const P = b[0];
      if ((P === "fp_line" || P === "fp_rect") && k(b)) {
        const N = St(ut(b, "start")), C = St(ut(b, "end"));
        N && E(N[0], N[1]), C && E(C[0], C[1]);
      } else if (P === "fp_circle" && k(b)) {
        const N = St(ut(b, "center")), C = St(ut(b, "end"));
        if (N && C) {
          const _ = pn(N, C);
          E(N[0] - _, N[1] - _), E(N[0] + _, N[1] + _);
        }
      } else if (P === "fp_poly" && k(b)) {
        const N = ut(b, "pts");
        if (N)
          for (const C of Sn(N, "xy")) {
            const _ = St(C);
            _ && E(_[0], _[1]);
          }
      }
    }
    if (Number.isFinite(c) && d - c > 0.1 && w - x > 0.1)
      return { minX: c, maxX: d, minY: x, maxY: w };
  }
  let s = 1 / 0, r = -1 / 0, o = 1 / 0, i = -1 / 0;
  for (const a of Sn(e, "pad")) {
    const c = St(ut(a, "at")), d = ut(a, "size"), x = (mn(d, 1) ?? 0) / 2, w = (mn(d, 2) ?? x * 2) / 2;
    c && (s = Math.min(s, c[0] - x), r = Math.max(r, c[0] + x), o = Math.min(o, c[1] - w), i = Math.max(i, c[1] + w));
  }
  return Number.isFinite(s) && r - s > 0.1 && i - o > 0.1 ? { minX: s, maxX: r, minY: o, maxY: i } : null;
}
function qp(e, t, n = {}) {
  const s = n.maxBytes ?? 16777216, r = typeof t == "string" ? t : new TextDecoder().decode(t);
  if (r.length > s)
    throw new vn(h`The KiCad PCB file exceeds the ${(s / (1024 * 1024)).toFixed(0)} MiB limit.`);
  const o = sp(r), i = n.minHoleMm ?? 1.2, a = ut(o, "general"), c = n.thicknessMm ?? mn(ut(a ?? [], "thickness"), 1) ?? 1.6;
  if (!(c >= 0.1 && c <= 50))
    throw new vn(h("The KiCad board thickness must lie between 0.1 and 50 mm."));
  const d = [], x = [];
  for (const K of o) {
    if (!Cl(K))
      continue;
    const re = K[0];
    if (Xt(ut(K, "layer"), 1) === "Edge.Cuts") {
      if (re === "gr_rect") {
        const ae = St(ut(K, "start")), pe = St(ut(K, "end"));
        if (ae && pe) {
          const ve = Math.min(ae[0], pe[0]), Ie = Math.max(ae[0], pe[0]), L = Math.min(ae[1], pe[1]), R = Math.max(ae[1], pe[1]);
          Ie - ve > 1e-4 && R - L > 1e-4 && d.push([[ve, L], [Ie, L], [Ie, R], [ve, R]]);
        }
      } else if (re === "gr_circle") {
        const ae = St(ut(K, "center")), pe = St(ut(K, "end"));
        if (ae && pe) {
          const ve = pn(ae, pe);
          ve > 1e-4 && d.push(ap(ae, ve));
        }
      } else if (re === "gr_poly") {
        const ae = ut(K, "pts");
        if (ae) {
          const pe = Sn(ae, "xy").map(St).filter((ve) => !!ve);
          pe.length >= 3 && d.push(pe);
        }
      } else if (re === "gr_line") {
        const ae = St(ut(K, "start")), pe = St(ut(K, "end"));
        ae && pe && pn(ae, pe) > 1e-5 && x.push([ae, pe]);
      } else if (re === "gr_arc") {
        const ae = St(ut(K, "start")), pe = St(ut(K, "mid")), ve = St(ut(K, "end"));
        if (ae && pe && ve)
          x.push(op(ae, pe, ve));
        else if (ae && ve) {
          const Ie = mn(ut(K, "angle"), 1);
          if (Ie !== void 0) {
            const L = pn(ae, ve), R = Math.atan2(ve[1] - ae[1], ve[0] - ae[0]), z = -Ie * Math.PI / 180, de = Math.max(4, Math.min(48, Math.ceil(Math.abs(z) / (2 * Math.PI) * 64))), U = [];
            for (let fe = 0; fe <= de; fe++) {
              const be = R + z * fe / de;
              U.push([ae[0] + L * Math.cos(be), ae[1] + L * Math.sin(be)]);
            }
            x.push(U);
          }
        }
      }
    }
  }
  if (d.push(...ip(x)), !d.length)
    throw new vn(h("The KiCad PCB has no closed board outline on Edge.Cuts."));
  d.sort((K, re) => Math.abs(Nr(re)) - Math.abs(Nr(K)));
  const w = d[0], E = d.slice(1), k = w.map((K) => K[0]), b = w.map((K) => K[1]), P = Math.min(...k), N = Math.max(...k), C = Math.min(...b), _ = Math.max(...b), B = (P + N) / 2, A = (C + _) / 2, D = N - P, Z = _ - C, ee = (K) => [Number((K[0] - B).toFixed(4)), Number((K[1] - A).toFixed(4))], H = w.map(ee);
  Nr(H) < 0 && H.reverse();
  const W = E.map((K) => {
    const re = K.map(ee);
    return Nr(re) > 0 && re.reverse(), re;
  }), X = [...Sn(o, "footprint"), ...Sn(o, "module")], te = [], ie = [];
  let le = 0, ce = 0, ue = 0;
  for (const K of X) {
    const re = Xt(K, 1) ?? "", J = ut(K, "at"), ae = St(J) ?? [0, 0], pe = mn(J, 3) ?? 0, Ie = (Xt(ut(K, "layer"), 1) ?? "F.Cu") === "B.Cu" ? "bottom" : "top";
    let L = "", R = "";
    for (const De of Sn(K, "property")) {
      const Ae = Xt(De, 1), _e = Xt(De, 2) ?? "";
      Ae === "Reference" ? L = _e : Ae === "Value" && (R = _e);
    }
    if (!L || !R)
      for (const De of Sn(K, "fp_text")) {
        const Ae = Xt(De, 1), _e = Xt(De, 2) ?? "";
        Ae === "reference" && !L ? L = _e : Ae === "value" && !R && (R = _e);
      }
    for (const De of Sn(K, "pad")) {
      const Ae = Xt(De, 2);
      if (Ae !== "thru_hole" && Ae !== "np_thru_hole")
        continue;
      const _e = ut(De, "drill");
      if (!_e)
        continue;
      const Ve = Xt(_e, 1) === "oval", qe = mn(_e, Ve ? 2 : 1), Qe = Ve ? mn(_e, 3) : void 0;
      if (qe === void 0 || qe <= 0)
        continue;
      if (Math.max(qe, Qe ?? qe) < i) {
        le++;
        continue;
      }
      const We = ut(De, "at"), $t = St(We) ?? [0, 0], Mt = mn(We, 3) ?? 0, st = oc($t, pe), en = ae[0] + st[0] - B, tn = ae[1] + st[1] - A;
      if (Ve && Qe !== void 0 && Math.abs(qe - Qe) > 0.05) {
        const Cn = Math.max(qe, Qe), Jr = Math.min(qe, Qe), In = Mt + (Qe > qe ? 90 : 0);
        te.push({
          xMm: Number(en.toFixed(4)),
          yMm: Number(tn.toFixed(4)),
          diameterMm: Jr,
          slotLengthMm: Cn,
          angleDeg: Number(In.toFixed(3)),
          plated: Ae === "thru_hole"
        });
      } else
        te.push({
          xMm: Number(en.toFixed(4)),
          yMm: Number(tn.toFixed(4)),
          diameterMm: qe,
          plated: Ae === "thru_hole"
        });
    }
    const z = fp(K, Ie);
    if (!z)
      continue;
    const de = z.maxX - z.minX, U = z.maxY - z.minY, fe = lp(K), be = fe ?? up(L, re, de, U);
    if (!(be > 0))
      continue;
    fe !== void 0 ? ce++ : ue++;
    const ge = [(z.minX + z.maxX) / 2, (z.minY + z.maxY) / 2], xe = oc(ge, pe);
    ie.push({
      reference: L || re || "Part",
      value: R,
      footprint: re,
      side: Ie,
      xMm: Number((ae[0] + xe[0] - B).toFixed(4)),
      yMm: Number((ae[1] + xe[1] - A).toFixed(4)),
      widthMm: Number(de.toFixed(3)),
      depthMm: Number(U.toFixed(3)),
      heightMm: Number(be.toFixed(3)),
      heightSource: fe !== void 0 ? "property" : "estimated"
    });
  }
  const l = e.replace(/\.kicad_pcb$/i, "").trim() || "KiCad board", p = Ur(l);
  p.sketches = {};
  const f = ke(), u = {
    version: 1,
    id: f,
    name: `${l} outline`,
    plane: "XY",
    profile: { kind: "outline", id: ke(), points: H }
  };
  p.sketches[f] = u;
  const y = ke(), $ = {
    id: y,
    kind: "extrusion",
    featureVersion: 1,
    sketchId: f,
    distance: c,
    symmetric: !1,
    name: `${l} PCB`,
    color: "#2d7a47",
    transform: ct(),
    reference: !0
  };
  p.nodes[y] = $;
  let T = y;
  const q = [], F = c + 1;
  for (const K of W) {
    const re = ke(), J = ke(), ae = Nr(K) < 0 ? [...K].reverse() : K;
    p.sketches[J] = {
      version: 1,
      id: J,
      name: "Board cutout",
      plane: "XY",
      profile: { kind: "outline", id: ke(), points: ae }
    }, p.nodes[re] = {
      id: re,
      kind: "extrusion",
      featureVersion: 1,
      sketchId: J,
      distance: F,
      symmetric: !1,
      name: "Board cutout",
      color: "#2d7a47",
      transform: { position: [0, 0, -0.5], rotation: [0, 0, 0], scale: [1, 1, 1] },
      reference: !0
    }, q.push(re);
  }
  for (const K of te) {
    const re = ke();
    if (K.slotLengthMm && K.slotLengthMm > K.diameterMm) {
      const J = ke();
      p.sketches[J] = {
        version: 1,
        id: J,
        name: "Slot hole",
        plane: "XY",
        profile: { kind: "outline", id: ke(), points: cp(K.slotLengthMm, K.diameterMm) }
      }, p.nodes[re] = {
        id: re,
        kind: "extrusion",
        featureVersion: 1,
        sketchId: J,
        distance: F,
        symmetric: !1,
        name: "Slot hole",
        color: "#2d7a47",
        transform: { position: [K.xMm, K.yMm, -0.5], rotation: [0, 0, K.angleDeg ?? 0], scale: [1, 1, 1] },
        reference: !0
      };
    } else
      p.nodes[re] = {
        id: re,
        kind: "cylinder",
        radius: K.diameterMm / 2,
        height: F,
        segments: 32,
        name: "Board hole",
        color: "#2d7a47",
        transform: { position: [K.xMm, K.yMm, c / 2], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      };
    q.push(re);
  }
  if (q.length) {
    const K = ke();
    p.nodes[K] = {
      id: K,
      kind: "boolean",
      operation: "subtract",
      inputs: [y, ...q],
      name: `${l} PCB`,
      color: "#2d7a47",
      transform: ct(),
      reference: !0
    }, T = K;
  }
  if (p.roots.push(T), ie.length) {
    const K = [];
    for (const re of ie) {
      const J = ke(), ae = re.side === "top" ? c + re.heightMm / 2 : -re.heightMm / 2;
      p.nodes[J] = {
        id: J,
        kind: "box",
        size: [re.widthMm, re.depthMm, re.heightMm],
        name: re.value ? `${re.reference} (${re.value})` : re.reference,
        color: "#3b4252",
        transform: { position: [re.xMm, re.yMm, ae], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      }, K.push(J);
    }
    if (K.length === 1)
      p.roots.push(K[0]);
    else {
      const re = ke();
      p.nodes[re] = {
        id: re,
        kind: "boolean",
        operation: "union",
        inputs: K,
        name: `${l} components`,
        color: "#3b4252",
        transform: ct(),
        reference: !0
      }, p.roots.push(re);
    }
  }
  return p.version = Math.max(p.version, 16), {
    fragment: hn(p),
    report: {
      fileName: e,
      sizeMm: [Number(D.toFixed(3)), Number(Z.toFixed(3)), Number(c.toFixed(3))],
      offsetMm: [Number(B.toFixed(3)), Number(A.toFixed(3))],
      cutoutCount: W.length,
      holeCount: te.length,
      skippedSmallHoles: le,
      componentCount: ie.length,
      explicitHeightCount: ce,
      estimatedHeightCount: ue,
      holes: te,
      components: ie
    }
  };
}
function Yp(e) {
  const [t, n, s] = e.sizeMm;
  return `${[
    h`Imported KiCad board ${e.fileName} as reference: ${t.toFixed(1)} × ${n.toFixed(1)} × ${s.toFixed(2)} mm`,
    h`${String(e.holeCount)} holes${e.cutoutCount ? h`, ${String(e.cutoutCount)} cutouts` : ""}`,
    h`${String(e.componentCount)} components (${String(e.explicitHeightCount)} explicit heights, ${String(e.estimatedHeightCount)} estimated)`
  ].join("; ")}.`;
}
export {
  zo as ATTRIBUTION_3MF_PARTS,
  Xp as BrepFormatError,
  Hp as DEFAULT_FDM_SLICE_SETTINGS,
  N0 as DEFAULT_PRINTABILITY_SETTINGS,
  dg as DEFAULT_VIEW,
  Zp as FREECAD_LIMITS_DESKTOP,
  Qp as FREECAD_LIMITS_TABLET,
  e0 as FreecadError,
  t0 as GeometryResourceLimitError,
  n0 as IDENTITY_PLACEMENT,
  vn as KicadError,
  Wm as LDRAW_LIMITS_DESKTOP,
  Bp as LDRAW_LIMITS_TABLET,
  r0 as LDRAW_MIRROR_URL,
  Kh as LOST_VOLUME_SHARE,
  Ml as LYL_LIMITS_DESKTOP,
  Rp as LYL_LIMITS_TABLET,
  yo as LYL_READER_VERSION,
  $m as LYL_SCHEMAS,
  _t as LdrawError,
  nc as LdrawMissingError,
  Kt as LylError,
  K0 as MAX_MANUFACTURING_FINDINGS,
  X0 as MAX_OVERLAP_BODIES,
  jp as MESH_IMPORT_FORMATS,
  zh as MODEL_LIBRARY_MESH_CHECK_VERSION,
  Is as MODEL_LIBRARY_MESH_MAX_BYTES,
  yr as MODEL_LIBRARY_MESH_MAX_TRIANGLES,
  T0 as PRINTABILITY_CHECK_VERSION,
  s0 as RENDER_VIEWS,
  o0 as SLICER_ROLE_INFILL,
  i0 as SLICER_ROLE_INNER_WALL,
  a0 as SLICER_ROLE_OUTER_WALL,
  c0 as SLICER_ROLE_SKIN,
  l0 as SLICER_ROLE_SKIRT,
  _0 as TriangleBvh,
  u0 as assemblyCutJogs,
  f0 as bambuPackage,
  d0 as blobSource,
  hg as bookletPdf,
  q0 as checkManufacturing,
  Q0 as checkMechanism,
  Gf as checkMeshTopology,
  P0 as checkMinWall,
  Vh as checkModelLibrarySTL,
  R0 as checkPrintability,
  Ap as compareModelChange,
  ng as composePlacements,
  h0 as createGeometryKernel,
  Cp as describeLoss,
  Ip as describePieces,
  m0 as encodePNG,
  p0 as entriesLdrawLibrary,
  Mp as export3MF,
  $p as exportAttributed3MF,
  kp as exportAttributedSTL,
  Kp as exportDocumentLdraw,
  rp as exportLdrawPart,
  gm as exportMJCF,
  _p as exportMJCFArchive,
  z0 as exportMeshIssues,
  Zh as exportOBJ,
  Np as exportOBJArchive,
  Mm as exportSDF,
  Pp as exportSDFArchive,
  Bh as exportSTL,
  fm as exportURDF,
  Tp as exportURDFArchive,
  g0 as firstMaterial,
  U0 as formatExportMeshIssues,
  Yp as formatKicadReport,
  Jp as formatLdrawExport,
  Vp as formatLdrawReport,
  Fp as formatLylReport,
  b0 as getBundledFontData,
  om as import3MF,
  xl as importMeshFile,
  Hh as importOBJ,
  em as importPLY,
  ml as importSTL,
  Ep as insertKcadCatalogModel,
  vp as insertModelLibrarySTL,
  Sp as insertModelLibrarySource,
  Qo as inspectBodies,
  G0 as inspectSurfaceBlends,
  rg as invertPlacement,
  y0 as isFreecadFileName,
  sg as isIdentityPlacement,
  Jh as kcadCatalogFragment,
  qp as kicadImport,
  np as ldrawFileName,
  Up as ldrawImport,
  w0 as ldrawLibraryPath,
  Hm as ldrawPartName,
  Lp as lylImport,
  ei as massProperties,
  H0 as materialMeasures,
  ug as measureDesign,
  Dp as meshFileFragment,
  qh as meshPieces,
  x0 as normalizeFdmSettings,
  M0 as openLdrawMirror,
  $0 as openZipLdrawLibrary,
  pl as orientShells,
  eg as overlapsInPose,
  zp as packLdrawModel,
  k0 as packedColor,
  Xh as parseMTL,
  og as planFreecadImport,
  v0 as probeSections,
  mg as rasterize,
  S0 as readBrepTopology,
  E0 as readFreecadDocument,
  Rm as readLylMesh,
  Sm as readLylProject,
  A0 as renderBodies,
  F0 as repairMesh,
  ig as rotateVector,
  ys as scriptParts,
  C0 as sectionFrame,
  ag as sketchIslands,
  I0 as sketchLetters,
  cg as sketchLoops,
  O0 as sliceBodiesForFdm,
  V0 as symmetricEigen,
  j0 as textProfileOutlines,
  Op as withFaceColours
};
