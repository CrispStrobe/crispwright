var ql = Object.defineProperty;
var Yl = (e, t, n) => t in e ? ql(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Fe = (e, t, n) => Yl(e, typeof t != "symbol" ? t + "" : t, n);
import { l as Pt, t as m, E as Bt, F as vi, P as Si, H as Ei, G as xs, J as Ai, R as vo, K as Ht, N as Wo, L as hn, O as fc, Q as dc, T as ht, U as Ms, V as Xo, x as Bn, W as Hr, X as Jr, Y as hc, Z as Gl, _ as ke, $ as Wl, a0 as Xl, a1 as Ci, a2 as Vs, a3 as Hl, a4 as Ii, a5 as Oi, a6 as Zr, a7 as ji, a8 as Di, a9 as mc, aa as Ni, ab as Js, ac as Ti, ad as Zl, ae as kn, af as _i, ag as So, ah as Ql, ai as $s, aj as pc, ak as Eo, al as eu, am as Pi, an as tu, ao as Ri, ap as nu, aq as Li, ar as gc, as as ru, at as su, au as ou, av as iu, o as mr, aw as Fi, ax as au, ay as Ao, az as Bi, aA as zi, aB as cu, aC as lu, aD as uu, aE as fu, aF as du, aG as hu, aH as mu, aI as bc, aJ as yc, aK as Ln, aL as pu, aM as gu, aN as bu, aO as yu, aP as er, aQ as wu, aR as pr, aS as Ho, aT as Zo, aU as ks, aV as Qo, aW as xu, aX as Mu, aY as $u, aZ as ku, a_ as vu, a$ as wc, b0 as Su, b1 as Eu, b2 as Au, b3 as Cu, b4 as Iu, b5 as Ou, b6 as ju, b7 as Du, b8 as Nu, b9 as Tu, ba as Qr, bb as xc, bc as Mc, bd as _u, be as Ui, bf as Pu, bg as Ru, bh as Vi, bi as $c, bj as an, bk as Ji, bl as Lu, bm as Co, bn as tr, bo as Fu, bp as Bu, bq as zu, br as kc, bs as vc, bt as Sc, bu as Ec, bv as Ac, bw as ct, bx as Ki, by as Uu, bz as es, bA as Vu, bB as qi, bC as Io, bD as Ju, bE as Ks, bF as Yi, bG as Ku, bH as qu, bI as Cc, bJ as Kr, bK as Ic, bL as Yu, bM as Gi, bN as Wi, bO as Xi, bP as Gu, bQ as Hi, bR as hs, bS as Oc, bT as Oo, bU as jc, bV as Dc, bW as Wu, bX as Er, bY as Zi, bZ as Qi, b_ as ea, b$ as ta, c0 as na, c1 as ra, c2 as Nc, c3 as sa, c4 as Xu, c5 as Hu, c6 as Zu, c7 as Qu, c8 as ef, c9 as qs, ca as tf, cb as oa, cc as nf, cd as ia, ce as aa, cf as ca, cg as rf, ch as la, ci as ua, cj as fa, ck as da, cl as sf, cm as of, cn as af, co as cf, cp as ha, cq as lf, cr as ma, cs as pa, ct as ga, cu as uf, cv as ff, cw as df, cx as hf, cy as mf, cz as vs, cA as pf, cB as gf, cC as bf, cD as yf, cE as wf, cF as xf, cG as Mf, cH as $f, cI as kf, cJ as vf, cK as Sf, cL as Ef, cM as Af, cN as Cf, cO as If, cP as Of, cQ as Tc, cR as _c, cS as jf, cT as Df, cU as Nf, cV as Tf, cW as _f, cX as Pf, cY as Rf, cZ as Lf, c_ as Ff, c$ as Bf, d0 as zf, d1 as Uf, d2 as Pc, d3 as Rc, d4 as Vf, d5 as Jf, d6 as Kf, d7 as qf, d8 as Yf, d9 as Gf, da as Mr, db as br, dc as ms, dd as Lc, de as ei, df as Pr, dg as ba, dh as Wf, di as Xf, dj as Hf, dk as Zf, dl as Qf, dm as Qt, dn as $r, dp as Fc, dq as ed, dr as td, ds as nd, dt as rd, du as Bc, dv as ti, w as sd, k as od, dw as Zt, dx as id, dy as Kt, dz as ad, dA as ya, dB as zc, dC as Uc, dD as _t, dE as cd, dF as An, dG as jo, dH as ld, dI as ud, dJ as Ys, dK as Fr, dL as fd, dM as dd, dN as hd, dO as md, dP as pd, B as wa } from "./geometry.worker-CO2F0IWI.js";
import { dQ as c0, dR as l0, dS as u0, dT as f0, dU as d0, dV as h0, dW as m0, dX as p0, dY as g0, dZ as b0, a as y0, d as w0, S as x0, c as M0, e as $0, d_ as k0, b as v0, d$ as S0, e0 as E0, e1 as A0, e2 as C0, e3 as I0, e4 as O0, e5 as j0, e6 as D0, n as N0, e7 as T0, e8 as _0, e9 as P0, ea as R0, eb as L0, ec as F0, ed as B0, ee as z0, ef as U0, eg as V0, eh as J0 } from "./geometry.worker-CO2F0IWI.js";
import { D as q0, P as Y0, T as G0, b as W0, c as X0 } from "./printability--YxKwSZ0.js";
import { t as gd, b as Do, a as bd, m as Vc, S as yd, c as wd, w as xd, n as Md } from "./mesh-repair-2rga3Abp.js";
import { d as Z0, r as Q0 } from "./mesh-repair-2rga3Abp.js";
import { inspectBodies as ni, massProperties as ri } from "./inspect-DOcQHbMy.js";
import { exportMeshIssues as tg, formatExportMeshIssues as ng, symmetricEigen as rg } from "./inspect-DOcQHbMy.js";
import { MAX_MANUFACTURING_FINDINGS as og, checkManufacturing as ig } from "./manufacturing-DNcR4TeM.js";
import { inspectSurfaceBlends as cg } from "./blends-DNVzEUbW.js";
import { MAX_OVERLAP_BODIES as ug, materialMeasures as fg } from "./materials-CN9CC_pL.js";
import { checkMechanism as hg, overlapsInPose as mg } from "./mechanism-DWbd0kvL.js";
import { b as $d } from "./exact/index-QltdDGHo.js";
import { c as gg, i as bg, a as yg, p as wg, r as xg, s as Mg, d as $g } from "./exact/index-QltdDGHo.js";
import { measureDesign as vg } from "./design-measure-fW1StX2k.js";
import { D as Eg, b as Ag, r as Cg } from "./booklet-C3WjoONg.js";
const kd = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]), At = (e) => !!e && typeof e == "object" && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
function Ke(e) {
  throw new Error(`Invalid session command: ${e}`);
}
const qn = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(e) && !kd.has(e);
function ln(e, t) {
  Object.keys(e).some((n) => !t.includes(n)) && Ke("unsupported property");
}
function xa(e) {
  (!Array.isArray(e) || e.length > 2e3 || !Array.from(e).every(qn) || new Set(e).size !== e.length) && Ke("expected distinct object identifiers");
}
function vd(e) {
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
function Ma(e) {
  (!At(e) || typeof e.present != "boolean") && Ke("expected a before/after value"), ln(e, e.present ? ["present", "value"] : ["present"]), e.present && (Object.hasOwn(e, "value") || Ke("missing value"), vd(e.value));
}
const Jc = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,96}$/.test(e);
function $a(e) {
  (!Array.isArray(e) || e.length > 2e3) && Ke("expected joint relationships");
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    At(n) || Ke("expected joint relationship"), ln(n, ["id", "bodyA", "bodyB"]), (!Jc(n.id) || t.has(n.id) || !qn(n.bodyA) || !qn(n.bodyB) || n.bodyA === n.bodyB) && Ke("invalid joint relationship"), t.add(n.id);
}
const Sd = /^[A-Za-z0-9@][A-Za-z0-9@/._+-]{0,127}$/;
function Kc(e) {
  At(e) || Ke("expected kernel identity"), ln(e, ["id", "package", "version"]), [e.id, e.package, e.version].every((t) => typeof t == "string" && Sd.test(t)) || Ke("invalid kernel identity");
}
function Ed(e) {
  if (At(e) || Ke("expected command context"), ln(e, ["sketchJoints", "bodyOperations", "kernel"]), e.sketchJoints === void 0 && e.bodyOperations === void 0 && e.kernel === void 0 && Ke("expected command read dependencies"), e.kernel !== void 0 && Kc(e.kernel), e.sketchJoints !== void 0) {
    (!Array.isArray(e.sketchJoints) || !e.sketchJoints.length || e.sketchJoints.length > 256) && Ke("expected sketch joint context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.sketchJoints)
      At(n) || Ke("expected sketch joint context"), ln(n, ["sketchId", "joints"]), (!qn(n.sketchId) || t.has(n.sketchId)) && Ke("expected distinct sketch identifiers"), t.add(n.sketchId), $a(n.joints);
  }
  if (e.bodyOperations !== void 0) {
    (!Array.isArray(e.bodyOperations) || !e.bodyOperations.length || e.bodyOperations.length > 2e3) && Ke("expected body operation context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.bodyOperations) {
      At(n) || Ke("expected body operation context"), ln(n, ["bodyId", "kind", "joints", "tracers"]), (!qn(n.bodyId) || t.has(n.bodyId) || n.kind !== "mirror" && n.kind !== "pattern") && Ke("expected distinct body operation identifiers"), t.add(n.bodyId), $a(n.joints), (!Array.isArray(n.tracers) || n.tracers.length > 32) && Ke("expected tracer relationships");
      const s = /* @__PURE__ */ new Set();
      for (const r of n.tracers)
        At(r) || Ke("expected tracer relationship"), ln(r, ["id", "bodyId"]), (!Jc(r.id) || s.has(r.id) || !qn(r.bodyId)) && Ke("invalid tracer relationship"), s.add(r.id);
    }
  }
}
function Ss(e) {
  if ((!At(e) || e.version !== 1) && Ke("unsupported command version"), e.kind === "undo" || e.kind === "redo")
    return ln(e, ["version", "kind"]), { version: 1, kind: e.kind };
  if (e.kind === "select")
    return ln(e, ["version", "kind", "ids"]), xa(e.ids), { version: 1, kind: "select", ids: [...e.ids] };
  e.kind !== "apply" && Ke("unknown command kind"), ln(e, ["version", "kind", "projectId", "label", "changes", "selection", "context"]), (!qn(e.projectId) || typeof e.label != "string") && Ke("missing project identity or label"), xa(e.selection), e.context !== void 0 && Ed(e.context), (!Array.isArray(e.changes) || !e.changes.length) && Ke("expected document changes");
  const t = [];
  for (const r of e.changes) {
    At(r) || Ke("expected a property change"), ln(r, ["path", "before", "after"]);
    const o = r.path;
    (!Array.isArray(o) || !o.length || o.length > 128 || !Array.from(o).every((i) => typeof i == "string")) && Ke("invalid property path"), o[0] === "id" && Ke("commands must preserve the project identity"), Ma(r.before), Ma(r.after), bn(r.before, r.after) && Ke("empty property change"), t.push(o);
  }
  const n = t.map((r) => JSON.stringify(r)).sort();
  new Set(n).size !== n.length && Ke("duplicate property path");
  const s = new Set(n);
  for (const r of t)
    for (let o = 1; o < r.length; o++)
      s.has(JSON.stringify(r.slice(0, o))) && Ke("overlapping property paths");
  return structuredClone(e);
}
function Ad(e) {
  const t = Ss(e);
  return t.kind === "undo" || t.kind === "redo" ? t.kind : t.kind === "select" ? `select ${JSON.stringify(t.ids)}` : `apply ${JSON.stringify(t)}`;
}
function Cd(e) {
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
    return Ss({ version: 1, kind: "select", ids: r });
  const o = Ss(r);
  return o.kind !== "apply" && Ke("apply requires a document command"), o;
}
const qc = (e) => JSON.parse(JSON.stringify(e)), ka = (e) => e === void 0 ? { present: !1 } : { present: !0, value: qc(e) };
function bn(e, t) {
  if (e === t)
    return !0;
  const n = (a) => typeof a == "number" && !Number.isFinite(a) ? null : a && typeof a == "object" && !Array.isArray(a) && !At(a) ? qc(a) : a, s = n(e), r = n(t);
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
function Yc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function s(r) {
    if (n.has(r))
      return n.get(r);
    const o = e.nodes[r], i = !!o && (o.kind === "extrusion" || o.kind === "revolution" ? o.sketchId === t : Pt(o).some(s));
    return n.set(r, i), i;
  }
  return (e.joints ?? []).filter((r) => s(r.bodyA) || s(r.bodyB)).map(({ id: r, bodyA: o, bodyB: i }) => ({ id: r, bodyA: o, bodyB: i })).sort((r, o) => r.id < o.id ? -1 : r.id > o.id ? 1 : 0);
}
function Gc(e, t) {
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
function va(e) {
  if (e?.kind === "mirror")
    return { kind: e.kind, source: e.source, plane: e.plane, offset: e.offset };
  if (e?.kind === "pattern")
    return { kind: e.kind, source: e.source, pattern: e.pattern };
}
function Id(e, t, n, s, r) {
  e.id !== t.id && Ke("commands must preserve the project identity");
  const o = [];
  function i(d, w, x) {
    if (!bn(d, w)) {
      if (At(d) && At(w) && x.length < 128) {
        for (const k of /* @__PURE__ */ new Set([...Object.keys(d), ...Object.keys(w)]))
          i(Object.hasOwn(d, k) ? d[k] : void 0, Object.hasOwn(w, k) ? w[k] : void 0, [...x, k]);
        return;
      }
      o.push({ path: x, before: ka(d), after: ka(w) });
    }
  }
  i(e, t, []);
  const a = Object.entries(e.sketches ?? {}).filter(([d, w]) => !bn(w, t.sketches?.[d])).map(([d]) => ({ sketchId: d, joints: Yc(e, d) })), c = Object.values(e.nodes).flatMap((d) => d.kind !== "mirror" && d.kind !== "pattern" || bn(va(d), va(t.nodes[d.id])) ? [] : [{ bodyId: d.id, kind: d.kind, ...Gc(e, d.id) }]);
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
function Sa(e, t) {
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
function Od(e, t = {}) {
  const n = e.context?.kernel;
  if (!n)
    return;
  const s = (t.kernels ?? []).find((r) => r.id === n.id && r.package === n.package);
  if (!s)
    throw new Error(`Recorded command was built with the ${n.id} kernel (${n.package} ${n.version}), which this host does not provide`);
  if (s.version !== n.version)
    throw new Error(`Recorded command is stale: it was built with ${n.package} ${n.version}, but this host has ${s.version}`);
}
function jd(e, t, n = {}) {
  if (t.projectId !== e.id)
    throw new Error("Recorded command belongs to a different project");
  Od(t, n);
  for (const r of t.context?.sketchJoints ?? [])
    if (!e.sketches || !Object.hasOwn(e.sketches, r.sketchId) || !bn(Yc(e, r.sketchId), r.joints))
      throw new Error(`Recorded command is stale: joint relationships changed for sketch ${r.sketchId}`);
  for (const r of t.context?.bodyOperations ?? [])
    if (e.nodes[r.bodyId]?.kind !== r.kind || !bn(Gc(e, r.bodyId), { joints: r.joints, tracers: r.tracers }))
      throw new Error(`Recorded command is stale: joint or tracer relationships changed for ${r.kind} ${r.bodyId}`);
  for (const r of t.changes) {
    const { parent: o, key: i } = Sa(e, r.path), a = Object.hasOwn(o, i) ? o[i] : void 0;
    if (r.before.present ? a === void 0 || !bn(a, r.before.value) : a !== void 0)
      throw new Error(`Recorded command is stale at ${r.path.join(".")}`);
  }
  const s = structuredClone(e);
  for (const r of t.changes) {
    const { parent: o, key: i } = Sa(s, r.path);
    r.after.present ? Object.defineProperty(o, i, { value: structuredClone(r.after.value), enumerable: !0, writable: !0, configurable: !0 }) : delete o[i];
  }
  return s.id !== e.id && Ke("commands must preserve the project identity"), (!At(s.nodes) || !t.selection.every((r) => Object.hasOwn(s.nodes, r))) && Ke("selection refers to a missing object"), s;
}
function Ea(e, t) {
  const n = Ad(e);
  function s(r) {
    if (!(!r || typeof r != "object" || Object.isFrozen(r))) {
      Object.freeze(r);
      for (const o of Object.values(r))
        s(o);
    }
  }
  return s(e), Object.freeze({ command: e, text: n, summary: t });
}
const Aa = 1e4, Gs = (e, t) => `${Math.round(e * Aa)},${Math.round(t * Aa)}`, Br = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function Ca(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const [s, r] = e[n], [o, i] = e[(n + 1) % e.length];
    t += s * i - o * r;
  }
  return 0.5 * t;
}
function Dd(e, t = 1e-3) {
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
function Nd(e, t) {
  if (e.length < 12 || t.length < 12 || t.length % 3 !== 0)
    throw new Error(m("This mesh has too few triangles to convert to a solid."));
  let n = 1 / 0, s = -1 / 0;
  for (let N = 2; N < e.length; N += 3) {
    const C = e[N];
    C < n && (n = C), C > s && (s = C);
  }
  const r = s - n;
  if (!(r >= 0.05 && r <= 1e5))
    throw new Error(m("This mesh is too flat or out of range to convert to an extrusion solid."));
  const o = Math.max(1e-3, r * 1e-4), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let c = 0, d = 0, w = 0;
  const x = (N, C) => {
    const P = `${C}|${N}`, B = a.get(P) ?? 0;
    if (B > 0)
      B === 1 ? a.delete(P) : a.set(P, B - 1);
    else {
      const A = `${N}|${C}`;
      a.set(A, (a.get(A) ?? 0) + 1);
    }
  };
  for (let N = 0; N < t.length; N += 3) {
    const C = t[N] * 3, P = t[N + 1] * 3, B = t[N + 2] * 3, A = e[C], D = e[C + 1], Z = e[C + 2], ee = e[P], H = e[P + 1], W = e[P + 2], X = e[B], te = e[B + 1], ie = e[B + 2], le = ee - A, ce = H - D, ue = W - Z, l = X - A, g = te - D, f = ie - Z, u = ce * f - ue * g, y = ue * l - le * f, M = le * g - ce * l, T = Math.hypot(u, y, M);
    if (T < 1e-10)
      continue;
    const q = M / T;
    if (q > 0.995 && Math.abs(Z - s) <= o && Math.abs(W - s) <= o && Math.abs(ie - s) <= o) {
      c++;
      const F = Gs(A, D), G = Gs(ee, H), V = Gs(X, te);
      i.has(F) || i.set(F, [A, D]), i.has(G) || i.set(G, [ee, H]), i.has(V) || i.set(V, [X, te]), F !== G && x(F, G), G !== V && x(G, V), V !== F && x(V, F);
    } else if (q < -0.995 && Math.abs(Z - n) <= o && Math.abs(W - n) <= o && Math.abs(ie - n) <= o)
      d++;
    else if (Math.abs(q) < 0.02)
      w++;
    else
      throw new Error(m("This mesh is not a flat Z-extrusion (prismatic shape) and cannot be converted automatically."));
  }
  if (!c || !d || !w)
    throw new Error(m("This mesh is missing top, bottom, or side walls needed for prismatic conversion."));
  const k = /* @__PURE__ */ new Map();
  for (const [N, C] of a) {
    const [P, B] = N.split("|");
    for (let A = 0; A < C; A++) {
      const D = k.get(P);
      D ? D.push(B) : k.set(P, [B]);
    }
  }
  const E = [];
  for (; k.size; ) {
    const N = k.keys().next().value, C = [N];
    let P = N;
    for (let A = 0; A < 4096; A++) {
      const D = k.get(P);
      if (!D || !D.length)
        throw new Error(m("The mesh top boundary is not closed and cannot be converted to an extrusion solid."));
      const Z = D.pop();
      if (D.length || k.delete(P), Z === N)
        break;
      C.push(Z), P = Z;
    }
    if (C.length < 3)
      continue;
    const B = Dd(C.map((A) => i.get(A)));
    B.length >= 3 && E.push(B);
  }
  const h = E.filter((N) => Ca(N) > 1e-6), _ = E.filter((N) => Ca(N) < -1e-6);
  if (h.length !== 1)
    throw new Error(m("Prismatic conversion currently supports meshes with a single outer contour."));
  if (_.length > 15)
    throw new Error(m("Prismatic conversion supports at most 15 interior holes."));
  if (h[0].length > 256 || _.some((N) => N.length > 256))
    throw new Error(m("The extracted 2D contour exceeds 256 corners."));
  return { zMin: Br(n), zMax: Br(s), height: Br(r), outer: h[0], holes: _ };
}
const Ws = /* @__PURE__ */ new WeakMap();
function vn(e) {
  if (Ws.has(e))
    return Ws.get(e);
  let t;
  try {
    const n = Ht(e);
    t = { loft: n.usesLoft, smooth: n.usesSmoothLoft, pairing: n.usesLoftPairing, sweep: n.usesSweep, path: n.usesPath, helix: n.usesHelix, threadAngle: n.usesThreadAngle, profileLetOrTeardrop: n.usesProfileLet || n.usesTeardrop2d, rib: n.usesRib };
  } catch {
    t = void 0;
  }
  return t !== void 0 && Object.isFrozen(e) && Ws.set(e, t), t;
}
function Wc(e) {
  return vn(e)?.loft;
}
function Xc(e) {
  return vn(e)?.smooth;
}
function Hc(e) {
  return vn(e)?.pairing;
}
function Zc(e) {
  return e.version === 1 && Wc(e) === !0;
}
function Td(e, t) {
  let n = !1, s = !1, r = !1, o = !1, i = !1, a = !1, c = !1, d = !1, w = !1;
  for (const [x, k] of Object.entries(t.nodes)) {
    if (k.kind !== "code")
      continue;
    s || (s = Xc(k.program) === !0), r || (r = Hc(k.program) === !0), o || (o = vn(k.program)?.sweep === !0), i || (i = vn(k.program)?.path === !0), a || (a = vn(k.program)?.helix === !0), c || (c = vn(k.program)?.threadAngle === !0), d || (d = vn(k.program)?.profileLetOrTeardrop === !0), w || (w = vn(k.program)?.rib === !0);
    const E = e.nodes[x], h = E?.kind === "code" ? E.program : void 0;
    if (h && (h === k.program || Bt(h, k.program))) {
      n || (n = k.program.version === 2);
      continue;
    }
    let _ = k.program.version;
    h && _ === 1 && !Zc(h) && (_ = 2), _ === 2 && Wc(k.program) === !1 && (_ = 1), _ !== k.program.version && (t.nodes[x] = { ...k, program: { ...k.program, version: _ } }), n || (n = _ === 2);
  }
  n && t.version < 42 && (t.version = 42), s && t.version < 43 && (t.version = 43), r && t.version < 46 && (t.version = 46), o && t.version < vi && (t.version = vi), i && t.version < Si && (t.version = Si), a && t.version < Ei && (t.version = Ei), c && t.version < xs && (t.version = xs), d && t.version < Ai && (t.version = Ai), w && t.version < vo && (t.version = vo);
}
function No(e) {
  if (e) {
    if (e.kind === "boolean")
      return e.inputs[0];
    if (e.kind === "exact-feature" || e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib")
      return e.source;
  }
}
function Es(e, t) {
  const n = [];
  for (let s = t, r = 0; !e.roots.includes(s) && r < 64; r++) {
    const o = Object.values(e.nodes).find((i) => Pt(i).includes(s));
    if (!o)
      break;
    n.push(o.id), s = o.id;
  }
  return n;
}
function _d(e, t, n, s = 0) {
  const r = structuredClone(e), o = r.nodes[t];
  if (!o)
    throw new Error(m`Step not found: ${t}`);
  const i = o.kind === "boolean" ? o.inputs[s] : No(o);
  if (i) {
    const d = n(i);
    return r.nodes[d.id] = d, o.kind === "boolean" ? o.inputs = o.inputs.map((w, x) => x === s ? d.id : w) : (o.kind === "exact-feature" || o.kind === "mirror" || o.kind === "pattern" || o.kind === "split" || o.kind === "rib") && (o.source = d.id), { document: r, insertedId: d.id, downstream: [t, ...Es(r, t)] };
  }
  const a = n(t);
  r.nodes[a.id] = a;
  const c = Object.values(r.nodes).find((d) => d.id !== a.id && Pt(d).includes(t));
  return c ? (c.kind === "boolean" ? c.inputs = c.inputs.map((d) => d === t ? a.id : d) : c.kind === "exact-feature" ? (c.source === t && (c.source = a.id), c.others && (c.others = c.others.map((d) => d === t ? a.id : d))) : (c.kind === "mirror" || c.kind === "pattern" || c.kind === "split" || c.kind === "rib") && c.source === t && (c.source = a.id), { document: r, insertedId: a.id, downstream: [c.id, ...Es(r, c.id)] }) : (r.roots = r.roots.map((d) => d === t ? a.id : d), { document: r, insertedId: a.id, downstream: [] });
}
function Qc(e) {
  return e ? e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib" || e.kind === "exact-feature" && !e.others?.length : !1;
}
function To(e, t) {
  const n = [], s = /* @__PURE__ */ new Set();
  for (let r = t; r !== void 0 && e.nodes[r] && !s.has(r); r = No(e.nodes[r]))
    s.add(r), n.unshift(r);
  for (; ; ) {
    const r = n[n.length - 1], o = Object.values(e.nodes).find((i) => No(i) === r && !s.has(i.id));
    if (!o)
      return n;
    s.add(o.id), n.push(o.id);
  }
}
function si(e, t) {
  const n = To(e, t), s = n.indexOf(t), r = (a) => a > 0 && a < n.length && Qc(e.nodes[n[a]]);
  if (!r(s))
    return;
  let o = s, i = s;
  for (; r(o - 1); )
    o--;
  for (; r(i + 1); )
    i++;
  return { from: s, first: o, last: i };
}
const Pd = /* @__PURE__ */ new Set(["positionX", "positionY", "positionZ", "rotationX", "rotationY", "rotationZ", "scaleX", "scaleY", "scaleZ"]), Rd = ["transform", "color", "finish", "physics", "role", "reference"];
function el(e, t, n) {
  if (!e.nodes[t])
    throw new Error(m`Step not found: ${t}`);
  const s = si(e, t);
  if (!s)
    throw new Error(m("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  if (!Number.isInteger(n) || n === s.from)
    throw new Error(m("The step is there already."));
  if (n < s.first)
    throw new Error(m("Cannot reorder past a base solid or multi-input feature."));
  if (n > s.last)
    throw new Error(s.last === To(e, t).length - 1 ? m("This step is already at the end of its feature chain.") : m("Cannot reorder past a base solid or multi-input feature."));
  const r = To(e, t), o = [...r];
  o.splice(s.from, 1), o.splice(n, 0, t);
  const i = Math.min(s.from, n), a = Math.max(s.from, n), c = r[a], d = o[a], w = { ...e.nodes }, x = (_) => e.nodes[_];
  for (let _ = i; _ <= a; _++) {
    const N = { ...x(o[_]), source: o[_ - 1] }, C = x(r[_]);
    for (const P of Rd)
      C[P] === void 0 ? delete N[P] : N[P] = structuredClone(C[P]);
    N.kind === "exact-feature" && delete N.display, w[o[_]] = N;
  }
  const k = x(c), E = e.nodes[k.source];
  (!e.nodes[k.source] || !k.name.includes(E.name) && k.kind !== "rib") && (w[d] = { ...w[d], name: k.name }, w[c] = { ...w[c], name: e.nodes[d].name });
  const h = { ...e, nodes: w };
  if (c !== d) {
    const _ = (C) => C === c ? d : Array.isArray(C) ? C.map(_) : C && typeof C == "object" ? Object.fromEntries(Object.entries(C).map(([P, B]) => [P, _(B)])) : C, N = new Set(r.slice(0, a + 1));
    for (const [C, P] of Object.entries(w)) {
      if (N.has(C))
        continue;
      const B = P;
      let A;
      for (const D of ["source", "inputs", "others", "sections"])
        B[D] !== void 0 && JSON.stringify(B[D]).includes(c) && (A ?? (A = { ...B }), A[D] = _(B[D]));
      A && (w[C] = A);
    }
    h.roots = e.roots.map((C) => C === c ? d : C);
    for (const C of ["assembly", "joints", "tracers", "drawings", "requirements", "instructions", "simulation", "sketches"])
      e[C] && (h[C] = _(e[C]));
  }
  e.parametric && (h.parametric = { ...e.parametric, bindings: e.parametric.bindings.map((_) => {
    const N = Pd.has(_.property) ? r.indexOf(_.nodeId) : -1;
    return N >= i && N <= a ? { ..._, nodeId: o[N] } : _;
  }) });
  for (const _ of [...o.slice(a + 1), ...Es(h, o[o.length - 1])]) {
    const N = w[_];
    if (N?.kind === "exact-feature" && N.display) {
      const C = { ...N };
      delete C.display, w[_] = C;
    }
  }
  return structuredClone(h);
}
function Ld(e, t, n) {
  const s = si(e, t);
  if (!s)
    throw new Error(m("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  return el(e, t, s.from + (n === "earlier" ? -1 : 1));
}
const Fd = { stl: "sidecar", "3mf": "embedded", obj: "comments", urdf: "comments", mjcf: "comments", sdf: "comments", step: "comments", ldraw: "comments", dxf: "comments" }, _o = (e, t) => e.roots.includes(t) && !e.nodes[t].reference && e.nodes[t].role !== "hole", tl = (e) => typeof e == "string" && !!e.trim() && e.length <= 4096 && !/[\u0000-\u001f]/.test(e);
function nl(e, t, n) {
  const s = hn(e), r = (n?.length ? n : s.roots).filter((x) => _o(s, x)), o = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  if (s.version >= 5) {
    const x = (k) => {
      if (i.has(k))
        return;
      i.add(k);
      const E = s.nodes[k], h = [...E.provenance ?? []];
      o.push({ id: k, provenanceIds: h }), h.forEach((_) => a.add(_)), dc(E).forEach(x);
    };
    r.forEach(x);
  }
  const c = (s.version >= 5 ? s.provenance?.records ?? [] : []).filter((x) => a.has(x.id)), d = c.length > 0, w = Fd[t];
  return { format: t, rootIds: r, attributed: d, records: c, nodes: o, carrier: w, terms: fc(c), notesRequired: d && (w === "sidecar" || w === "embedded") };
}
function Bd(e, t, n = {}) {
  const s = nl(e, t, n.rootIds);
  if (s.terms.nonCommercial.length && !n.nonCommercial)
    throw new Wo(s.terms.nonCommercial, "export");
  if (s.notesRequired && !tl(n.modificationNotes))
    throw new Error(m("Describe changes since insertion accurately (modificationNotes), including when unchanged."));
  return s;
}
function zd(e, t) {
  const [n, s, r] = e.scale, o = Math.abs(n - s) < 1e-9 && Math.abs(s - r) < 1e-9, i = t.rotation.some((x) => Math.abs(x) > 1e-9);
  if (!o && i)
    throw new Error(m("The feature was stretched after it was made, so it cannot be removed. Reset its scale first."));
  const a = Ms(e.rotation), c = Ms(t.rotation), d = [0, 1, 2].flatMap((x) => [0, 1, 2].map((k) => a[3 * x] * c[k] + a[3 * x + 1] * c[3 + k] + a[3 * x + 2] * c[6 + k])), w = e.rotation.every((x) => x === 0) ? [...t.rotation] : i ? Xo(d) : [...e.rotation];
  return { position: Bn(t.position, e), rotation: w, scale: t.scale.map((x, k) => x * e.scale[k]) };
}
function Ud(e, t) {
  const n = e.nodes[t];
  if (n?.kind !== "exact-feature")
    throw new Error(m("Select an exact feature"));
  const s = e.nodes[n.source], r = e.roots.indexOf(t), o = (w) => w === t ? s.id : Array.isArray(w) ? w.map(o) : w && typeof w == "object" ? Object.fromEntries(Object.entries(w).map(([x, k]) => [x, o(k)])) : w, { physics: i, role: a, ...c } = s, d = new Set(e.roots.filter((w) => w !== t).map((w) => e.nodes[w].name));
  e.nodes[s.id] = {
    ...c,
    color: n.color,
    transform: zd(n.transform, s.transform),
    ...n.physics ? { physics: n.physics } : {},
    ...n.role ? { role: n.role } : {},
    ...r >= 0 ? { name: ht(s.name, d) } : {}
  };
  for (const w of Object.values(e.nodes))
    w.id !== t && ("source" in w && w.source === t || Pt(w).includes(t)) && (e.nodes[w.id] = { ...w, ..."source" in w && w.source === t ? { source: s.id } : {}, ..."inputs" in w ? { inputs: w.inputs.map((x) => x === t ? s.id : x) } : {} });
  r >= 0 && (e.roots[r] = s.id), delete e.nodes[t];
  for (const w of n.others ?? [])
    !e.roots.includes(w) && !Object.values(e.nodes).some((x) => Pt(x).includes(w)) && e.roots.splice(r >= 0 ? e.roots.indexOf(s.id) + 1 : e.roots.length, 0, w);
  e.parametric && (e.parametric.bindings = e.parametric.bindings.filter((w) => w.nodeId !== t));
  for (const w of ["assembly", "joints", "tracers", "drawings"])
    e[w] && (e[w] = o(e[w]));
  return s.id;
}
function rl(e, t, n) {
  const s = [];
  for (const o of e) {
    const i = { ...structuredClone(o), id: ke(), bodyA: t.get(o.bodyA), bodyB: t.get(o.bodyB) };
    i.control && [...n, ...s].some((a) => a.control?.port === i.control.port) && (i.control = { port: $c([...n, ...s]) }), s.push(i);
  }
  const r = new Map(e.map((o, i) => [o.id, s[i].id]));
  for (const o of s)
    if (o.gearMesh) {
      const i = r.get(o.gearMesh.joint);
      i ? o.gearMesh = { ...o.gearMesh, joint: i } : delete o.gearMesh;
    }
  return s;
}
const Ar = (e, t) => {
  if (t?.size)
    for (const [n, s] of t) {
      const r = e.sketches?.[n];
      r && typeof r.plane == "object" && "face" in r.plane && !r.plane.at && (e.sketches[n] = { ...r, plane: { face: r.plane.face, frame: structuredClone(s) } });
    }
};
function ze(e, t) {
  if (!(e.version >= t)) {
    if (kn(e), e.version < 6 && Object.hasOwn(e, "modelSource"))
      throw new Error(m("Legacy modelSource data cannot be overwritten"));
    Ln(e), e.version = t;
  }
}
function Pn(e, t) {
  if (Ao(t).some((n) => xu(n.relations)) && ze(e, Mu), t.kind === "space")
    ze(e, Su(t) ? $u : t.meets || Eu(t) ? ku : Au(t) ? vu : wc);
  else if (t.kind === "drawing")
    ze(e, Du(t).length ? Cu : Nu(t) ? Iu : t.made?.length ? Ou : ju);
  else if (t.kind === "region" && t.edgeMatches !== void 0)
    ze(e, 38);
  else if (t.kind === "region" && t.placements !== void 0)
    ze(e, Array.isArray(t.placements) && t.placements.some((n) => n?.referenceEdge !== void 0 || n?.targetEdge !== void 0) ? 37 : 36);
  else if (t.kind === "region" && Tu(t))
    ze(e, 35);
  else if (t.kind === "outline" && t.relations !== void 0) {
    const n = new Set(t.relations.map((s) => s.kind));
    ze(e, n.has("arc-tangent") ? 34 : n.has("tangent") ? 33 : n.has("radius") ? 32 : 31);
  } else t.kind === "path" ? ze(e, t.segmentConstraints !== void 0 ? 28 : t.anchors !== void 0 || t.vertexIds !== void 0 ? 16 : 15) : e.version < 3 && (e.version = 3);
}
function Ia(e, t, n, s, r) {
  return ze(e, 12), e.nodes[t] = {
    id: t,
    kind: "revolution",
    featureVersion: 1,
    sketchId: n,
    angle: s.angle,
    ...s.axisOffset === void 0 ? {} : { axisOffset: s.axisOffset },
    name: ht(m("Revolution"), new Set(e.roots.map((o) => e.nodes[o].name))),
    color: "#eea52b",
    transform: { ...ct(), position: r }
  }, e.roots.push(t), [t];
}
const sl = (e) => e === "rib" ? {
  selection: m("Select one top-level body for the rib"),
  joints: m("Detach this body’s joints before adding a rib"),
  tracers: m("Remove this body’s motion tracers before adding a rib")
} : e === "split" ? {
  selection: m("Select one top-level body to split"),
  joints: m("Detach this body’s joints before splitting it"),
  tracers: m("Remove this body’s motion tracers before splitting it")
} : e === "mirror" ? {
  selection: m("Select one top-level body to mirror"),
  joints: m("Detach this body’s joints before mirroring"),
  tracers: m("Remove this body’s motion tracers before mirroring")
} : e === "exact-feature" ? {
  selection: m("Select a top-level body for the exact feature"),
  joints: m("Detach this body’s joints before adding an exact feature"),
  tracers: m("Remove this body’s motion tracers before adding an exact feature")
} : {
  selection: m("Select one top-level body to pattern"),
  joints: m("Detach this body’s joints before patterning"),
  tracers: m("Remove this body’s motion tracers before patterning")
}, Po = (e, t) => e === "thicken" ? m`Thickened ${t}` : e === "join" ? m`Join of ${t}` : e === "split" ? m`${t}, cut` : e === "sheet-fillet" ? m`Fillet of ${t}` : e === "trim" ? m`${t} trimmed` : e === "extend" ? m`${t} extended` : e === "fillet" ? m`Fillet of ${t}` : e === "chamfer" ? m`Chamfer of ${t}` : e === "shell" ? m`Shell of ${t}` : e === "draft" ? m`Draft of ${t}` : e === "remove-faces" ? m`Defeatured ${t}` : e === "remove-fillets" ? m`Unfilleted ${t}` : e === "offset-faces" ? m`Push-pull on ${t}` : e === "move-faces" ? m`${t}, moved faces` : e === "replace-faces" ? m`${t}, replaced face` : e === "dome-faces" ? m`Dome on ${t}` : e === "split-faces" || e === "mark" ? m`${t}, split face` : e === "sheet" ? m`Sheet of ${t}` : e === "flange" ? m("Flange") : e === "bend" ? m("Bend") : e === "hem" ? m("Hem") : e === "extrude" ? m`Extrusion on ${t}` : e === "cut" ? m`Cut in ${t}` : m("Cut-out"), Ro = (e) => jf(e) ? xf : Df(e.operation) ? Mf : e.operation === "replace-faces" ? $f : Nf(e) ? kf : Tf(e) ? vf : _f(e) ? Sf : Pf(e) ? Ef : jc(e) ? hs : Dc(e) ? Oc : Rf(e) ? Af : Lf(e) ? Cf : Ff(e) ? If : Bf(e) ? Of : zf(e) ? Oo : Uf(e) ? Eo : Pc(e) ? Tc : Rc(e) ? $s : Vf(e.edges) ? _c : 41;
function nr(e, t, n) {
  const { kind: s, source: r } = n, o = e.nodes[r], i = e.roots.indexOf(r), a = sl(s);
  if (i < 0 || !o || o.reference)
    throw new Error(a.selection);
  if (e.joints?.some((w) => w.bodyA === r || w.bodyB === r))
    throw new Error(a.joints);
  if (e.tracers?.some((w) => w.bodyId === r))
    throw new Error(a.tracers);
  ze(e, s === "mirror" ? 13 : s === "pattern" ? n.pattern.mode === "path" ? Nc : 14 : s === "rib" ? vo : Ro(n));
  const c = o.physics, d = s === "mirror" ? m`Mirror of ${o.name}` : s === "pattern" ? m`Pattern of ${o.name}` : s === "rib" ? o.name : Po(n.operation, o.name);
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
function rr(e, t, n) {
  sn(e, t);
  const s = sl(n), r = (o, i = /* @__PURE__ */ new Set()) => o === t ? !0 : i.has(o) ? !1 : (i.add(o), Pt(e.nodes[o]).some((a) => r(a, i)));
  if (e.joints?.some((o) => r(o.bodyA) || r(o.bodyB)))
    throw new Error(s.joints);
  if (e.tracers?.some((o) => r(o.bodyId)))
    throw new Error(s.tracers);
}
const As = (e, t, n) => t === n || Pt(e.nodes[t]).some((s) => As(e, s, n));
function sr(e) {
  return Object.fromEntries(Io.filter((t) => e[t] !== void 0).map((t) => [t, structuredClone(e[t])]));
}
const ps = (e) => ({
  ...e,
  ...e.provenance !== void 0 ? { provenance: structuredClone(e.provenance) } : {},
  transform: { position: [...e.transform.position], rotation: [...e.transform.rotation], scale: [...e.transform.scale] },
  ...e.kind === "box" ? { size: [...e.size] } : {},
  ...e.kind === "boolean" ? { inputs: [...e.inputs] } : {},
  ...e.kind === "split" ? { normal: [...e.normal] } : {}
}), Vd = (e, t) => e.kind === "mesh" && t.kind === "mesh" ? e.positions !== t.positions && (e.positions.length !== t.positions.length || !e.positions.every((n, s) => n === t.positions[s])) || e.indices !== t.indices && (e.indices.length !== t.indices.length || !e.indices.every((n, s) => n === t.indices[s])) ? !1 : Bt({ ...e, positions: null, indices: null }, { ...t, positions: null, indices: null }) : Bt(e, t);
function Xs(e, t) {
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
      throw new Error(m`Edit ${n.name} through its shape parameters, or detach its generator first`);
  }
}
function gs(e, t) {
  const n = (s) => {
    const r = e.nodes[s];
    return r.kind === "loft" || r.kind === "code" ? pr(r).includes(t) : Ho(r) || r.kind === "rib" && r.sketchId === t ? r.sketchId === t : r.kind === "pattern" && pr(r).includes(t) || Pt(r).some(n);
  };
  if (e.joints?.some((s) => n(s.bodyA) || n(s.bodyB)))
    throw new Error(m("Detach joints before editing their sketches"));
}
function or(e, t, n) {
  const s = e.sketches?.[t];
  if (!s)
    throw new Error(m("Sketch does not exist"));
  gs(e, t);
  const r = { ...s, ...structuredClone(n) };
  if (r.profile.id !== s.profile.id || r.profile.kind !== s.profile.kind && r.profile.kind !== "drawing")
    throw new Error(m("Keep sketch profile identity and kind when editing"));
  n.profile && (Pn(e, r.profile), r.profile.kind === s.profile.kind && wu(s.profile, r.profile, ke)), r.artworkProfile !== void 0 && e.version < 40 ? e.version = 40 : r.artworkSourceId !== void 0 && e.version < 39 && (e.version = 39), e.sketches[t] = r;
}
function Hs(e) {
  const t = [];
  for (const [n, s] of Object.entries(e.sketches ?? {})) {
    if (s.profile?.kind !== "region" || s.profile.placements === void 0)
      continue;
    const r = du(s.profile, (o) => mr(o, e));
    r !== s.profile && (e.sketches[n] = { ...s, profile: r }, t.push(n));
  }
  return t;
}
const Oa = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "drawing" && !lu(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []), ja = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "space" && !uu(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []);
function ts(e, t) {
  return Object.values(t.sketches ?? {}).flatMap((n) => Ao(n.profile).flatMap((s) => {
    if (!s.relations?.length)
      return [];
    const r = e.sketches?.[n.id]?.profile, o = r && Ao(r).find((x) => x.id === s.id), i = s === o || Bt(s, o);
    if (i && t.parametric === e.parametric)
      return [];
    const a = Bi(s, (x) => mr(x, t), (x) => mr(x, t, "deg"));
    if (i && Bt(a, Bi(s, (x) => mr(x, e), (x) => mr(x, e, "deg"))))
      return [];
    const c = { points: s.points, constraints: a.filter((x) => !zi(x)) }, d = a.filter(zi), w = gc(c, s.points);
    return w && cu(s.points, s.bulges, d) ? [] : [{ sketch: n, profile: s, request: c, curves: d, chordsSatisfied: w }];
  }));
}
function Da(e, t, n, s, r = !1) {
  const o = new Map(Object.keys(t.nodes).map((k) => [k, ke()]));
  Math.max(e.version, t.version) >= 5 && (kn(e), kn(t)), t.version >= 8 && e.version < 8 && Ln(e);
  const i = !e.roots.length && e.simulation === void 0;
  if (i && t.version >= 8 && t.simulation && (e.simulation = structuredClone(t.simulation)), t.version >= Co && t.simulation?.collisionExclusions?.length) {
    const k = t.simulation.collisionExclusions.map(([h, _]) => [o.get(h), o.get(_)]), E = e.simulation ?? gf();
    e.simulation = { ...E, collisionExclusions: i ? k : [...E.collisionExclusions ?? [], ...k] };
  }
  e.version = Math.max(e.version, t.version);
  const a = new Map((t.version >= 5 ? t.provenance?.records ?? [] : []).map((k) => [k.id, ke()]));
  t.version >= 5 && t.provenance && (e.provenance = { version: 1, records: [...e.provenance?.records ?? [], ...t.provenance.records.map((k) => ({ ...structuredClone(k), id: a.get(k.id) }))] });
  const c = new Map(Object.keys(t.sketches ?? {}).map((k) => [k, ke()])), d = /* @__PURE__ */ new Map();
  for (const k of new Set(Object.values(t.sketches ?? {}).flatMap((E) => typeof E.plane == "object" && "datum" in E.plane ? [E.plane.datum] : []))) {
    const E = t.datumPlanes?.[k];
    if (!E)
      continue;
    if (Bt(e.datumPlanes?.[k], E)) {
      d.set(k, k);
      continue;
    }
    const h = ke();
    d.set(k, h), e.datumPlanes = { ...e.datumPlanes, [h]: { ...structuredClone(E), id: h, name: ht(E.name, new Set(Object.values(e.datumPlanes ?? {}).map((_) => _.name))) } };
  }
  for (const [k, E] of Object.entries(t.sketches ?? {})) {
    e.sketches ?? (e.sketches = {});
    const h = structuredClone(E);
    h.id = c.get(k), h.profile.id = ke(), delete h.artworkSourceId, delete h.artworkProfile, typeof h.plane == "object" && "face" in h.plane ? h.plane = { ...h.plane, face: Qo(h.plane.face, (_) => o.get(_)) } : typeof h.plane == "object" && (h.plane = { datum: d.get(h.plane.datum) ?? h.plane.datum }), h.profile.kind === "drawing" && Sc(h.profile, (_) => o.get(_)), h.profile.kind === "space" && h.profile.on && (h.profile.on.sketch = c.get(h.profile.on.sketch) ?? h.profile.on.sketch), e.sketches[h.id] = h;
  }
  const w = new Set(e.roots.map((k) => e.nodes[k].name));
  for (const [k, E] of Object.entries(t.nodes)) {
    const h = ps(E);
    t.version >= 5 && h.provenance && (h.provenance = h.provenance.map((_) => a.get(_))), h.id = o.get(k), (Ho(h) || h.kind === "rib") && (h.sketchId = c.get(h.sketchId)), h.kind === "loft" && Ec(h, (_) => c.get(_), (_) => o.get(_)), h.kind === "code" && h.sweep && (h.sweep = Ac(h.sweep, (_) => c.get(_))), h.kind === "pattern" && h.pattern.mode === "path" && (h.pattern = { ...h.pattern, path: c.get(h.pattern.path) }), h.kind === "exact-feature" && h.sketchId && (h.sketchId = c.get(h.sketchId)), h.kind === "boolean" && (h.inputs = h.inputs.map((_) => o.get(_))), (h.kind === "mirror" || h.kind === "split" || h.kind === "rib" || h.kind === "pattern" || h.kind === "exact-feature" || h.kind === "instance") && (h.source = o.get(h.source)), h.kind === "exact-feature" && Object.assign(h, ks(h, (_) => o.get(_))), t.roots.includes(k) && n(h), e.nodes[h.id] = h;
  }
  Zo(e, o.values(), (k) => o.get(k)), kc(t, e, o, c.values()), t.parametric || vc(t, e, o);
  const x = t.roots.map((k) => o.get(k));
  e.roots.push(...x);
  for (const k of x)
    e.nodes[k].name = ht(e.nodes[k].name, w), w.add(e.nodes[k].name);
  if (s && bf(e, t, o, s, c, [...d.values()].filter((k) => !t.datumPlanes?.[k])), t.version >= 8 && t.tracers?.length && (e.version < 8 && Ln(e), e.tracers = [...e.tracers ?? [], ...t.tracers.map((k) => ({ ...structuredClone(k), id: ke(), bodyId: o.get(k.bodyId) }))]), t.joints?.length && (e.joints = [...e.joints ?? [], ...rl(t.joints, o, e.joints ?? [])]), t.assembly?.groups?.length) {
    const k = new Map(t.assembly.groups.map((_) => [_.id, ke()])), E = e.assembly ?? { version: 1 }, h = (t.assembly.views ?? []).map((_) => ({ ...structuredClone(_), id: ke(), steps: _.steps.map((N) => ({ ...structuredClone(N), id: ke(), ...N.group !== void 0 ? { group: k.get(N.group) } : {}, ...N.bodies ? { bodies: N.bodies.map((C) => o.get(C)) } : {} })) }));
    e.assembly = { ...E, groups: [...E.groups ?? [], ...t.assembly.groups.map((_) => ({ ...structuredClone(_), id: k.get(_.id), members: _.members.map((N) => o.get(N)), ..._.parent !== void 0 ? { parent: k.get(_.parent) } : {} }))], ...h.length ? { views: [...E.views ?? [], ...h] } : {} };
  }
  if (t.assembly?.mates?.length) {
    const k = e.assembly ?? { version: 1 };
    e.assembly = { ...k, mates: [...k.mates ?? [], ...yf(t.assembly.mates, o, ke)] };
  }
  if (t.instructions && (e.instructions = wf(e.instructions, t.instructions, o, ke)), r && t.assembly?.suppressed?.length) {
    const k = e.assembly ?? { version: 1 };
    e.assembly = { ...k, suppressed: [...k.suppressed ?? [], ...t.assembly.suppressed.map((E) => o.get(E))] };
  }
  return x;
}
function Jd(e, t) {
  const n = Bn(t.position, { ...e, scale: [1, 1, 1] });
  return t.rotation.every((s) => s === 0) ? { position: n, rotation: [...e.rotation], scale: [...t.scale] } : { position: n, rotation: Xo(Kd(Ms(e.rotation), Ms(t.rotation))), scale: [...t.scale] };
}
const Kd = (e, t) => {
  const n = new Array(9).fill(0);
  for (let s = 0; s < 3; s++)
    for (let r = 0; r < 3; r++)
      for (let o = 0; o < 3; o++)
        n[s * 3 + r] += e[s * 3 + o] * t[o * 3 + r];
  return n;
}, on = (e) => e.assembly ?? { version: 1 };
function qd(e, t, n) {
  ze(e, 50);
  const s = on(e), r = t.map(() => ke()), o = t.map((i, a) => {
    if (i.parent !== void 0 && !(i.parent >= 0 && i.parent < a))
      throw new Error("Import groups must list parents first");
    return { id: r[a], name: i.name.trim().slice(0, 160) || m("STEP assembly"), members: i.members.map((c) => n[c]), ...i.parent !== void 0 ? { parent: r[i.parent] } : {}, ...i.source ? { source: structuredClone(i.source) } : {} };
  });
  e.assembly = { ...s, groups: [...s.groups ?? [], ...o] };
}
function Na(e, t) {
  const n = e.nodes[t], s = n.kind === "instance" ? e.nodes[n.source] : n, r = ke();
  if (s.reference || n.role === "hole" || s.role === "hole")
    throw new Error(m("A hole or a reference helper cannot be kept as a tool"));
  if (Object.values(e.nodes).filter((o) => o.kind === "instance").length >= vs)
    throw new Error(m`At most ${vs} linked instances`);
  return ze(e, pf), e.nodes[r] = { id: r, kind: "instance", instanceVersion: 1, source: s.id, name: n.name, color: n.color, transform: { position: [...n.transform.position], rotation: [...n.transform.rotation], scale: [1, 1, 1] } }, r;
}
function ol(e, t, n) {
  if (!e.roots.includes(t)) {
    Zo(e, Object.keys(e.nodes).filter((s) => s !== t && ![...n.values()].includes(s) && As(e, s, t)), (s) => n.get(s));
    for (const [s, r] of Object.entries(e.nodes)) {
      if (r.kind !== "exact-feature" || !As(e, r.source, t))
        continue;
      e.nodes[s] = ks(r, (i) => n.get(i));
      const o = r.sketchId ? e.sketches?.[r.sketchId] : void 0;
      o && typeof o.plane == "object" && "face" in o.plane && (e.sketches[r.sketchId] = { ...o, plane: { ...o.plane, face: Qo(o.plane.face, (i) => n.get(i)) } });
    }
  }
}
function Yd(e, t) {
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
      const w = e.roots.filter((E) => Pt(e.nodes[E]).includes(a)), x = w.length === 1 ? e.nodes[w[0]] : void 0;
      if (!!x && r(x) && (x.kind === "exact-feature" || x.kind === "boolean" && x.inputs[0] === a && (x.operation === "subtract" || !!x.useHoleRoles && x.inputs.slice(1).every((E) => e.nodes[E].role === "hole"))) && !hu(e, x.id, o)) {
        e.nodes[o] = { ...i, source: x.id, transform: mu(i.transform, c.transform) };
        continue;
      }
    }
    const d = bc(e, o, c ? e : t, ke);
    ol(e, o, d), e.assembly?.mates?.length && (e.assembly = { ...e.assembly, mates: yc(e.assembly.mates, o, (w) => d.get(w)) });
  }
}
const il = (e) => /\bfit\s*"/.test(e.source), ir = /* @__PURE__ */ new Map();
function Rr(e) {
  if (!il(e))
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
function Gd(e, t) {
  const n = Jf(e), s = n ? Rr(t) : void 0;
  if (!(!n || !s))
    for (const [r, o] of Object.entries(s)) {
      const i = mc(o);
      if (!i)
        throw new Error(m`There is no fit “${o}”; printer fits lists them.`);
      const a = t.parameters[r];
      if (a !== void 0 && a.replace(/\s+/g, " ").trim() !== Kf(qf(n, i).value))
        throw new Error(m`${r} comes from the printer profile ${n.name} (fit “${i.name}”); change it there.`);
    }
}
function Ns(e = Jr(), t = {}) {
  const n = Object.freeze((t.kernels ?? []).map((l) => (Kc(l), Object.freeze({ id: l.id, package: l.package, version: l.version }))));
  let s;
  function r(l, g, f) {
    const u = l.nodes[g];
    if (u?.kind !== "exact-feature" && u?.kind !== "surface" && u?.kind !== "loft" && u?.kind !== "code")
      throw new Error(m("Select an exact feature"));
    if (!s)
      throw new Error(m("Exact display meshes can only be committed by the exact kernel."));
    const y = u.kind === "surface" ? pu(l, g) : u.kind === "loft" ? gu(l, g) : u.kind === "code" ? bu(u.program) : yu(l, g);
    if (f.sourceKey !== y)
      throw new Error(m("The model changed while the exact kernel was running. Recompute the exact features again."));
    if (u.kind === "code") {
      l.version = Math.max(l.version, er), l.nodes[g] = { ...u, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) } };
      return;
    }
    if (u.kind === "loft") {
      u.display = { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) };
      return;
    }
    const M = f.sheet ? { sheet: !0, ...f.openEdges?.length ? { openEdges: f.openEdges.map((F) => Array.from(F)) } : {} } : {}, T = f.fit ? { fit: { maxDistance: f.fit.maxDistance, rmsDistance: f.fit.rmsDistance } } : {}, q = { ...u, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices), ...M, ...T, ...f.seams?.length ? { seams: f.seams.map((F) => Array.from(F)) } : {} } };
    u.kind === "exact-feature" && u.operation === "join" && (f.sheet ? q.reference = !0 : delete q.reference), l.nodes[g] = q;
  }
  let o = Hr(hn(e)), i = [], a = 0, c = "Opened", d = !1, w = !1;
  const x = [], k = [], E = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), _ = (l) => {
    for (const g of [...h])
      try {
        g(l);
      } catch {
      }
  }, N = (l, g) => {
    h.size && _(Ea(l, g));
  }, C = () => ({ document: o, selection: Object.freeze([...i]), revision: a, canUndo: !!x.length, canRedo: !!k.length, label: c }), P = () => {
    for (const l of [...E])
      l(C());
  }, B = () => ({ document: o, selection: [...i], label: c });
  function A(l, g, f) {
    const u = { ...o, ...o.version >= 8 && o.tracers ? { tracers: structuredClone(o.tracers) } : {}, roots: [...o.roots], ...o.joints ? { joints: structuredClone(o.joints) } : {}, ...o.parametric ? { parametric: structuredClone(o.parametric) } : {}, ...o.sketches ? { sketches: structuredClone(o.sketches) } : {}, ...o.datumPlanes ? { datumPlanes: structuredClone(o.datumPlanes) } : {}, nodes: Object.fromEntries(Object.entries(o.nodes).map(([V, re]) => [V, ps(re)])) }, y = g(u);
    Yd(u, o);
    const M = Hs(u);
    Ii(u), Oi(u), (u.printers || Object.values(u.nodes).some((V) => V.kind === "code" && il(V.program) || V.kind === "hole" && !!V.standard.printerFit)) && (u.version < Zr && ze(u, Zr), ji(u, Rr)), u.printers && u.version < Di && u.printers.profiles.some((V) => Object.keys(V.fits).some((re) => mc(re)?.kind === "play")) && ze(u, Di), u.version < Ni && (u.printers?.profiles.some((V) => Object.keys(V.fits).some(Js)) || Object.values(u.nodes).some((V) => V.kind === "hole" && !!V.standard.printerFit && Js(V.standard.printerFit) || V.kind === "code" && Object.values(Rr(V.program) ?? {}).some(Js))) && ze(u, Ni), u.version < xs && (u.printers?.profiles.some((V) => Object.keys(V.fits).some(Ti)) || Object.values(u.nodes).some((V) => V.kind === "code" && Object.values(Rr(V.program) ?? {}).some(Ti))) && ze(u, xs), Td(o, u), Zl(u), (d || u.version >= 6 && u.modelSource) && (kn(u), u.version = Math.max(6, u.version), u.modelSource = { version: 1, language: "brickwright-design", source: _i(u.modelSource?.source, u) }), u.version < So && Ql(u) && ze(u, So), u.version < $s && pc(u) && ze(u, $s), u.version < Eo && eu(u) && ze(u, Eo), u.version < Pi && tu(u) && ze(u, Pi), u.version < Ri && nu(u) && ze(u, Ri), Vs(u);
    for (const V of M)
      gs(u, V);
    if (f && !Bt(u, f))
      throw new Error("Recorded command no longer matches the current model rules");
    for (const [V, re] of Object.entries(u.nodes)) {
      const K = o.nodes[V];
      K && Vd(re, K) && (u.nodes[V] = K);
    }
    const T = (V) => {
      const { nodes: re, ...K } = V;
      return K;
    };
    if (bn(T(u), T(o)) && Object.keys(u.nodes).length === Object.keys(o.nodes).length && Object.entries(u.nodes).every(([V, re]) => o.nodes[V] === re))
      return;
    const q = Hr(u), F = y ?? i.filter((V) => !!q.nodes[V]), G = h.size ? Ea(Id(o, q, l, F, s), l) : void 0;
    x.push(B()), x.length > 100 && x.shift(), k.length = 0, o = q, i = F, c = l, a++, G && _(G), P();
  }
  function D(l, g, f = []) {
    A(l, (u) => {
      const y = structuredClone(u.printers ?? { profiles: [] });
      if (g(y), y.profiles.length > Li)
        throw new Error(m`At most ${Li} printer profiles`);
      if (y.active !== void 0 && !y.profiles.some((M) => M.id === y.active) && delete y.active, y.profiles.length ? u.printers = y : delete u.printers, f.length) {
        u.version < Zr && ze(u, Zr), ji(u, Rr);
        for (const { id: M, display: T } of f)
          r(u, M, T);
      }
    });
  }
  function Z(l, g = /* @__PURE__ */ new Map(), f = []) {
    A("Edit parameters", (u) => {
      u.version === 1 && (u.version = 2), u.version < Fi && l.bindings.some((y) => au(y.property) !== void 0) && (kn(u), u.version = Fi), u.parametric = structuredClone(l);
      for (const [y, M] of g)
        or(u, y, { profile: M });
      if (f.length) {
        Ii(u);
        for (const { id: y, display: M } of f)
          r(u, y, M);
      }
    });
  }
  function ee(l, g) {
    if (g.throwIfAborted(), w || a !== l)
      throw new Error(m("The model changed while solving outline constraints. Apply again."));
  }
  async function H(l, g, f, u, y) {
    ee(y, u);
    const M = /* @__PURE__ */ new Map();
    for (const { sketch: T, profile: q, request: F, curves: G, chordsSatisfied: V } of ts(l, g))
      try {
        const re = V ? q.points : await f(structuredClone(F), u);
        if (ee(y, u), !gc(F, re))
          throw new Error(m("The solved outline did not meet every constraint."));
        const K = ru(re, q.bulges, G), ae = { ...q, points: structuredClone(re), ...K ? { bulges: K } : {} }, pe = M.get(T.id) ?? T.profile;
        M.set(T.id, pe.kind === "region" ? { ...pe, loops: pe.loops.map((ve) => ve.id === q.id ? ae : ve) } : ae);
      } catch (re) {
        ee(y, u);
        const K = re instanceof Error ? re.message : String(re);
        throw new Error(m`Outline “${T.name}”: ${K}`);
      }
    for (const { sketch: T, profile: q } of ja(g))
      try {
        M.set(T.id, await su(q, g, f, u)), ee(y, u);
      } catch (F) {
        ee(y, u);
        const G = F instanceof Error ? F.message : String(F);
        throw new Error(m`Sketch “${T.name}”: ${G}`);
      }
    for (const { sketch: T, profile: q } of Oa(g))
      try {
        M.set(T.id, await ou(q, g, f, u)), ee(y, u);
      } catch (F) {
        ee(y, u);
        const G = F instanceof Error ? F.message : String(F);
        throw new Error(m`Sketch “${T.name}”: ${G}`);
      }
    for (const T of Object.values(g.sketches ?? {})) {
      const q = M.get(T.id) ?? T.profile;
      if (!(q?.kind !== "region" || q.edgeMatches === void 0))
        try {
          const F = await iu(q, (G) => mr(G, g), async (G, V) => (ee(y, V), f(G, V)), u);
          ee(y, u), F !== q && M.set(T.id, F);
        } catch (F) {
          ee(y, u);
          const G = F instanceof Error ? F.message : String(F);
          throw new Error(m`Outline “${T.name}”: ${G}`);
        }
    }
    return M;
  }
  const W = /* @__PURE__ */ new WeakSet(), X = () => {
    if (o.version < 6 && Object.hasOwn(o, "modelSource"))
      throw new Error(m("Legacy modelSource data cannot be overwritten"));
    kn(o);
  };
  function te(l, g) {
    if (X(), g.expectedRevision !== void 0 && g.expectedRevision !== a)
      throw new Error(m("The design changed while editing source. Reload or merge your draft."));
    let f = fu(l, o, { regenerate: g.regenerate });
    for (const [M, T] of Object.entries(o.nodes)) {
      const q = f.nodes[M];
      if (q && o.version >= 5 && T.provenance?.some((F) => !q.provenance?.includes(F)))
        throw new Error(m("Keep source attribution on retained geometry"));
    }
    for (const M of Object.values(f.nodes))
      if (M.kind === "boolean" && M.inputs.some((T) => f.nodes[T]?.reference))
        throw new Error(m("Reference helpers cannot be combined into printable solids"));
    const u = [], y = (M) => {
      const { name: T, color: q, finish: F, looks: G, transform: V, physics: re, provenance: K, generator: ae, ...pe } = M;
      return pe;
    };
    for (const [M, T] of Object.entries(o.nodes)) {
      const q = f.nodes[M];
      if (!T.generator || !q?.generator)
        continue;
      const F = /* @__PURE__ */ new Set(), G = (V) => {
        if (F.has(V))
          return;
        F.add(V);
        const re = o.nodes[V];
        Pt(re).forEach(G);
      };
      G(M);
      for (const V of F)
        if (V !== M && !Bt(o.nodes[V], f.nodes[V]))
          throw new Error(m("Edit generated construction through its recipe, or detach the generator"));
      if (!Bt(y(T), y(q)))
        throw new Error(m("Edit generated construction through its recipe, or detach the generator"));
      Bt(T.generator, q.generator) || u.push(M);
    }
    for (const [M, T] of Object.entries(f.nodes))
      T.generator && !o.nodes[M]?.generator && u.push(M);
    for (const [M, T] of Object.entries(o.nodes))
      T.generator && f.nodes[M] && !f.nodes[M].generator && f.nodes[M].physics && (f.nodes[M].physics = { ...f.nodes[M].physics, sourcePreset: void 0 });
    if (u.length) {
      if (!g.regenerate)
        throw new Error(m("Generator source edits need the shape reconstruction callback"));
      const M = { ...f };
      delete M.modelSource;
      const T = Ns(M);
      try {
        for (const q of u)
          T.replaceGenerated(q, g.regenerate(f.nodes[q].generator, f.nodes[q].name));
        f = structuredClone(T.state.document);
      } finally {
        T.dispose();
      }
    }
    return delete f.modelSource, f;
  }
  function ie(l, g, f) {
    if (w || a !== f)
      throw new Error(m("The design changed while editing source. Reload or merge your draft."));
    g.modelSource = { version: 1, language: "brickwright-design", source: _i(l, g) };
    const u = Object.freeze({ document: Hr(hn(g)), revision: f });
    return W.add(u), u;
  }
  function le(l, g = {}) {
    const f = a, u = o, y = te(l, g);
    if (Ci(y), ts(u, y).length)
      throw new Error(m("This source edit requires solving its outline constraints."));
    const M = Hs(y);
    Vs(y);
    for (const T of M)
      gs(y, T);
    return ie(l, y, f);
  }
  const ce = (l, g, f, u) => {
    if (f === void 0)
      return l.roots.push(...g), g;
    const y = l.nodes[f];
    if (!y || !l.roots.includes(f))
      throw new Error(m("Choose a top-level body for the hole"));
    if (y.reference || y.role === "hole")
      throw new Error(m("Holes cut solid bodies, not reference helpers or other holes"));
    const M = JSON.stringify(y.transform) === JSON.stringify(ct());
    if (y.kind === "boolean" && y.useHoleRoles && M && y.inputs.length + g.length <= 100)
      return y.inputs = [...y.inputs, ...g], g;
    if (l.joints?.some((F) => F.bodyA === f || F.bodyB === f))
      throw new Error(m("Detach the selected bodies’ joints before combining them"));
    const T = ke(), q = y.physics ?? an();
    return l.nodes[T] = { id: T, kind: "boolean", operation: "union", inputs: [f, ...g], useHoleRoles: !0, name: y.name, color: y.color, transform: ct(), physics: { ...q, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0 } }, y.name = ht(m`${y.name} body`, u), l.roots.splice(l.roots.indexOf(f), 1, T), g;
  }, ue = {
    get state() {
      return C();
    },
    // Labels describe the actions restored by each undo/redo, without copying geometry.
    get history() {
      return { past: x.map((l, g) => x[g + 1]?.label ?? c), future: [...k].reverse().map((l) => l.label) };
    },
    /** The model as it was `steps` Undo steps ago (1: before the last edit), read-only; undefined
     * past the start of the history. For comparisons (`diff undo <n>`); it changes nothing. */
    pastDocument(l) {
      return Number.isSafeInteger(l) && l >= 1 ? x[x.length - l]?.document : void 0;
    },
    get modelSource() {
      return o.version >= 6 && o.modelSource ? o.modelSource.source : Hl(o);
    },
    enableModelSource() {
      X(), d = !0;
    },
    /** True after `enableModelSource`: every commit keeps the model source up to date. */
    get modelSourceLive() {
      return d;
    },
    prepareModelSource: le,
    async prepareModelSourceWithOutlineSolve(l, g, f, u) {
      const y = a, M = o;
      ee(y, u);
      const T = te(l, g);
      Ci(T);
      const q = await H(M, T, f, u, y);
      ee(y, u);
      for (const [G, V] of q)
        T.sketches[G] = { ...T.sketches[G], profile: V };
      const F = Hs(T);
      Vs(T);
      for (const G of /* @__PURE__ */ new Set([...q.keys(), ...F]))
        gs(T, G);
      return ie(l, T, y);
    },
    applyPreparedModelSource(l) {
      if (w || !W.has(l) || l.revision !== a)
        throw new Error(m("The design changed while editing source. Reload or merge your draft."));
      const g = a;
      return A("Edit model source", (f) => (Xs(f, structuredClone(l.document)), i.filter((u) => !!f.nodes[u]))), W.delete(l), a !== g;
    },
    applyModelSource(l, g = {}) {
      return ue.applyPreparedModelSource(le(l, g));
    },
    subscribe(l) {
      return E.add(l), () => {
        E.delete(l);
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
    withKernel(l, g) {
      const f = n.find((y) => y.id === l.id && y.package === l.package && y.version === l.version);
      if (!f)
        throw new Error(`This session does not provide the ${l.id} kernel (${l.package} ${l.version})`);
      if (s && s !== f)
        throw new Error("Only one kernel can record an edit");
      const u = s;
      s = f;
      try {
        return g();
      } finally {
        s = u;
      }
    },
    /** Replay data through the same validation and Undo boundary used by the GUI. */
    executeCommand(l) {
      const g = typeof l == "string" ? Cd(l) : Ss(l), f = a;
      if (g.kind === "undo")
        return ue.undo(), a !== f;
      if (g.kind === "redo")
        return ue.redo(), a !== f;
      if (g.kind === "select") {
        if (!g.ids.every((T) => Object.hasOwn(o.nodes, T)))
          throw new Error("Select existing objects");
        const M = !Bt(i, g.ids);
        return ue.select(g.ids), M;
      }
      const u = jd(o, g, { kernels: n }), y = () => A(g.label, (M) => (Xs(M, structuredClone(u)), [...g.selection]), u);
      return g.context?.kernel ? ue.withKernel(g.context.kernel, y) : y(), a !== f;
    },
    select(l) {
      const g = [...new Set(l)].filter((f) => Object.hasOwn(o.nodes, f));
      Bt(g, i) || (i = g, N({ version: 1, kind: "select", ids: [...i] }, i.length ? `Select ${i.length} object${i.length === 1 ? "" : "s"}` : "Clear selection"), P());
    },
    /** Record reviewed source metadata for existing geometry; no fetching or insertion. */
    attachProvenance(l, g) {
      A("Record model provenance", (f) => {
        if (!l.length || !l.every((M) => Object.hasOwn(f.nodes, M)))
          throw new Error("Select existing objects for model provenance");
        kn(f);
        const u = structuredClone(g), y = f.provenance?.records.find((M) => M.id === u.id);
        if (y && JSON.stringify(y) !== JSON.stringify(u))
          throw new Error("Source record identity already exists with different metadata");
        f.version = Math.max(f.version, 5), f.provenance = { version: 1, records: [...f.provenance?.records ?? [], ...y ? [] : [u]] };
        for (const M of l)
          f.nodes[M].provenance = [.../* @__PURE__ */ new Set([...f.nodes[M].provenance ?? [], u.id])];
      });
    },
    rename(l) {
      A("Rename design", (g) => {
        g.title = l;
      });
    },
    /** One atomic assembly edit, preserving project identity and all prior Undo.
     * A fully mutable candidate keeps extension code away from frozen snapshots. */
    editAssembly(l, g, f = {}) {
      if (f.expectedRevision !== void 0 && f.expectedRevision !== a)
        throw new Error(m("The design changed before this edit could be applied."));
      const u = structuredClone(o);
      if (g(u) !== void 0)
        throw new Error("Assembly edits must finish synchronously");
      if (u.id !== o.id)
        throw new Error("Assembly edits must keep the project identity");
      A(l, (M) => {
        Xs(M, u);
      });
    },
    /** Groups top-level bodies under a name, in one Undo step (document version 50). The bodies
     * leave any group they were in. Returns the new group's id. */
    groupBodies(l, g, f = {}) {
      const u = ke();
      return A("Group bodies", (y) => {
        const M = [...new Set(g)];
        if (!M.length || !M.every((G) => y.roots.includes(G)))
          throw new Error(m("Select top-level bodies to group"));
        const T = l.trim();
        if (!T || T.length > 160 || /[\u0000-\u001f]/.test(T))
          throw new Error(m("Name the group (at most 160 characters)"));
        ze(y, 50);
        const q = on(y);
        if (f.parent !== void 0 && !q.groups?.some((G) => G.id === f.parent))
          throw new Error(m("The parent group does not exist"));
        const F = (q.groups ?? []).map((G) => ({ ...G, members: G.members.filter((V) => !M.includes(V)) }));
        return F.push({ id: u, name: T, members: M, ...f.parent !== void 0 ? { parent: f.parent } : {} }), y.assembly = { ...q, groups: F }, M;
      }), u;
    },
    renameGroup(l, g) {
      A("Rename group", (f) => {
        const u = g.trim();
        if (!u || u.length > 160 || /[\u0000-\u001f]/.test(u))
          throw new Error(m("Name the group (at most 160 characters)"));
        const y = on(f);
        if (!y.groups?.some((M) => M.id === l))
          throw new Error(m("The group does not exist"));
        f.assembly = { ...y, groups: y.groups.map((M) => M.id === l ? { ...M, name: u } : M) };
      });
    },
    /** Linked instances of a top-level body (document version 51), one per placement (rotation and
     * position; an instance of an instance links to its source). One Undo step; returns the ids. */
    addInstances(l, g, f = {}) {
      const u = g.map(() => ke());
      return A("Add linked instances", (y) => {
        const M = y.nodes[l];
        if (!M || !y.roots.includes(l))
          throw new Error(m("Select a top-level body to link"));
        const T = M.kind === "instance" ? y.nodes[M.source] : M;
        if (T.reference || T.role === "hole")
          throw new Error(m("Reference helpers and holes cannot have linked instances"));
        if (!g.length)
          throw new Error(m("Give at least one placement"));
        if (Object.values(y.nodes).filter((F) => F.kind === "instance").length + g.length > vs)
          throw new Error(m`At most ${vs} linked instances`);
        ze(y, Xi);
        const q = new Set(y.roots.map((F) => y.nodes[F].name));
        return g.forEach((F, G) => {
          const V = ht(f.names?.[G]?.trim() || m`${T.name} instance`, q);
          q.add(V), y.nodes[u[G]] = { id: u[G], kind: "instance", instanceVersion: 1, source: T.id, name: V, color: T.color, transform: { position: [...F.position], rotation: [...F.rotation], scale: [1, 1, 1] }, ...T.physics ? { physics: structuredClone(T.physics) } : {} }, y.roots.push(u[G]);
        }), u;
      }), u;
    },
    /** Makes linked instances independent copies of their source (same shape and place), in one Undo step. */
    unlinkInstances(l) {
      A("Unlink instances", (g) => {
        const f = [...new Set(l)];
        if (!f.length || !f.every((u) => g.nodes[u]?.kind === "instance"))
          throw new Error(m("Select linked instances"));
        for (const u of f) {
          const y = bc(g, u, g, ke);
          ol(g, u, y), g.assembly?.mates?.length && (g.assembly = { ...g.assembly, mates: yc(g.assembly.mates, u, (M) => y.get(M)) });
        }
        return f;
      });
    },
    /** Replaces the mates (document version 51) and moves bodies to the placements solved for them,
     * in one Undo step. */
    setMates(l, g, f = []) {
      A(l, (u) => {
        g.length && ze(u, mf(g));
        const y = on(u), M = { ...y };
        g.length ? M.mates = structuredClone([...g]) : delete M.mates, u.assembly = M;
        for (const { id: T, transform: q } of f) {
          if (!u.roots.includes(T))
            throw new Error(m("Object does not exist"));
          const F = { ...u.nodes[T], transform: structuredClone(q) };
          es(u, F), u.nodes[T] = F;
        }
      });
    },
    /** Sets the bodies the mates never move (document version 53). With none, each connected set
     * of mated bodies keeps the first body of its first mate in place, as before. Moves nothing. */
    setGroundedBodies(l) {
      A("Ground bodies", (g) => {
        const f = [...new Set(l)];
        if (f.some((M) => !g.roots.includes(M)))
          throw new Error(m("Object does not exist"));
        const u = on(g), y = { ...u };
        f.length ? (ze(g, hf), y.grounded = f) : delete y.grounded, g.assembly = y;
      });
    },
    /** Dissolves a group: its bodies and subgroups move to its parent (or the top level). */
    ungroup(l) {
      A("Ungroup", (g) => {
        const f = on(g), u = f.groups?.find((T) => T.id === l);
        if (!u)
          throw new Error(m("The group does not exist"));
        let y = f.groups.filter((T) => T.id !== l).map((T) => T.parent === l ? u.parent !== void 0 ? { ...T, parent: u.parent } : (({ parent: q, ...F }) => F)(T) : T);
        u.parent !== void 0 && (y = y.map((T) => T.id === u.parent ? { ...T, members: [...T.members, ...u.members] } : T));
        const M = f.views?.map((T) => ({ ...T, steps: T.steps.flatMap((q) => {
          if (q.group !== l)
            return [q];
          const F = df(f, l);
          return F.length ? [{ id: q.id, bodies: F, direction: q.direction, distance: q.distance }] : [];
        }) }));
        g.assembly = { ...f, groups: y, ...M ? { views: M } : {} };
      });
    },
    /** Adds an exploded view, or replaces the one with the same id. */
    setExplodedView(l) {
      A("Edit exploded view", (g) => {
        ze(g, 50);
        const f = on(g), u = f.views ?? [], y = structuredClone(l);
        g.assembly = { ...f, views: u.some((M) => M.id === l.id) ? u.map((M) => M.id === l.id ? y : M) : [...u, y] };
      });
    },
    removeExplodedView(l) {
      A("Remove exploded view", (g) => {
        const f = on(g);
        if (!f.views?.some((u) => u.id === l))
          throw new Error(m("The exploded view does not exist"));
        g.assembly = { ...f, views: f.views.filter((u) => u.id !== l) };
      });
    },
    /** Leaves top-level bodies out of the model (or puts them back), in one Undo step. */
    setSuppressed(l, g) {
      A(g ? "Suppress bodies" : "Unsuppress bodies", (f) => {
        const u = [...new Set(l)];
        if (!u.length || !u.every((q) => f.roots.includes(q)))
          throw new Error(m("Select top-level bodies"));
        g && ze(f, 50);
        const y = on(f), M = new Set(y.suppressed ?? []);
        for (const q of u)
          g ? M.add(q) : M.delete(q);
        if (g && f.roots.every((q) => M.has(q)))
          throw new Error(m("At least one body must stay in the model"));
        const T = { ...y };
        M.size ? T.suppressed = f.roots.filter((q) => M.has(q)) : delete T.suppressed, f.assembly = T;
      });
    },
    /** Saves the current parameters and suppression as a named configuration (replacing one of
     * that name), and makes it the active one. Returns its id. */
    saveConfiguration(l) {
      let g = ke();
      return A("Save configuration", (f) => {
        ze(f, 50);
        const u = on(f), y = u.configurations?.find((T) => T.name === l.trim());
        y && (g = y.id);
        const M = ff(f, l, g);
        if (!y && (u.configurations?.length ?? 0) >= 64)
          throw new Error(m("At most 64 configurations"));
        f.assembly = { ...u, configurations: y ? u.configurations.map((T) => T.id === g ? M : T) : [...u.configurations ?? [], M], active: g };
      }), g;
    },
    /** Switches to a configuration: its parameter values and suppressed bodies, in one Undo step. */
    useConfiguration(l) {
      const g = o.assembly?.configurations?.find((f) => f.id === l || f.name === l);
      if (!g)
        throw new Error(m`Unknown configuration: ${l}`);
      if (ts(o, { ...o, parametric: o.parametric ? { ...o.parametric, parameters: Object.fromEntries(Object.entries(o.parametric.parameters).map(([f, u]) => [f, g.parameters[f] !== void 0 ? { ...u, expression: g.parameters[f] } : u])) } : void 0 }).length)
        throw new Error(m("This configuration changes parameters that drive constrained outlines; apply it from the Parameters panel."));
      A("Use configuration", (f) => {
        uf(f, g);
      });
    },
    removeConfiguration(l) {
      A("Remove configuration", (g) => {
        const f = on(g), u = f.configurations?.find((M) => M.id === l || M.name === l);
        if (!u)
          throw new Error(m`Unknown configuration: ${l}`);
        const y = { ...f, configurations: f.configurations.filter((M) => M !== u) };
        y.active === u.id && delete y.active, g.assembly = y;
      });
    },
    /** `newSheetId`: the id of a new sheet (a replayed `drawing new`); otherwise a fresh one. */
    saveDrawingSheet(l, g, f) {
      const u = g ?? f ?? ke();
      return A(g ? "Edit drawing sheet" : "Add drawing sheet", (y) => {
        const M = aa(l.source), T = aa(l.source) ? void 0 : ca(y, l.source);
        if (M ? !rf(y) : !T)
          throw new Error(m("Choose an available drawing source."));
        const q = y.drawings ?? [];
        if (g && !q.some((z) => z.id === u))
          throw new Error(m("Drawing sheet does not exist."));
        if (!g && q.some((z) => z.id === u))
          throw new Error(m`A drawing sheet with id ${u} exists.`);
        const F = { ...structuredClone(l), id: u }, G = F.annotations?.filter((z) => [z.from, z.to].some((de) => la(de) || ua(de))) ?? [], V = G.filter((z) => z.sketchId === T?.sketch.id), re = F.dimensionSets?.filter((z) => z.sketchId === T?.sketch.id && [z.origin, ...z.anchors].some(la)) ?? [];
        if (T && (V.length || re.length)) {
          const z = fa(T.sketch.profile, ke);
          for (const de of V)
            de.from = z.get(de.from) ?? de.from, de.to && (de.to = z.get(de.to) ?? de.to);
          for (const de of re)
            de.origin = z.get(de.origin) ?? de.origin, de.anchors = de.anchors.map((U) => z.get(U) ?? U);
        }
        const K = /* @__PURE__ */ new Map(), ae = (Array.isArray(F.distanceDimensions) ? F.distanceDimensions : []).flatMap((z) => [z?.from, z?.to]).flatMap((z) => z && "curve" in z ? [{ bodyId: z.bodyId, source: z.curve }] : []);
        for (const z of [...Array.isArray(F.curveDimensions) ? F.curveDimensions : [], ...ae]) {
          const de = z?.source;
          if (!de || de === "cylinder" || da(de) || !ua(de.anchor))
            continue;
          const U = ca(y, { ...de, featureId: z.bodyId });
          if (!U)
            continue;
          let fe = K.get(de.sketchId);
          fe || (fe = fa(U.sketch.profile, ke), K.set(de.sketchId, fe)), de.anchor = fe.get(de.anchor) ?? de.anchor;
        }
        const pe = F.annotations?.some((z) => z.kind === "aligned"), ve = F.annotations?.some((z) => z.kind === "radius" || z.kind === "arc-length"), Ie = F.explode !== void 0 ? 50 : F.exactEdges !== void 0 || F.autoDimensions !== void 0 ? sf : F.titleBlock !== void 0 ? 29 : M ? F.curveDimensions !== void 0 ? 27 : F.section?.additionalJogs !== void 0 ? 26 : F.edgeDimensions !== void 0 ? 25 : F.section?.jog !== void 0 ? 24 : F.section !== void 0 ? 23 : F.partsList === void 0 ? 21 : 22 : ve ? 20 : pe ? 19 : G.length ? 18 : F.section?.jog !== void 0 ? 17 : F.annotations !== void 0 ? 11 : F.section ? 10 : 9, L = F.dimensionSets !== void 0 ? of : F.zones !== void 0 ? af : F.datums !== void 0 || F.tolerances !== void 0 ? cf : Ie;
        y.version < L && (y.version = L), (F.distanceDimensions !== void 0 || Array.isArray(F.edgeDimensions) && F.edgeDimensions.some((z) => z?.faces !== void 0) || Array.isArray(F.curveDimensions) && F.curveDimensions.some((z) => z?.source && da(z.source))) && y.version < ha && (y.version = ha), lf(F) && y.version < ma && (y.version = ma), F.bendTable !== void 0 && y.version < pa && (y.version = pa), F.holeTable !== void 0 && y.version < ga && (y.version = ga), y.drawings = g ? q.map((z) => z.id === u ? F : z) : [...q, F];
      }), u;
    },
    removeDrawingSheet(l) {
      A("Remove drawing sheet", (g) => {
        if (!g.drawings?.some((f) => f.id === l))
          throw new Error(m("Drawing sheet does not exist."));
        g.drawings = g.drawings.filter((f) => f.id !== l);
      });
    },
    setParametric(l, g) {
      if (ts(o, { ...o, parametric: l }).length || Oa({ ...o, parametric: l }).length || ja({ ...o, parametric: l }).length)
        throw new Error(m("This parameter edit requires solving its outline constraints."));
      Z(l, /* @__PURE__ */ new Map(), g);
    },
    async setParametricWithOutlineSolve(l, g, f) {
      const u = a, y = structuredClone(l), M = await H(o, { ...o, parametric: y }, g, f, u);
      ee(u, f), Z(y, M);
    },
    /** Cubes become Boxes of the same size, whose edges are independent. */
    unlinkCubes(l = i) {
      A("Release cube edges", (g) => {
        const f = l.filter((u) => g.nodes[u] && ia(g.nodes[u]));
        if (!f.length)
          throw new Error(m("Select a Cube"));
        for (const u of f) {
          sn(g, u);
          const y = g.nodes[u];
          delete y.generator, y.physics && (y.physics = { ...y.physics, sourcePreset: void 0 });
        }
      });
    },
    detachGenerator(l) {
      A("Detach shape generator", (g) => {
        if (!g.nodes[l]?.generator)
          throw new Error(m("No generator to detach"));
        if (ia(g.nodes[l]))
          throw new Error(m("Cube edges are linked; use a Box for independent dimensions"));
        delete g.nodes[l].generator, g.nodes[l].physics && (g.nodes[l].physics = { ...g.nodes[l].physics, sourcePreset: void 0 });
      });
    },
    replaceGenerated(l, g, f = {}) {
      const u = hn(g);
      if (u.roots.length !== 1 || u.joints?.length || u.parametric || u.sketches || u.version >= 5 && u.provenance)
        throw new Error(m("Expected one generated body"));
      A(f.label ?? "Edit shape parameters", (y) => {
        y.version >= 5 && kn(u);
        const M = y.nodes[l];
        if (!M)
          throw new Error(m("Object does not exist"));
        if (f.resetScale && y.parametric?.bindings.some((K) => K.nodeId === l && ["scaleX", "scaleY", "scaleZ"].includes(K.property)))
          throw new Error(m("Detach driving scale expressions before rebuilding"));
        if (f.resetScale) {
          const K = /* @__PURE__ */ new Set(), ae = (pe) => {
            if (!K.has(pe)) {
              K.add(pe);
              for (const ve of Object.values(y.nodes))
                if (Pt(ve).includes(pe)) {
                  if (ve.transform.scale.some((Ie) => Math.abs(Ie - 1) > 1e-9))
                    throw new Error(m("Reset parent scaling before rebuilding this body"));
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
          throw new Error(m("Detach driving expressions on the construction operands before regenerating"));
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
          throw new Error(m("Detach joints before regenerating their bodies"));
        const G = new Map(Object.keys(u.nodes).map((K) => [K, K === u.roots[0] ? l : ke()]));
        for (const [K, ae] of Object.entries(u.nodes)) {
          const pe = ps(ae);
          pe.id = G.get(K), pe.kind === "boolean" && (pe.inputs = pe.inputs.map((ve) => G.get(ve))), (pe.kind === "mirror" || pe.kind === "split" || pe.kind === "rib" || pe.kind === "pattern" || pe.kind === "exact-feature") && (pe.source = G.get(pe.source)), pe.kind === "exact-feature" && Object.assign(pe, ks(pe, (ve) => G.get(ve))), y.nodes[pe.id] = pe;
        }
        const V = y.version >= 5 ? [...new Set([...T].flatMap((K) => o.nodes[K]?.provenance ?? []))] : [];
        y.version < 5 && Object.hasOwn(M, "provenance") && (y.nodes[l].provenance = structuredClone(M.provenance));
        const re = y.nodes[l];
        return V.length && (re.provenance = V), re.name = M.name, re.color = M.color, M.finish && (re.finish = M.finish), M.role && (re.role = M.role), re.transform = structuredClone(M.transform), f.resetScale && (re.transform.scale = [1, 1, 1]), M.physics && re.physics && (re.physics = { ...re.physics, densityKgM3: M.physics.densityKgM3, friction: M.physics.friction, restitution: M.physics.restitution, motion: M.physics.motion }), y.version === 1 && (y.version = 2), tr(y), [l];
      });
    },
    /** Convert a Z-prismatic imported triangle mesh into an editable sketch + extrusion solid in one Undo step (PLAN.md P44d). */
    convertMeshToSolid(l) {
      const g = ke();
      return A("Convert mesh to solid", (f) => {
        const u = f.nodes[l];
        if (!u || u.kind !== "mesh" || u.surface || !f.roots.includes(l))
          throw new Error(m("Select one imported triangle mesh body to convert."));
        if (f.joints?.some((G) => G.bodyA === l || G.bodyB === l))
          throw new Error(m("Detach this body’s joints before converting it."));
        const y = Nd(u.positions, u.indices), M = ke(), T = ke();
        ze(f, y.holes.length ? 32 : 12), f.sketches ?? (f.sketches = {}), f.sketches[M] = {
          version: 1,
          id: M,
          name: m`${u.name} profile`,
          plane: "XY",
          profile: y.holes.length ? { kind: "region", id: T, loops: [{ kind: "outline", id: ke(), points: y.outer.map((G) => [G[0], G[1]]) }, ...y.holes.map((G) => ({ kind: "outline", id: ke(), points: G.map((V) => [V[0], V[1]]) }))] } : { kind: "outline", id: T, points: y.outer.map((G) => [G[0], G[1]]) }
        };
        const q = structuredClone(u.transform);
        if (Math.abs(y.zMin) > 1e-9) {
          const [G, V, re] = q.rotation.map((z) => z * Math.PI / 180), K = y.zMin * q.scale[2], ae = -K * Math.sin(G), pe = K * Math.cos(G), ve = pe * Math.sin(V), Ie = pe * Math.cos(V), L = ve * Math.cos(re) - ae * Math.sin(re), R = ve * Math.sin(re) + ae * Math.cos(re);
          q.position = [q.position[0] + L, q.position[1] + R, q.position[2] + Ie];
        }
        f.nodes[g] = {
          id: g,
          kind: "extrusion",
          featureVersion: 1,
          sketchId: M,
          distance: y.height,
          symmetric: !1,
          name: u.name,
          color: u.color,
          transform: q,
          ...u.physics ? { physics: structuredClone(u.physics) } : {}
        };
        const F = f.roots.indexOf(l);
        return f.roots.splice(F, 1, g), delete f.nodes[l], [g];
      }), g;
    },
    addCode(l, g = "Code object", f = {}) {
      const u = ke();
      return A("Add code object", (y) => {
        const M = Ht(l), T = M.usesExactPostOp ? er : M.usesSmoothLoft ? 43 : M.usesLoft && l.version === 2 ? 42 : 4;
        return y.version = Math.max(y.version, T), y.nodes[u] = { id: u, kind: "code", program: structuredClone(l), name: ht(g, new Set(y.roots.map((q) => y.nodes[q].name))), color: "#76b7ce", transform: f.transform ? structuredClone(f.transform) : { ...ct(), position: f.position ?? [0, 0, 0] } }, f.cutter ? (y.nodes[u] = { ...y.nodes[u], color: "#7d8794", role: "hole" }, ce(y, [u], f.cutter.target, new Set(Object.values(y.nodes).map((q) => q.name)))) : (y.roots.push(u), [u]);
      }), u;
    },
    /** `above`: exact features built on the object, computed again for the new program, in the same Undo step. */
    updateCode(l, g, f = []) {
      A("Edit code object", (u) => {
        Gd(u, g);
        const y = u.nodes[l];
        if (y?.kind !== "code")
          throw new Error(m("Select a code object"));
        sn(u, l), Ht(g).usesExactPostOp && (u.version = Math.max(u.version, er));
        const T = { ...y, program: structuredClone(g) };
        "display" in T && !Bt(y.program, g) && delete T.display, y.program.source !== g.source && delete T.sweep, es(u, T), T.physics && !Bt(y.program, g) && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), u.nodes[l] = T;
        for (const { id: q, display: F } of f)
          r(u, q, F);
      });
    },
    /** Rebuild the revision-1 (triangulated) lofts of these code objects, or of every code object,
     * as ruled surfaces (CAD Script revision 2): one Undo step that changes their geometry. */
    upgradeLofts(l) {
      let g = [];
      return A("Upgrade lofts to ruled surfaces", (f) => {
        const u = l ? [...new Set(l)] : Object.keys(f.nodes);
        if (l && u.some((y) => f.nodes[y]?.kind !== "code"))
          throw new Error(m("Select a code object"));
        if (g = u.filter((y) => {
          const M = f.nodes[y];
          return M.kind === "code" && Zc(M.program);
        }), !g.length)
          throw new Error(m("No triangulated lofts to upgrade"));
        for (const y of g) {
          sn(f, y);
          const M = f.nodes[y], T = { ...M, program: { ...structuredClone(M.program), version: 2 } };
          T.physics && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), f.nodes[y] = T;
        }
      }), g;
    },
    /** A pipe or sweep that follows its sketches (document version 98). */
    addSweep(l, g, f = [], u) {
      const y = ke();
      return A("Add sweep", (M) => {
        Ar(M, u), ze(M, wc);
        const T = [];
        for (const q of [l.path, ...f]) {
          const F = T.length ? ke() : y, G = oa({ ...l, path: q }), V = nf(M, G, void 0, F);
          T.push(F), M.nodes[F] = { id: F, kind: "code", program: { version: V.version, language: "brickwright-cad-script", parameters: {}, source: V.source }, sweep: G, name: ht(g ?? (G.profile === void 0 ? m("Pipe") : m("Sweep")), new Set(M.roots.map((re) => M.nodes[re].name))), color: "#76b7ce", transform: ct() }, M.roots.push(F);
        }
        return T;
      }), y;
    },
    editSweep(l, g, f, u) {
      A("Edit sweep", (y) => {
        Ar(y, u);
        const M = y.nodes[l];
        if (M?.kind !== "code" || !M.sweep)
          throw new Error(m("Select a pipe or sweep that follows a line"));
        sn(y, l), y.nodes[l] = { ...M, sweep: oa(g), ...f ? { name: f } : {} };
      });
    },
    addDatumPlane(l) {
      const g = ke();
      return A("Add datum plane", (f) => {
        f.version = Math.max(f.version, er), f.datumPlanes ?? (f.datumPlanes = {});
        const u = new Set(Object.values(f.datumPlanes).map((M) => M.name)), y = {
          version: 1,
          id: g,
          name: ht(l.name?.trim() || `${l.base} datum`, u),
          base: l.base,
          offset: l.offset ?? 0,
          ...l.angleX !== void 0 && l.angleX !== 0 ? { angleX: l.angleX } : {},
          ...l.angleY !== void 0 && l.angleY !== 0 ? { angleY: l.angleY } : {},
          ...l.angleZ !== void 0 && l.angleZ !== 0 ? { angleZ: l.angleZ } : {}
        };
        f.datumPlanes[g] = y;
      }), g;
    },
    updateDatumPlane(l, g) {
      A("Edit datum plane", (f) => {
        const u = f.datumPlanes?.[l];
        if (!u)
          throw new Error(m`Datum plane not found: ${l}`);
        f.datumPlanes[l] = { ...u, ...g };
      });
    },
    deleteDatumPlane(l) {
      A("Delete datum plane", (g) => {
        if (!g.datumPlanes?.[l])
          throw new Error(m`Datum plane not found: ${l}`);
        const f = Object.values(g.sketches ?? {}).find((u) => qs(u.plane) && u.plane.datum === l);
        if (f)
          throw new Error(m`Datum plane is used by sketch ${f.name}.`);
        delete g.datumPlanes[l], Object.keys(g.datumPlanes).length || delete g.datumPlanes;
      });
    },
    /** `above`: the exact features that follow from it, computed already, in the same Undo step. */
    setFeatureSuppressed(l, g, f = []) {
      A(g ? "Suppress feature step" : "Unsuppress feature step", (u) => {
        const y = u.nodes[l];
        if (!Qc(y))
          throw new Error(m("Only single-input feature steps (mirror, pattern, split, exact feature) can be suppressed."));
        if (g)
          u.version = Math.max(u.version, tf), u.nodes[l] = { ...y, suppressed: !0 };
        else {
          const M = { ...y };
          delete M.suppressed, u.nodes[l] = M;
        }
        for (const M of Es(u, l)) {
          const T = u.nodes[M];
          if (T?.kind === "exact-feature" && "display" in T) {
            const q = { ...T };
            delete q.display, u.nodes[M] = q;
          }
        }
        for (const M of f)
          r(u, M.id, M.display);
      });
    },
    reorderFeatureStep(l, g) {
      A(g === "earlier" ? "Move feature step earlier" : "Move feature step later", (f) => {
        Object.assign(f, Ld(f, l, g));
      });
    },
    /** Move a step to place `to` of its body's steps (0 is the base) in one Undo step; `above` as with setFeatureSuppressed. */
    moveFeatureStep(l, g, f = []) {
      A(g < (si(o, l)?.from ?? 0) ? "Move feature step earlier" : "Move feature step later", (u) => {
        Object.assign(u, el(u, l, g));
        for (const y of f)
          r(u, y.id, y.display);
      });
    },
    /** The parts of a line laid onto a body, new or anew, and those that are gone, in one Undo step. */
    saveCurves(l, g = []) {
      const f = l.map((u) => u.id ?? ke());
      return A(l.some((u) => u.id) || g.length ? "Edit sketch" : "Add sketch", (u) => {
        u.sketches ?? (u.sketches = {}), l.forEach(({ id: y, profile: M, name: T, plane: q }, F) => {
          y ? or(u, y, { profile: M, name: T, plane: q }) : (Pn(u, M), u.sketches[f[F]] = { version: 1, id: f[F], name: T, plane: q, profile: structuredClone(M) });
        });
        for (const y of g) {
          const M = Object.values(u.nodes).find((T) => pr(T).includes(y));
          if (M)
            throw new Error(m`${M.name} follows “${u.sketches[y].name}”, a part of the line that is no longer on the body. Delete it first.`);
          delete u.sketches[y];
        }
      }), f;
    },
    addSketch(l, g = {}) {
      const f = ke();
      return A("Add sketch", (u) => {
        Pn(u, l), u.sketches ?? (u.sketches = {}), qs(g.plane) && (u.version = Math.max(u.version, er));
        const y = g.artworkSourceId === void 0 ? {} : { artworkSourceId: g.artworkSourceId };
        g.artworkProfile !== void 0 && u.version < 40 ? u.version = 40 : g.artworkSourceId !== void 0 && u.version < 39 && (u.version = 39), u.sketches[f] = {
          version: 1,
          id: f,
          name: g.name ?? "Sketch",
          plane: g.plane ?? "XY",
          profile: structuredClone(l),
          ...y,
          ...g.artworkProfile === void 0 ? {} : { artworkProfile: structuredClone(g.artworkProfile) }
        };
      }), f;
    },
    extrudeSketch(l, g = {}) {
      const f = ke();
      return A("Extrude sketch", (u) => (u.version = Math.max(u.version, 3), u.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: l, distance: g.distance ?? 10, symmetric: g.symmetric ?? !1, name: ht(m("Extrusion"), new Set(u.roots.map((y) => u.nodes[y].name))), color: "#eea52b", transform: ct() }, u.roots.push(f), [f])), f;
    },
    addSketchExtrusion(l, g = {}) {
      const f = ke(), u = ke();
      return A("Add sketch extrusion", (y) => (Pn(y, l), qs(g.plane) && (y.version = Math.max(y.version, er)), y.sketches ?? (y.sketches = {}), y.sketches[f] = { version: 1, id: f, name: g.name ?? "Sketch", plane: g.plane ?? "XY", profile: structuredClone(l) }, y.nodes[u] = { id: u, kind: "extrusion", featureVersion: 1, sketchId: f, distance: g.distance ?? 10, symmetric: g.symmetric ?? !1, name: ht(m("Extrusion"), new Set(y.roots.map((M) => y.nodes[M].name))), color: "#eea52b", transform: { ...ct(), position: g.position ?? [0, 0, 0] } }, y.roots.push(u), [u])), u;
    },
    revolveSketch(l, g) {
      const f = ke();
      return A("Revolve sketch", (u) => Ia(u, f, l, g, g.position ?? [0, 0, 0])), f;
    },
    addSketchRevolution(l, g) {
      const f = ke(), u = ke();
      return A("Revolve sketch", (y) => (Pn(y, l), y.sketches ?? (y.sketches = {}), y.sketches[u] = { version: 1, id: u, name: g.name, plane: g.plane, profile: structuredClone(l) }, Ia(y, f, u, g, g.position ?? [0, 0, 0]))), f;
    },
    editRevolution(l, g) {
      A("Edit sketch revolution", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "revolution")
          throw new Error(m("Object is not a revolution"));
        sn(f, l), g.sketch && or(f, u.sketchId, g.sketch), u.angle = g.angle, g.axisOffset === void 0 ? delete u.axisOffset : u.axisOffset = g.axisOffset;
      });
    },
    closeSketchPath(l, g, f) {
      A("Close sketch path", (u) => {
        const y = u.sketches?.[l];
        if (y?.profile.kind !== "path" || y.profile.id !== g.id)
          throw new Error(m("Select an open sketch path"));
        Qu({ ...y, ...f, profile: g }, u);
        const M = ef(g, u);
        u.sketches[l] = { ...y, name: f.name, plane: f.plane, profile: M };
      });
    },
    removeSketchPath(l) {
      A("Delete sketch path", (g) => {
        if (!g.sketches?.[l] || !Zu(g.sketches[l].profile))
          throw new Error(m("Select an open sketch path"));
        const f = Object.values(g.nodes).find((M) => (M.kind === "code" || M.kind === "pattern") && pr(M).includes(l));
        if (f)
          throw new Error(m`${f.name} follows this line. Delete it first.`);
        const u = Object.values(g.nodes).find((M) => M.kind === "rib" && M.sketchId === l);
        if (u)
          throw new Error(m`${u.name} follows this line. Delete the rib first.`);
        const y = Object.values(g.nodes).find((M) => M.kind === "loft" && pr(M).includes(l));
        if (y)
          throw new Error(m`${y.name} follows this line. Delete the loft first.`);
        delete g.sketches[l];
      });
    },
    updateSketch(l, g) {
      A("Edit sketch", (f) => {
        or(f, l, g);
      });
    },
    editExtrusion(l, g) {
      A("Edit sketch extrusion", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "extrusion")
          throw new Error(m("Object is not an extrusion"));
        sn(f, l), g.sketch && or(f, u.sketchId, g.sketch), u.distance = g.distance, u.symmetric = g.symmetric;
      });
    },
    mirrorBody(l, g) {
      const f = ke();
      return A("Mirror body", (u) => nr(u, f, { kind: "mirror", source: l, plane: g.plane, offset: g.offset })), f;
    },
    editMirror(l, g) {
      A("Edit mirror", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "mirror")
          throw new Error(m("Select a mirrored body"));
        rr(f, l, u.kind), u.plane = g.plane, u.offset = g.offset;
      });
    },
    /** Split a top-level body at the plane `dot(point, n) = offset` (n the normalised `normal`,
     * world millimetres) into split nodes on the same source (document version 49), in one Undo
     * step: `both` (the default) replaces the body with its two sides, `positive` or `negative`
     * keeps one. Returns the new body ids, positive side first. */
    splitBody(l, g) {
      const f = !g.keep || g.keep === "both" ? ["positive", "negative"] : [g.keep], u = f.map(() => ke());
      return A("Split body", (y) => {
        const M = y.nodes[l], T = y.roots.indexOf(l);
        if (T < 0 || !M || M.reference)
          throw new Error(m("Select one top-level body to split"));
        if (M.role === "hole")
          throw new Error(m("Hole cutters cannot be split; split the body they cut"));
        if (y.joints?.some((G) => G.bodyA === l || G.bodyB === l))
          throw new Error(m("Detach this body’s joints before splitting it"));
        if (y.tracers?.some((G) => G.bodyId === l))
          throw new Error(m("Remove this body’s motion tracers before splitting it"));
        if (!(Math.hypot(...g.normal) > 1e-9) || !g.normal.every(Number.isFinite))
          throw new Error(m("The split plane needs a non-zero normal"));
        ze(y, Xu);
        const q = new Set(y.roots.map((G) => y.nodes[G].name)), F = M.physics;
        return f.forEach((G, V) => {
          const re = ht(Hu(M.name, G), q);
          q.add(re), y.nodes[u[V]] = {
            id: u[V],
            kind: "split",
            splitVersion: 1,
            source: l,
            normal: [...g.normal],
            offset: g.offset,
            side: G,
            name: re,
            color: M.color,
            transform: ct(),
            ...F ? { physics: { version: 1, motion: F.motion, densityKgM3: F.densityKgM3, friction: F.friction, restitution: F.restitution, intent: "rigid", ...F.material ? { material: F.material } : {} } } : {}
          };
        }), y.roots.splice(T, 1, ...u), u;
      }), u;
    },
    /** Split a top-level body by another one (document version 101 when the tool stays): what lies `outside` the tool, what
     * lies `inside` it, or both, in one Undo step. Every part follows later edits of the body and of the tool's shape. */
    splitByBody(l, g, f = {}) {
      const u = !f.keep || f.keep === "both" ? ["outside", "inside"] : [f.keep], y = u.map(() => ke());
      return A("Split body", (M) => {
        const T = M.nodes[l], q = M.roots.indexOf(l);
        if (l === g || q < 0 || !M.roots.includes(g) || T.reference || M.nodes[g].reference)
          throw new Error(m("Select the body to split, then the body that cuts it"));
        if (T.role === "hole" || M.nodes[g].role === "hole")
          throw new Error(m("Hole cutters cannot be split; split the body they cut"));
        if (T.kind === "instance")
          throw new Error(m("Unlink this instance before splitting it"));
        const F = f.keepTool ? [l] : [l, g];
        if (M.joints?.some((re) => F.includes(re.bodyA) || F.includes(re.bodyB)))
          throw new Error(m("Detach this body’s joints before splitting it"));
        if (M.tracers?.some((re) => F.includes(re.bodyId)))
          throw new Error(m("Remove this body’s motion tracers before splitting it"));
        const G = new Set(M.roots.map((re) => M.nodes[re].name)), V = T.physics;
        return u.forEach((re, K) => {
          const ae = ht(re === "outside" ? m`${T.name} (outside)` : m`${T.name} (inside)`, G);
          G.add(ae);
          const pe = f.keepTool || M.nodes[g].kind === "instance";
          M.nodes[y[K]] = {
            id: y[K],
            kind: "boolean",
            operation: re === "outside" ? "subtract" : "intersect",
            inputs: [l, pe ? Na(M, g) : g],
            name: ae,
            color: T.color,
            transform: ct(),
            ...V ? { physics: { version: 1, motion: V.motion, densityKgM3: V.densityKgM3, friction: V.friction, restitution: V.restitution, intent: "rigid", ...V.material ? { material: V.material } : {} } } : {}
          };
        }), M.roots.splice(q, 1, ...y), f.keepTool || (M.roots = M.roots.filter((re) => re !== g), tr(M)), y;
      }), y;
    },
    /** Move a split's plane. The other side of the same split (a split node on the same source
     * with the same plane) moves with it, so the two halves stay complementary. */
    editSplit(l, g) {
      A("Edit split", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "split")
          throw new Error(m("Select a split body"));
        if (!(Math.hypot(...g.normal) > 1e-9) || !g.normal.every(Number.isFinite))
          throw new Error(m("The split plane needs a non-zero normal"));
        const y = (T) => T.kind === "split" && T.source === u.source && T.offset === u.offset && T.normal.every((q, F) => q === u.normal[F]), M = Object.values(f.nodes).filter(y);
        for (const T of M) {
          rr(f, T.id, "split");
          const q = f.nodes[T.id];
          q.normal = [...g.normal], q.offset = g.offset;
        }
      });
    },
    /** A wall along an open sketch line, joined to the body it runs through (rib-feature.ts, document version 91). The body keeps its name. */
    addRib(l, g, f) {
      const u = ke();
      return A("Add rib", (y) => {
        if (y.nodes[l]?.role === "hole")
          throw new Error(m("Select one top-level body for the rib"));
        const M = nr(y, u, { kind: "rib", ribVersion: 1, source: l, ...sa(g) });
        return y.nodes[u].name = f ?? y.nodes[l].name, M;
      }), u;
    },
    editRib(l, g) {
      A("Edit rib", (f) => {
        const u = f.nodes[l];
        if (u?.kind !== "rib")
          throw new Error(m("Select a body with a rib"));
        rr(f, l, u.kind), delete u.draft, Object.assign(u, sa(g));
      });
    },
    patternBody(l, g, f) {
      const u = ke();
      return A("Pattern body", (y) => (Ar(y, f), nr(y, u, { kind: "pattern", source: l, pattern: structuredClone(g) }))), u;
    },
    editPattern(l, g, f) {
      A("Edit pattern", (u) => {
        Ar(u, f);
        const y = u.nodes[l];
        if (y?.kind !== "pattern")
          throw new Error(m("Select a patterned body"));
        rr(u, l, y.kind), g.mode === "path" && ze(u, Nc), y.pattern = structuredClone(g);
      });
    },
    /** Exact fillet, chamfer, shell or draft of top-level bodies, in one Undo step (document version 41).
     * A `display` mesh is accepted only inside `withKernel` and only for the current model. */
    addExactFeatures(l) {
      if (!l.length)
        throw new Error(m("Select a top-level body for the exact feature"));
      const g = l.map((y) => y.id ?? ke()), u = new Set(l.map((y) => y.settings.operation)).size === 1 ? l[0].settings.operation : void 0;
      return A(u === "fillet" ? "Fillet body" : u === "chamfer" ? "Chamfer body" : u === "shell" ? "Shell body" : u === "draft" ? "Draft body" : u === "sheet" ? "Make sheet metal" : u === "flange" ? "Add flange" : u === "bend" ? "Bend sheet" : u === "cutout" ? "Cut sheet" : u === "extrude" ? "Extrude on face" : u === "cut" ? "Cut into face" : "Add exact features", (y) => (l.forEach((M, T) => {
        if (Object.hasOwn(y.nodes, g[T]))
          throw new Error(m("Object identity already exists"));
        nr(y, g[T], { kind: "exact-feature", featureVersion: 1, source: M.source, ...sr(M.settings) }), M.display && r(y, g[T], M.display);
      }), g)), g;
    },
    /** Insert a new exact feature before `targetId` in one Undo step (P19, no new document version). */
    insertExactFeatureBefore(l, g, f = []) {
      const u = g.id ?? ke();
      let y = [];
      return A("Insert exact feature before step", (M) => {
        if (Object.hasOwn(M.nodes, u))
          throw new Error(m("Object identity already exists"));
        const T = M.nodes[l];
        if (!T)
          throw new Error(m`Step not found: ${l}`);
        ze(M, Ro(g.settings));
        const q = _d(M, l, (G) => {
          const V = M.nodes[G], re = new Set(Object.values(M.nodes).map((K) => K.name));
          return {
            kind: "exact-feature",
            featureVersion: 1,
            id: u,
            source: G,
            ...sr(g.settings),
            name: ht(Po(g.settings.operation, V?.name ?? T.name), re),
            color: V?.color ?? T.color,
            transform: ct()
          };
        });
        M.nodes = q.document.nodes, M.roots = q.document.roots, y = q.downstream, g.display && r(M, u, g.display);
        for (const G of f)
          r(M, G.id, G.display);
        const F = new Set(f.map((G) => G.id));
        for (const G of y) {
          const V = M.nodes[G];
          V?.kind === "exact-feature" && !F.has(G) && delete V.display;
        }
      }), { id: u, downstream: y };
    },
    /** A plate of sheet metal in one Undo step (document version 61): a closed sketch extruded by the thickness,
     * as a sheet with its bend radius and K-factor. `sketch` is one of the model, or a new outline. */
    addSheetPlate(l) {
      const g = l.id ?? ke(), f = l.plateId ?? ke(), u = typeof l.sketch == "string" ? l.sketch : l.sketchId ?? ke();
      return A("Make sheet metal", (y) => {
        if ([g, f].some((M) => Object.hasOwn(y.nodes, M)))
          throw new Error(m("Object identity already exists"));
        return typeof l.sketch != "string" && (Pn(y, l.sketch), y.sketches ?? (y.sketches = {}), y.sketches[u] = { version: 1, id: u, name: m("Plate"), plane: "XY", profile: structuredClone(l.sketch) }), y.version = Math.max(y.version, 3), y.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: u, distance: l.thickness, symmetric: !1, name: ht(m("Plate"), new Set(y.roots.map((M) => y.nodes[M].name))), color: "#9aa7b4", transform: { ...ct(), ...l.position ? { position: [...l.position] } : {} }, ...l.physics ? { physics: structuredClone(l.physics) } : {} }, y.roots.push(f), nr(y, g, { kind: "exact-feature", featureVersion: 1, source: f, ...sr(l.settings) }), y.nodes[g].name = ht(m("Sheet"), new Set(y.roots.filter((M) => M !== g).map((M) => y.nodes[M].name))), l.display && r(y, g, l.display), [g];
      }), g;
    },
    /** A sketch on a face of a top-level body, extruded from it or cut into it, in one Undo step (document version 62).
     * `sketch` is a sketch of the model that lies on a face of `source`, or a new one. */
    addFaceSketchFeature(l) {
      const g = l.id ?? ke(), f = typeof l.sketch == "string" ? l.sketch : l.sketchId ?? ke();
      if (!Xl(l.settings.operation))
        throw new Error(m("Extrude or cut a sketch on a face."));
      return A(l.settings.operation === "cut" ? "Cut into face" : l.settings.operation === "mark" ? "Split face" : "Extrude on face", (u) => {
        if (Object.hasOwn(u.nodes, g))
          throw new Error(m("Object identity already exists"));
        if (typeof l.sketch != "string") {
          if (u.sketches?.[f])
            throw new Error(m("Object identity already exists"));
          Pn(u, l.sketch.profile), u.sketches ?? (u.sketches = {}), u.sketches[f] = { version: 1, id: f, name: l.sketch.name ?? m("Sketch on face"), plane: Hi(l.sketch.plane), profile: structuredClone(l.sketch.profile) };
        }
        return nr(u, g, { kind: "exact-feature", featureVersion: 1, source: l.source, ...sr({ ...l.settings, sketchId: f }) }), l.display && r(u, g, l.display), [g];
      }), g;
    },
    /** A sheet (document version 63) made from points or curves, as a reference body in one Undo step. */
    addSurface(l) {
      const g = l.id ?? ke();
      return A("Add surface", (f) => {
        if (Object.hasOwn(f.nodes, g))
          throw new Error(m("Object identity already exists"));
        ze(f, l.definition.from === "network" ? hs : l.definition.from === "coons" ? ea : Oo);
        const u = Qi(l.definition, f);
        delete u.distanceValue;
        const y = ht(l.name?.trim() || m("Surface"), new Set(f.roots.map((M) => f.nodes[M].name)));
        return f.nodes[g] = { id: g, kind: "surface", surfaceVersion: 1, ...u, name: y, color: l.color ?? "#5fa8d3", reference: !0, transform: ct() }, f.roots.push(g), l.display && r(f, g, l.display), [g];
      }), g;
    },
    /** A body through closed sketches where they lie (loft-feature.ts, document version 94). */
    addLoft(l, g = {}) {
      const f = g.id ?? ke();
      return A("Loft sketches", (u) => {
        if (Object.hasOwn(u.nodes, f))
          throw new Error(m("Object identity already exists"));
        const y = ta(na(u, l));
        return ze(u, ra(y)), u.nodes[f] = { id: f, kind: "loft", loftVersion: 1, ...y, name: ht(g.name?.trim() || m("Loft"), new Set(u.roots.map((M) => u.nodes[M].name))), color: "#eea52b", transform: ct() }, u.roots.push(f), g.display && r(u, f, g.display), [f];
      }), f;
    },
    /** Change a loft. `above`: what is made of it, computed again, in the same Undo step. */
    editLoft(l, g, f = {}) {
      A("Edit loft", (u) => {
        const y = u.nodes[l];
        if (y?.kind !== "loft")
          throw new Error(m("Select a loft"));
        sn(u, l);
        for (const T of [...qi, "display"])
          delete y[T];
        const M = ta(na(u, g));
        ze(u, ra(M)), Object.assign(y, M), f.name?.trim() && (y.name = f.name.trim()), f.display && r(u, l, f.display);
        for (const T of f.above ?? [])
          r(u, T.id, T.display);
      });
    },
    /** Change what a surface is made from. `above`: what is made of it, computed again, in the same Undo step. */
    editSurface(l, g, f, u = []) {
      A("Edit surface", (y) => {
        const M = y.nodes[l];
        if (M?.kind !== "surface")
          throw new Error(m("Select a surface"));
        sn(y, l);
        const T = Qi(g, y);
        delete T.distanceValue, T.from === "network" ? ze(y, hs) : T.from === "coons" && ze(y, ea);
        const { id: q, name: F, color: G, transform: V, reference: re, provenance: K, physics: ae } = M;
        y.nodes[l] = { id: l, kind: "surface", surfaceVersion: 1, ...T, name: F, color: G, transform: V, reference: re, ...K ? { provenance: K } : {}, ...ae ? { physics: ae } : {} }, f && r(y, l, f);
        for (const pe of u)
          r(y, pe.id, pe.display);
      });
    },
    /** Thicken, join or split with sheets (document version 63), in one Undo step. The bodies an entry uses (`source`, `others`)
     * leave the top level; the new ones take the place of the first. Two cuts may share their source and sheet (both sides). */
    addSurfaceFeatures(l) {
      if (!l.length)
        throw new Error(m("Select a sheet"));
      const g = l.map((u) => u.id ?? ke()), f = l[0].settings.operation;
      return A(f === "thicken" ? "Thicken sheet" : f === "join" ? "Join sheets" : f === "sheet-fillet" ? "Fillet sheets" : f === "trim" ? "Trim sheet" : f === "extend" ? "Extend sheet" : "Cut with a sheet", (u) => {
        const y = [...new Set(l.flatMap((F) => [F.source, ...F.others ?? []]))], M = new Set(u.roots.map((F) => u.nodes[F].name));
        for (const F of y) {
          if (!u.roots.includes(F))
            throw new Error(m("Select top-level bodies"));
          if (u.joints?.some((G) => G.bodyA === F || G.bodyB === F))
            throw new Error(m("Detach this body’s joints before adding an exact feature"));
          if (u.tracers?.some((G) => G.bodyId === F))
            throw new Error(m("Remove this body’s motion tracers before adding an exact feature"));
          if (u.nodes[F].role === "hole")
            throw new Error(m("Hole cutters cannot be split; split the body they cut"));
        }
        ze(u, l.some((F) => jc(F.settings)) ? hs : l.some((F) => Dc(F.settings)) ? Oc : Oo);
        const T = u.roots.indexOf(l[0].source), q = [];
        return l.forEach((F, G) => {
          const { operation: V } = F.settings, re = u.nodes[F.source], K = V === "split" ? F.others ?? [] : V === "trim" ? [F.source] : [F.source, ...F.others ?? []];
          if (!Wu(V))
            throw new Error(m("Choose thicken, join or cut"));
          if (Object.hasOwn(u.nodes, g[G]))
            throw new Error(m("Object identity already exists"));
          for (const ve of K)
            if (Er(u, ve) === !1)
              throw new Error(m`${u.nodes[ve].name} is a solid, not a sheet. Thicken, join and cut take sheets.`);
          if (V === "split" && (Er(u, F.source) !== !1 || re.reference))
            throw new Error(Er(u, F.source) ? Zi(re) : m("Reference helpers cannot be combined into printable solids"));
          if (V === "trim") {
            const ve = F.others?.[0] ? u.nodes[F.others[0]] : void 0;
            if (!ve || Er(u, ve.id) !== !1 || ve.reference)
              throw new Error(ve && Er(u, ve.id) ? Zi(ve) : m("Reference helpers cannot be combined into printable solids"));
          }
          const ae = re.physics, pe = ht(V === "join" && !F.others?.length ? m`${re.name}, closed` : V === "split" ? F.settings.keep === "below" ? m`${re.name} below the sheet` : m`${re.name} above the sheet` : Po(V, re.name), M);
          M.add(pe), u.nodes[g[G]] = {
            kind: "exact-feature",
            featureVersion: 1,
            source: F.source,
            ...F.others?.length ? { others: [...F.others] } : {},
            ...sr(F.settings),
            id: g[G],
            name: pe,
            color: V === "thicken" ? "#8fa3b5" : re.color,
            transform: ct(),
            ...V === "join" || V === "sheet-fillet" || V === "trim" || V === "extend" ? { reference: !0 } : {},
            ...ae && V === "split" ? { physics: structuredClone(ae) } : {}
          }, F.display && r(u, g[G], F.display), q.push(g[G]);
        }), u.roots = u.roots.filter((F) => !y.includes(F)), u.roots.splice(Math.min(T, u.roots.length), 0, ...q), g;
      }), g;
    },
    /** Change an exact feature's settings. Without a new display the old mesh is dropped (stale). */
    /** `above`: features made on it, computed again for the new settings, in the same Undo step. `thickness`: of the plate a sheet is made of. */
    editExactFeature(l, g, f, u = [], y, M) {
      A("Edit exact feature", (T) => {
        const q = T.nodes[l];
        if (q?.kind !== "exact-feature")
          throw new Error(m("Select an exact feature"));
        if (M) {
          if (!q.sketchId)
            throw new Error(m("Only an extrusion or cut on a face has a sketch"));
          if (M.plane !== void 0 && typeof M.plane != "object")
            throw new Error(m("Choose another face; the sketch stays on a face."));
          const G = T.sketches?.[q.sketchId];
          let V = M.plane ? { ...M, plane: Hi(M.plane) } : { ...M };
          if (V.profile && G && V.profile.kind !== G.profile.kind) {
            Pn(T, V.profile), T.sketches[q.sketchId] = { ...G, profile: { ...structuredClone(V.profile), id: G.profile.id } };
            const { profile: re, ...K } = V;
            V = K;
          } else V.profile && G && (V = { ...V, profile: { ...V.profile, id: G.profile.id } });
          or(T, q.sketchId, V);
        }
        rr(T, l, q.kind), ze(T, Ro(g));
        const F = { ...q };
        delete F.display;
        for (const G of Io)
          delete F[G];
        if (T.nodes[l] = { ...F, ...sr(g) }, y !== void 0) {
          const G = T.nodes[q.source];
          if (G.kind !== "extrusion")
            throw new Error(m("Only a plate drawn as a sketch has a thickness to change here. Change the body the sheet was made of."));
          T.nodes[G.id] = { ...G, distance: y };
        }
        f && r(T, l, f);
        for (const G of u)
          r(T, G.id, G.display);
      });
    },
    /** Take an exact feature out again: its source takes its place. `above`: the features made on it, computed again. */
    removeExactFeature(l, g = []) {
      A("Remove exact feature", (f) => {
        if (f.nodes[l]?.kind !== "exact-feature")
          throw new Error(m("Select an exact feature"));
        rr(f, l, "exact-feature");
        const u = f.roots.find((M) => As(f, M, l)), y = Ud(f, l);
        for (const { id: M, display: T } of g)
          r(f, M, T);
        return [u === void 0 || u === l ? y : u];
      });
    },
    /** Bodies read from a STEP file by the exact kernel, as `exact-body` nodes in one Undo step
     * (document version 45). Only inside `withKernel`: the B-rep and display are the kernel's. */
    /** With `groups` (a STEP file's product structure), the bodies are grouped as the file
     * assembles them: each group lists the indices of its entries and of its parent group. */
    addExactBodies(l, g = "Import STEP", f = []) {
      if (!l.length)
        throw new Error(m("The STEP file holds no solid to import."));
      if (!s)
        throw new Error(m("Imported exact bodies can only be committed by the exact kernel."));
      l.forEach((y, M) => {
        if (y.copyOf && !(Number.isInteger(y.copyOf.source) && y.copyOf.source >= 0 && y.copyOf.source < M && !l[y.copyOf.source].copyOf))
          throw new Error(m("A repeated part must follow the body it repeats."));
      });
      const u = l.map((y) => y.id ?? ke());
      return A(g, (y) => {
        const M = l.some((q) => !q.copyOf && q.body.freeform) ? Gi : l.some((q) => q.copyOf) ? Xi : 45;
        ze(y, M), l.some((q) => !q.copyOf && q.looks?.length) && ze(y, Ks);
        const T = new Set(y.roots.map((q) => y.nodes[q].name));
        return l.forEach((q, F) => {
          if (Object.hasOwn(y.nodes, u[F]))
            throw new Error(m("Object identity already exists"));
          const G = ht(q.name.trim() || m("STEP body"), T);
          T.add(G);
          const V = q.color && /^#[0-9a-fA-F]{6}$/.test(q.color) ? q.color : "#9aa7b4";
          if (q.copyOf) {
            const { position: re, rotation: K } = q.copyOf.transform;
            y.nodes[u[F]] = { id: u[F], kind: "instance", instanceVersion: 1, source: u[q.copyOf.source], name: G, color: V, transform: { position: [...re], rotation: [...K], scale: [1, 1, 1] } };
          } else
            y.nodes[u[F]] = {
              ...Wi(q.body),
              id: u[F],
              name: G,
              color: V,
              ...q.looks?.length ? { looks: q.looks.map(([re, K]) => ({ face: Gu(u[F], re), color: K })) } : {},
              transform: { ...ct(), position: q.position ? [...q.position] : [0, 0, 0] }
            };
          y.roots.push(u[F]);
        }), f.length && qd(y, f, u), u;
      }), u;
    },
    /** Replace an existing exact-body's B-rep, display and saved freeform cage in one Undo step (P12d slice 1). */
    updateExactBody(l, g, f = "Edit freeform") {
      if (!s)
        throw new Error(m("Imported exact bodies can only be committed by the exact kernel."));
      A(f, (u) => {
        const y = u.nodes[l];
        if (y?.kind !== "exact-body")
          throw new Error(m("Select an exact body"));
        g.freeform && ze(u, Gi);
        const { name: M, color: T, transform: q, reference: F, role: G, provenance: V, physics: re } = y;
        u.nodes[l] = { ...Wi(g), id: l, name: M, color: T, transform: q, ...F ? { reference: F } : {}, ...G ? { role: G } : {}, ...V ? { provenance: V } : {}, ...re ? { physics: re } : {} };
      });
    },
    /** Commit display meshes the exact kernel computed for the current model, in one Undo step. */
    /** With `edges`, the feature's edges as they are named now (it was chosen before document version 59). */
    setExactFeatureDisplays(l, g, f) {
      !l.length && !g?.size && !f?.size || A("Recompute exact features", (u) => {
        for (const [y, M] of g ?? [])
          u.sketches?.[y] && (u.sketches[y] = { ...u.sketches[y], profile: structuredClone(M) });
        Ar(u, f), (g?.size || f?.size) && Oi(u);
        for (const { id: y, edges: M } of l)
          if (M) {
            const T = u.nodes[y];
            if (T?.kind !== "exact-feature")
              throw new Error(m("Select an exact feature"));
            u.nodes[y] = { ...T, edges: Yu(M, !0) };
          }
        for (const { id: y, display: M } of l)
          r(u, y, M);
      });
    },
    fragment(l = i) {
      return Wl(o, l);
    },
    insert(l, g = [0, 0, 0], f = {}) {
      const u = hn(l);
      if (u.parametric && !f.mergeParameters)
        throw new Error(m("Enable parameter namespace merging when inserting a parametric model"));
      const y = f.replace ?? [];
      A(f.label ?? "Add shape", (M) => {
        if (y.length) {
          if (y.some((T) => !M.roots.includes(T)))
            throw new Error(m("Select a top-level body"));
          M.roots = M.roots.filter((T) => !y.includes(T)), M.joints && (M.joints = Qr(M.joints.filter((T) => M.roots.includes(T.bodyA) && M.roots.includes(T.bodyB)))), tr(M);
        }
        return Da(M, u, (T) => {
          T.transform.position = T.transform.position.map((q, F) => q + g[F]);
        }, f.mergeParameters ? g : void 0, f.keepSuppressed);
      });
    },
    /** Records where bodies come from and under which licence (document version 56). Exports carry it. */
    recordLicence(l, g) {
      if (!l.length || l.some((f) => !o.roots.includes(f)))
        throw new Error(m("Select top-level bodies, or name them"));
      A("Record source and licence", (f) => {
        kn(f), f.version = Math.max(Kr, f.version);
        const u = new TextEncoder().encode(JSON.stringify(l.map((M) => o.nodes[M]))), y = Ic(g, { bytes: u, format: "crispcad-body" }, "Recorded for the body as it was in CrispCAD at this time");
        f.provenance = { version: 1, records: [...(f.provenance?.records ?? []).map((M) => structuredClone(M)), y] };
        for (const M of l)
          f.nodes[M] = { ...f.nodes[M], provenance: [...f.nodes[M].provenance ?? [], y.id] };
        return [...l];
      });
    },
    /** Takes back licences the user recorded. Records from a library or an imported file stay. */
    clearRecordedLicence(l) {
      const g = new Set((o.version >= 5 ? o.provenance?.records ?? [] : []).filter((u) => u.asset.licence.review === "declared" && u.selectedFile.format === "crispcad-body").map((u) => u.id)), f = l.filter((u) => o.nodes[u]?.provenance?.some((y) => g.has(y)));
      return f.length && A("Remove recorded licence", (u) => {
        for (const y of f) {
          const { provenance: M, ...T } = u.nodes[y], q = M.filter((F) => !g.has(F));
          u.nodes[y] = { ...T, ...q.length ? { provenance: q } : {} };
        }
        return Ki(u), u.provenance?.records.length || delete u.provenance, [...l];
      }), f.length;
    },
    /** Standard parts (fasteners.ts) placed by world transforms, in one Undo step. Each fragment
     * root gets `transform` composed with its own. Returns the new root ids. */
    insertPlaced(l, g = "Insert standard parts") {
      if (!l.length)
        throw new Error(m("Nothing to insert"));
      const f = l.map((y) => hn(y.fragment));
      if (f.some((y) => y.parametric))
        throw new Error(m("Enable parameter namespace merging when inserting a parametric model"));
      let u = [];
      return A(g, (y) => (u = f.flatMap((M, T) => Da(y, M, (q) => {
        q.transform = Jd(l[T].transform, q.transform);
      })), u)), u;
    },
    /** Standard holes (`hole` nodes, document version 47) in one Undo step. With `target`, the
     * holes cut that top-level body: they join it when it is already a solid/hole union, otherwise
     * the body and the holes become one. Returns the hole ids. */
    addStandardHoles(l, g, f = "Add standard hole") {
      if (!l.length)
        throw new Error(m("Nothing to insert"));
      const u = l.map(() => ke());
      return A(f, (y) => {
        ze(y, 47);
        const M = new Set(Object.values(y.nodes).map((T) => T.name));
        return l.forEach((T, q) => {
          const F = ht(T.name ?? m`${T.hole.standard.thread} hole`, M);
          M.add(F), y.nodes[u[q]] = { ...structuredClone(T.hole), id: u[q], name: F, color: "#7d8794", role: "hole", transform: structuredClone(T.transform) };
        }), ce(y, u, g, M);
      }), u;
    },
    add(l, g = {}) {
      const f = ke();
      return A(`Add ${l.kind}`, (u) => (u.nodes[f] = { ...structuredClone(l), id: f, name: ht(g.name ?? `${l.kind[0].toUpperCase()}${l.kind.slice(1)}`, new Set(u.roots.map((y) => u.nodes[y].name))), color: g.color ?? "#eea52b", transform: structuredClone(g.transform ?? ct()) }, u.roots.push(f), [f])), f;
    },
    /** Colour and finish of whole bodies (document version 103). `finish: null`: like the body they were made from; `faces: null`: no face looks different any more. */
    dressBodies(l, g = i) {
      A("Change finish", (f) => {
        const u = [...new Set(g)];
        if (!u.length || !u.every((y) => f.roots.includes(y)))
          throw new Error(m("Select a top-level body"));
        if (l.finish != null && !Ku(l.finish))
          throw new Error(m`A finish is one of ${qu.join(", ")}.`);
        if (l.finish !== void 0 && u.some((y) => f.nodes[y].reference))
          throw new Error(m("Reference helpers have no finish."));
        l.finish && ze(f, Ks);
        for (const y of u) {
          if (l.faces === null) {
            const T = [...Cc(f, y).keys()];
            T.length && Yi(f, y, T, { color: null, finish: null });
          }
          const M = { ...f.nodes[y], ...l.color ? { color: l.color.toLowerCase() } : {} };
          l.finish === null ? delete M.finish : l.finish && (M.finish = l.finish), f.nodes[y] = M;
        }
      });
    },
    /** Colour or finish of single faces, by their stable names (document version 103). */
    paintFaces(l, g, f) {
      A("Paint faces", (u) => {
        ze(u, Ks), Yi(u, l, g, f);
      });
    },
    update(l, g) {
      A("Edit object", (f) => {
        if (!f.nodes[l])
          throw new Error(m("Object does not exist"));
        if (sn(f, l), f.version >= 5 && "provenance" in g)
          throw new Error("Use attachProvenance to record sources");
        if ("looks" in g || "finish" in g)
          throw new Error(m("Change how a body looks with paintFaces or dressBodies"));
        if ("program" in g)
          throw new Error(m("Use updateCode to edit a code program"));
        if ("generator" in g)
          throw new Error(m("Use shape regeneration to change generator inputs"));
        if (f.nodes[l].kind === "exact-body" && ["brep", "display", "measures", "origin", "bodyVersion"].some((y) => y in g))
          throw new Error(m("An imported exact body keeps its B-rep; import the STEP file again to replace it"));
        if (f.nodes[l].kind === "surface" && ["display", "surfaceVersion", "reference", ...Vu].some((y) => y in g))
          throw new Error(m("A surface is a sheet: it stays a reference body. Change what it is made from with surface edit."));
        if (f.nodes[l].kind === "loft" && ["display", "loftVersion", ...qi].some((y) => y in g))
          throw new Error(m("Change a loft with Edit loft"));
        if (f.nodes[l].kind === "exact-feature" && ["display", "source", "others", "featureVersion", ...Io].some((y) => y in g))
          throw new Error(m("Edit an exact feature with Edit exact feature, or recompute it with the exact kernel"));
        if (g.id && g.id !== l || g.kind && g.kind !== f.nodes[l].kind)
          throw new Error(m("Cannot change object identity or kind"));
        g.physics?.massOverride !== void 0 && ze(f, Ji), g.physics?.collisionMode !== void 0 && ze(f, Co);
        const u = Ju(f.nodes[l], { ...f.nodes[l], ...structuredClone(g) });
        es(f, u), f.nodes[l] = u;
      });
    },
    transform(l) {
      A("Transform selection", (g) => {
        for (const { id: f, transform: u } of l) {
          if (!g.nodes[f])
            throw new Error(m("Object does not exist"));
          sn(g, f);
          const y = { ...g.nodes[f], transform: Uu(g.nodes[f], structuredClone(u)) };
          es(g, y), g.nodes[f] = y;
        }
      });
    },
    setRole(l, g = i) {
      A("Change solid/hole role", (f) => {
        const u = [...new Set(g)];
        if (!u.length || !u.every((y) => f.roots.includes(y)))
          throw new Error(m("Select a top-level body"));
        if (u.some((y) => f.nodes[y].reference))
          throw new Error(m("Reference helpers cannot be hole cutters"));
        if (l === "hole" && f.joints?.some((y) => u.includes(y.bodyA) || u.includes(y.bodyB)))
          throw new Error(m("Detach the selected bodies’ joints before changing them to holes"));
        f.version = Math.max(f.version, 7);
        for (const y of u)
          f.nodes[y] = { ...f.nodes[y], role: l };
        tr(f);
      });
    },
    /** `keepTools`: the bodies after the first stay as they are (document version 101). The cut follows their shape, not their place. */
    combine(l, g = i, f = {}) {
      const u = [...new Set(g)], y = ke(), M = f.keepTools ? u.slice(1) : [];
      if (M.length && l === "union")
        throw new Error(m("Only cutting and intersecting can keep the tool"));
      return A(l === "subtract" ? "Subtract (first selected is the base)" : l, (T) => {
        if (u.length < 2 || !u.every((Ie) => T.roots.includes(Ie)))
          throw new Error(m("Select at least two top-level bodies"));
        if (u.some((Ie) => T.nodes[Ie].reference))
          throw new Error(m("Reference helpers cannot be combined into printable solids"));
        const q = u.filter((Ie) => !M.includes(Ie)), F = q.find((Ie) => T.nodes[Ie].kind === "instance");
        if (F)
          throw new Error(m`${T.nodes[F].name} must stay a top-level body; unlink it before combining or changing it`);
        if (T.joints?.some((Ie) => q.includes(Ie.bodyA) || q.includes(Ie.bodyB)))
          throw new Error(m("Detach the selected bodies’ joints before combining them"));
        const G = l === "union" ? u.filter((Ie) => T.nodes[Ie].role === "hole") : [], V = u.filter((Ie) => !G.includes(Ie)), re = G.length > 0, K = V.length ? V : u, ae = K[0], pe = T.nodes[ae].physics ?? an();
        if (K.some((Ie) => {
          if (M.includes(Ie))
            return !1;
          const L = T.nodes[Ie].physics ?? an();
          return L.densityKgM3 !== pe.densityKgM3 || L.friction !== pe.friction || L.restitution !== pe.restitution || L.motion !== pe.motion;
        }))
          throw new Error(m("Combined solids must share density, contact material and motion type. Keep different materials as separate bodies."));
        T.nodes[y] = { id: y, kind: "boolean", operation: l, inputs: u.map((Ie) => M.includes(Ie) ? Na(T, Ie) : Ie), ...re ? { useHoleRoles: !0, ...V.length ? {} : { role: "hole" } } : {}, name: l[0].toUpperCase() + l.slice(1), color: T.nodes[ae].color, transform: ct(), physics: { ...pe, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0, massOverride: void 0 } }, re && (T.version = Math.max(T.version, 7));
        const ve = Math.min(...u.map((Ie) => T.roots.indexOf(Ie)));
        return T.roots = T.roots.filter((Ie) => !q.includes(Ie)), T.roots.splice(Math.min(ve, T.roots.length), 0, y), [y];
      }), y;
    },
    separate(l) {
      A("Separate operands", (g) => {
        const f = g.nodes[l];
        if (f?.kind !== "boolean" || !g.roots.includes(l))
          throw new Error(m("Select a top-level operation"));
        if (g.joints?.some((y) => y.bodyA === l || y.bodyB === l))
          throw new Error(m("Detach this body’s joints before separating its operands"));
        if (JSON.stringify(f.transform) !== JSON.stringify(ct()))
          throw new Error(m("Reset the operation transform before separating its operands"));
        if (g.version >= 5 && f.provenance)
          for (const y of f.inputs)
            g.nodes[y].provenance = [.../* @__PURE__ */ new Set([...g.nodes[y].provenance ?? [], ...f.provenance])];
        const u = f.inputs.filter((y) => g.nodes[y].kind !== "instance");
        return g.roots.splice(g.roots.indexOf(l), 1, ...u), tr(g), Ki(g), g.parametric && (g.parametric.bindings = g.parametric.bindings.filter((y) => y.nodeId !== l)), u;
      });
    },
    duplicate(l = i, g) {
      A("Duplicate", (f) => {
        const u = l.filter((re) => f.roots.includes(re));
        if (!u.length)
          throw new Error(m("Select a top-level body"));
        const y = g?.position?.[0] ?? 10, M = g?.position?.[1] ?? 0, T = g?.position?.[2] ?? 0, q = f.parametric?.bindings.slice() ?? [], F = [], G = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map();
        for (const re of u) {
          const K = /* @__PURE__ */ new Map(), ae = (Ie) => {
            if (K.has(Ie))
              return K.get(Ie);
            const L = ke();
            K.set(Ie, L);
            const R = ps(f.nodes[Ie]);
            if (R.id = L, R.kind === "boolean" && (R.inputs = R.inputs.map(ae)), (R.kind === "mirror" || R.kind === "split" || R.kind === "rib" || R.kind === "pattern" || R.kind === "exact-feature") && (R.source = ae(R.source)), R.kind === "exact-feature" && Object.assign(R, ks(R, (de) => K.get(de))), R.kind === "exact-feature" && R.sketchId && f.sketches?.[R.sketchId]) {
              const de = structuredClone(f.sketches[R.sketchId]);
              de.id = ke(), de.profile.id = ke(), delete de.artworkSourceId, delete de.artworkProfile, typeof de.plane == "object" && "face" in de.plane && (de.plane = { ...de.plane, face: Qo(de.plane.face, (U) => K.get(U)) }), de.profile.kind === "drawing" && Sc(de.profile, (U) => K.get(U)), f.sketches[de.id] = de, R.sketchId = de.id;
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
            return (Ho(R) || R.kind === "rib") && (R.sketchId = z(R.sketchId)), R.kind === "loft" && Ec(R, z), R.kind === "code" && R.sweep && (R.sweep = Ac(R.sweep, z)), R.kind === "pattern" && R.pattern.mode === "path" && (R.pattern = { ...R.pattern, path: z(R.pattern.path) }), f.nodes[L] = R, L;
          }, pe = ae(re);
          Bu(f, K), Zo(f, K.values(), (Ie) => K.get(Ie));
          const ve = f.nodes[pe];
          ve.name = ht(ve.name.replace(/(?: copy| Kopie)(?: \d+)?$/, "") + m(" copy"), new Set(f.roots.map((Ie) => f.nodes[Ie].name))), ve.transform.position[0] += y, ve.transform.position[1] += M, ve.transform.position[2] += T, g?.rotation && (ve.transform.rotation[0] += g.rotation[0], ve.transform.rotation[1] += g.rotation[1], ve.transform.rotation[2] += g.rotation[2]), g?.scale && (ve.transform.scale[0] *= g.scale[0], ve.transform.scale[1] *= g.scale[1], ve.transform.scale[2] *= g.scale[2]), f.roots.push(pe), F.push(pe);
          for (const [Ie, L] of K)
            V.set(Ie, L);
          f.parametric && f.parametric.bindings.push(...q.filter((Ie) => K.has(Ie.nodeId)).map((Ie) => ({ ...Ie, nodeId: K.get(Ie.nodeId), expression: Ie.nodeId === re && Ie.property === "positionX" && y !== 0 ? zu(Ie.expression, f.parametric, y) : Ie.expression })));
        }
        if (kc(f, f, V, [...V.values()].flatMap((re) => pr(f.nodes[re]))), vc(f, f, V), f.version >= 8 && f.tracers) {
          const re = f.tracers.slice();
          f.tracers.push(...re.filter((K) => V.has(K.bodyId)).map((K) => ({ ...structuredClone(K), id: ke(), bodyId: V.get(K.bodyId) })));
        }
        return f.joints && f.joints.push(...rl(f.joints.filter((re) => u.includes(re.bodyA) && u.includes(re.bodyB)), V, f.joints)), F;
      });
    },
    remove(l = i, g = "Delete") {
      A(g, (f) => {
        if (!l.some((y) => f.roots.includes(y)))
          throw new Error(m("Select a top-level body"));
        f.roots = f.roots.filter((y) => !l.includes(y)), f.joints && (f.joints = Qr(f.joints.filter((y) => f.roots.includes(y.bodyA) && f.roots.includes(y.bodyB))));
        const u = f.nodes;
        f.nodes = { ...u }, tr(f);
        for (const y of Object.values(f.nodes))
          if (y.kind === "loft") {
            const M = Fu(y).find((T) => !f.nodes[T]);
            if (M)
              throw new Error(m`${y.name} starts at a face of ${u[M].name}. Delete it as well, or take that sketch out of it first.`);
          }
        return [];
      });
    },
    setInitialVelocity(l, g, f) {
      A("Set initial velocity", (u) => {
        if (Ln(u), !u.roots.includes(l))
          throw new Error(m("Select a top-level body"));
        u.nodes[l].physics = { ...u.nodes[l].physics ?? an(), initialVelocityMmS: [...g], initialAngularVelocityDps: [...f] };
      });
    },
    setSimulation(l) {
      A("Configure simulation", (g) => {
        Ln(g), (l.ignoreJointedCollisions !== void 0 || l.collisionExclusions !== void 0) && ze(g, Co), g.simulation = structuredClone(l);
      });
    },
    applyPhysicsMaterial(l, g = i) {
      A("Change physics material", (f) => {
        if (!g.length)
          throw new Error(m("Select a top-level body"));
        for (const u of g) {
          if (!f.roots.includes(u) || f.nodes[u].reference || f.nodes[u].role === "hole")
            throw new Error(m("Select a top-level body"));
          f.nodes[u].physics = Lu(f.nodes[u].physics ?? an(), l);
        }
      });
    },
    /** Set or clear explicit mass, centre-of-mass or inertia overrides (document version 78). */
    setMassOverride(l, g) {
      A(g ? "Set mass override" : "Clear mass override", (f) => {
        if (!f.roots.includes(l) || f.nodes[l].reference || f.nodes[l].role === "hole")
          throw new Error(m("Select a top-level body"));
        const u = f.nodes[l].physics ?? an();
        if (g === void 0) {
          const M = { ...u };
          delete M.massOverride, f.nodes[l].physics = M;
          return;
        }
        ze(f, Ji);
        const y = {};
        g.massKg !== void 0 && (y.massKg = g.massKg), g.centerOfMassMm !== void 0 && (y.centerOfMassMm = [...g.centerOfMassMm]), g.inertiaKgMm2 !== void 0 && (y.inertiaKgMm2 = [...g.inertiaKgMm2]), f.nodes[l].physics = { ...u, massOverride: y };
      });
    },
    addJoint(l, g, f, u, y, M = {}) {
      let T = "";
      return A("Add connector", (q) => {
        Ln(q);
        const F = Vi(q, l, g, f, u, y, M);
        ["hinge", "slider"].includes(l) && (F.control = { port: $c(q.joints ?? []) }), T = F.id, (q.joints ?? (q.joints = [])).push(F);
      }), T;
    },
    moveJoint(l, g, f) {
      A("Move connector", (u) => {
        const y = u.joints?.find((T) => T.id === l);
        if (!y)
          throw new Error(m("Unknown connector"));
        const M = Vi(u, y.kind, y.bodyA, y.bodyB, g, f);
        for (const T of ["anchorA", "anchorB", "axisA", "axisB"])
          y[T] = M[T];
      });
    },
    updateJoint(l, g) {
      A("Edit connector", (f) => {
        const u = f.joints?.find((y) => y.id === l);
        if (!u)
          throw new Error(m("Unknown connector"));
        (g.spring !== void 0 || g.drive !== void 0) && ze(f, Ru), Object.assign(u, structuredClone(g)), "spring" in g && g.spring === void 0 && delete u.spring, "drive" in g && g.drive === void 0 && delete u.drive;
      });
    },
    /** Printer profiles (document version 69): one Undo step each. The active one sizes every script parameter that names a fit. */
    editPrinters(l, g, f = []) {
      D(l, g, f);
    },
    addPrinterProfile(l, g = !0) {
      const f = l.id ?? ke();
      return D("Add printer profile", (u) => {
        if (u.profiles.some((y) => y.id === f))
          throw new Error(m("That printer profile exists already"));
        u.profiles.push(structuredClone({ ...l, id: f })), g && (u.active = f);
      }), f;
    },
    /** Requirements kept in the model (document version 64): one Undo step each; returns the new one's id. */
    addRequirement(l) {
      const g = l.id ?? ke();
      return A("Add requirement", (f) => {
        ze(f, l.face !== void 0 || l.direction !== void 0 ? Ui : Pu), f.requirements = [...f.requirements ?? [], structuredClone({ ...l, id: g })];
      }), g;
    },
    updateRequirement(l, g) {
      A("Edit requirement", (f) => {
        const u = f.requirements ?? [], y = u.findIndex((T) => T.id === l);
        if (y < 0)
          throw new Error(m("No such requirement"));
        const M = { ...u[y], ...structuredClone(g) };
        for (const T of Object.keys(M))
          M[T] === void 0 && delete M[T];
        (M.face !== void 0 || M.direction !== void 0) && ze(f, Ui), f.requirements = u.map((T, q) => q === y ? M : T);
      });
    },
    /** Building instructions (document version 66): the whole block replaced in one Undo step; undefined removes it. */
    setInstructions(l, g = "Edit building steps") {
      A(g, (f) => {
        if (!l) {
          delete f.instructions;
          return;
        }
        ze(f, l.steps.some((u) => u.view !== void 0) ? xc : Mc), f.instructions = structuredClone(l), _u(f);
      });
    },
    removeRequirement(l) {
      A("Remove requirement", (g) => {
        const f = g.requirements ?? [];
        if (!f.some((y) => y.id === l))
          throw new Error(m("No such requirement"));
        const u = f.filter((y) => y.id !== l);
        u.length ? g.requirements = u : delete g.requirements;
      });
    },
    removeJoint(l) {
      A("Remove connector", (g) => {
        g.joints && (g.joints = Qr(g.joints.filter((f) => f.id !== l)));
      });
    },
    /** Couple two hinges as meshing gears: ω(second) = ratio · ω(first), relative to each hinge frame. */
    meshGears(l, g, f) {
      A("Mesh gears", (u) => {
        const y = u.joints?.find((T) => T.id === l), M = u.joints?.find((T) => T.id === g);
        if (y?.kind !== "hinge" || M?.kind !== "hinge" || y === M)
          throw new Error(m("Choose two different hinge connectors"));
        if (!Number.isFinite(f) || Math.abs(f) < 1e-3 || Math.abs(f) > 1e3)
          throw new Error(m("Gear ratio must be between 0.001 and 1000 in magnitude"));
        Ln(u), delete M.gearMesh, y.gearMesh = { joint: M.id, ratio: f };
      });
    },
    unmeshGears(l) {
      A("Unmesh gears", (g) => {
        const f = g.joints?.find((u) => u.id === l);
        if (!f?.gearMesh)
          throw new Error(m("This connector has no gear mesh"));
        delete f.gearMesh;
      });
    },
    addTracer(l, g, f = "#ef8354") {
      let u = "";
      return A("Add motion tracer", (y) => {
        Ln(y), u = ke(), (y.tracers ?? (y.tracers = [])).push({ id: u, bodyId: l, point: [...g], color: f });
      }), u;
    },
    removeTracer(l) {
      A("Remove motion tracer", (g) => {
        g.version >= 8 && (g.tracers = g.tracers?.filter((f) => f.id !== l));
      });
    },
    setMotorPort(l, g) {
      A("Configure motor port", (f) => {
        const u = f.joints?.find((y) => y.id === l);
        if (!u || !["hinge", "slider"].includes(u.kind))
          throw new Error(m("Unknown hinge joint"));
        g === null ? delete u.control : u.control = { port: g };
      });
    },
    detachJoints(l = i) {
      A("Detach joints", (g) => {
        g.joints && (g.joints = Qr(g.joints.filter((f) => !l.includes(f.bodyA) && !l.includes(f.bodyB))));
      });
    },
    undo() {
      const l = x.pop();
      if (!l)
        return;
      const g = c;
      k.push(B()), { document: o, selection: i, label: c } = l, a++, N({ version: 1, kind: "undo" }, `Undo: ${g}`), P();
    },
    redo() {
      const l = k.pop();
      l && (x.push(B()), { document: o, selection: i, label: c } = l, a++, N({ version: 1, kind: "redo" }, `Redo: ${c}`), P());
    },
    /** Takes another state of this project (from a connected agent) as one Undo step. */
    replaceDocument(l, g) {
      const f = hn(l);
      if (f.id !== o.id)
        throw new Error(m("The change belongs to another project."));
      A(g, (u) => {
        const y = u;
        for (const M of Object.keys(y))
          delete y[M];
        return Object.assign(y, structuredClone(f)), i.filter((M) => f.roots.includes(M));
      });
    },
    load(l) {
      o = Hr(typeof l == "string" ? Gl(l) : hn(l)), d = !1, i = [], x.length = 0, k.length = 0, c = "Opened", a++, P();
    },
    serialize() {
      return hc(o);
    },
    dispose() {
      w = !0, E.clear(), h.clear(), x.length = 0, k.length = 0;
    }
  };
  return ue;
}
const yr = { value: -1 / 0, exact: !0 }, Cs = { value: 1 / 0, exact: !1 }, ns = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], oi = (e) => 1e-9 * (1 + Math.abs(e)), Ta = /* @__PURE__ */ new WeakMap();
function Wd(e) {
  let t = Ta.get(e);
  return t || (t = Gf(e), Ta.set(e, t)), t;
}
function Lo(e) {
  if (!e.length)
    return yr;
  const t = Math.max(...e.map((n) => n.value));
  return { value: t, exact: t === -1 / 0 || e.some((n) => n.exact && n.value >= t - oi(t)) };
}
function al(e) {
  const [t, ...n] = e;
  return !t || t.value === -1 / 0 ? yr : { value: t.value, exact: t.exact && n.every((s) => s.value < t.value - oi(t.value)) };
}
const cl = (e) => ({ value: e.reduce((t, n) => t + n.value, 0), exact: e.every((t) => t.exact) }), ll = (e) => e.length === 1 ? e[0] : { value: Math.min(...e.map((t) => t.value)), exact: !1 };
function Xd(e) {
  const t = e * Math.PI / 180;
  return [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)];
}
function _a(e, t) {
  const n = Math.hypot(...e), [s, r, o] = e.map((w) => w / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), d = 1 - a;
  return [d * s * s + a, d * s * r - c * o, d * s * o + c * r, d * s * r + c * o, d * r * r + a, d * r * o - c * s, d * s * o - c * r, d * r * o + c * s, d * o * o + a];
}
const Zs = (e, t) => [e[0] * t[0] + e[3] * t[1] + e[6] * t[2], e[1] * t[0] + e[4] * t[1] + e[7] * t[2], e[2] * t[0] + e[5] * t[1] + e[8] * t[2]];
function qt(e, t) {
  const [n, s] = t;
  switch (e.kind) {
    case "empty":
      return yr;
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
      const [r, o, i, a] = Xd(e.angle);
      return qt(e.profile, [r * n + i * s, o * n + a * s]);
    }
    case "affine": {
      const r = e.matrix, o = qt(e.profile, [r[0] * n + r[3] * s, r[1] * n + r[4] * s]);
      return { value: o.value + n * r[2] + s * r[5], exact: o.exact };
    }
    case "offset": {
      const r = qt(e.profile, t);
      return e.distance >= 0 && e.round ? { value: r.value + e.distance * Math.hypot(n, s), exact: r.exact } : e.distance <= 0 ? { value: r.value, exact: e.distance === 0 && r.exact } : Cs;
    }
    case "union":
    case "hull":
      return Lo(e.profiles.map((r) => qt(r, t)));
    case "subtract":
      return al(e.profiles.map((r) => qt(r, t)));
    case "intersect":
      return ll(e.profiles.map((r) => qt(r, t)));
    case "minkowski":
      return cl(e.profiles.map((r) => qt(r, t)));
    default:
      return Cs;
  }
}
function Ft(e, t) {
  const [n, s, r] = t, o = Math.hypot(n, s);
  switch (e.kind) {
    case "empty":
      return yr;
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
        return { value: Yf(Wd(e.smooth), t), exact: !0 };
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, ns(a, t));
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
        return Cs;
      const i = qt(e.profile, [n, s]);
      return { value: i.value + Math.max(0, r * e.height), exact: i.exact };
    }
    case "revolve": {
      if (e.angle === 0)
        return yr;
      const i = Math.min(Math.abs(e.angle), 360) * Math.PI / 180, [a, c] = e.angle > 0 ? [0, i] : [-i, 0], d = (N) => n * Math.cos(N) + s * Math.sin(N), w = Math.atan2(s, n), x = (N) => i >= 2 * Math.PI - 1e-12 || [N - 2 * Math.PI, N, N + 2 * Math.PI].some((C) => C >= a && C <= c), k = x(w) ? o : Math.max(d(a), d(c)), E = x(w + Math.PI) ? -o : Math.min(d(a), d(c)), h = Lo([qt(e.profile, [k, r]), qt(e.profile, [E, r])]), _ = qt(e.profile, [-1, 0]);
      return { value: h.value, exact: h.exact && _.exact && _.value <= oi(0) };
    }
    case "move": {
      const i = Ft(e.shape, t);
      return { value: i.value + ns(t, e.vector), exact: i.exact };
    }
    case "scale":
      return Ft(e.shape, [n * e.vector[0], s * e.vector[1], r * e.vector[2]]);
    case "rotate": {
      let i = t;
      for (const [a, c] of [[[0, 0, 1], e.vector[2]], [[0, 1, 0], e.vector[1]], [[1, 0, 0], e.vector[0]]])
        c && (i = Zs(_a(a, c), i));
      return Ft(e.shape, i);
    }
    case "axisRotate":
      return Ft(e.shape, Zs(_a(e.vector, e.angle), t));
    case "mirror": {
      const i = Math.hypot(...e.vector);
      if (i < 1e-12)
        return Ft(e.shape, t);
      const a = e.vector.map((d) => d / i), c = 2 * ns(a, t);
      return Ft(e.shape, [n - c * a[0], s - c * a[1], r - c * a[2]]);
    }
    case "affine": {
      const i = e.matrix, a = Ft(e.shape, Zs([i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t));
      return { value: a.value + n * i[3] + s * i[7] + r * i[11], exact: a.exact };
    }
    case "repeat": {
      if (e.count < 1)
        return yr;
      const i = Ft(e.shape, t);
      return { value: i.value + Math.max(0, (e.count - 1) * ns(t, e.step)), exact: i.exact };
    }
    case "union":
    case "hull":
      return Lo(e.shapes.map((i) => Ft(i, t)));
    case "subtract":
      return al(e.shapes.map((i) => Ft(i, t)));
    case "intersect":
      return ll(e.shapes.map((i) => Ft(i, t)));
    case "minkowski":
      return cl(e.shapes.map((i) => Ft(i, t)));
    default:
      return Cs;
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
async function ul(e, t) {
  const n = hn(e);
  if (n.version < 5)
    throw new Error("No recorded library provenance for selected geometry; legacy fields are opaque.");
  if (!["stl", "3mf"].includes(t.format) || typeof t.filename != "string" || !t.filename.trim() || t.filename.length > 240 || /[\u0000-\u001f\u007f/\\]/.test(t.filename) || !(t.format === "stl" ? /\.stl$/i : /\.model$/i).test(t.filename))
    throw new Error("Attribution requires an STL or 3MF model part filename without a path.");
  if (!(t.bytes instanceof Uint8Array) || !t.bytes.byteLength)
    throw new Error("Attribution requires nonempty export bytes.");
  if (!tl(t.modificationNotes))
    throw new Error("Explicit export modification notes are required.");
  const s = [...t.rootIds ?? n.roots.filter((h) => _o(n, h))];
  if (!s.length || new Set(s).size !== s.length || s.some((h) => !_o(n, h)))
    throw new Error("Attribution requires distinct printable document roots.");
  const r = nl(n, t.format, s), o = [...r.records], i = r.nodes.map(({ id: h, provenanceIds: _ }) => ({ id: h, provenanceIds: [..._] }));
  if (!o.length)
    throw new Error("No recorded library provenance for selected geometry.");
  const a = t.bytes.slice(), { filename: c, format: d } = t, w = t.modificationNotes, x = new TextEncoder().encode(hc(n)), [k, E] = await Promise.all([Mr(a), Mr(x)]);
  return {
    format: "brickwright-model-attribution",
    version: 1,
    scope: "recorded-library-provenance",
    geometryBinding: "caller-supplied-export",
    output: { filename: c, format: d, sha256: k, bytes: a.byteLength, units: "mm", modificationNotes: w },
    project: { id: n.id, title: n.title, sha256: E, hashEncoding: "utf8-serializeDocument" },
    rootIds: s,
    nodes: i,
    records: o,
    ...r.terms.nonCommercial.length ? { nonCommercialUseConfirmed: !0 } : {}
  };
}
function Hd(e) {
  const t = [
    `Credits and licences for: ${e.project.title}`,
    "",
    `This model contains ${e.records.length} recorded source${e.records.length === 1 ? "" : "s"}. Keep these credits with the model when you share it.`,
    `Changes before this export: ${e.output.modificationNotes}`,
    ""
  ], n = fc(e.records);
  n.nonCommercial.length && t.push(`Non-commercial use only: ${n.nonCommercial.join(", ")}. Exported after the user confirmed non-commercial use.`, "");
  for (const { asset: s, selectedFile: r, modificationNotes: o } of e.records)
    t.push(`${s.title} (version ${s.version})`, `  Author: ${s.author}`, `  Licence: ${s.licence.spdx}`, `  Attribution: ${s.licence.attribution}`, `  Source: ${s.sourceUrl}`, `  File: ${r.url ?? r.path} (SHA-256 ${r.sha256})`, `  Changes when inserted: ${o}`, "");
  return t.join(`
`);
}
class Pa {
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
class rs {
  constructor(t) {
    Fe(this, "points");
    this.points = t;
  }
}
let Un = class {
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
}, Zd = class {
  constructor(t) {
    Fe(this, "value");
    this.value = t;
  }
}, ss = class {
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
const eo = Object.freeze({ steps: 2e4, loopIterations: 64, arrayItems: 256, callDepth: 32, astDepth: 128, astNodes: 8192 });
function Qd(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new br(m("Expected source text"), 0, "");
  let s = 0, r = 0, o = 0, i = !1, a = !1;
  const c = (L, R, z = "invalid-source") => {
    throw new br(L, R?.start ?? o, e, z);
  }, d = (L, R) => c(m`Unsupported JSCAD feature “${L}”`, R, "unsupported-feature"), w = (L) => {
    o = L.start, ++s > eo.steps && c(m("JSCAD evaluation budget exceeded"), L, "resource-limit");
  };
  new TextEncoder().encode(e).length > ms.sourceBytes && c(m("Source exceeds 32 KiB"));
  let x;
  try {
    x = Lc(e, { ecmaVersion: 2022, sourceType: "module" });
  } catch (L) {
    return L instanceof RangeError && c(m("JSCAD syntax nesting limit exceeded"), void 0, "resource-limit"), c(m("Invalid JavaScript syntax"), { start: L.pos ?? 0 });
  }
  const k = [{ node: x, depth: 0 }];
  let E = 0;
  for (; k.length; ) {
    const L = k.pop();
    (++E > 8192 || L.depth > 128) && c(m("JSCAD syntax tree limit exceeded"), L.node, "resource-limit");
    for (const R of Object.values(L.node))
      for (const z of Array.isArray(R) ? R : [R])
        z && typeof z == "object" && typeof z.type == "string" && k.push({ node: z, depth: L.depth + 1 });
  }
  const h = (L) => (["__proto__", "prototype", "constructor"].includes(L) && d(L), L), _ = () => /* @__PURE__ */ Object.create(null), N = (L) => typeof L == "object" && L !== null && Object.getPrototypeOf(L) === null, C = (L) => ((typeof L != "number" || !Number.isFinite(L) || Math.abs(L) > 1e9) && c(m("Expected a finite JSCAD number")), L), P = (L) => ((!Array.isArray(L) || L.length > eo.arrayItems) && c(m("Expected a bounded JSCAD array")), L), B = (L, R = 3) => {
    const z = P(L);
    return z.length !== R && c(m`Expected a JSCAD vector with ${R} components`), z.map(C);
  }, A = (L) => (L.length > eo.arrayItems && c(m("JSCAD array limit exceeded"), void 0, "resource-limit"), L), D = (L, R) => (L.length > ms.sourceBytes && c(m("JSCAD expanded source limit exceeded"), void 0, "resource-limit"), new Pa(L, R));
  function Z(L) {
    const R = [], z = (de, U = 0) => {
      if (U > 32 && c(m("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(de))
        for (const fe of de)
          z(fe, U + 1);
      else de instanceof Pa ? R.push(de) : c(m("Expected JSCAD solid geometry"));
      R.length > 256 && c(m("JSCAD array limit exceeded"), void 0, "resource-limit");
    };
    for (const de of L)
      z(de);
    return R;
  }
  const ee = (L) => (L.length > ms.sourceBytes && c(m("JSCAD generated profile exceeds source budget"), void 0, "resource-limit"), new rn([], L)), H = (L, R) => (R.length || c(m("JSCAD construction returned no solids")), R.length === 1 && L !== "hull" ? R[0] : D(`${L}(${R.map((z) => z.source).join(", ")})`)), W = new ss(), X = _(), te = _();
  X.exports = te, W.values.set("module", X), W.values.set("exports", te), W.values.set("require", new wn("require")), W.values.set("Math", new wn("Math")), W.values.set("undefined", void 0);
  function ie(L, R) {
    h(R);
    const z = L.find(R);
    return z || c(m`Unknown JSCAD name “${R}”`), z.values.get(R);
  }
  function le(L, R) {
    if (h(R), L instanceof wn)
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
      de || c(m`Unknown JSCAD name “${L.name}”`, L), de.constants.has(L.name) && d("const reassignment", L), de.values.set(L.name, R);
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
  function g(L, R, z) {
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
    switch (w(L), L.type) {
      case "Literal":
        return L.value === null || ["boolean", "string", "number"].includes(typeof L.value) ? (typeof L.value == "number" && C(L.value), typeof L.value == "string" && L.value.length > 1024 && d("long string", L), L.value) : d("literal", L);
      case "Identifier":
        return ie(R, L.name);
      case "ArrayExpression": {
        const z = [];
        for (const de of L.elements)
          de || d("array holes", L), de.type === "SpreadElement" ? z.push(...P(f(de.argument, R))) : z.push(f(de, R)), A(z);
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
        return (L.async || L.generator) && d("async/generator", L), new Un(L, R);
      case "CallExpression": {
        const z = f(L.callee, R), de = [];
        for (const U of L.arguments)
          U.type === "SpreadElement" ? de.push(...P(f(U.argument, R))) : de.push(f(U, R)), A(de);
        return o = L.start, M(z, de);
      }
      case "BinaryExpression":
        return g(L.operator, f(L.left, R), f(L.right, R));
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
        const z = L.operator === "=" ? f(L.right, R) : g(L.operator.slice(0, -1), f(L.left, R), f(L.right, R));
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
      z.type === "FunctionDeclaration" && ((z.async || z.generator) && d("async/generator", z), R.values.set(h(z.id.name), new Un(z, R)));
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
        return new Zd(L.argument ? f(L.argument, R) : void 0);
      case "BlockStatement":
        return u(L.body, new ss(R));
      case "EmptyStatement":
        return;
      case "IfStatement":
        return f(L.test, R) ? y(L.consequent, R) : L.alternate ? y(L.alternate, R) : void 0;
      case "ForStatement": {
        const z = new ss(R);
        L.init && (L.init.type === "VariableDeclaration" ? y(L.init, z) : f(L.init, z));
        let de = 0;
        for (; !L.test || f(L.test, z); ) {
          ++de > 64 && c(m("JSCAD loop limit exceeded"), L, "resource-limit");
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
        X.exports.main = L.declaration.type === "FunctionDeclaration" ? new Un(L.declaration, R) : f(L.declaration, R);
        return;
      }
      default:
        return d(L.type, L);
    }
  }
  function M(L, R) {
    ++r > 32 && c(m("JSCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (L instanceof Un) {
        const U = new ss(L.scope);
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
          const fe = _();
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
          ge > 32 && c(m("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(be) ? be.forEach((xe) => fe(xe, ge + 1)) : (U.push(be), A(U));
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
            return A(U.map((fe, be) => M(R[0], [fe, be, U])));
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
        const U = R[0] === void 0 ? _() : R[0];
        if (!N(U) || R.length > 1)
          return d(`${z} arguments`);
        const fe = z === "primitives.rectangle", be = fe ? ["size", "center"] : ["radius", "center", "segments"];
        for (const Ae of Object.keys(U))
          if (!be.includes(Ae))
            return d(`${z}.${Ae}`);
        const ge = B(U.center ?? [0, 0], 2), xe = fe ? B(U.size ?? [2, 2], 2) : z === "primitives.circle" ? [C(U.radius ?? 1), C(U.radius ?? 1)] : B(U.radius ?? [1, 1], 2);
        if (xe.some((Ae) => Ae <= 0) && c(m("Expected positive JSCAD profile dimensions")), fe) {
          const [Ae, _e] = xe.map((Ve) => Ve / 2);
          return new rn([[-Ae, -_e], [Ae, -_e], [Ae, _e], [-Ae, _e]].map((Ve) => Ve.map((qe, Qe) => C(qe + ge[Qe]))));
        }
        const De = C(U.segments ?? 32);
        return (!Number.isInteger(De) || De < 3 || De > 256) && c(m("JSCAD profile segments must be an integer from 3 to 256")), new rn(Array.from({ length: De }, (Ae, _e) => {
          const Ve = 2 * Math.PI * _e / De;
          return [C(ge[0] + xe[0] * Math.cos(Ve)), C(ge[1] + xe[1] * Math.sin(Ve))];
        }));
      }
      if (z.startsWith("transforms.") && R.slice(1).some((U) => U instanceof rn)) {
        const U = R.slice(1);
        if (!U.length || !U.every((Ae) => Ae instanceof rn))
          return d(`${z} mixed profiles/solids`);
        if (z === "transforms.transform") {
          const Ae = P(R[0]).map(C);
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
          Le || c(m("Transform axis must be nonzero"));
          const We = [1 - 2 * qe * qe / Le, -2 * qe * Qe / Le, 0, -2 * qe * Qe / Le, 1 - 2 * Qe * Qe / Le, 0];
          We[2] = Ve[0] - We[0] * Ve[0] - We[1] * Ve[1], We[5] = Ve[1] - We[3] * Ve[0] - We[4] * Ve[1];
          const $t = U.map((Mt) => ee(`affine2d(${We.join(",")}, ${Mt.source})`));
          return $t.length === 1 ? $t[0] : $t;
        }
        const fe = z.slice(11);
        let be = [0, 0], ge = [1, 1], xe = 0;
        if (fe === "translate") {
          const Ae = P(R[0]);
          Ae.length === 3 && C(Ae[2]) === 0 ? be = B(Ae.slice(0, 2), 2) : be = B(Ae, 2);
        } else if (fe === "translateX" || fe === "translateY")
          be[fe === "translateX" ? 0 : 1] = C(R[0]);
        else if (fe === "scale") {
          const Ae = P(R[0]);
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
        const fe = P(U.points).map((xe) => B(xe)), be = P(U.faces).map((xe) => P(xe).map(C)), ge = U.orientation ?? "outward";
        return ["outward", "inward"].includes(ge) ? D(`polyhedron([${fe.map((xe) => "[" + xe.join(",") + "]").join(",")}],[${be.map((xe) => "[" + (ge === "inward" ? [...xe].reverse() : xe).join(",") + "]").join(",")}])`) : d("polyhedron orientation");
      }
      if (z === "primitives.polygon") {
        const U = R[0];
        return !N(U) || Object.keys(U).some((fe) => !["points", "closed"].includes(fe)) || U.closed === !1 ? d("primitives.polygon options") : new rn(P(U.points).map((fe) => B(fe, 2)));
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
        const U = P(R[0]).map(C), fe = R[1];
        return R.length !== 2 || !(fe instanceof rs) || U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1 ? d("slice affine matrix") : new rs(fe.points.map((be) => [0, 1, 2].map((ge) => C(U[ge] * be[0] + U[4 + ge] * be[1] + U[8 + ge] * be[2] + U[12 + ge]))));
      }
      if (z === "extrusions.slice.fromPoints") {
        if (R.length !== 1)
          return d(z);
        const U = P(R[0]).map((fe) => {
          const be = P(fe);
          return be.length === 2 ? [...B(be, 2), 0] : B(be);
        });
        return U.length < 3 && c(m("Loft needs matching planar XY sections ordered along Z")), new rs(U);
      }
      if (z === "extrusions.extrudeFromSlices") {
        const U = R[0];
        if (!N(U) || R.length !== 2 || Object.keys(U).some((xe) => !["numberOfSlices", "callback", "capStart", "capEnd", "close", "repair"].includes(xe)) || !(U.callback instanceof Un))
          return d("extrudeFromSlices options/callback");
        if (U.capStart !== void 0 && U.capStart !== !0 || U.capEnd !== void 0 && U.capEnd !== !0 || U.close !== void 0 && U.close !== !1 || U.repair !== void 0 && typeof U.repair != "boolean")
          return d("uncapped or closed slice loft");
        const fe = C(U.numberOfSlices ?? 2);
        (!Number.isInteger(fe) || fe < 2) && c(m("Loft needs matching planar XY sections ordered along Z")), fe > 128 && c(m("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        const be = [];
        let ge = 0;
        for (let xe = 0; xe < fe; xe++) {
          const De = M(U.callback, [xe / (fe - 1), xe, R[1]]);
          if (De === null) {
            if (xe === 0 || xe === fe - 1)
              return d("skipped loft end cap");
            continue;
          }
          if (!(De instanceof rs))
            return d("extrudeFromSlices callback must return a slice or null");
          be.push(De.points), ge += De.points.length, ge > 4096 && c(m("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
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
        const U = R[0] === void 0 ? _() : R[0];
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !["innerRadius", "outerRadius", "innerSegments", "outerSegments", "innerRotation", "outerRotation", "startAngle"].includes(ge)))
          return d("torus options");
        const fe = C(U.outerRotation ?? 2 * Math.PI), be = C(U.startAngle ?? 0);
        return fe <= 0 || fe > 2 * Math.PI || be < 0 || be >= 2 * Math.PI ? d("torus angle interval") : D(`torus(${C(U.outerRadius ?? 4)},${C(U.innerRadius ?? 1)},${C(U.innerSegments ?? 32)},${C(U.outerSegments ?? 32)},${C(U.innerRotation ?? 0) * 180 / Math.PI},${fe * 180 / Math.PI},${be * 180 / Math.PI})`);
      }
      if (z === "primitives.ellipsoid" || z === "primitives.roundedCylinder") {
        const U = R[0] === void 0 ? _() : R[0], fe = z === "primitives.ellipsoid";
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !(fe ? ["radius", "center", "segments"] : ["radius", "height", "roundRadius", "center", "segments"]).includes(ge)))
          return d(z + " options");
        let be = fe ? `ellipsoid(${B(U.radius ?? [1, 1, 1]).join(",")},${C(U.segments ?? 32)})` : `roundedCylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},${C(U.roundRadius ?? 0.2)},${C(U.segments ?? 32)})`;
        return !fe && U.roundRadius === 0 && (be = `cylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},32)`), U.center !== void 0 && (be = `move([${B(U.center).join(",")}],${be})`), D(be);
      }
      if (z.startsWith("primitives.")) {
        const U = R[0] === void 0 ? _() : R[0];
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
              return d(m("Negative elliptical angles are not supported"));
            const Qe = 2 * Math.PI;
            let Le = qe % Qe - Ve % Qe;
            Le <= 0 && (Le += Qe);
            const We = Math.floor(ge * Le / Qe);
            if (We < 1)
              return d(m("Elliptical sector needs at least one angular segment"));
            xe = `ellipticFrustum(${De.join(",")},${Ae.join(",")},${C(U.height ?? 2)},${ge}${_e ? `,${Ve * 180 / Math.PI},${(Le === Qe ? Ve : qe) * 180 / Math.PI},${We}` : ""})`;
          } else
            xe = `frustum(${De[0]},${Ae[0]},${C(U.height ?? 2)},${ge})`;
        } else fe === "cylinder" ? xe = `cylinder(${C(U.radius ?? 1)}, ${C(U.height ?? 2)}, ${ge})` : xe = `sphere(${C(U.radius ?? 1)}, ${ge})`;
        return U.center !== void 0 && (xe = `move([${B(U.center).join(", ")}], ${xe})`), D(xe);
      }
      if (z === "transforms.transform") {
        const U = P(R[0]).map(C);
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
          const xe = P(R[0]);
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
  u(x.body, W);
  const T = h(n.entryPoint ?? "main"), q = X.exports, F = q instanceof Un && T === "main" ? q : N(q) ? q[T] : void 0;
  F instanceof Un || c(m`JSCAD file must export the function “${T}”`);
  const G = _(), V = {}, re = /* @__PURE__ */ new Map();
  if (N(q) && q.getParameterDefinitions) {
    const L = P(M(q.getParameterDefinitions, []));
    for (const R of L)
      (!N(R) || typeof R.name != "string") && c(m("Invalid JSCAD parameter definition")), R.type !== "group" && (h(R.name), ["number", "boolean", "string"].includes(typeof R.initial) || c(m("JSCAD parameter needs a scalar initial value")), Object.hasOwn(G, R.name) && c(m("Duplicate JSCAD parameter definition")), re.set(R.name, R), G[R.name] = R.initial, V[R.name] = R.initial);
  }
  for (const [L, R] of Object.entries(t)) {
    Object.hasOwn(G, L) || c(m`Unknown JSCAD parameter “${L}”`);
    let z = R;
    typeof G[L] == "number" && typeof R == "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(R.trim()) && (z = Number(R)), typeof G[L] == "boolean" && typeof R == "string" && ["true", "false"].includes(R.trim()) && (z = R.trim() === "true"), typeof z != typeof G[L] && c(m`Invalid JSCAD parameter “${L}”`), typeof z == "number" && C(z), G[L] = z, V[L] = z;
  }
  for (const [L, R] of re) {
    const z = G[L];
    typeof z == "number" && (R.type === "int" && !Number.isInteger(z) || typeof R.min == "number" && z < R.min || typeof R.max == "number" && z > R.max) && c(m`JSCAD parameter “${L}” is outside its declared range`), Array.isArray(R.values) && !R.values.includes(z) && c(m`Invalid JSCAD parameter “${L}”`);
  }
  const K = n.arguments ? [...n.arguments] : [G];
  if (n.arguments) {
    K.length > 64 && c(m("JSCAD argument limit exceeded"));
    for (const L of K)
      typeof L == "number" ? C(L) : (typeof L != "string" && typeof L != "boolean" || typeof L == "string" && L.length > 1024) && c(m("Invalid JSCAD entry argument"));
  }
  const ae = Z([M(F, K)]);
  ae.length || c(m("JSCAD construction returned no solids"));
  const pe = [m("JSCAD conversion is an evaluated snapshot; keep the original source for parametric edits.")];
  a && pe.push(m("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.")), ae.length > 1 && pe.push(m("Multiple JSCAD outputs are combined into one rigid body in the code editor.")), i && pe.push(m("Only whole-output JSCAD colours are retained in conversion metadata; face colours are not converted."));
  const ve = pe.map((L, R) => ({ id: R === 0 ? "jscad.parameters.snapshot" : L === m("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.") ? "jscad.extrusion.tessellation" : L === m("Multiple JSCAD outputs are combined into one rigid body in the code editor.") ? "jscad.outputs.combined" : "jscad.appearance.face-colours", message: L })), Ie = (L) => {
    const R = { version: 1, language: "brickwright-cad-script", parameters: {}, source: `// Converted JSCAD snapshot. Units: millimetres; rotations converted to degrees.
${ve.map((z) => "// Import notice: " + JSON.stringify(z)).join(`
`)}
return ${L.source.replace(/,\s*(?=(?:box|cylinder|sphere|move|rotate|scale|union|subtract|intersect)\()/g, `,
  `)};
` };
    try {
      Ht(R);
    } catch (z) {
      c(m`Converted JSCAD construction: ${z instanceof br ? z.detail : z instanceof Error ? z.message : String(z)}`, F.node);
    }
    return R;
  };
  return { program: Ie(H("union", ae)), outputs: ae.map((L) => ({ program: Ie(L), ...L.color ? { color: L.color } : {} })), warnings: pe, notices: ve, parameters: V, evaluatedSnapshot: !0 };
}
const zr = 60, eh = /* @__PURE__ */ new Set([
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
function th(e) {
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
function bs(e) {
  const t = e.args.map((n) => typeof n == "string" ? n : bs(n));
  if (e.name === "union" && t.length > zr)
    return bs(hr("union", Ra(t).map((n) => n.length === 1 ? n[0] : hr("union", n))));
  if (e.name === "subtract" && t.length > zr) {
    const [n, ...s] = t;
    return hr("subtract", [n, ...Ra(s).map((r) => r.length === 1 ? r[0] : bs(hr("union", r)))]);
  }
  return hr(e.name, t);
}
const Ra = (e) => Array.from({ length: Math.ceil(e.length / zr) }, (t, n) => e.slice(n * zr, (n + 1) * zr));
function nh(e) {
  const t = bs(th(e)), n = /* @__PURE__ */ new Map(), s = (d) => {
    const w = (n.get(d.text) ?? 0) + 1;
    if (n.set(d.text, w), w === 1)
      for (const x of d.args)
        typeof x != "string" && s(x);
  };
  s(t);
  const r = /* @__PURE__ */ new Map(), o = [], i = ms.statements - 1, a = (d) => {
    const w = r.get(d.text);
    if (w)
      return w;
    const x = `${d.name}(${d.args.map((E) => typeof E == "string" ? E : a(E)).join(", ")})`;
    if (d === t || n.get(d.text) < 2 || !eh.has(d.name) || x.length < 24 || o.length >= i)
      return x;
    const k = `part${r.size + 1}`;
    return r.set(d.text, k), o.push(`let ${k} = ${x};`), k;
  }, c = a(t);
  return [...o, `return ${c};`].join(`
`);
}
const Fo = 24, rh = 0.01, sh = 64, Ut = (e, t) => [e[0] - t[0], e[1] - t[1]], Wn = (e) => Math.hypot(e[0], e[1]), Cn = (e) => {
  const t = Wn(e);
  return [e[0] / t, e[1] / t];
};
function ii(e, t, n = Fo, s = rh, r = sh) {
  const o = Math.abs(t), i = Math.ceil(n * o / Math.PI), a = e > s && o > 1e-9 ? Math.ceil(o / (2 * Math.acos(Math.max(-1, 1 - s / e)))) : 2, c = Math.max(2, Math.min(r, Math.max(i, a)));
  return c % 2 === 1 && c < r ? c + 1 : c;
}
function fl(e, t, n, s) {
  const r = Wn(Ut(e, n)), o = Math.atan2(e[1] - n[1], e[0] - n[0]), i = ii(r, s), a = Ut(t, n), c = Math.sign(s);
  return { points: Array.from({ length: i }, (d, w) => w === i - 1 ? t : [n[0] + r * Math.cos(o + s * (w + 1) / i), n[1] + r * Math.sin(o + s * (w + 1) / i)]), tangent: Cn([-a[1] * c, a[0] * c]) };
}
function ai(e, t, n) {
  const s = Ut(t, e), r = Wn(s), o = Cn(s);
  if (Math.abs(n) < 1e-12)
    return { points: [t], tangent: o };
  const i = Math.abs(n), a = (r * r / 4 + i * i) / (2 * i), c = [-o[1], o[0]], d = Math.sign(n), w = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2], x = [w[0] + c[0] * d * (i - a), w[1] + c[1] * d * (i - a)];
  return fl(e, t, x, -d * 4 * Math.atan(2 * i / r));
}
const oh = (e, t, n) => ai(e, t, -n * Wn(Ut(t, e)) / 2);
function ih(e, t, n) {
  const s = Wn(Ut(t, e)) / 2, r = Math.abs(n);
  if (!(s < 1e-9 || r < s - 1e-9))
    return ai(e, t, Math.sign(n) * (r - Math.sqrt(Math.max(0, r * r - s * s))));
}
function ah(e, t, n) {
  const s = Cn(n), r = Ut(t, e), o = [-s[1], s[0]], i = o[0] * r[0] + o[1] * r[1], a = s[0] * r[0] + s[1] * r[1];
  if (Math.abs(i) < 1e-9 * Math.max(1, Wn(r)) && a > 0)
    return { points: [t], tangent: s };
  const c = (r[0] * r[0] + r[1] * r[1]) / (2 * i), d = [e[0] + o[0] * c, e[1] + o[1] * c];
  return fl(e, t, d, 2 * Math.atan2(i, a));
}
function ch(e) {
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
  return { points: n, tangent: Cn(Ut(e.at(-1), e[s])) };
}
function lh(e, t, n, s, r, o) {
  const i = r * Math.PI / 180, a = Math.cos(i), c = Math.sin(i);
  return Array.from({ length: o }, (d, w) => {
    const x = 2 * Math.PI * w / o, k = n * Math.cos(x), E = s * Math.sin(x);
    return [e + k * a - E * c, t + k * c + E * a];
  });
}
function uh(e, t, n, s, r, o, i) {
  const a = r * Math.PI / 180, c = Math.cos(a), d = Math.sin(a), w = (e[0] - t[0]) / 2, x = (e[1] - t[1]) / 2, k = c * w + d * x, E = -d * w + c * x, h = Math.max(1, Math.sqrt(k * k / (n * n) + E * E / (s * s)));
  n *= h, s *= h;
  const _ = Math.sqrt(Math.max(0, (n * n * s * s - n * n * E * E - s * s * k * k) / (n * n * E * E + s * s * k * k))) * (o === !i ? -1 : 1), N = _ * n * E / s, C = -_ * s * k / n, P = [c * N - d * C + (e[0] + t[0]) / 2, d * N + c * C + (e[1] + t[1]) / 2], B = Math.atan2((E - C) / s, (k - N) / n), A = Math.atan2((-E - C) / s, (-k - N) / n);
  let D = A - B;
  i && D > 0 && (D -= 2 * Math.PI), !i && D < 0 && (D += 2 * Math.PI);
  const Z = (te) => [P[0] + n * Math.cos(te) * c - s * Math.sin(te) * d, P[1] + n * Math.cos(te) * d + s * Math.sin(te) * c], ee = ii(Math.max(n, s), D), H = Math.sign(D), W = -n * Math.sin(A) * H, X = s * Math.cos(A) * H;
  return { points: Array.from({ length: ee }, (te, ie) => ie === ee - 1 ? t : Z(B + D * (ie + 1) / ee)), tangent: Cn([W * c - X * d, W * d + X * c]) };
}
function fh(e, t, n, s, r) {
  const o = r * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = n / 2, d = [];
  for (const [w, x] of [[s / 2, -Math.PI / 2], [-s / 2, Math.PI / 2]])
    for (let k = 0; k <= Fo; k++) {
      const E = x + Math.PI * k / Fo, h = w + c * Math.cos(E), _ = c * Math.sin(E);
      d.push([e + h * i - _ * a, t + h * a + _ * i]);
    }
  return d;
}
const dh = (e) => e.reduce((t, n, s) => {
  const r = e[(s + 1) % e.length];
  return t + n[0] * r[1] - r[0] * n[1];
}, 0) / 2;
function hh(e, t) {
  const n = Math.sign(dh(e)), s = e.length, r = e.map((o, i) => {
    const a = Cn(Ut(o, e[(i + s - 1) % s])), c = Cn(Ut(e[(i + 1) % s], o)), d = [-a[1] * n, a[0] * n], w = [-c[1] * n, c[0] * n], x = 1 + d[0] * w[0] + d[1] * w[1];
    return x < 1e-6 ? [NaN, NaN] : [o[0] + t * (d[0] + w[0]) / x, o[1] + t * (d[1] + w[1]) / x];
  });
  for (let o = 0; o < s; o++) {
    const i = Ut(e[(o + 1) % s], e[o]), a = Ut(r[(o + 1) % s], r[o]);
    if (!(i[0] * a[0] + i[1] * a[1] > 1e-9))
      return;
  }
  return r;
}
function mh(e, t) {
  const n = t / 2, s = [], r = [];
  for (let o = 0; o < e.length; o++) {
    const i = o ? Cn(Ut(e[o], e[o - 1])) : void 0, a = o + 1 < e.length ? Cn(Ut(e[o + 1], e[o])) : void 0, c = i ?? a, d = a ?? i, w = 1 + c[0] * d[0] + c[1] * d[1];
    if (w < 2 / 64)
      return;
    const x = [-(c[1] + d[1]) * n / w, (c[0] + d[0]) * n / w];
    s.push([e[o][0] + x[0], e[o][1] + x[1]]), r.unshift([e[o][0] - x[0], e[o][1] - x[1]]);
  }
  return [...s, ...r];
}
const Ur = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], dl = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], La = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Bo = (e) => Math.hypot(e[0], e[1], e[2]), hl = (e) => {
  const t = Bo(e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
}, ph = (e, t) => e.map((n) => Ur(n, t) + n[3]), gh = (e, t) => e.map((n) => Ur(n, t)), fn = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
};
function bh(e, t) {
  const n = [0, 1, 2].map((d) => t.map((w) => w[d])), s = Bo(n[0]), r = 1e-9 * Math.max(1, s * s);
  if (n.some((d) => Math.abs(Bo(d) - s) > r) || Math.abs(Ur(n[0], n[1])) + Math.abs(Ur(n[0], n[2])) + Math.abs(Ur(n[1], n[2])) > r)
    return;
  const o = e.patch, i = (d) => ph(t, d), a = (d) => hl(gh(t, d)), c = o.kind === "segment" ? { kind: o.kind, a: i(o.a), b: i(o.b) } : o.kind === "circle" ? { kind: o.kind, center: i(o.center), axis: a(o.axis), radius: o.radius * s } : o.kind === "disc" ? { kind: o.kind, origin: i(o.origin), normal: a(o.normal), radius: o.radius * s } : o.kind === "plane" ? { kind: o.kind, origin: i(o.origin), normal: a(o.normal) } : o.kind === "prism" ? { ...o, origin: i(o.origin), x: a(o.x), y: a(o.y), axis: a(o.axis), from: o.from * s, to: o.to * s, outlines: o.outlines.map((d) => d.map((w) => w.map((x) => x * s))) } : { ...o, origin: i(o.origin), axis: a(o.axis), radius: o.radius * s, from: o.from * s, to: o.to * s };
  return { ...e, patch: c };
}
function yh(e, t, n) {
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
function wh({ diameter: e, counterbore: t, countersink: n, tip: s }, r, o, i) {
  const a = (d, w, x) => `move([0, 0, ${fn((w + x) / 2)}], cylinder(${fn(d)}, ${fn(w - x)}))`, c = [a(e / 2, o, -r - i)];
  if (t && c.push(a(t.diameter / 2, o, -t.depth)), n) {
    const { diameter: w, slope: x } = n, k = (w - e) / 2 / x + 0.01;
    c.push(`move([0, 0, ${fn(0.01 - k / 2)}], frustum(${fn(e / 2)}, ${fn(w / 2 + 0.01 * x)}, ${fn(k)}))`);
  }
  return s !== void 0 && c.push(`move([0, 0, ${fn(-r - s / 2)}], frustum(0, ${fn(e / 2)}, ${fn(s)}))`), c;
}
function xh(e, t, n, s, r, o) {
  const i = e.diameter / 2, a = (k) => dl(n, s, k), c = (k, E) => ({ owners: t, slot: k, patch: E }), d = (k, E, h) => c(k, { kind: "circle", center: a(E), axis: s, radius: h }), w = e.countersink?.diameter ?? e.counterbore?.diameter ?? e.diameter, x = [
    // The far part of a through bore has another name in kernelCAD.
    c("wall", { kind: "cylinder", origin: n, axis: s, radius: i, from: 0, to: o ? 0.75 * r : r }),
    d("entry-rim", 0, w / 2)
  ];
  if (o ? x.push(d("exit-rim", r, i)) : e.tip !== void 0 ? x.push(c("floor", { kind: "cone", origin: n, axis: s, radius: i, from: r - 0.05, to: r + e.tip })) : x.push(c("floor", { kind: "disc", origin: a(r), normal: s, radius: i }), d("floor-rim", r, i)), e.counterbore) {
    const { diameter: k, depth: E } = e.counterbore;
    x.push(c("counterbore-wall", { kind: "cylinder", origin: n, axis: s, radius: k / 2, from: 0, to: E }), c("counterbore-floor", { kind: "disc", origin: a(E), normal: s, radius: k / 2 }));
  }
  return e.countersink && x.push(c("countersink-cone", { kind: "cone", origin: n, axis: s, radius: e.countersink.diameter / 2, from: 0, to: r })), x;
}
function Mh(e, t, n, s, r, o, i, a) {
  const c = Math.max(0, ...t.flat().map((d) => Math.hypot(d[0], d[1])));
  return [{ owners: e, slot: "wall", patch: { kind: "prism", origin: n, x: s, y: r, axis: o, from: 1e-3, to: i - 1e-3, outlines: t } }, ...a ? [] : [{ owners: e, slot: "floor", patch: { kind: "disc", origin: dl(n, o, i), normal: o, radius: c } }]];
}
function $h(e) {
  const t = [0, 1, 2].find((s) => Math.abs(e[s]) > 0.999);
  if (t !== void 0)
    return t === 2 ? { u: [1, 0, 0], v: [0, 1, 0] } : t === 0 ? { u: [0, 1, 0], v: [0, 0, 1] } : { u: [1, 0, 0], v: [0, 0, 1] };
  const n = hl(La(Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e));
  return { u: n, v: La(e, n) };
}
class Ot {
  constructor(t, n, s = !1) {
    Fe(this, "target");
    Fe(this, "ast");
    Fe(this, "lenient");
    this.target = t, this.ast = n, this.lenient = s;
  }
}
const Fa = ["face", "edge", "vertex", "connector", "part", "solid"];
function kh(e, t) {
  return t.length ? new Ot(e, { op: "entityFilter", query: t.length === 1 ? t[0].ast : { op: "intersection", queries: t.map((n) => n.ast) }, kind: e }) : new Ot(e, { op: "everything", kind: e });
}
function vh(e) {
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
const Nn = /\bkcadFeature_(\d+)\b/, to = (e) => `kcadFeature_${e}`;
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
const Sh = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], Eh = (e, t) => e.map((n) => [0, 1, 2, 3].map((s) => n[0] * t[0][s] + n[1] * t[1][s] + n[2] * t[2][s] + (s === 3 ? n[3] : 0))), ml = (e) => {
  const t = Math.hypot(...e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
};
function Ah(e) {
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
function Ch(e, t) {
  const [n, s, r] = ml(e), o = t * Math.PI / 180, i = Math.cos(o), a = Math.sin(o), c = 1 - i;
  return [[c * n * n + i, c * n * s - a * r, c * n * r + a * s, 0], [c * n * s + a * r, c * s * s + i, c * s * r - a * n, 0], [c * n * r - a * s, c * s * r + a * n, c * r * r + i, 0]];
}
function Ih(e, t) {
  switch (e) {
    case "move": {
      const n = Cr(t[0]);
      return [[1, 0, 0, n[0]], [0, 1, 0, n[1]], [0, 0, 1, n[2]]];
    }
    case "axisRotate":
      return Ch(Cr(t[0]), Number(t[1]));
    case "scale": {
      const [n, s, r] = Cr(t[0]);
      return [[n, 0, 0, 0], [0, s, 0, 0], [0, 0, r, 0]];
    }
    case "mirror": {
      const [n, s, r] = ml(Cr(t[0]));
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
function Oh(e, t, n, s) {
  const r = [], o = /* @__PURE__ */ new Map();
  for (const c of t) {
    const d = o.get(c.origin);
    d ? d.push(...c.labels) : o.set(c.origin, [...c.labels]);
  }
  const i = (c, d, w) => {
    for (const x of c) {
      const k = bh(x, w);
      k && r.push({ ...k, origin: d });
    }
  }, a = (c, d, w) => {
    const x = c.trim();
    if (w > 400 || r.length > 2e4)
      return;
    i(o.get(x) ?? [], x, d);
    const k = /^kcadFeature_(\d+)$/.exec(x);
    if (k) {
      const _ = Number(k[1]);
      i(s[_] ?? [], x, d), n[_] && a(n[_].source, d, w + 1);
      return;
    }
    const E = Ah(x);
    if (!E)
      return;
    const h = Ih(E.name, E.args);
    if (h)
      a(E.args.at(-1), Eh(d, h), w + 1);
    else if (["union", "subtract", "intersect"].includes(E.name))
      for (const _ of E.args)
        a(_, d, w + 1);
  };
  return a(e, Sh, 0), r;
}
const Rn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function pl(e, t, n, s) {
  let r = t;
  for (; r < n - 1 && e[r + 1] <= s; )
    r++;
  const o = [1], i = [], a = [];
  for (let c = 1; c <= t; c++) {
    i[c] = s - e[r + 1 - c], a[c] = e[r + c] - s;
    let d = 0;
    for (let w = 0; w < c; w++) {
      const x = a[w + 1] + i[c - w], k = x ? o[w] / x : 0;
      o[w] = d + a[w + 1] * k, d = i[c - w] * k;
    }
    o[c] = d;
  }
  return { first: r - t, values: o };
}
function jh(e, t) {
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
    const { first: x, values: k } = pl(n, s, o, w), E = Array(o).fill(0);
    return k.forEach((h, _) => {
      E[x + _] = h;
    }), E;
  }, a = t.map(i), c = e.map((w) => [...w]);
  if (r) {
    const w = (E, h) => {
      const _ = Array(o).fill(0);
      return _[E] = -1, _[h] = 1, _;
    }, x = n[s + 1] / s, k = (1 - n[n.length - s - 2]) / s;
    a.splice(1, 0, w(0, 1)), c.splice(1, 0, r[0].map((E) => E * x)), a.splice(a.length - 1, 0, w(o - 2, o - 1)), c.splice(c.length - 1, 0, r[1].map((E) => E * k));
  }
  const d = jh(a, c);
  return d && { degree: s, knots: n, points: d };
}
function Dh(e, t, n) {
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
      const C = h ?? [N[0] - _[0], N[1] - _[1]], P = Math.hypot(C[0], C[1]);
      return P > 1e-12 ? C.map((B) => B / P * Rn(_, N)) : void 0;
    }, x = w(t, e[0], e[1]), k = w(n, e[s - 2], e[s - 1]);
    if (!x || !k)
      return;
    const E = Array.from({ length: s - d + 1 }, (h, _) => i.slice(_, _ + d).reduce((N, C) => N + C, 0) / d);
    return no(e, i, a(d, E), d, [x, k]);
  }
  if (s === 2)
    return { degree: 1, knots: [0, 0, 1, 1], points: e };
  if (s === 3) {
    const d = i[1], w = (E) => {
      const h = [0, 1].map((N) => e[0][N] * (2 * E - d - 1) / d + e[1][N] * (2 * E - 1) / (d * (d - 1)) + e[2][N] * (2 * E - d) / (1 - d)), _ = Math.hypot(h[0], h[1]);
      return _ > 1e-12 ? h.map((N) => N / _ * o) : void 0;
    }, x = w(0), k = w(1);
    return x && k && no(e, i, a(3, [d]), 3, [x, k]);
  }
  const c = Array.from({ length: s - 4 }, (d, w) => {
    const x = (s - 1) * (w + 1) / (s - 3), k = Math.floor(x);
    return i[k] + (x - k) * ((i[k + 1] ?? 1) - i[k]);
  });
  return no(e, i, a(3, c), 3);
}
function Nh(e, t = 3, n, s) {
  const r = e.length;
  if (!Number.isInteger(t) || t < 1 || t > 25 || r < t + 1 || n && (n.length !== r || n.some((i) => !(i > 0))))
    return;
  const o = s ?? [...Array(t + 1).fill(0), ...Array.from({ length: r - t - 1 }, (i, a) => (a + 1) / (r - t)), ...Array(t + 1).fill(1)];
  if (!(o.length !== r + t + 1 || o.some((i, a) => !Number.isFinite(i) || a > 0 && i < o[a - 1]) || !(o[r] > o[t])))
    return { degree: t, knots: o, points: e, ...n ? { weights: n } : {} };
}
const Th = (e, t, n, s) => ({ degree: 3, knots: [0, 0, 0, 0, 1, 1, 1, 1], points: [e, t, n, s] });
function os({ degree: e, knots: t, points: n, weights: s }, r) {
  const { first: o, values: i } = pl(t, e, n.length, r), a = n[0].map(() => 0);
  let c = 0;
  return i.forEach((d, w) => {
    const x = d * (s?.[o + w] ?? 1);
    c += x, n[o + w].forEach((k, E) => {
      a[E] += x * k;
    });
  }), a.map((d) => d / c);
}
function _h(e, t = 64) {
  const { degree: n, knots: s, points: r } = e, o = s[n], i = s[r.length], a = os(e, i), c = os(e, o), d = r.reduce((_, N) => Math.max(_, Math.abs((N[0] - c[0]) * (a[1] - c[1]) - (N[1] - c[1]) * (a[0] - c[0])) / (Rn(c, a) || 1)), 0), w = r.reduce((_, N) => Math.max(_, Rn(N, c)), 0);
  if (n === 1 && r.length === 2 || Rn(c, a) > 1e-9 * w && d < 1e-9 * w)
    return [a];
  const x = [...new Set(s.slice(n, r.length + 1))], k = Math.max(3, Math.ceil(t / (x.length - 1))), E = [];
  for (let _ = 1; _ < x.length; _++)
    for (let N = 1; N <= k; N++)
      E.push(N === k ? os(e, x[_]) : os(e, x[_ - 1] + (x[_] - x[_ - 1]) * N / k));
  const h = [c, ...E];
  return E.map((_, N) => {
    if (N === E.length - 1)
      return _;
    const C = h[N], P = E[N + 1], B = Rn(C, _), A = Rn(_, P), D = Rn(C, P);
    if (!(B > 0 && A > 0 && D > 0))
      return _;
    const Z = -(P[1] - C[1]) / D, ee = (P[0] - C[0]) / D, H = (_[0] - C[0]) * Z + (_[1] - C[1]) * ee, W = H * (B * B - B * A + A * A) / (6 * B * A);
    return [_[0] + W * Z, _[1] + W * ee];
  });
}
const Vr = 1e-7, Ba = 0.1, It = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], zt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Dt = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Et = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], gl = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Is = (e) => Math.sqrt(Et(e, e)), cn = (e, t) => Is(It(e, t)), ci = (e) => Dt(e, 1 / Is(e));
function Ph(e, t, n, s) {
  const r = It(e, t), o = Math.cos(s), i = Math.sin(s);
  return zt(t, zt(zt(Dt(r, o), Dt(gl(n, r), i)), Dt(n, Et(n, r) * (1 - o))));
}
function Os(e) {
  let t = 0, n = [0, 0, 0], s = [0, 0, 0];
  for (let r = 0; r < e.length; r++) {
    const o = e[r], i = e[(r + 1) % e.length], a = cn(o, i);
    t += a, n = zt(n, Dt(zt(o, i), a / 2)), s = zt(s, [(o[1] - i[1]) * (o[2] + i[2]), (o[2] - i[2]) * (o[0] + i[0]), (o[0] - i[0]) * (o[1] + i[1])]);
  }
  return { pos: Dt(n, 1 / t), axis: ci(s) };
}
function za(e, t, n) {
  let s = zt(e, It(n.pos, t.pos)), r = t.axis, o = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, Et(r, o))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4)
    return s;
  const a = It(n.pos, t.pos);
  Et(a, r) < -1e-7 && (r = Dt(r, -1)), Et(a, o) < 1e-7 && (o = Dt(o, -1));
  const c = gl(r, o), d = zt(Dt(o, Et(a, r)), Dt(r, -Et(a, o))), w = Et(d, r), x = Et(d, o), k = w * x > 0 && Math.abs(w) > 1e-4 && Math.abs(x) > 1e-4 ? -1 : 1, E = Math.acos(Math.max(-1, Math.min(1, Et(r, o) / (Is(r) * Is(o)))));
  return s = Ph(s, n.pos, ci(c), E * k), s;
}
function Rh(e, t, n, s) {
  const r = It(t, e), o = It(s, n), i = It(e, n), a = Et(r, r), c = Et(r, o), d = Et(o, o), w = Et(r, i), x = Et(o, i), k = a * d - c * c;
  if (!(k <= 1e-24 * a * d))
    return { s: (c * x - d * w) / k, t: (a * x - c * w) / k };
}
function Ua(e, t, n) {
  const s = It(n, t);
  return Et(It(e, t), s) / Et(s, s);
}
function Lh(e, t, n) {
  const s = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: x } of e)
    for (let k = 0; k < 3; k++)
      s[k] = Math.min(s[k], x[k]), r[k] = Math.max(r[k], x[k]);
  const o = Math.hypot(r[0] - s[0], r[1] - s[1], r[2] - s[2]), i = zt(t, Dt(ci(It(n, t)), o)), a = [], c = (x) => x > 0 && x < 1;
  for (const x of e)
    for (const k of [t, i])
      a.push({ vertex: x, p: x.p, d: cn(k, x.p) });
  for (let x = 0; x < e.length; x++) {
    const k = e[x].p, E = e[(x + 1) % e.length].p;
    for (const h of [t, i]) {
      const _ = Ua(h, k, E);
      if (c(_)) {
        const N = zt(k, Dt(It(E, k), _));
        a.push({ edge: x, t: _, p: N, d: cn(h, N) });
      }
    }
  }
  for (const x of e) {
    const k = Ua(x.p, t, i);
    c(k) && a.push({ vertex: x, p: x.p, d: cn(x.p, zt(t, Dt(It(i, t), k))) });
  }
  for (let x = 0; x < e.length; x++) {
    const k = e[x].p, E = e[(x + 1) % e.length].p, h = Rh(t, i, k, E);
    if (!h || !c(h.s) || !c(h.t))
      continue;
    const _ = zt(k, Dt(It(E, k), h.t));
    a.push({ edge: x, t: h.t, p: _, d: cn(_, zt(t, Dt(It(i, t), h.s))) });
  }
  if (!a.length)
    return;
  const d = Math.min(...a.map((x) => x.d));
  let w;
  for (const x of a)
    x.d <= d + Vr && (!w || cn(n, x.p) < cn(n, w.p)) && (w = x);
  return w;
}
function Va(e, t, n, s, r) {
  const o = Lh(e, t, n);
  if (!o)
    return;
  if (o.vertex)
    return o.vertex;
  const i = o.edge, a = e[i], c = e[(i + 1) % e.length], d = o.t;
  let w;
  if (d < Ba ? w = a : 1 - d < Ba && (w = c), w && !s(w))
    return w;
  const x = cn(a.p, c.p);
  if (d * x < Vr || (1 - d) * x < Vr)
    return w;
  const k = { id: r(), p: o.p };
  return e.splice(i + 1, 0, k), k;
}
function Ja(e, t = "authored") {
  const n = e.length;
  if (n < 2)
    return e.map((N) => [...N]);
  if (e.every((N) => N.length === e[0].length))
    return t === "closest" ? bl(e) : e.map((N) => [...N]);
  let s = 0;
  const r = () => s++, o = e.map((N) => N.map((C) => ({ id: r(), p: C }))), i = e.map(Os), a = e.reduce((N, C) => N + C.length, 0), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
  for (let N = n - 1; N > 0; N--) {
    const C = [...o[N]];
    if (C.length > a)
      return;
    for (const P of C) {
      const B = za(P.p, i[N], i[N - 1]);
      if (cn(B, i[N - 1].pos) <= Vr)
        continue;
      const A = Va(o[N - 1], i[N - 1].pos, B, (D) => d.has(D.id), r);
      if (!A)
        return;
      c.set(P.id, A.id), d.add(A.id);
    }
  }
  const w = /* @__PURE__ */ new Map();
  for (const [N, C] of c)
    w.has(C) || w.set(C, N);
  const x = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map();
  for (const N of o[0]) {
    const C = [N.id];
    k.set(N.id, N.id);
    let P = N.id;
    for (; C.length < n && w.has(P) && (P = w.get(P), P !== N.id); )
      C.push(P), k.set(P, N.id);
    x.set(N.id, C);
  }
  const E = o[0].length;
  for (let N = 0; N < n - 1; N++) {
    const C = [...o[N]];
    if (C.length > a || C.length > E)
      return;
    for (const P of C) {
      const B = k.get(P.id);
      if (B === void 0)
        return;
      const A = x.get(B), D = new Set(o[N + 1].map((H) => H.id));
      if (A.some((H) => D.has(H)))
        continue;
      const Z = za(P.p, i[N], i[N + 1]);
      if (cn(Z, i[N + 1].pos) <= Vr)
        continue;
      const ee = Va(o[N + 1], i[N + 1].pos, Z, (H) => k.has(H.id), r);
      if (!ee)
        return;
      A.push(ee.id), k.set(ee.id, B);
    }
  }
  const h = o[0], _ = [h.map((N) => N.p)];
  for (let N = 1; N < n; N++) {
    const C = o[N];
    if (C.length !== h.length)
      return;
    const P = x.get(h[0].id)?.[N], B = x.get(h[1].id)?.[N], A = C.findIndex((H) => H.id === P), D = C.findIndex((H) => H.id === B);
    if (A < 0 || D < 0)
      return;
    const Z = C.length, ee = (A + 1) % Z === D ? 1 : (D + 1) % Z === A ? -1 : 0;
    if (!ee)
      return;
    _.push(Array.from({ length: Z }, (H, W) => C[((A + ee * W) % Z + Z) % Z].p));
  }
  return _;
}
function bl(e) {
  const t = Os(e[0]), n = [[...e[0]]];
  let s = t.pos;
  for (let r = 1; r < e.length; r++) {
    const o = e[r], i = o.length, a = n[r - 1];
    let c = Os(o).pos;
    const d = It(c, s);
    c = It(c, Dt(t.axis, Et(d, t.axis)));
    const w = It(s, c);
    let x = 1 / 0, k = 0, E = !0;
    const h = (_) => {
      let N = 0;
      for (let C = 0; C < i; C++)
        N += cn(a[C], zt(o[_(C)], w));
      return N;
    };
    for (let _ = 0; _ < i; _++) {
      const N = h((P) => (_ + P) % i);
      N < x && (x = N, k = _, E = !0);
      const C = h((P) => ((_ - P) % i + i) % i);
      C < x && (x = C, k = _, E = !1);
    }
    n.push(Array.from({ length: i }, (_, N) => o[E ? (k + N) % i : ((k - N) % i + i) % i])), s = c;
  }
  return n;
}
const Ka = (e) => Os(e).pos, li = [1, 0, 0, 0, 1, 0, 0, 0, 1], yl = () => ({ R: li, t: [0, 0, 0] }), Lr = (e) => ({ R: li, t: [e[0], e[1], e[2]] }), Fn = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, Fh = (e, t) => [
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
], gr = (e, t) => {
  const n = ui(e.R, t.t);
  return { R: Fh(e.R, t.R), t: [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]] };
}, is = (e, t) => {
  const n = ui(e.R, t);
  return [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]];
}, ro = (e, t) => Fn(ui(e.R, t));
function ys(e, t) {
  if (Math.abs(t) < 1e-12)
    return yl();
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
function qa(e, t, n) {
  return gr(gr(ys([1, 0, 0], e), ys([0, 1, 0], t)), ys([0, 0, 1], n));
}
function Bh(e) {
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
function zh(e, t, n, s) {
  const r = s ? -1 : 1;
  switch (e) {
    case "fastened":
    case "planar":
      return yl();
    case "revolute":
    case "cylindrical":
    case "pin_slot":
      return ys(n, r * (typeof t == "number" ? t : 0));
    case "prismatic": {
      const o = Fn(n), i = r * (typeof t == "number" ? t : 0);
      return Lr([o[0] * i, o[1] * i, o[2] * i]);
    }
    case "ball": {
      const o = Array.isArray(t) ? t : [0, 0, 0];
      return s ? qa(-o[0], -o[1], -o[2]) : qa(o[0], o[1], o[2]);
    }
  }
}
function Uh(e, t) {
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
function Vh(e, t, n, s) {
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
    for (let A = 0; A < B.length; A++) {
      const D = B[A], Z = r.get(D);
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
  const x = (P) => {
    const B = /* @__PURE__ */ new Map();
    for (const A of i)
      B.set(A.name, Lr(A.at));
    for (const A of a) {
      const D = B.get(A.parent), Z = P.has(A.mate) ? P.get(A.mate) : A.mate.pose, ee = zh(A.mate.kind, Z, A.parentConn.axis, !A.partIsA), H = gr(gr(gr(D, Lr(A.parentConn.origin)), ee), Lr([-A.childConn.origin[0], -A.childConn.origin[1], -A.childConn.origin[2]]));
      B.set(A.child, H);
    }
    return B;
  }, k = (P) => {
    const B = [];
    let A = 0, D;
    for (const Z of c) {
      const ee = is(P.get(Z.parent), Z.parentConn.origin), H = is(P.get(Z.child), Z.childConn.origin);
      let W = H[0] - ee[0], X = H[1] - ee[1], te = H[2] - ee[2];
      if (Z.mate.kind === "prismatic" || Z.mate.kind === "pin_slot") {
        const le = ro(P.get(Z.parent), Z.parentConn.axis), ce = W * le[0] + X * le[1] + te * le[2];
        let ue = 0;
        Z.mate.limitsMm && (ce < Z.mate.limitsMm[0] ? ue = ce - Z.mate.limitsMm[0] : ce > Z.mate.limitsMm[1] && (ue = ce - Z.mate.limitsMm[1]));
        const l = ce - ue;
        W -= l * le[0], X -= l * le[1], te -= l * le[2];
      }
      const ie = Math.hypot(W, X, te);
      ie > A && (A = ie, D = Z), B.push(W, X, te);
    }
    return { vec: B, maxGap: A, worst: D };
  }, E = /* @__PURE__ */ new Map();
  let h = x(E);
  if (c.length) {
    let P = k(h);
    if (P.maxGap > 1e-4) {
      const B = a.filter((ee) => ee.mate.pose === void 0 && (ee.mate.kind === "revolute" || ee.mate.kind === "cylindrical" || ee.mate.kind === "pin_slot" || ee.mate.kind === "prismatic")), A = (ee, H) => ee.mate.kind === "prismatic" && ee.mate.limitsMm ? Math.max(ee.mate.limitsMm[0], Math.min(ee.mate.limitsMm[1], H)) : ee.mate.kind !== "prismatic" && ee.mate.limitsDeg ? Math.max(ee.mate.limitsDeg[0], Math.min(ee.mate.limitsDeg[1], H)) : H, D = (ee) => {
        if (!B.length)
          return;
        const H = B.length, W = B.map((ce) => A(ce, ee)), X = (ce) => {
          const ue = /* @__PURE__ */ new Map();
          for (let l = 0; l < H; l++)
            ue.set(B[l].mate, ce[l]);
          return k(x(ue));
        };
        let te = X(W), ie = te.vec.reduce((ce, ue) => ce + ue * ue, 0), le = 0.01;
        for (let ce = 0; ce < 80 && te.maxGap > 1e-6; ce++) {
          const ue = te.vec.length, l = 1e-4, g = Array.from({ length: ue }, () => new Array(H).fill(0));
          for (let F = 0; F < H; F++) {
            const G = W.slice();
            G[F] += l;
            const V = X(G).vec;
            for (let re = 0; re < ue; re++)
              g[re][F] = (V[re] - te.vec[re]) / l;
          }
          const f = Array.from({ length: H }, (F, G) => Array.from({ length: H }, (V, re) => {
            let K = 0;
            for (let ae = 0; ae < ue; ae++)
              K += g[ae][G] * g[ae][re];
            return G === re ? K + le : K;
          })), u = Array.from({ length: H }, (F, G) => {
            let V = 0;
            for (let re = 0; re < ue; re++)
              V -= g[re][G] * te.vec[re];
            return V;
          }), y = Uh(f, u);
          if (!y) {
            le *= 10;
            continue;
          }
          const M = W.map((F, G) => A(B[G], F + Math.max(-30, Math.min(30, y[G])))), T = X(M), q = T.vec.reduce((F, G) => F + G * G, 0);
          if (q < ie) {
            for (let F = 0; F < H; F++)
              W[F] = M[F];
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
      Z && Z.maxGap <= 1e-3 && (B.forEach((ee, H) => E.set(ee.mate, Z.vals[H])), h = x(E), P = k(h)), P.maxGap > 1e-3 && s(P.worst.mate.name);
    }
  }
  for (const P of e) {
    if (!P.connectParent || o.get(P.name)?.length)
      continue;
    const B = r.get(P.connectParent), A = B ? h.get(B.name) : void 0;
    if (B && A) {
      const D = [P.at[0] - B.at[0], P.at[1] - B.at[1], P.at[2] - B.at[2]];
      h.set(P.name, gr(A, Lr(D)));
    }
  }
  const _ = [], N = /* @__PURE__ */ new Set(), C = (P, B, A) => `${P < B ? `${P}|${B}` : `${B}|${P}`}|${A}`;
  for (const P of t) {
    const B = r.get(P.partA), A = B?.connectors.get(P.connA), D = h.get(P.partA);
    if (!B || !A || !D)
      continue;
    const Z = P.kind === "revolute" || P.kind === "cylindrical" || P.kind === "pin_slot" ? "hinge" : P.kind === "prismatic" ? "slider" : P.kind === "ball" ? "pivot" : "fixed", ee = Z === "hinge" && P.limitsDeg ? [P.limitsDeg[0] * Math.PI / 180, P.limitsDeg[1] * Math.PI / 180] : Z === "slider" && P.limitsMm ? [P.limitsMm[0], P.limitsMm[1]] : void 0;
    _.push({ name: P.name, kind: Z, partA: P.partA, partB: P.partB, anchor: is(D, A.origin), axis: ro(D, A.axis), ...ee ? { limits: ee } : {} }), N.add(C(P.partA, P.partB, P.name));
  }
  for (const P of n) {
    const B = C(P.partA, P.partB, P.name);
    if (N.has(B))
      continue;
    const A = h.get(P.partA), D = r.get(P.partA), Z = A && D ? is(A, [P.anchor[0] - D.at[0], P.anchor[1] - D.at[1], P.anchor[2] - D.at[2]]) : P.anchor, ee = A ? ro(A, P.axis) : Fn(P.axis);
    _.push({ name: P.name, kind: "fixed", partA: P.partA, partB: P.partB, anchor: Z, axis: ee }), N.add(B);
  }
  return { transforms: h, joints: _ };
}
class so {
  constructor(t) {
    Fe(this, "regex");
    this.regex = t;
  }
}
class oo {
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
class Ya {
  constructor(t, n) {
    Fe(this, "shape");
    Fe(this, "edges");
    this.shape = t, this.edges = n;
  }
}
class io {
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
class as {
  constructor(t, n) {
    Fe(this, "assembly");
    Fe(this, "entry");
    this.assembly = t, this.entry = n;
  }
}
class Ir {
  constructor(t) {
    Fe(this, "name");
    Fe(this, "parts", []);
    Fe(this, "mates", []);
    Fe(this, "connections", []);
    this.name = t;
  }
}
class Or {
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
class Vn {
  constructor(t, n) {
    Fe(this, "lower");
    Fe(this, "upper");
    this.lower = t, this.upper = n;
  }
}
class ao {
  constructor(t) {
    Fe(this, "value");
    this.value = t;
  }
}
class Tn {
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
}, at = (e) => `[${e.map(Se).join(", ")}]`, jr = (e) => String(Object.is(e, -0) ? 0 : e);
function cs(e) {
  const t = `return ${e};`;
  try {
    return Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: t }), t;
  } catch (n) {
    if (!(n instanceof br) || n.code !== "resource-limit")
      throw n;
    return nh(e);
  }
}
function Jh(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new br(m("Expected source text"), 0, "");
  let s = 0, r = 0, o = 0, i;
  const a = /* @__PURE__ */ new Set(), c = [], d = [], w = [], x = [], k = { hole: 0, holes: 0, cutout: 0 }, E = (b, p, O = "invalid-source") => {
    throw new br(b, p?.start ?? o, e, O);
  }, h = (b, p) => E(m`Unsupported kernelCAD feature “${b}”`, p, "unsupported-feature"), _ = (b) => {
    o = b.start, ++s > it.steps && E(m("kernelCAD evaluation budget exceeded"), b, "resource-limit");
  };
  new TextEncoder().encode(e).length > it.sourceBytes && E(m("kernelCAD source exceeds 64 KiB"));
  const N = e.replace(/^export default /m, "return         ");
  let C;
  try {
    C = Lc(N, { ecmaVersion: 2022, sourceType: "script", allowReturnOutsideFunction: !0, allowAwaitOutsideFunction: !0 });
  } catch (b) {
    return b instanceof RangeError && E(m("kernelCAD syntax nesting limit exceeded"), void 0, "resource-limit"), E(m("Invalid JavaScript syntax; strip TypeScript annotations first"), { start: b.pos ?? 0 });
  }
  {
    const b = [C];
    let p = 0;
    for (; b.length; ) {
      const O = b.pop();
      ++p > it.astNodes && E(m("kernelCAD syntax tree limit exceeded"), O, "resource-limit");
      for (const v of Object.values(O))
        for (const se of Array.isArray(v) ? v : [v])
          se && typeof se == "object" && typeof se.type == "string" && b.push(se);
    }
  }
  const P = (b) => (["__proto__", "prototype", "constructor"].includes(b) && h(b), b), B = () => /* @__PURE__ */ Object.create(null), A = (b) => typeof b == "object" && b !== null && Object.getPrototypeOf(b) === null, D = (b) => (b instanceof Vn && h("shape.boundingBox side of a cut, intersected or partially revolved solid whose extreme is not certain"), typeof b == "string" && b.trim() !== "" && Number.isFinite(Number(b)) ? Number(b) : ((typeof b != "number" || !Number.isFinite(b) || Math.abs(b) > 1e9) && E(m("Expected a finite kernelCAD number")), b)), Z = (b) => typeof b == "number" && (b === 1 / 0 || b === -1 / 0) ? b : D(b), ee = (b) => typeof b == "number" && Number.isFinite(b) && Math.abs(b) <= Number.MAX_SAFE_INTEGER ? b : D(b), H = (b) => Array.isArray(b) ? b.map(H) : b !== null && typeof b == "object" ? Object.assign(B(), Object.fromEntries(Object.entries(b).filter(([p, O]) => P(p) && O !== void 0).map(([p, O]) => [p, H(O)]))) : b, W = (b) => ((!Array.isArray(b) || b.length > it.arrayItems) && E(m("Expected a bounded kernelCAD array")), b), X = (b, p = 3) => {
    const O = W(b);
    return O.length !== p && E(m`Expected a kernelCAD vector with ${p} components`), O.map(D);
  }, te = (b) => (b.length > it.arrayItems && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit"), b), ie = (b, p, O, v) => (b.length > it.expandedBytes && E(m("kernelCAD expanded source limit exceeded"), void 0, "resource-limit"), new xn(b, p, O, v)), le = (b) => (b instanceof xn || E(m("Expected kernelCAD solid geometry")), b), ce = (b, p, O) => {
    if (b === void 0)
      return B();
    if (!A(b))
      return h(`${O} options`);
    for (const v of Object.keys(b))
      p.includes(v) || h(`${O} option ${v}`);
    return b;
  }, ue = (b) => {
    if (b === void 0)
      return it.defaultSegments;
    const p = Math.round(D(b));
    return (p < 3 || p > 512) && E(m("kernelCAD segment count must be from 3 to 512")), p;
  };
  let l;
  const g = /* @__PURE__ */ Object.create(null), f = new Tn();
  for (const b of ["Math", "Object", "Number", "String", "Array", "meta", "param", "params", "presets", "assembly", "sheetMetal", "box", "cylinder", "sphere", "torus", "path", "helix", "extrudePolygon", "extrudeRect", "extrudeCircle", "extrudeRoundedRect", "filletPolygon", "prismSide", "prismSideY", "prismFront", "prismPlan", "union", "rib", "sketch", "spurGear", "Promise", "dfmSpec", "setCameraTarget", "setCameraDistance", "setRenderEnvironment", "animationView", "selectEdges", "JSON", "spring"])
    f.values.set(b, new dt(b));
  f.values.set("undefined", void 0), f.values.set("q", new dt("q")), f.values.set("kc", new dt("kc")), f.values.set("Infinity", 1 / 0);
  function u(b, p) {
    P(p);
    const O = b.find(p);
    return O || E(m`Unknown kernelCAD name “${p}”`), O.values.get(p);
  }
  function y(b, p, O) {
    if (P(p), b instanceof dt) {
      if (b.path === "Math" && p in { PI: 1, E: 1, SQRT2: 1, SQRT1_2: 1 })
        return Math[p];
      if (b.path === "kc" && p === "q")
        return new dt("q");
      if (b.receiver === void 0)
        return new dt(`${b.path}.${p}`);
    }
    if ((typeof b == "number" || typeof b == "string" || typeof b == "boolean") && p === "value")
      return b;
    if (typeof b == "string") {
      if (p === "length")
        return b.length;
      if (/^\d+$/.test(p))
        return b[Number(p)];
      if (["startsWith", "endsWith", "includes", "toUpperCase", "toLowerCase", "slice", "padStart", "split", "replace", "replaceAll", "trim"].includes(p))
        return new dt(`string.${p}`, b);
    }
    if (typeof b == "number" && ["toFixed", "add", "subtract", "multiply", "divide", "negate", "min", "max", "abs", "clamp"].includes(p))
      return new dt(`number.${p}`, b);
    if (b instanceof so && p === "test")
      return new dt("pattern.test", b);
    if (b instanceof oo) {
      if (p === "size")
        return b.map.size;
      if (["get", "set", "has", "keys", "values", "entries", "forEach"].includes(p))
        return new dt(`map.${p}`, b);
    }
    if (Array.isArray(b)) {
      if (p === "length")
        return b.length;
      if (["push", "concat", "map", "forEach", "slice", "filter", "reduce", "some", "every", "find", "findIndex", "includes", "indexOf", "splice", "join", "flatMap", "flat", "reverse", "fill", "at", "entries", "unshift", "sort"].includes(p))
        return new dt(`array.${p}`, b);
      if (/^\d+$/.test(p))
        return b[Number(p)];
    }
    if (b instanceof Ot)
      return p === "_kind" ? "kc.query" : p === "target" ? b.target : p === "lenient" ? b.lenient || void 0 : p === "ast" ? H(b.ast) : ["and", "or", "minus", "asLenient", "nth", "toString", "toJSON"].includes(p) ? new dt(`Query.${p}`, b) : h(`query ${p}`, O);
    if (b instanceof xn && p === "id") {
      let se = x.indexOf(b.source);
      return se < 0 && (se = x.push(b.source) - 1), `shape-${se + 1}`;
    }
    if (b instanceof as)
      return p === "name" ? b.entry.name : new dt(`PartRef.${p}`, b);
    if (b instanceof ar)
      return p === "partName" ? b.partName : p === "connector" ? b.connector : p === "origin" ? [...b.worldOrigin] : p === "axis" ? [...b.axis] : h(`connector property ${p}`, O);
    const v = b instanceof xn ? "Shape" : b instanceof ft ? "Sketch" : b instanceof io ? "PathBuilder" : b instanceof Ir ? "Assembly" : void 0;
    return v ? new dt(`${v}.${p}`, b) : A(b) ? b[p] : b == null ? E(m`Cannot read “${p}” of nothing`, O) : h(`property ${p}`, O);
  }
  function M(b, p) {
    const O = b.computed ? G(b.property, p) : b.property.name;
    return typeof O != "string" && typeof O != "number" && h("computed property", b), P(String(O));
  }
  function T(b, p, O, v = !1) {
    if (b.type === "Identifier") {
      P(b.name), O.values.set(b.name, p), v && O.constants.add(b.name);
      return;
    }
    if (b.type === "AssignmentPattern") {
      T(b.left, p === void 0 ? G(b.right, O) : p, O, v);
      return;
    }
    if (b.type === "ObjectPattern") {
      for (const se of b.properties)
        (se.type !== "Property" || se.computed) && h("destructuring", se), T(se.value, y(p, String(se.key.name ?? se.key.value)), O, v);
      return;
    }
    if (b.type === "ArrayPattern") {
      const se = W(p);
      b.elements.forEach((he, ye) => {
        he && (he.type === "RestElement" ? T(he.argument, se.slice(ye), O, v) : T(he, se[ye], O, v));
      });
      return;
    }
    h(b.type, b);
  }
  function q(b, p, O) {
    if (b.type === "Identifier") {
      const v = O.find(P(b.name));
      v || E(m`Unknown kernelCAD name “${b.name}”`, b), v.constants.has(b.name) && h("const reassignment", b), v.values.set(b.name, p);
      return;
    }
    if (b.type === "MemberExpression") {
      const v = G(b.object, O), se = M(b, O);
      if (A(v)) {
        v[se] = p;
        return;
      }
      if (Array.isArray(v) && /^\d+$/.test(se) && Number(se) < it.arrayItems) {
        v[Number(se)] = p;
        return;
      }
    }
    h("assignment target", b);
  }
  function F(b, p, O) {
    if (b === "===")
      return p === O;
    if (b === "!==")
      return p !== O;
    if (b === "==")
      return p == O;
    if (b === "!=")
      return p != O;
    if (b === "+" && (typeof p == "string" || typeof O == "string"))
      return String(p) + String(O);
    const v = ["<", "<=", ">", ">="].includes(b), se = v ? Z(p) : ee(p), he = v ? Z(O) : ee(O);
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
  function G(b, p) {
    switch (_(b), b.type) {
      case "Literal":
        if (b.value === null || ["boolean", "string", "number"].includes(typeof b.value))
          return b.value;
        if (b.regex) {
          const { pattern: O, flags: v } = b.regex;
          return (O.length > 1024 || !/^[gimsu]*$/.test(v)) && h("regular expression", b), new so(new RegExp(O, v.replace("g", "")));
        }
        return h("literal", b);
      case "TemplateLiteral":
        return b.quasis.map((O, v) => O.value.cooked + (v < b.expressions.length ? String(G(b.expressions[v], p)) : "")).join("");
      case "Identifier":
        return u(p, b.name);
      case "ArrayExpression": {
        const O = [];
        for (const v of b.elements)
          v || h("array holes", b), v.type === "SpreadElement" ? O.push(...W(G(v.argument, p))) : O.push(G(v, p)), te(O);
        return O;
      }
      case "ObjectExpression": {
        const O = B();
        for (const v of b.properties) {
          if (v.type === "SpreadElement") {
            const he = G(v.argument, p);
            if (!A(he))
              return h("object spread", v);
            for (const [ye, Me] of Object.entries(he))
              O[P(ye)] = Me;
            continue;
          }
          (v.type !== "Property" || v.kind !== "init" || v.method) && h("object property", v);
          const se = v.computed ? String(G(v.key, p)) : String(v.key.name ?? v.key.value);
          O[P(se)] = G(v.value, p);
        }
        return O;
      }
      case "MemberExpression": {
        const O = G(b.object, p);
        return b.optional && O == null ? void 0 : y(O, M(b, p), b);
      }
      case "ChainExpression":
        return G(b.expression, p);
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return b.generator && h("generator", b), new Or(b, p);
      case "CallExpression": {
        const O = G(b.callee, p);
        if (b.optional && O == null)
          return;
        const v = [];
        for (const se of b.arguments)
          se.type === "SpreadElement" ? v.push(...W(G(se.argument, p))) : v.push(G(se, p)), te(v);
        return o = b.start, wt(O, v);
      }
      case "NewExpression": {
        if (b.callee.type === "Identifier" && b.callee.name === "Array") {
          const v = b.arguments.map((se) => G(se, p));
          return wt(new dt("Array"), v);
        }
        if (b.callee.type !== "Identifier" || b.callee.name !== "Map")
          return h("new", b);
        const O = new oo();
        if (b.arguments[0])
          for (const v of W(G(b.arguments[0], p))) {
            const [se, he] = W(v);
            typeof se != "string" && typeof se != "number" && h("Map key", b), O.map.set(se, he);
          }
        return O;
      }
      case "BinaryExpression":
        if (b.operator === "in") {
          const O = G(b.left, p), v = G(b.right, p);
          return (typeof O == "string" || typeof O == "number") && A(v) ? Object.hasOwn(v, P(String(O))) : typeof O == "number" && Array.isArray(v) ? Number.isInteger(O) && O >= 0 && O < v.length : h("in", b);
        }
        return b.operator === "instanceof" ? h(b.operator, b) : F(b.operator, G(b.left, p), G(b.right, p));
      case "LogicalExpression": {
        const O = G(b.left, p);
        return b.operator === "&&" ? O && G(b.right, p) : b.operator === "||" ? O || G(b.right, p) : O ?? G(b.right, p);
      }
      case "ConditionalExpression":
        return G(G(b.test, p) ? b.consequent : b.alternate, p);
      case "UnaryExpression": {
        const O = G(b.argument, p);
        return b.operator === "!" ? !O : b.operator === "void" ? void 0 : b.operator === "-" ? -D(O) : b.operator === "+" ? D(O) : b.operator === "typeof" ? O instanceof Or || O instanceof dt ? "function" : O === null ? "object" : typeof O : h(b.operator, b);
      }
      case "AssignmentExpression": {
        if (["&&=", "||=", "??="].includes(b.operator))
          return h(b.operator, b);
        const O = b.operator === "=" ? G(b.right, p) : F(b.operator.slice(0, -1), G(b.left, p), G(b.right, p));
        return q(b.left, O, p), O;
      }
      case "UpdateExpression": {
        const O = D(G(b.argument, p)), v = O + (b.operator === "++" ? 1 : -1);
        return q(b.argument, v, p), b.prefix ? v : O;
      }
      case "AwaitExpression":
        return G(b.argument, p);
      // every value is already evaluated; await is the identity
      case "SequenceExpression": {
        let O;
        for (const v of b.expressions)
          O = G(v, p);
        return O;
      }
      default:
        return h(b.type, b);
    }
  }
  function V(b, p) {
    for (const O of b)
      O.type === "FunctionDeclaration" && (O.generator && h("generator", O), p.values.set(P(O.id.name), new Or(O, p)));
    for (const O of b) {
      const v = K(O, p);
      if (v)
        return v;
    }
  }
  function re(b, p) {
    const O = K(b, p);
    if (O !== "continue")
      return O;
  }
  function K(b, p) {
    switch (_(b), b.type) {
      case "VariableDeclaration":
        for (const O of b.declarations)
          T(O.id, O.init ? G(O.init, p) : void 0, p, b.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        i = G(b.expression, p);
        return;
      case "ReturnStatement":
        return new ao(b.argument ? G(b.argument, p) : void 0);
      case "BlockStatement":
        return V(b.body, new Tn(p));
      case "EmptyStatement":
        return;
      case "BreakStatement":
        return b.label && h("labelled break", b), "break";
      case "ContinueStatement":
        return b.label && h("labelled continue", b), "continue";
      case "IfStatement":
        return G(b.test, p) ? K(b.consequent, p) : b.alternate ? K(b.alternate, p) : void 0;
      case "ForStatement": {
        const O = new Tn(p);
        b.init && (b.init.type === "VariableDeclaration" ? K(b.init, O) : G(b.init, O));
        const v = b.init?.type === "VariableDeclaration" && b.init.kind === "let", se = (Me) => {
          if (!v)
            return Me;
          const $ = new Tn(p);
          for (const [I, j] of Me.values)
            $.values.set(I, j);
          return $;
        };
        let he = se(O), ye = 0;
        for (; !b.test || G(b.test, he); ) {
          ++ye > it.loopIterations && E(m("kernelCAD loop limit exceeded"), b, "resource-limit");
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
        const O = G(b.right, p), v = typeof O == "string" ? [...O] : W(O);
        v.length > it.loopIterations && E(m("kernelCAD loop limit exceeded"), b, "resource-limit");
        for (const se of v) {
          const he = new Tn(p);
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
        let O = 0;
        for (; G(b.test, p); ) {
          ++O > it.loopIterations && E(m("kernelCAD loop limit exceeded"), b, "resource-limit");
          const v = re(b.body, new Tn(p));
          if (v === "break")
            break;
          if (v)
            return v;
        }
        return;
      }
      case "ThrowStatement":
        return E(m("kernelCAD source threw an error"), b);
      case "SwitchStatement": {
        const O = G(b.discriminant, p), v = new Tn(p);
        let se = !1;
        for (const he of b.cases) {
          if (se || (se = he.test === null ? !1 : G(he.test, v) === O), !se)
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
  function pe(b, p, O, v) {
    Math.hypot(...p) < 1e-12 && E(m("Transform axis must be nonzero"));
    let se = `axisRotate(${at(p)}, ${Se(O)}, ${b.source})`;
    if (v !== void 0) {
      const he = X(v);
      se = `move(${at(he)}, axisRotate(${at(p)}, ${Se(O)}, move(${at(he.map((ye) => -ye))}, ${b.source})))`;
    }
    return ie(se, b.color);
  }
  function ve(b, p, O) {
    const [v, se] = b, [he, ye] = O, [Me, $] = p, I = 2 * (v * (ye - $) + he * ($ - se) + Me * (se - ye));
    if (Math.abs(I) < 1e-12)
      return [p];
    const j = ((v * v + se * se) * (ye - $) + (he * he + ye * ye) * ($ - se) + (Me * Me + $ * $) * (se - ye)) / I, S = ((v * v + se * se) * (Me - he) + (he * he + ye * ye) * (v - Me) + (Me * Me + $ * $) * (he - v)) / I, J = Math.hypot(v - j, se - S), Y = (Oe, Ne) => Math.atan2(Ne - S, Oe - j), Q = Y(v, se), oe = (Oe) => {
      for (; Oe < 0; )
        Oe += 2 * Math.PI;
      for (; Oe >= 2 * Math.PI; )
        Oe -= 2 * Math.PI;
      return Oe;
    }, ne = oe(Y(he, ye) - Q), me = oe(Y(Me, $) - Q), $e = ne <= me ? me : me - 2 * Math.PI, we = ii(J, $e, it.arcSegments);
    return Array.from({ length: we }, (Oe, Ne) => Ne === we - 1 ? p : [j + J * Math.cos(Q + $e * (Ne + 1) / we), S + J * Math.sin(Q + $e * (Ne + 1) / we)]);
  }
  const Ie = (b) => `polygonGenerated2d(pointConcat(${Array.from({ length: Math.ceil(b.length / 256) }, (p, O) => `pointConcat(${b.slice(O * 256, O * 256 + 256).map((v) => `point(${Se(v[0])}, ${Se(v[1])})`).join(", ")})`).join(", ")}))`;
  function L(b) {
    if (b.length > 1024)
      return [b];
    let p = 0;
    for (const Me of b)
      p = Math.max(p, Math.abs(Me[0]), Math.abs(Me[1]));
    const O = 1e-9 * Math.max(1, p), v = b.slice();
    for (let Me = 0, $ = !0; $ && Me < 64; Me++) {
      $ = !1;
      for (let I = 0; I < v.length && !$; I++)
        for (let j = 0; j < v.length && !$; j++) {
          const S = v[j], J = v[(j + 1) % v.length];
          if (I === j || I === (j + 1) % v.length)
            continue;
          const Y = J[0] - S[0], Q = J[1] - S[1], oe = Y * Y + Q * Q;
          if (oe < O * O)
            continue;
          const ne = ((v[I][0] - S[0]) * Y + (v[I][1] - S[1]) * Q) / oe;
          ne <= 1e-9 || ne >= 1 - 1e-9 || Math.hypot(S[0] + ne * Y - v[I][0], S[1] + ne * Q - v[I][1]) < O && (v.splice(j + 1, 0, [...v[I]]), $ = !0);
        }
    }
    const se = (Me) => Me.reduce(($, I, j) => {
      const S = Me[(j + 1) % Me.length];
      return $ + I[0] * S[1] - S[0] * I[1];
    }, 0) / 2, he = (Me, $) => {
      const I = Me.filter((j, S) => Math.hypot(j[0] - Me[(S + 1) % Me.length][0], j[1] - Me[(S + 1) % Me.length][1]) >= O);
      if (I.length < 3 || Math.abs(se(I)) < O)
        return [];
      if ($ < 64) {
        for (let j = 0; j < I.length; j++)
          for (let S = j + 2; S < I.length; S++)
            if (!(j === 0 && S === I.length - 1) && Math.hypot(I[j][0] - I[S][0], I[j][1] - I[S][1]) < O)
              return [...he(I.slice(j, S), $ + 1), ...he([...I.slice(S), ...I.slice(0, j)], $ + 1)];
      }
      return [I];
    }, ye = he(v, 0);
    return ye.length ? ye : [b];
  }
  const R = (b) => {
    if (b.expression)
      return b.expression;
    if (!b.circle && b.contours.length === 1) {
      const p = L(b.contours[0]);
      if (p.length > 1 || p[0] !== b.contours[0] && p[0].length !== b.contours[0].length)
        return z(new ft(p));
    }
    return z(b);
  }, z = (b) => b.circle ? `move2d(${Se(b.circle.cx)}, ${Se(b.circle.cy)}, circle2d(${Se(b.circle.r)}))` : b.contours.length === 1 && b.contours[0].length > 256 ? Ie(b.contours[0]) : b.contours.length === 1 ? `polygon2d(${JSON.stringify(b.contours[0].map((p) => p.map((O) => Number(Se(O)))))})` : `polygon2d(${JSON.stringify(b.contours.flat().map((p) => p.map((O) => Number(Se(O)))))}, ${JSON.stringify(b.contours.reduce((p, O) => {
    const v = p.flat().length;
    return p.push(O.map((se, he) => v + he)), p;
  }, []))})`;
  function de(b, p, O) {
    if (b.length < 3 || p === 0)
      return b;
    const v = [];
    for (let se = 0; se < b.length; se++) {
      const he = b[(se + b.length - 1) % b.length], ye = b[se], Me = b[(se + 1) % b.length], $ = [he[0] - ye[0], he[1] - ye[1]], I = [Me[0] - ye[0], Me[1] - ye[1]], j = Math.hypot(...$), S = Math.hypot(...I);
      if (j < 1e-12 || S < 1e-12) {
        v.push(ye);
        continue;
      }
      const J = [$[0] / j, $[1] / j], Y = [I[0] / S, I[1] / S], Q = Math.max(-1, Math.min(1, J[0] * Y[0] + J[1] * Y[1])), oe = Math.acos(Q);
      if (oe < 1e-6 || Math.PI - oe < 1e-6) {
        v.push(ye);
        continue;
      }
      let ne = p / Math.tan(oe / 2);
      ne = Math.min(ne, j / 2, S / 2);
      const me = ne * Math.tan(oe / 2), $e = [ye[0] + J[0] * ne, ye[1] + J[1] * ne], we = [ye[0] + Y[0] * ne, ye[1] + Y[1] * ne], Oe = [J[0] + Y[0], J[1] + Y[1]], Ne = Math.hypot(...Oe), Je = me / Math.sin(oe / 2), Te = [ye[0] + Oe[0] / Ne * Je, ye[1] + Oe[1] / Ne * Je], Ye = Math.atan2($e[1] - Te[1], $e[0] - Te[0]);
      let et = Math.atan2(we[1] - Te[1], we[0] - Te[0]) - Ye;
      for (; et > Math.PI; )
        et -= 2 * Math.PI;
      for (; et < -Math.PI; )
        et += 2 * Math.PI;
      for (let Ue = 0; Ue <= O; Ue++)
        v.push([Te[0] + me * Math.cos(Ye + et * Ue / O), Te[1] + me * Math.sin(Ye + et * Ue / O)]);
    }
    return v.length > it.arrayItems && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit"), v;
  }
  const U = /* @__PURE__ */ new WeakMap(), fe = /* @__PURE__ */ new WeakMap(), be = (b) => b.reduce((p, O, v) => {
    const se = b[(v + 1) % b.length];
    return p + O[0] * se[1] - se[0] * O[1];
  }, 0);
  function ge(b, p, O = 6, v = 24) {
    const se = be(b) < 0 ? b.slice().reverse() : b, he = se.length;
    se.some((S) => p.radius + S[0] <= 0) && E(m("kernelCAD helix sweep profile crosses the helix axis"));
    const ye = Math.max(2, Math.ceil(p.turns * v)), Me = Math.max(1, Math.min(Math.floor((512 - 2 * he) / (2 * he)), Math.floor((512 - he) / he) - 1)), $ = (S) => {
      const J = 2 * Math.PI * p.turns * S / ye, Y = p.start + J, Q = Math.cos(Y), oe = Math.sin(Y), ne = p.pitch * J / (2 * Math.PI);
      return se.map(([me, $e]) => [(p.radius + me) * Q, (p.radius + me) * oe, $e + ne]);
    }, I = [], j = [];
    {
      const S = se.map((oe, ne) => ne), J = (oe, ne, me) => (ne[0] - oe[0]) * (me[1] - oe[1]) - (ne[1] - oe[1]) * (me[0] - oe[0]), Y = (oe, ne, me, $e) => J(ne, me, oe) >= -1e-12 && J(me, $e, oe) >= -1e-12 && J($e, ne, oe) >= -1e-12;
      let Q = S.length * S.length + 4;
      for (; S.length > 3 && Q-- > 0; ) {
        let oe = !1;
        for (let ne = 0; ne < S.length; ne++) {
          const me = S[(ne + S.length - 1) % S.length], $e = S[ne], we = S[(ne + 1) % S.length];
          if (!(J(se[me], se[$e], se[we]) <= 1e-12) && !S.some((Oe) => Oe !== me && Oe !== $e && Oe !== we && Y(se[Oe], se[me], se[$e], se[we]))) {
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
      const J = Math.min(ye, S + Me), Y = [], Q = [];
      for (let me = S; me <= J; me++)
        Y.push(...$(me));
      for (let me = 0; me < J - S; me++)
        for (let $e = 0; $e < he; $e++) {
          const we = ($e + 1) % he, Oe = me * he + $e, Ne = me * he + we, Je = (me + 1) * he + we, Te = (me + 1) * he + $e;
          Q.push([Oe, Ne, Je], [Oe, Je, Te]);
        }
      const oe = (J - S) * he;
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
  function xe(b, p) {
    const O = b.reduce((Y, Q) => Y + Q.length, 0), v = Math.max(6, Math.min(24, Math.floor(190 / (Math.max(1, O) * Math.max(0.5, p.turns)))));
    if (b.length === 1)
      return ge(b[0], p, 6, v);
    const se = (Y, Q) => {
      let oe = !1;
      for (let ne = 0, me = Q.length - 1; ne < Q.length; me = ne++) {
        const [$e, we] = Q[ne], [Oe, Ne] = Q[me];
        we > Y[1] != Ne > Y[1] && Y[0] < (Oe - $e) * (Y[1] - we) / (Ne - we) + $e && (oe = !oe);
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
      return ge(b[0], p, 6, v);
    const Me = he.map((Y) => ge(Y, p, 6, v)), $ = Me.length === 1 ? Me[0] : `union(${Me.join(", ")})`;
    if (!ye.length)
      return $;
    const I = Math.min(5e-3, Math.max(1e-3, p.turns * 2e-3)), j = { radius: p.radius, pitch: p.pitch, turns: p.turns + 2 * I, start: p.start - 2 * Math.PI * I }, S = ye.map((Y) => ge(Y.map(([Q, oe]) => [Q, oe - p.pitch * I]), j, 6, v)), J = S.length === 1 ? S[0] : `union(${S.join(", ")})`;
    return `subtract(${$}, ${J})`;
  }
  function De(b, p) {
    const O = 2 * Math.PI, v = (Me) => (Me % O + O) % O, se = b.map((Me, $) => {
      const I = Ka(Me), j = be(Me) > 0, S = (oe) => v(Math.atan2(oe[1] - I[1], oe[0] - I[0])), J = j ? Me : Me.slice().reverse(), Y = new Set(j ? p[$] : p[$].map((oe) => Me.length - 1 - oe)), Q = J.map(S);
      return { points: J, corners: Y, angles: Q, seen: J.every((oe, ne) => {
        const me = v(Q[(ne + 1) % J.length] - Q[ne]);
        return me > 1e-9 && me < Math.PI;
      }) };
    });
    if (se.some((Me) => !Me.seen))
      return;
    const he = [];
    for (const Me of se)
      for (const $ of Me.corners)
        he.some((I) => Math.abs(v(I - Me.angles[$] + Math.PI) - Math.PI) < 1e-6) || he.push(Me.angles[$]);
    if (he.sort((Me, $) => Me - $), he.length < 3 || he.length > 256)
      return;
    const ye = se.map(({ points: Me, corners: $, angles: I }) => {
      const j = [], S = [], J = [];
      he.forEach((Q, oe) => {
        const ne = v(he[(oe + 1) % he.length] - Q) || O;
        S.push(j.length);
        const me = I.findIndex(($e) => Math.abs(v($e - Q + Math.PI) - Math.PI) < 1e-6);
        if (me >= 0)
          j.push(Me[me]), J.push(me);
        else {
          const $e = I.findIndex((Ue, Ge) => v(Q - Ue) < v(I[(Ge + 1) % I.length] - Ue)), we = Me[$e], Oe = Me[($e + 1) % Me.length], Ne = [-Math.sin(Q), Math.cos(Q)], Je = Ka(Me), Te = (we[0] - Je[0]) * Ne[0] + (we[1] - Je[1]) * Ne[1], Ye = (Oe[0] - Je[0]) * Ne[0] + (Oe[1] - Je[1]) * Ne[1], et = Te / (Te - Ye);
          j.push(we.map((Ue, Ge) => Ue + (Oe[Ge] - Ue) * et)), J.push($e + et);
        }
        I.map(($e, we) => ({ i: we, d: v($e - Q) })).filter(($e) => $e.d > 1e-6 && $e.d < ne - 1e-6 && !$.has($e.i)).sort(($e, we) => $e.d - we.d).forEach(($e) => {
          j.push(Me[$e.i]), J.push($e.i);
        });
      });
      const Y = Me.length;
      return { ring: j, marks: S, at: J.map((Q) => Q % Y) };
    });
    return { rings: ye.map((Me) => Me.ring), starts: ye.map((Me) => Me.marks), at: ye.map((Me) => Me.at) };
  }
  function Ae(b, p, O, v) {
    const se = p.map((I, j) => I.map((S) => [b[j][S][0], b[j][S][1], b[j][S][2]])), he = !O && se[0].length > 2 ? bl(se) : se, ye = se[0].length, Me = b.map((I, j) => {
      const S = he[j].map((Y) => se[j].indexOf(Y)), J = (S[1] - S[0] + ye) % ye === 1;
      return S.map((Y, Q) => {
        const oe = p[j][J ? Y : S[(Q + 1) % ye]], ne = p[j][J ? (Y + 1) % ye : Y], me = (ne - oe + I.length) % I.length || I.length, $e = Array.from({ length: me + 1 }, (we, Oe) => {
          const Ne = (oe + Oe) % I.length;
          return { p: I[Ne], f: Oe / me, w: O?.[j][Ne] };
        });
        if (O && me > 1) {
          const we = v[j], Oe = $e[0].w, Ne = (Te) => ((Te - Oe) % we + we) % we || 0, Je = Ne($e[me].w) || we;
          for (const Te of $e.slice(1, -1))
            Te.f = Ne(Te.w) / Je;
        }
        return J ? $e : $e.reverse().map((we) => ({ ...we, f: 1 - we.f }));
      });
    }), $ = (I, j) => {
      let S = 0;
      for (; S < I.length - 2 && I[S + 1].f <= j + 1e-12; )
        S++;
      const J = (j - I[S].f) / (I[S + 1].f - I[S].f);
      return J < 1e-9 ? I[S].p : I[S].p.map((Y, Q) => Y + (I[S + 1].p[Q] - Y) * J);
    };
    return Me.map((I) => I.flatMap((j, S) => {
      const J = Math.max(...Me.map((Y) => Y[S].length - 1));
      return Array.from({ length: J }, (Y, Q) => $(j, Q / J));
    }));
  }
  function _e(b, p, O) {
    const v = Ja(b, "closest");
    if (!v)
      return h("loft sections that the polar rule cannot match");
    const se = [], he = [], ye = (S) => se.push([...S]) - 1, Me = v.map((S) => S.map(ye)), $ = Me[0].length;
    for (let S = 0; S + 1 < v.length; S++)
      for (let J = 0; J < $; J++) {
        const Y = (J + 1) % $, Q = Me[S][J], oe = Me[S][Y], ne = Me[S + 1][Y], me = Me[S + 1][J];
        if (Xf(se[Q], se[oe], se[ne], se[me])) {
          const $e = ye([0, 1, 2].map((we) => (se[Q][we] + se[oe][we] + se[ne][we] + se[me][we]) / 4));
          he.push([Q, oe, $e], [oe, ne, $e], [ne, me, $e], [me, Q, $e]);
        } else
          he.push([Q, oe, ne], [Q, ne, me]);
      }
    const I = (S, J, Y) => {
      const Q = ye(J ?? [0, 1, 2].map((oe) => S.reduce((ne, me) => ne + se[me][oe], 0) / S.length));
      for (let oe = 0; oe < $; oe++) {
        const ne = [S[oe], S[(oe + 1) % $], Q];
        he.push(Y ? ne.reverse() : ne);
      }
    };
    if (I(Me[0], p, !0), I(Me.at(-1), O, !1), se.length > 512 || he.length > 512)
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
  function Ve(b, p, O) {
    const v = () => h("sweep along a rail other than an exact helix");
    if (O.section !== void 0 || O.spine !== void 0 && O.spine !== "polyline" && O.spine !== "smooth" || O.transitionMode !== void 0 && O.transitionMode !== "right" && O.transitionMode !== "round" || !Array.isArray(p))
      return v();
    const se = (je, Re, rt = 1) => je.map((ot, tt) => ot + Re[tt] * rt), he = (je, Re) => je.reduce((rt, ot, tt) => rt + ot * Re[tt], 0), ye = (je) => Math.hypot(...je), Me = (je) => je.map((Re) => Re / ye(je)), $ = (je, Re) => [je[1] * Re[2] - je[2] * Re[1], je[2] * Re[0] - je[0] * Re[2], je[0] * Re[1] - je[1] * Re[0]], I = p.map((je) => X(je)), j = D(O.bendRadius ?? 0);
    if (I.length < 2 || I.length > 256)
      return v();
    if (O.spine === "smooth" && I.length > 2)
      return h("sweep along a smooth rail");
    if (ye(I[0]) > 1e-9)
      return h("sweep along a rail that does not start at the origin");
    const S = I.slice(1).map((je, Re) => se(je, I[Re], -1));
    S.some((je) => ye(je) < 1e-9) && E(m("A kernelCAD rail needs distinct points"));
    const J = S.map(Me), Y = !b.circle && !b.expression && b.contours.length === 1 && U.has(b.contours[0]) ? b.contours[0] : void 0, Q = Y ? Math.hypot(Y[0][0], Y[0][1]) : 0, ne = !!Y && Q > 0 && Y.every((je, Re) => {
      const rt = Y[(Re + 1) % Y.length], ot = Math.abs(je[0] * rt[1] - je[1] * rt[0]) / Q ** 2;
      return Math.abs(Math.hypot(je[0], je[1]) - Q) < 1e-9 * Q && ot < Math.sin(Math.PI / 12) && je[0] * rt[0] + je[1] * rt[1] > 0;
    }) ? Q : b.circle && Math.hypot(b.circle.cx, b.circle.cy) < 1e-9 ? b.circle.r : void 0, me = Math.abs(J[0][2]) > 1 - 1e-12, $e = (je) => Math.max(96, Math.min(256, Math.ceil(12 * Math.PI / je))), we = 0.2, Oe = (je, Re, rt) => {
      const ot = he(Re, rt), tt = $(Re, rt), kt = ye(tt);
      if (kt < 1e-12)
        return je;
      const Lt = tt.map((nn) => nn / kt);
      return se(se(je.map((nn) => nn * ot), $(Lt, je), kt), Lt, he(Lt, je) * (1 - ot));
    };
    let Ne = [0, 0];
    if (ne === void 0 && !b.ring && !me) {
      if (b.expression || b.contours.length !== 1)
        return h("sweep of a profile with holes to the side");
      const je = b.contours[0], Re = U.get(je)?.map((rt) => je[rt]) ?? je;
      Ne = b.circle ? [b.circle.cx, b.circle.cy] : [0, 1].map((rt) => Re.reduce((ot, tt) => ot + tt[rt], 0) / Re.length);
    }
    const Je = J[0].map((je) => -je), Te = (je) => me ? je : Oe(je, [0, 0, 1], Je);
    let Ye = Te([1, 0, 0]), et = Te([0, 1, 0]), Ue = se([Ne[0], Ne[1], 0], Te([-Ne[0], -Ne[1], 0]));
    const Ge = he(Ue, J[0]);
    Ue = se(Ue, J[0], -Ge);
    const Ee = b.contours[0]?.length && !b.expression ? b.contours.flat() : void 0, Ce = (je) => se(se(Ue, Ye, je[0]), et, je[1]), Be = ne ?? b.ring?.outer ?? (Ee ? Math.max(...Ee.map((je) => ye(Ce(je)))) : void 0), Pe = (je, Re, rt, ot, tt) => `affine([${[0, 1, 2].flatMap((kt) => [Re[kt], rt[kt], ot[kt], je[kt]]).map((kt) => jr(Math.abs(kt) < 1e-15 ? 0 : kt)).join(", ")}], ${tt})`, Xe = (je) => {
      const Re = Me($(je, Math.abs(je[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
      return [Re, $(je, Re)];
    }, lt = S.map((je, Re) => [Re ? 0 : Ge, ye(je) + (Re === S.length - 1 ? Ge : 0)]), Yt = S.map(() => 0), yn = S.map(() => []), Dn = [], Gr = [], zn = 4 * ((Be ?? 0) + Math.abs(Ge) + S.reduce((je, Re) => je + ye(Re), 0)), Wr = ne === void 0 ? R(b) : `circle2d(${Se(ne)}, ${it.defaultSegments})`;
    Gr.push({ x: Ye, y: et, at: Ue });
    for (let je = 1; je < S.length; je++) {
      const Re = J[je - 1], rt = J[je], ot = Math.acos(Math.max(-1, Math.min(1, he(Re, rt)))), tt = Gr[je - 1];
      if (Gr.push({ x: Oe(tt.x, Re, rt), y: Oe(tt.y, Re, rt), at: Oe(tt.at, Re, rt) }), ot < 1e-9)
        continue;
      if (Math.PI - ot < 0.02)
        return h("sweep rail that turns back on itself");
      if (Be === void 0)
        return h("sweep of a combined profile round a corner");
      const kt = Me(se(rt, Re, -he(Re, rt))), Lt = kt.map((vt) => -vt), nn = $(Lt, Re), vr = (vt) => `affine2d(${[he(tt.x, Lt), he(tt.y, Lt), vt + he(tt.at, Lt), he(tt.x, nn), he(tt.y, nn), he(tt.at, nn)].map((un) => jr(Math.abs(un) < 1e-15 ? 0 : un)).join(", ")}, ${Wr})`, Qn = ne !== void 0;
      if (j > 0 && ot >= 0.08) {
        j <= (Qn ? ne : Ee ? Math.max(...Ee.map((un) => he(se(se(tt.at, tt.x, un[0]), tt.y, un[1]), kt))) : Be) && E(m("The kernelCAD bend radius must be larger than the pipe"));
        const vt = j * Math.tan(ot / 2);
        Yt[je - 1] += vt, Yt[je] += vt, lt[je - 1][1] -= vt, lt[je][0] += vt, Dn.push(Pe(se(se(I[je], Re, -vt), kt, j), Lt, Re, nn, `revolve(${Qn ? `move2d(${Se(j)}, 0, ${Wr})` : vr(j)}, ${Se(ot * 180 / Math.PI)}, ${$e(ot)})`));
      } else if (O.transitionMode === "round" && ot >= we) {
        if (!Ee && ne === void 0 && !b.ring)
          return v();
        (Qn || !Ee || Ee.some((vt) => he(se(se(tt.at, tt.x, vt[0]), tt.y, vt[1]), Lt) > 1e-9)) && Dn.push(Pe(I[je], Lt, Re, nn, `revolve(intersect2d(${Qn ? Wr : vr(0)}, move2d(${Se(zn / 2)}, 0, rectangle2d(${Se(zn)}, ${Se(2 * zn)}, true))), ${Se(ot * 180 / Math.PI)}, ${$e(ot)})`));
      } else {
        const vt = Me(se(Re, rt)), un = Be * Math.tan(ot / 2) + Be / 10, Xr = (Sr) => {
          const [Jl, Kl] = Xe(Sr);
          return Pe(se(I[je], Sr, zn / 2), Jl, Kl, Sr, `box(${Se(zn)}, ${Se(zn)}, ${Se(zn)})`);
        };
        lt[je - 1][1] += un, lt[je][0] -= un, yn[je - 1].push(Xr(vt)), yn[je].push(Xr(vt.map((Sr) => -Sr)));
      }
    }
    return S.some((je, Re) => Yt[Re] > ye(je) + 1e-9) && E(m("A leg of the kernelCAD rail is too short for its bends")), S.forEach((je, Re) => {
      const [rt, ot] = lt[Re], tt = ot - rt;
      if (tt < 1e-9)
        return;
      const { x: kt, y: Lt, at: nn } = Gr[Re], vr = $(kt, Lt), Qn = he(vr, J[Re]) > 0, vt = ne !== void 0 ? (() => {
        const [un, Xr] = Xe(J[Re]);
        return Pe(se(I[Re], J[Re], (rt + ot) / 2), un, Xr, J[Re], `cylinder(${Se(ne)}, ${Se(tt)})`);
      })() : Pe(se(se(I[Re], nn), J[Re], Qn ? rt : ot), kt, Lt, vr, `extrudeProfile(${Se(tt)}, ${Wr})`);
      Dn.push(yn[Re].length ? `subtract(${vt}, ${yn[Re].join(", ")})` : vt);
    }), ie(Dn.length === 1 ? Dn[0] : `union(${Dn.join(", ")})`, void 0, Dn.length === 1 ? void 0 : { kind: "union", items: Dn });
  }
  const qe = { xy: [0, 0, 1], xz: [0, 1, 0], yz: [1, 0, 0] };
  function Qe(b, p) {
    if (typeof b == "string" && qe[b])
      return { normal: qe[b], origin: [0, 0, 0] };
    if (A(b) && typeof b.plane == "string" && qe[b.plane] && Object.keys(b).every((O) => O === "plane" || O === "offset")) {
      const O = qe[b.plane], v = D(b.offset ?? 0);
      return { normal: O, origin: O.map((se) => se * v) };
    }
    if (p === "mirror" && A(b) && b.normal !== void 0 && Object.keys(b).every((O) => O === "normal" || O === "origin")) {
      const O = X(b.normal);
      return Math.hypot(...O) < 1e-12 && E(m("Transform axis must be nonzero")), { normal: O, origin: X(b.origin) };
    }
    return h(`${p} plane`);
  }
  const Le = (b, { normal: p, origin: O }) => O.every((v) => v === 0) ? `mirror(${at(p)}, ${b.source})` : `move(${at(O)}, mirror(${at(p)}, move(${at(O.map((v) => -v))}, ${b.source})))`, We = (b, p, O, v) => b.expression ? new ft([], void 0, O(b.expression)) : new ft(b.contours.map((se) => {
    const he = se.map(p), ye = U.get(se);
    return ye && U.set(he, ye), he;
  }), b.circle && v?.(b.circle));
  function $t(b, p, O, v) {
    const se = ce(O, v === "extrude" ? ["twistAngle", "taperDeg", "symmetric", "faceLabels"] : ["twistAngle", "faceLabels"], v), he = D(se.twistAngle ?? 0), ye = D(se.taperDeg ?? 0), Me = se.symmetric === !0;
    if (p <= 0 && E(m("Expected a positive kernelCAD extrusion depth")), (he !== 0 || Me) && ye !== 0 || he !== 0 && Me)
      return h(`${v} with two of twistAngle, taperDeg and symmetric`);
    let $;
    if (ye !== 0) {
      Math.abs(ye) >= 90 && E(m("Expected a kernelCAD taper between -90 and 90 degrees"));
      const j = p * Math.tan(ye * Math.PI / 180);
      if (b.circle) {
        const S = b.circle.r - j;
        S <= 0 && E(m("The kernelCAD taper closes the profile")), $ = `move(${at([b.circle.cx, b.circle.cy, p / 2])}, frustum(${Se(b.circle.r)}, ${Se(S)}, ${Se(p)}))`;
      } else {
        if (b.expression || b.contours.length !== 1 || b.contours[0].length > 256)
          return h(`${v} taperDeg of a profile with holes`);
        const S = hh(b.contours[0], j);
        if (!S)
          return E(m("The kernelCAD taper closes the profile"));
        $ = `loft([[${b.contours[0].map((J) => at([J[0], J[1], 0])).join(", ")}], [${S.map((J) => at([J[0], J[1], p])).join(", ")}]])`;
      }
    } else
      $ = he === 0 ? `extrudeProfile(${Se(p)}, ${R(b)})` : `extrudeProfile(${Se(p)}, ${R(b)}, ${Se(he)}, ${Math.min(4096, Math.max(1, Math.ceil(Math.abs(he))))})`;
    const I = ie(Me ? `move(${at([0, 0, -p / 2])}, ${$})` : $);
    for (const { name: j, from: S, to: J } of b.labels) {
      const Y = (Q, oe) => [0, 1].map((ne) => Q(S[ne], J[ne]) + oe);
      w.push({ origin: I.source, name: j, edges: { within: { min: [...Y(Math.min, -1e-3), -1e-3], max: [...Y(Math.max, 1e-3), p + 1e-3] } } });
    }
    return Mt(I.source, se.faceLabels), I;
  }
  function Mt(b, p) {
    if (p !== void 0) {
      if (!A(p))
        return h("faceLabels");
      for (const [O, v] of Object.entries(p))
        w.push({ origin: b, name: O, face: Vt(v, "faceLabels") });
    }
  }
  function st(b, p) {
    if (Nn.test(b.source))
      return h(`${p} after a fillet, chamfer, shell or draft`);
    let O;
    try {
      O = Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: cs(b.source) }).shape;
    } catch {
      return h(`${p} of a part over the CAD Script limits`);
    }
    const v = Qs(O);
    return [...v.min, ...v.max].some((se) => se === void 0) ? h(`${p} of a cut or intersected solid whose bounds are not certain`) : { min: v.min, max: v.max };
  }
  const en = { top: [2, 1, 0, 1], bottom: [2, -1, 0, 1], front: [1, -1, 0, 2], back: [1, 1, 0, 2], left: [0, -1, 1, 2], right: [0, 1, 1, 2] }, tn = (b, p, O, v) => v ? !1 : n.features ? !0 : h(typeof O == "string" && O in en ? `shape.${p} on a solid other than a box or cylinder` : `${p} face ${typeof O == "string" ? O : "selector"}`);
  function In(b, p) {
    if (typeof p != "string" || !b.frame)
      return;
    const O = w.filter((j) => j.name === p && j.face && zo(b.source, j.origin, c)), v = O.length === 1 ? O[0].face : void 0, se = v && "side" in v ? v.side : p, he = en[se];
    if (!he)
      return;
    const [ye, Me, $, I] = he;
    return { frame: b.frame, n: ye, sign: Me, ua: $, va: I };
  }
  const qr = (b, p, O) => b === 2 ? p > 0 ? O : `axisRotate([1, 0, 0], 180, ${O})` : b === 1 ? `axisRotate([1, 0, 0], ${p > 0 ? -90 : 90}, ${O})` : p > 0 ? `axisRotate([1, 1, 1], 120, ${O})` : `axisRotate([0, 0, 1], 90, axisRotate([1, 0, 0], -90, ${O}))`, On = (b, p, O, v) => Array.from({ length: v }, (se, he) => [b + O * Math.cos(2 * Math.PI * he / v), p + O * Math.sin(2 * Math.PI * he / v)]), Pl = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }, Xn = (b, p) => {
    if (typeof b == "string") {
      const v = /^([+-]?)([xyz])$/i.exec(b);
      return v ? Pl[v[2].toUpperCase()].map((se) => v[1] === "-" ? -se : se) : h(`${p} ${b}`);
    }
    const O = X(b);
    return Math.hypot(...O) < 1e-12 && E(m("Transform axis must be nonzero")), O;
  }, bi = (b) => {
    const p = ["atX", "atY", "atZ"].map((O) => b[O] === void 0 ? void 0 : D(b[O]));
    return p.some((O) => O !== void 0) ? { at: p } : {};
  }, kr = (b, p) => b[p] === void 0 ? {} : { [p]: D(b[p]) }, Rl = { PLANE: "plane", CYLINDER: "cylinder", CYLINDRE: "cylinder", CONE: "cone", SPHERE: "sphere", TORUS: "torus" };
  function Vt(b, p) {
    if (b instanceof Ot)
      return b.target !== "face" && b.target !== "any" ? h(`${p} face by a query for ${b.target}s`) : { query: b.ast };
    if (typeof b == "string") {
      if (b in en)
        return { side: b };
      const ye = /^@kc\[([^/\]]+)\/(?:face|edge)\/([^/\]]+)\]$/.exec(b), Me = /^([A-Za-z][\w-]*)\.(.+)$/.exec(b);
      return ye ? { label: ye[2], ...ye[1] === "base" ? {} : { owner: ye[1] } } : Me ? { label: Me[2], owner: Me[1] } : /^[\w-]+$/.test(b) ? { label: b } : h(`${p} at the named face '${b}'`);
    }
    const O = A(b) ? ce(b, ["atX", "atY", "atZ", "containsPoint", "byNormal", "parallelTo", "parallel", "extreme", "minArea", "maxArea", "ofSurfaceType", "tolerance"], `${p} face`) : h(`${p} face`), v = O.parallelTo ?? O.parallel, se = { XY: [0, 0, 1], XZ: [0, 1, 0], YZ: [1, 0, 0] }, he = O.ofSurfaceType === void 0 ? void 0 : Rl[String(O.ofSurfaceType)] ?? h(`${p} face of type ${String(O.ofSurfaceType)}`);
    return {
      ...bi(O),
      ...O.containsPoint === void 0 ? {} : { contains: X(O.containsPoint) },
      ...O.byNormal === void 0 ? {} : { normal: Xn(O.byNormal, `${p} face normal`) },
      ...v === void 0 ? {} : { parallel: typeof v == "string" && se[v] || Xn(v, `${p} face`) },
      ...O.extreme === void 0 ? {} : { extreme: Xn(O.extreme, `${p} face`) },
      ...kr(O, "minArea"),
      ...kr(O, "maxArea"),
      ...kr(O, "tolerance"),
      ...he ? { surface: he } : {}
    };
  }
  const Ll = { LINE: "line", CIRCLE: "circle", ELLIPSE: "ellipse" };
  function _s(b, p, O) {
    if (b === void 0)
      return { all: !0 };
    if (b instanceof Ot)
      return b.target === "edge" ? { query: b.ast } : { faces: [Vt(b, p)] };
    if (b instanceof Ya)
      return O && b.shape.source === O.source ? b.edges : h(`${p} edges selected on another shape`);
    if (typeof b == "string")
      return { faces: [Vt(b, p)] };
    if (!A(b))
      return h(`${p} edges chosen by a query object or an earlier selection`);
    if ("face" in b)
      return ce(b, ["face"], `${p} edges`), { faces: (Array.isArray(b.face) ? b.face : [b.face]).map((I) => Vt(I, p)) };
    const v = ce(b, ["atX", "atY", "atZ", "near", "within", "parallel", "parallelTo", "perpendicular", "perpendicularTo", "convex", "concave", "ofCurveType", "tolerance", "angleTolerance", "ofFace"], `${p} edges`), se = v.parallel ?? v.parallelTo, he = v.perpendicular ?? v.perpendicularTo, ye = v.ofCurveType === void 0 ? void 0 : Ll[String(v.ofCurveType)] ?? h(`${p} edges of type ${String(v.ofCurveType)}`);
    for (const I of ["convex", "concave"])
      if (v[I] !== void 0 && typeof v[I] != "boolean")
        return h(`${p} edges option ${I}`);
    const Me = v.convex !== void 0 ? v.convex : v.concave !== void 0 ? !v.concave : void 0;
    if (v.convex !== void 0 && v.concave !== void 0 && v.convex === v.concave)
      return h(`${p} edges both convex and concave`);
    let $;
    if (v.within !== void 0) {
      const I = ce(v.within, ["min", "max", "xMin", "xMax", "yMin", "yMax", "zMin", "zMax"], `${p} edges within`), j = (S, J) => I[S] !== void 0 ? X(I[S]) : ["x", "y", "z"].map((Y) => I[Y + J] === void 0 ? void 0 : D(I[Y + J]));
      $ = { min: j("min", "Min"), max: j("max", "Max") };
    }
    return {
      ...bi(v),
      ...se === void 0 ? {} : { parallel: Xn(se, `${p} edges along`) },
      ...he === void 0 ? {} : { perpendicular: Xn(he, `${p} edges across`) },
      ...Me === void 0 ? {} : { convex: Me },
      ...ye ? { curve: ye } : {},
      ...kr(v, "tolerance"),
      ...kr(v, "angleTolerance"),
      ...$ ? { within: $ } : {},
      ...v.ofFace === void 0 ? {} : { ofFace: Vt(v.ofFace, p) }
    };
  }
  function Fl(b, p, O) {
    const v = `shape.${p}`, se = e.slice(0, o).split(`
`).length, he = ($) => {
      const I = D($);
      return I >= 0.01 && I <= 1e4 || E(m("Fillet and chamfer sizes must be between 0.01 and 10000 mm")), I;
    };
    if (p === "draft") {
      const $ = ce(O[1], ["face", "neutralPlane", "pullDir"], v), I = D(O[0]);
      if (Math.abs(I) >= 0.01 && Math.abs(I) <= 89 || E(m("The draft angle must be between 0.01 and 89 degrees, or negative to tilt the other way")), $.face === void 0)
        return h(`${v} without a face`);
      c.push({ operation: p, source: b.source, line: se, draft: { angle: I, faces: (Array.isArray($.face) ? $.face : [$.face]).map((j) => Vt(j, v)), ...$.neutralPlane === void 0 ? {} : { neutral: Vt($.neutralPlane, v) }, ...$.pullDir === void 0 ? {} : { pull: Xn($.pullDir, `${v} pull direction`) } } });
    } else if (p === "shell") {
      const $ = ce(O[1], ["face", "direction", "closed"], v);
      if ($.direction !== void 0 && $.direction !== "inward" && $.direction !== "outward")
        return h(`${v} direction ${String($.direction)}`);
      if ($.face === void 0 != ($.closed === !0))
        return h(`${v} without an open face`);
      c.push({ operation: p, source: b.source, wall: he(O[0]), open: $.face === void 0 ? [] : (Array.isArray($.face) ? $.face : [$.face]).map((I) => Vt(I, v)), ...$.direction === "outward" ? { outward: !0 } : {}, line: se });
    } else if (Array.isArray(O[0])) {
      const $ = p === "fillet" ? "radius" : "distance";
      O[0].length || E(m("Expected a bounded kernelCAD array")), c.push({ operation: p, source: b.source, line: se, groups: O[0].map((I) => {
        const j = ce(I, ["edges", $], `${v} group`);
        return { size: he(j[$]), edges: _s(j.edges, v, b) };
      }) });
    } else {
      if (A(O[0]) || p === "fillet" && O.length > 2)
        return h(`${v} with a radius that changes along the edge`);
      let $;
      if (O[2] !== void 0) {
        const I = ce(O[2], ["distance2", "angleDeg", "face"], v);
        if (I.distance2 === void 0 == (I.angleDeg === void 0))
          return h(`${v} without one second leg`);
        const j = I.face ?? (typeof O[1] == "string" ? O[1] : A(O[1]) && Object.keys(O[1]).length === 1 ? O[1].face : void 0);
        if (j === void 0 || Array.isArray(j))
          return h(`${v} with two legs and no face to measure on`);
        $ = { ...I.distance2 !== void 0 ? { distance2: he(I.distance2) } : { angle: D(I.angleDeg) }, on: Vt(j, v) };
      }
      c.push({ operation: p, source: b.source, line: se, groups: [{ size: he(O[0]), edges: _s(O[1], v, b) }], ...$ ? { leg: $ } : {} });
    }
    c.length > 64 && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit");
    const ye = c.at(-1).groups, Me = p !== "shell" && p !== "draft" && ye?.length === 1 && ("all" in ye[0].edges || Object.keys(ye[0].edges).every(($) => ["parallel", "convex", "tolerance", "angleTolerance"].includes($)));
    return ie(to(c.length - 1), b.color, void 0, Me ? b.frame : void 0);
  }
  function yi(b, p) {
    return c.push({ operation: p.pad ? "pad" : "cut", source: b.source, line: e.slice(0, o).split(`
`).length, place: p }), c.length > 64 && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit"), ie(to(c.length - 1), b.color, void 0, p.pad ? void 0 : b.frame);
  }
  const jn = (b) => b instanceof Ot ? b : h("query argument");
  function Ps(b, p, O) {
    const v = (ye) => typeof ye == "string" ? ye : h(`query ${b} argument`), se = (ye) => new Ot("any", ye), he = (ye) => ye === void 0 ? {} : { kind: Fa.find((Me) => Me === ye) ?? h("query kind") };
    if (O) {
      if (b === "asLenient")
        return new Ot(O.target, O.ast, !0);
      if (b === "toString")
        return vh(O);
      if (b === "toJSON")
        return H({ _kind: "kc.query", target: O.target, ast: O.ast, ...O.lenient ? { lenient: !0 } : {} });
      if (b === "nth")
        return new Ot(O.target, { op: "nthElement", query: O.ast, index: D(p[0]) }, O.lenient);
      const ye = jn(p[0]).ast;
      return new Ot(O.target, b === "minus" ? { op: "subtraction", a: O.ast, b: ye } : { op: b === "and" ? "intersection" : "union", queries: [O.ast, ye] }, O.lenient);
    }
    if (Fa.some((ye) => ye === b))
      return kh(b, p.map(jn));
    switch (b) {
      case "nothing":
        return se({ op: "nothing" });
      case "everything": {
        const ye = he(p[0]).kind;
        return ye ? new Ot(ye, { op: "everything", kind: ye }) : h("query kind");
      }
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return se({ op: b, id: v(p[0]), ...he(p[1]) });
      case "ownedByPart":
        return se({ op: b, query: jn(p[0]).ast });
      case "ownerPart":
        return new Ot("part", { op: b, query: jn(p[0]).ast });
      case "union":
      case "intersection": {
        const ye = p.map(jn);
        return ye.length ? new Ot(ye[0].target, { op: b, queries: ye.map((Me) => Me.ast) }) : h(`query ${b} of nothing`);
      }
      case "subtraction": {
        const [ye, Me] = [jn(p[0]), jn(p[1])];
        return new Ot(ye.target, { op: b, a: ye.ast, b: Me.ast });
      }
      case "containsPoint":
        return se({ op: b, query: { op: "nothing" }, point: X(p[0]) });
      case "closestTo":
        return se({ op: b, query: { op: "nothing" }, point: X(p[0]), ...p[1] === void 0 ? {} : { k: D(p[1]) } });
      case "geometryType":
        return se({ op: b, query: { op: "nothing" }, geomType: v(p[0]) });
      case "withLabel":
        return se({ op: b, query: { op: "nothing" }, label: v(p[0]) });
      case "withFeatureName":
        return se({ op: b, query: { op: "nothing" }, name: v(p[0]) });
      case "nthElement": {
        const ye = jn(p[0]);
        return new Ot(ye.target, { op: b, query: ye.ast, index: D(p[1]) });
      }
      case "fromString":
        return se({ op: b, ref: v(p[0]) });
      default:
        return h(`query ${b}`);
    }
  }
  const Yr = (b) => b instanceof Ot ? Yr(Ps("toJSON", [], b)) : Array.isArray(b) ? b.map(Yr) : A(b) ? Object.fromEntries(Object.entries(b).map(([p, O]) => [p, Yr(O)])) : b == null || ["number", "string", "boolean"].includes(typeof b) ? b : h("JSON.stringify of a shape"), wi = /* @__PURE__ */ new Map();
  function Bl(b) {
    const p = ce(b[1], ["thickness", "kFactor", "faceLabels"], "sheetMetal");
    if (!(b[0] instanceof ft))
      return h("sheetMetal of something other than a closed profile");
    const O = D(p.kFactor);
    O >= 0 && O <= 1 || E(m("The K-factor must be between 0 (inside) and 1 (outside)."));
    const v = $t(b[0], D(p.thickness), void 0, "sheetMetal");
    return wi.set(v.source, O), v;
  }
  function zl(b, p) {
    const O = e.slice(0, o).split(`
`).length;
    if (!A(p[0]) || Object.keys(p[0]).length !== 1 || p[0].atX === void 0 && p[0].atY === void 0)
      return h("shape.bend at something other than { atX } or { atY }");
    const v = p[0].atX !== void 0 ? "x" : "y", se = D(p[0].atX ?? p[0].atY), he = D(p[1]), ye = D(p[2]);
    let Me = b.source, $ = !0;
    for (let j = Nn.exec(Me); j; j = Nn.exec(Me)) {
      const S = c[Number(j[1])];
      S.bend && ($ = !1), Me = S.source;
    }
    const I = [...wi].filter(([j]) => Me.includes(j));
    return I.length !== 1 ? h("shape.bend of something other than one sheetMetal() blank") : (c.push({ operation: "bend", source: b.source, line: O, bend: { axis: v, at: se, angle: he, radius: ye, kFactor: I[0][1], first: $ } }), c.length > 64 && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit"), ie(to(c.length - 1), b.color));
  }
  function wt(b, p) {
    ++r > it.callDepth && E(m("kernelCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (b instanceof Or) {
        const $ = new Tn(b.scope);
        if (b.node.id && $.values.set(b.node.id.name, b), b.node.params.forEach((j, S) => {
          j.type === "RestElement" ? T(j.argument, p.slice(S), $) : T(j, p[S], $);
        }), b.node.body.type !== "BlockStatement")
          return G(b.node.body, $);
        const I = V(b.node.body.body, $);
        return I instanceof ao ? I.value : void 0;
      }
      if (!(b instanceof dt))
        return h("call target");
      const O = b.path, v = b.receiver;
      if (O.startsWith("Math.")) {
        const I = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, exp: Math.exp, log: Math.log, log2: Math.log2, log10: Math.log10, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh }[O.slice(5)];
        if (!I)
          return h(O);
        if ((O === "Math.min" || O === "Math.max") && p.some((j) => j instanceof Vn)) {
          const j = p.filter((Q) => !(Q instanceof Vn)).map(Z), S = p.filter((Q) => Q instanceof Vn), J = O === "Math.min", Y = J ? Math.min(...j) : Math.max(...j);
          return j.length && S.every((Q) => J ? Q.lower >= Y : Q.upper <= Y) ? Y : new Vn(J ? Math.min(Y, ...S.map((Q) => Q.lower)) : Math.max(Y, ...S.map((Q) => Q.lower)), J ? Math.min(Y, ...S.map((Q) => Q.upper)) : Math.max(Y, ...S.map((Q) => Q.upper)));
        }
        return I(...p.map(Z));
      }
      if (O.startsWith("q."))
        return Ps(O.slice(2), p);
      if (O.startsWith("Query."))
        return Ps(O.slice(6), p, v);
      switch (O) {
        case "JSON.stringify":
          return p.length !== 1 ? h("JSON.stringify options") : JSON.stringify(Yr(p[0]));
        case "JSON.parse": {
          if (p.length !== 1 || typeof p[0] != "string")
            return h("JSON.parse options");
          let $;
          try {
            $ = JSON.parse(p[0]);
          } catch {
            return E(m("kernelCAD source threw an error"));
          }
          return H($);
        }
        case "spring": {
          const $ = ce(p[0], ["length", "coilRadius", "wireRadius", "turns", "axis", "endStyle", "pointsPerTurn"], "spring"), [I, j, S, J] = ["length", "coilRadius", "wireRadius", "turns"].map((Ue) => D($[Ue])), Y = $.axis ?? "Z", Q = I / J;
          if (I > 0 && S > 0 && J > 0 && j > S || E(m("Expected a kernelCAD spring with positive sizes and a wire thinner than its coil")), $.endStyle !== void 0 && $.endStyle !== "open" || !["X", "Y", "Z"].includes(Y))
            return h("spring option endStyle or axis");
          const oe = Math.atan(Q / (2 * Math.PI * j));
          if (Q * Math.cos(oe) <= 2 * S)
            return h("spring whose coils touch");
          const ne = Math.ceil(J * 3 - 1e-9), me = J / ne, $e = Math.max(2, Math.ceil(me * 24 - 1e-9)), we = (Ue) => Math.sqrt(Ue / Math.sin(Ue)), Oe = we(2 * Math.PI * me / $e), Ne = S * we(Math.PI / 10);
          if (ne > 400)
            return h("spring with more than 133 turns");
          const Je = Array.from({ length: 20 }, (Ue, Ge) => {
            const Ee = 2 * Math.PI * Ge / 20, Ce = j + Ne * Math.cos(Ee), Be = -Ne * Math.sin(Ee) * Math.sin(oe), Pe = Ne * Math.sin(Ee) * Math.cos(oe);
            return [Math.hypot(Ce, Be) * Oe - j, Pe - Q * Math.atan2(Be, Ce) / (2 * Math.PI)];
          }), Te = ge(Je, { radius: j, pitch: Q, turns: me, start: 0 }, 10), Ye = Array.from({ length: ne }, (Ue, Ge) => Ge ? `move([0, 0, ${jr(Ge * me * Q)}], axisRotate([0, 0, 1], ${jr(Ge * me * 360)}, ${Te}))` : Te), et = Ye.length === 1 ? Te : `union(${Ye.join(", ")})`;
          return ie(Y === "Z" ? et : Y === "X" ? `axisRotate([0, 1, 0], 90, ${et})` : `axisRotate([1, 0, 0], -90, ${et})`);
        }
        case "selectEdges": {
          if (!n.features)
            return h("selectEdges");
          const $ = le(p[0]);
          return new Ya($, _s(p[1], "selectEdges", $));
        }
        case "Array": {
          if (p.length !== 1 || typeof p[0] != "number")
            return te([...p]);
          const $ = p[0];
          return (!Number.isInteger($) || $ < 0 || $ > it.arrayItems) && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: $ }, () => {
          });
        }
        case "Number":
          return Number(p[0]);
        case "String":
          return String(p[0]);
        case "Number.isFinite":
          return typeof p[0] == "number" && Number.isFinite(p[0]);
        case "Array.isArray":
          return Array.isArray(p[0]);
        case "Array.from": {
          const $ = p[0];
          if (!A($) || typeof $.length != "number")
            return h("Array.from source");
          const I = D($.length);
          return (I < 0 || I > it.arrayItems) && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: I }, (j, S) => p[1] === void 0 ? void 0 : wt(p[1], [void 0, S]));
        }
        case "Object.entries":
          return A(p[0]) ? Object.entries(p[0]).map(([$, I]) => [$, I]) : h("Object.entries source");
        case "Object.keys":
          return A(p[0]) ? Object.keys(p[0]) : h("Object.keys source");
        case "Object.values":
          return A(p[0]) ? Object.values(p[0]) : h("Object.values source");
        case "meta":
          if (!A(p[0]))
            return h("meta arguments");
          l = p[0];
          return;
        case "presets":
          return;
        case "param": {
          const $ = p[0];
          if (typeof $ != "string")
            return h("param name");
          const I = Object.hasOwn(t, $) ? t[$] : p[1];
          if (!["number", "string", "boolean"].includes(typeof I))
            return h("param default");
          const j = A(p[2]) ? p[2] : void 0;
          return typeof I == "number" && j && (typeof j.min == "number" && I < j.min || typeof j.max == "number" && I > j.max) && E(m`kernelCAD parameter “${$}” is outside its declared range`), g[$] = I, I;
        }
        case "params": {
          if (!A(p[0]))
            return h("params declaration");
          const $ = B();
          for (const [I, j] of Object.entries(p[0])) {
            const S = Object.hasOwn(t, I) ? t[I] : A(j) ? j.default : j;
            if (!["number", "string", "boolean"].includes(typeof S))
              return h("params default");
            g[I] = S, $[I] = S;
          }
          return $;
        }
        case "Promise.all":
          return p[0];
        case "Promise.resolve":
          return p[0];
        case "assembly":
          return new Ir(typeof p[0] == "string" ? p[0] : "model");
        case "box": {
          const [$, I, j] = p.slice(0, 3).map(D);
          ($ === 0 || I === 0 || j === 0) && E(m("Expected nonzero kernelCAD box dimensions"));
          const S = p[4] === void 0 ? void 0 : ce(p[4], ["faceLabels"], "box").faceLabels, J = `box(${Se(Math.abs($))}, ${Se(Math.abs(I))}, ${Se(Math.abs(j))})`, Y = [$, I, j], Q = p[3] === !0 ? { min: Y.map((ne) => -Math.abs(ne) / 2), max: Y.map((ne) => Math.abs(ne) / 2) } : { min: Y.map((ne) => Math.min(0, ne)), max: Y.map((ne) => Math.max(0, ne)) }, oe = ie(p[3] === !0 ? J : `move(${at([$ / 2, I / 2, j / 2])}, ${J})`, void 0, void 0, Q);
          return d.push(yh(Q.min, Q.max, oe.source)), Mt(oe.source, S), oe;
        }
        case "cylinder": {
          const $ = D(p[0]), I = D(p[1]);
          ($ <= 0 || I <= 0) && E(m("Expected positive kernelCAD cylinder dimensions")), A(p[2]) && h("cylinder options in the segments argument");
          const j = p[3] === void 0 ? void 0 : ce(p[3], ["faceLabels"], "cylinder").faceLabels, S = ie(`move([0, 0, ${Se($ / 2)}], cylinder(${Se(I)}, ${Se($)}))`, void 0, void 0, { min: [-I, -I, 0], max: [I, I, $] });
          return Mt(S.source, j), d.push({ origin: S.source, labels: [["top", $, 1], ["bottom", 0, -1]].map(([J, Y, Q]) => ({ owners: [], slot: `side:${J}`, patch: { kind: "plane", origin: [0, 0, Y], normal: [0, 0, Q] } })) }), S;
        }
        case "sphere": {
          const $ = D(p[0]);
          return $ <= 0 && E(m("Expected a positive kernelCAD sphere radius")), ie(`sphere(${Se($)}, ${it.defaultSegments})`);
        }
        case "torus": {
          const $ = D(p[0]), I = D(p[1]);
          return ($ <= I || I <= 0) && E(m("Expected a kernelCAD torus with a positive tube inside its ring")), p[2] === void 0 ? ie(`torus(${Se($)}, ${Se(I)})`) : ie(`revolve(${R(new ft([On($, 0, I, ue(p[2]))]))}, 360)`);
        }
        case "extrudePolygon": {
          const $ = W(p[0]).map((j) => X(j, 2)), I = D(p[1]);
          return $t(new ft([$]), I, p[2], "extrudePolygon");
        }
        case "extrudeRect": {
          const [$, I, j] = p.slice(0, 3).map(D);
          return $t(new ft([], void 0, `rectangle2d(${Se($)}, ${Se(I)}, true)`), j, p[3], "extrudeRect");
        }
        case "extrudeCircle": {
          const [$, I] = p.slice(0, 2).map(D);
          return $t(new ft([], void 0, `circle2d(${Se($)}, ${it.defaultSegments})`), I, p[2], "extrudeCircle");
        }
        case "sheetMetal":
          return Bl(p);
        case "path":
          return new io();
        case "union": {
          const $ = p.flat().map(le);
          return $.length || E(m("Expected kernelCAD solid geometry")), $.length === 1 ? $[0] : wt(new dt("Shape.union", $[0]), $.slice(1));
        }
        case "dfmSpec":
        case "setCameraTarget":
        case "setCameraDistance":
        case "setRenderEnvironment":
        case "animationView":
          a.add(m`Ignored kernelCAD metadata ${O}()`);
          return;
        case "spurGear": {
          const $ = ce(p[0], ["module", "teeth", "faceWidth", "bore", "backlash", "pressureAngle", "faceLabels"], "spurGear"), I = D($.faceWidth), j = D($.bore ?? 0), S = `spurGear2d(${Se(D($.module))}, ${Se(D($.teeth))}, ${Se(D($.pressureAngle ?? 20))}, ${Se(D($.backlash ?? 0.05 * D($.module)))})`;
          return I > 0 || E(m("Expected a positive kernelCAD extrusion depth")), ie(`extrudeProfile(${Se(I)}, ${j > 0 ? `subtract2d(${S}, circle2d(${Se(j / 2)}, ${it.defaultSegments}))` : S})`);
        }
        case "sketch.text": {
          if (typeof p[0] != "string" || !p[0].trim())
            return h("sketch.text content");
          const $ = ce(p[1], ["size", "align", "position", "rotation"], "sketch.text"), I = D($.size), j = $.align === void 0 ? "left" : String($.align), [S, J] = $.position === void 0 ? [0, 0] : X($.position, 2);
          return (I <= 0 || !["left", "center", "right"].includes(j)) && E(m("Invalid kernelCAD text size or alignment")), a.add(m("Text is drawn in CrispCAD’s own sans font; letter shapes and widths can differ from kernelCAD’s")), new ft([], void 0, `move2d(${Se(S)}, ${Se(J)}, rotate2d(${Se(D($.rotation ?? 0))}, text2d(${JSON.stringify(p[0])}, ${Se(I)}, "sans", "${j}", "baseline", 1, 8)))`);
        }
        case "rib": {
          const $ = le(p[0]), I = W(p[1]).map((Y) => X(Y, 2)), j = ce(p[2], ["thickness", "height", "startZ"], "rib"), S = D(j.startZ ?? 0);
          (I.length < 2 || !(D(j.thickness) > 0 && D(j.height) > 0)) && E(m("Invalid kernelCAD rib"));
          const J = mh(I, D(j.thickness));
          return J ? wt(new dt("Shape.union", $), [ie(`move(${at([0, 0, S])}, extrudeProfile(${Se(D(j.height))}, ${R(new ft([J]))}))`)]) : h("rib with a bend too sharp to mitre");
        }
        // helix(): the rail points as the source builds them, remembered as a helix for sweep(rail, {spine:'helix'}).
        case "helix": {
          const $ = ce(p[0], ["radius", "pitch", "turns", "axis", "pointsPerTurn", "startAngle"], "helix"), I = D($.radius), j = D($.pitch), S = D($.turns), J = $.pointsPerTurn === void 0 ? 32 : D($.pointsPerTurn), Y = $.startAngle === void 0 ? 0 : D($.startAngle), Q = $.axis === void 0 ? "Z" : String($.axis);
          if (I > 0 && j > 0 && S > 0 && J >= 1 || E(m("Expected a kernelCAD helix with positive radius, pitch and turns")), Q !== "Z")
            return h("helix axis other than Z");
          const oe = Math.round(S * J) + 1;
          if (oe > 4096)
            return h("helix with more than 4,096 rail points");
          const ne = Array.from({ length: oe }, (me, $e) => {
            const we = 2 * Math.PI * $e / J + Y;
            return [I * Math.cos(we), I * Math.sin(we), j * $e / J];
          });
          return fe.set(ne, { radius: I, pitch: j, turns: S, start: Y }), ne;
        }
        case "extrudeRoundedRect": {
          const [$, I, j, S] = p.slice(0, 4).map(D), J = ce(p[4], ["axis", "twistAngle", "faceLabels"], "extrudeRoundedRect"), Y = J.axis === void 0 ? "z" : J.axis;
          if (J.twistAngle !== void 0 && D(J.twistAngle) !== 0 && h("extrudeRoundedRect twistAngle"), Y !== "x" && Y !== "y" && Y !== "z")
            return h(`extrudeRoundedRect axis ${String(Y)}`);
          ($ <= 0 || I <= 0 || S <= 0 || j < 0) && E(m("Invalid kernelCAD rounded rectangle"));
          const Q = Math.min(j, Math.min($, I) / 2 * 0.9999), oe = Q === 0 ? `extrudeProfile(${Se(S)}, rectangle2d(${Se($)}, ${Se(I)}, true))` : `extrudeProfile(${Se(S)}, offset2d(${Se(Q)}, 1, ${it.defaultSegments}, rectangle2d(${Se($ - 2 * Q)}, ${Se(I - 2 * Q)}, true)))`;
          return ie(Y === "z" ? oe : Y === "x" ? `axisRotate([1, 1, 1], 120, ${oe})` : `axisRotate([1, 0, 0], -90, ${oe})`);
        }
        // Mask prisms: a polygon extruded by the span between two bounds, then turned onto its view.
        case "prismSide":
        case "prismSideY":
        case "prismFront":
        case "prismPlan": {
          const $ = W(p[0]).map((Q) => X(Q, 2));
          $.length < 3 && E(m("kernelCAD path needs at least three points"));
          const I = O === "prismSide" ? p[1] === void 0 ? 1200 : D(p[1]) : 0, [j, S] = O === "prismSide" ? [-I, I] : [D(p[1]), D(p[2])];
          S - j > 0 || E(m("Expected a positive kernelCAD extrusion depth"));
          const J = ie(`extrudeProfile(${Se(S - j)}, ${R(new ft([$]))})`);
          if (O === "prismPlan")
            return ie(`move(${at([0, 0, j])}, ${J.source})`);
          const Y = pe(J, [1, 0, 0], 90);
          return ie(O === "prismFront" ? `move(${at([j, 0, 0])}, ${pe(Y, [0, 0, 1], 90).source})` : `move(${at([0, S, 0])}, ${Y.source})`);
        }
        case "filletPolygon": {
          const $ = W(p[0]).map((J) => X(J, 2)), I = D(p[1]), j = ce(p[2], ["segments"], "filletPolygon"), S = j.segments === void 0 ? 8 : Math.max(1, Math.min(64, Math.round(D(j.segments))));
          return I < 0 && E(m("Invalid kernelCAD fillet radius")), de($, I, S);
        }
      }
      if (v instanceof io) {
        const $ = v.contours, I = () => {
          const j = $.at(-1);
          return j?.length || E(m("kernelCAD path needs moveTo first")), v.starts.at(-1).push(j.length - 1), j;
        };
        switch (O) {
          case "PathBuilder.moveTo":
            return $.push([[D(p[0]), D(p[1])]]), v.starts.push([]), v.tangent = void 0, v;
          case "PathBuilder.lineTo": {
            const j = I(), S = j.at(-1), J = [D(p[0]), D(p[1])];
            return Math.hypot(J[0] - S[0], J[1] - S[1]) > 1e-12 && (v.tangent = [J[0] - S[0], J[1] - S[1]]), j.push(J), v;
          }
          case "PathBuilder.threePointsArc": {
            const j = I(), S = j.at(-1), J = [D(p[0]), D(p[1])], Y = [D(p[2]), D(p[3])];
            j.push(...ve(S, J, Y));
            const Q = [J[0] - S[0], J[1] - S[1]], oe = [Y[0] - S[0], Y[1] - S[1]], ne = [J[0] - Y[0], J[1] - Y[1]], me = Math.atan2(oe[0] * ne[1] - oe[1] * ne[0], oe[0] * ne[0] + oe[1] * ne[1]), $e = Math.cos(me), we = Math.sin(me);
            return v.tangent = [Q[0] * $e - Q[1] * we, Q[0] * we + Q[1] * $e], v;
          }
          case "PathBuilder.spline":
          case "PathBuilder.nurbsSegment":
          case "PathBuilder.smoothSpline": {
            const j = I(), S = j.at(-1), J = O.slice(12), Y = (ne) => ne === void 0 ? void 0 : X(ne, 2);
            let Q, oe;
            if (J === "smoothSpline") {
              const ne = ce(p[2], ["startTangent", "endTangent"], J), me = [D(p[0]), D(p[1])], $e = Math.hypot(me[0] - S[0], me[1] - S[1]) / 4, we = (Je) => {
                const Te = Math.hypot(Je[0], Je[1]);
                return Te > 1e-9 ? Je.map((Ye) => Ye / Te) : E(m("Transform axis must be nonzero"));
              }, Oe = we(Y(ne.startTangent) ?? v.tangent ?? [1, 0]), Ne = we(Y(ne.endTangent) ?? [1, 0]);
              $e < 1e-9 && E(m("A kernelCAD arc needs two different end points")), Q = Th(S, [S[0] + Oe[0] * $e, S[1] + Oe[1] * $e], [me[0] - Ne[0] * $e, me[1] - Ne[1] * $e], me), oe = Ne;
            } else {
              const ne = W(p[0]).map((we) => X(we, 2)), me = ce(p[1], J === "spline" ? ["startTangent", "endTangent", "tension"] : ["degree", "weights", "knots"], `path.${J}`);
              (!ne.length || Math.hypot(ne[0][0] - S[0], ne[0][1] - S[1]) > 1e-6) && E(m("A kernelCAD spline must start where the path is")), ne.length > 512 && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit");
              const $e = (we) => we === void 0 ? void 0 : W(we).map(D);
              Q = J === "spline" ? Dh(ne, Y(me.startTangent), Y(me.endTangent)) : Nh(ne, me.degree === void 0 ? 3 : D(me.degree), $e(me.weights), $e(me.knots));
            }
            return Q ? (j.push(..._h(Q)), v.tangent = oe, v) : h(`path.${J} with these points`);
          }
          case "PathBuilder.sagittaArc":
          case "PathBuilder.bulgeArc":
          case "PathBuilder.radiusArc":
          case "PathBuilder.tangentArc":
          case "PathBuilder.bezierTo":
          case "PathBuilder.quadraticTo":
          case "PathBuilder.ellipseArc": {
            const j = I(), S = j.at(-1), J = O.slice(12);
            let Y;
            if (J === "bezierTo" || J === "quadraticTo")
              Y = ch([S, ...p.slice(0, J === "bezierTo" ? 3 : 2).map((Q) => X(Q, 2))]);
            else {
              const Q = [D(p[0]), D(p[1])];
              if (Math.hypot(Q[0] - S[0], Q[1] - S[1]) < 1e-9 && E(m("A kernelCAD arc needs two different end points")), J === "tangentArc")
                v.tangent || E(m("kernelCAD tangentArc needs a segment before it")), Y = ah(S, Q, v.tangent);
              else if (J === "ellipseArc") {
                const oe = ce(p[4], ["rotationDeg", "largeArc", "clockwise"], "ellipseArc"), ne = D(p[2]), me = D(p[3]);
                (ne <= 0 || me <= 0) && E(m("Expected positive kernelCAD ellipse radii")), Y = uh(S, Q, ne, me, D(oe.rotationDeg ?? 0), oe.largeArc === !0, oe.clockwise === !0);
              } else
                Y = J === "sagittaArc" ? ai(S, Q, D(p[2])) : J === "bulgeArc" ? oh(S, Q, D(p[2])) : ih(S, Q, D(p[2]));
              if (!Y)
                return E(m("The radius of a kernelCAD radiusArc is smaller than half its chord"));
            }
            return j.push(...Y.points), v.tangent = Y.tangent, v;
          }
          case "PathBuilder.ellipse": {
            const [j, S, J, Y] = p.slice(0, 4).map(D), Q = ce(p[4], ["rotationDeg"], "ellipse");
            return (J <= 0 || Y <= 0) && E(m("Expected positive kernelCAD ellipse radii")), new ft([lh(j, S, J, Y, D(Q.rotationDeg ?? 0), it.defaultSegments)]);
          }
          case "PathBuilder.slot": {
            const j = ce(p[2], ["width", "centerDistance", "length", "angleDeg"], "slot"), S = D(j.width);
            j.length === void 0 == (j.centerDistance === void 0) && E(m("A kernelCAD slot takes either centerDistance or length"));
            const J = j.length === void 0 ? D(j.centerDistance) : D(j.length) - S;
            return S > 0 && J > 0 || E(m("Expected a kernelCAD slot longer than it is wide")), new ft([fh(D(p[0]), D(p[1]), S, J, D(j.angleDeg ?? 0))]);
          }
          case "PathBuilder.label": {
            const j = $.at(-1), S = v.starts.at(-1)?.at(-1), J = S === void 0 ? void 0 : j?.[S], Y = j?.at(-1);
            return typeof p[0] == "string" && J && Y && v.labels.push({ name: p[0], from: [...J], to: [...Y] }), v;
          }
          case "PathBuilder.close": {
            const j = $.map((S, J) => {
              const Y = S.slice(), Q = v.starts[J].slice();
              return Y.length > 1 && Math.hypot(Y[0][0] - Y.at(-1)[0], Y[0][1] - Y.at(-1)[1]) < 1e-9 ? Y.pop() : Q.push(Y.length - 1), Y.length < 3 && E(m("kernelCAD path needs at least three points")), Q.length < Y.length && U.set(Y, Q), Y;
            });
            return j.length || E(m("kernelCAD path needs moveTo first")), new ft(j, void 0, void 0, [...v.labels]);
          }
          case "PathBuilder.circle": {
            const [j, S, J] = p.slice(0, 3).map(D);
            return J <= 0 && E(m("Expected a positive kernelCAD circle radius")), new ft([On(j, S, J, ue(p[3]))], p[3] === void 0 ? { cx: j, cy: S, r: J } : void 0);
          }
        }
        return h(O.replace("PathBuilder.", "path."));
      }
      if (v instanceof ft) {
        switch (O) {
          // A sweep along an exact helix is a screw motion of the section (the source places it, then turns it
          // about Z while it rises pitch per turn). A transverse section (in XY, origin on the axis) is a twisted
          // extrusion; an axial one (x radial from the helix start point, y along the axis) is written as the
          // swept polyhedron, in pieces within the polyhedron limits.
          case "Sketch.sweep": {
            const $ = ce(p[1], ["spine", "section", "bendRadius", "transitionMode", "frenet", "faceLabels"], "sweep"), I = Array.isArray(p[0]) ? fe.get(p[0]) : void 0;
            if ($.spine !== "helix" || !I)
              return Ve(v, p[0], $);
            const j = $.section === void 0 ? "axial" : String($.section), S = I.pitch * I.turns, J = I.start * 180 / Math.PI;
            if (j === "transverse")
              return ie(`axisRotate([0, 0, 1], ${Se(J)}, extrudeProfile(${Se(S)}, ${R(v)}, ${Se(360 * I.turns)}, ${Math.min(4096, Math.max(1, Math.ceil(I.turns * 360)))}))`);
            j !== "axial" && E(m("Expected a kernelCAD sweep section of axial or transverse"));
            const Y = v.ring ? [On(0, 0, v.ring.outer, 10), On(0, 0, v.ring.inner, 10)] : v.circle ? [On(v.circle.cx, v.circle.cy, v.circle.r, 12)] : v.expression ? [] : v.contours;
            return !Y.length || Y.some((Q) => Q.length < 3 || Q.length > 64) ? h("axial helix sweep of a profile with over 64 points or boolean expression") : ie(xe(Y, I));
          }
          case "Sketch.extrude":
            return $t(v, D(p[0]), p[1], "extrude");
          case "Sketch.translate": {
            const $ = D(p[0]), I = D(p[1]);
            return We(v, (j) => [j[0] + $, j[1] + I], (j) => `move2d(${Se($)}, ${Se(I)}, ${j})`, (j) => ({ ...j, cx: j.cx + $, cy: j.cy + I }));
          }
          case "Sketch.rotate": {
            const $ = D(p[0]), [I, j] = p[1] === void 0 ? [0, 0] : X(p[1], 2), S = Math.cos($ * Math.PI / 180), J = Math.sin($ * Math.PI / 180), Y = (Q, oe) => [I + (Q - I) * S - (oe - j) * J, j + (Q - I) * J + (oe - j) * S];
            return We(v, (Q) => Y(Q[0], Q[1]), (Q) => `move2d(${Se(I)}, ${Se(j)}, rotate2d(${Se($)}, move2d(${Se(-I)}, ${Se(-j)}, ${Q})))`, (Q) => {
              const [oe, ne] = Y(Q.cx, Q.cy);
              return { ...Q, cx: oe, cy: ne };
            });
          }
          case "Sketch.scale": {
            const $ = D(p[0]), [I, j] = p[1] === void 0 ? [0, 0] : X(p[1], 2);
            return $ <= 0 && E(m("Expected a positive kernelCAD scale")), We(v, (S) => [I + (S[0] - I) * $, j + (S[1] - j) * $], (S) => `move2d(${Se(I * (1 - $))}, ${Se(j * (1 - $))}, scale2d(${Se($)}, ${Se($)}, ${S}))`, (S) => ({ cx: I + (S.cx - I) * $, cy: j + (S.cy - j) * $, r: S.r * $ }));
          }
          case "Sketch.reflect": {
            const $ = typeof p[0] == "string" ? { axis: p[0], offset: 0 } : A(p[0]) ? p[0] : B(), I = $.axis, j = D($.offset ?? 0);
            if (I !== "x" && I !== "y")
              return h("sketch.reflect axis");
            const S = I === "y";
            return We(v, (J) => S ? [2 * j - J[0], J[1]] : [J[0], 2 * j - J[1]], (J) => `move2d(${S ? Se(2 * j) : 0}, ${S ? 0 : Se(2 * j)}, scale2d(${S ? -1 : 1}, ${S ? 1 : -1}, ${J}))`, (J) => S ? { ...J, cx: 2 * j - J.cx } : { ...J, cy: 2 * j - J.cy });
          }
          case "Sketch.offset": {
            const $ = D(p[0]), I = ce(p[1], ["corners"], "offset"), j = I.corners === void 0 ? "round" : I.corners;
            if (j !== "round" && j !== "sharp")
              return h("offset corners");
            if ($ === 0)
              return v;
            if (v.circle) {
              v.circle.r + $ <= 0 && E(m("The kernelCAD offset leaves nothing of the profile"));
              const S = { ...v.circle, r: v.circle.r + $ };
              return new ft([On(S.cx, S.cy, S.r, it.defaultSegments)], S);
            }
            return new ft([], void 0, `offset2d(${Se($)}, ${j === "round" ? 1 : 0}, ${it.defaultSegments}, ${R(v)})`);
          }
          case "Sketch.union":
          case "Sketch.subtract":
          case "Sketch.intersect": {
            const $ = p.flat();
            if (!$.length || !$.every((Y) => Y instanceof ft))
              return h(`${O.slice(7)} of something other than sketches`);
            const I = (Y) => Y.circle && Math.hypot(Y.circle.cx, Y.circle.cy) < 1e-9 ? Y.circle.r : 0, [j, S] = [v, $[0]].map(I), J = O === "Sketch.subtract" && $.length === 1 && S > 0 && j > S ? { outer: j, inner: S } : void 0;
            return new ft([], void 0, `${O.slice(7)}2d(${[v, ...$].map(R).join(", ")})`, [], J);
          }
          case "Sketch.revolve": {
            const $ = ce(p[0], ["angleDeg", "symmetric", "axis", "faceLabels"], "revolve"), I = $.angleDeg === void 0 ? 360 : D($.angleDeg), j = `revolve(${R(v)}, ${Se(I)}, ${it.defaultSegments})`;
            if ($.axis !== void 0) {
              const S = ce($.axis, ["through", "direction"], "revolve axis"), [J, Y] = X(S.through ?? [0, 0], 2), Q = X(S.direction, 2), oe = Math.hypot(Q[0], Q[1]);
              if (I !== 360 || oe < 1e-12)
                return h("part turn about a given axis");
              const [ne, me] = [Q[0] / oe, Q[1] / oe];
              if (v.expression || !v.contours.length)
                return h("revolve of a combined profile about a given axis");
              const $e = v.contours.flat().map(([Oe, Ne]) => (Oe - J) * me - (Ne - Y) * ne), we = Math.min(...$e) < -1e-9 ? -1 : 1;
              return we < 0 && Math.max(...$e) > 1e-9 ? h("revolve of a profile that crosses its axis") : ie(`affine([${[we * me, 0, ne, J, -we * ne, 0, me, Y, 0, -we, 0, 0].map(Se).join(", ")}], revolve(affine2d(${[we * me, -we * ne, -we * (J * me - Y * ne), ne, me, -(J * ne + Y * me)].map(Se).join(", ")}, ${R(v)}), 360, ${it.defaultSegments}))`);
            }
            return ie($.symmetric === !0 && I !== 360 ? `axisRotate([0, 0, 1], ${Se(-I / 2)}, ${j})` : j);
          }
          case "Sketch.loft": {
            const $ = Array.isArray(p[0]) ? p[0] : [p[0]], I = ce(p[1], ["spacing", "planes", "ruled", "startPoint", "endPoint", "twistCenter"], "loft"), j = I.spacing === void 0 ? 10 : D(I.spacing), S = [v, ...$];
            if (S.length === 2 && I.planes === void 0 && I.startPoint === void 0 && I.endPoint === void 0 && S.every((Ee) => Ee instanceof ft && Ee.ring)) {
              const [Ee, Ce] = S.map((Pe) => Pe.ring), Be = (Pe, Xe) => `frustum(${Se(Pe)}, ${Se(Xe)}, ${Se(j)})`;
              return ie(`move([0, 0, ${Se(j / 2)}], subtract(${Be(Ee.outer, Ce.outer)}, ${Be(Ee.inner, Ce.inner)}))`);
            }
            if (!S.every((Ee) => Ee instanceof ft && Ee.contours.length === 1))
              return h("loft sections");
            let J = S.map(() => 0);
            const Y = I.twistCenter === void 0 ? [0, 0] : X(I.twistCenter, 2), Q = ([Ee, Ce], Be) => {
              if (!Be)
                return [Ee, Ce];
              const Pe = Be * Math.PI / 180, Xe = Math.cos(Pe), lt = Math.sin(Pe), Yt = Ee - Y[0], yn = Ce - Y[1];
              return [Y[0] + Yt * Xe - yn * lt, Y[1] + Yt * lt + yn * Xe];
            };
            let oe = "XY", ne = S.map((Ee, Ce) => [0, 0, Ce * j]);
            if (I.planes !== void 0) {
              const Ee = W(I.planes).map((Ce) => !A(Ce) || !["XY", "YZ", "XZ"].includes(Ce.plane) || Object.keys(Ce).some((Be) => !["plane", "origin", "rotationDeg"].includes(Be)) ? h("loft plane options") : { plane: Ce.plane, origin: Ce.origin === void 0 ? [0, 0, 0] : X(Ce.origin), turn: Ce.rotationDeg === void 0 ? 0 : D(Ce.rotationDeg) });
              if (Ee.length === S.length ? J = Ee.map((Ce) => Ce.turn) : Ee.length === S.length - 1 && (J = [0, ...Ee.map((Ce) => Ce.turn)]), new Set(Ee.map((Ce) => Ce.plane)).size > 1)
                return h("loft through planes of different orientations");
              if (oe = Ee[0]?.plane ?? "XY", Ee.length === S.length)
                ne = Ee.map((Ce) => Ce.origin);
              else if (Ee.length === S.length - 1)
                ne = [[0, 0, 0], ...Ee.map((Ce) => Ce.origin)];
              else
                return h("loft plane count");
            }
            const me = (Ee, Ce, [Be, Pe, Xe]) => oe === "XY" ? [Ee + Be, Ce + Pe, Xe] : oe === "YZ" ? [Ee + Pe, Ce + Xe, Be] : [Ee + Be, Ce + Xe, -Pe], $e = (Ee) => oe === "XY" ? Ee : oe === "YZ" ? `axisRotate([1, 1, 1], 120, ${Ee})` : `axisRotate([1, 0, 0], 90, ${Ee})`;
            let we = S.map((Ee, Ce) => Ee.contours[0].map((Be) => {
              const [Pe, Xe] = Q(Be, J[Ce]);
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
                return h("smooth loft with point ends or sections out of order");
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
              const Ee = Ja(we);
              return Ee ? (we = Ee.map((Ce) => Ce.map((Be) => [...Be])), ie($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ce) => `[${Ce.map((Be) => at(Be)).join(", ")}]`).join(", ")}])`))) : h("loft sections with different point counts that the polar rule cannot match");
            }
            const Ue = we.map((Ee) => Ee.map((Ce) => Ce.map((Be) => Number(Se(Be))))), Ge = JSON.stringify(ba(we)) !== JSON.stringify(ba(Ue));
            return ie($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ee) => `[${Ee.map((Ce) => Ge ? `[${Ce.map(jr).join(", ")}]` : at(Ce)).join(", ")}]`).join(", ")}], {pairing: "closest"})`));
          }
        }
        return h(O.replace("Sketch.", "sketch."));
      }
      if (v instanceof xn) {
        switch (O) {
          case "Shape.translate": {
            const $ = Array.isArray(p[0]) ? X(p[0]) : [0, 1, 2].map((I) => D(p[I] ?? 0));
            return ie(`move(${at($)}, ${v.source})`, v.color, void 0, v.frame && { min: v.frame.min.map((I, j) => I + $[j]), max: v.frame.max.map((I, j) => I + $[j]) });
          }
          case "Shape.rotate":
            return pe(v, X(p[0]), ae(p[1]), p[2]);
          case "Shape.rotateX":
            return pe(v, [1, 0, 0], ae(p[0]), p[1]);
          case "Shape.rotateY":
            return pe(v, [0, 1, 0], ae(p[0]), p[1]);
          case "Shape.rotateZ":
            return pe(v, [0, 0, 1], ae(p[0]), p[1]);
          case "Shape.alongAxis": {
            const $ = X(p[0]), I = Math.hypot(...$);
            I < 1e-12 && E(m("Transform axis must be nonzero"));
            const [j, S, J] = $.map((Y) => Y / I);
            return J > 1 - 1e-12 ? v : J < -1 + 1e-12 ? pe(v, [1, 0, 0], 180) : pe(v, [-S, j, 0], Math.acos(J) * 180 / Math.PI);
          }
          case "Shape.scale": {
            const $ = Array.isArray(p[0]) ? X(p[0]) : p.length >= 3 ? p.slice(0, 3).map(D) : Array(3).fill(D(p[0]));
            return $.every((I) => I === 1) ? v : ie(`scale(${at($)}, ${v.source})`, v.color);
          }
          case "Shape.color":
            return typeof p[0] != "string" ? h("color value") : ie(v.source, p[0], v.op, v.frame);
          case "Shape.union":
          case "Shape.subtract":
          case "Shape.intersect": {
            const $ = p.flat().map(le);
            if (!$.length)
              return v;
            const I = O.slice(6);
            if (I === "intersect")
              return ie(`intersect(${[v, ...$].map((Y) => Y.source).join(", ")})`, v.color);
            const j = v.op?.kind === I ? v.op.items : [v.source], S = $.flatMap((Y) => I === "union" && Y.op?.kind === "union" ? Y.op.items : [Y.source]), J = [...j, ...S];
            return ie(`${I}(${J.join(", ")})`, v.color, { kind: I, items: J });
          }
          case "Shape.hole":
          case "Shape.holes":
          case "Shape.threadedHole": {
            const $ = O.slice(6), I = In(v, p[0]), j = ["diameter", "depth", "name", "counterbore", "countersink", "drillPoint", "thread", "upToFace", "enabled"], S = ce(p[1], O === "Shape.hole" ? ["u", "v", "at", ...j] : O === "Shape.holes" ? ["positions", ...j] : ["u", "v", "spec", "depth", "name", "modeled"], $), J = $ === "holes" ? "holes" : "hole", Y = [`${J}${++k[J]}`, ...typeof S.name == "string" ? [S.name] : []];
            if (S.enabled === !1)
              return v;
            if (S.enabled !== void 0 && S.enabled !== !0)
              return h(`${$} option enabled`);
            const Q = O === "Shape.holes" ? W(S.positions).map((Pe) => A(Pe) ? [D(Pe.u ?? 0), D(Pe.v ?? 0)] : h("holes position")) : [[D(S.u ?? 0), D(S.v ?? 0)]];
            let oe;
            if (O === "Shape.threadedHole" || S.thread !== void 0 && S.thread !== !1) {
              const Pe = O === "Shape.threadedHole" ? /^M(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?$/.exec(String(S.spec)) : null, Xe = A(S.thread) ? S.thread : B();
              if (O === "Shape.threadedHole" && !Pe)
                return h(`thread ${String(S.spec)}`);
              if (S.modeled === !0 || Xe.modeled === !0)
                return h("modelled thread in a hole");
              oe = Pe ? Number(Pe[1]) : D(S.diameter);
              const lt = Wf[`M${oe}`]?.pitch, Yt = Pe?.[2] ? Number(Pe[2]) : Xe.pitch === void 0 ? lt : D(Xe.pitch);
              if (!Yt)
                return h(`thread pitch of M${oe}`);
              oe -= 1.0825 * Yt, a.add(m("Tapped holes are drilled to the thread’s minor diameter; the thread itself is not modelled"));
            } else
              oe = D(S.diameter);
            oe > 0 || E(m("Expected a positive kernelCAD hole diameter"));
            const ne = S.upToFace === void 0 && (S.depth === void 0 || S.depth === "through"), me = ne || S.upToFace !== void 0 ? void 0 : D(S.depth);
            me !== void 0 && !(me > 0) && E(m("Expected a positive kernelCAD hole depth"));
            const $e = { diameter: oe };
            if (S.counterbore !== void 0) {
              const Pe = ce(S.counterbore, ["diameter", "depth"], "counterbore"), Xe = D(Pe.diameter), lt = D(Pe.depth);
              Xe > oe && lt > 0 || E(m("A kernelCAD counterbore must be wider than its hole")), $e.counterbore = { diameter: Xe, depth: lt };
            }
            if (S.countersink !== void 0) {
              const Pe = ce(S.countersink, ["diameter", "angleDeg"], "countersink"), Xe = D(Pe.diameter), lt = Math.tan(D(Pe.angleDeg ?? 90) * Math.PI / 360);
              Xe > oe && lt > 0 || E(m("A kernelCAD countersink must be wider than its hole")), $e.countersink = { diameter: Xe, slope: lt };
            }
            if (S.drillPoint !== void 0 && S.drillPoint !== !1) {
              me === void 0 && E(m("A kernelCAD drill point needs a numeric depth"));
              const Pe = S.drillPoint === !0 ? B() : ce(S.drillPoint, ["angleDeg"], "drillPoint");
              $e.tip = oe / 2 / Math.tan(D(Pe.angleDeg ?? 118) * Math.PI / 360);
            }
            if (tn(v, $, p[0], !!I && S.at === void 0 && S.upToFace === void 0)) {
              const Pe = S.at === void 0 ? void 0 : A(S.at) ? (() => {
                const Xe = ce(S.at, ["angleDeg", "z"], "hole at");
                return { angle: D(Xe.angleDeg), z: D(Xe.z) };
              })() : X(S.at);
              return yi(v, { face: Vt(p[0], $), owners: Y, hole: $e, ...Pe ? { at: Pe } : { positions: Q }, ...me !== void 0 ? { depth: me } : {}, ...S.upToFace === void 0 ? {} : { upTo: Vt(S.upToFace, $) } });
            }
            const { frame: we, n: Oe, sign: Ne, ua: Je, va: Te } = I, Ye = we.max[Oe] - we.min[Oe], et = me ?? Ye, Ue = Math.min(et, Ye), Ge = wh($e, Ue, 1, et >= Ye ? 1 : 0), Ee = [0, 0, 0];
            Ee[Oe] = -Ne;
            const Ce = Q.flatMap(([Pe, Xe]) => {
              const lt = [0, 0, 0];
              lt[Je] = (we.min[Je] + we.max[Je]) / 2 + Pe, lt[Te] = (we.min[Te] + we.max[Te]) / 2 + Xe, lt[Oe] = Ne > 0 ? we.max[Oe] : we.min[Oe], (lt[Je] < we.min[Je] || lt[Je] > we.max[Je] || lt[Te] < we.min[Te] || lt[Te] > we.max[Te]) && E(m("kernelCAD hole centre lies off its face"));
              const Yt = Ge.map((yn) => `move(${at(lt)}, ${qr(Oe, Ne, yn)})`);
              return d.push({ origin: Yt[0], labels: xh($e, Y, lt, Ee, Ue, et >= Ye) }), Yt;
            }), Be = [...v.op?.kind === "subtract" ? v.op.items : [v.source], ...Ce];
            return ie(`subtract(${Be.join(", ")})`, v.color, { kind: "subtract", items: Be }, we);
          }
          case "Shape.cutout":
          case "Shape.pad": {
            const $ = O === "Shape.pad", I = O.slice(6), j = p[0], S = ce(p[1], ["face", "depth", "name", "enabled", "upToFace"], I);
            if (!(j instanceof ft))
              return h(`${I} of something other than a closed profile`);
            const J = $ ? [] : [`cutout${++k.cutout}`, ...typeof S.name == "string" ? [S.name] : []];
            if (S.enabled === !1)
              return v;
            if (S.enabled !== void 0 && S.enabled !== !0)
              return h(`${I} option enabled`);
            const Y = In(v, S.face), Q = !$ && S.upToFace === void 0 && (S.depth === void 0 || S.depth === "through"), oe = Q || S.upToFace !== void 0 ? void 0 : D(S.depth);
            if (oe !== void 0 && !(oe > 0) && E(m("Expected a positive kernelCAD hole depth")), tn(v, I, S.face, !!Y && S.upToFace === void 0))
              return yi(v, { face: Vt(S.face, I), owners: J, profile: R(j), outlines: j.expression ? [] : j.contours, ...$ ? { pad: $ } : {}, ...oe !== void 0 ? { depth: oe } : {}, ...S.upToFace === void 0 ? {} : { upTo: Vt(S.upToFace, I) } });
            const { frame: ne, n: me, sign: $e, ua: we, va: Oe } = Y, Ne = ne.max[me] - ne.min[me], Je = oe ?? Ne + 1, Te = [0, 0, 0];
            Te[we] = (ne.min[we] + ne.max[we]) / 2, Te[Oe] = (ne.min[Oe] + ne.max[Oe]) / 2, Te[me] = $e > 0 ? ne.max[me] : ne.min[me];
            const Ye = `extrudeProfile(${Se(Je + ($ ? 0.01 : 1))}, ${R(j)})`, et = `move(${at(Te)}, ${qr(me, $e, `move(${at([0, 0, $ ? -0.01 : -Je])}, ${Ye})`)})`;
            if ($)
              return ie(`union(${[...v.op?.kind === "union" ? v.op.items : [v.source], et].join(", ")})`, v.color);
            const Ue = [0, 0, 0];
            Ue[me] = $e;
            const { u: Ge } = $h(Ue), Ee = [Ue[1] * Ge[2] - Ue[2] * Ge[1], Ue[2] * Ge[0] - Ue[0] * Ge[2], Ue[0] * Ge[1] - Ue[1] * Ge[0]];
            j.expression || d.push({ origin: et, labels: Mh(J, j.contours, Te, Ge, Ee, Ue.map((Be) => -Be), Math.min(Je, Ne), Je >= Ne) });
            const Ce = [...v.op?.kind === "subtract" ? v.op.items : [v.source], et];
            return ie(`subtract(${Ce.join(", ")})`, v.color, { kind: "subtract", items: Ce }, ne);
          }
          case "Shape.fillet":
          case "Shape.chamfer":
          case "Shape.shell":
          case "Shape.draft":
            return n.features ? Fl(v, O.slice(6), p) : h(O.replace("Shape.", "shape."));
          case "Shape.bend":
            return n.features ? zl(v, p) : h("shape.bend");
          case "Shape.flattenPattern":
            return h("shape.flattenPattern (leave it out: sheetmetal flat unfolds the converted part)");
          case "Shape.finish": {
            const $ = A(p[1]) ? p[1] : B();
            return a.add(m`Ignored kernelCAD metadata ${O.slice(6)}()`), typeof $.color == "string" ? ie(v.source, $.color, v.op, v.frame) : v;
          }
          case "Shape.mirror":
            return ie(`union(${v.source}, ${Le(v, Qe(p[0], "mirror"))})`, v.color);
          case "Shape.reflect":
            return ie(Le(v, Qe(p[0], "reflect")), v.color);
          case "Shape.patternLinear":
          case "Shape.patternGrid":
          case "Shape.patternCircular": {
            const $ = [], I = (J) => $.push(J.every((Y) => Y === 0) ? v.source : `move(${at(J)}, ${v.source})`), j = (J) => {
              const Y = D(J);
              return (!Number.isInteger(Y) || Y < 1) && E(m("Expected a whole kernelCAD pattern count")), Y;
            }, S = (J) => {
              const Y = ce(J, ["count", "direction", "spacing"], "pattern"), Q = X(Y.direction), oe = D(Y.spacing);
              return { n: j(Y.count), step: Q.map((ne) => ne * oe) };
            };
            if (O === "Shape.patternLinear") {
              const { n: J, step: Y } = S(p[0]);
              for (let Q = 0; Q < J; Q++)
                I(Y.map((oe) => oe * Q));
            } else if (O === "Shape.patternGrid") {
              const J = ce(p[0], ["x", "y"], "patternGrid"), Y = S(J.x), Q = S(J.y);
              for (let oe = 0; oe < Y.n; oe++)
                for (let ne = 0; ne < Q.n; ne++)
                  I(Y.step.map((me, $e) => me * oe + Q.step[$e] * ne));
            } else {
              const J = ce(p[0], ["count", "axis", "angleDeg", "pivot"], "patternCircular"), Y = j(J.count), Q = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], "-X": [-1, 0, 0], "-Y": [0, -1, 0], "-Z": [0, 0, -1] }, oe = typeof J.axis == "string" ? Q[J.axis] ?? h("pattern axis") : X(J.axis), ne = D(J.angleDeg ?? 360);
              for (let me = 0; me < Y; me++)
                $.push(me ? pe(v, oe, ne / Y * me, J.pivot).source : v.source);
            }
            return $.length === 1 ? v : ie(`union(${$.join(", ")})`, v.color, { kind: "union", items: $ });
          }
          // The half space of a plane as a block far larger than any part within the CAD Script limits.
          case "Shape.splitByPlane": {
            const $ = X(p[0]), I = Math.hypot(...$), j = D(p[1]);
            I < 1e-12 && E(m("Transform axis must be nonzero"));
            const S = $.map((oe) => oe / I), J = 2e4, Y = ie(`move([0, 0, ${J / 2}], box(${J}, ${J}, ${J}))`), Q = `move(${at(S.map((oe) => oe * j / I))}, ${wt(new dt("Shape.alongAxis", Y), [S]).source})`;
            return [ie(`intersect(${v.source}, ${Q})`, v.color), ie(`subtract(${v.source}, ${Q})`, v.color)];
          }
          case "Shape.split": {
            const $ = le(p[0]), I = ce(p[1], ["keep"], "split");
            return I.keep === "intersection" ? ie(`intersect(${v.source}, ${$.source})`, v.color) : I.keep === "a_only" ? ie(`subtract(${v.source}, ${$.source})`, v.color) : I.keep === "b_only" ? ie(`subtract(${$.source}, ${v.source})`, $.color) : h("shape.split that keeps all parts");
          }
          case "Shape.recenter": {
            const $ = ce(p[0], ["x", "y", "z"], "recenter"), I = st(v, "shape.recenter");
            return wt(new dt("Shape.translate", v), ["x", "y", "z"].map((j, S) => $[j] === !1 ? 0 : -(I.min[S] + I.max[S]) / 2));
          }
          case "Shape.seatOnFloor": {
            const $ = ce(p[0], ["center"], "seatOnFloor"), I = st(v, "shape.seatOnFloor"), j = $.center !== !1;
            return wt(new dt("Shape.translate", v), [j ? -(I.min[0] + I.max[0]) / 2 : 0, j ? -(I.min[1] + I.max[1]) / 2 : 0, -I.min[2]]);
          }
          case "Shape.boundingBox": {
            if (ce(p[0], ["exact"], "boundingBox").exact !== !0)
              return h("shape.boundingBox without { exact: true } (padded kernel bounds)");
            if (Nn.test(v.source))
              return h("shape.boundingBox after a fillet, chamfer, shell or draft");
            let I;
            try {
              I = Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: cs(v.source) }).shape;
            } catch {
              return h("shape.boundingBox of a part over the CAD Script limits");
            }
            const j = Qs(I), S = (Q, oe, ne) => Q === void 0 ? new Vn(oe, ne) : Number(Se(Q)), J = (Q) => j.min.map((oe, ne) => oe === void 0 || j.max[ne] === void 0 ? new Vn(-1 / 0, 1 / 0) : Number(Se(Q(oe, j.max[ne])))), Y = B();
            return Y.min = j.min.map((Q, oe) => S(Q, j.limit.min[oe], 1 / 0)), Y.max = j.max.map((Q, oe) => S(Q, -1 / 0, j.limit.max[oe])), Y.size = J((Q, oe) => oe - Q), Y.center = J((Q, oe) => (Q + oe) / 2), Y;
          }
          case "Shape.name":
          case "Shape.label":
          case "Shape.material":
          case "Shape.tag":
          case "Shape.datum":
          case "Shape.tolerance":
          case "Shape.dimension":
            return a.add(m`Ignored kernelCAD metadata ${O.slice(6)}()`), v;
        }
        return h(O.replace("Shape.", "shape."));
      }
      const se = ($) => {
        switch ($.kind) {
          case "cylinder":
          case "cone": {
            const I = ($.from + $.to) / 2;
            return { origin: [$.origin[0] + $.axis[0] * I, $.origin[1] + $.axis[1] * I, $.origin[2] + $.axis[2] * I], axis: [$.axis[0], $.axis[1], $.axis[2]] };
          }
          case "disc":
          case "plane":
            return { origin: [$.origin[0], $.origin[1], $.origin[2]], axis: [$.normal[0], $.normal[1], $.normal[2]] };
          case "circle":
            return { origin: [$.center[0], $.center[1], $.center[2]], axis: [$.axis[0], $.axis[1], $.axis[2]] };
          case "segment": {
            const I = $.b[0] - $.a[0], j = $.b[1] - $.a[1], S = $.b[2] - $.a[2], J = Math.hypot(I, j, S);
            return J < 1e-12 ? void 0 : { origin: [($.a[0] + $.b[0]) / 2, ($.a[1] + $.b[1]) / 2, ($.a[2] + $.b[2]) / 2], axis: [I / J, j / J, S / J] };
          }
          case "prism": {
            const I = ($.from + $.to) / 2;
            return { origin: [$.origin[0] + $.axis[0] * I, $.origin[1] + $.axis[1] * I, $.origin[2] + $.axis[2] * I], axis: [$.axis[0], $.axis[1], $.axis[2]] };
          }
        }
      }, he = ($) => {
        const I = [], j = /* @__PURE__ */ new Set();
        let S = $, J = 0;
        for (; Nn.test(S) && J++ < 32; )
          S = S.replace(/\bkcadFeature_(\d+)\b/g, (Y, Q) => {
            const oe = Number(Q), ne = c[oe];
            return !ne || j.has(oe) ? Y : (j.add(oe), I.push(ne), ne.source);
          });
        return { baseSource: S, applied: I };
      }, ye = ($, I) => {
        const j = $.trim(), S = /^(?:@kc\[[^/\]]+\/face\/)?(top|bottom|front|back|left|right|center)\]?$/i.exec(j), J = /^(?:@kc\[[^/\]]+\/face\/|(?:[A-Za-z][\w-]*)\.)?(inner-(?:top|bottom|front|back|left|right)|cavity|inner-floor)\]?$/i.exec(j);
        if (S || J) {
          const { baseSource: we, applied: Oe } = he(I.source);
          if (!Nn.test(we)) {
            let Ne;
            try {
              Ne = Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: cs(we) }).shape;
            } catch {
              Ne = void 0;
            }
            if (Ne) {
              const Je = Qs(Ne);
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
                else if (J && et.length) {
                  const Ce = et[0].wall, Be = et[0].outward ? 0 : Ce, Pe = J[1].toLowerCase();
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
          const we = w.filter((Oe) => Oe.name === ne && Oe.face && zo(I.source, Oe.origin, c));
          if (we.length === 1 && we[0].face) {
            const Oe = we[0].face;
            if ("side" in Oe && Oe.side)
              return ye(Oe.side, I);
            "label" in Oe && Oe.label && (oe = Oe.owner, ne = Oe.label);
          }
        }
        const $e = Oh(I.source, d, c, []).filter((we) => oe && !we.owners.includes(oe) ? !1 : we.slot === ne || we.slot === `side:${ne}`);
        if ($e.length === 1)
          return se($e[0].patch);
      }, Me = ($, I) => {
        if (!A($))
          return h("connector definition");
        const j = $.origin;
        let S, J = [0, 0, 1];
        if (Array.isArray(j))
          S = X(j);
        else if (A(j) && j.kind === "vec3")
          S = X(j.value);
        else if (typeof j == "string" || A(j) && j.kind === "topology") {
          const oe = typeof j == "string" ? j : typeof j.ref == "string" ? j.ref : typeof j.id == "string" ? j.id : "", ne = oe ? ye(oe, I) : void 0;
          if (!ne)
            return h("topology connector origin");
          S = ne.origin, J = ne.axis;
        } else
          S = [0, 0, 0];
        const Y = $.axis ?? $.normal, Q = Y !== void 0 ? X(Y) : J;
        return { origin: S, axis: Q };
      };
      if (v instanceof as) {
        if (O === "PartRef.connector") {
          const $ = p[0];
          if (typeof $ != "string")
            return h("connector name");
          if (p.length >= 2 && p[1] !== void 0)
            return v.entry.connectors.set($, Me(p[1], v.entry.rawShape)), v;
          const I = v.entry.connectors.get($);
          if (!I)
            return E(m`Unknown connector “${$}” on part “${v.entry.name}”`);
          const j = [v.entry.at[0] + I.origin[0], v.entry.at[1] + I.origin[1], v.entry.at[2] + I.origin[2]];
          return new ar(v.assembly, v.entry.name, $, j, I.axis);
        }
        return ["PartRef.part", "PartRef.model", "PartRef.mate", "PartRef.connect", "PartRef.place", "PartRef.coupleMates"].includes(O) ? wt(new dt(`Assembly.${O.slice(8)}`, v.assembly), p) : h(O.replace("PartRef.", "part."));
      }
      if (v instanceof Ir) {
        switch (O) {
          case "Assembly.part": {
            const $ = p[0];
            if (typeof $ != "string")
              return h("part name");
            const I = p[1] instanceof Or ? wt(p[1], []) : p[1];
            if (I instanceof Ir)
              return h("nested assembly");
            const j = le(I), S = A(p[2]) ? p[2] : void 0, J = /* @__PURE__ */ new Map();
            if (S && A(S.connectors))
              for (const [ne, me] of Object.entries(S.connectors))
                J.set(ne, Me(me, j));
            let Y = [0, 0, 0], Q;
            if (S && S.connect !== void 0) {
              if (S.at !== void 0)
                return E(m("assembly.part cannot combine at and connect"));
              if (!A(S.connect) || typeof S.connect.connector != "string" || !(S.connect.to instanceof ar))
                return h("assembly part option connect");
              const ne = S.connect.to;
              if (ne.assembly !== v)
                return E(m("Connected parts must belong to the same assembly"));
              const me = J.get(S.connect.connector);
              if (!me)
                return E(m`Unknown connector “${S.connect.connector}” on part “${$}”`);
              Y = [ne.worldOrigin[0] - me.origin[0], ne.worldOrigin[1] - me.origin[1], ne.worldOrigin[2] - me.origin[2]], Q = ne.partName;
              const $e = typeof S.connect.name == "string" ? S.connect.name : `${ne.partName}.${ne.connector}-${$}.${S.connect.connector}`;
              v.connections.push({ name: $e, partA: ne.partName, partB: $, anchor: ne.worldOrigin, axis: ne.axis });
            } else S && S.at !== void 0 && (Y = X(S.at));
            const oe = { name: $, rawShape: j, shape: j, at: Y, connectors: J, ...Q ? { connectParent: Q } : {} };
            return v.parts.push(oe), new as(v, oe);
          }
          case "Assembly.model":
            return v;
          case "Assembly.connect": {
            const $ = typeof p[0] == "string" ? p[0] : "connect", I = p[1], j = p[2];
            return !(I instanceof ar) || !(j instanceof ar) ? h("assembly.connect") : I.assembly !== v || j.assembly !== v ? E(m("Connected parts must belong to the same assembly")) : (v.connections.some((J) => J.partA === I.partName && J.partB === j.partName || J.partA === j.partName && J.partB === I.partName) || v.connections.push({ name: $, partA: I.partName, partB: j.partName, anchor: I.worldOrigin, axis: I.axis }), v);
          }
          case "Assembly.connector":
            return a.add(m`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.mate": {
            const $ = (ne) => {
              if (ne instanceof ar)
                return { part: ne.partName, conn: ne.connector };
              if (typeof ne == "string") {
                const me = ne.indexOf(".");
                if (me > 0 && me < ne.length - 1)
                  return { part: ne.slice(0, me), conn: ne.slice(me + 1) };
              }
            }, I = typeof p[0] == "string" ? p[0] : "mate", j = $(p[1]), S = $(p[2]), J = typeof p[3] == "string" ? p[3] : "fastened", Y = p.find(A), Q = j ? v.parts.find((ne) => ne.name === j.part) : void 0, oe = S ? v.parts.find((ne) => ne.name === S.part) : void 0;
            if (Q && oe && j && S && Q.connectors.has(j.conn) && oe.connectors.has(S.conn)) {
              if (!["fastened", "planar", "revolute", "prismatic", "cylindrical", "pin_slot", "ball"].includes(J))
                return h(`assembly.mate kind ${J}`);
              const me = Y?.pose === void 0 ? void 0 : Array.isArray(Y.pose) ? X(Y.pose) : D(Y.pose), $e = Y?.limitsDeg !== void 0 && Array.isArray(Y.limitsDeg) && Y.limitsDeg.length === 2 ? [D(Y.limitsDeg[0]), D(Y.limitsDeg[1])] : void 0, we = Y?.limitsMm !== void 0 && Array.isArray(Y.limitsMm) && Y.limitsMm.length === 2 ? [D(Y.limitsMm[0]), D(Y.limitsMm[1])] : void 0;
              return v.mates.push({ name: I, partA: Q.name, connA: j.conn, partB: oe.name, connB: S.conn, kind: J, ...me !== void 0 ? { pose: me } : {}, ...$e ? { limitsDeg: $e } : {}, ...we ? { limitsMm: we } : {} }), v;
            }
            return Y && Y.pose !== void 0 && D(Y.pose) !== 0 ? h("assembly.mate with a nonzero pose") : (a.add(m`Ignored kernelCAD assembly mate(); parts keep their authored placement`), v);
          }
          case "Assembly.coupleMates":
            return a.add(m`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.place":
            return a.add(m`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
        }
        return h(O.replace("Assembly.", "assembly."));
      }
      if (Array.isArray(v)) {
        const $ = v, I = p[0];
        switch (O) {
          case "array.push":
            return te([...$, ...p]), $.push(...p), $.length;
          case "array.concat":
            return te($.concat(...p.map((j) => Array.isArray(j) ? j : [j])));
          case "array.slice":
            return $.slice(p[0] === void 0 ? 0 : D(p[0]), p[1] === void 0 ? void 0 : D(p[1]));
          case "array.map":
            return $.map((j, S) => wt(I, [j, S, $]));
          case "array.flatMap":
            return te($.flatMap((j, S) => {
              const J = wt(I, [j, S, $]);
              return Array.isArray(J) ? J : [J];
            }));
          case "array.forEach":
            $.forEach((j, S) => wt(I, [j, S, $]));
            return;
          case "array.filter":
            return $.filter((j, S) => wt(I, [j, S, $]));
          case "array.some":
            return $.some((j, S) => wt(I, [j, S, $]));
          case "array.every":
            return $.every((j, S) => wt(I, [j, S, $]));
          case "array.find":
            return $.find((j, S) => wt(I, [j, S, $]));
          case "array.findIndex":
            return $.findIndex((j, S) => wt(I, [j, S, $]));
          case "array.splice": {
            const j = D(p[0]), S = p.length > 1 ? D(p[1]) : $.length;
            return te([...$, ...p.slice(2)]), $.splice(j, S, ...p.slice(2));
          }
          case "array.reduce": {
            let j = p.length > 1 ? p[1] : $[0];
            for (let S = p.length > 1 ? 0 : 1; S < $.length; S++)
              j = wt(I, [j, $[S], S, $]);
            return j;
          }
          case "array.includes":
            return $.includes(p[0]);
          case "array.indexOf":
            return $.indexOf(p[0]);
          case "array.join":
            return $.map(String).join(p[0] === void 0 ? "," : String(p[0]));
          case "array.flat":
            return te($.flat());
          case "array.reverse":
            return $.reverse();
          case "array.at":
            return $.at(D(p[0]));
          case "array.fill":
            return $.fill(p[0]);
          case "array.entries":
            return $.map((j, S) => [S, j]);
          case "array.unshift":
            return te([...p, ...$]), $.unshift(...p), $.length;
          case "array.sort":
            return I === void 0 ? !$.every((j) => typeof j == "number") && !$.every((j) => typeof j == "string") ? h("sort without comparator") : $.sort() : $.sort((j, S) => D(wt(I, [j, S])));
        }
      }
      if (typeof v == "string") {
        const $ = v;
        switch (O) {
          case "string.startsWith":
            return $.startsWith(String(p[0]));
          case "string.endsWith":
            return $.endsWith(String(p[0]));
          case "string.includes":
            return $.includes(String(p[0]));
          case "string.toUpperCase":
            return $.toUpperCase();
          case "string.toLowerCase":
            return $.toLowerCase();
          case "string.trim":
            return $.trim();
          case "string.slice":
            return $.slice(p[0] === void 0 ? 0 : D(p[0]), p[1] === void 0 ? void 0 : D(p[1]));
          case "string.padStart":
            return $.padStart(D(p[0]), p[1] === void 0 ? " " : String(p[1]));
          case "string.split":
            return $.split(String(p[0]));
          case "string.replace":
          case "string.replaceAll":
            return typeof p[0] != "string" || typeof p[1] != "string" ? h(`${O} with a non-string pattern or replacement`) : O === "string.replace" ? $.replace(p[0], p[1]) : $.replaceAll(p[0], p[1]);
        }
      }
      if (O === "number.toFixed")
        return D(v).toFixed(p[0] === void 0 ? 0 : D(p[0]));
      if (typeof v == "number" && O.startsWith("number.")) {
        const $ = v, I = () => D(p[0]);
        switch (O) {
          case "number.add":
            return $ + I();
          case "number.subtract":
            return $ - I();
          case "number.multiply":
            return $ * I();
          case "number.divide":
            return $ / I();
          case "number.negate":
            return -$;
          case "number.abs":
            return Math.abs($);
          case "number.min":
            return Math.min($, I());
          case "number.max":
            return Math.max($, I());
          case "number.clamp":
            return Math.max(I(), Math.min(D(p[1]), $));
        }
      }
      if (v instanceof so && O === "pattern.test") {
        const $ = String(p[0]);
        return $.length > 256 ? h("long regular-expression subject") : v.regex.test($);
      }
      if (v instanceof oo) {
        const $ = v.map, I = (j) => typeof j != "string" && typeof j != "number" ? h("Map key") : j;
        switch (O) {
          case "map.get":
            return $.get(I(p[0]));
          case "map.has":
            return $.has(I(p[0]));
          case "map.set":
            return $.size >= it.arrayItems && E(m("kernelCAD array limit exceeded"), void 0, "resource-limit"), $.set(I(p[0]), p[1]), v;
          case "map.keys":
            return [...$.keys()];
          case "map.values":
            return [...$.values()];
          case "map.entries":
            return [...$.entries()].map(([j, S]) => [j, S]);
          case "map.forEach":
            $.forEach((j, S) => wt(p[0], [j, S]));
            return;
        }
      }
      return h(O);
    } finally {
      r--;
    }
  }
  const Rs = V(C.body, f), xi = typeof l?.license == "string" ? l.license : n.ownWork ? "" : "CC-BY-4.0", Hn = (b) => typeof b == "string" && b.trim() ? b : void 0, Ls = xi ? ei(xi, Hn(l?.title) ?? Hn(l?.name) ?? m("kernelCAD script"), n) : void 0, Ul = C.body.at(-1), Rt = Rs instanceof ao ? Rs.value : !Rs && Ul?.type === "ExpressionStatement" && i instanceof xn ? i : void 0, Vl = Array.isArray(Rt) && Rt.length && Rt.every((b) => b instanceof xn) ? Rt.map((b, p) => ({ name: `part ${p + 1}`, shape: b })) : A(Rt) && Object.keys(Rt).length && Object.values(Rt).every((b) => b instanceof xn) ? Object.entries(Rt).map(([b, p]) => ({ name: b, shape: p })) : void 0;
  let Fs;
  const Mi = (b) => {
    const p = Vh(b.parts, b.mates, b.connections, (O) => h(`closed mate loop ${O}`));
    return p.joints.length && (Fs = p.joints), b.parts.map((O) => {
      const v = p.transforms.get(O.name);
      if (!v)
        return { name: O.name, shape: O.rawShape };
      const se = Bh(v.R);
      let he = se ? pe(O.rawShape, se.axis, se.deg) : O.rawShape;
      return Math.hypot(v.t[0], v.t[1], v.t[2]) > 1e-12 && (he = wt(new dt("Shape.translate", he), [v.t])), { name: O.name, shape: he };
    });
  }, $i = Vl ?? (Rt instanceof Ir ? Mi(Rt) : Rt instanceof as ? Mi(Rt.assembly) : Rt instanceof xn ? [{ name: typeof l?.name == "string" ? l.name : "model", shape: Rt }] : E(m("kernelCAD source must return a shape or an assembly model"))), Bs = [], zs = [], ki = [], Us = $i.some((b) => Nn.test(b.shape.source));
  for (const b of $i) {
    if (Us && ki.push({ name: b.name, ...b.shape.color ? { color: b.shape.color } : {}, expression: b.shape.source }), Nn.test(b.shape.source))
      continue;
    const p = { version: Pr, language: "brickwright-cad-script", parameters: {}, source: cs(b.shape.source) };
    try {
      Ht(p).usesLoft || (p.version = 1), Bs.push({ name: b.name, ...b.shape.color ? { color: b.shape.color } : {}, program: p });
    } catch (O) {
      zs.push({ name: b.name, reason: O instanceof Error ? O.message : String(O) });
    }
  }
  !Bs.length && !Us && E(m`No kernelCAD part fits the CAD Script limits: ${zs[0]?.reason ?? ""}`, void 0, "resource-limit");
  const Zn = (b) => typeof b == "string" ? b : void 0;
  return { ...Zn(l?.name) ? { name: Zn(l?.name) } : {}, ...Zn(l?.title) ? { title: Zn(l?.title) } : {}, ...Zn(l?.description) ? { description: Zn(l?.description) } : {}, license: Ls?.id ?? "", ...Ls ? { terms: Ls } : {}, ...Hn(l?.author) ? { author: Hn(l?.author) } : {}, .../^https:\/\/\S+$/.test(Hn(l?.source) ?? "") ? { sourceUrl: Hn(l?.source) } : {}, parts: Bs, skippedParts: zs, warnings: [...a], parameters: { ...g }, ...Fs ? { joints: Fs } : {}, ...Us ? { features: c, featureParts: ki, labels: { births: d, aliases: w, ids: x } } : {} };
}
const Kh = (e) => typeof e == "string" && /^#[0-9a-fA-F]{6}$/.test(e);
function qh(e, t, n = {}) {
  const s = {}, r = new Map(e.params.map((i) => [i.name, i])), o = (i, a) => {
    const c = r.get(i);
    c && (c.type === "number" && typeof a == "number" && Number.isFinite(a) ? s[i] = Math.min(c.max, Math.max(c.min, a)) : c.type === "color" && Kh(a) ? s[i] = a.toLowerCase() : (c.type === "choice" && typeof a == "string" && c.choices.includes(a) || c.type === "boolean" && typeof a == "boolean") && (s[i] = a));
  };
  for (const i of e.params)
    s[i.name] = i.default;
  if (t !== void 0) {
    const i = e.presets[t];
    if (!i)
      throw new Error(m`Unknown preset ${t}`);
    for (const [a, c] of Object.entries(i))
      o(a, c);
  }
  for (const [i, a] of Object.entries(n))
    o(i, a);
  return s;
}
async function Yh(e, t) {
  if (await Mr(new TextEncoder().encode(e.script)) !== e.scriptSha256)
    throw new Error(m("Model catalog file does not match its SHA-256"));
  const n = Jh(e.script, t);
  if (n.license !== "CC0-1.0")
    throw new Error(m`kernelCAD content licence ${n.license} is not accepted; only CC0-1.0 and MIT models can be imported`);
  return n;
}
function Gh(e, t, n) {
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
const Ga = "#76b7ce", Wa = (e) => {
  if (!e)
    return Ga;
  const t = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(e);
  return t ? `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase() : /^#[0-9a-f]{6}$/i.test(e) ? e.toLowerCase() : Ga;
};
function Wh(e, t, n = {}) {
  const s = ke(), r = {}, o = [];
  if (e.features && !n.built)
    throw new Error(m("This kernelCAD script uses fillets, chamfers, shells or drafts, which need the exact kernel."));
  let i = n.provenance ? n.provenance.asset.licence.review === "declared" ? Kr : 5 : 4;
  const a = (x) => {
    x.version === 2 && (i = Math.max(i, 42)), Xc(x) && (i = Math.max(i, 43)), Hc(x) && (i = Math.max(i, 46));
  }, c = (x, k) => k === 1 ? t : `${t} · ${x}`, d = /* @__PURE__ */ new Map();
  for (const x of n.built ?? []) {
    i = Math.max(i, _c, ...Object.values(x.nodes).some((k) => k.kind === "exact-feature" && Hf(k.edges)) ? [So] : [], ...Object.values(x.nodes).some((k) => k.kind === "exact-feature" && Rc(k)) || pc({ nodes: x.nodes }) ? [$s] : [], ...Object.values(x.nodes).some((k) => k.kind === "exact-feature" && Pc(k)) ? [Tc] : []);
    for (const [k, E] of Object.entries(x.nodes)) {
      const h = k === x.root, _ = { ...E, ...h ? { name: c(x.name, n.built.length), color: Wa(x.color) } : {}, ...n.provenance ? { provenance: [s] } : {} };
      _.kind === "code" && a(_.program), r[k] = _;
    }
    o.push(x.root), d.set(x.name, x.root);
  }
  for (const x of n.built ? [] : e.parts) {
    const k = ke(), E = n.header ? { ...x.program, source: `${n.header}${x.program.source}` } : x.program;
    a(E), r[k] = { id: k, kind: "code", program: E, name: c(x.name, e.parts.length), color: Wa(x.color), transform: ct(), ...n.provenance ? { provenance: [s] } : {} }, o.push(k), d.set(x.name, k);
  }
  const w = [];
  for (const x of e.joints ?? []) {
    const k = d.get(x.partA), E = d.get(x.partB);
    !k || !E || k === E || w.push({ id: ke(), kind: x.kind, bodyA: k, bodyB: E, anchorA: [...x.anchor], anchorB: [...x.anchor], axisA: [...x.axis], axisB: [...x.axis], ...x.limits ? { limits: [...x.limits] } : {} });
  }
  return w.length && (i = Math.max(i, w.some((x) => x.kind === "slider" || x.kind === "pivot") ? 8 : 6)), {
    format: "brickwright-cad",
    id: ke(),
    version: i,
    title: t,
    units: "mm",
    roots: o,
    nodes: r,
    ...w.length ? { joints: w } : {},
    ...n.provenance ? { provenance: { version: 1, records: [{ id: s, ...n.provenance }] } } : {}
  };
}
const wl = 8 * 1024 * 1024, ls = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Xh(e, t, n = {}) {
  const s = (E) => new Error(m`The credits in this 3MF (Metadata/attribution.json) are damaged: ${E}. Nothing was imported, so that no credit is lost.`);
  if (e.byteLength > wl)
    throw s(m("too large"));
  let r;
  try {
    r = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(e));
  } catch {
    throw s(m("not readable JSON"));
  }
  if (!ls(r) || r.format !== "brickwright-model-attribution")
    return;
  if (r.version !== 1 || !Array.isArray(r.records) || !r.records.length || r.records.length > 1e3)
    throw s(m("unknown version or no records"));
  let o;
  try {
    const E = r.records.map((h) => ls(h) ? h.id : void 0);
    Zf({ version: Kr, nodes: { body: { provenance: E } }, provenance: { version: 1, records: r.records } }), o = structuredClone(r.records);
  } catch (E) {
    throw s(E instanceof Error ? E.message.slice(0, 300) : String(E));
  }
  const i = [];
  for (const { asset: E } of o) {
    const h = ei(E.licence.spdx, E.title, { nonCommercial: !0 });
    h.nonCommercial && i.push(`${E.title} (${h.id})`), E.licence.review = "declared", E.licence.reviewer = "Stated by the imported 3MF; not verified again";
  }
  if (i.length && !n.nonCommercial)
    throw new Wo([...new Set(i)], "import");
  const a = new Set(o.map((E) => E.id)), c = [...a], d = ls(r.output) ? r.output : {}, w = d.sha256 !== t, x = /* @__PURE__ */ new Map();
  let k = !w && Array.isArray(r.objects);
  if (k)
    for (const E of r.objects) {
      if (!ls(E) || !Number.isSafeInteger(E.object) || !Array.isArray(E.provenanceIds) || !E.provenanceIds.every((h) => typeof h == "string" && a.has(h))) {
        k = !1;
        break;
      }
      x.set(String(E.object), [...new Set(E.provenanceIds)]);
    }
  return { records: o, changed: w, recordsOf: (E) => k ? x.get(E) ?? c : c };
}
function Hh(e) {
  e = e.filter((o) => !o.reference && !o.hole);
  const t = e.reduce((o, i) => o + i.indices.length / 3, 0);
  if (!t)
    throw new Error(m("The design has no solid triangles to export"));
  const n = new Uint8Array(84 + t * 50), s = new DataView(n.buffer);
  n.set(new TextEncoder().encode("Brickwright CAD | millimetres")), s.setUint32(80, t, !0);
  let r = 84;
  for (const o of e)
    for (let i = 0; i < o.indices.length; i += 3) {
      const a = [0, 1, 2].map((k) => Array.from(o.positions.subarray(o.indices[i + k] * 3, o.indices[i + k] * 3 + 3))), c = a[1].map((k, E) => k - a[0][E]), d = a[2].map((k, E) => k - a[0][E]), w = [c[1] * d[2] - c[2] * d[1], c[2] * d[0] - c[0] * d[2], c[0] * d[1] - c[1] * d[0]], x = Math.hypot(...w) || 1;
      [...w.map((k) => k / x), ...a.flat()].forEach((k, E) => s.setFloat32(r + E * 4, k, !0)), r += 50;
    }
  return n;
}
function xl(e) {
  const t = Ml(e), n = $l(t);
  return { positions: t, indices: Array.from({ length: t.length / 3 }, (s, r) => r), ...n ? { reoriented: n } : {} };
}
function Dp(e) {
  const t = [], n = Ml(e, t);
  let s = 0, r = 0;
  for (let o = 0; o < n.length; o += 9) {
    const i = t[o / 9];
    if (!i || !i.every(Number.isFinite) || !Math.hypot(...i)) {
      r++;
      continue;
    }
    const [a, c, d, w, x, k, E, h, _] = n.slice(o, o + 9), N = (x - c) * (_ - d) - (k - d) * (h - c), C = (k - d) * (E - a) - (w - a) * (_ - d), P = (w - a) * (h - c) - (x - c) * (E - a);
    N * i[0] + C * i[1] + P * i[2] < 0 && s++;
  }
  return { positions: n, indices: Array.from({ length: n.length / 3 }, (o, i) => i), storedNormals: { opposed: s, missing: r } };
}
function Ml(e, t) {
  if (e.byteLength > 16 * 1024 * 1024)
    throw new Error(m("STL exceeds 16 MiB"));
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
      throw new Error(m("Not a valid binary or ASCII STL"));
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
    throw new Error(m("STL has invalid or excessive triangle data"));
  return s;
}
function $l(e) {
  const t = e.length / 9, n = (N) => `${e[3 * N]},${e[3 * N + 1]},${e[3 * N + 2]}`, s = /* @__PURE__ */ new Map(), r = (N) => {
    const C = n(N);
    let P = s.get(C);
    return P === void 0 && (P = s.size, s.set(C, P)), P;
  }, o = Array.from({ length: t }, (N, C) => [r(3 * C), r(3 * C + 1), r(3 * C + 2)]), i = Array.from({ length: s.size }, (N, C) => C), a = (N) => {
    for (; i[N] !== N; )
      N = i[N] = i[i[N]];
    return N;
  };
  for (const [N, C, P] of o)
    i[a(C)] = a(N), i[a(P)] = a(N);
  const c = /* @__PURE__ */ new Map();
  if (o.forEach(([N], C) => {
    const P = a(N), B = c.get(P);
    B ? B.push(C) : c.set(P, [C]);
  }), c.size < 2)
    return 0;
  const d = (N, C) => [e[9 * N + 3 * C], e[9 * N + 3 * C + 1], e[9 * N + 3 * C + 2]], w = (N) => {
    const C = /* @__PURE__ */ new Map();
    for (const P of N)
      for (let B = 0; B < 3; B++) {
        const A = o[P][B], D = o[P][(B + 1) % 3], Z = A < D ? `${A}|${D}` : `${D}|${A}`;
        C.set(Z, (C.get(Z) ?? 0) + 1);
      }
    return [...C.values()].every((P) => P === 2);
  }, x = (N) => {
    let C = 0;
    for (const P of N) {
      const [B, A, D] = [0, 1, 2].map((Z) => d(P, Z));
      C += B[0] * (A[1] * D[2] - A[2] * D[1]) - B[1] * (A[0] * D[2] - A[2] * D[0]) + B[2] * (A[0] * D[1] - A[1] * D[0]);
    }
    return C / 6;
  }, k = [0.8017837, 0.5345225, 0.2672612], E = (N, C) => {
    let P = 0;
    for (const B of C) {
      const [A, D, Z] = [0, 1, 2].map((ue) => d(B, ue)), ee = [D[0] - A[0], D[1] - A[1], D[2] - A[2]], H = [Z[0] - A[0], Z[1] - A[1], Z[2] - A[2]], W = [k[1] * H[2] - k[2] * H[1], k[2] * H[0] - k[0] * H[2], k[0] * H[1] - k[1] * H[0]], X = ee[0] * W[0] + ee[1] * W[1] + ee[2] * W[2];
      if (Math.abs(X) < 1e-12)
        continue;
      const te = [N[0] - A[0], N[1] - A[1], N[2] - A[2]], ie = (te[0] * W[0] + te[1] * W[1] + te[2] * W[2]) / X;
      if (ie < 0 || ie > 1)
        continue;
      const le = [te[1] * ee[2] - te[2] * ee[1], te[2] * ee[0] - te[0] * ee[2], te[0] * ee[1] - te[1] * ee[0]], ce = (k[0] * le[0] + k[1] * le[1] + k[2] * le[2]) / X;
      ce < 0 || ie + ce > 1 || (H[0] * le[0] + H[1] * le[1] + H[2] * le[2]) / X > 1e-9 && P++;
    }
    return P % 2 === 1;
  }, h = [...c.values()].filter(w);
  let _ = 0;
  for (const N of h) {
    const C = d(N[0], 0), P = h.filter((B) => B !== N && E(C, B)).length;
    if (x(N) > 0 != (P % 2 === 0)) {
      for (const B of N)
        for (let A = 0; A < 3; A++) {
          const D = 9 * B + 3 + A, Z = 9 * B + 6 + A;
          [e[D], e[Z]] = [e[Z], e[D]];
        }
      _++;
    }
  }
  return _;
}
const Xa = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), us = (e) => /^#[0-9a-f]{6}$/i.test(e) ? e.toUpperCase() : "#CCCCCC";
function kl(e, t = []) {
  if (e = e.filter((a) => !a.reference && !a.hole && a.indices.length > 0), !e.some((a) => a.indices.length))
    throw new Error(m("The design has no solid triangles to export"));
  const n = [...new Set(e.flatMap((a) => [us(a.color), ...new Set((a.faceColors ?? []).flatMap((c) => c ? [us(c)] : []))]))], s = (a, c) => {
    const d = a.faceColors?.[c];
    return d ? ` pid="1" p1="${n.indexOf(us(d))}"` : "";
  }, o = `<basematerials id="1">${n.map((a) => `<base name="${a}" displaycolor="${a}"/>`).join("")}</basematerials>` + e.map((a, c) => `<object id="${c + 2}" type="model" name="${Xa(a.name)}" pid="1" pindex="${n.indexOf(us(a.color))}"><mesh><vertices>${Array.from({ length: a.positions.length / 3 }, (d, w) => `<vertex x="${a.positions[w * 3]}" y="${a.positions[w * 3 + 1]}" z="${a.positions[w * 3 + 2]}"/>`).join("")}</vertices><triangles>${Array.from({ length: a.indices.length / 3 }, (d, w) => `<triangle v1="${a.indices[w * 3]}" v2="${a.indices[w * 3 + 1]}" v3="${a.indices[w * 3 + 2]}"${s(a, w)}/>`).join("")}</triangles></mesh></object>`).join(""), i = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">${t.map(([a, c]) => `<metadata name="${a}">${Xa(c)}</metadata>`).join("")}<resources>${o}</resources><build>${e.map((a, c) => `<item objectid="${c + 2}"/>`).join("")}</build></model>`;
  return Qt(i);
}
const Uo = '<?xml version="1.0"?>', Vo = "http://schemas.openxmlformats.org/package/2006/relationships";
function vl(e, t = "", n = {}) {
  return $r({ "[Content_Types].xml": Qt(`${Uo}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>${t}</Types>`), "_rels/.rels": Qt(`${Uo}<Relationships xmlns="${Vo}"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`), "3D/3dmodel.model": e, ...n });
}
function Np(e) {
  return vl(kl(e));
}
const Jo = Object.freeze({ credits: "Metadata/credits.txt", manifest: "Metadata/attribution.json" });
async function Tp(e, t, n, s) {
  const r = [...new Set(n.records.map((k) => k.asset.author))].join("; "), o = [...new Set(n.records.map((k) => k.asset.licence.spdx))].join(", "), i = kl(t, [
    ["Title", e.title],
    ["Application", "CrispCAD"],
    ["Copyright", `Contains sources by: ${r}`],
    ["LicenseTerms", `Contains sources under ${o}. Full credits, licences and changes: ${Jo.credits} in this package.`]
  ]), a = await ul(e, { filename: "3dmodel.model", format: "3mf", bytes: i, modificationNotes: s, rootIds: n.rootIds });
  a.objects = t.filter((k) => !k.reference && !k.hole && k.indices.length > 0).map((k, E) => ({ object: E + 2, provenanceIds: Qf(e, [k.id]).map((h) => h.id) }));
  const c = `${Vo}/mustpreserve`, { credits: d, manifest: w } = Jo, x = vl(i, '<Default Extension="txt" ContentType="text/plain"/><Default Extension="json" ContentType="application/json"/>', {
    "3D/_rels/3dmodel.model.rels": Qt(`${Uo}<Relationships xmlns="${Vo}"><Relationship Target="/${d}" Id="credits" Type="${c}"/><Relationship Target="/${w}" Id="attribution" Type="${c}"/></Relationships>`),
    [d]: Qt(Hd(a)),
    [w]: Qt(JSON.stringify(a, null, 2))
  });
  if (x.byteLength > 64 * 1024 * 1024)
    throw new Error(m("The 3MF with its attribution exceeds 64 MiB; no export was delivered."));
  return { bytes: x, sidecar: a };
}
async function _p(e, t, n, s) {
  const r = Hh(t), o = await ul(e, { filename: n, format: "stl", bytes: r, modificationNotes: s }), i = Qt(JSON.stringify(o, null, 2));
  if (r.byteLength + i.byteLength > 64 * 1024 * 1024)
    throw new Error(m("STL and attribution exceed 64 MiB; no export was delivered."));
  const a = $r({ [n]: r, [`${n}.attribution.json`]: i });
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(m("STL and attribution exceed 64 MiB; no export was delivered."));
  return a;
}
const Zh = "brickwright-stl-quality/1", js = 16 * 1024 * 1024, wr = 83333, co = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?", Qh = new RegExp(`^(${co})\\s+(${co})\\s+(${co})$`);
function Sl(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (n && e.length === 84 + n * 50) {
    if (n > wr)
      throw new Error("Triangle analysis budget exceeded.");
    const c = [];
    for (let d = 0; d < n; d++)
      for (let w = 0; w < 12; w++) {
        const x = t.getFloat32(84 + d * 50 + w * 4, !0);
        if (!Number.isFinite(x))
          throw new Error("Non-finite STL data.");
        w >= 3 && c.push(x);
      }
    return c;
  }
  const r = new TextDecoder("utf-8", { fatal: !0 }).decode(e).split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
  let o = 0;
  if (!/^solid(?:\s.*)?$/i.test(r[o++] ?? ""))
    throw new Error("Invalid STL header or binary length.");
  const i = [], a = (c) => {
    const d = r[o++] ?? "", w = c.exec(d), x = w && Qh.exec(d.slice(w[0].length));
    if (!x)
      throw new Error("Invalid ASCII STL facet.");
    const k = x.slice(1).map(Number);
    if (!k.every(Number.isFinite))
      throw new Error("Non-finite STL data.");
    return k;
  };
  for (; /^facet\b/i.test(r[o] ?? ""); ) {
    if (i.length / 9 >= wr)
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
async function em(e, t) {
  const n = Array.from(t.toMillimetresZUp), s = t.checkedOn, r = t.maxTriangles ?? wr, o = t.maxExtentMm ?? 1e3, i = n[0] * (n[5] * n[10] - n[9] * n[6]) - n[4] * (n[1] * n[10] - n[9] * n[2]) + n[8] * (n[1] * n[6] - n[5] * n[2]);
  if (n.length !== 16 || !n.every(Number.isFinite) || n[3] !== 0 || n[7] !== 0 || n[11] !== 0 || n[15] !== 1 || !Number.isFinite(i) || i === 0)
    throw new Error("An invertible source-to-mm affine conversion is required.");
  if (!Number.isSafeInteger(r) || r < 1 || r > wr || !Number.isFinite(o) || o <= 0)
    throw new Error("Invalid mesh admission limits.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(s)) || new Date(s).toISOString().slice(0, 10) !== s)
    throw new Error("A valid quality capture date is required.");
  if (e.byteLength > js)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  const a = new Uint8Array(e), c = {
    fileSha256: await Mr(a),
    toolVersion: Zh,
    checkedOn: s,
    policy: { maxTriangles: r, maxExtentMm: o, toMillimetresZUp: n, maxAnalysisBytes: js, maxAnalysisTriangles: wr },
    checks: { parseable: "unchecked", closedPositiveVolume: "unchecked", withinSizeLimits: "unchecked", withinTriangleLimits: "unchecked" },
    diagnostics: []
  };
  let d;
  try {
    d = Sl(a);
  } catch (B) {
    const A = B instanceof Error ? B.message : "STL parse failed.";
    return A.includes("budget exceeded") ? c.checks.withinTriangleLimits = "fail" : c.checks.parseable = "fail", c.diagnostics.push(A), c;
  }
  c.checks.parseable = "pass", c.triangles = d.length / 9, c.checks.withinTriangleLimits = c.triangles <= r ? "pass" : "fail";
  const w = [], x = /* @__PURE__ */ new Map(), k = [], E = [1 / 0, 1 / 0, 1 / 0], h = [-1 / 0, -1 / 0, -1 / 0];
  for (let B = 0; B < d.length; B += 3) {
    const [A, D, Z] = d.slice(B, B + 3), ee = [0, 1, 2].map((X) => n[X] * A + n[X + 4] * D + n[X + 8] * Z + n[X + 12]);
    if (!ee.every(Number.isFinite))
      return c.checks.withinSizeLimits = "fail", c.diagnostics.push("Conversion exceeds finite coordinate range."), c;
    for (let X = 0; X < 3; X++)
      E[X] = Math.min(E[X], ee[X]), h[X] = Math.max(h[X], ee[X]);
    const H = ee.join(",");
    let W = x.get(H);
    W === void 0 && (W = w.length, x.set(H, W), w.push(ee)), B % 9 === 0 && k.push([]), k[k.length - 1].push(W);
  }
  c.boundsMm = { min: E, max: h }, c.checks.withinSizeLimits = h.every((B, A) => B - E[A] <= o) ? "pass" : "fail";
  const _ = /* @__PURE__ */ new Map(), N = w.map(() => /* @__PURE__ */ new Map());
  let C = !0, P = 0;
  for (const B of k) {
    const [A, D, Z] = B.map((W) => w[W].map((X, te) => X - E[te])), ee = D.map((W, X) => W - A[X]), H = Z.map((W, X) => W - A[X]);
    Math.hypot(ee[1] * H[2] - ee[2] * H[1], ee[2] * H[0] - ee[0] * H[2], ee[0] * H[1] - ee[1] * H[0]) === 0 && (C = !1), P += (A[0] * (D[1] * Z[2] - D[2] * Z[1]) + A[1] * (D[2] * Z[0] - D[0] * Z[2]) + A[2] * (D[0] * Z[1] - D[1] * Z[0])) / 6;
    for (let W = 0; W < 3; W++) {
      const X = B[W], te = B[(W + 1) % 3], ie = B[(W + 2) % 3], le = X < te ? `${X},${te}` : `${te},${X}`, ce = _.get(le) ?? { count: 0, direction: 0 };
      ce.count++, ce.direction += X < te ? 1 : -1, _.set(le, ce);
      for (const [ue, l] of [[te, ie], [ie, te]]) {
        const g = N[X].get(ue) ?? [];
        g.push(l), N[X].set(ue, g);
      }
    }
  }
  [..._.values()].some((B) => B.count !== 2 || B.direction !== 0) && (C = !1);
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
  return c.signedVolumeMm3 = P, c.checks.closedPositiveVolume = C && Number.isFinite(P) && P > 0 ? "pass" : "fail", c.checks.closedPositiveVolume === "fail" && c.diagnostics.push("Mesh must have nondegenerate, consistently oriented closed manifold topology and positive signed volume."), Object.values(c.checks).every((B) => B !== "unchecked") && (c.quality = {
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
async function Pp(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = r.signal, i = e.state, a = Fc(t);
  if (!a.valid)
    throw new Error(`Invalid model library catalogue: ${a.errors.join(" ")}`);
  const c = a.catalogue.assets.find((ie) => ie.id === n.assetId);
  if (!c)
    throw new Error("Unknown model library asset.");
  const d = n.file, w = d === "original" ? c.original : d && typeof d == "object" && Number.isInteger(d.derivative) && d.derivative >= 0 ? c.derivatives[d.derivative] : void 0;
  if (!w || w.format !== "stl")
    throw new Error("Select one original or derivative STL file.");
  if (w.bytes > js || s.byteLength > js)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  if (s.byteLength !== w.bytes)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const x = c.quality, k = x?.screeningPolicy;
  if (!x || x.fileSha256 !== w.sha256 || !x.parseable || !x.closedPositiveVolume || !x.withinSizeLimits || !x.withinTriangleLimits || !k)
    throw new Error("Selected STL requires passing curated quality and a reproducible screening policy.");
  if (s.byteLength > k.maxAnalysisBytes)
    throw new Error("STL exceeds its curated analysis byte budget.");
  const E = Array.from(r.toMillimetresZUp);
  if (JSON.stringify(E) !== JSON.stringify(k.toMillimetresZUp))
    throw new Error("Selected STL conversion must match its curated screening policy.");
  const h = r.checkedOn, _ = r.modificationNotes, N = r.evaluate;
  if (typeof _ != "string" || !_.trim() || _.length > 4096 || /[\u0000-\u001f]/.test(_))
    throw new Error("Explicit incorporation modification notes are required.");
  const C = r.maxTriangles ?? Math.min(k.maxTriangles, k.maxAnalysisTriangles, wr), P = r.maxExtentMm ?? k.maxExtentMm;
  if (C > k.maxTriangles || P > k.maxExtentMm)
    throw new Error("Insertion limits cannot relax the curated screening policy.");
  const B = new Uint8Array(s);
  if (await Mr(B) !== w.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const A = await em(B, { toMillimetresZUp: E, checkedOn: h, maxTriangles: C, maxExtentMm: P });
  if (!Object.values(A.checks).every((ie) => ie === "pass"))
    throw new Error(`Selected STL failed fresh quality screening. ${A.diagnostics.join(" ")}`);
  o?.throwIfAborted();
  const D = Sl(B), Z = [];
  for (let ie = 0; ie < D.length; ie += 3) {
    const [le, ce, ue] = D.slice(ie, ie + 3);
    for (let l = 0; l < 3; l++)
      Z.push(E[l] * le + E[l + 4] * ce + E[l + 8] * ue + E[l + 12]);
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
  }, provenance: { version: 1, records: [{ id: H, asset: c, selectedFile: w, modificationNotes: _ }] } }, X = Ns(i.document);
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
async function Rp(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = e.state, i = r.signal, a = r.evaluate, c = r.modificationNotes;
  if (typeof c != "string" || !c.trim() || c.length > 4096 || /[\u0000-\u001f]/.test(c))
    throw new Error("Explicit incorporation modification notes are required.");
  const d = Fc(t);
  if (!d.valid)
    throw new Error(`Invalid model library catalogue: ${d.errors.join(" ")}`);
  const w = d.catalogue.assets.find((W) => W.id === n.assetId);
  if (!w)
    throw new Error("Unknown model library asset.");
  const x = n.file === "original" ? w.original : n.file === "editableSource" ? w.editableSource : void 0;
  if (!x?.path || !["cad-script", "openscad", "jscad"].includes(x.format))
    throw new Error("Select a local editable CAD Script, supported OpenSCAD or JSCAD source.");
  if (x.bytes > 32768 || s.byteLength !== x.bytes)
    throw new Error("Source exceeds 32 KiB or file size mismatch.");
  if (JSON.stringify(w.conversion.toMillimetresZUp) !== JSON.stringify([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) || w.conversion.sourceUnits !== "mm" || w.conversion.sourceUpAxis !== "Z")
    throw new Error("Editable source requires millimetres/Z-up identity conversion.");
  const k = s.slice();
  if (await Mr(k) !== x.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const E = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(k), h = x.format === "jscad" ? Qd(E) : void 0, _ = w.sourceBundle, N = _?.dependencies.map((W) => {
    const X = r.sourceFiles?.get(W.file.path);
    if (!X || X.byteLength !== W.file.bytes)
      throw new Error("OpenSCAD dependency is not available offline or its size differs.");
    return { path: W.path, source: new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(X.slice()), sha256: W.file.sha256 };
  }), C = _ ? await ed({ version: 1, rootPath: _.rootPath, files: [{ path: _.rootPath, source: E, sha256: x.sha256 }, ...N] }) : void 0;
  i?.throwIfAborted();
  const P = C ? C.program : h ? h.program : x.format === "openscad" ? td(E) : { version: 1, language: "brickwright-cad-script", source: E, parameters: {} }, B = x.format === "openscad" ? nd(P) : h?.warnings ?? [], A = c + (x.format === "openscad" ? " OpenSCAD translated to editable CAD Script by the supported subset importer." : h ? ` JSCAD converted by the bounded subset interpreter to an editable CAD Script evaluated snapshot with default parameters ${JSON.stringify(h.parameters)}. Original JavaScript parameter definitions are not retained in the code node; no collision qualification.` : "") + (B.length ? " " + B.join(" ") : "");
  if (A.length > 4096)
    throw new Error("Incorporation modification notes exceed the provenance limit after recording source conversion.");
  Ht(P);
  const D = ke(), Z = ke(), ee = { format: "brickwright-cad", id: ke(), version: 5, title: w.title, units: "mm", roots: [D], nodes: {
    [D]: { id: D, kind: "code", program: P, name: w.title, color: "#76b7ce", transform: ct(), provenance: [Z] }
  }, provenance: { version: 1, records: [{ id: Z, asset: w, selectedFile: x, modificationNotes: A }] } }, H = Ns(o.document);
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
async function tm(e, t, n, s = {}) {
  if (n.id !== t.id)
    throw new Error(m("Catalog entry and model differ"));
  const r = qh(n, s.preset, s.values), o = await Yh(n, r), i = Gh(e, t, n), a = Object.entries(r).filter(([w, x]) => n.params.find((k) => k.name === w)?.default !== x), c = [
    `Converted at ${a.length ? `parameters ${JSON.stringify(Object.fromEntries(a))}` : "the default parameters"}${s.preset ? ` (preset ${s.preset})` : ""} into ${o.parts.length} CAD Script code bod${o.parts.length === 1 ? "y" : "ies"}.`,
    o.skippedParts.length ? `Parts over CAD Script limits left out: ${o.skippedParts.map((w) => w.name).join(", ")}.` : "",
    s.notes?.trim() ?? ""
  ].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g, " ").slice(0, 4e3);
  return { fragment: Wh(o, t.title, { provenance: { asset: i, selectedFile: i.original, modificationNotes: c } }), skipped: o.skippedParts, values: r };
}
async function Lp(e, t, n, s, r) {
  r.signal?.throwIfAborted();
  const o = e.state, { fragment: i, skipped: a, values: c } = await tm(t, n, s, r), d = Ns(o.document);
  try {
    d.insert(i, [0, 0, 0], { label: "Insert catalog model" }), r.signal?.throwIfAborted();
    const w = new Set(d.state.selection), k = (await r.evaluate(d.state.document)).bodies.filter((E) => w.has(E.id));
    if (k.length !== i.roots.length || k.some((E) => !Number.isFinite(E.volume) || E.volume <= 0 || !E.indices.length))
      throw new Error(m("The catalog model did not produce a finite positive-volume body for every part."));
  } finally {
    d.dispose();
  }
  if (r.signal?.throwIfAborted(), e.state.document !== o.document || e.state.revision !== o.revision)
    throw new Error(m("Project changed during model library insertion; retry against the current revision."));
  return e.insert(i, [0, 0, 0], { label: "Insert catalog model" }), { ids: [...e.state.selection], parts: i.roots.length, skipped: a, values: c };
}
const nm = 5e-3;
function rm({ positions: e, indices: t }) {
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
const sm = { polygon: "polygon2d", circle: "circle2d", rectangle: "rectangle2d", text: "text2d" };
function Ko(e, t, n) {
  const s = sm[e.kind];
  if (s && t.set(s, (t.get(s) ?? 0) + n), "profiles" in e)
    for (const r of e.profiles)
      Ko(r, t, n);
  else "profile" in e && Ko(e.profile, t, n);
}
function ws(e, t = /* @__PURE__ */ new Map(), n = 1) {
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
      ws(e.shape, t, n * e.count);
      break;
    default:
      if ("shapes" in e)
        for (const r of e.shapes)
          ws(r, t, n);
      else "shape" in e && ws(e.shape, t, n);
  }
  return t;
}
const Ha = (e, t) => {
  const n = e.nodes[t];
  if (n?.kind === "code")
    try {
      return ws(Ht(n.program).shape);
    } catch {
      return;
    }
};
function Fp(e, t) {
  const n = (d) => new Map(d.bodies.map((w) => [w.id, { volume: w.volume, pieces: rm(w) }])), s = n(e), r = n(t), o = [], i = [], a = /* @__PURE__ */ new Set(), c = (d) => {
    a.has(d) || !t.document.nodes[d] || (a.add(d), dc(t.document.nodes[d]).forEach(c));
  };
  t.document.roots.forEach(c);
  for (const d of e.document.roots) {
    const w = e.document.nodes[d], x = s.get(d);
    if (!w)
      continue;
    const k = x?.volume ?? 0, E = x?.pieces ?? 0;
    if (!t.document.roots.includes(d)) {
      a.has(d) || o.push({ id: d, name: w.name, kind: "body", volumeBefore: k, piecesBefore: E });
      continue;
    }
    const h = r.get(d);
    if (!x || !h)
      continue;
    const _ = h.volume < x.volume * (1 - nm), N = h.pieces < x.pieces;
    if (h.pieces > x.pieces && i.push({ id: d, name: t.document.nodes[d].name, piecesBefore: x.pieces, piecesAfter: h.pieces }), !_ && !N)
      continue;
    const C = Ha(e.document, d), P = Ha(t.document, d);
    if (C && P) {
      const B = [...C].filter(([A, D]) => (P.get(A) ?? 0) < D).map(([A, D]) => `${A} ${D} → ${P.get(A) ?? 0}`);
      B.length && o.push({ id: d, name: w.name, kind: "part", parts: B, volumeBefore: k, volumeAfter: h.volume, piecesBefore: E, piecesAfter: h.pieces });
    } else N && _ && o.push({ id: d, name: w.name, kind: "part", volumeBefore: k, volumeAfter: h.volume, piecesBefore: E, piecesAfter: h.pieces });
  }
  for (const d of t.document.roots)
    if (!e.document.roots.includes(d)) {
      const w = r.get(d);
      w && w.pieces > 1 && i.push({ id: d, name: t.document.nodes[d].name, piecesAfter: w.pieces });
    }
  return { losses: o, pieces: i };
}
function Bp(e) {
  if (e.kind === "body")
    return m`${e.name} (${e.id}) is gone.`;
  const t = e.volumeAfter === void 0 ? "" : m` Volume ${e.volumeBefore.toFixed(1)} → ${e.volumeAfter.toFixed(1)} mm³.`, n = e.piecesAfter !== void 0 && e.piecesAfter !== e.piecesBefore ? m` Separate pieces ${e.piecesBefore} → ${e.piecesAfter}.` : "";
  return (e.parts?.length ? m`${e.name} (${e.id}) has fewer parts: ${e.parts.join(", ")}.` : m`${e.name} (${e.id}) has lost a piece.`) + t + n;
}
function zp(e) {
  return e.piecesBefore === void 0 ? m`${e.name} (${e.id}) consists of ${e.piecesAfter} separate pieces.` : m`${e.name} (${e.id}) now consists of ${e.piecesAfter} separate pieces (before: ${e.piecesBefore}).`;
}
async function Up(e, t, n, s) {
  const r = [], o = [];
  for (const i of t) {
    const a = e.nodes[i.id] && !i.reference && !i.hole && i.indices.length ? Cc(e, i.id) : void 0;
    if (!a || ![...a.values()].some((c) => c.color)) {
      r.push(i);
      continue;
    }
    try {
      const c = await n?.run({ operation: "faces", document: $d(e, i.id), bodies: [i.id], faceMesh: !0 }, s), d = c?.operation === "faces" ? c.bodies[0] : void 0;
      if (!d?.mesh)
        throw new Error("no faces");
      const w = rd(i, d.mesh);
      r.push({ ...i, faceColors: Array.from(w, (x) => x < 0 ? void 0 : a.get(d.faces[x].name)?.color) });
    } catch (c) {
      if (s?.aborted)
        throw c;
      o.push(i.name), r.push(i);
    }
  }
  return { bodies: r, plain: o };
}
const Vp = ["obj", "ply", "3mf"], El = 16 * 1024 * 1024, Gn = 75e4, Za = 256, fi = (e, t, n) => "#" + [e, t, n].map((s) => Math.max(0, Math.min(255, Math.round(s))).toString(16).padStart(2, "0")).join("");
function di(e, t) {
  const n = e.filter((r) => r.positions.length >= 9);
  if (!n.length)
    throw new Error(m`The ${t} file has no triangles.`);
  if (n.length > Za)
    throw new Error(m`The ${t} file has more than ${Za} objects.`);
  if (n.reduce((r, o) => r + o.positions.length, 0) > Gn || n.some((r) => r.positions.some((o) => !Number.isFinite(o) || Math.abs(o) > 1e6)))
    throw new Error(m`The ${t} file has invalid or excessive triangle data.`);
  return n.map((r) => {
    const o = $l(r.positions);
    return { ...r, indices: Array.from({ length: r.positions.length / 3 }, (i, a) => a), ...o ? { reoriented: o } : {} };
  });
}
const hi = (e, t) => {
  if (e.byteLength > El)
    throw new Error(m`The ${t} file exceeds 16 MiB.`);
};
function Al(e, t, n = {}) {
  const s = /\.(obj|ply|3mf)$/i.exec(e)?.[1].toLowerCase();
  return s === "obj" ? cm(t, n.mtl) : s === "ply" ? fm(t) : s === "3mf" ? gm(t) : void 0;
}
function Jp(e, t, n = {}) {
  const s = e.replace(/^.*[\\/]/, "").replace(/\.(stl|obj|ply|3mf)$/i, "");
  let r;
  if (/\.stl$/i.test(e)) {
    if (t.byteLength > El)
      throw new Error(m`The ${"STL"} file exceeds 16 MiB.`);
    const { positions: x, indices: k, reoriented: E } = xl(t);
    r = [{ name: s, positions: x, indices: k, ...E ? { reoriented: E } : {} }];
  } else
    r = Al(e, t, n);
  if (!r)
    return;
  const o = /\.3mf$/i.test(e) ? om(t, n) : void 0, i = /* @__PURE__ */ new Set(), a = Jr(s), c = /* @__PURE__ */ new Set(), d = [];
  let w = 0;
  for (const x of r) {
    const k = ke(), E = (x.name.trim() || s).slice(0, 150);
    let h = E;
    for (let N = 2; c.has(h); N++)
      h = `${E} ${N}`;
    c.add(h), a.nodes[k] = { positions: x.positions, indices: x.indices, id: k, kind: "mesh", name: h, color: x.color ?? "#eea52b", transform: ct() }, im(x) || (Object.assign(a.nodes[k], { reference: !0, surface: !0 }), d.push(h), a.version = Math.max(a.version, 30));
    const _ = o?.recordsOf(x.objectId ?? "") ?? [];
    _.length && (a.nodes[k].provenance = [..._], _.forEach((N) => i.add(N))), a.roots.push(k), w += x.reoriented ?? 0;
  }
  return i.size && (a.version = Kr, a.provenance = { version: 1, records: o.records.filter((x) => i.has(x.id)) }), { fragment: a, reoriented: w, ...d.length ? { open: d } : {}, ...i.size ? { attribution: { records: i.size, changed: o.changed } } : {} };
}
function om(e, t) {
  const n = Jo.manifest.toLowerCase(), s = "3d/3dmodel.model", r = (d) => d.replace(/^\/+/, "").toLowerCase(), o = (d) => {
    if (d > wl)
      throw new Error(m("The credits in this 3MF (Metadata/attribution.json) are too large to read. Nothing was imported, so that no credit is lost."));
    return !0;
  }, i = Bc(e, { filter: (d) => r(d.name) === s || r(d.name) === n && o(d.originalSize) }), a = (d) => Object.entries(i).find(([w]) => r(w) === d)?.[1], c = a(n);
  return c && Xh(c, ti(a(s) ?? new Uint8Array()), t);
}
function im(e) {
  const t = sd({ positions: new Float32Array(e.positions), indices: new Uint32Array(e.indices) });
  if (!od(t).watertight)
    return !1;
  const n = t.vertices, s = t.triangles;
  let r = 0;
  for (let o = 0; o < s.length; o += 3) {
    const i = s[o] * 3, a = s[o + 1] * 3, c = s[o + 2] * 3;
    r += n[i] * (n[a + 1] * n[c + 2] - n[a + 2] * n[c + 1]) - n[i + 1] * (n[a] * n[c + 2] - n[a + 2] * n[c]) + n[i + 2] * (n[a] * n[c + 1] - n[a + 1] * n[c]);
  }
  return r > 0;
}
function am(e) {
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
function cm(e, t) {
  hi(e, "OBJ");
  const n = new TextDecoder().decode(e), s = t ? am(t) : /* @__PURE__ */ new Map(), r = [], o = [], i = [];
  let a, c = "", d, w = !1;
  const x = () => (a || (a = { name: c, positions: [], indices: [] }, d && s.has(d) && (a.color = s.get(d)), i.push(a)), a), k = (E) => {
    const h = Number(E.split("/")[0]), _ = h < 0 ? r.length / 3 + h : h - 1;
    if (!Number.isInteger(h) || h === 0 || _ < 0 || _ >= r.length / 3)
      throw new Error(m("The OBJ file has a face that references a missing vertex."));
    return _;
  };
  for (const E of n.split(/\r?\n/)) {
    const h = E.replace(/#.*/, "").trim();
    if (!h)
      continue;
    const [_, ...N] = h.split(/\s+/);
    if (_ === "v") {
      const C = N.map(Number);
      if (C.length < 3 || C.slice(0, 3).some((P) => !Number.isFinite(P)))
        throw new Error(m("The OBJ file has an invalid vertex."));
      if (r.push(C[0], C[1], C[2]), o.push(C.length >= 6 && C.slice(3, 6).every(Number.isFinite) ? C.slice(3, 6) : void 0), r.length > Gn * 4)
        throw new Error(m`The ${"OBJ"} file has invalid or excessive triangle data.`);
    } else if (_ === "o" || _ === "g") {
      const C = N.join(" ").trim();
      a && a.positions.length && (a = void 0), c = C, a && (a.name = C);
    } else if (_ === "usemtl")
      d = N.join(" "), a && a.positions.length && s.has(d) && a.color !== s.get(d) ? a = void 0 : a && !a.positions.length && s.has(d) && (a.color = s.get(d));
    else if (_ === "f") {
      const C = N.map(k);
      if (C.length < 3)
        continue;
      const P = x();
      w = !0;
      for (let B = 1; B + 1 < C.length; B++)
        for (const A of [C[0], C[B], C[B + 1]]) {
          P.positions.push(r[3 * A], r[3 * A + 1], r[3 * A + 2]);
          const D = o[A];
          D && (P.colorSum ?? (P.colorSum = [0, 0, 0]), P.colorCount = (P.colorCount ?? 0) + 1, D.forEach((Z, ee) => P.colorSum[ee] += Z));
        }
      if (P.positions.length > Gn)
        throw new Error(m`The ${"OBJ"} file has invalid or excessive triangle data.`);
    }
  }
  if (!w)
    throw new Error(m`The ${"OBJ"} file has no triangles.`);
  return di(i.map(({ colorSum: E, colorCount: h, ..._ }) => ({ ..._, ...!_.color && E && h ? { color: fi(...E.map((N) => N / h * 255)) } : {} })), "OBJ");
}
function lm(e, t = "model.mtl") {
  if (e = e.filter((c) => !c.reference && !c.hole && c.indices.length > 0), !e.length)
    throw new Error(m("The design has no solid triangles to export"));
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
    const [d, w, x] = [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16) / 255);
    return [`newmtl ${s(c)}`, `Kd ${+d.toFixed(6)} ${+w.toFixed(6)} ${+x.toFixed(6)}`, "Ka 0 0 0", "Ks 0 0 0", "d 1", "illum 1", ""];
  })];
  return { obj: r.join(`
`) + `
`, mtl: a.join(`
`) };
}
function Kp(e, t, n = []) {
  const { obj: s, mtl: r } = lm(e, `${t}.mtl`);
  return $r({ [`${t}.obj`]: Qt(n.map((o) => `# ${o}
`).join("") + s), [`${t}.mtl`]: Qt(r) });
}
const qo = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }, um = {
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
}, lo = (e) => Object.hasOwn(qo, e), Nt = (e) => new Error(m`The PLY file cannot be read: ${e}`);
function fm(e) {
  hi(e, "PLY");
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
        if (ie.length !== 5 || !lo(ie[2]) || !lo(ie[3]))
          throw Nt(te);
        le.properties.push({ kind: "list", countType: ie[2], itemType: ie[3], name: ie[4] });
      } else {
        if (ie.length !== 3 || !lo(ie[1]))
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
    throw Nt(m("it needs vertex and face elements"));
  if (i.count * 3 > Gn * 4)
    throw new Error(m`The ${"PLY"} file has invalid or excessive triangle data.`);
  const c = (te) => i.properties.findIndex((ie) => ie.kind === "scalar" && ie.name === te), [d, w, x, k, E, h] = ["x", "y", "z", "red", "green", "blue"].map(c);
  if (d < 0 || w < 0 || x < 0)
    throw Nt(m("vertices need x, y and z"));
  const _ = a.properties.findIndex((te) => te.kind === "list" && (te.name === "vertex_indices" || te.name === "vertex_index"));
  if (_ < 0)
    throw Nt(m("faces need vertex_indices"));
  const N = r === "ascii" ? new TextDecoder().decode(e.subarray(s)).split(/\s+/).filter(Boolean) : void 0, C = new DataView(e.buffer, e.byteOffset, e.byteLength), P = r === "binary_little_endian";
  let B = 0, A = s;
  const D = (te) => {
    let ie;
    if (N) {
      if (B >= N.length)
        throw Nt(m("the data ends early"));
      ie = Number(N[B++]);
    } else {
      if (A + qo[te] > C.byteLength)
        throw Nt(m("the data ends early"));
      ie = um[te](C, A, P), A += qo[te];
    }
    if (!Number.isFinite(ie))
      throw Nt(m("a value is not a number"));
    return ie;
  }, Z = [], ee = new Float64Array(i.count * 3), H = [0, 0, 0];
  let W = 0;
  const X = k >= 0 && i.properties[k].type.startsWith("float") ? 255 : 1;
  for (const te of o)
    for (let ie = 0; ie < te.count; ie++) {
      const le = [];
      let ce;
      for (const [ue, l] of te.properties.entries()) {
        if (l.kind === "scalar") {
          le[ue] = D(l.type);
          continue;
        }
        const g = D(l.countType);
        if (!Number.isSafeInteger(g) || g < 0 || g > 1e6)
          throw Nt(m("a list has an invalid length"));
        const f = [];
        for (let u = 0; u < g; u++)
          f.push(D(l.itemType));
        te === a && ue === _ && (ce = f);
      }
      if (te === i)
        ee.set([le[d], le[w], le[x]], 3 * ie), k >= 0 && E >= 0 && h >= 0 && (H[0] += le[k] * X, H[1] += le[E] * X, H[2] += le[h] * X, W++);
      else if (te === a && ce) {
        if (ce.some((ue) => !Number.isInteger(ue) || ue < 0 || ue >= i.count))
          throw new Error(m("The PLY file has a face that references a missing vertex."));
        for (let ue = 1; ue + 1 < ce.length; ue++)
          for (const l of [ce[0], ce[ue], ce[ue + 1]])
            Z.push(ee[3 * l], ee[3 * l + 1], ee[3 * l + 2]);
        if (Z.length > Gn)
          throw new Error(m`The ${"PLY"} file has invalid or excessive triangle data.`);
      }
    }
  return di([{ name: "", positions: Z, indices: [], ...W ? { color: fi(H[0] / W, H[1] / W, H[2] / W) } : {} }], "PLY");
}
const dm = { micron: 1e-3, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1e3 }, Jn = `(?:[^<>"']|"[^"<]*"|'[^'<]*')*`;
function pt(e, t) {
  for (const n of e.matchAll(/(?:^|\s)([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    if (n[1] === t)
      return n[2] ?? n[3];
}
const hm = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function uo(e) {
  if (e === void 0)
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length !== 12 || t.some((n) => !Number.isFinite(n)))
    throw new Error(m("The 3MF file has an invalid transform."));
  return [t[0], t[3], t[6], t[9], t[1], t[4], t[7], t[10], t[2], t[5], t[8], t[11]];
}
function mm(e, t) {
  const n = new Array(12).fill(0);
  for (let s = 0; s < 3; s++) {
    for (let r = 0; r < 3; r++)
      n[s * 4 + r] = e[s * 4] * t[r] + e[s * 4 + 1] * t[4 + r] + e[s * 4 + 2] * t[8 + r];
    n[s * 4 + 3] = e[s * 4] * t[3] + e[s * 4 + 1] * t[7] + e[s * 4 + 2] * t[11] + e[s * 4 + 3];
  }
  return n;
}
const Qa = (e) => e[0] * (e[5] * e[10] - e[6] * e[9]) - e[1] * (e[4] * e[10] - e[6] * e[8]) + e[2] * (e[4] * e[9] - e[5] * e[8]), pm = (e) => e && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e) ? e.slice(0, 7).toLowerCase() : void 0;
function gm(e) {
  hi(e, "3MF");
  let t;
  try {
    t = Bc(e);
  } catch {
    throw new Error(m("The 3MF file is not a readable ZIP archive."));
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
    throw new Error(m("The 3MF file has no 3D model part."));
  const a = /* @__PURE__ */ new Map(), c = (h) => {
    const _ = a.get(n(h));
    if (_)
      return _;
    const N = r(h);
    if (N === void 0)
      throw new Error(m`The 3MF file is missing the model part ${h}.`);
    const C = new RegExp(`<model\\b(${Jn})>`, "i").exec(N)?.[1] ?? "", P = dm[pt(C, "unit") ?? "millimeter"];
    if (P === void 0)
      throw new Error(m("The 3MF file uses an unsupported unit."));
    const B = [...C.matchAll(/(?:^|\s)xmlns:([A-Za-z_][\w.-]*)\s*=\s*"([^"]*)"/g)].find((W) => W[2] === "http://schemas.microsoft.com/3dmanufacturing/production/2015/06")?.[1], A = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<(?:[\\w]+:)?(basematerials|colorgroup)\\b(${Jn})>([\\s\\S]*?)</(?:[\\w]+:)?\\1\\s*>`, "gi"))) {
      const X = pt(W[2], "id");
      X && A.set(X, [...W[3].matchAll(new RegExp(`<(?:[\\w]+:)?(?:base|color)\\b(${Jn})/?>`, "gi"))].map((te) => pm(pt(te[1], "displaycolor") ?? pt(te[1], "color")) ?? ""));
    }
    const D = (W, X) => W === void 0 ? void 0 : A.get(W)?.[Number(X ?? 0)] || void 0, Z = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<object\\b(${Jn})>([\\s\\S]*?)</object\\s*>`, "gi"))) {
      const X = pt(W[1], "id");
      if (!X)
        continue;
      const te = { name: pt(W[1], "name") !== void 0 ? hm(pt(W[1], "name")) : void 0, color: D(pt(W[1], "pid"), pt(W[1], "pindex")) }, ie = /<mesh\b[^>]*>([\s\S]*?)<\/mesh\s*>/i.exec(W[2])?.[1];
      if (ie !== void 0) {
        const le = [];
        for (const l of ie.matchAll(/<vertex\b([^>]*)\/?\s*>/gi))
          le.push(...["x", "y", "z"].map((g) => Number(pt(l[1], g))));
        if (le.some((l) => !Number.isFinite(l)))
          throw new Error(m("The 3MF file has invalid vertex coordinates."));
        const ce = [], ue = [];
        for (const l of ie.matchAll(/<triangle\b([^>]*)\/?\s*>/gi)) {
          const g = ["v1", "v2", "v3"].map((f) => Number(pt(l[1], f)));
          if (g.some((f) => !Number.isInteger(f) || f < 0 || f >= le.length / 3))
            throw new Error(m("The 3MF file has a triangle that references a missing vertex."));
          if (ce.push(g), ue.push(D(pt(l[1], "pid") ?? pt(W[1], "pid"), pt(l[1], "p1"))), ce.length * 9 > Gn)
            throw new Error(m`The ${"3MF"} file has invalid or excessive triangle data.`);
        }
        te.mesh = { vertices: le, triangles: ce, colors: ue };
      } else {
        const le = /<components\b[^>]*>([\s\S]*?)<\/components\s*>/i.exec(W[2])?.[1] ?? "";
        te.components = [...le.matchAll(new RegExp(`<component\\b(${Jn})>`, "gi"))].map((ce) => ({ objectId: pt(ce[1], "objectid") ?? "", ...B && pt(ce[1], `${B}:path`) ? { path: pt(ce[1], `${B}:path`) } : {}, transform: uo(pt(ce[1], "transform")) }));
      }
      Z.set(X, te);
    }
    const ee = new RegExp(`<build\\b${Jn}(?:/\\s*>|>([\\s\\S]*?)</build\\s*>)`, "i").exec(N), H = { unit: P, objects: Z, ...ee ? { build: ee[1] ?? "" } : {}, ...B ? { pathAttribute: `${B}:path` } : {} };
    return a.set(n(h), H), H;
  }, d = c(o), w = [];
  let x = 0;
  const k = (h, _, N, C, P) => {
    if (P > 64)
      throw new Error(m("The 3MF file nests components too deeply."));
    const B = _ ? c(_) : d, A = B.objects.get(h);
    if (!A)
      throw new Error(m`The 3MF file references a missing object ${h}.`);
    if (C.color ?? (C.color = A.color), A.components) {
      for (const H of A.components)
        k(H.objectId, H.path ?? _, mm(N, H.transform), C, P + 1);
      return;
    }
    const D = A.mesh, Z = Qa(N) < 0, ee = d.unit;
    if (Qa(N) === 0)
      throw new Error(m("The 3MF file has an invalid transform."));
    if (C.color ?? (C.color = D.colors.find(Boolean)), x += D.triangles.length, x * 9 > Gn)
      throw new Error(m`The ${"3MF"} file has invalid or excessive triangle data.`);
    for (const [H, W, X] of D.triangles)
      for (const te of Z ? [H, X, W] : [H, W, X]) {
        const ie = D.vertices[3 * te], le = D.vertices[3 * te + 1], ce = D.vertices[3 * te + 2];
        C.positions.push((N[0] * ie + N[1] * le + N[2] * ce + N[3]) * ee, (N[4] * ie + N[5] * le + N[6] * ce + N[7]) * ee, (N[8] * ie + N[9] * le + N[10] * ce + N[11]) * ee);
      }
  }, E = d.build !== void 0 ? [...d.build.matchAll(new RegExp(`<item\\b(${Jn})>`, "gi"))].map((h) => ({ objectId: pt(h[1], "objectid") ?? "", path: d.pathAttribute ? pt(h[1], d.pathAttribute) : void 0, transform: uo(pt(h[1], "transform")) })) : [...d.objects.keys()].map((h) => ({ objectId: h, path: void 0, transform: uo(void 0) }));
  for (const h of E) {
    const N = { name: (h.path ? c(h.path) : d).objects.get(h.objectId)?.name?.trim() || m`Object ${h.objectId}`, positions: [], indices: [], ...h.path ? {} : { objectId: h.objectId } };
    k(h.objectId, h.path, h.transform, N, 0), w.push(N);
  }
  return di(w, "3MF");
}
const gt = 1e-3, bm = 1e-3, cr = 1e-6, fo = 1e-9, ho = 1e-12, ym = 1e-6, mo = 1e-9, Tt = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), fs = (e, t) => {
  const s = e.trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || t;
  return /^[a-zA-Z_]/.test(s) ? s : `_${s}`;
}, mt = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : e;
  return Number(t.toFixed(9)).toString();
}, Kn = (e) => `${mt(e[0])} ${mt(e[1])} ${mt(e[2])}`;
function wm(e) {
  const t = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());
  return t ? `${mt(parseInt(t[1], 16) / 255)} ${mt(parseInt(t[2], 16) / 255)} ${mt(parseInt(t[3], 16) / 255)} 1` : "0.8 0.8 0.8 1";
}
function xm(e, t) {
  const n = e.indices.length / 3, s = new Uint8Array(84 + n * 50), r = new DataView(s.buffer);
  s.set(new TextEncoder().encode("CrispCAD URDF | metres")), r.setUint32(80, n, !0);
  const o = e.positions, i = e.indices, a = t[0], c = t[1], d = t[2];
  let w = 84;
  for (let x = 0; x < i.length; x += 3) {
    const k = i[x] * 3, E = i[x + 1] * 3, h = i[x + 2] * 3, _ = o[k] * gt - a, N = o[k + 1] * gt - c, C = o[k + 2] * gt - d, P = o[E] * gt - a, B = o[E + 1] * gt - c, A = o[E + 2] * gt - d, D = o[h] * gt - a, Z = o[h + 1] * gt - c, ee = o[h + 2] * gt - d, H = P - _, W = B - N, X = A - C, te = D - _, ie = Z - N, le = ee - C, ce = W * le - X * ie, ue = X * te - H * le, l = H * ie - W * te, g = Math.hypot(ce, ue, l) || 1;
    r.setFloat32(w, ce / g, !0), r.setFloat32(w + 4, ue / g, !0), r.setFloat32(w + 8, l / g, !0), r.setFloat32(w + 12, _, !0), r.setFloat32(w + 16, N, !0), r.setFloat32(w + 20, C, !0), r.setFloat32(w + 24, P, !0), r.setFloat32(w + 28, B, !0), r.setFloat32(w + 32, A, !0), r.setFloat32(w + 36, D, !0), r.setFloat32(w + 40, Z, !0), r.setFloat32(w + 44, ee, !0), w += 50;
  }
  return s;
}
const Mm = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
};
function $m(e, t, n = {}) {
  const s = t.filter((ue) => !ue.reference && !ue.hole && ue.indices.length > 0);
  if (!s.length)
    throw new Error(m("The design has no solid triangles to export"));
  const r = fs(n.name ?? e.title ?? "robot", "robot"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = an().densityKgM3, a = /* @__PURE__ */ new Set(["world"]), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const ue of s) {
    d.set(ue.id, ue);
    const l = fs(ue.name || ue.id, "link");
    let g = l, f = 2;
    for (; a.has(g); )
      g = `${l}_${f++}`;
    a.add(g), c.set(ue.id, g);
  }
  const w = (e.joints ?? []).filter((ue) => d.has(ue.bodyA) && d.has(ue.bodyB)), x = /* @__PURE__ */ new Map();
  for (const ue of s)
    x.set(ue.id, []);
  for (const ue of w)
    x.get(ue.bodyA).push({ joint: ue, other: ue.bodyB, reversed: !1 }), x.get(ue.bodyB).push({ joint: ue, other: ue.bodyA, reversed: !0 });
  const k = [...s].sort((ue, l) => {
    const g = e.nodes[ue.id]?.physics?.motion === "static" ? 0 : 1, f = e.nodes[l.id]?.physics?.motion === "static" ? 0 : 1;
    return g - f;
  }).map((ue) => ue.id), E = /* @__PURE__ */ new Set(), h = [], _ = [], N = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), P = (ue, l) => {
    const g = e.nodes[ue.bodyA], f = e.nodes[ue.bodyB], u = l ? f : g, y = l ? ue.anchorB : ue.anchorA, M = l ? ue.axisB : ue.axisA, T = u ? Bn(y, u.transform) : y, q = u ? Zt(M, u.transform.rotation) : M, F = Mm(l ? [-q[0], -q[1], -q[2]] : q);
    return {
      anchorM: [T[0] * gt, T[1] * gt, T[2] * gt],
      axisWorld: F
    };
  };
  for (const ue of k) {
    if (E.has(ue))
      continue;
    E.add(ue), h.push(ue), C.set(ue, [0, 0, 0]);
    const l = [ue];
    for (; l.length; ) {
      const g = l.shift();
      for (const f of x.get(g) ?? []) {
        if (E.has(f.other))
          continue;
        E.add(f.other), N.add(f.joint.id);
        const { anchorM: u, axisWorld: y } = P(f.joint, f.reversed);
        C.set(f.other, u), _.push({
          joint: f.joint,
          parentId: g,
          childId: f.other,
          reversed: f.reversed,
          anchorM: u,
          axisWorld: y
        }), l.push(f.other);
      }
    }
  }
  const B = w.filter((ue) => !N.has(ue.id)).map((ue) => ue.id), A = ni(s), D = new Map(A.map((ue) => [ue.id, ue])), Z = {}, ee = [], H = ['<?xml version="1.0" encoding="UTF-8"?>'];
  if (n.credits?.length)
    for (const ue of n.credits)
      H.push(`<!-- ${ue.replace(/--/g, "- -")} -->`);
  B.length && H.push(`<!-- Note: URDF is a kinematic tree; closed-loop joints omitted: ${B.map((ue) => ue.replace(/--/g, "- -")).join(", ")} -->`), H.push(`<robot name="${Tt(r)}">`);
  const W = h.length > 1;
  W && H.push('  <link name="world"/>');
  let X = 0;
  for (const ue of s) {
    const l = c.get(ue.id), g = C.get(ue.id) ?? [0, 0, 0], f = `${o}/${l}.stl`;
    Z[f] = xm(ue, g);
    const u = e.nodes[ue.id], y = u?.physics?.densityKgM3 ?? i, M = u?.physics?.massOverride, T = D.get(ue.id), q = T ? ri(T, y) : null, F = q ? Math.max(fo, Math.abs(q.massG) * bm) : fo, G = M?.massKg !== void 0 ? Math.max(fo, M.massKg) : F;
    X += G;
    const V = M?.centerOfMassMm && u ? Bn(M.centerOfMassMm, u.transform) : q ? q.centroidMm : null, re = V ? [
      V[0] * gt - g[0],
      V[1] * gt - g[1],
      V[2] * gt - g[2]
    ] : [0, 0, 0];
    let K = q?.inertiaKgMm2;
    if (M?.inertiaKgMm2 && u) {
      const [de, U, fe] = M.inertiaKgMm2, be = Zt([1, 0, 0], u.transform.rotation), ge = Zt([0, 1, 0], u.transform.rotation), xe = Zt([0, 0, 1], u.transform.rotation);
      K = [0, 1, 2].map((De) => [0, 1, 2].map((Ae) => be[De] * de * be[Ae] + ge[De] * U * ge[Ae] + xe[De] * fe * xe[Ae]));
    } else if (M?.massKg !== void 0 && K && F > 0) {
      const de = G / F;
      K = K.map((U) => U.map((fe) => fe * de));
    }
    const ae = Math.max(ho, (K?.[0]?.[0] ?? 0) * cr), pe = Math.max(ho, (K?.[1]?.[1] ?? 0) * cr), ve = Math.max(ho, (K?.[2]?.[2] ?? 0) * cr), Ie = (K?.[0]?.[1] ?? 0) * cr, L = (K?.[0]?.[2] ?? 0) * cr, R = (K?.[1]?.[2] ?? 0) * cr;
    H.push(`  <link name="${Tt(l)}">`), H.push("    <inertial>"), H.push(`      <origin xyz="${Kn(re)}" rpy="0 0 0"/>`), H.push(`      <mass value="${mt(G)}"/>`), H.push(`      <inertia ixx="${mt(ae)}" ixy="${mt(Ie)}" ixz="${mt(L)}" iyy="${mt(pe)}" iyz="${mt(R)}" izz="${mt(ve)}"/>`), H.push("    </inertial>"), H.push("    <visual>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push(`      <material name="${Tt(l)}_mat"><color rgba="${wm(ue.color)}"/></material>`), H.push("    </visual>");
    const z = u?.physics?.collisionMode ?? "compound";
    if (z === "box") {
      const de = [
        (ue.bounds.min[0] + ue.bounds.max[0]) * 0.5 * gt - g[0],
        (ue.bounds.min[1] + ue.bounds.max[1]) * 0.5 * gt - g[1],
        (ue.bounds.min[2] + ue.bounds.max[2]) * 0.5 * gt - g[2]
      ], U = [
        Math.max(1e-6, (ue.bounds.max[0] - ue.bounds.min[0]) * gt),
        Math.max(1e-6, (ue.bounds.max[1] - ue.bounds.min[1]) * gt),
        Math.max(1e-6, (ue.bounds.max[2] - ue.bounds.min[2]) * gt)
      ];
      H.push("    <collision>"), H.push(`      <origin xyz="${Kn(de)}" rpy="0 0 0"/>`), H.push(`      <geometry><box size="${Kn(U)}"/></geometry>`), H.push("    </collision>");
    } else z !== "none" && (H.push("    <collision>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push("    </collision>"));
    H.push("  </link>"), ee.push({ id: ue.id, linkName: l, meshFile: f, massKg: G, originM: g });
  }
  const te = /* @__PURE__ */ new Set(), ie = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Map();
  for (const ue of _) {
    const l = fs(ue.joint.id, "joint");
    let g = l, f = 2;
    for (; te.has(g); )
      g = `${l}_${f++}`;
    te.add(g), ie.set(ue.joint.id, g), le.set(ue.joint.id, ue.reversed);
  }
  const ce = [];
  if (W)
    for (const ue of h) {
      const l = c.get(ue), g = fs(`world_to_${l}`, "world_joint");
      H.push(`  <joint name="${Tt(g)}" type="fixed">`), H.push('    <parent link="world"/>'), H.push(`    <child link="${Tt(l)}"/>`), H.push('    <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push("  </joint>"), ce.push({ id: g, urdfName: g, type: "fixed", parent: "world", child: l });
    }
  for (const ue of _) {
    const { joint: l, parentId: g, childId: f, reversed: u, anchorM: y, axisWorld: M } = ue, T = c.get(g), q = c.get(f), F = C.get(g) ?? [0, 0, 0], G = [
      y[0] - F[0],
      y[1] - F[1],
      y[2] - F[2]
    ], V = ie.get(l.id);
    if (l.kind === "pivot") {
      const ae = `${V}_pivot_x`, pe = `${V}_pivot_y`;
      for (const R of [ae, pe])
        H.push(`  <link name="${Tt(R)}">`), H.push("    <inertial>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <mass value="${mt(ym)}"/>`), H.push(`      <inertia ixx="${mt(mo)}" ixy="0" ixz="0" iyy="${mt(mo)}" iyz="0" izz="${mt(mo)}"/>`), H.push("    </inertial>"), H.push("  </link>");
      const ve = [
        [`${V}_rx`, T, ae, G, [1, 0, 0]],
        [`${V}_ry`, ae, pe, [0, 0, 0], [0, 1, 0]],
        [`${V}_rz`, pe, q, [0, 0, 0], [0, 0, 1]]
      ], Ie = l.coneAngle !== void 0, L = Ie ? "revolute" : "continuous";
      for (const [R, z, de, U, fe] of ve)
        H.push(`  <joint name="${Tt(R)}" type="${L}">`), H.push(`    <parent link="${Tt(z)}"/>`), H.push(`    <child link="${Tt(de)}"/>`), H.push(`    <origin xyz="${Kn(U)}" rpy="0 0 0"/>`), H.push(`    <axis xyz="${Kn(fe)}"/>`), Ie ? H.push(`    <limit lower="${mt(-l.coneAngle)}" upper="${mt(l.coneAngle)}" effort="10" velocity="6"/>`) : H.push('    <limit effort="10" velocity="6"/>'), H.push("  </joint>");
      ce.push({ id: l.id, urdfName: V, type: "pivot-3dof", parent: T, child: q });
      continue;
    }
    const re = l.limits ? u ? [-l.limits[1], -l.limits[0]] : l.limits : void 0;
    let K;
    if (l.kind === "fixed" ? K = "fixed" : l.kind === "slider" ? K = "prismatic" : K = re ? "revolute" : "continuous", H.push(`  <joint name="${Tt(V)}" type="${K}">`), H.push(`    <parent link="${Tt(T)}"/>`), H.push(`    <child link="${Tt(q)}"/>`), H.push(`    <origin xyz="${Kn(G)}" rpy="0 0 0"/>`), K !== "fixed" && H.push(`    <axis xyz="${Kn(M)}"/>`), K === "revolute" && re)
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
function qp(e, t, n = {}) {
  const { urdf: s, meshes: r, report: o } = $m(e, t, n), i = {
    [`${o.robotName}.urdf`]: Qt(s),
    ...r
  }, a = $r(i);
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(m("The URDF archive exceeds 64 MiB; no export was delivered."));
  return { bytes: a, report: o };
}
const bt = 1e-3, km = 1e-3, lr = 1e-6, po = 1e-9, go = 1e-12;
function He(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Dr(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function ec(e, t) {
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
function vm(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16), s = (n >> 16 & 255) / 255, r = (n >> 8 & 255) / 255, o = (n & 255) / 255;
  return `${jt(s)} ${jt(r)} ${jt(o)} 1`;
}
function Sm(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function Em(e, t) {
  const { positions: n, indices: s } = e, r = Math.floor(s.length / 3), o = new ArrayBuffer(84 + r * 50), i = new DataView(o), a = new TextEncoder().encode(`CrispCAD MJCF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(o, 0, a.length).set(a), i.setUint32(80, r, !0);
  let c = 84;
  for (let d = 0; d < s.length; d += 3) {
    const w = s[d] * 3, x = s[d + 1] * 3, k = s[d + 2] * 3, E = n[w] * bt - t[0], h = n[w + 1] * bt - t[1], _ = n[w + 2] * bt - t[2], N = n[x] * bt - t[0], C = n[x + 1] * bt - t[1], P = n[x + 2] * bt - t[2], B = n[k] * bt - t[0], A = n[k + 1] * bt - t[1], D = n[k + 2] * bt - t[2], Z = N - E, ee = C - h, H = P - _, W = B - E, X = A - h, te = D - _;
    let ie = ee * te - H * X, le = H * W - Z * te, ce = Z * X - ee * W;
    const ue = Math.hypot(ie, le, ce);
    ue > 0 ? (ie /= ue, le /= ue, ce /= ue) : (ie = 0, le = 0, ce = 0), i.setFloat32(c, ie, !0), c += 4, i.setFloat32(c, le, !0), c += 4, i.setFloat32(c, ce, !0), c += 4, i.setFloat32(c, E, !0), c += 4, i.setFloat32(c, h, !0), c += 4, i.setFloat32(c, _, !0), c += 4, i.setFloat32(c, N, !0), c += 4, i.setFloat32(c, C, !0), c += 4, i.setFloat32(c, P, !0), c += 4, i.setFloat32(c, B, !0), c += 4, i.setFloat32(c, A, !0), c += 4, i.setFloat32(c, D, !0), c += 4, i.setUint16(c, 0, !0), c += 2;
  }
  return new Uint8Array(o);
}
function Am(e, t, n = {}) {
  const s = t.filter((M) => !M.reference && !M.hole && M.indices.length > 0);
  if (!s.length)
    throw new Error(m("There are no solid bodies to export"));
  const r = Dr(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = id(e), a = new Map(s.map((M) => [M.id, M])), c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
  for (const M of s)
    d.set(M.id, ec(Dr(M.name, `body_${M.id.slice(0, 6)}`), c));
  const w = (e.joints ?? []).filter((M) => a.has(M.bodyA) && a.has(M.bodyB)), x = /* @__PURE__ */ new Map();
  for (const M of s)
    x.set(M.id, []);
  for (const M of w)
    x.get(M.bodyA).push(M), x.get(M.bodyB).push(M);
  const k = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Set(), _ = [], N = [], C = (M) => e.nodes[M]?.physics?.motion === "static", P = [...s.map((M) => M.id)].sort((M, T) => Number(C(T)) - Number(C(M))), B = (M, T) => {
    const q = T ? M.bodyB : M.bodyA, F = e.nodes[q], G = T ? M.anchorB : M.anchorA, V = T ? M.axisB : M.axisA, re = F ? Bn(G, F.transform) : G, K = F ? Zt(V, F.transform.rotation) : V, ae = Sm(T ? [-K[0], -K[1], -K[2]] : K);
    return {
      anchorWorldM: [re[0] * bt, re[1] * bt, re[2] * bt],
      axisWorld: ae
    };
  };
  for (const M of P) {
    if (k.has(M))
      continue;
    k.add(M), N.push(M);
    const T = [M];
    for (; T.length; ) {
      const q = T.shift();
      for (const F of x.get(q) ?? []) {
        if (h.has(F.id))
          continue;
        const G = F.bodyA === q ? F.bodyB : F.bodyA;
        if (k.has(G))
          continue;
        k.add(G), h.add(F.id);
        const V = F.bodyB === q, { anchorWorldM: re, axisWorld: K } = B(F, V), ae = E.get(q) ?? [];
        ae.push({ joint: F, parentId: q, childId: G, flipped: V, anchorWorldM: re, axisWorld: K }), E.set(q, ae), T.push(G);
      }
    }
  }
  for (const M of w)
    h.has(M.id) || _.push(M);
  const A = /* @__PURE__ */ new Map();
  for (const M of N) {
    A.set(M, [0, 0, 0]);
    const T = [M];
    for (; T.length; ) {
      const q = T.pop();
      for (const F of E.get(q) ?? [])
        A.set(F.childId, F.anchorWorldM), T.push(F.childId);
    }
  }
  const D = ni(s), Z = new Map(D.map((M) => [M.id, M])), ee = an().densityKgM3, H = {}, W = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Map(), te = [];
  let ie = 0;
  const le = ['<?xml version="1.0" encoding="utf-8"?>'];
  le.push("<!-- Generated by CrispCAD (MJCF / MuJoCo XML) -->");
  for (const M of n.credits ?? [])
    le.push(`<!-- ${M.replace(/--/g, "- -")} -->`);
  le.push(`<mujoco model="${He(r)}">`), le.push(`  <compiler angle="radian" meshdir="${He(o)}" autolimits="true"/>`), le.push(`  <option gravity="${_n(i.gravity)}" timestep="0.005"/>`), le.push("  <asset>");
  for (const M of s) {
    const T = d.get(M.id), q = A.get(M.id) ?? [0, 0, 0], F = `${T}.stl`;
    H[`${o}/${F}`] = Em(M, q), le.push(`    <mesh name="${He(T)}_mesh" file="${He(F)}"/>`);
  }
  le.push("  </asset>");
  const ce = (M, T, q, F) => {
    const G = a.get(M), V = e.nodes[M], re = d.get(M), K = A.get(M) ?? [0, 0, 0], ae = [
      K[0] - T[0],
      K[1] - T[1],
      K[2] - T[2]
    ];
    if (le.push(`${F}<body name="${He(re)}" pos="${_n(ae)}">`), !q)
      C(M) || le.push(`${F}  <freejoint name="${He(re)}_free"/>`);
    else if (q.joint.kind !== "fixed") {
      const Le = q.joint, We = ec(Dr(Le.control?.port ? `joint_${Le.control.port}` : `${Le.kind}_${re}`, `joint_${Le.id.slice(0, 6)}`), W);
      X.set(Le.id, We);
      const $t = Le.kind === "hinge" ? "hinge" : Le.kind === "slider" ? "slide" : "ball", Mt = [`name="${He(We)}"`, `type="${$t}"`, 'pos="0 0 0"'];
      if ($t !== "ball" && Mt.push(`axis="${_n(q.axisWorld)}"`), Le.limits && (Le.kind === "hinge" || Le.kind === "slider")) {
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
    const pe = V?.physics?.densityKgM3 ?? ee, ve = V?.physics?.massOverride, Ie = Z.get(M), L = Ie ? ri(Ie, pe) : null, R = L ? Math.max(po, Math.abs(L.massG) * km) : po, z = ve?.massKg !== void 0 ? Math.max(po, ve.massKg) : R;
    ie += z;
    const de = ve?.centerOfMassMm && V ? Bn(ve.centerOfMassMm, V.transform) : L ? L.centroidMm : null, U = de ? [de[0] * bt - K[0], de[1] * bt - K[1], de[2] * bt - K[2]] : [0, 0, 0];
    let fe = L?.inertiaKgMm2;
    if (ve?.inertiaKgMm2 && V) {
      const [Le, We, $t] = ve.inertiaKgMm2, Mt = Zt([1, 0, 0], V.transform.rotation), st = Zt([0, 1, 0], V.transform.rotation), en = Zt([0, 0, 1], V.transform.rotation);
      fe = [0, 1, 2].map((tn) => [0, 1, 2].map((In) => Mt[tn] * Le * Mt[In] + st[tn] * We * st[In] + en[tn] * $t * en[In]));
    } else if (ve?.massKg !== void 0 && fe && R > 0) {
      const Le = z / R;
      fe = fe.map((We) => We.map(($t) => $t * Le));
    }
    const be = Math.max(go, (fe?.[0]?.[0] ?? 0) * lr), ge = Math.max(go, (fe?.[1]?.[1] ?? 0) * lr), xe = Math.max(go, (fe?.[2]?.[2] ?? 0) * lr), De = (fe?.[0]?.[1] ?? 0) * lr, Ae = (fe?.[0]?.[2] ?? 0) * lr, _e = (fe?.[1]?.[2] ?? 0) * lr;
    le.push(`${F}  <inertial pos="${_n(U)}" mass="${jt(z)}" fullinertia="${_n([be, ge, xe, De, Ae, _e])}"/>`);
    const Ve = V?.physics?.collisionMode ?? "compound", qe = V?.physics?.friction ?? an().friction, Qe = vm(G.color);
    if (Ve === "none")
      le.push(`${F}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
    else if (Ve === "box") {
      le.push(`${F}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
      const Le = [
        (G.bounds.min[0] + G.bounds.max[0]) * 0.5 * bt - K[0],
        (G.bounds.min[1] + G.bounds.max[1]) * 0.5 * bt - K[1],
        (G.bounds.min[2] + G.bounds.max[2]) * 0.5 * bt - K[2]
      ], We = [
        Math.max(1e-5, (G.bounds.max[0] - G.bounds.min[0]) * 0.5 * bt),
        Math.max(1e-5, (G.bounds.max[1] - G.bounds.min[1]) * 0.5 * bt),
        Math.max(1e-5, (G.bounds.max[2] - G.bounds.min[2]) * 0.5 * bt)
      ];
      le.push(`${F}  <geom name="${He(re)}_col" type="box" pos="${_n(Le)}" size="${_n(We)}" friction="${jt(qe)} 0.005 0.0001" rgba="0 0 0 0"/>`);
    } else
      le.push(`${F}  <geom name="${He(re)}_geom" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" friction="${jt(qe)} 0.005 0.0001"/>`);
    for (const Le of E.get(M) ?? [])
      ce(Le.childId, K, Le, `${F}  `);
    le.push(`${F}</body>`);
  };
  le.push("  <worldbody>"), i.ground !== !1 && le.push(`    <geom name="ground" type="plane" pos="0 0 0" size="2 2 0.01" friction="${jt(i.groundFriction)} 0.005 0.0001" rgba="0.85 0.87 0.9 1"/>`);
  for (const M of N)
    ce(M, [0, 0, 0], void 0, "    ");
  le.push("  </worldbody>");
  const ue = /* @__PURE__ */ new Set(), l = [], g = (M, T) => {
    if (M === T || !d.has(M) || !d.has(T))
      return;
    const q = M < T ? `${M}\0${T}` : `${T}\0${M}`;
    ue.has(q) || (ue.add(q), l.push(`    <exclude body1="${He(d.get(M))}" body2="${He(d.get(T))}"/>`));
  };
  for (const [M, T] of i.collisionExclusions ?? [])
    g(M, T);
  for (const M of w)
    (M.collideConnected === !1 || i.ignoreJointedCollisions === !0 && M.collideConnected !== !0) && g(M.bodyA, M.bodyB);
  l.length && (le.push("  <contact>"), le.push(...l), le.push("  </contact>"));
  const f = [], u = [], y = [];
  for (const M of _) {
    const T = d.get(M.bodyA), q = d.get(M.bodyB), F = `loop_${Dr(M.id, "joint")}`;
    if (u.push(M.id), M.kind === "fixed")
      f.push(`    <weld name="${He(F)}" body1="${He(T)}" body2="${He(q)}"/>`);
    else {
      const { anchorWorldM: G } = B(M, !1), V = A.get(M.bodyA) ?? [0, 0, 0], re = [
        G[0] - V[0],
        G[1] - V[1],
        G[2] - V[2]
      ];
      f.push(`    <connect name="${He(F)}" body1="${He(T)}" body2="${He(q)}" anchor="${_n(re)}"/>`);
    }
  }
  for (const M of w) {
    if (M.kind !== "hinge" || !M.gearMesh)
      continue;
    const T = X.get(M.id), q = X.get(M.gearMesh.joint);
    if (!T || !q)
      continue;
    const F = `gear_${Dr(M.id, "pair")}`;
    y.push(M.id), f.push(`    <joint name="${He(F)}" joint1="${He(q)}" joint2="${He(T)}" polycoef="0 ${jt(M.gearMesh.ratio)} 0 0 0"/>`);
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
function Yp(e, t, n = {}) {
  const { xml: s, meshes: r, report: o } = Am(e, t, n), i = { [`${o.modelName}.xml`]: Qt(s) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: $r(i, { level: 6 }), report: o };
}
const yt = 1e-3, Cm = 1e-3, ur = 1e-6, bo = 1e-9, yo = 1e-12;
function Gt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function wo(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function tc(e, t) {
  let n = e, s = 2;
  for (; t.has(n); )
    n = `${e}_${s++}`;
  return t.add(n), n;
}
function xt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Nr(e) {
  return e.map(xt).join(" ");
}
function Im(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16);
  return `${xt((n >> 16 & 255) / 255)} ${xt((n >> 8 & 255) / 255)} ${xt((n & 255) / 255)} 1`;
}
function Om(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function jm(e) {
  const { positions: t, indices: n } = e, s = Math.floor(n.length / 3), r = new ArrayBuffer(84 + s * 50), o = new DataView(r), i = new TextEncoder().encode(`CrispCAD SDF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(r, 0, i.length).set(i), o.setUint32(80, s, !0);
  let a = 84;
  for (let c = 0; c < n.length; c += 3) {
    const d = n[c] * 3, w = n[c + 1] * 3, x = n[c + 2] * 3, k = t[d] * yt, E = t[d + 1] * yt, h = t[d + 2] * yt, _ = t[w] * yt, N = t[w + 1] * yt, C = t[w + 2] * yt, P = t[x] * yt, B = t[x + 1] * yt, A = t[x + 2] * yt, D = _ - k, Z = N - E, ee = C - h, H = P - k, W = B - E, X = A - h;
    let te = Z * X - ee * W, ie = ee * H - D * X, le = D * W - Z * H;
    const ce = Math.hypot(te, ie, le);
    ce > 0 ? (te /= ce, ie /= ce, le /= ce) : (te = 0, ie = 0, le = 0), o.setFloat32(a, te, !0), a += 4, o.setFloat32(a, ie, !0), a += 4, o.setFloat32(a, le, !0), a += 4, o.setFloat32(a, k, !0), a += 4, o.setFloat32(a, E, !0), a += 4, o.setFloat32(a, h, !0), a += 4, o.setFloat32(a, _, !0), a += 4, o.setFloat32(a, N, !0), a += 4, o.setFloat32(a, C, !0), a += 4, o.setFloat32(a, P, !0), a += 4, o.setFloat32(a, B, !0), a += 4, o.setFloat32(a, A, !0), a += 4, o.setUint16(a, 0, !0), a += 2;
  }
  return new Uint8Array(r);
}
function Dm(e, t, n = {}) {
  const s = t.filter((C) => !C.reference && !C.hole && C.indices.length > 0);
  if (!s.length)
    throw new Error(m("There are no solid bodies to export"));
  const r = wo(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), o = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = new Map(s.map((C) => [C.id, C])), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const C of s)
    c.set(C.id, tc(wo(C.name, `link_${C.id.slice(0, 6)}`), a));
  const d = ni(s), w = new Map(d.map((C) => [C.id, C])), x = an().densityKgM3, k = {};
  let E = 0;
  const h = ['<?xml version="1.0" encoding="utf-8"?>'];
  h.push("<!-- Generated by CrispCAD (SDFormat 1.9) -->");
  for (const C of n.credits ?? [])
    h.push(`<!-- ${C.replace(/--/g, "- -")} -->`);
  h.push('<sdf version="1.9">'), h.push(`  <model name="${Gt(r)}">`);
  for (const C of s) {
    const P = c.get(C.id), B = e.nodes[C.id], A = `${o}/${P}.stl`;
    k[A] = jm(C);
    const D = B?.physics?.densityKgM3 ?? x, Z = B?.physics?.massOverride, ee = w.get(C.id), H = ee ? ri(ee, D) : null, W = H ? Math.max(bo, Math.abs(H.massG) * Cm) : bo, X = Z?.massKg !== void 0 ? Math.max(bo, Z.massKg) : W;
    E += X;
    const te = Z?.centerOfMassMm && B ? Bn(Z.centerOfMassMm, B.transform) : H ? H.centroidMm : null, ie = te ? [te[0] * yt, te[1] * yt, te[2] * yt] : [0, 0, 0];
    let le = H?.inertiaKgMm2;
    if (Z?.inertiaKgMm2 && B) {
      const [q, F, G] = Z.inertiaKgMm2, V = Zt([1, 0, 0], B.transform.rotation), re = Zt([0, 1, 0], B.transform.rotation), K = Zt([0, 0, 1], B.transform.rotation);
      le = [0, 1, 2].map((ae) => [0, 1, 2].map((pe) => V[ae] * q * V[pe] + re[ae] * F * re[pe] + K[ae] * G * K[pe]));
    } else if (Z?.massKg !== void 0 && le && W > 0) {
      const q = X / W;
      le = le.map((F) => F.map((G) => G * q));
    }
    const ce = Math.max(yo, (le?.[0]?.[0] ?? 0) * ur), ue = Math.max(yo, (le?.[1]?.[1] ?? 0) * ur), l = Math.max(yo, (le?.[2]?.[2] ?? 0) * ur), g = (le?.[0]?.[1] ?? 0) * ur, f = (le?.[0]?.[2] ?? 0) * ur, u = (le?.[1]?.[2] ?? 0) * ur, y = B?.physics?.friction ?? an().friction, M = B?.physics?.collisionMode ?? "compound", T = Im(C.color);
    if (h.push(`    <link name="${Gt(P)}">`), h.push("      <pose>0 0 0 0 0 0</pose>"), h.push("      <inertial>"), h.push(`        <pose>${Nr(ie)} 0 0 0</pose>`), h.push(`        <mass>${xt(X)}</mass>`), h.push("        <inertia>"), h.push(`          <ixx>${xt(ce)}</ixx><ixy>${xt(g)}</ixy><ixz>${xt(f)}</ixz>`), h.push(`          <iyy>${xt(ue)}</iyy><iyz>${xt(u)}</iyz><izz>${xt(l)}</izz>`), h.push("        </inertia>"), h.push("      </inertial>"), h.push(`      <visual name="${Gt(P)}_visual">`), h.push(`        <geometry><mesh><uri>${Gt(A)}</uri></mesh></geometry>`), h.push(`        <material><ambient>${T}</ambient><diffuse>${T}</diffuse></material>`), h.push("      </visual>"), M === "box") {
      const q = (C.bounds.min[0] + C.bounds.max[0]) * 0.5 * yt, F = (C.bounds.min[1] + C.bounds.max[1]) * 0.5 * yt, G = (C.bounds.min[2] + C.bounds.max[2]) * 0.5 * yt, V = Math.max(1e-6, (C.bounds.max[0] - C.bounds.min[0]) * yt), re = Math.max(1e-6, (C.bounds.max[1] - C.bounds.min[1]) * yt), K = Math.max(1e-6, (C.bounds.max[2] - C.bounds.min[2]) * yt);
      h.push(`      <collision name="${Gt(P)}_collision">`), h.push(`        <pose>${Nr([q, F, G])} 0 0 0</pose>`), h.push(`        <geometry><box><size>${Nr([V, re, K])}</size></box></geometry>`), h.push(`        <surface><friction><ode><mu>${xt(y)}</mu><mu2>${xt(y)}</mu2></ode></friction></surface>`), h.push("      </collision>");
    } else M !== "none" && (h.push(`      <collision name="${Gt(P)}_collision">`), h.push(`        <geometry><mesh><uri>${Gt(A)}</uri></mesh></geometry>`), h.push(`        <surface><friction><ode><mu>${xt(y)}</mu><mu2>${xt(y)}</mu2></ode></friction></surface>`), h.push("      </collision>"));
    h.push("    </link>"), B?.physics?.motion === "static" && (h.push(`    <joint name="${Gt(P)}_world_fixed" type="fixed">`), h.push("      <parent>world</parent>"), h.push(`      <child>${Gt(P)}</child>`), h.push("    </joint>"));
  }
  const _ = (e.joints ?? []).filter((C) => i.has(C.bodyA) && i.has(C.bodyB)), N = /* @__PURE__ */ new Set();
  for (const C of _) {
    const P = c.get(C.bodyA), B = c.get(C.bodyB), A = tc(wo(C.control?.port ? `joint_${C.control.port}` : `${C.kind}_${P}_${B}`, `joint_${C.id.slice(0, 6)}`), N), D = C.kind === "hinge" ? "revolute" : C.kind === "slider" ? "prismatic" : C.kind === "pivot" ? "ball" : "fixed", Z = e.nodes[C.bodyA], ee = Z ? Bn(C.anchorA, Z.transform) : C.anchorA, H = [ee[0] * yt, ee[1] * yt, ee[2] * yt], W = Om(Z ? Zt(C.axisA, Z.transform.rotation) : C.axisA);
    if (h.push(`    <joint name="${Gt(A)}" type="${D}">`), h.push(`      <pose>${Nr(H)} 0 0 0</pose>`), h.push(`      <parent>${Gt(P)}</parent>`), h.push(`      <child>${Gt(B)}</child>`), D === "revolute" || D === "prismatic") {
      if (h.push("      <axis>"), h.push(`        <xyz>${Nr(W)}</xyz>`), C.limits) {
        const X = C.kind === "slider" ? yt : 1;
        h.push("        <limit>"), h.push(`          <lower>${xt(C.limits[0] * X)}</lower>`), h.push(`          <upper>${xt(C.limits[1] * X)}</upper>`), C.drive && h.push(`          <effort>${xt(C.drive.maxEffort)}</effort>`), h.push("        </limit>");
      }
      if (C.spring) {
        if (h.push("        <dynamics>"), C.spring.damping > 0 && h.push(`          <damping>${xt(C.spring.damping)}</damping>`), C.spring.stiffness > 0 && h.push(`          <spring_stiffness>${xt(C.spring.stiffness)}</spring_stiffness>`), C.spring.rest !== void 0) {
          const X = C.kind === "slider" ? C.spring.rest * yt : C.spring.rest;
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
    meshes: k,
    report: {
      modelName: r,
      linkCount: s.length,
      jointCount: _.length,
      totalMassKg: E
    }
  };
}
function Gp(e, t, n = {}) {
  const { sdf: s, meshes: r, report: o } = Dm(e, t, n), i = { [`${o.modelName}.sdf`]: Qt(s) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: $r(i, { level: 6 }), report: o };
}
const gn = 1048576, Wp = Object.freeze({ maxFileBytes: 16 * gn, maxProjectJsonBytes: 16 * gn, maxEntries: 4096, maxExpandedBytes: 64 * gn, maxEntryBytes: 16 * gn, maxRatio: 1e3, maxNodes: 2e3, maxStates: 5001, maxDepth: 16, maxMeshCoordinates: 75e4 }), Cl = Object.freeze({ maxFileBytes: 64 * gn, maxProjectJsonBytes: 64 * gn, maxEntries: 4096, maxExpandedBytes: 256 * gn, maxEntryBytes: 64 * gn, maxRatio: 1e3, maxNodes: 1e4, maxStates: 5001, maxDepth: 32, maxMeshCoordinates: 3e6 }), Nm = ["com.layerling.project", "com.sketchforge.project"], xo = 4, Jt = (e) => !!e && typeof e == "object" && !Array.isArray(e), dn = (e, t = 512) => typeof e == "string" && e.length > 0 && e.length <= t, Ze = (e) => {
  throw new Kt(m`The .lyl file is malformed: ${e}.`);
}, Tm = ["x", "z", "elevation", "rotation", "rotationX", "rotationZ"], _m = ["width", "depth", "height"];
function Pm(e, t = Cl) {
  if (!e.byteLength)
    throw new Kt(m("The .lyl file is empty."));
  if (e.byteLength > t.maxFileBytes)
    throw new Kt(m`The .lyl file is larger than ${Math.floor(t.maxFileBytes / gn)} MiB.`);
  if (e.find((W) => W > 32) === 123)
    throw new Kt(m("This is a plain-JSON layerling prototype file (format version 0). Open it in layerling and save it again to get a current .lyl file."));
  const s = ad(e, t), r = s.get("project.json") ?? Ze(m("project.json is missing"));
  if (r.size > t.maxProjectJsonBytes)
    throw new Kt(m`project.json in the .lyl file is larger than ${Math.floor(t.maxProjectJsonBytes / gn)} MiB.`);
  let o;
  try {
    o = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(ya(e, r)));
  } catch (W) {
    if (W instanceof Kt)
      throw W;
    Ze(m("project.json is not valid JSON"));
  }
  Jt(o) || Ze(m("project.json is not an object"));
  const i = o;
  if (!Nm.includes(i.schema))
    throw new Kt(m`The .lyl file is not a layerling project (schema ${String(i.schema).slice(0, 60)}).`);
  const a = i.formatVersion, c = i.minimumReaderVersion ?? a;
  if ((!Number.isInteger(a) || a < 1 || !Number.isInteger(c) || c < 1) && Ze(m("the format version")), a > xo || c > xo)
    throw new Kt(m`The .lyl file needs a reader for format version ${Math.max(a, c)}; CrispCAD reads versions 1 to ${xo}.`);
  const d = Jt(i.metadata) ? i.metadata : {};
  i.assets !== void 0 && !Array.isArray(i.assets) && Ze(m("the asset list"));
  const w = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map();
  for (const W of i.assets ?? []) {
    (!Jt(W) || !dn(W.id, 200) || !dn(W.kind, 64) || !dn(W.path, 400) || !Number.isInteger(W.byteLength) || W.byteLength < 0 || typeof W.sha256 != "string" || !/^[0-9a-f]{64}$/.test(W.sha256)) && Ze(m("an asset record"));
    const X = W;
    w.has(X.id) && Ze(m`asset ${X.id} is listed twice`), X.path.startsWith("assets/") || Ze(m`asset ${X.id} lies outside assets/`);
    const te = s.get(X.path) ?? Ze(m`asset ${X.id} is missing`);
    te.size !== X.byteLength && Ze(m`asset ${X.id} has the wrong length`), X.kind === "attachment" && a < 3 && Ze(m("attachments in a package older than version 3")), w.set(X.id, X), x.set(X.id, te);
  }
  const k = /* @__PURE__ */ new Map();
  for (const [W, X] of x) {
    const te = ya(e, X);
    ti(te) !== w.get(W).sha256 && Ze(m`asset ${W} does not match its SHA-256`), (w.get(W).kind === "derived-mesh" || w.get(W).kind === "source") && k.set(W, te);
  }
  const E = (W) => k.get(W) ?? Ze(m`asset ${W} is not geometry`);
  i.attachments !== void 0 && (Array.isArray(i.attachments) || Ze(m("the attachment list")), a < 3 && i.attachments.length && Ze(m("attachments in a package older than version 3"))), (!Array.isArray(i.states) || !i.states.length) && Ze(m("the state list"));
  const h = i.states;
  if (h.length > t.maxStates)
    throw new Kt(m`The .lyl file has more than ${t.maxStates} undo states.`);
  const _ = /* @__PURE__ */ new Set();
  for (const W of h)
    (!Jt(W) || !dn(W.id, 200)) && Ze(m("a state")), _.has(W.id) && Ze(m("a state is listed twice")), _.add(W.id);
  let N = i.sceneStateId;
  if (N === void 0 && Jt(i.history) && Array.isArray(i.history.entries) && Number.isInteger(i.history.index)) {
    const W = i.history.entries[i.history.index];
    Jt(W) && (N = W.stateId);
  }
  N === void 0 && h.length === 1 && (N = h[0].id), (!dn(N, 200) || !_.has(N)) && Ze(m("the current state is missing"));
  const C = h.find((W) => W.id === N);
  if ((!Array.isArray(C.nodes) || !Array.isArray(C.rootNodeIds)) && Ze(m("the current state has no nodes")), C.nodes.length > t.maxNodes)
    throw new Kt(m`The .lyl file has more than ${t.maxNodes} objects.`);
  const P = /* @__PURE__ */ new Map();
  for (const W of C.nodes) {
    (!Jt(W) || !dn(W.nodeId, 1024) || !Jt(W.definition)) && Ze(m("an object node"));
    const X = W, te = X.definition;
    P.has(X.nodeId) && Ze(m`object ${String(X.nodeId).slice(0, 80)} is listed twice`), dn(te.kind, 64) || Ze(m`object ${String(te.name ?? X.nodeId).slice(0, 80)} has no kind`);
    for (const le of Tm)
      te[le] !== void 0 && (typeof te[le] != "number" || !Number.isFinite(te[le]) || Math.abs(te[le]) > 1e7) && Ze(m`object ${String(te.name ?? X.nodeId).slice(0, 80)} has an invalid ${le}`);
    for (const le of _m)
      (typeof te[le] != "number" || !Number.isFinite(te[le]) || te[le] < 0 || te[le] > 1e7) && Ze(m`object ${String(te.name ?? X.nodeId).slice(0, 80)} has an invalid ${le}`);
    if (X.importedMesh !== void 0) {
      Jt(X.importedMesh) || Ze(m("an imported mesh record"));
      const le = X.importedMesh;
      for (const ce of ["meshAssetId", "sourceAssetId"])
        le[ce] !== void 0 && (!dn(le[ce], 200) || !w.has(le[ce])) && Ze(m`object ${String(te.name ?? X.nodeId).slice(0, 80)} refers to a missing asset`);
    }
    const ie = X.groupedShapeNodeIds ?? [];
    (!Array.isArray(ie) || ie.some((le) => !dn(le, 1024))) && Ze(m("a group member list")), P.set(X.nodeId, { nodeId: X.nodeId, objectType: typeof X.objectType == "string" ? X.objectType : "native", definition: te, ...X.importedMesh ? { importedMesh: X.importedMesh } : {}, children: ie, raw: X });
  }
  const B = C.rootNodeIds;
  B.some((W) => typeof W != "string" || !P.has(W)) && Ze(m("a top-level object is missing")), new Set(B).size !== B.length && Ze(m("a top-level object is listed twice"));
  const A = /* @__PURE__ */ new Map();
  for (const W of P.values())
    for (const X of W.children)
      P.has(X) || Ze(m`group ${String(W.definition.name ?? W.nodeId).slice(0, 80)} has a missing member`), (A.has(X) || B.includes(X)) && Ze(m("an object belongs to two groups")), A.set(X, W.nodeId);
  const D = (W) => {
    let X = 0;
    for (let te = W; te !== void 0 && !(++X > t.maxDepth + 1); te = A.get(te))
      ;
    return X;
  };
  for (const W of P.keys())
    if (D(W) > t.maxDepth)
      throw new Kt(m`Groups in the .lyl file nest deeper than ${t.maxDepth} levels (or form a cycle).`);
  const Z = /* @__PURE__ */ new Set(), ee = (W) => {
    if (!Z.has(W)) {
      Z.add(W);
      for (const X of P.get(W).children)
        ee(X);
    }
  };
  B.forEach((W) => ee(W));
  for (const W of P.keys())
    Z.has(W) || Ze(m("an object belongs to no group and is not top-level"));
  const H = (W) => Array.isArray(W) ? W : [];
  return {
    name: dn(d.projectName, 200) ? d.projectName : "",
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
    asset: E
  };
}
const Il = [1, 0, 0, 0, 1, 0, 0, 0, 1], xr = (e, t) => {
  const n = new Array(9).fill(0);
  for (let s = 0; s < 3; s++)
    for (let r = 0; r < 3; r++)
      for (let o = 0; o < 3; o++)
        n[s * 3 + r] += e[s * 3 + o] * t[o * 3 + r];
  return n;
}, Ds = (e, t) => [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]], Ol = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], jl = (e) => [e[0], e[3], e[6], e[1], e[4], e[7], e[2], e[5], e[8]];
function Mo(e, t) {
  const n = t * Math.PI / 180, s = Math.cos(n), r = Math.sin(n);
  return e === "x" ? [1, 0, 0, 0, s, -r, 0, r, s] : e === "y" ? [s, 0, r, 0, 1, 0, -r, 0, s] : [s, -r, 0, r, s, 0, 0, 0, 1];
}
const Yo = [1, 0, 0, 0, 0, -1, 0, 1, 0], Rm = (e) => Ds(Yo, e), Yn = (e) => Math.abs(e) < 1e-9 ? 0 : Number(e.toFixed(9)), Lm = { origin: [0, 0, 0], R: Il, scale: [1, 1, 1] }, nt = (e, t, n = 0) => typeof e[t] == "number" && Number.isFinite(e[t]) ? e[t] : n, Fm = (e) => typeof e.color == "string" && /^#[0-9a-fA-F]{6}$/.test(e.color) ? e.color.toLowerCase() : "#9aa7b4", Bm = (e, t) => (typeof e.name == "string" && e.name.trim() ? e.name.trim() : t).replace(/[\u0000-\u001f]/g, " ").slice(0, 150), zm = /* @__PURE__ */ new Set(["id", "name", "kind", "color", "x", "z", "elevation", "size", "width", "depth", "height", "rotation", "rotationX", "rotationZ", "locked", "hidden", "hole", "steps", "segments", "transparent"]), Dl = (e) => e == null || e === !1 || e === 0 || e === "" || Array.isArray(e) && !e.length || typeof e == "object" && e !== null && !Array.isArray(e) && !Object.keys(e).length, Wt = (e, t) => {
  const n = zc(e);
  return Uc({ ...n, values: { ...n.values, ...t } });
}, Mn = 32, Um = {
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
    const a = Array.from({ length: o }, (x, k) => Math.sin(2 * Math.PI * k / o)), c = Array.from({ length: o }, (x, k) => -Math.cos(2 * Math.PI * k / o)), d = Math.max(...a) - Math.min(...a), w = Math.max(...c) - Math.min(...c);
    return { ...i, scale: [t / d, s / w, 1] };
  } },
  pyramid: { keys: ["sides", "topWidth", "topDepth"], build: (e, t, n, s, r) => {
    const o = Math.round(nt(e, "sides", 4)), i = Math.max(0, nt(e, "topWidth", 0)), a = Math.max(0, nt(e, "topDepth", 0));
    if (!(o < 3 || o > 32))
      return o === 4 && i === 0 && a === 0 ? r(Wt("pyramid", { width: t, depth: s, height: n })) : { node: Jm(t, s, n, o, i, a), mesh: !0 };
  } },
  roundRoof: { keys: [], build: (e, t, n, s) => ({ node: Km(t, s, n, Math.max(12, Math.min(64, Math.round(nt(e, "segments", Mn))))), mesh: !0 }) },
  text: { keys: ["text", "font", "bevel"], build: (e, t, n, s, r) => {
    const o = typeof e.text == "string" ? e.text.replace(/[\u0000-\u001f]/g, " ").trim() : "";
    if (!o || [...o].length > 48)
      return;
    const i = String(e.font ?? "").toLowerCase(), a = /serif/.test(i) ? "serif" : /mono/.test(i) ? "mono" : /block/.test(i) && /^[A-Z0-9 .-]{1,24}$/i.test(o) ? "block" : "sans", c = Math.min(40, Math.max(3, s)), d = Math.min(8, Math.max(0.5, n)), w = zc("text"), x = r(Uc({ ...w, text: o, font: a, values: { ...w.values, textHeight: c, textDepth: d } }));
    return x && { ...x, scale: [1, s / c, n / d] };
  } },
  wedge: { keys: [], build: (e, t, n, s, r) => r(Wt("wedge", { width: t, depth: s, height: n })) },
  // Layerling rounds the upright edges only (topBottomFillet rounds top and bottom, listed if set);
  // CrispCAD's rounded-box rounds every edge, so the body is built as a prism mesh of that outline.
  roundedBox: { keys: ["cornerFillet", "roundedBoxQuality"], build: (e, t, n, s) => ({ node: Vm(t, s, n, Math.min(Math.max(nt(e, "cornerFillet", 0), 0), t / 2, s / 2), Math.max(2, Math.min(32, Math.round(nt(e, "roundedBoxQuality", 8))))), mesh: !0 }) },
  slot: { keys: ["bevel"], build: (e, t, n, s, r) => t >= s ? r(Wt("capsule", { length: t, width: s, height: n, segments: 24 })) : void 0 }
};
function Vm(e, t, n, s, r) {
  const o = [], i = [[e / 2 - s, t / 2 - s, 0], [-e / 2 + s, t / 2 - s, 90], [-e / 2 + s, -t / 2 + s, 180], [e / 2 - s, -t / 2 + s, 270]];
  for (const [x, k, E] of i)
    for (let h = 0; h <= (s > 0 ? r : 0); h++) {
      const _ = (E + 90 * h / r) * Math.PI / 180;
      o.push([x + s * Math.cos(_), k + s * Math.sin(_)]);
    }
  const a = [], c = o.length, d = -n / 2, w = n / 2;
  for (let x = 0; x < c; x++) {
    const [k, E] = o[x], [h, _] = o[(x + 1) % c];
    a.push(0, 0, w, k, E, w, h, _, w, 0, 0, d, h, _, d, k, E, d, k, E, d, h, _, d, h, _, w, k, E, d, h, _, w, k, E, w);
  }
  return { kind: "mesh", positions: a.map(Yn), indices: Ts(a) };
}
function Jm(e, t, n, s, r, o) {
  const i = (k, E) => {
    if (s === 4)
      return [[-k, -E], [k, -E], [k, E], [-k, E]];
    const h = Array.from({ length: s }, (D, Z) => [Math.sin(2 * Math.PI * Z / s), -Math.cos(2 * Math.PI * Z / s)]), _ = h.map((D) => D[0]), N = h.map((D) => D[1]), C = (Math.min(..._) + Math.max(..._)) / 2, P = (Math.min(...N) + Math.max(...N)) / 2, B = (Math.max(..._) - Math.min(..._)) / 2 || 1, A = (Math.max(...N) - Math.min(...N)) / 2 || 1;
    return h.map(([D, Z]) => [(D - C) / B * k, (Z - P) / A * E]);
  }, a = i(e / 2, t / 2), c = -n / 2, d = n / 2, w = [], x = r > 1e-9 && o > 1e-9;
  for (let k = 0; k < s; k++) {
    const [E, h] = a[k], [_, N] = a[(k + 1) % s];
    w.push(0, 0, c, _, N, c, E, h, c);
  }
  if (x) {
    const k = i(r / 2, o / 2);
    for (let E = 0; E < s; E++) {
      const [h, _] = a[E], [N, C] = a[(E + 1) % s], [P, B] = k[E], [A, D] = k[(E + 1) % s];
      w.push(h, _, c, N, C, c, A, D, d, h, _, c, A, D, d, P, B, d), w.push(0, 0, d, P, B, d, A, D, d);
    }
  } else
    for (let k = 0; k < s; k++) {
      const [E, h] = a[k], [_, N] = a[(k + 1) % s];
      w.push(E, h, c, _, N, c, 0, 0, d);
    }
  return { kind: "mesh", positions: w.map(Yn), indices: Ts(w) };
}
function Km(e, t, n, s) {
  const r = Array.from({ length: s + 1 }, (h, _) => {
    const N = Math.PI * _ / s;
    return [e / 2 * Math.cos(N), -n / 2 + n * Math.sin(N)];
  }), o = -t / 2, i = t / 2, a = 0, c = [], d = (h, _) => {
    for (let A = 0; A < s; A++) {
      const [D, Z] = r[A], [ee, H] = r[A + 1];
      _ ? c.push(0, h, a, ee, h, H, D, h, Z) : c.push(0, h, a, D, h, Z, ee, h, H);
    }
    const [N, C] = r[s], [P, B] = r[0];
    _ ? c.push(0, h, a, P, h, B, N, h, C) : c.push(0, h, a, N, h, C, P, h, B);
  };
  d(o, !1), d(i, !0);
  for (let h = 0; h < s; h++) {
    const [_, N] = r[h], [C, P] = r[h + 1];
    c.push(_, o, N, _, i, N, C, i, P, _, o, N, C, i, P, C, o, P);
  }
  const [w, x] = r[0], [k, E] = r[s];
  return c.push(k, o, E, w, i, x, w, o, x, k, o, E, k, i, E, w, i, x), { kind: "mesh", positions: c.map(Yn), indices: Ts(c) };
}
function qm(e, t) {
  const n = [];
  return e === "box" && nt(t, "radius") > 0 && n.push(m("rounded edges")), ["cylinder", "ellipse", "slot"].includes(e) && nt(t, "bevel") > 0 && n.push(m("bevelled edges")), e === "roundedBox" && nt(t, "topBottomFillet") > 0 && n.push(m("rounded top and bottom")), n;
}
function Ct(e, t, n, s = 1) {
  const r = e.get(t) ?? { count: 0, names: [] };
  r.count += s, r.names.length < 5 && n && !r.names.includes(n) && r.names.push(n), e.set(t, r);
}
function Ym(e, t) {
  const n = xr(xr(Mo("x", nt(e, "rotationX")), Mo("y", nt(e, "rotation"))), Mo("z", nt(e, "rotationZ"))), s = t.scale, r = Math.abs(s[0] - s[1]) < 1e-9 && Math.abs(s[1] - s[2]) < 1e-9;
  let o = [nt(e, "width"), nt(e, "height"), nt(e, "depth")], i = !0;
  if (r)
    o = [o[0] * s[0], o[1] * s[0], o[2] * s[0]];
  else if (n.every((d) => Math.abs(d) < 1e-9 || Math.abs(Math.abs(d) - 1) < 1e-9)) {
    const d = jl(n).map(Math.abs), w = Ds(d, s);
    o = [o[0] * w[0], o[1] * w[1], o[2] * w[2]];
  } else
    i = !1;
  const a = [nt(e, "x") * s[0], (nt(e, "elevation") + nt(e, "height") / 2) * s[1], nt(e, "z") * s[2]];
  return { centre: Ol(t.origin, Ds(t.R, a)), R: xr(t.R, n), size: o, scaled: !r || Math.abs(s[0] - 1) > 1e-9, ok: i };
}
function nc(e, t, n = [1, 1, 1], s = Il) {
  const r = Xo(xr(xr(xr(Yo, t), jl(Yo)), s));
  return { position: Rm(e).map(Yn), rotation: r.map(Yn), scale: n.map((o) => Yn(o)) };
}
function Gm(e) {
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
function Nl(e) {
  const t = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (let s = 0; s < e.length; s += 3)
    for (let r = 0; r < 3; r++)
      t[r] = Math.min(t[r], e[s + r]), n[r] = Math.max(n[r], e[s + r]);
  return { min: t, max: n };
}
function Wm(e, t) {
  const n = Nl(e), s = n.min.map((a, c) => (a + n.max[c]) / 2), r = n.min.map((a, c) => n.max[c] - a), o = [t[0], t[2], t[1]], i = r.map((a, c) => a > 1e-12 ? o[c] / a : 1);
  return e.map((a, c) => Yn((a - s[c % 3]) * i[c % 3]));
}
const Ts = (e) => Array.from({ length: e.length / 3 }, (t, n) => n);
function Xm(e, t) {
  const n = t.importedMesh, s = t.definition, r = typeof n?.meshAssetId == "string" ? n.meshAssetId : void 0, o = typeof n?.sourceAssetId == "string" ? n.sourceAssetId : void 0;
  if (o) {
    const i = e.project.assets.get(o), a = String(i.sourceFormat ?? i.path.split(".").pop() ?? "").toLowerCase(), c = e.project.asset(o);
    if (["stl", "obj", "3mf"].includes(a)) {
      let d;
      try {
        a === "stl" ? d = xl(c).positions : d = (Al(`source.${a}`, c) ?? []).flatMap((w) => w.positions);
      } catch {
        if (!r)
          return { reason: m`${a.toUpperCase()} source that cannot be read` };
        d = [];
      }
      if (d.length) {
        const w = [nt(n, "baseWidth", NaN), nt(n, "baseDepth", NaN), nt(n, "baseHeight", NaN)], x = Nl(d), k = x.min.map((h, _) => x.max[_] - h), E = (h) => w.every((_, N) => !Number.isFinite(_) || Math.abs(_ - h[N]) <= 1e-3 * Math.max(1, _));
        if (!E(k) && E([k[0], k[2], k[1]]))
          for (let h = 0; h < d.length; h += 3) {
            const _ = d[h + 1];
            d[h + 1] = -d[h + 2], d[h + 2] = _;
          }
        return { positions: d };
      }
    } else if (!r)
      return { reason: m`${a.toUpperCase() || "?"} source (import it on its own)` };
  }
  if (r) {
    const i = Gm(e.project.asset(r));
    if (!i)
      return { reason: m("mesh asset in an unknown layout") };
    const a = new Array(i.length);
    for (let c = 0; c < i.length; c += 3)
      a[c] = i[c], a[c + 1] = -i[c + 2], a[c + 2] = i[c + 1];
    return { positions: a };
  }
  return { reason: m`${String(s.kind)} without geometry` };
}
function ds(e, t) {
  const n = ke();
  return e.fragment.nodes[n] = { ...t, id: n }, n;
}
function Hm(e) {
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
function rc(e, t, n, s) {
  for (const [r, o] of Object.entries(t))
    zm.has(r) || s.includes(r) || r.startsWith("grouped") || r === "groupOperation" || r === "multicolor" || Dl(o) || Ct(e.simplified, m`setting ${r}`, n);
}
function Go(e, t, n, s, r) {
  const o = e.project.nodes.get(t), i = o.definition, a = String(i.kind), c = Bm(i, a), d = Ym(i, n), w = Fm(i), x = i.hole === !0 ? { role: "hole" } : {};
  i.locked === !0 && Ct(e.simplified, m("lock"), c), i.hidden === !0 && s && Ct(e.simplified, m("hidden state of a group member"), c);
  const k = e.project.features.some((A) => A.outputObjectId === i.id && !["group", "boolean-subtraction", "boolean-intersection", "boolean-union"].includes(String(A.type))), E = o.children.length > 0, h = (A) => {
    const D = Xm(e, o);
    if ("reason" in D)
      return Ct(e.skipped, A ?? D.reason, c), [];
    if (!d.ok)
      return Ct(e.skipped, m("turned member of a group resized out of proportion"), c), [];
    if (e.coordinates += D.positions.length, e.coordinates > e.limits.maxMeshCoordinates)
      throw new Kt(m`The meshes in the .lyl file have more than ${e.limits.maxMeshCoordinates / 3} vertices.`);
    const Z = Wm(D.positions, d.size);
    return e.meshes++, A && Ct(e.simplified, A, c), [ds(e, { kind: "mesh", positions: Z, indices: Ts(Z), name: c, color: w, ...x, transform: nc(d.centre, d.R) })];
  };
  if (E) {
    const A = String(i.groupOperation ?? "group"), D = e.project.groups.find((ce) => ce.objectId === i.id || ce.nodeId === t), Z = String(D?.operation ?? ""), ee = { origin: Ol(d.centre, Ds(d.R, [0, -d.size[1] / 2, 0])), R: d.R, scale: [1, 1, 1].map((ce, ue) => {
      const l = nt(i, ["groupedBaseWidth", "groupedBaseHeight", "groupedBaseDepth"][ue], NaN), g = [nt(i, "width"), nt(i, "height"), nt(i, "depth")][ue];
      return Number.isFinite(l) && l > 1e-12 ? d.size[ue] / l : d.size[ue] / Math.max(g, 1e-12);
    }) };
    if (A === "bundle" && !s) {
      if (k)
        return h(m("bundle with a baked edge treatment, kept as a mesh"));
      const ce = ke(), ue = [];
      e.groupsOut.push({ id: ce, name: c, members: ue, ...r ? { parent: r } : {} }), e.bundles++;
      for (const l of o.children)
        ue.push(...Go(e, l, ee, !1, ce));
      return i.hidden === !0 && e.suppressed.push(...ue), [];
    }
    const H = A === "intersect" || A === "intersection" || Z === "boolean-intersection";
    if (k || !(A === "group" || A === "bundle" || H))
      return h(k ? m("group with a baked edge treatment, kept as a mesh") : m`group operation ${A}, kept as a mesh`);
    const X = { nodes: new Set(Object.keys(e.fragment.nodes)), skipped: structuredClone([...e.skipped]), simplified: structuredClone([...e.simplified]), counts: [e.editable, e.meshes, e.groups, e.coordinates] }, te = o.children.flatMap((ce) => Go(e, ce, ee, !0));
    if (te.length !== o.children.length || A === "bundle" && o.children.some((ce) => e.project.nodes.get(ce).definition.hole === !0)) {
      for (const ce of Object.keys(e.fragment.nodes))
        X.nodes.has(ce) || delete e.fragment.nodes[ce];
      e.skipped.clear();
      for (const [ce, ue] of X.skipped)
        e.skipped.set(ce, ue);
      e.simplified.clear();
      for (const [ce, ue] of X.simplified)
        e.simplified.set(ce, ue);
      return [e.editable, e.meshes, e.groups, e.coordinates] = X.counts, h(m("group with parts that cannot be rebuilt, kept as a mesh"));
    }
    e.groups++;
    const le = te.some((ce) => e.fragment.nodes[ce].role === "hole");
    if (H)
      return [ds(e, { kind: "boolean", operation: "intersect", inputs: te, name: c, color: w, ...x, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
    if (A === "bundle")
      for (const ce of te)
        delete e.fragment.nodes[ce].role;
    return [ds(e, { kind: "boolean", operation: "union", inputs: te, ...le ? { useHoleRoles: !0 } : {}, name: c, color: w, ...x, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
  }
  if (o.importedMesh && (o.importedMesh.sourceAssetId || o.importedMesh.meshAssetId) || a === "mesh")
    return rc(e, i, c, []), h(k ? m("baked edge treatment, kept as a mesh") : void 0);
  const _ = Um[a];
  if (!_)
    return Ct(e.skipped, m`shape ${a}`, c), [];
  if (!d.ok)
    return Ct(e.skipped, m("turned member of a group resized out of proportion"), c), [];
  const [N, C, P] = d.size;
  if (!(N > 0 && C > 0 && P > 0))
    return Ct(e.skipped, m`${a} without size`, c), [];
  let B;
  try {
    B = _.build(i, N, C, P, Hm(e));
  } catch {
    B = void 0;
  }
  if (!B)
    return Ct(e.skipped, e.generated ? m`shape ${a} with these settings` : m`shape ${a} (no shape generator in this host)`, c), [];
  rc(e, i, c, _.keys);
  for (const A of qm(a, i))
    Ct(e.simplified, `${a}: ${A}`, c);
  return B.version && (e.version = Math.max(e.version, B.version)), B.mesh ? (e.meshes++, e.coordinates += B.node.positions.length) : e.editable++, [ds(e, { ...B.node, name: c, color: w, ...x, transform: nc(d.centre, d.R, B.scale ?? [1, 1, 1], B.local) })];
}
function Xp(e, t, n = {}) {
  const s = n.limits ?? Cl, r = Pm(t, s), o = (r.name || e.replace(/^.*[\\/]/, "").replace(/\.(lyl|skf)$/i, "") || "Layerling").slice(0, 150), i = Jr(o), a = { project: r, limits: s, ...n.generated ? { generated: n.generated } : {}, fragment: i, skipped: /* @__PURE__ */ new Map(), simplified: /* @__PURE__ */ new Map(), coordinates: 0, editable: 0, meshes: 0, groups: 0, bundles: 0, version: 7, groupsOut: [], suppressed: [] };
  for (const x of r.roots) {
    const k = Go(a, x, Lm, !1);
    i.roots.push(...k), r.nodes.get(x).definition.hidden === !0 && a.suppressed.push(...k);
  }
  for (const x of a.groupsOut)
    for (const k of x.members)
      i.roots.includes(k) || i.roots.push(k);
  const c = a.groupsOut.filter((x) => x.members.length || a.groupsOut.some((k) => k.parent === x.id));
  (c.length || a.suppressed.length) && (a.version = Math.max(a.version, 50), i.assembly = { version: 1, ...c.length ? { groups: c.map((x) => ({ id: x.id, name: x.name, members: x.members, ...x.parent ? { parent: x.parent } : {} })) } : {}, ...a.suppressed.length ? { suppressed: [...a.suppressed] } : {} }), i.version = a.version, r.states > 1 && Ct(a.skipped, m("undo states"), "", r.states - 1), r.sketches && Ct(a.skipped, m("sketch records"), "", r.sketches), r.exactCad && Ct(a.skipped, m("exact B-rep records"), "", r.exactCad), r.attachments && Ct(a.skipped, m("attachments"), "", r.attachments), r.workplanes && Ct(a.skipped, m("offset workplanes"), "", r.workplanes);
  const d = r.editor ?? {};
  for (const x of ["tapeMeasurements", "savedViews", "cornerRulers", "notes"])
    Dl(d[x]) || Ct(a.skipped, m`editor state ${x}`, "");
  if (!i.roots.length)
    throw new Kt(m("The .lyl file holds no object CrispCAD can import."));
  const w = (x) => [...x].map(([k, E]) => ({ kind: k, count: E.count, names: E.names }));
  return { fragment: i, report: { project: o, formatVersion: r.formatVersion, ...r.createdWithVersion ? { createdWithVersion: r.createdWithVersion } : {}, bodies: i.roots.length, editable: a.editable, meshes: a.meshes, groups: a.groups, bundles: a.bundles, suppressed: a.suppressed.length, skipped: w(a.skipped), simplified: w(a.simplified) } };
}
function Hp(e) {
  const t = [m`Imported ${e.project} (layerling format ${e.formatVersion}): ${e.bodies} bodies; ${e.editable} editable shapes, ${e.meshes} meshes, ${e.groups} groups rebuilt from their parts, ${e.bundles} bundles as assembly groups.`];
  e.suppressed && t.push(m`${e.suppressed} hidden bodies imported suppressed.`);
  const n = (s) => `${s.kind} (${s.count})${s.names.length ? ": " + s.names.join(", ") : ""}`;
  return e.skipped.length && t.push(m("Not carried over:"), ...e.skipped.map((s) => "  " + n(s))), e.simplified.length && t.push(m("Carried over, but without:"), ...e.simplified.map((s) => "  " + n(s))), t.join(`
`);
}
const mi = "https://library.ldraw.org", pi = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" }, Tl = "Not affiliated with or endorsed by LDraw.org. LEGO® and Technic are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this project. LDraw™ is a trademark of the Estate of James Jessiman.", gi = "The LDraw files were combined and converted to a triangle mesh in millimetres (1 LDU = 0.4 mm, Z up) by CrispCAD; vertices were welded, T-junctions split and open loops capped so that each part is a closed solid where possible.", Zm = ["parts/s/", "parts/", "p/48/", "p/8/", "p/", "models/"], sc = (e) => {
  const t = Zm.findIndex((n) => e.startsWith(n));
  return t === 1 ? 0 : t === 0 ? 1 : t < 0 ? 9 : t;
}, Qm = (e) => Object.keys(pi).filter((t) => e?.includes(t)), $n = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
function oc(e) {
  const t = e.filter((i) => i.source === "library").sort((i, a) => sc(i.rel) - sc(a.rel) || i.rel.localeCompare(a.rel)).map((i) => ({
    rel: i.rel,
    title: $n(i.header.title),
    author: $n(i.header.author ?? "unknown"),
    editors: i.header.editors.map($n),
    license: $n(i.header.license ?? "see CAreadme.txt"),
    licenses: Qm(i.header.license),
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
function ep(e, { title: t, libraryDate: n = "" }) {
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
  return s.push(Tl, ""), s.join(`
`);
}
function $o(e, t, n = ", ") {
  let s = "";
  for (let r = 0; r < e.length; r++) {
    const o = e.length - r, i = ` and ${o} more`, a = (s ? s + n : "") + e[r];
    if (a.length + (o > 1 ? ` and ${o - 1} more`.length : 0) > t)
      return s ? s + i : e[0].slice(0, Math.max(0, t - i.length)) + i;
    s = a;
  }
  return s;
}
const tp = (e = /* @__PURE__ */ new Date()) => e.toISOString().slice(0, 10);
function np(e, t, n, s) {
  if (!e.library.length || e.unlicensed.length)
    return null;
  const r = e.library.find((C) => C.rel === t.rel) ?? e.library[0], o = n(r.rel);
  if (!o)
    return null;
  const i = new TextEncoder().encode(o), a = $n(t.title || r.title || r.rel).slice(0, 200) || r.rel, c = s.libraryDate ? `library update ${s.libraryDate}` : "LDraw.org Parts Library", d = e.licenses.includes("CC BY 2.0"), w = `"${a}" (${r.rel}) adapted from ${e.library.length} file${e.library.length === 1 ? "" : "s"} of the LDraw.org Parts Library (${mi}, ${c}). Licensed under CC BY 4.0 (${pi["CC BY 4.0"]})${d ? "; some files also under CC BY 2.0 (see CAreadme.txt)" : ""}. Authors: `, x = ". Files: ", k = `. ${Tl}`, E = 4e3 - w.length - x.length - k.length, h = $o(e.authors, Math.floor(E * 0.6)), _ = $o(e.library.map((C) => C.rel), E - h.length);
  return {
    id: `ldraw-${r.rel.replace(/\.dat$/i, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`.replace(/-+$/, "").slice(0, 96),
    version: $n(s.libraryDate ? `LDraw.org Parts Library ${s.libraryDate}` : "LDraw.org Parts Library").slice(0, 96),
    title: a,
    author: $o(e.authors, 1e3) || "unknown",
    sourceUrl: r.url,
    licence: {
      spdx: "CC-BY-4.0",
      scope: "asset",
      attribution: w + h + x + _ + k,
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
function rp(e) {
  const t = [...e.matchAll(/\bCC0\b(?:[ -]?1\.0)?|\bCC[ -]BY(?:[ -](?:NC|ND|SA))*[ -]\d\.\d\b/gi)].map((n) => n[0]);
  return t.length ? t : /^redistributable under ccal version 2\.0\b/i.test(e) ? ["CC BY 2.0"] : [e.replace(/\s*:\s*see \S+\s*$/i, "")];
}
const ic = (e) => Number(e.noDerivatives) * 4 + Number(e.nonCommercial) * 2 + Number(e.shareAlike);
function sp(e, t) {
  const n = e.header.license?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!n)
    return { kind: "none" };
  const s = n.length > 120 ? n.slice(0, 119) + "…" : n;
  if (/\bnot\s+redistributable\b|\ball rights reserved\b|\bno redistribution\b/i.test(n))
    throw new _t(m`${t}: its licence line says “${s}”, so it must not be passed on, and CrispCAD does not import it. Ask its author for another licence, or use another part.`);
  const r = rp(n), o = r.map(cd);
  if (e.source === "library" && /^(?!Unofficial_)/i.test(e.header.org ?? "Unofficial_") && o.every((c) => c && /^CC-BY-[24]\.0$/.test(c.id)) && o.some((c) => c.id === "CC-BY-4.0"))
    return { kind: "official" };
  const a = r.map((c, d) => ({ id: o[d] ? c : s, terms: o[d] })).sort((c, d) => (d.terms ? ic(d.terms) : 9) - (c.terms ? ic(c.terms) : 9))[0];
  return { kind: "stated", terms: ei(a.id, t, { nonCommercial: !0 }) };
}
function op(e, t) {
  const n = /* @__PURE__ */ new Map(), s = [];
  for (const { name: r, title: o, origin: i } of e) {
    const a = sp(i, o);
    n.set(r, a), a.kind === "stated" && a.terms.nonCommercial && s.push(`${o} (${a.terms.id})`);
  }
  if (s.length && !t.nonCommercial) {
    const r = [...new Set(s)];
    throw new Wo(r.length > 20 ? [...r.slice(0, 20), m`${r.length - 20} more`] : r, "import");
  }
  return n;
}
const ip = Object.freeze({ maxModelBytes: 16 * 1048576, maxFiles: 6e3, maxFileBytes: 8 * 1048576, maxTotalBytes: 128 * 1048576, maxTriangles: 15e5, maxParts: 3e3 }), Zp = Object.freeze({ maxModelBytes: 4 * 1048576, maxFiles: 2e3, maxFileBytes: 4 * 1048576, maxTotalBytes: 32 * 1048576, maxTriangles: 4e5, maxParts: 600 });
class ac extends _t {
  constructor(n, s) {
    const r = n.slice(0, 12).join(", ") + (n.length > 12 ? ", …" : "");
    super(s ? m`The LDraw library and the model do not have ${n.length} needed files: ${r}. Nothing was imported.` : m`The model needs LDraw library files (${r}), and no LDraw library is chosen. Nothing was imported.`);
    Fe(this, "missing");
    Fe(this, "hadLibrary");
    this.missing = n, this.hadLibrary = s, this.name = "LdrawMissingError";
  }
}
const cc = /* @__PURE__ */ new WeakMap();
async function ap(e) {
  if (!e)
    return /* @__PURE__ */ new Map();
  let t = cc.get(e);
  return t || cc.set(e, t = e.has("ldconfig.ldr") ? fd(await e.read("ldconfig.ldr")) : /* @__PURE__ */ new Map()), t;
}
const Tr = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/^[~_=|]+/, "").replace(/\s+/g, " ").trim(), ko = (e) => {
  const t = Math.round(e * 1e4) / 1e4;
  return t === 0 ? 0 : t;
};
function cp(e) {
  const t = e.trim().replace(/\.dat$/i, "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t))
    throw new _t(m`${e.slice(0, 80)} is not an LDraw part number (for example 3001 or 3062b).`);
  return `${t}.dat`;
}
async function Qp(e, t, n, s = 256) {
  const r = /^\s*0\s+FILE\s/m.test(t) ? jo(t) : null, o = new Set(r ? r.files.keys() : [An(e)]), i = [], a = /* @__PURE__ */ new Set(), c = Fr(t.split(/\r?\n/));
  for (; c.length; ) {
    const d = c.pop(), w = An(d);
    if (o.has(w) || a.has(w))
      continue;
    a.add(w);
    const x = await n(d);
    if (x === null)
      continue;
    if (i.length >= s)
      throw new _t(m`The model uses more than ${s} files beside it.`);
    const k = /^\s*0\s+FILE\s/m.test(x) ? jo(x) : null, E = k ? k.files.get(k.main) : x;
    if (i.push(`0 FILE ${w}
${E}
0 NOFILE`), c.push(...Fr(E.split(/\r?\n/))), k)
      for (const [h, _] of k.files)
        h !== k.main && !o.has(h) && !a.has(h) && (a.add(h), i.push(`0 FILE ${h}
${_}
0 NOFILE`), c.push(...Fr(_.split(/\r?\n/))));
  }
  return i.length ? [r ? t : `0 FILE ${An(e)}
${t}
0 NOFILE`, ...i].join(`
`) : t;
}
const lp = 5e-3, fr = "__root__";
async function e0(e, t, n = {}) {
  const s = n.limits ?? ip, r = new Map([...n.local ?? []].map(([K, ae]) => [An(K), ae])), o = n.colour ?? ("part" in t ? "71" : "16");
  if (!/^(?:\d{1,5}|0x2[0-9A-Fa-f]{6})$/.test(o))
    throw new _t(m`${o} is not an LDraw colour code.`);
  if (n.at && !n.at.every((K) => Number.isFinite(K) && Math.abs(K) <= 1e5))
    throw new _t(m("The position needs three numbers in millimetres."));
  let i, a;
  if ("part" in t) {
    if (a = cp(t.part), i = a.replace(/\.dat$/, ""), !e)
      throw new ac([a], !1);
    if (!e.has("parts/" + a))
      throw new _t(m`Part ${i} is not in the LDraw library (${e.label}).`);
  } else {
    if (new TextEncoder().encode(t.text).length > s.maxModelBytes)
      throw new _t(m`The LDraw model is larger than ${Math.floor(s.maxModelBytes / 1048576)} MiB.`);
    if (t.text.includes("\0") || !/^\s*[0-5]\s/m.test(t.text))
      throw new _t(m("This is not an LDraw file: no line starts with an LDraw line type (0 to 5)."));
    i = Tr(t.name.replace(/^.*[\\/]/, "").replace(/\.(ldr|mpd|dat)$/i, "")) || "LDraw", a = fr;
    const K = /^\s*0\s+FILE\s/m.test(t.text) ? jo(t.text) : null;
    if (K)
      for (const [ae, pe] of K.files)
        r.set(ae, pe);
    r.set(fr, K ? K.files.get(K.main) : t.text);
  }
  const c = [`1 ${o} 0 0 0 1 0 0 0 1 0 0 0 1 ${a}`], d = new ld(e, { local: r, ...n.loadLocal ? { loadLocal: n.loadLocal } : {}, limits: s });
  await d.prefetch(c);
  const w = { uncertified: 0, missing: /* @__PURE__ */ new Set(), names: /* @__PURE__ */ new Map([[0, i]]), instances: 0, placements: /* @__PURE__ */ new Map(), containers: /* @__PURE__ */ new Map(), steps: /* @__PURE__ */ new Map() }, x = ud(d, c, w, s);
  if (w.missing.size)
    throw new ac([...w.missing], !!e);
  const k = (K) => {
    const ae = d.origin.get(K)?.header, pe = Tr(ae?.title ?? ""), ve = K === fr ? i : K;
    return pe && pe !== ve ? `${pe} (${ve})` : ve;
  }, E = op([...d.origin].map(([K, ae]) => ({ name: K, title: k(K), origin: ae })), { nonCommercial: n.nonCommercial });
  if (!x.length)
    throw new _t(m("The LDraw model has no surfaces."));
  const h = gd(x), _ = Do(h), N = n.at ?? [0, 0, 0], C = [N[0] - (_.min[0] + _.max[0]) / 2, N[1] - (_.min[1] + _.max[1]) / 2, N[2] - _.min[2]];
  for (const { v: K } of h)
    for (let ae = 0; ae < 9; ae++)
      K[ae] += C[ae % 3];
  const P = bd(h, { names: w.names, base: i, placements: w.placements, shift: C }).filter((K) => K.mesh.faces.length), B = await ap(e);
  if (!P.length)
    throw new _t(m("The LDraw model has no surfaces."));
  const A = (K) => [...K].filter((ae) => ae !== fr).flatMap((ae) => {
    const pe = d.origin.get(ae);
    return pe ? [{ name: ae, ...pe }] : [];
  }), D = n.date ?? tp(), Z = e?.date, ee = new Map([...d.origin.values()].filter((K) => K.source === "library").map((K) => [K.rel, K.text])), H = /* @__PURE__ */ new Map(), W = Jr(i), X = { version: 1, records: [] }, te = (K) => Tr(d.origin.get(An(K.instance ? K.name : a))?.header.title ?? ""), ie = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Map();
  for (const [K, ae] of w.names)
    K && ie.add(An(ae));
  const ce = (K, ae) => {
    let pe = H.get(K);
    if (pe)
      return pe;
    const ve = ae();
    return ve ? (pe = ke(), H.set(K, pe), X.records.push({ ...ve, id: pe }), pe) : null;
  }, ue = (K) => {
    const ae = K.instance ? An(K.name) : a, pe = K.instance ? w.containers.get(K.instance) ?? [] : [], ve = [K.instance ? ae : "", ...pe].join(`
`), Ie = le.get(ve);
    if (Ie)
      return Ie;
    const L = [.../* @__PURE__ */ new Set([...d.closure(ae, K.instance ? void 0 : ie), ...pe])], R = (be) => E.get(be), z = [], de = oc(A(L.filter((be) => R(be)?.kind === "official"))), U = d.origin.get(ae);
    if (de.library.length) {
      const be = R(ae)?.kind === "official", ge = ce(`official
${be ? ae : ""}
${de.library.map((xe) => xe.rel).join(`
`)}`, () => {
        const xe = np(de, { title: be ? te(K) || i : "", ...be ? { rel: U.rel } : {} }, (De) => ee.get(De), { date: D, ...Z ? { libraryDate: Z } : {} });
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
        const xe = d.origin.get(ge[0]), De = [...new Set(ge.map((_e) => Tr(d.origin.get(_e).header.author ?? "")).filter(Boolean))], Ae = E.get(ge[0]);
        return Ic({ title: ge.length > 1 ? `${k(ge[0])} and ${ge.length - 1} more files` : k(ge[0]), author: De.join("; "), licence: Ae.terms }, { bytes: new TextEncoder().encode(xe.text), format: "ldraw" }, `${gi} Files: ${ge.map((_e) => _e === fr ? i : _e).join(", ")}`, /* @__PURE__ */ new Date(`${D}T00:00:00Z`));
      }));
    return le.set(ve, z), z;
  }, l = /* @__PURE__ */ new Set(), g = [], f = /* @__PURE__ */ new Map(), u = {}, y = [], M = (K, ae, pe, ve) => {
    let Ie = ae.slice(0, 150) || i;
    for (let ge = 2; l.has(Ie); ge++)
      Ie = `${ae.slice(0, 140)} ${ge}`;
    l.add(Ie);
    const L = [], R = [];
    for (const { mesh: ge } of K) {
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
    const U = z.map((ge, xe) => ko((ge + de[xe]) / 2)), fe = ke(), be = [...new Set(K.flatMap(ue))];
    if (W.nodes[fe] = {
      id: fe,
      kind: "mesh",
      name: Ie,
      color: `#${Ys(B, pe).hex.toLowerCase()}`,
      transform: { ...ct(), position: U },
      positions: L.flatMap((ge) => ge.map((xe, De) => ko(xe - U[De]))),
      indices: R,
      ...ve ? { surface: !0 } : {},
      ...ve || n.reference ? { reference: !0 } : {},
      ...be.length ? { provenance: be } : {}
    }, W.roots.push(fe), K.length === 1 && n.split !== "colour") {
      const ge = K[0];
      f.set(ge.instance, fe);
      const xe = ge.instance ? An(ge.name).replace(/\.dat$/, "") : "", De = Ys(B, pe), Ae = te(ge);
      xe && dd.test(xe) && hd.test(pe) && (u[fe] = { part: xe, colour: pe, colourName: De.name.slice(0, 64), ...Ae ? { title: Ae.slice(0, 160) } : {} });
    }
    if (!ve) {
      const ge = (_e) => +K.reduce((Ve, qe) => Ve + _e(qe), 0).toFixed(2), xe = K.reduce((_e, Ve) => _e + Ve.report.volume, 0), De = K.reduce((_e, Ve) => _e + Ve.doubled * Ve.report.volume, 0) / xe, Ae = { name: Ie, closedSide: K.some((_e) => _e.visible.count > 0 || (_e.repair?.look.unfinished ?? 0) > yd), closedMm2: ge((_e) => _e.visible.areaMm2), hiddenMm2: ge((_e) => _e.repair?.unseenMm2 ?? 0), sheetsMm2: ge((_e) => _e.repair?.sheets.areaMm2 ?? 0), countedTwice: De >= lp ? +(De * 100).toFixed(1) : 0 };
      (Ae.closedSide || Ae.hiddenMm2 >= 1 || Ae.sheetsMm2 || Ae.countedTwice) && y.push(Ae);
    }
    ve && (g.push({ name: Ie, openEdges: K.reduce((ge, xe) => ge + xe.report.boundaryEdges + xe.report.nonManifoldEdges, 0), reason: K[0].reason ?? "unclosed" }), W.version = 30);
  }, T = (K) => K.report.watertight && Vc({ ...K.mesh, verts: K.mesh.verts.map((ae) => ae.map(ko)) }).watertight, q = (K) => {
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
      M(pe, `${i} ${Ys(B, ae).name.replace(/_/g, " ")}`, ae, !1);
    for (const ae of P)
      T(ae) || M([ae], q(ae), ae.colour, !0);
  } else
    for (const K of P)
      M([K], q(K), K.colour, !T(K));
  const F = n.split === "colour" ? null : fp(w.steps, f, W.roots, (K) => d.get(K) ?? [], d, (K) => Tr(d.origin.get(K)?.header.title ?? "") || K.replace(/\.(ldr|dat|mpd)$/i, ""), a);
  if (F && (!("part" in t) && F.steps.length || Object.keys(u).length)) {
    const K = "part" in t ? [] : F.steps, ae = K.some((pe) => pe.view !== void 0);
    W.instructions = { version: 1, steps: K, ...F.subassemblies.length && !("part" in t) ? { subassemblies: F.subassemblies } : {}, ...Object.keys(u).length ? { parts: u } : {} }, W.version = Math.max(W.version, ae ? xc : Mc);
  }
  if (X.records.length) {
    W.provenance = X;
    const K = X.records.some((ae) => ae.asset.licence.review === "declared");
    W.version = Math.max(W.version, K ? Kr : 5);
  }
  const G = d.origin.get(fr), V = oc([...A(d.origin.keys()), ...G?.header.license ? [{ name: i, ...G }] : []]), re = {
    title: i,
    bodies: W.roots.length,
    parts: w.instances,
    triangles: P.reduce((K, ae) => K + ae.mesh.faces.length, 0),
    sizeMm: _.size.map((K) => +K.toFixed(2)),
    holesCapped: P.reduce((K, ae) => K + ae.holes.capped, 0),
    surfaces: g,
    approximate: y,
    multicoloured: P.filter((K) => new Set(K.mesh.faces.map((ae) => ae[3])).size > 1).length,
    uncertifiedFaces: w.uncertified,
    ...e ? { library: e.label } : {},
    filesRead: d.fetched,
    credits: {
      files: V.library.length,
      authors: V.authors,
      licences: V.licenses,
      unlicensed: [...E].filter(([K, ae]) => ae.kind === "none" && d.origin.get(K).source === "library").map(([K]) => d.origin.get(K).rel),
      own: V.local.filter((K) => E.get(K.name)?.kind === "none").map((K) => K.name),
      stated: [...E].flatMap(([K, ae]) => ae.kind === "stated" ? [{ name: k(K), licence: ae.terms.id }] : [])
    },
    steps: F && !("part" in t) ? F.fileSteps : 0,
    subassemblies: F && !("part" in t) ? F.subassemblies.length : 0
  };
  return { fragment: W, report: re, creditsText: ep(V, { title: i, ...Z ? { libraryDate: Z } : {} }) };
}
function up(e) {
  let t = 0, n = !1;
  for (const s of e)
    pd(s) ? (n && t++, n = !1) : /^\s*1\s/.test(s) && (n = !0);
  return t + (n ? 1 : 0);
}
function fp(e, t, n, s, r, o, i) {
  const a = /* @__PURE__ */ new Map(), c = (B, A = 0) => {
    const D = a.get(B);
    if (D !== void 0)
      return D;
    if (A > 64)
      return 0;
    let Z = 0;
    for (const ee of Fr(s(B)))
      Z += r.isPart(ee) ? 1 : c(An(ee), A + 1);
    return a.set(B, Z), Z;
  }, d = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), x = (B, A, D) => {
    let Z = w.get(B);
    Z || w.set(B, Z = /* @__PURE__ */ new Map());
    const ee = Z.get(A);
    ee ? ee.push(D) : Z.set(A, [D]);
  }, k = /* @__PURE__ */ new Set();
  for (const [B, A] of [...t].sort((D, Z) => D[0] - Z[0])) {
    const D = (e.get(B) ?? []).filter((W) => W.file !== "");
    if (!D.length) {
      x("", 0, A), k.add(A);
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
      if (ie || d.set(te, ie = { key: te, file: X, parent: Z, step: ee, uses: [], copies: [], id: ke() }), ie.uses.includes(D[W].use) || ie.uses.push(D[W].use), D[W].use !== ie.uses[0]) {
        H = ie;
        break;
      }
      Z = te, ee = D[W].step;
    }
    H ? H.copies.push(A) : x(Z, ee, A), k.add(A);
  }
  for (const B of n)
    k.has(B) || x("", 0, B);
  const E = /* @__PURE__ */ new Map(), h = (B, A) => {
    let D = E.get(B);
    return D || E.set(B, D = md(s(B))), D.get(A);
  }, _ = [], N = [], C = (B, A, D = 0) => {
    if (D > 64)
      return;
    const Z = w.get(B) ?? /* @__PURE__ */ new Map(), ee = [...d.values()].filter((X) => X.parent === B), H = [.../* @__PURE__ */ new Set([...Z.keys(), ...ee.map((X) => X.step)])].sort((X, te) => X - te), W = A ? A.file : i;
    for (const X of H) {
      const te = ee.filter((ce) => ce.step === X);
      for (const ce of te)
        N.push({ id: ce.id, name: o(ce.file).slice(0, 160), ...ce.uses.length > 1 ? { count: Math.min(ce.uses.length, 999) } : {}, ...ce.copies.length ? { copies: ce.copies } : {} }), C(ce.key, ce, D + 1);
      const ie = Z.get(X) ?? [], le = h(W, X);
      (ie.length || te.length) && _.push({ id: ke(), bodies: ie, ...A ? { sub: A.id } : {}, ...te.length ? { add: te.map((ce) => ce.id) } : {}, ...le ? { view: le } : {} });
    }
  };
  C("");
  const P = [...r.origin].some(([B, A]) => A.source === "local" && up(s(B)) > 1);
  return { steps: _, subassemblies: N, fileSteps: P ? _.length : 0 };
}
function t0(e) {
  const t = (s, r = 8) => s.slice(0, r).join(", ") + (s.length > r ? ", …" : ""), n = (s, r) => s.length ? [r(t(s))] : [];
  return [
    m`Imported ${e.title} (LDraw): ${e.bodies} bodies from ${e.parts} parts, ${e.triangles} triangles, ${e.sizeMm.join(" × ")} mm.`,
    ...e.surfaces.length ? [m`${e.surfaces.length} parts came in as reference surfaces (shown, not printed or exported).`] : [],
    ...n(e.surfaces.filter((s) => s.reason === "opening").map((s) => s.name), (s) => m`Open, because closing them would cover something one can see: ${s}.`),
    ...n(e.surfaces.filter((s) => s.reason === "unclosed").map((s) => s.name), (s) => m`Open, because their gaps do not bound a surface: ${s}.`),
    ...n(e.approximate.filter((s) => s.closedSide).map((s) => s.closedMm2 ? `${s.name} (${s.closedMm2} mm²)` : s.name), (s) => m`Closed where the file leaves a side open, so the volume is approximate: ${s}.`),
    ...n(e.approximate.filter((s) => s.hiddenMm2 >= 1).map((s) => `${s.name} (${s.hiddenMm2} mm²)`), (s) => m`Closed inside, where nobody sees it, so the volume is approximate: ${s}.`),
    ...n(e.approximate.filter((s) => s.sheetsMm2).map((s) => `${s.name} (${s.sheetsMm2} mm²)`), (s) => m`Sheets without thickness made ${wd} mm thick: ${s}.`),
    ...n(e.approximate.filter((s) => s.countedTwice).map((s) => `${s.name} (${s.countedTwice} %)`), (s) => m`Volume too large by what overlapping shapes count twice: ${s}.`),
    ...e.multicoloured ? [m`${e.multicoloured} parts have several colours; each body has the one with the largest area.`] : [],
    ...e.steps ? [m`Building steps: ${e.steps} in the file${e.subassemblies ? m`, ${e.subassemblies} sub-assemblies` : ""}; steps lists them, the instructions panel makes a booklet.`] : e.subassemblies ? [m`No building steps in the file; ${e.subassemblies} sub-models became sub-assemblies. Order the steps by hand (steps).`] : [],
    ...e.uncertifiedFaces ? [m`${e.uncertifiedFaces} faces came from files without BFC certification (winding as authored).`] : [],
    ...e.library && e.filesRead ? [m`Library: ${e.library}, ${e.filesRead} files read.`] : [],
    ...e.credits.files ? [m`Credits: ${e.credits.files} files of the LDraw.org Parts Library (${e.credits.licences.join(", ")}) by ${t(e.credits.authors, 12)}. Keep the credits with the mesh when you share it; they are saved with the bodies.`] : [],
    ...e.credits.unlicensed.length ? [m`Library files without a licence line, so without recorded credits: ${t(e.credits.unlicensed)}. Check their licence before sharing.`] : [],
    ...e.credits.stated.length ? [m`Licences the files state, recorded with the bodies and not verified: ${t(e.credits.stated.map((s) => `${s.name}: ${s.licence}`))}.`] : []
  ].join(`
`);
}
const lc = 5e5, dr = (e, t = 240) => e.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
function dp(e) {
  const t = (Math.round(e * 1e4) / 1e4).toFixed(4).replace(/\.?0+$/, "");
  return t === "-0" ? "0" : t;
}
function hp(e) {
  return `${e.replace(/\.dat$/i, "").normalize("NFKD").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).toLowerCase() || "part"}.dat`;
}
function mp(e, t = {}) {
  const n = e.filter((h) => h.indices.length);
  if (!n.length)
    throw new _t(m("There is no solid body to export as an LDraw part."));
  if (n.reduce((h, _) => h + _.indices.length / 3, 0) > lc)
    throw new _t(m`The bodies have more than ${lc} triangles, the limit for an LDraw part.`);
  const s = t.edgeAngle ?? 30;
  if (!Number.isFinite(s) || s < 0 || s > 180)
    throw new _t(m("The edge angle must be between 0 and 180 degrees."));
  const r = new Set(n.map((h) => h.color.toLowerCase())).size > 1, o = 1 / wa, i = n.map((h) => {
    const _ = r && /^#[0-9a-f]{6}$/i.test(h.color) ? `0x2${h.color.slice(1).toUpperCase()}` : "16", N = h.positions, C = [];
    for (let P = 0; P < h.indices.length; P += 3) {
      const B = [];
      for (let A = 0; A < 3; A++) {
        const D = h.indices[P + A] * 3;
        B.push(N[D] * o, -N[D + 2] * o, N[D + 1] * o);
      }
      C.push({ c: _, v: B });
    }
    return C;
  }), a = i.flat();
  if ((t.origin ?? "bottom-center") === "bottom-center") {
    const { min: h, max: _ } = Do(a), N = [-(h[0] + _[0]) / 2, -_[1], -(h[2] + _[2]) / 2];
    for (const { v: C } of a)
      for (let P = 0; P < 9; P++)
        C[P] += N[P % 3];
  }
  const { size: c } = Do(a), d = hp(t.name ?? t.title ?? n[0].name), w = [`0 ${dr(t.title ?? n[0].name) || "Part"}`, `0 Name: ${d}`, `0 Author: ${dr(t.author ?? "") || "CrispCAD user"}`, "0 !LDRAW_ORG Unofficial_Part"];
  t.license && dr(t.license) && w.push(`0 !LICENSE ${dr(t.license)}`), w.push("", "0 BFC CERTIFY CCW", "", "0 // Exported by CrispCAD");
  for (const h of t.credits ?? [])
    for (const _ of h.split(/\r?\n/))
      dr(_, 4100) && w.push(`0 // ${dr(_, 4100)}`);
  const x = { triangles: 0, edgeLines: 0, conditionalLines: 0, sizeLdu: c.map((h) => +h.toFixed(2)), sizeMm: [c[0], c[2], c[1]].map((h) => +(h * wa).toFixed(2)), watertight: !0, boundaryEdges: 0, nonManifoldEdges: 0, inconsistentlyOrientedEdges: 0 }, k = [], E = Math.cos(s * Math.PI / 180);
  for (const h of i) {
    const _ = xd(h, 1e-3), { verts: N, faces: C } = _, P = (Z) => N[Z].map(dp).join(" "), B = Vc(_);
    x.triangles += C.length, x.boundaryEdges += B.boundaryEdges, x.nonManifoldEdges += B.nonManifoldEdges, x.inconsistentlyOrientedEdges += B.inconsistentlyOrientedEdges, B.watertight || (x.watertight = !1);
    for (const [Z, ee, H, W] of C)
      w.push(`3 ${W} ${P(Z)} ${P(ee)} ${P(H)}`);
    const A = C.map(([Z, ee, H]) => Md([...N[Z], ...N[ee], ...N[H]])), D = /* @__PURE__ */ new Map();
    C.forEach(([Z, ee, H], W) => {
      for (const [X, te, ie] of [[Z, ee, H], [ee, H, Z], [H, Z, ee]]) {
        const le = X < te ? `${X},${te}` : `${te},${X}`;
        let ce = D.get(le);
        ce || D.set(le, ce = { p: X, q: te, faces: [] }), ce.faces.push({ f: W, opposite: ie });
      }
    });
    for (const Z of D.values()) {
      const ee = A[Z.faces[0].f], H = Z.faces[1] && A[Z.faces[1].f], W = ee && H ? ee[0] * H[0] + ee[1] * H[1] + ee[2] * H[2] : 1;
      Z.faces.length !== 2 || W < E ? (k.push(`2 24 ${P(Z.p)} ${P(Z.q)}`), x.edgeLines++) : t.conditionalLines && W < 0.99999 && (k.push(`5 24 ${P(Z.p)} ${P(Z.q)} ${P(Z.faces[0].opposite)} ${P(Z.faces[1].opposite)}`), x.conditionalLines++);
    }
  }
  return k.length && w.push(""), { name: d, mime: "application/x-ldraw", text: [...w, ...k].join(`\r
`) + `\r
`, report: x };
}
function n0(e) {
  const t = e.report;
  return [
    m`${e.name}: ${t.triangles} triangles, ${t.edgeLines} edge lines, ${t.conditionalLines} conditional lines, ${t.sizeMm.join(" × ")} mm (${t.sizeLdu.join(" × ")} LDU).`,
    ...t.watertight ? [] : [m`Not a closed solid: ${t.boundaryEdges} open, ${t.nonManifoldEdges} non-manifold edges.`]
  ].join(`
`);
}
function r0(e, t, n, s = {}) {
  const r = n.length ? t.filter((x) => n.includes(x.id)) : t.filter((x) => !x.reference && !x.hole), o = r.find((x) => x.reference || x.hole);
  if (o)
    throw new _t(m`${o.name} is a reference body or a hole and cannot be exported as an LDraw part.`);
  const i = Bd(e, "ldraw", { rootIds: r.map((x) => x.id), nonCommercial: s.nonCommercial }).records.flatMap(({ asset: x, modificationNotes: k }) => [
    `Contains "${x.title}" by ${x.author} (${x.sourceUrl}), licence ${x.licence.spdx}.`,
    `Attribution: ${x.licence.attribution}`,
    `Changes: ${k} Exported from a CrispCAD model, possibly edited further.`
  ]), a = s.title ?? (r.length === 1 ? r[0].name : e.title), { keepOrigin: c, nonCommercial: d, ...w } = s;
  return mp(r, { ...w, title: a, ...c ? { origin: "keep" } : {}, credits: i });
}
class Sn extends Error {
  constructor(t) {
    super(t), this.name = "KicadError";
  }
}
function pp(e, t = 64) {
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
        throw new Sn(m("The KiCad PCB file is nested too deeply."));
      const c = [];
      if (n.length)
        n[n.length - 1].push(c);
      else {
        if (s !== void 0)
          throw new Sn(m("The KiCad PCB file has unexpected trailing data."));
        s = c;
      }
      n.push(c), r++;
      continue;
    }
    if (i === ")") {
      if (!n.length)
        throw new Sn(m("The KiCad PCB file has an unmatched closing parenthesis."));
      n.pop(), r++;
      continue;
    }
    if (!n.length)
      throw new Sn(m("The KiCad PCB file must start with (kicad_pcb ...)."));
    if (i === '"') {
      r++;
      let c = "", d = !1;
      for (; r < o; ) {
        const w = e[r++];
        if (w === "\\" && r < o) {
          const x = e[r++];
          c += x === "n" ? `
` : x === "r" ? "\r" : x === "t" ? "	" : x;
        } else if (w === '"') {
          d = !0;
          break;
        } else
          c += w;
      }
      if (!d)
        throw new Sn(m("The KiCad PCB file has an unterminated string."));
      n[n.length - 1].push(c);
      continue;
    }
    const a = r;
    for (; r < o && e[r] > " " && e[r] !== "(" && e[r] !== ")" && e[r] !== '"'; )
      r++;
    n[n.length - 1].push(e.slice(a, r));
  }
  if (n.length || !Array.isArray(s) || s[0] !== "kicad_pcb")
    throw new Sn(m("The file is not a valid KiCad PCB (.kicad_pcb)."));
  return s;
}
const _l = (e) => Array.isArray(e), ut = (e, t) => e.find((n) => Array.isArray(n) && n[0] === t), En = (e, t) => e.filter((n) => Array.isArray(n) && n[0] === t), mn = (e, t) => {
  if (!e || typeof e[t] != "string")
    return;
  const n = Number(e[t]);
  return Number.isFinite(n) ? n : void 0;
}, Xt = (e, t) => e && typeof e[t] == "string" ? e[t] : void 0, St = (e) => {
  const t = mn(e, 1), n = mn(e, 2);
  return t !== void 0 && n !== void 0 ? [t, -n] : void 0;
}, pn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function _r(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const s = e[n], r = e[(n + 1) % e.length];
    t += s[0] * r[1] - r[0] * s[1];
  }
  return t / 2;
}
function gp(e, t, n, s = 16) {
  const r = e[0], o = e[1], i = t[0], a = t[1], c = n[0], d = n[1], w = 2 * (r * (a - d) + i * (d - o) + c * (o - a));
  if (Math.abs(w) < 1e-9)
    return [e, t, n];
  const x = r * r + o * o, k = i * i + a * a, E = c * c + d * d, h = (x * (a - d) + k * (d - o) + E * (o - a)) / w, _ = (x * (c - i) + k * (r - c) + E * (i - r)) / w, N = Math.hypot(r - h, o - _), C = Math.atan2(o - _, r - h), P = Math.atan2(a - _, i - h), B = Math.atan2(d - _, c - h), A = (X) => (X % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), D = A(P - C), Z = A(B - C), ee = D <= Z ? Z : Z - 2 * Math.PI, H = Math.max(4, Math.min(48, Math.ceil(Math.abs(ee) / (2 * Math.PI) * s * 4))), W = [];
  for (let X = 0; X <= H; X++) {
    const te = C + ee * X / H;
    W.push([h + N * Math.cos(te), _ + N * Math.sin(te)]);
  }
  return W[0] = e, W[W.length - 1] = n, W;
}
function bp(e, t = 0.08) {
  const n = e.map((r) => [...r]), s = [];
  for (; n.length; ) {
    const r = n.shift();
    let o = !0;
    for (; o; ) {
      o = !1;
      const i = r[r.length - 1], a = r[0];
      if (r.length >= 3 && pn(a, i) <= t)
        break;
      let c = -1, d = t, w = !1;
      for (let x = 0; x < n.length; x++) {
        const k = n[x], E = pn(i, k[0]), h = pn(i, k[k.length - 1]);
        E <= d && (d = E, c = x, w = !1), h <= d && (d = h, c = x, w = !0);
      }
      if (c >= 0) {
        const x = n.splice(c, 1)[0];
        w && x.reverse(), r.push(...x.slice(1)), o = !0;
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
function yp(e, t, n = 48) {
  const s = [];
  for (let r = 0; r < n; r++) {
    const o = 2 * Math.PI * r / n;
    s.push([e[0] + t * Math.cos(o), e[1] + t * Math.sin(o)]);
  }
  return s;
}
function wp(e, t, n = 24) {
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
function xp(e) {
  for (const t of En(e, "property")) {
    const n = (Xt(t, 1) ?? "").trim().toLowerCase();
    if (n === "height" || n === "height_mm" || n === "3d_height" || n === "z_height") {
      const s = (Xt(t, 2) ?? "").trim().replace(/\s*mm$/i, ""), r = Number(s);
      if (Number.isFinite(r) && r > 0 && r <= 500)
        return r;
    }
  }
}
function Mp(e, t, n, s) {
  const r = t.toLowerCase(), o = e.toUpperCase();
  return /mountinghole|fiducial|testpoint|logo|silkscreen/.test(r) || /^(H|MH|TP|FID)\d/.test(o) ? 0 : /usb|hdmi|rj45|ethernet|jack|barrel|dc_jack|jst|molex|pinheader|pinsocket|terminalblock|din|sma|bnc/.test(r) || /^(J|CN|CON|P)\d/.test(o) ? /usb_c|usb-c/.test(r) ? 3.5 : 8.5 : /sw_|switch|button|tact|push|slide/.test(r) || /^(SW|BTN|S)\d/.test(o) ? 5 : /relay|transformer|buzzer|speaker|battery|holder/.test(r) ? 10 : /cp_radial|electrolytic|to-220|to-92|dip|sip/.test(r) ? 8 : /qfn|qfp|soic|tssop|ssop|bga|sot|ic|esp32|stm32|atmega|mcu/.test(r) || /^(U|IC)\d/.test(o) ? Math.min(4, Math.max(1.2, Math.min(n, s) * 0.25)) : /led|diode|0402|0603|0805|1206/.test(r) || /^(R|C|L|D|LED|FB|Q)\d/.test(o) ? 1.5 : 2.5;
}
function uc(e, t) {
  const n = t * Math.PI / 180, s = Math.cos(n), r = Math.sin(n);
  return [e[0] * s - e[1] * r, e[0] * r + e[1] * s];
}
function $p(e, t) {
  const n = t === "bottom" ? [["B.CrtYd"], ["B.Fab"], ["B.SilkS", "B.Silkscreen"]] : [["F.CrtYd"], ["F.Fab"], ["F.SilkS", "F.Silkscreen"]];
  for (const a of n) {
    let c = 1 / 0, d = -1 / 0, w = 1 / 0, x = -1 / 0;
    const k = (h, _) => {
      h < c && (c = h), h > d && (d = h), _ < w && (w = _), _ > x && (x = _);
    }, E = (h) => {
      const _ = Xt(ut(h, "layer"), 1);
      return _ !== void 0 && a.includes(_);
    };
    for (const h of e) {
      if (!_l(h))
        continue;
      const _ = h[0];
      if ((_ === "fp_line" || _ === "fp_rect") && E(h)) {
        const N = St(ut(h, "start")), C = St(ut(h, "end"));
        N && k(N[0], N[1]), C && k(C[0], C[1]);
      } else if (_ === "fp_circle" && E(h)) {
        const N = St(ut(h, "center")), C = St(ut(h, "end"));
        if (N && C) {
          const P = pn(N, C);
          k(N[0] - P, N[1] - P), k(N[0] + P, N[1] + P);
        }
      } else if (_ === "fp_poly" && E(h)) {
        const N = ut(h, "pts");
        if (N)
          for (const C of En(N, "xy")) {
            const P = St(C);
            P && k(P[0], P[1]);
          }
      }
    }
    if (Number.isFinite(c) && d - c > 0.1 && x - w > 0.1)
      return { minX: c, maxX: d, minY: w, maxY: x };
  }
  let s = 1 / 0, r = -1 / 0, o = 1 / 0, i = -1 / 0;
  for (const a of En(e, "pad")) {
    const c = St(ut(a, "at")), d = ut(a, "size"), w = (mn(d, 1) ?? 0) / 2, x = (mn(d, 2) ?? w * 2) / 2;
    c && (s = Math.min(s, c[0] - w), r = Math.max(r, c[0] + w), o = Math.min(o, c[1] - x), i = Math.max(i, c[1] + x));
  }
  return Number.isFinite(s) && r - s > 0.1 && i - o > 0.1 ? { minX: s, maxX: r, minY: o, maxY: i } : null;
}
function s0(e, t, n = {}) {
  const s = n.maxBytes ?? 16777216, r = typeof t == "string" ? t : new TextDecoder().decode(t);
  if (r.length > s)
    throw new Sn(m`The KiCad PCB file exceeds the ${(s / (1024 * 1024)).toFixed(0)} MiB limit.`);
  const o = pp(r), i = n.minHoleMm ?? 1.2, a = ut(o, "general"), c = n.thicknessMm ?? mn(ut(a ?? [], "thickness"), 1) ?? 1.6;
  if (!(c >= 0.1 && c <= 50))
    throw new Sn(m("The KiCad board thickness must lie between 0.1 and 50 mm."));
  const d = [], w = [];
  for (const V of o) {
    if (!_l(V))
      continue;
    const re = V[0];
    if (Xt(ut(V, "layer"), 1) === "Edge.Cuts") {
      if (re === "gr_rect") {
        const ae = St(ut(V, "start")), pe = St(ut(V, "end"));
        if (ae && pe) {
          const ve = Math.min(ae[0], pe[0]), Ie = Math.max(ae[0], pe[0]), L = Math.min(ae[1], pe[1]), R = Math.max(ae[1], pe[1]);
          Ie - ve > 1e-4 && R - L > 1e-4 && d.push([[ve, L], [Ie, L], [Ie, R], [ve, R]]);
        }
      } else if (re === "gr_circle") {
        const ae = St(ut(V, "center")), pe = St(ut(V, "end"));
        if (ae && pe) {
          const ve = pn(ae, pe);
          ve > 1e-4 && d.push(yp(ae, ve));
        }
      } else if (re === "gr_poly") {
        const ae = ut(V, "pts");
        if (ae) {
          const pe = En(ae, "xy").map(St).filter((ve) => !!ve);
          pe.length >= 3 && d.push(pe);
        }
      } else if (re === "gr_line") {
        const ae = St(ut(V, "start")), pe = St(ut(V, "end"));
        ae && pe && pn(ae, pe) > 1e-5 && w.push([ae, pe]);
      } else if (re === "gr_arc") {
        const ae = St(ut(V, "start")), pe = St(ut(V, "mid")), ve = St(ut(V, "end"));
        if (ae && pe && ve)
          w.push(gp(ae, pe, ve));
        else if (ae && ve) {
          const Ie = mn(ut(V, "angle"), 1);
          if (Ie !== void 0) {
            const L = pn(ae, ve), R = Math.atan2(ve[1] - ae[1], ve[0] - ae[0]), z = -Ie * Math.PI / 180, de = Math.max(4, Math.min(48, Math.ceil(Math.abs(z) / (2 * Math.PI) * 64))), U = [];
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
  if (d.push(...bp(w)), !d.length)
    throw new Sn(m("The KiCad PCB has no closed board outline on Edge.Cuts."));
  d.sort((V, re) => Math.abs(_r(re)) - Math.abs(_r(V)));
  const x = d[0], k = d.slice(1), E = x.map((V) => V[0]), h = x.map((V) => V[1]), _ = Math.min(...E), N = Math.max(...E), C = Math.min(...h), P = Math.max(...h), B = (_ + N) / 2, A = (C + P) / 2, D = N - _, Z = P - C, ee = (V) => [Number((V[0] - B).toFixed(4)), Number((V[1] - A).toFixed(4))], H = x.map(ee);
  _r(H) < 0 && H.reverse();
  const W = k.map((V) => {
    const re = V.map(ee);
    return _r(re) > 0 && re.reverse(), re;
  }), X = [...En(o, "footprint"), ...En(o, "module")], te = [], ie = [];
  let le = 0, ce = 0, ue = 0;
  for (const V of X) {
    const re = Xt(V, 1) ?? "", K = ut(V, "at"), ae = St(K) ?? [0, 0], pe = mn(K, 3) ?? 0, Ie = (Xt(ut(V, "layer"), 1) ?? "F.Cu") === "B.Cu" ? "bottom" : "top";
    let L = "", R = "";
    for (const De of En(V, "property")) {
      const Ae = Xt(De, 1), _e = Xt(De, 2) ?? "";
      Ae === "Reference" ? L = _e : Ae === "Value" && (R = _e);
    }
    if (!L || !R)
      for (const De of En(V, "fp_text")) {
        const Ae = Xt(De, 1), _e = Xt(De, 2) ?? "";
        Ae === "reference" && !L ? L = _e : Ae === "value" && !R && (R = _e);
      }
    for (const De of En(V, "pad")) {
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
      const We = ut(De, "at"), $t = St(We) ?? [0, 0], Mt = mn(We, 3) ?? 0, st = uc($t, pe), en = ae[0] + st[0] - B, tn = ae[1] + st[1] - A;
      if (Ve && Qe !== void 0 && Math.abs(qe - Qe) > 0.05) {
        const In = Math.max(qe, Qe), qr = Math.min(qe, Qe), On = Mt + (Qe > qe ? 90 : 0);
        te.push({
          xMm: Number(en.toFixed(4)),
          yMm: Number(tn.toFixed(4)),
          diameterMm: qr,
          slotLengthMm: In,
          angleDeg: Number(On.toFixed(3)),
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
    const z = $p(V, Ie);
    if (!z)
      continue;
    const de = z.maxX - z.minX, U = z.maxY - z.minY, fe = xp(V), be = fe ?? Mp(L, re, de, U);
    if (!(be > 0))
      continue;
    fe !== void 0 ? ce++ : ue++;
    const ge = [(z.minX + z.maxX) / 2, (z.minY + z.maxY) / 2], xe = uc(ge, pe);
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
  const l = e.replace(/\.kicad_pcb$/i, "").trim() || "KiCad board", g = Jr(l);
  g.sketches = {};
  const f = ke(), u = {
    version: 1,
    id: f,
    name: `${l} outline`,
    plane: "XY",
    profile: { kind: "outline", id: ke(), points: H }
  };
  g.sketches[f] = u;
  const y = ke(), M = {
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
  g.nodes[y] = M;
  let T = y;
  const q = [], F = c + 1;
  for (const V of W) {
    const re = ke(), K = ke(), ae = _r(V) < 0 ? [...V].reverse() : V;
    g.sketches[K] = {
      version: 1,
      id: K,
      name: "Board cutout",
      plane: "XY",
      profile: { kind: "outline", id: ke(), points: ae }
    }, g.nodes[re] = {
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
    const re = ke();
    if (V.slotLengthMm && V.slotLengthMm > V.diameterMm) {
      const K = ke();
      g.sketches[K] = {
        version: 1,
        id: K,
        name: "Slot hole",
        plane: "XY",
        profile: { kind: "outline", id: ke(), points: wp(V.slotLengthMm, V.diameterMm) }
      }, g.nodes[re] = {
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
      g.nodes[re] = {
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
    const V = ke();
    g.nodes[V] = {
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
  if (g.roots.push(T), ie.length) {
    const V = [];
    for (const re of ie) {
      const K = ke(), ae = re.side === "top" ? c + re.heightMm / 2 : -re.heightMm / 2;
      g.nodes[K] = {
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
      g.roots.push(V[0]);
    else {
      const re = ke();
      g.nodes[re] = {
        id: re,
        kind: "boolean",
        operation: "union",
        inputs: V,
        name: `${l} components`,
        color: "#3b4252",
        transform: ct(),
        reference: !0
      }, g.roots.push(re);
    }
  }
  return g.version = Math.max(g.version, 16), {
    fragment: hn(g),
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
function o0(e) {
  const [t, n, s] = e.sizeMm;
  return `${[
    m`Imported KiCad board ${e.fileName} as reference: ${t.toFixed(1)} × ${n.toFixed(1)} × ${s.toFixed(2)} mm`,
    m`${String(e.holeCount)} holes${e.cutoutCount ? m`, ${String(e.cutoutCount)} cutouts` : ""}`,
    m`${String(e.componentCount)} components (${String(e.explicitHeightCount)} explicit heights, ${String(e.estimatedHeightCount)} estimated)`
  ].join("; ")}.`;
}
export {
  Jo as ATTRIBUTION_3MF_PARTS,
  c0 as BrepFormatError,
  l0 as DEFAULT_FDM_SLICE_SETTINGS,
  q0 as DEFAULT_PRINTABILITY_SETTINGS,
  Eg as DEFAULT_VIEW,
  u0 as EmptyModelSliceError,
  f0 as FREECAD_LIMITS_DESKTOP,
  d0 as FREECAD_LIMITS_TABLET,
  h0 as FreecadError,
  m0 as GeometryResourceLimitError,
  p0 as IDENTITY_PLACEMENT,
  Sn as KicadError,
  ip as LDRAW_LIMITS_DESKTOP,
  Zp as LDRAW_LIMITS_TABLET,
  g0 as LDRAW_MIRROR_URL,
  nm as LOST_VOLUME_SHARE,
  Cl as LYL_LIMITS_DESKTOP,
  Wp as LYL_LIMITS_TABLET,
  xo as LYL_READER_VERSION,
  Nm as LYL_SCHEMAS,
  _t as LdrawError,
  ac as LdrawMissingError,
  Kt as LylError,
  og as MAX_MANUFACTURING_FINDINGS,
  ug as MAX_OVERLAP_BODIES,
  Vp as MESH_IMPORT_FORMATS,
  Zh as MODEL_LIBRARY_MESH_CHECK_VERSION,
  js as MODEL_LIBRARY_MESH_MAX_BYTES,
  wr as MODEL_LIBRARY_MESH_MAX_TRIANGLES,
  Y0 as PRINTABILITY_CHECK_VERSION,
  b0 as RENDER_VIEWS,
  y0 as SLICER_ROLE_INFILL,
  w0 as SLICER_ROLE_INNER_WALL,
  x0 as SLICER_ROLE_OUTER_WALL,
  M0 as SLICER_ROLE_SKIN,
  $0 as SLICER_ROLE_SKIRT,
  G0 as TriangleBvh,
  k0 as assemblyCutJogs,
  v0 as bambuPackage,
  S0 as blobSource,
  Ag as bookletPdf,
  ig as checkManufacturing,
  hg as checkMechanism,
  od as checkMeshTopology,
  W0 as checkMinWall,
  em as checkModelLibrarySTL,
  X0 as checkPrintability,
  Fp as compareModelChange,
  gg as composePlacements,
  E0 as createGeometryKernel,
  Bp as describeLoss,
  zp as describePieces,
  A0 as encodePNG,
  C0 as entriesLdrawLibrary,
  Np as export3MF,
  Tp as exportAttributed3MF,
  _p as exportAttributedSTL,
  r0 as exportDocumentLdraw,
  mp as exportLdrawPart,
  Am as exportMJCF,
  Yp as exportMJCFArchive,
  tg as exportMeshIssues,
  lm as exportOBJ,
  Kp as exportOBJArchive,
  Dm as exportSDF,
  Gp as exportSDFArchive,
  Hh as exportSTL,
  $m as exportURDF,
  qp as exportURDFArchive,
  I0 as firstMaterial,
  ng as formatExportMeshIssues,
  o0 as formatKicadReport,
  n0 as formatLdrawExport,
  t0 as formatLdrawReport,
  Hp as formatLylReport,
  O0 as getBundledFontData,
  gm as import3MF,
  Al as importMeshFile,
  cm as importOBJ,
  fm as importPLY,
  xl as importSTL,
  Lp as insertKcadCatalogModel,
  Pp as insertModelLibrarySTL,
  Rp as insertModelLibrarySource,
  ni as inspectBodies,
  cg as inspectSurfaceBlends,
  bg as invertPlacement,
  j0 as isFreecadFileName,
  yg as isIdentityPlacement,
  tm as kcadCatalogFragment,
  s0 as kicadImport,
  hp as ldrawFileName,
  e0 as ldrawImport,
  D0 as ldrawLibraryPath,
  cp as ldrawPartName,
  Xp as lylImport,
  ri as massProperties,
  fg as materialMeasures,
  vg as measureDesign,
  Z0 as measureMeshDeviation,
  Jp as meshFileFragment,
  rm as meshPieces,
  N0 as normalizeFdmSettings,
  T0 as openLdrawMirror,
  _0 as openZipLdrawLibrary,
  $l as orientShells,
  mg as overlapsInPose,
  Qp as packLdrawModel,
  P0 as packedColor,
  am as parseMTL,
  wg as planFreecadImport,
  R0 as probeSections,
  Cg as rasterize,
  L0 as readBrepTopology,
  F0 as readFreecadDocument,
  Gm as readLylMesh,
  Pm as readLylProject,
  Dp as readSTLForRepair,
  B0 as renderBodies,
  Q0 as repairMesh,
  xg as rotateVector,
  ws as scriptParts,
  z0 as sectionFrame,
  Mg as sketchIslands,
  U0 as sketchLetters,
  $g as sketchLoops,
  V0 as sliceBodiesForFdm,
  rg as symmetricEigen,
  J0 as textProfileOutlines,
  Up as withFaceColours
};
