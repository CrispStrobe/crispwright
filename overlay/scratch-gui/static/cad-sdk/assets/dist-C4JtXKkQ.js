var dl = Object.defineProperty;
var hl = (e, t, n) => t in e ? dl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Le = (e, t, n) => hl(e, typeof t != "symbol" ? t + "" : t, n);
import { r as Nt, t as g, b8 as Kt, $ as Zt, b9 as Mt, aK as xo, ah as Us, ba as Ln, bb as Gr, b2 as dn, bc as zr, bd as Ba, be as ml, aT as ve, bf as pl, bg as gl, bh as pi, bi as Fo, bj as yl, bk as gi, bl as Wr, bm as yi, bn as bi, bo as za, bp as wi, bq as Bo, br as bl, bs as $n, bt as xi, bu as xs, bv as wl, bw as Mo, bx as Ua, by as Ms, bz as xl, bA as Mi, bB as Va, bC as Ml, bD as $l, u as ur, bE as $i, bF as kl, bG as $s, bH as ki, bI as vi, bJ as vl, bK as Sl, bL as El, bM as Al, bN as Ja, bO as qa, bP as Pn, ap as Cl, aa as Il, ab as jl, bQ as er, bR as Ol, bS as Vs, bT as Dl, bU as Nl, bV as Tl, bW as Xr, bX as Ka, bY as Ya, bZ as _l, b_ as Si, b$ as Pl, c0 as Rl, c1 as Ei, c2 as Ga, c3 as sn, c4 as Ai, c5 as Ll, c6 as Ci, c7 as Zr, c8 as Fl, c9 as Wa, ca as ks, cb as Xa, aC as ht, cc as Ii, cd as Bl, ce as Hr, cf as zl, cg as vs, ch as Ul, ci as Ur, cj as Za, ck as Vl, cl as ji, cm as Oi, cn as Di, co as Ni, cp as fo, cq as Ha, cr as Ss, cs as Qa, ct as ec, cu as Jl, b7 as Mr, at as Ti, cv as _i, cw as Pi, cx as ql, cy as Kl, cz as Yl, cA as Gl, cB as zo, cC as Wl, cD as Xl, cE as Ri, cF as Li, cG as Zl, cH as Fi, cI as Bi, cJ as zi, cK as Ui, cL as Hl, cM as Ql, cN as eu, cO as tu, cP as Vi, cQ as nu, cR as Ji, cS as qi, cT as ru, cU as ou, cV as su, cW as iu, cX as au, aY as Ki, cY as cu, cZ as lu, c_ as uu, c$ as fu, d0 as du, d1 as hu, d2 as mu, d3 as pu, d4 as tc, d5 as nc, d6 as gu, d7 as yu, d8 as bu, d9 as wu, da as xu, db as Mu, dc as $u, dd as rc, de as oc, au as ku, df as vu, dg as Su, dh as Eu, N as Js, di as sc, ae as ic, dj as Au, a3 as Cu, dk as gr, a0 as dr, dl as ho, dm as ac, dn as qs, dp as Nr, dq as Yi, dr as Iu, ds as ju, dt as Ou, du as Du, dv as Nu, dw as Qt, dx as yr, dy as cc, dz as Tu, dA as _u, dB as Pu, z as Ru, dC as lc, aS as Ks, w as Lu, e as Fu, dD as Ht, dE as Bu, dF as Jt, dG as zu, dH as Gi, dI as uc, dJ as fc, dK as Pt, dL as Uu, dM as Sn, dN as Es, dO as Vu, dP as Ju, dQ as Uo, dR as Pr, dS as qu, dT as Ku, dU as Yu, dV as Gu, dW as Wu, o as Wi } from "./geometry.worker-y2DjmBj9.js";
import { aW as Vm, dX as Jm, aQ as qm, dY as Km, aR as Ym, dZ as Gm, F as Wm, d_ as Xm, a as Zm, c as Hm, S as Qm, b as ep, d as tp, d$ as np, e0 as rp, e1 as op, e2 as sp, e3 as ip, e4 as ap, e5 as cp, e6 as lp, n as up, e7 as fp, e8 as dp, e9 as hp, ea as mp, aV as pp, aP as gp, eb as yp, ec as bp } from "./geometry.worker-y2DjmBj9.js";
import { D as xp, P as Mp, T as $p, b as kp, c as vp } from "./printability-CJ2l-Rkj.js";
import { t as Xu, b as As, a as Zu, m as dc, S as Hu, c as Qu, w as ef, n as tf } from "./mesh-repair-RupegzRN.js";
import { r as Ep } from "./mesh-repair-RupegzRN.js";
import { inspectBodies as Ys, massProperties as Gs } from "./inspect-B67zx3VI.js";
import { exportMeshIssues as Cp, formatExportMeshIssues as Ip, symmetricEigen as jp } from "./inspect-B67zx3VI.js";
import { MAX_MANUFACTURING_FINDINGS as Dp, checkManufacturing as Np } from "./manufacturing-Dr-oPaSb.js";
import { inspectSurfaceBlends as _p } from "./blends-Cmy9VWnW.js";
import { MAX_OVERLAP_BODIES as Rp, materialMeasures as Lp } from "./materials-CN9CC_pL.js";
import { checkMechanism as Bp } from "./mechanism-BlNwQJVl.js";
import { measureDesign as Up } from "./design-measure-DQm3nmrF.js";
import { D as Jp, b as qp, r as Kp } from "./booklet-C95SYEdy.js";
import { c as Gp, i as Wp, a as Xp, p as Zp, r as Hp, s as Qp, b as e0 } from "./exact/index-iROoHEsk.js";
const nf = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]), At = (e) => !!e && typeof e == "object" && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
function Je(e) {
  throw new Error(`Invalid session command: ${e}`);
}
const Kn = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(e) && !nf.has(e);
function cn(e, t) {
  Object.keys(e).some((n) => !t.includes(n)) && Je("unsupported property");
}
function Xi(e) {
  (!Array.isArray(e) || e.length > 2e3 || !Array.from(e).every(Kn) || new Set(e).size !== e.length) && Je("expected distinct object identifiers");
}
function rf(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  function o(r) {
    if (!(r === null || typeof r == "string" || typeof r == "boolean")) {
      if (typeof r == "number") {
        Number.isFinite(r) || Je("numbers must be finite");
        return;
      }
      !Array.isArray(r) && !At(r) && Je("values must be JSON data"), n.push({ value: r });
    }
  }
  for (o(e); n.length; ) {
    const r = n.pop();
    if (r.exit) {
      t.delete(r.value);
      continue;
    }
    t.has(r.value) && Je("values must not be cyclic"), t.add(r.value), n.push({ value: r.value, exit: !0 });
    for (const s of Array.isArray(r.value) ? r.value : Object.values(r.value))
      o(s);
  }
}
function Zi(e) {
  (!At(e) || typeof e.present != "boolean") && Je("expected a before/after value"), cn(e, e.present ? ["present", "value"] : ["present"]), e.present && (Object.hasOwn(e, "value") || Je("missing value"), rf(e.value));
}
const hc = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,96}$/.test(e);
function Hi(e) {
  (!Array.isArray(e) || e.length > 2e3) && Je("expected joint relationships");
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    At(n) || Je("expected joint relationship"), cn(n, ["id", "bodyA", "bodyB"]), (!hc(n.id) || t.has(n.id) || !Kn(n.bodyA) || !Kn(n.bodyB) || n.bodyA === n.bodyB) && Je("invalid joint relationship"), t.add(n.id);
}
const of = /^[A-Za-z0-9@][A-Za-z0-9@/._+-]{0,127}$/;
function mc(e) {
  At(e) || Je("expected kernel identity"), cn(e, ["id", "package", "version"]), [e.id, e.package, e.version].every((t) => typeof t == "string" && of.test(t)) || Je("invalid kernel identity");
}
function sf(e) {
  if (At(e) || Je("expected command context"), cn(e, ["sketchJoints", "bodyOperations", "kernel"]), e.sketchJoints === void 0 && e.bodyOperations === void 0 && e.kernel === void 0 && Je("expected command read dependencies"), e.kernel !== void 0 && mc(e.kernel), e.sketchJoints !== void 0) {
    (!Array.isArray(e.sketchJoints) || !e.sketchJoints.length || e.sketchJoints.length > 256) && Je("expected sketch joint context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.sketchJoints)
      At(n) || Je("expected sketch joint context"), cn(n, ["sketchId", "joints"]), (!Kn(n.sketchId) || t.has(n.sketchId)) && Je("expected distinct sketch identifiers"), t.add(n.sketchId), Hi(n.joints);
  }
  if (e.bodyOperations !== void 0) {
    (!Array.isArray(e.bodyOperations) || !e.bodyOperations.length || e.bodyOperations.length > 2e3) && Je("expected body operation context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.bodyOperations) {
      At(n) || Je("expected body operation context"), cn(n, ["bodyId", "kind", "joints", "tracers"]), (!Kn(n.bodyId) || t.has(n.bodyId) || n.kind !== "mirror" && n.kind !== "pattern") && Je("expected distinct body operation identifiers"), t.add(n.bodyId), Hi(n.joints), (!Array.isArray(n.tracers) || n.tracers.length > 32) && Je("expected tracer relationships");
      const o = /* @__PURE__ */ new Set();
      for (const r of n.tracers)
        At(r) || Je("expected tracer relationship"), cn(r, ["id", "bodyId"]), (!hc(r.id) || o.has(r.id) || !Kn(r.bodyId)) && Je("invalid tracer relationship"), o.add(r.id);
    }
  }
}
function $o(e) {
  if ((!At(e) || e.version !== 1) && Je("unsupported command version"), e.kind === "undo" || e.kind === "redo")
    return cn(e, ["version", "kind"]), { version: 1, kind: e.kind };
  if (e.kind === "select")
    return cn(e, ["version", "kind", "ids"]), Xi(e.ids), { version: 1, kind: "select", ids: [...e.ids] };
  e.kind !== "apply" && Je("unknown command kind"), cn(e, ["version", "kind", "projectId", "label", "changes", "selection", "context"]), (!Kn(e.projectId) || typeof e.label != "string") && Je("missing project identity or label"), Xi(e.selection), e.context !== void 0 && sf(e.context), (!Array.isArray(e.changes) || !e.changes.length) && Je("expected document changes");
  const t = [];
  for (const r of e.changes) {
    At(r) || Je("expected a property change"), cn(r, ["path", "before", "after"]);
    const s = r.path;
    (!Array.isArray(s) || !s.length || s.length > 128 || !Array.from(s).every((i) => typeof i == "string")) && Je("invalid property path"), s[0] === "id" && Je("commands must preserve the project identity"), Zi(r.before), Zi(r.after), gn(r.before, r.after) && Je("empty property change"), t.push(s);
  }
  const n = t.map((r) => JSON.stringify(r)).sort();
  new Set(n).size !== n.length && Je("duplicate property path");
  const o = new Set(n);
  for (const r of t)
    for (let s = 1; s < r.length; s++)
      o.has(JSON.stringify(r.slice(0, s))) && Je("overlapping property paths");
  return structuredClone(e);
}
function af(e) {
  const t = $o(e);
  return t.kind === "undo" || t.kind === "redo" ? t.kind : t.kind === "select" ? `select ${JSON.stringify(t.ids)}` : `apply ${JSON.stringify(t)}`;
}
function cf(e) {
  const t = /^(\S+)(?:\s+([\s\S]*))?$/.exec(e.trim());
  t || Je("expected a command");
  const n = t[1].toLowerCase(), o = t[2];
  if (n === "undo" || n === "redo")
    return o && Je(`${n} does not accept arguments`), { version: 1, kind: n };
  n !== "apply" && n !== "select" && Je("expected apply, select, undo or redo"), o || Je("missing JSON arguments");
  let r;
  try {
    r = JSON.parse(o);
  } catch {
    Je("malformed JSON arguments");
  }
  if (n === "select")
    return $o({ version: 1, kind: "select", ids: r });
  const s = $o(r);
  return s.kind !== "apply" && Je("apply requires a document command"), s;
}
const pc = (e) => JSON.parse(JSON.stringify(e)), Qi = (e) => e === void 0 ? { present: !1 } : { present: !0, value: pc(e) };
function gn(e, t) {
  if (e === t)
    return !0;
  const n = (a) => typeof a == "number" && !Number.isFinite(a) ? null : a && typeof a == "object" && !Array.isArray(a) && !At(a) ? pc(a) : a, o = n(e), r = n(t);
  if (o === r)
    return !0;
  if (Array.isArray(o) || Array.isArray(r)) {
    if (!Array.isArray(o) || !Array.isArray(r) || o.length !== r.length)
      return !1;
    for (let a = 0; a < o.length; a++)
      if (!gn(o[a] === void 0 ? null : o[a], r[a] === void 0 ? null : r[a]))
        return !1;
    return !0;
  }
  if (!At(o) || !At(r))
    return !1;
  const s = Object.keys(o).filter((a) => o[a] !== void 0), i = Object.keys(r).filter((a) => r[a] !== void 0);
  return s.length === i.length && s.every((a) => Object.hasOwn(r, a) && gn(o[a], r[a]));
}
function gc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(r) {
    if (n.has(r))
      return n.get(r);
    const s = e.nodes[r], i = !!s && (s.kind === "extrusion" || s.kind === "revolution" ? s.sketchId === t : Nt(s).some(o));
    return n.set(r, i), i;
  }
  return (e.joints ?? []).filter((r) => o(r.bodyA) || o(r.bodyB)).map(({ id: r, bodyA: s, bodyB: i }) => ({ id: r, bodyA: s, bodyB: i })).sort((r, s) => r.id < s.id ? -1 : r.id > s.id ? 1 : 0);
}
function yc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(s) {
    if (n.has(s))
      return n.get(s);
    const i = s === t || Nt(e.nodes[s]).some(o);
    return n.set(s, i), i;
  }
  const r = (s, i) => s.id < i.id ? -1 : s.id > i.id ? 1 : 0;
  return {
    joints: (e.joints ?? []).filter((s) => o(s.bodyA) || o(s.bodyB)).map(({ id: s, bodyA: i, bodyB: a }) => ({ id: s, bodyA: i, bodyB: a })).sort(r),
    tracers: (e.tracers ?? []).filter((s) => o(s.bodyId)).map(({ id: s, bodyId: i }) => ({ id: s, bodyId: i })).sort(r)
  };
}
function ea(e) {
  if (e?.kind === "mirror")
    return { kind: e.kind, source: e.source, plane: e.plane, offset: e.offset };
  if (e?.kind === "pattern")
    return { kind: e.kind, source: e.source, pattern: e.pattern };
}
function lf(e, t, n, o, r) {
  e.id !== t.id && Je("commands must preserve the project identity");
  const s = [];
  function i(l, b, w) {
    if (!gn(l, b)) {
      if (At(l) && At(b) && w.length < 128) {
        for (const $ of /* @__PURE__ */ new Set([...Object.keys(l), ...Object.keys(b)]))
          i(Object.hasOwn(l, $) ? l[$] : void 0, Object.hasOwn(b, $) ? b[$] : void 0, [...w, $]);
        return;
      }
      s.push({ path: w, before: Qi(l), after: Qi(b) });
    }
  }
  i(e, t, []);
  const a = Object.entries(e.sketches ?? {}).filter(([l, b]) => !gn(b, t.sketches?.[l])).map(([l]) => ({ sketchId: l, joints: gc(e, l) })), c = Object.values(e.nodes).flatMap((l) => l.kind !== "mirror" && l.kind !== "pattern" || gn(ea(l), ea(t.nodes[l.id])) ? [] : [{ bodyId: l.id, kind: l.kind, ...yc(e, l.id) }]);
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
function ta(e, t) {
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
function uf(e, t = {}) {
  const n = e.context?.kernel;
  if (!n)
    return;
  const o = (t.kernels ?? []).find((r) => r.id === n.id && r.package === n.package);
  if (!o)
    throw new Error(`Recorded command was built with the ${n.id} kernel (${n.package} ${n.version}), which this host does not provide`);
  if (o.version !== n.version)
    throw new Error(`Recorded command is stale: it was built with ${n.package} ${n.version}, but this host has ${o.version}`);
}
function ff(e, t, n = {}) {
  if (t.projectId !== e.id)
    throw new Error("Recorded command belongs to a different project");
  uf(t, n);
  for (const r of t.context?.sketchJoints ?? [])
    if (!e.sketches || !Object.hasOwn(e.sketches, r.sketchId) || !gn(gc(e, r.sketchId), r.joints))
      throw new Error(`Recorded command is stale: joint relationships changed for sketch ${r.sketchId}`);
  for (const r of t.context?.bodyOperations ?? [])
    if (e.nodes[r.bodyId]?.kind !== r.kind || !gn(yc(e, r.bodyId), { joints: r.joints, tracers: r.tracers }))
      throw new Error(`Recorded command is stale: joint or tracer relationships changed for ${r.kind} ${r.bodyId}`);
  for (const r of t.changes) {
    const { parent: s, key: i } = ta(e, r.path), a = Object.hasOwn(s, i) ? s[i] : void 0;
    if (r.before.present ? a === void 0 || !gn(a, r.before.value) : a !== void 0)
      throw new Error(`Recorded command is stale at ${r.path.join(".")}`);
  }
  const o = structuredClone(e);
  for (const r of t.changes) {
    const { parent: s, key: i } = ta(o, r.path);
    r.after.present ? Object.defineProperty(s, i, { value: structuredClone(r.after.value), enumerable: !0, writable: !0, configurable: !0 }) : delete s[i];
  }
  return o.id !== e.id && Je("commands must preserve the project identity"), (!At(o.nodes) || !t.selection.every((r) => Object.hasOwn(o.nodes, r))) && Je("selection refers to a missing object"), o;
}
function na(e, t) {
  const n = af(e);
  function o(r) {
    if (!(!r || typeof r != "object" || Object.isFrozen(r))) {
      Object.freeze(r);
      for (const s of Object.values(r))
        o(s);
    }
  }
  return o(e), Object.freeze({ command: e, text: n, summary: t });
}
const ra = 1e4, Vo = (e, t) => `${Math.round(e * ra)},${Math.round(t * ra)}`, Rr = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function oa(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const [o, r] = e[n], [s, i] = e[(n + 1) % e.length];
    t += o * i - s * r;
  }
  return 0.5 * t;
}
function df(e, t = 1e-3) {
  const n = e.map(([r, s]) => [Rr(r), Rr(s)]);
  let o = !0;
  for (; o && n.length > 3; ) {
    o = !1;
    for (let r = 0; r < n.length; r++) {
      const s = n[(r - 1 + n.length) % n.length], i = n[r], a = n[(r + 1) % n.length], c = a[0] - s[0], l = a[1] - s[1], b = Math.hypot(c, l);
      if (b < 1e-9) {
        n.splice(r, 1), o = !0;
        break;
      }
      if (Math.abs((i[0] - s[0]) * l - (i[1] - s[1]) * c) / b <= t) {
        n.splice(r, 1), o = !0;
        break;
      }
    }
  }
  return n;
}
function hf(e, t) {
  if (e.length < 12 || t.length < 12 || t.length % 3 !== 0)
    throw new Error(g("This mesh has too few triangles to convert to a solid."));
  let n = 1 / 0, o = -1 / 0;
  for (let N = 2; N < e.length; N += 3) {
    const A = e[N];
    A < n && (n = A), A > o && (o = A);
  }
  const r = o - n;
  if (!(r >= 0.05 && r <= 1e5))
    throw new Error(g("This mesh is too flat or out of range to convert to an extrusion solid."));
  const s = Math.max(1e-3, r * 1e-4), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let c = 0, l = 0, b = 0;
  const w = (N, A) => {
    const P = `${A}|${N}`, L = a.get(P) ?? 0;
    if (L > 0)
      L === 1 ? a.delete(P) : a.set(P, L - 1);
    else {
      const S = `${N}|${A}`;
      a.set(S, (a.get(S) ?? 0) + 1);
    }
  };
  for (let N = 0; N < t.length; N += 3) {
    const A = t[N] * 3, P = t[N + 1] * 3, L = t[N + 2] * 3, S = e[A], O = e[A + 1], X = e[A + 2], ee = e[P], W = e[P + 1], K = e[P + 2], Y = e[L], oe = e[L + 1], le = e[L + 2], te = ee - S, ue = W - O, u = K - X, h = Y - S, p = oe - O, f = le - X, M = ue * f - u * p, T = u * h - te * f, D = te * p - ue * h, G = Math.hypot(M, T, D);
    if (G < 1e-10)
      continue;
    const B = D / G;
    if (B > 0.995 && Math.abs(X - o) <= s && Math.abs(K - o) <= s && Math.abs(le - o) <= s) {
      c++;
      const Z = Vo(S, O), q = Vo(ee, W), ne = Vo(Y, oe);
      i.has(Z) || i.set(Z, [S, O]), i.has(q) || i.set(q, [ee, W]), i.has(ne) || i.set(ne, [Y, oe]), Z !== q && w(Z, q), q !== ne && w(q, ne), ne !== Z && w(ne, Z);
    } else if (B < -0.995 && Math.abs(X - n) <= s && Math.abs(K - n) <= s && Math.abs(le - n) <= s)
      l++;
    else if (Math.abs(B) < 0.02)
      b++;
    else
      throw new Error(g("This mesh is not a flat Z-extrusion (prismatic shape) and cannot be converted automatically."));
  }
  if (!c || !l || !b)
    throw new Error(g("This mesh is missing top, bottom, or side walls needed for prismatic conversion."));
  const $ = /* @__PURE__ */ new Map();
  for (const [N, A] of a) {
    const [P, L] = N.split("|");
    for (let S = 0; S < A; S++) {
      const O = $.get(P);
      O ? O.push(L) : $.set(P, [L]);
    }
  }
  const E = [];
  for (; $.size; ) {
    const N = $.keys().next().value, A = [N];
    let P = N;
    for (let S = 0; S < 4096; S++) {
      const O = $.get(P);
      if (!O || !O.length)
        throw new Error(g("The mesh top boundary is not closed and cannot be converted to an extrusion solid."));
      const X = O.pop();
      if (O.length || $.delete(P), X === N)
        break;
      A.push(X), P = X;
    }
    if (A.length < 3)
      continue;
    const L = df(A.map((S) => i.get(S)));
    L.length >= 3 && E.push(L);
  }
  const y = E.filter((N) => oa(N) > 1e-6), R = E.filter((N) => oa(N) < -1e-6);
  if (y.length !== 1)
    throw new Error(g("Prismatic conversion currently supports meshes with a single outer contour."));
  if (R.length > 15)
    throw new Error(g("Prismatic conversion supports at most 15 interior holes."));
  if (y[0].length > 256 || R.some((N) => N.length > 256))
    throw new Error(g("The extracted 2D contour exceeds 256 corners."));
  return { zMin: Rr(n), zMax: Rr(o), height: Rr(r), outer: y[0], holes: R };
}
const Jo = /* @__PURE__ */ new WeakMap();
function Ws(e) {
  if (Jo.has(e))
    return Jo.get(e);
  let t;
  try {
    const n = Zt(e);
    t = { loft: n.usesLoft, smooth: n.usesSmoothLoft, pairing: n.usesLoftPairing };
  } catch {
    t = void 0;
  }
  return t !== void 0 && Object.isFrozen(e) && Jo.set(e, t), t;
}
function bc(e) {
  return Ws(e)?.loft;
}
function wc(e) {
  return Ws(e)?.smooth;
}
function xc(e) {
  return Ws(e)?.pairing;
}
function Mc(e) {
  return e.version === 1 && bc(e) === !0;
}
function mf(e, t) {
  let n = !1, o = !1, r = !1;
  for (const [s, i] of Object.entries(t.nodes)) {
    if (i.kind !== "code")
      continue;
    o || (o = wc(i.program) === !0), r || (r = xc(i.program) === !0);
    const a = e.nodes[s], c = a?.kind === "code" ? a.program : void 0;
    if (c && (c === i.program || Kt(c, i.program))) {
      n || (n = i.program.version === 2);
      continue;
    }
    let l = i.program.version;
    c && l === 1 && !Mc(c) && (l = 2), l === 2 && bc(i.program) === !1 && (l = 1), l !== i.program.version && (t.nodes[s] = { ...i, program: { ...i.program, version: l } }), n || (n = l === 2);
  }
  n && t.version < 42 && (t.version = 42), o && t.version < 43 && (t.version = 43), r && t.version < 46 && (t.version = 46);
}
function pf(e) {
  if (e) {
    if (e.kind === "boolean")
      return e.inputs[0];
    if (e.kind === "exact-feature" || e.kind === "mirror" || e.kind === "pattern" || e.kind === "split")
      return e.source;
  }
}
function ko(e, t) {
  const n = [];
  for (let o = t, r = 0; !e.roots.includes(o) && r < 64; r++) {
    const s = Object.values(e.nodes).find((i) => Nt(i).includes(o));
    if (!s)
      break;
    n.push(s.id), o = s.id;
  }
  return n;
}
function gf(e, t, n, o = 0) {
  const r = structuredClone(e), s = r.nodes[t];
  if (!s)
    throw new Error(g`Step not found: ${t}`);
  const i = s.kind === "boolean" ? s.inputs[o] : pf(s);
  if (i) {
    const l = n(i);
    return r.nodes[l.id] = l, s.kind === "boolean" ? s.inputs = s.inputs.map((b, w) => w === o ? l.id : b) : (s.kind === "exact-feature" || s.kind === "mirror" || s.kind === "pattern" || s.kind === "split") && (s.source = l.id), { document: r, insertedId: l.id, downstream: [t, ...ko(r, t)] };
  }
  const a = n(t);
  r.nodes[a.id] = a;
  const c = Object.values(r.nodes).find((l) => l.id !== a.id && Nt(l).includes(t));
  return c ? (c.kind === "boolean" ? c.inputs = c.inputs.map((l) => l === t ? a.id : l) : c.kind === "exact-feature" ? (c.source === t && (c.source = a.id), c.others && (c.others = c.others.map((l) => l === t ? a.id : l))) : (c.kind === "mirror" || c.kind === "pattern" || c.kind === "split") && c.source === t && (c.source = a.id), { document: r, insertedId: a.id, downstream: [c.id, ...ko(r, c.id)] }) : (r.roots = r.roots.map((l) => l === t ? a.id : l), { document: r, insertedId: a.id, downstream: [] });
}
function Tr(e) {
  return e ? e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "exact-feature" && !e.others?.length : !1;
}
function yf(e, t, n) {
  const o = structuredClone(e), r = o.nodes[t];
  if (!Tr(r))
    throw new Error(g("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  let s, i;
  if (n === "earlier")
    s = r.source, i = t;
  else {
    const w = Object.values(o.nodes).find(($) => Tr($) && $.source === t);
    if (!w)
      throw new Error(g("This step is already at the end of its feature chain."));
    s = t, i = w.id;
  }
  const a = o.nodes[s], c = o.nodes[i];
  if (!Tr(a) || !Tr(c))
    throw new Error(g("Cannot reorder past a base solid or multi-input feature."));
  const l = a.source, b = Object.values(o.nodes).find((w) => w.id !== s && w.id !== i && Nt(w).includes(i));
  c.source = l, a.source = i, b ? b.kind === "boolean" ? b.inputs = b.inputs.map((w) => w === i ? s : w) : b.kind === "exact-feature" ? (b.source === i && (b.source = s), b.others && (b.others = b.others.map((w) => w === i ? s : w))) : (b.kind === "mirror" || b.kind === "pattern" || b.kind === "split") && b.source === i && (b.source = s) : o.roots = o.roots.map((w) => w === i ? s : w);
  for (const w of [i, s, ...ko(o, s)]) {
    const $ = o.nodes[w];
    $?.kind === "exact-feature" && "display" in $ && delete $.display;
  }
  return o;
}
function bf(e, t) {
  const [n, o, r] = e.scale, s = Math.abs(n - o) < 1e-9 && Math.abs(o - r) < 1e-9, i = t.rotation.some((w) => Math.abs(w) > 1e-9);
  if (!s && i)
    throw new Error(g("The feature was stretched after it was made, so it cannot be removed. Reset its scale first."));
  const a = xo(e.rotation), c = xo(t.rotation), l = [0, 1, 2].flatMap((w) => [0, 1, 2].map(($) => a[3 * w] * c[$] + a[3 * w + 1] * c[3 + $] + a[3 * w + 2] * c[6 + $])), b = e.rotation.every((w) => w === 0) ? [...t.rotation] : i ? Us(l) : [...e.rotation];
  return { position: Ln(t.position, e), rotation: b, scale: t.scale.map((w, $) => w * e.scale[$]) };
}
function wf(e, t) {
  const n = e.nodes[t];
  if (n?.kind !== "exact-feature")
    throw new Error(g("Select an exact feature"));
  const o = e.nodes[n.source], r = e.roots.indexOf(t), s = (b) => b === t ? o.id : Array.isArray(b) ? b.map(s) : b && typeof b == "object" ? Object.fromEntries(Object.entries(b).map(([w, $]) => [w, s($)])) : b, { physics: i, role: a, ...c } = o, l = new Set(e.roots.filter((b) => b !== t).map((b) => e.nodes[b].name));
  e.nodes[o.id] = {
    ...c,
    color: n.color,
    transform: bf(n.transform, o.transform),
    ...n.physics ? { physics: n.physics } : {},
    ...n.role ? { role: n.role } : {},
    ...r >= 0 ? { name: Mt(o.name, l) } : {}
  };
  for (const b of Object.values(e.nodes))
    b.id !== t && ("source" in b && b.source === t || Nt(b).includes(t)) && (e.nodes[b.id] = { ...b, ..."source" in b && b.source === t ? { source: o.id } : {}, ..."inputs" in b ? { inputs: b.inputs.map((w) => w === t ? o.id : w) } : {} });
  r >= 0 && (e.roots[r] = o.id), delete e.nodes[t];
  for (const b of n.others ?? [])
    !e.roots.includes(b) && !Object.values(e.nodes).some((w) => Nt(w).includes(b)) && e.roots.splice(r >= 0 ? e.roots.indexOf(o.id) + 1 : e.roots.length, 0, b);
  e.parametric && (e.parametric.bindings = e.parametric.bindings.filter((b) => b.nodeId !== t));
  for (const b of ["assembly", "joints", "tracers", "drawings"])
    e[b] && (e[b] = s(e[b]));
  return o.id;
}
function $c(e, t, n) {
  const o = [];
  for (const s of e) {
    const i = { ...structuredClone(s), id: ve(), bodyA: t.get(s.bodyA), bodyB: t.get(s.bodyB) };
    i.control && [...n, ...o].some((a) => a.control?.port === i.control.port) && (i.control = { port: Ga([...n, ...o]) }), o.push(i);
  }
  const r = new Map(e.map((s, i) => [s.id, o[i].id]));
  for (const s of o)
    if (s.gearMesh) {
      const i = r.get(s.gearMesh.joint);
      i ? s.gearMesh = { ...s.gearMesh, joint: i } : delete s.gearMesh;
    }
  return o;
}
function Ve(e, t) {
  if (!(e.version >= t)) {
    if ($n(e), e.version < 6 && Object.hasOwn(e, "modelSource"))
      throw new Error(g("Legacy modelSource data cannot be overwritten"));
    Pn(e), e.version = t;
  }
}
function qn(e, t) {
  if ($s(t).some((n) => Dl(n.relations)) && Ve(e, Nl), t.kind === "region" && t.edgeMatches !== void 0)
    Ve(e, 38);
  else if (t.kind === "region" && t.placements !== void 0)
    Ve(e, Array.isArray(t.placements) && t.placements.some((n) => n?.referenceEdge !== void 0 || n?.targetEdge !== void 0) ? 37 : 36);
  else if (t.kind === "region" && Tl(t))
    Ve(e, 35);
  else if (t.kind === "outline" && t.relations !== void 0) {
    const n = new Set(t.relations.map((o) => o.kind));
    Ve(e, n.has("arc-tangent") ? 34 : n.has("tangent") ? 33 : n.has("radius") ? 32 : 31);
  } else t.kind === "path" ? Ve(e, t.segmentConstraints !== void 0 ? 28 : t.anchors !== void 0 || t.vertexIds !== void 0 ? 16 : 15) : e.version < 3 && (e.version = 3);
}
function sa(e, t, n, o, r) {
  return Ve(e, 12), e.nodes[t] = {
    id: t,
    kind: "revolution",
    featureVersion: 1,
    sketchId: n,
    angle: o.angle,
    ...o.axisOffset === void 0 ? {} : { axisOffset: o.axisOffset },
    name: Mt(g("Revolution"), new Set(e.roots.map((s) => e.nodes[s].name))),
    color: "#eea52b",
    transform: { ...ht(), position: r }
  }, e.roots.push(t), [t];
}
const kc = (e) => e === "split" ? {
  selection: g("Select one top-level body to split"),
  joints: g("Detach this body’s joints before splitting it"),
  tracers: g("Remove this body’s motion tracers before splitting it")
} : e === "mirror" ? {
  selection: g("Select one top-level body to mirror"),
  joints: g("Detach this body’s joints before mirroring"),
  tracers: g("Remove this body’s motion tracers before mirroring")
} : e === "exact-feature" ? {
  selection: g("Select a top-level body for the exact feature"),
  joints: g("Detach this body’s joints before adding an exact feature"),
  tracers: g("Remove this body’s motion tracers before adding an exact feature")
} : {
  selection: g("Select one top-level body to pattern"),
  joints: g("Detach this body’s joints before patterning"),
  tracers: g("Remove this body’s motion tracers before patterning")
}, Cs = (e, t) => e === "thicken" ? g`Thickened ${t}` : e === "join" ? g`Join of ${t}` : e === "split" ? g`${t}, cut` : e === "sheet-fillet" ? g`Fillet of ${t}` : e === "trim" ? g`${t} trimmed` : e === "extend" ? g`${t} extended` : e === "fillet" ? g`Fillet of ${t}` : e === "chamfer" ? g`Chamfer of ${t}` : e === "shell" ? g`Shell of ${t}` : e === "draft" ? g`Draft of ${t}` : e === "sheet" ? g`Sheet of ${t}` : e === "flange" ? g("Flange") : e === "bend" ? g("Bend") : e === "hem" ? g("Hem") : e === "extrude" ? g`Extrusion on ${t}` : e === "cut" ? g`Cut in ${t}` : g("Cut-out"), Is = (e) => gu(e) ? fu : Qa(e) ? fo : ec(e) ? Ha : yu(e) ? du : bu(e) ? hu : wu(e) ? mu : xu(e) ? pu : Mu(e) ? Ss : $u(e) ? Ms : rc(e) ? tc : oc(e) ? Mo : ku(e.edges) ? nc : 41;
function $r(e, t, n) {
  const { kind: o, source: r } = n, s = e.nodes[r], i = e.roots.indexOf(r), a = kc(o);
  if (i < 0 || !s || s.reference)
    throw new Error(a.selection);
  if (e.joints?.some((b) => b.bodyA === r || b.bodyB === r))
    throw new Error(a.joints);
  if (e.tracers?.some((b) => b.bodyId === r))
    throw new Error(a.tracers);
  Ve(e, o === "mirror" ? 13 : o === "pattern" ? 14 : Is(n));
  const c = s.physics, l = o === "mirror" ? g`Mirror of ${s.name}` : o === "pattern" ? g`Pattern of ${s.name}` : Cs(n.operation, s.name);
  return e.nodes[t] = {
    ...n,
    id: t,
    name: Mt(l, new Set(e.roots.map((b) => e.nodes[b].name))),
    color: s.color,
    transform: ht(),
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
function kr(e, t, n) {
  Tn(e, t);
  const o = kc(n), r = (s, i = /* @__PURE__ */ new Set()) => s === t ? !0 : i.has(s) ? !1 : (i.add(s), Nt(e.nodes[s]).some((a) => r(a, i)));
  if (e.joints?.some((s) => r(s.bodyA) || r(s.bodyB)))
    throw new Error(o.joints);
  if (e.tracers?.some((s) => r(s.bodyId)))
    throw new Error(o.tracers);
}
const vc = (e, t, n) => t === n || Nt(e.nodes[t]).some((o) => vc(e, o, n));
function tr(e) {
  return Object.fromEntries(vs.filter((t) => e[t] !== void 0).map((t) => [t, structuredClone(e[t])]));
}
const mo = (e) => ({
  ...e,
  ...e.provenance !== void 0 ? { provenance: structuredClone(e.provenance) } : {},
  transform: { position: [...e.transform.position], rotation: [...e.transform.rotation], scale: [...e.transform.scale] },
  ...e.kind === "box" ? { size: [...e.size] } : {},
  ...e.kind === "boolean" ? { inputs: [...e.inputs] } : {},
  ...e.kind === "split" ? { normal: [...e.normal] } : {}
}), xf = (e, t) => e.kind === "mesh" && t.kind === "mesh" ? e.positions !== t.positions && (e.positions.length !== t.positions.length || !e.positions.every((n, o) => n === t.positions[o])) || e.indices !== t.indices && (e.indices.length !== t.indices.length || !e.indices.every((n, o) => n === t.indices[o])) ? !1 : Kt({ ...e, positions: null, indices: null }, { ...t, positions: null, indices: null }) : Kt(e, t);
function qo(e, t) {
  for (const n of Object.keys(e))
    delete e[n];
  for (const [n, o] of Object.entries(t))
    Object.defineProperty(e, n, { value: o, enumerable: !0, writable: !0, configurable: !0 });
}
function Tn(e, t) {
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
      return Nt(i).some(r);
    };
    if (r(n.id))
      throw new Error(g`Edit ${n.name} through its shape parameters, or detach its generator first`);
  }
}
function po(e, t) {
  const n = (o) => {
    const r = e.nodes[o];
    return Vs(r) ? r.sketchId === t : Nt(r).some(n);
  };
  if (e.joints?.some((o) => n(o.bodyA) || n(o.bodyB)))
    throw new Error(g("Detach joints before editing their sketches"));
}
function vr(e, t, n) {
  const o = e.sketches?.[t];
  if (!o)
    throw new Error(g("Sketch does not exist"));
  po(e, t);
  const r = { ...o, ...structuredClone(n) };
  if (r.profile.id !== o.profile.id || r.profile.kind !== o.profile.kind)
    throw new Error(g("Keep sketch profile identity and kind when editing"));
  n.profile && (qn(e, r.profile), Ol(o.profile, r.profile, ve)), r.artworkProfile !== void 0 && e.version < 40 ? e.version = 40 : r.artworkSourceId !== void 0 && e.version < 39 && (e.version = 39), e.sketches[t] = r;
}
function Ko(e) {
  const t = [];
  for (const [n, o] of Object.entries(e.sketches ?? {})) {
    if (o.profile?.kind !== "region" || o.profile.placements === void 0)
      continue;
    const r = El(o.profile, (s) => ur(s, e));
    r !== o.profile && (e.sketches[n] = { ...o, profile: r }, t.push(n));
  }
  return t;
}
function Qr(e, t) {
  return Object.values(t.sketches ?? {}).flatMap((n) => $s(n.profile).flatMap((o) => {
    if (!o.relations?.length)
      return [];
    const r = e.sketches?.[n.id]?.profile, s = r && $s(r).find((w) => w.id === o.id), i = o === s || Kt(o, s);
    if (i && t.parametric === e.parametric)
      return [];
    const a = ki(o, (w) => ur(w, t), (w) => ur(w, t, "deg"));
    if (i && Kt(a, ki(o, (w) => ur(w, e), (w) => ur(w, e, "deg"))))
      return [];
    const c = { points: o.points, constraints: a.filter((w) => !vi(w)) }, l = a.filter(vi), b = Va(c, o.points);
    return b && vl(o.points, o.bulges, l) ? [] : [{ sketch: n, profile: o, request: c, curves: l, chordsSatisfied: b }];
  }));
}
function ia(e, t, n, o, r = !1) {
  const s = new Map(Object.keys(t.nodes).map((b) => [b, ve()]));
  Math.max(e.version, t.version) >= 5 && ($n(e), $n(t)), t.version >= 8 && e.version < 8 && Pn(e), !e.roots.length && e.simulation === void 0 && t.version >= 8 && t.simulation && (e.simulation = structuredClone(t.simulation)), e.version = Math.max(e.version, t.version);
  const i = new Map((t.version >= 5 ? t.provenance?.records ?? [] : []).map((b) => [b.id, ve()]));
  t.version >= 5 && t.provenance && (e.provenance = { version: 1, records: [...e.provenance?.records ?? [], ...t.provenance.records.map((b) => ({ ...structuredClone(b), id: i.get(b.id) }))] });
  const a = new Map(Object.keys(t.sketches ?? {}).map((b) => [b, ve()]));
  for (const [b, w] of Object.entries(t.sketches ?? {})) {
    e.sketches ?? (e.sketches = {});
    const $ = structuredClone(w);
    $.id = a.get(b), $.profile.id = ve(), delete $.artworkSourceId, delete $.artworkProfile, typeof $.plane == "object" && "face" in $.plane && ($.plane = { face: Xa($.plane.face, (E) => s.get(E)) }), e.sketches[$.id] = $;
  }
  const c = new Set(e.roots.map((b) => e.nodes[b].name));
  for (const [b, w] of Object.entries(t.nodes)) {
    const $ = mo(w);
    t.version >= 5 && $.provenance && ($.provenance = $.provenance.map((E) => i.get(E))), $.id = s.get(b), Vs($) && ($.sketchId = a.get($.sketchId)), $.kind === "exact-feature" && $.sketchId && ($.sketchId = a.get($.sketchId)), $.kind === "boolean" && ($.inputs = $.inputs.map((E) => s.get(E))), ($.kind === "mirror" || $.kind === "split" || $.kind === "pattern" || $.kind === "exact-feature" || $.kind === "instance") && ($.source = s.get($.source)), $.kind === "exact-feature" && Object.assign($, ks($, (E) => s.get(E))), t.roots.includes(b) && n($), e.nodes[$.id] = $;
  }
  t.parametric || Wa(t, e, s);
  const l = t.roots.map((b) => s.get(b));
  e.roots.push(...l);
  for (const b of l)
    e.nodes[b].name = Mt(e.nodes[b].name, c), c.add(e.nodes[b].name);
  if (o && cu(e, t, s, o, a), t.version >= 8 && t.tracers?.length && (e.version < 8 && Pn(e), e.tracers = [...e.tracers ?? [], ...t.tracers.map((b) => ({ ...structuredClone(b), id: ve(), bodyId: s.get(b.bodyId) }))]), t.joints?.length && (e.joints = [...e.joints ?? [], ...$c(t.joints, s, e.joints ?? [])]), t.assembly?.groups?.length) {
    const b = new Map(t.assembly.groups.map((E) => [E.id, ve()])), w = e.assembly ?? { version: 1 }, $ = (t.assembly.views ?? []).map((E) => ({ ...structuredClone(E), id: ve(), steps: E.steps.map((y) => ({ ...structuredClone(y), id: ve(), ...y.group !== void 0 ? { group: b.get(y.group) } : {}, ...y.bodies ? { bodies: y.bodies.map((R) => s.get(R)) } : {} })) }));
    e.assembly = { ...w, groups: [...w.groups ?? [], ...t.assembly.groups.map((E) => ({ ...structuredClone(E), id: b.get(E.id), members: E.members.map((y) => s.get(y)), ...E.parent !== void 0 ? { parent: b.get(E.parent) } : {} }))], ...$.length ? { views: [...w.views ?? [], ...$] } : {} };
  }
  if (t.assembly?.mates?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, mates: [...b.mates ?? [], ...lu(t.assembly.mates, s, ve)] };
  }
  if (t.instructions && (e.instructions = uu(e.instructions, t.instructions, s, ve)), r && t.assembly?.suppressed?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, suppressed: [...b.suppressed ?? [], ...t.assembly.suppressed.map((w) => s.get(w))] };
  }
  return l;
}
function Mf(e, t) {
  const n = Ln(t.position, { ...e, scale: [1, 1, 1] });
  return t.rotation.every((o) => o === 0) ? { position: n, rotation: [...e.rotation], scale: [...t.scale] } : { position: n, rotation: Us($f(xo(e.rotation), xo(t.rotation))), scale: [...t.scale] };
}
const $f = (e, t) => {
  const n = new Array(9).fill(0);
  for (let o = 0; o < 3; o++)
    for (let r = 0; r < 3; r++)
      for (let s = 0; s < 3; s++)
        n[o * 3 + r] += e[o * 3 + s] * t[s * 3 + r];
  return n;
}, on = (e) => e.assembly ?? { version: 1 };
function kf(e, t, n) {
  Ve(e, 50);
  const o = on(e), r = t.map(() => ve()), s = t.map((i, a) => {
    if (i.parent !== void 0 && !(i.parent >= 0 && i.parent < a))
      throw new Error("Import groups must list parents first");
    return { id: r[a], name: i.name.trim().slice(0, 160) || g("STEP assembly"), members: i.members.map((c) => n[c]), ...i.parent !== void 0 ? { parent: r[i.parent] } : {}, ...i.source ? { source: structuredClone(i.source) } : {} };
  });
  e.assembly = { ...o, groups: [...o.groups ?? [], ...s] };
}
function vf(e, t) {
  if (!e.roots.some((r) => e.nodes[r]?.kind === "instance"))
    return;
  const n = new Set(e.roots), o = (r) => r.transform.scale.every((s) => s === 1);
  for (const r of [...e.roots]) {
    const s = e.nodes[r];
    if (s?.kind !== "instance" || n.has(s.source) && e.nodes[s.source].kind !== "instance")
      continue;
    const i = s.source, a = e.nodes[i];
    if (a) {
      const l = e.roots.filter(($) => Nt(e.nodes[$]).includes(i)), b = l.length === 1 ? e.nodes[l[0]] : void 0;
      if (!!b && o(b) && (b.kind === "exact-feature" || b.kind === "boolean" && b.inputs[0] === i && (b.operation === "subtract" || !!b.useHoleRoles && b.inputs.slice(1).every(($) => e.nodes[$].role === "hole")))) {
        e.nodes[r] = { ...s, source: b.id, transform: Al(s.transform, a.transform) };
        continue;
      }
    }
    const c = Ja(e, r, a ? e : t, ve);
    e.assembly?.mates?.length && (e.assembly = { ...e.assembly, mates: qa(e.assembly.mates, r, (l) => c.get(l)) });
  }
}
const Sc = (e) => /\bfit\s*"/.test(e.source), nr = /* @__PURE__ */ new Map();
function go(e) {
  if (!Sc(e))
    return;
  if (nr.has(e.source))
    return nr.get(e.source);
  let t;
  try {
    t = Zt({ ...e, parameters: {} }).fits;
  } catch {
    t = void 0;
  }
  return nr.size > 64 && nr.delete(nr.keys().next().value), nr.set(e.source, t), t;
}
function Sf(e, t) {
  const n = vu(e), o = n ? go(t) : void 0;
  if (!(!n || !o))
    for (const [r, s] of Object.entries(o)) {
      const i = za(s);
      if (!i)
        throw new Error(g`There is no fit “${s}”; printer fits lists them.`);
      const a = t.parameters[r];
      if (a !== void 0 && a.replace(/\s+/g, " ").trim() !== Su(Eu(n, i).value))
        throw new Error(g`${r} comes from the printer profile ${n.name} (fit “${i.name}”); change it there.`);
    }
}
function Io(e = zr(), t = {}) {
  const n = Object.freeze((t.kernels ?? []).map((u) => (mc(u), Object.freeze({ id: u.id, package: u.package, version: u.version }))));
  let o;
  function r(u, h, p) {
    const f = u.nodes[h];
    if (f?.kind !== "exact-feature" && f?.kind !== "surface" && f?.kind !== "code")
      throw new Error(g("Select an exact feature"));
    if (!o)
      throw new Error(g("Exact display meshes can only be committed by the exact kernel."));
    const M = f.kind === "surface" ? Cl(u, h) : f.kind === "code" ? Il(f.program) : jl(u, h);
    if (p.sourceKey !== M)
      throw new Error(g("The model changed while the exact kernel was running. Recompute the exact features again."));
    if (f.kind === "code") {
      u.version = Math.max(u.version, er), u.nodes[h] = { ...f, display: { sourceKey: p.sourceKey, positions: Array.from(p.positions), indices: Array.from(p.indices) } };
      return;
    }
    const T = p.sheet ? { sheet: !0, ...p.openEdges?.length ? { openEdges: p.openEdges.map((B) => Array.from(B)) } : {} } : {}, D = p.fit ? { fit: { maxDistance: p.fit.maxDistance, rmsDistance: p.fit.rmsDistance } } : {}, G = { ...f, display: { sourceKey: p.sourceKey, positions: Array.from(p.positions), indices: Array.from(p.indices), ...T, ...D } };
    f.kind === "exact-feature" && f.operation === "join" && (p.sheet ? G.reference = !0 : delete G.reference), u.nodes[h] = G;
  }
  let s = Gr(dn(e)), i = [], a = 0, c = "Opened", l = !1, b = !1;
  const w = [], $ = [], E = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), R = (u) => {
    for (const h of [...y])
      try {
        h(u);
      } catch {
      }
  }, N = (u, h) => {
    y.size && R(na(u, h));
  }, A = () => ({ document: s, selection: Object.freeze([...i]), revision: a, canUndo: !!w.length, canRedo: !!$.length, label: c }), P = () => {
    for (const u of [...E])
      u(A());
  }, L = () => ({ document: s, selection: [...i], label: c });
  function S(u, h, p) {
    const f = { ...s, ...s.version >= 8 && s.tracers ? { tracers: structuredClone(s.tracers) } : {}, roots: [...s.roots], ...s.joints ? { joints: structuredClone(s.joints) } : {}, ...s.parametric ? { parametric: structuredClone(s.parametric) } : {}, ...s.sketches ? { sketches: structuredClone(s.sketches) } : {}, nodes: Object.fromEntries(Object.entries(s.nodes).map(([q, ne]) => [q, mo(ne)])) }, M = h(f);
    vf(f, s);
    const T = Ko(f);
    gi(f), (f.printers || Object.values(f.nodes).some((q) => q.kind === "code" && Sc(q.program) || q.kind === "hole" && !!q.standard.printerFit)) && (f.version < Wr && Ve(f, Wr), yi(f, go)), f.printers && f.version < bi && f.printers.profiles.some((q) => Object.keys(q.fits).some((ne) => za(ne)?.kind === "play")) && Ve(f, bi), f.version < wi && (f.printers?.profiles.some((q) => Object.keys(q.fits).some(Bo)) || Object.values(f.nodes).some((q) => q.kind === "hole" && !!q.standard.printerFit && Bo(q.standard.printerFit) || q.kind === "code" && Object.values(go(q.program) ?? {}).some(Bo))) && Ve(f, wi), mf(s, f), bl(f), (l || f.version >= 6 && f.modelSource) && ($n(f), f.version = Math.max(6, f.version), f.modelSource = { version: 1, language: "brickwright-design", source: xi(f.modelSource?.source, f) }), f.version < xs && wl(f) && Ve(f, xs), f.version < Mo && Ua(f) && Ve(f, Mo), f.version < Ms && xl(f) && Ve(f, Ms), Fo(f);
    for (const q of T)
      po(f, q);
    if (p && !Kt(f, p))
      throw new Error("Recorded command no longer matches the current model rules");
    for (const [q, ne] of Object.entries(f.nodes)) {
      const re = s.nodes[q];
      re && xf(ne, re) && (f.nodes[q] = re);
    }
    const D = (q) => {
      const { nodes: ne, ...re } = q;
      return re;
    };
    if (gn(D(f), D(s)) && Object.keys(f.nodes).length === Object.keys(s.nodes).length && Object.entries(f.nodes).every(([q, ne]) => s.nodes[q] === ne))
      return;
    const G = Gr(f), B = M ?? i.filter((q) => !!G.nodes[q]), Z = y.size ? na(lf(s, G, u, B, o), u) : void 0;
    w.push(L()), w.length > 100 && w.shift(), $.length = 0, s = G, i = B, c = u, a++, Z && R(Z), P();
  }
  function O(u, h, p = []) {
    S(u, (f) => {
      const M = structuredClone(f.printers ?? { profiles: [] });
      if (h(M), M.profiles.length > Mi)
        throw new Error(g`At most ${Mi} printer profiles`);
      if (M.active !== void 0 && !M.profiles.some((T) => T.id === M.active) && delete M.active, M.profiles.length ? f.printers = M : delete f.printers, p.length) {
        f.version < Wr && Ve(f, Wr), yi(f, go);
        for (const { id: T, display: D } of p)
          r(f, T, D);
      }
    });
  }
  function X(u, h = /* @__PURE__ */ new Map(), p = []) {
    S("Edit parameters", (f) => {
      f.version === 1 && (f.version = 2), f.version < $i && u.bindings.some((M) => kl(M.property) !== void 0) && ($n(f), f.version = $i), f.parametric = structuredClone(u);
      for (const [M, T] of h)
        vr(f, M, { profile: T });
      if (p.length) {
        gi(f);
        for (const { id: M, display: T } of p)
          r(f, M, T);
      }
    });
  }
  function ee(u, h) {
    if (h.throwIfAborted(), b || a !== u)
      throw new Error(g("The model changed while solving outline constraints. Apply again."));
  }
  async function W(u, h, p, f, M) {
    ee(M, f);
    const T = /* @__PURE__ */ new Map();
    for (const { sketch: D, profile: G, request: B, curves: Z, chordsSatisfied: q } of Qr(u, h))
      try {
        const ne = q ? G.points : await p(structuredClone(B), f);
        if (ee(M, f), !Va(B, ne))
          throw new Error(g("The solved outline did not meet every constraint."));
        const re = Ml(ne, G.bulges, Z), H = { ...G, points: structuredClone(ne), ...re ? { bulges: re } : {} }, se = T.get(D.id) ?? D.profile;
        T.set(D.id, se.kind === "region" ? { ...se, loops: se.loops.map((me) => me.id === G.id ? H : me) } : H);
      } catch (ne) {
        ee(M, f);
        const re = ne instanceof Error ? ne.message : String(ne);
        throw new Error(g`Outline “${D.name}”: ${re}`);
      }
    for (const D of Object.values(h.sketches ?? {})) {
      const G = T.get(D.id) ?? D.profile;
      if (!(G?.kind !== "region" || G.edgeMatches === void 0))
        try {
          const B = await $l(G, (Z) => ur(Z, h), async (Z, q) => (ee(M, q), p(Z, q)), f);
          ee(M, f), B !== G && T.set(D.id, B);
        } catch (B) {
          ee(M, f);
          const Z = B instanceof Error ? B.message : String(B);
          throw new Error(g`Outline “${D.name}”: ${Z}`);
        }
    }
    return T;
  }
  const K = /* @__PURE__ */ new WeakSet(), Y = () => {
    if (s.version < 6 && Object.hasOwn(s, "modelSource"))
      throw new Error(g("Legacy modelSource data cannot be overwritten"));
    $n(s);
  };
  function oe(u, h) {
    if (Y(), h.expectedRevision !== void 0 && h.expectedRevision !== a)
      throw new Error(g("The design changed while editing source. Reload or merge your draft."));
    let p = Sl(u, s, { regenerate: h.regenerate });
    for (const [T, D] of Object.entries(s.nodes)) {
      const G = p.nodes[T];
      if (G && s.version >= 5 && D.provenance?.some((B) => !G.provenance?.includes(B)))
        throw new Error(g("Keep source attribution on retained geometry"));
    }
    for (const T of Object.values(p.nodes))
      if (T.kind === "boolean" && T.inputs.some((D) => p.nodes[D]?.reference))
        throw new Error(g("Reference helpers cannot be combined into printable solids"));
    const f = [], M = (T) => {
      const { name: D, color: G, transform: B, physics: Z, provenance: q, generator: ne, ...re } = T;
      return re;
    };
    for (const [T, D] of Object.entries(s.nodes)) {
      const G = p.nodes[T];
      if (!D.generator || !G?.generator)
        continue;
      const B = /* @__PURE__ */ new Set(), Z = (q) => {
        if (B.has(q))
          return;
        B.add(q);
        const ne = s.nodes[q];
        Nt(ne).forEach(Z);
      };
      Z(T);
      for (const q of B)
        if (q !== T && !Kt(s.nodes[q], p.nodes[q]))
          throw new Error(g("Edit generated construction through its recipe, or detach the generator"));
      if (!Kt(M(D), M(G)))
        throw new Error(g("Edit generated construction through its recipe, or detach the generator"));
      Kt(D.generator, G.generator) || f.push(T);
    }
    for (const [T, D] of Object.entries(p.nodes))
      D.generator && !s.nodes[T]?.generator && f.push(T);
    for (const [T, D] of Object.entries(s.nodes))
      D.generator && p.nodes[T] && !p.nodes[T].generator && p.nodes[T].physics && (p.nodes[T].physics = { ...p.nodes[T].physics, sourcePreset: void 0 });
    if (f.length) {
      if (!h.regenerate)
        throw new Error(g("Generator source edits need the shape reconstruction callback"));
      const T = { ...p };
      delete T.modelSource;
      const D = Io(T);
      try {
        for (const G of f)
          D.replaceGenerated(G, h.regenerate(p.nodes[G].generator, p.nodes[G].name));
        p = structuredClone(D.state.document);
      } finally {
        D.dispose();
      }
    }
    return delete p.modelSource, p;
  }
  function le(u, h, p) {
    if (b || a !== p)
      throw new Error(g("The design changed while editing source. Reload or merge your draft."));
    h.modelSource = { version: 1, language: "brickwright-design", source: xi(u, h) };
    const f = Object.freeze({ document: Gr(dn(h)), revision: p });
    return K.add(f), f;
  }
  function te(u, h = {}) {
    const p = a, f = s, M = oe(u, h);
    if (pi(M), Qr(f, M).length)
      throw new Error(g("This source edit requires solving its outline constraints."));
    const T = Ko(M);
    Fo(M);
    for (const D of T)
      po(M, D);
    return le(u, M, p);
  }
  const ue = {
    get state() {
      return A();
    },
    // Labels describe the actions restored by each undo/redo, without copying geometry.
    get history() {
      return { past: w.map((u, h) => w[h + 1]?.label ?? c), future: [...$].reverse().map((u) => u.label) };
    },
    /** The model as it was `steps` Undo steps ago (1: before the last edit), read-only; undefined
     * past the start of the history. For comparisons (`diff undo <n>`); it changes nothing. */
    pastDocument(u) {
      return Number.isSafeInteger(u) && u >= 1 ? w[w.length - u]?.document : void 0;
    },
    get modelSource() {
      return s.version >= 6 && s.modelSource ? s.modelSource.source : yl(s);
    },
    enableModelSource() {
      Y(), l = !0;
    },
    /** True after `enableModelSource`: every commit keeps the model source up to date. */
    get modelSourceLive() {
      return l;
    },
    prepareModelSource: te,
    async prepareModelSourceWithOutlineSolve(u, h, p, f) {
      const M = a, T = s;
      ee(M, f);
      const D = oe(u, h);
      pi(D);
      const G = await W(T, D, p, f, M);
      ee(M, f);
      for (const [Z, q] of G)
        D.sketches[Z] = { ...D.sketches[Z], profile: q };
      const B = Ko(D);
      Fo(D);
      for (const Z of /* @__PURE__ */ new Set([...G.keys(), ...B]))
        po(D, Z);
      return le(u, D, M);
    },
    applyPreparedModelSource(u) {
      if (b || !K.has(u) || u.revision !== a)
        throw new Error(g("The design changed while editing source. Reload or merge your draft."));
      const h = a;
      return S("Edit model source", (p) => (qo(p, structuredClone(u.document)), i.filter((f) => !!p.nodes[f]))), K.delete(u), a !== h;
    },
    applyModelSource(u, h = {}) {
      return ue.applyPreparedModelSource(te(u, h));
    },
    subscribe(u) {
      return E.add(u), () => {
        E.delete(u);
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
    withKernel(u, h) {
      const p = n.find((M) => M.id === u.id && M.package === u.package && M.version === u.version);
      if (!p)
        throw new Error(`This session does not provide the ${u.id} kernel (${u.package} ${u.version})`);
      if (o && o !== p)
        throw new Error("Only one kernel can record an edit");
      const f = o;
      o = p;
      try {
        return h();
      } finally {
        o = f;
      }
    },
    /** Replay data through the same validation and Undo boundary used by the GUI. */
    executeCommand(u) {
      const h = typeof u == "string" ? cf(u) : $o(u), p = a;
      if (h.kind === "undo")
        return ue.undo(), a !== p;
      if (h.kind === "redo")
        return ue.redo(), a !== p;
      if (h.kind === "select") {
        if (!h.ids.every((D) => Object.hasOwn(s.nodes, D)))
          throw new Error("Select existing objects");
        const T = !Kt(i, h.ids);
        return ue.select(h.ids), T;
      }
      const f = ff(s, h, { kernels: n }), M = () => S(h.label, (T) => (qo(T, structuredClone(f)), [...h.selection]), f);
      return h.context?.kernel ? ue.withKernel(h.context.kernel, M) : M(), a !== p;
    },
    select(u) {
      const h = [...new Set(u)].filter((p) => Object.hasOwn(s.nodes, p));
      Kt(h, i) || (i = h, N({ version: 1, kind: "select", ids: [...i] }, i.length ? `Select ${i.length} object${i.length === 1 ? "" : "s"}` : "Clear selection"), P());
    },
    /** Record reviewed source metadata for existing geometry; no fetching or insertion. */
    attachProvenance(u, h) {
      S("Record model provenance", (p) => {
        if (!u.length || !u.every((T) => Object.hasOwn(p.nodes, T)))
          throw new Error("Select existing objects for model provenance");
        $n(p);
        const f = structuredClone(h), M = p.provenance?.records.find((T) => T.id === f.id);
        if (M && JSON.stringify(M) !== JSON.stringify(f))
          throw new Error("Source record identity already exists with different metadata");
        p.version = Math.max(p.version, 5), p.provenance = { version: 1, records: [...p.provenance?.records ?? [], ...M ? [] : [f]] };
        for (const T of u)
          p.nodes[T].provenance = [.../* @__PURE__ */ new Set([...p.nodes[T].provenance ?? [], f.id])];
      });
    },
    rename(u) {
      S("Rename design", (h) => {
        h.title = u;
      });
    },
    /** One atomic assembly edit, preserving project identity and all prior Undo.
     * A fully mutable candidate keeps extension code away from frozen snapshots. */
    editAssembly(u, h, p = {}) {
      if (p.expectedRevision !== void 0 && p.expectedRevision !== a)
        throw new Error(g("The design changed before this edit could be applied."));
      const f = structuredClone(s);
      if (h(f) !== void 0)
        throw new Error("Assembly edits must finish synchronously");
      if (f.id !== s.id)
        throw new Error("Assembly edits must keep the project identity");
      S(u, (T) => {
        qo(T, f);
      });
    },
    /** Groups top-level bodies under a name, in one Undo step (document version 50). The bodies
     * leave any group they were in. Returns the new group's id. */
    groupBodies(u, h, p = {}) {
      const f = ve();
      return S("Group bodies", (M) => {
        const T = [...new Set(h)];
        if (!T.length || !T.every((Z) => M.roots.includes(Z)))
          throw new Error(g("Select top-level bodies to group"));
        const D = u.trim();
        if (!D || D.length > 160 || /[\u0000-\u001f]/.test(D))
          throw new Error(g("Name the group (at most 160 characters)"));
        Ve(M, 50);
        const G = on(M);
        if (p.parent !== void 0 && !G.groups?.some((Z) => Z.id === p.parent))
          throw new Error(g("The parent group does not exist"));
        const B = (G.groups ?? []).map((Z) => ({ ...Z, members: Z.members.filter((q) => !T.includes(q)) }));
        return B.push({ id: f, name: D, members: T, ...p.parent !== void 0 ? { parent: p.parent } : {} }), M.assembly = { ...G, groups: B }, T;
      }), f;
    },
    renameGroup(u, h) {
      S("Rename group", (p) => {
        const f = h.trim();
        if (!f || f.length > 160 || /[\u0000-\u001f]/.test(f))
          throw new Error(g("Name the group (at most 160 characters)"));
        const M = on(p);
        if (!M.groups?.some((T) => T.id === u))
          throw new Error(g("The group does not exist"));
        p.assembly = { ...M, groups: M.groups.map((T) => T.id === u ? { ...T, name: f } : T) };
      });
    },
    /** Linked instances of a top-level body (document version 51), one per placement (rotation and
     * position; an instance of an instance links to its source). One Undo step; returns the ids. */
    addInstances(u, h, p = {}) {
      const f = h.map(() => ve());
      return S("Add linked instances", (M) => {
        const T = M.nodes[u];
        if (!T || !M.roots.includes(u))
          throw new Error(g("Select a top-level body to link"));
        const D = T.kind === "instance" ? M.nodes[T.source] : T;
        if (D.reference || D.role === "hole")
          throw new Error(g("Reference helpers and holes cannot have linked instances"));
        if (!h.length)
          throw new Error(g("Give at least one placement"));
        if (Object.values(M.nodes).filter((B) => B.kind === "instance").length + h.length > Ki)
          throw new Error(g`At most ${Ki} linked instances`);
        Ve(M, Di);
        const G = new Set(M.roots.map((B) => M.nodes[B].name));
        return h.forEach((B, Z) => {
          const q = Mt(p.names?.[Z]?.trim() || g`${D.name} instance`, G);
          G.add(q), M.nodes[f[Z]] = { id: f[Z], kind: "instance", instanceVersion: 1, source: D.id, name: q, color: D.color, transform: { position: [...B.position], rotation: [...B.rotation], scale: [1, 1, 1] }, ...D.physics ? { physics: structuredClone(D.physics) } : {} }, M.roots.push(f[Z]);
        }), f;
      }), f;
    },
    /** Makes linked instances independent copies of their source (same shape and place), in one Undo step. */
    unlinkInstances(u) {
      S("Unlink instances", (h) => {
        const p = [...new Set(u)];
        if (!p.length || !p.every((f) => h.nodes[f]?.kind === "instance"))
          throw new Error(g("Select linked instances"));
        for (const f of p) {
          const M = Ja(h, f, h, ve);
          h.assembly?.mates?.length && (h.assembly = { ...h.assembly, mates: qa(h.assembly.mates, f, (T) => M.get(T)) });
        }
        return p;
      });
    },
    /** Replaces the mates (document version 51) and moves bodies to the placements solved for them,
     * in one Undo step. */
    setMates(u, h, p = []) {
      S(u, (f) => {
        h.length && Ve(f, au(h));
        const M = on(f), T = { ...M };
        h.length ? T.mates = structuredClone([...h]) : delete T.mates, f.assembly = T;
        for (const { id: D, transform: G } of p) {
          if (!f.roots.includes(D))
            throw new Error(g("Object does not exist"));
          const B = { ...f.nodes[D], transform: structuredClone(G) };
          Hr(f, B), f.nodes[D] = B;
        }
      });
    },
    /** Sets the bodies the mates never move (document version 53). With none, each connected set
     * of mated bodies keeps the first body of its first mate in place, as before. Moves nothing. */
    setGroundedBodies(u) {
      S("Ground bodies", (h) => {
        const p = [...new Set(u)];
        if (p.some((T) => !h.roots.includes(T)))
          throw new Error(g("Object does not exist"));
        const f = on(h), M = { ...f };
        p.length ? (Ve(h, iu), M.grounded = p) : delete M.grounded, h.assembly = M;
      });
    },
    /** Dissolves a group: its bodies and subgroups move to its parent (or the top level). */
    ungroup(u) {
      S("Ungroup", (h) => {
        const p = on(h), f = p.groups?.find((D) => D.id === u);
        if (!f)
          throw new Error(g("The group does not exist"));
        let M = p.groups.filter((D) => D.id !== u).map((D) => D.parent === u ? f.parent !== void 0 ? { ...D, parent: f.parent } : (({ parent: G, ...B }) => B)(D) : D);
        f.parent !== void 0 && (M = M.map((D) => D.id === f.parent ? { ...D, members: [...D.members, ...f.members] } : D));
        const T = p.views?.map((D) => ({ ...D, steps: D.steps.flatMap((G) => {
          if (G.group !== u)
            return [G];
          const B = su(p, u);
          return B.length ? [{ id: G.id, bodies: B, direction: G.direction, distance: G.distance }] : [];
        }) }));
        h.assembly = { ...p, groups: M, ...T ? { views: T } : {} };
      });
    },
    /** Adds an exploded view, or replaces the one with the same id. */
    setExplodedView(u) {
      S("Edit exploded view", (h) => {
        Ve(h, 50);
        const p = on(h), f = p.views ?? [], M = structuredClone(u);
        h.assembly = { ...p, views: f.some((T) => T.id === u.id) ? f.map((T) => T.id === u.id ? M : T) : [...f, M] };
      });
    },
    removeExplodedView(u) {
      S("Remove exploded view", (h) => {
        const p = on(h);
        if (!p.views?.some((f) => f.id === u))
          throw new Error(g("The exploded view does not exist"));
        h.assembly = { ...p, views: p.views.filter((f) => f.id !== u) };
      });
    },
    /** Leaves top-level bodies out of the model (or puts them back), in one Undo step. */
    setSuppressed(u, h) {
      S(h ? "Suppress bodies" : "Unsuppress bodies", (p) => {
        const f = [...new Set(u)];
        if (!f.length || !f.every((G) => p.roots.includes(G)))
          throw new Error(g("Select top-level bodies"));
        h && Ve(p, 50);
        const M = on(p), T = new Set(M.suppressed ?? []);
        for (const G of f)
          h ? T.add(G) : T.delete(G);
        if (h && p.roots.every((G) => T.has(G)))
          throw new Error(g("At least one body must stay in the model"));
        const D = { ...M };
        T.size ? D.suppressed = p.roots.filter((G) => T.has(G)) : delete D.suppressed, p.assembly = D;
      });
    },
    /** Saves the current parameters and suppression as a named configuration (replacing one of
     * that name), and makes it the active one. Returns its id. */
    saveConfiguration(u) {
      let h = ve();
      return S("Save configuration", (p) => {
        Ve(p, 50);
        const f = on(p), M = f.configurations?.find((D) => D.name === u.trim());
        M && (h = M.id);
        const T = ou(p, u, h);
        if (!M && (f.configurations?.length ?? 0) >= 64)
          throw new Error(g("At most 64 configurations"));
        p.assembly = { ...f, configurations: M ? f.configurations.map((D) => D.id === h ? T : D) : [...f.configurations ?? [], T], active: h };
      }), h;
    },
    /** Switches to a configuration: its parameter values and suppressed bodies, in one Undo step. */
    useConfiguration(u) {
      const h = s.assembly?.configurations?.find((p) => p.id === u || p.name === u);
      if (!h)
        throw new Error(g`Unknown configuration: ${u}`);
      if (Qr(s, { ...s, parametric: s.parametric ? { ...s.parametric, parameters: Object.fromEntries(Object.entries(s.parametric.parameters).map(([p, f]) => [p, h.parameters[p] !== void 0 ? { ...f, expression: h.parameters[p] } : f])) } : void 0 }).length)
        throw new Error(g("This configuration changes parameters that drive constrained outlines; apply it from the Parameters panel."));
      S("Use configuration", (p) => {
        ru(p, h);
      });
    },
    removeConfiguration(u) {
      S("Remove configuration", (h) => {
        const p = on(h), f = p.configurations?.find((T) => T.id === u || T.name === u);
        if (!f)
          throw new Error(g`Unknown configuration: ${u}`);
        const M = { ...p, configurations: p.configurations.filter((T) => T !== f) };
        M.active === f.id && delete M.active, h.assembly = M;
      });
    },
    /** `newSheetId`: the id of a new sheet (a replayed `drawing new`); otherwise a fresh one. */
    saveDrawingSheet(u, h, p) {
      const f = h ?? p ?? ve();
      return S(h ? "Edit drawing sheet" : "Add drawing sheet", (M) => {
        const T = Ri(u.source), D = Ri(u.source) ? void 0 : Li(M, u.source);
        if (T ? !Zl(M) : !D)
          throw new Error(g("Choose an available drawing source."));
        const G = M.drawings ?? [];
        if (h && !G.some((_) => _.id === f))
          throw new Error(g("Drawing sheet does not exist."));
        if (!h && G.some((_) => _.id === f))
          throw new Error(g`A drawing sheet with id ${f} exists.`);
        const B = { ...structuredClone(u), id: f }, Z = B.annotations?.filter((_) => [_.from, _.to].some((V) => Fi(V) || Bi(V))) ?? [], q = Z.filter((_) => _.sketchId === D?.sketch.id), ne = B.dimensionSets?.filter((_) => _.sketchId === D?.sketch.id && [_.origin, ..._.anchors].some(Fi)) ?? [];
        if (D && (q.length || ne.length)) {
          const _ = zi(D.sketch.profile, ve);
          for (const V of q)
            V.from = _.get(V.from) ?? V.from, V.to && (V.to = _.get(V.to) ?? V.to);
          for (const V of ne)
            V.origin = _.get(V.origin) ?? V.origin, V.anchors = V.anchors.map(($e) => _.get($e) ?? $e);
        }
        const re = /* @__PURE__ */ new Map(), H = (Array.isArray(B.distanceDimensions) ? B.distanceDimensions : []).flatMap((_) => [_?.from, _?.to]).flatMap((_) => _ && "curve" in _ ? [{ bodyId: _.bodyId, source: _.curve }] : []);
        for (const _ of [...Array.isArray(B.curveDimensions) ? B.curveDimensions : [], ...H]) {
          const V = _?.source;
          if (!V || V === "cylinder" || Ui(V) || !Bi(V.anchor))
            continue;
          const $e = Li(M, { ...V, featureId: _.bodyId });
          if (!$e)
            continue;
          let U = re.get(V.sketchId);
          U || (U = zi($e.sketch.profile, ve), re.set(V.sketchId, U)), V.anchor = U.get(V.anchor) ?? V.anchor;
        }
        const se = B.annotations?.some((_) => _.kind === "aligned"), me = B.annotations?.some((_) => _.kind === "radius" || _.kind === "arc-length"), Oe = B.explode !== void 0 ? 50 : B.exactEdges !== void 0 || B.autoDimensions !== void 0 ? Hl : B.titleBlock !== void 0 ? 29 : T ? B.curveDimensions !== void 0 ? 27 : B.section?.additionalJogs !== void 0 ? 26 : B.edgeDimensions !== void 0 ? 25 : B.section?.jog !== void 0 ? 24 : B.section !== void 0 ? 23 : B.partsList === void 0 ? 21 : 22 : me ? 20 : se ? 19 : Z.length ? 18 : B.section?.jog !== void 0 ? 17 : B.annotations !== void 0 ? 11 : B.section ? 10 : 9, Ye = B.dimensionSets !== void 0 ? Ql : B.zones !== void 0 ? eu : B.datums !== void 0 || B.tolerances !== void 0 ? tu : Oe;
        M.version < Ye && (M.version = Ye), (B.distanceDimensions !== void 0 || Array.isArray(B.edgeDimensions) && B.edgeDimensions.some((_) => _?.faces !== void 0) || Array.isArray(B.curveDimensions) && B.curveDimensions.some((_) => _?.source && Ui(_.source))) && M.version < Vi && (M.version = Vi), nu(B) && M.version < Ji && (M.version = Ji), B.bendTable !== void 0 && M.version < qi && (M.version = qi), M.drawings = h ? G.map((_) => _.id === f ? B : _) : [...G, B];
      }), f;
    },
    removeDrawingSheet(u) {
      S("Remove drawing sheet", (h) => {
        if (!h.drawings?.some((p) => p.id === u))
          throw new Error(g("Drawing sheet does not exist."));
        h.drawings = h.drawings.filter((p) => p.id !== u);
      });
    },
    setParametric(u, h) {
      if (Qr(s, { ...s, parametric: u }).length)
        throw new Error(g("This parameter edit requires solving its outline constraints."));
      X(u, /* @__PURE__ */ new Map(), h);
    },
    async setParametricWithOutlineSolve(u, h, p) {
      const f = a, M = structuredClone(u), T = await W(s, { ...s, parametric: M }, h, p, f);
      ee(f, p), X(M, T);
    },
    detachGenerator(u) {
      S("Detach shape generator", (h) => {
        if (!h.nodes[u]?.generator)
          throw new Error(g("No generator to detach"));
        if (Xl(h.nodes[u]))
          throw new Error(g("Cube edges are linked; use a Box for independent dimensions"));
        delete h.nodes[u].generator, h.nodes[u].physics && (h.nodes[u].physics = { ...h.nodes[u].physics, sourcePreset: void 0 });
      });
    },
    replaceGenerated(u, h, p = {}) {
      const f = dn(h);
      if (f.roots.length !== 1 || f.joints?.length || f.parametric || f.sketches || f.version >= 5 && f.provenance)
        throw new Error(g("Expected one generated body"));
      S(p.label ?? "Edit shape parameters", (M) => {
        M.version >= 5 && $n(f);
        const T = M.nodes[u];
        if (!T)
          throw new Error(g("Object does not exist"));
        if (p.resetScale && M.parametric?.bindings.some((re) => re.nodeId === u && ["scaleX", "scaleY", "scaleZ"].includes(re.property)))
          throw new Error(g("Detach driving scale expressions before rebuilding"));
        if (p.resetScale) {
          const re = /* @__PURE__ */ new Set(), H = (se) => {
            if (!re.has(se)) {
              re.add(se);
              for (const me of Object.values(M.nodes))
                if (Nt(me).includes(se)) {
                  if (me.transform.scale.some((Oe) => Math.abs(Oe - 1) > 1e-9))
                    throw new Error(g("Reset parent scaling before rebuilding this body"));
                  H(me.id);
                }
            }
          };
          H(u);
        }
        const D = /* @__PURE__ */ new Set(), G = (re) => {
          if (D.has(re))
            return;
          D.add(re);
          const H = M.nodes[re];
          Nt(H).forEach(G);
        };
        if (G(u), M.parametric?.bindings.some((re) => D.has(re.nodeId) && re.nodeId !== u))
          throw new Error(g("Detach driving expressions on the construction operands before regenerating"));
        const B = (re, H = /* @__PURE__ */ new Set()) => {
          if (re === u)
            return !0;
          if (H.has(re))
            return !1;
          H.add(re);
          const se = M.nodes[re];
          return Nt(se).some((me) => B(me, H));
        };
        if (M.joints?.some((re) => B(re.bodyA) || B(re.bodyB)))
          throw new Error(g("Detach joints before regenerating their bodies"));
        const Z = new Map(Object.keys(f.nodes).map((re) => [re, re === f.roots[0] ? u : ve()]));
        for (const [re, H] of Object.entries(f.nodes)) {
          const se = mo(H);
          se.id = Z.get(re), se.kind === "boolean" && (se.inputs = se.inputs.map((me) => Z.get(me))), (se.kind === "mirror" || se.kind === "split" || se.kind === "pattern" || se.kind === "exact-feature") && (se.source = Z.get(se.source)), se.kind === "exact-feature" && Object.assign(se, ks(se, (me) => Z.get(me))), M.nodes[se.id] = se;
        }
        const q = M.version >= 5 ? [...new Set([...D].flatMap((re) => s.nodes[re]?.provenance ?? []))] : [];
        M.version < 5 && Object.hasOwn(T, "provenance") && (M.nodes[u].provenance = structuredClone(T.provenance));
        const ne = M.nodes[u];
        return q.length && (ne.provenance = q), ne.name = T.name, ne.color = T.color, T.role && (ne.role = T.role), ne.transform = structuredClone(T.transform), p.resetScale && (ne.transform.scale = [1, 1, 1]), T.physics && ne.physics && (ne.physics = { ...ne.physics, densityKgM3: T.physics.densityKgM3, friction: T.physics.friction, restitution: T.physics.restitution, motion: T.physics.motion }), M.version === 1 && (M.version = 2), Zr(M), [u];
      });
    },
    /** Convert a Z-prismatic imported triangle mesh into an editable sketch + extrusion solid in one Undo step (PLAN.md P44d). */
    convertMeshToSolid(u) {
      const h = ve();
      return S("Convert mesh to solid", (p) => {
        const f = p.nodes[u];
        if (!f || f.kind !== "mesh" || f.surface || !p.roots.includes(u))
          throw new Error(g("Select one imported triangle mesh body to convert."));
        if (p.joints?.some((Z) => Z.bodyA === u || Z.bodyB === u))
          throw new Error(g("Detach this body’s joints before converting it."));
        const M = hf(f.positions, f.indices), T = ve(), D = ve();
        Ve(p, M.holes.length ? 32 : 12), p.sketches ?? (p.sketches = {}), p.sketches[T] = {
          version: 1,
          id: T,
          name: g`${f.name} profile`,
          plane: "XY",
          profile: M.holes.length ? { kind: "region", id: D, loops: [{ kind: "outline", id: ve(), points: M.outer.map((Z) => [Z[0], Z[1]]) }, ...M.holes.map((Z) => ({ kind: "outline", id: ve(), points: Z.map((q) => [q[0], q[1]]) }))] } : { kind: "outline", id: D, points: M.outer.map((Z) => [Z[0], Z[1]]) }
        };
        const G = structuredClone(f.transform);
        if (Math.abs(M.zMin) > 1e-9) {
          const [Z, q, ne] = G.rotation.map((_) => _ * Math.PI / 180), re = M.zMin * G.scale[2], H = -re * Math.sin(Z), se = re * Math.cos(Z), me = se * Math.sin(q), Oe = se * Math.cos(q), Ye = me * Math.cos(ne) - H * Math.sin(ne), F = me * Math.sin(ne) + H * Math.cos(ne);
          G.position = [G.position[0] + Ye, G.position[1] + F, G.position[2] + Oe];
        }
        p.nodes[h] = {
          id: h,
          kind: "extrusion",
          featureVersion: 1,
          sketchId: T,
          distance: M.height,
          symmetric: !1,
          name: f.name,
          color: f.color,
          transform: G,
          ...f.physics ? { physics: structuredClone(f.physics) } : {}
        };
        const B = p.roots.indexOf(u);
        return p.roots.splice(B, 1, h), delete p.nodes[u], [h];
      }), h;
    },
    addCode(u, h = "Code object", p = {}) {
      const f = ve();
      return S("Add code object", (M) => {
        const T = Zt(u), D = T.usesExactPostOp ? er : T.usesSmoothLoft ? 43 : T.usesLoft && u.version === 2 ? 42 : 4;
        return M.version = Math.max(M.version, D), M.nodes[f] = { id: f, kind: "code", program: structuredClone(u), name: Mt(h, new Set(M.roots.map((G) => M.nodes[G].name))), color: "#76b7ce", transform: { ...ht(), position: p.position ?? [0, 0, 0] } }, M.roots.push(f), [f];
      }), f;
    },
    /** `above`: exact features built on the object, computed again for the new program, in the same Undo step. */
    updateCode(u, h, p = []) {
      S("Edit code object", (f) => {
        Sf(f, h);
        const M = f.nodes[u];
        if (M?.kind !== "code")
          throw new Error(g("Select a code object"));
        Tn(f, u), Zt(h).usesExactPostOp && (f.version = Math.max(f.version, er));
        const D = { ...M, program: structuredClone(h) };
        "display" in D && !Kt(M.program, h) && delete D.display, Hr(f, D), D.physics && !Kt(M.program, h) && (D.physics = { ...D.physics }, delete D.physics.collisionAssembly), f.nodes[u] = D;
        for (const { id: G, display: B } of p)
          r(f, G, B);
      });
    },
    /** Rebuild the revision-1 (triangulated) lofts of these code objects, or of every code object,
     * as ruled surfaces (CAD Script revision 2): one Undo step that changes their geometry. */
    upgradeLofts(u) {
      let h = [];
      return S("Upgrade lofts to ruled surfaces", (p) => {
        const f = u ? [...new Set(u)] : Object.keys(p.nodes);
        if (u && f.some((M) => p.nodes[M]?.kind !== "code"))
          throw new Error(g("Select a code object"));
        if (h = f.filter((M) => {
          const T = p.nodes[M];
          return T.kind === "code" && Mc(T.program);
        }), !h.length)
          throw new Error(g("No triangulated lofts to upgrade"));
        for (const M of h) {
          Tn(p, M);
          const T = p.nodes[M], D = { ...T, program: { ...structuredClone(T.program), version: 2 } };
          D.physics && (D.physics = { ...D.physics }, delete D.physics.collisionAssembly), p.nodes[M] = D;
        }
      }), h;
    },
    addDatumPlane(u) {
      const h = ve();
      return S("Add datum plane", (p) => {
        p.version = Math.max(p.version, er), p.datumPlanes ?? (p.datumPlanes = {});
        const f = new Set(Object.values(p.datumPlanes).map((T) => T.name)), M = {
          version: 1,
          id: h,
          name: Mt(u.name?.trim() || `${u.base} datum`, f),
          base: u.base,
          offset: u.offset ?? 0,
          ...u.angleX !== void 0 && u.angleX !== 0 ? { angleX: u.angleX } : {},
          ...u.angleY !== void 0 && u.angleY !== 0 ? { angleY: u.angleY } : {},
          ...u.angleZ !== void 0 && u.angleZ !== 0 ? { angleZ: u.angleZ } : {}
        };
        p.datumPlanes[h] = M;
      }), h;
    },
    updateDatumPlane(u, h) {
      S("Edit datum plane", (p) => {
        const f = p.datumPlanes?.[u];
        if (!f)
          throw new Error(g`Datum plane not found: ${u}`);
        p.datumPlanes[u] = { ...f, ...h };
      });
    },
    deleteDatumPlane(u) {
      S("Delete datum plane", (h) => {
        if (!h.datumPlanes?.[u])
          throw new Error(g`Datum plane not found: ${u}`);
        const p = Object.values(h.sketches ?? {}).find((f) => zo(f.plane) && f.plane.datum === u);
        if (p)
          throw new Error(g`Datum plane is used by sketch ${p.name}.`);
        delete h.datumPlanes[u], Object.keys(h.datumPlanes).length || delete h.datumPlanes;
      });
    },
    setFeatureSuppressed(u, h) {
      S(h ? "Suppress feature step" : "Unsuppress feature step", (p) => {
        const f = p.nodes[u];
        if (!Tr(f))
          throw new Error(g("Only single-input feature steps (mirror, pattern, split, exact feature) can be suppressed."));
        if (h)
          p.version = Math.max(p.version, Wl), p.nodes[u] = { ...f, suppressed: !0 };
        else {
          const M = { ...f };
          delete M.suppressed, p.nodes[u] = M;
        }
        for (const M of ko(p, u)) {
          const T = p.nodes[M];
          if (T?.kind === "exact-feature" && "display" in T) {
            const D = { ...T };
            delete D.display, p.nodes[M] = D;
          }
        }
      });
    },
    reorderFeatureStep(u, h) {
      S(h === "earlier" ? "Move feature step earlier" : "Move feature step later", (p) => {
        const f = yf(p, u, h);
        p.nodes = f.nodes, p.roots = f.roots;
      });
    },
    addSketch(u, h = {}) {
      const p = ve();
      return S("Add sketch", (f) => {
        qn(f, u), f.sketches ?? (f.sketches = {}), zo(h.plane) && (f.version = Math.max(f.version, er));
        const M = h.artworkSourceId === void 0 ? {} : { artworkSourceId: h.artworkSourceId };
        h.artworkProfile !== void 0 && f.version < 40 ? f.version = 40 : h.artworkSourceId !== void 0 && f.version < 39 && (f.version = 39), f.sketches[p] = {
          version: 1,
          id: p,
          name: h.name ?? "Sketch",
          plane: h.plane ?? "XY",
          profile: structuredClone(u),
          ...M,
          ...h.artworkProfile === void 0 ? {} : { artworkProfile: structuredClone(h.artworkProfile) }
        };
      }), p;
    },
    extrudeSketch(u, h = {}) {
      const p = ve();
      return S("Extrude sketch", (f) => (f.version = Math.max(f.version, 3), f.nodes[p] = { id: p, kind: "extrusion", featureVersion: 1, sketchId: u, distance: h.distance ?? 10, symmetric: h.symmetric ?? !1, name: Mt(g("Extrusion"), new Set(f.roots.map((M) => f.nodes[M].name))), color: "#eea52b", transform: ht() }, f.roots.push(p), [p])), p;
    },
    addSketchExtrusion(u, h = {}) {
      const p = ve(), f = ve();
      return S("Add sketch extrusion", (M) => (qn(M, u), zo(h.plane) && (M.version = Math.max(M.version, er)), M.sketches ?? (M.sketches = {}), M.sketches[p] = { version: 1, id: p, name: h.name ?? "Sketch", plane: h.plane ?? "XY", profile: structuredClone(u) }, M.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: p, distance: h.distance ?? 10, symmetric: h.symmetric ?? !1, name: Mt(g("Extrusion"), new Set(M.roots.map((T) => M.nodes[T].name))), color: "#eea52b", transform: { ...ht(), position: h.position ?? [0, 0, 0] } }, M.roots.push(f), [f])), f;
    },
    revolveSketch(u, h) {
      const p = ve();
      return S("Revolve sketch", (f) => sa(f, p, u, h, h.position ?? [0, 0, 0])), p;
    },
    addSketchRevolution(u, h) {
      const p = ve(), f = ve();
      return S("Revolve sketch", (M) => (qn(M, u), M.sketches ?? (M.sketches = {}), M.sketches[f] = { version: 1, id: f, name: h.name, plane: h.plane, profile: structuredClone(u) }, sa(M, p, f, h, h.position ?? [0, 0, 0]))), p;
    },
    editRevolution(u, h) {
      S("Edit sketch revolution", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "revolution")
          throw new Error(g("Object is not a revolution"));
        Tn(p, u), h.sketch && vr(p, f.sketchId, h.sketch), f.angle = h.angle, h.axisOffset === void 0 ? delete f.axisOffset : f.axisOffset = h.axisOffset;
      });
    },
    closeSketchPath(u, h, p) {
      S("Close sketch path", (f) => {
        const M = f.sketches?.[u];
        if (M?.profile.kind !== "path" || M.profile.id !== h.id)
          throw new Error(g("Select an open sketch path"));
        Yl({ ...M, ...p, profile: h }, f);
        const T = Gl(h, f);
        f.sketches[u] = { ...M, name: p.name, plane: p.plane, profile: T };
      });
    },
    removeSketchPath(u) {
      S("Delete sketch path", (h) => {
        if (h.sketches?.[u]?.profile.kind !== "path")
          throw new Error(g("Select an open sketch path"));
        delete h.sketches[u];
      });
    },
    updateSketch(u, h) {
      S("Edit sketch", (p) => {
        vr(p, u, h);
      });
    },
    editExtrusion(u, h) {
      S("Edit sketch extrusion", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "extrusion")
          throw new Error(g("Object is not an extrusion"));
        Tn(p, u), h.sketch && vr(p, f.sketchId, h.sketch), f.distance = h.distance, f.symmetric = h.symmetric;
      });
    },
    mirrorBody(u, h) {
      const p = ve();
      return S("Mirror body", (f) => $r(f, p, { kind: "mirror", source: u, plane: h.plane, offset: h.offset })), p;
    },
    editMirror(u, h) {
      S("Edit mirror", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "mirror")
          throw new Error(g("Select a mirrored body"));
        kr(p, u, f.kind), f.plane = h.plane, f.offset = h.offset;
      });
    },
    /** Split a top-level body at the plane `dot(point, n) = offset` (n the normalised `normal`,
     * world millimetres) into split nodes on the same source (document version 49), in one Undo
     * step: `both` (the default) replaces the body with its two sides, `positive` or `negative`
     * keeps one. Returns the new body ids, positive side first. */
    splitBody(u, h) {
      const p = !h.keep || h.keep === "both" ? ["positive", "negative"] : [h.keep], f = p.map(() => ve());
      return S("Split body", (M) => {
        const T = M.nodes[u], D = M.roots.indexOf(u);
        if (D < 0 || !T || T.reference)
          throw new Error(g("Select one top-level body to split"));
        if (T.role === "hole")
          throw new Error(g("Hole cutters cannot be split; split the body they cut"));
        if (M.joints?.some((Z) => Z.bodyA === u || Z.bodyB === u))
          throw new Error(g("Detach this body’s joints before splitting it"));
        if (M.tracers?.some((Z) => Z.bodyId === u))
          throw new Error(g("Remove this body’s motion tracers before splitting it"));
        if (!(Math.hypot(...h.normal) > 1e-9) || !h.normal.every(Number.isFinite))
          throw new Error(g("The split plane needs a non-zero normal"));
        Ve(M, ql);
        const G = new Set(M.roots.map((Z) => M.nodes[Z].name)), B = T.physics;
        return p.forEach((Z, q) => {
          const ne = Mt(Kl(T.name, Z), G);
          G.add(ne), M.nodes[f[q]] = {
            id: f[q],
            kind: "split",
            splitVersion: 1,
            source: u,
            normal: [...h.normal],
            offset: h.offset,
            side: Z,
            name: ne,
            color: T.color,
            transform: ht(),
            ...B ? { physics: { version: 1, motion: B.motion, densityKgM3: B.densityKgM3, friction: B.friction, restitution: B.restitution, intent: "rigid", ...B.material ? { material: B.material } : {} } } : {}
          };
        }), M.roots.splice(D, 1, ...f), f;
      }), f;
    },
    /** Move a split's plane. The other side of the same split (a split node on the same source
     * with the same plane) moves with it, so the two halves stay complementary. */
    editSplit(u, h) {
      S("Edit split", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "split")
          throw new Error(g("Select a split body"));
        if (!(Math.hypot(...h.normal) > 1e-9) || !h.normal.every(Number.isFinite))
          throw new Error(g("The split plane needs a non-zero normal"));
        const M = (D) => D.kind === "split" && D.source === f.source && D.offset === f.offset && D.normal.every((G, B) => G === f.normal[B]), T = Object.values(p.nodes).filter(M);
        for (const D of T) {
          kr(p, D.id, "split");
          const G = p.nodes[D.id];
          G.normal = [...h.normal], G.offset = h.offset;
        }
      });
    },
    patternBody(u, h) {
      const p = ve();
      return S("Pattern body", (f) => $r(f, p, { kind: "pattern", source: u, pattern: structuredClone(h) })), p;
    },
    editPattern(u, h) {
      S("Edit pattern", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "pattern")
          throw new Error(g("Select a patterned body"));
        kr(p, u, f.kind), f.pattern = structuredClone(h);
      });
    },
    /** Exact fillet, chamfer, shell or draft of top-level bodies, in one Undo step (document version 41).
     * A `display` mesh is accepted only inside `withKernel` and only for the current model. */
    addExactFeatures(u) {
      if (!u.length)
        throw new Error(g("Select a top-level body for the exact feature"));
      const h = u.map((M) => M.id ?? ve()), f = new Set(u.map((M) => M.settings.operation)).size === 1 ? u[0].settings.operation : void 0;
      return S(f === "fillet" ? "Fillet body" : f === "chamfer" ? "Chamfer body" : f === "shell" ? "Shell body" : f === "draft" ? "Draft body" : f === "sheet" ? "Make sheet metal" : f === "flange" ? "Add flange" : f === "bend" ? "Bend sheet" : f === "cutout" ? "Cut sheet" : f === "extrude" ? "Extrude on face" : f === "cut" ? "Cut into face" : "Add exact features", (M) => (u.forEach((T, D) => {
        if (Object.hasOwn(M.nodes, h[D]))
          throw new Error(g("Object identity already exists"));
        $r(M, h[D], { kind: "exact-feature", featureVersion: 1, source: T.source, ...tr(T.settings) }), T.display && r(M, h[D], T.display);
      }), h)), h;
    },
    /** Insert a new exact feature before `targetId` in one Undo step (P19, no new document version). */
    insertExactFeatureBefore(u, h, p = []) {
      const f = h.id ?? ve();
      let M = [];
      return S("Insert exact feature before step", (T) => {
        if (Object.hasOwn(T.nodes, f))
          throw new Error(g("Object identity already exists"));
        const D = T.nodes[u];
        if (!D)
          throw new Error(g`Step not found: ${u}`);
        Ve(T, Is(h.settings));
        const G = gf(T, u, (Z) => {
          const q = T.nodes[Z], ne = new Set(Object.values(T.nodes).map((re) => re.name));
          return {
            kind: "exact-feature",
            featureVersion: 1,
            id: f,
            source: Z,
            ...tr(h.settings),
            name: Mt(Cs(h.settings.operation, q?.name ?? D.name), ne),
            color: q?.color ?? D.color,
            transform: ht()
          };
        });
        T.nodes = G.document.nodes, T.roots = G.document.roots, M = G.downstream, h.display && r(T, f, h.display);
        for (const Z of p)
          r(T, Z.id, Z.display);
        const B = new Set(p.map((Z) => Z.id));
        for (const Z of M) {
          const q = T.nodes[Z];
          q?.kind === "exact-feature" && !B.has(Z) && delete q.display;
        }
      }), { id: f, downstream: M };
    },
    /** A plate of sheet metal in one Undo step (document version 61): a closed sketch extruded by the thickness,
     * as a sheet with its bend radius and K-factor. `sketch` is one of the model, or a new outline. */
    addSheetPlate(u) {
      const h = u.id ?? ve(), p = u.plateId ?? ve(), f = typeof u.sketch == "string" ? u.sketch : u.sketchId ?? ve();
      return S("Make sheet metal", (M) => {
        if ([h, p].some((T) => Object.hasOwn(M.nodes, T)))
          throw new Error(g("Object identity already exists"));
        return typeof u.sketch != "string" && (qn(M, u.sketch), M.sketches ?? (M.sketches = {}), M.sketches[f] = { version: 1, id: f, name: g("Plate"), plane: "XY", profile: structuredClone(u.sketch) }), M.version = Math.max(M.version, 3), M.nodes[p] = { id: p, kind: "extrusion", featureVersion: 1, sketchId: f, distance: u.thickness, symmetric: !1, name: Mt(g("Plate"), new Set(M.roots.map((T) => M.nodes[T].name))), color: "#9aa7b4", transform: { ...ht(), ...u.position ? { position: [...u.position] } : {} }, ...u.physics ? { physics: structuredClone(u.physics) } : {} }, M.roots.push(p), $r(M, h, { kind: "exact-feature", featureVersion: 1, source: p, ...tr(u.settings) }), M.nodes[h].name = Mt(g("Sheet"), new Set(M.roots.filter((T) => T !== h).map((T) => M.nodes[T].name))), u.display && r(M, h, u.display), [h];
      }), h;
    },
    /** A sketch on a face of a top-level body, extruded from it or cut into it, in one Undo step (document version 62).
     * `sketch` is a sketch of the model that lies on a face of `source`, or a new one. */
    addFaceSketchFeature(u) {
      const h = u.id ?? ve(), p = typeof u.sketch == "string" ? u.sketch : u.sketchId ?? ve();
      if (!gl(u.settings.operation))
        throw new Error(g("Extrude or cut a sketch on a face."));
      return S(u.settings.operation === "cut" ? "Cut into face" : "Extrude on face", (f) => {
        if (Object.hasOwn(f.nodes, h))
          throw new Error(g("Object identity already exists"));
        if (typeof u.sketch != "string") {
          if (f.sketches?.[p])
            throw new Error(g("Object identity already exists"));
          qn(f, u.sketch.profile), f.sketches ?? (f.sketches = {}), f.sketches[p] = { version: 1, id: p, name: u.sketch.name ?? g("Sketch on face"), plane: Ni(u.sketch.plane), profile: structuredClone(u.sketch.profile) };
        }
        return $r(f, h, { kind: "exact-feature", featureVersion: 1, source: u.source, ...tr({ ...u.settings, sketchId: p }) }), u.display && r(f, h, u.display), [h];
      }), h;
    },
    /** A sheet (document version 63) made from points or curves, as a reference body in one Undo step. */
    addSurface(u) {
      const h = u.id ?? ve();
      return S("Add surface", (p) => {
        if (Object.hasOwn(p.nodes, h))
          throw new Error(g("Object identity already exists"));
        Ve(p, u.definition.from === "network" ? fo : u.definition.from === "coons" ? Pi : Ss);
        const f = _i(u.definition, p);
        delete f.distanceValue;
        const M = Mt(u.name?.trim() || g("Surface"), new Set(p.roots.map((T) => p.nodes[T].name)));
        return p.nodes[h] = { id: h, kind: "surface", surfaceVersion: 1, ...f, name: M, color: u.color ?? "#5fa8d3", reference: !0, transform: ht() }, p.roots.push(h), u.display && r(p, h, u.display), [h];
      }), h;
    },
    /** Change what a surface is made from. `above`: what is made of it, computed again, in the same Undo step. */
    editSurface(u, h, p, f = []) {
      S("Edit surface", (M) => {
        const T = M.nodes[u];
        if (T?.kind !== "surface")
          throw new Error(g("Select a surface"));
        Tn(M, u);
        const D = _i(h, M);
        delete D.distanceValue, D.from === "network" ? Ve(M, fo) : D.from === "coons" && Ve(M, Pi);
        const { id: G, name: B, color: Z, transform: q, reference: ne, provenance: re, physics: H } = T;
        M.nodes[u] = { id: u, kind: "surface", surfaceVersion: 1, ...D, name: B, color: Z, transform: q, reference: ne, ...re ? { provenance: re } : {}, ...H ? { physics: H } : {} }, p && r(M, u, p);
        for (const se of f)
          r(M, se.id, se.display);
      });
    },
    /** Thicken, join or split with sheets (document version 63), in one Undo step. The bodies an entry uses (`source`, `others`)
     * leave the top level; the new ones take the place of the first. Two cuts may share their source and sheet (both sides). */
    addSurfaceFeatures(u) {
      if (!u.length)
        throw new Error(g("Select a sheet"));
      const h = u.map((f) => f.id ?? ve()), p = u[0].settings.operation;
      return S(p === "thicken" ? "Thicken sheet" : p === "join" ? "Join sheets" : p === "sheet-fillet" ? "Fillet sheets" : p === "trim" ? "Trim sheet" : p === "extend" ? "Extend sheet" : "Cut with a sheet", (f) => {
        const M = [...new Set(u.flatMap((B) => [B.source, ...B.others ?? []]))], T = new Set(f.roots.map((B) => f.nodes[B].name));
        for (const B of M) {
          if (!f.roots.includes(B))
            throw new Error(g("Select top-level bodies"));
          if (f.joints?.some((Z) => Z.bodyA === B || Z.bodyB === B))
            throw new Error(g("Detach this body’s joints before adding an exact feature"));
          if (f.tracers?.some((Z) => Z.bodyId === B))
            throw new Error(g("Remove this body’s motion tracers before adding an exact feature"));
          if (f.nodes[B].role === "hole")
            throw new Error(g("Hole cutters cannot be split; split the body they cut"));
        }
        Ve(f, u.some((B) => Qa(B.settings)) ? fo : u.some((B) => ec(B.settings)) ? Ha : Ss);
        const D = f.roots.indexOf(u[0].source), G = [];
        return u.forEach((B, Z) => {
          const { operation: q } = B.settings, ne = f.nodes[B.source], re = q === "split" ? B.others ?? [] : q === "trim" ? [B.source] : [B.source, ...B.others ?? []];
          if (!Jl(q))
            throw new Error(g("Choose thicken, join or cut"));
          if (Object.hasOwn(f.nodes, h[Z]))
            throw new Error(g("Object identity already exists"));
          for (const me of re)
            if (Mr(f, me) === !1)
              throw new Error(g`${f.nodes[me].name} is a solid, not a sheet. Thicken, join and cut take sheets.`);
          if (q === "split" && (Mr(f, B.source) !== !1 || ne.reference))
            throw new Error(Mr(f, B.source) ? Ti(ne) : g("Reference helpers cannot be combined into printable solids"));
          if (q === "trim") {
            const me = B.others?.[0] ? f.nodes[B.others[0]] : void 0;
            if (!me || Mr(f, me.id) !== !1 || me.reference)
              throw new Error(me && Mr(f, me.id) ? Ti(me) : g("Reference helpers cannot be combined into printable solids"));
          }
          const H = ne.physics, se = Mt(q === "join" && !B.others?.length ? g`${ne.name}, closed` : q === "split" ? B.settings.keep === "below" ? g`${ne.name} below the sheet` : g`${ne.name} above the sheet` : Cs(q, ne.name), T);
          T.add(se), f.nodes[h[Z]] = {
            kind: "exact-feature",
            featureVersion: 1,
            source: B.source,
            ...B.others?.length ? { others: [...B.others] } : {},
            ...tr(B.settings),
            id: h[Z],
            name: se,
            color: q === "thicken" ? "#8fa3b5" : ne.color,
            transform: ht(),
            ...q === "join" || q === "sheet-fillet" || q === "trim" || q === "extend" ? { reference: !0 } : {},
            ...H && q === "split" ? { physics: structuredClone(H) } : {}
          }, B.display && r(f, h[Z], B.display), G.push(h[Z]);
        }), f.roots = f.roots.filter((B) => !M.includes(B)), f.roots.splice(Math.min(D, f.roots.length), 0, ...G), h;
      }), h;
    },
    /** Change an exact feature's settings. Without a new display the old mesh is dropped (stale). */
    /** `above`: features made on it, computed again for the new settings, in the same Undo step. `thickness`: of the plate a sheet is made of. */
    editExactFeature(u, h, p, f = [], M, T) {
      S("Edit exact feature", (D) => {
        const G = D.nodes[u];
        if (G?.kind !== "exact-feature")
          throw new Error(g("Select an exact feature"));
        if (T) {
          if (!G.sketchId)
            throw new Error(g("Only an extrusion or cut on a face has a sketch"));
          if (T.plane !== void 0 && typeof T.plane != "object")
            throw new Error(g("Choose another face; the sketch stays on a face."));
          const Z = D.sketches?.[G.sketchId];
          let q = T.plane ? { ...T, plane: Ni(T.plane) } : { ...T };
          if (q.profile && Z && q.profile.kind !== Z.profile.kind) {
            qn(D, q.profile), D.sketches[G.sketchId] = { ...Z, profile: { ...structuredClone(q.profile), id: Z.profile.id } };
            const { profile: ne, ...re } = q;
            q = re;
          } else q.profile && Z && (q = { ...q, profile: { ...q.profile, id: Z.profile.id } });
          vr(D, G.sketchId, q);
        }
        kr(D, u, G.kind), Ve(D, Is(h));
        const B = { ...G };
        delete B.display;
        for (const Z of vs)
          delete B[Z];
        if (D.nodes[u] = { ...B, ...tr(h) }, M !== void 0) {
          const Z = D.nodes[G.source];
          if (Z.kind !== "extrusion")
            throw new Error(g("Only a plate drawn as a sketch has a thickness to change here. Change the body the sheet was made of."));
          D.nodes[Z.id] = { ...Z, distance: M };
        }
        p && r(D, u, p);
        for (const Z of f)
          r(D, Z.id, Z.display);
      });
    },
    /** Take an exact feature out again: its source takes its place. `above`: the features made on it, computed again. */
    removeExactFeature(u, h = []) {
      S("Remove exact feature", (p) => {
        if (p.nodes[u]?.kind !== "exact-feature")
          throw new Error(g("Select an exact feature"));
        kr(p, u, "exact-feature");
        const f = p.roots.find((T) => vc(p, T, u)), M = wf(p, u);
        for (const { id: T, display: D } of h)
          r(p, T, D);
        return [f === void 0 || f === u ? M : f];
      });
    },
    /** Bodies read from a STEP file by the exact kernel, as `exact-body` nodes in one Undo step
     * (document version 45). Only inside `withKernel`: the B-rep and display are the kernel's. */
    /** With `groups` (a STEP file's product structure), the bodies are grouped as the file
     * assembles them: each group lists the indices of its entries and of its parent group. */
    addExactBodies(u, h = "Import STEP", p = []) {
      if (!u.length)
        throw new Error(g("The STEP file holds no solid to import."));
      if (!o)
        throw new Error(g("Imported exact bodies can only be committed by the exact kernel."));
      u.forEach((M, T) => {
        if (M.copyOf && !(Number.isInteger(M.copyOf.source) && M.copyOf.source >= 0 && M.copyOf.source < T && !u[M.copyOf.source].copyOf))
          throw new Error(g("A repeated part must follow the body it repeats."));
      });
      const f = u.map((M) => M.id ?? ve());
      return S(h, (M) => {
        const T = u.some((G) => !G.copyOf && G.body.freeform) ? ji : u.some((G) => G.copyOf) ? Di : 45;
        Ve(M, T);
        const D = new Set(M.roots.map((G) => M.nodes[G].name));
        return u.forEach((G, B) => {
          if (Object.hasOwn(M.nodes, f[B]))
            throw new Error(g("Object identity already exists"));
          const Z = Mt(G.name.trim() || g("STEP body"), D);
          D.add(Z);
          const q = G.color && /^#[0-9a-fA-F]{6}$/.test(G.color) ? G.color : "#9aa7b4";
          if (G.copyOf) {
            const { position: ne, rotation: re } = G.copyOf.transform;
            M.nodes[f[B]] = { id: f[B], kind: "instance", instanceVersion: 1, source: f[G.copyOf.source], name: Z, color: q, transform: { position: [...ne], rotation: [...re], scale: [1, 1, 1] } };
          } else
            M.nodes[f[B]] = {
              ...Oi(G.body),
              id: f[B],
              name: Z,
              color: q,
              transform: { ...ht(), position: G.position ? [...G.position] : [0, 0, 0] }
            };
          M.roots.push(f[B]);
        }), p.length && kf(M, p, f), f;
      }), f;
    },
    /** Replace an existing exact-body's B-rep, display and saved freeform cage in one Undo step (P12d slice 1). */
    updateExactBody(u, h, p = "Edit freeform") {
      if (!o)
        throw new Error(g("Imported exact bodies can only be committed by the exact kernel."));
      S(p, (f) => {
        const M = f.nodes[u];
        if (M?.kind !== "exact-body")
          throw new Error(g("Select an exact body"));
        h.freeform && Ve(f, ji);
        const { name: T, color: D, transform: G, reference: B, role: Z, provenance: q, physics: ne } = M;
        f.nodes[u] = { ...Oi(h), id: u, name: T, color: D, transform: G, ...B ? { reference: B } : {}, ...Z ? { role: Z } : {}, ...q ? { provenance: q } : {}, ...ne ? { physics: ne } : {} };
      });
    },
    /** Commit display meshes the exact kernel computed for the current model, in one Undo step. */
    /** With `edges`, the feature's edges as they are named now (it was chosen before document version 59). */
    setExactFeatureDisplays(u) {
      u.length && S("Recompute exact features", (h) => {
        for (const { id: p, edges: f } of u)
          if (f) {
            const M = h.nodes[p];
            if (M?.kind !== "exact-feature")
              throw new Error(g("Select an exact feature"));
            h.nodes[p] = { ...M, edges: Vl(f, !0) };
          }
        for (const { id: p, display: f } of u)
          r(h, p, f);
      });
    },
    fragment(u = i) {
      return pl(s, u);
    },
    insert(u, h = [0, 0, 0], p = {}) {
      const f = dn(u);
      if (f.parametric && !p.mergeParameters)
        throw new Error(g("Enable parameter namespace merging when inserting a parametric model"));
      const M = p.replace ?? [];
      S(p.label ?? "Add shape", (T) => {
        if (M.length) {
          if (M.some((D) => !T.roots.includes(D)))
            throw new Error(g("Select a top-level body"));
          T.roots = T.roots.filter((D) => !M.includes(D)), T.joints && (T.joints = Xr(T.joints.filter((D) => T.roots.includes(D.bodyA) && T.roots.includes(D.bodyB)))), Zr(T);
        }
        return ia(T, f, (D) => {
          D.transform.position = D.transform.position.map((G, B) => G + h[B]);
        }, p.mergeParameters ? h : void 0, p.keepSuppressed);
      });
    },
    /** Records where bodies come from and under which licence (document version 56). Exports carry it. */
    recordLicence(u, h) {
      if (!u.length || u.some((p) => !s.roots.includes(p)))
        throw new Error(g("Select top-level bodies, or name them"));
      S("Record source and licence", (p) => {
        $n(p), p.version = Math.max(Ur, p.version);
        const f = new TextEncoder().encode(JSON.stringify(u.map((T) => s.nodes[T]))), M = Za(h, { bytes: f, format: "crispcad-body" }, "Recorded for the body as it was in CrispCAD at this time");
        p.provenance = { version: 1, records: [...(p.provenance?.records ?? []).map((T) => structuredClone(T)), M] };
        for (const T of u)
          p.nodes[T] = { ...p.nodes[T], provenance: [...p.nodes[T].provenance ?? [], M.id] };
        return [...u];
      });
    },
    /** Takes back licences the user recorded. Records from a library or an imported file stay. */
    clearRecordedLicence(u) {
      const h = new Set((s.version >= 5 ? s.provenance?.records ?? [] : []).filter((f) => f.asset.licence.review === "declared" && f.selectedFile.format === "crispcad-body").map((f) => f.id)), p = u.filter((f) => s.nodes[f]?.provenance?.some((M) => h.has(M)));
      return p.length && S("Remove recorded licence", (f) => {
        for (const M of p) {
          const { provenance: T, ...D } = f.nodes[M], G = T.filter((B) => !h.has(B));
          f.nodes[M] = { ...D, ...G.length ? { provenance: G } : {} };
        }
        return Ii(f), f.provenance?.records.length || delete f.provenance, [...u];
      }), p.length;
    },
    /** Standard parts (fasteners.ts) placed by world transforms, in one Undo step. Each fragment
     * root gets `transform` composed with its own. Returns the new root ids. */
    insertPlaced(u, h = "Insert standard parts") {
      if (!u.length)
        throw new Error(g("Nothing to insert"));
      const p = u.map((M) => dn(M.fragment));
      if (p.some((M) => M.parametric))
        throw new Error(g("Enable parameter namespace merging when inserting a parametric model"));
      let f = [];
      return S(h, (M) => (f = p.flatMap((T, D) => ia(M, T, (G) => {
        G.transform = Mf(u[D].transform, G.transform);
      })), f)), f;
    },
    /** Standard holes (`hole` nodes, document version 47) in one Undo step. With `target`, the
     * holes cut that top-level body: they join it when it is already a solid/hole union, otherwise
     * the body and the holes become one. Returns the hole ids. */
    addStandardHoles(u, h, p = "Add standard hole") {
      if (!u.length)
        throw new Error(g("Nothing to insert"));
      const f = u.map(() => ve());
      return S(p, (M) => {
        Ve(M, 47);
        const T = new Set(Object.values(M.nodes).map((q) => q.name));
        if (u.forEach((q, ne) => {
          const re = Mt(q.name ?? g`${q.hole.standard.thread} hole`, T);
          T.add(re), M.nodes[f[ne]] = { ...structuredClone(q.hole), id: f[ne], name: re, color: "#7d8794", role: "hole", transform: structuredClone(q.transform) };
        }), h === void 0)
          return M.roots.push(...f), f;
        const D = M.nodes[h];
        if (!D || !M.roots.includes(h))
          throw new Error(g("Choose a top-level body for the hole"));
        if (D.reference || D.role === "hole")
          throw new Error(g("Holes cut solid bodies, not reference helpers or other holes"));
        const G = JSON.stringify(D.transform) === JSON.stringify(ht());
        if (D.kind === "boolean" && D.useHoleRoles && G && D.inputs.length + f.length <= 100)
          return D.inputs = [...D.inputs, ...f], f;
        if (M.joints?.some((q) => q.bodyA === h || q.bodyB === h))
          throw new Error(g("Detach the selected bodies’ joints before combining them"));
        const B = ve(), Z = D.physics ?? sn();
        return M.nodes[B] = { id: B, kind: "boolean", operation: "union", inputs: [h, ...f], useHoleRoles: !0, name: D.name, color: D.color, transform: ht(), physics: { ...Z, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0 } }, D.name = Mt(g`${D.name} body`, T), M.roots.splice(M.roots.indexOf(h), 1, B), f;
      }), f;
    },
    add(u, h = {}) {
      const p = ve();
      return S(`Add ${u.kind}`, (f) => (f.nodes[p] = { ...structuredClone(u), id: p, name: Mt(h.name ?? `${u.kind[0].toUpperCase()}${u.kind.slice(1)}`, new Set(f.roots.map((M) => f.nodes[M].name))), color: h.color ?? "#eea52b", transform: structuredClone(h.transform ?? ht()) }, f.roots.push(p), [p])), p;
    },
    update(u, h) {
      S("Edit object", (p) => {
        if (!p.nodes[u])
          throw new Error(g("Object does not exist"));
        if (Tn(p, u), p.version >= 5 && "provenance" in h)
          throw new Error("Use attachProvenance to record sources");
        if ("program" in h)
          throw new Error(g("Use updateCode to edit a code program"));
        if ("generator" in h)
          throw new Error(g("Use shape regeneration to change generator inputs"));
        if (p.nodes[u].kind === "exact-body" && ["brep", "display", "measures", "origin", "bodyVersion"].some((M) => M in h))
          throw new Error(g("An imported exact body keeps its B-rep; import the STEP file again to replace it"));
        if (p.nodes[u].kind === "surface" && ["display", "surfaceVersion", "reference", ...zl].some((M) => M in h))
          throw new Error(g("A surface is a sheet: it stays a reference body. Change what it is made from with surface edit."));
        if (p.nodes[u].kind === "exact-feature" && ["display", "source", "others", "featureVersion", ...vs].some((M) => M in h))
          throw new Error(g("Edit an exact feature with Edit exact feature, or recompute it with the exact kernel"));
        if (h.id && h.id !== u || h.kind && h.kind !== p.nodes[u].kind)
          throw new Error(g("Cannot change object identity or kind"));
        h.physics?.massOverride !== void 0 && Ve(p, Ai), h.physics?.collisionMode !== void 0 && Ve(p, Ci);
        const f = Ul(p.nodes[u], { ...p.nodes[u], ...structuredClone(h) });
        Hr(p, f), p.nodes[u] = f;
      });
    },
    transform(u) {
      S("Transform selection", (h) => {
        for (const { id: p, transform: f } of u) {
          if (!h.nodes[p])
            throw new Error(g("Object does not exist"));
          Tn(h, p);
          const M = { ...h.nodes[p], transform: Bl(h.nodes[p], structuredClone(f)) };
          Hr(h, M), h.nodes[p] = M;
        }
      });
    },
    setRole(u, h = i) {
      S("Change solid/hole role", (p) => {
        const f = [...new Set(h)];
        if (!f.length || !f.every((M) => p.roots.includes(M)))
          throw new Error(g("Select a top-level body"));
        if (f.some((M) => p.nodes[M].reference))
          throw new Error(g("Reference helpers cannot be hole cutters"));
        if (u === "hole" && p.joints?.some((M) => f.includes(M.bodyA) || f.includes(M.bodyB)))
          throw new Error(g("Detach the selected bodies’ joints before changing them to holes"));
        p.version = Math.max(p.version, 7);
        for (const M of f)
          p.nodes[M] = { ...p.nodes[M], role: u };
        Zr(p);
      });
    },
    combine(u, h = i) {
      const p = [...new Set(h)], f = ve();
      return S(u === "subtract" ? "Subtract (first selected is the base)" : u, (M) => {
        if (p.length < 2 || !p.every((re) => M.roots.includes(re)))
          throw new Error(g("Select at least two top-level bodies"));
        if (p.some((re) => M.nodes[re].reference))
          throw new Error(g("Reference helpers cannot be combined into printable solids"));
        if (M.joints?.some((re) => p.includes(re.bodyA) || p.includes(re.bodyB)))
          throw new Error(g("Detach the selected bodies’ joints before combining them"));
        const T = u === "union" ? p.filter((re) => M.nodes[re].role === "hole") : [], D = p.filter((re) => !T.includes(re)), G = T.length > 0, B = D.length ? D : p, Z = B[0], q = M.nodes[Z].physics ?? sn();
        if (B.some((re) => {
          const H = M.nodes[re].physics ?? sn();
          return H.densityKgM3 !== q.densityKgM3 || H.friction !== q.friction || H.restitution !== q.restitution || H.motion !== q.motion;
        }))
          throw new Error(g("Combined solids must share density, contact material and motion type. Keep different materials as separate bodies."));
        M.nodes[f] = { id: f, kind: "boolean", operation: u, inputs: p, ...G ? { useHoleRoles: !0, ...D.length ? {} : { role: "hole" } } : {}, name: u[0].toUpperCase() + u.slice(1), color: M.nodes[Z].color, transform: ht(), physics: { ...q, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0, massOverride: void 0 } }, G && (M.version = Math.max(M.version, 7));
        const ne = Math.min(...p.map((re) => M.roots.indexOf(re)));
        return M.roots = M.roots.filter((re) => !p.includes(re)), M.roots.splice(ne, 0, f), [f];
      }), f;
    },
    separate(u) {
      S("Separate operands", (h) => {
        const p = h.nodes[u];
        if (p?.kind !== "boolean" || !h.roots.includes(u))
          throw new Error(g("Select a top-level operation"));
        if (h.joints?.some((f) => f.bodyA === u || f.bodyB === u))
          throw new Error(g("Detach this body’s joints before separating its operands"));
        if (JSON.stringify(p.transform) !== JSON.stringify(ht()))
          throw new Error(g("Reset the operation transform before separating its operands"));
        if (h.version >= 5 && p.provenance)
          for (const f of p.inputs)
            h.nodes[f].provenance = [.../* @__PURE__ */ new Set([...h.nodes[f].provenance ?? [], ...p.provenance])];
        return h.roots.splice(h.roots.indexOf(u), 1, ...p.inputs), delete h.nodes[u], Ii(h), h.parametric && (h.parametric.bindings = h.parametric.bindings.filter((f) => f.nodeId !== u)), [...p.inputs];
      });
    },
    duplicate(u = i) {
      S("Duplicate", (h) => {
        const p = u.filter((G) => h.roots.includes(G));
        if (!p.length)
          throw new Error(g("Select a top-level body"));
        const f = h.parametric?.bindings.slice() ?? [], M = [], T = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
        for (const G of p) {
          const B = /* @__PURE__ */ new Map(), Z = (re) => {
            if (B.has(re))
              return B.get(re);
            const H = ve();
            B.set(re, H);
            const se = mo(h.nodes[re]);
            if (se.id = H, se.kind === "boolean" && (se.inputs = se.inputs.map(Z)), (se.kind === "mirror" || se.kind === "split" || se.kind === "pattern" || se.kind === "exact-feature") && (se.source = Z(se.source)), se.kind === "exact-feature" && Object.assign(se, ks(se, (me) => B.get(me))), se.kind === "exact-feature" && se.sketchId && h.sketches?.[se.sketchId]) {
              const me = structuredClone(h.sketches[se.sketchId]);
              me.id = ve(), me.profile.id = ve(), delete me.artworkSourceId, delete me.artworkProfile, typeof me.plane == "object" && "face" in me.plane && (me.plane = { face: Xa(me.plane.face, (Oe) => B.get(Oe)) }), h.sketches[me.id] = me, se.sketchId = me.id;
            }
            if (Vs(se)) {
              let me = T.get(se.sketchId);
              if (!me) {
                me = ve(), T.set(se.sketchId, me);
                const Oe = structuredClone(h.sketches[se.sketchId]);
                Oe.id = me, Oe.profile.id = ve(), delete Oe.artworkSourceId, delete Oe.artworkProfile, h.sketches[me] = Oe;
              }
              se.sketchId = me;
            }
            return h.nodes[H] = se, H;
          }, q = Z(G), ne = h.nodes[q];
          ne.name = Mt(ne.name.replace(/(?: copy| Kopie)(?: \d+)?$/, "") + g(" copy"), new Set(h.roots.map((re) => h.nodes[re].name))), ne.transform.position[0] += 10, h.roots.push(q), M.push(q);
          for (const [re, H] of B)
            D.set(re, H);
          h.parametric && h.parametric.bindings.push(...f.filter((re) => B.has(re.nodeId)).map((re) => ({ ...re, nodeId: B.get(re.nodeId), expression: re.nodeId === G && re.property === "positionX" ? Fl(re.expression, h.parametric, 10) : re.expression })));
        }
        if (Wa(h, h, D), h.version >= 8 && h.tracers) {
          const G = h.tracers.slice();
          h.tracers.push(...G.filter((B) => D.has(B.bodyId)).map((B) => ({ ...structuredClone(B), id: ve(), bodyId: D.get(B.bodyId) })));
        }
        return h.joints && h.joints.push(...$c(h.joints.filter((G) => p.includes(G.bodyA) && p.includes(G.bodyB)), D, h.joints)), M;
      });
    },
    remove(u = i, h = "Delete") {
      S(h, (p) => {
        if (!u.some((f) => p.roots.includes(f)))
          throw new Error(g("Select a top-level body"));
        return p.roots = p.roots.filter((f) => !u.includes(f)), p.joints && (p.joints = Xr(p.joints.filter((f) => p.roots.includes(f.bodyA) && p.roots.includes(f.bodyB)))), Zr(p), [];
      });
    },
    setInitialVelocity(u, h, p) {
      S("Set initial velocity", (f) => {
        if (Pn(f), !f.roots.includes(u))
          throw new Error(g("Select a top-level body"));
        f.nodes[u].physics = { ...f.nodes[u].physics ?? sn(), initialVelocityMmS: [...h], initialAngularVelocityDps: [...p] };
      });
    },
    setSimulation(u) {
      S("Configure simulation", (h) => {
        Pn(h), (u.ignoreJointedCollisions !== void 0 || u.collisionExclusions !== void 0) && Ve(h, Ci), h.simulation = structuredClone(u);
      });
    },
    applyPhysicsMaterial(u, h = i) {
      S("Change physics material", (p) => {
        if (!h.length)
          throw new Error(g("Select a top-level body"));
        for (const f of h) {
          if (!p.roots.includes(f) || p.nodes[f].reference || p.nodes[f].role === "hole")
            throw new Error(g("Select a top-level body"));
          p.nodes[f].physics = Ll(p.nodes[f].physics ?? sn(), u);
        }
      });
    },
    /** Set or clear explicit mass, centre-of-mass or inertia overrides (document version 78). */
    setMassOverride(u, h) {
      S(h ? "Set mass override" : "Clear mass override", (p) => {
        if (!p.roots.includes(u) || p.nodes[u].reference || p.nodes[u].role === "hole")
          throw new Error(g("Select a top-level body"));
        const f = p.nodes[u].physics ?? sn();
        if (h === void 0) {
          const T = { ...f };
          delete T.massOverride, p.nodes[u].physics = T;
          return;
        }
        Ve(p, Ai);
        const M = {};
        h.massKg !== void 0 && (M.massKg = h.massKg), h.centerOfMassMm !== void 0 && (M.centerOfMassMm = [...h.centerOfMassMm]), h.inertiaKgMm2 !== void 0 && (M.inertiaKgMm2 = [...h.inertiaKgMm2]), p.nodes[u].physics = { ...f, massOverride: M };
      });
    },
    addJoint(u, h, p, f, M, T = {}) {
      let D = "";
      return S("Add connector", (G) => {
        Pn(G);
        const B = Ei(G, u, h, p, f, M, T);
        ["hinge", "slider"].includes(u) && (B.control = { port: Ga(G.joints ?? []) }), D = B.id, (G.joints ?? (G.joints = [])).push(B);
      }), D;
    },
    moveJoint(u, h, p) {
      S("Move connector", (f) => {
        const M = f.joints?.find((D) => D.id === u);
        if (!M)
          throw new Error(g("Unknown connector"));
        const T = Ei(f, M.kind, M.bodyA, M.bodyB, h, p);
        for (const D of ["anchorA", "anchorB", "axisA", "axisB"])
          M[D] = T[D];
      });
    },
    updateJoint(u, h) {
      S("Edit connector", (p) => {
        const f = p.joints?.find((M) => M.id === u);
        if (!f)
          throw new Error(g("Unknown connector"));
        (h.spring !== void 0 || h.drive !== void 0) && Ve(p, Rl), Object.assign(f, structuredClone(h)), "spring" in h && h.spring === void 0 && delete f.spring, "drive" in h && h.drive === void 0 && delete f.drive;
      });
    },
    /** Printer profiles (document version 69): one Undo step each. The active one sizes every script parameter that names a fit. */
    editPrinters(u, h, p = []) {
      O(u, h, p);
    },
    addPrinterProfile(u, h = !0) {
      const p = u.id ?? ve();
      return O("Add printer profile", (f) => {
        if (f.profiles.some((M) => M.id === p))
          throw new Error(g("That printer profile exists already"));
        f.profiles.push(structuredClone({ ...u, id: p })), h && (f.active = p);
      }), p;
    },
    /** Requirements kept in the model (document version 64): one Undo step each; returns the new one's id. */
    addRequirement(u) {
      const h = u.id ?? ve();
      return S("Add requirement", (p) => {
        Ve(p, u.face !== void 0 || u.direction !== void 0 ? Si : Pl), p.requirements = [...p.requirements ?? [], structuredClone({ ...u, id: h })];
      }), h;
    },
    updateRequirement(u, h) {
      S("Edit requirement", (p) => {
        const f = p.requirements ?? [], M = f.findIndex((D) => D.id === u);
        if (M < 0)
          throw new Error(g("No such requirement"));
        const T = { ...f[M], ...structuredClone(h) };
        for (const D of Object.keys(T))
          T[D] === void 0 && delete T[D];
        (T.face !== void 0 || T.direction !== void 0) && Ve(p, Si), p.requirements = f.map((D, G) => G === M ? T : D);
      });
    },
    /** Building instructions (document version 66): the whole block replaced in one Undo step; undefined removes it. */
    setInstructions(u, h = "Edit building steps") {
      S(h, (p) => {
        if (!u) {
          delete p.instructions;
          return;
        }
        Ve(p, u.steps.some((f) => f.view !== void 0) ? Ka : Ya), p.instructions = structuredClone(u), _l(p);
      });
    },
    removeRequirement(u) {
      S("Remove requirement", (h) => {
        const p = h.requirements ?? [];
        if (!p.some((M) => M.id === u))
          throw new Error(g("No such requirement"));
        const f = p.filter((M) => M.id !== u);
        f.length ? h.requirements = f : delete h.requirements;
      });
    },
    removeJoint(u) {
      S("Remove connector", (h) => {
        h.joints && (h.joints = Xr(h.joints.filter((p) => p.id !== u)));
      });
    },
    /** Couple two hinges as meshing gears: ω(second) = ratio · ω(first), relative to each hinge frame. */
    meshGears(u, h, p) {
      S("Mesh gears", (f) => {
        const M = f.joints?.find((D) => D.id === u), T = f.joints?.find((D) => D.id === h);
        if (M?.kind !== "hinge" || T?.kind !== "hinge" || M === T)
          throw new Error(g("Choose two different hinge connectors"));
        if (!Number.isFinite(p) || Math.abs(p) < 1e-3 || Math.abs(p) > 1e3)
          throw new Error(g("Gear ratio must be between 0.001 and 1000 in magnitude"));
        Pn(f), delete T.gearMesh, M.gearMesh = { joint: T.id, ratio: p };
      });
    },
    unmeshGears(u) {
      S("Unmesh gears", (h) => {
        const p = h.joints?.find((f) => f.id === u);
        if (!p?.gearMesh)
          throw new Error(g("This connector has no gear mesh"));
        delete p.gearMesh;
      });
    },
    addTracer(u, h, p = "#ef8354") {
      let f = "";
      return S("Add motion tracer", (M) => {
        Pn(M), f = ve(), (M.tracers ?? (M.tracers = [])).push({ id: f, bodyId: u, point: [...h], color: p });
      }), f;
    },
    removeTracer(u) {
      S("Remove motion tracer", (h) => {
        h.version >= 8 && (h.tracers = h.tracers?.filter((p) => p.id !== u));
      });
    },
    setMotorPort(u, h) {
      S("Configure motor port", (p) => {
        const f = p.joints?.find((M) => M.id === u);
        if (!f || !["hinge", "slider"].includes(f.kind))
          throw new Error(g("Unknown hinge joint"));
        h === null ? delete f.control : f.control = { port: h };
      });
    },
    detachJoints(u = i) {
      S("Detach joints", (h) => {
        h.joints && (h.joints = Xr(h.joints.filter((p) => !u.includes(p.bodyA) && !u.includes(p.bodyB))));
      });
    },
    undo() {
      const u = w.pop();
      if (!u)
        return;
      const h = c;
      $.push(L()), { document: s, selection: i, label: c } = u, a++, N({ version: 1, kind: "undo" }, `Undo: ${h}`), P();
    },
    redo() {
      const u = $.pop();
      u && (w.push(L()), { document: s, selection: i, label: c } = u, a++, N({ version: 1, kind: "redo" }, `Redo: ${c}`), P());
    },
    /** Takes another state of this project (from a connected agent) as one Undo step. */
    replaceDocument(u, h) {
      const p = dn(u);
      if (p.id !== s.id)
        throw new Error(g("The change belongs to another project."));
      S(h, (f) => {
        const M = f;
        for (const T of Object.keys(M))
          delete M[T];
        return Object.assign(M, structuredClone(p)), i.filter((T) => p.roots.includes(T));
      });
    },
    load(u) {
      s = Gr(typeof u == "string" ? ml(u) : dn(u)), l = !1, i = [], w.length = 0, $.length = 0, c = "Opened", a++, P();
    },
    serialize() {
      return Ba(s);
    },
    dispose() {
      b = !0, E.clear(), y.clear(), w.length = 0, $.length = 0;
    }
  };
  return ue;
}
const Ef = { stl: "sidecar", "3mf": "embedded", obj: "comments", urdf: "comments", mjcf: "comments", sdf: "comments", step: "comments", ldraw: "comments", dxf: "comments" }, js = (e, t) => e.roots.includes(t) && !e.nodes[t].reference && e.nodes[t].role !== "hole", Ec = (e) => typeof e == "string" && !!e.trim() && e.length <= 4096 && !/[\u0000-\u001f]/.test(e);
function Ac(e, t, n) {
  const o = dn(e), r = (n?.length ? n : o.roots).filter((w) => js(o, w)), s = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  if (o.version >= 5) {
    const w = ($) => {
      if (i.has($))
        return;
      i.add($);
      const E = o.nodes[$], y = [...E.provenance ?? []];
      s.push({ id: $, provenanceIds: y }), y.forEach((R) => a.add(R)), ic(E).forEach(w);
    };
    r.forEach(w);
  }
  const c = (o.version >= 5 ? o.provenance?.records ?? [] : []).filter((w) => a.has(w.id)), l = c.length > 0, b = Ef[t];
  return { format: t, rootIds: r, attributed: l, records: c, nodes: s, carrier: b, terms: sc(c), notesRequired: l && (b === "sidecar" || b === "embedded") };
}
function Af(e, t, n = {}) {
  const o = Ac(e, t, n.rootIds);
  if (o.terms.nonCommercial.length && !n.nonCommercial)
    throw new Js(o.terms.nonCommercial, "export");
  if (o.notesRequired && !Ec(n.modificationNotes))
    throw new Error(g("Describe changes since insertion accurately (modificationNotes), including when unchanged."));
  return o;
}
const hr = { value: -1 / 0, exact: !0 }, vo = { value: 1 / 0, exact: !1 }, eo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Xs = (e) => 1e-9 * (1 + Math.abs(e)), aa = /* @__PURE__ */ new WeakMap();
function Cf(e) {
  let t = aa.get(e);
  return t || (t = Cu(e), aa.set(e, t)), t;
}
function Os(e) {
  if (!e.length)
    return hr;
  const t = Math.max(...e.map((n) => n.value));
  return { value: t, exact: t === -1 / 0 || e.some((n) => n.exact && n.value >= t - Xs(t)) };
}
function Cc(e) {
  const [t, ...n] = e;
  return !t || t.value === -1 / 0 ? hr : { value: t.value, exact: t.exact && n.every((o) => o.value < t.value - Xs(t.value)) };
}
const Ic = (e) => ({ value: e.reduce((t, n) => t + n.value, 0), exact: e.every((t) => t.exact) }), jc = (e) => e.length === 1 ? e[0] : { value: Math.min(...e.map((t) => t.value)), exact: !1 };
function If(e) {
  const t = e * Math.PI / 180;
  return [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)];
}
function ca(e, t) {
  const n = Math.hypot(...e), [o, r, s] = e.map((b) => b / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), l = 1 - a;
  return [l * o * o + a, l * o * r - c * s, l * o * s + c * r, l * o * r + c * s, l * r * r + a, l * r * s - c * o, l * o * s - c * r, l * r * s + c * o, l * s * s + a];
}
const Yo = (e, t) => [e[0] * t[0] + e[3] * t[1] + e[6] * t[2], e[1] * t[0] + e[4] * t[1] + e[7] * t[2], e[2] * t[0] + e[5] * t[1] + e[8] * t[2]];
function qt(e, t) {
  const [n, o] = t;
  switch (e.kind) {
    case "empty":
      return hr;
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
      const [r, s, i, a] = If(e.angle);
      return qt(e.profile, [r * n + i * o, s * n + a * o]);
    }
    case "affine": {
      const r = e.matrix, s = qt(e.profile, [r[0] * n + r[3] * o, r[1] * n + r[4] * o]);
      return { value: s.value + n * r[2] + o * r[5], exact: s.exact };
    }
    case "offset": {
      const r = qt(e.profile, t);
      return e.distance >= 0 && e.round ? { value: r.value + e.distance * Math.hypot(n, o), exact: r.exact } : e.distance <= 0 ? { value: r.value, exact: e.distance === 0 && r.exact } : vo;
    }
    case "union":
    case "hull":
      return Os(e.profiles.map((r) => qt(r, t)));
    case "subtract":
      return Cc(e.profiles.map((r) => qt(r, t)));
    case "intersect":
      return jc(e.profiles.map((r) => qt(r, t)));
    case "minkowski":
      return Ic(e.profiles.map((r) => qt(r, t)));
    default:
      return vo;
  }
}
function Ft(e, t) {
  const [n, o, r] = t, s = Math.hypot(n, o);
  switch (e.kind) {
    case "empty":
      return hr;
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
        return { value: Au(Cf(e.smooth), t), exact: !0 };
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, eo(a, t));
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
        return vo;
      const i = qt(e.profile, [n, o]);
      return { value: i.value + Math.max(0, r * e.height), exact: i.exact };
    }
    case "revolve": {
      if (e.angle === 0)
        return hr;
      const i = Math.min(Math.abs(e.angle), 360) * Math.PI / 180, [a, c] = e.angle > 0 ? [0, i] : [-i, 0], l = (N) => n * Math.cos(N) + o * Math.sin(N), b = Math.atan2(o, n), w = (N) => i >= 2 * Math.PI - 1e-12 || [N - 2 * Math.PI, N, N + 2 * Math.PI].some((A) => A >= a && A <= c), $ = w(b) ? s : Math.max(l(a), l(c)), E = w(b + Math.PI) ? -s : Math.min(l(a), l(c)), y = Os([qt(e.profile, [$, r]), qt(e.profile, [E, r])]), R = qt(e.profile, [-1, 0]);
      return { value: y.value, exact: y.exact && R.exact && R.value <= Xs(0) };
    }
    case "move": {
      const i = Ft(e.shape, t);
      return { value: i.value + eo(t, e.vector), exact: i.exact };
    }
    case "scale":
      return Ft(e.shape, [n * e.vector[0], o * e.vector[1], r * e.vector[2]]);
    case "rotate": {
      let i = t;
      for (const [a, c] of [[[0, 0, 1], e.vector[2]], [[0, 1, 0], e.vector[1]], [[1, 0, 0], e.vector[0]]])
        c && (i = Yo(ca(a, c), i));
      return Ft(e.shape, i);
    }
    case "axisRotate":
      return Ft(e.shape, Yo(ca(e.vector, e.angle), t));
    case "mirror": {
      const i = Math.hypot(...e.vector);
      if (i < 1e-12)
        return Ft(e.shape, t);
      const a = e.vector.map((l) => l / i), c = 2 * eo(a, t);
      return Ft(e.shape, [n - c * a[0], o - c * a[1], r - c * a[2]]);
    }
    case "affine": {
      const i = e.matrix, a = Ft(e.shape, Yo([i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t));
      return { value: a.value + n * i[3] + o * i[7] + r * i[11], exact: a.exact };
    }
    case "repeat": {
      if (e.count < 1)
        return hr;
      const i = Ft(e.shape, t);
      return { value: i.value + Math.max(0, (e.count - 1) * eo(t, e.step)), exact: i.exact };
    }
    case "union":
    case "hull":
      return Os(e.shapes.map((i) => Ft(i, t)));
    case "subtract":
      return Cc(e.shapes.map((i) => Ft(i, t)));
    case "intersect":
      return jc(e.shapes.map((i) => Ft(i, t)));
    case "minkowski":
      return Ic(e.shapes.map((i) => Ft(i, t)));
    default:
      return vo;
  }
}
function Go(e) {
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
async function Oc(e, t) {
  const n = dn(e);
  if (n.version < 5)
    throw new Error("No recorded library provenance for selected geometry; legacy fields are opaque.");
  if (!["stl", "3mf"].includes(t.format) || typeof t.filename != "string" || !t.filename.trim() || t.filename.length > 240 || /[\u0000-\u001f\u007f/\\]/.test(t.filename) || !(t.format === "stl" ? /\.stl$/i : /\.model$/i).test(t.filename))
    throw new Error("Attribution requires an STL or 3MF model part filename without a path.");
  if (!(t.bytes instanceof Uint8Array) || !t.bytes.byteLength)
    throw new Error("Attribution requires nonempty export bytes.");
  if (!Ec(t.modificationNotes))
    throw new Error("Explicit export modification notes are required.");
  const o = [...t.rootIds ?? n.roots.filter((y) => js(n, y))];
  if (!o.length || new Set(o).size !== o.length || o.some((y) => !js(n, y)))
    throw new Error("Attribution requires distinct printable document roots.");
  const r = Ac(n, t.format, o), s = [...r.records], i = r.nodes.map(({ id: y, provenanceIds: R }) => ({ id: y, provenanceIds: [...R] }));
  if (!s.length)
    throw new Error("No recorded library provenance for selected geometry.");
  const a = t.bytes.slice(), { filename: c, format: l } = t, b = t.modificationNotes, w = new TextEncoder().encode(Ba(n)), [$, E] = await Promise.all([gr(a), gr(w)]);
  return {
    format: "brickwright-model-attribution",
    version: 1,
    scope: "recorded-library-provenance",
    geometryBinding: "caller-supplied-export",
    output: { filename: c, format: l, sha256: $, bytes: a.byteLength, units: "mm", modificationNotes: b },
    project: { id: n.id, title: n.title, sha256: E, hashEncoding: "utf8-serializeDocument" },
    rootIds: o,
    nodes: i,
    records: s,
    ...r.terms.nonCommercial.length ? { nonCommercialUseConfirmed: !0 } : {}
  };
}
function jf(e) {
  const t = [
    `Credits and licences for: ${e.project.title}`,
    "",
    `This model contains ${e.records.length} recorded source${e.records.length === 1 ? "" : "s"}. Keep these credits with the model when you share it.`,
    `Changes before this export: ${e.output.modificationNotes}`,
    ""
  ], n = sc(e.records);
  n.nonCommercial.length && t.push(`Non-commercial use only: ${n.nonCommercial.join(", ")}. Exported after the user confirmed non-commercial use.`, "");
  for (const { asset: o, selectedFile: r, modificationNotes: s } of e.records)
    t.push(`${o.title} (version ${o.version})`, `  Author: ${o.author}`, `  Licence: ${o.licence.spdx}`, `  Attribution: ${o.licence.attribution}`, `  Source: ${o.sourceUrl}`, `  File: ${r.url ?? r.path} (SHA-256 ${r.sha256})`, `  Changes when inserted: ${s}`, "");
  return t.join(`
`);
}
class la {
  constructor(t, n) {
    Le(this, "source");
    Le(this, "color");
    this.source = t, this.color = n;
  }
}
class rn {
  constructor(t, n) {
    Le(this, "points");
    Le(this, "source");
    this.points = t, this.source = n ?? `polygon2d([${t.map((o) => "[" + o.join(", ") + "]").join(", ")}])`;
  }
}
class to {
  constructor(t) {
    Le(this, "points");
    this.points = t;
  }
}
let Bn = class {
  constructor(t, n) {
    Le(this, "node");
    Le(this, "scope");
    this.node = t, this.scope = n;
  }
}, bn = class {
  constructor(t, n) {
    Le(this, "path");
    Le(this, "receiver");
    this.path = t, this.receiver = n;
  }
}, Of = class {
  constructor(t) {
    Le(this, "value");
    this.value = t;
  }
}, no = class {
  constructor(t) {
    Le(this, "parent");
    Le(this, "values", /* @__PURE__ */ new Map());
    Le(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
};
const Wo = Object.freeze({ steps: 2e4, loopIterations: 64, arrayItems: 256, callDepth: 32, astDepth: 128, astNodes: 8192 });
function Df(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new dr(g("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i = !1, a = !1;
  const c = (F, _, V = "invalid-source") => {
    throw new dr(F, _?.start ?? s, e, V);
  }, l = (F, _) => c(g`Unsupported JSCAD feature “${F}”`, _, "unsupported-feature"), b = (F) => {
    s = F.start, ++o > Wo.steps && c(g("JSCAD evaluation budget exceeded"), F, "resource-limit");
  };
  new TextEncoder().encode(e).length > ho.sourceBytes && c(g("Source exceeds 32 KiB"));
  let w;
  try {
    w = ac(e, { ecmaVersion: 2022, sourceType: "module" });
  } catch (F) {
    return F instanceof RangeError && c(g("JSCAD syntax nesting limit exceeded"), void 0, "resource-limit"), c(g("Invalid JavaScript syntax"), { start: F.pos ?? 0 });
  }
  const $ = [{ node: w, depth: 0 }];
  let E = 0;
  for (; $.length; ) {
    const F = $.pop();
    (++E > 8192 || F.depth > 128) && c(g("JSCAD syntax tree limit exceeded"), F.node, "resource-limit");
    for (const _ of Object.values(F.node))
      for (const V of Array.isArray(_) ? _ : [_])
        V && typeof V == "object" && typeof V.type == "string" && $.push({ node: V, depth: F.depth + 1 });
  }
  const y = (F) => (["__proto__", "prototype", "constructor"].includes(F) && l(F), F), R = () => /* @__PURE__ */ Object.create(null), N = (F) => typeof F == "object" && F !== null && Object.getPrototypeOf(F) === null, A = (F) => ((typeof F != "number" || !Number.isFinite(F) || Math.abs(F) > 1e9) && c(g("Expected a finite JSCAD number")), F), P = (F) => ((!Array.isArray(F) || F.length > Wo.arrayItems) && c(g("Expected a bounded JSCAD array")), F), L = (F, _ = 3) => {
    const V = P(F);
    return V.length !== _ && c(g`Expected a JSCAD vector with ${_} components`), V.map(A);
  }, S = (F) => (F.length > Wo.arrayItems && c(g("JSCAD array limit exceeded"), void 0, "resource-limit"), F), O = (F, _) => (F.length > ho.sourceBytes && c(g("JSCAD expanded source limit exceeded"), void 0, "resource-limit"), new la(F, _));
  function X(F) {
    const _ = [], V = ($e, U = 0) => {
      if (U > 32 && c(g("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray($e))
        for (const he of $e)
          V(he, U + 1);
      else $e instanceof la ? _.push($e) : c(g("Expected JSCAD solid geometry"));
      _.length > 256 && c(g("JSCAD array limit exceeded"), void 0, "resource-limit");
    };
    for (const $e of F)
      V($e);
    return _;
  }
  const ee = (F) => (F.length > ho.sourceBytes && c(g("JSCAD generated profile exceeds source budget"), void 0, "resource-limit"), new rn([], F)), W = (F, _) => (_.length || c(g("JSCAD construction returned no solids")), _.length === 1 && F !== "hull" ? _[0] : O(`${F}(${_.map((V) => V.source).join(", ")})`)), K = new no(), Y = R(), oe = R();
  Y.exports = oe, K.values.set("module", Y), K.values.set("exports", oe), K.values.set("require", new bn("require")), K.values.set("Math", new bn("Math")), K.values.set("undefined", void 0);
  function le(F, _) {
    y(_);
    const V = F.find(_);
    return V || c(g`Unknown JSCAD name “${_}”`), V.values.get(_);
  }
  function te(F, _) {
    if (y(_), F instanceof bn)
      return F.path === "Math" && _ === "PI" ? Math.PI : F.path === "Math" && _ === "E" ? Math.E : new bn(F.path ? `${F.path}.${_}` : _);
    if (Array.isArray(F)) {
      if (_ === "length")
        return F.length;
      if (["push", "concat", "map", "slice"].includes(_))
        return new bn(`array.${_}`, F);
      if (/^\d+$/.test(_))
        return F[Number(_)];
    }
    return N(F) ? F[_] : l(`property ${_}`);
  }
  function ue(F, _) {
    const V = F.computed ? f(F.property, _) : F.property.name;
    return typeof V != "string" && typeof V != "number" && l("computed property", F), y(String(V));
  }
  function u(F, _, V, $e = !1) {
    if (F.type === "Identifier") {
      y(F.name), V.values.set(F.name, _), $e && V.constants.add(F.name);
      return;
    }
    if (F.type === "AssignmentPattern") {
      u(F.left, _ === void 0 ? f(F.right, V) : _, V, $e);
      return;
    }
    if (F.type === "ObjectPattern") {
      for (const U of F.properties)
        (U.type !== "Property" || U.computed) && l("destructuring", U), u(U.value, te(_, String(U.key.name ?? U.key.value)), V, $e);
      return;
    }
    if (F.type === "ArrayPattern") {
      const U = P(_);
      F.elements.forEach((he, ge) => {
        he && u(he, U[ge], V, $e);
      });
      return;
    }
    l(F.type, F);
  }
  function h(F, _, V) {
    if (F.type === "Identifier") {
      const $e = V.find(y(F.name));
      $e || c(g`Unknown JSCAD name “${F.name}”`, F), $e.constants.has(F.name) && l("const reassignment", F), $e.values.set(F.name, _);
      return;
    }
    if (F.type === "MemberExpression") {
      const $e = f(F.object, V), U = ue(F, V);
      if (N($e)) {
        $e[U] = _;
        return;
      }
      if (Array.isArray($e) && /^\d+$/.test(U) && Number(U) < 256) {
        $e[Number(U)] = _;
        return;
      }
    }
    l("assignment target", F);
  }
  function p(F, _, V) {
    if (["===", "=="].includes(F))
      return _ === V;
    if (["!==", "!="].includes(F))
      return _ !== V;
    const $e = A(_), U = A(V);
    switch (F) {
      case "+":
        return A($e + U);
      case "-":
        return A($e - U);
      case "*":
        return A($e * U);
      case "/":
        return A($e / U);
      case "%":
        return A($e % U);
      case "**":
        return A($e ** U);
      case "<":
        return $e < U;
      case "<=":
        return $e <= U;
      case ">":
        return $e > U;
      case ">=":
        return $e >= U;
    }
    return l(F);
  }
  function f(F, _) {
    switch (b(F), F.type) {
      case "Literal":
        return F.value === null || ["boolean", "string", "number"].includes(typeof F.value) ? (typeof F.value == "number" && A(F.value), typeof F.value == "string" && F.value.length > 1024 && l("long string", F), F.value) : l("literal", F);
      case "Identifier":
        return le(_, F.name);
      case "ArrayExpression": {
        const V = [];
        for (const $e of F.elements)
          $e || l("array holes", F), $e.type === "SpreadElement" ? V.push(...P(f($e.argument, _))) : V.push(f($e, _)), S(V);
        return V;
      }
      case "ObjectExpression": {
        const V = R();
        for (const $e of F.properties) {
          if ($e.type === "SpreadElement") {
            const U = f($e.argument, _);
            if (!N(U))
              return l("object spread requires a record", $e);
            for (const [he, ge] of Object.entries(U))
              V[y(he)] = ge;
            continue;
          }
          ($e.type !== "Property" || $e.kind !== "init" || $e.method || $e.computed) && l("object property", $e), V[y(String($e.key.name ?? $e.key.value))] = f($e.value, _);
        }
        return V;
      }
      case "MemberExpression":
        return te(f(F.object, _), ue(F, _));
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return (F.async || F.generator) && l("async/generator", F), new Bn(F, _);
      case "CallExpression": {
        const V = f(F.callee, _), $e = [];
        for (const U of F.arguments)
          U.type === "SpreadElement" ? $e.push(...P(f(U.argument, _))) : $e.push(f(U, _)), S($e);
        return s = F.start, D(V, $e);
      }
      case "BinaryExpression":
        return p(F.operator, f(F.left, _), f(F.right, _));
      case "LogicalExpression": {
        const V = f(F.left, _);
        return F.operator === "&&" ? V && f(F.right, _) : F.operator === "||" ? V || f(F.right, _) : V ?? f(F.right, _);
      }
      case "ConditionalExpression":
        return f(f(F.test, _) ? F.consequent : F.alternate, _);
      case "UnaryExpression": {
        const V = f(F.argument, _);
        return F.operator === "!" ? !V : F.operator === "-" ? A(-A(V)) : F.operator === "+" ? A(V) : l(F.operator, F);
      }
      case "AssignmentExpression": {
        const V = F.operator === "=" ? f(F.right, _) : p(F.operator.slice(0, -1), f(F.left, _), f(F.right, _));
        return h(F.left, V, _), V;
      }
      case "UpdateExpression": {
        const V = A(f(F.argument, _)), $e = V + (F.operator === "++" ? 1 : -1);
        return h(F.argument, $e, _), F.prefix ? $e : V;
      }
      default:
        return l(F.type, F);
    }
  }
  function M(F, _) {
    for (const V of F)
      V.type === "FunctionDeclaration" && ((V.async || V.generator) && l("async/generator", V), _.values.set(y(V.id.name), new Bn(V, _)));
    for (const V of F) {
      const $e = T(V, _);
      if ($e)
        return $e;
    }
  }
  function T(F, _) {
    switch (b(F), F.type) {
      case "VariableDeclaration":
        for (const V of F.declarations)
          u(V.id, V.init ? f(V.init, _) : void 0, _, F.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        f(F.expression, _);
        return;
      case "ReturnStatement":
        return new Of(F.argument ? f(F.argument, _) : void 0);
      case "BlockStatement":
        return M(F.body, new no(_));
      case "EmptyStatement":
        return;
      case "IfStatement":
        return f(F.test, _) ? T(F.consequent, _) : F.alternate ? T(F.alternate, _) : void 0;
      case "ForStatement": {
        const V = new no(_);
        F.init && (F.init.type === "VariableDeclaration" ? T(F.init, V) : f(F.init, V));
        let $e = 0;
        for (; !F.test || f(F.test, V); ) {
          ++$e > 64 && c(g("JSCAD loop limit exceeded"), F, "resource-limit");
          const U = T(F.body, V);
          if (U)
            return U;
          F.update && f(F.update, V);
        }
        return;
      }
      case "ImportDeclaration":
        if (F.source.value !== "@jscad/modeling")
          return l(`import ${F.source.value}`, F);
        for (const V of F.specifiers)
          u(V.local, V.type === "ImportSpecifier" ? te(new bn(""), V.imported.name) : new bn(""), _);
        return;
      case "ExportNamedDeclaration":
        if (F.source)
          return l("re-export", F);
        if (F.declaration) {
          T(F.declaration, _);
          const V = Y.exports;
          if (!N(V))
            return l("module exports", F);
          if (F.declaration.type === "VariableDeclaration")
            for (const $e of F.declaration.declarations) {
              if ($e.id.type !== "Identifier")
                return l("export destructuring", $e);
              V[$e.id.name] = le(_, $e.id.name);
            }
          else
            V[F.declaration.id.name] = le(_, F.declaration.id.name);
        } else
          for (const V of F.specifiers) {
            if (!N(Y.exports))
              return l("module exports", F);
            Y.exports[V.exported.name] = le(_, V.local.name);
          }
        return;
      case "ExportDefaultDeclaration": {
        if (!N(Y.exports))
          return l("module exports", F);
        Y.exports.main = F.declaration.type === "FunctionDeclaration" ? new Bn(F.declaration, _) : f(F.declaration, _);
        return;
      }
      default:
        return l(F.type, F);
    }
  }
  function D(F, _) {
    ++r > 32 && c(g("JSCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (F instanceof Bn) {
        const U = new no(F.scope);
        return F.node.id && U.values.set(F.node.id.name, F), F.node.params.forEach((he, ge) => u(he, _[ge], U)), F.node.body.type === "BlockStatement" ? M(F.node.body.body, U)?.value : f(F.node.body, U);
      }
      if (!(F instanceof bn))
        return l("call target");
      let V = F.path;
      if (V === "require")
        return _.length !== 1 || _[0] !== "@jscad/modeling" ? l("require outside @jscad/modeling") : new bn("");
      if (/^transforms\.(mirror|scale)[XYZ]$/.test(V)) {
        const U = "XYZ".indexOf(V.at(-1));
        if (V.startsWith("transforms.mirror")) {
          const he = R();
          he.normal = [0, 0, 0].map((ge, pe) => pe === U ? 1 : 0), _ = [he, ..._], V = "transforms.mirror";
        } else {
          const he = A(_[0]);
          if (he <= 0)
            return l("axis scale requires a positive factor");
          _ = [[1, 1, 1].map((ge, pe) => pe === U ? he : 1), ..._.slice(1)], V = "transforms.scale";
        }
      }
      if (V.startsWith("transforms.")) {
        const U = [], he = (ge, pe = 0) => {
          pe > 32 && c(g("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(ge) ? ge.forEach((we) => he(we, pe + 1)) : (U.push(ge), S(U));
        };
        _.slice(1).forEach((ge) => he(ge)), _ = [_[0], ...U];
      }
      if (V.startsWith("Math.")) {
        const he = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot }[V.slice(5)];
        return he ? A(he(..._.map(A))) : l(V);
      }
      if (V === "utils.degToRad")
        return A(_[0]) * Math.PI / 180;
      if (V === "utils.radToDeg")
        return A(_[0]) * 180 / Math.PI;
      if (F.receiver) {
        const U = F.receiver;
        switch (V) {
          case "array.push":
            return S([...U, ..._]), U.push(..._), U.length;
          case "array.concat":
            return S(U.concat(..._.map((he) => Array.isArray(he) ? he : [he])));
          case "array.slice":
            return U.slice(_[0] === void 0 ? 0 : A(_[0]), _[1] === void 0 ? void 0 : A(_[1]));
          case "array.map":
            return S(U.map((he, ge) => D(_[0], [he, ge, U])));
        }
        return l(V);
      }
      if (V.startsWith("maths.vec2.")) {
        const U = V.slice(11);
        if (U === "create")
          return [0, 0];
        const he = P(_[0]);
        if (he.length !== 2)
          return l(V);
        let ge;
        if (U === "fromAngleRadians") {
          const pe = A(_[1]);
          ge = [Math.cos(pe), Math.sin(pe)];
        } else if (U === "normal") {
          const pe = L(_[1], 2);
          ge = [-pe[1], pe[0]];
        } else if (U === "scale") {
          const pe = L(_[1], 2), we = A(_[2]);
          ge = pe.map((je) => je * we);
        } else
          return l(V);
        return he[0] = A(ge[0]), he[1] = A(ge[1]), he;
      }
      if (["primitives.rectangle", "primitives.circle", "primitives.ellipse"].includes(V)) {
        const U = _[0] === void 0 ? R() : _[0];
        if (!N(U) || _.length > 1)
          return l(`${V} arguments`);
        const he = V === "primitives.rectangle", ge = he ? ["size", "center"] : ["radius", "center", "segments"];
        for (const Ee of Object.keys(U))
          if (!ge.includes(Ee))
            return l(`${V}.${Ee}`);
        const pe = L(U.center ?? [0, 0], 2), we = he ? L(U.size ?? [2, 2], 2) : V === "primitives.circle" ? [A(U.radius ?? 1), A(U.radius ?? 1)] : L(U.radius ?? [1, 1], 2);
        if (we.some((Ee) => Ee <= 0) && c(g("Expected positive JSCAD profile dimensions")), he) {
          const [Ee, Te] = we.map((ze) => ze / 2);
          return new rn([[-Ee, -Te], [Ee, -Te], [Ee, Te], [-Ee, Te]].map((ze) => ze.map((qe, Qe) => A(qe + pe[Qe]))));
        }
        const je = A(U.segments ?? 32);
        return (!Number.isInteger(je) || je < 3 || je > 256) && c(g("JSCAD profile segments must be an integer from 3 to 256")), new rn(Array.from({ length: je }, (Ee, Te) => {
          const ze = 2 * Math.PI * Te / je;
          return [A(pe[0] + we[0] * Math.cos(ze)), A(pe[1] + we[1] * Math.sin(ze))];
        }));
      }
      if (V.startsWith("transforms.") && _.slice(1).some((U) => U instanceof rn)) {
        const U = _.slice(1);
        if (!U.length || !U.every((Ee) => Ee instanceof rn))
          return l(`${V} mixed profiles/solids`);
        if (V === "transforms.transform") {
          const Ee = P(_[0]).map(A);
          if (Ee.length !== 16 || [Ee[2], Ee[6], Ee[14]].some((ze) => ze !== 0) || Ee[3] !== 0 || Ee[7] !== 0 || Ee[11] !== 0 || Ee[15] !== 1)
            return l("profile affine matrix");
          const Te = U.map((ze) => ee(`affine2d(${[Ee[0], Ee[4], Ee[12], Ee[1], Ee[5], Ee[13]].join(",")}, ${ze.source})`));
          return Te.length === 1 ? Te[0] : Te;
        }
        if (V === "transforms.mirror") {
          const Ee = _[0];
          if (!N(Ee) || Object.keys(Ee).some((xt) => !["normal", "origin"].includes(xt)))
            return l(V + " options");
          const Te = L(Ee.normal ?? [0, 0, 1]), ze = L(Ee.origin ?? [0, 0, 0]);
          if (ze[2] !== 0 || Te[2] !== 0 && (Te[0] !== 0 || Te[1] !== 0))
            return l("profile mirror outside XY plane");
          if (Te[2] !== 0)
            return _.length === 2 ? _[1] : _.slice(1);
          const [qe, Qe] = Te, Re = qe * qe + Qe * Qe;
          Re || c(g("Transform axis must be nonzero"));
          const We = [1 - 2 * qe * qe / Re, -2 * qe * Qe / Re, 0, -2 * qe * Qe / Re, 1 - 2 * Qe * Qe / Re, 0];
          We[2] = ze[0] - We[0] * ze[0] - We[1] * ze[1], We[5] = ze[1] - We[3] * ze[0] - We[4] * ze[1];
          const $t = U.map((xt) => ee(`affine2d(${We.join(",")}, ${xt.source})`));
          return $t.length === 1 ? $t[0] : $t;
        }
        const he = V.slice(11);
        let ge = [0, 0], pe = [1, 1], we = 0;
        if (he === "translate") {
          const Ee = P(_[0]);
          Ee.length === 3 && A(Ee[2]) === 0 ? ge = L(Ee.slice(0, 2), 2) : ge = L(Ee, 2);
        } else if (he === "translateX" || he === "translateY")
          ge[he === "translateX" ? 0 : 1] = A(_[0]);
        else if (he === "scale") {
          const Ee = P(_[0]);
          if (Ee.length > 3)
            return l("scale factor vector");
          if (pe = L([...Ee, ...Array(3 - Ee.length).fill(1)]).slice(0, 2), pe.some((Te) => Te === 0))
            return new rn([]);
        } else if (he === "rotateZ")
          we = A(_[0]);
        else if (he === "rotate") {
          const Ee = L(_[0]);
          if (Ee[0] !== 0 || Ee[1] !== 0)
            return l("profile rotation outside XY plane");
          we = Ee[2];
        } else
          return l(V);
        const je = U.map((Ee) => ee(`move2d(${ge.join(", ")}, rotate2d(${we * 180 / Math.PI}, scale2d(${pe.join(", ")}, ${Ee.source})))`));
        return je.length === 1 ? je[0] : je;
      }
      if (V === "geometries.geom3.create")
        return _.length ? l("geom3.create with polygons") : O("empty()");
      if (V === "primitives.polyhedron") {
        const U = _[0];
        if (!N(U) || Object.keys(U).some((we) => !["points", "faces", "orientation"].includes(we)) || _.length !== 1)
          return l("polyhedron options");
        const he = P(U.points).map((we) => L(we)), ge = P(U.faces).map((we) => P(we).map(A)), pe = U.orientation ?? "outward";
        return ["outward", "inward"].includes(pe) ? O(`polyhedron([${he.map((we) => "[" + we.join(",") + "]").join(",")}],[${ge.map((we) => "[" + (pe === "inward" ? [...we].reverse() : we).join(",") + "]").join(",")}])`) : l("polyhedron orientation");
      }
      if (V === "primitives.polygon") {
        const U = _[0];
        return !N(U) || Object.keys(U).some((he) => !["points", "closed"].includes(he)) || U.closed === !1 ? l("primitives.polygon options") : new rn(P(U.points).map((he) => L(he, 2)));
      }
      if (["maths.mat4.create", "maths.mat4.fromTranslation", "maths.mat4.fromScaling"].includes(V)) {
        const U = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        if (V === "maths.mat4.create")
          return _.length ? l(V) : U;
        const he = P(_[0]), ge = L(_[1]);
        if (he.length !== 16 || _.length !== 2)
          return l(V);
        if (V === "maths.mat4.fromTranslation")
          for (let pe = 0; pe < 3; pe++)
            U[12 + pe] = ge[pe];
        else
          for (let pe = 0; pe < 3; pe++)
            U[pe * 5] = ge[pe];
        return U.forEach((pe, we) => he[we] = pe), he;
      }
      if (V === "extrusions.slice.transform") {
        const U = P(_[0]).map(A), he = _[1];
        return _.length !== 2 || !(he instanceof to) || U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1 ? l("slice affine matrix") : new to(he.points.map((ge) => [0, 1, 2].map((pe) => A(U[pe] * ge[0] + U[4 + pe] * ge[1] + U[8 + pe] * ge[2] + U[12 + pe]))));
      }
      if (V === "extrusions.slice.fromPoints") {
        if (_.length !== 1)
          return l(V);
        const U = P(_[0]).map((he) => {
          const ge = P(he);
          return ge.length === 2 ? [...L(ge, 2), 0] : L(ge);
        });
        return U.length < 3 && c(g("Loft needs matching planar XY sections ordered along Z")), new to(U);
      }
      if (V === "extrusions.extrudeFromSlices") {
        const U = _[0];
        if (!N(U) || _.length !== 2 || Object.keys(U).some((we) => !["numberOfSlices", "callback", "capStart", "capEnd", "close", "repair"].includes(we)) || !(U.callback instanceof Bn))
          return l("extrudeFromSlices options/callback");
        if (U.capStart !== void 0 && U.capStart !== !0 || U.capEnd !== void 0 && U.capEnd !== !0 || U.close !== void 0 && U.close !== !1 || U.repair !== void 0 && typeof U.repair != "boolean")
          return l("uncapped or closed slice loft");
        const he = A(U.numberOfSlices ?? 2);
        (!Number.isInteger(he) || he < 2) && c(g("Loft needs matching planar XY sections ordered along Z")), he > 128 && c(g("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        const ge = [];
        let pe = 0;
        for (let we = 0; we < he; we++) {
          const je = D(U.callback, [we / (he - 1), we, _[1]]);
          if (je === null) {
            if (we === 0 || we === he - 1)
              return l("skipped loft end cap");
            continue;
          }
          if (!(je instanceof to))
            return l("extrudeFromSlices callback must return a slice or null");
          ge.push(je.points), pe += je.points.length, pe > 4096 && c(g("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        }
        if (ge.length >= 2) {
          const we = ge[0], je = we[0];
          if (we.reduce((Te, ze, qe) => {
            const Qe = we[(qe + 1) % we.length];
            return Te + (ze[0] - je[0]) * (Qe[1] - je[1]) - (Qe[0] - je[0]) * (ze[1] - je[1]);
          }, 0) * (ge.at(-1)[0][2] - je[2]) < 0)
            return l("inside-out slice loft");
        }
        return O(`loft([${ge.map((we) => "[" + we.map((je) => "[" + je.join(",") + "]").join(",") + "]").join(",")}])`);
      }
      if (V === "extrusions.extrudeLinear") {
        const U = _[0], he = _[1];
        return !N(U) || !(he instanceof rn) || Object.keys(U).some((ge) => !["height", "twistAngle", "twistSteps"].includes(ge)) || _.length !== 2 ? l("extrusions.extrudeLinear options/profile") : (A(U.twistAngle ?? 0) !== 0 && (a = !0), O(`extrudeProfile(${A(U.height ?? 1)}, ${he.source}, ${A(U.twistAngle ?? 0) * 180 / Math.PI}, ${A(U.twistSteps ?? 1)})`));
      }
      if (V === "extrusions.extrudeRotate") {
        const U = _[0], he = _[1];
        if (!N(U) || !(he instanceof rn) || Object.keys(U).some((we) => !["angle", "startAngle", "segments", "overflow"].includes(we)) || _.length !== 2 || U.overflow !== void 0 && U.overflow !== "cap")
          return l("extrusions.extrudeRotate options/profile");
        a = !0;
        const ge = A(U.angle ?? 2 * Math.PI), pe = A(U.startAngle ?? 0);
        return ge <= 0 || ge > 2 * Math.PI || pe < 0 || pe + ge > 2 * Math.PI + 1e-10 ? l("extrudeRotate angle interval") : O(`rotate([0,0,${pe * 180 / Math.PI}], revolve(${he.source}, ${ge * 180 / Math.PI}, ${A(U.segments ?? 12)}))`);
      }
      if (V === "geometries.geom2.create")
        return _.length ? l("geom2.create with sides") : ee("union2d()");
      if (["hulls.hull", "hulls.hullChain", "booleans.union", "booleans.subtract", "booleans.intersect"].includes(V)) {
        const U = [], he = (ge) => {
          Array.isArray(ge) ? ge.forEach(he) : U.push(ge);
        };
        if (_.forEach(he), U.some((ge) => ge instanceof rn)) {
          if (!U.every((we) => we instanceof rn))
            return l("mixed 2D profiles and 3D solids");
          const ge = U, pe = V === "hulls.hull" ? "hull2d" : V === "booleans.subtract" ? "subtract2d" : V === "booleans.intersect" ? "intersect2d" : "union2d";
          return V === "hulls.hullChain" ? ge.length < 2 ? l("hullChain needs two profiles") : ee(`union2d(${ge.slice(1).map((we, je) => `hull2d(${ge[je].source},${we.source})`).join(",")})`) : ee(`${pe}(${ge.map((we) => we.source).join(",")})`);
        }
        if (V === "hulls.hullChain") {
          const ge = X(_);
          return ge.length < 2 ? l("hullChain needs two solids") : W("union", ge.slice(1).map((pe, we) => W("hull", [ge[we], pe])));
        }
      }
      if (V === "hulls.hull")
        return W("hull", X(_));
      const $e = { "booleans.union": "union", "booleans.subtract": "subtract", "booleans.intersect": "intersect" };
      if ($e[V])
        return W($e[V], X(_));
      if (V === "colors.colorize") {
        i = !0;
        const U = L(_[0], Array.isArray(_[0]) ? _[0].length : 3);
        if (U.length < 3 || U.length > 4 || U.some((pe) => pe < 0 || pe > 1) || U.length === 4 && U[3] !== 1)
          return l("colorize alpha/color");
        const he = "#" + U.slice(0, 3).map((pe) => Math.round(pe * 255).toString(16).padStart(2, "0")).join(""), ge = X(_.slice(1)).map((pe) => O(pe.source, he));
        return ge.length === 1 ? ge[0] : ge;
      }
      if (V === "primitives.torus") {
        const U = _[0] === void 0 ? R() : _[0];
        if (!N(U) || _.length > 1 || Object.keys(U).some((pe) => !["innerRadius", "outerRadius", "innerSegments", "outerSegments", "innerRotation", "outerRotation", "startAngle"].includes(pe)))
          return l("torus options");
        const he = A(U.outerRotation ?? 2 * Math.PI), ge = A(U.startAngle ?? 0);
        return he <= 0 || he > 2 * Math.PI || ge < 0 || ge >= 2 * Math.PI ? l("torus angle interval") : O(`torus(${A(U.outerRadius ?? 4)},${A(U.innerRadius ?? 1)},${A(U.innerSegments ?? 32)},${A(U.outerSegments ?? 32)},${A(U.innerRotation ?? 0) * 180 / Math.PI},${he * 180 / Math.PI},${ge * 180 / Math.PI})`);
      }
      if (V === "primitives.ellipsoid" || V === "primitives.roundedCylinder") {
        const U = _[0] === void 0 ? R() : _[0], he = V === "primitives.ellipsoid";
        if (!N(U) || _.length > 1 || Object.keys(U).some((pe) => !(he ? ["radius", "center", "segments"] : ["radius", "height", "roundRadius", "center", "segments"]).includes(pe)))
          return l(V + " options");
        let ge = he ? `ellipsoid(${L(U.radius ?? [1, 1, 1]).join(",")},${A(U.segments ?? 32)})` : `roundedCylinder(${A(U.radius ?? 1)},${A(U.height ?? 2)},${A(U.roundRadius ?? 0.2)},${A(U.segments ?? 32)})`;
        return !he && U.roundRadius === 0 && (ge = `cylinder(${A(U.radius ?? 1)},${A(U.height ?? 2)},32)`), U.center !== void 0 && (ge = `move([${L(U.center).join(",")}],${ge})`), O(ge);
      }
      if (V.startsWith("primitives.")) {
        const U = _[0] === void 0 ? R() : _[0];
        if (!N(U) || _.length > 1)
          return l(`${V} arguments`);
        const he = V.slice(11), ge = he === "cuboid" ? ["size", "center"] : he === "cube" ? ["size", "center"] : he === "cylinder" ? ["radius", "height", "segments", "center"] : he === "sphere" ? ["radius", "segments", "center"] : he === "cylinderElliptic" ? ["startRadius", "endRadius", "height", "segments", "center", "startAngle", "endAngle"] : [];
        if (!ge.length)
          return l(V);
        for (const je of Object.keys(U))
          if (!ge.includes(je))
            return l(`${V}.${je}`);
        const pe = A(U.segments ?? 32);
        let we;
        if (he === "cube") {
          const je = A(U.size ?? 2);
          we = `box(${je}, ${je}, ${je})`;
        } else if (he === "cuboid")
          we = `box(${L(U.size ?? [2, 2, 2]).join(", ")})`;
        else if (he === "cylinderElliptic") {
          const je = L(U.startRadius ?? [1, 1], 2), Ee = L(U.endRadius ?? [1, 1], 2), Te = U.startAngle !== void 0 || U.endAngle !== void 0;
          if ([je, Ee].some((ze) => ze.some((qe) => qe === 0) && ze.some((qe) => qe > 0)))
            return l("cylinderElliptic line end");
          if (Te || je[0] !== je[1] || Ee[0] !== Ee[1]) {
            if (!Number.isInteger(pe))
              return l("fractional elliptic tessellation");
            const ze = A(U.startAngle ?? 0), qe = A(U.endAngle ?? 2 * Math.PI);
            if (ze < 0 || qe < 0)
              return l(g("Negative elliptical angles are not supported"));
            const Qe = 2 * Math.PI;
            let Re = qe % Qe - ze % Qe;
            Re <= 0 && (Re += Qe);
            const We = Math.floor(pe * Re / Qe);
            if (We < 1)
              return l(g("Elliptical sector needs at least one angular segment"));
            we = `ellipticFrustum(${je.join(",")},${Ee.join(",")},${A(U.height ?? 2)},${pe}${Te ? `,${ze * 180 / Math.PI},${(Re === Qe ? ze : qe) * 180 / Math.PI},${We}` : ""})`;
          } else
            we = `frustum(${je[0]},${Ee[0]},${A(U.height ?? 2)},${pe})`;
        } else he === "cylinder" ? we = `cylinder(${A(U.radius ?? 1)}, ${A(U.height ?? 2)}, ${pe})` : we = `sphere(${A(U.radius ?? 1)}, ${pe})`;
        return U.center !== void 0 && (we = `move([${L(U.center).join(", ")}], ${we})`), O(we);
      }
      if (V === "transforms.transform") {
        const U = P(_[0]).map(A);
        if (U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1)
          return l("affine matrix");
        const he = [U[0], U[4], U[8], U[12], U[1], U[5], U[9], U[13], U[2], U[6], U[10], U[14]], ge = X(_.slice(1)).map((pe) => O(`affine([${he.join(",")}],${pe.source})`, pe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      if (V === "transforms.mirror") {
        const U = _[0];
        if (!N(U) || Object.keys(U).some((we) => !["normal", "origin"].includes(we)))
          return l(V + " options");
        const he = L(U.normal ?? [0, 0, 1]), ge = L(U.origin ?? [0, 0, 0]), pe = X(_.slice(1)).map((we) => O(`move([${ge.join(",")}],mirror([${he.join(",")}],move([${ge.map((je) => -je).join(",")}],${we.source})))`, we.color));
        return pe.length === 1 ? pe[0] : pe;
      }
      if (V.startsWith("transforms.")) {
        const U = V.slice(11), he = U.startsWith("translate") ? "move" : U.startsWith("rotate") ? "rotate" : U === "scale" ? "scale" : void 0;
        if (!he)
          return l(V);
        let ge;
        if (U === "scale") {
          const we = P(_[0]);
          if (we.length > 3)
            return l("scale factor vector");
          ge = L([...we, ...Array(3 - we.length).fill(1)]);
        } else if (["translate", "rotate"].includes(U))
          ge = L(_[0]);
        else if (/^(translate|rotate)[XYZ]$/.test(U))
          ge = [0, 0, 0], ge["XYZ".indexOf(U.at(-1))] = A(_[0]);
        else
          return l(V);
        he === "rotate" && (ge = ge.map((we) => we * 180 / Math.PI));
        const pe = X(_.slice(1)).map((we) => O(`${he}([${ge.join(", ")}], ${we.source})`, we.color));
        return pe.length === 1 ? pe[0] : pe;
      }
      return l(V);
    } finally {
      r--;
    }
  }
  M(w.body, K);
  const G = y(n.entryPoint ?? "main"), B = Y.exports, Z = B instanceof Bn && G === "main" ? B : N(B) ? B[G] : void 0;
  Z instanceof Bn || c(g`JSCAD file must export the function “${G}”`);
  const q = R(), ne = {}, re = /* @__PURE__ */ new Map();
  if (N(B) && B.getParameterDefinitions) {
    const F = P(D(B.getParameterDefinitions, []));
    for (const _ of F)
      (!N(_) || typeof _.name != "string") && c(g("Invalid JSCAD parameter definition")), _.type !== "group" && (y(_.name), ["number", "boolean", "string"].includes(typeof _.initial) || c(g("JSCAD parameter needs a scalar initial value")), Object.hasOwn(q, _.name) && c(g("Duplicate JSCAD parameter definition")), re.set(_.name, _), q[_.name] = _.initial, ne[_.name] = _.initial);
  }
  for (const [F, _] of Object.entries(t)) {
    Object.hasOwn(q, F) || c(g`Unknown JSCAD parameter “${F}”`);
    let V = _;
    typeof q[F] == "number" && typeof _ == "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(_.trim()) && (V = Number(_)), typeof q[F] == "boolean" && typeof _ == "string" && ["true", "false"].includes(_.trim()) && (V = _.trim() === "true"), typeof V != typeof q[F] && c(g`Invalid JSCAD parameter “${F}”`), typeof V == "number" && A(V), q[F] = V, ne[F] = V;
  }
  for (const [F, _] of re) {
    const V = q[F];
    typeof V == "number" && (_.type === "int" && !Number.isInteger(V) || typeof _.min == "number" && V < _.min || typeof _.max == "number" && V > _.max) && c(g`JSCAD parameter “${F}” is outside its declared range`), Array.isArray(_.values) && !_.values.includes(V) && c(g`Invalid JSCAD parameter “${F}”`);
  }
  const H = n.arguments ? [...n.arguments] : [q];
  if (n.arguments) {
    H.length > 64 && c(g("JSCAD argument limit exceeded"));
    for (const F of H)
      typeof F == "number" ? A(F) : (typeof F != "string" && typeof F != "boolean" || typeof F == "string" && F.length > 1024) && c(g("Invalid JSCAD entry argument"));
  }
  const se = X([D(Z, H)]);
  se.length || c(g("JSCAD construction returned no solids"));
  const me = [g("JSCAD conversion is an evaluated snapshot; keep the original source for parametric edits.")];
  a && me.push(g("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.")), se.length > 1 && me.push(g("Multiple JSCAD outputs are combined into one rigid body in the code editor.")), i && me.push(g("Only whole-output JSCAD colours are retained in conversion metadata; face colours are not converted."));
  const Oe = me.map((F, _) => ({ id: _ === 0 ? "jscad.parameters.snapshot" : F === g("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.") ? "jscad.extrusion.tessellation" : F === g("Multiple JSCAD outputs are combined into one rigid body in the code editor.") ? "jscad.outputs.combined" : "jscad.appearance.face-colours", message: F })), Ye = (F) => {
    const _ = { version: 1, language: "brickwright-cad-script", parameters: {}, source: `// Converted JSCAD snapshot. Units: millimetres; rotations converted to degrees.
${Oe.map((V) => "// Import notice: " + JSON.stringify(V)).join(`
`)}
return ${F.source.replace(/,\s*(?=(?:box|cylinder|sphere|move|rotate|scale|union|subtract|intersect)\()/g, `,
  `)};
` };
    try {
      Zt(_);
    } catch (V) {
      c(g`Converted JSCAD construction: ${V instanceof dr ? V.detail : V instanceof Error ? V.message : String(V)}`, Z.node);
    }
    return _;
  };
  return { program: Ye(W("union", se)), outputs: se.map((F) => ({ program: Ye(F), ...F.color ? { color: F.color } : {} })), warnings: me, notices: Oe, parameters: ne, evaluatedSnapshot: !0 };
}
const Lr = 60, Nf = /* @__PURE__ */ new Set([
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
function Tf(e) {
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
      const l = e[t];
      if (l === '"') {
        for (t++; t < e.length && e[t] !== '"'; t++)
          e[t] === "\\" && t++;
        continue;
      }
      if (l === "(" || l === "[")
        c++;
      else if (l === ")" || l === "]") {
        if (!c)
          break;
        c--;
      } else if (l === "," && !c)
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
    return lr(i, a);
  }
  const s = o();
  if (typeof s == "string")
    throw new SyntaxError("Expected a CAD Script call");
  return s;
}
const lr = (e, t) => ({ name: e, args: t, text: `${e}(${t.map((n) => typeof n == "string" ? n : n.text).join(", ")})` });
function yo(e) {
  const t = e.args.map((n) => typeof n == "string" ? n : yo(n));
  if (e.name === "union" && t.length > Lr)
    return yo(lr("union", ua(t).map((n) => n.length === 1 ? n[0] : lr("union", n))));
  if (e.name === "subtract" && t.length > Lr) {
    const [n, ...o] = t;
    return lr("subtract", [n, ...ua(o).map((r) => r.length === 1 ? r[0] : yo(lr("union", r)))]);
  }
  return lr(e.name, t);
}
const ua = (e) => Array.from({ length: Math.ceil(e.length / Lr) }, (t, n) => e.slice(n * Lr, (n + 1) * Lr));
function _f(e) {
  const t = yo(Tf(e)), n = /* @__PURE__ */ new Map(), o = (l) => {
    const b = (n.get(l.text) ?? 0) + 1;
    if (n.set(l.text, b), b === 1)
      for (const w of l.args)
        typeof w != "string" && o(w);
  };
  o(t);
  const r = /* @__PURE__ */ new Map(), s = [], i = ho.statements - 1, a = (l) => {
    const b = r.get(l.text);
    if (b)
      return b;
    const w = `${l.name}(${l.args.map((E) => typeof E == "string" ? E : a(E)).join(", ")})`;
    if (l === t || n.get(l.text) < 2 || !Nf.has(l.name) || w.length < 24 || s.length >= i)
      return w;
    const $ = `part${r.size + 1}`;
    return r.set(l.text, $), s.push(`let ${$} = ${w};`), $;
  }, c = a(t);
  return [...s, `return ${c};`].join(`
`);
}
const Ds = 24, Pf = 0.01, Rf = 64, zt = (e, t) => [e[0] - t[0], e[1] - t[1]], Wn = (e) => Math.hypot(e[0], e[1]), En = (e) => {
  const t = Wn(e);
  return [e[0] / t, e[1] / t];
};
function Zs(e, t, n = Ds, o = Pf, r = Rf) {
  const s = Math.abs(t), i = Math.ceil(n * s / Math.PI), a = e > o && s > 1e-9 ? Math.ceil(s / (2 * Math.acos(Math.max(-1, 1 - o / e)))) : 2, c = Math.max(2, Math.min(r, Math.max(i, a)));
  return c % 2 === 1 && c < r ? c + 1 : c;
}
function Dc(e, t, n, o) {
  const r = Wn(zt(e, n)), s = Math.atan2(e[1] - n[1], e[0] - n[0]), i = Zs(r, o), a = zt(t, n), c = Math.sign(o);
  return { points: Array.from({ length: i }, (l, b) => b === i - 1 ? t : [n[0] + r * Math.cos(s + o * (b + 1) / i), n[1] + r * Math.sin(s + o * (b + 1) / i)]), tangent: En([-a[1] * c, a[0] * c]) };
}
function Hs(e, t, n) {
  const o = zt(t, e), r = Wn(o), s = En(o);
  if (Math.abs(n) < 1e-12)
    return { points: [t], tangent: s };
  const i = Math.abs(n), a = (r * r / 4 + i * i) / (2 * i), c = [-s[1], s[0]], l = Math.sign(n), b = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2], w = [b[0] + c[0] * l * (i - a), b[1] + c[1] * l * (i - a)];
  return Dc(e, t, w, -l * 4 * Math.atan(2 * i / r));
}
const Lf = (e, t, n) => Hs(e, t, -n * Wn(zt(t, e)) / 2);
function Ff(e, t, n) {
  const o = Wn(zt(t, e)) / 2, r = Math.abs(n);
  if (!(o < 1e-9 || r < o - 1e-9))
    return Hs(e, t, Math.sign(n) * (r - Math.sqrt(Math.max(0, r * r - o * o))));
}
function Bf(e, t, n) {
  const o = En(n), r = zt(t, e), s = [-o[1], o[0]], i = s[0] * r[0] + s[1] * r[1], a = o[0] * r[0] + o[1] * r[1];
  if (Math.abs(i) < 1e-9 * Math.max(1, Wn(r)) && a > 0)
    return { points: [t], tangent: o };
  const c = (r[0] * r[0] + r[1] * r[1]) / (2 * i), l = [e[0] + s[0] * c, e[1] + s[1] * c];
  return Dc(e, t, l, 2 * Math.atan2(i, a));
}
function zf(e) {
  const n = Array.from({ length: 32 }, (r, s) => {
    let i = e;
    const a = (s + 1) / 32;
    for (; i.length > 1; )
      i = i.slice(1).map((c, l) => [i[l][0] + (c[0] - i[l][0]) * a, i[l][1] + (c[1] - i[l][1]) * a]);
    return i[0];
  });
  n[31] = e.at(-1);
  let o = e.length - 2;
  for (; o > 0 && Wn(zt(e.at(-1), e[o])) < 1e-12; )
    o--;
  return { points: n, tangent: En(zt(e.at(-1), e[o])) };
}
function Uf(e, t, n, o, r, s) {
  const i = r * Math.PI / 180, a = Math.cos(i), c = Math.sin(i);
  return Array.from({ length: s }, (l, b) => {
    const w = 2 * Math.PI * b / s, $ = n * Math.cos(w), E = o * Math.sin(w);
    return [e + $ * a - E * c, t + $ * c + E * a];
  });
}
function Vf(e, t, n, o, r, s, i) {
  const a = r * Math.PI / 180, c = Math.cos(a), l = Math.sin(a), b = (e[0] - t[0]) / 2, w = (e[1] - t[1]) / 2, $ = c * b + l * w, E = -l * b + c * w, y = Math.max(1, Math.sqrt($ * $ / (n * n) + E * E / (o * o)));
  n *= y, o *= y;
  const R = Math.sqrt(Math.max(0, (n * n * o * o - n * n * E * E - o * o * $ * $) / (n * n * E * E + o * o * $ * $))) * (s === !i ? -1 : 1), N = R * n * E / o, A = -R * o * $ / n, P = [c * N - l * A + (e[0] + t[0]) / 2, l * N + c * A + (e[1] + t[1]) / 2], L = Math.atan2((E - A) / o, ($ - N) / n), S = Math.atan2((-E - A) / o, (-$ - N) / n);
  let O = S - L;
  i && O > 0 && (O -= 2 * Math.PI), !i && O < 0 && (O += 2 * Math.PI);
  const X = (oe) => [P[0] + n * Math.cos(oe) * c - o * Math.sin(oe) * l, P[1] + n * Math.cos(oe) * l + o * Math.sin(oe) * c], ee = Zs(Math.max(n, o), O), W = Math.sign(O), K = -n * Math.sin(S) * W, Y = o * Math.cos(S) * W;
  return { points: Array.from({ length: ee }, (oe, le) => le === ee - 1 ? t : X(L + O * (le + 1) / ee)), tangent: En([K * c - Y * l, K * l + Y * c]) };
}
function Jf(e, t, n, o, r) {
  const s = r * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = n / 2, l = [];
  for (const [b, w] of [[o / 2, -Math.PI / 2], [-o / 2, Math.PI / 2]])
    for (let $ = 0; $ <= Ds; $++) {
      const E = w + Math.PI * $ / Ds, y = b + c * Math.cos(E), R = c * Math.sin(E);
      l.push([e + y * i - R * a, t + y * a + R * i]);
    }
  return l;
}
const qf = (e) => e.reduce((t, n, o) => {
  const r = e[(o + 1) % e.length];
  return t + n[0] * r[1] - r[0] * n[1];
}, 0) / 2;
function Kf(e, t) {
  const n = Math.sign(qf(e)), o = e.length, r = e.map((s, i) => {
    const a = En(zt(s, e[(i + o - 1) % o])), c = En(zt(e[(i + 1) % o], s)), l = [-a[1] * n, a[0] * n], b = [-c[1] * n, c[0] * n], w = 1 + l[0] * b[0] + l[1] * b[1];
    return w < 1e-6 ? [NaN, NaN] : [s[0] + t * (l[0] + b[0]) / w, s[1] + t * (l[1] + b[1]) / w];
  });
  for (let s = 0; s < o; s++) {
    const i = zt(e[(s + 1) % o], e[s]), a = zt(r[(s + 1) % o], r[s]);
    if (!(i[0] * a[0] + i[1] * a[1] > 1e-9))
      return;
  }
  return r;
}
function Yf(e, t) {
  const n = t / 2, o = [], r = [];
  for (let s = 0; s < e.length; s++) {
    const i = s ? En(zt(e[s], e[s - 1])) : void 0, a = s + 1 < e.length ? En(zt(e[s + 1], e[s])) : void 0, c = i ?? a, l = a ?? i, b = 1 + c[0] * l[0] + c[1] * l[1];
    if (b < 2 / 64)
      return;
    const w = [-(c[1] + l[1]) * n / b, (c[0] + l[0]) * n / b];
    o.push([e[s][0] + w[0], e[s][1] + w[1]]), r.unshift([e[s][0] - w[0], e[s][1] - w[1]]);
  }
  return [...o, ...r];
}
const Fr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Nc = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], fa = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ns = (e) => Math.hypot(e[0], e[1], e[2]), Tc = (e) => {
  const t = Ns(e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
}, Gf = (e, t) => e.map((n) => Fr(n, t) + n[3]), Wf = (e, t) => e.map((n) => Fr(n, t)), un = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
};
function Xf(e, t) {
  const n = [0, 1, 2].map((l) => t.map((b) => b[l])), o = Ns(n[0]), r = 1e-9 * Math.max(1, o * o);
  if (n.some((l) => Math.abs(Ns(l) - o) > r) || Math.abs(Fr(n[0], n[1])) + Math.abs(Fr(n[0], n[2])) + Math.abs(Fr(n[1], n[2])) > r)
    return;
  const s = e.patch, i = (l) => Gf(t, l), a = (l) => Tc(Wf(t, l)), c = s.kind === "segment" ? { kind: s.kind, a: i(s.a), b: i(s.b) } : s.kind === "circle" ? { kind: s.kind, center: i(s.center), axis: a(s.axis), radius: s.radius * o } : s.kind === "disc" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal), radius: s.radius * o } : s.kind === "plane" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal) } : s.kind === "prism" ? { ...s, origin: i(s.origin), x: a(s.x), y: a(s.y), axis: a(s.axis), from: s.from * o, to: s.to * o, outlines: s.outlines.map((l) => l.map((b) => b.map((w) => w * o))) } : { ...s, origin: i(s.origin), axis: a(s.axis), radius: s.radius * o, from: s.from * o, to: s.to * o };
  return { ...e, patch: c };
}
function Zf(e, t, n) {
  const o = [], r = (a, c, l) => [[e, t][a][0], [e, t][c][1], [e, t][l][2]], s = (a, c, l) => o.push({ owners: [], slot: a, patch: { kind: "segment", a: c, b: l } });
  for (const [a, c] of [[0, 0], [1, 0], [1, 1], [0, 1]])
    s("corner", r(a, c, 0), r(a, c, 1));
  for (const [a, c] of [[1, "top-perimeter"], [0, "bottom-perimeter"]])
    s(c, r(0, 0, a), r(1, 0, a)), s(c, r(1, 0, a), r(1, 1, a)), s(c, r(1, 1, a), r(0, 1, a)), s(c, r(0, 1, a), r(0, 0, a));
  const i = [["left", 0, -1], ["right", 0, 1], ["front", 1, -1], ["back", 1, 1], ["bottom", 2, -1], ["top", 2, 1]].map(([a, c, l]) => {
    const b = [0, 0, 0];
    return b[c] = l, { owners: [], slot: `side:${a}`, patch: { kind: "plane", origin: [...l > 0 ? t : e], normal: b } };
  });
  return { origin: n, labels: [...o, ...i] };
}
function Hf({ diameter: e, counterbore: t, countersink: n, tip: o }, r, s, i) {
  const a = (l, b, w) => `move([0, 0, ${un((b + w) / 2)}], cylinder(${un(l)}, ${un(b - w)}))`, c = [a(e / 2, s, -r - i)];
  if (t && c.push(a(t.diameter / 2, s, -t.depth)), n) {
    const { diameter: b, slope: w } = n, $ = (b - e) / 2 / w + 0.01;
    c.push(`move([0, 0, ${un(0.01 - $ / 2)}], frustum(${un(e / 2)}, ${un(b / 2 + 0.01 * w)}, ${un($)}))`);
  }
  return o !== void 0 && c.push(`move([0, 0, ${un(-r - o / 2)}], frustum(0, ${un(e / 2)}, ${un(o)}))`), c;
}
function Qf(e, t, n, o, r, s) {
  const i = e.diameter / 2, a = ($) => Nc(n, o, $), c = ($, E) => ({ owners: t, slot: $, patch: E }), l = ($, E, y) => c($, { kind: "circle", center: a(E), axis: o, radius: y }), b = e.countersink?.diameter ?? e.counterbore?.diameter ?? e.diameter, w = [
    // The far part of a through bore has another name in kernelCAD.
    c("wall", { kind: "cylinder", origin: n, axis: o, radius: i, from: 0, to: s ? 0.75 * r : r }),
    l("entry-rim", 0, b / 2)
  ];
  if (s ? w.push(l("exit-rim", r, i)) : e.tip !== void 0 ? w.push(c("floor", { kind: "cone", origin: n, axis: o, radius: i, from: r - 0.05, to: r + e.tip })) : w.push(c("floor", { kind: "disc", origin: a(r), normal: o, radius: i }), l("floor-rim", r, i)), e.counterbore) {
    const { diameter: $, depth: E } = e.counterbore;
    w.push(c("counterbore-wall", { kind: "cylinder", origin: n, axis: o, radius: $ / 2, from: 0, to: E }), c("counterbore-floor", { kind: "disc", origin: a(E), normal: o, radius: $ / 2 }));
  }
  return e.countersink && w.push(c("countersink-cone", { kind: "cone", origin: n, axis: o, radius: e.countersink.diameter / 2, from: 0, to: r })), w;
}
function ed(e, t, n, o, r, s, i, a) {
  const c = Math.max(0, ...t.flat().map((l) => Math.hypot(l[0], l[1])));
  return [{ owners: e, slot: "wall", patch: { kind: "prism", origin: n, x: o, y: r, axis: s, from: 1e-3, to: i - 1e-3, outlines: t } }, ...a ? [] : [{ owners: e, slot: "floor", patch: { kind: "disc", origin: Nc(n, s, i), normal: s, radius: c } }]];
}
function td(e) {
  const t = [0, 1, 2].find((o) => Math.abs(e[o]) > 0.999);
  if (t !== void 0)
    return t === 2 ? { u: [1, 0, 0], v: [0, 1, 0] } : t === 0 ? { u: [0, 1, 0], v: [0, 0, 1] } : { u: [1, 0, 0], v: [0, 0, 1] };
  const n = Tc(fa(Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e));
  return { u: n, v: fa(e, n) };
}
class jt {
  constructor(t, n, o = !1) {
    Le(this, "target");
    Le(this, "ast");
    Le(this, "lenient");
    this.target = t, this.ast = n, this.lenient = o;
  }
}
const da = ["face", "edge", "vertex", "connector", "part", "solid"];
function nd(e, t) {
  return t.length ? new jt(e, { op: "entityFilter", query: t.length === 1 ? t[0].ast : { op: "intersection", queries: t.map((n) => n.ast) }, kind: e }) : new jt(e, { op: "everything", kind: e });
}
function rd(e) {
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
const On = /\bkcadFeature_(\d+)\b/, Xo = (e) => `kcadFeature_${e}`;
function Ts(e, t, n, o = /* @__PURE__ */ new Set()) {
  if (e.includes(t))
    return !0;
  for (const r of e.matchAll(/\bkcadFeature_(\d+)\b/g)) {
    const s = Number(r[1]);
    if (!o.has(s) && (o.add(s), n[s] && Ts(n[s].source, t, n, o)))
      return !0;
  }
  return !1;
}
const od = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], sd = (e, t) => e.map((n) => [0, 1, 2, 3].map((o) => n[0] * t[0][o] + n[1] * t[1][o] + n[2] * t[2][o] + (o === 3 ? n[3] : 0))), _c = (e) => {
  const t = Math.hypot(...e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
};
function id(e) {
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
const Sr = (e) => JSON.parse(e);
function ad(e, t) {
  const [n, o, r] = _c(e), s = t * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = 1 - i;
  return [[c * n * n + i, c * n * o - a * r, c * n * r + a * o, 0], [c * n * o + a * r, c * o * o + i, c * o * r - a * n, 0], [c * n * r - a * o, c * o * r + a * n, c * r * r + i, 0]];
}
function cd(e, t) {
  switch (e) {
    case "move": {
      const n = Sr(t[0]);
      return [[1, 0, 0, n[0]], [0, 1, 0, n[1]], [0, 0, 1, n[2]]];
    }
    case "axisRotate":
      return ad(Sr(t[0]), Number(t[1]));
    case "scale": {
      const [n, o, r] = Sr(t[0]);
      return [[n, 0, 0, 0], [0, o, 0, 0], [0, 0, r, 0]];
    }
    case "mirror": {
      const [n, o, r] = _c(Sr(t[0]));
      return [[1 - 2 * n * n, -2 * n * o, -2 * n * r, 0], [-2 * n * o, 1 - 2 * o * o, -2 * o * r, 0], [-2 * n * r, -2 * o * r, 1 - 2 * r * r, 0]];
    }
    case "affine": {
      const n = Sr(t[0]);
      return [n.slice(0, 4), n.slice(4, 8), n.slice(8, 12)];
    }
    default:
      return;
  }
}
function ld(e, t, n, o) {
  const r = [], s = /* @__PURE__ */ new Map();
  for (const c of t) {
    const l = s.get(c.origin);
    l ? l.push(...c.labels) : s.set(c.origin, [...c.labels]);
  }
  const i = (c, l, b) => {
    for (const w of c) {
      const $ = Xf(w, b);
      $ && r.push({ ...$, origin: l });
    }
  }, a = (c, l, b) => {
    const w = c.trim();
    if (b > 400 || r.length > 2e4)
      return;
    i(s.get(w) ?? [], w, l);
    const $ = /^kcadFeature_(\d+)$/.exec(w);
    if ($) {
      const R = Number($[1]);
      i(o[R] ?? [], w, l), n[R] && a(n[R].source, l, b + 1);
      return;
    }
    const E = id(w);
    if (!E)
      return;
    const y = cd(E.name, E.args);
    if (y)
      a(E.args.at(-1), sd(l, y), b + 1);
    else if (["union", "subtract", "intersect"].includes(E.name))
      for (const R of E.args)
        a(R, l, b + 1);
  };
  return a(e, od, 0), r;
}
const _n = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function Pc(e, t, n, o) {
  let r = t;
  for (; r < n - 1 && e[r + 1] <= o; )
    r++;
  const s = [1], i = [], a = [];
  for (let c = 1; c <= t; c++) {
    i[c] = o - e[r + 1 - c], a[c] = e[r + c] - o;
    let l = 0;
    for (let b = 0; b < c; b++) {
      const w = a[b + 1] + i[c - b], $ = w ? s[b] / w : 0;
      s[b] = l + a[b + 1] * $, l = i[c - b] * $;
    }
    s[c] = l;
  }
  return { first: r - t, values: s };
}
function ud(e, t) {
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
function Zo(e, t, n, o, r) {
  const s = e.length + (r ? 2 : 0), i = (b) => {
    const { first: w, values: $ } = Pc(n, o, s, b), E = Array(s).fill(0);
    return $.forEach((y, R) => {
      E[w + R] = y;
    }), E;
  }, a = t.map(i), c = e.map((b) => [...b]);
  if (r) {
    const b = (E, y) => {
      const R = Array(s).fill(0);
      return R[E] = -1, R[y] = 1, R;
    }, w = n[o + 1] / o, $ = (1 - n[n.length - o - 2]) / o;
    a.splice(1, 0, b(0, 1)), c.splice(1, 0, r[0].map((E) => E * w)), a.splice(a.length - 1, 0, b(s - 2, s - 1)), c.splice(c.length - 1, 0, r[1].map((E) => E * $));
  }
  const l = ud(a, c);
  return l && { degree: o, knots: n, points: l };
}
function fd(e, t, n) {
  const o = e.length, r = e.slice(1).map((l, b) => _n(l, e[b])), s = r.reduce((l, b) => l + b, 0);
  if (o < 2 || r.some((l) => !(l > 1e-9)))
    return;
  const i = [0];
  for (const l of r)
    i.push(i[i.length - 1] + l / s);
  i[o - 1] = 1;
  const a = (l, b) => [...Array(l + 1).fill(0), ...b, ...Array(l + 1).fill(1)];
  if (t || n) {
    const l = Math.min(3, Math.max(1, o - 1)), b = (y, R, N) => {
      const A = y ?? [N[0] - R[0], N[1] - R[1]], P = Math.hypot(A[0], A[1]);
      return P > 1e-12 ? A.map((L) => L / P * _n(R, N)) : void 0;
    }, w = b(t, e[0], e[1]), $ = b(n, e[o - 2], e[o - 1]);
    if (!w || !$)
      return;
    const E = Array.from({ length: o - l + 1 }, (y, R) => i.slice(R, R + l).reduce((N, A) => N + A, 0) / l);
    return Zo(e, i, a(l, E), l, [w, $]);
  }
  if (o === 2)
    return { degree: 1, knots: [0, 0, 1, 1], points: e };
  if (o === 3) {
    const l = i[1], b = (E) => {
      const y = [0, 1].map((N) => e[0][N] * (2 * E - l - 1) / l + e[1][N] * (2 * E - 1) / (l * (l - 1)) + e[2][N] * (2 * E - l) / (1 - l)), R = Math.hypot(y[0], y[1]);
      return R > 1e-12 ? y.map((N) => N / R * s) : void 0;
    }, w = b(0), $ = b(1);
    return w && $ && Zo(e, i, a(3, [l]), 3, [w, $]);
  }
  const c = Array.from({ length: o - 4 }, (l, b) => {
    const w = (o - 1) * (b + 1) / (o - 3), $ = Math.floor(w);
    return i[$] + (w - $) * ((i[$ + 1] ?? 1) - i[$]);
  });
  return Zo(e, i, a(3, c), 3);
}
function dd(e, t = 3, n, o) {
  const r = e.length;
  if (!Number.isInteger(t) || t < 1 || t > 25 || r < t + 1 || n && (n.length !== r || n.some((i) => !(i > 0))))
    return;
  const s = o ?? [...Array(t + 1).fill(0), ...Array.from({ length: r - t - 1 }, (i, a) => (a + 1) / (r - t)), ...Array(t + 1).fill(1)];
  if (!(s.length !== r + t + 1 || s.some((i, a) => !Number.isFinite(i) || a > 0 && i < s[a - 1]) || !(s[r] > s[t])))
    return { degree: t, knots: s, points: e, ...n ? { weights: n } : {} };
}
const hd = (e, t, n, o) => ({ degree: 3, knots: [0, 0, 0, 0, 1, 1, 1, 1], points: [e, t, n, o] });
function ro({ degree: e, knots: t, points: n, weights: o }, r) {
  const { first: s, values: i } = Pc(t, e, n.length, r), a = n[0].map(() => 0);
  let c = 0;
  return i.forEach((l, b) => {
    const w = l * (o?.[s + b] ?? 1);
    c += w, n[s + b].forEach(($, E) => {
      a[E] += w * $;
    });
  }), a.map((l) => l / c);
}
function md(e, t = 64) {
  const { degree: n, knots: o, points: r } = e, s = o[n], i = o[r.length], a = ro(e, i), c = ro(e, s), l = r.reduce((R, N) => Math.max(R, Math.abs((N[0] - c[0]) * (a[1] - c[1]) - (N[1] - c[1]) * (a[0] - c[0])) / (_n(c, a) || 1)), 0), b = r.reduce((R, N) => Math.max(R, _n(N, c)), 0);
  if (n === 1 && r.length === 2 || _n(c, a) > 1e-9 * b && l < 1e-9 * b)
    return [a];
  const w = [...new Set(o.slice(n, r.length + 1))], $ = Math.max(3, Math.ceil(t / (w.length - 1))), E = [];
  for (let R = 1; R < w.length; R++)
    for (let N = 1; N <= $; N++)
      E.push(N === $ ? ro(e, w[R]) : ro(e, w[R - 1] + (w[R] - w[R - 1]) * N / $));
  const y = [c, ...E];
  return E.map((R, N) => {
    if (N === E.length - 1)
      return R;
    const A = y[N], P = E[N + 1], L = _n(A, R), S = _n(R, P), O = _n(A, P);
    if (!(L > 0 && S > 0 && O > 0))
      return R;
    const X = -(P[1] - A[1]) / O, ee = (P[0] - A[0]) / O, W = (R[0] - A[0]) * X + (R[1] - A[1]) * ee, K = W * (L * L - L * S + S * S) / (6 * L * S);
    return [R[0] + K * X, R[1] + K * ee];
  });
}
const Br = 1e-7, ha = 0.1, It = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Bt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Dt = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Et = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Rc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], So = (e) => Math.sqrt(Et(e, e)), an = (e, t) => So(It(e, t)), Qs = (e) => Dt(e, 1 / So(e));
function pd(e, t, n, o) {
  const r = It(e, t), s = Math.cos(o), i = Math.sin(o);
  return Bt(t, Bt(Bt(Dt(r, s), Dt(Rc(n, r), i)), Dt(n, Et(n, r) * (1 - s))));
}
function Eo(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let r = 0; r < e.length; r++) {
    const s = e[r], i = e[(r + 1) % e.length], a = an(s, i);
    t += a, n = Bt(n, Dt(Bt(s, i), a / 2)), o = Bt(o, [(s[1] - i[1]) * (s[2] + i[2]), (s[2] - i[2]) * (s[0] + i[0]), (s[0] - i[0]) * (s[1] + i[1])]);
  }
  return { pos: Dt(n, 1 / t), axis: Qs(o) };
}
function ma(e, t, n) {
  let o = Bt(e, It(n.pos, t.pos)), r = t.axis, s = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, Et(r, s))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4)
    return o;
  const a = It(n.pos, t.pos);
  Et(a, r) < -1e-7 && (r = Dt(r, -1)), Et(a, s) < 1e-7 && (s = Dt(s, -1));
  const c = Rc(r, s), l = Bt(Dt(s, Et(a, r)), Dt(r, -Et(a, s))), b = Et(l, r), w = Et(l, s), $ = b * w > 0 && Math.abs(b) > 1e-4 && Math.abs(w) > 1e-4 ? -1 : 1, E = Math.acos(Math.max(-1, Math.min(1, Et(r, s) / (So(r) * So(s)))));
  return o = pd(o, n.pos, Qs(c), E * $), o;
}
function gd(e, t, n, o) {
  const r = It(t, e), s = It(o, n), i = It(e, n), a = Et(r, r), c = Et(r, s), l = Et(s, s), b = Et(r, i), w = Et(s, i), $ = a * l - c * c;
  if (!($ <= 1e-24 * a * l))
    return { s: (c * w - l * b) / $, t: (a * w - c * b) / $ };
}
function pa(e, t, n) {
  const o = It(n, t);
  return Et(It(e, t), o) / Et(o, o);
}
function yd(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: w } of e)
    for (let $ = 0; $ < 3; $++)
      o[$] = Math.min(o[$], w[$]), r[$] = Math.max(r[$], w[$]);
  const s = Math.hypot(r[0] - o[0], r[1] - o[1], r[2] - o[2]), i = Bt(t, Dt(Qs(It(n, t)), s)), a = [], c = (w) => w > 0 && w < 1;
  for (const w of e)
    for (const $ of [t, i])
      a.push({ vertex: w, p: w.p, d: an($, w.p) });
  for (let w = 0; w < e.length; w++) {
    const $ = e[w].p, E = e[(w + 1) % e.length].p;
    for (const y of [t, i]) {
      const R = pa(y, $, E);
      if (c(R)) {
        const N = Bt($, Dt(It(E, $), R));
        a.push({ edge: w, t: R, p: N, d: an(y, N) });
      }
    }
  }
  for (const w of e) {
    const $ = pa(w.p, t, i);
    c($) && a.push({ vertex: w, p: w.p, d: an(w.p, Bt(t, Dt(It(i, t), $))) });
  }
  for (let w = 0; w < e.length; w++) {
    const $ = e[w].p, E = e[(w + 1) % e.length].p, y = gd(t, i, $, E);
    if (!y || !c(y.s) || !c(y.t))
      continue;
    const R = Bt($, Dt(It(E, $), y.t));
    a.push({ edge: w, t: y.t, p: R, d: an(R, Bt(t, Dt(It(i, t), y.s))) });
  }
  if (!a.length)
    return;
  const l = Math.min(...a.map((w) => w.d));
  let b;
  for (const w of a)
    w.d <= l + Br && (!b || an(n, w.p) < an(n, b.p)) && (b = w);
  return b;
}
function ga(e, t, n, o, r) {
  const s = yd(e, t, n);
  if (!s)
    return;
  if (s.vertex)
    return s.vertex;
  const i = s.edge, a = e[i], c = e[(i + 1) % e.length], l = s.t;
  let b;
  if (l < ha ? b = a : 1 - l < ha && (b = c), b && !o(b))
    return b;
  const w = an(a.p, c.p);
  if (l * w < Br || (1 - l) * w < Br)
    return b;
  const $ = { id: r(), p: s.p };
  return e.splice(i + 1, 0, $), $;
}
function ya(e, t = "authored") {
  const n = e.length;
  if (n < 2)
    return e.map((N) => [...N]);
  if (e.every((N) => N.length === e[0].length))
    return t === "closest" ? Lc(e) : e.map((N) => [...N]);
  let o = 0;
  const r = () => o++, s = e.map((N) => N.map((A) => ({ id: r(), p: A }))), i = e.map(Eo), a = e.reduce((N, A) => N + A.length, 0), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (let N = n - 1; N > 0; N--) {
    const A = [...s[N]];
    if (A.length > a)
      return;
    for (const P of A) {
      const L = ma(P.p, i[N], i[N - 1]);
      if (an(L, i[N - 1].pos) <= Br)
        continue;
      const S = ga(s[N - 1], i[N - 1].pos, L, (O) => l.has(O.id), r);
      if (!S)
        return;
      c.set(P.id, S.id), l.add(S.id);
    }
  }
  const b = /* @__PURE__ */ new Map();
  for (const [N, A] of c)
    b.has(A) || b.set(A, N);
  const w = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map();
  for (const N of s[0]) {
    const A = [N.id];
    $.set(N.id, N.id);
    let P = N.id;
    for (; A.length < n && b.has(P) && (P = b.get(P), P !== N.id); )
      A.push(P), $.set(P, N.id);
    w.set(N.id, A);
  }
  const E = s[0].length;
  for (let N = 0; N < n - 1; N++) {
    const A = [...s[N]];
    if (A.length > a || A.length > E)
      return;
    for (const P of A) {
      const L = $.get(P.id);
      if (L === void 0)
        return;
      const S = w.get(L), O = new Set(s[N + 1].map((W) => W.id));
      if (S.some((W) => O.has(W)))
        continue;
      const X = ma(P.p, i[N], i[N + 1]);
      if (an(X, i[N + 1].pos) <= Br)
        continue;
      const ee = ga(s[N + 1], i[N + 1].pos, X, (W) => $.has(W.id), r);
      if (!ee)
        return;
      S.push(ee.id), $.set(ee.id, L);
    }
  }
  const y = s[0], R = [y.map((N) => N.p)];
  for (let N = 1; N < n; N++) {
    const A = s[N];
    if (A.length !== y.length)
      return;
    const P = w.get(y[0].id)?.[N], L = w.get(y[1].id)?.[N], S = A.findIndex((W) => W.id === P), O = A.findIndex((W) => W.id === L);
    if (S < 0 || O < 0)
      return;
    const X = A.length, ee = (S + 1) % X === O ? 1 : (O + 1) % X === S ? -1 : 0;
    if (!ee)
      return;
    R.push(Array.from({ length: X }, (W, K) => A[((S + ee * K) % X + X) % X].p));
  }
  return R;
}
function Lc(e) {
  const t = Eo(e[0]), n = [[...e[0]]];
  let o = t.pos;
  for (let r = 1; r < e.length; r++) {
    const s = e[r], i = s.length, a = n[r - 1];
    let c = Eo(s).pos;
    const l = It(c, o);
    c = It(c, Dt(t.axis, Et(l, t.axis)));
    const b = It(o, c);
    let w = 1 / 0, $ = 0, E = !0;
    const y = (R) => {
      let N = 0;
      for (let A = 0; A < i; A++)
        N += an(a[A], Bt(s[R(A)], b));
      return N;
    };
    for (let R = 0; R < i; R++) {
      const N = y((P) => (R + P) % i);
      N < w && (w = N, $ = R, E = !0);
      const A = y((P) => ((R - P) % i + i) % i);
      A < w && (w = A, $ = R, E = !1);
    }
    n.push(Array.from({ length: i }, (R, N) => s[E ? ($ + N) % i : (($ - N) % i + i) % i])), o = c;
  }
  return n;
}
const ba = (e) => Eo(e).pos, ei = [1, 0, 0, 0, 1, 0, 0, 0, 1], Fc = () => ({ R: ei, t: [0, 0, 0] }), _r = (e) => ({ R: ei, t: [e[0], e[1], e[2]] }), Rn = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, bd = (e, t) => [
  e[0] * t[0] + e[1] * t[3] + e[2] * t[6],
  e[0] * t[1] + e[1] * t[4] + e[2] * t[7],
  e[0] * t[2] + e[1] * t[5] + e[2] * t[8],
  e[3] * t[0] + e[4] * t[3] + e[5] * t[6],
  e[3] * t[1] + e[4] * t[4] + e[5] * t[7],
  e[3] * t[2] + e[4] * t[5] + e[5] * t[8],
  e[6] * t[0] + e[7] * t[3] + e[8] * t[6],
  e[6] * t[1] + e[7] * t[4] + e[8] * t[7],
  e[6] * t[2] + e[7] * t[5] + e[8] * t[8]
], ti = (e, t) => [
  e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  e[3] * t[0] + e[4] * t[1] + e[5] * t[2],
  e[6] * t[0] + e[7] * t[1] + e[8] * t[2]
], fr = (e, t) => {
  const n = ti(e.R, t.t);
  return { R: bd(e.R, t.R), t: [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]] };
}, oo = (e, t) => {
  const n = ti(e.R, t);
  return [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]];
}, Ho = (e, t) => Rn(ti(e.R, t));
function bo(e, t) {
  if (Math.abs(t) < 1e-12)
    return Fc();
  const [n, o, r] = Rn(e), s = t * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = 1 - i;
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
function wa(e, t, n) {
  return fr(fr(bo([1, 0, 0], e), bo([0, 1, 0], t)), bo([0, 0, 1], n));
}
function wd(e) {
  let t = 0;
  for (let b = 0; b < 9; b++)
    t = Math.max(t, Math.abs(e[b] - ei[b]));
  if (t < 1e-11)
    return;
  const n = Math.max(-1, Math.min(1, (e[0] + e[4] + e[8] - 1) / 2)), o = Math.acos(n), r = o * 180 / Math.PI, s = Math.sin(o);
  if (Math.abs(s) > 1e-8)
    return { axis: Rn([(e[7] - e[5]) / (2 * s), (e[2] - e[6]) / (2 * s), (e[3] - e[1]) / (2 * s)]), deg: r };
  const i = Math.max(0, (e[0] + 1) / 2), a = Math.max(0, (e[4] + 1) / 2), c = Math.max(0, (e[8] + 1) / 2);
  if (i >= a && i >= c) {
    const b = Math.sqrt(i);
    return { axis: Rn([b, (e[1] + e[3]) / (4 * b), (e[2] + e[6]) / (4 * b)]), deg: 180 };
  }
  if (a >= c) {
    const b = Math.sqrt(a);
    return { axis: Rn([(e[1] + e[3]) / (4 * b), b, (e[5] + e[7]) / (4 * b)]), deg: 180 };
  }
  const l = Math.sqrt(c);
  return { axis: Rn([(e[2] + e[6]) / (4 * l), (e[5] + e[7]) / (4 * l), l]), deg: 180 };
}
function xd(e, t, n, o) {
  const r = o ? -1 : 1;
  switch (e) {
    case "fastened":
    case "planar":
      return Fc();
    case "revolute":
    case "cylindrical":
    case "pin_slot":
      return bo(n, r * (typeof t == "number" ? t : 0));
    case "prismatic": {
      const s = Rn(n), i = r * (typeof t == "number" ? t : 0);
      return _r([s[0] * i, s[1] * i, s[2] * i]);
    }
    case "ball": {
      const s = Array.isArray(t) ? t : [0, 0, 0];
      return o ? wa(-s[0], -s[1], -s[2]) : wa(s[0], s[1], s[2]);
    }
  }
}
function Md(e, t) {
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
        for (let l = r; l <= n; l++)
          o[a][l] -= c * o[r][l];
    }
  }
  return o.map((r) => r[n]);
}
function $d(e, t, n, o) {
  const r = new Map(e.map((P) => [P.name, P])), s = /* @__PURE__ */ new Map();
  for (const P of e)
    s.set(P.name, []);
  for (const P of t)
    s.get(P.partA)?.push({ mate: P, neighbor: P.partB, partIsA: !0 }), s.get(P.partB)?.push({ mate: P, neighbor: P.partA, partIsA: !1 });
  const i = [], a = [], c = [], l = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
  for (const P of e) {
    if (l.has(P.name))
      continue;
    i.push(P), l.add(P.name);
    const L = [P.name];
    for (let S = 0; S < L.length; S++) {
      const O = L[S], X = r.get(O);
      for (const ee of s.get(O) ?? []) {
        if (b.has(ee.mate))
          continue;
        b.add(ee.mate);
        const W = ee.partIsA ? ee.mate.connA : ee.mate.connB, K = ee.partIsA ? ee.mate.connB : ee.mate.connA, Y = r.get(ee.neighbor), oe = {
          parent: O,
          child: ee.neighbor,
          mate: ee.mate,
          partIsA: ee.partIsA,
          parentConn: X.connectors.get(W),
          childConn: Y.connectors.get(K)
        };
        if (l.has(ee.neighbor)) {
          c.push(oe);
          continue;
        }
        l.add(ee.neighbor), a.push(oe), L.push(ee.neighbor);
      }
    }
  }
  const w = (P) => {
    const L = /* @__PURE__ */ new Map();
    for (const S of i)
      L.set(S.name, _r(S.at));
    for (const S of a) {
      const O = L.get(S.parent), X = P.has(S.mate) ? P.get(S.mate) : S.mate.pose, ee = xd(S.mate.kind, X, S.parentConn.axis, !S.partIsA), W = fr(fr(fr(O, _r(S.parentConn.origin)), ee), _r([-S.childConn.origin[0], -S.childConn.origin[1], -S.childConn.origin[2]]));
      L.set(S.child, W);
    }
    return L;
  }, $ = (P) => {
    const L = [];
    let S = 0, O;
    for (const X of c) {
      const ee = oo(P.get(X.parent), X.parentConn.origin), W = oo(P.get(X.child), X.childConn.origin);
      let K = W[0] - ee[0], Y = W[1] - ee[1], oe = W[2] - ee[2];
      if (X.mate.kind === "prismatic" || X.mate.kind === "pin_slot") {
        const te = Ho(P.get(X.parent), X.parentConn.axis), ue = K * te[0] + Y * te[1] + oe * te[2];
        let u = 0;
        X.mate.limitsMm && (ue < X.mate.limitsMm[0] ? u = ue - X.mate.limitsMm[0] : ue > X.mate.limitsMm[1] && (u = ue - X.mate.limitsMm[1]));
        const h = ue - u;
        K -= h * te[0], Y -= h * te[1], oe -= h * te[2];
      }
      const le = Math.hypot(K, Y, oe);
      le > S && (S = le, O = X), L.push(K, Y, oe);
    }
    return { vec: L, maxGap: S, worst: O };
  }, E = /* @__PURE__ */ new Map();
  let y = w(E);
  if (c.length) {
    let P = $(y);
    if (P.maxGap > 1e-4) {
      const L = a.filter((ee) => ee.mate.pose === void 0 && (ee.mate.kind === "revolute" || ee.mate.kind === "cylindrical" || ee.mate.kind === "pin_slot" || ee.mate.kind === "prismatic")), S = (ee, W) => ee.mate.kind === "prismatic" && ee.mate.limitsMm ? Math.max(ee.mate.limitsMm[0], Math.min(ee.mate.limitsMm[1], W)) : ee.mate.kind !== "prismatic" && ee.mate.limitsDeg ? Math.max(ee.mate.limitsDeg[0], Math.min(ee.mate.limitsDeg[1], W)) : W, O = (ee) => {
        if (!L.length)
          return;
        const W = L.length, K = L.map((ue) => S(ue, ee)), Y = (ue) => {
          const u = /* @__PURE__ */ new Map();
          for (let h = 0; h < W; h++)
            u.set(L[h].mate, ue[h]);
          return $(w(u));
        };
        let oe = Y(K), le = oe.vec.reduce((ue, u) => ue + u * u, 0), te = 0.01;
        for (let ue = 0; ue < 80 && oe.maxGap > 1e-6; ue++) {
          const u = oe.vec.length, h = 1e-4, p = Array.from({ length: u }, () => new Array(W).fill(0));
          for (let Z = 0; Z < W; Z++) {
            const q = K.slice();
            q[Z] += h;
            const ne = Y(q).vec;
            for (let re = 0; re < u; re++)
              p[re][Z] = (ne[re] - oe.vec[re]) / h;
          }
          const f = Array.from({ length: W }, (Z, q) => Array.from({ length: W }, (ne, re) => {
            let H = 0;
            for (let se = 0; se < u; se++)
              H += p[se][q] * p[se][re];
            return q === re ? H + te : H;
          })), M = Array.from({ length: W }, (Z, q) => {
            let ne = 0;
            for (let re = 0; re < u; re++)
              ne -= p[re][q] * oe.vec[re];
            return ne;
          }), T = Md(f, M);
          if (!T) {
            te *= 10;
            continue;
          }
          const D = K.map((Z, q) => S(L[q], Z + Math.max(-30, Math.min(30, T[q])))), G = Y(D), B = G.vec.reduce((Z, q) => Z + q * q, 0);
          if (B < le) {
            for (let Z = 0; Z < W; Z++)
              K[Z] = D[Z];
            oe = G, le = B, te = Math.max(1e-6, te * 0.3);
          } else
            te = Math.min(1e6, te * 5);
        }
        return { vals: K, maxGap: oe.maxGap };
      };
      let X;
      for (const ee of [0, 15, -15]) {
        const W = O(ee);
        if (W && (!X || W.maxGap < X.maxGap) && (X = W), X && X.maxGap <= 1e-5)
          break;
      }
      X && X.maxGap <= 1e-3 && (L.forEach((ee, W) => E.set(ee.mate, X.vals[W])), y = w(E), P = $(y)), P.maxGap > 1e-3 && o(P.worst.mate.name);
    }
  }
  for (const P of e) {
    if (!P.connectParent || s.get(P.name)?.length)
      continue;
    const L = r.get(P.connectParent), S = L ? y.get(L.name) : void 0;
    if (L && S) {
      const O = [P.at[0] - L.at[0], P.at[1] - L.at[1], P.at[2] - L.at[2]];
      y.set(P.name, fr(S, _r(O)));
    }
  }
  const R = [], N = /* @__PURE__ */ new Set(), A = (P, L, S) => `${P < L ? `${P}|${L}` : `${L}|${P}`}|${S}`;
  for (const P of t) {
    const L = r.get(P.partA), S = L?.connectors.get(P.connA), O = y.get(P.partA);
    if (!L || !S || !O)
      continue;
    const X = P.kind === "revolute" || P.kind === "cylindrical" || P.kind === "pin_slot" ? "hinge" : P.kind === "prismatic" ? "slider" : P.kind === "ball" ? "pivot" : "fixed", ee = X === "hinge" && P.limitsDeg ? [P.limitsDeg[0] * Math.PI / 180, P.limitsDeg[1] * Math.PI / 180] : X === "slider" && P.limitsMm ? [P.limitsMm[0], P.limitsMm[1]] : void 0;
    R.push({ name: P.name, kind: X, partA: P.partA, partB: P.partB, anchor: oo(O, S.origin), axis: Ho(O, S.axis), ...ee ? { limits: ee } : {} }), N.add(A(P.partA, P.partB, P.name));
  }
  for (const P of n) {
    const L = A(P.partA, P.partB, P.name);
    if (N.has(L))
      continue;
    const S = y.get(P.partA), O = r.get(P.partA), X = S && O ? oo(S, [P.anchor[0] - O.at[0], P.anchor[1] - O.at[1], P.anchor[2] - O.at[2]]) : P.anchor, ee = S ? Ho(S, P.axis) : Rn(P.axis);
    R.push({ name: P.name, kind: "fixed", partA: P.partA, partB: P.partB, anchor: X, axis: ee }), N.add(L);
  }
  return { transforms: y, joints: R };
}
class Qo {
  constructor(t) {
    Le(this, "regex");
    this.regex = t;
  }
}
class es {
  constructor() {
    Le(this, "map", /* @__PURE__ */ new Map());
  }
}
class wn {
  constructor(t, n, o, r) {
    Le(this, "source");
    Le(this, "color");
    Le(this, "op");
    Le(this, "frame");
    this.source = t, this.color = n, this.op = o, this.frame = r;
  }
}
class ut {
  constructor(t, n, o, r = [], s) {
    Le(this, "contours");
    Le(this, "circle");
    Le(this, "expression");
    Le(this, "labels");
    Le(this, "ring");
    this.contours = t, this.circle = n, this.expression = o, this.labels = r, this.ring = s;
  }
}
class xa {
  constructor(t, n) {
    Le(this, "shape");
    Le(this, "edges");
    this.shape = t, this.edges = n;
  }
}
class ts {
  constructor() {
    Le(this, "contours", []);
    /** Per contour, the points at which a drawn line or curve starts. */
    Le(this, "starts", []);
    /** Direction at the pen, for tangentArc. */
    Le(this, "tangent");
    /** Named segments. */
    Le(this, "labels", []);
  }
}
class rr {
  constructor(t, n, o, r, s) {
    Le(this, "assembly");
    Le(this, "partName");
    Le(this, "connector");
    Le(this, "worldOrigin");
    Le(this, "axis");
    this.assembly = t, this.partName = n, this.connector = o, this.worldOrigin = r, this.axis = s;
  }
}
class so {
  constructor(t, n) {
    Le(this, "assembly");
    Le(this, "entry");
    this.assembly = t, this.entry = n;
  }
}
class Er {
  constructor(t) {
    Le(this, "name");
    Le(this, "parts", []);
    Le(this, "mates", []);
    Le(this, "connections", []);
    this.name = t;
  }
}
class Ar {
  constructor(t, n) {
    Le(this, "node");
    Le(this, "scope");
    this.node = t, this.scope = n;
  }
}
class ft {
  constructor(t, n) {
    Le(this, "path");
    Le(this, "receiver");
    this.path = t, this.receiver = n;
  }
}
class zn {
  constructor(t, n) {
    Le(this, "lower");
    Le(this, "upper");
    this.lower = t, this.upper = n;
  }
}
class ns {
  constructor(t) {
    Le(this, "value");
    this.value = t;
  }
}
class Dn {
  constructor(t) {
    Le(this, "parent");
    Le(this, "values", /* @__PURE__ */ new Map());
    Le(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
}
const it = Object.freeze({ sourceBytes: 65536, expandedBytes: 2 * 1024 * 1024, steps: 4e5, loopIterations: 1024, arrayItems: 4096, callDepth: 64, astNodes: 4e4, arcSegments: 16, defaultSegments: 48 }), ke = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
}, at = (e) => `[${e.map(ke).join(", ")}]`, Cr = (e) => String(Object.is(e, -0) ? 0 : e);
function io(e) {
  const t = `return ${e};`;
  try {
    return Zt({ version: Nr, language: "brickwright-cad-script", parameters: {}, source: t }), t;
  } catch (n) {
    if (!(n instanceof dr) || n.code !== "resource-limit")
      throw n;
    return _f(e);
  }
}
function kd(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new dr(g("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i;
  const a = /* @__PURE__ */ new Set(), c = [], l = [], b = [], w = [], $ = { hole: 0, holes: 0, cutout: 0 }, E = (m, d, I = "invalid-source") => {
    throw new dr(m, d?.start ?? s, e, I);
  }, y = (m, d) => E(g`Unsupported kernelCAD feature “${m}”`, d, "unsupported-feature"), R = (m) => {
    s = m.start, ++o > it.steps && E(g("kernelCAD evaluation budget exceeded"), m, "resource-limit");
  };
  new TextEncoder().encode(e).length > it.sourceBytes && E(g("kernelCAD source exceeds 64 KiB"));
  const N = e.replace(/^export default /m, "return         ");
  let A;
  try {
    A = ac(N, { ecmaVersion: 2022, sourceType: "script", allowReturnOutsideFunction: !0, allowAwaitOutsideFunction: !0 });
  } catch (m) {
    return m instanceof RangeError && E(g("kernelCAD syntax nesting limit exceeded"), void 0, "resource-limit"), E(g("Invalid JavaScript syntax; strip TypeScript annotations first"), { start: m.pos ?? 0 });
  }
  {
    const m = [A];
    let d = 0;
    for (; m.length; ) {
      const I = m.pop();
      ++d > it.astNodes && E(g("kernelCAD syntax tree limit exceeded"), I, "resource-limit");
      for (const k of Object.values(I))
        for (const ae of Array.isArray(k) ? k : [k])
          ae && typeof ae == "object" && typeof ae.type == "string" && m.push(ae);
    }
  }
  const P = (m) => (["__proto__", "prototype", "constructor"].includes(m) && y(m), m), L = () => /* @__PURE__ */ Object.create(null), S = (m) => typeof m == "object" && m !== null && Object.getPrototypeOf(m) === null, O = (m) => (m instanceof zn && y("shape.boundingBox side of a cut, intersected or partially revolved solid whose extreme is not certain"), typeof m == "string" && m.trim() !== "" && Number.isFinite(Number(m)) ? Number(m) : ((typeof m != "number" || !Number.isFinite(m) || Math.abs(m) > 1e9) && E(g("Expected a finite kernelCAD number")), m)), X = (m) => typeof m == "number" && (m === 1 / 0 || m === -1 / 0) ? m : O(m), ee = (m) => typeof m == "number" && Number.isFinite(m) && Math.abs(m) <= Number.MAX_SAFE_INTEGER ? m : O(m), W = (m) => Array.isArray(m) ? m.map(W) : m !== null && typeof m == "object" ? Object.assign(L(), Object.fromEntries(Object.entries(m).filter(([d, I]) => P(d) && I !== void 0).map(([d, I]) => [d, W(I)]))) : m, K = (m) => ((!Array.isArray(m) || m.length > it.arrayItems) && E(g("Expected a bounded kernelCAD array")), m), Y = (m, d = 3) => {
    const I = K(m);
    return I.length !== d && E(g`Expected a kernelCAD vector with ${d} components`), I.map(O);
  }, oe = (m) => (m.length > it.arrayItems && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), m), le = (m, d, I, k) => (m.length > it.expandedBytes && E(g("kernelCAD expanded source limit exceeded"), void 0, "resource-limit"), new wn(m, d, I, k)), te = (m) => (m instanceof wn || E(g("Expected kernelCAD solid geometry")), m), ue = (m, d, I) => {
    if (m === void 0)
      return L();
    if (!S(m))
      return y(`${I} options`);
    for (const k of Object.keys(m))
      d.includes(k) || y(`${I} option ${k}`);
    return m;
  }, u = (m) => {
    if (m === void 0)
      return it.defaultSegments;
    const d = Math.round(O(m));
    return (d < 3 || d > 512) && E(g("kernelCAD segment count must be from 3 to 512")), d;
  };
  let h;
  const p = /* @__PURE__ */ Object.create(null), f = new Dn();
  for (const m of ["Math", "Object", "Number", "String", "Array", "meta", "param", "params", "presets", "assembly", "sheetMetal", "box", "cylinder", "sphere", "torus", "path", "helix", "extrudePolygon", "extrudeRect", "extrudeCircle", "extrudeRoundedRect", "filletPolygon", "prismSide", "prismSideY", "prismFront", "prismPlan", "union", "rib", "sketch", "spurGear", "Promise", "dfmSpec", "setCameraTarget", "setCameraDistance", "setRenderEnvironment", "animationView", "selectEdges", "JSON", "spring"])
    f.values.set(m, new ft(m));
  f.values.set("undefined", void 0), f.values.set("q", new ft("q")), f.values.set("kc", new ft("kc")), f.values.set("Infinity", 1 / 0);
  function M(m, d) {
    P(d);
    const I = m.find(d);
    return I || E(g`Unknown kernelCAD name “${d}”`), I.values.get(d);
  }
  function T(m, d, I) {
    if (P(d), m instanceof ft) {
      if (m.path === "Math" && d in { PI: 1, E: 1, SQRT2: 1, SQRT1_2: 1 })
        return Math[d];
      if (m.path === "kc" && d === "q")
        return new ft("q");
      if (m.receiver === void 0)
        return new ft(`${m.path}.${d}`);
    }
    if ((typeof m == "number" || typeof m == "string" || typeof m == "boolean") && d === "value")
      return m;
    if (typeof m == "string") {
      if (d === "length")
        return m.length;
      if (/^\d+$/.test(d))
        return m[Number(d)];
      if (["startsWith", "endsWith", "includes", "toUpperCase", "toLowerCase", "slice", "padStart", "split", "replace", "replaceAll", "trim"].includes(d))
        return new ft(`string.${d}`, m);
    }
    if (typeof m == "number" && ["toFixed", "add", "subtract", "multiply", "divide", "negate", "min", "max", "abs", "clamp"].includes(d))
      return new ft(`number.${d}`, m);
    if (m instanceof Qo && d === "test")
      return new ft("pattern.test", m);
    if (m instanceof es) {
      if (d === "size")
        return m.map.size;
      if (["get", "set", "has", "keys", "values", "entries", "forEach"].includes(d))
        return new ft(`map.${d}`, m);
    }
    if (Array.isArray(m)) {
      if (d === "length")
        return m.length;
      if (["push", "concat", "map", "forEach", "slice", "filter", "reduce", "some", "every", "find", "findIndex", "includes", "indexOf", "splice", "join", "flatMap", "flat", "reverse", "fill", "at", "entries", "unshift", "sort"].includes(d))
        return new ft(`array.${d}`, m);
      if (/^\d+$/.test(d))
        return m[Number(d)];
    }
    if (m instanceof jt)
      return d === "_kind" ? "kc.query" : d === "target" ? m.target : d === "lenient" ? m.lenient || void 0 : d === "ast" ? W(m.ast) : ["and", "or", "minus", "asLenient", "nth", "toString", "toJSON"].includes(d) ? new ft(`Query.${d}`, m) : y(`query ${d}`, I);
    if (m instanceof wn && d === "id") {
      let ae = w.indexOf(m.source);
      return ae < 0 && (ae = w.push(m.source) - 1), `shape-${ae + 1}`;
    }
    if (m instanceof so)
      return d === "name" ? m.entry.name : new ft(`PartRef.${d}`, m);
    if (m instanceof rr)
      return d === "partName" ? m.partName : d === "connector" ? m.connector : d === "origin" ? [...m.worldOrigin] : d === "axis" ? [...m.axis] : y(`connector property ${d}`, I);
    const k = m instanceof wn ? "Shape" : m instanceof ut ? "Sketch" : m instanceof ts ? "PathBuilder" : m instanceof Er ? "Assembly" : void 0;
    return k ? new ft(`${k}.${d}`, m) : S(m) ? m[d] : m == null ? E(g`Cannot read “${d}” of nothing`, I) : y(`property ${d}`, I);
  }
  function D(m, d) {
    const I = m.computed ? q(m.property, d) : m.property.name;
    return typeof I != "string" && typeof I != "number" && y("computed property", m), P(String(I));
  }
  function G(m, d, I, k = !1) {
    if (m.type === "Identifier") {
      P(m.name), I.values.set(m.name, d), k && I.constants.add(m.name);
      return;
    }
    if (m.type === "AssignmentPattern") {
      G(m.left, d === void 0 ? q(m.right, I) : d, I, k);
      return;
    }
    if (m.type === "ObjectPattern") {
      for (const ae of m.properties)
        (ae.type !== "Property" || ae.computed) && y("destructuring", ae), G(ae.value, T(d, String(ae.key.name ?? ae.key.value)), I, k);
      return;
    }
    if (m.type === "ArrayPattern") {
      const ae = K(d);
      m.elements.forEach((fe, ye) => {
        fe && (fe.type === "RestElement" ? G(fe.argument, ae.slice(ye), I, k) : G(fe, ae[ye], I, k));
      });
      return;
    }
    y(m.type, m);
  }
  function B(m, d, I) {
    if (m.type === "Identifier") {
      const k = I.find(P(m.name));
      k || E(g`Unknown kernelCAD name “${m.name}”`, m), k.constants.has(m.name) && y("const reassignment", m), k.values.set(m.name, d);
      return;
    }
    if (m.type === "MemberExpression") {
      const k = q(m.object, I), ae = D(m, I);
      if (S(k)) {
        k[ae] = d;
        return;
      }
      if (Array.isArray(k) && /^\d+$/.test(ae) && Number(ae) < it.arrayItems) {
        k[Number(ae)] = d;
        return;
      }
    }
    y("assignment target", m);
  }
  function Z(m, d, I) {
    if (m === "===")
      return d === I;
    if (m === "!==")
      return d !== I;
    if (m === "==")
      return d == I;
    if (m === "!=")
      return d != I;
    if (m === "+" && (typeof d == "string" || typeof I == "string"))
      return String(d) + String(I);
    const k = ["<", "<=", ">", ">="].includes(m), ae = k ? X(d) : ee(d), fe = k ? X(I) : ee(I);
    switch (m) {
      case "+":
        return ae + fe;
      case "-":
        return ae - fe;
      case "*":
        return ae * fe;
      case "/":
        return ae / fe;
      case "%":
        return ae % fe;
      case "**":
        return ae ** fe;
      case "<":
        return ae < fe;
      case "<=":
        return ae <= fe;
      case ">":
        return ae > fe;
      case ">=":
        return ae >= fe;
    }
    return y(m);
  }
  function q(m, d) {
    switch (R(m), m.type) {
      case "Literal":
        if (m.value === null || ["boolean", "string", "number"].includes(typeof m.value))
          return m.value;
        if (m.regex) {
          const { pattern: I, flags: k } = m.regex;
          return (I.length > 1024 || !/^[gimsu]*$/.test(k)) && y("regular expression", m), new Qo(new RegExp(I, k.replace("g", "")));
        }
        return y("literal", m);
      case "TemplateLiteral":
        return m.quasis.map((I, k) => I.value.cooked + (k < m.expressions.length ? String(q(m.expressions[k], d)) : "")).join("");
      case "Identifier":
        return M(d, m.name);
      case "ArrayExpression": {
        const I = [];
        for (const k of m.elements)
          k || y("array holes", m), k.type === "SpreadElement" ? I.push(...K(q(k.argument, d))) : I.push(q(k, d)), oe(I);
        return I;
      }
      case "ObjectExpression": {
        const I = L();
        for (const k of m.properties) {
          if (k.type === "SpreadElement") {
            const fe = q(k.argument, d);
            if (!S(fe))
              return y("object spread", k);
            for (const [ye, xe] of Object.entries(fe))
              I[P(ye)] = xe;
            continue;
          }
          (k.type !== "Property" || k.kind !== "init" || k.method) && y("object property", k);
          const ae = k.computed ? String(q(k.key, d)) : String(k.key.name ?? k.key.value);
          I[P(ae)] = q(k.value, d);
        }
        return I;
      }
      case "MemberExpression": {
        const I = q(m.object, d);
        return m.optional && I == null ? void 0 : T(I, D(m, d), m);
      }
      case "ChainExpression":
        return q(m.expression, d);
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return m.generator && y("generator", m), new Ar(m, d);
      case "CallExpression": {
        const I = q(m.callee, d);
        if (m.optional && I == null)
          return;
        const k = [];
        for (const ae of m.arguments)
          ae.type === "SpreadElement" ? k.push(...K(q(ae.argument, d))) : k.push(q(ae, d)), oe(k);
        return s = m.start, bt(I, k);
      }
      case "NewExpression": {
        if (m.callee.type === "Identifier" && m.callee.name === "Array") {
          const k = m.arguments.map((ae) => q(ae, d));
          return bt(new ft("Array"), k);
        }
        if (m.callee.type !== "Identifier" || m.callee.name !== "Map")
          return y("new", m);
        const I = new es();
        if (m.arguments[0])
          for (const k of K(q(m.arguments[0], d))) {
            const [ae, fe] = K(k);
            typeof ae != "string" && typeof ae != "number" && y("Map key", m), I.map.set(ae, fe);
          }
        return I;
      }
      case "BinaryExpression":
        if (m.operator === "in") {
          const I = q(m.left, d), k = q(m.right, d);
          return (typeof I == "string" || typeof I == "number") && S(k) ? Object.hasOwn(k, P(String(I))) : typeof I == "number" && Array.isArray(k) ? Number.isInteger(I) && I >= 0 && I < k.length : y("in", m);
        }
        return m.operator === "instanceof" ? y(m.operator, m) : Z(m.operator, q(m.left, d), q(m.right, d));
      case "LogicalExpression": {
        const I = q(m.left, d);
        return m.operator === "&&" ? I && q(m.right, d) : m.operator === "||" ? I || q(m.right, d) : I ?? q(m.right, d);
      }
      case "ConditionalExpression":
        return q(q(m.test, d) ? m.consequent : m.alternate, d);
      case "UnaryExpression": {
        const I = q(m.argument, d);
        return m.operator === "!" ? !I : m.operator === "void" ? void 0 : m.operator === "-" ? -O(I) : m.operator === "+" ? O(I) : m.operator === "typeof" ? I instanceof Ar || I instanceof ft ? "function" : I === null ? "object" : typeof I : y(m.operator, m);
      }
      case "AssignmentExpression": {
        if (["&&=", "||=", "??="].includes(m.operator))
          return y(m.operator, m);
        const I = m.operator === "=" ? q(m.right, d) : Z(m.operator.slice(0, -1), q(m.left, d), q(m.right, d));
        return B(m.left, I, d), I;
      }
      case "UpdateExpression": {
        const I = O(q(m.argument, d)), k = I + (m.operator === "++" ? 1 : -1);
        return B(m.argument, k, d), m.prefix ? k : I;
      }
      case "AwaitExpression":
        return q(m.argument, d);
      // every value is already evaluated; await is the identity
      case "SequenceExpression": {
        let I;
        for (const k of m.expressions)
          I = q(k, d);
        return I;
      }
      default:
        return y(m.type, m);
    }
  }
  function ne(m, d) {
    for (const I of m)
      I.type === "FunctionDeclaration" && (I.generator && y("generator", I), d.values.set(P(I.id.name), new Ar(I, d)));
    for (const I of m) {
      const k = H(I, d);
      if (k)
        return k;
    }
  }
  function re(m, d) {
    const I = H(m, d);
    if (I !== "continue")
      return I;
  }
  function H(m, d) {
    switch (R(m), m.type) {
      case "VariableDeclaration":
        for (const I of m.declarations)
          G(I.id, I.init ? q(I.init, d) : void 0, d, m.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        i = q(m.expression, d);
        return;
      case "ReturnStatement":
        return new ns(m.argument ? q(m.argument, d) : void 0);
      case "BlockStatement":
        return ne(m.body, new Dn(d));
      case "EmptyStatement":
        return;
      case "BreakStatement":
        return m.label && y("labelled break", m), "break";
      case "ContinueStatement":
        return m.label && y("labelled continue", m), "continue";
      case "IfStatement":
        return q(m.test, d) ? H(m.consequent, d) : m.alternate ? H(m.alternate, d) : void 0;
      case "ForStatement": {
        const I = new Dn(d);
        m.init && (m.init.type === "VariableDeclaration" ? H(m.init, I) : q(m.init, I));
        const k = m.init?.type === "VariableDeclaration" && m.init.kind === "let", ae = (xe) => {
          if (!k)
            return xe;
          const x = new Dn(d);
          for (const [C, j] of xe.values)
            x.values.set(C, j);
          return x;
        };
        let fe = ae(I), ye = 0;
        for (; !m.test || q(m.test, fe); ) {
          ++ye > it.loopIterations && E(g("kernelCAD loop limit exceeded"), m, "resource-limit");
          const xe = re(m.body, fe);
          if (xe === "break")
            break;
          if (xe)
            return xe;
          fe = ae(fe), m.update && q(m.update, fe);
        }
        return;
      }
      case "ForOfStatement": {
        const I = q(m.right, d), k = typeof I == "string" ? [...I] : K(I);
        k.length > it.loopIterations && E(g("kernelCAD loop limit exceeded"), m, "resource-limit");
        for (const ae of k) {
          const fe = new Dn(d);
          m.left.type !== "VariableDeclaration" && y("for-of target", m), G(m.left.declarations[0].id, ae, fe, m.left.kind === "const");
          const ye = re(m.body, fe);
          if (ye === "break")
            break;
          if (ye)
            return ye;
        }
        return;
      }
      case "WhileStatement": {
        let I = 0;
        for (; q(m.test, d); ) {
          ++I > it.loopIterations && E(g("kernelCAD loop limit exceeded"), m, "resource-limit");
          const k = re(m.body, new Dn(d));
          if (k === "break")
            break;
          if (k)
            return k;
        }
        return;
      }
      case "ThrowStatement":
        return E(g("kernelCAD source threw an error"), m);
      case "SwitchStatement": {
        const I = q(m.discriminant, d), k = new Dn(d);
        let ae = !1;
        for (const fe of m.cases) {
          if (ae || (ae = fe.test === null ? !1 : q(fe.test, k) === I), !ae)
            continue;
          const ye = ne(fe.consequent, k);
          if (ye === "break")
            return;
          if (ye)
            return ye;
        }
        if (!ae) {
          const fe = m.cases.findIndex((ye) => ye.test === null);
          if (fe >= 0)
            for (const ye of m.cases.slice(fe)) {
              const xe = ne(ye.consequent, k);
              if (xe === "break")
                return;
              if (xe)
                return xe;
            }
        }
        return;
      }
      default:
        return y(m.type, m);
    }
  }
  const se = (m) => O(m);
  function me(m, d, I, k) {
    Math.hypot(...d) < 1e-12 && E(g("Transform axis must be nonzero"));
    let ae = `axisRotate(${at(d)}, ${ke(I)}, ${m.source})`;
    if (k !== void 0) {
      const fe = Y(k);
      ae = `move(${at(fe)}, axisRotate(${at(d)}, ${ke(I)}, move(${at(fe.map((ye) => -ye))}, ${m.source})))`;
    }
    return le(ae, m.color);
  }
  function Oe(m, d, I) {
    const [k, ae] = m, [fe, ye] = I, [xe, x] = d, C = 2 * (k * (ye - x) + fe * (x - ae) + xe * (ae - ye));
    if (Math.abs(C) < 1e-12)
      return [d];
    const j = ((k * k + ae * ae) * (ye - x) + (fe * fe + ye * ye) * (x - ae) + (xe * xe + x * x) * (ae - ye)) / C, v = ((k * k + ae * ae) * (xe - fe) + (fe * fe + ye * ye) * (k - xe) + (xe * xe + x * x) * (fe - k)) / C, z = Math.hypot(k - j, ae - v), J = (Ce, De) => Math.atan2(De - v, Ce - j), Q = J(k, ae), ce = (Ce) => {
      for (; Ce < 0; )
        Ce += 2 * Math.PI;
      for (; Ce >= 2 * Math.PI; )
        Ce -= 2 * Math.PI;
      return Ce;
    }, ie = ce(J(fe, ye) - Q), de = ce(J(xe, x) - Q), Me = ie <= de ? de : de - 2 * Math.PI, be = Zs(z, Me, it.arcSegments);
    return Array.from({ length: be }, (Ce, De) => De === be - 1 ? d : [j + z * Math.cos(Q + Me * (De + 1) / be), v + z * Math.sin(Q + Me * (De + 1) / be)]);
  }
  const Ye = (m) => `polygonGenerated2d(pointConcat(${Array.from({ length: Math.ceil(m.length / 256) }, (d, I) => `pointConcat(${m.slice(I * 256, I * 256 + 256).map((k) => `point(${ke(k[0])}, ${ke(k[1])})`).join(", ")})`).join(", ")}))`;
  function F(m) {
    if (m.length > 1024)
      return [m];
    let d = 0;
    for (const xe of m)
      d = Math.max(d, Math.abs(xe[0]), Math.abs(xe[1]));
    const I = 1e-9 * Math.max(1, d), k = m.slice();
    for (let xe = 0, x = !0; x && xe < 64; xe++) {
      x = !1;
      for (let C = 0; C < k.length && !x; C++)
        for (let j = 0; j < k.length && !x; j++) {
          const v = k[j], z = k[(j + 1) % k.length];
          if (C === j || C === (j + 1) % k.length)
            continue;
          const J = z[0] - v[0], Q = z[1] - v[1], ce = J * J + Q * Q;
          if (ce < I * I)
            continue;
          const ie = ((k[C][0] - v[0]) * J + (k[C][1] - v[1]) * Q) / ce;
          ie <= 1e-9 || ie >= 1 - 1e-9 || Math.hypot(v[0] + ie * J - k[C][0], v[1] + ie * Q - k[C][1]) < I && (k.splice(j + 1, 0, [...k[C]]), x = !0);
        }
    }
    const ae = (xe) => xe.reduce((x, C, j) => {
      const v = xe[(j + 1) % xe.length];
      return x + C[0] * v[1] - v[0] * C[1];
    }, 0) / 2, fe = (xe, x) => {
      const C = xe.filter((j, v) => Math.hypot(j[0] - xe[(v + 1) % xe.length][0], j[1] - xe[(v + 1) % xe.length][1]) >= I);
      if (C.length < 3 || Math.abs(ae(C)) < I)
        return [];
      if (x < 64) {
        for (let j = 0; j < C.length; j++)
          for (let v = j + 2; v < C.length; v++)
            if (!(j === 0 && v === C.length - 1) && Math.hypot(C[j][0] - C[v][0], C[j][1] - C[v][1]) < I)
              return [...fe(C.slice(j, v), x + 1), ...fe([...C.slice(v), ...C.slice(0, j)], x + 1)];
      }
      return [C];
    }, ye = fe(k, 0);
    return ye.length ? ye : [m];
  }
  const _ = (m) => {
    if (m.expression)
      return m.expression;
    if (!m.circle && m.contours.length === 1) {
      const d = F(m.contours[0]);
      if (d.length > 1 || d[0] !== m.contours[0] && d[0].length !== m.contours[0].length)
        return V(new ut(d));
    }
    return V(m);
  }, V = (m) => m.circle ? `move2d(${ke(m.circle.cx)}, ${ke(m.circle.cy)}, circle2d(${ke(m.circle.r)}))` : m.contours.length === 1 && m.contours[0].length > 256 ? Ye(m.contours[0]) : m.contours.length === 1 ? `polygon2d(${JSON.stringify(m.contours[0].map((d) => d.map((I) => Number(ke(I)))))})` : `polygon2d(${JSON.stringify(m.contours.flat().map((d) => d.map((I) => Number(ke(I)))))}, ${JSON.stringify(m.contours.reduce((d, I) => {
    const k = d.flat().length;
    return d.push(I.map((ae, fe) => k + fe)), d;
  }, []))})`;
  function $e(m, d, I) {
    if (m.length < 3 || d === 0)
      return m;
    const k = [];
    for (let ae = 0; ae < m.length; ae++) {
      const fe = m[(ae + m.length - 1) % m.length], ye = m[ae], xe = m[(ae + 1) % m.length], x = [fe[0] - ye[0], fe[1] - ye[1]], C = [xe[0] - ye[0], xe[1] - ye[1]], j = Math.hypot(...x), v = Math.hypot(...C);
      if (j < 1e-12 || v < 1e-12) {
        k.push(ye);
        continue;
      }
      const z = [x[0] / j, x[1] / j], J = [C[0] / v, C[1] / v], Q = Math.max(-1, Math.min(1, z[0] * J[0] + z[1] * J[1])), ce = Math.acos(Q);
      if (ce < 1e-6 || Math.PI - ce < 1e-6) {
        k.push(ye);
        continue;
      }
      let ie = d / Math.tan(ce / 2);
      ie = Math.min(ie, j / 2, v / 2);
      const de = ie * Math.tan(ce / 2), Me = [ye[0] + z[0] * ie, ye[1] + z[1] * ie], be = [ye[0] + J[0] * ie, ye[1] + J[1] * ie], Ce = [z[0] + J[0], z[1] + J[1]], De = Math.hypot(...Ce), Ue = de / Math.sin(ce / 2), Ne = [ye[0] + Ce[0] / De * Ue, ye[1] + Ce[1] / De * Ue], Ke = Math.atan2(Me[1] - Ne[1], Me[0] - Ne[0]);
      let et = Math.atan2(be[1] - Ne[1], be[0] - Ne[0]) - Ke;
      for (; et > Math.PI; )
        et -= 2 * Math.PI;
      for (; et < -Math.PI; )
        et += 2 * Math.PI;
      for (let Be = 0; Be <= I; Be++)
        k.push([Ne[0] + de * Math.cos(Ke + et * Be / I), Ne[1] + de * Math.sin(Ke + et * Be / I)]);
    }
    return k.length > it.arrayItems && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), k;
  }
  const U = /* @__PURE__ */ new WeakMap(), he = /* @__PURE__ */ new WeakMap(), ge = (m) => m.reduce((d, I, k) => {
    const ae = m[(k + 1) % m.length];
    return d + I[0] * ae[1] - ae[0] * I[1];
  }, 0);
  function pe(m, d, I = 6, k = 24) {
    const ae = ge(m) < 0 ? m.slice().reverse() : m, fe = ae.length;
    ae.some((v) => d.radius + v[0] <= 0) && E(g("kernelCAD helix sweep profile crosses the helix axis"));
    const ye = Math.max(2, Math.ceil(d.turns * k)), xe = Math.max(1, Math.min(Math.floor((512 - 2 * fe) / (2 * fe)), Math.floor((512 - fe) / fe) - 1)), x = (v) => {
      const z = 2 * Math.PI * d.turns * v / ye, J = d.start + z, Q = Math.cos(J), ce = Math.sin(J), ie = d.pitch * z / (2 * Math.PI);
      return ae.map(([de, Me]) => [(d.radius + de) * Q, (d.radius + de) * ce, Me + ie]);
    }, C = [], j = [];
    {
      const v = ae.map((ce, ie) => ie), z = (ce, ie, de) => (ie[0] - ce[0]) * (de[1] - ce[1]) - (ie[1] - ce[1]) * (de[0] - ce[0]), J = (ce, ie, de, Me) => z(ie, de, ce) >= -1e-12 && z(de, Me, ce) >= -1e-12 && z(Me, ie, ce) >= -1e-12;
      let Q = v.length * v.length + 4;
      for (; v.length > 3 && Q-- > 0; ) {
        let ce = !1;
        for (let ie = 0; ie < v.length; ie++) {
          const de = v[(ie + v.length - 1) % v.length], Me = v[ie], be = v[(ie + 1) % v.length];
          if (!(z(ae[de], ae[Me], ae[be]) <= 1e-12) && !v.some((Ce) => Ce !== de && Ce !== Me && Ce !== be && J(ae[Ce], ae[de], ae[Me], ae[be]))) {
            j.push([de, Me, be]), v.splice(ie, 1), ce = !0;
            break;
          }
        }
        if (!ce)
          break;
      }
      v.length === 3 && j.push([v[0], v[1], v[2]]);
    }
    for (let v = 0; v < ye; v += xe) {
      const z = Math.min(ye, v + xe), J = [], Q = [];
      for (let de = v; de <= z; de++)
        J.push(...x(de));
      for (let de = 0; de < z - v; de++)
        for (let Me = 0; Me < fe; Me++) {
          const be = (Me + 1) % fe, Ce = de * fe + Me, De = de * fe + be, Ue = (de + 1) * fe + be, Ne = (de + 1) * fe + Me;
          Q.push([Ce, De, Ue], [Ce, Ue, Ne]);
        }
      const ce = (z - v) * fe;
      for (const [de, Me, be] of j)
        Q.push([be, Me, de], [ce + de, ce + Me, ce + be]);
      let ie = 0;
      for (const de of Q)
        for (let Me = 1; Me + 1 < de.length; Me++) {
          const [be, Ce, De] = [J[de[0]], J[de[Me]], J[de[Me + 1]]];
          ie += be[0] * (Ce[1] * De[2] - Ce[2] * De[1]) - be[1] * (Ce[0] * De[2] - Ce[2] * De[0]) + be[2] * (Ce[0] * De[1] - Ce[1] * De[0]);
        }
      if (ie < 0)
        for (const de of Q)
          de.reverse();
      C.push(`polyhedron(${JSON.stringify(J.map((de) => de.map((Me) => I === 6 ? Number(ke(Me)) : Number(Me.toFixed(I)) + 0)))}, ${JSON.stringify(Q)})`);
    }
    return C.length === 1 ? C[0] : `union(${C.join(", ")})`;
  }
  function we(m, d) {
    const I = m.reduce((J, Q) => J + Q.length, 0), k = Math.max(6, Math.min(24, Math.floor(190 / (Math.max(1, I) * Math.max(0.5, d.turns)))));
    if (m.length === 1)
      return pe(m[0], d, 6, k);
    const ae = (J, Q) => {
      let ce = !1;
      for (let ie = 0, de = Q.length - 1; ie < Q.length; de = ie++) {
        const [Me, be] = Q[ie], [Ce, De] = Q[de];
        be > J[1] != De > J[1] && J[0] < (Ce - Me) * (J[1] - be) / (De - be) + Me && (ce = !ce);
      }
      return ce;
    }, fe = [], ye = [];
    for (let J = 0; J < m.length; J++) {
      let Q = 0;
      for (let ce = 0; ce < m.length; ce++)
        J !== ce && ae(m[J][0], m[ce]) && Q++;
      Q % 2 === 0 ? fe.push(m[J]) : ye.push(m[J]);
    }
    if (!fe.length)
      return pe(m[0], d, 6, k);
    const xe = fe.map((J) => pe(J, d, 6, k)), x = xe.length === 1 ? xe[0] : `union(${xe.join(", ")})`;
    if (!ye.length)
      return x;
    const C = Math.min(5e-3, Math.max(1e-3, d.turns * 2e-3)), j = { radius: d.radius, pitch: d.pitch, turns: d.turns + 2 * C, start: d.start - 2 * Math.PI * C }, v = ye.map((J) => pe(J.map(([Q, ce]) => [Q, ce - d.pitch * C]), j, 6, k)), z = v.length === 1 ? v[0] : `union(${v.join(", ")})`;
    return `subtract(${x}, ${z})`;
  }
  function je(m, d) {
    const I = 2 * Math.PI, k = (xe) => (xe % I + I) % I, ae = m.map((xe, x) => {
      const C = ba(xe), j = ge(xe) > 0, v = (ce) => k(Math.atan2(ce[1] - C[1], ce[0] - C[0])), z = j ? xe : xe.slice().reverse(), J = new Set(j ? d[x] : d[x].map((ce) => xe.length - 1 - ce)), Q = z.map(v);
      return { points: z, corners: J, angles: Q, seen: z.every((ce, ie) => {
        const de = k(Q[(ie + 1) % z.length] - Q[ie]);
        return de > 1e-9 && de < Math.PI;
      }) };
    });
    if (ae.some((xe) => !xe.seen))
      return;
    const fe = [];
    for (const xe of ae)
      for (const x of xe.corners)
        fe.some((C) => Math.abs(k(C - xe.angles[x] + Math.PI) - Math.PI) < 1e-6) || fe.push(xe.angles[x]);
    if (fe.sort((xe, x) => xe - x), fe.length < 3 || fe.length > 256)
      return;
    const ye = ae.map(({ points: xe, corners: x, angles: C }) => {
      const j = [], v = [], z = [];
      fe.forEach((Q, ce) => {
        const ie = k(fe[(ce + 1) % fe.length] - Q) || I;
        v.push(j.length);
        const de = C.findIndex((Me) => Math.abs(k(Me - Q + Math.PI) - Math.PI) < 1e-6);
        if (de >= 0)
          j.push(xe[de]), z.push(de);
        else {
          const Me = C.findIndex((Be, Ge) => k(Q - Be) < k(C[(Ge + 1) % C.length] - Be)), be = xe[Me], Ce = xe[(Me + 1) % xe.length], De = [-Math.sin(Q), Math.cos(Q)], Ue = ba(xe), Ne = (be[0] - Ue[0]) * De[0] + (be[1] - Ue[1]) * De[1], Ke = (Ce[0] - Ue[0]) * De[0] + (Ce[1] - Ue[1]) * De[1], et = Ne / (Ne - Ke);
          j.push(be.map((Be, Ge) => Be + (Ce[Ge] - Be) * et)), z.push(Me + et);
        }
        C.map((Me, be) => ({ i: be, d: k(Me - Q) })).filter((Me) => Me.d > 1e-6 && Me.d < ie - 1e-6 && !x.has(Me.i)).sort((Me, be) => Me.d - be.d).forEach((Me) => {
          j.push(xe[Me.i]), z.push(Me.i);
        });
      });
      const J = xe.length;
      return { ring: j, marks: v, at: z.map((Q) => Q % J) };
    });
    return { rings: ye.map((xe) => xe.ring), starts: ye.map((xe) => xe.marks), at: ye.map((xe) => xe.at) };
  }
  function Ee(m, d, I, k) {
    const ae = d.map((C, j) => C.map((v) => [m[j][v][0], m[j][v][1], m[j][v][2]])), fe = !I && ae[0].length > 2 ? Lc(ae) : ae, ye = ae[0].length, xe = m.map((C, j) => {
      const v = fe[j].map((J) => ae[j].indexOf(J)), z = (v[1] - v[0] + ye) % ye === 1;
      return v.map((J, Q) => {
        const ce = d[j][z ? J : v[(Q + 1) % ye]], ie = d[j][z ? (J + 1) % ye : J], de = (ie - ce + C.length) % C.length || C.length, Me = Array.from({ length: de + 1 }, (be, Ce) => {
          const De = (ce + Ce) % C.length;
          return { p: C[De], f: Ce / de, w: I?.[j][De] };
        });
        if (I && de > 1) {
          const be = k[j], Ce = Me[0].w, De = (Ne) => ((Ne - Ce) % be + be) % be || 0, Ue = De(Me[de].w) || be;
          for (const Ne of Me.slice(1, -1))
            Ne.f = De(Ne.w) / Ue;
        }
        return z ? Me : Me.reverse().map((be) => ({ ...be, f: 1 - be.f }));
      });
    }), x = (C, j) => {
      let v = 0;
      for (; v < C.length - 2 && C[v + 1].f <= j + 1e-12; )
        v++;
      const z = (j - C[v].f) / (C[v + 1].f - C[v].f);
      return z < 1e-9 ? C[v].p : C[v].p.map((J, Q) => J + (C[v + 1].p[Q] - J) * z);
    };
    return xe.map((C) => C.flatMap((j, v) => {
      const z = Math.max(...xe.map((J) => J[v].length - 1));
      return Array.from({ length: z }, (J, Q) => x(j, Q / z));
    }));
  }
  function Te(m, d, I) {
    const k = ya(m, "closest");
    if (!k)
      return y("loft sections that the polar rule cannot match");
    const ae = [], fe = [], ye = (v) => ae.push([...v]) - 1, xe = k.map((v) => v.map(ye)), x = xe[0].length;
    for (let v = 0; v + 1 < k.length; v++)
      for (let z = 0; z < x; z++) {
        const J = (z + 1) % x, Q = xe[v][z], ce = xe[v][J], ie = xe[v + 1][J], de = xe[v + 1][z];
        if (ju(ae[Q], ae[ce], ae[ie], ae[de])) {
          const Me = ye([0, 1, 2].map((be) => (ae[Q][be] + ae[ce][be] + ae[ie][be] + ae[de][be]) / 4));
          fe.push([Q, ce, Me], [ce, ie, Me], [ie, de, Me], [de, Q, Me]);
        } else
          fe.push([Q, ce, ie], [Q, ie, de]);
      }
    const C = (v, z, J) => {
      const Q = ye(z ?? [0, 1, 2].map((ce) => v.reduce((ie, de) => ie + ae[de][ce], 0) / v.length));
      for (let ce = 0; ce < x; ce++) {
        const ie = [v[ce], v[(ce + 1) % x], Q];
        fe.push(J ? ie.reverse() : ie);
      }
    };
    if (C(xe[0], d, !0), C(xe.at(-1), I, !1), ae.length > 512 || fe.length > 512)
      return y("loft over the CAD Script polyhedron limits");
    let j = 0;
    for (const [v, z, J] of fe) {
      const [Q, ce, ie] = [ae[v], ae[z], ae[J]];
      j += Q[0] * (ce[1] * ie[2] - ce[2] * ie[1]) - Q[1] * (ce[0] * ie[2] - ce[2] * ie[0]) + Q[2] * (ce[0] * ie[1] - ce[1] * ie[0]);
    }
    if (j < 0)
      for (const v of fe)
        v.reverse();
    return `polyhedron(${JSON.stringify(ae.map((v) => v.map((z) => Number(ke(z)))))}, ${JSON.stringify(fe)})`;
  }
  function ze(m, d, I) {
    const k = () => y("sweep along a rail other than an exact helix");
    if (I.section !== void 0 || I.spine !== void 0 && I.spine !== "polyline" && I.spine !== "smooth" || I.transitionMode !== void 0 && I.transitionMode !== "right" && I.transitionMode !== "round" || !Array.isArray(d))
      return k();
    const ae = (Ie, Pe, rt = 1) => Ie.map((st, tt) => st + Pe[tt] * rt), fe = (Ie, Pe) => Ie.reduce((rt, st, tt) => rt + st * Pe[tt], 0), ye = (Ie) => Math.hypot(...Ie), xe = (Ie) => Ie.map((Pe) => Pe / ye(Ie)), x = (Ie, Pe) => [Ie[1] * Pe[2] - Ie[2] * Pe[1], Ie[2] * Pe[0] - Ie[0] * Pe[2], Ie[0] * Pe[1] - Ie[1] * Pe[0]], C = d.map((Ie) => Y(Ie)), j = O(I.bendRadius ?? 0);
    if (C.length < 2 || C.length > 256)
      return k();
    if (I.spine === "smooth" && C.length > 2)
      return y("sweep along a smooth rail");
    if (ye(C[0]) > 1e-9)
      return y("sweep along a rail that does not start at the origin");
    const v = C.slice(1).map((Ie, Pe) => ae(Ie, C[Pe], -1));
    v.some((Ie) => ye(Ie) < 1e-9) && E(g("A kernelCAD rail needs distinct points"));
    const z = v.map(xe), J = !m.circle && !m.expression && m.contours.length === 1 && U.has(m.contours[0]) ? m.contours[0] : void 0, Q = J ? Math.hypot(J[0][0], J[0][1]) : 0, ie = !!J && Q > 0 && J.every((Ie, Pe) => {
      const rt = J[(Pe + 1) % J.length], st = Math.abs(Ie[0] * rt[1] - Ie[1] * rt[0]) / Q ** 2;
      return Math.abs(Math.hypot(Ie[0], Ie[1]) - Q) < 1e-9 * Q && st < Math.sin(Math.PI / 12) && Ie[0] * rt[0] + Ie[1] * rt[1] > 0;
    }) ? Q : m.circle && Math.hypot(m.circle.cx, m.circle.cy) < 1e-9 ? m.circle.r : void 0, de = Math.abs(z[0][2]) > 1 - 1e-12, Me = (Ie) => Math.max(96, Math.min(256, Math.ceil(12 * Math.PI / Ie))), be = 0.2, Ce = (Ie, Pe, rt) => {
      const st = fe(Pe, rt), tt = x(Pe, rt), kt = ye(tt);
      if (kt < 1e-12)
        return Ie;
      const Lt = tt.map((nn) => nn / kt);
      return ae(ae(Ie.map((nn) => nn * st), x(Lt, Ie), kt), Lt, fe(Lt, Ie) * (1 - st));
    };
    let De = [0, 0];
    if (ie === void 0 && !m.ring && !de) {
      if (m.expression || m.contours.length !== 1)
        return y("sweep of a profile with holes to the side");
      const Ie = m.contours[0], Pe = U.get(Ie)?.map((rt) => Ie[rt]) ?? Ie;
      De = m.circle ? [m.circle.cx, m.circle.cy] : [0, 1].map((rt) => Pe.reduce((st, tt) => st + tt[rt], 0) / Pe.length);
    }
    const Ue = z[0].map((Ie) => -Ie), Ne = (Ie) => de ? Ie : Ce(Ie, [0, 0, 1], Ue);
    let Ke = Ne([1, 0, 0]), et = Ne([0, 1, 0]), Be = ae([De[0], De[1], 0], Ne([-De[0], -De[1], 0]));
    const Ge = fe(Be, z[0]);
    Be = ae(Be, z[0], -Ge);
    const Se = m.contours[0]?.length && !m.expression ? m.contours.flat() : void 0, Ae = (Ie) => ae(ae(Be, Ke, Ie[0]), et, Ie[1]), Fe = ie ?? m.ring?.outer ?? (Se ? Math.max(...Se.map((Ie) => ye(Ae(Ie)))) : void 0), _e = (Ie, Pe, rt, st, tt) => `affine([${[0, 1, 2].flatMap((kt) => [Pe[kt], rt[kt], st[kt], Ie[kt]]).map((kt) => Cr(Math.abs(kt) < 1e-15 ? 0 : kt)).join(", ")}], ${tt})`, Xe = (Ie) => {
      const Pe = xe(x(Ie, Math.abs(Ie[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
      return [Pe, x(Ie, Pe)];
    }, ct = v.map((Ie, Pe) => [Pe ? 0 : Ge, ye(Ie) + (Pe === v.length - 1 ? Ge : 0)]), Yt = v.map(() => 0), yn = v.map(() => []), jn = [], qr = [], Fn = 4 * ((Fe ?? 0) + Math.abs(Ge) + v.reduce((Ie, Pe) => Ie + ye(Pe), 0)), Kr = ie === void 0 ? _(m) : `circle2d(${ke(ie)}, ${it.defaultSegments})`;
    qr.push({ x: Ke, y: et, at: Be });
    for (let Ie = 1; Ie < v.length; Ie++) {
      const Pe = z[Ie - 1], rt = z[Ie], st = Math.acos(Math.max(-1, Math.min(1, fe(Pe, rt)))), tt = qr[Ie - 1];
      if (qr.push({ x: Ce(tt.x, Pe, rt), y: Ce(tt.y, Pe, rt), at: Ce(tt.at, Pe, rt) }), st < 1e-9)
        continue;
      if (Math.PI - st < 0.02)
        return y("sweep rail that turns back on itself");
      if (Fe === void 0)
        return y("sweep of a combined profile round a corner");
      const kt = xe(ae(rt, Pe, -fe(Pe, rt))), Lt = kt.map((vt) => -vt), nn = x(Lt, Pe), wr = (vt) => `affine2d(${[fe(tt.x, Lt), fe(tt.y, Lt), vt + fe(tt.at, Lt), fe(tt.x, nn), fe(tt.y, nn), fe(tt.at, nn)].map((ln) => Cr(Math.abs(ln) < 1e-15 ? 0 : ln)).join(", ")}, ${Kr})`, Qn = ie !== void 0;
      if (j > 0 && st >= 0.08) {
        j <= (Qn ? ie : Se ? Math.max(...Se.map((ln) => fe(ae(ae(tt.at, tt.x, ln[0]), tt.y, ln[1]), kt))) : Fe) && E(g("The kernelCAD bend radius must be larger than the pipe"));
        const vt = j * Math.tan(st / 2);
        Yt[Ie - 1] += vt, Yt[Ie] += vt, ct[Ie - 1][1] -= vt, ct[Ie][0] += vt, jn.push(_e(ae(ae(C[Ie], Pe, -vt), kt, j), Lt, Pe, nn, `revolve(${Qn ? `move2d(${ke(j)}, 0, ${Kr})` : wr(j)}, ${ke(st * 180 / Math.PI)}, ${Me(st)})`));
      } else if (I.transitionMode === "round" && st >= be) {
        if (!Se && ie === void 0 && !m.ring)
          return k();
        (Qn || !Se || Se.some((vt) => fe(ae(ae(tt.at, tt.x, vt[0]), tt.y, vt[1]), Lt) > 1e-9)) && jn.push(_e(C[Ie], Lt, Pe, nn, `revolve(intersect2d(${Qn ? Kr : wr(0)}, move2d(${ke(Fn / 2)}, 0, rectangle2d(${ke(Fn)}, ${ke(2 * Fn)}, true))), ${ke(st * 180 / Math.PI)}, ${Me(st)})`));
      } else {
        const vt = xe(ae(Pe, rt)), ln = Fe * Math.tan(st / 2) + Fe / 10, Yr = (xr) => {
          const [ul, fl] = Xe(xr);
          return _e(ae(C[Ie], xr, Fn / 2), ul, fl, xr, `box(${ke(Fn)}, ${ke(Fn)}, ${ke(Fn)})`);
        };
        ct[Ie - 1][1] += ln, ct[Ie][0] -= ln, yn[Ie - 1].push(Yr(vt)), yn[Ie].push(Yr(vt.map((xr) => -xr)));
      }
    }
    return v.some((Ie, Pe) => Yt[Pe] > ye(Ie) + 1e-9) && E(g("A leg of the kernelCAD rail is too short for its bends")), v.forEach((Ie, Pe) => {
      const [rt, st] = ct[Pe], tt = st - rt;
      if (tt < 1e-9)
        return;
      const { x: kt, y: Lt, at: nn } = qr[Pe], wr = x(kt, Lt), Qn = fe(wr, z[Pe]) > 0, vt = ie !== void 0 ? (() => {
        const [ln, Yr] = Xe(z[Pe]);
        return _e(ae(C[Pe], z[Pe], (rt + st) / 2), ln, Yr, z[Pe], `cylinder(${ke(ie)}, ${ke(tt)})`);
      })() : _e(ae(ae(C[Pe], nn), z[Pe], Qn ? rt : st), kt, Lt, wr, `extrudeProfile(${ke(tt)}, ${Kr})`);
      jn.push(yn[Pe].length ? `subtract(${vt}, ${yn[Pe].join(", ")})` : vt);
    }), le(jn.length === 1 ? jn[0] : `union(${jn.join(", ")})`, void 0, jn.length === 1 ? void 0 : { kind: "union", items: jn });
  }
  const qe = { xy: [0, 0, 1], xz: [0, 1, 0], yz: [1, 0, 0] };
  function Qe(m, d) {
    if (typeof m == "string" && qe[m])
      return { normal: qe[m], origin: [0, 0, 0] };
    if (S(m) && typeof m.plane == "string" && qe[m.plane] && Object.keys(m).every((I) => I === "plane" || I === "offset")) {
      const I = qe[m.plane], k = O(m.offset ?? 0);
      return { normal: I, origin: I.map((ae) => ae * k) };
    }
    if (d === "mirror" && S(m) && m.normal !== void 0 && Object.keys(m).every((I) => I === "normal" || I === "origin")) {
      const I = Y(m.normal);
      return Math.hypot(...I) < 1e-12 && E(g("Transform axis must be nonzero")), { normal: I, origin: Y(m.origin) };
    }
    return y(`${d} plane`);
  }
  const Re = (m, { normal: d, origin: I }) => I.every((k) => k === 0) ? `mirror(${at(d)}, ${m.source})` : `move(${at(I)}, mirror(${at(d)}, move(${at(I.map((k) => -k))}, ${m.source})))`, We = (m, d, I, k) => m.expression ? new ut([], void 0, I(m.expression)) : new ut(m.contours.map((ae) => {
    const fe = ae.map(d), ye = U.get(ae);
    return ye && U.set(fe, ye), fe;
  }), m.circle && k?.(m.circle));
  function $t(m, d, I, k) {
    const ae = ue(I, k === "extrude" ? ["twistAngle", "taperDeg", "symmetric", "faceLabels"] : ["twistAngle", "faceLabels"], k), fe = O(ae.twistAngle ?? 0), ye = O(ae.taperDeg ?? 0), xe = ae.symmetric === !0;
    if (d <= 0 && E(g("Expected a positive kernelCAD extrusion depth")), (fe !== 0 || xe) && ye !== 0 || fe !== 0 && xe)
      return y(`${k} with two of twistAngle, taperDeg and symmetric`);
    let x;
    if (ye !== 0) {
      Math.abs(ye) >= 90 && E(g("Expected a kernelCAD taper between -90 and 90 degrees"));
      const j = d * Math.tan(ye * Math.PI / 180);
      if (m.circle) {
        const v = m.circle.r - j;
        v <= 0 && E(g("The kernelCAD taper closes the profile")), x = `move(${at([m.circle.cx, m.circle.cy, d / 2])}, frustum(${ke(m.circle.r)}, ${ke(v)}, ${ke(d)}))`;
      } else {
        if (m.expression || m.contours.length !== 1 || m.contours[0].length > 256)
          return y(`${k} taperDeg of a profile with holes`);
        const v = Kf(m.contours[0], j);
        if (!v)
          return E(g("The kernelCAD taper closes the profile"));
        x = `loft([[${m.contours[0].map((z) => at([z[0], z[1], 0])).join(", ")}], [${v.map((z) => at([z[0], z[1], d])).join(", ")}]])`;
      }
    } else
      x = fe === 0 ? `extrudeProfile(${ke(d)}, ${_(m)})` : `extrudeProfile(${ke(d)}, ${_(m)}, ${ke(fe)}, ${Math.min(4096, Math.max(1, Math.ceil(Math.abs(fe))))})`;
    const C = le(xe ? `move(${at([0, 0, -d / 2])}, ${x})` : x);
    for (const { name: j, from: v, to: z } of m.labels) {
      const J = (Q, ce) => [0, 1].map((ie) => Q(v[ie], z[ie]) + ce);
      b.push({ origin: C.source, name: j, edges: { within: { min: [...J(Math.min, -1e-3), -1e-3], max: [...J(Math.max, 1e-3), d + 1e-3] } } });
    }
    return xt(C.source, ae.faceLabels), C;
  }
  function xt(m, d) {
    if (d !== void 0) {
      if (!S(d))
        return y("faceLabels");
      for (const [I, k] of Object.entries(d))
        b.push({ origin: m, name: I, face: Ut(k, "faceLabels") });
    }
  }
  function ot(m, d) {
    if (On.test(m.source))
      return y(`${d} after a fillet, chamfer, shell or draft`);
    let I;
    try {
      I = Zt({ version: Nr, language: "brickwright-cad-script", parameters: {}, source: io(m.source) }).shape;
    } catch {
      return y(`${d} of a part over the CAD Script limits`);
    }
    const k = Go(I);
    return [...k.min, ...k.max].some((ae) => ae === void 0) ? y(`${d} of a cut or intersected solid whose bounds are not certain`) : { min: k.min, max: k.max };
  }
  const en = { top: [2, 1, 0, 1], bottom: [2, -1, 0, 1], front: [1, -1, 0, 2], back: [1, 1, 0, 2], left: [0, -1, 1, 2], right: [0, 1, 1, 2] }, tn = (m, d, I, k) => k ? !1 : n.features ? !0 : y(typeof I == "string" && I in en ? `shape.${d} on a solid other than a box or cylinder` : `${d} face ${typeof I == "string" ? I : "selector"}`);
  function An(m, d) {
    if (typeof d != "string" || !m.frame)
      return;
    const I = b.filter((j) => j.name === d && j.face && Ts(m.source, j.origin, c)), k = I.length === 1 ? I[0].face : void 0, ae = k && "side" in k ? k.side : d, fe = en[ae];
    if (!fe)
      return;
    const [ye, xe, x, C] = fe;
    return { frame: m.frame, n: ye, sign: xe, ua: x, va: C };
  }
  const Vr = (m, d, I) => m === 2 ? d > 0 ? I : `axisRotate([1, 0, 0], 180, ${I})` : m === 1 ? `axisRotate([1, 0, 0], ${d > 0 ? -90 : 90}, ${I})` : d > 0 ? `axisRotate([1, 1, 1], 120, ${I})` : `axisRotate([0, 0, 1], 90, axisRotate([1, 0, 0], -90, ${I}))`, Cn = (m, d, I, k) => Array.from({ length: k }, (ae, fe) => [m + I * Math.cos(2 * Math.PI * fe / k), d + I * Math.sin(2 * Math.PI * fe / k)]), nl = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }, Xn = (m, d) => {
    if (typeof m == "string") {
      const k = /^([+-]?)([xyz])$/i.exec(m);
      return k ? nl[k[2].toUpperCase()].map((ae) => k[1] === "-" ? -ae : ae) : y(`${d} ${m}`);
    }
    const I = Y(m);
    return Math.hypot(...I) < 1e-12 && E(g("Transform axis must be nonzero")), I;
  }, ci = (m) => {
    const d = ["atX", "atY", "atZ"].map((I) => m[I] === void 0 ? void 0 : O(m[I]));
    return d.some((I) => I !== void 0) ? { at: d } : {};
  }, br = (m, d) => m[d] === void 0 ? {} : { [d]: O(m[d]) }, rl = { PLANE: "plane", CYLINDER: "cylinder", CYLINDRE: "cylinder", CONE: "cone", SPHERE: "sphere", TORUS: "torus" };
  function Ut(m, d) {
    if (m instanceof jt)
      return m.target !== "face" && m.target !== "any" ? y(`${d} face by a query for ${m.target}s`) : { query: m.ast };
    if (typeof m == "string") {
      if (m in en)
        return { side: m };
      const ye = /^@kc\[([^/\]]+)\/(?:face|edge)\/([^/\]]+)\]$/.exec(m), xe = /^([A-Za-z][\w-]*)\.(.+)$/.exec(m);
      return ye ? { label: ye[2], ...ye[1] === "base" ? {} : { owner: ye[1] } } : xe ? { label: xe[2], owner: xe[1] } : /^[\w-]+$/.test(m) ? { label: m } : y(`${d} at the named face '${m}'`);
    }
    const I = S(m) ? ue(m, ["atX", "atY", "atZ", "containsPoint", "byNormal", "parallelTo", "parallel", "extreme", "minArea", "maxArea", "ofSurfaceType", "tolerance"], `${d} face`) : y(`${d} face`), k = I.parallelTo ?? I.parallel, ae = { XY: [0, 0, 1], XZ: [0, 1, 0], YZ: [1, 0, 0] }, fe = I.ofSurfaceType === void 0 ? void 0 : rl[String(I.ofSurfaceType)] ?? y(`${d} face of type ${String(I.ofSurfaceType)}`);
    return {
      ...ci(I),
      ...I.containsPoint === void 0 ? {} : { contains: Y(I.containsPoint) },
      ...I.byNormal === void 0 ? {} : { normal: Xn(I.byNormal, `${d} face normal`) },
      ...k === void 0 ? {} : { parallel: typeof k == "string" && ae[k] || Xn(k, `${d} face`) },
      ...I.extreme === void 0 ? {} : { extreme: Xn(I.extreme, `${d} face`) },
      ...br(I, "minArea"),
      ...br(I, "maxArea"),
      ...br(I, "tolerance"),
      ...fe ? { surface: fe } : {}
    };
  }
  const ol = { LINE: "line", CIRCLE: "circle", ELLIPSE: "ellipse" };
  function Oo(m, d, I) {
    if (m === void 0)
      return { all: !0 };
    if (m instanceof jt)
      return m.target === "edge" ? { query: m.ast } : { faces: [Ut(m, d)] };
    if (m instanceof xa)
      return I && m.shape.source === I.source ? m.edges : y(`${d} edges selected on another shape`);
    if (typeof m == "string")
      return { faces: [Ut(m, d)] };
    if (!S(m))
      return y(`${d} edges chosen by a query object or an earlier selection`);
    if ("face" in m)
      return ue(m, ["face"], `${d} edges`), { faces: (Array.isArray(m.face) ? m.face : [m.face]).map((C) => Ut(C, d)) };
    const k = ue(m, ["atX", "atY", "atZ", "near", "within", "parallel", "parallelTo", "perpendicular", "perpendicularTo", "convex", "concave", "ofCurveType", "tolerance", "angleTolerance", "ofFace"], `${d} edges`), ae = k.parallel ?? k.parallelTo, fe = k.perpendicular ?? k.perpendicularTo, ye = k.ofCurveType === void 0 ? void 0 : ol[String(k.ofCurveType)] ?? y(`${d} edges of type ${String(k.ofCurveType)}`);
    for (const C of ["convex", "concave"])
      if (k[C] !== void 0 && typeof k[C] != "boolean")
        return y(`${d} edges option ${C}`);
    const xe = k.convex !== void 0 ? k.convex : k.concave !== void 0 ? !k.concave : void 0;
    if (k.convex !== void 0 && k.concave !== void 0 && k.convex === k.concave)
      return y(`${d} edges both convex and concave`);
    let x;
    if (k.within !== void 0) {
      const C = ue(k.within, ["min", "max", "xMin", "xMax", "yMin", "yMax", "zMin", "zMax"], `${d} edges within`), j = (v, z) => C[v] !== void 0 ? Y(C[v]) : ["x", "y", "z"].map((J) => C[J + z] === void 0 ? void 0 : O(C[J + z]));
      x = { min: j("min", "Min"), max: j("max", "Max") };
    }
    return {
      ...ci(k),
      ...ae === void 0 ? {} : { parallel: Xn(ae, `${d} edges along`) },
      ...fe === void 0 ? {} : { perpendicular: Xn(fe, `${d} edges across`) },
      ...xe === void 0 ? {} : { convex: xe },
      ...ye ? { curve: ye } : {},
      ...br(k, "tolerance"),
      ...br(k, "angleTolerance"),
      ...x ? { within: x } : {},
      ...k.ofFace === void 0 ? {} : { ofFace: Ut(k.ofFace, d) }
    };
  }
  function sl(m, d, I) {
    const k = `shape.${d}`, ae = e.slice(0, s).split(`
`).length, fe = (x) => {
      const C = O(x);
      return C >= 0.01 && C <= 1e4 || E(g("Fillet and chamfer sizes must be between 0.01 and 10000 mm")), C;
    };
    if (d === "draft") {
      const x = ue(I[1], ["face", "neutralPlane", "pullDir"], k), C = O(I[0]);
      if (Math.abs(C) >= 0.01 && Math.abs(C) <= 89 || E(g("The draft angle must be between 0.01 and 89 degrees, or negative to tilt the other way")), x.face === void 0)
        return y(`${k} without a face`);
      c.push({ operation: d, source: m.source, line: ae, draft: { angle: C, faces: (Array.isArray(x.face) ? x.face : [x.face]).map((j) => Ut(j, k)), ...x.neutralPlane === void 0 ? {} : { neutral: Ut(x.neutralPlane, k) }, ...x.pullDir === void 0 ? {} : { pull: Xn(x.pullDir, `${k} pull direction`) } } });
    } else if (d === "shell") {
      const x = ue(I[1], ["face", "direction", "closed"], k);
      if (x.direction !== void 0 && x.direction !== "inward" && x.direction !== "outward")
        return y(`${k} direction ${String(x.direction)}`);
      if (x.face === void 0 != (x.closed === !0))
        return y(`${k} without an open face`);
      c.push({ operation: d, source: m.source, wall: fe(I[0]), open: x.face === void 0 ? [] : (Array.isArray(x.face) ? x.face : [x.face]).map((C) => Ut(C, k)), ...x.direction === "outward" ? { outward: !0 } : {}, line: ae });
    } else if (Array.isArray(I[0])) {
      const x = d === "fillet" ? "radius" : "distance";
      I[0].length || E(g("Expected a bounded kernelCAD array")), c.push({ operation: d, source: m.source, line: ae, groups: I[0].map((C) => {
        const j = ue(C, ["edges", x], `${k} group`);
        return { size: fe(j[x]), edges: Oo(j.edges, k, m) };
      }) });
    } else {
      if (S(I[0]) || d === "fillet" && I.length > 2)
        return y(`${k} with a radius that changes along the edge`);
      let x;
      if (I[2] !== void 0) {
        const C = ue(I[2], ["distance2", "angleDeg", "face"], k);
        if (C.distance2 === void 0 == (C.angleDeg === void 0))
          return y(`${k} without one second leg`);
        const j = C.face ?? (typeof I[1] == "string" ? I[1] : S(I[1]) && Object.keys(I[1]).length === 1 ? I[1].face : void 0);
        if (j === void 0 || Array.isArray(j))
          return y(`${k} with two legs and no face to measure on`);
        x = { ...C.distance2 !== void 0 ? { distance2: fe(C.distance2) } : { angle: O(C.angleDeg) }, on: Ut(j, k) };
      }
      c.push({ operation: d, source: m.source, line: ae, groups: [{ size: fe(I[0]), edges: Oo(I[1], k, m) }], ...x ? { leg: x } : {} });
    }
    c.length > 64 && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit");
    const ye = c.at(-1).groups, xe = d !== "shell" && d !== "draft" && ye?.length === 1 && ("all" in ye[0].edges || Object.keys(ye[0].edges).every((x) => ["parallel", "convex", "tolerance", "angleTolerance"].includes(x)));
    return le(Xo(c.length - 1), m.color, void 0, xe ? m.frame : void 0);
  }
  function li(m, d) {
    return c.push({ operation: d.pad ? "pad" : "cut", source: m.source, line: e.slice(0, s).split(`
`).length, place: d }), c.length > 64 && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), le(Xo(c.length - 1), m.color, void 0, d.pad ? void 0 : m.frame);
  }
  const In = (m) => m instanceof jt ? m : y("query argument");
  function Do(m, d, I) {
    const k = (ye) => typeof ye == "string" ? ye : y(`query ${m} argument`), ae = (ye) => new jt("any", ye), fe = (ye) => ye === void 0 ? {} : { kind: da.find((xe) => xe === ye) ?? y("query kind") };
    if (I) {
      if (m === "asLenient")
        return new jt(I.target, I.ast, !0);
      if (m === "toString")
        return rd(I);
      if (m === "toJSON")
        return W({ _kind: "kc.query", target: I.target, ast: I.ast, ...I.lenient ? { lenient: !0 } : {} });
      if (m === "nth")
        return new jt(I.target, { op: "nthElement", query: I.ast, index: O(d[0]) }, I.lenient);
      const ye = In(d[0]).ast;
      return new jt(I.target, m === "minus" ? { op: "subtraction", a: I.ast, b: ye } : { op: m === "and" ? "intersection" : "union", queries: [I.ast, ye] }, I.lenient);
    }
    if (da.some((ye) => ye === m))
      return nd(m, d.map(In));
    switch (m) {
      case "nothing":
        return ae({ op: "nothing" });
      case "everything": {
        const ye = fe(d[0]).kind;
        return ye ? new jt(ye, { op: "everything", kind: ye }) : y("query kind");
      }
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return ae({ op: m, id: k(d[0]), ...fe(d[1]) });
      case "ownedByPart":
        return ae({ op: m, query: In(d[0]).ast });
      case "ownerPart":
        return new jt("part", { op: m, query: In(d[0]).ast });
      case "union":
      case "intersection": {
        const ye = d.map(In);
        return ye.length ? new jt(ye[0].target, { op: m, queries: ye.map((xe) => xe.ast) }) : y(`query ${m} of nothing`);
      }
      case "subtraction": {
        const [ye, xe] = [In(d[0]), In(d[1])];
        return new jt(ye.target, { op: m, a: ye.ast, b: xe.ast });
      }
      case "containsPoint":
        return ae({ op: m, query: { op: "nothing" }, point: Y(d[0]) });
      case "closestTo":
        return ae({ op: m, query: { op: "nothing" }, point: Y(d[0]), ...d[1] === void 0 ? {} : { k: O(d[1]) } });
      case "geometryType":
        return ae({ op: m, query: { op: "nothing" }, geomType: k(d[0]) });
      case "withLabel":
        return ae({ op: m, query: { op: "nothing" }, label: k(d[0]) });
      case "withFeatureName":
        return ae({ op: m, query: { op: "nothing" }, name: k(d[0]) });
      case "nthElement": {
        const ye = In(d[0]);
        return new jt(ye.target, { op: m, query: ye.ast, index: O(d[1]) });
      }
      case "fromString":
        return ae({ op: m, ref: k(d[0]) });
      default:
        return y(`query ${m}`);
    }
  }
  const Jr = (m) => m instanceof jt ? Jr(Do("toJSON", [], m)) : Array.isArray(m) ? m.map(Jr) : S(m) ? Object.fromEntries(Object.entries(m).map(([d, I]) => [d, Jr(I)])) : m == null || ["number", "string", "boolean"].includes(typeof m) ? m : y("JSON.stringify of a shape"), ui = /* @__PURE__ */ new Map();
  function il(m) {
    const d = ue(m[1], ["thickness", "kFactor", "faceLabels"], "sheetMetal");
    if (!(m[0] instanceof ut))
      return y("sheetMetal of something other than a closed profile");
    const I = O(d.kFactor);
    I >= 0 && I <= 1 || E(g("The K-factor must be between 0 (inside) and 1 (outside)."));
    const k = $t(m[0], O(d.thickness), void 0, "sheetMetal");
    return ui.set(k.source, I), k;
  }
  function al(m, d) {
    const I = e.slice(0, s).split(`
`).length;
    if (!S(d[0]) || Object.keys(d[0]).length !== 1 || d[0].atX === void 0 && d[0].atY === void 0)
      return y("shape.bend at something other than { atX } or { atY }");
    const k = d[0].atX !== void 0 ? "x" : "y", ae = O(d[0].atX ?? d[0].atY), fe = O(d[1]), ye = O(d[2]);
    let xe = m.source, x = !0;
    for (let j = On.exec(xe); j; j = On.exec(xe)) {
      const v = c[Number(j[1])];
      v.bend && (x = !1), xe = v.source;
    }
    const C = [...ui].filter(([j]) => xe.includes(j));
    return C.length !== 1 ? y("shape.bend of something other than one sheetMetal() blank") : (c.push({ operation: "bend", source: m.source, line: I, bend: { axis: k, at: ae, angle: fe, radius: ye, kFactor: C[0][1], first: x } }), c.length > 64 && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), le(Xo(c.length - 1), m.color));
  }
  function bt(m, d) {
    ++r > it.callDepth && E(g("kernelCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (m instanceof Ar) {
        const x = new Dn(m.scope);
        if (m.node.id && x.values.set(m.node.id.name, m), m.node.params.forEach((j, v) => {
          j.type === "RestElement" ? G(j.argument, d.slice(v), x) : G(j, d[v], x);
        }), m.node.body.type !== "BlockStatement")
          return q(m.node.body, x);
        const C = ne(m.node.body.body, x);
        return C instanceof ns ? C.value : void 0;
      }
      if (!(m instanceof ft))
        return y("call target");
      const I = m.path, k = m.receiver;
      if (I.startsWith("Math.")) {
        const C = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, exp: Math.exp, log: Math.log, log2: Math.log2, log10: Math.log10, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh }[I.slice(5)];
        if (!C)
          return y(I);
        if ((I === "Math.min" || I === "Math.max") && d.some((j) => j instanceof zn)) {
          const j = d.filter((Q) => !(Q instanceof zn)).map(X), v = d.filter((Q) => Q instanceof zn), z = I === "Math.min", J = z ? Math.min(...j) : Math.max(...j);
          return j.length && v.every((Q) => z ? Q.lower >= J : Q.upper <= J) ? J : new zn(z ? Math.min(J, ...v.map((Q) => Q.lower)) : Math.max(J, ...v.map((Q) => Q.lower)), z ? Math.min(J, ...v.map((Q) => Q.upper)) : Math.max(J, ...v.map((Q) => Q.upper)));
        }
        return C(...d.map(X));
      }
      if (I.startsWith("q."))
        return Do(I.slice(2), d);
      if (I.startsWith("Query."))
        return Do(I.slice(6), d, k);
      switch (I) {
        case "JSON.stringify":
          return d.length !== 1 ? y("JSON.stringify options") : JSON.stringify(Jr(d[0]));
        case "JSON.parse": {
          if (d.length !== 1 || typeof d[0] != "string")
            return y("JSON.parse options");
          let x;
          try {
            x = JSON.parse(d[0]);
          } catch {
            return E(g("kernelCAD source threw an error"));
          }
          return W(x);
        }
        case "spring": {
          const x = ue(d[0], ["length", "coilRadius", "wireRadius", "turns", "axis", "endStyle", "pointsPerTurn"], "spring"), [C, j, v, z] = ["length", "coilRadius", "wireRadius", "turns"].map((Be) => O(x[Be])), J = x.axis ?? "Z", Q = C / z;
          if (C > 0 && v > 0 && z > 0 && j > v || E(g("Expected a kernelCAD spring with positive sizes and a wire thinner than its coil")), x.endStyle !== void 0 && x.endStyle !== "open" || !["X", "Y", "Z"].includes(J))
            return y("spring option endStyle or axis");
          const ce = Math.atan(Q / (2 * Math.PI * j));
          if (Q * Math.cos(ce) <= 2 * v)
            return y("spring whose coils touch");
          const ie = Math.ceil(z * 3 - 1e-9), de = z / ie, Me = Math.max(2, Math.ceil(de * 24 - 1e-9)), be = (Be) => Math.sqrt(Be / Math.sin(Be)), Ce = be(2 * Math.PI * de / Me), De = v * be(Math.PI / 10);
          if (ie > 400)
            return y("spring with more than 133 turns");
          const Ue = Array.from({ length: 20 }, (Be, Ge) => {
            const Se = 2 * Math.PI * Ge / 20, Ae = j + De * Math.cos(Se), Fe = -De * Math.sin(Se) * Math.sin(ce), _e = De * Math.sin(Se) * Math.cos(ce);
            return [Math.hypot(Ae, Fe) * Ce - j, _e - Q * Math.atan2(Fe, Ae) / (2 * Math.PI)];
          }), Ne = pe(Ue, { radius: j, pitch: Q, turns: de, start: 0 }, 10), Ke = Array.from({ length: ie }, (Be, Ge) => Ge ? `move([0, 0, ${Cr(Ge * de * Q)}], axisRotate([0, 0, 1], ${Cr(Ge * de * 360)}, ${Ne}))` : Ne), et = Ke.length === 1 ? Ne : `union(${Ke.join(", ")})`;
          return le(J === "Z" ? et : J === "X" ? `axisRotate([0, 1, 0], 90, ${et})` : `axisRotate([1, 0, 0], -90, ${et})`);
        }
        case "selectEdges": {
          if (!n.features)
            return y("selectEdges");
          const x = te(d[0]);
          return new xa(x, Oo(d[1], "selectEdges", x));
        }
        case "Array": {
          if (d.length !== 1 || typeof d[0] != "number")
            return oe([...d]);
          const x = d[0];
          return (!Number.isInteger(x) || x < 0 || x > it.arrayItems) && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: x }, () => {
          });
        }
        case "Number":
          return Number(d[0]);
        case "String":
          return String(d[0]);
        case "Number.isFinite":
          return typeof d[0] == "number" && Number.isFinite(d[0]);
        case "Array.isArray":
          return Array.isArray(d[0]);
        case "Array.from": {
          const x = d[0];
          if (!S(x) || typeof x.length != "number")
            return y("Array.from source");
          const C = O(x.length);
          return (C < 0 || C > it.arrayItems) && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: C }, (j, v) => d[1] === void 0 ? void 0 : bt(d[1], [void 0, v]));
        }
        case "Object.entries":
          return S(d[0]) ? Object.entries(d[0]).map(([x, C]) => [x, C]) : y("Object.entries source");
        case "Object.keys":
          return S(d[0]) ? Object.keys(d[0]) : y("Object.keys source");
        case "Object.values":
          return S(d[0]) ? Object.values(d[0]) : y("Object.values source");
        case "meta":
          if (!S(d[0]))
            return y("meta arguments");
          h = d[0];
          return;
        case "presets":
          return;
        case "param": {
          const x = d[0];
          if (typeof x != "string")
            return y("param name");
          const C = Object.hasOwn(t, x) ? t[x] : d[1];
          if (!["number", "string", "boolean"].includes(typeof C))
            return y("param default");
          const j = S(d[2]) ? d[2] : void 0;
          return typeof C == "number" && j && (typeof j.min == "number" && C < j.min || typeof j.max == "number" && C > j.max) && E(g`kernelCAD parameter “${x}” is outside its declared range`), p[x] = C, C;
        }
        case "params": {
          if (!S(d[0]))
            return y("params declaration");
          const x = L();
          for (const [C, j] of Object.entries(d[0])) {
            const v = Object.hasOwn(t, C) ? t[C] : S(j) ? j.default : j;
            if (!["number", "string", "boolean"].includes(typeof v))
              return y("params default");
            p[C] = v, x[C] = v;
          }
          return x;
        }
        case "Promise.all":
          return d[0];
        case "Promise.resolve":
          return d[0];
        case "assembly":
          return new Er(typeof d[0] == "string" ? d[0] : "model");
        case "box": {
          const [x, C, j] = d.slice(0, 3).map(O);
          (x === 0 || C === 0 || j === 0) && E(g("Expected nonzero kernelCAD box dimensions"));
          const v = d[4] === void 0 ? void 0 : ue(d[4], ["faceLabels"], "box").faceLabels, z = `box(${ke(Math.abs(x))}, ${ke(Math.abs(C))}, ${ke(Math.abs(j))})`, J = [x, C, j], Q = d[3] === !0 ? { min: J.map((ie) => -Math.abs(ie) / 2), max: J.map((ie) => Math.abs(ie) / 2) } : { min: J.map((ie) => Math.min(0, ie)), max: J.map((ie) => Math.max(0, ie)) }, ce = le(d[3] === !0 ? z : `move(${at([x / 2, C / 2, j / 2])}, ${z})`, void 0, void 0, Q);
          return l.push(Zf(Q.min, Q.max, ce.source)), xt(ce.source, v), ce;
        }
        case "cylinder": {
          const x = O(d[0]), C = O(d[1]);
          (x <= 0 || C <= 0) && E(g("Expected positive kernelCAD cylinder dimensions")), S(d[2]) && y("cylinder options in the segments argument");
          const j = d[3] === void 0 ? void 0 : ue(d[3], ["faceLabels"], "cylinder").faceLabels, v = le(`move([0, 0, ${ke(x / 2)}], cylinder(${ke(C)}, ${ke(x)}))`, void 0, void 0, { min: [-C, -C, 0], max: [C, C, x] });
          return xt(v.source, j), l.push({ origin: v.source, labels: [["top", x, 1], ["bottom", 0, -1]].map(([z, J, Q]) => ({ owners: [], slot: `side:${z}`, patch: { kind: "plane", origin: [0, 0, J], normal: [0, 0, Q] } })) }), v;
        }
        case "sphere": {
          const x = O(d[0]);
          return x <= 0 && E(g("Expected a positive kernelCAD sphere radius")), le(`sphere(${ke(x)}, ${it.defaultSegments})`);
        }
        case "torus": {
          const x = O(d[0]), C = O(d[1]);
          return (x <= C || C <= 0) && E(g("Expected a kernelCAD torus with a positive tube inside its ring")), d[2] === void 0 ? le(`torus(${ke(x)}, ${ke(C)})`) : le(`revolve(${_(new ut([Cn(x, 0, C, u(d[2]))]))}, 360)`);
        }
        case "extrudePolygon": {
          const x = K(d[0]).map((j) => Y(j, 2)), C = O(d[1]);
          return $t(new ut([x]), C, d[2], "extrudePolygon");
        }
        case "extrudeRect": {
          const [x, C, j] = d.slice(0, 3).map(O);
          return $t(new ut([], void 0, `rectangle2d(${ke(x)}, ${ke(C)}, true)`), j, d[3], "extrudeRect");
        }
        case "extrudeCircle": {
          const [x, C] = d.slice(0, 2).map(O);
          return $t(new ut([], void 0, `circle2d(${ke(x)}, ${it.defaultSegments})`), C, d[2], "extrudeCircle");
        }
        case "sheetMetal":
          return il(d);
        case "path":
          return new ts();
        case "union": {
          const x = d.flat().map(te);
          return x.length || E(g("Expected kernelCAD solid geometry")), x.length === 1 ? x[0] : bt(new ft("Shape.union", x[0]), x.slice(1));
        }
        case "dfmSpec":
        case "setCameraTarget":
        case "setCameraDistance":
        case "setRenderEnvironment":
        case "animationView":
          a.add(g`Ignored kernelCAD metadata ${I}()`);
          return;
        case "spurGear": {
          const x = ue(d[0], ["module", "teeth", "faceWidth", "bore", "backlash", "pressureAngle", "faceLabels"], "spurGear"), C = O(x.faceWidth), j = O(x.bore ?? 0), v = `spurGear2d(${ke(O(x.module))}, ${ke(O(x.teeth))}, ${ke(O(x.pressureAngle ?? 20))}, ${ke(O(x.backlash ?? 0.05 * O(x.module)))})`;
          return C > 0 || E(g("Expected a positive kernelCAD extrusion depth")), le(`extrudeProfile(${ke(C)}, ${j > 0 ? `subtract2d(${v}, circle2d(${ke(j / 2)}, ${it.defaultSegments}))` : v})`);
        }
        case "sketch.text": {
          if (typeof d[0] != "string" || !d[0].trim())
            return y("sketch.text content");
          const x = ue(d[1], ["size", "align", "position", "rotation"], "sketch.text"), C = O(x.size), j = x.align === void 0 ? "left" : String(x.align), [v, z] = x.position === void 0 ? [0, 0] : Y(x.position, 2);
          return (C <= 0 || !["left", "center", "right"].includes(j)) && E(g("Invalid kernelCAD text size or alignment")), a.add(g("Text is drawn in CrispCAD’s own sans font; letter shapes and widths can differ from kernelCAD’s")), new ut([], void 0, `move2d(${ke(v)}, ${ke(z)}, rotate2d(${ke(O(x.rotation ?? 0))}, text2d(${JSON.stringify(d[0])}, ${ke(C)}, "sans", "${j}", "baseline", 1, 8)))`);
        }
        case "rib": {
          const x = te(d[0]), C = K(d[1]).map((J) => Y(J, 2)), j = ue(d[2], ["thickness", "height", "startZ"], "rib"), v = O(j.startZ ?? 0);
          (C.length < 2 || !(O(j.thickness) > 0 && O(j.height) > 0)) && E(g("Invalid kernelCAD rib"));
          const z = Yf(C, O(j.thickness));
          return z ? bt(new ft("Shape.union", x), [le(`move(${at([0, 0, v])}, extrudeProfile(${ke(O(j.height))}, ${_(new ut([z]))}))`)]) : y("rib with a bend too sharp to mitre");
        }
        // helix(): the rail points as the source builds them, remembered as a helix for sweep(rail, {spine:'helix'}).
        case "helix": {
          const x = ue(d[0], ["radius", "pitch", "turns", "axis", "pointsPerTurn", "startAngle"], "helix"), C = O(x.radius), j = O(x.pitch), v = O(x.turns), z = x.pointsPerTurn === void 0 ? 32 : O(x.pointsPerTurn), J = x.startAngle === void 0 ? 0 : O(x.startAngle), Q = x.axis === void 0 ? "Z" : String(x.axis);
          if (C > 0 && j > 0 && v > 0 && z >= 1 || E(g("Expected a kernelCAD helix with positive radius, pitch and turns")), Q !== "Z")
            return y("helix axis other than Z");
          const ce = Math.round(v * z) + 1;
          if (ce > 4096)
            return y("helix with more than 4,096 rail points");
          const ie = Array.from({ length: ce }, (de, Me) => {
            const be = 2 * Math.PI * Me / z + J;
            return [C * Math.cos(be), C * Math.sin(be), j * Me / z];
          });
          return he.set(ie, { radius: C, pitch: j, turns: v, start: J }), ie;
        }
        case "extrudeRoundedRect": {
          const [x, C, j, v] = d.slice(0, 4).map(O), z = ue(d[4], ["axis", "twistAngle", "faceLabels"], "extrudeRoundedRect"), J = z.axis === void 0 ? "z" : z.axis;
          if (z.twistAngle !== void 0 && O(z.twistAngle) !== 0 && y("extrudeRoundedRect twistAngle"), J !== "x" && J !== "y" && J !== "z")
            return y(`extrudeRoundedRect axis ${String(J)}`);
          (x <= 0 || C <= 0 || v <= 0 || j < 0) && E(g("Invalid kernelCAD rounded rectangle"));
          const Q = Math.min(j, Math.min(x, C) / 2 * 0.9999), ce = Q === 0 ? `extrudeProfile(${ke(v)}, rectangle2d(${ke(x)}, ${ke(C)}, true))` : `extrudeProfile(${ke(v)}, offset2d(${ke(Q)}, 1, ${it.defaultSegments}, rectangle2d(${ke(x - 2 * Q)}, ${ke(C - 2 * Q)}, true)))`;
          return le(J === "z" ? ce : J === "x" ? `axisRotate([1, 1, 1], 120, ${ce})` : `axisRotate([1, 0, 0], -90, ${ce})`);
        }
        // Mask prisms: a polygon extruded by the span between two bounds, then turned onto its view.
        case "prismSide":
        case "prismSideY":
        case "prismFront":
        case "prismPlan": {
          const x = K(d[0]).map((Q) => Y(Q, 2));
          x.length < 3 && E(g("kernelCAD path needs at least three points"));
          const C = I === "prismSide" ? d[1] === void 0 ? 1200 : O(d[1]) : 0, [j, v] = I === "prismSide" ? [-C, C] : [O(d[1]), O(d[2])];
          v - j > 0 || E(g("Expected a positive kernelCAD extrusion depth"));
          const z = le(`extrudeProfile(${ke(v - j)}, ${_(new ut([x]))})`);
          if (I === "prismPlan")
            return le(`move(${at([0, 0, j])}, ${z.source})`);
          const J = me(z, [1, 0, 0], 90);
          return le(I === "prismFront" ? `move(${at([j, 0, 0])}, ${me(J, [0, 0, 1], 90).source})` : `move(${at([0, v, 0])}, ${J.source})`);
        }
        case "filletPolygon": {
          const x = K(d[0]).map((z) => Y(z, 2)), C = O(d[1]), j = ue(d[2], ["segments"], "filletPolygon"), v = j.segments === void 0 ? 8 : Math.max(1, Math.min(64, Math.round(O(j.segments))));
          return C < 0 && E(g("Invalid kernelCAD fillet radius")), $e(x, C, v);
        }
      }
      if (k instanceof ts) {
        const x = k.contours, C = () => {
          const j = x.at(-1);
          return j?.length || E(g("kernelCAD path needs moveTo first")), k.starts.at(-1).push(j.length - 1), j;
        };
        switch (I) {
          case "PathBuilder.moveTo":
            return x.push([[O(d[0]), O(d[1])]]), k.starts.push([]), k.tangent = void 0, k;
          case "PathBuilder.lineTo": {
            const j = C(), v = j.at(-1), z = [O(d[0]), O(d[1])];
            return Math.hypot(z[0] - v[0], z[1] - v[1]) > 1e-12 && (k.tangent = [z[0] - v[0], z[1] - v[1]]), j.push(z), k;
          }
          case "PathBuilder.threePointsArc": {
            const j = C(), v = j.at(-1), z = [O(d[0]), O(d[1])], J = [O(d[2]), O(d[3])];
            j.push(...Oe(v, z, J));
            const Q = [z[0] - v[0], z[1] - v[1]], ce = [J[0] - v[0], J[1] - v[1]], ie = [z[0] - J[0], z[1] - J[1]], de = Math.atan2(ce[0] * ie[1] - ce[1] * ie[0], ce[0] * ie[0] + ce[1] * ie[1]), Me = Math.cos(de), be = Math.sin(de);
            return k.tangent = [Q[0] * Me - Q[1] * be, Q[0] * be + Q[1] * Me], k;
          }
          case "PathBuilder.spline":
          case "PathBuilder.nurbsSegment":
          case "PathBuilder.smoothSpline": {
            const j = C(), v = j.at(-1), z = I.slice(12), J = (ie) => ie === void 0 ? void 0 : Y(ie, 2);
            let Q, ce;
            if (z === "smoothSpline") {
              const ie = ue(d[2], ["startTangent", "endTangent"], z), de = [O(d[0]), O(d[1])], Me = Math.hypot(de[0] - v[0], de[1] - v[1]) / 4, be = (Ue) => {
                const Ne = Math.hypot(Ue[0], Ue[1]);
                return Ne > 1e-9 ? Ue.map((Ke) => Ke / Ne) : E(g("Transform axis must be nonzero"));
              }, Ce = be(J(ie.startTangent) ?? k.tangent ?? [1, 0]), De = be(J(ie.endTangent) ?? [1, 0]);
              Me < 1e-9 && E(g("A kernelCAD arc needs two different end points")), Q = hd(v, [v[0] + Ce[0] * Me, v[1] + Ce[1] * Me], [de[0] - De[0] * Me, de[1] - De[1] * Me], de), ce = De;
            } else {
              const ie = K(d[0]).map((be) => Y(be, 2)), de = ue(d[1], z === "spline" ? ["startTangent", "endTangent", "tension"] : ["degree", "weights", "knots"], `path.${z}`);
              (!ie.length || Math.hypot(ie[0][0] - v[0], ie[0][1] - v[1]) > 1e-6) && E(g("A kernelCAD spline must start where the path is")), ie.length > 512 && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit");
              const Me = (be) => be === void 0 ? void 0 : K(be).map(O);
              Q = z === "spline" ? fd(ie, J(de.startTangent), J(de.endTangent)) : dd(ie, de.degree === void 0 ? 3 : O(de.degree), Me(de.weights), Me(de.knots));
            }
            return Q ? (j.push(...md(Q)), k.tangent = ce, k) : y(`path.${z} with these points`);
          }
          case "PathBuilder.sagittaArc":
          case "PathBuilder.bulgeArc":
          case "PathBuilder.radiusArc":
          case "PathBuilder.tangentArc":
          case "PathBuilder.bezierTo":
          case "PathBuilder.quadraticTo":
          case "PathBuilder.ellipseArc": {
            const j = C(), v = j.at(-1), z = I.slice(12);
            let J;
            if (z === "bezierTo" || z === "quadraticTo")
              J = zf([v, ...d.slice(0, z === "bezierTo" ? 3 : 2).map((Q) => Y(Q, 2))]);
            else {
              const Q = [O(d[0]), O(d[1])];
              if (Math.hypot(Q[0] - v[0], Q[1] - v[1]) < 1e-9 && E(g("A kernelCAD arc needs two different end points")), z === "tangentArc")
                k.tangent || E(g("kernelCAD tangentArc needs a segment before it")), J = Bf(v, Q, k.tangent);
              else if (z === "ellipseArc") {
                const ce = ue(d[4], ["rotationDeg", "largeArc", "clockwise"], "ellipseArc"), ie = O(d[2]), de = O(d[3]);
                (ie <= 0 || de <= 0) && E(g("Expected positive kernelCAD ellipse radii")), J = Vf(v, Q, ie, de, O(ce.rotationDeg ?? 0), ce.largeArc === !0, ce.clockwise === !0);
              } else
                J = z === "sagittaArc" ? Hs(v, Q, O(d[2])) : z === "bulgeArc" ? Lf(v, Q, O(d[2])) : Ff(v, Q, O(d[2]));
              if (!J)
                return E(g("The radius of a kernelCAD radiusArc is smaller than half its chord"));
            }
            return j.push(...J.points), k.tangent = J.tangent, k;
          }
          case "PathBuilder.ellipse": {
            const [j, v, z, J] = d.slice(0, 4).map(O), Q = ue(d[4], ["rotationDeg"], "ellipse");
            return (z <= 0 || J <= 0) && E(g("Expected positive kernelCAD ellipse radii")), new ut([Uf(j, v, z, J, O(Q.rotationDeg ?? 0), it.defaultSegments)]);
          }
          case "PathBuilder.slot": {
            const j = ue(d[2], ["width", "centerDistance", "length", "angleDeg"], "slot"), v = O(j.width);
            j.length === void 0 == (j.centerDistance === void 0) && E(g("A kernelCAD slot takes either centerDistance or length"));
            const z = j.length === void 0 ? O(j.centerDistance) : O(j.length) - v;
            return v > 0 && z > 0 || E(g("Expected a kernelCAD slot longer than it is wide")), new ut([Jf(O(d[0]), O(d[1]), v, z, O(j.angleDeg ?? 0))]);
          }
          case "PathBuilder.label": {
            const j = x.at(-1), v = k.starts.at(-1)?.at(-1), z = v === void 0 ? void 0 : j?.[v], J = j?.at(-1);
            return typeof d[0] == "string" && z && J && k.labels.push({ name: d[0], from: [...z], to: [...J] }), k;
          }
          case "PathBuilder.close": {
            const j = x.map((v, z) => {
              const J = v.slice(), Q = k.starts[z].slice();
              return J.length > 1 && Math.hypot(J[0][0] - J.at(-1)[0], J[0][1] - J.at(-1)[1]) < 1e-9 ? J.pop() : Q.push(J.length - 1), J.length < 3 && E(g("kernelCAD path needs at least three points")), Q.length < J.length && U.set(J, Q), J;
            });
            return j.length || E(g("kernelCAD path needs moveTo first")), new ut(j, void 0, void 0, [...k.labels]);
          }
          case "PathBuilder.circle": {
            const [j, v, z] = d.slice(0, 3).map(O);
            return z <= 0 && E(g("Expected a positive kernelCAD circle radius")), new ut([Cn(j, v, z, u(d[3]))], d[3] === void 0 ? { cx: j, cy: v, r: z } : void 0);
          }
        }
        return y(I.replace("PathBuilder.", "path."));
      }
      if (k instanceof ut) {
        switch (I) {
          // A sweep along an exact helix is a screw motion of the section (the source places it, then turns it
          // about Z while it rises pitch per turn). A transverse section (in XY, origin on the axis) is a twisted
          // extrusion; an axial one (x radial from the helix start point, y along the axis) is written as the
          // swept polyhedron, in pieces within the polyhedron limits.
          case "Sketch.sweep": {
            const x = ue(d[1], ["spine", "section", "bendRadius", "transitionMode", "frenet", "faceLabels"], "sweep"), C = Array.isArray(d[0]) ? he.get(d[0]) : void 0;
            if (x.spine !== "helix" || !C)
              return ze(k, d[0], x);
            const j = x.section === void 0 ? "axial" : String(x.section), v = C.pitch * C.turns, z = C.start * 180 / Math.PI;
            if (j === "transverse")
              return le(`axisRotate([0, 0, 1], ${ke(z)}, extrudeProfile(${ke(v)}, ${_(k)}, ${ke(360 * C.turns)}, ${Math.min(4096, Math.max(1, Math.ceil(C.turns * 360)))}))`);
            j !== "axial" && E(g("Expected a kernelCAD sweep section of axial or transverse"));
            const J = k.ring ? [Cn(0, 0, k.ring.outer, 10), Cn(0, 0, k.ring.inner, 10)] : k.circle ? [Cn(k.circle.cx, k.circle.cy, k.circle.r, 12)] : k.expression ? [] : k.contours;
            return !J.length || J.some((Q) => Q.length < 3 || Q.length > 64) ? y("axial helix sweep of a profile with over 64 points or boolean expression") : le(we(J, C));
          }
          case "Sketch.extrude":
            return $t(k, O(d[0]), d[1], "extrude");
          case "Sketch.translate": {
            const x = O(d[0]), C = O(d[1]);
            return We(k, (j) => [j[0] + x, j[1] + C], (j) => `move2d(${ke(x)}, ${ke(C)}, ${j})`, (j) => ({ ...j, cx: j.cx + x, cy: j.cy + C }));
          }
          case "Sketch.rotate": {
            const x = O(d[0]), [C, j] = d[1] === void 0 ? [0, 0] : Y(d[1], 2), v = Math.cos(x * Math.PI / 180), z = Math.sin(x * Math.PI / 180), J = (Q, ce) => [C + (Q - C) * v - (ce - j) * z, j + (Q - C) * z + (ce - j) * v];
            return We(k, (Q) => J(Q[0], Q[1]), (Q) => `move2d(${ke(C)}, ${ke(j)}, rotate2d(${ke(x)}, move2d(${ke(-C)}, ${ke(-j)}, ${Q})))`, (Q) => {
              const [ce, ie] = J(Q.cx, Q.cy);
              return { ...Q, cx: ce, cy: ie };
            });
          }
          case "Sketch.scale": {
            const x = O(d[0]), [C, j] = d[1] === void 0 ? [0, 0] : Y(d[1], 2);
            return x <= 0 && E(g("Expected a positive kernelCAD scale")), We(k, (v) => [C + (v[0] - C) * x, j + (v[1] - j) * x], (v) => `move2d(${ke(C * (1 - x))}, ${ke(j * (1 - x))}, scale2d(${ke(x)}, ${ke(x)}, ${v}))`, (v) => ({ cx: C + (v.cx - C) * x, cy: j + (v.cy - j) * x, r: v.r * x }));
          }
          case "Sketch.reflect": {
            const x = typeof d[0] == "string" ? { axis: d[0], offset: 0 } : S(d[0]) ? d[0] : L(), C = x.axis, j = O(x.offset ?? 0);
            if (C !== "x" && C !== "y")
              return y("sketch.reflect axis");
            const v = C === "y";
            return We(k, (z) => v ? [2 * j - z[0], z[1]] : [z[0], 2 * j - z[1]], (z) => `move2d(${v ? ke(2 * j) : 0}, ${v ? 0 : ke(2 * j)}, scale2d(${v ? -1 : 1}, ${v ? 1 : -1}, ${z}))`, (z) => v ? { ...z, cx: 2 * j - z.cx } : { ...z, cy: 2 * j - z.cy });
          }
          case "Sketch.offset": {
            const x = O(d[0]), C = ue(d[1], ["corners"], "offset"), j = C.corners === void 0 ? "round" : C.corners;
            if (j !== "round" && j !== "sharp")
              return y("offset corners");
            if (x === 0)
              return k;
            if (k.circle) {
              k.circle.r + x <= 0 && E(g("The kernelCAD offset leaves nothing of the profile"));
              const v = { ...k.circle, r: k.circle.r + x };
              return new ut([Cn(v.cx, v.cy, v.r, it.defaultSegments)], v);
            }
            return new ut([], void 0, `offset2d(${ke(x)}, ${j === "round" ? 1 : 0}, ${it.defaultSegments}, ${_(k)})`);
          }
          case "Sketch.union":
          case "Sketch.subtract":
          case "Sketch.intersect": {
            const x = d.flat();
            if (!x.length || !x.every((J) => J instanceof ut))
              return y(`${I.slice(7)} of something other than sketches`);
            const C = (J) => J.circle && Math.hypot(J.circle.cx, J.circle.cy) < 1e-9 ? J.circle.r : 0, [j, v] = [k, x[0]].map(C), z = I === "Sketch.subtract" && x.length === 1 && v > 0 && j > v ? { outer: j, inner: v } : void 0;
            return new ut([], void 0, `${I.slice(7)}2d(${[k, ...x].map(_).join(", ")})`, [], z);
          }
          case "Sketch.revolve": {
            const x = ue(d[0], ["angleDeg", "symmetric", "axis", "faceLabels"], "revolve"), C = x.angleDeg === void 0 ? 360 : O(x.angleDeg), j = `revolve(${_(k)}, ${ke(C)}, ${it.defaultSegments})`;
            if (x.axis !== void 0) {
              const v = ue(x.axis, ["through", "direction"], "revolve axis"), [z, J] = Y(v.through ?? [0, 0], 2), Q = Y(v.direction, 2), ce = Math.hypot(Q[0], Q[1]);
              if (C !== 360 || ce < 1e-12)
                return y("part turn about a given axis");
              const [ie, de] = [Q[0] / ce, Q[1] / ce];
              if (k.expression || !k.contours.length)
                return y("revolve of a combined profile about a given axis");
              const Me = k.contours.flat().map(([Ce, De]) => (Ce - z) * de - (De - J) * ie), be = Math.min(...Me) < -1e-9 ? -1 : 1;
              return be < 0 && Math.max(...Me) > 1e-9 ? y("revolve of a profile that crosses its axis") : le(`affine([${[be * de, 0, ie, z, -be * ie, 0, de, J, 0, -be, 0, 0].map(ke).join(", ")}], revolve(affine2d(${[be * de, -be * ie, -be * (z * de - J * ie), ie, de, -(z * ie + J * de)].map(ke).join(", ")}, ${_(k)}), 360, ${it.defaultSegments}))`);
            }
            return le(x.symmetric === !0 && C !== 360 ? `axisRotate([0, 0, 1], ${ke(-C / 2)}, ${j})` : j);
          }
          case "Sketch.loft": {
            const x = Array.isArray(d[0]) ? d[0] : [d[0]], C = ue(d[1], ["spacing", "planes", "ruled", "startPoint", "endPoint", "twistCenter"], "loft"), j = C.spacing === void 0 ? 10 : O(C.spacing), v = [k, ...x];
            if (v.length === 2 && C.planes === void 0 && C.startPoint === void 0 && C.endPoint === void 0 && v.every((Se) => Se instanceof ut && Se.ring)) {
              const [Se, Ae] = v.map((_e) => _e.ring), Fe = (_e, Xe) => `frustum(${ke(_e)}, ${ke(Xe)}, ${ke(j)})`;
              return le(`move([0, 0, ${ke(j / 2)}], subtract(${Fe(Se.outer, Ae.outer)}, ${Fe(Se.inner, Ae.inner)}))`);
            }
            if (!v.every((Se) => Se instanceof ut && Se.contours.length === 1))
              return y("loft sections");
            let z = v.map(() => 0);
            const J = C.twistCenter === void 0 ? [0, 0] : Y(C.twistCenter, 2), Q = ([Se, Ae], Fe) => {
              if (!Fe)
                return [Se, Ae];
              const _e = Fe * Math.PI / 180, Xe = Math.cos(_e), ct = Math.sin(_e), Yt = Se - J[0], yn = Ae - J[1];
              return [J[0] + Yt * Xe - yn * ct, J[1] + Yt * ct + yn * Xe];
            };
            let ce = "XY", ie = v.map((Se, Ae) => [0, 0, Ae * j]);
            if (C.planes !== void 0) {
              const Se = K(C.planes).map((Ae) => !S(Ae) || !["XY", "YZ", "XZ"].includes(Ae.plane) || Object.keys(Ae).some((Fe) => !["plane", "origin", "rotationDeg"].includes(Fe)) ? y("loft plane options") : { plane: Ae.plane, origin: Ae.origin === void 0 ? [0, 0, 0] : Y(Ae.origin), turn: Ae.rotationDeg === void 0 ? 0 : O(Ae.rotationDeg) });
              if (Se.length === v.length ? z = Se.map((Ae) => Ae.turn) : Se.length === v.length - 1 && (z = [0, ...Se.map((Ae) => Ae.turn)]), new Set(Se.map((Ae) => Ae.plane)).size > 1)
                return y("loft through planes of different orientations");
              if (ce = Se[0]?.plane ?? "XY", Se.length === v.length)
                ie = Se.map((Ae) => Ae.origin);
              else if (Se.length === v.length - 1)
                ie = [[0, 0, 0], ...Se.map((Ae) => Ae.origin)];
              else
                return y("loft plane count");
            }
            const de = (Se, Ae, [Fe, _e, Xe]) => ce === "XY" ? [Se + Fe, Ae + _e, Xe] : ce === "YZ" ? [Se + _e, Ae + Xe, Fe] : [Se + Fe, Ae + Xe, -_e], Me = (Se) => ce === "XY" ? Se : ce === "YZ" ? `axisRotate([1, 1, 1], 120, ${Se})` : `axisRotate([1, 0, 0], 90, ${Se})`;
            let be = v.map((Se, Ae) => Se.contours[0].map((Fe) => {
              const [_e, Xe] = Q(Fe, z[Ae]);
              return de(_e, Xe, ie[Ae]);
            }));
            const Ce = v.map((Se) => U.get(Se.contours[0]));
            let De = !1;
            const Ue = v.map((Se) => !!Se.circle);
            if (Ce.some(Boolean) || Ue.some(Boolean) && !Ue.every(Boolean)) {
              const Se = be.map((Ae, Fe) => Ue[Fe] ? [0] : Ce[Fe] ?? Ae.map((_e, Xe) => Xe));
              if (Se.every((Ae) => Ae.length === Se[0].length))
                Se[0].length > 1 && (be = Ee(be, Se), De = !0);
              else {
                const Ae = je(be, Se);
                Ae && (be = Ee(Ae.rings, Ae.starts, Ae.at, be.map((Fe) => Fe.length)), De = !0);
              }
            }
            const Ne = C.ruled !== !0 && v.length > 2, Ke = be.map((Se) => Se[0][2]), et = Ke.every((Se, Ae) => Ae === 0 || Se > Ke[Ae - 1]) || Ke.every((Se, Ae) => Ae === 0 || Se < Ke[Ae - 1]);
            if (C.startPoint !== void 0 || C.endPoint !== void 0 || !et) {
              if (Ne)
                return y("smooth loft with point ends or sections out of order");
              const Se = [C.startPoint, C.endPoint].map((Ae) => {
                if (Ae === void 0)
                  return;
                const [Fe, _e, Xe] = Y(Ae);
                return ce === "XY" ? [Fe, _e, Xe] : ce === "YZ" ? [_e, Xe, Fe] : [Fe, Xe, -_e];
              });
              return le(Me(Te(be, Se[0], Se[1])));
            }
            if (De)
              return le(Me(`${Ne ? "smoothLoft" : "loft"}([${be.map((Se) => `[${Se.map((Ae) => at(Ae)).join(", ")}]`).join(", ")}])`));
            if (new Set(be.map((Se) => Se.length)).size !== 1) {
              const Se = ya(be);
              return Se ? (be = Se.map((Ae) => Ae.map((Fe) => [...Fe])), le(Me(`${Ne ? "smoothLoft" : "loft"}([${be.map((Ae) => `[${Ae.map((Fe) => at(Fe)).join(", ")}]`).join(", ")}])`))) : y("loft sections with different point counts that the polar rule cannot match");
            }
            const Be = be.map((Se) => Se.map((Ae) => Ae.map((Fe) => Number(ke(Fe))))), Ge = JSON.stringify(Yi(be)) !== JSON.stringify(Yi(Be));
            return le(Me(`${Ne ? "smoothLoft" : "loft"}([${be.map((Se) => `[${Se.map((Ae) => Ge ? `[${Ae.map(Cr).join(", ")}]` : at(Ae)).join(", ")}]`).join(", ")}], {pairing: "closest"})`));
          }
        }
        return y(I.replace("Sketch.", "sketch."));
      }
      if (k instanceof wn) {
        switch (I) {
          case "Shape.translate": {
            const x = Array.isArray(d[0]) ? Y(d[0]) : [0, 1, 2].map((C) => O(d[C] ?? 0));
            return le(`move(${at(x)}, ${k.source})`, k.color, void 0, k.frame && { min: k.frame.min.map((C, j) => C + x[j]), max: k.frame.max.map((C, j) => C + x[j]) });
          }
          case "Shape.rotate":
            return me(k, Y(d[0]), se(d[1]), d[2]);
          case "Shape.rotateX":
            return me(k, [1, 0, 0], se(d[0]), d[1]);
          case "Shape.rotateY":
            return me(k, [0, 1, 0], se(d[0]), d[1]);
          case "Shape.rotateZ":
            return me(k, [0, 0, 1], se(d[0]), d[1]);
          case "Shape.alongAxis": {
            const x = Y(d[0]), C = Math.hypot(...x);
            C < 1e-12 && E(g("Transform axis must be nonzero"));
            const [j, v, z] = x.map((J) => J / C);
            return z > 1 - 1e-12 ? k : z < -1 + 1e-12 ? me(k, [1, 0, 0], 180) : me(k, [-v, j, 0], Math.acos(z) * 180 / Math.PI);
          }
          case "Shape.scale": {
            const x = Array.isArray(d[0]) ? Y(d[0]) : d.length >= 3 ? d.slice(0, 3).map(O) : Array(3).fill(O(d[0]));
            return x.every((C) => C === 1) ? k : le(`scale(${at(x)}, ${k.source})`, k.color);
          }
          case "Shape.color":
            return typeof d[0] != "string" ? y("color value") : le(k.source, d[0], k.op, k.frame);
          case "Shape.union":
          case "Shape.subtract":
          case "Shape.intersect": {
            const x = d.flat().map(te);
            if (!x.length)
              return k;
            const C = I.slice(6);
            if (C === "intersect")
              return le(`intersect(${[k, ...x].map((J) => J.source).join(", ")})`, k.color);
            const j = k.op?.kind === C ? k.op.items : [k.source], v = x.flatMap((J) => C === "union" && J.op?.kind === "union" ? J.op.items : [J.source]), z = [...j, ...v];
            return le(`${C}(${z.join(", ")})`, k.color, { kind: C, items: z });
          }
          case "Shape.hole":
          case "Shape.holes":
          case "Shape.threadedHole": {
            const x = I.slice(6), C = An(k, d[0]), j = ["diameter", "depth", "name", "counterbore", "countersink", "drillPoint", "thread", "upToFace", "enabled"], v = ue(d[1], I === "Shape.hole" ? ["u", "v", "at", ...j] : I === "Shape.holes" ? ["positions", ...j] : ["u", "v", "spec", "depth", "name", "modeled"], x), z = x === "holes" ? "holes" : "hole", J = [`${z}${++$[z]}`, ...typeof v.name == "string" ? [v.name] : []];
            if (v.enabled === !1)
              return k;
            if (v.enabled !== void 0 && v.enabled !== !0)
              return y(`${x} option enabled`);
            const Q = I === "Shape.holes" ? K(v.positions).map((_e) => S(_e) ? [O(_e.u ?? 0), O(_e.v ?? 0)] : y("holes position")) : [[O(v.u ?? 0), O(v.v ?? 0)]];
            let ce;
            if (I === "Shape.threadedHole" || v.thread !== void 0 && v.thread !== !1) {
              const _e = I === "Shape.threadedHole" ? /^M(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?$/.exec(String(v.spec)) : null, Xe = S(v.thread) ? v.thread : L();
              if (I === "Shape.threadedHole" && !_e)
                return y(`thread ${String(v.spec)}`);
              if (v.modeled === !0 || Xe.modeled === !0)
                return y("modelled thread in a hole");
              ce = _e ? Number(_e[1]) : O(v.diameter);
              const ct = Iu[`M${ce}`]?.pitch, Yt = _e?.[2] ? Number(_e[2]) : Xe.pitch === void 0 ? ct : O(Xe.pitch);
              if (!Yt)
                return y(`thread pitch of M${ce}`);
              ce -= 1.0825 * Yt, a.add(g("Tapped holes are drilled to the thread’s minor diameter; the thread itself is not modelled"));
            } else
              ce = O(v.diameter);
            ce > 0 || E(g("Expected a positive kernelCAD hole diameter"));
            const ie = v.upToFace === void 0 && (v.depth === void 0 || v.depth === "through"), de = ie || v.upToFace !== void 0 ? void 0 : O(v.depth);
            de !== void 0 && !(de > 0) && E(g("Expected a positive kernelCAD hole depth"));
            const Me = { diameter: ce };
            if (v.counterbore !== void 0) {
              const _e = ue(v.counterbore, ["diameter", "depth"], "counterbore"), Xe = O(_e.diameter), ct = O(_e.depth);
              Xe > ce && ct > 0 || E(g("A kernelCAD counterbore must be wider than its hole")), Me.counterbore = { diameter: Xe, depth: ct };
            }
            if (v.countersink !== void 0) {
              const _e = ue(v.countersink, ["diameter", "angleDeg"], "countersink"), Xe = O(_e.diameter), ct = Math.tan(O(_e.angleDeg ?? 90) * Math.PI / 360);
              Xe > ce && ct > 0 || E(g("A kernelCAD countersink must be wider than its hole")), Me.countersink = { diameter: Xe, slope: ct };
            }
            if (v.drillPoint !== void 0 && v.drillPoint !== !1) {
              de === void 0 && E(g("A kernelCAD drill point needs a numeric depth"));
              const _e = v.drillPoint === !0 ? L() : ue(v.drillPoint, ["angleDeg"], "drillPoint");
              Me.tip = ce / 2 / Math.tan(O(_e.angleDeg ?? 118) * Math.PI / 360);
            }
            if (tn(k, x, d[0], !!C && v.at === void 0 && v.upToFace === void 0)) {
              const _e = v.at === void 0 ? void 0 : S(v.at) ? (() => {
                const Xe = ue(v.at, ["angleDeg", "z"], "hole at");
                return { angle: O(Xe.angleDeg), z: O(Xe.z) };
              })() : Y(v.at);
              return li(k, { face: Ut(d[0], x), owners: J, hole: Me, ..._e ? { at: _e } : { positions: Q }, ...de !== void 0 ? { depth: de } : {}, ...v.upToFace === void 0 ? {} : { upTo: Ut(v.upToFace, x) } });
            }
            const { frame: be, n: Ce, sign: De, ua: Ue, va: Ne } = C, Ke = be.max[Ce] - be.min[Ce], et = de ?? Ke, Be = Math.min(et, Ke), Ge = Hf(Me, Be, 1, et >= Ke ? 1 : 0), Se = [0, 0, 0];
            Se[Ce] = -De;
            const Ae = Q.flatMap(([_e, Xe]) => {
              const ct = [0, 0, 0];
              ct[Ue] = (be.min[Ue] + be.max[Ue]) / 2 + _e, ct[Ne] = (be.min[Ne] + be.max[Ne]) / 2 + Xe, ct[Ce] = De > 0 ? be.max[Ce] : be.min[Ce], (ct[Ue] < be.min[Ue] || ct[Ue] > be.max[Ue] || ct[Ne] < be.min[Ne] || ct[Ne] > be.max[Ne]) && E(g("kernelCAD hole centre lies off its face"));
              const Yt = Ge.map((yn) => `move(${at(ct)}, ${Vr(Ce, De, yn)})`);
              return l.push({ origin: Yt[0], labels: Qf(Me, J, ct, Se, Be, et >= Ke) }), Yt;
            }), Fe = [...k.op?.kind === "subtract" ? k.op.items : [k.source], ...Ae];
            return le(`subtract(${Fe.join(", ")})`, k.color, { kind: "subtract", items: Fe }, be);
          }
          case "Shape.cutout":
          case "Shape.pad": {
            const x = I === "Shape.pad", C = I.slice(6), j = d[0], v = ue(d[1], ["face", "depth", "name", "enabled", "upToFace"], C);
            if (!(j instanceof ut))
              return y(`${C} of something other than a closed profile`);
            const z = x ? [] : [`cutout${++$.cutout}`, ...typeof v.name == "string" ? [v.name] : []];
            if (v.enabled === !1)
              return k;
            if (v.enabled !== void 0 && v.enabled !== !0)
              return y(`${C} option enabled`);
            const J = An(k, v.face), Q = !x && v.upToFace === void 0 && (v.depth === void 0 || v.depth === "through"), ce = Q || v.upToFace !== void 0 ? void 0 : O(v.depth);
            if (ce !== void 0 && !(ce > 0) && E(g("Expected a positive kernelCAD hole depth")), tn(k, C, v.face, !!J && v.upToFace === void 0))
              return li(k, { face: Ut(v.face, C), owners: z, profile: _(j), outlines: j.expression ? [] : j.contours, ...x ? { pad: x } : {}, ...ce !== void 0 ? { depth: ce } : {}, ...v.upToFace === void 0 ? {} : { upTo: Ut(v.upToFace, C) } });
            const { frame: ie, n: de, sign: Me, ua: be, va: Ce } = J, De = ie.max[de] - ie.min[de], Ue = ce ?? De + 1, Ne = [0, 0, 0];
            Ne[be] = (ie.min[be] + ie.max[be]) / 2, Ne[Ce] = (ie.min[Ce] + ie.max[Ce]) / 2, Ne[de] = Me > 0 ? ie.max[de] : ie.min[de];
            const Ke = `extrudeProfile(${ke(Ue + (x ? 0.01 : 1))}, ${_(j)})`, et = `move(${at(Ne)}, ${Vr(de, Me, `move(${at([0, 0, x ? -0.01 : -Ue])}, ${Ke})`)})`;
            if (x)
              return le(`union(${[...k.op?.kind === "union" ? k.op.items : [k.source], et].join(", ")})`, k.color);
            const Be = [0, 0, 0];
            Be[de] = Me;
            const { u: Ge } = td(Be), Se = [Be[1] * Ge[2] - Be[2] * Ge[1], Be[2] * Ge[0] - Be[0] * Ge[2], Be[0] * Ge[1] - Be[1] * Ge[0]];
            j.expression || l.push({ origin: et, labels: ed(z, j.contours, Ne, Ge, Se, Be.map((Fe) => -Fe), Math.min(Ue, De), Ue >= De) });
            const Ae = [...k.op?.kind === "subtract" ? k.op.items : [k.source], et];
            return le(`subtract(${Ae.join(", ")})`, k.color, { kind: "subtract", items: Ae }, ie);
          }
          case "Shape.fillet":
          case "Shape.chamfer":
          case "Shape.shell":
          case "Shape.draft":
            return n.features ? sl(k, I.slice(6), d) : y(I.replace("Shape.", "shape."));
          case "Shape.bend":
            return n.features ? al(k, d) : y("shape.bend");
          case "Shape.flattenPattern":
            return y("shape.flattenPattern (leave it out: sheetmetal flat unfolds the converted part)");
          case "Shape.finish": {
            const x = S(d[1]) ? d[1] : L();
            return a.add(g`Ignored kernelCAD metadata ${I.slice(6)}()`), typeof x.color == "string" ? le(k.source, x.color, k.op, k.frame) : k;
          }
          case "Shape.mirror":
            return le(`union(${k.source}, ${Re(k, Qe(d[0], "mirror"))})`, k.color);
          case "Shape.reflect":
            return le(Re(k, Qe(d[0], "reflect")), k.color);
          case "Shape.patternLinear":
          case "Shape.patternGrid":
          case "Shape.patternCircular": {
            const x = [], C = (z) => x.push(z.every((J) => J === 0) ? k.source : `move(${at(z)}, ${k.source})`), j = (z) => {
              const J = O(z);
              return (!Number.isInteger(J) || J < 1) && E(g("Expected a whole kernelCAD pattern count")), J;
            }, v = (z) => {
              const J = ue(z, ["count", "direction", "spacing"], "pattern"), Q = Y(J.direction), ce = O(J.spacing);
              return { n: j(J.count), step: Q.map((ie) => ie * ce) };
            };
            if (I === "Shape.patternLinear") {
              const { n: z, step: J } = v(d[0]);
              for (let Q = 0; Q < z; Q++)
                C(J.map((ce) => ce * Q));
            } else if (I === "Shape.patternGrid") {
              const z = ue(d[0], ["x", "y"], "patternGrid"), J = v(z.x), Q = v(z.y);
              for (let ce = 0; ce < J.n; ce++)
                for (let ie = 0; ie < Q.n; ie++)
                  C(J.step.map((de, Me) => de * ce + Q.step[Me] * ie));
            } else {
              const z = ue(d[0], ["count", "axis", "angleDeg", "pivot"], "patternCircular"), J = j(z.count), Q = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], "-X": [-1, 0, 0], "-Y": [0, -1, 0], "-Z": [0, 0, -1] }, ce = typeof z.axis == "string" ? Q[z.axis] ?? y("pattern axis") : Y(z.axis), ie = O(z.angleDeg ?? 360);
              for (let de = 0; de < J; de++)
                x.push(de ? me(k, ce, ie / J * de, z.pivot).source : k.source);
            }
            return x.length === 1 ? k : le(`union(${x.join(", ")})`, k.color, { kind: "union", items: x });
          }
          // The half space of a plane as a block far larger than any part within the CAD Script limits.
          case "Shape.splitByPlane": {
            const x = Y(d[0]), C = Math.hypot(...x), j = O(d[1]);
            C < 1e-12 && E(g("Transform axis must be nonzero"));
            const v = x.map((ce) => ce / C), z = 2e4, J = le(`move([0, 0, ${z / 2}], box(${z}, ${z}, ${z}))`), Q = `move(${at(v.map((ce) => ce * j / C))}, ${bt(new ft("Shape.alongAxis", J), [v]).source})`;
            return [le(`intersect(${k.source}, ${Q})`, k.color), le(`subtract(${k.source}, ${Q})`, k.color)];
          }
          case "Shape.split": {
            const x = te(d[0]), C = ue(d[1], ["keep"], "split");
            return C.keep === "intersection" ? le(`intersect(${k.source}, ${x.source})`, k.color) : C.keep === "a_only" ? le(`subtract(${k.source}, ${x.source})`, k.color) : C.keep === "b_only" ? le(`subtract(${x.source}, ${k.source})`, x.color) : y("shape.split that keeps all parts");
          }
          case "Shape.recenter": {
            const x = ue(d[0], ["x", "y", "z"], "recenter"), C = ot(k, "shape.recenter");
            return bt(new ft("Shape.translate", k), ["x", "y", "z"].map((j, v) => x[j] === !1 ? 0 : -(C.min[v] + C.max[v]) / 2));
          }
          case "Shape.seatOnFloor": {
            const x = ue(d[0], ["center"], "seatOnFloor"), C = ot(k, "shape.seatOnFloor"), j = x.center !== !1;
            return bt(new ft("Shape.translate", k), [j ? -(C.min[0] + C.max[0]) / 2 : 0, j ? -(C.min[1] + C.max[1]) / 2 : 0, -C.min[2]]);
          }
          case "Shape.boundingBox": {
            if (ue(d[0], ["exact"], "boundingBox").exact !== !0)
              return y("shape.boundingBox without { exact: true } (padded kernel bounds)");
            if (On.test(k.source))
              return y("shape.boundingBox after a fillet, chamfer, shell or draft");
            let C;
            try {
              C = Zt({ version: Nr, language: "brickwright-cad-script", parameters: {}, source: io(k.source) }).shape;
            } catch {
              return y("shape.boundingBox of a part over the CAD Script limits");
            }
            const j = Go(C), v = (Q, ce, ie) => Q === void 0 ? new zn(ce, ie) : Number(ke(Q)), z = (Q) => j.min.map((ce, ie) => ce === void 0 || j.max[ie] === void 0 ? new zn(-1 / 0, 1 / 0) : Number(ke(Q(ce, j.max[ie])))), J = L();
            return J.min = j.min.map((Q, ce) => v(Q, j.limit.min[ce], 1 / 0)), J.max = j.max.map((Q, ce) => v(Q, -1 / 0, j.limit.max[ce])), J.size = z((Q, ce) => ce - Q), J.center = z((Q, ce) => (Q + ce) / 2), J;
          }
          case "Shape.name":
          case "Shape.label":
          case "Shape.material":
          case "Shape.tag":
          case "Shape.datum":
          case "Shape.tolerance":
          case "Shape.dimension":
            return a.add(g`Ignored kernelCAD metadata ${I.slice(6)}()`), k;
        }
        return y(I.replace("Shape.", "shape."));
      }
      const ae = (x) => {
        switch (x.kind) {
          case "cylinder":
          case "cone": {
            const C = (x.from + x.to) / 2;
            return { origin: [x.origin[0] + x.axis[0] * C, x.origin[1] + x.axis[1] * C, x.origin[2] + x.axis[2] * C], axis: [x.axis[0], x.axis[1], x.axis[2]] };
          }
          case "disc":
          case "plane":
            return { origin: [x.origin[0], x.origin[1], x.origin[2]], axis: [x.normal[0], x.normal[1], x.normal[2]] };
          case "circle":
            return { origin: [x.center[0], x.center[1], x.center[2]], axis: [x.axis[0], x.axis[1], x.axis[2]] };
          case "segment": {
            const C = x.b[0] - x.a[0], j = x.b[1] - x.a[1], v = x.b[2] - x.a[2], z = Math.hypot(C, j, v);
            return z < 1e-12 ? void 0 : { origin: [(x.a[0] + x.b[0]) / 2, (x.a[1] + x.b[1]) / 2, (x.a[2] + x.b[2]) / 2], axis: [C / z, j / z, v / z] };
          }
          case "prism": {
            const C = (x.from + x.to) / 2;
            return { origin: [x.origin[0] + x.axis[0] * C, x.origin[1] + x.axis[1] * C, x.origin[2] + x.axis[2] * C], axis: [x.axis[0], x.axis[1], x.axis[2]] };
          }
        }
      }, fe = (x) => {
        const C = [], j = /* @__PURE__ */ new Set();
        let v = x, z = 0;
        for (; On.test(v) && z++ < 32; )
          v = v.replace(/\bkcadFeature_(\d+)\b/g, (J, Q) => {
            const ce = Number(Q), ie = c[ce];
            return !ie || j.has(ce) ? J : (j.add(ce), C.push(ie), ie.source);
          });
        return { baseSource: v, applied: C };
      }, ye = (x, C) => {
        const j = x.trim(), v = /^(?:@kc\[[^/\]]+\/face\/)?(top|bottom|front|back|left|right|center)\]?$/i.exec(j), z = /^(?:@kc\[[^/\]]+\/face\/|(?:[A-Za-z][\w-]*)\.)?(inner-(?:top|bottom|front|back|left|right)|cavity|inner-floor)\]?$/i.exec(j);
        if (v || z) {
          const { baseSource: be, applied: Ce } = fe(C.source);
          if (!On.test(be)) {
            let De;
            try {
              De = Zt({ version: Nr, language: "brickwright-cad-script", parameters: {}, source: io(be) }).shape;
            } catch {
              De = void 0;
            }
            if (De) {
              const Ue = Go(De);
              if (!Ue.min.some((Ne) => Ne === void 0) && !Ue.max.some((Ne) => Ne === void 0)) {
                const Ne = [...Ue.min], Ke = [...Ue.max], et = Ce.filter((Ae) => Ae.operation === "shell" && typeof Ae.wall == "number" && Ae.wall > 0);
                for (const Ae of et)
                  if (Ae.outward) {
                    const Fe = new Set((Ae.open ?? []).map((_e) => "side" in _e ? _e.side : void 0));
                    Fe.has("left") || (Ne[0] -= Ae.wall), Fe.has("right") || (Ke[0] += Ae.wall), Fe.has("front") || (Ne[1] -= Ae.wall), Fe.has("back") || (Ke[1] += Ae.wall), Fe.has("bottom") || (Ne[2] -= Ae.wall), Fe.has("top") || (Ke[2] += Ae.wall);
                  }
                const Be = (Ne[0] + Ke[0]) / 2, Ge = (Ne[1] + Ke[1]) / 2, Se = (Ne[2] + Ke[2]) / 2;
                if (v)
                  switch (v[1].toLowerCase()) {
                    case "top":
                      return { origin: [Be, Ge, Ke[2]], axis: [0, 0, 1] };
                    case "bottom":
                      return { origin: [Be, Ge, Ne[2]], axis: [0, 0, -1] };
                    case "front":
                      return { origin: [Be, Ne[1], Se], axis: [0, -1, 0] };
                    case "back":
                      return { origin: [Be, Ke[1], Se], axis: [0, 1, 0] };
                    case "left":
                      return { origin: [Ne[0], Ge, Se], axis: [-1, 0, 0] };
                    case "right":
                      return { origin: [Ke[0], Ge, Se], axis: [1, 0, 0] };
                    case "center":
                      return { origin: [Be, Ge, Se], axis: [0, 0, 1] };
                  }
                else if (z && et.length) {
                  const Ae = et[0].wall, Fe = et[0].outward ? 0 : Ae, _e = z[1].toLowerCase();
                  if (_e === "inner-bottom" || _e === "inner-floor")
                    return { origin: [Be, Ge, Ne[2] + Fe], axis: [0, 0, 1] };
                  if (_e === "inner-top" || _e === "cavity")
                    return { origin: [Be, Ge, Ke[2] - Fe], axis: [0, 0, -1] };
                  if (_e === "inner-front")
                    return { origin: [Be, Ne[1] + Fe, Se], axis: [0, 1, 0] };
                  if (_e === "inner-back")
                    return { origin: [Be, Ke[1] - Fe, Se], axis: [0, -1, 0] };
                  if (_e === "inner-left")
                    return { origin: [Ne[0] + Fe, Ge, Se], axis: [1, 0, 0] };
                  if (_e === "inner-right")
                    return { origin: [Ke[0] - Fe, Ge, Se], axis: [-1, 0, 0] };
                }
              }
            }
          }
        }
        const J = /^@kc\[([^/\]]+)\/(face|edge)\/([^/\]]+)\]$/.exec(j), Q = J ? null : /^([A-Za-z][\w-]*)\.(.+)$/.exec(j);
        let ce = J ? J[1] === "base" ? void 0 : J[1] : Q ? Q[1] : void 0, ie = J ? J[3] : Q ? Q[2] : /^[\w-]+$/.test(j) ? j : void 0;
        if (!ie)
          return;
        if (!ce) {
          const be = b.filter((Ce) => Ce.name === ie && Ce.face && Ts(C.source, Ce.origin, c));
          if (be.length === 1 && be[0].face) {
            const Ce = be[0].face;
            if ("side" in Ce && Ce.side)
              return ye(Ce.side, C);
            "label" in Ce && Ce.label && (ce = Ce.owner, ie = Ce.label);
          }
        }
        const Me = ld(C.source, l, c, []).filter((be) => ce && !be.owners.includes(ce) ? !1 : be.slot === ie || be.slot === `side:${ie}`);
        if (Me.length === 1)
          return ae(Me[0].patch);
      }, xe = (x, C) => {
        if (!S(x))
          return y("connector definition");
        const j = x.origin;
        let v, z = [0, 0, 1];
        if (Array.isArray(j))
          v = Y(j);
        else if (S(j) && j.kind === "vec3")
          v = Y(j.value);
        else if (typeof j == "string" || S(j) && j.kind === "topology") {
          const ce = typeof j == "string" ? j : typeof j.ref == "string" ? j.ref : typeof j.id == "string" ? j.id : "", ie = ce ? ye(ce, C) : void 0;
          if (!ie)
            return y("topology connector origin");
          v = ie.origin, z = ie.axis;
        } else
          v = [0, 0, 0];
        const J = x.axis ?? x.normal, Q = J !== void 0 ? Y(J) : z;
        return { origin: v, axis: Q };
      };
      if (k instanceof so) {
        if (I === "PartRef.connector") {
          const x = d[0];
          if (typeof x != "string")
            return y("connector name");
          if (d.length >= 2 && d[1] !== void 0)
            return k.entry.connectors.set(x, xe(d[1], k.entry.rawShape)), k;
          const C = k.entry.connectors.get(x);
          if (!C)
            return E(g`Unknown connector “${x}” on part “${k.entry.name}”`);
          const j = [k.entry.at[0] + C.origin[0], k.entry.at[1] + C.origin[1], k.entry.at[2] + C.origin[2]];
          return new rr(k.assembly, k.entry.name, x, j, C.axis);
        }
        return ["PartRef.part", "PartRef.model", "PartRef.mate", "PartRef.connect", "PartRef.place", "PartRef.coupleMates"].includes(I) ? bt(new ft(`Assembly.${I.slice(8)}`, k.assembly), d) : y(I.replace("PartRef.", "part."));
      }
      if (k instanceof Er) {
        switch (I) {
          case "Assembly.part": {
            const x = d[0];
            if (typeof x != "string")
              return y("part name");
            const C = d[1] instanceof Ar ? bt(d[1], []) : d[1];
            if (C instanceof Er)
              return y("nested assembly");
            const j = te(C), v = S(d[2]) ? d[2] : void 0, z = /* @__PURE__ */ new Map();
            if (v && S(v.connectors))
              for (const [ie, de] of Object.entries(v.connectors))
                z.set(ie, xe(de, j));
            let J = [0, 0, 0], Q;
            if (v && v.connect !== void 0) {
              if (v.at !== void 0)
                return E(g("assembly.part cannot combine at and connect"));
              if (!S(v.connect) || typeof v.connect.connector != "string" || !(v.connect.to instanceof rr))
                return y("assembly part option connect");
              const ie = v.connect.to;
              if (ie.assembly !== k)
                return E(g("Connected parts must belong to the same assembly"));
              const de = z.get(v.connect.connector);
              if (!de)
                return E(g`Unknown connector “${v.connect.connector}” on part “${x}”`);
              J = [ie.worldOrigin[0] - de.origin[0], ie.worldOrigin[1] - de.origin[1], ie.worldOrigin[2] - de.origin[2]], Q = ie.partName;
              const Me = typeof v.connect.name == "string" ? v.connect.name : `${ie.partName}.${ie.connector}-${x}.${v.connect.connector}`;
              k.connections.push({ name: Me, partA: ie.partName, partB: x, anchor: ie.worldOrigin, axis: ie.axis });
            } else v && v.at !== void 0 && (J = Y(v.at));
            const ce = { name: x, rawShape: j, shape: j, at: J, connectors: z, ...Q ? { connectParent: Q } : {} };
            return k.parts.push(ce), new so(k, ce);
          }
          case "Assembly.model":
            return k;
          case "Assembly.connect": {
            const x = typeof d[0] == "string" ? d[0] : "connect", C = d[1], j = d[2];
            return !(C instanceof rr) || !(j instanceof rr) ? y("assembly.connect") : C.assembly !== k || j.assembly !== k ? E(g("Connected parts must belong to the same assembly")) : (k.connections.some((z) => z.partA === C.partName && z.partB === j.partName || z.partA === j.partName && z.partB === C.partName) || k.connections.push({ name: x, partA: C.partName, partB: j.partName, anchor: C.worldOrigin, axis: C.axis }), k);
          }
          case "Assembly.connector":
            return a.add(g`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), k;
          case "Assembly.mate": {
            const x = (ie) => {
              if (ie instanceof rr)
                return { part: ie.partName, conn: ie.connector };
              if (typeof ie == "string") {
                const de = ie.indexOf(".");
                if (de > 0 && de < ie.length - 1)
                  return { part: ie.slice(0, de), conn: ie.slice(de + 1) };
              }
            }, C = typeof d[0] == "string" ? d[0] : "mate", j = x(d[1]), v = x(d[2]), z = typeof d[3] == "string" ? d[3] : "fastened", J = d.find(S), Q = j ? k.parts.find((ie) => ie.name === j.part) : void 0, ce = v ? k.parts.find((ie) => ie.name === v.part) : void 0;
            if (Q && ce && j && v && Q.connectors.has(j.conn) && ce.connectors.has(v.conn)) {
              if (!["fastened", "planar", "revolute", "prismatic", "cylindrical", "pin_slot", "ball"].includes(z))
                return y(`assembly.mate kind ${z}`);
              const de = J?.pose === void 0 ? void 0 : Array.isArray(J.pose) ? Y(J.pose) : O(J.pose), Me = J?.limitsDeg !== void 0 && Array.isArray(J.limitsDeg) && J.limitsDeg.length === 2 ? [O(J.limitsDeg[0]), O(J.limitsDeg[1])] : void 0, be = J?.limitsMm !== void 0 && Array.isArray(J.limitsMm) && J.limitsMm.length === 2 ? [O(J.limitsMm[0]), O(J.limitsMm[1])] : void 0;
              return k.mates.push({ name: C, partA: Q.name, connA: j.conn, partB: ce.name, connB: v.conn, kind: z, ...de !== void 0 ? { pose: de } : {}, ...Me ? { limitsDeg: Me } : {}, ...be ? { limitsMm: be } : {} }), k;
            }
            return J && J.pose !== void 0 && O(J.pose) !== 0 ? y("assembly.mate with a nonzero pose") : (a.add(g`Ignored kernelCAD assembly mate(); parts keep their authored placement`), k);
          }
          case "Assembly.coupleMates":
            return a.add(g`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), k;
          case "Assembly.place":
            return a.add(g`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), k;
        }
        return y(I.replace("Assembly.", "assembly."));
      }
      if (Array.isArray(k)) {
        const x = k, C = d[0];
        switch (I) {
          case "array.push":
            return oe([...x, ...d]), x.push(...d), x.length;
          case "array.concat":
            return oe(x.concat(...d.map((j) => Array.isArray(j) ? j : [j])));
          case "array.slice":
            return x.slice(d[0] === void 0 ? 0 : O(d[0]), d[1] === void 0 ? void 0 : O(d[1]));
          case "array.map":
            return x.map((j, v) => bt(C, [j, v, x]));
          case "array.flatMap":
            return oe(x.flatMap((j, v) => {
              const z = bt(C, [j, v, x]);
              return Array.isArray(z) ? z : [z];
            }));
          case "array.forEach":
            x.forEach((j, v) => bt(C, [j, v, x]));
            return;
          case "array.filter":
            return x.filter((j, v) => bt(C, [j, v, x]));
          case "array.some":
            return x.some((j, v) => bt(C, [j, v, x]));
          case "array.every":
            return x.every((j, v) => bt(C, [j, v, x]));
          case "array.find":
            return x.find((j, v) => bt(C, [j, v, x]));
          case "array.findIndex":
            return x.findIndex((j, v) => bt(C, [j, v, x]));
          case "array.splice": {
            const j = O(d[0]), v = d.length > 1 ? O(d[1]) : x.length;
            return oe([...x, ...d.slice(2)]), x.splice(j, v, ...d.slice(2));
          }
          case "array.reduce": {
            let j = d.length > 1 ? d[1] : x[0];
            for (let v = d.length > 1 ? 0 : 1; v < x.length; v++)
              j = bt(C, [j, x[v], v, x]);
            return j;
          }
          case "array.includes":
            return x.includes(d[0]);
          case "array.indexOf":
            return x.indexOf(d[0]);
          case "array.join":
            return x.map(String).join(d[0] === void 0 ? "," : String(d[0]));
          case "array.flat":
            return oe(x.flat());
          case "array.reverse":
            return x.reverse();
          case "array.at":
            return x.at(O(d[0]));
          case "array.fill":
            return x.fill(d[0]);
          case "array.entries":
            return x.map((j, v) => [v, j]);
          case "array.unshift":
            return oe([...d, ...x]), x.unshift(...d), x.length;
          case "array.sort":
            return C === void 0 ? !x.every((j) => typeof j == "number") && !x.every((j) => typeof j == "string") ? y("sort without comparator") : x.sort() : x.sort((j, v) => O(bt(C, [j, v])));
        }
      }
      if (typeof k == "string") {
        const x = k;
        switch (I) {
          case "string.startsWith":
            return x.startsWith(String(d[0]));
          case "string.endsWith":
            return x.endsWith(String(d[0]));
          case "string.includes":
            return x.includes(String(d[0]));
          case "string.toUpperCase":
            return x.toUpperCase();
          case "string.toLowerCase":
            return x.toLowerCase();
          case "string.trim":
            return x.trim();
          case "string.slice":
            return x.slice(d[0] === void 0 ? 0 : O(d[0]), d[1] === void 0 ? void 0 : O(d[1]));
          case "string.padStart":
            return x.padStart(O(d[0]), d[1] === void 0 ? " " : String(d[1]));
          case "string.split":
            return x.split(String(d[0]));
          case "string.replace":
          case "string.replaceAll":
            return typeof d[0] != "string" || typeof d[1] != "string" ? y(`${I} with a non-string pattern or replacement`) : I === "string.replace" ? x.replace(d[0], d[1]) : x.replaceAll(d[0], d[1]);
        }
      }
      if (I === "number.toFixed")
        return O(k).toFixed(d[0] === void 0 ? 0 : O(d[0]));
      if (typeof k == "number" && I.startsWith("number.")) {
        const x = k, C = () => O(d[0]);
        switch (I) {
          case "number.add":
            return x + C();
          case "number.subtract":
            return x - C();
          case "number.multiply":
            return x * C();
          case "number.divide":
            return x / C();
          case "number.negate":
            return -x;
          case "number.abs":
            return Math.abs(x);
          case "number.min":
            return Math.min(x, C());
          case "number.max":
            return Math.max(x, C());
          case "number.clamp":
            return Math.max(C(), Math.min(O(d[1]), x));
        }
      }
      if (k instanceof Qo && I === "pattern.test") {
        const x = String(d[0]);
        return x.length > 256 ? y("long regular-expression subject") : k.regex.test(x);
      }
      if (k instanceof es) {
        const x = k.map, C = (j) => typeof j != "string" && typeof j != "number" ? y("Map key") : j;
        switch (I) {
          case "map.get":
            return x.get(C(d[0]));
          case "map.has":
            return x.has(C(d[0]));
          case "map.set":
            return x.size >= it.arrayItems && E(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), x.set(C(d[0]), d[1]), k;
          case "map.keys":
            return [...x.keys()];
          case "map.values":
            return [...x.values()];
          case "map.entries":
            return [...x.entries()].map(([j, v]) => [j, v]);
          case "map.forEach":
            x.forEach((j, v) => bt(d[0], [j, v]));
            return;
        }
      }
      return y(I);
    } finally {
      r--;
    }
  }
  const No = ne(A.body, f), fi = typeof h?.license == "string" ? h.license : n.ownWork ? "" : "CC-BY-4.0", Zn = (m) => typeof m == "string" && m.trim() ? m : void 0, To = fi ? qs(fi, Zn(h?.title) ?? Zn(h?.name) ?? g("kernelCAD script"), n) : void 0, cl = A.body.at(-1), Rt = No instanceof ns ? No.value : !No && cl?.type === "ExpressionStatement" && i instanceof wn ? i : void 0, ll = Array.isArray(Rt) && Rt.length && Rt.every((m) => m instanceof wn) ? Rt.map((m, d) => ({ name: `part ${d + 1}`, shape: m })) : S(Rt) && Object.keys(Rt).length && Object.values(Rt).every((m) => m instanceof wn) ? Object.entries(Rt).map(([m, d]) => ({ name: m, shape: d })) : void 0;
  let _o;
  const di = (m) => {
    const d = $d(m.parts, m.mates, m.connections, (I) => y(`closed mate loop ${I}`));
    return d.joints.length && (_o = d.joints), m.parts.map((I) => {
      const k = d.transforms.get(I.name);
      if (!k)
        return { name: I.name, shape: I.rawShape };
      const ae = wd(k.R);
      let fe = ae ? me(I.rawShape, ae.axis, ae.deg) : I.rawShape;
      return Math.hypot(k.t[0], k.t[1], k.t[2]) > 1e-12 && (fe = bt(new ft("Shape.translate", fe), [k.t])), { name: I.name, shape: fe };
    });
  }, hi = ll ?? (Rt instanceof Er ? di(Rt) : Rt instanceof so ? di(Rt.assembly) : Rt instanceof wn ? [{ name: typeof h?.name == "string" ? h.name : "model", shape: Rt }] : E(g("kernelCAD source must return a shape or an assembly model"))), Po = [], Ro = [], mi = [], Lo = hi.some((m) => On.test(m.shape.source));
  for (const m of hi) {
    if (Lo && mi.push({ name: m.name, ...m.shape.color ? { color: m.shape.color } : {}, expression: m.shape.source }), On.test(m.shape.source))
      continue;
    const d = { version: Nr, language: "brickwright-cad-script", parameters: {}, source: io(m.shape.source) };
    try {
      Zt(d).usesLoft || (d.version = 1), Po.push({ name: m.name, ...m.shape.color ? { color: m.shape.color } : {}, program: d });
    } catch (I) {
      Ro.push({ name: m.name, reason: I instanceof Error ? I.message : String(I) });
    }
  }
  !Po.length && !Lo && E(g`No kernelCAD part fits the CAD Script limits: ${Ro[0]?.reason ?? ""}`, void 0, "resource-limit");
  const Hn = (m) => typeof m == "string" ? m : void 0;
  return { ...Hn(h?.name) ? { name: Hn(h?.name) } : {}, ...Hn(h?.title) ? { title: Hn(h?.title) } : {}, ...Hn(h?.description) ? { description: Hn(h?.description) } : {}, license: To?.id ?? "", ...To ? { terms: To } : {}, ...Zn(h?.author) ? { author: Zn(h?.author) } : {}, .../^https:\/\/\S+$/.test(Zn(h?.source) ?? "") ? { sourceUrl: Zn(h?.source) } : {}, parts: Po, skippedParts: Ro, warnings: [...a], parameters: { ...p }, ..._o ? { joints: _o } : {}, ...Lo ? { features: c, featureParts: mi, labels: { births: l, aliases: b, ids: w } } : {} };
}
const vd = (e) => typeof e == "string" && /^#[0-9a-fA-F]{6}$/.test(e);
function Sd(e, t, n = {}) {
  const o = {}, r = new Map(e.params.map((i) => [i.name, i])), s = (i, a) => {
    const c = r.get(i);
    c && (c.type === "number" && typeof a == "number" && Number.isFinite(a) ? o[i] = Math.min(c.max, Math.max(c.min, a)) : c.type === "color" && vd(a) ? o[i] = a.toLowerCase() : (c.type === "choice" && typeof a == "string" && c.choices.includes(a) || c.type === "boolean" && typeof a == "boolean") && (o[i] = a));
  };
  for (const i of e.params)
    o[i.name] = i.default;
  if (t !== void 0) {
    const i = e.presets[t];
    if (!i)
      throw new Error(g`Unknown preset ${t}`);
    for (const [a, c] of Object.entries(i))
      s(a, c);
  }
  for (const [i, a] of Object.entries(n))
    s(i, a);
  return o;
}
async function Ed(e, t) {
  if (await gr(new TextEncoder().encode(e.script)) !== e.scriptSha256)
    throw new Error(g("Model catalog file does not match its SHA-256"));
  const n = kd(e.script, t);
  if (n.license !== "CC0-1.0")
    throw new Error(g`kernelCAD content licence ${n.license} is not accepted; only CC0-1.0 and MIT models can be imported`);
  return n;
}
function Ad(e, t, n) {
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
const Ma = "#76b7ce", $a = (e) => {
  if (!e)
    return Ma;
  const t = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(e);
  return t ? `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase() : /^#[0-9a-f]{6}$/i.test(e) ? e.toLowerCase() : Ma;
};
function Cd(e, t, n = {}) {
  const o = ve(), r = {}, s = [];
  if (e.features && !n.built)
    throw new Error(g("This kernelCAD script uses fillets, chamfers, shells or drafts, which need the exact kernel."));
  let i = n.provenance ? n.provenance.asset.licence.review === "declared" ? Ur : 5 : 4;
  const a = (w) => {
    w.version === 2 && (i = Math.max(i, 42)), wc(w) && (i = Math.max(i, 43)), xc(w) && (i = Math.max(i, 46));
  }, c = (w, $) => $ === 1 ? t : `${t} · ${w}`, l = /* @__PURE__ */ new Map();
  for (const w of n.built ?? []) {
    i = Math.max(i, nc, ...Object.values(w.nodes).some(($) => $.kind === "exact-feature" && Ou($.edges)) ? [xs] : [], ...Object.values(w.nodes).some(($) => $.kind === "exact-feature" && oc($)) || Ua({ nodes: w.nodes }) ? [Mo] : [], ...Object.values(w.nodes).some(($) => $.kind === "exact-feature" && rc($)) ? [tc] : []);
    for (const [$, E] of Object.entries(w.nodes)) {
      const y = $ === w.root, R = { ...E, ...y ? { name: c(w.name, n.built.length), color: $a(w.color) } : {}, ...n.provenance ? { provenance: [o] } : {} };
      R.kind === "code" && a(R.program), r[$] = R;
    }
    s.push(w.root), l.set(w.name, w.root);
  }
  for (const w of n.built ? [] : e.parts) {
    const $ = ve(), E = n.header ? { ...w.program, source: `${n.header}${w.program.source}` } : w.program;
    a(E), r[$] = { id: $, kind: "code", program: E, name: c(w.name, e.parts.length), color: $a(w.color), transform: ht(), ...n.provenance ? { provenance: [o] } : {} }, s.push($), l.set(w.name, $);
  }
  const b = [];
  for (const w of e.joints ?? []) {
    const $ = l.get(w.partA), E = l.get(w.partB);
    !$ || !E || $ === E || b.push({ id: ve(), kind: w.kind, bodyA: $, bodyB: E, anchorA: [...w.anchor], anchorB: [...w.anchor], axisA: [...w.axis], axisB: [...w.axis], ...w.limits ? { limits: [...w.limits] } : {} });
  }
  return b.length && (i = Math.max(i, b.some((w) => w.kind === "slider" || w.kind === "pivot") ? 8 : 6)), {
    format: "brickwright-cad",
    id: ve(),
    version: i,
    title: t,
    units: "mm",
    roots: s,
    nodes: r,
    ...b.length ? { joints: b } : {},
    ...n.provenance ? { provenance: { version: 1, records: [{ id: o, ...n.provenance }] } } : {}
  };
}
const Bc = 8 * 1024 * 1024, ao = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Id(e, t, n = {}) {
  const o = (E) => new Error(g`The credits in this 3MF (Metadata/attribution.json) are damaged: ${E}. Nothing was imported, so that no credit is lost.`);
  if (e.byteLength > Bc)
    throw o(g("too large"));
  let r;
  try {
    r = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(e));
  } catch {
    throw o(g("not readable JSON"));
  }
  if (!ao(r) || r.format !== "brickwright-model-attribution")
    return;
  if (r.version !== 1 || !Array.isArray(r.records) || !r.records.length || r.records.length > 1e3)
    throw o(g("unknown version or no records"));
  let s;
  try {
    const E = r.records.map((y) => ao(y) ? y.id : void 0);
    Du({ version: Ur, nodes: { body: { provenance: E } }, provenance: { version: 1, records: r.records } }), s = structuredClone(r.records);
  } catch (E) {
    throw o(E instanceof Error ? E.message.slice(0, 300) : String(E));
  }
  const i = [];
  for (const { asset: E } of s) {
    const y = qs(E.licence.spdx, E.title, { nonCommercial: !0 });
    y.nonCommercial && i.push(`${E.title} (${y.id})`), E.licence.review = "declared", E.licence.reviewer = "Stated by the imported 3MF; not verified again";
  }
  if (i.length && !n.nonCommercial)
    throw new Js([...new Set(i)], "import");
  const a = new Set(s.map((E) => E.id)), c = [...a], l = ao(r.output) ? r.output : {}, b = l.sha256 !== t, w = /* @__PURE__ */ new Map();
  let $ = !b && Array.isArray(r.objects);
  if ($)
    for (const E of r.objects) {
      if (!ao(E) || !Number.isSafeInteger(E.object) || !Array.isArray(E.provenanceIds) || !E.provenanceIds.every((y) => typeof y == "string" && a.has(y))) {
        $ = !1;
        break;
      }
      w.set(String(E.object), [...new Set(E.provenanceIds)]);
    }
  return { records: s, changed: b, recordsOf: (E) => $ ? w.get(E) ?? c : c };
}
function jd(e) {
  e = e.filter((s) => !s.reference && !s.hole);
  const t = e.reduce((s, i) => s + i.indices.length / 3, 0);
  if (!t)
    throw new Error(g("The design has no solid triangles to export"));
  const n = new Uint8Array(84 + t * 50), o = new DataView(n.buffer);
  n.set(new TextEncoder().encode("Brickwright CAD | millimetres")), o.setUint32(80, t, !0);
  let r = 84;
  for (const s of e)
    for (let i = 0; i < s.indices.length; i += 3) {
      const a = [0, 1, 2].map(($) => Array.from(s.positions.subarray(s.indices[i + $] * 3, s.indices[i + $] * 3 + 3))), c = a[1].map(($, E) => $ - a[0][E]), l = a[2].map(($, E) => $ - a[0][E]), b = [c[1] * l[2] - c[2] * l[1], c[2] * l[0] - c[0] * l[2], c[0] * l[1] - c[1] * l[0]], w = Math.hypot(...b) || 1;
      [...b.map(($) => $ / w), ...a.flat()].forEach(($, E) => o.setFloat32(r + E * 4, $, !0)), r += 50;
    }
  return n;
}
function zc(e) {
  if (e.byteLength > 16 * 1024 * 1024)
    throw new Error(g("STL exceeds 16 MiB"));
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = [], o = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (o && e.length === 84 + o * 50)
    for (let s = 0; s < o; s++)
      for (let i = 0; i < 9; i++)
        n.push(t.getFloat32(84 + s * 50 + 12 + i * 4, !0));
  else {
    const s = new TextDecoder().decode(e);
    if (!/^\s*solid\b/i.test(s) || !/endsolid/i.test(s))
      throw new Error(g("Not a valid binary or ASCII STL"));
    const i = [...s.matchAll(/\bvertex\s+([^\s]+)\s+([^\s]+)\s+([^\s]+)/gi)];
    for (const a of i)
      n.push(Number(a[1]), Number(a[2]), Number(a[3]));
  }
  if (n.length < 36 || n.length % 9 || n.length > 75e4 || n.some((s) => !Number.isFinite(s) || Math.abs(s) > 1e6))
    throw new Error(g("STL has invalid or excessive triangle data"));
  const r = Uc(n);
  return { positions: n, indices: Array.from({ length: n.length / 3 }, (s, i) => i), ...r ? { reoriented: r } : {} };
}
function Uc(e) {
  const t = e.length / 9, n = (N) => `${e[3 * N]},${e[3 * N + 1]},${e[3 * N + 2]}`, o = /* @__PURE__ */ new Map(), r = (N) => {
    const A = n(N);
    let P = o.get(A);
    return P === void 0 && (P = o.size, o.set(A, P)), P;
  }, s = Array.from({ length: t }, (N, A) => [r(3 * A), r(3 * A + 1), r(3 * A + 2)]), i = Array.from({ length: o.size }, (N, A) => A), a = (N) => {
    for (; i[N] !== N; )
      N = i[N] = i[i[N]];
    return N;
  };
  for (const [N, A, P] of s)
    i[a(A)] = a(N), i[a(P)] = a(N);
  const c = /* @__PURE__ */ new Map();
  if (s.forEach(([N], A) => {
    const P = a(N), L = c.get(P);
    L ? L.push(A) : c.set(P, [A]);
  }), c.size < 2)
    return 0;
  const l = (N, A) => [e[9 * N + 3 * A], e[9 * N + 3 * A + 1], e[9 * N + 3 * A + 2]], b = (N) => {
    const A = /* @__PURE__ */ new Map();
    for (const P of N)
      for (let L = 0; L < 3; L++) {
        const S = s[P][L], O = s[P][(L + 1) % 3], X = S < O ? `${S}|${O}` : `${O}|${S}`;
        A.set(X, (A.get(X) ?? 0) + 1);
      }
    return [...A.values()].every((P) => P === 2);
  }, w = (N) => {
    let A = 0;
    for (const P of N) {
      const [L, S, O] = [0, 1, 2].map((X) => l(P, X));
      A += L[0] * (S[1] * O[2] - S[2] * O[1]) - L[1] * (S[0] * O[2] - S[2] * O[0]) + L[2] * (S[0] * O[1] - S[1] * O[0]);
    }
    return A / 6;
  }, $ = [0.8017837, 0.5345225, 0.2672612], E = (N, A) => {
    let P = 0;
    for (const L of A) {
      const [S, O, X] = [0, 1, 2].map((u) => l(L, u)), ee = [O[0] - S[0], O[1] - S[1], O[2] - S[2]], W = [X[0] - S[0], X[1] - S[1], X[2] - S[2]], K = [$[1] * W[2] - $[2] * W[1], $[2] * W[0] - $[0] * W[2], $[0] * W[1] - $[1] * W[0]], Y = ee[0] * K[0] + ee[1] * K[1] + ee[2] * K[2];
      if (Math.abs(Y) < 1e-12)
        continue;
      const oe = [N[0] - S[0], N[1] - S[1], N[2] - S[2]], le = (oe[0] * K[0] + oe[1] * K[1] + oe[2] * K[2]) / Y;
      if (le < 0 || le > 1)
        continue;
      const te = [oe[1] * ee[2] - oe[2] * ee[1], oe[2] * ee[0] - oe[0] * ee[2], oe[0] * ee[1] - oe[1] * ee[0]], ue = ($[0] * te[0] + $[1] * te[1] + $[2] * te[2]) / Y;
      ue < 0 || le + ue > 1 || (W[0] * te[0] + W[1] * te[1] + W[2] * te[2]) / Y > 1e-9 && P++;
    }
    return P % 2 === 1;
  }, y = [...c.values()].filter(b);
  let R = 0;
  for (const N of y) {
    const A = l(N[0], 0), P = y.filter((L) => L !== N && E(A, L)).length;
    if (w(N) > 0 != (P % 2 === 0)) {
      for (const L of N)
        for (let S = 0; S < 3; S++) {
          const O = 9 * L + 3 + S, X = 9 * L + 6 + S;
          [e[O], e[X]] = [e[X], e[O]];
        }
      R++;
    }
  }
  return R;
}
const ka = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), va = (e) => /^#[0-9a-f]{6}$/i.test(e) ? e.toUpperCase() : "#CCCCCC";
function Vc(e, t = []) {
  if (e = e.filter((i) => !i.reference && !i.hole && i.indices.length > 0), !e.some((i) => i.indices.length))
    throw new Error(g("The design has no solid triangles to export"));
  const n = [...new Set(e.map((i) => va(i.color)))], r = `<basematerials id="1">${n.map((i) => `<base name="${i}" displaycolor="${i}"/>`).join("")}</basematerials>` + e.map((i, a) => `<object id="${a + 2}" type="model" name="${ka(i.name)}" pid="1" pindex="${n.indexOf(va(i.color))}"><mesh><vertices>${Array.from({ length: i.positions.length / 3 }, (c, l) => `<vertex x="${i.positions[l * 3]}" y="${i.positions[l * 3 + 1]}" z="${i.positions[l * 3 + 2]}"/>`).join("")}</vertices><triangles>${Array.from({ length: i.indices.length / 3 }, (c, l) => `<triangle v1="${i.indices[l * 3]}" v2="${i.indices[l * 3 + 1]}" v3="${i.indices[l * 3 + 2]}"/>`).join("")}</triangles></mesh></object>`).join(""), s = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">${t.map(([i, a]) => `<metadata name="${i}">${ka(a)}</metadata>`).join("")}<resources>${r}</resources><build>${e.map((i, a) => `<item objectid="${a + 2}"/>`).join("")}</build></model>`;
  return Qt(s);
}
const _s = '<?xml version="1.0"?>', Ps = "http://schemas.openxmlformats.org/package/2006/relationships";
function Jc(e, t = "", n = {}) {
  return yr({ "[Content_Types].xml": Qt(`${_s}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>${t}</Types>`), "_rels/.rels": Qt(`${_s}<Relationships xmlns="${Ps}"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`), "3D/3dmodel.model": e, ...n });
}
function mm(e) {
  return Jc(Vc(e));
}
const Rs = Object.freeze({ credits: "Metadata/credits.txt", manifest: "Metadata/attribution.json" });
async function pm(e, t, n, o) {
  const r = [...new Set(n.records.map(($) => $.asset.author))].join("; "), s = [...new Set(n.records.map(($) => $.asset.licence.spdx))].join(", "), i = Vc(t, [
    ["Title", e.title],
    ["Application", "CrispCAD"],
    ["Copyright", `Contains sources by: ${r}`],
    ["LicenseTerms", `Contains sources under ${s}. Full credits, licences and changes: ${Rs.credits} in this package.`]
  ]), a = await Oc(e, { filename: "3dmodel.model", format: "3mf", bytes: i, modificationNotes: o, rootIds: n.rootIds });
  a.objects = t.filter(($) => !$.reference && !$.hole && $.indices.length > 0).map(($, E) => ({ object: E + 2, provenanceIds: Nu(e, [$.id]).map((y) => y.id) }));
  const c = `${Ps}/mustpreserve`, { credits: l, manifest: b } = Rs, w = Jc(i, '<Default Extension="txt" ContentType="text/plain"/><Default Extension="json" ContentType="application/json"/>', {
    "3D/_rels/3dmodel.model.rels": Qt(`${_s}<Relationships xmlns="${Ps}"><Relationship Target="/${l}" Id="credits" Type="${c}"/><Relationship Target="/${b}" Id="attribution" Type="${c}"/></Relationships>`),
    [l]: Qt(jf(a)),
    [b]: Qt(JSON.stringify(a, null, 2))
  });
  if (w.byteLength > 64 * 1024 * 1024)
    throw new Error(g("The 3MF with its attribution exceeds 64 MiB; no export was delivered."));
  return { bytes: w, sidecar: a };
}
async function gm(e, t, n, o) {
  const r = jd(t), s = await Oc(e, { filename: n, format: "stl", bytes: r, modificationNotes: o }), i = Qt(JSON.stringify(s, null, 2));
  if (r.byteLength + i.byteLength > 64 * 1024 * 1024)
    throw new Error(g("STL and attribution exceed 64 MiB; no export was delivered."));
  const a = yr({ [n]: r, [`${n}.attribution.json`]: i });
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(g("STL and attribution exceed 64 MiB; no export was delivered."));
  return a;
}
const Od = "brickwright-stl-quality/1", Ao = 16 * 1024 * 1024, mr = 83333, rs = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?", Dd = new RegExp(`^(${rs})\\s+(${rs})\\s+(${rs})$`);
function qc(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (n && e.length === 84 + n * 50) {
    if (n > mr)
      throw new Error("Triangle analysis budget exceeded.");
    const c = [];
    for (let l = 0; l < n; l++)
      for (let b = 0; b < 12; b++) {
        const w = t.getFloat32(84 + l * 50 + b * 4, !0);
        if (!Number.isFinite(w))
          throw new Error("Non-finite STL data.");
        b >= 3 && c.push(w);
      }
    return c;
  }
  const r = new TextDecoder("utf-8", { fatal: !0 }).decode(e).split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
  let s = 0;
  if (!/^solid(?:\s.*)?$/i.test(r[s++] ?? ""))
    throw new Error("Invalid STL header or binary length.");
  const i = [], a = (c) => {
    const l = r[s++] ?? "", b = c.exec(l), w = b && Dd.exec(l.slice(b[0].length));
    if (!w)
      throw new Error("Invalid ASCII STL facet.");
    const $ = w.slice(1).map(Number);
    if (!$.every(Number.isFinite))
      throw new Error("Non-finite STL data.");
    return $;
  };
  for (; /^facet\b/i.test(r[s] ?? ""); ) {
    if (i.length / 9 >= mr)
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
async function Nd(e, t) {
  const n = Array.from(t.toMillimetresZUp), o = t.checkedOn, r = t.maxTriangles ?? mr, s = t.maxExtentMm ?? 1e3, i = n[0] * (n[5] * n[10] - n[9] * n[6]) - n[4] * (n[1] * n[10] - n[9] * n[2]) + n[8] * (n[1] * n[6] - n[5] * n[2]);
  if (n.length !== 16 || !n.every(Number.isFinite) || n[3] !== 0 || n[7] !== 0 || n[11] !== 0 || n[15] !== 1 || !Number.isFinite(i) || i === 0)
    throw new Error("An invertible source-to-mm affine conversion is required.");
  if (!Number.isSafeInteger(r) || r < 1 || r > mr || !Number.isFinite(s) || s <= 0)
    throw new Error("Invalid mesh admission limits.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o) || !Number.isFinite(Date.parse(o)) || new Date(o).toISOString().slice(0, 10) !== o)
    throw new Error("A valid quality capture date is required.");
  if (e.byteLength > Ao)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  const a = new Uint8Array(e), c = {
    fileSha256: await gr(a),
    toolVersion: Od,
    checkedOn: o,
    policy: { maxTriangles: r, maxExtentMm: s, toMillimetresZUp: n, maxAnalysisBytes: Ao, maxAnalysisTriangles: mr },
    checks: { parseable: "unchecked", closedPositiveVolume: "unchecked", withinSizeLimits: "unchecked", withinTriangleLimits: "unchecked" },
    diagnostics: []
  };
  let l;
  try {
    l = qc(a);
  } catch (L) {
    const S = L instanceof Error ? L.message : "STL parse failed.";
    return S.includes("budget exceeded") ? c.checks.withinTriangleLimits = "fail" : c.checks.parseable = "fail", c.diagnostics.push(S), c;
  }
  c.checks.parseable = "pass", c.triangles = l.length / 9, c.checks.withinTriangleLimits = c.triangles <= r ? "pass" : "fail";
  const b = [], w = /* @__PURE__ */ new Map(), $ = [], E = [1 / 0, 1 / 0, 1 / 0], y = [-1 / 0, -1 / 0, -1 / 0];
  for (let L = 0; L < l.length; L += 3) {
    const [S, O, X] = l.slice(L, L + 3), ee = [0, 1, 2].map((Y) => n[Y] * S + n[Y + 4] * O + n[Y + 8] * X + n[Y + 12]);
    if (!ee.every(Number.isFinite))
      return c.checks.withinSizeLimits = "fail", c.diagnostics.push("Conversion exceeds finite coordinate range."), c;
    for (let Y = 0; Y < 3; Y++)
      E[Y] = Math.min(E[Y], ee[Y]), y[Y] = Math.max(y[Y], ee[Y]);
    const W = ee.join(",");
    let K = w.get(W);
    K === void 0 && (K = b.length, w.set(W, K), b.push(ee)), L % 9 === 0 && $.push([]), $[$.length - 1].push(K);
  }
  c.boundsMm = { min: E, max: y }, c.checks.withinSizeLimits = y.every((L, S) => L - E[S] <= s) ? "pass" : "fail";
  const R = /* @__PURE__ */ new Map(), N = b.map(() => /* @__PURE__ */ new Map());
  let A = !0, P = 0;
  for (const L of $) {
    const [S, O, X] = L.map((K) => b[K].map((Y, oe) => Y - E[oe])), ee = O.map((K, Y) => K - S[Y]), W = X.map((K, Y) => K - S[Y]);
    Math.hypot(ee[1] * W[2] - ee[2] * W[1], ee[2] * W[0] - ee[0] * W[2], ee[0] * W[1] - ee[1] * W[0]) === 0 && (A = !1), P += (S[0] * (O[1] * X[2] - O[2] * X[1]) + S[1] * (O[2] * X[0] - O[0] * X[2]) + S[2] * (O[0] * X[1] - O[1] * X[0])) / 6;
    for (let K = 0; K < 3; K++) {
      const Y = L[K], oe = L[(K + 1) % 3], le = L[(K + 2) % 3], te = Y < oe ? `${Y},${oe}` : `${oe},${Y}`, ue = R.get(te) ?? { count: 0, direction: 0 };
      ue.count++, ue.direction += Y < oe ? 1 : -1, R.set(te, ue);
      for (const [u, h] of [[oe, le], [le, oe]]) {
        const p = N[Y].get(u) ?? [];
        p.push(h), N[Y].set(u, p);
      }
    }
  }
  [...R.values()].some((L) => L.count !== 2 || L.direction !== 0) && (A = !1);
  for (const L of N) {
    if ([...L.values()].some((X) => X.length !== 2)) {
      A = !1;
      break;
    }
    const S = /* @__PURE__ */ new Set(), O = [L.keys().next().value];
    for (; O.length; ) {
      const X = O.pop();
      S.has(X) || (S.add(X), O.push(...L.get(X)));
    }
    if (S.size !== L.size) {
      A = !1;
      break;
    }
  }
  return c.signedVolumeMm3 = P, c.checks.closedPositiveVolume = A && Number.isFinite(P) && P > 0 ? "pass" : "fail", c.checks.closedPositiveVolume === "fail" && c.diagnostics.push("Mesh must have nondegenerate, consistently oriented closed manifold topology and positive signed volume."), Object.values(c.checks).every((L) => L !== "unchecked") && (c.quality = {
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
async function ym(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = r.signal, i = e.state, a = cc(t);
  if (!a.valid)
    throw new Error(`Invalid model library catalogue: ${a.errors.join(" ")}`);
  const c = a.catalogue.assets.find((le) => le.id === n.assetId);
  if (!c)
    throw new Error("Unknown model library asset.");
  const l = n.file, b = l === "original" ? c.original : l && typeof l == "object" && Number.isInteger(l.derivative) && l.derivative >= 0 ? c.derivatives[l.derivative] : void 0;
  if (!b || b.format !== "stl")
    throw new Error("Select one original or derivative STL file.");
  if (b.bytes > Ao || o.byteLength > Ao)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  if (o.byteLength !== b.bytes)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const w = c.quality, $ = w?.screeningPolicy;
  if (!w || w.fileSha256 !== b.sha256 || !w.parseable || !w.closedPositiveVolume || !w.withinSizeLimits || !w.withinTriangleLimits || !$)
    throw new Error("Selected STL requires passing curated quality and a reproducible screening policy.");
  if (o.byteLength > $.maxAnalysisBytes)
    throw new Error("STL exceeds its curated analysis byte budget.");
  const E = Array.from(r.toMillimetresZUp);
  if (JSON.stringify(E) !== JSON.stringify($.toMillimetresZUp))
    throw new Error("Selected STL conversion must match its curated screening policy.");
  const y = r.checkedOn, R = r.modificationNotes, N = r.evaluate;
  if (typeof R != "string" || !R.trim() || R.length > 4096 || /[\u0000-\u001f]/.test(R))
    throw new Error("Explicit incorporation modification notes are required.");
  const A = r.maxTriangles ?? Math.min($.maxTriangles, $.maxAnalysisTriangles, mr), P = r.maxExtentMm ?? $.maxExtentMm;
  if (A > $.maxTriangles || P > $.maxExtentMm)
    throw new Error("Insertion limits cannot relax the curated screening policy.");
  const L = new Uint8Array(o);
  if (await gr(L) !== b.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const S = await Nd(L, { toMillimetresZUp: E, checkedOn: y, maxTriangles: A, maxExtentMm: P });
  if (!Object.values(S.checks).every((le) => le === "pass"))
    throw new Error(`Selected STL failed fresh quality screening. ${S.diagnostics.join(" ")}`);
  s?.throwIfAborted();
  const O = qc(L), X = [];
  for (let le = 0; le < O.length; le += 3) {
    const [te, ue, u] = O.slice(le, le + 3);
    for (let h = 0; h < 3; h++)
      X.push(E[h] * te + E[h + 4] * ue + E[h + 8] * u + E[h + 12]);
  }
  const ee = ve(), W = ve(), K = { format: "brickwright-cad", id: ve(), version: 5, title: c.title, units: "mm", roots: [ee], nodes: {
    [ee]: {
      id: ee,
      kind: "mesh",
      name: c.title,
      color: "#eea52b",
      transform: ht(),
      positions: X,
      indices: Array.from({ length: X.length / 3 }, (le, te) => te),
      provenance: [W]
    }
  }, provenance: { version: 1, records: [{ id: W, asset: c, selectedFile: b, modificationNotes: R }] } }, Y = Io(i.document);
  try {
    Y.insert(K, [0, 0, 0], { label: "Insert library model" });
    const te = (await N(Y.state.document)).bodies.find((ue) => ue.id === Y.state.selection[0]);
    if (!te || !Number.isFinite(te.volume) || te.volume <= 0 || !te.indices.length || !te.positions.every(Number.isFinite))
      throw new Error("Selected STL did not produce a finite positive-volume kernel body.");
  } finally {
    Y.dispose();
  }
  s?.throwIfAborted();
  const oe = e.state;
  if (oe.document !== i.document || oe.revision !== i.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  return e.insert(K, [0, 0, 0], { label: "Insert library model" }), S;
}
async function bm(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, i = r.signal, a = r.evaluate, c = r.modificationNotes;
  if (typeof c != "string" || !c.trim() || c.length > 4096 || /[\u0000-\u001f]/.test(c))
    throw new Error("Explicit incorporation modification notes are required.");
  const l = cc(t);
  if (!l.valid)
    throw new Error(`Invalid model library catalogue: ${l.errors.join(" ")}`);
  const b = l.catalogue.assets.find((K) => K.id === n.assetId);
  if (!b)
    throw new Error("Unknown model library asset.");
  const w = n.file === "original" ? b.original : n.file === "editableSource" ? b.editableSource : void 0;
  if (!w?.path || !["cad-script", "openscad", "jscad"].includes(w.format))
    throw new Error("Select a local editable CAD Script, supported OpenSCAD or JSCAD source.");
  if (w.bytes > 32768 || o.byteLength !== w.bytes)
    throw new Error("Source exceeds 32 KiB or file size mismatch.");
  if (JSON.stringify(b.conversion.toMillimetresZUp) !== JSON.stringify([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) || b.conversion.sourceUnits !== "mm" || b.conversion.sourceUpAxis !== "Z")
    throw new Error("Editable source requires millimetres/Z-up identity conversion.");
  const $ = o.slice();
  if (await gr($) !== w.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const E = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode($), y = w.format === "jscad" ? Df(E) : void 0, R = b.sourceBundle, N = R?.dependencies.map((K) => {
    const Y = r.sourceFiles?.get(K.file.path);
    if (!Y || Y.byteLength !== K.file.bytes)
      throw new Error("OpenSCAD dependency is not available offline or its size differs.");
    return { path: K.path, source: new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(Y.slice()), sha256: K.file.sha256 };
  }), A = R ? await Tu({ version: 1, rootPath: R.rootPath, files: [{ path: R.rootPath, source: E, sha256: w.sha256 }, ...N] }) : void 0;
  i?.throwIfAborted();
  const P = A ? A.program : y ? y.program : w.format === "openscad" ? _u(E) : { version: 1, language: "brickwright-cad-script", source: E, parameters: {} }, L = w.format === "openscad" ? Pu(P) : y?.warnings ?? [], S = c + (w.format === "openscad" ? " OpenSCAD translated to editable CAD Script by the supported subset importer." : y ? ` JSCAD converted by the bounded subset interpreter to an editable CAD Script evaluated snapshot with default parameters ${JSON.stringify(y.parameters)}. Original JavaScript parameter definitions are not retained in the code node; no collision qualification.` : "") + (L.length ? " " + L.join(" ") : "");
  if (S.length > 4096)
    throw new Error("Incorporation modification notes exceed the provenance limit after recording source conversion.");
  Zt(P);
  const O = ve(), X = ve(), ee = { format: "brickwright-cad", id: ve(), version: 5, title: b.title, units: "mm", roots: [O], nodes: {
    [O]: { id: O, kind: "code", program: P, name: b.title, color: "#76b7ce", transform: ht(), provenance: [X] }
  }, provenance: { version: 1, records: [{ id: X, asset: b, selectedFile: w, modificationNotes: S }] } }, W = Io(s.document);
  try {
    W.insert(ee, [0, 0, 0], { label: "Insert library source" }), i?.throwIfAborted();
    const Y = (await a(W.state.document)).bodies.find((oe) => oe.id === W.state.selection[0]);
    if (!Y || !Number.isFinite(Y.volume) || Y.volume <= 0 || !Y.indices.length || !Y.positions.every(Number.isFinite))
      throw new Error("Selected source did not produce a finite positive-volume kernel body.");
  } finally {
    W.dispose();
  }
  if (i?.throwIfAborted(), e.state.document !== s.document || e.state.revision !== s.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  e.insert(ee, [0, 0, 0], { label: "Insert library source" });
}
async function Td(e, t, n, o = {}) {
  if (n.id !== t.id)
    throw new Error(g("Catalog entry and model differ"));
  const r = Sd(n, o.preset, o.values), s = await Ed(n, r), i = Ad(e, t, n), a = Object.entries(r).filter(([b, w]) => n.params.find(($) => $.name === b)?.default !== w), c = [
    `Converted at ${a.length ? `parameters ${JSON.stringify(Object.fromEntries(a))}` : "the default parameters"}${o.preset ? ` (preset ${o.preset})` : ""} into ${s.parts.length} CAD Script code bod${s.parts.length === 1 ? "y" : "ies"}.`,
    s.skippedParts.length ? `Parts over CAD Script limits left out: ${s.skippedParts.map((b) => b.name).join(", ")}.` : "",
    o.notes?.trim() ?? ""
  ].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g, " ").slice(0, 4e3);
  return { fragment: Cd(s, t.title, { provenance: { asset: i, selectedFile: i.original, modificationNotes: c } }), skipped: s.skippedParts, values: r };
}
async function wm(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, { fragment: i, skipped: a, values: c } = await Td(t, n, o, r), l = Io(s.document);
  try {
    l.insert(i, [0, 0, 0], { label: "Insert catalog model" }), r.signal?.throwIfAborted();
    const b = new Set(l.state.selection), $ = (await r.evaluate(l.state.document)).bodies.filter((E) => b.has(E.id));
    if ($.length !== i.roots.length || $.some((E) => !Number.isFinite(E.volume) || E.volume <= 0 || !E.indices.length))
      throw new Error(g("The catalog model did not produce a finite positive-volume body for every part."));
  } finally {
    l.dispose();
  }
  if (r.signal?.throwIfAborted(), e.state.document !== s.document || e.state.revision !== s.revision)
    throw new Error(g("Project changed during model library insertion; retry against the current revision."));
  return e.insert(i, [0, 0, 0], { label: "Insert catalog model" }), { ids: [...e.state.selection], parts: i.roots.length, skipped: a, values: c };
}
const _d = ["iso", "top", "front", "right", "back", "left", "bottom"], Pd = {
  iso: { eye: [1, -1, 0.8], up: [0, 0, 1] },
  top: { eye: [0, 0, 1], up: [0, 1, 0] },
  bottom: { eye: [0, 0, -1], up: [0, -1, 0] },
  front: { eye: [0, -1, 0], up: [0, 0, 1] },
  back: { eye: [0, 1, 0], up: [0, 0, 1] },
  right: { eye: [1, 0, 0], up: [0, 0, 1] },
  left: { eye: [-1, 0, 0], up: [0, 0, 1] }
}, co = (e) => {
  const t = Math.hypot(...e);
  return e.map((n) => n / t);
}, os = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Un = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function Rd(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e), n = t ? parseInt(t[1], 16) : 10135476;
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
let ss;
function Ld(e) {
  ss ?? (ss = Uint32Array.from({ length: 256 }, (n, o) => {
    let r = o;
    for (let s = 0; s < 8; s++)
      r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    return r >>> 0;
  }));
  let t = 4294967295;
  for (const n of e)
    t = ss[(t ^ n) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function Sa(e, t, n) {
  const o = new Uint8Array((e * 4 + 1) * t);
  for (let b = 0; b < t; b++)
    o[b * (e * 4 + 1)] = 0, o.set(n.subarray(b * e * 4, (b + 1) * e * 4), b * (e * 4 + 1) + 1);
  const r = (b, w) => {
    const $ = new Uint8Array(12 + w.length), E = new DataView($.buffer);
    return E.setUint32(0, w.length), $.set(new TextEncoder().encode(b), 4), $.set(w, 8), E.setUint32(8 + w.length, Ld($.subarray(4, 8 + w.length))), $;
  }, s = new Uint8Array(13), i = new DataView(s.buffer);
  i.setUint32(0, e), i.setUint32(4, t), s.set([8, 6, 0, 0, 0], 8);
  const a = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), r("IHDR", s), r("IDAT", Ru(o)), r("IEND", new Uint8Array())], c = new Uint8Array(a.reduce((b, w) => b + w.length, 0));
  let l = 0;
  for (const b of a)
    c.set(b, l), l += b.length;
  return c;
}
function xm(e, t = "iso", n = 512) {
  if (!_d.includes(t))
    throw new RangeError("Unknown render view");
  if (!Number.isInteger(n) || n < 64 || n > 1024)
    throw new RangeError("Render size must be an integer from 64 to 1024");
  const { eye: o, up: r } = Pd[t], s = co(o), i = co(os(r, s)), a = os(s, i), c = co([0.4, -0.6, 1]), l = e.filter((S) => !S.hole && S.indices.length);
  let b = 1 / 0, w = -1 / 0, $ = 1 / 0, E = -1 / 0;
  for (const S of l)
    for (let O = 0; O < S.positions.length; O += 3) {
      const X = [S.positions[O], S.positions[O + 1], S.positions[O + 2]], ee = Un(X, i), W = Un(X, a);
      b = Math.min(b, ee), w = Math.max(w, ee), $ = Math.min($, W), E = Math.max(E, W);
    }
  const y = new Uint8Array(n * n * 4), R = new Float64Array(n * n).fill(-1 / 0);
  for (let S = 0; S < n * n; S++)
    y.set([238, 242, 247, 255], S * 4);
  if (!l.length)
    return Sa(n, n, y);
  const N = Math.max(w - b, E - $, 1e-9), A = n * 0.9 / N, P = (b + w) / 2, L = ($ + E) / 2;
  for (const S of l) {
    const O = S.reference ? [150, 150, 150] : Rd(S.color), X = S.positions, ee = S.indices;
    for (let W = 0; W < ee.length; W += 3) {
      const K = [ee[W], ee[W + 1], ee[W + 2]].map((M) => [X[M * 3], X[M * 3 + 1], X[M * 3 + 2]]), Y = co(os(K[1].map((M, T) => M - K[0][T]), K[2].map((M, T) => M - K[0][T])));
      if (!Y.every(Number.isFinite) || Un(Y, s) <= 0)
        continue;
      const oe = 0.35 + 0.65 * Math.max(0, Un(Y, c)), le = O.map((M) => Math.min(255, Math.round(M * oe))), te = K.map((M) => [n / 2 + (Un(M, i) - P) * A, n / 2 - (Un(M, a) - L) * A, Un(M, s)]), ue = Math.max(0, Math.floor(Math.min(te[0][0], te[1][0], te[2][0]))), u = Math.min(n - 1, Math.ceil(Math.max(te[0][0], te[1][0], te[2][0]))), h = Math.max(0, Math.floor(Math.min(te[0][1], te[1][1], te[2][1]))), p = Math.min(n - 1, Math.ceil(Math.max(te[0][1], te[1][1], te[2][1]))), f = (te[1][0] - te[0][0]) * (te[2][1] - te[0][1]) - (te[2][0] - te[0][0]) * (te[1][1] - te[0][1]);
      if (!(Math.abs(f) < 1e-12))
        for (let M = h; M <= p; M++)
          for (let T = ue; T <= u; T++) {
            const D = T + 0.5, G = M + 0.5, B = ((te[1][0] - D) * (te[2][1] - G) - (te[2][0] - D) * (te[1][1] - G)) / f, Z = ((te[2][0] - D) * (te[0][1] - G) - (te[0][0] - D) * (te[2][1] - G)) / f, q = 1 - B - Z;
            if (B < -1e-9 || Z < -1e-9 || q < -1e-9)
              continue;
            const ne = B * te[0][2] + Z * te[1][2] + q * te[2][2], re = M * n + T;
            ne <= R[re] || (R[re] = ne, y.set([le[0], le[1], le[2], 255], re * 4));
          }
    }
  }
  return Sa(n, n, y);
}
const Fd = 5e-3;
function Bd({ positions: e, indices: t }) {
  const n = /* @__PURE__ */ new Map(), o = new Int32Array(e.length / 3);
  for (let a = 0; a < o.length; a++) {
    const c = `${e[3 * a]},${e[3 * a + 1]},${e[3 * a + 2]}`;
    let l = n.get(c);
    l === void 0 && (l = n.size, n.set(c, l)), o[a] = l;
  }
  const r = Int32Array.from({ length: n.size }, (a, c) => c), s = (a) => {
    for (; r[a] !== a; )
      r[a] = r[r[a]], a = r[a];
    return a;
  };
  for (let a = 0; a < t.length; a += 3) {
    const c = s(o[t[a]]);
    for (const l of [1, 2]) {
      const b = s(o[t[a + l]]);
      c !== b && (r[b] = c);
    }
  }
  const i = /* @__PURE__ */ new Set();
  for (let a = 0; a < t.length; a++)
    i.add(s(o[t[a]]));
  return i.size;
}
const zd = { polygon: "polygon2d", circle: "circle2d", rectangle: "rectangle2d", text: "text2d" };
function Ls(e, t, n) {
  const o = zd[e.kind];
  if (o && t.set(o, (t.get(o) ?? 0) + n), "profiles" in e)
    for (const r of e.profiles)
      Ls(r, t, n);
  else "profile" in e && Ls(e.profile, t, n);
}
function wo(e, t = /* @__PURE__ */ new Map(), n = 1) {
  const o = (r) => t.set(r, (t.get(r) ?? 0) + n);
  switch (e.kind) {
    case "box":
    case "cylinder":
    case "frustum":
    case "sphere":
    case "polyhedron":
    case "extrude":
      o(e.kind);
      break;
    case "profile-extrude":
    case "revolve":
      Ls(e.profile, t, n);
      break;
    case "repeat":
      wo(e.shape, t, n * e.count);
      break;
    default:
      if ("shapes" in e)
        for (const r of e.shapes)
          wo(r, t, n);
      else "shape" in e && wo(e.shape, t, n);
  }
  return t;
}
const Ea = (e, t) => {
  const n = e.nodes[t];
  if (n?.kind === "code")
    try {
      return wo(Zt(n.program).shape);
    } catch {
      return;
    }
};
function Mm(e, t) {
  const n = (l) => new Map(l.bodies.map((b) => [b.id, { volume: b.volume, pieces: Bd(b) }])), o = n(e), r = n(t), s = [], i = [], a = /* @__PURE__ */ new Set(), c = (l) => {
    a.has(l) || !t.document.nodes[l] || (a.add(l), ic(t.document.nodes[l]).forEach(c));
  };
  t.document.roots.forEach(c);
  for (const l of e.document.roots) {
    const b = e.document.nodes[l], w = o.get(l);
    if (!b)
      continue;
    const $ = w?.volume ?? 0, E = w?.pieces ?? 0;
    if (!t.document.roots.includes(l)) {
      a.has(l) || s.push({ id: l, name: b.name, kind: "body", volumeBefore: $, piecesBefore: E });
      continue;
    }
    const y = r.get(l);
    if (!w || !y)
      continue;
    const R = y.volume < w.volume * (1 - Fd), N = y.pieces < w.pieces;
    if (y.pieces > w.pieces && i.push({ id: l, name: t.document.nodes[l].name, piecesBefore: w.pieces, piecesAfter: y.pieces }), !R && !N)
      continue;
    const A = Ea(e.document, l), P = Ea(t.document, l);
    if (A && P) {
      const L = [...A].filter(([S, O]) => (P.get(S) ?? 0) < O).map(([S, O]) => `${S} ${O} → ${P.get(S) ?? 0}`);
      L.length && s.push({ id: l, name: b.name, kind: "part", parts: L, volumeBefore: $, volumeAfter: y.volume, piecesBefore: E, piecesAfter: y.pieces });
    } else N && R && s.push({ id: l, name: b.name, kind: "part", volumeBefore: $, volumeAfter: y.volume, piecesBefore: E, piecesAfter: y.pieces });
  }
  for (const l of t.document.roots)
    if (!e.document.roots.includes(l)) {
      const b = r.get(l);
      b && b.pieces > 1 && i.push({ id: l, name: t.document.nodes[l].name, piecesAfter: b.pieces });
    }
  return { losses: s, pieces: i };
}
function $m(e) {
  if (e.kind === "body")
    return g`${e.name} (${e.id}) is gone.`;
  const t = e.volumeAfter === void 0 ? "" : g` Volume ${e.volumeBefore.toFixed(1)} → ${e.volumeAfter.toFixed(1)} mm³.`, n = e.piecesAfter !== void 0 && e.piecesAfter !== e.piecesBefore ? g` Separate pieces ${e.piecesBefore} → ${e.piecesAfter}.` : "";
  return (e.parts?.length ? g`${e.name} (${e.id}) has fewer parts: ${e.parts.join(", ")}.` : g`${e.name} (${e.id}) has lost a piece.`) + t + n;
}
function km(e) {
  return e.piecesBefore === void 0 ? g`${e.name} (${e.id}) consists of ${e.piecesAfter} separate pieces.` : g`${e.name} (${e.id}) now consists of ${e.piecesAfter} separate pieces (before: ${e.piecesBefore}).`;
}
const vm = ["obj", "ply", "3mf"], Kc = 16 * 1024 * 1024, Gn = 75e4, Aa = 256, ni = (e, t, n) => "#" + [e, t, n].map((o) => Math.max(0, Math.min(255, Math.round(o))).toString(16).padStart(2, "0")).join("");
function ri(e, t) {
  const n = e.filter((r) => r.positions.length >= 9);
  if (!n.length)
    throw new Error(g`The ${t} file has no triangles.`);
  if (n.length > Aa)
    throw new Error(g`The ${t} file has more than ${Aa} objects.`);
  if (n.reduce((r, s) => r + s.positions.length, 0) > Gn || n.some((r) => r.positions.some((s) => !Number.isFinite(s) || Math.abs(s) > 1e6)))
    throw new Error(g`The ${t} file has invalid or excessive triangle data.`);
  return n.map((r) => {
    const s = Uc(r.positions);
    return { ...r, indices: Array.from({ length: r.positions.length / 3 }, (i, a) => a), ...s ? { reoriented: s } : {} };
  });
}
const oi = (e, t) => {
  if (e.byteLength > Kc)
    throw new Error(g`The ${t} file exceeds 16 MiB.`);
};
function Yc(e, t, n = {}) {
  const o = /\.(obj|ply|3mf)$/i.exec(e)?.[1].toLowerCase();
  return o === "obj" ? qd(t, n.mtl) : o === "ply" ? Gd(t) : o === "3mf" ? Qd(t) : void 0;
}
function Sm(e, t, n = {}) {
  const o = e.replace(/^.*[\\/]/, "").replace(/\.(stl|obj|ply|3mf)$/i, "");
  let r;
  if (/\.stl$/i.test(e)) {
    if (t.byteLength > Kc)
      throw new Error(g`The ${"STL"} file exceeds 16 MiB.`);
    const { positions: w, indices: $, reoriented: E } = zc(t);
    r = [{ name: o, positions: w, indices: $, ...E ? { reoriented: E } : {} }];
  } else
    r = Yc(e, t, n);
  if (!r)
    return;
  const s = /\.3mf$/i.test(e) ? Ud(t, n) : void 0, i = /* @__PURE__ */ new Set(), a = zr(o), c = /* @__PURE__ */ new Set(), l = [];
  let b = 0;
  for (const w of r) {
    const $ = ve(), E = (w.name.trim() || o).slice(0, 150);
    let y = E;
    for (let N = 2; c.has(y); N++)
      y = `${E} ${N}`;
    c.add(y), a.nodes[$] = { positions: w.positions, indices: w.indices, id: $, kind: "mesh", name: y, color: w.color ?? "#eea52b", transform: ht() }, Vd(w) || (Object.assign(a.nodes[$], { reference: !0, surface: !0 }), l.push(y), a.version = Math.max(a.version, 30));
    const R = s?.recordsOf(w.objectId ?? "") ?? [];
    R.length && (a.nodes[$].provenance = [...R], R.forEach((N) => i.add(N))), a.roots.push($), b += w.reoriented ?? 0;
  }
  return i.size && (a.version = Ur, a.provenance = { version: 1, records: s.records.filter((w) => i.has(w.id)) }), { fragment: a, reoriented: b, ...l.length ? { open: l } : {}, ...i.size ? { attribution: { records: i.size, changed: s.changed } } : {} };
}
function Ud(e, t) {
  const n = Rs.manifest.toLowerCase(), o = "3d/3dmodel.model", r = (l) => l.replace(/^\/+/, "").toLowerCase(), s = (l) => {
    if (l > Bc)
      throw new Error(g("The credits in this 3MF (Metadata/attribution.json) are too large to read. Nothing was imported, so that no credit is lost."));
    return !0;
  }, i = lc(e, { filter: (l) => r(l.name) === o || r(l.name) === n && s(l.originalSize) }), a = (l) => Object.entries(i).find(([b]) => r(b) === l)?.[1], c = a(n);
  return c && Id(c, Ks(a(o) ?? new Uint8Array()), t);
}
function Vd(e) {
  const t = Lu({ positions: new Float32Array(e.positions), indices: new Uint32Array(e.indices) });
  if (!Fu(t).watertight)
    return !1;
  const n = t.vertices, o = t.triangles;
  let r = 0;
  for (let s = 0; s < o.length; s += 3) {
    const i = o[s] * 3, a = o[s + 1] * 3, c = o[s + 2] * 3;
    r += n[i] * (n[a + 1] * n[c + 2] - n[a + 2] * n[c + 1]) - n[i + 1] * (n[a] * n[c + 2] - n[a + 2] * n[c]) + n[i + 2] * (n[a] * n[c + 1] - n[a + 1] * n[c]);
  }
  return r > 0;
}
function Jd(e) {
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const o of e.split(/\r?\n/)) {
    const r = o.trim(), [s, ...i] = r.split(/\s+/);
    if (s === "newmtl")
      n = i.join(" ");
    else if (s === "Kd" && n !== void 0) {
      const [a, c, l] = i.map(Number);
      [a, c, l].every(Number.isFinite) && t.set(n, ni(a * 255, c * 255, l * 255));
    }
  }
  return t;
}
function qd(e, t) {
  oi(e, "OBJ");
  const n = new TextDecoder().decode(e), o = t ? Jd(t) : /* @__PURE__ */ new Map(), r = [], s = [], i = [];
  let a, c = "", l, b = !1;
  const w = () => (a || (a = { name: c, positions: [], indices: [] }, l && o.has(l) && (a.color = o.get(l)), i.push(a)), a), $ = (E) => {
    const y = Number(E.split("/")[0]), R = y < 0 ? r.length / 3 + y : y - 1;
    if (!Number.isInteger(y) || y === 0 || R < 0 || R >= r.length / 3)
      throw new Error(g("The OBJ file has a face that references a missing vertex."));
    return R;
  };
  for (const E of n.split(/\r?\n/)) {
    const y = E.replace(/#.*/, "").trim();
    if (!y)
      continue;
    const [R, ...N] = y.split(/\s+/);
    if (R === "v") {
      const A = N.map(Number);
      if (A.length < 3 || A.slice(0, 3).some((P) => !Number.isFinite(P)))
        throw new Error(g("The OBJ file has an invalid vertex."));
      if (r.push(A[0], A[1], A[2]), s.push(A.length >= 6 && A.slice(3, 6).every(Number.isFinite) ? A.slice(3, 6) : void 0), r.length > Gn * 4)
        throw new Error(g`The ${"OBJ"} file has invalid or excessive triangle data.`);
    } else if (R === "o" || R === "g") {
      const A = N.join(" ").trim();
      a && a.positions.length && (a = void 0), c = A, a && (a.name = A);
    } else if (R === "usemtl")
      l = N.join(" "), a && a.positions.length && o.has(l) && a.color !== o.get(l) ? a = void 0 : a && !a.positions.length && o.has(l) && (a.color = o.get(l));
    else if (R === "f") {
      const A = N.map($);
      if (A.length < 3)
        continue;
      const P = w();
      b = !0;
      for (let L = 1; L + 1 < A.length; L++)
        for (const S of [A[0], A[L], A[L + 1]]) {
          P.positions.push(r[3 * S], r[3 * S + 1], r[3 * S + 2]);
          const O = s[S];
          O && (P.colorSum ?? (P.colorSum = [0, 0, 0]), P.colorCount = (P.colorCount ?? 0) + 1, O.forEach((X, ee) => P.colorSum[ee] += X));
        }
      if (P.positions.length > Gn)
        throw new Error(g`The ${"OBJ"} file has invalid or excessive triangle data.`);
    }
  }
  if (!b)
    throw new Error(g`The ${"OBJ"} file has no triangles.`);
  return ri(i.map(({ colorSum: E, colorCount: y, ...R }) => ({ ...R, ...!R.color && E && y ? { color: ni(...E.map((N) => N / y * 255)) } : {} })), "OBJ");
}
function Kd(e, t = "model.mtl") {
  if (e = e.filter((c) => !c.reference && !c.hole && c.indices.length > 0), !e.length)
    throw new Error(g("The design has no solid triangles to export"));
  const n = [...new Set(e.map((c) => (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase()))], o = (c) => "color_" + c.slice(1), r = ["# CrispCAD OBJ, millimetres", `mtllib ${t}`];
  let s = 1;
  const i = (c) => String(+c.toPrecision(9));
  for (const c of e) {
    const l = (/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "#cccccc").toLowerCase();
    r.push(`o ${c.name.replace(/[\r\n]+/g, " ") || "Body"}`, `usemtl ${o(l)}`);
    for (let b = 0; b < c.positions.length; b += 3)
      r.push(`v ${i(c.positions[b])} ${i(c.positions[b + 1])} ${i(c.positions[b + 2])}`);
    for (let b = 0; b < c.indices.length; b += 3)
      r.push(`f ${c.indices[b] + s} ${c.indices[b + 1] + s} ${c.indices[b + 2] + s}`);
    s += c.positions.length / 3;
  }
  const a = ["# CrispCAD materials", ...n.flatMap((c) => {
    const [l, b, w] = [1, 3, 5].map(($) => parseInt(c.slice($, $ + 2), 16) / 255);
    return [`newmtl ${o(c)}`, `Kd ${+l.toFixed(6)} ${+b.toFixed(6)} ${+w.toFixed(6)}`, "Ka 0 0 0", "Ks 0 0 0", "d 1", "illum 1", ""];
  })];
  return { obj: r.join(`
`) + `
`, mtl: a.join(`
`) };
}
function Em(e, t, n = []) {
  const { obj: o, mtl: r } = Kd(e, `${t}.mtl`);
  return yr({ [`${t}.obj`]: Qt(n.map((s) => `# ${s}
`).join("") + o), [`${t}.mtl`]: Qt(r) });
}
const Fs = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }, Yd = {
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
}, is = (e) => Object.hasOwn(Fs, e), Tt = (e) => new Error(g`The PLY file cannot be read: ${e}`);
function Gd(e) {
  oi(e, "PLY");
  const t = new TextDecoder("latin1").decode(e.subarray(0, Math.min(e.length, 1048576))), n = t.search(/^end_header[ \t]*\r?$/m);
  if (!/^﻿?ply\r?\n/.test(t) || n < 0)
    throw Tt("no ply header");
  const o = t.indexOf(`
`, n) + 1;
  let r;
  const s = [];
  for (const oe of t.slice(0, o).split(/\r?\n/).map((le) => le.trim()).slice(1)) {
    if (!oe || oe === "end_header" || /^(comment|obj_info)\b/.test(oe))
      continue;
    const le = oe.split(/\s+/);
    if (le[0] === "format") {
      if (!["ascii", "binary_little_endian", "binary_big_endian"].includes(le[1]) || le[2] !== "1.0")
        throw Tt(oe);
      r = le[1];
    } else if (le[0] === "element") {
      const te = Number(le[2]);
      if (le.length !== 3 || !Number.isSafeInteger(te) || te < 0)
        throw Tt(oe);
      s.push({ name: le[1], count: te, properties: [] });
    } else if (le[0] === "property") {
      const te = s.at(-1);
      if (!te)
        throw Tt(oe);
      if (le[1] === "list") {
        if (le.length !== 5 || !is(le[2]) || !is(le[3]))
          throw Tt(oe);
        te.properties.push({ kind: "list", countType: le[2], itemType: le[3], name: le[4] });
      } else {
        if (le.length !== 3 || !is(le[1]))
          throw Tt(oe);
        te.properties.push({ kind: "scalar", type: le[1], name: le[2] });
      }
    } else
      throw Tt(oe);
  }
  if (!r)
    throw Tt("no format");
  const i = s.find((oe) => oe.name === "vertex"), a = s.find((oe) => oe.name === "face");
  if (!i?.count || !a?.count)
    throw Tt(g("it needs vertex and face elements"));
  if (i.count * 3 > Gn * 4)
    throw new Error(g`The ${"PLY"} file has invalid or excessive triangle data.`);
  const c = (oe) => i.properties.findIndex((le) => le.kind === "scalar" && le.name === oe), [l, b, w, $, E, y] = ["x", "y", "z", "red", "green", "blue"].map(c);
  if (l < 0 || b < 0 || w < 0)
    throw Tt(g("vertices need x, y and z"));
  const R = a.properties.findIndex((oe) => oe.kind === "list" && (oe.name === "vertex_indices" || oe.name === "vertex_index"));
  if (R < 0)
    throw Tt(g("faces need vertex_indices"));
  const N = r === "ascii" ? new TextDecoder().decode(e.subarray(o)).split(/\s+/).filter(Boolean) : void 0, A = new DataView(e.buffer, e.byteOffset, e.byteLength), P = r === "binary_little_endian";
  let L = 0, S = o;
  const O = (oe) => {
    let le;
    if (N) {
      if (L >= N.length)
        throw Tt(g("the data ends early"));
      le = Number(N[L++]);
    } else {
      if (S + Fs[oe] > A.byteLength)
        throw Tt(g("the data ends early"));
      le = Yd[oe](A, S, P), S += Fs[oe];
    }
    if (!Number.isFinite(le))
      throw Tt(g("a value is not a number"));
    return le;
  }, X = [], ee = new Float64Array(i.count * 3), W = [0, 0, 0];
  let K = 0;
  const Y = $ >= 0 && i.properties[$].type.startsWith("float") ? 255 : 1;
  for (const oe of s)
    for (let le = 0; le < oe.count; le++) {
      const te = [];
      let ue;
      for (const [u, h] of oe.properties.entries()) {
        if (h.kind === "scalar") {
          te[u] = O(h.type);
          continue;
        }
        const p = O(h.countType);
        if (!Number.isSafeInteger(p) || p < 0 || p > 1e6)
          throw Tt(g("a list has an invalid length"));
        const f = [];
        for (let M = 0; M < p; M++)
          f.push(O(h.itemType));
        oe === a && u === R && (ue = f);
      }
      if (oe === i)
        ee.set([te[l], te[b], te[w]], 3 * le), $ >= 0 && E >= 0 && y >= 0 && (W[0] += te[$] * Y, W[1] += te[E] * Y, W[2] += te[y] * Y, K++);
      else if (oe === a && ue) {
        if (ue.some((u) => !Number.isInteger(u) || u < 0 || u >= i.count))
          throw new Error(g("The PLY file has a face that references a missing vertex."));
        for (let u = 1; u + 1 < ue.length; u++)
          for (const h of [ue[0], ue[u], ue[u + 1]])
            X.push(ee[3 * h], ee[3 * h + 1], ee[3 * h + 2]);
        if (X.length > Gn)
          throw new Error(g`The ${"PLY"} file has invalid or excessive triangle data.`);
      }
    }
  return ri([{ name: "", positions: X, indices: [], ...K ? { color: ni(W[0] / K, W[1] / K, W[2] / K) } : {} }], "PLY");
}
const Wd = { micron: 1e-3, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1e3 }, Vn = `(?:[^<>"']|"[^"<]*"|'[^'<]*')*`;
function mt(e, t) {
  for (const n of e.matchAll(/(?:^|\s)([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    if (n[1] === t)
      return n[2] ?? n[3];
}
const Xd = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function as(e) {
  if (e === void 0)
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length !== 12 || t.some((n) => !Number.isFinite(n)))
    throw new Error(g("The 3MF file has an invalid transform."));
  return [t[0], t[3], t[6], t[9], t[1], t[4], t[7], t[10], t[2], t[5], t[8], t[11]];
}
function Zd(e, t) {
  const n = new Array(12).fill(0);
  for (let o = 0; o < 3; o++) {
    for (let r = 0; r < 3; r++)
      n[o * 4 + r] = e[o * 4] * t[r] + e[o * 4 + 1] * t[4 + r] + e[o * 4 + 2] * t[8 + r];
    n[o * 4 + 3] = e[o * 4] * t[3] + e[o * 4 + 1] * t[7] + e[o * 4 + 2] * t[11] + e[o * 4 + 3];
  }
  return n;
}
const Ca = (e) => e[0] * (e[5] * e[10] - e[6] * e[9]) - e[1] * (e[4] * e[10] - e[6] * e[8]) + e[2] * (e[4] * e[9] - e[5] * e[8]), Hd = (e) => e && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e) ? e.slice(0, 7).toLowerCase() : void 0;
function Qd(e) {
  oi(e, "3MF");
  let t;
  try {
    t = lc(e);
  } catch {
    throw new Error(g("The 3MF file is not a readable ZIP archive."));
  }
  const n = (y) => `/${y.replace(/^\/+/, "")}`.toLowerCase(), o = new Map(Object.keys(t).map((y) => [n(y), y])), r = (y) => {
    const R = o.get(n(y));
    return R === void 0 ? void 0 : new TextDecoder().decode(t[R]);
  };
  let s;
  const i = r("_rels/.rels");
  if (i)
    for (const y of i.matchAll(/<Relationship\b([^>]*)\/?>/gi)) {
      const R = mt(y[1], "Target");
      if (R && /3dmodel$/.test(mt(y[1], "Type") ?? "") && o.has(n(R))) {
        s = R;
        break;
      }
    }
  if (s ?? (s = o.has(n("3D/3dmodel.model")) ? "3D/3dmodel.model" : void 0), !s || r(s) === void 0)
    throw new Error(g("The 3MF file has no 3D model part."));
  const a = /* @__PURE__ */ new Map(), c = (y) => {
    const R = a.get(n(y));
    if (R)
      return R;
    const N = r(y);
    if (N === void 0)
      throw new Error(g`The 3MF file is missing the model part ${y}.`);
    const A = new RegExp(`<model\\b(${Vn})>`, "i").exec(N)?.[1] ?? "", P = Wd[mt(A, "unit") ?? "millimeter"];
    if (P === void 0)
      throw new Error(g("The 3MF file uses an unsupported unit."));
    const L = [...A.matchAll(/(?:^|\s)xmlns:([A-Za-z_][\w.-]*)\s*=\s*"([^"]*)"/g)].find((K) => K[2] === "http://schemas.microsoft.com/3dmanufacturing/production/2015/06")?.[1], S = /* @__PURE__ */ new Map();
    for (const K of N.matchAll(new RegExp(`<(?:[\\w]+:)?(basematerials|colorgroup)\\b(${Vn})>([\\s\\S]*?)</(?:[\\w]+:)?\\1\\s*>`, "gi"))) {
      const Y = mt(K[2], "id");
      Y && S.set(Y, [...K[3].matchAll(new RegExp(`<(?:[\\w]+:)?(?:base|color)\\b(${Vn})/?>`, "gi"))].map((oe) => Hd(mt(oe[1], "displaycolor") ?? mt(oe[1], "color")) ?? ""));
    }
    const O = (K, Y) => K === void 0 ? void 0 : S.get(K)?.[Number(Y ?? 0)] || void 0, X = /* @__PURE__ */ new Map();
    for (const K of N.matchAll(new RegExp(`<object\\b(${Vn})>([\\s\\S]*?)</object\\s*>`, "gi"))) {
      const Y = mt(K[1], "id");
      if (!Y)
        continue;
      const oe = { name: mt(K[1], "name") !== void 0 ? Xd(mt(K[1], "name")) : void 0, color: O(mt(K[1], "pid"), mt(K[1], "pindex")) }, le = /<mesh\b[^>]*>([\s\S]*?)<\/mesh\s*>/i.exec(K[2])?.[1];
      if (le !== void 0) {
        const te = [];
        for (const h of le.matchAll(/<vertex\b([^>]*)\/?\s*>/gi))
          te.push(...["x", "y", "z"].map((p) => Number(mt(h[1], p))));
        if (te.some((h) => !Number.isFinite(h)))
          throw new Error(g("The 3MF file has invalid vertex coordinates."));
        const ue = [], u = [];
        for (const h of le.matchAll(/<triangle\b([^>]*)\/?\s*>/gi)) {
          const p = ["v1", "v2", "v3"].map((f) => Number(mt(h[1], f)));
          if (p.some((f) => !Number.isInteger(f) || f < 0 || f >= te.length / 3))
            throw new Error(g("The 3MF file has a triangle that references a missing vertex."));
          if (ue.push(p), u.push(O(mt(h[1], "pid") ?? mt(K[1], "pid"), mt(h[1], "p1"))), ue.length * 9 > Gn)
            throw new Error(g`The ${"3MF"} file has invalid or excessive triangle data.`);
        }
        oe.mesh = { vertices: te, triangles: ue, colors: u };
      } else {
        const te = /<components\b[^>]*>([\s\S]*?)<\/components\s*>/i.exec(K[2])?.[1] ?? "";
        oe.components = [...te.matchAll(new RegExp(`<component\\b(${Vn})>`, "gi"))].map((ue) => ({ objectId: mt(ue[1], "objectid") ?? "", ...L && mt(ue[1], `${L}:path`) ? { path: mt(ue[1], `${L}:path`) } : {}, transform: as(mt(ue[1], "transform")) }));
      }
      X.set(Y, oe);
    }
    const ee = new RegExp(`<build\\b${Vn}(?:/\\s*>|>([\\s\\S]*?)</build\\s*>)`, "i").exec(N), W = { unit: P, objects: X, ...ee ? { build: ee[1] ?? "" } : {}, ...L ? { pathAttribute: `${L}:path` } : {} };
    return a.set(n(y), W), W;
  }, l = c(s), b = [];
  let w = 0;
  const $ = (y, R, N, A, P) => {
    if (P > 64)
      throw new Error(g("The 3MF file nests components too deeply."));
    const L = R ? c(R) : l, S = L.objects.get(y);
    if (!S)
      throw new Error(g`The 3MF file references a missing object ${y}.`);
    if (A.color ?? (A.color = S.color), S.components) {
      for (const W of S.components)
        $(W.objectId, W.path ?? R, Zd(N, W.transform), A, P + 1);
      return;
    }
    const O = S.mesh, X = Ca(N) < 0, ee = l.unit;
    if (Ca(N) === 0)
      throw new Error(g("The 3MF file has an invalid transform."));
    if (A.color ?? (A.color = O.colors.find(Boolean)), w += O.triangles.length, w * 9 > Gn)
      throw new Error(g`The ${"3MF"} file has invalid or excessive triangle data.`);
    for (const [W, K, Y] of O.triangles)
      for (const oe of X ? [W, Y, K] : [W, K, Y]) {
        const le = O.vertices[3 * oe], te = O.vertices[3 * oe + 1], ue = O.vertices[3 * oe + 2];
        A.positions.push((N[0] * le + N[1] * te + N[2] * ue + N[3]) * ee, (N[4] * le + N[5] * te + N[6] * ue + N[7]) * ee, (N[8] * le + N[9] * te + N[10] * ue + N[11]) * ee);
      }
  }, E = l.build !== void 0 ? [...l.build.matchAll(new RegExp(`<item\\b(${Vn})>`, "gi"))].map((y) => ({ objectId: mt(y[1], "objectid") ?? "", path: l.pathAttribute ? mt(y[1], l.pathAttribute) : void 0, transform: as(mt(y[1], "transform")) })) : [...l.objects.keys()].map((y) => ({ objectId: y, path: void 0, transform: as(void 0) }));
  for (const y of E) {
    const N = { name: (y.path ? c(y.path) : l).objects.get(y.objectId)?.name?.trim() || g`Object ${y.objectId}`, positions: [], indices: [], ...y.path ? {} : { objectId: y.objectId } };
    $(y.objectId, y.path, y.transform, N, 0), b.push(N);
  }
  return ri(b, "3MF");
}
const pt = 1e-3, eh = 1e-3, or = 1e-6, cs = 1e-9, ls = 1e-12, th = 1e-6, us = 1e-9, _t = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), lo = (e, t) => {
  const o = e.trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || t;
  return /^[a-zA-Z_]/.test(o) ? o : `_${o}`;
}, dt = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : e;
  return Number(t.toFixed(9)).toString();
}, Jn = (e) => `${dt(e[0])} ${dt(e[1])} ${dt(e[2])}`;
function nh(e) {
  const t = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());
  return t ? `${dt(parseInt(t[1], 16) / 255)} ${dt(parseInt(t[2], 16) / 255)} ${dt(parseInt(t[3], 16) / 255)} 1` : "0.8 0.8 0.8 1";
}
function rh(e, t) {
  const n = e.indices.length / 3, o = new Uint8Array(84 + n * 50), r = new DataView(o.buffer);
  o.set(new TextEncoder().encode("CrispCAD URDF | metres")), r.setUint32(80, n, !0);
  const s = e.positions, i = e.indices, a = t[0], c = t[1], l = t[2];
  let b = 84;
  for (let w = 0; w < i.length; w += 3) {
    const $ = i[w] * 3, E = i[w + 1] * 3, y = i[w + 2] * 3, R = s[$] * pt - a, N = s[$ + 1] * pt - c, A = s[$ + 2] * pt - l, P = s[E] * pt - a, L = s[E + 1] * pt - c, S = s[E + 2] * pt - l, O = s[y] * pt - a, X = s[y + 1] * pt - c, ee = s[y + 2] * pt - l, W = P - R, K = L - N, Y = S - A, oe = O - R, le = X - N, te = ee - A, ue = K * te - Y * le, u = Y * oe - W * te, h = W * le - K * oe, p = Math.hypot(ue, u, h) || 1;
    r.setFloat32(b, ue / p, !0), r.setFloat32(b + 4, u / p, !0), r.setFloat32(b + 8, h / p, !0), r.setFloat32(b + 12, R, !0), r.setFloat32(b + 16, N, !0), r.setFloat32(b + 20, A, !0), r.setFloat32(b + 24, P, !0), r.setFloat32(b + 28, L, !0), r.setFloat32(b + 32, S, !0), r.setFloat32(b + 36, O, !0), r.setFloat32(b + 40, X, !0), r.setFloat32(b + 44, ee, !0), b += 50;
  }
  return o;
}
const oh = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
};
function sh(e, t, n = {}) {
  const o = t.filter((u) => !u.reference && !u.hole && u.indices.length > 0);
  if (!o.length)
    throw new Error(g("The design has no solid triangles to export"));
  const r = lo(n.name ?? e.title ?? "robot", "robot"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = sn().densityKgM3, a = /* @__PURE__ */ new Set(["world"]), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const u of o) {
    l.set(u.id, u);
    const h = lo(u.name || u.id, "link");
    let p = h, f = 2;
    for (; a.has(p); )
      p = `${h}_${f++}`;
    a.add(p), c.set(u.id, p);
  }
  const b = (e.joints ?? []).filter((u) => l.has(u.bodyA) && l.has(u.bodyB)), w = /* @__PURE__ */ new Map();
  for (const u of o)
    w.set(u.id, []);
  for (const u of b)
    w.get(u.bodyA).push({ joint: u, other: u.bodyB, reversed: !1 }), w.get(u.bodyB).push({ joint: u, other: u.bodyA, reversed: !0 });
  const $ = [...o].sort((u, h) => {
    const p = e.nodes[u.id]?.physics?.motion === "static" ? 0 : 1, f = e.nodes[h.id]?.physics?.motion === "static" ? 0 : 1;
    return p - f;
  }).map((u) => u.id), E = /* @__PURE__ */ new Set(), y = [], R = [], N = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map(), P = (u, h) => {
    const p = e.nodes[u.bodyA], f = e.nodes[u.bodyB], M = h ? f : p, T = h ? u.anchorB : u.anchorA, D = h ? u.axisB : u.axisA, G = M ? Ln(T, M.transform) : T, B = M ? Ht(D, M.transform.rotation) : D, Z = oh(h ? [-B[0], -B[1], -B[2]] : B);
    return {
      anchorM: [G[0] * pt, G[1] * pt, G[2] * pt],
      axisWorld: Z
    };
  };
  for (const u of $) {
    if (E.has(u))
      continue;
    E.add(u), y.push(u), A.set(u, [0, 0, 0]);
    const h = [u];
    for (; h.length; ) {
      const p = h.shift();
      for (const f of w.get(p) ?? []) {
        if (E.has(f.other))
          continue;
        E.add(f.other), N.add(f.joint.id);
        const { anchorM: M, axisWorld: T } = P(f.joint, f.reversed);
        A.set(f.other, M), R.push({
          joint: f.joint,
          parentId: p,
          childId: f.other,
          reversed: f.reversed,
          anchorM: M,
          axisWorld: T
        }), h.push(f.other);
      }
    }
  }
  const L = b.filter((u) => !N.has(u.id)).map((u) => u.id), S = Ys(o), O = new Map(S.map((u) => [u.id, u])), X = {}, ee = [], W = ['<?xml version="1.0" encoding="UTF-8"?>'];
  if (n.credits?.length)
    for (const u of n.credits)
      W.push(`<!-- ${u.replace(/--/g, "- -")} -->`);
  L.length && W.push(`<!-- Note: URDF is a kinematic tree; closed-loop joints omitted: ${L.map((u) => u.replace(/--/g, "- -")).join(", ")} -->`), W.push(`<robot name="${_t(r)}">`);
  const K = y.length > 1;
  K && W.push('  <link name="world"/>');
  let Y = 0;
  for (const u of o) {
    const h = c.get(u.id), p = A.get(u.id) ?? [0, 0, 0], f = `${s}/${h}.stl`;
    X[f] = rh(u, p);
    const M = e.nodes[u.id], T = M?.physics?.densityKgM3 ?? i, D = M?.physics?.massOverride, G = O.get(u.id), B = G ? Gs(G, T) : null, Z = B ? Math.max(cs, Math.abs(B.massG) * eh) : cs, q = D?.massKg !== void 0 ? Math.max(cs, D.massKg) : Z;
    Y += q;
    const ne = D?.centerOfMassMm && M ? Ln(D.centerOfMassMm, M.transform) : B ? B.centroidMm : null, re = ne ? [
      ne[0] * pt - p[0],
      ne[1] * pt - p[1],
      ne[2] * pt - p[2]
    ] : [0, 0, 0];
    let H = B?.inertiaKgMm2;
    if (D?.inertiaKgMm2 && M) {
      const [$e, U, he] = D.inertiaKgMm2, ge = Ht([1, 0, 0], M.transform.rotation), pe = Ht([0, 1, 0], M.transform.rotation), we = Ht([0, 0, 1], M.transform.rotation);
      H = [0, 1, 2].map((je) => [0, 1, 2].map((Ee) => ge[je] * $e * ge[Ee] + pe[je] * U * pe[Ee] + we[je] * he * we[Ee]));
    } else if (D?.massKg !== void 0 && H && Z > 0) {
      const $e = q / Z;
      H = H.map((U) => U.map((he) => he * $e));
    }
    const se = Math.max(ls, (H?.[0]?.[0] ?? 0) * or), me = Math.max(ls, (H?.[1]?.[1] ?? 0) * or), Oe = Math.max(ls, (H?.[2]?.[2] ?? 0) * or), Ye = (H?.[0]?.[1] ?? 0) * or, F = (H?.[0]?.[2] ?? 0) * or, _ = (H?.[1]?.[2] ?? 0) * or;
    W.push(`  <link name="${_t(h)}">`), W.push("    <inertial>"), W.push(`      <origin xyz="${Jn(re)}" rpy="0 0 0"/>`), W.push(`      <mass value="${dt(q)}"/>`), W.push(`      <inertia ixx="${dt(se)}" ixy="${dt(Ye)}" ixz="${dt(F)}" iyy="${dt(me)}" iyz="${dt(_)}" izz="${dt(Oe)}"/>`), W.push("    </inertial>"), W.push("    <visual>"), W.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push(`      <geometry><mesh filename="${_t(f)}"/></geometry>`), W.push(`      <material name="${_t(h)}_mat"><color rgba="${nh(u.color)}"/></material>`), W.push("    </visual>");
    const V = M?.physics?.collisionMode ?? "compound";
    if (V === "box") {
      const $e = [
        (u.bounds.min[0] + u.bounds.max[0]) * 0.5 * pt - p[0],
        (u.bounds.min[1] + u.bounds.max[1]) * 0.5 * pt - p[1],
        (u.bounds.min[2] + u.bounds.max[2]) * 0.5 * pt - p[2]
      ], U = [
        Math.max(1e-6, (u.bounds.max[0] - u.bounds.min[0]) * pt),
        Math.max(1e-6, (u.bounds.max[1] - u.bounds.min[1]) * pt),
        Math.max(1e-6, (u.bounds.max[2] - u.bounds.min[2]) * pt)
      ];
      W.push("    <collision>"), W.push(`      <origin xyz="${Jn($e)}" rpy="0 0 0"/>`), W.push(`      <geometry><box size="${Jn(U)}"/></geometry>`), W.push("    </collision>");
    } else V !== "none" && (W.push("    <collision>"), W.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push(`      <geometry><mesh filename="${_t(f)}"/></geometry>`), W.push("    </collision>"));
    W.push("  </link>"), ee.push({ id: u.id, linkName: h, meshFile: f, massKg: q, originM: p });
  }
  const oe = /* @__PURE__ */ new Set(), le = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map();
  for (const u of R) {
    const h = lo(u.joint.id, "joint");
    let p = h, f = 2;
    for (; oe.has(p); )
      p = `${h}_${f++}`;
    oe.add(p), le.set(u.joint.id, p), te.set(u.joint.id, u.reversed);
  }
  const ue = [];
  if (K)
    for (const u of y) {
      const h = c.get(u), p = lo(`world_to_${h}`, "world_joint");
      W.push(`  <joint name="${_t(p)}" type="fixed">`), W.push('    <parent link="world"/>'), W.push(`    <child link="${_t(h)}"/>`), W.push('    <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push("  </joint>"), ue.push({ id: p, urdfName: p, type: "fixed", parent: "world", child: h });
    }
  for (const u of R) {
    const { joint: h, parentId: p, childId: f, reversed: M, anchorM: T, axisWorld: D } = u, G = c.get(p), B = c.get(f), Z = A.get(p) ?? [0, 0, 0], q = [
      T[0] - Z[0],
      T[1] - Z[1],
      T[2] - Z[2]
    ], ne = le.get(h.id);
    if (h.kind === "pivot") {
      const se = `${ne}_pivot_x`, me = `${ne}_pivot_y`;
      for (const _ of [se, me])
        W.push(`  <link name="${_t(_)}">`), W.push("    <inertial>"), W.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push(`      <mass value="${dt(th)}"/>`), W.push(`      <inertia ixx="${dt(us)}" ixy="0" ixz="0" iyy="${dt(us)}" iyz="0" izz="${dt(us)}"/>`), W.push("    </inertial>"), W.push("  </link>");
      const Oe = [
        [`${ne}_rx`, G, se, q, [1, 0, 0]],
        [`${ne}_ry`, se, me, [0, 0, 0], [0, 1, 0]],
        [`${ne}_rz`, me, B, [0, 0, 0], [0, 0, 1]]
      ], Ye = h.coneAngle !== void 0, F = Ye ? "revolute" : "continuous";
      for (const [_, V, $e, U, he] of Oe)
        W.push(`  <joint name="${_t(_)}" type="${F}">`), W.push(`    <parent link="${_t(V)}"/>`), W.push(`    <child link="${_t($e)}"/>`), W.push(`    <origin xyz="${Jn(U)}" rpy="0 0 0"/>`), W.push(`    <axis xyz="${Jn(he)}"/>`), Ye ? W.push(`    <limit lower="${dt(-h.coneAngle)}" upper="${dt(h.coneAngle)}" effort="10" velocity="6"/>`) : W.push('    <limit effort="10" velocity="6"/>'), W.push("  </joint>");
      ue.push({ id: h.id, urdfName: ne, type: "pivot-3dof", parent: G, child: B });
      continue;
    }
    const re = h.limits ? M ? [-h.limits[1], -h.limits[0]] : h.limits : void 0;
    let H;
    if (h.kind === "fixed" ? H = "fixed" : h.kind === "slider" ? H = "prismatic" : H = re ? "revolute" : "continuous", W.push(`  <joint name="${_t(ne)}" type="${H}">`), W.push(`    <parent link="${_t(G)}"/>`), W.push(`    <child link="${_t(B)}"/>`), W.push(`    <origin xyz="${Jn(q)}" rpy="0 0 0"/>`), H !== "fixed" && W.push(`    <axis xyz="${Jn(D)}"/>`), H === "revolute" && re)
      W.push(`    <limit lower="${dt(re[0])}" upper="${dt(re[1])}" effort="10" velocity="6"/>`);
    else if (H === "continuous")
      W.push('    <limit effort="10" velocity="6"/>');
    else if (H === "prismatic") {
      const se = (re ? re[0] : -1e3) * pt, me = (re ? re[1] : 1e3) * pt;
      W.push(`    <limit lower="${dt(se)}" upper="${dt(me)}" effort="50" velocity="1"/>`);
    }
    if (h.gearMesh && le.has(h.gearMesh.joint)) {
      const se = le.get(h.gearMesh.joint), me = M !== !!te.get(h.gearMesh.joint) ? -1 : 1, Oe = h.gearMesh.ratio * me;
      W.push(`    <mimic joint="${_t(se)}" multiplier="${dt(Oe)}" offset="0"/>`);
    }
    W.push("  </joint>"), ue.push({ id: h.id, urdfName: ne, type: H, parent: G, child: B });
  }
  return W.push("</robot>"), {
    urdf: `${W.join(`
`)}
`,
    meshes: X,
    report: {
      robotName: r,
      links: ee,
      joints: ue,
      omittedLoopJoints: L,
      totalMassKg: Y
    }
  };
}
function Am(e, t, n = {}) {
  const { urdf: o, meshes: r, report: s } = sh(e, t, n), i = {
    [`${s.robotName}.urdf`]: Qt(o),
    ...r
  }, a = yr(i);
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(g("The URDF archive exceeds 64 MiB; no export was delivered."));
  return { bytes: a, report: s };
}
const gt = 1e-3, ih = 1e-3, sr = 1e-6, fs = 1e-9, ds = 1e-12;
function Ze(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Ir(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function Ia(e, t) {
  let n = e, o = 2;
  for (; t.has(n); )
    n = `${e}_${o++}`;
  return t.add(n), n;
}
function Ot(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Nn(e) {
  return e.map(Ot).join(" ");
}
function ah(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16), o = (n >> 16 & 255) / 255, r = (n >> 8 & 255) / 255, s = (n & 255) / 255;
  return `${Ot(o)} ${Ot(r)} ${Ot(s)} 1`;
}
function ch(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function lh(e, t) {
  const { positions: n, indices: o } = e, r = Math.floor(o.length / 3), s = new ArrayBuffer(84 + r * 50), i = new DataView(s), a = new TextEncoder().encode(`CrispCAD MJCF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(s, 0, a.length).set(a), i.setUint32(80, r, !0);
  let c = 84;
  for (let l = 0; l < o.length; l += 3) {
    const b = o[l] * 3, w = o[l + 1] * 3, $ = o[l + 2] * 3, E = n[b] * gt - t[0], y = n[b + 1] * gt - t[1], R = n[b + 2] * gt - t[2], N = n[w] * gt - t[0], A = n[w + 1] * gt - t[1], P = n[w + 2] * gt - t[2], L = n[$] * gt - t[0], S = n[$ + 1] * gt - t[1], O = n[$ + 2] * gt - t[2], X = N - E, ee = A - y, W = P - R, K = L - E, Y = S - y, oe = O - R;
    let le = ee * oe - W * Y, te = W * K - X * oe, ue = X * Y - ee * K;
    const u = Math.hypot(le, te, ue);
    u > 0 ? (le /= u, te /= u, ue /= u) : (le = 0, te = 0, ue = 0), i.setFloat32(c, le, !0), c += 4, i.setFloat32(c, te, !0), c += 4, i.setFloat32(c, ue, !0), c += 4, i.setFloat32(c, E, !0), c += 4, i.setFloat32(c, y, !0), c += 4, i.setFloat32(c, R, !0), c += 4, i.setFloat32(c, N, !0), c += 4, i.setFloat32(c, A, !0), c += 4, i.setFloat32(c, P, !0), c += 4, i.setFloat32(c, L, !0), c += 4, i.setFloat32(c, S, !0), c += 4, i.setFloat32(c, O, !0), c += 4, i.setUint16(c, 0, !0), c += 2;
  }
  return new Uint8Array(s);
}
function uh(e, t, n = {}) {
  const o = t.filter((D) => !D.reference && !D.hole && D.indices.length > 0);
  if (!o.length)
    throw new Error(g("There are no solid bodies to export"));
  const r = Ir(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = Bu(e), a = new Map(o.map((D) => [D.id, D])), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  for (const D of o)
    l.set(D.id, Ia(Ir(D.name, `body_${D.id.slice(0, 6)}`), c));
  const b = (e.joints ?? []).filter((D) => a.has(D.bodyA) && a.has(D.bodyB)), w = /* @__PURE__ */ new Map();
  for (const D of o)
    w.set(D.id, []);
  for (const D of b)
    w.get(D.bodyA).push(D), w.get(D.bodyB).push(D);
  const $ = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Set(), R = [], N = [], A = (D) => e.nodes[D]?.physics?.motion === "static", P = [...o.map((D) => D.id)].sort((D, G) => Number(A(G)) - Number(A(D))), L = (D, G) => {
    const B = G ? D.bodyB : D.bodyA, Z = e.nodes[B], q = G ? D.anchorB : D.anchorA, ne = G ? D.axisB : D.axisA, re = Z ? Ln(q, Z.transform) : q, H = Z ? Ht(ne, Z.transform.rotation) : ne, se = ch(G ? [-H[0], -H[1], -H[2]] : H);
    return {
      anchorWorldM: [re[0] * gt, re[1] * gt, re[2] * gt],
      axisWorld: se
    };
  };
  for (const D of P) {
    if ($.has(D))
      continue;
    $.add(D), N.push(D);
    const G = [D];
    for (; G.length; ) {
      const B = G.shift();
      for (const Z of w.get(B) ?? []) {
        if (y.has(Z.id))
          continue;
        const q = Z.bodyA === B ? Z.bodyB : Z.bodyA;
        if ($.has(q))
          continue;
        $.add(q), y.add(Z.id);
        const ne = Z.bodyB === B, { anchorWorldM: re, axisWorld: H } = L(Z, ne), se = E.get(B) ?? [];
        se.push({ joint: Z, parentId: B, childId: q, flipped: ne, anchorWorldM: re, axisWorld: H }), E.set(B, se), G.push(q);
      }
    }
  }
  for (const D of b)
    y.has(D.id) || R.push(D);
  const S = /* @__PURE__ */ new Map();
  for (const D of N) {
    S.set(D, [0, 0, 0]);
    const G = [D];
    for (; G.length; ) {
      const B = G.pop();
      for (const Z of E.get(B) ?? [])
        S.set(Z.childId, Z.anchorWorldM), G.push(Z.childId);
    }
  }
  const O = Ys(o), X = new Map(O.map((D) => [D.id, D])), ee = sn().densityKgM3, W = {}, K = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Map(), oe = [];
  let le = 0;
  const te = ['<?xml version="1.0" encoding="utf-8"?>'];
  te.push("<!-- Generated by CrispCAD (MJCF / MuJoCo XML) -->");
  for (const D of n.credits ?? [])
    te.push(`<!-- ${D.replace(/--/g, "- -")} -->`);
  te.push(`<mujoco model="${Ze(r)}">`), te.push(`  <compiler angle="radian" meshdir="${Ze(s)}" autolimits="true"/>`), te.push(`  <option gravity="${Nn(i.gravity)}" timestep="0.005"/>`), te.push("  <asset>");
  for (const D of o) {
    const G = l.get(D.id), B = S.get(D.id) ?? [0, 0, 0], Z = `${G}.stl`;
    W[`${s}/${Z}`] = lh(D, B), te.push(`    <mesh name="${Ze(G)}_mesh" file="${Ze(Z)}"/>`);
  }
  te.push("  </asset>");
  const ue = (D, G, B, Z) => {
    const q = a.get(D), ne = e.nodes[D], re = l.get(D), H = S.get(D) ?? [0, 0, 0], se = [
      H[0] - G[0],
      H[1] - G[1],
      H[2] - G[2]
    ];
    if (te.push(`${Z}<body name="${Ze(re)}" pos="${Nn(se)}">`), !B)
      A(D) || te.push(`${Z}  <freejoint name="${Ze(re)}_free"/>`);
    else if (B.joint.kind !== "fixed") {
      const Re = B.joint, We = Ia(Ir(Re.control?.port ? `joint_${Re.control.port}` : `${Re.kind}_${re}`, `joint_${Re.id.slice(0, 6)}`), K);
      Y.set(Re.id, We);
      const $t = Re.kind === "hinge" ? "hinge" : Re.kind === "slider" ? "slide" : "ball", xt = [`name="${Ze(We)}"`, `type="${$t}"`, 'pos="0 0 0"'];
      if ($t !== "ball" && xt.push(`axis="${Nn(B.axisWorld)}"`), Re.limits && (Re.kind === "hinge" || Re.kind === "slider")) {
        const ot = Re.kind === "slider" ? gt : 1, [en, tn] = B.flipped ? [-Re.limits[1] * ot, -Re.limits[0] * ot] : [Re.limits[0] * ot, Re.limits[1] * ot];
        xt.push('limited="true"', `range="${Ot(en)} ${Ot(tn)}"`);
      } else Re.kind === "pivot" && Re.coneAngle !== void 0 && xt.push('limited="true"', `range="0 ${Ot(Re.coneAngle)}"`);
      if (Re.spring && (Re.spring.stiffness > 0 && xt.push(`stiffness="${Ot(Re.spring.stiffness)}"`), Re.spring.damping > 0 && xt.push(`damping="${Ot(Re.spring.damping)}"`), Re.spring.rest !== void 0)) {
        const ot = (Re.kind === "slider" ? Re.spring.rest * gt : Re.spring.rest) * (B.flipped ? -1 : 1);
        xt.push(`springref="${Ot(ot)}"`);
      }
      if (te.push(`${Z}  <joint ${xt.join(" ")}/>`), Re.drive) {
        const ot = Ot(Re.drive.maxEffort);
        Re.drive.mode === "position" ? oe.push(`    <position name="${Ze(We)}_act" joint="${Ze(We)}" kp="20" forcerange="-${ot} ${ot}"/>`) : Re.drive.mode === "velocity" ? oe.push(`    <velocity name="${Ze(We)}_act" joint="${Ze(We)}" kv="5" forcerange="-${ot} ${ot}"/>`) : oe.push(`    <motor name="${Ze(We)}_act" joint="${Ze(We)}" ctrlrange="-${ot} ${ot}" forcerange="-${ot} ${ot}"/>`);
      } else if (Re.control?.port) {
        const ot = Re.kind === "slider" ? "10" : "1";
        oe.push(`    <velocity name="${Ze(We)}_motor" joint="${Ze(We)}" kv="5" forcerange="-${ot} ${ot}"/>`);
      }
    }
    const me = ne?.physics?.densityKgM3 ?? ee, Oe = ne?.physics?.massOverride, Ye = X.get(D), F = Ye ? Gs(Ye, me) : null, _ = F ? Math.max(fs, Math.abs(F.massG) * ih) : fs, V = Oe?.massKg !== void 0 ? Math.max(fs, Oe.massKg) : _;
    le += V;
    const $e = Oe?.centerOfMassMm && ne ? Ln(Oe.centerOfMassMm, ne.transform) : F ? F.centroidMm : null, U = $e ? [$e[0] * gt - H[0], $e[1] * gt - H[1], $e[2] * gt - H[2]] : [0, 0, 0];
    let he = F?.inertiaKgMm2;
    if (Oe?.inertiaKgMm2 && ne) {
      const [Re, We, $t] = Oe.inertiaKgMm2, xt = Ht([1, 0, 0], ne.transform.rotation), ot = Ht([0, 1, 0], ne.transform.rotation), en = Ht([0, 0, 1], ne.transform.rotation);
      he = [0, 1, 2].map((tn) => [0, 1, 2].map((An) => xt[tn] * Re * xt[An] + ot[tn] * We * ot[An] + en[tn] * $t * en[An]));
    } else if (Oe?.massKg !== void 0 && he && _ > 0) {
      const Re = V / _;
      he = he.map((We) => We.map(($t) => $t * Re));
    }
    const ge = Math.max(ds, (he?.[0]?.[0] ?? 0) * sr), pe = Math.max(ds, (he?.[1]?.[1] ?? 0) * sr), we = Math.max(ds, (he?.[2]?.[2] ?? 0) * sr), je = (he?.[0]?.[1] ?? 0) * sr, Ee = (he?.[0]?.[2] ?? 0) * sr, Te = (he?.[1]?.[2] ?? 0) * sr;
    te.push(`${Z}  <inertial pos="${Nn(U)}" mass="${Ot(V)}" fullinertia="${Nn([ge, pe, we, je, Ee, Te])}"/>`);
    const ze = ne?.physics?.collisionMode ?? "compound", qe = ne?.physics?.friction ?? sn().friction, Qe = ah(q.color);
    if (ze === "none")
      te.push(`${Z}  <geom name="${Ze(re)}_visual" type="mesh" mesh="${Ze(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
    else if (ze === "box") {
      te.push(`${Z}  <geom name="${Ze(re)}_visual" type="mesh" mesh="${Ze(re)}_mesh" rgba="${Qe}" contype="0" conaffinity="0"/>`);
      const Re = [
        (q.bounds.min[0] + q.bounds.max[0]) * 0.5 * gt - H[0],
        (q.bounds.min[1] + q.bounds.max[1]) * 0.5 * gt - H[1],
        (q.bounds.min[2] + q.bounds.max[2]) * 0.5 * gt - H[2]
      ], We = [
        Math.max(1e-5, (q.bounds.max[0] - q.bounds.min[0]) * 0.5 * gt),
        Math.max(1e-5, (q.bounds.max[1] - q.bounds.min[1]) * 0.5 * gt),
        Math.max(1e-5, (q.bounds.max[2] - q.bounds.min[2]) * 0.5 * gt)
      ];
      te.push(`${Z}  <geom name="${Ze(re)}_col" type="box" pos="${Nn(Re)}" size="${Nn(We)}" friction="${Ot(qe)} 0.005 0.0001" rgba="0 0 0 0"/>`);
    } else
      te.push(`${Z}  <geom name="${Ze(re)}_geom" type="mesh" mesh="${Ze(re)}_mesh" rgba="${Qe}" friction="${Ot(qe)} 0.005 0.0001"/>`);
    for (const Re of E.get(D) ?? [])
      ue(Re.childId, H, Re, `${Z}  `);
    te.push(`${Z}</body>`);
  };
  te.push("  <worldbody>"), i.ground !== !1 && te.push(`    <geom name="ground" type="plane" pos="0 0 0" size="2 2 0.01" friction="${Ot(i.groundFriction)} 0.005 0.0001" rgba="0.85 0.87 0.9 1"/>`);
  for (const D of N)
    ue(D, [0, 0, 0], void 0, "    ");
  te.push("  </worldbody>");
  const u = /* @__PURE__ */ new Set(), h = [], p = (D, G) => {
    if (D === G || !l.has(D) || !l.has(G))
      return;
    const B = D < G ? `${D}\0${G}` : `${G}\0${D}`;
    u.has(B) || (u.add(B), h.push(`    <exclude body1="${Ze(l.get(D))}" body2="${Ze(l.get(G))}"/>`));
  };
  for (const [D, G] of i.collisionExclusions ?? [])
    p(D, G);
  for (const D of b)
    (D.collideConnected === !1 || i.ignoreJointedCollisions === !0 && D.collideConnected !== !0) && p(D.bodyA, D.bodyB);
  h.length && (te.push("  <contact>"), te.push(...h), te.push("  </contact>"));
  const f = [], M = [], T = [];
  for (const D of R) {
    const G = l.get(D.bodyA), B = l.get(D.bodyB), Z = `loop_${Ir(D.id, "joint")}`;
    if (M.push(D.id), D.kind === "fixed")
      f.push(`    <weld name="${Ze(Z)}" body1="${Ze(G)}" body2="${Ze(B)}"/>`);
    else {
      const { anchorWorldM: q } = L(D, !1), ne = S.get(D.bodyA) ?? [0, 0, 0], re = [
        q[0] - ne[0],
        q[1] - ne[1],
        q[2] - ne[2]
      ];
      f.push(`    <connect name="${Ze(Z)}" body1="${Ze(G)}" body2="${Ze(B)}" anchor="${Nn(re)}"/>`);
    }
  }
  for (const D of b) {
    if (D.kind !== "hinge" || !D.gearMesh)
      continue;
    const G = Y.get(D.id), B = Y.get(D.gearMesh.joint);
    if (!G || !B)
      continue;
    const Z = `gear_${Ir(D.id, "pair")}`;
    T.push(D.id), f.push(`    <joint name="${Ze(Z)}" joint1="${Ze(B)}" joint2="${Ze(G)}" polycoef="0 ${Ot(D.gearMesh.ratio)} 0 0 0"/>`);
  }
  return f.length && (te.push("  <equality>"), te.push(...f), te.push("  </equality>")), oe.length && (te.push("  <actuator>"), te.push(...oe), te.push("  </actuator>")), te.push("</mujoco>"), {
    xml: `${te.join(`
`)}
`,
    meshes: W,
    report: {
      modelName: r,
      bodyCount: o.length,
      treeJointCount: y.size,
      loopEqualityConstraints: M,
      gearEqualityConstraints: T,
      actuatorCount: oe.length,
      contactExclusionCount: h.length,
      totalMassKg: le
    }
  };
}
function Cm(e, t, n = {}) {
  const { xml: o, meshes: r, report: s } = uh(e, t, n), i = { [`${s.modelName}.xml`]: Qt(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: yr(i, { level: 6 }), report: s };
}
const yt = 1e-3, fh = 1e-3, ir = 1e-6, hs = 1e-9, ms = 1e-12;
function Gt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ps(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function ja(e, t) {
  let n = e, o = 2;
  for (; t.has(n); )
    n = `${e}_${o++}`;
  return t.add(n), n;
}
function wt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function jr(e) {
  return e.map(wt).join(" ");
}
function dh(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16);
  return `${wt((n >> 16 & 255) / 255)} ${wt((n >> 8 & 255) / 255)} ${wt((n & 255) / 255)} 1`;
}
function hh(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function mh(e) {
  const { positions: t, indices: n } = e, o = Math.floor(n.length / 3), r = new ArrayBuffer(84 + o * 50), s = new DataView(r), i = new TextEncoder().encode(`CrispCAD SDF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(r, 0, i.length).set(i), s.setUint32(80, o, !0);
  let a = 84;
  for (let c = 0; c < n.length; c += 3) {
    const l = n[c] * 3, b = n[c + 1] * 3, w = n[c + 2] * 3, $ = t[l] * yt, E = t[l + 1] * yt, y = t[l + 2] * yt, R = t[b] * yt, N = t[b + 1] * yt, A = t[b + 2] * yt, P = t[w] * yt, L = t[w + 1] * yt, S = t[w + 2] * yt, O = R - $, X = N - E, ee = A - y, W = P - $, K = L - E, Y = S - y;
    let oe = X * Y - ee * K, le = ee * W - O * Y, te = O * K - X * W;
    const ue = Math.hypot(oe, le, te);
    ue > 0 ? (oe /= ue, le /= ue, te /= ue) : (oe = 0, le = 0, te = 0), s.setFloat32(a, oe, !0), a += 4, s.setFloat32(a, le, !0), a += 4, s.setFloat32(a, te, !0), a += 4, s.setFloat32(a, $, !0), a += 4, s.setFloat32(a, E, !0), a += 4, s.setFloat32(a, y, !0), a += 4, s.setFloat32(a, R, !0), a += 4, s.setFloat32(a, N, !0), a += 4, s.setFloat32(a, A, !0), a += 4, s.setFloat32(a, P, !0), a += 4, s.setFloat32(a, L, !0), a += 4, s.setFloat32(a, S, !0), a += 4, s.setUint16(a, 0, !0), a += 2;
  }
  return new Uint8Array(r);
}
function ph(e, t, n = {}) {
  const o = t.filter((A) => !A.reference && !A.hole && A.indices.length > 0);
  if (!o.length)
    throw new Error(g("There are no solid bodies to export"));
  const r = ps(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = new Map(o.map((A) => [A.id, A])), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const A of o)
    c.set(A.id, ja(ps(A.name, `link_${A.id.slice(0, 6)}`), a));
  const l = Ys(o), b = new Map(l.map((A) => [A.id, A])), w = sn().densityKgM3, $ = {};
  let E = 0;
  const y = ['<?xml version="1.0" encoding="utf-8"?>'];
  y.push("<!-- Generated by CrispCAD (SDFormat 1.9) -->");
  for (const A of n.credits ?? [])
    y.push(`<!-- ${A.replace(/--/g, "- -")} -->`);
  y.push('<sdf version="1.9">'), y.push(`  <model name="${Gt(r)}">`);
  for (const A of o) {
    const P = c.get(A.id), L = e.nodes[A.id], S = `${s}/${P}.stl`;
    $[S] = mh(A);
    const O = L?.physics?.densityKgM3 ?? w, X = L?.physics?.massOverride, ee = b.get(A.id), W = ee ? Gs(ee, O) : null, K = W ? Math.max(hs, Math.abs(W.massG) * fh) : hs, Y = X?.massKg !== void 0 ? Math.max(hs, X.massKg) : K;
    E += Y;
    const oe = X?.centerOfMassMm && L ? Ln(X.centerOfMassMm, L.transform) : W ? W.centroidMm : null, le = oe ? [oe[0] * yt, oe[1] * yt, oe[2] * yt] : [0, 0, 0];
    let te = W?.inertiaKgMm2;
    if (X?.inertiaKgMm2 && L) {
      const [B, Z, q] = X.inertiaKgMm2, ne = Ht([1, 0, 0], L.transform.rotation), re = Ht([0, 1, 0], L.transform.rotation), H = Ht([0, 0, 1], L.transform.rotation);
      te = [0, 1, 2].map((se) => [0, 1, 2].map((me) => ne[se] * B * ne[me] + re[se] * Z * re[me] + H[se] * q * H[me]));
    } else if (X?.massKg !== void 0 && te && K > 0) {
      const B = Y / K;
      te = te.map((Z) => Z.map((q) => q * B));
    }
    const ue = Math.max(ms, (te?.[0]?.[0] ?? 0) * ir), u = Math.max(ms, (te?.[1]?.[1] ?? 0) * ir), h = Math.max(ms, (te?.[2]?.[2] ?? 0) * ir), p = (te?.[0]?.[1] ?? 0) * ir, f = (te?.[0]?.[2] ?? 0) * ir, M = (te?.[1]?.[2] ?? 0) * ir, T = L?.physics?.friction ?? sn().friction, D = L?.physics?.collisionMode ?? "compound", G = dh(A.color);
    if (y.push(`    <link name="${Gt(P)}">`), y.push("      <pose>0 0 0 0 0 0</pose>"), y.push("      <inertial>"), y.push(`        <pose>${jr(le)} 0 0 0</pose>`), y.push(`        <mass>${wt(Y)}</mass>`), y.push("        <inertia>"), y.push(`          <ixx>${wt(ue)}</ixx><ixy>${wt(p)}</ixy><ixz>${wt(f)}</ixz>`), y.push(`          <iyy>${wt(u)}</iyy><iyz>${wt(M)}</iyz><izz>${wt(h)}</izz>`), y.push("        </inertia>"), y.push("      </inertial>"), y.push(`      <visual name="${Gt(P)}_visual">`), y.push(`        <geometry><mesh><uri>${Gt(S)}</uri></mesh></geometry>`), y.push(`        <material><ambient>${G}</ambient><diffuse>${G}</diffuse></material>`), y.push("      </visual>"), D === "box") {
      const B = (A.bounds.min[0] + A.bounds.max[0]) * 0.5 * yt, Z = (A.bounds.min[1] + A.bounds.max[1]) * 0.5 * yt, q = (A.bounds.min[2] + A.bounds.max[2]) * 0.5 * yt, ne = Math.max(1e-6, (A.bounds.max[0] - A.bounds.min[0]) * yt), re = Math.max(1e-6, (A.bounds.max[1] - A.bounds.min[1]) * yt), H = Math.max(1e-6, (A.bounds.max[2] - A.bounds.min[2]) * yt);
      y.push(`      <collision name="${Gt(P)}_collision">`), y.push(`        <pose>${jr([B, Z, q])} 0 0 0</pose>`), y.push(`        <geometry><box><size>${jr([ne, re, H])}</size></box></geometry>`), y.push(`        <surface><friction><ode><mu>${wt(T)}</mu><mu2>${wt(T)}</mu2></ode></friction></surface>`), y.push("      </collision>");
    } else D !== "none" && (y.push(`      <collision name="${Gt(P)}_collision">`), y.push(`        <geometry><mesh><uri>${Gt(S)}</uri></mesh></geometry>`), y.push(`        <surface><friction><ode><mu>${wt(T)}</mu><mu2>${wt(T)}</mu2></ode></friction></surface>`), y.push("      </collision>"));
    y.push("    </link>"), L?.physics?.motion === "static" && (y.push(`    <joint name="${Gt(P)}_world_fixed" type="fixed">`), y.push("      <parent>world</parent>"), y.push(`      <child>${Gt(P)}</child>`), y.push("    </joint>"));
  }
  const R = (e.joints ?? []).filter((A) => i.has(A.bodyA) && i.has(A.bodyB)), N = /* @__PURE__ */ new Set();
  for (const A of R) {
    const P = c.get(A.bodyA), L = c.get(A.bodyB), S = ja(ps(A.control?.port ? `joint_${A.control.port}` : `${A.kind}_${P}_${L}`, `joint_${A.id.slice(0, 6)}`), N), O = A.kind === "hinge" ? "revolute" : A.kind === "slider" ? "prismatic" : A.kind === "pivot" ? "ball" : "fixed", X = e.nodes[A.bodyA], ee = X ? Ln(A.anchorA, X.transform) : A.anchorA, W = [ee[0] * yt, ee[1] * yt, ee[2] * yt], K = hh(X ? Ht(A.axisA, X.transform.rotation) : A.axisA);
    if (y.push(`    <joint name="${Gt(S)}" type="${O}">`), y.push(`      <pose>${jr(W)} 0 0 0</pose>`), y.push(`      <parent>${Gt(P)}</parent>`), y.push(`      <child>${Gt(L)}</child>`), O === "revolute" || O === "prismatic") {
      if (y.push("      <axis>"), y.push(`        <xyz>${jr(K)}</xyz>`), A.limits) {
        const Y = A.kind === "slider" ? yt : 1;
        y.push("        <limit>"), y.push(`          <lower>${wt(A.limits[0] * Y)}</lower>`), y.push(`          <upper>${wt(A.limits[1] * Y)}</upper>`), A.drive && y.push(`          <effort>${wt(A.drive.maxEffort)}</effort>`), y.push("        </limit>");
      }
      if (A.spring) {
        if (y.push("        <dynamics>"), A.spring.damping > 0 && y.push(`          <damping>${wt(A.spring.damping)}</damping>`), A.spring.stiffness > 0 && y.push(`          <spring_stiffness>${wt(A.spring.stiffness)}</spring_stiffness>`), A.spring.rest !== void 0) {
          const Y = A.kind === "slider" ? A.spring.rest * yt : A.spring.rest;
          y.push(`          <spring_reference>${wt(Y)}</spring_reference>`);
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
    meshes: $,
    report: {
      modelName: r,
      linkCount: o.length,
      jointCount: R.length,
      totalMassKg: E
    }
  };
}
function Im(e, t, n = {}) {
  const { sdf: o, meshes: r, report: s } = ph(e, t, n), i = { [`${s.modelName}.sdf`]: Qt(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: yr(i, { level: 6 }), report: s };
}
const pn = 1048576, jm = Object.freeze({ maxFileBytes: 16 * pn, maxProjectJsonBytes: 16 * pn, maxEntries: 4096, maxExpandedBytes: 64 * pn, maxEntryBytes: 16 * pn, maxRatio: 1e3, maxNodes: 2e3, maxStates: 5001, maxDepth: 16, maxMeshCoordinates: 75e4 }), Gc = Object.freeze({ maxFileBytes: 64 * pn, maxProjectJsonBytes: 64 * pn, maxEntries: 4096, maxExpandedBytes: 256 * pn, maxEntryBytes: 64 * pn, maxRatio: 1e3, maxNodes: 1e4, maxStates: 5001, maxDepth: 32, maxMeshCoordinates: 3e6 }), gh = ["com.layerling.project", "com.sketchforge.project"], gs = 4, Vt = (e) => !!e && typeof e == "object" && !Array.isArray(e), fn = (e, t = 512) => typeof e == "string" && e.length > 0 && e.length <= t, He = (e) => {
  throw new Jt(g`The .lyl file is malformed: ${e}.`);
}, yh = ["x", "z", "elevation", "rotation", "rotationX", "rotationZ"], bh = ["width", "depth", "height"];
function wh(e, t = Gc) {
  if (!e.byteLength)
    throw new Jt(g("The .lyl file is empty."));
  if (e.byteLength > t.maxFileBytes)
    throw new Jt(g`The .lyl file is larger than ${Math.floor(t.maxFileBytes / pn)} MiB.`);
  if (e.find((K) => K > 32) === 123)
    throw new Jt(g("This is a plain-JSON layerling prototype file (format version 0). Open it in layerling and save it again to get a current .lyl file."));
  const o = zu(e, t), r = o.get("project.json") ?? He(g("project.json is missing"));
  if (r.size > t.maxProjectJsonBytes)
    throw new Jt(g`project.json in the .lyl file is larger than ${Math.floor(t.maxProjectJsonBytes / pn)} MiB.`);
  let s;
  try {
    s = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(Gi(e, r)));
  } catch (K) {
    if (K instanceof Jt)
      throw K;
    He(g("project.json is not valid JSON"));
  }
  Vt(s) || He(g("project.json is not an object"));
  const i = s;
  if (!gh.includes(i.schema))
    throw new Jt(g`The .lyl file is not a layerling project (schema ${String(i.schema).slice(0, 60)}).`);
  const a = i.formatVersion, c = i.minimumReaderVersion ?? a;
  if ((!Number.isInteger(a) || a < 1 || !Number.isInteger(c) || c < 1) && He(g("the format version")), a > gs || c > gs)
    throw new Jt(g`The .lyl file needs a reader for format version ${Math.max(a, c)}; CrispCAD reads versions 1 to ${gs}.`);
  const l = Vt(i.metadata) ? i.metadata : {};
  i.assets !== void 0 && !Array.isArray(i.assets) && He(g("the asset list"));
  const b = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map();
  for (const K of i.assets ?? []) {
    (!Vt(K) || !fn(K.id, 200) || !fn(K.kind, 64) || !fn(K.path, 400) || !Number.isInteger(K.byteLength) || K.byteLength < 0 || typeof K.sha256 != "string" || !/^[0-9a-f]{64}$/.test(K.sha256)) && He(g("an asset record"));
    const Y = K;
    b.has(Y.id) && He(g`asset ${Y.id} is listed twice`), Y.path.startsWith("assets/") || He(g`asset ${Y.id} lies outside assets/`);
    const oe = o.get(Y.path) ?? He(g`asset ${Y.id} is missing`);
    oe.size !== Y.byteLength && He(g`asset ${Y.id} has the wrong length`), Y.kind === "attachment" && a < 3 && He(g("attachments in a package older than version 3")), b.set(Y.id, Y), w.set(Y.id, oe);
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [K, Y] of w) {
    const oe = Gi(e, Y);
    Ks(oe) !== b.get(K).sha256 && He(g`asset ${K} does not match its SHA-256`), (b.get(K).kind === "derived-mesh" || b.get(K).kind === "source") && $.set(K, oe);
  }
  const E = (K) => $.get(K) ?? He(g`asset ${K} is not geometry`);
  i.attachments !== void 0 && (Array.isArray(i.attachments) || He(g("the attachment list")), a < 3 && i.attachments.length && He(g("attachments in a package older than version 3"))), (!Array.isArray(i.states) || !i.states.length) && He(g("the state list"));
  const y = i.states;
  if (y.length > t.maxStates)
    throw new Jt(g`The .lyl file has more than ${t.maxStates} undo states.`);
  const R = /* @__PURE__ */ new Set();
  for (const K of y)
    (!Vt(K) || !fn(K.id, 200)) && He(g("a state")), R.has(K.id) && He(g("a state is listed twice")), R.add(K.id);
  let N = i.sceneStateId;
  if (N === void 0 && Vt(i.history) && Array.isArray(i.history.entries) && Number.isInteger(i.history.index)) {
    const K = i.history.entries[i.history.index];
    Vt(K) && (N = K.stateId);
  }
  N === void 0 && y.length === 1 && (N = y[0].id), (!fn(N, 200) || !R.has(N)) && He(g("the current state is missing"));
  const A = y.find((K) => K.id === N);
  if ((!Array.isArray(A.nodes) || !Array.isArray(A.rootNodeIds)) && He(g("the current state has no nodes")), A.nodes.length > t.maxNodes)
    throw new Jt(g`The .lyl file has more than ${t.maxNodes} objects.`);
  const P = /* @__PURE__ */ new Map();
  for (const K of A.nodes) {
    (!Vt(K) || !fn(K.nodeId, 1024) || !Vt(K.definition)) && He(g("an object node"));
    const Y = K, oe = Y.definition;
    P.has(Y.nodeId) && He(g`object ${String(Y.nodeId).slice(0, 80)} is listed twice`), fn(oe.kind, 64) || He(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} has no kind`);
    for (const te of yh)
      oe[te] !== void 0 && (typeof oe[te] != "number" || !Number.isFinite(oe[te]) || Math.abs(oe[te]) > 1e7) && He(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} has an invalid ${te}`);
    for (const te of bh)
      (typeof oe[te] != "number" || !Number.isFinite(oe[te]) || oe[te] < 0 || oe[te] > 1e7) && He(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} has an invalid ${te}`);
    if (Y.importedMesh !== void 0) {
      Vt(Y.importedMesh) || He(g("an imported mesh record"));
      const te = Y.importedMesh;
      for (const ue of ["meshAssetId", "sourceAssetId"])
        te[ue] !== void 0 && (!fn(te[ue], 200) || !b.has(te[ue])) && He(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} refers to a missing asset`);
    }
    const le = Y.groupedShapeNodeIds ?? [];
    (!Array.isArray(le) || le.some((te) => !fn(te, 1024))) && He(g("a group member list")), P.set(Y.nodeId, { nodeId: Y.nodeId, objectType: typeof Y.objectType == "string" ? Y.objectType : "native", definition: oe, ...Y.importedMesh ? { importedMesh: Y.importedMesh } : {}, children: le, raw: Y });
  }
  const L = A.rootNodeIds;
  L.some((K) => typeof K != "string" || !P.has(K)) && He(g("a top-level object is missing")), new Set(L).size !== L.length && He(g("a top-level object is listed twice"));
  const S = /* @__PURE__ */ new Map();
  for (const K of P.values())
    for (const Y of K.children)
      P.has(Y) || He(g`group ${String(K.definition.name ?? K.nodeId).slice(0, 80)} has a missing member`), (S.has(Y) || L.includes(Y)) && He(g("an object belongs to two groups")), S.set(Y, K.nodeId);
  const O = (K) => {
    let Y = 0;
    for (let oe = K; oe !== void 0 && !(++Y > t.maxDepth + 1); oe = S.get(oe))
      ;
    return Y;
  };
  for (const K of P.keys())
    if (O(K) > t.maxDepth)
      throw new Jt(g`Groups in the .lyl file nest deeper than ${t.maxDepth} levels (or form a cycle).`);
  const X = /* @__PURE__ */ new Set(), ee = (K) => {
    if (!X.has(K)) {
      X.add(K);
      for (const Y of P.get(K).children)
        ee(Y);
    }
  };
  L.forEach((K) => ee(K));
  for (const K of P.keys())
    X.has(K) || He(g("an object belongs to no group and is not top-level"));
  const W = (K) => Array.isArray(K) ? K : [];
  return {
    name: fn(l.projectName, 200) ? l.projectName : "",
    formatVersion: a,
    schema: i.schema,
    ...typeof i.createdWithVersion == "string" ? { createdWithVersion: i.createdWithVersion.slice(0, 40) } : {},
    ...typeof l.units == "string" ? { units: l.units } : {},
    roots: L,
    nodes: P,
    assets: b,
    groups: W(i.groups).filter(Vt),
    features: W(i.features).filter(Vt),
    sketches: W(i.sketches).length,
    exactCad: W(i.exactCad).length,
    attachments: W(i.attachments).length,
    states: y.length,
    workplanes: W(i.workplanes).filter((K) => Vt(K) && K.kind !== "base").length,
    editor: Vt(i.editor) ? i.editor : void 0,
    thumbnail: o.has("thumbnail.png"),
    asset: E
  };
}
const Wc = [1, 0, 0, 0, 1, 0, 0, 0, 1], pr = (e, t) => {
  const n = new Array(9).fill(0);
  for (let o = 0; o < 3; o++)
    for (let r = 0; r < 3; r++)
      for (let s = 0; s < 3; s++)
        n[o * 3 + r] += e[o * 3 + s] * t[s * 3 + r];
  return n;
}, Co = (e, t) => [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]], Xc = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Zc = (e) => [e[0], e[3], e[6], e[1], e[4], e[7], e[2], e[5], e[8]];
function ys(e, t) {
  const n = t * Math.PI / 180, o = Math.cos(n), r = Math.sin(n);
  return e === "x" ? [1, 0, 0, 0, o, -r, 0, r, o] : e === "y" ? [o, 0, r, 0, 1, 0, -r, 0, o] : [o, -r, 0, r, o, 0, 0, 0, 1];
}
const Bs = [1, 0, 0, 0, 0, -1, 0, 1, 0], xh = (e) => Co(Bs, e), Yn = (e) => Math.abs(e) < 1e-9 ? 0 : Number(e.toFixed(9)), Mh = { origin: [0, 0, 0], R: Wc, scale: [1, 1, 1] }, nt = (e, t, n = 0) => typeof e[t] == "number" && Number.isFinite(e[t]) ? e[t] : n, $h = (e) => typeof e.color == "string" && /^#[0-9a-fA-F]{6}$/.test(e.color) ? e.color.toLowerCase() : "#9aa7b4", kh = (e, t) => (typeof e.name == "string" && e.name.trim() ? e.name.trim() : t).replace(/[\u0000-\u001f]/g, " ").slice(0, 150), vh = /* @__PURE__ */ new Set(["id", "name", "kind", "color", "x", "z", "elevation", "size", "width", "depth", "height", "rotation", "rotationX", "rotationZ", "locked", "hidden", "hole", "steps", "segments", "transparent"]), Hc = (e) => e == null || e === !1 || e === 0 || e === "" || Array.isArray(e) && !e.length || typeof e == "object" && e !== null && !Array.isArray(e) && !Object.keys(e).length, Wt = (e, t) => {
  const n = uc(e);
  return fc({ ...n, values: { ...n.values, ...t } });
}, xn = 32, Sh = {
  box: { keys: ["radius"], build: (e, t, n, o) => ({ node: { kind: "box", size: [t, o, n] } }) },
  cylinder: { keys: [], build: (e, t, n, o, r) => Math.abs(t - o) < 1e-9 ? { node: { kind: "cylinder", radius: t / 2, height: n, segments: 64 } } : r(Wt("ellipse", { width: t, depth: o, height: n, segments: xn })) },
  ellipse: { keys: [], build: (e, t, n, o, r) => r(Wt("ellipse", { width: t, depth: o, height: n, segments: xn })) },
  sphere: { keys: [], build: (e, t, n, o) => ({ node: { kind: "sphere", radius: t / 2, segments: 48 }, scale: [1, o / t, n / t] }) },
  cone: { keys: ["topRadius", "baseRadius"], build: (e, t, n, o, r) => {
    const s = nt(e, "baseRadius", t / 2), i = s > 0 ? nt(e, "topRadius", 0) / s * t / 2 : 0, a = i > 1e-9 ? r(Wt("frustum", { bottomDiameter: t, topDiameter: 2 * i, height: n, segments: xn })) : r(Wt("cone", { diameter: t, height: n, segments: xn }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  halfSphere: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Wt("hemisphere", { radius: t / 2, profileSegments: 16, segments: xn }));
    return s && { ...s, scale: [1, o / t, n / (t / 2)] };
  } },
  paraboloid: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Wt("paraboloid", { diameter: t, height: n, profileSegments: 16, segments: xn }));
    return s && { ...s, scale: [1, o / t, 1] };
  } },
  torus: { keys: ["torusTubeRatio"], build: (e, t, n, o, r) => {
    const s = n / 2, i = t / 2 - s;
    if (!(i > s * 0.05))
      return;
    const a = r(Wt("torus", { majorRadius: i, tubeRadius: s, segments: xn, tubeSegments: 24 }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  tube: { keys: ["bevel"], build: (e, t, n, o, r) => {
    const s = nt(e, "bevel", t / 4);
    if (!(s > 0 && s < t / 2))
      return;
    const i = r(Wt("tube", { outerDiameter: t, wallThickness: s, height: n, segments: xn }));
    return i && { ...i, scale: [1, o / t, 1] };
  } },
  polygon: { keys: ["sides", "polygonRoof"], build: (e, t, n, o, r) => {
    const s = Math.round(nt(e, "sides", 6));
    if (s < 3 || s > 32)
      return;
    const i = r(Wt("polygon", { diameter: 2, height: n, sides: s }));
    if (!i)
      return;
    const a = Array.from({ length: s }, (w, $) => Math.sin(2 * Math.PI * $ / s)), c = Array.from({ length: s }, (w, $) => -Math.cos(2 * Math.PI * $ / s)), l = Math.max(...a) - Math.min(...a), b = Math.max(...c) - Math.min(...c);
    return { ...i, scale: [t / l, o / b, 1] };
  } },
  pyramid: { keys: ["sides", "topWidth", "topDepth"], build: (e, t, n, o, r) => {
    const s = Math.round(nt(e, "sides", 4)), i = Math.max(0, nt(e, "topWidth", 0)), a = Math.max(0, nt(e, "topDepth", 0));
    if (!(s < 3 || s > 32))
      return s === 4 && i === 0 && a === 0 ? r(Wt("pyramid", { width: t, depth: o, height: n })) : { node: Ah(t, o, n, s, i, a), mesh: !0 };
  } },
  roundRoof: { keys: [], build: (e, t, n, o) => ({ node: Ch(t, o, n, Math.max(12, Math.min(64, Math.round(nt(e, "segments", xn))))), mesh: !0 }) },
  text: { keys: ["text", "font", "bevel"], build: (e, t, n, o, r) => {
    const s = typeof e.text == "string" ? e.text.replace(/[\u0000-\u001f]/g, " ").trim() : "";
    if (!s || [...s].length > 48)
      return;
    const i = String(e.font ?? "").toLowerCase(), a = /serif/.test(i) ? "serif" : /mono/.test(i) ? "mono" : /block/.test(i) && /^[A-Z0-9 .-]{1,24}$/i.test(s) ? "block" : "sans", c = Math.min(40, Math.max(3, o)), l = Math.min(8, Math.max(0.5, n)), b = uc("text"), w = r(fc({ ...b, text: s, font: a, values: { ...b.values, textHeight: c, textDepth: l } }));
    return w && { ...w, scale: [1, o / c, n / l] };
  } },
  wedge: { keys: [], build: (e, t, n, o, r) => r(Wt("wedge", { width: t, depth: o, height: n })) },
  // Layerling rounds the upright edges only (topBottomFillet rounds top and bottom, listed if set);
  // CrispCAD's rounded-box rounds every edge, so the body is built as a prism mesh of that outline.
  roundedBox: { keys: ["cornerFillet", "roundedBoxQuality"], build: (e, t, n, o) => ({ node: Eh(t, o, n, Math.min(Math.max(nt(e, "cornerFillet", 0), 0), t / 2, o / 2), Math.max(2, Math.min(32, Math.round(nt(e, "roundedBoxQuality", 8))))), mesh: !0 }) },
  slot: { keys: ["bevel"], build: (e, t, n, o, r) => t >= o ? r(Wt("capsule", { length: t, width: o, height: n, segments: 24 })) : void 0 }
};
function Eh(e, t, n, o, r) {
  const s = [], i = [[e / 2 - o, t / 2 - o, 0], [-e / 2 + o, t / 2 - o, 90], [-e / 2 + o, -t / 2 + o, 180], [e / 2 - o, -t / 2 + o, 270]];
  for (const [w, $, E] of i)
    for (let y = 0; y <= (o > 0 ? r : 0); y++) {
      const R = (E + 90 * y / r) * Math.PI / 180;
      s.push([w + o * Math.cos(R), $ + o * Math.sin(R)]);
    }
  const a = [], c = s.length, l = -n / 2, b = n / 2;
  for (let w = 0; w < c; w++) {
    const [$, E] = s[w], [y, R] = s[(w + 1) % c];
    a.push(0, 0, b, $, E, b, y, R, b, 0, 0, l, y, R, l, $, E, l, $, E, l, y, R, l, y, R, b, $, E, l, y, R, b, $, E, b);
  }
  return { kind: "mesh", positions: a.map(Yn), indices: jo(a) };
}
function Ah(e, t, n, o, r, s) {
  const i = ($, E) => {
    if (o === 4)
      return [[-$, -E], [$, -E], [$, E], [-$, E]];
    const y = Array.from({ length: o }, (O, X) => [Math.sin(2 * Math.PI * X / o), -Math.cos(2 * Math.PI * X / o)]), R = y.map((O) => O[0]), N = y.map((O) => O[1]), A = (Math.min(...R) + Math.max(...R)) / 2, P = (Math.min(...N) + Math.max(...N)) / 2, L = (Math.max(...R) - Math.min(...R)) / 2 || 1, S = (Math.max(...N) - Math.min(...N)) / 2 || 1;
    return y.map(([O, X]) => [(O - A) / L * $, (X - P) / S * E]);
  }, a = i(e / 2, t / 2), c = -n / 2, l = n / 2, b = [], w = r > 1e-9 && s > 1e-9;
  for (let $ = 0; $ < o; $++) {
    const [E, y] = a[$], [R, N] = a[($ + 1) % o];
    b.push(0, 0, c, R, N, c, E, y, c);
  }
  if (w) {
    const $ = i(r / 2, s / 2);
    for (let E = 0; E < o; E++) {
      const [y, R] = a[E], [N, A] = a[(E + 1) % o], [P, L] = $[E], [S, O] = $[(E + 1) % o];
      b.push(y, R, c, N, A, c, S, O, l, y, R, c, S, O, l, P, L, l), b.push(0, 0, l, P, L, l, S, O, l);
    }
  } else
    for (let $ = 0; $ < o; $++) {
      const [E, y] = a[$], [R, N] = a[($ + 1) % o];
      b.push(E, y, c, R, N, c, 0, 0, l);
    }
  return { kind: "mesh", positions: b.map(Yn), indices: jo(b) };
}
function Ch(e, t, n, o) {
  const r = Array.from({ length: o + 1 }, (y, R) => {
    const N = Math.PI * R / o;
    return [e / 2 * Math.cos(N), -n / 2 + n * Math.sin(N)];
  }), s = -t / 2, i = t / 2, a = 0, c = [], l = (y, R) => {
    for (let S = 0; S < o; S++) {
      const [O, X] = r[S], [ee, W] = r[S + 1];
      R ? c.push(0, y, a, ee, y, W, O, y, X) : c.push(0, y, a, O, y, X, ee, y, W);
    }
    const [N, A] = r[o], [P, L] = r[0];
    R ? c.push(0, y, a, P, y, L, N, y, A) : c.push(0, y, a, N, y, A, P, y, L);
  };
  l(s, !1), l(i, !0);
  for (let y = 0; y < o; y++) {
    const [R, N] = r[y], [A, P] = r[y + 1];
    c.push(R, s, N, R, i, N, A, i, P, R, s, N, A, i, P, A, s, P);
  }
  const [b, w] = r[0], [$, E] = r[o];
  return c.push($, s, E, b, i, w, b, s, w, $, s, E, $, i, E, b, i, w), { kind: "mesh", positions: c.map(Yn), indices: jo(c) };
}
function Ih(e, t) {
  const n = [];
  return e === "box" && nt(t, "radius") > 0 && n.push(g("rounded edges")), ["cylinder", "ellipse", "slot"].includes(e) && nt(t, "bevel") > 0 && n.push(g("bevelled edges")), e === "roundedBox" && nt(t, "topBottomFillet") > 0 && n.push(g("rounded top and bottom")), n;
}
function Ct(e, t, n, o = 1) {
  const r = e.get(t) ?? { count: 0, names: [] };
  r.count += o, r.names.length < 5 && n && !r.names.includes(n) && r.names.push(n), e.set(t, r);
}
function jh(e, t) {
  const n = pr(pr(ys("x", nt(e, "rotationX")), ys("y", nt(e, "rotation"))), ys("z", nt(e, "rotationZ"))), o = t.scale, r = Math.abs(o[0] - o[1]) < 1e-9 && Math.abs(o[1] - o[2]) < 1e-9;
  let s = [nt(e, "width"), nt(e, "height"), nt(e, "depth")], i = !0;
  if (r)
    s = [s[0] * o[0], s[1] * o[0], s[2] * o[0]];
  else if (n.every((l) => Math.abs(l) < 1e-9 || Math.abs(Math.abs(l) - 1) < 1e-9)) {
    const l = Zc(n).map(Math.abs), b = Co(l, o);
    s = [s[0] * b[0], s[1] * b[1], s[2] * b[2]];
  } else
    i = !1;
  const a = [nt(e, "x") * o[0], (nt(e, "elevation") + nt(e, "height") / 2) * o[1], nt(e, "z") * o[2]];
  return { centre: Xc(t.origin, Co(t.R, a)), R: pr(t.R, n), size: s, scaled: !r || Math.abs(o[0] - 1) > 1e-9, ok: i };
}
function Oa(e, t, n = [1, 1, 1], o = Wc) {
  const r = Us(pr(pr(pr(Bs, t), Zc(Bs)), o));
  return { position: xh(e).map(Yn), rotation: r.map(Yn), scale: n.map((s) => Yn(s)) };
}
function Oh(e) {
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
function Qc(e) {
  const t = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (let o = 0; o < e.length; o += 3)
    for (let r = 0; r < 3; r++)
      t[r] = Math.min(t[r], e[o + r]), n[r] = Math.max(n[r], e[o + r]);
  return { min: t, max: n };
}
function Dh(e, t) {
  const n = Qc(e), o = n.min.map((a, c) => (a + n.max[c]) / 2), r = n.min.map((a, c) => n.max[c] - a), s = [t[0], t[2], t[1]], i = r.map((a, c) => a > 1e-12 ? s[c] / a : 1);
  return e.map((a, c) => Yn((a - o[c % 3]) * i[c % 3]));
}
const jo = (e) => Array.from({ length: e.length / 3 }, (t, n) => n);
function Nh(e, t) {
  const n = t.importedMesh, o = t.definition, r = typeof n?.meshAssetId == "string" ? n.meshAssetId : void 0, s = typeof n?.sourceAssetId == "string" ? n.sourceAssetId : void 0;
  if (s) {
    const i = e.project.assets.get(s), a = String(i.sourceFormat ?? i.path.split(".").pop() ?? "").toLowerCase(), c = e.project.asset(s);
    if (["stl", "obj", "3mf"].includes(a)) {
      let l;
      try {
        a === "stl" ? l = zc(c).positions : l = (Yc(`source.${a}`, c) ?? []).flatMap((b) => b.positions);
      } catch {
        if (!r)
          return { reason: g`${a.toUpperCase()} source that cannot be read` };
        l = [];
      }
      if (l.length) {
        const b = [nt(n, "baseWidth", NaN), nt(n, "baseDepth", NaN), nt(n, "baseHeight", NaN)], w = Qc(l), $ = w.min.map((y, R) => w.max[R] - y), E = (y) => b.every((R, N) => !Number.isFinite(R) || Math.abs(R - y[N]) <= 1e-3 * Math.max(1, R));
        if (!E($) && E([$[0], $[2], $[1]]))
          for (let y = 0; y < l.length; y += 3) {
            const R = l[y + 1];
            l[y + 1] = -l[y + 2], l[y + 2] = R;
          }
        return { positions: l };
      }
    } else if (!r)
      return { reason: g`${a.toUpperCase() || "?"} source (import it on its own)` };
  }
  if (r) {
    const i = Oh(e.project.asset(r));
    if (!i)
      return { reason: g("mesh asset in an unknown layout") };
    const a = new Array(i.length);
    for (let c = 0; c < i.length; c += 3)
      a[c] = i[c], a[c + 1] = -i[c + 2], a[c + 2] = i[c + 1];
    return { positions: a };
  }
  return { reason: g`${String(o.kind)} without geometry` };
}
function uo(e, t) {
  const n = ve();
  return e.fragment.nodes[n] = { ...t, id: n }, n;
}
function Th(e) {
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
function Da(e, t, n, o) {
  for (const [r, s] of Object.entries(t))
    vh.has(r) || o.includes(r) || r.startsWith("grouped") || r === "groupOperation" || r === "multicolor" || Hc(s) || Ct(e.simplified, g`setting ${r}`, n);
}
function zs(e, t, n, o, r) {
  const s = e.project.nodes.get(t), i = s.definition, a = String(i.kind), c = kh(i, a), l = jh(i, n), b = $h(i), w = i.hole === !0 ? { role: "hole" } : {};
  i.locked === !0 && Ct(e.simplified, g("lock"), c), i.hidden === !0 && o && Ct(e.simplified, g("hidden state of a group member"), c);
  const $ = e.project.features.some((S) => S.outputObjectId === i.id && !["group", "boolean-subtraction", "boolean-intersection", "boolean-union"].includes(String(S.type))), E = s.children.length > 0, y = (S) => {
    const O = Nh(e, s);
    if ("reason" in O)
      return Ct(e.skipped, S ?? O.reason, c), [];
    if (!l.ok)
      return Ct(e.skipped, g("turned member of a group resized out of proportion"), c), [];
    if (e.coordinates += O.positions.length, e.coordinates > e.limits.maxMeshCoordinates)
      throw new Jt(g`The meshes in the .lyl file have more than ${e.limits.maxMeshCoordinates / 3} vertices.`);
    const X = Dh(O.positions, l.size);
    return e.meshes++, S && Ct(e.simplified, S, c), [uo(e, { kind: "mesh", positions: X, indices: jo(X), name: c, color: b, ...w, transform: Oa(l.centre, l.R) })];
  };
  if (E) {
    const S = String(i.groupOperation ?? "group"), O = e.project.groups.find((ue) => ue.objectId === i.id || ue.nodeId === t), X = String(O?.operation ?? ""), ee = { origin: Xc(l.centre, Co(l.R, [0, -l.size[1] / 2, 0])), R: l.R, scale: [1, 1, 1].map((ue, u) => {
      const h = nt(i, ["groupedBaseWidth", "groupedBaseHeight", "groupedBaseDepth"][u], NaN), p = [nt(i, "width"), nt(i, "height"), nt(i, "depth")][u];
      return Number.isFinite(h) && h > 1e-12 ? l.size[u] / h : l.size[u] / Math.max(p, 1e-12);
    }) };
    if (S === "bundle" && !o) {
      if ($)
        return y(g("bundle with a baked edge treatment, kept as a mesh"));
      const ue = ve(), u = [];
      e.groupsOut.push({ id: ue, name: c, members: u, ...r ? { parent: r } : {} }), e.bundles++;
      for (const h of s.children)
        u.push(...zs(e, h, ee, !1, ue));
      return i.hidden === !0 && e.suppressed.push(...u), [];
    }
    const W = S === "intersect" || S === "intersection" || X === "boolean-intersection";
    if ($ || !(S === "group" || S === "bundle" || W))
      return y($ ? g("group with a baked edge treatment, kept as a mesh") : g`group operation ${S}, kept as a mesh`);
    const Y = { nodes: new Set(Object.keys(e.fragment.nodes)), skipped: structuredClone([...e.skipped]), simplified: structuredClone([...e.simplified]), counts: [e.editable, e.meshes, e.groups, e.coordinates] }, oe = s.children.flatMap((ue) => zs(e, ue, ee, !0));
    if (oe.length !== s.children.length || S === "bundle" && s.children.some((ue) => e.project.nodes.get(ue).definition.hole === !0)) {
      for (const ue of Object.keys(e.fragment.nodes))
        Y.nodes.has(ue) || delete e.fragment.nodes[ue];
      e.skipped.clear();
      for (const [ue, u] of Y.skipped)
        e.skipped.set(ue, u);
      e.simplified.clear();
      for (const [ue, u] of Y.simplified)
        e.simplified.set(ue, u);
      return [e.editable, e.meshes, e.groups, e.coordinates] = Y.counts, y(g("group with parts that cannot be rebuilt, kept as a mesh"));
    }
    e.groups++;
    const te = oe.some((ue) => e.fragment.nodes[ue].role === "hole");
    if (W)
      return [uo(e, { kind: "boolean", operation: "intersect", inputs: oe, name: c, color: b, ...w, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
    if (S === "bundle")
      for (const ue of oe)
        delete e.fragment.nodes[ue].role;
    return [uo(e, { kind: "boolean", operation: "union", inputs: oe, ...te ? { useHoleRoles: !0 } : {}, name: c, color: b, ...w, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
  }
  if (s.importedMesh && (s.importedMesh.sourceAssetId || s.importedMesh.meshAssetId) || a === "mesh")
    return Da(e, i, c, []), y($ ? g("baked edge treatment, kept as a mesh") : void 0);
  const R = Sh[a];
  if (!R)
    return Ct(e.skipped, g`shape ${a}`, c), [];
  if (!l.ok)
    return Ct(e.skipped, g("turned member of a group resized out of proportion"), c), [];
  const [N, A, P] = l.size;
  if (!(N > 0 && A > 0 && P > 0))
    return Ct(e.skipped, g`${a} without size`, c), [];
  let L;
  try {
    L = R.build(i, N, A, P, Th(e));
  } catch {
    L = void 0;
  }
  if (!L)
    return Ct(e.skipped, e.generated ? g`shape ${a} with these settings` : g`shape ${a} (no shape generator in this host)`, c), [];
  Da(e, i, c, R.keys);
  for (const S of Ih(a, i))
    Ct(e.simplified, `${a}: ${S}`, c);
  return L.version && (e.version = Math.max(e.version, L.version)), L.mesh ? (e.meshes++, e.coordinates += L.node.positions.length) : e.editable++, [uo(e, { ...L.node, name: c, color: b, ...w, transform: Oa(l.centre, l.R, L.scale ?? [1, 1, 1], L.local) })];
}
function Om(e, t, n = {}) {
  const o = n.limits ?? Gc, r = wh(t, o), s = (r.name || e.replace(/^.*[\\/]/, "").replace(/\.(lyl|skf)$/i, "") || "Layerling").slice(0, 150), i = zr(s), a = { project: r, limits: o, ...n.generated ? { generated: n.generated } : {}, fragment: i, skipped: /* @__PURE__ */ new Map(), simplified: /* @__PURE__ */ new Map(), coordinates: 0, editable: 0, meshes: 0, groups: 0, bundles: 0, version: 7, groupsOut: [], suppressed: [] };
  for (const w of r.roots) {
    const $ = zs(a, w, Mh, !1);
    i.roots.push(...$), r.nodes.get(w).definition.hidden === !0 && a.suppressed.push(...$);
  }
  for (const w of a.groupsOut)
    for (const $ of w.members)
      i.roots.includes($) || i.roots.push($);
  const c = a.groupsOut.filter((w) => w.members.length || a.groupsOut.some(($) => $.parent === w.id));
  (c.length || a.suppressed.length) && (a.version = Math.max(a.version, 50), i.assembly = { version: 1, ...c.length ? { groups: c.map((w) => ({ id: w.id, name: w.name, members: w.members, ...w.parent ? { parent: w.parent } : {} })) } : {}, ...a.suppressed.length ? { suppressed: [...a.suppressed] } : {} }), i.version = a.version, r.states > 1 && Ct(a.skipped, g("undo states"), "", r.states - 1), r.sketches && Ct(a.skipped, g("sketch records"), "", r.sketches), r.exactCad && Ct(a.skipped, g("exact B-rep records"), "", r.exactCad), r.attachments && Ct(a.skipped, g("attachments"), "", r.attachments), r.workplanes && Ct(a.skipped, g("offset workplanes"), "", r.workplanes);
  const l = r.editor ?? {};
  for (const w of ["tapeMeasurements", "savedViews", "cornerRulers", "notes"])
    Hc(l[w]) || Ct(a.skipped, g`editor state ${w}`, "");
  if (!i.roots.length)
    throw new Jt(g("The .lyl file holds no object CrispCAD can import."));
  const b = (w) => [...w].map(([$, E]) => ({ kind: $, count: E.count, names: E.names }));
  return { fragment: i, report: { project: s, formatVersion: r.formatVersion, ...r.createdWithVersion ? { createdWithVersion: r.createdWithVersion } : {}, bodies: i.roots.length, editable: a.editable, meshes: a.meshes, groups: a.groups, bundles: a.bundles, suppressed: a.suppressed.length, skipped: b(a.skipped), simplified: b(a.simplified) } };
}
function Dm(e) {
  const t = [g`Imported ${e.project} (layerling format ${e.formatVersion}): ${e.bodies} bodies; ${e.editable} editable shapes, ${e.meshes} meshes, ${e.groups} groups rebuilt from their parts, ${e.bundles} bundles as assembly groups.`];
  e.suppressed && t.push(g`${e.suppressed} hidden bodies imported suppressed.`);
  const n = (o) => `${o.kind} (${o.count})${o.names.length ? ": " + o.names.join(", ") : ""}`;
  return e.skipped.length && t.push(g("Not carried over:"), ...e.skipped.map((o) => "  " + n(o))), e.simplified.length && t.push(g("Carried over, but without:"), ...e.simplified.map((o) => "  " + n(o))), t.join(`
`);
}
const si = "https://library.ldraw.org", ii = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" }, el = "Not affiliated with or endorsed by LDraw.org. LEGO® and Technic are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this project. LDraw™ is a trademark of the Estate of James Jessiman.", ai = "The LDraw files were combined and converted to a triangle mesh in millimetres (1 LDU = 0.4 mm, Z up) by CrispCAD; vertices were welded, T-junctions split and open loops capped so that each part is a closed solid where possible.", _h = ["parts/s/", "parts/", "p/48/", "p/8/", "p/", "models/"], Na = (e) => {
  const t = _h.findIndex((n) => e.startsWith(n));
  return t === 1 ? 0 : t === 0 ? 1 : t < 0 ? 9 : t;
}, Ph = (e) => Object.keys(ii).filter((t) => e?.includes(t)), Mn = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
function Ta(e) {
  const t = e.filter((i) => i.source === "library").sort((i, a) => Na(i.rel) - Na(a.rel) || i.rel.localeCompare(a.rel)).map((i) => ({
    rel: i.rel,
    title: Mn(i.header.title),
    author: Mn(i.header.author ?? "unknown"),
    editors: i.header.editors.map(Mn),
    license: Mn(i.header.license ?? "see CAreadme.txt"),
    licenses: Ph(i.header.license),
    url: `${si}/library/${/^Unofficial_/i.test(i.header.org ?? "") ? "unofficial" : "official"}/${i.rel}`
  })), n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const a = /^(.*?)\s*\[([^\]]+)\]$/.exec(i.author);
    a && a[1] && n.set(a[2].toLowerCase(), i.author);
  }
  for (const i of t)
    i.editors = [...new Set(i.editors.map((a) => n.get(a.toLowerCase()) ?? a))].filter((a) => a !== i.author);
  const o = e.filter((i) => i.source === "local").map((i) => ({ name: i.name, title: Mn(i.header.title), author: i.header.author ? Mn(i.header.author) : null, license: i.header.license ? Mn(i.header.license) : null })), r = [...new Set(t.flatMap((i) => [i.author, ...i.editors]))].sort((i, a) => i.localeCompare(a)), s = [...new Set(t.flatMap((i) => i.licenses))];
  return { library: t, local: o, authors: r, licenses: s, unlicensed: t.filter((i) => !i.licenses.includes("CC BY 4.0")).map((i) => i.rel) };
}
function Rh(e, { title: t, libraryDate: n = "" }) {
  const o = [`Credits and licences for: ${t}`, ""];
  if (e.library.length) {
    o.push(`This 3D model is an adaptation of ${e.library.length} files of the LDraw.org Parts Library`, `(${si}${n ? `, library update ${n}` : ""}), made with CrispCAD.`, "", `Changes: ${ai}`, "", "The source files are licensed as stated on each file below:", ...e.licenses.map((r) => `  ${r}: ${ii[r]}`), "  (CC BY 2.0 and CC BY 4.0: parts of the file are under either licence, see CAreadme.txt in the library)", "", `Authors: ${e.authors.join(", ")}`, "", "Files used (path - title - author [later edits] - licence - source):");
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
  return o.push(el, ""), o.join(`
`);
}
function bs(e, t, n = ", ") {
  let o = "";
  for (let r = 0; r < e.length; r++) {
    const s = e.length - r, i = ` and ${s} more`, a = (o ? o + n : "") + e[r];
    if (a.length + (s > 1 ? ` and ${s - 1} more`.length : 0) > t)
      return o ? o + i : e[0].slice(0, Math.max(0, t - i.length)) + i;
    o = a;
  }
  return o;
}
const Lh = (e = /* @__PURE__ */ new Date()) => e.toISOString().slice(0, 10);
function Fh(e, t, n, o) {
  if (!e.library.length || e.unlicensed.length)
    return null;
  const r = e.library.find((A) => A.rel === t.rel) ?? e.library[0], s = n(r.rel);
  if (!s)
    return null;
  const i = new TextEncoder().encode(s), a = Mn(t.title || r.title || r.rel).slice(0, 200) || r.rel, c = o.libraryDate ? `library update ${o.libraryDate}` : "LDraw.org Parts Library", l = e.licenses.includes("CC BY 2.0"), b = `"${a}" (${r.rel}) adapted from ${e.library.length} file${e.library.length === 1 ? "" : "s"} of the LDraw.org Parts Library (${si}, ${c}). Licensed under CC BY 4.0 (${ii["CC BY 4.0"]})${l ? "; some files also under CC BY 2.0 (see CAreadme.txt)" : ""}. Authors: `, w = ". Files: ", $ = `. ${el}`, E = 4e3 - b.length - w.length - $.length, y = bs(e.authors, Math.floor(E * 0.6)), R = bs(e.library.map((A) => A.rel), E - y.length);
  return {
    id: `ldraw-${r.rel.replace(/\.dat$/i, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`.replace(/-+$/, "").slice(0, 96),
    version: Mn(o.libraryDate ? `LDraw.org Parts Library ${o.libraryDate}` : "LDraw.org Parts Library").slice(0, 96),
    title: a,
    author: bs(e.authors, 1e3) || "unknown",
    sourceUrl: r.url,
    licence: {
      spdx: "CC-BY-4.0",
      scope: "asset",
      attribution: b + y + w + R + $,
      evidenceUrl: r.url,
      capturedOn: o.date,
      review: "accepted",
      reviewer: "CrispCAD LDraw import licence gate: every library file used carries a !LICENSE line naming CC BY 4.0"
    },
    // The original is the main library file exactly as it was read.
    original: { url: r.url, format: "ldraw", sha256: Ks(i), bytes: i.length },
    derivatives: [],
    modificationNotes: ai,
    conversion: { sourceUnits: "ldu", unitAssumption: "1 LDU = 0.4 mm (LDraw convention).", sourceUpAxis: "-Y", toMillimetresZUp: [0.4, 0, 0, 0, 0, 0, -0.4, 0, 0, 0.4, 0, 0, 0, 0, 0, 1] }
  };
}
function Bh(e) {
  const t = [...e.matchAll(/\bCC0\b(?:[ -]?1\.0)?|\bCC[ -]BY(?:[ -](?:NC|ND|SA))*[ -]\d\.\d\b/gi)].map((n) => n[0]);
  return t.length ? t : /^redistributable under ccal version 2\.0\b/i.test(e) ? ["CC BY 2.0"] : [e.replace(/\s*:\s*see \S+\s*$/i, "")];
}
const _a = (e) => Number(e.noDerivatives) * 4 + Number(e.nonCommercial) * 2 + Number(e.shareAlike);
function zh(e, t) {
  const n = e.header.license?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!n)
    return { kind: "none" };
  const o = n.length > 120 ? n.slice(0, 119) + "…" : n;
  if (/\bnot\s+redistributable\b|\ball rights reserved\b|\bno redistribution\b/i.test(n))
    throw new Pt(g`${t}: its licence line says “${o}”, so it must not be passed on, and CrispCAD does not import it. Ask its author for another licence, or use another part.`);
  const r = Bh(n), s = r.map(Uu);
  if (e.source === "library" && /^(?!Unofficial_)/i.test(e.header.org ?? "Unofficial_") && s.every((c) => c && /^CC-BY-[24]\.0$/.test(c.id)) && s.some((c) => c.id === "CC-BY-4.0"))
    return { kind: "official" };
  const a = r.map((c, l) => ({ id: s[l] ? c : o, terms: s[l] })).sort((c, l) => (l.terms ? _a(l.terms) : 9) - (c.terms ? _a(c.terms) : 9))[0];
  return { kind: "stated", terms: qs(a.id, t, { nonCommercial: !0 }) };
}
function Uh(e, t) {
  const n = /* @__PURE__ */ new Map(), o = [];
  for (const { name: r, title: s, origin: i } of e) {
    const a = zh(i, s);
    n.set(r, a), a.kind === "stated" && a.terms.nonCommercial && o.push(`${s} (${a.terms.id})`);
  }
  if (o.length && !t.nonCommercial) {
    const r = [...new Set(o)];
    throw new Js(r.length > 20 ? [...r.slice(0, 20), g`${r.length - 20} more`] : r, "import");
  }
  return n;
}
const Vh = Object.freeze({ maxModelBytes: 16 * 1048576, maxFiles: 6e3, maxFileBytes: 8 * 1048576, maxTotalBytes: 128 * 1048576, maxTriangles: 15e5, maxParts: 3e3 }), Nm = Object.freeze({ maxModelBytes: 4 * 1048576, maxFiles: 2e3, maxFileBytes: 4 * 1048576, maxTotalBytes: 32 * 1048576, maxTriangles: 4e5, maxParts: 600 });
class Pa extends Pt {
  constructor(n, o) {
    const r = n.slice(0, 12).join(", ") + (n.length > 12 ? ", …" : "");
    super(o ? g`The LDraw library and the model do not have ${n.length} needed files: ${r}. Nothing was imported.` : g`The model needs LDraw library files (${r}), and no LDraw library is chosen. Nothing was imported.`);
    Le(this, "missing");
    Le(this, "hadLibrary");
    this.missing = n, this.hadLibrary = o, this.name = "LdrawMissingError";
  }
}
const Ra = /* @__PURE__ */ new WeakMap();
async function Jh(e) {
  if (!e)
    return /* @__PURE__ */ new Map();
  let t = Ra.get(e);
  return t || Ra.set(e, t = e.has("ldconfig.ldr") ? qu(await e.read("ldconfig.ldr")) : /* @__PURE__ */ new Map()), t;
}
const Or = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/^[~_=|]+/, "").replace(/\s+/g, " ").trim(), ws = (e) => {
  const t = Math.round(e * 1e4) / 1e4;
  return t === 0 ? 0 : t;
};
function qh(e) {
  const t = e.trim().replace(/\.dat$/i, "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t))
    throw new Pt(g`${e.slice(0, 80)} is not an LDraw part number (for example 3001 or 3062b).`);
  return `${t}.dat`;
}
async function Tm(e, t, n, o = 256) {
  const r = /^\s*0\s+FILE\s/m.test(t) ? Es(t) : null, s = new Set(r ? r.files.keys() : [Sn(e)]), i = [], a = /* @__PURE__ */ new Set(), c = Pr(t.split(/\r?\n/));
  for (; c.length; ) {
    const l = c.pop(), b = Sn(l);
    if (s.has(b) || a.has(b))
      continue;
    a.add(b);
    const w = await n(l);
    if (w === null)
      continue;
    if (i.length >= o)
      throw new Pt(g`The model uses more than ${o} files beside it.`);
    const $ = /^\s*0\s+FILE\s/m.test(w) ? Es(w) : null, E = $ ? $.files.get($.main) : w;
    if (i.push(`0 FILE ${b}
${E}
0 NOFILE`), c.push(...Pr(E.split(/\r?\n/))), $)
      for (const [y, R] of $.files)
        y !== $.main && !s.has(y) && !a.has(y) && (a.add(y), i.push(`0 FILE ${y}
${R}
0 NOFILE`), c.push(...Pr(R.split(/\r?\n/))));
  }
  return i.length ? [r ? t : `0 FILE ${Sn(e)}
${t}
0 NOFILE`, ...i].join(`
`) : t;
}
const Kh = 5e-3, ar = "__root__";
async function _m(e, t, n = {}) {
  const o = n.limits ?? Vh, r = new Map([...n.local ?? []].map(([H, se]) => [Sn(H), se])), s = n.colour ?? ("part" in t ? "71" : "16");
  if (!/^(?:\d{1,5}|0x2[0-9A-Fa-f]{6})$/.test(s))
    throw new Pt(g`${s} is not an LDraw colour code.`);
  if (n.at && !n.at.every((H) => Number.isFinite(H) && Math.abs(H) <= 1e5))
    throw new Pt(g("The position needs three numbers in millimetres."));
  let i, a;
  if ("part" in t) {
    if (a = qh(t.part), i = a.replace(/\.dat$/, ""), !e)
      throw new Pa([a], !1);
    if (!e.has("parts/" + a))
      throw new Pt(g`Part ${i} is not in the LDraw library (${e.label}).`);
  } else {
    if (new TextEncoder().encode(t.text).length > o.maxModelBytes)
      throw new Pt(g`The LDraw model is larger than ${Math.floor(o.maxModelBytes / 1048576)} MiB.`);
    if (t.text.includes("\0") || !/^\s*[0-5]\s/m.test(t.text))
      throw new Pt(g("This is not an LDraw file: no line starts with an LDraw line type (0 to 5)."));
    i = Or(t.name.replace(/^.*[\\/]/, "").replace(/\.(ldr|mpd|dat)$/i, "")) || "LDraw", a = ar;
    const H = /^\s*0\s+FILE\s/m.test(t.text) ? Es(t.text) : null;
    if (H)
      for (const [se, me] of H.files)
        r.set(se, me);
    r.set(ar, H ? H.files.get(H.main) : t.text);
  }
  const c = [`1 ${s} 0 0 0 1 0 0 0 1 0 0 0 1 ${a}`], l = new Vu(e, { local: r, ...n.loadLocal ? { loadLocal: n.loadLocal } : {}, limits: o });
  await l.prefetch(c);
  const b = { uncertified: 0, missing: /* @__PURE__ */ new Set(), names: /* @__PURE__ */ new Map([[0, i]]), instances: 0, placements: /* @__PURE__ */ new Map(), containers: /* @__PURE__ */ new Map(), steps: /* @__PURE__ */ new Map() }, w = Ju(l, c, b, o);
  if (b.missing.size)
    throw new Pa([...b.missing], !!e);
  const $ = (H) => {
    const se = l.origin.get(H)?.header, me = Or(se?.title ?? ""), Oe = H === ar ? i : H;
    return me && me !== Oe ? `${me} (${Oe})` : Oe;
  }, E = Uh([...l.origin].map(([H, se]) => ({ name: H, title: $(H), origin: se })), { nonCommercial: n.nonCommercial });
  if (!w.length)
    throw new Pt(g("The LDraw model has no surfaces."));
  const y = Xu(w), R = As(y), N = n.at ?? [0, 0, 0], A = [N[0] - (R.min[0] + R.max[0]) / 2, N[1] - (R.min[1] + R.max[1]) / 2, N[2] - R.min[2]];
  for (const { v: H } of y)
    for (let se = 0; se < 9; se++)
      H[se] += A[se % 3];
  const P = Zu(y, { names: b.names, base: i, placements: b.placements, shift: A }).filter((H) => H.mesh.faces.length), L = await Jh(e);
  if (!P.length)
    throw new Pt(g("The LDraw model has no surfaces."));
  const S = (H) => [...H].filter((se) => se !== ar).flatMap((se) => {
    const me = l.origin.get(se);
    return me ? [{ name: se, ...me }] : [];
  }), O = n.date ?? Lh(), X = e?.date, ee = new Map([...l.origin.values()].filter((H) => H.source === "library").map((H) => [H.rel, H.text])), W = /* @__PURE__ */ new Map(), K = zr(i), Y = { version: 1, records: [] }, oe = (H) => Or(l.origin.get(Sn(H.instance ? H.name : a))?.header.title ?? ""), le = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map();
  for (const [H, se] of b.names)
    H && le.add(Sn(se));
  const ue = (H, se) => {
    let me = W.get(H);
    if (me)
      return me;
    const Oe = se();
    return Oe ? (me = ve(), W.set(H, me), Y.records.push({ ...Oe, id: me }), me) : null;
  }, u = (H) => {
    const se = H.instance ? Sn(H.name) : a, me = H.instance ? b.containers.get(H.instance) ?? [] : [], Oe = [H.instance ? se : "", ...me].join(`
`), Ye = te.get(Oe);
    if (Ye)
      return Ye;
    const F = [.../* @__PURE__ */ new Set([...l.closure(se, H.instance ? void 0 : le), ...me])], _ = (ge) => E.get(ge), V = [], $e = Ta(S(F.filter((ge) => _(ge)?.kind === "official"))), U = l.origin.get(se);
    if ($e.library.length) {
      const ge = _(se)?.kind === "official", pe = ue(`official
${ge ? se : ""}
${$e.library.map((we) => we.rel).join(`
`)}`, () => {
        const we = Fh($e, { title: ge ? oe(H) || i : "", ...ge ? { rel: U.rel } : {} }, (je) => ee.get(je), { date: O, ...X ? { libraryDate: X } : {} });
        return we && { asset: we, selectedFile: { ...we.original }, modificationNotes: we.modificationNotes };
      });
      pe && V.push(pe);
    }
    const he = /* @__PURE__ */ new Map();
    for (const ge of F) {
      const pe = _(ge);
      if (pe?.kind === "stated") {
        const we = he.get(pe.terms.id);
        we ? we.push(ge) : he.set(pe.terms.id, [ge]);
      }
    }
    for (const [ge, pe] of he)
      V.push(ue(`${ge}
${pe.slice().sort().join(`
`)}`, () => {
        const we = l.origin.get(pe[0]), je = [...new Set(pe.map((Te) => Or(l.origin.get(Te).header.author ?? "")).filter(Boolean))], Ee = E.get(pe[0]);
        return Za({ title: pe.length > 1 ? `${$(pe[0])} and ${pe.length - 1} more files` : $(pe[0]), author: je.join("; "), licence: Ee.terms }, { bytes: new TextEncoder().encode(we.text), format: "ldraw" }, `${ai} Files: ${pe.map((Te) => Te === ar ? i : Te).join(", ")}`, /* @__PURE__ */ new Date(`${O}T00:00:00Z`));
      }));
    return te.set(Oe, V), V;
  }, h = /* @__PURE__ */ new Set(), p = [], f = /* @__PURE__ */ new Map(), M = {}, T = [], D = (H, se, me, Oe) => {
    let Ye = se.slice(0, 150) || i;
    for (let pe = 2; h.has(Ye); pe++)
      Ye = `${se.slice(0, 140)} ${pe}`;
    h.add(Ye);
    const F = [], _ = [];
    for (const { mesh: pe } of H) {
      const we = F.length;
      for (const je of pe.verts)
        F.push(je);
      for (const [je, Ee, Te] of pe.faces)
        _.push(je + we, Ee + we, Te + we);
    }
    const V = [1 / 0, 1 / 0, 1 / 0], $e = [-1 / 0, -1 / 0, -1 / 0];
    for (const pe of F)
      for (let we = 0; we < 3; we++)
        V[we] = Math.min(V[we], pe[we]), $e[we] = Math.max($e[we], pe[we]);
    const U = V.map((pe, we) => ws((pe + $e[we]) / 2)), he = ve(), ge = [...new Set(H.flatMap(u))];
    if (K.nodes[he] = {
      id: he,
      kind: "mesh",
      name: Ye,
      color: `#${Uo(L, me).hex.toLowerCase()}`,
      transform: { ...ht(), position: U },
      positions: F.flatMap((pe) => pe.map((we, je) => ws(we - U[je]))),
      indices: _,
      ...Oe ? { surface: !0 } : {},
      ...Oe || n.reference ? { reference: !0 } : {},
      ...ge.length ? { provenance: ge } : {}
    }, K.roots.push(he), H.length === 1 && n.split !== "colour") {
      const pe = H[0];
      f.set(pe.instance, he);
      const we = pe.instance ? Sn(pe.name).replace(/\.dat$/, "") : "", je = Uo(L, me), Ee = oe(pe);
      we && Ku.test(we) && Yu.test(me) && (M[he] = { part: we, colour: me, colourName: je.name.slice(0, 64), ...Ee ? { title: Ee.slice(0, 160) } : {} });
    }
    if (!Oe) {
      const pe = (Te) => +H.reduce((ze, qe) => ze + Te(qe), 0).toFixed(2), we = H.reduce((Te, ze) => Te + ze.report.volume, 0), je = H.reduce((Te, ze) => Te + ze.doubled * ze.report.volume, 0) / we, Ee = { name: Ye, closedSide: H.some((Te) => Te.visible.count > 0 || (Te.repair?.look.unfinished ?? 0) > Hu), closedMm2: pe((Te) => Te.visible.areaMm2), hiddenMm2: pe((Te) => Te.repair?.unseenMm2 ?? 0), sheetsMm2: pe((Te) => Te.repair?.sheets.areaMm2 ?? 0), countedTwice: je >= Kh ? +(je * 100).toFixed(1) : 0 };
      (Ee.closedSide || Ee.hiddenMm2 >= 1 || Ee.sheetsMm2 || Ee.countedTwice) && T.push(Ee);
    }
    Oe && (p.push({ name: Ye, openEdges: H.reduce((pe, we) => pe + we.report.boundaryEdges + we.report.nonManifoldEdges, 0), reason: H[0].reason ?? "unclosed" }), K.version = 30);
  }, G = (H) => H.report.watertight && dc({ ...H.mesh, verts: H.mesh.verts.map((se) => se.map(ws)) }).watertight, B = (H) => {
    const se = oe(H), me = H.instance ? H.name.replace(/^.*[\\/]/, "").replace(/\.(dat|ldr)$/i, "") : "";
    return se && me ? `${se} (${me})` : me || i;
  };
  if (n.split === "colour") {
    const H = /* @__PURE__ */ new Map();
    for (const se of P)
      if (G(se)) {
        const me = H.get(se.colour);
        me ? me.push(se) : H.set(se.colour, [se]);
      }
    for (const [se, me] of H)
      D(me, `${i} ${Uo(L, se).name.replace(/_/g, " ")}`, se, !1);
    for (const se of P)
      G(se) || D([se], B(se), se.colour, !0);
  } else
    for (const H of P)
      D([H], B(H), H.colour, !G(H));
  const Z = n.split === "colour" ? null : Gh(b.steps, f, K.roots, (H) => l.get(H) ?? [], l, (H) => Or(l.origin.get(H)?.header.title ?? "") || H.replace(/\.(ldr|dat|mpd)$/i, ""), a);
  if (Z && (!("part" in t) && Z.steps.length || Object.keys(M).length)) {
    const H = "part" in t ? [] : Z.steps, se = H.some((me) => me.view !== void 0);
    K.instructions = { version: 1, steps: H, ...Z.subassemblies.length && !("part" in t) ? { subassemblies: Z.subassemblies } : {}, ...Object.keys(M).length ? { parts: M } : {} }, K.version = Math.max(K.version, se ? Ka : Ya);
  }
  if (Y.records.length) {
    K.provenance = Y;
    const H = Y.records.some((se) => se.asset.licence.review === "declared");
    K.version = Math.max(K.version, H ? Ur : 5);
  }
  const q = l.origin.get(ar), ne = Ta([...S(l.origin.keys()), ...q?.header.license ? [{ name: i, ...q }] : []]), re = {
    title: i,
    bodies: K.roots.length,
    parts: b.instances,
    triangles: P.reduce((H, se) => H + se.mesh.faces.length, 0),
    sizeMm: R.size.map((H) => +H.toFixed(2)),
    holesCapped: P.reduce((H, se) => H + se.holes.capped, 0),
    surfaces: p,
    approximate: T,
    multicoloured: P.filter((H) => new Set(H.mesh.faces.map((se) => se[3])).size > 1).length,
    uncertifiedFaces: b.uncertified,
    ...e ? { library: e.label } : {},
    filesRead: l.fetched,
    credits: {
      files: ne.library.length,
      authors: ne.authors,
      licences: ne.licenses,
      unlicensed: [...E].filter(([H, se]) => se.kind === "none" && l.origin.get(H).source === "library").map(([H]) => l.origin.get(H).rel),
      own: ne.local.filter((H) => E.get(H.name)?.kind === "none").map((H) => H.name),
      stated: [...E].flatMap(([H, se]) => se.kind === "stated" ? [{ name: $(H), licence: se.terms.id }] : [])
    },
    steps: Z && !("part" in t) ? Z.fileSteps : 0,
    subassemblies: Z && !("part" in t) ? Z.subassemblies.length : 0
  };
  return { fragment: K, report: re, creditsText: Rh(ne, { title: i, ...X ? { libraryDate: X } : {} }) };
}
function Yh(e) {
  let t = 0, n = !1;
  for (const o of e)
    Wu(o) ? (n && t++, n = !1) : /^\s*1\s/.test(o) && (n = !0);
  return t + (n ? 1 : 0);
}
function Gh(e, t, n, o, r, s, i) {
  const a = /* @__PURE__ */ new Map(), c = (L, S = 0) => {
    const O = a.get(L);
    if (O !== void 0)
      return O;
    if (S > 64)
      return 0;
    let X = 0;
    for (const ee of Pr(o(L)))
      X += r.isPart(ee) ? 1 : c(Sn(ee), S + 1);
    return a.set(L, X), X;
  }, l = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), w = (L, S, O) => {
    let X = b.get(L);
    X || b.set(L, X = /* @__PURE__ */ new Map());
    const ee = X.get(S);
    ee ? ee.push(O) : X.set(S, [O]);
  }, $ = /* @__PURE__ */ new Set();
  for (const [L, S] of [...t].sort((O, X) => O[0] - X[0])) {
    const O = (e.get(L) ?? []).filter((K) => K.file !== "");
    if (!O.length) {
      w("", 0, S), $.add(S);
      continue;
    }
    let X = "", ee = O[0].step, W;
    for (let K = 1; K < O.length && !W; K++) {
      const Y = O[K].file;
      if (r.origin.get(Y)?.source === "local" && Pr(o(O[K - 1].file)).length < 2) {
        ee = O[K].step;
        continue;
      }
      if (r.origin.get(Y)?.source !== "local" || c(Y) < 2)
        continue;
      const oe = `${X}>${ee}>${Y}`;
      let le = l.get(oe);
      if (le || l.set(oe, le = { key: oe, file: Y, parent: X, step: ee, uses: [], copies: [], id: ve() }), le.uses.includes(O[K].use) || le.uses.push(O[K].use), O[K].use !== le.uses[0]) {
        W = le;
        break;
      }
      X = oe, ee = O[K].step;
    }
    W ? W.copies.push(S) : w(X, ee, S), $.add(S);
  }
  for (const L of n)
    $.has(L) || w("", 0, L);
  const E = /* @__PURE__ */ new Map(), y = (L, S) => {
    let O = E.get(L);
    return O || E.set(L, O = Gu(o(L))), O.get(S);
  }, R = [], N = [], A = (L, S, O = 0) => {
    if (O > 64)
      return;
    const X = b.get(L) ?? /* @__PURE__ */ new Map(), ee = [...l.values()].filter((Y) => Y.parent === L), W = [.../* @__PURE__ */ new Set([...X.keys(), ...ee.map((Y) => Y.step)])].sort((Y, oe) => Y - oe), K = S ? S.file : i;
    for (const Y of W) {
      const oe = ee.filter((ue) => ue.step === Y);
      for (const ue of oe)
        N.push({ id: ue.id, name: s(ue.file).slice(0, 160), ...ue.uses.length > 1 ? { count: Math.min(ue.uses.length, 999) } : {}, ...ue.copies.length ? { copies: ue.copies } : {} }), A(ue.key, ue, O + 1);
      const le = X.get(Y) ?? [], te = y(K, Y);
      (le.length || oe.length) && R.push({ id: ve(), bodies: le, ...S ? { sub: S.id } : {}, ...oe.length ? { add: oe.map((ue) => ue.id) } : {}, ...te ? { view: te } : {} });
    }
  };
  A("");
  const P = [...r.origin].some(([L, S]) => S.source === "local" && Yh(o(L)) > 1);
  return { steps: R, subassemblies: N, fileSteps: P ? R.length : 0 };
}
function Pm(e) {
  const t = (o, r = 8) => o.slice(0, r).join(", ") + (o.length > r ? ", …" : ""), n = (o, r) => o.length ? [r(t(o))] : [];
  return [
    g`Imported ${e.title} (LDraw): ${e.bodies} bodies from ${e.parts} parts, ${e.triangles} triangles, ${e.sizeMm.join(" × ")} mm.`,
    ...e.surfaces.length ? [g`${e.surfaces.length} parts came in as reference surfaces (shown, not printed or exported).`] : [],
    ...n(e.surfaces.filter((o) => o.reason === "opening").map((o) => o.name), (o) => g`Open, because closing them would cover something one can see: ${o}.`),
    ...n(e.surfaces.filter((o) => o.reason === "unclosed").map((o) => o.name), (o) => g`Open, because their gaps do not bound a surface: ${o}.`),
    ...n(e.approximate.filter((o) => o.closedSide).map((o) => o.closedMm2 ? `${o.name} (${o.closedMm2} mm²)` : o.name), (o) => g`Closed where the file leaves a side open, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.hiddenMm2 >= 1).map((o) => `${o.name} (${o.hiddenMm2} mm²)`), (o) => g`Closed inside, where nobody sees it, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.sheetsMm2).map((o) => `${o.name} (${o.sheetsMm2} mm²)`), (o) => g`Sheets without thickness made ${Qu} mm thick: ${o}.`),
    ...n(e.approximate.filter((o) => o.countedTwice).map((o) => `${o.name} (${o.countedTwice} %)`), (o) => g`Volume too large by what overlapping shapes count twice: ${o}.`),
    ...e.multicoloured ? [g`${e.multicoloured} parts have several colours; each body has the one with the largest area.`] : [],
    ...e.steps ? [g`Building steps: ${e.steps} in the file${e.subassemblies ? g`, ${e.subassemblies} sub-assemblies` : ""}; steps lists them, the instructions panel makes a booklet.`] : e.subassemblies ? [g`No building steps in the file; ${e.subassemblies} sub-models became sub-assemblies. Order the steps by hand (steps).`] : [],
    ...e.uncertifiedFaces ? [g`${e.uncertifiedFaces} faces came from files without BFC certification (winding as authored).`] : [],
    ...e.library && e.filesRead ? [g`Library: ${e.library}, ${e.filesRead} files read.`] : [],
    ...e.credits.files ? [g`Credits: ${e.credits.files} files of the LDraw.org Parts Library (${e.credits.licences.join(", ")}) by ${t(e.credits.authors, 12)}. Keep the credits with the mesh when you share it; they are saved with the bodies.`] : [],
    ...e.credits.unlicensed.length ? [g`Library files without a licence line, so without recorded credits: ${t(e.credits.unlicensed)}. Check their licence before sharing.`] : [],
    ...e.credits.stated.length ? [g`Licences the files state, recorded with the bodies and not verified: ${t(e.credits.stated.map((o) => `${o.name}: ${o.licence}`))}.`] : []
  ].join(`
`);
}
const La = 5e5, cr = (e, t = 240) => e.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
function Wh(e) {
  const t = (Math.round(e * 1e4) / 1e4).toFixed(4).replace(/\.?0+$/, "");
  return t === "-0" ? "0" : t;
}
function Xh(e) {
  return `${e.replace(/\.dat$/i, "").normalize("NFKD").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).toLowerCase() || "part"}.dat`;
}
function Zh(e, t = {}) {
  const n = e.filter((y) => y.indices.length);
  if (!n.length)
    throw new Pt(g("There is no solid body to export as an LDraw part."));
  if (n.reduce((y, R) => y + R.indices.length / 3, 0) > La)
    throw new Pt(g`The bodies have more than ${La} triangles, the limit for an LDraw part.`);
  const o = t.edgeAngle ?? 30;
  if (!Number.isFinite(o) || o < 0 || o > 180)
    throw new Pt(g("The edge angle must be between 0 and 180 degrees."));
  const r = new Set(n.map((y) => y.color.toLowerCase())).size > 1, s = 1 / Wi, i = n.map((y) => {
    const R = r && /^#[0-9a-f]{6}$/i.test(y.color) ? `0x2${y.color.slice(1).toUpperCase()}` : "16", N = y.positions, A = [];
    for (let P = 0; P < y.indices.length; P += 3) {
      const L = [];
      for (let S = 0; S < 3; S++) {
        const O = y.indices[P + S] * 3;
        L.push(N[O] * s, -N[O + 2] * s, N[O + 1] * s);
      }
      A.push({ c: R, v: L });
    }
    return A;
  }), a = i.flat();
  if ((t.origin ?? "bottom-center") === "bottom-center") {
    const { min: y, max: R } = As(a), N = [-(y[0] + R[0]) / 2, -R[1], -(y[2] + R[2]) / 2];
    for (const { v: A } of a)
      for (let P = 0; P < 9; P++)
        A[P] += N[P % 3];
  }
  const { size: c } = As(a), l = Xh(t.name ?? t.title ?? n[0].name), b = [`0 ${cr(t.title ?? n[0].name) || "Part"}`, `0 Name: ${l}`, `0 Author: ${cr(t.author ?? "") || "CrispCAD user"}`, "0 !LDRAW_ORG Unofficial_Part"];
  t.license && cr(t.license) && b.push(`0 !LICENSE ${cr(t.license)}`), b.push("", "0 BFC CERTIFY CCW", "", "0 // Exported by CrispCAD");
  for (const y of t.credits ?? [])
    for (const R of y.split(/\r?\n/))
      cr(R, 4100) && b.push(`0 // ${cr(R, 4100)}`);
  const w = { triangles: 0, edgeLines: 0, conditionalLines: 0, sizeLdu: c.map((y) => +y.toFixed(2)), sizeMm: [c[0], c[2], c[1]].map((y) => +(y * Wi).toFixed(2)), watertight: !0, boundaryEdges: 0, nonManifoldEdges: 0, inconsistentlyOrientedEdges: 0 }, $ = [], E = Math.cos(o * Math.PI / 180);
  for (const y of i) {
    const R = ef(y, 1e-3), { verts: N, faces: A } = R, P = (X) => N[X].map(Wh).join(" "), L = dc(R);
    w.triangles += A.length, w.boundaryEdges += L.boundaryEdges, w.nonManifoldEdges += L.nonManifoldEdges, w.inconsistentlyOrientedEdges += L.inconsistentlyOrientedEdges, L.watertight || (w.watertight = !1);
    for (const [X, ee, W, K] of A)
      b.push(`3 ${K} ${P(X)} ${P(ee)} ${P(W)}`);
    const S = A.map(([X, ee, W]) => tf([...N[X], ...N[ee], ...N[W]])), O = /* @__PURE__ */ new Map();
    A.forEach(([X, ee, W], K) => {
      for (const [Y, oe, le] of [[X, ee, W], [ee, W, X], [W, X, ee]]) {
        const te = Y < oe ? `${Y},${oe}` : `${oe},${Y}`;
        let ue = O.get(te);
        ue || O.set(te, ue = { p: Y, q: oe, faces: [] }), ue.faces.push({ f: K, opposite: le });
      }
    });
    for (const X of O.values()) {
      const ee = S[X.faces[0].f], W = X.faces[1] && S[X.faces[1].f], K = ee && W ? ee[0] * W[0] + ee[1] * W[1] + ee[2] * W[2] : 1;
      X.faces.length !== 2 || K < E ? ($.push(`2 24 ${P(X.p)} ${P(X.q)}`), w.edgeLines++) : t.conditionalLines && K < 0.99999 && ($.push(`5 24 ${P(X.p)} ${P(X.q)} ${P(X.faces[0].opposite)} ${P(X.faces[1].opposite)}`), w.conditionalLines++);
    }
  }
  return $.length && b.push(""), { name: l, mime: "application/x-ldraw", text: [...b, ...$].join(`\r
`) + `\r
`, report: w };
}
function Rm(e) {
  const t = e.report;
  return [
    g`${e.name}: ${t.triangles} triangles, ${t.edgeLines} edge lines, ${t.conditionalLines} conditional lines, ${t.sizeMm.join(" × ")} mm (${t.sizeLdu.join(" × ")} LDU).`,
    ...t.watertight ? [] : [g`Not a closed solid: ${t.boundaryEdges} open, ${t.nonManifoldEdges} non-manifold edges.`]
  ].join(`
`);
}
function Lm(e, t, n, o = {}) {
  const r = n.length ? t.filter((w) => n.includes(w.id)) : t.filter((w) => !w.reference && !w.hole), s = r.find((w) => w.reference || w.hole);
  if (s)
    throw new Pt(g`${s.name} is a reference body or a hole and cannot be exported as an LDraw part.`);
  const i = Af(e, "ldraw", { rootIds: r.map((w) => w.id), nonCommercial: o.nonCommercial }).records.flatMap(({ asset: w, modificationNotes: $ }) => [
    `Contains "${w.title}" by ${w.author} (${w.sourceUrl}), licence ${w.licence.spdx}.`,
    `Attribution: ${w.licence.attribution}`,
    `Changes: ${$} Exported from a CrispCAD model, possibly edited further.`
  ]), a = o.title ?? (r.length === 1 ? r[0].name : e.title), { keepOrigin: c, nonCommercial: l, ...b } = o;
  return Zh(r, { ...b, title: a, ...c ? { origin: "keep" } : {}, credits: i });
}
class kn extends Error {
  constructor(t) {
    super(t), this.name = "KicadError";
  }
}
function Hh(e, t = 64) {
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
        throw new kn(g("The KiCad PCB file is nested too deeply."));
      const c = [];
      if (n.length)
        n[n.length - 1].push(c);
      else {
        if (o !== void 0)
          throw new kn(g("The KiCad PCB file has unexpected trailing data."));
        o = c;
      }
      n.push(c), r++;
      continue;
    }
    if (i === ")") {
      if (!n.length)
        throw new kn(g("The KiCad PCB file has an unmatched closing parenthesis."));
      n.pop(), r++;
      continue;
    }
    if (!n.length)
      throw new kn(g("The KiCad PCB file must start with (kicad_pcb ...)."));
    if (i === '"') {
      r++;
      let c = "", l = !1;
      for (; r < s; ) {
        const b = e[r++];
        if (b === "\\" && r < s) {
          const w = e[r++];
          c += w === "n" ? `
` : w === "r" ? "\r" : w === "t" ? "	" : w;
        } else if (b === '"') {
          l = !0;
          break;
        } else
          c += b;
      }
      if (!l)
        throw new kn(g("The KiCad PCB file has an unterminated string."));
      n[n.length - 1].push(c);
      continue;
    }
    const a = r;
    for (; r < s && e[r] > " " && e[r] !== "(" && e[r] !== ")" && e[r] !== '"'; )
      r++;
    n[n.length - 1].push(e.slice(a, r));
  }
  if (n.length || !Array.isArray(o) || o[0] !== "kicad_pcb")
    throw new kn(g("The file is not a valid KiCad PCB (.kicad_pcb)."));
  return o;
}
const tl = (e) => Array.isArray(e), lt = (e, t) => e.find((n) => Array.isArray(n) && n[0] === t), vn = (e, t) => e.filter((n) => Array.isArray(n) && n[0] === t), hn = (e, t) => {
  if (!e || typeof e[t] != "string")
    return;
  const n = Number(e[t]);
  return Number.isFinite(n) ? n : void 0;
}, Xt = (e, t) => e && typeof e[t] == "string" ? e[t] : void 0, St = (e) => {
  const t = hn(e, 1), n = hn(e, 2);
  return t !== void 0 && n !== void 0 ? [t, -n] : void 0;
}, mn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function Dr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const o = e[n], r = e[(n + 1) % e.length];
    t += o[0] * r[1] - r[0] * o[1];
  }
  return t / 2;
}
function Qh(e, t, n, o = 16) {
  const r = e[0], s = e[1], i = t[0], a = t[1], c = n[0], l = n[1], b = 2 * (r * (a - l) + i * (l - s) + c * (s - a));
  if (Math.abs(b) < 1e-9)
    return [e, t, n];
  const w = r * r + s * s, $ = i * i + a * a, E = c * c + l * l, y = (w * (a - l) + $ * (l - s) + E * (s - a)) / b, R = (w * (c - i) + $ * (r - c) + E * (i - r)) / b, N = Math.hypot(r - y, s - R), A = Math.atan2(s - R, r - y), P = Math.atan2(a - R, i - y), L = Math.atan2(l - R, c - y), S = (Y) => (Y % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), O = S(P - A), X = S(L - A), ee = O <= X ? X : X - 2 * Math.PI, W = Math.max(4, Math.min(48, Math.ceil(Math.abs(ee) / (2 * Math.PI) * o * 4))), K = [];
  for (let Y = 0; Y <= W; Y++) {
    const oe = A + ee * Y / W;
    K.push([y + N * Math.cos(oe), R + N * Math.sin(oe)]);
  }
  return K[0] = e, K[K.length - 1] = n, K;
}
function em(e, t = 0.08) {
  const n = e.map((r) => [...r]), o = [];
  for (; n.length; ) {
    const r = n.shift();
    let s = !0;
    for (; s; ) {
      s = !1;
      const i = r[r.length - 1], a = r[0];
      if (r.length >= 3 && mn(a, i) <= t)
        break;
      let c = -1, l = t, b = !1;
      for (let w = 0; w < n.length; w++) {
        const $ = n[w], E = mn(i, $[0]), y = mn(i, $[$.length - 1]);
        E <= l && (l = E, c = w, b = !1), y <= l && (l = y, c = w, b = !0);
      }
      if (c >= 0) {
        const w = n.splice(c, 1)[0];
        b && w.reverse(), r.push(...w.slice(1)), s = !0;
      }
    }
    if (r.length >= 4 && mn(r[0], r[r.length - 1]) <= t && r.pop(), r.length >= 3) {
      const i = [];
      for (const a of r)
        (!i.length || mn(i[i.length - 1], a) > 1e-4) && i.push(a);
      i.length >= 3 && mn(i[0], i[i.length - 1]) <= 1e-4 && i.pop(), i.length >= 3 && o.push(i);
    }
  }
  return o;
}
function tm(e, t, n = 48) {
  const o = [];
  for (let r = 0; r < n; r++) {
    const s = 2 * Math.PI * r / n;
    o.push([e[0] + t * Math.cos(s), e[1] + t * Math.sin(s)]);
  }
  return o;
}
function nm(e, t, n = 24) {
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
function rm(e) {
  for (const t of vn(e, "property")) {
    const n = (Xt(t, 1) ?? "").trim().toLowerCase();
    if (n === "height" || n === "height_mm" || n === "3d_height" || n === "z_height") {
      const o = (Xt(t, 2) ?? "").trim().replace(/\s*mm$/i, ""), r = Number(o);
      if (Number.isFinite(r) && r > 0 && r <= 500)
        return r;
    }
  }
}
function om(e, t, n, o) {
  const r = t.toLowerCase(), s = e.toUpperCase();
  return /mountinghole|fiducial|testpoint|logo|silkscreen/.test(r) || /^(H|MH|TP|FID)\d/.test(s) ? 0 : /usb|hdmi|rj45|ethernet|jack|barrel|dc_jack|jst|molex|pinheader|pinsocket|terminalblock|din|sma|bnc/.test(r) || /^(J|CN|CON|P)\d/.test(s) ? /usb_c|usb-c/.test(r) ? 3.5 : 8.5 : /sw_|switch|button|tact|push|slide/.test(r) || /^(SW|BTN|S)\d/.test(s) ? 5 : /relay|transformer|buzzer|speaker|battery|holder/.test(r) ? 10 : /cp_radial|electrolytic|to-220|to-92|dip|sip/.test(r) ? 8 : /qfn|qfp|soic|tssop|ssop|bga|sot|ic|esp32|stm32|atmega|mcu/.test(r) || /^(U|IC)\d/.test(s) ? Math.min(4, Math.max(1.2, Math.min(n, o) * 0.25)) : /led|diode|0402|0603|0805|1206/.test(r) || /^(R|C|L|D|LED|FB|Q)\d/.test(s) ? 1.5 : 2.5;
}
function Fa(e, t) {
  const n = t * Math.PI / 180, o = Math.cos(n), r = Math.sin(n);
  return [e[0] * o - e[1] * r, e[0] * r + e[1] * o];
}
function sm(e, t) {
  const n = t === "bottom" ? [["B.CrtYd"], ["B.Fab"], ["B.SilkS", "B.Silkscreen"]] : [["F.CrtYd"], ["F.Fab"], ["F.SilkS", "F.Silkscreen"]];
  for (const a of n) {
    let c = 1 / 0, l = -1 / 0, b = 1 / 0, w = -1 / 0;
    const $ = (y, R) => {
      y < c && (c = y), y > l && (l = y), R < b && (b = R), R > w && (w = R);
    }, E = (y) => {
      const R = Xt(lt(y, "layer"), 1);
      return R !== void 0 && a.includes(R);
    };
    for (const y of e) {
      if (!tl(y))
        continue;
      const R = y[0];
      if ((R === "fp_line" || R === "fp_rect") && E(y)) {
        const N = St(lt(y, "start")), A = St(lt(y, "end"));
        N && $(N[0], N[1]), A && $(A[0], A[1]);
      } else if (R === "fp_circle" && E(y)) {
        const N = St(lt(y, "center")), A = St(lt(y, "end"));
        if (N && A) {
          const P = mn(N, A);
          $(N[0] - P, N[1] - P), $(N[0] + P, N[1] + P);
        }
      } else if (R === "fp_poly" && E(y)) {
        const N = lt(y, "pts");
        if (N)
          for (const A of vn(N, "xy")) {
            const P = St(A);
            P && $(P[0], P[1]);
          }
      }
    }
    if (Number.isFinite(c) && l - c > 0.1 && w - b > 0.1)
      return { minX: c, maxX: l, minY: b, maxY: w };
  }
  let o = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
  for (const a of vn(e, "pad")) {
    const c = St(lt(a, "at")), l = lt(a, "size"), b = (hn(l, 1) ?? 0) / 2, w = (hn(l, 2) ?? b * 2) / 2;
    c && (o = Math.min(o, c[0] - b), r = Math.max(r, c[0] + b), s = Math.min(s, c[1] - w), i = Math.max(i, c[1] + w));
  }
  return Number.isFinite(o) && r - o > 0.1 && i - s > 0.1 ? { minX: o, maxX: r, minY: s, maxY: i } : null;
}
function Fm(e, t, n = {}) {
  const o = n.maxBytes ?? 16777216, r = typeof t == "string" ? t : new TextDecoder().decode(t);
  if (r.length > o)
    throw new kn(g`The KiCad PCB file exceeds the ${(o / (1024 * 1024)).toFixed(0)} MiB limit.`);
  const s = Hh(r), i = n.minHoleMm ?? 1.2, a = lt(s, "general"), c = n.thicknessMm ?? hn(lt(a ?? [], "thickness"), 1) ?? 1.6;
  if (!(c >= 0.1 && c <= 50))
    throw new kn(g("The KiCad board thickness must lie between 0.1 and 50 mm."));
  const l = [], b = [];
  for (const ne of s) {
    if (!tl(ne))
      continue;
    const re = ne[0];
    if (Xt(lt(ne, "layer"), 1) === "Edge.Cuts") {
      if (re === "gr_rect") {
        const se = St(lt(ne, "start")), me = St(lt(ne, "end"));
        if (se && me) {
          const Oe = Math.min(se[0], me[0]), Ye = Math.max(se[0], me[0]), F = Math.min(se[1], me[1]), _ = Math.max(se[1], me[1]);
          Ye - Oe > 1e-4 && _ - F > 1e-4 && l.push([[Oe, F], [Ye, F], [Ye, _], [Oe, _]]);
        }
      } else if (re === "gr_circle") {
        const se = St(lt(ne, "center")), me = St(lt(ne, "end"));
        if (se && me) {
          const Oe = mn(se, me);
          Oe > 1e-4 && l.push(tm(se, Oe));
        }
      } else if (re === "gr_poly") {
        const se = lt(ne, "pts");
        if (se) {
          const me = vn(se, "xy").map(St).filter((Oe) => !!Oe);
          me.length >= 3 && l.push(me);
        }
      } else if (re === "gr_line") {
        const se = St(lt(ne, "start")), me = St(lt(ne, "end"));
        se && me && mn(se, me) > 1e-5 && b.push([se, me]);
      } else if (re === "gr_arc") {
        const se = St(lt(ne, "start")), me = St(lt(ne, "mid")), Oe = St(lt(ne, "end"));
        if (se && me && Oe)
          b.push(Qh(se, me, Oe));
        else if (se && Oe) {
          const Ye = hn(lt(ne, "angle"), 1);
          if (Ye !== void 0) {
            const F = mn(se, Oe), _ = Math.atan2(Oe[1] - se[1], Oe[0] - se[0]), V = -Ye * Math.PI / 180, $e = Math.max(4, Math.min(48, Math.ceil(Math.abs(V) / (2 * Math.PI) * 64))), U = [];
            for (let he = 0; he <= $e; he++) {
              const ge = _ + V * he / $e;
              U.push([se[0] + F * Math.cos(ge), se[1] + F * Math.sin(ge)]);
            }
            b.push(U);
          }
        }
      }
    }
  }
  if (l.push(...em(b)), !l.length)
    throw new kn(g("The KiCad PCB has no closed board outline on Edge.Cuts."));
  l.sort((ne, re) => Math.abs(Dr(re)) - Math.abs(Dr(ne)));
  const w = l[0], $ = l.slice(1), E = w.map((ne) => ne[0]), y = w.map((ne) => ne[1]), R = Math.min(...E), N = Math.max(...E), A = Math.min(...y), P = Math.max(...y), L = (R + N) / 2, S = (A + P) / 2, O = N - R, X = P - A, ee = (ne) => [Number((ne[0] - L).toFixed(4)), Number((ne[1] - S).toFixed(4))], W = w.map(ee);
  Dr(W) < 0 && W.reverse();
  const K = $.map((ne) => {
    const re = ne.map(ee);
    return Dr(re) > 0 && re.reverse(), re;
  }), Y = [...vn(s, "footprint"), ...vn(s, "module")], oe = [], le = [];
  let te = 0, ue = 0, u = 0;
  for (const ne of Y) {
    const re = Xt(ne, 1) ?? "", H = lt(ne, "at"), se = St(H) ?? [0, 0], me = hn(H, 3) ?? 0, Ye = (Xt(lt(ne, "layer"), 1) ?? "F.Cu") === "B.Cu" ? "bottom" : "top";
    let F = "", _ = "";
    for (const je of vn(ne, "property")) {
      const Ee = Xt(je, 1), Te = Xt(je, 2) ?? "";
      Ee === "Reference" ? F = Te : Ee === "Value" && (_ = Te);
    }
    if (!F || !_)
      for (const je of vn(ne, "fp_text")) {
        const Ee = Xt(je, 1), Te = Xt(je, 2) ?? "";
        Ee === "reference" && !F ? F = Te : Ee === "value" && !_ && (_ = Te);
      }
    for (const je of vn(ne, "pad")) {
      const Ee = Xt(je, 2);
      if (Ee !== "thru_hole" && Ee !== "np_thru_hole")
        continue;
      const Te = lt(je, "drill");
      if (!Te)
        continue;
      const ze = Xt(Te, 1) === "oval", qe = hn(Te, ze ? 2 : 1), Qe = ze ? hn(Te, 3) : void 0;
      if (qe === void 0 || qe <= 0)
        continue;
      if (Math.max(qe, Qe ?? qe) < i) {
        te++;
        continue;
      }
      const We = lt(je, "at"), $t = St(We) ?? [0, 0], xt = hn(We, 3) ?? 0, ot = Fa($t, me), en = se[0] + ot[0] - L, tn = se[1] + ot[1] - S;
      if (ze && Qe !== void 0 && Math.abs(qe - Qe) > 0.05) {
        const An = Math.max(qe, Qe), Vr = Math.min(qe, Qe), Cn = xt + (Qe > qe ? 90 : 0);
        oe.push({
          xMm: Number(en.toFixed(4)),
          yMm: Number(tn.toFixed(4)),
          diameterMm: Vr,
          slotLengthMm: An,
          angleDeg: Number(Cn.toFixed(3)),
          plated: Ee === "thru_hole"
        });
      } else
        oe.push({
          xMm: Number(en.toFixed(4)),
          yMm: Number(tn.toFixed(4)),
          diameterMm: qe,
          plated: Ee === "thru_hole"
        });
    }
    const V = sm(ne, Ye);
    if (!V)
      continue;
    const $e = V.maxX - V.minX, U = V.maxY - V.minY, he = rm(ne), ge = he ?? om(F, re, $e, U);
    if (!(ge > 0))
      continue;
    he !== void 0 ? ue++ : u++;
    const pe = [(V.minX + V.maxX) / 2, (V.minY + V.maxY) / 2], we = Fa(pe, me);
    le.push({
      reference: F || re || "Part",
      value: _,
      footprint: re,
      side: Ye,
      xMm: Number((se[0] + we[0] - L).toFixed(4)),
      yMm: Number((se[1] + we[1] - S).toFixed(4)),
      widthMm: Number($e.toFixed(3)),
      depthMm: Number(U.toFixed(3)),
      heightMm: Number(ge.toFixed(3)),
      heightSource: he !== void 0 ? "property" : "estimated"
    });
  }
  const h = e.replace(/\.kicad_pcb$/i, "").trim() || "KiCad board", p = zr(h);
  p.sketches = {};
  const f = ve(), M = {
    version: 1,
    id: f,
    name: `${h} outline`,
    plane: "XY",
    profile: { kind: "outline", id: ve(), points: W }
  };
  p.sketches[f] = M;
  const T = ve(), D = {
    id: T,
    kind: "extrusion",
    featureVersion: 1,
    sketchId: f,
    distance: c,
    symmetric: !1,
    name: `${h} PCB`,
    color: "#2d7a47",
    transform: ht(),
    reference: !0
  };
  p.nodes[T] = D;
  let G = T;
  const B = [], Z = c + 1;
  for (const ne of K) {
    const re = ve(), H = ve(), se = Dr(ne) < 0 ? [...ne].reverse() : ne;
    p.sketches[H] = {
      version: 1,
      id: H,
      name: "Board cutout",
      plane: "XY",
      profile: { kind: "outline", id: ve(), points: se }
    }, p.nodes[re] = {
      id: re,
      kind: "extrusion",
      featureVersion: 1,
      sketchId: H,
      distance: Z,
      symmetric: !1,
      name: "Board cutout",
      color: "#2d7a47",
      transform: { position: [0, 0, -0.5], rotation: [0, 0, 0], scale: [1, 1, 1] },
      reference: !0
    }, B.push(re);
  }
  for (const ne of oe) {
    const re = ve();
    if (ne.slotLengthMm && ne.slotLengthMm > ne.diameterMm) {
      const H = ve();
      p.sketches[H] = {
        version: 1,
        id: H,
        name: "Slot hole",
        plane: "XY",
        profile: { kind: "outline", id: ve(), points: nm(ne.slotLengthMm, ne.diameterMm) }
      }, p.nodes[re] = {
        id: re,
        kind: "extrusion",
        featureVersion: 1,
        sketchId: H,
        distance: Z,
        symmetric: !1,
        name: "Slot hole",
        color: "#2d7a47",
        transform: { position: [ne.xMm, ne.yMm, -0.5], rotation: [0, 0, ne.angleDeg ?? 0], scale: [1, 1, 1] },
        reference: !0
      };
    } else
      p.nodes[re] = {
        id: re,
        kind: "cylinder",
        radius: ne.diameterMm / 2,
        height: Z,
        segments: 32,
        name: "Board hole",
        color: "#2d7a47",
        transform: { position: [ne.xMm, ne.yMm, c / 2], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      };
    B.push(re);
  }
  if (B.length) {
    const ne = ve();
    p.nodes[ne] = {
      id: ne,
      kind: "boolean",
      operation: "subtract",
      inputs: [T, ...B],
      name: `${h} PCB`,
      color: "#2d7a47",
      transform: ht(),
      reference: !0
    }, G = ne;
  }
  if (p.roots.push(G), le.length) {
    const ne = [];
    for (const re of le) {
      const H = ve(), se = re.side === "top" ? c + re.heightMm / 2 : -re.heightMm / 2;
      p.nodes[H] = {
        id: H,
        kind: "box",
        size: [re.widthMm, re.depthMm, re.heightMm],
        name: re.value ? `${re.reference} (${re.value})` : re.reference,
        color: "#3b4252",
        transform: { position: [re.xMm, re.yMm, se], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      }, ne.push(H);
    }
    if (ne.length === 1)
      p.roots.push(ne[0]);
    else {
      const re = ve();
      p.nodes[re] = {
        id: re,
        kind: "boolean",
        operation: "union",
        inputs: ne,
        name: `${h} components`,
        color: "#3b4252",
        transform: ht(),
        reference: !0
      }, p.roots.push(re);
    }
  }
  return p.version = Math.max(p.version, 16), {
    fragment: dn(p),
    report: {
      fileName: e,
      sizeMm: [Number(O.toFixed(3)), Number(X.toFixed(3)), Number(c.toFixed(3))],
      offsetMm: [Number(L.toFixed(3)), Number(S.toFixed(3))],
      cutoutCount: K.length,
      holeCount: oe.length,
      skippedSmallHoles: te,
      componentCount: le.length,
      explicitHeightCount: ue,
      estimatedHeightCount: u,
      holes: oe,
      components: le
    }
  };
}
function Bm(e) {
  const [t, n, o] = e.sizeMm;
  return `${[
    g`Imported KiCad board ${e.fileName} as reference: ${t.toFixed(1)} × ${n.toFixed(1)} × ${o.toFixed(2)} mm`,
    g`${String(e.holeCount)} holes${e.cutoutCount ? g`, ${String(e.cutoutCount)} cutouts` : ""}`,
    g`${String(e.componentCount)} components (${String(e.explicitHeightCount)} explicit heights, ${String(e.estimatedHeightCount)} estimated)`
  ].join("; ")}.`;
}
export {
  Rs as ATTRIBUTION_3MF_PARTS,
  Vm as BrepFormatError,
  Jm as DEFAULT_FDM_SLICE_SETTINGS,
  xp as DEFAULT_PRINTABILITY_SETTINGS,
  Jp as DEFAULT_VIEW,
  qm as FREECAD_LIMITS_DESKTOP,
  Km as FREECAD_LIMITS_TABLET,
  Ym as FreecadError,
  Gm as GeometryResourceLimitError,
  Wm as IDENTITY_PLACEMENT,
  kn as KicadError,
  Vh as LDRAW_LIMITS_DESKTOP,
  Nm as LDRAW_LIMITS_TABLET,
  Xm as LDRAW_MIRROR_URL,
  Fd as LOST_VOLUME_SHARE,
  Gc as LYL_LIMITS_DESKTOP,
  jm as LYL_LIMITS_TABLET,
  gs as LYL_READER_VERSION,
  gh as LYL_SCHEMAS,
  Pt as LdrawError,
  Pa as LdrawMissingError,
  Jt as LylError,
  Dp as MAX_MANUFACTURING_FINDINGS,
  Rp as MAX_OVERLAP_BODIES,
  vm as MESH_IMPORT_FORMATS,
  Od as MODEL_LIBRARY_MESH_CHECK_VERSION,
  Ao as MODEL_LIBRARY_MESH_MAX_BYTES,
  mr as MODEL_LIBRARY_MESH_MAX_TRIANGLES,
  Mp as PRINTABILITY_CHECK_VERSION,
  _d as RENDER_VIEWS,
  Zm as SLICER_ROLE_INFILL,
  Hm as SLICER_ROLE_INNER_WALL,
  Qm as SLICER_ROLE_OUTER_WALL,
  ep as SLICER_ROLE_SKIN,
  tp as SLICER_ROLE_SKIRT,
  $p as TriangleBvh,
  np as assemblyCutJogs,
  rp as blobSource,
  qp as bookletPdf,
  Np as checkManufacturing,
  Bp as checkMechanism,
  Fu as checkMeshTopology,
  kp as checkMinWall,
  Nd as checkModelLibrarySTL,
  vp as checkPrintability,
  Mm as compareModelChange,
  Gp as composePlacements,
  op as createGeometryKernel,
  $m as describeLoss,
  km as describePieces,
  Sa as encodePNG,
  sp as entriesLdrawLibrary,
  mm as export3MF,
  pm as exportAttributed3MF,
  gm as exportAttributedSTL,
  Lm as exportDocumentLdraw,
  Zh as exportLdrawPart,
  uh as exportMJCF,
  Cm as exportMJCFArchive,
  Cp as exportMeshIssues,
  Kd as exportOBJ,
  Em as exportOBJArchive,
  ph as exportSDF,
  Im as exportSDFArchive,
  jd as exportSTL,
  sh as exportURDF,
  Am as exportURDFArchive,
  ip as firstMaterial,
  Ip as formatExportMeshIssues,
  Bm as formatKicadReport,
  Rm as formatLdrawExport,
  Pm as formatLdrawReport,
  Dm as formatLylReport,
  ap as getBundledFontData,
  Qd as import3MF,
  Yc as importMeshFile,
  qd as importOBJ,
  Gd as importPLY,
  zc as importSTL,
  wm as insertKcadCatalogModel,
  ym as insertModelLibrarySTL,
  bm as insertModelLibrarySource,
  Ys as inspectBodies,
  _p as inspectSurfaceBlends,
  Wp as invertPlacement,
  cp as isFreecadFileName,
  Xp as isIdentityPlacement,
  Td as kcadCatalogFragment,
  Fm as kicadImport,
  Xh as ldrawFileName,
  _m as ldrawImport,
  lp as ldrawLibraryPath,
  qh as ldrawPartName,
  Om as lylImport,
  Gs as massProperties,
  Lp as materialMeasures,
  Up as measureDesign,
  Sm as meshFileFragment,
  Bd as meshPieces,
  up as normalizeFdmSettings,
  fp as openLdrawMirror,
  dp as openZipLdrawLibrary,
  Uc as orientShells,
  Tm as packLdrawModel,
  hp as packedColor,
  Jd as parseMTL,
  Zp as planFreecadImport,
  mp as probeSections,
  Kp as rasterize,
  pp as readBrepTopology,
  gp as readFreecadDocument,
  Oh as readLylMesh,
  wh as readLylProject,
  xm as renderBodies,
  Ep as repairMesh,
  Hp as rotateVector,
  wo as scriptParts,
  yp as sectionFrame,
  Qp as sketchIslands,
  e0 as sketchLoops,
  bp as sliceBodiesForFdm,
  jp as symmetricEigen
};
