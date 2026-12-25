var Vl = Object.defineProperty;
var Jl = (e, t, n) => t in e ? Vl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Fe = (e, t, n) => Jl(e, typeof t != "symbol" ? t + "" : t, n);
import { r as Pt, t as p, B as Bt, C as Si, P as Ei, H as Ai, R as Es, E as Ht, N as Xs, F as hn, G as uc, J as fc, K as ht, L as $o, O as Hs, Q as Fn, T as Xr, U as Vr, V as dc, W as Kl, X as ke, Y as ql, Z as Yl, _ as Ci, $ as Jo, a0 as Gl, a1 as Ii, a2 as Oi, a3 as Hr, a4 as ji, a5 as Di, a6 as hc, a7 as Ni, a8 as Ko, a9 as Wl, aa as kn, ab as Ti, ac as As, ad as Xl, ae as ko, af as mc, ag as Cs, ah as Hl, ai as _i, aj as Zl, ak as Pi, al as pc, am as Ql, an as eu, ao as tu, ap as nu, u as pr, aq as Ri, ar as ru, as as Is, at as Li, au as Fi, av as ou, aw as su, ax as iu, ay as au, az as cu, aA as lu, aB as uu, aC as gc, aD as yc, aE as Rn, aF as fu, aG as du, aH as hu, aI as mu, aJ as tr, aK as pu, aL as _r, aM as Zs, aN as Qs, aO as vo, aP as ei, aQ as gu, aR as yu, aS as bu, aT as wu, aU as xu, aV as bc, aW as Mu, aX as $u, aY as ku, aZ as vu, a_ as Su, a$ as Eu, b0 as Au, b1 as Cu, b2 as Iu, b3 as Ou, b4 as Zr, b5 as wc, b6 as xc, b7 as ju, b8 as Bi, b9 as Du, ba as Nu, bb as zi, bc as Mc, bd as an, be as Ui, bf as Tu, bg as Vi, bh as nr, bi as _u, bj as Pu, bk as Ru, bl as $c, bm as kc, bn as vc, bo as Sc, bp as Ec, bq as ct, br as Ji, bs as Lu, bt as Qr, bu as Fu, bv as Ki, bw as Os, bx as Bu, by as qo, bz as qi, bA as zu, bB as Uu, bC as Ac, bD as Jr, bE as Cc, bF as Vu, bG as Yi, bH as Gi, bI as Wi, bJ as Ju, bK as Xi, bL as mo, bM as Ic, bN as js, bO as Oc, bP as jc, bQ as Ku, bR as Er, bS as Hi, bT as Zi, bU as Qi, bV as ea, bW as ta, bX as na, bY as ra, bZ as qu, b_ as Yu, b$ as Gu, c0 as Wu, c1 as Xu, c2 as Yo, c3 as Hu, c4 as oa, c5 as Zu, c6 as sa, c7 as ia, c8 as aa, c9 as Qu, ca, cb as la, cc as ua, cd as fa, ce as ef, cf as tf, cg as nf, ch as rf, ci as da, cj as of, ck as ha, cl as ma, cm as sf, cn as af, co as cf, cp as lf, cq as uf, cr as So, cs as ff, ct as df, cu as hf, cv as mf, cw as pf, cx as gf, cy as yf, cz as bf, cA as wf, cB as xf, cC as Mf, cD as Dc, cE as Nc, cF as $f, cG as kf, cH as vf, cI as Sf, cJ as Ef, cK as Af, cL as Cf, cM as If, cN as Of, cO as Tc, cP as _c, cQ as jf, cR as Df, cS as Nf, cT as Tf, cU as _f, cV as Pf, cW as Mr, cX as yr, cY as po, cZ as Pc, c_ as ti, c$ as Pr, d0 as pa, d1 as Rf, d2 as Lf, d3 as Ff, d4 as Bf, d5 as zf, d6 as Qt, d7 as $r, d8 as Rc, d9 as Uf, da as Vf, db as Jf, z as Kf, dc as qf, dd as Lc, de as ni, w as Yf, i as Gf, df as Zt, dg as Wf, dh as Kt, di as Xf, dj as ga, dk as Fc, dl as Bc, dm as _t, dn as Hf, dp as En, dq as Ds, dr as Zf, ds as Qf, dt as Go, du as Lr, dv as ed, dw as td, dx as nd, dy as rd, dz as od, o as ya } from "./geometry.worker-BPPNxvyh.js";
import { dA as t0, dB as n0, dC as r0, dD as o0, dE as s0, dF as i0, dG as a0, dH as c0, a as l0, c as u0, S as f0, b as d0, d as h0, dI as m0, dJ as p0, dK as g0, dL as y0, dM as b0, dN as w0, dO as x0, dP as M0, n as $0, dQ as k0, dR as v0, dS as S0, dT as E0, dU as A0, dV as C0, dW as I0, dX as O0, dY as j0, dZ as D0 } from "./geometry.worker-BPPNxvyh.js";
import { D as T0, P as _0, T as P0, b as R0, c as L0 } from "./printability-Cqcq37iE.js";
import { t as sd, b as Ns, a as id, m as zc, S as ad, c as cd, w as ld, n as ud } from "./mesh-repair-BvYFvVSD.js";
import { r as B0 } from "./mesh-repair-BvYFvVSD.js";
import { inspectBodies as ri, massProperties as oi } from "./inspect-CePkYao8.js";
import { exportMeshIssues as U0, formatExportMeshIssues as V0, symmetricEigen as J0 } from "./inspect-CePkYao8.js";
import { MAX_MANUFACTURING_FINDINGS as q0, checkManufacturing as Y0 } from "./manufacturing-2HnGAkbL.js";
import { inspectSurfaceBlends as W0 } from "./blends-B3QBQsFf.js";
import { MAX_OVERLAP_BODIES as H0, materialMeasures as Z0 } from "./materials-CN9CC_pL.js";
import { checkMechanism as eg, overlapsInPose as tg } from "./mechanism-BOibfNkv.js";
import { b as fd } from "./exact/index-DgFpKeEC.js";
import { c as rg, i as og, a as sg, p as ig, r as ag, s as cg, d as lg } from "./exact/index-DgFpKeEC.js";
import { measureDesign as fg } from "./design-measure-D-pvdZYy.js";
import { D as hg, b as mg, r as pg } from "./booklet-ZXA2iAzt.js";
const dd = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]), At = (e) => !!e && typeof e == "object" && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
function Ke(e) {
  throw new Error(`Invalid session command: ${e}`);
}
const Yn = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(e) && !dd.has(e);
function ln(e, t) {
  Object.keys(e).some((n) => !t.includes(n)) && Ke("unsupported property");
}
function ba(e) {
  (!Array.isArray(e) || e.length > 2e3 || !Array.from(e).every(Yn) || new Set(e).size !== e.length) && Ke("expected distinct object identifiers");
}
function hd(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  function o(r) {
    if (!(r === null || typeof r == "string" || typeof r == "boolean")) {
      if (typeof r == "number") {
        Number.isFinite(r) || Ke("numbers must be finite");
        return;
      }
      !Array.isArray(r) && !At(r) && Ke("values must be JSON data"), n.push({ value: r });
    }
  }
  for (o(e); n.length; ) {
    const r = n.pop();
    if (r.exit) {
      t.delete(r.value);
      continue;
    }
    t.has(r.value) && Ke("values must not be cyclic"), t.add(r.value), n.push({ value: r.value, exit: !0 });
    for (const s of Array.isArray(r.value) ? r.value : Object.values(r.value))
      o(s);
  }
}
function wa(e) {
  (!At(e) || typeof e.present != "boolean") && Ke("expected a before/after value"), ln(e, e.present ? ["present", "value"] : ["present"]), e.present && (Object.hasOwn(e, "value") || Ke("missing value"), hd(e.value));
}
const Uc = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,96}$/.test(e);
function xa(e) {
  (!Array.isArray(e) || e.length > 2e3) && Ke("expected joint relationships");
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    At(n) || Ke("expected joint relationship"), ln(n, ["id", "bodyA", "bodyB"]), (!Uc(n.id) || t.has(n.id) || !Yn(n.bodyA) || !Yn(n.bodyB) || n.bodyA === n.bodyB) && Ke("invalid joint relationship"), t.add(n.id);
}
const md = /^[A-Za-z0-9@][A-Za-z0-9@/._+-]{0,127}$/;
function Vc(e) {
  At(e) || Ke("expected kernel identity"), ln(e, ["id", "package", "version"]), [e.id, e.package, e.version].every((t) => typeof t == "string" && md.test(t)) || Ke("invalid kernel identity");
}
function pd(e) {
  if (At(e) || Ke("expected command context"), ln(e, ["sketchJoints", "bodyOperations", "kernel"]), e.sketchJoints === void 0 && e.bodyOperations === void 0 && e.kernel === void 0 && Ke("expected command read dependencies"), e.kernel !== void 0 && Vc(e.kernel), e.sketchJoints !== void 0) {
    (!Array.isArray(e.sketchJoints) || !e.sketchJoints.length || e.sketchJoints.length > 256) && Ke("expected sketch joint context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.sketchJoints)
      At(n) || Ke("expected sketch joint context"), ln(n, ["sketchId", "joints"]), (!Yn(n.sketchId) || t.has(n.sketchId)) && Ke("expected distinct sketch identifiers"), t.add(n.sketchId), xa(n.joints);
  }
  if (e.bodyOperations !== void 0) {
    (!Array.isArray(e.bodyOperations) || !e.bodyOperations.length || e.bodyOperations.length > 2e3) && Ke("expected body operation context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.bodyOperations) {
      At(n) || Ke("expected body operation context"), ln(n, ["bodyId", "kind", "joints", "tracers"]), (!Yn(n.bodyId) || t.has(n.bodyId) || n.kind !== "mirror" && n.kind !== "pattern") && Ke("expected distinct body operation identifiers"), t.add(n.bodyId), xa(n.joints), (!Array.isArray(n.tracers) || n.tracers.length > 32) && Ke("expected tracer relationships");
      const o = /* @__PURE__ */ new Set();
      for (const r of n.tracers)
        At(r) || Ke("expected tracer relationship"), ln(r, ["id", "bodyId"]), (!Uc(r.id) || o.has(r.id) || !Yn(r.bodyId)) && Ke("invalid tracer relationship"), o.add(r.id);
    }
  }
}
function Eo(e) {
  if ((!At(e) || e.version !== 1) && Ke("unsupported command version"), e.kind === "undo" || e.kind === "redo")
    return ln(e, ["version", "kind"]), { version: 1, kind: e.kind };
  if (e.kind === "select")
    return ln(e, ["version", "kind", "ids"]), ba(e.ids), { version: 1, kind: "select", ids: [...e.ids] };
  e.kind !== "apply" && Ke("unknown command kind"), ln(e, ["version", "kind", "projectId", "label", "changes", "selection", "context"]), (!Yn(e.projectId) || typeof e.label != "string") && Ke("missing project identity or label"), ba(e.selection), e.context !== void 0 && pd(e.context), (!Array.isArray(e.changes) || !e.changes.length) && Ke("expected document changes");
  const t = [];
  for (const r of e.changes) {
    At(r) || Ke("expected a property change"), ln(r, ["path", "before", "after"]);
    const s = r.path;
    (!Array.isArray(s) || !s.length || s.length > 128 || !Array.from(s).every((i) => typeof i == "string")) && Ke("invalid property path"), s[0] === "id" && Ke("commands must preserve the project identity"), wa(r.before), wa(r.after), yn(r.before, r.after) && Ke("empty property change"), t.push(s);
  }
  const n = t.map((r) => JSON.stringify(r)).sort();
  new Set(n).size !== n.length && Ke("duplicate property path");
  const o = new Set(n);
  for (const r of t)
    for (let s = 1; s < r.length; s++)
      o.has(JSON.stringify(r.slice(0, s))) && Ke("overlapping property paths");
  return structuredClone(e);
}
function gd(e) {
  const t = Eo(e);
  return t.kind === "undo" || t.kind === "redo" ? t.kind : t.kind === "select" ? `select ${JSON.stringify(t.ids)}` : `apply ${JSON.stringify(t)}`;
}
function yd(e) {
  const t = /^(\S+)(?:\s+([\s\S]*))?$/.exec(e.trim());
  t || Ke("expected a command");
  const n = t[1].toLowerCase(), o = t[2];
  if (n === "undo" || n === "redo")
    return o && Ke(`${n} does not accept arguments`), { version: 1, kind: n };
  n !== "apply" && n !== "select" && Ke("expected apply, select, undo or redo"), o || Ke("missing JSON arguments");
  let r;
  try {
    r = JSON.parse(o);
  } catch {
    Ke("malformed JSON arguments");
  }
  if (n === "select")
    return Eo({ version: 1, kind: "select", ids: r });
  const s = Eo(r);
  return s.kind !== "apply" && Ke("apply requires a document command"), s;
}
const Jc = (e) => JSON.parse(JSON.stringify(e)), Ma = (e) => e === void 0 ? { present: !1 } : { present: !0, value: Jc(e) };
function yn(e, t) {
  if (e === t)
    return !0;
  const n = (a) => typeof a == "number" && !Number.isFinite(a) ? null : a && typeof a == "object" && !Array.isArray(a) && !At(a) ? Jc(a) : a, o = n(e), r = n(t);
  if (o === r)
    return !0;
  if (Array.isArray(o) || Array.isArray(r)) {
    if (!Array.isArray(o) || !Array.isArray(r) || o.length !== r.length)
      return !1;
    for (let a = 0; a < o.length; a++)
      if (!yn(o[a] === void 0 ? null : o[a], r[a] === void 0 ? null : r[a]))
        return !1;
    return !0;
  }
  if (!At(o) || !At(r))
    return !1;
  const s = Object.keys(o).filter((a) => o[a] !== void 0), i = Object.keys(r).filter((a) => r[a] !== void 0);
  return s.length === i.length && s.every((a) => Object.hasOwn(r, a) && yn(o[a], r[a]));
}
function Kc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(r) {
    if (n.has(r))
      return n.get(r);
    const s = e.nodes[r], i = !!s && (s.kind === "extrusion" || s.kind === "revolution" ? s.sketchId === t : Pt(s).some(o));
    return n.set(r, i), i;
  }
  return (e.joints ?? []).filter((r) => o(r.bodyA) || o(r.bodyB)).map(({ id: r, bodyA: s, bodyB: i }) => ({ id: r, bodyA: s, bodyB: i })).sort((r, s) => r.id < s.id ? -1 : r.id > s.id ? 1 : 0);
}
function qc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(s) {
    if (n.has(s))
      return n.get(s);
    const i = s === t || Pt(e.nodes[s]).some(o);
    return n.set(s, i), i;
  }
  const r = (s, i) => s.id < i.id ? -1 : s.id > i.id ? 1 : 0;
  return {
    joints: (e.joints ?? []).filter((s) => o(s.bodyA) || o(s.bodyB)).map(({ id: s, bodyA: i, bodyB: a }) => ({ id: s, bodyA: i, bodyB: a })).sort(r),
    tracers: (e.tracers ?? []).filter((s) => o(s.bodyId)).map(({ id: s, bodyId: i }) => ({ id: s, bodyId: i })).sort(r)
  };
}
function $a(e) {
  if (e?.kind === "mirror")
    return { kind: e.kind, source: e.source, plane: e.plane, offset: e.offset };
  if (e?.kind === "pattern")
    return { kind: e.kind, source: e.source, pattern: e.pattern };
}
function bd(e, t, n, o, r) {
  e.id !== t.id && Ke("commands must preserve the project identity");
  const s = [];
  function i(d, x, b) {
    if (!yn(d, x)) {
      if (At(d) && At(x) && b.length < 128) {
        for (const S of /* @__PURE__ */ new Set([...Object.keys(d), ...Object.keys(x)]))
          i(Object.hasOwn(d, S) ? d[S] : void 0, Object.hasOwn(x, S) ? x[S] : void 0, [...b, S]);
        return;
      }
      s.push({ path: b, before: Ma(d), after: Ma(x) });
    }
  }
  i(e, t, []);
  const a = Object.entries(e.sketches ?? {}).filter(([d, x]) => !yn(x, t.sketches?.[d])).map(([d]) => ({ sketchId: d, joints: Kc(e, d) })), c = Object.values(e.nodes).flatMap((d) => d.kind !== "mirror" && d.kind !== "pattern" || yn($a(d), $a(t.nodes[d.id])) ? [] : [{ bodyId: d.id, kind: d.kind, ...qc(e, d.id) }]);
  return {
    version: 1,
    kind: "apply",
    projectId: e.id,
    label: n,
    changes: s,
    selection: [...o],
    ...a.length || c.length || r ? { context: {
      ...a.length ? { sketchJoints: a } : {},
      ...c.length ? { bodyOperations: c } : {},
      ...r ? { kernel: { id: r.id, package: r.package, version: r.version } } : {}
    } } : {}
  };
}
function ka(e, t) {
  let n = e;
  for (const o of t.slice(0, -1)) {
    if (!At(n) || !Object.hasOwn(n, o))
      throw new Error(`Recorded command is stale at ${t.join(".")}`);
    n = n[o];
  }
  if (!At(n))
    throw new Error(`Recorded command is stale at ${t.join(".")}`);
  return { parent: n, key: t[t.length - 1] };
}
function wd(e, t = {}) {
  const n = e.context?.kernel;
  if (!n)
    return;
  const o = (t.kernels ?? []).find((r) => r.id === n.id && r.package === n.package);
  if (!o)
    throw new Error(`Recorded command was built with the ${n.id} kernel (${n.package} ${n.version}), which this host does not provide`);
  if (o.version !== n.version)
    throw new Error(`Recorded command is stale: it was built with ${n.package} ${n.version}, but this host has ${o.version}`);
}
function xd(e, t, n = {}) {
  if (t.projectId !== e.id)
    throw new Error("Recorded command belongs to a different project");
  wd(t, n);
  for (const r of t.context?.sketchJoints ?? [])
    if (!e.sketches || !Object.hasOwn(e.sketches, r.sketchId) || !yn(Kc(e, r.sketchId), r.joints))
      throw new Error(`Recorded command is stale: joint relationships changed for sketch ${r.sketchId}`);
  for (const r of t.context?.bodyOperations ?? [])
    if (e.nodes[r.bodyId]?.kind !== r.kind || !yn(qc(e, r.bodyId), { joints: r.joints, tracers: r.tracers }))
      throw new Error(`Recorded command is stale: joint or tracer relationships changed for ${r.kind} ${r.bodyId}`);
  for (const r of t.changes) {
    const { parent: s, key: i } = ka(e, r.path), a = Object.hasOwn(s, i) ? s[i] : void 0;
    if (r.before.present ? a === void 0 || !yn(a, r.before.value) : a !== void 0)
      throw new Error(`Recorded command is stale at ${r.path.join(".")}`);
  }
  const o = structuredClone(e);
  for (const r of t.changes) {
    const { parent: s, key: i } = ka(o, r.path);
    r.after.present ? Object.defineProperty(s, i, { value: structuredClone(r.after.value), enumerable: !0, writable: !0, configurable: !0 }) : delete s[i];
  }
  return o.id !== e.id && Ke("commands must preserve the project identity"), (!At(o.nodes) || !t.selection.every((r) => Object.hasOwn(o.nodes, r))) && Ke("selection refers to a missing object"), o;
}
function va(e, t) {
  const n = gd(e);
  function o(r) {
    if (!(!r || typeof r != "object" || Object.isFrozen(r))) {
      Object.freeze(r);
      for (const s of Object.values(r))
        o(s);
    }
  }
  return o(e), Object.freeze({ command: e, text: n, summary: t });
}
const Sa = 1e4, Wo = (e, t) => `${Math.round(e * Sa)},${Math.round(t * Sa)}`, Fr = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function Ea(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const [o, r] = e[n], [s, i] = e[(n + 1) % e.length];
    t += o * i - s * r;
  }
  return 0.5 * t;
}
function Md(e, t = 1e-3) {
  const n = e.map(([r, s]) => [Fr(r), Fr(s)]);
  let o = !0;
  for (; o && n.length > 3; ) {
    o = !1;
    for (let r = 0; r < n.length; r++) {
      const s = n[(r - 1 + n.length) % n.length], i = n[r], a = n[(r + 1) % n.length], c = a[0] - s[0], d = a[1] - s[1], x = Math.hypot(c, d);
      if (x < 1e-9) {
        n.splice(r, 1), o = !0;
        break;
      }
      if (Math.abs((i[0] - s[0]) * d - (i[1] - s[1]) * c) / x <= t) {
        n.splice(r, 1), o = !0;
        break;
      }
    }
  }
  return n;
}
function $d(e, t) {
  if (e.length < 12 || t.length < 12 || t.length % 3 !== 0)
    throw new Error(p("This mesh has too few triangles to convert to a solid."));
  let n = 1 / 0, o = -1 / 0;
  for (let N = 2; N < e.length; N += 3) {
    const C = e[N];
    C < n && (n = C), C > o && (o = C);
  }
  const r = o - n;
  if (!(r >= 0.05 && r <= 1e5))
    throw new Error(p("This mesh is too flat or out of range to convert to an extrusion solid."));
  const s = Math.max(1e-3, r * 1e-4), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let c = 0, d = 0, x = 0;
  const b = (N, C) => {
    const _ = `${C}|${N}`, F = a.get(_) ?? 0;
    if (F > 0)
      F === 1 ? a.delete(_) : a.set(_, F - 1);
    else {
      const E = `${N}|${C}`;
      a.set(E, (a.get(E) ?? 0) + 1);
    }
  };
  for (let N = 0; N < t.length; N += 3) {
    const C = t[N] * 3, _ = t[N + 1] * 3, F = t[N + 2] * 3, E = e[C], j = e[C + 1], Z = e[C + 2], Q = e[_], H = e[_ + 1], W = e[_ + 2], X = e[F], ne = e[F + 1], ae = e[F + 2], te = Q - E, ce = H - j, ue = W - Z, u = X - E, m = ne - j, f = ae - Z, l = ce * f - ue * m, w = ue * u - te * f, M = te * m - ce * u, T = Math.hypot(l, w, M);
    if (T < 1e-10)
      continue;
    const K = M / T;
    if (K > 0.995 && Math.abs(Z - o) <= s && Math.abs(W - o) <= s && Math.abs(ae - o) <= s) {
      c++;
      const B = Wo(E, j), Y = Wo(Q, H), V = Wo(X, ne);
      i.has(B) || i.set(B, [E, j]), i.has(Y) || i.set(Y, [Q, H]), i.has(V) || i.set(V, [X, ne]), B !== Y && b(B, Y), Y !== V && b(Y, V), V !== B && b(V, B);
    } else if (K < -0.995 && Math.abs(Z - n) <= s && Math.abs(W - n) <= s && Math.abs(ae - n) <= s)
      d++;
    else if (Math.abs(K) < 0.02)
      x++;
    else
      throw new Error(p("This mesh is not a flat Z-extrusion (prismatic shape) and cannot be converted automatically."));
  }
  if (!c || !d || !x)
    throw new Error(p("This mesh is missing top, bottom, or side walls needed for prismatic conversion."));
  const S = /* @__PURE__ */ new Map();
  for (const [N, C] of a) {
    const [_, F] = N.split("|");
    for (let E = 0; E < C; E++) {
      const j = S.get(_);
      j ? j.push(F) : S.set(_, [F]);
    }
  }
  const k = [];
  for (; S.size; ) {
    const N = S.keys().next().value, C = [N];
    let _ = N;
    for (let E = 0; E < 4096; E++) {
      const j = S.get(_);
      if (!j || !j.length)
        throw new Error(p("The mesh top boundary is not closed and cannot be converted to an extrusion solid."));
      const Z = j.pop();
      if (j.length || S.delete(_), Z === N)
        break;
      C.push(Z), _ = Z;
    }
    if (C.length < 3)
      continue;
    const F = Md(C.map((E) => i.get(E)));
    F.length >= 3 && k.push(F);
  }
  const y = k.filter((N) => Ea(N) > 1e-6), P = k.filter((N) => Ea(N) < -1e-6);
  if (y.length !== 1)
    throw new Error(p("Prismatic conversion currently supports meshes with a single outer contour."));
  if (P.length > 15)
    throw new Error(p("Prismatic conversion supports at most 15 interior holes."));
  if (y[0].length > 256 || P.some((N) => N.length > 256))
    throw new Error(p("The extracted 2D contour exceeds 256 corners."));
  return { zMin: Fr(n), zMax: Fr(o), height: Fr(r), outer: y[0], holes: P };
}
const Xo = /* @__PURE__ */ new WeakMap();
function qn(e) {
  if (Xo.has(e))
    return Xo.get(e);
  let t;
  try {
    const n = Ht(e);
    t = { loft: n.usesLoft, smooth: n.usesSmoothLoft, pairing: n.usesLoftPairing, sweep: n.usesSweep, path: n.usesPath, helix: n.usesHelix, rib: n.usesRib };
  } catch {
    t = void 0;
  }
  return t !== void 0 && Object.isFrozen(e) && Xo.set(e, t), t;
}
function Yc(e) {
  return qn(e)?.loft;
}
function Gc(e) {
  return qn(e)?.smooth;
}
function Wc(e) {
  return qn(e)?.pairing;
}
function Xc(e) {
  return e.version === 1 && Yc(e) === !0;
}
function kd(e, t) {
  let n = !1, o = !1, r = !1, s = !1, i = !1, a = !1, c = !1;
  for (const [d, x] of Object.entries(t.nodes)) {
    if (x.kind !== "code")
      continue;
    o || (o = Gc(x.program) === !0), r || (r = Wc(x.program) === !0), s || (s = qn(x.program)?.sweep === !0), i || (i = qn(x.program)?.path === !0), a || (a = qn(x.program)?.helix === !0), c || (c = qn(x.program)?.rib === !0);
    const b = e.nodes[d], S = b?.kind === "code" ? b.program : void 0;
    if (S && (S === x.program || Bt(S, x.program))) {
      n || (n = x.program.version === 2);
      continue;
    }
    let k = x.program.version;
    S && k === 1 && !Xc(S) && (k = 2), k === 2 && Yc(x.program) === !1 && (k = 1), k !== x.program.version && (t.nodes[d] = { ...x, program: { ...x.program, version: k } }), n || (n = k === 2);
  }
  n && t.version < 42 && (t.version = 42), o && t.version < 43 && (t.version = 43), r && t.version < 46 && (t.version = 46), s && t.version < Si && (t.version = Si), i && t.version < Ei && (t.version = Ei), a && t.version < Ai && (t.version = Ai), c && t.version < Es && (t.version = Es);
}
function Ts(e) {
  if (e) {
    if (e.kind === "boolean")
      return e.inputs[0];
    if (e.kind === "exact-feature" || e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib")
      return e.source;
  }
}
function Ao(e, t) {
  const n = [];
  for (let o = t, r = 0; !e.roots.includes(o) && r < 64; r++) {
    const s = Object.values(e.nodes).find((i) => Pt(i).includes(o));
    if (!s)
      break;
    n.push(s.id), o = s.id;
  }
  return n;
}
function vd(e, t, n, o = 0) {
  const r = structuredClone(e), s = r.nodes[t];
  if (!s)
    throw new Error(p`Step not found: ${t}`);
  const i = s.kind === "boolean" ? s.inputs[o] : Ts(s);
  if (i) {
    const d = n(i);
    return r.nodes[d.id] = d, s.kind === "boolean" ? s.inputs = s.inputs.map((x, b) => b === o ? d.id : x) : (s.kind === "exact-feature" || s.kind === "mirror" || s.kind === "pattern" || s.kind === "split" || s.kind === "rib") && (s.source = d.id), { document: r, insertedId: d.id, downstream: [t, ...Ao(r, t)] };
  }
  const a = n(t);
  r.nodes[a.id] = a;
  const c = Object.values(r.nodes).find((d) => d.id !== a.id && Pt(d).includes(t));
  return c ? (c.kind === "boolean" ? c.inputs = c.inputs.map((d) => d === t ? a.id : d) : c.kind === "exact-feature" ? (c.source === t && (c.source = a.id), c.others && (c.others = c.others.map((d) => d === t ? a.id : d))) : (c.kind === "mirror" || c.kind === "pattern" || c.kind === "split" || c.kind === "rib") && c.source === t && (c.source = a.id), { document: r, insertedId: a.id, downstream: [c.id, ...Ao(r, c.id)] }) : (r.roots = r.roots.map((d) => d === t ? a.id : d), { document: r, insertedId: a.id, downstream: [] });
}
function Hc(e) {
  return e ? e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "rib" || e.kind === "exact-feature" && !e.others?.length : !1;
}
function _s(e, t) {
  const n = [], o = /* @__PURE__ */ new Set();
  for (let r = t; r !== void 0 && e.nodes[r] && !o.has(r); r = Ts(e.nodes[r]))
    o.add(r), n.unshift(r);
  for (; ; ) {
    const r = n[n.length - 1], s = Object.values(e.nodes).find((i) => Ts(i) === r && !o.has(i.id));
    if (!s)
      return n;
    o.add(s.id), n.push(s.id);
  }
}
function si(e, t) {
  const n = _s(e, t), o = n.indexOf(t), r = (a) => a > 0 && a < n.length && Hc(e.nodes[n[a]]);
  if (!r(o))
    return;
  let s = o, i = o;
  for (; r(s - 1); )
    s--;
  for (; r(i + 1); )
    i++;
  return { from: o, first: s, last: i };
}
const Sd = /* @__PURE__ */ new Set(["positionX", "positionY", "positionZ", "rotationX", "rotationY", "rotationZ", "scaleX", "scaleY", "scaleZ"]), Ed = ["transform", "color", "finish", "physics", "role", "reference"];
function Zc(e, t, n) {
  if (!e.nodes[t])
    throw new Error(p`Step not found: ${t}`);
  const o = si(e, t);
  if (!o)
    throw new Error(p("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  if (!Number.isInteger(n) || n === o.from)
    throw new Error(p("The step is there already."));
  if (n < o.first)
    throw new Error(p("Cannot reorder past a base solid or multi-input feature."));
  if (n > o.last)
    throw new Error(o.last === _s(e, t).length - 1 ? p("This step is already at the end of its feature chain.") : p("Cannot reorder past a base solid or multi-input feature."));
  const r = _s(e, t), s = [...r];
  s.splice(o.from, 1), s.splice(n, 0, t);
  const i = Math.min(o.from, n), a = Math.max(o.from, n), c = r[a], d = s[a], x = { ...e.nodes }, b = (P) => e.nodes[P];
  for (let P = i; P <= a; P++) {
    const N = { ...b(s[P]), source: s[P - 1] }, C = b(r[P]);
    for (const _ of Ed)
      C[_] === void 0 ? delete N[_] : N[_] = structuredClone(C[_]);
    N.kind === "exact-feature" && delete N.display, x[s[P]] = N;
  }
  const S = b(c), k = e.nodes[S.source];
  (!e.nodes[S.source] || !S.name.includes(k.name) && S.kind !== "rib") && (x[d] = { ...x[d], name: S.name }, x[c] = { ...x[c], name: e.nodes[d].name });
  const y = { ...e, nodes: x };
  if (c !== d) {
    const P = (C) => C === c ? d : Array.isArray(C) ? C.map(P) : C && typeof C == "object" ? Object.fromEntries(Object.entries(C).map(([_, F]) => [_, P(F)])) : C, N = new Set(r.slice(0, a + 1));
    for (const [C, _] of Object.entries(x)) {
      if (N.has(C))
        continue;
      const F = _;
      let E;
      for (const j of ["source", "inputs", "others", "sections"])
        F[j] !== void 0 && JSON.stringify(F[j]).includes(c) && (E ?? (E = { ...F }), E[j] = P(F[j]));
      E && (x[C] = E);
    }
    y.roots = e.roots.map((C) => C === c ? d : C);
    for (const C of ["assembly", "joints", "tracers", "drawings", "requirements", "instructions", "simulation", "sketches"])
      e[C] && (y[C] = P(e[C]));
  }
  e.parametric && (y.parametric = { ...e.parametric, bindings: e.parametric.bindings.map((P) => {
    const N = Sd.has(P.property) ? r.indexOf(P.nodeId) : -1;
    return N >= i && N <= a ? { ...P, nodeId: s[N] } : P;
  }) });
  for (const P of [...s.slice(a + 1), ...Ao(y, s[s.length - 1])]) {
    const N = x[P];
    if (N?.kind === "exact-feature" && N.display) {
      const C = { ...N };
      delete C.display, x[P] = C;
    }
  }
  return structuredClone(y);
}
function Ad(e, t, n) {
  const o = si(e, t);
  if (!o)
    throw new Error(p("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  return Zc(e, t, o.from + (n === "earlier" ? -1 : 1));
}
const Cd = { stl: "sidecar", "3mf": "embedded", obj: "comments", urdf: "comments", mjcf: "comments", sdf: "comments", step: "comments", ldraw: "comments", dxf: "comments" }, Ps = (e, t) => e.roots.includes(t) && !e.nodes[t].reference && e.nodes[t].role !== "hole", Qc = (e) => typeof e == "string" && !!e.trim() && e.length <= 4096 && !/[\u0000-\u001f]/.test(e);
function el(e, t, n) {
  const o = hn(e), r = (n?.length ? n : o.roots).filter((b) => Ps(o, b)), s = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  if (o.version >= 5) {
    const b = (S) => {
      if (i.has(S))
        return;
      i.add(S);
      const k = o.nodes[S], y = [...k.provenance ?? []];
      s.push({ id: S, provenanceIds: y }), y.forEach((P) => a.add(P)), fc(k).forEach(b);
    };
    r.forEach(b);
  }
  const c = (o.version >= 5 ? o.provenance?.records ?? [] : []).filter((b) => a.has(b.id)), d = c.length > 0, x = Cd[t];
  return { format: t, rootIds: r, attributed: d, records: c, nodes: s, carrier: x, terms: uc(c), notesRequired: d && (x === "sidecar" || x === "embedded") };
}
function Id(e, t, n = {}) {
  const o = el(e, t, n.rootIds);
  if (o.terms.nonCommercial.length && !n.nonCommercial)
    throw new Xs(o.terms.nonCommercial, "export");
  if (o.notesRequired && !Qc(n.modificationNotes))
    throw new Error(p("Describe changes since insertion accurately (modificationNotes), including when unchanged."));
  return o;
}
function Od(e, t) {
  const [n, o, r] = e.scale, s = Math.abs(n - o) < 1e-9 && Math.abs(o - r) < 1e-9, i = t.rotation.some((b) => Math.abs(b) > 1e-9);
  if (!s && i)
    throw new Error(p("The feature was stretched after it was made, so it cannot be removed. Reset its scale first."));
  const a = $o(e.rotation), c = $o(t.rotation), d = [0, 1, 2].flatMap((b) => [0, 1, 2].map((S) => a[3 * b] * c[S] + a[3 * b + 1] * c[3 + S] + a[3 * b + 2] * c[6 + S])), x = e.rotation.every((b) => b === 0) ? [...t.rotation] : i ? Hs(d) : [...e.rotation];
  return { position: Fn(t.position, e), rotation: x, scale: t.scale.map((b, S) => b * e.scale[S]) };
}
function jd(e, t) {
  const n = e.nodes[t];
  if (n?.kind !== "exact-feature")
    throw new Error(p("Select an exact feature"));
  const o = e.nodes[n.source], r = e.roots.indexOf(t), s = (x) => x === t ? o.id : Array.isArray(x) ? x.map(s) : x && typeof x == "object" ? Object.fromEntries(Object.entries(x).map(([b, S]) => [b, s(S)])) : x, { physics: i, role: a, ...c } = o, d = new Set(e.roots.filter((x) => x !== t).map((x) => e.nodes[x].name));
  e.nodes[o.id] = {
    ...c,
    color: n.color,
    transform: Od(n.transform, o.transform),
    ...n.physics ? { physics: n.physics } : {},
    ...n.role ? { role: n.role } : {},
    ...r >= 0 ? { name: ht(o.name, d) } : {}
  };
  for (const x of Object.values(e.nodes))
    x.id !== t && ("source" in x && x.source === t || Pt(x).includes(t)) && (e.nodes[x.id] = { ...x, ..."source" in x && x.source === t ? { source: o.id } : {}, ..."inputs" in x ? { inputs: x.inputs.map((b) => b === t ? o.id : b) } : {} });
  r >= 0 && (e.roots[r] = o.id), delete e.nodes[t];
  for (const x of n.others ?? [])
    !e.roots.includes(x) && !Object.values(e.nodes).some((b) => Pt(b).includes(x)) && e.roots.splice(r >= 0 ? e.roots.indexOf(o.id) + 1 : e.roots.length, 0, x);
  e.parametric && (e.parametric.bindings = e.parametric.bindings.filter((x) => x.nodeId !== t));
  for (const x of ["assembly", "joints", "tracers", "drawings"])
    e[x] && (e[x] = s(e[x]));
  return o.id;
}
function tl(e, t, n) {
  const o = [];
  for (const s of e) {
    const i = { ...structuredClone(s), id: ke(), bodyA: t.get(s.bodyA), bodyB: t.get(s.bodyB) };
    i.control && [...n, ...o].some((a) => a.control?.port === i.control.port) && (i.control = { port: Mc([...n, ...o]) }), o.push(i);
  }
  const r = new Map(e.map((s, i) => [s.id, o[i].id]));
  for (const s of o)
    if (s.gearMesh) {
      const i = r.get(s.gearMesh.joint);
      i ? s.gearMesh = { ...s.gearMesh, joint: i } : delete s.gearMesh;
    }
  return o;
}
function ze(e, t) {
  if (!(e.version >= t)) {
    if (kn(e), e.version < 6 && Object.hasOwn(e, "modelSource"))
      throw new Error(p("Legacy modelSource data cannot be overwritten"));
    Rn(e), e.version = t;
  }
}
function _n(e, t) {
  if (Is(t).some((n) => gu(n.relations)) && ze(e, yu), t.kind === "space")
    ze(e, Mu(t) ? bu : t.meets || $u(t) ? wu : ku(t) ? xu : bc);
  else if (t.kind === "drawing")
    ze(e, Cu(t).length ? vu : Iu(t) ? Su : t.made?.length ? Eu : Au);
  else if (t.kind === "region" && t.edgeMatches !== void 0)
    ze(e, 38);
  else if (t.kind === "region" && t.placements !== void 0)
    ze(e, Array.isArray(t.placements) && t.placements.some((n) => n?.referenceEdge !== void 0 || n?.targetEdge !== void 0) ? 37 : 36);
  else if (t.kind === "region" && Ou(t))
    ze(e, 35);
  else if (t.kind === "outline" && t.relations !== void 0) {
    const n = new Set(t.relations.map((o) => o.kind));
    ze(e, n.has("arc-tangent") ? 34 : n.has("tangent") ? 33 : n.has("radius") ? 32 : 31);
  } else t.kind === "path" ? ze(e, t.segmentConstraints !== void 0 ? 28 : t.anchors !== void 0 || t.vertexIds !== void 0 ? 16 : 15) : e.version < 3 && (e.version = 3);
}
function Aa(e, t, n, o, r) {
  return ze(e, 12), e.nodes[t] = {
    id: t,
    kind: "revolution",
    featureVersion: 1,
    sketchId: n,
    angle: o.angle,
    ...o.axisOffset === void 0 ? {} : { axisOffset: o.axisOffset },
    name: ht(p("Revolution"), new Set(e.roots.map((s) => e.nodes[s].name))),
    color: "#eea52b",
    transform: { ...ct(), position: r }
  }, e.roots.push(t), [t];
}
const nl = (e) => e === "rib" ? {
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
}, Rs = (e, t) => e === "thicken" ? p`Thickened ${t}` : e === "join" ? p`Join of ${t}` : e === "split" ? p`${t}, cut` : e === "sheet-fillet" ? p`Fillet of ${t}` : e === "trim" ? p`${t} trimmed` : e === "extend" ? p`${t} extended` : e === "fillet" ? p`Fillet of ${t}` : e === "chamfer" ? p`Chamfer of ${t}` : e === "shell" ? p`Shell of ${t}` : e === "draft" ? p`Draft of ${t}` : e === "remove-faces" ? p`Defeatured ${t}` : e === "remove-fillets" ? p`Unfilleted ${t}` : e === "offset-faces" ? p`Push-pull on ${t}` : e === "sheet" ? p`Sheet of ${t}` : e === "flange" ? p("Flange") : e === "bend" ? p("Bend") : e === "hem" ? p("Hem") : e === "extrude" ? p`Extrusion on ${t}` : e === "cut" ? p`Cut in ${t}` : p("Cut-out"), Ls = (e) => $f(e) ? pf : kf(e) ? gf : vf(e) ? yf : Oc(e) ? mo : jc(e) ? Ic : Sf(e) ? bf : Ef(e) ? wf : Af(e) ? xf : Cf(e) ? Mf : If(e) ? js : Of(e) ? Cs : Tc(e) ? Dc : _c(e) ? ko : jf(e.edges) ? Nc : 41;
function rr(e, t, n) {
  const { kind: o, source: r } = n, s = e.nodes[r], i = e.roots.indexOf(r), a = nl(o);
  if (i < 0 || !s || s.reference)
    throw new Error(a.selection);
  if (e.joints?.some((x) => x.bodyA === r || x.bodyB === r))
    throw new Error(a.joints);
  if (e.tracers?.some((x) => x.bodyId === r))
    throw new Error(a.tracers);
  ze(e, o === "mirror" ? 13 : o === "pattern" ? 14 : o === "rib" ? Es : Ls(n));
  const c = s.physics, d = o === "mirror" ? p`Mirror of ${s.name}` : o === "pattern" ? p`Pattern of ${s.name}` : o === "rib" ? s.name : Rs(n.operation, s.name);
  return e.nodes[t] = {
    ...n,
    id: t,
    name: ht(d, new Set(e.roots.map((x) => e.nodes[x].name))),
    color: s.color,
    transform: ct(),
    ...s.role ? { role: s.role } : {},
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
function or(e, t, n) {
  on(e, t);
  const o = nl(n), r = (s, i = /* @__PURE__ */ new Set()) => s === t ? !0 : i.has(s) ? !1 : (i.add(s), Pt(e.nodes[s]).some((a) => r(a, i)));
  if (e.joints?.some((s) => r(s.bodyA) || r(s.bodyB)))
    throw new Error(o.joints);
  if (e.tracers?.some((s) => r(s.bodyId)))
    throw new Error(o.tracers);
}
const Co = (e, t, n) => t === n || Pt(e.nodes[t]).some((o) => Co(e, o, n));
function sr(e) {
  return Object.fromEntries(Os.filter((t) => e[t] !== void 0).map((t) => [t, structuredClone(e[t])]));
}
const go = (e) => ({
  ...e,
  ...e.provenance !== void 0 ? { provenance: structuredClone(e.provenance) } : {},
  transform: { position: [...e.transform.position], rotation: [...e.transform.rotation], scale: [...e.transform.scale] },
  ...e.kind === "box" ? { size: [...e.size] } : {},
  ...e.kind === "boolean" ? { inputs: [...e.inputs] } : {},
  ...e.kind === "split" ? { normal: [...e.normal] } : {}
}), Dd = (e, t) => e.kind === "mesh" && t.kind === "mesh" ? e.positions !== t.positions && (e.positions.length !== t.positions.length || !e.positions.every((n, o) => n === t.positions[o])) || e.indices !== t.indices && (e.indices.length !== t.indices.length || !e.indices.every((n, o) => n === t.indices[o])) ? !1 : Bt({ ...e, positions: null, indices: null }, { ...t, positions: null, indices: null }) : Bt(e, t);
function Ho(e, t) {
  for (const n of Object.keys(e))
    delete e[n];
  for (const [n, o] of Object.entries(t))
    Object.defineProperty(e, n, { value: o, enumerable: !0, writable: !0, configurable: !0 });
}
function on(e, t) {
  for (const n of Object.values(e.nodes)) {
    if (!n.generator || n.id === t)
      continue;
    const o = /* @__PURE__ */ new Set(), r = (s) => {
      if (s === t)
        return !0;
      if (o.has(s))
        return !1;
      o.add(s);
      const i = e.nodes[s];
      return Pt(i).some(r);
    };
    if (r(n.id))
      throw new Error(p`Edit ${n.name} through its shape parameters, or detach its generator first`);
  }
}
function yo(e, t) {
  const n = (o) => {
    const r = e.nodes[o];
    return r.kind === "loft" || r.kind === "code" ? _r(r).includes(t) : Zs(r) || r.kind === "rib" && r.sketchId === t ? r.sketchId === t : Pt(r).some(n);
  };
  if (e.joints?.some((o) => n(o.bodyA) || n(o.bodyB)))
    throw new Error(p("Detach joints before editing their sketches"));
}
function ir(e, t, n) {
  const o = e.sketches?.[t];
  if (!o)
    throw new Error(p("Sketch does not exist"));
  yo(e, t);
  const r = { ...o, ...structuredClone(n) };
  if (r.profile.id !== o.profile.id || r.profile.kind !== o.profile.kind && r.profile.kind !== "drawing")
    throw new Error(p("Keep sketch profile identity and kind when editing"));
  n.profile && (_n(e, r.profile), r.profile.kind === o.profile.kind && pu(o.profile, r.profile, ke)), r.artworkProfile !== void 0 && e.version < 40 ? e.version = 40 : r.artworkSourceId !== void 0 && e.version < 39 && (e.version = 39), e.sketches[t] = r;
}
function Zo(e) {
  const t = [];
  for (const [n, o] of Object.entries(e.sketches ?? {})) {
    if (o.profile?.kind !== "region" || o.profile.placements === void 0)
      continue;
    const r = cu(o.profile, (s) => pr(s, e));
    r !== o.profile && (e.sketches[n] = { ...o, profile: r }, t.push(n));
  }
  return t;
}
const Ca = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "drawing" && !su(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []), Ia = (e) => Object.values(e.sketches ?? {}).flatMap((t) => t.profile?.kind === "space" && !iu(t.profile, e) ? [{ sketch: t, profile: t.profile }] : []);
function eo(e, t) {
  return Object.values(t.sketches ?? {}).flatMap((n) => Is(n.profile).flatMap((o) => {
    if (!o.relations?.length)
      return [];
    const r = e.sketches?.[n.id]?.profile, s = r && Is(r).find((b) => b.id === o.id), i = o === s || Bt(o, s);
    if (i && t.parametric === e.parametric)
      return [];
    const a = Li(o, (b) => pr(b, t), (b) => pr(b, t, "deg"));
    if (i && Bt(a, Li(o, (b) => pr(b, e), (b) => pr(b, e, "deg"))))
      return [];
    const c = { points: o.points, constraints: a.filter((b) => !Fi(b)) }, d = a.filter(Fi), x = pc(c, o.points);
    return x && ou(o.points, o.bulges, d) ? [] : [{ sketch: n, profile: o, request: c, curves: d, chordsSatisfied: x }];
  }));
}
function Oa(e, t, n, o, r = !1) {
  const s = new Map(Object.keys(t.nodes).map((b) => [b, ke()]));
  Math.max(e.version, t.version) >= 5 && (kn(e), kn(t)), t.version >= 8 && e.version < 8 && Rn(e), !e.roots.length && e.simulation === void 0 && t.version >= 8 && t.simulation && (e.simulation = structuredClone(t.simulation)), e.version = Math.max(e.version, t.version);
  const i = new Map((t.version >= 5 ? t.provenance?.records ?? [] : []).map((b) => [b.id, ke()]));
  t.version >= 5 && t.provenance && (e.provenance = { version: 1, records: [...e.provenance?.records ?? [], ...t.provenance.records.map((b) => ({ ...structuredClone(b), id: i.get(b.id) }))] });
  const a = new Map(Object.keys(t.sketches ?? {}).map((b) => [b, ke()])), c = /* @__PURE__ */ new Map();
  for (const b of new Set(Object.values(t.sketches ?? {}).flatMap((S) => typeof S.plane == "object" && "datum" in S.plane ? [S.plane.datum] : []))) {
    const S = t.datumPlanes?.[b];
    if (!S)
      continue;
    if (Bt(e.datumPlanes?.[b], S)) {
      c.set(b, b);
      continue;
    }
    const k = ke();
    c.set(b, k), e.datumPlanes = { ...e.datumPlanes, [k]: { ...structuredClone(S), id: k, name: ht(S.name, new Set(Object.values(e.datumPlanes ?? {}).map((y) => y.name))) } };
  }
  for (const [b, S] of Object.entries(t.sketches ?? {})) {
    e.sketches ?? (e.sketches = {});
    const k = structuredClone(S);
    k.id = a.get(b), k.profile.id = ke(), delete k.artworkSourceId, delete k.artworkProfile, typeof k.plane == "object" && "face" in k.plane ? k.plane = { ...k.plane, face: ei(k.plane.face, (y) => s.get(y)) } : typeof k.plane == "object" && (k.plane = { datum: c.get(k.plane.datum) ?? k.plane.datum }), k.profile.kind === "drawing" && vc(k.profile, (y) => s.get(y)), k.profile.kind === "space" && k.profile.on && (k.profile.on.sketch = a.get(k.profile.on.sketch) ?? k.profile.on.sketch), e.sketches[k.id] = k;
  }
  const d = new Set(e.roots.map((b) => e.nodes[b].name));
  for (const [b, S] of Object.entries(t.nodes)) {
    const k = go(S);
    t.version >= 5 && k.provenance && (k.provenance = k.provenance.map((y) => i.get(y))), k.id = s.get(b), (Zs(k) || k.kind === "rib") && (k.sketchId = a.get(k.sketchId)), k.kind === "loft" && Sc(k, (y) => a.get(y), (y) => s.get(y)), k.kind === "code" && k.sweep && (k.sweep = Ec(k.sweep, (y) => a.get(y))), k.kind === "exact-feature" && k.sketchId && (k.sketchId = a.get(k.sketchId)), k.kind === "boolean" && (k.inputs = k.inputs.map((y) => s.get(y))), (k.kind === "mirror" || k.kind === "split" || k.kind === "rib" || k.kind === "pattern" || k.kind === "exact-feature" || k.kind === "instance") && (k.source = s.get(k.source)), k.kind === "exact-feature" && Object.assign(k, vo(k, (y) => s.get(y))), t.roots.includes(b) && n(k), e.nodes[k.id] = k;
  }
  Qs(e, s.values(), (b) => s.get(b)), $c(t, e, s, a.values()), t.parametric || kc(t, e, s);
  const x = t.roots.map((b) => s.get(b));
  e.roots.push(...x);
  for (const b of x)
    e.nodes[b].name = ht(e.nodes[b].name, d), d.add(e.nodes[b].name);
  if (o && df(e, t, s, o, a, [...c.values()].filter((b) => !t.datumPlanes?.[b])), t.version >= 8 && t.tracers?.length && (e.version < 8 && Rn(e), e.tracers = [...e.tracers ?? [], ...t.tracers.map((b) => ({ ...structuredClone(b), id: ke(), bodyId: s.get(b.bodyId) }))]), t.joints?.length && (e.joints = [...e.joints ?? [], ...tl(t.joints, s, e.joints ?? [])]), t.assembly?.groups?.length) {
    const b = new Map(t.assembly.groups.map((y) => [y.id, ke()])), S = e.assembly ?? { version: 1 }, k = (t.assembly.views ?? []).map((y) => ({ ...structuredClone(y), id: ke(), steps: y.steps.map((P) => ({ ...structuredClone(P), id: ke(), ...P.group !== void 0 ? { group: b.get(P.group) } : {}, ...P.bodies ? { bodies: P.bodies.map((N) => s.get(N)) } : {} })) }));
    e.assembly = { ...S, groups: [...S.groups ?? [], ...t.assembly.groups.map((y) => ({ ...structuredClone(y), id: b.get(y.id), members: y.members.map((P) => s.get(P)), ...y.parent !== void 0 ? { parent: b.get(y.parent) } : {} }))], ...k.length ? { views: [...S.views ?? [], ...k] } : {} };
  }
  if (t.assembly?.mates?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, mates: [...b.mates ?? [], ...hf(t.assembly.mates, s, ke)] };
  }
  if (t.instructions && (e.instructions = mf(e.instructions, t.instructions, s, ke)), r && t.assembly?.suppressed?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, suppressed: [...b.suppressed ?? [], ...t.assembly.suppressed.map((S) => s.get(S))] };
  }
  return x;
}
function Nd(e, t) {
  const n = Fn(t.position, { ...e, scale: [1, 1, 1] });
  return t.rotation.every((o) => o === 0) ? { position: n, rotation: [...e.rotation], scale: [...t.scale] } : { position: n, rotation: Hs(Td($o(e.rotation), $o(t.rotation))), scale: [...t.scale] };
}
const Td = (e, t) => {
  const n = new Array(9).fill(0);
  for (let o = 0; o < 3; o++)
    for (let r = 0; r < 3; r++)
      for (let s = 0; s < 3; s++)
        n[o * 3 + r] += e[o * 3 + s] * t[s * 3 + r];
  return n;
}, sn = (e) => e.assembly ?? { version: 1 };
function _d(e, t, n) {
  ze(e, 50);
  const o = sn(e), r = t.map(() => ke()), s = t.map((i, a) => {
    if (i.parent !== void 0 && !(i.parent >= 0 && i.parent < a))
      throw new Error("Import groups must list parents first");
    return { id: r[a], name: i.name.trim().slice(0, 160) || p("STEP assembly"), members: i.members.map((c) => n[c]), ...i.parent !== void 0 ? { parent: r[i.parent] } : {}, ...i.source ? { source: structuredClone(i.source) } : {} };
  });
  e.assembly = { ...o, groups: [...o.groups ?? [], ...s] };
}
function ja(e, t) {
  const n = e.nodes[t], o = n.kind === "instance" ? e.nodes[n.source] : n, r = ke();
  if (o.reference || n.role === "hole" || o.role === "hole")
    throw new Error(p("A hole or a reference helper cannot be kept as a tool"));
  if (Object.values(e.nodes).filter((s) => s.kind === "instance").length >= So)
    throw new Error(p`At most ${So} linked instances`);
  return ze(e, ff), e.nodes[r] = { id: r, kind: "instance", instanceVersion: 1, source: o.id, name: n.name, color: n.color, transform: { position: [...n.transform.position], rotation: [...n.transform.rotation], scale: [1, 1, 1] } }, r;
}
function rl(e, t, n) {
  if (!e.roots.includes(t)) {
    Qs(e, Object.keys(e.nodes).filter((o) => o !== t && ![...n.values()].includes(o) && Co(e, o, t)), (o) => n.get(o));
    for (const [o, r] of Object.entries(e.nodes)) {
      if (r.kind !== "exact-feature" || !Co(e, r.source, t))
        continue;
      e.nodes[o] = vo(r, (i) => n.get(i));
      const s = r.sketchId ? e.sketches?.[r.sketchId] : void 0;
      s && typeof s.plane == "object" && "face" in s.plane && (e.sketches[r.sketchId] = { ...s, plane: { ...s.plane, face: ei(s.plane.face, (i) => n.get(i)) } });
    }
  }
}
function Pd(e, t) {
  const n = [...e.roots, ...Object.keys(e.nodes).filter((s) => !e.roots.includes(s))].filter((s) => e.nodes[s]?.kind === "instance");
  if (!n.length)
    return;
  const o = new Set(e.roots), r = (s) => s.transform.scale.every((i) => i === 1);
  for (const s of n) {
    const i = e.nodes[s];
    if (i?.kind !== "instance" || o.has(i.source) && e.nodes[i.source].kind !== "instance")
      continue;
    const a = i.source, c = e.nodes[a];
    if (c) {
      const x = e.roots.filter((k) => Pt(e.nodes[k]).includes(a)), b = x.length === 1 ? e.nodes[x[0]] : void 0;
      if (!!b && r(b) && (b.kind === "exact-feature" || b.kind === "boolean" && b.inputs[0] === a && (b.operation === "subtract" || !!b.useHoleRoles && b.inputs.slice(1).every((k) => e.nodes[k].role === "hole"))) && !lu(e, b.id, s)) {
        e.nodes[s] = { ...i, source: b.id, transform: uu(i.transform, c.transform) };
        continue;
      }
    }
    const d = gc(e, s, c ? e : t, ke);
    rl(e, s, d), e.assembly?.mates?.length && (e.assembly = { ...e.assembly, mates: yc(e.assembly.mates, s, (x) => d.get(x)) });
  }
}
const ol = (e) => /\bfit\s*"/.test(e.source), ar = /* @__PURE__ */ new Map();
function bo(e) {
  if (!ol(e))
    return;
  if (ar.has(e.source))
    return ar.get(e.source);
  let t;
  try {
    t = Ht({ ...e, parameters: {} }).fits;
  } catch {
    t = void 0;
  }
  return ar.size > 64 && ar.delete(ar.keys().next().value), ar.set(e.source, t), t;
}
function Rd(e, t) {
  const n = Df(e), o = n ? bo(t) : void 0;
  if (!(!n || !o))
    for (const [r, s] of Object.entries(o)) {
      const i = hc(s);
      if (!i)
        throw new Error(p`There is no fit “${s}”; printer fits lists them.`);
      const a = t.parameters[r];
      if (a !== void 0 && a.replace(/\s+/g, " ").trim() !== Nf(Tf(n, i).value))
        throw new Error(p`${r} comes from the printer profile ${n.name} (fit “${i.name}”); change it there.`);
    }
}
function To(e = Vr(), t = {}) {
  const n = Object.freeze((t.kernels ?? []).map((u) => (Vc(u), Object.freeze({ id: u.id, package: u.package, version: u.version }))));
  let o;
  function r(u, m, f) {
    const l = u.nodes[m];
    if (l?.kind !== "exact-feature" && l?.kind !== "surface" && l?.kind !== "loft" && l?.kind !== "code")
      throw new Error(p("Select an exact feature"));
    if (!o)
      throw new Error(p("Exact display meshes can only be committed by the exact kernel."));
    const w = l.kind === "surface" ? fu(u, m) : l.kind === "loft" ? du(u, m) : l.kind === "code" ? hu(l.program) : mu(u, m);
    if (f.sourceKey !== w)
      throw new Error(p("The model changed while the exact kernel was running. Recompute the exact features again."));
    if (l.kind === "code") {
      u.version = Math.max(u.version, tr), u.nodes[m] = { ...l, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) } };
      return;
    }
    if (l.kind === "loft") {
      l.display = { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices) };
      return;
    }
    const M = f.sheet ? { sheet: !0, ...f.openEdges?.length ? { openEdges: f.openEdges.map((B) => Array.from(B)) } : {} } : {}, T = f.fit ? { fit: { maxDistance: f.fit.maxDistance, rmsDistance: f.fit.rmsDistance } } : {}, K = { ...l, display: { sourceKey: f.sourceKey, positions: Array.from(f.positions), indices: Array.from(f.indices), ...M, ...T } };
    l.kind === "exact-feature" && l.operation === "join" && (f.sheet ? K.reference = !0 : delete K.reference), u.nodes[m] = K;
  }
  let s = Xr(hn(e)), i = [], a = 0, c = "Opened", d = !1, x = !1;
  const b = [], S = [], k = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), P = (u) => {
    for (const m of [...y])
      try {
        m(u);
      } catch {
      }
  }, N = (u, m) => {
    y.size && P(va(u, m));
  }, C = () => ({ document: s, selection: Object.freeze([...i]), revision: a, canUndo: !!b.length, canRedo: !!S.length, label: c }), _ = () => {
    for (const u of [...k])
      u(C());
  }, F = () => ({ document: s, selection: [...i], label: c });
  function E(u, m, f) {
    const l = { ...s, ...s.version >= 8 && s.tracers ? { tracers: structuredClone(s.tracers) } : {}, roots: [...s.roots], ...s.joints ? { joints: structuredClone(s.joints) } : {}, ...s.parametric ? { parametric: structuredClone(s.parametric) } : {}, ...s.sketches ? { sketches: structuredClone(s.sketches) } : {}, ...s.datumPlanes ? { datumPlanes: structuredClone(s.datumPlanes) } : {}, nodes: Object.fromEntries(Object.entries(s.nodes).map(([V, re]) => [V, go(re)])) }, w = m(l);
    Pd(l, s);
    const M = Zo(l);
    Ii(l), Oi(l), (l.printers || Object.values(l.nodes).some((V) => V.kind === "code" && ol(V.program) || V.kind === "hole" && !!V.standard.printerFit)) && (l.version < Hr && ze(l, Hr), ji(l, bo)), l.printers && l.version < Di && l.printers.profiles.some((V) => Object.keys(V.fits).some((re) => hc(re)?.kind === "play")) && ze(l, Di), l.version < Ni && (l.printers?.profiles.some((V) => Object.keys(V.fits).some(Ko)) || Object.values(l.nodes).some((V) => V.kind === "hole" && !!V.standard.printerFit && Ko(V.standard.printerFit) || V.kind === "code" && Object.values(bo(V.program) ?? {}).some(Ko))) && ze(l, Ni), kd(s, l), Wl(l), (d || l.version >= 6 && l.modelSource) && (kn(l), l.version = Math.max(6, l.version), l.modelSource = { version: 1, language: "brickwright-design", source: Ti(l.modelSource?.source, l) }), l.version < As && Xl(l) && ze(l, As), l.version < ko && mc(l) && ze(l, ko), l.version < Cs && Hl(l) && ze(l, Cs), l.version < _i && Zl(l) && ze(l, _i), Jo(l);
    for (const V of M)
      yo(l, V);
    if (f && !Bt(l, f))
      throw new Error("Recorded command no longer matches the current model rules");
    for (const [V, re] of Object.entries(l.nodes)) {
      const q = s.nodes[V];
      q && Dd(re, q) && (l.nodes[V] = q);
    }
    const T = (V) => {
      const { nodes: re, ...q } = V;
      return q;
    };
    if (yn(T(l), T(s)) && Object.keys(l.nodes).length === Object.keys(s.nodes).length && Object.entries(l.nodes).every(([V, re]) => s.nodes[V] === re))
      return;
    const K = Xr(l), B = w ?? i.filter((V) => !!K.nodes[V]), Y = y.size ? va(bd(s, K, u, B, o), u) : void 0;
    b.push(F()), b.length > 100 && b.shift(), S.length = 0, s = K, i = B, c = u, a++, Y && P(Y), _();
  }
  function j(u, m, f = []) {
    E(u, (l) => {
      const w = structuredClone(l.printers ?? { profiles: [] });
      if (m(w), w.profiles.length > Pi)
        throw new Error(p`At most ${Pi} printer profiles`);
      if (w.active !== void 0 && !w.profiles.some((M) => M.id === w.active) && delete w.active, w.profiles.length ? l.printers = w : delete l.printers, f.length) {
        l.version < Hr && ze(l, Hr), ji(l, bo);
        for (const { id: M, display: T } of f)
          r(l, M, T);
      }
    });
  }
  function Z(u, m = /* @__PURE__ */ new Map(), f = []) {
    E("Edit parameters", (l) => {
      l.version === 1 && (l.version = 2), l.version < Ri && u.bindings.some((w) => ru(w.property) !== void 0) && (kn(l), l.version = Ri), l.parametric = structuredClone(u);
      for (const [w, M] of m)
        ir(l, w, { profile: M });
      if (f.length) {
        Ii(l);
        for (const { id: w, display: M } of f)
          r(l, w, M);
      }
    });
  }
  function Q(u, m) {
    if (m.throwIfAborted(), x || a !== u)
      throw new Error(p("The model changed while solving outline constraints. Apply again."));
  }
  async function H(u, m, f, l, w) {
    Q(w, l);
    const M = /* @__PURE__ */ new Map();
    for (const { sketch: T, profile: K, request: B, curves: Y, chordsSatisfied: V } of eo(u, m))
      try {
        const re = V ? K.points : await f(structuredClone(B), l);
        if (Q(w, l), !pc(B, re))
          throw new Error(p("The solved outline did not meet every constraint."));
        const q = Ql(re, K.bulges, Y), le = { ...K, points: structuredClone(re), ...q ? { bulges: q } : {} }, pe = M.get(T.id) ?? T.profile;
        M.set(T.id, pe.kind === "region" ? { ...pe, loops: pe.loops.map((ve) => ve.id === K.id ? le : ve) } : le);
      } catch (re) {
        Q(w, l);
        const q = re instanceof Error ? re.message : String(re);
        throw new Error(p`Outline “${T.name}”: ${q}`);
      }
    for (const { sketch: T, profile: K } of Ia(m))
      try {
        M.set(T.id, await eu(K, m, f, l)), Q(w, l);
      } catch (B) {
        Q(w, l);
        const Y = B instanceof Error ? B.message : String(B);
        throw new Error(p`Sketch “${T.name}”: ${Y}`);
      }
    for (const { sketch: T, profile: K } of Ca(m))
      try {
        M.set(T.id, await tu(K, m, f, l)), Q(w, l);
      } catch (B) {
        Q(w, l);
        const Y = B instanceof Error ? B.message : String(B);
        throw new Error(p`Sketch “${T.name}”: ${Y}`);
      }
    for (const T of Object.values(m.sketches ?? {})) {
      const K = M.get(T.id) ?? T.profile;
      if (!(K?.kind !== "region" || K.edgeMatches === void 0))
        try {
          const B = await nu(K, (Y) => pr(Y, m), async (Y, V) => (Q(w, V), f(Y, V)), l);
          Q(w, l), B !== K && M.set(T.id, B);
        } catch (B) {
          Q(w, l);
          const Y = B instanceof Error ? B.message : String(B);
          throw new Error(p`Outline “${T.name}”: ${Y}`);
        }
    }
    return M;
  }
  const W = /* @__PURE__ */ new WeakSet(), X = () => {
    if (s.version < 6 && Object.hasOwn(s, "modelSource"))
      throw new Error(p("Legacy modelSource data cannot be overwritten"));
    kn(s);
  };
  function ne(u, m) {
    if (X(), m.expectedRevision !== void 0 && m.expectedRevision !== a)
      throw new Error(p("The design changed while editing source. Reload or merge your draft."));
    let f = au(u, s, { regenerate: m.regenerate });
    for (const [M, T] of Object.entries(s.nodes)) {
      const K = f.nodes[M];
      if (K && s.version >= 5 && T.provenance?.some((B) => !K.provenance?.includes(B)))
        throw new Error(p("Keep source attribution on retained geometry"));
    }
    for (const M of Object.values(f.nodes))
      if (M.kind === "boolean" && M.inputs.some((T) => f.nodes[T]?.reference))
        throw new Error(p("Reference helpers cannot be combined into printable solids"));
    const l = [], w = (M) => {
      const { name: T, color: K, finish: B, looks: Y, transform: V, physics: re, provenance: q, generator: le, ...pe } = M;
      return pe;
    };
    for (const [M, T] of Object.entries(s.nodes)) {
      const K = f.nodes[M];
      if (!T.generator || !K?.generator)
        continue;
      const B = /* @__PURE__ */ new Set(), Y = (V) => {
        if (B.has(V))
          return;
        B.add(V);
        const re = s.nodes[V];
        Pt(re).forEach(Y);
      };
      Y(M);
      for (const V of B)
        if (V !== M && !Bt(s.nodes[V], f.nodes[V]))
          throw new Error(p("Edit generated construction through its recipe, or detach the generator"));
      if (!Bt(w(T), w(K)))
        throw new Error(p("Edit generated construction through its recipe, or detach the generator"));
      Bt(T.generator, K.generator) || l.push(M);
    }
    for (const [M, T] of Object.entries(f.nodes))
      T.generator && !s.nodes[M]?.generator && l.push(M);
    for (const [M, T] of Object.entries(s.nodes))
      T.generator && f.nodes[M] && !f.nodes[M].generator && f.nodes[M].physics && (f.nodes[M].physics = { ...f.nodes[M].physics, sourcePreset: void 0 });
    if (l.length) {
      if (!m.regenerate)
        throw new Error(p("Generator source edits need the shape reconstruction callback"));
      const M = { ...f };
      delete M.modelSource;
      const T = To(M);
      try {
        for (const K of l)
          T.replaceGenerated(K, m.regenerate(f.nodes[K].generator, f.nodes[K].name));
        f = structuredClone(T.state.document);
      } finally {
        T.dispose();
      }
    }
    return delete f.modelSource, f;
  }
  function ae(u, m, f) {
    if (x || a !== f)
      throw new Error(p("The design changed while editing source. Reload or merge your draft."));
    m.modelSource = { version: 1, language: "brickwright-design", source: Ti(u, m) };
    const l = Object.freeze({ document: Xr(hn(m)), revision: f });
    return W.add(l), l;
  }
  function te(u, m = {}) {
    const f = a, l = s, w = ne(u, m);
    if (Ci(w), eo(l, w).length)
      throw new Error(p("This source edit requires solving its outline constraints."));
    const M = Zo(w);
    Jo(w);
    for (const T of M)
      yo(w, T);
    return ae(u, w, f);
  }
  const ce = (u, m, f, l) => {
    if (f === void 0)
      return u.roots.push(...m), m;
    const w = u.nodes[f];
    if (!w || !u.roots.includes(f))
      throw new Error(p("Choose a top-level body for the hole"));
    if (w.reference || w.role === "hole")
      throw new Error(p("Holes cut solid bodies, not reference helpers or other holes"));
    const M = JSON.stringify(w.transform) === JSON.stringify(ct());
    if (w.kind === "boolean" && w.useHoleRoles && M && w.inputs.length + m.length <= 100)
      return w.inputs = [...w.inputs, ...m], m;
    if (u.joints?.some((B) => B.bodyA === f || B.bodyB === f))
      throw new Error(p("Detach the selected bodies’ joints before combining them"));
    const T = ke(), K = w.physics ?? an();
    return u.nodes[T] = { id: T, kind: "boolean", operation: "union", inputs: [f, ...m], useHoleRoles: !0, name: w.name, color: w.color, transform: ct(), physics: { ...K, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0 } }, w.name = ht(p`${w.name} body`, l), u.roots.splice(u.roots.indexOf(f), 1, T), m;
  }, ue = {
    get state() {
      return C();
    },
    // Labels describe the actions restored by each undo/redo, without copying geometry.
    get history() {
      return { past: b.map((u, m) => b[m + 1]?.label ?? c), future: [...S].reverse().map((u) => u.label) };
    },
    /** The model as it was `steps` Undo steps ago (1: before the last edit), read-only; undefined
     * past the start of the history. For comparisons (`diff undo <n>`); it changes nothing. */
    pastDocument(u) {
      return Number.isSafeInteger(u) && u >= 1 ? b[b.length - u]?.document : void 0;
    },
    get modelSource() {
      return s.version >= 6 && s.modelSource ? s.modelSource.source : Gl(s);
    },
    enableModelSource() {
      X(), d = !0;
    },
    /** True after `enableModelSource`: every commit keeps the model source up to date. */
    get modelSourceLive() {
      return d;
    },
    prepareModelSource: te,
    async prepareModelSourceWithOutlineSolve(u, m, f, l) {
      const w = a, M = s;
      Q(w, l);
      const T = ne(u, m);
      Ci(T);
      const K = await H(M, T, f, l, w);
      Q(w, l);
      for (const [Y, V] of K)
        T.sketches[Y] = { ...T.sketches[Y], profile: V };
      const B = Zo(T);
      Jo(T);
      for (const Y of /* @__PURE__ */ new Set([...K.keys(), ...B]))
        yo(T, Y);
      return ae(u, T, w);
    },
    applyPreparedModelSource(u) {
      if (x || !W.has(u) || u.revision !== a)
        throw new Error(p("The design changed while editing source. Reload or merge your draft."));
      const m = a;
      return E("Edit model source", (f) => (Ho(f, structuredClone(u.document)), i.filter((l) => !!f.nodes[l]))), W.delete(u), a !== m;
    },
    applyModelSource(u, m = {}) {
      return ue.applyPreparedModelSource(te(u, m));
    },
    subscribe(u) {
      return k.add(u), () => {
        k.delete(u);
      };
    },
    /** Stream accepted model actions; this transient journal is not saved in the model. */
    subscribeCommands(u) {
      return y.add(u), () => {
        y.delete(u);
      };
    },
    /** Kernels this session accepts in recorded commands. */
    get kernels() {
      return n;
    },
    /** Commits made while `run` executes contain this kernel's output; their records carry its
     * identity so replay can refuse another kernel version. The kernel must be one of `kernels`. */
    withKernel(u, m) {
      const f = n.find((w) => w.id === u.id && w.package === u.package && w.version === u.version);
      if (!f)
        throw new Error(`This session does not provide the ${u.id} kernel (${u.package} ${u.version})`);
      if (o && o !== f)
        throw new Error("Only one kernel can record an edit");
      const l = o;
      o = f;
      try {
        return m();
      } finally {
        o = l;
      }
    },
    /** Replay data through the same validation and Undo boundary used by the GUI. */
    executeCommand(u) {
      const m = typeof u == "string" ? yd(u) : Eo(u), f = a;
      if (m.kind === "undo")
        return ue.undo(), a !== f;
      if (m.kind === "redo")
        return ue.redo(), a !== f;
      if (m.kind === "select") {
        if (!m.ids.every((T) => Object.hasOwn(s.nodes, T)))
          throw new Error("Select existing objects");
        const M = !Bt(i, m.ids);
        return ue.select(m.ids), M;
      }
      const l = xd(s, m, { kernels: n }), w = () => E(m.label, (M) => (Ho(M, structuredClone(l)), [...m.selection]), l);
      return m.context?.kernel ? ue.withKernel(m.context.kernel, w) : w(), a !== f;
    },
    select(u) {
      const m = [...new Set(u)].filter((f) => Object.hasOwn(s.nodes, f));
      Bt(m, i) || (i = m, N({ version: 1, kind: "select", ids: [...i] }, i.length ? `Select ${i.length} object${i.length === 1 ? "" : "s"}` : "Clear selection"), _());
    },
    /** Record reviewed source metadata for existing geometry; no fetching or insertion. */
    attachProvenance(u, m) {
      E("Record model provenance", (f) => {
        if (!u.length || !u.every((M) => Object.hasOwn(f.nodes, M)))
          throw new Error("Select existing objects for model provenance");
        kn(f);
        const l = structuredClone(m), w = f.provenance?.records.find((M) => M.id === l.id);
        if (w && JSON.stringify(w) !== JSON.stringify(l))
          throw new Error("Source record identity already exists with different metadata");
        f.version = Math.max(f.version, 5), f.provenance = { version: 1, records: [...f.provenance?.records ?? [], ...w ? [] : [l]] };
        for (const M of u)
          f.nodes[M].provenance = [.../* @__PURE__ */ new Set([...f.nodes[M].provenance ?? [], l.id])];
      });
    },
    rename(u) {
      E("Rename design", (m) => {
        m.title = u;
      });
    },
    /** One atomic assembly edit, preserving project identity and all prior Undo.
     * A fully mutable candidate keeps extension code away from frozen snapshots. */
    editAssembly(u, m, f = {}) {
      if (f.expectedRevision !== void 0 && f.expectedRevision !== a)
        throw new Error(p("The design changed before this edit could be applied."));
      const l = structuredClone(s);
      if (m(l) !== void 0)
        throw new Error("Assembly edits must finish synchronously");
      if (l.id !== s.id)
        throw new Error("Assembly edits must keep the project identity");
      E(u, (M) => {
        Ho(M, l);
      });
    },
    /** Groups top-level bodies under a name, in one Undo step (document version 50). The bodies
     * leave any group they were in. Returns the new group's id. */
    groupBodies(u, m, f = {}) {
      const l = ke();
      return E("Group bodies", (w) => {
        const M = [...new Set(m)];
        if (!M.length || !M.every((Y) => w.roots.includes(Y)))
          throw new Error(p("Select top-level bodies to group"));
        const T = u.trim();
        if (!T || T.length > 160 || /[\u0000-\u001f]/.test(T))
          throw new Error(p("Name the group (at most 160 characters)"));
        ze(w, 50);
        const K = sn(w);
        if (f.parent !== void 0 && !K.groups?.some((Y) => Y.id === f.parent))
          throw new Error(p("The parent group does not exist"));
        const B = (K.groups ?? []).map((Y) => ({ ...Y, members: Y.members.filter((V) => !M.includes(V)) }));
        return B.push({ id: l, name: T, members: M, ...f.parent !== void 0 ? { parent: f.parent } : {} }), w.assembly = { ...K, groups: B }, M;
      }), l;
    },
    renameGroup(u, m) {
      E("Rename group", (f) => {
        const l = m.trim();
        if (!l || l.length > 160 || /[\u0000-\u001f]/.test(l))
          throw new Error(p("Name the group (at most 160 characters)"));
        const w = sn(f);
        if (!w.groups?.some((M) => M.id === u))
          throw new Error(p("The group does not exist"));
        f.assembly = { ...w, groups: w.groups.map((M) => M.id === u ? { ...M, name: l } : M) };
      });
    },
    /** Linked instances of a top-level body (document version 51), one per placement (rotation and
     * position; an instance of an instance links to its source). One Undo step; returns the ids. */
    addInstances(u, m, f = {}) {
      const l = m.map(() => ke());
      return E("Add linked instances", (w) => {
        const M = w.nodes[u];
        if (!M || !w.roots.includes(u))
          throw new Error(p("Select a top-level body to link"));
        const T = M.kind === "instance" ? w.nodes[M.source] : M;
        if (T.reference || T.role === "hole")
          throw new Error(p("Reference helpers and holes cannot have linked instances"));
        if (!m.length)
          throw new Error(p("Give at least one placement"));
        if (Object.values(w.nodes).filter((B) => B.kind === "instance").length + m.length > So)
          throw new Error(p`At most ${So} linked instances`);
        ze(w, Wi);
        const K = new Set(w.roots.map((B) => w.nodes[B].name));
        return m.forEach((B, Y) => {
          const V = ht(f.names?.[Y]?.trim() || p`${T.name} instance`, K);
          K.add(V), w.nodes[l[Y]] = { id: l[Y], kind: "instance", instanceVersion: 1, source: T.id, name: V, color: T.color, transform: { position: [...B.position], rotation: [...B.rotation], scale: [1, 1, 1] }, ...T.physics ? { physics: structuredClone(T.physics) } : {} }, w.roots.push(l[Y]);
        }), l;
      }), l;
    },
    /** Makes linked instances independent copies of their source (same shape and place), in one Undo step. */
    unlinkInstances(u) {
      E("Unlink instances", (m) => {
        const f = [...new Set(u)];
        if (!f.length || !f.every((l) => m.nodes[l]?.kind === "instance"))
          throw new Error(p("Select linked instances"));
        for (const l of f) {
          const w = gc(m, l, m, ke);
          rl(m, l, w), m.assembly?.mates?.length && (m.assembly = { ...m.assembly, mates: yc(m.assembly.mates, l, (M) => w.get(M)) });
        }
        return f;
      });
    },
    /** Replaces the mates (document version 51) and moves bodies to the placements solved for them,
     * in one Undo step. */
    setMates(u, m, f = []) {
      E(u, (l) => {
        m.length && ze(l, uf(m));
        const w = sn(l), M = { ...w };
        m.length ? M.mates = structuredClone([...m]) : delete M.mates, l.assembly = M;
        for (const { id: T, transform: K } of f) {
          if (!l.roots.includes(T))
            throw new Error(p("Object does not exist"));
          const B = { ...l.nodes[T], transform: structuredClone(K) };
          Qr(l, B), l.nodes[T] = B;
        }
      });
    },
    /** Sets the bodies the mates never move (document version 53). With none, each connected set
     * of mated bodies keeps the first body of its first mate in place, as before. Moves nothing. */
    setGroundedBodies(u) {
      E("Ground bodies", (m) => {
        const f = [...new Set(u)];
        if (f.some((M) => !m.roots.includes(M)))
          throw new Error(p("Object does not exist"));
        const l = sn(m), w = { ...l };
        f.length ? (ze(m, lf), w.grounded = f) : delete w.grounded, m.assembly = w;
      });
    },
    /** Dissolves a group: its bodies and subgroups move to its parent (or the top level). */
    ungroup(u) {
      E("Ungroup", (m) => {
        const f = sn(m), l = f.groups?.find((T) => T.id === u);
        if (!l)
          throw new Error(p("The group does not exist"));
        let w = f.groups.filter((T) => T.id !== u).map((T) => T.parent === u ? l.parent !== void 0 ? { ...T, parent: l.parent } : (({ parent: K, ...B }) => B)(T) : T);
        l.parent !== void 0 && (w = w.map((T) => T.id === l.parent ? { ...T, members: [...T.members, ...l.members] } : T));
        const M = f.views?.map((T) => ({ ...T, steps: T.steps.flatMap((K) => {
          if (K.group !== u)
            return [K];
          const B = cf(f, u);
          return B.length ? [{ id: K.id, bodies: B, direction: K.direction, distance: K.distance }] : [];
        }) }));
        m.assembly = { ...f, groups: w, ...M ? { views: M } : {} };
      });
    },
    /** Adds an exploded view, or replaces the one with the same id. */
    setExplodedView(u) {
      E("Edit exploded view", (m) => {
        ze(m, 50);
        const f = sn(m), l = f.views ?? [], w = structuredClone(u);
        m.assembly = { ...f, views: l.some((M) => M.id === u.id) ? l.map((M) => M.id === u.id ? w : M) : [...l, w] };
      });
    },
    removeExplodedView(u) {
      E("Remove exploded view", (m) => {
        const f = sn(m);
        if (!f.views?.some((l) => l.id === u))
          throw new Error(p("The exploded view does not exist"));
        m.assembly = { ...f, views: f.views.filter((l) => l.id !== u) };
      });
    },
    /** Leaves top-level bodies out of the model (or puts them back), in one Undo step. */
    setSuppressed(u, m) {
      E(m ? "Suppress bodies" : "Unsuppress bodies", (f) => {
        const l = [...new Set(u)];
        if (!l.length || !l.every((K) => f.roots.includes(K)))
          throw new Error(p("Select top-level bodies"));
        m && ze(f, 50);
        const w = sn(f), M = new Set(w.suppressed ?? []);
        for (const K of l)
          m ? M.add(K) : M.delete(K);
        if (m && f.roots.every((K) => M.has(K)))
          throw new Error(p("At least one body must stay in the model"));
        const T = { ...w };
        M.size ? T.suppressed = f.roots.filter((K) => M.has(K)) : delete T.suppressed, f.assembly = T;
      });
    },
    /** Saves the current parameters and suppression as a named configuration (replacing one of
     * that name), and makes it the active one. Returns its id. */
    saveConfiguration(u) {
      let m = ke();
      return E("Save configuration", (f) => {
        ze(f, 50);
        const l = sn(f), w = l.configurations?.find((T) => T.name === u.trim());
        w && (m = w.id);
        const M = af(f, u, m);
        if (!w && (l.configurations?.length ?? 0) >= 64)
          throw new Error(p("At most 64 configurations"));
        f.assembly = { ...l, configurations: w ? l.configurations.map((T) => T.id === m ? M : T) : [...l.configurations ?? [], M], active: m };
      }), m;
    },
    /** Switches to a configuration: its parameter values and suppressed bodies, in one Undo step. */
    useConfiguration(u) {
      const m = s.assembly?.configurations?.find((f) => f.id === u || f.name === u);
      if (!m)
        throw new Error(p`Unknown configuration: ${u}`);
      if (eo(s, { ...s, parametric: s.parametric ? { ...s.parametric, parameters: Object.fromEntries(Object.entries(s.parametric.parameters).map(([f, l]) => [f, m.parameters[f] !== void 0 ? { ...l, expression: m.parameters[f] } : l])) } : void 0 }).length)
        throw new Error(p("This configuration changes parameters that drive constrained outlines; apply it from the Parameters panel."));
      E("Use configuration", (f) => {
        sf(f, m);
      });
    },
    removeConfiguration(u) {
      E("Remove configuration", (m) => {
        const f = sn(m), l = f.configurations?.find((M) => M.id === u || M.name === u);
        if (!l)
          throw new Error(p`Unknown configuration: ${u}`);
        const w = { ...f, configurations: f.configurations.filter((M) => M !== l) };
        w.active === l.id && delete w.active, m.assembly = w;
      });
    },
    /** `newSheetId`: the id of a new sheet (a replayed `drawing new`); otherwise a fresh one. */
    saveDrawingSheet(u, m, f) {
      const l = m ?? f ?? ke();
      return E(m ? "Edit drawing sheet" : "Add drawing sheet", (w) => {
        const M = ia(u.source), T = ia(u.source) ? void 0 : aa(w, u.source);
        if (M ? !Qu(w) : !T)
          throw new Error(p("Choose an available drawing source."));
        const K = w.drawings ?? [];
        if (m && !K.some((z) => z.id === l))
          throw new Error(p("Drawing sheet does not exist."));
        if (!m && K.some((z) => z.id === l))
          throw new Error(p`A drawing sheet with id ${l} exists.`);
        const B = { ...structuredClone(u), id: l }, Y = B.annotations?.filter((z) => [z.from, z.to].some((de) => ca(de) || la(de))) ?? [], V = Y.filter((z) => z.sketchId === T?.sketch.id), re = B.dimensionSets?.filter((z) => z.sketchId === T?.sketch.id && [z.origin, ...z.anchors].some(ca)) ?? [];
        if (T && (V.length || re.length)) {
          const z = ua(T.sketch.profile, ke);
          for (const de of V)
            de.from = z.get(de.from) ?? de.from, de.to && (de.to = z.get(de.to) ?? de.to);
          for (const de of re)
            de.origin = z.get(de.origin) ?? de.origin, de.anchors = de.anchors.map((U) => z.get(U) ?? U);
        }
        const q = /* @__PURE__ */ new Map(), le = (Array.isArray(B.distanceDimensions) ? B.distanceDimensions : []).flatMap((z) => [z?.from, z?.to]).flatMap((z) => z && "curve" in z ? [{ bodyId: z.bodyId, source: z.curve }] : []);
        for (const z of [...Array.isArray(B.curveDimensions) ? B.curveDimensions : [], ...le]) {
          const de = z?.source;
          if (!de || de === "cylinder" || fa(de) || !la(de.anchor))
            continue;
          const U = aa(w, { ...de, featureId: z.bodyId });
          if (!U)
            continue;
          let fe = q.get(de.sketchId);
          fe || (fe = ua(U.sketch.profile, ke), q.set(de.sketchId, fe)), de.anchor = fe.get(de.anchor) ?? de.anchor;
        }
        const pe = B.annotations?.some((z) => z.kind === "aligned"), ve = B.annotations?.some((z) => z.kind === "radius" || z.kind === "arc-length"), Ie = B.explode !== void 0 ? 50 : B.exactEdges !== void 0 || B.autoDimensions !== void 0 ? ef : B.titleBlock !== void 0 ? 29 : M ? B.curveDimensions !== void 0 ? 27 : B.section?.additionalJogs !== void 0 ? 26 : B.edgeDimensions !== void 0 ? 25 : B.section?.jog !== void 0 ? 24 : B.section !== void 0 ? 23 : B.partsList === void 0 ? 21 : 22 : ve ? 20 : pe ? 19 : Y.length ? 18 : B.section?.jog !== void 0 ? 17 : B.annotations !== void 0 ? 11 : B.section ? 10 : 9, L = B.dimensionSets !== void 0 ? tf : B.zones !== void 0 ? nf : B.datums !== void 0 || B.tolerances !== void 0 ? rf : Ie;
        w.version < L && (w.version = L), (B.distanceDimensions !== void 0 || Array.isArray(B.edgeDimensions) && B.edgeDimensions.some((z) => z?.faces !== void 0) || Array.isArray(B.curveDimensions) && B.curveDimensions.some((z) => z?.source && fa(z.source))) && w.version < da && (w.version = da), of(B) && w.version < ha && (w.version = ha), B.bendTable !== void 0 && w.version < ma && (w.version = ma), w.drawings = m ? K.map((z) => z.id === l ? B : z) : [...K, B];
      }), l;
    },
    removeDrawingSheet(u) {
      E("Remove drawing sheet", (m) => {
        if (!m.drawings?.some((f) => f.id === u))
          throw new Error(p("Drawing sheet does not exist."));
        m.drawings = m.drawings.filter((f) => f.id !== u);
      });
    },
    setParametric(u, m) {
      if (eo(s, { ...s, parametric: u }).length || Ca({ ...s, parametric: u }).length || Ia({ ...s, parametric: u }).length)
        throw new Error(p("This parameter edit requires solving its outline constraints."));
      Z(u, /* @__PURE__ */ new Map(), m);
    },
    async setParametricWithOutlineSolve(u, m, f) {
      const l = a, w = structuredClone(u), M = await H(s, { ...s, parametric: w }, m, f, l);
      Q(l, f), Z(w, M);
    },
    /** Cubes become Boxes of the same size, whose edges are independent. */
    unlinkCubes(u = i) {
      E("Release cube edges", (m) => {
        const f = u.filter((l) => m.nodes[l] && sa(m.nodes[l]));
        if (!f.length)
          throw new Error(p("Select a Cube"));
        for (const l of f) {
          on(m, l);
          const w = m.nodes[l];
          delete w.generator, w.physics && (w.physics = { ...w.physics, sourcePreset: void 0 });
        }
      });
    },
    detachGenerator(u) {
      E("Detach shape generator", (m) => {
        if (!m.nodes[u]?.generator)
          throw new Error(p("No generator to detach"));
        if (sa(m.nodes[u]))
          throw new Error(p("Cube edges are linked; use a Box for independent dimensions"));
        delete m.nodes[u].generator, m.nodes[u].physics && (m.nodes[u].physics = { ...m.nodes[u].physics, sourcePreset: void 0 });
      });
    },
    replaceGenerated(u, m, f = {}) {
      const l = hn(m);
      if (l.roots.length !== 1 || l.joints?.length || l.parametric || l.sketches || l.version >= 5 && l.provenance)
        throw new Error(p("Expected one generated body"));
      E(f.label ?? "Edit shape parameters", (w) => {
        w.version >= 5 && kn(l);
        const M = w.nodes[u];
        if (!M)
          throw new Error(p("Object does not exist"));
        if (f.resetScale && w.parametric?.bindings.some((q) => q.nodeId === u && ["scaleX", "scaleY", "scaleZ"].includes(q.property)))
          throw new Error(p("Detach driving scale expressions before rebuilding"));
        if (f.resetScale) {
          const q = /* @__PURE__ */ new Set(), le = (pe) => {
            if (!q.has(pe)) {
              q.add(pe);
              for (const ve of Object.values(w.nodes))
                if (Pt(ve).includes(pe)) {
                  if (ve.transform.scale.some((Ie) => Math.abs(Ie - 1) > 1e-9))
                    throw new Error(p("Reset parent scaling before rebuilding this body"));
                  le(ve.id);
                }
            }
          };
          le(u);
        }
        const T = /* @__PURE__ */ new Set(), K = (q) => {
          if (T.has(q))
            return;
          T.add(q);
          const le = w.nodes[q];
          Pt(le).forEach(K);
        };
        if (K(u), w.parametric?.bindings.some((q) => T.has(q.nodeId) && q.nodeId !== u))
          throw new Error(p("Detach driving expressions on the construction operands before regenerating"));
        const B = (q, le = /* @__PURE__ */ new Set()) => {
          if (q === u)
            return !0;
          if (le.has(q))
            return !1;
          le.add(q);
          const pe = w.nodes[q];
          return Pt(pe).some((ve) => B(ve, le));
        };
        if (w.joints?.some((q) => B(q.bodyA) || B(q.bodyB)))
          throw new Error(p("Detach joints before regenerating their bodies"));
        const Y = new Map(Object.keys(l.nodes).map((q) => [q, q === l.roots[0] ? u : ke()]));
        for (const [q, le] of Object.entries(l.nodes)) {
          const pe = go(le);
          pe.id = Y.get(q), pe.kind === "boolean" && (pe.inputs = pe.inputs.map((ve) => Y.get(ve))), (pe.kind === "mirror" || pe.kind === "split" || pe.kind === "rib" || pe.kind === "pattern" || pe.kind === "exact-feature") && (pe.source = Y.get(pe.source)), pe.kind === "exact-feature" && Object.assign(pe, vo(pe, (ve) => Y.get(ve))), w.nodes[pe.id] = pe;
        }
        const V = w.version >= 5 ? [...new Set([...T].flatMap((q) => s.nodes[q]?.provenance ?? []))] : [];
        w.version < 5 && Object.hasOwn(M, "provenance") && (w.nodes[u].provenance = structuredClone(M.provenance));
        const re = w.nodes[u];
        return V.length && (re.provenance = V), re.name = M.name, re.color = M.color, M.finish && (re.finish = M.finish), M.role && (re.role = M.role), re.transform = structuredClone(M.transform), f.resetScale && (re.transform.scale = [1, 1, 1]), M.physics && re.physics && (re.physics = { ...re.physics, densityKgM3: M.physics.densityKgM3, friction: M.physics.friction, restitution: M.physics.restitution, motion: M.physics.motion }), w.version === 1 && (w.version = 2), nr(w), [u];
      });
    },
    /** Convert a Z-prismatic imported triangle mesh into an editable sketch + extrusion solid in one Undo step (PLAN.md P44d). */
    convertMeshToSolid(u) {
      const m = ke();
      return E("Convert mesh to solid", (f) => {
        const l = f.nodes[u];
        if (!l || l.kind !== "mesh" || l.surface || !f.roots.includes(u))
          throw new Error(p("Select one imported triangle mesh body to convert."));
        if (f.joints?.some((Y) => Y.bodyA === u || Y.bodyB === u))
          throw new Error(p("Detach this body’s joints before converting it."));
        const w = $d(l.positions, l.indices), M = ke(), T = ke();
        ze(f, w.holes.length ? 32 : 12), f.sketches ?? (f.sketches = {}), f.sketches[M] = {
          version: 1,
          id: M,
          name: p`${l.name} profile`,
          plane: "XY",
          profile: w.holes.length ? { kind: "region", id: T, loops: [{ kind: "outline", id: ke(), points: w.outer.map((Y) => [Y[0], Y[1]]) }, ...w.holes.map((Y) => ({ kind: "outline", id: ke(), points: Y.map((V) => [V[0], V[1]]) }))] } : { kind: "outline", id: T, points: w.outer.map((Y) => [Y[0], Y[1]]) }
        };
        const K = structuredClone(l.transform);
        if (Math.abs(w.zMin) > 1e-9) {
          const [Y, V, re] = K.rotation.map((z) => z * Math.PI / 180), q = w.zMin * K.scale[2], le = -q * Math.sin(Y), pe = q * Math.cos(Y), ve = pe * Math.sin(V), Ie = pe * Math.cos(V), L = ve * Math.cos(re) - le * Math.sin(re), R = ve * Math.sin(re) + le * Math.cos(re);
          K.position = [K.position[0] + L, K.position[1] + R, K.position[2] + Ie];
        }
        f.nodes[m] = {
          id: m,
          kind: "extrusion",
          featureVersion: 1,
          sketchId: M,
          distance: w.height,
          symmetric: !1,
          name: l.name,
          color: l.color,
          transform: K,
          ...l.physics ? { physics: structuredClone(l.physics) } : {}
        };
        const B = f.roots.indexOf(u);
        return f.roots.splice(B, 1, m), delete f.nodes[u], [m];
      }), m;
    },
    addCode(u, m = "Code object", f = {}) {
      const l = ke();
      return E("Add code object", (w) => {
        const M = Ht(u), T = M.usesExactPostOp ? tr : M.usesSmoothLoft ? 43 : M.usesLoft && u.version === 2 ? 42 : 4;
        return w.version = Math.max(w.version, T), w.nodes[l] = { id: l, kind: "code", program: structuredClone(u), name: ht(m, new Set(w.roots.map((K) => w.nodes[K].name))), color: "#76b7ce", transform: f.transform ? structuredClone(f.transform) : { ...ct(), position: f.position ?? [0, 0, 0] } }, f.cutter ? (w.nodes[l] = { ...w.nodes[l], color: "#7d8794", role: "hole" }, ce(w, [l], f.cutter.target, new Set(Object.values(w.nodes).map((K) => K.name)))) : (w.roots.push(l), [l]);
      }), l;
    },
    /** `above`: exact features built on the object, computed again for the new program, in the same Undo step. */
    updateCode(u, m, f = []) {
      E("Edit code object", (l) => {
        Rd(l, m);
        const w = l.nodes[u];
        if (w?.kind !== "code")
          throw new Error(p("Select a code object"));
        on(l, u), Ht(m).usesExactPostOp && (l.version = Math.max(l.version, tr));
        const T = { ...w, program: structuredClone(m) };
        "display" in T && !Bt(w.program, m) && delete T.display, w.program.source !== m.source && delete T.sweep, Qr(l, T), T.physics && !Bt(w.program, m) && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), l.nodes[u] = T;
        for (const { id: K, display: B } of f)
          r(l, K, B);
      });
    },
    /** Rebuild the revision-1 (triangulated) lofts of these code objects, or of every code object,
     * as ruled surfaces (CAD Script revision 2): one Undo step that changes their geometry. */
    upgradeLofts(u) {
      let m = [];
      return E("Upgrade lofts to ruled surfaces", (f) => {
        const l = u ? [...new Set(u)] : Object.keys(f.nodes);
        if (u && l.some((w) => f.nodes[w]?.kind !== "code"))
          throw new Error(p("Select a code object"));
        if (m = l.filter((w) => {
          const M = f.nodes[w];
          return M.kind === "code" && Xc(M.program);
        }), !m.length)
          throw new Error(p("No triangulated lofts to upgrade"));
        for (const w of m) {
          on(f, w);
          const M = f.nodes[w], T = { ...M, program: { ...structuredClone(M.program), version: 2 } };
          T.physics && (T.physics = { ...T.physics }, delete T.physics.collisionAssembly), f.nodes[w] = T;
        }
      }), m;
    },
    /** A pipe or sweep that follows its sketches (document version 98). */
    addSweep(u, m, f = []) {
      const l = ke();
      return E("Add sweep", (w) => {
        ze(w, bc);
        const M = [];
        for (const T of [u.path, ...f]) {
          const K = M.length ? ke() : l, B = oa({ ...u, path: T }), Y = Zu(w, B);
          M.push(K), w.nodes[K] = { id: K, kind: "code", program: { version: Y.version, language: "brickwright-cad-script", parameters: {}, source: Y.source }, sweep: B, name: ht(m ?? (B.profile === void 0 ? p("Pipe") : p("Sweep")), new Set(w.roots.map((V) => w.nodes[V].name))), color: "#76b7ce", transform: ct() }, w.roots.push(K);
        }
        return M;
      }), l;
    },
    editSweep(u, m, f) {
      E("Edit sweep", (l) => {
        const w = l.nodes[u];
        if (w?.kind !== "code" || !w.sweep)
          throw new Error(p("Select a pipe or sweep that follows a line"));
        on(l, u), l.nodes[u] = { ...w, sweep: oa(m), ...f ? { name: f } : {} };
      });
    },
    addDatumPlane(u) {
      const m = ke();
      return E("Add datum plane", (f) => {
        f.version = Math.max(f.version, tr), f.datumPlanes ?? (f.datumPlanes = {});
        const l = new Set(Object.values(f.datumPlanes).map((M) => M.name)), w = {
          version: 1,
          id: m,
          name: ht(u.name?.trim() || `${u.base} datum`, l),
          base: u.base,
          offset: u.offset ?? 0,
          ...u.angleX !== void 0 && u.angleX !== 0 ? { angleX: u.angleX } : {},
          ...u.angleY !== void 0 && u.angleY !== 0 ? { angleY: u.angleY } : {},
          ...u.angleZ !== void 0 && u.angleZ !== 0 ? { angleZ: u.angleZ } : {}
        };
        f.datumPlanes[m] = w;
      }), m;
    },
    updateDatumPlane(u, m) {
      E("Edit datum plane", (f) => {
        const l = f.datumPlanes?.[u];
        if (!l)
          throw new Error(p`Datum plane not found: ${u}`);
        f.datumPlanes[u] = { ...l, ...m };
      });
    },
    deleteDatumPlane(u) {
      E("Delete datum plane", (m) => {
        if (!m.datumPlanes?.[u])
          throw new Error(p`Datum plane not found: ${u}`);
        const f = Object.values(m.sketches ?? {}).find((l) => Yo(l.plane) && l.plane.datum === u);
        if (f)
          throw new Error(p`Datum plane is used by sketch ${f.name}.`);
        delete m.datumPlanes[u], Object.keys(m.datumPlanes).length || delete m.datumPlanes;
      });
    },
    /** `above`: the exact features that follow from it, computed already, in the same Undo step. */
    setFeatureSuppressed(u, m, f = []) {
      E(m ? "Suppress feature step" : "Unsuppress feature step", (l) => {
        const w = l.nodes[u];
        if (!Hc(w))
          throw new Error(p("Only single-input feature steps (mirror, pattern, split, exact feature) can be suppressed."));
        if (m)
          l.version = Math.max(l.version, Hu), l.nodes[u] = { ...w, suppressed: !0 };
        else {
          const M = { ...w };
          delete M.suppressed, l.nodes[u] = M;
        }
        for (const M of Ao(l, u)) {
          const T = l.nodes[M];
          if (T?.kind === "exact-feature" && "display" in T) {
            const K = { ...T };
            delete K.display, l.nodes[M] = K;
          }
        }
        for (const M of f)
          r(l, M.id, M.display);
      });
    },
    reorderFeatureStep(u, m) {
      E(m === "earlier" ? "Move feature step earlier" : "Move feature step later", (f) => {
        Object.assign(f, Ad(f, u, m));
      });
    },
    /** Move a step to place `to` of its body's steps (0 is the base) in one Undo step; `above` as with setFeatureSuppressed. */
    moveFeatureStep(u, m, f = []) {
      E(m < (si(s, u)?.from ?? 0) ? "Move feature step earlier" : "Move feature step later", (l) => {
        Object.assign(l, Zc(l, u, m));
        for (const w of f)
          r(l, w.id, w.display);
      });
    },
    /** The parts of a line laid onto a body, new or anew, and those that are gone, in one Undo step. */
    saveCurves(u, m = []) {
      const f = u.map((l) => l.id ?? ke());
      return E(u.some((l) => l.id) || m.length ? "Edit sketch" : "Add sketch", (l) => {
        l.sketches ?? (l.sketches = {}), u.forEach(({ id: w, profile: M, name: T, plane: K }, B) => {
          w ? ir(l, w, { profile: M, name: T, plane: K }) : (_n(l, M), l.sketches[f[B]] = { version: 1, id: f[B], name: T, plane: K, profile: structuredClone(M) });
        });
        for (const w of m) {
          const M = Object.values(l.nodes).find((T) => _r(T).includes(w));
          if (M)
            throw new Error(p`${M.name} follows “${l.sketches[w].name}”, a part of the line that is no longer on the body. Delete it first.`);
          delete l.sketches[w];
        }
      }), f;
    },
    addSketch(u, m = {}) {
      const f = ke();
      return E("Add sketch", (l) => {
        _n(l, u), l.sketches ?? (l.sketches = {}), Yo(m.plane) && (l.version = Math.max(l.version, tr));
        const w = m.artworkSourceId === void 0 ? {} : { artworkSourceId: m.artworkSourceId };
        m.artworkProfile !== void 0 && l.version < 40 ? l.version = 40 : m.artworkSourceId !== void 0 && l.version < 39 && (l.version = 39), l.sketches[f] = {
          version: 1,
          id: f,
          name: m.name ?? "Sketch",
          plane: m.plane ?? "XY",
          profile: structuredClone(u),
          ...w,
          ...m.artworkProfile === void 0 ? {} : { artworkProfile: structuredClone(m.artworkProfile) }
        };
      }), f;
    },
    extrudeSketch(u, m = {}) {
      const f = ke();
      return E("Extrude sketch", (l) => (l.version = Math.max(l.version, 3), l.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: u, distance: m.distance ?? 10, symmetric: m.symmetric ?? !1, name: ht(p("Extrusion"), new Set(l.roots.map((w) => l.nodes[w].name))), color: "#eea52b", transform: ct() }, l.roots.push(f), [f])), f;
    },
    addSketchExtrusion(u, m = {}) {
      const f = ke(), l = ke();
      return E("Add sketch extrusion", (w) => (_n(w, u), Yo(m.plane) && (w.version = Math.max(w.version, tr)), w.sketches ?? (w.sketches = {}), w.sketches[f] = { version: 1, id: f, name: m.name ?? "Sketch", plane: m.plane ?? "XY", profile: structuredClone(u) }, w.nodes[l] = { id: l, kind: "extrusion", featureVersion: 1, sketchId: f, distance: m.distance ?? 10, symmetric: m.symmetric ?? !1, name: ht(p("Extrusion"), new Set(w.roots.map((M) => w.nodes[M].name))), color: "#eea52b", transform: { ...ct(), position: m.position ?? [0, 0, 0] } }, w.roots.push(l), [l])), l;
    },
    revolveSketch(u, m) {
      const f = ke();
      return E("Revolve sketch", (l) => Aa(l, f, u, m, m.position ?? [0, 0, 0])), f;
    },
    addSketchRevolution(u, m) {
      const f = ke(), l = ke();
      return E("Revolve sketch", (w) => (_n(w, u), w.sketches ?? (w.sketches = {}), w.sketches[l] = { version: 1, id: l, name: m.name, plane: m.plane, profile: structuredClone(u) }, Aa(w, f, l, m, m.position ?? [0, 0, 0]))), f;
    },
    editRevolution(u, m) {
      E("Edit sketch revolution", (f) => {
        const l = f.nodes[u];
        if (l?.kind !== "revolution")
          throw new Error(p("Object is not a revolution"));
        on(f, u), m.sketch && ir(f, l.sketchId, m.sketch), l.angle = m.angle, m.axisOffset === void 0 ? delete l.axisOffset : l.axisOffset = m.axisOffset;
      });
    },
    closeSketchPath(u, m, f) {
      E("Close sketch path", (l) => {
        const w = l.sketches?.[u];
        if (w?.profile.kind !== "path" || w.profile.id !== m.id)
          throw new Error(p("Select an open sketch path"));
        Wu({ ...w, ...f, profile: m }, l);
        const M = Xu(m, l);
        l.sketches[u] = { ...w, name: f.name, plane: f.plane, profile: M };
      });
    },
    removeSketchPath(u) {
      E("Delete sketch path", (m) => {
        if (!m.sketches?.[u] || !Gu(m.sketches[u].profile))
          throw new Error(p("Select an open sketch path"));
        const f = Object.values(m.nodes).find((M) => M.kind === "code" && _r(M).includes(u));
        if (f)
          throw new Error(p`${f.name} follows this line. Delete it first.`);
        const l = Object.values(m.nodes).find((M) => M.kind === "rib" && M.sketchId === u);
        if (l)
          throw new Error(p`${l.name} follows this line. Delete the rib first.`);
        const w = Object.values(m.nodes).find((M) => M.kind === "loft" && _r(M).includes(u));
        if (w)
          throw new Error(p`${w.name} follows this line. Delete the loft first.`);
        delete m.sketches[u];
      });
    },
    updateSketch(u, m) {
      E("Edit sketch", (f) => {
        ir(f, u, m);
      });
    },
    editExtrusion(u, m) {
      E("Edit sketch extrusion", (f) => {
        const l = f.nodes[u];
        if (l?.kind !== "extrusion")
          throw new Error(p("Object is not an extrusion"));
        on(f, u), m.sketch && ir(f, l.sketchId, m.sketch), l.distance = m.distance, l.symmetric = m.symmetric;
      });
    },
    mirrorBody(u, m) {
      const f = ke();
      return E("Mirror body", (l) => rr(l, f, { kind: "mirror", source: u, plane: m.plane, offset: m.offset })), f;
    },
    editMirror(u, m) {
      E("Edit mirror", (f) => {
        const l = f.nodes[u];
        if (l?.kind !== "mirror")
          throw new Error(p("Select a mirrored body"));
        or(f, u, l.kind), l.plane = m.plane, l.offset = m.offset;
      });
    },
    /** Split a top-level body at the plane `dot(point, n) = offset` (n the normalised `normal`,
     * world millimetres) into split nodes on the same source (document version 49), in one Undo
     * step: `both` (the default) replaces the body with its two sides, `positive` or `negative`
     * keeps one. Returns the new body ids, positive side first. */
    splitBody(u, m) {
      const f = !m.keep || m.keep === "both" ? ["positive", "negative"] : [m.keep], l = f.map(() => ke());
      return E("Split body", (w) => {
        const M = w.nodes[u], T = w.roots.indexOf(u);
        if (T < 0 || !M || M.reference)
          throw new Error(p("Select one top-level body to split"));
        if (M.role === "hole")
          throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        if (w.joints?.some((Y) => Y.bodyA === u || Y.bodyB === u))
          throw new Error(p("Detach this body’s joints before splitting it"));
        if (w.tracers?.some((Y) => Y.bodyId === u))
          throw new Error(p("Remove this body’s motion tracers before splitting it"));
        if (!(Math.hypot(...m.normal) > 1e-9) || !m.normal.every(Number.isFinite))
          throw new Error(p("The split plane needs a non-zero normal"));
        ze(w, qu);
        const K = new Set(w.roots.map((Y) => w.nodes[Y].name)), B = M.physics;
        return f.forEach((Y, V) => {
          const re = ht(Yu(M.name, Y), K);
          K.add(re), w.nodes[l[V]] = {
            id: l[V],
            kind: "split",
            splitVersion: 1,
            source: u,
            normal: [...m.normal],
            offset: m.offset,
            side: Y,
            name: re,
            color: M.color,
            transform: ct(),
            ...B ? { physics: { version: 1, motion: B.motion, densityKgM3: B.densityKgM3, friction: B.friction, restitution: B.restitution, intent: "rigid", ...B.material ? { material: B.material } : {} } } : {}
          };
        }), w.roots.splice(T, 1, ...l), l;
      }), l;
    },
    /** Split a top-level body by another one (document version 101 when the tool stays): what lies `outside` the tool, what
     * lies `inside` it, or both, in one Undo step. Every part follows later edits of the body and of the tool's shape. */
    splitByBody(u, m, f = {}) {
      const l = !f.keep || f.keep === "both" ? ["outside", "inside"] : [f.keep], w = l.map(() => ke());
      return E("Split body", (M) => {
        const T = M.nodes[u], K = M.roots.indexOf(u);
        if (u === m || K < 0 || !M.roots.includes(m) || T.reference || M.nodes[m].reference)
          throw new Error(p("Select the body to split, then the body that cuts it"));
        if (T.role === "hole" || M.nodes[m].role === "hole")
          throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        if (T.kind === "instance")
          throw new Error(p("Unlink this instance before splitting it"));
        const B = f.keepTool ? [u] : [u, m];
        if (M.joints?.some((re) => B.includes(re.bodyA) || B.includes(re.bodyB)))
          throw new Error(p("Detach this body’s joints before splitting it"));
        if (M.tracers?.some((re) => B.includes(re.bodyId)))
          throw new Error(p("Remove this body’s motion tracers before splitting it"));
        const Y = new Set(M.roots.map((re) => M.nodes[re].name)), V = T.physics;
        return l.forEach((re, q) => {
          const le = ht(re === "outside" ? p`${T.name} (outside)` : p`${T.name} (inside)`, Y);
          Y.add(le);
          const pe = f.keepTool || M.nodes[m].kind === "instance";
          M.nodes[w[q]] = {
            id: w[q],
            kind: "boolean",
            operation: re === "outside" ? "subtract" : "intersect",
            inputs: [u, pe ? ja(M, m) : m],
            name: le,
            color: T.color,
            transform: ct(),
            ...V ? { physics: { version: 1, motion: V.motion, densityKgM3: V.densityKgM3, friction: V.friction, restitution: V.restitution, intent: "rigid", ...V.material ? { material: V.material } : {} } } : {}
          };
        }), M.roots.splice(K, 1, ...w), f.keepTool || (M.roots = M.roots.filter((re) => re !== m), nr(M)), w;
      }), w;
    },
    /** Move a split's plane. The other side of the same split (a split node on the same source
     * with the same plane) moves with it, so the two halves stay complementary. */
    editSplit(u, m) {
      E("Edit split", (f) => {
        const l = f.nodes[u];
        if (l?.kind !== "split")
          throw new Error(p("Select a split body"));
        if (!(Math.hypot(...m.normal) > 1e-9) || !m.normal.every(Number.isFinite))
          throw new Error(p("The split plane needs a non-zero normal"));
        const w = (T) => T.kind === "split" && T.source === l.source && T.offset === l.offset && T.normal.every((K, B) => K === l.normal[B]), M = Object.values(f.nodes).filter(w);
        for (const T of M) {
          or(f, T.id, "split");
          const K = f.nodes[T.id];
          K.normal = [...m.normal], K.offset = m.offset;
        }
      });
    },
    /** A wall along an open sketch line, joined to the body it runs through (rib-feature.ts, document version 91). The body keeps its name. */
    addRib(u, m, f) {
      const l = ke();
      return E("Add rib", (w) => {
        if (w.nodes[u]?.role === "hole")
          throw new Error(p("Select one top-level body for the rib"));
        const M = rr(w, l, { kind: "rib", ribVersion: 1, source: u, ...ra(m) });
        return w.nodes[l].name = f ?? w.nodes[u].name, M;
      }), l;
    },
    editRib(u, m) {
      E("Edit rib", (f) => {
        const l = f.nodes[u];
        if (l?.kind !== "rib")
          throw new Error(p("Select a body with a rib"));
        or(f, u, l.kind), delete l.draft, Object.assign(l, ra(m));
      });
    },
    patternBody(u, m) {
      const f = ke();
      return E("Pattern body", (l) => rr(l, f, { kind: "pattern", source: u, pattern: structuredClone(m) })), f;
    },
    editPattern(u, m) {
      E("Edit pattern", (f) => {
        const l = f.nodes[u];
        if (l?.kind !== "pattern")
          throw new Error(p("Select a patterned body"));
        or(f, u, l.kind), l.pattern = structuredClone(m);
      });
    },
    /** Exact fillet, chamfer, shell or draft of top-level bodies, in one Undo step (document version 41).
     * A `display` mesh is accepted only inside `withKernel` and only for the current model. */
    addExactFeatures(u) {
      if (!u.length)
        throw new Error(p("Select a top-level body for the exact feature"));
      const m = u.map((w) => w.id ?? ke()), l = new Set(u.map((w) => w.settings.operation)).size === 1 ? u[0].settings.operation : void 0;
      return E(l === "fillet" ? "Fillet body" : l === "chamfer" ? "Chamfer body" : l === "shell" ? "Shell body" : l === "draft" ? "Draft body" : l === "sheet" ? "Make sheet metal" : l === "flange" ? "Add flange" : l === "bend" ? "Bend sheet" : l === "cutout" ? "Cut sheet" : l === "extrude" ? "Extrude on face" : l === "cut" ? "Cut into face" : "Add exact features", (w) => (u.forEach((M, T) => {
        if (Object.hasOwn(w.nodes, m[T]))
          throw new Error(p("Object identity already exists"));
        rr(w, m[T], { kind: "exact-feature", featureVersion: 1, source: M.source, ...sr(M.settings) }), M.display && r(w, m[T], M.display);
      }), m)), m;
    },
    /** Insert a new exact feature before `targetId` in one Undo step (P19, no new document version). */
    insertExactFeatureBefore(u, m, f = []) {
      const l = m.id ?? ke();
      let w = [];
      return E("Insert exact feature before step", (M) => {
        if (Object.hasOwn(M.nodes, l))
          throw new Error(p("Object identity already exists"));
        const T = M.nodes[u];
        if (!T)
          throw new Error(p`Step not found: ${u}`);
        ze(M, Ls(m.settings));
        const K = vd(M, u, (Y) => {
          const V = M.nodes[Y], re = new Set(Object.values(M.nodes).map((q) => q.name));
          return {
            kind: "exact-feature",
            featureVersion: 1,
            id: l,
            source: Y,
            ...sr(m.settings),
            name: ht(Rs(m.settings.operation, V?.name ?? T.name), re),
            color: V?.color ?? T.color,
            transform: ct()
          };
        });
        M.nodes = K.document.nodes, M.roots = K.document.roots, w = K.downstream, m.display && r(M, l, m.display);
        for (const Y of f)
          r(M, Y.id, Y.display);
        const B = new Set(f.map((Y) => Y.id));
        for (const Y of w) {
          const V = M.nodes[Y];
          V?.kind === "exact-feature" && !B.has(Y) && delete V.display;
        }
      }), { id: l, downstream: w };
    },
    /** A plate of sheet metal in one Undo step (document version 61): a closed sketch extruded by the thickness,
     * as a sheet with its bend radius and K-factor. `sketch` is one of the model, or a new outline. */
    addSheetPlate(u) {
      const m = u.id ?? ke(), f = u.plateId ?? ke(), l = typeof u.sketch == "string" ? u.sketch : u.sketchId ?? ke();
      return E("Make sheet metal", (w) => {
        if ([m, f].some((M) => Object.hasOwn(w.nodes, M)))
          throw new Error(p("Object identity already exists"));
        return typeof u.sketch != "string" && (_n(w, u.sketch), w.sketches ?? (w.sketches = {}), w.sketches[l] = { version: 1, id: l, name: p("Plate"), plane: "XY", profile: structuredClone(u.sketch) }), w.version = Math.max(w.version, 3), w.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: l, distance: u.thickness, symmetric: !1, name: ht(p("Plate"), new Set(w.roots.map((M) => w.nodes[M].name))), color: "#9aa7b4", transform: { ...ct(), ...u.position ? { position: [...u.position] } : {} }, ...u.physics ? { physics: structuredClone(u.physics) } : {} }, w.roots.push(f), rr(w, m, { kind: "exact-feature", featureVersion: 1, source: f, ...sr(u.settings) }), w.nodes[m].name = ht(p("Sheet"), new Set(w.roots.filter((M) => M !== m).map((M) => w.nodes[M].name))), u.display && r(w, m, u.display), [m];
      }), m;
    },
    /** A sketch on a face of a top-level body, extruded from it or cut into it, in one Undo step (document version 62).
     * `sketch` is a sketch of the model that lies on a face of `source`, or a new one. */
    addFaceSketchFeature(u) {
      const m = u.id ?? ke(), f = typeof u.sketch == "string" ? u.sketch : u.sketchId ?? ke();
      if (!Yl(u.settings.operation))
        throw new Error(p("Extrude or cut a sketch on a face."));
      return E(u.settings.operation === "cut" ? "Cut into face" : "Extrude on face", (l) => {
        if (Object.hasOwn(l.nodes, m))
          throw new Error(p("Object identity already exists"));
        if (typeof u.sketch != "string") {
          if (l.sketches?.[f])
            throw new Error(p("Object identity already exists"));
          _n(l, u.sketch.profile), l.sketches ?? (l.sketches = {}), l.sketches[f] = { version: 1, id: f, name: u.sketch.name ?? p("Sketch on face"), plane: Xi(u.sketch.plane), profile: structuredClone(u.sketch.profile) };
        }
        return rr(l, m, { kind: "exact-feature", featureVersion: 1, source: u.source, ...sr({ ...u.settings, sketchId: f }) }), u.display && r(l, m, u.display), [m];
      }), m;
    },
    /** A sheet (document version 63) made from points or curves, as a reference body in one Undo step. */
    addSurface(u) {
      const m = u.id ?? ke();
      return E("Add surface", (f) => {
        if (Object.hasOwn(f.nodes, m))
          throw new Error(p("Object identity already exists"));
        ze(f, u.definition.from === "network" ? mo : u.definition.from === "coons" ? Qi : js);
        const l = Zi(u.definition, f);
        delete l.distanceValue;
        const w = ht(u.name?.trim() || p("Surface"), new Set(f.roots.map((M) => f.nodes[M].name)));
        return f.nodes[m] = { id: m, kind: "surface", surfaceVersion: 1, ...l, name: w, color: u.color ?? "#5fa8d3", reference: !0, transform: ct() }, f.roots.push(m), u.display && r(f, m, u.display), [m];
      }), m;
    },
    /** A body through closed sketches where they lie (loft-feature.ts, document version 94). */
    addLoft(u, m = {}) {
      const f = m.id ?? ke();
      return E("Loft sketches", (l) => {
        if (Object.hasOwn(l.nodes, f))
          throw new Error(p("Object identity already exists"));
        const w = ea(ta(l, u));
        return ze(l, na(w)), l.nodes[f] = { id: f, kind: "loft", loftVersion: 1, ...w, name: ht(m.name?.trim() || p("Loft"), new Set(l.roots.map((M) => l.nodes[M].name))), color: "#eea52b", transform: ct() }, l.roots.push(f), m.display && r(l, f, m.display), [f];
      }), f;
    },
    /** Change a loft. `above`: what is made of it, computed again, in the same Undo step. */
    editLoft(u, m, f = {}) {
      E("Edit loft", (l) => {
        const w = l.nodes[u];
        if (w?.kind !== "loft")
          throw new Error(p("Select a loft"));
        on(l, u);
        for (const T of [...Ki, "display"])
          delete w[T];
        const M = ea(ta(l, m));
        ze(l, na(M)), Object.assign(w, M), f.name?.trim() && (w.name = f.name.trim()), f.display && r(l, u, f.display);
        for (const T of f.above ?? [])
          r(l, T.id, T.display);
      });
    },
    /** Change what a surface is made from. `above`: what is made of it, computed again, in the same Undo step. */
    editSurface(u, m, f, l = []) {
      E("Edit surface", (w) => {
        const M = w.nodes[u];
        if (M?.kind !== "surface")
          throw new Error(p("Select a surface"));
        on(w, u);
        const T = Zi(m, w);
        delete T.distanceValue, T.from === "network" ? ze(w, mo) : T.from === "coons" && ze(w, Qi);
        const { id: K, name: B, color: Y, transform: V, reference: re, provenance: q, physics: le } = M;
        w.nodes[u] = { id: u, kind: "surface", surfaceVersion: 1, ...T, name: B, color: Y, transform: V, reference: re, ...q ? { provenance: q } : {}, ...le ? { physics: le } : {} }, f && r(w, u, f);
        for (const pe of l)
          r(w, pe.id, pe.display);
      });
    },
    /** Thicken, join or split with sheets (document version 63), in one Undo step. The bodies an entry uses (`source`, `others`)
     * leave the top level; the new ones take the place of the first. Two cuts may share their source and sheet (both sides). */
    addSurfaceFeatures(u) {
      if (!u.length)
        throw new Error(p("Select a sheet"));
      const m = u.map((l) => l.id ?? ke()), f = u[0].settings.operation;
      return E(f === "thicken" ? "Thicken sheet" : f === "join" ? "Join sheets" : f === "sheet-fillet" ? "Fillet sheets" : f === "trim" ? "Trim sheet" : f === "extend" ? "Extend sheet" : "Cut with a sheet", (l) => {
        const w = [...new Set(u.flatMap((B) => [B.source, ...B.others ?? []]))], M = new Set(l.roots.map((B) => l.nodes[B].name));
        for (const B of w) {
          if (!l.roots.includes(B))
            throw new Error(p("Select top-level bodies"));
          if (l.joints?.some((Y) => Y.bodyA === B || Y.bodyB === B))
            throw new Error(p("Detach this body’s joints before adding an exact feature"));
          if (l.tracers?.some((Y) => Y.bodyId === B))
            throw new Error(p("Remove this body’s motion tracers before adding an exact feature"));
          if (l.nodes[B].role === "hole")
            throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        }
        ze(l, u.some((B) => Oc(B.settings)) ? mo : u.some((B) => jc(B.settings)) ? Ic : js);
        const T = l.roots.indexOf(u[0].source), K = [];
        return u.forEach((B, Y) => {
          const { operation: V } = B.settings, re = l.nodes[B.source], q = V === "split" ? B.others ?? [] : V === "trim" ? [B.source] : [B.source, ...B.others ?? []];
          if (!Ku(V))
            throw new Error(p("Choose thicken, join or cut"));
          if (Object.hasOwn(l.nodes, m[Y]))
            throw new Error(p("Object identity already exists"));
          for (const ve of q)
            if (Er(l, ve) === !1)
              throw new Error(p`${l.nodes[ve].name} is a solid, not a sheet. Thicken, join and cut take sheets.`);
          if (V === "split" && (Er(l, B.source) !== !1 || re.reference))
            throw new Error(Er(l, B.source) ? Hi(re) : p("Reference helpers cannot be combined into printable solids"));
          if (V === "trim") {
            const ve = B.others?.[0] ? l.nodes[B.others[0]] : void 0;
            if (!ve || Er(l, ve.id) !== !1 || ve.reference)
              throw new Error(ve && Er(l, ve.id) ? Hi(ve) : p("Reference helpers cannot be combined into printable solids"));
          }
          const le = re.physics, pe = ht(V === "join" && !B.others?.length ? p`${re.name}, closed` : V === "split" ? B.settings.keep === "below" ? p`${re.name} below the sheet` : p`${re.name} above the sheet` : Rs(V, re.name), M);
          M.add(pe), l.nodes[m[Y]] = {
            kind: "exact-feature",
            featureVersion: 1,
            source: B.source,
            ...B.others?.length ? { others: [...B.others] } : {},
            ...sr(B.settings),
            id: m[Y],
            name: pe,
            color: V === "thicken" ? "#8fa3b5" : re.color,
            transform: ct(),
            ...V === "join" || V === "sheet-fillet" || V === "trim" || V === "extend" ? { reference: !0 } : {},
            ...le && V === "split" ? { physics: structuredClone(le) } : {}
          }, B.display && r(l, m[Y], B.display), K.push(m[Y]);
        }), l.roots = l.roots.filter((B) => !w.includes(B)), l.roots.splice(Math.min(T, l.roots.length), 0, ...K), m;
      }), m;
    },
    /** Change an exact feature's settings. Without a new display the old mesh is dropped (stale). */
    /** `above`: features made on it, computed again for the new settings, in the same Undo step. `thickness`: of the plate a sheet is made of. */
    editExactFeature(u, m, f, l = [], w, M) {
      E("Edit exact feature", (T) => {
        const K = T.nodes[u];
        if (K?.kind !== "exact-feature")
          throw new Error(p("Select an exact feature"));
        if (M) {
          if (!K.sketchId)
            throw new Error(p("Only an extrusion or cut on a face has a sketch"));
          if (M.plane !== void 0 && typeof M.plane != "object")
            throw new Error(p("Choose another face; the sketch stays on a face."));
          const Y = T.sketches?.[K.sketchId];
          let V = M.plane ? { ...M, plane: Xi(M.plane) } : { ...M };
          if (V.profile && Y && V.profile.kind !== Y.profile.kind) {
            _n(T, V.profile), T.sketches[K.sketchId] = { ...Y, profile: { ...structuredClone(V.profile), id: Y.profile.id } };
            const { profile: re, ...q } = V;
            V = q;
          } else V.profile && Y && (V = { ...V, profile: { ...V.profile, id: Y.profile.id } });
          ir(T, K.sketchId, V);
        }
        or(T, u, K.kind), ze(T, Ls(m));
        const B = { ...K };
        delete B.display;
        for (const Y of Os)
          delete B[Y];
        if (T.nodes[u] = { ...B, ...sr(m) }, w !== void 0) {
          const Y = T.nodes[K.source];
          if (Y.kind !== "extrusion")
            throw new Error(p("Only a plate drawn as a sketch has a thickness to change here. Change the body the sheet was made of."));
          T.nodes[Y.id] = { ...Y, distance: w };
        }
        f && r(T, u, f);
        for (const Y of l)
          r(T, Y.id, Y.display);
      });
    },
    /** Take an exact feature out again: its source takes its place. `above`: the features made on it, computed again. */
    removeExactFeature(u, m = []) {
      E("Remove exact feature", (f) => {
        if (f.nodes[u]?.kind !== "exact-feature")
          throw new Error(p("Select an exact feature"));
        or(f, u, "exact-feature");
        const l = f.roots.find((M) => Co(f, M, u)), w = jd(f, u);
        for (const { id: M, display: T } of m)
          r(f, M, T);
        return [l === void 0 || l === u ? w : l];
      });
    },
    /** Bodies read from a STEP file by the exact kernel, as `exact-body` nodes in one Undo step
     * (document version 45). Only inside `withKernel`: the B-rep and display are the kernel's. */
    /** With `groups` (a STEP file's product structure), the bodies are grouped as the file
     * assembles them: each group lists the indices of its entries and of its parent group. */
    addExactBodies(u, m = "Import STEP", f = []) {
      if (!u.length)
        throw new Error(p("The STEP file holds no solid to import."));
      if (!o)
        throw new Error(p("Imported exact bodies can only be committed by the exact kernel."));
      u.forEach((w, M) => {
        if (w.copyOf && !(Number.isInteger(w.copyOf.source) && w.copyOf.source >= 0 && w.copyOf.source < M && !u[w.copyOf.source].copyOf))
          throw new Error(p("A repeated part must follow the body it repeats."));
      });
      const l = u.map((w) => w.id ?? ke());
      return E(m, (w) => {
        const M = u.some((K) => !K.copyOf && K.body.freeform) ? Yi : u.some((K) => K.copyOf) ? Wi : 45;
        ze(w, M), u.some((K) => !K.copyOf && K.looks?.length) && ze(w, qo);
        const T = new Set(w.roots.map((K) => w.nodes[K].name));
        return u.forEach((K, B) => {
          if (Object.hasOwn(w.nodes, l[B]))
            throw new Error(p("Object identity already exists"));
          const Y = ht(K.name.trim() || p("STEP body"), T);
          T.add(Y);
          const V = K.color && /^#[0-9a-fA-F]{6}$/.test(K.color) ? K.color : "#9aa7b4";
          if (K.copyOf) {
            const { position: re, rotation: q } = K.copyOf.transform;
            w.nodes[l[B]] = { id: l[B], kind: "instance", instanceVersion: 1, source: l[K.copyOf.source], name: Y, color: V, transform: { position: [...re], rotation: [...q], scale: [1, 1, 1] } };
          } else
            w.nodes[l[B]] = {
              ...Gi(K.body),
              id: l[B],
              name: Y,
              color: V,
              ...K.looks?.length ? { looks: K.looks.map(([re, q]) => ({ face: Ju(l[B], re), color: q })) } : {},
              transform: { ...ct(), position: K.position ? [...K.position] : [0, 0, 0] }
            };
          w.roots.push(l[B]);
        }), f.length && _d(w, f, l), l;
      }), l;
    },
    /** Replace an existing exact-body's B-rep, display and saved freeform cage in one Undo step (P12d slice 1). */
    updateExactBody(u, m, f = "Edit freeform") {
      if (!o)
        throw new Error(p("Imported exact bodies can only be committed by the exact kernel."));
      E(f, (l) => {
        const w = l.nodes[u];
        if (w?.kind !== "exact-body")
          throw new Error(p("Select an exact body"));
        m.freeform && ze(l, Yi);
        const { name: M, color: T, transform: K, reference: B, role: Y, provenance: V, physics: re } = w;
        l.nodes[u] = { ...Gi(m), id: u, name: M, color: T, transform: K, ...B ? { reference: B } : {}, ...Y ? { role: Y } : {}, ...V ? { provenance: V } : {}, ...re ? { physics: re } : {} };
      });
    },
    /** Commit display meshes the exact kernel computed for the current model, in one Undo step. */
    /** With `edges`, the feature's edges as they are named now (it was chosen before document version 59). */
    setExactFeatureDisplays(u, m) {
      !u.length && !m?.size || E("Recompute exact features", (f) => {
        for (const [l, w] of m ?? [])
          f.sketches?.[l] && (f.sketches[l] = { ...f.sketches[l], profile: structuredClone(w) });
        m?.size && Oi(f);
        for (const { id: l, edges: w } of u)
          if (w) {
            const M = f.nodes[l];
            if (M?.kind !== "exact-feature")
              throw new Error(p("Select an exact feature"));
            f.nodes[l] = { ...M, edges: Vu(w, !0) };
          }
        for (const { id: l, display: w } of u)
          r(f, l, w);
      });
    },
    fragment(u = i) {
      return ql(s, u);
    },
    insert(u, m = [0, 0, 0], f = {}) {
      const l = hn(u);
      if (l.parametric && !f.mergeParameters)
        throw new Error(p("Enable parameter namespace merging when inserting a parametric model"));
      const w = f.replace ?? [];
      E(f.label ?? "Add shape", (M) => {
        if (w.length) {
          if (w.some((T) => !M.roots.includes(T)))
            throw new Error(p("Select a top-level body"));
          M.roots = M.roots.filter((T) => !w.includes(T)), M.joints && (M.joints = Zr(M.joints.filter((T) => M.roots.includes(T.bodyA) && M.roots.includes(T.bodyB)))), nr(M);
        }
        return Oa(M, l, (T) => {
          T.transform.position = T.transform.position.map((K, B) => K + m[B]);
        }, f.mergeParameters ? m : void 0, f.keepSuppressed);
      });
    },
    /** Records where bodies come from and under which licence (document version 56). Exports carry it. */
    recordLicence(u, m) {
      if (!u.length || u.some((f) => !s.roots.includes(f)))
        throw new Error(p("Select top-level bodies, or name them"));
      E("Record source and licence", (f) => {
        kn(f), f.version = Math.max(Jr, f.version);
        const l = new TextEncoder().encode(JSON.stringify(u.map((M) => s.nodes[M]))), w = Cc(m, { bytes: l, format: "crispcad-body" }, "Recorded for the body as it was in CrispCAD at this time");
        f.provenance = { version: 1, records: [...(f.provenance?.records ?? []).map((M) => structuredClone(M)), w] };
        for (const M of u)
          f.nodes[M] = { ...f.nodes[M], provenance: [...f.nodes[M].provenance ?? [], w.id] };
        return [...u];
      });
    },
    /** Takes back licences the user recorded. Records from a library or an imported file stay. */
    clearRecordedLicence(u) {
      const m = new Set((s.version >= 5 ? s.provenance?.records ?? [] : []).filter((l) => l.asset.licence.review === "declared" && l.selectedFile.format === "crispcad-body").map((l) => l.id)), f = u.filter((l) => s.nodes[l]?.provenance?.some((w) => m.has(w)));
      return f.length && E("Remove recorded licence", (l) => {
        for (const w of f) {
          const { provenance: M, ...T } = l.nodes[w], K = M.filter((B) => !m.has(B));
          l.nodes[w] = { ...T, ...K.length ? { provenance: K } : {} };
        }
        return Ji(l), l.provenance?.records.length || delete l.provenance, [...u];
      }), f.length;
    },
    /** Standard parts (fasteners.ts) placed by world transforms, in one Undo step. Each fragment
     * root gets `transform` composed with its own. Returns the new root ids. */
    insertPlaced(u, m = "Insert standard parts") {
      if (!u.length)
        throw new Error(p("Nothing to insert"));
      const f = u.map((w) => hn(w.fragment));
      if (f.some((w) => w.parametric))
        throw new Error(p("Enable parameter namespace merging when inserting a parametric model"));
      let l = [];
      return E(m, (w) => (l = f.flatMap((M, T) => Oa(w, M, (K) => {
        K.transform = Nd(u[T].transform, K.transform);
      })), l)), l;
    },
    /** Standard holes (`hole` nodes, document version 47) in one Undo step. With `target`, the
     * holes cut that top-level body: they join it when it is already a solid/hole union, otherwise
     * the body and the holes become one. Returns the hole ids. */
    addStandardHoles(u, m, f = "Add standard hole") {
      if (!u.length)
        throw new Error(p("Nothing to insert"));
      const l = u.map(() => ke());
      return E(f, (w) => {
        ze(w, 47);
        const M = new Set(Object.values(w.nodes).map((T) => T.name));
        return u.forEach((T, K) => {
          const B = ht(T.name ?? p`${T.hole.standard.thread} hole`, M);
          M.add(B), w.nodes[l[K]] = { ...structuredClone(T.hole), id: l[K], name: B, color: "#7d8794", role: "hole", transform: structuredClone(T.transform) };
        }), ce(w, l, m, M);
      }), l;
    },
    add(u, m = {}) {
      const f = ke();
      return E(`Add ${u.kind}`, (l) => (l.nodes[f] = { ...structuredClone(u), id: f, name: ht(m.name ?? `${u.kind[0].toUpperCase()}${u.kind.slice(1)}`, new Set(l.roots.map((w) => l.nodes[w].name))), color: m.color ?? "#eea52b", transform: structuredClone(m.transform ?? ct()) }, l.roots.push(f), [f])), f;
    },
    /** Colour and finish of whole bodies (document version 103). `finish: null`: like the body they were made from; `faces: null`: no face looks different any more. */
    dressBodies(u, m = i) {
      E("Change finish", (f) => {
        const l = [...new Set(m)];
        if (!l.length || !l.every((w) => f.roots.includes(w)))
          throw new Error(p("Select a top-level body"));
        if (u.finish != null && !zu(u.finish))
          throw new Error(p`A finish is one of ${Uu.join(", ")}.`);
        if (u.finish !== void 0 && l.some((w) => f.nodes[w].reference))
          throw new Error(p("Reference helpers have no finish."));
        u.finish && ze(f, qo);
        for (const w of l) {
          if (u.faces === null) {
            const T = [...Ac(f, w).keys()];
            T.length && qi(f, w, T, { color: null, finish: null });
          }
          const M = { ...f.nodes[w], ...u.color ? { color: u.color.toLowerCase() } : {} };
          u.finish === null ? delete M.finish : u.finish && (M.finish = u.finish), f.nodes[w] = M;
        }
      });
    },
    /** Colour or finish of single faces, by their stable names (document version 103). */
    paintFaces(u, m, f) {
      E("Paint faces", (l) => {
        ze(l, qo), qi(l, u, m, f);
      });
    },
    update(u, m) {
      E("Edit object", (f) => {
        if (!f.nodes[u])
          throw new Error(p("Object does not exist"));
        if (on(f, u), f.version >= 5 && "provenance" in m)
          throw new Error("Use attachProvenance to record sources");
        if ("looks" in m || "finish" in m)
          throw new Error(p("Change how a body looks with paintFaces or dressBodies"));
        if ("program" in m)
          throw new Error(p("Use updateCode to edit a code program"));
        if ("generator" in m)
          throw new Error(p("Use shape regeneration to change generator inputs"));
        if (f.nodes[u].kind === "exact-body" && ["brep", "display", "measures", "origin", "bodyVersion"].some((w) => w in m))
          throw new Error(p("An imported exact body keeps its B-rep; import the STEP file again to replace it"));
        if (f.nodes[u].kind === "surface" && ["display", "surfaceVersion", "reference", ...Fu].some((w) => w in m))
          throw new Error(p("A surface is a sheet: it stays a reference body. Change what it is made from with surface edit."));
        if (f.nodes[u].kind === "loft" && ["display", "loftVersion", ...Ki].some((w) => w in m))
          throw new Error(p("Change a loft with Edit loft"));
        if (f.nodes[u].kind === "exact-feature" && ["display", "source", "others", "featureVersion", ...Os].some((w) => w in m))
          throw new Error(p("Edit an exact feature with Edit exact feature, or recompute it with the exact kernel"));
        if (m.id && m.id !== u || m.kind && m.kind !== f.nodes[u].kind)
          throw new Error(p("Cannot change object identity or kind"));
        m.physics?.massOverride !== void 0 && ze(f, Ui), m.physics?.collisionMode !== void 0 && ze(f, Vi);
        const l = Bu(f.nodes[u], { ...f.nodes[u], ...structuredClone(m) });
        Qr(f, l), f.nodes[u] = l;
      });
    },
    transform(u) {
      E("Transform selection", (m) => {
        for (const { id: f, transform: l } of u) {
          if (!m.nodes[f])
            throw new Error(p("Object does not exist"));
          on(m, f);
          const w = { ...m.nodes[f], transform: Lu(m.nodes[f], structuredClone(l)) };
          Qr(m, w), m.nodes[f] = w;
        }
      });
    },
    setRole(u, m = i) {
      E("Change solid/hole role", (f) => {
        const l = [...new Set(m)];
        if (!l.length || !l.every((w) => f.roots.includes(w)))
          throw new Error(p("Select a top-level body"));
        if (l.some((w) => f.nodes[w].reference))
          throw new Error(p("Reference helpers cannot be hole cutters"));
        if (u === "hole" && f.joints?.some((w) => l.includes(w.bodyA) || l.includes(w.bodyB)))
          throw new Error(p("Detach the selected bodies’ joints before changing them to holes"));
        f.version = Math.max(f.version, 7);
        for (const w of l)
          f.nodes[w] = { ...f.nodes[w], role: u };
        nr(f);
      });
    },
    /** `keepTools`: the bodies after the first stay as they are (document version 101). The cut follows their shape, not their place. */
    combine(u, m = i, f = {}) {
      const l = [...new Set(m)], w = ke(), M = f.keepTools ? l.slice(1) : [];
      if (M.length && u === "union")
        throw new Error(p("Only cutting and intersecting can keep the tool"));
      return E(u === "subtract" ? "Subtract (first selected is the base)" : u, (T) => {
        if (l.length < 2 || !l.every((Ie) => T.roots.includes(Ie)))
          throw new Error(p("Select at least two top-level bodies"));
        if (l.some((Ie) => T.nodes[Ie].reference))
          throw new Error(p("Reference helpers cannot be combined into printable solids"));
        const K = l.filter((Ie) => !M.includes(Ie)), B = K.find((Ie) => T.nodes[Ie].kind === "instance");
        if (B)
          throw new Error(p`${T.nodes[B].name} must stay a top-level body; unlink it before combining or changing it`);
        if (T.joints?.some((Ie) => K.includes(Ie.bodyA) || K.includes(Ie.bodyB)))
          throw new Error(p("Detach the selected bodies’ joints before combining them"));
        const Y = u === "union" ? l.filter((Ie) => T.nodes[Ie].role === "hole") : [], V = l.filter((Ie) => !Y.includes(Ie)), re = Y.length > 0, q = V.length ? V : l, le = q[0], pe = T.nodes[le].physics ?? an();
        if (q.some((Ie) => {
          if (M.includes(Ie))
            return !1;
          const L = T.nodes[Ie].physics ?? an();
          return L.densityKgM3 !== pe.densityKgM3 || L.friction !== pe.friction || L.restitution !== pe.restitution || L.motion !== pe.motion;
        }))
          throw new Error(p("Combined solids must share density, contact material and motion type. Keep different materials as separate bodies."));
        T.nodes[w] = { id: w, kind: "boolean", operation: u, inputs: l.map((Ie) => M.includes(Ie) ? ja(T, Ie) : Ie), ...re ? { useHoleRoles: !0, ...V.length ? {} : { role: "hole" } } : {}, name: u[0].toUpperCase() + u.slice(1), color: T.nodes[le].color, transform: ct(), physics: { ...pe, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0, massOverride: void 0 } }, re && (T.version = Math.max(T.version, 7));
        const ve = Math.min(...l.map((Ie) => T.roots.indexOf(Ie)));
        return T.roots = T.roots.filter((Ie) => !K.includes(Ie)), T.roots.splice(Math.min(ve, T.roots.length), 0, w), [w];
      }), w;
    },
    separate(u) {
      E("Separate operands", (m) => {
        const f = m.nodes[u];
        if (f?.kind !== "boolean" || !m.roots.includes(u))
          throw new Error(p("Select a top-level operation"));
        if (m.joints?.some((w) => w.bodyA === u || w.bodyB === u))
          throw new Error(p("Detach this body’s joints before separating its operands"));
        if (JSON.stringify(f.transform) !== JSON.stringify(ct()))
          throw new Error(p("Reset the operation transform before separating its operands"));
        if (m.version >= 5 && f.provenance)
          for (const w of f.inputs)
            m.nodes[w].provenance = [.../* @__PURE__ */ new Set([...m.nodes[w].provenance ?? [], ...f.provenance])];
        const l = f.inputs.filter((w) => m.nodes[w].kind !== "instance");
        return m.roots.splice(m.roots.indexOf(u), 1, ...l), nr(m), Ji(m), m.parametric && (m.parametric.bindings = m.parametric.bindings.filter((w) => w.nodeId !== u)), l;
      });
    },
    duplicate(u = i, m) {
      E("Duplicate", (f) => {
        const l = u.filter((re) => f.roots.includes(re));
        if (!l.length)
          throw new Error(p("Select a top-level body"));
        const w = m?.position?.[0] ?? 10, M = m?.position?.[1] ?? 0, T = m?.position?.[2] ?? 0, K = f.parametric?.bindings.slice() ?? [], B = [], Y = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map();
        for (const re of l) {
          const q = /* @__PURE__ */ new Map(), le = (Ie) => {
            if (q.has(Ie))
              return q.get(Ie);
            const L = ke();
            q.set(Ie, L);
            const R = go(f.nodes[Ie]);
            if (R.id = L, R.kind === "boolean" && (R.inputs = R.inputs.map(le)), (R.kind === "mirror" || R.kind === "split" || R.kind === "rib" || R.kind === "pattern" || R.kind === "exact-feature") && (R.source = le(R.source)), R.kind === "exact-feature" && Object.assign(R, vo(R, (de) => q.get(de))), R.kind === "exact-feature" && R.sketchId && f.sketches?.[R.sketchId]) {
              const de = structuredClone(f.sketches[R.sketchId]);
              de.id = ke(), de.profile.id = ke(), delete de.artworkSourceId, delete de.artworkProfile, typeof de.plane == "object" && "face" in de.plane && (de.plane = { ...de.plane, face: ei(de.plane.face, (U) => q.get(U)) }), de.profile.kind === "drawing" && vc(de.profile, (U) => q.get(U)), f.sketches[de.id] = de, R.sketchId = de.id;
            }
            const z = (de) => {
              let U = Y.get(de);
              if (!U) {
                U = ke(), Y.set(de, U);
                const fe = structuredClone(f.sketches[de]);
                fe.id = U, fe.profile.id = ke(), delete fe.artworkSourceId, delete fe.artworkProfile, f.sketches[U] = fe;
              }
              return U;
            };
            return (Zs(R) || R.kind === "rib") && (R.sketchId = z(R.sketchId)), R.kind === "loft" && Sc(R, z), R.kind === "code" && R.sweep && (R.sweep = Ec(R.sweep, z)), f.nodes[L] = R, L;
          }, pe = le(re);
          Pu(f, q), Qs(f, q.values(), (Ie) => q.get(Ie));
          const ve = f.nodes[pe];
          ve.name = ht(ve.name.replace(/(?: copy| Kopie)(?: \d+)?$/, "") + p(" copy"), new Set(f.roots.map((Ie) => f.nodes[Ie].name))), ve.transform.position[0] += w, ve.transform.position[1] += M, ve.transform.position[2] += T, m?.rotation && (ve.transform.rotation[0] += m.rotation[0], ve.transform.rotation[1] += m.rotation[1], ve.transform.rotation[2] += m.rotation[2]), m?.scale && (ve.transform.scale[0] *= m.scale[0], ve.transform.scale[1] *= m.scale[1], ve.transform.scale[2] *= m.scale[2]), f.roots.push(pe), B.push(pe);
          for (const [Ie, L] of q)
            V.set(Ie, L);
          f.parametric && f.parametric.bindings.push(...K.filter((Ie) => q.has(Ie.nodeId)).map((Ie) => ({ ...Ie, nodeId: q.get(Ie.nodeId), expression: Ie.nodeId === re && Ie.property === "positionX" && w !== 0 ? Ru(Ie.expression, f.parametric, w) : Ie.expression })));
        }
        if ($c(f, f, V, [...V.values()].flatMap((re) => _r(f.nodes[re]))), kc(f, f, V), f.version >= 8 && f.tracers) {
          const re = f.tracers.slice();
          f.tracers.push(...re.filter((q) => V.has(q.bodyId)).map((q) => ({ ...structuredClone(q), id: ke(), bodyId: V.get(q.bodyId) })));
        }
        return f.joints && f.joints.push(...tl(f.joints.filter((re) => l.includes(re.bodyA) && l.includes(re.bodyB)), V, f.joints)), B;
      });
    },
    remove(u = i, m = "Delete") {
      E(m, (f) => {
        if (!u.some((w) => f.roots.includes(w)))
          throw new Error(p("Select a top-level body"));
        f.roots = f.roots.filter((w) => !u.includes(w)), f.joints && (f.joints = Zr(f.joints.filter((w) => f.roots.includes(w.bodyA) && f.roots.includes(w.bodyB))));
        const l = f.nodes;
        f.nodes = { ...l }, nr(f);
        for (const w of Object.values(f.nodes))
          if (w.kind === "loft") {
            const M = _u(w).find((T) => !f.nodes[T]);
            if (M)
              throw new Error(p`${w.name} starts at a face of ${l[M].name}. Delete it as well, or take that sketch out of it first.`);
          }
        return [];
      });
    },
    setInitialVelocity(u, m, f) {
      E("Set initial velocity", (l) => {
        if (Rn(l), !l.roots.includes(u))
          throw new Error(p("Select a top-level body"));
        l.nodes[u].physics = { ...l.nodes[u].physics ?? an(), initialVelocityMmS: [...m], initialAngularVelocityDps: [...f] };
      });
    },
    setSimulation(u) {
      E("Configure simulation", (m) => {
        Rn(m), (u.ignoreJointedCollisions !== void 0 || u.collisionExclusions !== void 0) && ze(m, Vi), m.simulation = structuredClone(u);
      });
    },
    applyPhysicsMaterial(u, m = i) {
      E("Change physics material", (f) => {
        if (!m.length)
          throw new Error(p("Select a top-level body"));
        for (const l of m) {
          if (!f.roots.includes(l) || f.nodes[l].reference || f.nodes[l].role === "hole")
            throw new Error(p("Select a top-level body"));
          f.nodes[l].physics = Tu(f.nodes[l].physics ?? an(), u);
        }
      });
    },
    /** Set or clear explicit mass, centre-of-mass or inertia overrides (document version 78). */
    setMassOverride(u, m) {
      E(m ? "Set mass override" : "Clear mass override", (f) => {
        if (!f.roots.includes(u) || f.nodes[u].reference || f.nodes[u].role === "hole")
          throw new Error(p("Select a top-level body"));
        const l = f.nodes[u].physics ?? an();
        if (m === void 0) {
          const M = { ...l };
          delete M.massOverride, f.nodes[u].physics = M;
          return;
        }
        ze(f, Ui);
        const w = {};
        m.massKg !== void 0 && (w.massKg = m.massKg), m.centerOfMassMm !== void 0 && (w.centerOfMassMm = [...m.centerOfMassMm]), m.inertiaKgMm2 !== void 0 && (w.inertiaKgMm2 = [...m.inertiaKgMm2]), f.nodes[u].physics = { ...l, massOverride: w };
      });
    },
    addJoint(u, m, f, l, w, M = {}) {
      let T = "";
      return E("Add connector", (K) => {
        Rn(K);
        const B = zi(K, u, m, f, l, w, M);
        ["hinge", "slider"].includes(u) && (B.control = { port: Mc(K.joints ?? []) }), T = B.id, (K.joints ?? (K.joints = [])).push(B);
      }), T;
    },
    moveJoint(u, m, f) {
      E("Move connector", (l) => {
        const w = l.joints?.find((T) => T.id === u);
        if (!w)
          throw new Error(p("Unknown connector"));
        const M = zi(l, w.kind, w.bodyA, w.bodyB, m, f);
        for (const T of ["anchorA", "anchorB", "axisA", "axisB"])
          w[T] = M[T];
      });
    },
    updateJoint(u, m) {
      E("Edit connector", (f) => {
        const l = f.joints?.find((w) => w.id === u);
        if (!l)
          throw new Error(p("Unknown connector"));
        (m.spring !== void 0 || m.drive !== void 0) && ze(f, Nu), Object.assign(l, structuredClone(m)), "spring" in m && m.spring === void 0 && delete l.spring, "drive" in m && m.drive === void 0 && delete l.drive;
      });
    },
    /** Printer profiles (document version 69): one Undo step each. The active one sizes every script parameter that names a fit. */
    editPrinters(u, m, f = []) {
      j(u, m, f);
    },
    addPrinterProfile(u, m = !0) {
      const f = u.id ?? ke();
      return j("Add printer profile", (l) => {
        if (l.profiles.some((w) => w.id === f))
          throw new Error(p("That printer profile exists already"));
        l.profiles.push(structuredClone({ ...u, id: f })), m && (l.active = f);
      }), f;
    },
    /** Requirements kept in the model (document version 64): one Undo step each; returns the new one's id. */
    addRequirement(u) {
      const m = u.id ?? ke();
      return E("Add requirement", (f) => {
        ze(f, u.face !== void 0 || u.direction !== void 0 ? Bi : Du), f.requirements = [...f.requirements ?? [], structuredClone({ ...u, id: m })];
      }), m;
    },
    updateRequirement(u, m) {
      E("Edit requirement", (f) => {
        const l = f.requirements ?? [], w = l.findIndex((T) => T.id === u);
        if (w < 0)
          throw new Error(p("No such requirement"));
        const M = { ...l[w], ...structuredClone(m) };
        for (const T of Object.keys(M))
          M[T] === void 0 && delete M[T];
        (M.face !== void 0 || M.direction !== void 0) && ze(f, Bi), f.requirements = l.map((T, K) => K === w ? M : T);
      });
    },
    /** Building instructions (document version 66): the whole block replaced in one Undo step; undefined removes it. */
    setInstructions(u, m = "Edit building steps") {
      E(m, (f) => {
        if (!u) {
          delete f.instructions;
          return;
        }
        ze(f, u.steps.some((l) => l.view !== void 0) ? wc : xc), f.instructions = structuredClone(u), ju(f);
      });
    },
    removeRequirement(u) {
      E("Remove requirement", (m) => {
        const f = m.requirements ?? [];
        if (!f.some((w) => w.id === u))
          throw new Error(p("No such requirement"));
        const l = f.filter((w) => w.id !== u);
        l.length ? m.requirements = l : delete m.requirements;
      });
    },
    removeJoint(u) {
      E("Remove connector", (m) => {
        m.joints && (m.joints = Zr(m.joints.filter((f) => f.id !== u)));
      });
    },
    /** Couple two hinges as meshing gears: ω(second) = ratio · ω(first), relative to each hinge frame. */
    meshGears(u, m, f) {
      E("Mesh gears", (l) => {
        const w = l.joints?.find((T) => T.id === u), M = l.joints?.find((T) => T.id === m);
        if (w?.kind !== "hinge" || M?.kind !== "hinge" || w === M)
          throw new Error(p("Choose two different hinge connectors"));
        if (!Number.isFinite(f) || Math.abs(f) < 1e-3 || Math.abs(f) > 1e3)
          throw new Error(p("Gear ratio must be between 0.001 and 1000 in magnitude"));
        Rn(l), delete M.gearMesh, w.gearMesh = { joint: M.id, ratio: f };
      });
    },
    unmeshGears(u) {
      E("Unmesh gears", (m) => {
        const f = m.joints?.find((l) => l.id === u);
        if (!f?.gearMesh)
          throw new Error(p("This connector has no gear mesh"));
        delete f.gearMesh;
      });
    },
    addTracer(u, m, f = "#ef8354") {
      let l = "";
      return E("Add motion tracer", (w) => {
        Rn(w), l = ke(), (w.tracers ?? (w.tracers = [])).push({ id: l, bodyId: u, point: [...m], color: f });
      }), l;
    },
    removeTracer(u) {
      E("Remove motion tracer", (m) => {
        m.version >= 8 && (m.tracers = m.tracers?.filter((f) => f.id !== u));
      });
    },
    setMotorPort(u, m) {
      E("Configure motor port", (f) => {
        const l = f.joints?.find((w) => w.id === u);
        if (!l || !["hinge", "slider"].includes(l.kind))
          throw new Error(p("Unknown hinge joint"));
        m === null ? delete l.control : l.control = { port: m };
      });
    },
    detachJoints(u = i) {
      E("Detach joints", (m) => {
        m.joints && (m.joints = Zr(m.joints.filter((f) => !u.includes(f.bodyA) && !u.includes(f.bodyB))));
      });
    },
    undo() {
      const u = b.pop();
      if (!u)
        return;
      const m = c;
      S.push(F()), { document: s, selection: i, label: c } = u, a++, N({ version: 1, kind: "undo" }, `Undo: ${m}`), _();
    },
    redo() {
      const u = S.pop();
      u && (b.push(F()), { document: s, selection: i, label: c } = u, a++, N({ version: 1, kind: "redo" }, `Redo: ${c}`), _());
    },
    /** Takes another state of this project (from a connected agent) as one Undo step. */
    replaceDocument(u, m) {
      const f = hn(u);
      if (f.id !== s.id)
        throw new Error(p("The change belongs to another project."));
      E(m, (l) => {
        const w = l;
        for (const M of Object.keys(w))
          delete w[M];
        return Object.assign(w, structuredClone(f)), i.filter((M) => f.roots.includes(M));
      });
    },
    load(u) {
      s = Xr(typeof u == "string" ? Kl(u) : hn(u)), d = !1, i = [], b.length = 0, S.length = 0, c = "Opened", a++, _();
    },
    serialize() {
      return dc(s);
    },
    dispose() {
      x = !0, k.clear(), y.clear(), b.length = 0, S.length = 0;
    }
  };
  return ue;
}
const br = { value: -1 / 0, exact: !0 }, Io = { value: 1 / 0, exact: !1 }, to = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ii = (e) => 1e-9 * (1 + Math.abs(e)), Da = /* @__PURE__ */ new WeakMap();
function Ld(e) {
  let t = Da.get(e);
  return t || (t = Pf(e), Da.set(e, t)), t;
}
function Fs(e) {
  if (!e.length)
    return br;
  const t = Math.max(...e.map((n) => n.value));
  return { value: t, exact: t === -1 / 0 || e.some((n) => n.exact && n.value >= t - ii(t)) };
}
function sl(e) {
  const [t, ...n] = e;
  return !t || t.value === -1 / 0 ? br : { value: t.value, exact: t.exact && n.every((o) => o.value < t.value - ii(t.value)) };
}
const il = (e) => ({ value: e.reduce((t, n) => t + n.value, 0), exact: e.every((t) => t.exact) }), al = (e) => e.length === 1 ? e[0] : { value: Math.min(...e.map((t) => t.value)), exact: !1 };
function Fd(e) {
  const t = e * Math.PI / 180;
  return [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)];
}
function Na(e, t) {
  const n = Math.hypot(...e), [o, r, s] = e.map((x) => x / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), d = 1 - a;
  return [d * o * o + a, d * o * r - c * s, d * o * s + c * r, d * o * r + c * s, d * r * r + a, d * r * s - c * o, d * o * s - c * r, d * r * s + c * o, d * s * s + a];
}
const Qo = (e, t) => [e[0] * t[0] + e[3] * t[1] + e[6] * t[2], e[1] * t[0] + e[4] * t[1] + e[7] * t[2], e[2] * t[0] + e[5] * t[1] + e[8] * t[2]];
function qt(e, t) {
  const [n, o] = t;
  switch (e.kind) {
    case "empty":
      return br;
    case "polygon": {
      let r = -1 / 0;
      for (const s of e.contours)
        for (const i of s)
          r = Math.max(r, i[0] * n + i[1] * o);
      return { value: r, exact: !0 };
    }
    case "circle":
      return { value: e.radius * Math.hypot(n, o), exact: !0 };
    case "rectangle":
      return e.center ? { value: Math.abs(n) * e.size[0] / 2 + Math.abs(o) * e.size[1] / 2, exact: !0 } : { value: Math.max(0, n * e.size[0]) + Math.max(0, o * e.size[1]), exact: !0 };
    case "move": {
      const r = qt(e.profile, t);
      return { value: r.value + n * e.vector[0] + o * e.vector[1], exact: r.exact };
    }
    case "scale":
      return qt(e.profile, [n * e.vector[0], o * e.vector[1]]);
    case "rotate": {
      const [r, s, i, a] = Fd(e.angle);
      return qt(e.profile, [r * n + i * o, s * n + a * o]);
    }
    case "affine": {
      const r = e.matrix, s = qt(e.profile, [r[0] * n + r[3] * o, r[1] * n + r[4] * o]);
      return { value: s.value + n * r[2] + o * r[5], exact: s.exact };
    }
    case "offset": {
      const r = qt(e.profile, t);
      return e.distance >= 0 && e.round ? { value: r.value + e.distance * Math.hypot(n, o), exact: r.exact } : e.distance <= 0 ? { value: r.value, exact: e.distance === 0 && r.exact } : Io;
    }
    case "union":
    case "hull":
      return Fs(e.profiles.map((r) => qt(r, t)));
    case "subtract":
      return sl(e.profiles.map((r) => qt(r, t)));
    case "intersect":
      return al(e.profiles.map((r) => qt(r, t)));
    case "minkowski":
      return il(e.profiles.map((r) => qt(r, t)));
    default:
      return Io;
  }
}
function Ft(e, t) {
  const [n, o, r] = t, s = Math.hypot(n, o);
  switch (e.kind) {
    case "empty":
      return br;
    case "box":
      return { value: Math.abs(n) * e.size[0] / 2 + Math.abs(o) * e.size[1] / 2 + Math.abs(r) * e.size[2] / 2, exact: !0 };
    case "cylinder":
      return { value: e.radius * s + Math.abs(r) * e.height / 2, exact: !0 };
    case "frustum":
      return { value: Math.max(e.bottom * s - r * e.height / 2, e.top * s + r * e.height / 2), exact: !0 };
    case "sphere":
      return { value: e.radius * Math.hypot(n, o, r), exact: !0 };
    case "polyhedron": {
      if (e.smooth)
        return { value: _f(Ld(e.smooth), t), exact: !0 };
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, to(a, t));
      return { value: i, exact: !0 };
    }
    case "extrude": {
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, a[0] * n + a[1] * o);
      return { value: i + Math.max(0, r * e.height), exact: !0 };
    }
    case "profile-extrude": {
      if (e.twist !== 0 || e.scaleTop[0] !== 1 || e.scaleTop[1] !== 1)
        return Io;
      const i = qt(e.profile, [n, o]);
      return { value: i.value + Math.max(0, r * e.height), exact: i.exact };
    }
    case "revolve": {
      if (e.angle === 0)
        return br;
      const i = Math.min(Math.abs(e.angle), 360) * Math.PI / 180, [a, c] = e.angle > 0 ? [0, i] : [-i, 0], d = (N) => n * Math.cos(N) + o * Math.sin(N), x = Math.atan2(o, n), b = (N) => i >= 2 * Math.PI - 1e-12 || [N - 2 * Math.PI, N, N + 2 * Math.PI].some((C) => C >= a && C <= c), S = b(x) ? s : Math.max(d(a), d(c)), k = b(x + Math.PI) ? -s : Math.min(d(a), d(c)), y = Fs([qt(e.profile, [S, r]), qt(e.profile, [k, r])]), P = qt(e.profile, [-1, 0]);
      return { value: y.value, exact: y.exact && P.exact && P.value <= ii(0) };
    }
    case "move": {
      const i = Ft(e.shape, t);
      return { value: i.value + to(t, e.vector), exact: i.exact };
    }
    case "scale":
      return Ft(e.shape, [n * e.vector[0], o * e.vector[1], r * e.vector[2]]);
    case "rotate": {
      let i = t;
      for (const [a, c] of [[[0, 0, 1], e.vector[2]], [[0, 1, 0], e.vector[1]], [[1, 0, 0], e.vector[0]]])
        c && (i = Qo(Na(a, c), i));
      return Ft(e.shape, i);
    }
    case "axisRotate":
      return Ft(e.shape, Qo(Na(e.vector, e.angle), t));
    case "mirror": {
      const i = Math.hypot(...e.vector);
      if (i < 1e-12)
        return Ft(e.shape, t);
      const a = e.vector.map((d) => d / i), c = 2 * to(a, t);
      return Ft(e.shape, [n - c * a[0], o - c * a[1], r - c * a[2]]);
    }
    case "affine": {
      const i = e.matrix, a = Ft(e.shape, Qo([i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t));
      return { value: a.value + n * i[3] + o * i[7] + r * i[11], exact: a.exact };
    }
    case "repeat": {
      if (e.count < 1)
        return br;
      const i = Ft(e.shape, t);
      return { value: i.value + Math.max(0, (e.count - 1) * to(t, e.step)), exact: i.exact };
    }
    case "union":
    case "hull":
      return Fs(e.shapes.map((i) => Ft(i, t)));
    case "subtract":
      return sl(e.shapes.map((i) => Ft(i, t)));
    case "intersect":
      return al(e.shapes.map((i) => Ft(i, t)));
    case "minkowski":
      return il(e.shapes.map((i) => Ft(i, t)));
    default:
      return Io;
  }
}
function es(e) {
  const t = [], n = [], o = { min: [], max: [] };
  for (let r = 0; r < 3; r++) {
    const s = [0, 0, 0];
    s[r] = 1;
    const i = Ft(e, s);
    s[r] = -1;
    const a = Ft(e, s);
    n.push(i.exact && Number.isFinite(i.value) ? i.value : void 0), t.push(a.exact && Number.isFinite(a.value) ? -a.value : void 0), o.max.push(i.value), o.min.push(-a.value);
  }
  return { min: t, max: n, limit: o };
}
async function cl(e, t) {
  const n = hn(e);
  if (n.version < 5)
    throw new Error("No recorded library provenance for selected geometry; legacy fields are opaque.");
  if (!["stl", "3mf"].includes(t.format) || typeof t.filename != "string" || !t.filename.trim() || t.filename.length > 240 || /[\u0000-\u001f\u007f/\\]/.test(t.filename) || !(t.format === "stl" ? /\.stl$/i : /\.model$/i).test(t.filename))
    throw new Error("Attribution requires an STL or 3MF model part filename without a path.");
  if (!(t.bytes instanceof Uint8Array) || !t.bytes.byteLength)
    throw new Error("Attribution requires nonempty export bytes.");
  if (!Qc(t.modificationNotes))
    throw new Error("Explicit export modification notes are required.");
  const o = [...t.rootIds ?? n.roots.filter((y) => Ps(n, y))];
  if (!o.length || new Set(o).size !== o.length || o.some((y) => !Ps(n, y)))
    throw new Error("Attribution requires distinct printable document roots.");
  const r = el(n, t.format, o), s = [...r.records], i = r.nodes.map(({ id: y, provenanceIds: P }) => ({ id: y, provenanceIds: [...P] }));
  if (!s.length)
    throw new Error("No recorded library provenance for selected geometry.");
  const a = t.bytes.slice(), { filename: c, format: d } = t, x = t.modificationNotes, b = new TextEncoder().encode(dc(n)), [S, k] = await Promise.all([Mr(a), Mr(b)]);
  return {
    format: "brickwright-model-attribution",
    version: 1,
    scope: "recorded-library-provenance",
    geometryBinding: "caller-supplied-export",
    output: { filename: c, format: d, sha256: S, bytes: a.byteLength, units: "mm", modificationNotes: x },
    project: { id: n.id, title: n.title, sha256: k, hashEncoding: "utf8-serializeDocument" },
    rootIds: o,
    nodes: i,
    records: s,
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
  ], n = uc(e.records);
  n.nonCommercial.length && t.push(`Non-commercial use only: ${n.nonCommercial.join(", ")}. Exported after the user confirmed non-commercial use.`, "");
  for (const { asset: o, selectedFile: r, modificationNotes: s } of e.records)
    t.push(`${o.title} (version ${o.version})`, `  Author: ${o.author}`, `  Licence: ${o.licence.spdx}`, `  Attribution: ${o.licence.attribution}`, `  Source: ${o.sourceUrl}`, `  File: ${r.url ?? r.path} (SHA-256 ${r.sha256})`, `  Changes when inserted: ${s}`, "");
  return t.join(`
`);
}
class Ta {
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
    this.points = t, this.source = n ?? `polygon2d([${t.map((o) => "[" + o.join(", ") + "]").join(", ")}])`;
  }
}
class no {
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
}, ro = class {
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
const ts = Object.freeze({ steps: 2e4, loopIterations: 64, arrayItems: 256, callDepth: 32, astDepth: 128, astNodes: 8192 });
function Ud(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new yr(p("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i = !1, a = !1;
  const c = (L, R, z = "invalid-source") => {
    throw new yr(L, R?.start ?? s, e, z);
  }, d = (L, R) => c(p`Unsupported JSCAD feature “${L}”`, R, "unsupported-feature"), x = (L) => {
    s = L.start, ++o > ts.steps && c(p("JSCAD evaluation budget exceeded"), L, "resource-limit");
  };
  new TextEncoder().encode(e).length > po.sourceBytes && c(p("Source exceeds 32 KiB"));
  let b;
  try {
    b = Pc(e, { ecmaVersion: 2022, sourceType: "module" });
  } catch (L) {
    return L instanceof RangeError && c(p("JSCAD syntax nesting limit exceeded"), void 0, "resource-limit"), c(p("Invalid JavaScript syntax"), { start: L.pos ?? 0 });
  }
  const S = [{ node: b, depth: 0 }];
  let k = 0;
  for (; S.length; ) {
    const L = S.pop();
    (++k > 8192 || L.depth > 128) && c(p("JSCAD syntax tree limit exceeded"), L.node, "resource-limit");
    for (const R of Object.values(L.node))
      for (const z of Array.isArray(R) ? R : [R])
        z && typeof z == "object" && typeof z.type == "string" && S.push({ node: z, depth: L.depth + 1 });
  }
  const y = (L) => (["__proto__", "prototype", "constructor"].includes(L) && d(L), L), P = () => /* @__PURE__ */ Object.create(null), N = (L) => typeof L == "object" && L !== null && Object.getPrototypeOf(L) === null, C = (L) => ((typeof L != "number" || !Number.isFinite(L) || Math.abs(L) > 1e9) && c(p("Expected a finite JSCAD number")), L), _ = (L) => ((!Array.isArray(L) || L.length > ts.arrayItems) && c(p("Expected a bounded JSCAD array")), L), F = (L, R = 3) => {
    const z = _(L);
    return z.length !== R && c(p`Expected a JSCAD vector with ${R} components`), z.map(C);
  }, E = (L) => (L.length > ts.arrayItems && c(p("JSCAD array limit exceeded"), void 0, "resource-limit"), L), j = (L, R) => (L.length > po.sourceBytes && c(p("JSCAD expanded source limit exceeded"), void 0, "resource-limit"), new Ta(L, R));
  function Z(L) {
    const R = [], z = (de, U = 0) => {
      if (U > 32 && c(p("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(de))
        for (const fe of de)
          z(fe, U + 1);
      else de instanceof Ta ? R.push(de) : c(p("Expected JSCAD solid geometry"));
      R.length > 256 && c(p("JSCAD array limit exceeded"), void 0, "resource-limit");
    };
    for (const de of L)
      z(de);
    return R;
  }
  const Q = (L) => (L.length > po.sourceBytes && c(p("JSCAD generated profile exceeds source budget"), void 0, "resource-limit"), new rn([], L)), H = (L, R) => (R.length || c(p("JSCAD construction returned no solids")), R.length === 1 && L !== "hull" ? R[0] : j(`${L}(${R.map((z) => z.source).join(", ")})`)), W = new ro(), X = P(), ne = P();
  X.exports = ne, W.values.set("module", X), W.values.set("exports", ne), W.values.set("require", new wn("require")), W.values.set("Math", new wn("Math")), W.values.set("undefined", void 0);
  function ae(L, R) {
    y(R);
    const z = L.find(R);
    return z || c(p`Unknown JSCAD name “${R}”`), z.values.get(R);
  }
  function te(L, R) {
    if (y(R), L instanceof wn)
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
    return typeof z != "string" && typeof z != "number" && d("computed property", L), y(String(z));
  }
  function ue(L, R, z, de = !1) {
    if (L.type === "Identifier") {
      y(L.name), z.values.set(L.name, R), de && z.constants.add(L.name);
      return;
    }
    if (L.type === "AssignmentPattern") {
      ue(L.left, R === void 0 ? f(L.right, z) : R, z, de);
      return;
    }
    if (L.type === "ObjectPattern") {
      for (const U of L.properties)
        (U.type !== "Property" || U.computed) && d("destructuring", U), ue(U.value, te(R, String(U.key.name ?? U.key.value)), z, de);
      return;
    }
    if (L.type === "ArrayPattern") {
      const U = _(R);
      L.elements.forEach((fe, ye) => {
        fe && ue(fe, U[ye], z, de);
      });
      return;
    }
    d(L.type, L);
  }
  function u(L, R, z) {
    if (L.type === "Identifier") {
      const de = z.find(y(L.name));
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
        return ae(R, L.name);
      case "ArrayExpression": {
        const z = [];
        for (const de of L.elements)
          de || d("array holes", L), de.type === "SpreadElement" ? z.push(..._(f(de.argument, R))) : z.push(f(de, R)), E(z);
        return z;
      }
      case "ObjectExpression": {
        const z = P();
        for (const de of L.properties) {
          if (de.type === "SpreadElement") {
            const U = f(de.argument, R);
            if (!N(U))
              return d("object spread requires a record", de);
            for (const [fe, ye] of Object.entries(U))
              z[y(fe)] = ye;
            continue;
          }
          (de.type !== "Property" || de.kind !== "init" || de.method || de.computed) && d("object property", de), z[y(String(de.key.name ?? de.key.value))] = f(de.value, R);
        }
        return z;
      }
      case "MemberExpression":
        return te(f(L.object, R), ce(L, R));
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return (L.async || L.generator) && d("async/generator", L), new zn(L, R);
      case "CallExpression": {
        const z = f(L.callee, R), de = [];
        for (const U of L.arguments)
          U.type === "SpreadElement" ? de.push(..._(f(U.argument, R))) : de.push(f(U, R)), E(de);
        return s = L.start, M(z, de);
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
        return L.operator === "!" ? !z : L.operator === "-" ? C(-C(z)) : L.operator === "+" ? C(z) : d(L.operator, L);
      }
      case "AssignmentExpression": {
        const z = L.operator === "=" ? f(L.right, R) : m(L.operator.slice(0, -1), f(L.left, R), f(L.right, R));
        return u(L.left, z, R), z;
      }
      case "UpdateExpression": {
        const z = C(f(L.argument, R)), de = z + (L.operator === "++" ? 1 : -1);
        return u(L.argument, de, R), L.prefix ? de : z;
      }
      default:
        return d(L.type, L);
    }
  }
  function l(L, R) {
    for (const z of L)
      z.type === "FunctionDeclaration" && ((z.async || z.generator) && d("async/generator", z), R.values.set(y(z.id.name), new zn(z, R)));
    for (const z of L) {
      const de = w(z, R);
      if (de)
        return de;
    }
  }
  function w(L, R) {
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
        return l(L.body, new ro(R));
      case "EmptyStatement":
        return;
      case "IfStatement":
        return f(L.test, R) ? w(L.consequent, R) : L.alternate ? w(L.alternate, R) : void 0;
      case "ForStatement": {
        const z = new ro(R);
        L.init && (L.init.type === "VariableDeclaration" ? w(L.init, z) : f(L.init, z));
        let de = 0;
        for (; !L.test || f(L.test, z); ) {
          ++de > 64 && c(p("JSCAD loop limit exceeded"), L, "resource-limit");
          const U = w(L.body, z);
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
          ue(z.local, z.type === "ImportSpecifier" ? te(new wn(""), z.imported.name) : new wn(""), R);
        return;
      case "ExportNamedDeclaration":
        if (L.source)
          return d("re-export", L);
        if (L.declaration) {
          w(L.declaration, R);
          const z = X.exports;
          if (!N(z))
            return d("module exports", L);
          if (L.declaration.type === "VariableDeclaration")
            for (const de of L.declaration.declarations) {
              if (de.id.type !== "Identifier")
                return d("export destructuring", de);
              z[de.id.name] = ae(R, de.id.name);
            }
          else
            z[L.declaration.id.name] = ae(R, L.declaration.id.name);
        } else
          for (const z of L.specifiers) {
            if (!N(X.exports))
              return d("module exports", L);
            X.exports[z.exported.name] = ae(R, z.local.name);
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
  function M(L, R) {
    ++r > 32 && c(p("JSCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (L instanceof zn) {
        const U = new ro(L.scope);
        return L.node.id && U.values.set(L.node.id.name, L), L.node.params.forEach((fe, ye) => ue(fe, R[ye], U)), L.node.body.type === "BlockStatement" ? l(L.node.body.body, U)?.value : f(L.node.body, U);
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
          fe.normal = [0, 0, 0].map((ye, ge) => ge === U ? 1 : 0), R = [fe, ...R], z = "transforms.mirror";
        } else {
          const fe = C(R[0]);
          if (fe <= 0)
            return d("axis scale requires a positive factor");
          R = [[1, 1, 1].map((ye, ge) => ge === U ? fe : 1), ...R.slice(1)], z = "transforms.scale";
        }
      }
      if (z.startsWith("transforms.")) {
        const U = [], fe = (ye, ge = 0) => {
          ge > 32 && c(p("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(ye) ? ye.forEach((xe) => fe(xe, ge + 1)) : (U.push(ye), E(U));
        };
        R.slice(1).forEach((ye) => fe(ye)), R = [R[0], ...U];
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
            return E([...U, ...R]), U.push(...R), U.length;
          case "array.concat":
            return E(U.concat(...R.map((fe) => Array.isArray(fe) ? fe : [fe])));
          case "array.slice":
            return U.slice(R[0] === void 0 ? 0 : C(R[0]), R[1] === void 0 ? void 0 : C(R[1]));
          case "array.map":
            return E(U.map((fe, ye) => M(R[0], [fe, ye, U])));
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
        let ye;
        if (U === "fromAngleRadians") {
          const ge = C(R[1]);
          ye = [Math.cos(ge), Math.sin(ge)];
        } else if (U === "normal") {
          const ge = F(R[1], 2);
          ye = [-ge[1], ge[0]];
        } else if (U === "scale") {
          const ge = F(R[1], 2), xe = C(R[2]);
          ye = ge.map((De) => De * xe);
        } else
          return d(z);
        return fe[0] = C(ye[0]), fe[1] = C(ye[1]), fe;
      }
      if (["primitives.rectangle", "primitives.circle", "primitives.ellipse"].includes(z)) {
        const U = R[0] === void 0 ? P() : R[0];
        if (!N(U) || R.length > 1)
          return d(`${z} arguments`);
        const fe = z === "primitives.rectangle", ye = fe ? ["size", "center"] : ["radius", "center", "segments"];
        for (const Ae of Object.keys(U))
          if (!ye.includes(Ae))
            return d(`${z}.${Ae}`);
        const ge = F(U.center ?? [0, 0], 2), xe = fe ? F(U.size ?? [2, 2], 2) : z === "primitives.circle" ? [C(U.radius ?? 1), C(U.radius ?? 1)] : F(U.radius ?? [1, 1], 2);
        if (xe.some((Ae) => Ae <= 0) && c(p("Expected positive JSCAD profile dimensions")), fe) {
          const [Ae, _e] = xe.map((Ve) => Ve / 2);
          return new rn([[-Ae, -_e], [Ae, -_e], [Ae, _e], [-Ae, _e]].map((Ve) => Ve.map((qe, Qe) => C(qe + ge[Qe]))));
        }
        const De = C(U.segments ?? 32);
        return (!Number.isInteger(De) || De < 3 || De > 256) && c(p("JSCAD profile segments must be an integer from 3 to 256")), new rn(Array.from({ length: De }, (Ae, _e) => {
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
          const _e = U.map((Ve) => Q(`affine2d(${[Ae[0], Ae[4], Ae[12], Ae[1], Ae[5], Ae[13]].join(",")}, ${Ve.source})`));
          return _e.length === 1 ? _e[0] : _e;
        }
        if (z === "transforms.mirror") {
          const Ae = R[0];
          if (!N(Ae) || Object.keys(Ae).some((Mt) => !["normal", "origin"].includes(Mt)))
            return d(z + " options");
          const _e = F(Ae.normal ?? [0, 0, 1]), Ve = F(Ae.origin ?? [0, 0, 0]);
          if (Ve[2] !== 0 || _e[2] !== 0 && (_e[0] !== 0 || _e[1] !== 0))
            return d("profile mirror outside XY plane");
          if (_e[2] !== 0)
            return R.length === 2 ? R[1] : R.slice(1);
          const [qe, Qe] = _e, Le = qe * qe + Qe * Qe;
          Le || c(p("Transform axis must be nonzero"));
          const We = [1 - 2 * qe * qe / Le, -2 * qe * Qe / Le, 0, -2 * qe * Qe / Le, 1 - 2 * Qe * Qe / Le, 0];
          We[2] = Ve[0] - We[0] * Ve[0] - We[1] * Ve[1], We[5] = Ve[1] - We[3] * Ve[0] - We[4] * Ve[1];
          const $t = U.map((Mt) => Q(`affine2d(${We.join(",")}, ${Mt.source})`));
          return $t.length === 1 ? $t[0] : $t;
        }
        const fe = z.slice(11);
        let ye = [0, 0], ge = [1, 1], xe = 0;
        if (fe === "translate") {
          const Ae = _(R[0]);
          Ae.length === 3 && C(Ae[2]) === 0 ? ye = F(Ae.slice(0, 2), 2) : ye = F(Ae, 2);
        } else if (fe === "translateX" || fe === "translateY")
          ye[fe === "translateX" ? 0 : 1] = C(R[0]);
        else if (fe === "scale") {
          const Ae = _(R[0]);
          if (Ae.length > 3)
            return d("scale factor vector");
          if (ge = F([...Ae, ...Array(3 - Ae.length).fill(1)]).slice(0, 2), ge.some((_e) => _e === 0))
            return new rn([]);
        } else if (fe === "rotateZ")
          xe = C(R[0]);
        else if (fe === "rotate") {
          const Ae = F(R[0]);
          if (Ae[0] !== 0 || Ae[1] !== 0)
            return d("profile rotation outside XY plane");
          xe = Ae[2];
        } else
          return d(z);
        const De = U.map((Ae) => Q(`move2d(${ye.join(", ")}, rotate2d(${xe * 180 / Math.PI}, scale2d(${ge.join(", ")}, ${Ae.source})))`));
        return De.length === 1 ? De[0] : De;
      }
      if (z === "geometries.geom3.create")
        return R.length ? d("geom3.create with polygons") : j("empty()");
      if (z === "primitives.polyhedron") {
        const U = R[0];
        if (!N(U) || Object.keys(U).some((xe) => !["points", "faces", "orientation"].includes(xe)) || R.length !== 1)
          return d("polyhedron options");
        const fe = _(U.points).map((xe) => F(xe)), ye = _(U.faces).map((xe) => _(xe).map(C)), ge = U.orientation ?? "outward";
        return ["outward", "inward"].includes(ge) ? j(`polyhedron([${fe.map((xe) => "[" + xe.join(",") + "]").join(",")}],[${ye.map((xe) => "[" + (ge === "inward" ? [...xe].reverse() : xe).join(",") + "]").join(",")}])`) : d("polyhedron orientation");
      }
      if (z === "primitives.polygon") {
        const U = R[0];
        return !N(U) || Object.keys(U).some((fe) => !["points", "closed"].includes(fe)) || U.closed === !1 ? d("primitives.polygon options") : new rn(_(U.points).map((fe) => F(fe, 2)));
      }
      if (["maths.mat4.create", "maths.mat4.fromTranslation", "maths.mat4.fromScaling"].includes(z)) {
        const U = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        if (z === "maths.mat4.create")
          return R.length ? d(z) : U;
        const fe = _(R[0]), ye = F(R[1]);
        if (fe.length !== 16 || R.length !== 2)
          return d(z);
        if (z === "maths.mat4.fromTranslation")
          for (let ge = 0; ge < 3; ge++)
            U[12 + ge] = ye[ge];
        else
          for (let ge = 0; ge < 3; ge++)
            U[ge * 5] = ye[ge];
        return U.forEach((ge, xe) => fe[xe] = ge), fe;
      }
      if (z === "extrusions.slice.transform") {
        const U = _(R[0]).map(C), fe = R[1];
        return R.length !== 2 || !(fe instanceof no) || U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1 ? d("slice affine matrix") : new no(fe.points.map((ye) => [0, 1, 2].map((ge) => C(U[ge] * ye[0] + U[4 + ge] * ye[1] + U[8 + ge] * ye[2] + U[12 + ge]))));
      }
      if (z === "extrusions.slice.fromPoints") {
        if (R.length !== 1)
          return d(z);
        const U = _(R[0]).map((fe) => {
          const ye = _(fe);
          return ye.length === 2 ? [...F(ye, 2), 0] : F(ye);
        });
        return U.length < 3 && c(p("Loft needs matching planar XY sections ordered along Z")), new no(U);
      }
      if (z === "extrusions.extrudeFromSlices") {
        const U = R[0];
        if (!N(U) || R.length !== 2 || Object.keys(U).some((xe) => !["numberOfSlices", "callback", "capStart", "capEnd", "close", "repair"].includes(xe)) || !(U.callback instanceof zn))
          return d("extrudeFromSlices options/callback");
        if (U.capStart !== void 0 && U.capStart !== !0 || U.capEnd !== void 0 && U.capEnd !== !0 || U.close !== void 0 && U.close !== !1 || U.repair !== void 0 && typeof U.repair != "boolean")
          return d("uncapped or closed slice loft");
        const fe = C(U.numberOfSlices ?? 2);
        (!Number.isInteger(fe) || fe < 2) && c(p("Loft needs matching planar XY sections ordered along Z")), fe > 128 && c(p("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        const ye = [];
        let ge = 0;
        for (let xe = 0; xe < fe; xe++) {
          const De = M(U.callback, [xe / (fe - 1), xe, R[1]]);
          if (De === null) {
            if (xe === 0 || xe === fe - 1)
              return d("skipped loft end cap");
            continue;
          }
          if (!(De instanceof no))
            return d("extrudeFromSlices callback must return a slice or null");
          ye.push(De.points), ge += De.points.length, ge > 4096 && c(p("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        }
        if (ye.length >= 2) {
          const xe = ye[0], De = xe[0];
          if (xe.reduce((_e, Ve, qe) => {
            const Qe = xe[(qe + 1) % xe.length];
            return _e + (Ve[0] - De[0]) * (Qe[1] - De[1]) - (Qe[0] - De[0]) * (Ve[1] - De[1]);
          }, 0) * (ye.at(-1)[0][2] - De[2]) < 0)
            return d("inside-out slice loft");
        }
        return j(`loft([${ye.map((xe) => "[" + xe.map((De) => "[" + De.join(",") + "]").join(",") + "]").join(",")}])`);
      }
      if (z === "extrusions.extrudeLinear") {
        const U = R[0], fe = R[1];
        return !N(U) || !(fe instanceof rn) || Object.keys(U).some((ye) => !["height", "twistAngle", "twistSteps"].includes(ye)) || R.length !== 2 ? d("extrusions.extrudeLinear options/profile") : (C(U.twistAngle ?? 0) !== 0 && (a = !0), j(`extrudeProfile(${C(U.height ?? 1)}, ${fe.source}, ${C(U.twistAngle ?? 0) * 180 / Math.PI}, ${C(U.twistSteps ?? 1)})`));
      }
      if (z === "extrusions.extrudeRotate") {
        const U = R[0], fe = R[1];
        if (!N(U) || !(fe instanceof rn) || Object.keys(U).some((xe) => !["angle", "startAngle", "segments", "overflow"].includes(xe)) || R.length !== 2 || U.overflow !== void 0 && U.overflow !== "cap")
          return d("extrusions.extrudeRotate options/profile");
        a = !0;
        const ye = C(U.angle ?? 2 * Math.PI), ge = C(U.startAngle ?? 0);
        return ye <= 0 || ye > 2 * Math.PI || ge < 0 || ge + ye > 2 * Math.PI + 1e-10 ? d("extrudeRotate angle interval") : j(`rotate([0,0,${ge * 180 / Math.PI}], revolve(${fe.source}, ${ye * 180 / Math.PI}, ${C(U.segments ?? 12)}))`);
      }
      if (z === "geometries.geom2.create")
        return R.length ? d("geom2.create with sides") : Q("union2d()");
      if (["hulls.hull", "hulls.hullChain", "booleans.union", "booleans.subtract", "booleans.intersect"].includes(z)) {
        const U = [], fe = (ye) => {
          Array.isArray(ye) ? ye.forEach(fe) : U.push(ye);
        };
        if (R.forEach(fe), U.some((ye) => ye instanceof rn)) {
          if (!U.every((xe) => xe instanceof rn))
            return d("mixed 2D profiles and 3D solids");
          const ye = U, ge = z === "hulls.hull" ? "hull2d" : z === "booleans.subtract" ? "subtract2d" : z === "booleans.intersect" ? "intersect2d" : "union2d";
          return z === "hulls.hullChain" ? ye.length < 2 ? d("hullChain needs two profiles") : Q(`union2d(${ye.slice(1).map((xe, De) => `hull2d(${ye[De].source},${xe.source})`).join(",")})`) : Q(`${ge}(${ye.map((xe) => xe.source).join(",")})`);
        }
        if (z === "hulls.hullChain") {
          const ye = Z(R);
          return ye.length < 2 ? d("hullChain needs two solids") : H("union", ye.slice(1).map((ge, xe) => H("hull", [ye[xe], ge])));
        }
      }
      if (z === "hulls.hull")
        return H("hull", Z(R));
      const de = { "booleans.union": "union", "booleans.subtract": "subtract", "booleans.intersect": "intersect" };
      if (de[z])
        return H(de[z], Z(R));
      if (z === "colors.colorize") {
        i = !0;
        const U = F(R[0], Array.isArray(R[0]) ? R[0].length : 3);
        if (U.length < 3 || U.length > 4 || U.some((ge) => ge < 0 || ge > 1) || U.length === 4 && U[3] !== 1)
          return d("colorize alpha/color");
        const fe = "#" + U.slice(0, 3).map((ge) => Math.round(ge * 255).toString(16).padStart(2, "0")).join(""), ye = Z(R.slice(1)).map((ge) => j(ge.source, fe));
        return ye.length === 1 ? ye[0] : ye;
      }
      if (z === "primitives.torus") {
        const U = R[0] === void 0 ? P() : R[0];
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !["innerRadius", "outerRadius", "innerSegments", "outerSegments", "innerRotation", "outerRotation", "startAngle"].includes(ge)))
          return d("torus options");
        const fe = C(U.outerRotation ?? 2 * Math.PI), ye = C(U.startAngle ?? 0);
        return fe <= 0 || fe > 2 * Math.PI || ye < 0 || ye >= 2 * Math.PI ? d("torus angle interval") : j(`torus(${C(U.outerRadius ?? 4)},${C(U.innerRadius ?? 1)},${C(U.innerSegments ?? 32)},${C(U.outerSegments ?? 32)},${C(U.innerRotation ?? 0) * 180 / Math.PI},${fe * 180 / Math.PI},${ye * 180 / Math.PI})`);
      }
      if (z === "primitives.ellipsoid" || z === "primitives.roundedCylinder") {
        const U = R[0] === void 0 ? P() : R[0], fe = z === "primitives.ellipsoid";
        if (!N(U) || R.length > 1 || Object.keys(U).some((ge) => !(fe ? ["radius", "center", "segments"] : ["radius", "height", "roundRadius", "center", "segments"]).includes(ge)))
          return d(z + " options");
        let ye = fe ? `ellipsoid(${F(U.radius ?? [1, 1, 1]).join(",")},${C(U.segments ?? 32)})` : `roundedCylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},${C(U.roundRadius ?? 0.2)},${C(U.segments ?? 32)})`;
        return !fe && U.roundRadius === 0 && (ye = `cylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},32)`), U.center !== void 0 && (ye = `move([${F(U.center).join(",")}],${ye})`), j(ye);
      }
      if (z.startsWith("primitives.")) {
        const U = R[0] === void 0 ? P() : R[0];
        if (!N(U) || R.length > 1)
          return d(`${z} arguments`);
        const fe = z.slice(11), ye = fe === "cuboid" ? ["size", "center"] : fe === "cube" ? ["size", "center"] : fe === "cylinder" ? ["radius", "height", "segments", "center"] : fe === "sphere" ? ["radius", "segments", "center"] : fe === "cylinderElliptic" ? ["startRadius", "endRadius", "height", "segments", "center", "startAngle", "endAngle"] : [];
        if (!ye.length)
          return d(z);
        for (const De of Object.keys(U))
          if (!ye.includes(De))
            return d(`${z}.${De}`);
        const ge = C(U.segments ?? 32);
        let xe;
        if (fe === "cube") {
          const De = C(U.size ?? 2);
          xe = `box(${De}, ${De}, ${De})`;
        } else if (fe === "cuboid")
          xe = `box(${F(U.size ?? [2, 2, 2]).join(", ")})`;
        else if (fe === "cylinderElliptic") {
          const De = F(U.startRadius ?? [1, 1], 2), Ae = F(U.endRadius ?? [1, 1], 2), _e = U.startAngle !== void 0 || U.endAngle !== void 0;
          if ([De, Ae].some((Ve) => Ve.some((qe) => qe === 0) && Ve.some((qe) => qe > 0)))
            return d("cylinderElliptic line end");
          if (_e || De[0] !== De[1] || Ae[0] !== Ae[1]) {
            if (!Number.isInteger(ge))
              return d("fractional elliptic tessellation");
            const Ve = C(U.startAngle ?? 0), qe = C(U.endAngle ?? 2 * Math.PI);
            if (Ve < 0 || qe < 0)
              return d(p("Negative elliptical angles are not supported"));
            const Qe = 2 * Math.PI;
            let Le = qe % Qe - Ve % Qe;
            Le <= 0 && (Le += Qe);
            const We = Math.floor(ge * Le / Qe);
            if (We < 1)
              return d(p("Elliptical sector needs at least one angular segment"));
            xe = `ellipticFrustum(${De.join(",")},${Ae.join(",")},${C(U.height ?? 2)},${ge}${_e ? `,${Ve * 180 / Math.PI},${(Le === Qe ? Ve : qe) * 180 / Math.PI},${We}` : ""})`;
          } else
            xe = `frustum(${De[0]},${Ae[0]},${C(U.height ?? 2)},${ge})`;
        } else fe === "cylinder" ? xe = `cylinder(${C(U.radius ?? 1)}, ${C(U.height ?? 2)}, ${ge})` : xe = `sphere(${C(U.radius ?? 1)}, ${ge})`;
        return U.center !== void 0 && (xe = `move([${F(U.center).join(", ")}], ${xe})`), j(xe);
      }
      if (z === "transforms.transform") {
        const U = _(R[0]).map(C);
        if (U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1)
          return d("affine matrix");
        const fe = [U[0], U[4], U[8], U[12], U[1], U[5], U[9], U[13], U[2], U[6], U[10], U[14]], ye = Z(R.slice(1)).map((ge) => j(`affine([${fe.join(",")}],${ge.source})`, ge.color));
        return ye.length === 1 ? ye[0] : ye;
      }
      if (z === "transforms.mirror") {
        const U = R[0];
        if (!N(U) || Object.keys(U).some((xe) => !["normal", "origin"].includes(xe)))
          return d(z + " options");
        const fe = F(U.normal ?? [0, 0, 1]), ye = F(U.origin ?? [0, 0, 0]), ge = Z(R.slice(1)).map((xe) => j(`move([${ye.join(",")}],mirror([${fe.join(",")}],move([${ye.map((De) => -De).join(",")}],${xe.source})))`, xe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      if (z.startsWith("transforms.")) {
        const U = z.slice(11), fe = U.startsWith("translate") ? "move" : U.startsWith("rotate") ? "rotate" : U === "scale" ? "scale" : void 0;
        if (!fe)
          return d(z);
        let ye;
        if (U === "scale") {
          const xe = _(R[0]);
          if (xe.length > 3)
            return d("scale factor vector");
          ye = F([...xe, ...Array(3 - xe.length).fill(1)]);
        } else if (["translate", "rotate"].includes(U))
          ye = F(R[0]);
        else if (/^(translate|rotate)[XYZ]$/.test(U))
          ye = [0, 0, 0], ye["XYZ".indexOf(U.at(-1))] = C(R[0]);
        else
          return d(z);
        fe === "rotate" && (ye = ye.map((xe) => xe * 180 / Math.PI));
        const ge = Z(R.slice(1)).map((xe) => j(`${fe}([${ye.join(", ")}], ${xe.source})`, xe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      return d(z);
    } finally {
      r--;
    }
  }
  l(b.body, W);
  const T = y(n.entryPoint ?? "main"), K = X.exports, B = K instanceof zn && T === "main" ? K : N(K) ? K[T] : void 0;
  B instanceof zn || c(p`JSCAD file must export the function “${T}”`);
  const Y = P(), V = {}, re = /* @__PURE__ */ new Map();
  if (N(K) && K.getParameterDefinitions) {
    const L = _(M(K.getParameterDefinitions, []));
    for (const R of L)
      (!N(R) || typeof R.name != "string") && c(p("Invalid JSCAD parameter definition")), R.type !== "group" && (y(R.name), ["number", "boolean", "string"].includes(typeof R.initial) || c(p("JSCAD parameter needs a scalar initial value")), Object.hasOwn(Y, R.name) && c(p("Duplicate JSCAD parameter definition")), re.set(R.name, R), Y[R.name] = R.initial, V[R.name] = R.initial);
  }
  for (const [L, R] of Object.entries(t)) {
    Object.hasOwn(Y, L) || c(p`Unknown JSCAD parameter “${L}”`);
    let z = R;
    typeof Y[L] == "number" && typeof R == "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(R.trim()) && (z = Number(R)), typeof Y[L] == "boolean" && typeof R == "string" && ["true", "false"].includes(R.trim()) && (z = R.trim() === "true"), typeof z != typeof Y[L] && c(p`Invalid JSCAD parameter “${L}”`), typeof z == "number" && C(z), Y[L] = z, V[L] = z;
  }
  for (const [L, R] of re) {
    const z = Y[L];
    typeof z == "number" && (R.type === "int" && !Number.isInteger(z) || typeof R.min == "number" && z < R.min || typeof R.max == "number" && z > R.max) && c(p`JSCAD parameter “${L}” is outside its declared range`), Array.isArray(R.values) && !R.values.includes(z) && c(p`Invalid JSCAD parameter “${L}”`);
  }
  const q = n.arguments ? [...n.arguments] : [Y];
  if (n.arguments) {
    q.length > 64 && c(p("JSCAD argument limit exceeded"));
    for (const L of q)
      typeof L == "number" ? C(L) : (typeof L != "string" && typeof L != "boolean" || typeof L == "string" && L.length > 1024) && c(p("Invalid JSCAD entry argument"));
  }
  const le = Z([M(B, q)]);
  le.length || c(p("JSCAD construction returned no solids"));
  const pe = [p("JSCAD conversion is an evaluated snapshot; keep the original source for parametric edits.")];
  a && pe.push(p("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.")), le.length > 1 && pe.push(p("Multiple JSCAD outputs are combined into one rigid body in the code editor.")), i && pe.push(p("Only whole-output JSCAD colours are retained in conversion metadata; face colours are not converted."));
  const ve = pe.map((L, R) => ({ id: R === 0 ? "jscad.parameters.snapshot" : L === p("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.") ? "jscad.extrusion.tessellation" : L === p("Multiple JSCAD outputs are combined into one rigid body in the code editor.") ? "jscad.outputs.combined" : "jscad.appearance.face-colours", message: L })), Ie = (L) => {
    const R = { version: 1, language: "brickwright-cad-script", parameters: {}, source: `// Converted JSCAD snapshot. Units: millimetres; rotations converted to degrees.
${ve.map((z) => "// Import notice: " + JSON.stringify(z)).join(`
`)}
return ${L.source.replace(/,\s*(?=(?:box|cylinder|sphere|move|rotate|scale|union|subtract|intersect)\()/g, `,
  `)};
` };
    try {
      Ht(R);
    } catch (z) {
      c(p`Converted JSCAD construction: ${z instanceof yr ? z.detail : z instanceof Error ? z.message : String(z)}`, B.node);
    }
    return R;
  };
  return { program: Ie(H("union", le)), outputs: le.map((L) => ({ program: Ie(L), ...L.color ? { color: L.color } : {} })), warnings: pe, notices: ve, parameters: V, evaluatedSnapshot: !0 };
}
const Br = 60, Vd = /* @__PURE__ */ new Set([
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
  function o() {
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
        a.push(o()), n();
        const c = e[t++];
        if (c === ")")
          break;
        if (c !== ",")
          throw new SyntaxError("Unexpected end of a CAD Script call");
      }
    return mr(i, a);
  }
  const s = o();
  if (typeof s == "string")
    throw new SyntaxError("Expected a CAD Script call");
  return s;
}
const mr = (e, t) => ({ name: e, args: t, text: `${e}(${t.map((n) => typeof n == "string" ? n : n.text).join(", ")})` });
function wo(e) {
  const t = e.args.map((n) => typeof n == "string" ? n : wo(n));
  if (e.name === "union" && t.length > Br)
    return wo(mr("union", _a(t).map((n) => n.length === 1 ? n[0] : mr("union", n))));
  if (e.name === "subtract" && t.length > Br) {
    const [n, ...o] = t;
    return mr("subtract", [n, ..._a(o).map((r) => r.length === 1 ? r[0] : wo(mr("union", r)))]);
  }
  return mr(e.name, t);
}
const _a = (e) => Array.from({ length: Math.ceil(e.length / Br) }, (t, n) => e.slice(n * Br, (n + 1) * Br));
function Kd(e) {
  const t = wo(Jd(e)), n = /* @__PURE__ */ new Map(), o = (d) => {
    const x = (n.get(d.text) ?? 0) + 1;
    if (n.set(d.text, x), x === 1)
      for (const b of d.args)
        typeof b != "string" && o(b);
  };
  o(t);
  const r = /* @__PURE__ */ new Map(), s = [], i = po.statements - 1, a = (d) => {
    const x = r.get(d.text);
    if (x)
      return x;
    const b = `${d.name}(${d.args.map((k) => typeof k == "string" ? k : a(k)).join(", ")})`;
    if (d === t || n.get(d.text) < 2 || !Vd.has(d.name) || b.length < 24 || s.length >= i)
      return b;
    const S = `part${r.size + 1}`;
    return r.set(d.text, S), s.push(`let ${S} = ${b};`), S;
  }, c = a(t);
  return [...s, `return ${c};`].join(`
`);
}
const Bs = 24, qd = 0.01, Yd = 64, Ut = (e, t) => [e[0] - t[0], e[1] - t[1]], Xn = (e) => Math.hypot(e[0], e[1]), An = (e) => {
  const t = Xn(e);
  return [e[0] / t, e[1] / t];
};
function ai(e, t, n = Bs, o = qd, r = Yd) {
  const s = Math.abs(t), i = Math.ceil(n * s / Math.PI), a = e > o && s > 1e-9 ? Math.ceil(s / (2 * Math.acos(Math.max(-1, 1 - o / e)))) : 2, c = Math.max(2, Math.min(r, Math.max(i, a)));
  return c % 2 === 1 && c < r ? c + 1 : c;
}
function ll(e, t, n, o) {
  const r = Xn(Ut(e, n)), s = Math.atan2(e[1] - n[1], e[0] - n[0]), i = ai(r, o), a = Ut(t, n), c = Math.sign(o);
  return { points: Array.from({ length: i }, (d, x) => x === i - 1 ? t : [n[0] + r * Math.cos(s + o * (x + 1) / i), n[1] + r * Math.sin(s + o * (x + 1) / i)]), tangent: An([-a[1] * c, a[0] * c]) };
}
function ci(e, t, n) {
  const o = Ut(t, e), r = Xn(o), s = An(o);
  if (Math.abs(n) < 1e-12)
    return { points: [t], tangent: s };
  const i = Math.abs(n), a = (r * r / 4 + i * i) / (2 * i), c = [-s[1], s[0]], d = Math.sign(n), x = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2], b = [x[0] + c[0] * d * (i - a), x[1] + c[1] * d * (i - a)];
  return ll(e, t, b, -d * 4 * Math.atan(2 * i / r));
}
const Gd = (e, t, n) => ci(e, t, -n * Xn(Ut(t, e)) / 2);
function Wd(e, t, n) {
  const o = Xn(Ut(t, e)) / 2, r = Math.abs(n);
  if (!(o < 1e-9 || r < o - 1e-9))
    return ci(e, t, Math.sign(n) * (r - Math.sqrt(Math.max(0, r * r - o * o))));
}
function Xd(e, t, n) {
  const o = An(n), r = Ut(t, e), s = [-o[1], o[0]], i = s[0] * r[0] + s[1] * r[1], a = o[0] * r[0] + o[1] * r[1];
  if (Math.abs(i) < 1e-9 * Math.max(1, Xn(r)) && a > 0)
    return { points: [t], tangent: o };
  const c = (r[0] * r[0] + r[1] * r[1]) / (2 * i), d = [e[0] + s[0] * c, e[1] + s[1] * c];
  return ll(e, t, d, 2 * Math.atan2(i, a));
}
function Hd(e) {
  const n = Array.from({ length: 32 }, (r, s) => {
    let i = e;
    const a = (s + 1) / 32;
    for (; i.length > 1; )
      i = i.slice(1).map((c, d) => [i[d][0] + (c[0] - i[d][0]) * a, i[d][1] + (c[1] - i[d][1]) * a]);
    return i[0];
  });
  n[31] = e.at(-1);
  let o = e.length - 2;
  for (; o > 0 && Xn(Ut(e.at(-1), e[o])) < 1e-12; )
    o--;
  return { points: n, tangent: An(Ut(e.at(-1), e[o])) };
}
function Zd(e, t, n, o, r, s) {
  const i = r * Math.PI / 180, a = Math.cos(i), c = Math.sin(i);
  return Array.from({ length: s }, (d, x) => {
    const b = 2 * Math.PI * x / s, S = n * Math.cos(b), k = o * Math.sin(b);
    return [e + S * a - k * c, t + S * c + k * a];
  });
}
function Qd(e, t, n, o, r, s, i) {
  const a = r * Math.PI / 180, c = Math.cos(a), d = Math.sin(a), x = (e[0] - t[0]) / 2, b = (e[1] - t[1]) / 2, S = c * x + d * b, k = -d * x + c * b, y = Math.max(1, Math.sqrt(S * S / (n * n) + k * k / (o * o)));
  n *= y, o *= y;
  const P = Math.sqrt(Math.max(0, (n * n * o * o - n * n * k * k - o * o * S * S) / (n * n * k * k + o * o * S * S))) * (s === !i ? -1 : 1), N = P * n * k / o, C = -P * o * S / n, _ = [c * N - d * C + (e[0] + t[0]) / 2, d * N + c * C + (e[1] + t[1]) / 2], F = Math.atan2((k - C) / o, (S - N) / n), E = Math.atan2((-k - C) / o, (-S - N) / n);
  let j = E - F;
  i && j > 0 && (j -= 2 * Math.PI), !i && j < 0 && (j += 2 * Math.PI);
  const Z = (ne) => [_[0] + n * Math.cos(ne) * c - o * Math.sin(ne) * d, _[1] + n * Math.cos(ne) * d + o * Math.sin(ne) * c], Q = ai(Math.max(n, o), j), H = Math.sign(j), W = -n * Math.sin(E) * H, X = o * Math.cos(E) * H;
  return { points: Array.from({ length: Q }, (ne, ae) => ae === Q - 1 ? t : Z(F + j * (ae + 1) / Q)), tangent: An([W * c - X * d, W * d + X * c]) };
}
function eh(e, t, n, o, r) {
  const s = r * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = n / 2, d = [];
  for (const [x, b] of [[o / 2, -Math.PI / 2], [-o / 2, Math.PI / 2]])
    for (let S = 0; S <= Bs; S++) {
      const k = b + Math.PI * S / Bs, y = x + c * Math.cos(k), P = c * Math.sin(k);
      d.push([e + y * i - P * a, t + y * a + P * i]);
    }
  return d;
}
const th = (e) => e.reduce((t, n, o) => {
  const r = e[(o + 1) % e.length];
  return t + n[0] * r[1] - r[0] * n[1];
}, 0) / 2;
function nh(e, t) {
  const n = Math.sign(th(e)), o = e.length, r = e.map((s, i) => {
    const a = An(Ut(s, e[(i + o - 1) % o])), c = An(Ut(e[(i + 1) % o], s)), d = [-a[1] * n, a[0] * n], x = [-c[1] * n, c[0] * n], b = 1 + d[0] * x[0] + d[1] * x[1];
    return b < 1e-6 ? [NaN, NaN] : [s[0] + t * (d[0] + x[0]) / b, s[1] + t * (d[1] + x[1]) / b];
  });
  for (let s = 0; s < o; s++) {
    const i = Ut(e[(s + 1) % o], e[s]), a = Ut(r[(s + 1) % o], r[s]);
    if (!(i[0] * a[0] + i[1] * a[1] > 1e-9))
      return;
  }
  return r;
}
function rh(e, t) {
  const n = t / 2, o = [], r = [];
  for (let s = 0; s < e.length; s++) {
    const i = s ? An(Ut(e[s], e[s - 1])) : void 0, a = s + 1 < e.length ? An(Ut(e[s + 1], e[s])) : void 0, c = i ?? a, d = a ?? i, x = 1 + c[0] * d[0] + c[1] * d[1];
    if (x < 2 / 64)
      return;
    const b = [-(c[1] + d[1]) * n / x, (c[0] + d[0]) * n / x];
    o.push([e[s][0] + b[0], e[s][1] + b[1]]), r.unshift([e[s][0] - b[0], e[s][1] - b[1]]);
  }
  return [...o, ...r];
}
const zr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ul = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], Pa = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], zs = (e) => Math.hypot(e[0], e[1], e[2]), fl = (e) => {
  const t = zs(e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
}, oh = (e, t) => e.map((n) => zr(n, t) + n[3]), sh = (e, t) => e.map((n) => zr(n, t)), fn = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
};
function ih(e, t) {
  const n = [0, 1, 2].map((d) => t.map((x) => x[d])), o = zs(n[0]), r = 1e-9 * Math.max(1, o * o);
  if (n.some((d) => Math.abs(zs(d) - o) > r) || Math.abs(zr(n[0], n[1])) + Math.abs(zr(n[0], n[2])) + Math.abs(zr(n[1], n[2])) > r)
    return;
  const s = e.patch, i = (d) => oh(t, d), a = (d) => fl(sh(t, d)), c = s.kind === "segment" ? { kind: s.kind, a: i(s.a), b: i(s.b) } : s.kind === "circle" ? { kind: s.kind, center: i(s.center), axis: a(s.axis), radius: s.radius * o } : s.kind === "disc" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal), radius: s.radius * o } : s.kind === "plane" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal) } : s.kind === "prism" ? { ...s, origin: i(s.origin), x: a(s.x), y: a(s.y), axis: a(s.axis), from: s.from * o, to: s.to * o, outlines: s.outlines.map((d) => d.map((x) => x.map((b) => b * o))) } : { ...s, origin: i(s.origin), axis: a(s.axis), radius: s.radius * o, from: s.from * o, to: s.to * o };
  return { ...e, patch: c };
}
function ah(e, t, n) {
  const o = [], r = (a, c, d) => [[e, t][a][0], [e, t][c][1], [e, t][d][2]], s = (a, c, d) => o.push({ owners: [], slot: a, patch: { kind: "segment", a: c, b: d } });
  for (const [a, c] of [[0, 0], [1, 0], [1, 1], [0, 1]])
    s("corner", r(a, c, 0), r(a, c, 1));
  for (const [a, c] of [[1, "top-perimeter"], [0, "bottom-perimeter"]])
    s(c, r(0, 0, a), r(1, 0, a)), s(c, r(1, 0, a), r(1, 1, a)), s(c, r(1, 1, a), r(0, 1, a)), s(c, r(0, 1, a), r(0, 0, a));
  const i = [["left", 0, -1], ["right", 0, 1], ["front", 1, -1], ["back", 1, 1], ["bottom", 2, -1], ["top", 2, 1]].map(([a, c, d]) => {
    const x = [0, 0, 0];
    return x[c] = d, { owners: [], slot: `side:${a}`, patch: { kind: "plane", origin: [...d > 0 ? t : e], normal: x } };
  });
  return { origin: n, labels: [...o, ...i] };
}
function ch({ diameter: e, counterbore: t, countersink: n, tip: o }, r, s, i) {
  const a = (d, x, b) => `move([0, 0, ${fn((x + b) / 2)}], cylinder(${fn(d)}, ${fn(x - b)}))`, c = [a(e / 2, s, -r - i)];
  if (t && c.push(a(t.diameter / 2, s, -t.depth)), n) {
    const { diameter: x, slope: b } = n, S = (x - e) / 2 / b + 0.01;
    c.push(`move([0, 0, ${fn(0.01 - S / 2)}], frustum(${fn(e / 2)}, ${fn(x / 2 + 0.01 * b)}, ${fn(S)}))`);
  }
  return o !== void 0 && c.push(`move([0, 0, ${fn(-r - o / 2)}], frustum(0, ${fn(e / 2)}, ${fn(o)}))`), c;
}
function lh(e, t, n, o, r, s) {
  const i = e.diameter / 2, a = (S) => ul(n, o, S), c = (S, k) => ({ owners: t, slot: S, patch: k }), d = (S, k, y) => c(S, { kind: "circle", center: a(k), axis: o, radius: y }), x = e.countersink?.diameter ?? e.counterbore?.diameter ?? e.diameter, b = [
    // The far part of a through bore has another name in kernelCAD.
    c("wall", { kind: "cylinder", origin: n, axis: o, radius: i, from: 0, to: s ? 0.75 * r : r }),
    d("entry-rim", 0, x / 2)
  ];
  if (s ? b.push(d("exit-rim", r, i)) : e.tip !== void 0 ? b.push(c("floor", { kind: "cone", origin: n, axis: o, radius: i, from: r - 0.05, to: r + e.tip })) : b.push(c("floor", { kind: "disc", origin: a(r), normal: o, radius: i }), d("floor-rim", r, i)), e.counterbore) {
    const { diameter: S, depth: k } = e.counterbore;
    b.push(c("counterbore-wall", { kind: "cylinder", origin: n, axis: o, radius: S / 2, from: 0, to: k }), c("counterbore-floor", { kind: "disc", origin: a(k), normal: o, radius: S / 2 }));
  }
  return e.countersink && b.push(c("countersink-cone", { kind: "cone", origin: n, axis: o, radius: e.countersink.diameter / 2, from: 0, to: r })), b;
}
function uh(e, t, n, o, r, s, i, a) {
  const c = Math.max(0, ...t.flat().map((d) => Math.hypot(d[0], d[1])));
  return [{ owners: e, slot: "wall", patch: { kind: "prism", origin: n, x: o, y: r, axis: s, from: 1e-3, to: i - 1e-3, outlines: t } }, ...a ? [] : [{ owners: e, slot: "floor", patch: { kind: "disc", origin: ul(n, s, i), normal: s, radius: c } }]];
}
function fh(e) {
  const t = [0, 1, 2].find((o) => Math.abs(e[o]) > 0.999);
  if (t !== void 0)
    return t === 2 ? { u: [1, 0, 0], v: [0, 1, 0] } : t === 0 ? { u: [0, 1, 0], v: [0, 0, 1] } : { u: [1, 0, 0], v: [0, 0, 1] };
  const n = fl(Pa(Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e));
  return { u: n, v: Pa(e, n) };
}
class Ot {
  constructor(t, n, o = !1) {
    Fe(this, "target");
    Fe(this, "ast");
    Fe(this, "lenient");
    this.target = t, this.ast = n, this.lenient = o;
  }
}
const Ra = ["face", "edge", "vertex", "connector", "part", "solid"];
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
const Dn = /\bkcadFeature_(\d+)\b/, ns = (e) => `kcadFeature_${e}`;
function Us(e, t, n, o = /* @__PURE__ */ new Set()) {
  if (e.includes(t))
    return !0;
  for (const r of e.matchAll(/\bkcadFeature_(\d+)\b/g)) {
    const s = Number(r[1]);
    if (!o.has(s) && (o.add(s), n[s] && Us(n[s].source, t, n, o)))
      return !0;
  }
  return !1;
}
const mh = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], ph = (e, t) => e.map((n) => [0, 1, 2, 3].map((o) => n[0] * t[0][o] + n[1] * t[1][o] + n[2] * t[2][o] + (o === 3 ? n[3] : 0))), dl = (e) => {
  const t = Math.hypot(...e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
};
function gh(e) {
  const t = /^\s*([A-Za-z_]\w*)\s*\(/.exec(e);
  if (!t || !e.trimEnd().endsWith(")"))
    return;
  const n = [];
  let o = 0, r = t[0].length;
  const s = e.lastIndexOf(")");
  for (let i = r; i < s; i++) {
    const a = e[i];
    "([{".includes(a) ? o++ : ")]}".includes(a) ? o-- : a === "," && o === 0 && (n.push(e.slice(r, i)), r = i + 1);
  }
  return n.push(e.slice(r, s)), { name: t[1], args: n.map((i) => i.trim()) };
}
const Ar = (e) => JSON.parse(e);
function yh(e, t) {
  const [n, o, r] = dl(e), s = t * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = 1 - i;
  return [[c * n * n + i, c * n * o - a * r, c * n * r + a * o, 0], [c * n * o + a * r, c * o * o + i, c * o * r - a * n, 0], [c * n * r - a * o, c * o * r + a * n, c * r * r + i, 0]];
}
function bh(e, t) {
  switch (e) {
    case "move": {
      const n = Ar(t[0]);
      return [[1, 0, 0, n[0]], [0, 1, 0, n[1]], [0, 0, 1, n[2]]];
    }
    case "axisRotate":
      return yh(Ar(t[0]), Number(t[1]));
    case "scale": {
      const [n, o, r] = Ar(t[0]);
      return [[n, 0, 0, 0], [0, o, 0, 0], [0, 0, r, 0]];
    }
    case "mirror": {
      const [n, o, r] = dl(Ar(t[0]));
      return [[1 - 2 * n * n, -2 * n * o, -2 * n * r, 0], [-2 * n * o, 1 - 2 * o * o, -2 * o * r, 0], [-2 * n * r, -2 * o * r, 1 - 2 * r * r, 0]];
    }
    case "affine": {
      const n = Ar(t[0]);
      return [n.slice(0, 4), n.slice(4, 8), n.slice(8, 12)];
    }
    default:
      return;
  }
}
function wh(e, t, n, o) {
  const r = [], s = /* @__PURE__ */ new Map();
  for (const c of t) {
    const d = s.get(c.origin);
    d ? d.push(...c.labels) : s.set(c.origin, [...c.labels]);
  }
  const i = (c, d, x) => {
    for (const b of c) {
      const S = ih(b, x);
      S && r.push({ ...S, origin: d });
    }
  }, a = (c, d, x) => {
    const b = c.trim();
    if (x > 400 || r.length > 2e4)
      return;
    i(s.get(b) ?? [], b, d);
    const S = /^kcadFeature_(\d+)$/.exec(b);
    if (S) {
      const P = Number(S[1]);
      i(o[P] ?? [], b, d), n[P] && a(n[P].source, d, x + 1);
      return;
    }
    const k = gh(b);
    if (!k)
      return;
    const y = bh(k.name, k.args);
    if (y)
      a(k.args.at(-1), ph(d, y), x + 1);
    else if (["union", "subtract", "intersect"].includes(k.name))
      for (const P of k.args)
        a(P, d, x + 1);
  };
  return a(e, mh, 0), r;
}
const Pn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function hl(e, t, n, o) {
  let r = t;
  for (; r < n - 1 && e[r + 1] <= o; )
    r++;
  const s = [1], i = [], a = [];
  for (let c = 1; c <= t; c++) {
    i[c] = o - e[r + 1 - c], a[c] = e[r + c] - o;
    let d = 0;
    for (let x = 0; x < c; x++) {
      const b = a[x + 1] + i[c - x], S = b ? s[x] / b : 0;
      s[x] = d + a[x + 1] * S, d = i[c - x] * S;
    }
    s[c] = d;
  }
  return { first: r - t, values: s };
}
function xh(e, t) {
  const n = e.length, o = e.map((r, s) => [...r, ...t[s]]);
  for (let r = 0; r < n; r++) {
    let s = r;
    for (let i = r + 1; i < n; i++)
      Math.abs(o[i][r]) > Math.abs(o[s][r]) && (s = i);
    if (Math.abs(o[s][r]) < 1e-12)
      return;
    [o[r], o[s]] = [o[s], o[r]];
    for (let i = r + 1; i < n; i++) {
      const a = o[i][r] / o[r][r];
      if (a)
        for (let c = r; c < o[i].length; c++)
          o[i][c] -= a * o[r][c];
    }
  }
  for (let r = n - 1; r >= 0; r--)
    for (let s = n; s < o[r].length; s++) {
      for (let i = r + 1; i < n; i++)
        o[r][s] -= o[r][i] * o[i][s];
      o[r][s] /= o[r][r];
    }
  return o.map((r) => r.slice(n));
}
function rs(e, t, n, o, r) {
  const s = e.length + (r ? 2 : 0), i = (x) => {
    const { first: b, values: S } = hl(n, o, s, x), k = Array(s).fill(0);
    return S.forEach((y, P) => {
      k[b + P] = y;
    }), k;
  }, a = t.map(i), c = e.map((x) => [...x]);
  if (r) {
    const x = (k, y) => {
      const P = Array(s).fill(0);
      return P[k] = -1, P[y] = 1, P;
    }, b = n[o + 1] / o, S = (1 - n[n.length - o - 2]) / o;
    a.splice(1, 0, x(0, 1)), c.splice(1, 0, r[0].map((k) => k * b)), a.splice(a.length - 1, 0, x(s - 2, s - 1)), c.splice(c.length - 1, 0, r[1].map((k) => k * S));
  }
  const d = xh(a, c);
  return d && { degree: o, knots: n, points: d };
}
function Mh(e, t, n) {
  const o = e.length, r = e.slice(1).map((d, x) => Pn(d, e[x])), s = r.reduce((d, x) => d + x, 0);
  if (o < 2 || r.some((d) => !(d > 1e-9)))
    return;
  const i = [0];
  for (const d of r)
    i.push(i[i.length - 1] + d / s);
  i[o - 1] = 1;
  const a = (d, x) => [...Array(d + 1).fill(0), ...x, ...Array(d + 1).fill(1)];
  if (t || n) {
    const d = Math.min(3, Math.max(1, o - 1)), x = (y, P, N) => {
      const C = y ?? [N[0] - P[0], N[1] - P[1]], _ = Math.hypot(C[0], C[1]);
      return _ > 1e-12 ? C.map((F) => F / _ * Pn(P, N)) : void 0;
    }, b = x(t, e[0], e[1]), S = x(n, e[o - 2], e[o - 1]);
    if (!b || !S)
      return;
    const k = Array.from({ length: o - d + 1 }, (y, P) => i.slice(P, P + d).reduce((N, C) => N + C, 0) / d);
    return rs(e, i, a(d, k), d, [b, S]);
  }
  if (o === 2)
    return { degree: 1, knots: [0, 0, 1, 1], points: e };
  if (o === 3) {
    const d = i[1], x = (k) => {
      const y = [0, 1].map((N) => e[0][N] * (2 * k - d - 1) / d + e[1][N] * (2 * k - 1) / (d * (d - 1)) + e[2][N] * (2 * k - d) / (1 - d)), P = Math.hypot(y[0], y[1]);
      return P > 1e-12 ? y.map((N) => N / P * s) : void 0;
    }, b = x(0), S = x(1);
    return b && S && rs(e, i, a(3, [d]), 3, [b, S]);
  }
  const c = Array.from({ length: o - 4 }, (d, x) => {
    const b = (o - 1) * (x + 1) / (o - 3), S = Math.floor(b);
    return i[S] + (b - S) * ((i[S + 1] ?? 1) - i[S]);
  });
  return rs(e, i, a(3, c), 3);
}
function $h(e, t = 3, n, o) {
  const r = e.length;
  if (!Number.isInteger(t) || t < 1 || t > 25 || r < t + 1 || n && (n.length !== r || n.some((i) => !(i > 0))))
    return;
  const s = o ?? [...Array(t + 1).fill(0), ...Array.from({ length: r - t - 1 }, (i, a) => (a + 1) / (r - t)), ...Array(t + 1).fill(1)];
  if (!(s.length !== r + t + 1 || s.some((i, a) => !Number.isFinite(i) || a > 0 && i < s[a - 1]) || !(s[r] > s[t])))
    return { degree: t, knots: s, points: e, ...n ? { weights: n } : {} };
}
const kh = (e, t, n, o) => ({ degree: 3, knots: [0, 0, 0, 0, 1, 1, 1, 1], points: [e, t, n, o] });
function oo({ degree: e, knots: t, points: n, weights: o }, r) {
  const { first: s, values: i } = hl(t, e, n.length, r), a = n[0].map(() => 0);
  let c = 0;
  return i.forEach((d, x) => {
    const b = d * (o?.[s + x] ?? 1);
    c += b, n[s + x].forEach((S, k) => {
      a[k] += b * S;
    });
  }), a.map((d) => d / c);
}
function vh(e, t = 64) {
  const { degree: n, knots: o, points: r } = e, s = o[n], i = o[r.length], a = oo(e, i), c = oo(e, s), d = r.reduce((P, N) => Math.max(P, Math.abs((N[0] - c[0]) * (a[1] - c[1]) - (N[1] - c[1]) * (a[0] - c[0])) / (Pn(c, a) || 1)), 0), x = r.reduce((P, N) => Math.max(P, Pn(N, c)), 0);
  if (n === 1 && r.length === 2 || Pn(c, a) > 1e-9 * x && d < 1e-9 * x)
    return [a];
  const b = [...new Set(o.slice(n, r.length + 1))], S = Math.max(3, Math.ceil(t / (b.length - 1))), k = [];
  for (let P = 1; P < b.length; P++)
    for (let N = 1; N <= S; N++)
      k.push(N === S ? oo(e, b[P]) : oo(e, b[P - 1] + (b[P] - b[P - 1]) * N / S));
  const y = [c, ...k];
  return k.map((P, N) => {
    if (N === k.length - 1)
      return P;
    const C = y[N], _ = k[N + 1], F = Pn(C, P), E = Pn(P, _), j = Pn(C, _);
    if (!(F > 0 && E > 0 && j > 0))
      return P;
    const Z = -(_[1] - C[1]) / j, Q = (_[0] - C[0]) / j, H = (P[0] - C[0]) * Z + (P[1] - C[1]) * Q, W = H * (F * F - F * E + E * E) / (6 * F * E);
    return [P[0] + W * Z, P[1] + W * Q];
  });
}
const Ur = 1e-7, La = 0.1, It = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], zt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Dt = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Et = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ml = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Oo = (e) => Math.sqrt(Et(e, e)), cn = (e, t) => Oo(It(e, t)), li = (e) => Dt(e, 1 / Oo(e));
function Sh(e, t, n, o) {
  const r = It(e, t), s = Math.cos(o), i = Math.sin(o);
  return zt(t, zt(zt(Dt(r, s), Dt(ml(n, r), i)), Dt(n, Et(n, r) * (1 - s))));
}
function jo(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let r = 0; r < e.length; r++) {
    const s = e[r], i = e[(r + 1) % e.length], a = cn(s, i);
    t += a, n = zt(n, Dt(zt(s, i), a / 2)), o = zt(o, [(s[1] - i[1]) * (s[2] + i[2]), (s[2] - i[2]) * (s[0] + i[0]), (s[0] - i[0]) * (s[1] + i[1])]);
  }
  return { pos: Dt(n, 1 / t), axis: li(o) };
}
function Fa(e, t, n) {
  let o = zt(e, It(n.pos, t.pos)), r = t.axis, s = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, Et(r, s))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4)
    return o;
  const a = It(n.pos, t.pos);
  Et(a, r) < -1e-7 && (r = Dt(r, -1)), Et(a, s) < 1e-7 && (s = Dt(s, -1));
  const c = ml(r, s), d = zt(Dt(s, Et(a, r)), Dt(r, -Et(a, s))), x = Et(d, r), b = Et(d, s), S = x * b > 0 && Math.abs(x) > 1e-4 && Math.abs(b) > 1e-4 ? -1 : 1, k = Math.acos(Math.max(-1, Math.min(1, Et(r, s) / (Oo(r) * Oo(s)))));
  return o = Sh(o, n.pos, li(c), k * S), o;
}
function Eh(e, t, n, o) {
  const r = It(t, e), s = It(o, n), i = It(e, n), a = Et(r, r), c = Et(r, s), d = Et(s, s), x = Et(r, i), b = Et(s, i), S = a * d - c * c;
  if (!(S <= 1e-24 * a * d))
    return { s: (c * b - d * x) / S, t: (a * b - c * x) / S };
}
function Ba(e, t, n) {
  const o = It(n, t);
  return Et(It(e, t), o) / Et(o, o);
}
function Ah(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: b } of e)
    for (let S = 0; S < 3; S++)
      o[S] = Math.min(o[S], b[S]), r[S] = Math.max(r[S], b[S]);
  const s = Math.hypot(r[0] - o[0], r[1] - o[1], r[2] - o[2]), i = zt(t, Dt(li(It(n, t)), s)), a = [], c = (b) => b > 0 && b < 1;
  for (const b of e)
    for (const S of [t, i])
      a.push({ vertex: b, p: b.p, d: cn(S, b.p) });
  for (let b = 0; b < e.length; b++) {
    const S = e[b].p, k = e[(b + 1) % e.length].p;
    for (const y of [t, i]) {
      const P = Ba(y, S, k);
      if (c(P)) {
        const N = zt(S, Dt(It(k, S), P));
        a.push({ edge: b, t: P, p: N, d: cn(y, N) });
      }
    }
  }
  for (const b of e) {
    const S = Ba(b.p, t, i);
    c(S) && a.push({ vertex: b, p: b.p, d: cn(b.p, zt(t, Dt(It(i, t), S))) });
  }
  for (let b = 0; b < e.length; b++) {
    const S = e[b].p, k = e[(b + 1) % e.length].p, y = Eh(t, i, S, k);
    if (!y || !c(y.s) || !c(y.t))
      continue;
    const P = zt(S, Dt(It(k, S), y.t));
    a.push({ edge: b, t: y.t, p: P, d: cn(P, zt(t, Dt(It(i, t), y.s))) });
  }
  if (!a.length)
    return;
  const d = Math.min(...a.map((b) => b.d));
  let x;
  for (const b of a)
    b.d <= d + Ur && (!x || cn(n, b.p) < cn(n, x.p)) && (x = b);
  return x;
}
function za(e, t, n, o, r) {
  const s = Ah(e, t, n);
  if (!s)
    return;
  if (s.vertex)
    return s.vertex;
  const i = s.edge, a = e[i], c = e[(i + 1) % e.length], d = s.t;
  let x;
  if (d < La ? x = a : 1 - d < La && (x = c), x && !o(x))
    return x;
  const b = cn(a.p, c.p);
  if (d * b < Ur || (1 - d) * b < Ur)
    return x;
  const S = { id: r(), p: s.p };
  return e.splice(i + 1, 0, S), S;
}
function Ua(e, t = "authored") {
  const n = e.length;
  if (n < 2)
    return e.map((N) => [...N]);
  if (e.every((N) => N.length === e[0].length))
    return t === "closest" ? pl(e) : e.map((N) => [...N]);
  let o = 0;
  const r = () => o++, s = e.map((N) => N.map((C) => ({ id: r(), p: C }))), i = e.map(jo), a = e.reduce((N, C) => N + C.length, 0), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
  for (let N = n - 1; N > 0; N--) {
    const C = [...s[N]];
    if (C.length > a)
      return;
    for (const _ of C) {
      const F = Fa(_.p, i[N], i[N - 1]);
      if (cn(F, i[N - 1].pos) <= Ur)
        continue;
      const E = za(s[N - 1], i[N - 1].pos, F, (j) => d.has(j.id), r);
      if (!E)
        return;
      c.set(_.id, E.id), d.add(E.id);
    }
  }
  const x = /* @__PURE__ */ new Map();
  for (const [N, C] of c)
    x.has(C) || x.set(C, N);
  const b = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map();
  for (const N of s[0]) {
    const C = [N.id];
    S.set(N.id, N.id);
    let _ = N.id;
    for (; C.length < n && x.has(_) && (_ = x.get(_), _ !== N.id); )
      C.push(_), S.set(_, N.id);
    b.set(N.id, C);
  }
  const k = s[0].length;
  for (let N = 0; N < n - 1; N++) {
    const C = [...s[N]];
    if (C.length > a || C.length > k)
      return;
    for (const _ of C) {
      const F = S.get(_.id);
      if (F === void 0)
        return;
      const E = b.get(F), j = new Set(s[N + 1].map((H) => H.id));
      if (E.some((H) => j.has(H)))
        continue;
      const Z = Fa(_.p, i[N], i[N + 1]);
      if (cn(Z, i[N + 1].pos) <= Ur)
        continue;
      const Q = za(s[N + 1], i[N + 1].pos, Z, (H) => S.has(H.id), r);
      if (!Q)
        return;
      E.push(Q.id), S.set(Q.id, F);
    }
  }
  const y = s[0], P = [y.map((N) => N.p)];
  for (let N = 1; N < n; N++) {
    const C = s[N];
    if (C.length !== y.length)
      return;
    const _ = b.get(y[0].id)?.[N], F = b.get(y[1].id)?.[N], E = C.findIndex((H) => H.id === _), j = C.findIndex((H) => H.id === F);
    if (E < 0 || j < 0)
      return;
    const Z = C.length, Q = (E + 1) % Z === j ? 1 : (j + 1) % Z === E ? -1 : 0;
    if (!Q)
      return;
    P.push(Array.from({ length: Z }, (H, W) => C[((E + Q * W) % Z + Z) % Z].p));
  }
  return P;
}
function pl(e) {
  const t = jo(e[0]), n = [[...e[0]]];
  let o = t.pos;
  for (let r = 1; r < e.length; r++) {
    const s = e[r], i = s.length, a = n[r - 1];
    let c = jo(s).pos;
    const d = It(c, o);
    c = It(c, Dt(t.axis, Et(d, t.axis)));
    const x = It(o, c);
    let b = 1 / 0, S = 0, k = !0;
    const y = (P) => {
      let N = 0;
      for (let C = 0; C < i; C++)
        N += cn(a[C], zt(s[P(C)], x));
      return N;
    };
    for (let P = 0; P < i; P++) {
      const N = y((_) => (P + _) % i);
      N < b && (b = N, S = P, k = !0);
      const C = y((_) => ((P - _) % i + i) % i);
      C < b && (b = C, S = P, k = !1);
    }
    n.push(Array.from({ length: i }, (P, N) => s[k ? (S + N) % i : ((S - N) % i + i) % i])), o = c;
  }
  return n;
}
const Va = (e) => jo(e).pos, ui = [1, 0, 0, 0, 1, 0, 0, 0, 1], gl = () => ({ R: ui, t: [0, 0, 0] }), Rr = (e) => ({ R: ui, t: [e[0], e[1], e[2]] }), Ln = (e) => {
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
], fi = (e, t) => [
  e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  e[3] * t[0] + e[4] * t[1] + e[5] * t[2],
  e[6] * t[0] + e[7] * t[1] + e[8] * t[2]
], gr = (e, t) => {
  const n = fi(e.R, t.t);
  return { R: Ch(e.R, t.R), t: [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]] };
}, so = (e, t) => {
  const n = fi(e.R, t);
  return [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]];
}, os = (e, t) => Ln(fi(e.R, t));
function xo(e, t) {
  if (Math.abs(t) < 1e-12)
    return gl();
  const [n, o, r] = Ln(e), s = t * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = 1 - i;
  return { R: [
    i + n * n * c,
    n * o * c - r * a,
    n * r * c + o * a,
    o * n * c + r * a,
    i + o * o * c,
    o * r * c - n * a,
    r * n * c - o * a,
    r * o * c + n * a,
    i + r * r * c
  ], t: [0, 0, 0] };
}
function Ja(e, t, n) {
  return gr(gr(xo([1, 0, 0], e), xo([0, 1, 0], t)), xo([0, 0, 1], n));
}
function Ih(e) {
  let t = 0;
  for (let x = 0; x < 9; x++)
    t = Math.max(t, Math.abs(e[x] - ui[x]));
  if (t < 1e-11)
    return;
  const n = Math.max(-1, Math.min(1, (e[0] + e[4] + e[8] - 1) / 2)), o = Math.acos(n), r = o * 180 / Math.PI, s = Math.sin(o);
  if (Math.abs(s) > 1e-8)
    return { axis: Ln([(e[7] - e[5]) / (2 * s), (e[2] - e[6]) / (2 * s), (e[3] - e[1]) / (2 * s)]), deg: r };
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
function Oh(e, t, n, o) {
  const r = o ? -1 : 1;
  switch (e) {
    case "fastened":
    case "planar":
      return gl();
    case "revolute":
    case "cylindrical":
    case "pin_slot":
      return xo(n, r * (typeof t == "number" ? t : 0));
    case "prismatic": {
      const s = Ln(n), i = r * (typeof t == "number" ? t : 0);
      return Rr([s[0] * i, s[1] * i, s[2] * i]);
    }
    case "ball": {
      const s = Array.isArray(t) ? t : [0, 0, 0];
      return o ? Ja(-s[0], -s[1], -s[2]) : Ja(s[0], s[1], s[2]);
    }
  }
}
function jh(e, t) {
  const n = t.length, o = e.map((r, s) => [...r, t[s]]);
  for (let r = 0; r < n; r++) {
    let s = r;
    for (let a = r + 1; a < n; a++)
      Math.abs(o[a][r]) > Math.abs(o[s][r]) && (s = a);
    if (Math.abs(o[s][r]) < 1e-14)
      return;
    s !== r && ([o[r], o[s]] = [o[s], o[r]]);
    const i = o[r][r];
    for (let a = r; a <= n; a++)
      o[r][a] /= i;
    for (let a = 0; a < n; a++) {
      if (a === r)
        continue;
      const c = o[a][r];
      if (!(Math.abs(c) < 1e-16))
        for (let d = r; d <= n; d++)
          o[a][d] -= c * o[r][d];
    }
  }
  return o.map((r) => r[n]);
}
function Dh(e, t, n, o) {
  const r = new Map(e.map((_) => [_.name, _])), s = /* @__PURE__ */ new Map();
  for (const _ of e)
    s.set(_.name, []);
  for (const _ of t)
    s.get(_.partA)?.push({ mate: _, neighbor: _.partB, partIsA: !0 }), s.get(_.partB)?.push({ mate: _, neighbor: _.partA, partIsA: !1 });
  const i = [], a = [], c = [], d = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set();
  for (const _ of e) {
    if (d.has(_.name))
      continue;
    i.push(_), d.add(_.name);
    const F = [_.name];
    for (let E = 0; E < F.length; E++) {
      const j = F[E], Z = r.get(j);
      for (const Q of s.get(j) ?? []) {
        if (x.has(Q.mate))
          continue;
        x.add(Q.mate);
        const H = Q.partIsA ? Q.mate.connA : Q.mate.connB, W = Q.partIsA ? Q.mate.connB : Q.mate.connA, X = r.get(Q.neighbor), ne = {
          parent: j,
          child: Q.neighbor,
          mate: Q.mate,
          partIsA: Q.partIsA,
          parentConn: Z.connectors.get(H),
          childConn: X.connectors.get(W)
        };
        if (d.has(Q.neighbor)) {
          c.push(ne);
          continue;
        }
        d.add(Q.neighbor), a.push(ne), F.push(Q.neighbor);
      }
    }
  }
  const b = (_) => {
    const F = /* @__PURE__ */ new Map();
    for (const E of i)
      F.set(E.name, Rr(E.at));
    for (const E of a) {
      const j = F.get(E.parent), Z = _.has(E.mate) ? _.get(E.mate) : E.mate.pose, Q = Oh(E.mate.kind, Z, E.parentConn.axis, !E.partIsA), H = gr(gr(gr(j, Rr(E.parentConn.origin)), Q), Rr([-E.childConn.origin[0], -E.childConn.origin[1], -E.childConn.origin[2]]));
      F.set(E.child, H);
    }
    return F;
  }, S = (_) => {
    const F = [];
    let E = 0, j;
    for (const Z of c) {
      const Q = so(_.get(Z.parent), Z.parentConn.origin), H = so(_.get(Z.child), Z.childConn.origin);
      let W = H[0] - Q[0], X = H[1] - Q[1], ne = H[2] - Q[2];
      if (Z.mate.kind === "prismatic" || Z.mate.kind === "pin_slot") {
        const te = os(_.get(Z.parent), Z.parentConn.axis), ce = W * te[0] + X * te[1] + ne * te[2];
        let ue = 0;
        Z.mate.limitsMm && (ce < Z.mate.limitsMm[0] ? ue = ce - Z.mate.limitsMm[0] : ce > Z.mate.limitsMm[1] && (ue = ce - Z.mate.limitsMm[1]));
        const u = ce - ue;
        W -= u * te[0], X -= u * te[1], ne -= u * te[2];
      }
      const ae = Math.hypot(W, X, ne);
      ae > E && (E = ae, j = Z), F.push(W, X, ne);
    }
    return { vec: F, maxGap: E, worst: j };
  }, k = /* @__PURE__ */ new Map();
  let y = b(k);
  if (c.length) {
    let _ = S(y);
    if (_.maxGap > 1e-4) {
      const F = a.filter((Q) => Q.mate.pose === void 0 && (Q.mate.kind === "revolute" || Q.mate.kind === "cylindrical" || Q.mate.kind === "pin_slot" || Q.mate.kind === "prismatic")), E = (Q, H) => Q.mate.kind === "prismatic" && Q.mate.limitsMm ? Math.max(Q.mate.limitsMm[0], Math.min(Q.mate.limitsMm[1], H)) : Q.mate.kind !== "prismatic" && Q.mate.limitsDeg ? Math.max(Q.mate.limitsDeg[0], Math.min(Q.mate.limitsDeg[1], H)) : H, j = (Q) => {
        if (!F.length)
          return;
        const H = F.length, W = F.map((ce) => E(ce, Q)), X = (ce) => {
          const ue = /* @__PURE__ */ new Map();
          for (let u = 0; u < H; u++)
            ue.set(F[u].mate, ce[u]);
          return S(b(ue));
        };
        let ne = X(W), ae = ne.vec.reduce((ce, ue) => ce + ue * ue, 0), te = 0.01;
        for (let ce = 0; ce < 80 && ne.maxGap > 1e-6; ce++) {
          const ue = ne.vec.length, u = 1e-4, m = Array.from({ length: ue }, () => new Array(H).fill(0));
          for (let B = 0; B < H; B++) {
            const Y = W.slice();
            Y[B] += u;
            const V = X(Y).vec;
            for (let re = 0; re < ue; re++)
              m[re][B] = (V[re] - ne.vec[re]) / u;
          }
          const f = Array.from({ length: H }, (B, Y) => Array.from({ length: H }, (V, re) => {
            let q = 0;
            for (let le = 0; le < ue; le++)
              q += m[le][Y] * m[le][re];
            return Y === re ? q + te : q;
          })), l = Array.from({ length: H }, (B, Y) => {
            let V = 0;
            for (let re = 0; re < ue; re++)
              V -= m[re][Y] * ne.vec[re];
            return V;
          }), w = jh(f, l);
          if (!w) {
            te *= 10;
            continue;
          }
          const M = W.map((B, Y) => E(F[Y], B + Math.max(-30, Math.min(30, w[Y])))), T = X(M), K = T.vec.reduce((B, Y) => B + Y * Y, 0);
          if (K < ae) {
            for (let B = 0; B < H; B++)
              W[B] = M[B];
            ne = T, ae = K, te = Math.max(1e-6, te * 0.3);
          } else
            te = Math.min(1e6, te * 5);
        }
        return { vals: W, maxGap: ne.maxGap };
      };
      let Z;
      for (const Q of [0, 15, -15]) {
        const H = j(Q);
        if (H && (!Z || H.maxGap < Z.maxGap) && (Z = H), Z && Z.maxGap <= 1e-5)
          break;
      }
      Z && Z.maxGap <= 1e-3 && (F.forEach((Q, H) => k.set(Q.mate, Z.vals[H])), y = b(k), _ = S(y)), _.maxGap > 1e-3 && o(_.worst.mate.name);
    }
  }
  for (const _ of e) {
    if (!_.connectParent || s.get(_.name)?.length)
      continue;
    const F = r.get(_.connectParent), E = F ? y.get(F.name) : void 0;
    if (F && E) {
      const j = [_.at[0] - F.at[0], _.at[1] - F.at[1], _.at[2] - F.at[2]];
      y.set(_.name, gr(E, Rr(j)));
    }
  }
  const P = [], N = /* @__PURE__ */ new Set(), C = (_, F, E) => `${_ < F ? `${_}|${F}` : `${F}|${_}`}|${E}`;
  for (const _ of t) {
    const F = r.get(_.partA), E = F?.connectors.get(_.connA), j = y.get(_.partA);
    if (!F || !E || !j)
      continue;
    const Z = _.kind === "revolute" || _.kind === "cylindrical" || _.kind === "pin_slot" ? "hinge" : _.kind === "prismatic" ? "slider" : _.kind === "ball" ? "pivot" : "fixed", Q = Z === "hinge" && _.limitsDeg ? [_.limitsDeg[0] * Math.PI / 180, _.limitsDeg[1] * Math.PI / 180] : Z === "slider" && _.limitsMm ? [_.limitsMm[0], _.limitsMm[1]] : void 0;
    P.push({ name: _.name, kind: Z, partA: _.partA, partB: _.partB, anchor: so(j, E.origin), axis: os(j, E.axis), ...Q ? { limits: Q } : {} }), N.add(C(_.partA, _.partB, _.name));
  }
  for (const _ of n) {
    const F = C(_.partA, _.partB, _.name);
    if (N.has(F))
      continue;
    const E = y.get(_.partA), j = r.get(_.partA), Z = E && j ? so(E, [_.anchor[0] - j.at[0], _.anchor[1] - j.at[1], _.anchor[2] - j.at[2]]) : _.anchor, Q = E ? os(E, _.axis) : Ln(_.axis);
    P.push({ name: _.name, kind: "fixed", partA: _.partA, partB: _.partB, anchor: Z, axis: Q }), N.add(F);
  }
  return { transforms: y, joints: P };
}
class ss {
  constructor(t) {
    Fe(this, "regex");
    this.regex = t;
  }
}
class is {
  constructor() {
    Fe(this, "map", /* @__PURE__ */ new Map());
  }
}
class xn {
  constructor(t, n, o, r) {
    Fe(this, "source");
    Fe(this, "color");
    Fe(this, "op");
    Fe(this, "frame");
    this.source = t, this.color = n, this.op = o, this.frame = r;
  }
}
class ft {
  constructor(t, n, o, r = [], s) {
    Fe(this, "contours");
    Fe(this, "circle");
    Fe(this, "expression");
    Fe(this, "labels");
    Fe(this, "ring");
    this.contours = t, this.circle = n, this.expression = o, this.labels = r, this.ring = s;
  }
}
class Ka {
  constructor(t, n) {
    Fe(this, "shape");
    Fe(this, "edges");
    this.shape = t, this.edges = n;
  }
}
class as {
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
class cr {
  constructor(t, n, o, r, s) {
    Fe(this, "assembly");
    Fe(this, "partName");
    Fe(this, "connector");
    Fe(this, "worldOrigin");
    Fe(this, "axis");
    this.assembly = t, this.partName = n, this.connector = o, this.worldOrigin = r, this.axis = s;
  }
}
class io {
  constructor(t, n) {
    Fe(this, "assembly");
    Fe(this, "entry");
    this.assembly = t, this.entry = n;
  }
}
class Cr {
  constructor(t) {
    Fe(this, "name");
    Fe(this, "parts", []);
    Fe(this, "mates", []);
    Fe(this, "connections", []);
    this.name = t;
  }
}
class Ir {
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
class cs {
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
}, at = (e) => `[${e.map(Se).join(", ")}]`, Or = (e) => String(Object.is(e, -0) ? 0 : e);
function ao(e) {
  const t = `return ${e};`;
  try {
    return Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: t }), t;
  } catch (n) {
    if (!(n instanceof yr) || n.code !== "resource-limit")
      throw n;
    return Kd(e);
  }
}
function Nh(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new yr(p("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i;
  const a = /* @__PURE__ */ new Set(), c = [], d = [], x = [], b = [], S = { hole: 0, holes: 0, cutout: 0 }, k = (g, h, O = "invalid-source") => {
    throw new yr(g, h?.start ?? s, e, O);
  }, y = (g, h) => k(p`Unsupported kernelCAD feature “${g}”`, h, "unsupported-feature"), P = (g) => {
    s = g.start, ++o > it.steps && k(p("kernelCAD evaluation budget exceeded"), g, "resource-limit");
  };
  new TextEncoder().encode(e).length > it.sourceBytes && k(p("kernelCAD source exceeds 64 KiB"));
  const N = e.replace(/^export default /m, "return         ");
  let C;
  try {
    C = Pc(N, { ecmaVersion: 2022, sourceType: "script", allowReturnOutsideFunction: !0, allowAwaitOutsideFunction: !0 });
  } catch (g) {
    return g instanceof RangeError && k(p("kernelCAD syntax nesting limit exceeded"), void 0, "resource-limit"), k(p("Invalid JavaScript syntax; strip TypeScript annotations first"), { start: g.pos ?? 0 });
  }
  {
    const g = [C];
    let h = 0;
    for (; g.length; ) {
      const O = g.pop();
      ++h > it.astNodes && k(p("kernelCAD syntax tree limit exceeded"), O, "resource-limit");
      for (const v of Object.values(O))
        for (const se of Array.isArray(v) ? v : [v])
          se && typeof se == "object" && typeof se.type == "string" && g.push(se);
    }
  }
  const _ = (g) => (["__proto__", "prototype", "constructor"].includes(g) && y(g), g), F = () => /* @__PURE__ */ Object.create(null), E = (g) => typeof g == "object" && g !== null && Object.getPrototypeOf(g) === null, j = (g) => (g instanceof Un && y("shape.boundingBox side of a cut, intersected or partially revolved solid whose extreme is not certain"), typeof g == "string" && g.trim() !== "" && Number.isFinite(Number(g)) ? Number(g) : ((typeof g != "number" || !Number.isFinite(g) || Math.abs(g) > 1e9) && k(p("Expected a finite kernelCAD number")), g)), Z = (g) => typeof g == "number" && (g === 1 / 0 || g === -1 / 0) ? g : j(g), Q = (g) => typeof g == "number" && Number.isFinite(g) && Math.abs(g) <= Number.MAX_SAFE_INTEGER ? g : j(g), H = (g) => Array.isArray(g) ? g.map(H) : g !== null && typeof g == "object" ? Object.assign(F(), Object.fromEntries(Object.entries(g).filter(([h, O]) => _(h) && O !== void 0).map(([h, O]) => [h, H(O)]))) : g, W = (g) => ((!Array.isArray(g) || g.length > it.arrayItems) && k(p("Expected a bounded kernelCAD array")), g), X = (g, h = 3) => {
    const O = W(g);
    return O.length !== h && k(p`Expected a kernelCAD vector with ${h} components`), O.map(j);
  }, ne = (g) => (g.length > it.arrayItems && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), g), ae = (g, h, O, v) => (g.length > it.expandedBytes && k(p("kernelCAD expanded source limit exceeded"), void 0, "resource-limit"), new xn(g, h, O, v)), te = (g) => (g instanceof xn || k(p("Expected kernelCAD solid geometry")), g), ce = (g, h, O) => {
    if (g === void 0)
      return F();
    if (!E(g))
      return y(`${O} options`);
    for (const v of Object.keys(g))
      h.includes(v) || y(`${O} option ${v}`);
    return g;
  }, ue = (g) => {
    if (g === void 0)
      return it.defaultSegments;
    const h = Math.round(j(g));
    return (h < 3 || h > 512) && k(p("kernelCAD segment count must be from 3 to 512")), h;
  };
  let u;
  const m = /* @__PURE__ */ Object.create(null), f = new Nn();
  for (const g of ["Math", "Object", "Number", "String", "Array", "meta", "param", "params", "presets", "assembly", "sheetMetal", "box", "cylinder", "sphere", "torus", "path", "helix", "extrudePolygon", "extrudeRect", "extrudeCircle", "extrudeRoundedRect", "filletPolygon", "prismSide", "prismSideY", "prismFront", "prismPlan", "union", "rib", "sketch", "spurGear", "Promise", "dfmSpec", "setCameraTarget", "setCameraDistance", "setRenderEnvironment", "animationView", "selectEdges", "JSON", "spring"])
    f.values.set(g, new dt(g));
  f.values.set("undefined", void 0), f.values.set("q", new dt("q")), f.values.set("kc", new dt("kc")), f.values.set("Infinity", 1 / 0);
  function l(g, h) {
    _(h);
    const O = g.find(h);
    return O || k(p`Unknown kernelCAD name “${h}”`), O.values.get(h);
  }
  function w(g, h, O) {
    if (_(h), g instanceof dt) {
      if (g.path === "Math" && h in { PI: 1, E: 1, SQRT2: 1, SQRT1_2: 1 })
        return Math[h];
      if (g.path === "kc" && h === "q")
        return new dt("q");
      if (g.receiver === void 0)
        return new dt(`${g.path}.${h}`);
    }
    if ((typeof g == "number" || typeof g == "string" || typeof g == "boolean") && h === "value")
      return g;
    if (typeof g == "string") {
      if (h === "length")
        return g.length;
      if (/^\d+$/.test(h))
        return g[Number(h)];
      if (["startsWith", "endsWith", "includes", "toUpperCase", "toLowerCase", "slice", "padStart", "split", "replace", "replaceAll", "trim"].includes(h))
        return new dt(`string.${h}`, g);
    }
    if (typeof g == "number" && ["toFixed", "add", "subtract", "multiply", "divide", "negate", "min", "max", "abs", "clamp"].includes(h))
      return new dt(`number.${h}`, g);
    if (g instanceof ss && h === "test")
      return new dt("pattern.test", g);
    if (g instanceof is) {
      if (h === "size")
        return g.map.size;
      if (["get", "set", "has", "keys", "values", "entries", "forEach"].includes(h))
        return new dt(`map.${h}`, g);
    }
    if (Array.isArray(g)) {
      if (h === "length")
        return g.length;
      if (["push", "concat", "map", "forEach", "slice", "filter", "reduce", "some", "every", "find", "findIndex", "includes", "indexOf", "splice", "join", "flatMap", "flat", "reverse", "fill", "at", "entries", "unshift", "sort"].includes(h))
        return new dt(`array.${h}`, g);
      if (/^\d+$/.test(h))
        return g[Number(h)];
    }
    if (g instanceof Ot)
      return h === "_kind" ? "kc.query" : h === "target" ? g.target : h === "lenient" ? g.lenient || void 0 : h === "ast" ? H(g.ast) : ["and", "or", "minus", "asLenient", "nth", "toString", "toJSON"].includes(h) ? new dt(`Query.${h}`, g) : y(`query ${h}`, O);
    if (g instanceof xn && h === "id") {
      let se = b.indexOf(g.source);
      return se < 0 && (se = b.push(g.source) - 1), `shape-${se + 1}`;
    }
    if (g instanceof io)
      return h === "name" ? g.entry.name : new dt(`PartRef.${h}`, g);
    if (g instanceof cr)
      return h === "partName" ? g.partName : h === "connector" ? g.connector : h === "origin" ? [...g.worldOrigin] : h === "axis" ? [...g.axis] : y(`connector property ${h}`, O);
    const v = g instanceof xn ? "Shape" : g instanceof ft ? "Sketch" : g instanceof as ? "PathBuilder" : g instanceof Cr ? "Assembly" : void 0;
    return v ? new dt(`${v}.${h}`, g) : E(g) ? g[h] : g == null ? k(p`Cannot read “${h}” of nothing`, O) : y(`property ${h}`, O);
  }
  function M(g, h) {
    const O = g.computed ? Y(g.property, h) : g.property.name;
    return typeof O != "string" && typeof O != "number" && y("computed property", g), _(String(O));
  }
  function T(g, h, O, v = !1) {
    if (g.type === "Identifier") {
      _(g.name), O.values.set(g.name, h), v && O.constants.add(g.name);
      return;
    }
    if (g.type === "AssignmentPattern") {
      T(g.left, h === void 0 ? Y(g.right, O) : h, O, v);
      return;
    }
    if (g.type === "ObjectPattern") {
      for (const se of g.properties)
        (se.type !== "Property" || se.computed) && y("destructuring", se), T(se.value, w(h, String(se.key.name ?? se.key.value)), O, v);
      return;
    }
    if (g.type === "ArrayPattern") {
      const se = W(h);
      g.elements.forEach((he, be) => {
        he && (he.type === "RestElement" ? T(he.argument, se.slice(be), O, v) : T(he, se[be], O, v));
      });
      return;
    }
    y(g.type, g);
  }
  function K(g, h, O) {
    if (g.type === "Identifier") {
      const v = O.find(_(g.name));
      v || k(p`Unknown kernelCAD name “${g.name}”`, g), v.constants.has(g.name) && y("const reassignment", g), v.values.set(g.name, h);
      return;
    }
    if (g.type === "MemberExpression") {
      const v = Y(g.object, O), se = M(g, O);
      if (E(v)) {
        v[se] = h;
        return;
      }
      if (Array.isArray(v) && /^\d+$/.test(se) && Number(se) < it.arrayItems) {
        v[Number(se)] = h;
        return;
      }
    }
    y("assignment target", g);
  }
  function B(g, h, O) {
    if (g === "===")
      return h === O;
    if (g === "!==")
      return h !== O;
    if (g === "==")
      return h == O;
    if (g === "!=")
      return h != O;
    if (g === "+" && (typeof h == "string" || typeof O == "string"))
      return String(h) + String(O);
    const v = ["<", "<=", ">", ">="].includes(g), se = v ? Z(h) : Q(h), he = v ? Z(O) : Q(O);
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
    return y(g);
  }
  function Y(g, h) {
    switch (P(g), g.type) {
      case "Literal":
        if (g.value === null || ["boolean", "string", "number"].includes(typeof g.value))
          return g.value;
        if (g.regex) {
          const { pattern: O, flags: v } = g.regex;
          return (O.length > 1024 || !/^[gimsu]*$/.test(v)) && y("regular expression", g), new ss(new RegExp(O, v.replace("g", "")));
        }
        return y("literal", g);
      case "TemplateLiteral":
        return g.quasis.map((O, v) => O.value.cooked + (v < g.expressions.length ? String(Y(g.expressions[v], h)) : "")).join("");
      case "Identifier":
        return l(h, g.name);
      case "ArrayExpression": {
        const O = [];
        for (const v of g.elements)
          v || y("array holes", g), v.type === "SpreadElement" ? O.push(...W(Y(v.argument, h))) : O.push(Y(v, h)), ne(O);
        return O;
      }
      case "ObjectExpression": {
        const O = F();
        for (const v of g.properties) {
          if (v.type === "SpreadElement") {
            const he = Y(v.argument, h);
            if (!E(he))
              return y("object spread", v);
            for (const [be, Me] of Object.entries(he))
              O[_(be)] = Me;
            continue;
          }
          (v.type !== "Property" || v.kind !== "init" || v.method) && y("object property", v);
          const se = v.computed ? String(Y(v.key, h)) : String(v.key.name ?? v.key.value);
          O[_(se)] = Y(v.value, h);
        }
        return O;
      }
      case "MemberExpression": {
        const O = Y(g.object, h);
        return g.optional && O == null ? void 0 : w(O, M(g, h), g);
      }
      case "ChainExpression":
        return Y(g.expression, h);
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return g.generator && y("generator", g), new Ir(g, h);
      case "CallExpression": {
        const O = Y(g.callee, h);
        if (g.optional && O == null)
          return;
        const v = [];
        for (const se of g.arguments)
          se.type === "SpreadElement" ? v.push(...W(Y(se.argument, h))) : v.push(Y(se, h)), ne(v);
        return s = g.start, wt(O, v);
      }
      case "NewExpression": {
        if (g.callee.type === "Identifier" && g.callee.name === "Array") {
          const v = g.arguments.map((se) => Y(se, h));
          return wt(new dt("Array"), v);
        }
        if (g.callee.type !== "Identifier" || g.callee.name !== "Map")
          return y("new", g);
        const O = new is();
        if (g.arguments[0])
          for (const v of W(Y(g.arguments[0], h))) {
            const [se, he] = W(v);
            typeof se != "string" && typeof se != "number" && y("Map key", g), O.map.set(se, he);
          }
        return O;
      }
      case "BinaryExpression":
        if (g.operator === "in") {
          const O = Y(g.left, h), v = Y(g.right, h);
          return (typeof O == "string" || typeof O == "number") && E(v) ? Object.hasOwn(v, _(String(O))) : typeof O == "number" && Array.isArray(v) ? Number.isInteger(O) && O >= 0 && O < v.length : y("in", g);
        }
        return g.operator === "instanceof" ? y(g.operator, g) : B(g.operator, Y(g.left, h), Y(g.right, h));
      case "LogicalExpression": {
        const O = Y(g.left, h);
        return g.operator === "&&" ? O && Y(g.right, h) : g.operator === "||" ? O || Y(g.right, h) : O ?? Y(g.right, h);
      }
      case "ConditionalExpression":
        return Y(Y(g.test, h) ? g.consequent : g.alternate, h);
      case "UnaryExpression": {
        const O = Y(g.argument, h);
        return g.operator === "!" ? !O : g.operator === "void" ? void 0 : g.operator === "-" ? -j(O) : g.operator === "+" ? j(O) : g.operator === "typeof" ? O instanceof Ir || O instanceof dt ? "function" : O === null ? "object" : typeof O : y(g.operator, g);
      }
      case "AssignmentExpression": {
        if (["&&=", "||=", "??="].includes(g.operator))
          return y(g.operator, g);
        const O = g.operator === "=" ? Y(g.right, h) : B(g.operator.slice(0, -1), Y(g.left, h), Y(g.right, h));
        return K(g.left, O, h), O;
      }
      case "UpdateExpression": {
        const O = j(Y(g.argument, h)), v = O + (g.operator === "++" ? 1 : -1);
        return K(g.argument, v, h), g.prefix ? v : O;
      }
      case "AwaitExpression":
        return Y(g.argument, h);
      // every value is already evaluated; await is the identity
      case "SequenceExpression": {
        let O;
        for (const v of g.expressions)
          O = Y(v, h);
        return O;
      }
      default:
        return y(g.type, g);
    }
  }
  function V(g, h) {
    for (const O of g)
      O.type === "FunctionDeclaration" && (O.generator && y("generator", O), h.values.set(_(O.id.name), new Ir(O, h)));
    for (const O of g) {
      const v = q(O, h);
      if (v)
        return v;
    }
  }
  function re(g, h) {
    const O = q(g, h);
    if (O !== "continue")
      return O;
  }
  function q(g, h) {
    switch (P(g), g.type) {
      case "VariableDeclaration":
        for (const O of g.declarations)
          T(O.id, O.init ? Y(O.init, h) : void 0, h, g.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        i = Y(g.expression, h);
        return;
      case "ReturnStatement":
        return new cs(g.argument ? Y(g.argument, h) : void 0);
      case "BlockStatement":
        return V(g.body, new Nn(h));
      case "EmptyStatement":
        return;
      case "BreakStatement":
        return g.label && y("labelled break", g), "break";
      case "ContinueStatement":
        return g.label && y("labelled continue", g), "continue";
      case "IfStatement":
        return Y(g.test, h) ? q(g.consequent, h) : g.alternate ? q(g.alternate, h) : void 0;
      case "ForStatement": {
        const O = new Nn(h);
        g.init && (g.init.type === "VariableDeclaration" ? q(g.init, O) : Y(g.init, O));
        const v = g.init?.type === "VariableDeclaration" && g.init.kind === "let", se = (Me) => {
          if (!v)
            return Me;
          const $ = new Nn(h);
          for (const [I, D] of Me.values)
            $.values.set(I, D);
          return $;
        };
        let he = se(O), be = 0;
        for (; !g.test || Y(g.test, he); ) {
          ++be > it.loopIterations && k(p("kernelCAD loop limit exceeded"), g, "resource-limit");
          const Me = re(g.body, he);
          if (Me === "break")
            break;
          if (Me)
            return Me;
          he = se(he), g.update && Y(g.update, he);
        }
        return;
      }
      case "ForOfStatement": {
        const O = Y(g.right, h), v = typeof O == "string" ? [...O] : W(O);
        v.length > it.loopIterations && k(p("kernelCAD loop limit exceeded"), g, "resource-limit");
        for (const se of v) {
          const he = new Nn(h);
          g.left.type !== "VariableDeclaration" && y("for-of target", g), T(g.left.declarations[0].id, se, he, g.left.kind === "const");
          const be = re(g.body, he);
          if (be === "break")
            break;
          if (be)
            return be;
        }
        return;
      }
      case "WhileStatement": {
        let O = 0;
        for (; Y(g.test, h); ) {
          ++O > it.loopIterations && k(p("kernelCAD loop limit exceeded"), g, "resource-limit");
          const v = re(g.body, new Nn(h));
          if (v === "break")
            break;
          if (v)
            return v;
        }
        return;
      }
      case "ThrowStatement":
        return k(p("kernelCAD source threw an error"), g);
      case "SwitchStatement": {
        const O = Y(g.discriminant, h), v = new Nn(h);
        let se = !1;
        for (const he of g.cases) {
          if (se || (se = he.test === null ? !1 : Y(he.test, v) === O), !se)
            continue;
          const be = V(he.consequent, v);
          if (be === "break")
            return;
          if (be)
            return be;
        }
        if (!se) {
          const he = g.cases.findIndex((be) => be.test === null);
          if (he >= 0)
            for (const be of g.cases.slice(he)) {
              const Me = V(be.consequent, v);
              if (Me === "break")
                return;
              if (Me)
                return Me;
            }
        }
        return;
      }
      default:
        return y(g.type, g);
    }
  }
  const le = (g) => j(g);
  function pe(g, h, O, v) {
    Math.hypot(...h) < 1e-12 && k(p("Transform axis must be nonzero"));
    let se = `axisRotate(${at(h)}, ${Se(O)}, ${g.source})`;
    if (v !== void 0) {
      const he = X(v);
      se = `move(${at(he)}, axisRotate(${at(h)}, ${Se(O)}, move(${at(he.map((be) => -be))}, ${g.source})))`;
    }
    return ae(se, g.color);
  }
  function ve(g, h, O) {
    const [v, se] = g, [he, be] = O, [Me, $] = h, I = 2 * (v * (be - $) + he * ($ - se) + Me * (se - be));
    if (Math.abs(I) < 1e-12)
      return [h];
    const D = ((v * v + se * se) * (be - $) + (he * he + be * be) * ($ - se) + (Me * Me + $ * $) * (se - be)) / I, A = ((v * v + se * se) * (Me - he) + (he * he + be * be) * (v - Me) + (Me * Me + $ * $) * (he - v)) / I, J = Math.hypot(v - D, se - A), G = (Oe, Ne) => Math.atan2(Ne - A, Oe - D), ee = G(v, se), ie = (Oe) => {
      for (; Oe < 0; )
        Oe += 2 * Math.PI;
      for (; Oe >= 2 * Math.PI; )
        Oe -= 2 * Math.PI;
      return Oe;
    }, oe = ie(G(he, be) - ee), me = ie(G(Me, $) - ee), $e = oe <= me ? me : me - 2 * Math.PI, we = ai(J, $e, it.arcSegments);
    return Array.from({ length: we }, (Oe, Ne) => Ne === we - 1 ? h : [D + J * Math.cos(ee + $e * (Ne + 1) / we), A + J * Math.sin(ee + $e * (Ne + 1) / we)]);
  }
  const Ie = (g) => `polygonGenerated2d(pointConcat(${Array.from({ length: Math.ceil(g.length / 256) }, (h, O) => `pointConcat(${g.slice(O * 256, O * 256 + 256).map((v) => `point(${Se(v[0])}, ${Se(v[1])})`).join(", ")})`).join(", ")}))`;
  function L(g) {
    if (g.length > 1024)
      return [g];
    let h = 0;
    for (const Me of g)
      h = Math.max(h, Math.abs(Me[0]), Math.abs(Me[1]));
    const O = 1e-9 * Math.max(1, h), v = g.slice();
    for (let Me = 0, $ = !0; $ && Me < 64; Me++) {
      $ = !1;
      for (let I = 0; I < v.length && !$; I++)
        for (let D = 0; D < v.length && !$; D++) {
          const A = v[D], J = v[(D + 1) % v.length];
          if (I === D || I === (D + 1) % v.length)
            continue;
          const G = J[0] - A[0], ee = J[1] - A[1], ie = G * G + ee * ee;
          if (ie < O * O)
            continue;
          const oe = ((v[I][0] - A[0]) * G + (v[I][1] - A[1]) * ee) / ie;
          oe <= 1e-9 || oe >= 1 - 1e-9 || Math.hypot(A[0] + oe * G - v[I][0], A[1] + oe * ee - v[I][1]) < O && (v.splice(D + 1, 0, [...v[I]]), $ = !0);
        }
    }
    const se = (Me) => Me.reduce(($, I, D) => {
      const A = Me[(D + 1) % Me.length];
      return $ + I[0] * A[1] - A[0] * I[1];
    }, 0) / 2, he = (Me, $) => {
      const I = Me.filter((D, A) => Math.hypot(D[0] - Me[(A + 1) % Me.length][0], D[1] - Me[(A + 1) % Me.length][1]) >= O);
      if (I.length < 3 || Math.abs(se(I)) < O)
        return [];
      if ($ < 64) {
        for (let D = 0; D < I.length; D++)
          for (let A = D + 2; A < I.length; A++)
            if (!(D === 0 && A === I.length - 1) && Math.hypot(I[D][0] - I[A][0], I[D][1] - I[A][1]) < O)
              return [...he(I.slice(D, A), $ + 1), ...he([...I.slice(A), ...I.slice(0, D)], $ + 1)];
      }
      return [I];
    }, be = he(v, 0);
    return be.length ? be : [g];
  }
  const R = (g) => {
    if (g.expression)
      return g.expression;
    if (!g.circle && g.contours.length === 1) {
      const h = L(g.contours[0]);
      if (h.length > 1 || h[0] !== g.contours[0] && h[0].length !== g.contours[0].length)
        return z(new ft(h));
    }
    return z(g);
  }, z = (g) => g.circle ? `move2d(${Se(g.circle.cx)}, ${Se(g.circle.cy)}, circle2d(${Se(g.circle.r)}))` : g.contours.length === 1 && g.contours[0].length > 256 ? Ie(g.contours[0]) : g.contours.length === 1 ? `polygon2d(${JSON.stringify(g.contours[0].map((h) => h.map((O) => Number(Se(O)))))})` : `polygon2d(${JSON.stringify(g.contours.flat().map((h) => h.map((O) => Number(Se(O)))))}, ${JSON.stringify(g.contours.reduce((h, O) => {
    const v = h.flat().length;
    return h.push(O.map((se, he) => v + he)), h;
  }, []))})`;
  function de(g, h, O) {
    if (g.length < 3 || h === 0)
      return g;
    const v = [];
    for (let se = 0; se < g.length; se++) {
      const he = g[(se + g.length - 1) % g.length], be = g[se], Me = g[(se + 1) % g.length], $ = [he[0] - be[0], he[1] - be[1]], I = [Me[0] - be[0], Me[1] - be[1]], D = Math.hypot(...$), A = Math.hypot(...I);
      if (D < 1e-12 || A < 1e-12) {
        v.push(be);
        continue;
      }
      const J = [$[0] / D, $[1] / D], G = [I[0] / A, I[1] / A], ee = Math.max(-1, Math.min(1, J[0] * G[0] + J[1] * G[1])), ie = Math.acos(ee);
      if (ie < 1e-6 || Math.PI - ie < 1e-6) {
        v.push(be);
        continue;
      }
      let oe = h / Math.tan(ie / 2);
      oe = Math.min(oe, D / 2, A / 2);
      const me = oe * Math.tan(ie / 2), $e = [be[0] + J[0] * oe, be[1] + J[1] * oe], we = [be[0] + G[0] * oe, be[1] + G[1] * oe], Oe = [J[0] + G[0], J[1] + G[1]], Ne = Math.hypot(...Oe), Je = me / Math.sin(ie / 2), Te = [be[0] + Oe[0] / Ne * Je, be[1] + Oe[1] / Ne * Je], Ye = Math.atan2($e[1] - Te[1], $e[0] - Te[0]);
      let et = Math.atan2(we[1] - Te[1], we[0] - Te[0]) - Ye;
      for (; et > Math.PI; )
        et -= 2 * Math.PI;
      for (; et < -Math.PI; )
        et += 2 * Math.PI;
      for (let Ue = 0; Ue <= O; Ue++)
        v.push([Te[0] + me * Math.cos(Ye + et * Ue / O), Te[1] + me * Math.sin(Ye + et * Ue / O)]);
    }
    return v.length > it.arrayItems && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), v;
  }
  const U = /* @__PURE__ */ new WeakMap(), fe = /* @__PURE__ */ new WeakMap(), ye = (g) => g.reduce((h, O, v) => {
    const se = g[(v + 1) % g.length];
    return h + O[0] * se[1] - se[0] * O[1];
  }, 0);
  function ge(g, h, O = 6, v = 24) {
    const se = ye(g) < 0 ? g.slice().reverse() : g, he = se.length;
    se.some((A) => h.radius + A[0] <= 0) && k(p("kernelCAD helix sweep profile crosses the helix axis"));
    const be = Math.max(2, Math.ceil(h.turns * v)), Me = Math.max(1, Math.min(Math.floor((512 - 2 * he) / (2 * he)), Math.floor((512 - he) / he) - 1)), $ = (A) => {
      const J = 2 * Math.PI * h.turns * A / be, G = h.start + J, ee = Math.cos(G), ie = Math.sin(G), oe = h.pitch * J / (2 * Math.PI);
      return se.map(([me, $e]) => [(h.radius + me) * ee, (h.radius + me) * ie, $e + oe]);
    }, I = [], D = [];
    {
      const A = se.map((ie, oe) => oe), J = (ie, oe, me) => (oe[0] - ie[0]) * (me[1] - ie[1]) - (oe[1] - ie[1]) * (me[0] - ie[0]), G = (ie, oe, me, $e) => J(oe, me, ie) >= -1e-12 && J(me, $e, ie) >= -1e-12 && J($e, oe, ie) >= -1e-12;
      let ee = A.length * A.length + 4;
      for (; A.length > 3 && ee-- > 0; ) {
        let ie = !1;
        for (let oe = 0; oe < A.length; oe++) {
          const me = A[(oe + A.length - 1) % A.length], $e = A[oe], we = A[(oe + 1) % A.length];
          if (!(J(se[me], se[$e], se[we]) <= 1e-12) && !A.some((Oe) => Oe !== me && Oe !== $e && Oe !== we && G(se[Oe], se[me], se[$e], se[we]))) {
            D.push([me, $e, we]), A.splice(oe, 1), ie = !0;
            break;
          }
        }
        if (!ie)
          break;
      }
      A.length === 3 && D.push([A[0], A[1], A[2]]);
    }
    for (let A = 0; A < be; A += Me) {
      const J = Math.min(be, A + Me), G = [], ee = [];
      for (let me = A; me <= J; me++)
        G.push(...$(me));
      for (let me = 0; me < J - A; me++)
        for (let $e = 0; $e < he; $e++) {
          const we = ($e + 1) % he, Oe = me * he + $e, Ne = me * he + we, Je = (me + 1) * he + we, Te = (me + 1) * he + $e;
          ee.push([Oe, Ne, Je], [Oe, Je, Te]);
        }
      const ie = (J - A) * he;
      for (const [me, $e, we] of D)
        ee.push([we, $e, me], [ie + me, ie + $e, ie + we]);
      let oe = 0;
      for (const me of ee)
        for (let $e = 1; $e + 1 < me.length; $e++) {
          const [we, Oe, Ne] = [G[me[0]], G[me[$e]], G[me[$e + 1]]];
          oe += we[0] * (Oe[1] * Ne[2] - Oe[2] * Ne[1]) - we[1] * (Oe[0] * Ne[2] - Oe[2] * Ne[0]) + we[2] * (Oe[0] * Ne[1] - Oe[1] * Ne[0]);
        }
      if (oe < 0)
        for (const me of ee)
          me.reverse();
      I.push(`polyhedron(${JSON.stringify(G.map((me) => me.map(($e) => O === 6 ? Number(Se($e)) : Number($e.toFixed(O)) + 0)))}, ${JSON.stringify(ee)})`);
    }
    return I.length === 1 ? I[0] : `union(${I.join(", ")})`;
  }
  function xe(g, h) {
    const O = g.reduce((G, ee) => G + ee.length, 0), v = Math.max(6, Math.min(24, Math.floor(190 / (Math.max(1, O) * Math.max(0.5, h.turns)))));
    if (g.length === 1)
      return ge(g[0], h, 6, v);
    const se = (G, ee) => {
      let ie = !1;
      for (let oe = 0, me = ee.length - 1; oe < ee.length; me = oe++) {
        const [$e, we] = ee[oe], [Oe, Ne] = ee[me];
        we > G[1] != Ne > G[1] && G[0] < (Oe - $e) * (G[1] - we) / (Ne - we) + $e && (ie = !ie);
      }
      return ie;
    }, he = [], be = [];
    for (let G = 0; G < g.length; G++) {
      let ee = 0;
      for (let ie = 0; ie < g.length; ie++)
        G !== ie && se(g[G][0], g[ie]) && ee++;
      ee % 2 === 0 ? he.push(g[G]) : be.push(g[G]);
    }
    if (!he.length)
      return ge(g[0], h, 6, v);
    const Me = he.map((G) => ge(G, h, 6, v)), $ = Me.length === 1 ? Me[0] : `union(${Me.join(", ")})`;
    if (!be.length)
      return $;
    const I = Math.min(5e-3, Math.max(1e-3, h.turns * 2e-3)), D = { radius: h.radius, pitch: h.pitch, turns: h.turns + 2 * I, start: h.start - 2 * Math.PI * I }, A = be.map((G) => ge(G.map(([ee, ie]) => [ee, ie - h.pitch * I]), D, 6, v)), J = A.length === 1 ? A[0] : `union(${A.join(", ")})`;
    return `subtract(${$}, ${J})`;
  }
  function De(g, h) {
    const O = 2 * Math.PI, v = (Me) => (Me % O + O) % O, se = g.map((Me, $) => {
      const I = Va(Me), D = ye(Me) > 0, A = (ie) => v(Math.atan2(ie[1] - I[1], ie[0] - I[0])), J = D ? Me : Me.slice().reverse(), G = new Set(D ? h[$] : h[$].map((ie) => Me.length - 1 - ie)), ee = J.map(A);
      return { points: J, corners: G, angles: ee, seen: J.every((ie, oe) => {
        const me = v(ee[(oe + 1) % J.length] - ee[oe]);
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
    const be = se.map(({ points: Me, corners: $, angles: I }) => {
      const D = [], A = [], J = [];
      he.forEach((ee, ie) => {
        const oe = v(he[(ie + 1) % he.length] - ee) || O;
        A.push(D.length);
        const me = I.findIndex(($e) => Math.abs(v($e - ee + Math.PI) - Math.PI) < 1e-6);
        if (me >= 0)
          D.push(Me[me]), J.push(me);
        else {
          const $e = I.findIndex((Ue, Ge) => v(ee - Ue) < v(I[(Ge + 1) % I.length] - Ue)), we = Me[$e], Oe = Me[($e + 1) % Me.length], Ne = [-Math.sin(ee), Math.cos(ee)], Je = Va(Me), Te = (we[0] - Je[0]) * Ne[0] + (we[1] - Je[1]) * Ne[1], Ye = (Oe[0] - Je[0]) * Ne[0] + (Oe[1] - Je[1]) * Ne[1], et = Te / (Te - Ye);
          D.push(we.map((Ue, Ge) => Ue + (Oe[Ge] - Ue) * et)), J.push($e + et);
        }
        I.map(($e, we) => ({ i: we, d: v($e - ee) })).filter(($e) => $e.d > 1e-6 && $e.d < oe - 1e-6 && !$.has($e.i)).sort(($e, we) => $e.d - we.d).forEach(($e) => {
          D.push(Me[$e.i]), J.push($e.i);
        });
      });
      const G = Me.length;
      return { ring: D, marks: A, at: J.map((ee) => ee % G) };
    });
    return { rings: be.map((Me) => Me.ring), starts: be.map((Me) => Me.marks), at: be.map((Me) => Me.at) };
  }
  function Ae(g, h, O, v) {
    const se = h.map((I, D) => I.map((A) => [g[D][A][0], g[D][A][1], g[D][A][2]])), he = !O && se[0].length > 2 ? pl(se) : se, be = se[0].length, Me = g.map((I, D) => {
      const A = he[D].map((G) => se[D].indexOf(G)), J = (A[1] - A[0] + be) % be === 1;
      return A.map((G, ee) => {
        const ie = h[D][J ? G : A[(ee + 1) % be]], oe = h[D][J ? (G + 1) % be : G], me = (oe - ie + I.length) % I.length || I.length, $e = Array.from({ length: me + 1 }, (we, Oe) => {
          const Ne = (ie + Oe) % I.length;
          return { p: I[Ne], f: Oe / me, w: O?.[D][Ne] };
        });
        if (O && me > 1) {
          const we = v[D], Oe = $e[0].w, Ne = (Te) => ((Te - Oe) % we + we) % we || 0, Je = Ne($e[me].w) || we;
          for (const Te of $e.slice(1, -1))
            Te.f = Ne(Te.w) / Je;
        }
        return J ? $e : $e.reverse().map((we) => ({ ...we, f: 1 - we.f }));
      });
    }), $ = (I, D) => {
      let A = 0;
      for (; A < I.length - 2 && I[A + 1].f <= D + 1e-12; )
        A++;
      const J = (D - I[A].f) / (I[A + 1].f - I[A].f);
      return J < 1e-9 ? I[A].p : I[A].p.map((G, ee) => G + (I[A + 1].p[ee] - G) * J);
    };
    return Me.map((I) => I.flatMap((D, A) => {
      const J = Math.max(...Me.map((G) => G[A].length - 1));
      return Array.from({ length: J }, (G, ee) => $(D, ee / J));
    }));
  }
  function _e(g, h, O) {
    const v = Ua(g, "closest");
    if (!v)
      return y("loft sections that the polar rule cannot match");
    const se = [], he = [], be = (A) => se.push([...A]) - 1, Me = v.map((A) => A.map(be)), $ = Me[0].length;
    for (let A = 0; A + 1 < v.length; A++)
      for (let J = 0; J < $; J++) {
        const G = (J + 1) % $, ee = Me[A][J], ie = Me[A][G], oe = Me[A + 1][G], me = Me[A + 1][J];
        if (Lf(se[ee], se[ie], se[oe], se[me])) {
          const $e = be([0, 1, 2].map((we) => (se[ee][we] + se[ie][we] + se[oe][we] + se[me][we]) / 4));
          he.push([ee, ie, $e], [ie, oe, $e], [oe, me, $e], [me, ee, $e]);
        } else
          he.push([ee, ie, oe], [ee, oe, me]);
      }
    const I = (A, J, G) => {
      const ee = be(J ?? [0, 1, 2].map((ie) => A.reduce((oe, me) => oe + se[me][ie], 0) / A.length));
      for (let ie = 0; ie < $; ie++) {
        const oe = [A[ie], A[(ie + 1) % $], ee];
        he.push(G ? oe.reverse() : oe);
      }
    };
    if (I(Me[0], h, !0), I(Me.at(-1), O, !1), se.length > 512 || he.length > 512)
      return y("loft over the CAD Script polyhedron limits");
    let D = 0;
    for (const [A, J, G] of he) {
      const [ee, ie, oe] = [se[A], se[J], se[G]];
      D += ee[0] * (ie[1] * oe[2] - ie[2] * oe[1]) - ee[1] * (ie[0] * oe[2] - ie[2] * oe[0]) + ee[2] * (ie[0] * oe[1] - ie[1] * oe[0]);
    }
    if (D < 0)
      for (const A of he)
        A.reverse();
    return `polyhedron(${JSON.stringify(se.map((A) => A.map((J) => Number(Se(J)))))}, ${JSON.stringify(he)})`;
  }
  function Ve(g, h, O) {
    const v = () => y("sweep along a rail other than an exact helix");
    if (O.section !== void 0 || O.spine !== void 0 && O.spine !== "polyline" && O.spine !== "smooth" || O.transitionMode !== void 0 && O.transitionMode !== "right" && O.transitionMode !== "round" || !Array.isArray(h))
      return v();
    const se = (je, Re, rt = 1) => je.map((st, tt) => st + Re[tt] * rt), he = (je, Re) => je.reduce((rt, st, tt) => rt + st * Re[tt], 0), be = (je) => Math.hypot(...je), Me = (je) => je.map((Re) => Re / be(je)), $ = (je, Re) => [je[1] * Re[2] - je[2] * Re[1], je[2] * Re[0] - je[0] * Re[2], je[0] * Re[1] - je[1] * Re[0]], I = h.map((je) => X(je)), D = j(O.bendRadius ?? 0);
    if (I.length < 2 || I.length > 256)
      return v();
    if (O.spine === "smooth" && I.length > 2)
      return y("sweep along a smooth rail");
    if (be(I[0]) > 1e-9)
      return y("sweep along a rail that does not start at the origin");
    const A = I.slice(1).map((je, Re) => se(je, I[Re], -1));
    A.some((je) => be(je) < 1e-9) && k(p("A kernelCAD rail needs distinct points"));
    const J = A.map(Me), G = !g.circle && !g.expression && g.contours.length === 1 && U.has(g.contours[0]) ? g.contours[0] : void 0, ee = G ? Math.hypot(G[0][0], G[0][1]) : 0, oe = !!G && ee > 0 && G.every((je, Re) => {
      const rt = G[(Re + 1) % G.length], st = Math.abs(je[0] * rt[1] - je[1] * rt[0]) / ee ** 2;
      return Math.abs(Math.hypot(je[0], je[1]) - ee) < 1e-9 * ee && st < Math.sin(Math.PI / 12) && je[0] * rt[0] + je[1] * rt[1] > 0;
    }) ? ee : g.circle && Math.hypot(g.circle.cx, g.circle.cy) < 1e-9 ? g.circle.r : void 0, me = Math.abs(J[0][2]) > 1 - 1e-12, $e = (je) => Math.max(96, Math.min(256, Math.ceil(12 * Math.PI / je))), we = 0.2, Oe = (je, Re, rt) => {
      const st = he(Re, rt), tt = $(Re, rt), kt = be(tt);
      if (kt < 1e-12)
        return je;
      const Lt = tt.map((nn) => nn / kt);
      return se(se(je.map((nn) => nn * st), $(Lt, je), kt), Lt, he(Lt, je) * (1 - st));
    };
    let Ne = [0, 0];
    if (oe === void 0 && !g.ring && !me) {
      if (g.expression || g.contours.length !== 1)
        return y("sweep of a profile with holes to the side");
      const je = g.contours[0], Re = U.get(je)?.map((rt) => je[rt]) ?? je;
      Ne = g.circle ? [g.circle.cx, g.circle.cy] : [0, 1].map((rt) => Re.reduce((st, tt) => st + tt[rt], 0) / Re.length);
    }
    const Je = J[0].map((je) => -je), Te = (je) => me ? je : Oe(je, [0, 0, 1], Je);
    let Ye = Te([1, 0, 0]), et = Te([0, 1, 0]), Ue = se([Ne[0], Ne[1], 0], Te([-Ne[0], -Ne[1], 0]));
    const Ge = he(Ue, J[0]);
    Ue = se(Ue, J[0], -Ge);
    const Ee = g.contours[0]?.length && !g.expression ? g.contours.flat() : void 0, Ce = (je) => se(se(Ue, Ye, je[0]), et, je[1]), Be = oe ?? g.ring?.outer ?? (Ee ? Math.max(...Ee.map((je) => be(Ce(je)))) : void 0), Pe = (je, Re, rt, st, tt) => `affine([${[0, 1, 2].flatMap((kt) => [Re[kt], rt[kt], st[kt], je[kt]]).map((kt) => Or(Math.abs(kt) < 1e-15 ? 0 : kt)).join(", ")}], ${tt})`, Xe = (je) => {
      const Re = Me($(je, Math.abs(je[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
      return [Re, $(je, Re)];
    }, lt = A.map((je, Re) => [Re ? 0 : Ge, be(je) + (Re === A.length - 1 ? Ge : 0)]), Yt = A.map(() => 0), bn = A.map(() => []), jn = [], Yr = [], Bn = 4 * ((Be ?? 0) + Math.abs(Ge) + A.reduce((je, Re) => je + be(Re), 0)), Gr = oe === void 0 ? R(g) : `circle2d(${Se(oe)}, ${it.defaultSegments})`;
    Yr.push({ x: Ye, y: et, at: Ue });
    for (let je = 1; je < A.length; je++) {
      const Re = J[je - 1], rt = J[je], st = Math.acos(Math.max(-1, Math.min(1, he(Re, rt)))), tt = Yr[je - 1];
      if (Yr.push({ x: Oe(tt.x, Re, rt), y: Oe(tt.y, Re, rt), at: Oe(tt.at, Re, rt) }), st < 1e-9)
        continue;
      if (Math.PI - st < 0.02)
        return y("sweep rail that turns back on itself");
      if (Be === void 0)
        return y("sweep of a combined profile round a corner");
      const kt = Me(se(rt, Re, -he(Re, rt))), Lt = kt.map((vt) => -vt), nn = $(Lt, Re), vr = (vt) => `affine2d(${[he(tt.x, Lt), he(tt.y, Lt), vt + he(tt.at, Lt), he(tt.x, nn), he(tt.y, nn), he(tt.at, nn)].map((un) => Or(Math.abs(un) < 1e-15 ? 0 : un)).join(", ")}, ${Gr})`, er = oe !== void 0;
      if (D > 0 && st >= 0.08) {
        D <= (er ? oe : Ee ? Math.max(...Ee.map((un) => he(se(se(tt.at, tt.x, un[0]), tt.y, un[1]), kt))) : Be) && k(p("The kernelCAD bend radius must be larger than the pipe"));
        const vt = D * Math.tan(st / 2);
        Yt[je - 1] += vt, Yt[je] += vt, lt[je - 1][1] -= vt, lt[je][0] += vt, jn.push(Pe(se(se(I[je], Re, -vt), kt, D), Lt, Re, nn, `revolve(${er ? `move2d(${Se(D)}, 0, ${Gr})` : vr(D)}, ${Se(st * 180 / Math.PI)}, ${$e(st)})`));
      } else if (O.transitionMode === "round" && st >= we) {
        if (!Ee && oe === void 0 && !g.ring)
          return v();
        (er || !Ee || Ee.some((vt) => he(se(se(tt.at, tt.x, vt[0]), tt.y, vt[1]), Lt) > 1e-9)) && jn.push(Pe(I[je], Lt, Re, nn, `revolve(intersect2d(${er ? Gr : vr(0)}, move2d(${Se(Bn / 2)}, 0, rectangle2d(${Se(Bn)}, ${Se(2 * Bn)}, true))), ${Se(st * 180 / Math.PI)}, ${$e(st)})`));
      } else {
        const vt = Me(se(Re, rt)), un = Be * Math.tan(st / 2) + Be / 10, Wr = (Sr) => {
          const [zl, Ul] = Xe(Sr);
          return Pe(se(I[je], Sr, Bn / 2), zl, Ul, Sr, `box(${Se(Bn)}, ${Se(Bn)}, ${Se(Bn)})`);
        };
        lt[je - 1][1] += un, lt[je][0] -= un, bn[je - 1].push(Wr(vt)), bn[je].push(Wr(vt.map((Sr) => -Sr)));
      }
    }
    return A.some((je, Re) => Yt[Re] > be(je) + 1e-9) && k(p("A leg of the kernelCAD rail is too short for its bends")), A.forEach((je, Re) => {
      const [rt, st] = lt[Re], tt = st - rt;
      if (tt < 1e-9)
        return;
      const { x: kt, y: Lt, at: nn } = Yr[Re], vr = $(kt, Lt), er = he(vr, J[Re]) > 0, vt = oe !== void 0 ? (() => {
        const [un, Wr] = Xe(J[Re]);
        return Pe(se(I[Re], J[Re], (rt + st) / 2), un, Wr, J[Re], `cylinder(${Se(oe)}, ${Se(tt)})`);
      })() : Pe(se(se(I[Re], nn), J[Re], er ? rt : st), kt, Lt, vr, `extrudeProfile(${Se(tt)}, ${Gr})`);
      jn.push(bn[Re].length ? `subtract(${vt}, ${bn[Re].join(", ")})` : vt);
    }), ae(jn.length === 1 ? jn[0] : `union(${jn.join(", ")})`, void 0, jn.length === 1 ? void 0 : { kind: "union", items: jn });
  }
  const qe = { xy: [0, 0, 1], xz: [0, 1, 0], yz: [1, 0, 0] };
  function Qe(g, h) {
    if (typeof g == "string" && qe[g])
      return { normal: qe[g], origin: [0, 0, 0] };
    if (E(g) && typeof g.plane == "string" && qe[g.plane] && Object.keys(g).every((O) => O === "plane" || O === "offset")) {
      const O = qe[g.plane], v = j(g.offset ?? 0);
      return { normal: O, origin: O.map((se) => se * v) };
    }
    if (h === "mirror" && E(g) && g.normal !== void 0 && Object.keys(g).every((O) => O === "normal" || O === "origin")) {
      const O = X(g.normal);
      return Math.hypot(...O) < 1e-12 && k(p("Transform axis must be nonzero")), { normal: O, origin: X(g.origin) };
    }
    return y(`${h} plane`);
  }
  const Le = (g, { normal: h, origin: O }) => O.every((v) => v === 0) ? `mirror(${at(h)}, ${g.source})` : `move(${at(O)}, mirror(${at(h)}, move(${at(O.map((v) => -v))}, ${g.source})))`, We = (g, h, O, v) => g.expression ? new ft([], void 0, O(g.expression)) : new ft(g.contours.map((se) => {
    const he = se.map(h), be = U.get(se);
    return be && U.set(he, be), he;
  }), g.circle && v?.(g.circle));
  function $t(g, h, O, v) {
    const se = ce(O, v === "extrude" ? ["twistAngle", "taperDeg", "symmetric", "faceLabels"] : ["twistAngle", "faceLabels"], v), he = j(se.twistAngle ?? 0), be = j(se.taperDeg ?? 0), Me = se.symmetric === !0;
    if (h <= 0 && k(p("Expected a positive kernelCAD extrusion depth")), (he !== 0 || Me) && be !== 0 || he !== 0 && Me)
      return y(`${v} with two of twistAngle, taperDeg and symmetric`);
    let $;
    if (be !== 0) {
      Math.abs(be) >= 90 && k(p("Expected a kernelCAD taper between -90 and 90 degrees"));
      const D = h * Math.tan(be * Math.PI / 180);
      if (g.circle) {
        const A = g.circle.r - D;
        A <= 0 && k(p("The kernelCAD taper closes the profile")), $ = `move(${at([g.circle.cx, g.circle.cy, h / 2])}, frustum(${Se(g.circle.r)}, ${Se(A)}, ${Se(h)}))`;
      } else {
        if (g.expression || g.contours.length !== 1 || g.contours[0].length > 256)
          return y(`${v} taperDeg of a profile with holes`);
        const A = nh(g.contours[0], D);
        if (!A)
          return k(p("The kernelCAD taper closes the profile"));
        $ = `loft([[${g.contours[0].map((J) => at([J[0], J[1], 0])).join(", ")}], [${A.map((J) => at([J[0], J[1], h])).join(", ")}]])`;
      }
    } else
      $ = he === 0 ? `extrudeProfile(${Se(h)}, ${R(g)})` : `extrudeProfile(${Se(h)}, ${R(g)}, ${Se(he)}, ${Math.min(4096, Math.max(1, Math.ceil(Math.abs(he))))})`;
    const I = ae(Me ? `move(${at([0, 0, -h / 2])}, ${$})` : $);
    for (const { name: D, from: A, to: J } of g.labels) {
      const G = (ee, ie) => [0, 1].map((oe) => ee(A[oe], J[oe]) + ie);
      x.push({ origin: I.source, name: D, edges: { within: { min: [...G(Math.min, -1e-3), -1e-3], max: [...G(Math.max, 1e-3), h + 1e-3] } } });
    }
    return Mt(I.source, se.faceLabels), I;
  }
  function Mt(g, h) {
    if (h !== void 0) {
      if (!E(h))
        return y("faceLabels");
      for (const [O, v] of Object.entries(h))
        x.push({ origin: g, name: O, face: Vt(v, "faceLabels") });
    }
  }
  function ot(g, h) {
    if (Dn.test(g.source))
      return y(`${h} after a fillet, chamfer, shell or draft`);
    let O;
    try {
      O = Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: ao(g.source) }).shape;
    } catch {
      return y(`${h} of a part over the CAD Script limits`);
    }
    const v = es(O);
    return [...v.min, ...v.max].some((se) => se === void 0) ? y(`${h} of a cut or intersected solid whose bounds are not certain`) : { min: v.min, max: v.max };
  }
  const en = { top: [2, 1, 0, 1], bottom: [2, -1, 0, 1], front: [1, -1, 0, 2], back: [1, 1, 0, 2], left: [0, -1, 1, 2], right: [0, 1, 1, 2] }, tn = (g, h, O, v) => v ? !1 : n.features ? !0 : y(typeof O == "string" && O in en ? `shape.${h} on a solid other than a box or cylinder` : `${h} face ${typeof O == "string" ? O : "selector"}`);
  function Cn(g, h) {
    if (typeof h != "string" || !g.frame)
      return;
    const O = x.filter((D) => D.name === h && D.face && Us(g.source, D.origin, c)), v = O.length === 1 ? O[0].face : void 0, se = v && "side" in v ? v.side : h, he = en[se];
    if (!he)
      return;
    const [be, Me, $, I] = he;
    return { frame: g.frame, n: be, sign: Me, ua: $, va: I };
  }
  const Kr = (g, h, O) => g === 2 ? h > 0 ? O : `axisRotate([1, 0, 0], 180, ${O})` : g === 1 ? `axisRotate([1, 0, 0], ${h > 0 ? -90 : 90}, ${O})` : h > 0 ? `axisRotate([1, 1, 1], 120, ${O})` : `axisRotate([0, 0, 1], 90, axisRotate([1, 0, 0], -90, ${O}))`, In = (g, h, O, v) => Array.from({ length: v }, (se, he) => [g + O * Math.cos(2 * Math.PI * he / v), h + O * Math.sin(2 * Math.PI * he / v)]), Nl = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }, Hn = (g, h) => {
    if (typeof g == "string") {
      const v = /^([+-]?)([xyz])$/i.exec(g);
      return v ? Nl[v[2].toUpperCase()].map((se) => v[1] === "-" ? -se : se) : y(`${h} ${g}`);
    }
    const O = X(g);
    return Math.hypot(...O) < 1e-12 && k(p("Transform axis must be nonzero")), O;
  }, bi = (g) => {
    const h = ["atX", "atY", "atZ"].map((O) => g[O] === void 0 ? void 0 : j(g[O]));
    return h.some((O) => O !== void 0) ? { at: h } : {};
  }, kr = (g, h) => g[h] === void 0 ? {} : { [h]: j(g[h]) }, Tl = { PLANE: "plane", CYLINDER: "cylinder", CYLINDRE: "cylinder", CONE: "cone", SPHERE: "sphere", TORUS: "torus" };
  function Vt(g, h) {
    if (g instanceof Ot)
      return g.target !== "face" && g.target !== "any" ? y(`${h} face by a query for ${g.target}s`) : { query: g.ast };
    if (typeof g == "string") {
      if (g in en)
        return { side: g };
      const be = /^@kc\[([^/\]]+)\/(?:face|edge)\/([^/\]]+)\]$/.exec(g), Me = /^([A-Za-z][\w-]*)\.(.+)$/.exec(g);
      return be ? { label: be[2], ...be[1] === "base" ? {} : { owner: be[1] } } : Me ? { label: Me[2], owner: Me[1] } : /^[\w-]+$/.test(g) ? { label: g } : y(`${h} at the named face '${g}'`);
    }
    const O = E(g) ? ce(g, ["atX", "atY", "atZ", "containsPoint", "byNormal", "parallelTo", "parallel", "extreme", "minArea", "maxArea", "ofSurfaceType", "tolerance"], `${h} face`) : y(`${h} face`), v = O.parallelTo ?? O.parallel, se = { XY: [0, 0, 1], XZ: [0, 1, 0], YZ: [1, 0, 0] }, he = O.ofSurfaceType === void 0 ? void 0 : Tl[String(O.ofSurfaceType)] ?? y(`${h} face of type ${String(O.ofSurfaceType)}`);
    return {
      ...bi(O),
      ...O.containsPoint === void 0 ? {} : { contains: X(O.containsPoint) },
      ...O.byNormal === void 0 ? {} : { normal: Hn(O.byNormal, `${h} face normal`) },
      ...v === void 0 ? {} : { parallel: typeof v == "string" && se[v] || Hn(v, `${h} face`) },
      ...O.extreme === void 0 ? {} : { extreme: Hn(O.extreme, `${h} face`) },
      ...kr(O, "minArea"),
      ...kr(O, "maxArea"),
      ...kr(O, "tolerance"),
      ...he ? { surface: he } : {}
    };
  }
  const _l = { LINE: "line", CIRCLE: "circle", ELLIPSE: "ellipse" };
  function Po(g, h, O) {
    if (g === void 0)
      return { all: !0 };
    if (g instanceof Ot)
      return g.target === "edge" ? { query: g.ast } : { faces: [Vt(g, h)] };
    if (g instanceof Ka)
      return O && g.shape.source === O.source ? g.edges : y(`${h} edges selected on another shape`);
    if (typeof g == "string")
      return { faces: [Vt(g, h)] };
    if (!E(g))
      return y(`${h} edges chosen by a query object or an earlier selection`);
    if ("face" in g)
      return ce(g, ["face"], `${h} edges`), { faces: (Array.isArray(g.face) ? g.face : [g.face]).map((I) => Vt(I, h)) };
    const v = ce(g, ["atX", "atY", "atZ", "near", "within", "parallel", "parallelTo", "perpendicular", "perpendicularTo", "convex", "concave", "ofCurveType", "tolerance", "angleTolerance", "ofFace"], `${h} edges`), se = v.parallel ?? v.parallelTo, he = v.perpendicular ?? v.perpendicularTo, be = v.ofCurveType === void 0 ? void 0 : _l[String(v.ofCurveType)] ?? y(`${h} edges of type ${String(v.ofCurveType)}`);
    for (const I of ["convex", "concave"])
      if (v[I] !== void 0 && typeof v[I] != "boolean")
        return y(`${h} edges option ${I}`);
    const Me = v.convex !== void 0 ? v.convex : v.concave !== void 0 ? !v.concave : void 0;
    if (v.convex !== void 0 && v.concave !== void 0 && v.convex === v.concave)
      return y(`${h} edges both convex and concave`);
    let $;
    if (v.within !== void 0) {
      const I = ce(v.within, ["min", "max", "xMin", "xMax", "yMin", "yMax", "zMin", "zMax"], `${h} edges within`), D = (A, J) => I[A] !== void 0 ? X(I[A]) : ["x", "y", "z"].map((G) => I[G + J] === void 0 ? void 0 : j(I[G + J]));
      $ = { min: D("min", "Min"), max: D("max", "Max") };
    }
    return {
      ...bi(v),
      ...se === void 0 ? {} : { parallel: Hn(se, `${h} edges along`) },
      ...he === void 0 ? {} : { perpendicular: Hn(he, `${h} edges across`) },
      ...Me === void 0 ? {} : { convex: Me },
      ...be ? { curve: be } : {},
      ...kr(v, "tolerance"),
      ...kr(v, "angleTolerance"),
      ...$ ? { within: $ } : {},
      ...v.ofFace === void 0 ? {} : { ofFace: Vt(v.ofFace, h) }
    };
  }
  function Pl(g, h, O) {
    const v = `shape.${h}`, se = e.slice(0, s).split(`
`).length, he = ($) => {
      const I = j($);
      return I >= 0.01 && I <= 1e4 || k(p("Fillet and chamfer sizes must be between 0.01 and 10000 mm")), I;
    };
    if (h === "draft") {
      const $ = ce(O[1], ["face", "neutralPlane", "pullDir"], v), I = j(O[0]);
      if (Math.abs(I) >= 0.01 && Math.abs(I) <= 89 || k(p("The draft angle must be between 0.01 and 89 degrees, or negative to tilt the other way")), $.face === void 0)
        return y(`${v} without a face`);
      c.push({ operation: h, source: g.source, line: se, draft: { angle: I, faces: (Array.isArray($.face) ? $.face : [$.face]).map((D) => Vt(D, v)), ...$.neutralPlane === void 0 ? {} : { neutral: Vt($.neutralPlane, v) }, ...$.pullDir === void 0 ? {} : { pull: Hn($.pullDir, `${v} pull direction`) } } });
    } else if (h === "shell") {
      const $ = ce(O[1], ["face", "direction", "closed"], v);
      if ($.direction !== void 0 && $.direction !== "inward" && $.direction !== "outward")
        return y(`${v} direction ${String($.direction)}`);
      if ($.face === void 0 != ($.closed === !0))
        return y(`${v} without an open face`);
      c.push({ operation: h, source: g.source, wall: he(O[0]), open: $.face === void 0 ? [] : (Array.isArray($.face) ? $.face : [$.face]).map((I) => Vt(I, v)), ...$.direction === "outward" ? { outward: !0 } : {}, line: se });
    } else if (Array.isArray(O[0])) {
      const $ = h === "fillet" ? "radius" : "distance";
      O[0].length || k(p("Expected a bounded kernelCAD array")), c.push({ operation: h, source: g.source, line: se, groups: O[0].map((I) => {
        const D = ce(I, ["edges", $], `${v} group`);
        return { size: he(D[$]), edges: Po(D.edges, v, g) };
      }) });
    } else {
      if (E(O[0]) || h === "fillet" && O.length > 2)
        return y(`${v} with a radius that changes along the edge`);
      let $;
      if (O[2] !== void 0) {
        const I = ce(O[2], ["distance2", "angleDeg", "face"], v);
        if (I.distance2 === void 0 == (I.angleDeg === void 0))
          return y(`${v} without one second leg`);
        const D = I.face ?? (typeof O[1] == "string" ? O[1] : E(O[1]) && Object.keys(O[1]).length === 1 ? O[1].face : void 0);
        if (D === void 0 || Array.isArray(D))
          return y(`${v} with two legs and no face to measure on`);
        $ = { ...I.distance2 !== void 0 ? { distance2: he(I.distance2) } : { angle: j(I.angleDeg) }, on: Vt(D, v) };
      }
      c.push({ operation: h, source: g.source, line: se, groups: [{ size: he(O[0]), edges: Po(O[1], v, g) }], ...$ ? { leg: $ } : {} });
    }
    c.length > 64 && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit");
    const be = c.at(-1).groups, Me = h !== "shell" && h !== "draft" && be?.length === 1 && ("all" in be[0].edges || Object.keys(be[0].edges).every(($) => ["parallel", "convex", "tolerance", "angleTolerance"].includes($)));
    return ae(ns(c.length - 1), g.color, void 0, Me ? g.frame : void 0);
  }
  function wi(g, h) {
    return c.push({ operation: h.pad ? "pad" : "cut", source: g.source, line: e.slice(0, s).split(`
`).length, place: h }), c.length > 64 && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), ae(ns(c.length - 1), g.color, void 0, h.pad ? void 0 : g.frame);
  }
  const On = (g) => g instanceof Ot ? g : y("query argument");
  function Ro(g, h, O) {
    const v = (be) => typeof be == "string" ? be : y(`query ${g} argument`), se = (be) => new Ot("any", be), he = (be) => be === void 0 ? {} : { kind: Ra.find((Me) => Me === be) ?? y("query kind") };
    if (O) {
      if (g === "asLenient")
        return new Ot(O.target, O.ast, !0);
      if (g === "toString")
        return hh(O);
      if (g === "toJSON")
        return H({ _kind: "kc.query", target: O.target, ast: O.ast, ...O.lenient ? { lenient: !0 } : {} });
      if (g === "nth")
        return new Ot(O.target, { op: "nthElement", query: O.ast, index: j(h[0]) }, O.lenient);
      const be = On(h[0]).ast;
      return new Ot(O.target, g === "minus" ? { op: "subtraction", a: O.ast, b: be } : { op: g === "and" ? "intersection" : "union", queries: [O.ast, be] }, O.lenient);
    }
    if (Ra.some((be) => be === g))
      return dh(g, h.map(On));
    switch (g) {
      case "nothing":
        return se({ op: "nothing" });
      case "everything": {
        const be = he(h[0]).kind;
        return be ? new Ot(be, { op: "everything", kind: be }) : y("query kind");
      }
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return se({ op: g, id: v(h[0]), ...he(h[1]) });
      case "ownedByPart":
        return se({ op: g, query: On(h[0]).ast });
      case "ownerPart":
        return new Ot("part", { op: g, query: On(h[0]).ast });
      case "union":
      case "intersection": {
        const be = h.map(On);
        return be.length ? new Ot(be[0].target, { op: g, queries: be.map((Me) => Me.ast) }) : y(`query ${g} of nothing`);
      }
      case "subtraction": {
        const [be, Me] = [On(h[0]), On(h[1])];
        return new Ot(be.target, { op: g, a: be.ast, b: Me.ast });
      }
      case "containsPoint":
        return se({ op: g, query: { op: "nothing" }, point: X(h[0]) });
      case "closestTo":
        return se({ op: g, query: { op: "nothing" }, point: X(h[0]), ...h[1] === void 0 ? {} : { k: j(h[1]) } });
      case "geometryType":
        return se({ op: g, query: { op: "nothing" }, geomType: v(h[0]) });
      case "withLabel":
        return se({ op: g, query: { op: "nothing" }, label: v(h[0]) });
      case "withFeatureName":
        return se({ op: g, query: { op: "nothing" }, name: v(h[0]) });
      case "nthElement": {
        const be = On(h[0]);
        return new Ot(be.target, { op: g, query: be.ast, index: j(h[1]) });
      }
      case "fromString":
        return se({ op: g, ref: v(h[0]) });
      default:
        return y(`query ${g}`);
    }
  }
  const qr = (g) => g instanceof Ot ? qr(Ro("toJSON", [], g)) : Array.isArray(g) ? g.map(qr) : E(g) ? Object.fromEntries(Object.entries(g).map(([h, O]) => [h, qr(O)])) : g == null || ["number", "string", "boolean"].includes(typeof g) ? g : y("JSON.stringify of a shape"), xi = /* @__PURE__ */ new Map();
  function Rl(g) {
    const h = ce(g[1], ["thickness", "kFactor", "faceLabels"], "sheetMetal");
    if (!(g[0] instanceof ft))
      return y("sheetMetal of something other than a closed profile");
    const O = j(h.kFactor);
    O >= 0 && O <= 1 || k(p("The K-factor must be between 0 (inside) and 1 (outside)."));
    const v = $t(g[0], j(h.thickness), void 0, "sheetMetal");
    return xi.set(v.source, O), v;
  }
  function Ll(g, h) {
    const O = e.slice(0, s).split(`
`).length;
    if (!E(h[0]) || Object.keys(h[0]).length !== 1 || h[0].atX === void 0 && h[0].atY === void 0)
      return y("shape.bend at something other than { atX } or { atY }");
    const v = h[0].atX !== void 0 ? "x" : "y", se = j(h[0].atX ?? h[0].atY), he = j(h[1]), be = j(h[2]);
    let Me = g.source, $ = !0;
    for (let D = Dn.exec(Me); D; D = Dn.exec(Me)) {
      const A = c[Number(D[1])];
      A.bend && ($ = !1), Me = A.source;
    }
    const I = [...xi].filter(([D]) => Me.includes(D));
    return I.length !== 1 ? y("shape.bend of something other than one sheetMetal() blank") : (c.push({ operation: "bend", source: g.source, line: O, bend: { axis: v, at: se, angle: he, radius: be, kFactor: I[0][1], first: $ } }), c.length > 64 && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), ae(ns(c.length - 1), g.color));
  }
  function wt(g, h) {
    ++r > it.callDepth && k(p("kernelCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (g instanceof Ir) {
        const $ = new Nn(g.scope);
        if (g.node.id && $.values.set(g.node.id.name, g), g.node.params.forEach((D, A) => {
          D.type === "RestElement" ? T(D.argument, h.slice(A), $) : T(D, h[A], $);
        }), g.node.body.type !== "BlockStatement")
          return Y(g.node.body, $);
        const I = V(g.node.body.body, $);
        return I instanceof cs ? I.value : void 0;
      }
      if (!(g instanceof dt))
        return y("call target");
      const O = g.path, v = g.receiver;
      if (O.startsWith("Math.")) {
        const I = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, exp: Math.exp, log: Math.log, log2: Math.log2, log10: Math.log10, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh }[O.slice(5)];
        if (!I)
          return y(O);
        if ((O === "Math.min" || O === "Math.max") && h.some((D) => D instanceof Un)) {
          const D = h.filter((ee) => !(ee instanceof Un)).map(Z), A = h.filter((ee) => ee instanceof Un), J = O === "Math.min", G = J ? Math.min(...D) : Math.max(...D);
          return D.length && A.every((ee) => J ? ee.lower >= G : ee.upper <= G) ? G : new Un(J ? Math.min(G, ...A.map((ee) => ee.lower)) : Math.max(G, ...A.map((ee) => ee.lower)), J ? Math.min(G, ...A.map((ee) => ee.upper)) : Math.max(G, ...A.map((ee) => ee.upper)));
        }
        return I(...h.map(Z));
      }
      if (O.startsWith("q."))
        return Ro(O.slice(2), h);
      if (O.startsWith("Query."))
        return Ro(O.slice(6), h, v);
      switch (O) {
        case "JSON.stringify":
          return h.length !== 1 ? y("JSON.stringify options") : JSON.stringify(qr(h[0]));
        case "JSON.parse": {
          if (h.length !== 1 || typeof h[0] != "string")
            return y("JSON.parse options");
          let $;
          try {
            $ = JSON.parse(h[0]);
          } catch {
            return k(p("kernelCAD source threw an error"));
          }
          return H($);
        }
        case "spring": {
          const $ = ce(h[0], ["length", "coilRadius", "wireRadius", "turns", "axis", "endStyle", "pointsPerTurn"], "spring"), [I, D, A, J] = ["length", "coilRadius", "wireRadius", "turns"].map((Ue) => j($[Ue])), G = $.axis ?? "Z", ee = I / J;
          if (I > 0 && A > 0 && J > 0 && D > A || k(p("Expected a kernelCAD spring with positive sizes and a wire thinner than its coil")), $.endStyle !== void 0 && $.endStyle !== "open" || !["X", "Y", "Z"].includes(G))
            return y("spring option endStyle or axis");
          const ie = Math.atan(ee / (2 * Math.PI * D));
          if (ee * Math.cos(ie) <= 2 * A)
            return y("spring whose coils touch");
          const oe = Math.ceil(J * 3 - 1e-9), me = J / oe, $e = Math.max(2, Math.ceil(me * 24 - 1e-9)), we = (Ue) => Math.sqrt(Ue / Math.sin(Ue)), Oe = we(2 * Math.PI * me / $e), Ne = A * we(Math.PI / 10);
          if (oe > 400)
            return y("spring with more than 133 turns");
          const Je = Array.from({ length: 20 }, (Ue, Ge) => {
            const Ee = 2 * Math.PI * Ge / 20, Ce = D + Ne * Math.cos(Ee), Be = -Ne * Math.sin(Ee) * Math.sin(ie), Pe = Ne * Math.sin(Ee) * Math.cos(ie);
            return [Math.hypot(Ce, Be) * Oe - D, Pe - ee * Math.atan2(Be, Ce) / (2 * Math.PI)];
          }), Te = ge(Je, { radius: D, pitch: ee, turns: me, start: 0 }, 10), Ye = Array.from({ length: oe }, (Ue, Ge) => Ge ? `move([0, 0, ${Or(Ge * me * ee)}], axisRotate([0, 0, 1], ${Or(Ge * me * 360)}, ${Te}))` : Te), et = Ye.length === 1 ? Te : `union(${Ye.join(", ")})`;
          return ae(G === "Z" ? et : G === "X" ? `axisRotate([0, 1, 0], 90, ${et})` : `axisRotate([1, 0, 0], -90, ${et})`);
        }
        case "selectEdges": {
          if (!n.features)
            return y("selectEdges");
          const $ = te(h[0]);
          return new Ka($, Po(h[1], "selectEdges", $));
        }
        case "Array": {
          if (h.length !== 1 || typeof h[0] != "number")
            return ne([...h]);
          const $ = h[0];
          return (!Number.isInteger($) || $ < 0 || $ > it.arrayItems) && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: $ }, () => {
          });
        }
        case "Number":
          return Number(h[0]);
        case "String":
          return String(h[0]);
        case "Number.isFinite":
          return typeof h[0] == "number" && Number.isFinite(h[0]);
        case "Array.isArray":
          return Array.isArray(h[0]);
        case "Array.from": {
          const $ = h[0];
          if (!E($) || typeof $.length != "number")
            return y("Array.from source");
          const I = j($.length);
          return (I < 0 || I > it.arrayItems) && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: I }, (D, A) => h[1] === void 0 ? void 0 : wt(h[1], [void 0, A]));
        }
        case "Object.entries":
          return E(h[0]) ? Object.entries(h[0]).map(([$, I]) => [$, I]) : y("Object.entries source");
        case "Object.keys":
          return E(h[0]) ? Object.keys(h[0]) : y("Object.keys source");
        case "Object.values":
          return E(h[0]) ? Object.values(h[0]) : y("Object.values source");
        case "meta":
          if (!E(h[0]))
            return y("meta arguments");
          u = h[0];
          return;
        case "presets":
          return;
        case "param": {
          const $ = h[0];
          if (typeof $ != "string")
            return y("param name");
          const I = Object.hasOwn(t, $) ? t[$] : h[1];
          if (!["number", "string", "boolean"].includes(typeof I))
            return y("param default");
          const D = E(h[2]) ? h[2] : void 0;
          return typeof I == "number" && D && (typeof D.min == "number" && I < D.min || typeof D.max == "number" && I > D.max) && k(p`kernelCAD parameter “${$}” is outside its declared range`), m[$] = I, I;
        }
        case "params": {
          if (!E(h[0]))
            return y("params declaration");
          const $ = F();
          for (const [I, D] of Object.entries(h[0])) {
            const A = Object.hasOwn(t, I) ? t[I] : E(D) ? D.default : D;
            if (!["number", "string", "boolean"].includes(typeof A))
              return y("params default");
            m[I] = A, $[I] = A;
          }
          return $;
        }
        case "Promise.all":
          return h[0];
        case "Promise.resolve":
          return h[0];
        case "assembly":
          return new Cr(typeof h[0] == "string" ? h[0] : "model");
        case "box": {
          const [$, I, D] = h.slice(0, 3).map(j);
          ($ === 0 || I === 0 || D === 0) && k(p("Expected nonzero kernelCAD box dimensions"));
          const A = h[4] === void 0 ? void 0 : ce(h[4], ["faceLabels"], "box").faceLabels, J = `box(${Se(Math.abs($))}, ${Se(Math.abs(I))}, ${Se(Math.abs(D))})`, G = [$, I, D], ee = h[3] === !0 ? { min: G.map((oe) => -Math.abs(oe) / 2), max: G.map((oe) => Math.abs(oe) / 2) } : { min: G.map((oe) => Math.min(0, oe)), max: G.map((oe) => Math.max(0, oe)) }, ie = ae(h[3] === !0 ? J : `move(${at([$ / 2, I / 2, D / 2])}, ${J})`, void 0, void 0, ee);
          return d.push(ah(ee.min, ee.max, ie.source)), Mt(ie.source, A), ie;
        }
        case "cylinder": {
          const $ = j(h[0]), I = j(h[1]);
          ($ <= 0 || I <= 0) && k(p("Expected positive kernelCAD cylinder dimensions")), E(h[2]) && y("cylinder options in the segments argument");
          const D = h[3] === void 0 ? void 0 : ce(h[3], ["faceLabels"], "cylinder").faceLabels, A = ae(`move([0, 0, ${Se($ / 2)}], cylinder(${Se(I)}, ${Se($)}))`, void 0, void 0, { min: [-I, -I, 0], max: [I, I, $] });
          return Mt(A.source, D), d.push({ origin: A.source, labels: [["top", $, 1], ["bottom", 0, -1]].map(([J, G, ee]) => ({ owners: [], slot: `side:${J}`, patch: { kind: "plane", origin: [0, 0, G], normal: [0, 0, ee] } })) }), A;
        }
        case "sphere": {
          const $ = j(h[0]);
          return $ <= 0 && k(p("Expected a positive kernelCAD sphere radius")), ae(`sphere(${Se($)}, ${it.defaultSegments})`);
        }
        case "torus": {
          const $ = j(h[0]), I = j(h[1]);
          return ($ <= I || I <= 0) && k(p("Expected a kernelCAD torus with a positive tube inside its ring")), h[2] === void 0 ? ae(`torus(${Se($)}, ${Se(I)})`) : ae(`revolve(${R(new ft([In($, 0, I, ue(h[2]))]))}, 360)`);
        }
        case "extrudePolygon": {
          const $ = W(h[0]).map((D) => X(D, 2)), I = j(h[1]);
          return $t(new ft([$]), I, h[2], "extrudePolygon");
        }
        case "extrudeRect": {
          const [$, I, D] = h.slice(0, 3).map(j);
          return $t(new ft([], void 0, `rectangle2d(${Se($)}, ${Se(I)}, true)`), D, h[3], "extrudeRect");
        }
        case "extrudeCircle": {
          const [$, I] = h.slice(0, 2).map(j);
          return $t(new ft([], void 0, `circle2d(${Se($)}, ${it.defaultSegments})`), I, h[2], "extrudeCircle");
        }
        case "sheetMetal":
          return Rl(h);
        case "path":
          return new as();
        case "union": {
          const $ = h.flat().map(te);
          return $.length || k(p("Expected kernelCAD solid geometry")), $.length === 1 ? $[0] : wt(new dt("Shape.union", $[0]), $.slice(1));
        }
        case "dfmSpec":
        case "setCameraTarget":
        case "setCameraDistance":
        case "setRenderEnvironment":
        case "animationView":
          a.add(p`Ignored kernelCAD metadata ${O}()`);
          return;
        case "spurGear": {
          const $ = ce(h[0], ["module", "teeth", "faceWidth", "bore", "backlash", "pressureAngle", "faceLabels"], "spurGear"), I = j($.faceWidth), D = j($.bore ?? 0), A = `spurGear2d(${Se(j($.module))}, ${Se(j($.teeth))}, ${Se(j($.pressureAngle ?? 20))}, ${Se(j($.backlash ?? 0.05 * j($.module)))})`;
          return I > 0 || k(p("Expected a positive kernelCAD extrusion depth")), ae(`extrudeProfile(${Se(I)}, ${D > 0 ? `subtract2d(${A}, circle2d(${Se(D / 2)}, ${it.defaultSegments}))` : A})`);
        }
        case "sketch.text": {
          if (typeof h[0] != "string" || !h[0].trim())
            return y("sketch.text content");
          const $ = ce(h[1], ["size", "align", "position", "rotation"], "sketch.text"), I = j($.size), D = $.align === void 0 ? "left" : String($.align), [A, J] = $.position === void 0 ? [0, 0] : X($.position, 2);
          return (I <= 0 || !["left", "center", "right"].includes(D)) && k(p("Invalid kernelCAD text size or alignment")), a.add(p("Text is drawn in CrispCAD’s own sans font; letter shapes and widths can differ from kernelCAD’s")), new ft([], void 0, `move2d(${Se(A)}, ${Se(J)}, rotate2d(${Se(j($.rotation ?? 0))}, text2d(${JSON.stringify(h[0])}, ${Se(I)}, "sans", "${D}", "baseline", 1, 8)))`);
        }
        case "rib": {
          const $ = te(h[0]), I = W(h[1]).map((G) => X(G, 2)), D = ce(h[2], ["thickness", "height", "startZ"], "rib"), A = j(D.startZ ?? 0);
          (I.length < 2 || !(j(D.thickness) > 0 && j(D.height) > 0)) && k(p("Invalid kernelCAD rib"));
          const J = rh(I, j(D.thickness));
          return J ? wt(new dt("Shape.union", $), [ae(`move(${at([0, 0, A])}, extrudeProfile(${Se(j(D.height))}, ${R(new ft([J]))}))`)]) : y("rib with a bend too sharp to mitre");
        }
        // helix(): the rail points as the source builds them, remembered as a helix for sweep(rail, {spine:'helix'}).
        case "helix": {
          const $ = ce(h[0], ["radius", "pitch", "turns", "axis", "pointsPerTurn", "startAngle"], "helix"), I = j($.radius), D = j($.pitch), A = j($.turns), J = $.pointsPerTurn === void 0 ? 32 : j($.pointsPerTurn), G = $.startAngle === void 0 ? 0 : j($.startAngle), ee = $.axis === void 0 ? "Z" : String($.axis);
          if (I > 0 && D > 0 && A > 0 && J >= 1 || k(p("Expected a kernelCAD helix with positive radius, pitch and turns")), ee !== "Z")
            return y("helix axis other than Z");
          const ie = Math.round(A * J) + 1;
          if (ie > 4096)
            return y("helix with more than 4,096 rail points");
          const oe = Array.from({ length: ie }, (me, $e) => {
            const we = 2 * Math.PI * $e / J + G;
            return [I * Math.cos(we), I * Math.sin(we), D * $e / J];
          });
          return fe.set(oe, { radius: I, pitch: D, turns: A, start: G }), oe;
        }
        case "extrudeRoundedRect": {
          const [$, I, D, A] = h.slice(0, 4).map(j), J = ce(h[4], ["axis", "twistAngle", "faceLabels"], "extrudeRoundedRect"), G = J.axis === void 0 ? "z" : J.axis;
          if (J.twistAngle !== void 0 && j(J.twistAngle) !== 0 && y("extrudeRoundedRect twistAngle"), G !== "x" && G !== "y" && G !== "z")
            return y(`extrudeRoundedRect axis ${String(G)}`);
          ($ <= 0 || I <= 0 || A <= 0 || D < 0) && k(p("Invalid kernelCAD rounded rectangle"));
          const ee = Math.min(D, Math.min($, I) / 2 * 0.9999), ie = ee === 0 ? `extrudeProfile(${Se(A)}, rectangle2d(${Se($)}, ${Se(I)}, true))` : `extrudeProfile(${Se(A)}, offset2d(${Se(ee)}, 1, ${it.defaultSegments}, rectangle2d(${Se($ - 2 * ee)}, ${Se(I - 2 * ee)}, true)))`;
          return ae(G === "z" ? ie : G === "x" ? `axisRotate([1, 1, 1], 120, ${ie})` : `axisRotate([1, 0, 0], -90, ${ie})`);
        }
        // Mask prisms: a polygon extruded by the span between two bounds, then turned onto its view.
        case "prismSide":
        case "prismSideY":
        case "prismFront":
        case "prismPlan": {
          const $ = W(h[0]).map((ee) => X(ee, 2));
          $.length < 3 && k(p("kernelCAD path needs at least three points"));
          const I = O === "prismSide" ? h[1] === void 0 ? 1200 : j(h[1]) : 0, [D, A] = O === "prismSide" ? [-I, I] : [j(h[1]), j(h[2])];
          A - D > 0 || k(p("Expected a positive kernelCAD extrusion depth"));
          const J = ae(`extrudeProfile(${Se(A - D)}, ${R(new ft([$]))})`);
          if (O === "prismPlan")
            return ae(`move(${at([0, 0, D])}, ${J.source})`);
          const G = pe(J, [1, 0, 0], 90);
          return ae(O === "prismFront" ? `move(${at([D, 0, 0])}, ${pe(G, [0, 0, 1], 90).source})` : `move(${at([0, A, 0])}, ${G.source})`);
        }
        case "filletPolygon": {
          const $ = W(h[0]).map((J) => X(J, 2)), I = j(h[1]), D = ce(h[2], ["segments"], "filletPolygon"), A = D.segments === void 0 ? 8 : Math.max(1, Math.min(64, Math.round(j(D.segments))));
          return I < 0 && k(p("Invalid kernelCAD fillet radius")), de($, I, A);
        }
      }
      if (v instanceof as) {
        const $ = v.contours, I = () => {
          const D = $.at(-1);
          return D?.length || k(p("kernelCAD path needs moveTo first")), v.starts.at(-1).push(D.length - 1), D;
        };
        switch (O) {
          case "PathBuilder.moveTo":
            return $.push([[j(h[0]), j(h[1])]]), v.starts.push([]), v.tangent = void 0, v;
          case "PathBuilder.lineTo": {
            const D = I(), A = D.at(-1), J = [j(h[0]), j(h[1])];
            return Math.hypot(J[0] - A[0], J[1] - A[1]) > 1e-12 && (v.tangent = [J[0] - A[0], J[1] - A[1]]), D.push(J), v;
          }
          case "PathBuilder.threePointsArc": {
            const D = I(), A = D.at(-1), J = [j(h[0]), j(h[1])], G = [j(h[2]), j(h[3])];
            D.push(...ve(A, J, G));
            const ee = [J[0] - A[0], J[1] - A[1]], ie = [G[0] - A[0], G[1] - A[1]], oe = [J[0] - G[0], J[1] - G[1]], me = Math.atan2(ie[0] * oe[1] - ie[1] * oe[0], ie[0] * oe[0] + ie[1] * oe[1]), $e = Math.cos(me), we = Math.sin(me);
            return v.tangent = [ee[0] * $e - ee[1] * we, ee[0] * we + ee[1] * $e], v;
          }
          case "PathBuilder.spline":
          case "PathBuilder.nurbsSegment":
          case "PathBuilder.smoothSpline": {
            const D = I(), A = D.at(-1), J = O.slice(12), G = (oe) => oe === void 0 ? void 0 : X(oe, 2);
            let ee, ie;
            if (J === "smoothSpline") {
              const oe = ce(h[2], ["startTangent", "endTangent"], J), me = [j(h[0]), j(h[1])], $e = Math.hypot(me[0] - A[0], me[1] - A[1]) / 4, we = (Je) => {
                const Te = Math.hypot(Je[0], Je[1]);
                return Te > 1e-9 ? Je.map((Ye) => Ye / Te) : k(p("Transform axis must be nonzero"));
              }, Oe = we(G(oe.startTangent) ?? v.tangent ?? [1, 0]), Ne = we(G(oe.endTangent) ?? [1, 0]);
              $e < 1e-9 && k(p("A kernelCAD arc needs two different end points")), ee = kh(A, [A[0] + Oe[0] * $e, A[1] + Oe[1] * $e], [me[0] - Ne[0] * $e, me[1] - Ne[1] * $e], me), ie = Ne;
            } else {
              const oe = W(h[0]).map((we) => X(we, 2)), me = ce(h[1], J === "spline" ? ["startTangent", "endTangent", "tension"] : ["degree", "weights", "knots"], `path.${J}`);
              (!oe.length || Math.hypot(oe[0][0] - A[0], oe[0][1] - A[1]) > 1e-6) && k(p("A kernelCAD spline must start where the path is")), oe.length > 512 && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit");
              const $e = (we) => we === void 0 ? void 0 : W(we).map(j);
              ee = J === "spline" ? Mh(oe, G(me.startTangent), G(me.endTangent)) : $h(oe, me.degree === void 0 ? 3 : j(me.degree), $e(me.weights), $e(me.knots));
            }
            return ee ? (D.push(...vh(ee)), v.tangent = ie, v) : y(`path.${J} with these points`);
          }
          case "PathBuilder.sagittaArc":
          case "PathBuilder.bulgeArc":
          case "PathBuilder.radiusArc":
          case "PathBuilder.tangentArc":
          case "PathBuilder.bezierTo":
          case "PathBuilder.quadraticTo":
          case "PathBuilder.ellipseArc": {
            const D = I(), A = D.at(-1), J = O.slice(12);
            let G;
            if (J === "bezierTo" || J === "quadraticTo")
              G = Hd([A, ...h.slice(0, J === "bezierTo" ? 3 : 2).map((ee) => X(ee, 2))]);
            else {
              const ee = [j(h[0]), j(h[1])];
              if (Math.hypot(ee[0] - A[0], ee[1] - A[1]) < 1e-9 && k(p("A kernelCAD arc needs two different end points")), J === "tangentArc")
                v.tangent || k(p("kernelCAD tangentArc needs a segment before it")), G = Xd(A, ee, v.tangent);
              else if (J === "ellipseArc") {
                const ie = ce(h[4], ["rotationDeg", "largeArc", "clockwise"], "ellipseArc"), oe = j(h[2]), me = j(h[3]);
                (oe <= 0 || me <= 0) && k(p("Expected positive kernelCAD ellipse radii")), G = Qd(A, ee, oe, me, j(ie.rotationDeg ?? 0), ie.largeArc === !0, ie.clockwise === !0);
              } else
                G = J === "sagittaArc" ? ci(A, ee, j(h[2])) : J === "bulgeArc" ? Gd(A, ee, j(h[2])) : Wd(A, ee, j(h[2]));
              if (!G)
                return k(p("The radius of a kernelCAD radiusArc is smaller than half its chord"));
            }
            return D.push(...G.points), v.tangent = G.tangent, v;
          }
          case "PathBuilder.ellipse": {
            const [D, A, J, G] = h.slice(0, 4).map(j), ee = ce(h[4], ["rotationDeg"], "ellipse");
            return (J <= 0 || G <= 0) && k(p("Expected positive kernelCAD ellipse radii")), new ft([Zd(D, A, J, G, j(ee.rotationDeg ?? 0), it.defaultSegments)]);
          }
          case "PathBuilder.slot": {
            const D = ce(h[2], ["width", "centerDistance", "length", "angleDeg"], "slot"), A = j(D.width);
            D.length === void 0 == (D.centerDistance === void 0) && k(p("A kernelCAD slot takes either centerDistance or length"));
            const J = D.length === void 0 ? j(D.centerDistance) : j(D.length) - A;
            return A > 0 && J > 0 || k(p("Expected a kernelCAD slot longer than it is wide")), new ft([eh(j(h[0]), j(h[1]), A, J, j(D.angleDeg ?? 0))]);
          }
          case "PathBuilder.label": {
            const D = $.at(-1), A = v.starts.at(-1)?.at(-1), J = A === void 0 ? void 0 : D?.[A], G = D?.at(-1);
            return typeof h[0] == "string" && J && G && v.labels.push({ name: h[0], from: [...J], to: [...G] }), v;
          }
          case "PathBuilder.close": {
            const D = $.map((A, J) => {
              const G = A.slice(), ee = v.starts[J].slice();
              return G.length > 1 && Math.hypot(G[0][0] - G.at(-1)[0], G[0][1] - G.at(-1)[1]) < 1e-9 ? G.pop() : ee.push(G.length - 1), G.length < 3 && k(p("kernelCAD path needs at least three points")), ee.length < G.length && U.set(G, ee), G;
            });
            return D.length || k(p("kernelCAD path needs moveTo first")), new ft(D, void 0, void 0, [...v.labels]);
          }
          case "PathBuilder.circle": {
            const [D, A, J] = h.slice(0, 3).map(j);
            return J <= 0 && k(p("Expected a positive kernelCAD circle radius")), new ft([In(D, A, J, ue(h[3]))], h[3] === void 0 ? { cx: D, cy: A, r: J } : void 0);
          }
        }
        return y(O.replace("PathBuilder.", "path."));
      }
      if (v instanceof ft) {
        switch (O) {
          // A sweep along an exact helix is a screw motion of the section (the source places it, then turns it
          // about Z while it rises pitch per turn). A transverse section (in XY, origin on the axis) is a twisted
          // extrusion; an axial one (x radial from the helix start point, y along the axis) is written as the
          // swept polyhedron, in pieces within the polyhedron limits.
          case "Sketch.sweep": {
            const $ = ce(h[1], ["spine", "section", "bendRadius", "transitionMode", "frenet", "faceLabels"], "sweep"), I = Array.isArray(h[0]) ? fe.get(h[0]) : void 0;
            if ($.spine !== "helix" || !I)
              return Ve(v, h[0], $);
            const D = $.section === void 0 ? "axial" : String($.section), A = I.pitch * I.turns, J = I.start * 180 / Math.PI;
            if (D === "transverse")
              return ae(`axisRotate([0, 0, 1], ${Se(J)}, extrudeProfile(${Se(A)}, ${R(v)}, ${Se(360 * I.turns)}, ${Math.min(4096, Math.max(1, Math.ceil(I.turns * 360)))}))`);
            D !== "axial" && k(p("Expected a kernelCAD sweep section of axial or transverse"));
            const G = v.ring ? [In(0, 0, v.ring.outer, 10), In(0, 0, v.ring.inner, 10)] : v.circle ? [In(v.circle.cx, v.circle.cy, v.circle.r, 12)] : v.expression ? [] : v.contours;
            return !G.length || G.some((ee) => ee.length < 3 || ee.length > 64) ? y("axial helix sweep of a profile with over 64 points or boolean expression") : ae(xe(G, I));
          }
          case "Sketch.extrude":
            return $t(v, j(h[0]), h[1], "extrude");
          case "Sketch.translate": {
            const $ = j(h[0]), I = j(h[1]);
            return We(v, (D) => [D[0] + $, D[1] + I], (D) => `move2d(${Se($)}, ${Se(I)}, ${D})`, (D) => ({ ...D, cx: D.cx + $, cy: D.cy + I }));
          }
          case "Sketch.rotate": {
            const $ = j(h[0]), [I, D] = h[1] === void 0 ? [0, 0] : X(h[1], 2), A = Math.cos($ * Math.PI / 180), J = Math.sin($ * Math.PI / 180), G = (ee, ie) => [I + (ee - I) * A - (ie - D) * J, D + (ee - I) * J + (ie - D) * A];
            return We(v, (ee) => G(ee[0], ee[1]), (ee) => `move2d(${Se(I)}, ${Se(D)}, rotate2d(${Se($)}, move2d(${Se(-I)}, ${Se(-D)}, ${ee})))`, (ee) => {
              const [ie, oe] = G(ee.cx, ee.cy);
              return { ...ee, cx: ie, cy: oe };
            });
          }
          case "Sketch.scale": {
            const $ = j(h[0]), [I, D] = h[1] === void 0 ? [0, 0] : X(h[1], 2);
            return $ <= 0 && k(p("Expected a positive kernelCAD scale")), We(v, (A) => [I + (A[0] - I) * $, D + (A[1] - D) * $], (A) => `move2d(${Se(I * (1 - $))}, ${Se(D * (1 - $))}, scale2d(${Se($)}, ${Se($)}, ${A}))`, (A) => ({ cx: I + (A.cx - I) * $, cy: D + (A.cy - D) * $, r: A.r * $ }));
          }
          case "Sketch.reflect": {
            const $ = typeof h[0] == "string" ? { axis: h[0], offset: 0 } : E(h[0]) ? h[0] : F(), I = $.axis, D = j($.offset ?? 0);
            if (I !== "x" && I !== "y")
              return y("sketch.reflect axis");
            const A = I === "y";
            return We(v, (J) => A ? [2 * D - J[0], J[1]] : [J[0], 2 * D - J[1]], (J) => `move2d(${A ? Se(2 * D) : 0}, ${A ? 0 : Se(2 * D)}, scale2d(${A ? -1 : 1}, ${A ? 1 : -1}, ${J}))`, (J) => A ? { ...J, cx: 2 * D - J.cx } : { ...J, cy: 2 * D - J.cy });
          }
          case "Sketch.offset": {
            const $ = j(h[0]), I = ce(h[1], ["corners"], "offset"), D = I.corners === void 0 ? "round" : I.corners;
            if (D !== "round" && D !== "sharp")
              return y("offset corners");
            if ($ === 0)
              return v;
            if (v.circle) {
              v.circle.r + $ <= 0 && k(p("The kernelCAD offset leaves nothing of the profile"));
              const A = { ...v.circle, r: v.circle.r + $ };
              return new ft([In(A.cx, A.cy, A.r, it.defaultSegments)], A);
            }
            return new ft([], void 0, `offset2d(${Se($)}, ${D === "round" ? 1 : 0}, ${it.defaultSegments}, ${R(v)})`);
          }
          case "Sketch.union":
          case "Sketch.subtract":
          case "Sketch.intersect": {
            const $ = h.flat();
            if (!$.length || !$.every((G) => G instanceof ft))
              return y(`${O.slice(7)} of something other than sketches`);
            const I = (G) => G.circle && Math.hypot(G.circle.cx, G.circle.cy) < 1e-9 ? G.circle.r : 0, [D, A] = [v, $[0]].map(I), J = O === "Sketch.subtract" && $.length === 1 && A > 0 && D > A ? { outer: D, inner: A } : void 0;
            return new ft([], void 0, `${O.slice(7)}2d(${[v, ...$].map(R).join(", ")})`, [], J);
          }
          case "Sketch.revolve": {
            const $ = ce(h[0], ["angleDeg", "symmetric", "axis", "faceLabels"], "revolve"), I = $.angleDeg === void 0 ? 360 : j($.angleDeg), D = `revolve(${R(v)}, ${Se(I)}, ${it.defaultSegments})`;
            if ($.axis !== void 0) {
              const A = ce($.axis, ["through", "direction"], "revolve axis"), [J, G] = X(A.through ?? [0, 0], 2), ee = X(A.direction, 2), ie = Math.hypot(ee[0], ee[1]);
              if (I !== 360 || ie < 1e-12)
                return y("part turn about a given axis");
              const [oe, me] = [ee[0] / ie, ee[1] / ie];
              if (v.expression || !v.contours.length)
                return y("revolve of a combined profile about a given axis");
              const $e = v.contours.flat().map(([Oe, Ne]) => (Oe - J) * me - (Ne - G) * oe), we = Math.min(...$e) < -1e-9 ? -1 : 1;
              return we < 0 && Math.max(...$e) > 1e-9 ? y("revolve of a profile that crosses its axis") : ae(`affine([${[we * me, 0, oe, J, -we * oe, 0, me, G, 0, -we, 0, 0].map(Se).join(", ")}], revolve(affine2d(${[we * me, -we * oe, -we * (J * me - G * oe), oe, me, -(J * oe + G * me)].map(Se).join(", ")}, ${R(v)}), 360, ${it.defaultSegments}))`);
            }
            return ae($.symmetric === !0 && I !== 360 ? `axisRotate([0, 0, 1], ${Se(-I / 2)}, ${D})` : D);
          }
          case "Sketch.loft": {
            const $ = Array.isArray(h[0]) ? h[0] : [h[0]], I = ce(h[1], ["spacing", "planes", "ruled", "startPoint", "endPoint", "twistCenter"], "loft"), D = I.spacing === void 0 ? 10 : j(I.spacing), A = [v, ...$];
            if (A.length === 2 && I.planes === void 0 && I.startPoint === void 0 && I.endPoint === void 0 && A.every((Ee) => Ee instanceof ft && Ee.ring)) {
              const [Ee, Ce] = A.map((Pe) => Pe.ring), Be = (Pe, Xe) => `frustum(${Se(Pe)}, ${Se(Xe)}, ${Se(D)})`;
              return ae(`move([0, 0, ${Se(D / 2)}], subtract(${Be(Ee.outer, Ce.outer)}, ${Be(Ee.inner, Ce.inner)}))`);
            }
            if (!A.every((Ee) => Ee instanceof ft && Ee.contours.length === 1))
              return y("loft sections");
            let J = A.map(() => 0);
            const G = I.twistCenter === void 0 ? [0, 0] : X(I.twistCenter, 2), ee = ([Ee, Ce], Be) => {
              if (!Be)
                return [Ee, Ce];
              const Pe = Be * Math.PI / 180, Xe = Math.cos(Pe), lt = Math.sin(Pe), Yt = Ee - G[0], bn = Ce - G[1];
              return [G[0] + Yt * Xe - bn * lt, G[1] + Yt * lt + bn * Xe];
            };
            let ie = "XY", oe = A.map((Ee, Ce) => [0, 0, Ce * D]);
            if (I.planes !== void 0) {
              const Ee = W(I.planes).map((Ce) => !E(Ce) || !["XY", "YZ", "XZ"].includes(Ce.plane) || Object.keys(Ce).some((Be) => !["plane", "origin", "rotationDeg"].includes(Be)) ? y("loft plane options") : { plane: Ce.plane, origin: Ce.origin === void 0 ? [0, 0, 0] : X(Ce.origin), turn: Ce.rotationDeg === void 0 ? 0 : j(Ce.rotationDeg) });
              if (Ee.length === A.length ? J = Ee.map((Ce) => Ce.turn) : Ee.length === A.length - 1 && (J = [0, ...Ee.map((Ce) => Ce.turn)]), new Set(Ee.map((Ce) => Ce.plane)).size > 1)
                return y("loft through planes of different orientations");
              if (ie = Ee[0]?.plane ?? "XY", Ee.length === A.length)
                oe = Ee.map((Ce) => Ce.origin);
              else if (Ee.length === A.length - 1)
                oe = [[0, 0, 0], ...Ee.map((Ce) => Ce.origin)];
              else
                return y("loft plane count");
            }
            const me = (Ee, Ce, [Be, Pe, Xe]) => ie === "XY" ? [Ee + Be, Ce + Pe, Xe] : ie === "YZ" ? [Ee + Pe, Ce + Xe, Be] : [Ee + Be, Ce + Xe, -Pe], $e = (Ee) => ie === "XY" ? Ee : ie === "YZ" ? `axisRotate([1, 1, 1], 120, ${Ee})` : `axisRotate([1, 0, 0], 90, ${Ee})`;
            let we = A.map((Ee, Ce) => Ee.contours[0].map((Be) => {
              const [Pe, Xe] = ee(Be, J[Ce]);
              return me(Pe, Xe, oe[Ce]);
            }));
            const Oe = A.map((Ee) => U.get(Ee.contours[0]));
            let Ne = !1;
            const Je = A.map((Ee) => !!Ee.circle);
            if (Oe.some(Boolean) || Je.some(Boolean) && !Je.every(Boolean)) {
              const Ee = we.map((Ce, Be) => Je[Be] ? [0] : Oe[Be] ?? Ce.map((Pe, Xe) => Xe));
              if (Ee.every((Ce) => Ce.length === Ee[0].length))
                Ee[0].length > 1 && (we = Ae(we, Ee), Ne = !0);
              else {
                const Ce = De(we, Ee);
                Ce && (we = Ae(Ce.rings, Ce.starts, Ce.at, we.map((Be) => Be.length)), Ne = !0);
              }
            }
            const Te = I.ruled !== !0 && A.length > 2, Ye = we.map((Ee) => Ee[0][2]), et = Ye.every((Ee, Ce) => Ce === 0 || Ee > Ye[Ce - 1]) || Ye.every((Ee, Ce) => Ce === 0 || Ee < Ye[Ce - 1]);
            if (I.startPoint !== void 0 || I.endPoint !== void 0 || !et) {
              if (Te)
                return y("smooth loft with point ends or sections out of order");
              const Ee = [I.startPoint, I.endPoint].map((Ce) => {
                if (Ce === void 0)
                  return;
                const [Be, Pe, Xe] = X(Ce);
                return ie === "XY" ? [Be, Pe, Xe] : ie === "YZ" ? [Pe, Xe, Be] : [Be, Xe, -Pe];
              });
              return ae($e(_e(we, Ee[0], Ee[1])));
            }
            if (Ne)
              return ae($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ee) => `[${Ee.map((Ce) => at(Ce)).join(", ")}]`).join(", ")}])`));
            if (new Set(we.map((Ee) => Ee.length)).size !== 1) {
              const Ee = Ua(we);
              return Ee ? (we = Ee.map((Ce) => Ce.map((Be) => [...Be])), ae($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ce) => `[${Ce.map((Be) => at(Be)).join(", ")}]`).join(", ")}])`))) : y("loft sections with different point counts that the polar rule cannot match");
            }
            const Ue = we.map((Ee) => Ee.map((Ce) => Ce.map((Be) => Number(Se(Be))))), Ge = JSON.stringify(pa(we)) !== JSON.stringify(pa(Ue));
            return ae($e(`${Te ? "smoothLoft" : "loft"}([${we.map((Ee) => `[${Ee.map((Ce) => Ge ? `[${Ce.map(Or).join(", ")}]` : at(Ce)).join(", ")}]`).join(", ")}], {pairing: "closest"})`));
          }
        }
        return y(O.replace("Sketch.", "sketch."));
      }
      if (v instanceof xn) {
        switch (O) {
          case "Shape.translate": {
            const $ = Array.isArray(h[0]) ? X(h[0]) : [0, 1, 2].map((I) => j(h[I] ?? 0));
            return ae(`move(${at($)}, ${v.source})`, v.color, void 0, v.frame && { min: v.frame.min.map((I, D) => I + $[D]), max: v.frame.max.map((I, D) => I + $[D]) });
          }
          case "Shape.rotate":
            return pe(v, X(h[0]), le(h[1]), h[2]);
          case "Shape.rotateX":
            return pe(v, [1, 0, 0], le(h[0]), h[1]);
          case "Shape.rotateY":
            return pe(v, [0, 1, 0], le(h[0]), h[1]);
          case "Shape.rotateZ":
            return pe(v, [0, 0, 1], le(h[0]), h[1]);
          case "Shape.alongAxis": {
            const $ = X(h[0]), I = Math.hypot(...$);
            I < 1e-12 && k(p("Transform axis must be nonzero"));
            const [D, A, J] = $.map((G) => G / I);
            return J > 1 - 1e-12 ? v : J < -1 + 1e-12 ? pe(v, [1, 0, 0], 180) : pe(v, [-A, D, 0], Math.acos(J) * 180 / Math.PI);
          }
          case "Shape.scale": {
            const $ = Array.isArray(h[0]) ? X(h[0]) : h.length >= 3 ? h.slice(0, 3).map(j) : Array(3).fill(j(h[0]));
            return $.every((I) => I === 1) ? v : ae(`scale(${at($)}, ${v.source})`, v.color);
          }
          case "Shape.color":
            return typeof h[0] != "string" ? y("color value") : ae(v.source, h[0], v.op, v.frame);
          case "Shape.union":
          case "Shape.subtract":
          case "Shape.intersect": {
            const $ = h.flat().map(te);
            if (!$.length)
              return v;
            const I = O.slice(6);
            if (I === "intersect")
              return ae(`intersect(${[v, ...$].map((G) => G.source).join(", ")})`, v.color);
            const D = v.op?.kind === I ? v.op.items : [v.source], A = $.flatMap((G) => I === "union" && G.op?.kind === "union" ? G.op.items : [G.source]), J = [...D, ...A];
            return ae(`${I}(${J.join(", ")})`, v.color, { kind: I, items: J });
          }
          case "Shape.hole":
          case "Shape.holes":
          case "Shape.threadedHole": {
            const $ = O.slice(6), I = Cn(v, h[0]), D = ["diameter", "depth", "name", "counterbore", "countersink", "drillPoint", "thread", "upToFace", "enabled"], A = ce(h[1], O === "Shape.hole" ? ["u", "v", "at", ...D] : O === "Shape.holes" ? ["positions", ...D] : ["u", "v", "spec", "depth", "name", "modeled"], $), J = $ === "holes" ? "holes" : "hole", G = [`${J}${++S[J]}`, ...typeof A.name == "string" ? [A.name] : []];
            if (A.enabled === !1)
              return v;
            if (A.enabled !== void 0 && A.enabled !== !0)
              return y(`${$} option enabled`);
            const ee = O === "Shape.holes" ? W(A.positions).map((Pe) => E(Pe) ? [j(Pe.u ?? 0), j(Pe.v ?? 0)] : y("holes position")) : [[j(A.u ?? 0), j(A.v ?? 0)]];
            let ie;
            if (O === "Shape.threadedHole" || A.thread !== void 0 && A.thread !== !1) {
              const Pe = O === "Shape.threadedHole" ? /^M(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?$/.exec(String(A.spec)) : null, Xe = E(A.thread) ? A.thread : F();
              if (O === "Shape.threadedHole" && !Pe)
                return y(`thread ${String(A.spec)}`);
              if (A.modeled === !0 || Xe.modeled === !0)
                return y("modelled thread in a hole");
              ie = Pe ? Number(Pe[1]) : j(A.diameter);
              const lt = Rf[`M${ie}`]?.pitch, Yt = Pe?.[2] ? Number(Pe[2]) : Xe.pitch === void 0 ? lt : j(Xe.pitch);
              if (!Yt)
                return y(`thread pitch of M${ie}`);
              ie -= 1.0825 * Yt, a.add(p("Tapped holes are drilled to the thread’s minor diameter; the thread itself is not modelled"));
            } else
              ie = j(A.diameter);
            ie > 0 || k(p("Expected a positive kernelCAD hole diameter"));
            const oe = A.upToFace === void 0 && (A.depth === void 0 || A.depth === "through"), me = oe || A.upToFace !== void 0 ? void 0 : j(A.depth);
            me !== void 0 && !(me > 0) && k(p("Expected a positive kernelCAD hole depth"));
            const $e = { diameter: ie };
            if (A.counterbore !== void 0) {
              const Pe = ce(A.counterbore, ["diameter", "depth"], "counterbore"), Xe = j(Pe.diameter), lt = j(Pe.depth);
              Xe > ie && lt > 0 || k(p("A kernelCAD counterbore must be wider than its hole")), $e.counterbore = { diameter: Xe, depth: lt };
            }
            if (A.countersink !== void 0) {
              const Pe = ce(A.countersink, ["diameter", "angleDeg"], "countersink"), Xe = j(Pe.diameter), lt = Math.tan(j(Pe.angleDeg ?? 90) * Math.PI / 360);
              Xe > ie && lt > 0 || k(p("A kernelCAD countersink must be wider than its hole")), $e.countersink = { diameter: Xe, slope: lt };
            }
            if (A.drillPoint !== void 0 && A.drillPoint !== !1) {
              me === void 0 && k(p("A kernelCAD drill point needs a numeric depth"));
              const Pe = A.drillPoint === !0 ? F() : ce(A.drillPoint, ["angleDeg"], "drillPoint");
              $e.tip = ie / 2 / Math.tan(j(Pe.angleDeg ?? 118) * Math.PI / 360);
            }
            if (tn(v, $, h[0], !!I && A.at === void 0 && A.upToFace === void 0)) {
              const Pe = A.at === void 0 ? void 0 : E(A.at) ? (() => {
                const Xe = ce(A.at, ["angleDeg", "z"], "hole at");
                return { angle: j(Xe.angleDeg), z: j(Xe.z) };
              })() : X(A.at);
              return wi(v, { face: Vt(h[0], $), owners: G, hole: $e, ...Pe ? { at: Pe } : { positions: ee }, ...me !== void 0 ? { depth: me } : {}, ...A.upToFace === void 0 ? {} : { upTo: Vt(A.upToFace, $) } });
            }
            const { frame: we, n: Oe, sign: Ne, ua: Je, va: Te } = I, Ye = we.max[Oe] - we.min[Oe], et = me ?? Ye, Ue = Math.min(et, Ye), Ge = ch($e, Ue, 1, et >= Ye ? 1 : 0), Ee = [0, 0, 0];
            Ee[Oe] = -Ne;
            const Ce = ee.flatMap(([Pe, Xe]) => {
              const lt = [0, 0, 0];
              lt[Je] = (we.min[Je] + we.max[Je]) / 2 + Pe, lt[Te] = (we.min[Te] + we.max[Te]) / 2 + Xe, lt[Oe] = Ne > 0 ? we.max[Oe] : we.min[Oe], (lt[Je] < we.min[Je] || lt[Je] > we.max[Je] || lt[Te] < we.min[Te] || lt[Te] > we.max[Te]) && k(p("kernelCAD hole centre lies off its face"));
              const Yt = Ge.map((bn) => `move(${at(lt)}, ${Kr(Oe, Ne, bn)})`);
              return d.push({ origin: Yt[0], labels: lh($e, G, lt, Ee, Ue, et >= Ye) }), Yt;
            }), Be = [...v.op?.kind === "subtract" ? v.op.items : [v.source], ...Ce];
            return ae(`subtract(${Be.join(", ")})`, v.color, { kind: "subtract", items: Be }, we);
          }
          case "Shape.cutout":
          case "Shape.pad": {
            const $ = O === "Shape.pad", I = O.slice(6), D = h[0], A = ce(h[1], ["face", "depth", "name", "enabled", "upToFace"], I);
            if (!(D instanceof ft))
              return y(`${I} of something other than a closed profile`);
            const J = $ ? [] : [`cutout${++S.cutout}`, ...typeof A.name == "string" ? [A.name] : []];
            if (A.enabled === !1)
              return v;
            if (A.enabled !== void 0 && A.enabled !== !0)
              return y(`${I} option enabled`);
            const G = Cn(v, A.face), ee = !$ && A.upToFace === void 0 && (A.depth === void 0 || A.depth === "through"), ie = ee || A.upToFace !== void 0 ? void 0 : j(A.depth);
            if (ie !== void 0 && !(ie > 0) && k(p("Expected a positive kernelCAD hole depth")), tn(v, I, A.face, !!G && A.upToFace === void 0))
              return wi(v, { face: Vt(A.face, I), owners: J, profile: R(D), outlines: D.expression ? [] : D.contours, ...$ ? { pad: $ } : {}, ...ie !== void 0 ? { depth: ie } : {}, ...A.upToFace === void 0 ? {} : { upTo: Vt(A.upToFace, I) } });
            const { frame: oe, n: me, sign: $e, ua: we, va: Oe } = G, Ne = oe.max[me] - oe.min[me], Je = ie ?? Ne + 1, Te = [0, 0, 0];
            Te[we] = (oe.min[we] + oe.max[we]) / 2, Te[Oe] = (oe.min[Oe] + oe.max[Oe]) / 2, Te[me] = $e > 0 ? oe.max[me] : oe.min[me];
            const Ye = `extrudeProfile(${Se(Je + ($ ? 0.01 : 1))}, ${R(D)})`, et = `move(${at(Te)}, ${Kr(me, $e, `move(${at([0, 0, $ ? -0.01 : -Je])}, ${Ye})`)})`;
            if ($)
              return ae(`union(${[...v.op?.kind === "union" ? v.op.items : [v.source], et].join(", ")})`, v.color);
            const Ue = [0, 0, 0];
            Ue[me] = $e;
            const { u: Ge } = fh(Ue), Ee = [Ue[1] * Ge[2] - Ue[2] * Ge[1], Ue[2] * Ge[0] - Ue[0] * Ge[2], Ue[0] * Ge[1] - Ue[1] * Ge[0]];
            D.expression || d.push({ origin: et, labels: uh(J, D.contours, Te, Ge, Ee, Ue.map((Be) => -Be), Math.min(Je, Ne), Je >= Ne) });
            const Ce = [...v.op?.kind === "subtract" ? v.op.items : [v.source], et];
            return ae(`subtract(${Ce.join(", ")})`, v.color, { kind: "subtract", items: Ce }, oe);
          }
          case "Shape.fillet":
          case "Shape.chamfer":
          case "Shape.shell":
          case "Shape.draft":
            return n.features ? Pl(v, O.slice(6), h) : y(O.replace("Shape.", "shape."));
          case "Shape.bend":
            return n.features ? Ll(v, h) : y("shape.bend");
          case "Shape.flattenPattern":
            return y("shape.flattenPattern (leave it out: sheetmetal flat unfolds the converted part)");
          case "Shape.finish": {
            const $ = E(h[1]) ? h[1] : F();
            return a.add(p`Ignored kernelCAD metadata ${O.slice(6)}()`), typeof $.color == "string" ? ae(v.source, $.color, v.op, v.frame) : v;
          }
          case "Shape.mirror":
            return ae(`union(${v.source}, ${Le(v, Qe(h[0], "mirror"))})`, v.color);
          case "Shape.reflect":
            return ae(Le(v, Qe(h[0], "reflect")), v.color);
          case "Shape.patternLinear":
          case "Shape.patternGrid":
          case "Shape.patternCircular": {
            const $ = [], I = (J) => $.push(J.every((G) => G === 0) ? v.source : `move(${at(J)}, ${v.source})`), D = (J) => {
              const G = j(J);
              return (!Number.isInteger(G) || G < 1) && k(p("Expected a whole kernelCAD pattern count")), G;
            }, A = (J) => {
              const G = ce(J, ["count", "direction", "spacing"], "pattern"), ee = X(G.direction), ie = j(G.spacing);
              return { n: D(G.count), step: ee.map((oe) => oe * ie) };
            };
            if (O === "Shape.patternLinear") {
              const { n: J, step: G } = A(h[0]);
              for (let ee = 0; ee < J; ee++)
                I(G.map((ie) => ie * ee));
            } else if (O === "Shape.patternGrid") {
              const J = ce(h[0], ["x", "y"], "patternGrid"), G = A(J.x), ee = A(J.y);
              for (let ie = 0; ie < G.n; ie++)
                for (let oe = 0; oe < ee.n; oe++)
                  I(G.step.map((me, $e) => me * ie + ee.step[$e] * oe));
            } else {
              const J = ce(h[0], ["count", "axis", "angleDeg", "pivot"], "patternCircular"), G = D(J.count), ee = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], "-X": [-1, 0, 0], "-Y": [0, -1, 0], "-Z": [0, 0, -1] }, ie = typeof J.axis == "string" ? ee[J.axis] ?? y("pattern axis") : X(J.axis), oe = j(J.angleDeg ?? 360);
              for (let me = 0; me < G; me++)
                $.push(me ? pe(v, ie, oe / G * me, J.pivot).source : v.source);
            }
            return $.length === 1 ? v : ae(`union(${$.join(", ")})`, v.color, { kind: "union", items: $ });
          }
          // The half space of a plane as a block far larger than any part within the CAD Script limits.
          case "Shape.splitByPlane": {
            const $ = X(h[0]), I = Math.hypot(...$), D = j(h[1]);
            I < 1e-12 && k(p("Transform axis must be nonzero"));
            const A = $.map((ie) => ie / I), J = 2e4, G = ae(`move([0, 0, ${J / 2}], box(${J}, ${J}, ${J}))`), ee = `move(${at(A.map((ie) => ie * D / I))}, ${wt(new dt("Shape.alongAxis", G), [A]).source})`;
            return [ae(`intersect(${v.source}, ${ee})`, v.color), ae(`subtract(${v.source}, ${ee})`, v.color)];
          }
          case "Shape.split": {
            const $ = te(h[0]), I = ce(h[1], ["keep"], "split");
            return I.keep === "intersection" ? ae(`intersect(${v.source}, ${$.source})`, v.color) : I.keep === "a_only" ? ae(`subtract(${v.source}, ${$.source})`, v.color) : I.keep === "b_only" ? ae(`subtract(${$.source}, ${v.source})`, $.color) : y("shape.split that keeps all parts");
          }
          case "Shape.recenter": {
            const $ = ce(h[0], ["x", "y", "z"], "recenter"), I = ot(v, "shape.recenter");
            return wt(new dt("Shape.translate", v), ["x", "y", "z"].map((D, A) => $[D] === !1 ? 0 : -(I.min[A] + I.max[A]) / 2));
          }
          case "Shape.seatOnFloor": {
            const $ = ce(h[0], ["center"], "seatOnFloor"), I = ot(v, "shape.seatOnFloor"), D = $.center !== !1;
            return wt(new dt("Shape.translate", v), [D ? -(I.min[0] + I.max[0]) / 2 : 0, D ? -(I.min[1] + I.max[1]) / 2 : 0, -I.min[2]]);
          }
          case "Shape.boundingBox": {
            if (ce(h[0], ["exact"], "boundingBox").exact !== !0)
              return y("shape.boundingBox without { exact: true } (padded kernel bounds)");
            if (Dn.test(v.source))
              return y("shape.boundingBox after a fillet, chamfer, shell or draft");
            let I;
            try {
              I = Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: ao(v.source) }).shape;
            } catch {
              return y("shape.boundingBox of a part over the CAD Script limits");
            }
            const D = es(I), A = (ee, ie, oe) => ee === void 0 ? new Un(ie, oe) : Number(Se(ee)), J = (ee) => D.min.map((ie, oe) => ie === void 0 || D.max[oe] === void 0 ? new Un(-1 / 0, 1 / 0) : Number(Se(ee(ie, D.max[oe])))), G = F();
            return G.min = D.min.map((ee, ie) => A(ee, D.limit.min[ie], 1 / 0)), G.max = D.max.map((ee, ie) => A(ee, -1 / 0, D.limit.max[ie])), G.size = J((ee, ie) => ie - ee), G.center = J((ee, ie) => (ee + ie) / 2), G;
          }
          case "Shape.name":
          case "Shape.label":
          case "Shape.material":
          case "Shape.tag":
          case "Shape.datum":
          case "Shape.tolerance":
          case "Shape.dimension":
            return a.add(p`Ignored kernelCAD metadata ${O.slice(6)}()`), v;
        }
        return y(O.replace("Shape.", "shape."));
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
            const I = $.b[0] - $.a[0], D = $.b[1] - $.a[1], A = $.b[2] - $.a[2], J = Math.hypot(I, D, A);
            return J < 1e-12 ? void 0 : { origin: [($.a[0] + $.b[0]) / 2, ($.a[1] + $.b[1]) / 2, ($.a[2] + $.b[2]) / 2], axis: [I / J, D / J, A / J] };
          }
          case "prism": {
            const I = ($.from + $.to) / 2;
            return { origin: [$.origin[0] + $.axis[0] * I, $.origin[1] + $.axis[1] * I, $.origin[2] + $.axis[2] * I], axis: [$.axis[0], $.axis[1], $.axis[2]] };
          }
        }
      }, he = ($) => {
        const I = [], D = /* @__PURE__ */ new Set();
        let A = $, J = 0;
        for (; Dn.test(A) && J++ < 32; )
          A = A.replace(/\bkcadFeature_(\d+)\b/g, (G, ee) => {
            const ie = Number(ee), oe = c[ie];
            return !oe || D.has(ie) ? G : (D.add(ie), I.push(oe), oe.source);
          });
        return { baseSource: A, applied: I };
      }, be = ($, I) => {
        const D = $.trim(), A = /^(?:@kc\[[^/\]]+\/face\/)?(top|bottom|front|back|left|right|center)\]?$/i.exec(D), J = /^(?:@kc\[[^/\]]+\/face\/|(?:[A-Za-z][\w-]*)\.)?(inner-(?:top|bottom|front|back|left|right)|cavity|inner-floor)\]?$/i.exec(D);
        if (A || J) {
          const { baseSource: we, applied: Oe } = he(I.source);
          if (!Dn.test(we)) {
            let Ne;
            try {
              Ne = Ht({ version: Pr, language: "brickwright-cad-script", parameters: {}, source: ao(we) }).shape;
            } catch {
              Ne = void 0;
            }
            if (Ne) {
              const Je = es(Ne);
              if (!Je.min.some((Te) => Te === void 0) && !Je.max.some((Te) => Te === void 0)) {
                const Te = [...Je.min], Ye = [...Je.max], et = Oe.filter((Ce) => Ce.operation === "shell" && typeof Ce.wall == "number" && Ce.wall > 0);
                for (const Ce of et)
                  if (Ce.outward) {
                    const Be = new Set((Ce.open ?? []).map((Pe) => "side" in Pe ? Pe.side : void 0));
                    Be.has("left") || (Te[0] -= Ce.wall), Be.has("right") || (Ye[0] += Ce.wall), Be.has("front") || (Te[1] -= Ce.wall), Be.has("back") || (Ye[1] += Ce.wall), Be.has("bottom") || (Te[2] -= Ce.wall), Be.has("top") || (Ye[2] += Ce.wall);
                  }
                const Ue = (Te[0] + Ye[0]) / 2, Ge = (Te[1] + Ye[1]) / 2, Ee = (Te[2] + Ye[2]) / 2;
                if (A)
                  switch (A[1].toLowerCase()) {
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
        const G = /^@kc\[([^/\]]+)\/(face|edge)\/([^/\]]+)\]$/.exec(D), ee = G ? null : /^([A-Za-z][\w-]*)\.(.+)$/.exec(D);
        let ie = G ? G[1] === "base" ? void 0 : G[1] : ee ? ee[1] : void 0, oe = G ? G[3] : ee ? ee[2] : /^[\w-]+$/.test(D) ? D : void 0;
        if (!oe)
          return;
        if (!ie) {
          const we = x.filter((Oe) => Oe.name === oe && Oe.face && Us(I.source, Oe.origin, c));
          if (we.length === 1 && we[0].face) {
            const Oe = we[0].face;
            if ("side" in Oe && Oe.side)
              return be(Oe.side, I);
            "label" in Oe && Oe.label && (ie = Oe.owner, oe = Oe.label);
          }
        }
        const $e = wh(I.source, d, c, []).filter((we) => ie && !we.owners.includes(ie) ? !1 : we.slot === oe || we.slot === `side:${oe}`);
        if ($e.length === 1)
          return se($e[0].patch);
      }, Me = ($, I) => {
        if (!E($))
          return y("connector definition");
        const D = $.origin;
        let A, J = [0, 0, 1];
        if (Array.isArray(D))
          A = X(D);
        else if (E(D) && D.kind === "vec3")
          A = X(D.value);
        else if (typeof D == "string" || E(D) && D.kind === "topology") {
          const ie = typeof D == "string" ? D : typeof D.ref == "string" ? D.ref : typeof D.id == "string" ? D.id : "", oe = ie ? be(ie, I) : void 0;
          if (!oe)
            return y("topology connector origin");
          A = oe.origin, J = oe.axis;
        } else
          A = [0, 0, 0];
        const G = $.axis ?? $.normal, ee = G !== void 0 ? X(G) : J;
        return { origin: A, axis: ee };
      };
      if (v instanceof io) {
        if (O === "PartRef.connector") {
          const $ = h[0];
          if (typeof $ != "string")
            return y("connector name");
          if (h.length >= 2 && h[1] !== void 0)
            return v.entry.connectors.set($, Me(h[1], v.entry.rawShape)), v;
          const I = v.entry.connectors.get($);
          if (!I)
            return k(p`Unknown connector “${$}” on part “${v.entry.name}”`);
          const D = [v.entry.at[0] + I.origin[0], v.entry.at[1] + I.origin[1], v.entry.at[2] + I.origin[2]];
          return new cr(v.assembly, v.entry.name, $, D, I.axis);
        }
        return ["PartRef.part", "PartRef.model", "PartRef.mate", "PartRef.connect", "PartRef.place", "PartRef.coupleMates"].includes(O) ? wt(new dt(`Assembly.${O.slice(8)}`, v.assembly), h) : y(O.replace("PartRef.", "part."));
      }
      if (v instanceof Cr) {
        switch (O) {
          case "Assembly.part": {
            const $ = h[0];
            if (typeof $ != "string")
              return y("part name");
            const I = h[1] instanceof Ir ? wt(h[1], []) : h[1];
            if (I instanceof Cr)
              return y("nested assembly");
            const D = te(I), A = E(h[2]) ? h[2] : void 0, J = /* @__PURE__ */ new Map();
            if (A && E(A.connectors))
              for (const [oe, me] of Object.entries(A.connectors))
                J.set(oe, Me(me, D));
            let G = [0, 0, 0], ee;
            if (A && A.connect !== void 0) {
              if (A.at !== void 0)
                return k(p("assembly.part cannot combine at and connect"));
              if (!E(A.connect) || typeof A.connect.connector != "string" || !(A.connect.to instanceof cr))
                return y("assembly part option connect");
              const oe = A.connect.to;
              if (oe.assembly !== v)
                return k(p("Connected parts must belong to the same assembly"));
              const me = J.get(A.connect.connector);
              if (!me)
                return k(p`Unknown connector “${A.connect.connector}” on part “${$}”`);
              G = [oe.worldOrigin[0] - me.origin[0], oe.worldOrigin[1] - me.origin[1], oe.worldOrigin[2] - me.origin[2]], ee = oe.partName;
              const $e = typeof A.connect.name == "string" ? A.connect.name : `${oe.partName}.${oe.connector}-${$}.${A.connect.connector}`;
              v.connections.push({ name: $e, partA: oe.partName, partB: $, anchor: oe.worldOrigin, axis: oe.axis });
            } else A && A.at !== void 0 && (G = X(A.at));
            const ie = { name: $, rawShape: D, shape: D, at: G, connectors: J, ...ee ? { connectParent: ee } : {} };
            return v.parts.push(ie), new io(v, ie);
          }
          case "Assembly.model":
            return v;
          case "Assembly.connect": {
            const $ = typeof h[0] == "string" ? h[0] : "connect", I = h[1], D = h[2];
            return !(I instanceof cr) || !(D instanceof cr) ? y("assembly.connect") : I.assembly !== v || D.assembly !== v ? k(p("Connected parts must belong to the same assembly")) : (v.connections.some((J) => J.partA === I.partName && J.partB === D.partName || J.partA === D.partName && J.partB === I.partName) || v.connections.push({ name: $, partA: I.partName, partB: D.partName, anchor: I.worldOrigin, axis: I.axis }), v);
          }
          case "Assembly.connector":
            return a.add(p`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.mate": {
            const $ = (oe) => {
              if (oe instanceof cr)
                return { part: oe.partName, conn: oe.connector };
              if (typeof oe == "string") {
                const me = oe.indexOf(".");
                if (me > 0 && me < oe.length - 1)
                  return { part: oe.slice(0, me), conn: oe.slice(me + 1) };
              }
            }, I = typeof h[0] == "string" ? h[0] : "mate", D = $(h[1]), A = $(h[2]), J = typeof h[3] == "string" ? h[3] : "fastened", G = h.find(E), ee = D ? v.parts.find((oe) => oe.name === D.part) : void 0, ie = A ? v.parts.find((oe) => oe.name === A.part) : void 0;
            if (ee && ie && D && A && ee.connectors.has(D.conn) && ie.connectors.has(A.conn)) {
              if (!["fastened", "planar", "revolute", "prismatic", "cylindrical", "pin_slot", "ball"].includes(J))
                return y(`assembly.mate kind ${J}`);
              const me = G?.pose === void 0 ? void 0 : Array.isArray(G.pose) ? X(G.pose) : j(G.pose), $e = G?.limitsDeg !== void 0 && Array.isArray(G.limitsDeg) && G.limitsDeg.length === 2 ? [j(G.limitsDeg[0]), j(G.limitsDeg[1])] : void 0, we = G?.limitsMm !== void 0 && Array.isArray(G.limitsMm) && G.limitsMm.length === 2 ? [j(G.limitsMm[0]), j(G.limitsMm[1])] : void 0;
              return v.mates.push({ name: I, partA: ee.name, connA: D.conn, partB: ie.name, connB: A.conn, kind: J, ...me !== void 0 ? { pose: me } : {}, ...$e ? { limitsDeg: $e } : {}, ...we ? { limitsMm: we } : {} }), v;
            }
            return G && G.pose !== void 0 && j(G.pose) !== 0 ? y("assembly.mate with a nonzero pose") : (a.add(p`Ignored kernelCAD assembly mate(); parts keep their authored placement`), v);
          }
          case "Assembly.coupleMates":
            return a.add(p`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
          case "Assembly.place":
            return a.add(p`Ignored kernelCAD assembly ${O.slice(9)}(); parts keep their authored placement`), v;
        }
        return y(O.replace("Assembly.", "assembly."));
      }
      if (Array.isArray(v)) {
        const $ = v, I = h[0];
        switch (O) {
          case "array.push":
            return ne([...$, ...h]), $.push(...h), $.length;
          case "array.concat":
            return ne($.concat(...h.map((D) => Array.isArray(D) ? D : [D])));
          case "array.slice":
            return $.slice(h[0] === void 0 ? 0 : j(h[0]), h[1] === void 0 ? void 0 : j(h[1]));
          case "array.map":
            return $.map((D, A) => wt(I, [D, A, $]));
          case "array.flatMap":
            return ne($.flatMap((D, A) => {
              const J = wt(I, [D, A, $]);
              return Array.isArray(J) ? J : [J];
            }));
          case "array.forEach":
            $.forEach((D, A) => wt(I, [D, A, $]));
            return;
          case "array.filter":
            return $.filter((D, A) => wt(I, [D, A, $]));
          case "array.some":
            return $.some((D, A) => wt(I, [D, A, $]));
          case "array.every":
            return $.every((D, A) => wt(I, [D, A, $]));
          case "array.find":
            return $.find((D, A) => wt(I, [D, A, $]));
          case "array.findIndex":
            return $.findIndex((D, A) => wt(I, [D, A, $]));
          case "array.splice": {
            const D = j(h[0]), A = h.length > 1 ? j(h[1]) : $.length;
            return ne([...$, ...h.slice(2)]), $.splice(D, A, ...h.slice(2));
          }
          case "array.reduce": {
            let D = h.length > 1 ? h[1] : $[0];
            for (let A = h.length > 1 ? 0 : 1; A < $.length; A++)
              D = wt(I, [D, $[A], A, $]);
            return D;
          }
          case "array.includes":
            return $.includes(h[0]);
          case "array.indexOf":
            return $.indexOf(h[0]);
          case "array.join":
            return $.map(String).join(h[0] === void 0 ? "," : String(h[0]));
          case "array.flat":
            return ne($.flat());
          case "array.reverse":
            return $.reverse();
          case "array.at":
            return $.at(j(h[0]));
          case "array.fill":
            return $.fill(h[0]);
          case "array.entries":
            return $.map((D, A) => [A, D]);
          case "array.unshift":
            return ne([...h, ...$]), $.unshift(...h), $.length;
          case "array.sort":
            return I === void 0 ? !$.every((D) => typeof D == "number") && !$.every((D) => typeof D == "string") ? y("sort without comparator") : $.sort() : $.sort((D, A) => j(wt(I, [D, A])));
        }
      }
      if (typeof v == "string") {
        const $ = v;
        switch (O) {
          case "string.startsWith":
            return $.startsWith(String(h[0]));
          case "string.endsWith":
            return $.endsWith(String(h[0]));
          case "string.includes":
            return $.includes(String(h[0]));
          case "string.toUpperCase":
            return $.toUpperCase();
          case "string.toLowerCase":
            return $.toLowerCase();
          case "string.trim":
            return $.trim();
          case "string.slice":
            return $.slice(h[0] === void 0 ? 0 : j(h[0]), h[1] === void 0 ? void 0 : j(h[1]));
          case "string.padStart":
            return $.padStart(j(h[0]), h[1] === void 0 ? " " : String(h[1]));
          case "string.split":
            return $.split(String(h[0]));
          case "string.replace":
          case "string.replaceAll":
            return typeof h[0] != "string" || typeof h[1] != "string" ? y(`${O} with a non-string pattern or replacement`) : O === "string.replace" ? $.replace(h[0], h[1]) : $.replaceAll(h[0], h[1]);
        }
      }
      if (O === "number.toFixed")
        return j(v).toFixed(h[0] === void 0 ? 0 : j(h[0]));
      if (typeof v == "number" && O.startsWith("number.")) {
        const $ = v, I = () => j(h[0]);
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
            return Math.max(I(), Math.min(j(h[1]), $));
        }
      }
      if (v instanceof ss && O === "pattern.test") {
        const $ = String(h[0]);
        return $.length > 256 ? y("long regular-expression subject") : v.regex.test($);
      }
      if (v instanceof is) {
        const $ = v.map, I = (D) => typeof D != "string" && typeof D != "number" ? y("Map key") : D;
        switch (O) {
          case "map.get":
            return $.get(I(h[0]));
          case "map.has":
            return $.has(I(h[0]));
          case "map.set":
            return $.size >= it.arrayItems && k(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), $.set(I(h[0]), h[1]), v;
          case "map.keys":
            return [...$.keys()];
          case "map.values":
            return [...$.values()];
          case "map.entries":
            return [...$.entries()].map(([D, A]) => [D, A]);
          case "map.forEach":
            $.forEach((D, A) => wt(h[0], [D, A]));
            return;
        }
      }
      return y(O);
    } finally {
      r--;
    }
  }
  const Lo = V(C.body, f), Mi = typeof u?.license == "string" ? u.license : n.ownWork ? "" : "CC-BY-4.0", Zn = (g) => typeof g == "string" && g.trim() ? g : void 0, Fo = Mi ? ti(Mi, Zn(u?.title) ?? Zn(u?.name) ?? p("kernelCAD script"), n) : void 0, Fl = C.body.at(-1), Rt = Lo instanceof cs ? Lo.value : !Lo && Fl?.type === "ExpressionStatement" && i instanceof xn ? i : void 0, Bl = Array.isArray(Rt) && Rt.length && Rt.every((g) => g instanceof xn) ? Rt.map((g, h) => ({ name: `part ${h + 1}`, shape: g })) : E(Rt) && Object.keys(Rt).length && Object.values(Rt).every((g) => g instanceof xn) ? Object.entries(Rt).map(([g, h]) => ({ name: g, shape: h })) : void 0;
  let Bo;
  const $i = (g) => {
    const h = Dh(g.parts, g.mates, g.connections, (O) => y(`closed mate loop ${O}`));
    return h.joints.length && (Bo = h.joints), g.parts.map((O) => {
      const v = h.transforms.get(O.name);
      if (!v)
        return { name: O.name, shape: O.rawShape };
      const se = Ih(v.R);
      let he = se ? pe(O.rawShape, se.axis, se.deg) : O.rawShape;
      return Math.hypot(v.t[0], v.t[1], v.t[2]) > 1e-12 && (he = wt(new dt("Shape.translate", he), [v.t])), { name: O.name, shape: he };
    });
  }, ki = Bl ?? (Rt instanceof Cr ? $i(Rt) : Rt instanceof io ? $i(Rt.assembly) : Rt instanceof xn ? [{ name: typeof u?.name == "string" ? u.name : "model", shape: Rt }] : k(p("kernelCAD source must return a shape or an assembly model"))), zo = [], Uo = [], vi = [], Vo = ki.some((g) => Dn.test(g.shape.source));
  for (const g of ki) {
    if (Vo && vi.push({ name: g.name, ...g.shape.color ? { color: g.shape.color } : {}, expression: g.shape.source }), Dn.test(g.shape.source))
      continue;
    const h = { version: Pr, language: "brickwright-cad-script", parameters: {}, source: ao(g.shape.source) };
    try {
      Ht(h).usesLoft || (h.version = 1), zo.push({ name: g.name, ...g.shape.color ? { color: g.shape.color } : {}, program: h });
    } catch (O) {
      Uo.push({ name: g.name, reason: O instanceof Error ? O.message : String(O) });
    }
  }
  !zo.length && !Vo && k(p`No kernelCAD part fits the CAD Script limits: ${Uo[0]?.reason ?? ""}`, void 0, "resource-limit");
  const Qn = (g) => typeof g == "string" ? g : void 0;
  return { ...Qn(u?.name) ? { name: Qn(u?.name) } : {}, ...Qn(u?.title) ? { title: Qn(u?.title) } : {}, ...Qn(u?.description) ? { description: Qn(u?.description) } : {}, license: Fo?.id ?? "", ...Fo ? { terms: Fo } : {}, ...Zn(u?.author) ? { author: Zn(u?.author) } : {}, .../^https:\/\/\S+$/.test(Zn(u?.source) ?? "") ? { sourceUrl: Zn(u?.source) } : {}, parts: zo, skippedParts: Uo, warnings: [...a], parameters: { ...m }, ...Bo ? { joints: Bo } : {}, ...Vo ? { features: c, featureParts: vi, labels: { births: d, aliases: x, ids: b } } : {} };
}
const Th = (e) => typeof e == "string" && /^#[0-9a-fA-F]{6}$/.test(e);
function _h(e, t, n = {}) {
  const o = {}, r = new Map(e.params.map((i) => [i.name, i])), s = (i, a) => {
    const c = r.get(i);
    c && (c.type === "number" && typeof a == "number" && Number.isFinite(a) ? o[i] = Math.min(c.max, Math.max(c.min, a)) : c.type === "color" && Th(a) ? o[i] = a.toLowerCase() : (c.type === "choice" && typeof a == "string" && c.choices.includes(a) || c.type === "boolean" && typeof a == "boolean") && (o[i] = a));
  };
  for (const i of e.params)
    o[i.name] = i.default;
  if (t !== void 0) {
    const i = e.presets[t];
    if (!i)
      throw new Error(p`Unknown preset ${t}`);
    for (const [a, c] of Object.entries(i))
      s(a, c);
  }
  for (const [i, a] of Object.entries(n))
    s(i, a);
  return o;
}
async function Ph(e, t) {
  if (await Mr(new TextEncoder().encode(e.script)) !== e.scriptSha256)
    throw new Error(p("Model catalog file does not match its SHA-256"));
  const n = Nh(e.script, t);
  if (n.license !== "CC0-1.0")
    throw new Error(p`kernelCAD content licence ${n.license} is not accepted; only CC0-1.0 and MIT models can be imported`);
  return n;
}
function Rh(e, t, n) {
  const { commit: o, committedOn: r, repository: s } = e.source, i = e.kits.find((c) => c.id === t.kit), a = `${s}/blob/${o}/${n.path}`;
  return {
    id: `kcad-${t.kit}-${t.id}`.slice(0, 96),
    version: `${s.split("/").pop()}@${o.slice(0, 12)}`,
    title: t.title,
    author: "CrispCAD kernel lab catalog contributors",
    sourceUrl: a,
    sourceRevision: { repositoryUrl: s, commit: o },
    licence: {
      spdx: "CC0-1.0",
      scope: "asset",
      attribution: `“${t.title}” (${i?.title ?? t.kit} kit) from the CrispCAD kernel lab model catalog, ${n.path} at ${o}. Dedicated to the public domain under CC0-1.0, as declared by the model's meta().`,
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
const qa = "#76b7ce", Ya = (e) => {
  if (!e)
    return qa;
  const t = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(e);
  return t ? `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase() : /^#[0-9a-f]{6}$/i.test(e) ? e.toLowerCase() : qa;
};
function Lh(e, t, n = {}) {
  const o = ke(), r = {}, s = [];
  if (e.features && !n.built)
    throw new Error(p("This kernelCAD script uses fillets, chamfers, shells or drafts, which need the exact kernel."));
  let i = n.provenance ? n.provenance.asset.licence.review === "declared" ? Jr : 5 : 4;
  const a = (b) => {
    b.version === 2 && (i = Math.max(i, 42)), Gc(b) && (i = Math.max(i, 43)), Wc(b) && (i = Math.max(i, 46));
  }, c = (b, S) => S === 1 ? t : `${t} · ${b}`, d = /* @__PURE__ */ new Map();
  for (const b of n.built ?? []) {
    i = Math.max(i, Nc, ...Object.values(b.nodes).some((S) => S.kind === "exact-feature" && Ff(S.edges)) ? [As] : [], ...Object.values(b.nodes).some((S) => S.kind === "exact-feature" && _c(S)) || mc({ nodes: b.nodes }) ? [ko] : [], ...Object.values(b.nodes).some((S) => S.kind === "exact-feature" && Tc(S)) ? [Dc] : []);
    for (const [S, k] of Object.entries(b.nodes)) {
      const y = S === b.root, P = { ...k, ...y ? { name: c(b.name, n.built.length), color: Ya(b.color) } : {}, ...n.provenance ? { provenance: [o] } : {} };
      P.kind === "code" && a(P.program), r[S] = P;
    }
    s.push(b.root), d.set(b.name, b.root);
  }
  for (const b of n.built ? [] : e.parts) {
    const S = ke(), k = n.header ? { ...b.program, source: `${n.header}${b.program.source}` } : b.program;
    a(k), r[S] = { id: S, kind: "code", program: k, name: c(b.name, e.parts.length), color: Ya(b.color), transform: ct(), ...n.provenance ? { provenance: [o] } : {} }, s.push(S), d.set(b.name, S);
  }
  const x = [];
  for (const b of e.joints ?? []) {
    const S = d.get(b.partA), k = d.get(b.partB);
    !S || !k || S === k || x.push({ id: ke(), kind: b.kind, bodyA: S, bodyB: k, anchorA: [...b.anchor], anchorB: [...b.anchor], axisA: [...b.axis], axisB: [...b.axis], ...b.limits ? { limits: [...b.limits] } : {} });
  }
  return x.length && (i = Math.max(i, x.some((b) => b.kind === "slider" || b.kind === "pivot") ? 8 : 6)), {
    format: "brickwright-cad",
    id: ke(),
    version: i,
    title: t,
    units: "mm",
    roots: s,
    nodes: r,
    ...x.length ? { joints: x } : {},
    ...n.provenance ? { provenance: { version: 1, records: [{ id: o, ...n.provenance }] } } : {}
  };
}
const yl = 8 * 1024 * 1024, co = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Fh(e, t, n = {}) {
  const o = (k) => new Error(p`The credits in this 3MF (Metadata/attribution.json) are damaged: ${k}. Nothing was imported, so that no credit is lost.`);
  if (e.byteLength > yl)
    throw o(p("too large"));
  let r;
  try {
    r = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(e));
  } catch {
    throw o(p("not readable JSON"));
  }
  if (!co(r) || r.format !== "brickwright-model-attribution")
    return;
  if (r.version !== 1 || !Array.isArray(r.records) || !r.records.length || r.records.length > 1e3)
    throw o(p("unknown version or no records"));
  let s;
  try {
    const k = r.records.map((y) => co(y) ? y.id : void 0);
    Bf({ version: Jr, nodes: { body: { provenance: k } }, provenance: { version: 1, records: r.records } }), s = structuredClone(r.records);
  } catch (k) {
    throw o(k instanceof Error ? k.message.slice(0, 300) : String(k));
  }
  const i = [];
  for (const { asset: k } of s) {
    const y = ti(k.licence.spdx, k.title, { nonCommercial: !0 });
    y.nonCommercial && i.push(`${k.title} (${y.id})`), k.licence.review = "declared", k.licence.reviewer = "Stated by the imported 3MF; not verified again";
  }
  if (i.length && !n.nonCommercial)
    throw new Xs([...new Set(i)], "import");
  const a = new Set(s.map((k) => k.id)), c = [...a], d = co(r.output) ? r.output : {}, x = d.sha256 !== t, b = /* @__PURE__ */ new Map();
  let S = !x && Array.isArray(r.objects);
  if (S)
    for (const k of r.objects) {
      if (!co(k) || !Number.isSafeInteger(k.object) || !Array.isArray(k.provenanceIds) || !k.provenanceIds.every((y) => typeof y == "string" && a.has(y))) {
        S = !1;
        break;
      }
      b.set(String(k.object), [...new Set(k.provenanceIds)]);
    }
  return { records: s, changed: x, recordsOf: (k) => S ? b.get(k) ?? c : c };
}
function Bh(e) {
  e = e.filter((s) => !s.reference && !s.hole);
  const t = e.reduce((s, i) => s + i.indices.length / 3, 0);
  if (!t)
    throw new Error(p("The design has no solid triangles to export"));
  const n = new Uint8Array(84 + t * 50), o = new DataView(n.buffer);
  n.set(new TextEncoder().encode("Brickwright CAD | millimetres")), o.setUint32(80, t, !0);
  let r = 84;
  for (const s of e)
    for (let i = 0; i < s.indices.length; i += 3) {
      const a = [0, 1, 2].map((S) => Array.from(s.positions.subarray(s.indices[i + S] * 3, s.indices[i + S] * 3 + 3))), c = a[1].map((S, k) => S - a[0][k]), d = a[2].map((S, k) => S - a[0][k]), x = [c[1] * d[2] - c[2] * d[1], c[2] * d[0] - c[0] * d[2], c[0] * d[1] - c[1] * d[0]], b = Math.hypot(...x) || 1;
      [...x.map((S) => S / b), ...a.flat()].forEach((S, k) => o.setFloat32(r + k * 4, S, !0)), r += 50;
    }
  return n;
}
function bl(e) {
  if (e.byteLength > 16 * 1024 * 1024)
    throw new Error(p("STL exceeds 16 MiB"));
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = [], o = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (o && e.length === 84 + o * 50)
    for (let s = 0; s < o; s++)
      for (let i = 0; i < 9; i++)
        n.push(t.getFloat32(84 + s * 50 + 12 + i * 4, !0));
  else {
    const s = new TextDecoder().decode(e);
    if (!/^\s*solid\b/i.test(s) || !/endsolid/i.test(s))
      throw new Error(p("Not a valid binary or ASCII STL"));
    const i = [...s.matchAll(/\bvertex\s+([^\s]+)\s+([^\s]+)\s+([^\s]+)/gi)];
    for (const a of i)
      n.push(Number(a[1]), Number(a[2]), Number(a[3]));
  }
  if (n.length < 36 || n.length % 9 || n.length > 75e4 || n.some((s) => !Number.isFinite(s) || Math.abs(s) > 1e6))
    throw new Error(p("STL has invalid or excessive triangle data"));
  const r = wl(n);
  return { positions: n, indices: Array.from({ length: n.length / 3 }, (s, i) => i), ...r ? { reoriented: r } : {} };
}
function wl(e) {
  const t = e.length / 9, n = (N) => `${e[3 * N]},${e[3 * N + 1]},${e[3 * N + 2]}`, o = /* @__PURE__ */ new Map(), r = (N) => {
    const C = n(N);
    let _ = o.get(C);
    return _ === void 0 && (_ = o.size, o.set(C, _)), _;
  }, s = Array.from({ length: t }, (N, C) => [r(3 * C), r(3 * C + 1), r(3 * C + 2)]), i = Array.from({ length: o.size }, (N, C) => C), a = (N) => {
    for (; i[N] !== N; )
      N = i[N] = i[i[N]];
    return N;
  };
  for (const [N, C, _] of s)
    i[a(C)] = a(N), i[a(_)] = a(N);
  const c = /* @__PURE__ */ new Map();
  if (s.forEach(([N], C) => {
    const _ = a(N), F = c.get(_);
    F ? F.push(C) : c.set(_, [C]);
  }), c.size < 2)
    return 0;
  const d = (N, C) => [e[9 * N + 3 * C], e[9 * N + 3 * C + 1], e[9 * N + 3 * C + 2]], x = (N) => {
    const C = /* @__PURE__ */ new Map();
    for (const _ of N)
      for (let F = 0; F < 3; F++) {
        const E = s[_][F], j = s[_][(F + 1) % 3], Z = E < j ? `${E}|${j}` : `${j}|${E}`;
        C.set(Z, (C.get(Z) ?? 0) + 1);
      }
    return [...C.values()].every((_) => _ === 2);
  }, b = (N) => {
    let C = 0;
    for (const _ of N) {
      const [F, E, j] = [0, 1, 2].map((Z) => d(_, Z));
      C += F[0] * (E[1] * j[2] - E[2] * j[1]) - F[1] * (E[0] * j[2] - E[2] * j[0]) + F[2] * (E[0] * j[1] - E[1] * j[0]);
    }
    return C / 6;
  }, S = [0.8017837, 0.5345225, 0.2672612], k = (N, C) => {
    let _ = 0;
    for (const F of C) {
      const [E, j, Z] = [0, 1, 2].map((ue) => d(F, ue)), Q = [j[0] - E[0], j[1] - E[1], j[2] - E[2]], H = [Z[0] - E[0], Z[1] - E[1], Z[2] - E[2]], W = [S[1] * H[2] - S[2] * H[1], S[2] * H[0] - S[0] * H[2], S[0] * H[1] - S[1] * H[0]], X = Q[0] * W[0] + Q[1] * W[1] + Q[2] * W[2];
      if (Math.abs(X) < 1e-12)
        continue;
      const ne = [N[0] - E[0], N[1] - E[1], N[2] - E[2]], ae = (ne[0] * W[0] + ne[1] * W[1] + ne[2] * W[2]) / X;
      if (ae < 0 || ae > 1)
        continue;
      const te = [ne[1] * Q[2] - ne[2] * Q[1], ne[2] * Q[0] - ne[0] * Q[2], ne[0] * Q[1] - ne[1] * Q[0]], ce = (S[0] * te[0] + S[1] * te[1] + S[2] * te[2]) / X;
      ce < 0 || ae + ce > 1 || (H[0] * te[0] + H[1] * te[1] + H[2] * te[2]) / X > 1e-9 && _++;
    }
    return _ % 2 === 1;
  }, y = [...c.values()].filter(x);
  let P = 0;
  for (const N of y) {
    const C = d(N[0], 0), _ = y.filter((F) => F !== N && k(C, F)).length;
    if (b(N) > 0 != (_ % 2 === 0)) {
      for (const F of N)
        for (let E = 0; E < 3; E++) {
          const j = 9 * F + 3 + E, Z = 9 * F + 6 + E;
          [e[j], e[Z]] = [e[Z], e[j]];
        }
      P++;
    }
  }
  return P;
}
const Ga = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), lo = (e) => /^#[0-9a-f]{6}$/i.test(e) ? e.toUpperCase() : "#CCCCCC";
function xl(e, t = []) {
  if (e = e.filter((a) => !a.reference && !a.hole && a.indices.length > 0), !e.some((a) => a.indices.length))
    throw new Error(p("The design has no solid triangles to export"));
  const n = [...new Set(e.flatMap((a) => [lo(a.color), ...new Set((a.faceColors ?? []).flatMap((c) => c ? [lo(c)] : []))]))], o = (a, c) => {
    const d = a.faceColors?.[c];
    return d ? ` pid="1" p1="${n.indexOf(lo(d))}"` : "";
  }, s = `<basematerials id="1">${n.map((a) => `<base name="${a}" displaycolor="${a}"/>`).join("")}</basematerials>` + e.map((a, c) => `<object id="${c + 2}" type="model" name="${Ga(a.name)}" pid="1" pindex="${n.indexOf(lo(a.color))}"><mesh><vertices>${Array.from({ length: a.positions.length / 3 }, (d, x) => `<vertex x="${a.positions[x * 3]}" y="${a.positions[x * 3 + 1]}" z="${a.positions[x * 3 + 2]}"/>`).join("")}</vertices><triangles>${Array.from({ length: a.indices.length / 3 }, (d, x) => `<triangle v1="${a.indices[x * 3]}" v2="${a.indices[x * 3 + 1]}" v3="${a.indices[x * 3 + 2]}"${o(a, x)}/>`).join("")}</triangles></mesh></object>`).join(""), i = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">${t.map(([a, c]) => `<metadata name="${a}">${Ga(c)}</metadata>`).join("")}<resources>${s}</resources><build>${e.map((a, c) => `<item objectid="${c + 2}"/>`).join("")}</build></model>`;
  return Qt(i);
}
const Vs = '<?xml version="1.0"?>', Js = "http://schemas.openxmlformats.org/package/2006/relationships";
function Ml(e, t = "", n = {}) {
  return $r({ "[Content_Types].xml": Qt(`${Vs}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>${t}</Types>`), "_rels/.rels": Qt(`${Vs}<Relationships xmlns="${Js}"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`), "3D/3dmodel.model": e, ...n });
}
function Sp(e) {
  return Ml(xl(e));
}
const Ks = Object.freeze({ credits: "Metadata/credits.txt", manifest: "Metadata/attribution.json" });
async function Ep(e, t, n, o) {
  const r = [...new Set(n.records.map((S) => S.asset.author))].join("; "), s = [...new Set(n.records.map((S) => S.asset.licence.spdx))].join(", "), i = xl(t, [
    ["Title", e.title],
    ["Application", "CrispCAD"],
    ["Copyright", `Contains sources by: ${r}`],
    ["LicenseTerms", `Contains sources under ${s}. Full credits, licences and changes: ${Ks.credits} in this package.`]
  ]), a = await cl(e, { filename: "3dmodel.model", format: "3mf", bytes: i, modificationNotes: o, rootIds: n.rootIds });
  a.objects = t.filter((S) => !S.reference && !S.hole && S.indices.length > 0).map((S, k) => ({ object: k + 2, provenanceIds: zf(e, [S.id]).map((y) => y.id) }));
  const c = `${Js}/mustpreserve`, { credits: d, manifest: x } = Ks, b = Ml(i, '<Default Extension="txt" ContentType="text/plain"/><Default Extension="json" ContentType="application/json"/>', {
    "3D/_rels/3dmodel.model.rels": Qt(`${Vs}<Relationships xmlns="${Js}"><Relationship Target="/${d}" Id="credits" Type="${c}"/><Relationship Target="/${x}" Id="attribution" Type="${c}"/></Relationships>`),
    [d]: Qt(Bd(a)),
    [x]: Qt(JSON.stringify(a, null, 2))
  });
  if (b.byteLength > 64 * 1024 * 1024)
    throw new Error(p("The 3MF with its attribution exceeds 64 MiB; no export was delivered."));
  return { bytes: b, sidecar: a };
}
async function Ap(e, t, n, o) {
  const r = Bh(t), s = await cl(e, { filename: n, format: "stl", bytes: r, modificationNotes: o }), i = Qt(JSON.stringify(s, null, 2));
  if (r.byteLength + i.byteLength > 64 * 1024 * 1024)
    throw new Error(p("STL and attribution exceed 64 MiB; no export was delivered."));
  const a = $r({ [n]: r, [`${n}.attribution.json`]: i });
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(p("STL and attribution exceed 64 MiB; no export was delivered."));
  return a;
}
const zh = "brickwright-stl-quality/1", Do = 16 * 1024 * 1024, wr = 83333, ls = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?", Uh = new RegExp(`^(${ls})\\s+(${ls})\\s+(${ls})$`);
function $l(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (n && e.length === 84 + n * 50) {
    if (n > wr)
      throw new Error("Triangle analysis budget exceeded.");
    const c = [];
    for (let d = 0; d < n; d++)
      for (let x = 0; x < 12; x++) {
        const b = t.getFloat32(84 + d * 50 + x * 4, !0);
        if (!Number.isFinite(b))
          throw new Error("Non-finite STL data.");
        x >= 3 && c.push(b);
      }
    return c;
  }
  const r = new TextDecoder("utf-8", { fatal: !0 }).decode(e).split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
  let s = 0;
  if (!/^solid(?:\s.*)?$/i.test(r[s++] ?? ""))
    throw new Error("Invalid STL header or binary length.");
  const i = [], a = (c) => {
    const d = r[s++] ?? "", x = c.exec(d), b = x && Uh.exec(d.slice(x[0].length));
    if (!b)
      throw new Error("Invalid ASCII STL facet.");
    const S = b.slice(1).map(Number);
    if (!S.every(Number.isFinite))
      throw new Error("Non-finite STL data.");
    return S;
  };
  for (; /^facet\b/i.test(r[s] ?? ""); ) {
    if (i.length / 9 >= wr)
      throw new Error("Triangle analysis budget exceeded.");
    if (a(/^facet\s+normal\s+/i), !/^outer\s+loop$/i.test(r[s++] ?? ""))
      throw new Error("Missing STL outer loop.");
    for (let c = 0; c < 3; c++)
      i.push(...a(/^vertex\s+/i));
    if (!/^endloop$/i.test(r[s++] ?? "") || !/^endfacet$/i.test(r[s++] ?? ""))
      throw new Error("Incomplete STL facet.");
  }
  if (!i.length || !/^endsolid(?:\s.*)?$/i.test(r[s++] ?? "") || s !== r.length)
    throw new Error("Incomplete STL or trailing data.");
  return i;
}
async function Vh(e, t) {
  const n = Array.from(t.toMillimetresZUp), o = t.checkedOn, r = t.maxTriangles ?? wr, s = t.maxExtentMm ?? 1e3, i = n[0] * (n[5] * n[10] - n[9] * n[6]) - n[4] * (n[1] * n[10] - n[9] * n[2]) + n[8] * (n[1] * n[6] - n[5] * n[2]);
  if (n.length !== 16 || !n.every(Number.isFinite) || n[3] !== 0 || n[7] !== 0 || n[11] !== 0 || n[15] !== 1 || !Number.isFinite(i) || i === 0)
    throw new Error("An invertible source-to-mm affine conversion is required.");
  if (!Number.isSafeInteger(r) || r < 1 || r > wr || !Number.isFinite(s) || s <= 0)
    throw new Error("Invalid mesh admission limits.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o) || !Number.isFinite(Date.parse(o)) || new Date(o).toISOString().slice(0, 10) !== o)
    throw new Error("A valid quality capture date is required.");
  if (e.byteLength > Do)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  const a = new Uint8Array(e), c = {
    fileSha256: await Mr(a),
    toolVersion: zh,
    checkedOn: o,
    policy: { maxTriangles: r, maxExtentMm: s, toMillimetresZUp: n, maxAnalysisBytes: Do, maxAnalysisTriangles: wr },
    checks: { parseable: "unchecked", closedPositiveVolume: "unchecked", withinSizeLimits: "unchecked", withinTriangleLimits: "unchecked" },
    diagnostics: []
  };
  let d;
  try {
    d = $l(a);
  } catch (F) {
    const E = F instanceof Error ? F.message : "STL parse failed.";
    return E.includes("budget exceeded") ? c.checks.withinTriangleLimits = "fail" : c.checks.parseable = "fail", c.diagnostics.push(E), c;
  }
  c.checks.parseable = "pass", c.triangles = d.length / 9, c.checks.withinTriangleLimits = c.triangles <= r ? "pass" : "fail";
  const x = [], b = /* @__PURE__ */ new Map(), S = [], k = [1 / 0, 1 / 0, 1 / 0], y = [-1 / 0, -1 / 0, -1 / 0];
  for (let F = 0; F < d.length; F += 3) {
    const [E, j, Z] = d.slice(F, F + 3), Q = [0, 1, 2].map((X) => n[X] * E + n[X + 4] * j + n[X + 8] * Z + n[X + 12]);
    if (!Q.every(Number.isFinite))
      return c.checks.withinSizeLimits = "fail", c.diagnostics.push("Conversion exceeds finite coordinate range."), c;
    for (let X = 0; X < 3; X++)
      k[X] = Math.min(k[X], Q[X]), y[X] = Math.max(y[X], Q[X]);
    const H = Q.join(",");
    let W = b.get(H);
    W === void 0 && (W = x.length, b.set(H, W), x.push(Q)), F % 9 === 0 && S.push([]), S[S.length - 1].push(W);
  }
  c.boundsMm = { min: k, max: y }, c.checks.withinSizeLimits = y.every((F, E) => F - k[E] <= s) ? "pass" : "fail";
  const P = /* @__PURE__ */ new Map(), N = x.map(() => /* @__PURE__ */ new Map());
  let C = !0, _ = 0;
  for (const F of S) {
    const [E, j, Z] = F.map((W) => x[W].map((X, ne) => X - k[ne])), Q = j.map((W, X) => W - E[X]), H = Z.map((W, X) => W - E[X]);
    Math.hypot(Q[1] * H[2] - Q[2] * H[1], Q[2] * H[0] - Q[0] * H[2], Q[0] * H[1] - Q[1] * H[0]) === 0 && (C = !1), _ += (E[0] * (j[1] * Z[2] - j[2] * Z[1]) + E[1] * (j[2] * Z[0] - j[0] * Z[2]) + E[2] * (j[0] * Z[1] - j[1] * Z[0])) / 6;
    for (let W = 0; W < 3; W++) {
      const X = F[W], ne = F[(W + 1) % 3], ae = F[(W + 2) % 3], te = X < ne ? `${X},${ne}` : `${ne},${X}`, ce = P.get(te) ?? { count: 0, direction: 0 };
      ce.count++, ce.direction += X < ne ? 1 : -1, P.set(te, ce);
      for (const [ue, u] of [[ne, ae], [ae, ne]]) {
        const m = N[X].get(ue) ?? [];
        m.push(u), N[X].set(ue, m);
      }
    }
  }
  [...P.values()].some((F) => F.count !== 2 || F.direction !== 0) && (C = !1);
  for (const F of N) {
    if ([...F.values()].some((Z) => Z.length !== 2)) {
      C = !1;
      break;
    }
    const E = /* @__PURE__ */ new Set(), j = [F.keys().next().value];
    for (; j.length; ) {
      const Z = j.pop();
      E.has(Z) || (E.add(Z), j.push(...F.get(Z)));
    }
    if (E.size !== F.size) {
      C = !1;
      break;
    }
  }
  return c.signedVolumeMm3 = _, c.checks.closedPositiveVolume = C && Number.isFinite(_) && _ > 0 ? "pass" : "fail", c.checks.closedPositiveVolume === "fail" && c.diagnostics.push("Mesh must have nondegenerate, consistently oriented closed manifold topology and positive signed volume."), Object.values(c.checks).every((F) => F !== "unchecked") && (c.quality = {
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
async function Cp(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = r.signal, i = e.state, a = Rc(t);
  if (!a.valid)
    throw new Error(`Invalid model library catalogue: ${a.errors.join(" ")}`);
  const c = a.catalogue.assets.find((ae) => ae.id === n.assetId);
  if (!c)
    throw new Error("Unknown model library asset.");
  const d = n.file, x = d === "original" ? c.original : d && typeof d == "object" && Number.isInteger(d.derivative) && d.derivative >= 0 ? c.derivatives[d.derivative] : void 0;
  if (!x || x.format !== "stl")
    throw new Error("Select one original or derivative STL file.");
  if (x.bytes > Do || o.byteLength > Do)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  if (o.byteLength !== x.bytes)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const b = c.quality, S = b?.screeningPolicy;
  if (!b || b.fileSha256 !== x.sha256 || !b.parseable || !b.closedPositiveVolume || !b.withinSizeLimits || !b.withinTriangleLimits || !S)
    throw new Error("Selected STL requires passing curated quality and a reproducible screening policy.");
  if (o.byteLength > S.maxAnalysisBytes)
    throw new Error("STL exceeds its curated analysis byte budget.");
  const k = Array.from(r.toMillimetresZUp);
  if (JSON.stringify(k) !== JSON.stringify(S.toMillimetresZUp))
    throw new Error("Selected STL conversion must match its curated screening policy.");
  const y = r.checkedOn, P = r.modificationNotes, N = r.evaluate;
  if (typeof P != "string" || !P.trim() || P.length > 4096 || /[\u0000-\u001f]/.test(P))
    throw new Error("Explicit incorporation modification notes are required.");
  const C = r.maxTriangles ?? Math.min(S.maxTriangles, S.maxAnalysisTriangles, wr), _ = r.maxExtentMm ?? S.maxExtentMm;
  if (C > S.maxTriangles || _ > S.maxExtentMm)
    throw new Error("Insertion limits cannot relax the curated screening policy.");
  const F = new Uint8Array(o);
  if (await Mr(F) !== x.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const E = await Vh(F, { toMillimetresZUp: k, checkedOn: y, maxTriangles: C, maxExtentMm: _ });
  if (!Object.values(E.checks).every((ae) => ae === "pass"))
    throw new Error(`Selected STL failed fresh quality screening. ${E.diagnostics.join(" ")}`);
  s?.throwIfAborted();
  const j = $l(F), Z = [];
  for (let ae = 0; ae < j.length; ae += 3) {
    const [te, ce, ue] = j.slice(ae, ae + 3);
    for (let u = 0; u < 3; u++)
      Z.push(k[u] * te + k[u + 4] * ce + k[u + 8] * ue + k[u + 12]);
  }
  const Q = ke(), H = ke(), W = { format: "brickwright-cad", id: ke(), version: 5, title: c.title, units: "mm", roots: [Q], nodes: {
    [Q]: {
      id: Q,
      kind: "mesh",
      name: c.title,
      color: "#eea52b",
      transform: ct(),
      positions: Z,
      indices: Array.from({ length: Z.length / 3 }, (ae, te) => te),
      provenance: [H]
    }
  }, provenance: { version: 1, records: [{ id: H, asset: c, selectedFile: x, modificationNotes: P }] } }, X = To(i.document);
  try {
    X.insert(W, [0, 0, 0], { label: "Insert library model" });
    const te = (await N(X.state.document)).bodies.find((ce) => ce.id === X.state.selection[0]);
    if (!te || !Number.isFinite(te.volume) || te.volume <= 0 || !te.indices.length || !te.positions.every(Number.isFinite))
      throw new Error("Selected STL did not produce a finite positive-volume kernel body.");
  } finally {
    X.dispose();
  }
  s?.throwIfAborted();
  const ne = e.state;
  if (ne.document !== i.document || ne.revision !== i.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  return e.insert(W, [0, 0, 0], { label: "Insert library model" }), E;
}
async function Ip(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, i = r.signal, a = r.evaluate, c = r.modificationNotes;
  if (typeof c != "string" || !c.trim() || c.length > 4096 || /[\u0000-\u001f]/.test(c))
    throw new Error("Explicit incorporation modification notes are required.");
  const d = Rc(t);
  if (!d.valid)
    throw new Error(`Invalid model library catalogue: ${d.errors.join(" ")}`);
  const x = d.catalogue.assets.find((W) => W.id === n.assetId);
  if (!x)
    throw new Error("Unknown model library asset.");
  const b = n.file === "original" ? x.original : n.file === "editableSource" ? x.editableSource : void 0;
  if (!b?.path || !["cad-script", "openscad", "jscad"].includes(b.format))
    throw new Error("Select a local editable CAD Script, supported OpenSCAD or JSCAD source.");
  if (b.bytes > 32768 || o.byteLength !== b.bytes)
    throw new Error("Source exceeds 32 KiB or file size mismatch.");
  if (JSON.stringify(x.conversion.toMillimetresZUp) !== JSON.stringify([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) || x.conversion.sourceUnits !== "mm" || x.conversion.sourceUpAxis !== "Z")
    throw new Error("Editable source requires millimetres/Z-up identity conversion.");
  const S = o.slice();
  if (await Mr(S) !== b.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const k = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(S), y = b.format === "jscad" ? Ud(k) : void 0, P = x.sourceBundle, N = P?.dependencies.map((W) => {
    const X = r.sourceFiles?.get(W.file.path);
    if (!X || X.byteLength !== W.file.bytes)
      throw new Error("OpenSCAD dependency is not available offline or its size differs.");
    return { path: W.path, source: new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(X.slice()), sha256: W.file.sha256 };
  }), C = P ? await Uf({ version: 1, rootPath: P.rootPath, files: [{ path: P.rootPath, source: k, sha256: b.sha256 }, ...N] }) : void 0;
  i?.throwIfAborted();
  const _ = C ? C.program : y ? y.program : b.format === "openscad" ? Vf(k) : { version: 1, language: "brickwright-cad-script", source: k, parameters: {} }, F = b.format === "openscad" ? Jf(_) : y?.warnings ?? [], E = c + (b.format === "openscad" ? " OpenSCAD translated to editable CAD Script by the supported subset importer." : y ? ` JSCAD converted by the bounded subset interpreter to an editable CAD Script evaluated snapshot with default parameters ${JSON.stringify(y.parameters)}. Original JavaScript parameter definitions are not retained in the code node; no collision qualification.` : "") + (F.length ? " " + F.join(" ") : "");
  if (E.length > 4096)
    throw new Error("Incorporation modification notes exceed the provenance limit after recording source conversion.");
  Ht(_);
  const j = ke(), Z = ke(), Q = { format: "brickwright-cad", id: ke(), version: 5, title: x.title, units: "mm", roots: [j], nodes: {
    [j]: { id: j, kind: "code", program: _, name: x.title, color: "#76b7ce", transform: ct(), provenance: [Z] }
  }, provenance: { version: 1, records: [{ id: Z, asset: x, selectedFile: b, modificationNotes: E }] } }, H = To(s.document);
  try {
    H.insert(Q, [0, 0, 0], { label: "Insert library source" }), i?.throwIfAborted();
    const X = (await a(H.state.document)).bodies.find((ne) => ne.id === H.state.selection[0]);
    if (!X || !Number.isFinite(X.volume) || X.volume <= 0 || !X.indices.length || !X.positions.every(Number.isFinite))
      throw new Error("Selected source did not produce a finite positive-volume kernel body.");
  } finally {
    H.dispose();
  }
  if (i?.throwIfAborted(), e.state.document !== s.document || e.state.revision !== s.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  e.insert(Q, [0, 0, 0], { label: "Insert library source" });
}
async function Jh(e, t, n, o = {}) {
  if (n.id !== t.id)
    throw new Error(p("Catalog entry and model differ"));
  const r = _h(n, o.preset, o.values), s = await Ph(n, r), i = Rh(e, t, n), a = Object.entries(r).filter(([x, b]) => n.params.find((S) => S.name === x)?.default !== b), c = [
    `Converted at ${a.length ? `parameters ${JSON.stringify(Object.fromEntries(a))}` : "the default parameters"}${o.preset ? ` (preset ${o.preset})` : ""} into ${s.parts.length} CAD Script code bod${s.parts.length === 1 ? "y" : "ies"}.`,
    s.skippedParts.length ? `Parts over CAD Script limits left out: ${s.skippedParts.map((x) => x.name).join(", ")}.` : "",
    o.notes?.trim() ?? ""
  ].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g, " ").slice(0, 4e3);
  return { fragment: Lh(s, t.title, { provenance: { asset: i, selectedFile: i.original, modificationNotes: c } }), skipped: s.skippedParts, values: r };
}
async function Op(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, { fragment: i, skipped: a, values: c } = await Jh(t, n, o, r), d = To(s.document);
  try {
    d.insert(i, [0, 0, 0], { label: "Insert catalog model" }), r.signal?.throwIfAborted();
    const x = new Set(d.state.selection), S = (await r.evaluate(d.state.document)).bodies.filter((k) => x.has(k.id));
    if (S.length !== i.roots.length || S.some((k) => !Number.isFinite(k.volume) || k.volume <= 0 || !k.indices.length))
      throw new Error(p("The catalog model did not produce a finite positive-volume body for every part."));
  } finally {
    d.dispose();
  }
  if (r.signal?.throwIfAborted(), e.state.document !== s.document || e.state.revision !== s.revision)
    throw new Error(p("Project changed during model library insertion; retry against the current revision."));
  return e.insert(i, [0, 0, 0], { label: "Insert catalog model" }), { ids: [...e.state.selection], parts: i.roots.length, skipped: a, values: c };
}
const Kh = ["iso", "top", "front", "right", "back", "left", "bottom"], qh = {
  iso: { eye: [1, -1, 0.8], up: [0, 0, 1] },
  top: { eye: [0, 0, 1], up: [0, 1, 0] },
  bottom: { eye: [0, 0, -1], up: [0, -1, 0] },
  front: { eye: [0, -1, 0], up: [0, 0, 1] },
  back: { eye: [0, 1, 0], up: [0, 0, 1] },
  right: { eye: [1, 0, 0], up: [0, 0, 1] },
  left: { eye: [-1, 0, 0], up: [0, 0, 1] }
}, uo = (e) => {
  const t = Math.hypot(...e);
  return e.map((n) => n / t);
}, us = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Vn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function Yh(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e), n = t ? parseInt(t[1], 16) : 10135476;
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
let fs;
function Gh(e) {
  fs ?? (fs = Uint32Array.from({ length: 256 }, (n, o) => {
    let r = o;
    for (let s = 0; s < 8; s++)
      r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    return r >>> 0;
  }));
  let t = 4294967295;
  for (const n of e)
    t = fs[(t ^ n) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function Wa(e, t, n) {
  const o = new Uint8Array((e * 4 + 1) * t);
  for (let x = 0; x < t; x++)
    o[x * (e * 4 + 1)] = 0, o.set(n.subarray(x * e * 4, (x + 1) * e * 4), x * (e * 4 + 1) + 1);
  const r = (x, b) => {
    const S = new Uint8Array(12 + b.length), k = new DataView(S.buffer);
    return k.setUint32(0, b.length), S.set(new TextEncoder().encode(x), 4), S.set(b, 8), k.setUint32(8 + b.length, Gh(S.subarray(4, 8 + b.length))), S;
  }, s = new Uint8Array(13), i = new DataView(s.buffer);
  i.setUint32(0, e), i.setUint32(4, t), s.set([8, 6, 0, 0, 0], 8);
  const a = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), r("IHDR", s), r("IDAT", Kf(o)), r("IEND", new Uint8Array())], c = new Uint8Array(a.reduce((x, b) => x + b.length, 0));
  let d = 0;
  for (const x of a)
    c.set(x, d), d += x.length;
  return c;
}
function jp(e, t = "iso", n = 512) {
  if (!Kh.includes(t))
    throw new RangeError("Unknown render view");
  if (!Number.isInteger(n) || n < 64 || n > 1024)
    throw new RangeError("Render size must be an integer from 64 to 1024");
  const { eye: o, up: r } = qh[t], s = uo(o), i = uo(us(r, s)), a = us(s, i), c = uo([0.4, -0.6, 1]), d = e.filter((E) => !E.hole && E.indices.length);
  let x = 1 / 0, b = -1 / 0, S = 1 / 0, k = -1 / 0;
  for (const E of d)
    for (let j = 0; j < E.positions.length; j += 3) {
      const Z = [E.positions[j], E.positions[j + 1], E.positions[j + 2]], Q = Vn(Z, i), H = Vn(Z, a);
      x = Math.min(x, Q), b = Math.max(b, Q), S = Math.min(S, H), k = Math.max(k, H);
    }
  const y = new Uint8Array(n * n * 4), P = new Float64Array(n * n).fill(-1 / 0);
  for (let E = 0; E < n * n; E++)
    y.set([238, 242, 247, 255], E * 4);
  if (!d.length)
    return Wa(n, n, y);
  const N = Math.max(b - x, k - S, 1e-9), C = n * 0.9 / N, _ = (x + b) / 2, F = (S + k) / 2;
  for (const E of d) {
    const j = E.reference ? [150, 150, 150] : Yh(E.color), Z = E.positions, Q = E.indices;
    for (let H = 0; H < Q.length; H += 3) {
      const W = [Q[H], Q[H + 1], Q[H + 2]].map((l) => [Z[l * 3], Z[l * 3 + 1], Z[l * 3 + 2]]), X = uo(us(W[1].map((l, w) => l - W[0][w]), W[2].map((l, w) => l - W[0][w])));
      if (!X.every(Number.isFinite) || Vn(X, s) <= 0)
        continue;
      const ne = 0.35 + 0.65 * Math.max(0, Vn(X, c)), ae = j.map((l) => Math.min(255, Math.round(l * ne))), te = W.map((l) => [n / 2 + (Vn(l, i) - _) * C, n / 2 - (Vn(l, a) - F) * C, Vn(l, s)]), ce = Math.max(0, Math.floor(Math.min(te[0][0], te[1][0], te[2][0]))), ue = Math.min(n - 1, Math.ceil(Math.max(te[0][0], te[1][0], te[2][0]))), u = Math.max(0, Math.floor(Math.min(te[0][1], te[1][1], te[2][1]))), m = Math.min(n - 1, Math.ceil(Math.max(te[0][1], te[1][1], te[2][1]))), f = (te[1][0] - te[0][0]) * (te[2][1] - te[0][1]) - (te[2][0] - te[0][0]) * (te[1][1] - te[0][1]);
      if (!(Math.abs(f) < 1e-12))
        for (let l = u; l <= m; l++)
          for (let w = ce; w <= ue; w++) {
            const M = w + 0.5, T = l + 0.5, K = ((te[1][0] - M) * (te[2][1] - T) - (te[2][0] - M) * (te[1][1] - T)) / f, B = ((te[2][0] - M) * (te[0][1] - T) - (te[0][0] - M) * (te[2][1] - T)) / f, Y = 1 - K - B;
            if (K < -1e-9 || B < -1e-9 || Y < -1e-9)
              continue;
            const V = K * te[0][2] + B * te[1][2] + Y * te[2][2], re = l * n + w;
            V <= P[re] || (P[re] = V, y.set([ae[0], ae[1], ae[2], 255], re * 4));
          }
    }
  }
  return Wa(n, n, y);
}
const Wh = 5e-3;
function Xh({ positions: e, indices: t }) {
  const n = /* @__PURE__ */ new Map(), o = new Int32Array(e.length / 3);
  for (let a = 0; a < o.length; a++) {
    const c = `${e[3 * a]},${e[3 * a + 1]},${e[3 * a + 2]}`;
    let d = n.get(c);
    d === void 0 && (d = n.size, n.set(c, d)), o[a] = d;
  }
  const r = Int32Array.from({ length: n.size }, (a, c) => c), s = (a) => {
    for (; r[a] !== a; )
      r[a] = r[r[a]], a = r[a];
    return a;
  };
  for (let a = 0; a < t.length; a += 3) {
    const c = s(o[t[a]]);
    for (const d of [1, 2]) {
      const x = s(o[t[a + d]]);
      c !== x && (r[x] = c);
    }
  }
  const i = /* @__PURE__ */ new Set();
  for (let a = 0; a < t.length; a++)
    i.add(s(o[t[a]]));
  return i.size;
}
const Hh = { polygon: "polygon2d", circle: "circle2d", rectangle: "rectangle2d", text: "text2d" };
function qs(e, t, n) {
  const o = Hh[e.kind];
  if (o && t.set(o, (t.get(o) ?? 0) + n), "profiles" in e)
    for (const r of e.profiles)
      qs(r, t, n);
  else "profile" in e && qs(e.profile, t, n);
}
function Mo(e, t = /* @__PURE__ */ new Map(), n = 1) {
  const o = (r) => t.set(r, (t.get(r) ?? 0) + n);
  switch (e.kind) {
    case "box":
    case "cylinder":
    case "frustum":
    case "sphere":
    case "polyhedron":
    case "extrude":
    case "thread":
      o(e.kind);
      break;
    case "profile-extrude":
    case "revolve":
    case "sweep":
    case "coil":
      qs(e.profile, t, n);
      break;
    case "repeat":
      Mo(e.shape, t, n * e.count);
      break;
    default:
      if ("shapes" in e)
        for (const r of e.shapes)
          Mo(r, t, n);
      else "shape" in e && Mo(e.shape, t, n);
  }
  return t;
}
const Xa = (e, t) => {
  const n = e.nodes[t];
  if (n?.kind === "code")
    try {
      return Mo(Ht(n.program).shape);
    } catch {
      return;
    }
};
function Dp(e, t) {
  const n = (d) => new Map(d.bodies.map((x) => [x.id, { volume: x.volume, pieces: Xh(x) }])), o = n(e), r = n(t), s = [], i = [], a = /* @__PURE__ */ new Set(), c = (d) => {
    a.has(d) || !t.document.nodes[d] || (a.add(d), fc(t.document.nodes[d]).forEach(c));
  };
  t.document.roots.forEach(c);
  for (const d of e.document.roots) {
    const x = e.document.nodes[d], b = o.get(d);
    if (!x)
      continue;
    const S = b?.volume ?? 0, k = b?.pieces ?? 0;
    if (!t.document.roots.includes(d)) {
      a.has(d) || s.push({ id: d, name: x.name, kind: "body", volumeBefore: S, piecesBefore: k });
      continue;
    }
    const y = r.get(d);
    if (!b || !y)
      continue;
    const P = y.volume < b.volume * (1 - Wh), N = y.pieces < b.pieces;
    if (y.pieces > b.pieces && i.push({ id: d, name: t.document.nodes[d].name, piecesBefore: b.pieces, piecesAfter: y.pieces }), !P && !N)
      continue;
    const C = Xa(e.document, d), _ = Xa(t.document, d);
    if (C && _) {
      const F = [...C].filter(([E, j]) => (_.get(E) ?? 0) < j).map(([E, j]) => `${E} ${j} → ${_.get(E) ?? 0}`);
      F.length && s.push({ id: d, name: x.name, kind: "part", parts: F, volumeBefore: S, volumeAfter: y.volume, piecesBefore: k, piecesAfter: y.pieces });
    } else N && P && s.push({ id: d, name: x.name, kind: "part", volumeBefore: S, volumeAfter: y.volume, piecesBefore: k, piecesAfter: y.pieces });
  }
  for (const d of t.document.roots)
    if (!e.document.roots.includes(d)) {
      const x = r.get(d);
      x && x.pieces > 1 && i.push({ id: d, name: t.document.nodes[d].name, piecesAfter: x.pieces });
    }
  return { losses: s, pieces: i };
}
function Np(e) {
  if (e.kind === "body")
    return p`${e.name} (${e.id}) is gone.`;
  const t = e.volumeAfter === void 0 ? "" : p` Volume ${e.volumeBefore.toFixed(1)} → ${e.volumeAfter.toFixed(1)} mm³.`, n = e.piecesAfter !== void 0 && e.piecesAfter !== e.piecesBefore ? p` Separate pieces ${e.piecesBefore} → ${e.piecesAfter}.` : "";
  return (e.parts?.length ? p`${e.name} (${e.id}) has fewer parts: ${e.parts.join(", ")}.` : p`${e.name} (${e.id}) has lost a piece.`) + t + n;
}
function Tp(e) {
  return e.piecesBefore === void 0 ? p`${e.name} (${e.id}) consists of ${e.piecesAfter} separate pieces.` : p`${e.name} (${e.id}) now consists of ${e.piecesAfter} separate pieces (before: ${e.piecesBefore}).`;
}
async function _p(e, t, n, o) {
  const r = [], s = [];
  for (const i of t) {
    const a = e.nodes[i.id] && !i.reference && !i.hole && i.indices.length ? Ac(e, i.id) : void 0;
    if (!a || ![...a.values()].some((c) => c.color)) {
      r.push(i);
      continue;
    }
    try {
      const c = await n?.run({ operation: "faces", document: fd(e, i.id), bodies: [i.id], faceMesh: !0 }, o), d = c?.operation === "faces" ? c.bodies[0] : void 0;
      if (!d?.mesh)
        throw new Error("no faces");
      const x = qf(i, d.mesh);
      r.push({ ...i, faceColors: Array.from(x, (b) => b < 0 ? void 0 : a.get(d.faces[b].name)?.color) });
    } catch (c) {
      if (o?.aborted)
        throw c;
      s.push(i.name), r.push(i);
    }
  }
  return { bodies: r, plain: s };
}
const Pp = ["obj", "ply", "3mf"], kl = 16 * 1024 * 1024, Wn = 75e4, Ha = 256, di = (e, t, n) => "#" + [e, t, n].map((o) => Math.max(0, Math.min(255, Math.round(o))).toString(16).padStart(2, "0")).join("");
function hi(e, t) {
  const n = e.filter((r) => r.positions.length >= 9);
  if (!n.length)
    throw new Error(p`The ${t} file has no triangles.`);
  if (n.length > Ha)
    throw new Error(p`The ${t} file has more than ${Ha} objects.`);
  if (n.reduce((r, s) => r + s.positions.length, 0) > Wn || n.some((r) => r.positions.some((s) => !Number.isFinite(s) || Math.abs(s) > 1e6)))
    throw new Error(p`The ${t} file has invalid or excessive triangle data.`);
  return n.map((r) => {
    const s = wl(r.positions);
    return { ...r, indices: Array.from({ length: r.positions.length / 3 }, (i, a) => a), ...s ? { reoriented: s } : {} };
  });
}
const mi = (e, t) => {
  if (e.byteLength > kl)
    throw new Error(p`The ${t} file exceeds 16 MiB.`);
};
function vl(e, t, n = {}) {
  const o = /\.(obj|ply|3mf)$/i.exec(e)?.[1].toLowerCase();
  return o === "obj" ? tm(t, n.mtl) : o === "ply" ? om(t) : o === "3mf" ? lm(t) : void 0;
}
function Rp(e, t, n = {}) {
  const o = e.replace(/^.*[\\/]/, "").replace(/\.(stl|obj|ply|3mf)$/i, "");
  let r;
  if (/\.stl$/i.test(e)) {
    if (t.byteLength > kl)
      throw new Error(p`The ${"STL"} file exceeds 16 MiB.`);
    const { positions: b, indices: S, reoriented: k } = bl(t);
    r = [{ name: o, positions: b, indices: S, ...k ? { reoriented: k } : {} }];
  } else
    r = vl(e, t, n);
  if (!r)
    return;
  const s = /\.3mf$/i.test(e) ? Zh(t, n) : void 0, i = /* @__PURE__ */ new Set(), a = Vr(o), c = /* @__PURE__ */ new Set(), d = [];
  let x = 0;
  for (const b of r) {
    const S = ke(), k = (b.name.trim() || o).slice(0, 150);
    let y = k;
    for (let N = 2; c.has(y); N++)
      y = `${k} ${N}`;
    c.add(y), a.nodes[S] = { positions: b.positions, indices: b.indices, id: S, kind: "mesh", name: y, color: b.color ?? "#eea52b", transform: ct() }, Qh(b) || (Object.assign(a.nodes[S], { reference: !0, surface: !0 }), d.push(y), a.version = Math.max(a.version, 30));
    const P = s?.recordsOf(b.objectId ?? "") ?? [];
    P.length && (a.nodes[S].provenance = [...P], P.forEach((N) => i.add(N))), a.roots.push(S), x += b.reoriented ?? 0;
  }
  return i.size && (a.version = Jr, a.provenance = { version: 1, records: s.records.filter((b) => i.has(b.id)) }), { fragment: a, reoriented: x, ...d.length ? { open: d } : {}, ...i.size ? { attribution: { records: i.size, changed: s.changed } } : {} };
}
function Zh(e, t) {
  const n = Ks.manifest.toLowerCase(), o = "3d/3dmodel.model", r = (d) => d.replace(/^\/+/, "").toLowerCase(), s = (d) => {
    if (d > yl)
      throw new Error(p("The credits in this 3MF (Metadata/attribution.json) are too large to read. Nothing was imported, so that no credit is lost."));
    return !0;
  }, i = Lc(e, { filter: (d) => r(d.name) === o || r(d.name) === n && s(d.originalSize) }), a = (d) => Object.entries(i).find(([x]) => r(x) === d)?.[1], c = a(n);
  return c && Fh(c, ni(a(o) ?? new Uint8Array()), t);
}
function Qh(e) {
  const t = Yf({ positions: new Float32Array(e.positions), indices: new Uint32Array(e.indices) });
  if (!Gf(t).watertight)
    return !1;
  const n = t.vertices, o = t.triangles;
  let r = 0;
  for (let s = 0; s < o.length; s += 3) {
    const i = o[s] * 3, a = o[s + 1] * 3, c = o[s + 2] * 3;
    r += n[i] * (n[a + 1] * n[c + 2] - n[a + 2] * n[c + 1]) - n[i + 1] * (n[a] * n[c + 2] - n[a + 2] * n[c]) + n[i + 2] * (n[a] * n[c + 1] - n[a + 1] * n[c]);
  }
  return r > 0;
}
function em(e) {
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const o of e.split(/\r?\n/)) {
    const r = o.trim(), [s, ...i] = r.split(/\s+/);
    if (s === "newmtl")
      n = i.join(" ");
    else if (s === "Kd" && n !== void 0) {
      const [a, c, d] = i.map(Number);
      [a, c, d].every(Number.isFinite) && t.set(n, di(a * 255, c * 255, d * 255));
    }
  }
  return t;
}
function tm(e, t) {
  mi(e, "OBJ");
  const n = new TextDecoder().decode(e), o = t ? em(t) : /* @__PURE__ */ new Map(), r = [], s = [], i = [];
  let a, c = "", d, x = !1;
  const b = () => (a || (a = { name: c, positions: [], indices: [] }, d && o.has(d) && (a.color = o.get(d)), i.push(a)), a), S = (k) => {
    const y = Number(k.split("/")[0]), P = y < 0 ? r.length / 3 + y : y - 1;
    if (!Number.isInteger(y) || y === 0 || P < 0 || P >= r.length / 3)
      throw new Error(p("The OBJ file has a face that references a missing vertex."));
    return P;
  };
  for (const k of n.split(/\r?\n/)) {
    const y = k.replace(/#.*/, "").trim();
    if (!y)
      continue;
    const [P, ...N] = y.split(/\s+/);
    if (P === "v") {
      const C = N.map(Number);
      if (C.length < 3 || C.slice(0, 3).some((_) => !Number.isFinite(_)))
        throw new Error(p("The OBJ file has an invalid vertex."));
      if (r.push(C[0], C[1], C[2]), s.push(C.length >= 6 && C.slice(3, 6).every(Number.isFinite) ? C.slice(3, 6) : void 0), r.length > Wn * 4)
        throw new Error(p`The ${"OBJ"} file has invalid or excessive triangle data.`);
    } else if (P === "o" || P === "g") {
      const C = N.join(" ").trim();
      a && a.positions.length && (a = void 0), c = C, a && (a.name = C);
    } else if (P === "usemtl")
      d = N.join(" "), a && a.positions.length && o.has(d) && a.color !== o.get(d) ? a = void 0 : a && !a.positions.length && o.has(d) && (a.color = o.get(d));
    else if (P === "f") {
      const C = N.map(S);
      if (C.length < 3)
        continue;
      const _ = b();
      x = !0;
      for (let F = 1; F + 1 < C.length; F++)
        for (const E of [C[0], C[F], C[F + 1]]) {
          _.positions.push(r[3 * E], r[3 * E + 1], r[3 * E + 2]);
          const j = s[E];
          j && (_.colorSum ?? (_.colorSum = [0, 0, 0]), _.colorCount = (_.colorCount ?? 0) + 1, j.forEach((Z, Q) => _.colorSum[Q] += Z));
        }
      if (_.positions.length > Wn)
        throw new Error(p`The ${"OBJ"} file has invalid or excessive triangle data.`);
    }
  }
  if (!x)
    throw new Error(p`The ${"OBJ"} file has no triangles.`);
  return hi(i.map(({ colorSum: k, colorCount: y, ...P }) => ({ ...P, ...!P.color && k && y ? { color: di(...k.map((N) => N / y * 255)) } : {} })), "OBJ");
}
function nm(e, t = "model.mtl") {
  if (e = e.filter((c) => !c.reference && !c.hole && c.indices.length > 0), !e.length)
    throw new Error(p("The design has no solid triangles to export"));
  const n = [...new Set(e.map((c) => (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase()))], o = (c) => "color_" + c.slice(1), r = ["# CrispCAD OBJ, millimetres", `mtllib ${t}`];
  let s = 1;
  const i = (c) => String(+c.toPrecision(9));
  for (const c of e) {
    const d = (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase();
    r.push(`o ${c.name.replace(/[\r\n]+/g, " ") || "Body"}`, `usemtl ${o(d)}`);
    for (let x = 0; x < c.positions.length; x += 3)
      r.push(`v ${i(c.positions[x])} ${i(c.positions[x + 1])} ${i(c.positions[x + 2])}`);
    for (let x = 0; x < c.indices.length; x += 3)
      r.push(`f ${c.indices[x] + s} ${c.indices[x + 1] + s} ${c.indices[x + 2] + s}`);
    s += c.positions.length / 3;
  }
  const a = ["# CrispCAD materials", ...n.flatMap((c) => {
    const [d, x, b] = [1, 3, 5].map((S) => parseInt(c.slice(S, S + 2), 16) / 255);
    return [`newmtl ${o(c)}`, `Kd ${+d.toFixed(6)} ${+x.toFixed(6)} ${+b.toFixed(6)}`, "Ka 0 0 0", "Ks 0 0 0", "d 1", "illum 1", ""];
  })];
  return { obj: r.join(`
`) + `
`, mtl: a.join(`
`) };
}
function Lp(e, t, n = []) {
  const { obj: o, mtl: r } = nm(e, `${t}.mtl`);
  return $r({ [`${t}.obj`]: Qt(n.map((s) => `# ${s}
`).join("") + o), [`${t}.mtl`]: Qt(r) });
}
const Ys = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }, rm = {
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
}, ds = (e) => Object.hasOwn(Ys, e), Nt = (e) => new Error(p`The PLY file cannot be read: ${e}`);
function om(e) {
  mi(e, "PLY");
  const t = new TextDecoder("latin1").decode(e.subarray(0, Math.min(e.length, 1048576))), n = t.search(/^end_header[ \t]*\r?$/m);
  if (!/^﻿?ply\r?\n/.test(t) || n < 0)
    throw Nt("no ply header");
  const o = t.indexOf(`
`, n) + 1;
  let r;
  const s = [];
  for (const ne of t.slice(0, o).split(/\r?\n/).map((ae) => ae.trim()).slice(1)) {
    if (!ne || ne === "end_header" || /^(comment|obj_info)\b/.test(ne))
      continue;
    const ae = ne.split(/\s+/);
    if (ae[0] === "format") {
      if (!["ascii", "binary_little_endian", "binary_big_endian"].includes(ae[1]) || ae[2] !== "1.0")
        throw Nt(ne);
      r = ae[1];
    } else if (ae[0] === "element") {
      const te = Number(ae[2]);
      if (ae.length !== 3 || !Number.isSafeInteger(te) || te < 0)
        throw Nt(ne);
      s.push({ name: ae[1], count: te, properties: [] });
    } else if (ae[0] === "property") {
      const te = s.at(-1);
      if (!te)
        throw Nt(ne);
      if (ae[1] === "list") {
        if (ae.length !== 5 || !ds(ae[2]) || !ds(ae[3]))
          throw Nt(ne);
        te.properties.push({ kind: "list", countType: ae[2], itemType: ae[3], name: ae[4] });
      } else {
        if (ae.length !== 3 || !ds(ae[1]))
          throw Nt(ne);
        te.properties.push({ kind: "scalar", type: ae[1], name: ae[2] });
      }
    } else
      throw Nt(ne);
  }
  if (!r)
    throw Nt("no format");
  const i = s.find((ne) => ne.name === "vertex"), a = s.find((ne) => ne.name === "face");
  if (!i?.count || !a?.count)
    throw Nt(p("it needs vertex and face elements"));
  if (i.count * 3 > Wn * 4)
    throw new Error(p`The ${"PLY"} file has invalid or excessive triangle data.`);
  const c = (ne) => i.properties.findIndex((ae) => ae.kind === "scalar" && ae.name === ne), [d, x, b, S, k, y] = ["x", "y", "z", "red", "green", "blue"].map(c);
  if (d < 0 || x < 0 || b < 0)
    throw Nt(p("vertices need x, y and z"));
  const P = a.properties.findIndex((ne) => ne.kind === "list" && (ne.name === "vertex_indices" || ne.name === "vertex_index"));
  if (P < 0)
    throw Nt(p("faces need vertex_indices"));
  const N = r === "ascii" ? new TextDecoder().decode(e.subarray(o)).split(/\s+/).filter(Boolean) : void 0, C = new DataView(e.buffer, e.byteOffset, e.byteLength), _ = r === "binary_little_endian";
  let F = 0, E = o;
  const j = (ne) => {
    let ae;
    if (N) {
      if (F >= N.length)
        throw Nt(p("the data ends early"));
      ae = Number(N[F++]);
    } else {
      if (E + Ys[ne] > C.byteLength)
        throw Nt(p("the data ends early"));
      ae = rm[ne](C, E, _), E += Ys[ne];
    }
    if (!Number.isFinite(ae))
      throw Nt(p("a value is not a number"));
    return ae;
  }, Z = [], Q = new Float64Array(i.count * 3), H = [0, 0, 0];
  let W = 0;
  const X = S >= 0 && i.properties[S].type.startsWith("float") ? 255 : 1;
  for (const ne of s)
    for (let ae = 0; ae < ne.count; ae++) {
      const te = [];
      let ce;
      for (const [ue, u] of ne.properties.entries()) {
        if (u.kind === "scalar") {
          te[ue] = j(u.type);
          continue;
        }
        const m = j(u.countType);
        if (!Number.isSafeInteger(m) || m < 0 || m > 1e6)
          throw Nt(p("a list has an invalid length"));
        const f = [];
        for (let l = 0; l < m; l++)
          f.push(j(u.itemType));
        ne === a && ue === P && (ce = f);
      }
      if (ne === i)
        Q.set([te[d], te[x], te[b]], 3 * ae), S >= 0 && k >= 0 && y >= 0 && (H[0] += te[S] * X, H[1] += te[k] * X, H[2] += te[y] * X, W++);
      else if (ne === a && ce) {
        if (ce.some((ue) => !Number.isInteger(ue) || ue < 0 || ue >= i.count))
          throw new Error(p("The PLY file has a face that references a missing vertex."));
        for (let ue = 1; ue + 1 < ce.length; ue++)
          for (const u of [ce[0], ce[ue], ce[ue + 1]])
            Z.push(Q[3 * u], Q[3 * u + 1], Q[3 * u + 2]);
        if (Z.length > Wn)
          throw new Error(p`The ${"PLY"} file has invalid or excessive triangle data.`);
      }
    }
  return hi([{ name: "", positions: Z, indices: [], ...W ? { color: di(H[0] / W, H[1] / W, H[2] / W) } : {} }], "PLY");
}
const sm = { micron: 1e-3, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1e3 }, Jn = `(?:[^<>"']|"[^"<]*"|'[^'<]*')*`;
function pt(e, t) {
  for (const n of e.matchAll(/(?:^|\s)([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    if (n[1] === t)
      return n[2] ?? n[3];
}
const im = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function hs(e) {
  if (e === void 0)
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length !== 12 || t.some((n) => !Number.isFinite(n)))
    throw new Error(p("The 3MF file has an invalid transform."));
  return [t[0], t[3], t[6], t[9], t[1], t[4], t[7], t[10], t[2], t[5], t[8], t[11]];
}
function am(e, t) {
  const n = new Array(12).fill(0);
  for (let o = 0; o < 3; o++) {
    for (let r = 0; r < 3; r++)
      n[o * 4 + r] = e[o * 4] * t[r] + e[o * 4 + 1] * t[4 + r] + e[o * 4 + 2] * t[8 + r];
    n[o * 4 + 3] = e[o * 4] * t[3] + e[o * 4 + 1] * t[7] + e[o * 4 + 2] * t[11] + e[o * 4 + 3];
  }
  return n;
}
const Za = (e) => e[0] * (e[5] * e[10] - e[6] * e[9]) - e[1] * (e[4] * e[10] - e[6] * e[8]) + e[2] * (e[4] * e[9] - e[5] * e[8]), cm = (e) => e && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e) ? e.slice(0, 7).toLowerCase() : void 0;
function lm(e) {
  mi(e, "3MF");
  let t;
  try {
    t = Lc(e);
  } catch {
    throw new Error(p("The 3MF file is not a readable ZIP archive."));
  }
  const n = (y) => `/${y.replace(/^\/+/, "")}`.toLowerCase(), o = new Map(Object.keys(t).map((y) => [n(y), y])), r = (y) => {
    const P = o.get(n(y));
    return P === void 0 ? void 0 : new TextDecoder().decode(t[P]);
  };
  let s;
  const i = r("_rels/.rels");
  if (i)
    for (const y of i.matchAll(/<Relationship\b([^>]*)\/?>/gi)) {
      const P = pt(y[1], "Target");
      if (P && /3dmodel$/.test(pt(y[1], "Type") ?? "") && o.has(n(P))) {
        s = P;
        break;
      }
    }
  if (s ?? (s = o.has(n("3D/3dmodel.model")) ? "3D/3dmodel.model" : void 0), !s || r(s) === void 0)
    throw new Error(p("The 3MF file has no 3D model part."));
  const a = /* @__PURE__ */ new Map(), c = (y) => {
    const P = a.get(n(y));
    if (P)
      return P;
    const N = r(y);
    if (N === void 0)
      throw new Error(p`The 3MF file is missing the model part ${y}.`);
    const C = new RegExp(`<model\\b(${Jn})>`, "i").exec(N)?.[1] ?? "", _ = sm[pt(C, "unit") ?? "millimeter"];
    if (_ === void 0)
      throw new Error(p("The 3MF file uses an unsupported unit."));
    const F = [...C.matchAll(/(?:^|\s)xmlns:([A-Za-z_][\w.-]*)\s*=\s*"([^"]*)"/g)].find((W) => W[2] === "http://schemas.microsoft.com/3dmanufacturing/production/2015/06")?.[1], E = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<(?:[\\w]+:)?(basematerials|colorgroup)\\b(${Jn})>([\\s\\S]*?)</(?:[\\w]+:)?\\1\\s*>`, "gi"))) {
      const X = pt(W[2], "id");
      X && E.set(X, [...W[3].matchAll(new RegExp(`<(?:[\\w]+:)?(?:base|color)\\b(${Jn})/?>`, "gi"))].map((ne) => cm(pt(ne[1], "displaycolor") ?? pt(ne[1], "color")) ?? ""));
    }
    const j = (W, X) => W === void 0 ? void 0 : E.get(W)?.[Number(X ?? 0)] || void 0, Z = /* @__PURE__ */ new Map();
    for (const W of N.matchAll(new RegExp(`<object\\b(${Jn})>([\\s\\S]*?)</object\\s*>`, "gi"))) {
      const X = pt(W[1], "id");
      if (!X)
        continue;
      const ne = { name: pt(W[1], "name") !== void 0 ? im(pt(W[1], "name")) : void 0, color: j(pt(W[1], "pid"), pt(W[1], "pindex")) }, ae = /<mesh\b[^>]*>([\s\S]*?)<\/mesh\s*>/i.exec(W[2])?.[1];
      if (ae !== void 0) {
        const te = [];
        for (const u of ae.matchAll(/<vertex\b([^>]*)\/?\s*>/gi))
          te.push(...["x", "y", "z"].map((m) => Number(pt(u[1], m))));
        if (te.some((u) => !Number.isFinite(u)))
          throw new Error(p("The 3MF file has invalid vertex coordinates."));
        const ce = [], ue = [];
        for (const u of ae.matchAll(/<triangle\b([^>]*)\/?\s*>/gi)) {
          const m = ["v1", "v2", "v3"].map((f) => Number(pt(u[1], f)));
          if (m.some((f) => !Number.isInteger(f) || f < 0 || f >= te.length / 3))
            throw new Error(p("The 3MF file has a triangle that references a missing vertex."));
          if (ce.push(m), ue.push(j(pt(u[1], "pid") ?? pt(W[1], "pid"), pt(u[1], "p1"))), ce.length * 9 > Wn)
            throw new Error(p`The ${"3MF"} file has invalid or excessive triangle data.`);
        }
        ne.mesh = { vertices: te, triangles: ce, colors: ue };
      } else {
        const te = /<components\b[^>]*>([\s\S]*?)<\/components\s*>/i.exec(W[2])?.[1] ?? "";
        ne.components = [...te.matchAll(new RegExp(`<component\\b(${Jn})>`, "gi"))].map((ce) => ({ objectId: pt(ce[1], "objectid") ?? "", ...F && pt(ce[1], `${F}:path`) ? { path: pt(ce[1], `${F}:path`) } : {}, transform: hs(pt(ce[1], "transform")) }));
      }
      Z.set(X, ne);
    }
    const Q = new RegExp(`<build\\b${Jn}(?:/\\s*>|>([\\s\\S]*?)</build\\s*>)`, "i").exec(N), H = { unit: _, objects: Z, ...Q ? { build: Q[1] ?? "" } : {}, ...F ? { pathAttribute: `${F}:path` } : {} };
    return a.set(n(y), H), H;
  }, d = c(s), x = [];
  let b = 0;
  const S = (y, P, N, C, _) => {
    if (_ > 64)
      throw new Error(p("The 3MF file nests components too deeply."));
    const F = P ? c(P) : d, E = F.objects.get(y);
    if (!E)
      throw new Error(p`The 3MF file references a missing object ${y}.`);
    if (C.color ?? (C.color = E.color), E.components) {
      for (const H of E.components)
        S(H.objectId, H.path ?? P, am(N, H.transform), C, _ + 1);
      return;
    }
    const j = E.mesh, Z = Za(N) < 0, Q = d.unit;
    if (Za(N) === 0)
      throw new Error(p("The 3MF file has an invalid transform."));
    if (C.color ?? (C.color = j.colors.find(Boolean)), b += j.triangles.length, b * 9 > Wn)
      throw new Error(p`The ${"3MF"} file has invalid or excessive triangle data.`);
    for (const [H, W, X] of j.triangles)
      for (const ne of Z ? [H, X, W] : [H, W, X]) {
        const ae = j.vertices[3 * ne], te = j.vertices[3 * ne + 1], ce = j.vertices[3 * ne + 2];
        C.positions.push((N[0] * ae + N[1] * te + N[2] * ce + N[3]) * Q, (N[4] * ae + N[5] * te + N[6] * ce + N[7]) * Q, (N[8] * ae + N[9] * te + N[10] * ce + N[11]) * Q);
      }
  }, k = d.build !== void 0 ? [...d.build.matchAll(new RegExp(`<item\\b(${Jn})>`, "gi"))].map((y) => ({ objectId: pt(y[1], "objectid") ?? "", path: d.pathAttribute ? pt(y[1], d.pathAttribute) : void 0, transform: hs(pt(y[1], "transform")) })) : [...d.objects.keys()].map((y) => ({ objectId: y, path: void 0, transform: hs(void 0) }));
  for (const y of k) {
    const N = { name: (y.path ? c(y.path) : d).objects.get(y.objectId)?.name?.trim() || p`Object ${y.objectId}`, positions: [], indices: [], ...y.path ? {} : { objectId: y.objectId } };
    S(y.objectId, y.path, y.transform, N, 0), x.push(N);
  }
  return hi(x, "3MF");
}
const gt = 1e-3, um = 1e-3, lr = 1e-6, ms = 1e-9, ps = 1e-12, fm = 1e-6, gs = 1e-9, Tt = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), fo = (e, t) => {
  const o = e.trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || t;
  return /^[a-zA-Z_]/.test(o) ? o : `_${o}`;
}, mt = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : e;
  return Number(t.toFixed(9)).toString();
}, Kn = (e) => `${mt(e[0])} ${mt(e[1])} ${mt(e[2])}`;
function dm(e) {
  const t = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());
  return t ? `${mt(parseInt(t[1], 16) / 255)} ${mt(parseInt(t[2], 16) / 255)} ${mt(parseInt(t[3], 16) / 255)} 1` : "0.8 0.8 0.8 1";
}
function hm(e, t) {
  const n = e.indices.length / 3, o = new Uint8Array(84 + n * 50), r = new DataView(o.buffer);
  o.set(new TextEncoder().encode("CrispCAD URDF | metres")), r.setUint32(80, n, !0);
  const s = e.positions, i = e.indices, a = t[0], c = t[1], d = t[2];
  let x = 84;
  for (let b = 0; b < i.length; b += 3) {
    const S = i[b] * 3, k = i[b + 1] * 3, y = i[b + 2] * 3, P = s[S] * gt - a, N = s[S + 1] * gt - c, C = s[S + 2] * gt - d, _ = s[k] * gt - a, F = s[k + 1] * gt - c, E = s[k + 2] * gt - d, j = s[y] * gt - a, Z = s[y + 1] * gt - c, Q = s[y + 2] * gt - d, H = _ - P, W = F - N, X = E - C, ne = j - P, ae = Z - N, te = Q - C, ce = W * te - X * ae, ue = X * ne - H * te, u = H * ae - W * ne, m = Math.hypot(ce, ue, u) || 1;
    r.setFloat32(x, ce / m, !0), r.setFloat32(x + 4, ue / m, !0), r.setFloat32(x + 8, u / m, !0), r.setFloat32(x + 12, P, !0), r.setFloat32(x + 16, N, !0), r.setFloat32(x + 20, C, !0), r.setFloat32(x + 24, _, !0), r.setFloat32(x + 28, F, !0), r.setFloat32(x + 32, E, !0), r.setFloat32(x + 36, j, !0), r.setFloat32(x + 40, Z, !0), r.setFloat32(x + 44, Q, !0), x += 50;
  }
  return o;
}
const mm = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
};
function pm(e, t, n = {}) {
  const o = t.filter((ue) => !ue.reference && !ue.hole && ue.indices.length > 0);
  if (!o.length)
    throw new Error(p("The design has no solid triangles to export"));
  const r = fo(n.name ?? e.title ?? "robot", "robot"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = an().densityKgM3, a = /* @__PURE__ */ new Set(["world"]), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
  for (const ue of o) {
    d.set(ue.id, ue);
    const u = fo(ue.name || ue.id, "link");
    let m = u, f = 2;
    for (; a.has(m); )
      m = `${u}_${f++}`;
    a.add(m), c.set(ue.id, m);
  }
  const x = (e.joints ?? []).filter((ue) => d.has(ue.bodyA) && d.has(ue.bodyB)), b = /* @__PURE__ */ new Map();
  for (const ue of o)
    b.set(ue.id, []);
  for (const ue of x)
    b.get(ue.bodyA).push({ joint: ue, other: ue.bodyB, reversed: !1 }), b.get(ue.bodyB).push({ joint: ue, other: ue.bodyA, reversed: !0 });
  const S = [...o].sort((ue, u) => {
    const m = e.nodes[ue.id]?.physics?.motion === "static" ? 0 : 1, f = e.nodes[u.id]?.physics?.motion === "static" ? 0 : 1;
    return m - f;
  }).map((ue) => ue.id), k = /* @__PURE__ */ new Set(), y = [], P = [], N = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), _ = (ue, u) => {
    const m = e.nodes[ue.bodyA], f = e.nodes[ue.bodyB], l = u ? f : m, w = u ? ue.anchorB : ue.anchorA, M = u ? ue.axisB : ue.axisA, T = l ? Fn(w, l.transform) : w, K = l ? Zt(M, l.transform.rotation) : M, B = mm(u ? [-K[0], -K[1], -K[2]] : K);
    return {
      anchorM: [T[0] * gt, T[1] * gt, T[2] * gt],
      axisWorld: B
    };
  };
  for (const ue of S) {
    if (k.has(ue))
      continue;
    k.add(ue), y.push(ue), C.set(ue, [0, 0, 0]);
    const u = [ue];
    for (; u.length; ) {
      const m = u.shift();
      for (const f of b.get(m) ?? []) {
        if (k.has(f.other))
          continue;
        k.add(f.other), N.add(f.joint.id);
        const { anchorM: l, axisWorld: w } = _(f.joint, f.reversed);
        C.set(f.other, l), P.push({
          joint: f.joint,
          parentId: m,
          childId: f.other,
          reversed: f.reversed,
          anchorM: l,
          axisWorld: w
        }), u.push(f.other);
      }
    }
  }
  const F = x.filter((ue) => !N.has(ue.id)).map((ue) => ue.id), E = ri(o), j = new Map(E.map((ue) => [ue.id, ue])), Z = {}, Q = [], H = ['<?xml version="1.0" encoding="UTF-8"?>'];
  if (n.credits?.length)
    for (const ue of n.credits)
      H.push(`<!-- ${ue.replace(/--/g, "- -")} -->`);
  F.length && H.push(`<!-- Note: URDF is a kinematic tree; closed-loop joints omitted: ${F.map((ue) => ue.replace(/--/g, "- -")).join(", ")} -->`), H.push(`<robot name="${Tt(r)}">`);
  const W = y.length > 1;
  W && H.push('  <link name="world"/>');
  let X = 0;
  for (const ue of o) {
    const u = c.get(ue.id), m = C.get(ue.id) ?? [0, 0, 0], f = `${s}/${u}.stl`;
    Z[f] = hm(ue, m);
    const l = e.nodes[ue.id], w = l?.physics?.densityKgM3 ?? i, M = l?.physics?.massOverride, T = j.get(ue.id), K = T ? oi(T, w) : null, B = K ? Math.max(ms, Math.abs(K.massG) * um) : ms, Y = M?.massKg !== void 0 ? Math.max(ms, M.massKg) : B;
    X += Y;
    const V = M?.centerOfMassMm && l ? Fn(M.centerOfMassMm, l.transform) : K ? K.centroidMm : null, re = V ? [
      V[0] * gt - m[0],
      V[1] * gt - m[1],
      V[2] * gt - m[2]
    ] : [0, 0, 0];
    let q = K?.inertiaKgMm2;
    if (M?.inertiaKgMm2 && l) {
      const [de, U, fe] = M.inertiaKgMm2, ye = Zt([1, 0, 0], l.transform.rotation), ge = Zt([0, 1, 0], l.transform.rotation), xe = Zt([0, 0, 1], l.transform.rotation);
      q = [0, 1, 2].map((De) => [0, 1, 2].map((Ae) => ye[De] * de * ye[Ae] + ge[De] * U * ge[Ae] + xe[De] * fe * xe[Ae]));
    } else if (M?.massKg !== void 0 && q && B > 0) {
      const de = Y / B;
      q = q.map((U) => U.map((fe) => fe * de));
    }
    const le = Math.max(ps, (q?.[0]?.[0] ?? 0) * lr), pe = Math.max(ps, (q?.[1]?.[1] ?? 0) * lr), ve = Math.max(ps, (q?.[2]?.[2] ?? 0) * lr), Ie = (q?.[0]?.[1] ?? 0) * lr, L = (q?.[0]?.[2] ?? 0) * lr, R = (q?.[1]?.[2] ?? 0) * lr;
    H.push(`  <link name="${Tt(u)}">`), H.push("    <inertial>"), H.push(`      <origin xyz="${Kn(re)}" rpy="0 0 0"/>`), H.push(`      <mass value="${mt(Y)}"/>`), H.push(`      <inertia ixx="${mt(le)}" ixy="${mt(Ie)}" ixz="${mt(L)}" iyy="${mt(pe)}" iyz="${mt(R)}" izz="${mt(ve)}"/>`), H.push("    </inertial>"), H.push("    <visual>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push(`      <material name="${Tt(u)}_mat"><color rgba="${dm(ue.color)}"/></material>`), H.push("    </visual>");
    const z = l?.physics?.collisionMode ?? "compound";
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
      H.push("    <collision>"), H.push(`      <origin xyz="${Kn(de)}" rpy="0 0 0"/>`), H.push(`      <geometry><box size="${Kn(U)}"/></geometry>`), H.push("    </collision>");
    } else z !== "none" && (H.push("    <collision>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), H.push("    </collision>"));
    H.push("  </link>"), Q.push({ id: ue.id, linkName: u, meshFile: f, massKg: Y, originM: m });
  }
  const ne = /* @__PURE__ */ new Set(), ae = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map();
  for (const ue of P) {
    const u = fo(ue.joint.id, "joint");
    let m = u, f = 2;
    for (; ne.has(m); )
      m = `${u}_${f++}`;
    ne.add(m), ae.set(ue.joint.id, m), te.set(ue.joint.id, ue.reversed);
  }
  const ce = [];
  if (W)
    for (const ue of y) {
      const u = c.get(ue), m = fo(`world_to_${u}`, "world_joint");
      H.push(`  <joint name="${Tt(m)}" type="fixed">`), H.push('    <parent link="world"/>'), H.push(`    <child link="${Tt(u)}"/>`), H.push('    <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push("  </joint>"), ce.push({ id: m, urdfName: m, type: "fixed", parent: "world", child: u });
    }
  for (const ue of P) {
    const { joint: u, parentId: m, childId: f, reversed: l, anchorM: w, axisWorld: M } = ue, T = c.get(m), K = c.get(f), B = C.get(m) ?? [0, 0, 0], Y = [
      w[0] - B[0],
      w[1] - B[1],
      w[2] - B[2]
    ], V = ae.get(u.id);
    if (u.kind === "pivot") {
      const le = `${V}_pivot_x`, pe = `${V}_pivot_y`;
      for (const R of [le, pe])
        H.push(`  <link name="${Tt(R)}">`), H.push("    <inertial>"), H.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), H.push(`      <mass value="${mt(fm)}"/>`), H.push(`      <inertia ixx="${mt(gs)}" ixy="0" ixz="0" iyy="${mt(gs)}" iyz="0" izz="${mt(gs)}"/>`), H.push("    </inertial>"), H.push("  </link>");
      const ve = [
        [`${V}_rx`, T, le, Y, [1, 0, 0]],
        [`${V}_ry`, le, pe, [0, 0, 0], [0, 1, 0]],
        [`${V}_rz`, pe, K, [0, 0, 0], [0, 0, 1]]
      ], Ie = u.coneAngle !== void 0, L = Ie ? "revolute" : "continuous";
      for (const [R, z, de, U, fe] of ve)
        H.push(`  <joint name="${Tt(R)}" type="${L}">`), H.push(`    <parent link="${Tt(z)}"/>`), H.push(`    <child link="${Tt(de)}"/>`), H.push(`    <origin xyz="${Kn(U)}" rpy="0 0 0"/>`), H.push(`    <axis xyz="${Kn(fe)}"/>`), Ie ? H.push(`    <limit lower="${mt(-u.coneAngle)}" upper="${mt(u.coneAngle)}" effort="10" velocity="6"/>`) : H.push('    <limit effort="10" velocity="6"/>'), H.push("  </joint>");
      ce.push({ id: u.id, urdfName: V, type: "pivot-3dof", parent: T, child: K });
      continue;
    }
    const re = u.limits ? l ? [-u.limits[1], -u.limits[0]] : u.limits : void 0;
    let q;
    if (u.kind === "fixed" ? q = "fixed" : u.kind === "slider" ? q = "prismatic" : q = re ? "revolute" : "continuous", H.push(`  <joint name="${Tt(V)}" type="${q}">`), H.push(`    <parent link="${Tt(T)}"/>`), H.push(`    <child link="${Tt(K)}"/>`), H.push(`    <origin xyz="${Kn(Y)}" rpy="0 0 0"/>`), q !== "fixed" && H.push(`    <axis xyz="${Kn(M)}"/>`), q === "revolute" && re)
      H.push(`    <limit lower="${mt(re[0])}" upper="${mt(re[1])}" effort="10" velocity="6"/>`);
    else if (q === "continuous")
      H.push('    <limit effort="10" velocity="6"/>');
    else if (q === "prismatic") {
      const le = (re ? re[0] : -1e3) * gt, pe = (re ? re[1] : 1e3) * gt;
      H.push(`    <limit lower="${mt(le)}" upper="${mt(pe)}" effort="50" velocity="1"/>`);
    }
    if (u.gearMesh && ae.has(u.gearMesh.joint)) {
      const le = ae.get(u.gearMesh.joint), pe = l !== !!te.get(u.gearMesh.joint) ? -1 : 1, ve = u.gearMesh.ratio * pe;
      H.push(`    <mimic joint="${Tt(le)}" multiplier="${mt(ve)}" offset="0"/>`);
    }
    H.push("  </joint>"), ce.push({ id: u.id, urdfName: V, type: q, parent: T, child: K });
  }
  return H.push("</robot>"), {
    urdf: `${H.join(`
`)}
`,
    meshes: Z,
    report: {
      robotName: r,
      links: Q,
      joints: ce,
      omittedLoopJoints: F,
      totalMassKg: X
    }
  };
}
function Fp(e, t, n = {}) {
  const { urdf: o, meshes: r, report: s } = pm(e, t, n), i = {
    [`${s.robotName}.urdf`]: Qt(o),
    ...r
  }, a = $r(i);
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(p("The URDF archive exceeds 64 MiB; no export was delivered."));
  return { bytes: a, report: s };
}
const yt = 1e-3, gm = 1e-3, ur = 1e-6, ys = 1e-9, bs = 1e-12;
function He(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function jr(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function Qa(e, t) {
  let n = e, o = 2;
  for (; t.has(n); )
    n = `${e}_${o++}`;
  return t.add(n), n;
}
function jt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Tn(e) {
  return e.map(jt).join(" ");
}
function ym(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16), o = (n >> 16 & 255) / 255, r = (n >> 8 & 255) / 255, s = (n & 255) / 255;
  return `${jt(o)} ${jt(r)} ${jt(s)} 1`;
}
function bm(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function wm(e, t) {
  const { positions: n, indices: o } = e, r = Math.floor(o.length / 3), s = new ArrayBuffer(84 + r * 50), i = new DataView(s), a = new TextEncoder().encode(`CrispCAD MJCF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(s, 0, a.length).set(a), i.setUint32(80, r, !0);
  let c = 84;
  for (let d = 0; d < o.length; d += 3) {
    const x = o[d] * 3, b = o[d + 1] * 3, S = o[d + 2] * 3, k = n[x] * yt - t[0], y = n[x + 1] * yt - t[1], P = n[x + 2] * yt - t[2], N = n[b] * yt - t[0], C = n[b + 1] * yt - t[1], _ = n[b + 2] * yt - t[2], F = n[S] * yt - t[0], E = n[S + 1] * yt - t[1], j = n[S + 2] * yt - t[2], Z = N - k, Q = C - y, H = _ - P, W = F - k, X = E - y, ne = j - P;
    let ae = Q * ne - H * X, te = H * W - Z * ne, ce = Z * X - Q * W;
    const ue = Math.hypot(ae, te, ce);
    ue > 0 ? (ae /= ue, te /= ue, ce /= ue) : (ae = 0, te = 0, ce = 0), i.setFloat32(c, ae, !0), c += 4, i.setFloat32(c, te, !0), c += 4, i.setFloat32(c, ce, !0), c += 4, i.setFloat32(c, k, !0), c += 4, i.setFloat32(c, y, !0), c += 4, i.setFloat32(c, P, !0), c += 4, i.setFloat32(c, N, !0), c += 4, i.setFloat32(c, C, !0), c += 4, i.setFloat32(c, _, !0), c += 4, i.setFloat32(c, F, !0), c += 4, i.setFloat32(c, E, !0), c += 4, i.setFloat32(c, j, !0), c += 4, i.setUint16(c, 0, !0), c += 2;
  }
  return new Uint8Array(s);
}
function xm(e, t, n = {}) {
  const o = t.filter((M) => !M.reference && !M.hole && M.indices.length > 0);
  if (!o.length)
    throw new Error(p("There are no solid bodies to export"));
  const r = jr(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = Wf(e), a = new Map(o.map((M) => [M.id, M])), c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
  for (const M of o)
    d.set(M.id, Qa(jr(M.name, `body_${M.id.slice(0, 6)}`), c));
  const x = (e.joints ?? []).filter((M) => a.has(M.bodyA) && a.has(M.bodyB)), b = /* @__PURE__ */ new Map();
  for (const M of o)
    b.set(M.id, []);
  for (const M of x)
    b.get(M.bodyA).push(M), b.get(M.bodyB).push(M);
  const S = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Set(), P = [], N = [], C = (M) => e.nodes[M]?.physics?.motion === "static", _ = [...o.map((M) => M.id)].sort((M, T) => Number(C(T)) - Number(C(M))), F = (M, T) => {
    const K = T ? M.bodyB : M.bodyA, B = e.nodes[K], Y = T ? M.anchorB : M.anchorA, V = T ? M.axisB : M.axisA, re = B ? Fn(Y, B.transform) : Y, q = B ? Zt(V, B.transform.rotation) : V, le = bm(T ? [-q[0], -q[1], -q[2]] : q);
    return {
      anchorWorldM: [re[0] * yt, re[1] * yt, re[2] * yt],
      axisWorld: le
    };
  };
  for (const M of _) {
    if (S.has(M))
      continue;
    S.add(M), N.push(M);
    const T = [M];
    for (; T.length; ) {
      const K = T.shift();
      for (const B of b.get(K) ?? []) {
        if (y.has(B.id))
          continue;
        const Y = B.bodyA === K ? B.bodyB : B.bodyA;
        if (S.has(Y))
          continue;
        S.add(Y), y.add(B.id);
        const V = B.bodyB === K, { anchorWorldM: re, axisWorld: q } = F(B, V), le = k.get(K) ?? [];
        le.push({ joint: B, parentId: K, childId: Y, flipped: V, anchorWorldM: re, axisWorld: q }), k.set(K, le), T.push(Y);
      }
    }
  }
  for (const M of x)
    y.has(M.id) || P.push(M);
  const E = /* @__PURE__ */ new Map();
  for (const M of N) {
    E.set(M, [0, 0, 0]);
    const T = [M];
    for (; T.length; ) {
      const K = T.pop();
      for (const B of k.get(K) ?? [])
        E.set(B.childId, B.anchorWorldM), T.push(B.childId);
    }
  }
  const j = ri(o), Z = new Map(j.map((M) => [M.id, M])), Q = an().densityKgM3, H = {}, W = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Map(), ne = [];
  let ae = 0;
  const te = ['<?xml version="1.0" encoding="utf-8"?>'];
  te.push("<!-- Generated by CrispCAD (MJCF / MuJoCo XML) -->");
  for (const M of n.credits ?? [])
    te.push(`<!-- ${M.replace(/--/g, "- -")} -->`);
  te.push(`<mujoco model="${He(r)}">`), te.push(`  <compiler angle="radian" meshdir="${He(s)}" autolimits="true"/>`), te.push(`  <option gravity="${Tn(i.gravity)}" timestep="0.005"/>`), te.push("  <asset>");
  for (const M of o) {
    const T = d.get(M.id), K = E.get(M.id) ?? [0, 0, 0], B = `${T}.stl`;
    H[`${s}/${B}`] = wm(M, K), te.push(`    <mesh name="${He(T)}_mesh" file="${He(B)}"/>`);
  }
  te.push("  </asset>");
  const ce = (M, T, K, B) => {
    const Y = a.get(M), V = e.nodes[M], re = d.get(M), q = E.get(M) ?? [0, 0, 0], le = [
      q[0] - T[0],
      q[1] - T[1],
      q[2] - T[2]
    ];
    if (te.push(`${B}<body name="${He(re)}" pos="${Tn(le)}">`), !K)
      C(M) || te.push(`${B}  <freejoint name="${He(re)}_free"/>`);
    else if (K.joint.kind !== "fixed") {
      const Le = K.joint, We = Qa(jr(Le.control?.port ? `joint_${Le.control.port}` : `${Le.kind}_${re}`, `joint_${Le.id.slice(0, 6)}`), W);
      X.set(Le.id, We);
      const $t = Le.kind === "hinge" ? "hinge" : Le.kind === "slider" ? "slide" : "ball", Mt = [`name="${He(We)}"`, `type="${$t}"`, 'pos="0 0 0"'];
      if ($t !== "ball" && Mt.push(`axis="${Tn(K.axisWorld)}"`), Le.limits && (Le.kind === "hinge" || Le.kind === "slider")) {
        const ot = Le.kind === "slider" ? yt : 1, [en, tn] = K.flipped ? [-Le.limits[1] * ot, -Le.limits[0] * ot] : [Le.limits[0] * ot, Le.limits[1] * ot];
        Mt.push('limited="true"', `range="${jt(en)} ${jt(tn)}"`);
      } else Le.kind === "pivot" && Le.coneAngle !== void 0 && Mt.push('limited="true"', `range="0 ${jt(Le.coneAngle)}"`);
      if (Le.spring && (Le.spring.stiffness > 0 && Mt.push(`stiffness="${jt(Le.spring.stiffness)}"`), Le.spring.damping > 0 && Mt.push(`damping="${jt(Le.spring.damping)}"`), Le.spring.rest !== void 0)) {
        const ot = (Le.kind === "slider" ? Le.spring.rest * yt : Le.spring.rest) * (K.flipped ? -1 : 1);
        Mt.push(`springref="${jt(ot)}"`);
      }
      if (te.push(`${B}  <joint ${Mt.join(" ")}/>`), Le.drive) {
        const ot = jt(Le.drive.maxEffort);
        Le.drive.mode === "position" ? ne.push(`    <position name="${He(We)}_act" joint="${He(We)}" kp="20" forcerange="-${ot} ${ot}"/>`) : Le.drive.mode === "velocity" ? ne.push(`    <velocity name="${He(We)}_act" joint="${He(We)}" kv="5" forcerange="-${ot} ${ot}"/>`) : ne.push(`    <motor name="${He(We)}_act" joint="${He(We)}" ctrlrange="-${ot} ${ot}" forcerange="-${ot} ${ot}"/>`);
      } else if (Le.control?.port) {
        const ot = Le.kind === "slider" ? "10" : "1";
        ne.push(`    <velocity name="${He(We)}_motor" joint="${He(We)}" kv="5" forcerange="-${ot} ${ot}"/>`);
      }
    }
    const pe = V?.physics?.densityKgM3 ?? Q, ve = V?.physics?.massOverride, Ie = Z.get(M), L = Ie ? oi(Ie, pe) : null, R = L ? Math.max(ys, Math.abs(L.massG) * gm) : ys, z = ve?.massKg !== void 0 ? Math.max(ys, ve.massKg) : R;
    ae += z;
    const de = ve?.centerOfMassMm && V ? Fn(ve.centerOfMassMm, V.transform) : L ? L.centroidMm : null, U = de ? [de[0] * yt - q[0], de[1] * yt - q[1], de[2] * yt - q[2]] : [0, 0, 0];
    let fe = L?.inertiaKgMm2;
    if (ve?.inertiaKgMm2 && V) {
      const [Le, We, $t] = ve.inertiaKgMm2, Mt = Zt([1, 0, 0], V.transform.rotation), ot = Zt([0, 1, 0], V.transform.rotation), en = Zt([0, 0, 1], V.transform.rotation);
      fe = [0, 1, 2].map((tn) => [0, 1, 2].map((Cn) => Mt[tn] * Le * Mt[Cn] + ot[tn] * We * ot[Cn] + en[tn] * $t * en[Cn]));
    } else if (ve?.massKg !== void 0 && fe && R > 0) {
      const Le = z / R;
      fe = fe.map((We) => We.map(($t) => $t * Le));
    }
    const ye = Math.max(bs, (fe?.[0]?.[0] ?? 0) * ur), ge = Math.max(bs, (fe?.[1]?.[1] ?? 0) * ur), xe = Math.max(bs, (fe?.[2]?.[2] ?? 0) * ur), De = (fe?.[0]?.[1] ?? 0) * ur, Ae = (fe?.[0]?.[2] ?? 0) * ur, _e = (fe?.[1]?.[2] ?? 0) * ur;
    te.push(`${B}  <inertial pos="${Tn(U)}" mass="${jt(z)}" fullinertia="${Tn([ye, ge, xe, De, Ae, _e])}"/>`);
    const Ve = V?.physics?.collisionMode ?? "compound", qe = V?.physics?.friction ?? an().friction, Qe = ym(Y.color);
    if (Ve === "none")
      te.push(`${B}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
    else if (Ve === "box") {
      te.push(`${B}  <geom name="${He(re)}_visual" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
      const Le = [
        (Y.bounds.min[0] + Y.bounds.max[0]) * 0.5 * yt - q[0],
        (Y.bounds.min[1] + Y.bounds.max[1]) * 0.5 * yt - q[1],
        (Y.bounds.min[2] + Y.bounds.max[2]) * 0.5 * yt - q[2]
      ], We = [
        Math.max(1e-5, (Y.bounds.max[0] - Y.bounds.min[0]) * 0.5 * yt),
        Math.max(1e-5, (Y.bounds.max[1] - Y.bounds.min[1]) * 0.5 * yt),
        Math.max(1e-5, (Y.bounds.max[2] - Y.bounds.min[2]) * 0.5 * yt)
      ];
      te.push(`${B}  <geom name="${He(re)}_col" type="box" pos="${Tn(Le)}" size="${Tn(We)}" friction="${jt(qe)} 0.005 0.0001" rgba="0 0 0 0"/>`);
    } else
      te.push(`${B}  <geom name="${He(re)}_geom" type="mesh" mesh="${He(re)}_mesh" rgba="${Qe}" friction="${jt(qe)} 0.005 0.0001"/>`);
    for (const Le of k.get(M) ?? [])
      ce(Le.childId, q, Le, `${B}  `);
    te.push(`${B}</body>`);
  };
  te.push("  <worldbody>"), i.ground !== !1 && te.push(`    <geom name="ground" type="plane" pos="0 0 0" size="2 2 0.01" friction="${jt(i.groundFriction)} 0.005 0.0001" rgba="0.85 0.87 0.9 1"/>`);
  for (const M of N)
    ce(M, [0, 0, 0], void 0, "    ");
  te.push("  </worldbody>");
  const ue = /* @__PURE__ */ new Set(), u = [], m = (M, T) => {
    if (M === T || !d.has(M) || !d.has(T))
      return;
    const K = M < T ? `${M}\0${T}` : `${T}\0${M}`;
    ue.has(K) || (ue.add(K), u.push(`    <exclude body1="${He(d.get(M))}" body2="${He(d.get(T))}"/>`));
  };
  for (const [M, T] of i.collisionExclusions ?? [])
    m(M, T);
  for (const M of x)
    (M.collideConnected === !1 || i.ignoreJointedCollisions === !0 && M.collideConnected !== !0) && m(M.bodyA, M.bodyB);
  u.length && (te.push("  <contact>"), te.push(...u), te.push("  </contact>"));
  const f = [], l = [], w = [];
  for (const M of P) {
    const T = d.get(M.bodyA), K = d.get(M.bodyB), B = `loop_${jr(M.id, "joint")}`;
    if (l.push(M.id), M.kind === "fixed")
      f.push(`    <weld name="${He(B)}" body1="${He(T)}" body2="${He(K)}"/>`);
    else {
      const { anchorWorldM: Y } = F(M, !1), V = E.get(M.bodyA) ?? [0, 0, 0], re = [
        Y[0] - V[0],
        Y[1] - V[1],
        Y[2] - V[2]
      ];
      f.push(`    <connect name="${He(B)}" body1="${He(T)}" body2="${He(K)}" anchor="${Tn(re)}"/>`);
    }
  }
  for (const M of x) {
    if (M.kind !== "hinge" || !M.gearMesh)
      continue;
    const T = X.get(M.id), K = X.get(M.gearMesh.joint);
    if (!T || !K)
      continue;
    const B = `gear_${jr(M.id, "pair")}`;
    w.push(M.id), f.push(`    <joint name="${He(B)}" joint1="${He(K)}" joint2="${He(T)}" polycoef="0 ${jt(M.gearMesh.ratio)} 0 0 0"/>`);
  }
  return f.length && (te.push("  <equality>"), te.push(...f), te.push("  </equality>")), ne.length && (te.push("  <actuator>"), te.push(...ne), te.push("  </actuator>")), te.push("</mujoco>"), {
    xml: `${te.join(`
`)}
`,
    meshes: H,
    report: {
      modelName: r,
      bodyCount: o.length,
      treeJointCount: y.size,
      loopEqualityConstraints: l,
      gearEqualityConstraints: w,
      actuatorCount: ne.length,
      contactExclusionCount: u.length,
      totalMassKg: ae
    }
  };
}
function Bp(e, t, n = {}) {
  const { xml: o, meshes: r, report: s } = xm(e, t, n), i = { [`${s.modelName}.xml`]: Qt(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: $r(i, { level: 6 }), report: s };
}
const bt = 1e-3, Mm = 1e-3, fr = 1e-6, ws = 1e-9, xs = 1e-12;
function Gt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Ms(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function ec(e, t) {
  let n = e, o = 2;
  for (; t.has(n); )
    n = `${e}_${o++}`;
  return t.add(n), n;
}
function xt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Dr(e) {
  return e.map(xt).join(" ");
}
function $m(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16);
  return `${xt((n >> 16 & 255) / 255)} ${xt((n >> 8 & 255) / 255)} ${xt((n & 255) / 255)} 1`;
}
function km(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function vm(e) {
  const { positions: t, indices: n } = e, o = Math.floor(n.length / 3), r = new ArrayBuffer(84 + o * 50), s = new DataView(r), i = new TextEncoder().encode(`CrispCAD SDF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(r, 0, i.length).set(i), s.setUint32(80, o, !0);
  let a = 84;
  for (let c = 0; c < n.length; c += 3) {
    const d = n[c] * 3, x = n[c + 1] * 3, b = n[c + 2] * 3, S = t[d] * bt, k = t[d + 1] * bt, y = t[d + 2] * bt, P = t[x] * bt, N = t[x + 1] * bt, C = t[x + 2] * bt, _ = t[b] * bt, F = t[b + 1] * bt, E = t[b + 2] * bt, j = P - S, Z = N - k, Q = C - y, H = _ - S, W = F - k, X = E - y;
    let ne = Z * X - Q * W, ae = Q * H - j * X, te = j * W - Z * H;
    const ce = Math.hypot(ne, ae, te);
    ce > 0 ? (ne /= ce, ae /= ce, te /= ce) : (ne = 0, ae = 0, te = 0), s.setFloat32(a, ne, !0), a += 4, s.setFloat32(a, ae, !0), a += 4, s.setFloat32(a, te, !0), a += 4, s.setFloat32(a, S, !0), a += 4, s.setFloat32(a, k, !0), a += 4, s.setFloat32(a, y, !0), a += 4, s.setFloat32(a, P, !0), a += 4, s.setFloat32(a, N, !0), a += 4, s.setFloat32(a, C, !0), a += 4, s.setFloat32(a, _, !0), a += 4, s.setFloat32(a, F, !0), a += 4, s.setFloat32(a, E, !0), a += 4, s.setUint16(a, 0, !0), a += 2;
  }
  return new Uint8Array(r);
}
function Sm(e, t, n = {}) {
  const o = t.filter((C) => !C.reference && !C.hole && C.indices.length > 0);
  if (!o.length)
    throw new Error(p("There are no solid bodies to export"));
  const r = Ms(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = new Map(o.map((C) => [C.id, C])), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const C of o)
    c.set(C.id, ec(Ms(C.name, `link_${C.id.slice(0, 6)}`), a));
  const d = ri(o), x = new Map(d.map((C) => [C.id, C])), b = an().densityKgM3, S = {};
  let k = 0;
  const y = ['<?xml version="1.0" encoding="utf-8"?>'];
  y.push("<!-- Generated by CrispCAD (SDFormat 1.9) -->");
  for (const C of n.credits ?? [])
    y.push(`<!-- ${C.replace(/--/g, "- -")} -->`);
  y.push('<sdf version="1.9">'), y.push(`  <model name="${Gt(r)}">`);
  for (const C of o) {
    const _ = c.get(C.id), F = e.nodes[C.id], E = `${s}/${_}.stl`;
    S[E] = vm(C);
    const j = F?.physics?.densityKgM3 ?? b, Z = F?.physics?.massOverride, Q = x.get(C.id), H = Q ? oi(Q, j) : null, W = H ? Math.max(ws, Math.abs(H.massG) * Mm) : ws, X = Z?.massKg !== void 0 ? Math.max(ws, Z.massKg) : W;
    k += X;
    const ne = Z?.centerOfMassMm && F ? Fn(Z.centerOfMassMm, F.transform) : H ? H.centroidMm : null, ae = ne ? [ne[0] * bt, ne[1] * bt, ne[2] * bt] : [0, 0, 0];
    let te = H?.inertiaKgMm2;
    if (Z?.inertiaKgMm2 && F) {
      const [K, B, Y] = Z.inertiaKgMm2, V = Zt([1, 0, 0], F.transform.rotation), re = Zt([0, 1, 0], F.transform.rotation), q = Zt([0, 0, 1], F.transform.rotation);
      te = [0, 1, 2].map((le) => [0, 1, 2].map((pe) => V[le] * K * V[pe] + re[le] * B * re[pe] + q[le] * Y * q[pe]));
    } else if (Z?.massKg !== void 0 && te && W > 0) {
      const K = X / W;
      te = te.map((B) => B.map((Y) => Y * K));
    }
    const ce = Math.max(xs, (te?.[0]?.[0] ?? 0) * fr), ue = Math.max(xs, (te?.[1]?.[1] ?? 0) * fr), u = Math.max(xs, (te?.[2]?.[2] ?? 0) * fr), m = (te?.[0]?.[1] ?? 0) * fr, f = (te?.[0]?.[2] ?? 0) * fr, l = (te?.[1]?.[2] ?? 0) * fr, w = F?.physics?.friction ?? an().friction, M = F?.physics?.collisionMode ?? "compound", T = $m(C.color);
    if (y.push(`    <link name="${Gt(_)}">`), y.push("      <pose>0 0 0 0 0 0</pose>"), y.push("      <inertial>"), y.push(`        <pose>${Dr(ae)} 0 0 0</pose>`), y.push(`        <mass>${xt(X)}</mass>`), y.push("        <inertia>"), y.push(`          <ixx>${xt(ce)}</ixx><ixy>${xt(m)}</ixy><ixz>${xt(f)}</ixz>`), y.push(`          <iyy>${xt(ue)}</iyy><iyz>${xt(l)}</iyz><izz>${xt(u)}</izz>`), y.push("        </inertia>"), y.push("      </inertial>"), y.push(`      <visual name="${Gt(_)}_visual">`), y.push(`        <geometry><mesh><uri>${Gt(E)}</uri></mesh></geometry>`), y.push(`        <material><ambient>${T}</ambient><diffuse>${T}</diffuse></material>`), y.push("      </visual>"), M === "box") {
      const K = (C.bounds.min[0] + C.bounds.max[0]) * 0.5 * bt, B = (C.bounds.min[1] + C.bounds.max[1]) * 0.5 * bt, Y = (C.bounds.min[2] + C.bounds.max[2]) * 0.5 * bt, V = Math.max(1e-6, (C.bounds.max[0] - C.bounds.min[0]) * bt), re = Math.max(1e-6, (C.bounds.max[1] - C.bounds.min[1]) * bt), q = Math.max(1e-6, (C.bounds.max[2] - C.bounds.min[2]) * bt);
      y.push(`      <collision name="${Gt(_)}_collision">`), y.push(`        <pose>${Dr([K, B, Y])} 0 0 0</pose>`), y.push(`        <geometry><box><size>${Dr([V, re, q])}</size></box></geometry>`), y.push(`        <surface><friction><ode><mu>${xt(w)}</mu><mu2>${xt(w)}</mu2></ode></friction></surface>`), y.push("      </collision>");
    } else M !== "none" && (y.push(`      <collision name="${Gt(_)}_collision">`), y.push(`        <geometry><mesh><uri>${Gt(E)}</uri></mesh></geometry>`), y.push(`        <surface><friction><ode><mu>${xt(w)}</mu><mu2>${xt(w)}</mu2></ode></friction></surface>`), y.push("      </collision>"));
    y.push("    </link>"), F?.physics?.motion === "static" && (y.push(`    <joint name="${Gt(_)}_world_fixed" type="fixed">`), y.push("      <parent>world</parent>"), y.push(`      <child>${Gt(_)}</child>`), y.push("    </joint>"));
  }
  const P = (e.joints ?? []).filter((C) => i.has(C.bodyA) && i.has(C.bodyB)), N = /* @__PURE__ */ new Set();
  for (const C of P) {
    const _ = c.get(C.bodyA), F = c.get(C.bodyB), E = ec(Ms(C.control?.port ? `joint_${C.control.port}` : `${C.kind}_${_}_${F}`, `joint_${C.id.slice(0, 6)}`), N), j = C.kind === "hinge" ? "revolute" : C.kind === "slider" ? "prismatic" : C.kind === "pivot" ? "ball" : "fixed", Z = e.nodes[C.bodyA], Q = Z ? Fn(C.anchorA, Z.transform) : C.anchorA, H = [Q[0] * bt, Q[1] * bt, Q[2] * bt], W = km(Z ? Zt(C.axisA, Z.transform.rotation) : C.axisA);
    if (y.push(`    <joint name="${Gt(E)}" type="${j}">`), y.push(`      <pose>${Dr(H)} 0 0 0</pose>`), y.push(`      <parent>${Gt(_)}</parent>`), y.push(`      <child>${Gt(F)}</child>`), j === "revolute" || j === "prismatic") {
      if (y.push("      <axis>"), y.push(`        <xyz>${Dr(W)}</xyz>`), C.limits) {
        const X = C.kind === "slider" ? bt : 1;
        y.push("        <limit>"), y.push(`          <lower>${xt(C.limits[0] * X)}</lower>`), y.push(`          <upper>${xt(C.limits[1] * X)}</upper>`), C.drive && y.push(`          <effort>${xt(C.drive.maxEffort)}</effort>`), y.push("        </limit>");
      }
      if (C.spring) {
        if (y.push("        <dynamics>"), C.spring.damping > 0 && y.push(`          <damping>${xt(C.spring.damping)}</damping>`), C.spring.stiffness > 0 && y.push(`          <spring_stiffness>${xt(C.spring.stiffness)}</spring_stiffness>`), C.spring.rest !== void 0) {
          const X = C.kind === "slider" ? C.spring.rest * bt : C.spring.rest;
          y.push(`          <spring_reference>${xt(X)}</spring_reference>`);
        }
        y.push("        </dynamics>");
      }
      y.push("      </axis>");
    }
    y.push("    </joint>");
  }
  return y.push("  </model>"), y.push("</sdf>"), {
    sdf: `${y.join(`
`)}
`,
    meshes: S,
    report: {
      modelName: r,
      linkCount: o.length,
      jointCount: P.length,
      totalMassKg: k
    }
  };
}
function zp(e, t, n = {}) {
  const { sdf: o, meshes: r, report: s } = Sm(e, t, n), i = { [`${s.modelName}.sdf`]: Qt(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: $r(i, { level: 6 }), report: s };
}
const gn = 1048576, Up = Object.freeze({ maxFileBytes: 16 * gn, maxProjectJsonBytes: 16 * gn, maxEntries: 4096, maxExpandedBytes: 64 * gn, maxEntryBytes: 16 * gn, maxRatio: 1e3, maxNodes: 2e3, maxStates: 5001, maxDepth: 16, maxMeshCoordinates: 75e4 }), Sl = Object.freeze({ maxFileBytes: 64 * gn, maxProjectJsonBytes: 64 * gn, maxEntries: 4096, maxExpandedBytes: 256 * gn, maxEntryBytes: 64 * gn, maxRatio: 1e3, maxNodes: 1e4, maxStates: 5001, maxDepth: 32, maxMeshCoordinates: 3e6 }), Em = ["com.layerling.project", "com.sketchforge.project"], $s = 4, Jt = (e) => !!e && typeof e == "object" && !Array.isArray(e), dn = (e, t = 512) => typeof e == "string" && e.length > 0 && e.length <= t, Ze = (e) => {
  throw new Kt(p`The .lyl file is malformed: ${e}.`);
}, Am = ["x", "z", "elevation", "rotation", "rotationX", "rotationZ"], Cm = ["width", "depth", "height"];
function Im(e, t = Sl) {
  if (!e.byteLength)
    throw new Kt(p("The .lyl file is empty."));
  if (e.byteLength > t.maxFileBytes)
    throw new Kt(p`The .lyl file is larger than ${Math.floor(t.maxFileBytes / gn)} MiB.`);
  if (e.find((W) => W > 32) === 123)
    throw new Kt(p("This is a plain-JSON layerling prototype file (format version 0). Open it in layerling and save it again to get a current .lyl file."));
  const o = Xf(e, t), r = o.get("project.json") ?? Ze(p("project.json is missing"));
  if (r.size > t.maxProjectJsonBytes)
    throw new Kt(p`project.json in the .lyl file is larger than ${Math.floor(t.maxProjectJsonBytes / gn)} MiB.`);
  let s;
  try {
    s = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(ga(e, r)));
  } catch (W) {
    if (W instanceof Kt)
      throw W;
    Ze(p("project.json is not valid JSON"));
  }
  Jt(s) || Ze(p("project.json is not an object"));
  const i = s;
  if (!Em.includes(i.schema))
    throw new Kt(p`The .lyl file is not a layerling project (schema ${String(i.schema).slice(0, 60)}).`);
  const a = i.formatVersion, c = i.minimumReaderVersion ?? a;
  if ((!Number.isInteger(a) || a < 1 || !Number.isInteger(c) || c < 1) && Ze(p("the format version")), a > $s || c > $s)
    throw new Kt(p`The .lyl file needs a reader for format version ${Math.max(a, c)}; CrispCAD reads versions 1 to ${$s}.`);
  const d = Jt(i.metadata) ? i.metadata : {};
  i.assets !== void 0 && !Array.isArray(i.assets) && Ze(p("the asset list"));
  const x = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map();
  for (const W of i.assets ?? []) {
    (!Jt(W) || !dn(W.id, 200) || !dn(W.kind, 64) || !dn(W.path, 400) || !Number.isInteger(W.byteLength) || W.byteLength < 0 || typeof W.sha256 != "string" || !/^[0-9a-f]{64}$/.test(W.sha256)) && Ze(p("an asset record"));
    const X = W;
    x.has(X.id) && Ze(p`asset ${X.id} is listed twice`), X.path.startsWith("assets/") || Ze(p`asset ${X.id} lies outside assets/`);
    const ne = o.get(X.path) ?? Ze(p`asset ${X.id} is missing`);
    ne.size !== X.byteLength && Ze(p`asset ${X.id} has the wrong length`), X.kind === "attachment" && a < 3 && Ze(p("attachments in a package older than version 3")), x.set(X.id, X), b.set(X.id, ne);
  }
  const S = /* @__PURE__ */ new Map();
  for (const [W, X] of b) {
    const ne = ga(e, X);
    ni(ne) !== x.get(W).sha256 && Ze(p`asset ${W} does not match its SHA-256`), (x.get(W).kind === "derived-mesh" || x.get(W).kind === "source") && S.set(W, ne);
  }
  const k = (W) => S.get(W) ?? Ze(p`asset ${W} is not geometry`);
  i.attachments !== void 0 && (Array.isArray(i.attachments) || Ze(p("the attachment list")), a < 3 && i.attachments.length && Ze(p("attachments in a package older than version 3"))), (!Array.isArray(i.states) || !i.states.length) && Ze(p("the state list"));
  const y = i.states;
  if (y.length > t.maxStates)
    throw new Kt(p`The .lyl file has more than ${t.maxStates} undo states.`);
  const P = /* @__PURE__ */ new Set();
  for (const W of y)
    (!Jt(W) || !dn(W.id, 200)) && Ze(p("a state")), P.has(W.id) && Ze(p("a state is listed twice")), P.add(W.id);
  let N = i.sceneStateId;
  if (N === void 0 && Jt(i.history) && Array.isArray(i.history.entries) && Number.isInteger(i.history.index)) {
    const W = i.history.entries[i.history.index];
    Jt(W) && (N = W.stateId);
  }
  N === void 0 && y.length === 1 && (N = y[0].id), (!dn(N, 200) || !P.has(N)) && Ze(p("the current state is missing"));
  const C = y.find((W) => W.id === N);
  if ((!Array.isArray(C.nodes) || !Array.isArray(C.rootNodeIds)) && Ze(p("the current state has no nodes")), C.nodes.length > t.maxNodes)
    throw new Kt(p`The .lyl file has more than ${t.maxNodes} objects.`);
  const _ = /* @__PURE__ */ new Map();
  for (const W of C.nodes) {
    (!Jt(W) || !dn(W.nodeId, 1024) || !Jt(W.definition)) && Ze(p("an object node"));
    const X = W, ne = X.definition;
    _.has(X.nodeId) && Ze(p`object ${String(X.nodeId).slice(0, 80)} is listed twice`), dn(ne.kind, 64) || Ze(p`object ${String(ne.name ?? X.nodeId).slice(0, 80)} has no kind`);
    for (const te of Am)
      ne[te] !== void 0 && (typeof ne[te] != "number" || !Number.isFinite(ne[te]) || Math.abs(ne[te]) > 1e7) && Ze(p`object ${String(ne.name ?? X.nodeId).slice(0, 80)} has an invalid ${te}`);
    for (const te of Cm)
      (typeof ne[te] != "number" || !Number.isFinite(ne[te]) || ne[te] < 0 || ne[te] > 1e7) && Ze(p`object ${String(ne.name ?? X.nodeId).slice(0, 80)} has an invalid ${te}`);
    if (X.importedMesh !== void 0) {
      Jt(X.importedMesh) || Ze(p("an imported mesh record"));
      const te = X.importedMesh;
      for (const ce of ["meshAssetId", "sourceAssetId"])
        te[ce] !== void 0 && (!dn(te[ce], 200) || !x.has(te[ce])) && Ze(p`object ${String(ne.name ?? X.nodeId).slice(0, 80)} refers to a missing asset`);
    }
    const ae = X.groupedShapeNodeIds ?? [];
    (!Array.isArray(ae) || ae.some((te) => !dn(te, 1024))) && Ze(p("a group member list")), _.set(X.nodeId, { nodeId: X.nodeId, objectType: typeof X.objectType == "string" ? X.objectType : "native", definition: ne, ...X.importedMesh ? { importedMesh: X.importedMesh } : {}, children: ae, raw: X });
  }
  const F = C.rootNodeIds;
  F.some((W) => typeof W != "string" || !_.has(W)) && Ze(p("a top-level object is missing")), new Set(F).size !== F.length && Ze(p("a top-level object is listed twice"));
  const E = /* @__PURE__ */ new Map();
  for (const W of _.values())
    for (const X of W.children)
      _.has(X) || Ze(p`group ${String(W.definition.name ?? W.nodeId).slice(0, 80)} has a missing member`), (E.has(X) || F.includes(X)) && Ze(p("an object belongs to two groups")), E.set(X, W.nodeId);
  const j = (W) => {
    let X = 0;
    for (let ne = W; ne !== void 0 && !(++X > t.maxDepth + 1); ne = E.get(ne))
      ;
    return X;
  };
  for (const W of _.keys())
    if (j(W) > t.maxDepth)
      throw new Kt(p`Groups in the .lyl file nest deeper than ${t.maxDepth} levels (or form a cycle).`);
  const Z = /* @__PURE__ */ new Set(), Q = (W) => {
    if (!Z.has(W)) {
      Z.add(W);
      for (const X of _.get(W).children)
        Q(X);
    }
  };
  F.forEach((W) => Q(W));
  for (const W of _.keys())
    Z.has(W) || Ze(p("an object belongs to no group and is not top-level"));
  const H = (W) => Array.isArray(W) ? W : [];
  return {
    name: dn(d.projectName, 200) ? d.projectName : "",
    formatVersion: a,
    schema: i.schema,
    ...typeof i.createdWithVersion == "string" ? { createdWithVersion: i.createdWithVersion.slice(0, 40) } : {},
    ...typeof d.units == "string" ? { units: d.units } : {},
    roots: F,
    nodes: _,
    assets: x,
    groups: H(i.groups).filter(Jt),
    features: H(i.features).filter(Jt),
    sketches: H(i.sketches).length,
    exactCad: H(i.exactCad).length,
    attachments: H(i.attachments).length,
    states: y.length,
    workplanes: H(i.workplanes).filter((W) => Jt(W) && W.kind !== "base").length,
    editor: Jt(i.editor) ? i.editor : void 0,
    thumbnail: o.has("thumbnail.png"),
    asset: k
  };
}
const El = [1, 0, 0, 0, 1, 0, 0, 0, 1], xr = (e, t) => {
  const n = new Array(9).fill(0);
  for (let o = 0; o < 3; o++)
    for (let r = 0; r < 3; r++)
      for (let s = 0; s < 3; s++)
        n[o * 3 + r] += e[o * 3 + s] * t[s * 3 + r];
  return n;
}, No = (e, t) => [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]], Al = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Cl = (e) => [e[0], e[3], e[6], e[1], e[4], e[7], e[2], e[5], e[8]];
function ks(e, t) {
  const n = t * Math.PI / 180, o = Math.cos(n), r = Math.sin(n);
  return e === "x" ? [1, 0, 0, 0, o, -r, 0, r, o] : e === "y" ? [o, 0, r, 0, 1, 0, -r, 0, o] : [o, -r, 0, r, o, 0, 0, 0, 1];
}
const Gs = [1, 0, 0, 0, 0, -1, 0, 1, 0], Om = (e) => No(Gs, e), Gn = (e) => Math.abs(e) < 1e-9 ? 0 : Number(e.toFixed(9)), jm = { origin: [0, 0, 0], R: El, scale: [1, 1, 1] }, nt = (e, t, n = 0) => typeof e[t] == "number" && Number.isFinite(e[t]) ? e[t] : n, Dm = (e) => typeof e.color == "string" && /^#[0-9a-fA-F]{6}$/.test(e.color) ? e.color.toLowerCase() : "#9aa7b4", Nm = (e, t) => (typeof e.name == "string" && e.name.trim() ? e.name.trim() : t).replace(/[\u0000-\u001f]/g, " ").slice(0, 150), Tm = /* @__PURE__ */ new Set(["id", "name", "kind", "color", "x", "z", "elevation", "size", "width", "depth", "height", "rotation", "rotationX", "rotationZ", "locked", "hidden", "hole", "steps", "segments", "transparent"]), Il = (e) => e == null || e === !1 || e === 0 || e === "" || Array.isArray(e) && !e.length || typeof e == "object" && e !== null && !Array.isArray(e) && !Object.keys(e).length, Wt = (e, t) => {
  const n = Fc(e);
  return Bc({ ...n, values: { ...n.values, ...t } });
}, Mn = 32, _m = {
  box: { keys: ["radius"], build: (e, t, n, o) => ({ node: { kind: "box", size: [t, o, n] } }) },
  cylinder: { keys: [], build: (e, t, n, o, r) => Math.abs(t - o) < 1e-9 ? { node: { kind: "cylinder", radius: t / 2, height: n, segments: 64 } } : r(Wt("ellipse", { width: t, depth: o, height: n, segments: Mn })) },
  ellipse: { keys: [], build: (e, t, n, o, r) => r(Wt("ellipse", { width: t, depth: o, height: n, segments: Mn })) },
  sphere: { keys: [], build: (e, t, n, o) => ({ node: { kind: "sphere", radius: t / 2, segments: 48 }, scale: [1, o / t, n / t] }) },
  cone: { keys: ["topRadius", "baseRadius"], build: (e, t, n, o, r) => {
    const s = nt(e, "baseRadius", t / 2), i = s > 0 ? nt(e, "topRadius", 0) / s * t / 2 : 0, a = i > 1e-9 ? r(Wt("frustum", { bottomDiameter: t, topDiameter: 2 * i, height: n, segments: Mn })) : r(Wt("cone", { diameter: t, height: n, segments: Mn }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  halfSphere: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Wt("hemisphere", { radius: t / 2, profileSegments: 16, segments: Mn }));
    return s && { ...s, scale: [1, o / t, n / (t / 2)] };
  } },
  paraboloid: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Wt("paraboloid", { diameter: t, height: n, profileSegments: 16, segments: Mn }));
    return s && { ...s, scale: [1, o / t, 1] };
  } },
  torus: { keys: ["torusTubeRatio"], build: (e, t, n, o, r) => {
    const s = n / 2, i = t / 2 - s;
    if (!(i > s * 0.05))
      return;
    const a = r(Wt("torus", { majorRadius: i, tubeRadius: s, segments: Mn, tubeSegments: 24 }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  tube: { keys: ["bevel"], build: (e, t, n, o, r) => {
    const s = nt(e, "bevel", t / 4);
    if (!(s > 0 && s < t / 2))
      return;
    const i = r(Wt("tube", { outerDiameter: t, wallThickness: s, height: n, segments: Mn }));
    return i && { ...i, scale: [1, o / t, 1] };
  } },
  polygon: { keys: ["sides", "polygonRoof"], build: (e, t, n, o, r) => {
    const s = Math.round(nt(e, "sides", 6));
    if (s < 3 || s > 32)
      return;
    const i = r(Wt("polygon", { diameter: 2, height: n, sides: s }));
    if (!i)
      return;
    const a = Array.from({ length: s }, (b, S) => Math.sin(2 * Math.PI * S / s)), c = Array.from({ length: s }, (b, S) => -Math.cos(2 * Math.PI * S / s)), d = Math.max(...a) - Math.min(...a), x = Math.max(...c) - Math.min(...c);
    return { ...i, scale: [t / d, o / x, 1] };
  } },
  pyramid: { keys: ["sides", "topWidth", "topDepth"], build: (e, t, n, o, r) => {
    const s = Math.round(nt(e, "sides", 4)), i = Math.max(0, nt(e, "topWidth", 0)), a = Math.max(0, nt(e, "topDepth", 0));
    if (!(s < 3 || s > 32))
      return s === 4 && i === 0 && a === 0 ? r(Wt("pyramid", { width: t, depth: o, height: n })) : { node: Rm(t, o, n, s, i, a), mesh: !0 };
  } },
  roundRoof: { keys: [], build: (e, t, n, o) => ({ node: Lm(t, o, n, Math.max(12, Math.min(64, Math.round(nt(e, "segments", Mn))))), mesh: !0 }) },
  text: { keys: ["text", "font", "bevel"], build: (e, t, n, o, r) => {
    const s = typeof e.text == "string" ? e.text.replace(/[\u0000-\u001f]/g, " ").trim() : "";
    if (!s || [...s].length > 48)
      return;
    const i = String(e.font ?? "").toLowerCase(), a = /serif/.test(i) ? "serif" : /mono/.test(i) ? "mono" : /block/.test(i) && /^[A-Z0-9 .-]{1,24}$/i.test(s) ? "block" : "sans", c = Math.min(40, Math.max(3, o)), d = Math.min(8, Math.max(0.5, n)), x = Fc("text"), b = r(Bc({ ...x, text: s, font: a, values: { ...x.values, textHeight: c, textDepth: d } }));
    return b && { ...b, scale: [1, o / c, n / d] };
  } },
  wedge: { keys: [], build: (e, t, n, o, r) => r(Wt("wedge", { width: t, depth: o, height: n })) },
  // Layerling rounds the upright edges only (topBottomFillet rounds top and bottom, listed if set);
  // CrispCAD's rounded-box rounds every edge, so the body is built as a prism mesh of that outline.
  roundedBox: { keys: ["cornerFillet", "roundedBoxQuality"], build: (e, t, n, o) => ({ node: Pm(t, o, n, Math.min(Math.max(nt(e, "cornerFillet", 0), 0), t / 2, o / 2), Math.max(2, Math.min(32, Math.round(nt(e, "roundedBoxQuality", 8))))), mesh: !0 }) },
  slot: { keys: ["bevel"], build: (e, t, n, o, r) => t >= o ? r(Wt("capsule", { length: t, width: o, height: n, segments: 24 })) : void 0 }
};
function Pm(e, t, n, o, r) {
  const s = [], i = [[e / 2 - o, t / 2 - o, 0], [-e / 2 + o, t / 2 - o, 90], [-e / 2 + o, -t / 2 + o, 180], [e / 2 - o, -t / 2 + o, 270]];
  for (const [b, S, k] of i)
    for (let y = 0; y <= (o > 0 ? r : 0); y++) {
      const P = (k + 90 * y / r) * Math.PI / 180;
      s.push([b + o * Math.cos(P), S + o * Math.sin(P)]);
    }
  const a = [], c = s.length, d = -n / 2, x = n / 2;
  for (let b = 0; b < c; b++) {
    const [S, k] = s[b], [y, P] = s[(b + 1) % c];
    a.push(0, 0, x, S, k, x, y, P, x, 0, 0, d, y, P, d, S, k, d, S, k, d, y, P, d, y, P, x, S, k, d, y, P, x, S, k, x);
  }
  return { kind: "mesh", positions: a.map(Gn), indices: _o(a) };
}
function Rm(e, t, n, o, r, s) {
  const i = (S, k) => {
    if (o === 4)
      return [[-S, -k], [S, -k], [S, k], [-S, k]];
    const y = Array.from({ length: o }, (j, Z) => [Math.sin(2 * Math.PI * Z / o), -Math.cos(2 * Math.PI * Z / o)]), P = y.map((j) => j[0]), N = y.map((j) => j[1]), C = (Math.min(...P) + Math.max(...P)) / 2, _ = (Math.min(...N) + Math.max(...N)) / 2, F = (Math.max(...P) - Math.min(...P)) / 2 || 1, E = (Math.max(...N) - Math.min(...N)) / 2 || 1;
    return y.map(([j, Z]) => [(j - C) / F * S, (Z - _) / E * k]);
  }, a = i(e / 2, t / 2), c = -n / 2, d = n / 2, x = [], b = r > 1e-9 && s > 1e-9;
  for (let S = 0; S < o; S++) {
    const [k, y] = a[S], [P, N] = a[(S + 1) % o];
    x.push(0, 0, c, P, N, c, k, y, c);
  }
  if (b) {
    const S = i(r / 2, s / 2);
    for (let k = 0; k < o; k++) {
      const [y, P] = a[k], [N, C] = a[(k + 1) % o], [_, F] = S[k], [E, j] = S[(k + 1) % o];
      x.push(y, P, c, N, C, c, E, j, d, y, P, c, E, j, d, _, F, d), x.push(0, 0, d, _, F, d, E, j, d);
    }
  } else
    for (let S = 0; S < o; S++) {
      const [k, y] = a[S], [P, N] = a[(S + 1) % o];
      x.push(k, y, c, P, N, c, 0, 0, d);
    }
  return { kind: "mesh", positions: x.map(Gn), indices: _o(x) };
}
function Lm(e, t, n, o) {
  const r = Array.from({ length: o + 1 }, (y, P) => {
    const N = Math.PI * P / o;
    return [e / 2 * Math.cos(N), -n / 2 + n * Math.sin(N)];
  }), s = -t / 2, i = t / 2, a = 0, c = [], d = (y, P) => {
    for (let E = 0; E < o; E++) {
      const [j, Z] = r[E], [Q, H] = r[E + 1];
      P ? c.push(0, y, a, Q, y, H, j, y, Z) : c.push(0, y, a, j, y, Z, Q, y, H);
    }
    const [N, C] = r[o], [_, F] = r[0];
    P ? c.push(0, y, a, _, y, F, N, y, C) : c.push(0, y, a, N, y, C, _, y, F);
  };
  d(s, !1), d(i, !0);
  for (let y = 0; y < o; y++) {
    const [P, N] = r[y], [C, _] = r[y + 1];
    c.push(P, s, N, P, i, N, C, i, _, P, s, N, C, i, _, C, s, _);
  }
  const [x, b] = r[0], [S, k] = r[o];
  return c.push(S, s, k, x, i, b, x, s, b, S, s, k, S, i, k, x, i, b), { kind: "mesh", positions: c.map(Gn), indices: _o(c) };
}
function Fm(e, t) {
  const n = [];
  return e === "box" && nt(t, "radius") > 0 && n.push(p("rounded edges")), ["cylinder", "ellipse", "slot"].includes(e) && nt(t, "bevel") > 0 && n.push(p("bevelled edges")), e === "roundedBox" && nt(t, "topBottomFillet") > 0 && n.push(p("rounded top and bottom")), n;
}
function Ct(e, t, n, o = 1) {
  const r = e.get(t) ?? { count: 0, names: [] };
  r.count += o, r.names.length < 5 && n && !r.names.includes(n) && r.names.push(n), e.set(t, r);
}
function Bm(e, t) {
  const n = xr(xr(ks("x", nt(e, "rotationX")), ks("y", nt(e, "rotation"))), ks("z", nt(e, "rotationZ"))), o = t.scale, r = Math.abs(o[0] - o[1]) < 1e-9 && Math.abs(o[1] - o[2]) < 1e-9;
  let s = [nt(e, "width"), nt(e, "height"), nt(e, "depth")], i = !0;
  if (r)
    s = [s[0] * o[0], s[1] * o[0], s[2] * o[0]];
  else if (n.every((d) => Math.abs(d) < 1e-9 || Math.abs(Math.abs(d) - 1) < 1e-9)) {
    const d = Cl(n).map(Math.abs), x = No(d, o);
    s = [s[0] * x[0], s[1] * x[1], s[2] * x[2]];
  } else
    i = !1;
  const a = [nt(e, "x") * o[0], (nt(e, "elevation") + nt(e, "height") / 2) * o[1], nt(e, "z") * o[2]];
  return { centre: Al(t.origin, No(t.R, a)), R: xr(t.R, n), size: s, scaled: !r || Math.abs(o[0] - 1) > 1e-9, ok: i };
}
function tc(e, t, n = [1, 1, 1], o = El) {
  const r = Hs(xr(xr(xr(Gs, t), Cl(Gs)), o));
  return { position: Om(e).map(Gn), rotation: r.map(Gn), scale: n.map((s) => Gn(s)) };
}
function zm(e) {
  if (e.length < 16)
    return;
  const t = new TextDecoder().decode(e.subarray(0, 8));
  if (t !== "LYLMSH1\0" && t !== "SKFMSH1\0")
    return;
  const n = new DataView(e.buffer, e.byteOffset, e.byteLength), o = n.getUint32(8, !0), r = n.getUint32(12, !0);
  if (o % 9 || o === 0 || r !== 0 && r !== o || e.length !== 16 + 8 * (o + r))
    return;
  const s = new Array(o);
  for (let i = 0; i < o; i++) {
    const a = n.getFloat64(16 + 8 * i, !0);
    if (!Number.isFinite(a) || Math.abs(a) > 1e7)
      return;
    s[i] = a;
  }
  return s;
}
function Ol(e) {
  const t = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (let o = 0; o < e.length; o += 3)
    for (let r = 0; r < 3; r++)
      t[r] = Math.min(t[r], e[o + r]), n[r] = Math.max(n[r], e[o + r]);
  return { min: t, max: n };
}
function Um(e, t) {
  const n = Ol(e), o = n.min.map((a, c) => (a + n.max[c]) / 2), r = n.min.map((a, c) => n.max[c] - a), s = [t[0], t[2], t[1]], i = r.map((a, c) => a > 1e-12 ? s[c] / a : 1);
  return e.map((a, c) => Gn((a - o[c % 3]) * i[c % 3]));
}
const _o = (e) => Array.from({ length: e.length / 3 }, (t, n) => n);
function Vm(e, t) {
  const n = t.importedMesh, o = t.definition, r = typeof n?.meshAssetId == "string" ? n.meshAssetId : void 0, s = typeof n?.sourceAssetId == "string" ? n.sourceAssetId : void 0;
  if (s) {
    const i = e.project.assets.get(s), a = String(i.sourceFormat ?? i.path.split(".").pop() ?? "").toLowerCase(), c = e.project.asset(s);
    if (["stl", "obj", "3mf"].includes(a)) {
      let d;
      try {
        a === "stl" ? d = bl(c).positions : d = (vl(`source.${a}`, c) ?? []).flatMap((x) => x.positions);
      } catch {
        if (!r)
          return { reason: p`${a.toUpperCase()} source that cannot be read` };
        d = [];
      }
      if (d.length) {
        const x = [nt(n, "baseWidth", NaN), nt(n, "baseDepth", NaN), nt(n, "baseHeight", NaN)], b = Ol(d), S = b.min.map((y, P) => b.max[P] - y), k = (y) => x.every((P, N) => !Number.isFinite(P) || Math.abs(P - y[N]) <= 1e-3 * Math.max(1, P));
        if (!k(S) && k([S[0], S[2], S[1]]))
          for (let y = 0; y < d.length; y += 3) {
            const P = d[y + 1];
            d[y + 1] = -d[y + 2], d[y + 2] = P;
          }
        return { positions: d };
      }
    } else if (!r)
      return { reason: p`${a.toUpperCase() || "?"} source (import it on its own)` };
  }
  if (r) {
    const i = zm(e.project.asset(r));
    if (!i)
      return { reason: p("mesh asset in an unknown layout") };
    const a = new Array(i.length);
    for (let c = 0; c < i.length; c += 3)
      a[c] = i[c], a[c + 1] = -i[c + 2], a[c + 2] = i[c + 1];
    return { positions: a };
  }
  return { reason: p`${String(o.kind)} without geometry` };
}
function ho(e, t) {
  const n = ke();
  return e.fragment.nodes[n] = { ...t, id: n }, n;
}
function Jm(e) {
  return (t) => {
    if (!e.generated)
      return;
    const n = e.generated(t, t.preset), o = n.nodes[n.roots[0]];
    if (n.roots.length !== 1 || !o)
      return;
    const { id: r, name: s, color: i, transform: a, ...c } = o;
    return { node: c, version: n.version, preset: !0 };
  };
}
function nc(e, t, n, o) {
  for (const [r, s] of Object.entries(t))
    Tm.has(r) || o.includes(r) || r.startsWith("grouped") || r === "groupOperation" || r === "multicolor" || Il(s) || Ct(e.simplified, p`setting ${r}`, n);
}
function Ws(e, t, n, o, r) {
  const s = e.project.nodes.get(t), i = s.definition, a = String(i.kind), c = Nm(i, a), d = Bm(i, n), x = Dm(i), b = i.hole === !0 ? { role: "hole" } : {};
  i.locked === !0 && Ct(e.simplified, p("lock"), c), i.hidden === !0 && o && Ct(e.simplified, p("hidden state of a group member"), c);
  const S = e.project.features.some((E) => E.outputObjectId === i.id && !["group", "boolean-subtraction", "boolean-intersection", "boolean-union"].includes(String(E.type))), k = s.children.length > 0, y = (E) => {
    const j = Vm(e, s);
    if ("reason" in j)
      return Ct(e.skipped, E ?? j.reason, c), [];
    if (!d.ok)
      return Ct(e.skipped, p("turned member of a group resized out of proportion"), c), [];
    if (e.coordinates += j.positions.length, e.coordinates > e.limits.maxMeshCoordinates)
      throw new Kt(p`The meshes in the .lyl file have more than ${e.limits.maxMeshCoordinates / 3} vertices.`);
    const Z = Um(j.positions, d.size);
    return e.meshes++, E && Ct(e.simplified, E, c), [ho(e, { kind: "mesh", positions: Z, indices: _o(Z), name: c, color: x, ...b, transform: tc(d.centre, d.R) })];
  };
  if (k) {
    const E = String(i.groupOperation ?? "group"), j = e.project.groups.find((ce) => ce.objectId === i.id || ce.nodeId === t), Z = String(j?.operation ?? ""), Q = { origin: Al(d.centre, No(d.R, [0, -d.size[1] / 2, 0])), R: d.R, scale: [1, 1, 1].map((ce, ue) => {
      const u = nt(i, ["groupedBaseWidth", "groupedBaseHeight", "groupedBaseDepth"][ue], NaN), m = [nt(i, "width"), nt(i, "height"), nt(i, "depth")][ue];
      return Number.isFinite(u) && u > 1e-12 ? d.size[ue] / u : d.size[ue] / Math.max(m, 1e-12);
    }) };
    if (E === "bundle" && !o) {
      if (S)
        return y(p("bundle with a baked edge treatment, kept as a mesh"));
      const ce = ke(), ue = [];
      e.groupsOut.push({ id: ce, name: c, members: ue, ...r ? { parent: r } : {} }), e.bundles++;
      for (const u of s.children)
        ue.push(...Ws(e, u, Q, !1, ce));
      return i.hidden === !0 && e.suppressed.push(...ue), [];
    }
    const H = E === "intersect" || E === "intersection" || Z === "boolean-intersection";
    if (S || !(E === "group" || E === "bundle" || H))
      return y(S ? p("group with a baked edge treatment, kept as a mesh") : p`group operation ${E}, kept as a mesh`);
    const X = { nodes: new Set(Object.keys(e.fragment.nodes)), skipped: structuredClone([...e.skipped]), simplified: structuredClone([...e.simplified]), counts: [e.editable, e.meshes, e.groups, e.coordinates] }, ne = s.children.flatMap((ce) => Ws(e, ce, Q, !0));
    if (ne.length !== s.children.length || E === "bundle" && s.children.some((ce) => e.project.nodes.get(ce).definition.hole === !0)) {
      for (const ce of Object.keys(e.fragment.nodes))
        X.nodes.has(ce) || delete e.fragment.nodes[ce];
      e.skipped.clear();
      for (const [ce, ue] of X.skipped)
        e.skipped.set(ce, ue);
      e.simplified.clear();
      for (const [ce, ue] of X.simplified)
        e.simplified.set(ce, ue);
      return [e.editable, e.meshes, e.groups, e.coordinates] = X.counts, y(p("group with parts that cannot be rebuilt, kept as a mesh"));
    }
    e.groups++;
    const te = ne.some((ce) => e.fragment.nodes[ce].role === "hole");
    if (H)
      return [ho(e, { kind: "boolean", operation: "intersect", inputs: ne, name: c, color: x, ...b, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
    if (E === "bundle")
      for (const ce of ne)
        delete e.fragment.nodes[ce].role;
    return [ho(e, { kind: "boolean", operation: "union", inputs: ne, ...te ? { useHoleRoles: !0 } : {}, name: c, color: x, ...b, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
  }
  if (s.importedMesh && (s.importedMesh.sourceAssetId || s.importedMesh.meshAssetId) || a === "mesh")
    return nc(e, i, c, []), y(S ? p("baked edge treatment, kept as a mesh") : void 0);
  const P = _m[a];
  if (!P)
    return Ct(e.skipped, p`shape ${a}`, c), [];
  if (!d.ok)
    return Ct(e.skipped, p("turned member of a group resized out of proportion"), c), [];
  const [N, C, _] = d.size;
  if (!(N > 0 && C > 0 && _ > 0))
    return Ct(e.skipped, p`${a} without size`, c), [];
  let F;
  try {
    F = P.build(i, N, C, _, Jm(e));
  } catch {
    F = void 0;
  }
  if (!F)
    return Ct(e.skipped, e.generated ? p`shape ${a} with these settings` : p`shape ${a} (no shape generator in this host)`, c), [];
  nc(e, i, c, P.keys);
  for (const E of Fm(a, i))
    Ct(e.simplified, `${a}: ${E}`, c);
  return F.version && (e.version = Math.max(e.version, F.version)), F.mesh ? (e.meshes++, e.coordinates += F.node.positions.length) : e.editable++, [ho(e, { ...F.node, name: c, color: x, ...b, transform: tc(d.centre, d.R, F.scale ?? [1, 1, 1], F.local) })];
}
function Vp(e, t, n = {}) {
  const o = n.limits ?? Sl, r = Im(t, o), s = (r.name || e.replace(/^.*[\\/]/, "").replace(/\.(lyl|skf)$/i, "") || "Layerling").slice(0, 150), i = Vr(s), a = { project: r, limits: o, ...n.generated ? { generated: n.generated } : {}, fragment: i, skipped: /* @__PURE__ */ new Map(), simplified: /* @__PURE__ */ new Map(), coordinates: 0, editable: 0, meshes: 0, groups: 0, bundles: 0, version: 7, groupsOut: [], suppressed: [] };
  for (const b of r.roots) {
    const S = Ws(a, b, jm, !1);
    i.roots.push(...S), r.nodes.get(b).definition.hidden === !0 && a.suppressed.push(...S);
  }
  for (const b of a.groupsOut)
    for (const S of b.members)
      i.roots.includes(S) || i.roots.push(S);
  const c = a.groupsOut.filter((b) => b.members.length || a.groupsOut.some((S) => S.parent === b.id));
  (c.length || a.suppressed.length) && (a.version = Math.max(a.version, 50), i.assembly = { version: 1, ...c.length ? { groups: c.map((b) => ({ id: b.id, name: b.name, members: b.members, ...b.parent ? { parent: b.parent } : {} })) } : {}, ...a.suppressed.length ? { suppressed: [...a.suppressed] } : {} }), i.version = a.version, r.states > 1 && Ct(a.skipped, p("undo states"), "", r.states - 1), r.sketches && Ct(a.skipped, p("sketch records"), "", r.sketches), r.exactCad && Ct(a.skipped, p("exact B-rep records"), "", r.exactCad), r.attachments && Ct(a.skipped, p("attachments"), "", r.attachments), r.workplanes && Ct(a.skipped, p("offset workplanes"), "", r.workplanes);
  const d = r.editor ?? {};
  for (const b of ["tapeMeasurements", "savedViews", "cornerRulers", "notes"])
    Il(d[b]) || Ct(a.skipped, p`editor state ${b}`, "");
  if (!i.roots.length)
    throw new Kt(p("The .lyl file holds no object CrispCAD can import."));
  const x = (b) => [...b].map(([S, k]) => ({ kind: S, count: k.count, names: k.names }));
  return { fragment: i, report: { project: s, formatVersion: r.formatVersion, ...r.createdWithVersion ? { createdWithVersion: r.createdWithVersion } : {}, bodies: i.roots.length, editable: a.editable, meshes: a.meshes, groups: a.groups, bundles: a.bundles, suppressed: a.suppressed.length, skipped: x(a.skipped), simplified: x(a.simplified) } };
}
function Jp(e) {
  const t = [p`Imported ${e.project} (layerling format ${e.formatVersion}): ${e.bodies} bodies; ${e.editable} editable shapes, ${e.meshes} meshes, ${e.groups} groups rebuilt from their parts, ${e.bundles} bundles as assembly groups.`];
  e.suppressed && t.push(p`${e.suppressed} hidden bodies imported suppressed.`);
  const n = (o) => `${o.kind} (${o.count})${o.names.length ? ": " + o.names.join(", ") : ""}`;
  return e.skipped.length && t.push(p("Not carried over:"), ...e.skipped.map((o) => "  " + n(o))), e.simplified.length && t.push(p("Carried over, but without:"), ...e.simplified.map((o) => "  " + n(o))), t.join(`
`);
}
const pi = "https://library.ldraw.org", gi = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" }, jl = "Not affiliated with or endorsed by LDraw.org. LEGO® and Technic are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this project. LDraw™ is a trademark of the Estate of James Jessiman.", yi = "The LDraw files were combined and converted to a triangle mesh in millimetres (1 LDU = 0.4 mm, Z up) by CrispCAD; vertices were welded, T-junctions split and open loops capped so that each part is a closed solid where possible.", Km = ["parts/s/", "parts/", "p/48/", "p/8/", "p/", "models/"], rc = (e) => {
  const t = Km.findIndex((n) => e.startsWith(n));
  return t === 1 ? 0 : t === 0 ? 1 : t < 0 ? 9 : t;
}, qm = (e) => Object.keys(gi).filter((t) => e?.includes(t)), $n = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
function oc(e) {
  const t = e.filter((i) => i.source === "library").sort((i, a) => rc(i.rel) - rc(a.rel) || i.rel.localeCompare(a.rel)).map((i) => ({
    rel: i.rel,
    title: $n(i.header.title),
    author: $n(i.header.author ?? "unknown"),
    editors: i.header.editors.map($n),
    license: $n(i.header.license ?? "see CAreadme.txt"),
    licenses: qm(i.header.license),
    url: `${pi}/library/${/^Unofficial_/i.test(i.header.org ?? "") ? "unofficial" : "official"}/${i.rel}`
  })), n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const a = /^(.*?)\s*\[([^\]]+)\]$/.exec(i.author);
    a && a[1] && n.set(a[2].toLowerCase(), i.author);
  }
  for (const i of t)
    i.editors = [...new Set(i.editors.map((a) => n.get(a.toLowerCase()) ?? a))].filter((a) => a !== i.author);
  const o = e.filter((i) => i.source === "local").map((i) => ({ name: i.name, title: $n(i.header.title), author: i.header.author ? $n(i.header.author) : null, license: i.header.license ? $n(i.header.license) : null })), r = [...new Set(t.flatMap((i) => [i.author, ...i.editors]))].sort((i, a) => i.localeCompare(a)), s = [...new Set(t.flatMap((i) => i.licenses))];
  return { library: t, local: o, authors: r, licenses: s, unlicensed: t.filter((i) => !i.licenses.includes("CC BY 4.0")).map((i) => i.rel) };
}
function Ym(e, { title: t, libraryDate: n = "" }) {
  const o = [`Credits and licences for: ${t}`, ""];
  if (e.library.length) {
    o.push(`This 3D model is an adaptation of ${e.library.length} files of the LDraw.org Parts Library`, `(${pi}${n ? `, library update ${n}` : ""}), made with CrispCAD.`, "", `Changes: ${yi}`, "", "The source files are licensed as stated on each file below:", ...e.licenses.map((r) => `  ${r}: ${gi[r]}`), "  (CC BY 2.0 and CC BY 4.0: parts of the file are under either licence, see CAreadme.txt in the library)", "", `Authors: ${e.authors.join(", ")}`, "", "Files used (path - title - author [later edits] - licence - source):");
    for (const r of e.library)
      o.push(`  ${r.rel} - ${r.title} - ${r.author}${r.editors.length ? ` [edits: ${r.editors.join(", ")}]` : ""} - ${r.license} - ${r.url}`);
    o.push("");
  }
  if (e.local.length) {
    o.push("Files of the model itself (not from the LDraw library; a licence is what the file states):");
    for (const r of e.local)
      o.push(`  ${r.name}${r.title ? ` - ${r.title}` : ""}${r.author ? ` - ${r.author}` : ""}${r.license ? ` - ${r.license}` : ""}`);
    o.push("");
  }
  return o.push(jl, ""), o.join(`
`);
}
function vs(e, t, n = ", ") {
  let o = "";
  for (let r = 0; r < e.length; r++) {
    const s = e.length - r, i = ` and ${s} more`, a = (o ? o + n : "") + e[r];
    if (a.length + (s > 1 ? ` and ${s - 1} more`.length : 0) > t)
      return o ? o + i : e[0].slice(0, Math.max(0, t - i.length)) + i;
    o = a;
  }
  return o;
}
const Gm = (e = /* @__PURE__ */ new Date()) => e.toISOString().slice(0, 10);
function Wm(e, t, n, o) {
  if (!e.library.length || e.unlicensed.length)
    return null;
  const r = e.library.find((C) => C.rel === t.rel) ?? e.library[0], s = n(r.rel);
  if (!s)
    return null;
  const i = new TextEncoder().encode(s), a = $n(t.title || r.title || r.rel).slice(0, 200) || r.rel, c = o.libraryDate ? `library update ${o.libraryDate}` : "LDraw.org Parts Library", d = e.licenses.includes("CC BY 2.0"), x = `"${a}" (${r.rel}) adapted from ${e.library.length} file${e.library.length === 1 ? "" : "s"} of the LDraw.org Parts Library (${pi}, ${c}). Licensed under CC BY 4.0 (${gi["CC BY 4.0"]})${d ? "; some files also under CC BY 2.0 (see CAreadme.txt)" : ""}. Authors: `, b = ". Files: ", S = `. ${jl}`, k = 4e3 - x.length - b.length - S.length, y = vs(e.authors, Math.floor(k * 0.6)), P = vs(e.library.map((C) => C.rel), k - y.length);
  return {
    id: `ldraw-${r.rel.replace(/\.dat$/i, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`.replace(/-+$/, "").slice(0, 96),
    version: $n(o.libraryDate ? `LDraw.org Parts Library ${o.libraryDate}` : "LDraw.org Parts Library").slice(0, 96),
    title: a,
    author: vs(e.authors, 1e3) || "unknown",
    sourceUrl: r.url,
    licence: {
      spdx: "CC-BY-4.0",
      scope: "asset",
      attribution: x + y + b + P + S,
      evidenceUrl: r.url,
      capturedOn: o.date,
      review: "accepted",
      reviewer: "CrispCAD LDraw import licence gate: every library file used carries a !LICENSE line naming CC BY 4.0"
    },
    // The original is the main library file exactly as it was read.
    original: { url: r.url, format: "ldraw", sha256: ni(i), bytes: i.length },
    derivatives: [],
    modificationNotes: yi,
    conversion: { sourceUnits: "ldu", unitAssumption: "1 LDU = 0.4 mm (LDraw convention).", sourceUpAxis: "-Y", toMillimetresZUp: [0.4, 0, 0, 0, 0, 0, -0.4, 0, 0, 0.4, 0, 0, 0, 0, 0, 1] }
  };
}
function Xm(e) {
  const t = [...e.matchAll(/\bCC0\b(?:[ -]?1\.0)?|\bCC[ -]BY(?:[ -](?:NC|ND|SA))*[ -]\d\.\d\b/gi)].map((n) => n[0]);
  return t.length ? t : /^redistributable under ccal version 2\.0\b/i.test(e) ? ["CC BY 2.0"] : [e.replace(/\s*:\s*see \S+\s*$/i, "")];
}
const sc = (e) => Number(e.noDerivatives) * 4 + Number(e.nonCommercial) * 2 + Number(e.shareAlike);
function Hm(e, t) {
  const n = e.header.license?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!n)
    return { kind: "none" };
  const o = n.length > 120 ? n.slice(0, 119) + "…" : n;
  if (/\bnot\s+redistributable\b|\ball rights reserved\b|\bno redistribution\b/i.test(n))
    throw new _t(p`${t}: its licence line says “${o}”, so it must not be passed on, and CrispCAD does not import it. Ask its author for another licence, or use another part.`);
  const r = Xm(n), s = r.map(Hf);
  if (e.source === "library" && /^(?!Unofficial_)/i.test(e.header.org ?? "Unofficial_") && s.every((c) => c && /^CC-BY-[24]\.0$/.test(c.id)) && s.some((c) => c.id === "CC-BY-4.0"))
    return { kind: "official" };
  const a = r.map((c, d) => ({ id: s[d] ? c : o, terms: s[d] })).sort((c, d) => (d.terms ? sc(d.terms) : 9) - (c.terms ? sc(c.terms) : 9))[0];
  return { kind: "stated", terms: ti(a.id, t, { nonCommercial: !0 }) };
}
function Zm(e, t) {
  const n = /* @__PURE__ */ new Map(), o = [];
  for (const { name: r, title: s, origin: i } of e) {
    const a = Hm(i, s);
    n.set(r, a), a.kind === "stated" && a.terms.nonCommercial && o.push(`${s} (${a.terms.id})`);
  }
  if (o.length && !t.nonCommercial) {
    const r = [...new Set(o)];
    throw new Xs(r.length > 20 ? [...r.slice(0, 20), p`${r.length - 20} more`] : r, "import");
  }
  return n;
}
const Qm = Object.freeze({ maxModelBytes: 16 * 1048576, maxFiles: 6e3, maxFileBytes: 8 * 1048576, maxTotalBytes: 128 * 1048576, maxTriangles: 15e5, maxParts: 3e3 }), Kp = Object.freeze({ maxModelBytes: 4 * 1048576, maxFiles: 2e3, maxFileBytes: 4 * 1048576, maxTotalBytes: 32 * 1048576, maxTriangles: 4e5, maxParts: 600 });
class ic extends _t {
  constructor(n, o) {
    const r = n.slice(0, 12).join(", ") + (n.length > 12 ? ", …" : "");
    super(o ? p`The LDraw library and the model do not have ${n.length} needed files: ${r}. Nothing was imported.` : p`The model needs LDraw library files (${r}), and no LDraw library is chosen. Nothing was imported.`);
    Fe(this, "missing");
    Fe(this, "hadLibrary");
    this.missing = n, this.hadLibrary = o, this.name = "LdrawMissingError";
  }
}
const ac = /* @__PURE__ */ new WeakMap();
async function ep(e) {
  if (!e)
    return /* @__PURE__ */ new Map();
  let t = ac.get(e);
  return t || ac.set(e, t = e.has("ldconfig.ldr") ? ed(await e.read("ldconfig.ldr")) : /* @__PURE__ */ new Map()), t;
}
const Nr = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/^[~_=|]+/, "").replace(/\s+/g, " ").trim(), Ss = (e) => {
  const t = Math.round(e * 1e4) / 1e4;
  return t === 0 ? 0 : t;
};
function tp(e) {
  const t = e.trim().replace(/\.dat$/i, "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t))
    throw new _t(p`${e.slice(0, 80)} is not an LDraw part number (for example 3001 or 3062b).`);
  return `${t}.dat`;
}
async function qp(e, t, n, o = 256) {
  const r = /^\s*0\s+FILE\s/m.test(t) ? Ds(t) : null, s = new Set(r ? r.files.keys() : [En(e)]), i = [], a = /* @__PURE__ */ new Set(), c = Lr(t.split(/\r?\n/));
  for (; c.length; ) {
    const d = c.pop(), x = En(d);
    if (s.has(x) || a.has(x))
      continue;
    a.add(x);
    const b = await n(d);
    if (b === null)
      continue;
    if (i.length >= o)
      throw new _t(p`The model uses more than ${o} files beside it.`);
    const S = /^\s*0\s+FILE\s/m.test(b) ? Ds(b) : null, k = S ? S.files.get(S.main) : b;
    if (i.push(`0 FILE ${x}
${k}
0 NOFILE`), c.push(...Lr(k.split(/\r?\n/))), S)
      for (const [y, P] of S.files)
        y !== S.main && !s.has(y) && !a.has(y) && (a.add(y), i.push(`0 FILE ${y}
${P}
0 NOFILE`), c.push(...Lr(P.split(/\r?\n/))));
  }
  return i.length ? [r ? t : `0 FILE ${En(e)}
${t}
0 NOFILE`, ...i].join(`
`) : t;
}
const np = 5e-3, dr = "__root__";
async function Yp(e, t, n = {}) {
  const o = n.limits ?? Qm, r = new Map([...n.local ?? []].map(([q, le]) => [En(q), le])), s = n.colour ?? ("part" in t ? "71" : "16");
  if (!/^(?:\d{1,5}|0x2[0-9A-Fa-f]{6})$/.test(s))
    throw new _t(p`${s} is not an LDraw colour code.`);
  if (n.at && !n.at.every((q) => Number.isFinite(q) && Math.abs(q) <= 1e5))
    throw new _t(p("The position needs three numbers in millimetres."));
  let i, a;
  if ("part" in t) {
    if (a = tp(t.part), i = a.replace(/\.dat$/, ""), !e)
      throw new ic([a], !1);
    if (!e.has("parts/" + a))
      throw new _t(p`Part ${i} is not in the LDraw library (${e.label}).`);
  } else {
    if (new TextEncoder().encode(t.text).length > o.maxModelBytes)
      throw new _t(p`The LDraw model is larger than ${Math.floor(o.maxModelBytes / 1048576)} MiB.`);
    if (t.text.includes("\0") || !/^\s*[0-5]\s/m.test(t.text))
      throw new _t(p("This is not an LDraw file: no line starts with an LDraw line type (0 to 5)."));
    i = Nr(t.name.replace(/^.*[\\/]/, "").replace(/\.(ldr|mpd|dat)$/i, "")) || "LDraw", a = dr;
    const q = /^\s*0\s+FILE\s/m.test(t.text) ? Ds(t.text) : null;
    if (q)
      for (const [le, pe] of q.files)
        r.set(le, pe);
    r.set(dr, q ? q.files.get(q.main) : t.text);
  }
  const c = [`1 ${s} 0 0 0 1 0 0 0 1 0 0 0 1 ${a}`], d = new Zf(e, { local: r, ...n.loadLocal ? { loadLocal: n.loadLocal } : {}, limits: o });
  await d.prefetch(c);
  const x = { uncertified: 0, missing: /* @__PURE__ */ new Set(), names: /* @__PURE__ */ new Map([[0, i]]), instances: 0, placements: /* @__PURE__ */ new Map(), containers: /* @__PURE__ */ new Map(), steps: /* @__PURE__ */ new Map() }, b = Qf(d, c, x, o);
  if (x.missing.size)
    throw new ic([...x.missing], !!e);
  const S = (q) => {
    const le = d.origin.get(q)?.header, pe = Nr(le?.title ?? ""), ve = q === dr ? i : q;
    return pe && pe !== ve ? `${pe} (${ve})` : ve;
  }, k = Zm([...d.origin].map(([q, le]) => ({ name: q, title: S(q), origin: le })), { nonCommercial: n.nonCommercial });
  if (!b.length)
    throw new _t(p("The LDraw model has no surfaces."));
  const y = sd(b), P = Ns(y), N = n.at ?? [0, 0, 0], C = [N[0] - (P.min[0] + P.max[0]) / 2, N[1] - (P.min[1] + P.max[1]) / 2, N[2] - P.min[2]];
  for (const { v: q } of y)
    for (let le = 0; le < 9; le++)
      q[le] += C[le % 3];
  const _ = id(y, { names: x.names, base: i, placements: x.placements, shift: C }).filter((q) => q.mesh.faces.length), F = await ep(e);
  if (!_.length)
    throw new _t(p("The LDraw model has no surfaces."));
  const E = (q) => [...q].filter((le) => le !== dr).flatMap((le) => {
    const pe = d.origin.get(le);
    return pe ? [{ name: le, ...pe }] : [];
  }), j = n.date ?? Gm(), Z = e?.date, Q = new Map([...d.origin.values()].filter((q) => q.source === "library").map((q) => [q.rel, q.text])), H = /* @__PURE__ */ new Map(), W = Vr(i), X = { version: 1, records: [] }, ne = (q) => Nr(d.origin.get(En(q.instance ? q.name : a))?.header.title ?? ""), ae = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map();
  for (const [q, le] of x.names)
    q && ae.add(En(le));
  const ce = (q, le) => {
    let pe = H.get(q);
    if (pe)
      return pe;
    const ve = le();
    return ve ? (pe = ke(), H.set(q, pe), X.records.push({ ...ve, id: pe }), pe) : null;
  }, ue = (q) => {
    const le = q.instance ? En(q.name) : a, pe = q.instance ? x.containers.get(q.instance) ?? [] : [], ve = [q.instance ? le : "", ...pe].join(`
`), Ie = te.get(ve);
    if (Ie)
      return Ie;
    const L = [.../* @__PURE__ */ new Set([...d.closure(le, q.instance ? void 0 : ae), ...pe])], R = (ye) => k.get(ye), z = [], de = oc(E(L.filter((ye) => R(ye)?.kind === "official"))), U = d.origin.get(le);
    if (de.library.length) {
      const ye = R(le)?.kind === "official", ge = ce(`official
${ye ? le : ""}
${de.library.map((xe) => xe.rel).join(`
`)}`, () => {
        const xe = Wm(de, { title: ye ? ne(q) || i : "", ...ye ? { rel: U.rel } : {} }, (De) => Q.get(De), { date: j, ...Z ? { libraryDate: Z } : {} });
        return xe && { asset: xe, selectedFile: { ...xe.original }, modificationNotes: xe.modificationNotes };
      });
      ge && z.push(ge);
    }
    const fe = /* @__PURE__ */ new Map();
    for (const ye of L) {
      const ge = R(ye);
      if (ge?.kind === "stated") {
        const xe = fe.get(ge.terms.id);
        xe ? xe.push(ye) : fe.set(ge.terms.id, [ye]);
      }
    }
    for (const [ye, ge] of fe)
      z.push(ce(`${ye}
${ge.slice().sort().join(`
`)}`, () => {
        const xe = d.origin.get(ge[0]), De = [...new Set(ge.map((_e) => Nr(d.origin.get(_e).header.author ?? "")).filter(Boolean))], Ae = k.get(ge[0]);
        return Cc({ title: ge.length > 1 ? `${S(ge[0])} and ${ge.length - 1} more files` : S(ge[0]), author: De.join("; "), licence: Ae.terms }, { bytes: new TextEncoder().encode(xe.text), format: "ldraw" }, `${yi} Files: ${ge.map((_e) => _e === dr ? i : _e).join(", ")}`, /* @__PURE__ */ new Date(`${j}T00:00:00Z`));
      }));
    return te.set(ve, z), z;
  }, u = /* @__PURE__ */ new Set(), m = [], f = /* @__PURE__ */ new Map(), l = {}, w = [], M = (q, le, pe, ve) => {
    let Ie = le.slice(0, 150) || i;
    for (let ge = 2; u.has(Ie); ge++)
      Ie = `${le.slice(0, 140)} ${ge}`;
    u.add(Ie);
    const L = [], R = [];
    for (const { mesh: ge } of q) {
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
    const U = z.map((ge, xe) => Ss((ge + de[xe]) / 2)), fe = ke(), ye = [...new Set(q.flatMap(ue))];
    if (W.nodes[fe] = {
      id: fe,
      kind: "mesh",
      name: Ie,
      color: `#${Go(F, pe).hex.toLowerCase()}`,
      transform: { ...ct(), position: U },
      positions: L.flatMap((ge) => ge.map((xe, De) => Ss(xe - U[De]))),
      indices: R,
      ...ve ? { surface: !0 } : {},
      ...ve || n.reference ? { reference: !0 } : {},
      ...ye.length ? { provenance: ye } : {}
    }, W.roots.push(fe), q.length === 1 && n.split !== "colour") {
      const ge = q[0];
      f.set(ge.instance, fe);
      const xe = ge.instance ? En(ge.name).replace(/\.dat$/, "") : "", De = Go(F, pe), Ae = ne(ge);
      xe && td.test(xe) && nd.test(pe) && (l[fe] = { part: xe, colour: pe, colourName: De.name.slice(0, 64), ...Ae ? { title: Ae.slice(0, 160) } : {} });
    }
    if (!ve) {
      const ge = (_e) => +q.reduce((Ve, qe) => Ve + _e(qe), 0).toFixed(2), xe = q.reduce((_e, Ve) => _e + Ve.report.volume, 0), De = q.reduce((_e, Ve) => _e + Ve.doubled * Ve.report.volume, 0) / xe, Ae = { name: Ie, closedSide: q.some((_e) => _e.visible.count > 0 || (_e.repair?.look.unfinished ?? 0) > ad), closedMm2: ge((_e) => _e.visible.areaMm2), hiddenMm2: ge((_e) => _e.repair?.unseenMm2 ?? 0), sheetsMm2: ge((_e) => _e.repair?.sheets.areaMm2 ?? 0), countedTwice: De >= np ? +(De * 100).toFixed(1) : 0 };
      (Ae.closedSide || Ae.hiddenMm2 >= 1 || Ae.sheetsMm2 || Ae.countedTwice) && w.push(Ae);
    }
    ve && (m.push({ name: Ie, openEdges: q.reduce((ge, xe) => ge + xe.report.boundaryEdges + xe.report.nonManifoldEdges, 0), reason: q[0].reason ?? "unclosed" }), W.version = 30);
  }, T = (q) => q.report.watertight && zc({ ...q.mesh, verts: q.mesh.verts.map((le) => le.map(Ss)) }).watertight, K = (q) => {
    const le = ne(q), pe = q.instance ? q.name.replace(/^.*[\\/]/, "").replace(/\.(dat|ldr)$/i, "") : "";
    return le && pe ? `${le} (${pe})` : pe || i;
  };
  if (n.split === "colour") {
    const q = /* @__PURE__ */ new Map();
    for (const le of _)
      if (T(le)) {
        const pe = q.get(le.colour);
        pe ? pe.push(le) : q.set(le.colour, [le]);
      }
    for (const [le, pe] of q)
      M(pe, `${i} ${Go(F, le).name.replace(/_/g, " ")}`, le, !1);
    for (const le of _)
      T(le) || M([le], K(le), le.colour, !0);
  } else
    for (const q of _)
      M([q], K(q), q.colour, !T(q));
  const B = n.split === "colour" ? null : op(x.steps, f, W.roots, (q) => d.get(q) ?? [], d, (q) => Nr(d.origin.get(q)?.header.title ?? "") || q.replace(/\.(ldr|dat|mpd)$/i, ""), a);
  if (B && (!("part" in t) && B.steps.length || Object.keys(l).length)) {
    const q = "part" in t ? [] : B.steps, le = q.some((pe) => pe.view !== void 0);
    W.instructions = { version: 1, steps: q, ...B.subassemblies.length && !("part" in t) ? { subassemblies: B.subassemblies } : {}, ...Object.keys(l).length ? { parts: l } : {} }, W.version = Math.max(W.version, le ? wc : xc);
  }
  if (X.records.length) {
    W.provenance = X;
    const q = X.records.some((le) => le.asset.licence.review === "declared");
    W.version = Math.max(W.version, q ? Jr : 5);
  }
  const Y = d.origin.get(dr), V = oc([...E(d.origin.keys()), ...Y?.header.license ? [{ name: i, ...Y }] : []]), re = {
    title: i,
    bodies: W.roots.length,
    parts: x.instances,
    triangles: _.reduce((q, le) => q + le.mesh.faces.length, 0),
    sizeMm: P.size.map((q) => +q.toFixed(2)),
    holesCapped: _.reduce((q, le) => q + le.holes.capped, 0),
    surfaces: m,
    approximate: w,
    multicoloured: _.filter((q) => new Set(q.mesh.faces.map((le) => le[3])).size > 1).length,
    uncertifiedFaces: x.uncertified,
    ...e ? { library: e.label } : {},
    filesRead: d.fetched,
    credits: {
      files: V.library.length,
      authors: V.authors,
      licences: V.licenses,
      unlicensed: [...k].filter(([q, le]) => le.kind === "none" && d.origin.get(q).source === "library").map(([q]) => d.origin.get(q).rel),
      own: V.local.filter((q) => k.get(q.name)?.kind === "none").map((q) => q.name),
      stated: [...k].flatMap(([q, le]) => le.kind === "stated" ? [{ name: S(q), licence: le.terms.id }] : [])
    },
    steps: B && !("part" in t) ? B.fileSteps : 0,
    subassemblies: B && !("part" in t) ? B.subassemblies.length : 0
  };
  return { fragment: W, report: re, creditsText: Ym(V, { title: i, ...Z ? { libraryDate: Z } : {} }) };
}
function rp(e) {
  let t = 0, n = !1;
  for (const o of e)
    od(o) ? (n && t++, n = !1) : /^\s*1\s/.test(o) && (n = !0);
  return t + (n ? 1 : 0);
}
function op(e, t, n, o, r, s, i) {
  const a = /* @__PURE__ */ new Map(), c = (F, E = 0) => {
    const j = a.get(F);
    if (j !== void 0)
      return j;
    if (E > 64)
      return 0;
    let Z = 0;
    for (const Q of Lr(o(F)))
      Z += r.isPart(Q) ? 1 : c(En(Q), E + 1);
    return a.set(F, Z), Z;
  }, d = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), b = (F, E, j) => {
    let Z = x.get(F);
    Z || x.set(F, Z = /* @__PURE__ */ new Map());
    const Q = Z.get(E);
    Q ? Q.push(j) : Z.set(E, [j]);
  }, S = /* @__PURE__ */ new Set();
  for (const [F, E] of [...t].sort((j, Z) => j[0] - Z[0])) {
    const j = (e.get(F) ?? []).filter((W) => W.file !== "");
    if (!j.length) {
      b("", 0, E), S.add(E);
      continue;
    }
    let Z = "", Q = j[0].step, H;
    for (let W = 1; W < j.length && !H; W++) {
      const X = j[W].file;
      if (r.origin.get(X)?.source === "local" && Lr(o(j[W - 1].file)).length < 2) {
        Q = j[W].step;
        continue;
      }
      if (r.origin.get(X)?.source !== "local" || c(X) < 2)
        continue;
      const ne = `${Z}>${Q}>${X}`;
      let ae = d.get(ne);
      if (ae || d.set(ne, ae = { key: ne, file: X, parent: Z, step: Q, uses: [], copies: [], id: ke() }), ae.uses.includes(j[W].use) || ae.uses.push(j[W].use), j[W].use !== ae.uses[0]) {
        H = ae;
        break;
      }
      Z = ne, Q = j[W].step;
    }
    H ? H.copies.push(E) : b(Z, Q, E), S.add(E);
  }
  for (const F of n)
    S.has(F) || b("", 0, F);
  const k = /* @__PURE__ */ new Map(), y = (F, E) => {
    let j = k.get(F);
    return j || k.set(F, j = rd(o(F))), j.get(E);
  }, P = [], N = [], C = (F, E, j = 0) => {
    if (j > 64)
      return;
    const Z = x.get(F) ?? /* @__PURE__ */ new Map(), Q = [...d.values()].filter((X) => X.parent === F), H = [.../* @__PURE__ */ new Set([...Z.keys(), ...Q.map((X) => X.step)])].sort((X, ne) => X - ne), W = E ? E.file : i;
    for (const X of H) {
      const ne = Q.filter((ce) => ce.step === X);
      for (const ce of ne)
        N.push({ id: ce.id, name: s(ce.file).slice(0, 160), ...ce.uses.length > 1 ? { count: Math.min(ce.uses.length, 999) } : {}, ...ce.copies.length ? { copies: ce.copies } : {} }), C(ce.key, ce, j + 1);
      const ae = Z.get(X) ?? [], te = y(W, X);
      (ae.length || ne.length) && P.push({ id: ke(), bodies: ae, ...E ? { sub: E.id } : {}, ...ne.length ? { add: ne.map((ce) => ce.id) } : {}, ...te ? { view: te } : {} });
    }
  };
  C("");
  const _ = [...r.origin].some(([F, E]) => E.source === "local" && rp(o(F)) > 1);
  return { steps: P, subassemblies: N, fileSteps: _ ? P.length : 0 };
}
function Gp(e) {
  const t = (o, r = 8) => o.slice(0, r).join(", ") + (o.length > r ? ", …" : ""), n = (o, r) => o.length ? [r(t(o))] : [];
  return [
    p`Imported ${e.title} (LDraw): ${e.bodies} bodies from ${e.parts} parts, ${e.triangles} triangles, ${e.sizeMm.join(" × ")} mm.`,
    ...e.surfaces.length ? [p`${e.surfaces.length} parts came in as reference surfaces (shown, not printed or exported).`] : [],
    ...n(e.surfaces.filter((o) => o.reason === "opening").map((o) => o.name), (o) => p`Open, because closing them would cover something one can see: ${o}.`),
    ...n(e.surfaces.filter((o) => o.reason === "unclosed").map((o) => o.name), (o) => p`Open, because their gaps do not bound a surface: ${o}.`),
    ...n(e.approximate.filter((o) => o.closedSide).map((o) => o.closedMm2 ? `${o.name} (${o.closedMm2} mm²)` : o.name), (o) => p`Closed where the file leaves a side open, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.hiddenMm2 >= 1).map((o) => `${o.name} (${o.hiddenMm2} mm²)`), (o) => p`Closed inside, where nobody sees it, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.sheetsMm2).map((o) => `${o.name} (${o.sheetsMm2} mm²)`), (o) => p`Sheets without thickness made ${cd} mm thick: ${o}.`),
    ...n(e.approximate.filter((o) => o.countedTwice).map((o) => `${o.name} (${o.countedTwice} %)`), (o) => p`Volume too large by what overlapping shapes count twice: ${o}.`),
    ...e.multicoloured ? [p`${e.multicoloured} parts have several colours; each body has the one with the largest area.`] : [],
    ...e.steps ? [p`Building steps: ${e.steps} in the file${e.subassemblies ? p`, ${e.subassemblies} sub-assemblies` : ""}; steps lists them, the instructions panel makes a booklet.`] : e.subassemblies ? [p`No building steps in the file; ${e.subassemblies} sub-models became sub-assemblies. Order the steps by hand (steps).`] : [],
    ...e.uncertifiedFaces ? [p`${e.uncertifiedFaces} faces came from files without BFC certification (winding as authored).`] : [],
    ...e.library && e.filesRead ? [p`Library: ${e.library}, ${e.filesRead} files read.`] : [],
    ...e.credits.files ? [p`Credits: ${e.credits.files} files of the LDraw.org Parts Library (${e.credits.licences.join(", ")}) by ${t(e.credits.authors, 12)}. Keep the credits with the mesh when you share it; they are saved with the bodies.`] : [],
    ...e.credits.unlicensed.length ? [p`Library files without a licence line, so without recorded credits: ${t(e.credits.unlicensed)}. Check their licence before sharing.`] : [],
    ...e.credits.stated.length ? [p`Licences the files state, recorded with the bodies and not verified: ${t(e.credits.stated.map((o) => `${o.name}: ${o.licence}`))}.`] : []
  ].join(`
`);
}
const cc = 5e5, hr = (e, t = 240) => e.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
function sp(e) {
  const t = (Math.round(e * 1e4) / 1e4).toFixed(4).replace(/\.?0+$/, "");
  return t === "-0" ? "0" : t;
}
function ip(e) {
  return `${e.replace(/\.dat$/i, "").normalize("NFKD").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).toLowerCase() || "part"}.dat`;
}
function ap(e, t = {}) {
  const n = e.filter((y) => y.indices.length);
  if (!n.length)
    throw new _t(p("There is no solid body to export as an LDraw part."));
  if (n.reduce((y, P) => y + P.indices.length / 3, 0) > cc)
    throw new _t(p`The bodies have more than ${cc} triangles, the limit for an LDraw part.`);
  const o = t.edgeAngle ?? 30;
  if (!Number.isFinite(o) || o < 0 || o > 180)
    throw new _t(p("The edge angle must be between 0 and 180 degrees."));
  const r = new Set(n.map((y) => y.color.toLowerCase())).size > 1, s = 1 / ya, i = n.map((y) => {
    const P = r && /^#[0-9a-f]{6}$/i.test(y.color) ? `0x2${y.color.slice(1).toUpperCase()}` : "16", N = y.positions, C = [];
    for (let _ = 0; _ < y.indices.length; _ += 3) {
      const F = [];
      for (let E = 0; E < 3; E++) {
        const j = y.indices[_ + E] * 3;
        F.push(N[j] * s, -N[j + 2] * s, N[j + 1] * s);
      }
      C.push({ c: P, v: F });
    }
    return C;
  }), a = i.flat();
  if ((t.origin ?? "bottom-center") === "bottom-center") {
    const { min: y, max: P } = Ns(a), N = [-(y[0] + P[0]) / 2, -P[1], -(y[2] + P[2]) / 2];
    for (const { v: C } of a)
      for (let _ = 0; _ < 9; _++)
        C[_] += N[_ % 3];
  }
  const { size: c } = Ns(a), d = ip(t.name ?? t.title ?? n[0].name), x = [`0 ${hr(t.title ?? n[0].name) || "Part"}`, `0 Name: ${d}`, `0 Author: ${hr(t.author ?? "") || "CrispCAD user"}`, "0 !LDRAW_ORG Unofficial_Part"];
  t.license && hr(t.license) && x.push(`0 !LICENSE ${hr(t.license)}`), x.push("", "0 BFC CERTIFY CCW", "", "0 // Exported by CrispCAD");
  for (const y of t.credits ?? [])
    for (const P of y.split(/\r?\n/))
      hr(P, 4100) && x.push(`0 // ${hr(P, 4100)}`);
  const b = { triangles: 0, edgeLines: 0, conditionalLines: 0, sizeLdu: c.map((y) => +y.toFixed(2)), sizeMm: [c[0], c[2], c[1]].map((y) => +(y * ya).toFixed(2)), watertight: !0, boundaryEdges: 0, nonManifoldEdges: 0, inconsistentlyOrientedEdges: 0 }, S = [], k = Math.cos(o * Math.PI / 180);
  for (const y of i) {
    const P = ld(y, 1e-3), { verts: N, faces: C } = P, _ = (Z) => N[Z].map(sp).join(" "), F = zc(P);
    b.triangles += C.length, b.boundaryEdges += F.boundaryEdges, b.nonManifoldEdges += F.nonManifoldEdges, b.inconsistentlyOrientedEdges += F.inconsistentlyOrientedEdges, F.watertight || (b.watertight = !1);
    for (const [Z, Q, H, W] of C)
      x.push(`3 ${W} ${_(Z)} ${_(Q)} ${_(H)}`);
    const E = C.map(([Z, Q, H]) => ud([...N[Z], ...N[Q], ...N[H]])), j = /* @__PURE__ */ new Map();
    C.forEach(([Z, Q, H], W) => {
      for (const [X, ne, ae] of [[Z, Q, H], [Q, H, Z], [H, Z, Q]]) {
        const te = X < ne ? `${X},${ne}` : `${ne},${X}`;
        let ce = j.get(te);
        ce || j.set(te, ce = { p: X, q: ne, faces: [] }), ce.faces.push({ f: W, opposite: ae });
      }
    });
    for (const Z of j.values()) {
      const Q = E[Z.faces[0].f], H = Z.faces[1] && E[Z.faces[1].f], W = Q && H ? Q[0] * H[0] + Q[1] * H[1] + Q[2] * H[2] : 1;
      Z.faces.length !== 2 || W < k ? (S.push(`2 24 ${_(Z.p)} ${_(Z.q)}`), b.edgeLines++) : t.conditionalLines && W < 0.99999 && (S.push(`5 24 ${_(Z.p)} ${_(Z.q)} ${_(Z.faces[0].opposite)} ${_(Z.faces[1].opposite)}`), b.conditionalLines++);
    }
  }
  return S.length && x.push(""), { name: d, mime: "application/x-ldraw", text: [...x, ...S].join(`\r
`) + `\r
`, report: b };
}
function Wp(e) {
  const t = e.report;
  return [
    p`${e.name}: ${t.triangles} triangles, ${t.edgeLines} edge lines, ${t.conditionalLines} conditional lines, ${t.sizeMm.join(" × ")} mm (${t.sizeLdu.join(" × ")} LDU).`,
    ...t.watertight ? [] : [p`Not a closed solid: ${t.boundaryEdges} open, ${t.nonManifoldEdges} non-manifold edges.`]
  ].join(`
`);
}
function Xp(e, t, n, o = {}) {
  const r = n.length ? t.filter((b) => n.includes(b.id)) : t.filter((b) => !b.reference && !b.hole), s = r.find((b) => b.reference || b.hole);
  if (s)
    throw new _t(p`${s.name} is a reference body or a hole and cannot be exported as an LDraw part.`);
  const i = Id(e, "ldraw", { rootIds: r.map((b) => b.id), nonCommercial: o.nonCommercial }).records.flatMap(({ asset: b, modificationNotes: S }) => [
    `Contains "${b.title}" by ${b.author} (${b.sourceUrl}), licence ${b.licence.spdx}.`,
    `Attribution: ${b.licence.attribution}`,
    `Changes: ${S} Exported from a CrispCAD model, possibly edited further.`
  ]), a = o.title ?? (r.length === 1 ? r[0].name : e.title), { keepOrigin: c, nonCommercial: d, ...x } = o;
  return ap(r, { ...x, title: a, ...c ? { origin: "keep" } : {}, credits: i });
}
class vn extends Error {
  constructor(t) {
    super(t), this.name = "KicadError";
  }
}
function cp(e, t = 64) {
  const n = [];
  let o, r = 0;
  const s = e.length;
  for (; r < s; ) {
    const i = e[r];
    if (i <= " ") {
      r++;
      continue;
    }
    if (i === ";") {
      for (; r < s && e[r] !== `
`; )
        r++;
      continue;
    }
    if (i === "(") {
      if (n.length >= t)
        throw new vn(p("The KiCad PCB file is nested too deeply."));
      const c = [];
      if (n.length)
        n[n.length - 1].push(c);
      else {
        if (o !== void 0)
          throw new vn(p("The KiCad PCB file has unexpected trailing data."));
        o = c;
      }
      n.push(c), r++;
      continue;
    }
    if (i === ")") {
      if (!n.length)
        throw new vn(p("The KiCad PCB file has an unmatched closing parenthesis."));
      n.pop(), r++;
      continue;
    }
    if (!n.length)
      throw new vn(p("The KiCad PCB file must start with (kicad_pcb ...)."));
    if (i === '"') {
      r++;
      let c = "", d = !1;
      for (; r < s; ) {
        const x = e[r++];
        if (x === "\\" && r < s) {
          const b = e[r++];
          c += b === "n" ? `
` : b === "r" ? "\r" : b === "t" ? "	" : b;
        } else if (x === '"') {
          d = !0;
          break;
        } else
          c += x;
      }
      if (!d)
        throw new vn(p("The KiCad PCB file has an unterminated string."));
      n[n.length - 1].push(c);
      continue;
    }
    const a = r;
    for (; r < s && e[r] > " " && e[r] !== "(" && e[r] !== ")" && e[r] !== '"'; )
      r++;
    n[n.length - 1].push(e.slice(a, r));
  }
  if (n.length || !Array.isArray(o) || o[0] !== "kicad_pcb")
    throw new vn(p("The file is not a valid KiCad PCB (.kicad_pcb)."));
  return o;
}
const Dl = (e) => Array.isArray(e), ut = (e, t) => e.find((n) => Array.isArray(n) && n[0] === t), Sn = (e, t) => e.filter((n) => Array.isArray(n) && n[0] === t), mn = (e, t) => {
  if (!e || typeof e[t] != "string")
    return;
  const n = Number(e[t]);
  return Number.isFinite(n) ? n : void 0;
}, Xt = (e, t) => e && typeof e[t] == "string" ? e[t] : void 0, St = (e) => {
  const t = mn(e, 1), n = mn(e, 2);
  return t !== void 0 && n !== void 0 ? [t, -n] : void 0;
}, pn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function Tr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const o = e[n], r = e[(n + 1) % e.length];
    t += o[0] * r[1] - r[0] * o[1];
  }
  return t / 2;
}
function lp(e, t, n, o = 16) {
  const r = e[0], s = e[1], i = t[0], a = t[1], c = n[0], d = n[1], x = 2 * (r * (a - d) + i * (d - s) + c * (s - a));
  if (Math.abs(x) < 1e-9)
    return [e, t, n];
  const b = r * r + s * s, S = i * i + a * a, k = c * c + d * d, y = (b * (a - d) + S * (d - s) + k * (s - a)) / x, P = (b * (c - i) + S * (r - c) + k * (i - r)) / x, N = Math.hypot(r - y, s - P), C = Math.atan2(s - P, r - y), _ = Math.atan2(a - P, i - y), F = Math.atan2(d - P, c - y), E = (X) => (X % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), j = E(_ - C), Z = E(F - C), Q = j <= Z ? Z : Z - 2 * Math.PI, H = Math.max(4, Math.min(48, Math.ceil(Math.abs(Q) / (2 * Math.PI) * o * 4))), W = [];
  for (let X = 0; X <= H; X++) {
    const ne = C + Q * X / H;
    W.push([y + N * Math.cos(ne), P + N * Math.sin(ne)]);
  }
  return W[0] = e, W[W.length - 1] = n, W;
}
function up(e, t = 0.08) {
  const n = e.map((r) => [...r]), o = [];
  for (; n.length; ) {
    const r = n.shift();
    let s = !0;
    for (; s; ) {
      s = !1;
      const i = r[r.length - 1], a = r[0];
      if (r.length >= 3 && pn(a, i) <= t)
        break;
      let c = -1, d = t, x = !1;
      for (let b = 0; b < n.length; b++) {
        const S = n[b], k = pn(i, S[0]), y = pn(i, S[S.length - 1]);
        k <= d && (d = k, c = b, x = !1), y <= d && (d = y, c = b, x = !0);
      }
      if (c >= 0) {
        const b = n.splice(c, 1)[0];
        x && b.reverse(), r.push(...b.slice(1)), s = !0;
      }
    }
    if (r.length >= 4 && pn(r[0], r[r.length - 1]) <= t && r.pop(), r.length >= 3) {
      const i = [];
      for (const a of r)
        (!i.length || pn(i[i.length - 1], a) > 1e-4) && i.push(a);
      i.length >= 3 && pn(i[0], i[i.length - 1]) <= 1e-4 && i.pop(), i.length >= 3 && o.push(i);
    }
  }
  return o;
}
function fp(e, t, n = 48) {
  const o = [];
  for (let r = 0; r < n; r++) {
    const s = 2 * Math.PI * r / n;
    o.push([e[0] + t * Math.cos(s), e[1] + t * Math.sin(s)]);
  }
  return o;
}
function dp(e, t, n = 24) {
  const o = t / 2, r = Math.max(0, e / 2 - o), s = [], i = Math.max(6, Math.round(n / 2));
  for (let a = 0; a <= i; a++) {
    const c = -Math.PI / 2 + Math.PI * a / i;
    s.push([r + o * Math.cos(c), o * Math.sin(c)]);
  }
  for (let a = 0; a <= i; a++) {
    const c = Math.PI / 2 + Math.PI * a / i;
    s.push([-r + o * Math.cos(c), o * Math.sin(c)]);
  }
  return s;
}
function hp(e) {
  for (const t of Sn(e, "property")) {
    const n = (Xt(t, 1) ?? "").trim().toLowerCase();
    if (n === "height" || n === "height_mm" || n === "3d_height" || n === "z_height") {
      const o = (Xt(t, 2) ?? "").trim().replace(/\s*mm$/i, ""), r = Number(o);
      if (Number.isFinite(r) && r > 0 && r <= 500)
        return r;
    }
  }
}
function mp(e, t, n, o) {
  const r = t.toLowerCase(), s = e.toUpperCase();
  return /mountinghole|fiducial|testpoint|logo|silkscreen/.test(r) || /^(H|MH|TP|FID)\d/.test(s) ? 0 : /usb|hdmi|rj45|ethernet|jack|barrel|dc_jack|jst|molex|pinheader|pinsocket|terminalblock|din|sma|bnc/.test(r) || /^(J|CN|CON|P)\d/.test(s) ? /usb_c|usb-c/.test(r) ? 3.5 : 8.5 : /sw_|switch|button|tact|push|slide/.test(r) || /^(SW|BTN|S)\d/.test(s) ? 5 : /relay|transformer|buzzer|speaker|battery|holder/.test(r) ? 10 : /cp_radial|electrolytic|to-220|to-92|dip|sip/.test(r) ? 8 : /qfn|qfp|soic|tssop|ssop|bga|sot|ic|esp32|stm32|atmega|mcu/.test(r) || /^(U|IC)\d/.test(s) ? Math.min(4, Math.max(1.2, Math.min(n, o) * 0.25)) : /led|diode|0402|0603|0805|1206/.test(r) || /^(R|C|L|D|LED|FB|Q)\d/.test(s) ? 1.5 : 2.5;
}
function lc(e, t) {
  const n = t * Math.PI / 180, o = Math.cos(n), r = Math.sin(n);
  return [e[0] * o - e[1] * r, e[0] * r + e[1] * o];
}
function pp(e, t) {
  const n = t === "bottom" ? [["B.CrtYd"], ["B.Fab"], ["B.SilkS", "B.Silkscreen"]] : [["F.CrtYd"], ["F.Fab"], ["F.SilkS", "F.Silkscreen"]];
  for (const a of n) {
    let c = 1 / 0, d = -1 / 0, x = 1 / 0, b = -1 / 0;
    const S = (y, P) => {
      y < c && (c = y), y > d && (d = y), P < x && (x = P), P > b && (b = P);
    }, k = (y) => {
      const P = Xt(ut(y, "layer"), 1);
      return P !== void 0 && a.includes(P);
    };
    for (const y of e) {
      if (!Dl(y))
        continue;
      const P = y[0];
      if ((P === "fp_line" || P === "fp_rect") && k(y)) {
        const N = St(ut(y, "start")), C = St(ut(y, "end"));
        N && S(N[0], N[1]), C && S(C[0], C[1]);
      } else if (P === "fp_circle" && k(y)) {
        const N = St(ut(y, "center")), C = St(ut(y, "end"));
        if (N && C) {
          const _ = pn(N, C);
          S(N[0] - _, N[1] - _), S(N[0] + _, N[1] + _);
        }
      } else if (P === "fp_poly" && k(y)) {
        const N = ut(y, "pts");
        if (N)
          for (const C of Sn(N, "xy")) {
            const _ = St(C);
            _ && S(_[0], _[1]);
          }
      }
    }
    if (Number.isFinite(c) && d - c > 0.1 && b - x > 0.1)
      return { minX: c, maxX: d, minY: x, maxY: b };
  }
  let o = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
  for (const a of Sn(e, "pad")) {
    const c = St(ut(a, "at")), d = ut(a, "size"), x = (mn(d, 1) ?? 0) / 2, b = (mn(d, 2) ?? x * 2) / 2;
    c && (o = Math.min(o, c[0] - x), r = Math.max(r, c[0] + x), s = Math.min(s, c[1] - b), i = Math.max(i, c[1] + b));
  }
  return Number.isFinite(o) && r - o > 0.1 && i - s > 0.1 ? { minX: o, maxX: r, minY: s, maxY: i } : null;
}
function Hp(e, t, n = {}) {
  const o = n.maxBytes ?? 16777216, r = typeof t == "string" ? t : new TextDecoder().decode(t);
  if (r.length > o)
    throw new vn(p`The KiCad PCB file exceeds the ${(o / (1024 * 1024)).toFixed(0)} MiB limit.`);
  const s = cp(r), i = n.minHoleMm ?? 1.2, a = ut(s, "general"), c = n.thicknessMm ?? mn(ut(a ?? [], "thickness"), 1) ?? 1.6;
  if (!(c >= 0.1 && c <= 50))
    throw new vn(p("The KiCad board thickness must lie between 0.1 and 50 mm."));
  const d = [], x = [];
  for (const V of s) {
    if (!Dl(V))
      continue;
    const re = V[0];
    if (Xt(ut(V, "layer"), 1) === "Edge.Cuts") {
      if (re === "gr_rect") {
        const le = St(ut(V, "start")), pe = St(ut(V, "end"));
        if (le && pe) {
          const ve = Math.min(le[0], pe[0]), Ie = Math.max(le[0], pe[0]), L = Math.min(le[1], pe[1]), R = Math.max(le[1], pe[1]);
          Ie - ve > 1e-4 && R - L > 1e-4 && d.push([[ve, L], [Ie, L], [Ie, R], [ve, R]]);
        }
      } else if (re === "gr_circle") {
        const le = St(ut(V, "center")), pe = St(ut(V, "end"));
        if (le && pe) {
          const ve = pn(le, pe);
          ve > 1e-4 && d.push(fp(le, ve));
        }
      } else if (re === "gr_poly") {
        const le = ut(V, "pts");
        if (le) {
          const pe = Sn(le, "xy").map(St).filter((ve) => !!ve);
          pe.length >= 3 && d.push(pe);
        }
      } else if (re === "gr_line") {
        const le = St(ut(V, "start")), pe = St(ut(V, "end"));
        le && pe && pn(le, pe) > 1e-5 && x.push([le, pe]);
      } else if (re === "gr_arc") {
        const le = St(ut(V, "start")), pe = St(ut(V, "mid")), ve = St(ut(V, "end"));
        if (le && pe && ve)
          x.push(lp(le, pe, ve));
        else if (le && ve) {
          const Ie = mn(ut(V, "angle"), 1);
          if (Ie !== void 0) {
            const L = pn(le, ve), R = Math.atan2(ve[1] - le[1], ve[0] - le[0]), z = -Ie * Math.PI / 180, de = Math.max(4, Math.min(48, Math.ceil(Math.abs(z) / (2 * Math.PI) * 64))), U = [];
            for (let fe = 0; fe <= de; fe++) {
              const ye = R + z * fe / de;
              U.push([le[0] + L * Math.cos(ye), le[1] + L * Math.sin(ye)]);
            }
            x.push(U);
          }
        }
      }
    }
  }
  if (d.push(...up(x)), !d.length)
    throw new vn(p("The KiCad PCB has no closed board outline on Edge.Cuts."));
  d.sort((V, re) => Math.abs(Tr(re)) - Math.abs(Tr(V)));
  const b = d[0], S = d.slice(1), k = b.map((V) => V[0]), y = b.map((V) => V[1]), P = Math.min(...k), N = Math.max(...k), C = Math.min(...y), _ = Math.max(...y), F = (P + N) / 2, E = (C + _) / 2, j = N - P, Z = _ - C, Q = (V) => [Number((V[0] - F).toFixed(4)), Number((V[1] - E).toFixed(4))], H = b.map(Q);
  Tr(H) < 0 && H.reverse();
  const W = S.map((V) => {
    const re = V.map(Q);
    return Tr(re) > 0 && re.reverse(), re;
  }), X = [...Sn(s, "footprint"), ...Sn(s, "module")], ne = [], ae = [];
  let te = 0, ce = 0, ue = 0;
  for (const V of X) {
    const re = Xt(V, 1) ?? "", q = ut(V, "at"), le = St(q) ?? [0, 0], pe = mn(q, 3) ?? 0, Ie = (Xt(ut(V, "layer"), 1) ?? "F.Cu") === "B.Cu" ? "bottom" : "top";
    let L = "", R = "";
    for (const De of Sn(V, "property")) {
      const Ae = Xt(De, 1), _e = Xt(De, 2) ?? "";
      Ae === "Reference" ? L = _e : Ae === "Value" && (R = _e);
    }
    if (!L || !R)
      for (const De of Sn(V, "fp_text")) {
        const Ae = Xt(De, 1), _e = Xt(De, 2) ?? "";
        Ae === "reference" && !L ? L = _e : Ae === "value" && !R && (R = _e);
      }
    for (const De of Sn(V, "pad")) {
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
        te++;
        continue;
      }
      const We = ut(De, "at"), $t = St(We) ?? [0, 0], Mt = mn(We, 3) ?? 0, ot = lc($t, pe), en = le[0] + ot[0] - F, tn = le[1] + ot[1] - E;
      if (Ve && Qe !== void 0 && Math.abs(qe - Qe) > 0.05) {
        const Cn = Math.max(qe, Qe), Kr = Math.min(qe, Qe), In = Mt + (Qe > qe ? 90 : 0);
        ne.push({
          xMm: Number(en.toFixed(4)),
          yMm: Number(tn.toFixed(4)),
          diameterMm: Kr,
          slotLengthMm: Cn,
          angleDeg: Number(In.toFixed(3)),
          plated: Ae === "thru_hole"
        });
      } else
        ne.push({
          xMm: Number(en.toFixed(4)),
          yMm: Number(tn.toFixed(4)),
          diameterMm: qe,
          plated: Ae === "thru_hole"
        });
    }
    const z = pp(V, Ie);
    if (!z)
      continue;
    const de = z.maxX - z.minX, U = z.maxY - z.minY, fe = hp(V), ye = fe ?? mp(L, re, de, U);
    if (!(ye > 0))
      continue;
    fe !== void 0 ? ce++ : ue++;
    const ge = [(z.minX + z.maxX) / 2, (z.minY + z.maxY) / 2], xe = lc(ge, pe);
    ae.push({
      reference: L || re || "Part",
      value: R,
      footprint: re,
      side: Ie,
      xMm: Number((le[0] + xe[0] - F).toFixed(4)),
      yMm: Number((le[1] + xe[1] - E).toFixed(4)),
      widthMm: Number(de.toFixed(3)),
      depthMm: Number(U.toFixed(3)),
      heightMm: Number(ye.toFixed(3)),
      heightSource: fe !== void 0 ? "property" : "estimated"
    });
  }
  const u = e.replace(/\.kicad_pcb$/i, "").trim() || "KiCad board", m = Vr(u);
  m.sketches = {};
  const f = ke(), l = {
    version: 1,
    id: f,
    name: `${u} outline`,
    plane: "XY",
    profile: { kind: "outline", id: ke(), points: H }
  };
  m.sketches[f] = l;
  const w = ke(), M = {
    id: w,
    kind: "extrusion",
    featureVersion: 1,
    sketchId: f,
    distance: c,
    symmetric: !1,
    name: `${u} PCB`,
    color: "#2d7a47",
    transform: ct(),
    reference: !0
  };
  m.nodes[w] = M;
  let T = w;
  const K = [], B = c + 1;
  for (const V of W) {
    const re = ke(), q = ke(), le = Tr(V) < 0 ? [...V].reverse() : V;
    m.sketches[q] = {
      version: 1,
      id: q,
      name: "Board cutout",
      plane: "XY",
      profile: { kind: "outline", id: ke(), points: le }
    }, m.nodes[re] = {
      id: re,
      kind: "extrusion",
      featureVersion: 1,
      sketchId: q,
      distance: B,
      symmetric: !1,
      name: "Board cutout",
      color: "#2d7a47",
      transform: { position: [0, 0, -0.5], rotation: [0, 0, 0], scale: [1, 1, 1] },
      reference: !0
    }, K.push(re);
  }
  for (const V of ne) {
    const re = ke();
    if (V.slotLengthMm && V.slotLengthMm > V.diameterMm) {
      const q = ke();
      m.sketches[q] = {
        version: 1,
        id: q,
        name: "Slot hole",
        plane: "XY",
        profile: { kind: "outline", id: ke(), points: dp(V.slotLengthMm, V.diameterMm) }
      }, m.nodes[re] = {
        id: re,
        kind: "extrusion",
        featureVersion: 1,
        sketchId: q,
        distance: B,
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
        height: B,
        segments: 32,
        name: "Board hole",
        color: "#2d7a47",
        transform: { position: [V.xMm, V.yMm, c / 2], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      };
    K.push(re);
  }
  if (K.length) {
    const V = ke();
    m.nodes[V] = {
      id: V,
      kind: "boolean",
      operation: "subtract",
      inputs: [w, ...K],
      name: `${u} PCB`,
      color: "#2d7a47",
      transform: ct(),
      reference: !0
    }, T = V;
  }
  if (m.roots.push(T), ae.length) {
    const V = [];
    for (const re of ae) {
      const q = ke(), le = re.side === "top" ? c + re.heightMm / 2 : -re.heightMm / 2;
      m.nodes[q] = {
        id: q,
        kind: "box",
        size: [re.widthMm, re.depthMm, re.heightMm],
        name: re.value ? `${re.reference} (${re.value})` : re.reference,
        color: "#3b4252",
        transform: { position: [re.xMm, re.yMm, le], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      }, V.push(q);
    }
    if (V.length === 1)
      m.roots.push(V[0]);
    else {
      const re = ke();
      m.nodes[re] = {
        id: re,
        kind: "boolean",
        operation: "union",
        inputs: V,
        name: `${u} components`,
        color: "#3b4252",
        transform: ct(),
        reference: !0
      }, m.roots.push(re);
    }
  }
  return m.version = Math.max(m.version, 16), {
    fragment: hn(m),
    report: {
      fileName: e,
      sizeMm: [Number(j.toFixed(3)), Number(Z.toFixed(3)), Number(c.toFixed(3))],
      offsetMm: [Number(F.toFixed(3)), Number(E.toFixed(3))],
      cutoutCount: W.length,
      holeCount: ne.length,
      skippedSmallHoles: te,
      componentCount: ae.length,
      explicitHeightCount: ce,
      estimatedHeightCount: ue,
      holes: ne,
      components: ae
    }
  };
}
function Zp(e) {
  const [t, n, o] = e.sizeMm;
  return `${[
    p`Imported KiCad board ${e.fileName} as reference: ${t.toFixed(1)} × ${n.toFixed(1)} × ${o.toFixed(2)} mm`,
    p`${String(e.holeCount)} holes${e.cutoutCount ? p`, ${String(e.cutoutCount)} cutouts` : ""}`,
    p`${String(e.componentCount)} components (${String(e.explicitHeightCount)} explicit heights, ${String(e.estimatedHeightCount)} estimated)`
  ].join("; ")}.`;
}
export {
  Ks as ATTRIBUTION_3MF_PARTS,
  t0 as BrepFormatError,
  n0 as DEFAULT_FDM_SLICE_SETTINGS,
  T0 as DEFAULT_PRINTABILITY_SETTINGS,
  hg as DEFAULT_VIEW,
  r0 as FREECAD_LIMITS_DESKTOP,
  o0 as FREECAD_LIMITS_TABLET,
  s0 as FreecadError,
  i0 as GeometryResourceLimitError,
  a0 as IDENTITY_PLACEMENT,
  vn as KicadError,
  Qm as LDRAW_LIMITS_DESKTOP,
  Kp as LDRAW_LIMITS_TABLET,
  c0 as LDRAW_MIRROR_URL,
  Wh as LOST_VOLUME_SHARE,
  Sl as LYL_LIMITS_DESKTOP,
  Up as LYL_LIMITS_TABLET,
  $s as LYL_READER_VERSION,
  Em as LYL_SCHEMAS,
  _t as LdrawError,
  ic as LdrawMissingError,
  Kt as LylError,
  q0 as MAX_MANUFACTURING_FINDINGS,
  H0 as MAX_OVERLAP_BODIES,
  Pp as MESH_IMPORT_FORMATS,
  zh as MODEL_LIBRARY_MESH_CHECK_VERSION,
  Do as MODEL_LIBRARY_MESH_MAX_BYTES,
  wr as MODEL_LIBRARY_MESH_MAX_TRIANGLES,
  _0 as PRINTABILITY_CHECK_VERSION,
  Kh as RENDER_VIEWS,
  l0 as SLICER_ROLE_INFILL,
  u0 as SLICER_ROLE_INNER_WALL,
  f0 as SLICER_ROLE_OUTER_WALL,
  d0 as SLICER_ROLE_SKIN,
  h0 as SLICER_ROLE_SKIRT,
  P0 as TriangleBvh,
  m0 as assemblyCutJogs,
  p0 as blobSource,
  mg as bookletPdf,
  Y0 as checkManufacturing,
  eg as checkMechanism,
  Gf as checkMeshTopology,
  R0 as checkMinWall,
  Vh as checkModelLibrarySTL,
  L0 as checkPrintability,
  Dp as compareModelChange,
  rg as composePlacements,
  g0 as createGeometryKernel,
  Np as describeLoss,
  Tp as describePieces,
  Wa as encodePNG,
  y0 as entriesLdrawLibrary,
  Sp as export3MF,
  Ep as exportAttributed3MF,
  Ap as exportAttributedSTL,
  Xp as exportDocumentLdraw,
  ap as exportLdrawPart,
  xm as exportMJCF,
  Bp as exportMJCFArchive,
  U0 as exportMeshIssues,
  nm as exportOBJ,
  Lp as exportOBJArchive,
  Sm as exportSDF,
  zp as exportSDFArchive,
  Bh as exportSTL,
  pm as exportURDF,
  Fp as exportURDFArchive,
  b0 as firstMaterial,
  V0 as formatExportMeshIssues,
  Zp as formatKicadReport,
  Wp as formatLdrawExport,
  Gp as formatLdrawReport,
  Jp as formatLylReport,
  w0 as getBundledFontData,
  lm as import3MF,
  vl as importMeshFile,
  tm as importOBJ,
  om as importPLY,
  bl as importSTL,
  Op as insertKcadCatalogModel,
  Cp as insertModelLibrarySTL,
  Ip as insertModelLibrarySource,
  ri as inspectBodies,
  W0 as inspectSurfaceBlends,
  og as invertPlacement,
  x0 as isFreecadFileName,
  sg as isIdentityPlacement,
  Jh as kcadCatalogFragment,
  Hp as kicadImport,
  ip as ldrawFileName,
  Yp as ldrawImport,
  M0 as ldrawLibraryPath,
  tp as ldrawPartName,
  Vp as lylImport,
  oi as massProperties,
  Z0 as materialMeasures,
  fg as measureDesign,
  Rp as meshFileFragment,
  Xh as meshPieces,
  $0 as normalizeFdmSettings,
  k0 as openLdrawMirror,
  v0 as openZipLdrawLibrary,
  wl as orientShells,
  tg as overlapsInPose,
  qp as packLdrawModel,
  S0 as packedColor,
  em as parseMTL,
  ig as planFreecadImport,
  E0 as probeSections,
  pg as rasterize,
  A0 as readBrepTopology,
  C0 as readFreecadDocument,
  zm as readLylMesh,
  Im as readLylProject,
  jp as renderBodies,
  B0 as repairMesh,
  ag as rotateVector,
  Mo as scriptParts,
  I0 as sectionFrame,
  cg as sketchIslands,
  O0 as sketchLetters,
  lg as sketchLoops,
  j0 as sliceBodiesForFdm,
  J0 as symmetricEigen,
  D0 as textProfileOutlines,
  _p as withFaceColours
};
