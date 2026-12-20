var dl = Object.defineProperty;
var hl = (e, t, n) => t in e ? dl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Pe = (e, t, n) => hl(e, typeof t != "symbol" ? t + "" : t, n);
import { r as Dt, t as g, b8 as Kt, $ as Xt, b9 as xt, aK as xo, ah as Us, ba as Pn, bb as Gr, b2 as fn, bc as Br, bd as Ba, be as ml, aT as ke, bf as pl, bg as gl, bh as pi, bi as Fo, bj as yl, bk as gi, bl as Wr, bm as yi, bn as bi, bo as za, bp as wi, bq as Bo, br as bl, bs as xn, bt as xi, bu as xs, bv as wl, bw as Mo, bx as Ua, by as Ms, bz as xl, bA as Mi, bB as Va, bC as Ml, bD as $l, u as lr, bE as $i, bF as kl, bG as $s, bH as ki, bI as vi, bJ as vl, bK as Sl, bL as El, bM as Al, bN as Ja, bO as qa, bP as Tn, ap as Cl, aa as Il, ab as jl, bQ as Qn, bR as Ol, bS as Vs, bT as Dl, bU as Nl, bV as Tl, bW as Xr, bX as Ka, bY as Ya, bZ as _l, b_ as Si, b$ as Pl, c0 as Rl, c1 as Ei, c2 as Ga, c3 as on, c4 as Ai, c5 as Ll, c6 as Ci, c7 as Zr, c8 as Fl, c9 as Wa, ca as ks, cb as Xa, aC as ut, cc as Ii, cd as Bl, ce as Hr, cf as zl, cg as vs, ch as Ul, ci as zr, cj as Za, ck as Vl, cl as ji, cm as Oi, cn as Di, co as Ni, cp as fo, cq as Ha, cr as Ss, cs as Qa, ct as ec, cu as Jl, b7 as xr, at as Ti, cv as _i, cw as Pi, cx as ql, cy as Kl, cz as Yl, cA as Gl, cB as zo, cC as Wl, cD as Xl, cE as Ri, cF as Li, cG as Zl, cH as Fi, cI as Bi, cJ as zi, cK as Ui, cL as Hl, cM as Ql, cN as eu, cO as tu, cP as Vi, cQ as nu, cR as Ji, cS as qi, cT as ru, cU as ou, cV as su, cW as iu, cX as au, aY as Ki, cY as cu, cZ as lu, c_ as uu, c$ as fu, d0 as du, d1 as hu, d2 as mu, d3 as tc, d4 as nc, d5 as pu, d6 as gu, d7 as yu, d8 as bu, d9 as wu, da as xu, db as rc, dc as oc, au as Mu, dd as $u, de as ku, df as vu, N as Js, dg as sc, ae as ic, dh as Su, a3 as Eu, di as pr, a0 as fr, dj as ho, dk as ac, dl as qs, dm as Dr, dn as Yi, dp as Au, dq as Cu, dr as Iu, ds as ju, dt as Ou, du as Ht, dv as gr, dw as cc, dx as Du, dy as Nu, dz as Tu, z as _u, dA as lc, aS as Ks, w as Pu, e as Ru, dB as Zt, dC as Lu, dD as Jt, dE as Fu, dF as Gi, dG as uc, dH as fc, dI as _t, dJ as Bu, dK as kn, dL as Es, dM as zu, dN as Uu, dO as Uo, dP as _r, dQ as Vu, dR as Ju, dS as qu, dT as Ku, dU as Yu, o as Wi } from "./geometry.worker-azjSa1ZN.js";
import { aW as zm, dV as Um, aQ as Vm, dW as Jm, aR as qm, dX as Km, F as Ym, dY as Gm, a as Wm, c as Xm, S as Zm, b as Hm, d as Qm, dZ as ep, d_ as tp, d$ as np, e0 as rp, e1 as op, e2 as sp, e3 as ip, e4 as ap, n as cp, e5 as lp, e6 as up, e7 as fp, e8 as dp, aV as hp, aP as mp, e9 as pp, ea as gp } from "./geometry.worker-azjSa1ZN.js";
import { D as bp, P as wp, T as xp, b as Mp, c as $p } from "./printability-DzdRBoa5.js";
import { t as Gu, b as As, a as Wu, m as dc, S as Xu, c as Zu, w as Hu, n as Qu } from "./mesh-repair-sFuxXHNY.js";
import { r as vp } from "./mesh-repair-sFuxXHNY.js";
import { inspectBodies as Ys, massProperties as Gs } from "./inspect-DRgbMc3-.js";
import { exportMeshIssues as Ep, formatExportMeshIssues as Ap, symmetricEigen as Cp } from "./inspect-DRgbMc3-.js";
import { MAX_MANUFACTURING_FINDINGS as jp, checkManufacturing as Op } from "./manufacturing-BeQ-GhYB.js";
import { inspectSurfaceBlends as Np } from "./blends-CaAhsHKX.js";
import { MAX_OVERLAP_BODIES as _p, materialMeasures as Pp } from "./materials-CN9CC_pL.js";
import { checkMechanism as Lp } from "./mechanism-CIPCzUw9.js";
import { measureDesign as Bp } from "./design-measure-Eqkh0933.js";
import { D as Up, b as Vp, r as Jp } from "./booklet-Kd82O-sO.js";
import { c as Kp, i as Yp, a as Gp, p as Wp, r as Xp, s as Zp, b as Hp } from "./exact/index-CfnGjAKw.js";
const ef = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]), Et = (e) => !!e && typeof e == "object" && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
function Ue(e) {
  throw new Error(`Invalid session command: ${e}`);
}
const qn = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(e) && !ef.has(e);
function an(e, t) {
  Object.keys(e).some((n) => !t.includes(n)) && Ue("unsupported property");
}
function Xi(e) {
  (!Array.isArray(e) || e.length > 2e3 || !Array.from(e).every(qn) || new Set(e).size !== e.length) && Ue("expected distinct object identifiers");
}
function tf(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  function o(r) {
    if (!(r === null || typeof r == "string" || typeof r == "boolean")) {
      if (typeof r == "number") {
        Number.isFinite(r) || Ue("numbers must be finite");
        return;
      }
      !Array.isArray(r) && !Et(r) && Ue("values must be JSON data"), n.push({ value: r });
    }
  }
  for (o(e); n.length; ) {
    const r = n.pop();
    if (r.exit) {
      t.delete(r.value);
      continue;
    }
    t.has(r.value) && Ue("values must not be cyclic"), t.add(r.value), n.push({ value: r.value, exit: !0 });
    for (const s of Array.isArray(r.value) ? r.value : Object.values(r.value))
      o(s);
  }
}
function Zi(e) {
  (!Et(e) || typeof e.present != "boolean") && Ue("expected a before/after value"), an(e, e.present ? ["present", "value"] : ["present"]), e.present && (Object.hasOwn(e, "value") || Ue("missing value"), tf(e.value));
}
const hc = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,96}$/.test(e);
function Hi(e) {
  (!Array.isArray(e) || e.length > 2e3) && Ue("expected joint relationships");
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    Et(n) || Ue("expected joint relationship"), an(n, ["id", "bodyA", "bodyB"]), (!hc(n.id) || t.has(n.id) || !qn(n.bodyA) || !qn(n.bodyB) || n.bodyA === n.bodyB) && Ue("invalid joint relationship"), t.add(n.id);
}
const nf = /^[A-Za-z0-9@][A-Za-z0-9@/._+-]{0,127}$/;
function mc(e) {
  Et(e) || Ue("expected kernel identity"), an(e, ["id", "package", "version"]), [e.id, e.package, e.version].every((t) => typeof t == "string" && nf.test(t)) || Ue("invalid kernel identity");
}
function rf(e) {
  if (Et(e) || Ue("expected command context"), an(e, ["sketchJoints", "bodyOperations", "kernel"]), e.sketchJoints === void 0 && e.bodyOperations === void 0 && e.kernel === void 0 && Ue("expected command read dependencies"), e.kernel !== void 0 && mc(e.kernel), e.sketchJoints !== void 0) {
    (!Array.isArray(e.sketchJoints) || !e.sketchJoints.length || e.sketchJoints.length > 256) && Ue("expected sketch joint context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.sketchJoints)
      Et(n) || Ue("expected sketch joint context"), an(n, ["sketchId", "joints"]), (!qn(n.sketchId) || t.has(n.sketchId)) && Ue("expected distinct sketch identifiers"), t.add(n.sketchId), Hi(n.joints);
  }
  if (e.bodyOperations !== void 0) {
    (!Array.isArray(e.bodyOperations) || !e.bodyOperations.length || e.bodyOperations.length > 2e3) && Ue("expected body operation context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.bodyOperations) {
      Et(n) || Ue("expected body operation context"), an(n, ["bodyId", "kind", "joints", "tracers"]), (!qn(n.bodyId) || t.has(n.bodyId) || n.kind !== "mirror" && n.kind !== "pattern") && Ue("expected distinct body operation identifiers"), t.add(n.bodyId), Hi(n.joints), (!Array.isArray(n.tracers) || n.tracers.length > 32) && Ue("expected tracer relationships");
      const o = /* @__PURE__ */ new Set();
      for (const r of n.tracers)
        Et(r) || Ue("expected tracer relationship"), an(r, ["id", "bodyId"]), (!hc(r.id) || o.has(r.id) || !qn(r.bodyId)) && Ue("invalid tracer relationship"), o.add(r.id);
    }
  }
}
function $o(e) {
  if ((!Et(e) || e.version !== 1) && Ue("unsupported command version"), e.kind === "undo" || e.kind === "redo")
    return an(e, ["version", "kind"]), { version: 1, kind: e.kind };
  if (e.kind === "select")
    return an(e, ["version", "kind", "ids"]), Xi(e.ids), { version: 1, kind: "select", ids: [...e.ids] };
  e.kind !== "apply" && Ue("unknown command kind"), an(e, ["version", "kind", "projectId", "label", "changes", "selection", "context"]), (!qn(e.projectId) || typeof e.label != "string") && Ue("missing project identity or label"), Xi(e.selection), e.context !== void 0 && rf(e.context), (!Array.isArray(e.changes) || !e.changes.length) && Ue("expected document changes");
  const t = [];
  for (const r of e.changes) {
    Et(r) || Ue("expected a property change"), an(r, ["path", "before", "after"]);
    const s = r.path;
    (!Array.isArray(s) || !s.length || s.length > 128 || !Array.from(s).every((i) => typeof i == "string")) && Ue("invalid property path"), s[0] === "id" && Ue("commands must preserve the project identity"), Zi(r.before), Zi(r.after), pn(r.before, r.after) && Ue("empty property change"), t.push(s);
  }
  const n = t.map((r) => JSON.stringify(r)).sort();
  new Set(n).size !== n.length && Ue("duplicate property path");
  const o = new Set(n);
  for (const r of t)
    for (let s = 1; s < r.length; s++)
      o.has(JSON.stringify(r.slice(0, s))) && Ue("overlapping property paths");
  return structuredClone(e);
}
function of(e) {
  const t = $o(e);
  return t.kind === "undo" || t.kind === "redo" ? t.kind : t.kind === "select" ? `select ${JSON.stringify(t.ids)}` : `apply ${JSON.stringify(t)}`;
}
function sf(e) {
  const t = /^(\S+)(?:\s+([\s\S]*))?$/.exec(e.trim());
  t || Ue("expected a command");
  const n = t[1].toLowerCase(), o = t[2];
  if (n === "undo" || n === "redo")
    return o && Ue(`${n} does not accept arguments`), { version: 1, kind: n };
  n !== "apply" && n !== "select" && Ue("expected apply, select, undo or redo"), o || Ue("missing JSON arguments");
  let r;
  try {
    r = JSON.parse(o);
  } catch {
    Ue("malformed JSON arguments");
  }
  if (n === "select")
    return $o({ version: 1, kind: "select", ids: r });
  const s = $o(r);
  return s.kind !== "apply" && Ue("apply requires a document command"), s;
}
const pc = (e) => JSON.parse(JSON.stringify(e)), Qi = (e) => e === void 0 ? { present: !1 } : { present: !0, value: pc(e) };
function pn(e, t) {
  if (e === t)
    return !0;
  const n = (a) => typeof a == "number" && !Number.isFinite(a) ? null : a && typeof a == "object" && !Array.isArray(a) && !Et(a) ? pc(a) : a, o = n(e), r = n(t);
  if (o === r)
    return !0;
  if (Array.isArray(o) || Array.isArray(r)) {
    if (!Array.isArray(o) || !Array.isArray(r) || o.length !== r.length)
      return !1;
    for (let a = 0; a < o.length; a++)
      if (!pn(o[a] === void 0 ? null : o[a], r[a] === void 0 ? null : r[a]))
        return !1;
    return !0;
  }
  if (!Et(o) || !Et(r))
    return !1;
  const s = Object.keys(o).filter((a) => o[a] !== void 0), i = Object.keys(r).filter((a) => r[a] !== void 0);
  return s.length === i.length && s.every((a) => Object.hasOwn(r, a) && pn(o[a], r[a]));
}
function gc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(r) {
    if (n.has(r))
      return n.get(r);
    const s = e.nodes[r], i = !!s && (s.kind === "extrusion" || s.kind === "revolution" ? s.sketchId === t : Dt(s).some(o));
    return n.set(r, i), i;
  }
  return (e.joints ?? []).filter((r) => o(r.bodyA) || o(r.bodyB)).map(({ id: r, bodyA: s, bodyB: i }) => ({ id: r, bodyA: s, bodyB: i })).sort((r, s) => r.id < s.id ? -1 : r.id > s.id ? 1 : 0);
}
function yc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(s) {
    if (n.has(s))
      return n.get(s);
    const i = s === t || Dt(e.nodes[s]).some(o);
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
function af(e, t, n, o, r) {
  e.id !== t.id && Ue("commands must preserve the project identity");
  const s = [];
  function i(l, b, w) {
    if (!pn(l, b)) {
      if (Et(l) && Et(b) && w.length < 128) {
        for (const $ of /* @__PURE__ */ new Set([...Object.keys(l), ...Object.keys(b)]))
          i(Object.hasOwn(l, $) ? l[$] : void 0, Object.hasOwn(b, $) ? b[$] : void 0, [...w, $]);
        return;
      }
      s.push({ path: w, before: Qi(l), after: Qi(b) });
    }
  }
  i(e, t, []);
  const a = Object.entries(e.sketches ?? {}).filter(([l, b]) => !pn(b, t.sketches?.[l])).map(([l]) => ({ sketchId: l, joints: gc(e, l) })), c = Object.values(e.nodes).flatMap((l) => l.kind !== "mirror" && l.kind !== "pattern" || pn(ea(l), ea(t.nodes[l.id])) ? [] : [{ bodyId: l.id, kind: l.kind, ...yc(e, l.id) }]);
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
    if (!Et(n) || !Object.hasOwn(n, o))
      throw new Error(`Recorded command is stale at ${t.join(".")}`);
    n = n[o];
  }
  if (!Et(n))
    throw new Error(`Recorded command is stale at ${t.join(".")}`);
  return { parent: n, key: t[t.length - 1] };
}
function cf(e, t = {}) {
  const n = e.context?.kernel;
  if (!n)
    return;
  const o = (t.kernels ?? []).find((r) => r.id === n.id && r.package === n.package);
  if (!o)
    throw new Error(`Recorded command was built with the ${n.id} kernel (${n.package} ${n.version}), which this host does not provide`);
  if (o.version !== n.version)
    throw new Error(`Recorded command is stale: it was built with ${n.package} ${n.version}, but this host has ${o.version}`);
}
function lf(e, t, n = {}) {
  if (t.projectId !== e.id)
    throw new Error("Recorded command belongs to a different project");
  cf(t, n);
  for (const r of t.context?.sketchJoints ?? [])
    if (!e.sketches || !Object.hasOwn(e.sketches, r.sketchId) || !pn(gc(e, r.sketchId), r.joints))
      throw new Error(`Recorded command is stale: joint relationships changed for sketch ${r.sketchId}`);
  for (const r of t.context?.bodyOperations ?? [])
    if (e.nodes[r.bodyId]?.kind !== r.kind || !pn(yc(e, r.bodyId), { joints: r.joints, tracers: r.tracers }))
      throw new Error(`Recorded command is stale: joint or tracer relationships changed for ${r.kind} ${r.bodyId}`);
  for (const r of t.changes) {
    const { parent: s, key: i } = ta(e, r.path), a = Object.hasOwn(s, i) ? s[i] : void 0;
    if (r.before.present ? a === void 0 || !pn(a, r.before.value) : a !== void 0)
      throw new Error(`Recorded command is stale at ${r.path.join(".")}`);
  }
  const o = structuredClone(e);
  for (const r of t.changes) {
    const { parent: s, key: i } = ta(o, r.path);
    r.after.present ? Object.defineProperty(s, i, { value: structuredClone(r.after.value), enumerable: !0, writable: !0, configurable: !0 }) : delete s[i];
  }
  return o.id !== e.id && Ue("commands must preserve the project identity"), (!Et(o.nodes) || !t.selection.every((r) => Object.hasOwn(o.nodes, r))) && Ue("selection refers to a missing object"), o;
}
function na(e, t) {
  const n = of(e);
  function o(r) {
    if (!(!r || typeof r != "object" || Object.isFrozen(r))) {
      Object.freeze(r);
      for (const s of Object.values(r))
        o(s);
    }
  }
  return o(e), Object.freeze({ command: e, text: n, summary: t });
}
const ra = 1e4, Vo = (e, t) => `${Math.round(e * ra)},${Math.round(t * ra)}`, Pr = (e) => {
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
function uf(e, t = 1e-3) {
  const n = e.map(([r, s]) => [Pr(r), Pr(s)]);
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
function ff(e, t) {
  if (e.length < 12 || t.length < 12 || t.length % 3 !== 0)
    throw new Error(g("This mesh has too few triangles to convert to a solid."));
  let n = 1 / 0, o = -1 / 0;
  for (let N = 2; N < e.length; N += 3) {
    const C = e[N];
    C < n && (n = C), C > o && (o = C);
  }
  const r = o - n;
  if (!(r >= 0.05 && r <= 1e5))
    throw new Error(g("This mesh is too flat or out of range to convert to an extrusion solid."));
  const s = Math.max(1e-3, r * 1e-4), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  let c = 0, l = 0, b = 0;
  const w = (N, C) => {
    const R = `${C}|${N}`, F = a.get(R) ?? 0;
    if (F > 0)
      F === 1 ? a.delete(R) : a.set(R, F - 1);
    else {
      const v = `${N}|${C}`;
      a.set(v, (a.get(v) ?? 0) + 1);
    }
  };
  for (let N = 0; N < t.length; N += 3) {
    const C = t[N] * 3, R = t[N + 1] * 3, F = t[N + 2] * 3, v = e[C], j = e[C + 1], X = e[C + 2], ee = e[R], W = e[R + 1], q = e[R + 2], Y = e[F], oe = e[F + 1], ce = e[F + 2], te = ee - v, ue = W - j, u = q - X, h = Y - v, p = oe - j, f = ce - X, M = ue * f - u * p, T = u * h - te * f, O = te * p - ue * h, G = Math.hypot(M, T, O);
    if (G < 1e-10)
      continue;
    const z = O / G;
    if (z > 0.995 && Math.abs(X - o) <= s && Math.abs(q - o) <= s && Math.abs(ce - o) <= s) {
      c++;
      const Z = Vo(v, j), J = Vo(ee, W), ne = Vo(Y, oe);
      i.has(Z) || i.set(Z, [v, j]), i.has(J) || i.set(J, [ee, W]), i.has(ne) || i.set(ne, [Y, oe]), Z !== J && w(Z, J), J !== ne && w(J, ne), ne !== Z && w(ne, Z);
    } else if (z < -0.995 && Math.abs(X - n) <= s && Math.abs(q - n) <= s && Math.abs(ce - n) <= s)
      l++;
    else if (Math.abs(z) < 0.02)
      b++;
    else
      throw new Error(g("This mesh is not a flat Z-extrusion (prismatic shape) and cannot be converted automatically."));
  }
  if (!c || !l || !b)
    throw new Error(g("This mesh is missing top, bottom, or side walls needed for prismatic conversion."));
  const $ = /* @__PURE__ */ new Map();
  for (const [N, C] of a) {
    const [R, F] = N.split("|");
    for (let v = 0; v < C; v++) {
      const j = $.get(R);
      j ? j.push(F) : $.set(R, [F]);
    }
  }
  const S = [];
  for (; $.size; ) {
    const N = $.keys().next().value, C = [N];
    let R = N;
    for (let v = 0; v < 4096; v++) {
      const j = $.get(R);
      if (!j || !j.length)
        throw new Error(g("The mesh top boundary is not closed and cannot be converted to an extrusion solid."));
      const X = j.pop();
      if (j.length || $.delete(R), X === N)
        break;
      C.push(X), R = X;
    }
    if (C.length < 3)
      continue;
    const F = uf(C.map((v) => i.get(v)));
    F.length >= 3 && S.push(F);
  }
  const y = S.filter((N) => oa(N) > 1e-6), L = S.filter((N) => oa(N) < -1e-6);
  if (y.length !== 1)
    throw new Error(g("Prismatic conversion currently supports meshes with a single outer contour."));
  if (L.length > 15)
    throw new Error(g("Prismatic conversion supports at most 15 interior holes."));
  if (y[0].length > 256 || L.some((N) => N.length > 256))
    throw new Error(g("The extracted 2D contour exceeds 256 corners."));
  return { zMin: Pr(n), zMax: Pr(o), height: Pr(r), outer: y[0], holes: L };
}
const Jo = /* @__PURE__ */ new WeakMap();
function Ws(e) {
  if (Jo.has(e))
    return Jo.get(e);
  let t;
  try {
    const n = Xt(e);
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
function df(e, t) {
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
function hf(e) {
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
    const s = Object.values(e.nodes).find((i) => Dt(i).includes(o));
    if (!s)
      break;
    n.push(s.id), o = s.id;
  }
  return n;
}
function mf(e, t, n, o = 0) {
  const r = structuredClone(e), s = r.nodes[t];
  if (!s)
    throw new Error(g`Step not found: ${t}`);
  const i = s.kind === "boolean" ? s.inputs[o] : hf(s);
  if (i) {
    const l = n(i);
    return r.nodes[l.id] = l, s.kind === "boolean" ? s.inputs = s.inputs.map((b, w) => w === o ? l.id : b) : (s.kind === "exact-feature" || s.kind === "mirror" || s.kind === "pattern" || s.kind === "split") && (s.source = l.id), { document: r, insertedId: l.id, downstream: [t, ...ko(r, t)] };
  }
  const a = n(t);
  r.nodes[a.id] = a;
  const c = Object.values(r.nodes).find((l) => l.id !== a.id && Dt(l).includes(t));
  return c ? (c.kind === "boolean" ? c.inputs = c.inputs.map((l) => l === t ? a.id : l) : c.kind === "exact-feature" ? (c.source === t && (c.source = a.id), c.others && (c.others = c.others.map((l) => l === t ? a.id : l))) : (c.kind === "mirror" || c.kind === "pattern" || c.kind === "split") && c.source === t && (c.source = a.id), { document: r, insertedId: a.id, downstream: [c.id, ...ko(r, c.id)] }) : (r.roots = r.roots.map((l) => l === t ? a.id : l), { document: r, insertedId: a.id, downstream: [] });
}
function Nr(e) {
  return e ? e.kind === "mirror" || e.kind === "pattern" || e.kind === "split" || e.kind === "exact-feature" && !e.others?.length : !1;
}
function pf(e, t, n) {
  const o = structuredClone(e), r = o.nodes[t];
  if (!Nr(r))
    throw new Error(g("Only single-input feature steps (mirror, pattern, split, exact feature) can be reordered."));
  let s, i;
  if (n === "earlier")
    s = r.source, i = t;
  else {
    const w = Object.values(o.nodes).find(($) => Nr($) && $.source === t);
    if (!w)
      throw new Error(g("This step is already at the end of its feature chain."));
    s = t, i = w.id;
  }
  const a = o.nodes[s], c = o.nodes[i];
  if (!Nr(a) || !Nr(c))
    throw new Error(g("Cannot reorder past a base solid or multi-input feature."));
  const l = a.source, b = Object.values(o.nodes).find((w) => w.id !== s && w.id !== i && Dt(w).includes(i));
  c.source = l, a.source = i, b ? b.kind === "boolean" ? b.inputs = b.inputs.map((w) => w === i ? s : w) : b.kind === "exact-feature" ? (b.source === i && (b.source = s), b.others && (b.others = b.others.map((w) => w === i ? s : w))) : (b.kind === "mirror" || b.kind === "pattern" || b.kind === "split") && b.source === i && (b.source = s) : o.roots = o.roots.map((w) => w === i ? s : w);
  for (const w of [i, s, ...ko(o, s)]) {
    const $ = o.nodes[w];
    $?.kind === "exact-feature" && "display" in $ && delete $.display;
  }
  return o;
}
function gf(e, t) {
  const [n, o, r] = e.scale, s = Math.abs(n - o) < 1e-9 && Math.abs(o - r) < 1e-9, i = t.rotation.some((w) => Math.abs(w) > 1e-9);
  if (!s && i)
    throw new Error(g("The feature was stretched after it was made, so it cannot be removed. Reset its scale first."));
  const a = xo(e.rotation), c = xo(t.rotation), l = [0, 1, 2].flatMap((w) => [0, 1, 2].map(($) => a[3 * w] * c[$] + a[3 * w + 1] * c[3 + $] + a[3 * w + 2] * c[6 + $])), b = e.rotation.every((w) => w === 0) ? [...t.rotation] : i ? Us(l) : [...e.rotation];
  return { position: Pn(t.position, e), rotation: b, scale: t.scale.map((w, $) => w * e.scale[$]) };
}
function yf(e, t) {
  const n = e.nodes[t];
  if (n?.kind !== "exact-feature")
    throw new Error(g("Select an exact feature"));
  const o = e.nodes[n.source], r = e.roots.indexOf(t), s = (b) => b === t ? o.id : Array.isArray(b) ? b.map(s) : b && typeof b == "object" ? Object.fromEntries(Object.entries(b).map(([w, $]) => [w, s($)])) : b, { physics: i, role: a, ...c } = o, l = new Set(e.roots.filter((b) => b !== t).map((b) => e.nodes[b].name));
  e.nodes[o.id] = {
    ...c,
    color: n.color,
    transform: gf(n.transform, o.transform),
    ...n.physics ? { physics: n.physics } : {},
    ...n.role ? { role: n.role } : {},
    ...r >= 0 ? { name: xt(o.name, l) } : {}
  };
  for (const b of Object.values(e.nodes))
    b.id !== t && ("source" in b && b.source === t || Dt(b).includes(t)) && (e.nodes[b.id] = { ...b, ..."source" in b && b.source === t ? { source: o.id } : {}, ..."inputs" in b ? { inputs: b.inputs.map((w) => w === t ? o.id : w) } : {} });
  r >= 0 && (e.roots[r] = o.id), delete e.nodes[t];
  for (const b of n.others ?? [])
    !e.roots.includes(b) && !Object.values(e.nodes).some((w) => Dt(w).includes(b)) && e.roots.splice(r >= 0 ? e.roots.indexOf(o.id) + 1 : e.roots.length, 0, b);
  e.parametric && (e.parametric.bindings = e.parametric.bindings.filter((b) => b.nodeId !== t));
  for (const b of ["assembly", "joints", "tracers", "drawings"])
    e[b] && (e[b] = s(e[b]));
  return o.id;
}
function $c(e, t, n) {
  const o = [];
  for (const s of e) {
    const i = { ...structuredClone(s), id: ke(), bodyA: t.get(s.bodyA), bodyB: t.get(s.bodyB) };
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
function ze(e, t) {
  if (!(e.version >= t)) {
    if (xn(e), e.version < 6 && Object.hasOwn(e, "modelSource"))
      throw new Error(g("Legacy modelSource data cannot be overwritten"));
    Tn(e), e.version = t;
  }
}
function Jn(e, t) {
  if ($s(t).some((n) => Dl(n.relations)) && ze(e, Nl), t.kind === "region" && t.edgeMatches !== void 0)
    ze(e, 38);
  else if (t.kind === "region" && t.placements !== void 0)
    ze(e, Array.isArray(t.placements) && t.placements.some((n) => n?.referenceEdge !== void 0 || n?.targetEdge !== void 0) ? 37 : 36);
  else if (t.kind === "region" && Tl(t))
    ze(e, 35);
  else if (t.kind === "outline" && t.relations !== void 0) {
    const n = new Set(t.relations.map((o) => o.kind));
    ze(e, n.has("arc-tangent") ? 34 : n.has("tangent") ? 33 : n.has("radius") ? 32 : 31);
  } else t.kind === "path" ? ze(e, t.segmentConstraints !== void 0 ? 28 : t.anchors !== void 0 || t.vertexIds !== void 0 ? 16 : 15) : e.version < 3 && (e.version = 3);
}
function sa(e, t, n, o, r) {
  return ze(e, 12), e.nodes[t] = {
    id: t,
    kind: "revolution",
    featureVersion: 1,
    sketchId: n,
    angle: o.angle,
    ...o.axisOffset === void 0 ? {} : { axisOffset: o.axisOffset },
    name: xt(g("Revolution"), new Set(e.roots.map((s) => e.nodes[s].name))),
    color: "#eea52b",
    transform: { ...ut(), position: r }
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
}, Cs = (e, t) => e === "thicken" ? g`Thickened ${t}` : e === "join" ? g`Join of ${t}` : e === "split" ? g`${t}, cut` : e === "sheet-fillet" ? g`Fillet of ${t}` : e === "trim" ? g`${t} trimmed` : e === "extend" ? g`${t} extended` : e === "fillet" ? g`Fillet of ${t}` : e === "chamfer" ? g`Chamfer of ${t}` : e === "shell" ? g`Shell of ${t}` : e === "draft" ? g`Draft of ${t}` : e === "sheet" ? g`Sheet of ${t}` : e === "flange" ? g("Flange") : e === "bend" ? g("Bend") : e === "hem" ? g("Hem") : e === "extrude" ? g`Extrusion on ${t}` : e === "cut" ? g`Cut in ${t}` : g("Cut-out"), Is = (e) => Qa(e) ? fo : ec(e) ? Ha : pu(e) ? fu : gu(e) ? du : yu(e) ? hu : bu(e) ? mu : wu(e) ? Ss : xu(e) ? Ms : rc(e) ? tc : oc(e) ? Mo : Mu(e.edges) ? nc : 41;
function Mr(e, t, n) {
  const { kind: o, source: r } = n, s = e.nodes[r], i = e.roots.indexOf(r), a = kc(o);
  if (i < 0 || !s || s.reference)
    throw new Error(a.selection);
  if (e.joints?.some((b) => b.bodyA === r || b.bodyB === r))
    throw new Error(a.joints);
  if (e.tracers?.some((b) => b.bodyId === r))
    throw new Error(a.tracers);
  ze(e, o === "mirror" ? 13 : o === "pattern" ? 14 : Is(n));
  const c = s.physics, l = o === "mirror" ? g`Mirror of ${s.name}` : o === "pattern" ? g`Pattern of ${s.name}` : Cs(n.operation, s.name);
  return e.nodes[t] = {
    ...n,
    id: t,
    name: xt(l, new Set(e.roots.map((b) => e.nodes[b].name))),
    color: s.color,
    transform: ut(),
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
function $r(e, t, n) {
  Dn(e, t);
  const o = kc(n), r = (s, i = /* @__PURE__ */ new Set()) => s === t ? !0 : i.has(s) ? !1 : (i.add(s), Dt(e.nodes[s]).some((a) => r(a, i)));
  if (e.joints?.some((s) => r(s.bodyA) || r(s.bodyB)))
    throw new Error(o.joints);
  if (e.tracers?.some((s) => r(s.bodyId)))
    throw new Error(o.tracers);
}
const vc = (e, t, n) => t === n || Dt(e.nodes[t]).some((o) => vc(e, o, n));
function er(e) {
  return Object.fromEntries(vs.filter((t) => e[t] !== void 0).map((t) => [t, structuredClone(e[t])]));
}
const mo = (e) => ({
  ...e,
  ...e.provenance !== void 0 ? { provenance: structuredClone(e.provenance) } : {},
  transform: { position: [...e.transform.position], rotation: [...e.transform.rotation], scale: [...e.transform.scale] },
  ...e.kind === "box" ? { size: [...e.size] } : {},
  ...e.kind === "boolean" ? { inputs: [...e.inputs] } : {},
  ...e.kind === "split" ? { normal: [...e.normal] } : {}
}), bf = (e, t) => e.kind === "mesh" && t.kind === "mesh" ? e.positions !== t.positions && (e.positions.length !== t.positions.length || !e.positions.every((n, o) => n === t.positions[o])) || e.indices !== t.indices && (e.indices.length !== t.indices.length || !e.indices.every((n, o) => n === t.indices[o])) ? !1 : Kt({ ...e, positions: null, indices: null }, { ...t, positions: null, indices: null }) : Kt(e, t);
function qo(e, t) {
  for (const n of Object.keys(e))
    delete e[n];
  for (const [n, o] of Object.entries(t))
    Object.defineProperty(e, n, { value: o, enumerable: !0, writable: !0, configurable: !0 });
}
function Dn(e, t) {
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
      return Dt(i).some(r);
    };
    if (r(n.id))
      throw new Error(g`Edit ${n.name} through its shape parameters, or detach its generator first`);
  }
}
function po(e, t) {
  const n = (o) => {
    const r = e.nodes[o];
    return Vs(r) ? r.sketchId === t : Dt(r).some(n);
  };
  if (e.joints?.some((o) => n(o.bodyA) || n(o.bodyB)))
    throw new Error(g("Detach joints before editing their sketches"));
}
function kr(e, t, n) {
  const o = e.sketches?.[t];
  if (!o)
    throw new Error(g("Sketch does not exist"));
  po(e, t);
  const r = { ...o, ...structuredClone(n) };
  if (r.profile.id !== o.profile.id || r.profile.kind !== o.profile.kind)
    throw new Error(g("Keep sketch profile identity and kind when editing"));
  n.profile && (Jn(e, r.profile), Ol(o.profile, r.profile, ke)), r.artworkProfile !== void 0 && e.version < 40 ? e.version = 40 : r.artworkSourceId !== void 0 && e.version < 39 && (e.version = 39), e.sketches[t] = r;
}
function Ko(e) {
  const t = [];
  for (const [n, o] of Object.entries(e.sketches ?? {})) {
    if (o.profile?.kind !== "region" || o.profile.placements === void 0)
      continue;
    const r = El(o.profile, (s) => lr(s, e));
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
    const a = ki(o, (w) => lr(w, t), (w) => lr(w, t, "deg"));
    if (i && Kt(a, ki(o, (w) => lr(w, e), (w) => lr(w, e, "deg"))))
      return [];
    const c = { points: o.points, constraints: a.filter((w) => !vi(w)) }, l = a.filter(vi), b = Va(c, o.points);
    return b && vl(o.points, o.bulges, l) ? [] : [{ sketch: n, profile: o, request: c, curves: l, chordsSatisfied: b }];
  }));
}
function ia(e, t, n, o, r = !1) {
  const s = new Map(Object.keys(t.nodes).map((b) => [b, ke()]));
  Math.max(e.version, t.version) >= 5 && (xn(e), xn(t)), t.version >= 8 && e.version < 8 && Tn(e), !e.roots.length && e.simulation === void 0 && t.version >= 8 && t.simulation && (e.simulation = structuredClone(t.simulation)), e.version = Math.max(e.version, t.version);
  const i = new Map((t.version >= 5 ? t.provenance?.records ?? [] : []).map((b) => [b.id, ke()]));
  t.version >= 5 && t.provenance && (e.provenance = { version: 1, records: [...e.provenance?.records ?? [], ...t.provenance.records.map((b) => ({ ...structuredClone(b), id: i.get(b.id) }))] });
  const a = new Map(Object.keys(t.sketches ?? {}).map((b) => [b, ke()]));
  for (const [b, w] of Object.entries(t.sketches ?? {})) {
    e.sketches ?? (e.sketches = {});
    const $ = structuredClone(w);
    $.id = a.get(b), $.profile.id = ke(), delete $.artworkSourceId, delete $.artworkProfile, typeof $.plane == "object" && "face" in $.plane && ($.plane = { face: Xa($.plane.face, (S) => s.get(S)) }), e.sketches[$.id] = $;
  }
  const c = new Set(e.roots.map((b) => e.nodes[b].name));
  for (const [b, w] of Object.entries(t.nodes)) {
    const $ = mo(w);
    t.version >= 5 && $.provenance && ($.provenance = $.provenance.map((S) => i.get(S))), $.id = s.get(b), Vs($) && ($.sketchId = a.get($.sketchId)), $.kind === "exact-feature" && $.sketchId && ($.sketchId = a.get($.sketchId)), $.kind === "boolean" && ($.inputs = $.inputs.map((S) => s.get(S))), ($.kind === "mirror" || $.kind === "split" || $.kind === "pattern" || $.kind === "exact-feature" || $.kind === "instance") && ($.source = s.get($.source)), $.kind === "exact-feature" && Object.assign($, ks($, (S) => s.get(S))), t.roots.includes(b) && n($), e.nodes[$.id] = $;
  }
  t.parametric || Wa(t, e, s);
  const l = t.roots.map((b) => s.get(b));
  e.roots.push(...l);
  for (const b of l)
    e.nodes[b].name = xt(e.nodes[b].name, c), c.add(e.nodes[b].name);
  if (o && cu(e, t, s, o, a), t.version >= 8 && t.tracers?.length && (e.version < 8 && Tn(e), e.tracers = [...e.tracers ?? [], ...t.tracers.map((b) => ({ ...structuredClone(b), id: ke(), bodyId: s.get(b.bodyId) }))]), t.joints?.length && (e.joints = [...e.joints ?? [], ...$c(t.joints, s, e.joints ?? [])]), t.assembly?.groups?.length) {
    const b = new Map(t.assembly.groups.map((S) => [S.id, ke()])), w = e.assembly ?? { version: 1 }, $ = (t.assembly.views ?? []).map((S) => ({ ...structuredClone(S), id: ke(), steps: S.steps.map((y) => ({ ...structuredClone(y), id: ke(), ...y.group !== void 0 ? { group: b.get(y.group) } : {}, ...y.bodies ? { bodies: y.bodies.map((L) => s.get(L)) } : {} })) }));
    e.assembly = { ...w, groups: [...w.groups ?? [], ...t.assembly.groups.map((S) => ({ ...structuredClone(S), id: b.get(S.id), members: S.members.map((y) => s.get(y)), ...S.parent !== void 0 ? { parent: b.get(S.parent) } : {} }))], ...$.length ? { views: [...w.views ?? [], ...$] } : {} };
  }
  if (t.assembly?.mates?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, mates: [...b.mates ?? [], ...lu(t.assembly.mates, s, ke)] };
  }
  if (t.instructions && (e.instructions = uu(e.instructions, t.instructions, s, ke)), r && t.assembly?.suppressed?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, suppressed: [...b.suppressed ?? [], ...t.assembly.suppressed.map((w) => s.get(w))] };
  }
  return l;
}
function wf(e, t) {
  const n = Pn(t.position, { ...e, scale: [1, 1, 1] });
  return t.rotation.every((o) => o === 0) ? { position: n, rotation: [...e.rotation], scale: [...t.scale] } : { position: n, rotation: Us(xf(xo(e.rotation), xo(t.rotation))), scale: [...t.scale] };
}
const xf = (e, t) => {
  const n = new Array(9).fill(0);
  for (let o = 0; o < 3; o++)
    for (let r = 0; r < 3; r++)
      for (let s = 0; s < 3; s++)
        n[o * 3 + r] += e[o * 3 + s] * t[s * 3 + r];
  return n;
}, rn = (e) => e.assembly ?? { version: 1 };
function Mf(e, t, n) {
  ze(e, 50);
  const o = rn(e), r = t.map(() => ke()), s = t.map((i, a) => {
    if (i.parent !== void 0 && !(i.parent >= 0 && i.parent < a))
      throw new Error("Import groups must list parents first");
    return { id: r[a], name: i.name.trim().slice(0, 160) || g("STEP assembly"), members: i.members.map((c) => n[c]), ...i.parent !== void 0 ? { parent: r[i.parent] } : {}, ...i.source ? { source: structuredClone(i.source) } : {} };
  });
  e.assembly = { ...o, groups: [...o.groups ?? [], ...s] };
}
function $f(e, t) {
  if (!e.roots.some((r) => e.nodes[r]?.kind === "instance"))
    return;
  const n = new Set(e.roots), o = (r) => r.transform.scale.every((s) => s === 1);
  for (const r of [...e.roots]) {
    const s = e.nodes[r];
    if (s?.kind !== "instance" || n.has(s.source) && e.nodes[s.source].kind !== "instance")
      continue;
    const i = s.source, a = e.nodes[i];
    if (a) {
      const l = e.roots.filter(($) => Dt(e.nodes[$]).includes(i)), b = l.length === 1 ? e.nodes[l[0]] : void 0;
      if (!!b && o(b) && (b.kind === "exact-feature" || b.kind === "boolean" && b.inputs[0] === i && (b.operation === "subtract" || !!b.useHoleRoles && b.inputs.slice(1).every(($) => e.nodes[$].role === "hole")))) {
        e.nodes[r] = { ...s, source: b.id, transform: Al(s.transform, a.transform) };
        continue;
      }
    }
    const c = Ja(e, r, a ? e : t, ke);
    e.assembly?.mates?.length && (e.assembly = { ...e.assembly, mates: qa(e.assembly.mates, r, (l) => c.get(l)) });
  }
}
const Sc = (e) => /\bfit\s*"/.test(e.source), tr = /* @__PURE__ */ new Map();
function go(e) {
  if (!Sc(e))
    return;
  if (tr.has(e.source))
    return tr.get(e.source);
  let t;
  try {
    t = Xt({ ...e, parameters: {} }).fits;
  } catch {
    t = void 0;
  }
  return tr.size > 64 && tr.delete(tr.keys().next().value), tr.set(e.source, t), t;
}
function kf(e, t) {
  const n = $u(e), o = n ? go(t) : void 0;
  if (!(!n || !o))
    for (const [r, s] of Object.entries(o)) {
      const i = za(s);
      if (!i)
        throw new Error(g`There is no fit “${s}”; printer fits lists them.`);
      const a = t.parameters[r];
      if (a !== void 0 && a.replace(/\s+/g, " ").trim() !== ku(vu(n, i).value))
        throw new Error(g`${r} comes from the printer profile ${n.name} (fit “${i.name}”); change it there.`);
    }
}
function Io(e = Br(), t = {}) {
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
      u.version = Math.max(u.version, Qn), u.nodes[h] = { ...f, display: { sourceKey: p.sourceKey, positions: Array.from(p.positions), indices: Array.from(p.indices) } };
      return;
    }
    const T = p.sheet ? { sheet: !0, ...p.openEdges?.length ? { openEdges: p.openEdges.map((z) => Array.from(z)) } : {} } : {}, O = p.fit ? { fit: { maxDistance: p.fit.maxDistance, rmsDistance: p.fit.rmsDistance } } : {}, G = { ...f, display: { sourceKey: p.sourceKey, positions: Array.from(p.positions), indices: Array.from(p.indices), ...T, ...O } };
    f.kind === "exact-feature" && f.operation === "join" && (p.sheet ? G.reference = !0 : delete G.reference), u.nodes[h] = G;
  }
  let s = Gr(fn(e)), i = [], a = 0, c = "Opened", l = !1, b = !1;
  const w = [], $ = [], S = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), L = (u) => {
    for (const h of [...y])
      try {
        h(u);
      } catch {
      }
  }, N = (u, h) => {
    y.size && L(na(u, h));
  }, C = () => ({ document: s, selection: Object.freeze([...i]), revision: a, canUndo: !!w.length, canRedo: !!$.length, label: c }), R = () => {
    for (const u of [...S])
      u(C());
  }, F = () => ({ document: s, selection: [...i], label: c });
  function v(u, h, p) {
    const f = { ...s, ...s.version >= 8 && s.tracers ? { tracers: structuredClone(s.tracers) } : {}, roots: [...s.roots], ...s.joints ? { joints: structuredClone(s.joints) } : {}, ...s.parametric ? { parametric: structuredClone(s.parametric) } : {}, ...s.sketches ? { sketches: structuredClone(s.sketches) } : {}, nodes: Object.fromEntries(Object.entries(s.nodes).map(([J, ne]) => [J, mo(ne)])) }, M = h(f);
    $f(f, s);
    const T = Ko(f);
    gi(f), (f.printers || Object.values(f.nodes).some((J) => J.kind === "code" && Sc(J.program) || J.kind === "hole" && !!J.standard.printerFit)) && (f.version < Wr && ze(f, Wr), yi(f, go)), f.printers && f.version < bi && f.printers.profiles.some((J) => Object.keys(J.fits).some((ne) => za(ne)?.kind === "play")) && ze(f, bi), f.version < wi && (f.printers?.profiles.some((J) => Object.keys(J.fits).some(Bo)) || Object.values(f.nodes).some((J) => J.kind === "hole" && !!J.standard.printerFit && Bo(J.standard.printerFit) || J.kind === "code" && Object.values(go(J.program) ?? {}).some(Bo))) && ze(f, wi), df(s, f), bl(f), (l || f.version >= 6 && f.modelSource) && (xn(f), f.version = Math.max(6, f.version), f.modelSource = { version: 1, language: "brickwright-design", source: xi(f.modelSource?.source, f) }), f.version < xs && wl(f) && ze(f, xs), f.version < Mo && Ua(f) && ze(f, Mo), f.version < Ms && xl(f) && ze(f, Ms), Fo(f);
    for (const J of T)
      po(f, J);
    if (p && !Kt(f, p))
      throw new Error("Recorded command no longer matches the current model rules");
    for (const [J, ne] of Object.entries(f.nodes)) {
      const re = s.nodes[J];
      re && bf(ne, re) && (f.nodes[J] = re);
    }
    const O = (J) => {
      const { nodes: ne, ...re } = J;
      return re;
    };
    if (pn(O(f), O(s)) && Object.keys(f.nodes).length === Object.keys(s.nodes).length && Object.entries(f.nodes).every(([J, ne]) => s.nodes[J] === ne))
      return;
    const G = Gr(f), z = M ?? i.filter((J) => !!G.nodes[J]), Z = y.size ? na(af(s, G, u, z, o), u) : void 0;
    w.push(F()), w.length > 100 && w.shift(), $.length = 0, s = G, i = z, c = u, a++, Z && L(Z), R();
  }
  function j(u, h, p = []) {
    v(u, (f) => {
      const M = structuredClone(f.printers ?? { profiles: [] });
      if (h(M), M.profiles.length > Mi)
        throw new Error(g`At most ${Mi} printer profiles`);
      if (M.active !== void 0 && !M.profiles.some((T) => T.id === M.active) && delete M.active, M.profiles.length ? f.printers = M : delete f.printers, p.length) {
        f.version < Wr && ze(f, Wr), yi(f, go);
        for (const { id: T, display: O } of p)
          r(f, T, O);
      }
    });
  }
  function X(u, h = /* @__PURE__ */ new Map(), p = []) {
    v("Edit parameters", (f) => {
      f.version === 1 && (f.version = 2), f.version < $i && u.bindings.some((M) => kl(M.property) !== void 0) && (xn(f), f.version = $i), f.parametric = structuredClone(u);
      for (const [M, T] of h)
        kr(f, M, { profile: T });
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
    for (const { sketch: O, profile: G, request: z, curves: Z, chordsSatisfied: J } of Qr(u, h))
      try {
        const ne = J ? G.points : await p(structuredClone(z), f);
        if (ee(M, f), !Va(z, ne))
          throw new Error(g("The solved outline did not meet every constraint."));
        const re = Ml(ne, G.bulges, Z), Q = { ...G, points: structuredClone(ne), ...re ? { bulges: re } : {} }, se = T.get(O.id) ?? O.profile;
        T.set(O.id, se.kind === "region" ? { ...se, loops: se.loops.map((pe) => pe.id === G.id ? Q : pe) } : Q);
      } catch (ne) {
        ee(M, f);
        const re = ne instanceof Error ? ne.message : String(ne);
        throw new Error(g`Outline “${O.name}”: ${re}`);
      }
    for (const O of Object.values(h.sketches ?? {})) {
      const G = T.get(O.id) ?? O.profile;
      if (!(G?.kind !== "region" || G.edgeMatches === void 0))
        try {
          const z = await $l(G, (Z) => lr(Z, h), async (Z, J) => (ee(M, J), p(Z, J)), f);
          ee(M, f), z !== G && T.set(O.id, z);
        } catch (z) {
          ee(M, f);
          const Z = z instanceof Error ? z.message : String(z);
          throw new Error(g`Outline “${O.name}”: ${Z}`);
        }
    }
    return T;
  }
  const q = /* @__PURE__ */ new WeakSet(), Y = () => {
    if (s.version < 6 && Object.hasOwn(s, "modelSource"))
      throw new Error(g("Legacy modelSource data cannot be overwritten"));
    xn(s);
  };
  function oe(u, h) {
    if (Y(), h.expectedRevision !== void 0 && h.expectedRevision !== a)
      throw new Error(g("The design changed while editing source. Reload or merge your draft."));
    let p = Sl(u, s, { regenerate: h.regenerate });
    for (const [T, O] of Object.entries(s.nodes)) {
      const G = p.nodes[T];
      if (G && s.version >= 5 && O.provenance?.some((z) => !G.provenance?.includes(z)))
        throw new Error(g("Keep source attribution on retained geometry"));
    }
    for (const T of Object.values(p.nodes))
      if (T.kind === "boolean" && T.inputs.some((O) => p.nodes[O]?.reference))
        throw new Error(g("Reference helpers cannot be combined into printable solids"));
    const f = [], M = (T) => {
      const { name: O, color: G, transform: z, physics: Z, provenance: J, generator: ne, ...re } = T;
      return re;
    };
    for (const [T, O] of Object.entries(s.nodes)) {
      const G = p.nodes[T];
      if (!O.generator || !G?.generator)
        continue;
      const z = /* @__PURE__ */ new Set(), Z = (J) => {
        if (z.has(J))
          return;
        z.add(J);
        const ne = s.nodes[J];
        Dt(ne).forEach(Z);
      };
      Z(T);
      for (const J of z)
        if (J !== T && !Kt(s.nodes[J], p.nodes[J]))
          throw new Error(g("Edit generated construction through its recipe, or detach the generator"));
      if (!Kt(M(O), M(G)))
        throw new Error(g("Edit generated construction through its recipe, or detach the generator"));
      Kt(O.generator, G.generator) || f.push(T);
    }
    for (const [T, O] of Object.entries(p.nodes))
      O.generator && !s.nodes[T]?.generator && f.push(T);
    for (const [T, O] of Object.entries(s.nodes))
      O.generator && p.nodes[T] && !p.nodes[T].generator && p.nodes[T].physics && (p.nodes[T].physics = { ...p.nodes[T].physics, sourcePreset: void 0 });
    if (f.length) {
      if (!h.regenerate)
        throw new Error(g("Generator source edits need the shape reconstruction callback"));
      const T = { ...p };
      delete T.modelSource;
      const O = Io(T);
      try {
        for (const G of f)
          O.replaceGenerated(G, h.regenerate(p.nodes[G].generator, p.nodes[G].name));
        p = structuredClone(O.state.document);
      } finally {
        O.dispose();
      }
    }
    return delete p.modelSource, p;
  }
  function ce(u, h, p) {
    if (b || a !== p)
      throw new Error(g("The design changed while editing source. Reload or merge your draft."));
    h.modelSource = { version: 1, language: "brickwright-design", source: xi(u, h) };
    const f = Object.freeze({ document: Gr(fn(h)), revision: p });
    return q.add(f), f;
  }
  function te(u, h = {}) {
    const p = a, f = s, M = oe(u, h);
    if (pi(M), Qr(f, M).length)
      throw new Error(g("This source edit requires solving its outline constraints."));
    const T = Ko(M);
    Fo(M);
    for (const O of T)
      po(M, O);
    return ce(u, M, p);
  }
  const ue = {
    get state() {
      return C();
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
      const O = oe(u, h);
      pi(O);
      const G = await W(T, O, p, f, M);
      ee(M, f);
      for (const [Z, J] of G)
        O.sketches[Z] = { ...O.sketches[Z], profile: J };
      const z = Ko(O);
      Fo(O);
      for (const Z of /* @__PURE__ */ new Set([...G.keys(), ...z]))
        po(O, Z);
      return ce(u, O, M);
    },
    applyPreparedModelSource(u) {
      if (b || !q.has(u) || u.revision !== a)
        throw new Error(g("The design changed while editing source. Reload or merge your draft."));
      const h = a;
      return v("Edit model source", (p) => (qo(p, structuredClone(u.document)), i.filter((f) => !!p.nodes[f]))), q.delete(u), a !== h;
    },
    applyModelSource(u, h = {}) {
      return ue.applyPreparedModelSource(te(u, h));
    },
    subscribe(u) {
      return S.add(u), () => {
        S.delete(u);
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
      const h = typeof u == "string" ? sf(u) : $o(u), p = a;
      if (h.kind === "undo")
        return ue.undo(), a !== p;
      if (h.kind === "redo")
        return ue.redo(), a !== p;
      if (h.kind === "select") {
        if (!h.ids.every((O) => Object.hasOwn(s.nodes, O)))
          throw new Error("Select existing objects");
        const T = !Kt(i, h.ids);
        return ue.select(h.ids), T;
      }
      const f = lf(s, h, { kernels: n }), M = () => v(h.label, (T) => (qo(T, structuredClone(f)), [...h.selection]), f);
      return h.context?.kernel ? ue.withKernel(h.context.kernel, M) : M(), a !== p;
    },
    select(u) {
      const h = [...new Set(u)].filter((p) => Object.hasOwn(s.nodes, p));
      Kt(h, i) || (i = h, N({ version: 1, kind: "select", ids: [...i] }, i.length ? `Select ${i.length} object${i.length === 1 ? "" : "s"}` : "Clear selection"), R());
    },
    /** Record reviewed source metadata for existing geometry; no fetching or insertion. */
    attachProvenance(u, h) {
      v("Record model provenance", (p) => {
        if (!u.length || !u.every((T) => Object.hasOwn(p.nodes, T)))
          throw new Error("Select existing objects for model provenance");
        xn(p);
        const f = structuredClone(h), M = p.provenance?.records.find((T) => T.id === f.id);
        if (M && JSON.stringify(M) !== JSON.stringify(f))
          throw new Error("Source record identity already exists with different metadata");
        p.version = Math.max(p.version, 5), p.provenance = { version: 1, records: [...p.provenance?.records ?? [], ...M ? [] : [f]] };
        for (const T of u)
          p.nodes[T].provenance = [.../* @__PURE__ */ new Set([...p.nodes[T].provenance ?? [], f.id])];
      });
    },
    rename(u) {
      v("Rename design", (h) => {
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
      v(u, (T) => {
        qo(T, f);
      });
    },
    /** Groups top-level bodies under a name, in one Undo step (document version 50). The bodies
     * leave any group they were in. Returns the new group's id. */
    groupBodies(u, h, p = {}) {
      const f = ke();
      return v("Group bodies", (M) => {
        const T = [...new Set(h)];
        if (!T.length || !T.every((Z) => M.roots.includes(Z)))
          throw new Error(g("Select top-level bodies to group"));
        const O = u.trim();
        if (!O || O.length > 160 || /[\u0000-\u001f]/.test(O))
          throw new Error(g("Name the group (at most 160 characters)"));
        ze(M, 50);
        const G = rn(M);
        if (p.parent !== void 0 && !G.groups?.some((Z) => Z.id === p.parent))
          throw new Error(g("The parent group does not exist"));
        const z = (G.groups ?? []).map((Z) => ({ ...Z, members: Z.members.filter((J) => !T.includes(J)) }));
        return z.push({ id: f, name: O, members: T, ...p.parent !== void 0 ? { parent: p.parent } : {} }), M.assembly = { ...G, groups: z }, T;
      }), f;
    },
    renameGroup(u, h) {
      v("Rename group", (p) => {
        const f = h.trim();
        if (!f || f.length > 160 || /[\u0000-\u001f]/.test(f))
          throw new Error(g("Name the group (at most 160 characters)"));
        const M = rn(p);
        if (!M.groups?.some((T) => T.id === u))
          throw new Error(g("The group does not exist"));
        p.assembly = { ...M, groups: M.groups.map((T) => T.id === u ? { ...T, name: f } : T) };
      });
    },
    /** Linked instances of a top-level body (document version 51), one per placement (rotation and
     * position; an instance of an instance links to its source). One Undo step; returns the ids. */
    addInstances(u, h, p = {}) {
      const f = h.map(() => ke());
      return v("Add linked instances", (M) => {
        const T = M.nodes[u];
        if (!T || !M.roots.includes(u))
          throw new Error(g("Select a top-level body to link"));
        const O = T.kind === "instance" ? M.nodes[T.source] : T;
        if (O.reference || O.role === "hole")
          throw new Error(g("Reference helpers and holes cannot have linked instances"));
        if (!h.length)
          throw new Error(g("Give at least one placement"));
        if (Object.values(M.nodes).filter((z) => z.kind === "instance").length + h.length > Ki)
          throw new Error(g`At most ${Ki} linked instances`);
        ze(M, Di);
        const G = new Set(M.roots.map((z) => M.nodes[z].name));
        return h.forEach((z, Z) => {
          const J = xt(p.names?.[Z]?.trim() || g`${O.name} instance`, G);
          G.add(J), M.nodes[f[Z]] = { id: f[Z], kind: "instance", instanceVersion: 1, source: O.id, name: J, color: O.color, transform: { position: [...z.position], rotation: [...z.rotation], scale: [1, 1, 1] }, ...O.physics ? { physics: structuredClone(O.physics) } : {} }, M.roots.push(f[Z]);
        }), f;
      }), f;
    },
    /** Makes linked instances independent copies of their source (same shape and place), in one Undo step. */
    unlinkInstances(u) {
      v("Unlink instances", (h) => {
        const p = [...new Set(u)];
        if (!p.length || !p.every((f) => h.nodes[f]?.kind === "instance"))
          throw new Error(g("Select linked instances"));
        for (const f of p) {
          const M = Ja(h, f, h, ke);
          h.assembly?.mates?.length && (h.assembly = { ...h.assembly, mates: qa(h.assembly.mates, f, (T) => M.get(T)) });
        }
        return p;
      });
    },
    /** Replaces the mates (document version 51) and moves bodies to the placements solved for them,
     * in one Undo step. */
    setMates(u, h, p = []) {
      v(u, (f) => {
        h.length && ze(f, au(h));
        const M = rn(f), T = { ...M };
        h.length ? T.mates = structuredClone([...h]) : delete T.mates, f.assembly = T;
        for (const { id: O, transform: G } of p) {
          if (!f.roots.includes(O))
            throw new Error(g("Object does not exist"));
          const z = { ...f.nodes[O], transform: structuredClone(G) };
          Hr(f, z), f.nodes[O] = z;
        }
      });
    },
    /** Sets the bodies the mates never move (document version 53). With none, each connected set
     * of mated bodies keeps the first body of its first mate in place, as before. Moves nothing. */
    setGroundedBodies(u) {
      v("Ground bodies", (h) => {
        const p = [...new Set(u)];
        if (p.some((T) => !h.roots.includes(T)))
          throw new Error(g("Object does not exist"));
        const f = rn(h), M = { ...f };
        p.length ? (ze(h, iu), M.grounded = p) : delete M.grounded, h.assembly = M;
      });
    },
    /** Dissolves a group: its bodies and subgroups move to its parent (or the top level). */
    ungroup(u) {
      v("Ungroup", (h) => {
        const p = rn(h), f = p.groups?.find((O) => O.id === u);
        if (!f)
          throw new Error(g("The group does not exist"));
        let M = p.groups.filter((O) => O.id !== u).map((O) => O.parent === u ? f.parent !== void 0 ? { ...O, parent: f.parent } : (({ parent: G, ...z }) => z)(O) : O);
        f.parent !== void 0 && (M = M.map((O) => O.id === f.parent ? { ...O, members: [...O.members, ...f.members] } : O));
        const T = p.views?.map((O) => ({ ...O, steps: O.steps.flatMap((G) => {
          if (G.group !== u)
            return [G];
          const z = su(p, u);
          return z.length ? [{ id: G.id, bodies: z, direction: G.direction, distance: G.distance }] : [];
        }) }));
        h.assembly = { ...p, groups: M, ...T ? { views: T } : {} };
      });
    },
    /** Adds an exploded view, or replaces the one with the same id. */
    setExplodedView(u) {
      v("Edit exploded view", (h) => {
        ze(h, 50);
        const p = rn(h), f = p.views ?? [], M = structuredClone(u);
        h.assembly = { ...p, views: f.some((T) => T.id === u.id) ? f.map((T) => T.id === u.id ? M : T) : [...f, M] };
      });
    },
    removeExplodedView(u) {
      v("Remove exploded view", (h) => {
        const p = rn(h);
        if (!p.views?.some((f) => f.id === u))
          throw new Error(g("The exploded view does not exist"));
        h.assembly = { ...p, views: p.views.filter((f) => f.id !== u) };
      });
    },
    /** Leaves top-level bodies out of the model (or puts them back), in one Undo step. */
    setSuppressed(u, h) {
      v(h ? "Suppress bodies" : "Unsuppress bodies", (p) => {
        const f = [...new Set(u)];
        if (!f.length || !f.every((G) => p.roots.includes(G)))
          throw new Error(g("Select top-level bodies"));
        h && ze(p, 50);
        const M = rn(p), T = new Set(M.suppressed ?? []);
        for (const G of f)
          h ? T.add(G) : T.delete(G);
        if (h && p.roots.every((G) => T.has(G)))
          throw new Error(g("At least one body must stay in the model"));
        const O = { ...M };
        T.size ? O.suppressed = p.roots.filter((G) => T.has(G)) : delete O.suppressed, p.assembly = O;
      });
    },
    /** Saves the current parameters and suppression as a named configuration (replacing one of
     * that name), and makes it the active one. Returns its id. */
    saveConfiguration(u) {
      let h = ke();
      return v("Save configuration", (p) => {
        ze(p, 50);
        const f = rn(p), M = f.configurations?.find((O) => O.name === u.trim());
        M && (h = M.id);
        const T = ou(p, u, h);
        if (!M && (f.configurations?.length ?? 0) >= 64)
          throw new Error(g("At most 64 configurations"));
        p.assembly = { ...f, configurations: M ? f.configurations.map((O) => O.id === h ? T : O) : [...f.configurations ?? [], T], active: h };
      }), h;
    },
    /** Switches to a configuration: its parameter values and suppressed bodies, in one Undo step. */
    useConfiguration(u) {
      const h = s.assembly?.configurations?.find((p) => p.id === u || p.name === u);
      if (!h)
        throw new Error(g`Unknown configuration: ${u}`);
      if (Qr(s, { ...s, parametric: s.parametric ? { ...s.parametric, parameters: Object.fromEntries(Object.entries(s.parametric.parameters).map(([p, f]) => [p, h.parameters[p] !== void 0 ? { ...f, expression: h.parameters[p] } : f])) } : void 0 }).length)
        throw new Error(g("This configuration changes parameters that drive constrained outlines; apply it from the Parameters panel."));
      v("Use configuration", (p) => {
        ru(p, h);
      });
    },
    removeConfiguration(u) {
      v("Remove configuration", (h) => {
        const p = rn(h), f = p.configurations?.find((T) => T.id === u || T.name === u);
        if (!f)
          throw new Error(g`Unknown configuration: ${u}`);
        const M = { ...p, configurations: p.configurations.filter((T) => T !== f) };
        M.active === f.id && delete M.active, h.assembly = M;
      });
    },
    /** `newSheetId`: the id of a new sheet (a replayed `drawing new`); otherwise a fresh one. */
    saveDrawingSheet(u, h, p) {
      const f = h ?? p ?? ke();
      return v(h ? "Edit drawing sheet" : "Add drawing sheet", (M) => {
        const T = Ri(u.source), O = Ri(u.source) ? void 0 : Li(M, u.source);
        if (T ? !Zl(M) : !O)
          throw new Error(g("Choose an available drawing source."));
        const G = M.drawings ?? [];
        if (h && !G.some((_) => _.id === f))
          throw new Error(g("Drawing sheet does not exist."));
        if (!h && G.some((_) => _.id === f))
          throw new Error(g`A drawing sheet with id ${f} exists.`);
        const z = { ...structuredClone(u), id: f }, Z = z.annotations?.filter((_) => [_.from, _.to].some((V) => Fi(V) || Bi(V))) ?? [], J = Z.filter((_) => _.sketchId === O?.sketch.id), ne = z.dimensionSets?.filter((_) => _.sketchId === O?.sketch.id && [_.origin, ..._.anchors].some(Fi)) ?? [];
        if (O && (J.length || ne.length)) {
          const _ = zi(O.sketch.profile, ke);
          for (const V of J)
            V.from = _.get(V.from) ?? V.from, V.to && (V.to = _.get(V.to) ?? V.to);
          for (const V of ne)
            V.origin = _.get(V.origin) ?? V.origin, V.anchors = V.anchors.map((Me) => _.get(Me) ?? Me);
        }
        const re = /* @__PURE__ */ new Map(), Q = (Array.isArray(z.distanceDimensions) ? z.distanceDimensions : []).flatMap((_) => [_?.from, _?.to]).flatMap((_) => _ && "curve" in _ ? [{ bodyId: _.bodyId, source: _.curve }] : []);
        for (const _ of [...Array.isArray(z.curveDimensions) ? z.curveDimensions : [], ...Q]) {
          const V = _?.source;
          if (!V || V === "cylinder" || Ui(V) || !Bi(V.anchor))
            continue;
          const Me = Li(M, { ...V, featureId: _.bodyId });
          if (!Me)
            continue;
          let U = re.get(V.sketchId);
          U || (U = zi(Me.sketch.profile, ke), re.set(V.sketchId, U)), V.anchor = U.get(V.anchor) ?? V.anchor;
        }
        const se = z.annotations?.some((_) => _.kind === "aligned"), pe = z.annotations?.some((_) => _.kind === "radius" || _.kind === "arc-length"), De = z.explode !== void 0 ? 50 : z.exactEdges !== void 0 || z.autoDimensions !== void 0 ? Hl : z.titleBlock !== void 0 ? 29 : T ? z.curveDimensions !== void 0 ? 27 : z.section?.additionalJogs !== void 0 ? 26 : z.edgeDimensions !== void 0 ? 25 : z.section?.jog !== void 0 ? 24 : z.section !== void 0 ? 23 : z.partsList === void 0 ? 21 : 22 : pe ? 20 : se ? 19 : Z.length ? 18 : z.section?.jog !== void 0 ? 17 : z.annotations !== void 0 ? 11 : z.section ? 10 : 9, qe = z.dimensionSets !== void 0 ? Ql : z.zones !== void 0 ? eu : z.datums !== void 0 || z.tolerances !== void 0 ? tu : De;
        M.version < qe && (M.version = qe), (z.distanceDimensions !== void 0 || Array.isArray(z.edgeDimensions) && z.edgeDimensions.some((_) => _?.faces !== void 0) || Array.isArray(z.curveDimensions) && z.curveDimensions.some((_) => _?.source && Ui(_.source))) && M.version < Vi && (M.version = Vi), nu(z) && M.version < Ji && (M.version = Ji), z.bendTable !== void 0 && M.version < qi && (M.version = qi), M.drawings = h ? G.map((_) => _.id === f ? z : _) : [...G, z];
      }), f;
    },
    removeDrawingSheet(u) {
      v("Remove drawing sheet", (h) => {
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
      v("Detach shape generator", (h) => {
        if (!h.nodes[u]?.generator)
          throw new Error(g("No generator to detach"));
        if (Xl(h.nodes[u]))
          throw new Error(g("Cube edges are linked; use a Box for independent dimensions"));
        delete h.nodes[u].generator, h.nodes[u].physics && (h.nodes[u].physics = { ...h.nodes[u].physics, sourcePreset: void 0 });
      });
    },
    replaceGenerated(u, h, p = {}) {
      const f = fn(h);
      if (f.roots.length !== 1 || f.joints?.length || f.parametric || f.sketches || f.version >= 5 && f.provenance)
        throw new Error(g("Expected one generated body"));
      v(p.label ?? "Edit shape parameters", (M) => {
        M.version >= 5 && xn(f);
        const T = M.nodes[u];
        if (!T)
          throw new Error(g("Object does not exist"));
        if (p.resetScale && M.parametric?.bindings.some((re) => re.nodeId === u && ["scaleX", "scaleY", "scaleZ"].includes(re.property)))
          throw new Error(g("Detach driving scale expressions before rebuilding"));
        if (p.resetScale) {
          const re = /* @__PURE__ */ new Set(), Q = (se) => {
            if (!re.has(se)) {
              re.add(se);
              for (const pe of Object.values(M.nodes))
                if (Dt(pe).includes(se)) {
                  if (pe.transform.scale.some((De) => Math.abs(De - 1) > 1e-9))
                    throw new Error(g("Reset parent scaling before rebuilding this body"));
                  Q(pe.id);
                }
            }
          };
          Q(u);
        }
        const O = /* @__PURE__ */ new Set(), G = (re) => {
          if (O.has(re))
            return;
          O.add(re);
          const Q = M.nodes[re];
          Dt(Q).forEach(G);
        };
        if (G(u), M.parametric?.bindings.some((re) => O.has(re.nodeId) && re.nodeId !== u))
          throw new Error(g("Detach driving expressions on the construction operands before regenerating"));
        const z = (re, Q = /* @__PURE__ */ new Set()) => {
          if (re === u)
            return !0;
          if (Q.has(re))
            return !1;
          Q.add(re);
          const se = M.nodes[re];
          return Dt(se).some((pe) => z(pe, Q));
        };
        if (M.joints?.some((re) => z(re.bodyA) || z(re.bodyB)))
          throw new Error(g("Detach joints before regenerating their bodies"));
        const Z = new Map(Object.keys(f.nodes).map((re) => [re, re === f.roots[0] ? u : ke()]));
        for (const [re, Q] of Object.entries(f.nodes)) {
          const se = mo(Q);
          se.id = Z.get(re), se.kind === "boolean" && (se.inputs = se.inputs.map((pe) => Z.get(pe))), (se.kind === "mirror" || se.kind === "split" || se.kind === "pattern" || se.kind === "exact-feature") && (se.source = Z.get(se.source)), se.kind === "exact-feature" && Object.assign(se, ks(se, (pe) => Z.get(pe))), M.nodes[se.id] = se;
        }
        const J = M.version >= 5 ? [...new Set([...O].flatMap((re) => s.nodes[re]?.provenance ?? []))] : [];
        M.version < 5 && Object.hasOwn(T, "provenance") && (M.nodes[u].provenance = structuredClone(T.provenance));
        const ne = M.nodes[u];
        return J.length && (ne.provenance = J), ne.name = T.name, ne.color = T.color, T.role && (ne.role = T.role), ne.transform = structuredClone(T.transform), p.resetScale && (ne.transform.scale = [1, 1, 1]), T.physics && ne.physics && (ne.physics = { ...ne.physics, densityKgM3: T.physics.densityKgM3, friction: T.physics.friction, restitution: T.physics.restitution, motion: T.physics.motion }), M.version === 1 && (M.version = 2), Zr(M), [u];
      });
    },
    /** Convert a Z-prismatic imported triangle mesh into an editable sketch + extrusion solid in one Undo step (PLAN.md P44d). */
    convertMeshToSolid(u) {
      const h = ke();
      return v("Convert mesh to solid", (p) => {
        const f = p.nodes[u];
        if (!f || f.kind !== "mesh" || f.surface || !p.roots.includes(u))
          throw new Error(g("Select one imported triangle mesh body to convert."));
        if (p.joints?.some((Z) => Z.bodyA === u || Z.bodyB === u))
          throw new Error(g("Detach this body’s joints before converting it."));
        const M = ff(f.positions, f.indices), T = ke(), O = ke();
        ze(p, M.holes.length ? 32 : 12), p.sketches ?? (p.sketches = {}), p.sketches[T] = {
          version: 1,
          id: T,
          name: g`${f.name} profile`,
          plane: "XY",
          profile: M.holes.length ? { kind: "region", id: O, loops: [{ kind: "outline", id: ke(), points: M.outer.map((Z) => [Z[0], Z[1]]) }, ...M.holes.map((Z) => ({ kind: "outline", id: ke(), points: Z.map((J) => [J[0], J[1]]) }))] } : { kind: "outline", id: O, points: M.outer.map((Z) => [Z[0], Z[1]]) }
        };
        const G = structuredClone(f.transform);
        if (Math.abs(M.zMin) > 1e-9) {
          const [Z, J, ne] = G.rotation.map((_) => _ * Math.PI / 180), re = M.zMin * G.scale[2], Q = -re * Math.sin(Z), se = re * Math.cos(Z), pe = se * Math.sin(J), De = se * Math.cos(J), qe = pe * Math.cos(ne) - Q * Math.sin(ne), B = pe * Math.sin(ne) + Q * Math.cos(ne);
          G.position = [G.position[0] + qe, G.position[1] + B, G.position[2] + De];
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
        const z = p.roots.indexOf(u);
        return p.roots.splice(z, 1, h), delete p.nodes[u], [h];
      }), h;
    },
    addCode(u, h = "Code object", p = {}) {
      const f = ke();
      return v("Add code object", (M) => {
        const T = Xt(u), O = T.usesExactPostOp ? Qn : T.usesSmoothLoft ? 43 : T.usesLoft && u.version === 2 ? 42 : 4;
        return M.version = Math.max(M.version, O), M.nodes[f] = { id: f, kind: "code", program: structuredClone(u), name: xt(h, new Set(M.roots.map((G) => M.nodes[G].name))), color: "#76b7ce", transform: { ...ut(), position: p.position ?? [0, 0, 0] } }, M.roots.push(f), [f];
      }), f;
    },
    /** `above`: exact features built on the object, computed again for the new program, in the same Undo step. */
    updateCode(u, h, p = []) {
      v("Edit code object", (f) => {
        kf(f, h);
        const M = f.nodes[u];
        if (M?.kind !== "code")
          throw new Error(g("Select a code object"));
        Dn(f, u), Xt(h).usesExactPostOp && (f.version = Math.max(f.version, Qn));
        const O = { ...M, program: structuredClone(h) };
        "display" in O && !Kt(M.program, h) && delete O.display, Hr(f, O), O.physics && !Kt(M.program, h) && (O.physics = { ...O.physics }, delete O.physics.collisionAssembly), f.nodes[u] = O;
        for (const { id: G, display: z } of p)
          r(f, G, z);
      });
    },
    /** Rebuild the revision-1 (triangulated) lofts of these code objects, or of every code object,
     * as ruled surfaces (CAD Script revision 2): one Undo step that changes their geometry. */
    upgradeLofts(u) {
      let h = [];
      return v("Upgrade lofts to ruled surfaces", (p) => {
        const f = u ? [...new Set(u)] : Object.keys(p.nodes);
        if (u && f.some((M) => p.nodes[M]?.kind !== "code"))
          throw new Error(g("Select a code object"));
        if (h = f.filter((M) => {
          const T = p.nodes[M];
          return T.kind === "code" && Mc(T.program);
        }), !h.length)
          throw new Error(g("No triangulated lofts to upgrade"));
        for (const M of h) {
          Dn(p, M);
          const T = p.nodes[M], O = { ...T, program: { ...structuredClone(T.program), version: 2 } };
          O.physics && (O.physics = { ...O.physics }, delete O.physics.collisionAssembly), p.nodes[M] = O;
        }
      }), h;
    },
    addDatumPlane(u) {
      const h = ke();
      return v("Add datum plane", (p) => {
        p.version = Math.max(p.version, Qn), p.datumPlanes ?? (p.datumPlanes = {});
        const f = new Set(Object.values(p.datumPlanes).map((T) => T.name)), M = {
          version: 1,
          id: h,
          name: xt(u.name?.trim() || `${u.base} datum`, f),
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
      v("Edit datum plane", (p) => {
        const f = p.datumPlanes?.[u];
        if (!f)
          throw new Error(g`Datum plane not found: ${u}`);
        p.datumPlanes[u] = { ...f, ...h };
      });
    },
    deleteDatumPlane(u) {
      v("Delete datum plane", (h) => {
        if (!h.datumPlanes?.[u])
          throw new Error(g`Datum plane not found: ${u}`);
        const p = Object.values(h.sketches ?? {}).find((f) => zo(f.plane) && f.plane.datum === u);
        if (p)
          throw new Error(g`Datum plane is used by sketch ${p.name}.`);
        delete h.datumPlanes[u], Object.keys(h.datumPlanes).length || delete h.datumPlanes;
      });
    },
    setFeatureSuppressed(u, h) {
      v(h ? "Suppress feature step" : "Unsuppress feature step", (p) => {
        const f = p.nodes[u];
        if (!Nr(f))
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
            const O = { ...T };
            delete O.display, p.nodes[M] = O;
          }
        }
      });
    },
    reorderFeatureStep(u, h) {
      v(h === "earlier" ? "Move feature step earlier" : "Move feature step later", (p) => {
        const f = pf(p, u, h);
        p.nodes = f.nodes, p.roots = f.roots;
      });
    },
    addSketch(u, h = {}) {
      const p = ke();
      return v("Add sketch", (f) => {
        Jn(f, u), f.sketches ?? (f.sketches = {}), zo(h.plane) && (f.version = Math.max(f.version, Qn));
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
      const p = ke();
      return v("Extrude sketch", (f) => (f.version = Math.max(f.version, 3), f.nodes[p] = { id: p, kind: "extrusion", featureVersion: 1, sketchId: u, distance: h.distance ?? 10, symmetric: h.symmetric ?? !1, name: xt(g("Extrusion"), new Set(f.roots.map((M) => f.nodes[M].name))), color: "#eea52b", transform: ut() }, f.roots.push(p), [p])), p;
    },
    addSketchExtrusion(u, h = {}) {
      const p = ke(), f = ke();
      return v("Add sketch extrusion", (M) => (Jn(M, u), zo(h.plane) && (M.version = Math.max(M.version, Qn)), M.sketches ?? (M.sketches = {}), M.sketches[p] = { version: 1, id: p, name: h.name ?? "Sketch", plane: h.plane ?? "XY", profile: structuredClone(u) }, M.nodes[f] = { id: f, kind: "extrusion", featureVersion: 1, sketchId: p, distance: h.distance ?? 10, symmetric: h.symmetric ?? !1, name: xt(g("Extrusion"), new Set(M.roots.map((T) => M.nodes[T].name))), color: "#eea52b", transform: { ...ut(), position: h.position ?? [0, 0, 0] } }, M.roots.push(f), [f])), f;
    },
    revolveSketch(u, h) {
      const p = ke();
      return v("Revolve sketch", (f) => sa(f, p, u, h, h.position ?? [0, 0, 0])), p;
    },
    addSketchRevolution(u, h) {
      const p = ke(), f = ke();
      return v("Revolve sketch", (M) => (Jn(M, u), M.sketches ?? (M.sketches = {}), M.sketches[f] = { version: 1, id: f, name: h.name, plane: h.plane, profile: structuredClone(u) }, sa(M, p, f, h, h.position ?? [0, 0, 0]))), p;
    },
    editRevolution(u, h) {
      v("Edit sketch revolution", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "revolution")
          throw new Error(g("Object is not a revolution"));
        Dn(p, u), h.sketch && kr(p, f.sketchId, h.sketch), f.angle = h.angle, h.axisOffset === void 0 ? delete f.axisOffset : f.axisOffset = h.axisOffset;
      });
    },
    closeSketchPath(u, h, p) {
      v("Close sketch path", (f) => {
        const M = f.sketches?.[u];
        if (M?.profile.kind !== "path" || M.profile.id !== h.id)
          throw new Error(g("Select an open sketch path"));
        Yl({ ...M, ...p, profile: h }, f);
        const T = Gl(h, f);
        f.sketches[u] = { ...M, name: p.name, plane: p.plane, profile: T };
      });
    },
    removeSketchPath(u) {
      v("Delete sketch path", (h) => {
        if (h.sketches?.[u]?.profile.kind !== "path")
          throw new Error(g("Select an open sketch path"));
        delete h.sketches[u];
      });
    },
    updateSketch(u, h) {
      v("Edit sketch", (p) => {
        kr(p, u, h);
      });
    },
    editExtrusion(u, h) {
      v("Edit sketch extrusion", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "extrusion")
          throw new Error(g("Object is not an extrusion"));
        Dn(p, u), h.sketch && kr(p, f.sketchId, h.sketch), f.distance = h.distance, f.symmetric = h.symmetric;
      });
    },
    mirrorBody(u, h) {
      const p = ke();
      return v("Mirror body", (f) => Mr(f, p, { kind: "mirror", source: u, plane: h.plane, offset: h.offset })), p;
    },
    editMirror(u, h) {
      v("Edit mirror", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "mirror")
          throw new Error(g("Select a mirrored body"));
        $r(p, u, f.kind), f.plane = h.plane, f.offset = h.offset;
      });
    },
    /** Split a top-level body at the plane `dot(point, n) = offset` (n the normalised `normal`,
     * world millimetres) into split nodes on the same source (document version 49), in one Undo
     * step: `both` (the default) replaces the body with its two sides, `positive` or `negative`
     * keeps one. Returns the new body ids, positive side first. */
    splitBody(u, h) {
      const p = !h.keep || h.keep === "both" ? ["positive", "negative"] : [h.keep], f = p.map(() => ke());
      return v("Split body", (M) => {
        const T = M.nodes[u], O = M.roots.indexOf(u);
        if (O < 0 || !T || T.reference)
          throw new Error(g("Select one top-level body to split"));
        if (T.role === "hole")
          throw new Error(g("Hole cutters cannot be split; split the body they cut"));
        if (M.joints?.some((Z) => Z.bodyA === u || Z.bodyB === u))
          throw new Error(g("Detach this body’s joints before splitting it"));
        if (M.tracers?.some((Z) => Z.bodyId === u))
          throw new Error(g("Remove this body’s motion tracers before splitting it"));
        if (!(Math.hypot(...h.normal) > 1e-9) || !h.normal.every(Number.isFinite))
          throw new Error(g("The split plane needs a non-zero normal"));
        ze(M, ql);
        const G = new Set(M.roots.map((Z) => M.nodes[Z].name)), z = T.physics;
        return p.forEach((Z, J) => {
          const ne = xt(Kl(T.name, Z), G);
          G.add(ne), M.nodes[f[J]] = {
            id: f[J],
            kind: "split",
            splitVersion: 1,
            source: u,
            normal: [...h.normal],
            offset: h.offset,
            side: Z,
            name: ne,
            color: T.color,
            transform: ut(),
            ...z ? { physics: { version: 1, motion: z.motion, densityKgM3: z.densityKgM3, friction: z.friction, restitution: z.restitution, intent: "rigid", ...z.material ? { material: z.material } : {} } } : {}
          };
        }), M.roots.splice(O, 1, ...f), f;
      }), f;
    },
    /** Move a split's plane. The other side of the same split (a split node on the same source
     * with the same plane) moves with it, so the two halves stay complementary. */
    editSplit(u, h) {
      v("Edit split", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "split")
          throw new Error(g("Select a split body"));
        if (!(Math.hypot(...h.normal) > 1e-9) || !h.normal.every(Number.isFinite))
          throw new Error(g("The split plane needs a non-zero normal"));
        const M = (O) => O.kind === "split" && O.source === f.source && O.offset === f.offset && O.normal.every((G, z) => G === f.normal[z]), T = Object.values(p.nodes).filter(M);
        for (const O of T) {
          $r(p, O.id, "split");
          const G = p.nodes[O.id];
          G.normal = [...h.normal], G.offset = h.offset;
        }
      });
    },
    patternBody(u, h) {
      const p = ke();
      return v("Pattern body", (f) => Mr(f, p, { kind: "pattern", source: u, pattern: structuredClone(h) })), p;
    },
    editPattern(u, h) {
      v("Edit pattern", (p) => {
        const f = p.nodes[u];
        if (f?.kind !== "pattern")
          throw new Error(g("Select a patterned body"));
        $r(p, u, f.kind), f.pattern = structuredClone(h);
      });
    },
    /** Exact fillet, chamfer, shell or draft of top-level bodies, in one Undo step (document version 41).
     * A `display` mesh is accepted only inside `withKernel` and only for the current model. */
    addExactFeatures(u) {
      if (!u.length)
        throw new Error(g("Select a top-level body for the exact feature"));
      const h = u.map((M) => M.id ?? ke()), f = new Set(u.map((M) => M.settings.operation)).size === 1 ? u[0].settings.operation : void 0;
      return v(f === "fillet" ? "Fillet body" : f === "chamfer" ? "Chamfer body" : f === "shell" ? "Shell body" : f === "draft" ? "Draft body" : f === "sheet" ? "Make sheet metal" : f === "flange" ? "Add flange" : f === "bend" ? "Bend sheet" : f === "cutout" ? "Cut sheet" : f === "extrude" ? "Extrude on face" : f === "cut" ? "Cut into face" : "Add exact features", (M) => (u.forEach((T, O) => {
        if (Object.hasOwn(M.nodes, h[O]))
          throw new Error(g("Object identity already exists"));
        Mr(M, h[O], { kind: "exact-feature", featureVersion: 1, source: T.source, ...er(T.settings) }), T.display && r(M, h[O], T.display);
      }), h)), h;
    },
    /** Insert a new exact feature before `targetId` in one Undo step (P19, no new document version). */
    insertExactFeatureBefore(u, h, p = []) {
      const f = h.id ?? ke();
      let M = [];
      return v("Insert exact feature before step", (T) => {
        if (Object.hasOwn(T.nodes, f))
          throw new Error(g("Object identity already exists"));
        const O = T.nodes[u];
        if (!O)
          throw new Error(g`Step not found: ${u}`);
        ze(T, Is(h.settings));
        const G = mf(T, u, (Z) => {
          const J = T.nodes[Z], ne = new Set(Object.values(T.nodes).map((re) => re.name));
          return {
            kind: "exact-feature",
            featureVersion: 1,
            id: f,
            source: Z,
            ...er(h.settings),
            name: xt(Cs(h.settings.operation, J?.name ?? O.name), ne),
            color: J?.color ?? O.color,
            transform: ut()
          };
        });
        T.nodes = G.document.nodes, T.roots = G.document.roots, M = G.downstream, h.display && r(T, f, h.display);
        for (const Z of p)
          r(T, Z.id, Z.display);
        const z = new Set(p.map((Z) => Z.id));
        for (const Z of M) {
          const J = T.nodes[Z];
          J?.kind === "exact-feature" && !z.has(Z) && delete J.display;
        }
      }), { id: f, downstream: M };
    },
    /** A plate of sheet metal in one Undo step (document version 61): a closed sketch extruded by the thickness,
     * as a sheet with its bend radius and K-factor. `sketch` is one of the model, or a new outline. */
    addSheetPlate(u) {
      const h = u.id ?? ke(), p = u.plateId ?? ke(), f = typeof u.sketch == "string" ? u.sketch : u.sketchId ?? ke();
      return v("Make sheet metal", (M) => {
        if ([h, p].some((T) => Object.hasOwn(M.nodes, T)))
          throw new Error(g("Object identity already exists"));
        return typeof u.sketch != "string" && (Jn(M, u.sketch), M.sketches ?? (M.sketches = {}), M.sketches[f] = { version: 1, id: f, name: g("Plate"), plane: "XY", profile: structuredClone(u.sketch) }), M.version = Math.max(M.version, 3), M.nodes[p] = { id: p, kind: "extrusion", featureVersion: 1, sketchId: f, distance: u.thickness, symmetric: !1, name: xt(g("Plate"), new Set(M.roots.map((T) => M.nodes[T].name))), color: "#9aa7b4", transform: { ...ut(), ...u.position ? { position: [...u.position] } : {} }, ...u.physics ? { physics: structuredClone(u.physics) } : {} }, M.roots.push(p), Mr(M, h, { kind: "exact-feature", featureVersion: 1, source: p, ...er(u.settings) }), M.nodes[h].name = xt(g("Sheet"), new Set(M.roots.filter((T) => T !== h).map((T) => M.nodes[T].name))), u.display && r(M, h, u.display), [h];
      }), h;
    },
    /** A sketch on a face of a top-level body, extruded from it or cut into it, in one Undo step (document version 62).
     * `sketch` is a sketch of the model that lies on a face of `source`, or a new one. */
    addFaceSketchFeature(u) {
      const h = u.id ?? ke(), p = typeof u.sketch == "string" ? u.sketch : u.sketchId ?? ke();
      if (!gl(u.settings.operation))
        throw new Error(g("Extrude or cut a sketch on a face."));
      return v(u.settings.operation === "cut" ? "Cut into face" : "Extrude on face", (f) => {
        if (Object.hasOwn(f.nodes, h))
          throw new Error(g("Object identity already exists"));
        if (typeof u.sketch != "string") {
          if (f.sketches?.[p])
            throw new Error(g("Object identity already exists"));
          Jn(f, u.sketch.profile), f.sketches ?? (f.sketches = {}), f.sketches[p] = { version: 1, id: p, name: u.sketch.name ?? g("Sketch on face"), plane: Ni(u.sketch.plane), profile: structuredClone(u.sketch.profile) };
        }
        return Mr(f, h, { kind: "exact-feature", featureVersion: 1, source: u.source, ...er({ ...u.settings, sketchId: p }) }), u.display && r(f, h, u.display), [h];
      }), h;
    },
    /** A sheet (document version 63) made from points or curves, as a reference body in one Undo step. */
    addSurface(u) {
      const h = u.id ?? ke();
      return v("Add surface", (p) => {
        if (Object.hasOwn(p.nodes, h))
          throw new Error(g("Object identity already exists"));
        ze(p, u.definition.from === "network" ? fo : u.definition.from === "coons" ? Pi : Ss);
        const f = _i(u.definition, p);
        delete f.distanceValue;
        const M = xt(u.name?.trim() || g("Surface"), new Set(p.roots.map((T) => p.nodes[T].name)));
        return p.nodes[h] = { id: h, kind: "surface", surfaceVersion: 1, ...f, name: M, color: u.color ?? "#5fa8d3", reference: !0, transform: ut() }, p.roots.push(h), u.display && r(p, h, u.display), [h];
      }), h;
    },
    /** Change what a surface is made from. `above`: what is made of it, computed again, in the same Undo step. */
    editSurface(u, h, p, f = []) {
      v("Edit surface", (M) => {
        const T = M.nodes[u];
        if (T?.kind !== "surface")
          throw new Error(g("Select a surface"));
        Dn(M, u);
        const O = _i(h, M);
        delete O.distanceValue, O.from === "network" ? ze(M, fo) : O.from === "coons" && ze(M, Pi);
        const { id: G, name: z, color: Z, transform: J, reference: ne, provenance: re, physics: Q } = T;
        M.nodes[u] = { id: u, kind: "surface", surfaceVersion: 1, ...O, name: z, color: Z, transform: J, reference: ne, ...re ? { provenance: re } : {}, ...Q ? { physics: Q } : {} }, p && r(M, u, p);
        for (const se of f)
          r(M, se.id, se.display);
      });
    },
    /** Thicken, join or split with sheets (document version 63), in one Undo step. The bodies an entry uses (`source`, `others`)
     * leave the top level; the new ones take the place of the first. Two cuts may share their source and sheet (both sides). */
    addSurfaceFeatures(u) {
      if (!u.length)
        throw new Error(g("Select a sheet"));
      const h = u.map((f) => f.id ?? ke()), p = u[0].settings.operation;
      return v(p === "thicken" ? "Thicken sheet" : p === "join" ? "Join sheets" : p === "sheet-fillet" ? "Fillet sheets" : p === "trim" ? "Trim sheet" : p === "extend" ? "Extend sheet" : "Cut with a sheet", (f) => {
        const M = [...new Set(u.flatMap((z) => [z.source, ...z.others ?? []]))], T = new Set(f.roots.map((z) => f.nodes[z].name));
        for (const z of M) {
          if (!f.roots.includes(z))
            throw new Error(g("Select top-level bodies"));
          if (f.joints?.some((Z) => Z.bodyA === z || Z.bodyB === z))
            throw new Error(g("Detach this body’s joints before adding an exact feature"));
          if (f.tracers?.some((Z) => Z.bodyId === z))
            throw new Error(g("Remove this body’s motion tracers before adding an exact feature"));
          if (f.nodes[z].role === "hole")
            throw new Error(g("Hole cutters cannot be split; split the body they cut"));
        }
        ze(f, u.some((z) => Qa(z.settings)) ? fo : u.some((z) => ec(z.settings)) ? Ha : Ss);
        const O = f.roots.indexOf(u[0].source), G = [];
        return u.forEach((z, Z) => {
          const { operation: J } = z.settings, ne = f.nodes[z.source], re = J === "split" ? z.others ?? [] : J === "trim" ? [z.source] : [z.source, ...z.others ?? []];
          if (!Jl(J))
            throw new Error(g("Choose thicken, join or cut"));
          if (Object.hasOwn(f.nodes, h[Z]))
            throw new Error(g("Object identity already exists"));
          for (const pe of re)
            if (xr(f, pe) === !1)
              throw new Error(g`${f.nodes[pe].name} is a solid, not a sheet. Thicken, join and cut take sheets.`);
          if (J === "split" && (xr(f, z.source) !== !1 || ne.reference))
            throw new Error(xr(f, z.source) ? Ti(ne) : g("Reference helpers cannot be combined into printable solids"));
          if (J === "trim") {
            const pe = z.others?.[0] ? f.nodes[z.others[0]] : void 0;
            if (!pe || xr(f, pe.id) !== !1 || pe.reference)
              throw new Error(pe && xr(f, pe.id) ? Ti(pe) : g("Reference helpers cannot be combined into printable solids"));
          }
          const Q = ne.physics, se = xt(J === "join" && !z.others?.length ? g`${ne.name}, closed` : J === "split" ? z.settings.keep === "below" ? g`${ne.name} below the sheet` : g`${ne.name} above the sheet` : Cs(J, ne.name), T);
          T.add(se), f.nodes[h[Z]] = {
            kind: "exact-feature",
            featureVersion: 1,
            source: z.source,
            ...z.others?.length ? { others: [...z.others] } : {},
            ...er(z.settings),
            id: h[Z],
            name: se,
            color: J === "thicken" ? "#8fa3b5" : ne.color,
            transform: ut(),
            ...J === "join" || J === "sheet-fillet" || J === "trim" || J === "extend" ? { reference: !0 } : {},
            ...Q && J === "split" ? { physics: structuredClone(Q) } : {}
          }, z.display && r(f, h[Z], z.display), G.push(h[Z]);
        }), f.roots = f.roots.filter((z) => !M.includes(z)), f.roots.splice(Math.min(O, f.roots.length), 0, ...G), h;
      }), h;
    },
    /** Change an exact feature's settings. Without a new display the old mesh is dropped (stale). */
    /** `above`: features made on it, computed again for the new settings, in the same Undo step. `thickness`: of the plate a sheet is made of. */
    editExactFeature(u, h, p, f = [], M, T) {
      v("Edit exact feature", (O) => {
        const G = O.nodes[u];
        if (G?.kind !== "exact-feature")
          throw new Error(g("Select an exact feature"));
        if (T) {
          if (!G.sketchId)
            throw new Error(g("Only an extrusion or cut on a face has a sketch"));
          if (T.plane !== void 0 && typeof T.plane != "object")
            throw new Error(g("Choose another face; the sketch stays on a face."));
          const Z = O.sketches?.[G.sketchId];
          let J = T.plane ? { ...T, plane: Ni(T.plane) } : { ...T };
          if (J.profile && Z && J.profile.kind !== Z.profile.kind) {
            Jn(O, J.profile), O.sketches[G.sketchId] = { ...Z, profile: { ...structuredClone(J.profile), id: Z.profile.id } };
            const { profile: ne, ...re } = J;
            J = re;
          } else J.profile && Z && (J = { ...J, profile: { ...J.profile, id: Z.profile.id } });
          kr(O, G.sketchId, J);
        }
        $r(O, u, G.kind), ze(O, Is(h));
        const z = { ...G };
        delete z.display;
        for (const Z of vs)
          delete z[Z];
        if (O.nodes[u] = { ...z, ...er(h) }, M !== void 0) {
          const Z = O.nodes[G.source];
          if (Z.kind !== "extrusion")
            throw new Error(g("Only a plate drawn as a sketch has a thickness to change here. Change the body the sheet was made of."));
          O.nodes[Z.id] = { ...Z, distance: M };
        }
        p && r(O, u, p);
        for (const Z of f)
          r(O, Z.id, Z.display);
      });
    },
    /** Take an exact feature out again: its source takes its place. `above`: the features made on it, computed again. */
    removeExactFeature(u, h = []) {
      v("Remove exact feature", (p) => {
        if (p.nodes[u]?.kind !== "exact-feature")
          throw new Error(g("Select an exact feature"));
        $r(p, u, "exact-feature");
        const f = p.roots.find((T) => vc(p, T, u)), M = yf(p, u);
        for (const { id: T, display: O } of h)
          r(p, T, O);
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
      const f = u.map((M) => M.id ?? ke());
      return v(h, (M) => {
        const T = u.some((G) => !G.copyOf && G.body.freeform) ? ji : u.some((G) => G.copyOf) ? Di : 45;
        ze(M, T);
        const O = new Set(M.roots.map((G) => M.nodes[G].name));
        return u.forEach((G, z) => {
          if (Object.hasOwn(M.nodes, f[z]))
            throw new Error(g("Object identity already exists"));
          const Z = xt(G.name.trim() || g("STEP body"), O);
          O.add(Z);
          const J = G.color && /^#[0-9a-fA-F]{6}$/.test(G.color) ? G.color : "#9aa7b4";
          if (G.copyOf) {
            const { position: ne, rotation: re } = G.copyOf.transform;
            M.nodes[f[z]] = { id: f[z], kind: "instance", instanceVersion: 1, source: f[G.copyOf.source], name: Z, color: J, transform: { position: [...ne], rotation: [...re], scale: [1, 1, 1] } };
          } else
            M.nodes[f[z]] = {
              ...Oi(G.body),
              id: f[z],
              name: Z,
              color: J,
              transform: { ...ut(), position: G.position ? [...G.position] : [0, 0, 0] }
            };
          M.roots.push(f[z]);
        }), p.length && Mf(M, p, f), f;
      }), f;
    },
    /** Replace an existing exact-body's B-rep, display and saved freeform cage in one Undo step (P12d slice 1). */
    updateExactBody(u, h, p = "Edit freeform") {
      if (!o)
        throw new Error(g("Imported exact bodies can only be committed by the exact kernel."));
      v(p, (f) => {
        const M = f.nodes[u];
        if (M?.kind !== "exact-body")
          throw new Error(g("Select an exact body"));
        h.freeform && ze(f, ji);
        const { name: T, color: O, transform: G, reference: z, role: Z, provenance: J, physics: ne } = M;
        f.nodes[u] = { ...Oi(h), id: u, name: T, color: O, transform: G, ...z ? { reference: z } : {}, ...Z ? { role: Z } : {}, ...J ? { provenance: J } : {}, ...ne ? { physics: ne } : {} };
      });
    },
    /** Commit display meshes the exact kernel computed for the current model, in one Undo step. */
    /** With `edges`, the feature's edges as they are named now (it was chosen before document version 59). */
    setExactFeatureDisplays(u) {
      u.length && v("Recompute exact features", (h) => {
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
      const f = fn(u);
      if (f.parametric && !p.mergeParameters)
        throw new Error(g("Enable parameter namespace merging when inserting a parametric model"));
      const M = p.replace ?? [];
      v(p.label ?? "Add shape", (T) => {
        if (M.length) {
          if (M.some((O) => !T.roots.includes(O)))
            throw new Error(g("Select a top-level body"));
          T.roots = T.roots.filter((O) => !M.includes(O)), T.joints && (T.joints = Xr(T.joints.filter((O) => T.roots.includes(O.bodyA) && T.roots.includes(O.bodyB)))), Zr(T);
        }
        return ia(T, f, (O) => {
          O.transform.position = O.transform.position.map((G, z) => G + h[z]);
        }, p.mergeParameters ? h : void 0, p.keepSuppressed);
      });
    },
    /** Records where bodies come from and under which licence (document version 56). Exports carry it. */
    recordLicence(u, h) {
      if (!u.length || u.some((p) => !s.roots.includes(p)))
        throw new Error(g("Select top-level bodies, or name them"));
      v("Record source and licence", (p) => {
        xn(p), p.version = Math.max(zr, p.version);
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
      return p.length && v("Remove recorded licence", (f) => {
        for (const M of p) {
          const { provenance: T, ...O } = f.nodes[M], G = T.filter((z) => !h.has(z));
          f.nodes[M] = { ...O, ...G.length ? { provenance: G } : {} };
        }
        return Ii(f), f.provenance?.records.length || delete f.provenance, [...u];
      }), p.length;
    },
    /** Standard parts (fasteners.ts) placed by world transforms, in one Undo step. Each fragment
     * root gets `transform` composed with its own. Returns the new root ids. */
    insertPlaced(u, h = "Insert standard parts") {
      if (!u.length)
        throw new Error(g("Nothing to insert"));
      const p = u.map((M) => fn(M.fragment));
      if (p.some((M) => M.parametric))
        throw new Error(g("Enable parameter namespace merging when inserting a parametric model"));
      let f = [];
      return v(h, (M) => (f = p.flatMap((T, O) => ia(M, T, (G) => {
        G.transform = wf(u[O].transform, G.transform);
      })), f)), f;
    },
    /** Standard holes (`hole` nodes, document version 47) in one Undo step. With `target`, the
     * holes cut that top-level body: they join it when it is already a solid/hole union, otherwise
     * the body and the holes become one. Returns the hole ids. */
    addStandardHoles(u, h, p = "Add standard hole") {
      if (!u.length)
        throw new Error(g("Nothing to insert"));
      const f = u.map(() => ke());
      return v(p, (M) => {
        ze(M, 47);
        const T = new Set(Object.values(M.nodes).map((J) => J.name));
        if (u.forEach((J, ne) => {
          const re = xt(J.name ?? g`${J.hole.standard.thread} hole`, T);
          T.add(re), M.nodes[f[ne]] = { ...structuredClone(J.hole), id: f[ne], name: re, color: "#7d8794", role: "hole", transform: structuredClone(J.transform) };
        }), h === void 0)
          return M.roots.push(...f), f;
        const O = M.nodes[h];
        if (!O || !M.roots.includes(h))
          throw new Error(g("Choose a top-level body for the hole"));
        if (O.reference || O.role === "hole")
          throw new Error(g("Holes cut solid bodies, not reference helpers or other holes"));
        const G = JSON.stringify(O.transform) === JSON.stringify(ut());
        if (O.kind === "boolean" && O.useHoleRoles && G && O.inputs.length + f.length <= 100)
          return O.inputs = [...O.inputs, ...f], f;
        if (M.joints?.some((J) => J.bodyA === h || J.bodyB === h))
          throw new Error(g("Detach the selected bodies’ joints before combining them"));
        const z = ke(), Z = O.physics ?? on();
        return M.nodes[z] = { id: z, kind: "boolean", operation: "union", inputs: [h, ...f], useHoleRoles: !0, name: O.name, color: O.color, transform: ut(), physics: { ...Z, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0 } }, O.name = xt(g`${O.name} body`, T), M.roots.splice(M.roots.indexOf(h), 1, z), f;
      }), f;
    },
    add(u, h = {}) {
      const p = ke();
      return v(`Add ${u.kind}`, (f) => (f.nodes[p] = { ...structuredClone(u), id: p, name: xt(h.name ?? `${u.kind[0].toUpperCase()}${u.kind.slice(1)}`, new Set(f.roots.map((M) => f.nodes[M].name))), color: h.color ?? "#eea52b", transform: structuredClone(h.transform ?? ut()) }, f.roots.push(p), [p])), p;
    },
    update(u, h) {
      v("Edit object", (p) => {
        if (!p.nodes[u])
          throw new Error(g("Object does not exist"));
        if (Dn(p, u), p.version >= 5 && "provenance" in h)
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
        h.physics?.massOverride !== void 0 && ze(p, Ai), h.physics?.collisionMode !== void 0 && ze(p, Ci);
        const f = Ul(p.nodes[u], { ...p.nodes[u], ...structuredClone(h) });
        Hr(p, f), p.nodes[u] = f;
      });
    },
    transform(u) {
      v("Transform selection", (h) => {
        for (const { id: p, transform: f } of u) {
          if (!h.nodes[p])
            throw new Error(g("Object does not exist"));
          Dn(h, p);
          const M = { ...h.nodes[p], transform: Bl(h.nodes[p], structuredClone(f)) };
          Hr(h, M), h.nodes[p] = M;
        }
      });
    },
    setRole(u, h = i) {
      v("Change solid/hole role", (p) => {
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
      const p = [...new Set(h)], f = ke();
      return v(u === "subtract" ? "Subtract (first selected is the base)" : u, (M) => {
        if (p.length < 2 || !p.every((re) => M.roots.includes(re)))
          throw new Error(g("Select at least two top-level bodies"));
        if (p.some((re) => M.nodes[re].reference))
          throw new Error(g("Reference helpers cannot be combined into printable solids"));
        if (M.joints?.some((re) => p.includes(re.bodyA) || p.includes(re.bodyB)))
          throw new Error(g("Detach the selected bodies’ joints before combining them"));
        const T = u === "union" ? p.filter((re) => M.nodes[re].role === "hole") : [], O = p.filter((re) => !T.includes(re)), G = T.length > 0, z = O.length ? O : p, Z = z[0], J = M.nodes[Z].physics ?? on();
        if (z.some((re) => {
          const Q = M.nodes[re].physics ?? on();
          return Q.densityKgM3 !== J.densityKgM3 || Q.friction !== J.friction || Q.restitution !== J.restitution || Q.motion !== J.motion;
        }))
          throw new Error(g("Combined solids must share density, contact material and motion type. Keep different materials as separate bodies."));
        M.nodes[f] = { id: f, kind: "boolean", operation: u, inputs: p, ...G ? { useHoleRoles: !0, ...O.length ? {} : { role: "hole" } } : {}, name: u[0].toUpperCase() + u.slice(1), color: M.nodes[Z].color, transform: ut(), physics: { ...J, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0, massOverride: void 0 } }, G && (M.version = Math.max(M.version, 7));
        const ne = Math.min(...p.map((re) => M.roots.indexOf(re)));
        return M.roots = M.roots.filter((re) => !p.includes(re)), M.roots.splice(ne, 0, f), [f];
      }), f;
    },
    separate(u) {
      v("Separate operands", (h) => {
        const p = h.nodes[u];
        if (p?.kind !== "boolean" || !h.roots.includes(u))
          throw new Error(g("Select a top-level operation"));
        if (h.joints?.some((f) => f.bodyA === u || f.bodyB === u))
          throw new Error(g("Detach this body’s joints before separating its operands"));
        if (JSON.stringify(p.transform) !== JSON.stringify(ut()))
          throw new Error(g("Reset the operation transform before separating its operands"));
        if (h.version >= 5 && p.provenance)
          for (const f of p.inputs)
            h.nodes[f].provenance = [.../* @__PURE__ */ new Set([...h.nodes[f].provenance ?? [], ...p.provenance])];
        return h.roots.splice(h.roots.indexOf(u), 1, ...p.inputs), delete h.nodes[u], Ii(h), h.parametric && (h.parametric.bindings = h.parametric.bindings.filter((f) => f.nodeId !== u)), [...p.inputs];
      });
    },
    duplicate(u = i) {
      v("Duplicate", (h) => {
        const p = u.filter((G) => h.roots.includes(G));
        if (!p.length)
          throw new Error(g("Select a top-level body"));
        const f = h.parametric?.bindings.slice() ?? [], M = [], T = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map();
        for (const G of p) {
          const z = /* @__PURE__ */ new Map(), Z = (re) => {
            if (z.has(re))
              return z.get(re);
            const Q = ke();
            z.set(re, Q);
            const se = mo(h.nodes[re]);
            if (se.id = Q, se.kind === "boolean" && (se.inputs = se.inputs.map(Z)), (se.kind === "mirror" || se.kind === "split" || se.kind === "pattern" || se.kind === "exact-feature") && (se.source = Z(se.source)), se.kind === "exact-feature" && Object.assign(se, ks(se, (pe) => z.get(pe))), se.kind === "exact-feature" && se.sketchId && h.sketches?.[se.sketchId]) {
              const pe = structuredClone(h.sketches[se.sketchId]);
              pe.id = ke(), pe.profile.id = ke(), delete pe.artworkSourceId, delete pe.artworkProfile, typeof pe.plane == "object" && "face" in pe.plane && (pe.plane = { face: Xa(pe.plane.face, (De) => z.get(De)) }), h.sketches[pe.id] = pe, se.sketchId = pe.id;
            }
            if (Vs(se)) {
              let pe = T.get(se.sketchId);
              if (!pe) {
                pe = ke(), T.set(se.sketchId, pe);
                const De = structuredClone(h.sketches[se.sketchId]);
                De.id = pe, De.profile.id = ke(), delete De.artworkSourceId, delete De.artworkProfile, h.sketches[pe] = De;
              }
              se.sketchId = pe;
            }
            return h.nodes[Q] = se, Q;
          }, J = Z(G), ne = h.nodes[J];
          ne.name = xt(ne.name.replace(/(?: copy| Kopie)(?: \d+)?$/, "") + g(" copy"), new Set(h.roots.map((re) => h.nodes[re].name))), ne.transform.position[0] += 10, h.roots.push(J), M.push(J);
          for (const [re, Q] of z)
            O.set(re, Q);
          h.parametric && h.parametric.bindings.push(...f.filter((re) => z.has(re.nodeId)).map((re) => ({ ...re, nodeId: z.get(re.nodeId), expression: re.nodeId === G && re.property === "positionX" ? Fl(re.expression, h.parametric, 10) : re.expression })));
        }
        if (Wa(h, h, O), h.version >= 8 && h.tracers) {
          const G = h.tracers.slice();
          h.tracers.push(...G.filter((z) => O.has(z.bodyId)).map((z) => ({ ...structuredClone(z), id: ke(), bodyId: O.get(z.bodyId) })));
        }
        return h.joints && h.joints.push(...$c(h.joints.filter((G) => p.includes(G.bodyA) && p.includes(G.bodyB)), O, h.joints)), M;
      });
    },
    remove(u = i, h = "Delete") {
      v(h, (p) => {
        if (!u.some((f) => p.roots.includes(f)))
          throw new Error(g("Select a top-level body"));
        return p.roots = p.roots.filter((f) => !u.includes(f)), p.joints && (p.joints = Xr(p.joints.filter((f) => p.roots.includes(f.bodyA) && p.roots.includes(f.bodyB)))), Zr(p), [];
      });
    },
    setInitialVelocity(u, h, p) {
      v("Set initial velocity", (f) => {
        if (Tn(f), !f.roots.includes(u))
          throw new Error(g("Select a top-level body"));
        f.nodes[u].physics = { ...f.nodes[u].physics ?? on(), initialVelocityMmS: [...h], initialAngularVelocityDps: [...p] };
      });
    },
    setSimulation(u) {
      v("Configure simulation", (h) => {
        Tn(h), (u.ignoreJointedCollisions !== void 0 || u.collisionExclusions !== void 0) && ze(h, Ci), h.simulation = structuredClone(u);
      });
    },
    applyPhysicsMaterial(u, h = i) {
      v("Change physics material", (p) => {
        if (!h.length)
          throw new Error(g("Select a top-level body"));
        for (const f of h) {
          if (!p.roots.includes(f) || p.nodes[f].reference || p.nodes[f].role === "hole")
            throw new Error(g("Select a top-level body"));
          p.nodes[f].physics = Ll(p.nodes[f].physics ?? on(), u);
        }
      });
    },
    /** Set or clear explicit mass, centre-of-mass or inertia overrides (document version 78). */
    setMassOverride(u, h) {
      v(h ? "Set mass override" : "Clear mass override", (p) => {
        if (!p.roots.includes(u) || p.nodes[u].reference || p.nodes[u].role === "hole")
          throw new Error(g("Select a top-level body"));
        const f = p.nodes[u].physics ?? on();
        if (h === void 0) {
          const T = { ...f };
          delete T.massOverride, p.nodes[u].physics = T;
          return;
        }
        ze(p, Ai);
        const M = {};
        h.massKg !== void 0 && (M.massKg = h.massKg), h.centerOfMassMm !== void 0 && (M.centerOfMassMm = [...h.centerOfMassMm]), h.inertiaKgMm2 !== void 0 && (M.inertiaKgMm2 = [...h.inertiaKgMm2]), p.nodes[u].physics = { ...f, massOverride: M };
      });
    },
    addJoint(u, h, p, f, M, T = {}) {
      let O = "";
      return v("Add connector", (G) => {
        Tn(G);
        const z = Ei(G, u, h, p, f, M, T);
        ["hinge", "slider"].includes(u) && (z.control = { port: Ga(G.joints ?? []) }), O = z.id, (G.joints ?? (G.joints = [])).push(z);
      }), O;
    },
    moveJoint(u, h, p) {
      v("Move connector", (f) => {
        const M = f.joints?.find((O) => O.id === u);
        if (!M)
          throw new Error(g("Unknown connector"));
        const T = Ei(f, M.kind, M.bodyA, M.bodyB, h, p);
        for (const O of ["anchorA", "anchorB", "axisA", "axisB"])
          M[O] = T[O];
      });
    },
    updateJoint(u, h) {
      v("Edit connector", (p) => {
        const f = p.joints?.find((M) => M.id === u);
        if (!f)
          throw new Error(g("Unknown connector"));
        (h.spring !== void 0 || h.drive !== void 0) && ze(p, Rl), Object.assign(f, structuredClone(h)), "spring" in h && h.spring === void 0 && delete f.spring, "drive" in h && h.drive === void 0 && delete f.drive;
      });
    },
    /** Printer profiles (document version 69): one Undo step each. The active one sizes every script parameter that names a fit. */
    editPrinters(u, h, p = []) {
      j(u, h, p);
    },
    addPrinterProfile(u, h = !0) {
      const p = u.id ?? ke();
      return j("Add printer profile", (f) => {
        if (f.profiles.some((M) => M.id === p))
          throw new Error(g("That printer profile exists already"));
        f.profiles.push(structuredClone({ ...u, id: p })), h && (f.active = p);
      }), p;
    },
    /** Requirements kept in the model (document version 64): one Undo step each; returns the new one's id. */
    addRequirement(u) {
      const h = u.id ?? ke();
      return v("Add requirement", (p) => {
        ze(p, u.face !== void 0 || u.direction !== void 0 ? Si : Pl), p.requirements = [...p.requirements ?? [], structuredClone({ ...u, id: h })];
      }), h;
    },
    updateRequirement(u, h) {
      v("Edit requirement", (p) => {
        const f = p.requirements ?? [], M = f.findIndex((O) => O.id === u);
        if (M < 0)
          throw new Error(g("No such requirement"));
        const T = { ...f[M], ...structuredClone(h) };
        for (const O of Object.keys(T))
          T[O] === void 0 && delete T[O];
        (T.face !== void 0 || T.direction !== void 0) && ze(p, Si), p.requirements = f.map((O, G) => G === M ? T : O);
      });
    },
    /** Building instructions (document version 66): the whole block replaced in one Undo step; undefined removes it. */
    setInstructions(u, h = "Edit building steps") {
      v(h, (p) => {
        if (!u) {
          delete p.instructions;
          return;
        }
        ze(p, u.steps.some((f) => f.view !== void 0) ? Ka : Ya), p.instructions = structuredClone(u), _l(p);
      });
    },
    removeRequirement(u) {
      v("Remove requirement", (h) => {
        const p = h.requirements ?? [];
        if (!p.some((M) => M.id === u))
          throw new Error(g("No such requirement"));
        const f = p.filter((M) => M.id !== u);
        f.length ? h.requirements = f : delete h.requirements;
      });
    },
    removeJoint(u) {
      v("Remove connector", (h) => {
        h.joints && (h.joints = Xr(h.joints.filter((p) => p.id !== u)));
      });
    },
    /** Couple two hinges as meshing gears: ω(second) = ratio · ω(first), relative to each hinge frame. */
    meshGears(u, h, p) {
      v("Mesh gears", (f) => {
        const M = f.joints?.find((O) => O.id === u), T = f.joints?.find((O) => O.id === h);
        if (M?.kind !== "hinge" || T?.kind !== "hinge" || M === T)
          throw new Error(g("Choose two different hinge connectors"));
        if (!Number.isFinite(p) || Math.abs(p) < 1e-3 || Math.abs(p) > 1e3)
          throw new Error(g("Gear ratio must be between 0.001 and 1000 in magnitude"));
        Tn(f), delete T.gearMesh, M.gearMesh = { joint: T.id, ratio: p };
      });
    },
    unmeshGears(u) {
      v("Unmesh gears", (h) => {
        const p = h.joints?.find((f) => f.id === u);
        if (!p?.gearMesh)
          throw new Error(g("This connector has no gear mesh"));
        delete p.gearMesh;
      });
    },
    addTracer(u, h, p = "#ef8354") {
      let f = "";
      return v("Add motion tracer", (M) => {
        Tn(M), f = ke(), (M.tracers ?? (M.tracers = [])).push({ id: f, bodyId: u, point: [...h], color: p });
      }), f;
    },
    removeTracer(u) {
      v("Remove motion tracer", (h) => {
        h.version >= 8 && (h.tracers = h.tracers?.filter((p) => p.id !== u));
      });
    },
    setMotorPort(u, h) {
      v("Configure motor port", (p) => {
        const f = p.joints?.find((M) => M.id === u);
        if (!f || !["hinge", "slider"].includes(f.kind))
          throw new Error(g("Unknown hinge joint"));
        h === null ? delete f.control : f.control = { port: h };
      });
    },
    detachJoints(u = i) {
      v("Detach joints", (h) => {
        h.joints && (h.joints = Xr(h.joints.filter((p) => !u.includes(p.bodyA) && !u.includes(p.bodyB))));
      });
    },
    undo() {
      const u = w.pop();
      if (!u)
        return;
      const h = c;
      $.push(F()), { document: s, selection: i, label: c } = u, a++, N({ version: 1, kind: "undo" }, `Undo: ${h}`), R();
    },
    redo() {
      const u = $.pop();
      u && (w.push(F()), { document: s, selection: i, label: c } = u, a++, N({ version: 1, kind: "redo" }, `Redo: ${c}`), R());
    },
    /** Takes another state of this project (from a connected agent) as one Undo step. */
    replaceDocument(u, h) {
      const p = fn(u);
      if (p.id !== s.id)
        throw new Error(g("The change belongs to another project."));
      v(h, (f) => {
        const M = f;
        for (const T of Object.keys(M))
          delete M[T];
        return Object.assign(M, structuredClone(p)), i.filter((T) => p.roots.includes(T));
      });
    },
    load(u) {
      s = Gr(typeof u == "string" ? ml(u) : fn(u)), l = !1, i = [], w.length = 0, $.length = 0, c = "Opened", a++, R();
    },
    serialize() {
      return Ba(s);
    },
    dispose() {
      b = !0, S.clear(), y.clear(), w.length = 0, $.length = 0;
    }
  };
  return ue;
}
const vf = { stl: "sidecar", "3mf": "embedded", obj: "comments", urdf: "comments", mjcf: "comments", sdf: "comments", step: "comments", ldraw: "comments", dxf: "comments" }, js = (e, t) => e.roots.includes(t) && !e.nodes[t].reference && e.nodes[t].role !== "hole", Ec = (e) => typeof e == "string" && !!e.trim() && e.length <= 4096 && !/[\u0000-\u001f]/.test(e);
function Ac(e, t, n) {
  const o = fn(e), r = (n?.length ? n : o.roots).filter((w) => js(o, w)), s = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  if (o.version >= 5) {
    const w = ($) => {
      if (i.has($))
        return;
      i.add($);
      const S = o.nodes[$], y = [...S.provenance ?? []];
      s.push({ id: $, provenanceIds: y }), y.forEach((L) => a.add(L)), ic(S).forEach(w);
    };
    r.forEach(w);
  }
  const c = (o.version >= 5 ? o.provenance?.records ?? [] : []).filter((w) => a.has(w.id)), l = c.length > 0, b = vf[t];
  return { format: t, rootIds: r, attributed: l, records: c, nodes: s, carrier: b, terms: sc(c), notesRequired: l && (b === "sidecar" || b === "embedded") };
}
function Sf(e, t, n = {}) {
  const o = Ac(e, t, n.rootIds);
  if (o.terms.nonCommercial.length && !n.nonCommercial)
    throw new Js(o.terms.nonCommercial, "export");
  if (o.notesRequired && !Ec(n.modificationNotes))
    throw new Error(g("Describe changes since insertion accurately (modificationNotes), including when unchanged."));
  return o;
}
const dr = { value: -1 / 0, exact: !0 }, vo = { value: 1 / 0, exact: !1 }, eo = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Xs = (e) => 1e-9 * (1 + Math.abs(e)), aa = /* @__PURE__ */ new WeakMap();
function Ef(e) {
  let t = aa.get(e);
  return t || (t = Eu(e), aa.set(e, t)), t;
}
function Os(e) {
  if (!e.length)
    return dr;
  const t = Math.max(...e.map((n) => n.value));
  return { value: t, exact: t === -1 / 0 || e.some((n) => n.exact && n.value >= t - Xs(t)) };
}
function Cc(e) {
  const [t, ...n] = e;
  return !t || t.value === -1 / 0 ? dr : { value: t.value, exact: t.exact && n.every((o) => o.value < t.value - Xs(t.value)) };
}
const Ic = (e) => ({ value: e.reduce((t, n) => t + n.value, 0), exact: e.every((t) => t.exact) }), jc = (e) => e.length === 1 ? e[0] : { value: Math.min(...e.map((t) => t.value)), exact: !1 };
function Af(e) {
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
      return dr;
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
      const [r, s, i, a] = Af(e.angle);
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
      return dr;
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
        return { value: Su(Ef(e.smooth), t), exact: !0 };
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
        return dr;
      const i = Math.min(Math.abs(e.angle), 360) * Math.PI / 180, [a, c] = e.angle > 0 ? [0, i] : [-i, 0], l = (N) => n * Math.cos(N) + o * Math.sin(N), b = Math.atan2(o, n), w = (N) => i >= 2 * Math.PI - 1e-12 || [N - 2 * Math.PI, N, N + 2 * Math.PI].some((C) => C >= a && C <= c), $ = w(b) ? s : Math.max(l(a), l(c)), S = w(b + Math.PI) ? -s : Math.min(l(a), l(c)), y = Os([qt(e.profile, [$, r]), qt(e.profile, [S, r])]), L = qt(e.profile, [-1, 0]);
      return { value: y.value, exact: y.exact && L.exact && L.value <= Xs(0) };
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
        return dr;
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
  const n = fn(e);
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
  const r = Ac(n, t.format, o), s = [...r.records], i = r.nodes.map(({ id: y, provenanceIds: L }) => ({ id: y, provenanceIds: [...L] }));
  if (!s.length)
    throw new Error("No recorded library provenance for selected geometry.");
  const a = t.bytes.slice(), { filename: c, format: l } = t, b = t.modificationNotes, w = new TextEncoder().encode(Ba(n)), [$, S] = await Promise.all([pr(a), pr(w)]);
  return {
    format: "brickwright-model-attribution",
    version: 1,
    scope: "recorded-library-provenance",
    geometryBinding: "caller-supplied-export",
    output: { filename: c, format: l, sha256: $, bytes: a.byteLength, units: "mm", modificationNotes: b },
    project: { id: n.id, title: n.title, sha256: S, hashEncoding: "utf8-serializeDocument" },
    rootIds: o,
    nodes: i,
    records: s,
    ...r.terms.nonCommercial.length ? { nonCommercialUseConfirmed: !0 } : {}
  };
}
function Cf(e) {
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
    Pe(this, "source");
    Pe(this, "color");
    this.source = t, this.color = n;
  }
}
class nn {
  constructor(t, n) {
    Pe(this, "points");
    Pe(this, "source");
    this.points = t, this.source = n ?? `polygon2d([${t.map((o) => "[" + o.join(", ") + "]").join(", ")}])`;
  }
}
class to {
  constructor(t) {
    Pe(this, "points");
    this.points = t;
  }
}
let Ln = class {
  constructor(t, n) {
    Pe(this, "node");
    Pe(this, "scope");
    this.node = t, this.scope = n;
  }
}, gn = class {
  constructor(t, n) {
    Pe(this, "path");
    Pe(this, "receiver");
    this.path = t, this.receiver = n;
  }
}, If = class {
  constructor(t) {
    Pe(this, "value");
    this.value = t;
  }
}, no = class {
  constructor(t) {
    Pe(this, "parent");
    Pe(this, "values", /* @__PURE__ */ new Map());
    Pe(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
};
const Wo = Object.freeze({ steps: 2e4, loopIterations: 64, arrayItems: 256, callDepth: 32, astDepth: 128, astNodes: 8192 });
function jf(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new fr(g("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i = !1, a = !1;
  const c = (B, _, V = "invalid-source") => {
    throw new fr(B, _?.start ?? s, e, V);
  }, l = (B, _) => c(g`Unsupported JSCAD feature “${B}”`, _, "unsupported-feature"), b = (B) => {
    s = B.start, ++o > Wo.steps && c(g("JSCAD evaluation budget exceeded"), B, "resource-limit");
  };
  new TextEncoder().encode(e).length > ho.sourceBytes && c(g("Source exceeds 32 KiB"));
  let w;
  try {
    w = ac(e, { ecmaVersion: 2022, sourceType: "module" });
  } catch (B) {
    return B instanceof RangeError && c(g("JSCAD syntax nesting limit exceeded"), void 0, "resource-limit"), c(g("Invalid JavaScript syntax"), { start: B.pos ?? 0 });
  }
  const $ = [{ node: w, depth: 0 }];
  let S = 0;
  for (; $.length; ) {
    const B = $.pop();
    (++S > 8192 || B.depth > 128) && c(g("JSCAD syntax tree limit exceeded"), B.node, "resource-limit");
    for (const _ of Object.values(B.node))
      for (const V of Array.isArray(_) ? _ : [_])
        V && typeof V == "object" && typeof V.type == "string" && $.push({ node: V, depth: B.depth + 1 });
  }
  const y = (B) => (["__proto__", "prototype", "constructor"].includes(B) && l(B), B), L = () => /* @__PURE__ */ Object.create(null), N = (B) => typeof B == "object" && B !== null && Object.getPrototypeOf(B) === null, C = (B) => ((typeof B != "number" || !Number.isFinite(B) || Math.abs(B) > 1e9) && c(g("Expected a finite JSCAD number")), B), R = (B) => ((!Array.isArray(B) || B.length > Wo.arrayItems) && c(g("Expected a bounded JSCAD array")), B), F = (B, _ = 3) => {
    const V = R(B);
    return V.length !== _ && c(g`Expected a JSCAD vector with ${_} components`), V.map(C);
  }, v = (B) => (B.length > Wo.arrayItems && c(g("JSCAD array limit exceeded"), void 0, "resource-limit"), B), j = (B, _) => (B.length > ho.sourceBytes && c(g("JSCAD expanded source limit exceeded"), void 0, "resource-limit"), new la(B, _));
  function X(B) {
    const _ = [], V = (Me, U = 0) => {
      if (U > 32 && c(g("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(Me))
        for (const me of Me)
          V(me, U + 1);
      else Me instanceof la ? _.push(Me) : c(g("Expected JSCAD solid geometry"));
      _.length > 256 && c(g("JSCAD array limit exceeded"), void 0, "resource-limit");
    };
    for (const Me of B)
      V(Me);
    return _;
  }
  const ee = (B) => (B.length > ho.sourceBytes && c(g("JSCAD generated profile exceeds source budget"), void 0, "resource-limit"), new nn([], B)), W = (B, _) => (_.length || c(g("JSCAD construction returned no solids")), _.length === 1 && B !== "hull" ? _[0] : j(`${B}(${_.map((V) => V.source).join(", ")})`)), q = new no(), Y = L(), oe = L();
  Y.exports = oe, q.values.set("module", Y), q.values.set("exports", oe), q.values.set("require", new gn("require")), q.values.set("Math", new gn("Math")), q.values.set("undefined", void 0);
  function ce(B, _) {
    y(_);
    const V = B.find(_);
    return V || c(g`Unknown JSCAD name “${_}”`), V.values.get(_);
  }
  function te(B, _) {
    if (y(_), B instanceof gn)
      return B.path === "Math" && _ === "PI" ? Math.PI : B.path === "Math" && _ === "E" ? Math.E : new gn(B.path ? `${B.path}.${_}` : _);
    if (Array.isArray(B)) {
      if (_ === "length")
        return B.length;
      if (["push", "concat", "map", "slice"].includes(_))
        return new gn(`array.${_}`, B);
      if (/^\d+$/.test(_))
        return B[Number(_)];
    }
    return N(B) ? B[_] : l(`property ${_}`);
  }
  function ue(B, _) {
    const V = B.computed ? f(B.property, _) : B.property.name;
    return typeof V != "string" && typeof V != "number" && l("computed property", B), y(String(V));
  }
  function u(B, _, V, Me = !1) {
    if (B.type === "Identifier") {
      y(B.name), V.values.set(B.name, _), Me && V.constants.add(B.name);
      return;
    }
    if (B.type === "AssignmentPattern") {
      u(B.left, _ === void 0 ? f(B.right, V) : _, V, Me);
      return;
    }
    if (B.type === "ObjectPattern") {
      for (const U of B.properties)
        (U.type !== "Property" || U.computed) && l("destructuring", U), u(U.value, te(_, String(U.key.name ?? U.key.value)), V, Me);
      return;
    }
    if (B.type === "ArrayPattern") {
      const U = R(_);
      B.elements.forEach((me, ye) => {
        me && u(me, U[ye], V, Me);
      });
      return;
    }
    l(B.type, B);
  }
  function h(B, _, V) {
    if (B.type === "Identifier") {
      const Me = V.find(y(B.name));
      Me || c(g`Unknown JSCAD name “${B.name}”`, B), Me.constants.has(B.name) && l("const reassignment", B), Me.values.set(B.name, _);
      return;
    }
    if (B.type === "MemberExpression") {
      const Me = f(B.object, V), U = ue(B, V);
      if (N(Me)) {
        Me[U] = _;
        return;
      }
      if (Array.isArray(Me) && /^\d+$/.test(U) && Number(U) < 256) {
        Me[Number(U)] = _;
        return;
      }
    }
    l("assignment target", B);
  }
  function p(B, _, V) {
    if (["===", "=="].includes(B))
      return _ === V;
    if (["!==", "!="].includes(B))
      return _ !== V;
    const Me = C(_), U = C(V);
    switch (B) {
      case "+":
        return C(Me + U);
      case "-":
        return C(Me - U);
      case "*":
        return C(Me * U);
      case "/":
        return C(Me / U);
      case "%":
        return C(Me % U);
      case "**":
        return C(Me ** U);
      case "<":
        return Me < U;
      case "<=":
        return Me <= U;
      case ">":
        return Me > U;
      case ">=":
        return Me >= U;
    }
    return l(B);
  }
  function f(B, _) {
    switch (b(B), B.type) {
      case "Literal":
        return B.value === null || ["boolean", "string", "number"].includes(typeof B.value) ? (typeof B.value == "number" && C(B.value), typeof B.value == "string" && B.value.length > 1024 && l("long string", B), B.value) : l("literal", B);
      case "Identifier":
        return ce(_, B.name);
      case "ArrayExpression": {
        const V = [];
        for (const Me of B.elements)
          Me || l("array holes", B), Me.type === "SpreadElement" ? V.push(...R(f(Me.argument, _))) : V.push(f(Me, _)), v(V);
        return V;
      }
      case "ObjectExpression": {
        const V = L();
        for (const Me of B.properties) {
          if (Me.type === "SpreadElement") {
            const U = f(Me.argument, _);
            if (!N(U))
              return l("object spread requires a record", Me);
            for (const [me, ye] of Object.entries(U))
              V[y(me)] = ye;
            continue;
          }
          (Me.type !== "Property" || Me.kind !== "init" || Me.method || Me.computed) && l("object property", Me), V[y(String(Me.key.name ?? Me.key.value))] = f(Me.value, _);
        }
        return V;
      }
      case "MemberExpression":
        return te(f(B.object, _), ue(B, _));
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return (B.async || B.generator) && l("async/generator", B), new Ln(B, _);
      case "CallExpression": {
        const V = f(B.callee, _), Me = [];
        for (const U of B.arguments)
          U.type === "SpreadElement" ? Me.push(...R(f(U.argument, _))) : Me.push(f(U, _)), v(Me);
        return s = B.start, O(V, Me);
      }
      case "BinaryExpression":
        return p(B.operator, f(B.left, _), f(B.right, _));
      case "LogicalExpression": {
        const V = f(B.left, _);
        return B.operator === "&&" ? V && f(B.right, _) : B.operator === "||" ? V || f(B.right, _) : V ?? f(B.right, _);
      }
      case "ConditionalExpression":
        return f(f(B.test, _) ? B.consequent : B.alternate, _);
      case "UnaryExpression": {
        const V = f(B.argument, _);
        return B.operator === "!" ? !V : B.operator === "-" ? C(-C(V)) : B.operator === "+" ? C(V) : l(B.operator, B);
      }
      case "AssignmentExpression": {
        const V = B.operator === "=" ? f(B.right, _) : p(B.operator.slice(0, -1), f(B.left, _), f(B.right, _));
        return h(B.left, V, _), V;
      }
      case "UpdateExpression": {
        const V = C(f(B.argument, _)), Me = V + (B.operator === "++" ? 1 : -1);
        return h(B.argument, Me, _), B.prefix ? Me : V;
      }
      default:
        return l(B.type, B);
    }
  }
  function M(B, _) {
    for (const V of B)
      V.type === "FunctionDeclaration" && ((V.async || V.generator) && l("async/generator", V), _.values.set(y(V.id.name), new Ln(V, _)));
    for (const V of B) {
      const Me = T(V, _);
      if (Me)
        return Me;
    }
  }
  function T(B, _) {
    switch (b(B), B.type) {
      case "VariableDeclaration":
        for (const V of B.declarations)
          u(V.id, V.init ? f(V.init, _) : void 0, _, B.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        f(B.expression, _);
        return;
      case "ReturnStatement":
        return new If(B.argument ? f(B.argument, _) : void 0);
      case "BlockStatement":
        return M(B.body, new no(_));
      case "EmptyStatement":
        return;
      case "IfStatement":
        return f(B.test, _) ? T(B.consequent, _) : B.alternate ? T(B.alternate, _) : void 0;
      case "ForStatement": {
        const V = new no(_);
        B.init && (B.init.type === "VariableDeclaration" ? T(B.init, V) : f(B.init, V));
        let Me = 0;
        for (; !B.test || f(B.test, V); ) {
          ++Me > 64 && c(g("JSCAD loop limit exceeded"), B, "resource-limit");
          const U = T(B.body, V);
          if (U)
            return U;
          B.update && f(B.update, V);
        }
        return;
      }
      case "ImportDeclaration":
        if (B.source.value !== "@jscad/modeling")
          return l(`import ${B.source.value}`, B);
        for (const V of B.specifiers)
          u(V.local, V.type === "ImportSpecifier" ? te(new gn(""), V.imported.name) : new gn(""), _);
        return;
      case "ExportNamedDeclaration":
        if (B.source)
          return l("re-export", B);
        if (B.declaration) {
          T(B.declaration, _);
          const V = Y.exports;
          if (!N(V))
            return l("module exports", B);
          if (B.declaration.type === "VariableDeclaration")
            for (const Me of B.declaration.declarations) {
              if (Me.id.type !== "Identifier")
                return l("export destructuring", Me);
              V[Me.id.name] = ce(_, Me.id.name);
            }
          else
            V[B.declaration.id.name] = ce(_, B.declaration.id.name);
        } else
          for (const V of B.specifiers) {
            if (!N(Y.exports))
              return l("module exports", B);
            Y.exports[V.exported.name] = ce(_, V.local.name);
          }
        return;
      case "ExportDefaultDeclaration": {
        if (!N(Y.exports))
          return l("module exports", B);
        Y.exports.main = B.declaration.type === "FunctionDeclaration" ? new Ln(B.declaration, _) : f(B.declaration, _);
        return;
      }
      default:
        return l(B.type, B);
    }
  }
  function O(B, _) {
    ++r > 32 && c(g("JSCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (B instanceof Ln) {
        const U = new no(B.scope);
        return B.node.id && U.values.set(B.node.id.name, B), B.node.params.forEach((me, ye) => u(me, _[ye], U)), B.node.body.type === "BlockStatement" ? M(B.node.body.body, U)?.value : f(B.node.body, U);
      }
      if (!(B instanceof gn))
        return l("call target");
      let V = B.path;
      if (V === "require")
        return _.length !== 1 || _[0] !== "@jscad/modeling" ? l("require outside @jscad/modeling") : new gn("");
      if (/^transforms\.(mirror|scale)[XYZ]$/.test(V)) {
        const U = "XYZ".indexOf(V.at(-1));
        if (V.startsWith("transforms.mirror")) {
          const me = L();
          me.normal = [0, 0, 0].map((ye, ge) => ge === U ? 1 : 0), _ = [me, ..._], V = "transforms.mirror";
        } else {
          const me = C(_[0]);
          if (me <= 0)
            return l("axis scale requires a positive factor");
          _ = [[1, 1, 1].map((ye, ge) => ge === U ? me : 1), ..._.slice(1)], V = "transforms.scale";
        }
      }
      if (V.startsWith("transforms.")) {
        const U = [], me = (ye, ge = 0) => {
          ge > 32 && c(g("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(ye) ? ye.forEach((xe) => me(xe, ge + 1)) : (U.push(ye), v(U));
        };
        _.slice(1).forEach((ye) => me(ye)), _ = [_[0], ...U];
      }
      if (V.startsWith("Math.")) {
        const me = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot }[V.slice(5)];
        return me ? C(me(..._.map(C))) : l(V);
      }
      if (V === "utils.degToRad")
        return C(_[0]) * Math.PI / 180;
      if (V === "utils.radToDeg")
        return C(_[0]) * 180 / Math.PI;
      if (B.receiver) {
        const U = B.receiver;
        switch (V) {
          case "array.push":
            return v([...U, ..._]), U.push(..._), U.length;
          case "array.concat":
            return v(U.concat(..._.map((me) => Array.isArray(me) ? me : [me])));
          case "array.slice":
            return U.slice(_[0] === void 0 ? 0 : C(_[0]), _[1] === void 0 ? void 0 : C(_[1]));
          case "array.map":
            return v(U.map((me, ye) => O(_[0], [me, ye, U])));
        }
        return l(V);
      }
      if (V.startsWith("maths.vec2.")) {
        const U = V.slice(11);
        if (U === "create")
          return [0, 0];
        const me = R(_[0]);
        if (me.length !== 2)
          return l(V);
        let ye;
        if (U === "fromAngleRadians") {
          const ge = C(_[1]);
          ye = [Math.cos(ge), Math.sin(ge)];
        } else if (U === "normal") {
          const ge = F(_[1], 2);
          ye = [-ge[1], ge[0]];
        } else if (U === "scale") {
          const ge = F(_[1], 2), xe = C(_[2]);
          ye = ge.map((Ie) => Ie * xe);
        } else
          return l(V);
        return me[0] = C(ye[0]), me[1] = C(ye[1]), me;
      }
      if (["primitives.rectangle", "primitives.circle", "primitives.ellipse"].includes(V)) {
        const U = _[0] === void 0 ? L() : _[0];
        if (!N(U) || _.length > 1)
          return l(`${V} arguments`);
        const me = V === "primitives.rectangle", ye = me ? ["size", "center"] : ["radius", "center", "segments"];
        for (const ve of Object.keys(U))
          if (!ye.includes(ve))
            return l(`${V}.${ve}`);
        const ge = F(U.center ?? [0, 0], 2), xe = me ? F(U.size ?? [2, 2], 2) : V === "primitives.circle" ? [C(U.radius ?? 1), C(U.radius ?? 1)] : F(U.radius ?? [1, 1], 2);
        if (xe.some((ve) => ve <= 0) && c(g("Expected positive JSCAD profile dimensions")), me) {
          const [ve, Ne] = xe.map((Fe) => Fe / 2);
          return new nn([[-ve, -Ne], [ve, -Ne], [ve, Ne], [-ve, Ne]].map((Fe) => Fe.map((Ve, He) => C(Ve + ge[He]))));
        }
        const Ie = C(U.segments ?? 32);
        return (!Number.isInteger(Ie) || Ie < 3 || Ie > 256) && c(g("JSCAD profile segments must be an integer from 3 to 256")), new nn(Array.from({ length: Ie }, (ve, Ne) => {
          const Fe = 2 * Math.PI * Ne / Ie;
          return [C(ge[0] + xe[0] * Math.cos(Fe)), C(ge[1] + xe[1] * Math.sin(Fe))];
        }));
      }
      if (V.startsWith("transforms.") && _.slice(1).some((U) => U instanceof nn)) {
        const U = _.slice(1);
        if (!U.length || !U.every((ve) => ve instanceof nn))
          return l(`${V} mixed profiles/solids`);
        if (V === "transforms.transform") {
          const ve = R(_[0]).map(C);
          if (ve.length !== 16 || [ve[2], ve[6], ve[14]].some((Fe) => Fe !== 0) || ve[3] !== 0 || ve[7] !== 0 || ve[11] !== 0 || ve[15] !== 1)
            return l("profile affine matrix");
          const Ne = U.map((Fe) => ee(`affine2d(${[ve[0], ve[4], ve[12], ve[1], ve[5], ve[13]].join(",")}, ${Fe.source})`));
          return Ne.length === 1 ? Ne[0] : Ne;
        }
        if (V === "transforms.mirror") {
          const ve = _[0];
          if (!N(ve) || Object.keys(ve).some((wt) => !["normal", "origin"].includes(wt)))
            return l(V + " options");
          const Ne = F(ve.normal ?? [0, 0, 1]), Fe = F(ve.origin ?? [0, 0, 0]);
          if (Fe[2] !== 0 || Ne[2] !== 0 && (Ne[0] !== 0 || Ne[1] !== 0))
            return l("profile mirror outside XY plane");
          if (Ne[2] !== 0)
            return _.length === 2 ? _[1] : _.slice(1);
          const [Ve, He] = Ne, _e = Ve * Ve + He * He;
          _e || c(g("Transform axis must be nonzero"));
          const Ye = [1 - 2 * Ve * Ve / _e, -2 * Ve * He / _e, 0, -2 * Ve * He / _e, 1 - 2 * He * He / _e, 0];
          Ye[2] = Fe[0] - Ye[0] * Fe[0] - Ye[1] * Fe[1], Ye[5] = Fe[1] - Ye[3] * Fe[0] - Ye[4] * Fe[1];
          const Mt = U.map((wt) => ee(`affine2d(${Ye.join(",")}, ${wt.source})`));
          return Mt.length === 1 ? Mt[0] : Mt;
        }
        const me = V.slice(11);
        let ye = [0, 0], ge = [1, 1], xe = 0;
        if (me === "translate") {
          const ve = R(_[0]);
          ve.length === 3 && C(ve[2]) === 0 ? ye = F(ve.slice(0, 2), 2) : ye = F(ve, 2);
        } else if (me === "translateX" || me === "translateY")
          ye[me === "translateX" ? 0 : 1] = C(_[0]);
        else if (me === "scale") {
          const ve = R(_[0]);
          if (ve.length > 3)
            return l("scale factor vector");
          if (ge = F([...ve, ...Array(3 - ve.length).fill(1)]).slice(0, 2), ge.some((Ne) => Ne === 0))
            return new nn([]);
        } else if (me === "rotateZ")
          xe = C(_[0]);
        else if (me === "rotate") {
          const ve = F(_[0]);
          if (ve[0] !== 0 || ve[1] !== 0)
            return l("profile rotation outside XY plane");
          xe = ve[2];
        } else
          return l(V);
        const Ie = U.map((ve) => ee(`move2d(${ye.join(", ")}, rotate2d(${xe * 180 / Math.PI}, scale2d(${ge.join(", ")}, ${ve.source})))`));
        return Ie.length === 1 ? Ie[0] : Ie;
      }
      if (V === "geometries.geom3.create")
        return _.length ? l("geom3.create with polygons") : j("empty()");
      if (V === "primitives.polyhedron") {
        const U = _[0];
        if (!N(U) || Object.keys(U).some((xe) => !["points", "faces", "orientation"].includes(xe)) || _.length !== 1)
          return l("polyhedron options");
        const me = R(U.points).map((xe) => F(xe)), ye = R(U.faces).map((xe) => R(xe).map(C)), ge = U.orientation ?? "outward";
        return ["outward", "inward"].includes(ge) ? j(`polyhedron([${me.map((xe) => "[" + xe.join(",") + "]").join(",")}],[${ye.map((xe) => "[" + (ge === "inward" ? [...xe].reverse() : xe).join(",") + "]").join(",")}])`) : l("polyhedron orientation");
      }
      if (V === "primitives.polygon") {
        const U = _[0];
        return !N(U) || Object.keys(U).some((me) => !["points", "closed"].includes(me)) || U.closed === !1 ? l("primitives.polygon options") : new nn(R(U.points).map((me) => F(me, 2)));
      }
      if (["maths.mat4.create", "maths.mat4.fromTranslation", "maths.mat4.fromScaling"].includes(V)) {
        const U = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        if (V === "maths.mat4.create")
          return _.length ? l(V) : U;
        const me = R(_[0]), ye = F(_[1]);
        if (me.length !== 16 || _.length !== 2)
          return l(V);
        if (V === "maths.mat4.fromTranslation")
          for (let ge = 0; ge < 3; ge++)
            U[12 + ge] = ye[ge];
        else
          for (let ge = 0; ge < 3; ge++)
            U[ge * 5] = ye[ge];
        return U.forEach((ge, xe) => me[xe] = ge), me;
      }
      if (V === "extrusions.slice.transform") {
        const U = R(_[0]).map(C), me = _[1];
        return _.length !== 2 || !(me instanceof to) || U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1 ? l("slice affine matrix") : new to(me.points.map((ye) => [0, 1, 2].map((ge) => C(U[ge] * ye[0] + U[4 + ge] * ye[1] + U[8 + ge] * ye[2] + U[12 + ge]))));
      }
      if (V === "extrusions.slice.fromPoints") {
        if (_.length !== 1)
          return l(V);
        const U = R(_[0]).map((me) => {
          const ye = R(me);
          return ye.length === 2 ? [...F(ye, 2), 0] : F(ye);
        });
        return U.length < 3 && c(g("Loft needs matching planar XY sections ordered along Z")), new to(U);
      }
      if (V === "extrusions.extrudeFromSlices") {
        const U = _[0];
        if (!N(U) || _.length !== 2 || Object.keys(U).some((xe) => !["numberOfSlices", "callback", "capStart", "capEnd", "close", "repair"].includes(xe)) || !(U.callback instanceof Ln))
          return l("extrudeFromSlices options/callback");
        if (U.capStart !== void 0 && U.capStart !== !0 || U.capEnd !== void 0 && U.capEnd !== !0 || U.close !== void 0 && U.close !== !1 || U.repair !== void 0 && typeof U.repair != "boolean")
          return l("uncapped or closed slice loft");
        const me = C(U.numberOfSlices ?? 2);
        (!Number.isInteger(me) || me < 2) && c(g("Loft needs matching planar XY sections ordered along Z")), me > 128 && c(g("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        const ye = [];
        let ge = 0;
        for (let xe = 0; xe < me; xe++) {
          const Ie = O(U.callback, [xe / (me - 1), xe, _[1]]);
          if (Ie === null) {
            if (xe === 0 || xe === me - 1)
              return l("skipped loft end cap");
            continue;
          }
          if (!(Ie instanceof to))
            return l("extrudeFromSlices callback must return a slice or null");
          ye.push(Ie.points), ge += Ie.points.length, ge > 4096 && c(g("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        }
        if (ye.length >= 2) {
          const xe = ye[0], Ie = xe[0];
          if (xe.reduce((Ne, Fe, Ve) => {
            const He = xe[(Ve + 1) % xe.length];
            return Ne + (Fe[0] - Ie[0]) * (He[1] - Ie[1]) - (He[0] - Ie[0]) * (Fe[1] - Ie[1]);
          }, 0) * (ye.at(-1)[0][2] - Ie[2]) < 0)
            return l("inside-out slice loft");
        }
        return j(`loft([${ye.map((xe) => "[" + xe.map((Ie) => "[" + Ie.join(",") + "]").join(",") + "]").join(",")}])`);
      }
      if (V === "extrusions.extrudeLinear") {
        const U = _[0], me = _[1];
        return !N(U) || !(me instanceof nn) || Object.keys(U).some((ye) => !["height", "twistAngle", "twistSteps"].includes(ye)) || _.length !== 2 ? l("extrusions.extrudeLinear options/profile") : (C(U.twistAngle ?? 0) !== 0 && (a = !0), j(`extrudeProfile(${C(U.height ?? 1)}, ${me.source}, ${C(U.twistAngle ?? 0) * 180 / Math.PI}, ${C(U.twistSteps ?? 1)})`));
      }
      if (V === "extrusions.extrudeRotate") {
        const U = _[0], me = _[1];
        if (!N(U) || !(me instanceof nn) || Object.keys(U).some((xe) => !["angle", "startAngle", "segments", "overflow"].includes(xe)) || _.length !== 2 || U.overflow !== void 0 && U.overflow !== "cap")
          return l("extrusions.extrudeRotate options/profile");
        a = !0;
        const ye = C(U.angle ?? 2 * Math.PI), ge = C(U.startAngle ?? 0);
        return ye <= 0 || ye > 2 * Math.PI || ge < 0 || ge + ye > 2 * Math.PI + 1e-10 ? l("extrudeRotate angle interval") : j(`rotate([0,0,${ge * 180 / Math.PI}], revolve(${me.source}, ${ye * 180 / Math.PI}, ${C(U.segments ?? 12)}))`);
      }
      if (V === "geometries.geom2.create")
        return _.length ? l("geom2.create with sides") : ee("union2d()");
      if (["hulls.hull", "hulls.hullChain", "booleans.union", "booleans.subtract", "booleans.intersect"].includes(V)) {
        const U = [], me = (ye) => {
          Array.isArray(ye) ? ye.forEach(me) : U.push(ye);
        };
        if (_.forEach(me), U.some((ye) => ye instanceof nn)) {
          if (!U.every((xe) => xe instanceof nn))
            return l("mixed 2D profiles and 3D solids");
          const ye = U, ge = V === "hulls.hull" ? "hull2d" : V === "booleans.subtract" ? "subtract2d" : V === "booleans.intersect" ? "intersect2d" : "union2d";
          return V === "hulls.hullChain" ? ye.length < 2 ? l("hullChain needs two profiles") : ee(`union2d(${ye.slice(1).map((xe, Ie) => `hull2d(${ye[Ie].source},${xe.source})`).join(",")})`) : ee(`${ge}(${ye.map((xe) => xe.source).join(",")})`);
        }
        if (V === "hulls.hullChain") {
          const ye = X(_);
          return ye.length < 2 ? l("hullChain needs two solids") : W("union", ye.slice(1).map((ge, xe) => W("hull", [ye[xe], ge])));
        }
      }
      if (V === "hulls.hull")
        return W("hull", X(_));
      const Me = { "booleans.union": "union", "booleans.subtract": "subtract", "booleans.intersect": "intersect" };
      if (Me[V])
        return W(Me[V], X(_));
      if (V === "colors.colorize") {
        i = !0;
        const U = F(_[0], Array.isArray(_[0]) ? _[0].length : 3);
        if (U.length < 3 || U.length > 4 || U.some((ge) => ge < 0 || ge > 1) || U.length === 4 && U[3] !== 1)
          return l("colorize alpha/color");
        const me = "#" + U.slice(0, 3).map((ge) => Math.round(ge * 255).toString(16).padStart(2, "0")).join(""), ye = X(_.slice(1)).map((ge) => j(ge.source, me));
        return ye.length === 1 ? ye[0] : ye;
      }
      if (V === "primitives.torus") {
        const U = _[0] === void 0 ? L() : _[0];
        if (!N(U) || _.length > 1 || Object.keys(U).some((ge) => !["innerRadius", "outerRadius", "innerSegments", "outerSegments", "innerRotation", "outerRotation", "startAngle"].includes(ge)))
          return l("torus options");
        const me = C(U.outerRotation ?? 2 * Math.PI), ye = C(U.startAngle ?? 0);
        return me <= 0 || me > 2 * Math.PI || ye < 0 || ye >= 2 * Math.PI ? l("torus angle interval") : j(`torus(${C(U.outerRadius ?? 4)},${C(U.innerRadius ?? 1)},${C(U.innerSegments ?? 32)},${C(U.outerSegments ?? 32)},${C(U.innerRotation ?? 0) * 180 / Math.PI},${me * 180 / Math.PI},${ye * 180 / Math.PI})`);
      }
      if (V === "primitives.ellipsoid" || V === "primitives.roundedCylinder") {
        const U = _[0] === void 0 ? L() : _[0], me = V === "primitives.ellipsoid";
        if (!N(U) || _.length > 1 || Object.keys(U).some((ge) => !(me ? ["radius", "center", "segments"] : ["radius", "height", "roundRadius", "center", "segments"]).includes(ge)))
          return l(V + " options");
        let ye = me ? `ellipsoid(${F(U.radius ?? [1, 1, 1]).join(",")},${C(U.segments ?? 32)})` : `roundedCylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},${C(U.roundRadius ?? 0.2)},${C(U.segments ?? 32)})`;
        return !me && U.roundRadius === 0 && (ye = `cylinder(${C(U.radius ?? 1)},${C(U.height ?? 2)},32)`), U.center !== void 0 && (ye = `move([${F(U.center).join(",")}],${ye})`), j(ye);
      }
      if (V.startsWith("primitives.")) {
        const U = _[0] === void 0 ? L() : _[0];
        if (!N(U) || _.length > 1)
          return l(`${V} arguments`);
        const me = V.slice(11), ye = me === "cuboid" ? ["size", "center"] : me === "cube" ? ["size", "center"] : me === "cylinder" ? ["radius", "height", "segments", "center"] : me === "sphere" ? ["radius", "segments", "center"] : me === "cylinderElliptic" ? ["startRadius", "endRadius", "height", "segments", "center", "startAngle", "endAngle"] : [];
        if (!ye.length)
          return l(V);
        for (const Ie of Object.keys(U))
          if (!ye.includes(Ie))
            return l(`${V}.${Ie}`);
        const ge = C(U.segments ?? 32);
        let xe;
        if (me === "cube") {
          const Ie = C(U.size ?? 2);
          xe = `box(${Ie}, ${Ie}, ${Ie})`;
        } else if (me === "cuboid")
          xe = `box(${F(U.size ?? [2, 2, 2]).join(", ")})`;
        else if (me === "cylinderElliptic") {
          const Ie = F(U.startRadius ?? [1, 1], 2), ve = F(U.endRadius ?? [1, 1], 2), Ne = U.startAngle !== void 0 || U.endAngle !== void 0;
          if ([Ie, ve].some((Fe) => Fe.some((Ve) => Ve === 0) && Fe.some((Ve) => Ve > 0)))
            return l("cylinderElliptic line end");
          if (Ne || Ie[0] !== Ie[1] || ve[0] !== ve[1]) {
            if (!Number.isInteger(ge))
              return l("fractional elliptic tessellation");
            const Fe = C(U.startAngle ?? 0), Ve = C(U.endAngle ?? 2 * Math.PI);
            if (Fe < 0 || Ve < 0)
              return l(g("Negative elliptical angles are not supported"));
            const He = 2 * Math.PI;
            let _e = Ve % He - Fe % He;
            _e <= 0 && (_e += He);
            const Ye = Math.floor(ge * _e / He);
            if (Ye < 1)
              return l(g("Elliptical sector needs at least one angular segment"));
            xe = `ellipticFrustum(${Ie.join(",")},${ve.join(",")},${C(U.height ?? 2)},${ge}${Ne ? `,${Fe * 180 / Math.PI},${(_e === He ? Fe : Ve) * 180 / Math.PI},${Ye}` : ""})`;
          } else
            xe = `frustum(${Ie[0]},${ve[0]},${C(U.height ?? 2)},${ge})`;
        } else me === "cylinder" ? xe = `cylinder(${C(U.radius ?? 1)}, ${C(U.height ?? 2)}, ${ge})` : xe = `sphere(${C(U.radius ?? 1)}, ${ge})`;
        return U.center !== void 0 && (xe = `move([${F(U.center).join(", ")}], ${xe})`), j(xe);
      }
      if (V === "transforms.transform") {
        const U = R(_[0]).map(C);
        if (U.length !== 16 || U[3] !== 0 || U[7] !== 0 || U[11] !== 0 || U[15] !== 1)
          return l("affine matrix");
        const me = [U[0], U[4], U[8], U[12], U[1], U[5], U[9], U[13], U[2], U[6], U[10], U[14]], ye = X(_.slice(1)).map((ge) => j(`affine([${me.join(",")}],${ge.source})`, ge.color));
        return ye.length === 1 ? ye[0] : ye;
      }
      if (V === "transforms.mirror") {
        const U = _[0];
        if (!N(U) || Object.keys(U).some((xe) => !["normal", "origin"].includes(xe)))
          return l(V + " options");
        const me = F(U.normal ?? [0, 0, 1]), ye = F(U.origin ?? [0, 0, 0]), ge = X(_.slice(1)).map((xe) => j(`move([${ye.join(",")}],mirror([${me.join(",")}],move([${ye.map((Ie) => -Ie).join(",")}],${xe.source})))`, xe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      if (V.startsWith("transforms.")) {
        const U = V.slice(11), me = U.startsWith("translate") ? "move" : U.startsWith("rotate") ? "rotate" : U === "scale" ? "scale" : void 0;
        if (!me)
          return l(V);
        let ye;
        if (U === "scale") {
          const xe = R(_[0]);
          if (xe.length > 3)
            return l("scale factor vector");
          ye = F([...xe, ...Array(3 - xe.length).fill(1)]);
        } else if (["translate", "rotate"].includes(U))
          ye = F(_[0]);
        else if (/^(translate|rotate)[XYZ]$/.test(U))
          ye = [0, 0, 0], ye["XYZ".indexOf(U.at(-1))] = C(_[0]);
        else
          return l(V);
        me === "rotate" && (ye = ye.map((xe) => xe * 180 / Math.PI));
        const ge = X(_.slice(1)).map((xe) => j(`${me}([${ye.join(", ")}], ${xe.source})`, xe.color));
        return ge.length === 1 ? ge[0] : ge;
      }
      return l(V);
    } finally {
      r--;
    }
  }
  M(w.body, q);
  const G = y(n.entryPoint ?? "main"), z = Y.exports, Z = z instanceof Ln && G === "main" ? z : N(z) ? z[G] : void 0;
  Z instanceof Ln || c(g`JSCAD file must export the function “${G}”`);
  const J = L(), ne = {}, re = /* @__PURE__ */ new Map();
  if (N(z) && z.getParameterDefinitions) {
    const B = R(O(z.getParameterDefinitions, []));
    for (const _ of B)
      (!N(_) || typeof _.name != "string") && c(g("Invalid JSCAD parameter definition")), _.type !== "group" && (y(_.name), ["number", "boolean", "string"].includes(typeof _.initial) || c(g("JSCAD parameter needs a scalar initial value")), Object.hasOwn(J, _.name) && c(g("Duplicate JSCAD parameter definition")), re.set(_.name, _), J[_.name] = _.initial, ne[_.name] = _.initial);
  }
  for (const [B, _] of Object.entries(t)) {
    Object.hasOwn(J, B) || c(g`Unknown JSCAD parameter “${B}”`);
    let V = _;
    typeof J[B] == "number" && typeof _ == "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(_.trim()) && (V = Number(_)), typeof J[B] == "boolean" && typeof _ == "string" && ["true", "false"].includes(_.trim()) && (V = _.trim() === "true"), typeof V != typeof J[B] && c(g`Invalid JSCAD parameter “${B}”`), typeof V == "number" && C(V), J[B] = V, ne[B] = V;
  }
  for (const [B, _] of re) {
    const V = J[B];
    typeof V == "number" && (_.type === "int" && !Number.isInteger(V) || typeof _.min == "number" && V < _.min || typeof _.max == "number" && V > _.max) && c(g`JSCAD parameter “${B}” is outside its declared range`), Array.isArray(_.values) && !_.values.includes(V) && c(g`Invalid JSCAD parameter “${B}”`);
  }
  const Q = n.arguments ? [...n.arguments] : [J];
  if (n.arguments) {
    Q.length > 64 && c(g("JSCAD argument limit exceeded"));
    for (const B of Q)
      typeof B == "number" ? C(B) : (typeof B != "string" && typeof B != "boolean" || typeof B == "string" && B.length > 1024) && c(g("Invalid JSCAD entry argument"));
  }
  const se = X([O(Z, Q)]);
  se.length || c(g("JSCAD construction returned no solids"));
  const pe = [g("JSCAD conversion is an evaluated snapshot; keep the original source for parametric edits.")];
  a && pe.push(g("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.")), se.length > 1 && pe.push(g("Multiple JSCAD outputs are combined into one rigid body in the code editor.")), i && pe.push(g("Only whole-output JSCAD colours are retained in conversion metadata; face colours are not converted."));
  const De = pe.map((B, _) => ({ id: _ === 0 ? "jscad.parameters.snapshot" : B === g("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.") ? "jscad.extrusion.tessellation" : B === g("Multiple JSCAD outputs are combined into one rigid body in the code editor.") ? "jscad.outputs.combined" : "jscad.appearance.face-colours", message: B })), qe = (B) => {
    const _ = { version: 1, language: "brickwright-cad-script", parameters: {}, source: `// Converted JSCAD snapshot. Units: millimetres; rotations converted to degrees.
${De.map((V) => "// Import notice: " + JSON.stringify(V)).join(`
`)}
return ${B.source.replace(/,\s*(?=(?:box|cylinder|sphere|move|rotate|scale|union|subtract|intersect)\()/g, `,
  `)};
` };
    try {
      Xt(_);
    } catch (V) {
      c(g`Converted JSCAD construction: ${V instanceof fr ? V.detail : V instanceof Error ? V.message : String(V)}`, Z.node);
    }
    return _;
  };
  return { program: qe(W("union", se)), outputs: se.map((B) => ({ program: qe(B), ...B.color ? { color: B.color } : {} })), warnings: pe, notices: De, parameters: ne, evaluatedSnapshot: !0 };
}
const Rr = 60, Of = /* @__PURE__ */ new Set([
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
function Df(e) {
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
    return cr(i, a);
  }
  const s = o();
  if (typeof s == "string")
    throw new SyntaxError("Expected a CAD Script call");
  return s;
}
const cr = (e, t) => ({ name: e, args: t, text: `${e}(${t.map((n) => typeof n == "string" ? n : n.text).join(", ")})` });
function yo(e) {
  const t = e.args.map((n) => typeof n == "string" ? n : yo(n));
  if (e.name === "union" && t.length > Rr)
    return yo(cr("union", ua(t).map((n) => n.length === 1 ? n[0] : cr("union", n))));
  if (e.name === "subtract" && t.length > Rr) {
    const [n, ...o] = t;
    return cr("subtract", [n, ...ua(o).map((r) => r.length === 1 ? r[0] : yo(cr("union", r)))]);
  }
  return cr(e.name, t);
}
const ua = (e) => Array.from({ length: Math.ceil(e.length / Rr) }, (t, n) => e.slice(n * Rr, (n + 1) * Rr));
function Nf(e) {
  const t = yo(Df(e)), n = /* @__PURE__ */ new Map(), o = (l) => {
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
    const w = `${l.name}(${l.args.map((S) => typeof S == "string" ? S : a(S)).join(", ")})`;
    if (l === t || n.get(l.text) < 2 || !Of.has(l.name) || w.length < 24 || s.length >= i)
      return w;
    const $ = `part${r.size + 1}`;
    return r.set(l.text, $), s.push(`let ${$} = ${w};`), $;
  }, c = a(t);
  return [...s, `return ${c};`].join(`
`);
}
const Ds = 24, Tf = 0.01, _f = 64, zt = (e, t) => [e[0] - t[0], e[1] - t[1]], Gn = (e) => Math.hypot(e[0], e[1]), vn = (e) => {
  const t = Gn(e);
  return [e[0] / t, e[1] / t];
};
function Zs(e, t, n = Ds, o = Tf, r = _f) {
  const s = Math.abs(t), i = Math.ceil(n * s / Math.PI), a = e > o && s > 1e-9 ? Math.ceil(s / (2 * Math.acos(Math.max(-1, 1 - o / e)))) : 2, c = Math.max(2, Math.min(r, Math.max(i, a)));
  return c % 2 === 1 && c < r ? c + 1 : c;
}
function Dc(e, t, n, o) {
  const r = Gn(zt(e, n)), s = Math.atan2(e[1] - n[1], e[0] - n[0]), i = Zs(r, o), a = zt(t, n), c = Math.sign(o);
  return { points: Array.from({ length: i }, (l, b) => b === i - 1 ? t : [n[0] + r * Math.cos(s + o * (b + 1) / i), n[1] + r * Math.sin(s + o * (b + 1) / i)]), tangent: vn([-a[1] * c, a[0] * c]) };
}
function Hs(e, t, n) {
  const o = zt(t, e), r = Gn(o), s = vn(o);
  if (Math.abs(n) < 1e-12)
    return { points: [t], tangent: s };
  const i = Math.abs(n), a = (r * r / 4 + i * i) / (2 * i), c = [-s[1], s[0]], l = Math.sign(n), b = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2], w = [b[0] + c[0] * l * (i - a), b[1] + c[1] * l * (i - a)];
  return Dc(e, t, w, -l * 4 * Math.atan(2 * i / r));
}
const Pf = (e, t, n) => Hs(e, t, -n * Gn(zt(t, e)) / 2);
function Rf(e, t, n) {
  const o = Gn(zt(t, e)) / 2, r = Math.abs(n);
  if (!(o < 1e-9 || r < o - 1e-9))
    return Hs(e, t, Math.sign(n) * (r - Math.sqrt(Math.max(0, r * r - o * o))));
}
function Lf(e, t, n) {
  const o = vn(n), r = zt(t, e), s = [-o[1], o[0]], i = s[0] * r[0] + s[1] * r[1], a = o[0] * r[0] + o[1] * r[1];
  if (Math.abs(i) < 1e-9 * Math.max(1, Gn(r)) && a > 0)
    return { points: [t], tangent: o };
  const c = (r[0] * r[0] + r[1] * r[1]) / (2 * i), l = [e[0] + s[0] * c, e[1] + s[1] * c];
  return Dc(e, t, l, 2 * Math.atan2(i, a));
}
function Ff(e) {
  const n = Array.from({ length: 32 }, (r, s) => {
    let i = e;
    const a = (s + 1) / 32;
    for (; i.length > 1; )
      i = i.slice(1).map((c, l) => [i[l][0] + (c[0] - i[l][0]) * a, i[l][1] + (c[1] - i[l][1]) * a]);
    return i[0];
  });
  n[31] = e.at(-1);
  let o = e.length - 2;
  for (; o > 0 && Gn(zt(e.at(-1), e[o])) < 1e-12; )
    o--;
  return { points: n, tangent: vn(zt(e.at(-1), e[o])) };
}
function Bf(e, t, n, o, r, s) {
  const i = r * Math.PI / 180, a = Math.cos(i), c = Math.sin(i);
  return Array.from({ length: s }, (l, b) => {
    const w = 2 * Math.PI * b / s, $ = n * Math.cos(w), S = o * Math.sin(w);
    return [e + $ * a - S * c, t + $ * c + S * a];
  });
}
function zf(e, t, n, o, r, s, i) {
  const a = r * Math.PI / 180, c = Math.cos(a), l = Math.sin(a), b = (e[0] - t[0]) / 2, w = (e[1] - t[1]) / 2, $ = c * b + l * w, S = -l * b + c * w, y = Math.max(1, Math.sqrt($ * $ / (n * n) + S * S / (o * o)));
  n *= y, o *= y;
  const L = Math.sqrt(Math.max(0, (n * n * o * o - n * n * S * S - o * o * $ * $) / (n * n * S * S + o * o * $ * $))) * (s === !i ? -1 : 1), N = L * n * S / o, C = -L * o * $ / n, R = [c * N - l * C + (e[0] + t[0]) / 2, l * N + c * C + (e[1] + t[1]) / 2], F = Math.atan2((S - C) / o, ($ - N) / n), v = Math.atan2((-S - C) / o, (-$ - N) / n);
  let j = v - F;
  i && j > 0 && (j -= 2 * Math.PI), !i && j < 0 && (j += 2 * Math.PI);
  const X = (oe) => [R[0] + n * Math.cos(oe) * c - o * Math.sin(oe) * l, R[1] + n * Math.cos(oe) * l + o * Math.sin(oe) * c], ee = Zs(Math.max(n, o), j), W = Math.sign(j), q = -n * Math.sin(v) * W, Y = o * Math.cos(v) * W;
  return { points: Array.from({ length: ee }, (oe, ce) => ce === ee - 1 ? t : X(F + j * (ce + 1) / ee)), tangent: vn([q * c - Y * l, q * l + Y * c]) };
}
function Uf(e, t, n, o, r) {
  const s = r * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = n / 2, l = [];
  for (const [b, w] of [[o / 2, -Math.PI / 2], [-o / 2, Math.PI / 2]])
    for (let $ = 0; $ <= Ds; $++) {
      const S = w + Math.PI * $ / Ds, y = b + c * Math.cos(S), L = c * Math.sin(S);
      l.push([e + y * i - L * a, t + y * a + L * i]);
    }
  return l;
}
const Vf = (e) => e.reduce((t, n, o) => {
  const r = e[(o + 1) % e.length];
  return t + n[0] * r[1] - r[0] * n[1];
}, 0) / 2;
function Jf(e, t) {
  const n = Math.sign(Vf(e)), o = e.length, r = e.map((s, i) => {
    const a = vn(zt(s, e[(i + o - 1) % o])), c = vn(zt(e[(i + 1) % o], s)), l = [-a[1] * n, a[0] * n], b = [-c[1] * n, c[0] * n], w = 1 + l[0] * b[0] + l[1] * b[1];
    return w < 1e-6 ? [NaN, NaN] : [s[0] + t * (l[0] + b[0]) / w, s[1] + t * (l[1] + b[1]) / w];
  });
  for (let s = 0; s < o; s++) {
    const i = zt(e[(s + 1) % o], e[s]), a = zt(r[(s + 1) % o], r[s]);
    if (!(i[0] * a[0] + i[1] * a[1] > 1e-9))
      return;
  }
  return r;
}
function qf(e, t) {
  const n = t / 2, o = [], r = [];
  for (let s = 0; s < e.length; s++) {
    const i = s ? vn(zt(e[s], e[s - 1])) : void 0, a = s + 1 < e.length ? vn(zt(e[s + 1], e[s])) : void 0, c = i ?? a, l = a ?? i, b = 1 + c[0] * l[0] + c[1] * l[1];
    if (b < 2 / 64)
      return;
    const w = [-(c[1] + l[1]) * n / b, (c[0] + l[0]) * n / b];
    o.push([e[s][0] + w[0], e[s][1] + w[1]]), r.unshift([e[s][0] - w[0], e[s][1] - w[1]]);
  }
  return [...o, ...r];
}
const Lr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Nc = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], fa = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ns = (e) => Math.hypot(e[0], e[1], e[2]), Tc = (e) => {
  const t = Ns(e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
}, Kf = (e, t) => e.map((n) => Lr(n, t) + n[3]), Yf = (e, t) => e.map((n) => Lr(n, t)), ln = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
};
function Gf(e, t) {
  const n = [0, 1, 2].map((l) => t.map((b) => b[l])), o = Ns(n[0]), r = 1e-9 * Math.max(1, o * o);
  if (n.some((l) => Math.abs(Ns(l) - o) > r) || Math.abs(Lr(n[0], n[1])) + Math.abs(Lr(n[0], n[2])) + Math.abs(Lr(n[1], n[2])) > r)
    return;
  const s = e.patch, i = (l) => Kf(t, l), a = (l) => Tc(Yf(t, l)), c = s.kind === "segment" ? { kind: s.kind, a: i(s.a), b: i(s.b) } : s.kind === "circle" ? { kind: s.kind, center: i(s.center), axis: a(s.axis), radius: s.radius * o } : s.kind === "disc" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal), radius: s.radius * o } : s.kind === "plane" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal) } : s.kind === "prism" ? { ...s, origin: i(s.origin), x: a(s.x), y: a(s.y), axis: a(s.axis), from: s.from * o, to: s.to * o, outlines: s.outlines.map((l) => l.map((b) => b.map((w) => w * o))) } : { ...s, origin: i(s.origin), axis: a(s.axis), radius: s.radius * o, from: s.from * o, to: s.to * o };
  return { ...e, patch: c };
}
function Wf(e, t, n) {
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
function Xf({ diameter: e, counterbore: t, countersink: n, tip: o }, r, s, i) {
  const a = (l, b, w) => `move([0, 0, ${ln((b + w) / 2)}], cylinder(${ln(l)}, ${ln(b - w)}))`, c = [a(e / 2, s, -r - i)];
  if (t && c.push(a(t.diameter / 2, s, -t.depth)), n) {
    const { diameter: b, slope: w } = n, $ = (b - e) / 2 / w + 0.01;
    c.push(`move([0, 0, ${ln(0.01 - $ / 2)}], frustum(${ln(e / 2)}, ${ln(b / 2 + 0.01 * w)}, ${ln($)}))`);
  }
  return o !== void 0 && c.push(`move([0, 0, ${ln(-r - o / 2)}], frustum(0, ${ln(e / 2)}, ${ln(o)}))`), c;
}
function Zf(e, t, n, o, r, s) {
  const i = e.diameter / 2, a = ($) => Nc(n, o, $), c = ($, S) => ({ owners: t, slot: $, patch: S }), l = ($, S, y) => c($, { kind: "circle", center: a(S), axis: o, radius: y }), b = e.countersink?.diameter ?? e.counterbore?.diameter ?? e.diameter, w = [
    // The far part of a through bore has another name in kernelCAD.
    c("wall", { kind: "cylinder", origin: n, axis: o, radius: i, from: 0, to: s ? 0.75 * r : r }),
    l("entry-rim", 0, b / 2)
  ];
  if (s ? w.push(l("exit-rim", r, i)) : e.tip !== void 0 ? w.push(c("floor", { kind: "cone", origin: n, axis: o, radius: i, from: r - 0.05, to: r + e.tip })) : w.push(c("floor", { kind: "disc", origin: a(r), normal: o, radius: i }), l("floor-rim", r, i)), e.counterbore) {
    const { diameter: $, depth: S } = e.counterbore;
    w.push(c("counterbore-wall", { kind: "cylinder", origin: n, axis: o, radius: $ / 2, from: 0, to: S }), c("counterbore-floor", { kind: "disc", origin: a(S), normal: o, radius: $ / 2 }));
  }
  return e.countersink && w.push(c("countersink-cone", { kind: "cone", origin: n, axis: o, radius: e.countersink.diameter / 2, from: 0, to: r })), w;
}
function Hf(e, t, n, o, r, s, i, a) {
  const c = Math.max(0, ...t.flat().map((l) => Math.hypot(l[0], l[1])));
  return [{ owners: e, slot: "wall", patch: { kind: "prism", origin: n, x: o, y: r, axis: s, from: 1e-3, to: i - 1e-3, outlines: t } }, ...a ? [] : [{ owners: e, slot: "floor", patch: { kind: "disc", origin: Nc(n, s, i), normal: s, radius: c } }]];
}
function Qf(e) {
  const t = [0, 1, 2].find((o) => Math.abs(e[o]) > 0.999);
  if (t !== void 0)
    return t === 2 ? { u: [1, 0, 0], v: [0, 1, 0] } : t === 0 ? { u: [0, 1, 0], v: [0, 0, 1] } : { u: [1, 0, 0], v: [0, 0, 1] };
  const n = Tc(fa(Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e));
  return { u: n, v: fa(e, n) };
}
class It {
  constructor(t, n, o = !1) {
    Pe(this, "target");
    Pe(this, "ast");
    Pe(this, "lenient");
    this.target = t, this.ast = n, this.lenient = o;
  }
}
const da = ["face", "edge", "vertex", "connector", "part", "solid"];
function ed(e, t) {
  return t.length ? new It(e, { op: "entityFilter", query: t.length === 1 ? t[0].ast : { op: "intersection", queries: t.map((n) => n.ast) }, kind: e }) : new It(e, { op: "everything", kind: e });
}
function td(e) {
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
const Fn = /\bkcadFeature_(\d+)\b/, Xo = (e) => `kcadFeature_${e}`;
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
const nd = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], rd = (e, t) => e.map((n) => [0, 1, 2, 3].map((o) => n[0] * t[0][o] + n[1] * t[1][o] + n[2] * t[2][o] + (o === 3 ? n[3] : 0))), _c = (e) => {
  const t = Math.hypot(...e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
};
function od(e) {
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
const vr = (e) => JSON.parse(e);
function sd(e, t) {
  const [n, o, r] = _c(e), s = t * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = 1 - i;
  return [[c * n * n + i, c * n * o - a * r, c * n * r + a * o, 0], [c * n * o + a * r, c * o * o + i, c * o * r - a * n, 0], [c * n * r - a * o, c * o * r + a * n, c * r * r + i, 0]];
}
function id(e, t) {
  switch (e) {
    case "move": {
      const n = vr(t[0]);
      return [[1, 0, 0, n[0]], [0, 1, 0, n[1]], [0, 0, 1, n[2]]];
    }
    case "axisRotate":
      return sd(vr(t[0]), Number(t[1]));
    case "scale": {
      const [n, o, r] = vr(t[0]);
      return [[n, 0, 0, 0], [0, o, 0, 0], [0, 0, r, 0]];
    }
    case "mirror": {
      const [n, o, r] = _c(vr(t[0]));
      return [[1 - 2 * n * n, -2 * n * o, -2 * n * r, 0], [-2 * n * o, 1 - 2 * o * o, -2 * o * r, 0], [-2 * n * r, -2 * o * r, 1 - 2 * r * r, 0]];
    }
    case "affine": {
      const n = vr(t[0]);
      return [n.slice(0, 4), n.slice(4, 8), n.slice(8, 12)];
    }
    default:
      return;
  }
}
function ad(e, t, n, o) {
  const r = [], s = /* @__PURE__ */ new Map();
  for (const c of t) {
    const l = s.get(c.origin);
    l ? l.push(...c.labels) : s.set(c.origin, [...c.labels]);
  }
  const i = (c, l, b) => {
    for (const w of c) {
      const $ = Gf(w, b);
      $ && r.push({ ...$, origin: l });
    }
  }, a = (c, l, b) => {
    const w = c.trim();
    if (b > 400 || r.length > 2e4)
      return;
    i(s.get(w) ?? [], w, l);
    const $ = /^kcadFeature_(\d+)$/.exec(w);
    if ($) {
      const L = Number($[1]);
      i(o[L] ?? [], w, l), n[L] && a(n[L].source, l, b + 1);
      return;
    }
    const S = od(w);
    if (!S)
      return;
    const y = id(S.name, S.args);
    if (y)
      a(S.args.at(-1), rd(l, y), b + 1);
    else if (["union", "subtract", "intersect"].includes(S.name))
      for (const L of S.args)
        a(L, l, b + 1);
  };
  return a(e, nd, 0), r;
}
const Nn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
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
function cd(e, t) {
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
    const { first: w, values: $ } = Pc(n, o, s, b), S = Array(s).fill(0);
    return $.forEach((y, L) => {
      S[w + L] = y;
    }), S;
  }, a = t.map(i), c = e.map((b) => [...b]);
  if (r) {
    const b = (S, y) => {
      const L = Array(s).fill(0);
      return L[S] = -1, L[y] = 1, L;
    }, w = n[o + 1] / o, $ = (1 - n[n.length - o - 2]) / o;
    a.splice(1, 0, b(0, 1)), c.splice(1, 0, r[0].map((S) => S * w)), a.splice(a.length - 1, 0, b(s - 2, s - 1)), c.splice(c.length - 1, 0, r[1].map((S) => S * $));
  }
  const l = cd(a, c);
  return l && { degree: o, knots: n, points: l };
}
function ld(e, t, n) {
  const o = e.length, r = e.slice(1).map((l, b) => Nn(l, e[b])), s = r.reduce((l, b) => l + b, 0);
  if (o < 2 || r.some((l) => !(l > 1e-9)))
    return;
  const i = [0];
  for (const l of r)
    i.push(i[i.length - 1] + l / s);
  i[o - 1] = 1;
  const a = (l, b) => [...Array(l + 1).fill(0), ...b, ...Array(l + 1).fill(1)];
  if (t || n) {
    const l = Math.min(3, Math.max(1, o - 1)), b = (y, L, N) => {
      const C = y ?? [N[0] - L[0], N[1] - L[1]], R = Math.hypot(C[0], C[1]);
      return R > 1e-12 ? C.map((F) => F / R * Nn(L, N)) : void 0;
    }, w = b(t, e[0], e[1]), $ = b(n, e[o - 2], e[o - 1]);
    if (!w || !$)
      return;
    const S = Array.from({ length: o - l + 1 }, (y, L) => i.slice(L, L + l).reduce((N, C) => N + C, 0) / l);
    return Zo(e, i, a(l, S), l, [w, $]);
  }
  if (o === 2)
    return { degree: 1, knots: [0, 0, 1, 1], points: e };
  if (o === 3) {
    const l = i[1], b = (S) => {
      const y = [0, 1].map((N) => e[0][N] * (2 * S - l - 1) / l + e[1][N] * (2 * S - 1) / (l * (l - 1)) + e[2][N] * (2 * S - l) / (1 - l)), L = Math.hypot(y[0], y[1]);
      return L > 1e-12 ? y.map((N) => N / L * s) : void 0;
    }, w = b(0), $ = b(1);
    return w && $ && Zo(e, i, a(3, [l]), 3, [w, $]);
  }
  const c = Array.from({ length: o - 4 }, (l, b) => {
    const w = (o - 1) * (b + 1) / (o - 3), $ = Math.floor(w);
    return i[$] + (w - $) * ((i[$ + 1] ?? 1) - i[$]);
  });
  return Zo(e, i, a(3, c), 3);
}
function ud(e, t = 3, n, o) {
  const r = e.length;
  if (!Number.isInteger(t) || t < 1 || t > 25 || r < t + 1 || n && (n.length !== r || n.some((i) => !(i > 0))))
    return;
  const s = o ?? [...Array(t + 1).fill(0), ...Array.from({ length: r - t - 1 }, (i, a) => (a + 1) / (r - t)), ...Array(t + 1).fill(1)];
  if (!(s.length !== r + t + 1 || s.some((i, a) => !Number.isFinite(i) || a > 0 && i < s[a - 1]) || !(s[r] > s[t])))
    return { degree: t, knots: s, points: e, ...n ? { weights: n } : {} };
}
const fd = (e, t, n, o) => ({ degree: 3, knots: [0, 0, 0, 0, 1, 1, 1, 1], points: [e, t, n, o] });
function ro({ degree: e, knots: t, points: n, weights: o }, r) {
  const { first: s, values: i } = Pc(t, e, n.length, r), a = n[0].map(() => 0);
  let c = 0;
  return i.forEach((l, b) => {
    const w = l * (o?.[s + b] ?? 1);
    c += w, n[s + b].forEach(($, S) => {
      a[S] += w * $;
    });
  }), a.map((l) => l / c);
}
function dd(e, t = 64) {
  const { degree: n, knots: o, points: r } = e, s = o[n], i = o[r.length], a = ro(e, i), c = ro(e, s), l = r.reduce((L, N) => Math.max(L, Math.abs((N[0] - c[0]) * (a[1] - c[1]) - (N[1] - c[1]) * (a[0] - c[0])) / (Nn(c, a) || 1)), 0), b = r.reduce((L, N) => Math.max(L, Nn(N, c)), 0);
  if (n === 1 && r.length === 2 || Nn(c, a) > 1e-9 * b && l < 1e-9 * b)
    return [a];
  const w = [...new Set(o.slice(n, r.length + 1))], $ = Math.max(3, Math.ceil(t / (w.length - 1))), S = [];
  for (let L = 1; L < w.length; L++)
    for (let N = 1; N <= $; N++)
      S.push(N === $ ? ro(e, w[L]) : ro(e, w[L - 1] + (w[L] - w[L - 1]) * N / $));
  const y = [c, ...S];
  return S.map((L, N) => {
    if (N === S.length - 1)
      return L;
    const C = y[N], R = S[N + 1], F = Nn(C, L), v = Nn(L, R), j = Nn(C, R);
    if (!(F > 0 && v > 0 && j > 0))
      return L;
    const X = -(R[1] - C[1]) / j, ee = (R[0] - C[0]) / j, W = (L[0] - C[0]) * X + (L[1] - C[1]) * ee, q = W * (F * F - F * v + v * v) / (6 * F * v);
    return [L[0] + q * X, L[1] + q * ee];
  });
}
const Fr = 1e-7, ha = 0.1, Ct = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Bt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Ot = (e, t) => [e[0] * t, e[1] * t, e[2] * t], St = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Rc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], So = (e) => Math.sqrt(St(e, e)), sn = (e, t) => So(Ct(e, t)), Qs = (e) => Ot(e, 1 / So(e));
function hd(e, t, n, o) {
  const r = Ct(e, t), s = Math.cos(o), i = Math.sin(o);
  return Bt(t, Bt(Bt(Ot(r, s), Ot(Rc(n, r), i)), Ot(n, St(n, r) * (1 - s))));
}
function Eo(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let r = 0; r < e.length; r++) {
    const s = e[r], i = e[(r + 1) % e.length], a = sn(s, i);
    t += a, n = Bt(n, Ot(Bt(s, i), a / 2)), o = Bt(o, [(s[1] - i[1]) * (s[2] + i[2]), (s[2] - i[2]) * (s[0] + i[0]), (s[0] - i[0]) * (s[1] + i[1])]);
  }
  return { pos: Ot(n, 1 / t), axis: Qs(o) };
}
function ma(e, t, n) {
  let o = Bt(e, Ct(n.pos, t.pos)), r = t.axis, s = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, St(r, s))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4)
    return o;
  const a = Ct(n.pos, t.pos);
  St(a, r) < -1e-7 && (r = Ot(r, -1)), St(a, s) < 1e-7 && (s = Ot(s, -1));
  const c = Rc(r, s), l = Bt(Ot(s, St(a, r)), Ot(r, -St(a, s))), b = St(l, r), w = St(l, s), $ = b * w > 0 && Math.abs(b) > 1e-4 && Math.abs(w) > 1e-4 ? -1 : 1, S = Math.acos(Math.max(-1, Math.min(1, St(r, s) / (So(r) * So(s)))));
  return o = hd(o, n.pos, Qs(c), S * $), o;
}
function md(e, t, n, o) {
  const r = Ct(t, e), s = Ct(o, n), i = Ct(e, n), a = St(r, r), c = St(r, s), l = St(s, s), b = St(r, i), w = St(s, i), $ = a * l - c * c;
  if (!($ <= 1e-24 * a * l))
    return { s: (c * w - l * b) / $, t: (a * w - c * b) / $ };
}
function pa(e, t, n) {
  const o = Ct(n, t);
  return St(Ct(e, t), o) / St(o, o);
}
function pd(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: w } of e)
    for (let $ = 0; $ < 3; $++)
      o[$] = Math.min(o[$], w[$]), r[$] = Math.max(r[$], w[$]);
  const s = Math.hypot(r[0] - o[0], r[1] - o[1], r[2] - o[2]), i = Bt(t, Ot(Qs(Ct(n, t)), s)), a = [], c = (w) => w > 0 && w < 1;
  for (const w of e)
    for (const $ of [t, i])
      a.push({ vertex: w, p: w.p, d: sn($, w.p) });
  for (let w = 0; w < e.length; w++) {
    const $ = e[w].p, S = e[(w + 1) % e.length].p;
    for (const y of [t, i]) {
      const L = pa(y, $, S);
      if (c(L)) {
        const N = Bt($, Ot(Ct(S, $), L));
        a.push({ edge: w, t: L, p: N, d: sn(y, N) });
      }
    }
  }
  for (const w of e) {
    const $ = pa(w.p, t, i);
    c($) && a.push({ vertex: w, p: w.p, d: sn(w.p, Bt(t, Ot(Ct(i, t), $))) });
  }
  for (let w = 0; w < e.length; w++) {
    const $ = e[w].p, S = e[(w + 1) % e.length].p, y = md(t, i, $, S);
    if (!y || !c(y.s) || !c(y.t))
      continue;
    const L = Bt($, Ot(Ct(S, $), y.t));
    a.push({ edge: w, t: y.t, p: L, d: sn(L, Bt(t, Ot(Ct(i, t), y.s))) });
  }
  if (!a.length)
    return;
  const l = Math.min(...a.map((w) => w.d));
  let b;
  for (const w of a)
    w.d <= l + Fr && (!b || sn(n, w.p) < sn(n, b.p)) && (b = w);
  return b;
}
function ga(e, t, n, o, r) {
  const s = pd(e, t, n);
  if (!s)
    return;
  if (s.vertex)
    return s.vertex;
  const i = s.edge, a = e[i], c = e[(i + 1) % e.length], l = s.t;
  let b;
  if (l < ha ? b = a : 1 - l < ha && (b = c), b && !o(b))
    return b;
  const w = sn(a.p, c.p);
  if (l * w < Fr || (1 - l) * w < Fr)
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
  const r = () => o++, s = e.map((N) => N.map((C) => ({ id: r(), p: C }))), i = e.map(Eo), a = e.reduce((N, C) => N + C.length, 0), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (let N = n - 1; N > 0; N--) {
    const C = [...s[N]];
    if (C.length > a)
      return;
    for (const R of C) {
      const F = ma(R.p, i[N], i[N - 1]);
      if (sn(F, i[N - 1].pos) <= Fr)
        continue;
      const v = ga(s[N - 1], i[N - 1].pos, F, (j) => l.has(j.id), r);
      if (!v)
        return;
      c.set(R.id, v.id), l.add(v.id);
    }
  }
  const b = /* @__PURE__ */ new Map();
  for (const [N, C] of c)
    b.has(C) || b.set(C, N);
  const w = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map();
  for (const N of s[0]) {
    const C = [N.id];
    $.set(N.id, N.id);
    let R = N.id;
    for (; C.length < n && b.has(R) && (R = b.get(R), R !== N.id); )
      C.push(R), $.set(R, N.id);
    w.set(N.id, C);
  }
  const S = s[0].length;
  for (let N = 0; N < n - 1; N++) {
    const C = [...s[N]];
    if (C.length > a || C.length > S)
      return;
    for (const R of C) {
      const F = $.get(R.id);
      if (F === void 0)
        return;
      const v = w.get(F), j = new Set(s[N + 1].map((W) => W.id));
      if (v.some((W) => j.has(W)))
        continue;
      const X = ma(R.p, i[N], i[N + 1]);
      if (sn(X, i[N + 1].pos) <= Fr)
        continue;
      const ee = ga(s[N + 1], i[N + 1].pos, X, (W) => $.has(W.id), r);
      if (!ee)
        return;
      v.push(ee.id), $.set(ee.id, F);
    }
  }
  const y = s[0], L = [y.map((N) => N.p)];
  for (let N = 1; N < n; N++) {
    const C = s[N];
    if (C.length !== y.length)
      return;
    const R = w.get(y[0].id)?.[N], F = w.get(y[1].id)?.[N], v = C.findIndex((W) => W.id === R), j = C.findIndex((W) => W.id === F);
    if (v < 0 || j < 0)
      return;
    const X = C.length, ee = (v + 1) % X === j ? 1 : (j + 1) % X === v ? -1 : 0;
    if (!ee)
      return;
    L.push(Array.from({ length: X }, (W, q) => C[((v + ee * q) % X + X) % X].p));
  }
  return L;
}
function Lc(e) {
  const t = Eo(e[0]), n = [[...e[0]]];
  let o = t.pos;
  for (let r = 1; r < e.length; r++) {
    const s = e[r], i = s.length, a = n[r - 1];
    let c = Eo(s).pos;
    const l = Ct(c, o);
    c = Ct(c, Ot(t.axis, St(l, t.axis)));
    const b = Ct(o, c);
    let w = 1 / 0, $ = 0, S = !0;
    const y = (L) => {
      let N = 0;
      for (let C = 0; C < i; C++)
        N += sn(a[C], Bt(s[L(C)], b));
      return N;
    };
    for (let L = 0; L < i; L++) {
      const N = y((R) => (L + R) % i);
      N < w && (w = N, $ = L, S = !0);
      const C = y((R) => ((L - R) % i + i) % i);
      C < w && (w = C, $ = L, S = !1);
    }
    n.push(Array.from({ length: i }, (L, N) => s[S ? ($ + N) % i : (($ - N) % i + i) % i])), o = c;
  }
  return n;
}
const ba = (e) => Eo(e).pos, ei = [1, 0, 0, 0, 1, 0, 0, 0, 1], Fc = () => ({ R: ei, t: [0, 0, 0] }), Tr = (e) => ({ R: ei, t: [e[0], e[1], e[2]] }), _n = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, gd = (e, t) => [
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
], ur = (e, t) => {
  const n = ti(e.R, t.t);
  return { R: gd(e.R, t.R), t: [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]] };
}, oo = (e, t) => {
  const n = ti(e.R, t);
  return [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]];
}, Ho = (e, t) => _n(ti(e.R, t));
function bo(e, t) {
  if (Math.abs(t) < 1e-12)
    return Fc();
  const [n, o, r] = _n(e), s = t * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = 1 - i;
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
  return ur(ur(bo([1, 0, 0], e), bo([0, 1, 0], t)), bo([0, 0, 1], n));
}
function yd(e) {
  let t = 0;
  for (let b = 0; b < 9; b++)
    t = Math.max(t, Math.abs(e[b] - ei[b]));
  if (t < 1e-11)
    return;
  const n = Math.max(-1, Math.min(1, (e[0] + e[4] + e[8] - 1) / 2)), o = Math.acos(n), r = o * 180 / Math.PI, s = Math.sin(o);
  if (Math.abs(s) > 1e-8)
    return { axis: _n([(e[7] - e[5]) / (2 * s), (e[2] - e[6]) / (2 * s), (e[3] - e[1]) / (2 * s)]), deg: r };
  const i = Math.max(0, (e[0] + 1) / 2), a = Math.max(0, (e[4] + 1) / 2), c = Math.max(0, (e[8] + 1) / 2);
  if (i >= a && i >= c) {
    const b = Math.sqrt(i);
    return { axis: _n([b, (e[1] + e[3]) / (4 * b), (e[2] + e[6]) / (4 * b)]), deg: 180 };
  }
  if (a >= c) {
    const b = Math.sqrt(a);
    return { axis: _n([(e[1] + e[3]) / (4 * b), b, (e[5] + e[7]) / (4 * b)]), deg: 180 };
  }
  const l = Math.sqrt(c);
  return { axis: _n([(e[2] + e[6]) / (4 * l), (e[5] + e[7]) / (4 * l), l]), deg: 180 };
}
function bd(e, t, n, o) {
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
      const s = _n(n), i = r * (typeof t == "number" ? t : 0);
      return Tr([s[0] * i, s[1] * i, s[2] * i]);
    }
    case "ball": {
      const s = Array.isArray(t) ? t : [0, 0, 0];
      return o ? wa(-s[0], -s[1], -s[2]) : wa(s[0], s[1], s[2]);
    }
  }
}
function wd(e, t) {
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
function xd(e, t, n, o) {
  const r = new Map(e.map((R) => [R.name, R])), s = /* @__PURE__ */ new Map();
  for (const R of e)
    s.set(R.name, []);
  for (const R of t)
    s.get(R.partA)?.push({ mate: R, neighbor: R.partB, partIsA: !0 }), s.get(R.partB)?.push({ mate: R, neighbor: R.partA, partIsA: !1 });
  const i = [], a = [], c = [], l = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
  for (const R of e) {
    if (l.has(R.name))
      continue;
    i.push(R), l.add(R.name);
    const F = [R.name];
    for (let v = 0; v < F.length; v++) {
      const j = F[v], X = r.get(j);
      for (const ee of s.get(j) ?? []) {
        if (b.has(ee.mate))
          continue;
        b.add(ee.mate);
        const W = ee.partIsA ? ee.mate.connA : ee.mate.connB, q = ee.partIsA ? ee.mate.connB : ee.mate.connA, Y = r.get(ee.neighbor), oe = {
          parent: j,
          child: ee.neighbor,
          mate: ee.mate,
          partIsA: ee.partIsA,
          parentConn: X.connectors.get(W),
          childConn: Y.connectors.get(q)
        };
        if (l.has(ee.neighbor)) {
          c.push(oe);
          continue;
        }
        l.add(ee.neighbor), a.push(oe), F.push(ee.neighbor);
      }
    }
  }
  const w = (R) => {
    const F = /* @__PURE__ */ new Map();
    for (const v of i)
      F.set(v.name, Tr(v.at));
    for (const v of a) {
      const j = F.get(v.parent), X = R.has(v.mate) ? R.get(v.mate) : v.mate.pose, ee = bd(v.mate.kind, X, v.parentConn.axis, !v.partIsA), W = ur(ur(ur(j, Tr(v.parentConn.origin)), ee), Tr([-v.childConn.origin[0], -v.childConn.origin[1], -v.childConn.origin[2]]));
      F.set(v.child, W);
    }
    return F;
  }, $ = (R) => {
    const F = [];
    let v = 0, j;
    for (const X of c) {
      const ee = oo(R.get(X.parent), X.parentConn.origin), W = oo(R.get(X.child), X.childConn.origin);
      let q = W[0] - ee[0], Y = W[1] - ee[1], oe = W[2] - ee[2];
      if (X.mate.kind === "prismatic" || X.mate.kind === "pin_slot") {
        const te = Ho(R.get(X.parent), X.parentConn.axis), ue = q * te[0] + Y * te[1] + oe * te[2];
        let u = 0;
        X.mate.limitsMm && (ue < X.mate.limitsMm[0] ? u = ue - X.mate.limitsMm[0] : ue > X.mate.limitsMm[1] && (u = ue - X.mate.limitsMm[1]));
        const h = ue - u;
        q -= h * te[0], Y -= h * te[1], oe -= h * te[2];
      }
      const ce = Math.hypot(q, Y, oe);
      ce > v && (v = ce, j = X), F.push(q, Y, oe);
    }
    return { vec: F, maxGap: v, worst: j };
  }, S = /* @__PURE__ */ new Map();
  let y = w(S);
  if (c.length) {
    let R = $(y);
    if (R.maxGap > 1e-4) {
      const F = a.filter((ee) => ee.mate.pose === void 0 && (ee.mate.kind === "revolute" || ee.mate.kind === "cylindrical" || ee.mate.kind === "pin_slot" || ee.mate.kind === "prismatic")), v = (ee, W) => ee.mate.kind === "prismatic" && ee.mate.limitsMm ? Math.max(ee.mate.limitsMm[0], Math.min(ee.mate.limitsMm[1], W)) : ee.mate.kind !== "prismatic" && ee.mate.limitsDeg ? Math.max(ee.mate.limitsDeg[0], Math.min(ee.mate.limitsDeg[1], W)) : W, j = (ee) => {
        if (!F.length)
          return;
        const W = F.length, q = F.map((ue) => v(ue, ee)), Y = (ue) => {
          const u = /* @__PURE__ */ new Map();
          for (let h = 0; h < W; h++)
            u.set(F[h].mate, ue[h]);
          return $(w(u));
        };
        let oe = Y(q), ce = oe.vec.reduce((ue, u) => ue + u * u, 0), te = 0.01;
        for (let ue = 0; ue < 80 && oe.maxGap > 1e-6; ue++) {
          const u = oe.vec.length, h = 1e-4, p = Array.from({ length: u }, () => new Array(W).fill(0));
          for (let Z = 0; Z < W; Z++) {
            const J = q.slice();
            J[Z] += h;
            const ne = Y(J).vec;
            for (let re = 0; re < u; re++)
              p[re][Z] = (ne[re] - oe.vec[re]) / h;
          }
          const f = Array.from({ length: W }, (Z, J) => Array.from({ length: W }, (ne, re) => {
            let Q = 0;
            for (let se = 0; se < u; se++)
              Q += p[se][J] * p[se][re];
            return J === re ? Q + te : Q;
          })), M = Array.from({ length: W }, (Z, J) => {
            let ne = 0;
            for (let re = 0; re < u; re++)
              ne -= p[re][J] * oe.vec[re];
            return ne;
          }), T = wd(f, M);
          if (!T) {
            te *= 10;
            continue;
          }
          const O = q.map((Z, J) => v(F[J], Z + Math.max(-30, Math.min(30, T[J])))), G = Y(O), z = G.vec.reduce((Z, J) => Z + J * J, 0);
          if (z < ce) {
            for (let Z = 0; Z < W; Z++)
              q[Z] = O[Z];
            oe = G, ce = z, te = Math.max(1e-6, te * 0.3);
          } else
            te = Math.min(1e6, te * 5);
        }
        return { vals: q, maxGap: oe.maxGap };
      };
      let X;
      for (const ee of [0, 15, -15]) {
        const W = j(ee);
        if (W && (!X || W.maxGap < X.maxGap) && (X = W), X && X.maxGap <= 1e-5)
          break;
      }
      X && X.maxGap <= 1e-3 && (F.forEach((ee, W) => S.set(ee.mate, X.vals[W])), y = w(S), R = $(y)), R.maxGap > 1e-3 && o(R.worst.mate.name);
    }
  }
  for (const R of e) {
    if (!R.connectParent || s.get(R.name)?.length)
      continue;
    const F = r.get(R.connectParent), v = F ? y.get(F.name) : void 0;
    if (F && v) {
      const j = [R.at[0] - F.at[0], R.at[1] - F.at[1], R.at[2] - F.at[2]];
      y.set(R.name, ur(v, Tr(j)));
    }
  }
  const L = [], N = /* @__PURE__ */ new Set(), C = (R, F, v) => `${R < F ? `${R}|${F}` : `${F}|${R}`}|${v}`;
  for (const R of t) {
    const F = r.get(R.partA), v = F?.connectors.get(R.connA), j = y.get(R.partA);
    if (!F || !v || !j)
      continue;
    const X = R.kind === "revolute" || R.kind === "cylindrical" || R.kind === "pin_slot" ? "hinge" : R.kind === "prismatic" ? "slider" : R.kind === "ball" ? "pivot" : "fixed", ee = X === "hinge" && R.limitsDeg ? [R.limitsDeg[0] * Math.PI / 180, R.limitsDeg[1] * Math.PI / 180] : X === "slider" && R.limitsMm ? [R.limitsMm[0], R.limitsMm[1]] : void 0;
    L.push({ name: R.name, kind: X, partA: R.partA, partB: R.partB, anchor: oo(j, v.origin), axis: Ho(j, v.axis), ...ee ? { limits: ee } : {} }), N.add(C(R.partA, R.partB, R.name));
  }
  for (const R of n) {
    const F = C(R.partA, R.partB, R.name);
    if (N.has(F))
      continue;
    const v = y.get(R.partA), j = r.get(R.partA), X = v && j ? oo(v, [R.anchor[0] - j.at[0], R.anchor[1] - j.at[1], R.anchor[2] - j.at[2]]) : R.anchor, ee = v ? Ho(v, R.axis) : _n(R.axis);
    L.push({ name: R.name, kind: "fixed", partA: R.partA, partB: R.partB, anchor: X, axis: ee }), N.add(F);
  }
  return { transforms: y, joints: L };
}
class Qo {
  constructor(t) {
    Pe(this, "regex");
    this.regex = t;
  }
}
class es {
  constructor() {
    Pe(this, "map", /* @__PURE__ */ new Map());
  }
}
class yn {
  constructor(t, n, o, r) {
    Pe(this, "source");
    Pe(this, "color");
    Pe(this, "op");
    Pe(this, "frame");
    this.source = t, this.color = n, this.op = o, this.frame = r;
  }
}
class at {
  constructor(t, n, o, r = [], s) {
    Pe(this, "contours");
    Pe(this, "circle");
    Pe(this, "expression");
    Pe(this, "labels");
    Pe(this, "ring");
    this.contours = t, this.circle = n, this.expression = o, this.labels = r, this.ring = s;
  }
}
class xa {
  constructor(t, n) {
    Pe(this, "shape");
    Pe(this, "edges");
    this.shape = t, this.edges = n;
  }
}
class ts {
  constructor() {
    Pe(this, "contours", []);
    /** Per contour, the points at which a drawn line or curve starts. */
    Pe(this, "starts", []);
    /** Direction at the pen, for tangentArc. */
    Pe(this, "tangent");
    /** Named segments. */
    Pe(this, "labels", []);
  }
}
class nr {
  constructor(t, n, o, r, s) {
    Pe(this, "assembly");
    Pe(this, "partName");
    Pe(this, "connector");
    Pe(this, "worldOrigin");
    Pe(this, "axis");
    this.assembly = t, this.partName = n, this.connector = o, this.worldOrigin = r, this.axis = s;
  }
}
class so {
  constructor(t, n) {
    Pe(this, "assembly");
    Pe(this, "entry");
    this.assembly = t, this.entry = n;
  }
}
class Sr {
  constructor(t) {
    Pe(this, "name");
    Pe(this, "parts", []);
    Pe(this, "mates", []);
    Pe(this, "connections", []);
    this.name = t;
  }
}
class Er {
  constructor(t, n) {
    Pe(this, "node");
    Pe(this, "scope");
    this.node = t, this.scope = n;
  }
}
class ct {
  constructor(t, n) {
    Pe(this, "path");
    Pe(this, "receiver");
    this.path = t, this.receiver = n;
  }
}
class Bn {
  constructor(t, n) {
    Pe(this, "lower");
    Pe(this, "upper");
    this.lower = t, this.upper = n;
  }
}
class ns {
  constructor(t) {
    Pe(this, "value");
    this.value = t;
  }
}
class jn {
  constructor(t) {
    Pe(this, "parent");
    Pe(this, "values", /* @__PURE__ */ new Map());
    Pe(this, "constants", /* @__PURE__ */ new Set());
    this.parent = t;
  }
  find(t) {
    return this.values.has(t) ? this : this.parent?.find(t);
  }
}
const ot = Object.freeze({ sourceBytes: 65536, expandedBytes: 2 * 1024 * 1024, steps: 4e5, loopIterations: 1024, arrayItems: 4096, callDepth: 64, astNodes: 4e4, arcSegments: 16, defaultSegments: 48 }), $e = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
}, st = (e) => `[${e.map($e).join(", ")}]`, Ar = (e) => String(Object.is(e, -0) ? 0 : e);
function io(e) {
  const t = `return ${e};`;
  try {
    return Xt({ version: Dr, language: "brickwright-cad-script", parameters: {}, source: t }), t;
  } catch (n) {
    if (!(n instanceof fr) || n.code !== "resource-limit")
      throw n;
    return Nf(e);
  }
}
function Md(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new fr(g("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i;
  const a = /* @__PURE__ */ new Set(), c = [], l = [], b = [], w = [], $ = { hole: 0, holes: 0, cutout: 0 }, S = (m, d, I = "invalid-source") => {
    throw new fr(m, d?.start ?? s, e, I);
  }, y = (m, d) => S(g`Unsupported kernelCAD feature “${m}”`, d, "unsupported-feature"), L = (m) => {
    s = m.start, ++o > ot.steps && S(g("kernelCAD evaluation budget exceeded"), m, "resource-limit");
  };
  new TextEncoder().encode(e).length > ot.sourceBytes && S(g("kernelCAD source exceeds 64 KiB"));
  const N = e.replace(/^export default /m, "return         ");
  let C;
  try {
    C = ac(N, { ecmaVersion: 2022, sourceType: "script", allowReturnOutsideFunction: !0, allowAwaitOutsideFunction: !0 });
  } catch (m) {
    return m instanceof RangeError && S(g("kernelCAD syntax nesting limit exceeded"), void 0, "resource-limit"), S(g("Invalid JavaScript syntax; strip TypeScript annotations first"), { start: m.pos ?? 0 });
  }
  {
    const m = [C];
    let d = 0;
    for (; m.length; ) {
      const I = m.pop();
      ++d > ot.astNodes && S(g("kernelCAD syntax tree limit exceeded"), I, "resource-limit");
      for (const k of Object.values(I))
        for (const ie of Array.isArray(k) ? k : [k])
          ie && typeof ie == "object" && typeof ie.type == "string" && m.push(ie);
    }
  }
  const R = (m) => (["__proto__", "prototype", "constructor"].includes(m) && y(m), m), F = () => /* @__PURE__ */ Object.create(null), v = (m) => typeof m == "object" && m !== null && Object.getPrototypeOf(m) === null, j = (m) => (m instanceof Bn && y("shape.boundingBox side of a cut, intersected or partially revolved solid whose extreme is not certain"), typeof m == "string" && m.trim() !== "" && Number.isFinite(Number(m)) ? Number(m) : ((typeof m != "number" || !Number.isFinite(m) || Math.abs(m) > 1e9) && S(g("Expected a finite kernelCAD number")), m)), X = (m) => typeof m == "number" && (m === 1 / 0 || m === -1 / 0) ? m : j(m), ee = (m) => typeof m == "number" && Number.isFinite(m) && Math.abs(m) <= Number.MAX_SAFE_INTEGER ? m : j(m), W = (m) => Array.isArray(m) ? m.map(W) : m !== null && typeof m == "object" ? Object.assign(F(), Object.fromEntries(Object.entries(m).filter(([d, I]) => R(d) && I !== void 0).map(([d, I]) => [d, W(I)]))) : m, q = (m) => ((!Array.isArray(m) || m.length > ot.arrayItems) && S(g("Expected a bounded kernelCAD array")), m), Y = (m, d = 3) => {
    const I = q(m);
    return I.length !== d && S(g`Expected a kernelCAD vector with ${d} components`), I.map(j);
  }, oe = (m) => (m.length > ot.arrayItems && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), m), ce = (m, d, I, k) => (m.length > ot.expandedBytes && S(g("kernelCAD expanded source limit exceeded"), void 0, "resource-limit"), new yn(m, d, I, k)), te = (m) => (m instanceof yn || S(g("Expected kernelCAD solid geometry")), m), ue = (m, d, I) => {
    if (m === void 0)
      return F();
    if (!v(m))
      return y(`${I} options`);
    for (const k of Object.keys(m))
      d.includes(k) || y(`${I} option ${k}`);
    return m;
  }, u = (m) => {
    if (m === void 0)
      return ot.defaultSegments;
    const d = Math.round(j(m));
    return (d < 3 || d > 512) && S(g("kernelCAD segment count must be from 3 to 512")), d;
  };
  let h;
  const p = /* @__PURE__ */ Object.create(null), f = new jn();
  for (const m of ["Math", "Object", "Number", "String", "Array", "meta", "param", "params", "presets", "assembly", "sheetMetal", "box", "cylinder", "sphere", "torus", "path", "helix", "extrudePolygon", "extrudeRect", "extrudeCircle", "extrudeRoundedRect", "filletPolygon", "prismSide", "prismSideY", "prismFront", "prismPlan", "union", "rib", "sketch", "spurGear", "Promise", "dfmSpec", "setCameraTarget", "setCameraDistance", "setRenderEnvironment", "animationView", "selectEdges", "JSON", "spring"])
    f.values.set(m, new ct(m));
  f.values.set("undefined", void 0), f.values.set("q", new ct("q")), f.values.set("kc", new ct("kc")), f.values.set("Infinity", 1 / 0);
  function M(m, d) {
    R(d);
    const I = m.find(d);
    return I || S(g`Unknown kernelCAD name “${d}”`), I.values.get(d);
  }
  function T(m, d, I) {
    if (R(d), m instanceof ct) {
      if (m.path === "Math" && d in { PI: 1, E: 1, SQRT2: 1, SQRT1_2: 1 })
        return Math[d];
      if (m.path === "kc" && d === "q")
        return new ct("q");
      if (m.receiver === void 0)
        return new ct(`${m.path}.${d}`);
    }
    if ((typeof m == "number" || typeof m == "string" || typeof m == "boolean") && d === "value")
      return m;
    if (typeof m == "string") {
      if (d === "length")
        return m.length;
      if (/^\d+$/.test(d))
        return m[Number(d)];
      if (["startsWith", "endsWith", "includes", "toUpperCase", "toLowerCase", "slice", "padStart", "split", "replace", "replaceAll", "trim"].includes(d))
        return new ct(`string.${d}`, m);
    }
    if (typeof m == "number" && ["toFixed", "add", "subtract", "multiply", "divide", "negate", "min", "max", "abs", "clamp"].includes(d))
      return new ct(`number.${d}`, m);
    if (m instanceof Qo && d === "test")
      return new ct("pattern.test", m);
    if (m instanceof es) {
      if (d === "size")
        return m.map.size;
      if (["get", "set", "has", "keys", "values", "entries", "forEach"].includes(d))
        return new ct(`map.${d}`, m);
    }
    if (Array.isArray(m)) {
      if (d === "length")
        return m.length;
      if (["push", "concat", "map", "forEach", "slice", "filter", "reduce", "some", "every", "find", "findIndex", "includes", "indexOf", "splice", "join", "flatMap", "flat", "reverse", "fill", "at", "entries", "unshift", "sort"].includes(d))
        return new ct(`array.${d}`, m);
      if (/^\d+$/.test(d))
        return m[Number(d)];
    }
    if (m instanceof It)
      return d === "_kind" ? "kc.query" : d === "target" ? m.target : d === "lenient" ? m.lenient || void 0 : d === "ast" ? W(m.ast) : ["and", "or", "minus", "asLenient", "nth", "toString", "toJSON"].includes(d) ? new ct(`Query.${d}`, m) : y(`query ${d}`, I);
    if (m instanceof yn && d === "id") {
      let ie = w.indexOf(m.source);
      return ie < 0 && (ie = w.push(m.source) - 1), `shape-${ie + 1}`;
    }
    if (m instanceof so)
      return d === "name" ? m.entry.name : new ct(`PartRef.${d}`, m);
    if (m instanceof nr)
      return d === "partName" ? m.partName : d === "connector" ? m.connector : d === "origin" ? [...m.worldOrigin] : d === "axis" ? [...m.axis] : y(`connector property ${d}`, I);
    const k = m instanceof yn ? "Shape" : m instanceof at ? "Sketch" : m instanceof ts ? "PathBuilder" : m instanceof Sr ? "Assembly" : void 0;
    return k ? new ct(`${k}.${d}`, m) : v(m) ? m[d] : m == null ? S(g`Cannot read “${d}” of nothing`, I) : y(`property ${d}`, I);
  }
  function O(m, d) {
    const I = m.computed ? J(m.property, d) : m.property.name;
    return typeof I != "string" && typeof I != "number" && y("computed property", m), R(String(I));
  }
  function G(m, d, I, k = !1) {
    if (m.type === "Identifier") {
      R(m.name), I.values.set(m.name, d), k && I.constants.add(m.name);
      return;
    }
    if (m.type === "AssignmentPattern") {
      G(m.left, d === void 0 ? J(m.right, I) : d, I, k);
      return;
    }
    if (m.type === "ObjectPattern") {
      for (const ie of m.properties)
        (ie.type !== "Property" || ie.computed) && y("destructuring", ie), G(ie.value, T(d, String(ie.key.name ?? ie.key.value)), I, k);
      return;
    }
    if (m.type === "ArrayPattern") {
      const ie = q(d);
      m.elements.forEach((he, be) => {
        he && (he.type === "RestElement" ? G(he.argument, ie.slice(be), I, k) : G(he, ie[be], I, k));
      });
      return;
    }
    y(m.type, m);
  }
  function z(m, d, I) {
    if (m.type === "Identifier") {
      const k = I.find(R(m.name));
      k || S(g`Unknown kernelCAD name “${m.name}”`, m), k.constants.has(m.name) && y("const reassignment", m), k.values.set(m.name, d);
      return;
    }
    if (m.type === "MemberExpression") {
      const k = J(m.object, I), ie = O(m, I);
      if (v(k)) {
        k[ie] = d;
        return;
      }
      if (Array.isArray(k) && /^\d+$/.test(ie) && Number(ie) < ot.arrayItems) {
        k[Number(ie)] = d;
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
    const k = ["<", "<=", ">", ">="].includes(m), ie = k ? X(d) : ee(d), he = k ? X(I) : ee(I);
    switch (m) {
      case "+":
        return ie + he;
      case "-":
        return ie - he;
      case "*":
        return ie * he;
      case "/":
        return ie / he;
      case "%":
        return ie % he;
      case "**":
        return ie ** he;
      case "<":
        return ie < he;
      case "<=":
        return ie <= he;
      case ">":
        return ie > he;
      case ">=":
        return ie >= he;
    }
    return y(m);
  }
  function J(m, d) {
    switch (L(m), m.type) {
      case "Literal":
        if (m.value === null || ["boolean", "string", "number"].includes(typeof m.value))
          return m.value;
        if (m.regex) {
          const { pattern: I, flags: k } = m.regex;
          return (I.length > 1024 || !/^[gimsu]*$/.test(k)) && y("regular expression", m), new Qo(new RegExp(I, k.replace("g", "")));
        }
        return y("literal", m);
      case "TemplateLiteral":
        return m.quasis.map((I, k) => I.value.cooked + (k < m.expressions.length ? String(J(m.expressions[k], d)) : "")).join("");
      case "Identifier":
        return M(d, m.name);
      case "ArrayExpression": {
        const I = [];
        for (const k of m.elements)
          k || y("array holes", m), k.type === "SpreadElement" ? I.push(...q(J(k.argument, d))) : I.push(J(k, d)), oe(I);
        return I;
      }
      case "ObjectExpression": {
        const I = F();
        for (const k of m.properties) {
          if (k.type === "SpreadElement") {
            const he = J(k.argument, d);
            if (!v(he))
              return y("object spread", k);
            for (const [be, x] of Object.entries(he))
              I[R(be)] = x;
            continue;
          }
          (k.type !== "Property" || k.kind !== "init" || k.method) && y("object property", k);
          const ie = k.computed ? String(J(k.key, d)) : String(k.key.name ?? k.key.value);
          I[R(ie)] = J(k.value, d);
        }
        return I;
      }
      case "MemberExpression": {
        const I = J(m.object, d);
        return m.optional && I == null ? void 0 : T(I, O(m, d), m);
      }
      case "ChainExpression":
        return J(m.expression, d);
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return m.generator && y("generator", m), new Er(m, d);
      case "CallExpression": {
        const I = J(m.callee, d);
        if (m.optional && I == null)
          return;
        const k = [];
        for (const ie of m.arguments)
          ie.type === "SpreadElement" ? k.push(...q(J(ie.argument, d))) : k.push(J(ie, d)), oe(k);
        return s = m.start, gt(I, k);
      }
      case "NewExpression": {
        if (m.callee.type === "Identifier" && m.callee.name === "Array") {
          const k = m.arguments.map((ie) => J(ie, d));
          return gt(new ct("Array"), k);
        }
        if (m.callee.type !== "Identifier" || m.callee.name !== "Map")
          return y("new", m);
        const I = new es();
        if (m.arguments[0])
          for (const k of q(J(m.arguments[0], d))) {
            const [ie, he] = q(k);
            typeof ie != "string" && typeof ie != "number" && y("Map key", m), I.map.set(ie, he);
          }
        return I;
      }
      case "BinaryExpression":
        if (m.operator === "in") {
          const I = J(m.left, d), k = J(m.right, d);
          return (typeof I == "string" || typeof I == "number") && v(k) ? Object.hasOwn(k, R(String(I))) : typeof I == "number" && Array.isArray(k) ? Number.isInteger(I) && I >= 0 && I < k.length : y("in", m);
        }
        return m.operator === "instanceof" ? y(m.operator, m) : Z(m.operator, J(m.left, d), J(m.right, d));
      case "LogicalExpression": {
        const I = J(m.left, d);
        return m.operator === "&&" ? I && J(m.right, d) : m.operator === "||" ? I || J(m.right, d) : I ?? J(m.right, d);
      }
      case "ConditionalExpression":
        return J(J(m.test, d) ? m.consequent : m.alternate, d);
      case "UnaryExpression": {
        const I = J(m.argument, d);
        return m.operator === "!" ? !I : m.operator === "void" ? void 0 : m.operator === "-" ? -j(I) : m.operator === "+" ? j(I) : m.operator === "typeof" ? I instanceof Er || I instanceof ct ? "function" : I === null ? "object" : typeof I : y(m.operator, m);
      }
      case "AssignmentExpression": {
        if (["&&=", "||=", "??="].includes(m.operator))
          return y(m.operator, m);
        const I = m.operator === "=" ? J(m.right, d) : Z(m.operator.slice(0, -1), J(m.left, d), J(m.right, d));
        return z(m.left, I, d), I;
      }
      case "UpdateExpression": {
        const I = j(J(m.argument, d)), k = I + (m.operator === "++" ? 1 : -1);
        return z(m.argument, k, d), m.prefix ? k : I;
      }
      case "AwaitExpression":
        return J(m.argument, d);
      // every value is already evaluated; await is the identity
      case "SequenceExpression": {
        let I;
        for (const k of m.expressions)
          I = J(k, d);
        return I;
      }
      default:
        return y(m.type, m);
    }
  }
  function ne(m, d) {
    for (const I of m)
      I.type === "FunctionDeclaration" && (I.generator && y("generator", I), d.values.set(R(I.id.name), new Er(I, d)));
    for (const I of m) {
      const k = Q(I, d);
      if (k)
        return k;
    }
  }
  function re(m, d) {
    const I = Q(m, d);
    if (I !== "continue")
      return I;
  }
  function Q(m, d) {
    switch (L(m), m.type) {
      case "VariableDeclaration":
        for (const I of m.declarations)
          G(I.id, I.init ? J(I.init, d) : void 0, d, m.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        i = J(m.expression, d);
        return;
      case "ReturnStatement":
        return new ns(m.argument ? J(m.argument, d) : void 0);
      case "BlockStatement":
        return ne(m.body, new jn(d));
      case "EmptyStatement":
        return;
      case "BreakStatement":
        return m.label && y("labelled break", m), "break";
      case "ContinueStatement":
        return m.label && y("labelled continue", m), "continue";
      case "IfStatement":
        return J(m.test, d) ? Q(m.consequent, d) : m.alternate ? Q(m.alternate, d) : void 0;
      case "ForStatement": {
        const I = new jn(d);
        m.init && (m.init.type === "VariableDeclaration" ? Q(m.init, I) : J(m.init, I));
        const k = m.init?.type === "VariableDeclaration" && m.init.kind === "let", ie = (x) => {
          if (!k)
            return x;
          const D = new jn(d);
          for (const [E, A] of x.values)
            D.values.set(E, A);
          return D;
        };
        let he = ie(I), be = 0;
        for (; !m.test || J(m.test, he); ) {
          ++be > ot.loopIterations && S(g("kernelCAD loop limit exceeded"), m, "resource-limit");
          const x = re(m.body, he);
          if (x === "break")
            break;
          if (x)
            return x;
          he = ie(he), m.update && J(m.update, he);
        }
        return;
      }
      case "ForOfStatement": {
        const I = J(m.right, d), k = typeof I == "string" ? [...I] : q(I);
        k.length > ot.loopIterations && S(g("kernelCAD loop limit exceeded"), m, "resource-limit");
        for (const ie of k) {
          const he = new jn(d);
          m.left.type !== "VariableDeclaration" && y("for-of target", m), G(m.left.declarations[0].id, ie, he, m.left.kind === "const");
          const be = re(m.body, he);
          if (be === "break")
            break;
          if (be)
            return be;
        }
        return;
      }
      case "WhileStatement": {
        let I = 0;
        for (; J(m.test, d); ) {
          ++I > ot.loopIterations && S(g("kernelCAD loop limit exceeded"), m, "resource-limit");
          const k = re(m.body, new jn(d));
          if (k === "break")
            break;
          if (k)
            return k;
        }
        return;
      }
      case "ThrowStatement":
        return S(g("kernelCAD source threw an error"), m);
      case "SwitchStatement": {
        const I = J(m.discriminant, d), k = new jn(d);
        let ie = !1;
        for (const he of m.cases) {
          if (ie || (ie = he.test === null ? !1 : J(he.test, k) === I), !ie)
            continue;
          const be = ne(he.consequent, k);
          if (be === "break")
            return;
          if (be)
            return be;
        }
        if (!ie) {
          const he = m.cases.findIndex((be) => be.test === null);
          if (he >= 0)
            for (const be of m.cases.slice(he)) {
              const x = ne(be.consequent, k);
              if (x === "break")
                return;
              if (x)
                return x;
            }
        }
        return;
      }
      default:
        return y(m.type, m);
    }
  }
  const se = (m) => j(m);
  function pe(m, d, I, k) {
    Math.hypot(...d) < 1e-12 && S(g("Transform axis must be nonzero"));
    let ie = `axisRotate(${st(d)}, ${$e(I)}, ${m.source})`;
    if (k !== void 0) {
      const he = Y(k);
      ie = `move(${st(he)}, axisRotate(${st(d)}, ${$e(I)}, move(${st(he.map((be) => -be))}, ${m.source})))`;
    }
    return ce(ie, m.color);
  }
  function De(m, d, I) {
    const [k, ie] = m, [he, be] = I, [x, D] = d, E = 2 * (k * (be - D) + he * (D - ie) + x * (ie - be));
    if (Math.abs(E) < 1e-12)
      return [d];
    const A = ((k * k + ie * ie) * (be - D) + (he * he + be * be) * (D - ie) + (x * x + D * D) * (ie - be)) / E, P = ((k * k + ie * ie) * (x - he) + (he * he + be * be) * (k - x) + (x * x + D * D) * (he - k)) / E, K = Math.hypot(k - A, ie - P), H = (je, Oe) => Math.atan2(Oe - P, je - A), le = H(k, ie), ae = (je) => {
      for (; je < 0; )
        je += 2 * Math.PI;
      for (; je >= 2 * Math.PI; )
        je -= 2 * Math.PI;
      return je;
    }, fe = ae(H(he, be) - le), we = ae(H(x, D) - le), de = fe <= we ? we : we - 2 * Math.PI, Se = Zs(K, de, ot.arcSegments);
    return Array.from({ length: Se }, (je, Oe) => Oe === Se - 1 ? d : [A + K * Math.cos(le + de * (Oe + 1) / Se), P + K * Math.sin(le + de * (Oe + 1) / Se)]);
  }
  const qe = (m) => `polygonGenerated2d(pointConcat(${Array.from({ length: Math.ceil(m.length / 256) }, (d, I) => `pointConcat(${m.slice(I * 256, I * 256 + 256).map((k) => `point(${$e(k[0])}, ${$e(k[1])})`).join(", ")})`).join(", ")}))`;
  function B(m) {
    if (m.length > 1024)
      return [m];
    let d = 0;
    for (const x of m)
      d = Math.max(d, Math.abs(x[0]), Math.abs(x[1]));
    const I = 1e-9 * Math.max(1, d), k = m.slice();
    for (let x = 0, D = !0; D && x < 64; x++) {
      D = !1;
      for (let E = 0; E < k.length && !D; E++)
        for (let A = 0; A < k.length && !D; A++) {
          const P = k[A], K = k[(A + 1) % k.length];
          if (E === A || E === (A + 1) % k.length)
            continue;
          const H = K[0] - P[0], le = K[1] - P[1], ae = H * H + le * le;
          if (ae < I * I)
            continue;
          const fe = ((k[E][0] - P[0]) * H + (k[E][1] - P[1]) * le) / ae;
          fe <= 1e-9 || fe >= 1 - 1e-9 || Math.hypot(P[0] + fe * H - k[E][0], P[1] + fe * le - k[E][1]) < I && (k.splice(A + 1, 0, [...k[E]]), D = !0);
        }
    }
    const ie = (x) => x.reduce((D, E, A) => {
      const P = x[(A + 1) % x.length];
      return D + E[0] * P[1] - P[0] * E[1];
    }, 0) / 2, he = (x, D) => {
      const E = x.filter((A, P) => Math.hypot(A[0] - x[(P + 1) % x.length][0], A[1] - x[(P + 1) % x.length][1]) >= I);
      if (E.length < 3 || Math.abs(ie(E)) < I)
        return [];
      if (D < 64) {
        for (let A = 0; A < E.length; A++)
          for (let P = A + 2; P < E.length; P++)
            if (!(A === 0 && P === E.length - 1) && Math.hypot(E[A][0] - E[P][0], E[A][1] - E[P][1]) < I)
              return [...he(E.slice(A, P), D + 1), ...he([...E.slice(P), ...E.slice(0, A)], D + 1)];
      }
      return [E];
    }, be = he(k, 0);
    return be.length ? be : [m];
  }
  const _ = (m) => {
    if (m.expression)
      return m.expression;
    if (!m.circle && m.contours.length === 1) {
      const d = B(m.contours[0]);
      if (d.length > 1 || d[0] !== m.contours[0] && d[0].length !== m.contours[0].length)
        return V(new at(d));
    }
    return V(m);
  }, V = (m) => m.circle ? `move2d(${$e(m.circle.cx)}, ${$e(m.circle.cy)}, circle2d(${$e(m.circle.r)}))` : m.contours.length === 1 && m.contours[0].length > 256 ? qe(m.contours[0]) : m.contours.length === 1 ? `polygon2d(${JSON.stringify(m.contours[0].map((d) => d.map((I) => Number($e(I)))))})` : `polygon2d(${JSON.stringify(m.contours.flat().map((d) => d.map((I) => Number($e(I)))))}, ${JSON.stringify(m.contours.reduce((d, I) => {
    const k = d.flat().length;
    return d.push(I.map((ie, he) => k + he)), d;
  }, []))})`;
  function Me(m, d, I) {
    if (m.length < 3 || d === 0)
      return m;
    const k = [];
    for (let ie = 0; ie < m.length; ie++) {
      const he = m[(ie + m.length - 1) % m.length], be = m[ie], x = m[(ie + 1) % m.length], D = [he[0] - be[0], he[1] - be[1]], E = [x[0] - be[0], x[1] - be[1]], A = Math.hypot(...D), P = Math.hypot(...E);
      if (A < 1e-12 || P < 1e-12) {
        k.push(be);
        continue;
      }
      const K = [D[0] / A, D[1] / A], H = [E[0] / P, E[1] / P], le = Math.max(-1, Math.min(1, K[0] * H[0] + K[1] * H[1])), ae = Math.acos(le);
      if (ae < 1e-6 || Math.PI - ae < 1e-6) {
        k.push(be);
        continue;
      }
      let fe = d / Math.tan(ae / 2);
      fe = Math.min(fe, A / 2, P / 2);
      const we = fe * Math.tan(ae / 2), de = [be[0] + K[0] * fe, be[1] + K[1] * fe], Se = [be[0] + H[0] * fe, be[1] + H[1] * fe], je = [K[0] + H[0], K[1] + H[1]], Oe = Math.hypot(...je), Le = we / Math.sin(ae / 2), Be = [be[0] + je[0] / Oe * Le, be[1] + je[1] / Oe * Le], yt = Math.atan2(de[1] - Be[1], de[0] - Be[0]);
      let Ge = Math.atan2(Se[1] - Be[1], Se[0] - Be[0]) - yt;
      for (; Ge > Math.PI; )
        Ge -= 2 * Math.PI;
      for (; Ge < -Math.PI; )
        Ge += 2 * Math.PI;
      for (let We = 0; We <= I; We++)
        k.push([Be[0] + we * Math.cos(yt + Ge * We / I), Be[1] + we * Math.sin(yt + Ge * We / I)]);
    }
    return k.length > ot.arrayItems && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), k;
  }
  const U = /* @__PURE__ */ new WeakMap(), me = /* @__PURE__ */ new WeakMap(), ye = (m) => m.reduce((d, I, k) => {
    const ie = m[(k + 1) % m.length];
    return d + I[0] * ie[1] - ie[0] * I[1];
  }, 0);
  function ge(m, d, I = 6, k = 24) {
    const ie = ye(m) < 0 ? m.slice().reverse() : m, he = ie.length;
    ie.some((P) => d.radius + P[0] <= 0) && S(g("kernelCAD helix sweep profile crosses the helix axis"));
    const be = Math.max(2, Math.ceil(d.turns * k)), x = Math.max(1, Math.min(Math.floor((512 - 2 * he) / (2 * he)), Math.floor((512 - he) / he) - 1)), D = (P) => {
      const K = 2 * Math.PI * d.turns * P / be, H = d.start + K, le = Math.cos(H), ae = Math.sin(H), fe = d.pitch * K / (2 * Math.PI);
      return ie.map(([we, de]) => [(d.radius + we) * le, (d.radius + we) * ae, de + fe]);
    }, E = [], A = [];
    {
      const P = ie.map((ae, fe) => fe), K = (ae, fe, we) => (fe[0] - ae[0]) * (we[1] - ae[1]) - (fe[1] - ae[1]) * (we[0] - ae[0]), H = (ae, fe, we, de) => K(fe, we, ae) >= -1e-12 && K(we, de, ae) >= -1e-12 && K(de, fe, ae) >= -1e-12;
      let le = P.length * P.length + 4;
      for (; P.length > 3 && le-- > 0; ) {
        let ae = !1;
        for (let fe = 0; fe < P.length; fe++) {
          const we = P[(fe + P.length - 1) % P.length], de = P[fe], Se = P[(fe + 1) % P.length];
          if (!(K(ie[we], ie[de], ie[Se]) <= 1e-12) && !P.some((je) => je !== we && je !== de && je !== Se && H(ie[je], ie[we], ie[de], ie[Se]))) {
            A.push([we, de, Se]), P.splice(fe, 1), ae = !0;
            break;
          }
        }
        if (!ae)
          break;
      }
      P.length === 3 && A.push([P[0], P[1], P[2]]);
    }
    for (let P = 0; P < be; P += x) {
      const K = Math.min(be, P + x), H = [], le = [];
      for (let we = P; we <= K; we++)
        H.push(...D(we));
      for (let we = 0; we < K - P; we++)
        for (let de = 0; de < he; de++) {
          const Se = (de + 1) % he, je = we * he + de, Oe = we * he + Se, Le = (we + 1) * he + Se, Be = (we + 1) * he + de;
          le.push([je, Oe, Le], [je, Le, Be]);
        }
      const ae = (K - P) * he;
      for (const [we, de, Se] of A)
        le.push([Se, de, we], [ae + we, ae + de, ae + Se]);
      let fe = 0;
      for (const we of le)
        for (let de = 1; de + 1 < we.length; de++) {
          const [Se, je, Oe] = [H[we[0]], H[we[de]], H[we[de + 1]]];
          fe += Se[0] * (je[1] * Oe[2] - je[2] * Oe[1]) - Se[1] * (je[0] * Oe[2] - je[2] * Oe[0]) + Se[2] * (je[0] * Oe[1] - je[1] * Oe[0]);
        }
      if (fe < 0)
        for (const we of le)
          we.reverse();
      E.push(`polyhedron(${JSON.stringify(H.map((we) => we.map((de) => I === 6 ? Number($e(de)) : Number(de.toFixed(I)) + 0)))}, ${JSON.stringify(le)})`);
    }
    return E.length === 1 ? E[0] : `union(${E.join(", ")})`;
  }
  function xe(m, d) {
    const I = m.reduce((H, le) => H + le.length, 0), k = Math.max(6, Math.min(24, Math.floor(190 / (Math.max(1, I) * Math.max(0.5, d.turns)))));
    if (m.length === 1)
      return ge(m[0], d, 6, k);
    const ie = (H, le) => {
      let ae = !1;
      for (let fe = 0, we = le.length - 1; fe < le.length; we = fe++) {
        const [de, Se] = le[fe], [je, Oe] = le[we];
        Se > H[1] != Oe > H[1] && H[0] < (je - de) * (H[1] - Se) / (Oe - Se) + de && (ae = !ae);
      }
      return ae;
    }, he = [], be = [];
    for (let H = 0; H < m.length; H++) {
      let le = 0;
      for (let ae = 0; ae < m.length; ae++)
        H !== ae && ie(m[H][0], m[ae]) && le++;
      le % 2 === 0 ? he.push(m[H]) : be.push(m[H]);
    }
    if (!he.length)
      return ge(m[0], d, 6, k);
    const x = he.map((H) => ge(H, d, 6, k)), D = x.length === 1 ? x[0] : `union(${x.join(", ")})`;
    if (!be.length)
      return D;
    const E = Math.min(5e-3, Math.max(1e-3, d.turns * 2e-3)), A = { radius: d.radius, pitch: d.pitch, turns: d.turns + 2 * E, start: d.start - 2 * Math.PI * E }, P = be.map((H) => ge(H.map(([le, ae]) => [le, ae - d.pitch * E]), A, 6, k)), K = P.length === 1 ? P[0] : `union(${P.join(", ")})`;
    return `subtract(${D}, ${K})`;
  }
  function Ie(m, d) {
    const I = 2 * Math.PI, k = (x) => (x % I + I) % I, ie = m.map((x, D) => {
      const E = ba(x), A = ye(x) > 0, P = (ae) => k(Math.atan2(ae[1] - E[1], ae[0] - E[0])), K = A ? x : x.slice().reverse(), H = new Set(A ? d[D] : d[D].map((ae) => x.length - 1 - ae)), le = K.map(P);
      return { points: K, corners: H, angles: le, seen: K.every((ae, fe) => {
        const we = k(le[(fe + 1) % K.length] - le[fe]);
        return we > 1e-9 && we < Math.PI;
      }) };
    });
    if (ie.some((x) => !x.seen))
      return;
    const he = [];
    for (const x of ie)
      for (const D of x.corners)
        he.some((E) => Math.abs(k(E - x.angles[D] + Math.PI) - Math.PI) < 1e-6) || he.push(x.angles[D]);
    if (he.sort((x, D) => x - D), he.length < 3 || he.length > 256)
      return;
    const be = ie.map(({ points: x, corners: D, angles: E }) => {
      const A = [], P = [], K = [];
      he.forEach((le, ae) => {
        const fe = k(he[(ae + 1) % he.length] - le) || I;
        P.push(A.length);
        const we = E.findIndex((de) => Math.abs(k(de - le + Math.PI) - Math.PI) < 1e-6);
        if (we >= 0)
          A.push(x[we]), K.push(we);
        else {
          const de = E.findIndex((We, Ee) => k(le - We) < k(E[(Ee + 1) % E.length] - We)), Se = x[de], je = x[(de + 1) % x.length], Oe = [-Math.sin(le), Math.cos(le)], Le = ba(x), Be = (Se[0] - Le[0]) * Oe[0] + (Se[1] - Le[1]) * Oe[1], yt = (je[0] - Le[0]) * Oe[0] + (je[1] - Le[1]) * Oe[1], Ge = Be / (Be - yt);
          A.push(Se.map((We, Ee) => We + (je[Ee] - We) * Ge)), K.push(de + Ge);
        }
        E.map((de, Se) => ({ i: Se, d: k(de - le) })).filter((de) => de.d > 1e-6 && de.d < fe - 1e-6 && !D.has(de.i)).sort((de, Se) => de.d - Se.d).forEach((de) => {
          A.push(x[de.i]), K.push(de.i);
        });
      });
      const H = x.length;
      return { ring: A, marks: P, at: K.map((le) => le % H) };
    });
    return { rings: be.map((x) => x.ring), starts: be.map((x) => x.marks), at: be.map((x) => x.at) };
  }
  function ve(m, d, I, k) {
    const ie = d.map((E, A) => E.map((P) => [m[A][P][0], m[A][P][1], m[A][P][2]])), he = !I && ie[0].length > 2 ? Lc(ie) : ie, be = ie[0].length, x = m.map((E, A) => {
      const P = he[A].map((H) => ie[A].indexOf(H)), K = (P[1] - P[0] + be) % be === 1;
      return P.map((H, le) => {
        const ae = d[A][K ? H : P[(le + 1) % be]], fe = d[A][K ? (H + 1) % be : H], we = (fe - ae + E.length) % E.length || E.length, de = Array.from({ length: we + 1 }, (Se, je) => {
          const Oe = (ae + je) % E.length;
          return { p: E[Oe], f: je / we, w: I?.[A][Oe] };
        });
        if (I && we > 1) {
          const Se = k[A], je = de[0].w, Oe = (Be) => ((Be - je) % Se + Se) % Se || 0, Le = Oe(de[we].w) || Se;
          for (const Be of de.slice(1, -1))
            Be.f = Oe(Be.w) / Le;
        }
        return K ? de : de.reverse().map((Se) => ({ ...Se, f: 1 - Se.f }));
      });
    }), D = (E, A) => {
      let P = 0;
      for (; P < E.length - 2 && E[P + 1].f <= A + 1e-12; )
        P++;
      const K = (A - E[P].f) / (E[P + 1].f - E[P].f);
      return K < 1e-9 ? E[P].p : E[P].p.map((H, le) => H + (E[P + 1].p[le] - H) * K);
    };
    return x.map((E) => E.flatMap((A, P) => {
      const K = Math.max(...x.map((H) => H[P].length - 1));
      return Array.from({ length: K }, (H, le) => D(A, le / K));
    }));
  }
  function Ne(m, d, I) {
    const k = ya(m, "closest");
    if (!k)
      return y("loft sections that the polar rule cannot match");
    const ie = [], he = [], be = (P) => ie.push([...P]) - 1, x = k.map((P) => P.map(be)), D = x[0].length;
    for (let P = 0; P + 1 < k.length; P++)
      for (let K = 0; K < D; K++) {
        const H = (K + 1) % D, le = x[P][K], ae = x[P][H], fe = x[P + 1][H], we = x[P + 1][K];
        if (Cu(ie[le], ie[ae], ie[fe], ie[we])) {
          const de = be([0, 1, 2].map((Se) => (ie[le][Se] + ie[ae][Se] + ie[fe][Se] + ie[we][Se]) / 4));
          he.push([le, ae, de], [ae, fe, de], [fe, we, de], [we, le, de]);
        } else
          he.push([le, ae, fe], [le, fe, we]);
      }
    const E = (P, K, H) => {
      const le = be(K ?? [0, 1, 2].map((ae) => P.reduce((fe, we) => fe + ie[we][ae], 0) / P.length));
      for (let ae = 0; ae < D; ae++) {
        const fe = [P[ae], P[(ae + 1) % D], le];
        he.push(H ? fe.reverse() : fe);
      }
    };
    if (E(x[0], d, !0), E(x.at(-1), I, !1), ie.length > 512 || he.length > 512)
      return y("loft over the CAD Script polyhedron limits");
    let A = 0;
    for (const [P, K, H] of he) {
      const [le, ae, fe] = [ie[P], ie[K], ie[H]];
      A += le[0] * (ae[1] * fe[2] - ae[2] * fe[1]) - le[1] * (ae[0] * fe[2] - ae[2] * fe[0]) + le[2] * (ae[0] * fe[1] - ae[1] * fe[0]);
    }
    if (A < 0)
      for (const P of he)
        P.reverse();
    return `polyhedron(${JSON.stringify(ie.map((P) => P.map((K) => Number($e(K)))))}, ${JSON.stringify(he)})`;
  }
  function Fe(m, d, I) {
    const k = () => y("sweep along a rail other than an exact helix");
    if (I.section !== void 0 || I.spine !== void 0 && I.spine !== "polyline" && I.spine !== "smooth" || I.transitionMode !== void 0 && I.transitionMode !== "right" && I.transitionMode !== "round" || !Array.isArray(d))
      return k();
    const ie = (Ae, Te, tt = 1) => Ae.map((rt, Qe) => rt + Te[Qe] * tt), he = (Ae, Te) => Ae.reduce((tt, rt, Qe) => tt + rt * Te[Qe], 0), be = (Ae) => Math.hypot(...Ae), x = (Ae) => Ae.map((Te) => Te / be(Ae)), D = (Ae, Te) => [Ae[1] * Te[2] - Ae[2] * Te[1], Ae[2] * Te[0] - Ae[0] * Te[2], Ae[0] * Te[1] - Ae[1] * Te[0]], E = d.map((Ae) => Y(Ae)), A = j(I.bendRadius ?? 0);
    if (E.length < 2 || E.length > 256)
      return k();
    if (I.spine === "smooth" && E.length > 2)
      return y("sweep along a smooth rail");
    if (be(E[0]) > 1e-9)
      return y("sweep along a rail that does not start at the origin");
    const P = E.slice(1).map((Ae, Te) => ie(Ae, E[Te], -1));
    P.some((Ae) => be(Ae) < 1e-9) && S(g("A kernelCAD rail needs distinct points"));
    const K = P.map(x), H = !m.circle && !m.expression && m.contours.length === 1 && U.has(m.contours[0]) ? m.contours[0] : void 0, le = H ? Math.hypot(H[0][0], H[0][1]) : 0, fe = !!H && le > 0 && H.every((Ae, Te) => {
      const tt = H[(Te + 1) % H.length], rt = Math.abs(Ae[0] * tt[1] - Ae[1] * tt[0]) / le ** 2;
      return Math.abs(Math.hypot(Ae[0], Ae[1]) - le) < 1e-9 * le && rt < Math.sin(Math.PI / 12) && Ae[0] * tt[0] + Ae[1] * tt[1] > 0;
    }) ? le : m.circle && Math.hypot(m.circle.cx, m.circle.cy) < 1e-9 ? m.circle.r : void 0, we = Math.abs(K[0][2]) > 1 - 1e-12, de = (Ae) => Math.max(96, Math.min(256, Math.ceil(12 * Math.PI / Ae))), Se = 0.2, je = (Ae, Te, tt) => {
      const rt = he(Te, tt), Qe = D(Te, tt), $t = be(Qe);
      if ($t < 1e-12)
        return Ae;
      const Lt = Qe.map((tn) => tn / $t);
      return ie(ie(Ae.map((tn) => tn * rt), D(Lt, Ae), $t), Lt, he(Lt, Ae) * (1 - rt));
    };
    let Oe = [0, 0];
    if (fe === void 0 && !m.ring && !we) {
      if (m.expression || m.contours.length !== 1)
        return y("sweep of a profile with holes to the side");
      const Ae = m.contours[0], Te = U.get(Ae)?.map((tt) => Ae[tt]) ?? Ae;
      Oe = m.circle ? [m.circle.cx, m.circle.cy] : [0, 1].map((tt) => Te.reduce((rt, Qe) => rt + Qe[tt], 0) / Te.length);
    }
    const Le = K[0].map((Ae) => -Ae), Be = (Ae) => we ? Ae : je(Ae, [0, 0, 1], Le);
    let yt = Be([1, 0, 0]), Ge = Be([0, 1, 0]), We = ie([Oe[0], Oe[1], 0], Be([-Oe[0], -Oe[1], 0]));
    const Ee = he(We, K[0]);
    We = ie(We, K[0], -Ee);
    const Ce = m.contours[0]?.length && !m.expression ? m.contours.flat() : void 0, Je = (Ae) => ie(ie(We, yt, Ae[0]), Ge, Ae[1]), Re = fe ?? m.ring?.outer ?? (Ce ? Math.max(...Ce.map((Ae) => be(Je(Ae)))) : void 0), Ke = (Ae, Te, tt, rt, Qe) => `affine([${[0, 1, 2].flatMap(($t) => [Te[$t], tt[$t], rt[$t], Ae[$t]]).map(($t) => Ar(Math.abs($t) < 1e-15 ? 0 : $t)).join(", ")}], ${Qe})`, ft = (Ae) => {
      const Te = x(D(Ae, Math.abs(Ae[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
      return [Te, D(Ae, Te)];
    }, Rt = P.map((Ae, Te) => [Te ? 0 : Ee, be(Ae) + (Te === P.length - 1 ? Ee : 0)]), Cn = P.map(() => 0), Jr = P.map(() => []), In = [], qr = [], Rn = 4 * ((Re ?? 0) + Math.abs(Ee) + P.reduce((Ae, Te) => Ae + be(Te), 0)), Kr = fe === void 0 ? _(m) : `circle2d(${$e(fe)}, ${ot.defaultSegments})`;
    qr.push({ x: yt, y: Ge, at: We });
    for (let Ae = 1; Ae < P.length; Ae++) {
      const Te = K[Ae - 1], tt = K[Ae], rt = Math.acos(Math.max(-1, Math.min(1, he(Te, tt)))), Qe = qr[Ae - 1];
      if (qr.push({ x: je(Qe.x, Te, tt), y: je(Qe.y, Te, tt), at: je(Qe.at, Te, tt) }), rt < 1e-9)
        continue;
      if (Math.PI - rt < 0.02)
        return y("sweep rail that turns back on itself");
      if (Re === void 0)
        return y("sweep of a combined profile round a corner");
      const $t = x(ie(tt, Te, -he(Te, tt))), Lt = $t.map((kt) => -kt), tn = D(Lt, Te), br = (kt) => `affine2d(${[he(Qe.x, Lt), he(Qe.y, Lt), kt + he(Qe.at, Lt), he(Qe.x, tn), he(Qe.y, tn), he(Qe.at, tn)].map((cn) => Ar(Math.abs(cn) < 1e-15 ? 0 : cn)).join(", ")}, ${Kr})`, Hn = fe !== void 0;
      if (A > 0 && rt >= 0.08) {
        A <= (Hn ? fe : Ce ? Math.max(...Ce.map((cn) => he(ie(ie(Qe.at, Qe.x, cn[0]), Qe.y, cn[1]), $t))) : Re) && S(g("The kernelCAD bend radius must be larger than the pipe"));
        const kt = A * Math.tan(rt / 2);
        Cn[Ae - 1] += kt, Cn[Ae] += kt, Rt[Ae - 1][1] -= kt, Rt[Ae][0] += kt, In.push(Ke(ie(ie(E[Ae], Te, -kt), $t, A), Lt, Te, tn, `revolve(${Hn ? `move2d(${$e(A)}, 0, ${Kr})` : br(A)}, ${$e(rt * 180 / Math.PI)}, ${de(rt)})`));
      } else if (I.transitionMode === "round" && rt >= Se) {
        if (!Ce && fe === void 0 && !m.ring)
          return k();
        (Hn || !Ce || Ce.some((kt) => he(ie(ie(Qe.at, Qe.x, kt[0]), Qe.y, kt[1]), Lt) > 1e-9)) && In.push(Ke(E[Ae], Lt, Te, tn, `revolve(intersect2d(${Hn ? Kr : br(0)}, move2d(${$e(Rn / 2)}, 0, rectangle2d(${$e(Rn)}, ${$e(2 * Rn)}, true))), ${$e(rt * 180 / Math.PI)}, ${de(rt)})`));
      } else {
        const kt = x(ie(Te, tt)), cn = Re * Math.tan(rt / 2) + Re / 10, Yr = (wr) => {
          const [ul, fl] = ft(wr);
          return Ke(ie(E[Ae], wr, Rn / 2), ul, fl, wr, `box(${$e(Rn)}, ${$e(Rn)}, ${$e(Rn)})`);
        };
        Rt[Ae - 1][1] += cn, Rt[Ae][0] -= cn, Jr[Ae - 1].push(Yr(kt)), Jr[Ae].push(Yr(kt.map((wr) => -wr)));
      }
    }
    return P.some((Ae, Te) => Cn[Te] > be(Ae) + 1e-9) && S(g("A leg of the kernelCAD rail is too short for its bends")), P.forEach((Ae, Te) => {
      const [tt, rt] = Rt[Te], Qe = rt - tt;
      if (Qe < 1e-9)
        return;
      const { x: $t, y: Lt, at: tn } = qr[Te], br = D($t, Lt), Hn = he(br, K[Te]) > 0, kt = fe !== void 0 ? (() => {
        const [cn, Yr] = ft(K[Te]);
        return Ke(ie(E[Te], K[Te], (tt + rt) / 2), cn, Yr, K[Te], `cylinder(${$e(fe)}, ${$e(Qe)})`);
      })() : Ke(ie(ie(E[Te], tn), K[Te], Hn ? tt : rt), $t, Lt, br, `extrudeProfile(${$e(Qe)}, ${Kr})`);
      In.push(Jr[Te].length ? `subtract(${kt}, ${Jr[Te].join(", ")})` : kt);
    }), ce(In.length === 1 ? In[0] : `union(${In.join(", ")})`, void 0, In.length === 1 ? void 0 : { kind: "union", items: In });
  }
  const Ve = { xy: [0, 0, 1], xz: [0, 1, 0], yz: [1, 0, 0] };
  function He(m, d) {
    if (typeof m == "string" && Ve[m])
      return { normal: Ve[m], origin: [0, 0, 0] };
    if (v(m) && typeof m.plane == "string" && Ve[m.plane] && Object.keys(m).every((I) => I === "plane" || I === "offset")) {
      const I = Ve[m.plane], k = j(m.offset ?? 0);
      return { normal: I, origin: I.map((ie) => ie * k) };
    }
    if (d === "mirror" && v(m) && m.normal !== void 0 && Object.keys(m).every((I) => I === "normal" || I === "origin")) {
      const I = Y(m.normal);
      return Math.hypot(...I) < 1e-12 && S(g("Transform axis must be nonzero")), { normal: I, origin: Y(m.origin) };
    }
    return y(`${d} plane`);
  }
  const _e = (m, { normal: d, origin: I }) => I.every((k) => k === 0) ? `mirror(${st(d)}, ${m.source})` : `move(${st(I)}, mirror(${st(d)}, move(${st(I.map((k) => -k))}, ${m.source})))`, Ye = (m, d, I, k) => m.expression ? new at([], void 0, I(m.expression)) : new at(m.contours.map((ie) => {
    const he = ie.map(d), be = U.get(ie);
    return be && U.set(he, be), he;
  }), m.circle && k?.(m.circle));
  function Mt(m, d, I, k) {
    const ie = ue(I, k === "extrude" ? ["twistAngle", "taperDeg", "symmetric", "faceLabels"] : ["twistAngle", "faceLabels"], k), he = j(ie.twistAngle ?? 0), be = j(ie.taperDeg ?? 0), x = ie.symmetric === !0;
    if (d <= 0 && S(g("Expected a positive kernelCAD extrusion depth")), (he !== 0 || x) && be !== 0 || he !== 0 && x)
      return y(`${k} with two of twistAngle, taperDeg and symmetric`);
    let D;
    if (be !== 0) {
      Math.abs(be) >= 90 && S(g("Expected a kernelCAD taper between -90 and 90 degrees"));
      const A = d * Math.tan(be * Math.PI / 180);
      if (m.circle) {
        const P = m.circle.r - A;
        P <= 0 && S(g("The kernelCAD taper closes the profile")), D = `move(${st([m.circle.cx, m.circle.cy, d / 2])}, frustum(${$e(m.circle.r)}, ${$e(P)}, ${$e(d)}))`;
      } else {
        if (m.expression || m.contours.length !== 1 || m.contours[0].length > 256)
          return y(`${k} taperDeg of a profile with holes`);
        const P = Jf(m.contours[0], A);
        if (!P)
          return S(g("The kernelCAD taper closes the profile"));
        D = `loft([[${m.contours[0].map((K) => st([K[0], K[1], 0])).join(", ")}], [${P.map((K) => st([K[0], K[1], d])).join(", ")}]])`;
      }
    } else
      D = he === 0 ? `extrudeProfile(${$e(d)}, ${_(m)})` : `extrudeProfile(${$e(d)}, ${_(m)}, ${$e(he)}, ${Math.min(4096, Math.max(1, Math.ceil(Math.abs(he))))})`;
    const E = ce(x ? `move(${st([0, 0, -d / 2])}, ${D})` : D);
    for (const { name: A, from: P, to: K } of m.labels) {
      const H = (le, ae) => [0, 1].map((fe) => le(P[fe], K[fe]) + ae);
      b.push({ origin: E.source, name: A, edges: { within: { min: [...H(Math.min, -1e-3), -1e-3], max: [...H(Math.max, 1e-3), d + 1e-3] } } });
    }
    return wt(E.source, ie.faceLabels), E;
  }
  function wt(m, d) {
    if (d !== void 0) {
      if (!v(d))
        return y("faceLabels");
      for (const [I, k] of Object.entries(d))
        b.push({ origin: m, name: I, face: Ut(k, "faceLabels") });
    }
  }
  function nt(m, d) {
    if (Fn.test(m.source))
      return y(`${d} after a fillet, chamfer, shell or draft`);
    let I;
    try {
      I = Xt({ version: Dr, language: "brickwright-cad-script", parameters: {}, source: io(m.source) }).shape;
    } catch {
      return y(`${d} of a part over the CAD Script limits`);
    }
    const k = Go(I);
    return [...k.min, ...k.max].some((ie) => ie === void 0) ? y(`${d} of a cut or intersected solid whose bounds are not certain`) : { min: k.min, max: k.max };
  }
  const Qt = { top: [2, 1, 0, 1], bottom: [2, -1, 0, 1], front: [1, -1, 0, 2], back: [1, 1, 0, 2], left: [0, -1, 1, 2], right: [0, 1, 1, 2] }, en = (m, d, I, k) => k ? !1 : n.features ? !0 : y(typeof I == "string" && I in Qt ? `shape.${d} on a solid other than a box or cylinder` : `${d} face ${typeof I == "string" ? I : "selector"}`);
  function Sn(m, d) {
    if (typeof d != "string" || !m.frame)
      return;
    const I = b.filter((A) => A.name === d && A.face && Ts(m.source, A.origin, c)), k = I.length === 1 ? I[0].face : void 0, ie = k && "side" in k ? k.side : d, he = Qt[ie];
    if (!he)
      return;
    const [be, x, D, E] = he;
    return { frame: m.frame, n: be, sign: x, ua: D, va: E };
  }
  const Ur = (m, d, I) => m === 2 ? d > 0 ? I : `axisRotate([1, 0, 0], 180, ${I})` : m === 1 ? `axisRotate([1, 0, 0], ${d > 0 ? -90 : 90}, ${I})` : d > 0 ? `axisRotate([1, 1, 1], 120, ${I})` : `axisRotate([0, 0, 1], 90, axisRotate([1, 0, 0], -90, ${I}))`, En = (m, d, I, k) => Array.from({ length: k }, (ie, he) => [m + I * Math.cos(2 * Math.PI * he / k), d + I * Math.sin(2 * Math.PI * he / k)]), nl = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }, Wn = (m, d) => {
    if (typeof m == "string") {
      const k = /^([+-]?)([xyz])$/i.exec(m);
      return k ? nl[k[2].toUpperCase()].map((ie) => k[1] === "-" ? -ie : ie) : y(`${d} ${m}`);
    }
    const I = Y(m);
    return Math.hypot(...I) < 1e-12 && S(g("Transform axis must be nonzero")), I;
  }, ci = (m) => {
    const d = ["atX", "atY", "atZ"].map((I) => m[I] === void 0 ? void 0 : j(m[I]));
    return d.some((I) => I !== void 0) ? { at: d } : {};
  }, yr = (m, d) => m[d] === void 0 ? {} : { [d]: j(m[d]) }, rl = { PLANE: "plane", CYLINDER: "cylinder", CYLINDRE: "cylinder", CONE: "cone", SPHERE: "sphere", TORUS: "torus" };
  function Ut(m, d) {
    if (m instanceof It)
      return m.target !== "face" && m.target !== "any" ? y(`${d} face by a query for ${m.target}s`) : { query: m.ast };
    if (typeof m == "string") {
      if (m in Qt)
        return { side: m };
      const be = /^@kc\[([^/\]]+)\/(?:face|edge)\/([^/\]]+)\]$/.exec(m), x = /^([A-Za-z][\w-]*)\.(.+)$/.exec(m);
      return be ? { label: be[2], ...be[1] === "base" ? {} : { owner: be[1] } } : x ? { label: x[2], owner: x[1] } : /^[\w-]+$/.test(m) ? { label: m } : y(`${d} at the named face '${m}'`);
    }
    const I = v(m) ? ue(m, ["atX", "atY", "atZ", "containsPoint", "byNormal", "parallelTo", "parallel", "extreme", "minArea", "maxArea", "ofSurfaceType", "tolerance"], `${d} face`) : y(`${d} face`), k = I.parallelTo ?? I.parallel, ie = { XY: [0, 0, 1], XZ: [0, 1, 0], YZ: [1, 0, 0] }, he = I.ofSurfaceType === void 0 ? void 0 : rl[String(I.ofSurfaceType)] ?? y(`${d} face of type ${String(I.ofSurfaceType)}`);
    return {
      ...ci(I),
      ...I.containsPoint === void 0 ? {} : { contains: Y(I.containsPoint) },
      ...I.byNormal === void 0 ? {} : { normal: Wn(I.byNormal, `${d} face normal`) },
      ...k === void 0 ? {} : { parallel: typeof k == "string" && ie[k] || Wn(k, `${d} face`) },
      ...I.extreme === void 0 ? {} : { extreme: Wn(I.extreme, `${d} face`) },
      ...yr(I, "minArea"),
      ...yr(I, "maxArea"),
      ...yr(I, "tolerance"),
      ...he ? { surface: he } : {}
    };
  }
  const ol = { LINE: "line", CIRCLE: "circle", ELLIPSE: "ellipse" };
  function Oo(m, d, I) {
    if (m === void 0)
      return { all: !0 };
    if (m instanceof It)
      return m.target === "edge" ? { query: m.ast } : { faces: [Ut(m, d)] };
    if (m instanceof xa)
      return I && m.shape.source === I.source ? m.edges : y(`${d} edges selected on another shape`);
    if (typeof m == "string")
      return { faces: [Ut(m, d)] };
    if (!v(m))
      return y(`${d} edges chosen by a query object or an earlier selection`);
    if ("face" in m)
      return ue(m, ["face"], `${d} edges`), { faces: (Array.isArray(m.face) ? m.face : [m.face]).map((E) => Ut(E, d)) };
    const k = ue(m, ["atX", "atY", "atZ", "near", "within", "parallel", "parallelTo", "perpendicular", "perpendicularTo", "convex", "concave", "ofCurveType", "tolerance", "angleTolerance", "ofFace"], `${d} edges`), ie = k.parallel ?? k.parallelTo, he = k.perpendicular ?? k.perpendicularTo, be = k.ofCurveType === void 0 ? void 0 : ol[String(k.ofCurveType)] ?? y(`${d} edges of type ${String(k.ofCurveType)}`);
    for (const E of ["convex", "concave"])
      if (k[E] !== void 0 && typeof k[E] != "boolean")
        return y(`${d} edges option ${E}`);
    const x = k.convex !== void 0 ? k.convex : k.concave !== void 0 ? !k.concave : void 0;
    if (k.convex !== void 0 && k.concave !== void 0 && k.convex === k.concave)
      return y(`${d} edges both convex and concave`);
    let D;
    if (k.within !== void 0) {
      const E = ue(k.within, ["min", "max", "xMin", "xMax", "yMin", "yMax", "zMin", "zMax"], `${d} edges within`), A = (P, K) => E[P] !== void 0 ? Y(E[P]) : ["x", "y", "z"].map((H) => E[H + K] === void 0 ? void 0 : j(E[H + K]));
      D = { min: A("min", "Min"), max: A("max", "Max") };
    }
    return {
      ...ci(k),
      ...ie === void 0 ? {} : { parallel: Wn(ie, `${d} edges along`) },
      ...he === void 0 ? {} : { perpendicular: Wn(he, `${d} edges across`) },
      ...x === void 0 ? {} : { convex: x },
      ...be ? { curve: be } : {},
      ...yr(k, "tolerance"),
      ...yr(k, "angleTolerance"),
      ...D ? { within: D } : {},
      ...k.ofFace === void 0 ? {} : { ofFace: Ut(k.ofFace, d) }
    };
  }
  function sl(m, d, I) {
    const k = `shape.${d}`, ie = e.slice(0, s).split(`
`).length, he = (D) => {
      const E = j(D);
      return E >= 0.01 && E <= 1e4 || S(g("Fillet and chamfer sizes must be between 0.01 and 10000 mm")), E;
    };
    if (d === "draft") {
      const D = ue(I[1], ["face", "neutralPlane", "pullDir"], k), E = j(I[0]);
      if (Math.abs(E) >= 0.01 && Math.abs(E) <= 89 || S(g("The draft angle must be between 0.01 and 89 degrees, or negative to tilt the other way")), D.face === void 0)
        return y(`${k} without a face`);
      c.push({ operation: d, source: m.source, line: ie, draft: { angle: E, faces: (Array.isArray(D.face) ? D.face : [D.face]).map((A) => Ut(A, k)), ...D.neutralPlane === void 0 ? {} : { neutral: Ut(D.neutralPlane, k) }, ...D.pullDir === void 0 ? {} : { pull: Wn(D.pullDir, `${k} pull direction`) } } });
    } else if (d === "shell") {
      const D = ue(I[1], ["face", "direction", "closed"], k);
      if (D.direction !== void 0 && D.direction !== "inward" && D.direction !== "outward")
        return y(`${k} direction ${String(D.direction)}`);
      if (D.face === void 0 != (D.closed === !0))
        return y(`${k} without an open face`);
      c.push({ operation: d, source: m.source, wall: he(I[0]), open: D.face === void 0 ? [] : (Array.isArray(D.face) ? D.face : [D.face]).map((E) => Ut(E, k)), ...D.direction === "outward" ? { outward: !0 } : {}, line: ie });
    } else if (Array.isArray(I[0])) {
      const D = d === "fillet" ? "radius" : "distance";
      I[0].length || S(g("Expected a bounded kernelCAD array")), c.push({ operation: d, source: m.source, line: ie, groups: I[0].map((E) => {
        const A = ue(E, ["edges", D], `${k} group`);
        return { size: he(A[D]), edges: Oo(A.edges, k, m) };
      }) });
    } else {
      if (v(I[0]) || d === "fillet" && I.length > 2)
        return y(`${k} with a radius that changes along the edge`);
      let D;
      if (I[2] !== void 0) {
        const E = ue(I[2], ["distance2", "angleDeg", "face"], k);
        if (E.distance2 === void 0 == (E.angleDeg === void 0))
          return y(`${k} without one second leg`);
        const A = E.face ?? (typeof I[1] == "string" ? I[1] : v(I[1]) && Object.keys(I[1]).length === 1 ? I[1].face : void 0);
        if (A === void 0 || Array.isArray(A))
          return y(`${k} with two legs and no face to measure on`);
        D = { ...E.distance2 !== void 0 ? { distance2: he(E.distance2) } : { angle: j(E.angleDeg) }, on: Ut(A, k) };
      }
      c.push({ operation: d, source: m.source, line: ie, groups: [{ size: he(I[0]), edges: Oo(I[1], k, m) }], ...D ? { leg: D } : {} });
    }
    c.length > 64 && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit");
    const be = c.at(-1).groups, x = d !== "shell" && d !== "draft" && be?.length === 1 && ("all" in be[0].edges || Object.keys(be[0].edges).every((D) => ["parallel", "convex", "tolerance", "angleTolerance"].includes(D)));
    return ce(Xo(c.length - 1), m.color, void 0, x ? m.frame : void 0);
  }
  function li(m, d) {
    return c.push({ operation: d.pad ? "pad" : "cut", source: m.source, line: e.slice(0, s).split(`
`).length, place: d }), c.length > 64 && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), ce(Xo(c.length - 1), m.color, void 0, d.pad ? void 0 : m.frame);
  }
  const An = (m) => m instanceof It ? m : y("query argument");
  function Do(m, d, I) {
    const k = (be) => typeof be == "string" ? be : y(`query ${m} argument`), ie = (be) => new It("any", be), he = (be) => be === void 0 ? {} : { kind: da.find((x) => x === be) ?? y("query kind") };
    if (I) {
      if (m === "asLenient")
        return new It(I.target, I.ast, !0);
      if (m === "toString")
        return td(I);
      if (m === "toJSON")
        return W({ _kind: "kc.query", target: I.target, ast: I.ast, ...I.lenient ? { lenient: !0 } : {} });
      if (m === "nth")
        return new It(I.target, { op: "nthElement", query: I.ast, index: j(d[0]) }, I.lenient);
      const be = An(d[0]).ast;
      return new It(I.target, m === "minus" ? { op: "subtraction", a: I.ast, b: be } : { op: m === "and" ? "intersection" : "union", queries: [I.ast, be] }, I.lenient);
    }
    if (da.some((be) => be === m))
      return ed(m, d.map(An));
    switch (m) {
      case "nothing":
        return ie({ op: "nothing" });
      case "everything": {
        const be = he(d[0]).kind;
        return be ? new It(be, { op: "everything", kind: be }) : y("query kind");
      }
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return ie({ op: m, id: k(d[0]), ...he(d[1]) });
      case "ownedByPart":
        return ie({ op: m, query: An(d[0]).ast });
      case "ownerPart":
        return new It("part", { op: m, query: An(d[0]).ast });
      case "union":
      case "intersection": {
        const be = d.map(An);
        return be.length ? new It(be[0].target, { op: m, queries: be.map((x) => x.ast) }) : y(`query ${m} of nothing`);
      }
      case "subtraction": {
        const [be, x] = [An(d[0]), An(d[1])];
        return new It(be.target, { op: m, a: be.ast, b: x.ast });
      }
      case "containsPoint":
        return ie({ op: m, query: { op: "nothing" }, point: Y(d[0]) });
      case "closestTo":
        return ie({ op: m, query: { op: "nothing" }, point: Y(d[0]), ...d[1] === void 0 ? {} : { k: j(d[1]) } });
      case "geometryType":
        return ie({ op: m, query: { op: "nothing" }, geomType: k(d[0]) });
      case "withLabel":
        return ie({ op: m, query: { op: "nothing" }, label: k(d[0]) });
      case "withFeatureName":
        return ie({ op: m, query: { op: "nothing" }, name: k(d[0]) });
      case "nthElement": {
        const be = An(d[0]);
        return new It(be.target, { op: m, query: be.ast, index: j(d[1]) });
      }
      case "fromString":
        return ie({ op: m, ref: k(d[0]) });
      default:
        return y(`query ${m}`);
    }
  }
  const Vr = (m) => m instanceof It ? Vr(Do("toJSON", [], m)) : Array.isArray(m) ? m.map(Vr) : v(m) ? Object.fromEntries(Object.entries(m).map(([d, I]) => [d, Vr(I)])) : m == null || ["number", "string", "boolean"].includes(typeof m) ? m : y("JSON.stringify of a shape"), ui = /* @__PURE__ */ new Map();
  function il(m) {
    const d = ue(m[1], ["thickness", "kFactor", "faceLabels"], "sheetMetal");
    if (!(m[0] instanceof at))
      return y("sheetMetal of something other than a closed profile");
    const I = j(d.kFactor);
    I >= 0 && I <= 1 || S(g("The K-factor must be between 0 (inside) and 1 (outside)."));
    const k = Mt(m[0], j(d.thickness), void 0, "sheetMetal");
    return ui.set(k.source, I), k;
  }
  function al(m, d) {
    const I = e.slice(0, s).split(`
`).length;
    if (!v(d[0]) || Object.keys(d[0]).length !== 1 || d[0].atX === void 0 && d[0].atY === void 0)
      return y("shape.bend at something other than { atX } or { atY }");
    const k = d[0].atX !== void 0 ? "x" : "y", ie = j(d[0].atX ?? d[0].atY), he = j(d[1]), be = j(d[2]);
    let x = m.source, D = !0;
    for (let A = Fn.exec(x); A; A = Fn.exec(x)) {
      const P = c[Number(A[1])];
      P.bend && (D = !1), x = P.source;
    }
    const E = [...ui].filter(([A]) => x.includes(A));
    return E.length !== 1 ? y("shape.bend of something other than one sheetMetal() blank") : (c.push({ operation: "bend", source: m.source, line: I, bend: { axis: k, at: ie, angle: he, radius: be, kFactor: E[0][1], first: D } }), c.length > 64 && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), ce(Xo(c.length - 1), m.color));
  }
  function gt(m, d) {
    ++r > ot.callDepth && S(g("kernelCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (m instanceof Er) {
        const x = new jn(m.scope);
        if (m.node.id && x.values.set(m.node.id.name, m), m.node.params.forEach((E, A) => {
          E.type === "RestElement" ? G(E.argument, d.slice(A), x) : G(E, d[A], x);
        }), m.node.body.type !== "BlockStatement")
          return J(m.node.body, x);
        const D = ne(m.node.body.body, x);
        return D instanceof ns ? D.value : void 0;
      }
      if (!(m instanceof ct))
        return y("call target");
      const I = m.path, k = m.receiver;
      if (I.startsWith("Math.")) {
        const D = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, exp: Math.exp, log: Math.log, log2: Math.log2, log10: Math.log10, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh }[I.slice(5)];
        if (!D)
          return y(I);
        if ((I === "Math.min" || I === "Math.max") && d.some((E) => E instanceof Bn)) {
          const E = d.filter((H) => !(H instanceof Bn)).map(X), A = d.filter((H) => H instanceof Bn), P = I === "Math.min", K = P ? Math.min(...E) : Math.max(...E);
          return E.length && A.every((H) => P ? H.lower >= K : H.upper <= K) ? K : new Bn(P ? Math.min(K, ...A.map((H) => H.lower)) : Math.max(K, ...A.map((H) => H.lower)), P ? Math.min(K, ...A.map((H) => H.upper)) : Math.max(K, ...A.map((H) => H.upper)));
        }
        return D(...d.map(X));
      }
      if (I.startsWith("q."))
        return Do(I.slice(2), d);
      if (I.startsWith("Query."))
        return Do(I.slice(6), d, k);
      switch (I) {
        case "JSON.stringify":
          return d.length !== 1 ? y("JSON.stringify options") : JSON.stringify(Vr(d[0]));
        case "JSON.parse": {
          if (d.length !== 1 || typeof d[0] != "string")
            return y("JSON.parse options");
          let x;
          try {
            x = JSON.parse(d[0]);
          } catch {
            return S(g("kernelCAD source threw an error"));
          }
          return W(x);
        }
        case "spring": {
          const x = ue(d[0], ["length", "coilRadius", "wireRadius", "turns", "axis", "endStyle", "pointsPerTurn"], "spring"), [D, E, A, P] = ["length", "coilRadius", "wireRadius", "turns"].map((Ge) => j(x[Ge])), K = x.axis ?? "Z", H = D / P;
          if (D > 0 && A > 0 && P > 0 && E > A || S(g("Expected a kernelCAD spring with positive sizes and a wire thinner than its coil")), x.endStyle !== void 0 && x.endStyle !== "open" || !["X", "Y", "Z"].includes(K))
            return y("spring option endStyle or axis");
          const le = Math.atan(H / (2 * Math.PI * E));
          if (H * Math.cos(le) <= 2 * A)
            return y("spring whose coils touch");
          const ae = Math.ceil(P * 3 - 1e-9), fe = P / ae, we = Math.max(2, Math.ceil(fe * 24 - 1e-9)), de = (Ge) => Math.sqrt(Ge / Math.sin(Ge)), Se = de(2 * Math.PI * fe / we), je = A * de(Math.PI / 10);
          if (ae > 400)
            return y("spring with more than 133 turns");
          const Oe = Array.from({ length: 20 }, (Ge, We) => {
            const Ee = 2 * Math.PI * We / 20, Ce = E + je * Math.cos(Ee), Je = -je * Math.sin(Ee) * Math.sin(le), Re = je * Math.sin(Ee) * Math.cos(le);
            return [Math.hypot(Ce, Je) * Se - E, Re - H * Math.atan2(Je, Ce) / (2 * Math.PI)];
          }), Le = ge(Oe, { radius: E, pitch: H, turns: fe, start: 0 }, 10), Be = Array.from({ length: ae }, (Ge, We) => We ? `move([0, 0, ${Ar(We * fe * H)}], axisRotate([0, 0, 1], ${Ar(We * fe * 360)}, ${Le}))` : Le), yt = Be.length === 1 ? Le : `union(${Be.join(", ")})`;
          return ce(K === "Z" ? yt : K === "X" ? `axisRotate([0, 1, 0], 90, ${yt})` : `axisRotate([1, 0, 0], -90, ${yt})`);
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
          return (!Number.isInteger(x) || x < 0 || x > ot.arrayItems) && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: x }, () => {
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
          if (!v(x) || typeof x.length != "number")
            return y("Array.from source");
          const D = j(x.length);
          return (D < 0 || D > ot.arrayItems) && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: D }, (E, A) => d[1] === void 0 ? void 0 : gt(d[1], [void 0, A]));
        }
        case "Object.entries":
          return v(d[0]) ? Object.entries(d[0]).map(([x, D]) => [x, D]) : y("Object.entries source");
        case "Object.keys":
          return v(d[0]) ? Object.keys(d[0]) : y("Object.keys source");
        case "Object.values":
          return v(d[0]) ? Object.values(d[0]) : y("Object.values source");
        case "meta":
          if (!v(d[0]))
            return y("meta arguments");
          h = d[0];
          return;
        case "presets":
          return;
        case "param": {
          const x = d[0];
          if (typeof x != "string")
            return y("param name");
          const D = Object.hasOwn(t, x) ? t[x] : d[1];
          if (!["number", "string", "boolean"].includes(typeof D))
            return y("param default");
          const E = v(d[2]) ? d[2] : void 0;
          return typeof D == "number" && E && (typeof E.min == "number" && D < E.min || typeof E.max == "number" && D > E.max) && S(g`kernelCAD parameter “${x}” is outside its declared range`), p[x] = D, D;
        }
        case "params": {
          if (!v(d[0]))
            return y("params declaration");
          const x = F();
          for (const [D, E] of Object.entries(d[0])) {
            const A = Object.hasOwn(t, D) ? t[D] : v(E) ? E.default : E;
            if (!["number", "string", "boolean"].includes(typeof A))
              return y("params default");
            p[D] = A, x[D] = A;
          }
          return x;
        }
        case "Promise.all":
          return d[0];
        case "Promise.resolve":
          return d[0];
        case "assembly":
          return new Sr(typeof d[0] == "string" ? d[0] : "model");
        case "box": {
          const [x, D, E] = d.slice(0, 3).map(j);
          (x === 0 || D === 0 || E === 0) && S(g("Expected nonzero kernelCAD box dimensions"));
          const A = d[4] === void 0 ? void 0 : ue(d[4], ["faceLabels"], "box").faceLabels, P = `box(${$e(Math.abs(x))}, ${$e(Math.abs(D))}, ${$e(Math.abs(E))})`, K = [x, D, E], H = d[3] === !0 ? { min: K.map((ae) => -Math.abs(ae) / 2), max: K.map((ae) => Math.abs(ae) / 2) } : { min: K.map((ae) => Math.min(0, ae)), max: K.map((ae) => Math.max(0, ae)) }, le = ce(d[3] === !0 ? P : `move(${st([x / 2, D / 2, E / 2])}, ${P})`, void 0, void 0, H);
          return l.push(Wf(H.min, H.max, le.source)), wt(le.source, A), le;
        }
        case "cylinder": {
          const x = j(d[0]), D = j(d[1]);
          (x <= 0 || D <= 0) && S(g("Expected positive kernelCAD cylinder dimensions")), v(d[2]) && y("cylinder options in the segments argument");
          const E = d[3] === void 0 ? void 0 : ue(d[3], ["faceLabels"], "cylinder").faceLabels, A = ce(`move([0, 0, ${$e(x / 2)}], cylinder(${$e(D)}, ${$e(x)}))`, void 0, void 0, { min: [-D, -D, 0], max: [D, D, x] });
          return wt(A.source, E), l.push({ origin: A.source, labels: [["top", x, 1], ["bottom", 0, -1]].map(([P, K, H]) => ({ owners: [], slot: `side:${P}`, patch: { kind: "plane", origin: [0, 0, K], normal: [0, 0, H] } })) }), A;
        }
        case "sphere": {
          const x = j(d[0]);
          return x <= 0 && S(g("Expected a positive kernelCAD sphere radius")), ce(`sphere(${$e(x)}, ${ot.defaultSegments})`);
        }
        case "torus": {
          const x = j(d[0]), D = j(d[1]);
          return (x <= D || D <= 0) && S(g("Expected a kernelCAD torus with a positive tube inside its ring")), d[2] === void 0 ? ce(`torus(${$e(x)}, ${$e(D)})`) : ce(`revolve(${_(new at([En(x, 0, D, u(d[2]))]))}, 360)`);
        }
        case "extrudePolygon": {
          const x = q(d[0]).map((E) => Y(E, 2)), D = j(d[1]);
          return Mt(new at([x]), D, d[2], "extrudePolygon");
        }
        case "extrudeRect": {
          const [x, D, E] = d.slice(0, 3).map(j);
          return Mt(new at([], void 0, `rectangle2d(${$e(x)}, ${$e(D)}, true)`), E, d[3], "extrudeRect");
        }
        case "extrudeCircle": {
          const [x, D] = d.slice(0, 2).map(j);
          return Mt(new at([], void 0, `circle2d(${$e(x)}, ${ot.defaultSegments})`), D, d[2], "extrudeCircle");
        }
        case "sheetMetal":
          return il(d);
        case "path":
          return new ts();
        case "union": {
          const x = d.flat().map(te);
          return x.length || S(g("Expected kernelCAD solid geometry")), x.length === 1 ? x[0] : gt(new ct("Shape.union", x[0]), x.slice(1));
        }
        case "dfmSpec":
        case "setCameraTarget":
        case "setCameraDistance":
        case "setRenderEnvironment":
        case "animationView":
          a.add(g`Ignored kernelCAD metadata ${I}()`);
          return;
        case "spurGear": {
          const x = ue(d[0], ["module", "teeth", "faceWidth", "bore", "backlash", "pressureAngle", "faceLabels"], "spurGear"), D = j(x.faceWidth), E = j(x.bore ?? 0), A = `spurGear2d(${$e(j(x.module))}, ${$e(j(x.teeth))}, ${$e(j(x.pressureAngle ?? 20))}, ${$e(j(x.backlash ?? 0.05 * j(x.module)))})`;
          return D > 0 || S(g("Expected a positive kernelCAD extrusion depth")), ce(`extrudeProfile(${$e(D)}, ${E > 0 ? `subtract2d(${A}, circle2d(${$e(E / 2)}, ${ot.defaultSegments}))` : A})`);
        }
        case "sketch.text": {
          if (typeof d[0] != "string" || !d[0].trim())
            return y("sketch.text content");
          const x = ue(d[1], ["size", "align", "position", "rotation"], "sketch.text"), D = j(x.size), E = x.align === void 0 ? "left" : String(x.align), [A, P] = x.position === void 0 ? [0, 0] : Y(x.position, 2);
          return (D <= 0 || !["left", "center", "right"].includes(E)) && S(g("Invalid kernelCAD text size or alignment")), a.add(g("Text is drawn in CrispCAD’s own sans font; letter shapes and widths can differ from kernelCAD’s")), new at([], void 0, `move2d(${$e(A)}, ${$e(P)}, rotate2d(${$e(j(x.rotation ?? 0))}, text2d(${JSON.stringify(d[0])}, ${$e(D)}, "sans", "${E}", "baseline", 1, 8)))`);
        }
        case "rib": {
          const x = te(d[0]), D = q(d[1]).map((K) => Y(K, 2)), E = ue(d[2], ["thickness", "height", "startZ"], "rib"), A = j(E.startZ ?? 0);
          (D.length < 2 || !(j(E.thickness) > 0 && j(E.height) > 0)) && S(g("Invalid kernelCAD rib"));
          const P = qf(D, j(E.thickness));
          return P ? gt(new ct("Shape.union", x), [ce(`move(${st([0, 0, A])}, extrudeProfile(${$e(j(E.height))}, ${_(new at([P]))}))`)]) : y("rib with a bend too sharp to mitre");
        }
        // helix(): the rail points as the source builds them, remembered as a helix for sweep(rail, {spine:'helix'}).
        case "helix": {
          const x = ue(d[0], ["radius", "pitch", "turns", "axis", "pointsPerTurn", "startAngle"], "helix"), D = j(x.radius), E = j(x.pitch), A = j(x.turns), P = x.pointsPerTurn === void 0 ? 32 : j(x.pointsPerTurn), K = x.startAngle === void 0 ? 0 : j(x.startAngle), H = x.axis === void 0 ? "Z" : String(x.axis);
          if (D > 0 && E > 0 && A > 0 && P >= 1 || S(g("Expected a kernelCAD helix with positive radius, pitch and turns")), H !== "Z")
            return y("helix axis other than Z");
          const le = Math.round(A * P) + 1;
          if (le > 4096)
            return y("helix with more than 4,096 rail points");
          const ae = Array.from({ length: le }, (fe, we) => {
            const de = 2 * Math.PI * we / P + K;
            return [D * Math.cos(de), D * Math.sin(de), E * we / P];
          });
          return me.set(ae, { radius: D, pitch: E, turns: A, start: K }), ae;
        }
        case "extrudeRoundedRect": {
          const [x, D, E, A] = d.slice(0, 4).map(j), P = ue(d[4], ["axis", "twistAngle", "faceLabels"], "extrudeRoundedRect"), K = P.axis === void 0 ? "z" : P.axis;
          if (P.twistAngle !== void 0 && j(P.twistAngle) !== 0 && y("extrudeRoundedRect twistAngle"), K !== "x" && K !== "y" && K !== "z")
            return y(`extrudeRoundedRect axis ${String(K)}`);
          (x <= 0 || D <= 0 || A <= 0 || E < 0) && S(g("Invalid kernelCAD rounded rectangle"));
          const H = Math.min(E, Math.min(x, D) / 2 * 0.9999), le = H === 0 ? `extrudeProfile(${$e(A)}, rectangle2d(${$e(x)}, ${$e(D)}, true))` : `extrudeProfile(${$e(A)}, offset2d(${$e(H)}, 1, ${ot.defaultSegments}, rectangle2d(${$e(x - 2 * H)}, ${$e(D - 2 * H)}, true)))`;
          return ce(K === "z" ? le : K === "x" ? `axisRotate([1, 1, 1], 120, ${le})` : `axisRotate([1, 0, 0], -90, ${le})`);
        }
        // Mask prisms: a polygon extruded by the span between two bounds, then turned onto its view.
        case "prismSide":
        case "prismSideY":
        case "prismFront":
        case "prismPlan": {
          const x = q(d[0]).map((H) => Y(H, 2));
          x.length < 3 && S(g("kernelCAD path needs at least three points"));
          const D = I === "prismSide" ? d[1] === void 0 ? 1200 : j(d[1]) : 0, [E, A] = I === "prismSide" ? [-D, D] : [j(d[1]), j(d[2])];
          A - E > 0 || S(g("Expected a positive kernelCAD extrusion depth"));
          const P = ce(`extrudeProfile(${$e(A - E)}, ${_(new at([x]))})`);
          if (I === "prismPlan")
            return ce(`move(${st([0, 0, E])}, ${P.source})`);
          const K = pe(P, [1, 0, 0], 90);
          return ce(I === "prismFront" ? `move(${st([E, 0, 0])}, ${pe(K, [0, 0, 1], 90).source})` : `move(${st([0, A, 0])}, ${K.source})`);
        }
        case "filletPolygon": {
          const x = q(d[0]).map((P) => Y(P, 2)), D = j(d[1]), E = ue(d[2], ["segments"], "filletPolygon"), A = E.segments === void 0 ? 8 : Math.max(1, Math.min(64, Math.round(j(E.segments))));
          return D < 0 && S(g("Invalid kernelCAD fillet radius")), Me(x, D, A);
        }
      }
      if (k instanceof ts) {
        const x = k.contours, D = () => {
          const E = x.at(-1);
          return E?.length || S(g("kernelCAD path needs moveTo first")), k.starts.at(-1).push(E.length - 1), E;
        };
        switch (I) {
          case "PathBuilder.moveTo":
            return x.push([[j(d[0]), j(d[1])]]), k.starts.push([]), k.tangent = void 0, k;
          case "PathBuilder.lineTo": {
            const E = D(), A = E.at(-1), P = [j(d[0]), j(d[1])];
            return Math.hypot(P[0] - A[0], P[1] - A[1]) > 1e-12 && (k.tangent = [P[0] - A[0], P[1] - A[1]]), E.push(P), k;
          }
          case "PathBuilder.threePointsArc": {
            const E = D(), A = E.at(-1), P = [j(d[0]), j(d[1])], K = [j(d[2]), j(d[3])];
            E.push(...De(A, P, K));
            const H = [P[0] - A[0], P[1] - A[1]], le = [K[0] - A[0], K[1] - A[1]], ae = [P[0] - K[0], P[1] - K[1]], fe = Math.atan2(le[0] * ae[1] - le[1] * ae[0], le[0] * ae[0] + le[1] * ae[1]), we = Math.cos(fe), de = Math.sin(fe);
            return k.tangent = [H[0] * we - H[1] * de, H[0] * de + H[1] * we], k;
          }
          case "PathBuilder.spline":
          case "PathBuilder.nurbsSegment":
          case "PathBuilder.smoothSpline": {
            const E = D(), A = E.at(-1), P = I.slice(12), K = (ae) => ae === void 0 ? void 0 : Y(ae, 2);
            let H, le;
            if (P === "smoothSpline") {
              const ae = ue(d[2], ["startTangent", "endTangent"], P), fe = [j(d[0]), j(d[1])], we = Math.hypot(fe[0] - A[0], fe[1] - A[1]) / 4, de = (Oe) => {
                const Le = Math.hypot(Oe[0], Oe[1]);
                return Le > 1e-9 ? Oe.map((Be) => Be / Le) : S(g("Transform axis must be nonzero"));
              }, Se = de(K(ae.startTangent) ?? k.tangent ?? [1, 0]), je = de(K(ae.endTangent) ?? [1, 0]);
              we < 1e-9 && S(g("A kernelCAD arc needs two different end points")), H = fd(A, [A[0] + Se[0] * we, A[1] + Se[1] * we], [fe[0] - je[0] * we, fe[1] - je[1] * we], fe), le = je;
            } else {
              const ae = q(d[0]).map((de) => Y(de, 2)), fe = ue(d[1], P === "spline" ? ["startTangent", "endTangent", "tension"] : ["degree", "weights", "knots"], `path.${P}`);
              (!ae.length || Math.hypot(ae[0][0] - A[0], ae[0][1] - A[1]) > 1e-6) && S(g("A kernelCAD spline must start where the path is")), ae.length > 512 && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit");
              const we = (de) => de === void 0 ? void 0 : q(de).map(j);
              H = P === "spline" ? ld(ae, K(fe.startTangent), K(fe.endTangent)) : ud(ae, fe.degree === void 0 ? 3 : j(fe.degree), we(fe.weights), we(fe.knots));
            }
            return H ? (E.push(...dd(H)), k.tangent = le, k) : y(`path.${P} with these points`);
          }
          case "PathBuilder.sagittaArc":
          case "PathBuilder.bulgeArc":
          case "PathBuilder.radiusArc":
          case "PathBuilder.tangentArc":
          case "PathBuilder.bezierTo":
          case "PathBuilder.quadraticTo":
          case "PathBuilder.ellipseArc": {
            const E = D(), A = E.at(-1), P = I.slice(12);
            let K;
            if (P === "bezierTo" || P === "quadraticTo")
              K = Ff([A, ...d.slice(0, P === "bezierTo" ? 3 : 2).map((H) => Y(H, 2))]);
            else {
              const H = [j(d[0]), j(d[1])];
              if (Math.hypot(H[0] - A[0], H[1] - A[1]) < 1e-9 && S(g("A kernelCAD arc needs two different end points")), P === "tangentArc")
                k.tangent || S(g("kernelCAD tangentArc needs a segment before it")), K = Lf(A, H, k.tangent);
              else if (P === "ellipseArc") {
                const le = ue(d[4], ["rotationDeg", "largeArc", "clockwise"], "ellipseArc"), ae = j(d[2]), fe = j(d[3]);
                (ae <= 0 || fe <= 0) && S(g("Expected positive kernelCAD ellipse radii")), K = zf(A, H, ae, fe, j(le.rotationDeg ?? 0), le.largeArc === !0, le.clockwise === !0);
              } else
                K = P === "sagittaArc" ? Hs(A, H, j(d[2])) : P === "bulgeArc" ? Pf(A, H, j(d[2])) : Rf(A, H, j(d[2]));
              if (!K)
                return S(g("The radius of a kernelCAD radiusArc is smaller than half its chord"));
            }
            return E.push(...K.points), k.tangent = K.tangent, k;
          }
          case "PathBuilder.ellipse": {
            const [E, A, P, K] = d.slice(0, 4).map(j), H = ue(d[4], ["rotationDeg"], "ellipse");
            return (P <= 0 || K <= 0) && S(g("Expected positive kernelCAD ellipse radii")), new at([Bf(E, A, P, K, j(H.rotationDeg ?? 0), ot.defaultSegments)]);
          }
          case "PathBuilder.slot": {
            const E = ue(d[2], ["width", "centerDistance", "length", "angleDeg"], "slot"), A = j(E.width);
            E.length === void 0 == (E.centerDistance === void 0) && S(g("A kernelCAD slot takes either centerDistance or length"));
            const P = E.length === void 0 ? j(E.centerDistance) : j(E.length) - A;
            return A > 0 && P > 0 || S(g("Expected a kernelCAD slot longer than it is wide")), new at([Uf(j(d[0]), j(d[1]), A, P, j(E.angleDeg ?? 0))]);
          }
          case "PathBuilder.label": {
            const E = x.at(-1), A = k.starts.at(-1)?.at(-1), P = A === void 0 ? void 0 : E?.[A], K = E?.at(-1);
            return typeof d[0] == "string" && P && K && k.labels.push({ name: d[0], from: [...P], to: [...K] }), k;
          }
          case "PathBuilder.close": {
            const E = x.map((A, P) => {
              const K = A.slice(), H = k.starts[P].slice();
              return K.length > 1 && Math.hypot(K[0][0] - K.at(-1)[0], K[0][1] - K.at(-1)[1]) < 1e-9 ? K.pop() : H.push(K.length - 1), K.length < 3 && S(g("kernelCAD path needs at least three points")), H.length < K.length && U.set(K, H), K;
            });
            return E.length || S(g("kernelCAD path needs moveTo first")), new at(E, void 0, void 0, [...k.labels]);
          }
          case "PathBuilder.circle": {
            const [E, A, P] = d.slice(0, 3).map(j);
            return P <= 0 && S(g("Expected a positive kernelCAD circle radius")), new at([En(E, A, P, u(d[3]))], d[3] === void 0 ? { cx: E, cy: A, r: P } : void 0);
          }
        }
        return y(I.replace("PathBuilder.", "path."));
      }
      if (k instanceof at) {
        switch (I) {
          // A sweep along an exact helix is a screw motion of the section (the source places it, then turns it
          // about Z while it rises pitch per turn). A transverse section (in XY, origin on the axis) is a twisted
          // extrusion; an axial one (x radial from the helix start point, y along the axis) is written as the
          // swept polyhedron, in pieces within the polyhedron limits.
          case "Sketch.sweep": {
            const x = ue(d[1], ["spine", "section", "bendRadius", "transitionMode", "frenet", "faceLabels"], "sweep"), D = Array.isArray(d[0]) ? me.get(d[0]) : void 0;
            if (x.spine !== "helix" || !D)
              return Fe(k, d[0], x);
            const E = x.section === void 0 ? "axial" : String(x.section), A = D.pitch * D.turns, P = D.start * 180 / Math.PI;
            if (E === "transverse")
              return ce(`axisRotate([0, 0, 1], ${$e(P)}, extrudeProfile(${$e(A)}, ${_(k)}, ${$e(360 * D.turns)}, ${Math.min(4096, Math.max(1, Math.ceil(D.turns * 360)))}))`);
            E !== "axial" && S(g("Expected a kernelCAD sweep section of axial or transverse"));
            const K = k.ring ? [En(0, 0, k.ring.outer, 10), En(0, 0, k.ring.inner, 10)] : k.circle ? [En(k.circle.cx, k.circle.cy, k.circle.r, 12)] : k.expression ? [] : k.contours;
            return !K.length || K.some((H) => H.length < 3 || H.length > 64) ? y("axial helix sweep of a profile with over 64 points or boolean expression") : ce(xe(K, D));
          }
          case "Sketch.extrude":
            return Mt(k, j(d[0]), d[1], "extrude");
          case "Sketch.translate": {
            const x = j(d[0]), D = j(d[1]);
            return Ye(k, (E) => [E[0] + x, E[1] + D], (E) => `move2d(${$e(x)}, ${$e(D)}, ${E})`, (E) => ({ ...E, cx: E.cx + x, cy: E.cy + D }));
          }
          case "Sketch.rotate": {
            const x = j(d[0]), [D, E] = d[1] === void 0 ? [0, 0] : Y(d[1], 2), A = Math.cos(x * Math.PI / 180), P = Math.sin(x * Math.PI / 180), K = (H, le) => [D + (H - D) * A - (le - E) * P, E + (H - D) * P + (le - E) * A];
            return Ye(k, (H) => K(H[0], H[1]), (H) => `move2d(${$e(D)}, ${$e(E)}, rotate2d(${$e(x)}, move2d(${$e(-D)}, ${$e(-E)}, ${H})))`, (H) => {
              const [le, ae] = K(H.cx, H.cy);
              return { ...H, cx: le, cy: ae };
            });
          }
          case "Sketch.scale": {
            const x = j(d[0]), [D, E] = d[1] === void 0 ? [0, 0] : Y(d[1], 2);
            return x <= 0 && S(g("Expected a positive kernelCAD scale")), Ye(k, (A) => [D + (A[0] - D) * x, E + (A[1] - E) * x], (A) => `move2d(${$e(D * (1 - x))}, ${$e(E * (1 - x))}, scale2d(${$e(x)}, ${$e(x)}, ${A}))`, (A) => ({ cx: D + (A.cx - D) * x, cy: E + (A.cy - E) * x, r: A.r * x }));
          }
          case "Sketch.reflect": {
            const x = typeof d[0] == "string" ? { axis: d[0], offset: 0 } : v(d[0]) ? d[0] : F(), D = x.axis, E = j(x.offset ?? 0);
            if (D !== "x" && D !== "y")
              return y("sketch.reflect axis");
            const A = D === "y";
            return Ye(k, (P) => A ? [2 * E - P[0], P[1]] : [P[0], 2 * E - P[1]], (P) => `move2d(${A ? $e(2 * E) : 0}, ${A ? 0 : $e(2 * E)}, scale2d(${A ? -1 : 1}, ${A ? 1 : -1}, ${P}))`, (P) => A ? { ...P, cx: 2 * E - P.cx } : { ...P, cy: 2 * E - P.cy });
          }
          case "Sketch.offset": {
            const x = j(d[0]), D = ue(d[1], ["corners"], "offset"), E = D.corners === void 0 ? "round" : D.corners;
            if (E !== "round" && E !== "sharp")
              return y("offset corners");
            if (x === 0)
              return k;
            if (k.circle) {
              k.circle.r + x <= 0 && S(g("The kernelCAD offset leaves nothing of the profile"));
              const A = { ...k.circle, r: k.circle.r + x };
              return new at([En(A.cx, A.cy, A.r, ot.defaultSegments)], A);
            }
            return new at([], void 0, `offset2d(${$e(x)}, ${E === "round" ? 1 : 0}, ${ot.defaultSegments}, ${_(k)})`);
          }
          case "Sketch.union":
          case "Sketch.subtract":
          case "Sketch.intersect": {
            const x = d.flat();
            if (!x.length || !x.every((K) => K instanceof at))
              return y(`${I.slice(7)} of something other than sketches`);
            const D = (K) => K.circle && Math.hypot(K.circle.cx, K.circle.cy) < 1e-9 ? K.circle.r : 0, [E, A] = [k, x[0]].map(D), P = I === "Sketch.subtract" && x.length === 1 && A > 0 && E > A ? { outer: E, inner: A } : void 0;
            return new at([], void 0, `${I.slice(7)}2d(${[k, ...x].map(_).join(", ")})`, [], P);
          }
          case "Sketch.revolve": {
            const x = ue(d[0], ["angleDeg", "symmetric", "axis", "faceLabels"], "revolve"), D = x.angleDeg === void 0 ? 360 : j(x.angleDeg), E = `revolve(${_(k)}, ${$e(D)}, ${ot.defaultSegments})`;
            if (x.axis !== void 0) {
              const A = ue(x.axis, ["through", "direction"], "revolve axis"), [P, K] = Y(A.through ?? [0, 0], 2), H = Y(A.direction, 2), le = Math.hypot(H[0], H[1]);
              if (D !== 360 || le < 1e-12)
                return y("part turn about a given axis");
              const [ae, fe] = [H[0] / le, H[1] / le];
              if (k.expression || !k.contours.length)
                return y("revolve of a combined profile about a given axis");
              const we = k.contours.flat().map(([Se, je]) => (Se - P) * fe - (je - K) * ae), de = Math.min(...we) < -1e-9 ? -1 : 1;
              return de < 0 && Math.max(...we) > 1e-9 ? y("revolve of a profile that crosses its axis") : ce(`affine([${[de * fe, 0, ae, P, -de * ae, 0, fe, K, 0, -de, 0, 0].map($e).join(", ")}], revolve(affine2d(${[de * fe, -de * ae, -de * (P * fe - K * ae), ae, fe, -(P * ae + K * fe)].map($e).join(", ")}, ${_(k)}), 360, ${ot.defaultSegments}))`);
            }
            return ce(x.symmetric === !0 && D !== 360 ? `axisRotate([0, 0, 1], ${$e(-D / 2)}, ${E})` : E);
          }
          case "Sketch.loft": {
            const x = Array.isArray(d[0]) ? d[0] : [d[0]], D = ue(d[1], ["spacing", "planes", "ruled", "startPoint", "endPoint", "twistCenter"], "loft"), E = D.spacing === void 0 ? 10 : j(D.spacing), A = [k, ...x];
            if (A.length === 2 && D.planes === void 0 && D.startPoint === void 0 && D.endPoint === void 0 && A.every((Ee) => Ee instanceof at && Ee.ring)) {
              const [Ee, Ce] = A.map((Re) => Re.ring), Je = (Re, Ke) => `frustum(${$e(Re)}, ${$e(Ke)}, ${$e(E)})`;
              return ce(`move([0, 0, ${$e(E / 2)}], subtract(${Je(Ee.outer, Ce.outer)}, ${Je(Ee.inner, Ce.inner)}))`);
            }
            if (!A.every((Ee) => Ee instanceof at && Ee.contours.length === 1))
              return y("loft sections");
            let P = A.map(() => 0);
            const K = D.twistCenter === void 0 ? [0, 0] : Y(D.twistCenter, 2), H = ([Ee, Ce], Je) => {
              if (!Je)
                return [Ee, Ce];
              const Re = Je * Math.PI / 180, Ke = Math.cos(Re), ft = Math.sin(Re), Rt = Ee - K[0], Cn = Ce - K[1];
              return [K[0] + Rt * Ke - Cn * ft, K[1] + Rt * ft + Cn * Ke];
            };
            let le = "XY", ae = A.map((Ee, Ce) => [0, 0, Ce * E]);
            if (D.planes !== void 0) {
              const Ee = q(D.planes).map((Ce) => !v(Ce) || !["XY", "YZ", "XZ"].includes(Ce.plane) || Object.keys(Ce).some((Je) => !["plane", "origin", "rotationDeg"].includes(Je)) ? y("loft plane options") : { plane: Ce.plane, origin: Ce.origin === void 0 ? [0, 0, 0] : Y(Ce.origin), turn: Ce.rotationDeg === void 0 ? 0 : j(Ce.rotationDeg) });
              if (Ee.length === A.length ? P = Ee.map((Ce) => Ce.turn) : Ee.length === A.length - 1 && (P = [0, ...Ee.map((Ce) => Ce.turn)]), new Set(Ee.map((Ce) => Ce.plane)).size > 1)
                return y("loft through planes of different orientations");
              if (le = Ee[0]?.plane ?? "XY", Ee.length === A.length)
                ae = Ee.map((Ce) => Ce.origin);
              else if (Ee.length === A.length - 1)
                ae = [[0, 0, 0], ...Ee.map((Ce) => Ce.origin)];
              else
                return y("loft plane count");
            }
            const fe = (Ee, Ce, [Je, Re, Ke]) => le === "XY" ? [Ee + Je, Ce + Re, Ke] : le === "YZ" ? [Ee + Re, Ce + Ke, Je] : [Ee + Je, Ce + Ke, -Re], we = (Ee) => le === "XY" ? Ee : le === "YZ" ? `axisRotate([1, 1, 1], 120, ${Ee})` : `axisRotate([1, 0, 0], 90, ${Ee})`;
            let de = A.map((Ee, Ce) => Ee.contours[0].map((Je) => {
              const [Re, Ke] = H(Je, P[Ce]);
              return fe(Re, Ke, ae[Ce]);
            }));
            const Se = A.map((Ee) => U.get(Ee.contours[0]));
            let je = !1;
            const Oe = A.map((Ee) => !!Ee.circle);
            if (Se.some(Boolean) || Oe.some(Boolean) && !Oe.every(Boolean)) {
              const Ee = de.map((Ce, Je) => Oe[Je] ? [0] : Se[Je] ?? Ce.map((Re, Ke) => Ke));
              if (Ee.every((Ce) => Ce.length === Ee[0].length))
                Ee[0].length > 1 && (de = ve(de, Ee), je = !0);
              else {
                const Ce = Ie(de, Ee);
                Ce && (de = ve(Ce.rings, Ce.starts, Ce.at, de.map((Je) => Je.length)), je = !0);
              }
            }
            const Le = D.ruled !== !0 && A.length > 2, Be = de.map((Ee) => Ee[0][2]), yt = Be.every((Ee, Ce) => Ce === 0 || Ee > Be[Ce - 1]) || Be.every((Ee, Ce) => Ce === 0 || Ee < Be[Ce - 1]);
            if (D.startPoint !== void 0 || D.endPoint !== void 0 || !yt) {
              if (Le)
                return y("smooth loft with point ends or sections out of order");
              const Ee = [D.startPoint, D.endPoint].map((Ce) => {
                if (Ce === void 0)
                  return;
                const [Je, Re, Ke] = Y(Ce);
                return le === "XY" ? [Je, Re, Ke] : le === "YZ" ? [Re, Ke, Je] : [Je, Ke, -Re];
              });
              return ce(we(Ne(de, Ee[0], Ee[1])));
            }
            if (je)
              return ce(we(`${Le ? "smoothLoft" : "loft"}([${de.map((Ee) => `[${Ee.map((Ce) => st(Ce)).join(", ")}]`).join(", ")}])`));
            if (new Set(de.map((Ee) => Ee.length)).size !== 1) {
              const Ee = ya(de);
              return Ee ? (de = Ee.map((Ce) => Ce.map((Je) => [...Je])), ce(we(`${Le ? "smoothLoft" : "loft"}([${de.map((Ce) => `[${Ce.map((Je) => st(Je)).join(", ")}]`).join(", ")}])`))) : y("loft sections with different point counts that the polar rule cannot match");
            }
            const Ge = de.map((Ee) => Ee.map((Ce) => Ce.map((Je) => Number($e(Je))))), We = JSON.stringify(Yi(de)) !== JSON.stringify(Yi(Ge));
            return ce(we(`${Le ? "smoothLoft" : "loft"}([${de.map((Ee) => `[${Ee.map((Ce) => We ? `[${Ce.map(Ar).join(", ")}]` : st(Ce)).join(", ")}]`).join(", ")}], {pairing: "closest"})`));
          }
        }
        return y(I.replace("Sketch.", "sketch."));
      }
      if (k instanceof yn) {
        switch (I) {
          case "Shape.translate": {
            const x = Array.isArray(d[0]) ? Y(d[0]) : [0, 1, 2].map((D) => j(d[D] ?? 0));
            return ce(`move(${st(x)}, ${k.source})`, k.color, void 0, k.frame && { min: k.frame.min.map((D, E) => D + x[E]), max: k.frame.max.map((D, E) => D + x[E]) });
          }
          case "Shape.rotate":
            return pe(k, Y(d[0]), se(d[1]), d[2]);
          case "Shape.rotateX":
            return pe(k, [1, 0, 0], se(d[0]), d[1]);
          case "Shape.rotateY":
            return pe(k, [0, 1, 0], se(d[0]), d[1]);
          case "Shape.rotateZ":
            return pe(k, [0, 0, 1], se(d[0]), d[1]);
          case "Shape.alongAxis": {
            const x = Y(d[0]), D = Math.hypot(...x);
            D < 1e-12 && S(g("Transform axis must be nonzero"));
            const [E, A, P] = x.map((K) => K / D);
            return P > 1 - 1e-12 ? k : P < -1 + 1e-12 ? pe(k, [1, 0, 0], 180) : pe(k, [-A, E, 0], Math.acos(P) * 180 / Math.PI);
          }
          case "Shape.scale": {
            const x = Array.isArray(d[0]) ? Y(d[0]) : d.length >= 3 ? d.slice(0, 3).map(j) : Array(3).fill(j(d[0]));
            return x.every((D) => D === 1) ? k : ce(`scale(${st(x)}, ${k.source})`, k.color);
          }
          case "Shape.color":
            return typeof d[0] != "string" ? y("color value") : ce(k.source, d[0], k.op, k.frame);
          case "Shape.union":
          case "Shape.subtract":
          case "Shape.intersect": {
            const x = d.flat().map(te);
            if (!x.length)
              return k;
            const D = I.slice(6);
            if (D === "intersect")
              return ce(`intersect(${[k, ...x].map((K) => K.source).join(", ")})`, k.color);
            const E = k.op?.kind === D ? k.op.items : [k.source], A = x.flatMap((K) => D === "union" && K.op?.kind === "union" ? K.op.items : [K.source]), P = [...E, ...A];
            return ce(`${D}(${P.join(", ")})`, k.color, { kind: D, items: P });
          }
          case "Shape.hole":
          case "Shape.holes":
          case "Shape.threadedHole": {
            const x = I.slice(6), D = Sn(k, d[0]), E = ["diameter", "depth", "name", "counterbore", "countersink", "drillPoint", "thread", "upToFace", "enabled"], A = ue(d[1], I === "Shape.hole" ? ["u", "v", "at", ...E] : I === "Shape.holes" ? ["positions", ...E] : ["u", "v", "spec", "depth", "name", "modeled"], x), P = x === "holes" ? "holes" : "hole", K = [`${P}${++$[P]}`, ...typeof A.name == "string" ? [A.name] : []];
            if (A.enabled === !1)
              return k;
            if (A.enabled !== void 0 && A.enabled !== !0)
              return y(`${x} option enabled`);
            const H = I === "Shape.holes" ? q(A.positions).map((Re) => v(Re) ? [j(Re.u ?? 0), j(Re.v ?? 0)] : y("holes position")) : [[j(A.u ?? 0), j(A.v ?? 0)]];
            let le;
            if (I === "Shape.threadedHole" || A.thread !== void 0 && A.thread !== !1) {
              const Re = I === "Shape.threadedHole" ? /^M(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?$/.exec(String(A.spec)) : null, Ke = v(A.thread) ? A.thread : F();
              if (I === "Shape.threadedHole" && !Re)
                return y(`thread ${String(A.spec)}`);
              if (A.modeled === !0 || Ke.modeled === !0)
                return y("modelled thread in a hole");
              le = Re ? Number(Re[1]) : j(A.diameter);
              const ft = Au[`M${le}`]?.pitch, Rt = Re?.[2] ? Number(Re[2]) : Ke.pitch === void 0 ? ft : j(Ke.pitch);
              if (!Rt)
                return y(`thread pitch of M${le}`);
              le -= 1.0825 * Rt, a.add(g("Tapped holes are drilled to the thread’s minor diameter; the thread itself is not modelled"));
            } else
              le = j(A.diameter);
            le > 0 || S(g("Expected a positive kernelCAD hole diameter"));
            const ae = A.upToFace === void 0 && (A.depth === void 0 || A.depth === "through"), fe = ae || A.upToFace !== void 0 ? void 0 : j(A.depth);
            fe !== void 0 && !(fe > 0) && S(g("Expected a positive kernelCAD hole depth"));
            const we = { diameter: le };
            if (A.counterbore !== void 0) {
              const Re = ue(A.counterbore, ["diameter", "depth"], "counterbore"), Ke = j(Re.diameter), ft = j(Re.depth);
              Ke > le && ft > 0 || S(g("A kernelCAD counterbore must be wider than its hole")), we.counterbore = { diameter: Ke, depth: ft };
            }
            if (A.countersink !== void 0) {
              const Re = ue(A.countersink, ["diameter", "angleDeg"], "countersink"), Ke = j(Re.diameter), ft = Math.tan(j(Re.angleDeg ?? 90) * Math.PI / 360);
              Ke > le && ft > 0 || S(g("A kernelCAD countersink must be wider than its hole")), we.countersink = { diameter: Ke, slope: ft };
            }
            if (A.drillPoint !== void 0 && A.drillPoint !== !1) {
              fe === void 0 && S(g("A kernelCAD drill point needs a numeric depth"));
              const Re = A.drillPoint === !0 ? F() : ue(A.drillPoint, ["angleDeg"], "drillPoint");
              we.tip = le / 2 / Math.tan(j(Re.angleDeg ?? 118) * Math.PI / 360);
            }
            if (en(k, x, d[0], !!D && A.at === void 0 && A.upToFace === void 0)) {
              const Re = A.at === void 0 ? void 0 : v(A.at) ? (() => {
                const Ke = ue(A.at, ["angleDeg", "z"], "hole at");
                return { angle: j(Ke.angleDeg), z: j(Ke.z) };
              })() : Y(A.at);
              return li(k, { face: Ut(d[0], x), owners: K, hole: we, ...Re ? { at: Re } : { positions: H }, ...fe !== void 0 ? { depth: fe } : {}, ...A.upToFace === void 0 ? {} : { upTo: Ut(A.upToFace, x) } });
            }
            const { frame: de, n: Se, sign: je, ua: Oe, va: Le } = D, Be = de.max[Se] - de.min[Se], yt = fe ?? Be, Ge = Math.min(yt, Be), We = Xf(we, Ge, 1, yt >= Be ? 1 : 0), Ee = [0, 0, 0];
            Ee[Se] = -je;
            const Ce = H.flatMap(([Re, Ke]) => {
              const ft = [0, 0, 0];
              ft[Oe] = (de.min[Oe] + de.max[Oe]) / 2 + Re, ft[Le] = (de.min[Le] + de.max[Le]) / 2 + Ke, ft[Se] = je > 0 ? de.max[Se] : de.min[Se], (ft[Oe] < de.min[Oe] || ft[Oe] > de.max[Oe] || ft[Le] < de.min[Le] || ft[Le] > de.max[Le]) && S(g("kernelCAD hole centre lies off its face"));
              const Rt = We.map((Cn) => `move(${st(ft)}, ${Ur(Se, je, Cn)})`);
              return l.push({ origin: Rt[0], labels: Zf(we, K, ft, Ee, Ge, yt >= Be) }), Rt;
            }), Je = [...k.op?.kind === "subtract" ? k.op.items : [k.source], ...Ce];
            return ce(`subtract(${Je.join(", ")})`, k.color, { kind: "subtract", items: Je }, de);
          }
          case "Shape.cutout":
          case "Shape.pad": {
            const x = I === "Shape.pad", D = I.slice(6), E = d[0], A = ue(d[1], ["face", "depth", "name", "enabled", "upToFace"], D);
            if (!(E instanceof at))
              return y(`${D} of something other than a closed profile`);
            const P = x ? [] : [`cutout${++$.cutout}`, ...typeof A.name == "string" ? [A.name] : []];
            if (A.enabled === !1)
              return k;
            if (A.enabled !== void 0 && A.enabled !== !0)
              return y(`${D} option enabled`);
            const K = Sn(k, A.face), H = !x && A.upToFace === void 0 && (A.depth === void 0 || A.depth === "through"), le = H || A.upToFace !== void 0 ? void 0 : j(A.depth);
            if (le !== void 0 && !(le > 0) && S(g("Expected a positive kernelCAD hole depth")), en(k, D, A.face, !!K && A.upToFace === void 0))
              return li(k, { face: Ut(A.face, D), owners: P, profile: _(E), outlines: E.expression ? [] : E.contours, ...x ? { pad: x } : {}, ...le !== void 0 ? { depth: le } : {}, ...A.upToFace === void 0 ? {} : { upTo: Ut(A.upToFace, D) } });
            const { frame: ae, n: fe, sign: we, ua: de, va: Se } = K, je = ae.max[fe] - ae.min[fe], Oe = le ?? je + 1, Le = [0, 0, 0];
            Le[de] = (ae.min[de] + ae.max[de]) / 2, Le[Se] = (ae.min[Se] + ae.max[Se]) / 2, Le[fe] = we > 0 ? ae.max[fe] : ae.min[fe];
            const Be = `extrudeProfile(${$e(Oe + (x ? 0.01 : 1))}, ${_(E)})`, yt = `move(${st(Le)}, ${Ur(fe, we, `move(${st([0, 0, x ? -0.01 : -Oe])}, ${Be})`)})`;
            if (x)
              return ce(`union(${[...k.op?.kind === "union" ? k.op.items : [k.source], yt].join(", ")})`, k.color);
            const Ge = [0, 0, 0];
            Ge[fe] = we;
            const { u: We } = Qf(Ge), Ee = [Ge[1] * We[2] - Ge[2] * We[1], Ge[2] * We[0] - Ge[0] * We[2], Ge[0] * We[1] - Ge[1] * We[0]];
            E.expression || l.push({ origin: yt, labels: Hf(P, E.contours, Le, We, Ee, Ge.map((Je) => -Je), Math.min(Oe, je), Oe >= je) });
            const Ce = [...k.op?.kind === "subtract" ? k.op.items : [k.source], yt];
            return ce(`subtract(${Ce.join(", ")})`, k.color, { kind: "subtract", items: Ce }, ae);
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
            const x = v(d[1]) ? d[1] : F();
            return a.add(g`Ignored kernelCAD metadata ${I.slice(6)}()`), typeof x.color == "string" ? ce(k.source, x.color, k.op, k.frame) : k;
          }
          case "Shape.mirror":
            return ce(`union(${k.source}, ${_e(k, He(d[0], "mirror"))})`, k.color);
          case "Shape.reflect":
            return ce(_e(k, He(d[0], "reflect")), k.color);
          case "Shape.patternLinear":
          case "Shape.patternGrid":
          case "Shape.patternCircular": {
            const x = [], D = (P) => x.push(P.every((K) => K === 0) ? k.source : `move(${st(P)}, ${k.source})`), E = (P) => {
              const K = j(P);
              return (!Number.isInteger(K) || K < 1) && S(g("Expected a whole kernelCAD pattern count")), K;
            }, A = (P) => {
              const K = ue(P, ["count", "direction", "spacing"], "pattern"), H = Y(K.direction), le = j(K.spacing);
              return { n: E(K.count), step: H.map((ae) => ae * le) };
            };
            if (I === "Shape.patternLinear") {
              const { n: P, step: K } = A(d[0]);
              for (let H = 0; H < P; H++)
                D(K.map((le) => le * H));
            } else if (I === "Shape.patternGrid") {
              const P = ue(d[0], ["x", "y"], "patternGrid"), K = A(P.x), H = A(P.y);
              for (let le = 0; le < K.n; le++)
                for (let ae = 0; ae < H.n; ae++)
                  D(K.step.map((fe, we) => fe * le + H.step[we] * ae));
            } else {
              const P = ue(d[0], ["count", "axis", "angleDeg", "pivot"], "patternCircular"), K = E(P.count), H = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], "-X": [-1, 0, 0], "-Y": [0, -1, 0], "-Z": [0, 0, -1] }, le = typeof P.axis == "string" ? H[P.axis] ?? y("pattern axis") : Y(P.axis), ae = j(P.angleDeg ?? 360);
              for (let fe = 0; fe < K; fe++)
                x.push(fe ? pe(k, le, ae / K * fe, P.pivot).source : k.source);
            }
            return x.length === 1 ? k : ce(`union(${x.join(", ")})`, k.color, { kind: "union", items: x });
          }
          // The half space of a plane as a block far larger than any part within the CAD Script limits.
          case "Shape.splitByPlane": {
            const x = Y(d[0]), D = Math.hypot(...x), E = j(d[1]);
            D < 1e-12 && S(g("Transform axis must be nonzero"));
            const A = x.map((le) => le / D), P = 2e4, K = ce(`move([0, 0, ${P / 2}], box(${P}, ${P}, ${P}))`), H = `move(${st(A.map((le) => le * E / D))}, ${gt(new ct("Shape.alongAxis", K), [A]).source})`;
            return [ce(`intersect(${k.source}, ${H})`, k.color), ce(`subtract(${k.source}, ${H})`, k.color)];
          }
          case "Shape.split": {
            const x = te(d[0]), D = ue(d[1], ["keep"], "split");
            return D.keep === "intersection" ? ce(`intersect(${k.source}, ${x.source})`, k.color) : D.keep === "a_only" ? ce(`subtract(${k.source}, ${x.source})`, k.color) : D.keep === "b_only" ? ce(`subtract(${x.source}, ${k.source})`, x.color) : y("shape.split that keeps all parts");
          }
          case "Shape.recenter": {
            const x = ue(d[0], ["x", "y", "z"], "recenter"), D = nt(k, "shape.recenter");
            return gt(new ct("Shape.translate", k), ["x", "y", "z"].map((E, A) => x[E] === !1 ? 0 : -(D.min[A] + D.max[A]) / 2));
          }
          case "Shape.seatOnFloor": {
            const x = ue(d[0], ["center"], "seatOnFloor"), D = nt(k, "shape.seatOnFloor"), E = x.center !== !1;
            return gt(new ct("Shape.translate", k), [E ? -(D.min[0] + D.max[0]) / 2 : 0, E ? -(D.min[1] + D.max[1]) / 2 : 0, -D.min[2]]);
          }
          case "Shape.boundingBox": {
            if (ue(d[0], ["exact"], "boundingBox").exact !== !0)
              return y("shape.boundingBox without { exact: true } (padded kernel bounds)");
            if (Fn.test(k.source))
              return y("shape.boundingBox after a fillet, chamfer, shell or draft");
            let D;
            try {
              D = Xt({ version: Dr, language: "brickwright-cad-script", parameters: {}, source: io(k.source) }).shape;
            } catch {
              return y("shape.boundingBox of a part over the CAD Script limits");
            }
            const E = Go(D), A = (H, le, ae) => H === void 0 ? new Bn(le, ae) : Number($e(H)), P = (H) => E.min.map((le, ae) => le === void 0 || E.max[ae] === void 0 ? new Bn(-1 / 0, 1 / 0) : Number($e(H(le, E.max[ae])))), K = F();
            return K.min = E.min.map((H, le) => A(H, E.limit.min[le], 1 / 0)), K.max = E.max.map((H, le) => A(H, -1 / 0, E.limit.max[le])), K.size = P((H, le) => le - H), K.center = P((H, le) => (H + le) / 2), K;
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
      const ie = (x) => {
        switch (x.kind) {
          case "cylinder":
          case "cone": {
            const D = (x.from + x.to) / 2;
            return { origin: [x.origin[0] + x.axis[0] * D, x.origin[1] + x.axis[1] * D, x.origin[2] + x.axis[2] * D], axis: [x.axis[0], x.axis[1], x.axis[2]] };
          }
          case "disc":
          case "plane":
            return { origin: [x.origin[0], x.origin[1], x.origin[2]], axis: [x.normal[0], x.normal[1], x.normal[2]] };
          case "circle":
            return { origin: [x.center[0], x.center[1], x.center[2]], axis: [x.axis[0], x.axis[1], x.axis[2]] };
          case "segment": {
            const D = x.b[0] - x.a[0], E = x.b[1] - x.a[1], A = x.b[2] - x.a[2], P = Math.hypot(D, E, A);
            return P < 1e-12 ? void 0 : { origin: [(x.a[0] + x.b[0]) / 2, (x.a[1] + x.b[1]) / 2, (x.a[2] + x.b[2]) / 2], axis: [D / P, E / P, A / P] };
          }
          case "prism": {
            const D = (x.from + x.to) / 2;
            return { origin: [x.origin[0] + x.axis[0] * D, x.origin[1] + x.axis[1] * D, x.origin[2] + x.axis[2] * D], axis: [x.axis[0], x.axis[1], x.axis[2]] };
          }
        }
      }, he = (x, D) => {
        const E = x.trim(), A = /^(?:@kc\[[^/\]]+\/face\/)?(top|bottom|front|back|left|right|center)\]?$/i.exec(E);
        if (A && !Fn.test(D.source)) {
          let we;
          try {
            we = Xt({ version: Dr, language: "brickwright-cad-script", parameters: {}, source: io(D.source) }).shape;
          } catch {
            we = void 0;
          }
          if (we) {
            const de = Go(we);
            if (!de.min.some((Se) => Se === void 0) && !de.max.some((Se) => Se === void 0)) {
              const Se = de.min, je = de.max, Oe = (Se[0] + je[0]) / 2, Le = (Se[1] + je[1]) / 2, Be = (Se[2] + je[2]) / 2;
              switch (A[1].toLowerCase()) {
                case "top":
                  return { origin: [Oe, Le, je[2]], axis: [0, 0, 1] };
                case "bottom":
                  return { origin: [Oe, Le, Se[2]], axis: [0, 0, -1] };
                case "front":
                  return { origin: [Oe, Se[1], Be], axis: [0, -1, 0] };
                case "back":
                  return { origin: [Oe, je[1], Be], axis: [0, 1, 0] };
                case "left":
                  return { origin: [Se[0], Le, Be], axis: [-1, 0, 0] };
                case "right":
                  return { origin: [je[0], Le, Be], axis: [1, 0, 0] };
                case "center":
                  return { origin: [Oe, Le, Be], axis: [0, 0, 1] };
              }
            }
          }
        }
        const P = /^@kc\[([^/\]]+)\/(face|edge)\/([^/\]]+)\]$/.exec(E), K = P ? null : /^([A-Za-z][\w-]*)\.(.+)$/.exec(E);
        let H = P ? P[1] === "base" ? void 0 : P[1] : K ? K[1] : void 0, le = P ? P[3] : K ? K[2] : /^[\w-]+$/.test(E) ? E : void 0;
        if (!le)
          return;
        if (!H) {
          const we = b.filter((de) => de.name === le && de.face && Ts(D.source, de.origin, c));
          if (we.length === 1 && we[0].face) {
            const de = we[0].face;
            if ("side" in de && de.side)
              return he(de.side, D);
            "label" in de && de.label && (H = de.owner, le = de.label);
          }
        }
        const fe = ad(D.source, l, c, []).filter((we) => H && !we.owners.includes(H) ? !1 : we.slot === le || we.slot === `side:${le}`);
        if (fe.length === 1)
          return ie(fe[0].patch);
      }, be = (x, D) => {
        if (!v(x))
          return y("connector definition");
        const E = x.origin;
        let A, P = [0, 0, 1];
        if (Array.isArray(E))
          A = Y(E);
        else if (v(E) && E.kind === "vec3")
          A = Y(E.value);
        else if (typeof E == "string" || v(E) && E.kind === "topology") {
          const le = typeof E == "string" ? E : typeof E.ref == "string" ? E.ref : typeof E.id == "string" ? E.id : "", ae = le ? he(le, D) : void 0;
          if (!ae)
            return y("topology connector origin");
          A = ae.origin, P = ae.axis;
        } else
          A = [0, 0, 0];
        const K = x.axis ?? x.normal, H = K !== void 0 ? Y(K) : P;
        return { origin: A, axis: H };
      };
      if (k instanceof so) {
        if (I === "PartRef.connector") {
          const x = d[0];
          if (typeof x != "string")
            return y("connector name");
          if (d.length >= 2 && d[1] !== void 0)
            return k.entry.connectors.set(x, be(d[1], k.entry.rawShape)), k;
          const D = k.entry.connectors.get(x);
          if (!D)
            return S(g`Unknown connector “${x}” on part “${k.entry.name}”`);
          const E = [k.entry.at[0] + D.origin[0], k.entry.at[1] + D.origin[1], k.entry.at[2] + D.origin[2]];
          return new nr(k.assembly, k.entry.name, x, E, D.axis);
        }
        return ["PartRef.part", "PartRef.model", "PartRef.mate", "PartRef.connect", "PartRef.place", "PartRef.coupleMates"].includes(I) ? gt(new ct(`Assembly.${I.slice(8)}`, k.assembly), d) : y(I.replace("PartRef.", "part."));
      }
      if (k instanceof Sr) {
        switch (I) {
          case "Assembly.part": {
            const x = d[0];
            if (typeof x != "string")
              return y("part name");
            const D = d[1] instanceof Er ? gt(d[1], []) : d[1];
            if (D instanceof Sr)
              return y("nested assembly");
            const E = te(D), A = v(d[2]) ? d[2] : void 0, P = /* @__PURE__ */ new Map();
            if (A && v(A.connectors))
              for (const [ae, fe] of Object.entries(A.connectors))
                P.set(ae, be(fe, E));
            let K = [0, 0, 0], H;
            if (A && A.connect !== void 0) {
              if (A.at !== void 0)
                return S(g("assembly.part cannot combine at and connect"));
              if (!v(A.connect) || typeof A.connect.connector != "string" || !(A.connect.to instanceof nr))
                return y("assembly part option connect");
              const ae = A.connect.to;
              if (ae.assembly !== k)
                return S(g("Connected parts must belong to the same assembly"));
              const fe = P.get(A.connect.connector);
              if (!fe)
                return S(g`Unknown connector “${A.connect.connector}” on part “${x}”`);
              K = [ae.worldOrigin[0] - fe.origin[0], ae.worldOrigin[1] - fe.origin[1], ae.worldOrigin[2] - fe.origin[2]], H = ae.partName;
              const we = typeof A.connect.name == "string" ? A.connect.name : `${ae.partName}.${ae.connector}-${x}.${A.connect.connector}`;
              k.connections.push({ name: we, partA: ae.partName, partB: x, anchor: ae.worldOrigin, axis: ae.axis });
            } else A && A.at !== void 0 && (K = Y(A.at));
            const le = { name: x, rawShape: E, shape: E, at: K, connectors: P, ...H ? { connectParent: H } : {} };
            return k.parts.push(le), new so(k, le);
          }
          case "Assembly.model":
            return k;
          case "Assembly.connect": {
            const x = typeof d[0] == "string" ? d[0] : "connect", D = d[1], E = d[2];
            return !(D instanceof nr) || !(E instanceof nr) ? y("assembly.connect") : D.assembly !== k || E.assembly !== k ? S(g("Connected parts must belong to the same assembly")) : (k.connections.some((P) => P.partA === D.partName && P.partB === E.partName || P.partA === E.partName && P.partB === D.partName) || k.connections.push({ name: x, partA: D.partName, partB: E.partName, anchor: D.worldOrigin, axis: D.axis }), k);
          }
          case "Assembly.connector":
            return a.add(g`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), k;
          case "Assembly.mate": {
            const x = (ae) => {
              if (ae instanceof nr)
                return { part: ae.partName, conn: ae.connector };
              if (typeof ae == "string") {
                const fe = ae.indexOf(".");
                if (fe > 0 && fe < ae.length - 1)
                  return { part: ae.slice(0, fe), conn: ae.slice(fe + 1) };
              }
            }, D = typeof d[0] == "string" ? d[0] : "mate", E = x(d[1]), A = x(d[2]), P = typeof d[3] == "string" ? d[3] : "fastened", K = d.find(v), H = E ? k.parts.find((ae) => ae.name === E.part) : void 0, le = A ? k.parts.find((ae) => ae.name === A.part) : void 0;
            if (H && le && E && A && H.connectors.has(E.conn) && le.connectors.has(A.conn)) {
              if (!["fastened", "planar", "revolute", "prismatic", "cylindrical", "pin_slot", "ball"].includes(P))
                return y(`assembly.mate kind ${P}`);
              const fe = K?.pose === void 0 ? void 0 : Array.isArray(K.pose) ? Y(K.pose) : j(K.pose), we = K?.limitsDeg !== void 0 && Array.isArray(K.limitsDeg) && K.limitsDeg.length === 2 ? [j(K.limitsDeg[0]), j(K.limitsDeg[1])] : void 0, de = K?.limitsMm !== void 0 && Array.isArray(K.limitsMm) && K.limitsMm.length === 2 ? [j(K.limitsMm[0]), j(K.limitsMm[1])] : void 0;
              return k.mates.push({ name: D, partA: H.name, connA: E.conn, partB: le.name, connB: A.conn, kind: P, ...fe !== void 0 ? { pose: fe } : {}, ...we ? { limitsDeg: we } : {}, ...de ? { limitsMm: de } : {} }), k;
            }
            return K && K.pose !== void 0 && j(K.pose) !== 0 ? y("assembly.mate with a nonzero pose") : (a.add(g`Ignored kernelCAD assembly mate(); parts keep their authored placement`), k);
          }
          case "Assembly.coupleMates":
            return a.add(g`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), k;
          case "Assembly.place":
            return a.add(g`Ignored kernelCAD assembly ${I.slice(9)}(); parts keep their authored placement`), k;
        }
        return y(I.replace("Assembly.", "assembly."));
      }
      if (Array.isArray(k)) {
        const x = k, D = d[0];
        switch (I) {
          case "array.push":
            return oe([...x, ...d]), x.push(...d), x.length;
          case "array.concat":
            return oe(x.concat(...d.map((E) => Array.isArray(E) ? E : [E])));
          case "array.slice":
            return x.slice(d[0] === void 0 ? 0 : j(d[0]), d[1] === void 0 ? void 0 : j(d[1]));
          case "array.map":
            return x.map((E, A) => gt(D, [E, A, x]));
          case "array.flatMap":
            return oe(x.flatMap((E, A) => {
              const P = gt(D, [E, A, x]);
              return Array.isArray(P) ? P : [P];
            }));
          case "array.forEach":
            x.forEach((E, A) => gt(D, [E, A, x]));
            return;
          case "array.filter":
            return x.filter((E, A) => gt(D, [E, A, x]));
          case "array.some":
            return x.some((E, A) => gt(D, [E, A, x]));
          case "array.every":
            return x.every((E, A) => gt(D, [E, A, x]));
          case "array.find":
            return x.find((E, A) => gt(D, [E, A, x]));
          case "array.findIndex":
            return x.findIndex((E, A) => gt(D, [E, A, x]));
          case "array.splice": {
            const E = j(d[0]), A = d.length > 1 ? j(d[1]) : x.length;
            return oe([...x, ...d.slice(2)]), x.splice(E, A, ...d.slice(2));
          }
          case "array.reduce": {
            let E = d.length > 1 ? d[1] : x[0];
            for (let A = d.length > 1 ? 0 : 1; A < x.length; A++)
              E = gt(D, [E, x[A], A, x]);
            return E;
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
            return x.at(j(d[0]));
          case "array.fill":
            return x.fill(d[0]);
          case "array.entries":
            return x.map((E, A) => [A, E]);
          case "array.unshift":
            return oe([...d, ...x]), x.unshift(...d), x.length;
          case "array.sort":
            return D === void 0 ? !x.every((E) => typeof E == "number") && !x.every((E) => typeof E == "string") ? y("sort without comparator") : x.sort() : x.sort((E, A) => j(gt(D, [E, A])));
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
            return x.slice(d[0] === void 0 ? 0 : j(d[0]), d[1] === void 0 ? void 0 : j(d[1]));
          case "string.padStart":
            return x.padStart(j(d[0]), d[1] === void 0 ? " " : String(d[1]));
          case "string.split":
            return x.split(String(d[0]));
          case "string.replace":
          case "string.replaceAll":
            return typeof d[0] != "string" || typeof d[1] != "string" ? y(`${I} with a non-string pattern or replacement`) : I === "string.replace" ? x.replace(d[0], d[1]) : x.replaceAll(d[0], d[1]);
        }
      }
      if (I === "number.toFixed")
        return j(k).toFixed(d[0] === void 0 ? 0 : j(d[0]));
      if (typeof k == "number" && I.startsWith("number.")) {
        const x = k, D = () => j(d[0]);
        switch (I) {
          case "number.add":
            return x + D();
          case "number.subtract":
            return x - D();
          case "number.multiply":
            return x * D();
          case "number.divide":
            return x / D();
          case "number.negate":
            return -x;
          case "number.abs":
            return Math.abs(x);
          case "number.min":
            return Math.min(x, D());
          case "number.max":
            return Math.max(x, D());
          case "number.clamp":
            return Math.max(D(), Math.min(j(d[1]), x));
        }
      }
      if (k instanceof Qo && I === "pattern.test") {
        const x = String(d[0]);
        return x.length > 256 ? y("long regular-expression subject") : k.regex.test(x);
      }
      if (k instanceof es) {
        const x = k.map, D = (E) => typeof E != "string" && typeof E != "number" ? y("Map key") : E;
        switch (I) {
          case "map.get":
            return x.get(D(d[0]));
          case "map.has":
            return x.has(D(d[0]));
          case "map.set":
            return x.size >= ot.arrayItems && S(g("kernelCAD array limit exceeded"), void 0, "resource-limit"), x.set(D(d[0]), d[1]), k;
          case "map.keys":
            return [...x.keys()];
          case "map.values":
            return [...x.values()];
          case "map.entries":
            return [...x.entries()].map(([E, A]) => [E, A]);
          case "map.forEach":
            x.forEach((E, A) => gt(d[0], [E, A]));
            return;
        }
      }
      return y(I);
    } finally {
      r--;
    }
  }
  const No = ne(C.body, f), fi = typeof h?.license == "string" ? h.license : n.ownWork ? "" : "CC-BY-4.0", Xn = (m) => typeof m == "string" && m.trim() ? m : void 0, To = fi ? qs(fi, Xn(h?.title) ?? Xn(h?.name) ?? g("kernelCAD script"), n) : void 0, cl = C.body.at(-1), Pt = No instanceof ns ? No.value : !No && cl?.type === "ExpressionStatement" && i instanceof yn ? i : void 0, ll = Array.isArray(Pt) && Pt.length && Pt.every((m) => m instanceof yn) ? Pt.map((m, d) => ({ name: `part ${d + 1}`, shape: m })) : v(Pt) && Object.keys(Pt).length && Object.values(Pt).every((m) => m instanceof yn) ? Object.entries(Pt).map(([m, d]) => ({ name: m, shape: d })) : void 0;
  let _o;
  const di = (m) => {
    const d = xd(m.parts, m.mates, m.connections, (I) => y(`closed mate loop ${I}`));
    return d.joints.length && (_o = d.joints), m.parts.map((I) => {
      const k = d.transforms.get(I.name);
      if (!k)
        return { name: I.name, shape: I.rawShape };
      const ie = yd(k.R);
      let he = ie ? pe(I.rawShape, ie.axis, ie.deg) : I.rawShape;
      return Math.hypot(k.t[0], k.t[1], k.t[2]) > 1e-12 && (he = gt(new ct("Shape.translate", he), [k.t])), { name: I.name, shape: he };
    });
  }, hi = ll ?? (Pt instanceof Sr ? di(Pt) : Pt instanceof so ? di(Pt.assembly) : Pt instanceof yn ? [{ name: typeof h?.name == "string" ? h.name : "model", shape: Pt }] : S(g("kernelCAD source must return a shape or an assembly model"))), Po = [], Ro = [], mi = [], Lo = hi.some((m) => Fn.test(m.shape.source));
  for (const m of hi) {
    if (Lo && mi.push({ name: m.name, ...m.shape.color ? { color: m.shape.color } : {}, expression: m.shape.source }), Fn.test(m.shape.source))
      continue;
    const d = { version: Dr, language: "brickwright-cad-script", parameters: {}, source: io(m.shape.source) };
    try {
      Xt(d).usesLoft || (d.version = 1), Po.push({ name: m.name, ...m.shape.color ? { color: m.shape.color } : {}, program: d });
    } catch (I) {
      Ro.push({ name: m.name, reason: I instanceof Error ? I.message : String(I) });
    }
  }
  !Po.length && !Lo && S(g`No kernelCAD part fits the CAD Script limits: ${Ro[0]?.reason ?? ""}`, void 0, "resource-limit");
  const Zn = (m) => typeof m == "string" ? m : void 0;
  return { ...Zn(h?.name) ? { name: Zn(h?.name) } : {}, ...Zn(h?.title) ? { title: Zn(h?.title) } : {}, ...Zn(h?.description) ? { description: Zn(h?.description) } : {}, license: To?.id ?? "", ...To ? { terms: To } : {}, ...Xn(h?.author) ? { author: Xn(h?.author) } : {}, .../^https:\/\/\S+$/.test(Xn(h?.source) ?? "") ? { sourceUrl: Xn(h?.source) } : {}, parts: Po, skippedParts: Ro, warnings: [...a], parameters: { ...p }, ..._o ? { joints: _o } : {}, ...Lo ? { features: c, featureParts: mi, labels: { births: l, aliases: b, ids: w } } : {} };
}
const $d = (e) => typeof e == "string" && /^#[0-9a-fA-F]{6}$/.test(e);
function kd(e, t, n = {}) {
  const o = {}, r = new Map(e.params.map((i) => [i.name, i])), s = (i, a) => {
    const c = r.get(i);
    c && (c.type === "number" && typeof a == "number" && Number.isFinite(a) ? o[i] = Math.min(c.max, Math.max(c.min, a)) : c.type === "color" && $d(a) ? o[i] = a.toLowerCase() : (c.type === "choice" && typeof a == "string" && c.choices.includes(a) || c.type === "boolean" && typeof a == "boolean") && (o[i] = a));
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
async function vd(e, t) {
  if (await pr(new TextEncoder().encode(e.script)) !== e.scriptSha256)
    throw new Error(g("Model catalog file does not match its SHA-256"));
  const n = Md(e.script, t);
  if (n.license !== "CC0-1.0")
    throw new Error(g`kernelCAD content licence ${n.license} is not accepted; only CC0-1.0 and MIT models can be imported`);
  return n;
}
function Sd(e, t, n) {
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
function Ed(e, t, n = {}) {
  const o = ke(), r = {}, s = [];
  if (e.features && !n.built)
    throw new Error(g("This kernelCAD script uses fillets, chamfers, shells or drafts, which need the exact kernel."));
  let i = n.provenance ? n.provenance.asset.licence.review === "declared" ? zr : 5 : 4;
  const a = (w) => {
    w.version === 2 && (i = Math.max(i, 42)), wc(w) && (i = Math.max(i, 43)), xc(w) && (i = Math.max(i, 46));
  }, c = (w, $) => $ === 1 ? t : `${t} · ${w}`, l = /* @__PURE__ */ new Map();
  for (const w of n.built ?? []) {
    i = Math.max(i, nc, ...Object.values(w.nodes).some(($) => $.kind === "exact-feature" && Iu($.edges)) ? [xs] : [], ...Object.values(w.nodes).some(($) => $.kind === "exact-feature" && oc($)) || Ua({ nodes: w.nodes }) ? [Mo] : [], ...Object.values(w.nodes).some(($) => $.kind === "exact-feature" && rc($)) ? [tc] : []);
    for (const [$, S] of Object.entries(w.nodes)) {
      const y = $ === w.root, L = { ...S, ...y ? { name: c(w.name, n.built.length), color: $a(w.color) } : {}, ...n.provenance ? { provenance: [o] } : {} };
      L.kind === "code" && a(L.program), r[$] = L;
    }
    s.push(w.root), l.set(w.name, w.root);
  }
  for (const w of n.built ? [] : e.parts) {
    const $ = ke(), S = n.header ? { ...w.program, source: `${n.header}${w.program.source}` } : w.program;
    a(S), r[$] = { id: $, kind: "code", program: S, name: c(w.name, e.parts.length), color: $a(w.color), transform: ut(), ...n.provenance ? { provenance: [o] } : {} }, s.push($), l.set(w.name, $);
  }
  const b = [];
  for (const w of e.joints ?? []) {
    const $ = l.get(w.partA), S = l.get(w.partB);
    !$ || !S || $ === S || b.push({ id: ke(), kind: w.kind, bodyA: $, bodyB: S, anchorA: [...w.anchor], anchorB: [...w.anchor], axisA: [...w.axis], axisB: [...w.axis], ...w.limits ? { limits: [...w.limits] } : {} });
  }
  return b.length && (i = Math.max(i, b.some((w) => w.kind === "slider" || w.kind === "pivot") ? 8 : 6)), {
    format: "brickwright-cad",
    id: ke(),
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
function Ad(e, t, n = {}) {
  const o = (S) => new Error(g`The credits in this 3MF (Metadata/attribution.json) are damaged: ${S}. Nothing was imported, so that no credit is lost.`);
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
    const S = r.records.map((y) => ao(y) ? y.id : void 0);
    ju({ version: zr, nodes: { body: { provenance: S } }, provenance: { version: 1, records: r.records } }), s = structuredClone(r.records);
  } catch (S) {
    throw o(S instanceof Error ? S.message.slice(0, 300) : String(S));
  }
  const i = [];
  for (const { asset: S } of s) {
    const y = qs(S.licence.spdx, S.title, { nonCommercial: !0 });
    y.nonCommercial && i.push(`${S.title} (${y.id})`), S.licence.review = "declared", S.licence.reviewer = "Stated by the imported 3MF; not verified again";
  }
  if (i.length && !n.nonCommercial)
    throw new Js([...new Set(i)], "import");
  const a = new Set(s.map((S) => S.id)), c = [...a], l = ao(r.output) ? r.output : {}, b = l.sha256 !== t, w = /* @__PURE__ */ new Map();
  let $ = !b && Array.isArray(r.objects);
  if ($)
    for (const S of r.objects) {
      if (!ao(S) || !Number.isSafeInteger(S.object) || !Array.isArray(S.provenanceIds) || !S.provenanceIds.every((y) => typeof y == "string" && a.has(y))) {
        $ = !1;
        break;
      }
      w.set(String(S.object), [...new Set(S.provenanceIds)]);
    }
  return { records: s, changed: b, recordsOf: (S) => $ ? w.get(S) ?? c : c };
}
function Cd(e) {
  e = e.filter((s) => !s.reference && !s.hole);
  const t = e.reduce((s, i) => s + i.indices.length / 3, 0);
  if (!t)
    throw new Error(g("The design has no solid triangles to export"));
  const n = new Uint8Array(84 + t * 50), o = new DataView(n.buffer);
  n.set(new TextEncoder().encode("Brickwright CAD | millimetres")), o.setUint32(80, t, !0);
  let r = 84;
  for (const s of e)
    for (let i = 0; i < s.indices.length; i += 3) {
      const a = [0, 1, 2].map(($) => Array.from(s.positions.subarray(s.indices[i + $] * 3, s.indices[i + $] * 3 + 3))), c = a[1].map(($, S) => $ - a[0][S]), l = a[2].map(($, S) => $ - a[0][S]), b = [c[1] * l[2] - c[2] * l[1], c[2] * l[0] - c[0] * l[2], c[0] * l[1] - c[1] * l[0]], w = Math.hypot(...b) || 1;
      [...b.map(($) => $ / w), ...a.flat()].forEach(($, S) => o.setFloat32(r + S * 4, $, !0)), r += 50;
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
    const C = n(N);
    let R = o.get(C);
    return R === void 0 && (R = o.size, o.set(C, R)), R;
  }, s = Array.from({ length: t }, (N, C) => [r(3 * C), r(3 * C + 1), r(3 * C + 2)]), i = Array.from({ length: o.size }, (N, C) => C), a = (N) => {
    for (; i[N] !== N; )
      N = i[N] = i[i[N]];
    return N;
  };
  for (const [N, C, R] of s)
    i[a(C)] = a(N), i[a(R)] = a(N);
  const c = /* @__PURE__ */ new Map();
  if (s.forEach(([N], C) => {
    const R = a(N), F = c.get(R);
    F ? F.push(C) : c.set(R, [C]);
  }), c.size < 2)
    return 0;
  const l = (N, C) => [e[9 * N + 3 * C], e[9 * N + 3 * C + 1], e[9 * N + 3 * C + 2]], b = (N) => {
    const C = /* @__PURE__ */ new Map();
    for (const R of N)
      for (let F = 0; F < 3; F++) {
        const v = s[R][F], j = s[R][(F + 1) % 3], X = v < j ? `${v}|${j}` : `${j}|${v}`;
        C.set(X, (C.get(X) ?? 0) + 1);
      }
    return [...C.values()].every((R) => R === 2);
  }, w = (N) => {
    let C = 0;
    for (const R of N) {
      const [F, v, j] = [0, 1, 2].map((X) => l(R, X));
      C += F[0] * (v[1] * j[2] - v[2] * j[1]) - F[1] * (v[0] * j[2] - v[2] * j[0]) + F[2] * (v[0] * j[1] - v[1] * j[0]);
    }
    return C / 6;
  }, $ = [0.8017837, 0.5345225, 0.2672612], S = (N, C) => {
    let R = 0;
    for (const F of C) {
      const [v, j, X] = [0, 1, 2].map((u) => l(F, u)), ee = [j[0] - v[0], j[1] - v[1], j[2] - v[2]], W = [X[0] - v[0], X[1] - v[1], X[2] - v[2]], q = [$[1] * W[2] - $[2] * W[1], $[2] * W[0] - $[0] * W[2], $[0] * W[1] - $[1] * W[0]], Y = ee[0] * q[0] + ee[1] * q[1] + ee[2] * q[2];
      if (Math.abs(Y) < 1e-12)
        continue;
      const oe = [N[0] - v[0], N[1] - v[1], N[2] - v[2]], ce = (oe[0] * q[0] + oe[1] * q[1] + oe[2] * q[2]) / Y;
      if (ce < 0 || ce > 1)
        continue;
      const te = [oe[1] * ee[2] - oe[2] * ee[1], oe[2] * ee[0] - oe[0] * ee[2], oe[0] * ee[1] - oe[1] * ee[0]], ue = ($[0] * te[0] + $[1] * te[1] + $[2] * te[2]) / Y;
      ue < 0 || ce + ue > 1 || (W[0] * te[0] + W[1] * te[1] + W[2] * te[2]) / Y > 1e-9 && R++;
    }
    return R % 2 === 1;
  }, y = [...c.values()].filter(b);
  let L = 0;
  for (const N of y) {
    const C = l(N[0], 0), R = y.filter((F) => F !== N && S(C, F)).length;
    if (w(N) > 0 != (R % 2 === 0)) {
      for (const F of N)
        for (let v = 0; v < 3; v++) {
          const j = 9 * F + 3 + v, X = 9 * F + 6 + v;
          [e[j], e[X]] = [e[X], e[j]];
        }
      L++;
    }
  }
  return L;
}
const ka = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), va = (e) => /^#[0-9a-f]{6}$/i.test(e) ? e.toUpperCase() : "#CCCCCC";
function Vc(e, t = []) {
  if (e = e.filter((i) => !i.reference && !i.hole && i.indices.length > 0), !e.some((i) => i.indices.length))
    throw new Error(g("The design has no solid triangles to export"));
  const n = [...new Set(e.map((i) => va(i.color)))], r = `<basematerials id="1">${n.map((i) => `<base name="${i}" displaycolor="${i}"/>`).join("")}</basematerials>` + e.map((i, a) => `<object id="${a + 2}" type="model" name="${ka(i.name)}" pid="1" pindex="${n.indexOf(va(i.color))}"><mesh><vertices>${Array.from({ length: i.positions.length / 3 }, (c, l) => `<vertex x="${i.positions[l * 3]}" y="${i.positions[l * 3 + 1]}" z="${i.positions[l * 3 + 2]}"/>`).join("")}</vertices><triangles>${Array.from({ length: i.indices.length / 3 }, (c, l) => `<triangle v1="${i.indices[l * 3]}" v2="${i.indices[l * 3 + 1]}" v3="${i.indices[l * 3 + 2]}"/>`).join("")}</triangles></mesh></object>`).join(""), s = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">${t.map(([i, a]) => `<metadata name="${i}">${ka(a)}</metadata>`).join("")}<resources>${r}</resources><build>${e.map((i, a) => `<item objectid="${a + 2}"/>`).join("")}</build></model>`;
  return Ht(s);
}
const _s = '<?xml version="1.0"?>', Ps = "http://schemas.openxmlformats.org/package/2006/relationships";
function Jc(e, t = "", n = {}) {
  return gr({ "[Content_Types].xml": Ht(`${_s}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>${t}</Types>`), "_rels/.rels": Ht(`${_s}<Relationships xmlns="${Ps}"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`), "3D/3dmodel.model": e, ...n });
}
function dm(e) {
  return Jc(Vc(e));
}
const Rs = Object.freeze({ credits: "Metadata/credits.txt", manifest: "Metadata/attribution.json" });
async function hm(e, t, n, o) {
  const r = [...new Set(n.records.map(($) => $.asset.author))].join("; "), s = [...new Set(n.records.map(($) => $.asset.licence.spdx))].join(", "), i = Vc(t, [
    ["Title", e.title],
    ["Application", "CrispCAD"],
    ["Copyright", `Contains sources by: ${r}`],
    ["LicenseTerms", `Contains sources under ${s}. Full credits, licences and changes: ${Rs.credits} in this package.`]
  ]), a = await Oc(e, { filename: "3dmodel.model", format: "3mf", bytes: i, modificationNotes: o, rootIds: n.rootIds });
  a.objects = t.filter(($) => !$.reference && !$.hole && $.indices.length > 0).map(($, S) => ({ object: S + 2, provenanceIds: Ou(e, [$.id]).map((y) => y.id) }));
  const c = `${Ps}/mustpreserve`, { credits: l, manifest: b } = Rs, w = Jc(i, '<Default Extension="txt" ContentType="text/plain"/><Default Extension="json" ContentType="application/json"/>', {
    "3D/_rels/3dmodel.model.rels": Ht(`${_s}<Relationships xmlns="${Ps}"><Relationship Target="/${l}" Id="credits" Type="${c}"/><Relationship Target="/${b}" Id="attribution" Type="${c}"/></Relationships>`),
    [l]: Ht(Cf(a)),
    [b]: Ht(JSON.stringify(a, null, 2))
  });
  if (w.byteLength > 64 * 1024 * 1024)
    throw new Error(g("The 3MF with its attribution exceeds 64 MiB; no export was delivered."));
  return { bytes: w, sidecar: a };
}
async function mm(e, t, n, o) {
  const r = Cd(t), s = await Oc(e, { filename: n, format: "stl", bytes: r, modificationNotes: o }), i = Ht(JSON.stringify(s, null, 2));
  if (r.byteLength + i.byteLength > 64 * 1024 * 1024)
    throw new Error(g("STL and attribution exceed 64 MiB; no export was delivered."));
  const a = gr({ [n]: r, [`${n}.attribution.json`]: i });
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(g("STL and attribution exceed 64 MiB; no export was delivered."));
  return a;
}
const Id = "brickwright-stl-quality/1", Ao = 16 * 1024 * 1024, hr = 83333, rs = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?", jd = new RegExp(`^(${rs})\\s+(${rs})\\s+(${rs})$`);
function qc(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (n && e.length === 84 + n * 50) {
    if (n > hr)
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
    const l = r[s++] ?? "", b = c.exec(l), w = b && jd.exec(l.slice(b[0].length));
    if (!w)
      throw new Error("Invalid ASCII STL facet.");
    const $ = w.slice(1).map(Number);
    if (!$.every(Number.isFinite))
      throw new Error("Non-finite STL data.");
    return $;
  };
  for (; /^facet\b/i.test(r[s] ?? ""); ) {
    if (i.length / 9 >= hr)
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
async function Od(e, t) {
  const n = Array.from(t.toMillimetresZUp), o = t.checkedOn, r = t.maxTriangles ?? hr, s = t.maxExtentMm ?? 1e3, i = n[0] * (n[5] * n[10] - n[9] * n[6]) - n[4] * (n[1] * n[10] - n[9] * n[2]) + n[8] * (n[1] * n[6] - n[5] * n[2]);
  if (n.length !== 16 || !n.every(Number.isFinite) || n[3] !== 0 || n[7] !== 0 || n[11] !== 0 || n[15] !== 1 || !Number.isFinite(i) || i === 0)
    throw new Error("An invertible source-to-mm affine conversion is required.");
  if (!Number.isSafeInteger(r) || r < 1 || r > hr || !Number.isFinite(s) || s <= 0)
    throw new Error("Invalid mesh admission limits.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o) || !Number.isFinite(Date.parse(o)) || new Date(o).toISOString().slice(0, 10) !== o)
    throw new Error("A valid quality capture date is required.");
  if (e.byteLength > Ao)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  const a = new Uint8Array(e), c = {
    fileSha256: await pr(a),
    toolVersion: Id,
    checkedOn: o,
    policy: { maxTriangles: r, maxExtentMm: s, toMillimetresZUp: n, maxAnalysisBytes: Ao, maxAnalysisTriangles: hr },
    checks: { parseable: "unchecked", closedPositiveVolume: "unchecked", withinSizeLimits: "unchecked", withinTriangleLimits: "unchecked" },
    diagnostics: []
  };
  let l;
  try {
    l = qc(a);
  } catch (F) {
    const v = F instanceof Error ? F.message : "STL parse failed.";
    return v.includes("budget exceeded") ? c.checks.withinTriangleLimits = "fail" : c.checks.parseable = "fail", c.diagnostics.push(v), c;
  }
  c.checks.parseable = "pass", c.triangles = l.length / 9, c.checks.withinTriangleLimits = c.triangles <= r ? "pass" : "fail";
  const b = [], w = /* @__PURE__ */ new Map(), $ = [], S = [1 / 0, 1 / 0, 1 / 0], y = [-1 / 0, -1 / 0, -1 / 0];
  for (let F = 0; F < l.length; F += 3) {
    const [v, j, X] = l.slice(F, F + 3), ee = [0, 1, 2].map((Y) => n[Y] * v + n[Y + 4] * j + n[Y + 8] * X + n[Y + 12]);
    if (!ee.every(Number.isFinite))
      return c.checks.withinSizeLimits = "fail", c.diagnostics.push("Conversion exceeds finite coordinate range."), c;
    for (let Y = 0; Y < 3; Y++)
      S[Y] = Math.min(S[Y], ee[Y]), y[Y] = Math.max(y[Y], ee[Y]);
    const W = ee.join(",");
    let q = w.get(W);
    q === void 0 && (q = b.length, w.set(W, q), b.push(ee)), F % 9 === 0 && $.push([]), $[$.length - 1].push(q);
  }
  c.boundsMm = { min: S, max: y }, c.checks.withinSizeLimits = y.every((F, v) => F - S[v] <= s) ? "pass" : "fail";
  const L = /* @__PURE__ */ new Map(), N = b.map(() => /* @__PURE__ */ new Map());
  let C = !0, R = 0;
  for (const F of $) {
    const [v, j, X] = F.map((q) => b[q].map((Y, oe) => Y - S[oe])), ee = j.map((q, Y) => q - v[Y]), W = X.map((q, Y) => q - v[Y]);
    Math.hypot(ee[1] * W[2] - ee[2] * W[1], ee[2] * W[0] - ee[0] * W[2], ee[0] * W[1] - ee[1] * W[0]) === 0 && (C = !1), R += (v[0] * (j[1] * X[2] - j[2] * X[1]) + v[1] * (j[2] * X[0] - j[0] * X[2]) + v[2] * (j[0] * X[1] - j[1] * X[0])) / 6;
    for (let q = 0; q < 3; q++) {
      const Y = F[q], oe = F[(q + 1) % 3], ce = F[(q + 2) % 3], te = Y < oe ? `${Y},${oe}` : `${oe},${Y}`, ue = L.get(te) ?? { count: 0, direction: 0 };
      ue.count++, ue.direction += Y < oe ? 1 : -1, L.set(te, ue);
      for (const [u, h] of [[oe, ce], [ce, oe]]) {
        const p = N[Y].get(u) ?? [];
        p.push(h), N[Y].set(u, p);
      }
    }
  }
  [...L.values()].some((F) => F.count !== 2 || F.direction !== 0) && (C = !1);
  for (const F of N) {
    if ([...F.values()].some((X) => X.length !== 2)) {
      C = !1;
      break;
    }
    const v = /* @__PURE__ */ new Set(), j = [F.keys().next().value];
    for (; j.length; ) {
      const X = j.pop();
      v.has(X) || (v.add(X), j.push(...F.get(X)));
    }
    if (v.size !== F.size) {
      C = !1;
      break;
    }
  }
  return c.signedVolumeMm3 = R, c.checks.closedPositiveVolume = C && Number.isFinite(R) && R > 0 ? "pass" : "fail", c.checks.closedPositiveVolume === "fail" && c.diagnostics.push("Mesh must have nondegenerate, consistently oriented closed manifold topology and positive signed volume."), Object.values(c.checks).every((F) => F !== "unchecked") && (c.quality = {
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
async function pm(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = r.signal, i = e.state, a = cc(t);
  if (!a.valid)
    throw new Error(`Invalid model library catalogue: ${a.errors.join(" ")}`);
  const c = a.catalogue.assets.find((ce) => ce.id === n.assetId);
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
  const S = Array.from(r.toMillimetresZUp);
  if (JSON.stringify(S) !== JSON.stringify($.toMillimetresZUp))
    throw new Error("Selected STL conversion must match its curated screening policy.");
  const y = r.checkedOn, L = r.modificationNotes, N = r.evaluate;
  if (typeof L != "string" || !L.trim() || L.length > 4096 || /[\u0000-\u001f]/.test(L))
    throw new Error("Explicit incorporation modification notes are required.");
  const C = r.maxTriangles ?? Math.min($.maxTriangles, $.maxAnalysisTriangles, hr), R = r.maxExtentMm ?? $.maxExtentMm;
  if (C > $.maxTriangles || R > $.maxExtentMm)
    throw new Error("Insertion limits cannot relax the curated screening policy.");
  const F = new Uint8Array(o);
  if (await pr(F) !== b.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const v = await Od(F, { toMillimetresZUp: S, checkedOn: y, maxTriangles: C, maxExtentMm: R });
  if (!Object.values(v.checks).every((ce) => ce === "pass"))
    throw new Error(`Selected STL failed fresh quality screening. ${v.diagnostics.join(" ")}`);
  s?.throwIfAborted();
  const j = qc(F), X = [];
  for (let ce = 0; ce < j.length; ce += 3) {
    const [te, ue, u] = j.slice(ce, ce + 3);
    for (let h = 0; h < 3; h++)
      X.push(S[h] * te + S[h + 4] * ue + S[h + 8] * u + S[h + 12]);
  }
  const ee = ke(), W = ke(), q = { format: "brickwright-cad", id: ke(), version: 5, title: c.title, units: "mm", roots: [ee], nodes: {
    [ee]: {
      id: ee,
      kind: "mesh",
      name: c.title,
      color: "#eea52b",
      transform: ut(),
      positions: X,
      indices: Array.from({ length: X.length / 3 }, (ce, te) => te),
      provenance: [W]
    }
  }, provenance: { version: 1, records: [{ id: W, asset: c, selectedFile: b, modificationNotes: L }] } }, Y = Io(i.document);
  try {
    Y.insert(q, [0, 0, 0], { label: "Insert library model" });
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
  return e.insert(q, [0, 0, 0], { label: "Insert library model" }), v;
}
async function gm(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, i = r.signal, a = r.evaluate, c = r.modificationNotes;
  if (typeof c != "string" || !c.trim() || c.length > 4096 || /[\u0000-\u001f]/.test(c))
    throw new Error("Explicit incorporation modification notes are required.");
  const l = cc(t);
  if (!l.valid)
    throw new Error(`Invalid model library catalogue: ${l.errors.join(" ")}`);
  const b = l.catalogue.assets.find((q) => q.id === n.assetId);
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
  if (await pr($) !== w.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const S = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode($), y = w.format === "jscad" ? jf(S) : void 0, L = b.sourceBundle, N = L?.dependencies.map((q) => {
    const Y = r.sourceFiles?.get(q.file.path);
    if (!Y || Y.byteLength !== q.file.bytes)
      throw new Error("OpenSCAD dependency is not available offline or its size differs.");
    return { path: q.path, source: new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(Y.slice()), sha256: q.file.sha256 };
  }), C = L ? await Du({ version: 1, rootPath: L.rootPath, files: [{ path: L.rootPath, source: S, sha256: w.sha256 }, ...N] }) : void 0;
  i?.throwIfAborted();
  const R = C ? C.program : y ? y.program : w.format === "openscad" ? Nu(S) : { version: 1, language: "brickwright-cad-script", source: S, parameters: {} }, F = w.format === "openscad" ? Tu(R) : y?.warnings ?? [], v = c + (w.format === "openscad" ? " OpenSCAD translated to editable CAD Script by the supported subset importer." : y ? ` JSCAD converted by the bounded subset interpreter to an editable CAD Script evaluated snapshot with default parameters ${JSON.stringify(y.parameters)}. Original JavaScript parameter definitions are not retained in the code node; no collision qualification.` : "") + (F.length ? " " + F.join(" ") : "");
  if (v.length > 4096)
    throw new Error("Incorporation modification notes exceed the provenance limit after recording source conversion.");
  Xt(R);
  const j = ke(), X = ke(), ee = { format: "brickwright-cad", id: ke(), version: 5, title: b.title, units: "mm", roots: [j], nodes: {
    [j]: { id: j, kind: "code", program: R, name: b.title, color: "#76b7ce", transform: ut(), provenance: [X] }
  }, provenance: { version: 1, records: [{ id: X, asset: b, selectedFile: w, modificationNotes: v }] } }, W = Io(s.document);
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
async function Dd(e, t, n, o = {}) {
  if (n.id !== t.id)
    throw new Error(g("Catalog entry and model differ"));
  const r = kd(n, o.preset, o.values), s = await vd(n, r), i = Sd(e, t, n), a = Object.entries(r).filter(([b, w]) => n.params.find(($) => $.name === b)?.default !== w), c = [
    `Converted at ${a.length ? `parameters ${JSON.stringify(Object.fromEntries(a))}` : "the default parameters"}${o.preset ? ` (preset ${o.preset})` : ""} into ${s.parts.length} CAD Script code bod${s.parts.length === 1 ? "y" : "ies"}.`,
    s.skippedParts.length ? `Parts over CAD Script limits left out: ${s.skippedParts.map((b) => b.name).join(", ")}.` : "",
    o.notes?.trim() ?? ""
  ].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g, " ").slice(0, 4e3);
  return { fragment: Ed(s, t.title, { provenance: { asset: i, selectedFile: i.original, modificationNotes: c } }), skipped: s.skippedParts, values: r };
}
async function ym(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, { fragment: i, skipped: a, values: c } = await Dd(t, n, o, r), l = Io(s.document);
  try {
    l.insert(i, [0, 0, 0], { label: "Insert catalog model" }), r.signal?.throwIfAborted();
    const b = new Set(l.state.selection), $ = (await r.evaluate(l.state.document)).bodies.filter((S) => b.has(S.id));
    if ($.length !== i.roots.length || $.some((S) => !Number.isFinite(S.volume) || S.volume <= 0 || !S.indices.length))
      throw new Error(g("The catalog model did not produce a finite positive-volume body for every part."));
  } finally {
    l.dispose();
  }
  if (r.signal?.throwIfAborted(), e.state.document !== s.document || e.state.revision !== s.revision)
    throw new Error(g("Project changed during model library insertion; retry against the current revision."));
  return e.insert(i, [0, 0, 0], { label: "Insert catalog model" }), { ids: [...e.state.selection], parts: i.roots.length, skipped: a, values: c };
}
const Nd = ["iso", "top", "front", "right", "back", "left", "bottom"], Td = {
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
}, os = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], zn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function _d(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e), n = t ? parseInt(t[1], 16) : 10135476;
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
let ss;
function Pd(e) {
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
    const $ = new Uint8Array(12 + w.length), S = new DataView($.buffer);
    return S.setUint32(0, w.length), $.set(new TextEncoder().encode(b), 4), $.set(w, 8), S.setUint32(8 + w.length, Pd($.subarray(4, 8 + w.length))), $;
  }, s = new Uint8Array(13), i = new DataView(s.buffer);
  i.setUint32(0, e), i.setUint32(4, t), s.set([8, 6, 0, 0, 0], 8);
  const a = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), r("IHDR", s), r("IDAT", _u(o)), r("IEND", new Uint8Array())], c = new Uint8Array(a.reduce((b, w) => b + w.length, 0));
  let l = 0;
  for (const b of a)
    c.set(b, l), l += b.length;
  return c;
}
function bm(e, t = "iso", n = 512) {
  if (!Nd.includes(t))
    throw new RangeError("Unknown render view");
  if (!Number.isInteger(n) || n < 64 || n > 1024)
    throw new RangeError("Render size must be an integer from 64 to 1024");
  const { eye: o, up: r } = Td[t], s = co(o), i = co(os(r, s)), a = os(s, i), c = co([0.4, -0.6, 1]), l = e.filter((v) => !v.hole && v.indices.length);
  let b = 1 / 0, w = -1 / 0, $ = 1 / 0, S = -1 / 0;
  for (const v of l)
    for (let j = 0; j < v.positions.length; j += 3) {
      const X = [v.positions[j], v.positions[j + 1], v.positions[j + 2]], ee = zn(X, i), W = zn(X, a);
      b = Math.min(b, ee), w = Math.max(w, ee), $ = Math.min($, W), S = Math.max(S, W);
    }
  const y = new Uint8Array(n * n * 4), L = new Float64Array(n * n).fill(-1 / 0);
  for (let v = 0; v < n * n; v++)
    y.set([238, 242, 247, 255], v * 4);
  if (!l.length)
    return Sa(n, n, y);
  const N = Math.max(w - b, S - $, 1e-9), C = n * 0.9 / N, R = (b + w) / 2, F = ($ + S) / 2;
  for (const v of l) {
    const j = v.reference ? [150, 150, 150] : _d(v.color), X = v.positions, ee = v.indices;
    for (let W = 0; W < ee.length; W += 3) {
      const q = [ee[W], ee[W + 1], ee[W + 2]].map((M) => [X[M * 3], X[M * 3 + 1], X[M * 3 + 2]]), Y = co(os(q[1].map((M, T) => M - q[0][T]), q[2].map((M, T) => M - q[0][T])));
      if (!Y.every(Number.isFinite) || zn(Y, s) <= 0)
        continue;
      const oe = 0.35 + 0.65 * Math.max(0, zn(Y, c)), ce = j.map((M) => Math.min(255, Math.round(M * oe))), te = q.map((M) => [n / 2 + (zn(M, i) - R) * C, n / 2 - (zn(M, a) - F) * C, zn(M, s)]), ue = Math.max(0, Math.floor(Math.min(te[0][0], te[1][0], te[2][0]))), u = Math.min(n - 1, Math.ceil(Math.max(te[0][0], te[1][0], te[2][0]))), h = Math.max(0, Math.floor(Math.min(te[0][1], te[1][1], te[2][1]))), p = Math.min(n - 1, Math.ceil(Math.max(te[0][1], te[1][1], te[2][1]))), f = (te[1][0] - te[0][0]) * (te[2][1] - te[0][1]) - (te[2][0] - te[0][0]) * (te[1][1] - te[0][1]);
      if (!(Math.abs(f) < 1e-12))
        for (let M = h; M <= p; M++)
          for (let T = ue; T <= u; T++) {
            const O = T + 0.5, G = M + 0.5, z = ((te[1][0] - O) * (te[2][1] - G) - (te[2][0] - O) * (te[1][1] - G)) / f, Z = ((te[2][0] - O) * (te[0][1] - G) - (te[0][0] - O) * (te[2][1] - G)) / f, J = 1 - z - Z;
            if (z < -1e-9 || Z < -1e-9 || J < -1e-9)
              continue;
            const ne = z * te[0][2] + Z * te[1][2] + J * te[2][2], re = M * n + T;
            ne <= L[re] || (L[re] = ne, y.set([ce[0], ce[1], ce[2], 255], re * 4));
          }
    }
  }
  return Sa(n, n, y);
}
const Rd = 5e-3;
function Ld({ positions: e, indices: t }) {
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
const Fd = { polygon: "polygon2d", circle: "circle2d", rectangle: "rectangle2d", text: "text2d" };
function Ls(e, t, n) {
  const o = Fd[e.kind];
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
      return wo(Xt(n.program).shape);
    } catch {
      return;
    }
};
function wm(e, t) {
  const n = (l) => new Map(l.bodies.map((b) => [b.id, { volume: b.volume, pieces: Ld(b) }])), o = n(e), r = n(t), s = [], i = [], a = /* @__PURE__ */ new Set(), c = (l) => {
    a.has(l) || !t.document.nodes[l] || (a.add(l), ic(t.document.nodes[l]).forEach(c));
  };
  t.document.roots.forEach(c);
  for (const l of e.document.roots) {
    const b = e.document.nodes[l], w = o.get(l);
    if (!b)
      continue;
    const $ = w?.volume ?? 0, S = w?.pieces ?? 0;
    if (!t.document.roots.includes(l)) {
      a.has(l) || s.push({ id: l, name: b.name, kind: "body", volumeBefore: $, piecesBefore: S });
      continue;
    }
    const y = r.get(l);
    if (!w || !y)
      continue;
    const L = y.volume < w.volume * (1 - Rd), N = y.pieces < w.pieces;
    if (y.pieces > w.pieces && i.push({ id: l, name: t.document.nodes[l].name, piecesBefore: w.pieces, piecesAfter: y.pieces }), !L && !N)
      continue;
    const C = Ea(e.document, l), R = Ea(t.document, l);
    if (C && R) {
      const F = [...C].filter(([v, j]) => (R.get(v) ?? 0) < j).map(([v, j]) => `${v} ${j} → ${R.get(v) ?? 0}`);
      F.length && s.push({ id: l, name: b.name, kind: "part", parts: F, volumeBefore: $, volumeAfter: y.volume, piecesBefore: S, piecesAfter: y.pieces });
    } else N && L && s.push({ id: l, name: b.name, kind: "part", volumeBefore: $, volumeAfter: y.volume, piecesBefore: S, piecesAfter: y.pieces });
  }
  for (const l of t.document.roots)
    if (!e.document.roots.includes(l)) {
      const b = r.get(l);
      b && b.pieces > 1 && i.push({ id: l, name: t.document.nodes[l].name, piecesAfter: b.pieces });
    }
  return { losses: s, pieces: i };
}
function xm(e) {
  if (e.kind === "body")
    return g`${e.name} (${e.id}) is gone.`;
  const t = e.volumeAfter === void 0 ? "" : g` Volume ${e.volumeBefore.toFixed(1)} → ${e.volumeAfter.toFixed(1)} mm³.`, n = e.piecesAfter !== void 0 && e.piecesAfter !== e.piecesBefore ? g` Separate pieces ${e.piecesBefore} → ${e.piecesAfter}.` : "";
  return (e.parts?.length ? g`${e.name} (${e.id}) has fewer parts: ${e.parts.join(", ")}.` : g`${e.name} (${e.id}) has lost a piece.`) + t + n;
}
function Mm(e) {
  return e.piecesBefore === void 0 ? g`${e.name} (${e.id}) consists of ${e.piecesAfter} separate pieces.` : g`${e.name} (${e.id}) now consists of ${e.piecesAfter} separate pieces (before: ${e.piecesBefore}).`;
}
const $m = ["obj", "ply", "3mf"], Kc = 16 * 1024 * 1024, Yn = 75e4, Aa = 256, ni = (e, t, n) => "#" + [e, t, n].map((o) => Math.max(0, Math.min(255, Math.round(o))).toString(16).padStart(2, "0")).join("");
function ri(e, t) {
  const n = e.filter((r) => r.positions.length >= 9);
  if (!n.length)
    throw new Error(g`The ${t} file has no triangles.`);
  if (n.length > Aa)
    throw new Error(g`The ${t} file has more than ${Aa} objects.`);
  if (n.reduce((r, s) => r + s.positions.length, 0) > Yn || n.some((r) => r.positions.some((s) => !Number.isFinite(s) || Math.abs(s) > 1e6)))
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
  return o === "obj" ? Vd(t, n.mtl) : o === "ply" ? Kd(t) : o === "3mf" ? Zd(t) : void 0;
}
function km(e, t, n = {}) {
  const o = e.replace(/^.*[\\/]/, "").replace(/\.(stl|obj|ply|3mf)$/i, "");
  let r;
  if (/\.stl$/i.test(e)) {
    if (t.byteLength > Kc)
      throw new Error(g`The ${"STL"} file exceeds 16 MiB.`);
    const { positions: w, indices: $, reoriented: S } = zc(t);
    r = [{ name: o, positions: w, indices: $, ...S ? { reoriented: S } : {} }];
  } else
    r = Yc(e, t, n);
  if (!r)
    return;
  const s = /\.3mf$/i.test(e) ? Bd(t, n) : void 0, i = /* @__PURE__ */ new Set(), a = Br(o), c = /* @__PURE__ */ new Set(), l = [];
  let b = 0;
  for (const w of r) {
    const $ = ke(), S = (w.name.trim() || o).slice(0, 150);
    let y = S;
    for (let N = 2; c.has(y); N++)
      y = `${S} ${N}`;
    c.add(y), a.nodes[$] = { positions: w.positions, indices: w.indices, id: $, kind: "mesh", name: y, color: w.color ?? "#eea52b", transform: ut() }, zd(w) || (Object.assign(a.nodes[$], { reference: !0, surface: !0 }), l.push(y), a.version = Math.max(a.version, 30));
    const L = s?.recordsOf(w.objectId ?? "") ?? [];
    L.length && (a.nodes[$].provenance = [...L], L.forEach((N) => i.add(N))), a.roots.push($), b += w.reoriented ?? 0;
  }
  return i.size && (a.version = zr, a.provenance = { version: 1, records: s.records.filter((w) => i.has(w.id)) }), { fragment: a, reoriented: b, ...l.length ? { open: l } : {}, ...i.size ? { attribution: { records: i.size, changed: s.changed } } : {} };
}
function Bd(e, t) {
  const n = Rs.manifest.toLowerCase(), o = "3d/3dmodel.model", r = (l) => l.replace(/^\/+/, "").toLowerCase(), s = (l) => {
    if (l > Bc)
      throw new Error(g("The credits in this 3MF (Metadata/attribution.json) are too large to read. Nothing was imported, so that no credit is lost."));
    return !0;
  }, i = lc(e, { filter: (l) => r(l.name) === o || r(l.name) === n && s(l.originalSize) }), a = (l) => Object.entries(i).find(([b]) => r(b) === l)?.[1], c = a(n);
  return c && Ad(c, Ks(a(o) ?? new Uint8Array()), t);
}
function zd(e) {
  const t = Pu({ positions: new Float32Array(e.positions), indices: new Uint32Array(e.indices) });
  if (!Ru(t).watertight)
    return !1;
  const n = t.vertices, o = t.triangles;
  let r = 0;
  for (let s = 0; s < o.length; s += 3) {
    const i = o[s] * 3, a = o[s + 1] * 3, c = o[s + 2] * 3;
    r += n[i] * (n[a + 1] * n[c + 2] - n[a + 2] * n[c + 1]) - n[i + 1] * (n[a] * n[c + 2] - n[a + 2] * n[c]) + n[i + 2] * (n[a] * n[c + 1] - n[a + 1] * n[c]);
  }
  return r > 0;
}
function Ud(e) {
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
function Vd(e, t) {
  oi(e, "OBJ");
  const n = new TextDecoder().decode(e), o = t ? Ud(t) : /* @__PURE__ */ new Map(), r = [], s = [], i = [];
  let a, c = "", l, b = !1;
  const w = () => (a || (a = { name: c, positions: [], indices: [] }, l && o.has(l) && (a.color = o.get(l)), i.push(a)), a), $ = (S) => {
    const y = Number(S.split("/")[0]), L = y < 0 ? r.length / 3 + y : y - 1;
    if (!Number.isInteger(y) || y === 0 || L < 0 || L >= r.length / 3)
      throw new Error(g("The OBJ file has a face that references a missing vertex."));
    return L;
  };
  for (const S of n.split(/\r?\n/)) {
    const y = S.replace(/#.*/, "").trim();
    if (!y)
      continue;
    const [L, ...N] = y.split(/\s+/);
    if (L === "v") {
      const C = N.map(Number);
      if (C.length < 3 || C.slice(0, 3).some((R) => !Number.isFinite(R)))
        throw new Error(g("The OBJ file has an invalid vertex."));
      if (r.push(C[0], C[1], C[2]), s.push(C.length >= 6 && C.slice(3, 6).every(Number.isFinite) ? C.slice(3, 6) : void 0), r.length > Yn * 4)
        throw new Error(g`The ${"OBJ"} file has invalid or excessive triangle data.`);
    } else if (L === "o" || L === "g") {
      const C = N.join(" ").trim();
      a && a.positions.length && (a = void 0), c = C, a && (a.name = C);
    } else if (L === "usemtl")
      l = N.join(" "), a && a.positions.length && o.has(l) && a.color !== o.get(l) ? a = void 0 : a && !a.positions.length && o.has(l) && (a.color = o.get(l));
    else if (L === "f") {
      const C = N.map($);
      if (C.length < 3)
        continue;
      const R = w();
      b = !0;
      for (let F = 1; F + 1 < C.length; F++)
        for (const v of [C[0], C[F], C[F + 1]]) {
          R.positions.push(r[3 * v], r[3 * v + 1], r[3 * v + 2]);
          const j = s[v];
          j && (R.colorSum ?? (R.colorSum = [0, 0, 0]), R.colorCount = (R.colorCount ?? 0) + 1, j.forEach((X, ee) => R.colorSum[ee] += X));
        }
      if (R.positions.length > Yn)
        throw new Error(g`The ${"OBJ"} file has invalid or excessive triangle data.`);
    }
  }
  if (!b)
    throw new Error(g`The ${"OBJ"} file has no triangles.`);
  return ri(i.map(({ colorSum: S, colorCount: y, ...L }) => ({ ...L, ...!L.color && S && y ? { color: ni(...S.map((N) => N / y * 255)) } : {} })), "OBJ");
}
function Jd(e, t = "model.mtl") {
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
function vm(e, t, n = []) {
  const { obj: o, mtl: r } = Jd(e, `${t}.mtl`);
  return gr({ [`${t}.obj`]: Ht(n.map((s) => `# ${s}
`).join("") + o), [`${t}.mtl`]: Ht(r) });
}
const Fs = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }, qd = {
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
}, is = (e) => Object.hasOwn(Fs, e), Nt = (e) => new Error(g`The PLY file cannot be read: ${e}`);
function Kd(e) {
  oi(e, "PLY");
  const t = new TextDecoder("latin1").decode(e.subarray(0, Math.min(e.length, 1048576))), n = t.search(/^end_header[ \t]*\r?$/m);
  if (!/^﻿?ply\r?\n/.test(t) || n < 0)
    throw Nt("no ply header");
  const o = t.indexOf(`
`, n) + 1;
  let r;
  const s = [];
  for (const oe of t.slice(0, o).split(/\r?\n/).map((ce) => ce.trim()).slice(1)) {
    if (!oe || oe === "end_header" || /^(comment|obj_info)\b/.test(oe))
      continue;
    const ce = oe.split(/\s+/);
    if (ce[0] === "format") {
      if (!["ascii", "binary_little_endian", "binary_big_endian"].includes(ce[1]) || ce[2] !== "1.0")
        throw Nt(oe);
      r = ce[1];
    } else if (ce[0] === "element") {
      const te = Number(ce[2]);
      if (ce.length !== 3 || !Number.isSafeInteger(te) || te < 0)
        throw Nt(oe);
      s.push({ name: ce[1], count: te, properties: [] });
    } else if (ce[0] === "property") {
      const te = s.at(-1);
      if (!te)
        throw Nt(oe);
      if (ce[1] === "list") {
        if (ce.length !== 5 || !is(ce[2]) || !is(ce[3]))
          throw Nt(oe);
        te.properties.push({ kind: "list", countType: ce[2], itemType: ce[3], name: ce[4] });
      } else {
        if (ce.length !== 3 || !is(ce[1]))
          throw Nt(oe);
        te.properties.push({ kind: "scalar", type: ce[1], name: ce[2] });
      }
    } else
      throw Nt(oe);
  }
  if (!r)
    throw Nt("no format");
  const i = s.find((oe) => oe.name === "vertex"), a = s.find((oe) => oe.name === "face");
  if (!i?.count || !a?.count)
    throw Nt(g("it needs vertex and face elements"));
  if (i.count * 3 > Yn * 4)
    throw new Error(g`The ${"PLY"} file has invalid or excessive triangle data.`);
  const c = (oe) => i.properties.findIndex((ce) => ce.kind === "scalar" && ce.name === oe), [l, b, w, $, S, y] = ["x", "y", "z", "red", "green", "blue"].map(c);
  if (l < 0 || b < 0 || w < 0)
    throw Nt(g("vertices need x, y and z"));
  const L = a.properties.findIndex((oe) => oe.kind === "list" && (oe.name === "vertex_indices" || oe.name === "vertex_index"));
  if (L < 0)
    throw Nt(g("faces need vertex_indices"));
  const N = r === "ascii" ? new TextDecoder().decode(e.subarray(o)).split(/\s+/).filter(Boolean) : void 0, C = new DataView(e.buffer, e.byteOffset, e.byteLength), R = r === "binary_little_endian";
  let F = 0, v = o;
  const j = (oe) => {
    let ce;
    if (N) {
      if (F >= N.length)
        throw Nt(g("the data ends early"));
      ce = Number(N[F++]);
    } else {
      if (v + Fs[oe] > C.byteLength)
        throw Nt(g("the data ends early"));
      ce = qd[oe](C, v, R), v += Fs[oe];
    }
    if (!Number.isFinite(ce))
      throw Nt(g("a value is not a number"));
    return ce;
  }, X = [], ee = new Float64Array(i.count * 3), W = [0, 0, 0];
  let q = 0;
  const Y = $ >= 0 && i.properties[$].type.startsWith("float") ? 255 : 1;
  for (const oe of s)
    for (let ce = 0; ce < oe.count; ce++) {
      const te = [];
      let ue;
      for (const [u, h] of oe.properties.entries()) {
        if (h.kind === "scalar") {
          te[u] = j(h.type);
          continue;
        }
        const p = j(h.countType);
        if (!Number.isSafeInteger(p) || p < 0 || p > 1e6)
          throw Nt(g("a list has an invalid length"));
        const f = [];
        for (let M = 0; M < p; M++)
          f.push(j(h.itemType));
        oe === a && u === L && (ue = f);
      }
      if (oe === i)
        ee.set([te[l], te[b], te[w]], 3 * ce), $ >= 0 && S >= 0 && y >= 0 && (W[0] += te[$] * Y, W[1] += te[S] * Y, W[2] += te[y] * Y, q++);
      else if (oe === a && ue) {
        if (ue.some((u) => !Number.isInteger(u) || u < 0 || u >= i.count))
          throw new Error(g("The PLY file has a face that references a missing vertex."));
        for (let u = 1; u + 1 < ue.length; u++)
          for (const h of [ue[0], ue[u], ue[u + 1]])
            X.push(ee[3 * h], ee[3 * h + 1], ee[3 * h + 2]);
        if (X.length > Yn)
          throw new Error(g`The ${"PLY"} file has invalid or excessive triangle data.`);
      }
    }
  return ri([{ name: "", positions: X, indices: [], ...q ? { color: ni(W[0] / q, W[1] / q, W[2] / q) } : {} }], "PLY");
}
const Yd = { micron: 1e-3, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1e3 }, Un = `(?:[^<>"']|"[^"<]*"|'[^'<]*')*`;
function dt(e, t) {
  for (const n of e.matchAll(/(?:^|\s)([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    if (n[1] === t)
      return n[2] ?? n[3];
}
const Gd = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function as(e) {
  if (e === void 0)
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length !== 12 || t.some((n) => !Number.isFinite(n)))
    throw new Error(g("The 3MF file has an invalid transform."));
  return [t[0], t[3], t[6], t[9], t[1], t[4], t[7], t[10], t[2], t[5], t[8], t[11]];
}
function Wd(e, t) {
  const n = new Array(12).fill(0);
  for (let o = 0; o < 3; o++) {
    for (let r = 0; r < 3; r++)
      n[o * 4 + r] = e[o * 4] * t[r] + e[o * 4 + 1] * t[4 + r] + e[o * 4 + 2] * t[8 + r];
    n[o * 4 + 3] = e[o * 4] * t[3] + e[o * 4 + 1] * t[7] + e[o * 4 + 2] * t[11] + e[o * 4 + 3];
  }
  return n;
}
const Ca = (e) => e[0] * (e[5] * e[10] - e[6] * e[9]) - e[1] * (e[4] * e[10] - e[6] * e[8]) + e[2] * (e[4] * e[9] - e[5] * e[8]), Xd = (e) => e && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e) ? e.slice(0, 7).toLowerCase() : void 0;
function Zd(e) {
  oi(e, "3MF");
  let t;
  try {
    t = lc(e);
  } catch {
    throw new Error(g("The 3MF file is not a readable ZIP archive."));
  }
  const n = (y) => `/${y.replace(/^\/+/, "")}`.toLowerCase(), o = new Map(Object.keys(t).map((y) => [n(y), y])), r = (y) => {
    const L = o.get(n(y));
    return L === void 0 ? void 0 : new TextDecoder().decode(t[L]);
  };
  let s;
  const i = r("_rels/.rels");
  if (i)
    for (const y of i.matchAll(/<Relationship\b([^>]*)\/?>/gi)) {
      const L = dt(y[1], "Target");
      if (L && /3dmodel$/.test(dt(y[1], "Type") ?? "") && o.has(n(L))) {
        s = L;
        break;
      }
    }
  if (s ?? (s = o.has(n("3D/3dmodel.model")) ? "3D/3dmodel.model" : void 0), !s || r(s) === void 0)
    throw new Error(g("The 3MF file has no 3D model part."));
  const a = /* @__PURE__ */ new Map(), c = (y) => {
    const L = a.get(n(y));
    if (L)
      return L;
    const N = r(y);
    if (N === void 0)
      throw new Error(g`The 3MF file is missing the model part ${y}.`);
    const C = new RegExp(`<model\\b(${Un})>`, "i").exec(N)?.[1] ?? "", R = Yd[dt(C, "unit") ?? "millimeter"];
    if (R === void 0)
      throw new Error(g("The 3MF file uses an unsupported unit."));
    const F = [...C.matchAll(/(?:^|\s)xmlns:([A-Za-z_][\w.-]*)\s*=\s*"([^"]*)"/g)].find((q) => q[2] === "http://schemas.microsoft.com/3dmanufacturing/production/2015/06")?.[1], v = /* @__PURE__ */ new Map();
    for (const q of N.matchAll(new RegExp(`<(?:[\\w]+:)?(basematerials|colorgroup)\\b(${Un})>([\\s\\S]*?)</(?:[\\w]+:)?\\1\\s*>`, "gi"))) {
      const Y = dt(q[2], "id");
      Y && v.set(Y, [...q[3].matchAll(new RegExp(`<(?:[\\w]+:)?(?:base|color)\\b(${Un})/?>`, "gi"))].map((oe) => Xd(dt(oe[1], "displaycolor") ?? dt(oe[1], "color")) ?? ""));
    }
    const j = (q, Y) => q === void 0 ? void 0 : v.get(q)?.[Number(Y ?? 0)] || void 0, X = /* @__PURE__ */ new Map();
    for (const q of N.matchAll(new RegExp(`<object\\b(${Un})>([\\s\\S]*?)</object\\s*>`, "gi"))) {
      const Y = dt(q[1], "id");
      if (!Y)
        continue;
      const oe = { name: dt(q[1], "name") !== void 0 ? Gd(dt(q[1], "name")) : void 0, color: j(dt(q[1], "pid"), dt(q[1], "pindex")) }, ce = /<mesh\b[^>]*>([\s\S]*?)<\/mesh\s*>/i.exec(q[2])?.[1];
      if (ce !== void 0) {
        const te = [];
        for (const h of ce.matchAll(/<vertex\b([^>]*)\/?\s*>/gi))
          te.push(...["x", "y", "z"].map((p) => Number(dt(h[1], p))));
        if (te.some((h) => !Number.isFinite(h)))
          throw new Error(g("The 3MF file has invalid vertex coordinates."));
        const ue = [], u = [];
        for (const h of ce.matchAll(/<triangle\b([^>]*)\/?\s*>/gi)) {
          const p = ["v1", "v2", "v3"].map((f) => Number(dt(h[1], f)));
          if (p.some((f) => !Number.isInteger(f) || f < 0 || f >= te.length / 3))
            throw new Error(g("The 3MF file has a triangle that references a missing vertex."));
          if (ue.push(p), u.push(j(dt(h[1], "pid") ?? dt(q[1], "pid"), dt(h[1], "p1"))), ue.length * 9 > Yn)
            throw new Error(g`The ${"3MF"} file has invalid or excessive triangle data.`);
        }
        oe.mesh = { vertices: te, triangles: ue, colors: u };
      } else {
        const te = /<components\b[^>]*>([\s\S]*?)<\/components\s*>/i.exec(q[2])?.[1] ?? "";
        oe.components = [...te.matchAll(new RegExp(`<component\\b(${Un})>`, "gi"))].map((ue) => ({ objectId: dt(ue[1], "objectid") ?? "", ...F && dt(ue[1], `${F}:path`) ? { path: dt(ue[1], `${F}:path`) } : {}, transform: as(dt(ue[1], "transform")) }));
      }
      X.set(Y, oe);
    }
    const ee = new RegExp(`<build\\b${Un}(?:/\\s*>|>([\\s\\S]*?)</build\\s*>)`, "i").exec(N), W = { unit: R, objects: X, ...ee ? { build: ee[1] ?? "" } : {}, ...F ? { pathAttribute: `${F}:path` } : {} };
    return a.set(n(y), W), W;
  }, l = c(s), b = [];
  let w = 0;
  const $ = (y, L, N, C, R) => {
    if (R > 64)
      throw new Error(g("The 3MF file nests components too deeply."));
    const F = L ? c(L) : l, v = F.objects.get(y);
    if (!v)
      throw new Error(g`The 3MF file references a missing object ${y}.`);
    if (C.color ?? (C.color = v.color), v.components) {
      for (const W of v.components)
        $(W.objectId, W.path ?? L, Wd(N, W.transform), C, R + 1);
      return;
    }
    const j = v.mesh, X = Ca(N) < 0, ee = l.unit;
    if (Ca(N) === 0)
      throw new Error(g("The 3MF file has an invalid transform."));
    if (C.color ?? (C.color = j.colors.find(Boolean)), w += j.triangles.length, w * 9 > Yn)
      throw new Error(g`The ${"3MF"} file has invalid or excessive triangle data.`);
    for (const [W, q, Y] of j.triangles)
      for (const oe of X ? [W, Y, q] : [W, q, Y]) {
        const ce = j.vertices[3 * oe], te = j.vertices[3 * oe + 1], ue = j.vertices[3 * oe + 2];
        C.positions.push((N[0] * ce + N[1] * te + N[2] * ue + N[3]) * ee, (N[4] * ce + N[5] * te + N[6] * ue + N[7]) * ee, (N[8] * ce + N[9] * te + N[10] * ue + N[11]) * ee);
      }
  }, S = l.build !== void 0 ? [...l.build.matchAll(new RegExp(`<item\\b(${Un})>`, "gi"))].map((y) => ({ objectId: dt(y[1], "objectid") ?? "", path: l.pathAttribute ? dt(y[1], l.pathAttribute) : void 0, transform: as(dt(y[1], "transform")) })) : [...l.objects.keys()].map((y) => ({ objectId: y, path: void 0, transform: as(void 0) }));
  for (const y of S) {
    const N = { name: (y.path ? c(y.path) : l).objects.get(y.objectId)?.name?.trim() || g`Object ${y.objectId}`, positions: [], indices: [], ...y.path ? {} : { objectId: y.objectId } };
    $(y.objectId, y.path, y.transform, N, 0), b.push(N);
  }
  return ri(b, "3MF");
}
const ht = 1e-3, Hd = 1e-3, rr = 1e-6, cs = 1e-9, ls = 1e-12, Qd = 1e-6, us = 1e-9, Tt = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), lo = (e, t) => {
  const o = e.trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || t;
  return /^[a-zA-Z_]/.test(o) ? o : `_${o}`;
}, lt = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : e;
  return Number(t.toFixed(9)).toString();
}, Vn = (e) => `${lt(e[0])} ${lt(e[1])} ${lt(e[2])}`;
function eh(e) {
  const t = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());
  return t ? `${lt(parseInt(t[1], 16) / 255)} ${lt(parseInt(t[2], 16) / 255)} ${lt(parseInt(t[3], 16) / 255)} 1` : "0.8 0.8 0.8 1";
}
function th(e, t) {
  const n = e.indices.length / 3, o = new Uint8Array(84 + n * 50), r = new DataView(o.buffer);
  o.set(new TextEncoder().encode("CrispCAD URDF | metres")), r.setUint32(80, n, !0);
  const s = e.positions, i = e.indices, a = t[0], c = t[1], l = t[2];
  let b = 84;
  for (let w = 0; w < i.length; w += 3) {
    const $ = i[w] * 3, S = i[w + 1] * 3, y = i[w + 2] * 3, L = s[$] * ht - a, N = s[$ + 1] * ht - c, C = s[$ + 2] * ht - l, R = s[S] * ht - a, F = s[S + 1] * ht - c, v = s[S + 2] * ht - l, j = s[y] * ht - a, X = s[y + 1] * ht - c, ee = s[y + 2] * ht - l, W = R - L, q = F - N, Y = v - C, oe = j - L, ce = X - N, te = ee - C, ue = q * te - Y * ce, u = Y * oe - W * te, h = W * ce - q * oe, p = Math.hypot(ue, u, h) || 1;
    r.setFloat32(b, ue / p, !0), r.setFloat32(b + 4, u / p, !0), r.setFloat32(b + 8, h / p, !0), r.setFloat32(b + 12, L, !0), r.setFloat32(b + 16, N, !0), r.setFloat32(b + 20, C, !0), r.setFloat32(b + 24, R, !0), r.setFloat32(b + 28, F, !0), r.setFloat32(b + 32, v, !0), r.setFloat32(b + 36, j, !0), r.setFloat32(b + 40, X, !0), r.setFloat32(b + 44, ee, !0), b += 50;
  }
  return o;
}
const nh = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
};
function rh(e, t, n = {}) {
  const o = t.filter((u) => !u.reference && !u.hole && u.indices.length > 0);
  if (!o.length)
    throw new Error(g("The design has no solid triangles to export"));
  const r = lo(n.name ?? e.title ?? "robot", "robot"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = on().densityKgM3, a = /* @__PURE__ */ new Set(["world"]), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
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
  }).map((u) => u.id), S = /* @__PURE__ */ new Set(), y = [], L = [], N = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), R = (u, h) => {
    const p = e.nodes[u.bodyA], f = e.nodes[u.bodyB], M = h ? f : p, T = h ? u.anchorB : u.anchorA, O = h ? u.axisB : u.axisA, G = M ? Pn(T, M.transform) : T, z = M ? Zt(O, M.transform.rotation) : O, Z = nh(h ? [-z[0], -z[1], -z[2]] : z);
    return {
      anchorM: [G[0] * ht, G[1] * ht, G[2] * ht],
      axisWorld: Z
    };
  };
  for (const u of $) {
    if (S.has(u))
      continue;
    S.add(u), y.push(u), C.set(u, [0, 0, 0]);
    const h = [u];
    for (; h.length; ) {
      const p = h.shift();
      for (const f of w.get(p) ?? []) {
        if (S.has(f.other))
          continue;
        S.add(f.other), N.add(f.joint.id);
        const { anchorM: M, axisWorld: T } = R(f.joint, f.reversed);
        C.set(f.other, M), L.push({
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
  const F = b.filter((u) => !N.has(u.id)).map((u) => u.id), v = Ys(o), j = new Map(v.map((u) => [u.id, u])), X = {}, ee = [], W = ['<?xml version="1.0" encoding="UTF-8"?>'];
  if (n.credits?.length)
    for (const u of n.credits)
      W.push(`<!-- ${u.replace(/--/g, "- -")} -->`);
  F.length && W.push(`<!-- Note: URDF is a kinematic tree; closed-loop joints omitted: ${F.map((u) => u.replace(/--/g, "- -")).join(", ")} -->`), W.push(`<robot name="${Tt(r)}">`);
  const q = y.length > 1;
  q && W.push('  <link name="world"/>');
  let Y = 0;
  for (const u of o) {
    const h = c.get(u.id), p = C.get(u.id) ?? [0, 0, 0], f = `${s}/${h}.stl`;
    X[f] = th(u, p);
    const M = e.nodes[u.id], T = M?.physics?.densityKgM3 ?? i, O = M?.physics?.massOverride, G = j.get(u.id), z = G ? Gs(G, T) : null, Z = z ? Math.max(cs, Math.abs(z.massG) * Hd) : cs, J = O?.massKg !== void 0 ? Math.max(cs, O.massKg) : Z;
    Y += J;
    const ne = O?.centerOfMassMm && M ? Pn(O.centerOfMassMm, M.transform) : z ? z.centroidMm : null, re = ne ? [
      ne[0] * ht - p[0],
      ne[1] * ht - p[1],
      ne[2] * ht - p[2]
    ] : [0, 0, 0];
    let Q = z?.inertiaKgMm2;
    if (O?.inertiaKgMm2 && M) {
      const [Me, U, me] = O.inertiaKgMm2, ye = Zt([1, 0, 0], M.transform.rotation), ge = Zt([0, 1, 0], M.transform.rotation), xe = Zt([0, 0, 1], M.transform.rotation);
      Q = [0, 1, 2].map((Ie) => [0, 1, 2].map((ve) => ye[Ie] * Me * ye[ve] + ge[Ie] * U * ge[ve] + xe[Ie] * me * xe[ve]));
    } else if (O?.massKg !== void 0 && Q && Z > 0) {
      const Me = J / Z;
      Q = Q.map((U) => U.map((me) => me * Me));
    }
    const se = Math.max(ls, (Q?.[0]?.[0] ?? 0) * rr), pe = Math.max(ls, (Q?.[1]?.[1] ?? 0) * rr), De = Math.max(ls, (Q?.[2]?.[2] ?? 0) * rr), qe = (Q?.[0]?.[1] ?? 0) * rr, B = (Q?.[0]?.[2] ?? 0) * rr, _ = (Q?.[1]?.[2] ?? 0) * rr;
    W.push(`  <link name="${Tt(h)}">`), W.push("    <inertial>"), W.push(`      <origin xyz="${Vn(re)}" rpy="0 0 0"/>`), W.push(`      <mass value="${lt(J)}"/>`), W.push(`      <inertia ixx="${lt(se)}" ixy="${lt(qe)}" ixz="${lt(B)}" iyy="${lt(pe)}" iyz="${lt(_)}" izz="${lt(De)}"/>`), W.push("    </inertial>"), W.push("    <visual>"), W.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), W.push(`      <material name="${Tt(h)}_mat"><color rgba="${eh(u.color)}"/></material>`), W.push("    </visual>");
    const V = M?.physics?.collisionMode ?? "compound";
    if (V === "box") {
      const Me = [
        (u.bounds.min[0] + u.bounds.max[0]) * 0.5 * ht - p[0],
        (u.bounds.min[1] + u.bounds.max[1]) * 0.5 * ht - p[1],
        (u.bounds.min[2] + u.bounds.max[2]) * 0.5 * ht - p[2]
      ], U = [
        Math.max(1e-6, (u.bounds.max[0] - u.bounds.min[0]) * ht),
        Math.max(1e-6, (u.bounds.max[1] - u.bounds.min[1]) * ht),
        Math.max(1e-6, (u.bounds.max[2] - u.bounds.min[2]) * ht)
      ];
      W.push("    <collision>"), W.push(`      <origin xyz="${Vn(Me)}" rpy="0 0 0"/>`), W.push(`      <geometry><box size="${Vn(U)}"/></geometry>`), W.push("    </collision>");
    } else V !== "none" && (W.push("    <collision>"), W.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push(`      <geometry><mesh filename="${Tt(f)}"/></geometry>`), W.push("    </collision>"));
    W.push("  </link>"), ee.push({ id: u.id, linkName: h, meshFile: f, massKg: J, originM: p });
  }
  const oe = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map();
  for (const u of L) {
    const h = lo(u.joint.id, "joint");
    let p = h, f = 2;
    for (; oe.has(p); )
      p = `${h}_${f++}`;
    oe.add(p), ce.set(u.joint.id, p), te.set(u.joint.id, u.reversed);
  }
  const ue = [];
  if (q)
    for (const u of y) {
      const h = c.get(u), p = lo(`world_to_${h}`, "world_joint");
      W.push(`  <joint name="${Tt(p)}" type="fixed">`), W.push('    <parent link="world"/>'), W.push(`    <child link="${Tt(h)}"/>`), W.push('    <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push("  </joint>"), ue.push({ id: p, urdfName: p, type: "fixed", parent: "world", child: h });
    }
  for (const u of L) {
    const { joint: h, parentId: p, childId: f, reversed: M, anchorM: T, axisWorld: O } = u, G = c.get(p), z = c.get(f), Z = C.get(p) ?? [0, 0, 0], J = [
      T[0] - Z[0],
      T[1] - Z[1],
      T[2] - Z[2]
    ], ne = ce.get(h.id);
    if (h.kind === "pivot") {
      const se = `${ne}_pivot_x`, pe = `${ne}_pivot_y`;
      for (const _ of [se, pe])
        W.push(`  <link name="${Tt(_)}">`), W.push("    <inertial>"), W.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), W.push(`      <mass value="${lt(Qd)}"/>`), W.push(`      <inertia ixx="${lt(us)}" ixy="0" ixz="0" iyy="${lt(us)}" iyz="0" izz="${lt(us)}"/>`), W.push("    </inertial>"), W.push("  </link>");
      const De = [
        [`${ne}_rx`, G, se, J, [1, 0, 0]],
        [`${ne}_ry`, se, pe, [0, 0, 0], [0, 1, 0]],
        [`${ne}_rz`, pe, z, [0, 0, 0], [0, 0, 1]]
      ], qe = h.coneAngle !== void 0, B = qe ? "revolute" : "continuous";
      for (const [_, V, Me, U, me] of De)
        W.push(`  <joint name="${Tt(_)}" type="${B}">`), W.push(`    <parent link="${Tt(V)}"/>`), W.push(`    <child link="${Tt(Me)}"/>`), W.push(`    <origin xyz="${Vn(U)}" rpy="0 0 0"/>`), W.push(`    <axis xyz="${Vn(me)}"/>`), qe ? W.push(`    <limit lower="${lt(-h.coneAngle)}" upper="${lt(h.coneAngle)}" effort="10" velocity="6"/>`) : W.push('    <limit effort="10" velocity="6"/>'), W.push("  </joint>");
      ue.push({ id: h.id, urdfName: ne, type: "pivot-3dof", parent: G, child: z });
      continue;
    }
    const re = h.limits ? M ? [-h.limits[1], -h.limits[0]] : h.limits : void 0;
    let Q;
    if (h.kind === "fixed" ? Q = "fixed" : h.kind === "slider" ? Q = "prismatic" : Q = re ? "revolute" : "continuous", W.push(`  <joint name="${Tt(ne)}" type="${Q}">`), W.push(`    <parent link="${Tt(G)}"/>`), W.push(`    <child link="${Tt(z)}"/>`), W.push(`    <origin xyz="${Vn(J)}" rpy="0 0 0"/>`), Q !== "fixed" && W.push(`    <axis xyz="${Vn(O)}"/>`), Q === "revolute" && re)
      W.push(`    <limit lower="${lt(re[0])}" upper="${lt(re[1])}" effort="10" velocity="6"/>`);
    else if (Q === "continuous")
      W.push('    <limit effort="10" velocity="6"/>');
    else if (Q === "prismatic") {
      const se = (re ? re[0] : -1e3) * ht, pe = (re ? re[1] : 1e3) * ht;
      W.push(`    <limit lower="${lt(se)}" upper="${lt(pe)}" effort="50" velocity="1"/>`);
    }
    if (h.gearMesh && ce.has(h.gearMesh.joint)) {
      const se = ce.get(h.gearMesh.joint), pe = M !== !!te.get(h.gearMesh.joint) ? -1 : 1, De = h.gearMesh.ratio * pe;
      W.push(`    <mimic joint="${Tt(se)}" multiplier="${lt(De)}" offset="0"/>`);
    }
    W.push("  </joint>"), ue.push({ id: h.id, urdfName: ne, type: Q, parent: G, child: z });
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
      omittedLoopJoints: F,
      totalMassKg: Y
    }
  };
}
function Sm(e, t, n = {}) {
  const { urdf: o, meshes: r, report: s } = rh(e, t, n), i = {
    [`${s.robotName}.urdf`]: Ht(o),
    ...r
  }, a = gr(i);
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(g("The URDF archive exceeds 64 MiB; no export was delivered."));
  return { bytes: a, report: s };
}
const mt = 1e-3, oh = 1e-3, or = 1e-6, fs = 1e-9, ds = 1e-12;
function Xe(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Cr(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function Ia(e, t) {
  let n = e, o = 2;
  for (; t.has(n); )
    n = `${e}_${o++}`;
  return t.add(n), n;
}
function jt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function On(e) {
  return e.map(jt).join(" ");
}
function sh(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16), o = (n >> 16 & 255) / 255, r = (n >> 8 & 255) / 255, s = (n & 255) / 255;
  return `${jt(o)} ${jt(r)} ${jt(s)} 1`;
}
function ih(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function ah(e, t) {
  const { positions: n, indices: o } = e, r = Math.floor(o.length / 3), s = new ArrayBuffer(84 + r * 50), i = new DataView(s), a = new TextEncoder().encode(`CrispCAD MJCF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(s, 0, a.length).set(a), i.setUint32(80, r, !0);
  let c = 84;
  for (let l = 0; l < o.length; l += 3) {
    const b = o[l] * 3, w = o[l + 1] * 3, $ = o[l + 2] * 3, S = n[b] * mt - t[0], y = n[b + 1] * mt - t[1], L = n[b + 2] * mt - t[2], N = n[w] * mt - t[0], C = n[w + 1] * mt - t[1], R = n[w + 2] * mt - t[2], F = n[$] * mt - t[0], v = n[$ + 1] * mt - t[1], j = n[$ + 2] * mt - t[2], X = N - S, ee = C - y, W = R - L, q = F - S, Y = v - y, oe = j - L;
    let ce = ee * oe - W * Y, te = W * q - X * oe, ue = X * Y - ee * q;
    const u = Math.hypot(ce, te, ue);
    u > 0 ? (ce /= u, te /= u, ue /= u) : (ce = 0, te = 0, ue = 0), i.setFloat32(c, ce, !0), c += 4, i.setFloat32(c, te, !0), c += 4, i.setFloat32(c, ue, !0), c += 4, i.setFloat32(c, S, !0), c += 4, i.setFloat32(c, y, !0), c += 4, i.setFloat32(c, L, !0), c += 4, i.setFloat32(c, N, !0), c += 4, i.setFloat32(c, C, !0), c += 4, i.setFloat32(c, R, !0), c += 4, i.setFloat32(c, F, !0), c += 4, i.setFloat32(c, v, !0), c += 4, i.setFloat32(c, j, !0), c += 4, i.setUint16(c, 0, !0), c += 2;
  }
  return new Uint8Array(s);
}
function ch(e, t, n = {}) {
  const o = t.filter((O) => !O.reference && !O.hole && O.indices.length > 0);
  if (!o.length)
    throw new Error(g("There are no solid bodies to export"));
  const r = Cr(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = Lu(e), a = new Map(o.map((O) => [O.id, O])), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  for (const O of o)
    l.set(O.id, Ia(Cr(O.name, `body_${O.id.slice(0, 6)}`), c));
  const b = (e.joints ?? []).filter((O) => a.has(O.bodyA) && a.has(O.bodyB)), w = /* @__PURE__ */ new Map();
  for (const O of o)
    w.set(O.id, []);
  for (const O of b)
    w.get(O.bodyA).push(O), w.get(O.bodyB).push(O);
  const $ = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Set(), L = [], N = [], C = (O) => e.nodes[O]?.physics?.motion === "static", R = [...o.map((O) => O.id)].sort((O, G) => Number(C(G)) - Number(C(O))), F = (O, G) => {
    const z = G ? O.bodyB : O.bodyA, Z = e.nodes[z], J = G ? O.anchorB : O.anchorA, ne = G ? O.axisB : O.axisA, re = Z ? Pn(J, Z.transform) : J, Q = Z ? Zt(ne, Z.transform.rotation) : ne, se = ih(G ? [-Q[0], -Q[1], -Q[2]] : Q);
    return {
      anchorWorldM: [re[0] * mt, re[1] * mt, re[2] * mt],
      axisWorld: se
    };
  };
  for (const O of R) {
    if ($.has(O))
      continue;
    $.add(O), N.push(O);
    const G = [O];
    for (; G.length; ) {
      const z = G.shift();
      for (const Z of w.get(z) ?? []) {
        if (y.has(Z.id))
          continue;
        const J = Z.bodyA === z ? Z.bodyB : Z.bodyA;
        if ($.has(J))
          continue;
        $.add(J), y.add(Z.id);
        const ne = Z.bodyB === z, { anchorWorldM: re, axisWorld: Q } = F(Z, ne), se = S.get(z) ?? [];
        se.push({ joint: Z, parentId: z, childId: J, flipped: ne, anchorWorldM: re, axisWorld: Q }), S.set(z, se), G.push(J);
      }
    }
  }
  for (const O of b)
    y.has(O.id) || L.push(O);
  const v = /* @__PURE__ */ new Map();
  for (const O of N) {
    v.set(O, [0, 0, 0]);
    const G = [O];
    for (; G.length; ) {
      const z = G.pop();
      for (const Z of S.get(z) ?? [])
        v.set(Z.childId, Z.anchorWorldM), G.push(Z.childId);
    }
  }
  const j = Ys(o), X = new Map(j.map((O) => [O.id, O])), ee = on().densityKgM3, W = {}, q = /* @__PURE__ */ new Set(), Y = /* @__PURE__ */ new Map(), oe = [];
  let ce = 0;
  const te = ['<?xml version="1.0" encoding="utf-8"?>'];
  te.push("<!-- Generated by CrispCAD (MJCF / MuJoCo XML) -->");
  for (const O of n.credits ?? [])
    te.push(`<!-- ${O.replace(/--/g, "- -")} -->`);
  te.push(`<mujoco model="${Xe(r)}">`), te.push(`  <compiler angle="radian" meshdir="${Xe(s)}" autolimits="true"/>`), te.push(`  <option gravity="${On(i.gravity)}" timestep="0.005"/>`), te.push("  <asset>");
  for (const O of o) {
    const G = l.get(O.id), z = v.get(O.id) ?? [0, 0, 0], Z = `${G}.stl`;
    W[`${s}/${Z}`] = ah(O, z), te.push(`    <mesh name="${Xe(G)}_mesh" file="${Xe(Z)}"/>`);
  }
  te.push("  </asset>");
  const ue = (O, G, z, Z) => {
    const J = a.get(O), ne = e.nodes[O], re = l.get(O), Q = v.get(O) ?? [0, 0, 0], se = [
      Q[0] - G[0],
      Q[1] - G[1],
      Q[2] - G[2]
    ];
    if (te.push(`${Z}<body name="${Xe(re)}" pos="${On(se)}">`), !z)
      C(O) || te.push(`${Z}  <freejoint name="${Xe(re)}_free"/>`);
    else if (z.joint.kind !== "fixed") {
      const _e = z.joint, Ye = Ia(Cr(_e.control?.port ? `joint_${_e.control.port}` : `${_e.kind}_${re}`, `joint_${_e.id.slice(0, 6)}`), q);
      Y.set(_e.id, Ye);
      const Mt = _e.kind === "hinge" ? "hinge" : _e.kind === "slider" ? "slide" : "ball", wt = [`name="${Xe(Ye)}"`, `type="${Mt}"`, 'pos="0 0 0"'];
      if (Mt !== "ball" && wt.push(`axis="${On(z.axisWorld)}"`), _e.limits && (_e.kind === "hinge" || _e.kind === "slider")) {
        const nt = _e.kind === "slider" ? mt : 1, [Qt, en] = z.flipped ? [-_e.limits[1] * nt, -_e.limits[0] * nt] : [_e.limits[0] * nt, _e.limits[1] * nt];
        wt.push('limited="true"', `range="${jt(Qt)} ${jt(en)}"`);
      } else _e.kind === "pivot" && _e.coneAngle !== void 0 && wt.push('limited="true"', `range="0 ${jt(_e.coneAngle)}"`);
      if (_e.spring && (_e.spring.stiffness > 0 && wt.push(`stiffness="${jt(_e.spring.stiffness)}"`), _e.spring.damping > 0 && wt.push(`damping="${jt(_e.spring.damping)}"`), _e.spring.rest !== void 0)) {
        const nt = (_e.kind === "slider" ? _e.spring.rest * mt : _e.spring.rest) * (z.flipped ? -1 : 1);
        wt.push(`springref="${jt(nt)}"`);
      }
      if (te.push(`${Z}  <joint ${wt.join(" ")}/>`), _e.drive) {
        const nt = jt(_e.drive.maxEffort);
        _e.drive.mode === "position" ? oe.push(`    <position name="${Xe(Ye)}_act" joint="${Xe(Ye)}" kp="20" forcerange="-${nt} ${nt}"/>`) : _e.drive.mode === "velocity" ? oe.push(`    <velocity name="${Xe(Ye)}_act" joint="${Xe(Ye)}" kv="5" forcerange="-${nt} ${nt}"/>`) : oe.push(`    <motor name="${Xe(Ye)}_act" joint="${Xe(Ye)}" ctrlrange="-${nt} ${nt}" forcerange="-${nt} ${nt}"/>`);
      } else if (_e.control?.port) {
        const nt = _e.kind === "slider" ? "10" : "1";
        oe.push(`    <velocity name="${Xe(Ye)}_motor" joint="${Xe(Ye)}" kv="5" forcerange="-${nt} ${nt}"/>`);
      }
    }
    const pe = ne?.physics?.densityKgM3 ?? ee, De = ne?.physics?.massOverride, qe = X.get(O), B = qe ? Gs(qe, pe) : null, _ = B ? Math.max(fs, Math.abs(B.massG) * oh) : fs, V = De?.massKg !== void 0 ? Math.max(fs, De.massKg) : _;
    ce += V;
    const Me = De?.centerOfMassMm && ne ? Pn(De.centerOfMassMm, ne.transform) : B ? B.centroidMm : null, U = Me ? [Me[0] * mt - Q[0], Me[1] * mt - Q[1], Me[2] * mt - Q[2]] : [0, 0, 0];
    let me = B?.inertiaKgMm2;
    if (De?.inertiaKgMm2 && ne) {
      const [_e, Ye, Mt] = De.inertiaKgMm2, wt = Zt([1, 0, 0], ne.transform.rotation), nt = Zt([0, 1, 0], ne.transform.rotation), Qt = Zt([0, 0, 1], ne.transform.rotation);
      me = [0, 1, 2].map((en) => [0, 1, 2].map((Sn) => wt[en] * _e * wt[Sn] + nt[en] * Ye * nt[Sn] + Qt[en] * Mt * Qt[Sn]));
    } else if (De?.massKg !== void 0 && me && _ > 0) {
      const _e = V / _;
      me = me.map((Ye) => Ye.map((Mt) => Mt * _e));
    }
    const ye = Math.max(ds, (me?.[0]?.[0] ?? 0) * or), ge = Math.max(ds, (me?.[1]?.[1] ?? 0) * or), xe = Math.max(ds, (me?.[2]?.[2] ?? 0) * or), Ie = (me?.[0]?.[1] ?? 0) * or, ve = (me?.[0]?.[2] ?? 0) * or, Ne = (me?.[1]?.[2] ?? 0) * or;
    te.push(`${Z}  <inertial pos="${On(U)}" mass="${jt(V)}" fullinertia="${On([ye, ge, xe, Ie, ve, Ne])}"/>`);
    const Fe = ne?.physics?.collisionMode ?? "compound", Ve = ne?.physics?.friction ?? on().friction, He = sh(J.color);
    if (Fe === "none")
      te.push(`${Z}  <geom name="${Xe(re)}_visual" type="mesh" mesh="${Xe(re)}_mesh" rgba="${He}" contype="0" conaffinity="0"/>`);
    else if (Fe === "box") {
      te.push(`${Z}  <geom name="${Xe(re)}_visual" type="mesh" mesh="${Xe(re)}_mesh" rgba="${He}" contype="0" conaffinity="0"/>`);
      const _e = [
        (J.bounds.min[0] + J.bounds.max[0]) * 0.5 * mt - Q[0],
        (J.bounds.min[1] + J.bounds.max[1]) * 0.5 * mt - Q[1],
        (J.bounds.min[2] + J.bounds.max[2]) * 0.5 * mt - Q[2]
      ], Ye = [
        Math.max(1e-5, (J.bounds.max[0] - J.bounds.min[0]) * 0.5 * mt),
        Math.max(1e-5, (J.bounds.max[1] - J.bounds.min[1]) * 0.5 * mt),
        Math.max(1e-5, (J.bounds.max[2] - J.bounds.min[2]) * 0.5 * mt)
      ];
      te.push(`${Z}  <geom name="${Xe(re)}_col" type="box" pos="${On(_e)}" size="${On(Ye)}" friction="${jt(Ve)} 0.005 0.0001" rgba="0 0 0 0"/>`);
    } else
      te.push(`${Z}  <geom name="${Xe(re)}_geom" type="mesh" mesh="${Xe(re)}_mesh" rgba="${He}" friction="${jt(Ve)} 0.005 0.0001"/>`);
    for (const _e of S.get(O) ?? [])
      ue(_e.childId, Q, _e, `${Z}  `);
    te.push(`${Z}</body>`);
  };
  te.push("  <worldbody>"), i.ground !== !1 && te.push(`    <geom name="ground" type="plane" pos="0 0 0" size="2 2 0.01" friction="${jt(i.groundFriction)} 0.005 0.0001" rgba="0.85 0.87 0.9 1"/>`);
  for (const O of N)
    ue(O, [0, 0, 0], void 0, "    ");
  te.push("  </worldbody>");
  const u = /* @__PURE__ */ new Set(), h = [], p = (O, G) => {
    if (O === G || !l.has(O) || !l.has(G))
      return;
    const z = O < G ? `${O}\0${G}` : `${G}\0${O}`;
    u.has(z) || (u.add(z), h.push(`    <exclude body1="${Xe(l.get(O))}" body2="${Xe(l.get(G))}"/>`));
  };
  for (const [O, G] of i.collisionExclusions ?? [])
    p(O, G);
  for (const O of b)
    (O.collideConnected === !1 || i.ignoreJointedCollisions === !0 && O.collideConnected !== !0) && p(O.bodyA, O.bodyB);
  h.length && (te.push("  <contact>"), te.push(...h), te.push("  </contact>"));
  const f = [], M = [], T = [];
  for (const O of L) {
    const G = l.get(O.bodyA), z = l.get(O.bodyB), Z = `loop_${Cr(O.id, "joint")}`;
    if (M.push(O.id), O.kind === "fixed")
      f.push(`    <weld name="${Xe(Z)}" body1="${Xe(G)}" body2="${Xe(z)}"/>`);
    else {
      const { anchorWorldM: J } = F(O, !1), ne = v.get(O.bodyA) ?? [0, 0, 0], re = [
        J[0] - ne[0],
        J[1] - ne[1],
        J[2] - ne[2]
      ];
      f.push(`    <connect name="${Xe(Z)}" body1="${Xe(G)}" body2="${Xe(z)}" anchor="${On(re)}"/>`);
    }
  }
  for (const O of b) {
    if (O.kind !== "hinge" || !O.gearMesh)
      continue;
    const G = Y.get(O.id), z = Y.get(O.gearMesh.joint);
    if (!G || !z)
      continue;
    const Z = `gear_${Cr(O.id, "pair")}`;
    T.push(O.id), f.push(`    <joint name="${Xe(Z)}" joint1="${Xe(z)}" joint2="${Xe(G)}" polycoef="0 ${jt(O.gearMesh.ratio)} 0 0 0"/>`);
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
      totalMassKg: ce
    }
  };
}
function Em(e, t, n = {}) {
  const { xml: o, meshes: r, report: s } = ch(e, t, n), i = { [`${s.modelName}.xml`]: Ht(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: gr(i, { level: 6 }), report: s };
}
const pt = 1e-3, lh = 1e-3, sr = 1e-6, hs = 1e-9, ms = 1e-12;
function Yt(e) {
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
function bt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Ir(e) {
  return e.map(bt).join(" ");
}
function uh(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16);
  return `${bt((n >> 16 & 255) / 255)} ${bt((n >> 8 & 255) / 255)} ${bt((n & 255) / 255)} 1`;
}
function fh(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function dh(e) {
  const { positions: t, indices: n } = e, o = Math.floor(n.length / 3), r = new ArrayBuffer(84 + o * 50), s = new DataView(r), i = new TextEncoder().encode(`CrispCAD SDF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(r, 0, i.length).set(i), s.setUint32(80, o, !0);
  let a = 84;
  for (let c = 0; c < n.length; c += 3) {
    const l = n[c] * 3, b = n[c + 1] * 3, w = n[c + 2] * 3, $ = t[l] * pt, S = t[l + 1] * pt, y = t[l + 2] * pt, L = t[b] * pt, N = t[b + 1] * pt, C = t[b + 2] * pt, R = t[w] * pt, F = t[w + 1] * pt, v = t[w + 2] * pt, j = L - $, X = N - S, ee = C - y, W = R - $, q = F - S, Y = v - y;
    let oe = X * Y - ee * q, ce = ee * W - j * Y, te = j * q - X * W;
    const ue = Math.hypot(oe, ce, te);
    ue > 0 ? (oe /= ue, ce /= ue, te /= ue) : (oe = 0, ce = 0, te = 0), s.setFloat32(a, oe, !0), a += 4, s.setFloat32(a, ce, !0), a += 4, s.setFloat32(a, te, !0), a += 4, s.setFloat32(a, $, !0), a += 4, s.setFloat32(a, S, !0), a += 4, s.setFloat32(a, y, !0), a += 4, s.setFloat32(a, L, !0), a += 4, s.setFloat32(a, N, !0), a += 4, s.setFloat32(a, C, !0), a += 4, s.setFloat32(a, R, !0), a += 4, s.setFloat32(a, F, !0), a += 4, s.setFloat32(a, v, !0), a += 4, s.setUint16(a, 0, !0), a += 2;
  }
  return new Uint8Array(r);
}
function hh(e, t, n = {}) {
  const o = t.filter((C) => !C.reference && !C.hole && C.indices.length > 0);
  if (!o.length)
    throw new Error(g("There are no solid bodies to export"));
  const r = ps(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = new Map(o.map((C) => [C.id, C])), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const C of o)
    c.set(C.id, ja(ps(C.name, `link_${C.id.slice(0, 6)}`), a));
  const l = Ys(o), b = new Map(l.map((C) => [C.id, C])), w = on().densityKgM3, $ = {};
  let S = 0;
  const y = ['<?xml version="1.0" encoding="utf-8"?>'];
  y.push("<!-- Generated by CrispCAD (SDFormat 1.9) -->");
  for (const C of n.credits ?? [])
    y.push(`<!-- ${C.replace(/--/g, "- -")} -->`);
  y.push('<sdf version="1.9">'), y.push(`  <model name="${Yt(r)}">`);
  for (const C of o) {
    const R = c.get(C.id), F = e.nodes[C.id], v = `${s}/${R}.stl`;
    $[v] = dh(C);
    const j = F?.physics?.densityKgM3 ?? w, X = F?.physics?.massOverride, ee = b.get(C.id), W = ee ? Gs(ee, j) : null, q = W ? Math.max(hs, Math.abs(W.massG) * lh) : hs, Y = X?.massKg !== void 0 ? Math.max(hs, X.massKg) : q;
    S += Y;
    const oe = X?.centerOfMassMm && F ? Pn(X.centerOfMassMm, F.transform) : W ? W.centroidMm : null, ce = oe ? [oe[0] * pt, oe[1] * pt, oe[2] * pt] : [0, 0, 0];
    let te = W?.inertiaKgMm2;
    if (X?.inertiaKgMm2 && F) {
      const [z, Z, J] = X.inertiaKgMm2, ne = Zt([1, 0, 0], F.transform.rotation), re = Zt([0, 1, 0], F.transform.rotation), Q = Zt([0, 0, 1], F.transform.rotation);
      te = [0, 1, 2].map((se) => [0, 1, 2].map((pe) => ne[se] * z * ne[pe] + re[se] * Z * re[pe] + Q[se] * J * Q[pe]));
    } else if (X?.massKg !== void 0 && te && q > 0) {
      const z = Y / q;
      te = te.map((Z) => Z.map((J) => J * z));
    }
    const ue = Math.max(ms, (te?.[0]?.[0] ?? 0) * sr), u = Math.max(ms, (te?.[1]?.[1] ?? 0) * sr), h = Math.max(ms, (te?.[2]?.[2] ?? 0) * sr), p = (te?.[0]?.[1] ?? 0) * sr, f = (te?.[0]?.[2] ?? 0) * sr, M = (te?.[1]?.[2] ?? 0) * sr, T = F?.physics?.friction ?? on().friction, O = F?.physics?.collisionMode ?? "compound", G = uh(C.color);
    if (y.push(`    <link name="${Yt(R)}">`), y.push("      <pose>0 0 0 0 0 0</pose>"), y.push("      <inertial>"), y.push(`        <pose>${Ir(ce)} 0 0 0</pose>`), y.push(`        <mass>${bt(Y)}</mass>`), y.push("        <inertia>"), y.push(`          <ixx>${bt(ue)}</ixx><ixy>${bt(p)}</ixy><ixz>${bt(f)}</ixz>`), y.push(`          <iyy>${bt(u)}</iyy><iyz>${bt(M)}</iyz><izz>${bt(h)}</izz>`), y.push("        </inertia>"), y.push("      </inertial>"), y.push(`      <visual name="${Yt(R)}_visual">`), y.push(`        <geometry><mesh><uri>${Yt(v)}</uri></mesh></geometry>`), y.push(`        <material><ambient>${G}</ambient><diffuse>${G}</diffuse></material>`), y.push("      </visual>"), O === "box") {
      const z = (C.bounds.min[0] + C.bounds.max[0]) * 0.5 * pt, Z = (C.bounds.min[1] + C.bounds.max[1]) * 0.5 * pt, J = (C.bounds.min[2] + C.bounds.max[2]) * 0.5 * pt, ne = Math.max(1e-6, (C.bounds.max[0] - C.bounds.min[0]) * pt), re = Math.max(1e-6, (C.bounds.max[1] - C.bounds.min[1]) * pt), Q = Math.max(1e-6, (C.bounds.max[2] - C.bounds.min[2]) * pt);
      y.push(`      <collision name="${Yt(R)}_collision">`), y.push(`        <pose>${Ir([z, Z, J])} 0 0 0</pose>`), y.push(`        <geometry><box><size>${Ir([ne, re, Q])}</size></box></geometry>`), y.push(`        <surface><friction><ode><mu>${bt(T)}</mu><mu2>${bt(T)}</mu2></ode></friction></surface>`), y.push("      </collision>");
    } else O !== "none" && (y.push(`      <collision name="${Yt(R)}_collision">`), y.push(`        <geometry><mesh><uri>${Yt(v)}</uri></mesh></geometry>`), y.push(`        <surface><friction><ode><mu>${bt(T)}</mu><mu2>${bt(T)}</mu2></ode></friction></surface>`), y.push("      </collision>"));
    y.push("    </link>"), F?.physics?.motion === "static" && (y.push(`    <joint name="${Yt(R)}_world_fixed" type="fixed">`), y.push("      <parent>world</parent>"), y.push(`      <child>${Yt(R)}</child>`), y.push("    </joint>"));
  }
  const L = (e.joints ?? []).filter((C) => i.has(C.bodyA) && i.has(C.bodyB)), N = /* @__PURE__ */ new Set();
  for (const C of L) {
    const R = c.get(C.bodyA), F = c.get(C.bodyB), v = ja(ps(C.control?.port ? `joint_${C.control.port}` : `${C.kind}_${R}_${F}`, `joint_${C.id.slice(0, 6)}`), N), j = C.kind === "hinge" ? "revolute" : C.kind === "slider" ? "prismatic" : C.kind === "pivot" ? "ball" : "fixed", X = e.nodes[C.bodyA], ee = X ? Pn(C.anchorA, X.transform) : C.anchorA, W = [ee[0] * pt, ee[1] * pt, ee[2] * pt], q = fh(X ? Zt(C.axisA, X.transform.rotation) : C.axisA);
    if (y.push(`    <joint name="${Yt(v)}" type="${j}">`), y.push(`      <pose>${Ir(W)} 0 0 0</pose>`), y.push(`      <parent>${Yt(R)}</parent>`), y.push(`      <child>${Yt(F)}</child>`), j === "revolute" || j === "prismatic") {
      if (y.push("      <axis>"), y.push(`        <xyz>${Ir(q)}</xyz>`), C.limits) {
        const Y = C.kind === "slider" ? pt : 1;
        y.push("        <limit>"), y.push(`          <lower>${bt(C.limits[0] * Y)}</lower>`), y.push(`          <upper>${bt(C.limits[1] * Y)}</upper>`), C.drive && y.push(`          <effort>${bt(C.drive.maxEffort)}</effort>`), y.push("        </limit>");
      }
      if (C.spring) {
        if (y.push("        <dynamics>"), C.spring.damping > 0 && y.push(`          <damping>${bt(C.spring.damping)}</damping>`), C.spring.stiffness > 0 && y.push(`          <spring_stiffness>${bt(C.spring.stiffness)}</spring_stiffness>`), C.spring.rest !== void 0) {
          const Y = C.kind === "slider" ? C.spring.rest * pt : C.spring.rest;
          y.push(`          <spring_reference>${bt(Y)}</spring_reference>`);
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
      jointCount: L.length,
      totalMassKg: S
    }
  };
}
function Am(e, t, n = {}) {
  const { sdf: o, meshes: r, report: s } = hh(e, t, n), i = { [`${s.modelName}.sdf`]: Ht(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: gr(i, { level: 6 }), report: s };
}
const mn = 1048576, Cm = Object.freeze({ maxFileBytes: 16 * mn, maxProjectJsonBytes: 16 * mn, maxEntries: 4096, maxExpandedBytes: 64 * mn, maxEntryBytes: 16 * mn, maxRatio: 1e3, maxNodes: 2e3, maxStates: 5001, maxDepth: 16, maxMeshCoordinates: 75e4 }), Gc = Object.freeze({ maxFileBytes: 64 * mn, maxProjectJsonBytes: 64 * mn, maxEntries: 4096, maxExpandedBytes: 256 * mn, maxEntryBytes: 64 * mn, maxRatio: 1e3, maxNodes: 1e4, maxStates: 5001, maxDepth: 32, maxMeshCoordinates: 3e6 }), mh = ["com.layerling.project", "com.sketchforge.project"], gs = 4, Vt = (e) => !!e && typeof e == "object" && !Array.isArray(e), un = (e, t = 512) => typeof e == "string" && e.length > 0 && e.length <= t, Ze = (e) => {
  throw new Jt(g`The .lyl file is malformed: ${e}.`);
}, ph = ["x", "z", "elevation", "rotation", "rotationX", "rotationZ"], gh = ["width", "depth", "height"];
function yh(e, t = Gc) {
  if (!e.byteLength)
    throw new Jt(g("The .lyl file is empty."));
  if (e.byteLength > t.maxFileBytes)
    throw new Jt(g`The .lyl file is larger than ${Math.floor(t.maxFileBytes / mn)} MiB.`);
  if (e.find((q) => q > 32) === 123)
    throw new Jt(g("This is a plain-JSON layerling prototype file (format version 0). Open it in layerling and save it again to get a current .lyl file."));
  const o = Fu(e, t), r = o.get("project.json") ?? Ze(g("project.json is missing"));
  if (r.size > t.maxProjectJsonBytes)
    throw new Jt(g`project.json in the .lyl file is larger than ${Math.floor(t.maxProjectJsonBytes / mn)} MiB.`);
  let s;
  try {
    s = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(Gi(e, r)));
  } catch (q) {
    if (q instanceof Jt)
      throw q;
    Ze(g("project.json is not valid JSON"));
  }
  Vt(s) || Ze(g("project.json is not an object"));
  const i = s;
  if (!mh.includes(i.schema))
    throw new Jt(g`The .lyl file is not a layerling project (schema ${String(i.schema).slice(0, 60)}).`);
  const a = i.formatVersion, c = i.minimumReaderVersion ?? a;
  if ((!Number.isInteger(a) || a < 1 || !Number.isInteger(c) || c < 1) && Ze(g("the format version")), a > gs || c > gs)
    throw new Jt(g`The .lyl file needs a reader for format version ${Math.max(a, c)}; CrispCAD reads versions 1 to ${gs}.`);
  const l = Vt(i.metadata) ? i.metadata : {};
  i.assets !== void 0 && !Array.isArray(i.assets) && Ze(g("the asset list"));
  const b = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map();
  for (const q of i.assets ?? []) {
    (!Vt(q) || !un(q.id, 200) || !un(q.kind, 64) || !un(q.path, 400) || !Number.isInteger(q.byteLength) || q.byteLength < 0 || typeof q.sha256 != "string" || !/^[0-9a-f]{64}$/.test(q.sha256)) && Ze(g("an asset record"));
    const Y = q;
    b.has(Y.id) && Ze(g`asset ${Y.id} is listed twice`), Y.path.startsWith("assets/") || Ze(g`asset ${Y.id} lies outside assets/`);
    const oe = o.get(Y.path) ?? Ze(g`asset ${Y.id} is missing`);
    oe.size !== Y.byteLength && Ze(g`asset ${Y.id} has the wrong length`), Y.kind === "attachment" && a < 3 && Ze(g("attachments in a package older than version 3")), b.set(Y.id, Y), w.set(Y.id, oe);
  }
  const $ = /* @__PURE__ */ new Map();
  for (const [q, Y] of w) {
    const oe = Gi(e, Y);
    Ks(oe) !== b.get(q).sha256 && Ze(g`asset ${q} does not match its SHA-256`), (b.get(q).kind === "derived-mesh" || b.get(q).kind === "source") && $.set(q, oe);
  }
  const S = (q) => $.get(q) ?? Ze(g`asset ${q} is not geometry`);
  i.attachments !== void 0 && (Array.isArray(i.attachments) || Ze(g("the attachment list")), a < 3 && i.attachments.length && Ze(g("attachments in a package older than version 3"))), (!Array.isArray(i.states) || !i.states.length) && Ze(g("the state list"));
  const y = i.states;
  if (y.length > t.maxStates)
    throw new Jt(g`The .lyl file has more than ${t.maxStates} undo states.`);
  const L = /* @__PURE__ */ new Set();
  for (const q of y)
    (!Vt(q) || !un(q.id, 200)) && Ze(g("a state")), L.has(q.id) && Ze(g("a state is listed twice")), L.add(q.id);
  let N = i.sceneStateId;
  if (N === void 0 && Vt(i.history) && Array.isArray(i.history.entries) && Number.isInteger(i.history.index)) {
    const q = i.history.entries[i.history.index];
    Vt(q) && (N = q.stateId);
  }
  N === void 0 && y.length === 1 && (N = y[0].id), (!un(N, 200) || !L.has(N)) && Ze(g("the current state is missing"));
  const C = y.find((q) => q.id === N);
  if ((!Array.isArray(C.nodes) || !Array.isArray(C.rootNodeIds)) && Ze(g("the current state has no nodes")), C.nodes.length > t.maxNodes)
    throw new Jt(g`The .lyl file has more than ${t.maxNodes} objects.`);
  const R = /* @__PURE__ */ new Map();
  for (const q of C.nodes) {
    (!Vt(q) || !un(q.nodeId, 1024) || !Vt(q.definition)) && Ze(g("an object node"));
    const Y = q, oe = Y.definition;
    R.has(Y.nodeId) && Ze(g`object ${String(Y.nodeId).slice(0, 80)} is listed twice`), un(oe.kind, 64) || Ze(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} has no kind`);
    for (const te of ph)
      oe[te] !== void 0 && (typeof oe[te] != "number" || !Number.isFinite(oe[te]) || Math.abs(oe[te]) > 1e7) && Ze(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} has an invalid ${te}`);
    for (const te of gh)
      (typeof oe[te] != "number" || !Number.isFinite(oe[te]) || oe[te] < 0 || oe[te] > 1e7) && Ze(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} has an invalid ${te}`);
    if (Y.importedMesh !== void 0) {
      Vt(Y.importedMesh) || Ze(g("an imported mesh record"));
      const te = Y.importedMesh;
      for (const ue of ["meshAssetId", "sourceAssetId"])
        te[ue] !== void 0 && (!un(te[ue], 200) || !b.has(te[ue])) && Ze(g`object ${String(oe.name ?? Y.nodeId).slice(0, 80)} refers to a missing asset`);
    }
    const ce = Y.groupedShapeNodeIds ?? [];
    (!Array.isArray(ce) || ce.some((te) => !un(te, 1024))) && Ze(g("a group member list")), R.set(Y.nodeId, { nodeId: Y.nodeId, objectType: typeof Y.objectType == "string" ? Y.objectType : "native", definition: oe, ...Y.importedMesh ? { importedMesh: Y.importedMesh } : {}, children: ce, raw: Y });
  }
  const F = C.rootNodeIds;
  F.some((q) => typeof q != "string" || !R.has(q)) && Ze(g("a top-level object is missing")), new Set(F).size !== F.length && Ze(g("a top-level object is listed twice"));
  const v = /* @__PURE__ */ new Map();
  for (const q of R.values())
    for (const Y of q.children)
      R.has(Y) || Ze(g`group ${String(q.definition.name ?? q.nodeId).slice(0, 80)} has a missing member`), (v.has(Y) || F.includes(Y)) && Ze(g("an object belongs to two groups")), v.set(Y, q.nodeId);
  const j = (q) => {
    let Y = 0;
    for (let oe = q; oe !== void 0 && !(++Y > t.maxDepth + 1); oe = v.get(oe))
      ;
    return Y;
  };
  for (const q of R.keys())
    if (j(q) > t.maxDepth)
      throw new Jt(g`Groups in the .lyl file nest deeper than ${t.maxDepth} levels (or form a cycle).`);
  const X = /* @__PURE__ */ new Set(), ee = (q) => {
    if (!X.has(q)) {
      X.add(q);
      for (const Y of R.get(q).children)
        ee(Y);
    }
  };
  F.forEach((q) => ee(q));
  for (const q of R.keys())
    X.has(q) || Ze(g("an object belongs to no group and is not top-level"));
  const W = (q) => Array.isArray(q) ? q : [];
  return {
    name: un(l.projectName, 200) ? l.projectName : "",
    formatVersion: a,
    schema: i.schema,
    ...typeof i.createdWithVersion == "string" ? { createdWithVersion: i.createdWithVersion.slice(0, 40) } : {},
    ...typeof l.units == "string" ? { units: l.units } : {},
    roots: F,
    nodes: R,
    assets: b,
    groups: W(i.groups).filter(Vt),
    features: W(i.features).filter(Vt),
    sketches: W(i.sketches).length,
    exactCad: W(i.exactCad).length,
    attachments: W(i.attachments).length,
    states: y.length,
    workplanes: W(i.workplanes).filter((q) => Vt(q) && q.kind !== "base").length,
    editor: Vt(i.editor) ? i.editor : void 0,
    thumbnail: o.has("thumbnail.png"),
    asset: S
  };
}
const Wc = [1, 0, 0, 0, 1, 0, 0, 0, 1], mr = (e, t) => {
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
const Bs = [1, 0, 0, 0, 0, -1, 0, 1, 0], bh = (e) => Co(Bs, e), Kn = (e) => Math.abs(e) < 1e-9 ? 0 : Number(e.toFixed(9)), wh = { origin: [0, 0, 0], R: Wc, scale: [1, 1, 1] }, et = (e, t, n = 0) => typeof e[t] == "number" && Number.isFinite(e[t]) ? e[t] : n, xh = (e) => typeof e.color == "string" && /^#[0-9a-fA-F]{6}$/.test(e.color) ? e.color.toLowerCase() : "#9aa7b4", Mh = (e, t) => (typeof e.name == "string" && e.name.trim() ? e.name.trim() : t).replace(/[\u0000-\u001f]/g, " ").slice(0, 150), $h = /* @__PURE__ */ new Set(["id", "name", "kind", "color", "x", "z", "elevation", "size", "width", "depth", "height", "rotation", "rotationX", "rotationZ", "locked", "hidden", "hole", "steps", "segments", "transparent"]), Hc = (e) => e == null || e === !1 || e === 0 || e === "" || Array.isArray(e) && !e.length || typeof e == "object" && e !== null && !Array.isArray(e) && !Object.keys(e).length, Gt = (e, t) => {
  const n = uc(e);
  return fc({ ...n, values: { ...n.values, ...t } });
}, bn = 32, kh = {
  box: { keys: ["radius"], build: (e, t, n, o) => ({ node: { kind: "box", size: [t, o, n] } }) },
  cylinder: { keys: [], build: (e, t, n, o, r) => Math.abs(t - o) < 1e-9 ? { node: { kind: "cylinder", radius: t / 2, height: n, segments: 64 } } : r(Gt("ellipse", { width: t, depth: o, height: n, segments: bn })) },
  ellipse: { keys: [], build: (e, t, n, o, r) => r(Gt("ellipse", { width: t, depth: o, height: n, segments: bn })) },
  sphere: { keys: [], build: (e, t, n, o) => ({ node: { kind: "sphere", radius: t / 2, segments: 48 }, scale: [1, o / t, n / t] }) },
  cone: { keys: ["topRadius", "baseRadius"], build: (e, t, n, o, r) => {
    const s = et(e, "baseRadius", t / 2), i = s > 0 ? et(e, "topRadius", 0) / s * t / 2 : 0, a = i > 1e-9 ? r(Gt("frustum", { bottomDiameter: t, topDiameter: 2 * i, height: n, segments: bn })) : r(Gt("cone", { diameter: t, height: n, segments: bn }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  halfSphere: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Gt("hemisphere", { radius: t / 2, profileSegments: 16, segments: bn }));
    return s && { ...s, scale: [1, o / t, n / (t / 2)] };
  } },
  paraboloid: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Gt("paraboloid", { diameter: t, height: n, profileSegments: 16, segments: bn }));
    return s && { ...s, scale: [1, o / t, 1] };
  } },
  torus: { keys: ["torusTubeRatio"], build: (e, t, n, o, r) => {
    const s = n / 2, i = t / 2 - s;
    if (!(i > s * 0.05))
      return;
    const a = r(Gt("torus", { majorRadius: i, tubeRadius: s, segments: bn, tubeSegments: 24 }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  tube: { keys: ["bevel"], build: (e, t, n, o, r) => {
    const s = et(e, "bevel", t / 4);
    if (!(s > 0 && s < t / 2))
      return;
    const i = r(Gt("tube", { outerDiameter: t, wallThickness: s, height: n, segments: bn }));
    return i && { ...i, scale: [1, o / t, 1] };
  } },
  polygon: { keys: ["sides", "polygonRoof"], build: (e, t, n, o, r) => {
    const s = Math.round(et(e, "sides", 6));
    if (s < 3 || s > 32)
      return;
    const i = r(Gt("polygon", { diameter: 2, height: n, sides: s }));
    if (!i)
      return;
    const a = Array.from({ length: s }, (w, $) => Math.sin(2 * Math.PI * $ / s)), c = Array.from({ length: s }, (w, $) => -Math.cos(2 * Math.PI * $ / s)), l = Math.max(...a) - Math.min(...a), b = Math.max(...c) - Math.min(...c);
    return { ...i, scale: [t / l, o / b, 1] };
  } },
  pyramid: { keys: ["sides", "topWidth", "topDepth"], build: (e, t, n, o, r) => {
    const s = Math.round(et(e, "sides", 4)), i = Math.max(0, et(e, "topWidth", 0)), a = Math.max(0, et(e, "topDepth", 0));
    if (!(s < 3 || s > 32))
      return s === 4 && i === 0 && a === 0 ? r(Gt("pyramid", { width: t, depth: o, height: n })) : { node: Sh(t, o, n, s, i, a), mesh: !0 };
  } },
  roundRoof: { keys: [], build: (e, t, n, o) => ({ node: Eh(t, o, n, Math.max(12, Math.min(64, Math.round(et(e, "segments", bn))))), mesh: !0 }) },
  text: { keys: ["text", "font", "bevel"], build: (e, t, n, o, r) => {
    const s = typeof e.text == "string" ? e.text.replace(/[\u0000-\u001f]/g, " ").trim() : "";
    if (!s || [...s].length > 48)
      return;
    const i = String(e.font ?? "").toLowerCase(), a = /serif/.test(i) ? "serif" : /mono/.test(i) ? "mono" : /block/.test(i) && /^[A-Z0-9 .-]{1,24}$/i.test(s) ? "block" : "sans", c = Math.min(40, Math.max(3, o)), l = Math.min(8, Math.max(0.5, n)), b = uc("text"), w = r(fc({ ...b, text: s, font: a, values: { ...b.values, textHeight: c, textDepth: l } }));
    return w && { ...w, scale: [1, o / c, n / l] };
  } },
  wedge: { keys: [], build: (e, t, n, o, r) => r(Gt("wedge", { width: t, depth: o, height: n })) },
  // Layerling rounds the upright edges only (topBottomFillet rounds top and bottom, listed if set);
  // CrispCAD's rounded-box rounds every edge, so the body is built as a prism mesh of that outline.
  roundedBox: { keys: ["cornerFillet", "roundedBoxQuality"], build: (e, t, n, o) => ({ node: vh(t, o, n, Math.min(Math.max(et(e, "cornerFillet", 0), 0), t / 2, o / 2), Math.max(2, Math.min(32, Math.round(et(e, "roundedBoxQuality", 8))))), mesh: !0 }) },
  slot: { keys: ["bevel"], build: (e, t, n, o, r) => t >= o ? r(Gt("capsule", { length: t, width: o, height: n, segments: 24 })) : void 0 }
};
function vh(e, t, n, o, r) {
  const s = [], i = [[e / 2 - o, t / 2 - o, 0], [-e / 2 + o, t / 2 - o, 90], [-e / 2 + o, -t / 2 + o, 180], [e / 2 - o, -t / 2 + o, 270]];
  for (const [w, $, S] of i)
    for (let y = 0; y <= (o > 0 ? r : 0); y++) {
      const L = (S + 90 * y / r) * Math.PI / 180;
      s.push([w + o * Math.cos(L), $ + o * Math.sin(L)]);
    }
  const a = [], c = s.length, l = -n / 2, b = n / 2;
  for (let w = 0; w < c; w++) {
    const [$, S] = s[w], [y, L] = s[(w + 1) % c];
    a.push(0, 0, b, $, S, b, y, L, b, 0, 0, l, y, L, l, $, S, l, $, S, l, y, L, l, y, L, b, $, S, l, y, L, b, $, S, b);
  }
  return { kind: "mesh", positions: a.map(Kn), indices: jo(a) };
}
function Sh(e, t, n, o, r, s) {
  const i = ($, S) => {
    if (o === 4)
      return [[-$, -S], [$, -S], [$, S], [-$, S]];
    const y = Array.from({ length: o }, (j, X) => [Math.sin(2 * Math.PI * X / o), -Math.cos(2 * Math.PI * X / o)]), L = y.map((j) => j[0]), N = y.map((j) => j[1]), C = (Math.min(...L) + Math.max(...L)) / 2, R = (Math.min(...N) + Math.max(...N)) / 2, F = (Math.max(...L) - Math.min(...L)) / 2 || 1, v = (Math.max(...N) - Math.min(...N)) / 2 || 1;
    return y.map(([j, X]) => [(j - C) / F * $, (X - R) / v * S]);
  }, a = i(e / 2, t / 2), c = -n / 2, l = n / 2, b = [], w = r > 1e-9 && s > 1e-9;
  for (let $ = 0; $ < o; $++) {
    const [S, y] = a[$], [L, N] = a[($ + 1) % o];
    b.push(0, 0, c, L, N, c, S, y, c);
  }
  if (w) {
    const $ = i(r / 2, s / 2);
    for (let S = 0; S < o; S++) {
      const [y, L] = a[S], [N, C] = a[(S + 1) % o], [R, F] = $[S], [v, j] = $[(S + 1) % o];
      b.push(y, L, c, N, C, c, v, j, l, y, L, c, v, j, l, R, F, l), b.push(0, 0, l, R, F, l, v, j, l);
    }
  } else
    for (let $ = 0; $ < o; $++) {
      const [S, y] = a[$], [L, N] = a[($ + 1) % o];
      b.push(S, y, c, L, N, c, 0, 0, l);
    }
  return { kind: "mesh", positions: b.map(Kn), indices: jo(b) };
}
function Eh(e, t, n, o) {
  const r = Array.from({ length: o + 1 }, (y, L) => {
    const N = Math.PI * L / o;
    return [e / 2 * Math.cos(N), -n / 2 + n * Math.sin(N)];
  }), s = -t / 2, i = t / 2, a = 0, c = [], l = (y, L) => {
    for (let v = 0; v < o; v++) {
      const [j, X] = r[v], [ee, W] = r[v + 1];
      L ? c.push(0, y, a, ee, y, W, j, y, X) : c.push(0, y, a, j, y, X, ee, y, W);
    }
    const [N, C] = r[o], [R, F] = r[0];
    L ? c.push(0, y, a, R, y, F, N, y, C) : c.push(0, y, a, N, y, C, R, y, F);
  };
  l(s, !1), l(i, !0);
  for (let y = 0; y < o; y++) {
    const [L, N] = r[y], [C, R] = r[y + 1];
    c.push(L, s, N, L, i, N, C, i, R, L, s, N, C, i, R, C, s, R);
  }
  const [b, w] = r[0], [$, S] = r[o];
  return c.push($, s, S, b, i, w, b, s, w, $, s, S, $, i, S, b, i, w), { kind: "mesh", positions: c.map(Kn), indices: jo(c) };
}
function Ah(e, t) {
  const n = [];
  return e === "box" && et(t, "radius") > 0 && n.push(g("rounded edges")), ["cylinder", "ellipse", "slot"].includes(e) && et(t, "bevel") > 0 && n.push(g("bevelled edges")), e === "roundedBox" && et(t, "topBottomFillet") > 0 && n.push(g("rounded top and bottom")), n;
}
function At(e, t, n, o = 1) {
  const r = e.get(t) ?? { count: 0, names: [] };
  r.count += o, r.names.length < 5 && n && !r.names.includes(n) && r.names.push(n), e.set(t, r);
}
function Ch(e, t) {
  const n = mr(mr(ys("x", et(e, "rotationX")), ys("y", et(e, "rotation"))), ys("z", et(e, "rotationZ"))), o = t.scale, r = Math.abs(o[0] - o[1]) < 1e-9 && Math.abs(o[1] - o[2]) < 1e-9;
  let s = [et(e, "width"), et(e, "height"), et(e, "depth")], i = !0;
  if (r)
    s = [s[0] * o[0], s[1] * o[0], s[2] * o[0]];
  else if (n.every((l) => Math.abs(l) < 1e-9 || Math.abs(Math.abs(l) - 1) < 1e-9)) {
    const l = Zc(n).map(Math.abs), b = Co(l, o);
    s = [s[0] * b[0], s[1] * b[1], s[2] * b[2]];
  } else
    i = !1;
  const a = [et(e, "x") * o[0], (et(e, "elevation") + et(e, "height") / 2) * o[1], et(e, "z") * o[2]];
  return { centre: Xc(t.origin, Co(t.R, a)), R: mr(t.R, n), size: s, scaled: !r || Math.abs(o[0] - 1) > 1e-9, ok: i };
}
function Oa(e, t, n = [1, 1, 1], o = Wc) {
  const r = Us(mr(mr(mr(Bs, t), Zc(Bs)), o));
  return { position: bh(e).map(Kn), rotation: r.map(Kn), scale: n.map((s) => Kn(s)) };
}
function Ih(e) {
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
function jh(e, t) {
  const n = Qc(e), o = n.min.map((a, c) => (a + n.max[c]) / 2), r = n.min.map((a, c) => n.max[c] - a), s = [t[0], t[2], t[1]], i = r.map((a, c) => a > 1e-12 ? s[c] / a : 1);
  return e.map((a, c) => Kn((a - o[c % 3]) * i[c % 3]));
}
const jo = (e) => Array.from({ length: e.length / 3 }, (t, n) => n);
function Oh(e, t) {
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
        const b = [et(n, "baseWidth", NaN), et(n, "baseDepth", NaN), et(n, "baseHeight", NaN)], w = Qc(l), $ = w.min.map((y, L) => w.max[L] - y), S = (y) => b.every((L, N) => !Number.isFinite(L) || Math.abs(L - y[N]) <= 1e-3 * Math.max(1, L));
        if (!S($) && S([$[0], $[2], $[1]]))
          for (let y = 0; y < l.length; y += 3) {
            const L = l[y + 1];
            l[y + 1] = -l[y + 2], l[y + 2] = L;
          }
        return { positions: l };
      }
    } else if (!r)
      return { reason: g`${a.toUpperCase() || "?"} source (import it on its own)` };
  }
  if (r) {
    const i = Ih(e.project.asset(r));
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
  const n = ke();
  return e.fragment.nodes[n] = { ...t, id: n }, n;
}
function Dh(e) {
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
    $h.has(r) || o.includes(r) || r.startsWith("grouped") || r === "groupOperation" || r === "multicolor" || Hc(s) || At(e.simplified, g`setting ${r}`, n);
}
function zs(e, t, n, o, r) {
  const s = e.project.nodes.get(t), i = s.definition, a = String(i.kind), c = Mh(i, a), l = Ch(i, n), b = xh(i), w = i.hole === !0 ? { role: "hole" } : {};
  i.locked === !0 && At(e.simplified, g("lock"), c), i.hidden === !0 && o && At(e.simplified, g("hidden state of a group member"), c);
  const $ = e.project.features.some((v) => v.outputObjectId === i.id && !["group", "boolean-subtraction", "boolean-intersection", "boolean-union"].includes(String(v.type))), S = s.children.length > 0, y = (v) => {
    const j = Oh(e, s);
    if ("reason" in j)
      return At(e.skipped, v ?? j.reason, c), [];
    if (!l.ok)
      return At(e.skipped, g("turned member of a group resized out of proportion"), c), [];
    if (e.coordinates += j.positions.length, e.coordinates > e.limits.maxMeshCoordinates)
      throw new Jt(g`The meshes in the .lyl file have more than ${e.limits.maxMeshCoordinates / 3} vertices.`);
    const X = jh(j.positions, l.size);
    return e.meshes++, v && At(e.simplified, v, c), [uo(e, { kind: "mesh", positions: X, indices: jo(X), name: c, color: b, ...w, transform: Oa(l.centre, l.R) })];
  };
  if (S) {
    const v = String(i.groupOperation ?? "group"), j = e.project.groups.find((ue) => ue.objectId === i.id || ue.nodeId === t), X = String(j?.operation ?? ""), ee = { origin: Xc(l.centre, Co(l.R, [0, -l.size[1] / 2, 0])), R: l.R, scale: [1, 1, 1].map((ue, u) => {
      const h = et(i, ["groupedBaseWidth", "groupedBaseHeight", "groupedBaseDepth"][u], NaN), p = [et(i, "width"), et(i, "height"), et(i, "depth")][u];
      return Number.isFinite(h) && h > 1e-12 ? l.size[u] / h : l.size[u] / Math.max(p, 1e-12);
    }) };
    if (v === "bundle" && !o) {
      if ($)
        return y(g("bundle with a baked edge treatment, kept as a mesh"));
      const ue = ke(), u = [];
      e.groupsOut.push({ id: ue, name: c, members: u, ...r ? { parent: r } : {} }), e.bundles++;
      for (const h of s.children)
        u.push(...zs(e, h, ee, !1, ue));
      return i.hidden === !0 && e.suppressed.push(...u), [];
    }
    const W = v === "intersect" || v === "intersection" || X === "boolean-intersection";
    if ($ || !(v === "group" || v === "bundle" || W))
      return y($ ? g("group with a baked edge treatment, kept as a mesh") : g`group operation ${v}, kept as a mesh`);
    const Y = { nodes: new Set(Object.keys(e.fragment.nodes)), skipped: structuredClone([...e.skipped]), simplified: structuredClone([...e.simplified]), counts: [e.editable, e.meshes, e.groups, e.coordinates] }, oe = s.children.flatMap((ue) => zs(e, ue, ee, !0));
    if (oe.length !== s.children.length || v === "bundle" && s.children.some((ue) => e.project.nodes.get(ue).definition.hole === !0)) {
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
    if (v === "bundle")
      for (const ue of oe)
        delete e.fragment.nodes[ue].role;
    return [uo(e, { kind: "boolean", operation: "union", inputs: oe, ...te ? { useHoleRoles: !0 } : {}, name: c, color: b, ...w, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
  }
  if (s.importedMesh && (s.importedMesh.sourceAssetId || s.importedMesh.meshAssetId) || a === "mesh")
    return Da(e, i, c, []), y($ ? g("baked edge treatment, kept as a mesh") : void 0);
  const L = kh[a];
  if (!L)
    return At(e.skipped, g`shape ${a}`, c), [];
  if (!l.ok)
    return At(e.skipped, g("turned member of a group resized out of proportion"), c), [];
  const [N, C, R] = l.size;
  if (!(N > 0 && C > 0 && R > 0))
    return At(e.skipped, g`${a} without size`, c), [];
  let F;
  try {
    F = L.build(i, N, C, R, Dh(e));
  } catch {
    F = void 0;
  }
  if (!F)
    return At(e.skipped, e.generated ? g`shape ${a} with these settings` : g`shape ${a} (no shape generator in this host)`, c), [];
  Da(e, i, c, L.keys);
  for (const v of Ah(a, i))
    At(e.simplified, `${a}: ${v}`, c);
  return F.version && (e.version = Math.max(e.version, F.version)), F.mesh ? (e.meshes++, e.coordinates += F.node.positions.length) : e.editable++, [uo(e, { ...F.node, name: c, color: b, ...w, transform: Oa(l.centre, l.R, F.scale ?? [1, 1, 1], F.local) })];
}
function Im(e, t, n = {}) {
  const o = n.limits ?? Gc, r = yh(t, o), s = (r.name || e.replace(/^.*[\\/]/, "").replace(/\.(lyl|skf)$/i, "") || "Layerling").slice(0, 150), i = Br(s), a = { project: r, limits: o, ...n.generated ? { generated: n.generated } : {}, fragment: i, skipped: /* @__PURE__ */ new Map(), simplified: /* @__PURE__ */ new Map(), coordinates: 0, editable: 0, meshes: 0, groups: 0, bundles: 0, version: 7, groupsOut: [], suppressed: [] };
  for (const w of r.roots) {
    const $ = zs(a, w, wh, !1);
    i.roots.push(...$), r.nodes.get(w).definition.hidden === !0 && a.suppressed.push(...$);
  }
  for (const w of a.groupsOut)
    for (const $ of w.members)
      i.roots.includes($) || i.roots.push($);
  const c = a.groupsOut.filter((w) => w.members.length || a.groupsOut.some(($) => $.parent === w.id));
  (c.length || a.suppressed.length) && (a.version = Math.max(a.version, 50), i.assembly = { version: 1, ...c.length ? { groups: c.map((w) => ({ id: w.id, name: w.name, members: w.members, ...w.parent ? { parent: w.parent } : {} })) } : {}, ...a.suppressed.length ? { suppressed: [...a.suppressed] } : {} }), i.version = a.version, r.states > 1 && At(a.skipped, g("undo states"), "", r.states - 1), r.sketches && At(a.skipped, g("sketch records"), "", r.sketches), r.exactCad && At(a.skipped, g("exact B-rep records"), "", r.exactCad), r.attachments && At(a.skipped, g("attachments"), "", r.attachments), r.workplanes && At(a.skipped, g("offset workplanes"), "", r.workplanes);
  const l = r.editor ?? {};
  for (const w of ["tapeMeasurements", "savedViews", "cornerRulers", "notes"])
    Hc(l[w]) || At(a.skipped, g`editor state ${w}`, "");
  if (!i.roots.length)
    throw new Jt(g("The .lyl file holds no object CrispCAD can import."));
  const b = (w) => [...w].map(([$, S]) => ({ kind: $, count: S.count, names: S.names }));
  return { fragment: i, report: { project: s, formatVersion: r.formatVersion, ...r.createdWithVersion ? { createdWithVersion: r.createdWithVersion } : {}, bodies: i.roots.length, editable: a.editable, meshes: a.meshes, groups: a.groups, bundles: a.bundles, suppressed: a.suppressed.length, skipped: b(a.skipped), simplified: b(a.simplified) } };
}
function jm(e) {
  const t = [g`Imported ${e.project} (layerling format ${e.formatVersion}): ${e.bodies} bodies; ${e.editable} editable shapes, ${e.meshes} meshes, ${e.groups} groups rebuilt from their parts, ${e.bundles} bundles as assembly groups.`];
  e.suppressed && t.push(g`${e.suppressed} hidden bodies imported suppressed.`);
  const n = (o) => `${o.kind} (${o.count})${o.names.length ? ": " + o.names.join(", ") : ""}`;
  return e.skipped.length && t.push(g("Not carried over:"), ...e.skipped.map((o) => "  " + n(o))), e.simplified.length && t.push(g("Carried over, but without:"), ...e.simplified.map((o) => "  " + n(o))), t.join(`
`);
}
const si = "https://library.ldraw.org", ii = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" }, el = "Not affiliated with or endorsed by LDraw.org. LEGO® and Technic are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this project. LDraw™ is a trademark of the Estate of James Jessiman.", ai = "The LDraw files were combined and converted to a triangle mesh in millimetres (1 LDU = 0.4 mm, Z up) by CrispCAD; vertices were welded, T-junctions split and open loops capped so that each part is a closed solid where possible.", Nh = ["parts/s/", "parts/", "p/48/", "p/8/", "p/", "models/"], Na = (e) => {
  const t = Nh.findIndex((n) => e.startsWith(n));
  return t === 1 ? 0 : t === 0 ? 1 : t < 0 ? 9 : t;
}, Th = (e) => Object.keys(ii).filter((t) => e?.includes(t)), wn = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
function Ta(e) {
  const t = e.filter((i) => i.source === "library").sort((i, a) => Na(i.rel) - Na(a.rel) || i.rel.localeCompare(a.rel)).map((i) => ({
    rel: i.rel,
    title: wn(i.header.title),
    author: wn(i.header.author ?? "unknown"),
    editors: i.header.editors.map(wn),
    license: wn(i.header.license ?? "see CAreadme.txt"),
    licenses: Th(i.header.license),
    url: `${si}/library/${/^Unofficial_/i.test(i.header.org ?? "") ? "unofficial" : "official"}/${i.rel}`
  })), n = /* @__PURE__ */ new Map();
  for (const i of t) {
    const a = /^(.*?)\s*\[([^\]]+)\]$/.exec(i.author);
    a && a[1] && n.set(a[2].toLowerCase(), i.author);
  }
  for (const i of t)
    i.editors = [...new Set(i.editors.map((a) => n.get(a.toLowerCase()) ?? a))].filter((a) => a !== i.author);
  const o = e.filter((i) => i.source === "local").map((i) => ({ name: i.name, title: wn(i.header.title), author: i.header.author ? wn(i.header.author) : null, license: i.header.license ? wn(i.header.license) : null })), r = [...new Set(t.flatMap((i) => [i.author, ...i.editors]))].sort((i, a) => i.localeCompare(a)), s = [...new Set(t.flatMap((i) => i.licenses))];
  return { library: t, local: o, authors: r, licenses: s, unlicensed: t.filter((i) => !i.licenses.includes("CC BY 4.0")).map((i) => i.rel) };
}
function _h(e, { title: t, libraryDate: n = "" }) {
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
const Ph = (e = /* @__PURE__ */ new Date()) => e.toISOString().slice(0, 10);
function Rh(e, t, n, o) {
  if (!e.library.length || e.unlicensed.length)
    return null;
  const r = e.library.find((C) => C.rel === t.rel) ?? e.library[0], s = n(r.rel);
  if (!s)
    return null;
  const i = new TextEncoder().encode(s), a = wn(t.title || r.title || r.rel).slice(0, 200) || r.rel, c = o.libraryDate ? `library update ${o.libraryDate}` : "LDraw.org Parts Library", l = e.licenses.includes("CC BY 2.0"), b = `"${a}" (${r.rel}) adapted from ${e.library.length} file${e.library.length === 1 ? "" : "s"} of the LDraw.org Parts Library (${si}, ${c}). Licensed under CC BY 4.0 (${ii["CC BY 4.0"]})${l ? "; some files also under CC BY 2.0 (see CAreadme.txt)" : ""}. Authors: `, w = ". Files: ", $ = `. ${el}`, S = 4e3 - b.length - w.length - $.length, y = bs(e.authors, Math.floor(S * 0.6)), L = bs(e.library.map((C) => C.rel), S - y.length);
  return {
    id: `ldraw-${r.rel.replace(/\.dat$/i, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`.replace(/-+$/, "").slice(0, 96),
    version: wn(o.libraryDate ? `LDraw.org Parts Library ${o.libraryDate}` : "LDraw.org Parts Library").slice(0, 96),
    title: a,
    author: bs(e.authors, 1e3) || "unknown",
    sourceUrl: r.url,
    licence: {
      spdx: "CC-BY-4.0",
      scope: "asset",
      attribution: b + y + w + L + $,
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
function Lh(e) {
  const t = [...e.matchAll(/\bCC0\b(?:[ -]?1\.0)?|\bCC[ -]BY(?:[ -](?:NC|ND|SA))*[ -]\d\.\d\b/gi)].map((n) => n[0]);
  return t.length ? t : /^redistributable under ccal version 2\.0\b/i.test(e) ? ["CC BY 2.0"] : [e.replace(/\s*:\s*see \S+\s*$/i, "")];
}
const _a = (e) => Number(e.noDerivatives) * 4 + Number(e.nonCommercial) * 2 + Number(e.shareAlike);
function Fh(e, t) {
  const n = e.header.license?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!n)
    return { kind: "none" };
  const o = n.length > 120 ? n.slice(0, 119) + "…" : n;
  if (/\bnot\s+redistributable\b|\ball rights reserved\b|\bno redistribution\b/i.test(n))
    throw new _t(g`${t}: its licence line says “${o}”, so it must not be passed on, and CrispCAD does not import it. Ask its author for another licence, or use another part.`);
  const r = Lh(n), s = r.map(Bu);
  if (e.source === "library" && /^(?!Unofficial_)/i.test(e.header.org ?? "Unofficial_") && s.every((c) => c && /^CC-BY-[24]\.0$/.test(c.id)) && s.some((c) => c.id === "CC-BY-4.0"))
    return { kind: "official" };
  const a = r.map((c, l) => ({ id: s[l] ? c : o, terms: s[l] })).sort((c, l) => (l.terms ? _a(l.terms) : 9) - (c.terms ? _a(c.terms) : 9))[0];
  return { kind: "stated", terms: qs(a.id, t, { nonCommercial: !0 }) };
}
function Bh(e, t) {
  const n = /* @__PURE__ */ new Map(), o = [];
  for (const { name: r, title: s, origin: i } of e) {
    const a = Fh(i, s);
    n.set(r, a), a.kind === "stated" && a.terms.nonCommercial && o.push(`${s} (${a.terms.id})`);
  }
  if (o.length && !t.nonCommercial) {
    const r = [...new Set(o)];
    throw new Js(r.length > 20 ? [...r.slice(0, 20), g`${r.length - 20} more`] : r, "import");
  }
  return n;
}
const zh = Object.freeze({ maxModelBytes: 16 * 1048576, maxFiles: 6e3, maxFileBytes: 8 * 1048576, maxTotalBytes: 128 * 1048576, maxTriangles: 15e5, maxParts: 3e3 }), Om = Object.freeze({ maxModelBytes: 4 * 1048576, maxFiles: 2e3, maxFileBytes: 4 * 1048576, maxTotalBytes: 32 * 1048576, maxTriangles: 4e5, maxParts: 600 });
class Pa extends _t {
  constructor(n, o) {
    const r = n.slice(0, 12).join(", ") + (n.length > 12 ? ", …" : "");
    super(o ? g`The LDraw library and the model do not have ${n.length} needed files: ${r}. Nothing was imported.` : g`The model needs LDraw library files (${r}), and no LDraw library is chosen. Nothing was imported.`);
    Pe(this, "missing");
    Pe(this, "hadLibrary");
    this.missing = n, this.hadLibrary = o, this.name = "LdrawMissingError";
  }
}
const Ra = /* @__PURE__ */ new WeakMap();
async function Uh(e) {
  if (!e)
    return /* @__PURE__ */ new Map();
  let t = Ra.get(e);
  return t || Ra.set(e, t = e.has("ldconfig.ldr") ? Vu(await e.read("ldconfig.ldr")) : /* @__PURE__ */ new Map()), t;
}
const jr = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/^[~_=|]+/, "").replace(/\s+/g, " ").trim(), ws = (e) => {
  const t = Math.round(e * 1e4) / 1e4;
  return t === 0 ? 0 : t;
};
function Vh(e) {
  const t = e.trim().replace(/\.dat$/i, "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t))
    throw new _t(g`${e.slice(0, 80)} is not an LDraw part number (for example 3001 or 3062b).`);
  return `${t}.dat`;
}
async function Dm(e, t, n, o = 256) {
  const r = /^\s*0\s+FILE\s/m.test(t) ? Es(t) : null, s = new Set(r ? r.files.keys() : [kn(e)]), i = [], a = /* @__PURE__ */ new Set(), c = _r(t.split(/\r?\n/));
  for (; c.length; ) {
    const l = c.pop(), b = kn(l);
    if (s.has(b) || a.has(b))
      continue;
    a.add(b);
    const w = await n(l);
    if (w === null)
      continue;
    if (i.length >= o)
      throw new _t(g`The model uses more than ${o} files beside it.`);
    const $ = /^\s*0\s+FILE\s/m.test(w) ? Es(w) : null, S = $ ? $.files.get($.main) : w;
    if (i.push(`0 FILE ${b}
${S}
0 NOFILE`), c.push(..._r(S.split(/\r?\n/))), $)
      for (const [y, L] of $.files)
        y !== $.main && !s.has(y) && !a.has(y) && (a.add(y), i.push(`0 FILE ${y}
${L}
0 NOFILE`), c.push(..._r(L.split(/\r?\n/))));
  }
  return i.length ? [r ? t : `0 FILE ${kn(e)}
${t}
0 NOFILE`, ...i].join(`
`) : t;
}
const Jh = 5e-3, ir = "__root__";
async function Nm(e, t, n = {}) {
  const o = n.limits ?? zh, r = new Map([...n.local ?? []].map(([Q, se]) => [kn(Q), se])), s = n.colour ?? ("part" in t ? "71" : "16");
  if (!/^(?:\d{1,5}|0x2[0-9A-Fa-f]{6})$/.test(s))
    throw new _t(g`${s} is not an LDraw colour code.`);
  if (n.at && !n.at.every((Q) => Number.isFinite(Q) && Math.abs(Q) <= 1e5))
    throw new _t(g("The position needs three numbers in millimetres."));
  let i, a;
  if ("part" in t) {
    if (a = Vh(t.part), i = a.replace(/\.dat$/, ""), !e)
      throw new Pa([a], !1);
    if (!e.has("parts/" + a))
      throw new _t(g`Part ${i} is not in the LDraw library (${e.label}).`);
  } else {
    if (new TextEncoder().encode(t.text).length > o.maxModelBytes)
      throw new _t(g`The LDraw model is larger than ${Math.floor(o.maxModelBytes / 1048576)} MiB.`);
    if (t.text.includes("\0") || !/^\s*[0-5]\s/m.test(t.text))
      throw new _t(g("This is not an LDraw file: no line starts with an LDraw line type (0 to 5)."));
    i = jr(t.name.replace(/^.*[\\/]/, "").replace(/\.(ldr|mpd|dat)$/i, "")) || "LDraw", a = ir;
    const Q = /^\s*0\s+FILE\s/m.test(t.text) ? Es(t.text) : null;
    if (Q)
      for (const [se, pe] of Q.files)
        r.set(se, pe);
    r.set(ir, Q ? Q.files.get(Q.main) : t.text);
  }
  const c = [`1 ${s} 0 0 0 1 0 0 0 1 0 0 0 1 ${a}`], l = new zu(e, { local: r, ...n.loadLocal ? { loadLocal: n.loadLocal } : {}, limits: o });
  await l.prefetch(c);
  const b = { uncertified: 0, missing: /* @__PURE__ */ new Set(), names: /* @__PURE__ */ new Map([[0, i]]), instances: 0, placements: /* @__PURE__ */ new Map(), containers: /* @__PURE__ */ new Map(), steps: /* @__PURE__ */ new Map() }, w = Uu(l, c, b, o);
  if (b.missing.size)
    throw new Pa([...b.missing], !!e);
  const $ = (Q) => {
    const se = l.origin.get(Q)?.header, pe = jr(se?.title ?? ""), De = Q === ir ? i : Q;
    return pe && pe !== De ? `${pe} (${De})` : De;
  }, S = Bh([...l.origin].map(([Q, se]) => ({ name: Q, title: $(Q), origin: se })), { nonCommercial: n.nonCommercial });
  if (!w.length)
    throw new _t(g("The LDraw model has no surfaces."));
  const y = Gu(w), L = As(y), N = n.at ?? [0, 0, 0], C = [N[0] - (L.min[0] + L.max[0]) / 2, N[1] - (L.min[1] + L.max[1]) / 2, N[2] - L.min[2]];
  for (const { v: Q } of y)
    for (let se = 0; se < 9; se++)
      Q[se] += C[se % 3];
  const R = Wu(y, { names: b.names, base: i, placements: b.placements, shift: C }).filter((Q) => Q.mesh.faces.length), F = await Uh(e);
  if (!R.length)
    throw new _t(g("The LDraw model has no surfaces."));
  const v = (Q) => [...Q].filter((se) => se !== ir).flatMap((se) => {
    const pe = l.origin.get(se);
    return pe ? [{ name: se, ...pe }] : [];
  }), j = n.date ?? Ph(), X = e?.date, ee = new Map([...l.origin.values()].filter((Q) => Q.source === "library").map((Q) => [Q.rel, Q.text])), W = /* @__PURE__ */ new Map(), q = Br(i), Y = { version: 1, records: [] }, oe = (Q) => jr(l.origin.get(kn(Q.instance ? Q.name : a))?.header.title ?? ""), ce = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map();
  for (const [Q, se] of b.names)
    Q && ce.add(kn(se));
  const ue = (Q, se) => {
    let pe = W.get(Q);
    if (pe)
      return pe;
    const De = se();
    return De ? (pe = ke(), W.set(Q, pe), Y.records.push({ ...De, id: pe }), pe) : null;
  }, u = (Q) => {
    const se = Q.instance ? kn(Q.name) : a, pe = Q.instance ? b.containers.get(Q.instance) ?? [] : [], De = [Q.instance ? se : "", ...pe].join(`
`), qe = te.get(De);
    if (qe)
      return qe;
    const B = [.../* @__PURE__ */ new Set([...l.closure(se, Q.instance ? void 0 : ce), ...pe])], _ = (ye) => S.get(ye), V = [], Me = Ta(v(B.filter((ye) => _(ye)?.kind === "official"))), U = l.origin.get(se);
    if (Me.library.length) {
      const ye = _(se)?.kind === "official", ge = ue(`official
${ye ? se : ""}
${Me.library.map((xe) => xe.rel).join(`
`)}`, () => {
        const xe = Rh(Me, { title: ye ? oe(Q) || i : "", ...ye ? { rel: U.rel } : {} }, (Ie) => ee.get(Ie), { date: j, ...X ? { libraryDate: X } : {} });
        return xe && { asset: xe, selectedFile: { ...xe.original }, modificationNotes: xe.modificationNotes };
      });
      ge && V.push(ge);
    }
    const me = /* @__PURE__ */ new Map();
    for (const ye of B) {
      const ge = _(ye);
      if (ge?.kind === "stated") {
        const xe = me.get(ge.terms.id);
        xe ? xe.push(ye) : me.set(ge.terms.id, [ye]);
      }
    }
    for (const [ye, ge] of me)
      V.push(ue(`${ye}
${ge.slice().sort().join(`
`)}`, () => {
        const xe = l.origin.get(ge[0]), Ie = [...new Set(ge.map((Ne) => jr(l.origin.get(Ne).header.author ?? "")).filter(Boolean))], ve = S.get(ge[0]);
        return Za({ title: ge.length > 1 ? `${$(ge[0])} and ${ge.length - 1} more files` : $(ge[0]), author: Ie.join("; "), licence: ve.terms }, { bytes: new TextEncoder().encode(xe.text), format: "ldraw" }, `${ai} Files: ${ge.map((Ne) => Ne === ir ? i : Ne).join(", ")}`, /* @__PURE__ */ new Date(`${j}T00:00:00Z`));
      }));
    return te.set(De, V), V;
  }, h = /* @__PURE__ */ new Set(), p = [], f = /* @__PURE__ */ new Map(), M = {}, T = [], O = (Q, se, pe, De) => {
    let qe = se.slice(0, 150) || i;
    for (let ge = 2; h.has(qe); ge++)
      qe = `${se.slice(0, 140)} ${ge}`;
    h.add(qe);
    const B = [], _ = [];
    for (const { mesh: ge } of Q) {
      const xe = B.length;
      for (const Ie of ge.verts)
        B.push(Ie);
      for (const [Ie, ve, Ne] of ge.faces)
        _.push(Ie + xe, ve + xe, Ne + xe);
    }
    const V = [1 / 0, 1 / 0, 1 / 0], Me = [-1 / 0, -1 / 0, -1 / 0];
    for (const ge of B)
      for (let xe = 0; xe < 3; xe++)
        V[xe] = Math.min(V[xe], ge[xe]), Me[xe] = Math.max(Me[xe], ge[xe]);
    const U = V.map((ge, xe) => ws((ge + Me[xe]) / 2)), me = ke(), ye = [...new Set(Q.flatMap(u))];
    if (q.nodes[me] = {
      id: me,
      kind: "mesh",
      name: qe,
      color: `#${Uo(F, pe).hex.toLowerCase()}`,
      transform: { ...ut(), position: U },
      positions: B.flatMap((ge) => ge.map((xe, Ie) => ws(xe - U[Ie]))),
      indices: _,
      ...De ? { surface: !0 } : {},
      ...De || n.reference ? { reference: !0 } : {},
      ...ye.length ? { provenance: ye } : {}
    }, q.roots.push(me), Q.length === 1 && n.split !== "colour") {
      const ge = Q[0];
      f.set(ge.instance, me);
      const xe = ge.instance ? kn(ge.name).replace(/\.dat$/, "") : "", Ie = Uo(F, pe), ve = oe(ge);
      xe && Ju.test(xe) && qu.test(pe) && (M[me] = { part: xe, colour: pe, colourName: Ie.name.slice(0, 64), ...ve ? { title: ve.slice(0, 160) } : {} });
    }
    if (!De) {
      const ge = (Ne) => +Q.reduce((Fe, Ve) => Fe + Ne(Ve), 0).toFixed(2), xe = Q.reduce((Ne, Fe) => Ne + Fe.report.volume, 0), Ie = Q.reduce((Ne, Fe) => Ne + Fe.doubled * Fe.report.volume, 0) / xe, ve = { name: qe, closedSide: Q.some((Ne) => Ne.visible.count > 0 || (Ne.repair?.look.unfinished ?? 0) > Xu), closedMm2: ge((Ne) => Ne.visible.areaMm2), hiddenMm2: ge((Ne) => Ne.repair?.unseenMm2 ?? 0), sheetsMm2: ge((Ne) => Ne.repair?.sheets.areaMm2 ?? 0), countedTwice: Ie >= Jh ? +(Ie * 100).toFixed(1) : 0 };
      (ve.closedSide || ve.hiddenMm2 >= 1 || ve.sheetsMm2 || ve.countedTwice) && T.push(ve);
    }
    De && (p.push({ name: qe, openEdges: Q.reduce((ge, xe) => ge + xe.report.boundaryEdges + xe.report.nonManifoldEdges, 0), reason: Q[0].reason ?? "unclosed" }), q.version = 30);
  }, G = (Q) => Q.report.watertight && dc({ ...Q.mesh, verts: Q.mesh.verts.map((se) => se.map(ws)) }).watertight, z = (Q) => {
    const se = oe(Q), pe = Q.instance ? Q.name.replace(/^.*[\\/]/, "").replace(/\.(dat|ldr)$/i, "") : "";
    return se && pe ? `${se} (${pe})` : pe || i;
  };
  if (n.split === "colour") {
    const Q = /* @__PURE__ */ new Map();
    for (const se of R)
      if (G(se)) {
        const pe = Q.get(se.colour);
        pe ? pe.push(se) : Q.set(se.colour, [se]);
      }
    for (const [se, pe] of Q)
      O(pe, `${i} ${Uo(F, se).name.replace(/_/g, " ")}`, se, !1);
    for (const se of R)
      G(se) || O([se], z(se), se.colour, !0);
  } else
    for (const Q of R)
      O([Q], z(Q), Q.colour, !G(Q));
  const Z = n.split === "colour" ? null : Kh(b.steps, f, q.roots, (Q) => l.get(Q) ?? [], l, (Q) => jr(l.origin.get(Q)?.header.title ?? "") || Q.replace(/\.(ldr|dat|mpd)$/i, ""), a);
  if (Z && (!("part" in t) && Z.steps.length || Object.keys(M).length)) {
    const Q = "part" in t ? [] : Z.steps, se = Q.some((pe) => pe.view !== void 0);
    q.instructions = { version: 1, steps: Q, ...Z.subassemblies.length && !("part" in t) ? { subassemblies: Z.subassemblies } : {}, ...Object.keys(M).length ? { parts: M } : {} }, q.version = Math.max(q.version, se ? Ka : Ya);
  }
  if (Y.records.length) {
    q.provenance = Y;
    const Q = Y.records.some((se) => se.asset.licence.review === "declared");
    q.version = Math.max(q.version, Q ? zr : 5);
  }
  const J = l.origin.get(ir), ne = Ta([...v(l.origin.keys()), ...J?.header.license ? [{ name: i, ...J }] : []]), re = {
    title: i,
    bodies: q.roots.length,
    parts: b.instances,
    triangles: R.reduce((Q, se) => Q + se.mesh.faces.length, 0),
    sizeMm: L.size.map((Q) => +Q.toFixed(2)),
    holesCapped: R.reduce((Q, se) => Q + se.holes.capped, 0),
    surfaces: p,
    approximate: T,
    multicoloured: R.filter((Q) => new Set(Q.mesh.faces.map((se) => se[3])).size > 1).length,
    uncertifiedFaces: b.uncertified,
    ...e ? { library: e.label } : {},
    filesRead: l.fetched,
    credits: {
      files: ne.library.length,
      authors: ne.authors,
      licences: ne.licenses,
      unlicensed: [...S].filter(([Q, se]) => se.kind === "none" && l.origin.get(Q).source === "library").map(([Q]) => l.origin.get(Q).rel),
      own: ne.local.filter((Q) => S.get(Q.name)?.kind === "none").map((Q) => Q.name),
      stated: [...S].flatMap(([Q, se]) => se.kind === "stated" ? [{ name: $(Q), licence: se.terms.id }] : [])
    },
    steps: Z && !("part" in t) ? Z.fileSteps : 0,
    subassemblies: Z && !("part" in t) ? Z.subassemblies.length : 0
  };
  return { fragment: q, report: re, creditsText: _h(ne, { title: i, ...X ? { libraryDate: X } : {} }) };
}
function qh(e) {
  let t = 0, n = !1;
  for (const o of e)
    Yu(o) ? (n && t++, n = !1) : /^\s*1\s/.test(o) && (n = !0);
  return t + (n ? 1 : 0);
}
function Kh(e, t, n, o, r, s, i) {
  const a = /* @__PURE__ */ new Map(), c = (F, v = 0) => {
    const j = a.get(F);
    if (j !== void 0)
      return j;
    if (v > 64)
      return 0;
    let X = 0;
    for (const ee of _r(o(F)))
      X += r.isPart(ee) ? 1 : c(kn(ee), v + 1);
    return a.set(F, X), X;
  }, l = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), w = (F, v, j) => {
    let X = b.get(F);
    X || b.set(F, X = /* @__PURE__ */ new Map());
    const ee = X.get(v);
    ee ? ee.push(j) : X.set(v, [j]);
  }, $ = /* @__PURE__ */ new Set();
  for (const [F, v] of [...t].sort((j, X) => j[0] - X[0])) {
    const j = (e.get(F) ?? []).filter((q) => q.file !== "");
    if (!j.length) {
      w("", 0, v), $.add(v);
      continue;
    }
    let X = "", ee = j[0].step, W;
    for (let q = 1; q < j.length && !W; q++) {
      const Y = j[q].file;
      if (r.origin.get(Y)?.source === "local" && _r(o(j[q - 1].file)).length < 2) {
        ee = j[q].step;
        continue;
      }
      if (r.origin.get(Y)?.source !== "local" || c(Y) < 2)
        continue;
      const oe = `${X}>${ee}>${Y}`;
      let ce = l.get(oe);
      if (ce || l.set(oe, ce = { key: oe, file: Y, parent: X, step: ee, uses: [], copies: [], id: ke() }), ce.uses.includes(j[q].use) || ce.uses.push(j[q].use), j[q].use !== ce.uses[0]) {
        W = ce;
        break;
      }
      X = oe, ee = j[q].step;
    }
    W ? W.copies.push(v) : w(X, ee, v), $.add(v);
  }
  for (const F of n)
    $.has(F) || w("", 0, F);
  const S = /* @__PURE__ */ new Map(), y = (F, v) => {
    let j = S.get(F);
    return j || S.set(F, j = Ku(o(F))), j.get(v);
  }, L = [], N = [], C = (F, v, j = 0) => {
    if (j > 64)
      return;
    const X = b.get(F) ?? /* @__PURE__ */ new Map(), ee = [...l.values()].filter((Y) => Y.parent === F), W = [.../* @__PURE__ */ new Set([...X.keys(), ...ee.map((Y) => Y.step)])].sort((Y, oe) => Y - oe), q = v ? v.file : i;
    for (const Y of W) {
      const oe = ee.filter((ue) => ue.step === Y);
      for (const ue of oe)
        N.push({ id: ue.id, name: s(ue.file).slice(0, 160), ...ue.uses.length > 1 ? { count: Math.min(ue.uses.length, 999) } : {}, ...ue.copies.length ? { copies: ue.copies } : {} }), C(ue.key, ue, j + 1);
      const ce = X.get(Y) ?? [], te = y(q, Y);
      (ce.length || oe.length) && L.push({ id: ke(), bodies: ce, ...v ? { sub: v.id } : {}, ...oe.length ? { add: oe.map((ue) => ue.id) } : {}, ...te ? { view: te } : {} });
    }
  };
  C("");
  const R = [...r.origin].some(([F, v]) => v.source === "local" && qh(o(F)) > 1);
  return { steps: L, subassemblies: N, fileSteps: R ? L.length : 0 };
}
function Tm(e) {
  const t = (o, r = 8) => o.slice(0, r).join(", ") + (o.length > r ? ", …" : ""), n = (o, r) => o.length ? [r(t(o))] : [];
  return [
    g`Imported ${e.title} (LDraw): ${e.bodies} bodies from ${e.parts} parts, ${e.triangles} triangles, ${e.sizeMm.join(" × ")} mm.`,
    ...e.surfaces.length ? [g`${e.surfaces.length} parts came in as reference surfaces (shown, not printed or exported).`] : [],
    ...n(e.surfaces.filter((o) => o.reason === "opening").map((o) => o.name), (o) => g`Open, because closing them would cover something one can see: ${o}.`),
    ...n(e.surfaces.filter((o) => o.reason === "unclosed").map((o) => o.name), (o) => g`Open, because their gaps do not bound a surface: ${o}.`),
    ...n(e.approximate.filter((o) => o.closedSide).map((o) => o.closedMm2 ? `${o.name} (${o.closedMm2} mm²)` : o.name), (o) => g`Closed where the file leaves a side open, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.hiddenMm2 >= 1).map((o) => `${o.name} (${o.hiddenMm2} mm²)`), (o) => g`Closed inside, where nobody sees it, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.sheetsMm2).map((o) => `${o.name} (${o.sheetsMm2} mm²)`), (o) => g`Sheets without thickness made ${Zu} mm thick: ${o}.`),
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
const La = 5e5, ar = (e, t = 240) => e.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
function Yh(e) {
  const t = (Math.round(e * 1e4) / 1e4).toFixed(4).replace(/\.?0+$/, "");
  return t === "-0" ? "0" : t;
}
function Gh(e) {
  return `${e.replace(/\.dat$/i, "").normalize("NFKD").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).toLowerCase() || "part"}.dat`;
}
function Wh(e, t = {}) {
  const n = e.filter((y) => y.indices.length);
  if (!n.length)
    throw new _t(g("There is no solid body to export as an LDraw part."));
  if (n.reduce((y, L) => y + L.indices.length / 3, 0) > La)
    throw new _t(g`The bodies have more than ${La} triangles, the limit for an LDraw part.`);
  const o = t.edgeAngle ?? 30;
  if (!Number.isFinite(o) || o < 0 || o > 180)
    throw new _t(g("The edge angle must be between 0 and 180 degrees."));
  const r = new Set(n.map((y) => y.color.toLowerCase())).size > 1, s = 1 / Wi, i = n.map((y) => {
    const L = r && /^#[0-9a-f]{6}$/i.test(y.color) ? `0x2${y.color.slice(1).toUpperCase()}` : "16", N = y.positions, C = [];
    for (let R = 0; R < y.indices.length; R += 3) {
      const F = [];
      for (let v = 0; v < 3; v++) {
        const j = y.indices[R + v] * 3;
        F.push(N[j] * s, -N[j + 2] * s, N[j + 1] * s);
      }
      C.push({ c: L, v: F });
    }
    return C;
  }), a = i.flat();
  if ((t.origin ?? "bottom-center") === "bottom-center") {
    const { min: y, max: L } = As(a), N = [-(y[0] + L[0]) / 2, -L[1], -(y[2] + L[2]) / 2];
    for (const { v: C } of a)
      for (let R = 0; R < 9; R++)
        C[R] += N[R % 3];
  }
  const { size: c } = As(a), l = Gh(t.name ?? t.title ?? n[0].name), b = [`0 ${ar(t.title ?? n[0].name) || "Part"}`, `0 Name: ${l}`, `0 Author: ${ar(t.author ?? "") || "CrispCAD user"}`, "0 !LDRAW_ORG Unofficial_Part"];
  t.license && ar(t.license) && b.push(`0 !LICENSE ${ar(t.license)}`), b.push("", "0 BFC CERTIFY CCW", "", "0 // Exported by CrispCAD");
  for (const y of t.credits ?? [])
    for (const L of y.split(/\r?\n/))
      ar(L, 4100) && b.push(`0 // ${ar(L, 4100)}`);
  const w = { triangles: 0, edgeLines: 0, conditionalLines: 0, sizeLdu: c.map((y) => +y.toFixed(2)), sizeMm: [c[0], c[2], c[1]].map((y) => +(y * Wi).toFixed(2)), watertight: !0, boundaryEdges: 0, nonManifoldEdges: 0, inconsistentlyOrientedEdges: 0 }, $ = [], S = Math.cos(o * Math.PI / 180);
  for (const y of i) {
    const L = Hu(y, 1e-3), { verts: N, faces: C } = L, R = (X) => N[X].map(Yh).join(" "), F = dc(L);
    w.triangles += C.length, w.boundaryEdges += F.boundaryEdges, w.nonManifoldEdges += F.nonManifoldEdges, w.inconsistentlyOrientedEdges += F.inconsistentlyOrientedEdges, F.watertight || (w.watertight = !1);
    for (const [X, ee, W, q] of C)
      b.push(`3 ${q} ${R(X)} ${R(ee)} ${R(W)}`);
    const v = C.map(([X, ee, W]) => Qu([...N[X], ...N[ee], ...N[W]])), j = /* @__PURE__ */ new Map();
    C.forEach(([X, ee, W], q) => {
      for (const [Y, oe, ce] of [[X, ee, W], [ee, W, X], [W, X, ee]]) {
        const te = Y < oe ? `${Y},${oe}` : `${oe},${Y}`;
        let ue = j.get(te);
        ue || j.set(te, ue = { p: Y, q: oe, faces: [] }), ue.faces.push({ f: q, opposite: ce });
      }
    });
    for (const X of j.values()) {
      const ee = v[X.faces[0].f], W = X.faces[1] && v[X.faces[1].f], q = ee && W ? ee[0] * W[0] + ee[1] * W[1] + ee[2] * W[2] : 1;
      X.faces.length !== 2 || q < S ? ($.push(`2 24 ${R(X.p)} ${R(X.q)}`), w.edgeLines++) : t.conditionalLines && q < 0.99999 && ($.push(`5 24 ${R(X.p)} ${R(X.q)} ${R(X.faces[0].opposite)} ${R(X.faces[1].opposite)}`), w.conditionalLines++);
    }
  }
  return $.length && b.push(""), { name: l, mime: "application/x-ldraw", text: [...b, ...$].join(`\r
`) + `\r
`, report: w };
}
function _m(e) {
  const t = e.report;
  return [
    g`${e.name}: ${t.triangles} triangles, ${t.edgeLines} edge lines, ${t.conditionalLines} conditional lines, ${t.sizeMm.join(" × ")} mm (${t.sizeLdu.join(" × ")} LDU).`,
    ...t.watertight ? [] : [g`Not a closed solid: ${t.boundaryEdges} open, ${t.nonManifoldEdges} non-manifold edges.`]
  ].join(`
`);
}
function Pm(e, t, n, o = {}) {
  const r = n.length ? t.filter((w) => n.includes(w.id)) : t.filter((w) => !w.reference && !w.hole), s = r.find((w) => w.reference || w.hole);
  if (s)
    throw new _t(g`${s.name} is a reference body or a hole and cannot be exported as an LDraw part.`);
  const i = Sf(e, "ldraw", { rootIds: r.map((w) => w.id), nonCommercial: o.nonCommercial }).records.flatMap(({ asset: w, modificationNotes: $ }) => [
    `Contains "${w.title}" by ${w.author} (${w.sourceUrl}), licence ${w.licence.spdx}.`,
    `Attribution: ${w.licence.attribution}`,
    `Changes: ${$} Exported from a CrispCAD model, possibly edited further.`
  ]), a = o.title ?? (r.length === 1 ? r[0].name : e.title), { keepOrigin: c, nonCommercial: l, ...b } = o;
  return Wh(r, { ...b, title: a, ...c ? { origin: "keep" } : {}, credits: i });
}
class Mn extends Error {
  constructor(t) {
    super(t), this.name = "KicadError";
  }
}
function Xh(e, t = 64) {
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
        throw new Mn(g("The KiCad PCB file is nested too deeply."));
      const c = [];
      if (n.length)
        n[n.length - 1].push(c);
      else {
        if (o !== void 0)
          throw new Mn(g("The KiCad PCB file has unexpected trailing data."));
        o = c;
      }
      n.push(c), r++;
      continue;
    }
    if (i === ")") {
      if (!n.length)
        throw new Mn(g("The KiCad PCB file has an unmatched closing parenthesis."));
      n.pop(), r++;
      continue;
    }
    if (!n.length)
      throw new Mn(g("The KiCad PCB file must start with (kicad_pcb ...)."));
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
        throw new Mn(g("The KiCad PCB file has an unterminated string."));
      n[n.length - 1].push(c);
      continue;
    }
    const a = r;
    for (; r < s && e[r] > " " && e[r] !== "(" && e[r] !== ")" && e[r] !== '"'; )
      r++;
    n[n.length - 1].push(e.slice(a, r));
  }
  if (n.length || !Array.isArray(o) || o[0] !== "kicad_pcb")
    throw new Mn(g("The file is not a valid KiCad PCB (.kicad_pcb)."));
  return o;
}
const tl = (e) => Array.isArray(e), it = (e, t) => e.find((n) => Array.isArray(n) && n[0] === t), $n = (e, t) => e.filter((n) => Array.isArray(n) && n[0] === t), dn = (e, t) => {
  if (!e || typeof e[t] != "string")
    return;
  const n = Number(e[t]);
  return Number.isFinite(n) ? n : void 0;
}, Wt = (e, t) => e && typeof e[t] == "string" ? e[t] : void 0, vt = (e) => {
  const t = dn(e, 1), n = dn(e, 2);
  return t !== void 0 && n !== void 0 ? [t, -n] : void 0;
}, hn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function Or(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const o = e[n], r = e[(n + 1) % e.length];
    t += o[0] * r[1] - r[0] * o[1];
  }
  return t / 2;
}
function Zh(e, t, n, o = 16) {
  const r = e[0], s = e[1], i = t[0], a = t[1], c = n[0], l = n[1], b = 2 * (r * (a - l) + i * (l - s) + c * (s - a));
  if (Math.abs(b) < 1e-9)
    return [e, t, n];
  const w = r * r + s * s, $ = i * i + a * a, S = c * c + l * l, y = (w * (a - l) + $ * (l - s) + S * (s - a)) / b, L = (w * (c - i) + $ * (r - c) + S * (i - r)) / b, N = Math.hypot(r - y, s - L), C = Math.atan2(s - L, r - y), R = Math.atan2(a - L, i - y), F = Math.atan2(l - L, c - y), v = (Y) => (Y % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), j = v(R - C), X = v(F - C), ee = j <= X ? X : X - 2 * Math.PI, W = Math.max(4, Math.min(48, Math.ceil(Math.abs(ee) / (2 * Math.PI) * o * 4))), q = [];
  for (let Y = 0; Y <= W; Y++) {
    const oe = C + ee * Y / W;
    q.push([y + N * Math.cos(oe), L + N * Math.sin(oe)]);
  }
  return q[0] = e, q[q.length - 1] = n, q;
}
function Hh(e, t = 0.08) {
  const n = e.map((r) => [...r]), o = [];
  for (; n.length; ) {
    const r = n.shift();
    let s = !0;
    for (; s; ) {
      s = !1;
      const i = r[r.length - 1], a = r[0];
      if (r.length >= 3 && hn(a, i) <= t)
        break;
      let c = -1, l = t, b = !1;
      for (let w = 0; w < n.length; w++) {
        const $ = n[w], S = hn(i, $[0]), y = hn(i, $[$.length - 1]);
        S <= l && (l = S, c = w, b = !1), y <= l && (l = y, c = w, b = !0);
      }
      if (c >= 0) {
        const w = n.splice(c, 1)[0];
        b && w.reverse(), r.push(...w.slice(1)), s = !0;
      }
    }
    if (r.length >= 4 && hn(r[0], r[r.length - 1]) <= t && r.pop(), r.length >= 3) {
      const i = [];
      for (const a of r)
        (!i.length || hn(i[i.length - 1], a) > 1e-4) && i.push(a);
      i.length >= 3 && hn(i[0], i[i.length - 1]) <= 1e-4 && i.pop(), i.length >= 3 && o.push(i);
    }
  }
  return o;
}
function Qh(e, t, n = 48) {
  const o = [];
  for (let r = 0; r < n; r++) {
    const s = 2 * Math.PI * r / n;
    o.push([e[0] + t * Math.cos(s), e[1] + t * Math.sin(s)]);
  }
  return o;
}
function em(e, t, n = 24) {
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
function tm(e) {
  for (const t of $n(e, "property")) {
    const n = (Wt(t, 1) ?? "").trim().toLowerCase();
    if (n === "height" || n === "height_mm" || n === "3d_height" || n === "z_height") {
      const o = (Wt(t, 2) ?? "").trim().replace(/\s*mm$/i, ""), r = Number(o);
      if (Number.isFinite(r) && r > 0 && r <= 500)
        return r;
    }
  }
}
function nm(e, t, n, o) {
  const r = t.toLowerCase(), s = e.toUpperCase();
  return /mountinghole|fiducial|testpoint|logo|silkscreen/.test(r) || /^(H|MH|TP|FID)\d/.test(s) ? 0 : /usb|hdmi|rj45|ethernet|jack|barrel|dc_jack|jst|molex|pinheader|pinsocket|terminalblock|din|sma|bnc/.test(r) || /^(J|CN|CON|P)\d/.test(s) ? /usb_c|usb-c/.test(r) ? 3.5 : 8.5 : /sw_|switch|button|tact|push|slide/.test(r) || /^(SW|BTN|S)\d/.test(s) ? 5 : /relay|transformer|buzzer|speaker|battery|holder/.test(r) ? 10 : /cp_radial|electrolytic|to-220|to-92|dip|sip/.test(r) ? 8 : /qfn|qfp|soic|tssop|ssop|bga|sot|ic|esp32|stm32|atmega|mcu/.test(r) || /^(U|IC)\d/.test(s) ? Math.min(4, Math.max(1.2, Math.min(n, o) * 0.25)) : /led|diode|0402|0603|0805|1206/.test(r) || /^(R|C|L|D|LED|FB|Q)\d/.test(s) ? 1.5 : 2.5;
}
function Fa(e, t) {
  const n = t * Math.PI / 180, o = Math.cos(n), r = Math.sin(n);
  return [e[0] * o - e[1] * r, e[0] * r + e[1] * o];
}
function rm(e, t) {
  const n = t === "bottom" ? [["B.CrtYd"], ["B.Fab"], ["B.SilkS", "B.Silkscreen"]] : [["F.CrtYd"], ["F.Fab"], ["F.SilkS", "F.Silkscreen"]];
  for (const a of n) {
    let c = 1 / 0, l = -1 / 0, b = 1 / 0, w = -1 / 0;
    const $ = (y, L) => {
      y < c && (c = y), y > l && (l = y), L < b && (b = L), L > w && (w = L);
    }, S = (y) => {
      const L = Wt(it(y, "layer"), 1);
      return L !== void 0 && a.includes(L);
    };
    for (const y of e) {
      if (!tl(y))
        continue;
      const L = y[0];
      if ((L === "fp_line" || L === "fp_rect") && S(y)) {
        const N = vt(it(y, "start")), C = vt(it(y, "end"));
        N && $(N[0], N[1]), C && $(C[0], C[1]);
      } else if (L === "fp_circle" && S(y)) {
        const N = vt(it(y, "center")), C = vt(it(y, "end"));
        if (N && C) {
          const R = hn(N, C);
          $(N[0] - R, N[1] - R), $(N[0] + R, N[1] + R);
        }
      } else if (L === "fp_poly" && S(y)) {
        const N = it(y, "pts");
        if (N)
          for (const C of $n(N, "xy")) {
            const R = vt(C);
            R && $(R[0], R[1]);
          }
      }
    }
    if (Number.isFinite(c) && l - c > 0.1 && w - b > 0.1)
      return { minX: c, maxX: l, minY: b, maxY: w };
  }
  let o = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
  for (const a of $n(e, "pad")) {
    const c = vt(it(a, "at")), l = it(a, "size"), b = (dn(l, 1) ?? 0) / 2, w = (dn(l, 2) ?? b * 2) / 2;
    c && (o = Math.min(o, c[0] - b), r = Math.max(r, c[0] + b), s = Math.min(s, c[1] - w), i = Math.max(i, c[1] + w));
  }
  return Number.isFinite(o) && r - o > 0.1 && i - s > 0.1 ? { minX: o, maxX: r, minY: s, maxY: i } : null;
}
function Rm(e, t, n = {}) {
  const o = n.maxBytes ?? 16777216, r = typeof t == "string" ? t : new TextDecoder().decode(t);
  if (r.length > o)
    throw new Mn(g`The KiCad PCB file exceeds the ${(o / (1024 * 1024)).toFixed(0)} MiB limit.`);
  const s = Xh(r), i = n.minHoleMm ?? 1.2, a = it(s, "general"), c = n.thicknessMm ?? dn(it(a ?? [], "thickness"), 1) ?? 1.6;
  if (!(c >= 0.1 && c <= 50))
    throw new Mn(g("The KiCad board thickness must lie between 0.1 and 50 mm."));
  const l = [], b = [];
  for (const ne of s) {
    if (!tl(ne))
      continue;
    const re = ne[0];
    if (Wt(it(ne, "layer"), 1) === "Edge.Cuts") {
      if (re === "gr_rect") {
        const se = vt(it(ne, "start")), pe = vt(it(ne, "end"));
        if (se && pe) {
          const De = Math.min(se[0], pe[0]), qe = Math.max(se[0], pe[0]), B = Math.min(se[1], pe[1]), _ = Math.max(se[1], pe[1]);
          qe - De > 1e-4 && _ - B > 1e-4 && l.push([[De, B], [qe, B], [qe, _], [De, _]]);
        }
      } else if (re === "gr_circle") {
        const se = vt(it(ne, "center")), pe = vt(it(ne, "end"));
        if (se && pe) {
          const De = hn(se, pe);
          De > 1e-4 && l.push(Qh(se, De));
        }
      } else if (re === "gr_poly") {
        const se = it(ne, "pts");
        if (se) {
          const pe = $n(se, "xy").map(vt).filter((De) => !!De);
          pe.length >= 3 && l.push(pe);
        }
      } else if (re === "gr_line") {
        const se = vt(it(ne, "start")), pe = vt(it(ne, "end"));
        se && pe && hn(se, pe) > 1e-5 && b.push([se, pe]);
      } else if (re === "gr_arc") {
        const se = vt(it(ne, "start")), pe = vt(it(ne, "mid")), De = vt(it(ne, "end"));
        if (se && pe && De)
          b.push(Zh(se, pe, De));
        else if (se && De) {
          const qe = dn(it(ne, "angle"), 1);
          if (qe !== void 0) {
            const B = hn(se, De), _ = Math.atan2(De[1] - se[1], De[0] - se[0]), V = -qe * Math.PI / 180, Me = Math.max(4, Math.min(48, Math.ceil(Math.abs(V) / (2 * Math.PI) * 64))), U = [];
            for (let me = 0; me <= Me; me++) {
              const ye = _ + V * me / Me;
              U.push([se[0] + B * Math.cos(ye), se[1] + B * Math.sin(ye)]);
            }
            b.push(U);
          }
        }
      }
    }
  }
  if (l.push(...Hh(b)), !l.length)
    throw new Mn(g("The KiCad PCB has no closed board outline on Edge.Cuts."));
  l.sort((ne, re) => Math.abs(Or(re)) - Math.abs(Or(ne)));
  const w = l[0], $ = l.slice(1), S = w.map((ne) => ne[0]), y = w.map((ne) => ne[1]), L = Math.min(...S), N = Math.max(...S), C = Math.min(...y), R = Math.max(...y), F = (L + N) / 2, v = (C + R) / 2, j = N - L, X = R - C, ee = (ne) => [Number((ne[0] - F).toFixed(4)), Number((ne[1] - v).toFixed(4))], W = w.map(ee);
  Or(W) < 0 && W.reverse();
  const q = $.map((ne) => {
    const re = ne.map(ee);
    return Or(re) > 0 && re.reverse(), re;
  }), Y = [...$n(s, "footprint"), ...$n(s, "module")], oe = [], ce = [];
  let te = 0, ue = 0, u = 0;
  for (const ne of Y) {
    const re = Wt(ne, 1) ?? "", Q = it(ne, "at"), se = vt(Q) ?? [0, 0], pe = dn(Q, 3) ?? 0, qe = (Wt(it(ne, "layer"), 1) ?? "F.Cu") === "B.Cu" ? "bottom" : "top";
    let B = "", _ = "";
    for (const Ie of $n(ne, "property")) {
      const ve = Wt(Ie, 1), Ne = Wt(Ie, 2) ?? "";
      ve === "Reference" ? B = Ne : ve === "Value" && (_ = Ne);
    }
    if (!B || !_)
      for (const Ie of $n(ne, "fp_text")) {
        const ve = Wt(Ie, 1), Ne = Wt(Ie, 2) ?? "";
        ve === "reference" && !B ? B = Ne : ve === "value" && !_ && (_ = Ne);
      }
    for (const Ie of $n(ne, "pad")) {
      const ve = Wt(Ie, 2);
      if (ve !== "thru_hole" && ve !== "np_thru_hole")
        continue;
      const Ne = it(Ie, "drill");
      if (!Ne)
        continue;
      const Fe = Wt(Ne, 1) === "oval", Ve = dn(Ne, Fe ? 2 : 1), He = Fe ? dn(Ne, 3) : void 0;
      if (Ve === void 0 || Ve <= 0)
        continue;
      if (Math.max(Ve, He ?? Ve) < i) {
        te++;
        continue;
      }
      const Ye = it(Ie, "at"), Mt = vt(Ye) ?? [0, 0], wt = dn(Ye, 3) ?? 0, nt = Fa(Mt, pe), Qt = se[0] + nt[0] - F, en = se[1] + nt[1] - v;
      if (Fe && He !== void 0 && Math.abs(Ve - He) > 0.05) {
        const Sn = Math.max(Ve, He), Ur = Math.min(Ve, He), En = wt + (He > Ve ? 90 : 0);
        oe.push({
          xMm: Number(Qt.toFixed(4)),
          yMm: Number(en.toFixed(4)),
          diameterMm: Ur,
          slotLengthMm: Sn,
          angleDeg: Number(En.toFixed(3)),
          plated: ve === "thru_hole"
        });
      } else
        oe.push({
          xMm: Number(Qt.toFixed(4)),
          yMm: Number(en.toFixed(4)),
          diameterMm: Ve,
          plated: ve === "thru_hole"
        });
    }
    const V = rm(ne, qe);
    if (!V)
      continue;
    const Me = V.maxX - V.minX, U = V.maxY - V.minY, me = tm(ne), ye = me ?? nm(B, re, Me, U);
    if (!(ye > 0))
      continue;
    me !== void 0 ? ue++ : u++;
    const ge = [(V.minX + V.maxX) / 2, (V.minY + V.maxY) / 2], xe = Fa(ge, pe);
    ce.push({
      reference: B || re || "Part",
      value: _,
      footprint: re,
      side: qe,
      xMm: Number((se[0] + xe[0] - F).toFixed(4)),
      yMm: Number((se[1] + xe[1] - v).toFixed(4)),
      widthMm: Number(Me.toFixed(3)),
      depthMm: Number(U.toFixed(3)),
      heightMm: Number(ye.toFixed(3)),
      heightSource: me !== void 0 ? "property" : "estimated"
    });
  }
  const h = e.replace(/\.kicad_pcb$/i, "").trim() || "KiCad board", p = Br(h);
  p.sketches = {};
  const f = ke(), M = {
    version: 1,
    id: f,
    name: `${h} outline`,
    plane: "XY",
    profile: { kind: "outline", id: ke(), points: W }
  };
  p.sketches[f] = M;
  const T = ke(), O = {
    id: T,
    kind: "extrusion",
    featureVersion: 1,
    sketchId: f,
    distance: c,
    symmetric: !1,
    name: `${h} PCB`,
    color: "#2d7a47",
    transform: ut(),
    reference: !0
  };
  p.nodes[T] = O;
  let G = T;
  const z = [], Z = c + 1;
  for (const ne of q) {
    const re = ke(), Q = ke(), se = Or(ne) < 0 ? [...ne].reverse() : ne;
    p.sketches[Q] = {
      version: 1,
      id: Q,
      name: "Board cutout",
      plane: "XY",
      profile: { kind: "outline", id: ke(), points: se }
    }, p.nodes[re] = {
      id: re,
      kind: "extrusion",
      featureVersion: 1,
      sketchId: Q,
      distance: Z,
      symmetric: !1,
      name: "Board cutout",
      color: "#2d7a47",
      transform: { position: [0, 0, -0.5], rotation: [0, 0, 0], scale: [1, 1, 1] },
      reference: !0
    }, z.push(re);
  }
  for (const ne of oe) {
    const re = ke();
    if (ne.slotLengthMm && ne.slotLengthMm > ne.diameterMm) {
      const Q = ke();
      p.sketches[Q] = {
        version: 1,
        id: Q,
        name: "Slot hole",
        plane: "XY",
        profile: { kind: "outline", id: ke(), points: em(ne.slotLengthMm, ne.diameterMm) }
      }, p.nodes[re] = {
        id: re,
        kind: "extrusion",
        featureVersion: 1,
        sketchId: Q,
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
    z.push(re);
  }
  if (z.length) {
    const ne = ke();
    p.nodes[ne] = {
      id: ne,
      kind: "boolean",
      operation: "subtract",
      inputs: [T, ...z],
      name: `${h} PCB`,
      color: "#2d7a47",
      transform: ut(),
      reference: !0
    }, G = ne;
  }
  if (p.roots.push(G), ce.length) {
    const ne = [];
    for (const re of ce) {
      const Q = ke(), se = re.side === "top" ? c + re.heightMm / 2 : -re.heightMm / 2;
      p.nodes[Q] = {
        id: Q,
        kind: "box",
        size: [re.widthMm, re.depthMm, re.heightMm],
        name: re.value ? `${re.reference} (${re.value})` : re.reference,
        color: "#3b4252",
        transform: { position: [re.xMm, re.yMm, se], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      }, ne.push(Q);
    }
    if (ne.length === 1)
      p.roots.push(ne[0]);
    else {
      const re = ke();
      p.nodes[re] = {
        id: re,
        kind: "boolean",
        operation: "union",
        inputs: ne,
        name: `${h} components`,
        color: "#3b4252",
        transform: ut(),
        reference: !0
      }, p.roots.push(re);
    }
  }
  return p.version = Math.max(p.version, 16), {
    fragment: fn(p),
    report: {
      fileName: e,
      sizeMm: [Number(j.toFixed(3)), Number(X.toFixed(3)), Number(c.toFixed(3))],
      offsetMm: [Number(F.toFixed(3)), Number(v.toFixed(3))],
      cutoutCount: q.length,
      holeCount: oe.length,
      skippedSmallHoles: te,
      componentCount: ce.length,
      explicitHeightCount: ue,
      estimatedHeightCount: u,
      holes: oe,
      components: ce
    }
  };
}
function Lm(e) {
  const [t, n, o] = e.sizeMm;
  return `${[
    g`Imported KiCad board ${e.fileName} as reference: ${t.toFixed(1)} × ${n.toFixed(1)} × ${o.toFixed(2)} mm`,
    g`${String(e.holeCount)} holes${e.cutoutCount ? g`, ${String(e.cutoutCount)} cutouts` : ""}`,
    g`${String(e.componentCount)} components (${String(e.explicitHeightCount)} explicit heights, ${String(e.estimatedHeightCount)} estimated)`
  ].join("; ")}.`;
}
export {
  Rs as ATTRIBUTION_3MF_PARTS,
  zm as BrepFormatError,
  Um as DEFAULT_FDM_SLICE_SETTINGS,
  bp as DEFAULT_PRINTABILITY_SETTINGS,
  Up as DEFAULT_VIEW,
  Vm as FREECAD_LIMITS_DESKTOP,
  Jm as FREECAD_LIMITS_TABLET,
  qm as FreecadError,
  Km as GeometryResourceLimitError,
  Ym as IDENTITY_PLACEMENT,
  Mn as KicadError,
  zh as LDRAW_LIMITS_DESKTOP,
  Om as LDRAW_LIMITS_TABLET,
  Gm as LDRAW_MIRROR_URL,
  Rd as LOST_VOLUME_SHARE,
  Gc as LYL_LIMITS_DESKTOP,
  Cm as LYL_LIMITS_TABLET,
  gs as LYL_READER_VERSION,
  mh as LYL_SCHEMAS,
  _t as LdrawError,
  Pa as LdrawMissingError,
  Jt as LylError,
  jp as MAX_MANUFACTURING_FINDINGS,
  _p as MAX_OVERLAP_BODIES,
  $m as MESH_IMPORT_FORMATS,
  Id as MODEL_LIBRARY_MESH_CHECK_VERSION,
  Ao as MODEL_LIBRARY_MESH_MAX_BYTES,
  hr as MODEL_LIBRARY_MESH_MAX_TRIANGLES,
  wp as PRINTABILITY_CHECK_VERSION,
  Nd as RENDER_VIEWS,
  Wm as SLICER_ROLE_INFILL,
  Xm as SLICER_ROLE_INNER_WALL,
  Zm as SLICER_ROLE_OUTER_WALL,
  Hm as SLICER_ROLE_SKIN,
  Qm as SLICER_ROLE_SKIRT,
  xp as TriangleBvh,
  ep as assemblyCutJogs,
  tp as blobSource,
  Vp as bookletPdf,
  Op as checkManufacturing,
  Lp as checkMechanism,
  Ru as checkMeshTopology,
  Mp as checkMinWall,
  Od as checkModelLibrarySTL,
  $p as checkPrintability,
  wm as compareModelChange,
  Kp as composePlacements,
  np as createGeometryKernel,
  xm as describeLoss,
  Mm as describePieces,
  Sa as encodePNG,
  rp as entriesLdrawLibrary,
  dm as export3MF,
  hm as exportAttributed3MF,
  mm as exportAttributedSTL,
  Pm as exportDocumentLdraw,
  Wh as exportLdrawPart,
  ch as exportMJCF,
  Em as exportMJCFArchive,
  Ep as exportMeshIssues,
  Jd as exportOBJ,
  vm as exportOBJArchive,
  hh as exportSDF,
  Am as exportSDFArchive,
  Cd as exportSTL,
  rh as exportURDF,
  Sm as exportURDFArchive,
  op as firstMaterial,
  Ap as formatExportMeshIssues,
  Lm as formatKicadReport,
  _m as formatLdrawExport,
  Tm as formatLdrawReport,
  jm as formatLylReport,
  sp as getBundledFontData,
  Zd as import3MF,
  Yc as importMeshFile,
  Vd as importOBJ,
  Kd as importPLY,
  zc as importSTL,
  ym as insertKcadCatalogModel,
  pm as insertModelLibrarySTL,
  gm as insertModelLibrarySource,
  Ys as inspectBodies,
  Np as inspectSurfaceBlends,
  Yp as invertPlacement,
  ip as isFreecadFileName,
  Gp as isIdentityPlacement,
  Dd as kcadCatalogFragment,
  Rm as kicadImport,
  Gh as ldrawFileName,
  Nm as ldrawImport,
  ap as ldrawLibraryPath,
  Vh as ldrawPartName,
  Im as lylImport,
  Gs as massProperties,
  Pp as materialMeasures,
  Bp as measureDesign,
  km as meshFileFragment,
  Ld as meshPieces,
  cp as normalizeFdmSettings,
  lp as openLdrawMirror,
  up as openZipLdrawLibrary,
  Uc as orientShells,
  Dm as packLdrawModel,
  fp as packedColor,
  Ud as parseMTL,
  Wp as planFreecadImport,
  dp as probeSections,
  Jp as rasterize,
  hp as readBrepTopology,
  mp as readFreecadDocument,
  Ih as readLylMesh,
  yh as readLylProject,
  bm as renderBodies,
  vp as repairMesh,
  Xp as rotateVector,
  wo as scriptParts,
  pp as sectionFrame,
  Zp as sketchIslands,
  Hp as sketchLoops,
  gp as sliceBodiesForFdm,
  Cp as symmetricEigen
};
