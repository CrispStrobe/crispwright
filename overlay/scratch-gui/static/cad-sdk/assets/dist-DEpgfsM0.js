var Zl = Object.defineProperty;
var Ql = (e, t, n) => t in e ? Zl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Be = (e, t, n) => Ql(e, typeof t != "symbol" ? t + "" : t, n);
import { l as Pt, t as p, E as Bt, F as vi, P as Si, H as Ei, G as Ms, J as Ai, K as Ci, L as Oi, R as vo, O as Zt, N as Wo, Q as mn, T as mc, U as pc, V as ht, W as ks, X as Xo, x as Bn, Y as Hr, Z as Jr, _ as gc, $ as eu, a0 as $e, a1 as tu, a2 as nu, a3 as Ii, a4 as Js, a5 as ru, a6 as ji, a7 as Ni, a8 as Zr, a9 as Di, aa as Ti, ab as bc, ac as _i, ad as Ks, ae as Pi, af as su, ag as vn, ah as Ri, ai as So, aj as ou, ak as $s, al as yc, am as Eo, an as iu, ao as Li, ap as au, aq as Fi, ar as cu, as as Bi, at as wc, au as lu, av as uu, aw as fu, ax as du, o as pr, ay as zi, az as hu, aA as Ao, aB as Ui, aC as Vi, aD as mu, aE as pu, aF as gu, aG as bu, aH as yu, aI as wu, aJ as xu, aK as xc, aL as Mc, aM as Ln, aN as Mu, aO as ku, aP as $u, aQ as vu, aR as Un, aS as Su, aT as gr, aU as Ho, aV as Zo, aW as vs, aX as Qo, aY as Eu, aZ as Au, a_ as Cu, a$ as Ou, b0 as Iu, b1 as kc, b2 as ju, b3 as Nu, b4 as Du, b5 as Tu, b6 as _u, b7 as Pu, b8 as Ru, b9 as Lu, ba as Fu, bb as Bu, bc as Qr, bd as $c, be as vc, bf as zu, bg as Ji, bh as Uu, bi as Vu, bj as Ki, bk as Sc, bl as cn, bm as qi, bn as Ju, bo as Co, bp as nr, bq as Ku, br as qu, bs as Yu, bt as Ec, bu as Ac, bv as Cc, bw as Oc, bx as Ic, by as jc, bz as ct, bA as Yi, bB as Gu, bC as es, bD as Wu, bE as Gi, bF as Oo, bG as Xu, bH as qs, bI as Wi, bJ as Hu, bK as Zu, bL as Nc, bM as Kr, bN as Dc, bO as Qu, bP as Xi, bQ as Hi, bR as Zi, bS as ef, bT as Qi, bU as ms, bV as Tc, bW as Io, bX as _c, bY as Pc, bZ as tf, b_ as Ar, b$ as ea, c0 as ta, c1 as na, c2 as ra, c3 as sa, c4 as oa, c5 as ia, c6 as nf, c7 as rf, c8 as sf, c9 as of, ca as af, cb as Rc, cc as Lc, cd as ts, ce as cf, cf as aa, cg as lf, ch as ca, ci as la, cj as ua, ck as uf, cl as fa, cm as da, cn as ha, co as ma, cp as ff, cq as df, cr as hf, cs as mf, ct as pa, cu as pf, cv as ga, cw as ba, cx as ya, cy as wa, cz as gf, cA as bf, cB as yf, cC as wf, cD as xf, cE as Mf, cF as kf, cG as $f, cH as vf, cI as Ss, cJ as Sf, cK as Ef, cL as Af, cM as Cf, cN as Of, cO as If, cP as jf, cQ as Nf, cR as Df, cS as Tf, cT as _f, cU as Pf, cV as Rf, cW as Lf, cX as Ff, cY as Bf, cZ as zf, c_ as Uf, c$ as Fc, d0 as Bc, d1 as Vf, d2 as Jf, d3 as Kf, d4 as qf, d5 as Yf, d6 as Gf, d7 as Wf, d8 as Xf, d9 as Hf, da as Zf, db as Qf, dc as ed, dd as zc, de as Uc, df as td, dg as nd, dh as rd, di as sd, dj as od, dk as id, dl as ad, dm as cd, dn as ld, dp as ud, dq as kr, dr as yr, ds as ps, dt as Vc, du as ei, dv as Pr, dw as xa, dx as fd, dy as dd, dz as hd, dA as md, dB as pd, dC as en, dD as $r, dE as Jc, dF as gd, dG as bd, dH as yd, dI as wd, dJ as Kc, dK as ti, w as xd, k as Md, dL as Qt, dM as kd, dN as Kt, dO as $d, dP as Ma, dQ as qc, dR as Yc, dS as _t, dT as vd, dU as An, dV as jo, dW as Sd, dX as Ed, dY as Ys, dZ as Fr, d_ as Ad, d$ as Cd, e0 as Od, e1 as Id, e2 as jd, B as ka } from "./geometry.worker-wA6rM4T3.js";
import { e3 as v0, e4 as S0, e5 as E0, e6 as A0, e7 as C0, e8 as O0, e9 as I0, ea as j0, eb as N0, ec as D0, a as T0, d as _0, S as P0, c as R0, e as L0, ed as F0, b as B0, ee as z0, ef as U0, eg as V0, eh as J0, ei as K0, ej as q0, ek as Y0, el as G0, n as W0, em as X0, en as H0, eo as Z0, ep as Q0, eq as eg, er as tg, es as ng, et as rg, eu as sg, ev as og, ew as ig } from "./geometry.worker-wA6rM4T3.js";
import { D as cg, P as lg, T as ug, b as fg, c as dg } from "./printability-pVWSJ6Zc.js";
import { t as Nd, b as No, a as Dd, m as Gc, S as Td, c as _d, w as Pd, n as Rd } from "./mesh-repair-JW5YSGi_.js";
import { d as mg, r as pg } from "./mesh-repair-JW5YSGi_.js";
import { inspectBodies as ni, massProperties as ri } from "./inspect-llCRp4Ge.js";
import { exportMeshIssues as bg, formatExportMeshIssues as yg, symmetricEigen as wg } from "./inspect-llCRp4Ge.js";
import { MAX_MANUFACTURING_FINDINGS as Mg, checkManufacturing as kg } from "./manufacturing-lcZBPRc0.js";
import { inspectSurfaceBlends as vg } from "./blends-iffpLk7V.js";
import { MAX_OVERLAP_BODIES as Eg, materialMeasures as Ag } from "./materials-CN9CC_pL.js";
import { checkMechanism as Og, overlapsInPose as Ig } from "./mechanism-B-4LCzEx.js";
import { b as Ld } from "./exact/index-BVjR0Fhn.js";
import { c as Ng, i as Dg, a as Tg, p as _g, r as Pg, s as Rg, d as Lg } from "./exact/index-BVjR0Fhn.js";
import { measureDesign as Bg } from "./design-measure-CKw0oWVb.js";
import { D as Ug, b as Vg, r as Jg } from "./booklet-CHhU-Qzt.js";
const Fd = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]), At = (e) => !!e && typeof e == "object" && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
function Ke(e) {
  throw new Error(`Invalid session command: ${e}`);
}
const Gn = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(e) && !Fd.has(e);
function un(e, t) {
  Object.keys(e).some((n) => !t.includes(n)) && Ke("unsupported property");
}
function $a(e) {
  (!Array.isArray(e) || e.length > 2e3 || !Array.from(e).every(Gn) || new Set(e).size !== e.length) && Ke("expected distinct object identifiers");
}
function Bd(e) {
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
function va(e) {
  (!At(e) || typeof e.present != "boolean") && Ke("expected a before/after value"), un(e, e.present ? ["present", "value"] : ["present"]), e.present && (Object.hasOwn(e, "value") || Ke("missing value"), Bd(e.value));
}
const Wc = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,96}$/.test(e);
function Sa(e) {
  (!Array.isArray(e) || e.length > 2e3) && Ke("expected joint relationships");
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    At(n) || Ke("expected joint relationship"), un(n, ["id", "bodyA", "bodyB"]), (!Wc(n.id) || t.has(n.id) || !Gn(n.bodyA) || !Gn(n.bodyB) || n.bodyA === n.bodyB) && Ke("invalid joint relationship"), t.add(n.id);
}
const zd = /^[A-Za-z0-9@][A-Za-z0-9@/._+-]{0,127}$/;
function Xc(e) {
  At(e) || Ke("expected kernel identity"), un(e, ["id", "package", "version"]), [e.id, e.package, e.version].every((t) => typeof t == "string" && zd.test(t)) || Ke("invalid kernel identity");
}
function Ud(e) {
  if (At(e) || Ke("expected command context"), un(e, ["sketchJoints", "bodyOperations", "kernel"]), e.sketchJoints === void 0 && e.bodyOperations === void 0 && e.kernel === void 0 && Ke("expected command read dependencies"), e.kernel !== void 0 && Xc(e.kernel), e.sketchJoints !== void 0) {
    (!Array.isArray(e.sketchJoints) || !e.sketchJoints.length || e.sketchJoints.length > 256) && Ke("expected sketch joint context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.sketchJoints)
      At(n) || Ke("expected sketch joint context"), un(n, ["sketchId", "joints"]), (!Gn(n.sketchId) || t.has(n.sketchId)) && Ke("expected distinct sketch identifiers"), t.add(n.sketchId), Sa(n.joints);
  }
  if (e.bodyOperations !== void 0) {
    (!Array.isArray(e.bodyOperations) || !e.bodyOperations.length || e.bodyOperations.length > 2e3) && Ke("expected body operation context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.bodyOperations) {
      At(n) || Ke("expected body operation context"), un(n, ["bodyId", "kind", "joints", "tracers"]), (!Gn(n.bodyId) || t.has(n.bodyId) || n.kind !== "mirror" && n.kind !== "pattern") && Ke("expected distinct body operation identifiers"), t.add(n.bodyId), Sa(n.joints), (!Array.isArray(n.tracers) || n.tracers.length > 32) && Ke("expected tracer relationships");
      const s = /* @__PURE__ */ new Set();
      for (const r of n.tracers)
        At(r) || Ke("expected tracer relationship"), un(r, ["id", "bodyId"]), (!Wc(r.id) || s.has(r.id) || !Gn(r.bodyId)) && Ke("invalid tracer relationship"), s.add(r.id);
    }
  }
}
function Es(e) {
  if ((!At(e) || e.version !== 1) && Ke("unsupported command version"), e.kind === "undo" || e.kind === "redo")
    return un(e, ["version", "kind"]), { version: 1, kind: e.kind };
  if (e.kind === "select")
    return un(e, ["version", "kind", "ids"]), $a(e.ids), { version: 1, kind: "select", ids: [...e.ids] };
  e.kind !== "apply" && Ke("unknown command kind"), un(e, ["version", "kind", "projectId", "label", "changes", "selection", "context"]), (!Gn(e.projectId) || typeof e.label != "string") && Ke("missing project identity or label"), $a(e.selection), e.context !== void 0 && Ud(e.context), (!Array.isArray(e.changes) || !e.changes.length) && Ke("expected document changes");
  const t = [];
  for (const r of e.changes) {
    At(r) || Ke("expected a property change"), un(r, ["path", "before", "after"]);
    const o = r.path;
    (!Array.isArray(o) || !o.length || o.length > 128 || !Array.from(o).every((i) => typeof i == "string")) && Ke("invalid property path"), o[0] === "id" && Ke("commands must preserve the project identity"), va(r.before), va(r.after), yn(r.before, r.after) && Ke("empty property change"), t.push(o);
  }
  const n = t.map((r) => JSON.stringify(r)).sort();
  new Set(n).size !== n.length && Ke("duplicate property path");
  const s = new Set(n);
  for (const r of t)
    for (let o = 1; o < r.length; o++)
      s.has(JSON.stringify(r.slice(0, o))) && Ke("overlapping property paths");
  return structuredClone(e);
}
function Vd(e) {
  const t = Es(e);
  return t.kind === "undo" || t.kind === "redo" ? t.kind : t.kind === "select" ? `select ${JSON.stringify(t.ids)}` : `apply ${JSON.stringify(t)}`;
}
function Jd(e) {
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
    return Es({ version: 1, kind: "select", ids: r });
  const o = Es(r);
  return o.kind !== "apply" && Ke("apply requires a document command"), o;
}
const Hc = (e) => JSON.parse(JSON.stringify(e)), Ea = (e) => e === void 0 ? { present: !1 } : { present: !0, value: Hc(e) };
function yn(e, t) {
  if (e === t)
    return !0;
  const n = (a) => typeof a == "number" && !Number.isFinite(a) ? null : a && typeof a == "object" && !Array.isArray(a) && !At(a) ? Hc(a) : a, s = n(e), r = n(t);
  if (s === r)
    return !0;
  if (Array.isArray(s) || Array.isArray(r)) {
    if (!Array.isArray(s) || !Array.isArray(r) || s.length !== r.length)
      return !1;
    for (let a = 0; a < s.length; a++)
      if (!yn(s[a] === void 0 ? null : s[a], r[a] === void 0 ? null : r[a]))
        return !1;
    return !0;
  }
  if (!At(s) || !At(r))
    return !1;
  const o = Object.keys(s).filter((a) => s[a] !== void 0), i = Object.keys(r).filter((a) => r[a] !== void 0);
  return o.length === i.length && o.every((a) => Object.hasOwn(r, a) && yn(s[a], r[a]));
}
function Zc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function s(r) {
    if (n.has(r))
      return n.get(r);
    const o = e.nodes[r], i = !!o && (o.kind === "extrusion" || o.kind === "revolution" ? o.sketchId === t : Pt(o).some(s));
    return n.set(r, i), i;
  }
  return (e.joints ?? []).filter((r) => s(r.bodyA) || s(r.bodyB)).map(({ id: r, bodyA: o, bodyB: i }) => ({ id: r, bodyA: o, bodyB: i })).sort((r, o) => r.id < o.id ? -1 : r.id > o.id ? 1 : 0);
}
function Qc(e, t) {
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
function Aa(e) {
  if (e?.kind === "mirror")
    return { kind: e.kind, source: e.source, plane: e.plane, offset: e.offset };
  if (e?.kind === "pattern")
    return { kind: e.kind, source: e.source, pattern: e.pattern };
}
function Kd(e, t, n, s, r) {
  e.id !== t.id && Ke("commands must preserve the project identity");
  const o = [];
  function i(d, w, M) {
    if (!yn(d, w)) {
      if (At(d) && At(w) && M.length < 128) {
        for (const $ of /* @__PURE__ */ new Set([...Object.keys(d), ...Object.keys(w)]))
          i(Object.hasOwn(d, $) ? d[$] : void 0, Object.hasOwn(w, $) ? w[$] : void 0, [...M, $]);
        return;
      }
      o.push({ path: M, before: Ea(d), after: Ea(w) });
    }
  }
  i(e, t, []);
  const a = Object.entries(e.sketches ?? {}).filter(([d, w]) => !yn(w, t.sketches?.[d])).map(([d]) => ({ sketchId: d, joints: Zc(e, d) })), c = Object.values(e.nodes).flatMap((d) => d.kind !== "mirror" && d.kind !== "pattern" || yn(Aa(d), Aa(t.nodes[d.id])) ? [] : [{ bodyId: d.id, kind: d.kind, ...Qc(e, d.id) }]);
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
function Ca(e, t) {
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
function qd(e, t = {}) {
  const n = e.context?.kernel;
  if (!n)
    return;
  const s = (t.kernels ?? []).find((r) => r.id === n.id && r.package === n.package);
  if (!s)
    throw new Error(`Recorded command was built with the ${n.id} kernel (${n.package} ${n.version}), which this host does not provide`);
  if (s.version !== n.version)
    throw new Error(`Recorded command is stale: it was built with ${n.package} ${n.version}, but this host has ${s.version}`);
}
function Yd(e, t, n = {}) {
  if (t.projectId !== e.id)
    throw new Error("Recorded command belongs to a different project");
  qd(t, n);
  for (const r of t.context?.sketchJoints ?? [])
    if (!e.sketches || !Object.hasOwn(e.sketches, r.sketchId) || !yn(Zc(e, r.sketchId), r.joints))
      throw new Error(`Recorded command is stale: joint relationships changed for sketch ${r.sketchId}`);
  for (const r of t.context?.bodyOperations ?? [])
    if (e.nodes[r.bodyId]?.kind !== r.kind || !yn(Qc(e, r.bodyId), { joints: r.joints, tracers: r.tracers }))
      throw new Error(`Recorded command is stale: joint or tracer relationships changed for ${r.kind} ${r.bodyId}`);
  for (const r of t.changes) {
    const { parent: o, key: i } = Ca(e, r.path), a = Object.hasOwn(o, i) ? o[i] : void 0;
    if (r.before.present ? a === void 0 || !yn(a, r.before.value) : a !== void 0)
      throw new Error(`Recorded command is stale at ${r.path.join(".")}`);
  }
  const s = structuredClone(e);
  for (const r of t.changes) {
    const { parent: o, key: i } = Ca(s, r.path);
    r.after.present ? Object.defineProperty(o, i, { value: structuredClone(r.after.value), enumerable: !0, writable: !0, configurable: !0 }) : delete o[i];
  }
  return s.id !== e.id && Ke("commands must preserve the project identity"), (!At(s.nodes) || !t.selection.every((r) => Object.hasOwn(s.nodes, r))) && Ke("selection refers to a missing object"), s;
}
function Oa(e, t) {
  const n = Vd(e);
  function s(r) {
    if (!(!r || typeof r != "object" || Object.isFrozen(r))) {
      Object.freeze(r);
      for (const o of Object.values(r))
        s(o);
    }
  }
  return s(e), Object.freeze({ command: e, text: n, summary: t });
}
const Ia = 1e4, Gs = (e, t) => `${Math.round(e * Ia)},${Math.round(t * Ia)}`, Br = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function ja(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const [s, r] = e[n], [o, i] = e[(n + 1) % e.length];
    t += s * i - o * r;
  }
  return 0.5 * t;
}
function Gd(e, t = 1e-3) {
  const n = e.map(([r, o]) => [Br(r), Br(o)]);
  let s = !0;
  for (; s && n.length > 3; ) {
    s = !1;
    for (let r = 0; r < n.length; r++) {
      const o = n[(r - 1 + n.length) % n.length], i = n[r], a = n[(r + 1) % n.length], c = a[0] - o[0], d = a[1] - o[1], w = Math.hypot(c, d);
      if (w < 1e-9) {
        n.splice(r, 1), s = !0;
        break;
      }
      if (Math.abs((i[0] - o[0]) * d - (i[1] - o[1]) * c) / w <= t) {
        n.splice(r, 1), s = !0;
        break;
      }
    }
  }
  return n;
}
function Wd(e, t) {
  if (e.length < 12 || t.length < 12 || t.length % 3 !== 0)
    throw new Error(p("This mesh has too few triangles to convert to a solid."));
  let n = 1 / 0, s = -1 / 0;
  for (let N = 2; N < e.length; N += 3) {
    const E = e[N];
    E < n && (n = E), E > s && (s = E);
  }
  const r = s - n;
  if (!(r >= 0.05 && r <= 1e5))
    throw new Error(p("This mesh is too flat or out of range to convert to an extrusion solid."));
  const o = Math.max(1e-3, r * 1e-4), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let c = 0, d = 0, w = 0;
  const M = (N, E) => {
    const P = `${E}|${N}`, B = a.get(P) ?? 0;
    if (B > 0)
      B === 1 ? a.delete(P) : a.set(P, B - 1);
    else {
      const C = `${N}|${E}`;
      a.set(C, (a.get(C) ?? 0) + 1);
    }
  };
  for (let N = 0; N < t.length; N += 3) {
    const E = t[N] * 3, P = t[N + 1] * 3, B = t[N + 2] * 3, C = e[E], D = e[E + 1], Z = e[E + 2], ee = e[P], H = e[P + 1], W = e[P + 2], X = e[B], te = e[B + 1], ie = e[B + 2], le = ee - C, ce = H - D, ue = W - Z, l = X - C, m = te - D, f = ie - Z, u = ce * f - ue * m, y = ue * l - le * f, x = le * m - ce * l, T = Math.hypot(u, y, x);
    if (T < 1e-10)
      continue;
    const q = x / T;
    if (q > 0.995 && Math.abs(Z - s) <= o && Math.abs(W - s) <= o && Math.abs(ie - s) <= o) {
      c++;
      const F = Gs(C, D), G = Gs(ee, H), V = Gs(X, te);
      i.has(F) || i.set(F, [C, D]), i.has(G) || i.set(G, [ee, H]), i.has(V) || i.set(V, [X, te]), F !== G && M(F, G), G !== V && M(G, V), V !== F && M(V, F);
    } else if (q < -0.995 && Math.abs(Z - n) <= o && Math.abs(W - n) <= o && Math.abs(ie - n) <= o)
      d++;
    else if (Math.abs(q) < 0.02)
      w++;
    else
      throw new Error(p("This mesh is not a flat Z-extrusion (prismatic shape) and cannot be converted automatically."));
  }
  if (!c || !d || !w)
    throw new Error(p("This mesh is missing top, bottom, or side walls needed for prismatic conversion."));
  const $ = /* @__PURE__ */ new Map();
  for (const [N, E] of a) {
    const [P, B] = N.split("|");
    for (let C = 0; C < E; C++) {
      const D = $.get(P);
      D ? D.push(B) : $.set(P, [B]);
    }
  }
  const A = [];
  for (; $.size; ) {
    const N = $.keys().next().value, E = [N];
    let P = N;
    for (let C = 0; C < 4096; C++) {
      const D = $.get(P);
      if (!D || !D.length)
        throw new Error(p("The mesh top boundary is not closed and cannot be converted to an extrusion solid."));
      const Z = D.pop();
      if (D.length || $.delete(P), Z === N)
        break;
      E.push(Z), P = Z;
    }
    if (E.length < 3)
      continue;
    const B = Gd(E.map((C) => i.get(C)));
    B.length >= 3 && A.push(B);
  }
  const h = A.filter((N) => ja(N) > 1e-6), _ = A.filter((N) => ja(N) < -1e-6);
  if (h.length !== 1)
    throw new Error(p("Prismatic conversion currently supports meshes with a single outer contour."));
  if (_.length > 15)
    throw new Error(p("Prismatic conversion supports at most 15 interior holes."));
  if (h[0].length > 256 || _.some((N) => N.length > 256))
    throw new Error(p("The extracted 2D contour exceeds 256 corners."));
  return { zMin: Br(n), zMax: Br(s), height: Br(r), outer: h[0], holes: _ };
}
const Ws = /* @__PURE__ */ new WeakMap();
function an(e) {
  if (Ws.has(e))
    return Ws.get(e);
  let t;
  try {
    const n = Zt(e);
    t = { loft: n.usesLoft, smooth: n.usesSmoothLoft, pairing: n.usesLoftPairing, sweep: n.usesSweep, path: n.usesPath, helix: n.usesHelix, threadAngle: n.usesThreadAngle, profileLetOrTeardrop: n.usesProfileLet || n.usesTeardrop2d, shapes2d: n.usesShapes2d, patterns: n.usesPatterns, rib: n.usesRib };
  } catch {
    t = void 0;
  }
  return t !== void 0 && Object.isFrozen(e) && Ws.set(e, t), t;
}
function el(e) {
  return an(e)?.loft;
}
function tl(e) {
  return an(e)?.smooth;
}
function nl(e) {
  return an(e)?.pairing;
}
function rl(e) {
  return e.version === 1 && el(e) === !0;
}
function Xd(e, t) {
  let n = !1, s = !1, r = !1, o = !1, i = !1, a = !1, c = !1, d = !1, w = !1, M = !1, $ = !1;
  for (const [A, h] of Object.entries(t.nodes)) {
    if (h.kind !== "code")
      continue;
    s || (s = tl(h.program) === !0), r || (r = nl(h.program) === !0), o || (o = an(h.program)?.sweep === !0), i || (i = an(h.program)?.path === !0), a || (a = an(h.program)?.helix === !0), c || (c = an(h.program)?.threadAngle === !0), d || (d = an(h.program)?.profileLetOrTeardrop === !0), w || (w = an(h.program)?.shapes2d === !0), M || (M = an(h.program)?.patterns === !0), $ || ($ = an(h.program)?.rib === !0);
    const _ = e.nodes[A], N = _?.kind === "code" ? _.program : void 0;
    if (N && (N === h.program || Bt(N, h.program))) {
      n || (n = h.program.version === 2);
      continue;
    }
    let E = h.program.version;
    N && E === 1 && !rl(N) && (E = 2), E === 2 && el(h.program) === !1 && (E = 1), E !== h.program.version && (t.nodes[A] = { ...h, program: { ...h.program, version: E } }), n || (n = E === 2);
  }
  n && t.version < 42 && (t.version = 42), s && t.version < 43 && (t.version = 43), r && t.version < 46 && (t.version = 46), o && t.version < vi && (t.version = vi), i && t.version < Si && (t.version = Si), a && t.version < Ei && (t.version = Ei), c && t.version < Ms && (t.version = Ms), d && t.version < Ai && (t.version = Ai), w && t.version < Ci && (t.version = Ci), M && t.version < Oi && (t.version = Oi), $ && t.version < vo && (t.version = vo);
}
function Do(e) {
  if (e) {
    if (e.kind === "boolean")
      return e.inputs[0];
    if (e.kind === "exact-feature" || e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib")
      return e.source;
  }
}
function As(e, t) {
  const n = [];
  for (let s = t, r = 0; !e.roots.includes(s) && r < 64; r++) {
    const o = Object.values(e.nodes).find((i) => Pt(i).includes(s));
    if (!o)
      break;
    n.push(o.id), s = o.id;
  }
  return n;
}
function Hd(e, t, n, s = 0) {
  const r = structuredClone(e), o = r.nodes[t];
  if (!o)
    throw new Error(p`Step not found: ${t}`);
  const i = o.kind === "boolean" ? o.inputs[s] : Do(o);
  if (i) {
    const d = n(i);
    return r.nodes[d.id] = d, o.kind === "boolean" ? o.inputs = o.inputs.map((w, M) => M === s ? d.id : w) : (o.kind === "exact-feature" || o.kind === "mirror" || o.kind === "pattern" || o.kind === "split" || o.kind === "rib") && (o.source = d.id), { document: r, insertedId: d.id, downstream: [t, ...As(r, t)] };
  }
  const a = n(t);
  r.nodes[a.id] = a;
  const c = Object.values(r.nodes).find((d) => d.id !== a.id && Pt(d).includes(t));
  return c ? (c.kind === "boolean" ? c.inputs = c.inputs.map((d) => d === t ? a.id : d) : c.kind === "exact-feature" ? (c.source === t && (c.source = a.id), c.others && (c.others = c.others.map((d) => d === t ? a.id : d))) : (c.kind === "mirror" || c.kind === "pattern" || c.kind === "split" || c.kind === "rib") && c.source === t && (c.source = a.id), { document: r, insertedId: a.id, downstream: [c.id, ...As(r, c.id)] }) : (r.roots = r.roots.map((d) => d === t ? a.id : d), { document: r, insertedId: a.id, downstream: [] });
}
function sl(e) {
  return e ? e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib" || e.kind === "exact-feature" && !e.others?.length : !1;
}
function To(e, t) {
  const n = [], s = /* @__PURE__ */ new Set();
  for (let r = t; r !== void 0 && e.nodes[r] && !s.has(r); r = Do(e.nodes[r]))
    s.add(r), n.unshift(r);
  for (; ; ) {
    const r = n[n.length - 1], o = Object.values(e.nodes).find((i) => Do(i) === r && !s.has(i.id));
    if (!o)
      return n;
    s.add(o.id), n.push(o.id);
  }
}
function si(e, t) {
  const n = To(e, t), s = n.indexOf(t), r = (a) => a > 0 && a < n.length && sl(e.nodes[n[a]]);
  if (!r(s))
    return;
  let o = s, i = s;
  for (; r(o - 1); )
    o--;
  for (; r(i + 1); )
    i++;
  return { from: s, first: o, last: i };
}
const Zd = /* @__PURE__ */ new Set(["positionX", "positionY", "positionZ", "rotationX", "rotationY", "rotationZ", "scaleX", "scaleY", "scaleZ"]), Qd = ["transform", "color", "finish", "physics", "role", "reference"];
function ol(e, t, n) {
  if (!e.nodes[t])
    throw new Error(p`Step not found: ${t}`);
  const s = si(e, t);
  if (!s)
    throw new Error(p("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  if (!Number.isInteger(n) || n === s.from)
    throw new Error(p("The step is there already."));
  if (n < s.first)
    throw new Error(p("Cannot reorder past a base solid or multi-input feature."));
  if (n > s.last)
    throw new Error(s.last === To(e, t).length - 1 ? p("This step is already at the end of its feature chain.") : p("Cannot reorder past a base solid or multi-input feature."));
  const r = To(e, t), o = [...r];
  o.splice(s.from, 1), o.splice(n, 0, t);
  const i = Math.min(s.from, n), a = Math.max(s.from, n), c = r[a], d = o[a], w = { ...e.nodes }, M = (_) => e.nodes[_];
  for (let _ = i; _ <= a; _++) {
    const N = { ...M(o[_]), source: o[_ - 1] }, E = M(r[_]);
    for (const P of Qd)
      E[P] === void 0 ? delete N[P] : N[P] = structuredClone(E[P]);
    N.kind === "exact-feature" && delete N.display, w[o[_]] = N;
  }
  const $ = M(c), A = e.nodes[$.source];
  (!e.nodes[$.source] || !$.name.includes(A.name) && $.kind !== "rib") && (w[d] = { ...w[d], name: $.name }, w[c] = { ...w[c], name: e.nodes[d].name });
  const h = { ...e, nodes: w };
  if (c !== d) {
    const _ = (E) => E === c ? d : Array.isArray(E) ? E.map(_) : E && typeof E == "object" ? Object.fromEntries(Object.entries(E).map(([P, B]) => [P, _(B)])) : E, N = new Set(r.slice(0, a + 1));
    for (const [E, P] of Object.entries(w)) {
      if (N.has(E))
        continue;
      const B = P;
      let C;
      for (const D of ["source", "inputs", "others", "sections"])
        B[D] !== void 0 && JSON.stringify(B[D]).includes(c) && (C ?? (C = { ...B }), C[D] = _(B[D]));
      C && (w[E] = C);
    }
    h.roots = e.roots.map((E) => E === c ? d : E);
    for (const E of ["assembly", "joints", "tracers", "drawings", "requirements", "instructions", "simulation", "sketches"])
      e[E] && (h[E] = _(e[E]));
  }
  e.parametric && (h.parametric = { ...e.parametric, bindings: e.parametric.bindings.map((_) => {
    const N = Zd.has(_.property) ? r.indexOf(_.nodeId) : -1;
    return N >= i && N <= a ? { ..._, nodeId: o[N] } : _;
  }) });
  for (const _ of [...o.slice(a + 1), ...As(h, o[o.length - 1])]) {
    const N = w[_];
    if (N?.kind === "exact-feature" && N.display) {
      const E = { ...N };
      delete E.display, w[_] = E;
    }
  }
  return structuredClone(h);
}
function eh(e, t, n) {
  const s = si(e, t);
  if (!s)
    throw new Error(p("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  return ol(e, t, s.from + (n === "earlier" ? -1 : 1));
}
const th = { stl: "sidecar", "3mf": "embedded", obj: "comments", urdf: "comments", mjcf: "comments", sdf: "comments", step: "comments", ldraw: "comments", dxf: "comments" }, _o = (e, t) => e.roots.includes(t) && !e.nodes[t].reference && e.nodes[t].role !== "hole", il = (e) => typeof e == "string" && !!e.trim() && e.length <= 4096 && !/[\u0000-\u001f]/.test(e);
function al(e, t, n) {
  const s = mn(e), r = (n?.length ? n : s.roots).filter((M) => _o(s, M)), o = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  if (s.version >= 5) {
    const M = ($) => {
      if (i.has($))
        return;
      i.add($);
      const A = s.nodes[$], h = [...A.provenance ?? []];
      o.push({ id: $, provenanceIds: h }), h.forEach((_) => a.add(_)), pc(A).forEach(M);
    };
    r.forEach(M);
  }
  const c = (s.version >= 5 ? s.provenance?.records ?? [] : []).filter((M) => a.has(M.id)), d = c.length > 0, w = th[t];
  return { format: t, rootIds: r, attributed: d, records: c, nodes: o, carrier: w, terms: mc(c), notesRequired: d && (w === "sidecar" || w === "embedded") };
}
function nh(e, t, n = {}) {
  const s = al(e, t, n.rootIds);
  if (s.terms.nonCommercial.length && !n.nonCommercial)
    throw new Wo(s.terms.nonCommercial, "export");
  if (s.notesRequired && !il(n.modificationNotes))
    throw new Error(p("Describe changes since insertion accurately (modificationNotes), including when unchanged."));
  return s;
}
function rh(e, t) {
  const [n, s, r] = e.scale, o = Math.abs(n - s) < 1e-9 && Math.abs(s - r) < 1e-9, i = t.rotation.some((M) => Math.abs(M) > 1e-9);
  if (!o && i)
    throw new Error(p("The feature was stretched after it was made, so it cannot be removed. Reset its scale first."));
  const a = ks(e.rotation), c = ks(t.rotation), d = [0, 1, 2].flatMap((M) => [0, 1, 2].map(($) => a[3 * M] * c[$] + a[3 * M + 1] * c[3 + $] + a[3 * M + 2] * c[6 + $])), w = e.rotation.every((M) => M === 0) ? [...t.rotation] : i ? Xo(d) : [...e.rotation];
  return { position: Bn(t.position, e), rotation: w, scale: t.scale.map((M, $) => M * e.scale[$]) };
}
function sh(e, t) {
  const n = e.nodes[t];
  if (n?.kind !== "exact-feature")
    throw new Error(p("Select an exact feature"));
  const s = e.nodes[n.source], r = e.roots.indexOf(t), o = (w) => w === t ? s.id : Array.isArray(w) ? w.map(o) : w && typeof w == "object" ? Object.fromEntries(Object.entries(w).map(([M, $]) => [M, o($)])) : w, { physics: i, role: a, ...c } = s, d = new Set(e.roots.filter((w) => w !== t).map((w) => e.nodes[w].name));
  e.nodes[s.id] = {
    ...c,
    color: n.color,
    transform: rh(n.transform, s.transform),
    ...n.physics ? { physics: n.physics } : {},
    ...n.role ? { role: n.role } : {},
    ...r >= 0 ? { name: ht(s.name, d) } : {}
  };
  for (const w of Object.values(e.nodes))
    w.id !== t && ("source" in w && w.source === t || Pt(w).includes(t)) && (e.nodes[w.id] = { ...w, ..."source" in w && w.source === t ? { source: s.id } : {}, ..."inputs" in w ? { inputs: w.inputs.map((M) => M === t ? s.id : M) } : {} });
  r >= 0 && (e.roots[r] = s.id), delete e.nodes[t];
  for (const w of n.others ?? [])
    !e.roots.includes(w) && !Object.values(e.nodes).some((M) => Pt(M).includes(w)) && e.roots.splice(r >= 0 ? e.roots.indexOf(s.id) + 1 : e.roots.length, 0, w);
  e.parametric && (e.parametric.bindings = e.parametric.bindings.filter((w) => w.nodeId !== t));
  for (const w of ["assembly", "joints", "tracers", "drawings"])
    e[w] && (e[w] = o(e[w]));
  return s.id;
}
function cl(e, t, n) {
  const s = [];
  for (const o of e) {
    const i = { ...structuredClone(o), id: $e(), bodyA: t.get(o.bodyA), bodyB: t.get(o.bodyB) };
    i.control && [...n, ...s].some((a) => a.control?.port === i.control.port) && (i.control = { port: Sc([...n, ...s]) }), s.push(i);
  }
  const r = new Map(e.map((o, i) => [o.id, s[i].id]));
  for (const o of s)
    if (o.gearMesh) {
      const i = r.get(o.gearMesh.joint);
      i ? o.gearMesh = { ...o.gearMesh, joint: i } : delete o.gearMesh;
    }
  return s;
}
const Vn = (e, t) => {
  if (t?.size)
    for (const [n, s] of t) {
      const r = e.sketches?.[n];
      r && typeof r.plane == "object" && "face" in r.plane && !r.plane.at && (e.sketches[n] = { ...r, plane: { face: r.plane.face, frame: structuredClone(s) } });
    }
};
function Le(e, t) {
  if (!(e.version >= t)) {
    if (vn(e), e.version < 6 && Object.hasOwn(e, "modelSource"))
      throw new Error(p("Legacy modelSource data cannot be overwritten"));
    Ln(e), e.version = t;
  }
}
function Pn(e, t) {
  if (Ao(t).some((n) => Eu(n.relations)) && Le(e, Au), t.kind === "space")
    Le(e, ju(t) ? Cu : t.meets || Nu(t) ? Ou : Du(t) ? Iu : kc);
  else if (t.kind === "drawing")
    Le(e, Lu(t).length ? Tu : Fu(t) ? _u : t.made?.length ? Pu : Ru);
  else if (t.kind === "region" && t.edgeMatches !== void 0)
    Le(e, 38);
  else if (t.kind === "region" && t.placements !== void 0)
    Le(e, Array.isArray(t.placements) && t.placements.some((n) => n?.referenceEdge !== void 0 || n?.targetEdge !== void 0) ? 37 : 36);
  else if (t.kind === "region" && Bu(t))
    Le(e, 35);
  else if (t.kind === "outline" && t.relations !== void 0) {
    const n = new Set(t.relations.map((s) => s.kind));
    Le(e, n.has("arc-tangent") ? 34 : n.has("tangent") ? 33 : n.has("radius") ? 32 : 31);
  } else t.kind === "path" ? Le(e, t.segmentConstraints !== void 0 ? 28 : t.anchors !== void 0 || t.vertexIds !== void 0 ? 16 : 15) : e.version < 3 && (e.version = 3);
}
function Na(e, t, n, s, r) {
  const o = Rc(e.sketches?.[n]?.plane);
  return Le(e, s.axisCurve !== void 0 || o ? Lc : 12), e.nodes[t] = {
    id: t,
    kind: "revolution",
    featureVersion: 1,
    sketchId: n,
    angle: s.angle,
    ...s.axisOffset === void 0 ? {} : { axisOffset: s.axisOffset },
    ...s.axisCurve === void 0 ? {} : { axisCurve: s.axisCurve },
    name: ht(p("Revolution"), new Set(e.roots.map((i) => e.nodes[i].name))),
    color: "#eea52b",
    transform: { ...ct(), position: r }
  }, e.roots.push(t), [t];
}
const ll = (e) => e === "rib" ? {
  selection: p("Select one top-level body for the rib"),
  joints: p("Detach this body’s joints before adding a rib"),
  tracers: p("Remove this body’s motion tracers before adding a rib")
} : e === "split" ? {
  selection: p("Select one top-level body to split"),
  joints: p("Detach this body’s joints before splitting it"),
  tracers: p("Remove this body’s motion tracers before splitting it")
} : e === "mirror" ? {
  selection: p("Select one top-level body to mirror"),
  joints: p("Detach this body’s joints before mirroring"),
  tracers: p("Remove this body’s motion tracers before mirroring")
} : e === "exact-feature" ? {
  selection: p("Select a top-level body for the exact feature"),
  joints: p("Detach this body’s joints before adding an exact feature"),
  tracers: p("Remove this body’s motion tracers before adding an exact feature")
} : {
  selection: p("Select one top-level body to pattern"),
  joints: p("Detach this body’s joints before patterning"),
  tracers: p("Remove this body’s motion tracers before patterning")
}, Po = (e, t) => e === "thicken" ? p`Thickened ${t}` : e === "join" ? p`Join of ${t}` : e === "split" ? p`${t}, cut` : e === "sheet-fillet" ? p`Fillet of ${t}` : e === "trim" ? p`${t} trimmed` : e === "extend" ? p`${t} extended` : e === "fillet" ? p`Fillet of ${t}` : e === "chamfer" ? p`Chamfer of ${t}` : e === "shell" ? p`Shell of ${t}` : e === "draft" ? p`Draft of ${t}` : e === "remove-faces" ? p`Defeatured ${t}` : e === "remove-fillets" ? p`Unfilleted ${t}` : e === "offset-pull" ? p`Offset and pull on ${t}` : e === "offset-faces" ? p`Push-pull on ${t}` : e === "move-faces" ? p`${t}, moved faces` : e === "replace-faces" ? p`${t}, replaced face` : e === "dome-faces" ? p`Dome on ${t}` : e === "split-faces" || e === "mark" ? p`${t}, split face` : e === "sheet" ? p`Sheet of ${t}` : e === "flange" ? p("Flange") : e === "bend" ? p("Bend") : e === "hem" ? p("Hem") : e === "extrude" ? p`Extrusion on ${t}` : e === "cut" ? p`Cut in ${t}` : p("Cut-out"), Ro = (e) => e.operation === "offset-pull" ? jf : Vf(e) ? Nf : Jf(e.operation) ? Df : e.operation === "replace-faces" ? Tf : Kf(e) ? _f : qf(e) ? Pf : Yf(e) ? Rf : Gf(e) ? Lf : _c(e) ? ms : Pc(e) ? Tc : Wf(e) ? Ff : Xf(e) ? Bf : Hf(e) ? zf : Zf(e) ? Uf : Qf(e) ? Io : ed(e) ? Eo : zc(e) ? Fc : Uc(e) ? $s : td(e.edges) ? Bc : 41, ul = (e) => e.mode === "path" ? nd : e.mode === "points" ? rd : e.mode === "linear" && od(e) ? sd : 14;
function rr(e, t, n) {
  const { kind: s, source: r } = n, o = e.nodes[r], i = e.roots.indexOf(r), a = ll(s);
  if (i < 0 || !o || o.reference)
    throw new Error(a.selection);
  if (e.joints?.some((w) => w.bodyA === r || w.bodyB === r))
    throw new Error(a.joints);
  if (e.tracers?.some((w) => w.bodyId === r))
    throw new Error(a.tracers);
  Le(e, s === "mirror" ? 13 : s === "pattern" ? ul(n.pattern) : s === "rib" ? vo : Ro(n));
  const c = o.physics, d = s === "mirror" ? p`Mirror of ${o.name}` : s === "pattern" ? p`Pattern of ${o.name}` : s === "rib" ? o.name : Po(n.operation, o.name);
  return e.nodes[t] = {
    ...n,
    id: t,
    name: ht(d, new Set(e.roots.map((w) => e.nodes[w].name))),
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
function sr(e, t, n) {
  on(e, t);
  const s = ll(n), r = (o, i = /* @__PURE__ */ new Set()) => o === t ? !0 : i.has(o) ? !1 : (i.add(o), Pt(e.nodes[o]).some((a) => r(a, i)));
  if (e.joints?.some((o) => r(o.bodyA) || r(o.bodyB)))
    throw new Error(s.joints);
  if (e.tracers?.some((o) => r(o.bodyId)))
    throw new Error(s.tracers);
}
const Cs = (e, t, n) => t === n || Pt(e.nodes[t]).some((s) => Cs(e, s, n));
function or(e) {
  return Object.fromEntries(Oo.filter((t) => e[t] !== void 0).map((t) => [t, structuredClone(e[t])]));
}
const gs = (e) => ({
  ...e,
  ...e.provenance !== void 0 ? { provenance: structuredClone(e.provenance) } : {},
  transform: { position: [...e.transform.position], rotation: [...e.transform.rotation], scale: [...e.transform.scale] },
  ...e.kind === "box" ? { size: [...e.size] } : {},
  ...e.kind === "boolean" ? { inputs: [...e.inputs] } : {},
  ...e.kind === "split" ? { normal: [...e.normal] } : {}
}), oh = (e, t) => e.kind === "mesh" && t.kind === "mesh" ? e.positions !== t.positions && (e.positions.length !== t.positions.length || !e.positions.every((n, s) => n === t.positions[s])) || e.indices !== t.indices && (e.indices.length !== t.indices.length || !e.indices.every((n, s) => n === t.indices[s])) ? !1 : Bt({ ...e, positions: null, indices: null }, { ...t, positions: null, indices: null }) : Bt(e, t);
function Xs(e, t) {
  for (const n of Object.keys(e))
    delete e[n];
  for (const [n, s] of Object.entries(t))
    Object.defineProperty(e, n, { value: s, enumerable: !0, writable: !0, configurable: !0 });
}
function on(e, t) {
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
      throw new Error(p`Edit ${n.name} through its shape parameters, or detach its generator first`);
  }
}
function bs(e, t) {
  const n = (s) => {
    const r = e.nodes[s];
    return r.kind === "loft" || r.kind === "code" ? gr(r).includes(t) : Ho(r) || r.kind === "rib" && r.sketchId === t ? r.sketchId === t : r.kind === "pattern" && gr(r).includes(t) || Pt(r).some(n);
  };
  if (e.joints?.some((s) => n(s.bodyA) || n(s.bodyB)))
    throw new Error(p("Detach joints before editing their sketches"));
}
function ir(e, t, n) {
  const s = e.sketches?.[t];
  if (!s)
    throw new Error(p("Sketch does not exist"));
  bs(e, t);
  const r = { ...s, ...structuredClone(n) };
  if (r.profile.id !== s.profile.id || r.profile.kind !== s.profile.kind && r.profile.kind !== "drawing")
    throw new Error(p("Keep sketch profile identity and kind when editing"));
  n.profile && (Pn(e, r.profile), r.profile.kind === s.profile.kind && Su(s.profile, r.profile, $e)), r.artworkProfile !== void 0 && e.version < 40 ? e.version = 40 : r.artworkSourceId !== void 0 && e.version < 39 && (e.version = 39), e.sketches[t] = r;
}
function Hs(e) {
  const t = [];
  for (const [n, s] of Object.entries(e.sketches ?? {})) {
    if (s.profile?.kind !== "region" || s.profile.placements === void 0)
      continue;
    const r = yu(s.profile, (o) => pr(o, e));
    r !== s.profile && (e.sketches[n] = { ...s, profile: r }, t.push(n));
  }
  return t;
}
const Da = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "drawing" && !pu(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []), Ta = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "space" && !gu(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []);
function ns(e, t) {
  return Object.values(t.sketches ?? {}).flatMap((n) => Ao(n.profile).flatMap((s) => {
    if (!s.relations?.length)
      return [];
    const r = e.sketches?.[n.id]?.profile, o = r && Ao(r).find((M) => M.id === s.id), i = s === o || Bt(s, o);
    if (i && t.parametric === e.parametric)
      return [];
    const a = Ui(s, (M) => pr(M, t), (M) => pr(M, t, "deg"));
    if (i && Bt(a, Ui(s, (M) => pr(M, e), (M) => pr(M, e, "deg"))))
      return [];
    const c = { points: s.points, constraints: a.filter((M) => !Vi(M)) }, d = a.filter(Vi), w = wc(c, s.points);
    return w && mu(s.points, s.bulges, d) ? [] : [{ sketch: n, profile: s, request: c, curves: d, chordsSatisfied: w }];
  }));
}
function _a(e, t, n, s, r = !1) {
  const o = new Map(Object.keys(t.nodes).map(($) => [$, $e()]));
  Math.max(e.version, t.version) >= 5 && (vn(e), vn(t)), t.version >= 8 && e.version < 8 && Ln(e);
  const i = !e.roots.length && e.simulation === void 0;
  if (i && t.version >= 8 && t.simulation && (e.simulation = structuredClone(t.simulation)), t.version >= Co && t.simulation?.collisionExclusions?.length) {
    const $ = t.simulation.collisionExclusions.map(([h, _]) => [o.get(h), o.get(_)]), A = e.simulation ?? Ef();
    e.simulation = { ...A, collisionExclusions: i ? $ : [...A.collisionExclusions ?? [], ...$] };
  }
  e.version = Math.max(e.version, t.version);
  const a = new Map((t.version >= 5 ? t.provenance?.records ?? [] : []).map(($) => [$.id, $e()]));
  t.version >= 5 && t.provenance && (e.provenance = { version: 1, records: [...e.provenance?.records ?? [], ...t.provenance.records.map(($) => ({ ...structuredClone($), id: a.get($.id) }))] });
  const c = new Map(Object.keys(t.sketches ?? {}).map(($) => [$, $e()])), d = /* @__PURE__ */ new Map();
  for (const $ of new Set(Object.values(t.sketches ?? {}).flatMap((A) => typeof A.plane == "object" && "datum" in A.plane ? [A.plane.datum] : []))) {
    const A = t.datumPlanes?.[$];
    if (!A)
      continue;
    if (Bt(e.datumPlanes?.[$], A)) {
      d.set($, $);
      continue;
    }
    const h = $e();
    d.set($, h), e.datumPlanes = { ...e.datumPlanes, [h]: { ...structuredClone(A), id: h, name: ht(A.name, new Set(Object.values(e.datumPlanes ?? {}).map((_) => _.name))) } };
  }
  for (const [$, A] of Object.entries(t.sketches ?? {})) {
    e.sketches ?? (e.sketches = {});
    const h = structuredClone(A);
    h.id = c.get($), h.profile.id = $e(), delete h.artworkSourceId, delete h.artworkProfile, typeof h.plane == "object" && "face" in h.plane ? h.plane = { ...h.plane, face: Qo(h.plane.face, (_) => o.get(_)) } : typeof h.plane == "object" && (h.plane = { datum: d.get(h.plane.datum) ?? h.plane.datum }), h.profile.kind === "drawing" && Cc(h.profile, (_) => o.get(_)), h.profile.kind === "space" && h.profile.on && (h.profile.on.sketch = c.get(h.profile.on.sketch) ?? h.profile.on.sketch), e.sketches[h.id] = h;
  }
  const w = new Set(e.roots.map(($) => e.nodes[$].name));
  for (const [$, A] of Object.entries(t.nodes)) {
    const h = gs(A);
    t.version >= 5 && h.provenance && (h.provenance = h.provenance.map((_) => a.get(_))), h.id = o.get($), (Ho(h) || h.kind === "rib") && (h.sketchId = c.get(h.sketchId)), h.kind === "loft" && Oc(h, (_) => c.get(_), (_) => o.get(_)), h.kind === "code" && h.sweep && (h.sweep = Ic(h.sweep, (_) => c.get(_))), h.kind === "pattern" && (h.pattern = jc(h.pattern, (_) => c.get(_))), h.kind === "exact-feature" && h.sketchId && (h.sketchId = c.get(h.sketchId)), h.kind === "boolean" && (h.inputs = h.inputs.map((_) => o.get(_))), (h.kind === "mirror" || h.kind === "split" || h.kind === "rib" || h.kind === "pattern" || h.kind === "exact-feature" || h.kind === "instance") && (h.source = o.get(h.source)), h.kind === "exact-feature" && Object.assign(h, vs(h, (_) => o.get(_))), t.roots.includes($) && n(h), e.nodes[h.id] = h;
  }
  Zo(e, o.values(), ($) => o.get($)), Ec(t, e, o, c.values()), t.parametric || Ac(t, e, o);
  const M = t.roots.map(($) => o.get($));
  e.roots.push(...M);
  for (const $ of M)
    e.nodes[$].name = ht(e.nodes[$].name, w), w.add(e.nodes[$].name);
  if (s && Af(e, t, o, s, c, [...d.values()].filter(($) => !t.datumPlanes?.[$])), t.version >= 8 && t.tracers?.length && (e.version < 8 && Ln(e), e.tracers = [...e.tracers ?? [], ...t.tracers.map(($) => ({ ...structuredClone($), id: $e(), bodyId: o.get($.bodyId) }))]), t.joints?.length && (e.joints = [...e.joints ?? [], ...cl(t.joints, o, e.joints ?? [])]), t.assembly?.groups?.length) {
    const $ = new Map(t.assembly.groups.map((_) => [_.id, $e()])), A = e.assembly ?? { version: 1 }, h = (t.assembly.views ?? []).map((_) => ({ ...structuredClone(_), id: $e(), steps: _.steps.map((N) => ({ ...structuredClone(N), id: $e(), ...N.group !== void 0 ? { group: $.get(N.group) } : {}, ...N.bodies ? { bodies: N.bodies.map((E) => o.get(E)) } : {} })) }));
    e.assembly = { ...A, groups: [...A.groups ?? [], ...t.assembly.groups.map((_) => ({ ...structuredClone(_), id: $.get(_.id), members: _.members.map((N) => o.get(N)), ..._.parent !== void 0 ? { parent: $.get(_.parent) } : {} }))], ...h.length ? { views: [...A.views ?? [], ...h] } : {} };
  }
  if (t.assembly?.mates?.length || t.assembly?.connectors?.length) {
    const $ = e.assembly ?? { version: 1 }, A = t.assembly.connectors ?? [], h = new Map(A.map((_) => [_.id, $e()]));
    e.assembly = {
      ...$,
      ...A.length ? { connectors: [...$.connectors ?? [], ...Of(A, o, h)] } : {},
      ...t.assembly.mates?.length ? { mates: [...$.mates ?? [], ...Cf(t.assembly.mates, o, $e, h)] } : {}
    };
  }
  if (t.instructions && (e.instructions = If(e.instructions, t.instructions, o, $e)), r && t.assembly?.suppressed?.length) {
    const $ = e.assembly ?? { version: 1 };
    e.assembly = { ...$, suppressed: [...$.suppressed ?? [], ...t.assembly.suppressed.map((A) => o.get(A))] };
  }
  return M;
}
function ih(e, t) {
  const n = Bn(t.position, { ...e, scale: [1, 1, 1] });
  return t.rotation.every((s) => s === 0) ? { position: n, rotation: [...e.rotation], scale: [...t.scale] } : { position: n, rotation: Xo(ah(ks(e.rotation), ks(t.rotation))), scale: [...t.scale] };
}
const ah = (e, t) => {
  const n = new Array(9).fill(0);
  for (let s = 0; s < 3; s++)
    for (let r = 0; r < 3; r++)
      for (let o = 0; o < 3; o++)
        n[s * 3 + r] += e[s * 3 + o] * t[o * 3 + r];
  return n;
}, Xt = (e) => e.assembly ?? { version: 1 };
function ch(e, t, n) {
  Le(e, 50);
  const s = Xt(e), r = t.map(() => $e()), o = t.map((i, a) => {
    if (i.parent !== void 0 && !(i.parent >= 0 && i.parent < a))
      throw new Error("Import groups must list parents first");
    return { id: r[a], name: i.name.trim().slice(0, 160) || p("STEP assembly"), members: i.members.map((c) => n[c]), ...i.parent !== void 0 ? { parent: r[i.parent] } : {}, ...i.source ? { source: structuredClone(i.source) } : {} };
  });
  e.assembly = { ...s, groups: [...s.groups ?? [], ...o] };
}
function Pa(e, t) {
  const n = e.nodes[t], s = n.kind === "instance" ? e.nodes[n.source] : n, r = $e();
  if (s.reference || n.role === "hole" || s.role === "hole")
    throw new Error(p("A hole or a reference helper cannot be kept as a tool"));
  if (Object.values(e.nodes).filter((o) => o.kind === "instance").length >= Ss)
    throw new Error(p`At most ${Ss} linked instances`);
  return Le(e, Sf), e.nodes[r] = { id: r, kind: "instance", instanceVersion: 1, source: s.id, name: n.name, color: n.color, transform: { position: [...n.transform.position], rotation: [...n.transform.rotation], scale: [1, 1, 1] } }, r;
}
function fl(e, t, n) {
  if (!e.roots.includes(t)) {
    Zo(e, Object.keys(e.nodes).filter((s) => s !== t && ![...n.values()].includes(s) && Cs(e, s, t)), (s) => n.get(s));
    for (const [s, r] of Object.entries(e.nodes)) {
      if (r.kind !== "exact-feature" || !Cs(e, r.source, t))
        continue;
      e.nodes[s] = vs(r, (i) => n.get(i));
      const o = r.sketchId ? e.sketches?.[r.sketchId] : void 0;
      o && typeof o.plane == "object" && "face" in o.plane && (e.sketches[r.sketchId] = { ...o, plane: { ...o.plane, face: Qo(o.plane.face, (i) => n.get(i)) } });
    }
  }
}
function lh(e, t) {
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
      const w = e.roots.filter((A) => Pt(e.nodes[A]).includes(a)), M = w.length === 1 ? e.nodes[w[0]] : void 0;
      if (!!M && r(M) && (M.kind === "exact-feature" || M.kind === "boolean" && M.inputs[0] === a && (M.operation === "subtract" || !!M.useHoleRoles && M.inputs.slice(1).every((A) => e.nodes[A].role === "hole"))) && !wu(e, M.id, o)) {
        e.nodes[o] = { ...i, source: M.id, transform: xu(i.transform, c.transform) };
        continue;
      }
    }
    const d = xc(e, o, c ? e : t, $e);
    fl(e, o, d), e.assembly && (e.assembly = Mc(e.assembly, o, (w) => d.get(w)));
  }
}
const dl = (e) => /\bfit\s*"/.test(e.source), ar = /* @__PURE__ */ new Map();
function Rr(e) {
  if (!dl(e))
    return;
  if (ar.has(e.source))
    return ar.get(e.source);
  let t;
  try {
    t = Zt({ ...e, parameters: {} }).fits;
  } catch {
    t = void 0;
  }
  return ar.size > 64 && ar.delete(ar.keys().next().value), ar.set(e.source, t), t;
}
function uh(e, t) {
  const n = id(e), s = n ? Rr(t) : void 0;
  if (!(!n || !s))
    for (const [r, o] of Object.entries(s)) {
      const i = bc(o);
      if (!i)
        throw new Error(p`There is no fit “${o}”; printer fits lists them.`);
      const a = t.parameters[r];
      if (a !== void 0 && a.replace(/\s+/g, " ").trim() !== ad(cd(n, i).value))
        throw new Error(p`${r} comes from the printer profile ${n.name} (fit “${i.name}”); change it there.`);
    }
}
function Ts(e = Jr(), t = {}) {
  const n = Object.freeze((t.kernels ?? []).map((l) => (Xc(l), Object.freeze({ id: l.id, package: l.package, version: l.version }))));
  let s;
  function r(l, m, f) {
    const u = l.nodes[m];
    if (u?.kind !== "exact-feature" && u?.kind !== "surface" && u?.kind !== "loft" && u?.kind !== "code")
      throw new Error(p("Select an exact feature"));
    if (!s)
      throw new Error(p("Exact display meshes can only be committed by the exact kernel."));
    const y = u.kind === "surface" ? Mu(l, m) : u.kind === "loft" ? ku(l, m) : u.kind === "code" ? $u(u.program) : vu(l, m);
    if (f.sourceKey !== y)
      throw new Error(p("The model changed while the exact kernel was running. Recompute the exact features again."));
    if (u.kind === "code") {
      l.version = Math.max(l.version, Un), l.nodes[m] = { ...u, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) } };
      return;
    }
    if (u.kind === "loft") {
      u.display = { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) };
      return;
    }
    const x = f.sheet ? { sheet: !0, ...f.openEdges?.length ? { openEdges: f.openEdges.map((F) => Array.from(F)) } : {} } : {}, T = f.fit ? { fit: { maxDistance: f.fit.maxDistance, rmsDistance: f.fit.rmsDistance } } : {}, q = { ...u, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices), ...x, ...T, ...f.seams?.length ? { seams: f.seams.map((F) => Array.from(F)) } : {} } };
    u.kind === "exact-feature" && u.operation === "join" && (f.sheet ? q.reference = !0 : delete q.reference), l.nodes[m] = q;
  }
  let o = Hr(mn(e)), i = [], a = 0, c = "Opened", d = !1, w = !1;
  const M = [], $ = [], A = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), _ = (l) => {
    for (const m of [...h])
      try {
        m(l);
      } catch {
      }
  }, N = (l, m) => {
    h.size && _(Oa(l, m));
  }, E = () => ({ document: o, selection: Object.freeze([...i]), revision: a, canUndo: !!M.length, canRedo: !!$.length, label: c }), P = () => {
    for (const l of [...A])
      l(E());
  }, B = () => ({ document: o, selection: [...i], label: c });
  function C(l, m, f) {
    const u = { ...o, ...o.version >= 8 && o.tracers ? { tracers: structuredClone(o.tracers) } : {}, roots: [...o.roots], ...o.joints ? { joints: structuredClone(o.joints) } : {}, ...o.parametric ? { parametric: structuredClone(o.parametric) } : {}, ...o.sketches ? { sketches: structuredClone(o.sketches) } : {}, ...o.datumPlanes ? { datumPlanes: structuredClone(o.datumPlanes) } : {}, nodes: Object.fromEntries(Object.entries(o.nodes).map(([V, re]) => [V, gs(re)])) }, y = m(u);
    lh(u, o);
    const x = Hs(u);
    ji(u), Ni(u), (u.printers || Object.values(u.nodes).some((V) => V.kind === "code" && dl(V.program) || V.kind === "hole" && !!V.standard.printerFit)) && (u.version < Zr && Le(u, Zr), Di(u, Rr)), u.printers && u.version < Ti && u.printers.profiles.some((V) => Object.keys(V.fits).some((re) => bc(re)?.kind === "play")) && Le(u, Ti), u.version < _i && (u.printers?.profiles.some((V) => Object.keys(V.fits).some(Ks)) || Object.values(u.nodes).some((V) => V.kind === "hole" && !!V.standard.printerFit && Ks(V.standard.printerFit) || V.kind === "code" && Object.values(Rr(V.program) ?? {}).some(Ks))) && Le(u, _i), u.version < Ms && (u.printers?.profiles.some((V) => Object.keys(V.fits).some(Pi)) || Object.values(u.nodes).some((V) => V.kind === "code" && Object.values(Rr(V.program) ?? {}).some(Pi))) && Le(u, Ms), Xd(o, u), su(u), (d || u.version >= 6 && u.modelSource) && (vn(u), u.version = Math.max(6, u.version), u.modelSource = { version: 1, language: "brickwright-design", source: Ri(u.modelSource?.source, u) }), u.version < So && ou(u) && Le(u, So), u.version < $s && yc(u) && Le(u, $s), u.version < Eo && iu(u) && Le(u, Eo), u.version < Li && au(u) && Le(u, Li), u.version < Fi && cu(u) && Le(u, Fi), Js(u);
    for (const V of x)
      bs(u, V);
    if (f && !Bt(u, f))
      throw new Error("Recorded command no longer matches the current model rules");
    for (const [V, re] of Object.entries(u.nodes)) {
      const K = o.nodes[V];
      K && oh(re, K) && (u.nodes[V] = K);
    }
    const T = (V) => {
      const { nodes: re, ...K } = V;
      return K;
    };
    if (yn(T(u), T(o)) && Object.keys(u.nodes).length === Object.keys(o.nodes).length && Object.entries(u.nodes).every(([V, re]) => o.nodes[V] === re))
      return;
    const q = Hr(u), F = y ?? i.filter((V) => !!q.nodes[V]), G = h.size ? Oa(Kd(o, q, l, F, s), l) : void 0;
    M.push(B()), M.length > 100 && M.shift(), $.length = 0, o = q, i = F, c = l, a++, G && _(G), P();
  }
  function D(l, m, f = []) {
    C(l, (u) => {
      const y = structuredClone(u.printers ?? { profiles: [] });
      if (m(y), y.profiles.length > Bi)
        throw new Error(p`At most ${Bi} printer profiles`);
      if (y.active !== void 0 && !y.profiles.some((x) => x.id === y.active) && delete y.active, y.profiles.length ? u.printers = y : delete u.printers, f.length) {
        u.version < Zr && Le(u, Zr), Di(u, Rr);
        for (const { id: x, display: T } of f)
          r(u, x, T);
      }
    });
  }
  function Z(l, m = /* @__PURE__ */ new Map(), f = []) {
    C("Edit parameters", (u) => {
      u.version === 1 && (u.version = 2), u.version < zi && l.bindings.some((y) => hu(y.property) !== void 0) && (vn(u), u.version = zi), u.parametric = structuredClone(l);
      for (const [y, x] of m)
        ir(u, y, { profile: x });
      if (f.length) {
        ji(u);
        for (const { id: y, display: x } of f)
          r(u, y, x);
      }
    });
  }
  function ee(l, m) {
    if (m.throwIfAborted(), w || a !== l)
      throw new Error(p("The model changed while solving outline constraints. Apply again."));
  }
  async function H(l, m, f, u, y) {
    ee(y, u);
    const x = /* @__PURE__ */ new Map();
    for (const { sketch: T, profile: q, request: F, curves: G, chordsSatisfied: V } of ns(l, m))
      try {
        const re = V ? q.points : await f(structuredClone(F), u);
        if (ee(y, u), !wc(F, re))
          throw new Error(p("The solved outline did not meet every constraint."));
        const K = lu(re, q.bulges, G), ae = { ...q, points: structuredClone(re), ...K ? { bulges: K } : {} }, pe = x.get(T.id) ?? T.profile;
        x.set(T.id, pe.kind === "region" ? { ...pe, loops: pe.loops.map((ve) => ve.id === q.id ? ae : ve) } : ae);
      } catch (re) {
        ee(y, u);
        const K = re instanceof Error ? re.message : String(re);
        throw new Error(p`Outline “${T.name}”: ${K}`);
      }
    for (const { sketch: T, profile: q } of Ta(m))
      try {
        x.set(T.id, await uu(q, m, f, u)), ee(y, u);
      } catch (F) {
        ee(y, u);
        const G = F instanceof Error ? F.message : String(F);
        throw new Error(p`Sketch “${T.name}”: ${G}`);
      }
    for (const { sketch: T, profile: q } of Da(m))
      try {
        x.set(T.id, await fu(q, m, f, u)), ee(y, u);
      } catch (F) {
        ee(y, u);
        const G = F instanceof Error ? F.message : String(F);
        throw new Error(p`Sketch “${T.name}”: ${G}`);
      }
    for (const T of Object.values(m.sketches ?? {})) {
      const q = x.get(T.id) ?? T.profile;
      if (!(q?.kind !== "region" || q.edgeMatches === void 0))
        try {
          const F = await du(q, (G) => pr(G, m), async (G, V) => (ee(y, V), f(G, V)), u);
          ee(y, u), F !== q && x.set(T.id, F);
        } catch (F) {
          ee(y, u);
          const G = F instanceof Error ? F.message : String(F);
          throw new Error(p`Outline “${T.name}”: ${G}`);
        }
    }
    return x;
  }
  const W = /* @__PURE__ */ new WeakSet(), X = () => {
    if (o.version < 6 && Object.hasOwn(o, "modelSource"))
      throw new Error(p("Legacy modelSource data cannot be overwritten"));
    vn(o);
  };
  function te(l, m) {
    if (X(), m.expectedRevision !== void 0 && m.expectedRevision !== a)
      throw new Error(p("The design changed while editing source. Reload or merge your draft."));
    let f = bu(l, o, { regenerate: m.regenerate });
    for (const [x, T] of Object.entries(o.nodes)) {
      const q = f.nodes[x];
      if (q && o.version >= 5 && T.provenance?.some((F) => !q.provenance?.includes(F)))
        throw new Error(p("Keep source attribution on retained geometry"));
    }
    for (const x of Object.values(f.nodes))
      if (x.kind === "boolean" && x.inputs.some((T) => f.nodes[T]?.reference))
        throw new Error(p("Reference helpers cannot be combined into printable solids"));
    const u = [], y = (x) => {
      const { name: T, color: q, finish: F, looks: G, transform: V, physics: re, provenance: K, generator: ae, ...pe } = x;
      return pe;
    };
    for (const [x, T] of Object.entries(o.nodes)) {
      const q = f.nodes[x];
      if (!T.generator || !q?.generator)
        continue;
      const F = /* @__PURE__ */ new Set(), G = (V) => {
        if (F.has(V))
          return;
        F.add(V);
        const re = o.nodes[V];
        Pt(re).forEach(G);
      };
      G(x);
      for (const V of F)
        if (V !== x && !Bt(o.nodes[V], f.nodes[V]))
          throw new Error(p("Edit generated construction through its recipe, or detach the generator"));
      if (!Bt(y(T), y(q)))
        throw new Error(p("Edit generated construction through its recipe, or detach the generator"));
      Bt(T.generator, q.generator) || u.push(x);
    }
    for (const [x, T] of Object.entries(f.nodes))
      T.generator && !o.nodes[x]?.generator && u.push(x);
    for (const [x, T] of Object.entries(o.nodes))
      T.generator && f.nodes[x] && !f.nodes[x].generator && f.nodes[x].physics && (f.nodes[x].physics = { ...f.nodes[x].physics, sourcePreset: void 0 });
    if (u.length) {
      if (!m.regenerate)
        throw new Error(p("Generator source edits need the shape reconstruction callback"));
      const x = { ...f };
      delete x.modelSource;
      const T = Ts(x);
      try {
        for (const q of u)
          T.replaceGenerated(q, m.regenerate(f.nodes[q].generator, f.nodes[q].name));
        f = structuredClone(T.state.document);
      } finally {
        T.dispose();
      }
    }
    return delete f.modelSource, f;
  }
  function ie(l, m, f) {
    if (w || a !== f)
      throw new Error(p("The design changed while editing source. Reload or merge your draft."));
    m.modelSource = { version: 1, language: "brickwright-design", source: Ri(l, m) };
    const u = Object.freeze({ document: Hr(mn(m)), revision: f });
    return W.add(u), u;
  }
  function le(l, m = {}) {
    const f = a, u = o, y = te(l, m);
    if (Ii(y), ns(u, y).length)
      throw new Error(p("This source edit requires solving its outline constraints."));
    const x = Hs(y);
    Js(y);
    for (const T of x)
      bs(y, T);
    return ie(l, y, f);
  }
  const ce = (l, m, f, u) => {
    if (f === void 0)
      return l.roots.push(...m), m;
    const y = l.nodes[f];
    if (!y || !l.roots.includes(f))
      throw new Error(p("Choose a top-level body for the hole"));
    if (y.reference || y.role === "hole")
      throw new Error(p("Holes cut solid bodies, not reference helpers or other holes"));
    const x = JSON.stringify(y.transform) === JSON.stringify(ct());
    if (y.kind === "boolean" && y.useHoleRoles && x && y.inputs.length + m.length <= 100)
      return y.inputs = [...y.inputs, ...m], m;
    if (l.joints?.some((F) => F.bodyA === f || F.bodyB === f))
      throw new Error(p("Detach the selected bodies’ joints before combining them"));
    const T = $e(), q = y.physics ?? cn();
    return l.nodes[T] = { id: T, kind: "boolean", operation: "union", inputs: [f, ...m], useHoleRoles: !0, name: y.name, color: y.color, transform: ct(), physics: { ...q, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0 } }, y.name = ht(p`${y.name} body`, u), l.roots.splice(l.roots.indexOf(f), 1, T), m;
  }, ue = {
    get state() {
      return E();
    },
    // Labels describe the actions restored by each undo/redo, without copying geometry.
    get history() {
      return { past: M.map((l, m) => M[m + 1]?.label ?? c), future: [...$].reverse().map((l) => l.label) };
    },
    /** The model as it was `steps` Undo steps ago (1: before the last edit), read-only; undefined
     * past the start of the history. For comparisons (`diff undo <n>`); it changes nothing. */
    pastDocument(l) {
      return Number.isSafeInteger(l) && l >= 1 ? M[M.length - l]?.document : void 0;
    },
    get modelSource() {
      return o.version >= 6 && o.modelSource ? o.modelSource.source : ru(o);
    },
    enableModelSource() {
      X(), d = !0;
    },
    /** True after `enableModelSource`: every commit keeps the model source up to date. */
    get modelSourceLive() {
      return d;
    },
    prepareModelSource: le,
    async prepareModelSourceWithOutlineSolve(l, m, f, u) {
      const y = a, x = o;
      ee(y, u);
      const T = te(l, m);
      Ii(T);
      const q = await H(x, T, f, u, y);
      ee(y, u);
      for (const [G, V] of q)
        T.sketches[G] = { ...T.sketches[G], profile: V };
      const F = Hs(T);
      Js(T);
      for (const G of /* @__PURE__ */ new Set([...q.keys(), ...F]))
        bs(T, G);
      return ie(l, T, y);
    },
    applyPreparedModelSource(l) {
      if (w || !W.has(l) || l.revision !== a)
        throw new Error(p("The design changed while editing source. Reload or merge your draft."));
      const m = a;
      return C("Edit model source", (f) => (Xs(f, structuredClone(l.document)), i.filter((u) => !!f.nodes[u]))), W.delete(l), a !== m;
    },
    applyModelSource(l, m = {}) {
      return ue.applyPreparedModelSource(le(l, m));
    },
    subscribe(l) {
      return A.add(l), () => {
        A.delete(l);
      };
    },
    /** Stream accepted model actions; this transient journal is not saved in the model. */
    subscribeCommands(l) {
      return h.add(l), () => {
        h.delete(l);
      };
    },
    /** Kernels this session accepts in recorded commands. */
    get kernels() {
      return n;
    },
    /** Commits made while `run` executes contain this kernel's output; their records carry its
     * identity so replay can refuse another kernel version. The kernel must be one of `kernels`. */
    withKernel(l, m) {
      const f = n.find((y) => y.id === l.id && y.package === l.package && y.version === l.version);
      if (!f)
        throw new Error(`This session does not provide the ${l.id} kernel (${l.package} ${l.version})`);
      if (s && s !== f)
        throw new Error("Only one kernel can record an edit");
      const u = s;
      s = f;
      try {
        return m();
      } finally {
        s = u;
      }
    },
    /** Replay data through the same validation and Undo boundary used by the GUI. */
    executeCommand(l) {
      const m = typeof l == "string" ? Jd(l) : Es(l), f = a;
      if (m.kind === "undo")
        return ue.undo(), a !== f;
      if (m.kind === "redo")
        return ue.redo(), a !== f;
      if (m.kind === "select") {
        if (!m.ids.every((T) => Object.hasOwn(o.nodes, T)))
          throw new Error("Select existing objects");
        const x = !Bt(i, m.ids);
        return ue.select(m.ids), x;
      }
      const u = Yd(o, m, { kernels: n }), y = () => C(m.label, (x) => (Xs(x, structuredClone(u)), [...m.selection]), u);
      return m.context?.kernel ? ue.withKernel(m.context.kernel, y) : y(), a !== f;
    },
    select(l) {
      const m = [...new Set(l)].filter((f) => Object.hasOwn(o.nodes, f));
      Bt(m, i) || (i = m, N({ version: 1, kind: "select", ids: [...i] }, i.length ? `Select ${i.length} object${i.length === 1 ? "" : "s"}` : "Clear selection"), P());
    },
    /** Record reviewed source metadata for existing geometry; no fetching or insertion. */
    attachProvenance(l, m) {
      C("Record model provenance", (f) => {
        if (!l.length || !l.every((x) => Object.hasOwn(f.nodes, x)))
          throw new Error("Select existing objects for model provenance");
        vn(f);
        const u = structuredClone(m), y = f.provenance?.records.find((x) => x.id === u.id);
        if (y && JSON.stringify(y) !== JSON.stringify(u))
          throw new Error("Source record identity already exists with different metadata");
        f.version = Math.max(f.version, 5), f.provenance = { version: 1, records: [...f.provenance?.records ?? [], ...y ? [] : [u]] };
        for (const x of l)
          f.nodes[x].provenance = [.../* @__PURE__ */ new Set([...f.nodes[x].provenance ?? [], u.id])];
      });
    },
    rename(l) {
      C("Rename design", (m) => {
        m.title = l;
      });
    },
    /** One atomic assembly edit, preserving project identity and all prior Undo.
     * A fully mutable candidate keeps extension code away from frozen snapshots. */
    editAssembly(l, m, f = {}) {
      if (f.expectedRevision !== void 0 && f.expectedRevision !== a)
        throw new Error(p("The design changed before this edit could be applied."));
      const u = structuredClone(o);
      if (m(u) !== void 0)
        throw new Error("Assembly edits must finish synchronously");
      if (u.id !== o.id)
        throw new Error("Assembly edits must keep the project identity");
      C(l, (x) => {
        Xs(x, u);
      });
    },
    /** Groups top-level bodies under a name, in one Undo step (document version 50). The bodies
     * leave any group they were in. Returns the new group's id. */
    groupBodies(l, m, f = {}) {
      const u = $e();
      return C("Group bodies", (y) => {
        const x = [...new Set(m)];
        if (!x.length || !x.every((G) => y.roots.includes(G)))
          throw new Error(p("Select top-level bodies to group"));
        const T = l.trim();
        if (!T || T.length > 160 || /[\u0000-\u001f]/.test(T))
          throw new Error(p("Name the group (at most 160 characters)"));
        Le(y, 50);
        const q = Xt(y);
        if (f.parent !== void 0 && !q.groups?.some((G) => G.id === f.parent))
          throw new Error(p("The parent group does not exist"));
        const F = (q.groups ?? []).map((G) => ({ ...G, members: G.members.filter((V) => !x.includes(V)) }));
        return F.push({ id: u, name: T, members: x, ...f.parent !== void 0 ? { parent: f.parent } : {} }), y.assembly = { ...q, groups: F }, x;
      }), u;
    },
    renameGroup(l, m) {
      C("Rename group", (f) => {
        const u = m.trim();
        if (!u || u.length > 160 || /[\u0000-\u001f]/.test(u))
          throw new Error(p("Name the group (at most 160 characters)"));
        const y = Xt(f);
        if (!y.groups?.some((x) => x.id === l))
          throw new Error(p("The group does not exist"));
        f.assembly = { ...y, groups: y.groups.map((x) => x.id === l ? { ...x, name: u } : x) };
      });
    },
    /** Linked instances of a top-level body (document version 51), one per placement (rotation and
     * position; an instance of an instance links to its source). One Undo step; returns the ids. */
    addInstances(l, m, f = {}) {
      const u = m.map(() => $e());
      return C("Add linked instances", (y) => {
        const x = y.nodes[l];
        if (!x || !y.roots.includes(l))
          throw new Error(p("Select a top-level body to link"));
        const T = x.kind === "instance" ? y.nodes[x.source] : x;
        if (T.reference || T.role === "hole")
          throw new Error(p("Reference helpers and holes cannot have linked instances"));
        if (!m.length)
          throw new Error(p("Give at least one placement"));
        if (Object.values(y.nodes).filter((F) => F.kind === "instance").length + m.length > Ss)
          throw new Error(p`At most ${Ss} linked instances`);
        Le(y, Zi);
        const q = new Set(y.roots.map((F) => y.nodes[F].name));
        return m.forEach((F, G) => {
          const V = ht(f.names?.[G]?.trim() || p`${T.name} instance`, q);
          q.add(V), y.nodes[u[G]] = { id: u[G], kind: "instance", instanceVersion: 1, source: T.id, name: V, color: T.color, transform: { position: [...F.position], rotation: [...F.rotation], scale: [1, 1, 1] }, ...T.physics ? { physics: structuredClone(T.physics) } : {} }, y.roots.push(u[G]);
        }), u;
      }), u;
    },
    /** Makes linked instances independent copies of their source (same shape and place), in one Undo step. */
    unlinkInstances(l) {
      C("Unlink instances", (m) => {
        const f = [...new Set(l)];
        if (!f.length || !f.every((u) => m.nodes[u]?.kind === "instance"))
          throw new Error(p("Select linked instances"));
        for (const u of f) {
          const y = xc(m, u, m, $e);
          fl(m, u, y), m.assembly && (m.assembly = Mc(m.assembly, u, (x) => y.get(x)));
        }
        return f;
      });
    },
    /** Adds, edits or removes named connectors without changing the modelled pose. */
    setMateConnectors(l, m) {
      C(l, (f) => {
        const u = Xt(f), y = new Map(m.map((T) => [T.id, T.body]));
        for (const T of u.mates ?? [])
          for (const q of [T.a, T.b])
            if ("connector" in q && y.get(q.connector) !== q.body)
              throw new Error(p("Delete the mate that uses this connector before removing it or changing its body."));
        const x = { ...u };
        m.length ? (Le(f, $f), vf(f, m, (T) => {
          throw new Error(T);
        }), x.connectors = structuredClone([...m])) : delete x.connectors, f.assembly = x;
      });
    },
    /** Replaces the mates (document version 51) and moves bodies to the placements solved for them,
     * in one Undo step. */
    setMates(l, m, f = []) {
      C(l, (u) => {
        m.length && Le(u, xf(m)), m.some((T) => Mf(T.kind)) && kf(u, m, (T) => {
          throw new Error(T);
        });
        const y = Xt(u), x = { ...y };
        m.length ? x.mates = structuredClone([...m]) : delete x.mates, u.assembly = x;
        for (const { id: T, transform: q } of f) {
          if (!u.roots.includes(T))
            throw new Error(p("Object does not exist"));
          const F = { ...u.nodes[T], transform: structuredClone(q) };
          es(u, F), u.nodes[T] = F;
        }
      });
    },
    /** Sets the bodies the mates never move (document version 53). With none, each connected set
     * of mated bodies keeps the first body of its first mate in place, as before. Moves nothing. */
    setGroundedBodies(l) {
      C("Ground bodies", (m) => {
        const f = [...new Set(l)];
        if (f.some((x) => !m.roots.includes(x)))
          throw new Error(p("Object does not exist"));
        const u = Xt(m), y = { ...u };
        f.length ? (Le(m, wf), y.grounded = f) : delete y.grounded, m.assembly = y;
      });
    },
    /** Dissolves a group: its bodies and subgroups move to its parent (or the top level). */
    ungroup(l) {
      C("Ungroup", (m) => {
        const f = Xt(m), u = f.groups?.find((T) => T.id === l);
        if (!u)
          throw new Error(p("The group does not exist"));
        let y = f.groups.filter((T) => T.id !== l).map((T) => T.parent === l ? u.parent !== void 0 ? { ...T, parent: u.parent } : (({ parent: q, ...F }) => F)(T) : T);
        u.parent !== void 0 && (y = y.map((T) => T.id === u.parent ? { ...T, members: [...T.members, ...u.members] } : T));
        const x = f.views?.map((T) => ({ ...T, steps: T.steps.flatMap((q) => {
          if (q.group !== l)
            return [q];
          const F = yf(f, l);
          return F.length ? [{ id: q.id, bodies: F, direction: q.direction, distance: q.distance }] : [];
        }) }));
        m.assembly = { ...f, groups: y, ...x ? { views: x } : {} };
      });
    },
    /** Adds an exploded view, or replaces the one with the same id. */
    setExplodedView(l) {
      C("Edit exploded view", (m) => {
        Le(m, 50);
        const f = Xt(m), u = f.views ?? [], y = structuredClone(l);
        m.assembly = { ...f, views: u.some((x) => x.id === l.id) ? u.map((x) => x.id === l.id ? y : x) : [...u, y] };
      });
    },
    removeExplodedView(l) {
      C("Remove exploded view", (m) => {
        const f = Xt(m);
        if (!f.views?.some((u) => u.id === l))
          throw new Error(p("The exploded view does not exist"));
        m.assembly = { ...f, views: f.views.filter((u) => u.id !== l) };
      });
    },
    /** Leaves top-level bodies out of the model (or puts them back), in one Undo step. */
    setSuppressed(l, m) {
      C(m ? "Suppress bodies" : "Unsuppress bodies", (f) => {
        const u = [...new Set(l)];
        if (!u.length || !u.every((q) => f.roots.includes(q)))
          throw new Error(p("Select top-level bodies"));
        m && Le(f, 50);
        const y = Xt(f), x = new Set(y.suppressed ?? []);
        for (const q of u)
          m ? x.add(q) : x.delete(q);
        if (m && f.roots.every((q) => x.has(q)))
          throw new Error(p("At least one body must stay in the model"));
        const T = { ...y };
        x.size ? T.suppressed = f.roots.filter((q) => x.has(q)) : delete T.suppressed, f.assembly = T;
      });
    },
    /** Saves the current parameters and suppression as a named configuration (replacing one of
     * that name), and makes it the active one. Returns its id. */
    saveConfiguration(l) {
      let m = $e();
      return C("Save configuration", (f) => {
        Le(f, 50);
        const u = Xt(f), y = u.configurations?.find((T) => T.name === l.trim());
        y && (m = y.id);
        const x = bf(f, l, m);
        if (!y && (u.configurations?.length ?? 0) >= 64)
          throw new Error(p("At most 64 configurations"));
        f.assembly = { ...u, configurations: y ? u.configurations.map((T) => T.id === m ? x : T) : [...u.configurations ?? [], x], active: m };
      }), m;
    },
    /** Switches to a configuration: its parameter values and suppressed bodies, in one Undo step. */
    useConfiguration(l) {
      const m = o.assembly?.configurations?.find((f) => f.id === l || f.name === l);
      if (!m)
        throw new Error(p`Unknown configuration: ${l}`);
      if (ns(o, { ...o, parametric: o.parametric ? { ...o.parametric, parameters: Object.fromEntries(Object.entries(o.parametric.parameters).map(([f, u]) => [f, m.parameters[f] !== void 0 ? { ...u, expression: m.parameters[f] } : u])) } : void 0 }).length)
        throw new Error(p("This configuration changes parameters that drive constrained outlines; apply it from the Parameters panel."));
      C("Use configuration", (f) => {
        gf(f, m);
      });
    },
    removeConfiguration(l) {
      C("Remove configuration", (m) => {
        const f = Xt(m), u = f.configurations?.find((x) => x.id === l || x.name === l);
        if (!u)
          throw new Error(p`Unknown configuration: ${l}`);
        const y = { ...f, configurations: f.configurations.filter((x) => x !== u) };
        y.active === u.id && delete y.active, m.assembly = y;
      });
    },
    /** `newSheetId`: the id of a new sheet (a replayed `drawing new`); otherwise a fresh one. */
    saveDrawingSheet(l, m, f) {
      const u = m ?? f ?? $e();
      return C(m ? "Edit drawing sheet" : "Add drawing sheet", (y) => {
        const x = la(l.source), T = la(l.source) ? void 0 : ua(y, l.source);
        if (x ? !uf(y) : !T)
          throw new Error(p("Choose an available drawing source."));
        const q = y.drawings ?? [];
        if (m && !q.some((z) => z.id === u))
          throw new Error(p("Drawing sheet does not exist."));
        if (!m && q.some((z) => z.id === u))
          throw new Error(p`A drawing sheet with id ${u} exists.`);
        const F = { ...structuredClone(l), id: u }, G = F.annotations?.filter((z) => [z.from, z.to].some((de) => fa(de) || da(de))) ?? [], V = G.filter((z) => z.sketchId === T?.sketch.id), re = F.dimensionSets?.filter((z) => z.sketchId === T?.sketch.id && [z.origin, ...z.anchors].some(fa)) ?? [];
        if (T && (V.length || re.length)) {
          const z = ha(T.sketch.profile, $e);
          for (const de of V)
            de.from = z.get(de.from) ?? de.from, de.to && (de.to = z.get(de.to) ?? de.to);
          for (const de of re)
            de.origin = z.get(de.origin) ?? de.origin, de.anchors = de.anchors.map((U) => z.get(U) ?? U);
        }
        const K = /* @__PURE__ */ new Map(), ae = (Array.isArray(F.distanceDimensions) ? F.distanceDimensions : []).flatMap((z) => [z?.from, z?.to]).flatMap((z) => z && "curve" in z ? [{ bodyId: z.bodyId, source: z.curve }] : []);
        for (const z of [...Array.isArray(F.curveDimensions) ? F.curveDimensions : [], ...ae]) {
          const de = z?.source;
          if (!de || de === "cylinder" || ma(de) || !da(de.anchor))
            continue;
          const U = ua(y, { ...de, featureId: z.bodyId });
          if (!U)
            continue;
          let fe = K.get(de.sketchId);
          fe || (fe = ha(U.sketch.profile, $e), K.set(de.sketchId, fe)), de.anchor = fe.get(de.anchor) ?? de.anchor;
        }
        const pe = F.annotations?.some((z) => z.kind === "aligned"), ve = F.annotations?.some((z) => z.kind === "radius" || z.kind === "arc-length"), Oe = F.explode !== void 0 ? 50 : F.exactEdges !== void 0 || F.autoDimensions !== void 0 ? ff : F.titleBlock !== void 0 ? 29 : x ? F.curveDimensions !== void 0 ? 27 : F.section?.additionalJogs !== void 0 ? 26 : F.edgeDimensions !== void 0 ? 25 : F.section?.jog !== void 0 ? 24 : F.section !== void 0 ? 23 : F.partsList === void 0 ? 21 : 22 : ve ? 20 : pe ? 19 : G.length ? 18 : F.section?.jog !== void 0 ? 17 : F.annotations !== void 0 ? 11 : F.section ? 10 : 9, L = F.dimensionSets !== void 0 ? df : F.zones !== void 0 ? hf : F.datums !== void 0 || F.tolerances !== void 0 ? mf : Oe;
        y.version < L && (y.version = L), (F.distanceDimensions !== void 0 || Array.isArray(F.edgeDimensions) && F.edgeDimensions.some((z) => z?.faces !== void 0) || Array.isArray(F.curveDimensions) && F.curveDimensions.some((z) => z?.source && ma(z.source))) && y.version < pa && (y.version = pa), pf(F) && y.version < ga && (y.version = ga), F.bendTable !== void 0 && y.version < ba && (y.version = ba), F.holeTable !== void 0 && y.version < ya && (y.version = ya), (F.centerMarks !== void 0 || F.detail !== void 0) && y.version < wa && (y.version = wa), y.drawings = m ? q.map((z) => z.id === u ? F : z) : [...q, F];
      }), u;
    },
    removeDrawingSheet(l) {
      C("Remove drawing sheet", (m) => {
        if (!m.drawings?.some((f) => f.id === l))
          throw new Error(p("Drawing sheet does not exist."));
        m.drawings = m.drawings.filter((f) => f.id !== l);
      });
    },
    setParametric(l, m) {
      if (ns(o, { ...o, parametric: l }).length || Da({ ...o, parametric: l }).length || Ta({ ...o, parametric: l }).length)
        throw new Error(p("This parameter edit requires solving its outline constraints."));
      Z(l, /* @__PURE__ */ new Map(), m);
    },
    async setParametricWithOutlineSolve(l, m, f) {
      const u = a, y = structuredClone(l), x = await H(o, { ...o, parametric: y }, m, f, u);
      ee(u, f), Z(y, x);
    },
    /** Cubes become Boxes of the same size, whose edges are independent. */
    unlinkCubes(l = i) {
      C("Release cube edges", (m) => {
        const f = l.filter((u) => m.nodes[u] && ca(m.nodes[u]));
        if (!f.length)
          throw new Error(p("Select a Cube"));
        for (const u of f) {
          on(m, u);
          const y = m.nodes[u];
          delete y.generator, y.physics && (y.physics = { ...y.physics, sourcePreset: void 0 });
        }
      });
    },
    detachGenerator(l) {
      C("Detach shape generator", (m) => {
        if (!m.nodes[l]?.generator)
          throw new Error(p("No generator to detach"));
        if (ca(m.nodes[l]))
          throw new Error(p("Cube edges are linked; use a Box for independent dimensions"));
        delete m.nodes[l].generator, m.nodes[l].physics && (m.nodes[l].physics = { ...m.nodes[l].physics, sourcePreset: void 0 });
      });
    },
    replaceGenerated(l, m, f = {}) {
      const u = mn(m);
      if (u.roots.length !== 1 || u.joints?.length || u.parametric || u.sketches || u.version >= 5 && u.provenance)
        throw new Error(p("Expected one generated body"));
      C(f.label ?? "Edit shape parameters", (y) => {
        y.version >= 5 && vn(u);
        const x = y.nodes[l];
        if (!x)
          throw new Error(p("Object does not exist"));
        if (f.resetScale && y.parametric?.bindings.some((K) => K.nodeId === l && ["scaleX", "scaleY", "scaleZ"].includes(K.property)))
          throw new Error(p("Detach driving scale expressions before rebuilding"));
        if (f.resetScale) {
          const K = /* @__PURE__ */ new Set(), ae = (pe) => {
            if (!K.has(pe)) {
              K.add(pe);
              for (const ve of Object.values(y.nodes))
                if (Pt(ve).includes(pe)) {
                  if (ve.transform.scale.some((Oe) => Math.abs(Oe - 1) > 1e-9))
                    throw new Error(p("Reset parent scaling before rebuilding this body"));
                  ae(ve.id);
                }
            }
          };
          ae(l);
        }
        const T = /* @__PURE__ */ new Set(), q = (K) => {
          if (T.has(K))
            return;
          T.add(K);
          const ae = y.nodes[K];
          Pt(ae).forEach(q);
        };
        if (q(l), y.parametric?.bindings.some((K) => T.has(K.nodeId) && K.nodeId !== l))
          throw new Error(p("Detach driving expressions on the construction operands before regenerating"));
        const F = (K, ae = /* @__PURE__ */ new Set()) => {
          if (K === l)
            return !0;
          if (ae.has(K))
            return !1;
          ae.add(K);
          const pe = y.nodes[K];
          return Pt(pe).some((ve) => F(ve, ae));
        };
        if (y.joints?.some((K) => F(K.bodyA) || F(K.bodyB)))
          throw new Error(p("Detach joints before regenerating their bodies"));
        const G = new Map(Object.keys(u.nodes).map((K) => [K, K === u.roots[0] ? l : $e()]));
        for (const [K, ae] of Object.entries(u.nodes)) {
          const pe = gs(ae);
          pe.id = G.get(K), pe.kind === "boolean" && (pe.inputs = pe.inputs.map((ve) => G.get(ve))), (pe.kind === "mirror" || pe.kind === "split" || pe.kind === "rib" || pe.kind === "pattern" || pe.kind === "exact-feature") && (pe.source = G.get(pe.source)), pe.kind === "exact-feature" && Object.assign(pe, vs(pe, (ve) => G.get(ve))), y.nodes[pe.id] = pe;
        }
        const V = y.version >= 5 ? [...new Set([...T].flatMap((K) => o.nodes[K]?.provenance ?? []))] : [];
        y.version < 5 && Object.hasOwn(x, "provenance") && (y.nodes[l].provenance = structuredClone(x.provenance));
        const re = y.nodes[l];
        return V.length && (re.provenance = V), re.name = x.name, re.color = x.color, x.finish && (re.finish = x.finish), x.role && (re.role = x.role), re.transform = structuredClone(x.transform), f.resetScale && (re.transform.scale = [1, 1, 1]), x.physics && re.physics && (re.physics = { ...re.physics, densityKgM3: x.physics.densityKgM3, friction: x.physics.friction, restitution: x.physics.restitution, motion: x.physics.motion }), y.version === 1 && (y.version = 2), nr(y), [l];
      });
    },
    /** Convert a Z-prismatic imported triangle mesh into an editable sketch + extrusion solid in one Undo step (PLAN.md P44d). */
    convertMeshToSolid(l) {
      const m = $e();
      return C("Convert mesh to solid", (f) => {
        const u = f.nodes[l];
        if (!u || u.kind !== "mesh" || u.surface || !f.roots.includes(l))
          throw new Error(p("Select one imported triangle mesh body to convert."));
        if (f.joints?.some((G) => G.bodyA === l || G.bodyB === l))
          throw new Error(p("Detach this body’s joints before converting it."));
        const y = Wd(u.positions, u.indices), x = $e(), T = $e();
        Le(f, y.holes.length ? 32 : 12), f.sketches ?? (f.sketches = {}), f.sketches[x] = {
          version: 1,
          id: x,
          name: p`${u.name} profile`,
          plane: "XY",
          profile: y.holes.length ? { kind: "region", id: T, loops: [{ kind: "outline", id: $e(), points: y.outer.map((G) => [G[0], G[1]]) }, ...y.holes.map((G) => ({ kind: "outline", id: $e(), points: G.map((V) => [V[0], V[1]]) }))] } : { kind: "outline", id: T, points: y.outer.map((G) => [G[0], G[1]]) }
        };
        const q = structuredClone(u.transform);
        if (Math.abs(y.zMin) > 1e-9) {
          const [G, V, re] = q.rotation.map((z) => z * Math.PI / 180), K = y.zMin * q.scale[2], ae = -K * Math.sin(G), pe = K * Math.cos(G), ve = pe * Math.sin(V), Oe = pe * Math.cos(V), L = ve * Math.cos(re) - ae * Math.sin(re), R = ve * Math.sin(re) + ae * Math.cos(re);
          q.position = [q.position[0] + L, q.position[1] + R, q.position[2] + Oe];
        }
        f.nodes[m] = {
          id: m,
          kind: "extrusion",
          featureVersion: 1,
          sketchId: x,
          distance: y.height,
          symmetric: !1,
          name: u.name,
          color: u.color,
          transform: q,
          ...u.physics ? { physics: structuredClone(u.physics) } : {}
        };
        const F = f.roots.indexOf(l);
        return f.roots.splice(F, 1, m), delete f.nodes[l], [m];
      }), m;
    },
    addCode(l, m = "Code object", f = {}) {
      const u = $e();
      return C("Add code object", (y) => {
        const x = Zt(l), T = x.usesExactPostOp ? Un : x.usesSmoothLoft ? 43 : x.usesLoft && l.version === 2 ? 42 : 4;
        return y.version = Math.max(y.version, T), y.nodes[u] = { id: u, kind: "code", program: structuredClone(l), name: ht(m, new Set(y.roots.map((q) => y.nodes[q].name))), color: "#76b7ce", transform: f.transform ? structuredClone(f.transform) : { ...ct(), position: f.position ?? [0, 0, 0] } }, f.cutter ? (y.nodes[u] = { ...y.nodes[u], color: "#7d8794", role: "hole" }, ce(y, [u], f.cutter.target, new Set(Object.values(y.nodes).map((q) => q.name)))) : (y.roots.push(u), [u]);
      }), u;
    },
    /** `above`: exact features built on the object, computed again for the new program, in the same Undo step. */
    updateCode(l, m, f = []) {
      C("Edit code object", (u) => {
        uh(u, m);
        const y = u.nodes[l];
        if (y?.kind !== "code")
          throw new Error(p("Select a code object"));
        on(u, l), Zt(m).usesExactPostOp && (u.version = Math.max(u.version, Un));
        const T = { ...y, program: structuredClone(m) };
        "display" in T && !Bt(y.program, m) && delete T.display, y.program.source !== m.source && delete T.sweep, es(u, T), T.physics && !Bt(y.program, m) && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), u.nodes[l] = T;
        for (const { id: q, display: F } of f)
          r(u, q, F);
      });
    },
    /** Rebuild the revision-1 (triangulated) lofts of these code objects, or of every code object,
     * as ruled surfaces (CAD Script revision 2): one Undo step that changes their geometry. */
    upgradeLofts(l) {
      let m = [];
      return C("Upgrade lofts to ruled surfaces", (f) => {
        const u = l ? [...new Set(l)] : Object.keys(f.nodes);
        if (l && u.some((y) => f.nodes[y]?.kind !== "code"))
          throw new Error(p("Select a code object"));
        if (m = u.filter((y) => {
          const x = f.nodes[y];
          return x.kind === "code" && rl(x.program);
        }), !m.length)
          throw new Error(p("No triangulated lofts to upgrade"));
        for (const y of m) {
          on(f, y);
          const x = f.nodes[y], T = { ...x, program: { ...structuredClone(x.program), version: 2 } };
          T.physics && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), f.nodes[y] = T;
        }
      }), m;
    },
    /** A pipe or sweep that follows its sketches (document version 98). */
    addSweep(l, m, f = [], u) {
      const y = $e();
      return C("Add sweep", (x) => {
        Vn(x, u), Le(x, kc);
        const T = [];
        for (const q of [l.path, ...f]) {
          const F = T.length ? $e() : y, G = aa({ ...l, path: q }), V = lf(x, G, void 0, F);
          T.push(F), x.nodes[F] = { id: F, kind: "code", program: { version: V.version, language: "brickwright-cad-script", parameters: {}, source: V.source }, sweep: G, name: ht(m ?? (G.profile === void 0 ? p("Pipe") : p("Sweep")), new Set(x.roots.map((re) => x.nodes[re].name))), color: "#76b7ce", transform: ct() }, x.roots.push(F);
        }
        return T;
      }), y;
    },
    editSweep(l, m, f, u) {
      C("Edit sweep", (y) => {
        Vn(y, u);
        const x = y.nodes[l];
        if (x?.kind !== "code" || !x.sweep)
          throw new Error(p("Select a pipe or sweep that follows a line"));
        on(y, l), y.nodes[l] = { ...x, sweep: aa(m), ...f ? { name: f } : {} };
      });
    },
    addDatumPlane(l) {
      const m = $e();
      return C("Add datum plane", (f) => {
        f.version = Math.max(f.version, Un), f.datumPlanes ?? (f.datumPlanes = {});
        const u = new Set(Object.values(f.datumPlanes).map((x) => x.name)), y = {
          version: 1,
          id: m,
          name: ht(l.name?.trim() || `${l.base} datum`, u),
          base: l.base,
          offset: l.offset ?? 0,
          ...l.angleX !== void 0 && l.angleX !== 0 ? { angleX: l.angleX } : {},
          ...l.angleY !== void 0 && l.angleY !== 0 ? { angleY: l.angleY } : {},
          ...l.angleZ !== void 0 && l.angleZ !== 0 ? { angleZ: l.angleZ } : {}
        };
        f.datumPlanes[m] = y;
      }), m;
    },
    updateDatumPlane(l, m) {
      C("Edit datum plane", (f) => {
        const u = f.datumPlanes?.[l];
        if (!u)
          throw new Error(p`Datum plane not found: ${l}`);
        f.datumPlanes[l] = { ...u, ...m };
      });
    },
    deleteDatumPlane(l) {
      C("Delete datum plane", (m) => {
        if (!m.datumPlanes?.[l])
          throw new Error(p`Datum plane not found: ${l}`);
        const f = Object.values(m.sketches ?? {}).find((u) => ts(u.plane) && u.plane.datum === l);
        if (f)
          throw new Error(p`Datum plane is used by sketch ${f.name}.`);
        delete m.datumPlanes[l], Object.keys(m.datumPlanes).length || delete m.datumPlanes;
      });
    },
    /** `above`: the exact features that follow from it, computed already, in the same Undo step. */
    setFeatureSuppressed(l, m, f = []) {
      C(m ? "Suppress feature step" : "Unsuppress feature step", (u) => {
        const y = u.nodes[l];
        if (!sl(y))
          throw new Error(p("Only single-input feature steps (mirror, pattern, split, exact feature) can be suppressed."));
        if (m)
          u.version = Math.max(u.version, cf), u.nodes[l] = { ...y, suppressed: !0 };
        else {
          const x = { ...y };
          delete x.suppressed, u.nodes[l] = x;
        }
        for (const x of As(u, l)) {
          const T = u.nodes[x];
          if (T?.kind === "exact-feature" && "display" in T) {
            const q = { ...T };
            delete q.display, u.nodes[x] = q;
          }
        }
        for (const x of f)
          r(u, x.id, x.display);
      });
    },
    reorderFeatureStep(l, m) {
      C(m === "earlier" ? "Move feature step earlier" : "Move feature step later", (f) => {
        Object.assign(f, eh(f, l, m));
      });
    },
    /** Move a step to place `to` of its body's steps (0 is the base) in one Undo step; `above` as with setFeatureSuppressed. */
    moveFeatureStep(l, m, f = []) {
      C(m < (si(o, l)?.from ?? 0) ? "Move feature step earlier" : "Move feature step later", (u) => {
        Object.assign(u, ol(u, l, m));
        for (const y of f)
          r(u, y.id, y.display);
      });
    },
    /** The parts of a line laid onto a body, new or anew, and those that are gone, in one Undo step. */
    saveCurves(l, m = []) {
      const f = l.map((u) => u.id ?? $e());
      return C(l.some((u) => u.id) || m.length ? "Edit sketch" : "Add sketch", (u) => {
        u.sketches ?? (u.sketches = {}), l.forEach(({ id: y, profile: x, name: T, plane: q }, F) => {
          y ? ir(u, y, { profile: x, name: T, plane: q }) : (Pn(u, x), u.sketches[f[F]] = { version: 1, id: f[F], name: T, plane: q, profile: structuredClone(x) });
        });
        for (const y of m) {
          const x = Object.values(u.nodes).find((T) => gr(T).includes(y));
          if (x)
            throw new Error(p`${x.name} follows “${u.sketches[y].name}”, a part of the line that is no longer on the body. Delete it first.`);
          delete u.sketches[y];
        }
      }), f;
    },
    addSketch(l, m = {}) {
      const f = $e();
      return C("Add sketch", (u) => {
        Pn(u, l), u.sketches ?? (u.sketches = {}), ts(m.plane) && (u.version = Math.max(u.version, Un));
        const y = m.artworkSourceId === void 0 ? {} : { artworkSourceId: m.artworkSourceId };
        m.artworkProfile !== void 0 && u.version < 40 ? u.version = 40 : m.artworkSourceId !== void 0 && u.version < 39 && (u.version = 39), u.sketches[f] = {
          version: 1,
          id: f,
          name: m.name ?? "Sketch",
          plane: m.plane ?? "XY",
          profile: structuredClone(l),
          ...y,
          ...m.artworkProfile === void 0 ? {} : { artworkProfile: structuredClone(m.artworkProfile) }
        };
      }), f;
    },
    extrudeSketch(l, m = {}) {
      const f = $e();
      return C("Extrude sketch", (u) => (u.version = Math.max(u.version, 3), u.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: l, distance: m.distance ?? 10, symmetric: m.symmetric ?? !1, name: ht(p("Extrusion"), new Set(u.roots.map((y) => u.nodes[y].name))), color: "#eea52b", transform: ct() }, u.roots.push(f), [f])), f;
    },
    addSketchExtrusion(l, m = {}) {
      const f = $e(), u = $e();
      return C("Add sketch extrusion", (y) => (Pn(y, l), ts(m.plane) && (y.version = Math.max(y.version, Un)), y.sketches ?? (y.sketches = {}), y.sketches[f] = { version: 1, id: f, name: m.name ?? "Sketch", plane: m.plane ?? "XY", profile: structuredClone(l) }, y.nodes[u] = { id: u, kind: "extrusion", featureVersion: 1, sketchId: f, distance: m.distance ?? 10, symmetric: m.symmetric ?? !1, name: ht(p("Extrusion"), new Set(y.roots.map((x) => y.nodes[x].name))), color: "#eea52b", transform: { ...ct(), position: m.position ?? [0, 0, 0] } }, y.roots.push(u), [u])), u;
    },
    revolveSketch(l, m, f) {
      const u = $e();
      return C("Revolve sketch", (y) => (Vn(y, f), Na(y, u, l, m, m.position ?? [0, 0, 0]))), u;
    },
    addSketchRevolution(l, m, f) {
      const u = $e(), y = $e();
      return C("Revolve sketch", (x) => (Pn(x, l), ts(m.plane) && Le(x, Un), x.sketches ?? (x.sketches = {}), x.sketches[y] = { version: 1, id: y, name: m.name, plane: m.plane, profile: structuredClone(l) }, Vn(x, f), Na(x, u, y, m, m.position ?? [0, 0, 0]))), u;
    },
    editRevolution(l, m) {
      C("Edit sketch revolution", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "revolution")
          throw new Error(p("Object is not a revolution"));
        on(f, l), m.sketch && ir(f, u.sketchId, m.sketch), (m.axisCurve !== void 0 || Rc(f.sketches?.[u.sketchId]?.plane)) && Le(f, Lc), u.angle = m.angle, m.axisOffset === void 0 ? delete u.axisOffset : u.axisOffset = m.axisOffset, m.axisCurve === void 0 ? delete u.axisCurve : u.axisCurve = m.axisCurve;
      });
    },
    closeSketchPath(l, m, f) {
      C("Close sketch path", (u) => {
        const y = u.sketches?.[l];
        if (y?.profile.kind !== "path" || y.profile.id !== m.id)
          throw new Error(p("Select an open sketch path"));
        of({ ...y, ...f, profile: m }, u);
        const x = af(m, u);
        u.sketches[l] = { ...y, name: f.name, plane: f.plane, profile: x };
      });
    },
    removeSketchPath(l) {
      C("Delete sketch path", (m) => {
        if (!m.sketches?.[l] || !sf(m.sketches[l].profile))
          throw new Error(p("Select an open sketch path"));
        const f = Object.values(m.nodes).find((x) => (x.kind === "code" || x.kind === "pattern") && gr(x).includes(l));
        if (f)
          throw new Error(p`${f.name} follows this line. Delete it first.`);
        const u = Object.values(m.nodes).find((x) => x.kind === "rib" && x.sketchId === l);
        if (u)
          throw new Error(p`${u.name} follows this line. Delete the rib first.`);
        const y = Object.values(m.nodes).find((x) => x.kind === "loft" && gr(x).includes(l));
        if (y)
          throw new Error(p`${y.name} follows this line. Delete the loft first.`);
        delete m.sketches[l];
      });
    },
    updateSketch(l, m) {
      C("Edit sketch", (f) => {
        ir(f, l, m);
      });
    },
    editExtrusion(l, m) {
      C("Edit sketch extrusion", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "extrusion")
          throw new Error(p("Object is not an extrusion"));
        on(f, l), m.sketch && ir(f, u.sketchId, m.sketch), u.distance = m.distance, u.symmetric = m.symmetric;
      });
    },
    mirrorBody(l, m) {
      const f = $e();
      return C("Mirror body", (u) => rr(u, f, { kind: "mirror", source: l, plane: m.plane, offset: m.offset })), f;
    },
    editMirror(l, m) {
      C("Edit mirror", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "mirror")
          throw new Error(p("Select a mirrored body"));
        sr(f, l, u.kind), u.plane = m.plane, u.offset = m.offset;
      });
    },
    /** Split a top-level body at the plane `dot(point, n) = offset` (n the normalised `normal`,
     * world millimetres) into split nodes on the same source (document version 49), in one Undo
     * step: `both` (the default) replaces the body with its two sides, `positive` or `negative`
     * keeps one. Returns the new body ids, positive side first. */
    splitBody(l, m) {
      const f = !m.keep || m.keep === "both" ? ["positive", "negative"] : [m.keep], u = f.map(() => $e());
      return C("Split body", (y) => {
        const x = y.nodes[l], T = y.roots.indexOf(l);
        if (T < 0 || !x || x.reference)
          throw new Error(p("Select one top-level body to split"));
        if (x.role === "hole")
          throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        if (y.joints?.some((G) => G.bodyA === l || G.bodyB === l))
          throw new Error(p("Detach this body’s joints before splitting it"));
        if (y.tracers?.some((G) => G.bodyId === l))
          throw new Error(p("Remove this body’s motion tracers before splitting it"));
        if (!(Math.hypot(...m.normal) > 1e-9) || !m.normal.every(Number.isFinite))
          throw new Error(p("The split plane needs a non-zero normal"));
        Le(y, nf);
        const q = new Set(y.roots.map((G) => y.nodes[G].name)), F = x.physics;
        return f.forEach((G, V) => {
          const re = ht(rf(x.name, G), q);
          q.add(re), y.nodes[u[V]] = {
            id: u[V],
            kind: "split",
            splitVersion: 1,
            source: l,
            normal: [...m.normal],
            offset: m.offset,
            side: G,
            name: re,
            color: x.color,
            transform: ct(),
            ...F ? { physics: { version: 1, motion: F.motion, densityKgM3: F.densityKgM3, friction: F.friction, restitution: F.restitution, intent: "rigid", ...F.material ? { material: F.material } : {} } } : {}
          };
        }), y.roots.splice(T, 1, ...u), u;
      }), u;
    },
    /** Split a top-level body by another one (document version 101 when the tool stays): what lies `outside` the tool, what
     * lies `inside` it, or both, in one Undo step. Every part follows later edits of the body and of the tool's shape. */
    splitByBody(l, m, f = {}) {
      const u = !f.keep || f.keep === "both" ? ["outside", "inside"] : [f.keep], y = u.map(() => $e());
      return C("Split body", (x) => {
        const T = x.nodes[l], q = x.roots.indexOf(l);
        if (l === m || q < 0 || !x.roots.includes(m) || T.reference || x.nodes[m].reference)
          throw new Error(p("Select the body to split, then the body that cuts it"));
        if (T.role === "hole" || x.nodes[m].role === "hole")
          throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        if (T.kind === "instance")
          throw new Error(p("Unlink this instance before splitting it"));
        const F = f.keepTool ? [l] : [l, m];
        if (x.joints?.some((re) => F.includes(re.bodyA) || F.includes(re.bodyB)))
          throw new Error(p("Detach this body’s joints before splitting it"));
        if (x.tracers?.some((re) => F.includes(re.bodyId)))
          throw new Error(p("Remove this body’s motion tracers before splitting it"));
        const G = new Set(x.roots.map((re) => x.nodes[re].name)), V = T.physics;
        return u.forEach((re, K) => {
          const ae = ht(re === "outside" ? p`${T.name} (outside)` : p`${T.name} (inside)`, G);
          G.add(ae);
          const pe = f.keepTool || x.nodes[m].kind === "instance";
          x.nodes[y[K]] = {
            id: y[K],
            kind: "boolean",
            operation: re === "outside" ? "subtract" : "intersect",
            inputs: [l, pe ? Pa(x, m) : m],
            name: ae,
            color: T.color,
            transform: ct(),
            ...V ? { physics: { version: 1, motion: V.motion, densityKgM3: V.densityKgM3, friction: V.friction, restitution: V.restitution, intent: "rigid", ...V.material ? { material: V.material } : {} } } : {}
          };
        }), x.roots.splice(q, 1, ...y), f.keepTool || (x.roots = x.roots.filter((re) => re !== m), nr(x)), y;
      }), y;
    },
    /** Move a split's plane. The other side of the same split (a split node on the same source
     * with the same plane) moves with it, so the two halves stay complementary. */
    editSplit(l, m) {
      C("Edit split", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "split")
          throw new Error(p("Select a split body"));
        if (!(Math.hypot(...m.normal) > 1e-9) || !m.normal.every(Number.isFinite))
          throw new Error(p("The split plane needs a non-zero normal"));
        const y = (T) => T.kind === "split" && T.source === u.source && T.offset === u.offset && T.normal.every((q, F) => q === u.normal[F]), x = Object.values(f.nodes).filter(y);
        for (const T of x) {
          sr(f, T.id, "split");
          const q = f.nodes[T.id];
          q.normal = [...m.normal], q.offset = m.offset;
        }
      });
    },
    /** A wall along an open sketch line, joined to the body it runs through (rib-feature.ts, document version 91). The body keeps its name. */
    addRib(l, m, f) {
      const u = $e();
      return C("Add rib", (y) => {
        if (y.nodes[l]?.role === "hole")
          throw new Error(p("Select one top-level body for the rib"));
        const x = rr(y, u, { kind: "rib", ribVersion: 1, source: l, ...ia(m) });
        return y.nodes[u].name = f ?? y.nodes[l].name, x;
      }), u;
    },
    editRib(l, m) {
      C("Edit rib", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "rib")
          throw new Error(p("Select a body with a rib"));
        sr(f, l, u.kind), delete u.draft, Object.assign(u, ia(m));
      });
    },
    patternBody(l, m, f) {
      const u = $e();
      return C("Pattern body", (y) => (Vn(y, f), rr(y, u, { kind: "pattern", source: l, pattern: structuredClone(m) }))), u;
    },
    editPattern(l, m, f) {
      C("Edit pattern", (u) => {
        Vn(u, f);
        const y = u.nodes[l];
        if (y?.kind !== "pattern")
          throw new Error(p("Select a patterned body"));
        sr(u, l, y.kind), Le(u, ul(m)), y.pattern = structuredClone(m);
      });
    },
    /** Exact fillet, chamfer, shell or draft of top-level bodies, in one Undo step (document version 41).
     * A `display` mesh is accepted only inside `withKernel` and only for the current model. */
    addExactFeatures(l) {
      if (!l.length)
        throw new Error(p("Select a top-level body for the exact feature"));
      const m = l.map((y) => y.id ?? $e()), u = new Set(l.map((y) => y.settings.operation)).size === 1 ? l[0].settings.operation : void 0;
      return C(u === "fillet" ? "Fillet body" : u === "chamfer" ? "Chamfer body" : u === "shell" ? "Shell body" : u === "draft" ? "Draft body" : u === "sheet" ? "Make sheet metal" : u === "flange" ? "Add flange" : u === "bend" ? "Bend sheet" : u === "cutout" ? "Cut sheet" : u === "extrude" ? "Extrude on face" : u === "cut" ? "Cut into face" : "Add exact features", (y) => (l.forEach((x, T) => {
        if (Object.hasOwn(y.nodes, m[T]))
          throw new Error(p("Object identity already exists"));
        rr(y, m[T], { kind: "exact-feature", featureVersion: 1, source: x.source, ...or(x.settings) }), x.display && r(y, m[T], x.display);
      }), m)), m;
    },
    /** Insert a new exact feature before `targetId` in one Undo step (P19, no new document version). */
    insertExactFeatureBefore(l, m, f = []) {
      const u = m.id ?? $e();
      let y = [];
      return C("Insert exact feature before step", (x) => {
        if (Object.hasOwn(x.nodes, u))
          throw new Error(p("Object identity already exists"));
        const T = x.nodes[l];
        if (!T)
          throw new Error(p`Step not found: ${l}`);
        Le(x, Ro(m.settings));
        const q = Hd(x, l, (G) => {
          const V = x.nodes[G], re = new Set(Object.values(x.nodes).map((K) => K.name));
          return {
            kind: "exact-feature",
            featureVersion: 1,
            id: u,
            source: G,
            ...or(m.settings),
            name: ht(Po(m.settings.operation, V?.name ?? T.name), re),
            color: V?.color ?? T.color,
            transform: ct()
          };
        });
        x.nodes = q.document.nodes, x.roots = q.document.roots, y = q.downstream, m.display && r(x, u, m.display);
        for (const G of f)
          r(x, G.id, G.display);
        const F = new Set(f.map((G) => G.id));
        for (const G of y) {
          const V = x.nodes[G];
          V?.kind === "exact-feature" && !F.has(G) && delete V.display;
        }
      }), { id: u, downstream: y };
    },
    /** A plate of sheet metal in one Undo step (document version 61): a closed sketch extruded by the thickness,
     * as a sheet with its bend radius and K-factor. `sketch` is one of the model, or a new outline. */
    addSheetPlate(l) {
      const m = l.id ?? $e(), f = l.plateId ?? $e(), u = typeof l.sketch == "string" ? l.sketch : l.sketchId ?? $e();
      return C("Make sheet metal", (y) => {
        if ([m, f].some((x) => Object.hasOwn(y.nodes, x)))
          throw new Error(p("Object identity already exists"));
        return typeof l.sketch != "string" && (Pn(y, l.sketch), y.sketches ?? (y.sketches = {}), y.sketches[u] = { version: 1, id: u, name: p("Plate"), plane: "XY", profile: structuredClone(l.sketch) }), y.version = Math.max(y.version, 3), y.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: u, distance: l.thickness, symmetric: !1, name: ht(p("Plate"), new Set(y.roots.map((x) => y.nodes[x].name))), color: "#9aa7b4", transform: { ...ct(), ...l.position ? { position: [...l.position] } : {} }, ...l.physics ? { physics: structuredClone(l.physics) } : {} }, y.roots.push(f), rr(y, m, { kind: "exact-feature", featureVersion: 1, source: f, ...or(l.settings) }), y.nodes[m].name = ht(p("Sheet"), new Set(y.roots.filter((x) => x !== m).map((x) => y.nodes[x].name))), l.display && r(y, m, l.display), [m];
      }), m;
    },
    /** A sketch on a face of a top-level body, extruded from it or cut into it, in one Undo step (document version 62).
     * `sketch` is a sketch of the model that lies on a face of `source`, or a new one. */
    addFaceSketchFeature(l) {
      const m = l.id ?? $e(), f = typeof l.sketch == "string" ? l.sketch : l.sketchId ?? $e();
      if (!nu(l.settings.operation))
        throw new Error(p("Extrude or cut a sketch on a face."));
      return C(l.settings.operation === "cut" ? "Cut into face" : l.settings.operation === "mark" ? "Split face" : "Extrude on face", (u) => {
        if (Object.hasOwn(u.nodes, m))
          throw new Error(p("Object identity already exists"));
        if (typeof l.sketch != "string") {
          if (u.sketches?.[f])
            throw new Error(p("Object identity already exists"));
          Pn(u, l.sketch.profile), u.sketches ?? (u.sketches = {}), u.sketches[f] = { version: 1, id: f, name: l.sketch.name ?? p("Sketch on face"), plane: Qi(l.sketch.plane), profile: structuredClone(l.sketch.profile) };
        }
        return rr(u, m, { kind: "exact-feature", featureVersion: 1, source: l.source, ...or({ ...l.settings, sketchId: f }) }), l.display && r(u, m, l.display), [m];
      }), m;
    },
    /** A sheet (document version 63) made from points or curves, as a reference body in one Undo step. */
    addSurface(l) {
      const m = l.id ?? $e();
      return C("Add surface", (f) => {
        if (Object.hasOwn(f.nodes, m))
          throw new Error(p("Object identity already exists"));
        Le(f, l.definition.from === "network" ? ms : l.definition.from === "coons" ? na : Io);
        const u = ta(l.definition, f);
        delete u.distanceValue;
        const y = ht(l.name?.trim() || p("Surface"), new Set(f.roots.map((x) => f.nodes[x].name)));
        return f.nodes[m] = { id: m, kind: "surface", surfaceVersion: 1, ...u, name: y, color: l.color ?? "#5fa8d3", reference: !0, transform: ct() }, f.roots.push(m), l.display && r(f, m, l.display), [m];
      }), m;
    },
    /** A body through closed sketches where they lie (loft-feature.ts, document version 94). */
    addLoft(l, m = {}) {
      const f = m.id ?? $e();
      return C("Loft sketches", (u) => {
        if (Object.hasOwn(u.nodes, f))
          throw new Error(p("Object identity already exists"));
        const y = ra(sa(u, l));
        return Le(u, oa(y)), u.nodes[f] = { id: f, kind: "loft", loftVersion: 1, ...y, name: ht(m.name?.trim() || p("Loft"), new Set(u.roots.map((x) => u.nodes[x].name))), color: "#eea52b", transform: ct() }, u.roots.push(f), m.display && r(u, f, m.display), [f];
      }), f;
    },
    /** Change a loft. `above`: what is made of it, computed again, in the same Undo step. */
    editLoft(l, m, f = {}) {
      C("Edit loft", (u) => {
        const y = u.nodes[l];
        if (y?.kind !== "loft")
          throw new Error(p("Select a loft"));
        on(u, l);
        for (const T of [...Gi, "display"])
          delete y[T];
        const x = ra(sa(u, m));
        Le(u, oa(x)), Object.assign(y, x), f.name?.trim() && (y.name = f.name.trim()), f.display && r(u, l, f.display);
        for (const T of f.above ?? [])
          r(u, T.id, T.display);
      });
    },
    /** Change what a surface is made from. `above`: what is made of it, computed again, in the same Undo step. */
    editSurface(l, m, f, u = []) {
      C("Edit surface", (y) => {
        const x = y.nodes[l];
        if (x?.kind !== "surface")
          throw new Error(p("Select a surface"));
        on(y, l);
        const T = ta(m, y);
        delete T.distanceValue, T.from === "network" ? Le(y, ms) : T.from === "coons" && Le(y, na);
        const { id: q, name: F, color: G, transform: V, reference: re, provenance: K, physics: ae } = x;
        y.nodes[l] = { id: l, kind: "surface", surfaceVersion: 1, ...T, name: F, color: G, transform: V, reference: re, ...K ? { provenance: K } : {}, ...ae ? { physics: ae } : {} }, f && r(y, l, f);
        for (const pe of u)
          r(y, pe.id, pe.display);
      });
    },
    /** Thicken, join or split with sheets (document version 63), in one Undo step. The bodies an entry uses (`source`, `others`)
     * leave the top level; the new ones take the place of the first. Two cuts may share their source and sheet (both sides). */
    addSurfaceFeatures(l) {
      if (!l.length)
        throw new Error(p("Select a sheet"));
      const m = l.map((u) => u.id ?? $e()), f = l[0].settings.operation;
      return C(f === "thicken" ? "Thicken sheet" : f === "join" ? "Join sheets" : f === "sheet-fillet" ? "Fillet sheets" : f === "trim" ? "Trim sheet" : f === "extend" ? "Extend sheet" : "Cut with a sheet", (u) => {
        const y = [...new Set(l.flatMap((F) => [F.source, ...F.others ?? []]))], x = new Set(u.roots.map((F) => u.nodes[F].name));
        for (const F of y) {
          if (!u.roots.includes(F))
            throw new Error(p("Select top-level bodies"));
          if (u.joints?.some((G) => G.bodyA === F || G.bodyB === F))
            throw new Error(p("Detach this body’s joints before adding an exact feature"));
          if (u.tracers?.some((G) => G.bodyId === F))
            throw new Error(p("Remove this body’s motion tracers before adding an exact feature"));
          if (u.nodes[F].role === "hole")
            throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        }
        Le(u, l.some((F) => _c(F.settings)) ? ms : l.some((F) => Pc(F.settings)) ? Tc : Io);
        const T = u.roots.indexOf(l[0].source), q = [];
        return l.forEach((F, G) => {
          const { operation: V } = F.settings, re = u.nodes[F.source], K = V === "split" ? F.others ?? [] : V === "trim" ? [F.source] : [F.source, ...F.others ?? []];
          if (!tf(V))
            throw new Error(p("Choose thicken, join or cut"));
          if (Object.hasOwn(u.nodes, m[G]))
            throw new Error(p("Object identity already exists"));
          for (const ve of K)
            if (Ar(u, ve) === !1)
              throw new Error(p`${u.nodes[ve].name} is a solid, not a sheet. Thicken, join and cut take sheets.`);
          if (V === "split" && (Ar(u, F.source) !== !1 || re.reference))
            throw new Error(Ar(u, F.source) ? ea(re) : p("Reference helpers cannot be combined into printable solids"));
          if (V === "trim") {
            const ve = F.others?.[0] ? u.nodes[F.others[0]] : void 0;
            if (!ve || Ar(u, ve.id) !== !1 || ve.reference)
              throw new Error(ve && Ar(u, ve.id) ? ea(ve) : p("Reference helpers cannot be combined into printable solids"));
          }
          const ae = re.physics, pe = ht(V === "join" && !F.others?.length ? p`${re.name}, closed` : V === "split" ? F.settings.keep === "below" ? p`${re.name} below the sheet` : p`${re.name} above the sheet` : Po(V, re.name), x);
          x.add(pe), u.nodes[m[G]] = {
            kind: "exact-feature",
            featureVersion: 1,
            source: F.source,
            ...F.others?.length ? { others: [...F.others] } : {},
            ...or(F.settings),
            id: m[G],
            name: pe,
            color: V === "thicken" ? "#8fa3b5" : re.color,
            transform: ct(),
            ...V === "join" || V === "sheet-fillet" || V === "trim" || V === "extend" ? { reference: !0 } : {},
            ...ae && V === "split" ? { physics: structuredClone(ae) } : {}
          }, F.display && r(u, m[G], F.display), q.push(m[G]);
        }), u.roots = u.roots.filter((F) => !y.includes(F)), u.roots.splice(Math.min(T, u.roots.length), 0, ...q), m;
      }), m;
    },
    /** Change an exact feature's settings. Without a new display the old mesh is dropped (stale). */
    /** `above`: features made on it, computed again for the new settings, in the same Undo step. `thickness`: of the plate a sheet is made of. */
    editExactFeature(l, m, f, u = [], y, x) {
      C("Edit exact feature", (T) => {
        const q = T.nodes[l];
        if (q?.kind !== "exact-feature")
          throw new Error(p("Select an exact feature"));
        if (x) {
          if (!q.sketchId)
            throw new Error(p("Only an extrusion or cut on a face has a sketch"));
          if (x.plane !== void 0 && typeof x.plane != "object")
            throw new Error(p("Choose another face; the sketch stays on a face."));
          const G = T.sketches?.[q.sketchId];
          let V = x.plane ? { ...x, plane: Qi(x.plane) } : { ...x };
          if (V.profile && G && V.profile.kind !== G.profile.kind) {
            Pn(T, V.profile), T.sketches[q.sketchId] = { ...G, profile: { ...structuredClone(V.profile), id: G.profile.id } };
            const { profile: re, ...K } = V;
            V = K;
          } else V.profile && G && (V = { ...V, profile: { ...V.profile, id: G.profile.id } });
          ir(T, q.sketchId, V);
        }
        sr(T, l, q.kind), Le(T, Ro(m));
        const F = { ...q };
        delete F.display;
        for (const G of Oo)
          delete F[G];
        if (T.nodes[l] = { ...F, ...or(m) }, y !== void 0) {
          const G = T.nodes[q.source];
          if (G.kind !== "extrusion")
            throw new Error(p("Only a plate drawn as a sketch has a thickness to change here. Change the body the sheet was made of."));
          T.nodes[G.id] = { ...G, distance: y };
        }
        f && r(T, l, f);
        for (const G of u)
          r(T, G.id, G.display);
      });
    },
    /** Take an exact feature out again: its source takes its place. `above`: the features made on it, computed again. */
    removeExactFeature(l, m = []) {
      C("Remove exact feature", (f) => {
        if (f.nodes[l]?.kind !== "exact-feature")
          throw new Error(p("Select an exact feature"));
        sr(f, l, "exact-feature");
        const u = f.roots.find((x) => Cs(f, x, l)), y = sh(f, l);
        for (const { id: x, display: T } of m)
          r(f, x, T);
        return [u === void 0 || u === l ? y : u];
      });
    },
    /** Bodies read from a STEP file by the exact kernel, as `exact-body` nodes in one Undo step
     * (document version 45). Only inside `withKernel`: the B-rep and display are the kernel's. */
    /** With `groups` (a STEP file's product structure), the bodies are grouped as the file
     * assembles them: each group lists the indices of its entries and of its parent group. */
    addExactBodies(l, m = "Import STEP", f = []) {
      if (!l.length)
        throw new Error(p("The STEP file holds no solid to import."));
      if (!s)
        throw new Error(p("Imported exact bodies can only be committed by the exact kernel."));
      l.forEach((y, x) => {
        if (y.copyOf && !(Number.isInteger(y.copyOf.source) && y.copyOf.source >= 0 && y.copyOf.source < x && !l[y.copyOf.source].copyOf))
          throw new Error(p("A repeated part must follow the body it repeats."));
      });
      const u = l.map((y) => y.id ?? $e());
      return C(m, (y) => {
        const x = l.some((q) => !q.copyOf && q.body.freeform) ? Xi : l.some((q) => q.copyOf) ? Zi : 45;
        Le(y, x), l.some((q) => !q.copyOf && q.looks?.length) && Le(y, qs);
        const T = new Set(y.roots.map((q) => y.nodes[q].name));
        return l.forEach((q, F) => {
          if (Object.hasOwn(y.nodes, u[F]))
            throw new Error(p("Object identity already exists"));
          const G = ht(q.name.trim() || p("STEP body"), T);
          T.add(G);
          const V = q.color && /^#[0-9a-fA-F]{6}$/.test(q.color) ? q.color : "#9aa7b4";
          if (q.copyOf) {
            const { position: re, rotation: K } = q.copyOf.transform;
            y.nodes[u[F]] = { id: u[F], kind: "instance", instanceVersion: 1, source: u[q.copyOf.source], name: G, color: V, transform: { position: [...re], rotation: [...K], scale: [1, 1, 1] } };
          } else
            y.nodes[u[F]] = {
              ...Hi(q.body),
              id: u[F],
              name: G,
              color: V,
              ...q.looks?.length ? { looks: q.looks.map(([re, K]) => ({ face: ef(u[F], re), color: K })) } : {},
              transform: { ...ct(), position: q.position ? [...q.position] : [0, 0, 0] }
            };
          y.roots.push(u[F]);
        }), f.length && ch(y, f, u), u;
      }), u;
    },
    /** Replace an existing exact-body's B-rep, display and saved freeform cage in one Undo step (P12d slice 1). */
    updateExactBody(l, m, f = "Edit freeform") {
      if (!s)
        throw new Error(p("Imported exact bodies can only be committed by the exact kernel."));
      C(f, (u) => {
        const y = u.nodes[l];
        if (y?.kind !== "exact-body")
          throw new Error(p("Select an exact body"));
        m.freeform && Le(u, Xi);
        const { name: x, color: T, transform: q, reference: F, role: G, provenance: V, physics: re } = y;
        u.nodes[l] = { ...Hi(m), id: l, name: x, color: T, transform: q, ...F ? { reference: F } : {}, ...G ? { role: G } : {}, ...V ? { provenance: V } : {}, ...re ? { physics: re } : {} };
      });
    },
    /** Commit display meshes the exact kernel computed for the current model, in one Undo step. */
    /** With `edges`, the feature's edges as they are named now (it was chosen before document version 59). */
    setExactFeatureDisplays(l, m, f) {
      !l.length && !m?.size && !f?.size || C("Recompute exact features", (u) => {
        for (const [y, x] of m ?? [])
          u.sketches?.[y] && (u.sketches[y] = { ...u.sketches[y], profile: structuredClone(x) });
        Vn(u, f), (m?.size || f?.size) && Ni(u);
        for (const { id: y, edges: x } of l)
          if (x) {
            const T = u.nodes[y];
            if (T?.kind !== "exact-feature")
              throw new Error(p("Select an exact feature"));
            u.nodes[y] = { ...T, edges: Qu(x, !0) };
          }
        for (const { id: y, display: x } of l)
          r(u, y, x);
      });
    },
    fragment(l = i) {
      return tu(o, l);
    },
    insert(l, m = [0, 0, 0], f = {}) {
      const u = mn(l);
      if (u.parametric && !f.mergeParameters)
        throw new Error(p("Enable parameter namespace merging when inserting a parametric model"));
      const y = f.replace ?? [];
      C(f.label ?? "Add shape", (x) => {
        if (y.length) {
          if (y.some((T) => !x.roots.includes(T)))
            throw new Error(p("Select a top-level body"));
          x.roots = x.roots.filter((T) => !y.includes(T)), x.joints && (x.joints = Qr(x.joints.filter((T) => x.roots.includes(T.bodyA) && x.roots.includes(T.bodyB)))), nr(x);
        }
        return _a(x, u, (T) => {
          T.transform.position = T.transform.position.map((q, F) => q + m[F]);
        }, f.mergeParameters ? m : void 0, f.keepSuppressed);
      });
    },
    /** Records where bodies come from and under which licence (document version 56). Exports carry it. */
    recordLicence(l, m) {
      if (!l.length || l.some((f) => !o.roots.includes(f)))
        throw new Error(p("Select top-level bodies, or name them"));
      C("Record source and licence", (f) => {
        vn(f), f.version = Math.max(Kr, f.version);
        const u = new TextEncoder().encode(JSON.stringify(l.map((x) => o.nodes[x]))), y = Dc(m, { bytes: u, format: "crispcad-body" }, "Recorded for the body as it was in CrispCAD at this time");
        f.provenance = { version: 1, records: [...(f.provenance?.records ?? []).map((x) => structuredClone(x)), y] };
        for (const x of l)
          f.nodes[x] = { ...f.nodes[x], provenance: [...f.nodes[x].provenance ?? [], y.id] };
        return [...l];
      });
    },
    /** Takes back licences the user recorded. Records from a library or an imported file stay. */
    clearRecordedLicence(l) {
      const m = new Set((o.version >= 5 ? o.provenance?.records ?? [] : []).filter((u) => u.asset.licence.review === "declared" && u.selectedFile.format === "crispcad-body").map((u) => u.id)), f = l.filter((u) => o.nodes[u]?.provenance?.some((y) => m.has(y)));
      return f.length && C("Remove recorded licence", (u) => {
        for (const y of f) {
          const { provenance: x, ...T } = u.nodes[y], q = x.filter((F) => !m.has(F));
          u.nodes[y] = { ...T, ...q.length ? { provenance: q } : {} };
        }
        return Yi(u), u.provenance?.records.length || delete u.provenance, [...l];
      }), f.length;
    },
    /** Standard parts (fasteners.ts) placed by world transforms, in one Undo step. Each fragment
     * root gets `transform` composed with its own. Returns the new root ids. */
    insertPlaced(l, m = "Insert standard parts") {
      if (!l.length)
        throw new Error(p("Nothing to insert"));
      const f = l.map((y) => mn(y.fragment));
      if (f.some((y) => y.parametric))
        throw new Error(p("Enable parameter namespace merging when inserting a parametric model"));
      let u = [];
      return C(m, (y) => (u = f.flatMap((x, T) => _a(y, x, (q) => {
        q.transform = ih(l[T].transform, q.transform);
      })), u)), u;
    },
    /** Standard holes (`hole` nodes, document version 47) in one Undo step. With `target`, the
     * holes cut that top-level body: they join it when it is already a solid/hole union, otherwise
     * the body and the holes become one. Returns the hole ids. */
    addStandardHoles(l, m, f = "Add standard hole") {
      if (!l.length)
        throw new Error(p("Nothing to insert"));
      const u = l.map(() => $e());
      return C(f, (y) => {
        Le(y, 47);
        const x = new Set(Object.values(y.nodes).map((T) => T.name));
        return l.forEach((T, q) => {
          const F = ht(T.name ?? p`${T.hole.standard.thread} hole`, x);
          x.add(F), y.nodes[u[q]] = { ...structuredClone(T.hole), id: u[q], name: F, color: "#7d8794", role: "hole", transform: structuredClone(T.transform) };
        }), ce(y, u, m, x);
      }), u;
    },
    add(l, m = {}) {
      const f = $e();
      return C(`Add ${l.kind}`, (u) => (u.nodes[f] = { ...structuredClone(l), id: f, name: ht(m.name ?? `${l.kind[0].toUpperCase()}${l.kind.slice(1)}`, new Set(u.roots.map((y) => u.nodes[y].name))), color: m.color ?? "#eea52b", transform: structuredClone(m.transform ?? ct()) }, u.roots.push(f), [f])), f;
    },
    /** Colour and finish of whole bodies (document version 103). `finish: null`: like the body they were made from; `faces: null`: no face looks different any more. */
    dressBodies(l, m = i) {
      C("Change finish", (f) => {
        const u = [...new Set(m)];
        if (!u.length || !u.every((y) => f.roots.includes(y)))
          throw new Error(p("Select a top-level body"));
        if (l.finish != null && !Hu(l.finish))
          throw new Error(p`A finish is one of ${Zu.join(", ")}.`);
        if (l.finish !== void 0 && u.some((y) => f.nodes[y].reference))
          throw new Error(p("Reference helpers have no finish."));
        l.finish && Le(f, qs);
        for (const y of u) {
          if (l.faces === null) {
            const T = [...Nc(f, y).keys()];
            T.length && Wi(f, y, T, { color: null, finish: null });
          }
          const x = { ...f.nodes[y], ...l.color ? { color: l.color.toLowerCase() } : {} };
          l.finish === null ? delete x.finish : l.finish && (x.finish = l.finish), f.nodes[y] = x;
        }
      });
    },
    /** Colour or finish of single faces, by their stable names (document version 103). */
    paintFaces(l, m, f) {
      C("Paint faces", (u) => {
        Le(u, qs), Wi(u, l, m, f);
      });
    },
    update(l, m) {
      C("Edit object", (f) => {
        if (!f.nodes[l])
          throw new Error(p("Object does not exist"));
        if (on(f, l), f.version >= 5 && "provenance" in m)
          throw new Error("Use attachProvenance to record sources");
        if ("looks" in m || "finish" in m)
          throw new Error(p("Change how a body looks with paintFaces or dressBodies"));
        if ("program" in m)
          throw new Error(p("Use updateCode to edit a code program"));
        if ("generator" in m)
          throw new Error(p("Use shape regeneration to change generator inputs"));
        if (f.nodes[l].kind === "exact-body" && ["brep", "display", "measures", "origin", "bodyVersion"].some((y) => y in m))
          throw new Error(p("An imported exact body keeps its B-rep; import the STEP file again to replace it"));
        if (f.nodes[l].kind === "surface" && ["display", "surfaceVersion", "reference", ...Wu].some((y) => y in m))
          throw new Error(p("A surface is a sheet: it stays a reference body. Change what it is made from with surface edit."));
        if (f.nodes[l].kind === "loft" && ["display", "loftVersion", ...Gi].some((y) => y in m))
          throw new Error(p("Change a loft with Edit loft"));
        if (f.nodes[l].kind === "exact-feature" && ["display", "source", "others", "featureVersion", ...Oo].some((y) => y in m))
          throw new Error(p("Edit an exact feature with Edit exact feature, or recompute it with the exact kernel"));
        if (m.id && m.id !== l || m.kind && m.kind !== f.nodes[l].kind)
          throw new Error(p("Cannot change object identity or kind"));
        m.physics?.massOverride !== void 0 && Le(f, qi), m.physics?.collisionMode !== void 0 && Le(f, Co);
        const u = Xu(f.nodes[l], { ...f.nodes[l], ...structuredClone(m) });
        es(f, u), f.nodes[l] = u;
      });
    },
    transform(l) {
      C("Transform selection", (m) => {
        for (const { id: f, transform: u } of l) {
          if (!m.nodes[f])
            throw new Error(p("Object does not exist"));
          on(m, f);
          const y = { ...m.nodes[f], transform: Gu(m.nodes[f], structuredClone(u)) };
          es(m, y), m.nodes[f] = y;
        }
      });
    },
    setRole(l, m = i) {
      C("Change solid/hole role", (f) => {
        const u = [...new Set(m)];
        if (!u.length || !u.every((y) => f.roots.includes(y)))
          throw new Error(p("Select a top-level body"));
        if (u.some((y) => f.nodes[y].reference))
          throw new Error(p("Reference helpers cannot be hole cutters"));
        if (l === "hole" && f.joints?.some((y) => u.includes(y.bodyA) || u.includes(y.bodyB)))
          throw new Error(p("Detach the selected bodies’ joints before changing them to holes"));
        f.version = Math.max(f.version, 7);
        for (const y of u)
          f.nodes[y] = { ...f.nodes[y], role: l };
        nr(f);
      });
    },
    /** `keepTools`: the bodies after the first stay as they are (document version 101). The cut follows their shape, not their place. */
    combine(l, m = i, f = {}) {
      const u = [...new Set(m)], y = $e(), x = f.keepTools ? u.slice(1) : [];
      if (x.length && l === "union")
        throw new Error(p("Only cutting and intersecting can keep the tool"));
      return C(l === "subtract" ? "Subtract (first selected is the base)" : l, (T) => {
        if (u.length < 2 || !u.every((Oe) => T.roots.includes(Oe)))
          throw new Error(p("Select at least two top-level bodies"));
        if (u.some((Oe) => T.nodes[Oe].reference))
          throw new Error(p("Reference helpers cannot be combined into printable solids"));
        const q = u.filter((Oe) => !x.includes(Oe)), F = q.find((Oe) => T.nodes[Oe].kind === "instance");
        if (F)
          throw new Error(p`${T.nodes[F].name} must stay a top-level body; unlink it before combining or changing it`);
        if (T.joints?.some((Oe) => q.includes(Oe.bodyA) || q.includes(Oe.bodyB)))
          throw new Error(p("Detach the selected bodies’ joints before combining them"));
        const G = l === "union" ? u.filter((Oe) => T.nodes[Oe].role === "hole") : [], V = u.filter((Oe) => !G.includes(Oe)), re = G.length > 0, K = V.length ? V : u, ae = K[0], pe = T.nodes[ae].physics ?? cn();
        if (K.some((Oe) => {
          if (x.includes(Oe))
            return !1;
          const L = T.nodes[Oe].physics ?? cn();
          return L.densityKgM3 !== pe.densityKgM3 || L.friction !== pe.friction || L.restitution !== pe.restitution || L.motion !== pe.motion;
        }))
          throw new Error(p("Combined solids must share density, contact material and motion type. Keep different materials as separate bodies."));
        T.nodes[y] = { id: y, kind: "boolean", operation: l, inputs: u.map((Oe) => x.includes(Oe) ? Pa(T, Oe) : Oe), ...re ? { useHoleRoles: !0, ...V.length ? {} : { role: "hole" } } : {}, name: l[0].toUpperCase() + l.slice(1), color: T.nodes[ae].color, transform: ct(), physics: { ...pe, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0, massOverride: void 0 } }, re && (T.version = Math.max(T.version, 7));
        const ve = Math.min(...u.map((Oe) => T.roots.indexOf(Oe)));
        return T.roots = T.roots.filter((Oe) => !q.includes(Oe)), T.roots.splice(Math.min(ve, T.roots.length), 0, y), [y];
      }), y;
    },
    separate(l) {
      C("Separate operands", (m) => {
        const f = m.nodes[l];
        if (f?.kind !== "boolean" || !m.roots.includes(l))
          throw new Error(p("Select a top-level operation"));
        if (m.joints?.some((y) => y.bodyA === l || y.bodyB === l))
          throw new Error(p("Detach this body’s joints before separating its operands"));
        if (JSON.stringify(f.transform) !== JSON.stringify(ct()))
          throw new Error(p("Reset the operation transform before separating its operands"));
        if (m.version >= 5 && f.provenance)
          for (const y of f.inputs)
            m.nodes[y].provenance = [.../* @__PURE__ */ new Set([...m.nodes[y].provenance ?? [], ...f.provenance])];
        const u = f.inputs.filter((y) => m.nodes[y].kind !== "instance");
        return m.roots.splice(m.roots.indexOf(l), 1, ...u), nr(m), Yi(m), m.parametric && (m.parametric.bindings = m.parametric.bindings.filter((y) => y.nodeId !== l)), u;
      });
    },
    duplicate(l = i, m) {
      C("Duplicate", (f) => {
        const u = l.filter((re) => f.roots.includes(re));
        if (!u.length)
          throw new Error(p("Select a top-level body"));
        const y = m?.position?.[0] ?? 10, x = m?.position?.[1] ?? 0, T = m?.position?.[2] ?? 0, q = f.parametric?.bindings.slice() ?? [], F = [], G = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map();
        for (const re of u) {
          const K = /* @__PURE__ */ new Map(), ae = (Oe) => {
            if (K.has(Oe))
              return K.get(Oe);
            const L = $e();
            K.set(Oe, L);
            const R = gs(f.nodes[Oe]);
            if (R.id = L, R.kind === "boolean" && (R.inputs = R.inputs.map(ae)), (R.kind === "mirror" || R.kind === "split" || R.kind === "rib" || R.kind === "pattern" || R.kind === "exact-feature") && (R.source = ae(R.source)), R.kind === "exact-feature" && Object.assign(R, vs(R, (de) => K.get(de))), R.kind === "exact-feature" && R.sketchId && f.sketches?.[R.sketchId]) {
              const de = structuredClone(f.sketches[R.sketchId]);
              de.id = $e(), de.profile.id = $e(), delete de.artworkSourceId, delete de.artworkProfile, typeof de.plane == "object" && "face" in de.plane && (de.plane = { ...de.plane, face: Qo(de.plane.face, (U) => K.get(U)) }), de.profile.kind === "drawing" && Cc(de.profile, (U) => K.get(U)), f.sketches[de.id] = de, R.sketchId = de.id;
            }
            const z = (de) => {
              let U = G.get(de);
              if (!U) {
                U = $e(), G.set(de, U);
                const fe = structuredClone(f.sketches[de]);
                fe.id = U, fe.profile.id = $e(), delete fe.artworkSourceId, delete fe.artworkProfile, f.sketches[U] = fe;
              }
              return U;
            };
            return (Ho(R) || R.kind === "rib") && (R.sketchId = z(R.sketchId)), R.kind === "loft" && Oc(R, z), R.kind === "code" && R.sweep && (R.sweep = Ic(R.sweep, z)), R.kind === "pattern" && (R.pattern = jc(R.pattern, z)), f.nodes[L] = R, L;
          }, pe = ae(re);
          qu(f, K), Zo(f, K.values(), (Oe) => K.get(Oe));
          const ve = f.nodes[pe];
          ve.name = ht(ve.name.replace(/(?: copy| Kopie)(?: \d+)?$/, "") + p(" copy"), new Set(f.roots.map((Oe) => f.nodes[Oe].name))), ve.transform.position[0] += y, ve.transform.position[1] += x, ve.transform.position[2] += T, m?.rotation && (ve.transform.rotation[0] += m.rotation[0], ve.transform.rotation[1] += m.rotation[1], ve.transform.rotation[2] += m.rotation[2]), m?.scale && (ve.transform.scale[0] *= m.scale[0], ve.transform.scale[1] *= m.scale[1], ve.transform.scale[2] *= m.scale[2]), f.roots.push(pe), F.push(pe);
          for (const [Oe, L] of K)
            V.set(Oe, L);
          f.parametric && f.parametric.bindings.push(...q.filter((Oe) => K.has(Oe.nodeId)).map((Oe) => ({ ...Oe, nodeId: K.get(Oe.nodeId), expression: Oe.nodeId === re && Oe.property === "positionX" && y !== 0 ? Yu(Oe.expression, f.parametric, y) : Oe.expression })));
        }
        if (Ec(f, f, V, [...V.values()].flatMap((re) => gr(f.nodes[re]))), Ac(f, f, V), f.version >= 8 && f.tracers) {
          const re = f.tracers.slice();
          f.tracers.push(...re.filter((K) => V.has(K.bodyId)).map((K) => ({ ...structuredClone(K), id: $e(), bodyId: V.get(K.bodyId) })));
        }
        return f.joints && f.joints.push(...cl(f.joints.filter((re) => u.includes(re.bodyA) && u.includes(re.bodyB)), V, f.joints)), F;
      });
    },
    remove(l = i, m = "Delete") {
      C(m, (f) => {
        if (!l.some((y) => f.roots.includes(y)))
          throw new Error(p("Select a top-level body"));
        f.roots = f.roots.filter((y) => !l.includes(y)), f.joints && (f.joints = Qr(f.joints.filter((y) => f.roots.includes(y.bodyA) && f.roots.includes(y.bodyB))));
        const u = f.nodes;
        f.nodes = { ...u }, nr(f);
        for (const y of Object.values(f.nodes))
          if (y.kind === "loft") {
            const x = Ku(y).find((T) => !f.nodes[T]);
            if (x)
              throw new Error(p`${y.name} starts at a face of ${u[x].name}. Delete it as well, or take that sketch out of it first.`);
          }
        return [];
      });
    },
    setInitialVelocity(l, m, f) {
      C("Set initial velocity", (u) => {
        if (Ln(u), !u.roots.includes(l))
          throw new Error(p("Select a top-level body"));
        u.nodes[l].physics = { ...u.nodes[l].physics ?? cn(), initialVelocityMmS: [...m], initialAngularVelocityDps: [...f] };
      });
    },
    setSimulation(l) {
      C("Configure simulation", (m) => {
        Ln(m), (l.ignoreJointedCollisions !== void 0 || l.collisionExclusions !== void 0) && Le(m, Co), m.simulation = structuredClone(l);
      });
    },
    applyPhysicsMaterial(l, m = i) {
      C("Change physics material", (f) => {
        if (!m.length)
          throw new Error(p("Select a top-level body"));
        for (const u of m) {
          if (!f.roots.includes(u) || f.nodes[u].reference || f.nodes[u].role === "hole")
            throw new Error(p("Select a top-level body"));
          f.nodes[u].physics = Ju(f.nodes[u].physics ?? cn(), l);
        }
      });
    },
    /** Set or clear explicit mass, centre-of-mass or inertia overrides (document version 78). */
    setMassOverride(l, m) {
      C(m ? "Set mass override" : "Clear mass override", (f) => {
        if (!f.roots.includes(l) || f.nodes[l].reference || f.nodes[l].role === "hole")
          throw new Error(p("Select a top-level body"));
        const u = f.nodes[l].physics ?? cn();
        if (m === void 0) {
          const x = { ...u };
          delete x.massOverride, f.nodes[l].physics = x;
          return;
        }
        Le(f, qi);
        const y = {};
        m.massKg !== void 0 && (y.massKg = m.massKg), m.centerOfMassMm !== void 0 && (y.centerOfMassMm = [...m.centerOfMassMm]), m.inertiaKgMm2 !== void 0 && (y.inertiaKgMm2 = [...m.inertiaKgMm2]), f.nodes[l].physics = { ...u, massOverride: y };
      });
    },
    addJoint(l, m, f, u, y, x = {}) {
      let T = "";
      return C("Add connector", (q) => {
        Ln(q);
        const F = Ki(q, l, m, f, u, y, x);
        ["hinge", "slider"].includes(l) && (F.control = { port: Sc(q.joints ?? []) }), T = F.id, (q.joints ?? (q.joints = [])).push(F);
      }), T;
    },
    moveJoint(l, m, f) {
      C("Move connector", (u) => {
        const y = u.joints?.find((T) => T.id === l);
        if (!y)
          throw new Error(p("Unknown connector"));
        const x = Ki(u, y.kind, y.bodyA, y.bodyB, m, f);
        for (const T of ["anchorA", "anchorB", "axisA", "axisB"])
          y[T] = x[T];
      });
    },
    updateJoint(l, m) {
      C("Edit connector", (f) => {
        const u = f.joints?.find((y) => y.id === l);
        if (!u)
          throw new Error(p("Unknown connector"));
        (m.spring !== void 0 || m.drive !== void 0) && Le(f, Vu), Object.assign(u, structuredClone(m)), "spring" in m && m.spring === void 0 && delete u.spring, "drive" in m && m.drive === void 0 && delete u.drive;
      });
    },
    /** Printer profiles (document version 69): one Undo step each. The active one sizes every script parameter that names a fit. */
    editPrinters(l, m, f = []) {
      D(l, m, f);
    },
    addPrinterProfile(l, m = !0) {
      const f = l.id ?? $e();
      return D("Add printer profile", (u) => {
        if (u.profiles.some((y) => y.id === f))
          throw new Error(p("That printer profile exists already"));
        u.profiles.push(structuredClone({ ...l, id: f })), m && (u.active = f);
      }), f;
    },
    /** Requirements kept in the model (document version 64): one Undo step each; returns the new one's id. */
    addRequirement(l) {
      const m = l.id ?? $e();
      return C("Add requirement", (f) => {
        Le(f, l.face !== void 0 || l.direction !== void 0 ? Ji : Uu), f.requirements = [...f.requirements ?? [], structuredClone({ ...l, id: m })];
      }), m;
    },
    updateRequirement(l, m) {
      C("Edit requirement", (f) => {
        const u = f.requirements ?? [], y = u.findIndex((T) => T.id === l);
        if (y < 0)
          throw new Error(p("No such requirement"));
        const x = { ...u[y], ...structuredClone(m) };
        for (const T of Object.keys(x))
          x[T] === void 0 && delete x[T];
        (x.face !== void 0 || x.direction !== void 0) && Le(f, Ji), f.requirements = u.map((T, q) => q === y ? x : T);
      });
    },
    /** Building instructions (document version 66): the whole block replaced in one Undo step; undefined removes it. */
    setInstructions(l, m = "Edit building steps") {
      C(m, (f) => {
        if (!l) {
          delete f.instructions;
          return;
        }
        Le(f, l.steps.some((u) => u.view !== void 0) ? $c : vc), f.instructions = structuredClone(l), zu(f);
      });
    },
    removeRequirement(l) {
      C("Remove requirement", (m) => {
        const f = m.requirements ?? [];
        if (!f.some((y) => y.id === l))
          throw new Error(p("No such requirement"));
        const u = f.filter((y) => y.id !== l);
        u.length ? m.requirements = u : delete m.requirements;
      });
    },
    removeJoint(l) {
      C("Remove connector", (m) => {
        m.joints && (m.joints = Qr(m.joints.filter((f) => f.id !== l)));
      });
    },
    /** Couple two hinges as meshing gears: ω(second) = ratio · ω(first), relative to each hinge frame. */
    meshGears(l, m, f) {
      C("Mesh gears", (u) => {
        const y = u.joints?.find((T) => T.id === l), x = u.joints?.find((T) => T.id === m);
        if (y?.kind !== "hinge" || x?.kind !== "hinge" || y === x)
          throw new Error(p("Choose two different hinge connectors"));
        if (!Number.isFinite(f) || Math.abs(f) < 1e-3 || Math.abs(f) > 1e3)
          throw new Error(p("Gear ratio must be between 0.001 and 1000 in magnitude"));
        Ln(u), delete x.gearMesh, y.gearMesh = { joint: x.id, ratio: f };
      });
    },
    unmeshGears(l) {
      C("Unmesh gears", (m) => {
        const f = m.joints?.find((u) => u.id === l);
        if (!f?.gearMesh)
          throw new Error(p("This connector has no gear mesh"));
        delete f.gearMesh;
      });
    },
    addTracer(l, m, f = "#ef8354") {
      let u = "";
      return C("Add motion tracer", (y) => {
        Ln(y), u = $e(), (y.tracers ?? (y.tracers = [])).push({ id: u, bodyId: l, point: [...m], color: f });
      }), u;
    },
    removeTracer(l) {
      C("Remove motion tracer", (m) => {
        m.version >= 8 && (m.tracers = m.tracers?.filter((f) => f.id !== l));
      });
    },
    setMotorPort(l, m) {
      C("Configure motor port", (f) => {
        const u = f.joints?.find((y) => y.id === l);
        if (!u || !["hinge", "slider"].includes(u.kind))
          throw new Error(p("Unknown hinge joint"));
        m === null ? delete u.control : u.control = { port: m };
      });
    },
    detachJoints(l = i) {
      C("Detach joints", (m) => {
        m.joints && (m.joints = Qr(m.joints.filter((f) => !l.includes(f.bodyA) && !l.includes(f.bodyB))));
      });
    },
    undo() {
      const l = M.pop();
      if (!l)
        return;
      const m = c;
      $.push(B()), { document: o, selection: i, label: c } = l, a++, N({ version: 1, kind: "undo" }, `Undo: ${m}`), P();
    },
    redo() {
      const l = $.pop();
      l && (M.push(B()), { document: o, selection: i, label: c } = l, a++, N({ version: 1, kind: "redo" }, `Redo: ${c}`), P());
    },
    /** Takes another state of this project (from a connected agent) as one Undo step. */
    replaceDocument(l, m) {
      const f = mn(l);
      if (f.id !== o.id)
        throw new Error(p("The change belongs to another project."));
      C(m, (u) => {
        const y = u;
        for (const x of Object.keys(y))
          delete y[x];
        return Object.assign(y, structuredClone(f)), i.filter((x) => f.roots.includes(x));
      });
    },
    load(l) {
      o = Hr(typeof l == "string" ? eu(l) : mn(l)), d = !1, i = [], M.length = 0, $.length = 0, c = "Opened", a++, P();
    },
    serialize() {
      return gc(o);
    },
    dispose() {
      w = !0, A.clear(), h.clear(), M.length = 0, $.length = 0;
    }
  };
  return ue;
}
const wr = { value: -1 / 0, exact: !0 }, Os = { value: 1 / 0, exact: !1 }, rs = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], oi = (e) => 1e-9 * (1 + Math.abs(e)), Ra = /* @__PURE__ */ new WeakMap();
function fh(e) {
  let t = Ra.get(e);
  return t || (t = ud(e), Ra.set(e, t)), t;
}
function Lo(e) {
  if (!e.length)
    return wr;
  const t = Math.max(...e.map((n) => n.value));
  return { value: t, exact: t === -1 / 0 || e.some((n) => n.exact && n.value >= t - oi(t)) };
}
function hl(e) {
  const [t, ...n] = e;
  return !t || t.value === -1 / 0 ? wr : { value: t.value, exact: t.exact && n.every((s) => s.value < t.value - oi(t.value)) };
}
const ml = (e) => ({ value: e.reduce((t, n) => t + n.value, 0), exact: e.every((t) => t.exact) }), pl = (e) => e.length === 1 ? e[0] : { value: Math.min(...e.map((t) => t.value)), exact: !1 };
function dh(e) {
  const t = e * Math.PI / 180;
  return [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)];
}
function La(e, t) {
  const n = Math.hypot(...e), [s, r, o] = e.map((w) => w / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), d = 1 - a;
  return [d * s * s + a, d * s * r - c * o, d * s * o + c * r, d * s * r + c * o, d * r * r + a, d * r * o - c * s, d * s * o - c * r, d * r * o + c * s, d * o * o + a];
}
const Zs = (e, t) => [e[0] * t[0] + e[3] * t[1] + e[6] * t[2], e[1] * t[0] + e[4] * t[1] + e[7] * t[2], e[2] * t[0] + e[5] * t[1] + e[8] * t[2]];
function qt(e, t) {
  const [n, s] = t;
  switch (e.kind) {
    case "empty":
      return wr;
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
      const [r, o, i, a] = dh(e.angle);
      return qt(e.profile, [r * n + i * s, o * n + a * s]);
    }
    case "affine": {
      const r = e.matrix, o = qt(e.profile, [r[0] * n + r[3] * s, r[1] * n + r[4] * s]);
      return { value: o.value + n * r[2] + s * r[5], exact: o.exact };
    }
    case "offset": {
      const r = qt(e.profile, t);
      return e.distance >= 0 && e.round ? { value: r.value + e.distance * Math.hypot(n, s), exact: r.exact } : e.distance <= 0 ? { value: r.value, exact: e.distance === 0 && r.exact } : Os;
    }
    case "union":
    case "hull":
      return Lo(e.profiles.map((r) => qt(r, t)));
    case "subtract":
      return hl(e.profiles.map((r) => qt(r, t)));
    case "intersect":
      return pl(e.profiles.map((r) => qt(r, t)));
    case "minkowski":
      return ml(e.profiles.map((r) => qt(r, t)));
    default:
      return Os;
  }
}
function Ft(e, t) {
  const [n, s, r] = t, o = Math.hypot(n, s);
  switch (e.kind) {
    case "empty":
      return wr;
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
        return { value: ld(fh(e.smooth), t), exact: !0 };
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, rs(a, t));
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
        return Os;
      const i = qt(e.profile, [n, s]);
      return { value: i.value + Math.max(0, r * e.height), exact: i.exact };
    }
    case "revolve": {
      if (e.angle === 0)
        return wr;
      const i = Math.min(Math.abs(e.angle), 360) * Math.PI / 180, [a, c] = e.angle > 0 ? [0, i] : [-i, 0], d = (N) => n * Math.cos(N) + s * Math.sin(N), w = Math.atan2(s, n), M = (N) => i >= 2 * Math.PI - 1e-12 || [N - 2 * Math.PI, N, N + 2 * Math.PI].some((E) => E >= a && E <= c), $ = M(w) ? o : Math.max(d(a), d(c)), A = M(w + Math.PI) ? -o : Math.min(d(a), d(c)), h = Lo([qt(e.profile, [$, r]), qt(e.profile, [A, r])]), _ = qt(e.profile, [-1, 0]);
      return { value: h.value, exact: h.exact && _.exact && _.value <= oi(0) };
    }
    case "move": {
      const i = Ft(e.shape, t);
      return { value: i.value + rs(t, e.vector), exact: i.exact };
    }
    case "scale":
      return Ft(e.shape, [n * e.vector[0], s * e.vector[1], r * e.vector[2]]);
    case "rotate": {
      let i = t;
      for (const [a, c] of [[[0, 0, 1], e.vector[2]], [[0, 1, 0], e.vector[1]], [[1, 0, 0], e.vector[0]]])
        c && (i = Zs(La(a, c), i));
      return Ft(e.shape, i);
    }
    case "axisRotate":
      return Ft(e.shape, Zs(La(e.vector, e.angle), t));
    case "mirror": {
      const i = Math.hypot(...e.vector);
      if (i < 1e-12)
        return Ft(e.shape, t);
      const a = e.vector.map((d) => d / i), c = 2 * rs(a, t);
      return Ft(e.shape, [n - c * a[0], s - c * a[1], r - c * a[2]]);
    }
    case "affine": {
      const i = e.matrix, a = Ft(e.shape, Zs([i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t));
      return { value: a.value + n * i[3] + s * i[7] + r * i[11], exact: a.exact };
    }
    case "repeat": {
      if (e.count < 1)
        return wr;
      const i = Ft(e.shape, t);
      return { value: i.value + Math.max(0, (e.count - 1) * rs(t, e.step)), exact: i.exact };
    }
    case "union":
    case "hull":
      return Lo(e.shapes.map((i) => Ft(i, t)));
    case "subtract":
      return hl(e.shapes.map((i) => Ft(i, t)));
    case "intersect":
      return pl(e.shapes.map((i) => Ft(i, t)));
    case "minkowski":
      return ml(e.shapes.map((i) => Ft(i, t)));
    default:
      return Os;
  }
}
function Qs(e) {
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
async function gl(e, t) {
  const n = mn(e);
  if (n.version < 5)
    throw new Error("No recorded library provenance for selected geometry; legacy fields are opaque.");
  if (!["stl", "3mf"].includes(t.format) || typeof t.filename != "string" || !t.filename.trim() || t.filename.length > 240 || /[\u0000-\u001f\u007f/\\]/.test(t.filename) || !(t.format === "stl" ? /\.stl$/i : /\.model$/i).test(t.filename))
    throw new Error("Attribution requires an STL or 3MF model part filename without a path.");
  if (!(t.bytes instanceof Uint8Array) || !t.bytes.byteLength)
    throw new Error("Attribution requires nonempty export bytes.");
  if (!il(t.modificationNotes))
    throw new Error("Explicit export modification notes are required.");
  const s = [...t.rootIds ?? n.roots.filter((h) => _o(n, h))];
  if (!s.length || new Set(s).size !== s.length || s.some((h) => !_o(n, h)))
    throw new Error("Attribution requires distinct printable document roots.");
  const r = al(n, t.format, s), o = [...r.records], i = r.nodes.map(({ id: h, provenanceIds: _ }) => ({ id: h, provenanceIds: [..._] }));
  if (!o.length)
    throw new Error("No recorded library provenance for selected geometry.");
  const a = t.bytes.slice(), { filename: c, format: d } = t, w = t.modificationNotes, M = new TextEncoder().encode(gc(n)), [$, A] = await Promise.all([kr(a), kr(M)]);
  return {
    format: "brickwright-model-attribution",
    version: 1,
    scope: "recorded-library-provenance",
    geometryBinding: "caller-supplied-export",
    output: { filename: c, format: d, sha256: $, bytes: a.byteLength, units: "mm", modificationNotes: w },
    project: { id: n.id, title: n.title, sha256: A, hashEncoding: "utf8-serializeDocument" },
    rootIds: s,
    nodes: i,
    records: o,
    ...r.terms.nonCommercial.length ? { nonCommercialUseConfirmed: !0 } : {}
  };
}
function hh(e) {
  const t = [
    `Credits and licences for: ${e.project.title}`,
    "",
    `This model contains ${e.records.length} recorded source${e.records.length === 1 ? "" : "s"}. Keep these credits with the model when you share it.`,
    `Changes before this export: ${e.output.modificationNotes}`,
    ""
  ], n = mc(e.records);
  n.nonCommercial.length && t.push(`Non-commercial use only: ${n.nonCommercial.join(", ")}. Exported after the user confirmed non-commercial use.`, "");
  for (const { asset: s, selectedFile: r, modificationNotes: o } of e.records)
    t.push(`${s.title} (version ${s.version})`, `  Author: ${s.author}`, `  Licence: ${s.licence.spdx}`, `  Attribution: ${s.licence.attribution}`, `  Source: ${s.sourceUrl}`, `  File: ${r.url ?? r.path} (SHA-256 ${r.sha256})`, `  Changes when inserted: ${o}`, "");
  return t.join(`
`);
}
class Fa {
  constructor(t, n) {
    Be(this, "source");
    Be(this, "color");
    this.source = t, this.color = n;
  }
}
class sn {
  constructor(t, n) {
    Be(this, "points");
    Be(this, "source");
    this.points = t, this.source = n ?? `polygon2d([${t.map((s) => "[" + s.join(", ") + "]").join(", ")}])`;
  }
}
class ss {
  constructor(t) {
    Be(this, "points");
    this.points = t;
  }
}
let Jn = class {
  constructor(t, n) {
    Be(this, "node");
    Be(this, "scope");
    this.node = t, this.scope = n;
  }
}, xn = class {
  constructor(t, n) {
    Be(this, "path");
    Be(this, "receiver");
    this.path = t, this.receiver = n;
  }
}, mh = class {
  constructor(t) {
    Be(this, "value");
    this.value = t;
  }
}, os = class {
  constructor(t) {
    Be(this, "parent");
    Be(this, "values", /* @__PURE__ */ new Map());
    Be(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
};
const eo = Object.freeze({ steps: 2e4, loopIterations: 64, arrayItems: 256, callDepth: 32, astDepth: 128, astNodes: 8192 });
function ph(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new yr(p("Expected source text"), 0, "");
  let s = 0, r = 0, o = 0, i = !1, a = !1;
  const c = (L, R, z = "invalid-source") => {
    throw new yr(L, R?.start ?? o, e, z);
  }, d = (L, R) => c(p`Unsupported JSCAD feature “${L}”`, R, "unsupported-feature"), w = (L) => {
    o = L.start, ++s > eo.steps && c(p("JSCAD evaluation budget exceeded"), L, "resource-limit");
  };
  new TextEncoder().encode(e).length > ps.sourceBytes && c(p("Source exceeds 32 KiB"));
  let M;
  try {
    M = Vc(e, { ecmaVersion: 2022, sourceType: "module" });
  } catch (L) {
    return L instanceof RangeError && c(p("JSCAD syntax nesting limit exceeded"), void 0, "resource-limit"), c(p("Invalid JavaScript syntax"), { start: L.pos ?? 0 });
  }
  const $ = [{ node: M, depth: 0 }];
  let A = 0;
  for (; $.length; ) {
    const L = $.pop();
    (++A > 8192 || L.depth > 128) && c(p("JSCAD syntax tree limit exceeded"), L.node, "resource-limit");
    for (const R of Object.values(L.node))
      for (const z of Array.isArray(R) ? R : [R])
        z && typeof z == "object" && typeof z.type == "string" && $.push({ node: z, depth: L.depth + 1 });
  }
  const h = (L) => (["__proto__", "prototype", "constructor"].includes(L) && d(L), L), _ = () => /* @__PURE__ */ Object.create(null), N = (L) => typeof L == "object" && L !== null && Object.getPrototypeOf(L) === null, E = (L) => ((typeof L != "number" || !Number.isFinite(L) || Math.abs(L) > 1e9) && c(p("Expected a finite JSCAD number")), L), P = (L) => ((!Array.isArray(L) || L.length > eo.arrayItems) && c(p("Expected a bounded JSCAD array")), L), B = (L, R = 3) => {
    const z = P(L);
    return z.length !== R && c(p`Expected a JSCAD vector with ${R} components`), z.map(E);
  }, C = (L) => (L.length > eo.arrayItems && c(p("JSCAD array limit exceeded"), void 0, "resource-limit"), L), D = (L, R) => (L.length > ps.sourceBytes && c(p("JSCAD expanded source limit exceeded"), void 0, "resource-limit"), new Fa(L, R));
  function Z(L) {
    const R = [], z = (de, U = 0) => {
      if (U > 32 && c(p("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(de))
        for (const fe of de)
          z(fe, U + 1);
      else de instanceof Fa ? R.push(de) : c(p("Expected JSCAD solid geometry"));
      R.length > 256 && c(p("JSCAD array limit exceeded"), void 0, "resource-limit");
    };
    for (const de of L)
      z(de);
    return R;
  }
  const ee = (L) => (L.length > ps.sourceBytes && c(p("JSCAD generated profile exceeds source budget"), void 0, "resource-limit"), new sn([], L)), H = (L, R) => (R.length || c(p("JSCAD construction returned no solids")), R.length === 1 && L !== "hull" ? R[0] : D(`${L}(${R.map((z) => z.source).join(", ")})`)), W = new os(), X = _(), te = _();
  X.exports = te, W.values.set("module", X), W.values.set("exports", te), W.values.set("require", new xn("require")), W.values.set("Math", new xn("Math")), W.values.set("undefined", void 0);
  function ie(L, R) {
    h(R);
    const z = L.find(R);
    return z || c(p`Unknown JSCAD name “${R}”`), z.values.get(R);
  }
  function le(L, R) {
    if (h(R), L instanceof xn)
      return L.path === "Math" && R === "PI" ? Math.PI : L.path === "Math" && R === "E" ? Math.E : new xn(L.path ? `${L.path}.${R}` : R);
    if (Array.isArray(L)) {
      if (R === "length")
        return L.length;
      if (["push", "concat", "map", "slice"].includes(R))
        return new xn(`array.${R}`, L);
      if (/^\d+$/.test(R))
        return L[Number(R)];
    }
    return N(L) ? L[R] : d(`property ${R}`);
  }
  function ce(L, R) {
    const z = L.computed ? f(L.property, R) : L.property.name;
    return typeof z != "string" && typeof z != "number" && d("computed property", L), h(String(z));
  }
  function ue(L, R, z, de = !1) {
    if (L.type === "Identifier") {
      h(L.name), z.values.set(L.name, R), de && z.constants.add(L.name);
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
      const U = P(R);
      L.elements.forEach((fe, be) => {
        fe && ue(fe, U[be], z, de);
      });
      return;
    }
    d(L.type, L);
  }
  function l(L, R, z) {
    if (L.type === "Identifier") {
      const de = z.find(h(L.name));
      de || c(p`Unknown JSCAD name “${L.name}”`, L), de.constants.has(L.name) && d("const reassignment", L), de.values.set(L.name, R);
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
  function m(L, R, z) {
    if (["===", "=="].includes(L))
      return R === z;
    if (["!==", "!="].includes(L))
      return R !== z;
    const de = E(R), U = E(z);
    switch (L) {
      case "+":
        return E(de + U);
      case "-":
        return E(de - U);
      case "*":
        return E(de * U);
      case "/":
        return E(de / U);
      case "%":
        return E(de % U);
      case "**":
        return E(de ** U);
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
    switch (w(L), L.type) {
      case "Literal":
        return L.value === null || ["boolean", "string", "number"].includes(typeof L.value) ? (typeof L.value == "number" && E(L.value), typeof L.value == "string" && L.value.length > 1024 && d("long string", L), L.value) : d("literal", L);
      case "Identifier":
        return ie(R, L.name);
      case "ArrayExpression": {
        const z = [];
        for (const de of L.elements)
          de || d("array holes", L), de.type === "SpreadElement" ? z.push(...P(f(de.argument, R))) : z.push(f(de, R)), C(z);
        return z;
      }
      case "ObjectExpression": {
        const z = _();
        for (const de of L.properties) {
          if (de.type === "SpreadElement") {
            const U = f(de.argument, R);
            if (!N(U))
              return d("object spread requires a record", de);
            for (const [fe, be] of Object.entries(U))
              z[h(fe)] = be;
            continue;
          }
          (de.type !== "Property" || de.kind !== "init" || de.method || de.computed) && d("object property", de), z[h(String(de.key.name ?? de.key.value))] = f(de.value, R);
        }
        return z;
      }
      case "MemberExpression":
        return le(f(L.object, R), ce(L, R));
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return (L.async || L.generator) && d("async/generator", L), new Jn(L, R);
      case "CallExpression": {
        const z = f(L.callee, R), de = [];
        for (const U of L.arguments)
          U.type === "SpreadElement" ? de.push(...P(f(U.argument, R))) : de.push(f(U, R)), C(de);
        return o = L.start, x(z, de);
      }
      case "BinaryExpression":
        return m(L.operator, f(L.left, R), f(L.right, R));
      case "LogicalExpression": {
        const z = f(L.left, R);
        return L.operator === "&&" ? z && f(L.right, R) : L.operator === "||" ? z || f(L.right, R) : z ?? f(L.right, R);
      }
      case "ConditionalExpression":
        return f(f(L.test, R) ? L.consequent : L.alternate, R);
      case "UnaryExpression": {
        const z = f(L.argument, R);
        return L.operator === "!" ? !z : L.operator === "-" ? E(-E(z)) : L.operator === "+" ? E(z) : d(L.operator, L);
      }
      case "AssignmentExpression": {
        const z = L.operator === "=" ? f(L.right, R) : m(L.operator.slice(0, -1), f(L.left, R), f(L.right, R));
        return l(L.left, z, R), z;
      }
      case "UpdateExpression": {
        const z = E(f(L.argument, R)), de = z + (L.operator === "++" ? 1 : -1);
        return l(L.argument, de, R), L.prefix ? de : z;
      }
      default:
        return d(L.type, L);
    }
  }
  function u(L, R) {
    for (const z of L)
      z.type === "FunctionDeclaration" && ((z.async || z.generator) && d("async/generator", z), R.values.set(h(z.id.name), new Jn(z, R)));
    for (const z of L) {
      const de = y(z, R);
      if (de)
        return de;
    }
  }
  function y(L, R) {
    switch (w(L), L.type) {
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
        return new mh(L.argument ? f(L.argument, R) : void 0);
      case "BlockStatement":
        return u(L.body, new os(R));
      case "EmptyStatement":
        return;
      case "IfStatement":
        return f(L.test, R) ? y(L.consequent, R) : L.alternate ? y(L.alternate, R) : void 0;
      case "ForStatement": {
        const z = new os(R);
        L.init && (L.init.type === "VariableDeclaration" ? y(L.init, z) : f(L.init, z));
        let de = 0;
        for (; !L.test || f(L.test, z); ) {
          ++de > 64 && c(p("JSCAD loop limit exceeded"), L, "resource-limit");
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
          ue(z.local, z.type === "ImportSpecifier" ? le(new xn(""), z.imported.name) : new xn(""), R);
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
        X.exports.main = L.declaration.type === "FunctionDeclaration" ? new Jn(L.declaration, R) : f(L.declaration, R);
        return;
      }
      default:
        return d(L.type, L);
    }
  }
  function x(L, R) {
    ++r > 32 && c(p("JSCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (L instanceof Jn) {
        const U = new os(L.scope);
        return L.node.id && U.values.set(L.node.id.name, L), L.node.params.forEach((fe, be) => ue(fe, R[be], U)), L.node.body.type === "BlockStatement" ? u(L.node.body.body, U)?.value : f(L.node.body, U);
      }
      if (!(L instanceof xn))
        return d("call target");
      let z = L.path;
      if (z === "require")
        return R.length !== 1 || R[0] !== "@jscad/modeling" ? d("require outside @jscad/modeling") : new xn("");
      if (/^transforms\.(mirror|scale)[XYZ]$/.test(z)) {
        const U = "XYZ".indexOf(z.at(-1));
        if (z.startsWith("transforms.mirror")) {
          const fe = _();
          fe.normal = [0, 0, 0].map((be, ge) => ge === U ? 1 : 0), R = [fe, ...R], z = "transforms.mirror";
        } else {
          const fe = E(R[0]);
          if (fe <= 0)
            return d("axis scale requires a positive factor");
          R = [[1, 1, 1].map((be, ge) => ge === U ? fe : 1), ...R.slice(1)], z = "transforms.scale";
        }
      }
      if (z.startsWith("transforms.")) {
        const U = [], fe = (be, ge = 0) => {
          ge > 32 && c(p("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(be) ? be.forEach((xe) => fe(xe, ge + 1)) : (U.push(be), C(U));
        };
        R.slice(1).forEach((be) => fe(be)), R = [R[0], ...U];
      }
      if (z.startsWith("Math.")) {
        const fe = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot }[z.slice(5)];
        return fe ? E(fe(...R.map(E))) : d(z);
      }
      if (z === "utils.degToRad")
        return E(R[0]) * Math.PI / 180;
      if (z === "utils.radToDeg")
        return E(R[0]) * 180 / Math.PI;
      if (L.receiver) {
        const U = L.receiver;
        switch (z) {
          case "array.push":
            return C([...U, ...R]), U.push(...R), U.length;
          case "array.concat":
            return C(U.concat(...R.map((fe) => Array.isArray(fe) ? fe : [fe])));
          case "array.slice":
            return U.slice(R[0] === void 0 ? 0 : E(R[0]), R[1] === void 0 ? void 0 : E(R[1]));
          case "array.map":
            return C(U.map((fe, be) => x(R[0], [fe, be, U])));
        }
        return d(z);
      }
      if (z.startsWith("maths.vec2.")) {
        const U = z.slice(11);
        if (U === "create")
          return [0, 0];
        const fe = P(R[0]);
        if (fe.length !== 2)
          return d(z);
        let be;
        if (U === "fromAngleRadians") {
          const ge = E(R[1]);
          be = [Math.cos(ge), Math.sin(ge)];
        } else if (U === "normal") {
          const ge = B(R[1], 2);
          be = [-ge[1], ge[0]];
        } else if (U === "scale") {
          const ge = B(R[1], 2), xe = E(R[2]);
          be = ge.map((Ne) => Ne * xe);
        } else
          return d(z);
        return fe[0] = E(be[0]), fe[1] = E(be[1]), fe;
      }
      if (["primitives.rectangle", "primitives.circle", "primitives.ellipse"].includes(z)) {
        const U = R[0] === void 0 ? _() : R[0];
        if (!N(U) || R.length > 1)
          return d(`${z} arguments`);
        const fe = z === "primitives.rectangle", be = fe ? ["size", "center"] : ["radius", "center", "segments"];
        for (const Ae of Object.keys(U))
          if (!be.includes(Ae))
            return d(`${z}.${Ae}`);
        const ge = B(U.center ?? [0, 0], 2), xe = fe ? B(U.size ?? [2, 2], 2) : z === "primitives.circle" ? [E(U.radius ?? 1), E(U.radius ?? 1)] : B(U.radius ?? [1, 1], 2);
        if (xe.some((Ae) => Ae <= 0) && c(p("Expected positive JSCAD profile dimensions")), fe) {
          const [Ae, _e] = xe.map((Ve) => Ve / 2);
          return new sn([[-Ae, -_e], [Ae, -_e], [Ae, _e], [-Ae, _e]].map((Ve) => Ve.map((qe, Qe) => E(qe + ge[Qe]))));
        }
        const Ne = E(U.segments ?? 32);
        return (!Number.isInteger(Ne) || Ne < 3 || Ne > 256) && c(p("JSCAD profile segments must be an integer from 3 to 256")), new sn(Array.from({ length: Ne }, (Ae, _e) => {
          const Ve = 2 * Math.PI * _e / Ne;
          return [E(ge[0] + xe[0] * Math.cos(Ve)), E(ge[1] + xe[1] * Math.sin(Ve))];
        }));
      }
      if (z.startsWith("transforms.") && R.slice(1).some((U) => U instanceof sn)) {
        const U = R.slice(1);
        if (!U.length || !U.every((Ae) => Ae instanceof sn))
          return d(`${z} mixed profiles/solids`);
        if (z === "transforms.transform") {
          const Ae = P(R[0]).map(E);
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
          const [qe, Qe] = _e, Fe = qe * qe + Qe * Qe;
          Fe || c(p("Transform axis must be nonzero"));
          const We = [1 - 2 * qe * qe / Fe, -2 * qe * Qe / Fe, 0, -2 * qe * Qe / Fe, 1 - 2 * Qe * Qe / Fe, 0];
          We[2] = Ve[0] - We[0] * Ve[0] - We[1] * Ve[1], We[5] = Ve[1] - We[3] * Ve[0] - We[4] * Ve[1];
          const kt = U.map((Mt) => ee(`affine2d(${We.join(",")}, ${Mt.source})`));
          return kt.length === 1 ? kt[0] : kt;
        }
        const fe = z.slice(11);
        let be = [0, 0], ge = [1, 1], xe = 0;
        if (fe === "translate") {
          const Ae = P(R[0]);
          Ae.length === 3 && E(Ae[2]) === 0 ? be = B(Ae.slice(0, 2), 2) : be = B(Ae, 2);
        } else if (fe === "translateX" || fe === "translateY")
          be[fe === "translateX" ? 0 : 1] = E(R[0]);
        else if (fe === "scale") {
          const Ae = P(R[0]);
          if (Ae.length > 3)
            return d("scale factor vector");
          if (ge = B([...Ae, ...Array(3 - Ae.length).fill(1)]).slice(0, 2), ge.some((_e) => _e === 0))
            return new sn([]);
        } else if (fe === "rotateZ")
          xe = E(R[0]);
        else if (fe === "rotate") {
          const Ae = B(R[0]);
          if (Ae[0] !== 0 || Ae[1] !== 0)
            return d("profile rotation outside XY plane");
          xe = Ae[2];
        } else
          return d(z);
        const Ne = U.map((Ae) => ee(`move2d(${be.join(", ")}, rotate2d(${xe * 180 / Math.PI}, scale2d(${ge.join(", ")}, ${Ae.source})))`));
        return Ne.length === 1 ? Ne[0] : Ne;
      }
      if (z === "geometries.geom3.create")
        return R.length ? d("geom3.create with polygons") : D("empty()");
      if (z === "primitives.polyhedron") {
        const U = R[0];
        if (!N(U) || Object.keys(U).some((xe) => !["points", "faces", "orientation"].includes(xe)) || R.length !== 1)
          return d("polyhedron options");
        const fe = P(U.points).map((xe) => B(xe)), be = P(U.faces).map((xe) => P(xe).map(E)), ge = U.orientation ?? "outward";
        return ["outward", "inward"].includes(ge) ? D(`polyhedron([${fe.map((xe) => "[" + xe.join(",") + "]").join(",")}],[${be.map((xe) => "[" + (ge === "inward" ? [...xe].reverse() : xe).join(",") + "]").join(",")}])`) : d("polyhedron orientation");
      }
      if (z === "primitives.polygon") {
        const U = R[0];
        return !N(U) || Object.keys(U).some((fe) => !["points", "closed"].includes(fe)) || U.closed === !1 ? d("primitives.polygon options") : new sn(P(U.points).map((fe) => B(fe, 2)));
      }
      if (["maths.mat4.create", "maths.mat4.fromTranslation", "maths.mat4.fromScaling"].includes(z)) {
        const U = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        if (z === "maths.mat4.create")
          return R.length ? d(z) : U;
        const fe = P(R[0]), be = B(R[1]);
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
        const U = P(R[0]).map(E), fe = R[1];
        return R.length !== 2 || !(fe instanceof ss) || U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1 ? d("slice affine matrix") : new ss(fe.points.map((be) => [0, 1, 2].map((ge) => E(U[ge] * be[0] + U[4 + ge] * be[1] + U[8 + ge] * be[2] + U[12 + ge]))));
      }
      if (z === "extrusions.slice.fromPoints") {
        if (R.length !== 1)
          return d(z);
        const U = P(R[0]).map((fe) => {
          const be = P(fe);
          return be.length === 2 ? [...B(be, 2), 0] : B(be);
        });
        return U.length < 3 && c(p("Loft needs matching planar XY sections ordered along Z")), new ss(U);
      }
      if (z === "extrusions.extrudeFromSlices") {
        const U = R[0];
        if (!N(U) || R.length !== 2 || Object.keys(U).some((xe) => !["numberOfSlices", "callback", "capStart", "capEnd", "close", "repair"].includes(xe)) || !(U.callback instanceof Jn))
          return d("extrudeFromSlices options/callback");
        if (U.capStart !== void 0 && U.capStart !== !0 || U.capEnd !== void 0 && U.capEnd !== !0 || U.close !== void 0 && U.close !== !1 || U.repair !== void 0 && typeof U.repair != "boolean")
          return d("uncapped or closed slice loft");
        const fe = E(U.numberOfSlices ?? 2);
        (!Number.isInteger(fe) || fe < 2) && c(p("Loft needs matching planar XY sections ordered along Z")), fe > 128 && c(p("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        const be = [];
        let ge = 0;
        for (let xe = 0; xe < fe; xe++) {
          const Ne = x(U.callback, [xe / (fe - 1), xe, R[1]]);
          if (Ne === null) {
            if (xe === 0 || xe === fe - 1)
              return d("skipped loft end cap");
            continue;
          }
          if (!(Ne instanceof ss))
            return d("extrudeFromSlices callback must return a slice or null");
          be.push(Ne.points), ge += Ne.points.length, ge > 4096 && c(p("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        }
        if (be.length >= 2) {
          const xe = be[0], Ne = xe[0];
          if (xe.reduce((_e, Ve, qe) => {
            const Qe = xe[(qe + 1) % xe.length];
            return _e + (Ve[0] - Ne[0]) * (Qe[1] - Ne[1]) - (Qe[0] - Ne[0]) * (Ve[1] - Ne[1]);
          }, 0) * (be.at(-1)[0][2] - Ne[2]) < 0)
            return d("inside-out slice loft");
        }
        return D(`loft([${be.map((xe) => "[" + xe.map((Ne) => "[" + Ne.join(",") + "]").join(",") + "]").join(",")}])`);
      }
      if (z === "extrusions.extrudeLinear") {
        const U = R[0], fe = R[1];
        return !N(U) || !(fe instanceof sn) || Object.keys(U).some((be) => !["height", "twistAngle", "twistSteps"].includes(be)) || R.length !== 2 ? d("extrusions.extrudeLinear options/profile") : (E(U.twistAngle ?? 0) !== 0 && (a = !0), D(`extrudeProfile(${E(U.height ?? 1)}, ${fe.source}, ${E(U.twistAngle ?? 0) * 180 / Math.PI}, ${E(U.twistSteps ?? 1)})`));
      }
      if (z === "extrusions.extrudeRotate") {
        const U = R[0], fe = R[1];
        if (!N(U) || !(fe instanceof sn) || Object.keys(U).some((xe) => !["angle", "startAngle", "segments", "overflow"].includes(xe)) || R.length !== 2 || U.overflow !== void 0 && U.overflow !== "cap")
          return d("extrusions.extrudeRotate options/profile");
        a = !0;
        const be = E(U.angle ?? 2 * Math.PI), ge = E(U.startAngle ?? 0);
        return be <= 0 || be > 2 * Math.PI || ge < 0 || ge + be > 2 * Math.PI + 1e-10 ? d("extrudeRotate angle interval") : D(`rotate([0,0,${ge * 180 / Math.PI}], revolve(${fe.source}, ${be * 180 / Math.PI}, ${E(U.segments ?? 12)}))`);
      }
      if (z === "geometries.geom2.create")
        return R.length ? d("geom2.create with sides") : ee("union2d()");
      if (["hulls.hull", "hulls.hullChain", "booleans.union", "booleans.subtract", "booleans.intersect"].includes(z)) {
        const U = [], fe = (be) => {
          Array.isArray(be) ? be.forEach(fe) : U.push(be);
        };
        if (R.forEach(fe), U.some((be) => be instanceof sn)) {
          if (!U.every((xe) => xe instanceof sn))
            return d("mixed 2D profiles and 3D solids");
          const be = U, ge = z === "hulls.hull" ? "hull2d" : z === "booleans.subtract" ? "subtract2d" : z === "booleans.intersect" ? "intersect2d" : "union2d";
          return z === "hulls.hullChain" ? be.length < 2 ? d("hullChain needs two profiles") : ee(`union2d(${be.slice(1).map((xe, Ne) => `hull2d(${be[Ne].source},${xe.source})`).join(",")})`) : ee(`${ge}(${be.map((xe) => xe.source).join(",")})`);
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
        const U = R[0] === void 0 ? _() : R[0];
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !["innerRadius", "outerRadius", "innerSegments", "outerSegments", "innerRotation", "outerRotation", "startAngle"].includes(ge)))
          return d("torus options");
        const fe = E(U.outerRotation ?? 2 * Math.PI), be = E(U.startAngle ?? 0);
        return fe <= 0 || fe > 2 * Math.PI || be < 0 || be >= 2 * Math.PI ? d("torus angle interval") : D(`torus(${E(U.outerRadius ?? 4)},${E(U.innerRadius ?? 1)},${E(U.innerSegments ?? 32)},${E(U.outerSegments ?? 32)},${E(U.innerRotation ?? 0) * 180 / Math.PI},${fe * 180 / Math.PI},${be * 180 / Math.PI})`);
      }
      if (z === "primitives.ellipsoid" || z === "primitives.roundedCylinder") {
        const U = R[0] === void 0 ? _() : R[0], fe = z === "primitives.ellipsoid";
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !(fe ? ["radius", "center", "segments"] : ["radius", "height", "roundRadius", "center", "segments"]).includes(ge)))
          return d(z + " options");
        let be = fe ? `ellipsoid(${B(U.radius ?? [1, 1, 1]).join(",")},${E(U.segments ?? 32)})` : `roundedCylinder(${E(U.radius ?? 1)},${E(U.height ?? 2)},${E(U.roundRadius ?? 0.2)},${E(U.segments ?? 32)})`;
        return !fe && U.roundRadius === 0 && (be = `cylinder(${E(U.radius ?? 1)},${E(U.height ?? 2)},32)`), U.center !== void 0 && (be = `move([${B(U.center).join(",")}],${be})`), D(be);
      }
      if (z.startsWith("primitives.")) {
        const U = R[0] === void 0 ? _() : R[0];
        if (!N(U) || R.length > 1)
          return d(`${z} arguments`);
        const fe = z.slice(11), be = fe === "cuboid" ? ["size", "center"] : fe === "cube" ? ["size", "center"] : fe === "cylinder" ? ["radius", "height", "segments", "center"] : fe === "sphere" ? ["radius", "segments", "center"] : fe === "cylinderElliptic" ? ["startRadius", "endRadius", "height", "segments", "center", "startAngle", "endAngle"] : [];
        if (!be.length)
          return d(z);
        for (const Ne of Object.keys(U))
          if (!be.includes(Ne))
            return d(`${z}.${Ne}`);
        const ge = E(U.segments ?? 32);
        let xe;
        if (fe === "cube") {
          const Ne = E(U.size ?? 2);
          xe = `box(${Ne}, ${Ne}, ${Ne})`;
        } else if (fe === "cuboid")
          xe = `box(${B(U.size ?? [2, 2, 2]).join(", ")})`;
        else if (fe === "cylinderElliptic") {
          const Ne = B(U.startRadius ?? [1, 1], 2), Ae = B(U.endRadius ?? [1, 1], 2), _e = U.startAngle !== void 0 || U.endAngle !== void 0;
          if ([Ne, Ae].some((Ve) => Ve.some((qe) => qe === 0) && Ve.some((qe) => qe > 0)))
            return d("cylinderElliptic line end");
          if (_e || Ne[0] !== Ne[1] || Ae[0] !== Ae[1]) {
            if (!Number.isInteger(ge))
              return d("fractional elliptic tessellation");
            const Ve = E(U.startAngle ?? 0), qe = E(U.endAngle ?? 2 * Math.PI);
            if (Ve < 0 || qe < 0)
              return d(p("Negative elliptical angles are not supported"));
            const Qe = 2 * Math.PI;
            let Fe = qe % Qe - Ve % Qe;
            Fe <= 0 && (Fe += Qe);
            const We = Math.floor(ge * Fe / Qe);
            if (We < 1)
              return d(p("Elliptical sector needs at least one angular segment"));
            xe = `ellipticFrustum(${Ne.join(",")},${Ae.join(",")},${E(U.height ?? 2)},${ge}${_e ? `,${Ve * 180 / Math.PI},${(Fe === Qe ? Ve : qe) * 180 / Math.PI},${We}` : ""})`;
          } else
            xe = `frustum(${Ne[0]},${Ae[0]},${E(U.height ?? 2)},${ge})`;
        } else fe === "cylinder" ? xe = `cylinder(${E(U.radius ?? 1)}, ${E(U.height ?? 2)}, ${ge})` : xe = `sphere(${E(U.radius ?? 1)}, ${ge})`;
        return U.center !== void 0 && (xe = `move([${B(U.center).join(", ")}], ${xe})`), D(xe);
      }
      if (z === "transforms.transform") {
        const U = P(R[0]).map(E);
        if (U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1)
          return d("affine matrix");
        const fe = [U[0], U[4], U[8], U[12], U[1], U[5], U[9], U[13], U[2], U[6], U[10], U[14]], be = Z(R.slice(1)).map((ge) => D(`affine([${fe.join(",")}],${ge.source})`, ge.color));
        return be.length === 1 ? be[0] : be;
      }
      if (z === "transforms.mirror") {
        const U = R[0];
        if (!N(U) || Object.keys(U).some((xe) => !["normal", "origin"].includes(xe)))
          return d(z + " options");
        const fe = B(U.normal ?? [0, 0, 1]), be = B(U.origin ?? [0, 0, 0]), ge = Z(R.slice(1)).map((xe) => D(`move([${be.join(",")}],mirror([${fe.join(",")}],move([${be.map((Ne) => -Ne).join(",")}],${xe.source})))`, xe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      if (z.startsWith("transforms.")) {
        const U = z.slice(11), fe = U.startsWith("translate") ? "move" : U.startsWith("rotate") ? "rotate" : U === "scale" ? "scale" : void 0;
        if (!fe)
          return d(z);
        let be;
        if (U === "scale") {
          const xe = P(R[0]);
          if (xe.length > 3)
            return d("scale factor vector");
          be = B([...xe, ...Array(3 - xe.length).fill(1)]);
        } else if (["translate", "rotate"].includes(U))
          be = B(R[0]);
        else if (/^(translate|rotate)[XYZ]$/.test(U))
          be = [0, 0, 0], be["XYZ".indexOf(U.at(-1))] = E(R[0]);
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
  u(M.body, W);
  const T = h(n.entryPoint ?? "main"), q = X.exports, F = q instanceof Jn && T === "main" ? q : N(q) ? q[T] : void 0;
  F instanceof Jn || c(p`JSCAD file must export the function “${T}”`);
  const G = _(), V = {}, re = /* @__PURE__ */ new Map();
  if (N(q) && q.getParameterDefinitions) {
    const L = P(x(q.getParameterDefinitions, []));
    for (const R of L)
      (!N(R) || typeof R.name != "string") && c(p("Invalid JSCAD parameter definition")), R.type !== "group" && (h(R.name), ["number", "boolean", "string"].includes(typeof R.initial) || c(p("JSCAD parameter needs a scalar initial value")), Object.hasOwn(G, R.name) && c(p("Duplicate JSCAD parameter definition")), re.set(R.name, R), G[R.name] = R.initial, V[R.name] = R.initial);
  }
  for (const [L, R] of Object.entries(t)) {
    Object.hasOwn(G, L) || c(p`Unknown JSCAD parameter “${L}”`);
    let z = R;
    typeof G[L] == "number" && typeof R == "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(R.trim()) && (z = Number(R)), typeof G[L] == "boolean" && typeof R == "string" && ["true", "false"].includes(R.trim()) && (z = R.trim() === "true"), typeof z != typeof G[L] && c(p`Invalid JSCAD parameter “${L}”`), typeof z == "number" && E(z), G[L] = z, V[L] = z;
  }
  for (const [L, R] of re) {
    const z = G[L];
    typeof z == "number" && (R.type === "int" && !Number.isInteger(z) || typeof R.min == "number" && z < R.min || typeof R.max == "number" && z > R.max) && c(p`JSCAD parameter “${L}” is outside its declared range`), Array.isArray(R.values) && !R.values.includes(z) && c(p`Invalid JSCAD parameter “${L}”`);
  }
  const K = n.arguments ? [...n.arguments] : [G];
  if (n.arguments) {
    K.length > 64 && c(p("JSCAD argument limit exceeded"));
    for (const L of K)
      typeof L == "number" ? E(L) : (typeof L != "string" && typeof L != "boolean" || typeof L == "string" && L.length > 1024) && c(p("Invalid JSCAD entry argument"));
  }
  const ae = Z([x(F, K)]);
  ae.length || c(p("JSCAD construction returned no solids"));
  const pe = [p("JSCAD conversion is an evaluated snapshot; keep the original source for parametric edits.")];
  a && pe.push(p("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.")), ae.length > 1 && pe.push(p("Multiple JSCAD outputs are combined into one rigid body in the code editor.")), i && pe.push(p("Only whole-output JSCAD colours are retained in conversion metadata; face colours are not converted."));
  const ve = pe.map((L, R) => ({ id: R === 0 ? "jscad.parameters.snapshot" : L === p("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.") ? "jscad.extrusion.tessellation" : L === p("Multiple JSCAD outputs are combined into one rigid body in the code editor.") ? "jscad.outputs.combined" : "jscad.appearance.face-colours", message: L })), Oe = (L) => {
    const R = { version: 1, language: "brickwright-cad-script", parameters: {}, source: `// Converted JSCAD snapshot. Units: millimetres; rotations converted to degrees.
${ve.map((z) => "// Import notice: " + JSON.stringify(z)).join(`
`)}
return ${L.source.replace(/,\s*(?=(?:box|cylinder|sphere|move|rotate|scale|union|subtract|intersect)\()/g, `,
  `)};
` };
    try {
      Zt(R);
    } catch (z) {
      c(p`Converted JSCAD construction: ${z instanceof yr ? z.detail : z instanceof Error ? z.message : String(z)}`, F.node);
    }
    return R;
  };
  return { program: Oe(H("union", ae)), outputs: ae.map((L) => ({ program: Oe(L), ...L.color ? { color: L.color } : {} })), warnings: pe, notices: ve, parameters: V, evaluatedSnapshot: !0 };
}
const zr = 60, gh = /* @__PURE__ */ new Set([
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
function bh(e) {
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
    return mr(i, a);
  }
  const o = s();
  if (typeof o == "string")
    throw new SyntaxError("Expected a CAD Script call");
  return o;
}
const mr = (e, t) => ({ name: e, args: t, text: `${e}(${t.map((n) => typeof n == "string" ? n : n.text).join(", ")})` });
function ys(e) {
  const t = e.args.map((n) => typeof n == "string" ? n : ys(n));
  if (e.name === "union" && t.length > zr)
    return ys(mr("union", Ba(t).map((n) => n.length === 1 ? n[0] : mr("union", n))));
  if (e.name === "subtract" && t.length > zr) {
    const [n, ...s] = t;
    return mr("subtract", [n, ...Ba(s).map((r) => r.length === 1 ? r[0] : ys(mr("union", r)))]);
  }
  return mr(e.name, t);
}
const Ba = (e) => Array.from({ length: Math.ceil(e.length / zr) }, (t, n) => e.slice(n * zr, (n + 1) * zr));
function yh(e) {
  const t = ys(bh(e)), n = /* @__PURE__ */ new Map(), s = (d) => {
    const w = (n.get(d.text) ?? 0) + 1;
    if (n.set(d.text, w), w === 1)
      for (const M of d.args)
        typeof M != "string" && s(M);
  };
  s(t);
  const r = /* @__PURE__ */ new Map(), o = [], i = ps.statements - 1, a = (d) => {
    const w = r.get(d.text);
    if (w)
      return w;
    const M = `${d.name}(${d.args.map((A) => typeof A == "string" ? A : a(A)).join(", ")})`;
    if (d === t || n.get(d.text) < 2 || !gh.has(d.name) || M.length < 24 || o.length >= i)
      return M;
    const $ = `part${r.size + 1}`;
    return r.set(d.text, $), o.push(`let ${$} = ${M};`), $;
  }, c = a(t);
  return [...o, `return ${c};`].join(`
`);
}
const Fo = 24, wh = 0.01, xh = 64, Ut = (e, t) => [e[0] - t[0], e[1] - t[1]], Hn = (e) => Math.hypot(e[0], e[1]), Cn = (e) => {
  const t = Hn(e);
  return [e[0] / t, e[1] / t];
};
function ii(e, t, n = Fo, s = wh, r = xh) {
  const o = Math.abs(t), i = Math.ceil(n * o / Math.PI), a = e > s && o > 1e-9 ? Math.ceil(o / (2 * Math.acos(Math.max(-1, 1 - s / e)))) : 2, c = Math.max(2, Math.min(r, Math.max(i, a)));
  return c % 2 === 1 && c < r ? c + 1 : c;
}
function bl(e, t, n, s) {
  const r = Hn(Ut(e, n)), o = Math.atan2(e[1] - n[1], e[0] - n[0]), i = ii(r, s), a = Ut(t, n), c = Math.sign(s);
  return { points: Array.from({ length: i }, (d, w) => w === i - 1 ? t : [n[0] + r * Math.cos(o + s * (w + 1) / i), n[1] + r * Math.sin(o + s * (w + 1) / i)]), tangent: Cn([-a[1] * c, a[0] * c]) };
}
function ai(e, t, n) {
  const s = Ut(t, e), r = Hn(s), o = Cn(s);
  if (Math.abs(n) < 1e-12)
    return { points: [t], tangent: o };
  const i = Math.abs(n), a = (r * r / 4 + i * i) / (2 * i), c = [-o[1], o[0]], d = Math.sign(n), w = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2], M = [w[0] + c[0] * d * (i - a), w[1] + c[1] * d * (i - a)];
  return bl(e, t, M, -d * 4 * Math.atan(2 * i / r));
}
const Mh = (e, t, n) => ai(e, t, -n * Hn(Ut(t, e)) / 2);
function kh(e, t, n) {
  const s = Hn(Ut(t, e)) / 2, r = Math.abs(n);
  if (!(s < 1e-9 || r < s - 1e-9))
    return ai(e, t, Math.sign(n) * (r - Math.sqrt(Math.max(0, r * r - s * s))));
}
function $h(e, t, n) {
  const s = Cn(n), r = Ut(t, e), o = [-s[1], s[0]], i = o[0] * r[0] + o[1] * r[1], a = s[0] * r[0] + s[1] * r[1];
  if (Math.abs(i) < 1e-9 * Math.max(1, Hn(r)) && a > 0)
    return { points: [t], tangent: s };
  const c = (r[0] * r[0] + r[1] * r[1]) / (2 * i), d = [e[0] + o[0] * c, e[1] + o[1] * c];
  return bl(e, t, d, 2 * Math.atan2(i, a));
}
function vh(e) {
  const n = Array.from({ length: 32 }, (r, o) => {
    let i = e;
    const a = (o + 1) / 32;
    for (; i.length > 1; )
      i = i.slice(1).map((c, d) => [i[d][0] + (c[0] - i[d][0]) * a, i[d][1] + (c[1] - i[d][1]) * a]);
    return i[0];
  });
  n[31] = e.at(-1);
  let s = e.length - 2;
  for (; s > 0 && Hn(Ut(e.at(-1), e[s])) < 1e-12; )
    s--;
  return { points: n, tangent: Cn(Ut(e.at(-1), e[s])) };
}
function Sh(e, t, n, s, r, o) {
  const i = r * Math.PI / 180, a = Math.cos(i), c = Math.sin(i);
  return Array.from({ length: o }, (d, w) => {
    const M = 2 * Math.PI * w / o, $ = n * Math.cos(M), A = s * Math.sin(M);
    return [e + $ * a - A * c, t + $ * c + A * a];
  });
}
function Eh(e, t, n, s, r, o, i) {
  const a = r * Math.PI / 180, c = Math.cos(a), d = Math.sin(a), w = (e[0] - t[0]) / 2, M = (e[1] - t[1]) / 2, $ = c * w + d * M, A = -d * w + c * M, h = Math.max(1, Math.sqrt($ * $ / (n * n) + A * A / (s * s)));
  n *= h, s *= h;
  const _ = Math.sqrt(Math.max(0, (n * n * s * s - n * n * A * A - s * s * $ * $) / (n * n * A * A + s * s * $ * $))) * (o === !i ? -1 : 1), N = _ * n * A / s, E = -_ * s * $ / n, P = [c * N - d * E + (e[0] + t[0]) / 2, d * N + c * E + (e[1] + t[1]) / 2], B = Math.atan2((A - E) / s, ($ - N) / n), C = Math.atan2((-A - E) / s, (-$ - N) / n);
  let D = C - B;
  i && D > 0 && (D -= 2 * Math.PI), !i && D < 0 && (D += 2 * Math.PI);
  const Z = (te) => [P[0] + n * Math.cos(te) * c - s * Math.sin(te) * d, P[1] + n * Math.cos(te) * d + s * Math.sin(te) * c], ee = ii(Math.max(n, s), D), H = Math.sign(D), W = -n * Math.sin(C) * H, X = s * Math.cos(C) * H;
  return { points: Array.from({ length: ee }, (te, ie) => ie === ee - 1 ? t : Z(B + D * (ie + 1) / ee)), tangent: Cn([W * c - X * d, W * d + X * c]) };
}
function Ah(e, t, n, s, r) {
  const o = r * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = n / 2, d = [];
  for (const [w, M] of [[s / 2, -Math.PI / 2], [-s / 2, Math.PI / 2]])
    for (let $ = 0; $ <= Fo; $++) {
      const A = M + Math.PI * $ / Fo, h = w + c * Math.cos(A), _ = c * Math.sin(A);
      d.push([e + h * i - _ * a, t + h * a + _ * i]);
    }
  return d;
}
const Ch = (e) => e.reduce((t, n, s) => {
  const r = e[(s + 1) % e.length];
  return t + n[0] * r[1] - r[0] * n[1];
}, 0) / 2;
function Oh(e, t) {
  const n = Math.sign(Ch(e)), s = e.length, r = e.map((o, i) => {
    const a = Cn(Ut(o, e[(i + s - 1) % s])), c = Cn(Ut(e[(i + 1) % s], o)), d = [-a[1] * n, a[0] * n], w = [-c[1] * n, c[0] * n], M = 1 + d[0] * w[0] + d[1] * w[1];
    return M < 1e-6 ? [NaN, NaN] : [o[0] + t * (d[0] + w[0]) / M, o[1] + t * (d[1] + w[1]) / M];
  });
  for (let o = 0; o < s; o++) {
    const i = Ut(e[(o + 1) % s], e[o]), a = Ut(r[(o + 1) % s], r[o]);
    if (!(i[0] * a[0] + i[1] * a[1] > 1e-9))
      return;
  }
  return r;
}
function Ih(e, t) {
  const n = t / 2, s = [], r = [];
  for (let o = 0; o < e.length; o++) {
    const i = o ? Cn(Ut(e[o], e[o - 1])) : void 0, a = o + 1 < e.length ? Cn(Ut(e[o + 1], e[o])) : void 0, c = i ?? a, d = a ?? i, w = 1 + c[0] * d[0] + c[1] * d[1];
    if (w < 2 / 64)
      return;
    const M = [-(c[1] + d[1]) * n / w, (c[0] + d[0]) * n / w];
    s.push([e[o][0] + M[0], e[o][1] + M[1]]), r.unshift([e[o][0] - M[0], e[o][1] - M[1]]);
  }
  return [...s, ...r];
}
const Ur = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], yl = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], za = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Bo = (e) => Math.hypot(e[0], e[1], e[2]), wl = (e) => {
  const t = Bo(e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
}, jh = (e, t) => e.map((n) => Ur(n, t) + n[3]), Nh = (e, t) => e.map((n) => Ur(n, t)), dn = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
};
function Dh(e, t) {
  const n = [0, 1, 2].map((d) => t.map((w) => w[d])), s = Bo(n[0]), r = 1e-9 * Math.max(1, s * s);
  if (n.some((d) => Math.abs(Bo(d) - s) > r) || Math.abs(Ur(n[0], n[1])) + Math.abs(Ur(n[0], n[2])) + Math.abs(Ur(n[1], n[2])) > r)
    return;
  const o = e.patch, i = (d) => jh(t, d), a = (d) => wl(Nh(t, d)), c = o.kind === "segment" ? { kind: o.kind, a: i(o.a), b: i(o.b) } : o.kind === "circle" ? { kind: o.kind, center: i(o.center), axis: a(o.axis), radius: o.radius * s } : o.kind === "disc" ? { kind: o.kind, origin: i(o.origin), normal: a(o.normal), radius: o.radius * s } : o.kind === "plane" ? { kind: o.kind, origin: i(o.origin), normal: a(o.normal) } : o.kind === "prism" ? { ...o, origin: i(o.origin), x: a(o.x), y: a(o.y), axis: a(o.axis), from: o.from * s, to: o.to * s, outlines: o.outlines.map((d) => d.map((w) => w.map((M) => M * s))) } : { ...o, origin: i(o.origin), axis: a(o.axis), radius: o.radius * s, from: o.from * s, to: o.to * s };
  return { ...e, patch: c };
}
function Th(e, t, n) {
  const s = [], r = (a, c, d) => [[e, t][a][0], [e, t][c][1], [e, t][d][2]], o = (a, c, d) => s.push({ owners: [], slot: a, patch: { kind: "segment", a: c, b: d } });
  for (const [a, c] of [[0, 0], [1, 0], [1, 1], [0, 1]])
    o("corner", r(a, c, 0), r(a, c, 1));
  for (const [a, c] of [[1, "top-perimeter"], [0, "bottom-perimeter"]])
    o(c, r(0, 0, a), r(1, 0, a)), o(c, r(1, 0, a), r(1, 1, a)), o(c, r(1, 1, a), r(0, 1, a)), o(c, r(0, 1, a), r(0, 0, a));
  const i = [["left", 0, -1], ["right", 0, 1], ["front", 1, -1], ["back", 1, 1], ["bottom", 2, -1], ["top", 2, 1]].map(([a, c, d]) => {
    const w = [0, 0, 0];
    return w[c] = d, { owners: [], slot: `side:${a}`, patch: { kind: "plane", origin: [...d > 0 ? t : e], normal: w } };
  });
  return { origin: n, labels: [...s, ...i] };
}
function _h({ diameter: e, counterbore: t, countersink: n, tip: s }, r, o, i) {
  const a = (d, w, M) => `move([0, 0, ${dn((w + M) / 2)}], cylinder(${dn(d)}, ${dn(w - M)}))`, c = [a(e / 2, o, -r - i)];
  if (t && c.push(a(t.diameter / 2, o, -t.depth)), n) {
    const { diameter: w, slope: M } = n, $ = (w - e) / 2 / M + 0.01;
    c.push(`move([0, 0, ${dn(0.01 - $ / 2)}], frustum(${dn(e / 2)}, ${dn(w / 2 + 0.01 * M)}, ${dn($)}))`);
  }
  return s !== void 0 && c.push(`move([0, 0, ${dn(-r - s / 2)}], frustum(0, ${dn(e / 2)}, ${dn(s)}))`), c;
}
function Ph(e, t, n, s, r, o) {
  const i = e.diameter / 2, a = ($) => yl(n, s, $), c = ($, A) => ({ owners: t, slot: $, patch: A }), d = ($, A, h) => c($, { kind: "circle", center: a(A), axis: s, radius: h }), w = e.countersink?.diameter ?? e.counterbore?.diameter ?? e.diameter, M = [
    // The far part of a through bore has another name in kernelCAD.
    c("wall", { kind: "cylinder", origin: n, axis: s, radius: i, from: 0, to: o ? 0.75 * r : r }),
    d("entry-rim", 0, w / 2)
  ];
  if (o ? M.push(d("exit-rim", r, i)) : e.tip !== void 0 ? M.push(c("floor", { kind: "cone", origin: n, axis: s, radius: i, from: r - 0.05, to: r + e.tip })) : M.push(c("floor", { kind: "disc", origin: a(r), normal: s, radius: i }), d("floor-rim", r, i)), e.counterbore) {
    const { diameter: $, depth: A } = e.counterbore;
    M.push(c("counterbore-wall", { kind: "cylinder", origin: n, axis: s, radius: $ / 2, from: 0, to: A }), c("counterbore-floor", { kind: "disc", origin: a(A), normal: s, radius: $ / 2 }));
  }
  return e.countersink && M.push(c("countersink-cone", { kind: "cone", origin: n, axis: s, radius: e.countersink.diameter / 2, from: 0, to: r })), M;
}
function Rh(e, t, n, s, r, o, i, a) {
  const c = Math.max(0, ...t.flat().map((d) => Math.hypot(d[0], d[1])));
  return [{ owners: e, slot: "wall", patch: { kind: "prism", origin: n, x: s, y: r, axis: o, from: 1e-3, to: i - 1e-3, outlines: t } }, ...a ? [] : [{ owners: e, slot: "floor", patch: { kind: "disc", origin: yl(n, o, i), normal: o, radius: c } }]];
}
function Lh(e) {
  const t = [0, 1, 2].find((s) => Math.abs(e[s]) > 0.999);
  if (t !== void 0)
    return t === 2 ? { u: [1, 0, 0], v: [0, 1, 0] } : t === 0 ? { u: [0, 1, 0], v: [0, 0, 1] } : { u: [1, 0, 0], v: [0, 0, 1] };
  const n = wl(za(Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e));
  return { u: n, v: za(e, n) };
}
class It {
  constructor(t, n, s = !1) {
    Be(this, "target");
    Be(this, "ast");
    Be(this, "lenient");
    this.target = t, this.ast = n, this.lenient = s;
  }
}
const Ua = ["face", "edge", "vertex", "connector", "part", "solid"];
function Fh(e, t) {
  return t.length ? new It(e, { op: "entityFilter", query: t.length === 1 ? t[0].ast : { op: "intersection", queries: t.map((n) => n.ast) }, kind: e }) : new It(e, { op: "everything", kind: e });
}
function Bh(e) {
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
const Dn = /\bkcadFeature_(\d+)\b/, to = (e) => `kcadFeature_${e}`;
function zo(e, t, n, s = /* @__PURE__ */ new Set()) {
  if (e.includes(t))
    return !0;
  for (const r of e.matchAll(/\bkcadFeature_(\d+)\b/g)) {
    const o = Number(r[1]);
    if (!s.has(o) && (s.add(o), n[o] && zo(n[o].source, t, n, s)))
      return !0;
  }
  return !1;
}
const zh = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], Uh = (e, t) => e.map((n) => [0, 1, 2, 3].map((s) => n[0] * t[0][s] + n[1] * t[1][s] + n[2] * t[2][s] + (s === 3 ? n[3] : 0))), xl = (e) => {
  const t = Math.hypot(...e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
};
function Vh(e) {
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
const Cr = (e) => JSON.parse(e);
function Jh(e, t) {
  const [n, s, r] = xl(e), o = t * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = 1 - i;
  return [[c * n * n + i, c * n * s - a * r, c * n * r + a * s, 0], [c * n * s + a * r, c * s * s + i, c * s * r - a * n, 0], [c * n * r - a * s, c * s * r + a * n, c * r * r + i, 0]];
}
function Kh(e, t) {
  switch (e) {
    case "move": {
      const n = Cr(t[0]);
      return [[1, 0, 0, n[0]], [0, 1, 0, n[1]], [0, 0, 1, n[2]]];
    }
    case "axisRotate":
      return Jh(Cr(t[0]), Number(t[1]));
    case "scale": {
      const [n, s, r] = Cr(t[0]);
      return [[n, 0, 0, 0], [0, s, 0, 0], [0, 0, r, 0]];
    }
    case "mirror": {
      const [n, s, r] = xl(Cr(t[0]));
      return [[1 - 2 * n * n, -2 * n * s, -2 * n * r, 0], [-2 * n * s, 1 - 2 * s * s, -2 * s * r, 0], [-2 * n * r, -2 * s * r, 1 - 2 * r * r, 0]];
    }
    case "affine": {
      const n = Cr(t[0]);
      return [n.slice(0, 4), n.slice(4, 8), n.slice(8, 12)];
    }
    default:
      return;
  }
}
function qh(e, t, n, s) {
  const r = [], o = /* @__PURE__ */ new Map();
  for (const c of t) {
    const d = o.get(c.origin);
    d ? d.push(...c.labels) : o.set(c.origin, [...c.labels]);
  }
  const i = (c, d, w) => {
    for (const M of c) {
      const $ = Dh(M, w);
      $ && r.push({ ...$, origin: d });
    }
  }, a = (c, d, w) => {
    const M = c.trim();
    if (w > 400 || r.length > 2e4)
      return;
    i(o.get(M) ?? [], M, d);
    const $ = /^kcadFeature_(\d+)$/.exec(M);
    if ($) {
      const _ = Number($[1]);
      i(s[_] ?? [], M, d), n[_] && a(n[_].source, d, w + 1);
      return;
    }
    const A = Vh(M);
    if (!A)
      return;
    const h = Kh(A.name, A.args);
    if (h)
      a(A.args.at(-1), Uh(d, h), w + 1);
    else if (["union", "subtract", "intersect"].includes(A.name))
      for (const _ of A.args)
        a(_, d, w + 1);
  };
  return a(e, zh, 0), r;
}
const Rn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function Ml(e, t, n, s) {
  let r = t;
  for (; r < n - 1 && e[r + 1] <= s; )
    r++;
  const o = [1], i = [], a = [];
  for (let c = 1; c <= t; c++) {
    i[c] = s - e[r + 1 - c], a[c] = e[r + c] - s;
    let d = 0;
    for (let w = 0; w < c; w++) {
      const M = a[w + 1] + i[c - w], $ = M ? o[w] / M : 0;
      o[w] = d + a[w + 1] * $, d = i[c - w] * $;
    }
    o[c] = d;
  }
  return { first: r - t, values: o };
}
function Yh(e, t) {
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
function no(e, t, n, s, r) {
  const o = e.length + (r ? 2 : 0), i = (w) => {
    const { first: M, values: $ } = Ml(n, s, o, w), A = Array(o).fill(0);
    return $.forEach((h, _) => {
      A[M + _] = h;
    }), A;
  }, a = t.map(i), c = e.map((w) => [...w]);
  if (r) {
    const w = (A, h) => {
      const _ = Array(o).fill(0);
      return _[A] = -1, _[h] = 1, _;
    }, M = n[s + 1] / s, $ = (1 - n[n.length - s - 2]) / s;
    a.splice(1, 0, w(0, 1)), c.splice(1, 0, r[0].map((A) => A * M)), a.splice(a.length - 1, 0, w(o - 2, o - 1)), c.splice(c.length - 1, 0, r[1].map((A) => A * $));
  }
  const d = Yh(a, c);
  return d && { degree: s, knots: n, points: d };
}
function Gh(e, t, n) {
  const s = e.length, r = e.slice(1).map((d, w) => Rn(d, e[w])), o = r.reduce((d, w) => d + w, 0);
  if (s < 2 || r.some((d) => !(d > 1e-9)))
    return;
  const i = [0];
  for (const d of r)
    i.push(i[i.length - 1] + d / o);
  i[s - 1] = 1;
  const a = (d, w) => [...Array(d + 1).fill(0), ...w, ...Array(d + 1).fill(1)];
  if (t || n) {
    const d = Math.min(3, Math.max(1, s - 1)), w = (h, _, N) => {
      const E = h ?? [N[0] - _[0], N[1] - _[1]], P = Math.hypot(E[0], E[1]);
      return P > 1e-12 ? E.map((B) => B / P * Rn(_, N)) : void 0;
    }, M = w(t, e[0], e[1]), $ = w(n, e[s - 2], e[s - 1]);
    if (!M || !$)
      return;
    const A = Array.from({ length: s - d + 1 }, (h, _) => i.slice(_, _ + d).reduce((N, E) => N + E, 0) / d);
    return no(e, i, a(d, A), d, [M, $]);
  }
  if (s === 2)
    return { degree: 1, knots: [0, 0, 1, 1], points: e };
  if (s === 3) {
    const d = i[1], w = (A) => {
      const h = [0, 1].map((N) => e[0][N] * (2 * A - d - 1) / d + e[1][N] * (2 * A - 1) / (d * (d - 1)) + e[2][N] * (2 * A - d) / (1 - d)), _ = Math.hypot(h[0], h[1]);
      return _ > 1e-12 ? h.map((N) => N / _ * o) : void 0;
    }, M = w(0), $ = w(1);
    return M && $ && no(e, i, a(3, [d]), 3, [M, $]);
  }
  const c = Array.from({ length: s - 4 }, (d, w) => {
    const M = (s - 1) * (w + 1) / (s - 3), $ = Math.floor(M);
    return i[$] + (M - $) * ((i[$ + 1] ?? 1) - i[$]);
  });
  return no(e, i, a(3, c), 3);
}
function Wh(e, t = 3, n, s) {
  const r = e.length;
  if (!Number.isInteger(t) || t < 1 || t > 25 || r < t + 1 || n && (n.length !== r || n.some((i) => !(i > 0))))
    return;
  const o = s ?? [...Array(t + 1).fill(0), ...Array.from({ length: r - t - 1 }, (i, a) => (a + 1) / (r - t)), ...Array(t + 1).fill(1)];
  if (!(o.length !== r + t + 1 || o.some((i, a) => !Number.isFinite(i) || a > 0 && i < o[a - 1]) || !(o[r] > o[t])))
    return { degree: t, knots: o, points: e, ...n ? { weights: n } : {} };
}
const Xh = (e, t, n, s) => ({ degree: 3, knots: [0, 0, 0, 0, 1, 1, 1, 1], points: [e, t, n, s] });
function is({ degree: e, knots: t, points: n, weights: s }, r) {
  const { first: o, values: i } = Ml(t, e, n.length, r), a = n[0].map(() => 0);
  let c = 0;
  return i.forEach((d, w) => {
    const M = d * (s?.[o + w] ?? 1);
    c += M, n[o + w].forEach(($, A) => {
      a[A] += M * $;
    });
  }), a.map((d) => d / c);
}
function Hh(e, t = 64) {
  const { degree: n, knots: s, points: r } = e, o = s[n], i = s[r.length], a = is(e, i), c = is(e, o), d = r.reduce((_, N) => Math.max(_, Math.abs((N[0] - c[0]) * (a[1] - c[1]) - (N[1] - c[1]) * (a[0] - c[0])) / (Rn(c, a) || 1)), 0), w = r.reduce((_, N) => Math.max(_, Rn(N, c)), 0);
  if (n === 1 && r.length === 2 || Rn(c, a) > 1e-9 * w && d < 1e-9 * w)
    return [a];
  const M = [...new Set(s.slice(n, r.length + 1))], $ = Math.max(3, Math.ceil(t / (M.length - 1))), A = [];
  for (let _ = 1; _ < M.length; _++)
    for (let N = 1; N <= $; N++)
      A.push(N === $ ? is(e, M[_]) : is(e, M[_ - 1] + (M[_] - M[_ - 1]) * N / $));
  const h = [c, ...A];
  return A.map((_, N) => {
    if (N === A.length - 1)
      return _;
    const E = h[N], P = A[N + 1], B = Rn(E, _), C = Rn(_, P), D = Rn(E, P);
    if (!(B > 0 && C > 0 && D > 0))
      return _;
    const Z = -(P[1] - E[1]) / D, ee = (P[0] - E[0]) / D, H = (_[0] - E[0]) * Z + (_[1] - E[1]) * ee, W = H * (B * B - B * C + C * C) / (6 * B * C);
    return [_[0] + W * Z, _[1] + W * ee];
  });
}
const Vr = 1e-7, Va = 0.1, Ot = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], zt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Nt = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Et = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], kl = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Is = (e) => Math.sqrt(Et(e, e)), ln = (e, t) => Is(Ot(e, t)), ci = (e) => Nt(e, 1 / Is(e));
function Zh(e, t, n, s) {
  const r = Ot(e, t), o = Math.cos(s), i = Math.sin(s);
  return zt(t, zt(zt(Nt(r, o), Nt(kl(n, r), i)), Nt(n, Et(n, r) * (1 - o))));
}
function js(e) {
  let t = 0, n = [0, 0, 0], s = [0, 0, 0];
  for (let r = 0; r < e.length; r++) {
    const o = e[r], i = e[(r + 1) % e.length], a = ln(o, i);
    t += a, n = zt(n, Nt(zt(o, i), a / 2)), s = zt(s, [(o[1] - i[1]) * (o[2] + i[2]), (o[2] - i[2]) * (o[0] + i[0]), (o[0] - i[0]) * (o[1] + i[1])]);
  }
  return { pos: Nt(n, 1 / t), axis: ci(s) };
}
function Ja(e, t, n) {
  let s = zt(e, Ot(n.pos, t.pos)), r = t.axis, o = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, Et(r, o))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4)
    return s;
  const a = Ot(n.pos, t.pos);
  Et(a, r) < -1e-7 && (r = Nt(r, -1)), Et(a, o) < 1e-7 && (o = Nt(o, -1));
  const c = kl(r, o), d = zt(Nt(o, Et(a, r)), Nt(r, -Et(a, o))), w = Et(d, r), M = Et(d, o), $ = w * M > 0 && Math.abs(w) > 1e-4 && Math.abs(M) > 1e-4 ? -1 : 1, A = Math.acos(Math.max(-1, Math.min(1, Et(r, o) / (Is(r) * Is(o)))));
  return s = Zh(s, n.pos, ci(c), A * $), s;
}
function Qh(e, t, n, s) {
  const r = Ot(t, e), o = Ot(s, n), i = Ot(e, n), a = Et(r, r), c = Et(r, o), d = Et(o, o), w = Et(r, i), M = Et(o, i), $ = a * d - c * c;
  if (!($ <= 1e-24 * a * d))
    return { s: (c * M - d * w) / $, t: (a * M - c * w) / $ };
}
function Ka(e, t, n) {
  const s = Ot(n, t);
  return Et(Ot(e, t), s) / Et(s, s);
}
function em(e, t, n) {
  const s = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: M } of e)
    for (let $ = 0; $ < 3; $++)
      s[$] = Math.min(s[$], M[$]), r[$] = Math.max(r[$], M[$]);
  const o = Math.hypot(r[0] - s[0], r[1] - s[1], r[2] - s[2]), i = zt(t, Nt(ci(Ot(n, t)), o)), a = [], c = (M) => M > 0 && M < 1;
  for (const M of e)
    for (const $ of [t, i])
      a.push({ vertex: M, p: M.p, d: ln($, M.p) });
  for (let M = 0; M < e.length; M++) {
    const $ = e[M].p, A = e[(M + 1) % e.length].p;
    for (const h of [t, i]) {
      const _ = Ka(h, $, A);
      if (c(_)) {
        const N = zt($, Nt(Ot(A, $), _));
        a.push({ edge: M, t: _, p: N, d: ln(h, N) });
      }
    }
  }
  for (const M of e) {
    const $ = Ka(M.p, t, i);
    c($) && a.push({ vertex: M, p: M.p, d: ln(M.p, zt(t, Nt(Ot(i, t), $))) });
  }
  for (let M = 0; M < e.length; M++) {
    const $ = e[M].p, A = e[(M + 1) % e.length].p, h = Qh(t, i, $, A);
    if (!h || !c(h.s) || !c(h.t))
      continue;
    const _ = zt($, Nt(Ot(A, $), h.t));
    a.push({ edge: M, t: h.t, p: _, d: ln(_, zt(t, Nt(Ot(i, t), h.s))) });
  }
  if (!a.length)
    return;
  const d = Math.min(...a.map((M) => M.d));
  let w;
  for (const M of a)
    M.d <= d + Vr && (!w || ln(n, M.p) < ln(n, w.p)) && (w = M);
  return w;
}
function qa(e, t, n, s, r) {
  const o = em(e, t, n);
  if (!o)
    return;
  if (o.vertex)
    return o.vertex;
  const i = o.edge, a = e[i], c = e[(i + 1) % e.length], d = o.t;
  let w;
  if (d < Va ? w = a : 1 - d < Va && (w = c), w && !s(w))
    return w;
  const M = ln(a.p, c.p);
  if (d * M < Vr || (1 - d) * M < Vr)
    return w;
  const $ = { id: r(), p: o.p };
  return e.splice(i + 1, 0, $), $;
}
function Ya(e, t = "authored") {
  const n = e.length;
  if (n < 2)
    return e.map((N) => [...N]);
  if (e.every((N) => N.length === e[0].length))
    return t === "closest" ? $l(e) : e.map((N) => [...N]);
  let s = 0;
  const r = () => s++, o = e.map((N) => N.map((E) => ({ id: r(), p: E }))), i = e.map(js), a = e.reduce((N, E) => N + E.length, 0), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
  for (let N = n - 1; N > 0; N--) {
    const E = [...o[N]];
    if (E.length > a)
      return;
    for (const P of E) {
      const B = Ja(P.p, i[N], i[N - 1]);
      if (ln(B, i[N - 1].pos) <= Vr)
        continue;
      const C = qa(o[N - 1], i[N - 1].pos, B, (D) => d.has(D.id), r);
      if (!C)
        return;
      c.set(P.id, C.id), d.add(C.id);
    }
  }
  const w = /* @__PURE__ */ new Map();
  for (const [N, E] of c)
    w.has(E) || w.set(E, N);
  const M = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map();
  for (const N of o[0]) {
    const E = [N.id];
    $.set(N.id, N.id);
    let P = N.id;
    for (; E.length < n && w.has(P) && (P = w.get(P), P !== N.id); )
      E.push(P), $.set(P, N.id);
    M.set(N.id, E);
  }
  const A = o[0].length;
  for (let N = 0; N < n - 1; N++) {
    const E = [...o[N]];
    if (E.length > a || E.length > A)
      return;
    for (const P of E) {
      const B = $.get(P.id);
      if (B === void 0)
        return;
      const C = M.get(B), D = new Set(o[N + 1].map((H) => H.id));
      if (C.some((H) => D.has(H)))
        continue;
      const Z = Ja(P.p, i[N], i[N + 1]);
      if (ln(Z, i[N + 1].pos) <= Vr)
        continue;
      const ee = qa(o[N + 1], i[N + 1].pos, Z, (H) => $.has(H.id), r);
      if (!ee)
        return;
      C.push(ee.id), $.set(ee.id, B);
    }
  }
  const h = o[0], _ = [h.map((N) => N.p)];
  for (let N = 1; N < n; N++) {
    const E = o[N];
    if (E.length !== h.length)
      return;
    const P = M.get(h[0].id)?.[N], B = M.get(h[1].id)?.[N], C = E.findIndex((H) => H.id === P), D = E.findIndex((H) => H.id === B);
    if (C < 0 || D < 0)
      return;
    const Z = E.length, ee = (C + 1) % Z === D ? 1 : (D + 1) % Z === C ? -1 : 0;
    if (!ee)
      return;
    _.push(Array.from({ length: Z }, (H, W) => E[((C + ee * W) % Z + Z) % Z].p));
  }
  return _;
}
function $l(e) {
  const t = js(e[0]), n = [[...e[0]]];
  let s = t.pos;
  for (let r = 1; r < e.length; r++) {
    const o = e[r], i = o.length, a = n[r - 1];
    let c = js(o).pos;
    const d = Ot(c, s);
    c = Ot(c, Nt(t.axis, Et(d, t.axis)));
    const w = Ot(s, c);
    let M = 1 / 0, $ = 0, A = !0;
    const h = (_) => {
      let N = 0;
      for (let E = 0; E < i; E++)
        N += ln(a[E], zt(o[_(E)], w));
      return N;
    };
    for (let _ = 0; _ < i; _++) {
      const N = h((P) => (_ + P) % i);
      N < M && (M = N, $ = _, A = !0);
      const E = h((P) => ((_ - P) % i + i) % i);
      E < M && (M = E, $ = _, A = !1);
    }
    n.push(Array.from({ length: i }, (_, N) => o[A ? ($ + N) % i : (($ - N) % i + i) % i])), s = c;
  }
  return n;
}
const Ga = (e) => js(e).pos, li = [1, 0, 0, 0, 1, 0, 0, 0, 1], vl = () => ({ R: li, t: [0, 0, 0] }), Lr = (e) => ({ R: li, t: [e[0], e[1], e[2]] }), Fn = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, tm = (e, t) => [
  e[0] * t[0] + e[1] * t[3] + e[2] * t[6],
  e[0] * t[1] + e[1] * t[4] + e[2] * t[7],
  e[0] * t[2] + e[1] * t[5] + e[2] * t[8],
  e[3] * t[0] + e[4] * t[3] + e[5] * t[6],
  e[3] * t[1] + e[4] * t[4] + e[5] * t[7],
  e[3] * t[2] + e[4] * t[5] + e[5] * t[8],
  e[6] * t[0] + e[7] * t[3] + e[8] * t[6],
  e[6] * t[1] + e[7] * t[4] + e[8] * t[7],
  e[6] * t[2] + e[7] * t[5] + e[8] * t[8]
], ui = (e, t) => [
  e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  e[3] * t[0] + e[4] * t[1] + e[5] * t[2],
  e[6] * t[0] + e[7] * t[1] + e[8] * t[2]
], br = (e, t) => {
  const n = ui(e.R, t.t);
  return { R: tm(e.R, t.R), t: [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]] };
}, as = (e, t) => {
  const n = ui(e.R, t);
  return [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]];
}, ro = (e, t) => Fn(ui(e.R, t));
function ws(e, t) {
  if (Math.abs(t) < 1e-12)
    return vl();
  const [n, s, r] = Fn(e), o = t * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = 1 - i;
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
function Wa(e, t, n) {
  return br(br(ws([1, 0, 0], e), ws([0, 1, 0], t)), ws([0, 0, 1], n));
}
function nm(e) {
  let t = 0;
  for (let w = 0; w < 9; w++)
    t = Math.max(t, Math.abs(e[w] - li[w]));
  if (t < 1e-11)
    return;
  const n = Math.max(-1, Math.min(1, (e[0] + e[4] + e[8] - 1) / 2)), s = Math.acos(n), r = s * 180 / Math.PI, o = Math.sin(s);
  if (Math.abs(o) > 1e-8)
    return { axis: Fn([(e[7] - e[5]) / (2 * o), (e[2] - e[6]) / (2 * o), (e[3] - e[1]) / (2 * o)]), deg: r };
  const i = Math.max(0, (e[0] + 1) / 2), a = Math.max(0, (e[4] + 1) / 2), c = Math.max(0, (e[8] + 1) / 2);
  if (i >= a && i >= c) {
    const w = Math.sqrt(i);
    return { axis: Fn([w, (e[1] + e[3]) / (4 * w), (e[2] + e[6]) / (4 * w)]), deg: 180 };
  }
  if (a >= c) {
    const w = Math.sqrt(a);
    return { axis: Fn([(e[1] + e[3]) / (4 * w), w, (e[5] + e[7]) / (4 * w)]), deg: 180 };
  }
  const d = Math.sqrt(c);
  return { axis: Fn([(e[2] + e[6]) / (4 * d), (e[5] + e[7]) / (4 * d), d]), deg: 180 };
}
function rm(e, t, n, s) {
  const r = s ? -1 : 1;
  switch (e) {
    case "fastened":
    case "planar":
      return vl();
    case "revolute":
    case "cylindrical":
    case "pin_slot":
      return ws(n, r * (typeof t == "number" ? t : 0));
    case "prismatic": {
      const o = Fn(n), i = r * (typeof t == "number" ? t : 0);
      return Lr([o[0] * i, o[1] * i, o[2] * i]);
    }
    case "ball": {
      const o = Array.isArray(t) ? t : [0, 0, 0];
      return s ? Wa(-o[0], -o[1], -o[2]) : Wa(o[0], o[1], o[2]);
    }
  }
}
function sm(e, t) {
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
function om(e, t, n, s) {
  const r = new Map(e.map((P) => [P.name, P])), o = /* @__PURE__ */ new Map();
  for (const P of e)
    o.set(P.name, []);
  for (const P of t)
    o.get(P.partA)?.push({ mate: P, neighbor: P.partB, partIsA: !0 }), o.get(P.partB)?.push({ mate: P, neighbor: P.partA, partIsA: !1 });
  const i = [], a = [], c = [], d = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set();
  for (const P of e) {
    if (d.has(P.name))
      continue;
    i.push(P), d.add(P.name);
    const B = [P.name];
    for (let C = 0; C < B.length; C++) {
      const D = B[C], Z = r.get(D);
      for (const ee of o.get(D) ?? []) {
        if (w.has(ee.mate))
          continue;
        w.add(ee.mate);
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
  const M = (P) => {
    const B = /* @__PURE__ */ new Map();
    for (const C of i)
      B.set(C.name, Lr(C.at));
    for (const C of a) {
      const D = B.get(C.parent), Z = P.has(C.mate) ? P.get(C.mate) : C.mate.pose, ee = rm(C.mate.kind, Z, C.parentConn.axis, !C.partIsA), H = br(br(br(D, Lr(C.parentConn.origin)), ee), Lr([-C.childConn.origin[0], -C.childConn.origin[1], -C.childConn.origin[2]]));
      B.set(C.child, H);
    }
    return B;
  }, $ = (P) => {
    const B = [];
    let C = 0, D;
    for (const Z of c) {
      const ee = as(P.get(Z.parent), Z.parentConn.origin), H = as(P.get(Z.child), Z.childConn.origin);
      let W = H[0] - ee[0], X = H[1] - ee[1], te = H[2] - ee[2];
      if (Z.mate.kind === "prismatic" || Z.mate.kind === "pin_slot") {
        const le = ro(P.get(Z.parent), Z.parentConn.axis), ce = W * le[0] + X * le[1] + te * le[2];
        let ue = 0;
        Z.mate.limitsMm && (ce < Z.mate.limitsMm[0] ? ue = ce - Z.mate.limitsMm[0] : ce > Z.mate.limitsMm[1] && (ue = ce - Z.mate.limitsMm[1]));
        const l = ce - ue;
        W -= l * le[0], X -= l * le[1], te -= l * le[2];
      }
      const ie = Math.hypot(W, X, te);
      ie > C && (C = ie, D = Z), B.push(W, X, te);
    }
    return { vec: B, maxGap: C, worst: D };
  }, A = /* @__PURE__ */ new Map();
  let h = M(A);
  if (c.length) {
    let P = $(h);
    if (P.maxGap > 1e-4) {
      const B = a.filter((ee) => ee.mate.pose === void 0 && (ee.mate.kind === "revolute" || ee.mate.kind === "cylindrical" || ee.mate.kind === "pin_slot" || ee.mate.kind === "prismatic")), C = (ee, H) => ee.mate.kind === "prismatic" && ee.mate.limitsMm ? Math.max(ee.mate.limitsMm[0], Math.min(ee.mate.limitsMm[1], H)) : ee.mate.kind !== "prismatic" && ee.mate.limitsDeg ? Math.max(ee.mate.limitsDeg[0], Math.min(ee.mate.limitsDeg[1], H)) : H, D = (ee) => {
        if (!B.length)
          return;
        const H = B.length, W = B.map((ce) => C(ce, ee)), X = (ce) => {
          const ue = /* @__PURE__ */ new Map();
          for (let l = 0; l < H; l++)
            ue.set(B[l].mate, ce[l]);
          return $(M(ue));
        };
        let te = X(W), ie = te.vec.reduce((ce, ue) => ce + ue * ue, 0), le = 0.01;
        for (let ce = 0; ce < 80 && te.maxGap > 1e-6; ce++) {
          const ue = te.vec.length, l = 1e-4, m = Array.from({ length: ue }, () => new Array(H).fill(0));
          for (let F = 0; F < H; F++) {
            const G = W.slice();
            G[F] += l;
            const V = X(G).vec;
            for (let re = 0; re < ue; re++)
              m[re][F] = (V[re] - te.vec[re]) / l;
          }
          const f = Array.from({ length: H }, (F, G) => Array.from({ length: H }, (V, re) => {
            let K = 0;
            for (let ae = 0; ae < ue; ae++)
              K += m[ae][G] * m[ae][re];
            return G === re ? K + le : K;
          })), u = Array.from({ length: H }, (F, G) => {
            let V = 0;
            for (let re = 0; re < ue; re++)
              V -= m[re][G] * te.vec[re];
            return V;
          }), y = sm(f, u);
          if (!y) {
            le *= 10;
            continue;
          }
          const x = W.map((F, G) => C(B[G], F + Math.max(-30, Math.min(30, y[G])))), T = X(x), q = T.vec.reduce((F, G) => F + G * G, 0);
          if (q < ie) {
            for (let F = 0; F < H; F++)
              W[F] = x[F];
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
      Z && Z.maxGap <= 1e-3 && (B.forEach((ee, H) => A.set(ee.mate, Z.vals[H])), h = M(A), P = $(h)), P.maxGap > 1e-3 && s(P.worst.mate.name);
    }
  }
  for (const P of e) {
    if (!P.connectParent || o.get(P.name)?.length)
      continue;
    const B = r.get(P.connectParent), C = B ? h.get(B.name) : void 0;
    if (B && C) {
      const D = [P.at[0] - B.at[0], P.at[1] - B.at[1], P.at[2] - B.at[2]];
      h.set(P.name, br(C, Lr(D)));
    }
  }
  const _ = [], N = /* @__PURE__ */ new Set(), E = (P, B, C) => `${P < B ? `${P}|${B}` : `${B}|${P}`}|${C}`;
  for (const P of t) {
    const B = r.get(P.partA), C = B?.connectors.get(P.connA), D = h.get(P.partA);
    if (!B || !C || !D)
      continue;
    const Z = P.kind === "revolute" || P.kind === "cylindrical" || P.kind === "pin_slot" ? "hinge" : P.kind === "prismatic" ? "slider" : P.kind === "ball" ? "pivot" : "fixed", ee = Z === "hinge" && P.limitsDeg ? [P.limitsDeg[0] * Math.PI / 180, P.limitsDeg[1] * Math.PI / 180] : Z === "slider" && P.limitsMm ? [P.limitsMm[0], P.limitsMm[1]] : void 0;
    _.push({ name: P.name, kind: Z, partA: P.partA, partB: P.partB, anchor: as(D, C.origin), axis: ro(D, C.axis), ...ee ? { limits: ee } : {} }), N.add(E(P.partA, P.partB, P.name));
  }
  for (const P of n) {
    const B = E(P.partA, P.partB, P.name);
    if (N.has(B))
      continue;
    const C = h.get(P.partA), D = r.get(P.partA), Z = C && D ? as(C, [P.anchor[0] - D.at[0], P.anchor[1] - D.at[1], P.anchor[2] - D.at[2]]) : P.anchor, ee = C ? ro(C, P.axis) : Fn(P.axis);
    _.push({ name: P.name, kind: "fixed", partA: P.partA, partB: P.partB, anchor: Z, axis: ee }), N.add(B);
  }
  return { transforms: h, joints: _ };
}
class so {
  constructor(t) {
    Be(this, "regex");
    this.regex = t;
  }
}
class oo {
  constructor() {
    Be(this, "map", /* @__PURE__ */ new Map());
  }
}
class Mn {
  constructor(t, n, s, r) {
    Be(this, "source");
    Be(this, "color");
    Be(this, "op");
    Be(this, "frame");
    this.source = t, this.color = n, this.op = s, this.frame = r;
  }
}
class ft {
  constructor(t, n, s, r = [], o) {
    Be(this, "contours");
    Be(this, "circle");
    Be(this, "expression");
    Be(this, "labels");
    Be(this, "ring");
    this.contours = t, this.circle = n, this.expression = s, this.labels = r, this.ring = o;
  }
}
class Xa {
  constructor(t, n) {
    Be(this, "shape");
    Be(this, "edges");
    this.shape = t, this.edges = n;
  }
}
class io {
  constructor() {
    Be(this, "contours", []);
    /** Per contour, the points at which a drawn line or curve starts. */
    Be(this, "starts", []);
    /** Direction at the pen, for tangentArc. */
    Be(this, "tangent");
    /** Named segments. */
    Be(this, "labels", []);
  }
}
class cr {
  constructor(t, n, s, r, o) {
    Be(this, "assembly");
    Be(this, "partName");
    Be(this, "connector");
    Be(this, "worldOrigin");
    Be(this, "axis");
    this.assembly = t, this.partName = n, this.connector = s, this.worldOrigin = r, this.axis = o;
  }
}
class cs {
  constructor(t, n) {
    Be(this, "assembly");
    Be(this, "entry");
    this.assembly = t, this.entry = n;
  }
}
class Or {
  constructor(t) {
    Be(this, "name");
    Be(this, "parts", []);
    Be(this, "mates", []);
    Be(this, "connections", []);
    this.name = t;
  }
}
class Ir {
  constructor(t, n) {
    Be(this, "node");
    Be(this, "scope");
    this.node = t, this.scope = n;
  }
}
class dt {
  constructor(t, n) {
    Be(this, "path");
    Be(this, "receiver");
    this.path = t, this.receiver = n;
  }
}
class Kn {
  constructor(t, n) {
    Be(this, "lower");
    Be(this, "upper");
    this.lower = t, this.upper = n;
  }
}
class ao {
  constructor(t) {
    Be(this, "value");
    this.value = t;
  }
}
class Tn {
  constructor(t) {
    Be(this, "parent");
    Be(this, "values", /* @__PURE__ */ new Map());
    Be(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
}
const it = Object.freeze({ sourceBytes: 65536, expandedBytes: 2 * 1024 * 1024, steps: 4e5, loopIterations: 1024, arrayItems: 4096, callDepth: 64, astNodes: 4e4, arcSegments: 16, defaultSegments: 48 }), Se = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
}, at = (e) => `[${e.map(Se).join(", ")}]`, jr = (e) => String(Object.is(e, -0) ? 0 : e);
function ls(e) {
  const t = `return ${e};`;
  try {
    return Zt({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: t }), t;
  } catch (n) {
    if (!(n instanceof yr) || n.code !== "resource-limit")
      throw n;
    return yh(e);
  }
}
function im(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new yr(p("Expected source text"), 0, "");
  let s = 0, r = 0, o = 0, i;
  const a = /* @__PURE__ */ new Set(), c = [], d = [], w = [], M = [], $ = { hole: 0, holes: 0, cutout: 0 }, A = (b, g, I = "invalid-source") => {
    throw new yr(b, g?.start ?? o, e, I);
  }, h = (b, g) => A(p`Unsupported kernelCAD feature “${b}”`, g, "unsupported-feature"), _ = (b) => {
    o = b.start, ++s > it.steps && A(p("kernelCAD evaluation budget exceeded"), b, "resource-limit");
  };
  new TextEncoder().encode(e).length > it.sourceBytes && A(p("kernelCAD source exceeds 64 KiB"));
  const N = e.replace(/^export default /m, "return         ");
  let E;
  try {
    E = Vc(N, { ecmaVersion: 2022, sourceType: "script", allowReturnOutsideFunction: !0, allowAwaitOutsideFunction: !0 });
  } catch (b) {
    return b instanceof RangeError && A(p("kernelCAD syntax nesting limit exceeded"), void 0, "resource-limit"), A(p("Invalid JavaScript syntax; strip TypeScript annotations first"), { start: b.pos ?? 0 });
  }
  {
    const b = [E];
    let g = 0;
    for (; b.length; ) {
      const I = b.pop();
      ++g > it.astNodes && A(p("kernelCAD syntax tree limit exceeded"), I, "resource-limit");
      for (const v of Object.values(I))
        for (const se of Array.isArray(v) ? v : [v])
          se && typeof se == "object" && typeof se.type == "string" && b.push(se);
    }
  }
  const P = (b) => (["__proto__", "prototype", "constructor"].includes(b) && h(b), b), B = () => /* @__PURE__ */ Object.create(null), C = (b) => typeof b == "object" && b !== null && Object.getPrototypeOf(b) === null, D = (b) => (b instanceof Kn && h("shape.boundingBox side of a cut, intersected or partially revolved solid whose extreme is not certain"), typeof b == "string" && b.trim() !== "" && Number.isFinite(Number(b)) ? Number(b) : ((typeof b != "number" || !Number.isFinite(b) || Math.abs(b) > 1e9) && A(p("Expected a finite kernelCAD number")), b)), Z = (b) => typeof b == "number" && (b === 1 / 0 || b === -1 / 0) ? b : D(b), ee = (b) => typeof b == "number" && Number.isFinite(b) && Math.abs(b) <= Number.MAX_SAFE_INTEGER ? b : D(b), H = (b) => Array.isArray(b) ? b.map(H) : b !== null && typeof b == "object" ? Object.assign(B(), Object.fromEntries(Object.entries(b).filter(([g, I]) => P(g) && I !== void 0).map(([g, I]) => [g, H(I)]))) : b, W = (b) => ((!Array.isArray(b) || b.length > it.arrayItems) && A(p("Expected a bounded kernelCAD array")), b), X = (b, g = 3) => {
    const I = W(b);
    return I.length !== g && A(p`Expected a kernelCAD vector with ${g} components`), I.map(D);
  }, te = (b) => (b.length > it.arrayItems && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), b), ie = (b, g, I, v) => (b.length > it.expandedBytes && A(p("kernelCAD expanded source limit exceeded"), void 0, "resource-limit"), new Mn(b, g, I, v)), le = (b) => (b instanceof Mn || A(p("Expected kernelCAD solid geometry")), b), ce = (b, g, I) => {
    if (b === void 0)
      return B();
    if (!C(b))
      return h(`${I} options`);
    for (const v of Object.keys(b))
      g.includes(v) || h(`${I} option ${v}`);
    return b;
  }, ue = (b) => {
    if (b === void 0)
      return it.defaultSegments;
    const g = Math.round(D(b));
    return (g < 3 || g > 512) && A(p("kernelCAD segment count must be from 3 to 512")), g;
  };
  let l;
  const m = /* @__PURE__ */ Object.create(null), f = new Tn();
  for (const b of ["Math", "Object", "Number", "String", "Array", "meta", "param", "params", "presets", "assembly", "sheetMetal", "box", "cylinder", "sphere", "torus", "path", "helix", "extrudePolygon", "extrudeRect", "extrudeCircle", "extrudeRoundedRect", "filletPolygon", "prismSide", "prismSideY", "prismFront", "prismPlan", "union", "rib", "sketch", "spurGear", "Promise", "dfmSpec", "setCameraTarget", "setCameraDistance", "setRenderEnvironment", "animationView", "selectEdges", "JSON", "spring"])
    f.values.set(b, new dt(b));
  f.values.set("undefined", void 0), f.values.set("q", new dt("q")), f.values.set("kc", new dt("kc")), f.values.set("Infinity", 1 / 0);
  function u(b, g) {
    P(g);
    const I = b.find(g);
    return I || A(p`Unknown kernelCAD name “${g}”`), I.values.get(g);
  }
  function y(b, g, I) {
    if (P(g), b instanceof dt) {
      if (b.path === "Math" && g in { PI: 1, E: 1, SQRT2: 1, SQRT1_2: 1 })
        return Math[g];
      if (b.path === "kc" && g === "q")
        return new dt("q");
      if (b.receiver === void 0)
        return new dt(`${b.path}.${g}`);
    }
    if ((typeof b == "number" || typeof b == "string" || typeof b == "boolean") && g === "value")
      return b;
    if (typeof b == "string") {
      if (g === "length")
        return b.length;
      if (/^\d+$/.test(g))
        return b[Number(g)];
      if (["startsWith", "endsWith", "includes", "toUpperCase", "toLowerCase", "slice", "padStart", "split", "replace", "replaceAll", "trim"].includes(g))
        return new dt(`string.${g}`, b);
    }
    if (typeof b == "number" && ["toFixed", "add", "subtract", "multiply", "divide", "negate", "min", "max", "abs", "clamp"].includes(g))
      return new dt(`number.${g}`, b);
    if (b instanceof so && g === "test")
      return new dt("pattern.test", b);
    if (b instanceof oo) {
      if (g === "size")
        return b.map.size;
      if (["get", "set", "has", "keys", "values", "entries", "forEach"].includes(g))
        return new dt(`map.${g}`, b);
    }
    if (Array.isArray(b)) {
      if (g === "length")
        return b.length;
      if (["push", "concat", "map", "forEach", "slice", "filter", "reduce", "some", "every", "find", "findIndex", "includes", "indexOf", "splice", "join", "flatMap", "flat", "reverse", "fill", "at", "entries", "unshift", "sort"].includes(g))
        return new dt(`array.${g}`, b);
      if (/^\d+$/.test(g))
        return b[Number(g)];
    }
    if (b instanceof It)
      return g === "_kind" ? "kc.query" : g === "target" ? b.target : g === "lenient" ? b.lenient || void 0 : g === "ast" ? H(b.ast) : ["and", "or", "minus", "asLenient", "nth", "toString", "toJSON"].includes(g) ? new dt(`Query.${g}`, b) : h(`query ${g}`, I);
    if (b instanceof Mn && g === "id") {
      let se = M.indexOf(b.source);
      return se < 0 && (se = M.push(b.source) - 1), `shape-${se + 1}`;
    }
    if (b instanceof cs)
      return g === "name" ? b.entry.name : new dt(`PartRef.${g}`, b);
    if (b instanceof cr)
      return g === "partName" ? b.partName : g === "connector" ? b.connector : g === "origin" ? [...b.worldOrigin] : g === "axis" ? [...b.axis] : h(`connector property ${g}`, I);
    const v = b instanceof Mn ? "Shape" : b instanceof ft ? "Sketch" : b instanceof io ? "PathBuilder" : b instanceof Or ? "Assembly" : void 0;
    return v ? new dt(`${v}.${g}`, b) : C(b) ? b[g] : b == null ? A(p`Cannot read “${g}” of nothing`, I) : h(`property ${g}`, I);
  }
  function x(b, g) {
    const I = b.computed ? G(b.property, g) : b.property.name;
    return typeof I != "string" && typeof I != "number" && h("computed property", b), P(String(I));
  }
  function T(b, g, I, v = !1) {
    if (b.type === "Identifier") {
      P(b.name), I.values.set(b.name, g), v && I.constants.add(b.name);
      return;
    }
    if (b.type === "AssignmentPattern") {
      T(b.left, g === void 0 ? G(b.right, I) : g, I, v);
      return;
    }
    if (b.type === "ObjectPattern") {
      for (const se of b.properties)
        (se.type !== "Property" || se.computed) && h("destructuring", se), T(se.value, y(g, String(se.key.name ?? se.key.value)), I, v);
      return;
    }
    if (b.type === "ArrayPattern") {
      const se = W(g);
      b.elements.forEach((he, ye) => {
        he && (he.type === "RestElement" ? T(he.argument, se.slice(ye), I, v) : T(he, se[ye], I, v));
      });
      return;
    }
    h(b.type, b);
  }
  function q(b, g, I) {
    if (b.type === "Identifier") {
      const v = I.find(P(b.name));
      v || A(p`Unknown kernelCAD name “${b.name}”`, b), v.constants.has(b.name) && h("const reassignment", b), v.values.set(b.name, g);
      return;
    }
    if (b.type === "MemberExpression") {
      const v = G(b.object, I), se = x(b, I);
      if (C(v)) {
        v[se] = g;
        return;
      }
      if (Array.isArray(v) && /^\d+$/.test(se) && Number(se) < it.arrayItems) {
        v[Number(se)] = g;
        return;
      }
    }
    h("assignment target", b);
  }
  function F(b, g, I) {
    if (b === "===")
      return g === I;
    if (b === "!==")
      return g !== I;
    if (b === "==")
      return g == I;
    if (b === "!=")
      return g != I;
    if (b === "+" && (typeof g == "string" || typeof I == "string"))
      return String(g) + String(I);
    const v = ["<", "<=", ">", ">="].includes(b), se = v ? Z(g) : ee(g), he = v ? Z(I) : ee(I);
    switch (b) {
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
    return h(b);
  }
  function G(b, g) {
    switch (_(b), b.type) {
      case "Literal":
        if (b.value === null || ["boolean", "string", "number"].includes(typeof b.value))
          return b.value;
        if (b.regex) {
          const { pattern: I, flags: v } = b.regex;
          return (I.length > 1024 || !/^[gimsu]*$/.test(v)) && h("regular expression", b), new so(new RegExp(I, v.replace("g", "")));
        }
        return h("literal", b);
      case "TemplateLiteral":
        return b.quasis.map((I, v) => I.value.cooked + (v < b.expressions.length ? String(G(b.expressions[v], g)) : "")).join("");
      case "Identifier":
        return u(g, b.name);
      case "ArrayExpression": {
        const I = [];
        for (const v of b.elements)
          v || h("array holes", b), v.type === "SpreadElement" ? I.push(...W(G(v.argument, g))) : I.push(G(v, g)), te(I);
        return I;
      }
      case "ObjectExpression": {
        const I = B();
        for (const v of b.properties) {
          if (v.type === "SpreadElement") {
            const he = G(v.argument, g);
            if (!C(he))
              return h("object spread", v);
            for (const [ye, Me] of Object.entries(he))
              I[P(ye)] = Me;
            continue;
          }
          (v.type !== "Property" || v.kind !== "init" || v.method) && h("object property", v);
          const se = v.computed ? String(G(v.key, g)) : String(v.key.name ?? v.key.value);
          I[P(se)] = G(v.value, g);
        }
        return I;
      }
      case "MemberExpression": {
        const I = G(b.object, g);
        return b.optional && I == null ? void 0 : y(I, x(b, g), b);
      }
      case "ChainExpression":
        return G(b.expression, g);
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return b.generator && h("generator", b), new Ir(b, g);
      case "CallExpression": {
        const I = G(b.callee, g);
        if (b.optional && I == null)
          return;
        const v = [];
        for (const se of b.arguments)
          se.type === "SpreadElement" ? v.push(...W(G(se.argument, g))) : v.push(G(se, g)), te(v);
        return o = b.start, wt(I, v);
      }
      case "NewExpression": {
        if (b.callee.type === "Identifier" && b.callee.name === "Array") {
          const v = b.arguments.map((se) => G(se, g));
          return wt(new dt("Array"), v);
        }
        if (b.callee.type !== "Identifier" || b.callee.name !== "Map")
          return h("new", b);
        const I = new oo();
        if (b.arguments[0])
          for (const v of W(G(b.arguments[0], g))) {
            const [se, he] = W(v);
            typeof se != "string" && typeof se != "number" && h("Map key", b), I.map.set(se, he);
          }
        return I;
      }
      case "BinaryExpression":
        if (b.operator === "in") {
          const I = G(b.left, g), v = G(b.right, g);
          return (typeof I == "string" || typeof I == "number") && C(v) ? Object.hasOwn(v, P(String(I))) : typeof I == "number" && Array.isArray(v) ? Number.isInteger(I) && I >= 0 && I < v.length : h("in", b);
        }
        return b.operator === "instanceof" ? h(b.operator, b) : F(b.operator, G(b.left, g), G(b.right, g));
      case "LogicalExpression": {
        const I = G(b.left, g);
        return b.operator === "&&" ? I && G(b.right, g) : b.operator === "||" ? I || G(b.right, g) : I ?? G(b.right, g);
      }
      case "ConditionalExpression":
        return G(G(b.test, g) ? b.consequent : b.alternate, g);
      case "UnaryExpression": {
        const I = G(b.argument, g);
        return b.operator === "!" ? !I : b.operator === "void" ? void 0 : b.operator === "-" ? -D(I) : b.operator === "+" ? D(I) : b.operator === "typeof" ? I instanceof Ir || I instanceof dt ? "function" : I === null ? "object" : typeof I : h(b.operator, b);
      }
      case "AssignmentExpression": {
        if (["&&=", "||=", "??="].includes(b.operator))
          return h(b.operator, b);
        const I = b.operator === "=" ? G(b.right, g) : F(b.operator.slice(0, -1), G(b.left, g), G(b.right, g));
        return q(b.left, I, g), I;
      }
      case "UpdateExpression": {
        const I = D(G(b.argument, g)), v = I + (b.operator === "++" ? 1 : -1);
        return q(b.argument, v, g), b.prefix ? v : I;
      }
      case "AwaitExpression":
        return G(b.argument, g);
      // every value is already evaluated; await is the identity
      case "SequenceExpression": {
        let I;
        for (const v of b.expressions)
          I = G(v, g);
        return I;
      }
      default:
        return h(b.type, b);
    }
  }
  function V(b, g) {
    for (const I of b)
      I.type === "FunctionDeclaration" && (I.generator && h("generator", I), g.values.set(P(I.id.name), new Ir(I, g)));
    for (const I of b) {
      const v = K(I, g);
      if (v)
        return v;
    }
  }
  function re(b, g) {
    const I = K(b, g);
    if (I !== "continue")
      return I;
  }
  function K(b, g) {
    switch (_(b), b.type) {
      case "VariableDeclaration":
        for (const I of b.declarations)
          T(I.id, I.init ? G(I.init, g) : void 0, g, b.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        i = G(b.expression, g);
        return;
      case "ReturnStatement":
        return new ao(b.argument ? G(b.argument, g) : void 0);
      case "BlockStatement":
        return V(b.body, new Tn(g));
      case "EmptyStatement":
        return;
      case "BreakStatement":
        return b.label && h("labelled break", b), "break";
      case "ContinueStatement":
        return b.label && h("labelled continue", b), "continue";
      case "IfStatement":
        return G(b.test, g) ? K(b.consequent, g) : b.alternate ? K(b.alternate, g) : void 0;
      case "ForStatement": {
        const I = new Tn(g);
        b.init && (b.init.type === "VariableDeclaration" ? K(b.init, I) : G(b.init, I));
        const v = b.init?.type === "VariableDeclaration" && b.init.kind === "let", se = (Me) => {
          if (!v)
            return Me;
          const k = new Tn(g);
          for (const [O, j] of Me.values)
            k.values.set(O, j);
          return k;
        };
        let he = se(I), ye = 0;
        for (; !b.test || G(b.test, he); ) {
          ++ye > it.loopIterations && A(p("kernelCAD loop limit exceeded"), b, "resource-limit");
          const Me = re(b.body, he);
          if (Me === "break")
            break;
          if (Me)
            return Me;
          he = se(he), b.update && G(b.update, he);
        }
        return;
      }
      case "ForOfStatement": {
        const I = G(b.right, g), v = typeof I == "string" ? [...I] : W(I);
        v.length > it.loopIterations && A(p("kernelCAD loop limit exceeded"), b, "resource-limit");
        for (const se of v) {
          const he = new Tn(g);
          b.left.type !== "VariableDeclaration" && h("for-of target", b), T(b.left.declarations[0].id, se, he, b.left.kind === "const");
          const ye = re(b.body, he);
          if (ye === "break")
            break;
          if (ye)
            return ye;
        }
        return;
      }
      case "WhileStatement": {
        let I = 0;
        for (; G(b.test, g); ) {
          ++I > it.loopIterations && A(p("kernelCAD loop limit exceeded"), b, "resource-limit");
          const v = re(b.body, new Tn(g));
          if (v === "break")
            break;
          if (v)
            return v;
        }
        return;
      }
      case "ThrowStatement":
        return A(p("kernelCAD source threw an error"), b);
      case "SwitchStatement": {
        const I = G(b.discriminant, g), v = new Tn(g);
        let se = !1;
        for (const he of b.cases) {
          if (se || (se = he.test === null ? !1 : G(he.test, v) === I), !se)
            continue;
          const ye = V(he.consequent, v);
          if (ye === "break")
            return;
          if (ye)
            return ye;
        }
        if (!se) {
          const he = b.cases.findIndex((ye) => ye.test === null);
          if (he >= 0)
            for (const ye of b.cases.slice(he)) {
              const Me = V(ye.consequent, v);
              if (Me === "break")
                return;
              if (Me)
                return Me;
            }
        }
        return;
      }
      default:
        return h(b.type, b);
    }
  }
  const ae = (b) => D(b);
  function pe(b, g, I, v) {
    Math.hypot(...g) < 1e-12 && A(p("Transform axis must be nonzero"));
    let se = `axisRotate(${at(g)}, ${Se(I)}, ${b.source})`;
    if (v !== void 0) {
      const he = X(v);
      se = `move(${at(he)}, axisRotate(${at(g)}, ${Se(I)}, move(${at(he.map((ye) => -ye))}, ${b.source})))`;
    }
    return ie(se, b.color);
  }
  function ve(b, g, I) {
    const [v, se] = b, [he, ye] = I, [Me, k] = g, O = 2 * (v * (ye - k) + he * (k - se) + Me * (se - ye));
    if (Math.abs(O) < 1e-12)
      return [g];
    const j = ((v * v + se * se) * (ye - k) + (he * he + ye * ye) * (k - se) + (Me * Me + k * k) * (se - ye)) / O, S = ((v * v + se * se) * (Me - he) + (he * he + ye * ye) * (v - Me) + (Me * Me + k * k) * (he - v)) / O, J = Math.hypot(v - j, se - S), Y = (Ie, De) => Math.atan2(De - S, Ie - j), Q = Y(v, se), oe = (Ie) => {
      for (; Ie < 0; )
        Ie += 2 * Math.PI;
      for (; Ie >= 2 * Math.PI; )
        Ie -= 2 * Math.PI;
      return Ie;
    }, ne = oe(Y(he, ye) - Q), me = oe(Y(Me, k) - Q), ke = ne <= me ? me : me - 2 * Math.PI, we = ii(J, ke, it.arcSegments);
    return Array.from({ length: we }, (Ie, De) => De === we - 1 ? g : [j + J * Math.cos(Q + ke * (De + 1) / we), S + J * Math.sin(Q + ke * (De + 1) / we)]);
  }
  const Oe = (b) => `polygonGenerated2d(pointConcat(${Array.from({ length: Math.ceil(b.length / 256) }, (g, I) => `pointConcat(${b.slice(I * 256, I * 256 + 256).map((v) => `point(${Se(v[0])}, ${Se(v[1])})`).join(", ")})`).join(", ")}))`;
  function L(b) {
    if (b.length > 1024)
      return [b];
    let g = 0;
    for (const Me of b)
      g = Math.max(g, Math.abs(Me[0]), Math.abs(Me[1]));
    const I = 1e-9 * Math.max(1, g), v = b.slice();
    for (let Me = 0, k = !0; k && Me < 64; Me++) {
      k = !1;
      for (let O = 0; O < v.length && !k; O++)
        for (let j = 0; j < v.length && !k; j++) {
          const S = v[j], J = v[(j + 1) % v.length];
          if (O === j || O === (j + 1) % v.length)
            continue;
          const Y = J[0] - S[0], Q = J[1] - S[1], oe = Y * Y + Q * Q;
          if (oe < I * I)
            continue;
          const ne = ((v[O][0] - S[0]) * Y + (v[O][1] - S[1]) * Q) / oe;
          ne <= 1e-9 || ne >= 1 - 1e-9 || Math.hypot(S[0] + ne * Y - v[O][0], S[1] + ne * Q - v[O][1]) < I && (v.splice(j + 1, 0, [...v[O]]), k = !0);
        }
    }
    const se = (Me) => Me.reduce((k, O, j) => {
      const S = Me[(j + 1) % Me.length];
      return k + O[0] * S[1] - S[0] * O[1];
    }, 0) / 2, he = (Me, k) => {
      const O = Me.filter((j, S) => Math.hypot(j[0] - Me[(S + 1) % Me.length][0], j[1] - Me[(S + 1) % Me.length][1]) >= I);
      if (O.length < 3 || Math.abs(se(O)) < I)
        return [];
      if (k < 64) {
        for (let j = 0; j < O.length; j++)
          for (let S = j + 2; S < O.length; S++)
            if (!(j === 0 && S === O.length - 1) && Math.hypot(O[j][0] - O[S][0], O[j][1] - O[S][1]) < I)
              return [...he(O.slice(j, S), k + 1), ...he([...O.slice(S), ...O.slice(0, j)], k + 1)];
      }
      return [O];
    }, ye = he(v, 0);
    return ye.length ? ye : [b];
  }
  const R = (b) => {
    if (b.expression)
      return b.expression;
    if (!b.circle && b.contours.length === 1) {
      const g = L(b.contours[0]);
      if (g.length > 1 || g[0] !== b.contours[0] && g[0].length !== b.contours[0].length)
        return z(new ft(g));
    }
    return z(b);
  }, z = (b) => b.circle ? `move2d(${Se(b.circle.cx)}, ${Se(b.circle.cy)}, circle2d(${Se(b.circle.r)}))` : b.contours.length === 1 && b.contours[0].length > 256 ? Oe(b.contours[0]) : b.contours.length === 1 ? `polygon2d(${JSON.stringify(b.contours[0].map((g) => g.map((I) => Number(Se(I)))))})` : `polygon2d(${JSON.stringify(b.contours.flat().map((g) => g.map((I) => Number(Se(I)))))}, ${JSON.stringify(b.contours.reduce((g, I) => {
    const v = g.flat().length;
    return g.push(I.map((se, he) => v + he)), g;
  }, []))})`;
  function de(b, g, I) {
    if (b.length < 3 || g === 0)
      return b;
    const v = [];
    for (let se = 0; se < b.length; se++) {
      const he = b[(se + b.length - 1) % b.length], ye = b[se], Me = b[(se + 1) % b.length], k = [he[0] - ye[0], he[1] - ye[1]], O = [Me[0] - ye[0], Me[1] - ye[1]], j = Math.hypot(...k), S = Math.hypot(...O);
      if (j < 1e-12 || S < 1e-12) {
        v.push(ye);
        continue;
      }
      const J = [k[0] / j, k[1] / j], Y = [O[0] / S, O[1] / S], Q = Math.max(-1, Math.min(1, J[0] * Y[0] + J[1] * Y[1])), oe = Math.acos(Q);
      if (oe < 1e-6 || Math.PI - oe < 1e-6) {
        v.push(ye);
        continue;
      }
      let ne = g / Math.tan(oe / 2);
      ne = Math.min(ne, j / 2, S / 2);
      const me = ne * Math.tan(oe / 2), ke = [ye[0] + J[0] * ne, ye[1] + J[1] * ne], we = [ye[0] + Y[0] * ne, ye[1] + Y[1] * ne], Ie = [J[0] + Y[0], J[1] + Y[1]], De = Math.hypot(...Ie), Je = me / Math.sin(oe / 2), Te = [ye[0] + Ie[0] / De * Je, ye[1] + Ie[1] / De * Je], Ye = Math.atan2(ke[1] - Te[1], ke[0] - Te[0]);
      let et = Math.atan2(we[1] - Te[1], we[0] - Te[0]) - Ye;
      for (; et > Math.PI; )
        et -= 2 * Math.PI;
      for (; et < -Math.PI; )
        et += 2 * Math.PI;
      for (let Ue = 0; Ue <= I; Ue++)
        v.push([Te[0] + me * Math.cos(Ye + et * Ue / I), Te[1] + me * Math.sin(Ye + et * Ue / I)]);
    }
    return v.length > it.arrayItems && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), v;
  }
  const U = /* @__PURE__ */ new WeakMap(), fe = /* @__PURE__ */ new WeakMap(), be = (b) => b.reduce((g, I, v) => {
    const se = b[(v + 1) % b.length];
    return g + I[0] * se[1] - se[0] * I[1];
  }, 0);
  function ge(b, g, I = 6, v = 24) {
    const se = be(b) < 0 ? b.slice().reverse() : b, he = se.length;
    se.some((S) => g.radius + S[0] <= 0) && A(p("kernelCAD helix sweep profile crosses the helix axis"));
    const ye = Math.max(2, Math.ceil(g.turns * v)), Me = Math.max(1, Math.min(Math.floor((512 - 2 * he) / (2 * he)), Math.floor((512 - he) / he) - 1)), k = (S) => {
      const J = 2 * Math.PI * g.turns * S / ye, Y = g.start + J, Q = Math.cos(Y), oe = Math.sin(Y), ne = g.pitch * J / (2 * Math.PI);
      return se.map(([me, ke]) => [(g.radius + me) * Q, (g.radius + me) * oe, ke + ne]);
    }, O = [], j = [];
    {
      const S = se.map((oe, ne) => ne), J = (oe, ne, me) => (ne[0] - oe[0]) * (me[1] - oe[1]) - (ne[1] - oe[1]) * (me[0] - oe[0]), Y = (oe, ne, me, ke) => J(ne, me, oe) >= -1e-12 && J(me, ke, oe) >= -1e-12 && J(ke, ne, oe) >= -1e-12;
      let Q = S.length * S.length + 4;
      for (; S.length > 3 && Q-- > 0; ) {
        let oe = !1;
        for (let ne = 0; ne < S.length; ne++) {
          const me = S[(ne + S.length - 1) % S.length], ke = S[ne], we = S[(ne + 1) % S.length];
          if (!(J(se[me], se[ke], se[we]) <= 1e-12) && !S.some((Ie) => Ie !== me && Ie !== ke && Ie !== we && Y(se[Ie], se[me], se[ke], se[we]))) {
            j.push([me, ke, we]), S.splice(ne, 1), oe = !0;
            break;
          }
        }
        if (!oe)
          break;
      }
      S.length === 3 && j.push([S[0], S[1], S[2]]);
    }
    for (let S = 0; S < ye; S += Me) {
      const J = Math.min(ye, S + Me), Y = [], Q = [];
      for (let me = S; me <= J; me++)
        Y.push(...k(me));
      for (let me = 0; me < J - S; me++)
        for (let ke = 0; ke < he; ke++) {
          const we = (ke + 1) % he, Ie = me * he + ke, De = me * he + we, Je = (me + 1) * he + we, Te = (me + 1) * he + ke;
          Q.push([Ie, De, Je], [Ie, Je, Te]);
        }
      const oe = (J - S) * he;
      for (const [me, ke, we] of j)
        Q.push([we, ke, me], [oe + me, oe + ke, oe + we]);
      let ne = 0;
      for (const me of Q)
        for (let ke = 1; ke + 1 < me.length; ke++) {
          const [we, Ie, De] = [Y[me[0]], Y[me[ke]], Y[me[ke + 1]]];
          ne += we[0] * (Ie[1] * De[2] - Ie[2] * De[1]) - we[1] * (Ie[0] * De[2] - Ie[2] * De[0]) + we[2] * (Ie[0] * De[1] - Ie[1] * De[0]);
        }
      if (ne < 0)
        for (const me of Q)
          me.reverse();
      O.push(`polyhedron(${JSON.stringify(Y.map((me) => me.map((ke) => I === 6 ? Number(Se(ke)) : Number(ke.toFixed(I)) + 0)))}, ${JSON.stringify(Q)})`);
    }
    return O.length === 1 ? O[0] : `union(${O.join(", ")})`;
  }
  function xe(b, g) {
    const I = b.reduce((Y, Q) => Y + Q.length, 0), v = Math.max(6, Math.min(24, Math.floor(190 / (Math.max(1, I) * Math.max(0.5, g.turns)))));
    if (b.length === 1)
      return ge(b[0], g, 6, v);
    const se = (Y, Q) => {
      let oe = !1;
      for (let ne = 0, me = Q.length - 1; ne < Q.length; me = ne++) {
        const [ke, we] = Q[ne], [Ie, De] = Q[me];
        we > Y[1] != De > Y[1] && Y[0] < (Ie - ke) * (Y[1] - we) / (De - we) + ke && (oe = !oe);
      }
      return oe;
    }, he = [], ye = [];
    for (let Y = 0; Y < b.length; Y++) {
      let Q = 0;
      for (let oe = 0; oe < b.length; oe++)
        Y !== oe && se(b[Y][0], b[oe]) && Q++;
      Q % 2 === 0 ? he.push(b[Y]) : ye.push(b[Y]);
    }
    if (!he.length)
      return ge(b[0], g, 6, v);
    const Me = he.map((Y) => ge(Y, g, 6, v)), k = Me.length === 1 ? Me[0] : `union(${Me.join(", ")})`;
    if (!ye.length)
      return k;
    const O = Math.min(5e-3, Math.max(1e-3, g.turns * 2e-3)), j = { radius: g.radius, pitch: g.pitch, turns: g.turns + 2 * O, start: g.start - 2 * Math.PI * O }, S = ye.map((Y) => ge(Y.map(([Q, oe]) => [Q, oe - g.pitch * O]), j, 6, v)), J = S.length === 1 ? S[0] : `union(${S.join(", ")})`;
    return `subtract(${k}, ${J})`;
  }
  function Ne(b, g) {
    const I = 2 * Math.PI, v = (Me) => (Me % I + I) % I, se = b.map((Me, k) => {
      const O = Ga(Me), j = be(Me) > 0, S = (oe) => v(Math.atan2(oe[1] - O[1], oe[0] - O[0])), J = j ? Me : Me.slice().reverse(), Y = new Set(j ? g[k] : g[k].map((oe) => Me.length - 1 - oe)), Q = J.map(S);
      return { points: J, corners: Y, angles: Q, seen: J.every((oe, ne) => {
        const me = v(Q[(ne + 1) % J.length] - Q[ne]);
        return me > 1e-9 && me < Math.PI;
      }) };
    });
    if (se.some((Me) => !Me.seen))
      return;
    const he = [];
    for (const Me of se)
      for (const k of Me.corners)
        he.some((O) => Math.abs(v(O - Me.angles[k] + Math.PI) - Math.PI) < 1e-6) || he.push(Me.angles[k]);
    if (he.sort((Me, k) => Me - k), he.length < 3 || he.length > 256)
      return;
    const ye = se.map(({ points: Me, corners: k, angles: O }) => {
      const j = [], S = [], J = [];
      he.forEach((Q, oe) => {
        const ne = v(he[(oe + 1) % he.length] - Q) || I;
        S.push(j.length);
        const me = O.findIndex((ke) => Math.abs(v(ke - Q + Math.PI) - Math.PI) < 1e-6);
        if (me >= 0)
          j.push(Me[me]), J.push(me);
        else {
          const ke = O.findIndex((Ue, Ge) => v(Q - Ue) < v(O[(Ge + 1) % O.length] - Ue)), we = Me[ke], Ie = Me[(ke + 1) % Me.length], De = [-Math.sin(Q), Math.cos(Q)], Je = Ga(Me), Te = (we[0] - Je[0]) * De[0] + (we[1] - Je[1]) * De[1], Ye = (Ie[0] - Je[0]) * De[0] + (Ie[1] - Je[1]) * De[1], et = Te / (Te - Ye);
          j.push(we.map((Ue, Ge) => Ue + (Ie[Ge] - Ue) * et)), J.push(ke + et);
        }
        O.map((ke, we) => ({ i: we, d: v(ke - Q) })).filter((ke) => ke.d > 1e-6 && ke.d < ne - 1e-6 && !k.has(ke.i)).sort((ke, we) => ke.d - we.d).forEach((ke) => {
          j.push(Me[ke.i]), J.push(ke.i);
        });
      });
      const Y = Me.length;
      return { ring: j, marks: S, at: J.map((Q) => Q % Y) };
    });
    return { rings: ye.map((Me) => Me.ring), starts: ye.map((Me) => Me.marks), at: ye.map((Me) => Me.at) };
  }
  function Ae(b, g, I, v) {
    const se = g.map((O, j) => O.map((S) => [b[j][S][0], b[j][S][1], b[j][S][2]])), he = !I && se[0].length > 2 ? $l(se) : se, ye = se[0].length, Me = b.map((O, j) => {
      const S = he[j].map((Y) => se[j].indexOf(Y)), J = (S[1] - S[0] + ye) % ye === 1;
      return S.map((Y, Q) => {
        const oe = g[j][J ? Y : S[(Q + 1) % ye]], ne = g[j][J ? (Y + 1) % ye : Y], me = (ne - oe + O.length) % O.length || O.length, ke = Array.from({ length: me + 1 }, (we, Ie) => {
          const De = (oe + Ie) % O.length;
          return { p: O[De], f: Ie / me, w: I?.[j][De] };
        });
        if (I && me > 1) {
          const we = v[j], Ie = ke[0].w, De = (Te) => ((Te - Ie) % we + we) % we || 0, Je = De(ke[me].w) || we;
          for (const Te of ke.slice(1, -1))
            Te.f = De(Te.w) / Je;
        }
        return J ? ke : ke.reverse().map((we) => ({ ...we, f: 1 - we.f }));
      });
    }), k = (O, j) => {
      let S = 0;
      for (; S < O.length - 2 && O[S + 1].f <= j + 1e-12; )
        S++;
      const J = (j - O[S].f) / (O[S + 1].f - O[S].f);
      return J < 1e-9 ? O[S].p : O[S].p.map((Y, Q) => Y + (O[S + 1].p[Q] - Y) * J);
    };
    return Me.map((O) => O.flatMap((j, S) => {
      const J = Math.max(...Me.map((Y) => Y[S].length - 1));
      return Array.from({ length: J }, (Y, Q) => k(j, Q / J));
    }));
  }
  function _e(b, g, I) {
    const v = Ya(b, "closest");
    if (!v)
      return h("loft sections that the polar rule cannot match");
    const se = [], he = [], ye = (S) => se.push([...S]) - 1, Me = v.map((S) => S.map(ye)), k = Me[0].length;
    for (let S = 0; S + 1 < v.length; S++)
      for (let J = 0; J < k; J++) {
        const Y = (J + 1) % k, Q = Me[S][J], oe = Me[S][Y], ne = Me[S + 1][Y], me = Me[S + 1][J];
        if (dd(se[Q], se[oe], se[ne], se[me])) {
          const ke = ye([0, 1, 2].map((we) => (se[Q][we] + se[oe][we] + se[ne][we] + se[me][we]) / 4));
          he.push([Q, oe, ke], [oe, ne, ke], [ne, me, ke], [me, Q, ke]);
        } else
          he.push([Q, oe, ne], [Q, ne, me]);
      }
    const O = (S, J, Y) => {
      const Q = ye(J ?? [0, 1, 2].map((oe) => S.reduce((ne, me) => ne + se[me][oe], 0) / S.length));
      for (let oe = 0; oe < k; oe++) {
        const ne = [S[oe], S[(oe + 1) % k], Q];
        he.push(Y ? ne.reverse() : ne);
      }
    };
    if (O(Me[0], g, !0), O(Me.at(-1), I, !1), se.length > 512 || he.length > 512)
      return h("loft over the CAD Script polyhedron limits");
    let j = 0;
    for (const [S, J, Y] of he) {
      const [Q, oe, ne] = [se[S], se[J], se[Y]];
      j += Q[0] * (oe[1] * ne[2] - oe[2] * ne[1]) - Q[1] * (oe[0] * ne[2] - oe[2] * ne[0]) + Q[2] * (oe[0] * ne[1] - oe[1] * ne[0]);
    }
    if (j < 0)
      for (const S of he)
        S.reverse();
    return `polyhedron(${JSON.stringify(se.map((S) => S.map((J) => Number(Se(J)))))}, ${JSON.stringify(he)})`;
  }
  function Ve(b, g, I) {
    const v = () => h("sweep along a rail other than an exact helix");
    if (I.section !== void 0 || I.spine !== void 0 && I.spine !== "polyline" && I.spine !== "smooth" || I.transitionMode !== void 0 && I.transitionMode !== "right" && I.transitionMode !== "round" || !Array.isArray(g))
      return v();
    const se = (je, Re, rt = 1) => je.map((ot, tt) => ot + Re[tt] * rt), he = (je, Re) => je.reduce((rt, ot, tt) => rt + ot * Re[tt], 0), ye = (je) => Math.hypot(...je), Me = (je) => je.map((Re) => Re / ye(je)), k = (je, Re) => [je[1] * Re[2] - je[2] * Re[1], je[2] * Re[0] - je[0] * Re[2], je[0] * Re[1] - je[1] * Re[0]], O = g.map((je) => X(je)), j = D(I.bendRadius ?? 0);
    if (O.length < 2 || O.length > 256)
      return v();
    if (I.spine === "smooth" && O.length > 2)
      return h("sweep along a smooth rail");
    if (ye(O[0]) > 1e-9)
      return h("sweep along a rail that does not start at the origin");
    const S = O.slice(1).map((je, Re) => se(je, O[Re], -1));
    S.some((je) => ye(je) < 1e-9) && A(p("A kernelCAD rail needs distinct points"));
    const J = S.map(Me), Y = !b.circle && !b.expression && b.contours.length === 1 && U.has(b.contours[0]) ? b.contours[0] : void 0, Q = Y ? Math.hypot(Y[0][0], Y[0][1]) : 0, ne = !!Y && Q > 0 && Y.every((je, Re) => {
      const rt = Y[(Re + 1) % Y.length], ot = Math.abs(je[0] * rt[1] - je[1] * rt[0]) / Q ** 2;
      return Math.abs(Math.hypot(je[0], je[1]) - Q) < 1e-9 * Q && ot < Math.sin(Math.PI / 12) && je[0] * rt[0] + je[1] * rt[1] > 0;
    }) ? Q : b.circle && Math.hypot(b.circle.cx, b.circle.cy) < 1e-9 ? b.circle.r : void 0, me = Math.abs(J[0][2]) > 1 - 1e-12, ke = (je) => Math.max(96, Math.min(256, Math.ceil(12 * Math.PI / je))), we = 0.2, Ie = (je, Re, rt) => {
      const ot = he(Re, rt), tt = k(Re, rt), $t = ye(tt);
      if ($t < 1e-12)
        return je;
      const Lt = tt.map((rn) => rn / $t);
      return se(se(je.map((rn) => rn * ot), k(Lt, je), $t), Lt, he(Lt, je) * (1 - ot));
    };
    let De = [0, 0];
    if (ne === void 0 && !b.ring && !me) {
      if (b.expression || b.contours.length !== 1)
        return h("sweep of a profile with holes to the side");
      const je = b.contours[0], Re = U.get(je)?.map((rt) => je[rt]) ?? je;
      De = b.circle ? [b.circle.cx, b.circle.cy] : [0, 1].map((rt) => Re.reduce((ot, tt) => ot + tt[rt], 0) / Re.length);
    }
    const Je = J[0].map((je) => -je), Te = (je) => me ? je : Ie(je, [0, 0, 1], Je);
    let Ye = Te([1, 0, 0]), et = Te([0, 1, 0]), Ue = se([De[0], De[1], 0], Te([-De[0], -De[1], 0]));
    const Ge = he(Ue, J[0]);
    Ue = se(Ue, J[0], -Ge);
    const Ee = b.contours[0]?.length && !b.expression ? b.contours.flat() : void 0, Ce = (je) => se(se(Ue, Ye, je[0]), et, je[1]), ze = ne ?? b.ring?.outer ?? (Ee ? Math.max(...Ee.map((je) => ye(Ce(je)))) : void 0), Pe = (je, Re, rt, ot, tt) => `affine([${[0, 1, 2].flatMap(($t) => [Re[$t], rt[$t], ot[$t], je[$t]]).map(($t) => jr(Math.abs($t) < 1e-15 ? 0 : $t)).join(", ")}], ${tt})`, Xe = (je) => {
      const Re = Me(k(je, Math.abs(je[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
      return [Re, k(je, Re)];
    }, lt = S.map((je, Re) => [Re ? 0 : Ge, ye(je) + (Re === S.length - 1 ? Ge : 0)]), Yt = S.map(() => 0), wn = S.map(() => []), Nn = [], Gr = [], zn = 4 * ((ze ?? 0) + Math.abs(Ge) + S.reduce((je, Re) => je + ye(Re), 0)), Wr = ne === void 0 ? R(b) : `circle2d(${Se(ne)}, ${it.defaultSegments})`;
    Gr.push({ x: Ye, y: et, at: Ue });
    for (let je = 1; je < S.length; je++) {
      const Re = J[je - 1], rt = J[je], ot = Math.acos(Math.max(-1, Math.min(1, he(Re, rt)))), tt = Gr[je - 1];
      if (Gr.push({ x: Ie(tt.x, Re, rt), y: Ie(tt.y, Re, rt), at: Ie(tt.at, Re, rt) }), ot < 1e-9)
        continue;
      if (Math.PI - ot < 0.02)
        return h("sweep rail that turns back on itself");
      if (ze === void 0)
        return h("sweep of a combined profile round a corner");
      const $t = Me(se(rt, Re, -he(Re, rt))), Lt = $t.map((vt) => -vt), rn = k(Lt, Re), Sr = (vt) => `affine2d(${[he(tt.x, Lt), he(tt.y, Lt), vt + he(tt.at, Lt), he(tt.x, rn), he(tt.y, rn), he(tt.at, rn)].map((fn) => jr(Math.abs(fn) < 1e-15 ? 0 : fn)).join(", ")}, ${Wr})`, tr = ne !== void 0;
      if (j > 0 && ot >= 0.08) {
        j <= (tr ? ne : Ee ? Math.max(...Ee.map((fn) => he(se(se(tt.at, tt.x, fn[0]), tt.y, fn[1]), $t))) : ze) && A(p("The kernelCAD bend radius must be larger than the pipe"));
        const vt = j * Math.tan(ot / 2);
        Yt[je - 1] += vt, Yt[je] += vt, lt[je - 1][1] -= vt, lt[je][0] += vt, Nn.push(Pe(se(se(O[je], Re, -vt), $t, j), Lt, Re, rn, `revolve(${tr ? `move2d(${Se(j)}, 0, ${Wr})` : Sr(j)}, ${Se(ot * 180 / Math.PI)}, ${ke(ot)})`));
      } else if (I.transitionMode === "round" && ot >= we) {
        if (!Ee && ne === void 0 && !b.ring)
          return v();
        (tr || !Ee || Ee.some((vt) => he(se(se(tt.at, tt.x, vt[0]), tt.y, vt[1]), Lt) > 1e-9)) && Nn.push(Pe(O[je], Lt, Re, rn, `revolve(intersect2d(${tr ? Wr : Sr(0)}, move2d(${Se(zn / 2)}, 0, rectangle2d(${Se(zn)}, ${Se(2 * zn)}, true))), ${Se(ot * 180 / Math.PI)}, ${ke(ot)})`));
      } else {
        const vt = Me(se(Re, rt)), fn = ze * Math.tan(ot / 2) + ze / 10, Xr = (Er) => {
          const [Xl, Hl] = Xe(Er);
          return Pe(se(O[je], Er, zn / 2), Xl, Hl, Er, `box(${Se(zn)}, ${Se(zn)}, ${Se(zn)})`);
        };
        lt[je - 1][1] += fn, lt[je][0] -= fn, wn[je - 1].push(Xr(vt)), wn[je].push(Xr(vt.map((Er) => -Er)));
      }
    }
    return S.some((je, Re) => Yt[Re] > ye(je) + 1e-9) && A(p("A leg of the kernelCAD rail is too short for its bends")), S.forEach((je, Re) => {
      const [rt, ot] = lt[Re], tt = ot - rt;
      if (tt < 1e-9)
        return;
      const { x: $t, y: Lt, at: rn } = Gr[Re], Sr = k($t, Lt), tr = he(Sr, J[Re]) > 0, vt = ne !== void 0 ? (() => {
        const [fn, Xr] = Xe(J[Re]);
        return Pe(se(O[Re], J[Re], (rt + ot) / 2), fn, Xr, J[Re], `cylinder(${Se(ne)}, ${Se(tt)})`);
      })() : Pe(se(se(O[Re], rn), J[Re], tr ? rt : ot), $t, Lt, Sr, `extrudeProfile(${Se(tt)}, ${Wr})`);
      Nn.push(wn[Re].length ? `subtract(${vt}, ${wn[Re].join(", ")})` : vt);
    }), ie(Nn.length === 1 ? Nn[0] : `union(${Nn.join(", ")})`, void 0, Nn.length === 1 ? void 0 : { kind: "union", items: Nn });
  }
  const qe = { xy: [0, 0, 1], xz: [0, 1, 0], yz: [1, 0, 0] };
  function Qe(b, g) {
    if (typeof b == "string" && qe[b])
      return { normal: qe[b], origin: [0, 0, 0] };
    if (C(b) && typeof b.plane == "string" && qe[b.plane] && Object.keys(b).every((I) => I === "plane" || I === "offset")) {
      const I = qe[b.plane], v = D(b.offset ?? 0);
      return { normal: I, origin: I.map((se) => se * v) };
    }
    if (g === "mirror" && C(b) && b.normal !== void 0 && Object.keys(b).every((I) => I === "normal" || I === "origin")) {
      const I = X(b.normal);
      return Math.hypot(...I) < 1e-12 && A(p("Transform axis must be nonzero")), { normal: I, origin: X(b.origin) };
    }
    return h(`${g} plane`);
  }
  const Fe = (b, { normal: g, origin: I }) => I.every((v) => v === 0) ? `mirror(${at(g)}, ${b.source})` : `move(${at(I)}, mirror(${at(g)}, move(${at(I.map((v) => -v))}, ${b.source})))`, We = (b, g, I, v) => b.expression ? new ft([], void 0, I(b.expression)) : new ft(b.contours.map((se) => {
    const he = se.map(g), ye = U.get(se);
    return ye && U.set(he, ye), he;
  }), b.circle && v?.(b.circle));
  function kt(b, g, I, v) {
    const se = ce(I, v === "extrude" ? ["twistAngle", "taperDeg", "symmetric", "faceLabels"] : ["twistAngle", "faceLabels"], v), he = D(se.twistAngle ?? 0), ye = D(se.taperDeg ?? 0), Me = se.symmetric === !0;
    if (g <= 0 && A(p("Expected a positive kernelCAD extrusion depth")), (he !== 0 || Me) && ye !== 0 || he !== 0 && Me)
      return h(`${v} with two of twistAngle, taperDeg and symmetric`);
    let k;
    if (ye !== 0) {
      Math.abs(ye) >= 90 && A(p("Expected a kernelCAD taper between -90 and 90 degrees"));
      const j = g * Math.tan(ye * Math.PI / 180);
      if (b.circle) {
        const S = b.circle.r - j;
        S <= 0 && A(p("The kernelCAD taper closes the profile")), k = `move(${at([b.circle.cx, b.circle.cy, g / 2])}, frustum(${Se(b.circle.r)}, ${Se(S)}, ${Se(g)}))`;
      } else {
        if (b.expression || b.contours.length !== 1 || b.contours[0].length > 256)
          return h(`${v} taperDeg of a profile with holes`);
        const S = Oh(b.contours[0], j);
        if (!S)
          return A(p("The kernelCAD taper closes the profile"));
        k = `loft([[${b.contours[0].map((J) => at([J[0], J[1], 0])).join(", ")}], [${S.map((J) => at([J[0], J[1], g])).join(", ")}]])`;
      }
    } else
      k = he === 0 ? `extrudeProfile(${Se(g)}, ${R(b)})` : `extrudeProfile(${Se(g)}, ${R(b)}, ${Se(he)}, ${Math.min(4096, Math.max(1, Math.ceil(Math.abs(he))))})`;
    const O = ie(Me ? `move(${at([0, 0, -g / 2])}, ${k})` : k);
    for (const { name: j, from: S, to: J } of b.labels) {
      const Y = (Q, oe) => [0, 1].map((ne) => Q(S[ne], J[ne]) + oe);
      w.push({ origin: O.source, name: j, edges: { within: { min: [...Y(Math.min, -1e-3), -1e-3], max: [...Y(Math.max, 1e-3), g + 1e-3] } } });
    }
    return Mt(O.source, se.faceLabels), O;
  }
  function Mt(b, g) {
    if (g !== void 0) {
      if (!C(g))
        return h("faceLabels");
      for (const [I, v] of Object.entries(g))
        w.push({ origin: b, name: I, face: Vt(v, "faceLabels") });
    }
  }
  function st(b, g) {
    if (Dn.test(b.source))
      return h(`${g} after a fillet, chamfer, shell or draft`);
    let I;
    try {
      I = Zt({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: ls(b.source) }).shape;
    } catch {
      return h(`${g} of a part over the CAD Script limits`);
    }
    const v = Qs(I);
    return [...v.min, ...v.max].some((se) => se === void 0) ? h(`${g} of a cut or intersected solid whose bounds are not certain`) : { min: v.min, max: v.max };
  }
  const tn = { top: [2, 1, 0, 1], bottom: [2, -1, 0, 1], front: [1, -1, 0, 2], back: [1, 1, 0, 2], left: [0, -1, 1, 2], right: [0, 1, 1, 2] }, nn = (b, g, I, v) => v ? !1 : n.features ? !0 : h(typeof I == "string" && I in tn ? `shape.${g} on a solid other than a box or cylinder` : `${g} face ${typeof I == "string" ? I : "selector"}`);
  function On(b, g) {
    if (typeof g != "string" || !b.frame)
      return;
    const I = w.filter((j) => j.name === g && j.face && zo(b.source, j.origin, c)), v = I.length === 1 ? I[0].face : void 0, se = v && "side" in v ? v.side : g, he = tn[se];
    if (!he)
      return;
    const [ye, Me, k, O] = he;
    return { frame: b.frame, n: ye, sign: Me, ua: k, va: O };
  }
  const qr = (b, g, I) => b === 2 ? g > 0 ? I : `axisRotate([1, 0, 0], 180, ${I})` : b === 1 ? `axisRotate([1, 0, 0], ${g > 0 ? -90 : 90}, ${I})` : g > 0 ? `axisRotate([1, 1, 1], 120, ${I})` : `axisRotate([0, 0, 1], 90, axisRotate([1, 0, 0], -90, ${I}))`, In = (b, g, I, v) => Array.from({ length: v }, (se, he) => [b + I * Math.cos(2 * Math.PI * he / v), g + I * Math.sin(2 * Math.PI * he / v)]), Ul = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }, Zn = (b, g) => {
    if (typeof b == "string") {
      const v = /^([+-]?)([xyz])$/i.exec(b);
      return v ? Ul[v[2].toUpperCase()].map((se) => v[1] === "-" ? -se : se) : h(`${g} ${b}`);
    }
    const I = X(b);
    return Math.hypot(...I) < 1e-12 && A(p("Transform axis must be nonzero")), I;
  }, bi = (b) => {
    const g = ["atX", "atY", "atZ"].map((I) => b[I] === void 0 ? void 0 : D(b[I]));
    return g.some((I) => I !== void 0) ? { at: g } : {};
  }, vr = (b, g) => b[g] === void 0 ? {} : { [g]: D(b[g]) }, Vl = { PLANE: "plane", CYLINDER: "cylinder", CYLINDRE: "cylinder", CONE: "cone", SPHERE: "sphere", TORUS: "torus" };
  function Vt(b, g) {
    if (b instanceof It)
      return b.target !== "face" && b.target !== "any" ? h(`${g} face by a query for ${b.target}s`) : { query: b.ast };
    if (typeof b == "string") {
      if (b in tn)
        return { side: b };
      const ye = /^@kc\[([^/\]]+)\/(?:face|edge)\/([^/\]]+)\]$/.exec(b), Me = /^([A-Za-z][\w-]*)\.(.+)$/.exec(b);
      return ye ? { label: ye[2], ...ye[1] === "base" ? {} : { owner: ye[1] } } : Me ? { label: Me[2], owner: Me[1] } : /^[\w-]+$/.test(b) ? { label: b } : h(`${g} at the named face '${b}'`);
    }
    const I = C(b) ? ce(b, ["atX", "atY", "atZ", "containsPoint", "byNormal", "parallelTo", "parallel", "extreme", "minArea", "maxArea", "ofSurfaceType", "tolerance"], `${g} face`) : h(`${g} face`), v = I.parallelTo ?? I.parallel, se = { XY: [0, 0, 1], XZ: [0, 1, 0], YZ: [1, 0, 0] }, he = I.ofSurfaceType === void 0 ? void 0 : Vl[String(I.ofSurfaceType)] ?? h(`${g} face of type ${String(I.ofSurfaceType)}`);
    return {
      ...bi(I),
      ...I.containsPoint === void 0 ? {} : { contains: X(I.containsPoint) },
      ...I.byNormal === void 0 ? {} : { normal: Zn(I.byNormal, `${g} face normal`) },
      ...v === void 0 ? {} : { parallel: typeof v == "string" && se[v] || Zn(v, `${g} face`) },
      ...I.extreme === void 0 ? {} : { extreme: Zn(I.extreme, `${g} face`) },
      ...vr(I, "minArea"),
      ...vr(I, "maxArea"),
      ...vr(I, "tolerance"),
      ...he ? { surface: he } : {}
    };
  }
  const Jl = { LINE: "line", CIRCLE: "circle", ELLIPSE: "ellipse" };
  function Ps(b, g, I) {
    if (b === void 0)
      return { all: !0 };
    if (b instanceof It)
      return b.target === "edge" ? { query: b.ast } : { faces: [Vt(b, g)] };
    if (b instanceof Xa)
      return I && b.shape.source === I.source ? b.edges : h(`${g} edges selected on another shape`);
    if (typeof b == "string")
      return { faces: [Vt(b, g)] };
    if (!C(b))
      return h(`${g} edges chosen by a query object or an earlier selection`);
    if ("face" in b)
      return ce(b, ["face"], `${g} edges`), { faces: (Array.isArray(b.face) ? b.face : [b.face]).map((O) => Vt(O, g)) };
    const v = ce(b, ["atX", "atY", "atZ", "near", "within", "parallel", "parallelTo", "perpendicular", "perpendicularTo", "convex", "concave", "ofCurveType", "tolerance", "angleTolerance", "ofFace"], `${g} edges`), se = v.parallel ?? v.parallelTo, he = v.perpendicular ?? v.perpendicularTo, ye = v.ofCurveType === void 0 ? void 0 : Jl[String(v.ofCurveType)] ?? h(`${g} edges of type ${String(v.ofCurveType)}`);
    for (const O of ["convex", "concave"])
      if (v[O] !== void 0 && typeof v[O] != "boolean")
        return h(`${g} edges option ${O}`);
    const Me = v.convex !== void 0 ? v.convex : v.concave !== void 0 ? !v.concave : void 0;
    if (v.convex !== void 0 && v.concave !== void 0 && v.convex === v.concave)
      return h(`${g} edges both convex and concave`);
    let k;
    if (v.within !== void 0) {
      const O = ce(v.within, ["min", "max", "xMin", "xMax", "yMin", "yMax", "zMin", "zMax"], `${g} edges within`), j = (S, J) => O[S] !== void 0 ? X(O[S]) : ["x", "y", "z"].map((Y) => O[Y + J] === void 0 ? void 0 : D(O[Y + J]));
      k = { min: j("min", "Min"), max: j("max", "Max") };
    }
    return {
      ...bi(v),
      ...se === void 0 ? {} : { parallel: Zn(se, `${g} edges along`) },
      ...he === void 0 ? {} : { perpendicular: Zn(he, `${g} edges across`) },
      ...Me === void 0 ? {} : { convex: Me },
      ...ye ? { curve: ye } : {},
      ...vr(v, "tolerance"),
      ...vr(v, "angleTolerance"),
      ...k ? { within: k } : {},
      ...v.ofFace === void 0 ? {} : { ofFace: Vt(v.ofFace, g) }
    };
  }
  function Kl(b, g, I) {
    const v = `shape.${g}`, se = e.slice(0, o).split(`
`).length, he = (k) => {
      const O = D(k);
      return O >= 0.01 && O <= 1e4 || A(p("Fillet and chamfer sizes must be between 0.01 and 10000 mm")), O;
    };
    if (g === "draft") {
      const k = ce(I[1], ["face", "neutralPlane", "pullDir"], v), O = D(I[0]);
      if (Math.abs(O) >= 0.01 && Math.abs(O) <= 89 || A(p("The draft angle must be between 0.01 and 89 degrees, or negative to tilt the other way")), k.face === void 0)
        return h(`${v} without a face`);
      c.push({ operation: g, source: b.source, line: se, draft: { angle: O, faces: (Array.isArray(k.face) ? k.face : [k.face]).map((j) => Vt(j, v)), ...k.neutralPlane === void 0 ? {} : { neutral: Vt(k.neutralPlane, v) }, ...k.pullDir === void 0 ? {} : { pull: Zn(k.pullDir, `${v} pull direction`) } } });
    } else if (g === "shell") {
      const k = ce(I[1], ["face", "direction", "closed"], v);
      if (k.direction !== void 0 && k.direction !== "inward" && k.direction !== "outward")
        return h(`${v} direction ${String(k.direction)}`);
      if (k.face === void 0 != (k.closed === !0))
        return h(`${v} without an open face`);
      c.push({ operation: g, source: b.source, wall: he(I[0]), open: k.face === void 0 ? [] : (Array.isArray(k.face) ? k.face : [k.face]).map((O) => Vt(O, v)), ...k.direction === "outward" ? { outward: !0 } : {}, line: se });
    } else if (Array.isArray(I[0])) {
      const k = g === "fillet" ? "radius" : "distance";
      I[0].length || A(p("Expected a bounded kernelCAD array")), c.push({ operation: g, source: b.source, line: se, groups: I[0].map((O) => {
        const j = ce(O, ["edges", k], `${v} group`);
        return { size: he(j[k]), edges: Ps(j.edges, v, b) };
      }) });
    } else {
      if (C(I[0]) || g === "fillet" && I.length > 2)
        return h(`${v} with a radius that changes along the edge`);
      let k;
      if (I[2] !== void 0) {
        const O = ce(I[2], ["distance2", "angleDeg", "face"], v);
        if (O.distance2 === void 0 == (O.angleDeg === void 0))
          return h(`${v} without one second leg`);
        const j = O.face ?? (typeof I[1] == "string" ? I[1] : C(I[1]) && Object.keys(I[1]).length === 1 ? I[1].face : void 0);
        if (j === void 0 || Array.isArray(j))
          return h(`${v} with two legs and no face to measure on`);
        k = { ...O.distance2 !== void 0 ? { distance2: he(O.distance2) } : { angle: D(O.angleDeg) }, on: Vt(j, v) };
      }
      c.push({ operation: g, source: b.source, line: se, groups: [{ size: he(I[0]), edges: Ps(I[1], v, b) }], ...k ? { leg: k } : {} });
    }
    c.length > 64 && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit");
    const ye = c.at(-1).groups, Me = g !== "shell" && g !== "draft" && ye?.length === 1 && ("all" in ye[0].edges || Object.keys(ye[0].edges).every((k) => ["parallel", "convex", "tolerance", "angleTolerance"].includes(k)));
    return ie(to(c.length - 1), b.color, void 0, Me ? b.frame : void 0);
  }
  function yi(b, g) {
    return c.push({ operation: g.pad ? "pad" : "cut", source: b.source, line: e.slice(0, o).split(`
`).length, place: g }), c.length > 64 && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), ie(to(c.length - 1), b.color, void 0, g.pad ? void 0 : b.frame);
  }
  const jn = (b) => b instanceof It ? b : h("query argument");
  function Rs(b, g, I) {
    const v = (ye) => typeof ye == "string" ? ye : h(`query ${b} argument`), se = (ye) => new It("any", ye), he = (ye) => ye === void 0 ? {} : { kind: Ua.find((Me) => Me === ye) ?? h("query kind") };
    if (I) {
      if (b === "asLenient")
        return new It(I.target, I.ast, !0);
      if (b === "toString")
        return Bh(I);
      if (b === "toJSON")
        return H({ _kind: "kc.query", target: I.target, ast: I.ast, ...I.lenient ? { lenient: !0 } : {} });
      if (b === "nth")
        return new It(I.target, { op: "nthElement", query: I.ast, index: D(g[0]) }, I.lenient);
      const ye = jn(g[0]).ast;
      return new It(I.target, b === "minus" ? { op: "subtraction", a: I.ast, b: ye } : { op: b === "and" ? "intersection" : "union", queries: [I.ast, ye] }, I.lenient);
    }
    if (Ua.some((ye) => ye === b))
      return Fh(b, g.map(jn));
    switch (b) {
      case "nothing":
        return se({ op: "nothing" });
      case "everything": {
        const ye = he(g[0]).kind;
        return ye ? new It(ye, { op: "everything", kind: ye }) : h("query kind");
      }
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return se({ op: b, id: v(g[0]), ...he(g[1]) });
      case "ownedByPart":
        return se({ op: b, query: jn(g[0]).ast });
      case "ownerPart":
        return new It("part", { op: b, query: jn(g[0]).ast });
      case "union":
      case "intersection": {
        const ye = g.map(jn);
        return ye.length ? new It(ye[0].target, { op: b, queries: ye.map((Me) => Me.ast) }) : h(`query ${b} of nothing`);
      }
      case "subtraction": {
        const [ye, Me] = [jn(g[0]), jn(g[1])];
        return new It(ye.target, { op: b, a: ye.ast, b: Me.ast });
      }
      case "containsPoint":
        return se({ op: b, query: { op: "nothing" }, point: X(g[0]) });
      case "closestTo":
        return se({ op: b, query: { op: "nothing" }, point: X(g[0]), ...g[1] === void 0 ? {} : { k: D(g[1]) } });
      case "geometryType":
        return se({ op: b, query: { op: "nothing" }, geomType: v(g[0]) });
      case "withLabel":
        return se({ op: b, query: { op: "nothing" }, label: v(g[0]) });
      case "withFeatureName":
        return se({ op: b, query: { op: "nothing" }, name: v(g[0]) });
      case "nthElement": {
        const ye = jn(g[0]);
        return new It(ye.target, { op: b, query: ye.ast, index: D(g[1]) });
      }
      case "fromString":
        return se({ op: b, ref: v(g[0]) });
      default:
        return h(`query ${b}`);
    }
  }
  const Yr = (b) => b instanceof It ? Yr(Rs("toJSON", [], b)) : Array.isArray(b) ? b.map(Yr) : C(b) ? Object.fromEntries(Object.entries(b).map(([g, I]) => [g, Yr(I)])) : b == null || ["number", "string", "boolean"].includes(typeof b) ? b : h("JSON.stringify of a shape"), wi = /* @__PURE__ */ new Map();
  function ql(b) {
    const g = ce(b[1], ["thickness", "kFactor", "faceLabels"], "sheetMetal");
    if (!(b[0] instanceof ft))
      return h("sheetMetal of something other than a closed profile");
    const I = D(g.kFactor);
    I >= 0 && I <= 1 || A(p("The K-factor must be between 0 (inside) and 1 (outside)."));
    const v = kt(b[0], D(g.thickness), void 0, "sheetMetal");
    return wi.set(v.source, I), v;
  }
  function Yl(b, g) {
    const I = e.slice(0, o).split(`
`).length;
    if (!C(g[0]) || Object.keys(g[0]).length !== 1 || g[0].atX === void 0 && g[0].atY === void 0)
      return h("shape.bend at something other than { atX } or { atY }");
    const v = g[0].atX !== void 0 ? "x" : "y", se = D(g[0].atX ?? g[0].atY), he = D(g[1]), ye = D(g[2]);
    let Me = b.source, k = !0;
    for (let j = Dn.exec(Me); j; j = Dn.exec(Me)) {
      const S = c[Number(j[1])];
      S.bend && (k = !1), Me = S.source;
    }
    const O = [...wi].filter(([j]) => Me.includes(j));
    return O.length !== 1 ? h("shape.bend of something other than one sheetMetal() blank") : (c.push({ operation: "bend", source: b.source, line: I, bend: { axis: v, at: se, angle: he, radius: ye, kFactor: O[0][1], first: k } }), c.length > 64 && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), ie(to(c.length - 1), b.color));
  }
  function wt(b, g) {
    ++r > it.callDepth && A(p("kernelCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (b instanceof Ir) {
        const k = new Tn(b.scope);
        if (b.node.id && k.values.set(b.node.id.name, b), b.node.params.forEach((j, S) => {
          j.type === "RestElement" ? T(j.argument, g.slice(S), k) : T(j, g[S], k);
        }), b.node.body.type !== "BlockStatement")
          return G(b.node.body, k);
        const O = V(b.node.body.body, k);
        return O instanceof ao ? O.value : void 0;
      }
      if (!(b instanceof dt))
        return h("call target");
      const I = b.path, v = b.receiver;
      if (I.startsWith("Math.")) {
        const O = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, exp: Math.exp, log: Math.log, log2: Math.log2, log10: Math.log10, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh }[I.slice(5)];
        if (!O)
          return h(I);
        if ((I === "Math.min" || I === "Math.max") && g.some((j) => j instanceof Kn)) {
          const j = g.filter((Q) => !(Q instanceof Kn)).map(Z), S = g.filter((Q) => Q instanceof Kn), J = I === "Math.min", Y = J ? Math.min(...j) : Math.max(...j);
          return j.length && S.every((Q) => J ? Q.lower >= Y : Q.upper <= Y) ? Y : new Kn(J ? Math.min(Y, ...S.map((Q) => Q.lower)) : Math.max(Y, ...S.map((Q) => Q.lower)), J ? Math.min(Y, ...S.map((Q) => Q.upper)) : Math.max(Y, ...S.map((Q) => Q.upper)));
        }
        return O(...g.map(Z));
      }
      if (I.startsWith("q."))
        return Rs(I.slice(2), g);
      if (I.startsWith("Query."))
        return Rs(I.slice(6), g, v);
      switch (I) {
        case "JSON.stringify":
          return g.length !== 1 ? h("JSON.stringify options") : JSON.stringify(Yr(g[0]));
        case "JSON.parse": {
          if (g.length !== 1 || typeof g[0] != "string")
            return h("JSON.parse options");
          let k;
          try {
            k = JSON.parse(g[0]);
          } catch {
            return A(p("kernelCAD source threw an error"));
          }
          return H(k);
        }
        case "spring": {
          const k = ce(g[0], ["length", "coilRadius", "wireRadius", "turns", "axis", "endStyle", "pointsPerTurn"], "spring"), [O, j, S, J] = ["length", "coilRadius", "wireRadius", "turns"].map((Ue) => D(k[Ue])), Y = k.axis ?? "Z", Q = O / J;
          if (O > 0 && S > 0 && J > 0 && j > S || A(p("Expected a kernelCAD spring with positive sizes and a wire thinner than its coil")), k.endStyle !== void 0 && k.endStyle !== "open" || !["X", "Y", "Z"].includes(Y))
            return h("spring option endStyle or axis");
          const oe = Math.atan(Q / (2 * Math.PI * j));
          if (Q * Math.cos(oe) <= 2 * S)
            return h("spring whose coils touch");
          const ne = Math.ceil(J * 3 - 1e-9), me = J / ne, ke = Math.max(2, Math.ceil(me * 24 - 1e-9)), we = (Ue) => Math.sqrt(Ue / Math.sin(Ue)), Ie = we(2 * Math.PI * me / ke), De = S * we(Math.PI / 10);
          if (ne > 400)
            return h("spring with more than 133 turns");
          const Je = Array.from({ length: 20 }, (Ue, Ge) => {
            const Ee = 2 * Math.PI * Ge / 20, Ce = j + De * Math.cos(Ee), ze = -De * Math.sin(Ee) * Math.sin(oe), Pe = De * Math.sin(Ee) * Math.cos(oe);
            return [Math.hypot(Ce, ze) * Ie - j, Pe - Q * Math.atan2(ze, Ce) / (2 * Math.PI)];
          }), Te = ge(Je, { radius: j, pitch: Q, turns: me, start: 0 }, 10), Ye = Array.from({ length: ne }, (Ue, Ge) => Ge ? `move([0, 0, ${jr(Ge * me * Q)}], axisRotate([0, 0, 1], ${jr(Ge * me * 360)}, ${Te}))` : Te), et = Ye.length === 1 ? Te : `union(${Ye.join(", ")})`;
          return ie(Y === "Z" ? et : Y === "X" ? `axisRotate([0, 1, 0], 90, ${et})` : `axisRotate([1, 0, 0], -90, ${et})`);
        }
        case "selectEdges": {
          if (!n.features)
            return h("selectEdges");
          const k = le(g[0]);
          return new Xa(k, Ps(g[1], "selectEdges", k));
        }
        case "Array": {
          if (g.length !== 1 || typeof g[0] != "number")
            return te([...g]);
          const k = g[0];
          return (!Number.isInteger(k) || k < 0 || k > it.arrayItems) && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: k }, () => {
          });
        }
        case "Number":
          return Number(g[0]);
        case "String":
          return String(g[0]);
        case "Number.isFinite":
          return typeof g[0] == "number" && Number.isFinite(g[0]);
        case "Array.isArray":
          return Array.isArray(g[0]);
        case "Array.from": {
          const k = g[0];
          if (!C(k) || typeof k.length != "number")
            return h("Array.from source");
          const O = D(k.length);
          return (O < 0 || O > it.arrayItems) && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: O }, (j, S) => g[1] === void 0 ? void 0 : wt(g[1], [void 0, S]));
        }
        case "Object.entries":
          return C(g[0]) ? Object.entries(g[0]).map(([k, O]) => [k, O]) : h("Object.entries source");
        case "Object.keys":
          return C(g[0]) ? Object.keys(g[0]) : h("Object.keys source");
        case "Object.values":
          return C(g[0]) ? Object.values(g[0]) : h("Object.values source");
        case "meta":
          if (!C(g[0]))
            return h("meta arguments");
          l = g[0];
          return;
        case "presets":
          return;
        case "param": {
          const k = g[0];
          if (typeof k != "string")
            return h("param name");
          const O = Object.hasOwn(t, k) ? t[k] : g[1];
          if (!["number", "string", "boolean"].includes(typeof O))
            return h("param default");
          const j = C(g[2]) ? g[2] : void 0;
          return typeof O == "number" && j && (typeof j.min == "number" && O < j.min || typeof j.max == "number" && O > j.max) && A(p`kernelCAD parameter “${k}” is outside its declared range`), m[k] = O, O;
        }
        case "params": {
          if (!C(g[0]))
            return h("params declaration");
          const k = B();
          for (const [O, j] of Object.entries(g[0])) {
            const S = Object.hasOwn(t, O) ? t[O] : C(j) ? j.default : j;
            if (!["number", "string", "boolean"].includes(typeof S))
              return h("params default");
            m[O] = S, k[O] = S;
          }
          return k;
        }
        case "Promise.all":
          return g[0];
        case "Promise.resolve":
          return g[0];
        case "assembly":
          return new Or(typeof g[0] == "string" ? g[0] : "model");
        case "box": {
          const [k, O, j] = g.slice(0, 3).map(D);
          (k === 0 || O === 0 || j === 0) && A(p("Expected nonzero kernelCAD box dimensions"));
          const S = g[4] === void 0 ? void 0 : ce(g[4], ["faceLabels"], "box").faceLabels, J = `box(${Se(Math.abs(k))}, ${Se(Math.abs(O))}, ${Se(Math.abs(j))})`, Y = [k, O, j], Q = g[3] === !0 ? { min: Y.map((ne) => -Math.abs(ne) / 2), max: Y.map((ne) => Math.abs(ne) / 2) } : { min: Y.map((ne) => Math.min(0, ne)), max: Y.map((ne) => Math.max(0, ne)) }, oe = ie(g[3] === !0 ? J : `move(${at([k / 2, O / 2, j / 2])}, ${J})`, void 0, void 0, Q);
          return d.push(Th(Q.min, Q.max, oe.source)), Mt(oe.source, S), oe;
        }
        case "cylinder": {
          const k = D(g[0]), O = D(g[1]);
          (k <= 0 || O <= 0) && A(p("Expected positive kernelCAD cylinder dimensions")), C(g[2]) && h("cylinder options in the segments argument");
          const j = g[3] === void 0 ? void 0 : ce(g[3], ["faceLabels"], "cylinder").faceLabels, S = ie(`move([0, 0, ${Se(k / 2)}], cylinder(${Se(O)}, ${Se(k)}))`, void 0, void 0, { min: [-O, -O, 0], max: [O, O, k] });
          return Mt(S.source, j), d.push({ origin: S.source, labels: [["top", k, 1], ["bottom", 0, -1]].map(([J, Y, Q]) => ({ owners: [], slot: `side:${J}`, patch: { kind: "plane", origin: [0, 0, Y], normal: [0, 0, Q] } })) }), S;
        }
        case "sphere": {
          const k = D(g[0]);
          return k <= 0 && A(p("Expected a positive kernelCAD sphere radius")), ie(`sphere(${Se(k)}, ${it.defaultSegments})`);
        }
        case "torus": {
          const k = D(g[0]), O = D(g[1]);
          return (k <= O || O <= 0) && A(p("Expected a kernelCAD torus with a positive tube inside its ring")), g[2] === void 0 ? ie(`torus(${Se(k)}, ${Se(O)})`) : ie(`revolve(${R(new ft([In(k, 0, O, ue(g[2]))]))}, 360)`);
        }
        case "extrudePolygon": {
          const k = W(g[0]).map((j) => X(j, 2)), O = D(g[1]);
          return kt(new ft([k]), O, g[2], "extrudePolygon");
        }
        case "extrudeRect": {
          const [k, O, j] = g.slice(0, 3).map(D);
          return kt(new ft([], void 0, `rectangle2d(${Se(k)}, ${Se(O)}, true)`), j, g[3], "extrudeRect");
        }
        case "extrudeCircle": {
          const [k, O] = g.slice(0, 2).map(D);
          return kt(new ft([], void 0, `circle2d(${Se(k)}, ${it.defaultSegments})`), O, g[2], "extrudeCircle");
        }
        case "sheetMetal":
          return ql(g);
        case "path":
          return new io();
        case "union": {
          const k = g.flat().map(le);
          return k.length || A(p("Expected kernelCAD solid geometry")), k.length === 1 ? k[0] : wt(new dt("Shape.union", k[0]), k.slice(1));
        }
        case "dfmSpec":
        case "setCameraTarget":
        case "setCameraDistance":
        case "setRenderEnvironment":
        case "animationView":
          a.add(p`Ignored kernelCAD metadata ${I}()`);
          return;
        case "spurGear": {
          const k = ce(g[0], ["module", "teeth", "faceWidth", "bore", "backlash", "pressureAngle", "faceLabels"], "spurGear"), O = D(k.faceWidth), j = D(k.bore ?? 0), S = `spurGear2d(${Se(D(k.module))}, ${Se(D(k.teeth))}, ${Se(D(k.pressureAngle ?? 20))}, ${Se(D(k.backlash ?? 0.05 * D(k.module)))})`;
          return O > 0 || A(p("Expected a positive kernelCAD extrusion depth")), ie(`extrudeProfile(${Se(O)}, ${j > 0 ? `subtract2d(${S}, circle2d(${Se(j / 2)}, ${it.defaultSegments}))` : S})`);
        }
        case "sketch.text": {
          if (typeof g[0] != "string" || !g[0].trim())
            return h("sketch.text content");
          const k = ce(g[1], ["size", "align", "position", "rotation"], "sketch.text"), O = D(k.size), j = k.align === void 0 ? "left" : String(k.align), [S, J] = k.position === void 0 ? [0, 0] : X(k.position, 2);
          return (O <= 0 || !["left", "center", "right"].includes(j)) && A(p("Invalid kernelCAD text size or alignment")), a.add(p("Text is drawn in CrispCAD’s own sans font; letter shapes and widths can differ from kernelCAD’s")), new ft([], void 0, `move2d(${Se(S)}, ${Se(J)}, rotate2d(${Se(D(k.rotation ?? 0))}, text2d(${JSON.stringify(g[0])}, ${Se(O)}, "sans", "${j}", "baseline", 1, 8)))`);
        }
        case "rib": {
          const k = le(g[0]), O = W(g[1]).map((Y) => X(Y, 2)), j = ce(g[2], ["thickness", "height", "startZ"], "rib"), S = D(j.startZ ?? 0);
          (O.length < 2 || !(D(j.thickness) > 0 && D(j.height) > 0)) && A(p("Invalid kernelCAD rib"));
          const J = Ih(O, D(j.thickness));
          return J ? wt(new dt("Shape.union", k), [ie(`move(${at([0, 0, S])}, extrudeProfile(${Se(D(j.height))}, ${R(new ft([J]))}))`)]) : h("rib with a bend too sharp to mitre");
        }
        // helix(): the rail points as the source builds them, remembered as a helix for sweep(rail, {spine:'helix'}).
        case "helix": {
          const k = ce(g[0], ["radius", "pitch", "turns", "axis", "pointsPerTurn", "startAngle"], "helix"), O = D(k.radius), j = D(k.pitch), S = D(k.turns), J = k.pointsPerTurn === void 0 ? 32 : D(k.pointsPerTurn), Y = k.startAngle === void 0 ? 0 : D(k.startAngle), Q = k.axis === void 0 ? "Z" : String(k.axis);
          if (O > 0 && j > 0 && S > 0 && J >= 1 || A(p("Expected a kernelCAD helix with positive radius, pitch and turns")), Q !== "Z")
            return h("helix axis other than Z");
          const oe = Math.round(S * J) + 1;
          if (oe > 4096)
            return h("helix with more than 4,096 rail points");
          const ne = Array.from({ length: oe }, (me, ke) => {
            const we = 2 * Math.PI * ke / J + Y;
            return [O * Math.cos(we), O * Math.sin(we), j * ke / J];
          });
          return fe.set(ne, { radius: O, pitch: j, turns: S, start: Y }), ne;
        }
        case "extrudeRoundedRect": {
          const [k, O, j, S] = g.slice(0, 4).map(D), J = ce(g[4], ["axis", "twistAngle", "faceLabels"], "extrudeRoundedRect"), Y = J.axis === void 0 ? "z" : J.axis;
          if (J.twistAngle !== void 0 && D(J.twistAngle) !== 0 && h("extrudeRoundedRect twistAngle"), Y !== "x" && Y !== "y" && Y !== "z")
            return h(`extrudeRoundedRect axis ${String(Y)}`);
          (k <= 0 || O <= 0 || S <= 0 || j < 0) && A(p("Invalid kernelCAD rounded rectangle"));
          const Q = Math.min(j, Math.min(k, O) / 2 * 0.9999), oe = Q === 0 ? `extrudeProfile(${Se(S)}, rectangle2d(${Se(k)}, ${Se(O)}, true))` : `extrudeProfile(${Se(S)}, offset2d(${Se(Q)}, 1, ${it.defaultSegments}, rectangle2d(${Se(k - 2 * Q)}, ${Se(O - 2 * Q)}, true)))`;
          return ie(Y === "z" ? oe : Y === "x" ? `axisRotate([1, 1, 1], 120, ${oe})` : `axisRotate([1, 0, 0], -90, ${oe})`);
        }
        // Mask prisms: a polygon extruded by the span between two bounds, then turned onto its view.
        case "prismSide":
        case "prismSideY":
        case "prismFront":
        case "prismPlan": {
          const k = W(g[0]).map((Q) => X(Q, 2));
          k.length < 3 && A(p("kernelCAD path needs at least three points"));
          const O = I === "prismSide" ? g[1] === void 0 ? 1200 : D(g[1]) : 0, [j, S] = I === "prismSide" ? [-O, O] : [D(g[1]), D(g[2])];
          S - j > 0 || A(p("Expected a positive kernelCAD extrusion depth"));
          const J = ie(`extrudeProfile(${Se(S - j)}, ${R(new ft([k]))})`);
          if (I === "prismPlan")
            return ie(`move(${at([0, 0, j])}, ${J.source})`);
          const Y = pe(J, [1, 0, 0], 90);
          return ie(I === "prismFront" ? `move(${at([j, 0, 0])}, ${pe(Y, [0, 0, 1], 90).source})` : `move(${at([0, S, 0])}, ${Y.source})`);
        }
        case "filletPolygon": {
          const k = W(g[0]).map((J) => X(J, 2)), O = D(g[1]), j = ce(g[2], ["segments"], "filletPolygon"), S = j.segments === void 0 ? 8 : Math.max(1, Math.min(64, Math.round(D(j.segments))));
          return O < 0 && A(p("Invalid kernelCAD fillet radius")), de(k, O, S);
        }
      }
      if (v instanceof io) {
        const k = v.contours, O = () => {
          const j = k.at(-1);
          return j?.length || A(p("kernelCAD path needs moveTo first")), v.starts.at(-1).push(j.length - 1), j;
        };
        switch (I) {
          case "PathBuilder.moveTo":
            return k.push([[D(g[0]), D(g[1])]]), v.starts.push([]), v.tangent = void 0, v;
          case "PathBuilder.lineTo": {
            const j = O(), S = j.at(-1), J = [D(g[0]), D(g[1])];
            return Math.hypot(J[0] - S[0], J[1] - S[1]) > 1e-12 && (v.tangent = [J[0] - S[0], J[1] - S[1]]), j.push(J), v;
          }
          case "PathBuilder.threePointsArc": {
            const j = O(), S = j.at(-1), J = [D(g[0]), D(g[1])], Y = [D(g[2]), D(g[3])];
            j.push(...ve(S, J, Y));
            const Q = [J[0] - S[0], J[1] - S[1]], oe = [Y[0] - S[0], Y[1] - S[1]], ne = [J[0] - Y[0], J[1] - Y[1]], me = Math.atan2(oe[0] * ne[1] - oe[1] * ne[0], oe[0] * ne[0] + oe[1] * ne[1]), ke = Math.cos(me), we = Math.sin(me);
            return v.tangent = [Q[0] * ke - Q[1] * we, Q[0] * we + Q[1] * ke], v;
          }
          case "PathBuilder.spline":
          case "PathBuilder.nurbsSegment":
          case "PathBuilder.smoothSpline": {
            const j = O(), S = j.at(-1), J = I.slice(12), Y = (ne) => ne === void 0 ? void 0 : X(ne, 2);
            let Q, oe;
            if (J === "smoothSpline") {
              const ne = ce(g[2], ["startTangent", "endTangent"], J), me = [D(g[0]), D(g[1])], ke = Math.hypot(me[0] - S[0], me[1] - S[1]) / 4, we = (Je) => {
                const Te = Math.hypot(Je[0], Je[1]);
                return Te > 1e-9 ? Je.map((Ye) => Ye / Te) : A(p("Transform axis must be nonzero"));
              }, Ie = we(Y(ne.startTangent) ?? v.tangent ?? [1, 0]), De = we(Y(ne.endTangent) ?? [1, 0]);
              ke < 1e-9 && A(p("A kernelCAD arc needs two different end points")), Q = Xh(S, [S[0] + Ie[0] * ke, S[1] + Ie[1] * ke], [me[0] - De[0] * ke, me[1] - De[1] * ke], me), oe = De;
            } else {
              const ne = W(g[0]).map((we) => X(we, 2)), me = ce(g[1], J === "spline" ? ["startTangent", "endTangent", "tension"] : ["degree", "weights", "knots"], `path.${J}`);
              (!ne.length || Math.hypot(ne[0][0] - S[0], ne[0][1] - S[1]) > 1e-6) && A(p("A kernelCAD spline must start where the path is")), ne.length > 512 && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit");
              const ke = (we) => we === void 0 ? void 0 : W(we).map(D);
              Q = J === "spline" ? Gh(ne, Y(me.startTangent), Y(me.endTangent)) : Wh(ne, me.degree === void 0 ? 3 : D(me.degree), ke(me.weights), ke(me.knots));
            }
            return Q ? (j.push(...Hh(Q)), v.tangent = oe, v) : h(`path.${J} with these points`);
          }
          case "PathBuilder.sagittaArc":
          case "PathBuilder.bulgeArc":
          case "PathBuilder.radiusArc":
          case "PathBuilder.tangentArc":
          case "PathBuilder.bezierTo":
          case "PathBuilder.quadraticTo":
          case "PathBuilder.ellipseArc": {
            const j = O(), S = j.at(-1), J = I.slice(12);
            let Y;
            if (J === "bezierTo" || J === "quadraticTo")
              Y = vh([S, ...g.slice(0, J === "bezierTo" ? 3 : 2).map((Q) => X(Q, 2))]);
            else {
              const Q = [D(g[0]), D(g[1])];
              if (Math.hypot(Q[0] - S[0], Q[1] - S[1]) < 1e-9 && A(p("A kernelCAD arc needs two different end points")), J === "tangentArc")
                v.tangent || A(p("kernelCAD tangentArc needs a segment before it")), Y = $h(S, Q, v.tangent);
              else if (J === "ellipseArc") {
                const oe = ce(g[4], ["rotationDeg", "largeArc", "clockwise"], "ellipseArc"), ne = D(g[2]), me = D(g[3]);
                (ne <= 0 || me <= 0) && A(p("Expected positive kernelCAD ellipse radii")), Y = Eh(S, Q, ne, me, D(oe.rotationDeg ?? 0), oe.largeArc === !0, oe.clockwise === !0);
              } else
                Y = J === "sagittaArc" ? ai(S, Q, D(g[2])) : J === "bulgeArc" ? Mh(S, Q, D(g[2])) : kh(S, Q, D(g[2]));
              if (!Y)
                return A(p("The radius of a kernelCAD radiusArc is smaller than half its chord"));
            }
            return j.push(...Y.points), v.tangent = Y.tangent, v;
          }
          case "PathBuilder.ellipse": {
            const [j, S, J, Y] = g.slice(0, 4).map(D), Q = ce(g[4], ["rotationDeg"], "ellipse");
            return (J <= 0 || Y <= 0) && A(p("Expected positive kernelCAD ellipse radii")), new ft([Sh(j, S, J, Y, D(Q.rotationDeg ?? 0), it.defaultSegments)]);
          }
          case "PathBuilder.slot": {
            const j = ce(g[2], ["width", "centerDistance", "length", "angleDeg"], "slot"), S = D(j.width);
            j.length === void 0 == (j.centerDistance === void 0) && A(p("A kernelCAD slot takes either centerDistance or length"));
            const J = j.length === void 0 ? D(j.centerDistance) : D(j.length) - S;
            return S > 0 && J > 0 || A(p("Expected a kernelCAD slot longer than it is wide")), new ft([Ah(D(g[0]), D(g[1]), S, J, D(j.angleDeg ?? 0))]);
          }
          case "PathBuilder.label": {
            const j = k.at(-1), S = v.starts.at(-1)?.at(-1), J = S === void 0 ? void 0 : j?.[S], Y = j?.at(-1);
            return typeof g[0] == "string" && J && Y && v.labels.push({ name: g[0], from: [...J], to: [...Y] }), v;
          }
          case "PathBuilder.close": {
            const j = k.map((S, J) => {
              const Y = S.slice(), Q = v.starts[J].slice();
              return Y.length > 1 && Math.hypot(Y[0][0] - Y.at(-1)[0], Y[0][1] - Y.at(-1)[1]) < 1e-9 ? Y.pop() : Q.push(Y.length - 1), Y.length < 3 && A(p("kernelCAD path needs at least three points")), Q.length < Y.length && U.set(Y, Q), Y;
            });
            return j.length || A(p("kernelCAD path needs moveTo first")), new ft(j, void 0, void 0, [...v.labels]);
          }
          case "PathBuilder.circle": {
            const [j, S, J] = g.slice(0, 3).map(D);
            return J <= 0 && A(p("Expected a positive kernelCAD circle radius")), new ft([In(j, S, J, ue(g[3]))], g[3] === void 0 ? { cx: j, cy: S, r: J } : void 0);
          }
        }
        return h(I.replace("PathBuilder.", "path."));
      }
      if (v instanceof ft) {
        switch (I) {
          // A sweep along an exact helix is a screw motion of the section (the source places it, then turns it
          // about Z while it rises pitch per turn). A transverse section (in XY, origin on the axis) is a twisted
          // extrusion; an axial one (x radial from the helix start point, y along the axis) is written as the
          // swept polyhedron, in pieces within the polyhedron limits.
          case "Sketch.sweep": {
            const k = ce(g[1], ["spine", "section", "bendRadius", "transitionMode", "frenet", "faceLabels"], "sweep"), O = Array.isArray(g[0]) ? fe.get(g[0]) : void 0;
            if (k.spine !== "helix" || !O)
              return Ve(v, g[0], k);
            const j = k.section === void 0 ? "axial" : String(k.section), S = O.pitch * O.turns, J = O.start * 180 / Math.PI;
            if (j === "transverse")
              return ie(`axisRotate([0, 0, 1], ${Se(J)}, extrudeProfile(${Se(S)}, ${R(v)}, ${Se(360 * O.turns)}, ${Math.min(4096, Math.max(1, Math.ceil(O.turns * 360)))}))`);
            j !== "axial" && A(p("Expected a kernelCAD sweep section of axial or transverse"));
            const Y = v.ring ? [In(0, 0, v.ring.outer, 10), In(0, 0, v.ring.inner, 10)] : v.circle ? [In(v.circle.cx, v.circle.cy, v.circle.r, 12)] : v.expression ? [] : v.contours;
            return !Y.length || Y.some((Q) => Q.length < 3 || Q.length > 64) ? h("axial helix sweep of a profile with over 64 points or boolean expression") : ie(xe(Y, O));
          }
          case "Sketch.extrude":
            return kt(v, D(g[0]), g[1], "extrude");
          case "Sketch.translate": {
            const k = D(g[0]), O = D(g[1]);
            return We(v, (j) => [j[0] + k, j[1] + O], (j) => `move2d(${Se(k)}, ${Se(O)}, ${j})`, (j) => ({ ...j, cx: j.cx + k, cy: j.cy + O }));
          }
          case "Sketch.rotate": {
            const k = D(g[0]), [O, j] = g[1] === void 0 ? [0, 0] : X(g[1], 2), S = Math.cos(k * Math.PI / 180), J = Math.sin(k * Math.PI / 180), Y = (Q, oe) => [O + (Q - O) * S - (oe - j) * J, j + (Q - O) * J + (oe - j) * S];
            return We(v, (Q) => Y(Q[0], Q[1]), (Q) => `move2d(${Se(O)}, ${Se(j)}, rotate2d(${Se(k)}, move2d(${Se(-O)}, ${Se(-j)}, ${Q})))`, (Q) => {
              const [oe, ne] = Y(Q.cx, Q.cy);
              return { ...Q, cx: oe, cy: ne };
            });
          }
          case "Sketch.scale": {
            const k = D(g[0]), [O, j] = g[1] === void 0 ? [0, 0] : X(g[1], 2);
            return k <= 0 && A(p("Expected a positive kernelCAD scale")), We(v, (S) => [O + (S[0] - O) * k, j + (S[1] - j) * k], (S) => `move2d(${Se(O * (1 - k))}, ${Se(j * (1 - k))}, scale2d(${Se(k)}, ${Se(k)}, ${S}))`, (S) => ({ cx: O + (S.cx - O) * k, cy: j + (S.cy - j) * k, r: S.r * k }));
          }
          case "Sketch.reflect": {
            const k = typeof g[0] == "string" ? { axis: g[0], offset: 0 } : C(g[0]) ? g[0] : B(), O = k.axis, j = D(k.offset ?? 0);
            if (O !== "x" && O !== "y")
              return h("sketch.reflect axis");
            const S = O === "y";
            return We(v, (J) => S ? [2 * j - J[0], J[1]] : [J[0], 2 * j - J[1]], (J) => `move2d(${S ? Se(2 * j) : 0}, ${S ? 0 : Se(2 * j)}, scale2d(${S ? -1 : 1}, ${S ? 1 : -1}, ${J}))`, (J) => S ? { ...J, cx: 2 * j - J.cx } : { ...J, cy: 2 * j - J.cy });
          }
          case "Sketch.offset": {
            const k = D(g[0]), O = ce(g[1], ["corners"], "offset"), j = O.corners === void 0 ? "round" : O.corners;
            if (j !== "round" && j !== "sharp")
              return h("offset corners");
            if (k === 0)
              return v;
            if (v.circle) {
              v.circle.r + k <= 0 && A(p("The kernelCAD offset leaves nothing of the profile"));
              const S = { ...v.circle, r: v.circle.r + k };
              return new ft([In(S.cx, S.cy, S.r, it.defaultSegments)], S);
            }
            return new ft([], void 0, `offset2d(${Se(k)}, ${j === "round" ? 1 : 0}, ${it.defaultSegments}, ${R(v)})`);
          }
          case "Sketch.union":
          case "Sketch.subtract":
          case "Sketch.intersect": {
            const k = g.flat();
            if (!k.length || !k.every((Y) => Y instanceof ft))
              return h(`${I.slice(7)} of something other than sketches`);
            const O = (Y) => Y.circle && Math.hypot(Y.circle.cx, Y.circle.cy) < 1e-9 ? Y.circle.r : 0, [j, S] = [v, k[0]].map(O), J = I === "Sketch.subtract" && k.length === 1 && S > 0 && j > S ? { outer: j, inner: S } : void 0;
            return new ft([], void 0, `${I.slice(7)}2d(${[v, ...k].map(R).join(", ")})`, [], J);
          }
          case "Sketch.revolve": {
            const k = ce(g[0], ["angleDeg", "symmetric", "axis", "faceLabels"], "revolve"), O = k.angleDeg === void 0 ? 360 : D(k.angleDeg), j = `revolve(${R(v)}, ${Se(O)}, ${it.defaultSegments})`;
            if (k.axis !== void 0) {
              const S = ce(k.axis, ["through", "direction"], "revolve axis"), [J, Y] = X(S.through ?? [0, 0], 2), Q = X(S.direction, 2), oe = Math.hypot(Q[0], Q[1]);
              if (O !== 360 || oe < 1e-12)
                return h("part turn about a given axis");
              const [ne, me] = [Q[0] / oe, Q[1] / oe];
              if (v.expression || !v.contours.length)
                return h("revolve of a combined profile about a given axis");
              const ke = v.contours.flat().map(([Ie, De]) => (Ie - J) * me - (De - Y) * ne), we = Math.min(...ke) < -1e-9 ? -1 : 1;
              return we < 0 && Math.max(...ke) > 1e-9 ? h("revolve of a profile that crosses its axis") : ie(`affine([${[we * me, 0, ne, J, -we * ne, 0, me, Y, 0, -we, 0, 0].map(Se).join(", ")}], revolve(affine2d(${[we * me, -we * ne, -we * (J * me - Y * ne), ne, me, -(J * ne + Y * me)].map(Se).join(", ")}, ${R(v)}), 360, ${it.defaultSegments}))`);
            }
            return ie(k.symmetric === !0 && O !== 360 ? `axisRotate([0, 0, 1], ${Se(-O / 2)}, ${j})` : j);
          }
          case "Sketch.loft": {
            const k = Array.isArray(g[0]) ? g[0] : [g[0]], O = ce(g[1], ["spacing", "planes", "ruled", "startPoint", "endPoint", "twistCenter"], "loft"), j = O.spacing === void 0 ? 10 : D(O.spacing), S = [v, ...k];
            if (S.length === 2 && O.planes === void 0 && O.startPoint === void 0 && O.endPoint === void 0 && S.every((Ee) => Ee instanceof ft && Ee.ring)) {
              const [Ee, Ce] = S.map((Pe) => Pe.ring), ze = (Pe, Xe) => `frustum(${Se(Pe)}, ${Se(Xe)}, ${Se(j)})`;
              return ie(`move([0, 0, ${Se(j / 2)}], subtract(${ze(Ee.outer, Ce.outer)}, ${ze(Ee.inner, Ce.inner)}))`);
            }
            if (!S.every((Ee) => Ee instanceof ft && Ee.contours.length === 1))
              return h("loft sections");
            let J = S.map(() => 0);
            const Y = O.twistCenter === void 0 ? [0, 0] : X(O.twistCenter, 2), Q = ([Ee, Ce], ze) => {
              if (!ze)
                return [Ee, Ce];
              const Pe = ze * Math.PI / 180, Xe = Math.cos(Pe), lt = Math.sin(Pe), Yt = Ee - Y[0], wn = Ce - Y[1];
              return [Y[0] + Yt * Xe - wn * lt, Y[1] + Yt * lt + wn * Xe];
            };
            let oe = "XY", ne = S.map((Ee, Ce) => [0, 0, Ce * j]);
            if (O.planes !== void 0) {
              const Ee = W(O.planes).map((Ce) => !C(Ce) || !["XY", "YZ", "XZ"].includes(Ce.plane) || Object.keys(Ce).some((ze) => !["plane", "origin", "rotationDeg"].includes(ze)) ? h("loft plane options") : { plane: Ce.plane, origin: Ce.origin === void 0 ? [0, 0, 0] : X(Ce.origin), turn: Ce.rotationDeg === void 0 ? 0 : D(Ce.rotationDeg) });
              if (Ee.length === S.length ? J = Ee.map((Ce) => Ce.turn) : Ee.length === S.length - 1 && (J = [0, ...Ee.map((Ce) => Ce.turn)]), new Set(Ee.map((Ce) => Ce.plane)).size > 1)
                return h("loft through planes of different orientations");
              if (oe = Ee[0]?.plane ?? "XY", Ee.length === S.length)
                ne = Ee.map((Ce) => Ce.origin);
              else if (Ee.length === S.length - 1)
                ne = [[0, 0, 0], ...Ee.map((Ce) => Ce.origin)];
              else
                return h("loft plane count");
            }
            const me = (Ee, Ce, [ze, Pe, Xe]) => oe === "XY" ? [Ee + ze, Ce + Pe, Xe] : oe === "YZ" ? [Ee + Pe, Ce + Xe, ze] : [Ee + ze, Ce + Xe, -Pe], ke = (Ee) => oe === "XY" ? Ee : oe === "YZ" ? `axisRotate([1, 1, 1], 120, ${Ee})` : `axisRotate([1, 0, 0], 90, ${Ee})`;
            let we = S.map((Ee, Ce) => Ee.contours[0].map((ze) => {
              const [Pe, Xe] = Q(ze, J[Ce]);
              return me(Pe, Xe, ne[Ce]);
            }));
            const Ie = S.map((Ee) => U.get(Ee.contours[0]));
            let De = !1;
            const Je = S.map((Ee) => !!Ee.circle);
            if (Ie.some(Boolean) || Je.some(Boolean) && !Je.every(Boolean)) {
              const Ee = we.map((Ce, ze) => Je[ze] ? [0] : Ie[ze] ?? Ce.map((Pe, Xe) => Xe));
              if (Ee.every((Ce) => Ce.length === Ee[0].length))
                Ee[0].length > 1 && (we = Ae(we, Ee), De = !0);
              else {
                const Ce = Ne(we, Ee);
                Ce && (we = Ae(Ce.rings, Ce.starts, Ce.at, we.map((ze) => ze.length)), De = !0);
              }
            }
            const Te = O.ruled !== !0 && S.length > 2, Ye = we.map((Ee) => Ee[0][2]), et = Ye.every((Ee, Ce) => Ce === 0 || Ee > Ye[Ce - 1]) || Ye.every((Ee, Ce) => Ce === 0 || Ee < Ye[Ce - 1]);
            if (O.startPoint !== void 0 || O.endPoint !== void 0 || !et) {
              if (Te)
                return h("smooth loft with point ends or sections out of order");
              const Ee = [O.startPoint, O.endPoint].map((Ce) => {
                if (Ce === void 0)
                  return;
                const [ze, Pe, Xe] = X(Ce);
                return oe === "XY" ? [ze, Pe, Xe] : oe === "YZ" ? [Pe, Xe, ze] : [ze, Xe, -Pe];
              });
              return ie(ke(_e(we, Ee[0], Ee[1])));
            }
            if (De)
              return ie(ke(`${Te ? "smoothLoft" : "loft"}([${we.map((Ee) => `[${Ee.map((Ce) => at(Ce)).join(", ")}]`).join(", ")}])`));
            if (new Set(we.map((Ee) => Ee.length)).size !== 1) {
              const Ee = Ya(we);
              return Ee ? (we = Ee.map((Ce) => Ce.map((ze) => [...ze])), ie(ke(`${Te ? "smoothLoft" : "loft"}([${we.map((Ce) => `[${Ce.map((ze) => at(ze)).join(", ")}]`).join(", ")}])`))) : h("loft sections with different point counts that the polar rule cannot match");
            }
            const Ue = we.map((Ee) => Ee.map((Ce) => Ce.map((ze) => Number(Se(ze))))), Ge = JSON.stringify(xa(we)) !== JSON.stringify(xa(Ue));
            return ie(ke(`${Te ? "smoothLoft" : "loft"}([${we.map((Ee) => `[${Ee.map((Ce) => Ge ? `[${Ce.map(jr).join(", ")}]` : at(Ce)).join(", ")}]`).join(", ")}], {pairing: "closest"})`));
          }
        }
        return h(I.replace("Sketch.", "sketch."));
      }
      if (v instanceof Mn) {
        switch (I) {
          case "Shape.translate": {
            const k = Array.isArray(g[0]) ? X(g[0]) : [0, 1, 2].map((O) => D(g[O] ?? 0));
            return ie(`move(${at(k)}, ${v.source})`, v.color, void 0, v.frame && { min: v.frame.min.map((O, j) => O + k[j]), max: v.frame.max.map((O, j) => O + k[j]) });
          }
          case "Shape.rotate":
            return pe(v, X(g[0]), ae(g[1]), g[2]);
          case "Shape.rotateX":
            return pe(v, [1, 0, 0], ae(g[0]), g[1]);
          case "Shape.rotateY":
            return pe(v, [0, 1, 0], ae(g[0]), g[1]);
          case "Shape.rotateZ":
            return pe(v, [0, 0, 1], ae(g[0]), g[1]);
          case "Shape.alongAxis": {
            const k = X(g[0]), O = Math.hypot(...k);
            O < 1e-12 && A(p("Transform axis must be nonzero"));
            const [j, S, J] = k.map((Y) => Y / O);
            return J > 1 - 1e-12 ? v : J < -1 + 1e-12 ? pe(v, [1, 0, 0], 180) : pe(v, [-S, j, 0], Math.acos(J) * 180 / Math.PI);
          }
          case "Shape.scale": {
            const k = Array.isArray(g[0]) ? X(g[0]) : g.length >= 3 ? g.slice(0, 3).map(D) : Array(3).fill(D(g[0]));
            return k.every((O) => O === 1) ? v : ie(`scale(${at(k)}, ${v.source})`, v.color);
          }
          case "Shape.color":
            return typeof g[0] != "string" ? h("color value") : ie(v.source, g[0], v.op, v.frame);
          case "Shape.union":
          case "Shape.subtract":
          case "Shape.intersect": {
            const k = g.flat().map(le);
            if (!k.length)
              return v;
            const O = I.slice(6);
            if (O === "intersect")
              return ie(`intersect(${[v, ...k].map((Y) => Y.source).join(", ")})`, v.color);
            const j = v.op?.kind === O ? v.op.items : [v.source], S = k.flatMap((Y) => O === "union" && Y.op?.kind === "union" ? Y.op.items : [Y.source]), J = [...j, ...S];
            return ie(`${O}(${J.join(", ")})`, v.color, { kind: O, items: J });
          }
          case "Shape.hole":
          case "Shape.holes":
          case "Shape.threadedHole": {
            const k = I.slice(6), O = On(v, g[0]), j = ["diameter", "depth", "name", "counterbore", "countersink", "drillPoint", "thread", "upToFace", "enabled"], S = ce(g[1], I === "Shape.hole" ? ["u", "v", "at", ...j] : I === "Shape.holes" ? ["positions", ...j] : ["u", "v", "spec", "depth", "name", "modeled"], k), J = k === "holes" ? "holes" : "hole", Y = [`${J}${++$[J]}`, ...typeof S.name == "string" ? [S.name] : []];
            if (S.enabled === !1)
              return v;
            if (S.enabled !== void 0 && S.enabled !== !0)
              return h(`${k} option enabled`);
            const Q = I === "Shape.holes" ? W(S.positions).map((Pe) => C(Pe) ? [D(Pe.u ?? 0), D(Pe.v ?? 0)] : h("holes position")) : [[D(S.u ?? 0), D(S.v ?? 0)]];
            let oe;
            if (I === "Shape.threadedHole" || S.thread !== void 0 && S.thread !== !1) {
              const Pe = I === "Shape.threadedHole" ? /^M(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?$/.exec(String(S.spec)) : null, Xe = C(S.thread) ? S.thread : B();
              if (I === "Shape.threadedHole" && !Pe)
                return h(`thread ${String(S.spec)}`);
              if (S.modeled === !0 || Xe.modeled === !0)
                return h("modelled thread in a hole");
              oe = Pe ? Number(Pe[1]) : D(S.diameter);
              const lt = fd[`M${oe}`]?.pitch, Yt = Pe?.[2] ? Number(Pe[2]) : Xe.pitch === void 0 ? lt : D(Xe.pitch);
              if (!Yt)
                return h(`thread pitch of M${oe}`);
              oe -= 1.0825 * Yt, a.add(p("Tapped holes are drilled to the thread’s minor diameter; the thread itself is not modelled"));
            } else
              oe = D(S.diameter);
            oe > 0 || A(p("Expected a positive kernelCAD hole diameter"));
            const ne = S.upToFace === void 0 && (S.depth === void 0 || S.depth === "through"), me = ne || S.upToFace !== void 0 ? void 0 : D(S.depth);
            me !== void 0 && !(me > 0) && A(p("Expected a positive kernelCAD hole depth"));
            const ke = { diameter: oe };
            if (S.counterbore !== void 0) {
              const Pe = ce(S.counterbore, ["diameter", "depth"], "counterbore"), Xe = D(Pe.diameter), lt = D(Pe.depth);
              Xe > oe && lt > 0 || A(p("A kernelCAD counterbore must be wider than its hole")), ke.counterbore = { diameter: Xe, depth: lt };
            }
            if (S.countersink !== void 0) {
              const Pe = ce(S.countersink, ["diameter", "angleDeg"], "countersink"), Xe = D(Pe.diameter), lt = Math.tan(D(Pe.angleDeg ?? 90) * Math.PI / 360);
              Xe > oe && lt > 0 || A(p("A kernelCAD countersink must be wider than its hole")), ke.countersink = { diameter: Xe, slope: lt };
            }
            if (S.drillPoint !== void 0 && S.drillPoint !== !1) {
              me === void 0 && A(p("A kernelCAD drill point needs a numeric depth"));
              const Pe = S.drillPoint === !0 ? B() : ce(S.drillPoint, ["angleDeg"], "drillPoint");
              ke.tip = oe / 2 / Math.tan(D(Pe.angleDeg ?? 118) * Math.PI / 360);
            }
            if (nn(v, k, g[0], !!O && S.at === void 0 && S.upToFace === void 0)) {
              const Pe = S.at === void 0 ? void 0 : C(S.at) ? (() => {
                const Xe = ce(S.at, ["angleDeg", "z"], "hole at");
                return { angle: D(Xe.angleDeg), z: D(Xe.z) };
              })() : X(S.at);
              return yi(v, { face: Vt(g[0], k), owners: Y, hole: ke, ...Pe ? { at: Pe } : { positions: Q }, ...me !== void 0 ? { depth: me } : {}, ...S.upToFace === void 0 ? {} : { upTo: Vt(S.upToFace, k) } });
            }
            const { frame: we, n: Ie, sign: De, ua: Je, va: Te } = O, Ye = we.max[Ie] - we.min[Ie], et = me ?? Ye, Ue = Math.min(et, Ye), Ge = _h(ke, Ue, 1, et >= Ye ? 1 : 0), Ee = [0, 0, 0];
            Ee[Ie] = -De;
            const Ce = Q.flatMap(([Pe, Xe]) => {
              const lt = [0, 0, 0];
              lt[Je] = (we.min[Je] + we.max[Je]) / 2 + Pe, lt[Te] = (we.min[Te] + we.max[Te]) / 2 + Xe, lt[Ie] = De > 0 ? we.max[Ie] : we.min[Ie], (lt[Je] < we.min[Je] || lt[Je] > we.max[Je] || lt[Te] < we.min[Te] || lt[Te] > we.max[Te]) && A(p("kernelCAD hole centre lies off its face"));
              const Yt = Ge.map((wn) => `move(${at(lt)}, ${qr(Ie, De, wn)})`);
              return d.push({ origin: Yt[0], labels: Ph(ke, Y, lt, Ee, Ue, et >= Ye) }), Yt;
            }), ze = [...v.op?.kind === "subtract" ? v.op.items : [v.source], ...Ce];
            return ie(`subtract(${ze.join(", ")})`, v.color, { kind: "subtract", items: ze }, we);
          }
          case "Shape.cutout":
          case "Shape.pad": {
            const k = I === "Shape.pad", O = I.slice(6), j = g[0], S = ce(g[1], ["face", "depth", "name", "enabled", "upToFace"], O);
            if (!(j instanceof ft))
              return h(`${O} of something other than a closed profile`);
            const J = k ? [] : [`cutout${++$.cutout}`, ...typeof S.name == "string" ? [S.name] : []];
            if (S.enabled === !1)
              return v;
            if (S.enabled !== void 0 && S.enabled !== !0)
              return h(`${O} option enabled`);
            const Y = On(v, S.face), Q = !k && S.upToFace === void 0 && (S.depth === void 0 || S.depth === "through"), oe = Q || S.upToFace !== void 0 ? void 0 : D(S.depth);
            if (oe !== void 0 && !(oe > 0) && A(p("Expected a positive kernelCAD hole depth")), nn(v, O, S.face, !!Y && S.upToFace === void 0))
              return yi(v, { face: Vt(S.face, O), owners: J, profile: R(j), outlines: j.expression ? [] : j.contours, ...k ? { pad: k } : {}, ...oe !== void 0 ? { depth: oe } : {}, ...S.upToFace === void 0 ? {} : { upTo: Vt(S.upToFace, O) } });
            const { frame: ne, n: me, sign: ke, ua: we, va: Ie } = Y, De = ne.max[me] - ne.min[me], Je = oe ?? De + 1, Te = [0, 0, 0];
            Te[we] = (ne.min[we] + ne.max[we]) / 2, Te[Ie] = (ne.min[Ie] + ne.max[Ie]) / 2, Te[me] = ke > 0 ? ne.max[me] : ne.min[me];
            const Ye = `extrudeProfile(${Se(Je + (k ? 0.01 : 1))}, ${R(j)})`, et = `move(${at(Te)}, ${qr(me, ke, `move(${at([0, 0, k ? -0.01 : -Je])}, ${Ye})`)})`;
            if (k)
              return ie(`union(${[...v.op?.kind === "union" ? v.op.items : [v.source], et].join(", ")})`, v.color);
            const Ue = [0, 0, 0];
            Ue[me] = ke;
            const { u: Ge } = Lh(Ue), Ee = [Ue[1] * Ge[2] - Ue[2] * Ge[1], Ue[2] * Ge[0] - Ue[0] * Ge[2], Ue[0] * Ge[1] - Ue[1] * Ge[0]];
            j.expression || d.push({ origin: et, labels: Rh(J, j.contours, Te, Ge, Ee, Ue.map((ze) => -ze), Math.min(Je, De), Je >= De) });
            const Ce = [...v.op?.kind === "subtract" ? v.op.items : [v.source], et];
            return ie(`subtract(${Ce.join(", ")})`, v.color, { kind: "subtract", items: Ce }, ne);
          }
          case "Shape.fillet":
          case "Shape.chamfer":
          case "Shape.shell":
          case "Shape.draft":
            return n.features ? Kl(v, I.slice(6), g) : h(I.replace("Shape.", "shape."));
          case "Shape.bend":
            return n.features ? Yl(v, g) : h("shape.bend");
          case "Shape.flattenPattern":
            return h("shape.flattenPattern (leave it out: sheetmetal flat unfolds the converted part)");
          case "Shape.finish": {
            const k = C(g[1]) ? g[1] : B();
            return a.add(p`Ignored kernelCAD metadata ${I.slice(6)}()`), typeof k.color == "string" ? ie(v.source, k.color, v.op, v.frame) : v;
          }
          case "Shape.mirror":
            return ie(`union(${v.source}, ${Fe(v, Qe(g[0], "mirror"))})`, v.color);
          case "Shape.reflect":
            return ie(Fe(v, Qe(g[0], "reflect")), v.color);
          case "Shape.patternLinear":
          case "Shape.patternGrid":
          case "Shape.patternCircular": {
            const k = [], O = (J) => k.push(J.every((Y) => Y === 0) ? v.source : `move(${at(J)}, ${v.source})`), j = (J) => {
              const Y = D(J);
              return (!Number.isInteger(Y) || Y < 1) && A(p("Expected a whole kernelCAD pattern count")), Y;
            }, S = (J) => {
              const Y = ce(J, ["count", "direction", "spacing"], "pattern"), Q = X(Y.direction), oe = D(Y.spacing);
              return { n: j(Y.count), step: Q.map((ne) => ne * oe) };
            };
            if (I === "Shape.patternLinear") {
              const { n: J, step: Y } = S(g[0]);
              for (let Q = 0; Q < J; Q++)
                O(Y.map((oe) => oe * Q));
            } else if (I === "Shape.patternGrid") {
              const J = ce(g[0], ["x", "y"], "patternGrid"), Y = S(J.x), Q = S(J.y);
              for (let oe = 0; oe < Y.n; oe++)
                for (let ne = 0; ne < Q.n; ne++)
                  O(Y.step.map((me, ke) => me * oe + Q.step[ke] * ne));
            } else {
              const J = ce(g[0], ["count", "axis", "angleDeg", "pivot"], "patternCircular"), Y = j(J.count), Q = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], "-X": [-1, 0, 0], "-Y": [0, -1, 0], "-Z": [0, 0, -1] }, oe = typeof J.axis == "string" ? Q[J.axis] ?? h("pattern axis") : X(J.axis), ne = D(J.angleDeg ?? 360);
              for (let me = 0; me < Y; me++)
                k.push(me ? pe(v, oe, ne / Y * me, J.pivot).source : v.source);
            }
            return k.length === 1 ? v : ie(`union(${k.join(", ")})`, v.color, { kind: "union", items: k });
          }
          // The half space of a plane as a block far larger than any part within the CAD Script limits.
          case "Shape.splitByPlane": {
            const k = X(g[0]), O = Math.hypot(...k), j = D(g[1]);
            O < 1e-12 && A(p("Transform axis must be nonzero"));
            const S = k.map((oe) => oe / O), J = 2e4, Y = ie(`move([0, 0, ${J / 2}], box(${J}, ${J}, ${J}))`), Q = `move(${at(S.map((oe) => oe * j / O))}, ${wt(new dt("Shape.alongAxis", Y), [S]).source})`;
            return [ie(`intersect(${v.source}, ${Q})`, v.color), ie(`subtract(${v.source}, ${Q})`, v.color)];
          }
          case "Shape.split": {
            const k = le(g[0]), O = ce(g[1], ["keep"], "split");
            return O.keep === "intersection" ? ie(`intersect(${v.source}, ${k.source})`, v.color) : O.keep === "a_only" ? ie(`subtract(${v.source}, ${k.source})`, v.color) : O.keep === "b_only" ? ie(`subtract(${k.source}, ${v.source})`, k.color) : h("shape.split that keeps all parts");
          }
          case "Shape.recenter": {
            const k = ce(g[0], ["x", "y", "z"], "recenter"), O = st(v, "shape.recenter");
            return wt(new dt("Shape.translate", v), ["x", "y", "z"].map((j, S) => k[j] === !1 ? 0 : -(O.min[S] + O.max[S]) / 2));
          }
          case "Shape.seatOnFloor": {
            const k = ce(g[0], ["center"], "seatOnFloor"), O = st(v, "shape.seatOnFloor"), j = k.center !== !1;
            return wt(new dt("Shape.translate", v), [j ? -(O.min[0] + O.max[0]) / 2 : 0, j ? -(O.min[1] + O.max[1]) / 2 : 0, -O.min[2]]);
          }
          case "Shape.boundingBox": {
            if (ce(g[0], ["exact"], "boundingBox").exact !== !0)
              return h("shape.boundingBox without { exact: true } (padded kernel bounds)");
            if (Dn.test(v.source))
              return h("shape.boundingBox after a fillet, chamfer, shell or draft");
            let O;
            try {
              O = Zt({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: ls(v.source) }).shape;
            } catch {
              return h("shape.boundingBox of a part over the CAD Script limits");
            }
            const j = Qs(O), S = (Q, oe, ne) => Q === void 0 ? new Kn(oe, ne) : Number(Se(Q)), J = (Q) => j.min.map((oe, ne) => oe === void 0 || j.max[ne] === void 0 ? new Kn(-1 / 0, 1 / 0) : Number(Se(Q(oe, j.max[ne])))), Y = B();
            return Y.min = j.min.map((Q, oe) => S(Q, j.limit.min[oe], 1 / 0)), Y.max = j.max.map((Q, oe) => S(Q, -1 / 0, j.limit.max[oe])), Y.size = J((Q, oe) => oe - Q), Y.center = J((Q, oe) => (Q + oe) / 2), Y;
          }
          case "Shape.name":
          case "Shape.label":
          case "Shape.material":
          case "Shape.tag":
          case "Shape.datum":
          case "Shape.tolerance":
          case "Shape.dimension":
            return a.add(p`Ignored kernelCAD metadata ${I.slice(6)}()`), v;
        }
        return h(I.replace("Shape.", "shape."));
      }
      const se = (k) => {
        switch (k.kind) {
          case "cylinder":
          case "cone": {
            const O = (k.from + k.to) / 2;
            return { origin: [k.origin[0] + k.axis[0] * O, k.origin[1] + k.axis[1] * O, k.origin[2] + k.axis[2] * O], axis: [k.axis[0], k.axis[1], k.axis[2]] };
          }
          case "disc":
          case "plane":
            return { origin: [k.origin[0], k.origin[1], k.origin[2]], axis: [k.normal[0], k.normal[1], k.normal[2]] };
          case "circle":
            return { origin: [k.center[0], k.center[1], k.center[2]], axis: [k.axis[0], k.axis[1], k.axis[2]] };
          case "segment": {
            const O = k.b[0] - k.a[0], j = k.b[1] - k.a[1], S = k.b[2] - k.a[2], J = Math.hypot(O, j, S);
            return J < 1e-12 ? void 0 : { origin: [(k.a[0] + k.b[0]) / 2, (k.a[1] + k.b[1]) / 2, (k.a[2] + k.b[2]) / 2], axis: [O / J, j / J, S / J] };
          }
          case "prism": {
            const O = (k.from + k.to) / 2;
            return { origin: [k.origin[0] + k.axis[0] * O, k.origin[1] + k.axis[1] * O, k.origin[2] + k.axis[2] * O], axis: [k.axis[0], k.axis[1], k.axis[2]] };
          }
        }
      }, he = (k) => {
        const O = [], j = /* @__PURE__ */ new Set();
        let S = k, J = 0;
        for (; Dn.test(S) && J++ < 32; )
          S = S.replace(/\bkcadFeature_(\d+)\b/g, (Y, Q) => {
            const oe = Number(Q), ne = c[oe];
            return !ne || j.has(oe) ? Y : (j.add(oe), O.push(ne), ne.source);
          });
        return { baseSource: S, applied: O };
      }, ye = (k, O) => {
        const j = k.trim(), S = /^(?:@kc\[[^/\]]+\/face\/)?(top|bottom|front|back|left|right|center)\]?$/i.exec(j), J = /^(?:@kc\[[^/\]]+\/face\/|(?:[A-Za-z][\w-]*)\.)?(inner-(?:top|bottom|front|back|left|right)|cavity|inner-floor)\]?$/i.exec(j);
        if (S || J) {
          const { baseSource: we, applied: Ie } = he(O.source);
          if (!Dn.test(we)) {
            let De;
            try {
              De = Zt({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: ls(we) }).shape;
            } catch {
              De = void 0;
            }
            if (De) {
              const Je = Qs(De);
              if (!Je.min.some((Te) => Te === void 0) && !Je.max.some((Te) => Te === void 0)) {
                const Te = [...Je.min], Ye = [...Je.max], et = Ie.filter((Ce) => Ce.operation === "shell" && typeof Ce.wall == "number" && Ce.wall > 0);
                for (const Ce of et)
                  if (Ce.outward) {
                    const ze = new Set((Ce.open ?? []).map((Pe) => "side" in Pe ? Pe.side : void 0));
                    ze.has("left") || (Te[0] -= Ce.wall), ze.has("right") || (Ye[0] += Ce.wall), ze.has("front") || (Te[1] -= Ce.wall), ze.has("back") || (Ye[1] += Ce.wall), ze.has("bottom") || (Te[2] -= Ce.wall), ze.has("top") || (Ye[2] += Ce.wall);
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
                else if (J && et.length) {
                  const Ce = et[0].wall, ze = et[0].outward ? 0 : Ce, Pe = J[1].toLowerCase();
                  if (Pe === "inner-bottom" || Pe === "inner-floor")
                    return { origin: [Ue, Ge, Te[2] + ze], axis: [0, 0, 1] };
                  if (Pe === "inner-top" || Pe === "cavity")
                    return { origin: [Ue, Ge, Ye[2] - ze], axis: [0, 0, -1] };
                  if (Pe === "inner-front")
                    return { origin: [Ue, Te[1] + ze, Ee], axis: [0, 1, 0] };
                  if (Pe === "inner-back")
                    return { origin: [Ue, Ye[1] - ze, Ee], axis: [0, -1, 0] };
                  if (Pe === "inner-left")
                    return { origin: [Te[0] + ze, Ge, Ee], axis: [1, 0, 0] };
                  if (Pe === "inner-right")
                    return { origin: [Ye[0] - ze, Ge, Ee], axis: [-1, 0, 0] };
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
          const we = w.filter((Ie) => Ie.name === ne && Ie.face && zo(O.source, Ie.origin, c));
          if (we.length === 1 && we[0].face) {
            const Ie = we[0].face;
            if ("side" in Ie && Ie.side)
              return ye(Ie.side, O);
            "label" in Ie && Ie.label && (oe = Ie.owner, ne = Ie.label);
          }
        }
        const ke = qh(O.source, d, c, []).filter((we) => oe && !we.owners.includes(oe) ? !1 : we.slot === ne || we.slot === `side:${ne}`);
        if (ke.length === 1)
          return se(ke[0].patch);
      }, Me = (k, O) => {
        if (!C(k))
          return h("connector definition");
        const j = k.origin;
        let S, J = [0, 0, 1];
        if (Array.isArray(j))
          S = X(j);
        else if (C(j) && j.kind === "vec3")
          S = X(j.value);
        else if (typeof j == "string" || C(j) && j.kind === "topology") {
          const oe = typeof j == "string" ? j : typeof j.ref == "string" ? j.ref : typeof j.id == "string" ? j.id : "", ne = oe ? ye(oe, O) : void 0;
          if (!ne)
            return h("topology connector origin");
          S = ne.origin, J = ne.axis;
        } else
          S = [0, 0, 0];
        const Y = k.axis ?? k.normal, Q = Y !== void 0 ? X(Y) : J;
        return { origin: S, axis: Q };
      };
      if (v instanceof cs) {
        if (I === "PartRef.connector") {
          const k = g[0];
          if (typeof k != "string")
            return h("connector name");
          if (g.length >= 2 && g[1] !== void 0)
            return v.entry.connectors.set(k, Me(g[1], v.entry.rawShape)), v;
          const O = v.entry.connectors.get(k);
          if (!O)
            return A(p`Unknown connector “${k}” on part “${v.entry.name}”`);
          const j = [v.entry.at[0] + O.origin[0], v.entry.at[1] + O.origin[1], v.entry.at[2] + O.origin[2]];
          return new cr(v.assembly, v.entry.name, k, j, O.axis);
        }
        return ["PartRef.part", "PartRef.model", "PartRef.mate", "PartRef.connect", "PartRef.place", "PartRef.coupleMates"].includes(I) ? wt(new dt(`Assembly.${I.slice(8)}`, v.assembly), g) : h(I.replace("PartRef.", "part."));
      }
      if (v instanceof Or) {
        switch (I) {
          case "Assembly.part": {
            const k = g[0];
            if (typeof k != "string")
              return h("part name");
            const O = g[1] instanceof Ir ? wt(g[1], []) : g[1];
            if (O instanceof Or)
              return h("nested assembly");
            const j = le(O), S = C(g[2]) ? g[2] : void 0, J = /* @__PURE__ */ new Map();
            if (S && C(S.connectors))
              for (const [ne, me] of Object.entries(S.connectors))
                J.set(ne, Me(me, j));
            let Y = [0, 0, 0], Q;
            if (S && S.connect !== void 0) {
              if (S.at !== void 0)
                return A(p("assembly.part cannot combine at and connect"));
              if (!C(S.connect) || typeof S.connect.connector != "string" || !(S.connect.to instanceof cr))
                return h("assembly part option connect");
              const ne = S.connect.to;
              if (ne.assembly !== v)
                return A(p("Connected parts must belong to the same assembly"));
              const me = J.get(S.connect.connector);
              if (!me)
                return A(p`Unknown connector “${S.connect.connector}” on part “${k}”`);
              Y = [ne.worldOrigin[0] - me.origin[0], ne.worldOrigin[1] - me.origin[1], ne.worldOrigin[2] - me.origin[2]], Q = ne.partName;
              const ke = typeof S.connect.name == "string" ? S.connect.name : `${ne.partName}.${ne.connector}-${k}.${S.connect.connector}`;
              v.connections.push({ name: ke, partA: ne.partName, partB: k, anchor: ne.worldOrigin, axis: ne.axis });
            } else S && S.at !== void 0 && (Y = X(S.at));
            const oe = { name: k, rawShape: j, shape: j, at: Y, connectors: J, ...Q ? { connectParent: Q } : {} };
            return v.parts.push(oe), new cs(v, oe);
          }
          case "Assembly.model":
            return v;
          case "Assembly.connect": {
            const k = typeof g[0] == "string" ? g[0] : "connect", O = g[1], j = g[2];
            return !(O instanceof cr) || !(j instanceof cr) ? h("assembly.connect") : O.assembly !== v || j.assembly !== v ? A(p("Connected parts must belong to the same assembly")) : (v.connections.some((J) => J.partA === O.partName && J.partB === j.partName || J.partA === j.partName && J.partB === O.partName) || v.connections.push({ name: k, partA: O.partName, partB: j.partName, anchor: O.worldOrigin, axis: O.axis }), v);
          }
          case "Assembly.connector":
            return a.add(p`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.mate": {
            const k = (ne) => {
              if (ne instanceof cr)
                return { part: ne.partName, conn: ne.connector };
              if (typeof ne == "string") {
                const me = ne.indexOf(".");
                if (me > 0 && me < ne.length - 1)
                  return { part: ne.slice(0, me), conn: ne.slice(me + 1) };
              }
            }, O = typeof g[0] == "string" ? g[0] : "mate", j = k(g[1]), S = k(g[2]), J = typeof g[3] == "string" ? g[3] : "fastened", Y = g.find(C), Q = j ? v.parts.find((ne) => ne.name === j.part) : void 0, oe = S ? v.parts.find((ne) => ne.name === S.part) : void 0;
            if (Q && oe && j && S && Q.connectors.has(j.conn) && oe.connectors.has(S.conn)) {
              if (!["fastened", "planar", "revolute", "prismatic", "cylindrical", "pin_slot", "ball"].includes(J))
                return h(`assembly.mate kind ${J}`);
              const me = Y?.pose === void 0 ? void 0 : Array.isArray(Y.pose) ? X(Y.pose) : D(Y.pose), ke = Y?.limitsDeg !== void 0 && Array.isArray(Y.limitsDeg) && Y.limitsDeg.length === 2 ? [D(Y.limitsDeg[0]), D(Y.limitsDeg[1])] : void 0, we = Y?.limitsMm !== void 0 && Array.isArray(Y.limitsMm) && Y.limitsMm.length === 2 ? [D(Y.limitsMm[0]), D(Y.limitsMm[1])] : void 0;
              return v.mates.push({ name: O, partA: Q.name, connA: j.conn, partB: oe.name, connB: S.conn, kind: J, ...me !== void 0 ? { pose: me } : {}, ...ke ? { limitsDeg: ke } : {}, ...we ? { limitsMm: we } : {} }), v;
            }
            return Y && Y.pose !== void 0 && D(Y.pose) !== 0 ? h("assembly.mate with a nonzero pose") : (a.add(p`Ignored kernelCAD assembly mate(); parts keep their authored placement`), v);
          }
          case "Assembly.coupleMates":
            return a.add(p`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.place":
            return a.add(p`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), v;
        }
        return h(I.replace("Assembly.", "assembly."));
      }
      if (Array.isArray(v)) {
        const k = v, O = g[0];
        switch (I) {
          case "array.push":
            return te([...k, ...g]), k.push(...g), k.length;
          case "array.concat":
            return te(k.concat(...g.map((j) => Array.isArray(j) ? j : [j])));
          case "array.slice":
            return k.slice(g[0] === void 0 ? 0 : D(g[0]), g[1] === void 0 ? void 0 : D(g[1]));
          case "array.map":
            return k.map((j, S) => wt(O, [j, S, k]));
          case "array.flatMap":
            return te(k.flatMap((j, S) => {
              const J = wt(O, [j, S, k]);
              return Array.isArray(J) ? J : [J];
            }));
          case "array.forEach":
            k.forEach((j, S) => wt(O, [j, S, k]));
            return;
          case "array.filter":
            return k.filter((j, S) => wt(O, [j, S, k]));
          case "array.some":
            return k.some((j, S) => wt(O, [j, S, k]));
          case "array.every":
            return k.every((j, S) => wt(O, [j, S, k]));
          case "array.find":
            return k.find((j, S) => wt(O, [j, S, k]));
          case "array.findIndex":
            return k.findIndex((j, S) => wt(O, [j, S, k]));
          case "array.splice": {
            const j = D(g[0]), S = g.length > 1 ? D(g[1]) : k.length;
            return te([...k, ...g.slice(2)]), k.splice(j, S, ...g.slice(2));
          }
          case "array.reduce": {
            let j = g.length > 1 ? g[1] : k[0];
            for (let S = g.length > 1 ? 0 : 1; S < k.length; S++)
              j = wt(O, [j, k[S], S, k]);
            return j;
          }
          case "array.includes":
            return k.includes(g[0]);
          case "array.indexOf":
            return k.indexOf(g[0]);
          case "array.join":
            return k.map(String).join(g[0] === void 0 ? "," : String(g[0]));
          case "array.flat":
            return te(k.flat());
          case "array.reverse":
            return k.reverse();
          case "array.at":
            return k.at(D(g[0]));
          case "array.fill":
            return k.fill(g[0]);
          case "array.entries":
            return k.map((j, S) => [S, j]);
          case "array.unshift":
            return te([...g, ...k]), k.unshift(...g), k.length;
          case "array.sort":
            return O === void 0 ? !k.every((j) => typeof j == "number") && !k.every((j) => typeof j == "string") ? h("sort without comparator") : k.sort() : k.sort((j, S) => D(wt(O, [j, S])));
        }
      }
      if (typeof v == "string") {
        const k = v;
        switch (I) {
          case "string.startsWith":
            return k.startsWith(String(g[0]));
          case "string.endsWith":
            return k.endsWith(String(g[0]));
          case "string.includes":
            return k.includes(String(g[0]));
          case "string.toUpperCase":
            return k.toUpperCase();
          case "string.toLowerCase":
            return k.toLowerCase();
          case "string.trim":
            return k.trim();
          case "string.slice":
            return k.slice(g[0] === void 0 ? 0 : D(g[0]), g[1] === void 0 ? void 0 : D(g[1]));
          case "string.padStart":
            return k.padStart(D(g[0]), g[1] === void 0 ? " " : String(g[1]));
          case "string.split":
            return k.split(String(g[0]));
          case "string.replace":
          case "string.replaceAll":
            return typeof g[0] != "string" || typeof g[1] != "string" ? h(`${I} with a non-string pattern or replacement`) : I === "string.replace" ? k.replace(g[0], g[1]) : k.replaceAll(g[0], g[1]);
        }
      }
      if (I === "number.toFixed")
        return D(v).toFixed(g[0] === void 0 ? 0 : D(g[0]));
      if (typeof v == "number" && I.startsWith("number.")) {
        const k = v, O = () => D(g[0]);
        switch (I) {
          case "number.add":
            return k + O();
          case "number.subtract":
            return k - O();
          case "number.multiply":
            return k * O();
          case "number.divide":
            return k / O();
          case "number.negate":
            return -k;
          case "number.abs":
            return Math.abs(k);
          case "number.min":
            return Math.min(k, O());
          case "number.max":
            return Math.max(k, O());
          case "number.clamp":
            return Math.max(O(), Math.min(D(g[1]), k));
        }
      }
      if (v instanceof so && I === "pattern.test") {
        const k = String(g[0]);
        return k.length > 256 ? h("long regular-expression subject") : v.regex.test(k);
      }
      if (v instanceof oo) {
        const k = v.map, O = (j) => typeof j != "string" && typeof j != "number" ? h("Map key") : j;
        switch (I) {
          case "map.get":
            return k.get(O(g[0]));
          case "map.has":
            return k.has(O(g[0]));
          case "map.set":
            return k.size >= it.arrayItems && A(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), k.set(O(g[0]), g[1]), v;
          case "map.keys":
            return [...k.keys()];
          case "map.values":
            return [...k.values()];
          case "map.entries":
            return [...k.entries()].map(([j, S]) => [j, S]);
          case "map.forEach":
            k.forEach((j, S) => wt(g[0], [j, S]));
            return;
        }
      }
      return h(I);
    } finally {
      r--;
    }
  }
  const Ls = V(E.body, f), xi = typeof l?.license == "string" ? l.license : n.ownWork ? "" : "CC-BY-4.0", Qn = (b) => typeof b == "string" && b.trim() ? b : void 0, Fs = xi ? ei(xi, Qn(l?.title) ?? Qn(l?.name) ?? p("kernelCAD script"), n) : void 0, Gl = E.body.at(-1), Rt = Ls instanceof ao ? Ls.value : !Ls && Gl?.type === "ExpressionStatement" && i instanceof Mn ? i : void 0, Wl = Array.isArray(Rt) && Rt.length && Rt.every((b) => b instanceof Mn) ? Rt.map((b, g) => ({ name: `part ${g + 1}`, shape: b })) : C(Rt) && Object.keys(Rt).length && Object.values(Rt).every((b) => b instanceof Mn) ? Object.entries(Rt).map(([b, g]) => ({ name: b, shape: g })) : void 0;
  let Bs;
  const Mi = (b) => {
    const g = om(b.parts, b.mates, b.connections, (I) => h(`closed mate loop ${I}`));
    return g.joints.length && (Bs = g.joints), b.parts.map((I) => {
      const v = g.transforms.get(I.name);
      if (!v)
        return { name: I.name, shape: I.rawShape };
      const se = nm(v.R);
      let he = se ? pe(I.rawShape, se.axis, se.deg) : I.rawShape;
      return Math.hypot(v.t[0], v.t[1], v.t[2]) > 1e-12 && (he = wt(new dt("Shape.translate", he), [v.t])), { name: I.name, shape: he };
    });
  }, ki = Wl ?? (Rt instanceof Or ? Mi(Rt) : Rt instanceof cs ? Mi(Rt.assembly) : Rt instanceof Mn ? [{ name: typeof l?.name == "string" ? l.name : "model", shape: Rt }] : A(p("kernelCAD source must return a shape or an assembly model"))), zs = [], Us = [], $i = [], Vs = ki.some((b) => Dn.test(b.shape.source));
  for (const b of ki) {
    if (Vs && $i.push({ name: b.name, ...b.shape.color ? { color: b.shape.color } : {}, expression: b.shape.source }), Dn.test(b.shape.source))
      continue;
    const g = { version: Pr, language: "brickwright-cad-script", parameters: {}, source: ls(b.shape.source) };
    try {
      Zt(g).usesLoft || (g.version = 1), zs.push({ name: b.name, ...b.shape.color ? { color: b.shape.color } : {}, program: g });
    } catch (I) {
      Us.push({ name: b.name, reason: I instanceof Error ? I.message : String(I) });
    }
  }
  !zs.length && !Vs && A(p`No kernelCAD part fits the CAD Script limits: ${Us[0]?.reason ?? ""}`, void 0, "resource-limit");
  const er = (b) => typeof b == "string" ? b : void 0;
  return { ...er(l?.name) ? { name: er(l?.name) } : {}, ...er(l?.title) ? { title: er(l?.title) } : {}, ...er(l?.description) ? { description: er(l?.description) } : {}, license: Fs?.id ?? "", ...Fs ? { terms: Fs } : {}, ...Qn(l?.author) ? { author: Qn(l?.author) } : {}, .../^https:\/\/\S+$/.test(Qn(l?.source) ?? "") ? { sourceUrl: Qn(l?.source) } : {}, parts: zs, skippedParts: Us, warnings: [...a], parameters: { ...m }, ...Bs ? { joints: Bs } : {}, ...Vs ? { features: c, featureParts: $i, labels: { births: d, aliases: w, ids: M } } : {} };
}
const am = (e) => typeof e == "string" && /^#[0-9a-fA-F]{6}$/.test(e);
function cm(e, t, n = {}) {
  const s = {}, r = new Map(e.params.map((i) => [i.name, i])), o = (i, a) => {
    const c = r.get(i);
    c && (c.type === "number" && typeof a == "number" && Number.isFinite(a) ? s[i] = Math.min(c.max, Math.max(c.min, a)) : c.type === "color" && am(a) ? s[i] = a.toLowerCase() : (c.type === "choice" && typeof a == "string" && c.choices.includes(a) || c.type === "boolean" && typeof a == "boolean") && (s[i] = a));
  };
  for (const i of e.params)
    s[i.name] = i.default;
  if (t !== void 0) {
    const i = e.presets[t];
    if (!i)
      throw new Error(p`Unknown preset ${t}`);
    for (const [a, c] of Object.entries(i))
      o(a, c);
  }
  for (const [i, a] of Object.entries(n))
    o(i, a);
  return s;
}
async function lm(e, t) {
  if (await kr(new TextEncoder().encode(e.script)) !== e.scriptSha256)
    throw new Error(p("Model catalog file does not match its SHA-256"));
  const n = im(e.script, t);
  if (n.license !== "CC0-1.0")
    throw new Error(p`kernelCAD content licence ${n.license} is not accepted; only CC0-1.0 and MIT models can be imported`);
  return n;
}
function um(e, t, n) {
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
const Ha = "#76b7ce", Za = (e) => {
  if (!e)
    return Ha;
  const t = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(e);
  return t ? `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase() : /^#[0-9a-f]{6}$/i.test(e) ? e.toLowerCase() : Ha;
};
function fm(e, t, n = {}) {
  const s = $e(), r = {}, o = [];
  if (e.features && !n.built)
    throw new Error(p("This kernelCAD script uses fillets, chamfers, shells or drafts, which need the exact kernel."));
  let i = n.provenance ? n.provenance.asset.licence.review === "declared" ? Kr : 5 : 4;
  const a = (M) => {
    M.version === 2 && (i = Math.max(i, 42)), tl(M) && (i = Math.max(i, 43)), nl(M) && (i = Math.max(i, 46));
  }, c = (M, $) => $ === 1 ? t : `${t} · ${M}`, d = /* @__PURE__ */ new Map();
  for (const M of n.built ?? []) {
    i = Math.max(i, Bc, ...Object.values(M.nodes).some(($) => $.kind === "exact-feature" && hd($.edges)) ? [So] : [], ...Object.values(M.nodes).some(($) => $.kind === "exact-feature" && Uc($)) || yc({ nodes: M.nodes }) ? [$s] : [], ...Object.values(M.nodes).some(($) => $.kind === "exact-feature" && zc($)) ? [Fc] : []);
    for (const [$, A] of Object.entries(M.nodes)) {
      const h = $ === M.root, _ = { ...A, ...h ? { name: c(M.name, n.built.length), color: Za(M.color) } : {}, ...n.provenance ? { provenance: [s] } : {} };
      _.kind === "code" && a(_.program), r[$] = _;
    }
    o.push(M.root), d.set(M.name, M.root);
  }
  for (const M of n.built ? [] : e.parts) {
    const $ = $e(), A = n.header ? { ...M.program, source: `${n.header}${M.program.source}` } : M.program;
    a(A), r[$] = { id: $, kind: "code", program: A, name: c(M.name, e.parts.length), color: Za(M.color), transform: ct(), ...n.provenance ? { provenance: [s] } : {} }, o.push($), d.set(M.name, $);
  }
  const w = [];
  for (const M of e.joints ?? []) {
    const $ = d.get(M.partA), A = d.get(M.partB);
    !$ || !A || $ === A || w.push({ id: $e(), kind: M.kind, bodyA: $, bodyB: A, anchorA: [...M.anchor], anchorB: [...M.anchor], axisA: [...M.axis], axisB: [...M.axis], ...M.limits ? { limits: [...M.limits] } : {} });
  }
  return w.length && (i = Math.max(i, w.some((M) => M.kind === "slider" || M.kind === "pivot") ? 8 : 6)), {
    format: "brickwright-cad",
    id: $e(),
    version: i,
    title: t,
    units: "mm",
    roots: o,
    nodes: r,
    ...w.length ? { joints: w } : {},
    ...n.provenance ? { provenance: { version: 1, records: [{ id: s, ...n.provenance }] } } : {}
  };
}
const Sl = 8 * 1024 * 1024, us = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function dm(e, t, n = {}) {
  const s = (A) => new Error(p`The credits in this 3MF (Metadata/attribution.json) are damaged: ${A}. Nothing was imported, so that no credit is lost.`);
  if (e.byteLength > Sl)
    throw s(p("too large"));
  let r;
  try {
    r = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(e));
  } catch {
    throw s(p("not readable JSON"));
  }
  if (!us(r) || r.format !== "brickwright-model-attribution")
    return;
  if (r.version !== 1 || !Array.isArray(r.records) || !r.records.length || r.records.length > 1e3)
    throw s(p("unknown version or no records"));
  let o;
  try {
    const A = r.records.map((h) => us(h) ? h.id : void 0);
    md({ version: Kr, nodes: { body: { provenance: A } }, provenance: { version: 1, records: r.records } }), o = structuredClone(r.records);
  } catch (A) {
    throw s(A instanceof Error ? A.message.slice(0, 300) : String(A));
  }
  const i = [];
  for (const { asset: A } of o) {
    const h = ei(A.licence.spdx, A.title, { nonCommercial: !0 });
    h.nonCommercial && i.push(`${A.title} (${h.id})`), A.licence.review = "declared", A.licence.reviewer = "Stated by the imported 3MF; not verified again";
  }
  if (i.length && !n.nonCommercial)
    throw new Wo([...new Set(i)], "import");
  const a = new Set(o.map((A) => A.id)), c = [...a], d = us(r.output) ? r.output : {}, w = d.sha256 !== t, M = /* @__PURE__ */ new Map();
  let $ = !w && Array.isArray(r.objects);
  if ($)
    for (const A of r.objects) {
      if (!us(A) || !Number.isSafeInteger(A.object) || !Array.isArray(A.provenanceIds) || !A.provenanceIds.every((h) => typeof h == "string" && a.has(h))) {
        $ = !1;
        break;
      }
      M.set(String(A.object), [...new Set(A.provenanceIds)]);
    }
  return { records: o, changed: w, recordsOf: (A) => $ ? M.get(A) ?? c : c };
}
function hm(e) {
  e = e.filter((o) => !o.reference && !o.hole);
  const t = e.reduce((o, i) => o + i.indices.length / 3, 0);
  if (!t)
    throw new Error(p("The design has no solid triangles to export"));
  const n = new Uint8Array(84 + t * 50), s = new DataView(n.buffer);
  n.set(new TextEncoder().encode("Brickwright CAD | millimetres")), s.setUint32(80, t, !0);
  let r = 84;
  for (const o of e)
    for (let i = 0; i < o.indices.length; i += 3) {
      const a = [0, 1, 2].map(($) => Array.from(o.positions.subarray(o.indices[i + $] * 3, o.indices[i + $] * 3 + 3))), c = a[1].map(($, A) => $ - a[0][A]), d = a[2].map(($, A) => $ - a[0][A]), w = [c[1] * d[2] - c[2] * d[1], c[2] * d[0] - c[0] * d[2], c[0] * d[1] - c[1] * d[0]], M = Math.hypot(...w) || 1;
      [...w.map(($) => $ / M), ...a.flat()].forEach(($, A) => s.setFloat32(r + A * 4, $, !0)), r += 50;
    }
  return n;
}
function El(e) {
  const t = Al(e), n = Cl(t);
  return { positions: t, indices: Array.from({ length: t.length / 3 }, (s, r) => r), ...n ? { reoriented: n } : {} };
}
function Gp(e) {
  const t = [], n = Al(e, t);
  let s = 0, r = 0;
  for (let o = 0; o < n.length; o += 9) {
    const i = t[o / 9];
    if (!i || !i.every(Number.isFinite) || !Math.hypot(...i)) {
      r++;
      continue;
    }
    const [a, c, d, w, M, $, A, h, _] = n.slice(o, o + 9), N = (M - c) * (_ - d) - ($ - d) * (h - c), E = ($ - d) * (A - a) - (w - a) * (_ - d), P = (w - a) * (h - c) - (M - c) * (A - a);
    N * i[0] + E * i[1] + P * i[2] < 0 && s++;
  }
  return { positions: n, indices: Array.from({ length: n.length / 3 }, (o, i) => i), storedNormals: { opposed: s, missing: r } };
}
function Al(e, t) {
  if (e.byteLength > 16 * 1024 * 1024)
    throw new Error(p("STL exceeds 16 MiB"));
  const n = new DataView(e.buffer, e.byteOffset, e.byteLength), s = [], r = e.length >= 84 ? n.getUint32(80, !0) : 0;
  if (r && e.length === 84 + r * 50) {
    if (t)
      for (let o = 0; o < r; o++)
        t.push([0, 4, 8].map((i) => n.getFloat32(84 + o * 50 + i, !0)));
    for (let o = 0; o < r; o++)
      for (let i = 0; i < 9; i++)
        s.push(n.getFloat32(84 + o * 50 + 12 + i * 4, !0));
  } else {
    const o = new TextDecoder().decode(e);
    if (!/^\s*solid\b/i.test(o) || !/endsolid/i.test(o))
      throw new Error(p("Not a valid binary or ASCII STL"));
    if (t)
      for (const a of o.matchAll(/\bfacet\b([^\r\n]*)/gi)) {
        const c = /^\s*normal\s+(\S+)\s+(\S+)\s+(\S+)/i.exec(a[1]);
        t.push(c ? c.slice(1).map(Number) : []);
      }
    const i = [...o.matchAll(/\bvertex\s+([^\s]+)\s+([^\s]+)\s+([^\s]+)/gi)];
    for (const a of i)
      s.push(Number(a[1]), Number(a[2]), Number(a[3]));
  }
  if (s.length < 36 || s.length % 9 || s.length > 75e4 || s.some((o) => !Number.isFinite(o) || Math.abs(o) > 1e6))
    throw new Error(p("STL has invalid or excessive triangle data"));
  return s;
}
function Cl(e) {
  const t = e.length / 9, n = (N) => `${e[3 * N]},${e[3 * N + 1]},${e[3 * N + 2]}`, s = /* @__PURE__ */ new Map(), r = (N) => {
    const E = n(N);
    let P = s.get(E);
    return P === void 0 && (P = s.size, s.set(E, P)), P;
  }, o = Array.from({ length: t }, (N, E) => [r(3 * E), r(3 * E + 1), r(3 * E + 2)]), i = Array.from({ length: s.size }, (N, E) => E), a = (N) => {
    for (; i[N] !== N; )
      N = i[N] = i[i[N]];
    return N;
  };
  for (const [N, E, P] of o)
    i[a(E)] = a(N), i[a(P)] = a(N);
  const c = /* @__PURE__ */ new Map();
  if (o.forEach(([N], E) => {
    const P = a(N), B = c.get(P);
    B ? B.push(E) : c.set(P, [E]);
  }), c.size < 2)
    return 0;
  const d = (N, E) => [e[9 * N + 3 * E], e[9 * N + 3 * E + 1], e[9 * N + 3 * E + 2]], w = (N) => {
    const E = /* @__PURE__ */ new Map();
    for (const P of N)
      for (let B = 0; B < 3; B++) {
        const C = o[P][B], D = o[P][(B + 1) % 3], Z = C < D ? `${C}|${D}` : `${D}|${C}`;
        E.set(Z, (E.get(Z) ?? 0) + 1);
      }
    return [...E.values()].every((P) => P === 2);
  }, M = (N) => {
    let E = 0;
    for (const P of N) {
      const [B, C, D] = [0, 1, 2].map((Z) => d(P, Z));
      E += B[0] * (C[1] * D[2] - C[2] * D[1]) - B[1] * (C[0] * D[2] - C[2] * D[0]) + B[2] * (C[0] * D[1] - C[1] * D[0]);
    }
    return E / 6;
  }, $ = [0.8017837, 0.5345225, 0.2672612], A = (N, E) => {
    let P = 0;
    for (const B of E) {
      const [C, D, Z] = [0, 1, 2].map((ue) => d(B, ue)), ee = [D[0] - C[0], D[1] - C[1], D[2] - C[2]], H = [Z[0] - C[0], Z[1] - C[1], Z[2] - C[2]], W = [$[1] * H[2] - $[2] * H[1], $[2] * H[0] - $[0] * H[2], $[0] * H[1] - $[1] * H[0]], X = ee[0] * W[0] + ee[1] * W[1] + ee[2] * W[2];
      if (Math.abs(X) < 1e-12)
        continue;
      const te = [N[0] - C[0], N[1] - C[1], N[2] - C[2]], ie = (te[0] * W[0] + te[1] * W[1] + te[2] * W[2]) / X;
      if (ie < 0 || ie > 1)
        continue;
      const le = [te[1] * ee[2] - te[2] * ee[1], te[2] * ee[0] - te[0] * ee[2], te[0] * ee[1] - te[1] * ee[0]], ce = ($[0] * le[0] + $[1] * le[1] + $[2] * le[2]) / X;
      ce < 0 || ie + ce > 1 || (H[0] * le[0] + H[1] * le[1] + H[2] * le[2]) / X > 1e-9 && P++;
    }
    return P % 2 === 1;
  }, h = [...c.values()].filter(w);
  let _ = 0;
  for (const N of h) {
    const E = d(N[0], 0), P = h.filter((B) => B !== N && A(E, B)).length;
    if (M(N) > 0 != (P % 2 === 0)) {
      for (const B of N)
        for (let C = 0; C < 3; C++) {
          const D = 9 * B + 3 + C, Z = 9 * B + 6 + C;
          [e[D], e[Z]] = [e[Z], e[D]];
        }
      _++;
    }
  }
  return _;
}
const Qa = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), fs = (e) => /^#[0-9a-f]{6}$/i.test(e) ? e.toUpperCase() : "#CCCCCC";
function Ol(e, t = []) {
  if (e = e.filter((a) => !a.reference && !a.hole && a.indices.length > 0), !e.some((a) => a.indices.length))
    throw new Error(p("The design has no solid triangles to export"));
  const n = [...new Set(e.flatMap((a) => [fs(a.color), ...new Set((a.faceColors ?? []).flatMap((c) => c ? [fs(c)] : []))]))], s = (a, c) => {
    const d = a.faceColors?.[c];
    return d ? ` pid="1" p1="${n.indexOf(fs(d))}"` : "";
  }, o = `<basematerials id="1">${n.map((a) => `<base name="${a}" displaycolor="${a}"/>`).join("")}</basematerials>` + e.map((a, c) => `<object id="${c + 2}" type="model" name="${Qa(a.name)}" pid="1" pindex="${n.indexOf(fs(a.color))}"><mesh><vertices>${Array.from({ length: a.positions.length / 3 }, (d, w) => `<vertex x="${a.positions[w * 3]}" y="${a.positions[w * 3 + 1]}" z="${a.positions[w * 3 + 2]}"/>`).join("")}</vertices><triangles>${Array.from({ length: a.indices.length / 3 }, (d, w) => `<triangle v1="${a.indices[w * 3]}" v2="${a.indices[w * 3 + 1]}" v3="${a.indices[w * 3 + 2]}"${s(a, w)}/>`).join("")}</triangles></mesh></object>`).join(""), i = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">${t.map(([a, c]) => `<metadata name="${a}">${Qa(c)}</metadata>`).join("")}<resources>${o}</resources><build>${e.map((a, c) => `<item objectid="${c + 2}"/>`).join("")}</build></model>`;
  return en(i);
}
const Uo = '<?xml version="1.0"?>', Vo = "http://schemas.openxmlformats.org/package/2006/relationships";
function Il(e, t = "", n = {}) {
  return $r({ "[Content_Types].xml": en(`${Uo}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>${t}</Types>`), "_rels/.rels": en(`${Uo}<Relationships xmlns="${Vo}"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`), "3D/3dmodel.model": e, ...n });
}
function Wp(e) {
  return Il(Ol(e));
}
const Jo = Object.freeze({ credits: "Metadata/credits.txt", manifest: "Metadata/attribution.json" });
async function Xp(e, t, n, s) {
  const r = [...new Set(n.records.map(($) => $.asset.author))].join("; "), o = [...new Set(n.records.map(($) => $.asset.licence.spdx))].join(", "), i = Ol(t, [
    ["Title", e.title],
    ["Application", "CrispCAD"],
    ["Copyright", `Contains sources by: ${r}`],
    ["LicenseTerms", `Contains sources under ${o}. Full credits, licences and changes: ${Jo.credits} in this package.`]
  ]), a = await gl(e, { filename: "3dmodel.model", format: "3mf", bytes: i, modificationNotes: s, rootIds: n.rootIds });
  a.objects = t.filter(($) => !$.reference && !$.hole && $.indices.length > 0).map(($, A) => ({ object: A + 2, provenanceIds: pd(e, [$.id]).map((h) => h.id) }));
  const c = `${Vo}/mustpreserve`, { credits: d, manifest: w } = Jo, M = Il(i, '<Default Extension="txt" ContentType="text/plain"/><Default Extension="json" ContentType="application/json"/>', {
    "3D/_rels/3dmodel.model.rels": en(`${Uo}<Relationships xmlns="${Vo}"><Relationship Target="/${d}" Id="credits" Type="${c}"/><Relationship Target="/${w}" Id="attribution" Type="${c}"/></Relationships>`),
    [d]: en(hh(a)),
    [w]: en(JSON.stringify(a, null, 2))
  });
  if (M.byteLength > 64 * 1024 * 1024)
    throw new Error(p("The 3MF with its attribution exceeds 64 MiB; no export was delivered."));
  return { bytes: M, sidecar: a };
}
async function Hp(e, t, n, s) {
  const r = hm(t), o = await gl(e, { filename: n, format: "stl", bytes: r, modificationNotes: s }), i = en(JSON.stringify(o, null, 2));
  if (r.byteLength + i.byteLength > 64 * 1024 * 1024)
    throw new Error(p("STL and attribution exceed 64 MiB; no export was delivered."));
  const a = $r({ [n]: r, [`${n}.attribution.json`]: i });
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(p("STL and attribution exceed 64 MiB; no export was delivered."));
  return a;
}
const mm = "brickwright-stl-quality/1", Ns = 16 * 1024 * 1024, xr = 83333, co = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?", pm = new RegExp(`^(${co})\\s+(${co})\\s+(${co})$`);
function jl(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (n && e.length === 84 + n * 50) {
    if (n > xr)
      throw new Error("Triangle analysis budget exceeded.");
    const c = [];
    for (let d = 0; d < n; d++)
      for (let w = 0; w < 12; w++) {
        const M = t.getFloat32(84 + d * 50 + w * 4, !0);
        if (!Number.isFinite(M))
          throw new Error("Non-finite STL data.");
        w >= 3 && c.push(M);
      }
    return c;
  }
  const r = new TextDecoder("utf-8", { fatal: !0 }).decode(e).split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
  let o = 0;
  if (!/^solid(?:\s.*)?$/i.test(r[o++] ?? ""))
    throw new Error("Invalid STL header or binary length.");
  const i = [], a = (c) => {
    const d = r[o++] ?? "", w = c.exec(d), M = w && pm.exec(d.slice(w[0].length));
    if (!M)
      throw new Error("Invalid ASCII STL facet.");
    const $ = M.slice(1).map(Number);
    if (!$.every(Number.isFinite))
      throw new Error("Non-finite STL data.");
    return $;
  };
  for (; /^facet\b/i.test(r[o] ?? ""); ) {
    if (i.length / 9 >= xr)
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
async function gm(e, t) {
  const n = Array.from(t.toMillimetresZUp), s = t.checkedOn, r = t.maxTriangles ?? xr, o = t.maxExtentMm ?? 1e3, i = n[0] * (n[5] * n[10] - n[9] * n[6]) - n[4] * (n[1] * n[10] - n[9] * n[2]) + n[8] * (n[1] * n[6] - n[5] * n[2]);
  if (n.length !== 16 || !n.every(Number.isFinite) || n[3] !== 0 || n[7] !== 0 || n[11] !== 0 || n[15] !== 1 || !Number.isFinite(i) || i === 0)
    throw new Error("An invertible source-to-mm affine conversion is required.");
  if (!Number.isSafeInteger(r) || r < 1 || r > xr || !Number.isFinite(o) || o <= 0)
    throw new Error("Invalid mesh admission limits.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(s)) || new Date(s).toISOString().slice(0, 10) !== s)
    throw new Error("A valid quality capture date is required.");
  if (e.byteLength > Ns)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  const a = new Uint8Array(e), c = {
    fileSha256: await kr(a),
    toolVersion: mm,
    checkedOn: s,
    policy: { maxTriangles: r, maxExtentMm: o, toMillimetresZUp: n, maxAnalysisBytes: Ns, maxAnalysisTriangles: xr },
    checks: { parseable: "unchecked", closedPositiveVolume: "unchecked", withinSizeLimits: "unchecked", withinTriangleLimits: "unchecked" },
    diagnostics: []
  };
  let d;
  try {
    d = jl(a);
  } catch (B) {
    const C = B instanceof Error ? B.message : "STL parse failed.";
    return C.includes("budget exceeded") ? c.checks.withinTriangleLimits = "fail" : c.checks.parseable = "fail", c.diagnostics.push(C), c;
  }
  c.checks.parseable = "pass", c.triangles = d.length / 9, c.checks.withinTriangleLimits = c.triangles <= r ? "pass" : "fail";
  const w = [], M = /* @__PURE__ */ new Map(), $ = [], A = [1 / 0, 1 / 0, 1 / 0], h = [-1 / 0, -1 / 0, -1 / 0];
  for (let B = 0; B < d.length; B += 3) {
    const [C, D, Z] = d.slice(B, B + 3), ee = [0, 1, 2].map((X) => n[X] * C + n[X + 4] * D + n[X + 8] * Z + n[X + 12]);
    if (!ee.every(Number.isFinite))
      return c.checks.withinSizeLimits = "fail", c.diagnostics.push("Conversion exceeds finite coordinate range."), c;
    for (let X = 0; X < 3; X++)
      A[X] = Math.min(A[X], ee[X]), h[X] = Math.max(h[X], ee[X]);
    const H = ee.join(",");
    let W = M.get(H);
    W === void 0 && (W = w.length, M.set(H, W), w.push(ee)), B % 9 === 0 && $.push([]), $[$.length - 1].push(W);
  }
  c.boundsMm = { min: A, max: h }, c.checks.withinSizeLimits = h.every((B, C) => B - A[C] <= o) ? "pass" : "fail";
  const _ = /* @__PURE__ */ new Map(), N = w.map(() => /* @__PURE__ */ new Map());
  let E = !0, P = 0;
  for (const B of $) {
    const [C, D, Z] = B.map((W) => w[W].map((X, te) => X - A[te])), ee = D.map((W, X) => W - C[X]), H = Z.map((W, X) => W - C[X]);
    Math.hypot(ee[1] * H[2] - ee[2] * H[1], ee[2] * H[0] - ee[0] * H[2], ee[0] * H[1] - ee[1] * H[0]) === 0 && (E = !1), P += (C[0] * (D[1] * Z[2] - D[2] * Z[1]) + C[1] * (D[2] * Z[0] - D[0] * Z[2]) + C[2] * (D[0] * Z[1] - D[1] * Z[0])) / 6;
    for (let W = 0; W < 3; W++) {
      const X = B[W], te = B[(W + 1) % 3], ie = B[(W + 2) % 3], le = X < te ? `${X},${te}` : `${te},${X}`, ce = _.get(le) ?? { count: 0, direction: 0 };
      ce.count++, ce.direction += X < te ? 1 : -1, _.set(le, ce);
      for (const [ue, l] of [[te, ie], [ie, te]]) {
        const m = N[X].get(ue) ?? [];
        m.push(l), N[X].set(ue, m);
      }
    }
  }
  [..._.values()].some((B) => B.count !== 2 || B.direction !== 0) && (E = !1);
  for (const B of N) {
    if ([...B.values()].some((Z) => Z.length !== 2)) {
      E = !1;
      break;
    }
    const C = /* @__PURE__ */ new Set(), D = [B.keys().next().value];
    for (; D.length; ) {
      const Z = D.pop();
      C.has(Z) || (C.add(Z), D.push(...B.get(Z)));
    }
    if (C.size !== B.size) {
      E = !1;
      break;
    }
  }
  return c.signedVolumeMm3 = P, c.checks.closedPositiveVolume = E && Number.isFinite(P) && P > 0 ? "pass" : "fail", c.checks.closedPositiveVolume === "fail" && c.diagnostics.push("Mesh must have nondegenerate, consistently oriented closed manifold topology and positive signed volume."), Object.values(c.checks).every((B) => B !== "unchecked") && (c.quality = {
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
async function Zp(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = r.signal, i = e.state, a = Jc(t);
  if (!a.valid)
    throw new Error(`Invalid model library catalogue: ${a.errors.join(" ")}`);
  const c = a.catalogue.assets.find((ie) => ie.id === n.assetId);
  if (!c)
    throw new Error("Unknown model library asset.");
  const d = n.file, w = d === "original" ? c.original : d && typeof d == "object" && Number.isInteger(d.derivative) && d.derivative >= 0 ? c.derivatives[d.derivative] : void 0;
  if (!w || w.format !== "stl")
    throw new Error("Select one original or derivative STL file.");
  if (w.bytes > Ns || s.byteLength > Ns)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  if (s.byteLength !== w.bytes)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const M = c.quality, $ = M?.screeningPolicy;
  if (!M || M.fileSha256 !== w.sha256 || !M.parseable || !M.closedPositiveVolume || !M.withinSizeLimits || !M.withinTriangleLimits || !$)
    throw new Error("Selected STL requires passing curated quality and a reproducible screening policy.");
  if (s.byteLength > $.maxAnalysisBytes)
    throw new Error("STL exceeds its curated analysis byte budget.");
  const A = Array.from(r.toMillimetresZUp);
  if (JSON.stringify(A) !== JSON.stringify($.toMillimetresZUp))
    throw new Error("Selected STL conversion must match its curated screening policy.");
  const h = r.checkedOn, _ = r.modificationNotes, N = r.evaluate;
  if (typeof _ != "string" || !_.trim() || _.length > 4096 || /[\u0000-\u001f]/.test(_))
    throw new Error("Explicit incorporation modification notes are required.");
  const E = r.maxTriangles ?? Math.min($.maxTriangles, $.maxAnalysisTriangles, xr), P = r.maxExtentMm ?? $.maxExtentMm;
  if (E > $.maxTriangles || P > $.maxExtentMm)
    throw new Error("Insertion limits cannot relax the curated screening policy.");
  const B = new Uint8Array(s);
  if (await kr(B) !== w.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const C = await gm(B, { toMillimetresZUp: A, checkedOn: h, maxTriangles: E, maxExtentMm: P });
  if (!Object.values(C.checks).every((ie) => ie === "pass"))
    throw new Error(`Selected STL failed fresh quality screening. ${C.diagnostics.join(" ")}`);
  o?.throwIfAborted();
  const D = jl(B), Z = [];
  for (let ie = 0; ie < D.length; ie += 3) {
    const [le, ce, ue] = D.slice(ie, ie + 3);
    for (let l = 0; l < 3; l++)
      Z.push(A[l] * le + A[l + 4] * ce + A[l + 8] * ue + A[l + 12]);
  }
  const ee = $e(), H = $e(), W = { format: "brickwright-cad", id: $e(), version: 5, title: c.title, units: "mm", roots: [ee], nodes: {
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
  }, provenance: { version: 1, records: [{ id: H, asset: c, selectedFile: w, modificationNotes: _ }] } }, X = Ts(i.document);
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
  return e.insert(W, [0, 0, 0], { label: "Insert library model" }), C;
}
async function Qp(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = e.state, i = r.signal, a = r.evaluate, c = r.modificationNotes;
  if (typeof c != "string" || !c.trim() || c.length > 4096 || /[\u0000-\u001f]/.test(c))
    throw new Error("Explicit incorporation modification notes are required.");
  const d = Jc(t);
  if (!d.valid)
    throw new Error(`Invalid model library catalogue: ${d.errors.join(" ")}`);
  const w = d.catalogue.assets.find((W) => W.id === n.assetId);
  if (!w)
    throw new Error("Unknown model library asset.");
  const M = n.file === "original" ? w.original : n.file === "editableSource" ? w.editableSource : void 0;
  if (!M?.path || !["cad-script", "openscad", "jscad"].includes(M.format))
    throw new Error("Select a local editable CAD Script, supported OpenSCAD or JSCAD source.");
  if (M.bytes > 32768 || s.byteLength !== M.bytes)
    throw new Error("Source exceeds 32 KiB or file size mismatch.");
  if (JSON.stringify(w.conversion.toMillimetresZUp) !== JSON.stringify([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) || w.conversion.sourceUnits !== "mm" || w.conversion.sourceUpAxis !== "Z")
    throw new Error("Editable source requires millimetres/Z-up identity conversion.");
  const $ = s.slice();
  if (await kr($) !== M.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const A = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode($), h = M.format === "jscad" ? ph(A) : void 0, _ = w.sourceBundle, N = _?.dependencies.map((W) => {
    const X = r.sourceFiles?.get(W.file.path);
    if (!X || X.byteLength !== W.file.bytes)
      throw new Error("OpenSCAD dependency is not available offline or its size differs.");
    return { path: W.path, source: new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(X.slice()), sha256: W.file.sha256 };
  }), E = _ ? await gd({ version: 1, rootPath: _.rootPath, files: [{ path: _.rootPath, source: A, sha256: M.sha256 }, ...N] }) : void 0;
  i?.throwIfAborted();
  const P = E ? E.program : h ? h.program : M.format === "openscad" ? bd(A) : { version: 1, language: "brickwright-cad-script", source: A, parameters: {} }, B = M.format === "openscad" ? yd(P) : h?.warnings ?? [], C = c + (M.format === "openscad" ? " OpenSCAD translated to editable CAD Script by the supported subset importer." : h ? ` JSCAD converted by the bounded subset interpreter to an editable CAD Script evaluated snapshot with default parameters ${JSON.stringify(h.parameters)}. Original JavaScript parameter definitions are not retained in the code node; no collision qualification.` : "") + (B.length ? " " + B.join(" ") : "");
  if (C.length > 4096)
    throw new Error("Incorporation modification notes exceed the provenance limit after recording source conversion.");
  Zt(P);
  const D = $e(), Z = $e(), ee = { format: "brickwright-cad", id: $e(), version: 5, title: w.title, units: "mm", roots: [D], nodes: {
    [D]: { id: D, kind: "code", program: P, name: w.title, color: "#76b7ce", transform: ct(), provenance: [Z] }
  }, provenance: { version: 1, records: [{ id: Z, asset: w, selectedFile: M, modificationNotes: C }] } }, H = Ts(o.document);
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
async function bm(e, t, n, s = {}) {
  if (n.id !== t.id)
    throw new Error(p("Catalog entry and model differ"));
  const r = cm(n, s.preset, s.values), o = await lm(n, r), i = um(e, t, n), a = Object.entries(r).filter(([w, M]) => n.params.find(($) => $.name === w)?.default !== M), c = [
    `Converted at ${a.length ? `parameters ${JSON.stringify(Object.fromEntries(a))}` : "the default parameters"}${s.preset ? ` (preset ${s.preset})` : ""} into ${o.parts.length} CAD Script code bod${o.parts.length === 1 ? "y" : "ies"}.`,
    o.skippedParts.length ? `Parts over CAD Script limits left out: ${o.skippedParts.map((w) => w.name).join(", ")}.` : "",
    s.notes?.trim() ?? ""
  ].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g, " ").slice(0, 4e3);
  return { fragment: fm(o, t.title, { provenance: { asset: i, selectedFile: i.original, modificationNotes: c } }), skipped: o.skippedParts, values: r };
}
async function e0(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = e.state, { fragment: i, skipped: a, values: c } = await bm(t, n, s, r), d = Ts(o.document);
  try {
    d.insert(i, [0, 0, 0], { label: "Insert catalog model" }), r.signal?.throwIfAborted();
    const w = new Set(d.state.selection), $ = (await r.evaluate(d.state.document)).bodies.filter((A) => w.has(A.id));
    if ($.length !== i.roots.length || $.some((A) => !Number.isFinite(A.volume) || A.volume <= 0 || !A.indices.length))
      throw new Error(p("The catalog model did not produce a finite positive-volume body for every part."));
  } finally {
    d.dispose();
  }
  if (r.signal?.throwIfAborted(), e.state.document !== o.document || e.state.revision !== o.revision)
    throw new Error(p("Project changed during model library insertion; retry against the current revision."));
  return e.insert(i, [0, 0, 0], { label: "Insert catalog model" }), { ids: [...e.state.selection], parts: i.roots.length, skipped: a, values: c };
}
const ym = 5e-3;
function wm({ positions: e, indices: t }) {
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
      const w = o(s[t[a + d]]);
      c !== w && (r[w] = c);
    }
  }
  const i = /* @__PURE__ */ new Set();
  for (let a = 0; a < t.length; a++)
    i.add(o(s[t[a]]));
  return i.size;
}
const xm = { polygon: "polygon2d", circle: "circle2d", rectangle: "rectangle2d", text: "text2d" };
function Ko(e, t, n) {
  const s = xm[e.kind];
  if (s && t.set(s, (t.get(s) ?? 0) + n), "profiles" in e)
    for (const r of e.profiles)
      Ko(r, t, n);
  else "profile" in e && Ko(e.profile, t, n);
}
function xs(e, t = /* @__PURE__ */ new Map(), n = 1) {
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
      Ko(e.profile, t, n);
      break;
    case "repeat":
      xs(e.shape, t, n * e.count);
      break;
    default:
      if ("shapes" in e)
        for (const r of e.shapes)
          xs(r, t, n);
      else "shape" in e && xs(e.shape, t, n);
  }
  return t;
}
const ec = (e, t) => {
  const n = e.nodes[t];
  if (n?.kind === "code")
    try {
      return xs(Zt(n.program).shape);
    } catch {
      return;
    }
};
function t0(e, t) {
  const n = (d) => new Map(d.bodies.map((w) => [w.id, { volume: w.volume, pieces: wm(w) }])), s = n(e), r = n(t), o = [], i = [], a = /* @__PURE__ */ new Set(), c = (d) => {
    a.has(d) || !t.document.nodes[d] || (a.add(d), pc(t.document.nodes[d]).forEach(c));
  };
  t.document.roots.forEach(c);
  for (const d of e.document.roots) {
    const w = e.document.nodes[d], M = s.get(d);
    if (!w)
      continue;
    const $ = M?.volume ?? 0, A = M?.pieces ?? 0;
    if (!t.document.roots.includes(d)) {
      a.has(d) || o.push({ id: d, name: w.name, kind: "body", volumeBefore: $, piecesBefore: A });
      continue;
    }
    const h = r.get(d);
    if (!M || !h)
      continue;
    const _ = h.volume < M.volume * (1 - ym), N = h.pieces < M.pieces;
    if (h.pieces > M.pieces && i.push({ id: d, name: t.document.nodes[d].name, piecesBefore: M.pieces, piecesAfter: h.pieces }), !_ && !N)
      continue;
    const E = ec(e.document, d), P = ec(t.document, d);
    if (E && P) {
      const B = [...E].filter(([C, D]) => (P.get(C) ?? 0) < D).map(([C, D]) => `${C} ${D} → ${P.get(C) ?? 0}`);
      B.length && o.push({ id: d, name: w.name, kind: "part", parts: B, volumeBefore: $, volumeAfter: h.volume, piecesBefore: A, piecesAfter: h.pieces });
    } else N && _ && o.push({ id: d, name: w.name, kind: "part", volumeBefore: $, volumeAfter: h.volume, piecesBefore: A, piecesAfter: h.pieces });
  }
  for (const d of t.document.roots)
    if (!e.document.roots.includes(d)) {
      const w = r.get(d);
      w && w.pieces > 1 && i.push({ id: d, name: t.document.nodes[d].name, piecesAfter: w.pieces });
    }
  return { losses: o, pieces: i };
}
function n0(e) {
  if (e.kind === "body")
    return p`${e.name} (${e.id}) is gone.`;
  const t = e.volumeAfter === void 0 ? "" : p` Volume ${e.volumeBefore.toFixed(1)} → ${e.volumeAfter.toFixed(1)} mm³.`, n = e.piecesAfter !== void 0 && e.piecesAfter !== e.piecesBefore ? p` Separate pieces ${e.piecesBefore} → ${e.piecesAfter}.` : "";
  return (e.parts?.length ? p`${e.name} (${e.id}) has fewer parts: ${e.parts.join(", ")}.` : p`${e.name} (${e.id}) has lost a piece.`) + t + n;
}
function r0(e) {
  return e.piecesBefore === void 0 ? p`${e.name} (${e.id}) consists of ${e.piecesAfter} separate pieces.` : p`${e.name} (${e.id}) now consists of ${e.piecesAfter} separate pieces (before: ${e.piecesBefore}).`;
}
async function s0(e, t, n, s) {
  const r = [], o = [];
  for (const i of t) {
    const a = e.nodes[i.id] && !i.reference && !i.hole && i.indices.length ? Nc(e, i.id) : void 0;
    if (!a || ![...a.values()].some((c) => c.color)) {
      r.push(i);
      continue;
    }
    try {
      const c = await n?.run({ operation: "faces", document: Ld(e, i.id), bodies: [i.id], faceMesh: !0 }, s), d = c?.operation === "faces" ? c.bodies[0] : void 0;
      if (!d?.mesh)
        throw new Error("no faces");
      const w = wd(i, d.mesh);
      r.push({ ...i, faceColors: Array.from(w, (M) => M < 0 ? void 0 : a.get(d.faces[M].name)?.color) });
    } catch (c) {
      if (s?.aborted)
        throw c;
      o.push(i.name), r.push(i);
    }
  }
  return { bodies: r, plain: o };
}
const o0 = ["obj", "ply", "3mf"], Nl = 16 * 1024 * 1024, Xn = 75e4, tc = 256, fi = (e, t, n) => "#" + [e, t, n].map((s) => Math.max(0, Math.min(255, Math.round(s))).toString(16).padStart(2, "0")).join("");
function di(e, t) {
  const n = e.filter((r) => r.positions.length >= 9);
  if (!n.length)
    throw new Error(p`The ${t} file has no triangles.`);
  if (n.length > tc)
    throw new Error(p`The ${t} file has more than ${tc} objects.`);
  if (n.reduce((r, o) => r + o.positions.length, 0) > Xn || n.some((r) => r.positions.some((o) => !Number.isFinite(o) || Math.abs(o) > 1e6)))
    throw new Error(p`The ${t} file has invalid or excessive triangle data.`);
  return n.map((r) => {
    const o = Cl(r.positions);
    return { ...r, indices: Array.from({ length: r.positions.length / 3 }, (i, a) => a), ...o ? { reoriented: o } : {} };
  });
}
const hi = (e, t) => {
  if (e.byteLength > Nl)
    throw new Error(p`The ${t} file exceeds 16 MiB.`);
};
function Dl(e, t, n = {}) {
  const s = /\.(obj|ply|3mf)$/i.exec(e)?.[1].toLowerCase();
  return s === "obj" ? vm(t, n.mtl) : s === "ply" ? Am(t) : s === "3mf" ? Nm(t) : void 0;
}
function i0(e, t, n = {}) {
  const s = e.replace(/^.*[\\/]/, "").replace(/\.(stl|obj|ply|3mf)$/i, "");
  let r;
  if (/\.stl$/i.test(e)) {
    if (t.byteLength > Nl)
      throw new Error(p`The ${"STL"} file exceeds 16 MiB.`);
    const { positions: M, indices: $, reoriented: A } = El(t);
    r = [{ name: s, positions: M, indices: $, ...A ? { reoriented: A } : {} }];
  } else
    r = Dl(e, t, n);
  if (!r)
    return;
  const o = /\.3mf$/i.test(e) ? Mm(t, n) : void 0, i = /* @__PURE__ */ new Set(), a = Jr(s), c = /* @__PURE__ */ new Set(), d = [];
  let w = 0;
  for (const M of r) {
    const $ = $e(), A = (M.name.trim() || s).slice(0, 150);
    let h = A;
    for (let N = 2; c.has(h); N++)
      h = `${A} ${N}`;
    c.add(h), a.nodes[$] = { positions: M.positions, indices: M.indices, id: $, kind: "mesh", name: h, color: M.color ?? "#eea52b", transform: ct() }, km(M) || (Object.assign(a.nodes[$], { reference: !0, surface: !0 }), d.push(h), a.version = Math.max(a.version, 30));
    const _ = o?.recordsOf(M.objectId ?? "") ?? [];
    _.length && (a.nodes[$].provenance = [..._], _.forEach((N) => i.add(N))), a.roots.push($), w += M.reoriented ?? 0;
  }
  return i.size && (a.version = Kr, a.provenance = { version: 1, records: o.records.filter((M) => i.has(M.id)) }), { fragment: a, reoriented: w, ...d.length ? { open: d } : {}, ...i.size ? { attribution: { records: i.size, changed: o.changed } } : {} };
}
function Mm(e, t) {
  const n = Jo.manifest.toLowerCase(), s = "3d/3dmodel.model", r = (d) => d.replace(/^\/+/, "").toLowerCase(), o = (d) => {
    if (d > Sl)
      throw new Error(p("The credits in this 3MF (Metadata/attribution.json) are too large to read. Nothing was imported, so that no credit is lost."));
    return !0;
  }, i = Kc(e, { filter: (d) => r(d.name) === s || r(d.name) === n && o(d.originalSize) }), a = (d) => Object.entries(i).find(([w]) => r(w) === d)?.[1], c = a(n);
  return c && dm(c, ti(a(s) ?? new Uint8Array()), t);
}
function km(e) {
  const t = xd({ positions: new Float32Array(e.positions), indices: new Uint32Array(e.indices) });
  if (!Md(t).watertight)
    return !1;
  const n = t.vertices, s = t.triangles;
  let r = 0;
  for (let o = 0; o < s.length; o += 3) {
    const i = s[o] * 3, a = s[o + 1] * 3, c = s[o + 2] * 3;
    r += n[i] * (n[a + 1] * n[c + 2] - n[a + 2] * n[c + 1]) - n[i + 1] * (n[a] * n[c + 2] - n[a + 2] * n[c]) + n[i + 2] * (n[a] * n[c + 1] - n[a + 1] * n[c]);
  }
  return r > 0;
}
function $m(e) {
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const s of e.split(/\r?\n/)) {
    const r = s.trim(), [o, ...i] = r.split(/\s+/);
    if (o === "newmtl")
      n = i.join(" ");
    else if (o === "Kd" && n !== void 0) {
      const [a, c, d] = i.map(Number);
      [a, c, d].every(Number.isFinite) && t.set(n, fi(a * 255, c * 255, d * 255));
    }
  }
  return t;
}
function vm(e, t) {
  hi(e, "OBJ");
  const n = new TextDecoder().decode(e), s = t ? $m(t) : /* @__PURE__ */ new Map(), r = [], o = [], i = [];
  let a, c = "", d, w = !1;
  const M = () => (a || (a = { name: c, positions: [], indices: [] }, d && s.has(d) && (a.color = s.get(d)), i.push(a)), a), $ = (A) => {
    const h = Number(A.split("/")[0]), _ = h < 0 ? r.length / 3 + h : h - 1;
    if (!Number.isInteger(h) || h === 0 || _ < 0 || _ >= r.length / 3)
      throw new Error(p("The OBJ file has a face that references a missing vertex."));
    return _;
  };
  for (const A of n.split(/\r?\n/)) {
    const h = A.replace(/#.*/, "").trim();
    if (!h)
      continue;
    const [_, ...N] = h.split(/\s+/);
    if (_ === "v") {
      const E = N.map(Number);
      if (E.length < 3 || E.slice(0, 3).some((P) => !Number.isFinite(P)))
        throw new Error(p("The OBJ file has an invalid vertex."));
      if (r.push(E[0], E[1], E[2]), o.push(E.length >= 6 && E.slice(3, 6).every(Number.isFinite) ? E.slice(3, 6) : void 0), r.length > Xn * 4)
        throw new Error(p`The ${"OBJ"} file has invalid or excessive triangle data.`);
    } else if (_ === "o" || _ === "g") {
      const E = N.join(" ").trim();
      a && a.positions.length && (a = void 0), c = E, a && (a.name = E);
    } else if (_ === "usemtl")
      d = N.join(" "), a && a.positions.length && s.has(d) && a.color !== s.get(d) ? a = void 0 : a && !a.positions.length && s.has(d) && (a.color = s.get(d));
    else if (_ === "f") {
      const E = N.map($);
      if (E.length < 3)
        continue;
      const P = M();
      w = !0;
      for (let B = 1; B + 1 < E.length; B++)
        for (const C of [E[0], E[B], E[B + 1]]) {
          P.positions.push(r[3 * C], r[3 * C + 1], r[3 * C + 2]);
          const D = o[C];
          D && (P.colorSum ?? (P.colorSum = [0, 0, 0]), P.colorCount = (P.colorCount ?? 0) + 1, D.forEach((Z, ee) => P.colorSum[ee] += Z));
        }
      if (P.positions.length > Xn)
        throw new Error(p`The ${"OBJ"} file has invalid or excessive triangle data.`);
    }
  }
  if (!w)
    throw new Error(p`The ${"OBJ"} file has no triangles.`);
  return di(i.map(({ colorSum: A, colorCount: h, ..._ }) => ({ ..._, ...!_.color && A && h ? { color: fi(...A.map((N) => N / h * 255)) } : {} })), "OBJ");
}
function Sm(e, t = "model.mtl") {
  if (e = e.filter((c) => !c.reference && !c.hole && c.indices.length > 0), !e.length)
    throw new Error(p("The design has no solid triangles to export"));
  const n = [...new Set(e.map((c) => (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase()))], s = (c) => "color_" + c.slice(1), r = ["# CrispCAD OBJ, millimetres", `mtllib ${t}`];
  let o = 1;
  const i = (c) => String(+c.toPrecision(9));
  for (const c of e) {
    const d = (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase();
    r.push(`o ${c.name.replace(/[\r\n]+/g, " ") || "Body"}`, `usemtl ${s(d)}`);
    for (let w = 0; w < c.positions.length; w += 3)
      r.push(`v ${i(c.positions[w])} ${i(c.positions[w + 1])} ${i(c.positions[w + 2])}`);
    for (let w = 0; w < c.indices.length; w += 3)
      r.push(`f ${c.indices[w] + o} ${c.indices[w + 1] + o} ${c.indices[w + 2] + o}`);
    o += c.positions.length / 3;
  }
  const a = ["# CrispCAD materials", ...n.flatMap((c) => {
    const [d, w, M] = [1, 3, 5].map(($) => parseInt(c.slice($, $ + 2), 16) / 255);
    return [`newmtl ${s(c)}`, `Kd ${+d.toFixed(6)} ${+w.toFixed(6)} ${+M.toFixed(6)}`, "Ka 0 0 0", "Ks 0 0 0", "d 1", "illum 1", ""];
  })];
  return { obj: r.join(`
`) + `
`, mtl: a.join(`
`) };
}
function a0(e, t, n = []) {
  const { obj: s, mtl: r } = Sm(e, `${t}.mtl`);
  return $r({ [`${t}.obj`]: en(n.map((o) => `# ${o}
`).join("") + s), [`${t}.mtl`]: en(r) });
}
const qo = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }, Em = {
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
}, lo = (e) => Object.hasOwn(qo, e), Dt = (e) => new Error(p`The PLY file cannot be read: ${e}`);
function Am(e) {
  hi(e, "PLY");
  const t = new TextDecoder("latin1").decode(e.subarray(0, Math.min(e.length, 1048576))), n = t.search(/^end_header[ \t]*\r?$/m);
  if (!/^﻿?ply\r?\n/.test(t) || n < 0)
    throw Dt("no ply header");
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
        throw Dt(te);
      r = ie[1];
    } else if (ie[0] === "element") {
      const le = Number(ie[2]);
      if (ie.length !== 3 || !Number.isSafeInteger(le) || le < 0)
        throw Dt(te);
      o.push({ name: ie[1], count: le, properties: [] });
    } else if (ie[0] === "property") {
      const le = o.at(-1);
      if (!le)
        throw Dt(te);
      if (ie[1] === "list") {
        if (ie.length !== 5 || !lo(ie[2]) || !lo(ie[3]))
          throw Dt(te);
        le.properties.push({ kind: "list", countType: ie[2], itemType: ie[3], name: ie[4] });
      } else {
        if (ie.length !== 3 || !lo(ie[1]))
          throw Dt(te);
        le.properties.push({ kind: "scalar", type: ie[1], name: ie[2] });
      }
    } else
      throw Dt(te);
  }
  if (!r)
    throw Dt("no format");
  const i = o.find((te) => te.name === "vertex"), a = o.find((te) => te.name === "face");
  if (!i?.count || !a?.count)
    throw Dt(p("it needs vertex and face elements"));
  if (i.count * 3 > Xn * 4)
    throw new Error(p`The ${"PLY"} file has invalid or excessive triangle data.`);
  const c = (te) => i.properties.findIndex((ie) => ie.kind === "scalar" && ie.name === te), [d, w, M, $, A, h] = ["x", "y", "z", "red", "green", "blue"].map(c);
  if (d < 0 || w < 0 || M < 0)
    throw Dt(p("vertices need x, y and z"));
  const _ = a.properties.findIndex((te) => te.kind === "list" && (te.name === "vertex_indices" || te.name === "vertex_index"));
  if (_ < 0)
    throw Dt(p("faces need vertex_indices"));
  const N = r === "ascii" ? new TextDecoder().decode(e.subarray(s)).split(/\s+/).filter(Boolean) : void 0, E = new DataView(e.buffer, e.byteOffset, e.byteLength), P = r === "binary_little_endian";
  let B = 0, C = s;
  const D = (te) => {
    let ie;
    if (N) {
      if (B >= N.length)
        throw Dt(p("the data ends early"));
      ie = Number(N[B++]);
    } else {
      if (C + qo[te] > E.byteLength)
        throw Dt(p("the data ends early"));
      ie = Em[te](E, C, P), C += qo[te];
    }
    if (!Number.isFinite(ie))
      throw Dt(p("a value is not a number"));
    return ie;
  }, Z = [], ee = new Float64Array(i.count * 3), H = [0, 0, 0];
  let W = 0;
  const X = $ >= 0 && i.properties[$].type.startsWith("float") ? 255 : 1;
  for (const te of o)
    for (let ie = 0; ie < te.count; ie++) {
      const le = [];
      let ce;
      for (const [ue, l] of te.properties.entries()) {
        if (l.kind === "scalar") {
          le[ue] = D(l.type);
          continue;
        }
        const m = D(l.countType);
        if (!Number.isSafeInteger(m) || m < 0 || m > 1e6)
          throw Dt(p("a list has an invalid length"));
        const f = [];
        for (let u = 0; u < m; u++)
          f.push(D(l.itemType));
        te === a && ue === _ && (ce = f);
      }
      if (te === i)
        ee.set([le[d], le[w], le[M]], 3 * ie), $ >= 0 && A >= 0 && h >= 0 && (H[0] += le[$] * X, H[1] += le[A] * X, H[2] += le[h] * X, W++);
      else if (te === a && ce) {
        if (ce.some((ue) => !Number.isInteger(ue) || ue < 0 || ue >= i.count))
          throw new Error(p("The PLY file has a face that references a missing vertex."));
        for (let ue = 1; ue + 1 < ce.length; ue++)
          for (const l of [ce[0], ce[ue], ce[ue + 1]])
            Z.push(ee[3 * l], ee[3 * l + 1], ee[3 * l + 2]);
        if (Z.length > Xn)
          throw new Error(p`The ${"PLY"} file has invalid or excessive triangle data.`);
      }
    }
  return di([{ name: "", positions: Z, indices: [], ...W ? { color: fi(H[0] / W, H[1] / W, H[2] / W) } : {} }], "PLY");
}
const Cm = { micron: 1e-3, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1e3 }, qn = `(?:[^<>"']|"[^"<]*"|'[^'<]*')*`;
function pt(e, t) {
  for (const n of e.matchAll(/(?:^|\s)([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    if (n[1] === t)
      return n[2] ?? n[3];
}
const Om = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function uo(e) {
  if (e === void 0)
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length !== 12 || t.some((n) => !Number.isFinite(n)))
    throw new Error(p("The 3MF file has an invalid transform."));
  return [t[0], t[3], t[6], t[9], t[1], t[4], t[7], t[10], t[2], t[5], t[8], t[11]];
}
function Im(e, t) {
  const n = new Array(12).fill(0);
  for (let s = 0; s < 3; s++) {
    for (let r = 0; r < 3; r++)
      n[s * 4 + r] = e[s * 4] * t[r] + e[s * 4 + 1] * t[4 + r] + e[s * 4 + 2] * t[8 + r];
    n[s * 4 + 3] = e[s * 4] * t[3] + e[s * 4 + 1] * t[7] + e[s * 4 + 2] * t[11] + e[s * 4 + 3];
  }
  return n;
}
const nc = (e) => e[0] * (e[5] * e[10] - e[6] * e[9]) - e[1] * (e[4] * e[10] - e[6] * e[8]) + e[2] * (e[4] * e[9] - e[5] * e[8]), jm = (e) => e && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e) ? e.slice(0, 7).toLowerCase() : void 0;
function Nm(e) {
  hi(e, "3MF");
  let t;
  try {
    t = Kc(e);
  } catch {
    throw new Error(p("The 3MF file is not a readable ZIP archive."));
  }
  const n = (h) => `/${h.replace(/^\/+/, "")}`.toLowerCase(), s = new Map(Object.keys(t).map((h) => [n(h), h])), r = (h) => {
    const _ = s.get(n(h));
    return _ === void 0 ? void 0 : new TextDecoder().decode(t[_]);
  };
  let o;
  const i = r("_rels/.rels");
  if (i)
    for (const h of i.matchAll(/<Relationship\b([^>]*)\/?>/gi)) {
      const _ = pt(h[1], "Target");
      if (_ && /3dmodel$/.test(pt(h[1], "Type") ?? "") && s.has(n(_))) {
        o = _;
        break;
      }
    }
  if (o ?? (o = s.has(n("3D/3dmodel.model")) ? "3D/3dmodel.model" : void 0), !o || r(o) === void 0)
    throw new Error(p("The 3MF file has no 3D model part."));
  const a = /* @__PURE__ */ new Map(), c = (h) => {
    const _ = a.get(n(h));
    if (_)
      return _;
    const N = r(h);
    if (N === void 0)
      throw new Error(p`The 3MF file is missing the model part ${h}.`);
    const E = new RegExp(`<model\\b(${qn})>`, "i").exec(N)?.[1] ?? "", P = Cm[pt(E, "unit") ?? "millimeter"];
    if (P === void 0)
      throw new Error(p("The 3MF file uses an unsupported unit."));
    const B = [...E.matchAll(/(?:^|\s)xmlns:([A-Za-z_][\w.-]*)\s*=\s*"([^"]*)"/g)].find((W) => W[2] === "http://schemas.microsoft.com/3dmanufacturing/production/2015/06")?.[1], C = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<(?:[\\w]+:)?(basematerials|colorgroup)\\b(${qn})>([\\s\\S]*?)</(?:[\\w]+:)?\\1\\s*>`, "gi"))) {
      const X = pt(W[2], "id");
      X && C.set(X, [...W[3].matchAll(new RegExp(`<(?:[\\w]+:)?(?:base|color)\\b(${qn})/?>`, "gi"))].map((te) => jm(pt(te[1], "displaycolor") ?? pt(te[1], "color")) ?? ""));
    }
    const D = (W, X) => W === void 0 ? void 0 : C.get(W)?.[Number(X ?? 0)] || void 0, Z = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<object\\b(${qn})>([\\s\\S]*?)</object\\s*>`, "gi"))) {
      const X = pt(W[1], "id");
      if (!X)
        continue;
      const te = { name: pt(W[1], "name") !== void 0 ? Om(pt(W[1], "name")) : void 0, color: D(pt(W[1], "pid"), pt(W[1], "pindex")) }, ie = /<mesh\b[^>]*>([\s\S]*?)<\/mesh\s*>/i.exec(W[2])?.[1];
      if (ie !== void 0) {
        const le = [];
        for (const l of ie.matchAll(/<vertex\b([^>]*)\/?\s*>/gi))
          le.push(...["x", "y", "z"].map((m) => Number(pt(l[1], m))));
        if (le.some((l) => !Number.isFinite(l)))
          throw new Error(p("The 3MF file has invalid vertex coordinates."));
        const ce = [], ue = [];
        for (const l of ie.matchAll(/<triangle\b([^>]*)\/?\s*>/gi)) {
          const m = ["v1", "v2", "v3"].map((f) => Number(pt(l[1], f)));
          if (m.some((f) => !Number.isInteger(f) || f < 0 || f >= le.length / 3))
            throw new Error(p("The 3MF file has a triangle that references a missing vertex."));
          if (ce.push(m), ue.push(D(pt(l[1], "pid") ?? pt(W[1], "pid"), pt(l[1], "p1"))), ce.length * 9 > Xn)
            throw new Error(p`The ${"3MF"} file has invalid or excessive triangle data.`);
        }
        te.mesh = { vertices: le, triangles: ce, colors: ue };
      } else {
        const le = /<components\b[^>]*>([\s\S]*?)<\/components\s*>/i.exec(W[2])?.[1] ?? "";
        te.components = [...le.matchAll(new RegExp(`<component\\b(${qn})>`, "gi"))].map((ce) => ({ objectId: pt(ce[1], "objectid") ?? "", ...B && pt(ce[1], `${B}:path`) ? { path: pt(ce[1], `${B}:path`) } : {}, transform: uo(pt(ce[1], "transform")) }));
      }
      Z.set(X, te);
    }
    const ee = new RegExp(`<build\\b${qn}(?:/\\s*>|>([\\s\\S]*?)</build\\s*>)`, "i").exec(N), H = { unit: P, objects: Z, ...ee ? { build: ee[1] ?? "" } : {}, ...B ? { pathAttribute: `${B}:path` } : {} };
    return a.set(n(h), H), H;
  }, d = c(o), w = [];
  let M = 0;
  const $ = (h, _, N, E, P) => {
    if (P > 64)
      throw new Error(p("The 3MF file nests components too deeply."));
    const B = _ ? c(_) : d, C = B.objects.get(h);
    if (!C)
      throw new Error(p`The 3MF file references a missing object ${h}.`);
    if (E.color ?? (E.color = C.color), C.components) {
      for (const H of C.components)
        $(H.objectId, H.path ?? _, Im(N, H.transform), E, P + 1);
      return;
    }
    const D = C.mesh, Z = nc(N) < 0, ee = d.unit;
    if (nc(N) === 0)
      throw new Error(p("The 3MF file has an invalid transform."));
    if (E.color ?? (E.color = D.colors.find(Boolean)), M += D.triangles.length, M * 9 > Xn)
      throw new Error(p`The ${"3MF"} file has invalid or excessive triangle data.`);
    for (const [H, W, X] of D.triangles)
      for (const te of Z ? [H, X, W] : [H, W, X]) {
        const ie = D.vertices[3 * te], le = D.vertices[3 * te + 1], ce = D.vertices[3 * te + 2];
        E.positions.push((N[0] * ie + N[1] * le + N[2] * ce + N[3]) * ee, (N[4] * ie + N[5] * le + N[6] * ce + N[7]) * ee, (N[8] * ie + N[9] * le + N[10] * ce + N[11]) * ee);
      }
  }, A = d.build !== void 0 ? [...d.build.matchAll(new RegExp(`<item\\b(${qn})>`, "gi"))].map((h) => ({ objectId: pt(h[1], "objectid") ?? "", path: d.pathAttribute ? pt(h[1], d.pathAttribute) : void 0, transform: uo(pt(h[1], "transform")) })) : [...d.objects.keys()].map((h) => ({ objectId: h, path: void 0, transform: uo(void 0) }));
  for (const h of A) {
    const N = { name: (h.path ? c(h.path) : d).objects.get(h.objectId)?.name?.trim() || p`Object ${h.objectId}`, positions: [], indices: [], ...h.path ? {} : { objectId: h.objectId } };
    $(h.objectId, h.path, h.transform, N, 0), w.push(N);
  }
  return di(w, "3MF");
}
const gt = 1e-3, Dm = 1e-3, lr = 1e-6, fo = 1e-9, ho = 1e-12, Tm = 1e-6, mo = 1e-9, Tt = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), ds = (e, t) => {
  const s = e.trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || t;
  return /^[a-zA-Z_]/.test(s) ? s : `_${s}`;
}, mt = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : e;
  return Number(t.toFixed(9)).toString();
}, Yn = (e) => `${mt(e[0])} ${mt(e[1])} ${mt(e[2])}`;
function _m(e) {
  const t = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());
  return t ? `${mt(parseInt(t[1], 16) / 255)} ${mt(parseInt(t[2], 16) / 255)} ${mt(parseInt(t[3], 16) / 255)} 1` : "0.8 0.8 0.8 1";
}
function Pm(e, t) {
  const n = e.indices.length / 3, s = new Uint8Array(84 + n * 50), r = new DataView(s.buffer);
  s.set(new TextEncoder().encode("CrispCAD URDF | metres")), r.setUint32(80, n, !0);
  const o = e.positions, i = e.indices, a = t[0], c = t[1], d = t[2];
  let w = 84;
  for (let M = 0; M < i.length; M += 3) {
    const $ = i[M] * 3, A = i[M + 1] * 3, h = i[M + 2] * 3, _ = o[$] * gt - a, N = o[$ + 1] * gt - c, E = o[$ + 2] * gt - d, P = o[A] * gt - a, B = o[A + 1] * gt - c, C = o[A + 2] * gt - d, D = o[h] * gt - a, Z = o[h + 1] * gt - c, ee = o[h + 2] * gt - d, H = P - _, W = B - N, X = C - E, te = D - _, ie = Z - N, le = ee - E, ce = W * le - X * ie, ue = X * te - H * le, l = H * ie - W * te, m = Math.hypot(ce, ue, l) || 1;
    r.setFloat32(w, ce / m, !0), r.setFloat32(w + 4, ue / m, !0), r.setFloat32(w + 8, l / m, !0), r.setFloat32(w + 12, _, !0), r.setFloat32(w + 16, N, !0), r.setFloat32(w + 20, E, !0), r.setFloat32(w + 24, P, !0), r.setFloat32(w + 28, B, !0), r.setFloat32(w + 32, C, !0), r.setFloat32(w + 36, D, !0), r.setFloat32(w + 40, Z, !0), r.setFloat32(w + 44, ee, !0), w += 50;
  }
  return s;
}
const Rm = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
};
function Lm(e, t, n = {}) {
  const s = t.filter((ue) => !ue.reference && !ue.hole && ue.indices.length > 0);
  if (!s.length)
    throw new Error(p("The design has no solid triangles to export"));
  const r = ds(n.name ?? e.title ?? "robot", "robot"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = cn().densityKgM3, a = /* @__PURE__ */ new Set(["world"]), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const ue of s) {
    d.set(ue.id, ue);
    const l = ds(ue.name || ue.id, "link");
    let m = l, f = 2;
    for (; a.has(m); )
      m = `${l}_${f++}`;
    a.add(m), c.set(ue.id, m);
  }
  const w = (e.joints ?? []).filter((ue) => d.has(ue.bodyA) && d.has(ue.bodyB)), M = /* @__PURE__ */ new Map();
  for (const ue of s)
    M.set(ue.id, []);
  for (const ue of w)
    M.get(ue.bodyA).push({ joint: ue, other: ue.bodyB, reversed: !1 }), M.get(ue.bodyB).push({ joint: ue, other: ue.bodyA, reversed: !0 });
  const $ = [...s].sort((ue, l) => {
    const m = e.nodes[ue.id]?.physics?.motion === "static" ? 0 : 1, f = e.nodes[l.id]?.physics?.motion === "static" ? 0 : 1;
    return m - f;
  }).map((ue) => ue.id), A = /* @__PURE__ */ new Set(), h = [], _ = [], N = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Map(), P = (ue, l) => {
    const m = e.nodes[ue.bodyA], f = e.nodes[ue.bodyB], u = l ? f : m, y = l ? ue.anchorB : ue.anchorA, x = l ? ue.axisB : ue.axisA, T = u ? Bn(y, u.transform) : y, q = u ? Qt(x, u.transform.rotation) : x, F = Rm(l ? [-q[0], -q[1], -q[2]] : q);
    return {
      anchorM: [T[0] * gt, T[1] * gt, T[2] * gt],
      axisWorld: F
    };
  };
  for (const ue of $) {
    if (A.has(ue))
      continue;
    A.add(ue), h.push(ue), E.set(ue, [0, 0, 0]);
    const l = [ue];
    for (; l.length; ) {
      const m = l.shift();
      for (const f of M.get(m) ?? []) {
        if (A.has(f.other))
          continue;
        A.add(f.other), N.add(f.joint.id);
        const { anchorM: u, axisWorld: y } = P(f.joint, f.reversed);
        E.set(f.other, u), _.push({
          joint: f.joint,
          parentId: m,
          childId: f.other,
          reversed: f.reversed,
          anchorM: u,
          axisWorld: y
        }), l.push(f.other);
      }
    }
  }
  const B = w.filter((ue) => !N.has(ue.id)).map((ue) => ue.id), C = ni(s), D = new Map(C.map((ue) => [ue.id, ue])), Z = {}, ee = [], H = ['<?xml version="1.0" encoding="UTF-8"?>'];
  if (n.credits?.length)
    for (const ue of n.credits)
      H.push(`<!-- ${ue.replace(/--/g, "- -")} -->`);
  B.length && H.push(`<!-- Note: URDF is a kinematic tree; closed-loop joints omitted: ${B.map((ue) => ue.replace(/--/g, "- -")).join(", ")} -->`), H.push(`<robot name="${Tt(r)}">`);
  const W = h.length > 1;
  W && H.push('  <link name="world"/>');
  let X = 0;
  for (const ue of s) {
    const l = c.get(ue.id), m = E.get(ue.id) ?? [0, 0, 0], f = `${o}/${l}.stl`;
    Z[f] = Pm(ue, m);
    const u = e.nodes[ue.id], y = u?.physics?.densityKgM3 ?? i, x = u?.physics?.massOverride, T = D.get(ue.id), q = T ? ri(T, y) : null, F = q ? Math.max(fo, Math.abs(q.massG) * Dm) : fo, G = x?.massKg !== void 0 ? Math.max(fo, x.massKg) : F;
    X += G;
    const V = x?.centerOfMassMm && u ? Bn(x.centerOfMassMm, u.transform) : q ? q.centroidMm : null, re = V ? [
      V[0] * gt - m[0],
      V[1] * gt - m[1],
      V[2] * gt - m[2]
    ] : [0, 0, 0];
    let K = q?.inertiaKgMm2;
    if (x?.inertiaKgMm2 && u) {
      const [de, U, fe] = x.inertiaKgMm2, be = Qt([1, 0, 0], u.transform.rotation), ge = Qt([0, 1, 0], u.transform.rotation), xe = Qt([0, 0, 1], u.transform.rotation);
      K = [0, 1, 2].map((Ne) => [0, 1, 2].map((Ae) => be[Ne] * de * be[Ae] + ge[Ne] * U * ge[Ae] + xe[Ne] * fe * xe[Ae]));
    } else if (x?.massKg !== void 0 && K && F > 0) {
      const de = G / F;
      K = K.map((U) => U.map((fe) => fe * de));
    }
    const ae = Math.max(ho, (K?.[0]?.[0] ?? 0) * lr), pe = Math.max(ho, (K?.[1]?.[1] ?? 0) * lr), ve = Math.max(ho, (K?.[2]?.[2] ?? 0) * lr), Oe = (K?.[0]?.[1] ?? 0) * lr, L = (K?.[0]?.[2] ?? 0) * lr, R = (K?.[1]?.[2] ?? 0) * lr;
    H.push(`  <link name="${Tt(l)}">`), H.push("    <inertial>"), H.push(`      <origin xyz="${Yn(re)}" rpy="0 0 0"/>`), H.push(`      <mass value="${mt(G)}"/>`), H.push(`      <inertia ixx="${mt(ae)}" ixy="${mt(Oe)}" ixz="${mt(L)}" iyy="${mt(pe)}" iyz="${mt(R)}" izz="${mt(ve)}"/>`), H.push("    </inertial>"), H.push("    <visual>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push(`      <material name="${Tt(l)}_mat"><color rgba="${_m(ue.color)}"/></material>`), H.push("    </visual>");
    const z = u?.physics?.collisionMode ?? "compound";
    if (z === "box") {
      const de = [
        (ue.bounds.min[0] + ue.bounds.max[0]) * 0.5 * gt - m[0],
        (ue.bounds.min[1] + ue.bounds.max[1]) * 0.5 * gt - m[1],
        (ue.bounds.min[2] + ue.bounds.max[2]) * 0.5 * gt - m[2]
      ], U = [
        Math.max(1e-6, (ue.bounds.max[0] - ue.bounds.min[0]) * gt),
        Math.max(1e-6, (ue.bounds.max[1] - ue.bounds.min[1]) * gt),
        Math.max(1e-6, (ue.bounds.max[2] - ue.bounds.min[2]) * gt)
      ];
      H.push("    <collision>"), H.push(`      <origin xyz="${Yn(de)}" rpy="0 0 0"/>`), H.push(`      <geometry><box size="${Yn(U)}"/></geometry>`), H.push("    </collision>");
    } else z !== "none" && (H.push("    <collision>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push("    </collision>"));
    H.push("  </link>"), ee.push({ id: ue.id, linkName: l, meshFile: f, massKg: G, originM: m });
  }
  const te = /* @__PURE__ */ new Set(), ie = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Map();
  for (const ue of _) {
    const l = ds(ue.joint.id, "joint");
    let m = l, f = 2;
    for (; te.has(m); )
      m = `${l}_${f++}`;
    te.add(m), ie.set(ue.joint.id, m), le.set(ue.joint.id, ue.reversed);
  }
  const ce = [];
  if (W)
    for (const ue of h) {
      const l = c.get(ue), m = ds(`world_to_${l}`, "world_joint");
      H.push(`  <joint name="${Tt(m)}" type="fixed">`), H.push('    <parent link="world"/>'), H.push(`    <child link="${Tt(l)}"/>`), H.push('    <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push("  </joint>"), ce.push({ id: m, urdfName: m, type: "fixed", parent: "world", child: l });
    }
  for (const ue of _) {
    const { joint: l, parentId: m, childId: f, reversed: u, anchorM: y, axisWorld: x } = ue, T = c.get(m), q = c.get(f), F = E.get(m) ?? [0, 0, 0], G = [
      y[0] - F[0],
      y[1] - F[1],
      y[2] - F[2]
    ], V = ie.get(l.id);
    if (l.kind === "pivot") {
      const ae = `${V}_pivot_x`, pe = `${V}_pivot_y`;
      for (const R of [ae, pe])
        H.push(`  <link name="${Tt(R)}">`), H.push("    <inertial>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <mass value="${mt(Tm)}"/>`), H.push(`      <inertia ixx="${mt(mo)}" ixy="0" ixz="0" iyy="${mt(mo)}" iyz="0" izz="${mt(mo)}"/>`), H.push("    </inertial>"), H.push("  </link>");
      const ve = [
        [`${V}_rx`, T, ae, G, [1, 0, 0]],
        [`${V}_ry`, ae, pe, [0, 0, 0], [0, 1, 0]],
        [`${V}_rz`, pe, q, [0, 0, 0], [0, 0, 1]]
      ], Oe = l.coneAngle !== void 0, L = Oe ? "revolute" : "continuous";
      for (const [R, z, de, U, fe] of ve)
        H.push(`  <joint name="${Tt(R)}" type="${L}">`), H.push(`    <parent link="${Tt(z)}"/>`), H.push(`    <child link="${Tt(de)}"/>`), H.push(`    <origin xyz="${Yn(U)}" rpy="0 0 0"/>`), H.push(`    <axis xyz="${Yn(fe)}"/>`), Oe ? H.push(`    <limit lower="${mt(-l.coneAngle)}" upper="${mt(l.coneAngle)}" effort="10" velocity="6"/>`) : H.push('    <limit effort="10" velocity="6"/>'), H.push("  </joint>");
      ce.push({ id: l.id, urdfName: V, type: "pivot-3dof", parent: T, child: q });
      continue;
    }
    const re = l.limits ? u ? [-l.limits[1], -l.limits[0]] : l.limits : void 0;
    let K;
    if (l.kind === "fixed" ? K = "fixed" : l.kind === "slider" ? K = "prismatic" : K = re ? "revolute" : "continuous", H.push(`  <joint name="${Tt(V)}" type="${K}">`), H.push(`    <parent link="${Tt(T)}"/>`), H.push(`    <child link="${Tt(q)}"/>`), H.push(`    <origin xyz="${Yn(G)}" rpy="0 0 0"/>`), K !== "fixed" && H.push(`    <axis xyz="${Yn(x)}"/>`), K === "revolute" && re)
      H.push(`    <limit lower="${mt(re[0])}" upper="${mt(re[1])}" effort="10" velocity="6"/>`);
    else if (K === "continuous")
      H.push('    <limit effort="10" velocity="6"/>');
    else if (K === "prismatic") {
      const ae = (re ? re[0] : -1e3) * gt, pe = (re ? re[1] : 1e3) * gt;
      H.push(`    <limit lower="${mt(ae)}" upper="${mt(pe)}" effort="50" velocity="1"/>`);
    }
    if (l.gearMesh && ie.has(l.gearMesh.joint)) {
      const ae = ie.get(l.gearMesh.joint), pe = u !== !!le.get(l.gearMesh.joint) ? -1 : 1, ve = l.gearMesh.ratio * pe;
      H.push(`    <mimic joint="${Tt(ae)}" multiplier="${mt(ve)}" offset="0"/>`);
    }
    H.push("  </joint>"), ce.push({ id: l.id, urdfName: V, type: K, parent: T, child: q });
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
function c0(e, t, n = {}) {
  const { urdf: s, meshes: r, report: o } = Lm(e, t, n), i = {
    [`${o.robotName}.urdf`]: en(s),
    ...r
  }, a = $r(i);
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(p("The URDF archive exceeds 64 MiB; no export was delivered."));
  return { bytes: a, report: o };
}
const bt = 1e-3, Fm = 1e-3, ur = 1e-6, po = 1e-9, go = 1e-12;
function He(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Nr(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function rc(e, t) {
  let n = e, s = 2;
  for (; t.has(n); )
    n = `${e}_${s++}`;
  return t.add(n), n;
}
function jt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function _n(e) {
  return e.map(jt).join(" ");
}
function Bm(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16), s = (n >> 16 & 255) / 255, r = (n >> 8 & 255) / 255, o = (n & 255) / 255;
  return `${jt(s)} ${jt(r)} ${jt(o)} 1`;
}
function zm(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function Um(e, t) {
  const { positions: n, indices: s } = e, r = Math.floor(s.length / 3), o = new ArrayBuffer(84 + r * 50), i = new DataView(o), a = new TextEncoder().encode(`CrispCAD MJCF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(o, 0, a.length).set(a), i.setUint32(80, r, !0);
  let c = 84;
  for (let d = 0; d < s.length; d += 3) {
    const w = s[d] * 3, M = s[d + 1] * 3, $ = s[d + 2] * 3, A = n[w] * bt - t[0], h = n[w + 1] * bt - t[1], _ = n[w + 2] * bt - t[2], N = n[M] * bt - t[0], E = n[M + 1] * bt - t[1], P = n[M + 2] * bt - t[2], B = n[$] * bt - t[0], C = n[$ + 1] * bt - t[1], D = n[$ + 2] * bt - t[2], Z = N - A, ee = E - h, H = P - _, W = B - A, X = C - h, te = D - _;
    let ie = ee * te - H * X, le = H * W - Z * te, ce = Z * X - ee * W;
    const ue = Math.hypot(ie, le, ce);
    ue > 0 ? (ie /= ue, le /= ue, ce /= ue) : (ie = 0, le = 0, ce = 0), i.setFloat32(c, ie, !0), c += 4, i.setFloat32(c, le, !0), c += 4, i.setFloat32(c, ce, !0), c += 4, i.setFloat32(c, A, !0), c += 4, i.setFloat32(c, h, !0), c += 4, i.setFloat32(c, _, !0), c += 4, i.setFloat32(c, N, !0), c += 4, i.setFloat32(c, E, !0), c += 4, i.setFloat32(c, P, !0), c += 4, i.setFloat32(c, B, !0), c += 4, i.setFloat32(c, C, !0), c += 4, i.setFloat32(c, D, !0), c += 4, i.setUint16(c, 0, !0), c += 2;
  }
  return new Uint8Array(o);
}
function Vm(e, t, n = {}) {
  const s = t.filter((x) => !x.reference && !x.hole && x.indices.length > 0);
  if (!s.length)
    throw new Error(p("There are no solid bodies to export"));
  const r = Nr(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = kd(e), a = new Map(s.map((x) => [x.id, x])), c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
  for (const x of s)
    d.set(x.id, rc(Nr(x.name, `body_${x.id.slice(0, 6)}`), c));
  const w = (e.joints ?? []).filter((x) => a.has(x.bodyA) && a.has(x.bodyB)), M = /* @__PURE__ */ new Map();
  for (const x of s)
    M.set(x.id, []);
  for (const x of w)
    M.get(x.bodyA).push(x), M.get(x.bodyB).push(x);
  const $ = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), _ = [], N = [], E = (x) => e.nodes[x]?.physics?.motion === "static", P = [...s.map((x) => x.id)].sort((x, T) => Number(E(T)) - Number(E(x))), B = (x, T) => {
    const q = T ? x.bodyB : x.bodyA, F = e.nodes[q], G = T ? x.anchorB : x.anchorA, V = T ? x.axisB : x.axisA, re = F ? Bn(G, F.transform) : G, K = F ? Qt(V, F.transform.rotation) : V, ae = zm(T ? [-K[0], -K[1], -K[2]] : K);
    return {
      anchorWorldM: [re[0] * bt, re[1] * bt, re[2] * bt],
      axisWorld: ae
    };
  };
  for (const x of P) {
    if ($.has(x))
      continue;
    $.add(x), N.push(x);
    const T = [x];
    for (; T.length; ) {
      const q = T.shift();
      for (const F of M.get(q) ?? []) {
        if (h.has(F.id))
          continue;
        const G = F.bodyA === q ? F.bodyB : F.bodyA;
        if ($.has(G))
          continue;
        $.add(G), h.add(F.id);
        const V = F.bodyB === q, { anchorWorldM: re, axisWorld: K } = B(F, V), ae = A.get(q) ?? [];
        ae.push({ joint: F, parentId: q, childId: G, flipped: V, anchorWorldM: re, axisWorld: K }), A.set(q, ae), T.push(G);
      }
    }
  }
  for (const x of w)
    h.has(x.id) || _.push(x);
  const C = /* @__PURE__ */ new Map();
  for (const x of N) {
    C.set(x, [0, 0, 0]);
    const T = [x];
    for (; T.length; ) {
      const q = T.pop();
      for (const F of A.get(q) ?? [])
        C.set(F.childId, F.anchorWorldM), T.push(F.childId);
    }
  }
  const D = ni(s), Z = new Map(D.map((x) => [x.id, x])), ee = cn().densityKgM3, H = {}, W = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Map(), te = [];
  let ie = 0;
  const le = ['<?xml version="1.0" encoding="utf-8"?>'];
  le.push("<!-- Generated by CrispCAD (MJCF / MuJoCo XML) -->");
  for (const x of n.credits ?? [])
    le.push(`<!-- ${x.replace(/--/g, "- -")} -->`);
  le.push(`<mujoco model="${He(r)}">`), le.push(`  <compiler angle="radian" meshdir="${He(o)}" autolimits="true"/>`), le.push(`  <option gravity="${_n(i.gravity)}" timestep="0.005"/>`), le.push("  <asset>");
  for (const x of s) {
    const T = d.get(x.id), q = C.get(x.id) ?? [0, 0, 0], F = `${T}.stl`;
    H[`${o}/${F}`] = Um(x, q), le.push(`    <mesh name="${He(T)}_mesh" file="${He(F)}"/>`);
  }
  le.push("  </asset>");
  const ce = (x, T, q, F) => {
    const G = a.get(x), V = e.nodes[x], re = d.get(x), K = C.get(x) ?? [0, 0, 0], ae = [
      K[0] - T[0],
      K[1] - T[1],
      K[2] - T[2]
    ];
    if (le.push(`${F}<body name="${He(re)}" pos="${_n(ae)}">`), !q)
      E(x) || le.push(`${F}  <freejoint name="${He(re)}_free"/>`);
    else if (q.joint.kind !== "fixed") {
      const Fe = q.joint, We = rc(Nr(Fe.control?.port ? `joint_${Fe.control.port}` : `${Fe.kind}_${re}`, `joint_${Fe.id.slice(0, 6)}`), W);
      X.set(Fe.id, We);
      const kt = Fe.kind === "hinge" ? "hinge" : Fe.kind === "slider" ? "slide" : "ball", Mt = [`name="${He(We)}"`, `type="${kt}"`, 'pos="0 0 0"'];
      if (kt !== "ball" && Mt.push(`axis="${_n(q.axisWorld)}"`), Fe.limits && (Fe.kind === "hinge" || Fe.kind === "slider")) {
        const st = Fe.kind === "slider" ? bt : 1, [tn, nn] = q.flipped ? [-Fe.limits[1] * st, -Fe.limits[0] * st] : [Fe.limits[0] * st, Fe.limits[1] * st];
        Mt.push('limited="true"', `range="${jt(tn)} ${jt(nn)}"`);
      } else Fe.kind === "pivot" && Fe.coneAngle !== void 0 && Mt.push('limited="true"', `range="0 ${jt(Fe.coneAngle)}"`);
      if (Fe.spring && (Fe.spring.stiffness > 0 && Mt.push(`stiffness="${jt(Fe.spring.stiffness)}"`), Fe.spring.damping > 0 && Mt.push(`damping="${jt(Fe.spring.damping)}"`), Fe.spring.rest !== void 0)) {
        const st = (Fe.kind === "slider" ? Fe.spring.rest * bt : Fe.spring.rest) * (q.flipped ? -1 : 1);
        Mt.push(`springref="${jt(st)}"`);
      }
      if (le.push(`${F}  <joint ${Mt.join(" ")}/>`), Fe.drive) {
        const st = jt(Fe.drive.maxEffort);
        Fe.drive.mode === "position" ? te.push(`    <position name="${He(We)}_act" joint="${He(We)}" kp="20" forcerange="-${st} ${st}"/>`) : Fe.drive.mode === "velocity" ? te.push(`    <velocity name="${He(We)}_act" joint="${He(We)}" kv="5" forcerange="-${st} ${st}"/>`) : te.push(`    <motor name="${He(We)}_act" joint="${He(We)}" ctrlrange="-${st} ${st}" forcerange="-${st} ${st}"/>`);
      } else if (Fe.control?.port) {
        const st = Fe.kind === "slider" ? "10" : "1";
        te.push(`    <velocity name="${He(We)}_motor" joint="${He(We)}" kv="5" forcerange="-${st} ${st}"/>`);
      }
    }
    const pe = V?.physics?.densityKgM3 ?? ee, ve = V?.physics?.massOverride, Oe = Z.get(x), L = Oe ? ri(Oe, pe) : null, R = L ? Math.max(po, Math.abs(L.massG) * Fm) : po, z = ve?.massKg !== void 0 ? Math.max(po, ve.massKg) : R;
    ie += z;
    const de = ve?.centerOfMassMm && V ? Bn(ve.centerOfMassMm, V.transform) : L ? L.centroidMm : null, U = de ? [de[0] * bt - K[0], de[1] * bt - K[1], de[2] * bt - K[2]] : [0, 0, 0];
    let fe = L?.inertiaKgMm2;
    if (ve?.inertiaKgMm2 && V) {
      const [Fe, We, kt] = ve.inertiaKgMm2, Mt = Qt([1, 0, 0], V.transform.rotation), st = Qt([0, 1, 0], V.transform.rotation), tn = Qt([0, 0, 1], V.transform.rotation);
      fe = [0, 1, 2].map((nn) => [0, 1, 2].map((On) => Mt[nn] * Fe * Mt[On] + st[nn] * We * st[On] + tn[nn] * kt * tn[On]));
    } else if (ve?.massKg !== void 0 && fe && R > 0) {
      const Fe = z / R;
      fe = fe.map((We) => We.map((kt) => kt * Fe));
    }
    const be = Math.max(go, (fe?.[0]?.[0] ?? 0) * ur), ge = Math.max(go, (fe?.[1]?.[1] ?? 0) * ur), xe = Math.max(go, (fe?.[2]?.[2] ?? 0) * ur), Ne = (fe?.[0]?.[1] ?? 0) * ur, Ae = (fe?.[0]?.[2] ?? 0) * ur, _e = (fe?.[1]?.[2] ?? 0) * ur;
    le.push(`${F}  <inertial pos="${_n(U)}" mass="${jt(z)}" fullinertia="${_n([be, ge, xe, Ne, Ae, _e])}"/>`);
    const Ve = V?.physics?.collisionMode ?? "compound", qe = V?.physics?.friction ?? cn().friction, Qe = Bm(G.color);
    if (Ve === "none")
      le.push(`${F}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
    else if (Ve === "box") {
      le.push(`${F}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
      const Fe = [
        (G.bounds.min[0] + G.bounds.max[0]) * 0.5 * bt - K[0],
        (G.bounds.min[1] + G.bounds.max[1]) * 0.5 * bt - K[1],
        (G.bounds.min[2] + G.bounds.max[2]) * 0.5 * bt - K[2]
      ], We = [
        Math.max(1e-5, (G.bounds.max[0] - G.bounds.min[0]) * 0.5 * bt),
        Math.max(1e-5, (G.bounds.max[1] - G.bounds.min[1]) * 0.5 * bt),
        Math.max(1e-5, (G.bounds.max[2] - G.bounds.min[2]) * 0.5 * bt)
      ];
      le.push(`${F}  <geom name="${He(re)}_col" type="box" pos="${_n(Fe)}" size="${_n(We)}" friction="${jt(qe)} 0.005 0.0001" rgba="0 0 0 0"/>`);
    } else
      le.push(`${F}  <geom name="${He(re)}_geom" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" friction="${jt(qe)} 0.005 0.0001"/>`);
    for (const Fe of A.get(x) ?? [])
      ce(Fe.childId, K, Fe, `${F}  `);
    le.push(`${F}</body>`);
  };
  le.push("  <worldbody>"), i.ground !== !1 && le.push(`    <geom name="ground" type="plane" pos="0 0 0" size="2 2 0.01" friction="${jt(i.groundFriction)} 0.005 0.0001" rgba="0.85 0.87 0.9 1"/>`);
  for (const x of N)
    ce(x, [0, 0, 0], void 0, "    ");
  le.push("  </worldbody>");
  const ue = /* @__PURE__ */ new Set(), l = [], m = (x, T) => {
    if (x === T || !d.has(x) || !d.has(T))
      return;
    const q = x < T ? `${x}\0${T}` : `${T}\0${x}`;
    ue.has(q) || (ue.add(q), l.push(`    <exclude body1="${He(d.get(x))}" body2="${He(d.get(T))}"/>`));
  };
  for (const [x, T] of i.collisionExclusions ?? [])
    m(x, T);
  for (const x of w)
    (x.collideConnected === !1 || i.ignoreJointedCollisions === !0 && x.collideConnected !== !0) && m(x.bodyA, x.bodyB);
  l.length && (le.push("  <contact>"), le.push(...l), le.push("  </contact>"));
  const f = [], u = [], y = [];
  for (const x of _) {
    const T = d.get(x.bodyA), q = d.get(x.bodyB), F = `loop_${Nr(x.id, "joint")}`;
    if (u.push(x.id), x.kind === "fixed")
      f.push(`    <weld name="${He(F)}" body1="${He(T)}" body2="${He(q)}"/>`);
    else {
      const { anchorWorldM: G } = B(x, !1), V = C.get(x.bodyA) ?? [0, 0, 0], re = [
        G[0] - V[0],
        G[1] - V[1],
        G[2] - V[2]
      ];
      f.push(`    <connect name="${He(F)}" body1="${He(T)}" body2="${He(q)}" anchor="${_n(re)}"/>`);
    }
  }
  for (const x of w) {
    if (x.kind !== "hinge" || !x.gearMesh)
      continue;
    const T = X.get(x.id), q = X.get(x.gearMesh.joint);
    if (!T || !q)
      continue;
    const F = `gear_${Nr(x.id, "pair")}`;
    y.push(x.id), f.push(`    <joint name="${He(F)}" joint1="${He(q)}" joint2="${He(T)}" polycoef="0 ${jt(x.gearMesh.ratio)} 0 0 0"/>`);
  }
  return f.length && (le.push("  <equality>"), le.push(...f), le.push("  </equality>")), te.length && (le.push("  <actuator>"), le.push(...te), le.push("  </actuator>")), le.push("</mujoco>"), {
    xml: `${le.join(`
`)}
`,
    meshes: H,
    report: {
      modelName: r,
      bodyCount: s.length,
      treeJointCount: h.size,
      loopEqualityConstraints: u,
      gearEqualityConstraints: y,
      actuatorCount: te.length,
      contactExclusionCount: l.length,
      totalMassKg: ie
    }
  };
}
function l0(e, t, n = {}) {
  const { xml: s, meshes: r, report: o } = Vm(e, t, n), i = { [`${o.modelName}.xml`]: en(s) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: $r(i, { level: 6 }), report: o };
}
const yt = 1e-3, Jm = 1e-3, fr = 1e-6, bo = 1e-9, yo = 1e-12;
function Gt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function wo(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function sc(e, t) {
  let n = e, s = 2;
  for (; t.has(n); )
    n = `${e}_${s++}`;
  return t.add(n), n;
}
function xt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Dr(e) {
  return e.map(xt).join(" ");
}
function Km(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16);
  return `${xt((n >> 16 & 255) / 255)} ${xt((n >> 8 & 255) / 255)} ${xt((n & 255) / 255)} 1`;
}
function qm(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function Ym(e) {
  const { positions: t, indices: n } = e, s = Math.floor(n.length / 3), r = new ArrayBuffer(84 + s * 50), o = new DataView(r), i = new TextEncoder().encode(`CrispCAD SDF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(r, 0, i.length).set(i), o.setUint32(80, s, !0);
  let a = 84;
  for (let c = 0; c < n.length; c += 3) {
    const d = n[c] * 3, w = n[c + 1] * 3, M = n[c + 2] * 3, $ = t[d] * yt, A = t[d + 1] * yt, h = t[d + 2] * yt, _ = t[w] * yt, N = t[w + 1] * yt, E = t[w + 2] * yt, P = t[M] * yt, B = t[M + 1] * yt, C = t[M + 2] * yt, D = _ - $, Z = N - A, ee = E - h, H = P - $, W = B - A, X = C - h;
    let te = Z * X - ee * W, ie = ee * H - D * X, le = D * W - Z * H;
    const ce = Math.hypot(te, ie, le);
    ce > 0 ? (te /= ce, ie /= ce, le /= ce) : (te = 0, ie = 0, le = 0), o.setFloat32(a, te, !0), a += 4, o.setFloat32(a, ie, !0), a += 4, o.setFloat32(a, le, !0), a += 4, o.setFloat32(a, $, !0), a += 4, o.setFloat32(a, A, !0), a += 4, o.setFloat32(a, h, !0), a += 4, o.setFloat32(a, _, !0), a += 4, o.setFloat32(a, N, !0), a += 4, o.setFloat32(a, E, !0), a += 4, o.setFloat32(a, P, !0), a += 4, o.setFloat32(a, B, !0), a += 4, o.setFloat32(a, C, !0), a += 4, o.setUint16(a, 0, !0), a += 2;
  }
  return new Uint8Array(r);
}
function Gm(e, t, n = {}) {
  const s = t.filter((E) => !E.reference && !E.hole && E.indices.length > 0);
  if (!s.length)
    throw new Error(p("There are no solid bodies to export"));
  const r = wo(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = new Map(s.map((E) => [E.id, E])), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const E of s)
    c.set(E.id, sc(wo(E.name, `link_${E.id.slice(0, 6)}`), a));
  const d = ni(s), w = new Map(d.map((E) => [E.id, E])), M = cn().densityKgM3, $ = {};
  let A = 0;
  const h = ['<?xml version="1.0" encoding="utf-8"?>'];
  h.push("<!-- Generated by CrispCAD (SDFormat 1.9) -->");
  for (const E of n.credits ?? [])
    h.push(`<!-- ${E.replace(/--/g, "- -")} -->`);
  h.push('<sdf version="1.9">'), h.push(`  <model name="${Gt(r)}">`);
  for (const E of s) {
    const P = c.get(E.id), B = e.nodes[E.id], C = `${o}/${P}.stl`;
    $[C] = Ym(E);
    const D = B?.physics?.densityKgM3 ?? M, Z = B?.physics?.massOverride, ee = w.get(E.id), H = ee ? ri(ee, D) : null, W = H ? Math.max(bo, Math.abs(H.massG) * Jm) : bo, X = Z?.massKg !== void 0 ? Math.max(bo, Z.massKg) : W;
    A += X;
    const te = Z?.centerOfMassMm && B ? Bn(Z.centerOfMassMm, B.transform) : H ? H.centroidMm : null, ie = te ? [te[0] * yt, te[1] * yt, te[2] * yt] : [0, 0, 0];
    let le = H?.inertiaKgMm2;
    if (Z?.inertiaKgMm2 && B) {
      const [q, F, G] = Z.inertiaKgMm2, V = Qt([1, 0, 0], B.transform.rotation), re = Qt([0, 1, 0], B.transform.rotation), K = Qt([0, 0, 1], B.transform.rotation);
      le = [0, 1, 2].map((ae) => [0, 1, 2].map((pe) => V[ae] * q * V[pe] + re[ae] * F * re[pe] + K[ae] * G * K[pe]));
    } else if (Z?.massKg !== void 0 && le && W > 0) {
      const q = X / W;
      le = le.map((F) => F.map((G) => G * q));
    }
    const ce = Math.max(yo, (le?.[0]?.[0] ?? 0) * fr), ue = Math.max(yo, (le?.[1]?.[1] ?? 0) * fr), l = Math.max(yo, (le?.[2]?.[2] ?? 0) * fr), m = (le?.[0]?.[1] ?? 0) * fr, f = (le?.[0]?.[2] ?? 0) * fr, u = (le?.[1]?.[2] ?? 0) * fr, y = B?.physics?.friction ?? cn().friction, x = B?.physics?.collisionMode ?? "compound", T = Km(E.color);
    if (h.push(`    <link name="${Gt(P)}">`), h.push("      <pose>0 0 0 0 0 0</pose>"), h.push("      <inertial>"), h.push(`        <pose>${Dr(ie)} 0 0 0</pose>`), h.push(`        <mass>${xt(X)}</mass>`), h.push("        <inertia>"), h.push(`          <ixx>${xt(ce)}</ixx><ixy>${xt(m)}</ixy><ixz>${xt(f)}</ixz>`), h.push(`          <iyy>${xt(ue)}</iyy><iyz>${xt(u)}</iyz><izz>${xt(l)}</izz>`), h.push("        </inertia>"), h.push("      </inertial>"), h.push(`      <visual name="${Gt(P)}_visual">`), h.push(`        <geometry><mesh><uri>${Gt(C)}</uri></mesh></geometry>`), h.push(`        <material><ambient>${T}</ambient><diffuse>${T}</diffuse></material>`), h.push("      </visual>"), x === "box") {
      const q = (E.bounds.min[0] + E.bounds.max[0]) * 0.5 * yt, F = (E.bounds.min[1] + E.bounds.max[1]) * 0.5 * yt, G = (E.bounds.min[2] + E.bounds.max[2]) * 0.5 * yt, V = Math.max(1e-6, (E.bounds.max[0] - E.bounds.min[0]) * yt), re = Math.max(1e-6, (E.bounds.max[1] - E.bounds.min[1]) * yt), K = Math.max(1e-6, (E.bounds.max[2] - E.bounds.min[2]) * yt);
      h.push(`      <collision name="${Gt(P)}_collision">`), h.push(`        <pose>${Dr([q, F, G])} 0 0 0</pose>`), h.push(`        <geometry><box><size>${Dr([V, re, K])}</size></box></geometry>`), h.push(`        <surface><friction><ode><mu>${xt(y)}</mu><mu2>${xt(y)}</mu2></ode></friction></surface>`), h.push("      </collision>");
    } else x !== "none" && (h.push(`      <collision name="${Gt(P)}_collision">`), h.push(`        <geometry><mesh><uri>${Gt(C)}</uri></mesh></geometry>`), h.push(`        <surface><friction><ode><mu>${xt(y)}</mu><mu2>${xt(y)}</mu2></ode></friction></surface>`), h.push("      </collision>"));
    h.push("    </link>"), B?.physics?.motion === "static" && (h.push(`    <joint name="${Gt(P)}_world_fixed" type="fixed">`), h.push("      <parent>world</parent>"), h.push(`      <child>${Gt(P)}</child>`), h.push("    </joint>"));
  }
  const _ = (e.joints ?? []).filter((E) => i.has(E.bodyA) && i.has(E.bodyB)), N = /* @__PURE__ */ new Set();
  for (const E of _) {
    const P = c.get(E.bodyA), B = c.get(E.bodyB), C = sc(wo(E.control?.port ? `joint_${E.control.port}` : `${E.kind}_${P}_${B}`, `joint_${E.id.slice(0, 6)}`), N), D = E.kind === "hinge" ? "revolute" : E.kind === "slider" ? "prismatic" : E.kind === "pivot" ? "ball" : "fixed", Z = e.nodes[E.bodyA], ee = Z ? Bn(E.anchorA, Z.transform) : E.anchorA, H = [ee[0] * yt, ee[1] * yt, ee[2] * yt], W = qm(Z ? Qt(E.axisA, Z.transform.rotation) : E.axisA);
    if (h.push(`    <joint name="${Gt(C)}" type="${D}">`), h.push(`      <pose>${Dr(H)} 0 0 0</pose>`), h.push(`      <parent>${Gt(P)}</parent>`), h.push(`      <child>${Gt(B)}</child>`), D === "revolute" || D === "prismatic") {
      if (h.push("      <axis>"), h.push(`        <xyz>${Dr(W)}</xyz>`), E.limits) {
        const X = E.kind === "slider" ? yt : 1;
        h.push("        <limit>"), h.push(`          <lower>${xt(E.limits[0] * X)}</lower>`), h.push(`          <upper>${xt(E.limits[1] * X)}</upper>`), E.drive && h.push(`          <effort>${xt(E.drive.maxEffort)}</effort>`), h.push("        </limit>");
      }
      if (E.spring) {
        if (h.push("        <dynamics>"), E.spring.damping > 0 && h.push(`          <damping>${xt(E.spring.damping)}</damping>`), E.spring.stiffness > 0 && h.push(`          <spring_stiffness>${xt(E.spring.stiffness)}</spring_stiffness>`), E.spring.rest !== void 0) {
          const X = E.kind === "slider" ? E.spring.rest * yt : E.spring.rest;
          h.push(`          <spring_reference>${xt(X)}</spring_reference>`);
        }
        h.push("        </dynamics>");
      }
      h.push("      </axis>");
    }
    h.push("    </joint>");
  }
  return h.push("  </model>"), h.push("</sdf>"), {
    sdf: `${h.join(`
`)}
`,
    meshes: $,
    report: {
      modelName: r,
      linkCount: s.length,
      jointCount: _.length,
      totalMassKg: A
    }
  };
}
function u0(e, t, n = {}) {
  const { sdf: s, meshes: r, report: o } = Gm(e, t, n), i = { [`${o.modelName}.sdf`]: en(s) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: $r(i, { level: 6 }), report: o };
}
const bn = 1048576, f0 = Object.freeze({ maxFileBytes: 16 * bn, maxProjectJsonBytes: 16 * bn, maxEntries: 4096, maxExpandedBytes: 64 * bn, maxEntryBytes: 16 * bn, maxRatio: 1e3, maxNodes: 2e3, maxStates: 5001, maxDepth: 16, maxMeshCoordinates: 75e4 }), Tl = Object.freeze({ maxFileBytes: 64 * bn, maxProjectJsonBytes: 64 * bn, maxEntries: 4096, maxExpandedBytes: 256 * bn, maxEntryBytes: 64 * bn, maxRatio: 1e3, maxNodes: 1e4, maxStates: 5001, maxDepth: 32, maxMeshCoordinates: 3e6 }), Wm = ["com.layerling.project", "com.sketchforge.project"], xo = 4, Jt = (e) => !!e && typeof e == "object" && !Array.isArray(e), hn = (e, t = 512) => typeof e == "string" && e.length > 0 && e.length <= t, Ze = (e) => {
  throw new Kt(p`The .lyl file is malformed: ${e}.`);
}, Xm = ["x", "z", "elevation", "rotation", "rotationX", "rotationZ"], Hm = ["width", "depth", "height"];
function Zm(e, t = Tl) {
  if (!e.byteLength)
    throw new Kt(p("The .lyl file is empty."));
  if (e.byteLength > t.maxFileBytes)
    throw new Kt(p`The .lyl file is larger than ${Math.floor(t.maxFileBytes / bn)} MiB.`);
  if (e.find((W) => W > 32) === 123)
    throw new Kt(p("This is a plain-JSON layerling prototype file (format version 0). Open it in layerling and save it again to get a current .lyl file."));
  const s = $d(e, t), r = s.get("project.json") ?? Ze(p("project.json is missing"));
  if (r.size > t.maxProjectJsonBytes)
    throw new Kt(p`project.json in the .lyl file is larger than ${Math.floor(t.maxProjectJsonBytes / bn)} MiB.`);
  let o;
  try {
    o = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(Ma(e, r)));
  } catch (W) {
    if (W instanceof Kt)
      throw W;
    Ze(p("project.json is not valid JSON"));
  }
  Jt(o) || Ze(p("project.json is not an object"));
  const i = o;
  if (!Wm.includes(i.schema))
    throw new Kt(p`The .lyl file is not a layerling project (schema ${String(i.schema).slice(0, 60)}).`);
  const a = i.formatVersion, c = i.minimumReaderVersion ?? a;
  if ((!Number.isInteger(a) || a < 1 || !Number.isInteger(c) || c < 1) && Ze(p("the format version")), a > xo || c > xo)
    throw new Kt(p`The .lyl file needs a reader for format version ${Math.max(a, c)}; CrispCAD reads versions 1 to ${xo}.`);
  const d = Jt(i.metadata) ? i.metadata : {};
  i.assets !== void 0 && !Array.isArray(i.assets) && Ze(p("the asset list"));
  const w = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map();
  for (const W of i.assets ?? []) {
    (!Jt(W) || !hn(W.id, 200) || !hn(W.kind, 64) || !hn(W.path, 400) || !Number.isInteger(W.byteLength) || W.byteLength < 0 || typeof W.sha256 != "string" || !/^[0-9a-f]{64}$/.test(W.sha256)) && Ze(p("an asset record"));
    const X = W;
    w.has(X.id) && Ze(p`asset ${X.id} is listed twice`), X.path.startsWith("assets/") || Ze(p`asset ${X.id} lies outside assets/`);
    const te = s.get(X.path) ?? Ze(p`asset ${X.id} is missing`);
    te.size !== X.byteLength && Ze(p`asset ${X.id} has the wrong length`), X.kind === "attachment" && a < 3 && Ze(p("attachments in a package older than version 3")), w.set(X.id, X), M.set(X.id, te);
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [W, X] of M) {
    const te = Ma(e, X);
    ti(te) !== w.get(W).sha256 && Ze(p`asset ${W} does not match its SHA-256`), (w.get(W).kind === "derived-mesh" || w.get(W).kind === "source") && $.set(W, te);
  }
  const A = (W) => $.get(W) ?? Ze(p`asset ${W} is not geometry`);
  i.attachments !== void 0 && (Array.isArray(i.attachments) || Ze(p("the attachment list")), a < 3 && i.attachments.length && Ze(p("attachments in a package older than version 3"))), (!Array.isArray(i.states) || !i.states.length) && Ze(p("the state list"));
  const h = i.states;
  if (h.length > t.maxStates)
    throw new Kt(p`The .lyl file has more than ${t.maxStates} undo states.`);
  const _ = /* @__PURE__ */ new Set();
  for (const W of h)
    (!Jt(W) || !hn(W.id, 200)) && Ze(p("a state")), _.has(W.id) && Ze(p("a state is listed twice")), _.add(W.id);
  let N = i.sceneStateId;
  if (N === void 0 && Jt(i.history) && Array.isArray(i.history.entries) && Number.isInteger(i.history.index)) {
    const W = i.history.entries[i.history.index];
    Jt(W) && (N = W.stateId);
  }
  N === void 0 && h.length === 1 && (N = h[0].id), (!hn(N, 200) || !_.has(N)) && Ze(p("the current state is missing"));
  const E = h.find((W) => W.id === N);
  if ((!Array.isArray(E.nodes) || !Array.isArray(E.rootNodeIds)) && Ze(p("the current state has no nodes")), E.nodes.length > t.maxNodes)
    throw new Kt(p`The .lyl file has more than ${t.maxNodes} objects.`);
  const P = /* @__PURE__ */ new Map();
  for (const W of E.nodes) {
    (!Jt(W) || !hn(W.nodeId, 1024) || !Jt(W.definition)) && Ze(p("an object node"));
    const X = W, te = X.definition;
    P.has(X.nodeId) && Ze(p`object ${String(X.nodeId).slice(0, 80)} is listed twice`), hn(te.kind, 64) || Ze(p`object ${String(te.name ?? X.nodeId).slice(0, 80)} has no kind`);
    for (const le of Xm)
      te[le] !== void 0 && (typeof te[le] != "number" || !Number.isFinite(te[le]) || Math.abs(te[le]) > 1e7) && Ze(p`object ${String(te.name ?? X.nodeId).slice(0, 80)} has an invalid ${le}`);
    for (const le of Hm)
      (typeof te[le] != "number" || !Number.isFinite(te[le]) || te[le] < 0 || te[le] > 1e7) && Ze(p`object ${String(te.name ?? X.nodeId).slice(0, 80)} has an invalid ${le}`);
    if (X.importedMesh !== void 0) {
      Jt(X.importedMesh) || Ze(p("an imported mesh record"));
      const le = X.importedMesh;
      for (const ce of ["meshAssetId", "sourceAssetId"])
        le[ce] !== void 0 && (!hn(le[ce], 200) || !w.has(le[ce])) && Ze(p`object ${String(te.name ?? X.nodeId).slice(0, 80)} refers to a missing asset`);
    }
    const ie = X.groupedShapeNodeIds ?? [];
    (!Array.isArray(ie) || ie.some((le) => !hn(le, 1024))) && Ze(p("a group member list")), P.set(X.nodeId, { nodeId: X.nodeId, objectType: typeof X.objectType == "string" ? X.objectType : "native", definition: te, ...X.importedMesh ? { importedMesh: X.importedMesh } : {}, children: ie, raw: X });
  }
  const B = E.rootNodeIds;
  B.some((W) => typeof W != "string" || !P.has(W)) && Ze(p("a top-level object is missing")), new Set(B).size !== B.length && Ze(p("a top-level object is listed twice"));
  const C = /* @__PURE__ */ new Map();
  for (const W of P.values())
    for (const X of W.children)
      P.has(X) || Ze(p`group ${String(W.definition.name ?? W.nodeId).slice(0, 80)} has a missing member`), (C.has(X) || B.includes(X)) && Ze(p("an object belongs to two groups")), C.set(X, W.nodeId);
  const D = (W) => {
    let X = 0;
    for (let te = W; te !== void 0 && !(++X > t.maxDepth + 1); te = C.get(te))
      ;
    return X;
  };
  for (const W of P.keys())
    if (D(W) > t.maxDepth)
      throw new Kt(p`Groups in the .lyl file nest deeper than ${t.maxDepth} levels (or form a cycle).`);
  const Z = /* @__PURE__ */ new Set(), ee = (W) => {
    if (!Z.has(W)) {
      Z.add(W);
      for (const X of P.get(W).children)
        ee(X);
    }
  };
  B.forEach((W) => ee(W));
  for (const W of P.keys())
    Z.has(W) || Ze(p("an object belongs to no group and is not top-level"));
  const H = (W) => Array.isArray(W) ? W : [];
  return {
    name: hn(d.projectName, 200) ? d.projectName : "",
    formatVersion: a,
    schema: i.schema,
    ...typeof i.createdWithVersion == "string" ? { createdWithVersion: i.createdWithVersion.slice(0, 40) } : {},
    ...typeof d.units == "string" ? { units: d.units } : {},
    roots: B,
    nodes: P,
    assets: w,
    groups: H(i.groups).filter(Jt),
    features: H(i.features).filter(Jt),
    sketches: H(i.sketches).length,
    exactCad: H(i.exactCad).length,
    attachments: H(i.attachments).length,
    states: h.length,
    workplanes: H(i.workplanes).filter((W) => Jt(W) && W.kind !== "base").length,
    editor: Jt(i.editor) ? i.editor : void 0,
    thumbnail: s.has("thumbnail.png"),
    asset: A
  };
}
const _l = [1, 0, 0, 0, 1, 0, 0, 0, 1], Mr = (e, t) => {
  const n = new Array(9).fill(0);
  for (let s = 0; s < 3; s++)
    for (let r = 0; r < 3; r++)
      for (let o = 0; o < 3; o++)
        n[s * 3 + r] += e[s * 3 + o] * t[o * 3 + r];
  return n;
}, Ds = (e, t) => [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]], Pl = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Rl = (e) => [e[0], e[3], e[6], e[1], e[4], e[7], e[2], e[5], e[8]];
function Mo(e, t) {
  const n = t * Math.PI / 180, s = Math.cos(n), r = Math.sin(n);
  return e === "x" ? [1, 0, 0, 0, s, -r, 0, r, s] : e === "y" ? [s, 0, r, 0, 1, 0, -r, 0, s] : [s, -r, 0, r, s, 0, 0, 0, 1];
}
const Yo = [1, 0, 0, 0, 0, -1, 0, 1, 0], Qm = (e) => Ds(Yo, e), Wn = (e) => Math.abs(e) < 1e-9 ? 0 : Number(e.toFixed(9)), ep = { origin: [0, 0, 0], R: _l, scale: [1, 1, 1] }, nt = (e, t, n = 0) => typeof e[t] == "number" && Number.isFinite(e[t]) ? e[t] : n, tp = (e) => typeof e.color == "string" && /^#[0-9a-fA-F]{6}$/.test(e.color) ? e.color.toLowerCase() : "#9aa7b4", np = (e, t) => (typeof e.name == "string" && e.name.trim() ? e.name.trim() : t).replace(/[\u0000-\u001f]/g, " ").slice(0, 150), rp = /* @__PURE__ */ new Set(["id", "name", "kind", "color", "x", "z", "elevation", "size", "width", "depth", "height", "rotation", "rotationX", "rotationZ", "locked", "hidden", "hole", "steps", "segments", "transparent"]), Ll = (e) => e == null || e === !1 || e === 0 || e === "" || Array.isArray(e) && !e.length || typeof e == "object" && e !== null && !Array.isArray(e) && !Object.keys(e).length, Wt = (e, t) => {
  const n = qc(e);
  return Yc({ ...n, values: { ...n.values, ...t } });
}, kn = 32, sp = {
  box: { keys: ["radius"], build: (e, t, n, s) => ({ node: { kind: "box", size: [t, s, n] } }) },
  cylinder: { keys: [], build: (e, t, n, s, r) => Math.abs(t - s) < 1e-9 ? { node: { kind: "cylinder", radius: t / 2, height: n, segments: 64 } } : r(Wt("ellipse", { width: t, depth: s, height: n, segments: kn })) },
  ellipse: { keys: [], build: (e, t, n, s, r) => r(Wt("ellipse", { width: t, depth: s, height: n, segments: kn })) },
  sphere: { keys: [], build: (e, t, n, s) => ({ node: { kind: "sphere", radius: t / 2, segments: 48 }, scale: [1, s / t, n / t] }) },
  cone: { keys: ["topRadius", "baseRadius"], build: (e, t, n, s, r) => {
    const o = nt(e, "baseRadius", t / 2), i = o > 0 ? nt(e, "topRadius", 0) / o * t / 2 : 0, a = i > 1e-9 ? r(Wt("frustum", { bottomDiameter: t, topDiameter: 2 * i, height: n, segments: kn })) : r(Wt("cone", { diameter: t, height: n, segments: kn }));
    return a && { ...a, scale: [1, s / t, 1] };
  } },
  halfSphere: { keys: [], build: (e, t, n, s, r) => {
    const o = r(Wt("hemisphere", { radius: t / 2, profileSegments: 16, segments: kn }));
    return o && { ...o, scale: [1, s / t, n / (t / 2)] };
  } },
  paraboloid: { keys: [], build: (e, t, n, s, r) => {
    const o = r(Wt("paraboloid", { diameter: t, height: n, profileSegments: 16, segments: kn }));
    return o && { ...o, scale: [1, s / t, 1] };
  } },
  torus: { keys: ["torusTubeRatio"], build: (e, t, n, s, r) => {
    const o = n / 2, i = t / 2 - o;
    if (!(i > o * 0.05))
      return;
    const a = r(Wt("torus", { majorRadius: i, tubeRadius: o, segments: kn, tubeSegments: 24 }));
    return a && { ...a, scale: [1, s / t, 1] };
  } },
  tube: { keys: ["bevel"], build: (e, t, n, s, r) => {
    const o = nt(e, "bevel", t / 4);
    if (!(o > 0 && o < t / 2))
      return;
    const i = r(Wt("tube", { outerDiameter: t, wallThickness: o, height: n, segments: kn }));
    return i && { ...i, scale: [1, s / t, 1] };
  } },
  polygon: { keys: ["sides", "polygonRoof"], build: (e, t, n, s, r) => {
    const o = Math.round(nt(e, "sides", 6));
    if (o < 3 || o > 32)
      return;
    const i = r(Wt("polygon", { diameter: 2, height: n, sides: o }));
    if (!i)
      return;
    const a = Array.from({ length: o }, (M, $) => Math.sin(2 * Math.PI * $ / o)), c = Array.from({ length: o }, (M, $) => -Math.cos(2 * Math.PI * $ / o)), d = Math.max(...a) - Math.min(...a), w = Math.max(...c) - Math.min(...c);
    return { ...i, scale: [t / d, s / w, 1] };
  } },
  pyramid: { keys: ["sides", "topWidth", "topDepth"], build: (e, t, n, s, r) => {
    const o = Math.round(nt(e, "sides", 4)), i = Math.max(0, nt(e, "topWidth", 0)), a = Math.max(0, nt(e, "topDepth", 0));
    if (!(o < 3 || o > 32))
      return o === 4 && i === 0 && a === 0 ? r(Wt("pyramid", { width: t, depth: s, height: n })) : { node: ip(t, s, n, o, i, a), mesh: !0 };
  } },
  roundRoof: { keys: [], build: (e, t, n, s) => ({ node: ap(t, s, n, Math.max(12, Math.min(64, Math.round(nt(e, "segments", kn))))), mesh: !0 }) },
  text: { keys: ["text", "font", "bevel"], build: (e, t, n, s, r) => {
    const o = typeof e.text == "string" ? e.text.replace(/[\u0000-\u001f]/g, " ").trim() : "";
    if (!o || [...o].length > 48)
      return;
    const i = String(e.font ?? "").toLowerCase(), a = /serif/.test(i) ? "serif" : /mono/.test(i) ? "mono" : /block/.test(i) && /^[A-Z0-9 .-]{1,24}$/i.test(o) ? "block" : "sans", c = Math.min(40, Math.max(3, s)), d = Math.min(8, Math.max(0.5, n)), w = qc("text"), M = r(Yc({ ...w, text: o, font: a, values: { ...w.values, textHeight: c, textDepth: d } }));
    return M && { ...M, scale: [1, s / c, n / d] };
  } },
  wedge: { keys: [], build: (e, t, n, s, r) => r(Wt("wedge", { width: t, depth: s, height: n })) },
  // Layerling rounds the upright edges only (topBottomFillet rounds top and bottom, listed if set);
  // CrispCAD's rounded-box rounds every edge, so the body is built as a prism mesh of that outline.
  roundedBox: { keys: ["cornerFillet", "roundedBoxQuality"], build: (e, t, n, s) => ({ node: op(t, s, n, Math.min(Math.max(nt(e, "cornerFillet", 0), 0), t / 2, s / 2), Math.max(2, Math.min(32, Math.round(nt(e, "roundedBoxQuality", 8))))), mesh: !0 }) },
  slot: { keys: ["bevel"], build: (e, t, n, s, r) => t >= s ? r(Wt("capsule", { length: t, width: s, height: n, segments: 24 })) : void 0 }
};
function op(e, t, n, s, r) {
  const o = [], i = [[e / 2 - s, t / 2 - s, 0], [-e / 2 + s, t / 2 - s, 90], [-e / 2 + s, -t / 2 + s, 180], [e / 2 - s, -t / 2 + s, 270]];
  for (const [M, $, A] of i)
    for (let h = 0; h <= (s > 0 ? r : 0); h++) {
      const _ = (A + 90 * h / r) * Math.PI / 180;
      o.push([M + s * Math.cos(_), $ + s * Math.sin(_)]);
    }
  const a = [], c = o.length, d = -n / 2, w = n / 2;
  for (let M = 0; M < c; M++) {
    const [$, A] = o[M], [h, _] = o[(M + 1) % c];
    a.push(0, 0, w, $, A, w, h, _, w, 0, 0, d, h, _, d, $, A, d, $, A, d, h, _, d, h, _, w, $, A, d, h, _, w, $, A, w);
  }
  return { kind: "mesh", positions: a.map(Wn), indices: _s(a) };
}
function ip(e, t, n, s, r, o) {
  const i = ($, A) => {
    if (s === 4)
      return [[-$, -A], [$, -A], [$, A], [-$, A]];
    const h = Array.from({ length: s }, (D, Z) => [Math.sin(2 * Math.PI * Z / s), -Math.cos(2 * Math.PI * Z / s)]), _ = h.map((D) => D[0]), N = h.map((D) => D[1]), E = (Math.min(..._) + Math.max(..._)) / 2, P = (Math.min(...N) + Math.max(...N)) / 2, B = (Math.max(..._) - Math.min(..._)) / 2 || 1, C = (Math.max(...N) - Math.min(...N)) / 2 || 1;
    return h.map(([D, Z]) => [(D - E) / B * $, (Z - P) / C * A]);
  }, a = i(e / 2, t / 2), c = -n / 2, d = n / 2, w = [], M = r > 1e-9 && o > 1e-9;
  for (let $ = 0; $ < s; $++) {
    const [A, h] = a[$], [_, N] = a[($ + 1) % s];
    w.push(0, 0, c, _, N, c, A, h, c);
  }
  if (M) {
    const $ = i(r / 2, o / 2);
    for (let A = 0; A < s; A++) {
      const [h, _] = a[A], [N, E] = a[(A + 1) % s], [P, B] = $[A], [C, D] = $[(A + 1) % s];
      w.push(h, _, c, N, E, c, C, D, d, h, _, c, C, D, d, P, B, d), w.push(0, 0, d, P, B, d, C, D, d);
    }
  } else
    for (let $ = 0; $ < s; $++) {
      const [A, h] = a[$], [_, N] = a[($ + 1) % s];
      w.push(A, h, c, _, N, c, 0, 0, d);
    }
  return { kind: "mesh", positions: w.map(Wn), indices: _s(w) };
}
function ap(e, t, n, s) {
  const r = Array.from({ length: s + 1 }, (h, _) => {
    const N = Math.PI * _ / s;
    return [e / 2 * Math.cos(N), -n / 2 + n * Math.sin(N)];
  }), o = -t / 2, i = t / 2, a = 0, c = [], d = (h, _) => {
    for (let C = 0; C < s; C++) {
      const [D, Z] = r[C], [ee, H] = r[C + 1];
      _ ? c.push(0, h, a, ee, h, H, D, h, Z) : c.push(0, h, a, D, h, Z, ee, h, H);
    }
    const [N, E] = r[s], [P, B] = r[0];
    _ ? c.push(0, h, a, P, h, B, N, h, E) : c.push(0, h, a, N, h, E, P, h, B);
  };
  d(o, !1), d(i, !0);
  for (let h = 0; h < s; h++) {
    const [_, N] = r[h], [E, P] = r[h + 1];
    c.push(_, o, N, _, i, N, E, i, P, _, o, N, E, i, P, E, o, P);
  }
  const [w, M] = r[0], [$, A] = r[s];
  return c.push($, o, A, w, i, M, w, o, M, $, o, A, $, i, A, w, i, M), { kind: "mesh", positions: c.map(Wn), indices: _s(c) };
}
function cp(e, t) {
  const n = [];
  return e === "box" && nt(t, "radius") > 0 && n.push(p("rounded edges")), ["cylinder", "ellipse", "slot"].includes(e) && nt(t, "bevel") > 0 && n.push(p("bevelled edges")), e === "roundedBox" && nt(t, "topBottomFillet") > 0 && n.push(p("rounded top and bottom")), n;
}
function Ct(e, t, n, s = 1) {
  const r = e.get(t) ?? { count: 0, names: [] };
  r.count += s, r.names.length < 5 && n && !r.names.includes(n) && r.names.push(n), e.set(t, r);
}
function lp(e, t) {
  const n = Mr(Mr(Mo("x", nt(e, "rotationX")), Mo("y", nt(e, "rotation"))), Mo("z", nt(e, "rotationZ"))), s = t.scale, r = Math.abs(s[0] - s[1]) < 1e-9 && Math.abs(s[1] - s[2]) < 1e-9;
  let o = [nt(e, "width"), nt(e, "height"), nt(e, "depth")], i = !0;
  if (r)
    o = [o[0] * s[0], o[1] * s[0], o[2] * s[0]];
  else if (n.every((d) => Math.abs(d) < 1e-9 || Math.abs(Math.abs(d) - 1) < 1e-9)) {
    const d = Rl(n).map(Math.abs), w = Ds(d, s);
    o = [o[0] * w[0], o[1] * w[1], o[2] * w[2]];
  } else
    i = !1;
  const a = [nt(e, "x") * s[0], (nt(e, "elevation") + nt(e, "height") / 2) * s[1], nt(e, "z") * s[2]];
  return { centre: Pl(t.origin, Ds(t.R, a)), R: Mr(t.R, n), size: o, scaled: !r || Math.abs(s[0] - 1) > 1e-9, ok: i };
}
function oc(e, t, n = [1, 1, 1], s = _l) {
  const r = Xo(Mr(Mr(Mr(Yo, t), Rl(Yo)), s));
  return { position: Qm(e).map(Wn), rotation: r.map(Wn), scale: n.map((o) => Wn(o)) };
}
function up(e) {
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
function Fl(e) {
  const t = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (let s = 0; s < e.length; s += 3)
    for (let r = 0; r < 3; r++)
      t[r] = Math.min(t[r], e[s + r]), n[r] = Math.max(n[r], e[s + r]);
  return { min: t, max: n };
}
function fp(e, t) {
  const n = Fl(e), s = n.min.map((a, c) => (a + n.max[c]) / 2), r = n.min.map((a, c) => n.max[c] - a), o = [t[0], t[2], t[1]], i = r.map((a, c) => a > 1e-12 ? o[c] / a : 1);
  return e.map((a, c) => Wn((a - s[c % 3]) * i[c % 3]));
}
const _s = (e) => Array.from({ length: e.length / 3 }, (t, n) => n);
function dp(e, t) {
  const n = t.importedMesh, s = t.definition, r = typeof n?.meshAssetId == "string" ? n.meshAssetId : void 0, o = typeof n?.sourceAssetId == "string" ? n.sourceAssetId : void 0;
  if (o) {
    const i = e.project.assets.get(o), a = String(i.sourceFormat ?? i.path.split(".").pop() ?? "").toLowerCase(), c = e.project.asset(o);
    if (["stl", "obj", "3mf"].includes(a)) {
      let d;
      try {
        a === "stl" ? d = El(c).positions : d = (Dl(`source.${a}`, c) ?? []).flatMap((w) => w.positions);
      } catch {
        if (!r)
          return { reason: p`${a.toUpperCase()} source that cannot be read` };
        d = [];
      }
      if (d.length) {
        const w = [nt(n, "baseWidth", NaN), nt(n, "baseDepth", NaN), nt(n, "baseHeight", NaN)], M = Fl(d), $ = M.min.map((h, _) => M.max[_] - h), A = (h) => w.every((_, N) => !Number.isFinite(_) || Math.abs(_ - h[N]) <= 1e-3 * Math.max(1, _));
        if (!A($) && A([$[0], $[2], $[1]]))
          for (let h = 0; h < d.length; h += 3) {
            const _ = d[h + 1];
            d[h + 1] = -d[h + 2], d[h + 2] = _;
          }
        return { positions: d };
      }
    } else if (!r)
      return { reason: p`${a.toUpperCase() || "?"} source (import it on its own)` };
  }
  if (r) {
    const i = up(e.project.asset(r));
    if (!i)
      return { reason: p("mesh asset in an unknown layout") };
    const a = new Array(i.length);
    for (let c = 0; c < i.length; c += 3)
      a[c] = i[c], a[c + 1] = -i[c + 2], a[c + 2] = i[c + 1];
    return { positions: a };
  }
  return { reason: p`${String(s.kind)} without geometry` };
}
function hs(e, t) {
  const n = $e();
  return e.fragment.nodes[n] = { ...t, id: n }, n;
}
function hp(e) {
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
function ic(e, t, n, s) {
  for (const [r, o] of Object.entries(t))
    rp.has(r) || s.includes(r) || r.startsWith("grouped") || r === "groupOperation" || r === "multicolor" || Ll(o) || Ct(e.simplified, p`setting ${r}`, n);
}
function Go(e, t, n, s, r) {
  const o = e.project.nodes.get(t), i = o.definition, a = String(i.kind), c = np(i, a), d = lp(i, n), w = tp(i), M = i.hole === !0 ? { role: "hole" } : {};
  i.locked === !0 && Ct(e.simplified, p("lock"), c), i.hidden === !0 && s && Ct(e.simplified, p("hidden state of a group member"), c);
  const $ = e.project.features.some((C) => C.outputObjectId === i.id && !["group", "boolean-subtraction", "boolean-intersection", "boolean-union"].includes(String(C.type))), A = o.children.length > 0, h = (C) => {
    const D = dp(e, o);
    if ("reason" in D)
      return Ct(e.skipped, C ?? D.reason, c), [];
    if (!d.ok)
      return Ct(e.skipped, p("turned member of a group resized out of proportion"), c), [];
    if (e.coordinates += D.positions.length, e.coordinates > e.limits.maxMeshCoordinates)
      throw new Kt(p`The meshes in the .lyl file have more than ${e.limits.maxMeshCoordinates / 3} vertices.`);
    const Z = fp(D.positions, d.size);
    return e.meshes++, C && Ct(e.simplified, C, c), [hs(e, { kind: "mesh", positions: Z, indices: _s(Z), name: c, color: w, ...M, transform: oc(d.centre, d.R) })];
  };
  if (A) {
    const C = String(i.groupOperation ?? "group"), D = e.project.groups.find((ce) => ce.objectId === i.id || ce.nodeId === t), Z = String(D?.operation ?? ""), ee = { origin: Pl(d.centre, Ds(d.R, [0, -d.size[1] / 2, 0])), R: d.R, scale: [1, 1, 1].map((ce, ue) => {
      const l = nt(i, ["groupedBaseWidth", "groupedBaseHeight", "groupedBaseDepth"][ue], NaN), m = [nt(i, "width"), nt(i, "height"), nt(i, "depth")][ue];
      return Number.isFinite(l) && l > 1e-12 ? d.size[ue] / l : d.size[ue] / Math.max(m, 1e-12);
    }) };
    if (C === "bundle" && !s) {
      if ($)
        return h(p("bundle with a baked edge treatment, kept as a mesh"));
      const ce = $e(), ue = [];
      e.groupsOut.push({ id: ce, name: c, members: ue, ...r ? { parent: r } : {} }), e.bundles++;
      for (const l of o.children)
        ue.push(...Go(e, l, ee, !1, ce));
      return i.hidden === !0 && e.suppressed.push(...ue), [];
    }
    const H = C === "intersect" || C === "intersection" || Z === "boolean-intersection";
    if ($ || !(C === "group" || C === "bundle" || H))
      return h($ ? p("group with a baked edge treatment, kept as a mesh") : p`group operation ${C}, kept as a mesh`);
    const X = { nodes: new Set(Object.keys(e.fragment.nodes)), skipped: structuredClone([...e.skipped]), simplified: structuredClone([...e.simplified]), counts: [e.editable, e.meshes, e.groups, e.coordinates] }, te = o.children.flatMap((ce) => Go(e, ce, ee, !0));
    if (te.length !== o.children.length || C === "bundle" && o.children.some((ce) => e.project.nodes.get(ce).definition.hole === !0)) {
      for (const ce of Object.keys(e.fragment.nodes))
        X.nodes.has(ce) || delete e.fragment.nodes[ce];
      e.skipped.clear();
      for (const [ce, ue] of X.skipped)
        e.skipped.set(ce, ue);
      e.simplified.clear();
      for (const [ce, ue] of X.simplified)
        e.simplified.set(ce, ue);
      return [e.editable, e.meshes, e.groups, e.coordinates] = X.counts, h(p("group with parts that cannot be rebuilt, kept as a mesh"));
    }
    e.groups++;
    const le = te.some((ce) => e.fragment.nodes[ce].role === "hole");
    if (H)
      return [hs(e, { kind: "boolean", operation: "intersect", inputs: te, name: c, color: w, ...M, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
    if (C === "bundle")
      for (const ce of te)
        delete e.fragment.nodes[ce].role;
    return [hs(e, { kind: "boolean", operation: "union", inputs: te, ...le ? { useHoleRoles: !0 } : {}, name: c, color: w, ...M, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
  }
  if (o.importedMesh && (o.importedMesh.sourceAssetId || o.importedMesh.meshAssetId) || a === "mesh")
    return ic(e, i, c, []), h($ ? p("baked edge treatment, kept as a mesh") : void 0);
  const _ = sp[a];
  if (!_)
    return Ct(e.skipped, p`shape ${a}`, c), [];
  if (!d.ok)
    return Ct(e.skipped, p("turned member of a group resized out of proportion"), c), [];
  const [N, E, P] = d.size;
  if (!(N > 0 && E > 0 && P > 0))
    return Ct(e.skipped, p`${a} without size`, c), [];
  let B;
  try {
    B = _.build(i, N, E, P, hp(e));
  } catch {
    B = void 0;
  }
  if (!B)
    return Ct(e.skipped, e.generated ? p`shape ${a} with these settings` : p`shape ${a} (no shape generator in this host)`, c), [];
  ic(e, i, c, _.keys);
  for (const C of cp(a, i))
    Ct(e.simplified, `${a}: ${C}`, c);
  return B.version && (e.version = Math.max(e.version, B.version)), B.mesh ? (e.meshes++, e.coordinates += B.node.positions.length) : e.editable++, [hs(e, { ...B.node, name: c, color: w, ...M, transform: oc(d.centre, d.R, B.scale ?? [1, 1, 1], B.local) })];
}
function d0(e, t, n = {}) {
  const s = n.limits ?? Tl, r = Zm(t, s), o = (r.name || e.replace(/^.*[\\/]/, "").replace(/\.(lyl|skf)$/i, "") || "Layerling").slice(0, 150), i = Jr(o), a = { project: r, limits: s, ...n.generated ? { generated: n.generated } : {}, fragment: i, skipped: /* @__PURE__ */ new Map(), simplified: /* @__PURE__ */ new Map(), coordinates: 0, editable: 0, meshes: 0, groups: 0, bundles: 0, version: 7, groupsOut: [], suppressed: [] };
  for (const M of r.roots) {
    const $ = Go(a, M, ep, !1);
    i.roots.push(...$), r.nodes.get(M).definition.hidden === !0 && a.suppressed.push(...$);
  }
  for (const M of a.groupsOut)
    for (const $ of M.members)
      i.roots.includes($) || i.roots.push($);
  const c = a.groupsOut.filter((M) => M.members.length || a.groupsOut.some(($) => $.parent === M.id));
  (c.length || a.suppressed.length) && (a.version = Math.max(a.version, 50), i.assembly = { version: 1, ...c.length ? { groups: c.map((M) => ({ id: M.id, name: M.name, members: M.members, ...M.parent ? { parent: M.parent } : {} })) } : {}, ...a.suppressed.length ? { suppressed: [...a.suppressed] } : {} }), i.version = a.version, r.states > 1 && Ct(a.skipped, p("undo states"), "", r.states - 1), r.sketches && Ct(a.skipped, p("sketch records"), "", r.sketches), r.exactCad && Ct(a.skipped, p("exact B-rep records"), "", r.exactCad), r.attachments && Ct(a.skipped, p("attachments"), "", r.attachments), r.workplanes && Ct(a.skipped, p("offset workplanes"), "", r.workplanes);
  const d = r.editor ?? {};
  for (const M of ["tapeMeasurements", "savedViews", "cornerRulers", "notes"])
    Ll(d[M]) || Ct(a.skipped, p`editor state ${M}`, "");
  if (!i.roots.length)
    throw new Kt(p("The .lyl file holds no object CrispCAD can import."));
  const w = (M) => [...M].map(([$, A]) => ({ kind: $, count: A.count, names: A.names }));
  return { fragment: i, report: { project: o, formatVersion: r.formatVersion, ...r.createdWithVersion ? { createdWithVersion: r.createdWithVersion } : {}, bodies: i.roots.length, editable: a.editable, meshes: a.meshes, groups: a.groups, bundles: a.bundles, suppressed: a.suppressed.length, skipped: w(a.skipped), simplified: w(a.simplified) } };
}
function h0(e) {
  const t = [p`Imported ${e.project} (layerling format ${e.formatVersion}): ${e.bodies} bodies; ${e.editable} editable shapes, ${e.meshes} meshes, ${e.groups} groups rebuilt from their parts, ${e.bundles} bundles as assembly groups.`];
  e.suppressed && t.push(p`${e.suppressed} hidden bodies imported suppressed.`);
  const n = (s) => `${s.kind} (${s.count})${s.names.length ? ": " + s.names.join(", ") : ""}`;
  return e.skipped.length && t.push(p("Not carried over:"), ...e.skipped.map((s) => "  " + n(s))), e.simplified.length && t.push(p("Carried over, but without:"), ...e.simplified.map((s) => "  " + n(s))), t.join(`
`);
}
const mi = "https://library.ldraw.org", pi = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" }, Bl = "Not affiliated with or endorsed by LDraw.org. LEGO® and Technic are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this project. LDraw™ is a trademark of the Estate of James Jessiman.", gi = "The LDraw files were combined and converted to a triangle mesh in millimetres (1 LDU = 0.4 mm, Z up) by CrispCAD; vertices were welded, T-junctions split and open loops capped so that each part is a closed solid where possible.", mp = ["parts/s/", "parts/", "p/48/", "p/8/", "p/", "models/"], ac = (e) => {
  const t = mp.findIndex((n) => e.startsWith(n));
  return t === 1 ? 0 : t === 0 ? 1 : t < 0 ? 9 : t;
}, pp = (e) => Object.keys(pi).filter((t) => e?.includes(t)), $n = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
function cc(e) {
  const t = e.filter((i) => i.source === "library").sort((i, a) => ac(i.rel) - ac(a.rel) || i.rel.localeCompare(a.rel)).map((i) => ({
    rel: i.rel,
    title: $n(i.header.title),
    author: $n(i.header.author ?? "unknown"),
    editors: i.header.editors.map($n),
    license: $n(i.header.license ?? "see CAreadme.txt"),
    licenses: pp(i.header.license),
    url: `${mi}/library/${/^Unofficial_/i.test(i.header.org ?? "") ? "unofficial" : "official"}/${i.rel}`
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
function gp(e, { title: t, libraryDate: n = "" }) {
  const s = [`Credits and licences for: ${t}`, ""];
  if (e.library.length) {
    s.push(`This 3D model is an adaptation of ${e.library.length} files of the LDraw.org Parts Library`, `(${mi}${n ? `, library update ${n}` : ""}), made with CrispCAD.`, "", `Changes: ${gi}`, "", "The source files are licensed as stated on each file below:", ...e.licenses.map((r) => `  ${r}: ${pi[r]}`), "  (CC BY 2.0 and CC BY 4.0: parts of the file are under either licence, see CAreadme.txt in the library)", "", `Authors: ${e.authors.join(", ")}`, "", "Files used (path - title - author [later edits] - licence - source):");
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
  return s.push(Bl, ""), s.join(`
`);
}
function ko(e, t, n = ", ") {
  let s = "";
  for (let r = 0; r < e.length; r++) {
    const o = e.length - r, i = ` and ${o} more`, a = (s ? s + n : "") + e[r];
    if (a.length + (o > 1 ? ` and ${o - 1} more`.length : 0) > t)
      return s ? s + i : e[0].slice(0, Math.max(0, t - i.length)) + i;
    s = a;
  }
  return s;
}
const bp = (e = /* @__PURE__ */ new Date()) => e.toISOString().slice(0, 10);
function yp(e, t, n, s) {
  if (!e.library.length || e.unlicensed.length)
    return null;
  const r = e.library.find((E) => E.rel === t.rel) ?? e.library[0], o = n(r.rel);
  if (!o)
    return null;
  const i = new TextEncoder().encode(o), a = $n(t.title || r.title || r.rel).slice(0, 200) || r.rel, c = s.libraryDate ? `library update ${s.libraryDate}` : "LDraw.org Parts Library", d = e.licenses.includes("CC BY 2.0"), w = `"${a}" (${r.rel}) adapted from ${e.library.length} file${e.library.length === 1 ? "" : "s"} of the LDraw.org Parts Library (${mi}, ${c}). Licensed under CC BY 4.0 (${pi["CC BY 4.0"]})${d ? "; some files also under CC BY 2.0 (see CAreadme.txt)" : ""}. Authors: `, M = ". Files: ", $ = `. ${Bl}`, A = 4e3 - w.length - M.length - $.length, h = ko(e.authors, Math.floor(A * 0.6)), _ = ko(e.library.map((E) => E.rel), A - h.length);
  return {
    id: `ldraw-${r.rel.replace(/\.dat$/i, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`.replace(/-+$/, "").slice(0, 96),
    version: $n(s.libraryDate ? `LDraw.org Parts Library ${s.libraryDate}` : "LDraw.org Parts Library").slice(0, 96),
    title: a,
    author: ko(e.authors, 1e3) || "unknown",
    sourceUrl: r.url,
    licence: {
      spdx: "CC-BY-4.0",
      scope: "asset",
      attribution: w + h + M + _ + $,
      evidenceUrl: r.url,
      capturedOn: s.date,
      review: "accepted",
      reviewer: "CrispCAD LDraw import licence gate: every library file used carries a !LICENSE line naming CC BY 4.0"
    },
    // The original is the main library file exactly as it was read.
    original: { url: r.url, format: "ldraw", sha256: ti(i), bytes: i.length },
    derivatives: [],
    modificationNotes: gi,
    conversion: { sourceUnits: "ldu", unitAssumption: "1 LDU = 0.4 mm (LDraw convention).", sourceUpAxis: "-Y", toMillimetresZUp: [0.4, 0, 0, 0, 0, 0, -0.4, 0, 0, 0.4, 0, 0, 0, 0, 0, 1] }
  };
}
function wp(e) {
  const t = [...e.matchAll(/\bCC0\b(?:[ -]?1\.0)?|\bCC[ -]BY(?:[ -](?:NC|ND|SA))*[ -]\d\.\d\b/gi)].map((n) => n[0]);
  return t.length ? t : /^redistributable under ccal version 2\.0\b/i.test(e) ? ["CC BY 2.0"] : [e.replace(/\s*:\s*see \S+\s*$/i, "")];
}
const lc = (e) => Number(e.noDerivatives) * 4 + Number(e.nonCommercial) * 2 + Number(e.shareAlike);
function xp(e, t) {
  const n = e.header.license?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!n)
    return { kind: "none" };
  const s = n.length > 120 ? n.slice(0, 119) + "…" : n;
  if (/\bnot\s+redistributable\b|\ball rights reserved\b|\bno redistribution\b/i.test(n))
    throw new _t(p`${t}: its licence line says “${s}”, so it must not be passed on, and CrispCAD does not import it. Ask its author for another licence, or use another part.`);
  const r = wp(n), o = r.map(vd);
  if (e.source === "library" && /^(?!Unofficial_)/i.test(e.header.org ?? "Unofficial_") && o.every((c) => c && /^CC-BY-[24]\.0$/.test(c.id)) && o.some((c) => c.id === "CC-BY-4.0"))
    return { kind: "official" };
  const a = r.map((c, d) => ({ id: o[d] ? c : s, terms: o[d] })).sort((c, d) => (d.terms ? lc(d.terms) : 9) - (c.terms ? lc(c.terms) : 9))[0];
  return { kind: "stated", terms: ei(a.id, t, { nonCommercial: !0 }) };
}
function Mp(e, t) {
  const n = /* @__PURE__ */ new Map(), s = [];
  for (const { name: r, title: o, origin: i } of e) {
    const a = xp(i, o);
    n.set(r, a), a.kind === "stated" && a.terms.nonCommercial && s.push(`${o} (${a.terms.id})`);
  }
  if (s.length && !t.nonCommercial) {
    const r = [...new Set(s)];
    throw new Wo(r.length > 20 ? [...r.slice(0, 20), p`${r.length - 20} more`] : r, "import");
  }
  return n;
}
const kp = Object.freeze({ maxModelBytes: 16 * 1048576, maxFiles: 6e3, maxFileBytes: 8 * 1048576, maxTotalBytes: 128 * 1048576, maxTriangles: 15e5, maxParts: 3e3 }), m0 = Object.freeze({ maxModelBytes: 4 * 1048576, maxFiles: 2e3, maxFileBytes: 4 * 1048576, maxTotalBytes: 32 * 1048576, maxTriangles: 4e5, maxParts: 600 });
class uc extends _t {
  constructor(n, s) {
    const r = n.slice(0, 12).join(", ") + (n.length > 12 ? ", …" : "");
    super(s ? p`The LDraw library and the model do not have ${n.length} needed files: ${r}. Nothing was imported.` : p`The model needs LDraw library files (${r}), and no LDraw library is chosen. Nothing was imported.`);
    Be(this, "missing");
    Be(this, "hadLibrary");
    this.missing = n, this.hadLibrary = s, this.name = "LdrawMissingError";
  }
}
const fc = /* @__PURE__ */ new WeakMap();
async function $p(e) {
  if (!e)
    return /* @__PURE__ */ new Map();
  let t = fc.get(e);
  return t || fc.set(e, t = e.has("ldconfig.ldr") ? Ad(await e.read("ldconfig.ldr")) : /* @__PURE__ */ new Map()), t;
}
const Tr = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/^[~_=|]+/, "").replace(/\s+/g, " ").trim(), $o = (e) => {
  const t = Math.round(e * 1e4) / 1e4;
  return t === 0 ? 0 : t;
};
function vp(e) {
  const t = e.trim().replace(/\.dat$/i, "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t))
    throw new _t(p`${e.slice(0, 80)} is not an LDraw part number (for example 3001 or 3062b).`);
  return `${t}.dat`;
}
async function p0(e, t, n, s = 256) {
  const r = /^\s*0\s+FILE\s/m.test(t) ? jo(t) : null, o = new Set(r ? r.files.keys() : [An(e)]), i = [], a = /* @__PURE__ */ new Set(), c = Fr(t.split(/\r?\n/));
  for (; c.length; ) {
    const d = c.pop(), w = An(d);
    if (o.has(w) || a.has(w))
      continue;
    a.add(w);
    const M = await n(d);
    if (M === null)
      continue;
    if (i.length >= s)
      throw new _t(p`The model uses more than ${s} files beside it.`);
    const $ = /^\s*0\s+FILE\s/m.test(M) ? jo(M) : null, A = $ ? $.files.get($.main) : M;
    if (i.push(`0 FILE ${w}
${A}
0 NOFILE`), c.push(...Fr(A.split(/\r?\n/))), $)
      for (const [h, _] of $.files)
        h !== $.main && !o.has(h) && !a.has(h) && (a.add(h), i.push(`0 FILE ${h}
${_}
0 NOFILE`), c.push(...Fr(_.split(/\r?\n/))));
  }
  return i.length ? [r ? t : `0 FILE ${An(e)}
${t}
0 NOFILE`, ...i].join(`
`) : t;
}
const Sp = 5e-3, dr = "__root__";
async function g0(e, t, n = {}) {
  const s = n.limits ?? kp, r = new Map([...n.local ?? []].map(([K, ae]) => [An(K), ae])), o = n.colour ?? ("part" in t ? "71" : "16");
  if (!/^(?:\d{1,5}|0x2[0-9A-Fa-f]{6})$/.test(o))
    throw new _t(p`${o} is not an LDraw colour code.`);
  if (n.at && !n.at.every((K) => Number.isFinite(K) && Math.abs(K) <= 1e5))
    throw new _t(p("The position needs three numbers in millimetres."));
  let i, a;
  if ("part" in t) {
    if (a = vp(t.part), i = a.replace(/\.dat$/, ""), !e)
      throw new uc([a], !1);
    if (!e.has("parts/" + a))
      throw new _t(p`Part ${i} is not in the LDraw library (${e.label}).`);
  } else {
    if (new TextEncoder().encode(t.text).length > s.maxModelBytes)
      throw new _t(p`The LDraw model is larger than ${Math.floor(s.maxModelBytes / 1048576)} MiB.`);
    if (t.text.includes("\0") || !/^\s*[0-5]\s/m.test(t.text))
      throw new _t(p("This is not an LDraw file: no line starts with an LDraw line type (0 to 5)."));
    i = Tr(t.name.replace(/^.*[\\/]/, "").replace(/\.(ldr|mpd|dat)$/i, "")) || "LDraw", a = dr;
    const K = /^\s*0\s+FILE\s/m.test(t.text) ? jo(t.text) : null;
    if (K)
      for (const [ae, pe] of K.files)
        r.set(ae, pe);
    r.set(dr, K ? K.files.get(K.main) : t.text);
  }
  const c = [`1 ${o} 0 0 0 1 0 0 0 1 0 0 0 1 ${a}`], d = new Sd(e, { local: r, ...n.loadLocal ? { loadLocal: n.loadLocal } : {}, limits: s });
  await d.prefetch(c);
  const w = { uncertified: 0, missing: /* @__PURE__ */ new Set(), names: /* @__PURE__ */ new Map([[0, i]]), instances: 0, placements: /* @__PURE__ */ new Map(), containers: /* @__PURE__ */ new Map(), steps: /* @__PURE__ */ new Map() }, M = Ed(d, c, w, s);
  if (w.missing.size)
    throw new uc([...w.missing], !!e);
  const $ = (K) => {
    const ae = d.origin.get(K)?.header, pe = Tr(ae?.title ?? ""), ve = K === dr ? i : K;
    return pe && pe !== ve ? `${pe} (${ve})` : ve;
  }, A = Mp([...d.origin].map(([K, ae]) => ({ name: K, title: $(K), origin: ae })), { nonCommercial: n.nonCommercial });
  if (!M.length)
    throw new _t(p("The LDraw model has no surfaces."));
  const h = Nd(M), _ = No(h), N = n.at ?? [0, 0, 0], E = [N[0] - (_.min[0] + _.max[0]) / 2, N[1] - (_.min[1] + _.max[1]) / 2, N[2] - _.min[2]];
  for (const { v: K } of h)
    for (let ae = 0; ae < 9; ae++)
      K[ae] += E[ae % 3];
  const P = Dd(h, { names: w.names, base: i, placements: w.placements, shift: E }).filter((K) => K.mesh.faces.length), B = await $p(e);
  if (!P.length)
    throw new _t(p("The LDraw model has no surfaces."));
  const C = (K) => [...K].filter((ae) => ae !== dr).flatMap((ae) => {
    const pe = d.origin.get(ae);
    return pe ? [{ name: ae, ...pe }] : [];
  }), D = n.date ?? bp(), Z = e?.date, ee = new Map([...d.origin.values()].filter((K) => K.source === "library").map((K) => [K.rel, K.text])), H = /* @__PURE__ */ new Map(), W = Jr(i), X = { version: 1, records: [] }, te = (K) => Tr(d.origin.get(An(K.instance ? K.name : a))?.header.title ?? ""), ie = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Map();
  for (const [K, ae] of w.names)
    K && ie.add(An(ae));
  const ce = (K, ae) => {
    let pe = H.get(K);
    if (pe)
      return pe;
    const ve = ae();
    return ve ? (pe = $e(), H.set(K, pe), X.records.push({ ...ve, id: pe }), pe) : null;
  }, ue = (K) => {
    const ae = K.instance ? An(K.name) : a, pe = K.instance ? w.containers.get(K.instance) ?? [] : [], ve = [K.instance ? ae : "", ...pe].join(`
`), Oe = le.get(ve);
    if (Oe)
      return Oe;
    const L = [.../* @__PURE__ */ new Set([...d.closure(ae, K.instance ? void 0 : ie), ...pe])], R = (be) => A.get(be), z = [], de = cc(C(L.filter((be) => R(be)?.kind === "official"))), U = d.origin.get(ae);
    if (de.library.length) {
      const be = R(ae)?.kind === "official", ge = ce(`official
${be ? ae : ""}
${de.library.map((xe) => xe.rel).join(`
`)}`, () => {
        const xe = yp(de, { title: be ? te(K) || i : "", ...be ? { rel: U.rel } : {} }, (Ne) => ee.get(Ne), { date: D, ...Z ? { libraryDate: Z } : {} });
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
        const xe = d.origin.get(ge[0]), Ne = [...new Set(ge.map((_e) => Tr(d.origin.get(_e).header.author ?? "")).filter(Boolean))], Ae = A.get(ge[0]);
        return Dc({ title: ge.length > 1 ? `${$(ge[0])} and ${ge.length - 1} more files` : $(ge[0]), author: Ne.join("; "), licence: Ae.terms }, { bytes: new TextEncoder().encode(xe.text), format: "ldraw" }, `${gi} Files: ${ge.map((_e) => _e === dr ? i : _e).join(", ")}`, /* @__PURE__ */ new Date(`${D}T00:00:00Z`));
      }));
    return le.set(ve, z), z;
  }, l = /* @__PURE__ */ new Set(), m = [], f = /* @__PURE__ */ new Map(), u = {}, y = [], x = (K, ae, pe, ve) => {
    let Oe = ae.slice(0, 150) || i;
    for (let ge = 2; l.has(Oe); ge++)
      Oe = `${ae.slice(0, 140)} ${ge}`;
    l.add(Oe);
    const L = [], R = [];
    for (const { mesh: ge } of K) {
      const xe = L.length;
      for (const Ne of ge.verts)
        L.push(Ne);
      for (const [Ne, Ae, _e] of ge.faces)
        R.push(Ne + xe, Ae + xe, _e + xe);
    }
    const z = [1 / 0, 1 / 0, 1 / 0], de = [-1 / 0, -1 / 0, -1 / 0];
    for (const ge of L)
      for (let xe = 0; xe < 3; xe++)
        z[xe] = Math.min(z[xe], ge[xe]), de[xe] = Math.max(de[xe], ge[xe]);
    const U = z.map((ge, xe) => $o((ge + de[xe]) / 2)), fe = $e(), be = [...new Set(K.flatMap(ue))];
    if (W.nodes[fe] = {
      id: fe,
      kind: "mesh",
      name: Oe,
      color: `#${Ys(B, pe).hex.toLowerCase()}`,
      transform: { ...ct(), position: U },
      positions: L.flatMap((ge) => ge.map((xe, Ne) => $o(xe - U[Ne]))),
      indices: R,
      ...ve ? { surface: !0 } : {},
      ...ve || n.reference ? { reference: !0 } : {},
      ...be.length ? { provenance: be } : {}
    }, W.roots.push(fe), K.length === 1 && n.split !== "colour") {
      const ge = K[0];
      f.set(ge.instance, fe);
      const xe = ge.instance ? An(ge.name).replace(/\.dat$/, "") : "", Ne = Ys(B, pe), Ae = te(ge);
      xe && Cd.test(xe) && Od.test(pe) && (u[fe] = { part: xe, colour: pe, colourName: Ne.name.slice(0, 64), ...Ae ? { title: Ae.slice(0, 160) } : {} });
    }
    if (!ve) {
      const ge = (_e) => +K.reduce((Ve, qe) => Ve + _e(qe), 0).toFixed(2), xe = K.reduce((_e, Ve) => _e + Ve.report.volume, 0), Ne = K.reduce((_e, Ve) => _e + Ve.doubled * Ve.report.volume, 0) / xe, Ae = { name: Oe, closedSide: K.some((_e) => _e.visible.count > 0 || (_e.repair?.look.unfinished ?? 0) > Td), closedMm2: ge((_e) => _e.visible.areaMm2), hiddenMm2: ge((_e) => _e.repair?.unseenMm2 ?? 0), sheetsMm2: ge((_e) => _e.repair?.sheets.areaMm2 ?? 0), countedTwice: Ne >= Sp ? +(Ne * 100).toFixed(1) : 0 };
      (Ae.closedSide || Ae.hiddenMm2 >= 1 || Ae.sheetsMm2 || Ae.countedTwice) && y.push(Ae);
    }
    ve && (m.push({ name: Oe, openEdges: K.reduce((ge, xe) => ge + xe.report.boundaryEdges + xe.report.nonManifoldEdges, 0), reason: K[0].reason ?? "unclosed" }), W.version = 30);
  }, T = (K) => K.report.watertight && Gc({ ...K.mesh, verts: K.mesh.verts.map((ae) => ae.map($o)) }).watertight, q = (K) => {
    const ae = te(K), pe = K.instance ? K.name.replace(/^.*[\\/]/, "").replace(/\.(dat|ldr)$/i, "") : "";
    return ae && pe ? `${ae} (${pe})` : pe || i;
  };
  if (n.split === "colour") {
    const K = /* @__PURE__ */ new Map();
    for (const ae of P)
      if (T(ae)) {
        const pe = K.get(ae.colour);
        pe ? pe.push(ae) : K.set(ae.colour, [ae]);
      }
    for (const [ae, pe] of K)
      x(pe, `${i} ${Ys(B, ae).name.replace(/_/g, " ")}`, ae, !1);
    for (const ae of P)
      T(ae) || x([ae], q(ae), ae.colour, !0);
  } else
    for (const K of P)
      x([K], q(K), K.colour, !T(K));
  const F = n.split === "colour" ? null : Ap(w.steps, f, W.roots, (K) => d.get(K) ?? [], d, (K) => Tr(d.origin.get(K)?.header.title ?? "") || K.replace(/\.(ldr|dat|mpd)$/i, ""), a);
  if (F && (!("part" in t) && F.steps.length || Object.keys(u).length)) {
    const K = "part" in t ? [] : F.steps, ae = K.some((pe) => pe.view !== void 0);
    W.instructions = { version: 1, steps: K, ...F.subassemblies.length && !("part" in t) ? { subassemblies: F.subassemblies } : {}, ...Object.keys(u).length ? { parts: u } : {} }, W.version = Math.max(W.version, ae ? $c : vc);
  }
  if (X.records.length) {
    W.provenance = X;
    const K = X.records.some((ae) => ae.asset.licence.review === "declared");
    W.version = Math.max(W.version, K ? Kr : 5);
  }
  const G = d.origin.get(dr), V = cc([...C(d.origin.keys()), ...G?.header.license ? [{ name: i, ...G }] : []]), re = {
    title: i,
    bodies: W.roots.length,
    parts: w.instances,
    triangles: P.reduce((K, ae) => K + ae.mesh.faces.length, 0),
    sizeMm: _.size.map((K) => +K.toFixed(2)),
    holesCapped: P.reduce((K, ae) => K + ae.holes.capped, 0),
    surfaces: m,
    approximate: y,
    multicoloured: P.filter((K) => new Set(K.mesh.faces.map((ae) => ae[3])).size > 1).length,
    uncertifiedFaces: w.uncertified,
    ...e ? { library: e.label } : {},
    filesRead: d.fetched,
    credits: {
      files: V.library.length,
      authors: V.authors,
      licences: V.licenses,
      unlicensed: [...A].filter(([K, ae]) => ae.kind === "none" && d.origin.get(K).source === "library").map(([K]) => d.origin.get(K).rel),
      own: V.local.filter((K) => A.get(K.name)?.kind === "none").map((K) => K.name),
      stated: [...A].flatMap(([K, ae]) => ae.kind === "stated" ? [{ name: $(K), licence: ae.terms.id }] : [])
    },
    steps: F && !("part" in t) ? F.fileSteps : 0,
    subassemblies: F && !("part" in t) ? F.subassemblies.length : 0
  };
  return { fragment: W, report: re, creditsText: gp(V, { title: i, ...Z ? { libraryDate: Z } : {} }) };
}
function Ep(e) {
  let t = 0, n = !1;
  for (const s of e)
    jd(s) ? (n && t++, n = !1) : /^\s*1\s/.test(s) && (n = !0);
  return t + (n ? 1 : 0);
}
function Ap(e, t, n, s, r, o, i) {
  const a = /* @__PURE__ */ new Map(), c = (B, C = 0) => {
    const D = a.get(B);
    if (D !== void 0)
      return D;
    if (C > 64)
      return 0;
    let Z = 0;
    for (const ee of Fr(s(B)))
      Z += r.isPart(ee) ? 1 : c(An(ee), C + 1);
    return a.set(B, Z), Z;
  }, d = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), M = (B, C, D) => {
    let Z = w.get(B);
    Z || w.set(B, Z = /* @__PURE__ */ new Map());
    const ee = Z.get(C);
    ee ? ee.push(D) : Z.set(C, [D]);
  }, $ = /* @__PURE__ */ new Set();
  for (const [B, C] of [...t].sort((D, Z) => D[0] - Z[0])) {
    const D = (e.get(B) ?? []).filter((W) => W.file !== "");
    if (!D.length) {
      M("", 0, C), $.add(C);
      continue;
    }
    let Z = "", ee = D[0].step, H;
    for (let W = 1; W < D.length && !H; W++) {
      const X = D[W].file;
      if (r.origin.get(X)?.source === "local" && Fr(s(D[W - 1].file)).length < 2) {
        ee = D[W].step;
        continue;
      }
      if (r.origin.get(X)?.source !== "local" || c(X) < 2)
        continue;
      const te = `${Z}>${ee}>${X}`;
      let ie = d.get(te);
      if (ie || d.set(te, ie = { key: te, file: X, parent: Z, step: ee, uses: [], copies: [], id: $e() }), ie.uses.includes(D[W].use) || ie.uses.push(D[W].use), D[W].use !== ie.uses[0]) {
        H = ie;
        break;
      }
      Z = te, ee = D[W].step;
    }
    H ? H.copies.push(C) : M(Z, ee, C), $.add(C);
  }
  for (const B of n)
    $.has(B) || M("", 0, B);
  const A = /* @__PURE__ */ new Map(), h = (B, C) => {
    let D = A.get(B);
    return D || A.set(B, D = Id(s(B))), D.get(C);
  }, _ = [], N = [], E = (B, C, D = 0) => {
    if (D > 64)
      return;
    const Z = w.get(B) ?? /* @__PURE__ */ new Map(), ee = [...d.values()].filter((X) => X.parent === B), H = [.../* @__PURE__ */ new Set([...Z.keys(), ...ee.map((X) => X.step)])].sort((X, te) => X - te), W = C ? C.file : i;
    for (const X of H) {
      const te = ee.filter((ce) => ce.step === X);
      for (const ce of te)
        N.push({ id: ce.id, name: o(ce.file).slice(0, 160), ...ce.uses.length > 1 ? { count: Math.min(ce.uses.length, 999) } : {}, ...ce.copies.length ? { copies: ce.copies } : {} }), E(ce.key, ce, D + 1);
      const ie = Z.get(X) ?? [], le = h(W, X);
      (ie.length || te.length) && _.push({ id: $e(), bodies: ie, ...C ? { sub: C.id } : {}, ...te.length ? { add: te.map((ce) => ce.id) } : {}, ...le ? { view: le } : {} });
    }
  };
  E("");
  const P = [...r.origin].some(([B, C]) => C.source === "local" && Ep(s(B)) > 1);
  return { steps: _, subassemblies: N, fileSteps: P ? _.length : 0 };
}
function b0(e) {
  const t = (s, r = 8) => s.slice(0, r).join(", ") + (s.length > r ? ", …" : ""), n = (s, r) => s.length ? [r(t(s))] : [];
  return [
    p`Imported ${e.title} (LDraw): ${e.bodies} bodies from ${e.parts} parts, ${e.triangles} triangles, ${e.sizeMm.join(" × ")} mm.`,
    ...e.surfaces.length ? [p`${e.surfaces.length} parts came in as reference surfaces (shown, not printed or exported).`] : [],
    ...n(e.surfaces.filter((s) => s.reason === "opening").map((s) => s.name), (s) => p`Open, because closing them would cover something one can see: ${s}.`),
    ...n(e.surfaces.filter((s) => s.reason === "unclosed").map((s) => s.name), (s) => p`Open, because their gaps do not bound a surface: ${s}.`),
    ...n(e.approximate.filter((s) => s.closedSide).map((s) => s.closedMm2 ? `${s.name} (${s.closedMm2} mm²)` : s.name), (s) => p`Closed where the file leaves a side open, so the volume is approximate: ${s}.`),
    ...n(e.approximate.filter((s) => s.hiddenMm2 >= 1).map((s) => `${s.name} (${s.hiddenMm2} mm²)`), (s) => p`Closed inside, where nobody sees it, so the volume is approximate: ${s}.`),
    ...n(e.approximate.filter((s) => s.sheetsMm2).map((s) => `${s.name} (${s.sheetsMm2} mm²)`), (s) => p`Sheets without thickness made ${_d} mm thick: ${s}.`),
    ...n(e.approximate.filter((s) => s.countedTwice).map((s) => `${s.name} (${s.countedTwice} %)`), (s) => p`Volume too large by what overlapping shapes count twice: ${s}.`),
    ...e.multicoloured ? [p`${e.multicoloured} parts have several colours; each body has the one with the largest area.`] : [],
    ...e.steps ? [p`Building steps: ${e.steps} in the file${e.subassemblies ? p`, ${e.subassemblies} sub-assemblies` : ""}; steps lists them, the instructions panel makes a booklet.`] : e.subassemblies ? [p`No building steps in the file; ${e.subassemblies} sub-models became sub-assemblies. Order the steps by hand (steps).`] : [],
    ...e.uncertifiedFaces ? [p`${e.uncertifiedFaces} faces came from files without BFC certification (winding as authored).`] : [],
    ...e.library && e.filesRead ? [p`Library: ${e.library}, ${e.filesRead} files read.`] : [],
    ...e.credits.files ? [p`Credits: ${e.credits.files} files of the LDraw.org Parts Library (${e.credits.licences.join(", ")}) by ${t(e.credits.authors, 12)}. Keep the credits with the mesh when you share it; they are saved with the bodies.`] : [],
    ...e.credits.unlicensed.length ? [p`Library files without a licence line, so without recorded credits: ${t(e.credits.unlicensed)}. Check their licence before sharing.`] : [],
    ...e.credits.stated.length ? [p`Licences the files state, recorded with the bodies and not verified: ${t(e.credits.stated.map((s) => `${s.name}: ${s.licence}`))}.`] : []
  ].join(`
`);
}
const dc = 5e5, hr = (e, t = 240) => e.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
function Cp(e) {
  const t = (Math.round(e * 1e4) / 1e4).toFixed(4).replace(/\.?0+$/, "");
  return t === "-0" ? "0" : t;
}
function Op(e) {
  return `${e.replace(/\.dat$/i, "").normalize("NFKD").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).toLowerCase() || "part"}.dat`;
}
function Ip(e, t = {}) {
  const n = e.filter((h) => h.indices.length);
  if (!n.length)
    throw new _t(p("There is no solid body to export as an LDraw part."));
  if (n.reduce((h, _) => h + _.indices.length / 3, 0) > dc)
    throw new _t(p`The bodies have more than ${dc} triangles, the limit for an LDraw part.`);
  const s = t.edgeAngle ?? 30;
  if (!Number.isFinite(s) || s < 0 || s > 180)
    throw new _t(p("The edge angle must be between 0 and 180 degrees."));
  const r = new Set(n.map((h) => h.color.toLowerCase())).size > 1, o = 1 / ka, i = n.map((h) => {
    const _ = r && /^#[0-9a-f]{6}$/i.test(h.color) ? `0x2${h.color.slice(1).toUpperCase()}` : "16", N = h.positions, E = [];
    for (let P = 0; P < h.indices.length; P += 3) {
      const B = [];
      for (let C = 0; C < 3; C++) {
        const D = h.indices[P + C] * 3;
        B.push(N[D] * o, -N[D + 2] * o, N[D + 1] * o);
      }
      E.push({ c: _, v: B });
    }
    return E;
  }), a = i.flat();
  if ((t.origin ?? "bottom-center") === "bottom-center") {
    const { min: h, max: _ } = No(a), N = [-(h[0] + _[0]) / 2, -_[1], -(h[2] + _[2]) / 2];
    for (const { v: E } of a)
      for (let P = 0; P < 9; P++)
        E[P] += N[P % 3];
  }
  const { size: c } = No(a), d = Op(t.name ?? t.title ?? n[0].name), w = [`0 ${hr(t.title ?? n[0].name) || "Part"}`, `0 Name: ${d}`, `0 Author: ${hr(t.author ?? "") || "CrispCAD user"}`, "0 !LDRAW_ORG Unofficial_Part"];
  t.license && hr(t.license) && w.push(`0 !LICENSE ${hr(t.license)}`), w.push("", "0 BFC CERTIFY CCW", "", "0 // Exported by CrispCAD");
  for (const h of t.credits ?? [])
    for (const _ of h.split(/\r?\n/))
      hr(_, 4100) && w.push(`0 // ${hr(_, 4100)}`);
  const M = { triangles: 0, edgeLines: 0, conditionalLines: 0, sizeLdu: c.map((h) => +h.toFixed(2)), sizeMm: [c[0], c[2], c[1]].map((h) => +(h * ka).toFixed(2)), watertight: !0, boundaryEdges: 0, nonManifoldEdges: 0, inconsistentlyOrientedEdges: 0 }, $ = [], A = Math.cos(s * Math.PI / 180);
  for (const h of i) {
    const _ = Pd(h, 1e-3), { verts: N, faces: E } = _, P = (Z) => N[Z].map(Cp).join(" "), B = Gc(_);
    M.triangles += E.length, M.boundaryEdges += B.boundaryEdges, M.nonManifoldEdges += B.nonManifoldEdges, M.inconsistentlyOrientedEdges += B.inconsistentlyOrientedEdges, B.watertight || (M.watertight = !1);
    for (const [Z, ee, H, W] of E)
      w.push(`3 ${W} ${P(Z)} ${P(ee)} ${P(H)}`);
    const C = E.map(([Z, ee, H]) => Rd([...N[Z], ...N[ee], ...N[H]])), D = /* @__PURE__ */ new Map();
    E.forEach(([Z, ee, H], W) => {
      for (const [X, te, ie] of [[Z, ee, H], [ee, H, Z], [H, Z, ee]]) {
        const le = X < te ? `${X},${te}` : `${te},${X}`;
        let ce = D.get(le);
        ce || D.set(le, ce = { p: X, q: te, faces: [] }), ce.faces.push({ f: W, opposite: ie });
      }
    });
    for (const Z of D.values()) {
      const ee = C[Z.faces[0].f], H = Z.faces[1] && C[Z.faces[1].f], W = ee && H ? ee[0] * H[0] + ee[1] * H[1] + ee[2] * H[2] : 1;
      Z.faces.length !== 2 || W < A ? ($.push(`2 24 ${P(Z.p)} ${P(Z.q)}`), M.edgeLines++) : t.conditionalLines && W < 0.99999 && ($.push(`5 24 ${P(Z.p)} ${P(Z.q)} ${P(Z.faces[0].opposite)} ${P(Z.faces[1].opposite)}`), M.conditionalLines++);
    }
  }
  return $.length && w.push(""), { name: d, mime: "application/x-ldraw", text: [...w, ...$].join(`\r
`) + `\r
`, report: M };
}
function y0(e) {
  const t = e.report;
  return [
    p`${e.name}: ${t.triangles} triangles, ${t.edgeLines} edge lines, ${t.conditionalLines} conditional lines, ${t.sizeMm.join(" × ")} mm (${t.sizeLdu.join(" × ")} LDU).`,
    ...t.watertight ? [] : [p`Not a closed solid: ${t.boundaryEdges} open, ${t.nonManifoldEdges} non-manifold edges.`]
  ].join(`
`);
}
function w0(e, t, n, s = {}) {
  const r = n.length ? t.filter((M) => n.includes(M.id)) : t.filter((M) => !M.reference && !M.hole), o = r.find((M) => M.reference || M.hole);
  if (o)
    throw new _t(p`${o.name} is a reference body or a hole and cannot be exported as an LDraw part.`);
  const i = nh(e, "ldraw", { rootIds: r.map((M) => M.id), nonCommercial: s.nonCommercial }).records.flatMap(({ asset: M, modificationNotes: $ }) => [
    `Contains "${M.title}" by ${M.author} (${M.sourceUrl}), licence ${M.licence.spdx}.`,
    `Attribution: ${M.licence.attribution}`,
    `Changes: ${$} Exported from a CrispCAD model, possibly edited further.`
  ]), a = s.title ?? (r.length === 1 ? r[0].name : e.title), { keepOrigin: c, nonCommercial: d, ...w } = s;
  return Ip(r, { ...w, title: a, ...c ? { origin: "keep" } : {}, credits: i });
}
class Sn extends Error {
  constructor(t) {
    super(t), this.name = "KicadError";
  }
}
function jp(e, t = 64) {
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
        throw new Sn(p("The KiCad PCB file is nested too deeply."));
      const c = [];
      if (n.length)
        n[n.length - 1].push(c);
      else {
        if (s !== void 0)
          throw new Sn(p("The KiCad PCB file has unexpected trailing data."));
        s = c;
      }
      n.push(c), r++;
      continue;
    }
    if (i === ")") {
      if (!n.length)
        throw new Sn(p("The KiCad PCB file has an unmatched closing parenthesis."));
      n.pop(), r++;
      continue;
    }
    if (!n.length)
      throw new Sn(p("The KiCad PCB file must start with (kicad_pcb ...)."));
    if (i === '"') {
      r++;
      let c = "", d = !1;
      for (; r < o; ) {
        const w = e[r++];
        if (w === "\\" && r < o) {
          const M = e[r++];
          c += M === "n" ? `
` : M === "r" ? "\r" : M === "t" ? "	" : M;
        } else if (w === '"') {
          d = !0;
          break;
        } else
          c += w;
      }
      if (!d)
        throw new Sn(p("The KiCad PCB file has an unterminated string."));
      n[n.length - 1].push(c);
      continue;
    }
    const a = r;
    for (; r < o && e[r] > " " && e[r] !== "(" && e[r] !== ")" && e[r] !== '"'; )
      r++;
    n[n.length - 1].push(e.slice(a, r));
  }
  if (n.length || !Array.isArray(s) || s[0] !== "kicad_pcb")
    throw new Sn(p("The file is not a valid KiCad PCB (.kicad_pcb)."));
  return s;
}
const zl = (e) => Array.isArray(e), ut = (e, t) => e.find((n) => Array.isArray(n) && n[0] === t), En = (e, t) => e.filter((n) => Array.isArray(n) && n[0] === t), pn = (e, t) => {
  if (!e || typeof e[t] != "string")
    return;
  const n = Number(e[t]);
  return Number.isFinite(n) ? n : void 0;
}, Ht = (e, t) => e && typeof e[t] == "string" ? e[t] : void 0, St = (e) => {
  const t = pn(e, 1), n = pn(e, 2);
  return t !== void 0 && n !== void 0 ? [t, -n] : void 0;
}, gn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function _r(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const s = e[n], r = e[(n + 1) % e.length];
    t += s[0] * r[1] - r[0] * s[1];
  }
  return t / 2;
}
function Np(e, t, n, s = 16) {
  const r = e[0], o = e[1], i = t[0], a = t[1], c = n[0], d = n[1], w = 2 * (r * (a - d) + i * (d - o) + c * (o - a));
  if (Math.abs(w) < 1e-9)
    return [e, t, n];
  const M = r * r + o * o, $ = i * i + a * a, A = c * c + d * d, h = (M * (a - d) + $ * (d - o) + A * (o - a)) / w, _ = (M * (c - i) + $ * (r - c) + A * (i - r)) / w, N = Math.hypot(r - h, o - _), E = Math.atan2(o - _, r - h), P = Math.atan2(a - _, i - h), B = Math.atan2(d - _, c - h), C = (X) => (X % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), D = C(P - E), Z = C(B - E), ee = D <= Z ? Z : Z - 2 * Math.PI, H = Math.max(4, Math.min(48, Math.ceil(Math.abs(ee) / (2 * Math.PI) * s * 4))), W = [];
  for (let X = 0; X <= H; X++) {
    const te = E + ee * X / H;
    W.push([h + N * Math.cos(te), _ + N * Math.sin(te)]);
  }
  return W[0] = e, W[W.length - 1] = n, W;
}
function Dp(e, t = 0.08) {
  const n = e.map((r) => [...r]), s = [];
  for (; n.length; ) {
    const r = n.shift();
    let o = !0;
    for (; o; ) {
      o = !1;
      const i = r[r.length - 1], a = r[0];
      if (r.length >= 3 && gn(a, i) <= t)
        break;
      let c = -1, d = t, w = !1;
      for (let M = 0; M < n.length; M++) {
        const $ = n[M], A = gn(i, $[0]), h = gn(i, $[$.length - 1]);
        A <= d && (d = A, c = M, w = !1), h <= d && (d = h, c = M, w = !0);
      }
      if (c >= 0) {
        const M = n.splice(c, 1)[0];
        w && M.reverse(), r.push(...M.slice(1)), o = !0;
      }
    }
    if (r.length >= 4 && gn(r[0], r[r.length - 1]) <= t && r.pop(), r.length >= 3) {
      const i = [];
      for (const a of r)
        (!i.length || gn(i[i.length - 1], a) > 1e-4) && i.push(a);
      i.length >= 3 && gn(i[0], i[i.length - 1]) <= 1e-4 && i.pop(), i.length >= 3 && s.push(i);
    }
  }
  return s;
}
function Tp(e, t, n = 48) {
  const s = [];
  for (let r = 0; r < n; r++) {
    const o = 2 * Math.PI * r / n;
    s.push([e[0] + t * Math.cos(o), e[1] + t * Math.sin(o)]);
  }
  return s;
}
function _p(e, t, n = 24) {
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
function Pp(e) {
  for (const t of En(e, "property")) {
    const n = (Ht(t, 1) ?? "").trim().toLowerCase();
    if (n === "height" || n === "height_mm" || n === "3d_height" || n === "z_height") {
      const s = (Ht(t, 2) ?? "").trim().replace(/\s*mm$/i, ""), r = Number(s);
      if (Number.isFinite(r) && r > 0 && r <= 500)
        return r;
    }
  }
}
function Rp(e, t, n, s) {
  const r = t.toLowerCase(), o = e.toUpperCase();
  return /mountinghole|fiducial|testpoint|logo|silkscreen/.test(r) || /^(H|MH|TP|FID)\d/.test(o) ? 0 : /usb|hdmi|rj45|ethernet|jack|barrel|dc_jack|jst|molex|pinheader|pinsocket|terminalblock|din|sma|bnc/.test(r) || /^(J|CN|CON|P)\d/.test(o) ? /usb_c|usb-c/.test(r) ? 3.5 : 8.5 : /sw_|switch|button|tact|push|slide/.test(r) || /^(SW|BTN|S)\d/.test(o) ? 5 : /relay|transformer|buzzer|speaker|battery|holder/.test(r) ? 10 : /cp_radial|electrolytic|to-220|to-92|dip|sip/.test(r) ? 8 : /qfn|qfp|soic|tssop|ssop|bga|sot|ic|esp32|stm32|atmega|mcu/.test(r) || /^(U|IC)\d/.test(o) ? Math.min(4, Math.max(1.2, Math.min(n, s) * 0.25)) : /led|diode|0402|0603|0805|1206/.test(r) || /^(R|C|L|D|LED|FB|Q)\d/.test(o) ? 1.5 : 2.5;
}
function hc(e, t) {
  const n = t * Math.PI / 180, s = Math.cos(n), r = Math.sin(n);
  return [e[0] * s - e[1] * r, e[0] * r + e[1] * s];
}
function Lp(e, t) {
  const n = t === "bottom" ? [["B.CrtYd"], ["B.Fab"], ["B.SilkS", "B.Silkscreen"]] : [["F.CrtYd"], ["F.Fab"], ["F.SilkS", "F.Silkscreen"]];
  for (const a of n) {
    let c = 1 / 0, d = -1 / 0, w = 1 / 0, M = -1 / 0;
    const $ = (h, _) => {
      h < c && (c = h), h > d && (d = h), _ < w && (w = _), _ > M && (M = _);
    }, A = (h) => {
      const _ = Ht(ut(h, "layer"), 1);
      return _ !== void 0 && a.includes(_);
    };
    for (const h of e) {
      if (!zl(h))
        continue;
      const _ = h[0];
      if ((_ === "fp_line" || _ === "fp_rect") && A(h)) {
        const N = St(ut(h, "start")), E = St(ut(h, "end"));
        N && $(N[0], N[1]), E && $(E[0], E[1]);
      } else if (_ === "fp_circle" && A(h)) {
        const N = St(ut(h, "center")), E = St(ut(h, "end"));
        if (N && E) {
          const P = gn(N, E);
          $(N[0] - P, N[1] - P), $(N[0] + P, N[1] + P);
        }
      } else if (_ === "fp_poly" && A(h)) {
        const N = ut(h, "pts");
        if (N)
          for (const E of En(N, "xy")) {
            const P = St(E);
            P && $(P[0], P[1]);
          }
      }
    }
    if (Number.isFinite(c) && d - c > 0.1 && M - w > 0.1)
      return { minX: c, maxX: d, minY: w, maxY: M };
  }
  let s = 1 / 0, r = -1 / 0, o = 1 / 0, i = -1 / 0;
  for (const a of En(e, "pad")) {
    const c = St(ut(a, "at")), d = ut(a, "size"), w = (pn(d, 1) ?? 0) / 2, M = (pn(d, 2) ?? w * 2) / 2;
    c && (s = Math.min(s, c[0] - w), r = Math.max(r, c[0] + w), o = Math.min(o, c[1] - M), i = Math.max(i, c[1] + M));
  }
  return Number.isFinite(s) && r - s > 0.1 && i - o > 0.1 ? { minX: s, maxX: r, minY: o, maxY: i } : null;
}
function x0(e, t, n = {}) {
  const s = n.maxBytes ?? 16777216, r = typeof t == "string" ? t : new TextDecoder().decode(t);
  if (r.length > s)
    throw new Sn(p`The KiCad PCB file exceeds the ${(s / (1024 * 1024)).toFixed(0)} MiB limit.`);
  const o = jp(r), i = n.minHoleMm ?? 1.2, a = ut(o, "general"), c = n.thicknessMm ?? pn(ut(a ?? [], "thickness"), 1) ?? 1.6;
  if (!(c >= 0.1 && c <= 50))
    throw new Sn(p("The KiCad board thickness must lie between 0.1 and 50 mm."));
  const d = [], w = [];
  for (const V of o) {
    if (!zl(V))
      continue;
    const re = V[0];
    if (Ht(ut(V, "layer"), 1) === "Edge.Cuts") {
      if (re === "gr_rect") {
        const ae = St(ut(V, "start")), pe = St(ut(V, "end"));
        if (ae && pe) {
          const ve = Math.min(ae[0], pe[0]), Oe = Math.max(ae[0], pe[0]), L = Math.min(ae[1], pe[1]), R = Math.max(ae[1], pe[1]);
          Oe - ve > 1e-4 && R - L > 1e-4 && d.push([[ve, L], [Oe, L], [Oe, R], [ve, R]]);
        }
      } else if (re === "gr_circle") {
        const ae = St(ut(V, "center")), pe = St(ut(V, "end"));
        if (ae && pe) {
          const ve = gn(ae, pe);
          ve > 1e-4 && d.push(Tp(ae, ve));
        }
      } else if (re === "gr_poly") {
        const ae = ut(V, "pts");
        if (ae) {
          const pe = En(ae, "xy").map(St).filter((ve) => !!ve);
          pe.length >= 3 && d.push(pe);
        }
      } else if (re === "gr_line") {
        const ae = St(ut(V, "start")), pe = St(ut(V, "end"));
        ae && pe && gn(ae, pe) > 1e-5 && w.push([ae, pe]);
      } else if (re === "gr_arc") {
        const ae = St(ut(V, "start")), pe = St(ut(V, "mid")), ve = St(ut(V, "end"));
        if (ae && pe && ve)
          w.push(Np(ae, pe, ve));
        else if (ae && ve) {
          const Oe = pn(ut(V, "angle"), 1);
          if (Oe !== void 0) {
            const L = gn(ae, ve), R = Math.atan2(ve[1] - ae[1], ve[0] - ae[0]), z = -Oe * Math.PI / 180, de = Math.max(4, Math.min(48, Math.ceil(Math.abs(z) / (2 * Math.PI) * 64))), U = [];
            for (let fe = 0; fe <= de; fe++) {
              const be = R + z * fe / de;
              U.push([ae[0] + L * Math.cos(be), ae[1] + L * Math.sin(be)]);
            }
            w.push(U);
          }
        }
      }
    }
  }
  if (d.push(...Dp(w)), !d.length)
    throw new Sn(p("The KiCad PCB has no closed board outline on Edge.Cuts."));
  d.sort((V, re) => Math.abs(_r(re)) - Math.abs(_r(V)));
  const M = d[0], $ = d.slice(1), A = M.map((V) => V[0]), h = M.map((V) => V[1]), _ = Math.min(...A), N = Math.max(...A), E = Math.min(...h), P = Math.max(...h), B = (_ + N) / 2, C = (E + P) / 2, D = N - _, Z = P - E, ee = (V) => [Number((V[0] - B).toFixed(4)), Number((V[1] - C).toFixed(4))], H = M.map(ee);
  _r(H) < 0 && H.reverse();
  const W = $.map((V) => {
    const re = V.map(ee);
    return _r(re) > 0 && re.reverse(), re;
  }), X = [...En(o, "footprint"), ...En(o, "module")], te = [], ie = [];
  let le = 0, ce = 0, ue = 0;
  for (const V of X) {
    const re = Ht(V, 1) ?? "", K = ut(V, "at"), ae = St(K) ?? [0, 0], pe = pn(K, 3) ?? 0, Oe = (Ht(ut(V, "layer"), 1) ?? "F.Cu") === "B.Cu" ? "bottom" : "top";
    let L = "", R = "";
    for (const Ne of En(V, "property")) {
      const Ae = Ht(Ne, 1), _e = Ht(Ne, 2) ?? "";
      Ae === "Reference" ? L = _e : Ae === "Value" && (R = _e);
    }
    if (!L || !R)
      for (const Ne of En(V, "fp_text")) {
        const Ae = Ht(Ne, 1), _e = Ht(Ne, 2) ?? "";
        Ae === "reference" && !L ? L = _e : Ae === "value" && !R && (R = _e);
      }
    for (const Ne of En(V, "pad")) {
      const Ae = Ht(Ne, 2);
      if (Ae !== "thru_hole" && Ae !== "np_thru_hole")
        continue;
      const _e = ut(Ne, "drill");
      if (!_e)
        continue;
      const Ve = Ht(_e, 1) === "oval", qe = pn(_e, Ve ? 2 : 1), Qe = Ve ? pn(_e, 3) : void 0;
      if (qe === void 0 || qe <= 0)
        continue;
      if (Math.max(qe, Qe ?? qe) < i) {
        le++;
        continue;
      }
      const We = ut(Ne, "at"), kt = St(We) ?? [0, 0], Mt = pn(We, 3) ?? 0, st = hc(kt, pe), tn = ae[0] + st[0] - B, nn = ae[1] + st[1] - C;
      if (Ve && Qe !== void 0 && Math.abs(qe - Qe) > 0.05) {
        const On = Math.max(qe, Qe), qr = Math.min(qe, Qe), In = Mt + (Qe > qe ? 90 : 0);
        te.push({
          xMm: Number(tn.toFixed(4)),
          yMm: Number(nn.toFixed(4)),
          diameterMm: qr,
          slotLengthMm: On,
          angleDeg: Number(In.toFixed(3)),
          plated: Ae === "thru_hole"
        });
      } else
        te.push({
          xMm: Number(tn.toFixed(4)),
          yMm: Number(nn.toFixed(4)),
          diameterMm: qe,
          plated: Ae === "thru_hole"
        });
    }
    const z = Lp(V, Oe);
    if (!z)
      continue;
    const de = z.maxX - z.minX, U = z.maxY - z.minY, fe = Pp(V), be = fe ?? Rp(L, re, de, U);
    if (!(be > 0))
      continue;
    fe !== void 0 ? ce++ : ue++;
    const ge = [(z.minX + z.maxX) / 2, (z.minY + z.maxY) / 2], xe = hc(ge, pe);
    ie.push({
      reference: L || re || "Part",
      value: R,
      footprint: re,
      side: Oe,
      xMm: Number((ae[0] + xe[0] - B).toFixed(4)),
      yMm: Number((ae[1] + xe[1] - C).toFixed(4)),
      widthMm: Number(de.toFixed(3)),
      depthMm: Number(U.toFixed(3)),
      heightMm: Number(be.toFixed(3)),
      heightSource: fe !== void 0 ? "property" : "estimated"
    });
  }
  const l = e.replace(/\.kicad_pcb$/i, "").trim() || "KiCad board", m = Jr(l);
  m.sketches = {};
  const f = $e(), u = {
    version: 1,
    id: f,
    name: `${l} outline`,
    plane: "XY",
    profile: { kind: "outline", id: $e(), points: H }
  };
  m.sketches[f] = u;
  const y = $e(), x = {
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
  m.nodes[y] = x;
  let T = y;
  const q = [], F = c + 1;
  for (const V of W) {
    const re = $e(), K = $e(), ae = _r(V) < 0 ? [...V].reverse() : V;
    m.sketches[K] = {
      version: 1,
      id: K,
      name: "Board cutout",
      plane: "XY",
      profile: { kind: "outline", id: $e(), points: ae }
    }, m.nodes[re] = {
      id: re,
      kind: "extrusion",
      featureVersion: 1,
      sketchId: K,
      distance: F,
      symmetric: !1,
      name: "Board cutout",
      color: "#2d7a47",
      transform: { position: [0, 0, -0.5], rotation: [0, 0, 0], scale: [1, 1, 1] },
      reference: !0
    }, q.push(re);
  }
  for (const V of te) {
    const re = $e();
    if (V.slotLengthMm && V.slotLengthMm > V.diameterMm) {
      const K = $e();
      m.sketches[K] = {
        version: 1,
        id: K,
        name: "Slot hole",
        plane: "XY",
        profile: { kind: "outline", id: $e(), points: _p(V.slotLengthMm, V.diameterMm) }
      }, m.nodes[re] = {
        id: re,
        kind: "extrusion",
        featureVersion: 1,
        sketchId: K,
        distance: F,
        symmetric: !1,
        name: "Slot hole",
        color: "#2d7a47",
        transform: { position: [V.xMm, V.yMm, -0.5], rotation: [0, 0, V.angleDeg ?? 0], scale: [1, 1, 1] },
        reference: !0
      };
    } else
      m.nodes[re] = {
        id: re,
        kind: "cylinder",
        radius: V.diameterMm / 2,
        height: F,
        segments: 32,
        name: "Board hole",
        color: "#2d7a47",
        transform: { position: [V.xMm, V.yMm, c / 2], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      };
    q.push(re);
  }
  if (q.length) {
    const V = $e();
    m.nodes[V] = {
      id: V,
      kind: "boolean",
      operation: "subtract",
      inputs: [y, ...q],
      name: `${l} PCB`,
      color: "#2d7a47",
      transform: ct(),
      reference: !0
    }, T = V;
  }
  if (m.roots.push(T), ie.length) {
    const V = [];
    for (const re of ie) {
      const K = $e(), ae = re.side === "top" ? c + re.heightMm / 2 : -re.heightMm / 2;
      m.nodes[K] = {
        id: K,
        kind: "box",
        size: [re.widthMm, re.depthMm, re.heightMm],
        name: re.value ? `${re.reference} (${re.value})` : re.reference,
        color: "#3b4252",
        transform: { position: [re.xMm, re.yMm, ae], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      }, V.push(K);
    }
    if (V.length === 1)
      m.roots.push(V[0]);
    else {
      const re = $e();
      m.nodes[re] = {
        id: re,
        kind: "boolean",
        operation: "union",
        inputs: V,
        name: `${l} components`,
        color: "#3b4252",
        transform: ct(),
        reference: !0
      }, m.roots.push(re);
    }
  }
  return m.version = Math.max(m.version, 16), {
    fragment: mn(m),
    report: {
      fileName: e,
      sizeMm: [Number(D.toFixed(3)), Number(Z.toFixed(3)), Number(c.toFixed(3))],
      offsetMm: [Number(B.toFixed(3)), Number(C.toFixed(3))],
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
function M0(e) {
  const [t, n, s] = e.sizeMm;
  return `${[
    p`Imported KiCad board ${e.fileName} as reference: ${t.toFixed(1)} × ${n.toFixed(1)} × ${s.toFixed(2)} mm`,
    p`${String(e.holeCount)} holes${e.cutoutCount ? p`, ${String(e.cutoutCount)} cutouts` : ""}`,
    p`${String(e.componentCount)} components (${String(e.explicitHeightCount)} explicit heights, ${String(e.estimatedHeightCount)} estimated)`
  ].join("; ")}.`;
}
export {
  Jo as ATTRIBUTION_3MF_PARTS,
  v0 as BrepFormatError,
  S0 as DEFAULT_FDM_SLICE_SETTINGS,
  cg as DEFAULT_PRINTABILITY_SETTINGS,
  Ug as DEFAULT_VIEW,
  E0 as EmptyModelSliceError,
  A0 as FREECAD_LIMITS_DESKTOP,
  C0 as FREECAD_LIMITS_TABLET,
  O0 as FreecadError,
  I0 as GeometryResourceLimitError,
  j0 as IDENTITY_PLACEMENT,
  Sn as KicadError,
  kp as LDRAW_LIMITS_DESKTOP,
  m0 as LDRAW_LIMITS_TABLET,
  N0 as LDRAW_MIRROR_URL,
  ym as LOST_VOLUME_SHARE,
  Tl as LYL_LIMITS_DESKTOP,
  f0 as LYL_LIMITS_TABLET,
  xo as LYL_READER_VERSION,
  Wm as LYL_SCHEMAS,
  _t as LdrawError,
  uc as LdrawMissingError,
  Kt as LylError,
  Mg as MAX_MANUFACTURING_FINDINGS,
  Eg as MAX_OVERLAP_BODIES,
  o0 as MESH_IMPORT_FORMATS,
  mm as MODEL_LIBRARY_MESH_CHECK_VERSION,
  Ns as MODEL_LIBRARY_MESH_MAX_BYTES,
  xr as MODEL_LIBRARY_MESH_MAX_TRIANGLES,
  lg as PRINTABILITY_CHECK_VERSION,
  D0 as RENDER_VIEWS,
  T0 as SLICER_ROLE_INFILL,
  _0 as SLICER_ROLE_INNER_WALL,
  P0 as SLICER_ROLE_OUTER_WALL,
  R0 as SLICER_ROLE_SKIN,
  L0 as SLICER_ROLE_SKIRT,
  ug as TriangleBvh,
  F0 as assemblyCutJogs,
  B0 as bambuPackage,
  z0 as blobSource,
  Vg as bookletPdf,
  kg as checkManufacturing,
  Og as checkMechanism,
  Md as checkMeshTopology,
  fg as checkMinWall,
  gm as checkModelLibrarySTL,
  dg as checkPrintability,
  t0 as compareModelChange,
  Ng as composePlacements,
  U0 as createGeometryKernel,
  n0 as describeLoss,
  r0 as describePieces,
  V0 as encodePNG,
  J0 as entriesLdrawLibrary,
  Wp as export3MF,
  Xp as exportAttributed3MF,
  Hp as exportAttributedSTL,
  w0 as exportDocumentLdraw,
  Ip as exportLdrawPart,
  Vm as exportMJCF,
  l0 as exportMJCFArchive,
  bg as exportMeshIssues,
  Sm as exportOBJ,
  a0 as exportOBJArchive,
  Gm as exportSDF,
  u0 as exportSDFArchive,
  hm as exportSTL,
  Lm as exportURDF,
  c0 as exportURDFArchive,
  K0 as firstMaterial,
  yg as formatExportMeshIssues,
  M0 as formatKicadReport,
  y0 as formatLdrawExport,
  b0 as formatLdrawReport,
  h0 as formatLylReport,
  q0 as getBundledFontData,
  Nm as import3MF,
  Dl as importMeshFile,
  vm as importOBJ,
  Am as importPLY,
  El as importSTL,
  e0 as insertKcadCatalogModel,
  Zp as insertModelLibrarySTL,
  Qp as insertModelLibrarySource,
  ni as inspectBodies,
  vg as inspectSurfaceBlends,
  Dg as invertPlacement,
  Y0 as isFreecadFileName,
  Tg as isIdentityPlacement,
  bm as kcadCatalogFragment,
  x0 as kicadImport,
  Op as ldrawFileName,
  g0 as ldrawImport,
  G0 as ldrawLibraryPath,
  vp as ldrawPartName,
  d0 as lylImport,
  ri as massProperties,
  Ag as materialMeasures,
  Bg as measureDesign,
  mg as measureMeshDeviation,
  i0 as meshFileFragment,
  wm as meshPieces,
  W0 as normalizeFdmSettings,
  X0 as openLdrawMirror,
  H0 as openZipLdrawLibrary,
  Cl as orientShells,
  Ig as overlapsInPose,
  p0 as packLdrawModel,
  Z0 as packedColor,
  $m as parseMTL,
  _g as planFreecadImport,
  Q0 as probeSections,
  Jg as rasterize,
  eg as readBrepTopology,
  tg as readFreecadDocument,
  up as readLylMesh,
  Zm as readLylProject,
  Gp as readSTLForRepair,
  ng as renderBodies,
  pg as repairMesh,
  Pg as rotateVector,
  xs as scriptParts,
  rg as sectionFrame,
  Rg as sketchIslands,
  sg as sketchLetters,
  Lg as sketchLoops,
  og as sliceBodiesForFdm,
  wg as symmetricEigen,
  ig as textProfileOutlines,
  s0 as withFaceColours
};
