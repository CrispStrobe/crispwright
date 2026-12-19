var rl = Object.defineProperty;
var ol = (e, t, n) => t in e ? rl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Pe = (e, t, n) => ol(e, typeof t != "symbol" ? t + "" : t, n);
import { r as _t, b7 as Wt, $ as hn, t as p, b8 as xt, aJ as go, ag as _s, b9 as Pn, ba as qr, b1 as un, bb as Rr, bc as Da, bd as sl, aS as ve, be as il, bf as al, bg as ci, bh as To, bi as cl, bj as li, bk as Kr, bl as ui, bm as fi, bn as Na, bo as di, bp as _o, bq as ll, br as xn, bs as hi, bt as hs, bu as ul, bv as yo, bw as Ta, bx as ms, by as fl, bz as mi, bA as _a, bB as dl, bC as hl, u as cr, bD as pi, bE as ml, bF as ps, bG as gi, bH as yi, bI as pl, bJ as gl, bK as yl, bL as bl, bM as Pa, bN as Ra, bO as Tn, ao as wl, aa as xl, bP as Ml, bQ as Ps, bR as $l, bS as kl, bT as vl, bU as Yr, bV as La, bW as Fa, bX as Sl, bY as bi, bZ as Al, b_ as El, b$ as wi, c0 as Ba, c1 as rn, c2 as xi, c3 as Cl, c4 as Mi, c5 as Gr, c6 as Il, c7 as za, c8 as gs, c9 as Ua, aB as ut, ca as $i, cb as jl, cc as Wr, cd as Ol, ce as ys, cf as Dl, cg as Lr, ch as Ja, ci as Nl, cj as ki, ck as vi, cl as Si, cm as Ai, cn as Va, co as bs, cp as qa, cq as Tl, b6 as wr, as as Ei, cr as Ci, cs as Ii, ct as _l, cu as Pl, cv as Rl, cw as Ll, cx as Fl, cy as ji, cz as Oi, cA as Bl, cB as Di, cC as Ni, cD as Ti, cE as _i, cF as zl, cG as Ul, cH as Jl, cI as Vl, cJ as Pi, cK as ql, cL as Ri, cM as Li, cN as Kl, cO as Yl, cP as Gl, cQ as Wl, cR as Xl, aX as Fi, cS as Zl, cT as Hl, cU as Ql, cV as eu, cW as tu, cX as nu, cY as ru, cZ as Ka, c_ as Ya, c$ as ou, d0 as su, d1 as iu, d2 as au, d3 as cu, d4 as lu, d5 as Ga, d6 as Wa, at as uu, d7 as fu, d8 as du, d9 as hu, N as Rs, da as Xa, ad as Za, db as mu, a3 as pu, dc as mr, a0 as ur, dd as co, de as Ha, df as Ls, dg as Or, dh as Bi, di as gu, dj as yu, dk as bu, dl as wu, dm as xu, dn as Zt, dp as pr, dq as Qa, dr as Mu, ds as $u, dt as ku, z as vu, du as ec, aR as Fs, w as Su, e as Au, dv as Xt, dw as Eu, dx as Vt, dy as Cu, dz as zi, dA as tc, dB as nc, dC as Tt, dD as Iu, dE as kn, dF as ws, dG as ju, dH as Ou, dI as Po, dJ as Nr, dK as Du, dL as Nu, dM as Tu, dN as _u, dO as Pu, o as Ui } from "./geometry.worker-CymaX1A-.js";
import { aV as Em, dP as Cm, aP as Im, dQ as jm, aQ as Om, dR as Dm, F as Nm, dS as Tm, a as _m, c as Pm, S as Rm, b as Lm, d as Fm, dT as Bm, dU as zm, dV as Um, dW as Jm, dX as Vm, dY as qm, dZ as Km, d_ as Ym, n as Gm, d$ as Wm, e0 as Xm, e1 as Zm, e2 as Hm, aU as Qm, aO as ep, e3 as tp, e4 as np } from "./geometry.worker-CymaX1A-.js";
import { D as op, P as sp, T as ip, b as ap, c as cp } from "./printability-Dcu7f7a9.js";
import { t as Ru, b as xs, a as Lu, m as rc, S as Fu, c as Bu, w as zu, n as Uu } from "./mesh-repair-BjjI4OY5.js";
import { r as up } from "./mesh-repair-BjjI4OY5.js";
import { inspectBodies as Bs, massProperties as zs } from "./inspect-DZpQTeI2.js";
import { exportMeshIssues as dp, formatExportMeshIssues as hp, symmetricEigen as mp } from "./inspect-DZpQTeI2.js";
import { MAX_MANUFACTURING_FINDINGS as gp, checkManufacturing as yp } from "./manufacturing-CIhSfrWp.js";
import { inspectSurfaceBlends as wp } from "./blends-DIXP8ppt.js";
import { MAX_OVERLAP_BODIES as Mp, materialMeasures as $p } from "./materials-CN9CC_pL.js";
import { checkMechanism as vp } from "./mechanism-CPeGvkha.js";
import { measureDesign as Ap } from "./design-measure-Dnufav4S.js";
import { D as Cp, b as Ip, r as jp } from "./booklet-Dzhkn23d.js";
import { c as Dp, i as Np, a as Tp, p as _p, r as Pp, s as Rp, b as Lp } from "./exact/index-BdozcYNZ.js";
const Ju = /* @__PURE__ */ new Set(["__proto__", "prototype", "constructor"]), At = (e) => !!e && typeof e == "object" && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
function ze(e) {
  throw new Error(`Invalid session command: ${e}`);
}
const qn = (e) => typeof e == "string" && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$/.test(e) && !Ju.has(e);
function sn(e, t) {
  Object.keys(e).some((n) => !t.includes(n)) && ze("unsupported property");
}
function Ji(e) {
  (!Array.isArray(e) || e.length > 2e3 || !Array.from(e).every(qn) || new Set(e).size !== e.length) && ze("expected distinct object identifiers");
}
function Vu(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  function o(r) {
    if (!(r === null || typeof r == "string" || typeof r == "boolean")) {
      if (typeof r == "number") {
        Number.isFinite(r) || ze("numbers must be finite");
        return;
      }
      !Array.isArray(r) && !At(r) && ze("values must be JSON data"), n.push({ value: r });
    }
  }
  for (o(e); n.length; ) {
    const r = n.pop();
    if (r.exit) {
      t.delete(r.value);
      continue;
    }
    t.has(r.value) && ze("values must not be cyclic"), t.add(r.value), n.push({ value: r.value, exit: !0 });
    for (const s of Array.isArray(r.value) ? r.value : Object.values(r.value))
      o(s);
  }
}
function Vi(e) {
  (!At(e) || typeof e.present != "boolean") && ze("expected a before/after value"), sn(e, e.present ? ["present", "value"] : ["present"]), e.present && (Object.hasOwn(e, "value") || ze("missing value"), Vu(e.value));
}
const oc = (e) => typeof e == "string" && /^[a-zA-Z0-9_-]{1,96}$/.test(e);
function qi(e) {
  (!Array.isArray(e) || e.length > 2e3) && ze("expected joint relationships");
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    At(n) || ze("expected joint relationship"), sn(n, ["id", "bodyA", "bodyB"]), (!oc(n.id) || t.has(n.id) || !qn(n.bodyA) || !qn(n.bodyB) || n.bodyA === n.bodyB) && ze("invalid joint relationship"), t.add(n.id);
}
const qu = /^[A-Za-z0-9@][A-Za-z0-9@/._+-]{0,127}$/;
function sc(e) {
  At(e) || ze("expected kernel identity"), sn(e, ["id", "package", "version"]), [e.id, e.package, e.version].every((t) => typeof t == "string" && qu.test(t)) || ze("invalid kernel identity");
}
function Ku(e) {
  if (At(e) || ze("expected command context"), sn(e, ["sketchJoints", "bodyOperations", "kernel"]), e.sketchJoints === void 0 && e.bodyOperations === void 0 && e.kernel === void 0 && ze("expected command read dependencies"), e.kernel !== void 0 && sc(e.kernel), e.sketchJoints !== void 0) {
    (!Array.isArray(e.sketchJoints) || !e.sketchJoints.length || e.sketchJoints.length > 256) && ze("expected sketch joint context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.sketchJoints)
      At(n) || ze("expected sketch joint context"), sn(n, ["sketchId", "joints"]), (!qn(n.sketchId) || t.has(n.sketchId)) && ze("expected distinct sketch identifiers"), t.add(n.sketchId), qi(n.joints);
  }
  if (e.bodyOperations !== void 0) {
    (!Array.isArray(e.bodyOperations) || !e.bodyOperations.length || e.bodyOperations.length > 2e3) && ze("expected body operation context");
    const t = /* @__PURE__ */ new Set();
    for (const n of e.bodyOperations) {
      At(n) || ze("expected body operation context"), sn(n, ["bodyId", "kind", "joints", "tracers"]), (!qn(n.bodyId) || t.has(n.bodyId) || n.kind !== "mirror" && n.kind !== "pattern") && ze("expected distinct body operation identifiers"), t.add(n.bodyId), qi(n.joints), (!Array.isArray(n.tracers) || n.tracers.length > 32) && ze("expected tracer relationships");
      const o = /* @__PURE__ */ new Set();
      for (const r of n.tracers)
        At(r) || ze("expected tracer relationship"), sn(r, ["id", "bodyId"]), (!oc(r.id) || o.has(r.id) || !qn(r.bodyId)) && ze("invalid tracer relationship"), o.add(r.id);
    }
  }
}
function bo(e) {
  if ((!At(e) || e.version !== 1) && ze("unsupported command version"), e.kind === "undo" || e.kind === "redo")
    return sn(e, ["version", "kind"]), { version: 1, kind: e.kind };
  if (e.kind === "select")
    return sn(e, ["version", "kind", "ids"]), Ji(e.ids), { version: 1, kind: "select", ids: [...e.ids] };
  e.kind !== "apply" && ze("unknown command kind"), sn(e, ["version", "kind", "projectId", "label", "changes", "selection", "context"]), (!qn(e.projectId) || typeof e.label != "string") && ze("missing project identity or label"), Ji(e.selection), e.context !== void 0 && Ku(e.context), (!Array.isArray(e.changes) || !e.changes.length) && ze("expected document changes");
  const t = [];
  for (const r of e.changes) {
    At(r) || ze("expected a property change"), sn(r, ["path", "before", "after"]);
    const s = r.path;
    (!Array.isArray(s) || !s.length || s.length > 128 || !Array.from(s).every((i) => typeof i == "string")) && ze("invalid property path"), s[0] === "id" && ze("commands must preserve the project identity"), Vi(r.before), Vi(r.after), pn(r.before, r.after) && ze("empty property change"), t.push(s);
  }
  const n = t.map((r) => JSON.stringify(r)).sort();
  new Set(n).size !== n.length && ze("duplicate property path");
  const o = new Set(n);
  for (const r of t)
    for (let s = 1; s < r.length; s++)
      o.has(JSON.stringify(r.slice(0, s))) && ze("overlapping property paths");
  return structuredClone(e);
}
function Yu(e) {
  const t = bo(e);
  return t.kind === "undo" || t.kind === "redo" ? t.kind : t.kind === "select" ? `select ${JSON.stringify(t.ids)}` : `apply ${JSON.stringify(t)}`;
}
function Gu(e) {
  const t = /^(\S+)(?:\s+([\s\S]*))?$/.exec(e.trim());
  t || ze("expected a command");
  const n = t[1].toLowerCase(), o = t[2];
  if (n === "undo" || n === "redo")
    return o && ze(`${n} does not accept arguments`), { version: 1, kind: n };
  n !== "apply" && n !== "select" && ze("expected apply, select, undo or redo"), o || ze("missing JSON arguments");
  let r;
  try {
    r = JSON.parse(o);
  } catch {
    ze("malformed JSON arguments");
  }
  if (n === "select")
    return bo({ version: 1, kind: "select", ids: r });
  const s = bo(r);
  return s.kind !== "apply" && ze("apply requires a document command"), s;
}
const ic = (e) => JSON.parse(JSON.stringify(e)), Ki = (e) => e === void 0 ? { present: !1 } : { present: !0, value: ic(e) };
function pn(e, t) {
  if (e === t)
    return !0;
  const n = (a) => typeof a == "number" && !Number.isFinite(a) ? null : a && typeof a == "object" && !Array.isArray(a) && !At(a) ? ic(a) : a, o = n(e), r = n(t);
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
  if (!At(o) || !At(r))
    return !1;
  const s = Object.keys(o).filter((a) => o[a] !== void 0), i = Object.keys(r).filter((a) => r[a] !== void 0);
  return s.length === i.length && s.every((a) => Object.hasOwn(r, a) && pn(o[a], r[a]));
}
function ac(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(r) {
    if (n.has(r))
      return n.get(r);
    const s = e.nodes[r], i = !!s && (s.kind === "extrusion" || s.kind === "revolution" ? s.sketchId === t : _t(s).some(o));
    return n.set(r, i), i;
  }
  return (e.joints ?? []).filter((r) => o(r.bodyA) || o(r.bodyB)).map(({ id: r, bodyA: s, bodyB: i }) => ({ id: r, bodyA: s, bodyB: i })).sort((r, s) => r.id < s.id ? -1 : r.id > s.id ? 1 : 0);
}
function cc(e, t) {
  const n = /* @__PURE__ */ new Map();
  function o(s) {
    if (n.has(s))
      return n.get(s);
    const i = s === t || _t(e.nodes[s]).some(o);
    return n.set(s, i), i;
  }
  const r = (s, i) => s.id < i.id ? -1 : s.id > i.id ? 1 : 0;
  return {
    joints: (e.joints ?? []).filter((s) => o(s.bodyA) || o(s.bodyB)).map(({ id: s, bodyA: i, bodyB: a }) => ({ id: s, bodyA: i, bodyB: a })).sort(r),
    tracers: (e.tracers ?? []).filter((s) => o(s.bodyId)).map(({ id: s, bodyId: i }) => ({ id: s, bodyId: i })).sort(r)
  };
}
function Yi(e) {
  if (e?.kind === "mirror")
    return { kind: e.kind, source: e.source, plane: e.plane, offset: e.offset };
  if (e?.kind === "pattern")
    return { kind: e.kind, source: e.source, pattern: e.pattern };
}
function Wu(e, t, n, o, r) {
  e.id !== t.id && ze("commands must preserve the project identity");
  const s = [];
  function i(l, b, x) {
    if (!pn(l, b)) {
      if (At(l) && At(b) && x.length < 128) {
        for (const M of /* @__PURE__ */ new Set([...Object.keys(l), ...Object.keys(b)]))
          i(Object.hasOwn(l, M) ? l[M] : void 0, Object.hasOwn(b, M) ? b[M] : void 0, [...x, M]);
        return;
      }
      s.push({ path: x, before: Ki(l), after: Ki(b) });
    }
  }
  i(e, t, []);
  const a = Object.entries(e.sketches ?? {}).filter(([l, b]) => !pn(b, t.sketches?.[l])).map(([l]) => ({ sketchId: l, joints: ac(e, l) })), c = Object.values(e.nodes).flatMap((l) => l.kind !== "mirror" && l.kind !== "pattern" || pn(Yi(l), Yi(t.nodes[l.id])) ? [] : [{ bodyId: l.id, kind: l.kind, ...cc(e, l.id) }]);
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
function Gi(e, t) {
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
function Xu(e, t = {}) {
  const n = e.context?.kernel;
  if (!n)
    return;
  const o = (t.kernels ?? []).find((r) => r.id === n.id && r.package === n.package);
  if (!o)
    throw new Error(`Recorded command was built with the ${n.id} kernel (${n.package} ${n.version}), which this host does not provide`);
  if (o.version !== n.version)
    throw new Error(`Recorded command is stale: it was built with ${n.package} ${n.version}, but this host has ${o.version}`);
}
function Zu(e, t, n = {}) {
  if (t.projectId !== e.id)
    throw new Error("Recorded command belongs to a different project");
  Xu(t, n);
  for (const r of t.context?.sketchJoints ?? [])
    if (!e.sketches || !Object.hasOwn(e.sketches, r.sketchId) || !pn(ac(e, r.sketchId), r.joints))
      throw new Error(`Recorded command is stale: joint relationships changed for sketch ${r.sketchId}`);
  for (const r of t.context?.bodyOperations ?? [])
    if (e.nodes[r.bodyId]?.kind !== r.kind || !pn(cc(e, r.bodyId), { joints: r.joints, tracers: r.tracers }))
      throw new Error(`Recorded command is stale: joint or tracer relationships changed for ${r.kind} ${r.bodyId}`);
  for (const r of t.changes) {
    const { parent: s, key: i } = Gi(e, r.path), a = Object.hasOwn(s, i) ? s[i] : void 0;
    if (r.before.present ? a === void 0 || !pn(a, r.before.value) : a !== void 0)
      throw new Error(`Recorded command is stale at ${r.path.join(".")}`);
  }
  const o = structuredClone(e);
  for (const r of t.changes) {
    const { parent: s, key: i } = Gi(o, r.path);
    r.after.present ? Object.defineProperty(s, i, { value: structuredClone(r.after.value), enumerable: !0, writable: !0, configurable: !0 }) : delete s[i];
  }
  return o.id !== e.id && ze("commands must preserve the project identity"), (!At(o.nodes) || !t.selection.every((r) => Object.hasOwn(o.nodes, r))) && ze("selection refers to a missing object"), o;
}
function Wi(e, t) {
  const n = Yu(e);
  function o(r) {
    if (!(!r || typeof r != "object" || Object.isFrozen(r))) {
      Object.freeze(r);
      for (const s of Object.values(r))
        o(s);
    }
  }
  return o(e), Object.freeze({ command: e, text: n, summary: t });
}
const Ro = /* @__PURE__ */ new WeakMap();
function Us(e) {
  if (Ro.has(e))
    return Ro.get(e);
  let t;
  try {
    const n = hn(e);
    t = { loft: n.usesLoft, smooth: n.usesSmoothLoft, pairing: n.usesLoftPairing };
  } catch {
    t = void 0;
  }
  return t !== void 0 && Object.isFrozen(e) && Ro.set(e, t), t;
}
function lc(e) {
  return Us(e)?.loft;
}
function uc(e) {
  return Us(e)?.smooth;
}
function fc(e) {
  return Us(e)?.pairing;
}
function dc(e) {
  return e.version === 1 && lc(e) === !0;
}
function Hu(e, t) {
  let n = !1, o = !1, r = !1;
  for (const [s, i] of Object.entries(t.nodes)) {
    if (i.kind !== "code")
      continue;
    o || (o = uc(i.program) === !0), r || (r = fc(i.program) === !0);
    const a = e.nodes[s], c = a?.kind === "code" ? a.program : void 0;
    if (c && (c === i.program || Wt(c, i.program))) {
      n || (n = i.program.version === 2);
      continue;
    }
    let l = i.program.version;
    c && l === 1 && !dc(c) && (l = 2), l === 2 && lc(i.program) === !1 && (l = 1), l !== i.program.version && (t.nodes[s] = { ...i, program: { ...i.program, version: l } }), n || (n = l === 2);
  }
  n && t.version < 42 && (t.version = 42), o && t.version < 43 && (t.version = 43), r && t.version < 46 && (t.version = 46);
}
function Qu(e) {
  if (e) {
    if (e.kind === "boolean")
      return e.inputs[0];
    if (e.kind === "exact-feature" || e.kind === "mirror" || e.kind === "pattern" || e.kind === "split")
      return e.source;
  }
}
function Xi(e, t) {
  const n = [];
  for (let o = t, r = 0; !e.roots.includes(o) && r < 64; r++) {
    const s = Object.values(e.nodes).find((i) => _t(i).includes(o));
    if (!s)
      break;
    n.push(s.id), o = s.id;
  }
  return n;
}
function ef(e, t, n, o = 0) {
  const r = structuredClone(e), s = r.nodes[t];
  if (!s)
    throw new Error(p`Step not found: ${t}`);
  const i = s.kind === "boolean" ? s.inputs[o] : Qu(s);
  if (i) {
    const l = n(i);
    return r.nodes[l.id] = l, s.kind === "boolean" ? s.inputs = s.inputs.map((b, x) => x === o ? l.id : b) : (s.kind === "exact-feature" || s.kind === "mirror" || s.kind === "pattern" || s.kind === "split") && (s.source = l.id), { document: r, insertedId: l.id, downstream: [t, ...Xi(r, t)] };
  }
  const a = n(t);
  r.nodes[a.id] = a;
  const c = Object.values(r.nodes).find((l) => l.id !== a.id && _t(l).includes(t));
  return c ? (c.kind === "boolean" ? c.inputs = c.inputs.map((l) => l === t ? a.id : l) : c.kind === "exact-feature" ? (c.source === t && (c.source = a.id), c.others && (c.others = c.others.map((l) => l === t ? a.id : l))) : (c.kind === "mirror" || c.kind === "pattern" || c.kind === "split") && c.source === t && (c.source = a.id), { document: r, insertedId: a.id, downstream: [c.id, ...Xi(r, c.id)] }) : (r.roots = r.roots.map((l) => l === t ? a.id : l), { document: r, insertedId: a.id, downstream: [] });
}
function tf(e, t) {
  const [n, o, r] = e.scale, s = Math.abs(n - o) < 1e-9 && Math.abs(o - r) < 1e-9, i = t.rotation.some((x) => Math.abs(x) > 1e-9);
  if (!s && i)
    throw new Error(p("The feature was stretched after it was made, so it cannot be removed. Reset its scale first."));
  const a = go(e.rotation), c = go(t.rotation), l = [0, 1, 2].flatMap((x) => [0, 1, 2].map((M) => a[3 * x] * c[M] + a[3 * x + 1] * c[3 + M] + a[3 * x + 2] * c[6 + M])), b = e.rotation.every((x) => x === 0) ? [...t.rotation] : i ? _s(l) : [...e.rotation];
  return { position: Pn(t.position, e), rotation: b, scale: t.scale.map((x, M) => x * e.scale[M]) };
}
function nf(e, t) {
  const n = e.nodes[t];
  if (n?.kind !== "exact-feature")
    throw new Error(p("Select an exact feature"));
  const o = e.nodes[n.source], r = e.roots.indexOf(t), s = (b) => b === t ? o.id : Array.isArray(b) ? b.map(s) : b && typeof b == "object" ? Object.fromEntries(Object.entries(b).map(([x, M]) => [x, s(M)])) : b, { physics: i, role: a, ...c } = o, l = new Set(e.roots.filter((b) => b !== t).map((b) => e.nodes[b].name));
  e.nodes[o.id] = {
    ...c,
    color: n.color,
    transform: tf(n.transform, o.transform),
    ...n.physics ? { physics: n.physics } : {},
    ...n.role ? { role: n.role } : {},
    ...r >= 0 ? { name: xt(o.name, l) } : {}
  };
  for (const b of Object.values(e.nodes))
    b.id !== t && ("source" in b && b.source === t || _t(b).includes(t)) && (e.nodes[b.id] = { ...b, ..."source" in b && b.source === t ? { source: o.id } : {}, ..."inputs" in b ? { inputs: b.inputs.map((x) => x === t ? o.id : x) } : {} });
  r >= 0 && (e.roots[r] = o.id), delete e.nodes[t];
  for (const b of n.others ?? [])
    !e.roots.includes(b) && !Object.values(e.nodes).some((x) => _t(x).includes(b)) && e.roots.splice(r >= 0 ? e.roots.indexOf(o.id) + 1 : e.roots.length, 0, b);
  e.parametric && (e.parametric.bindings = e.parametric.bindings.filter((b) => b.nodeId !== t));
  for (const b of ["assembly", "joints", "tracers", "drawings"])
    e[b] && (e[b] = s(e[b]));
  return o.id;
}
function hc(e, t, n) {
  const o = [];
  for (const s of e) {
    const i = { ...structuredClone(s), id: ve(), bodyA: t.get(s.bodyA), bodyB: t.get(s.bodyB) };
    i.control && [...n, ...o].some((a) => a.control?.port === i.control.port) && (i.control = { port: Ba([...n, ...o]) }), o.push(i);
  }
  const r = new Map(e.map((s, i) => [s.id, o[i].id]));
  for (const s of o)
    if (s.gearMesh) {
      const i = r.get(s.gearMesh.joint);
      i ? s.gearMesh = { ...s.gearMesh, joint: i } : delete s.gearMesh;
    }
  return o;
}
function Ue(e, t) {
  if (!(e.version >= t)) {
    if (xn(e), e.version < 6 && Object.hasOwn(e, "modelSource"))
      throw new Error(p("Legacy modelSource data cannot be overwritten"));
    Tn(e), e.version = t;
  }
}
function Vn(e, t) {
  if (ps(t).some((n) => $l(n.relations)) && Ue(e, kl), t.kind === "region" && t.edgeMatches !== void 0)
    Ue(e, 38);
  else if (t.kind === "region" && t.placements !== void 0)
    Ue(e, Array.isArray(t.placements) && t.placements.some((n) => n?.referenceEdge !== void 0 || n?.targetEdge !== void 0) ? 37 : 36);
  else if (t.kind === "region" && vl(t))
    Ue(e, 35);
  else if (t.kind === "outline" && t.relations !== void 0) {
    const n = new Set(t.relations.map((o) => o.kind));
    Ue(e, n.has("arc-tangent") ? 34 : n.has("tangent") ? 33 : n.has("radius") ? 32 : 31);
  } else t.kind === "path" ? Ue(e, t.segmentConstraints !== void 0 ? 28 : t.anchors !== void 0 || t.vertexIds !== void 0 ? 16 : 15) : e.version < 3 && (e.version = 3);
}
function Zi(e, t, n, o, r) {
  return Ue(e, 12), e.nodes[t] = {
    id: t,
    kind: "revolution",
    featureVersion: 1,
    sketchId: n,
    angle: o.angle,
    ...o.axisOffset === void 0 ? {} : { axisOffset: o.axisOffset },
    name: xt(p("Revolution"), new Set(e.roots.map((s) => e.nodes[s].name))),
    color: "#eea52b",
    transform: { ...ut(), position: r }
  }, e.roots.push(t), [t];
}
const mc = (e) => e === "split" ? {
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
}, Ms = (e, t) => e === "thicken" ? p`Thickened ${t}` : e === "join" ? p`Join of ${t}` : e === "split" ? p`${t}, cut` : e === "sheet-fillet" ? p`Fillet of ${t}` : e === "trim" ? p`${t} trimmed` : e === "fillet" ? p`Fillet of ${t}` : e === "chamfer" ? p`Chamfer of ${t}` : e === "shell" ? p`Shell of ${t}` : e === "draft" ? p`Draft of ${t}` : e === "sheet" ? p`Sheet of ${t}` : e === "flange" ? p("Flange") : e === "bend" ? p("Bend") : e === "hem" ? p("Hem") : e === "extrude" ? p`Extrusion on ${t}` : e === "cut" ? p`Cut in ${t}` : p("Cut-out"), $s = (e) => qa(e) ? Va : ou(e) ? eu : su(e) ? tu : iu(e) ? nu : au(e) ? ru : cu(e) ? bs : lu(e) ? ms : Ga(e) ? Ka : Wa(e) ? yo : uu(e.edges) ? Ya : 41;
function xr(e, t, n) {
  const { kind: o, source: r } = n, s = e.nodes[r], i = e.roots.indexOf(r), a = mc(o);
  if (i < 0 || !s || s.reference)
    throw new Error(a.selection);
  if (e.joints?.some((b) => b.bodyA === r || b.bodyB === r))
    throw new Error(a.joints);
  if (e.tracers?.some((b) => b.bodyId === r))
    throw new Error(a.tracers);
  Ue(e, o === "mirror" ? 13 : o === "pattern" ? 14 : $s(n));
  const c = s.physics, l = o === "mirror" ? p`Mirror of ${s.name}` : o === "pattern" ? p`Pattern of ${s.name}` : Ms(n.operation, s.name);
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
function Mr(e, t, n) {
  Dn(e, t);
  const o = mc(n), r = (s, i = /* @__PURE__ */ new Set()) => s === t ? !0 : i.has(s) ? !1 : (i.add(s), _t(e.nodes[s]).some((a) => r(a, i)));
  if (e.joints?.some((s) => r(s.bodyA) || r(s.bodyB)))
    throw new Error(o.joints);
  if (e.tracers?.some((s) => r(s.bodyId)))
    throw new Error(o.tracers);
}
const pc = (e, t, n) => t === n || _t(e.nodes[t]).some((o) => pc(e, o, n));
function Qn(e) {
  return Object.fromEntries(ys.filter((t) => e[t] !== void 0).map((t) => [t, structuredClone(e[t])]));
}
const lo = (e) => ({
  ...e,
  ...e.provenance !== void 0 ? { provenance: structuredClone(e.provenance) } : {},
  transform: { position: [...e.transform.position], rotation: [...e.transform.rotation], scale: [...e.transform.scale] },
  ...e.kind === "box" ? { size: [...e.size] } : {},
  ...e.kind === "boolean" ? { inputs: [...e.inputs] } : {},
  ...e.kind === "split" ? { normal: [...e.normal] } : {}
}), rf = (e, t) => e.kind === "mesh" && t.kind === "mesh" ? e.positions !== t.positions && (e.positions.length !== t.positions.length || !e.positions.every((n, o) => n === t.positions[o])) || e.indices !== t.indices && (e.indices.length !== t.indices.length || !e.indices.every((n, o) => n === t.indices[o])) ? !1 : Wt({ ...e, positions: null, indices: null }, { ...t, positions: null, indices: null }) : Wt(e, t);
function Lo(e, t) {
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
      return _t(i).some(r);
    };
    if (r(n.id))
      throw new Error(p`Edit ${n.name} through its shape parameters, or detach its generator first`);
  }
}
function uo(e, t) {
  const n = (o) => {
    const r = e.nodes[o];
    return Ps(r) ? r.sketchId === t : _t(r).some(n);
  };
  if (e.joints?.some((o) => n(o.bodyA) || n(o.bodyB)))
    throw new Error(p("Detach joints before editing their sketches"));
}
function $r(e, t, n) {
  const o = e.sketches?.[t];
  if (!o)
    throw new Error(p("Sketch does not exist"));
  uo(e, t);
  const r = { ...o, ...structuredClone(n) };
  if (r.profile.id !== o.profile.id || r.profile.kind !== o.profile.kind)
    throw new Error(p("Keep sketch profile identity and kind when editing"));
  n.profile && (Vn(e, r.profile), Ml(o.profile, r.profile, ve)), r.artworkProfile !== void 0 && e.version < 40 ? e.version = 40 : r.artworkSourceId !== void 0 && e.version < 39 && (e.version = 39), e.sketches[t] = r;
}
function Fo(e) {
  const t = [];
  for (const [n, o] of Object.entries(e.sketches ?? {})) {
    if (o.profile?.kind !== "region" || o.profile.placements === void 0)
      continue;
    const r = yl(o.profile, (s) => cr(s, e));
    r !== o.profile && (e.sketches[n] = { ...o, profile: r }, t.push(n));
  }
  return t;
}
function Xr(e, t) {
  return Object.values(t.sketches ?? {}).flatMap((n) => ps(n.profile).flatMap((o) => {
    if (!o.relations?.length)
      return [];
    const r = e.sketches?.[n.id]?.profile, s = r && ps(r).find((x) => x.id === o.id), i = o === s || Wt(o, s);
    if (i && t.parametric === e.parametric)
      return [];
    const a = gi(o, (x) => cr(x, t), (x) => cr(x, t, "deg"));
    if (i && Wt(a, gi(o, (x) => cr(x, e), (x) => cr(x, e, "deg"))))
      return [];
    const c = { points: o.points, constraints: a.filter((x) => !yi(x)) }, l = a.filter(yi), b = _a(c, o.points);
    return b && pl(o.points, o.bulges, l) ? [] : [{ sketch: n, profile: o, request: c, curves: l, chordsSatisfied: b }];
  }));
}
function Hi(e, t, n, o, r = !1) {
  const s = new Map(Object.keys(t.nodes).map((b) => [b, ve()]));
  Math.max(e.version, t.version) >= 5 && (xn(e), xn(t)), t.version >= 8 && e.version < 8 && Tn(e), !e.roots.length && e.simulation === void 0 && t.version >= 8 && t.simulation && (e.simulation = structuredClone(t.simulation)), e.version = Math.max(e.version, t.version);
  const i = new Map((t.version >= 5 ? t.provenance?.records ?? [] : []).map((b) => [b.id, ve()]));
  t.version >= 5 && t.provenance && (e.provenance = { version: 1, records: [...e.provenance?.records ?? [], ...t.provenance.records.map((b) => ({ ...structuredClone(b), id: i.get(b.id) }))] });
  const a = new Map(Object.keys(t.sketches ?? {}).map((b) => [b, ve()]));
  for (const [b, x] of Object.entries(t.sketches ?? {})) {
    e.sketches ?? (e.sketches = {});
    const M = structuredClone(x);
    M.id = a.get(b), M.profile.id = ve(), delete M.artworkSourceId, delete M.artworkProfile, typeof M.plane == "object" && (M.plane = { face: Ua(M.plane.face, (S) => s.get(S)) }), e.sketches[M.id] = M;
  }
  const c = new Set(e.roots.map((b) => e.nodes[b].name));
  for (const [b, x] of Object.entries(t.nodes)) {
    const M = lo(x);
    t.version >= 5 && M.provenance && (M.provenance = M.provenance.map((S) => i.get(S))), M.id = s.get(b), Ps(M) && (M.sketchId = a.get(M.sketchId)), M.kind === "exact-feature" && M.sketchId && (M.sketchId = a.get(M.sketchId)), M.kind === "boolean" && (M.inputs = M.inputs.map((S) => s.get(S))), (M.kind === "mirror" || M.kind === "split" || M.kind === "pattern" || M.kind === "exact-feature" || M.kind === "instance") && (M.source = s.get(M.source)), M.kind === "exact-feature" && Object.assign(M, gs(M, (S) => s.get(S))), t.roots.includes(b) && n(M), e.nodes[M.id] = M;
  }
  t.parametric || za(t, e, s);
  const l = t.roots.map((b) => s.get(b));
  e.roots.push(...l);
  for (const b of l)
    e.nodes[b].name = xt(e.nodes[b].name, c), c.add(e.nodes[b].name);
  if (o && Zl(e, t, s, o, a), t.version >= 8 && t.tracers?.length && (e.version < 8 && Tn(e), e.tracers = [...e.tracers ?? [], ...t.tracers.map((b) => ({ ...structuredClone(b), id: ve(), bodyId: s.get(b.bodyId) }))]), t.joints?.length && (e.joints = [...e.joints ?? [], ...hc(t.joints, s, e.joints ?? [])]), t.assembly?.groups?.length) {
    const b = new Map(t.assembly.groups.map((S) => [S.id, ve()])), x = e.assembly ?? { version: 1 }, M = (t.assembly.views ?? []).map((S) => ({ ...structuredClone(S), id: ve(), steps: S.steps.map((g) => ({ ...structuredClone(g), id: ve(), ...g.group !== void 0 ? { group: b.get(g.group) } : {}, ...g.bodies ? { bodies: g.bodies.map((F) => s.get(F)) } : {} })) }));
    e.assembly = { ...x, groups: [...x.groups ?? [], ...t.assembly.groups.map((S) => ({ ...structuredClone(S), id: b.get(S.id), members: S.members.map((g) => s.get(g)), ...S.parent !== void 0 ? { parent: b.get(S.parent) } : {} }))], ...M.length ? { views: [...x.views ?? [], ...M] } : {} };
  }
  if (t.assembly?.mates?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, mates: [...b.mates ?? [], ...Hl(t.assembly.mates, s, ve)] };
  }
  if (t.instructions && (e.instructions = Ql(e.instructions, t.instructions, s, ve)), r && t.assembly?.suppressed?.length) {
    const b = e.assembly ?? { version: 1 };
    e.assembly = { ...b, suppressed: [...b.suppressed ?? [], ...t.assembly.suppressed.map((x) => s.get(x))] };
  }
  return l;
}
function of(e, t) {
  const n = Pn(t.position, { ...e, scale: [1, 1, 1] });
  return t.rotation.every((o) => o === 0) ? { position: n, rotation: [...e.rotation], scale: [...t.scale] } : { position: n, rotation: _s(sf(go(e.rotation), go(t.rotation))), scale: [...t.scale] };
}
const sf = (e, t) => {
  const n = new Array(9).fill(0);
  for (let o = 0; o < 3; o++)
    for (let r = 0; r < 3; r++)
      for (let s = 0; s < 3; s++)
        n[o * 3 + r] += e[o * 3 + s] * t[s * 3 + r];
  return n;
}, nn = (e) => e.assembly ?? { version: 1 };
function af(e, t, n) {
  Ue(e, 50);
  const o = nn(e), r = t.map(() => ve()), s = t.map((i, a) => {
    if (i.parent !== void 0 && !(i.parent >= 0 && i.parent < a))
      throw new Error("Import groups must list parents first");
    return { id: r[a], name: i.name.trim().slice(0, 160) || p("STEP assembly"), members: i.members.map((c) => n[c]), ...i.parent !== void 0 ? { parent: r[i.parent] } : {}, ...i.source ? { source: structuredClone(i.source) } : {} };
  });
  e.assembly = { ...o, groups: [...o.groups ?? [], ...s] };
}
function cf(e, t) {
  if (!e.roots.some((r) => e.nodes[r]?.kind === "instance"))
    return;
  const n = new Set(e.roots), o = (r) => r.transform.scale.every((s) => s === 1);
  for (const r of [...e.roots]) {
    const s = e.nodes[r];
    if (s?.kind !== "instance" || n.has(s.source) && e.nodes[s.source].kind !== "instance")
      continue;
    const i = s.source, a = e.nodes[i];
    if (a) {
      const l = e.roots.filter((M) => _t(e.nodes[M]).includes(i)), b = l.length === 1 ? e.nodes[l[0]] : void 0;
      if (!!b && o(b) && (b.kind === "exact-feature" || b.kind === "boolean" && b.inputs[0] === i && (b.operation === "subtract" || !!b.useHoleRoles && b.inputs.slice(1).every((M) => e.nodes[M].role === "hole")))) {
        e.nodes[r] = { ...s, source: b.id, transform: bl(s.transform, a.transform) };
        continue;
      }
    }
    const c = Pa(e, r, a ? e : t, ve);
    e.assembly?.mates?.length && (e.assembly = { ...e.assembly, mates: Ra(e.assembly.mates, r, (l) => c.get(l)) });
  }
}
const gc = (e) => /\bfit\s*"/.test(e.source), er = /* @__PURE__ */ new Map();
function fo(e) {
  if (!gc(e))
    return;
  if (er.has(e.source))
    return er.get(e.source);
  let t;
  try {
    t = hn({ ...e, parameters: {} }).fits;
  } catch {
    t = void 0;
  }
  return er.size > 64 && er.delete(er.keys().next().value), er.set(e.source, t), t;
}
function lf(e, t) {
  const n = fu(e), o = n ? fo(t) : void 0;
  if (!(!n || !o))
    for (const [r, s] of Object.entries(o)) {
      const i = Na(s);
      if (!i)
        throw new Error(p`There is no fit “${s}”; printer fits lists them.`);
      const a = t.parameters[r];
      if (a !== void 0 && a.replace(/\s+/g, " ").trim() !== du(hu(n, i).value))
        throw new Error(p`${r} comes from the printer profile ${n.name} (fit “${i.name}”); change it there.`);
    }
}
function vo(e = Rr(), t = {}) {
  const n = Object.freeze((t.kernels ?? []).map((d) => (sc(d), Object.freeze({ id: d.id, package: d.package, version: d.version }))));
  let o;
  function r(d, m, y) {
    const h = d.nodes[m];
    if (h?.kind !== "exact-feature" && h?.kind !== "surface")
      throw new Error(p("Select an exact feature"));
    if (!o)
      throw new Error(p("Exact display meshes can only be committed by the exact kernel."));
    if (y.sourceKey !== (h.kind === "surface" ? wl(d, m) : xl(d, m)))
      throw new Error(p("The model changed while the exact kernel was running. Recompute the exact features again."));
    const $ = y.sheet ? { sheet: !0, ...y.openEdges?.length ? { openEdges: y.openEdges.map((W) => Array.from(W)) } : {} } : {}, P = y.fit ? { fit: { maxDistance: y.fit.maxDistance, rmsDistance: y.fit.rmsDistance } } : {}, D = { ...h, display: { sourceKey: y.sourceKey, positions: Array.from(y.positions), indices: Array.from(y.indices), ...$, ...P } };
    h.kind === "exact-feature" && h.operation === "join" && (y.sheet ? D.reference = !0 : delete D.reference), d.nodes[m] = D;
  }
  let s = qr(un(e)), i = [], a = 0, c = "Opened", l = !1, b = !1;
  const x = [], M = [], S = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), F = (d) => {
    for (const m of [...g])
      try {
        m(d);
      } catch {
      }
  }, _ = (d, m) => {
    g.size && F(Wi(d, m));
  }, I = () => ({ document: s, selection: Object.freeze([...i]), revision: a, canUndo: !!x.length, canRedo: !!M.length, label: c }), R = () => {
    for (const d of [...S])
      d(I());
  }, B = () => ({ document: s, selection: [...i], label: c });
  function A(d, m, y) {
    const h = { ...s, ...s.version >= 8 && s.tracers ? { tracers: structuredClone(s.tracers) } : {}, roots: [...s.roots], ...s.joints ? { joints: structuredClone(s.joints) } : {}, ...s.parametric ? { parametric: structuredClone(s.parametric) } : {}, ...s.sketches ? { sketches: structuredClone(s.sketches) } : {}, nodes: Object.fromEntries(Object.entries(s.nodes).map(([Y, se]) => [Y, lo(se)])) }, $ = m(h);
    cf(h, s);
    const P = Fo(h);
    li(h), (h.printers || Object.values(h.nodes).some((Y) => Y.kind === "code" && gc(Y.program) || Y.kind === "hole" && !!Y.standard.printerFit)) && (h.version < Kr && Ue(h, Kr), ui(h, fo)), h.printers && h.version < fi && h.printers.profiles.some((Y) => Object.keys(Y.fits).some((se) => Na(se)?.kind === "play")) && Ue(h, fi), h.version < di && (h.printers?.profiles.some((Y) => Object.keys(Y.fits).some(_o)) || Object.values(h.nodes).some((Y) => Y.kind === "hole" && !!Y.standard.printerFit && _o(Y.standard.printerFit) || Y.kind === "code" && Object.values(fo(Y.program) ?? {}).some(_o))) && Ue(h, di), Hu(s, h), ll(h), (l || h.version >= 6 && h.modelSource) && (xn(h), h.version = Math.max(6, h.version), h.modelSource = { version: 1, language: "brickwright-design", source: hi(h.modelSource?.source, h) }), h.version < hs && ul(h) && Ue(h, hs), h.version < yo && Ta(h) && Ue(h, yo), h.version < ms && fl(h) && Ue(h, ms), To(h);
    for (const Y of P)
      uo(h, Y);
    if (y && !Wt(h, y))
      throw new Error("Recorded command no longer matches the current model rules");
    for (const [Y, se] of Object.entries(h.nodes)) {
      const ne = s.nodes[Y];
      ne && rf(se, ne) && (h.nodes[Y] = ne);
    }
    const D = (Y) => {
      const { nodes: se, ...ne } = Y;
      return ne;
    };
    if (pn(D(h), D(s)) && Object.keys(h.nodes).length === Object.keys(s.nodes).length && Object.entries(h.nodes).every(([Y, se]) => s.nodes[Y] === se))
      return;
    const W = qr(h), V = $ ?? i.filter((Y) => !!W.nodes[Y]), ee = g.size ? Wi(Wu(s, W, d, V, o), d) : void 0;
    x.push(B()), x.length > 100 && x.shift(), M.length = 0, s = W, i = V, c = d, a++, ee && F(ee), R();
  }
  function j(d, m, y = []) {
    A(d, (h) => {
      const $ = structuredClone(h.printers ?? { profiles: [] });
      if (m($), $.profiles.length > mi)
        throw new Error(p`At most ${mi} printer profiles`);
      if ($.active !== void 0 && !$.profiles.some((P) => P.id === $.active) && delete $.active, $.profiles.length ? h.printers = $ : delete h.printers, y.length) {
        h.version < Kr && Ue(h, Kr), ui(h, fo);
        for (const { id: P, display: D } of y)
          r(h, P, D);
      }
    });
  }
  function X(d, m = /* @__PURE__ */ new Map(), y = []) {
    A("Edit parameters", (h) => {
      h.version === 1 && (h.version = 2), h.version < pi && d.bindings.some(($) => ml($.property) !== void 0) && (xn(h), h.version = pi), h.parametric = structuredClone(d);
      for (const [$, P] of m)
        $r(h, $, { profile: P });
      if (y.length) {
        li(h);
        for (const { id: $, display: P } of y)
          r(h, $, P);
      }
    });
  }
  function Q(d, m) {
    if (m.throwIfAborted(), b || a !== d)
      throw new Error(p("The model changed while solving outline constraints. Apply again."));
  }
  async function G(d, m, y, h, $) {
    Q($, h);
    const P = /* @__PURE__ */ new Map();
    for (const { sketch: D, profile: W, request: V, curves: ee, chordsSatisfied: Y } of Xr(d, m))
      try {
        const se = Y ? W.points : await y(structuredClone(V), h);
        if (Q($, h), !_a(V, se))
          throw new Error(p("The solved outline did not meet every constraint."));
        const ne = dl(se, W.bulges, ee), H = { ...W, points: structuredClone(se), ...ne ? { bulges: ne } : {} }, re = P.get(D.id) ?? D.profile;
        P.set(D.id, re.kind === "region" ? { ...re, loops: re.loops.map((ge) => ge.id === W.id ? H : ge) } : H);
      } catch (se) {
        Q($, h);
        const ne = se instanceof Error ? se.message : String(se);
        throw new Error(p`Outline “${D.name}”: ${ne}`);
      }
    for (const D of Object.values(m.sketches ?? {})) {
      const W = P.get(D.id) ?? D.profile;
      if (!(W?.kind !== "region" || W.edgeMatches === void 0))
        try {
          const V = await hl(W, (ee) => cr(ee, m), async (ee, Y) => (Q($, Y), y(ee, Y)), h);
          Q($, h), V !== W && P.set(D.id, V);
        } catch (V) {
          Q($, h);
          const ee = V instanceof Error ? V.message : String(V);
          throw new Error(p`Outline “${D.name}”: ${ee}`);
        }
    }
    return P;
  }
  const q = /* @__PURE__ */ new WeakSet(), K = () => {
    if (s.version < 6 && Object.hasOwn(s, "modelSource"))
      throw new Error(p("Legacy modelSource data cannot be overwritten"));
    xn(s);
  };
  function oe(d, m) {
    if (K(), m.expectedRevision !== void 0 && m.expectedRevision !== a)
      throw new Error(p("The design changed while editing source. Reload or merge your draft."));
    let y = gl(d, s, { regenerate: m.regenerate });
    for (const [P, D] of Object.entries(s.nodes)) {
      const W = y.nodes[P];
      if (W && s.version >= 5 && D.provenance?.some((V) => !W.provenance?.includes(V)))
        throw new Error(p("Keep source attribution on retained geometry"));
    }
    for (const P of Object.values(y.nodes))
      if (P.kind === "boolean" && P.inputs.some((D) => y.nodes[D]?.reference))
        throw new Error(p("Reference helpers cannot be combined into printable solids"));
    const h = [], $ = (P) => {
      const { name: D, color: W, transform: V, physics: ee, provenance: Y, generator: se, ...ne } = P;
      return ne;
    };
    for (const [P, D] of Object.entries(s.nodes)) {
      const W = y.nodes[P];
      if (!D.generator || !W?.generator)
        continue;
      const V = /* @__PURE__ */ new Set(), ee = (Y) => {
        if (V.has(Y))
          return;
        V.add(Y);
        const se = s.nodes[Y];
        _t(se).forEach(ee);
      };
      ee(P);
      for (const Y of V)
        if (Y !== P && !Wt(s.nodes[Y], y.nodes[Y]))
          throw new Error(p("Edit generated construction through its recipe, or detach the generator"));
      if (!Wt($(D), $(W)))
        throw new Error(p("Edit generated construction through its recipe, or detach the generator"));
      Wt(D.generator, W.generator) || h.push(P);
    }
    for (const [P, D] of Object.entries(y.nodes))
      D.generator && !s.nodes[P]?.generator && h.push(P);
    for (const [P, D] of Object.entries(s.nodes))
      D.generator && y.nodes[P] && !y.nodes[P].generator && y.nodes[P].physics && (y.nodes[P].physics = { ...y.nodes[P].physics, sourcePreset: void 0 });
    if (h.length) {
      if (!m.regenerate)
        throw new Error(p("Generator source edits need the shape reconstruction callback"));
      const P = { ...y };
      delete P.modelSource;
      const D = vo(P);
      try {
        for (const W of h)
          D.replaceGenerated(W, m.regenerate(y.nodes[W].generator, y.nodes[W].name));
        y = structuredClone(D.state.document);
      } finally {
        D.dispose();
      }
    }
    return delete y.modelSource, y;
  }
  function ce(d, m, y) {
    if (b || a !== y)
      throw new Error(p("The design changed while editing source. Reload or merge your draft."));
    m.modelSource = { version: 1, language: "brickwright-design", source: hi(d, m) };
    const h = Object.freeze({ document: qr(un(m)), revision: y });
    return q.add(h), h;
  }
  function te(d, m = {}) {
    const y = a, h = s, $ = oe(d, m);
    if (ci($), Xr(h, $).length)
      throw new Error(p("This source edit requires solving its outline constraints."));
    const P = Fo($);
    To($);
    for (const D of P)
      uo($, D);
    return ce(d, $, y);
  }
  const ue = {
    get state() {
      return I();
    },
    // Labels describe the actions restored by each undo/redo, without copying geometry.
    get history() {
      return { past: x.map((d, m) => x[m + 1]?.label ?? c), future: [...M].reverse().map((d) => d.label) };
    },
    /** The model as it was `steps` Undo steps ago (1: before the last edit), read-only; undefined
     * past the start of the history. For comparisons (`diff undo <n>`); it changes nothing. */
    pastDocument(d) {
      return Number.isSafeInteger(d) && d >= 1 ? x[x.length - d]?.document : void 0;
    },
    get modelSource() {
      return s.version >= 6 && s.modelSource ? s.modelSource.source : cl(s);
    },
    enableModelSource() {
      K(), l = !0;
    },
    /** True after `enableModelSource`: every commit keeps the model source up to date. */
    get modelSourceLive() {
      return l;
    },
    prepareModelSource: te,
    async prepareModelSourceWithOutlineSolve(d, m, y, h) {
      const $ = a, P = s;
      Q($, h);
      const D = oe(d, m);
      ci(D);
      const W = await G(P, D, y, h, $);
      Q($, h);
      for (const [ee, Y] of W)
        D.sketches[ee] = { ...D.sketches[ee], profile: Y };
      const V = Fo(D);
      To(D);
      for (const ee of /* @__PURE__ */ new Set([...W.keys(), ...V]))
        uo(D, ee);
      return ce(d, D, $);
    },
    applyPreparedModelSource(d) {
      if (b || !q.has(d) || d.revision !== a)
        throw new Error(p("The design changed while editing source. Reload or merge your draft."));
      const m = a;
      return A("Edit model source", (y) => (Lo(y, structuredClone(d.document)), i.filter((h) => !!y.nodes[h]))), q.delete(d), a !== m;
    },
    applyModelSource(d, m = {}) {
      return ue.applyPreparedModelSource(te(d, m));
    },
    subscribe(d) {
      return S.add(d), () => {
        S.delete(d);
      };
    },
    /** Stream accepted model actions; this transient journal is not saved in the model. */
    subscribeCommands(d) {
      return g.add(d), () => {
        g.delete(d);
      };
    },
    /** Kernels this session accepts in recorded commands. */
    get kernels() {
      return n;
    },
    /** Commits made while `run` executes contain this kernel's output; their records carry its
     * identity so replay can refuse another kernel version. The kernel must be one of `kernels`. */
    withKernel(d, m) {
      const y = n.find(($) => $.id === d.id && $.package === d.package && $.version === d.version);
      if (!y)
        throw new Error(`This session does not provide the ${d.id} kernel (${d.package} ${d.version})`);
      if (o && o !== y)
        throw new Error("Only one kernel can record an edit");
      const h = o;
      o = y;
      try {
        return m();
      } finally {
        o = h;
      }
    },
    /** Replay data through the same validation and Undo boundary used by the GUI. */
    executeCommand(d) {
      const m = typeof d == "string" ? Gu(d) : bo(d), y = a;
      if (m.kind === "undo")
        return ue.undo(), a !== y;
      if (m.kind === "redo")
        return ue.redo(), a !== y;
      if (m.kind === "select") {
        if (!m.ids.every((D) => Object.hasOwn(s.nodes, D)))
          throw new Error("Select existing objects");
        const P = !Wt(i, m.ids);
        return ue.select(m.ids), P;
      }
      const h = Zu(s, m, { kernels: n }), $ = () => A(m.label, (P) => (Lo(P, structuredClone(h)), [...m.selection]), h);
      return m.context?.kernel ? ue.withKernel(m.context.kernel, $) : $(), a !== y;
    },
    select(d) {
      const m = [...new Set(d)].filter((y) => Object.hasOwn(s.nodes, y));
      Wt(m, i) || (i = m, _({ version: 1, kind: "select", ids: [...i] }, i.length ? `Select ${i.length} object${i.length === 1 ? "" : "s"}` : "Clear selection"), R());
    },
    /** Record reviewed source metadata for existing geometry; no fetching or insertion. */
    attachProvenance(d, m) {
      A("Record model provenance", (y) => {
        if (!d.length || !d.every((P) => Object.hasOwn(y.nodes, P)))
          throw new Error("Select existing objects for model provenance");
        xn(y);
        const h = structuredClone(m), $ = y.provenance?.records.find((P) => P.id === h.id);
        if ($ && JSON.stringify($) !== JSON.stringify(h))
          throw new Error("Source record identity already exists with different metadata");
        y.version = Math.max(y.version, 5), y.provenance = { version: 1, records: [...y.provenance?.records ?? [], ...$ ? [] : [h]] };
        for (const P of d)
          y.nodes[P].provenance = [.../* @__PURE__ */ new Set([...y.nodes[P].provenance ?? [], h.id])];
      });
    },
    rename(d) {
      A("Rename design", (m) => {
        m.title = d;
      });
    },
    /** One atomic assembly edit, preserving project identity and all prior Undo.
     * A fully mutable candidate keeps extension code away from frozen snapshots. */
    editAssembly(d, m, y = {}) {
      if (y.expectedRevision !== void 0 && y.expectedRevision !== a)
        throw new Error(p("The design changed before this edit could be applied."));
      const h = structuredClone(s);
      if (m(h) !== void 0)
        throw new Error("Assembly edits must finish synchronously");
      if (h.id !== s.id)
        throw new Error("Assembly edits must keep the project identity");
      A(d, (P) => {
        Lo(P, h);
      });
    },
    /** Groups top-level bodies under a name, in one Undo step (document version 50). The bodies
     * leave any group they were in. Returns the new group's id. */
    groupBodies(d, m, y = {}) {
      const h = ve();
      return A("Group bodies", ($) => {
        const P = [...new Set(m)];
        if (!P.length || !P.every((ee) => $.roots.includes(ee)))
          throw new Error(p("Select top-level bodies to group"));
        const D = d.trim();
        if (!D || D.length > 160 || /[\u0000-\u001f]/.test(D))
          throw new Error(p("Name the group (at most 160 characters)"));
        Ue($, 50);
        const W = nn($);
        if (y.parent !== void 0 && !W.groups?.some((ee) => ee.id === y.parent))
          throw new Error(p("The parent group does not exist"));
        const V = (W.groups ?? []).map((ee) => ({ ...ee, members: ee.members.filter((Y) => !P.includes(Y)) }));
        return V.push({ id: h, name: D, members: P, ...y.parent !== void 0 ? { parent: y.parent } : {} }), $.assembly = { ...W, groups: V }, P;
      }), h;
    },
    renameGroup(d, m) {
      A("Rename group", (y) => {
        const h = m.trim();
        if (!h || h.length > 160 || /[\u0000-\u001f]/.test(h))
          throw new Error(p("Name the group (at most 160 characters)"));
        const $ = nn(y);
        if (!$.groups?.some((P) => P.id === d))
          throw new Error(p("The group does not exist"));
        y.assembly = { ...$, groups: $.groups.map((P) => P.id === d ? { ...P, name: h } : P) };
      });
    },
    /** Linked instances of a top-level body (document version 51), one per placement (rotation and
     * position; an instance of an instance links to its source). One Undo step; returns the ids. */
    addInstances(d, m, y = {}) {
      const h = m.map(() => ve());
      return A("Add linked instances", ($) => {
        const P = $.nodes[d];
        if (!P || !$.roots.includes(d))
          throw new Error(p("Select a top-level body to link"));
        const D = P.kind === "instance" ? $.nodes[P.source] : P;
        if (D.reference || D.role === "hole")
          throw new Error(p("Reference helpers and holes cannot have linked instances"));
        if (!m.length)
          throw new Error(p("Give at least one placement"));
        if (Object.values($.nodes).filter((V) => V.kind === "instance").length + m.length > Fi)
          throw new Error(p`At most ${Fi} linked instances`);
        Ue($, Si);
        const W = new Set($.roots.map((V) => $.nodes[V].name));
        return m.forEach((V, ee) => {
          const Y = xt(y.names?.[ee]?.trim() || p`${D.name} instance`, W);
          W.add(Y), $.nodes[h[ee]] = { id: h[ee], kind: "instance", instanceVersion: 1, source: D.id, name: Y, color: D.color, transform: { position: [...V.position], rotation: [...V.rotation], scale: [1, 1, 1] }, ...D.physics ? { physics: structuredClone(D.physics) } : {} }, $.roots.push(h[ee]);
        }), h;
      }), h;
    },
    /** Makes linked instances independent copies of their source (same shape and place), in one Undo step. */
    unlinkInstances(d) {
      A("Unlink instances", (m) => {
        const y = [...new Set(d)];
        if (!y.length || !y.every((h) => m.nodes[h]?.kind === "instance"))
          throw new Error(p("Select linked instances"));
        for (const h of y) {
          const $ = Pa(m, h, m, ve);
          m.assembly?.mates?.length && (m.assembly = { ...m.assembly, mates: Ra(m.assembly.mates, h, (P) => $.get(P)) });
        }
        return y;
      });
    },
    /** Replaces the mates (document version 51) and moves bodies to the placements solved for them,
     * in one Undo step. */
    setMates(d, m, y = []) {
      A(d, (h) => {
        m.length && Ue(h, Xl(m));
        const $ = nn(h), P = { ...$ };
        m.length ? P.mates = structuredClone([...m]) : delete P.mates, h.assembly = P;
        for (const { id: D, transform: W } of y) {
          if (!h.roots.includes(D))
            throw new Error(p("Object does not exist"));
          const V = { ...h.nodes[D], transform: structuredClone(W) };
          Wr(h, V), h.nodes[D] = V;
        }
      });
    },
    /** Sets the bodies the mates never move (document version 53). With none, each connected set
     * of mated bodies keeps the first body of its first mate in place, as before. Moves nothing. */
    setGroundedBodies(d) {
      A("Ground bodies", (m) => {
        const y = [...new Set(d)];
        if (y.some((P) => !m.roots.includes(P)))
          throw new Error(p("Object does not exist"));
        const h = nn(m), $ = { ...h };
        y.length ? (Ue(m, Wl), $.grounded = y) : delete $.grounded, m.assembly = $;
      });
    },
    /** Dissolves a group: its bodies and subgroups move to its parent (or the top level). */
    ungroup(d) {
      A("Ungroup", (m) => {
        const y = nn(m), h = y.groups?.find((D) => D.id === d);
        if (!h)
          throw new Error(p("The group does not exist"));
        let $ = y.groups.filter((D) => D.id !== d).map((D) => D.parent === d ? h.parent !== void 0 ? { ...D, parent: h.parent } : (({ parent: W, ...V }) => V)(D) : D);
        h.parent !== void 0 && ($ = $.map((D) => D.id === h.parent ? { ...D, members: [...D.members, ...h.members] } : D));
        const P = y.views?.map((D) => ({ ...D, steps: D.steps.flatMap((W) => {
          if (W.group !== d)
            return [W];
          const V = Gl(y, d);
          return V.length ? [{ id: W.id, bodies: V, direction: W.direction, distance: W.distance }] : [];
        }) }));
        m.assembly = { ...y, groups: $, ...P ? { views: P } : {} };
      });
    },
    /** Adds an exploded view, or replaces the one with the same id. */
    setExplodedView(d) {
      A("Edit exploded view", (m) => {
        Ue(m, 50);
        const y = nn(m), h = y.views ?? [], $ = structuredClone(d);
        m.assembly = { ...y, views: h.some((P) => P.id === d.id) ? h.map((P) => P.id === d.id ? $ : P) : [...h, $] };
      });
    },
    removeExplodedView(d) {
      A("Remove exploded view", (m) => {
        const y = nn(m);
        if (!y.views?.some((h) => h.id === d))
          throw new Error(p("The exploded view does not exist"));
        m.assembly = { ...y, views: y.views.filter((h) => h.id !== d) };
      });
    },
    /** Leaves top-level bodies out of the model (or puts them back), in one Undo step. */
    setSuppressed(d, m) {
      A(m ? "Suppress bodies" : "Unsuppress bodies", (y) => {
        const h = [...new Set(d)];
        if (!h.length || !h.every((W) => y.roots.includes(W)))
          throw new Error(p("Select top-level bodies"));
        m && Ue(y, 50);
        const $ = nn(y), P = new Set($.suppressed ?? []);
        for (const W of h)
          m ? P.add(W) : P.delete(W);
        if (m && y.roots.every((W) => P.has(W)))
          throw new Error(p("At least one body must stay in the model"));
        const D = { ...$ };
        P.size ? D.suppressed = y.roots.filter((W) => P.has(W)) : delete D.suppressed, y.assembly = D;
      });
    },
    /** Saves the current parameters and suppression as a named configuration (replacing one of
     * that name), and makes it the active one. Returns its id. */
    saveConfiguration(d) {
      let m = ve();
      return A("Save configuration", (y) => {
        Ue(y, 50);
        const h = nn(y), $ = h.configurations?.find((D) => D.name === d.trim());
        $ && (m = $.id);
        const P = Yl(y, d, m);
        if (!$ && (h.configurations?.length ?? 0) >= 64)
          throw new Error(p("At most 64 configurations"));
        y.assembly = { ...h, configurations: $ ? h.configurations.map((D) => D.id === m ? P : D) : [...h.configurations ?? [], P], active: m };
      }), m;
    },
    /** Switches to a configuration: its parameter values and suppressed bodies, in one Undo step. */
    useConfiguration(d) {
      const m = s.assembly?.configurations?.find((y) => y.id === d || y.name === d);
      if (!m)
        throw new Error(p`Unknown configuration: ${d}`);
      if (Xr(s, { ...s, parametric: s.parametric ? { ...s.parametric, parameters: Object.fromEntries(Object.entries(s.parametric.parameters).map(([y, h]) => [y, m.parameters[y] !== void 0 ? { ...h, expression: m.parameters[y] } : h])) } : void 0 }).length)
        throw new Error(p("This configuration changes parameters that drive constrained outlines; apply it from the Parameters panel."));
      A("Use configuration", (y) => {
        Kl(y, m);
      });
    },
    removeConfiguration(d) {
      A("Remove configuration", (m) => {
        const y = nn(m), h = y.configurations?.find((P) => P.id === d || P.name === d);
        if (!h)
          throw new Error(p`Unknown configuration: ${d}`);
        const $ = { ...y, configurations: y.configurations.filter((P) => P !== h) };
        $.active === h.id && delete $.active, m.assembly = $;
      });
    },
    /** `newSheetId`: the id of a new sheet (a replayed `drawing new`); otherwise a fresh one. */
    saveDrawingSheet(d, m, y) {
      const h = m ?? y ?? ve();
      return A(m ? "Edit drawing sheet" : "Add drawing sheet", ($) => {
        const P = ji(d.source), D = ji(d.source) ? void 0 : Oi($, d.source);
        if (P ? !Bl($) : !D)
          throw new Error(p("Choose an available drawing source."));
        const W = $.drawings ?? [];
        if (m && !W.some((N) => N.id === h))
          throw new Error(p("Drawing sheet does not exist."));
        if (!m && W.some((N) => N.id === h))
          throw new Error(p`A drawing sheet with id ${h} exists.`);
        const V = { ...structuredClone(d), id: h }, ee = V.annotations?.filter((N) => [N.from, N.to].some((U) => Di(U) || Ni(U))) ?? [], Y = ee.filter((N) => N.sketchId === D?.sketch.id), se = V.dimensionSets?.filter((N) => N.sketchId === D?.sketch.id && [N.origin, ...N.anchors].some(Di)) ?? [];
        if (D && (Y.length || se.length)) {
          const N = Ti(D.sketch.profile, ve);
          for (const U of Y)
            U.from = N.get(U.from) ?? U.from, U.to && (U.to = N.get(U.to) ?? U.to);
          for (const U of se)
            U.origin = N.get(U.origin) ?? U.origin, U.anchors = U.anchors.map((Me) => N.get(Me) ?? Me);
        }
        const ne = /* @__PURE__ */ new Map(), H = (Array.isArray(V.distanceDimensions) ? V.distanceDimensions : []).flatMap((N) => [N?.from, N?.to]).flatMap((N) => N && "curve" in N ? [{ bodyId: N.bodyId, source: N.curve }] : []);
        for (const N of [...Array.isArray(V.curveDimensions) ? V.curveDimensions : [], ...H]) {
          const U = N?.source;
          if (!U || U === "cylinder" || _i(U) || !Ni(U.anchor))
            continue;
          const Me = Oi($, { ...U, featureId: N.bodyId });
          if (!Me)
            continue;
          let z = ne.get(U.sketchId);
          z || (z = Ti(Me.sketch.profile, ve), ne.set(U.sketchId, z)), U.anchor = z.get(U.anchor) ?? U.anchor;
        }
        const re = V.annotations?.some((N) => N.kind === "aligned"), ge = V.annotations?.some((N) => N.kind === "radius" || N.kind === "arc-length"), De = V.explode !== void 0 ? 50 : V.exactEdges !== void 0 || V.autoDimensions !== void 0 ? zl : V.titleBlock !== void 0 ? 29 : P ? V.curveDimensions !== void 0 ? 27 : V.section?.additionalJogs !== void 0 ? 26 : V.edgeDimensions !== void 0 ? 25 : V.section?.jog !== void 0 ? 24 : V.section !== void 0 ? 23 : V.partsList === void 0 ? 21 : 22 : ge ? 20 : re ? 19 : ee.length ? 18 : V.section?.jog !== void 0 ? 17 : V.annotations !== void 0 ? 11 : V.section ? 10 : 9, Ke = V.dimensionSets !== void 0 ? Ul : V.zones !== void 0 ? Jl : V.datums !== void 0 || V.tolerances !== void 0 ? Vl : De;
        $.version < Ke && ($.version = Ke), (V.distanceDimensions !== void 0 || Array.isArray(V.edgeDimensions) && V.edgeDimensions.some((N) => N?.faces !== void 0) || Array.isArray(V.curveDimensions) && V.curveDimensions.some((N) => N?.source && _i(N.source))) && $.version < Pi && ($.version = Pi), ql(V) && $.version < Ri && ($.version = Ri), V.bendTable !== void 0 && $.version < Li && ($.version = Li), $.drawings = m ? W.map((N) => N.id === h ? V : N) : [...W, V];
      }), h;
    },
    removeDrawingSheet(d) {
      A("Remove drawing sheet", (m) => {
        if (!m.drawings?.some((y) => y.id === d))
          throw new Error(p("Drawing sheet does not exist."));
        m.drawings = m.drawings.filter((y) => y.id !== d);
      });
    },
    setParametric(d, m) {
      if (Xr(s, { ...s, parametric: d }).length)
        throw new Error(p("This parameter edit requires solving its outline constraints."));
      X(d, /* @__PURE__ */ new Map(), m);
    },
    async setParametricWithOutlineSolve(d, m, y) {
      const h = a, $ = structuredClone(d), P = await G(s, { ...s, parametric: $ }, m, y, h);
      Q(h, y), X($, P);
    },
    detachGenerator(d) {
      A("Detach shape generator", (m) => {
        if (!m.nodes[d]?.generator)
          throw new Error(p("No generator to detach"));
        if (Fl(m.nodes[d]))
          throw new Error(p("Cube edges are linked; use a Box for independent dimensions"));
        delete m.nodes[d].generator, m.nodes[d].physics && (m.nodes[d].physics = { ...m.nodes[d].physics, sourcePreset: void 0 });
      });
    },
    replaceGenerated(d, m, y = {}) {
      const h = un(m);
      if (h.roots.length !== 1 || h.joints?.length || h.parametric || h.sketches || h.version >= 5 && h.provenance)
        throw new Error(p("Expected one generated body"));
      A(y.label ?? "Edit shape parameters", ($) => {
        $.version >= 5 && xn(h);
        const P = $.nodes[d];
        if (!P)
          throw new Error(p("Object does not exist"));
        if (y.resetScale && $.parametric?.bindings.some((ne) => ne.nodeId === d && ["scaleX", "scaleY", "scaleZ"].includes(ne.property)))
          throw new Error(p("Detach driving scale expressions before rebuilding"));
        if (y.resetScale) {
          const ne = /* @__PURE__ */ new Set(), H = (re) => {
            if (!ne.has(re)) {
              ne.add(re);
              for (const ge of Object.values($.nodes))
                if (_t(ge).includes(re)) {
                  if (ge.transform.scale.some((De) => Math.abs(De - 1) > 1e-9))
                    throw new Error(p("Reset parent scaling before rebuilding this body"));
                  H(ge.id);
                }
            }
          };
          H(d);
        }
        const D = /* @__PURE__ */ new Set(), W = (ne) => {
          if (D.has(ne))
            return;
          D.add(ne);
          const H = $.nodes[ne];
          _t(H).forEach(W);
        };
        if (W(d), $.parametric?.bindings.some((ne) => D.has(ne.nodeId) && ne.nodeId !== d))
          throw new Error(p("Detach driving expressions on the construction operands before regenerating"));
        const V = (ne, H = /* @__PURE__ */ new Set()) => {
          if (ne === d)
            return !0;
          if (H.has(ne))
            return !1;
          H.add(ne);
          const re = $.nodes[ne];
          return _t(re).some((ge) => V(ge, H));
        };
        if ($.joints?.some((ne) => V(ne.bodyA) || V(ne.bodyB)))
          throw new Error(p("Detach joints before regenerating their bodies"));
        const ee = new Map(Object.keys(h.nodes).map((ne) => [ne, ne === h.roots[0] ? d : ve()]));
        for (const [ne, H] of Object.entries(h.nodes)) {
          const re = lo(H);
          re.id = ee.get(ne), re.kind === "boolean" && (re.inputs = re.inputs.map((ge) => ee.get(ge))), (re.kind === "mirror" || re.kind === "split" || re.kind === "pattern" || re.kind === "exact-feature") && (re.source = ee.get(re.source)), re.kind === "exact-feature" && Object.assign(re, gs(re, (ge) => ee.get(ge))), $.nodes[re.id] = re;
        }
        const Y = $.version >= 5 ? [...new Set([...D].flatMap((ne) => s.nodes[ne]?.provenance ?? []))] : [];
        $.version < 5 && Object.hasOwn(P, "provenance") && ($.nodes[d].provenance = structuredClone(P.provenance));
        const se = $.nodes[d];
        return Y.length && (se.provenance = Y), se.name = P.name, se.color = P.color, P.role && (se.role = P.role), se.transform = structuredClone(P.transform), y.resetScale && (se.transform.scale = [1, 1, 1]), P.physics && se.physics && (se.physics = { ...se.physics, densityKgM3: P.physics.densityKgM3, friction: P.physics.friction, restitution: P.physics.restitution, motion: P.physics.motion }), $.version === 1 && ($.version = 2), Gr($), [d];
      });
    },
    addCode(d, m = "Code object", y = {}) {
      const h = ve();
      return A("Add code object", ($) => ($.version = Math.max($.version, 4), $.nodes[h] = { id: h, kind: "code", program: structuredClone(d), name: xt(m, new Set($.roots.map((P) => $.nodes[P].name))), color: "#76b7ce", transform: { ...ut(), position: y.position ?? [0, 0, 0] } }, $.roots.push(h), [h])), h;
    },
    /** `above`: exact features built on the object, computed again for the new program, in the same Undo step. */
    updateCode(d, m, y = []) {
      A("Edit code object", (h) => {
        lf(h, m);
        const $ = h.nodes[d];
        if ($?.kind !== "code")
          throw new Error(p("Select a code object"));
        Dn(h, d);
        const P = { ...$, program: structuredClone(m) };
        Wr(h, P), P.physics && !Wt($.program, m) && (P.physics = { ...P.physics }, delete P.physics.collisionAssembly), h.nodes[d] = P;
        for (const { id: D, display: W } of y)
          r(h, D, W);
      });
    },
    /** Rebuild the revision-1 (triangulated) lofts of these code objects, or of every code object,
     * as ruled surfaces (CAD Script revision 2): one Undo step that changes their geometry. */
    upgradeLofts(d) {
      let m = [];
      return A("Upgrade lofts to ruled surfaces", (y) => {
        const h = d ? [...new Set(d)] : Object.keys(y.nodes);
        if (d && h.some(($) => y.nodes[$]?.kind !== "code"))
          throw new Error(p("Select a code object"));
        if (m = h.filter(($) => {
          const P = y.nodes[$];
          return P.kind === "code" && dc(P.program);
        }), !m.length)
          throw new Error(p("No triangulated lofts to upgrade"));
        for (const $ of m) {
          Dn(y, $);
          const P = y.nodes[$], D = { ...P, program: { ...structuredClone(P.program), version: 2 } };
          D.physics && (D.physics = { ...D.physics }, delete D.physics.collisionAssembly), y.nodes[$] = D;
        }
      }), m;
    },
    addSketch(d, m = {}) {
      const y = ve();
      return A("Add sketch", (h) => {
        Vn(h, d), h.sketches ?? (h.sketches = {});
        const $ = m.artworkSourceId === void 0 ? {} : { artworkSourceId: m.artworkSourceId };
        m.artworkProfile !== void 0 && h.version < 40 ? h.version = 40 : m.artworkSourceId !== void 0 && h.version < 39 && (h.version = 39), h.sketches[y] = {
          version: 1,
          id: y,
          name: m.name ?? "Sketch",
          plane: m.plane ?? "XY",
          profile: structuredClone(d),
          ...$,
          ...m.artworkProfile === void 0 ? {} : { artworkProfile: structuredClone(m.artworkProfile) }
        };
      }), y;
    },
    extrudeSketch(d, m = {}) {
      const y = ve();
      return A("Extrude sketch", (h) => (h.version = Math.max(h.version, 3), h.nodes[y] = { id: y, kind: "extrusion", featureVersion: 1, sketchId: d, distance: m.distance ?? 10, symmetric: m.symmetric ?? !1, name: xt(p("Extrusion"), new Set(h.roots.map(($) => h.nodes[$].name))), color: "#eea52b", transform: ut() }, h.roots.push(y), [y])), y;
    },
    addSketchExtrusion(d, m = {}) {
      const y = ve(), h = ve();
      return A("Add sketch extrusion", ($) => (Vn($, d), $.sketches ?? ($.sketches = {}), $.sketches[y] = { version: 1, id: y, name: m.name ?? "Sketch", plane: m.plane ?? "XY", profile: structuredClone(d) }, $.nodes[h] = { id: h, kind: "extrusion", featureVersion: 1, sketchId: y, distance: m.distance ?? 10, symmetric: m.symmetric ?? !1, name: xt(p("Extrusion"), new Set($.roots.map((P) => $.nodes[P].name))), color: "#eea52b", transform: { ...ut(), position: m.position ?? [0, 0, 0] } }, $.roots.push(h), [h])), h;
    },
    revolveSketch(d, m) {
      const y = ve();
      return A("Revolve sketch", (h) => Zi(h, y, d, m, m.position ?? [0, 0, 0])), y;
    },
    addSketchRevolution(d, m) {
      const y = ve(), h = ve();
      return A("Revolve sketch", ($) => (Vn($, d), $.sketches ?? ($.sketches = {}), $.sketches[h] = { version: 1, id: h, name: m.name, plane: m.plane, profile: structuredClone(d) }, Zi($, y, h, m, m.position ?? [0, 0, 0]))), y;
    },
    editRevolution(d, m) {
      A("Edit sketch revolution", (y) => {
        const h = y.nodes[d];
        if (h?.kind !== "revolution")
          throw new Error(p("Object is not a revolution"));
        Dn(y, d), m.sketch && $r(y, h.sketchId, m.sketch), h.angle = m.angle, m.axisOffset === void 0 ? delete h.axisOffset : h.axisOffset = m.axisOffset;
      });
    },
    closeSketchPath(d, m, y) {
      A("Close sketch path", (h) => {
        const $ = h.sketches?.[d];
        if ($?.profile.kind !== "path" || $.profile.id !== m.id)
          throw new Error(p("Select an open sketch path"));
        Rl({ ...$, ...y, profile: m }, h);
        const P = Ll(m, h);
        h.sketches[d] = { ...$, name: y.name, plane: y.plane, profile: P };
      });
    },
    removeSketchPath(d) {
      A("Delete sketch path", (m) => {
        if (m.sketches?.[d]?.profile.kind !== "path")
          throw new Error(p("Select an open sketch path"));
        delete m.sketches[d];
      });
    },
    updateSketch(d, m) {
      A("Edit sketch", (y) => {
        $r(y, d, m);
      });
    },
    editExtrusion(d, m) {
      A("Edit sketch extrusion", (y) => {
        const h = y.nodes[d];
        if (h?.kind !== "extrusion")
          throw new Error(p("Object is not an extrusion"));
        Dn(y, d), m.sketch && $r(y, h.sketchId, m.sketch), h.distance = m.distance, h.symmetric = m.symmetric;
      });
    },
    mirrorBody(d, m) {
      const y = ve();
      return A("Mirror body", (h) => xr(h, y, { kind: "mirror", source: d, plane: m.plane, offset: m.offset })), y;
    },
    editMirror(d, m) {
      A("Edit mirror", (y) => {
        const h = y.nodes[d];
        if (h?.kind !== "mirror")
          throw new Error(p("Select a mirrored body"));
        Mr(y, d, h.kind), h.plane = m.plane, h.offset = m.offset;
      });
    },
    /** Split a top-level body at the plane `dot(point, n) = offset` (n the normalised `normal`,
     * world millimetres) into split nodes on the same source (document version 49), in one Undo
     * step: `both` (the default) replaces the body with its two sides, `positive` or `negative`
     * keeps one. Returns the new body ids, positive side first. */
    splitBody(d, m) {
      const y = !m.keep || m.keep === "both" ? ["positive", "negative"] : [m.keep], h = y.map(() => ve());
      return A("Split body", ($) => {
        const P = $.nodes[d], D = $.roots.indexOf(d);
        if (D < 0 || !P || P.reference)
          throw new Error(p("Select one top-level body to split"));
        if (P.role === "hole")
          throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        if ($.joints?.some((ee) => ee.bodyA === d || ee.bodyB === d))
          throw new Error(p("Detach this body’s joints before splitting it"));
        if ($.tracers?.some((ee) => ee.bodyId === d))
          throw new Error(p("Remove this body’s motion tracers before splitting it"));
        if (!(Math.hypot(...m.normal) > 1e-9) || !m.normal.every(Number.isFinite))
          throw new Error(p("The split plane needs a non-zero normal"));
        Ue($, _l);
        const W = new Set($.roots.map((ee) => $.nodes[ee].name)), V = P.physics;
        return y.forEach((ee, Y) => {
          const se = xt(Pl(P.name, ee), W);
          W.add(se), $.nodes[h[Y]] = {
            id: h[Y],
            kind: "split",
            splitVersion: 1,
            source: d,
            normal: [...m.normal],
            offset: m.offset,
            side: ee,
            name: se,
            color: P.color,
            transform: ut(),
            ...V ? { physics: { version: 1, motion: V.motion, densityKgM3: V.densityKgM3, friction: V.friction, restitution: V.restitution, intent: "rigid", ...V.material ? { material: V.material } : {} } } : {}
          };
        }), $.roots.splice(D, 1, ...h), h;
      }), h;
    },
    /** Move a split's plane. The other side of the same split (a split node on the same source
     * with the same plane) moves with it, so the two halves stay complementary. */
    editSplit(d, m) {
      A("Edit split", (y) => {
        const h = y.nodes[d];
        if (h?.kind !== "split")
          throw new Error(p("Select a split body"));
        if (!(Math.hypot(...m.normal) > 1e-9) || !m.normal.every(Number.isFinite))
          throw new Error(p("The split plane needs a non-zero normal"));
        const $ = (D) => D.kind === "split" && D.source === h.source && D.offset === h.offset && D.normal.every((W, V) => W === h.normal[V]), P = Object.values(y.nodes).filter($);
        for (const D of P) {
          Mr(y, D.id, "split");
          const W = y.nodes[D.id];
          W.normal = [...m.normal], W.offset = m.offset;
        }
      });
    },
    patternBody(d, m) {
      const y = ve();
      return A("Pattern body", (h) => xr(h, y, { kind: "pattern", source: d, pattern: structuredClone(m) })), y;
    },
    editPattern(d, m) {
      A("Edit pattern", (y) => {
        const h = y.nodes[d];
        if (h?.kind !== "pattern")
          throw new Error(p("Select a patterned body"));
        Mr(y, d, h.kind), h.pattern = structuredClone(m);
      });
    },
    /** Exact fillet, chamfer, shell or draft of top-level bodies, in one Undo step (document version 41).
     * A `display` mesh is accepted only inside `withKernel` and only for the current model. */
    addExactFeatures(d) {
      if (!d.length)
        throw new Error(p("Select a top-level body for the exact feature"));
      const m = d.map(($) => $.id ?? ve()), h = new Set(d.map(($) => $.settings.operation)).size === 1 ? d[0].settings.operation : void 0;
      return A(h === "fillet" ? "Fillet body" : h === "chamfer" ? "Chamfer body" : h === "shell" ? "Shell body" : h === "draft" ? "Draft body" : h === "sheet" ? "Make sheet metal" : h === "flange" ? "Add flange" : h === "bend" ? "Bend sheet" : h === "cutout" ? "Cut sheet" : h === "extrude" ? "Extrude on face" : h === "cut" ? "Cut into face" : "Add exact features", ($) => (d.forEach((P, D) => {
        if (Object.hasOwn($.nodes, m[D]))
          throw new Error(p("Object identity already exists"));
        xr($, m[D], { kind: "exact-feature", featureVersion: 1, source: P.source, ...Qn(P.settings) }), P.display && r($, m[D], P.display);
      }), m)), m;
    },
    /** Insert a new exact feature before `targetId` in one Undo step (P19, no new document version). */
    insertExactFeatureBefore(d, m, y = []) {
      const h = m.id ?? ve();
      let $ = [];
      return A("Insert exact feature before step", (P) => {
        if (Object.hasOwn(P.nodes, h))
          throw new Error(p("Object identity already exists"));
        const D = P.nodes[d];
        if (!D)
          throw new Error(p`Step not found: ${d}`);
        Ue(P, $s(m.settings));
        const W = ef(P, d, (ee) => {
          const Y = P.nodes[ee], se = new Set(Object.values(P.nodes).map((ne) => ne.name));
          return {
            kind: "exact-feature",
            featureVersion: 1,
            id: h,
            source: ee,
            ...Qn(m.settings),
            name: xt(Ms(m.settings.operation, Y?.name ?? D.name), se),
            color: Y?.color ?? D.color,
            transform: ut()
          };
        });
        P.nodes = W.document.nodes, P.roots = W.document.roots, $ = W.downstream, m.display && r(P, h, m.display);
        for (const ee of y)
          r(P, ee.id, ee.display);
        const V = new Set(y.map((ee) => ee.id));
        for (const ee of $) {
          const Y = P.nodes[ee];
          Y?.kind === "exact-feature" && !V.has(ee) && delete Y.display;
        }
      }), { id: h, downstream: $ };
    },
    /** A plate of sheet metal in one Undo step (document version 61): a closed sketch extruded by the thickness,
     * as a sheet with its bend radius and K-factor. `sketch` is one of the model, or a new outline. */
    addSheetPlate(d) {
      const m = d.id ?? ve(), y = d.plateId ?? ve(), h = typeof d.sketch == "string" ? d.sketch : d.sketchId ?? ve();
      return A("Make sheet metal", ($) => {
        if ([m, y].some((P) => Object.hasOwn($.nodes, P)))
          throw new Error(p("Object identity already exists"));
        return typeof d.sketch != "string" && (Vn($, d.sketch), $.sketches ?? ($.sketches = {}), $.sketches[h] = { version: 1, id: h, name: p("Plate"), plane: "XY", profile: structuredClone(d.sketch) }), $.version = Math.max($.version, 3), $.nodes[y] = { id: y, kind: "extrusion", featureVersion: 1, sketchId: h, distance: d.thickness, symmetric: !1, name: xt(p("Plate"), new Set($.roots.map((P) => $.nodes[P].name))), color: "#9aa7b4", transform: { ...ut(), ...d.position ? { position: [...d.position] } : {} }, ...d.physics ? { physics: structuredClone(d.physics) } : {} }, $.roots.push(y), xr($, m, { kind: "exact-feature", featureVersion: 1, source: y, ...Qn(d.settings) }), $.nodes[m].name = xt(p("Sheet"), new Set($.roots.filter((P) => P !== m).map((P) => $.nodes[P].name))), d.display && r($, m, d.display), [m];
      }), m;
    },
    /** A sketch on a face of a top-level body, extruded from it or cut into it, in one Undo step (document version 62).
     * `sketch` is a sketch of the model that lies on a face of `source`, or a new one. */
    addFaceSketchFeature(d) {
      const m = d.id ?? ve(), y = typeof d.sketch == "string" ? d.sketch : d.sketchId ?? ve();
      if (!al(d.settings.operation))
        throw new Error(p("Extrude or cut a sketch on a face."));
      return A(d.settings.operation === "cut" ? "Cut into face" : "Extrude on face", (h) => {
        if (Object.hasOwn(h.nodes, m))
          throw new Error(p("Object identity already exists"));
        if (typeof d.sketch != "string") {
          if (h.sketches?.[y])
            throw new Error(p("Object identity already exists"));
          Vn(h, d.sketch.profile), h.sketches ?? (h.sketches = {}), h.sketches[y] = { version: 1, id: y, name: d.sketch.name ?? p("Sketch on face"), plane: Ai(d.sketch.plane), profile: structuredClone(d.sketch.profile) };
        }
        return xr(h, m, { kind: "exact-feature", featureVersion: 1, source: d.source, ...Qn({ ...d.settings, sketchId: y }) }), d.display && r(h, m, d.display), [m];
      }), m;
    },
    /** A sheet (document version 63) made from points or curves, as a reference body in one Undo step. */
    addSurface(d) {
      const m = d.id ?? ve();
      return A("Add surface", (y) => {
        if (Object.hasOwn(y.nodes, m))
          throw new Error(p("Object identity already exists"));
        Ue(y, d.definition.from === "coons" ? Ii : bs);
        const h = Ci(d.definition, y);
        delete h.distanceValue;
        const $ = xt(d.name?.trim() || p("Surface"), new Set(y.roots.map((P) => y.nodes[P].name)));
        return y.nodes[m] = { id: m, kind: "surface", surfaceVersion: 1, ...h, name: $, color: d.color ?? "#5fa8d3", reference: !0, transform: ut() }, y.roots.push(m), d.display && r(y, m, d.display), [m];
      }), m;
    },
    /** Change what a surface is made from. `above`: what is made of it, computed again, in the same Undo step. */
    editSurface(d, m, y, h = []) {
      A("Edit surface", ($) => {
        const P = $.nodes[d];
        if (P?.kind !== "surface")
          throw new Error(p("Select a surface"));
        Dn($, d);
        const D = Ci(m, $);
        delete D.distanceValue, D.from === "coons" && Ue($, Ii);
        const { id: W, name: V, color: ee, transform: Y, reference: se, provenance: ne, physics: H } = P;
        $.nodes[d] = { id: d, kind: "surface", surfaceVersion: 1, ...D, name: V, color: ee, transform: Y, reference: se, ...ne ? { provenance: ne } : {}, ...H ? { physics: H } : {} }, y && r($, d, y);
        for (const re of h)
          r($, re.id, re.display);
      });
    },
    /** Thicken, join or split with sheets (document version 63), in one Undo step. The bodies an entry uses (`source`, `others`)
     * leave the top level; the new ones take the place of the first. Two cuts may share their source and sheet (both sides). */
    addSurfaceFeatures(d) {
      if (!d.length)
        throw new Error(p("Select a sheet"));
      const m = d.map((h) => h.id ?? ve()), y = d[0].settings.operation;
      return A(y === "thicken" ? "Thicken sheet" : y === "join" ? "Join sheets" : y === "sheet-fillet" ? "Fillet sheets" : y === "trim" ? "Trim sheet" : "Cut with a sheet", (h) => {
        const $ = [...new Set(d.flatMap((V) => [V.source, ...V.others ?? []]))], P = new Set(h.roots.map((V) => h.nodes[V].name));
        for (const V of $) {
          if (!h.roots.includes(V))
            throw new Error(p("Select top-level bodies"));
          if (h.joints?.some((ee) => ee.bodyA === V || ee.bodyB === V))
            throw new Error(p("Detach this body’s joints before adding an exact feature"));
          if (h.tracers?.some((ee) => ee.bodyId === V))
            throw new Error(p("Remove this body’s motion tracers before adding an exact feature"));
          if (h.nodes[V].role === "hole")
            throw new Error(p("Hole cutters cannot be split; split the body they cut"));
        }
        Ue(h, d.some((V) => qa(V.settings)) ? Va : bs);
        const D = h.roots.indexOf(d[0].source), W = [];
        return d.forEach((V, ee) => {
          const { operation: Y } = V.settings, se = h.nodes[V.source], ne = Y === "split" ? V.others ?? [] : Y === "trim" ? [V.source] : [V.source, ...V.others ?? []];
          if (!Tl(Y))
            throw new Error(p("Choose thicken, join or cut"));
          if (Object.hasOwn(h.nodes, m[ee]))
            throw new Error(p("Object identity already exists"));
          for (const ge of ne)
            if (wr(h, ge) === !1)
              throw new Error(p`${h.nodes[ge].name} is a solid, not a sheet. Thicken, join and cut take sheets.`);
          if (Y === "split" && (wr(h, V.source) !== !1 || se.reference))
            throw new Error(wr(h, V.source) ? Ei(se) : p("Reference helpers cannot be combined into printable solids"));
          if (Y === "trim") {
            const ge = V.others?.[0] ? h.nodes[V.others[0]] : void 0;
            if (!ge || wr(h, ge.id) !== !1 || ge.reference)
              throw new Error(ge && wr(h, ge.id) ? Ei(ge) : p("Reference helpers cannot be combined into printable solids"));
          }
          const H = se.physics, re = xt(Y === "join" && !V.others?.length ? p`${se.name}, closed` : Y === "split" ? V.settings.keep === "below" ? p`${se.name} below the sheet` : p`${se.name} above the sheet` : Ms(Y, se.name), P);
          P.add(re), h.nodes[m[ee]] = {
            kind: "exact-feature",
            featureVersion: 1,
            source: V.source,
            ...V.others?.length ? { others: [...V.others] } : {},
            ...Qn(V.settings),
            id: m[ee],
            name: re,
            color: Y === "thicken" ? "#8fa3b5" : se.color,
            transform: ut(),
            ...Y === "join" || Y === "sheet-fillet" || Y === "trim" ? { reference: !0 } : {},
            ...H && Y === "split" ? { physics: structuredClone(H) } : {}
          }, V.display && r(h, m[ee], V.display), W.push(m[ee]);
        }), h.roots = h.roots.filter((V) => !$.includes(V)), h.roots.splice(Math.min(D, h.roots.length), 0, ...W), m;
      }), m;
    },
    /** Change an exact feature's settings. Without a new display the old mesh is dropped (stale). */
    /** `above`: features made on it, computed again for the new settings, in the same Undo step. `thickness`: of the plate a sheet is made of. */
    editExactFeature(d, m, y, h = [], $, P) {
      A("Edit exact feature", (D) => {
        const W = D.nodes[d];
        if (W?.kind !== "exact-feature")
          throw new Error(p("Select an exact feature"));
        if (P) {
          if (!W.sketchId)
            throw new Error(p("Only an extrusion or cut on a face has a sketch"));
          if (P.plane !== void 0 && typeof P.plane != "object")
            throw new Error(p("Choose another face; the sketch stays on a face."));
          const ee = D.sketches?.[W.sketchId];
          let Y = P.plane ? { ...P, plane: Ai(P.plane) } : { ...P };
          if (Y.profile && ee && Y.profile.kind !== ee.profile.kind) {
            Vn(D, Y.profile), D.sketches[W.sketchId] = { ...ee, profile: { ...structuredClone(Y.profile), id: ee.profile.id } };
            const { profile: se, ...ne } = Y;
            Y = ne;
          } else Y.profile && ee && (Y = { ...Y, profile: { ...Y.profile, id: ee.profile.id } });
          $r(D, W.sketchId, Y);
        }
        Mr(D, d, W.kind), Ue(D, $s(m));
        const V = { ...W };
        delete V.display;
        for (const ee of ys)
          delete V[ee];
        if (D.nodes[d] = { ...V, ...Qn(m) }, $ !== void 0) {
          const ee = D.nodes[W.source];
          if (ee.kind !== "extrusion")
            throw new Error(p("Only a plate drawn as a sketch has a thickness to change here. Change the body the sheet was made of."));
          D.nodes[ee.id] = { ...ee, distance: $ };
        }
        y && r(D, d, y);
        for (const ee of h)
          r(D, ee.id, ee.display);
      });
    },
    /** Take an exact feature out again: its source takes its place. `above`: the features made on it, computed again. */
    removeExactFeature(d, m = []) {
      A("Remove exact feature", (y) => {
        if (y.nodes[d]?.kind !== "exact-feature")
          throw new Error(p("Select an exact feature"));
        Mr(y, d, "exact-feature");
        const h = y.roots.find((P) => pc(y, P, d)), $ = nf(y, d);
        for (const { id: P, display: D } of m)
          r(y, P, D);
        return [h === void 0 || h === d ? $ : h];
      });
    },
    /** Bodies read from a STEP file by the exact kernel, as `exact-body` nodes in one Undo step
     * (document version 45). Only inside `withKernel`: the B-rep and display are the kernel's. */
    /** With `groups` (a STEP file's product structure), the bodies are grouped as the file
     * assembles them: each group lists the indices of its entries and of its parent group. */
    addExactBodies(d, m = "Import STEP", y = []) {
      if (!d.length)
        throw new Error(p("The STEP file holds no solid to import."));
      if (!o)
        throw new Error(p("Imported exact bodies can only be committed by the exact kernel."));
      d.forEach(($, P) => {
        if ($.copyOf && !(Number.isInteger($.copyOf.source) && $.copyOf.source >= 0 && $.copyOf.source < P && !d[$.copyOf.source].copyOf))
          throw new Error(p("A repeated part must follow the body it repeats."));
      });
      const h = d.map(($) => $.id ?? ve());
      return A(m, ($) => {
        const P = d.some((W) => !W.copyOf && W.body.freeform) ? ki : d.some((W) => W.copyOf) ? Si : 45;
        Ue($, P);
        const D = new Set($.roots.map((W) => $.nodes[W].name));
        return d.forEach((W, V) => {
          if (Object.hasOwn($.nodes, h[V]))
            throw new Error(p("Object identity already exists"));
          const ee = xt(W.name.trim() || p("STEP body"), D);
          D.add(ee);
          const Y = W.color && /^#[0-9a-fA-F]{6}$/.test(W.color) ? W.color : "#9aa7b4";
          if (W.copyOf) {
            const { position: se, rotation: ne } = W.copyOf.transform;
            $.nodes[h[V]] = { id: h[V], kind: "instance", instanceVersion: 1, source: h[W.copyOf.source], name: ee, color: Y, transform: { position: [...se], rotation: [...ne], scale: [1, 1, 1] } };
          } else
            $.nodes[h[V]] = {
              ...vi(W.body),
              id: h[V],
              name: ee,
              color: Y,
              transform: { ...ut(), position: W.position ? [...W.position] : [0, 0, 0] }
            };
          $.roots.push(h[V]);
        }), y.length && af($, y, h), h;
      }), h;
    },
    /** Replace an existing exact-body's B-rep, display and saved freeform cage in one Undo step (P12d slice 1). */
    updateExactBody(d, m, y = "Edit freeform") {
      if (!o)
        throw new Error(p("Imported exact bodies can only be committed by the exact kernel."));
      A(y, (h) => {
        const $ = h.nodes[d];
        if ($?.kind !== "exact-body")
          throw new Error(p("Select an exact body"));
        m.freeform && Ue(h, ki);
        const { name: P, color: D, transform: W, reference: V, role: ee, provenance: Y, physics: se } = $;
        h.nodes[d] = { ...vi(m), id: d, name: P, color: D, transform: W, ...V ? { reference: V } : {}, ...ee ? { role: ee } : {}, ...Y ? { provenance: Y } : {}, ...se ? { physics: se } : {} };
      });
    },
    /** Commit display meshes the exact kernel computed for the current model, in one Undo step. */
    /** With `edges`, the feature's edges as they are named now (it was chosen before document version 59). */
    setExactFeatureDisplays(d) {
      d.length && A("Recompute exact features", (m) => {
        for (const { id: y, edges: h } of d)
          if (h) {
            const $ = m.nodes[y];
            if ($?.kind !== "exact-feature")
              throw new Error(p("Select an exact feature"));
            m.nodes[y] = { ...$, edges: Nl(h, !0) };
          }
        for (const { id: y, display: h } of d)
          r(m, y, h);
      });
    },
    fragment(d = i) {
      return il(s, d);
    },
    insert(d, m = [0, 0, 0], y = {}) {
      const h = un(d);
      if (h.parametric && !y.mergeParameters)
        throw new Error(p("Enable parameter namespace merging when inserting a parametric model"));
      const $ = y.replace ?? [];
      A(y.label ?? "Add shape", (P) => {
        if ($.length) {
          if ($.some((D) => !P.roots.includes(D)))
            throw new Error(p("Select a top-level body"));
          P.roots = P.roots.filter((D) => !$.includes(D)), P.joints && (P.joints = Yr(P.joints.filter((D) => P.roots.includes(D.bodyA) && P.roots.includes(D.bodyB)))), Gr(P);
        }
        return Hi(P, h, (D) => {
          D.transform.position = D.transform.position.map((W, V) => W + m[V]);
        }, y.mergeParameters ? m : void 0, y.keepSuppressed);
      });
    },
    /** Records where bodies come from and under which licence (document version 56). Exports carry it. */
    recordLicence(d, m) {
      if (!d.length || d.some((y) => !s.roots.includes(y)))
        throw new Error(p("Select top-level bodies, or name them"));
      A("Record source and licence", (y) => {
        xn(y), y.version = Math.max(Lr, y.version);
        const h = new TextEncoder().encode(JSON.stringify(d.map((P) => s.nodes[P]))), $ = Ja(m, { bytes: h, format: "crispcad-body" }, "Recorded for the body as it was in CrispCAD at this time");
        y.provenance = { version: 1, records: [...(y.provenance?.records ?? []).map((P) => structuredClone(P)), $] };
        for (const P of d)
          y.nodes[P] = { ...y.nodes[P], provenance: [...y.nodes[P].provenance ?? [], $.id] };
        return [...d];
      });
    },
    /** Takes back licences the user recorded. Records from a library or an imported file stay. */
    clearRecordedLicence(d) {
      const m = new Set((s.version >= 5 ? s.provenance?.records ?? [] : []).filter((h) => h.asset.licence.review === "declared" && h.selectedFile.format === "crispcad-body").map((h) => h.id)), y = d.filter((h) => s.nodes[h]?.provenance?.some(($) => m.has($)));
      return y.length && A("Remove recorded licence", (h) => {
        for (const $ of y) {
          const { provenance: P, ...D } = h.nodes[$], W = P.filter((V) => !m.has(V));
          h.nodes[$] = { ...D, ...W.length ? { provenance: W } : {} };
        }
        return $i(h), h.provenance?.records.length || delete h.provenance, [...d];
      }), y.length;
    },
    /** Standard parts (fasteners.ts) placed by world transforms, in one Undo step. Each fragment
     * root gets `transform` composed with its own. Returns the new root ids. */
    insertPlaced(d, m = "Insert standard parts") {
      if (!d.length)
        throw new Error(p("Nothing to insert"));
      const y = d.map(($) => un($.fragment));
      if (y.some(($) => $.parametric))
        throw new Error(p("Enable parameter namespace merging when inserting a parametric model"));
      let h = [];
      return A(m, ($) => (h = y.flatMap((P, D) => Hi($, P, (W) => {
        W.transform = of(d[D].transform, W.transform);
      })), h)), h;
    },
    /** Standard holes (`hole` nodes, document version 47) in one Undo step. With `target`, the
     * holes cut that top-level body: they join it when it is already a solid/hole union, otherwise
     * the body and the holes become one. Returns the hole ids. */
    addStandardHoles(d, m, y = "Add standard hole") {
      if (!d.length)
        throw new Error(p("Nothing to insert"));
      const h = d.map(() => ve());
      return A(y, ($) => {
        Ue($, 47);
        const P = new Set(Object.values($.nodes).map((Y) => Y.name));
        if (d.forEach((Y, se) => {
          const ne = xt(Y.name ?? p`${Y.hole.standard.thread} hole`, P);
          P.add(ne), $.nodes[h[se]] = { ...structuredClone(Y.hole), id: h[se], name: ne, color: "#7d8794", role: "hole", transform: structuredClone(Y.transform) };
        }), m === void 0)
          return $.roots.push(...h), h;
        const D = $.nodes[m];
        if (!D || !$.roots.includes(m))
          throw new Error(p("Choose a top-level body for the hole"));
        if (D.reference || D.role === "hole")
          throw new Error(p("Holes cut solid bodies, not reference helpers or other holes"));
        const W = JSON.stringify(D.transform) === JSON.stringify(ut());
        if (D.kind === "boolean" && D.useHoleRoles && W && D.inputs.length + h.length <= 100)
          return D.inputs = [...D.inputs, ...h], h;
        if ($.joints?.some((Y) => Y.bodyA === m || Y.bodyB === m))
          throw new Error(p("Detach the selected bodies’ joints before combining them"));
        const V = ve(), ee = D.physics ?? rn();
        return $.nodes[V] = { id: V, kind: "boolean", operation: "union", inputs: [m, ...h], useHoleRoles: !0, name: D.name, color: D.color, transform: ut(), physics: { ...ee, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0 } }, D.name = xt(p`${D.name} body`, P), $.roots.splice($.roots.indexOf(m), 1, V), h;
      }), h;
    },
    add(d, m = {}) {
      const y = ve();
      return A(`Add ${d.kind}`, (h) => (h.nodes[y] = { ...structuredClone(d), id: y, name: xt(m.name ?? `${d.kind[0].toUpperCase()}${d.kind.slice(1)}`, new Set(h.roots.map(($) => h.nodes[$].name))), color: m.color ?? "#eea52b", transform: structuredClone(m.transform ?? ut()) }, h.roots.push(y), [y])), y;
    },
    update(d, m) {
      A("Edit object", (y) => {
        if (!y.nodes[d])
          throw new Error(p("Object does not exist"));
        if (Dn(y, d), y.version >= 5 && "provenance" in m)
          throw new Error("Use attachProvenance to record sources");
        if ("program" in m)
          throw new Error(p("Use updateCode to edit a code program"));
        if ("generator" in m)
          throw new Error(p("Use shape regeneration to change generator inputs"));
        if (y.nodes[d].kind === "exact-body" && ["brep", "display", "measures", "origin", "bodyVersion"].some(($) => $ in m))
          throw new Error(p("An imported exact body keeps its B-rep; import the STEP file again to replace it"));
        if (y.nodes[d].kind === "surface" && ["display", "surfaceVersion", "reference", ...Ol].some(($) => $ in m))
          throw new Error(p("A surface is a sheet: it stays a reference body. Change what it is made from with surface edit."));
        if (y.nodes[d].kind === "exact-feature" && ["display", "source", "others", "featureVersion", ...ys].some(($) => $ in m))
          throw new Error(p("Edit an exact feature with Edit exact feature, or recompute it with the exact kernel"));
        if (m.id && m.id !== d || m.kind && m.kind !== y.nodes[d].kind)
          throw new Error(p("Cannot change object identity or kind"));
        m.physics?.massOverride !== void 0 && Ue(y, xi), m.physics?.collisionMode !== void 0 && Ue(y, Mi);
        const h = Dl(y.nodes[d], { ...y.nodes[d], ...structuredClone(m) });
        Wr(y, h), y.nodes[d] = h;
      });
    },
    transform(d) {
      A("Transform selection", (m) => {
        for (const { id: y, transform: h } of d) {
          if (!m.nodes[y])
            throw new Error(p("Object does not exist"));
          Dn(m, y);
          const $ = { ...m.nodes[y], transform: jl(m.nodes[y], structuredClone(h)) };
          Wr(m, $), m.nodes[y] = $;
        }
      });
    },
    setRole(d, m = i) {
      A("Change solid/hole role", (y) => {
        const h = [...new Set(m)];
        if (!h.length || !h.every(($) => y.roots.includes($)))
          throw new Error(p("Select a top-level body"));
        if (h.some(($) => y.nodes[$].reference))
          throw new Error(p("Reference helpers cannot be hole cutters"));
        if (d === "hole" && y.joints?.some(($) => h.includes($.bodyA) || h.includes($.bodyB)))
          throw new Error(p("Detach the selected bodies’ joints before changing them to holes"));
        y.version = Math.max(y.version, 7);
        for (const $ of h)
          y.nodes[$] = { ...y.nodes[$], role: d };
        Gr(y);
      });
    },
    combine(d, m = i) {
      const y = [...new Set(m)], h = ve();
      return A(d === "subtract" ? "Subtract (first selected is the base)" : d, ($) => {
        if (y.length < 2 || !y.every((ne) => $.roots.includes(ne)))
          throw new Error(p("Select at least two top-level bodies"));
        if (y.some((ne) => $.nodes[ne].reference))
          throw new Error(p("Reference helpers cannot be combined into printable solids"));
        if ($.joints?.some((ne) => y.includes(ne.bodyA) || y.includes(ne.bodyB)))
          throw new Error(p("Detach the selected bodies’ joints before combining them"));
        const P = d === "union" ? y.filter((ne) => $.nodes[ne].role === "hole") : [], D = y.filter((ne) => !P.includes(ne)), W = P.length > 0, V = D.length ? D : y, ee = V[0], Y = $.nodes[ee].physics ?? rn();
        if (V.some((ne) => {
          const H = $.nodes[ne].physics ?? rn();
          return H.densityKgM3 !== Y.densityKgM3 || H.friction !== Y.friction || H.restitution !== Y.restitution || H.motion !== Y.motion;
        }))
          throw new Error(p("Combined solids must share density, contact material and motion type. Keep different materials as separate bodies."));
        $.nodes[h] = { id: h, kind: "boolean", operation: d, inputs: y, ...W ? { useHoleRoles: !0, ...D.length ? {} : { role: "hole" } } : {}, name: d[0].toUpperCase() + d.slice(1), color: $.nodes[ee].color, transform: ut(), physics: { ...Y, intent: "rigid", parameters: void 0, sourcePreset: void 0, collisionHint: void 0, massOverride: void 0 } }, W && ($.version = Math.max($.version, 7));
        const se = Math.min(...y.map((ne) => $.roots.indexOf(ne)));
        return $.roots = $.roots.filter((ne) => !y.includes(ne)), $.roots.splice(se, 0, h), [h];
      }), h;
    },
    separate(d) {
      A("Separate operands", (m) => {
        const y = m.nodes[d];
        if (y?.kind !== "boolean" || !m.roots.includes(d))
          throw new Error(p("Select a top-level operation"));
        if (m.joints?.some((h) => h.bodyA === d || h.bodyB === d))
          throw new Error(p("Detach this body’s joints before separating its operands"));
        if (JSON.stringify(y.transform) !== JSON.stringify(ut()))
          throw new Error(p("Reset the operation transform before separating its operands"));
        if (m.version >= 5 && y.provenance)
          for (const h of y.inputs)
            m.nodes[h].provenance = [.../* @__PURE__ */ new Set([...m.nodes[h].provenance ?? [], ...y.provenance])];
        return m.roots.splice(m.roots.indexOf(d), 1, ...y.inputs), delete m.nodes[d], $i(m), m.parametric && (m.parametric.bindings = m.parametric.bindings.filter((h) => h.nodeId !== d)), [...y.inputs];
      });
    },
    duplicate(d = i) {
      A("Duplicate", (m) => {
        const y = d.filter((W) => m.roots.includes(W));
        if (!y.length)
          throw new Error(p("Select a top-level body"));
        const h = m.parametric?.bindings.slice() ?? [], $ = [], P = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map();
        for (const W of y) {
          const V = /* @__PURE__ */ new Map(), ee = (ne) => {
            if (V.has(ne))
              return V.get(ne);
            const H = ve();
            V.set(ne, H);
            const re = lo(m.nodes[ne]);
            if (re.id = H, re.kind === "boolean" && (re.inputs = re.inputs.map(ee)), (re.kind === "mirror" || re.kind === "split" || re.kind === "pattern" || re.kind === "exact-feature") && (re.source = ee(re.source)), re.kind === "exact-feature" && Object.assign(re, gs(re, (ge) => V.get(ge))), re.kind === "exact-feature" && re.sketchId && m.sketches?.[re.sketchId]) {
              const ge = structuredClone(m.sketches[re.sketchId]);
              ge.id = ve(), ge.profile.id = ve(), delete ge.artworkSourceId, delete ge.artworkProfile, typeof ge.plane == "object" && (ge.plane = { face: Ua(ge.plane.face, (De) => V.get(De)) }), m.sketches[ge.id] = ge, re.sketchId = ge.id;
            }
            if (Ps(re)) {
              let ge = P.get(re.sketchId);
              if (!ge) {
                ge = ve(), P.set(re.sketchId, ge);
                const De = structuredClone(m.sketches[re.sketchId]);
                De.id = ge, De.profile.id = ve(), delete De.artworkSourceId, delete De.artworkProfile, m.sketches[ge] = De;
              }
              re.sketchId = ge;
            }
            return m.nodes[H] = re, H;
          }, Y = ee(W), se = m.nodes[Y];
          se.name = xt(se.name.replace(/(?: copy| Kopie)(?: \d+)?$/, "") + p(" copy"), new Set(m.roots.map((ne) => m.nodes[ne].name))), se.transform.position[0] += 10, m.roots.push(Y), $.push(Y);
          for (const [ne, H] of V)
            D.set(ne, H);
          m.parametric && m.parametric.bindings.push(...h.filter((ne) => V.has(ne.nodeId)).map((ne) => ({ ...ne, nodeId: V.get(ne.nodeId), expression: ne.nodeId === W && ne.property === "positionX" ? Il(ne.expression, m.parametric, 10) : ne.expression })));
        }
        if (za(m, m, D), m.version >= 8 && m.tracers) {
          const W = m.tracers.slice();
          m.tracers.push(...W.filter((V) => D.has(V.bodyId)).map((V) => ({ ...structuredClone(V), id: ve(), bodyId: D.get(V.bodyId) })));
        }
        return m.joints && m.joints.push(...hc(m.joints.filter((W) => y.includes(W.bodyA) && y.includes(W.bodyB)), D, m.joints)), $;
      });
    },
    remove(d = i, m = "Delete") {
      A(m, (y) => {
        if (!d.some((h) => y.roots.includes(h)))
          throw new Error(p("Select a top-level body"));
        return y.roots = y.roots.filter((h) => !d.includes(h)), y.joints && (y.joints = Yr(y.joints.filter((h) => y.roots.includes(h.bodyA) && y.roots.includes(h.bodyB)))), Gr(y), [];
      });
    },
    setInitialVelocity(d, m, y) {
      A("Set initial velocity", (h) => {
        if (Tn(h), !h.roots.includes(d))
          throw new Error(p("Select a top-level body"));
        h.nodes[d].physics = { ...h.nodes[d].physics ?? rn(), initialVelocityMmS: [...m], initialAngularVelocityDps: [...y] };
      });
    },
    setSimulation(d) {
      A("Configure simulation", (m) => {
        Tn(m), (d.ignoreJointedCollisions !== void 0 || d.collisionExclusions !== void 0) && Ue(m, Mi), m.simulation = structuredClone(d);
      });
    },
    applyPhysicsMaterial(d, m = i) {
      A("Change physics material", (y) => {
        if (!m.length)
          throw new Error(p("Select a top-level body"));
        for (const h of m) {
          if (!y.roots.includes(h) || y.nodes[h].reference || y.nodes[h].role === "hole")
            throw new Error(p("Select a top-level body"));
          y.nodes[h].physics = Cl(y.nodes[h].physics ?? rn(), d);
        }
      });
    },
    /** Set or clear explicit mass, centre-of-mass or inertia overrides (document version 78). */
    setMassOverride(d, m) {
      A(m ? "Set mass override" : "Clear mass override", (y) => {
        if (!y.roots.includes(d) || y.nodes[d].reference || y.nodes[d].role === "hole")
          throw new Error(p("Select a top-level body"));
        const h = y.nodes[d].physics ?? rn();
        if (m === void 0) {
          const P = { ...h };
          delete P.massOverride, y.nodes[d].physics = P;
          return;
        }
        Ue(y, xi);
        const $ = {};
        m.massKg !== void 0 && ($.massKg = m.massKg), m.centerOfMassMm !== void 0 && ($.centerOfMassMm = [...m.centerOfMassMm]), m.inertiaKgMm2 !== void 0 && ($.inertiaKgMm2 = [...m.inertiaKgMm2]), y.nodes[d].physics = { ...h, massOverride: $ };
      });
    },
    addJoint(d, m, y, h, $, P = {}) {
      let D = "";
      return A("Add connector", (W) => {
        Tn(W);
        const V = wi(W, d, m, y, h, $, P);
        ["hinge", "slider"].includes(d) && (V.control = { port: Ba(W.joints ?? []) }), D = V.id, (W.joints ?? (W.joints = [])).push(V);
      }), D;
    },
    moveJoint(d, m, y) {
      A("Move connector", (h) => {
        const $ = h.joints?.find((D) => D.id === d);
        if (!$)
          throw new Error(p("Unknown connector"));
        const P = wi(h, $.kind, $.bodyA, $.bodyB, m, y);
        for (const D of ["anchorA", "anchorB", "axisA", "axisB"])
          $[D] = P[D];
      });
    },
    updateJoint(d, m) {
      A("Edit connector", (y) => {
        const h = y.joints?.find(($) => $.id === d);
        if (!h)
          throw new Error(p("Unknown connector"));
        (m.spring !== void 0 || m.drive !== void 0) && Ue(y, El), Object.assign(h, structuredClone(m)), "spring" in m && m.spring === void 0 && delete h.spring, "drive" in m && m.drive === void 0 && delete h.drive;
      });
    },
    /** Printer profiles (document version 69): one Undo step each. The active one sizes every script parameter that names a fit. */
    editPrinters(d, m, y = []) {
      j(d, m, y);
    },
    addPrinterProfile(d, m = !0) {
      const y = d.id ?? ve();
      return j("Add printer profile", (h) => {
        if (h.profiles.some(($) => $.id === y))
          throw new Error(p("That printer profile exists already"));
        h.profiles.push(structuredClone({ ...d, id: y })), m && (h.active = y);
      }), y;
    },
    /** Requirements kept in the model (document version 64): one Undo step each; returns the new one's id. */
    addRequirement(d) {
      const m = d.id ?? ve();
      return A("Add requirement", (y) => {
        Ue(y, d.face !== void 0 || d.direction !== void 0 ? bi : Al), y.requirements = [...y.requirements ?? [], structuredClone({ ...d, id: m })];
      }), m;
    },
    updateRequirement(d, m) {
      A("Edit requirement", (y) => {
        const h = y.requirements ?? [], $ = h.findIndex((D) => D.id === d);
        if ($ < 0)
          throw new Error(p("No such requirement"));
        const P = { ...h[$], ...structuredClone(m) };
        for (const D of Object.keys(P))
          P[D] === void 0 && delete P[D];
        (P.face !== void 0 || P.direction !== void 0) && Ue(y, bi), y.requirements = h.map((D, W) => W === $ ? P : D);
      });
    },
    /** Building instructions (document version 66): the whole block replaced in one Undo step; undefined removes it. */
    setInstructions(d, m = "Edit building steps") {
      A(m, (y) => {
        if (!d) {
          delete y.instructions;
          return;
        }
        Ue(y, d.steps.some((h) => h.view !== void 0) ? La : Fa), y.instructions = structuredClone(d), Sl(y);
      });
    },
    removeRequirement(d) {
      A("Remove requirement", (m) => {
        const y = m.requirements ?? [];
        if (!y.some(($) => $.id === d))
          throw new Error(p("No such requirement"));
        const h = y.filter(($) => $.id !== d);
        h.length ? m.requirements = h : delete m.requirements;
      });
    },
    removeJoint(d) {
      A("Remove connector", (m) => {
        m.joints && (m.joints = Yr(m.joints.filter((y) => y.id !== d)));
      });
    },
    /** Couple two hinges as meshing gears: ω(second) = ratio · ω(first), relative to each hinge frame. */
    meshGears(d, m, y) {
      A("Mesh gears", (h) => {
        const $ = h.joints?.find((D) => D.id === d), P = h.joints?.find((D) => D.id === m);
        if ($?.kind !== "hinge" || P?.kind !== "hinge" || $ === P)
          throw new Error(p("Choose two different hinge connectors"));
        if (!Number.isFinite(y) || Math.abs(y) < 1e-3 || Math.abs(y) > 1e3)
          throw new Error(p("Gear ratio must be between 0.001 and 1000 in magnitude"));
        Tn(h), delete P.gearMesh, $.gearMesh = { joint: P.id, ratio: y };
      });
    },
    unmeshGears(d) {
      A("Unmesh gears", (m) => {
        const y = m.joints?.find((h) => h.id === d);
        if (!y?.gearMesh)
          throw new Error(p("This connector has no gear mesh"));
        delete y.gearMesh;
      });
    },
    addTracer(d, m, y = "#ef8354") {
      let h = "";
      return A("Add motion tracer", ($) => {
        Tn($), h = ve(), ($.tracers ?? ($.tracers = [])).push({ id: h, bodyId: d, point: [...m], color: y });
      }), h;
    },
    removeTracer(d) {
      A("Remove motion tracer", (m) => {
        m.version >= 8 && (m.tracers = m.tracers?.filter((y) => y.id !== d));
      });
    },
    setMotorPort(d, m) {
      A("Configure motor port", (y) => {
        const h = y.joints?.find(($) => $.id === d);
        if (!h || !["hinge", "slider"].includes(h.kind))
          throw new Error(p("Unknown hinge joint"));
        m === null ? delete h.control : h.control = { port: m };
      });
    },
    detachJoints(d = i) {
      A("Detach joints", (m) => {
        m.joints && (m.joints = Yr(m.joints.filter((y) => !d.includes(y.bodyA) && !d.includes(y.bodyB))));
      });
    },
    undo() {
      const d = x.pop();
      if (!d)
        return;
      const m = c;
      M.push(B()), { document: s, selection: i, label: c } = d, a++, _({ version: 1, kind: "undo" }, `Undo: ${m}`), R();
    },
    redo() {
      const d = M.pop();
      d && (x.push(B()), { document: s, selection: i, label: c } = d, a++, _({ version: 1, kind: "redo" }, `Redo: ${c}`), R());
    },
    /** Takes another state of this project (from a connected agent) as one Undo step. */
    replaceDocument(d, m) {
      const y = un(d);
      if (y.id !== s.id)
        throw new Error(p("The change belongs to another project."));
      A(m, (h) => {
        const $ = h;
        for (const P of Object.keys($))
          delete $[P];
        return Object.assign($, structuredClone(y)), i.filter((P) => y.roots.includes(P));
      });
    },
    load(d) {
      s = qr(typeof d == "string" ? sl(d) : un(d)), l = !1, i = [], x.length = 0, M.length = 0, c = "Opened", a++, R();
    },
    serialize() {
      return Da(s);
    },
    dispose() {
      b = !0, S.clear(), g.clear(), x.length = 0, M.length = 0;
    }
  };
  return ue;
}
const uf = { stl: "sidecar", "3mf": "embedded", obj: "comments", urdf: "comments", mjcf: "comments", sdf: "comments", step: "comments", ldraw: "comments", dxf: "comments" }, ks = (e, t) => e.roots.includes(t) && !e.nodes[t].reference && e.nodes[t].role !== "hole", yc = (e) => typeof e == "string" && !!e.trim() && e.length <= 4096 && !/[\u0000-\u001f]/.test(e);
function bc(e, t, n) {
  const o = un(e), r = (n?.length ? n : o.roots).filter((x) => ks(o, x)), s = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  if (o.version >= 5) {
    const x = (M) => {
      if (i.has(M))
        return;
      i.add(M);
      const S = o.nodes[M], g = [...S.provenance ?? []];
      s.push({ id: M, provenanceIds: g }), g.forEach((F) => a.add(F)), Za(S).forEach(x);
    };
    r.forEach(x);
  }
  const c = (o.version >= 5 ? o.provenance?.records ?? [] : []).filter((x) => a.has(x.id)), l = c.length > 0, b = uf[t];
  return { format: t, rootIds: r, attributed: l, records: c, nodes: s, carrier: b, terms: Xa(c), notesRequired: l && (b === "sidecar" || b === "embedded") };
}
function ff(e, t, n = {}) {
  const o = bc(e, t, n.rootIds);
  if (o.terms.nonCommercial.length && !n.nonCommercial)
    throw new Rs(o.terms.nonCommercial, "export");
  if (o.notesRequired && !yc(n.modificationNotes))
    throw new Error(p("Describe changes since insertion accurately (modificationNotes), including when unchanged."));
  return o;
}
const fr = { value: -1 / 0, exact: !0 }, wo = { value: 1 / 0, exact: !1 }, Zr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Js = (e) => 1e-9 * (1 + Math.abs(e)), Qi = /* @__PURE__ */ new WeakMap();
function df(e) {
  let t = Qi.get(e);
  return t || (t = pu(e), Qi.set(e, t)), t;
}
function vs(e) {
  if (!e.length)
    return fr;
  const t = Math.max(...e.map((n) => n.value));
  return { value: t, exact: t === -1 / 0 || e.some((n) => n.exact && n.value >= t - Js(t)) };
}
function wc(e) {
  const [t, ...n] = e;
  return !t || t.value === -1 / 0 ? fr : { value: t.value, exact: t.exact && n.every((o) => o.value < t.value - Js(t.value)) };
}
const xc = (e) => ({ value: e.reduce((t, n) => t + n.value, 0), exact: e.every((t) => t.exact) }), Mc = (e) => e.length === 1 ? e[0] : { value: Math.min(...e.map((t) => t.value)), exact: !1 };
function hf(e) {
  const t = e * Math.PI / 180;
  return [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)];
}
function ea(e, t) {
  const n = Math.hypot(...e), [o, r, s] = e.map((b) => b / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), l = 1 - a;
  return [l * o * o + a, l * o * r - c * s, l * o * s + c * r, l * o * r + c * s, l * r * r + a, l * r * s - c * o, l * o * s - c * r, l * r * s + c * o, l * s * s + a];
}
const Bo = (e, t) => [e[0] * t[0] + e[3] * t[1] + e[6] * t[2], e[1] * t[0] + e[4] * t[1] + e[7] * t[2], e[2] * t[0] + e[5] * t[1] + e[8] * t[2]];
function qt(e, t) {
  const [n, o] = t;
  switch (e.kind) {
    case "empty":
      return fr;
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
      const [r, s, i, a] = hf(e.angle);
      return qt(e.profile, [r * n + i * o, s * n + a * o]);
    }
    case "affine": {
      const r = e.matrix, s = qt(e.profile, [r[0] * n + r[3] * o, r[1] * n + r[4] * o]);
      return { value: s.value + n * r[2] + o * r[5], exact: s.exact };
    }
    case "offset": {
      const r = qt(e.profile, t);
      return e.distance >= 0 && e.round ? { value: r.value + e.distance * Math.hypot(n, o), exact: r.exact } : e.distance <= 0 ? { value: r.value, exact: e.distance === 0 && r.exact } : wo;
    }
    case "union":
    case "hull":
      return vs(e.profiles.map((r) => qt(r, t)));
    case "subtract":
      return wc(e.profiles.map((r) => qt(r, t)));
    case "intersect":
      return Mc(e.profiles.map((r) => qt(r, t)));
    case "minkowski":
      return xc(e.profiles.map((r) => qt(r, t)));
    default:
      return wo;
  }
}
function Ft(e, t) {
  const [n, o, r] = t, s = Math.hypot(n, o);
  switch (e.kind) {
    case "empty":
      return fr;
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
        return { value: mu(df(e.smooth), t), exact: !0 };
      let i = -1 / 0;
      for (const a of e.points)
        i = Math.max(i, Zr(a, t));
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
        return wo;
      const i = qt(e.profile, [n, o]);
      return { value: i.value + Math.max(0, r * e.height), exact: i.exact };
    }
    case "revolve": {
      if (e.angle === 0)
        return fr;
      const i = Math.min(Math.abs(e.angle), 360) * Math.PI / 180, [a, c] = e.angle > 0 ? [0, i] : [-i, 0], l = (_) => n * Math.cos(_) + o * Math.sin(_), b = Math.atan2(o, n), x = (_) => i >= 2 * Math.PI - 1e-12 || [_ - 2 * Math.PI, _, _ + 2 * Math.PI].some((I) => I >= a && I <= c), M = x(b) ? s : Math.max(l(a), l(c)), S = x(b + Math.PI) ? -s : Math.min(l(a), l(c)), g = vs([qt(e.profile, [M, r]), qt(e.profile, [S, r])]), F = qt(e.profile, [-1, 0]);
      return { value: g.value, exact: g.exact && F.exact && F.value <= Js(0) };
    }
    case "move": {
      const i = Ft(e.shape, t);
      return { value: i.value + Zr(t, e.vector), exact: i.exact };
    }
    case "scale":
      return Ft(e.shape, [n * e.vector[0], o * e.vector[1], r * e.vector[2]]);
    case "rotate": {
      let i = t;
      for (const [a, c] of [[[0, 0, 1], e.vector[2]], [[0, 1, 0], e.vector[1]], [[1, 0, 0], e.vector[0]]])
        c && (i = Bo(ea(a, c), i));
      return Ft(e.shape, i);
    }
    case "axisRotate":
      return Ft(e.shape, Bo(ea(e.vector, e.angle), t));
    case "mirror": {
      const i = Math.hypot(...e.vector);
      if (i < 1e-12)
        return Ft(e.shape, t);
      const a = e.vector.map((l) => l / i), c = 2 * Zr(a, t);
      return Ft(e.shape, [n - c * a[0], o - c * a[1], r - c * a[2]]);
    }
    case "affine": {
      const i = e.matrix, a = Ft(e.shape, Bo([i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t));
      return { value: a.value + n * i[3] + o * i[7] + r * i[11], exact: a.exact };
    }
    case "repeat": {
      if (e.count < 1)
        return fr;
      const i = Ft(e.shape, t);
      return { value: i.value + Math.max(0, (e.count - 1) * Zr(t, e.step)), exact: i.exact };
    }
    case "union":
    case "hull":
      return vs(e.shapes.map((i) => Ft(i, t)));
    case "subtract":
      return wc(e.shapes.map((i) => Ft(i, t)));
    case "intersect":
      return Mc(e.shapes.map((i) => Ft(i, t)));
    case "minkowski":
      return xc(e.shapes.map((i) => Ft(i, t)));
    default:
      return wo;
  }
}
function zo(e) {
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
async function $c(e, t) {
  const n = un(e);
  if (n.version < 5)
    throw new Error("No recorded library provenance for selected geometry; legacy fields are opaque.");
  if (!["stl", "3mf"].includes(t.format) || typeof t.filename != "string" || !t.filename.trim() || t.filename.length > 240 || /[\u0000-\u001f\u007f/\\]/.test(t.filename) || !(t.format === "stl" ? /\.stl$/i : /\.model$/i).test(t.filename))
    throw new Error("Attribution requires an STL or 3MF model part filename without a path.");
  if (!(t.bytes instanceof Uint8Array) || !t.bytes.byteLength)
    throw new Error("Attribution requires nonempty export bytes.");
  if (!yc(t.modificationNotes))
    throw new Error("Explicit export modification notes are required.");
  const o = [...t.rootIds ?? n.roots.filter((g) => ks(n, g))];
  if (!o.length || new Set(o).size !== o.length || o.some((g) => !ks(n, g)))
    throw new Error("Attribution requires distinct printable document roots.");
  const r = bc(n, t.format, o), s = [...r.records], i = r.nodes.map(({ id: g, provenanceIds: F }) => ({ id: g, provenanceIds: [...F] }));
  if (!s.length)
    throw new Error("No recorded library provenance for selected geometry.");
  const a = t.bytes.slice(), { filename: c, format: l } = t, b = t.modificationNotes, x = new TextEncoder().encode(Da(n)), [M, S] = await Promise.all([mr(a), mr(x)]);
  return {
    format: "brickwright-model-attribution",
    version: 1,
    scope: "recorded-library-provenance",
    geometryBinding: "caller-supplied-export",
    output: { filename: c, format: l, sha256: M, bytes: a.byteLength, units: "mm", modificationNotes: b },
    project: { id: n.id, title: n.title, sha256: S, hashEncoding: "utf8-serializeDocument" },
    rootIds: o,
    nodes: i,
    records: s,
    ...r.terms.nonCommercial.length ? { nonCommercialUseConfirmed: !0 } : {}
  };
}
function mf(e) {
  const t = [
    `Credits and licences for: ${e.project.title}`,
    "",
    `This model contains ${e.records.length} recorded source${e.records.length === 1 ? "" : "s"}. Keep these credits with the model when you share it.`,
    `Changes before this export: ${e.output.modificationNotes}`,
    ""
  ], n = Xa(e.records);
  n.nonCommercial.length && t.push(`Non-commercial use only: ${n.nonCommercial.join(", ")}. Exported after the user confirmed non-commercial use.`, "");
  for (const { asset: o, selectedFile: r, modificationNotes: s } of e.records)
    t.push(`${o.title} (version ${o.version})`, `  Author: ${o.author}`, `  Licence: ${o.licence.spdx}`, `  Attribution: ${o.licence.attribution}`, `  Source: ${o.sourceUrl}`, `  File: ${r.url ?? r.path} (SHA-256 ${r.sha256})`, `  Changes when inserted: ${s}`, "");
  return t.join(`
`);
}
class ta {
  constructor(t, n) {
    Pe(this, "source");
    Pe(this, "color");
    this.source = t, this.color = n;
  }
}
class tn {
  constructor(t, n) {
    Pe(this, "points");
    Pe(this, "source");
    this.points = t, this.source = n ?? `polygon2d([${t.map((o) => "[" + o.join(", ") + "]").join(", ")}])`;
  }
}
class Hr {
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
}, pf = class {
  constructor(t) {
    Pe(this, "value");
    this.value = t;
  }
}, Qr = class {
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
const Uo = Object.freeze({ steps: 2e4, loopIterations: 64, arrayItems: 256, callDepth: 32, astDepth: 128, astNodes: 8192 });
function gf(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new ur(p("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i = !1, a = !1;
  const c = (L, N, U = "invalid-source") => {
    throw new ur(L, N?.start ?? s, e, U);
  }, l = (L, N) => c(p`Unsupported JSCAD feature “${L}”`, N, "unsupported-feature"), b = (L) => {
    s = L.start, ++o > Uo.steps && c(p("JSCAD evaluation budget exceeded"), L, "resource-limit");
  };
  new TextEncoder().encode(e).length > co.sourceBytes && c(p("Source exceeds 32 KiB"));
  let x;
  try {
    x = Ha(e, { ecmaVersion: 2022, sourceType: "module" });
  } catch (L) {
    return L instanceof RangeError && c(p("JSCAD syntax nesting limit exceeded"), void 0, "resource-limit"), c(p("Invalid JavaScript syntax"), { start: L.pos ?? 0 });
  }
  const M = [{ node: x, depth: 0 }];
  let S = 0;
  for (; M.length; ) {
    const L = M.pop();
    (++S > 8192 || L.depth > 128) && c(p("JSCAD syntax tree limit exceeded"), L.node, "resource-limit");
    for (const N of Object.values(L.node))
      for (const U of Array.isArray(N) ? N : [N])
        U && typeof U == "object" && typeof U.type == "string" && M.push({ node: U, depth: L.depth + 1 });
  }
  const g = (L) => (["__proto__", "prototype", "constructor"].includes(L) && l(L), L), F = () => /* @__PURE__ */ Object.create(null), _ = (L) => typeof L == "object" && L !== null && Object.getPrototypeOf(L) === null, I = (L) => ((typeof L != "number" || !Number.isFinite(L) || Math.abs(L) > 1e9) && c(p("Expected a finite JSCAD number")), L), R = (L) => ((!Array.isArray(L) || L.length > Uo.arrayItems) && c(p("Expected a bounded JSCAD array")), L), B = (L, N = 3) => {
    const U = R(L);
    return U.length !== N && c(p`Expected a JSCAD vector with ${N} components`), U.map(I);
  }, A = (L) => (L.length > Uo.arrayItems && c(p("JSCAD array limit exceeded"), void 0, "resource-limit"), L), j = (L, N) => (L.length > co.sourceBytes && c(p("JSCAD expanded source limit exceeded"), void 0, "resource-limit"), new ta(L, N));
  function X(L) {
    const N = [], U = (Me, z = 0) => {
      if (z > 32 && c(p("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(Me))
        for (const me of Me)
          U(me, z + 1);
      else Me instanceof ta ? N.push(Me) : c(p("Expected JSCAD solid geometry"));
      N.length > 256 && c(p("JSCAD array limit exceeded"), void 0, "resource-limit");
    };
    for (const Me of L)
      U(Me);
    return N;
  }
  const Q = (L) => (L.length > co.sourceBytes && c(p("JSCAD generated profile exceeds source budget"), void 0, "resource-limit"), new tn([], L)), G = (L, N) => (N.length || c(p("JSCAD construction returned no solids")), N.length === 1 && L !== "hull" ? N[0] : j(`${L}(${N.map((U) => U.source).join(", ")})`)), q = new Qr(), K = F(), oe = F();
  K.exports = oe, q.values.set("module", K), q.values.set("exports", oe), q.values.set("require", new gn("require")), q.values.set("Math", new gn("Math")), q.values.set("undefined", void 0);
  function ce(L, N) {
    g(N);
    const U = L.find(N);
    return U || c(p`Unknown JSCAD name “${N}”`), U.values.get(N);
  }
  function te(L, N) {
    if (g(N), L instanceof gn)
      return L.path === "Math" && N === "PI" ? Math.PI : L.path === "Math" && N === "E" ? Math.E : new gn(L.path ? `${L.path}.${N}` : N);
    if (Array.isArray(L)) {
      if (N === "length")
        return L.length;
      if (["push", "concat", "map", "slice"].includes(N))
        return new gn(`array.${N}`, L);
      if (/^\d+$/.test(N))
        return L[Number(N)];
    }
    return _(L) ? L[N] : l(`property ${N}`);
  }
  function ue(L, N) {
    const U = L.computed ? h(L.property, N) : L.property.name;
    return typeof U != "string" && typeof U != "number" && l("computed property", L), g(String(U));
  }
  function d(L, N, U, Me = !1) {
    if (L.type === "Identifier") {
      g(L.name), U.values.set(L.name, N), Me && U.constants.add(L.name);
      return;
    }
    if (L.type === "AssignmentPattern") {
      d(L.left, N === void 0 ? h(L.right, U) : N, U, Me);
      return;
    }
    if (L.type === "ObjectPattern") {
      for (const z of L.properties)
        (z.type !== "Property" || z.computed) && l("destructuring", z), d(z.value, te(N, String(z.key.name ?? z.key.value)), U, Me);
      return;
    }
    if (L.type === "ArrayPattern") {
      const z = R(N);
      L.elements.forEach((me, ye) => {
        me && d(me, z[ye], U, Me);
      });
      return;
    }
    l(L.type, L);
  }
  function m(L, N, U) {
    if (L.type === "Identifier") {
      const Me = U.find(g(L.name));
      Me || c(p`Unknown JSCAD name “${L.name}”`, L), Me.constants.has(L.name) && l("const reassignment", L), Me.values.set(L.name, N);
      return;
    }
    if (L.type === "MemberExpression") {
      const Me = h(L.object, U), z = ue(L, U);
      if (_(Me)) {
        Me[z] = N;
        return;
      }
      if (Array.isArray(Me) && /^\d+$/.test(z) && Number(z) < 256) {
        Me[Number(z)] = N;
        return;
      }
    }
    l("assignment target", L);
  }
  function y(L, N, U) {
    if (["===", "=="].includes(L))
      return N === U;
    if (["!==", "!="].includes(L))
      return N !== U;
    const Me = I(N), z = I(U);
    switch (L) {
      case "+":
        return I(Me + z);
      case "-":
        return I(Me - z);
      case "*":
        return I(Me * z);
      case "/":
        return I(Me / z);
      case "%":
        return I(Me % z);
      case "**":
        return I(Me ** z);
      case "<":
        return Me < z;
      case "<=":
        return Me <= z;
      case ">":
        return Me > z;
      case ">=":
        return Me >= z;
    }
    return l(L);
  }
  function h(L, N) {
    switch (b(L), L.type) {
      case "Literal":
        return L.value === null || ["boolean", "string", "number"].includes(typeof L.value) ? (typeof L.value == "number" && I(L.value), typeof L.value == "string" && L.value.length > 1024 && l("long string", L), L.value) : l("literal", L);
      case "Identifier":
        return ce(N, L.name);
      case "ArrayExpression": {
        const U = [];
        for (const Me of L.elements)
          Me || l("array holes", L), Me.type === "SpreadElement" ? U.push(...R(h(Me.argument, N))) : U.push(h(Me, N)), A(U);
        return U;
      }
      case "ObjectExpression": {
        const U = F();
        for (const Me of L.properties) {
          if (Me.type === "SpreadElement") {
            const z = h(Me.argument, N);
            if (!_(z))
              return l("object spread requires a record", Me);
            for (const [me, ye] of Object.entries(z))
              U[g(me)] = ye;
            continue;
          }
          (Me.type !== "Property" || Me.kind !== "init" || Me.method || Me.computed) && l("object property", Me), U[g(String(Me.key.name ?? Me.key.value))] = h(Me.value, N);
        }
        return U;
      }
      case "MemberExpression":
        return te(h(L.object, N), ue(L, N));
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return (L.async || L.generator) && l("async/generator", L), new Ln(L, N);
      case "CallExpression": {
        const U = h(L.callee, N), Me = [];
        for (const z of L.arguments)
          z.type === "SpreadElement" ? Me.push(...R(h(z.argument, N))) : Me.push(h(z, N)), A(Me);
        return s = L.start, D(U, Me);
      }
      case "BinaryExpression":
        return y(L.operator, h(L.left, N), h(L.right, N));
      case "LogicalExpression": {
        const U = h(L.left, N);
        return L.operator === "&&" ? U && h(L.right, N) : L.operator === "||" ? U || h(L.right, N) : U ?? h(L.right, N);
      }
      case "ConditionalExpression":
        return h(h(L.test, N) ? L.consequent : L.alternate, N);
      case "UnaryExpression": {
        const U = h(L.argument, N);
        return L.operator === "!" ? !U : L.operator === "-" ? I(-I(U)) : L.operator === "+" ? I(U) : l(L.operator, L);
      }
      case "AssignmentExpression": {
        const U = L.operator === "=" ? h(L.right, N) : y(L.operator.slice(0, -1), h(L.left, N), h(L.right, N));
        return m(L.left, U, N), U;
      }
      case "UpdateExpression": {
        const U = I(h(L.argument, N)), Me = U + (L.operator === "++" ? 1 : -1);
        return m(L.argument, Me, N), L.prefix ? Me : U;
      }
      default:
        return l(L.type, L);
    }
  }
  function $(L, N) {
    for (const U of L)
      U.type === "FunctionDeclaration" && ((U.async || U.generator) && l("async/generator", U), N.values.set(g(U.id.name), new Ln(U, N)));
    for (const U of L) {
      const Me = P(U, N);
      if (Me)
        return Me;
    }
  }
  function P(L, N) {
    switch (b(L), L.type) {
      case "VariableDeclaration":
        for (const U of L.declarations)
          d(U.id, U.init ? h(U.init, N) : void 0, N, L.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        h(L.expression, N);
        return;
      case "ReturnStatement":
        return new pf(L.argument ? h(L.argument, N) : void 0);
      case "BlockStatement":
        return $(L.body, new Qr(N));
      case "EmptyStatement":
        return;
      case "IfStatement":
        return h(L.test, N) ? P(L.consequent, N) : L.alternate ? P(L.alternate, N) : void 0;
      case "ForStatement": {
        const U = new Qr(N);
        L.init && (L.init.type === "VariableDeclaration" ? P(L.init, U) : h(L.init, U));
        let Me = 0;
        for (; !L.test || h(L.test, U); ) {
          ++Me > 64 && c(p("JSCAD loop limit exceeded"), L, "resource-limit");
          const z = P(L.body, U);
          if (z)
            return z;
          L.update && h(L.update, U);
        }
        return;
      }
      case "ImportDeclaration":
        if (L.source.value !== "@jscad/modeling")
          return l(`import ${L.source.value}`, L);
        for (const U of L.specifiers)
          d(U.local, U.type === "ImportSpecifier" ? te(new gn(""), U.imported.name) : new gn(""), N);
        return;
      case "ExportNamedDeclaration":
        if (L.source)
          return l("re-export", L);
        if (L.declaration) {
          P(L.declaration, N);
          const U = K.exports;
          if (!_(U))
            return l("module exports", L);
          if (L.declaration.type === "VariableDeclaration")
            for (const Me of L.declaration.declarations) {
              if (Me.id.type !== "Identifier")
                return l("export destructuring", Me);
              U[Me.id.name] = ce(N, Me.id.name);
            }
          else
            U[L.declaration.id.name] = ce(N, L.declaration.id.name);
        } else
          for (const U of L.specifiers) {
            if (!_(K.exports))
              return l("module exports", L);
            K.exports[U.exported.name] = ce(N, U.local.name);
          }
        return;
      case "ExportDefaultDeclaration": {
        if (!_(K.exports))
          return l("module exports", L);
        K.exports.main = L.declaration.type === "FunctionDeclaration" ? new Ln(L.declaration, N) : h(L.declaration, N);
        return;
      }
      default:
        return l(L.type, L);
    }
  }
  function D(L, N) {
    ++r > 32 && c(p("JSCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (L instanceof Ln) {
        const z = new Qr(L.scope);
        return L.node.id && z.values.set(L.node.id.name, L), L.node.params.forEach((me, ye) => d(me, N[ye], z)), L.node.body.type === "BlockStatement" ? $(L.node.body.body, z)?.value : h(L.node.body, z);
      }
      if (!(L instanceof gn))
        return l("call target");
      let U = L.path;
      if (U === "require")
        return N.length !== 1 || N[0] !== "@jscad/modeling" ? l("require outside @jscad/modeling") : new gn("");
      if (/^transforms\.(mirror|scale)[XYZ]$/.test(U)) {
        const z = "XYZ".indexOf(U.at(-1));
        if (U.startsWith("transforms.mirror")) {
          const me = F();
          me.normal = [0, 0, 0].map((ye, pe) => pe === z ? 1 : 0), N = [me, ...N], U = "transforms.mirror";
        } else {
          const me = I(N[0]);
          if (me <= 0)
            return l("axis scale requires a positive factor");
          N = [[1, 1, 1].map((ye, pe) => pe === z ? me : 1), ...N.slice(1)], U = "transforms.scale";
        }
      }
      if (U.startsWith("transforms.")) {
        const z = [], me = (ye, pe = 0) => {
          pe > 32 && c(p("JSCAD array nesting limit exceeded"), void 0, "resource-limit"), Array.isArray(ye) ? ye.forEach((xe) => me(xe, pe + 1)) : (z.push(ye), A(z));
        };
        N.slice(1).forEach((ye) => me(ye)), N = [N[0], ...z];
      }
      if (U.startsWith("Math.")) {
        const me = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot }[U.slice(5)];
        return me ? I(me(...N.map(I))) : l(U);
      }
      if (U === "utils.degToRad")
        return I(N[0]) * Math.PI / 180;
      if (U === "utils.radToDeg")
        return I(N[0]) * 180 / Math.PI;
      if (L.receiver) {
        const z = L.receiver;
        switch (U) {
          case "array.push":
            return A([...z, ...N]), z.push(...N), z.length;
          case "array.concat":
            return A(z.concat(...N.map((me) => Array.isArray(me) ? me : [me])));
          case "array.slice":
            return z.slice(N[0] === void 0 ? 0 : I(N[0]), N[1] === void 0 ? void 0 : I(N[1]));
          case "array.map":
            return A(z.map((me, ye) => D(N[0], [me, ye, z])));
        }
        return l(U);
      }
      if (U.startsWith("maths.vec2.")) {
        const z = U.slice(11);
        if (z === "create")
          return [0, 0];
        const me = R(N[0]);
        if (me.length !== 2)
          return l(U);
        let ye;
        if (z === "fromAngleRadians") {
          const pe = I(N[1]);
          ye = [Math.cos(pe), Math.sin(pe)];
        } else if (z === "normal") {
          const pe = B(N[1], 2);
          ye = [-pe[1], pe[0]];
        } else if (z === "scale") {
          const pe = B(N[1], 2), xe = I(N[2]);
          ye = pe.map((Ie) => Ie * xe);
        } else
          return l(U);
        return me[0] = I(ye[0]), me[1] = I(ye[1]), me;
      }
      if (["primitives.rectangle", "primitives.circle", "primitives.ellipse"].includes(U)) {
        const z = N[0] === void 0 ? F() : N[0];
        if (!_(z) || N.length > 1)
          return l(`${U} arguments`);
        const me = U === "primitives.rectangle", ye = me ? ["size", "center"] : ["radius", "center", "segments"];
        for (const ke of Object.keys(z))
          if (!ye.includes(ke))
            return l(`${U}.${ke}`);
        const pe = B(z.center ?? [0, 0], 2), xe = me ? B(z.size ?? [2, 2], 2) : U === "primitives.circle" ? [I(z.radius ?? 1), I(z.radius ?? 1)] : B(z.radius ?? [1, 1], 2);
        if (xe.some((ke) => ke <= 0) && c(p("Expected positive JSCAD profile dimensions")), me) {
          const [ke, Ne] = xe.map((Fe) => Fe / 2);
          return new tn([[-ke, -Ne], [ke, -Ne], [ke, Ne], [-ke, Ne]].map((Fe) => Fe.map((Je, He) => I(Je + pe[He]))));
        }
        const Ie = I(z.segments ?? 32);
        return (!Number.isInteger(Ie) || Ie < 3 || Ie > 256) && c(p("JSCAD profile segments must be an integer from 3 to 256")), new tn(Array.from({ length: Ie }, (ke, Ne) => {
          const Fe = 2 * Math.PI * Ne / Ie;
          return [I(pe[0] + xe[0] * Math.cos(Fe)), I(pe[1] + xe[1] * Math.sin(Fe))];
        }));
      }
      if (U.startsWith("transforms.") && N.slice(1).some((z) => z instanceof tn)) {
        const z = N.slice(1);
        if (!z.length || !z.every((ke) => ke instanceof tn))
          return l(`${U} mixed profiles/solids`);
        if (U === "transforms.transform") {
          const ke = R(N[0]).map(I);
          if (ke.length !== 16 || [ke[2], ke[6], ke[14]].some((Fe) => Fe !== 0) || ke[3] !== 0 || ke[7] !== 0 || ke[11] !== 0 || ke[15] !== 1)
            return l("profile affine matrix");
          const Ne = z.map((Fe) => Q(`affine2d(${[ke[0], ke[4], ke[12], ke[1], ke[5], ke[13]].join(",")}, ${Fe.source})`));
          return Ne.length === 1 ? Ne[0] : Ne;
        }
        if (U === "transforms.mirror") {
          const ke = N[0];
          if (!_(ke) || Object.keys(ke).some((wt) => !["normal", "origin"].includes(wt)))
            return l(U + " options");
          const Ne = B(ke.normal ?? [0, 0, 1]), Fe = B(ke.origin ?? [0, 0, 0]);
          if (Fe[2] !== 0 || Ne[2] !== 0 && (Ne[0] !== 0 || Ne[1] !== 0))
            return l("profile mirror outside XY plane");
          if (Ne[2] !== 0)
            return N.length === 2 ? N[1] : N.slice(1);
          const [Je, He] = Ne, _e = Je * Je + He * He;
          _e || c(p("Transform axis must be nonzero"));
          const Ye = [1 - 2 * Je * Je / _e, -2 * Je * He / _e, 0, -2 * Je * He / _e, 1 - 2 * He * He / _e, 0];
          Ye[2] = Fe[0] - Ye[0] * Fe[0] - Ye[1] * Fe[1], Ye[5] = Fe[1] - Ye[3] * Fe[0] - Ye[4] * Fe[1];
          const Mt = z.map((wt) => Q(`affine2d(${Ye.join(",")}, ${wt.source})`));
          return Mt.length === 1 ? Mt[0] : Mt;
        }
        const me = U.slice(11);
        let ye = [0, 0], pe = [1, 1], xe = 0;
        if (me === "translate") {
          const ke = R(N[0]);
          ke.length === 3 && I(ke[2]) === 0 ? ye = B(ke.slice(0, 2), 2) : ye = B(ke, 2);
        } else if (me === "translateX" || me === "translateY")
          ye[me === "translateX" ? 0 : 1] = I(N[0]);
        else if (me === "scale") {
          const ke = R(N[0]);
          if (ke.length > 3)
            return l("scale factor vector");
          if (pe = B([...ke, ...Array(3 - ke.length).fill(1)]).slice(0, 2), pe.some((Ne) => Ne === 0))
            return new tn([]);
        } else if (me === "rotateZ")
          xe = I(N[0]);
        else if (me === "rotate") {
          const ke = B(N[0]);
          if (ke[0] !== 0 || ke[1] !== 0)
            return l("profile rotation outside XY plane");
          xe = ke[2];
        } else
          return l(U);
        const Ie = z.map((ke) => Q(`move2d(${ye.join(", ")}, rotate2d(${xe * 180 / Math.PI}, scale2d(${pe.join(", ")}, ${ke.source})))`));
        return Ie.length === 1 ? Ie[0] : Ie;
      }
      if (U === "geometries.geom3.create")
        return N.length ? l("geom3.create with polygons") : j("empty()");
      if (U === "primitives.polyhedron") {
        const z = N[0];
        if (!_(z) || Object.keys(z).some((xe) => !["points", "faces", "orientation"].includes(xe)) || N.length !== 1)
          return l("polyhedron options");
        const me = R(z.points).map((xe) => B(xe)), ye = R(z.faces).map((xe) => R(xe).map(I)), pe = z.orientation ?? "outward";
        return ["outward", "inward"].includes(pe) ? j(`polyhedron([${me.map((xe) => "[" + xe.join(",") + "]").join(",")}],[${ye.map((xe) => "[" + (pe === "inward" ? [...xe].reverse() : xe).join(",") + "]").join(",")}])`) : l("polyhedron orientation");
      }
      if (U === "primitives.polygon") {
        const z = N[0];
        return !_(z) || Object.keys(z).some((me) => !["points", "closed"].includes(me)) || z.closed === !1 ? l("primitives.polygon options") : new tn(R(z.points).map((me) => B(me, 2)));
      }
      if (["maths.mat4.create", "maths.mat4.fromTranslation", "maths.mat4.fromScaling"].includes(U)) {
        const z = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
        if (U === "maths.mat4.create")
          return N.length ? l(U) : z;
        const me = R(N[0]), ye = B(N[1]);
        if (me.length !== 16 || N.length !== 2)
          return l(U);
        if (U === "maths.mat4.fromTranslation")
          for (let pe = 0; pe < 3; pe++)
            z[12 + pe] = ye[pe];
        else
          for (let pe = 0; pe < 3; pe++)
            z[pe * 5] = ye[pe];
        return z.forEach((pe, xe) => me[xe] = pe), me;
      }
      if (U === "extrusions.slice.transform") {
        const z = R(N[0]).map(I), me = N[1];
        return N.length !== 2 || !(me instanceof Hr) || z.length !== 16 || z[3] !== 0 || z[7] !== 0 || z[11] !== 0 || z[15] !== 1 ? l("slice affine matrix") : new Hr(me.points.map((ye) => [0, 1, 2].map((pe) => I(z[pe] * ye[0] + z[4 + pe] * ye[1] + z[8 + pe] * ye[2] + z[12 + pe]))));
      }
      if (U === "extrusions.slice.fromPoints") {
        if (N.length !== 1)
          return l(U);
        const z = R(N[0]).map((me) => {
          const ye = R(me);
          return ye.length === 2 ? [...B(ye, 2), 0] : B(ye);
        });
        return z.length < 3 && c(p("Loft needs matching planar XY sections ordered along Z")), new Hr(z);
      }
      if (U === "extrusions.extrudeFromSlices") {
        const z = N[0];
        if (!_(z) || N.length !== 2 || Object.keys(z).some((xe) => !["numberOfSlices", "callback", "capStart", "capEnd", "close", "repair"].includes(xe)) || !(z.callback instanceof Ln))
          return l("extrudeFromSlices options/callback");
        if (z.capStart !== void 0 && z.capStart !== !0 || z.capEnd !== void 0 && z.capEnd !== !0 || z.close !== void 0 && z.close !== !1 || z.repair !== void 0 && typeof z.repair != "boolean")
          return l("uncapped or closed slice loft");
        const me = I(z.numberOfSlices ?? 2);
        (!Number.isInteger(me) || me < 2) && c(p("Loft needs matching planar XY sections ordered along Z")), me > 128 && c(p("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        const ye = [];
        let pe = 0;
        for (let xe = 0; xe < me; xe++) {
          const Ie = D(z.callback, [xe / (me - 1), xe, N[1]]);
          if (Ie === null) {
            if (xe === 0 || xe === me - 1)
              return l("skipped loft end cap");
            continue;
          }
          if (!(Ie instanceof Hr))
            return l("extrudeFromSlices callback must return a slice or null");
          ye.push(Ie.points), pe += Ie.points.length, pe > 4096 && c(p("Loft exceeds the section or vertex budget"), void 0, "resource-limit");
        }
        if (ye.length >= 2) {
          const xe = ye[0], Ie = xe[0];
          if (xe.reduce((Ne, Fe, Je) => {
            const He = xe[(Je + 1) % xe.length];
            return Ne + (Fe[0] - Ie[0]) * (He[1] - Ie[1]) - (He[0] - Ie[0]) * (Fe[1] - Ie[1]);
          }, 0) * (ye.at(-1)[0][2] - Ie[2]) < 0)
            return l("inside-out slice loft");
        }
        return j(`loft([${ye.map((xe) => "[" + xe.map((Ie) => "[" + Ie.join(",") + "]").join(",") + "]").join(",")}])`);
      }
      if (U === "extrusions.extrudeLinear") {
        const z = N[0], me = N[1];
        return !_(z) || !(me instanceof tn) || Object.keys(z).some((ye) => !["height", "twistAngle", "twistSteps"].includes(ye)) || N.length !== 2 ? l("extrusions.extrudeLinear options/profile") : (I(z.twistAngle ?? 0) !== 0 && (a = !0), j(`extrudeProfile(${I(z.height ?? 1)}, ${me.source}, ${I(z.twistAngle ?? 0) * 180 / Math.PI}, ${I(z.twistSteps ?? 1)})`));
      }
      if (U === "extrusions.extrudeRotate") {
        const z = N[0], me = N[1];
        if (!_(z) || !(me instanceof tn) || Object.keys(z).some((xe) => !["angle", "startAngle", "segments", "overflow"].includes(xe)) || N.length !== 2 || z.overflow !== void 0 && z.overflow !== "cap")
          return l("extrusions.extrudeRotate options/profile");
        a = !0;
        const ye = I(z.angle ?? 2 * Math.PI), pe = I(z.startAngle ?? 0);
        return ye <= 0 || ye > 2 * Math.PI || pe < 0 || pe + ye > 2 * Math.PI + 1e-10 ? l("extrudeRotate angle interval") : j(`rotate([0,0,${pe * 180 / Math.PI}], revolve(${me.source}, ${ye * 180 / Math.PI}, ${I(z.segments ?? 12)}))`);
      }
      if (U === "geometries.geom2.create")
        return N.length ? l("geom2.create with sides") : Q("union2d()");
      if (["hulls.hull", "hulls.hullChain", "booleans.union", "booleans.subtract", "booleans.intersect"].includes(U)) {
        const z = [], me = (ye) => {
          Array.isArray(ye) ? ye.forEach(me) : z.push(ye);
        };
        if (N.forEach(me), z.some((ye) => ye instanceof tn)) {
          if (!z.every((xe) => xe instanceof tn))
            return l("mixed 2D profiles and 3D solids");
          const ye = z, pe = U === "hulls.hull" ? "hull2d" : U === "booleans.subtract" ? "subtract2d" : U === "booleans.intersect" ? "intersect2d" : "union2d";
          return U === "hulls.hullChain" ? ye.length < 2 ? l("hullChain needs two profiles") : Q(`union2d(${ye.slice(1).map((xe, Ie) => `hull2d(${ye[Ie].source},${xe.source})`).join(",")})`) : Q(`${pe}(${ye.map((xe) => xe.source).join(",")})`);
        }
        if (U === "hulls.hullChain") {
          const ye = X(N);
          return ye.length < 2 ? l("hullChain needs two solids") : G("union", ye.slice(1).map((pe, xe) => G("hull", [ye[xe], pe])));
        }
      }
      if (U === "hulls.hull")
        return G("hull", X(N));
      const Me = { "booleans.union": "union", "booleans.subtract": "subtract", "booleans.intersect": "intersect" };
      if (Me[U])
        return G(Me[U], X(N));
      if (U === "colors.colorize") {
        i = !0;
        const z = B(N[0], Array.isArray(N[0]) ? N[0].length : 3);
        if (z.length < 3 || z.length > 4 || z.some((pe) => pe < 0 || pe > 1) || z.length === 4 && z[3] !== 1)
          return l("colorize alpha/color");
        const me = "#" + z.slice(0, 3).map((pe) => Math.round(pe * 255).toString(16).padStart(2, "0")).join(""), ye = X(N.slice(1)).map((pe) => j(pe.source, me));
        return ye.length === 1 ? ye[0] : ye;
      }
      if (U === "primitives.torus") {
        const z = N[0] === void 0 ? F() : N[0];
        if (!_(z) || N.length > 1 || Object.keys(z).some((pe) => !["innerRadius", "outerRadius", "innerSegments", "outerSegments", "innerRotation", "outerRotation", "startAngle"].includes(pe)))
          return l("torus options");
        const me = I(z.outerRotation ?? 2 * Math.PI), ye = I(z.startAngle ?? 0);
        return me <= 0 || me > 2 * Math.PI || ye < 0 || ye >= 2 * Math.PI ? l("torus angle interval") : j(`torus(${I(z.outerRadius ?? 4)},${I(z.innerRadius ?? 1)},${I(z.innerSegments ?? 32)},${I(z.outerSegments ?? 32)},${I(z.innerRotation ?? 0) * 180 / Math.PI},${me * 180 / Math.PI},${ye * 180 / Math.PI})`);
      }
      if (U === "primitives.ellipsoid" || U === "primitives.roundedCylinder") {
        const z = N[0] === void 0 ? F() : N[0], me = U === "primitives.ellipsoid";
        if (!_(z) || N.length > 1 || Object.keys(z).some((pe) => !(me ? ["radius", "center", "segments"] : ["radius", "height", "roundRadius", "center", "segments"]).includes(pe)))
          return l(U + " options");
        let ye = me ? `ellipsoid(${B(z.radius ?? [1, 1, 1]).join(",")},${I(z.segments ?? 32)})` : `roundedCylinder(${I(z.radius ?? 1)},${I(z.height ?? 2)},${I(z.roundRadius ?? 0.2)},${I(z.segments ?? 32)})`;
        return !me && z.roundRadius === 0 && (ye = `cylinder(${I(z.radius ?? 1)},${I(z.height ?? 2)},32)`), z.center !== void 0 && (ye = `move([${B(z.center).join(",")}],${ye})`), j(ye);
      }
      if (U.startsWith("primitives.")) {
        const z = N[0] === void 0 ? F() : N[0];
        if (!_(z) || N.length > 1)
          return l(`${U} arguments`);
        const me = U.slice(11), ye = me === "cuboid" ? ["size", "center"] : me === "cube" ? ["size", "center"] : me === "cylinder" ? ["radius", "height", "segments", "center"] : me === "sphere" ? ["radius", "segments", "center"] : me === "cylinderElliptic" ? ["startRadius", "endRadius", "height", "segments", "center", "startAngle", "endAngle"] : [];
        if (!ye.length)
          return l(U);
        for (const Ie of Object.keys(z))
          if (!ye.includes(Ie))
            return l(`${U}.${Ie}`);
        const pe = I(z.segments ?? 32);
        let xe;
        if (me === "cube") {
          const Ie = I(z.size ?? 2);
          xe = `box(${Ie}, ${Ie}, ${Ie})`;
        } else if (me === "cuboid")
          xe = `box(${B(z.size ?? [2, 2, 2]).join(", ")})`;
        else if (me === "cylinderElliptic") {
          const Ie = B(z.startRadius ?? [1, 1], 2), ke = B(z.endRadius ?? [1, 1], 2), Ne = z.startAngle !== void 0 || z.endAngle !== void 0;
          if ([Ie, ke].some((Fe) => Fe.some((Je) => Je === 0) && Fe.some((Je) => Je > 0)))
            return l("cylinderElliptic line end");
          if (Ne || Ie[0] !== Ie[1] || ke[0] !== ke[1]) {
            if (!Number.isInteger(pe))
              return l("fractional elliptic tessellation");
            const Fe = I(z.startAngle ?? 0), Je = I(z.endAngle ?? 2 * Math.PI);
            if (Fe < 0 || Je < 0)
              return l(p("Negative elliptical angles are not supported"));
            const He = 2 * Math.PI;
            let _e = Je % He - Fe % He;
            _e <= 0 && (_e += He);
            const Ye = Math.floor(pe * _e / He);
            if (Ye < 1)
              return l(p("Elliptical sector needs at least one angular segment"));
            xe = `ellipticFrustum(${Ie.join(",")},${ke.join(",")},${I(z.height ?? 2)},${pe}${Ne ? `,${Fe * 180 / Math.PI},${(_e === He ? Fe : Je) * 180 / Math.PI},${Ye}` : ""})`;
          } else
            xe = `frustum(${Ie[0]},${ke[0]},${I(z.height ?? 2)},${pe})`;
        } else me === "cylinder" ? xe = `cylinder(${I(z.radius ?? 1)}, ${I(z.height ?? 2)}, ${pe})` : xe = `sphere(${I(z.radius ?? 1)}, ${pe})`;
        return z.center !== void 0 && (xe = `move([${B(z.center).join(", ")}], ${xe})`), j(xe);
      }
      if (U === "transforms.transform") {
        const z = R(N[0]).map(I);
        if (z.length !== 16 || z[3] !== 0 || z[7] !== 0 || z[11] !== 0 || z[15] !== 1)
          return l("affine matrix");
        const me = [z[0], z[4], z[8], z[12], z[1], z[5], z[9], z[13], z[2], z[6], z[10], z[14]], ye = X(N.slice(1)).map((pe) => j(`affine([${me.join(",")}],${pe.source})`, pe.color));
        return ye.length === 1 ? ye[0] : ye;
      }
      if (U === "transforms.mirror") {
        const z = N[0];
        if (!_(z) || Object.keys(z).some((xe) => !["normal", "origin"].includes(xe)))
          return l(U + " options");
        const me = B(z.normal ?? [0, 0, 1]), ye = B(z.origin ?? [0, 0, 0]), pe = X(N.slice(1)).map((xe) => j(`move([${ye.join(",")}],mirror([${me.join(",")}],move([${ye.map((Ie) => -Ie).join(",")}],${xe.source})))`, xe.color));
        return pe.length === 1 ? pe[0] : pe;
      }
      if (U.startsWith("transforms.")) {
        const z = U.slice(11), me = z.startsWith("translate") ? "move" : z.startsWith("rotate") ? "rotate" : z === "scale" ? "scale" : void 0;
        if (!me)
          return l(U);
        let ye;
        if (z === "scale") {
          const xe = R(N[0]);
          if (xe.length > 3)
            return l("scale factor vector");
          ye = B([...xe, ...Array(3 - xe.length).fill(1)]);
        } else if (["translate", "rotate"].includes(z))
          ye = B(N[0]);
        else if (/^(translate|rotate)[XYZ]$/.test(z))
          ye = [0, 0, 0], ye["XYZ".indexOf(z.at(-1))] = I(N[0]);
        else
          return l(U);
        me === "rotate" && (ye = ye.map((xe) => xe * 180 / Math.PI));
        const pe = X(N.slice(1)).map((xe) => j(`${me}([${ye.join(", ")}], ${xe.source})`, xe.color));
        return pe.length === 1 ? pe[0] : pe;
      }
      return l(U);
    } finally {
      r--;
    }
  }
  $(x.body, q);
  const W = g(n.entryPoint ?? "main"), V = K.exports, ee = V instanceof Ln && W === "main" ? V : _(V) ? V[W] : void 0;
  ee instanceof Ln || c(p`JSCAD file must export the function “${W}”`);
  const Y = F(), se = {}, ne = /* @__PURE__ */ new Map();
  if (_(V) && V.getParameterDefinitions) {
    const L = R(D(V.getParameterDefinitions, []));
    for (const N of L)
      (!_(N) || typeof N.name != "string") && c(p("Invalid JSCAD parameter definition")), N.type !== "group" && (g(N.name), ["number", "boolean", "string"].includes(typeof N.initial) || c(p("JSCAD parameter needs a scalar initial value")), Object.hasOwn(Y, N.name) && c(p("Duplicate JSCAD parameter definition")), ne.set(N.name, N), Y[N.name] = N.initial, se[N.name] = N.initial);
  }
  for (const [L, N] of Object.entries(t)) {
    Object.hasOwn(Y, L) || c(p`Unknown JSCAD parameter “${L}”`);
    let U = N;
    typeof Y[L] == "number" && typeof N == "string" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(N.trim()) && (U = Number(N)), typeof Y[L] == "boolean" && typeof N == "string" && ["true", "false"].includes(N.trim()) && (U = N.trim() === "true"), typeof U != typeof Y[L] && c(p`Invalid JSCAD parameter “${L}”`), typeof U == "number" && I(U), Y[L] = U, se[L] = U;
  }
  for (const [L, N] of ne) {
    const U = Y[L];
    typeof U == "number" && (N.type === "int" && !Number.isInteger(U) || typeof N.min == "number" && U < N.min || typeof N.max == "number" && U > N.max) && c(p`JSCAD parameter “${L}” is outside its declared range`), Array.isArray(N.values) && !N.values.includes(U) && c(p`Invalid JSCAD parameter “${L}”`);
  }
  const H = n.arguments ? [...n.arguments] : [Y];
  if (n.arguments) {
    H.length > 64 && c(p("JSCAD argument limit exceeded"));
    for (const L of H)
      typeof L == "number" ? I(L) : (typeof L != "string" && typeof L != "boolean" || typeof L == "string" && L.length > 1024) && c(p("Invalid JSCAD entry argument"));
  }
  const re = X([D(ee, H)]);
  re.length || c(p("JSCAD construction returned no solids"));
  const ge = [p("JSCAD conversion is an evaluated snapshot; keep the original source for parametric edits.")];
  a && ge.push(p("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.")), re.length > 1 && ge.push(p("Multiple JSCAD outputs are combined into one rigid body in the code editor.")), i && ge.push(p("Only whole-output JSCAD colours are retained in conversion metadata; face colours are not converted."));
  const De = ge.map((L, N) => ({ id: N === 0 ? "jscad.parameters.snapshot" : L === p("Curved and twisted extrusion meshes use native tessellation; coarse slice counts can differ from JSCAD.") ? "jscad.extrusion.tessellation" : L === p("Multiple JSCAD outputs are combined into one rigid body in the code editor.") ? "jscad.outputs.combined" : "jscad.appearance.face-colours", message: L })), Ke = (L) => {
    const N = { version: 1, language: "brickwright-cad-script", parameters: {}, source: `// Converted JSCAD snapshot. Units: millimetres; rotations converted to degrees.
${De.map((U) => "// Import notice: " + JSON.stringify(U)).join(`
`)}
return ${L.source.replace(/,\s*(?=(?:box|cylinder|sphere|move|rotate|scale|union|subtract|intersect)\()/g, `,
  `)};
` };
    try {
      hn(N);
    } catch (U) {
      c(p`Converted JSCAD construction: ${U instanceof ur ? U.detail : U instanceof Error ? U.message : String(U)}`, ee.node);
    }
    return N;
  };
  return { program: Ke(G("union", re)), outputs: re.map((L) => ({ program: Ke(L), ...L.color ? { color: L.color } : {} })), warnings: ge, notices: De, parameters: se, evaluatedSnapshot: !0 };
}
const Tr = 60, yf = /* @__PURE__ */ new Set([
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
function bf(e) {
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
    return ar(i, a);
  }
  const s = o();
  if (typeof s == "string")
    throw new SyntaxError("Expected a CAD Script call");
  return s;
}
const ar = (e, t) => ({ name: e, args: t, text: `${e}(${t.map((n) => typeof n == "string" ? n : n.text).join(", ")})` });
function ho(e) {
  const t = e.args.map((n) => typeof n == "string" ? n : ho(n));
  if (e.name === "union" && t.length > Tr)
    return ho(ar("union", na(t).map((n) => n.length === 1 ? n[0] : ar("union", n))));
  if (e.name === "subtract" && t.length > Tr) {
    const [n, ...o] = t;
    return ar("subtract", [n, ...na(o).map((r) => r.length === 1 ? r[0] : ho(ar("union", r)))]);
  }
  return ar(e.name, t);
}
const na = (e) => Array.from({ length: Math.ceil(e.length / Tr) }, (t, n) => e.slice(n * Tr, (n + 1) * Tr));
function wf(e) {
  const t = ho(bf(e)), n = /* @__PURE__ */ new Map(), o = (l) => {
    const b = (n.get(l.text) ?? 0) + 1;
    if (n.set(l.text, b), b === 1)
      for (const x of l.args)
        typeof x != "string" && o(x);
  };
  o(t);
  const r = /* @__PURE__ */ new Map(), s = [], i = co.statements - 1, a = (l) => {
    const b = r.get(l.text);
    if (b)
      return b;
    const x = `${l.name}(${l.args.map((S) => typeof S == "string" ? S : a(S)).join(", ")})`;
    if (l === t || n.get(l.text) < 2 || !yf.has(l.name) || x.length < 24 || s.length >= i)
      return x;
    const M = `part${r.size + 1}`;
    return r.set(l.text, M), s.push(`let ${M} = ${x};`), M;
  }, c = a(t);
  return [...s, `return ${c};`].join(`
`);
}
const Ss = 24, xf = 0.01, Mf = 64, zt = (e, t) => [e[0] - t[0], e[1] - t[1]], Gn = (e) => Math.hypot(e[0], e[1]), vn = (e) => {
  const t = Gn(e);
  return [e[0] / t, e[1] / t];
};
function Vs(e, t, n = Ss, o = xf, r = Mf) {
  const s = Math.abs(t), i = Math.ceil(n * s / Math.PI), a = e > o && s > 1e-9 ? Math.ceil(s / (2 * Math.acos(Math.max(-1, 1 - o / e)))) : 2, c = Math.max(2, Math.min(r, Math.max(i, a)));
  return c % 2 === 1 && c < r ? c + 1 : c;
}
function kc(e, t, n, o) {
  const r = Gn(zt(e, n)), s = Math.atan2(e[1] - n[1], e[0] - n[0]), i = Vs(r, o), a = zt(t, n), c = Math.sign(o);
  return { points: Array.from({ length: i }, (l, b) => b === i - 1 ? t : [n[0] + r * Math.cos(s + o * (b + 1) / i), n[1] + r * Math.sin(s + o * (b + 1) / i)]), tangent: vn([-a[1] * c, a[0] * c]) };
}
function qs(e, t, n) {
  const o = zt(t, e), r = Gn(o), s = vn(o);
  if (Math.abs(n) < 1e-12)
    return { points: [t], tangent: s };
  const i = Math.abs(n), a = (r * r / 4 + i * i) / (2 * i), c = [-s[1], s[0]], l = Math.sign(n), b = [(e[0] + t[0]) / 2, (e[1] + t[1]) / 2], x = [b[0] + c[0] * l * (i - a), b[1] + c[1] * l * (i - a)];
  return kc(e, t, x, -l * 4 * Math.atan(2 * i / r));
}
const $f = (e, t, n) => qs(e, t, -n * Gn(zt(t, e)) / 2);
function kf(e, t, n) {
  const o = Gn(zt(t, e)) / 2, r = Math.abs(n);
  if (!(o < 1e-9 || r < o - 1e-9))
    return qs(e, t, Math.sign(n) * (r - Math.sqrt(Math.max(0, r * r - o * o))));
}
function vf(e, t, n) {
  const o = vn(n), r = zt(t, e), s = [-o[1], o[0]], i = s[0] * r[0] + s[1] * r[1], a = o[0] * r[0] + o[1] * r[1];
  if (Math.abs(i) < 1e-9 * Math.max(1, Gn(r)) && a > 0)
    return { points: [t], tangent: o };
  const c = (r[0] * r[0] + r[1] * r[1]) / (2 * i), l = [e[0] + s[0] * c, e[1] + s[1] * c];
  return kc(e, t, l, 2 * Math.atan2(i, a));
}
function Sf(e) {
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
function Af(e, t, n, o, r, s) {
  const i = r * Math.PI / 180, a = Math.cos(i), c = Math.sin(i);
  return Array.from({ length: s }, (l, b) => {
    const x = 2 * Math.PI * b / s, M = n * Math.cos(x), S = o * Math.sin(x);
    return [e + M * a - S * c, t + M * c + S * a];
  });
}
function Ef(e, t, n, o, r, s, i) {
  const a = r * Math.PI / 180, c = Math.cos(a), l = Math.sin(a), b = (e[0] - t[0]) / 2, x = (e[1] - t[1]) / 2, M = c * b + l * x, S = -l * b + c * x, g = Math.max(1, Math.sqrt(M * M / (n * n) + S * S / (o * o)));
  n *= g, o *= g;
  const F = Math.sqrt(Math.max(0, (n * n * o * o - n * n * S * S - o * o * M * M) / (n * n * S * S + o * o * M * M))) * (s === !i ? -1 : 1), _ = F * n * S / o, I = -F * o * M / n, R = [c * _ - l * I + (e[0] + t[0]) / 2, l * _ + c * I + (e[1] + t[1]) / 2], B = Math.atan2((S - I) / o, (M - _) / n), A = Math.atan2((-S - I) / o, (-M - _) / n);
  let j = A - B;
  i && j > 0 && (j -= 2 * Math.PI), !i && j < 0 && (j += 2 * Math.PI);
  const X = (oe) => [R[0] + n * Math.cos(oe) * c - o * Math.sin(oe) * l, R[1] + n * Math.cos(oe) * l + o * Math.sin(oe) * c], Q = Vs(Math.max(n, o), j), G = Math.sign(j), q = -n * Math.sin(A) * G, K = o * Math.cos(A) * G;
  return { points: Array.from({ length: Q }, (oe, ce) => ce === Q - 1 ? t : X(B + j * (ce + 1) / Q)), tangent: vn([q * c - K * l, q * l + K * c]) };
}
function Cf(e, t, n, o, r) {
  const s = r * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = n / 2, l = [];
  for (const [b, x] of [[o / 2, -Math.PI / 2], [-o / 2, Math.PI / 2]])
    for (let M = 0; M <= Ss; M++) {
      const S = x + Math.PI * M / Ss, g = b + c * Math.cos(S), F = c * Math.sin(S);
      l.push([e + g * i - F * a, t + g * a + F * i]);
    }
  return l;
}
const If = (e) => e.reduce((t, n, o) => {
  const r = e[(o + 1) % e.length];
  return t + n[0] * r[1] - r[0] * n[1];
}, 0) / 2;
function jf(e, t) {
  const n = Math.sign(If(e)), o = e.length, r = e.map((s, i) => {
    const a = vn(zt(s, e[(i + o - 1) % o])), c = vn(zt(e[(i + 1) % o], s)), l = [-a[1] * n, a[0] * n], b = [-c[1] * n, c[0] * n], x = 1 + l[0] * b[0] + l[1] * b[1];
    return x < 1e-6 ? [NaN, NaN] : [s[0] + t * (l[0] + b[0]) / x, s[1] + t * (l[1] + b[1]) / x];
  });
  for (let s = 0; s < o; s++) {
    const i = zt(e[(s + 1) % o], e[s]), a = zt(r[(s + 1) % o], r[s]);
    if (!(i[0] * a[0] + i[1] * a[1] > 1e-9))
      return;
  }
  return r;
}
function Of(e, t) {
  const n = t / 2, o = [], r = [];
  for (let s = 0; s < e.length; s++) {
    const i = s ? vn(zt(e[s], e[s - 1])) : void 0, a = s + 1 < e.length ? vn(zt(e[s + 1], e[s])) : void 0, c = i ?? a, l = a ?? i, b = 1 + c[0] * l[0] + c[1] * l[1];
    if (b < 2 / 64)
      return;
    const x = [-(c[1] + l[1]) * n / b, (c[0] + l[0]) * n / b];
    o.push([e[s][0] + x[0], e[s][1] + x[1]]), r.unshift([e[s][0] - x[0], e[s][1] - x[1]]);
  }
  return [...o, ...r];
}
const _r = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], vc = (e, t, n = 1) => [e[0] + n * t[0], e[1] + n * t[1], e[2] + n * t[2]], ra = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], As = (e) => Math.hypot(e[0], e[1], e[2]), Sc = (e) => {
  const t = As(e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
}, Df = (e, t) => e.map((n) => _r(n, t) + n[3]), Nf = (e, t) => e.map((n) => _r(n, t)), cn = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : Number(e.toFixed(6));
  return String(Object.is(t, -0) ? 0 : t);
};
function Tf(e, t) {
  const n = [0, 1, 2].map((l) => t.map((b) => b[l])), o = As(n[0]), r = 1e-9 * Math.max(1, o * o);
  if (n.some((l) => Math.abs(As(l) - o) > r) || Math.abs(_r(n[0], n[1])) + Math.abs(_r(n[0], n[2])) + Math.abs(_r(n[1], n[2])) > r)
    return;
  const s = e.patch, i = (l) => Df(t, l), a = (l) => Sc(Nf(t, l)), c = s.kind === "segment" ? { kind: s.kind, a: i(s.a), b: i(s.b) } : s.kind === "circle" ? { kind: s.kind, center: i(s.center), axis: a(s.axis), radius: s.radius * o } : s.kind === "disc" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal), radius: s.radius * o } : s.kind === "plane" ? { kind: s.kind, origin: i(s.origin), normal: a(s.normal) } : s.kind === "prism" ? { ...s, origin: i(s.origin), x: a(s.x), y: a(s.y), axis: a(s.axis), from: s.from * o, to: s.to * o, outlines: s.outlines.map((l) => l.map((b) => b.map((x) => x * o))) } : { ...s, origin: i(s.origin), axis: a(s.axis), radius: s.radius * o, from: s.from * o, to: s.to * o };
  return { ...e, patch: c };
}
function _f(e, t, n) {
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
function Pf({ diameter: e, counterbore: t, countersink: n, tip: o }, r, s, i) {
  const a = (l, b, x) => `move([0, 0, ${cn((b + x) / 2)}], cylinder(${cn(l)}, ${cn(b - x)}))`, c = [a(e / 2, s, -r - i)];
  if (t && c.push(a(t.diameter / 2, s, -t.depth)), n) {
    const { diameter: b, slope: x } = n, M = (b - e) / 2 / x + 0.01;
    c.push(`move([0, 0, ${cn(0.01 - M / 2)}], frustum(${cn(e / 2)}, ${cn(b / 2 + 0.01 * x)}, ${cn(M)}))`);
  }
  return o !== void 0 && c.push(`move([0, 0, ${cn(-r - o / 2)}], frustum(0, ${cn(e / 2)}, ${cn(o)}))`), c;
}
function Rf(e, t, n, o, r, s) {
  const i = e.diameter / 2, a = (M) => vc(n, o, M), c = (M, S) => ({ owners: t, slot: M, patch: S }), l = (M, S, g) => c(M, { kind: "circle", center: a(S), axis: o, radius: g }), b = e.countersink?.diameter ?? e.counterbore?.diameter ?? e.diameter, x = [
    // The far part of a through bore has another name in kernelCAD.
    c("wall", { kind: "cylinder", origin: n, axis: o, radius: i, from: 0, to: s ? 0.75 * r : r }),
    l("entry-rim", 0, b / 2)
  ];
  if (s ? x.push(l("exit-rim", r, i)) : e.tip !== void 0 ? x.push(c("floor", { kind: "cone", origin: n, axis: o, radius: i, from: r - 0.05, to: r + e.tip })) : x.push(c("floor", { kind: "disc", origin: a(r), normal: o, radius: i }), l("floor-rim", r, i)), e.counterbore) {
    const { diameter: M, depth: S } = e.counterbore;
    x.push(c("counterbore-wall", { kind: "cylinder", origin: n, axis: o, radius: M / 2, from: 0, to: S }), c("counterbore-floor", { kind: "disc", origin: a(S), normal: o, radius: M / 2 }));
  }
  return e.countersink && x.push(c("countersink-cone", { kind: "cone", origin: n, axis: o, radius: e.countersink.diameter / 2, from: 0, to: r })), x;
}
function Lf(e, t, n, o, r, s, i, a) {
  const c = Math.max(0, ...t.flat().map((l) => Math.hypot(l[0], l[1])));
  return [{ owners: e, slot: "wall", patch: { kind: "prism", origin: n, x: o, y: r, axis: s, from: 1e-3, to: i - 1e-3, outlines: t } }, ...a ? [] : [{ owners: e, slot: "floor", patch: { kind: "disc", origin: vc(n, s, i), normal: s, radius: c } }]];
}
function Ff(e) {
  const t = [0, 1, 2].find((o) => Math.abs(e[o]) > 0.999);
  if (t !== void 0)
    return t === 2 ? { u: [1, 0, 0], v: [0, 1, 0] } : t === 0 ? { u: [0, 1, 0], v: [0, 0, 1] } : { u: [1, 0, 0], v: [0, 0, 1] };
  const n = Sc(ra(Math.abs(e[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], e));
  return { u: n, v: ra(e, n) };
}
class It {
  constructor(t, n, o = !1) {
    Pe(this, "target");
    Pe(this, "ast");
    Pe(this, "lenient");
    this.target = t, this.ast = n, this.lenient = o;
  }
}
const oa = ["face", "edge", "vertex", "connector", "part", "solid"];
function Bf(e, t) {
  return t.length ? new It(e, { op: "entityFilter", query: t.length === 1 ? t[0].ast : { op: "intersection", queries: t.map((n) => n.ast) }, kind: e }) : new It(e, { op: "everything", kind: e });
}
function zf(e) {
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
const Fn = /\bkcadFeature_(\d+)\b/, Jo = (e) => `kcadFeature_${e}`;
function Es(e, t, n, o = /* @__PURE__ */ new Set()) {
  if (e.includes(t))
    return !0;
  for (const r of e.matchAll(/\bkcadFeature_(\d+)\b/g)) {
    const s = Number(r[1]);
    if (!o.has(s) && (o.add(s), n[s] && Es(n[s].source, t, n, o)))
      return !0;
  }
  return !1;
}
const Uf = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], Jf = (e, t) => e.map((n) => [0, 1, 2, 3].map((o) => n[0] * t[0][o] + n[1] * t[1][o] + n[2] * t[2][o] + (o === 3 ? n[3] : 0))), Ac = (e) => {
  const t = Math.hypot(...e);
  return t > 1e-12 ? e.map((n) => n / t) : [0, 0, 0];
};
function Vf(e) {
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
const kr = (e) => JSON.parse(e);
function qf(e, t) {
  const [n, o, r] = Ac(e), s = t * Math.PI / 180, i = Math.cos(s), a = Math.sin(s), c = 1 - i;
  return [[c * n * n + i, c * n * o - a * r, c * n * r + a * o, 0], [c * n * o + a * r, c * o * o + i, c * o * r - a * n, 0], [c * n * r - a * o, c * o * r + a * n, c * r * r + i, 0]];
}
function Kf(e, t) {
  switch (e) {
    case "move": {
      const n = kr(t[0]);
      return [[1, 0, 0, n[0]], [0, 1, 0, n[1]], [0, 0, 1, n[2]]];
    }
    case "axisRotate":
      return qf(kr(t[0]), Number(t[1]));
    case "scale": {
      const [n, o, r] = kr(t[0]);
      return [[n, 0, 0, 0], [0, o, 0, 0], [0, 0, r, 0]];
    }
    case "mirror": {
      const [n, o, r] = Ac(kr(t[0]));
      return [[1 - 2 * n * n, -2 * n * o, -2 * n * r, 0], [-2 * n * o, 1 - 2 * o * o, -2 * o * r, 0], [-2 * n * r, -2 * o * r, 1 - 2 * r * r, 0]];
    }
    case "affine": {
      const n = kr(t[0]);
      return [n.slice(0, 4), n.slice(4, 8), n.slice(8, 12)];
    }
    default:
      return;
  }
}
function Yf(e, t, n, o) {
  const r = [], s = /* @__PURE__ */ new Map();
  for (const c of t) {
    const l = s.get(c.origin);
    l ? l.push(...c.labels) : s.set(c.origin, [...c.labels]);
  }
  const i = (c, l, b) => {
    for (const x of c) {
      const M = Tf(x, b);
      M && r.push({ ...M, origin: l });
    }
  }, a = (c, l, b) => {
    const x = c.trim();
    if (b > 400 || r.length > 2e4)
      return;
    i(s.get(x) ?? [], x, l);
    const M = /^kcadFeature_(\d+)$/.exec(x);
    if (M) {
      const F = Number(M[1]);
      i(o[F] ?? [], x, l), n[F] && a(n[F].source, l, b + 1);
      return;
    }
    const S = Vf(x);
    if (!S)
      return;
    const g = Kf(S.name, S.args);
    if (g)
      a(S.args.at(-1), Jf(l, g), b + 1);
    else if (["union", "subtract", "intersect"].includes(S.name))
      for (const F of S.args)
        a(F, l, b + 1);
  };
  return a(e, Uf, 0), r;
}
const Nn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function Ec(e, t, n, o) {
  let r = t;
  for (; r < n - 1 && e[r + 1] <= o; )
    r++;
  const s = [1], i = [], a = [];
  for (let c = 1; c <= t; c++) {
    i[c] = o - e[r + 1 - c], a[c] = e[r + c] - o;
    let l = 0;
    for (let b = 0; b < c; b++) {
      const x = a[b + 1] + i[c - b], M = x ? s[b] / x : 0;
      s[b] = l + a[b + 1] * M, l = i[c - b] * M;
    }
    s[c] = l;
  }
  return { first: r - t, values: s };
}
function Gf(e, t) {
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
function Vo(e, t, n, o, r) {
  const s = e.length + (r ? 2 : 0), i = (b) => {
    const { first: x, values: M } = Ec(n, o, s, b), S = Array(s).fill(0);
    return M.forEach((g, F) => {
      S[x + F] = g;
    }), S;
  }, a = t.map(i), c = e.map((b) => [...b]);
  if (r) {
    const b = (S, g) => {
      const F = Array(s).fill(0);
      return F[S] = -1, F[g] = 1, F;
    }, x = n[o + 1] / o, M = (1 - n[n.length - o - 2]) / o;
    a.splice(1, 0, b(0, 1)), c.splice(1, 0, r[0].map((S) => S * x)), a.splice(a.length - 1, 0, b(s - 2, s - 1)), c.splice(c.length - 1, 0, r[1].map((S) => S * M));
  }
  const l = Gf(a, c);
  return l && { degree: o, knots: n, points: l };
}
function Wf(e, t, n) {
  const o = e.length, r = e.slice(1).map((l, b) => Nn(l, e[b])), s = r.reduce((l, b) => l + b, 0);
  if (o < 2 || r.some((l) => !(l > 1e-9)))
    return;
  const i = [0];
  for (const l of r)
    i.push(i[i.length - 1] + l / s);
  i[o - 1] = 1;
  const a = (l, b) => [...Array(l + 1).fill(0), ...b, ...Array(l + 1).fill(1)];
  if (t || n) {
    const l = Math.min(3, Math.max(1, o - 1)), b = (g, F, _) => {
      const I = g ?? [_[0] - F[0], _[1] - F[1]], R = Math.hypot(I[0], I[1]);
      return R > 1e-12 ? I.map((B) => B / R * Nn(F, _)) : void 0;
    }, x = b(t, e[0], e[1]), M = b(n, e[o - 2], e[o - 1]);
    if (!x || !M)
      return;
    const S = Array.from({ length: o - l + 1 }, (g, F) => i.slice(F, F + l).reduce((_, I) => _ + I, 0) / l);
    return Vo(e, i, a(l, S), l, [x, M]);
  }
  if (o === 2)
    return { degree: 1, knots: [0, 0, 1, 1], points: e };
  if (o === 3) {
    const l = i[1], b = (S) => {
      const g = [0, 1].map((_) => e[0][_] * (2 * S - l - 1) / l + e[1][_] * (2 * S - 1) / (l * (l - 1)) + e[2][_] * (2 * S - l) / (1 - l)), F = Math.hypot(g[0], g[1]);
      return F > 1e-12 ? g.map((_) => _ / F * s) : void 0;
    }, x = b(0), M = b(1);
    return x && M && Vo(e, i, a(3, [l]), 3, [x, M]);
  }
  const c = Array.from({ length: o - 4 }, (l, b) => {
    const x = (o - 1) * (b + 1) / (o - 3), M = Math.floor(x);
    return i[M] + (x - M) * ((i[M + 1] ?? 1) - i[M]);
  });
  return Vo(e, i, a(3, c), 3);
}
function Xf(e, t = 3, n, o) {
  const r = e.length;
  if (!Number.isInteger(t) || t < 1 || t > 25 || r < t + 1 || n && (n.length !== r || n.some((i) => !(i > 0))))
    return;
  const s = o ?? [...Array(t + 1).fill(0), ...Array.from({ length: r - t - 1 }, (i, a) => (a + 1) / (r - t)), ...Array(t + 1).fill(1)];
  if (!(s.length !== r + t + 1 || s.some((i, a) => !Number.isFinite(i) || a > 0 && i < s[a - 1]) || !(s[r] > s[t])))
    return { degree: t, knots: s, points: e, ...n ? { weights: n } : {} };
}
const Zf = (e, t, n, o) => ({ degree: 3, knots: [0, 0, 0, 0, 1, 1, 1, 1], points: [e, t, n, o] });
function eo({ degree: e, knots: t, points: n, weights: o }, r) {
  const { first: s, values: i } = Ec(t, e, n.length, r), a = n[0].map(() => 0);
  let c = 0;
  return i.forEach((l, b) => {
    const x = l * (o?.[s + b] ?? 1);
    c += x, n[s + b].forEach((M, S) => {
      a[S] += x * M;
    });
  }), a.map((l) => l / c);
}
function Hf(e, t = 64) {
  const { degree: n, knots: o, points: r } = e, s = o[n], i = o[r.length], a = eo(e, i), c = eo(e, s), l = r.reduce((F, _) => Math.max(F, Math.abs((_[0] - c[0]) * (a[1] - c[1]) - (_[1] - c[1]) * (a[0] - c[0])) / (Nn(c, a) || 1)), 0), b = r.reduce((F, _) => Math.max(F, Nn(_, c)), 0);
  if (n === 1 && r.length === 2 || Nn(c, a) > 1e-9 * b && l < 1e-9 * b)
    return [a];
  const x = [...new Set(o.slice(n, r.length + 1))], M = Math.max(3, Math.ceil(t / (x.length - 1))), S = [];
  for (let F = 1; F < x.length; F++)
    for (let _ = 1; _ <= M; _++)
      S.push(_ === M ? eo(e, x[F]) : eo(e, x[F - 1] + (x[F] - x[F - 1]) * _ / M));
  const g = [c, ...S];
  return S.map((F, _) => {
    if (_ === S.length - 1)
      return F;
    const I = g[_], R = S[_ + 1], B = Nn(I, F), A = Nn(F, R), j = Nn(I, R);
    if (!(B > 0 && A > 0 && j > 0))
      return F;
    const X = -(R[1] - I[1]) / j, Q = (R[0] - I[0]) / j, G = (F[0] - I[0]) * X + (F[1] - I[1]) * Q, q = G * (B * B - B * A + A * A) / (6 * B * A);
    return [F[0] + q * X, F[1] + q * Q];
  });
}
const Pr = 1e-7, sa = 0.1, Ct = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Bt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Ot = (e, t) => [e[0] * t, e[1] * t, e[2] * t], St = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Cc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], xo = (e) => Math.sqrt(St(e, e)), on = (e, t) => xo(Ct(e, t)), Ks = (e) => Ot(e, 1 / xo(e));
function Qf(e, t, n, o) {
  const r = Ct(e, t), s = Math.cos(o), i = Math.sin(o);
  return Bt(t, Bt(Bt(Ot(r, s), Ot(Cc(n, r), i)), Ot(n, St(n, r) * (1 - s))));
}
function Mo(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let r = 0; r < e.length; r++) {
    const s = e[r], i = e[(r + 1) % e.length], a = on(s, i);
    t += a, n = Bt(n, Ot(Bt(s, i), a / 2)), o = Bt(o, [(s[1] - i[1]) * (s[2] + i[2]), (s[2] - i[2]) * (s[0] + i[0]), (s[0] - i[0]) * (s[1] + i[1])]);
  }
  return { pos: Ot(n, 1 / t), axis: Ks(o) };
}
function ia(e, t, n) {
  let o = Bt(e, Ct(n.pos, t.pos)), r = t.axis, s = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, St(r, s))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4)
    return o;
  const a = Ct(n.pos, t.pos);
  St(a, r) < -1e-7 && (r = Ot(r, -1)), St(a, s) < 1e-7 && (s = Ot(s, -1));
  const c = Cc(r, s), l = Bt(Ot(s, St(a, r)), Ot(r, -St(a, s))), b = St(l, r), x = St(l, s), M = b * x > 0 && Math.abs(b) > 1e-4 && Math.abs(x) > 1e-4 ? -1 : 1, S = Math.acos(Math.max(-1, Math.min(1, St(r, s) / (xo(r) * xo(s)))));
  return o = Qf(o, n.pos, Ks(c), S * M), o;
}
function ed(e, t, n, o) {
  const r = Ct(t, e), s = Ct(o, n), i = Ct(e, n), a = St(r, r), c = St(r, s), l = St(s, s), b = St(r, i), x = St(s, i), M = a * l - c * c;
  if (!(M <= 1e-24 * a * l))
    return { s: (c * x - l * b) / M, t: (a * x - c * b) / M };
}
function aa(e, t, n) {
  const o = Ct(n, t);
  return St(Ct(e, t), o) / St(o, o);
}
function td(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], r = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: x } of e)
    for (let M = 0; M < 3; M++)
      o[M] = Math.min(o[M], x[M]), r[M] = Math.max(r[M], x[M]);
  const s = Math.hypot(r[0] - o[0], r[1] - o[1], r[2] - o[2]), i = Bt(t, Ot(Ks(Ct(n, t)), s)), a = [], c = (x) => x > 0 && x < 1;
  for (const x of e)
    for (const M of [t, i])
      a.push({ vertex: x, p: x.p, d: on(M, x.p) });
  for (let x = 0; x < e.length; x++) {
    const M = e[x].p, S = e[(x + 1) % e.length].p;
    for (const g of [t, i]) {
      const F = aa(g, M, S);
      if (c(F)) {
        const _ = Bt(M, Ot(Ct(S, M), F));
        a.push({ edge: x, t: F, p: _, d: on(g, _) });
      }
    }
  }
  for (const x of e) {
    const M = aa(x.p, t, i);
    c(M) && a.push({ vertex: x, p: x.p, d: on(x.p, Bt(t, Ot(Ct(i, t), M))) });
  }
  for (let x = 0; x < e.length; x++) {
    const M = e[x].p, S = e[(x + 1) % e.length].p, g = ed(t, i, M, S);
    if (!g || !c(g.s) || !c(g.t))
      continue;
    const F = Bt(M, Ot(Ct(S, M), g.t));
    a.push({ edge: x, t: g.t, p: F, d: on(F, Bt(t, Ot(Ct(i, t), g.s))) });
  }
  if (!a.length)
    return;
  const l = Math.min(...a.map((x) => x.d));
  let b;
  for (const x of a)
    x.d <= l + Pr && (!b || on(n, x.p) < on(n, b.p)) && (b = x);
  return b;
}
function ca(e, t, n, o, r) {
  const s = td(e, t, n);
  if (!s)
    return;
  if (s.vertex)
    return s.vertex;
  const i = s.edge, a = e[i], c = e[(i + 1) % e.length], l = s.t;
  let b;
  if (l < sa ? b = a : 1 - l < sa && (b = c), b && !o(b))
    return b;
  const x = on(a.p, c.p);
  if (l * x < Pr || (1 - l) * x < Pr)
    return b;
  const M = { id: r(), p: s.p };
  return e.splice(i + 1, 0, M), M;
}
function la(e, t = "authored") {
  const n = e.length;
  if (n < 2)
    return e.map((_) => [..._]);
  if (e.every((_) => _.length === e[0].length))
    return t === "closest" ? Ic(e) : e.map((_) => [..._]);
  let o = 0;
  const r = () => o++, s = e.map((_) => _.map((I) => ({ id: r(), p: I }))), i = e.map(Mo), a = e.reduce((_, I) => _ + I.length, 0), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (let _ = n - 1; _ > 0; _--) {
    const I = [...s[_]];
    if (I.length > a)
      return;
    for (const R of I) {
      const B = ia(R.p, i[_], i[_ - 1]);
      if (on(B, i[_ - 1].pos) <= Pr)
        continue;
      const A = ca(s[_ - 1], i[_ - 1].pos, B, (j) => l.has(j.id), r);
      if (!A)
        return;
      c.set(R.id, A.id), l.add(A.id);
    }
  }
  const b = /* @__PURE__ */ new Map();
  for (const [_, I] of c)
    b.has(I) || b.set(I, _);
  const x = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map();
  for (const _ of s[0]) {
    const I = [_.id];
    M.set(_.id, _.id);
    let R = _.id;
    for (; I.length < n && b.has(R) && (R = b.get(R), R !== _.id); )
      I.push(R), M.set(R, _.id);
    x.set(_.id, I);
  }
  const S = s[0].length;
  for (let _ = 0; _ < n - 1; _++) {
    const I = [...s[_]];
    if (I.length > a || I.length > S)
      return;
    for (const R of I) {
      const B = M.get(R.id);
      if (B === void 0)
        return;
      const A = x.get(B), j = new Set(s[_ + 1].map((G) => G.id));
      if (A.some((G) => j.has(G)))
        continue;
      const X = ia(R.p, i[_], i[_ + 1]);
      if (on(X, i[_ + 1].pos) <= Pr)
        continue;
      const Q = ca(s[_ + 1], i[_ + 1].pos, X, (G) => M.has(G.id), r);
      if (!Q)
        return;
      A.push(Q.id), M.set(Q.id, B);
    }
  }
  const g = s[0], F = [g.map((_) => _.p)];
  for (let _ = 1; _ < n; _++) {
    const I = s[_];
    if (I.length !== g.length)
      return;
    const R = x.get(g[0].id)?.[_], B = x.get(g[1].id)?.[_], A = I.findIndex((G) => G.id === R), j = I.findIndex((G) => G.id === B);
    if (A < 0 || j < 0)
      return;
    const X = I.length, Q = (A + 1) % X === j ? 1 : (j + 1) % X === A ? -1 : 0;
    if (!Q)
      return;
    F.push(Array.from({ length: X }, (G, q) => I[((A + Q * q) % X + X) % X].p));
  }
  return F;
}
function Ic(e) {
  const t = Mo(e[0]), n = [[...e[0]]];
  let o = t.pos;
  for (let r = 1; r < e.length; r++) {
    const s = e[r], i = s.length, a = n[r - 1];
    let c = Mo(s).pos;
    const l = Ct(c, o);
    c = Ct(c, Ot(t.axis, St(l, t.axis)));
    const b = Ct(o, c);
    let x = 1 / 0, M = 0, S = !0;
    const g = (F) => {
      let _ = 0;
      for (let I = 0; I < i; I++)
        _ += on(a[I], Bt(s[F(I)], b));
      return _;
    };
    for (let F = 0; F < i; F++) {
      const _ = g((R) => (F + R) % i);
      _ < x && (x = _, M = F, S = !0);
      const I = g((R) => ((F - R) % i + i) % i);
      I < x && (x = I, M = F, S = !1);
    }
    n.push(Array.from({ length: i }, (F, _) => s[S ? (M + _) % i : ((M - _) % i + i) % i])), o = c;
  }
  return n;
}
const ua = (e) => Mo(e).pos, Ys = [1, 0, 0, 0, 1, 0, 0, 0, 1], jc = () => ({ R: Ys, t: [0, 0, 0] }), Dr = (e) => ({ R: Ys, t: [e[0], e[1], e[2]] }), _n = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, nd = (e, t) => [
  e[0] * t[0] + e[1] * t[3] + e[2] * t[6],
  e[0] * t[1] + e[1] * t[4] + e[2] * t[7],
  e[0] * t[2] + e[1] * t[5] + e[2] * t[8],
  e[3] * t[0] + e[4] * t[3] + e[5] * t[6],
  e[3] * t[1] + e[4] * t[4] + e[5] * t[7],
  e[3] * t[2] + e[4] * t[5] + e[5] * t[8],
  e[6] * t[0] + e[7] * t[3] + e[8] * t[6],
  e[6] * t[1] + e[7] * t[4] + e[8] * t[7],
  e[6] * t[2] + e[7] * t[5] + e[8] * t[8]
], Gs = (e, t) => [
  e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
  e[3] * t[0] + e[4] * t[1] + e[5] * t[2],
  e[6] * t[0] + e[7] * t[1] + e[8] * t[2]
], lr = (e, t) => {
  const n = Gs(e.R, t.t);
  return { R: nd(e.R, t.R), t: [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]] };
}, to = (e, t) => {
  const n = Gs(e.R, t);
  return [e.t[0] + n[0], e.t[1] + n[1], e.t[2] + n[2]];
}, qo = (e, t) => _n(Gs(e.R, t));
function mo(e, t) {
  if (Math.abs(t) < 1e-12)
    return jc();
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
function fa(e, t, n) {
  return lr(lr(mo([1, 0, 0], e), mo([0, 1, 0], t)), mo([0, 0, 1], n));
}
function rd(e) {
  let t = 0;
  for (let b = 0; b < 9; b++)
    t = Math.max(t, Math.abs(e[b] - Ys[b]));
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
function od(e, t, n, o) {
  const r = o ? -1 : 1;
  switch (e) {
    case "fastened":
    case "planar":
      return jc();
    case "revolute":
    case "cylindrical":
    case "pin_slot":
      return mo(n, r * (typeof t == "number" ? t : 0));
    case "prismatic": {
      const s = _n(n), i = r * (typeof t == "number" ? t : 0);
      return Dr([s[0] * i, s[1] * i, s[2] * i]);
    }
    case "ball": {
      const s = Array.isArray(t) ? t : [0, 0, 0];
      return o ? fa(-s[0], -s[1], -s[2]) : fa(s[0], s[1], s[2]);
    }
  }
}
function sd(e, t) {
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
function id(e, t, n, o) {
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
    const B = [R.name];
    for (let A = 0; A < B.length; A++) {
      const j = B[A], X = r.get(j);
      for (const Q of s.get(j) ?? []) {
        if (b.has(Q.mate))
          continue;
        b.add(Q.mate);
        const G = Q.partIsA ? Q.mate.connA : Q.mate.connB, q = Q.partIsA ? Q.mate.connB : Q.mate.connA, K = r.get(Q.neighbor), oe = {
          parent: j,
          child: Q.neighbor,
          mate: Q.mate,
          partIsA: Q.partIsA,
          parentConn: X.connectors.get(G),
          childConn: K.connectors.get(q)
        };
        if (l.has(Q.neighbor)) {
          c.push(oe);
          continue;
        }
        l.add(Q.neighbor), a.push(oe), B.push(Q.neighbor);
      }
    }
  }
  const x = (R) => {
    const B = /* @__PURE__ */ new Map();
    for (const A of i)
      B.set(A.name, Dr(A.at));
    for (const A of a) {
      const j = B.get(A.parent), X = R.has(A.mate) ? R.get(A.mate) : A.mate.pose, Q = od(A.mate.kind, X, A.parentConn.axis, !A.partIsA), G = lr(lr(lr(j, Dr(A.parentConn.origin)), Q), Dr([-A.childConn.origin[0], -A.childConn.origin[1], -A.childConn.origin[2]]));
      B.set(A.child, G);
    }
    return B;
  }, M = (R) => {
    const B = [];
    let A = 0, j;
    for (const X of c) {
      const Q = to(R.get(X.parent), X.parentConn.origin), G = to(R.get(X.child), X.childConn.origin);
      let q = G[0] - Q[0], K = G[1] - Q[1], oe = G[2] - Q[2];
      if (X.mate.kind === "prismatic" || X.mate.kind === "pin_slot") {
        const te = qo(R.get(X.parent), X.parentConn.axis), ue = q * te[0] + K * te[1] + oe * te[2];
        let d = 0;
        X.mate.limitsMm && (ue < X.mate.limitsMm[0] ? d = ue - X.mate.limitsMm[0] : ue > X.mate.limitsMm[1] && (d = ue - X.mate.limitsMm[1]));
        const m = ue - d;
        q -= m * te[0], K -= m * te[1], oe -= m * te[2];
      }
      const ce = Math.hypot(q, K, oe);
      ce > A && (A = ce, j = X), B.push(q, K, oe);
    }
    return { vec: B, maxGap: A, worst: j };
  }, S = /* @__PURE__ */ new Map();
  let g = x(S);
  if (c.length) {
    let R = M(g);
    if (R.maxGap > 1e-4) {
      const B = a.filter((Q) => Q.mate.pose === void 0 && (Q.mate.kind === "revolute" || Q.mate.kind === "cylindrical" || Q.mate.kind === "pin_slot" || Q.mate.kind === "prismatic")), A = (Q, G) => Q.mate.kind === "prismatic" && Q.mate.limitsMm ? Math.max(Q.mate.limitsMm[0], Math.min(Q.mate.limitsMm[1], G)) : Q.mate.kind !== "prismatic" && Q.mate.limitsDeg ? Math.max(Q.mate.limitsDeg[0], Math.min(Q.mate.limitsDeg[1], G)) : G, j = (Q) => {
        if (!B.length)
          return;
        const G = B.length, q = B.map((ue) => A(ue, Q)), K = (ue) => {
          const d = /* @__PURE__ */ new Map();
          for (let m = 0; m < G; m++)
            d.set(B[m].mate, ue[m]);
          return M(x(d));
        };
        let oe = K(q), ce = oe.vec.reduce((ue, d) => ue + d * d, 0), te = 0.01;
        for (let ue = 0; ue < 80 && oe.maxGap > 1e-6; ue++) {
          const d = oe.vec.length, m = 1e-4, y = Array.from({ length: d }, () => new Array(G).fill(0));
          for (let ee = 0; ee < G; ee++) {
            const Y = q.slice();
            Y[ee] += m;
            const se = K(Y).vec;
            for (let ne = 0; ne < d; ne++)
              y[ne][ee] = (se[ne] - oe.vec[ne]) / m;
          }
          const h = Array.from({ length: G }, (ee, Y) => Array.from({ length: G }, (se, ne) => {
            let H = 0;
            for (let re = 0; re < d; re++)
              H += y[re][Y] * y[re][ne];
            return Y === ne ? H + te : H;
          })), $ = Array.from({ length: G }, (ee, Y) => {
            let se = 0;
            for (let ne = 0; ne < d; ne++)
              se -= y[ne][Y] * oe.vec[ne];
            return se;
          }), P = sd(h, $);
          if (!P) {
            te *= 10;
            continue;
          }
          const D = q.map((ee, Y) => A(B[Y], ee + Math.max(-30, Math.min(30, P[Y])))), W = K(D), V = W.vec.reduce((ee, Y) => ee + Y * Y, 0);
          if (V < ce) {
            for (let ee = 0; ee < G; ee++)
              q[ee] = D[ee];
            oe = W, ce = V, te = Math.max(1e-6, te * 0.3);
          } else
            te = Math.min(1e6, te * 5);
        }
        return { vals: q, maxGap: oe.maxGap };
      };
      let X;
      for (const Q of [0, 15, -15]) {
        const G = j(Q);
        if (G && (!X || G.maxGap < X.maxGap) && (X = G), X && X.maxGap <= 1e-5)
          break;
      }
      X && X.maxGap <= 1e-3 && (B.forEach((Q, G) => S.set(Q.mate, X.vals[G])), g = x(S), R = M(g)), R.maxGap > 1e-3 && o(R.worst.mate.name);
    }
  }
  for (const R of e) {
    if (!R.connectParent || s.get(R.name)?.length)
      continue;
    const B = r.get(R.connectParent), A = B ? g.get(B.name) : void 0;
    if (B && A) {
      const j = [R.at[0] - B.at[0], R.at[1] - B.at[1], R.at[2] - B.at[2]];
      g.set(R.name, lr(A, Dr(j)));
    }
  }
  const F = [], _ = /* @__PURE__ */ new Set(), I = (R, B, A) => `${R < B ? `${R}|${B}` : `${B}|${R}`}|${A}`;
  for (const R of t) {
    const B = r.get(R.partA), A = B?.connectors.get(R.connA), j = g.get(R.partA);
    if (!B || !A || !j)
      continue;
    const X = R.kind === "revolute" || R.kind === "cylindrical" || R.kind === "pin_slot" ? "hinge" : R.kind === "prismatic" ? "slider" : R.kind === "ball" ? "pivot" : "fixed", Q = X === "hinge" && R.limitsDeg ? [R.limitsDeg[0] * Math.PI / 180, R.limitsDeg[1] * Math.PI / 180] : X === "slider" && R.limitsMm ? [R.limitsMm[0], R.limitsMm[1]] : void 0;
    F.push({ name: R.name, kind: X, partA: R.partA, partB: R.partB, anchor: to(j, A.origin), axis: qo(j, A.axis), ...Q ? { limits: Q } : {} }), _.add(I(R.partA, R.partB, R.name));
  }
  for (const R of n) {
    const B = I(R.partA, R.partB, R.name);
    if (_.has(B))
      continue;
    const A = g.get(R.partA), j = r.get(R.partA), X = A && j ? to(A, [R.anchor[0] - j.at[0], R.anchor[1] - j.at[1], R.anchor[2] - j.at[2]]) : R.anchor, Q = A ? qo(A, R.axis) : _n(R.axis);
    F.push({ name: R.name, kind: "fixed", partA: R.partA, partB: R.partB, anchor: X, axis: Q }), _.add(B);
  }
  return { transforms: g, joints: F };
}
class Ko {
  constructor(t) {
    Pe(this, "regex");
    this.regex = t;
  }
}
class Yo {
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
class da {
  constructor(t, n) {
    Pe(this, "shape");
    Pe(this, "edges");
    this.shape = t, this.edges = n;
  }
}
class Go {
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
class tr {
  constructor(t, n, o, r, s) {
    Pe(this, "assembly");
    Pe(this, "partName");
    Pe(this, "connector");
    Pe(this, "worldOrigin");
    Pe(this, "axis");
    this.assembly = t, this.partName = n, this.connector = o, this.worldOrigin = r, this.axis = s;
  }
}
class no {
  constructor(t, n) {
    Pe(this, "assembly");
    Pe(this, "entry");
    this.assembly = t, this.entry = n;
  }
}
class vr {
  constructor(t) {
    Pe(this, "name");
    Pe(this, "parts", []);
    Pe(this, "mates", []);
    Pe(this, "connections", []);
    this.name = t;
  }
}
class Sr {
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
class Wo {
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
function ro(e) {
  const t = `return ${e};`;
  try {
    return hn({ version: Or, language: "brickwright-cad-script", parameters: {}, source: t }), t;
  } catch (n) {
    if (!(n instanceof ur) || n.code !== "resource-limit")
      throw n;
    return wf(e);
  }
}
function ad(e, t = {}, n = {}) {
  if (typeof e != "string")
    throw new ur(p("Expected source text"), 0, "");
  let o = 0, r = 0, s = 0, i;
  const a = /* @__PURE__ */ new Set(), c = [], l = [], b = [], x = [], M = { hole: 0, holes: 0, cutout: 0 }, S = (f, u, C = "invalid-source") => {
    throw new ur(f, u?.start ?? s, e, C);
  }, g = (f, u) => S(p`Unsupported kernelCAD feature “${f}”`, u, "unsupported-feature"), F = (f) => {
    s = f.start, ++o > ot.steps && S(p("kernelCAD evaluation budget exceeded"), f, "resource-limit");
  };
  new TextEncoder().encode(e).length > ot.sourceBytes && S(p("kernelCAD source exceeds 64 KiB"));
  const _ = e.replace(/^export default /m, "return         ");
  let I;
  try {
    I = Ha(_, { ecmaVersion: 2022, sourceType: "script", allowReturnOutsideFunction: !0, allowAwaitOutsideFunction: !0 });
  } catch (f) {
    return f instanceof RangeError && S(p("kernelCAD syntax nesting limit exceeded"), void 0, "resource-limit"), S(p("Invalid JavaScript syntax; strip TypeScript annotations first"), { start: f.pos ?? 0 });
  }
  {
    const f = [I];
    let u = 0;
    for (; f.length; ) {
      const C = f.pop();
      ++u > ot.astNodes && S(p("kernelCAD syntax tree limit exceeded"), C, "resource-limit");
      for (const k of Object.values(C))
        for (const ie of Array.isArray(k) ? k : [k])
          ie && typeof ie == "object" && typeof ie.type == "string" && f.push(ie);
    }
  }
  const R = (f) => (["__proto__", "prototype", "constructor"].includes(f) && g(f), f), B = () => /* @__PURE__ */ Object.create(null), A = (f) => typeof f == "object" && f !== null && Object.getPrototypeOf(f) === null, j = (f) => (f instanceof Bn && g("shape.boundingBox side of a cut, intersected or partially revolved solid whose extreme is not certain"), typeof f == "string" && f.trim() !== "" && Number.isFinite(Number(f)) ? Number(f) : ((typeof f != "number" || !Number.isFinite(f) || Math.abs(f) > 1e9) && S(p("Expected a finite kernelCAD number")), f)), X = (f) => typeof f == "number" && (f === 1 / 0 || f === -1 / 0) ? f : j(f), Q = (f) => typeof f == "number" && Number.isFinite(f) && Math.abs(f) <= Number.MAX_SAFE_INTEGER ? f : j(f), G = (f) => Array.isArray(f) ? f.map(G) : f !== null && typeof f == "object" ? Object.assign(B(), Object.fromEntries(Object.entries(f).filter(([u, C]) => R(u) && C !== void 0).map(([u, C]) => [u, G(C)]))) : f, q = (f) => ((!Array.isArray(f) || f.length > ot.arrayItems) && S(p("Expected a bounded kernelCAD array")), f), K = (f, u = 3) => {
    const C = q(f);
    return C.length !== u && S(p`Expected a kernelCAD vector with ${u} components`), C.map(j);
  }, oe = (f) => (f.length > ot.arrayItems && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), f), ce = (f, u, C, k) => (f.length > ot.expandedBytes && S(p("kernelCAD expanded source limit exceeded"), void 0, "resource-limit"), new yn(f, u, C, k)), te = (f) => (f instanceof yn || S(p("Expected kernelCAD solid geometry")), f), ue = (f, u, C) => {
    if (f === void 0)
      return B();
    if (!A(f))
      return g(`${C} options`);
    for (const k of Object.keys(f))
      u.includes(k) || g(`${C} option ${k}`);
    return f;
  }, d = (f) => {
    if (f === void 0)
      return ot.defaultSegments;
    const u = Math.round(j(f));
    return (u < 3 || u > 512) && S(p("kernelCAD segment count must be from 3 to 512")), u;
  };
  let m;
  const y = /* @__PURE__ */ Object.create(null), h = new jn();
  for (const f of ["Math", "Object", "Number", "String", "Array", "meta", "param", "params", "presets", "assembly", "sheetMetal", "box", "cylinder", "sphere", "torus", "path", "helix", "extrudePolygon", "extrudeRect", "extrudeCircle", "extrudeRoundedRect", "filletPolygon", "prismSide", "prismSideY", "prismFront", "prismPlan", "union", "rib", "sketch", "spurGear", "Promise", "dfmSpec", "setCameraTarget", "setCameraDistance", "setRenderEnvironment", "animationView", "selectEdges", "JSON", "spring"])
    h.values.set(f, new ct(f));
  h.values.set("undefined", void 0), h.values.set("q", new ct("q")), h.values.set("kc", new ct("kc")), h.values.set("Infinity", 1 / 0);
  function $(f, u) {
    R(u);
    const C = f.find(u);
    return C || S(p`Unknown kernelCAD name “${u}”`), C.values.get(u);
  }
  function P(f, u, C) {
    if (R(u), f instanceof ct) {
      if (f.path === "Math" && u in { PI: 1, E: 1, SQRT2: 1, SQRT1_2: 1 })
        return Math[u];
      if (f.path === "kc" && u === "q")
        return new ct("q");
      if (f.receiver === void 0)
        return new ct(`${f.path}.${u}`);
    }
    if ((typeof f == "number" || typeof f == "string" || typeof f == "boolean") && u === "value")
      return f;
    if (typeof f == "string") {
      if (u === "length")
        return f.length;
      if (/^\d+$/.test(u))
        return f[Number(u)];
      if (["startsWith", "endsWith", "includes", "toUpperCase", "toLowerCase", "slice", "padStart", "split", "replace", "replaceAll", "trim"].includes(u))
        return new ct(`string.${u}`, f);
    }
    if (typeof f == "number" && ["toFixed", "add", "subtract", "multiply", "divide", "negate", "min", "max", "abs", "clamp"].includes(u))
      return new ct(`number.${u}`, f);
    if (f instanceof Ko && u === "test")
      return new ct("pattern.test", f);
    if (f instanceof Yo) {
      if (u === "size")
        return f.map.size;
      if (["get", "set", "has", "keys", "values", "entries", "forEach"].includes(u))
        return new ct(`map.${u}`, f);
    }
    if (Array.isArray(f)) {
      if (u === "length")
        return f.length;
      if (["push", "concat", "map", "forEach", "slice", "filter", "reduce", "some", "every", "find", "findIndex", "includes", "indexOf", "splice", "join", "flatMap", "flat", "reverse", "fill", "at", "entries", "unshift", "sort"].includes(u))
        return new ct(`array.${u}`, f);
      if (/^\d+$/.test(u))
        return f[Number(u)];
    }
    if (f instanceof It)
      return u === "_kind" ? "kc.query" : u === "target" ? f.target : u === "lenient" ? f.lenient || void 0 : u === "ast" ? G(f.ast) : ["and", "or", "minus", "asLenient", "nth", "toString", "toJSON"].includes(u) ? new ct(`Query.${u}`, f) : g(`query ${u}`, C);
    if (f instanceof yn && u === "id") {
      let ie = x.indexOf(f.source);
      return ie < 0 && (ie = x.push(f.source) - 1), `shape-${ie + 1}`;
    }
    if (f instanceof no)
      return u === "name" ? f.entry.name : new ct(`PartRef.${u}`, f);
    if (f instanceof tr)
      return u === "partName" ? f.partName : u === "connector" ? f.connector : u === "origin" ? [...f.worldOrigin] : u === "axis" ? [...f.axis] : g(`connector property ${u}`, C);
    const k = f instanceof yn ? "Shape" : f instanceof at ? "Sketch" : f instanceof Go ? "PathBuilder" : f instanceof vr ? "Assembly" : void 0;
    return k ? new ct(`${k}.${u}`, f) : A(f) ? f[u] : f == null ? S(p`Cannot read “${u}” of nothing`, C) : g(`property ${u}`, C);
  }
  function D(f, u) {
    const C = f.computed ? Y(f.property, u) : f.property.name;
    return typeof C != "string" && typeof C != "number" && g("computed property", f), R(String(C));
  }
  function W(f, u, C, k = !1) {
    if (f.type === "Identifier") {
      R(f.name), C.values.set(f.name, u), k && C.constants.add(f.name);
      return;
    }
    if (f.type === "AssignmentPattern") {
      W(f.left, u === void 0 ? Y(f.right, C) : u, C, k);
      return;
    }
    if (f.type === "ObjectPattern") {
      for (const ie of f.properties)
        (ie.type !== "Property" || ie.computed) && g("destructuring", ie), W(ie.value, P(u, String(ie.key.name ?? ie.key.value)), C, k);
      return;
    }
    if (f.type === "ArrayPattern") {
      const ie = q(u);
      f.elements.forEach((he, be) => {
        he && (he.type === "RestElement" ? W(he.argument, ie.slice(be), C, k) : W(he, ie[be], C, k));
      });
      return;
    }
    g(f.type, f);
  }
  function V(f, u, C) {
    if (f.type === "Identifier") {
      const k = C.find(R(f.name));
      k || S(p`Unknown kernelCAD name “${f.name}”`, f), k.constants.has(f.name) && g("const reassignment", f), k.values.set(f.name, u);
      return;
    }
    if (f.type === "MemberExpression") {
      const k = Y(f.object, C), ie = D(f, C);
      if (A(k)) {
        k[ie] = u;
        return;
      }
      if (Array.isArray(k) && /^\d+$/.test(ie) && Number(ie) < ot.arrayItems) {
        k[Number(ie)] = u;
        return;
      }
    }
    g("assignment target", f);
  }
  function ee(f, u, C) {
    if (f === "===")
      return u === C;
    if (f === "!==")
      return u !== C;
    if (f === "==")
      return u == C;
    if (f === "!=")
      return u != C;
    if (f === "+" && (typeof u == "string" || typeof C == "string"))
      return String(u) + String(C);
    const k = ["<", "<=", ">", ">="].includes(f), ie = k ? X(u) : Q(u), he = k ? X(C) : Q(C);
    switch (f) {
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
    return g(f);
  }
  function Y(f, u) {
    switch (F(f), f.type) {
      case "Literal":
        if (f.value === null || ["boolean", "string", "number"].includes(typeof f.value))
          return f.value;
        if (f.regex) {
          const { pattern: C, flags: k } = f.regex;
          return (C.length > 1024 || !/^[gimsu]*$/.test(k)) && g("regular expression", f), new Ko(new RegExp(C, k.replace("g", "")));
        }
        return g("literal", f);
      case "TemplateLiteral":
        return f.quasis.map((C, k) => C.value.cooked + (k < f.expressions.length ? String(Y(f.expressions[k], u)) : "")).join("");
      case "Identifier":
        return $(u, f.name);
      case "ArrayExpression": {
        const C = [];
        for (const k of f.elements)
          k || g("array holes", f), k.type === "SpreadElement" ? C.push(...q(Y(k.argument, u))) : C.push(Y(k, u)), oe(C);
        return C;
      }
      case "ObjectExpression": {
        const C = B();
        for (const k of f.properties) {
          if (k.type === "SpreadElement") {
            const he = Y(k.argument, u);
            if (!A(he))
              return g("object spread", k);
            for (const [be, w] of Object.entries(he))
              C[R(be)] = w;
            continue;
          }
          (k.type !== "Property" || k.kind !== "init" || k.method) && g("object property", k);
          const ie = k.computed ? String(Y(k.key, u)) : String(k.key.name ?? k.key.value);
          C[R(ie)] = Y(k.value, u);
        }
        return C;
      }
      case "MemberExpression": {
        const C = Y(f.object, u);
        return f.optional && C == null ? void 0 : P(C, D(f, u), f);
      }
      case "ChainExpression":
        return Y(f.expression, u);
      case "ArrowFunctionExpression":
      case "FunctionExpression":
        return f.generator && g("generator", f), new Sr(f, u);
      case "CallExpression": {
        const C = Y(f.callee, u);
        if (f.optional && C == null)
          return;
        const k = [];
        for (const ie of f.arguments)
          ie.type === "SpreadElement" ? k.push(...q(Y(ie.argument, u))) : k.push(Y(ie, u)), oe(k);
        return s = f.start, gt(C, k);
      }
      case "NewExpression": {
        if (f.callee.type === "Identifier" && f.callee.name === "Array") {
          const k = f.arguments.map((ie) => Y(ie, u));
          return gt(new ct("Array"), k);
        }
        if (f.callee.type !== "Identifier" || f.callee.name !== "Map")
          return g("new", f);
        const C = new Yo();
        if (f.arguments[0])
          for (const k of q(Y(f.arguments[0], u))) {
            const [ie, he] = q(k);
            typeof ie != "string" && typeof ie != "number" && g("Map key", f), C.map.set(ie, he);
          }
        return C;
      }
      case "BinaryExpression":
        if (f.operator === "in") {
          const C = Y(f.left, u), k = Y(f.right, u);
          return (typeof C == "string" || typeof C == "number") && A(k) ? Object.hasOwn(k, R(String(C))) : typeof C == "number" && Array.isArray(k) ? Number.isInteger(C) && C >= 0 && C < k.length : g("in", f);
        }
        return f.operator === "instanceof" ? g(f.operator, f) : ee(f.operator, Y(f.left, u), Y(f.right, u));
      case "LogicalExpression": {
        const C = Y(f.left, u);
        return f.operator === "&&" ? C && Y(f.right, u) : f.operator === "||" ? C || Y(f.right, u) : C ?? Y(f.right, u);
      }
      case "ConditionalExpression":
        return Y(Y(f.test, u) ? f.consequent : f.alternate, u);
      case "UnaryExpression": {
        const C = Y(f.argument, u);
        return f.operator === "!" ? !C : f.operator === "void" ? void 0 : f.operator === "-" ? -j(C) : f.operator === "+" ? j(C) : f.operator === "typeof" ? C instanceof Sr || C instanceof ct ? "function" : C === null ? "object" : typeof C : g(f.operator, f);
      }
      case "AssignmentExpression": {
        if (["&&=", "||=", "??="].includes(f.operator))
          return g(f.operator, f);
        const C = f.operator === "=" ? Y(f.right, u) : ee(f.operator.slice(0, -1), Y(f.left, u), Y(f.right, u));
        return V(f.left, C, u), C;
      }
      case "UpdateExpression": {
        const C = j(Y(f.argument, u)), k = C + (f.operator === "++" ? 1 : -1);
        return V(f.argument, k, u), f.prefix ? k : C;
      }
      case "AwaitExpression":
        return Y(f.argument, u);
      // every value is already evaluated; await is the identity
      case "SequenceExpression": {
        let C;
        for (const k of f.expressions)
          C = Y(k, u);
        return C;
      }
      default:
        return g(f.type, f);
    }
  }
  function se(f, u) {
    for (const C of f)
      C.type === "FunctionDeclaration" && (C.generator && g("generator", C), u.values.set(R(C.id.name), new Sr(C, u)));
    for (const C of f) {
      const k = H(C, u);
      if (k)
        return k;
    }
  }
  function ne(f, u) {
    const C = H(f, u);
    if (C !== "continue")
      return C;
  }
  function H(f, u) {
    switch (F(f), f.type) {
      case "VariableDeclaration":
        for (const C of f.declarations)
          W(C.id, C.init ? Y(C.init, u) : void 0, u, f.kind === "const");
        return;
      case "FunctionDeclaration":
        return;
      case "ExpressionStatement":
        i = Y(f.expression, u);
        return;
      case "ReturnStatement":
        return new Wo(f.argument ? Y(f.argument, u) : void 0);
      case "BlockStatement":
        return se(f.body, new jn(u));
      case "EmptyStatement":
        return;
      case "BreakStatement":
        return f.label && g("labelled break", f), "break";
      case "ContinueStatement":
        return f.label && g("labelled continue", f), "continue";
      case "IfStatement":
        return Y(f.test, u) ? H(f.consequent, u) : f.alternate ? H(f.alternate, u) : void 0;
      case "ForStatement": {
        const C = new jn(u);
        f.init && (f.init.type === "VariableDeclaration" ? H(f.init, C) : Y(f.init, C));
        const k = f.init?.type === "VariableDeclaration" && f.init.kind === "let", ie = (w) => {
          if (!k)
            return w;
          const O = new jn(u);
          for (const [v, E] of w.values)
            O.values.set(v, E);
          return O;
        };
        let he = ie(C), be = 0;
        for (; !f.test || Y(f.test, he); ) {
          ++be > ot.loopIterations && S(p("kernelCAD loop limit exceeded"), f, "resource-limit");
          const w = ne(f.body, he);
          if (w === "break")
            break;
          if (w)
            return w;
          he = ie(he), f.update && Y(f.update, he);
        }
        return;
      }
      case "ForOfStatement": {
        const C = Y(f.right, u), k = typeof C == "string" ? [...C] : q(C);
        k.length > ot.loopIterations && S(p("kernelCAD loop limit exceeded"), f, "resource-limit");
        for (const ie of k) {
          const he = new jn(u);
          f.left.type !== "VariableDeclaration" && g("for-of target", f), W(f.left.declarations[0].id, ie, he, f.left.kind === "const");
          const be = ne(f.body, he);
          if (be === "break")
            break;
          if (be)
            return be;
        }
        return;
      }
      case "WhileStatement": {
        let C = 0;
        for (; Y(f.test, u); ) {
          ++C > ot.loopIterations && S(p("kernelCAD loop limit exceeded"), f, "resource-limit");
          const k = ne(f.body, new jn(u));
          if (k === "break")
            break;
          if (k)
            return k;
        }
        return;
      }
      case "ThrowStatement":
        return S(p("kernelCAD source threw an error"), f);
      case "SwitchStatement": {
        const C = Y(f.discriminant, u), k = new jn(u);
        let ie = !1;
        for (const he of f.cases) {
          if (ie || (ie = he.test === null ? !1 : Y(he.test, k) === C), !ie)
            continue;
          const be = se(he.consequent, k);
          if (be === "break")
            return;
          if (be)
            return be;
        }
        if (!ie) {
          const he = f.cases.findIndex((be) => be.test === null);
          if (he >= 0)
            for (const be of f.cases.slice(he)) {
              const w = se(be.consequent, k);
              if (w === "break")
                return;
              if (w)
                return w;
            }
        }
        return;
      }
      default:
        return g(f.type, f);
    }
  }
  const re = (f) => j(f);
  function ge(f, u, C, k) {
    Math.hypot(...u) < 1e-12 && S(p("Transform axis must be nonzero"));
    let ie = `axisRotate(${st(u)}, ${$e(C)}, ${f.source})`;
    if (k !== void 0) {
      const he = K(k);
      ie = `move(${st(he)}, axisRotate(${st(u)}, ${$e(C)}, move(${st(he.map((be) => -be))}, ${f.source})))`;
    }
    return ce(ie, f.color);
  }
  function De(f, u, C) {
    const [k, ie] = f, [he, be] = C, [w, O] = u, v = 2 * (k * (be - O) + he * (O - ie) + w * (ie - be));
    if (Math.abs(v) < 1e-12)
      return [u];
    const E = ((k * k + ie * ie) * (be - O) + (he * he + be * be) * (O - ie) + (w * w + O * O) * (ie - be)) / v, T = ((k * k + ie * ie) * (w - he) + (he * he + be * be) * (k - w) + (w * w + O * O) * (he - k)) / v, J = Math.hypot(k - E, ie - T), Z = (je, Oe) => Math.atan2(Oe - T, je - E), le = Z(k, ie), ae = (je) => {
      for (; je < 0; )
        je += 2 * Math.PI;
      for (; je >= 2 * Math.PI; )
        je -= 2 * Math.PI;
      return je;
    }, fe = ae(Z(he, be) - le), we = ae(Z(w, O) - le), de = fe <= we ? we : we - 2 * Math.PI, Se = Vs(J, de, ot.arcSegments);
    return Array.from({ length: Se }, (je, Oe) => Oe === Se - 1 ? u : [E + J * Math.cos(le + de * (Oe + 1) / Se), T + J * Math.sin(le + de * (Oe + 1) / Se)]);
  }
  const Ke = (f) => `polygonGenerated2d(pointConcat(${Array.from({ length: Math.ceil(f.length / 256) }, (u, C) => `pointConcat(${f.slice(C * 256, C * 256 + 256).map((k) => `point(${$e(k[0])}, ${$e(k[1])})`).join(", ")})`).join(", ")}))`;
  function L(f) {
    if (f.length > 1024)
      return [f];
    let u = 0;
    for (const w of f)
      u = Math.max(u, Math.abs(w[0]), Math.abs(w[1]));
    const C = 1e-9 * Math.max(1, u), k = f.slice();
    for (let w = 0, O = !0; O && w < 64; w++) {
      O = !1;
      for (let v = 0; v < k.length && !O; v++)
        for (let E = 0; E < k.length && !O; E++) {
          const T = k[E], J = k[(E + 1) % k.length];
          if (v === E || v === (E + 1) % k.length)
            continue;
          const Z = J[0] - T[0], le = J[1] - T[1], ae = Z * Z + le * le;
          if (ae < C * C)
            continue;
          const fe = ((k[v][0] - T[0]) * Z + (k[v][1] - T[1]) * le) / ae;
          fe <= 1e-9 || fe >= 1 - 1e-9 || Math.hypot(T[0] + fe * Z - k[v][0], T[1] + fe * le - k[v][1]) < C && (k.splice(E + 1, 0, [...k[v]]), O = !0);
        }
    }
    const ie = (w) => w.reduce((O, v, E) => {
      const T = w[(E + 1) % w.length];
      return O + v[0] * T[1] - T[0] * v[1];
    }, 0) / 2, he = (w, O) => {
      const v = w.filter((E, T) => Math.hypot(E[0] - w[(T + 1) % w.length][0], E[1] - w[(T + 1) % w.length][1]) >= C);
      if (v.length < 3 || Math.abs(ie(v)) < C)
        return [];
      if (O < 64) {
        for (let E = 0; E < v.length; E++)
          for (let T = E + 2; T < v.length; T++)
            if (!(E === 0 && T === v.length - 1) && Math.hypot(v[E][0] - v[T][0], v[E][1] - v[T][1]) < C)
              return [...he(v.slice(E, T), O + 1), ...he([...v.slice(T), ...v.slice(0, E)], O + 1)];
      }
      return [v];
    }, be = he(k, 0);
    return be.length ? be : [f];
  }
  const N = (f) => {
    if (f.expression)
      return f.expression;
    if (!f.circle && f.contours.length === 1) {
      const u = L(f.contours[0]);
      if (u.length > 1 || u[0] !== f.contours[0] && u[0].length !== f.contours[0].length)
        return U(new at(u));
    }
    return U(f);
  }, U = (f) => f.circle ? `move2d(${$e(f.circle.cx)}, ${$e(f.circle.cy)}, circle2d(${$e(f.circle.r)}))` : f.contours.length === 1 && f.contours[0].length > 256 ? Ke(f.contours[0]) : f.contours.length === 1 ? `polygon2d(${JSON.stringify(f.contours[0].map((u) => u.map((C) => Number($e(C)))))})` : `polygon2d(${JSON.stringify(f.contours.flat().map((u) => u.map((C) => Number($e(C)))))}, ${JSON.stringify(f.contours.reduce((u, C) => {
    const k = u.flat().length;
    return u.push(C.map((ie, he) => k + he)), u;
  }, []))})`;
  function Me(f, u, C) {
    if (f.length < 3 || u === 0)
      return f;
    const k = [];
    for (let ie = 0; ie < f.length; ie++) {
      const he = f[(ie + f.length - 1) % f.length], be = f[ie], w = f[(ie + 1) % f.length], O = [he[0] - be[0], he[1] - be[1]], v = [w[0] - be[0], w[1] - be[1]], E = Math.hypot(...O), T = Math.hypot(...v);
      if (E < 1e-12 || T < 1e-12) {
        k.push(be);
        continue;
      }
      const J = [O[0] / E, O[1] / E], Z = [v[0] / T, v[1] / T], le = Math.max(-1, Math.min(1, J[0] * Z[0] + J[1] * Z[1])), ae = Math.acos(le);
      if (ae < 1e-6 || Math.PI - ae < 1e-6) {
        k.push(be);
        continue;
      }
      let fe = u / Math.tan(ae / 2);
      fe = Math.min(fe, E / 2, T / 2);
      const we = fe * Math.tan(ae / 2), de = [be[0] + J[0] * fe, be[1] + J[1] * fe], Se = [be[0] + Z[0] * fe, be[1] + Z[1] * fe], je = [J[0] + Z[0], J[1] + Z[1]], Oe = Math.hypot(...je), Le = we / Math.sin(ae / 2), Be = [be[0] + je[0] / Oe * Le, be[1] + je[1] / Oe * Le], yt = Math.atan2(de[1] - Be[1], de[0] - Be[0]);
      let Ge = Math.atan2(Se[1] - Be[1], Se[0] - Be[0]) - yt;
      for (; Ge > Math.PI; )
        Ge -= 2 * Math.PI;
      for (; Ge < -Math.PI; )
        Ge += 2 * Math.PI;
      for (let We = 0; We <= C; We++)
        k.push([Be[0] + we * Math.cos(yt + Ge * We / C), Be[1] + we * Math.sin(yt + Ge * We / C)]);
    }
    return k.length > ot.arrayItems && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), k;
  }
  const z = /* @__PURE__ */ new WeakMap(), me = /* @__PURE__ */ new WeakMap(), ye = (f) => f.reduce((u, C, k) => {
    const ie = f[(k + 1) % f.length];
    return u + C[0] * ie[1] - ie[0] * C[1];
  }, 0);
  function pe(f, u, C = 6, k = 24) {
    const ie = ye(f) < 0 ? f.slice().reverse() : f, he = ie.length;
    ie.some((T) => u.radius + T[0] <= 0) && S(p("kernelCAD helix sweep profile crosses the helix axis"));
    const be = Math.max(2, Math.ceil(u.turns * k)), w = Math.max(1, Math.min(Math.floor((512 - 2 * he) / (2 * he)), Math.floor((512 - he) / he) - 1)), O = (T) => {
      const J = 2 * Math.PI * u.turns * T / be, Z = u.start + J, le = Math.cos(Z), ae = Math.sin(Z), fe = u.pitch * J / (2 * Math.PI);
      return ie.map(([we, de]) => [(u.radius + we) * le, (u.radius + we) * ae, de + fe]);
    }, v = [], E = [];
    {
      const T = ie.map((ae, fe) => fe), J = (ae, fe, we) => (fe[0] - ae[0]) * (we[1] - ae[1]) - (fe[1] - ae[1]) * (we[0] - ae[0]), Z = (ae, fe, we, de) => J(fe, we, ae) >= -1e-12 && J(we, de, ae) >= -1e-12 && J(de, fe, ae) >= -1e-12;
      let le = T.length * T.length + 4;
      for (; T.length > 3 && le-- > 0; ) {
        let ae = !1;
        for (let fe = 0; fe < T.length; fe++) {
          const we = T[(fe + T.length - 1) % T.length], de = T[fe], Se = T[(fe + 1) % T.length];
          if (!(J(ie[we], ie[de], ie[Se]) <= 1e-12) && !T.some((je) => je !== we && je !== de && je !== Se && Z(ie[je], ie[we], ie[de], ie[Se]))) {
            E.push([we, de, Se]), T.splice(fe, 1), ae = !0;
            break;
          }
        }
        if (!ae)
          break;
      }
      T.length === 3 && E.push([T[0], T[1], T[2]]);
    }
    for (let T = 0; T < be; T += w) {
      const J = Math.min(be, T + w), Z = [], le = [];
      for (let we = T; we <= J; we++)
        Z.push(...O(we));
      for (let we = 0; we < J - T; we++)
        for (let de = 0; de < he; de++) {
          const Se = (de + 1) % he, je = we * he + de, Oe = we * he + Se, Le = (we + 1) * he + Se, Be = (we + 1) * he + de;
          le.push([je, Oe, Le], [je, Le, Be]);
        }
      const ae = (J - T) * he;
      for (const [we, de, Se] of E)
        le.push([Se, de, we], [ae + we, ae + de, ae + Se]);
      let fe = 0;
      for (const we of le)
        for (let de = 1; de + 1 < we.length; de++) {
          const [Se, je, Oe] = [Z[we[0]], Z[we[de]], Z[we[de + 1]]];
          fe += Se[0] * (je[1] * Oe[2] - je[2] * Oe[1]) - Se[1] * (je[0] * Oe[2] - je[2] * Oe[0]) + Se[2] * (je[0] * Oe[1] - je[1] * Oe[0]);
        }
      if (fe < 0)
        for (const we of le)
          we.reverse();
      v.push(`polyhedron(${JSON.stringify(Z.map((we) => we.map((de) => C === 6 ? Number($e(de)) : Number(de.toFixed(C)) + 0)))}, ${JSON.stringify(le)})`);
    }
    return v.length === 1 ? v[0] : `union(${v.join(", ")})`;
  }
  function xe(f, u) {
    const C = f.reduce((Z, le) => Z + le.length, 0), k = Math.max(6, Math.min(24, Math.floor(190 / (Math.max(1, C) * Math.max(0.5, u.turns)))));
    if (f.length === 1)
      return pe(f[0], u, 6, k);
    const ie = (Z, le) => {
      let ae = !1;
      for (let fe = 0, we = le.length - 1; fe < le.length; we = fe++) {
        const [de, Se] = le[fe], [je, Oe] = le[we];
        Se > Z[1] != Oe > Z[1] && Z[0] < (je - de) * (Z[1] - Se) / (Oe - Se) + de && (ae = !ae);
      }
      return ae;
    }, he = [], be = [];
    for (let Z = 0; Z < f.length; Z++) {
      let le = 0;
      for (let ae = 0; ae < f.length; ae++)
        Z !== ae && ie(f[Z][0], f[ae]) && le++;
      le % 2 === 0 ? he.push(f[Z]) : be.push(f[Z]);
    }
    if (!he.length)
      return pe(f[0], u, 6, k);
    const w = he.map((Z) => pe(Z, u, 6, k)), O = w.length === 1 ? w[0] : `union(${w.join(", ")})`;
    if (!be.length)
      return O;
    const v = Math.min(5e-3, Math.max(1e-3, u.turns * 2e-3)), E = { radius: u.radius, pitch: u.pitch, turns: u.turns + 2 * v, start: u.start - 2 * Math.PI * v }, T = be.map((Z) => pe(Z.map(([le, ae]) => [le, ae - u.pitch * v]), E, 6, k)), J = T.length === 1 ? T[0] : `union(${T.join(", ")})`;
    return `subtract(${O}, ${J})`;
  }
  function Ie(f, u) {
    const C = 2 * Math.PI, k = (w) => (w % C + C) % C, ie = f.map((w, O) => {
      const v = ua(w), E = ye(w) > 0, T = (ae) => k(Math.atan2(ae[1] - v[1], ae[0] - v[0])), J = E ? w : w.slice().reverse(), Z = new Set(E ? u[O] : u[O].map((ae) => w.length - 1 - ae)), le = J.map(T);
      return { points: J, corners: Z, angles: le, seen: J.every((ae, fe) => {
        const we = k(le[(fe + 1) % J.length] - le[fe]);
        return we > 1e-9 && we < Math.PI;
      }) };
    });
    if (ie.some((w) => !w.seen))
      return;
    const he = [];
    for (const w of ie)
      for (const O of w.corners)
        he.some((v) => Math.abs(k(v - w.angles[O] + Math.PI) - Math.PI) < 1e-6) || he.push(w.angles[O]);
    if (he.sort((w, O) => w - O), he.length < 3 || he.length > 256)
      return;
    const be = ie.map(({ points: w, corners: O, angles: v }) => {
      const E = [], T = [], J = [];
      he.forEach((le, ae) => {
        const fe = k(he[(ae + 1) % he.length] - le) || C;
        T.push(E.length);
        const we = v.findIndex((de) => Math.abs(k(de - le + Math.PI) - Math.PI) < 1e-6);
        if (we >= 0)
          E.push(w[we]), J.push(we);
        else {
          const de = v.findIndex((We, Ae) => k(le - We) < k(v[(Ae + 1) % v.length] - We)), Se = w[de], je = w[(de + 1) % w.length], Oe = [-Math.sin(le), Math.cos(le)], Le = ua(w), Be = (Se[0] - Le[0]) * Oe[0] + (Se[1] - Le[1]) * Oe[1], yt = (je[0] - Le[0]) * Oe[0] + (je[1] - Le[1]) * Oe[1], Ge = Be / (Be - yt);
          E.push(Se.map((We, Ae) => We + (je[Ae] - We) * Ge)), J.push(de + Ge);
        }
        v.map((de, Se) => ({ i: Se, d: k(de - le) })).filter((de) => de.d > 1e-6 && de.d < fe - 1e-6 && !O.has(de.i)).sort((de, Se) => de.d - Se.d).forEach((de) => {
          E.push(w[de.i]), J.push(de.i);
        });
      });
      const Z = w.length;
      return { ring: E, marks: T, at: J.map((le) => le % Z) };
    });
    return { rings: be.map((w) => w.ring), starts: be.map((w) => w.marks), at: be.map((w) => w.at) };
  }
  function ke(f, u, C, k) {
    const ie = u.map((v, E) => v.map((T) => [f[E][T][0], f[E][T][1], f[E][T][2]])), he = !C && ie[0].length > 2 ? Ic(ie) : ie, be = ie[0].length, w = f.map((v, E) => {
      const T = he[E].map((Z) => ie[E].indexOf(Z)), J = (T[1] - T[0] + be) % be === 1;
      return T.map((Z, le) => {
        const ae = u[E][J ? Z : T[(le + 1) % be]], fe = u[E][J ? (Z + 1) % be : Z], we = (fe - ae + v.length) % v.length || v.length, de = Array.from({ length: we + 1 }, (Se, je) => {
          const Oe = (ae + je) % v.length;
          return { p: v[Oe], f: je / we, w: C?.[E][Oe] };
        });
        if (C && we > 1) {
          const Se = k[E], je = de[0].w, Oe = (Be) => ((Be - je) % Se + Se) % Se || 0, Le = Oe(de[we].w) || Se;
          for (const Be of de.slice(1, -1))
            Be.f = Oe(Be.w) / Le;
        }
        return J ? de : de.reverse().map((Se) => ({ ...Se, f: 1 - Se.f }));
      });
    }), O = (v, E) => {
      let T = 0;
      for (; T < v.length - 2 && v[T + 1].f <= E + 1e-12; )
        T++;
      const J = (E - v[T].f) / (v[T + 1].f - v[T].f);
      return J < 1e-9 ? v[T].p : v[T].p.map((Z, le) => Z + (v[T + 1].p[le] - Z) * J);
    };
    return w.map((v) => v.flatMap((E, T) => {
      const J = Math.max(...w.map((Z) => Z[T].length - 1));
      return Array.from({ length: J }, (Z, le) => O(E, le / J));
    }));
  }
  function Ne(f, u, C) {
    const k = la(f, "closest");
    if (!k)
      return g("loft sections that the polar rule cannot match");
    const ie = [], he = [], be = (T) => ie.push([...T]) - 1, w = k.map((T) => T.map(be)), O = w[0].length;
    for (let T = 0; T + 1 < k.length; T++)
      for (let J = 0; J < O; J++) {
        const Z = (J + 1) % O, le = w[T][J], ae = w[T][Z], fe = w[T + 1][Z], we = w[T + 1][J];
        if (yu(ie[le], ie[ae], ie[fe], ie[we])) {
          const de = be([0, 1, 2].map((Se) => (ie[le][Se] + ie[ae][Se] + ie[fe][Se] + ie[we][Se]) / 4));
          he.push([le, ae, de], [ae, fe, de], [fe, we, de], [we, le, de]);
        } else
          he.push([le, ae, fe], [le, fe, we]);
      }
    const v = (T, J, Z) => {
      const le = be(J ?? [0, 1, 2].map((ae) => T.reduce((fe, we) => fe + ie[we][ae], 0) / T.length));
      for (let ae = 0; ae < O; ae++) {
        const fe = [T[ae], T[(ae + 1) % O], le];
        he.push(Z ? fe.reverse() : fe);
      }
    };
    if (v(w[0], u, !0), v(w.at(-1), C, !1), ie.length > 512 || he.length > 512)
      return g("loft over the CAD Script polyhedron limits");
    let E = 0;
    for (const [T, J, Z] of he) {
      const [le, ae, fe] = [ie[T], ie[J], ie[Z]];
      E += le[0] * (ae[1] * fe[2] - ae[2] * fe[1]) - le[1] * (ae[0] * fe[2] - ae[2] * fe[0]) + le[2] * (ae[0] * fe[1] - ae[1] * fe[0]);
    }
    if (E < 0)
      for (const T of he)
        T.reverse();
    return `polyhedron(${JSON.stringify(ie.map((T) => T.map((J) => Number($e(J)))))}, ${JSON.stringify(he)})`;
  }
  function Fe(f, u, C) {
    const k = () => g("sweep along a rail other than an exact helix");
    if (C.section !== void 0 || C.spine !== void 0 && C.spine !== "polyline" && C.spine !== "smooth" || C.transitionMode !== void 0 && C.transitionMode !== "right" && C.transitionMode !== "round" || !Array.isArray(u))
      return k();
    const ie = (Ee, Te, tt = 1) => Ee.map((rt, Qe) => rt + Te[Qe] * tt), he = (Ee, Te) => Ee.reduce((tt, rt, Qe) => tt + rt * Te[Qe], 0), be = (Ee) => Math.hypot(...Ee), w = (Ee) => Ee.map((Te) => Te / be(Ee)), O = (Ee, Te) => [Ee[1] * Te[2] - Ee[2] * Te[1], Ee[2] * Te[0] - Ee[0] * Te[2], Ee[0] * Te[1] - Ee[1] * Te[0]], v = u.map((Ee) => K(Ee)), E = j(C.bendRadius ?? 0);
    if (v.length < 2 || v.length > 256)
      return k();
    if (C.spine === "smooth" && v.length > 2)
      return g("sweep along a smooth rail");
    if (be(v[0]) > 1e-9)
      return g("sweep along a rail that does not start at the origin");
    const T = v.slice(1).map((Ee, Te) => ie(Ee, v[Te], -1));
    T.some((Ee) => be(Ee) < 1e-9) && S(p("A kernelCAD rail needs distinct points"));
    const J = T.map(w), Z = !f.circle && !f.expression && f.contours.length === 1 && z.has(f.contours[0]) ? f.contours[0] : void 0, le = Z ? Math.hypot(Z[0][0], Z[0][1]) : 0, fe = !!Z && le > 0 && Z.every((Ee, Te) => {
      const tt = Z[(Te + 1) % Z.length], rt = Math.abs(Ee[0] * tt[1] - Ee[1] * tt[0]) / le ** 2;
      return Math.abs(Math.hypot(Ee[0], Ee[1]) - le) < 1e-9 * le && rt < Math.sin(Math.PI / 12) && Ee[0] * tt[0] + Ee[1] * tt[1] > 0;
    }) ? le : f.circle && Math.hypot(f.circle.cx, f.circle.cy) < 1e-9 ? f.circle.r : void 0, we = Math.abs(J[0][2]) > 1 - 1e-12, de = (Ee) => Math.max(96, Math.min(256, Math.ceil(12 * Math.PI / Ee))), Se = 0.2, je = (Ee, Te, tt) => {
      const rt = he(Te, tt), Qe = O(Te, tt), $t = be(Qe);
      if ($t < 1e-12)
        return Ee;
      const Lt = Qe.map((en) => en / $t);
      return ie(ie(Ee.map((en) => en * rt), O(Lt, Ee), $t), Lt, he(Lt, Ee) * (1 - rt));
    };
    let Oe = [0, 0];
    if (fe === void 0 && !f.ring && !we) {
      if (f.expression || f.contours.length !== 1)
        return g("sweep of a profile with holes to the side");
      const Ee = f.contours[0], Te = z.get(Ee)?.map((tt) => Ee[tt]) ?? Ee;
      Oe = f.circle ? [f.circle.cx, f.circle.cy] : [0, 1].map((tt) => Te.reduce((rt, Qe) => rt + Qe[tt], 0) / Te.length);
    }
    const Le = J[0].map((Ee) => -Ee), Be = (Ee) => we ? Ee : je(Ee, [0, 0, 1], Le);
    let yt = Be([1, 0, 0]), Ge = Be([0, 1, 0]), We = ie([Oe[0], Oe[1], 0], Be([-Oe[0], -Oe[1], 0]));
    const Ae = he(We, J[0]);
    We = ie(We, J[0], -Ae);
    const Ce = f.contours[0]?.length && !f.expression ? f.contours.flat() : void 0, Ve = (Ee) => ie(ie(We, yt, Ee[0]), Ge, Ee[1]), Re = fe ?? f.ring?.outer ?? (Ce ? Math.max(...Ce.map((Ee) => be(Ve(Ee)))) : void 0), qe = (Ee, Te, tt, rt, Qe) => `affine([${[0, 1, 2].flatMap(($t) => [Te[$t], tt[$t], rt[$t], Ee[$t]]).map(($t) => Ar(Math.abs($t) < 1e-15 ? 0 : $t)).join(", ")}], ${Qe})`, ft = (Ee) => {
      const Te = w(O(Ee, Math.abs(Ee[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
      return [Te, O(Ee, Te)];
    }, Rt = T.map((Ee, Te) => [Te ? 0 : Ae, be(Ee) + (Te === T.length - 1 ? Ae : 0)]), Cn = T.map(() => 0), zr = T.map(() => []), In = [], Ur = [], Rn = 4 * ((Re ?? 0) + Math.abs(Ae) + T.reduce((Ee, Te) => Ee + be(Te), 0)), Jr = fe === void 0 ? N(f) : `circle2d(${$e(fe)}, ${ot.defaultSegments})`;
    Ur.push({ x: yt, y: Ge, at: We });
    for (let Ee = 1; Ee < T.length; Ee++) {
      const Te = J[Ee - 1], tt = J[Ee], rt = Math.acos(Math.max(-1, Math.min(1, he(Te, tt)))), Qe = Ur[Ee - 1];
      if (Ur.push({ x: je(Qe.x, Te, tt), y: je(Qe.y, Te, tt), at: je(Qe.at, Te, tt) }), rt < 1e-9)
        continue;
      if (Math.PI - rt < 0.02)
        return g("sweep rail that turns back on itself");
      if (Re === void 0)
        return g("sweep of a combined profile round a corner");
      const $t = w(ie(tt, Te, -he(Te, tt))), Lt = $t.map((kt) => -kt), en = O(Lt, Te), yr = (kt) => `affine2d(${[he(Qe.x, Lt), he(Qe.y, Lt), kt + he(Qe.at, Lt), he(Qe.x, en), he(Qe.y, en), he(Qe.at, en)].map((an) => Ar(Math.abs(an) < 1e-15 ? 0 : an)).join(", ")}, ${Jr})`, Hn = fe !== void 0;
      if (E > 0 && rt >= 0.08) {
        E <= (Hn ? fe : Ce ? Math.max(...Ce.map((an) => he(ie(ie(Qe.at, Qe.x, an[0]), Qe.y, an[1]), $t))) : Re) && S(p("The kernelCAD bend radius must be larger than the pipe"));
        const kt = E * Math.tan(rt / 2);
        Cn[Ee - 1] += kt, Cn[Ee] += kt, Rt[Ee - 1][1] -= kt, Rt[Ee][0] += kt, In.push(qe(ie(ie(v[Ee], Te, -kt), $t, E), Lt, Te, en, `revolve(${Hn ? `move2d(${$e(E)}, 0, ${Jr})` : yr(E)}, ${$e(rt * 180 / Math.PI)}, ${de(rt)})`));
      } else if (C.transitionMode === "round" && rt >= Se) {
        if (!Ce && fe === void 0 && !f.ring)
          return k();
        (Hn || !Ce || Ce.some((kt) => he(ie(ie(Qe.at, Qe.x, kt[0]), Qe.y, kt[1]), Lt) > 1e-9)) && In.push(qe(v[Ee], Lt, Te, en, `revolve(intersect2d(${Hn ? Jr : yr(0)}, move2d(${$e(Rn / 2)}, 0, rectangle2d(${$e(Rn)}, ${$e(2 * Rn)}, true))), ${$e(rt * 180 / Math.PI)}, ${de(rt)})`));
      } else {
        const kt = w(ie(Te, tt)), an = Re * Math.tan(rt / 2) + Re / 10, Vr = (br) => {
          const [tl, nl] = ft(br);
          return qe(ie(v[Ee], br, Rn / 2), tl, nl, br, `box(${$e(Rn)}, ${$e(Rn)}, ${$e(Rn)})`);
        };
        Rt[Ee - 1][1] += an, Rt[Ee][0] -= an, zr[Ee - 1].push(Vr(kt)), zr[Ee].push(Vr(kt.map((br) => -br)));
      }
    }
    return T.some((Ee, Te) => Cn[Te] > be(Ee) + 1e-9) && S(p("A leg of the kernelCAD rail is too short for its bends")), T.forEach((Ee, Te) => {
      const [tt, rt] = Rt[Te], Qe = rt - tt;
      if (Qe < 1e-9)
        return;
      const { x: $t, y: Lt, at: en } = Ur[Te], yr = O($t, Lt), Hn = he(yr, J[Te]) > 0, kt = fe !== void 0 ? (() => {
        const [an, Vr] = ft(J[Te]);
        return qe(ie(v[Te], J[Te], (tt + rt) / 2), an, Vr, J[Te], `cylinder(${$e(fe)}, ${$e(Qe)})`);
      })() : qe(ie(ie(v[Te], en), J[Te], Hn ? tt : rt), $t, Lt, yr, `extrudeProfile(${$e(Qe)}, ${Jr})`);
      In.push(zr[Te].length ? `subtract(${kt}, ${zr[Te].join(", ")})` : kt);
    }), ce(In.length === 1 ? In[0] : `union(${In.join(", ")})`, void 0, In.length === 1 ? void 0 : { kind: "union", items: In });
  }
  const Je = { xy: [0, 0, 1], xz: [0, 1, 0], yz: [1, 0, 0] };
  function He(f, u) {
    if (typeof f == "string" && Je[f])
      return { normal: Je[f], origin: [0, 0, 0] };
    if (A(f) && typeof f.plane == "string" && Je[f.plane] && Object.keys(f).every((C) => C === "plane" || C === "offset")) {
      const C = Je[f.plane], k = j(f.offset ?? 0);
      return { normal: C, origin: C.map((ie) => ie * k) };
    }
    if (u === "mirror" && A(f) && f.normal !== void 0 && Object.keys(f).every((C) => C === "normal" || C === "origin")) {
      const C = K(f.normal);
      return Math.hypot(...C) < 1e-12 && S(p("Transform axis must be nonzero")), { normal: C, origin: K(f.origin) };
    }
    return g(`${u} plane`);
  }
  const _e = (f, { normal: u, origin: C }) => C.every((k) => k === 0) ? `mirror(${st(u)}, ${f.source})` : `move(${st(C)}, mirror(${st(u)}, move(${st(C.map((k) => -k))}, ${f.source})))`, Ye = (f, u, C, k) => f.expression ? new at([], void 0, C(f.expression)) : new at(f.contours.map((ie) => {
    const he = ie.map(u), be = z.get(ie);
    return be && z.set(he, be), he;
  }), f.circle && k?.(f.circle));
  function Mt(f, u, C, k) {
    const ie = ue(C, k === "extrude" ? ["twistAngle", "taperDeg", "symmetric", "faceLabels"] : ["twistAngle", "faceLabels"], k), he = j(ie.twistAngle ?? 0), be = j(ie.taperDeg ?? 0), w = ie.symmetric === !0;
    if (u <= 0 && S(p("Expected a positive kernelCAD extrusion depth")), (he !== 0 || w) && be !== 0 || he !== 0 && w)
      return g(`${k} with two of twistAngle, taperDeg and symmetric`);
    let O;
    if (be !== 0) {
      Math.abs(be) >= 90 && S(p("Expected a kernelCAD taper between -90 and 90 degrees"));
      const E = u * Math.tan(be * Math.PI / 180);
      if (f.circle) {
        const T = f.circle.r - E;
        T <= 0 && S(p("The kernelCAD taper closes the profile")), O = `move(${st([f.circle.cx, f.circle.cy, u / 2])}, frustum(${$e(f.circle.r)}, ${$e(T)}, ${$e(u)}))`;
      } else {
        if (f.expression || f.contours.length !== 1 || f.contours[0].length > 256)
          return g(`${k} taperDeg of a profile with holes`);
        const T = jf(f.contours[0], E);
        if (!T)
          return S(p("The kernelCAD taper closes the profile"));
        O = `loft([[${f.contours[0].map((J) => st([J[0], J[1], 0])).join(", ")}], [${T.map((J) => st([J[0], J[1], u])).join(", ")}]])`;
      }
    } else
      O = he === 0 ? `extrudeProfile(${$e(u)}, ${N(f)})` : `extrudeProfile(${$e(u)}, ${N(f)}, ${$e(he)}, ${Math.min(4096, Math.max(1, Math.ceil(Math.abs(he))))})`;
    const v = ce(w ? `move(${st([0, 0, -u / 2])}, ${O})` : O);
    for (const { name: E, from: T, to: J } of f.labels) {
      const Z = (le, ae) => [0, 1].map((fe) => le(T[fe], J[fe]) + ae);
      b.push({ origin: v.source, name: E, edges: { within: { min: [...Z(Math.min, -1e-3), -1e-3], max: [...Z(Math.max, 1e-3), u + 1e-3] } } });
    }
    return wt(v.source, ie.faceLabels), v;
  }
  function wt(f, u) {
    if (u !== void 0) {
      if (!A(u))
        return g("faceLabels");
      for (const [C, k] of Object.entries(u))
        b.push({ origin: f, name: C, face: Ut(k, "faceLabels") });
    }
  }
  function nt(f, u) {
    if (Fn.test(f.source))
      return g(`${u} after a fillet, chamfer, shell or draft`);
    let C;
    try {
      C = hn({ version: Or, language: "brickwright-cad-script", parameters: {}, source: ro(f.source) }).shape;
    } catch {
      return g(`${u} of a part over the CAD Script limits`);
    }
    const k = zo(C);
    return [...k.min, ...k.max].some((ie) => ie === void 0) ? g(`${u} of a cut or intersected solid whose bounds are not certain`) : { min: k.min, max: k.max };
  }
  const Ht = { top: [2, 1, 0, 1], bottom: [2, -1, 0, 1], front: [1, -1, 0, 2], back: [1, 1, 0, 2], left: [0, -1, 1, 2], right: [0, 1, 1, 2] }, Qt = (f, u, C, k) => k ? !1 : n.features ? !0 : g(typeof C == "string" && C in Ht ? `shape.${u} on a solid other than a box or cylinder` : `${u} face ${typeof C == "string" ? C : "selector"}`);
  function Sn(f, u) {
    if (typeof u != "string" || !f.frame)
      return;
    const C = b.filter((E) => E.name === u && E.face && Es(f.source, E.origin, c)), k = C.length === 1 ? C[0].face : void 0, ie = k && "side" in k ? k.side : u, he = Ht[ie];
    if (!he)
      return;
    const [be, w, O, v] = he;
    return { frame: f.frame, n: be, sign: w, ua: O, va: v };
  }
  const Fr = (f, u, C) => f === 2 ? u > 0 ? C : `axisRotate([1, 0, 0], 180, ${C})` : f === 1 ? `axisRotate([1, 0, 0], ${u > 0 ? -90 : 90}, ${C})` : u > 0 ? `axisRotate([1, 1, 1], 120, ${C})` : `axisRotate([0, 0, 1], 90, axisRotate([1, 0, 0], -90, ${C}))`, An = (f, u, C, k) => Array.from({ length: k }, (ie, he) => [f + C * Math.cos(2 * Math.PI * he / k), u + C * Math.sin(2 * Math.PI * he / k)]), Yc = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] }, Wn = (f, u) => {
    if (typeof f == "string") {
      const k = /^([+-]?)([xyz])$/i.exec(f);
      return k ? Yc[k[2].toUpperCase()].map((ie) => k[1] === "-" ? -ie : ie) : g(`${u} ${f}`);
    }
    const C = K(f);
    return Math.hypot(...C) < 1e-12 && S(p("Transform axis must be nonzero")), C;
  }, ti = (f) => {
    const u = ["atX", "atY", "atZ"].map((C) => f[C] === void 0 ? void 0 : j(f[C]));
    return u.some((C) => C !== void 0) ? { at: u } : {};
  }, gr = (f, u) => f[u] === void 0 ? {} : { [u]: j(f[u]) }, Gc = { PLANE: "plane", CYLINDER: "cylinder", CYLINDRE: "cylinder", CONE: "cone", SPHERE: "sphere", TORUS: "torus" };
  function Ut(f, u) {
    if (f instanceof It)
      return f.target !== "face" && f.target !== "any" ? g(`${u} face by a query for ${f.target}s`) : { query: f.ast };
    if (typeof f == "string") {
      if (f in Ht)
        return { side: f };
      const be = /^@kc\[([^/\]]+)\/(?:face|edge)\/([^/\]]+)\]$/.exec(f), w = /^([A-Za-z][\w-]*)\.(.+)$/.exec(f);
      return be ? { label: be[2], ...be[1] === "base" ? {} : { owner: be[1] } } : w ? { label: w[2], owner: w[1] } : /^[\w-]+$/.test(f) ? { label: f } : g(`${u} at the named face '${f}'`);
    }
    const C = A(f) ? ue(f, ["atX", "atY", "atZ", "containsPoint", "byNormal", "parallelTo", "parallel", "extreme", "minArea", "maxArea", "ofSurfaceType", "tolerance"], `${u} face`) : g(`${u} face`), k = C.parallelTo ?? C.parallel, ie = { XY: [0, 0, 1], XZ: [0, 1, 0], YZ: [1, 0, 0] }, he = C.ofSurfaceType === void 0 ? void 0 : Gc[String(C.ofSurfaceType)] ?? g(`${u} face of type ${String(C.ofSurfaceType)}`);
    return {
      ...ti(C),
      ...C.containsPoint === void 0 ? {} : { contains: K(C.containsPoint) },
      ...C.byNormal === void 0 ? {} : { normal: Wn(C.byNormal, `${u} face normal`) },
      ...k === void 0 ? {} : { parallel: typeof k == "string" && ie[k] || Wn(k, `${u} face`) },
      ...C.extreme === void 0 ? {} : { extreme: Wn(C.extreme, `${u} face`) },
      ...gr(C, "minArea"),
      ...gr(C, "maxArea"),
      ...gr(C, "tolerance"),
      ...he ? { surface: he } : {}
    };
  }
  const Wc = { LINE: "line", CIRCLE: "circle", ELLIPSE: "ellipse" };
  function Ao(f, u, C) {
    if (f === void 0)
      return { all: !0 };
    if (f instanceof It)
      return f.target === "edge" ? { query: f.ast } : { faces: [Ut(f, u)] };
    if (f instanceof da)
      return C && f.shape.source === C.source ? f.edges : g(`${u} edges selected on another shape`);
    if (typeof f == "string")
      return { faces: [Ut(f, u)] };
    if (!A(f))
      return g(`${u} edges chosen by a query object or an earlier selection`);
    if ("face" in f)
      return ue(f, ["face"], `${u} edges`), { faces: (Array.isArray(f.face) ? f.face : [f.face]).map((v) => Ut(v, u)) };
    const k = ue(f, ["atX", "atY", "atZ", "near", "within", "parallel", "parallelTo", "perpendicular", "perpendicularTo", "convex", "concave", "ofCurveType", "tolerance", "angleTolerance", "ofFace"], `${u} edges`), ie = k.parallel ?? k.parallelTo, he = k.perpendicular ?? k.perpendicularTo, be = k.ofCurveType === void 0 ? void 0 : Wc[String(k.ofCurveType)] ?? g(`${u} edges of type ${String(k.ofCurveType)}`);
    for (const v of ["convex", "concave"])
      if (k[v] !== void 0 && typeof k[v] != "boolean")
        return g(`${u} edges option ${v}`);
    const w = k.convex !== void 0 ? k.convex : k.concave !== void 0 ? !k.concave : void 0;
    if (k.convex !== void 0 && k.concave !== void 0 && k.convex === k.concave)
      return g(`${u} edges both convex and concave`);
    let O;
    if (k.within !== void 0) {
      const v = ue(k.within, ["min", "max", "xMin", "xMax", "yMin", "yMax", "zMin", "zMax"], `${u} edges within`), E = (T, J) => v[T] !== void 0 ? K(v[T]) : ["x", "y", "z"].map((Z) => v[Z + J] === void 0 ? void 0 : j(v[Z + J]));
      O = { min: E("min", "Min"), max: E("max", "Max") };
    }
    return {
      ...ti(k),
      ...ie === void 0 ? {} : { parallel: Wn(ie, `${u} edges along`) },
      ...he === void 0 ? {} : { perpendicular: Wn(he, `${u} edges across`) },
      ...w === void 0 ? {} : { convex: w },
      ...be ? { curve: be } : {},
      ...gr(k, "tolerance"),
      ...gr(k, "angleTolerance"),
      ...O ? { within: O } : {},
      ...k.ofFace === void 0 ? {} : { ofFace: Ut(k.ofFace, u) }
    };
  }
  function Xc(f, u, C) {
    const k = `shape.${u}`, ie = e.slice(0, s).split(`
`).length, he = (O) => {
      const v = j(O);
      return v >= 0.01 && v <= 1e4 || S(p("Fillet and chamfer sizes must be between 0.01 and 10000 mm")), v;
    };
    if (u === "draft") {
      const O = ue(C[1], ["face", "neutralPlane", "pullDir"], k), v = j(C[0]);
      if (Math.abs(v) >= 0.01 && Math.abs(v) <= 89 || S(p("The draft angle must be between 0.01 and 89 degrees, or negative to tilt the other way")), O.face === void 0)
        return g(`${k} without a face`);
      c.push({ operation: u, source: f.source, line: ie, draft: { angle: v, faces: (Array.isArray(O.face) ? O.face : [O.face]).map((E) => Ut(E, k)), ...O.neutralPlane === void 0 ? {} : { neutral: Ut(O.neutralPlane, k) }, ...O.pullDir === void 0 ? {} : { pull: Wn(O.pullDir, `${k} pull direction`) } } });
    } else if (u === "shell") {
      const O = ue(C[1], ["face", "direction", "closed"], k);
      if (O.direction !== void 0 && O.direction !== "inward" && O.direction !== "outward")
        return g(`${k} direction ${String(O.direction)}`);
      if (O.face === void 0 != (O.closed === !0))
        return g(`${k} without an open face`);
      c.push({ operation: u, source: f.source, wall: he(C[0]), open: O.face === void 0 ? [] : (Array.isArray(O.face) ? O.face : [O.face]).map((v) => Ut(v, k)), ...O.direction === "outward" ? { outward: !0 } : {}, line: ie });
    } else if (Array.isArray(C[0])) {
      const O = u === "fillet" ? "radius" : "distance";
      C[0].length || S(p("Expected a bounded kernelCAD array")), c.push({ operation: u, source: f.source, line: ie, groups: C[0].map((v) => {
        const E = ue(v, ["edges", O], `${k} group`);
        return { size: he(E[O]), edges: Ao(E.edges, k, f) };
      }) });
    } else {
      if (A(C[0]) || u === "fillet" && C.length > 2)
        return g(`${k} with a radius that changes along the edge`);
      let O;
      if (C[2] !== void 0) {
        const v = ue(C[2], ["distance2", "angleDeg", "face"], k);
        if (v.distance2 === void 0 == (v.angleDeg === void 0))
          return g(`${k} without one second leg`);
        const E = v.face ?? (typeof C[1] == "string" ? C[1] : A(C[1]) && Object.keys(C[1]).length === 1 ? C[1].face : void 0);
        if (E === void 0 || Array.isArray(E))
          return g(`${k} with two legs and no face to measure on`);
        O = { ...v.distance2 !== void 0 ? { distance2: he(v.distance2) } : { angle: j(v.angleDeg) }, on: Ut(E, k) };
      }
      c.push({ operation: u, source: f.source, line: ie, groups: [{ size: he(C[0]), edges: Ao(C[1], k, f) }], ...O ? { leg: O } : {} });
    }
    c.length > 64 && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit");
    const be = c.at(-1).groups, w = u !== "shell" && u !== "draft" && be?.length === 1 && ("all" in be[0].edges || Object.keys(be[0].edges).every((O) => ["parallel", "convex", "tolerance", "angleTolerance"].includes(O)));
    return ce(Jo(c.length - 1), f.color, void 0, w ? f.frame : void 0);
  }
  function ni(f, u) {
    return c.push({ operation: u.pad ? "pad" : "cut", source: f.source, line: e.slice(0, s).split(`
`).length, place: u }), c.length > 64 && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), ce(Jo(c.length - 1), f.color, void 0, u.pad ? void 0 : f.frame);
  }
  const En = (f) => f instanceof It ? f : g("query argument");
  function Eo(f, u, C) {
    const k = (be) => typeof be == "string" ? be : g(`query ${f} argument`), ie = (be) => new It("any", be), he = (be) => be === void 0 ? {} : { kind: oa.find((w) => w === be) ?? g("query kind") };
    if (C) {
      if (f === "asLenient")
        return new It(C.target, C.ast, !0);
      if (f === "toString")
        return zf(C);
      if (f === "toJSON")
        return G({ _kind: "kc.query", target: C.target, ast: C.ast, ...C.lenient ? { lenient: !0 } : {} });
      if (f === "nth")
        return new It(C.target, { op: "nthElement", query: C.ast, index: j(u[0]) }, C.lenient);
      const be = En(u[0]).ast;
      return new It(C.target, f === "minus" ? { op: "subtraction", a: C.ast, b: be } : { op: f === "and" ? "intersection" : "union", queries: [C.ast, be] }, C.lenient);
    }
    if (oa.some((be) => be === f))
      return Bf(f, u.map(En));
    switch (f) {
      case "nothing":
        return ie({ op: "nothing" });
      case "everything": {
        const be = he(u[0]).kind;
        return be ? new It(be, { op: "everything", kind: be }) : g("query kind");
      }
      case "createdBy":
      case "newSince":
      case "derivedFrom":
        return ie({ op: f, id: k(u[0]), ...he(u[1]) });
      case "ownedByPart":
        return ie({ op: f, query: En(u[0]).ast });
      case "ownerPart":
        return new It("part", { op: f, query: En(u[0]).ast });
      case "union":
      case "intersection": {
        const be = u.map(En);
        return be.length ? new It(be[0].target, { op: f, queries: be.map((w) => w.ast) }) : g(`query ${f} of nothing`);
      }
      case "subtraction": {
        const [be, w] = [En(u[0]), En(u[1])];
        return new It(be.target, { op: f, a: be.ast, b: w.ast });
      }
      case "containsPoint":
        return ie({ op: f, query: { op: "nothing" }, point: K(u[0]) });
      case "closestTo":
        return ie({ op: f, query: { op: "nothing" }, point: K(u[0]), ...u[1] === void 0 ? {} : { k: j(u[1]) } });
      case "geometryType":
        return ie({ op: f, query: { op: "nothing" }, geomType: k(u[0]) });
      case "withLabel":
        return ie({ op: f, query: { op: "nothing" }, label: k(u[0]) });
      case "withFeatureName":
        return ie({ op: f, query: { op: "nothing" }, name: k(u[0]) });
      case "nthElement": {
        const be = En(u[0]);
        return new It(be.target, { op: f, query: be.ast, index: j(u[1]) });
      }
      case "fromString":
        return ie({ op: f, ref: k(u[0]) });
      default:
        return g(`query ${f}`);
    }
  }
  const Br = (f) => f instanceof It ? Br(Eo("toJSON", [], f)) : Array.isArray(f) ? f.map(Br) : A(f) ? Object.fromEntries(Object.entries(f).map(([u, C]) => [u, Br(C)])) : f == null || ["number", "string", "boolean"].includes(typeof f) ? f : g("JSON.stringify of a shape"), ri = /* @__PURE__ */ new Map();
  function Zc(f) {
    const u = ue(f[1], ["thickness", "kFactor", "faceLabels"], "sheetMetal");
    if (!(f[0] instanceof at))
      return g("sheetMetal of something other than a closed profile");
    const C = j(u.kFactor);
    C >= 0 && C <= 1 || S(p("The K-factor must be between 0 (inside) and 1 (outside)."));
    const k = Mt(f[0], j(u.thickness), void 0, "sheetMetal");
    return ri.set(k.source, C), k;
  }
  function Hc(f, u) {
    const C = e.slice(0, s).split(`
`).length;
    if (!A(u[0]) || Object.keys(u[0]).length !== 1 || u[0].atX === void 0 && u[0].atY === void 0)
      return g("shape.bend at something other than { atX } or { atY }");
    const k = u[0].atX !== void 0 ? "x" : "y", ie = j(u[0].atX ?? u[0].atY), he = j(u[1]), be = j(u[2]);
    let w = f.source, O = !0;
    for (let E = Fn.exec(w); E; E = Fn.exec(w)) {
      const T = c[Number(E[1])];
      T.bend && (O = !1), w = T.source;
    }
    const v = [...ri].filter(([E]) => w.includes(E));
    return v.length !== 1 ? g("shape.bend of something other than one sheetMetal() blank") : (c.push({ operation: "bend", source: f.source, line: C, bend: { axis: k, at: ie, angle: he, radius: be, kFactor: v[0][1], first: O } }), c.length > 64 && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), ce(Jo(c.length - 1), f.color));
  }
  function gt(f, u) {
    ++r > ot.callDepth && S(p("kernelCAD call depth exceeded"), void 0, "resource-limit");
    try {
      if (f instanceof Sr) {
        const w = new jn(f.scope);
        if (f.node.id && w.values.set(f.node.id.name, f), f.node.params.forEach((v, E) => {
          v.type === "RestElement" ? W(v.argument, u.slice(E), w) : W(v, u[E], w);
        }), f.node.body.type !== "BlockStatement")
          return Y(f.node.body, w);
        const O = se(f.node.body.body, w);
        return O instanceof Wo ? O.value : void 0;
      }
      if (!(f instanceof ct))
        return g("call target");
      const C = f.path, k = f.receiver;
      if (C.startsWith("Math.")) {
        const O = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, trunc: Math.trunc, sign: Math.sign, min: Math.min, max: Math.max, pow: Math.pow, hypot: Math.hypot, exp: Math.exp, log: Math.log, log2: Math.log2, log10: Math.log10, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh }[C.slice(5)];
        if (!O)
          return g(C);
        if ((C === "Math.min" || C === "Math.max") && u.some((v) => v instanceof Bn)) {
          const v = u.filter((Z) => !(Z instanceof Bn)).map(X), E = u.filter((Z) => Z instanceof Bn), T = C === "Math.min", J = T ? Math.min(...v) : Math.max(...v);
          return v.length && E.every((Z) => T ? Z.lower >= J : Z.upper <= J) ? J : new Bn(T ? Math.min(J, ...E.map((Z) => Z.lower)) : Math.max(J, ...E.map((Z) => Z.lower)), T ? Math.min(J, ...E.map((Z) => Z.upper)) : Math.max(J, ...E.map((Z) => Z.upper)));
        }
        return O(...u.map(X));
      }
      if (C.startsWith("q."))
        return Eo(C.slice(2), u);
      if (C.startsWith("Query."))
        return Eo(C.slice(6), u, k);
      switch (C) {
        case "JSON.stringify":
          return u.length !== 1 ? g("JSON.stringify options") : JSON.stringify(Br(u[0]));
        case "JSON.parse": {
          if (u.length !== 1 || typeof u[0] != "string")
            return g("JSON.parse options");
          let w;
          try {
            w = JSON.parse(u[0]);
          } catch {
            return S(p("kernelCAD source threw an error"));
          }
          return G(w);
        }
        case "spring": {
          const w = ue(u[0], ["length", "coilRadius", "wireRadius", "turns", "axis", "endStyle", "pointsPerTurn"], "spring"), [O, v, E, T] = ["length", "coilRadius", "wireRadius", "turns"].map((Ge) => j(w[Ge])), J = w.axis ?? "Z", Z = O / T;
          if (O > 0 && E > 0 && T > 0 && v > E || S(p("Expected a kernelCAD spring with positive sizes and a wire thinner than its coil")), w.endStyle !== void 0 && w.endStyle !== "open" || !["X", "Y", "Z"].includes(J))
            return g("spring option endStyle or axis");
          const le = Math.atan(Z / (2 * Math.PI * v));
          if (Z * Math.cos(le) <= 2 * E)
            return g("spring whose coils touch");
          const ae = Math.ceil(T * 3 - 1e-9), fe = T / ae, we = Math.max(2, Math.ceil(fe * 24 - 1e-9)), de = (Ge) => Math.sqrt(Ge / Math.sin(Ge)), Se = de(2 * Math.PI * fe / we), je = E * de(Math.PI / 10);
          if (ae > 400)
            return g("spring with more than 133 turns");
          const Oe = Array.from({ length: 20 }, (Ge, We) => {
            const Ae = 2 * Math.PI * We / 20, Ce = v + je * Math.cos(Ae), Ve = -je * Math.sin(Ae) * Math.sin(le), Re = je * Math.sin(Ae) * Math.cos(le);
            return [Math.hypot(Ce, Ve) * Se - v, Re - Z * Math.atan2(Ve, Ce) / (2 * Math.PI)];
          }), Le = pe(Oe, { radius: v, pitch: Z, turns: fe, start: 0 }, 10), Be = Array.from({ length: ae }, (Ge, We) => We ? `move([0, 0, ${Ar(We * fe * Z)}], axisRotate([0, 0, 1], ${Ar(We * fe * 360)}, ${Le}))` : Le), yt = Be.length === 1 ? Le : `union(${Be.join(", ")})`;
          return ce(J === "Z" ? yt : J === "X" ? `axisRotate([0, 1, 0], 90, ${yt})` : `axisRotate([1, 0, 0], -90, ${yt})`);
        }
        case "selectEdges": {
          if (!n.features)
            return g("selectEdges");
          const w = te(u[0]);
          return new da(w, Ao(u[1], "selectEdges", w));
        }
        case "Array": {
          if (u.length !== 1 || typeof u[0] != "number")
            return oe([...u]);
          const w = u[0];
          return (!Number.isInteger(w) || w < 0 || w > ot.arrayItems) && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: w }, () => {
          });
        }
        case "Number":
          return Number(u[0]);
        case "String":
          return String(u[0]);
        case "Number.isFinite":
          return typeof u[0] == "number" && Number.isFinite(u[0]);
        case "Array.isArray":
          return Array.isArray(u[0]);
        case "Array.from": {
          const w = u[0];
          if (!A(w) || typeof w.length != "number")
            return g("Array.from source");
          const O = j(w.length);
          return (O < 0 || O > ot.arrayItems) && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), Array.from({ length: O }, (v, E) => u[1] === void 0 ? void 0 : gt(u[1], [void 0, E]));
        }
        case "Object.entries":
          return A(u[0]) ? Object.entries(u[0]).map(([w, O]) => [w, O]) : g("Object.entries source");
        case "Object.keys":
          return A(u[0]) ? Object.keys(u[0]) : g("Object.keys source");
        case "Object.values":
          return A(u[0]) ? Object.values(u[0]) : g("Object.values source");
        case "meta":
          if (!A(u[0]))
            return g("meta arguments");
          m = u[0];
          return;
        case "presets":
          return;
        case "param": {
          const w = u[0];
          if (typeof w != "string")
            return g("param name");
          const O = Object.hasOwn(t, w) ? t[w] : u[1];
          if (!["number", "string", "boolean"].includes(typeof O))
            return g("param default");
          const v = A(u[2]) ? u[2] : void 0;
          return typeof O == "number" && v && (typeof v.min == "number" && O < v.min || typeof v.max == "number" && O > v.max) && S(p`kernelCAD parameter “${w}” is outside its declared range`), y[w] = O, O;
        }
        case "params": {
          if (!A(u[0]))
            return g("params declaration");
          const w = B();
          for (const [O, v] of Object.entries(u[0])) {
            const E = Object.hasOwn(t, O) ? t[O] : A(v) ? v.default : v;
            if (!["number", "string", "boolean"].includes(typeof E))
              return g("params default");
            y[O] = E, w[O] = E;
          }
          return w;
        }
        case "Promise.all":
          return u[0];
        case "Promise.resolve":
          return u[0];
        case "assembly":
          return new vr(typeof u[0] == "string" ? u[0] : "model");
        case "box": {
          const [w, O, v] = u.slice(0, 3).map(j);
          (w === 0 || O === 0 || v === 0) && S(p("Expected nonzero kernelCAD box dimensions"));
          const E = u[4] === void 0 ? void 0 : ue(u[4], ["faceLabels"], "box").faceLabels, T = `box(${$e(Math.abs(w))}, ${$e(Math.abs(O))}, ${$e(Math.abs(v))})`, J = [w, O, v], Z = u[3] === !0 ? { min: J.map((ae) => -Math.abs(ae) / 2), max: J.map((ae) => Math.abs(ae) / 2) } : { min: J.map((ae) => Math.min(0, ae)), max: J.map((ae) => Math.max(0, ae)) }, le = ce(u[3] === !0 ? T : `move(${st([w / 2, O / 2, v / 2])}, ${T})`, void 0, void 0, Z);
          return l.push(_f(Z.min, Z.max, le.source)), wt(le.source, E), le;
        }
        case "cylinder": {
          const w = j(u[0]), O = j(u[1]);
          (w <= 0 || O <= 0) && S(p("Expected positive kernelCAD cylinder dimensions")), A(u[2]) && g("cylinder options in the segments argument");
          const v = u[3] === void 0 ? void 0 : ue(u[3], ["faceLabels"], "cylinder").faceLabels, E = ce(`move([0, 0, ${$e(w / 2)}], cylinder(${$e(O)}, ${$e(w)}))`, void 0, void 0, { min: [-O, -O, 0], max: [O, O, w] });
          return wt(E.source, v), l.push({ origin: E.source, labels: [["top", w, 1], ["bottom", 0, -1]].map(([T, J, Z]) => ({ owners: [], slot: `side:${T}`, patch: { kind: "plane", origin: [0, 0, J], normal: [0, 0, Z] } })) }), E;
        }
        case "sphere": {
          const w = j(u[0]);
          return w <= 0 && S(p("Expected a positive kernelCAD sphere radius")), ce(`sphere(${$e(w)}, ${ot.defaultSegments})`);
        }
        case "torus": {
          const w = j(u[0]), O = j(u[1]);
          return (w <= O || O <= 0) && S(p("Expected a kernelCAD torus with a positive tube inside its ring")), u[2] === void 0 ? ce(`torus(${$e(w)}, ${$e(O)})`) : ce(`revolve(${N(new at([An(w, 0, O, d(u[2]))]))}, 360)`);
        }
        case "extrudePolygon": {
          const w = q(u[0]).map((v) => K(v, 2)), O = j(u[1]);
          return Mt(new at([w]), O, u[2], "extrudePolygon");
        }
        case "extrudeRect": {
          const [w, O, v] = u.slice(0, 3).map(j);
          return Mt(new at([], void 0, `rectangle2d(${$e(w)}, ${$e(O)}, true)`), v, u[3], "extrudeRect");
        }
        case "extrudeCircle": {
          const [w, O] = u.slice(0, 2).map(j);
          return Mt(new at([], void 0, `circle2d(${$e(w)}, ${ot.defaultSegments})`), O, u[2], "extrudeCircle");
        }
        case "sheetMetal":
          return Zc(u);
        case "path":
          return new Go();
        case "union": {
          const w = u.flat().map(te);
          return w.length || S(p("Expected kernelCAD solid geometry")), w.length === 1 ? w[0] : gt(new ct("Shape.union", w[0]), w.slice(1));
        }
        case "dfmSpec":
        case "setCameraTarget":
        case "setCameraDistance":
        case "setRenderEnvironment":
        case "animationView":
          a.add(p`Ignored kernelCAD metadata ${C}()`);
          return;
        case "spurGear": {
          const w = ue(u[0], ["module", "teeth", "faceWidth", "bore", "backlash", "pressureAngle", "faceLabels"], "spurGear"), O = j(w.faceWidth), v = j(w.bore ?? 0), E = `spurGear2d(${$e(j(w.module))}, ${$e(j(w.teeth))}, ${$e(j(w.pressureAngle ?? 20))}, ${$e(j(w.backlash ?? 0.05 * j(w.module)))})`;
          return O > 0 || S(p("Expected a positive kernelCAD extrusion depth")), ce(`extrudeProfile(${$e(O)}, ${v > 0 ? `subtract2d(${E}, circle2d(${$e(v / 2)}, ${ot.defaultSegments}))` : E})`);
        }
        case "sketch.text": {
          if (typeof u[0] != "string" || !u[0].trim())
            return g("sketch.text content");
          const w = ue(u[1], ["size", "align", "position", "rotation"], "sketch.text"), O = j(w.size), v = w.align === void 0 ? "left" : String(w.align), [E, T] = w.position === void 0 ? [0, 0] : K(w.position, 2);
          return (O <= 0 || !["left", "center", "right"].includes(v)) && S(p("Invalid kernelCAD text size or alignment")), a.add(p("Text is drawn in CrispCAD’s own sans font; letter shapes and widths can differ from kernelCAD’s")), new at([], void 0, `move2d(${$e(E)}, ${$e(T)}, rotate2d(${$e(j(w.rotation ?? 0))}, text2d(${JSON.stringify(u[0])}, ${$e(O)}, "sans", "${v}", "baseline", 1, 8)))`);
        }
        case "rib": {
          const w = te(u[0]), O = q(u[1]).map((J) => K(J, 2)), v = ue(u[2], ["thickness", "height", "startZ"], "rib"), E = j(v.startZ ?? 0);
          (O.length < 2 || !(j(v.thickness) > 0 && j(v.height) > 0)) && S(p("Invalid kernelCAD rib"));
          const T = Of(O, j(v.thickness));
          return T ? gt(new ct("Shape.union", w), [ce(`move(${st([0, 0, E])}, extrudeProfile(${$e(j(v.height))}, ${N(new at([T]))}))`)]) : g("rib with a bend too sharp to mitre");
        }
        // helix(): the rail points as the source builds them, remembered as a helix for sweep(rail, {spine:'helix'}).
        case "helix": {
          const w = ue(u[0], ["radius", "pitch", "turns", "axis", "pointsPerTurn", "startAngle"], "helix"), O = j(w.radius), v = j(w.pitch), E = j(w.turns), T = w.pointsPerTurn === void 0 ? 32 : j(w.pointsPerTurn), J = w.startAngle === void 0 ? 0 : j(w.startAngle), Z = w.axis === void 0 ? "Z" : String(w.axis);
          if (O > 0 && v > 0 && E > 0 && T >= 1 || S(p("Expected a kernelCAD helix with positive radius, pitch and turns")), Z !== "Z")
            return g("helix axis other than Z");
          const le = Math.round(E * T) + 1;
          if (le > 4096)
            return g("helix with more than 4,096 rail points");
          const ae = Array.from({ length: le }, (fe, we) => {
            const de = 2 * Math.PI * we / T + J;
            return [O * Math.cos(de), O * Math.sin(de), v * we / T];
          });
          return me.set(ae, { radius: O, pitch: v, turns: E, start: J }), ae;
        }
        case "extrudeRoundedRect": {
          const [w, O, v, E] = u.slice(0, 4).map(j), T = ue(u[4], ["axis", "twistAngle", "faceLabels"], "extrudeRoundedRect"), J = T.axis === void 0 ? "z" : T.axis;
          if (T.twistAngle !== void 0 && j(T.twistAngle) !== 0 && g("extrudeRoundedRect twistAngle"), J !== "x" && J !== "y" && J !== "z")
            return g(`extrudeRoundedRect axis ${String(J)}`);
          (w <= 0 || O <= 0 || E <= 0 || v < 0) && S(p("Invalid kernelCAD rounded rectangle"));
          const Z = Math.min(v, Math.min(w, O) / 2 * 0.9999), le = Z === 0 ? `extrudeProfile(${$e(E)}, rectangle2d(${$e(w)}, ${$e(O)}, true))` : `extrudeProfile(${$e(E)}, offset2d(${$e(Z)}, 1, ${ot.defaultSegments}, rectangle2d(${$e(w - 2 * Z)}, ${$e(O - 2 * Z)}, true)))`;
          return ce(J === "z" ? le : J === "x" ? `axisRotate([1, 1, 1], 120, ${le})` : `axisRotate([1, 0, 0], -90, ${le})`);
        }
        // Mask prisms: a polygon extruded by the span between two bounds, then turned onto its view.
        case "prismSide":
        case "prismSideY":
        case "prismFront":
        case "prismPlan": {
          const w = q(u[0]).map((Z) => K(Z, 2));
          w.length < 3 && S(p("kernelCAD path needs at least three points"));
          const O = C === "prismSide" ? u[1] === void 0 ? 1200 : j(u[1]) : 0, [v, E] = C === "prismSide" ? [-O, O] : [j(u[1]), j(u[2])];
          E - v > 0 || S(p("Expected a positive kernelCAD extrusion depth"));
          const T = ce(`extrudeProfile(${$e(E - v)}, ${N(new at([w]))})`);
          if (C === "prismPlan")
            return ce(`move(${st([0, 0, v])}, ${T.source})`);
          const J = ge(T, [1, 0, 0], 90);
          return ce(C === "prismFront" ? `move(${st([v, 0, 0])}, ${ge(J, [0, 0, 1], 90).source})` : `move(${st([0, E, 0])}, ${J.source})`);
        }
        case "filletPolygon": {
          const w = q(u[0]).map((T) => K(T, 2)), O = j(u[1]), v = ue(u[2], ["segments"], "filletPolygon"), E = v.segments === void 0 ? 8 : Math.max(1, Math.min(64, Math.round(j(v.segments))));
          return O < 0 && S(p("Invalid kernelCAD fillet radius")), Me(w, O, E);
        }
      }
      if (k instanceof Go) {
        const w = k.contours, O = () => {
          const v = w.at(-1);
          return v?.length || S(p("kernelCAD path needs moveTo first")), k.starts.at(-1).push(v.length - 1), v;
        };
        switch (C) {
          case "PathBuilder.moveTo":
            return w.push([[j(u[0]), j(u[1])]]), k.starts.push([]), k.tangent = void 0, k;
          case "PathBuilder.lineTo": {
            const v = O(), E = v.at(-1), T = [j(u[0]), j(u[1])];
            return Math.hypot(T[0] - E[0], T[1] - E[1]) > 1e-12 && (k.tangent = [T[0] - E[0], T[1] - E[1]]), v.push(T), k;
          }
          case "PathBuilder.threePointsArc": {
            const v = O(), E = v.at(-1), T = [j(u[0]), j(u[1])], J = [j(u[2]), j(u[3])];
            v.push(...De(E, T, J));
            const Z = [T[0] - E[0], T[1] - E[1]], le = [J[0] - E[0], J[1] - E[1]], ae = [T[0] - J[0], T[1] - J[1]], fe = Math.atan2(le[0] * ae[1] - le[1] * ae[0], le[0] * ae[0] + le[1] * ae[1]), we = Math.cos(fe), de = Math.sin(fe);
            return k.tangent = [Z[0] * we - Z[1] * de, Z[0] * de + Z[1] * we], k;
          }
          case "PathBuilder.spline":
          case "PathBuilder.nurbsSegment":
          case "PathBuilder.smoothSpline": {
            const v = O(), E = v.at(-1), T = C.slice(12), J = (ae) => ae === void 0 ? void 0 : K(ae, 2);
            let Z, le;
            if (T === "smoothSpline") {
              const ae = ue(u[2], ["startTangent", "endTangent"], T), fe = [j(u[0]), j(u[1])], we = Math.hypot(fe[0] - E[0], fe[1] - E[1]) / 4, de = (Oe) => {
                const Le = Math.hypot(Oe[0], Oe[1]);
                return Le > 1e-9 ? Oe.map((Be) => Be / Le) : S(p("Transform axis must be nonzero"));
              }, Se = de(J(ae.startTangent) ?? k.tangent ?? [1, 0]), je = de(J(ae.endTangent) ?? [1, 0]);
              we < 1e-9 && S(p("A kernelCAD arc needs two different end points")), Z = Zf(E, [E[0] + Se[0] * we, E[1] + Se[1] * we], [fe[0] - je[0] * we, fe[1] - je[1] * we], fe), le = je;
            } else {
              const ae = q(u[0]).map((de) => K(de, 2)), fe = ue(u[1], T === "spline" ? ["startTangent", "endTangent", "tension"] : ["degree", "weights", "knots"], `path.${T}`);
              (!ae.length || Math.hypot(ae[0][0] - E[0], ae[0][1] - E[1]) > 1e-6) && S(p("A kernelCAD spline must start where the path is")), ae.length > 512 && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit");
              const we = (de) => de === void 0 ? void 0 : q(de).map(j);
              Z = T === "spline" ? Wf(ae, J(fe.startTangent), J(fe.endTangent)) : Xf(ae, fe.degree === void 0 ? 3 : j(fe.degree), we(fe.weights), we(fe.knots));
            }
            return Z ? (v.push(...Hf(Z)), k.tangent = le, k) : g(`path.${T} with these points`);
          }
          case "PathBuilder.sagittaArc":
          case "PathBuilder.bulgeArc":
          case "PathBuilder.radiusArc":
          case "PathBuilder.tangentArc":
          case "PathBuilder.bezierTo":
          case "PathBuilder.quadraticTo":
          case "PathBuilder.ellipseArc": {
            const v = O(), E = v.at(-1), T = C.slice(12);
            let J;
            if (T === "bezierTo" || T === "quadraticTo")
              J = Sf([E, ...u.slice(0, T === "bezierTo" ? 3 : 2).map((Z) => K(Z, 2))]);
            else {
              const Z = [j(u[0]), j(u[1])];
              if (Math.hypot(Z[0] - E[0], Z[1] - E[1]) < 1e-9 && S(p("A kernelCAD arc needs two different end points")), T === "tangentArc")
                k.tangent || S(p("kernelCAD tangentArc needs a segment before it")), J = vf(E, Z, k.tangent);
              else if (T === "ellipseArc") {
                const le = ue(u[4], ["rotationDeg", "largeArc", "clockwise"], "ellipseArc"), ae = j(u[2]), fe = j(u[3]);
                (ae <= 0 || fe <= 0) && S(p("Expected positive kernelCAD ellipse radii")), J = Ef(E, Z, ae, fe, j(le.rotationDeg ?? 0), le.largeArc === !0, le.clockwise === !0);
              } else
                J = T === "sagittaArc" ? qs(E, Z, j(u[2])) : T === "bulgeArc" ? $f(E, Z, j(u[2])) : kf(E, Z, j(u[2]));
              if (!J)
                return S(p("The radius of a kernelCAD radiusArc is smaller than half its chord"));
            }
            return v.push(...J.points), k.tangent = J.tangent, k;
          }
          case "PathBuilder.ellipse": {
            const [v, E, T, J] = u.slice(0, 4).map(j), Z = ue(u[4], ["rotationDeg"], "ellipse");
            return (T <= 0 || J <= 0) && S(p("Expected positive kernelCAD ellipse radii")), new at([Af(v, E, T, J, j(Z.rotationDeg ?? 0), ot.defaultSegments)]);
          }
          case "PathBuilder.slot": {
            const v = ue(u[2], ["width", "centerDistance", "length", "angleDeg"], "slot"), E = j(v.width);
            v.length === void 0 == (v.centerDistance === void 0) && S(p("A kernelCAD slot takes either centerDistance or length"));
            const T = v.length === void 0 ? j(v.centerDistance) : j(v.length) - E;
            return E > 0 && T > 0 || S(p("Expected a kernelCAD slot longer than it is wide")), new at([Cf(j(u[0]), j(u[1]), E, T, j(v.angleDeg ?? 0))]);
          }
          case "PathBuilder.label": {
            const v = w.at(-1), E = k.starts.at(-1)?.at(-1), T = E === void 0 ? void 0 : v?.[E], J = v?.at(-1);
            return typeof u[0] == "string" && T && J && k.labels.push({ name: u[0], from: [...T], to: [...J] }), k;
          }
          case "PathBuilder.close": {
            const v = w.map((E, T) => {
              const J = E.slice(), Z = k.starts[T].slice();
              return J.length > 1 && Math.hypot(J[0][0] - J.at(-1)[0], J[0][1] - J.at(-1)[1]) < 1e-9 ? J.pop() : Z.push(J.length - 1), J.length < 3 && S(p("kernelCAD path needs at least three points")), Z.length < J.length && z.set(J, Z), J;
            });
            return v.length || S(p("kernelCAD path needs moveTo first")), new at(v, void 0, void 0, [...k.labels]);
          }
          case "PathBuilder.circle": {
            const [v, E, T] = u.slice(0, 3).map(j);
            return T <= 0 && S(p("Expected a positive kernelCAD circle radius")), new at([An(v, E, T, d(u[3]))], u[3] === void 0 ? { cx: v, cy: E, r: T } : void 0);
          }
        }
        return g(C.replace("PathBuilder.", "path."));
      }
      if (k instanceof at) {
        switch (C) {
          // A sweep along an exact helix is a screw motion of the section (the source places it, then turns it
          // about Z while it rises pitch per turn). A transverse section (in XY, origin on the axis) is a twisted
          // extrusion; an axial one (x radial from the helix start point, y along the axis) is written as the
          // swept polyhedron, in pieces within the polyhedron limits.
          case "Sketch.sweep": {
            const w = ue(u[1], ["spine", "section", "bendRadius", "transitionMode", "frenet", "faceLabels"], "sweep"), O = Array.isArray(u[0]) ? me.get(u[0]) : void 0;
            if (w.spine !== "helix" || !O)
              return Fe(k, u[0], w);
            const v = w.section === void 0 ? "axial" : String(w.section), E = O.pitch * O.turns, T = O.start * 180 / Math.PI;
            if (v === "transverse")
              return ce(`axisRotate([0, 0, 1], ${$e(T)}, extrudeProfile(${$e(E)}, ${N(k)}, ${$e(360 * O.turns)}, ${Math.min(4096, Math.max(1, Math.ceil(O.turns * 360)))}))`);
            v !== "axial" && S(p("Expected a kernelCAD sweep section of axial or transverse"));
            const J = k.ring ? [An(0, 0, k.ring.outer, 10), An(0, 0, k.ring.inner, 10)] : k.circle ? [An(k.circle.cx, k.circle.cy, k.circle.r, 12)] : k.expression ? [] : k.contours;
            return !J.length || J.some((Z) => Z.length < 3 || Z.length > 64) ? g("axial helix sweep of a profile with over 64 points or boolean expression") : ce(xe(J, O));
          }
          case "Sketch.extrude":
            return Mt(k, j(u[0]), u[1], "extrude");
          case "Sketch.translate": {
            const w = j(u[0]), O = j(u[1]);
            return Ye(k, (v) => [v[0] + w, v[1] + O], (v) => `move2d(${$e(w)}, ${$e(O)}, ${v})`, (v) => ({ ...v, cx: v.cx + w, cy: v.cy + O }));
          }
          case "Sketch.rotate": {
            const w = j(u[0]), [O, v] = u[1] === void 0 ? [0, 0] : K(u[1], 2), E = Math.cos(w * Math.PI / 180), T = Math.sin(w * Math.PI / 180), J = (Z, le) => [O + (Z - O) * E - (le - v) * T, v + (Z - O) * T + (le - v) * E];
            return Ye(k, (Z) => J(Z[0], Z[1]), (Z) => `move2d(${$e(O)}, ${$e(v)}, rotate2d(${$e(w)}, move2d(${$e(-O)}, ${$e(-v)}, ${Z})))`, (Z) => {
              const [le, ae] = J(Z.cx, Z.cy);
              return { ...Z, cx: le, cy: ae };
            });
          }
          case "Sketch.scale": {
            const w = j(u[0]), [O, v] = u[1] === void 0 ? [0, 0] : K(u[1], 2);
            return w <= 0 && S(p("Expected a positive kernelCAD scale")), Ye(k, (E) => [O + (E[0] - O) * w, v + (E[1] - v) * w], (E) => `move2d(${$e(O * (1 - w))}, ${$e(v * (1 - w))}, scale2d(${$e(w)}, ${$e(w)}, ${E}))`, (E) => ({ cx: O + (E.cx - O) * w, cy: v + (E.cy - v) * w, r: E.r * w }));
          }
          case "Sketch.reflect": {
            const w = typeof u[0] == "string" ? { axis: u[0], offset: 0 } : A(u[0]) ? u[0] : B(), O = w.axis, v = j(w.offset ?? 0);
            if (O !== "x" && O !== "y")
              return g("sketch.reflect axis");
            const E = O === "y";
            return Ye(k, (T) => E ? [2 * v - T[0], T[1]] : [T[0], 2 * v - T[1]], (T) => `move2d(${E ? $e(2 * v) : 0}, ${E ? 0 : $e(2 * v)}, scale2d(${E ? -1 : 1}, ${E ? 1 : -1}, ${T}))`, (T) => E ? { ...T, cx: 2 * v - T.cx } : { ...T, cy: 2 * v - T.cy });
          }
          case "Sketch.offset": {
            const w = j(u[0]), O = ue(u[1], ["corners"], "offset"), v = O.corners === void 0 ? "round" : O.corners;
            if (v !== "round" && v !== "sharp")
              return g("offset corners");
            if (w === 0)
              return k;
            if (k.circle) {
              k.circle.r + w <= 0 && S(p("The kernelCAD offset leaves nothing of the profile"));
              const E = { ...k.circle, r: k.circle.r + w };
              return new at([An(E.cx, E.cy, E.r, ot.defaultSegments)], E);
            }
            return new at([], void 0, `offset2d(${$e(w)}, ${v === "round" ? 1 : 0}, ${ot.defaultSegments}, ${N(k)})`);
          }
          case "Sketch.union":
          case "Sketch.subtract":
          case "Sketch.intersect": {
            const w = u.flat();
            if (!w.length || !w.every((J) => J instanceof at))
              return g(`${C.slice(7)} of something other than sketches`);
            const O = (J) => J.circle && Math.hypot(J.circle.cx, J.circle.cy) < 1e-9 ? J.circle.r : 0, [v, E] = [k, w[0]].map(O), T = C === "Sketch.subtract" && w.length === 1 && E > 0 && v > E ? { outer: v, inner: E } : void 0;
            return new at([], void 0, `${C.slice(7)}2d(${[k, ...w].map(N).join(", ")})`, [], T);
          }
          case "Sketch.revolve": {
            const w = ue(u[0], ["angleDeg", "symmetric", "axis", "faceLabels"], "revolve"), O = w.angleDeg === void 0 ? 360 : j(w.angleDeg), v = `revolve(${N(k)}, ${$e(O)}, ${ot.defaultSegments})`;
            if (w.axis !== void 0) {
              const E = ue(w.axis, ["through", "direction"], "revolve axis"), [T, J] = K(E.through ?? [0, 0], 2), Z = K(E.direction, 2), le = Math.hypot(Z[0], Z[1]);
              if (O !== 360 || le < 1e-12)
                return g("part turn about a given axis");
              const [ae, fe] = [Z[0] / le, Z[1] / le];
              if (k.expression || !k.contours.length)
                return g("revolve of a combined profile about a given axis");
              const we = k.contours.flat().map(([Se, je]) => (Se - T) * fe - (je - J) * ae), de = Math.min(...we) < -1e-9 ? -1 : 1;
              return de < 0 && Math.max(...we) > 1e-9 ? g("revolve of a profile that crosses its axis") : ce(`affine([${[de * fe, 0, ae, T, -de * ae, 0, fe, J, 0, -de, 0, 0].map($e).join(", ")}], revolve(affine2d(${[de * fe, -de * ae, -de * (T * fe - J * ae), ae, fe, -(T * ae + J * fe)].map($e).join(", ")}, ${N(k)}), 360, ${ot.defaultSegments}))`);
            }
            return ce(w.symmetric === !0 && O !== 360 ? `axisRotate([0, 0, 1], ${$e(-O / 2)}, ${v})` : v);
          }
          case "Sketch.loft": {
            const w = Array.isArray(u[0]) ? u[0] : [u[0]], O = ue(u[1], ["spacing", "planes", "ruled", "startPoint", "endPoint", "twistCenter"], "loft"), v = O.spacing === void 0 ? 10 : j(O.spacing), E = [k, ...w];
            if (E.length === 2 && O.planes === void 0 && O.startPoint === void 0 && O.endPoint === void 0 && E.every((Ae) => Ae instanceof at && Ae.ring)) {
              const [Ae, Ce] = E.map((Re) => Re.ring), Ve = (Re, qe) => `frustum(${$e(Re)}, ${$e(qe)}, ${$e(v)})`;
              return ce(`move([0, 0, ${$e(v / 2)}], subtract(${Ve(Ae.outer, Ce.outer)}, ${Ve(Ae.inner, Ce.inner)}))`);
            }
            if (!E.every((Ae) => Ae instanceof at && Ae.contours.length === 1))
              return g("loft sections");
            let T = E.map(() => 0);
            const J = O.twistCenter === void 0 ? [0, 0] : K(O.twistCenter, 2), Z = ([Ae, Ce], Ve) => {
              if (!Ve)
                return [Ae, Ce];
              const Re = Ve * Math.PI / 180, qe = Math.cos(Re), ft = Math.sin(Re), Rt = Ae - J[0], Cn = Ce - J[1];
              return [J[0] + Rt * qe - Cn * ft, J[1] + Rt * ft + Cn * qe];
            };
            let le = "XY", ae = E.map((Ae, Ce) => [0, 0, Ce * v]);
            if (O.planes !== void 0) {
              const Ae = q(O.planes).map((Ce) => !A(Ce) || !["XY", "YZ", "XZ"].includes(Ce.plane) || Object.keys(Ce).some((Ve) => !["plane", "origin", "rotationDeg"].includes(Ve)) ? g("loft plane options") : { plane: Ce.plane, origin: Ce.origin === void 0 ? [0, 0, 0] : K(Ce.origin), turn: Ce.rotationDeg === void 0 ? 0 : j(Ce.rotationDeg) });
              if (Ae.length === E.length ? T = Ae.map((Ce) => Ce.turn) : Ae.length === E.length - 1 && (T = [0, ...Ae.map((Ce) => Ce.turn)]), new Set(Ae.map((Ce) => Ce.plane)).size > 1)
                return g("loft through planes of different orientations");
              if (le = Ae[0]?.plane ?? "XY", Ae.length === E.length)
                ae = Ae.map((Ce) => Ce.origin);
              else if (Ae.length === E.length - 1)
                ae = [[0, 0, 0], ...Ae.map((Ce) => Ce.origin)];
              else
                return g("loft plane count");
            }
            const fe = (Ae, Ce, [Ve, Re, qe]) => le === "XY" ? [Ae + Ve, Ce + Re, qe] : le === "YZ" ? [Ae + Re, Ce + qe, Ve] : [Ae + Ve, Ce + qe, -Re], we = (Ae) => le === "XY" ? Ae : le === "YZ" ? `axisRotate([1, 1, 1], 120, ${Ae})` : `axisRotate([1, 0, 0], 90, ${Ae})`;
            let de = E.map((Ae, Ce) => Ae.contours[0].map((Ve) => {
              const [Re, qe] = Z(Ve, T[Ce]);
              return fe(Re, qe, ae[Ce]);
            }));
            const Se = E.map((Ae) => z.get(Ae.contours[0]));
            let je = !1;
            const Oe = E.map((Ae) => !!Ae.circle);
            if (Se.some(Boolean) || Oe.some(Boolean) && !Oe.every(Boolean)) {
              const Ae = de.map((Ce, Ve) => Oe[Ve] ? [0] : Se[Ve] ?? Ce.map((Re, qe) => qe));
              if (Ae.every((Ce) => Ce.length === Ae[0].length))
                Ae[0].length > 1 && (de = ke(de, Ae), je = !0);
              else {
                const Ce = Ie(de, Ae);
                Ce && (de = ke(Ce.rings, Ce.starts, Ce.at, de.map((Ve) => Ve.length)), je = !0);
              }
            }
            const Le = O.ruled !== !0 && E.length > 2, Be = de.map((Ae) => Ae[0][2]), yt = Be.every((Ae, Ce) => Ce === 0 || Ae > Be[Ce - 1]) || Be.every((Ae, Ce) => Ce === 0 || Ae < Be[Ce - 1]);
            if (O.startPoint !== void 0 || O.endPoint !== void 0 || !yt) {
              if (Le)
                return g("smooth loft with point ends or sections out of order");
              const Ae = [O.startPoint, O.endPoint].map((Ce) => {
                if (Ce === void 0)
                  return;
                const [Ve, Re, qe] = K(Ce);
                return le === "XY" ? [Ve, Re, qe] : le === "YZ" ? [Re, qe, Ve] : [Ve, qe, -Re];
              });
              return ce(we(Ne(de, Ae[0], Ae[1])));
            }
            if (je)
              return ce(we(`${Le ? "smoothLoft" : "loft"}([${de.map((Ae) => `[${Ae.map((Ce) => st(Ce)).join(", ")}]`).join(", ")}])`));
            if (new Set(de.map((Ae) => Ae.length)).size !== 1) {
              const Ae = la(de);
              return Ae ? (de = Ae.map((Ce) => Ce.map((Ve) => [...Ve])), ce(we(`${Le ? "smoothLoft" : "loft"}([${de.map((Ce) => `[${Ce.map((Ve) => st(Ve)).join(", ")}]`).join(", ")}])`))) : g("loft sections with different point counts that the polar rule cannot match");
            }
            const Ge = de.map((Ae) => Ae.map((Ce) => Ce.map((Ve) => Number($e(Ve))))), We = JSON.stringify(Bi(de)) !== JSON.stringify(Bi(Ge));
            return ce(we(`${Le ? "smoothLoft" : "loft"}([${de.map((Ae) => `[${Ae.map((Ce) => We ? `[${Ce.map(Ar).join(", ")}]` : st(Ce)).join(", ")}]`).join(", ")}], {pairing: "closest"})`));
          }
        }
        return g(C.replace("Sketch.", "sketch."));
      }
      if (k instanceof yn) {
        switch (C) {
          case "Shape.translate": {
            const w = Array.isArray(u[0]) ? K(u[0]) : [0, 1, 2].map((O) => j(u[O] ?? 0));
            return ce(`move(${st(w)}, ${k.source})`, k.color, void 0, k.frame && { min: k.frame.min.map((O, v) => O + w[v]), max: k.frame.max.map((O, v) => O + w[v]) });
          }
          case "Shape.rotate":
            return ge(k, K(u[0]), re(u[1]), u[2]);
          case "Shape.rotateX":
            return ge(k, [1, 0, 0], re(u[0]), u[1]);
          case "Shape.rotateY":
            return ge(k, [0, 1, 0], re(u[0]), u[1]);
          case "Shape.rotateZ":
            return ge(k, [0, 0, 1], re(u[0]), u[1]);
          case "Shape.alongAxis": {
            const w = K(u[0]), O = Math.hypot(...w);
            O < 1e-12 && S(p("Transform axis must be nonzero"));
            const [v, E, T] = w.map((J) => J / O);
            return T > 1 - 1e-12 ? k : T < -1 + 1e-12 ? ge(k, [1, 0, 0], 180) : ge(k, [-E, v, 0], Math.acos(T) * 180 / Math.PI);
          }
          case "Shape.scale": {
            const w = Array.isArray(u[0]) ? K(u[0]) : u.length >= 3 ? u.slice(0, 3).map(j) : Array(3).fill(j(u[0]));
            return w.every((O) => O === 1) ? k : ce(`scale(${st(w)}, ${k.source})`, k.color);
          }
          case "Shape.color":
            return typeof u[0] != "string" ? g("color value") : ce(k.source, u[0], k.op, k.frame);
          case "Shape.union":
          case "Shape.subtract":
          case "Shape.intersect": {
            const w = u.flat().map(te);
            if (!w.length)
              return k;
            const O = C.slice(6);
            if (O === "intersect")
              return ce(`intersect(${[k, ...w].map((J) => J.source).join(", ")})`, k.color);
            const v = k.op?.kind === O ? k.op.items : [k.source], E = w.flatMap((J) => O === "union" && J.op?.kind === "union" ? J.op.items : [J.source]), T = [...v, ...E];
            return ce(`${O}(${T.join(", ")})`, k.color, { kind: O, items: T });
          }
          case "Shape.hole":
          case "Shape.holes":
          case "Shape.threadedHole": {
            const w = C.slice(6), O = Sn(k, u[0]), v = ["diameter", "depth", "name", "counterbore", "countersink", "drillPoint", "thread", "upToFace", "enabled"], E = ue(u[1], C === "Shape.hole" ? ["u", "v", "at", ...v] : C === "Shape.holes" ? ["positions", ...v] : ["u", "v", "spec", "depth", "name", "modeled"], w), T = w === "holes" ? "holes" : "hole", J = [`${T}${++M[T]}`, ...typeof E.name == "string" ? [E.name] : []];
            if (E.enabled === !1)
              return k;
            if (E.enabled !== void 0 && E.enabled !== !0)
              return g(`${w} option enabled`);
            const Z = C === "Shape.holes" ? q(E.positions).map((Re) => A(Re) ? [j(Re.u ?? 0), j(Re.v ?? 0)] : g("holes position")) : [[j(E.u ?? 0), j(E.v ?? 0)]];
            let le;
            if (C === "Shape.threadedHole" || E.thread !== void 0 && E.thread !== !1) {
              const Re = C === "Shape.threadedHole" ? /^M(\d+(?:\.\d+)?)(?:x(\d+(?:\.\d+)?))?$/.exec(String(E.spec)) : null, qe = A(E.thread) ? E.thread : B();
              if (C === "Shape.threadedHole" && !Re)
                return g(`thread ${String(E.spec)}`);
              if (E.modeled === !0 || qe.modeled === !0)
                return g("modelled thread in a hole");
              le = Re ? Number(Re[1]) : j(E.diameter);
              const ft = gu[`M${le}`]?.pitch, Rt = Re?.[2] ? Number(Re[2]) : qe.pitch === void 0 ? ft : j(qe.pitch);
              if (!Rt)
                return g(`thread pitch of M${le}`);
              le -= 1.0825 * Rt, a.add(p("Tapped holes are drilled to the thread’s minor diameter; the thread itself is not modelled"));
            } else
              le = j(E.diameter);
            le > 0 || S(p("Expected a positive kernelCAD hole diameter"));
            const ae = E.upToFace === void 0 && (E.depth === void 0 || E.depth === "through"), fe = ae || E.upToFace !== void 0 ? void 0 : j(E.depth);
            fe !== void 0 && !(fe > 0) && S(p("Expected a positive kernelCAD hole depth"));
            const we = { diameter: le };
            if (E.counterbore !== void 0) {
              const Re = ue(E.counterbore, ["diameter", "depth"], "counterbore"), qe = j(Re.diameter), ft = j(Re.depth);
              qe > le && ft > 0 || S(p("A kernelCAD counterbore must be wider than its hole")), we.counterbore = { diameter: qe, depth: ft };
            }
            if (E.countersink !== void 0) {
              const Re = ue(E.countersink, ["diameter", "angleDeg"], "countersink"), qe = j(Re.diameter), ft = Math.tan(j(Re.angleDeg ?? 90) * Math.PI / 360);
              qe > le && ft > 0 || S(p("A kernelCAD countersink must be wider than its hole")), we.countersink = { diameter: qe, slope: ft };
            }
            if (E.drillPoint !== void 0 && E.drillPoint !== !1) {
              fe === void 0 && S(p("A kernelCAD drill point needs a numeric depth"));
              const Re = E.drillPoint === !0 ? B() : ue(E.drillPoint, ["angleDeg"], "drillPoint");
              we.tip = le / 2 / Math.tan(j(Re.angleDeg ?? 118) * Math.PI / 360);
            }
            if (Qt(k, w, u[0], !!O && E.at === void 0 && E.upToFace === void 0)) {
              const Re = E.at === void 0 ? void 0 : A(E.at) ? (() => {
                const qe = ue(E.at, ["angleDeg", "z"], "hole at");
                return { angle: j(qe.angleDeg), z: j(qe.z) };
              })() : K(E.at);
              return ni(k, { face: Ut(u[0], w), owners: J, hole: we, ...Re ? { at: Re } : { positions: Z }, ...fe !== void 0 ? { depth: fe } : {}, ...E.upToFace === void 0 ? {} : { upTo: Ut(E.upToFace, w) } });
            }
            const { frame: de, n: Se, sign: je, ua: Oe, va: Le } = O, Be = de.max[Se] - de.min[Se], yt = fe ?? Be, Ge = Math.min(yt, Be), We = Pf(we, Ge, 1, yt >= Be ? 1 : 0), Ae = [0, 0, 0];
            Ae[Se] = -je;
            const Ce = Z.flatMap(([Re, qe]) => {
              const ft = [0, 0, 0];
              ft[Oe] = (de.min[Oe] + de.max[Oe]) / 2 + Re, ft[Le] = (de.min[Le] + de.max[Le]) / 2 + qe, ft[Se] = je > 0 ? de.max[Se] : de.min[Se], (ft[Oe] < de.min[Oe] || ft[Oe] > de.max[Oe] || ft[Le] < de.min[Le] || ft[Le] > de.max[Le]) && S(p("kernelCAD hole centre lies off its face"));
              const Rt = We.map((Cn) => `move(${st(ft)}, ${Fr(Se, je, Cn)})`);
              return l.push({ origin: Rt[0], labels: Rf(we, J, ft, Ae, Ge, yt >= Be) }), Rt;
            }), Ve = [...k.op?.kind === "subtract" ? k.op.items : [k.source], ...Ce];
            return ce(`subtract(${Ve.join(", ")})`, k.color, { kind: "subtract", items: Ve }, de);
          }
          case "Shape.cutout":
          case "Shape.pad": {
            const w = C === "Shape.pad", O = C.slice(6), v = u[0], E = ue(u[1], ["face", "depth", "name", "enabled", "upToFace"], O);
            if (!(v instanceof at))
              return g(`${O} of something other than a closed profile`);
            const T = w ? [] : [`cutout${++M.cutout}`, ...typeof E.name == "string" ? [E.name] : []];
            if (E.enabled === !1)
              return k;
            if (E.enabled !== void 0 && E.enabled !== !0)
              return g(`${O} option enabled`);
            const J = Sn(k, E.face), Z = !w && E.upToFace === void 0 && (E.depth === void 0 || E.depth === "through"), le = Z || E.upToFace !== void 0 ? void 0 : j(E.depth);
            if (le !== void 0 && !(le > 0) && S(p("Expected a positive kernelCAD hole depth")), Qt(k, O, E.face, !!J && E.upToFace === void 0))
              return ni(k, { face: Ut(E.face, O), owners: T, profile: N(v), outlines: v.expression ? [] : v.contours, ...w ? { pad: w } : {}, ...le !== void 0 ? { depth: le } : {}, ...E.upToFace === void 0 ? {} : { upTo: Ut(E.upToFace, O) } });
            const { frame: ae, n: fe, sign: we, ua: de, va: Se } = J, je = ae.max[fe] - ae.min[fe], Oe = le ?? je + 1, Le = [0, 0, 0];
            Le[de] = (ae.min[de] + ae.max[de]) / 2, Le[Se] = (ae.min[Se] + ae.max[Se]) / 2, Le[fe] = we > 0 ? ae.max[fe] : ae.min[fe];
            const Be = `extrudeProfile(${$e(Oe + (w ? 0.01 : 1))}, ${N(v)})`, yt = `move(${st(Le)}, ${Fr(fe, we, `move(${st([0, 0, w ? -0.01 : -Oe])}, ${Be})`)})`;
            if (w)
              return ce(`union(${[...k.op?.kind === "union" ? k.op.items : [k.source], yt].join(", ")})`, k.color);
            const Ge = [0, 0, 0];
            Ge[fe] = we;
            const { u: We } = Ff(Ge), Ae = [Ge[1] * We[2] - Ge[2] * We[1], Ge[2] * We[0] - Ge[0] * We[2], Ge[0] * We[1] - Ge[1] * We[0]];
            v.expression || l.push({ origin: yt, labels: Lf(T, v.contours, Le, We, Ae, Ge.map((Ve) => -Ve), Math.min(Oe, je), Oe >= je) });
            const Ce = [...k.op?.kind === "subtract" ? k.op.items : [k.source], yt];
            return ce(`subtract(${Ce.join(", ")})`, k.color, { kind: "subtract", items: Ce }, ae);
          }
          case "Shape.fillet":
          case "Shape.chamfer":
          case "Shape.shell":
          case "Shape.draft":
            return n.features ? Xc(k, C.slice(6), u) : g(C.replace("Shape.", "shape."));
          case "Shape.bend":
            return n.features ? Hc(k, u) : g("shape.bend");
          case "Shape.flattenPattern":
            return g("shape.flattenPattern (leave it out: sheetmetal flat unfolds the converted part)");
          case "Shape.finish": {
            const w = A(u[1]) ? u[1] : B();
            return a.add(p`Ignored kernelCAD metadata ${C.slice(6)}()`), typeof w.color == "string" ? ce(k.source, w.color, k.op, k.frame) : k;
          }
          case "Shape.mirror":
            return ce(`union(${k.source}, ${_e(k, He(u[0], "mirror"))})`, k.color);
          case "Shape.reflect":
            return ce(_e(k, He(u[0], "reflect")), k.color);
          case "Shape.patternLinear":
          case "Shape.patternGrid":
          case "Shape.patternCircular": {
            const w = [], O = (T) => w.push(T.every((J) => J === 0) ? k.source : `move(${st(T)}, ${k.source})`), v = (T) => {
              const J = j(T);
              return (!Number.isInteger(J) || J < 1) && S(p("Expected a whole kernelCAD pattern count")), J;
            }, E = (T) => {
              const J = ue(T, ["count", "direction", "spacing"], "pattern"), Z = K(J.direction), le = j(J.spacing);
              return { n: v(J.count), step: Z.map((ae) => ae * le) };
            };
            if (C === "Shape.patternLinear") {
              const { n: T, step: J } = E(u[0]);
              for (let Z = 0; Z < T; Z++)
                O(J.map((le) => le * Z));
            } else if (C === "Shape.patternGrid") {
              const T = ue(u[0], ["x", "y"], "patternGrid"), J = E(T.x), Z = E(T.y);
              for (let le = 0; le < J.n; le++)
                for (let ae = 0; ae < Z.n; ae++)
                  O(J.step.map((fe, we) => fe * le + Z.step[we] * ae));
            } else {
              const T = ue(u[0], ["count", "axis", "angleDeg", "pivot"], "patternCircular"), J = v(T.count), Z = { X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], "-X": [-1, 0, 0], "-Y": [0, -1, 0], "-Z": [0, 0, -1] }, le = typeof T.axis == "string" ? Z[T.axis] ?? g("pattern axis") : K(T.axis), ae = j(T.angleDeg ?? 360);
              for (let fe = 0; fe < J; fe++)
                w.push(fe ? ge(k, le, ae / J * fe, T.pivot).source : k.source);
            }
            return w.length === 1 ? k : ce(`union(${w.join(", ")})`, k.color, { kind: "union", items: w });
          }
          // The half space of a plane as a block far larger than any part within the CAD Script limits.
          case "Shape.splitByPlane": {
            const w = K(u[0]), O = Math.hypot(...w), v = j(u[1]);
            O < 1e-12 && S(p("Transform axis must be nonzero"));
            const E = w.map((le) => le / O), T = 2e4, J = ce(`move([0, 0, ${T / 2}], box(${T}, ${T}, ${T}))`), Z = `move(${st(E.map((le) => le * v / O))}, ${gt(new ct("Shape.alongAxis", J), [E]).source})`;
            return [ce(`intersect(${k.source}, ${Z})`, k.color), ce(`subtract(${k.source}, ${Z})`, k.color)];
          }
          case "Shape.split": {
            const w = te(u[0]), O = ue(u[1], ["keep"], "split");
            return O.keep === "intersection" ? ce(`intersect(${k.source}, ${w.source})`, k.color) : O.keep === "a_only" ? ce(`subtract(${k.source}, ${w.source})`, k.color) : O.keep === "b_only" ? ce(`subtract(${w.source}, ${k.source})`, w.color) : g("shape.split that keeps all parts");
          }
          case "Shape.recenter": {
            const w = ue(u[0], ["x", "y", "z"], "recenter"), O = nt(k, "shape.recenter");
            return gt(new ct("Shape.translate", k), ["x", "y", "z"].map((v, E) => w[v] === !1 ? 0 : -(O.min[E] + O.max[E]) / 2));
          }
          case "Shape.seatOnFloor": {
            const w = ue(u[0], ["center"], "seatOnFloor"), O = nt(k, "shape.seatOnFloor"), v = w.center !== !1;
            return gt(new ct("Shape.translate", k), [v ? -(O.min[0] + O.max[0]) / 2 : 0, v ? -(O.min[1] + O.max[1]) / 2 : 0, -O.min[2]]);
          }
          case "Shape.boundingBox": {
            if (ue(u[0], ["exact"], "boundingBox").exact !== !0)
              return g("shape.boundingBox without { exact: true } (padded kernel bounds)");
            if (Fn.test(k.source))
              return g("shape.boundingBox after a fillet, chamfer, shell or draft");
            let O;
            try {
              O = hn({ version: Or, language: "brickwright-cad-script", parameters: {}, source: ro(k.source) }).shape;
            } catch {
              return g("shape.boundingBox of a part over the CAD Script limits");
            }
            const v = zo(O), E = (Z, le, ae) => Z === void 0 ? new Bn(le, ae) : Number($e(Z)), T = (Z) => v.min.map((le, ae) => le === void 0 || v.max[ae] === void 0 ? new Bn(-1 / 0, 1 / 0) : Number($e(Z(le, v.max[ae])))), J = B();
            return J.min = v.min.map((Z, le) => E(Z, v.limit.min[le], 1 / 0)), J.max = v.max.map((Z, le) => E(Z, -1 / 0, v.limit.max[le])), J.size = T((Z, le) => le - Z), J.center = T((Z, le) => (Z + le) / 2), J;
          }
          case "Shape.name":
          case "Shape.label":
          case "Shape.material":
          case "Shape.tag":
          case "Shape.datum":
          case "Shape.tolerance":
          case "Shape.dimension":
            return a.add(p`Ignored kernelCAD metadata ${C.slice(6)}()`), k;
        }
        return g(C.replace("Shape.", "shape."));
      }
      const ie = (w) => {
        switch (w.kind) {
          case "cylinder":
          case "cone": {
            const O = (w.from + w.to) / 2;
            return { origin: [w.origin[0] + w.axis[0] * O, w.origin[1] + w.axis[1] * O, w.origin[2] + w.axis[2] * O], axis: [w.axis[0], w.axis[1], w.axis[2]] };
          }
          case "disc":
          case "plane":
            return { origin: [w.origin[0], w.origin[1], w.origin[2]], axis: [w.normal[0], w.normal[1], w.normal[2]] };
          case "circle":
            return { origin: [w.center[0], w.center[1], w.center[2]], axis: [w.axis[0], w.axis[1], w.axis[2]] };
          case "segment": {
            const O = w.b[0] - w.a[0], v = w.b[1] - w.a[1], E = w.b[2] - w.a[2], T = Math.hypot(O, v, E);
            return T < 1e-12 ? void 0 : { origin: [(w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2, (w.a[2] + w.b[2]) / 2], axis: [O / T, v / T, E / T] };
          }
          case "prism": {
            const O = (w.from + w.to) / 2;
            return { origin: [w.origin[0] + w.axis[0] * O, w.origin[1] + w.axis[1] * O, w.origin[2] + w.axis[2] * O], axis: [w.axis[0], w.axis[1], w.axis[2]] };
          }
        }
      }, he = (w, O) => {
        const v = w.trim(), E = /^(?:@kc\[[^/\]]+\/face\/)?(top|bottom|front|back|left|right|center)\]?$/i.exec(v);
        if (E && !Fn.test(O.source)) {
          let we;
          try {
            we = hn({ version: Or, language: "brickwright-cad-script", parameters: {}, source: ro(O.source) }).shape;
          } catch {
            we = void 0;
          }
          if (we) {
            const de = zo(we);
            if (!de.min.some((Se) => Se === void 0) && !de.max.some((Se) => Se === void 0)) {
              const Se = de.min, je = de.max, Oe = (Se[0] + je[0]) / 2, Le = (Se[1] + je[1]) / 2, Be = (Se[2] + je[2]) / 2;
              switch (E[1].toLowerCase()) {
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
        const T = /^@kc\[([^/\]]+)\/(face|edge)\/([^/\]]+)\]$/.exec(v), J = T ? null : /^([A-Za-z][\w-]*)\.(.+)$/.exec(v);
        let Z = T ? T[1] === "base" ? void 0 : T[1] : J ? J[1] : void 0, le = T ? T[3] : J ? J[2] : /^[\w-]+$/.test(v) ? v : void 0;
        if (!le)
          return;
        if (!Z) {
          const we = b.filter((de) => de.name === le && de.face && Es(O.source, de.origin, c));
          if (we.length === 1 && we[0].face) {
            const de = we[0].face;
            if ("side" in de && de.side)
              return he(de.side, O);
            "label" in de && de.label && (Z = de.owner, le = de.label);
          }
        }
        const fe = Yf(O.source, l, c, []).filter((we) => Z && !we.owners.includes(Z) ? !1 : we.slot === le || we.slot === `side:${le}`);
        if (fe.length === 1)
          return ie(fe[0].patch);
      }, be = (w, O) => {
        if (!A(w))
          return g("connector definition");
        const v = w.origin;
        let E, T = [0, 0, 1];
        if (Array.isArray(v))
          E = K(v);
        else if (A(v) && v.kind === "vec3")
          E = K(v.value);
        else if (typeof v == "string" || A(v) && v.kind === "topology") {
          const le = typeof v == "string" ? v : typeof v.ref == "string" ? v.ref : typeof v.id == "string" ? v.id : "", ae = le ? he(le, O) : void 0;
          if (!ae)
            return g("topology connector origin");
          E = ae.origin, T = ae.axis;
        } else
          E = [0, 0, 0];
        const J = w.axis ?? w.normal, Z = J !== void 0 ? K(J) : T;
        return { origin: E, axis: Z };
      };
      if (k instanceof no) {
        if (C === "PartRef.connector") {
          const w = u[0];
          if (typeof w != "string")
            return g("connector name");
          if (u.length >= 2 && u[1] !== void 0)
            return k.entry.connectors.set(w, be(u[1], k.entry.rawShape)), k;
          const O = k.entry.connectors.get(w);
          if (!O)
            return S(p`Unknown connector “${w}” on part “${k.entry.name}”`);
          const v = [k.entry.at[0] + O.origin[0], k.entry.at[1] + O.origin[1], k.entry.at[2] + O.origin[2]];
          return new tr(k.assembly, k.entry.name, w, v, O.axis);
        }
        return ["PartRef.part", "PartRef.model", "PartRef.mate", "PartRef.connect", "PartRef.place", "PartRef.coupleMates"].includes(C) ? gt(new ct(`Assembly.${C.slice(8)}`, k.assembly), u) : g(C.replace("PartRef.", "part."));
      }
      if (k instanceof vr) {
        switch (C) {
          case "Assembly.part": {
            const w = u[0];
            if (typeof w != "string")
              return g("part name");
            const O = u[1] instanceof Sr ? gt(u[1], []) : u[1];
            if (O instanceof vr)
              return g("nested assembly");
            const v = te(O), E = A(u[2]) ? u[2] : void 0, T = /* @__PURE__ */ new Map();
            if (E && A(E.connectors))
              for (const [ae, fe] of Object.entries(E.connectors))
                T.set(ae, be(fe, v));
            let J = [0, 0, 0], Z;
            if (E && E.connect !== void 0) {
              if (E.at !== void 0)
                return S(p("assembly.part cannot combine at and connect"));
              if (!A(E.connect) || typeof E.connect.connector != "string" || !(E.connect.to instanceof tr))
                return g("assembly part option connect");
              const ae = E.connect.to;
              if (ae.assembly !== k)
                return S(p("Connected parts must belong to the same assembly"));
              const fe = T.get(E.connect.connector);
              if (!fe)
                return S(p`Unknown connector “${E.connect.connector}” on part “${w}”`);
              J = [ae.worldOrigin[0] - fe.origin[0], ae.worldOrigin[1] - fe.origin[1], ae.worldOrigin[2] - fe.origin[2]], Z = ae.partName;
              const we = typeof E.connect.name == "string" ? E.connect.name : `${ae.partName}.${ae.connector}-${w}.${E.connect.connector}`;
              k.connections.push({ name: we, partA: ae.partName, partB: w, anchor: ae.worldOrigin, axis: ae.axis });
            } else E && E.at !== void 0 && (J = K(E.at));
            const le = { name: w, rawShape: v, shape: v, at: J, connectors: T, ...Z ? { connectParent: Z } : {} };
            return k.parts.push(le), new no(k, le);
          }
          case "Assembly.model":
            return k;
          case "Assembly.connect": {
            const w = typeof u[0] == "string" ? u[0] : "connect", O = u[1], v = u[2];
            return !(O instanceof tr) || !(v instanceof tr) ? g("assembly.connect") : O.assembly !== k || v.assembly !== k ? S(p("Connected parts must belong to the same assembly")) : (k.connections.some((T) => T.partA === O.partName && T.partB === v.partName || T.partA === v.partName && T.partB === O.partName) || k.connections.push({ name: w, partA: O.partName, partB: v.partName, anchor: O.worldOrigin, axis: O.axis }), k);
          }
          case "Assembly.connector":
            return a.add(p`Ignored kernelCAD assembly ${C.slice(9)}(); parts keep their authored placement`), k;
          case "Assembly.mate": {
            const w = (ae) => {
              if (ae instanceof tr)
                return { part: ae.partName, conn: ae.connector };
              if (typeof ae == "string") {
                const fe = ae.indexOf(".");
                if (fe > 0 && fe < ae.length - 1)
                  return { part: ae.slice(0, fe), conn: ae.slice(fe + 1) };
              }
            }, O = typeof u[0] == "string" ? u[0] : "mate", v = w(u[1]), E = w(u[2]), T = typeof u[3] == "string" ? u[3] : "fastened", J = u.find(A), Z = v ? k.parts.find((ae) => ae.name === v.part) : void 0, le = E ? k.parts.find((ae) => ae.name === E.part) : void 0;
            if (Z && le && v && E && Z.connectors.has(v.conn) && le.connectors.has(E.conn)) {
              if (!["fastened", "planar", "revolute", "prismatic", "cylindrical", "pin_slot", "ball"].includes(T))
                return g(`assembly.mate kind ${T}`);
              const fe = J?.pose === void 0 ? void 0 : Array.isArray(J.pose) ? K(J.pose) : j(J.pose), we = J?.limitsDeg !== void 0 && Array.isArray(J.limitsDeg) && J.limitsDeg.length === 2 ? [j(J.limitsDeg[0]), j(J.limitsDeg[1])] : void 0, de = J?.limitsMm !== void 0 && Array.isArray(J.limitsMm) && J.limitsMm.length === 2 ? [j(J.limitsMm[0]), j(J.limitsMm[1])] : void 0;
              return k.mates.push({ name: O, partA: Z.name, connA: v.conn, partB: le.name, connB: E.conn, kind: T, ...fe !== void 0 ? { pose: fe } : {}, ...we ? { limitsDeg: we } : {}, ...de ? { limitsMm: de } : {} }), k;
            }
            return J && J.pose !== void 0 && j(J.pose) !== 0 ? g("assembly.mate with a nonzero pose") : (a.add(p`Ignored kernelCAD assembly mate(); parts keep their authored placement`), k);
          }
          case "Assembly.coupleMates":
            return a.add(p`Ignored kernelCAD assembly ${C.slice(9)}(); parts keep their authored placement`), k;
          case "Assembly.place":
            return a.add(p`Ignored kernelCAD assembly ${C.slice(9)}(); parts keep their authored placement`), k;
        }
        return g(C.replace("Assembly.", "assembly."));
      }
      if (Array.isArray(k)) {
        const w = k, O = u[0];
        switch (C) {
          case "array.push":
            return oe([...w, ...u]), w.push(...u), w.length;
          case "array.concat":
            return oe(w.concat(...u.map((v) => Array.isArray(v) ? v : [v])));
          case "array.slice":
            return w.slice(u[0] === void 0 ? 0 : j(u[0]), u[1] === void 0 ? void 0 : j(u[1]));
          case "array.map":
            return w.map((v, E) => gt(O, [v, E, w]));
          case "array.flatMap":
            return oe(w.flatMap((v, E) => {
              const T = gt(O, [v, E, w]);
              return Array.isArray(T) ? T : [T];
            }));
          case "array.forEach":
            w.forEach((v, E) => gt(O, [v, E, w]));
            return;
          case "array.filter":
            return w.filter((v, E) => gt(O, [v, E, w]));
          case "array.some":
            return w.some((v, E) => gt(O, [v, E, w]));
          case "array.every":
            return w.every((v, E) => gt(O, [v, E, w]));
          case "array.find":
            return w.find((v, E) => gt(O, [v, E, w]));
          case "array.findIndex":
            return w.findIndex((v, E) => gt(O, [v, E, w]));
          case "array.splice": {
            const v = j(u[0]), E = u.length > 1 ? j(u[1]) : w.length;
            return oe([...w, ...u.slice(2)]), w.splice(v, E, ...u.slice(2));
          }
          case "array.reduce": {
            let v = u.length > 1 ? u[1] : w[0];
            for (let E = u.length > 1 ? 0 : 1; E < w.length; E++)
              v = gt(O, [v, w[E], E, w]);
            return v;
          }
          case "array.includes":
            return w.includes(u[0]);
          case "array.indexOf":
            return w.indexOf(u[0]);
          case "array.join":
            return w.map(String).join(u[0] === void 0 ? "," : String(u[0]));
          case "array.flat":
            return oe(w.flat());
          case "array.reverse":
            return w.reverse();
          case "array.at":
            return w.at(j(u[0]));
          case "array.fill":
            return w.fill(u[0]);
          case "array.entries":
            return w.map((v, E) => [E, v]);
          case "array.unshift":
            return oe([...u, ...w]), w.unshift(...u), w.length;
          case "array.sort":
            return O === void 0 ? !w.every((v) => typeof v == "number") && !w.every((v) => typeof v == "string") ? g("sort without comparator") : w.sort() : w.sort((v, E) => j(gt(O, [v, E])));
        }
      }
      if (typeof k == "string") {
        const w = k;
        switch (C) {
          case "string.startsWith":
            return w.startsWith(String(u[0]));
          case "string.endsWith":
            return w.endsWith(String(u[0]));
          case "string.includes":
            return w.includes(String(u[0]));
          case "string.toUpperCase":
            return w.toUpperCase();
          case "string.toLowerCase":
            return w.toLowerCase();
          case "string.trim":
            return w.trim();
          case "string.slice":
            return w.slice(u[0] === void 0 ? 0 : j(u[0]), u[1] === void 0 ? void 0 : j(u[1]));
          case "string.padStart":
            return w.padStart(j(u[0]), u[1] === void 0 ? " " : String(u[1]));
          case "string.split":
            return w.split(String(u[0]));
          case "string.replace":
          case "string.replaceAll":
            return typeof u[0] != "string" || typeof u[1] != "string" ? g(`${C} with a non-string pattern or replacement`) : C === "string.replace" ? w.replace(u[0], u[1]) : w.replaceAll(u[0], u[1]);
        }
      }
      if (C === "number.toFixed")
        return j(k).toFixed(u[0] === void 0 ? 0 : j(u[0]));
      if (typeof k == "number" && C.startsWith("number.")) {
        const w = k, O = () => j(u[0]);
        switch (C) {
          case "number.add":
            return w + O();
          case "number.subtract":
            return w - O();
          case "number.multiply":
            return w * O();
          case "number.divide":
            return w / O();
          case "number.negate":
            return -w;
          case "number.abs":
            return Math.abs(w);
          case "number.min":
            return Math.min(w, O());
          case "number.max":
            return Math.max(w, O());
          case "number.clamp":
            return Math.max(O(), Math.min(j(u[1]), w));
        }
      }
      if (k instanceof Ko && C === "pattern.test") {
        const w = String(u[0]);
        return w.length > 256 ? g("long regular-expression subject") : k.regex.test(w);
      }
      if (k instanceof Yo) {
        const w = k.map, O = (v) => typeof v != "string" && typeof v != "number" ? g("Map key") : v;
        switch (C) {
          case "map.get":
            return w.get(O(u[0]));
          case "map.has":
            return w.has(O(u[0]));
          case "map.set":
            return w.size >= ot.arrayItems && S(p("kernelCAD array limit exceeded"), void 0, "resource-limit"), w.set(O(u[0]), u[1]), k;
          case "map.keys":
            return [...w.keys()];
          case "map.values":
            return [...w.values()];
          case "map.entries":
            return [...w.entries()].map(([v, E]) => [v, E]);
          case "map.forEach":
            w.forEach((v, E) => gt(u[0], [v, E]));
            return;
        }
      }
      return g(C);
    } finally {
      r--;
    }
  }
  const Co = se(I.body, h), oi = typeof m?.license == "string" ? m.license : n.ownWork ? "" : "CC-BY-4.0", Xn = (f) => typeof f == "string" && f.trim() ? f : void 0, Io = oi ? Ls(oi, Xn(m?.title) ?? Xn(m?.name) ?? p("kernelCAD script"), n) : void 0, Qc = I.body.at(-1), Pt = Co instanceof Wo ? Co.value : !Co && Qc?.type === "ExpressionStatement" && i instanceof yn ? i : void 0, el = Array.isArray(Pt) && Pt.length && Pt.every((f) => f instanceof yn) ? Pt.map((f, u) => ({ name: `part ${u + 1}`, shape: f })) : A(Pt) && Object.keys(Pt).length && Object.values(Pt).every((f) => f instanceof yn) ? Object.entries(Pt).map(([f, u]) => ({ name: f, shape: u })) : void 0;
  let jo;
  const si = (f) => {
    const u = id(f.parts, f.mates, f.connections, (C) => g(`closed mate loop ${C}`));
    return u.joints.length && (jo = u.joints), f.parts.map((C) => {
      const k = u.transforms.get(C.name);
      if (!k)
        return { name: C.name, shape: C.rawShape };
      const ie = rd(k.R);
      let he = ie ? ge(C.rawShape, ie.axis, ie.deg) : C.rawShape;
      return Math.hypot(k.t[0], k.t[1], k.t[2]) > 1e-12 && (he = gt(new ct("Shape.translate", he), [k.t])), { name: C.name, shape: he };
    });
  }, ii = el ?? (Pt instanceof vr ? si(Pt) : Pt instanceof no ? si(Pt.assembly) : Pt instanceof yn ? [{ name: typeof m?.name == "string" ? m.name : "model", shape: Pt }] : S(p("kernelCAD source must return a shape or an assembly model"))), Oo = [], Do = [], ai = [], No = ii.some((f) => Fn.test(f.shape.source));
  for (const f of ii) {
    if (No && ai.push({ name: f.name, ...f.shape.color ? { color: f.shape.color } : {}, expression: f.shape.source }), Fn.test(f.shape.source))
      continue;
    const u = { version: Or, language: "brickwright-cad-script", parameters: {}, source: ro(f.shape.source) };
    try {
      hn(u).usesLoft || (u.version = 1), Oo.push({ name: f.name, ...f.shape.color ? { color: f.shape.color } : {}, program: u });
    } catch (C) {
      Do.push({ name: f.name, reason: C instanceof Error ? C.message : String(C) });
    }
  }
  !Oo.length && !No && S(p`No kernelCAD part fits the CAD Script limits: ${Do[0]?.reason ?? ""}`, void 0, "resource-limit");
  const Zn = (f) => typeof f == "string" ? f : void 0;
  return { ...Zn(m?.name) ? { name: Zn(m?.name) } : {}, ...Zn(m?.title) ? { title: Zn(m?.title) } : {}, ...Zn(m?.description) ? { description: Zn(m?.description) } : {}, license: Io?.id ?? "", ...Io ? { terms: Io } : {}, ...Xn(m?.author) ? { author: Xn(m?.author) } : {}, .../^https:\/\/\S+$/.test(Xn(m?.source) ?? "") ? { sourceUrl: Xn(m?.source) } : {}, parts: Oo, skippedParts: Do, warnings: [...a], parameters: { ...y }, ...jo ? { joints: jo } : {}, ...No ? { features: c, featureParts: ai, labels: { births: l, aliases: b, ids: x } } : {} };
}
const cd = (e) => typeof e == "string" && /^#[0-9a-fA-F]{6}$/.test(e);
function ld(e, t, n = {}) {
  const o = {}, r = new Map(e.params.map((i) => [i.name, i])), s = (i, a) => {
    const c = r.get(i);
    c && (c.type === "number" && typeof a == "number" && Number.isFinite(a) ? o[i] = Math.min(c.max, Math.max(c.min, a)) : c.type === "color" && cd(a) ? o[i] = a.toLowerCase() : (c.type === "choice" && typeof a == "string" && c.choices.includes(a) || c.type === "boolean" && typeof a == "boolean") && (o[i] = a));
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
async function ud(e, t) {
  if (await mr(new TextEncoder().encode(e.script)) !== e.scriptSha256)
    throw new Error(p("Model catalog file does not match its SHA-256"));
  const n = ad(e.script, t);
  if (n.license !== "CC0-1.0")
    throw new Error(p`kernelCAD content licence ${n.license} is not accepted; only CC0-1.0 and MIT models can be imported`);
  return n;
}
function fd(e, t, n) {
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
const ha = "#76b7ce", ma = (e) => {
  if (!e)
    return ha;
  const t = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(e);
  return t ? `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toLowerCase() : /^#[0-9a-f]{6}$/i.test(e) ? e.toLowerCase() : ha;
};
function dd(e, t, n = {}) {
  const o = ve(), r = {}, s = [];
  if (e.features && !n.built)
    throw new Error(p("This kernelCAD script uses fillets, chamfers, shells or drafts, which need the exact kernel."));
  let i = n.provenance ? n.provenance.asset.licence.review === "declared" ? Lr : 5 : 4;
  const a = (x) => {
    x.version === 2 && (i = Math.max(i, 42)), uc(x) && (i = Math.max(i, 43)), fc(x) && (i = Math.max(i, 46));
  }, c = (x, M) => M === 1 ? t : `${t} · ${x}`, l = /* @__PURE__ */ new Map();
  for (const x of n.built ?? []) {
    i = Math.max(i, Ya, ...Object.values(x.nodes).some((M) => M.kind === "exact-feature" && bu(M.edges)) ? [hs] : [], ...Object.values(x.nodes).some((M) => M.kind === "exact-feature" && Wa(M)) || Ta({ nodes: x.nodes }) ? [yo] : [], ...Object.values(x.nodes).some((M) => M.kind === "exact-feature" && Ga(M)) ? [Ka] : []);
    for (const [M, S] of Object.entries(x.nodes)) {
      const g = M === x.root, F = { ...S, ...g ? { name: c(x.name, n.built.length), color: ma(x.color) } : {}, ...n.provenance ? { provenance: [o] } : {} };
      F.kind === "code" && a(F.program), r[M] = F;
    }
    s.push(x.root), l.set(x.name, x.root);
  }
  for (const x of n.built ? [] : e.parts) {
    const M = ve(), S = n.header ? { ...x.program, source: `${n.header}${x.program.source}` } : x.program;
    a(S), r[M] = { id: M, kind: "code", program: S, name: c(x.name, e.parts.length), color: ma(x.color), transform: ut(), ...n.provenance ? { provenance: [o] } : {} }, s.push(M), l.set(x.name, M);
  }
  const b = [];
  for (const x of e.joints ?? []) {
    const M = l.get(x.partA), S = l.get(x.partB);
    !M || !S || M === S || b.push({ id: ve(), kind: x.kind, bodyA: M, bodyB: S, anchorA: [...x.anchor], anchorB: [...x.anchor], axisA: [...x.axis], axisB: [...x.axis], ...x.limits ? { limits: [...x.limits] } : {} });
  }
  return b.length && (i = Math.max(i, b.some((x) => x.kind === "slider" || x.kind === "pivot") ? 8 : 6)), {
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
const Oc = 8 * 1024 * 1024, oo = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function hd(e, t, n = {}) {
  const o = (S) => new Error(p`The credits in this 3MF (Metadata/attribution.json) are damaged: ${S}. Nothing was imported, so that no credit is lost.`);
  if (e.byteLength > Oc)
    throw o(p("too large"));
  let r;
  try {
    r = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(e));
  } catch {
    throw o(p("not readable JSON"));
  }
  if (!oo(r) || r.format !== "brickwright-model-attribution")
    return;
  if (r.version !== 1 || !Array.isArray(r.records) || !r.records.length || r.records.length > 1e3)
    throw o(p("unknown version or no records"));
  let s;
  try {
    const S = r.records.map((g) => oo(g) ? g.id : void 0);
    wu({ version: Lr, nodes: { body: { provenance: S } }, provenance: { version: 1, records: r.records } }), s = structuredClone(r.records);
  } catch (S) {
    throw o(S instanceof Error ? S.message.slice(0, 300) : String(S));
  }
  const i = [];
  for (const { asset: S } of s) {
    const g = Ls(S.licence.spdx, S.title, { nonCommercial: !0 });
    g.nonCommercial && i.push(`${S.title} (${g.id})`), S.licence.review = "declared", S.licence.reviewer = "Stated by the imported 3MF; not verified again";
  }
  if (i.length && !n.nonCommercial)
    throw new Rs([...new Set(i)], "import");
  const a = new Set(s.map((S) => S.id)), c = [...a], l = oo(r.output) ? r.output : {}, b = l.sha256 !== t, x = /* @__PURE__ */ new Map();
  let M = !b && Array.isArray(r.objects);
  if (M)
    for (const S of r.objects) {
      if (!oo(S) || !Number.isSafeInteger(S.object) || !Array.isArray(S.provenanceIds) || !S.provenanceIds.every((g) => typeof g == "string" && a.has(g))) {
        M = !1;
        break;
      }
      x.set(String(S.object), [...new Set(S.provenanceIds)]);
    }
  return { records: s, changed: b, recordsOf: (S) => M ? x.get(S) ?? c : c };
}
function md(e) {
  e = e.filter((s) => !s.reference && !s.hole);
  const t = e.reduce((s, i) => s + i.indices.length / 3, 0);
  if (!t)
    throw new Error(p("The design has no solid triangles to export"));
  const n = new Uint8Array(84 + t * 50), o = new DataView(n.buffer);
  n.set(new TextEncoder().encode("Brickwright CAD | millimetres")), o.setUint32(80, t, !0);
  let r = 84;
  for (const s of e)
    for (let i = 0; i < s.indices.length; i += 3) {
      const a = [0, 1, 2].map((M) => Array.from(s.positions.subarray(s.indices[i + M] * 3, s.indices[i + M] * 3 + 3))), c = a[1].map((M, S) => M - a[0][S]), l = a[2].map((M, S) => M - a[0][S]), b = [c[1] * l[2] - c[2] * l[1], c[2] * l[0] - c[0] * l[2], c[0] * l[1] - c[1] * l[0]], x = Math.hypot(...b) || 1;
      [...b.map((M) => M / x), ...a.flat()].forEach((M, S) => o.setFloat32(r + S * 4, M, !0)), r += 50;
    }
  return n;
}
function Dc(e) {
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
  const r = Nc(n);
  return { positions: n, indices: Array.from({ length: n.length / 3 }, (s, i) => i), ...r ? { reoriented: r } : {} };
}
function Nc(e) {
  const t = e.length / 9, n = (_) => `${e[3 * _]},${e[3 * _ + 1]},${e[3 * _ + 2]}`, o = /* @__PURE__ */ new Map(), r = (_) => {
    const I = n(_);
    let R = o.get(I);
    return R === void 0 && (R = o.size, o.set(I, R)), R;
  }, s = Array.from({ length: t }, (_, I) => [r(3 * I), r(3 * I + 1), r(3 * I + 2)]), i = Array.from({ length: o.size }, (_, I) => I), a = (_) => {
    for (; i[_] !== _; )
      _ = i[_] = i[i[_]];
    return _;
  };
  for (const [_, I, R] of s)
    i[a(I)] = a(_), i[a(R)] = a(_);
  const c = /* @__PURE__ */ new Map();
  if (s.forEach(([_], I) => {
    const R = a(_), B = c.get(R);
    B ? B.push(I) : c.set(R, [I]);
  }), c.size < 2)
    return 0;
  const l = (_, I) => [e[9 * _ + 3 * I], e[9 * _ + 3 * I + 1], e[9 * _ + 3 * I + 2]], b = (_) => {
    const I = /* @__PURE__ */ new Map();
    for (const R of _)
      for (let B = 0; B < 3; B++) {
        const A = s[R][B], j = s[R][(B + 1) % 3], X = A < j ? `${A}|${j}` : `${j}|${A}`;
        I.set(X, (I.get(X) ?? 0) + 1);
      }
    return [...I.values()].every((R) => R === 2);
  }, x = (_) => {
    let I = 0;
    for (const R of _) {
      const [B, A, j] = [0, 1, 2].map((X) => l(R, X));
      I += B[0] * (A[1] * j[2] - A[2] * j[1]) - B[1] * (A[0] * j[2] - A[2] * j[0]) + B[2] * (A[0] * j[1] - A[1] * j[0]);
    }
    return I / 6;
  }, M = [0.8017837, 0.5345225, 0.2672612], S = (_, I) => {
    let R = 0;
    for (const B of I) {
      const [A, j, X] = [0, 1, 2].map((d) => l(B, d)), Q = [j[0] - A[0], j[1] - A[1], j[2] - A[2]], G = [X[0] - A[0], X[1] - A[1], X[2] - A[2]], q = [M[1] * G[2] - M[2] * G[1], M[2] * G[0] - M[0] * G[2], M[0] * G[1] - M[1] * G[0]], K = Q[0] * q[0] + Q[1] * q[1] + Q[2] * q[2];
      if (Math.abs(K) < 1e-12)
        continue;
      const oe = [_[0] - A[0], _[1] - A[1], _[2] - A[2]], ce = (oe[0] * q[0] + oe[1] * q[1] + oe[2] * q[2]) / K;
      if (ce < 0 || ce > 1)
        continue;
      const te = [oe[1] * Q[2] - oe[2] * Q[1], oe[2] * Q[0] - oe[0] * Q[2], oe[0] * Q[1] - oe[1] * Q[0]], ue = (M[0] * te[0] + M[1] * te[1] + M[2] * te[2]) / K;
      ue < 0 || ce + ue > 1 || (G[0] * te[0] + G[1] * te[1] + G[2] * te[2]) / K > 1e-9 && R++;
    }
    return R % 2 === 1;
  }, g = [...c.values()].filter(b);
  let F = 0;
  for (const _ of g) {
    const I = l(_[0], 0), R = g.filter((B) => B !== _ && S(I, B)).length;
    if (x(_) > 0 != (R % 2 === 0)) {
      for (const B of _)
        for (let A = 0; A < 3; A++) {
          const j = 9 * B + 3 + A, X = 9 * B + 6 + A;
          [e[j], e[X]] = [e[X], e[j]];
        }
      F++;
    }
  }
  return F;
}
const pa = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), ga = (e) => /^#[0-9a-f]{6}$/i.test(e) ? e.toUpperCase() : "#CCCCCC";
function Tc(e, t = []) {
  if (e = e.filter((i) => !i.reference && !i.hole && i.indices.length > 0), !e.some((i) => i.indices.length))
    throw new Error(p("The design has no solid triangles to export"));
  const n = [...new Set(e.map((i) => ga(i.color)))], r = `<basematerials id="1">${n.map((i) => `<base name="${i}" displaycolor="${i}"/>`).join("")}</basematerials>` + e.map((i, a) => `<object id="${a + 2}" type="model" name="${pa(i.name)}" pid="1" pindex="${n.indexOf(ga(i.color))}"><mesh><vertices>${Array.from({ length: i.positions.length / 3 }, (c, l) => `<vertex x="${i.positions[l * 3]}" y="${i.positions[l * 3 + 1]}" z="${i.positions[l * 3 + 2]}"/>`).join("")}</vertices><triangles>${Array.from({ length: i.indices.length / 3 }, (c, l) => `<triangle v1="${i.indices[l * 3]}" v2="${i.indices[l * 3 + 1]}" v3="${i.indices[l * 3 + 2]}"/>`).join("")}</triangles></mesh></object>`).join(""), s = `<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">${t.map(([i, a]) => `<metadata name="${i}">${pa(a)}</metadata>`).join("")}<resources>${r}</resources><build>${e.map((i, a) => `<item objectid="${a + 2}"/>`).join("")}</build></model>`;
  return Zt(s);
}
const Cs = '<?xml version="1.0"?>', Is = "http://schemas.openxmlformats.org/package/2006/relationships";
function _c(e, t = "", n = {}) {
  return pr({ "[Content_Types].xml": Zt(`${Cs}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>${t}</Types>`), "_rels/.rels": Zt(`${Cs}<Relationships xmlns="${Is}"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`), "3D/3dmodel.model": e, ...n });
}
function Hh(e) {
  return _c(Tc(e));
}
const js = Object.freeze({ credits: "Metadata/credits.txt", manifest: "Metadata/attribution.json" });
async function Qh(e, t, n, o) {
  const r = [...new Set(n.records.map((M) => M.asset.author))].join("; "), s = [...new Set(n.records.map((M) => M.asset.licence.spdx))].join(", "), i = Tc(t, [
    ["Title", e.title],
    ["Application", "CrispCAD"],
    ["Copyright", `Contains sources by: ${r}`],
    ["LicenseTerms", `Contains sources under ${s}. Full credits, licences and changes: ${js.credits} in this package.`]
  ]), a = await $c(e, { filename: "3dmodel.model", format: "3mf", bytes: i, modificationNotes: o, rootIds: n.rootIds });
  a.objects = t.filter((M) => !M.reference && !M.hole && M.indices.length > 0).map((M, S) => ({ object: S + 2, provenanceIds: xu(e, [M.id]).map((g) => g.id) }));
  const c = `${Is}/mustpreserve`, { credits: l, manifest: b } = js, x = _c(i, '<Default Extension="txt" ContentType="text/plain"/><Default Extension="json" ContentType="application/json"/>', {
    "3D/_rels/3dmodel.model.rels": Zt(`${Cs}<Relationships xmlns="${Is}"><Relationship Target="/${l}" Id="credits" Type="${c}"/><Relationship Target="/${b}" Id="attribution" Type="${c}"/></Relationships>`),
    [l]: Zt(mf(a)),
    [b]: Zt(JSON.stringify(a, null, 2))
  });
  if (x.byteLength > 64 * 1024 * 1024)
    throw new Error(p("The 3MF with its attribution exceeds 64 MiB; no export was delivered."));
  return { bytes: x, sidecar: a };
}
async function em(e, t, n, o) {
  const r = md(t), s = await $c(e, { filename: n, format: "stl", bytes: r, modificationNotes: o }), i = Zt(JSON.stringify(s, null, 2));
  if (r.byteLength + i.byteLength > 64 * 1024 * 1024)
    throw new Error(p("STL and attribution exceed 64 MiB; no export was delivered."));
  const a = pr({ [n]: r, [`${n}.attribution.json`]: i });
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(p("STL and attribution exceed 64 MiB; no export was delivered."));
  return a;
}
const pd = "brickwright-stl-quality/1", $o = 16 * 1024 * 1024, dr = 83333, Xo = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?", gd = new RegExp(`^(${Xo})\\s+(${Xo})\\s+(${Xo})$`);
function Pc(e) {
  const t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length >= 84 ? t.getUint32(80, !0) : 0;
  if (n && e.length === 84 + n * 50) {
    if (n > dr)
      throw new Error("Triangle analysis budget exceeded.");
    const c = [];
    for (let l = 0; l < n; l++)
      for (let b = 0; b < 12; b++) {
        const x = t.getFloat32(84 + l * 50 + b * 4, !0);
        if (!Number.isFinite(x))
          throw new Error("Non-finite STL data.");
        b >= 3 && c.push(x);
      }
    return c;
  }
  const r = new TextDecoder("utf-8", { fatal: !0 }).decode(e).split(/\r?\n/).map((c) => c.trim()).filter(Boolean);
  let s = 0;
  if (!/^solid(?:\s.*)?$/i.test(r[s++] ?? ""))
    throw new Error("Invalid STL header or binary length.");
  const i = [], a = (c) => {
    const l = r[s++] ?? "", b = c.exec(l), x = b && gd.exec(l.slice(b[0].length));
    if (!x)
      throw new Error("Invalid ASCII STL facet.");
    const M = x.slice(1).map(Number);
    if (!M.every(Number.isFinite))
      throw new Error("Non-finite STL data.");
    return M;
  };
  for (; /^facet\b/i.test(r[s] ?? ""); ) {
    if (i.length / 9 >= dr)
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
async function yd(e, t) {
  const n = Array.from(t.toMillimetresZUp), o = t.checkedOn, r = t.maxTriangles ?? dr, s = t.maxExtentMm ?? 1e3, i = n[0] * (n[5] * n[10] - n[9] * n[6]) - n[4] * (n[1] * n[10] - n[9] * n[2]) + n[8] * (n[1] * n[6] - n[5] * n[2]);
  if (n.length !== 16 || !n.every(Number.isFinite) || n[3] !== 0 || n[7] !== 0 || n[11] !== 0 || n[15] !== 1 || !Number.isFinite(i) || i === 0)
    throw new Error("An invertible source-to-mm affine conversion is required.");
  if (!Number.isSafeInteger(r) || r < 1 || r > dr || !Number.isFinite(s) || s <= 0)
    throw new Error("Invalid mesh admission limits.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o) || !Number.isFinite(Date.parse(o)) || new Date(o).toISOString().slice(0, 10) !== o)
    throw new Error("A valid quality capture date is required.");
  if (e.byteLength > $o)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  const a = new Uint8Array(e), c = {
    fileSha256: await mr(a),
    toolVersion: pd,
    checkedOn: o,
    policy: { maxTriangles: r, maxExtentMm: s, toMillimetresZUp: n, maxAnalysisBytes: $o, maxAnalysisTriangles: dr },
    checks: { parseable: "unchecked", closedPositiveVolume: "unchecked", withinSizeLimits: "unchecked", withinTriangleLimits: "unchecked" },
    diagnostics: []
  };
  let l;
  try {
    l = Pc(a);
  } catch (B) {
    const A = B instanceof Error ? B.message : "STL parse failed.";
    return A.includes("budget exceeded") ? c.checks.withinTriangleLimits = "fail" : c.checks.parseable = "fail", c.diagnostics.push(A), c;
  }
  c.checks.parseable = "pass", c.triangles = l.length / 9, c.checks.withinTriangleLimits = c.triangles <= r ? "pass" : "fail";
  const b = [], x = /* @__PURE__ */ new Map(), M = [], S = [1 / 0, 1 / 0, 1 / 0], g = [-1 / 0, -1 / 0, -1 / 0];
  for (let B = 0; B < l.length; B += 3) {
    const [A, j, X] = l.slice(B, B + 3), Q = [0, 1, 2].map((K) => n[K] * A + n[K + 4] * j + n[K + 8] * X + n[K + 12]);
    if (!Q.every(Number.isFinite))
      return c.checks.withinSizeLimits = "fail", c.diagnostics.push("Conversion exceeds finite coordinate range."), c;
    for (let K = 0; K < 3; K++)
      S[K] = Math.min(S[K], Q[K]), g[K] = Math.max(g[K], Q[K]);
    const G = Q.join(",");
    let q = x.get(G);
    q === void 0 && (q = b.length, x.set(G, q), b.push(Q)), B % 9 === 0 && M.push([]), M[M.length - 1].push(q);
  }
  c.boundsMm = { min: S, max: g }, c.checks.withinSizeLimits = g.every((B, A) => B - S[A] <= s) ? "pass" : "fail";
  const F = /* @__PURE__ */ new Map(), _ = b.map(() => /* @__PURE__ */ new Map());
  let I = !0, R = 0;
  for (const B of M) {
    const [A, j, X] = B.map((q) => b[q].map((K, oe) => K - S[oe])), Q = j.map((q, K) => q - A[K]), G = X.map((q, K) => q - A[K]);
    Math.hypot(Q[1] * G[2] - Q[2] * G[1], Q[2] * G[0] - Q[0] * G[2], Q[0] * G[1] - Q[1] * G[0]) === 0 && (I = !1), R += (A[0] * (j[1] * X[2] - j[2] * X[1]) + A[1] * (j[2] * X[0] - j[0] * X[2]) + A[2] * (j[0] * X[1] - j[1] * X[0])) / 6;
    for (let q = 0; q < 3; q++) {
      const K = B[q], oe = B[(q + 1) % 3], ce = B[(q + 2) % 3], te = K < oe ? `${K},${oe}` : `${oe},${K}`, ue = F.get(te) ?? { count: 0, direction: 0 };
      ue.count++, ue.direction += K < oe ? 1 : -1, F.set(te, ue);
      for (const [d, m] of [[oe, ce], [ce, oe]]) {
        const y = _[K].get(d) ?? [];
        y.push(m), _[K].set(d, y);
      }
    }
  }
  [...F.values()].some((B) => B.count !== 2 || B.direction !== 0) && (I = !1);
  for (const B of _) {
    if ([...B.values()].some((X) => X.length !== 2)) {
      I = !1;
      break;
    }
    const A = /* @__PURE__ */ new Set(), j = [B.keys().next().value];
    for (; j.length; ) {
      const X = j.pop();
      A.has(X) || (A.add(X), j.push(...B.get(X)));
    }
    if (A.size !== B.size) {
      I = !1;
      break;
    }
  }
  return c.signedVolumeMm3 = R, c.checks.closedPositiveVolume = I && Number.isFinite(R) && R > 0 ? "pass" : "fail", c.checks.closedPositiveVolume === "fail" && c.diagnostics.push("Mesh must have nondegenerate, consistently oriented closed manifold topology and positive signed volume."), Object.values(c.checks).every((B) => B !== "unchecked") && (c.quality = {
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
async function tm(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = r.signal, i = e.state, a = Qa(t);
  if (!a.valid)
    throw new Error(`Invalid model library catalogue: ${a.errors.join(" ")}`);
  const c = a.catalogue.assets.find((ce) => ce.id === n.assetId);
  if (!c)
    throw new Error("Unknown model library asset.");
  const l = n.file, b = l === "original" ? c.original : l && typeof l == "object" && Number.isInteger(l.derivative) && l.derivative >= 0 ? c.derivatives[l.derivative] : void 0;
  if (!b || b.format !== "stl")
    throw new Error("Select one original or derivative STL file.");
  if (b.bytes > $o || o.byteLength > $o)
    throw new Error("STL exceeds the 16 MiB analysis budget.");
  if (o.byteLength !== b.bytes)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const x = c.quality, M = x?.screeningPolicy;
  if (!x || x.fileSha256 !== b.sha256 || !x.parseable || !x.closedPositiveVolume || !x.withinSizeLimits || !x.withinTriangleLimits || !M)
    throw new Error("Selected STL requires passing curated quality and a reproducible screening policy.");
  if (o.byteLength > M.maxAnalysisBytes)
    throw new Error("STL exceeds its curated analysis byte budget.");
  const S = Array.from(r.toMillimetresZUp);
  if (JSON.stringify(S) !== JSON.stringify(M.toMillimetresZUp))
    throw new Error("Selected STL conversion must match its curated screening policy.");
  const g = r.checkedOn, F = r.modificationNotes, _ = r.evaluate;
  if (typeof F != "string" || !F.trim() || F.length > 4096 || /[\u0000-\u001f]/.test(F))
    throw new Error("Explicit incorporation modification notes are required.");
  const I = r.maxTriangles ?? Math.min(M.maxTriangles, M.maxAnalysisTriangles, dr), R = r.maxExtentMm ?? M.maxExtentMm;
  if (I > M.maxTriangles || R > M.maxExtentMm)
    throw new Error("Insertion limits cannot relax the curated screening policy.");
  const B = new Uint8Array(o);
  if (await mr(B) !== b.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const A = await yd(B, { toMillimetresZUp: S, checkedOn: g, maxTriangles: I, maxExtentMm: R });
  if (!Object.values(A.checks).every((ce) => ce === "pass"))
    throw new Error(`Selected STL failed fresh quality screening. ${A.diagnostics.join(" ")}`);
  s?.throwIfAborted();
  const j = Pc(B), X = [];
  for (let ce = 0; ce < j.length; ce += 3) {
    const [te, ue, d] = j.slice(ce, ce + 3);
    for (let m = 0; m < 3; m++)
      X.push(S[m] * te + S[m + 4] * ue + S[m + 8] * d + S[m + 12]);
  }
  const Q = ve(), G = ve(), q = { format: "brickwright-cad", id: ve(), version: 5, title: c.title, units: "mm", roots: [Q], nodes: {
    [Q]: {
      id: Q,
      kind: "mesh",
      name: c.title,
      color: "#eea52b",
      transform: ut(),
      positions: X,
      indices: Array.from({ length: X.length / 3 }, (ce, te) => te),
      provenance: [G]
    }
  }, provenance: { version: 1, records: [{ id: G, asset: c, selectedFile: b, modificationNotes: F }] } }, K = vo(i.document);
  try {
    K.insert(q, [0, 0, 0], { label: "Insert library model" });
    const te = (await _(K.state.document)).bodies.find((ue) => ue.id === K.state.selection[0]);
    if (!te || !Number.isFinite(te.volume) || te.volume <= 0 || !te.indices.length || !te.positions.every(Number.isFinite))
      throw new Error("Selected STL did not produce a finite positive-volume kernel body.");
  } finally {
    K.dispose();
  }
  s?.throwIfAborted();
  const oe = e.state;
  if (oe.document !== i.document || oe.revision !== i.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  return e.insert(q, [0, 0, 0], { label: "Insert library model" }), A;
}
async function nm(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, i = r.signal, a = r.evaluate, c = r.modificationNotes;
  if (typeof c != "string" || !c.trim() || c.length > 4096 || /[\u0000-\u001f]/.test(c))
    throw new Error("Explicit incorporation modification notes are required.");
  const l = Qa(t);
  if (!l.valid)
    throw new Error(`Invalid model library catalogue: ${l.errors.join(" ")}`);
  const b = l.catalogue.assets.find((q) => q.id === n.assetId);
  if (!b)
    throw new Error("Unknown model library asset.");
  const x = n.file === "original" ? b.original : n.file === "editableSource" ? b.editableSource : void 0;
  if (!x?.path || !["cad-script", "openscad", "jscad"].includes(x.format))
    throw new Error("Select a local editable CAD Script, supported OpenSCAD or JSCAD source.");
  if (x.bytes > 32768 || o.byteLength !== x.bytes)
    throw new Error("Source exceeds 32 KiB or file size mismatch.");
  if (JSON.stringify(b.conversion.toMillimetresZUp) !== JSON.stringify([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]) || b.conversion.sourceUnits !== "mm" || b.conversion.sourceUpAxis !== "Z")
    throw new Error("Editable source requires millimetres/Z-up identity conversion.");
  const M = o.slice();
  if (await mr(M) !== x.sha256)
    throw new Error("Model library file size or SHA-256 mismatch.");
  const S = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(M), g = x.format === "jscad" ? gf(S) : void 0, F = b.sourceBundle, _ = F?.dependencies.map((q) => {
    const K = r.sourceFiles?.get(q.file.path);
    if (!K || K.byteLength !== q.file.bytes)
      throw new Error("OpenSCAD dependency is not available offline or its size differs.");
    return { path: q.path, source: new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }).decode(K.slice()), sha256: q.file.sha256 };
  }), I = F ? await Mu({ version: 1, rootPath: F.rootPath, files: [{ path: F.rootPath, source: S, sha256: x.sha256 }, ..._] }) : void 0;
  i?.throwIfAborted();
  const R = I ? I.program : g ? g.program : x.format === "openscad" ? $u(S) : { version: 1, language: "brickwright-cad-script", source: S, parameters: {} }, B = x.format === "openscad" ? ku(R) : g?.warnings ?? [], A = c + (x.format === "openscad" ? " OpenSCAD translated to editable CAD Script by the supported subset importer." : g ? ` JSCAD converted by the bounded subset interpreter to an editable CAD Script evaluated snapshot with default parameters ${JSON.stringify(g.parameters)}. Original JavaScript parameter definitions are not retained in the code node; no collision qualification.` : "") + (B.length ? " " + B.join(" ") : "");
  if (A.length > 4096)
    throw new Error("Incorporation modification notes exceed the provenance limit after recording source conversion.");
  hn(R);
  const j = ve(), X = ve(), Q = { format: "brickwright-cad", id: ve(), version: 5, title: b.title, units: "mm", roots: [j], nodes: {
    [j]: { id: j, kind: "code", program: R, name: b.title, color: "#76b7ce", transform: ut(), provenance: [X] }
  }, provenance: { version: 1, records: [{ id: X, asset: b, selectedFile: x, modificationNotes: A }] } }, G = vo(s.document);
  try {
    G.insert(Q, [0, 0, 0], { label: "Insert library source" }), i?.throwIfAborted();
    const K = (await a(G.state.document)).bodies.find((oe) => oe.id === G.state.selection[0]);
    if (!K || !Number.isFinite(K.volume) || K.volume <= 0 || !K.indices.length || !K.positions.every(Number.isFinite))
      throw new Error("Selected source did not produce a finite positive-volume kernel body.");
  } finally {
    G.dispose();
  }
  if (i?.throwIfAborted(), e.state.document !== s.document || e.state.revision !== s.revision)
    throw new Error("Project changed during model library insertion; retry against the current revision.");
  e.insert(Q, [0, 0, 0], { label: "Insert library source" });
}
async function bd(e, t, n, o = {}) {
  if (n.id !== t.id)
    throw new Error(p("Catalog entry and model differ"));
  const r = ld(n, o.preset, o.values), s = await ud(n, r), i = fd(e, t, n), a = Object.entries(r).filter(([b, x]) => n.params.find((M) => M.name === b)?.default !== x), c = [
    `Converted at ${a.length ? `parameters ${JSON.stringify(Object.fromEntries(a))}` : "the default parameters"}${o.preset ? ` (preset ${o.preset})` : ""} into ${s.parts.length} CAD Script code bod${s.parts.length === 1 ? "y" : "ies"}.`,
    s.skippedParts.length ? `Parts over CAD Script limits left out: ${s.skippedParts.map((b) => b.name).join(", ")}.` : "",
    o.notes?.trim() ?? ""
  ].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g, " ").slice(0, 4e3);
  return { fragment: dd(s, t.title, { provenance: { asset: i, selectedFile: i.original, modificationNotes: c } }), skipped: s.skippedParts, values: r };
}
async function rm(e, t, n, o, r) {
  r.signal?.throwIfAborted();
  const s = e.state, { fragment: i, skipped: a, values: c } = await bd(t, n, o, r), l = vo(s.document);
  try {
    l.insert(i, [0, 0, 0], { label: "Insert catalog model" }), r.signal?.throwIfAborted();
    const b = new Set(l.state.selection), M = (await r.evaluate(l.state.document)).bodies.filter((S) => b.has(S.id));
    if (M.length !== i.roots.length || M.some((S) => !Number.isFinite(S.volume) || S.volume <= 0 || !S.indices.length))
      throw new Error(p("The catalog model did not produce a finite positive-volume body for every part."));
  } finally {
    l.dispose();
  }
  if (r.signal?.throwIfAborted(), e.state.document !== s.document || e.state.revision !== s.revision)
    throw new Error(p("Project changed during model library insertion; retry against the current revision."));
  return e.insert(i, [0, 0, 0], { label: "Insert catalog model" }), { ids: [...e.state.selection], parts: i.roots.length, skipped: a, values: c };
}
const wd = ["iso", "top", "front", "right", "back", "left", "bottom"], xd = {
  iso: { eye: [1, -1, 0.8], up: [0, 0, 1] },
  top: { eye: [0, 0, 1], up: [0, 1, 0] },
  bottom: { eye: [0, 0, -1], up: [0, -1, 0] },
  front: { eye: [0, -1, 0], up: [0, 0, 1] },
  back: { eye: [0, 1, 0], up: [0, 0, 1] },
  right: { eye: [1, 0, 0], up: [0, 0, 1] },
  left: { eye: [-1, 0, 0], up: [0, 0, 1] }
}, so = (e) => {
  const t = Math.hypot(...e);
  return e.map((n) => n / t);
}, Zo = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], zn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function Md(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e), n = t ? parseInt(t[1], 16) : 10135476;
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
let Ho;
function $d(e) {
  Ho ?? (Ho = Uint32Array.from({ length: 256 }, (n, o) => {
    let r = o;
    for (let s = 0; s < 8; s++)
      r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
    return r >>> 0;
  }));
  let t = 4294967295;
  for (const n of e)
    t = Ho[(t ^ n) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function ya(e, t, n) {
  const o = new Uint8Array((e * 4 + 1) * t);
  for (let b = 0; b < t; b++)
    o[b * (e * 4 + 1)] = 0, o.set(n.subarray(b * e * 4, (b + 1) * e * 4), b * (e * 4 + 1) + 1);
  const r = (b, x) => {
    const M = new Uint8Array(12 + x.length), S = new DataView(M.buffer);
    return S.setUint32(0, x.length), M.set(new TextEncoder().encode(b), 4), M.set(x, 8), S.setUint32(8 + x.length, $d(M.subarray(4, 8 + x.length))), M;
  }, s = new Uint8Array(13), i = new DataView(s.buffer);
  i.setUint32(0, e), i.setUint32(4, t), s.set([8, 6, 0, 0, 0], 8);
  const a = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), r("IHDR", s), r("IDAT", vu(o)), r("IEND", new Uint8Array())], c = new Uint8Array(a.reduce((b, x) => b + x.length, 0));
  let l = 0;
  for (const b of a)
    c.set(b, l), l += b.length;
  return c;
}
function om(e, t = "iso", n = 512) {
  if (!wd.includes(t))
    throw new RangeError("Unknown render view");
  if (!Number.isInteger(n) || n < 64 || n > 1024)
    throw new RangeError("Render size must be an integer from 64 to 1024");
  const { eye: o, up: r } = xd[t], s = so(o), i = so(Zo(r, s)), a = Zo(s, i), c = so([0.4, -0.6, 1]), l = e.filter((A) => !A.hole && A.indices.length);
  let b = 1 / 0, x = -1 / 0, M = 1 / 0, S = -1 / 0;
  for (const A of l)
    for (let j = 0; j < A.positions.length; j += 3) {
      const X = [A.positions[j], A.positions[j + 1], A.positions[j + 2]], Q = zn(X, i), G = zn(X, a);
      b = Math.min(b, Q), x = Math.max(x, Q), M = Math.min(M, G), S = Math.max(S, G);
    }
  const g = new Uint8Array(n * n * 4), F = new Float64Array(n * n).fill(-1 / 0);
  for (let A = 0; A < n * n; A++)
    g.set([238, 242, 247, 255], A * 4);
  if (!l.length)
    return ya(n, n, g);
  const _ = Math.max(x - b, S - M, 1e-9), I = n * 0.9 / _, R = (b + x) / 2, B = (M + S) / 2;
  for (const A of l) {
    const j = A.reference ? [150, 150, 150] : Md(A.color), X = A.positions, Q = A.indices;
    for (let G = 0; G < Q.length; G += 3) {
      const q = [Q[G], Q[G + 1], Q[G + 2]].map(($) => [X[$ * 3], X[$ * 3 + 1], X[$ * 3 + 2]]), K = so(Zo(q[1].map(($, P) => $ - q[0][P]), q[2].map(($, P) => $ - q[0][P])));
      if (!K.every(Number.isFinite) || zn(K, s) <= 0)
        continue;
      const oe = 0.35 + 0.65 * Math.max(0, zn(K, c)), ce = j.map(($) => Math.min(255, Math.round($ * oe))), te = q.map(($) => [n / 2 + (zn($, i) - R) * I, n / 2 - (zn($, a) - B) * I, zn($, s)]), ue = Math.max(0, Math.floor(Math.min(te[0][0], te[1][0], te[2][0]))), d = Math.min(n - 1, Math.ceil(Math.max(te[0][0], te[1][0], te[2][0]))), m = Math.max(0, Math.floor(Math.min(te[0][1], te[1][1], te[2][1]))), y = Math.min(n - 1, Math.ceil(Math.max(te[0][1], te[1][1], te[2][1]))), h = (te[1][0] - te[0][0]) * (te[2][1] - te[0][1]) - (te[2][0] - te[0][0]) * (te[1][1] - te[0][1]);
      if (!(Math.abs(h) < 1e-12))
        for (let $ = m; $ <= y; $++)
          for (let P = ue; P <= d; P++) {
            const D = P + 0.5, W = $ + 0.5, V = ((te[1][0] - D) * (te[2][1] - W) - (te[2][0] - D) * (te[1][1] - W)) / h, ee = ((te[2][0] - D) * (te[0][1] - W) - (te[0][0] - D) * (te[2][1] - W)) / h, Y = 1 - V - ee;
            if (V < -1e-9 || ee < -1e-9 || Y < -1e-9)
              continue;
            const se = V * te[0][2] + ee * te[1][2] + Y * te[2][2], ne = $ * n + P;
            se <= F[ne] || (F[ne] = se, g.set([ce[0], ce[1], ce[2], 255], ne * 4));
          }
    }
  }
  return ya(n, n, g);
}
const kd = 5e-3;
function vd({ positions: e, indices: t }) {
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
const Sd = { polygon: "polygon2d", circle: "circle2d", rectangle: "rectangle2d", text: "text2d" };
function Os(e, t, n) {
  const o = Sd[e.kind];
  if (o && t.set(o, (t.get(o) ?? 0) + n), "profiles" in e)
    for (const r of e.profiles)
      Os(r, t, n);
  else "profile" in e && Os(e.profile, t, n);
}
function po(e, t = /* @__PURE__ */ new Map(), n = 1) {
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
      Os(e.profile, t, n);
      break;
    case "repeat":
      po(e.shape, t, n * e.count);
      break;
    default:
      if ("shapes" in e)
        for (const r of e.shapes)
          po(r, t, n);
      else "shape" in e && po(e.shape, t, n);
  }
  return t;
}
const ba = (e, t) => {
  const n = e.nodes[t];
  if (n?.kind === "code")
    try {
      return po(hn(n.program).shape);
    } catch {
      return;
    }
};
function sm(e, t) {
  const n = (l) => new Map(l.bodies.map((b) => [b.id, { volume: b.volume, pieces: vd(b) }])), o = n(e), r = n(t), s = [], i = [], a = /* @__PURE__ */ new Set(), c = (l) => {
    a.has(l) || !t.document.nodes[l] || (a.add(l), Za(t.document.nodes[l]).forEach(c));
  };
  t.document.roots.forEach(c);
  for (const l of e.document.roots) {
    const b = e.document.nodes[l], x = o.get(l);
    if (!b)
      continue;
    const M = x?.volume ?? 0, S = x?.pieces ?? 0;
    if (!t.document.roots.includes(l)) {
      a.has(l) || s.push({ id: l, name: b.name, kind: "body", volumeBefore: M, piecesBefore: S });
      continue;
    }
    const g = r.get(l);
    if (!x || !g)
      continue;
    const F = g.volume < x.volume * (1 - kd), _ = g.pieces < x.pieces;
    if (g.pieces > x.pieces && i.push({ id: l, name: t.document.nodes[l].name, piecesBefore: x.pieces, piecesAfter: g.pieces }), !F && !_)
      continue;
    const I = ba(e.document, l), R = ba(t.document, l);
    if (I && R) {
      const B = [...I].filter(([A, j]) => (R.get(A) ?? 0) < j).map(([A, j]) => `${A} ${j} → ${R.get(A) ?? 0}`);
      B.length && s.push({ id: l, name: b.name, kind: "part", parts: B, volumeBefore: M, volumeAfter: g.volume, piecesBefore: S, piecesAfter: g.pieces });
    } else _ && F && s.push({ id: l, name: b.name, kind: "part", volumeBefore: M, volumeAfter: g.volume, piecesBefore: S, piecesAfter: g.pieces });
  }
  for (const l of t.document.roots)
    if (!e.document.roots.includes(l)) {
      const b = r.get(l);
      b && b.pieces > 1 && i.push({ id: l, name: t.document.nodes[l].name, piecesAfter: b.pieces });
    }
  return { losses: s, pieces: i };
}
function im(e) {
  if (e.kind === "body")
    return p`${e.name} (${e.id}) is gone.`;
  const t = e.volumeAfter === void 0 ? "" : p` Volume ${e.volumeBefore.toFixed(1)} → ${e.volumeAfter.toFixed(1)} mm³.`, n = e.piecesAfter !== void 0 && e.piecesAfter !== e.piecesBefore ? p` Separate pieces ${e.piecesBefore} → ${e.piecesAfter}.` : "";
  return (e.parts?.length ? p`${e.name} (${e.id}) has fewer parts: ${e.parts.join(", ")}.` : p`${e.name} (${e.id}) has lost a piece.`) + t + n;
}
function am(e) {
  return e.piecesBefore === void 0 ? p`${e.name} (${e.id}) consists of ${e.piecesAfter} separate pieces.` : p`${e.name} (${e.id}) now consists of ${e.piecesAfter} separate pieces (before: ${e.piecesBefore}).`;
}
const cm = ["obj", "ply", "3mf"], Rc = 16 * 1024 * 1024, Yn = 75e4, wa = 256, Ws = (e, t, n) => "#" + [e, t, n].map((o) => Math.max(0, Math.min(255, Math.round(o))).toString(16).padStart(2, "0")).join("");
function Xs(e, t) {
  const n = e.filter((r) => r.positions.length >= 9);
  if (!n.length)
    throw new Error(p`The ${t} file has no triangles.`);
  if (n.length > wa)
    throw new Error(p`The ${t} file has more than ${wa} objects.`);
  if (n.reduce((r, s) => r + s.positions.length, 0) > Yn || n.some((r) => r.positions.some((s) => !Number.isFinite(s) || Math.abs(s) > 1e6)))
    throw new Error(p`The ${t} file has invalid or excessive triangle data.`);
  return n.map((r) => {
    const s = Nc(r.positions);
    return { ...r, indices: Array.from({ length: r.positions.length / 3 }, (i, a) => a), ...s ? { reoriented: s } : {} };
  });
}
const Zs = (e, t) => {
  if (e.byteLength > Rc)
    throw new Error(p`The ${t} file exceeds 16 MiB.`);
};
function Lc(e, t, n = {}) {
  const o = /\.(obj|ply|3mf)$/i.exec(e)?.[1].toLowerCase();
  return o === "obj" ? Id(t, n.mtl) : o === "ply" ? Dd(t) : o === "3mf" ? Rd(t) : void 0;
}
function lm(e, t, n = {}) {
  const o = e.replace(/^.*[\\/]/, "").replace(/\.(stl|obj|ply|3mf)$/i, "");
  let r;
  if (/\.stl$/i.test(e)) {
    if (t.byteLength > Rc)
      throw new Error(p`The ${"STL"} file exceeds 16 MiB.`);
    const { positions: x, indices: M, reoriented: S } = Dc(t);
    r = [{ name: o, positions: x, indices: M, ...S ? { reoriented: S } : {} }];
  } else
    r = Lc(e, t, n);
  if (!r)
    return;
  const s = /\.3mf$/i.test(e) ? Ad(t, n) : void 0, i = /* @__PURE__ */ new Set(), a = Rr(o), c = /* @__PURE__ */ new Set(), l = [];
  let b = 0;
  for (const x of r) {
    const M = ve(), S = (x.name.trim() || o).slice(0, 150);
    let g = S;
    for (let _ = 2; c.has(g); _++)
      g = `${S} ${_}`;
    c.add(g), a.nodes[M] = { positions: x.positions, indices: x.indices, id: M, kind: "mesh", name: g, color: x.color ?? "#eea52b", transform: ut() }, Ed(x) || (Object.assign(a.nodes[M], { reference: !0, surface: !0 }), l.push(g), a.version = Math.max(a.version, 30));
    const F = s?.recordsOf(x.objectId ?? "") ?? [];
    F.length && (a.nodes[M].provenance = [...F], F.forEach((_) => i.add(_))), a.roots.push(M), b += x.reoriented ?? 0;
  }
  return i.size && (a.version = Lr, a.provenance = { version: 1, records: s.records.filter((x) => i.has(x.id)) }), { fragment: a, reoriented: b, ...l.length ? { open: l } : {}, ...i.size ? { attribution: { records: i.size, changed: s.changed } } : {} };
}
function Ad(e, t) {
  const n = js.manifest.toLowerCase(), o = "3d/3dmodel.model", r = (l) => l.replace(/^\/+/, "").toLowerCase(), s = (l) => {
    if (l > Oc)
      throw new Error(p("The credits in this 3MF (Metadata/attribution.json) are too large to read. Nothing was imported, so that no credit is lost."));
    return !0;
  }, i = ec(e, { filter: (l) => r(l.name) === o || r(l.name) === n && s(l.originalSize) }), a = (l) => Object.entries(i).find(([b]) => r(b) === l)?.[1], c = a(n);
  return c && hd(c, Fs(a(o) ?? new Uint8Array()), t);
}
function Ed(e) {
  const t = Su({ positions: new Float32Array(e.positions), indices: new Uint32Array(e.indices) });
  if (!Au(t).watertight)
    return !1;
  const n = t.vertices, o = t.triangles;
  let r = 0;
  for (let s = 0; s < o.length; s += 3) {
    const i = o[s] * 3, a = o[s + 1] * 3, c = o[s + 2] * 3;
    r += n[i] * (n[a + 1] * n[c + 2] - n[a + 2] * n[c + 1]) - n[i + 1] * (n[a] * n[c + 2] - n[a + 2] * n[c]) + n[i + 2] * (n[a] * n[c + 1] - n[a + 1] * n[c]);
  }
  return r > 0;
}
function Cd(e) {
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const o of e.split(/\r?\n/)) {
    const r = o.trim(), [s, ...i] = r.split(/\s+/);
    if (s === "newmtl")
      n = i.join(" ");
    else if (s === "Kd" && n !== void 0) {
      const [a, c, l] = i.map(Number);
      [a, c, l].every(Number.isFinite) && t.set(n, Ws(a * 255, c * 255, l * 255));
    }
  }
  return t;
}
function Id(e, t) {
  Zs(e, "OBJ");
  const n = new TextDecoder().decode(e), o = t ? Cd(t) : /* @__PURE__ */ new Map(), r = [], s = [], i = [];
  let a, c = "", l, b = !1;
  const x = () => (a || (a = { name: c, positions: [], indices: [] }, l && o.has(l) && (a.color = o.get(l)), i.push(a)), a), M = (S) => {
    const g = Number(S.split("/")[0]), F = g < 0 ? r.length / 3 + g : g - 1;
    if (!Number.isInteger(g) || g === 0 || F < 0 || F >= r.length / 3)
      throw new Error(p("The OBJ file has a face that references a missing vertex."));
    return F;
  };
  for (const S of n.split(/\r?\n/)) {
    const g = S.replace(/#.*/, "").trim();
    if (!g)
      continue;
    const [F, ..._] = g.split(/\s+/);
    if (F === "v") {
      const I = _.map(Number);
      if (I.length < 3 || I.slice(0, 3).some((R) => !Number.isFinite(R)))
        throw new Error(p("The OBJ file has an invalid vertex."));
      if (r.push(I[0], I[1], I[2]), s.push(I.length >= 6 && I.slice(3, 6).every(Number.isFinite) ? I.slice(3, 6) : void 0), r.length > Yn * 4)
        throw new Error(p`The ${"OBJ"} file has invalid or excessive triangle data.`);
    } else if (F === "o" || F === "g") {
      const I = _.join(" ").trim();
      a && a.positions.length && (a = void 0), c = I, a && (a.name = I);
    } else if (F === "usemtl")
      l = _.join(" "), a && a.positions.length && o.has(l) && a.color !== o.get(l) ? a = void 0 : a && !a.positions.length && o.has(l) && (a.color = o.get(l));
    else if (F === "f") {
      const I = _.map(M);
      if (I.length < 3)
        continue;
      const R = x();
      b = !0;
      for (let B = 1; B + 1 < I.length; B++)
        for (const A of [I[0], I[B], I[B + 1]]) {
          R.positions.push(r[3 * A], r[3 * A + 1], r[3 * A + 2]);
          const j = s[A];
          j && (R.colorSum ?? (R.colorSum = [0, 0, 0]), R.colorCount = (R.colorCount ?? 0) + 1, j.forEach((X, Q) => R.colorSum[Q] += X));
        }
      if (R.positions.length > Yn)
        throw new Error(p`The ${"OBJ"} file has invalid or excessive triangle data.`);
    }
  }
  if (!b)
    throw new Error(p`The ${"OBJ"} file has no triangles.`);
  return Xs(i.map(({ colorSum: S, colorCount: g, ...F }) => ({ ...F, ...!F.color && S && g ? { color: Ws(...S.map((_) => _ / g * 255)) } : {} })), "OBJ");
}
function jd(e, t = "model.mtl") {
  if (e = e.filter((c) => !c.reference && !c.hole && c.indices.length > 0), !e.length)
    throw new Error(p("The design has no solid triangles to export"));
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
    const [l, b, x] = [1, 3, 5].map((M) => parseInt(c.slice(M, M + 2), 16) / 255);
    return [`newmtl ${o(c)}`, `Kd ${+l.toFixed(6)} ${+b.toFixed(6)} ${+x.toFixed(6)}`, "Ka 0 0 0", "Ks 0 0 0", "d 1", "illum 1", ""];
  })];
  return { obj: r.join(`
`) + `
`, mtl: a.join(`
`) };
}
function um(e, t, n = []) {
  const { obj: o, mtl: r } = jd(e, `${t}.mtl`);
  return pr({ [`${t}.obj`]: Zt(n.map((s) => `# ${s}
`).join("") + o), [`${t}.mtl`]: Zt(r) });
}
const Ds = { char: 1, int8: 1, uchar: 1, uint8: 1, short: 2, int16: 2, ushort: 2, uint16: 2, int: 4, int32: 4, uint: 4, uint32: 4, float: 4, float32: 4, double: 8, float64: 8 }, Od = {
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
}, Qo = (e) => Object.hasOwn(Ds, e), Dt = (e) => new Error(p`The PLY file cannot be read: ${e}`);
function Dd(e) {
  Zs(e, "PLY");
  const t = new TextDecoder("latin1").decode(e.subarray(0, Math.min(e.length, 1048576))), n = t.search(/^end_header[ \t]*\r?$/m);
  if (!/^﻿?ply\r?\n/.test(t) || n < 0)
    throw Dt("no ply header");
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
        throw Dt(oe);
      r = ce[1];
    } else if (ce[0] === "element") {
      const te = Number(ce[2]);
      if (ce.length !== 3 || !Number.isSafeInteger(te) || te < 0)
        throw Dt(oe);
      s.push({ name: ce[1], count: te, properties: [] });
    } else if (ce[0] === "property") {
      const te = s.at(-1);
      if (!te)
        throw Dt(oe);
      if (ce[1] === "list") {
        if (ce.length !== 5 || !Qo(ce[2]) || !Qo(ce[3]))
          throw Dt(oe);
        te.properties.push({ kind: "list", countType: ce[2], itemType: ce[3], name: ce[4] });
      } else {
        if (ce.length !== 3 || !Qo(ce[1]))
          throw Dt(oe);
        te.properties.push({ kind: "scalar", type: ce[1], name: ce[2] });
      }
    } else
      throw Dt(oe);
  }
  if (!r)
    throw Dt("no format");
  const i = s.find((oe) => oe.name === "vertex"), a = s.find((oe) => oe.name === "face");
  if (!i?.count || !a?.count)
    throw Dt(p("it needs vertex and face elements"));
  if (i.count * 3 > Yn * 4)
    throw new Error(p`The ${"PLY"} file has invalid or excessive triangle data.`);
  const c = (oe) => i.properties.findIndex((ce) => ce.kind === "scalar" && ce.name === oe), [l, b, x, M, S, g] = ["x", "y", "z", "red", "green", "blue"].map(c);
  if (l < 0 || b < 0 || x < 0)
    throw Dt(p("vertices need x, y and z"));
  const F = a.properties.findIndex((oe) => oe.kind === "list" && (oe.name === "vertex_indices" || oe.name === "vertex_index"));
  if (F < 0)
    throw Dt(p("faces need vertex_indices"));
  const _ = r === "ascii" ? new TextDecoder().decode(e.subarray(o)).split(/\s+/).filter(Boolean) : void 0, I = new DataView(e.buffer, e.byteOffset, e.byteLength), R = r === "binary_little_endian";
  let B = 0, A = o;
  const j = (oe) => {
    let ce;
    if (_) {
      if (B >= _.length)
        throw Dt(p("the data ends early"));
      ce = Number(_[B++]);
    } else {
      if (A + Ds[oe] > I.byteLength)
        throw Dt(p("the data ends early"));
      ce = Od[oe](I, A, R), A += Ds[oe];
    }
    if (!Number.isFinite(ce))
      throw Dt(p("a value is not a number"));
    return ce;
  }, X = [], Q = new Float64Array(i.count * 3), G = [0, 0, 0];
  let q = 0;
  const K = M >= 0 && i.properties[M].type.startsWith("float") ? 255 : 1;
  for (const oe of s)
    for (let ce = 0; ce < oe.count; ce++) {
      const te = [];
      let ue;
      for (const [d, m] of oe.properties.entries()) {
        if (m.kind === "scalar") {
          te[d] = j(m.type);
          continue;
        }
        const y = j(m.countType);
        if (!Number.isSafeInteger(y) || y < 0 || y > 1e6)
          throw Dt(p("a list has an invalid length"));
        const h = [];
        for (let $ = 0; $ < y; $++)
          h.push(j(m.itemType));
        oe === a && d === F && (ue = h);
      }
      if (oe === i)
        Q.set([te[l], te[b], te[x]], 3 * ce), M >= 0 && S >= 0 && g >= 0 && (G[0] += te[M] * K, G[1] += te[S] * K, G[2] += te[g] * K, q++);
      else if (oe === a && ue) {
        if (ue.some((d) => !Number.isInteger(d) || d < 0 || d >= i.count))
          throw new Error(p("The PLY file has a face that references a missing vertex."));
        for (let d = 1; d + 1 < ue.length; d++)
          for (const m of [ue[0], ue[d], ue[d + 1]])
            X.push(Q[3 * m], Q[3 * m + 1], Q[3 * m + 2]);
        if (X.length > Yn)
          throw new Error(p`The ${"PLY"} file has invalid or excessive triangle data.`);
      }
    }
  return Xs([{ name: "", positions: X, indices: [], ...q ? { color: Ws(G[0] / q, G[1] / q, G[2] / q) } : {} }], "PLY");
}
const Nd = { micron: 1e-3, millimeter: 1, centimeter: 10, inch: 25.4, foot: 304.8, meter: 1e3 }, Un = `(?:[^<>"']|"[^"<]*"|'[^'<]*')*`;
function dt(e, t) {
  for (const n of e.matchAll(/(?:^|\s)([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g))
    if (n[1] === t)
      return n[2] ?? n[3];
}
const Td = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function es(e) {
  if (e === void 0)
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const t = e.trim().split(/\s+/).map(Number);
  if (t.length !== 12 || t.some((n) => !Number.isFinite(n)))
    throw new Error(p("The 3MF file has an invalid transform."));
  return [t[0], t[3], t[6], t[9], t[1], t[4], t[7], t[10], t[2], t[5], t[8], t[11]];
}
function _d(e, t) {
  const n = new Array(12).fill(0);
  for (let o = 0; o < 3; o++) {
    for (let r = 0; r < 3; r++)
      n[o * 4 + r] = e[o * 4] * t[r] + e[o * 4 + 1] * t[4 + r] + e[o * 4 + 2] * t[8 + r];
    n[o * 4 + 3] = e[o * 4] * t[3] + e[o * 4 + 1] * t[7] + e[o * 4 + 2] * t[11] + e[o * 4 + 3];
  }
  return n;
}
const xa = (e) => e[0] * (e[5] * e[10] - e[6] * e[9]) - e[1] * (e[4] * e[10] - e[6] * e[8]) + e[2] * (e[4] * e[9] - e[5] * e[8]), Pd = (e) => e && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e) ? e.slice(0, 7).toLowerCase() : void 0;
function Rd(e) {
  Zs(e, "3MF");
  let t;
  try {
    t = ec(e);
  } catch {
    throw new Error(p("The 3MF file is not a readable ZIP archive."));
  }
  const n = (g) => `/${g.replace(/^\/+/, "")}`.toLowerCase(), o = new Map(Object.keys(t).map((g) => [n(g), g])), r = (g) => {
    const F = o.get(n(g));
    return F === void 0 ? void 0 : new TextDecoder().decode(t[F]);
  };
  let s;
  const i = r("_rels/.rels");
  if (i)
    for (const g of i.matchAll(/<Relationship\b([^>]*)\/?>/gi)) {
      const F = dt(g[1], "Target");
      if (F && /3dmodel$/.test(dt(g[1], "Type") ?? "") && o.has(n(F))) {
        s = F;
        break;
      }
    }
  if (s ?? (s = o.has(n("3D/3dmodel.model")) ? "3D/3dmodel.model" : void 0), !s || r(s) === void 0)
    throw new Error(p("The 3MF file has no 3D model part."));
  const a = /* @__PURE__ */ new Map(), c = (g) => {
    const F = a.get(n(g));
    if (F)
      return F;
    const _ = r(g);
    if (_ === void 0)
      throw new Error(p`The 3MF file is missing the model part ${g}.`);
    const I = new RegExp(`<model\\b(${Un})>`, "i").exec(_)?.[1] ?? "", R = Nd[dt(I, "unit") ?? "millimeter"];
    if (R === void 0)
      throw new Error(p("The 3MF file uses an unsupported unit."));
    const B = [...I.matchAll(/(?:^|\s)xmlns:([A-Za-z_][\w.-]*)\s*=\s*"([^"]*)"/g)].find((q) => q[2] === "http://schemas.microsoft.com/3dmanufacturing/production/2015/06")?.[1], A = /* @__PURE__ */ new Map();
    for (const q of _.matchAll(new RegExp(`<(?:[\\w]+:)?(basematerials|colorgroup)\\b(${Un})>([\\s\\S]*?)</(?:[\\w]+:)?\\1\\s*>`, "gi"))) {
      const K = dt(q[2], "id");
      K && A.set(K, [...q[3].matchAll(new RegExp(`<(?:[\\w]+:)?(?:base|color)\\b(${Un})/?>`, "gi"))].map((oe) => Pd(dt(oe[1], "displaycolor") ?? dt(oe[1], "color")) ?? ""));
    }
    const j = (q, K) => q === void 0 ? void 0 : A.get(q)?.[Number(K ?? 0)] || void 0, X = /* @__PURE__ */ new Map();
    for (const q of _.matchAll(new RegExp(`<object\\b(${Un})>([\\s\\S]*?)</object\\s*>`, "gi"))) {
      const K = dt(q[1], "id");
      if (!K)
        continue;
      const oe = { name: dt(q[1], "name") !== void 0 ? Td(dt(q[1], "name")) : void 0, color: j(dt(q[1], "pid"), dt(q[1], "pindex")) }, ce = /<mesh\b[^>]*>([\s\S]*?)<\/mesh\s*>/i.exec(q[2])?.[1];
      if (ce !== void 0) {
        const te = [];
        for (const m of ce.matchAll(/<vertex\b([^>]*)\/?\s*>/gi))
          te.push(...["x", "y", "z"].map((y) => Number(dt(m[1], y))));
        if (te.some((m) => !Number.isFinite(m)))
          throw new Error(p("The 3MF file has invalid vertex coordinates."));
        const ue = [], d = [];
        for (const m of ce.matchAll(/<triangle\b([^>]*)\/?\s*>/gi)) {
          const y = ["v1", "v2", "v3"].map((h) => Number(dt(m[1], h)));
          if (y.some((h) => !Number.isInteger(h) || h < 0 || h >= te.length / 3))
            throw new Error(p("The 3MF file has a triangle that references a missing vertex."));
          if (ue.push(y), d.push(j(dt(m[1], "pid") ?? dt(q[1], "pid"), dt(m[1], "p1"))), ue.length * 9 > Yn)
            throw new Error(p`The ${"3MF"} file has invalid or excessive triangle data.`);
        }
        oe.mesh = { vertices: te, triangles: ue, colors: d };
      } else {
        const te = /<components\b[^>]*>([\s\S]*?)<\/components\s*>/i.exec(q[2])?.[1] ?? "";
        oe.components = [...te.matchAll(new RegExp(`<component\\b(${Un})>`, "gi"))].map((ue) => ({ objectId: dt(ue[1], "objectid") ?? "", ...B && dt(ue[1], `${B}:path`) ? { path: dt(ue[1], `${B}:path`) } : {}, transform: es(dt(ue[1], "transform")) }));
      }
      X.set(K, oe);
    }
    const Q = new RegExp(`<build\\b${Un}(?:/\\s*>|>([\\s\\S]*?)</build\\s*>)`, "i").exec(_), G = { unit: R, objects: X, ...Q ? { build: Q[1] ?? "" } : {}, ...B ? { pathAttribute: `${B}:path` } : {} };
    return a.set(n(g), G), G;
  }, l = c(s), b = [];
  let x = 0;
  const M = (g, F, _, I, R) => {
    if (R > 64)
      throw new Error(p("The 3MF file nests components too deeply."));
    const B = F ? c(F) : l, A = B.objects.get(g);
    if (!A)
      throw new Error(p`The 3MF file references a missing object ${g}.`);
    if (I.color ?? (I.color = A.color), A.components) {
      for (const G of A.components)
        M(G.objectId, G.path ?? F, _d(_, G.transform), I, R + 1);
      return;
    }
    const j = A.mesh, X = xa(_) < 0, Q = l.unit;
    if (xa(_) === 0)
      throw new Error(p("The 3MF file has an invalid transform."));
    if (I.color ?? (I.color = j.colors.find(Boolean)), x += j.triangles.length, x * 9 > Yn)
      throw new Error(p`The ${"3MF"} file has invalid or excessive triangle data.`);
    for (const [G, q, K] of j.triangles)
      for (const oe of X ? [G, K, q] : [G, q, K]) {
        const ce = j.vertices[3 * oe], te = j.vertices[3 * oe + 1], ue = j.vertices[3 * oe + 2];
        I.positions.push((_[0] * ce + _[1] * te + _[2] * ue + _[3]) * Q, (_[4] * ce + _[5] * te + _[6] * ue + _[7]) * Q, (_[8] * ce + _[9] * te + _[10] * ue + _[11]) * Q);
      }
  }, S = l.build !== void 0 ? [...l.build.matchAll(new RegExp(`<item\\b(${Un})>`, "gi"))].map((g) => ({ objectId: dt(g[1], "objectid") ?? "", path: l.pathAttribute ? dt(g[1], l.pathAttribute) : void 0, transform: es(dt(g[1], "transform")) })) : [...l.objects.keys()].map((g) => ({ objectId: g, path: void 0, transform: es(void 0) }));
  for (const g of S) {
    const _ = { name: (g.path ? c(g.path) : l).objects.get(g.objectId)?.name?.trim() || p`Object ${g.objectId}`, positions: [], indices: [], ...g.path ? {} : { objectId: g.objectId } };
    M(g.objectId, g.path, g.transform, _, 0), b.push(_);
  }
  return Xs(b, "3MF");
}
const ht = 1e-3, Ld = 1e-3, nr = 1e-6, ts = 1e-9, ns = 1e-12, Fd = 1e-6, rs = 1e-9, Nt = (e) => e.replace(/[<>&"']/g, (t) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[t]), io = (e, t) => {
  const o = e.trim().replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || t;
  return /^[a-zA-Z_]/.test(o) ? o : `_${o}`;
}, lt = (e) => {
  const t = Math.abs(e) < 1e-12 ? 0 : e;
  return Number(t.toFixed(9)).toString();
}, Jn = (e) => `${lt(e[0])} ${lt(e[1])} ${lt(e[2])}`;
function Bd(e) {
  const t = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e.trim());
  return t ? `${lt(parseInt(t[1], 16) / 255)} ${lt(parseInt(t[2], 16) / 255)} ${lt(parseInt(t[3], 16) / 255)} 1` : "0.8 0.8 0.8 1";
}
function zd(e, t) {
  const n = e.indices.length / 3, o = new Uint8Array(84 + n * 50), r = new DataView(o.buffer);
  o.set(new TextEncoder().encode("CrispCAD URDF | metres")), r.setUint32(80, n, !0);
  const s = e.positions, i = e.indices, a = t[0], c = t[1], l = t[2];
  let b = 84;
  for (let x = 0; x < i.length; x += 3) {
    const M = i[x] * 3, S = i[x + 1] * 3, g = i[x + 2] * 3, F = s[M] * ht - a, _ = s[M + 1] * ht - c, I = s[M + 2] * ht - l, R = s[S] * ht - a, B = s[S + 1] * ht - c, A = s[S + 2] * ht - l, j = s[g] * ht - a, X = s[g + 1] * ht - c, Q = s[g + 2] * ht - l, G = R - F, q = B - _, K = A - I, oe = j - F, ce = X - _, te = Q - I, ue = q * te - K * ce, d = K * oe - G * te, m = G * ce - q * oe, y = Math.hypot(ue, d, m) || 1;
    r.setFloat32(b, ue / y, !0), r.setFloat32(b + 4, d / y, !0), r.setFloat32(b + 8, m / y, !0), r.setFloat32(b + 12, F, !0), r.setFloat32(b + 16, _, !0), r.setFloat32(b + 20, I, !0), r.setFloat32(b + 24, R, !0), r.setFloat32(b + 28, B, !0), r.setFloat32(b + 32, A, !0), r.setFloat32(b + 36, j, !0), r.setFloat32(b + 40, X, !0), r.setFloat32(b + 44, Q, !0), b += 50;
  }
  return o;
}
const Ud = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
};
function Jd(e, t, n = {}) {
  const o = t.filter((d) => !d.reference && !d.hole && d.indices.length > 0);
  if (!o.length)
    throw new Error(p("The design has no solid triangles to export"));
  const r = io(n.name ?? e.title ?? "robot", "robot"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = rn().densityKgM3, a = /* @__PURE__ */ new Set(["world"]), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const d of o) {
    l.set(d.id, d);
    const m = io(d.name || d.id, "link");
    let y = m, h = 2;
    for (; a.has(y); )
      y = `${m}_${h++}`;
    a.add(y), c.set(d.id, y);
  }
  const b = (e.joints ?? []).filter((d) => l.has(d.bodyA) && l.has(d.bodyB)), x = /* @__PURE__ */ new Map();
  for (const d of o)
    x.set(d.id, []);
  for (const d of b)
    x.get(d.bodyA).push({ joint: d, other: d.bodyB, reversed: !1 }), x.get(d.bodyB).push({ joint: d, other: d.bodyA, reversed: !0 });
  const M = [...o].sort((d, m) => {
    const y = e.nodes[d.id]?.physics?.motion === "static" ? 0 : 1, h = e.nodes[m.id]?.physics?.motion === "static" ? 0 : 1;
    return y - h;
  }).map((d) => d.id), S = /* @__PURE__ */ new Set(), g = [], F = [], _ = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map(), R = (d, m) => {
    const y = e.nodes[d.bodyA], h = e.nodes[d.bodyB], $ = m ? h : y, P = m ? d.anchorB : d.anchorA, D = m ? d.axisB : d.axisA, W = $ ? Pn(P, $.transform) : P, V = $ ? Xt(D, $.transform.rotation) : D, ee = Ud(m ? [-V[0], -V[1], -V[2]] : V);
    return {
      anchorM: [W[0] * ht, W[1] * ht, W[2] * ht],
      axisWorld: ee
    };
  };
  for (const d of M) {
    if (S.has(d))
      continue;
    S.add(d), g.push(d), I.set(d, [0, 0, 0]);
    const m = [d];
    for (; m.length; ) {
      const y = m.shift();
      for (const h of x.get(y) ?? []) {
        if (S.has(h.other))
          continue;
        S.add(h.other), _.add(h.joint.id);
        const { anchorM: $, axisWorld: P } = R(h.joint, h.reversed);
        I.set(h.other, $), F.push({
          joint: h.joint,
          parentId: y,
          childId: h.other,
          reversed: h.reversed,
          anchorM: $,
          axisWorld: P
        }), m.push(h.other);
      }
    }
  }
  const B = b.filter((d) => !_.has(d.id)).map((d) => d.id), A = Bs(o), j = new Map(A.map((d) => [d.id, d])), X = {}, Q = [], G = ['<?xml version="1.0" encoding="UTF-8"?>'];
  if (n.credits?.length)
    for (const d of n.credits)
      G.push(`<!-- ${d.replace(/--/g, "- -")} -->`);
  B.length && G.push(`<!-- Note: URDF is a kinematic tree; closed-loop joints omitted: ${B.map((d) => d.replace(/--/g, "- -")).join(", ")} -->`), G.push(`<robot name="${Nt(r)}">`);
  const q = g.length > 1;
  q && G.push('  <link name="world"/>');
  let K = 0;
  for (const d of o) {
    const m = c.get(d.id), y = I.get(d.id) ?? [0, 0, 0], h = `${s}/${m}.stl`;
    X[h] = zd(d, y);
    const $ = e.nodes[d.id], P = $?.physics?.densityKgM3 ?? i, D = $?.physics?.massOverride, W = j.get(d.id), V = W ? zs(W, P) : null, ee = V ? Math.max(ts, Math.abs(V.massG) * Ld) : ts, Y = D?.massKg !== void 0 ? Math.max(ts, D.massKg) : ee;
    K += Y;
    const se = D?.centerOfMassMm && $ ? Pn(D.centerOfMassMm, $.transform) : V ? V.centroidMm : null, ne = se ? [
      se[0] * ht - y[0],
      se[1] * ht - y[1],
      se[2] * ht - y[2]
    ] : [0, 0, 0];
    let H = V?.inertiaKgMm2;
    if (D?.inertiaKgMm2 && $) {
      const [Me, z, me] = D.inertiaKgMm2, ye = Xt([1, 0, 0], $.transform.rotation), pe = Xt([0, 1, 0], $.transform.rotation), xe = Xt([0, 0, 1], $.transform.rotation);
      H = [0, 1, 2].map((Ie) => [0, 1, 2].map((ke) => ye[Ie] * Me * ye[ke] + pe[Ie] * z * pe[ke] + xe[Ie] * me * xe[ke]));
    } else if (D?.massKg !== void 0 && H && ee > 0) {
      const Me = Y / ee;
      H = H.map((z) => z.map((me) => me * Me));
    }
    const re = Math.max(ns, (H?.[0]?.[0] ?? 0) * nr), ge = Math.max(ns, (H?.[1]?.[1] ?? 0) * nr), De = Math.max(ns, (H?.[2]?.[2] ?? 0) * nr), Ke = (H?.[0]?.[1] ?? 0) * nr, L = (H?.[0]?.[2] ?? 0) * nr, N = (H?.[1]?.[2] ?? 0) * nr;
    G.push(`  <link name="${Nt(m)}">`), G.push("    <inertial>"), G.push(`      <origin xyz="${Jn(ne)}" rpy="0 0 0"/>`), G.push(`      <mass value="${lt(Y)}"/>`), G.push(`      <inertia ixx="${lt(re)}" ixy="${lt(Ke)}" ixz="${lt(L)}" iyy="${lt(ge)}" iyz="${lt(N)}" izz="${lt(De)}"/>`), G.push("    </inertial>"), G.push("    <visual>"), G.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), G.push(`      <geometry><mesh filename="${Nt(h)}"/></geometry>`), G.push(`      <material name="${Nt(m)}_mat"><color rgba="${Bd(d.color)}"/></material>`), G.push("    </visual>");
    const U = $?.physics?.collisionMode ?? "compound";
    if (U === "box") {
      const Me = [
        (d.bounds.min[0] + d.bounds.max[0]) * 0.5 * ht - y[0],
        (d.bounds.min[1] + d.bounds.max[1]) * 0.5 * ht - y[1],
        (d.bounds.min[2] + d.bounds.max[2]) * 0.5 * ht - y[2]
      ], z = [
        Math.max(1e-6, (d.bounds.max[0] - d.bounds.min[0]) * ht),
        Math.max(1e-6, (d.bounds.max[1] - d.bounds.min[1]) * ht),
        Math.max(1e-6, (d.bounds.max[2] - d.bounds.min[2]) * ht)
      ];
      G.push("    <collision>"), G.push(`      <origin xyz="${Jn(Me)}" rpy="0 0 0"/>`), G.push(`      <geometry><box size="${Jn(z)}"/></geometry>`), G.push("    </collision>");
    } else U !== "none" && (G.push("    <collision>"), G.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), G.push(`      <geometry><mesh filename="${Nt(h)}"/></geometry>`), G.push("    </collision>"));
    G.push("  </link>"), Q.push({ id: d.id, linkName: m, meshFile: h, massKg: Y, originM: y });
  }
  const oe = /* @__PURE__ */ new Set(), ce = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map();
  for (const d of F) {
    const m = io(d.joint.id, "joint");
    let y = m, h = 2;
    for (; oe.has(y); )
      y = `${m}_${h++}`;
    oe.add(y), ce.set(d.joint.id, y), te.set(d.joint.id, d.reversed);
  }
  const ue = [];
  if (q)
    for (const d of g) {
      const m = c.get(d), y = io(`world_to_${m}`, "world_joint");
      G.push(`  <joint name="${Nt(y)}" type="fixed">`), G.push('    <parent link="world"/>'), G.push(`    <child link="${Nt(m)}"/>`), G.push('    <origin xyz="0 0 0" rpy="0 0 0"/>'), G.push("  </joint>"), ue.push({ id: y, urdfName: y, type: "fixed", parent: "world", child: m });
    }
  for (const d of F) {
    const { joint: m, parentId: y, childId: h, reversed: $, anchorM: P, axisWorld: D } = d, W = c.get(y), V = c.get(h), ee = I.get(y) ?? [0, 0, 0], Y = [
      P[0] - ee[0],
      P[1] - ee[1],
      P[2] - ee[2]
    ], se = ce.get(m.id);
    if (m.kind === "pivot") {
      const re = `${se}_pivot_x`, ge = `${se}_pivot_y`;
      for (const N of [re, ge])
        G.push(`  <link name="${Nt(N)}">`), G.push("    <inertial>"), G.push('      <origin xyz="0 0 0" rpy="0 0 0"/>'), G.push(`      <mass value="${lt(Fd)}"/>`), G.push(`      <inertia ixx="${lt(rs)}" ixy="0" ixz="0" iyy="${lt(rs)}" iyz="0" izz="${lt(rs)}"/>`), G.push("    </inertial>"), G.push("  </link>");
      const De = [
        [`${se}_rx`, W, re, Y, [1, 0, 0]],
        [`${se}_ry`, re, ge, [0, 0, 0], [0, 1, 0]],
        [`${se}_rz`, ge, V, [0, 0, 0], [0, 0, 1]]
      ], Ke = m.coneAngle !== void 0, L = Ke ? "revolute" : "continuous";
      for (const [N, U, Me, z, me] of De)
        G.push(`  <joint name="${Nt(N)}" type="${L}">`), G.push(`    <parent link="${Nt(U)}"/>`), G.push(`    <child link="${Nt(Me)}"/>`), G.push(`    <origin xyz="${Jn(z)}" rpy="0 0 0"/>`), G.push(`    <axis xyz="${Jn(me)}"/>`), Ke ? G.push(`    <limit lower="${lt(-m.coneAngle)}" upper="${lt(m.coneAngle)}" effort="10" velocity="6"/>`) : G.push('    <limit effort="10" velocity="6"/>'), G.push("  </joint>");
      ue.push({ id: m.id, urdfName: se, type: "pivot-3dof", parent: W, child: V });
      continue;
    }
    const ne = m.limits ? $ ? [-m.limits[1], -m.limits[0]] : m.limits : void 0;
    let H;
    if (m.kind === "fixed" ? H = "fixed" : m.kind === "slider" ? H = "prismatic" : H = ne ? "revolute" : "continuous", G.push(`  <joint name="${Nt(se)}" type="${H}">`), G.push(`    <parent link="${Nt(W)}"/>`), G.push(`    <child link="${Nt(V)}"/>`), G.push(`    <origin xyz="${Jn(Y)}" rpy="0 0 0"/>`), H !== "fixed" && G.push(`    <axis xyz="${Jn(D)}"/>`), H === "revolute" && ne)
      G.push(`    <limit lower="${lt(ne[0])}" upper="${lt(ne[1])}" effort="10" velocity="6"/>`);
    else if (H === "continuous")
      G.push('    <limit effort="10" velocity="6"/>');
    else if (H === "prismatic") {
      const re = (ne ? ne[0] : -1e3) * ht, ge = (ne ? ne[1] : 1e3) * ht;
      G.push(`    <limit lower="${lt(re)}" upper="${lt(ge)}" effort="50" velocity="1"/>`);
    }
    if (m.gearMesh && ce.has(m.gearMesh.joint)) {
      const re = ce.get(m.gearMesh.joint), ge = $ !== !!te.get(m.gearMesh.joint) ? -1 : 1, De = m.gearMesh.ratio * ge;
      G.push(`    <mimic joint="${Nt(re)}" multiplier="${lt(De)}" offset="0"/>`);
    }
    G.push("  </joint>"), ue.push({ id: m.id, urdfName: se, type: H, parent: W, child: V });
  }
  return G.push("</robot>"), {
    urdf: `${G.join(`
`)}
`,
    meshes: X,
    report: {
      robotName: r,
      links: Q,
      joints: ue,
      omittedLoopJoints: B,
      totalMassKg: K
    }
  };
}
function fm(e, t, n = {}) {
  const { urdf: o, meshes: r, report: s } = Jd(e, t, n), i = {
    [`${s.robotName}.urdf`]: Zt(o),
    ...r
  }, a = pr(i);
  if (a.byteLength > 64 * 1024 * 1024)
    throw new Error(p("The URDF archive exceeds 64 MiB; no export was delivered."));
  return { bytes: a, report: s };
}
const mt = 1e-3, Vd = 1e-3, rr = 1e-6, os = 1e-9, ss = 1e-12;
function Xe(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Er(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function Ma(e, t) {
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
function qd(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16), o = (n >> 16 & 255) / 255, r = (n >> 8 & 255) / 255, s = (n & 255) / 255;
  return `${jt(o)} ${jt(r)} ${jt(s)} 1`;
}
function Kd(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function Yd(e, t) {
  const { positions: n, indices: o } = e, r = Math.floor(o.length / 3), s = new ArrayBuffer(84 + r * 50), i = new DataView(s), a = new TextEncoder().encode(`CrispCAD MJCF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(s, 0, a.length).set(a), i.setUint32(80, r, !0);
  let c = 84;
  for (let l = 0; l < o.length; l += 3) {
    const b = o[l] * 3, x = o[l + 1] * 3, M = o[l + 2] * 3, S = n[b] * mt - t[0], g = n[b + 1] * mt - t[1], F = n[b + 2] * mt - t[2], _ = n[x] * mt - t[0], I = n[x + 1] * mt - t[1], R = n[x + 2] * mt - t[2], B = n[M] * mt - t[0], A = n[M + 1] * mt - t[1], j = n[M + 2] * mt - t[2], X = _ - S, Q = I - g, G = R - F, q = B - S, K = A - g, oe = j - F;
    let ce = Q * oe - G * K, te = G * q - X * oe, ue = X * K - Q * q;
    const d = Math.hypot(ce, te, ue);
    d > 0 ? (ce /= d, te /= d, ue /= d) : (ce = 0, te = 0, ue = 0), i.setFloat32(c, ce, !0), c += 4, i.setFloat32(c, te, !0), c += 4, i.setFloat32(c, ue, !0), c += 4, i.setFloat32(c, S, !0), c += 4, i.setFloat32(c, g, !0), c += 4, i.setFloat32(c, F, !0), c += 4, i.setFloat32(c, _, !0), c += 4, i.setFloat32(c, I, !0), c += 4, i.setFloat32(c, R, !0), c += 4, i.setFloat32(c, B, !0), c += 4, i.setFloat32(c, A, !0), c += 4, i.setFloat32(c, j, !0), c += 4, i.setUint16(c, 0, !0), c += 2;
  }
  return new Uint8Array(s);
}
function Gd(e, t, n = {}) {
  const o = t.filter((D) => !D.reference && !D.hole && D.indices.length > 0);
  if (!o.length)
    throw new Error(p("There are no solid bodies to export"));
  const r = Er(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = Eu(e), a = new Map(o.map((D) => [D.id, D])), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  for (const D of o)
    l.set(D.id, Ma(Er(D.name, `body_${D.id.slice(0, 6)}`), c));
  const b = (e.joints ?? []).filter((D) => a.has(D.bodyA) && a.has(D.bodyB)), x = /* @__PURE__ */ new Map();
  for (const D of o)
    x.set(D.id, []);
  for (const D of b)
    x.get(D.bodyA).push(D), x.get(D.bodyB).push(D);
  const M = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Set(), F = [], _ = [], I = (D) => e.nodes[D]?.physics?.motion === "static", R = [...o.map((D) => D.id)].sort((D, W) => Number(I(W)) - Number(I(D))), B = (D, W) => {
    const V = W ? D.bodyB : D.bodyA, ee = e.nodes[V], Y = W ? D.anchorB : D.anchorA, se = W ? D.axisB : D.axisA, ne = ee ? Pn(Y, ee.transform) : Y, H = ee ? Xt(se, ee.transform.rotation) : se, re = Kd(W ? [-H[0], -H[1], -H[2]] : H);
    return {
      anchorWorldM: [ne[0] * mt, ne[1] * mt, ne[2] * mt],
      axisWorld: re
    };
  };
  for (const D of R) {
    if (M.has(D))
      continue;
    M.add(D), _.push(D);
    const W = [D];
    for (; W.length; ) {
      const V = W.shift();
      for (const ee of x.get(V) ?? []) {
        if (g.has(ee.id))
          continue;
        const Y = ee.bodyA === V ? ee.bodyB : ee.bodyA;
        if (M.has(Y))
          continue;
        M.add(Y), g.add(ee.id);
        const se = ee.bodyB === V, { anchorWorldM: ne, axisWorld: H } = B(ee, se), re = S.get(V) ?? [];
        re.push({ joint: ee, parentId: V, childId: Y, flipped: se, anchorWorldM: ne, axisWorld: H }), S.set(V, re), W.push(Y);
      }
    }
  }
  for (const D of b)
    g.has(D.id) || F.push(D);
  const A = /* @__PURE__ */ new Map();
  for (const D of _) {
    A.set(D, [0, 0, 0]);
    const W = [D];
    for (; W.length; ) {
      const V = W.pop();
      for (const ee of S.get(V) ?? [])
        A.set(ee.childId, ee.anchorWorldM), W.push(ee.childId);
    }
  }
  const j = Bs(o), X = new Map(j.map((D) => [D.id, D])), Q = rn().densityKgM3, G = {}, q = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Map(), oe = [];
  let ce = 0;
  const te = ['<?xml version="1.0" encoding="utf-8"?>'];
  te.push("<!-- Generated by CrispCAD (MJCF / MuJoCo XML) -->");
  for (const D of n.credits ?? [])
    te.push(`<!-- ${D.replace(/--/g, "- -")} -->`);
  te.push(`<mujoco model="${Xe(r)}">`), te.push(`  <compiler angle="radian" meshdir="${Xe(s)}" autolimits="true"/>`), te.push(`  <option gravity="${On(i.gravity)}" timestep="0.005"/>`), te.push("  <asset>");
  for (const D of o) {
    const W = l.get(D.id), V = A.get(D.id) ?? [0, 0, 0], ee = `${W}.stl`;
    G[`${s}/${ee}`] = Yd(D, V), te.push(`    <mesh name="${Xe(W)}_mesh" file="${Xe(ee)}"/>`);
  }
  te.push("  </asset>");
  const ue = (D, W, V, ee) => {
    const Y = a.get(D), se = e.nodes[D], ne = l.get(D), H = A.get(D) ?? [0, 0, 0], re = [
      H[0] - W[0],
      H[1] - W[1],
      H[2] - W[2]
    ];
    if (te.push(`${ee}<body name="${Xe(ne)}" pos="${On(re)}">`), !V)
      I(D) || te.push(`${ee}  <freejoint name="${Xe(ne)}_free"/>`);
    else if (V.joint.kind !== "fixed") {
      const _e = V.joint, Ye = Ma(Er(_e.control?.port ? `joint_${_e.control.port}` : `${_e.kind}_${ne}`, `joint_${_e.id.slice(0, 6)}`), q);
      K.set(_e.id, Ye);
      const Mt = _e.kind === "hinge" ? "hinge" : _e.kind === "slider" ? "slide" : "ball", wt = [`name="${Xe(Ye)}"`, `type="${Mt}"`, 'pos="0 0 0"'];
      if (Mt !== "ball" && wt.push(`axis="${On(V.axisWorld)}"`), _e.limits && (_e.kind === "hinge" || _e.kind === "slider")) {
        const nt = _e.kind === "slider" ? mt : 1, [Ht, Qt] = V.flipped ? [-_e.limits[1] * nt, -_e.limits[0] * nt] : [_e.limits[0] * nt, _e.limits[1] * nt];
        wt.push('limited="true"', `range="${jt(Ht)} ${jt(Qt)}"`);
      } else _e.kind === "pivot" && _e.coneAngle !== void 0 && wt.push('limited="true"', `range="0 ${jt(_e.coneAngle)}"`);
      if (_e.spring && (_e.spring.stiffness > 0 && wt.push(`stiffness="${jt(_e.spring.stiffness)}"`), _e.spring.damping > 0 && wt.push(`damping="${jt(_e.spring.damping)}"`), _e.spring.rest !== void 0)) {
        const nt = (_e.kind === "slider" ? _e.spring.rest * mt : _e.spring.rest) * (V.flipped ? -1 : 1);
        wt.push(`springref="${jt(nt)}"`);
      }
      if (te.push(`${ee}  <joint ${wt.join(" ")}/>`), _e.drive) {
        const nt = jt(_e.drive.maxEffort);
        _e.drive.mode === "position" ? oe.push(`    <position name="${Xe(Ye)}_act" joint="${Xe(Ye)}" kp="20" forcerange="-${nt} ${nt}"/>`) : _e.drive.mode === "velocity" ? oe.push(`    <velocity name="${Xe(Ye)}_act" joint="${Xe(Ye)}" kv="5" forcerange="-${nt} ${nt}"/>`) : oe.push(`    <motor name="${Xe(Ye)}_act" joint="${Xe(Ye)}" ctrlrange="-${nt} ${nt}" forcerange="-${nt} ${nt}"/>`);
      } else if (_e.control?.port) {
        const nt = _e.kind === "slider" ? "10" : "1";
        oe.push(`    <velocity name="${Xe(Ye)}_motor" joint="${Xe(Ye)}" kv="5" forcerange="-${nt} ${nt}"/>`);
      }
    }
    const ge = se?.physics?.densityKgM3 ?? Q, De = se?.physics?.massOverride, Ke = X.get(D), L = Ke ? zs(Ke, ge) : null, N = L ? Math.max(os, Math.abs(L.massG) * Vd) : os, U = De?.massKg !== void 0 ? Math.max(os, De.massKg) : N;
    ce += U;
    const Me = De?.centerOfMassMm && se ? Pn(De.centerOfMassMm, se.transform) : L ? L.centroidMm : null, z = Me ? [Me[0] * mt - H[0], Me[1] * mt - H[1], Me[2] * mt - H[2]] : [0, 0, 0];
    let me = L?.inertiaKgMm2;
    if (De?.inertiaKgMm2 && se) {
      const [_e, Ye, Mt] = De.inertiaKgMm2, wt = Xt([1, 0, 0], se.transform.rotation), nt = Xt([0, 1, 0], se.transform.rotation), Ht = Xt([0, 0, 1], se.transform.rotation);
      me = [0, 1, 2].map((Qt) => [0, 1, 2].map((Sn) => wt[Qt] * _e * wt[Sn] + nt[Qt] * Ye * nt[Sn] + Ht[Qt] * Mt * Ht[Sn]));
    } else if (De?.massKg !== void 0 && me && N > 0) {
      const _e = U / N;
      me = me.map((Ye) => Ye.map((Mt) => Mt * _e));
    }
    const ye = Math.max(ss, (me?.[0]?.[0] ?? 0) * rr), pe = Math.max(ss, (me?.[1]?.[1] ?? 0) * rr), xe = Math.max(ss, (me?.[2]?.[2] ?? 0) * rr), Ie = (me?.[0]?.[1] ?? 0) * rr, ke = (me?.[0]?.[2] ?? 0) * rr, Ne = (me?.[1]?.[2] ?? 0) * rr;
    te.push(`${ee}  <inertial pos="${On(z)}" mass="${jt(U)}" fullinertia="${On([ye, pe, xe, Ie, ke, Ne])}"/>`);
    const Fe = se?.physics?.collisionMode ?? "compound", Je = se?.physics?.friction ?? rn().friction, He = qd(Y.color);
    if (Fe === "none")
      te.push(`${ee}  <geom name="${Xe(ne)}_visual" type="mesh" mesh="${Xe(ne)}_mesh" rgba="${He}" contype="0" conaffinity="0"/>`);
    else if (Fe === "box") {
      te.push(`${ee}  <geom name="${Xe(ne)}_visual" type="mesh" mesh="${Xe(ne)}_mesh" rgba="${He}" contype="0" conaffinity="0"/>`);
      const _e = [
        (Y.bounds.min[0] + Y.bounds.max[0]) * 0.5 * mt - H[0],
        (Y.bounds.min[1] + Y.bounds.max[1]) * 0.5 * mt - H[1],
        (Y.bounds.min[2] + Y.bounds.max[2]) * 0.5 * mt - H[2]
      ], Ye = [
        Math.max(1e-5, (Y.bounds.max[0] - Y.bounds.min[0]) * 0.5 * mt),
        Math.max(1e-5, (Y.bounds.max[1] - Y.bounds.min[1]) * 0.5 * mt),
        Math.max(1e-5, (Y.bounds.max[2] - Y.bounds.min[2]) * 0.5 * mt)
      ];
      te.push(`${ee}  <geom name="${Xe(ne)}_col" type="box" pos="${On(_e)}" size="${On(Ye)}" friction="${jt(Je)} 0.005 0.0001" rgba="0 0 0 0"/>`);
    } else
      te.push(`${ee}  <geom name="${Xe(ne)}_geom" type="mesh" mesh="${Xe(ne)}_mesh" rgba="${He}" friction="${jt(Je)} 0.005 0.0001"/>`);
    for (const _e of S.get(D) ?? [])
      ue(_e.childId, H, _e, `${ee}  `);
    te.push(`${ee}</body>`);
  };
  te.push("  <worldbody>"), i.ground !== !1 && te.push(`    <geom name="ground" type="plane" pos="0 0 0" size="2 2 0.01" friction="${jt(i.groundFriction)} 0.005 0.0001" rgba="0.85 0.87 0.9 1"/>`);
  for (const D of _)
    ue(D, [0, 0, 0], void 0, "    ");
  te.push("  </worldbody>");
  const d = /* @__PURE__ */ new Set(), m = [], y = (D, W) => {
    if (D === W || !l.has(D) || !l.has(W))
      return;
    const V = D < W ? `${D}\0${W}` : `${W}\0${D}`;
    d.has(V) || (d.add(V), m.push(`    <exclude body1="${Xe(l.get(D))}" body2="${Xe(l.get(W))}"/>`));
  };
  for (const [D, W] of i.collisionExclusions ?? [])
    y(D, W);
  for (const D of b)
    (D.collideConnected === !1 || i.ignoreJointedCollisions === !0 && D.collideConnected !== !0) && y(D.bodyA, D.bodyB);
  m.length && (te.push("  <contact>"), te.push(...m), te.push("  </contact>"));
  const h = [], $ = [], P = [];
  for (const D of F) {
    const W = l.get(D.bodyA), V = l.get(D.bodyB), ee = `loop_${Er(D.id, "joint")}`;
    if ($.push(D.id), D.kind === "fixed")
      h.push(`    <weld name="${Xe(ee)}" body1="${Xe(W)}" body2="${Xe(V)}"/>`);
    else {
      const { anchorWorldM: Y } = B(D, !1), se = A.get(D.bodyA) ?? [0, 0, 0], ne = [
        Y[0] - se[0],
        Y[1] - se[1],
        Y[2] - se[2]
      ];
      h.push(`    <connect name="${Xe(ee)}" body1="${Xe(W)}" body2="${Xe(V)}" anchor="${On(ne)}"/>`);
    }
  }
  for (const D of b) {
    if (D.kind !== "hinge" || !D.gearMesh)
      continue;
    const W = K.get(D.id), V = K.get(D.gearMesh.joint);
    if (!W || !V)
      continue;
    const ee = `gear_${Er(D.id, "pair")}`;
    P.push(D.id), h.push(`    <joint name="${Xe(ee)}" joint1="${Xe(V)}" joint2="${Xe(W)}" polycoef="0 ${jt(D.gearMesh.ratio)} 0 0 0"/>`);
  }
  return h.length && (te.push("  <equality>"), te.push(...h), te.push("  </equality>")), oe.length && (te.push("  <actuator>"), te.push(...oe), te.push("  </actuator>")), te.push("</mujoco>"), {
    xml: `${te.join(`
`)}
`,
    meshes: G,
    report: {
      modelName: r,
      bodyCount: o.length,
      treeJointCount: g.size,
      loopEqualityConstraints: $,
      gearEqualityConstraints: P,
      actuatorCount: oe.length,
      contactExclusionCount: m.length,
      totalMassKg: ce
    }
  };
}
function dm(e, t, n = {}) {
  const { xml: o, meshes: r, report: s } = Gd(e, t, n), i = { [`${s.modelName}.xml`]: Zt(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: pr(i, { level: 6 }), report: s };
}
const pt = 1e-3, Wd = 1e-3, or = 1e-6, is = 1e-9, as = 1e-12;
function Kt(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function cs(e, t) {
  const n = e.trim().replace(/[^a-zA-Z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
  return n ? /^[0-9]/.test(n) ? `_${n}` : n : t;
}
function $a(e, t) {
  let n = e, o = 2;
  for (; t.has(n); )
    n = `${e}_${o++}`;
  return t.add(n), n;
}
function bt(e) {
  return !Number.isFinite(e) || Math.abs(e) < 1e-12 ? "0" : Number(e.toFixed(9)).toString();
}
function Cr(e) {
  return e.map(bt).join(" ");
}
function Xd(e) {
  const t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
  if (!t)
    return "0.7 0.72 0.75 1";
  const n = parseInt(t[1], 16);
  return `${bt((n >> 16 & 255) / 255)} ${bt((n >> 8 & 255) / 255)} ${bt((n & 255) / 255)} 1`;
}
function Zd(e) {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}
function Hd(e) {
  const { positions: t, indices: n } = e, o = Math.floor(n.length / 3), r = new ArrayBuffer(84 + o * 50), s = new DataView(r), i = new TextEncoder().encode(`CrispCAD SDF mesh (m): ${e.name}`.slice(0, 79));
  new Uint8Array(r, 0, i.length).set(i), s.setUint32(80, o, !0);
  let a = 84;
  for (let c = 0; c < n.length; c += 3) {
    const l = n[c] * 3, b = n[c + 1] * 3, x = n[c + 2] * 3, M = t[l] * pt, S = t[l + 1] * pt, g = t[l + 2] * pt, F = t[b] * pt, _ = t[b + 1] * pt, I = t[b + 2] * pt, R = t[x] * pt, B = t[x + 1] * pt, A = t[x + 2] * pt, j = F - M, X = _ - S, Q = I - g, G = R - M, q = B - S, K = A - g;
    let oe = X * K - Q * q, ce = Q * G - j * K, te = j * q - X * G;
    const ue = Math.hypot(oe, ce, te);
    ue > 0 ? (oe /= ue, ce /= ue, te /= ue) : (oe = 0, ce = 0, te = 0), s.setFloat32(a, oe, !0), a += 4, s.setFloat32(a, ce, !0), a += 4, s.setFloat32(a, te, !0), a += 4, s.setFloat32(a, M, !0), a += 4, s.setFloat32(a, S, !0), a += 4, s.setFloat32(a, g, !0), a += 4, s.setFloat32(a, F, !0), a += 4, s.setFloat32(a, _, !0), a += 4, s.setFloat32(a, I, !0), a += 4, s.setFloat32(a, R, !0), a += 4, s.setFloat32(a, B, !0), a += 4, s.setFloat32(a, A, !0), a += 4, s.setUint16(a, 0, !0), a += 2;
  }
  return new Uint8Array(r);
}
function Qd(e, t, n = {}) {
  const o = t.filter((I) => !I.reference && !I.hole && I.indices.length > 0);
  if (!o.length)
    throw new Error(p("There are no solid bodies to export"));
  const r = cs(n.name ?? e.title ?? "crispcad_model", "crispcad_model"), s = (n.meshDir ?? "meshes").replace(/^\/+|\/+$/g, "") || "meshes", i = new Map(o.map((I) => [I.id, I])), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  for (const I of o)
    c.set(I.id, $a(cs(I.name, `link_${I.id.slice(0, 6)}`), a));
  const l = Bs(o), b = new Map(l.map((I) => [I.id, I])), x = rn().densityKgM3, M = {};
  let S = 0;
  const g = ['<?xml version="1.0" encoding="utf-8"?>'];
  g.push("<!-- Generated by CrispCAD (SDFormat 1.9) -->");
  for (const I of n.credits ?? [])
    g.push(`<!-- ${I.replace(/--/g, "- -")} -->`);
  g.push('<sdf version="1.9">'), g.push(`  <model name="${Kt(r)}">`);
  for (const I of o) {
    const R = c.get(I.id), B = e.nodes[I.id], A = `${s}/${R}.stl`;
    M[A] = Hd(I);
    const j = B?.physics?.densityKgM3 ?? x, X = B?.physics?.massOverride, Q = b.get(I.id), G = Q ? zs(Q, j) : null, q = G ? Math.max(is, Math.abs(G.massG) * Wd) : is, K = X?.massKg !== void 0 ? Math.max(is, X.massKg) : q;
    S += K;
    const oe = X?.centerOfMassMm && B ? Pn(X.centerOfMassMm, B.transform) : G ? G.centroidMm : null, ce = oe ? [oe[0] * pt, oe[1] * pt, oe[2] * pt] : [0, 0, 0];
    let te = G?.inertiaKgMm2;
    if (X?.inertiaKgMm2 && B) {
      const [V, ee, Y] = X.inertiaKgMm2, se = Xt([1, 0, 0], B.transform.rotation), ne = Xt([0, 1, 0], B.transform.rotation), H = Xt([0, 0, 1], B.transform.rotation);
      te = [0, 1, 2].map((re) => [0, 1, 2].map((ge) => se[re] * V * se[ge] + ne[re] * ee * ne[ge] + H[re] * Y * H[ge]));
    } else if (X?.massKg !== void 0 && te && q > 0) {
      const V = K / q;
      te = te.map((ee) => ee.map((Y) => Y * V));
    }
    const ue = Math.max(as, (te?.[0]?.[0] ?? 0) * or), d = Math.max(as, (te?.[1]?.[1] ?? 0) * or), m = Math.max(as, (te?.[2]?.[2] ?? 0) * or), y = (te?.[0]?.[1] ?? 0) * or, h = (te?.[0]?.[2] ?? 0) * or, $ = (te?.[1]?.[2] ?? 0) * or, P = B?.physics?.friction ?? rn().friction, D = B?.physics?.collisionMode ?? "compound", W = Xd(I.color);
    if (g.push(`    <link name="${Kt(R)}">`), g.push("      <pose>0 0 0 0 0 0</pose>"), g.push("      <inertial>"), g.push(`        <pose>${Cr(ce)} 0 0 0</pose>`), g.push(`        <mass>${bt(K)}</mass>`), g.push("        <inertia>"), g.push(`          <ixx>${bt(ue)}</ixx><ixy>${bt(y)}</ixy><ixz>${bt(h)}</ixz>`), g.push(`          <iyy>${bt(d)}</iyy><iyz>${bt($)}</iyz><izz>${bt(m)}</izz>`), g.push("        </inertia>"), g.push("      </inertial>"), g.push(`      <visual name="${Kt(R)}_visual">`), g.push(`        <geometry><mesh><uri>${Kt(A)}</uri></mesh></geometry>`), g.push(`        <material><ambient>${W}</ambient><diffuse>${W}</diffuse></material>`), g.push("      </visual>"), D === "box") {
      const V = (I.bounds.min[0] + I.bounds.max[0]) * 0.5 * pt, ee = (I.bounds.min[1] + I.bounds.max[1]) * 0.5 * pt, Y = (I.bounds.min[2] + I.bounds.max[2]) * 0.5 * pt, se = Math.max(1e-6, (I.bounds.max[0] - I.bounds.min[0]) * pt), ne = Math.max(1e-6, (I.bounds.max[1] - I.bounds.min[1]) * pt), H = Math.max(1e-6, (I.bounds.max[2] - I.bounds.min[2]) * pt);
      g.push(`      <collision name="${Kt(R)}_collision">`), g.push(`        <pose>${Cr([V, ee, Y])} 0 0 0</pose>`), g.push(`        <geometry><box><size>${Cr([se, ne, H])}</size></box></geometry>`), g.push(`        <surface><friction><ode><mu>${bt(P)}</mu><mu2>${bt(P)}</mu2></ode></friction></surface>`), g.push("      </collision>");
    } else D !== "none" && (g.push(`      <collision name="${Kt(R)}_collision">`), g.push(`        <geometry><mesh><uri>${Kt(A)}</uri></mesh></geometry>`), g.push(`        <surface><friction><ode><mu>${bt(P)}</mu><mu2>${bt(P)}</mu2></ode></friction></surface>`), g.push("      </collision>"));
    g.push("    </link>"), B?.physics?.motion === "static" && (g.push(`    <joint name="${Kt(R)}_world_fixed" type="fixed">`), g.push("      <parent>world</parent>"), g.push(`      <child>${Kt(R)}</child>`), g.push("    </joint>"));
  }
  const F = (e.joints ?? []).filter((I) => i.has(I.bodyA) && i.has(I.bodyB)), _ = /* @__PURE__ */ new Set();
  for (const I of F) {
    const R = c.get(I.bodyA), B = c.get(I.bodyB), A = $a(cs(I.control?.port ? `joint_${I.control.port}` : `${I.kind}_${R}_${B}`, `joint_${I.id.slice(0, 6)}`), _), j = I.kind === "hinge" ? "revolute" : I.kind === "slider" ? "prismatic" : I.kind === "pivot" ? "ball" : "fixed", X = e.nodes[I.bodyA], Q = X ? Pn(I.anchorA, X.transform) : I.anchorA, G = [Q[0] * pt, Q[1] * pt, Q[2] * pt], q = Zd(X ? Xt(I.axisA, X.transform.rotation) : I.axisA);
    if (g.push(`    <joint name="${Kt(A)}" type="${j}">`), g.push(`      <pose>${Cr(G)} 0 0 0</pose>`), g.push(`      <parent>${Kt(R)}</parent>`), g.push(`      <child>${Kt(B)}</child>`), j === "revolute" || j === "prismatic") {
      if (g.push("      <axis>"), g.push(`        <xyz>${Cr(q)}</xyz>`), I.limits) {
        const K = I.kind === "slider" ? pt : 1;
        g.push("        <limit>"), g.push(`          <lower>${bt(I.limits[0] * K)}</lower>`), g.push(`          <upper>${bt(I.limits[1] * K)}</upper>`), I.drive && g.push(`          <effort>${bt(I.drive.maxEffort)}</effort>`), g.push("        </limit>");
      }
      if (I.spring) {
        if (g.push("        <dynamics>"), I.spring.damping > 0 && g.push(`          <damping>${bt(I.spring.damping)}</damping>`), I.spring.stiffness > 0 && g.push(`          <spring_stiffness>${bt(I.spring.stiffness)}</spring_stiffness>`), I.spring.rest !== void 0) {
          const K = I.kind === "slider" ? I.spring.rest * pt : I.spring.rest;
          g.push(`          <spring_reference>${bt(K)}</spring_reference>`);
        }
        g.push("        </dynamics>");
      }
      g.push("      </axis>");
    }
    g.push("    </joint>");
  }
  return g.push("  </model>"), g.push("</sdf>"), {
    sdf: `${g.join(`
`)}
`,
    meshes: M,
    report: {
      modelName: r,
      linkCount: o.length,
      jointCount: F.length,
      totalMassKg: S
    }
  };
}
function hm(e, t, n = {}) {
  const { sdf: o, meshes: r, report: s } = Qd(e, t, n), i = { [`${s.modelName}.sdf`]: Zt(o) };
  for (const [a, c] of Object.entries(r))
    i[a] = c;
  return { bytes: pr(i, { level: 6 }), report: s };
}
const mn = 1048576, mm = Object.freeze({ maxFileBytes: 16 * mn, maxProjectJsonBytes: 16 * mn, maxEntries: 4096, maxExpandedBytes: 64 * mn, maxEntryBytes: 16 * mn, maxRatio: 1e3, maxNodes: 2e3, maxStates: 5001, maxDepth: 16, maxMeshCoordinates: 75e4 }), Fc = Object.freeze({ maxFileBytes: 64 * mn, maxProjectJsonBytes: 64 * mn, maxEntries: 4096, maxExpandedBytes: 256 * mn, maxEntryBytes: 64 * mn, maxRatio: 1e3, maxNodes: 1e4, maxStates: 5001, maxDepth: 32, maxMeshCoordinates: 3e6 }), eh = ["com.layerling.project", "com.sketchforge.project"], ls = 4, Jt = (e) => !!e && typeof e == "object" && !Array.isArray(e), ln = (e, t = 512) => typeof e == "string" && e.length > 0 && e.length <= t, Ze = (e) => {
  throw new Vt(p`The .lyl file is malformed: ${e}.`);
}, th = ["x", "z", "elevation", "rotation", "rotationX", "rotationZ"], nh = ["width", "depth", "height"];
function rh(e, t = Fc) {
  if (!e.byteLength)
    throw new Vt(p("The .lyl file is empty."));
  if (e.byteLength > t.maxFileBytes)
    throw new Vt(p`The .lyl file is larger than ${Math.floor(t.maxFileBytes / mn)} MiB.`);
  if (e.find((q) => q > 32) === 123)
    throw new Vt(p("This is a plain-JSON layerling prototype file (format version 0). Open it in layerling and save it again to get a current .lyl file."));
  const o = Cu(e, t), r = o.get("project.json") ?? Ze(p("project.json is missing"));
  if (r.size > t.maxProjectJsonBytes)
    throw new Vt(p`project.json in the .lyl file is larger than ${Math.floor(t.maxProjectJsonBytes / mn)} MiB.`);
  let s;
  try {
    s = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(zi(e, r)));
  } catch (q) {
    if (q instanceof Vt)
      throw q;
    Ze(p("project.json is not valid JSON"));
  }
  Jt(s) || Ze(p("project.json is not an object"));
  const i = s;
  if (!eh.includes(i.schema))
    throw new Vt(p`The .lyl file is not a layerling project (schema ${String(i.schema).slice(0, 60)}).`);
  const a = i.formatVersion, c = i.minimumReaderVersion ?? a;
  if ((!Number.isInteger(a) || a < 1 || !Number.isInteger(c) || c < 1) && Ze(p("the format version")), a > ls || c > ls)
    throw new Vt(p`The .lyl file needs a reader for format version ${Math.max(a, c)}; CrispCAD reads versions 1 to ${ls}.`);
  const l = Jt(i.metadata) ? i.metadata : {};
  i.assets !== void 0 && !Array.isArray(i.assets) && Ze(p("the asset list"));
  const b = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map();
  for (const q of i.assets ?? []) {
    (!Jt(q) || !ln(q.id, 200) || !ln(q.kind, 64) || !ln(q.path, 400) || !Number.isInteger(q.byteLength) || q.byteLength < 0 || typeof q.sha256 != "string" || !/^[0-9a-f]{64}$/.test(q.sha256)) && Ze(p("an asset record"));
    const K = q;
    b.has(K.id) && Ze(p`asset ${K.id} is listed twice`), K.path.startsWith("assets/") || Ze(p`asset ${K.id} lies outside assets/`);
    const oe = o.get(K.path) ?? Ze(p`asset ${K.id} is missing`);
    oe.size !== K.byteLength && Ze(p`asset ${K.id} has the wrong length`), K.kind === "attachment" && a < 3 && Ze(p("attachments in a package older than version 3")), b.set(K.id, K), x.set(K.id, oe);
  }
  const M = /* @__PURE__ */ new Map();
  for (const [q, K] of x) {
    const oe = zi(e, K);
    Fs(oe) !== b.get(q).sha256 && Ze(p`asset ${q} does not match its SHA-256`), (b.get(q).kind === "derived-mesh" || b.get(q).kind === "source") && M.set(q, oe);
  }
  const S = (q) => M.get(q) ?? Ze(p`asset ${q} is not geometry`);
  i.attachments !== void 0 && (Array.isArray(i.attachments) || Ze(p("the attachment list")), a < 3 && i.attachments.length && Ze(p("attachments in a package older than version 3"))), (!Array.isArray(i.states) || !i.states.length) && Ze(p("the state list"));
  const g = i.states;
  if (g.length > t.maxStates)
    throw new Vt(p`The .lyl file has more than ${t.maxStates} undo states.`);
  const F = /* @__PURE__ */ new Set();
  for (const q of g)
    (!Jt(q) || !ln(q.id, 200)) && Ze(p("a state")), F.has(q.id) && Ze(p("a state is listed twice")), F.add(q.id);
  let _ = i.sceneStateId;
  if (_ === void 0 && Jt(i.history) && Array.isArray(i.history.entries) && Number.isInteger(i.history.index)) {
    const q = i.history.entries[i.history.index];
    Jt(q) && (_ = q.stateId);
  }
  _ === void 0 && g.length === 1 && (_ = g[0].id), (!ln(_, 200) || !F.has(_)) && Ze(p("the current state is missing"));
  const I = g.find((q) => q.id === _);
  if ((!Array.isArray(I.nodes) || !Array.isArray(I.rootNodeIds)) && Ze(p("the current state has no nodes")), I.nodes.length > t.maxNodes)
    throw new Vt(p`The .lyl file has more than ${t.maxNodes} objects.`);
  const R = /* @__PURE__ */ new Map();
  for (const q of I.nodes) {
    (!Jt(q) || !ln(q.nodeId, 1024) || !Jt(q.definition)) && Ze(p("an object node"));
    const K = q, oe = K.definition;
    R.has(K.nodeId) && Ze(p`object ${String(K.nodeId).slice(0, 80)} is listed twice`), ln(oe.kind, 64) || Ze(p`object ${String(oe.name ?? K.nodeId).slice(0, 80)} has no kind`);
    for (const te of th)
      oe[te] !== void 0 && (typeof oe[te] != "number" || !Number.isFinite(oe[te]) || Math.abs(oe[te]) > 1e7) && Ze(p`object ${String(oe.name ?? K.nodeId).slice(0, 80)} has an invalid ${te}`);
    for (const te of nh)
      (typeof oe[te] != "number" || !Number.isFinite(oe[te]) || oe[te] < 0 || oe[te] > 1e7) && Ze(p`object ${String(oe.name ?? K.nodeId).slice(0, 80)} has an invalid ${te}`);
    if (K.importedMesh !== void 0) {
      Jt(K.importedMesh) || Ze(p("an imported mesh record"));
      const te = K.importedMesh;
      for (const ue of ["meshAssetId", "sourceAssetId"])
        te[ue] !== void 0 && (!ln(te[ue], 200) || !b.has(te[ue])) && Ze(p`object ${String(oe.name ?? K.nodeId).slice(0, 80)} refers to a missing asset`);
    }
    const ce = K.groupedShapeNodeIds ?? [];
    (!Array.isArray(ce) || ce.some((te) => !ln(te, 1024))) && Ze(p("a group member list")), R.set(K.nodeId, { nodeId: K.nodeId, objectType: typeof K.objectType == "string" ? K.objectType : "native", definition: oe, ...K.importedMesh ? { importedMesh: K.importedMesh } : {}, children: ce, raw: K });
  }
  const B = I.rootNodeIds;
  B.some((q) => typeof q != "string" || !R.has(q)) && Ze(p("a top-level object is missing")), new Set(B).size !== B.length && Ze(p("a top-level object is listed twice"));
  const A = /* @__PURE__ */ new Map();
  for (const q of R.values())
    for (const K of q.children)
      R.has(K) || Ze(p`group ${String(q.definition.name ?? q.nodeId).slice(0, 80)} has a missing member`), (A.has(K) || B.includes(K)) && Ze(p("an object belongs to two groups")), A.set(K, q.nodeId);
  const j = (q) => {
    let K = 0;
    for (let oe = q; oe !== void 0 && !(++K > t.maxDepth + 1); oe = A.get(oe))
      ;
    return K;
  };
  for (const q of R.keys())
    if (j(q) > t.maxDepth)
      throw new Vt(p`Groups in the .lyl file nest deeper than ${t.maxDepth} levels (or form a cycle).`);
  const X = /* @__PURE__ */ new Set(), Q = (q) => {
    if (!X.has(q)) {
      X.add(q);
      for (const K of R.get(q).children)
        Q(K);
    }
  };
  B.forEach((q) => Q(q));
  for (const q of R.keys())
    X.has(q) || Ze(p("an object belongs to no group and is not top-level"));
  const G = (q) => Array.isArray(q) ? q : [];
  return {
    name: ln(l.projectName, 200) ? l.projectName : "",
    formatVersion: a,
    schema: i.schema,
    ...typeof i.createdWithVersion == "string" ? { createdWithVersion: i.createdWithVersion.slice(0, 40) } : {},
    ...typeof l.units == "string" ? { units: l.units } : {},
    roots: B,
    nodes: R,
    assets: b,
    groups: G(i.groups).filter(Jt),
    features: G(i.features).filter(Jt),
    sketches: G(i.sketches).length,
    exactCad: G(i.exactCad).length,
    attachments: G(i.attachments).length,
    states: g.length,
    workplanes: G(i.workplanes).filter((q) => Jt(q) && q.kind !== "base").length,
    editor: Jt(i.editor) ? i.editor : void 0,
    thumbnail: o.has("thumbnail.png"),
    asset: S
  };
}
const Bc = [1, 0, 0, 0, 1, 0, 0, 0, 1], hr = (e, t) => {
  const n = new Array(9).fill(0);
  for (let o = 0; o < 3; o++)
    for (let r = 0; r < 3; r++)
      for (let s = 0; s < 3; s++)
        n[o * 3 + r] += e[o * 3 + s] * t[s * 3 + r];
  return n;
}, ko = (e, t) => [e[0] * t[0] + e[1] * t[1] + e[2] * t[2], e[3] * t[0] + e[4] * t[1] + e[5] * t[2], e[6] * t[0] + e[7] * t[1] + e[8] * t[2]], zc = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Uc = (e) => [e[0], e[3], e[6], e[1], e[4], e[7], e[2], e[5], e[8]];
function us(e, t) {
  const n = t * Math.PI / 180, o = Math.cos(n), r = Math.sin(n);
  return e === "x" ? [1, 0, 0, 0, o, -r, 0, r, o] : e === "y" ? [o, 0, r, 0, 1, 0, -r, 0, o] : [o, -r, 0, r, o, 0, 0, 0, 1];
}
const Ns = [1, 0, 0, 0, 0, -1, 0, 1, 0], oh = (e) => ko(Ns, e), Kn = (e) => Math.abs(e) < 1e-9 ? 0 : Number(e.toFixed(9)), sh = { origin: [0, 0, 0], R: Bc, scale: [1, 1, 1] }, et = (e, t, n = 0) => typeof e[t] == "number" && Number.isFinite(e[t]) ? e[t] : n, ih = (e) => typeof e.color == "string" && /^#[0-9a-fA-F]{6}$/.test(e.color) ? e.color.toLowerCase() : "#9aa7b4", ah = (e, t) => (typeof e.name == "string" && e.name.trim() ? e.name.trim() : t).replace(/[\u0000-\u001f]/g, " ").slice(0, 150), ch = /* @__PURE__ */ new Set(["id", "name", "kind", "color", "x", "z", "elevation", "size", "width", "depth", "height", "rotation", "rotationX", "rotationZ", "locked", "hidden", "hole", "steps", "segments", "transparent"]), Jc = (e) => e == null || e === !1 || e === 0 || e === "" || Array.isArray(e) && !e.length || typeof e == "object" && e !== null && !Array.isArray(e) && !Object.keys(e).length, Yt = (e, t) => {
  const n = tc(e);
  return nc({ ...n, values: { ...n.values, ...t } });
}, bn = 32, lh = {
  box: { keys: ["radius"], build: (e, t, n, o) => ({ node: { kind: "box", size: [t, o, n] } }) },
  cylinder: { keys: [], build: (e, t, n, o, r) => Math.abs(t - o) < 1e-9 ? { node: { kind: "cylinder", radius: t / 2, height: n, segments: 64 } } : r(Yt("ellipse", { width: t, depth: o, height: n, segments: bn })) },
  ellipse: { keys: [], build: (e, t, n, o, r) => r(Yt("ellipse", { width: t, depth: o, height: n, segments: bn })) },
  sphere: { keys: [], build: (e, t, n, o) => ({ node: { kind: "sphere", radius: t / 2, segments: 48 }, scale: [1, o / t, n / t] }) },
  cone: { keys: ["topRadius", "baseRadius"], build: (e, t, n, o, r) => {
    const s = et(e, "baseRadius", t / 2), i = s > 0 ? et(e, "topRadius", 0) / s * t / 2 : 0, a = i > 1e-9 ? r(Yt("frustum", { bottomDiameter: t, topDiameter: 2 * i, height: n, segments: bn })) : r(Yt("cone", { diameter: t, height: n, segments: bn }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  halfSphere: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Yt("hemisphere", { radius: t / 2, profileSegments: 16, segments: bn }));
    return s && { ...s, scale: [1, o / t, n / (t / 2)] };
  } },
  paraboloid: { keys: [], build: (e, t, n, o, r) => {
    const s = r(Yt("paraboloid", { diameter: t, height: n, profileSegments: 16, segments: bn }));
    return s && { ...s, scale: [1, o / t, 1] };
  } },
  torus: { keys: ["torusTubeRatio"], build: (e, t, n, o, r) => {
    const s = n / 2, i = t / 2 - s;
    if (!(i > s * 0.05))
      return;
    const a = r(Yt("torus", { majorRadius: i, tubeRadius: s, segments: bn, tubeSegments: 24 }));
    return a && { ...a, scale: [1, o / t, 1] };
  } },
  tube: { keys: ["bevel"], build: (e, t, n, o, r) => {
    const s = et(e, "bevel", t / 4);
    if (!(s > 0 && s < t / 2))
      return;
    const i = r(Yt("tube", { outerDiameter: t, wallThickness: s, height: n, segments: bn }));
    return i && { ...i, scale: [1, o / t, 1] };
  } },
  polygon: { keys: ["sides", "polygonRoof"], build: (e, t, n, o, r) => {
    const s = Math.round(et(e, "sides", 6));
    if (s < 3 || s > 32)
      return;
    const i = r(Yt("polygon", { diameter: 2, height: n, sides: s }));
    if (!i)
      return;
    const a = Array.from({ length: s }, (x, M) => Math.sin(2 * Math.PI * M / s)), c = Array.from({ length: s }, (x, M) => -Math.cos(2 * Math.PI * M / s)), l = Math.max(...a) - Math.min(...a), b = Math.max(...c) - Math.min(...c);
    return { ...i, scale: [t / l, o / b, 1] };
  } },
  pyramid: { keys: ["sides", "topWidth", "topDepth"], build: (e, t, n, o, r) => {
    const s = Math.round(et(e, "sides", 4)), i = Math.max(0, et(e, "topWidth", 0)), a = Math.max(0, et(e, "topDepth", 0));
    if (!(s < 3 || s > 32))
      return s === 4 && i === 0 && a === 0 ? r(Yt("pyramid", { width: t, depth: o, height: n })) : { node: fh(t, o, n, s, i, a), mesh: !0 };
  } },
  roundRoof: { keys: [], build: (e, t, n, o) => ({ node: dh(t, o, n, Math.max(12, Math.min(64, Math.round(et(e, "segments", bn))))), mesh: !0 }) },
  text: { keys: ["text", "font", "bevel"], build: (e, t, n, o, r) => {
    const s = typeof e.text == "string" ? e.text.replace(/[\u0000-\u001f]/g, " ").trim() : "";
    if (!s || [...s].length > 48)
      return;
    const i = String(e.font ?? "").toLowerCase(), a = /serif/.test(i) ? "serif" : /mono/.test(i) ? "mono" : /block/.test(i) && /^[A-Z0-9 .-]{1,24}$/i.test(s) ? "block" : "sans", c = Math.min(40, Math.max(3, o)), l = Math.min(8, Math.max(0.5, n)), b = tc("text"), x = r(nc({ ...b, text: s, font: a, values: { ...b.values, textHeight: c, textDepth: l } }));
    return x && { ...x, scale: [1, o / c, n / l] };
  } },
  wedge: { keys: [], build: (e, t, n, o, r) => r(Yt("wedge", { width: t, depth: o, height: n })) },
  // Layerling rounds the upright edges only (topBottomFillet rounds top and bottom, listed if set);
  // CrispCAD's rounded-box rounds every edge, so the body is built as a prism mesh of that outline.
  roundedBox: { keys: ["cornerFillet", "roundedBoxQuality"], build: (e, t, n, o) => ({ node: uh(t, o, n, Math.min(Math.max(et(e, "cornerFillet", 0), 0), t / 2, o / 2), Math.max(2, Math.min(32, Math.round(et(e, "roundedBoxQuality", 8))))), mesh: !0 }) },
  slot: { keys: ["bevel"], build: (e, t, n, o, r) => t >= o ? r(Yt("capsule", { length: t, width: o, height: n, segments: 24 })) : void 0 }
};
function uh(e, t, n, o, r) {
  const s = [], i = [[e / 2 - o, t / 2 - o, 0], [-e / 2 + o, t / 2 - o, 90], [-e / 2 + o, -t / 2 + o, 180], [e / 2 - o, -t / 2 + o, 270]];
  for (const [x, M, S] of i)
    for (let g = 0; g <= (o > 0 ? r : 0); g++) {
      const F = (S + 90 * g / r) * Math.PI / 180;
      s.push([x + o * Math.cos(F), M + o * Math.sin(F)]);
    }
  const a = [], c = s.length, l = -n / 2, b = n / 2;
  for (let x = 0; x < c; x++) {
    const [M, S] = s[x], [g, F] = s[(x + 1) % c];
    a.push(0, 0, b, M, S, b, g, F, b, 0, 0, l, g, F, l, M, S, l, M, S, l, g, F, l, g, F, b, M, S, l, g, F, b, M, S, b);
  }
  return { kind: "mesh", positions: a.map(Kn), indices: So(a) };
}
function fh(e, t, n, o, r, s) {
  const i = (M, S) => {
    if (o === 4)
      return [[-M, -S], [M, -S], [M, S], [-M, S]];
    const g = Array.from({ length: o }, (j, X) => [Math.sin(2 * Math.PI * X / o), -Math.cos(2 * Math.PI * X / o)]), F = g.map((j) => j[0]), _ = g.map((j) => j[1]), I = (Math.min(...F) + Math.max(...F)) / 2, R = (Math.min(..._) + Math.max(..._)) / 2, B = (Math.max(...F) - Math.min(...F)) / 2 || 1, A = (Math.max(..._) - Math.min(..._)) / 2 || 1;
    return g.map(([j, X]) => [(j - I) / B * M, (X - R) / A * S]);
  }, a = i(e / 2, t / 2), c = -n / 2, l = n / 2, b = [], x = r > 1e-9 && s > 1e-9;
  for (let M = 0; M < o; M++) {
    const [S, g] = a[M], [F, _] = a[(M + 1) % o];
    b.push(0, 0, c, F, _, c, S, g, c);
  }
  if (x) {
    const M = i(r / 2, s / 2);
    for (let S = 0; S < o; S++) {
      const [g, F] = a[S], [_, I] = a[(S + 1) % o], [R, B] = M[S], [A, j] = M[(S + 1) % o];
      b.push(g, F, c, _, I, c, A, j, l, g, F, c, A, j, l, R, B, l), b.push(0, 0, l, R, B, l, A, j, l);
    }
  } else
    for (let M = 0; M < o; M++) {
      const [S, g] = a[M], [F, _] = a[(M + 1) % o];
      b.push(S, g, c, F, _, c, 0, 0, l);
    }
  return { kind: "mesh", positions: b.map(Kn), indices: So(b) };
}
function dh(e, t, n, o) {
  const r = Array.from({ length: o + 1 }, (g, F) => {
    const _ = Math.PI * F / o;
    return [e / 2 * Math.cos(_), -n / 2 + n * Math.sin(_)];
  }), s = -t / 2, i = t / 2, a = 0, c = [], l = (g, F) => {
    for (let A = 0; A < o; A++) {
      const [j, X] = r[A], [Q, G] = r[A + 1];
      F ? c.push(0, g, a, Q, g, G, j, g, X) : c.push(0, g, a, j, g, X, Q, g, G);
    }
    const [_, I] = r[o], [R, B] = r[0];
    F ? c.push(0, g, a, R, g, B, _, g, I) : c.push(0, g, a, _, g, I, R, g, B);
  };
  l(s, !1), l(i, !0);
  for (let g = 0; g < o; g++) {
    const [F, _] = r[g], [I, R] = r[g + 1];
    c.push(F, s, _, F, i, _, I, i, R, F, s, _, I, i, R, I, s, R);
  }
  const [b, x] = r[0], [M, S] = r[o];
  return c.push(M, s, S, b, i, x, b, s, x, M, s, S, M, i, S, b, i, x), { kind: "mesh", positions: c.map(Kn), indices: So(c) };
}
function hh(e, t) {
  const n = [];
  return e === "box" && et(t, "radius") > 0 && n.push(p("rounded edges")), ["cylinder", "ellipse", "slot"].includes(e) && et(t, "bevel") > 0 && n.push(p("bevelled edges")), e === "roundedBox" && et(t, "topBottomFillet") > 0 && n.push(p("rounded top and bottom")), n;
}
function Et(e, t, n, o = 1) {
  const r = e.get(t) ?? { count: 0, names: [] };
  r.count += o, r.names.length < 5 && n && !r.names.includes(n) && r.names.push(n), e.set(t, r);
}
function mh(e, t) {
  const n = hr(hr(us("x", et(e, "rotationX")), us("y", et(e, "rotation"))), us("z", et(e, "rotationZ"))), o = t.scale, r = Math.abs(o[0] - o[1]) < 1e-9 && Math.abs(o[1] - o[2]) < 1e-9;
  let s = [et(e, "width"), et(e, "height"), et(e, "depth")], i = !0;
  if (r)
    s = [s[0] * o[0], s[1] * o[0], s[2] * o[0]];
  else if (n.every((l) => Math.abs(l) < 1e-9 || Math.abs(Math.abs(l) - 1) < 1e-9)) {
    const l = Uc(n).map(Math.abs), b = ko(l, o);
    s = [s[0] * b[0], s[1] * b[1], s[2] * b[2]];
  } else
    i = !1;
  const a = [et(e, "x") * o[0], (et(e, "elevation") + et(e, "height") / 2) * o[1], et(e, "z") * o[2]];
  return { centre: zc(t.origin, ko(t.R, a)), R: hr(t.R, n), size: s, scaled: !r || Math.abs(o[0] - 1) > 1e-9, ok: i };
}
function ka(e, t, n = [1, 1, 1], o = Bc) {
  const r = _s(hr(hr(hr(Ns, t), Uc(Ns)), o));
  return { position: oh(e).map(Kn), rotation: r.map(Kn), scale: n.map((s) => Kn(s)) };
}
function ph(e) {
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
function Vc(e) {
  const t = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (let o = 0; o < e.length; o += 3)
    for (let r = 0; r < 3; r++)
      t[r] = Math.min(t[r], e[o + r]), n[r] = Math.max(n[r], e[o + r]);
  return { min: t, max: n };
}
function gh(e, t) {
  const n = Vc(e), o = n.min.map((a, c) => (a + n.max[c]) / 2), r = n.min.map((a, c) => n.max[c] - a), s = [t[0], t[2], t[1]], i = r.map((a, c) => a > 1e-12 ? s[c] / a : 1);
  return e.map((a, c) => Kn((a - o[c % 3]) * i[c % 3]));
}
const So = (e) => Array.from({ length: e.length / 3 }, (t, n) => n);
function yh(e, t) {
  const n = t.importedMesh, o = t.definition, r = typeof n?.meshAssetId == "string" ? n.meshAssetId : void 0, s = typeof n?.sourceAssetId == "string" ? n.sourceAssetId : void 0;
  if (s) {
    const i = e.project.assets.get(s), a = String(i.sourceFormat ?? i.path.split(".").pop() ?? "").toLowerCase(), c = e.project.asset(s);
    if (["stl", "obj", "3mf"].includes(a)) {
      let l;
      try {
        a === "stl" ? l = Dc(c).positions : l = (Lc(`source.${a}`, c) ?? []).flatMap((b) => b.positions);
      } catch {
        if (!r)
          return { reason: p`${a.toUpperCase()} source that cannot be read` };
        l = [];
      }
      if (l.length) {
        const b = [et(n, "baseWidth", NaN), et(n, "baseDepth", NaN), et(n, "baseHeight", NaN)], x = Vc(l), M = x.min.map((g, F) => x.max[F] - g), S = (g) => b.every((F, _) => !Number.isFinite(F) || Math.abs(F - g[_]) <= 1e-3 * Math.max(1, F));
        if (!S(M) && S([M[0], M[2], M[1]]))
          for (let g = 0; g < l.length; g += 3) {
            const F = l[g + 1];
            l[g + 1] = -l[g + 2], l[g + 2] = F;
          }
        return { positions: l };
      }
    } else if (!r)
      return { reason: p`${a.toUpperCase() || "?"} source (import it on its own)` };
  }
  if (r) {
    const i = ph(e.project.asset(r));
    if (!i)
      return { reason: p("mesh asset in an unknown layout") };
    const a = new Array(i.length);
    for (let c = 0; c < i.length; c += 3)
      a[c] = i[c], a[c + 1] = -i[c + 2], a[c + 2] = i[c + 1];
    return { positions: a };
  }
  return { reason: p`${String(o.kind)} without geometry` };
}
function ao(e, t) {
  const n = ve();
  return e.fragment.nodes[n] = { ...t, id: n }, n;
}
function bh(e) {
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
function va(e, t, n, o) {
  for (const [r, s] of Object.entries(t))
    ch.has(r) || o.includes(r) || r.startsWith("grouped") || r === "groupOperation" || r === "multicolor" || Jc(s) || Et(e.simplified, p`setting ${r}`, n);
}
function Ts(e, t, n, o, r) {
  const s = e.project.nodes.get(t), i = s.definition, a = String(i.kind), c = ah(i, a), l = mh(i, n), b = ih(i), x = i.hole === !0 ? { role: "hole" } : {};
  i.locked === !0 && Et(e.simplified, p("lock"), c), i.hidden === !0 && o && Et(e.simplified, p("hidden state of a group member"), c);
  const M = e.project.features.some((A) => A.outputObjectId === i.id && !["group", "boolean-subtraction", "boolean-intersection", "boolean-union"].includes(String(A.type))), S = s.children.length > 0, g = (A) => {
    const j = yh(e, s);
    if ("reason" in j)
      return Et(e.skipped, A ?? j.reason, c), [];
    if (!l.ok)
      return Et(e.skipped, p("turned member of a group resized out of proportion"), c), [];
    if (e.coordinates += j.positions.length, e.coordinates > e.limits.maxMeshCoordinates)
      throw new Vt(p`The meshes in the .lyl file have more than ${e.limits.maxMeshCoordinates / 3} vertices.`);
    const X = gh(j.positions, l.size);
    return e.meshes++, A && Et(e.simplified, A, c), [ao(e, { kind: "mesh", positions: X, indices: So(X), name: c, color: b, ...x, transform: ka(l.centre, l.R) })];
  };
  if (S) {
    const A = String(i.groupOperation ?? "group"), j = e.project.groups.find((ue) => ue.objectId === i.id || ue.nodeId === t), X = String(j?.operation ?? ""), Q = { origin: zc(l.centre, ko(l.R, [0, -l.size[1] / 2, 0])), R: l.R, scale: [1, 1, 1].map((ue, d) => {
      const m = et(i, ["groupedBaseWidth", "groupedBaseHeight", "groupedBaseDepth"][d], NaN), y = [et(i, "width"), et(i, "height"), et(i, "depth")][d];
      return Number.isFinite(m) && m > 1e-12 ? l.size[d] / m : l.size[d] / Math.max(y, 1e-12);
    }) };
    if (A === "bundle" && !o) {
      if (M)
        return g(p("bundle with a baked edge treatment, kept as a mesh"));
      const ue = ve(), d = [];
      e.groupsOut.push({ id: ue, name: c, members: d, ...r ? { parent: r } : {} }), e.bundles++;
      for (const m of s.children)
        d.push(...Ts(e, m, Q, !1, ue));
      return i.hidden === !0 && e.suppressed.push(...d), [];
    }
    const G = A === "intersect" || A === "intersection" || X === "boolean-intersection";
    if (M || !(A === "group" || A === "bundle" || G))
      return g(M ? p("group with a baked edge treatment, kept as a mesh") : p`group operation ${A}, kept as a mesh`);
    const K = { nodes: new Set(Object.keys(e.fragment.nodes)), skipped: structuredClone([...e.skipped]), simplified: structuredClone([...e.simplified]), counts: [e.editable, e.meshes, e.groups, e.coordinates] }, oe = s.children.flatMap((ue) => Ts(e, ue, Q, !0));
    if (oe.length !== s.children.length || A === "bundle" && s.children.some((ue) => e.project.nodes.get(ue).definition.hole === !0)) {
      for (const ue of Object.keys(e.fragment.nodes))
        K.nodes.has(ue) || delete e.fragment.nodes[ue];
      e.skipped.clear();
      for (const [ue, d] of K.skipped)
        e.skipped.set(ue, d);
      e.simplified.clear();
      for (const [ue, d] of K.simplified)
        e.simplified.set(ue, d);
      return [e.editable, e.meshes, e.groups, e.coordinates] = K.counts, g(p("group with parts that cannot be rebuilt, kept as a mesh"));
    }
    e.groups++;
    const te = oe.some((ue) => e.fragment.nodes[ue].role === "hole");
    if (G)
      return [ao(e, { kind: "boolean", operation: "intersect", inputs: oe, name: c, color: b, ...x, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
    if (A === "bundle")
      for (const ue of oe)
        delete e.fragment.nodes[ue].role;
    return [ao(e, { kind: "boolean", operation: "union", inputs: oe, ...te ? { useHoleRoles: !0 } : {}, name: c, color: b, ...x, transform: { position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] } })];
  }
  if (s.importedMesh && (s.importedMesh.sourceAssetId || s.importedMesh.meshAssetId) || a === "mesh")
    return va(e, i, c, []), g(M ? p("baked edge treatment, kept as a mesh") : void 0);
  const F = lh[a];
  if (!F)
    return Et(e.skipped, p`shape ${a}`, c), [];
  if (!l.ok)
    return Et(e.skipped, p("turned member of a group resized out of proportion"), c), [];
  const [_, I, R] = l.size;
  if (!(_ > 0 && I > 0 && R > 0))
    return Et(e.skipped, p`${a} without size`, c), [];
  let B;
  try {
    B = F.build(i, _, I, R, bh(e));
  } catch {
    B = void 0;
  }
  if (!B)
    return Et(e.skipped, e.generated ? p`shape ${a} with these settings` : p`shape ${a} (no shape generator in this host)`, c), [];
  va(e, i, c, F.keys);
  for (const A of hh(a, i))
    Et(e.simplified, `${a}: ${A}`, c);
  return B.version && (e.version = Math.max(e.version, B.version)), B.mesh ? (e.meshes++, e.coordinates += B.node.positions.length) : e.editable++, [ao(e, { ...B.node, name: c, color: b, ...x, transform: ka(l.centre, l.R, B.scale ?? [1, 1, 1], B.local) })];
}
function pm(e, t, n = {}) {
  const o = n.limits ?? Fc, r = rh(t, o), s = (r.name || e.replace(/^.*[\\/]/, "").replace(/\.(lyl|skf)$/i, "") || "Layerling").slice(0, 150), i = Rr(s), a = { project: r, limits: o, ...n.generated ? { generated: n.generated } : {}, fragment: i, skipped: /* @__PURE__ */ new Map(), simplified: /* @__PURE__ */ new Map(), coordinates: 0, editable: 0, meshes: 0, groups: 0, bundles: 0, version: 7, groupsOut: [], suppressed: [] };
  for (const x of r.roots) {
    const M = Ts(a, x, sh, !1);
    i.roots.push(...M), r.nodes.get(x).definition.hidden === !0 && a.suppressed.push(...M);
  }
  for (const x of a.groupsOut)
    for (const M of x.members)
      i.roots.includes(M) || i.roots.push(M);
  const c = a.groupsOut.filter((x) => x.members.length || a.groupsOut.some((M) => M.parent === x.id));
  (c.length || a.suppressed.length) && (a.version = Math.max(a.version, 50), i.assembly = { version: 1, ...c.length ? { groups: c.map((x) => ({ id: x.id, name: x.name, members: x.members, ...x.parent ? { parent: x.parent } : {} })) } : {}, ...a.suppressed.length ? { suppressed: [...a.suppressed] } : {} }), i.version = a.version, r.states > 1 && Et(a.skipped, p("undo states"), "", r.states - 1), r.sketches && Et(a.skipped, p("sketch records"), "", r.sketches), r.exactCad && Et(a.skipped, p("exact B-rep records"), "", r.exactCad), r.attachments && Et(a.skipped, p("attachments"), "", r.attachments), r.workplanes && Et(a.skipped, p("offset workplanes"), "", r.workplanes);
  const l = r.editor ?? {};
  for (const x of ["tapeMeasurements", "savedViews", "cornerRulers", "notes"])
    Jc(l[x]) || Et(a.skipped, p`editor state ${x}`, "");
  if (!i.roots.length)
    throw new Vt(p("The .lyl file holds no object CrispCAD can import."));
  const b = (x) => [...x].map(([M, S]) => ({ kind: M, count: S.count, names: S.names }));
  return { fragment: i, report: { project: s, formatVersion: r.formatVersion, ...r.createdWithVersion ? { createdWithVersion: r.createdWithVersion } : {}, bodies: i.roots.length, editable: a.editable, meshes: a.meshes, groups: a.groups, bundles: a.bundles, suppressed: a.suppressed.length, skipped: b(a.skipped), simplified: b(a.simplified) } };
}
function gm(e) {
  const t = [p`Imported ${e.project} (layerling format ${e.formatVersion}): ${e.bodies} bodies; ${e.editable} editable shapes, ${e.meshes} meshes, ${e.groups} groups rebuilt from their parts, ${e.bundles} bundles as assembly groups.`];
  e.suppressed && t.push(p`${e.suppressed} hidden bodies imported suppressed.`);
  const n = (o) => `${o.kind} (${o.count})${o.names.length ? ": " + o.names.join(", ") : ""}`;
  return e.skipped.length && t.push(p("Not carried over:"), ...e.skipped.map((o) => "  " + n(o))), e.simplified.length && t.push(p("Carried over, but without:"), ...e.simplified.map((o) => "  " + n(o))), t.join(`
`);
}
const Hs = "https://library.ldraw.org", Qs = { "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/", "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/" }, qc = "Not affiliated with or endorsed by LDraw.org. LEGO® and Technic are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this project. LDraw™ is a trademark of the Estate of James Jessiman.", ei = "The LDraw files were combined and converted to a triangle mesh in millimetres (1 LDU = 0.4 mm, Z up) by CrispCAD; vertices were welded, T-junctions split and open loops capped so that each part is a closed solid where possible.", wh = ["parts/s/", "parts/", "p/48/", "p/8/", "p/", "models/"], Sa = (e) => {
  const t = wh.findIndex((n) => e.startsWith(n));
  return t === 1 ? 0 : t === 0 ? 1 : t < 0 ? 9 : t;
}, xh = (e) => Object.keys(Qs).filter((t) => e?.includes(t)), wn = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
function Aa(e) {
  const t = e.filter((i) => i.source === "library").sort((i, a) => Sa(i.rel) - Sa(a.rel) || i.rel.localeCompare(a.rel)).map((i) => ({
    rel: i.rel,
    title: wn(i.header.title),
    author: wn(i.header.author ?? "unknown"),
    editors: i.header.editors.map(wn),
    license: wn(i.header.license ?? "see CAreadme.txt"),
    licenses: xh(i.header.license),
    url: `${Hs}/library/${/^Unofficial_/i.test(i.header.org ?? "") ? "unofficial" : "official"}/${i.rel}`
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
function Mh(e, { title: t, libraryDate: n = "" }) {
  const o = [`Credits and licences for: ${t}`, ""];
  if (e.library.length) {
    o.push(`This 3D model is an adaptation of ${e.library.length} files of the LDraw.org Parts Library`, `(${Hs}${n ? `, library update ${n}` : ""}), made with CrispCAD.`, "", `Changes: ${ei}`, "", "The source files are licensed as stated on each file below:", ...e.licenses.map((r) => `  ${r}: ${Qs[r]}`), "  (CC BY 2.0 and CC BY 4.0: parts of the file are under either licence, see CAreadme.txt in the library)", "", `Authors: ${e.authors.join(", ")}`, "", "Files used (path - title - author [later edits] - licence - source):");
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
  return o.push(qc, ""), o.join(`
`);
}
function fs(e, t, n = ", ") {
  let o = "";
  for (let r = 0; r < e.length; r++) {
    const s = e.length - r, i = ` and ${s} more`, a = (o ? o + n : "") + e[r];
    if (a.length + (s > 1 ? ` and ${s - 1} more`.length : 0) > t)
      return o ? o + i : e[0].slice(0, Math.max(0, t - i.length)) + i;
    o = a;
  }
  return o;
}
const $h = (e = /* @__PURE__ */ new Date()) => e.toISOString().slice(0, 10);
function kh(e, t, n, o) {
  if (!e.library.length || e.unlicensed.length)
    return null;
  const r = e.library.find((I) => I.rel === t.rel) ?? e.library[0], s = n(r.rel);
  if (!s)
    return null;
  const i = new TextEncoder().encode(s), a = wn(t.title || r.title || r.rel).slice(0, 200) || r.rel, c = o.libraryDate ? `library update ${o.libraryDate}` : "LDraw.org Parts Library", l = e.licenses.includes("CC BY 2.0"), b = `"${a}" (${r.rel}) adapted from ${e.library.length} file${e.library.length === 1 ? "" : "s"} of the LDraw.org Parts Library (${Hs}, ${c}). Licensed under CC BY 4.0 (${Qs["CC BY 4.0"]})${l ? "; some files also under CC BY 2.0 (see CAreadme.txt)" : ""}. Authors: `, x = ". Files: ", M = `. ${qc}`, S = 4e3 - b.length - x.length - M.length, g = fs(e.authors, Math.floor(S * 0.6)), F = fs(e.library.map((I) => I.rel), S - g.length);
  return {
    id: `ldraw-${r.rel.replace(/\.dat$/i, "").replace(/[^a-zA-Z0-9_-]+/g, "-")}`.replace(/-+$/, "").slice(0, 96),
    version: wn(o.libraryDate ? `LDraw.org Parts Library ${o.libraryDate}` : "LDraw.org Parts Library").slice(0, 96),
    title: a,
    author: fs(e.authors, 1e3) || "unknown",
    sourceUrl: r.url,
    licence: {
      spdx: "CC-BY-4.0",
      scope: "asset",
      attribution: b + g + x + F + M,
      evidenceUrl: r.url,
      capturedOn: o.date,
      review: "accepted",
      reviewer: "CrispCAD LDraw import licence gate: every library file used carries a !LICENSE line naming CC BY 4.0"
    },
    // The original is the main library file exactly as it was read.
    original: { url: r.url, format: "ldraw", sha256: Fs(i), bytes: i.length },
    derivatives: [],
    modificationNotes: ei,
    conversion: { sourceUnits: "ldu", unitAssumption: "1 LDU = 0.4 mm (LDraw convention).", sourceUpAxis: "-Y", toMillimetresZUp: [0.4, 0, 0, 0, 0, 0, -0.4, 0, 0, 0.4, 0, 0, 0, 0, 0, 1] }
  };
}
function vh(e) {
  const t = [...e.matchAll(/\bCC0\b(?:[ -]?1\.0)?|\bCC[ -]BY(?:[ -](?:NC|ND|SA))*[ -]\d\.\d\b/gi)].map((n) => n[0]);
  return t.length ? t : /^redistributable under ccal version 2\.0\b/i.test(e) ? ["CC BY 2.0"] : [e.replace(/\s*:\s*see \S+\s*$/i, "")];
}
const Ea = (e) => Number(e.noDerivatives) * 4 + Number(e.nonCommercial) * 2 + Number(e.shareAlike);
function Sh(e, t) {
  const n = e.header.license?.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!n)
    return { kind: "none" };
  const o = n.length > 120 ? n.slice(0, 119) + "…" : n;
  if (/\bnot\s+redistributable\b|\ball rights reserved\b|\bno redistribution\b/i.test(n))
    throw new Tt(p`${t}: its licence line says “${o}”, so it must not be passed on, and CrispCAD does not import it. Ask its author for another licence, or use another part.`);
  const r = vh(n), s = r.map(Iu);
  if (e.source === "library" && /^(?!Unofficial_)/i.test(e.header.org ?? "Unofficial_") && s.every((c) => c && /^CC-BY-[24]\.0$/.test(c.id)) && s.some((c) => c.id === "CC-BY-4.0"))
    return { kind: "official" };
  const a = r.map((c, l) => ({ id: s[l] ? c : o, terms: s[l] })).sort((c, l) => (l.terms ? Ea(l.terms) : 9) - (c.terms ? Ea(c.terms) : 9))[0];
  return { kind: "stated", terms: Ls(a.id, t, { nonCommercial: !0 }) };
}
function Ah(e, t) {
  const n = /* @__PURE__ */ new Map(), o = [];
  for (const { name: r, title: s, origin: i } of e) {
    const a = Sh(i, s);
    n.set(r, a), a.kind === "stated" && a.terms.nonCommercial && o.push(`${s} (${a.terms.id})`);
  }
  if (o.length && !t.nonCommercial) {
    const r = [...new Set(o)];
    throw new Rs(r.length > 20 ? [...r.slice(0, 20), p`${r.length - 20} more`] : r, "import");
  }
  return n;
}
const Eh = Object.freeze({ maxModelBytes: 16 * 1048576, maxFiles: 6e3, maxFileBytes: 8 * 1048576, maxTotalBytes: 128 * 1048576, maxTriangles: 15e5, maxParts: 3e3 }), ym = Object.freeze({ maxModelBytes: 4 * 1048576, maxFiles: 2e3, maxFileBytes: 4 * 1048576, maxTotalBytes: 32 * 1048576, maxTriangles: 4e5, maxParts: 600 });
class Ca extends Tt {
  constructor(n, o) {
    const r = n.slice(0, 12).join(", ") + (n.length > 12 ? ", …" : "");
    super(o ? p`The LDraw library and the model do not have ${n.length} needed files: ${r}. Nothing was imported.` : p`The model needs LDraw library files (${r}), and no LDraw library is chosen. Nothing was imported.`);
    Pe(this, "missing");
    Pe(this, "hadLibrary");
    this.missing = n, this.hadLibrary = o, this.name = "LdrawMissingError";
  }
}
const Ia = /* @__PURE__ */ new WeakMap();
async function Ch(e) {
  if (!e)
    return /* @__PURE__ */ new Map();
  let t = Ia.get(e);
  return t || Ia.set(e, t = e.has("ldconfig.ldr") ? Du(await e.read("ldconfig.ldr")) : /* @__PURE__ */ new Map()), t;
}
const Ir = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/^[~_=|]+/, "").replace(/\s+/g, " ").trim(), ds = (e) => {
  const t = Math.round(e * 1e4) / 1e4;
  return t === 0 ? 0 : t;
};
function Ih(e) {
  const t = e.trim().replace(/\.dat$/i, "").toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(t))
    throw new Tt(p`${e.slice(0, 80)} is not an LDraw part number (for example 3001 or 3062b).`);
  return `${t}.dat`;
}
async function bm(e, t, n, o = 256) {
  const r = /^\s*0\s+FILE\s/m.test(t) ? ws(t) : null, s = new Set(r ? r.files.keys() : [kn(e)]), i = [], a = /* @__PURE__ */ new Set(), c = Nr(t.split(/\r?\n/));
  for (; c.length; ) {
    const l = c.pop(), b = kn(l);
    if (s.has(b) || a.has(b))
      continue;
    a.add(b);
    const x = await n(l);
    if (x === null)
      continue;
    if (i.length >= o)
      throw new Tt(p`The model uses more than ${o} files beside it.`);
    const M = /^\s*0\s+FILE\s/m.test(x) ? ws(x) : null, S = M ? M.files.get(M.main) : x;
    if (i.push(`0 FILE ${b}
${S}
0 NOFILE`), c.push(...Nr(S.split(/\r?\n/))), M)
      for (const [g, F] of M.files)
        g !== M.main && !s.has(g) && !a.has(g) && (a.add(g), i.push(`0 FILE ${g}
${F}
0 NOFILE`), c.push(...Nr(F.split(/\r?\n/))));
  }
  return i.length ? [r ? t : `0 FILE ${kn(e)}
${t}
0 NOFILE`, ...i].join(`
`) : t;
}
const jh = 5e-3, sr = "__root__";
async function wm(e, t, n = {}) {
  const o = n.limits ?? Eh, r = new Map([...n.local ?? []].map(([H, re]) => [kn(H), re])), s = n.colour ?? ("part" in t ? "71" : "16");
  if (!/^(?:\d{1,5}|0x2[0-9A-Fa-f]{6})$/.test(s))
    throw new Tt(p`${s} is not an LDraw colour code.`);
  if (n.at && !n.at.every((H) => Number.isFinite(H) && Math.abs(H) <= 1e5))
    throw new Tt(p("The position needs three numbers in millimetres."));
  let i, a;
  if ("part" in t) {
    if (a = Ih(t.part), i = a.replace(/\.dat$/, ""), !e)
      throw new Ca([a], !1);
    if (!e.has("parts/" + a))
      throw new Tt(p`Part ${i} is not in the LDraw library (${e.label}).`);
  } else {
    if (new TextEncoder().encode(t.text).length > o.maxModelBytes)
      throw new Tt(p`The LDraw model is larger than ${Math.floor(o.maxModelBytes / 1048576)} MiB.`);
    if (t.text.includes("\0") || !/^\s*[0-5]\s/m.test(t.text))
      throw new Tt(p("This is not an LDraw file: no line starts with an LDraw line type (0 to 5)."));
    i = Ir(t.name.replace(/^.*[\\/]/, "").replace(/\.(ldr|mpd|dat)$/i, "")) || "LDraw", a = sr;
    const H = /^\s*0\s+FILE\s/m.test(t.text) ? ws(t.text) : null;
    if (H)
      for (const [re, ge] of H.files)
        r.set(re, ge);
    r.set(sr, H ? H.files.get(H.main) : t.text);
  }
  const c = [`1 ${s} 0 0 0 1 0 0 0 1 0 0 0 1 ${a}`], l = new ju(e, { local: r, ...n.loadLocal ? { loadLocal: n.loadLocal } : {}, limits: o });
  await l.prefetch(c);
  const b = { uncertified: 0, missing: /* @__PURE__ */ new Set(), names: /* @__PURE__ */ new Map([[0, i]]), instances: 0, placements: /* @__PURE__ */ new Map(), containers: /* @__PURE__ */ new Map(), steps: /* @__PURE__ */ new Map() }, x = Ou(l, c, b, o);
  if (b.missing.size)
    throw new Ca([...b.missing], !!e);
  const M = (H) => {
    const re = l.origin.get(H)?.header, ge = Ir(re?.title ?? ""), De = H === sr ? i : H;
    return ge && ge !== De ? `${ge} (${De})` : De;
  }, S = Ah([...l.origin].map(([H, re]) => ({ name: H, title: M(H), origin: re })), { nonCommercial: n.nonCommercial });
  if (!x.length)
    throw new Tt(p("The LDraw model has no surfaces."));
  const g = Ru(x), F = xs(g), _ = n.at ?? [0, 0, 0], I = [_[0] - (F.min[0] + F.max[0]) / 2, _[1] - (F.min[1] + F.max[1]) / 2, _[2] - F.min[2]];
  for (const { v: H } of g)
    for (let re = 0; re < 9; re++)
      H[re] += I[re % 3];
  const R = Lu(g, { names: b.names, base: i, placements: b.placements, shift: I }).filter((H) => H.mesh.faces.length), B = await Ch(e);
  if (!R.length)
    throw new Tt(p("The LDraw model has no surfaces."));
  const A = (H) => [...H].filter((re) => re !== sr).flatMap((re) => {
    const ge = l.origin.get(re);
    return ge ? [{ name: re, ...ge }] : [];
  }), j = n.date ?? $h(), X = e?.date, Q = new Map([...l.origin.values()].filter((H) => H.source === "library").map((H) => [H.rel, H.text])), G = /* @__PURE__ */ new Map(), q = Rr(i), K = { version: 1, records: [] }, oe = (H) => Ir(l.origin.get(kn(H.instance ? H.name : a))?.header.title ?? ""), ce = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map();
  for (const [H, re] of b.names)
    H && ce.add(kn(re));
  const ue = (H, re) => {
    let ge = G.get(H);
    if (ge)
      return ge;
    const De = re();
    return De ? (ge = ve(), G.set(H, ge), K.records.push({ ...De, id: ge }), ge) : null;
  }, d = (H) => {
    const re = H.instance ? kn(H.name) : a, ge = H.instance ? b.containers.get(H.instance) ?? [] : [], De = [H.instance ? re : "", ...ge].join(`
`), Ke = te.get(De);
    if (Ke)
      return Ke;
    const L = [.../* @__PURE__ */ new Set([...l.closure(re, H.instance ? void 0 : ce), ...ge])], N = (ye) => S.get(ye), U = [], Me = Aa(A(L.filter((ye) => N(ye)?.kind === "official"))), z = l.origin.get(re);
    if (Me.library.length) {
      const ye = N(re)?.kind === "official", pe = ue(`official
${ye ? re : ""}
${Me.library.map((xe) => xe.rel).join(`
`)}`, () => {
        const xe = kh(Me, { title: ye ? oe(H) || i : "", ...ye ? { rel: z.rel } : {} }, (Ie) => Q.get(Ie), { date: j, ...X ? { libraryDate: X } : {} });
        return xe && { asset: xe, selectedFile: { ...xe.original }, modificationNotes: xe.modificationNotes };
      });
      pe && U.push(pe);
    }
    const me = /* @__PURE__ */ new Map();
    for (const ye of L) {
      const pe = N(ye);
      if (pe?.kind === "stated") {
        const xe = me.get(pe.terms.id);
        xe ? xe.push(ye) : me.set(pe.terms.id, [ye]);
      }
    }
    for (const [ye, pe] of me)
      U.push(ue(`${ye}
${pe.slice().sort().join(`
`)}`, () => {
        const xe = l.origin.get(pe[0]), Ie = [...new Set(pe.map((Ne) => Ir(l.origin.get(Ne).header.author ?? "")).filter(Boolean))], ke = S.get(pe[0]);
        return Ja({ title: pe.length > 1 ? `${M(pe[0])} and ${pe.length - 1} more files` : M(pe[0]), author: Ie.join("; "), licence: ke.terms }, { bytes: new TextEncoder().encode(xe.text), format: "ldraw" }, `${ei} Files: ${pe.map((Ne) => Ne === sr ? i : Ne).join(", ")}`, /* @__PURE__ */ new Date(`${j}T00:00:00Z`));
      }));
    return te.set(De, U), U;
  }, m = /* @__PURE__ */ new Set(), y = [], h = /* @__PURE__ */ new Map(), $ = {}, P = [], D = (H, re, ge, De) => {
    let Ke = re.slice(0, 150) || i;
    for (let pe = 2; m.has(Ke); pe++)
      Ke = `${re.slice(0, 140)} ${pe}`;
    m.add(Ke);
    const L = [], N = [];
    for (const { mesh: pe } of H) {
      const xe = L.length;
      for (const Ie of pe.verts)
        L.push(Ie);
      for (const [Ie, ke, Ne] of pe.faces)
        N.push(Ie + xe, ke + xe, Ne + xe);
    }
    const U = [1 / 0, 1 / 0, 1 / 0], Me = [-1 / 0, -1 / 0, -1 / 0];
    for (const pe of L)
      for (let xe = 0; xe < 3; xe++)
        U[xe] = Math.min(U[xe], pe[xe]), Me[xe] = Math.max(Me[xe], pe[xe]);
    const z = U.map((pe, xe) => ds((pe + Me[xe]) / 2)), me = ve(), ye = [...new Set(H.flatMap(d))];
    if (q.nodes[me] = {
      id: me,
      kind: "mesh",
      name: Ke,
      color: `#${Po(B, ge).hex.toLowerCase()}`,
      transform: { ...ut(), position: z },
      positions: L.flatMap((pe) => pe.map((xe, Ie) => ds(xe - z[Ie]))),
      indices: N,
      ...De ? { surface: !0 } : {},
      ...De || n.reference ? { reference: !0 } : {},
      ...ye.length ? { provenance: ye } : {}
    }, q.roots.push(me), H.length === 1 && n.split !== "colour") {
      const pe = H[0];
      h.set(pe.instance, me);
      const xe = pe.instance ? kn(pe.name).replace(/\.dat$/, "") : "", Ie = Po(B, ge), ke = oe(pe);
      xe && Nu.test(xe) && Tu.test(ge) && ($[me] = { part: xe, colour: ge, colourName: Ie.name.slice(0, 64), ...ke ? { title: ke.slice(0, 160) } : {} });
    }
    if (!De) {
      const pe = (Ne) => +H.reduce((Fe, Je) => Fe + Ne(Je), 0).toFixed(2), xe = H.reduce((Ne, Fe) => Ne + Fe.report.volume, 0), Ie = H.reduce((Ne, Fe) => Ne + Fe.doubled * Fe.report.volume, 0) / xe, ke = { name: Ke, closedSide: H.some((Ne) => Ne.visible.count > 0 || (Ne.repair?.look.unfinished ?? 0) > Fu), closedMm2: pe((Ne) => Ne.visible.areaMm2), hiddenMm2: pe((Ne) => Ne.repair?.unseenMm2 ?? 0), sheetsMm2: pe((Ne) => Ne.repair?.sheets.areaMm2 ?? 0), countedTwice: Ie >= jh ? +(Ie * 100).toFixed(1) : 0 };
      (ke.closedSide || ke.hiddenMm2 >= 1 || ke.sheetsMm2 || ke.countedTwice) && P.push(ke);
    }
    De && (y.push({ name: Ke, openEdges: H.reduce((pe, xe) => pe + xe.report.boundaryEdges + xe.report.nonManifoldEdges, 0), reason: H[0].reason ?? "unclosed" }), q.version = 30);
  }, W = (H) => H.report.watertight && rc({ ...H.mesh, verts: H.mesh.verts.map((re) => re.map(ds)) }).watertight, V = (H) => {
    const re = oe(H), ge = H.instance ? H.name.replace(/^.*[\\/]/, "").replace(/\.(dat|ldr)$/i, "") : "";
    return re && ge ? `${re} (${ge})` : ge || i;
  };
  if (n.split === "colour") {
    const H = /* @__PURE__ */ new Map();
    for (const re of R)
      if (W(re)) {
        const ge = H.get(re.colour);
        ge ? ge.push(re) : H.set(re.colour, [re]);
      }
    for (const [re, ge] of H)
      D(ge, `${i} ${Po(B, re).name.replace(/_/g, " ")}`, re, !1);
    for (const re of R)
      W(re) || D([re], V(re), re.colour, !0);
  } else
    for (const H of R)
      D([H], V(H), H.colour, !W(H));
  const ee = n.split === "colour" ? null : Dh(b.steps, h, q.roots, (H) => l.get(H) ?? [], l, (H) => Ir(l.origin.get(H)?.header.title ?? "") || H.replace(/\.(ldr|dat|mpd)$/i, ""), a);
  if (ee && (!("part" in t) && ee.steps.length || Object.keys($).length)) {
    const H = "part" in t ? [] : ee.steps, re = H.some((ge) => ge.view !== void 0);
    q.instructions = { version: 1, steps: H, ...ee.subassemblies.length && !("part" in t) ? { subassemblies: ee.subassemblies } : {}, ...Object.keys($).length ? { parts: $ } : {} }, q.version = Math.max(q.version, re ? La : Fa);
  }
  if (K.records.length) {
    q.provenance = K;
    const H = K.records.some((re) => re.asset.licence.review === "declared");
    q.version = Math.max(q.version, H ? Lr : 5);
  }
  const Y = l.origin.get(sr), se = Aa([...A(l.origin.keys()), ...Y?.header.license ? [{ name: i, ...Y }] : []]), ne = {
    title: i,
    bodies: q.roots.length,
    parts: b.instances,
    triangles: R.reduce((H, re) => H + re.mesh.faces.length, 0),
    sizeMm: F.size.map((H) => +H.toFixed(2)),
    holesCapped: R.reduce((H, re) => H + re.holes.capped, 0),
    surfaces: y,
    approximate: P,
    multicoloured: R.filter((H) => new Set(H.mesh.faces.map((re) => re[3])).size > 1).length,
    uncertifiedFaces: b.uncertified,
    ...e ? { library: e.label } : {},
    filesRead: l.fetched,
    credits: {
      files: se.library.length,
      authors: se.authors,
      licences: se.licenses,
      unlicensed: [...S].filter(([H, re]) => re.kind === "none" && l.origin.get(H).source === "library").map(([H]) => l.origin.get(H).rel),
      own: se.local.filter((H) => S.get(H.name)?.kind === "none").map((H) => H.name),
      stated: [...S].flatMap(([H, re]) => re.kind === "stated" ? [{ name: M(H), licence: re.terms.id }] : [])
    },
    steps: ee && !("part" in t) ? ee.fileSteps : 0,
    subassemblies: ee && !("part" in t) ? ee.subassemblies.length : 0
  };
  return { fragment: q, report: ne, creditsText: Mh(se, { title: i, ...X ? { libraryDate: X } : {} }) };
}
function Oh(e) {
  let t = 0, n = !1;
  for (const o of e)
    Pu(o) ? (n && t++, n = !1) : /^\s*1\s/.test(o) && (n = !0);
  return t + (n ? 1 : 0);
}
function Dh(e, t, n, o, r, s, i) {
  const a = /* @__PURE__ */ new Map(), c = (B, A = 0) => {
    const j = a.get(B);
    if (j !== void 0)
      return j;
    if (A > 64)
      return 0;
    let X = 0;
    for (const Q of Nr(o(B)))
      X += r.isPart(Q) ? 1 : c(kn(Q), A + 1);
    return a.set(B, X), X;
  }, l = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = (B, A, j) => {
    let X = b.get(B);
    X || b.set(B, X = /* @__PURE__ */ new Map());
    const Q = X.get(A);
    Q ? Q.push(j) : X.set(A, [j]);
  }, M = /* @__PURE__ */ new Set();
  for (const [B, A] of [...t].sort((j, X) => j[0] - X[0])) {
    const j = (e.get(B) ?? []).filter((q) => q.file !== "");
    if (!j.length) {
      x("", 0, A), M.add(A);
      continue;
    }
    let X = "", Q = j[0].step, G;
    for (let q = 1; q < j.length && !G; q++) {
      const K = j[q].file;
      if (r.origin.get(K)?.source === "local" && Nr(o(j[q - 1].file)).length < 2) {
        Q = j[q].step;
        continue;
      }
      if (r.origin.get(K)?.source !== "local" || c(K) < 2)
        continue;
      const oe = `${X}>${Q}>${K}`;
      let ce = l.get(oe);
      if (ce || l.set(oe, ce = { key: oe, file: K, parent: X, step: Q, uses: [], copies: [], id: ve() }), ce.uses.includes(j[q].use) || ce.uses.push(j[q].use), j[q].use !== ce.uses[0]) {
        G = ce;
        break;
      }
      X = oe, Q = j[q].step;
    }
    G ? G.copies.push(A) : x(X, Q, A), M.add(A);
  }
  for (const B of n)
    M.has(B) || x("", 0, B);
  const S = /* @__PURE__ */ new Map(), g = (B, A) => {
    let j = S.get(B);
    return j || S.set(B, j = _u(o(B))), j.get(A);
  }, F = [], _ = [], I = (B, A, j = 0) => {
    if (j > 64)
      return;
    const X = b.get(B) ?? /* @__PURE__ */ new Map(), Q = [...l.values()].filter((K) => K.parent === B), G = [.../* @__PURE__ */ new Set([...X.keys(), ...Q.map((K) => K.step)])].sort((K, oe) => K - oe), q = A ? A.file : i;
    for (const K of G) {
      const oe = Q.filter((ue) => ue.step === K);
      for (const ue of oe)
        _.push({ id: ue.id, name: s(ue.file).slice(0, 160), ...ue.uses.length > 1 ? { count: Math.min(ue.uses.length, 999) } : {}, ...ue.copies.length ? { copies: ue.copies } : {} }), I(ue.key, ue, j + 1);
      const ce = X.get(K) ?? [], te = g(q, K);
      (ce.length || oe.length) && F.push({ id: ve(), bodies: ce, ...A ? { sub: A.id } : {}, ...oe.length ? { add: oe.map((ue) => ue.id) } : {}, ...te ? { view: te } : {} });
    }
  };
  I("");
  const R = [...r.origin].some(([B, A]) => A.source === "local" && Oh(o(B)) > 1);
  return { steps: F, subassemblies: _, fileSteps: R ? F.length : 0 };
}
function xm(e) {
  const t = (o, r = 8) => o.slice(0, r).join(", ") + (o.length > r ? ", …" : ""), n = (o, r) => o.length ? [r(t(o))] : [];
  return [
    p`Imported ${e.title} (LDraw): ${e.bodies} bodies from ${e.parts} parts, ${e.triangles} triangles, ${e.sizeMm.join(" × ")} mm.`,
    ...e.surfaces.length ? [p`${e.surfaces.length} parts came in as reference surfaces (shown, not printed or exported).`] : [],
    ...n(e.surfaces.filter((o) => o.reason === "opening").map((o) => o.name), (o) => p`Open, because closing them would cover something one can see: ${o}.`),
    ...n(e.surfaces.filter((o) => o.reason === "unclosed").map((o) => o.name), (o) => p`Open, because their gaps do not bound a surface: ${o}.`),
    ...n(e.approximate.filter((o) => o.closedSide).map((o) => o.closedMm2 ? `${o.name} (${o.closedMm2} mm²)` : o.name), (o) => p`Closed where the file leaves a side open, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.hiddenMm2 >= 1).map((o) => `${o.name} (${o.hiddenMm2} mm²)`), (o) => p`Closed inside, where nobody sees it, so the volume is approximate: ${o}.`),
    ...n(e.approximate.filter((o) => o.sheetsMm2).map((o) => `${o.name} (${o.sheetsMm2} mm²)`), (o) => p`Sheets without thickness made ${Bu} mm thick: ${o}.`),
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
const ja = 5e5, ir = (e, t = 240) => e.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim().slice(0, t);
function Nh(e) {
  const t = (Math.round(e * 1e4) / 1e4).toFixed(4).replace(/\.?0+$/, "");
  return t === "-0" ? "0" : t;
}
function Th(e) {
  return `${e.replace(/\.dat$/i, "").normalize("NFKD").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).toLowerCase() || "part"}.dat`;
}
function _h(e, t = {}) {
  const n = e.filter((g) => g.indices.length);
  if (!n.length)
    throw new Tt(p("There is no solid body to export as an LDraw part."));
  if (n.reduce((g, F) => g + F.indices.length / 3, 0) > ja)
    throw new Tt(p`The bodies have more than ${ja} triangles, the limit for an LDraw part.`);
  const o = t.edgeAngle ?? 30;
  if (!Number.isFinite(o) || o < 0 || o > 180)
    throw new Tt(p("The edge angle must be between 0 and 180 degrees."));
  const r = new Set(n.map((g) => g.color.toLowerCase())).size > 1, s = 1 / Ui, i = n.map((g) => {
    const F = r && /^#[0-9a-f]{6}$/i.test(g.color) ? `0x2${g.color.slice(1).toUpperCase()}` : "16", _ = g.positions, I = [];
    for (let R = 0; R < g.indices.length; R += 3) {
      const B = [];
      for (let A = 0; A < 3; A++) {
        const j = g.indices[R + A] * 3;
        B.push(_[j] * s, -_[j + 2] * s, _[j + 1] * s);
      }
      I.push({ c: F, v: B });
    }
    return I;
  }), a = i.flat();
  if ((t.origin ?? "bottom-center") === "bottom-center") {
    const { min: g, max: F } = xs(a), _ = [-(g[0] + F[0]) / 2, -F[1], -(g[2] + F[2]) / 2];
    for (const { v: I } of a)
      for (let R = 0; R < 9; R++)
        I[R] += _[R % 3];
  }
  const { size: c } = xs(a), l = Th(t.name ?? t.title ?? n[0].name), b = [`0 ${ir(t.title ?? n[0].name) || "Part"}`, `0 Name: ${l}`, `0 Author: ${ir(t.author ?? "") || "CrispCAD user"}`, "0 !LDRAW_ORG Unofficial_Part"];
  t.license && ir(t.license) && b.push(`0 !LICENSE ${ir(t.license)}`), b.push("", "0 BFC CERTIFY CCW", "", "0 // Exported by CrispCAD");
  for (const g of t.credits ?? [])
    for (const F of g.split(/\r?\n/))
      ir(F, 4100) && b.push(`0 // ${ir(F, 4100)}`);
  const x = { triangles: 0, edgeLines: 0, conditionalLines: 0, sizeLdu: c.map((g) => +g.toFixed(2)), sizeMm: [c[0], c[2], c[1]].map((g) => +(g * Ui).toFixed(2)), watertight: !0, boundaryEdges: 0, nonManifoldEdges: 0, inconsistentlyOrientedEdges: 0 }, M = [], S = Math.cos(o * Math.PI / 180);
  for (const g of i) {
    const F = zu(g, 1e-3), { verts: _, faces: I } = F, R = (X) => _[X].map(Nh).join(" "), B = rc(F);
    x.triangles += I.length, x.boundaryEdges += B.boundaryEdges, x.nonManifoldEdges += B.nonManifoldEdges, x.inconsistentlyOrientedEdges += B.inconsistentlyOrientedEdges, B.watertight || (x.watertight = !1);
    for (const [X, Q, G, q] of I)
      b.push(`3 ${q} ${R(X)} ${R(Q)} ${R(G)}`);
    const A = I.map(([X, Q, G]) => Uu([..._[X], ..._[Q], ..._[G]])), j = /* @__PURE__ */ new Map();
    I.forEach(([X, Q, G], q) => {
      for (const [K, oe, ce] of [[X, Q, G], [Q, G, X], [G, X, Q]]) {
        const te = K < oe ? `${K},${oe}` : `${oe},${K}`;
        let ue = j.get(te);
        ue || j.set(te, ue = { p: K, q: oe, faces: [] }), ue.faces.push({ f: q, opposite: ce });
      }
    });
    for (const X of j.values()) {
      const Q = A[X.faces[0].f], G = X.faces[1] && A[X.faces[1].f], q = Q && G ? Q[0] * G[0] + Q[1] * G[1] + Q[2] * G[2] : 1;
      X.faces.length !== 2 || q < S ? (M.push(`2 24 ${R(X.p)} ${R(X.q)}`), x.edgeLines++) : t.conditionalLines && q < 0.99999 && (M.push(`5 24 ${R(X.p)} ${R(X.q)} ${R(X.faces[0].opposite)} ${R(X.faces[1].opposite)}`), x.conditionalLines++);
    }
  }
  return M.length && b.push(""), { name: l, mime: "application/x-ldraw", text: [...b, ...M].join(`\r
`) + `\r
`, report: x };
}
function Mm(e) {
  const t = e.report;
  return [
    p`${e.name}: ${t.triangles} triangles, ${t.edgeLines} edge lines, ${t.conditionalLines} conditional lines, ${t.sizeMm.join(" × ")} mm (${t.sizeLdu.join(" × ")} LDU).`,
    ...t.watertight ? [] : [p`Not a closed solid: ${t.boundaryEdges} open, ${t.nonManifoldEdges} non-manifold edges.`]
  ].join(`
`);
}
function $m(e, t, n, o = {}) {
  const r = n.length ? t.filter((x) => n.includes(x.id)) : t.filter((x) => !x.reference && !x.hole), s = r.find((x) => x.reference || x.hole);
  if (s)
    throw new Tt(p`${s.name} is a reference body or a hole and cannot be exported as an LDraw part.`);
  const i = ff(e, "ldraw", { rootIds: r.map((x) => x.id), nonCommercial: o.nonCommercial }).records.flatMap(({ asset: x, modificationNotes: M }) => [
    `Contains "${x.title}" by ${x.author} (${x.sourceUrl}), licence ${x.licence.spdx}.`,
    `Attribution: ${x.licence.attribution}`,
    `Changes: ${M} Exported from a CrispCAD model, possibly edited further.`
  ]), a = o.title ?? (r.length === 1 ? r[0].name : e.title), { keepOrigin: c, nonCommercial: l, ...b } = o;
  return _h(r, { ...b, title: a, ...c ? { origin: "keep" } : {}, credits: i });
}
class Mn extends Error {
  constructor(t) {
    super(t), this.name = "KicadError";
  }
}
function Ph(e, t = 64) {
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
        throw new Mn(p("The KiCad PCB file is nested too deeply."));
      const c = [];
      if (n.length)
        n[n.length - 1].push(c);
      else {
        if (o !== void 0)
          throw new Mn(p("The KiCad PCB file has unexpected trailing data."));
        o = c;
      }
      n.push(c), r++;
      continue;
    }
    if (i === ")") {
      if (!n.length)
        throw new Mn(p("The KiCad PCB file has an unmatched closing parenthesis."));
      n.pop(), r++;
      continue;
    }
    if (!n.length)
      throw new Mn(p("The KiCad PCB file must start with (kicad_pcb ...)."));
    if (i === '"') {
      r++;
      let c = "", l = !1;
      for (; r < s; ) {
        const b = e[r++];
        if (b === "\\" && r < s) {
          const x = e[r++];
          c += x === "n" ? `
` : x === "r" ? "\r" : x === "t" ? "	" : x;
        } else if (b === '"') {
          l = !0;
          break;
        } else
          c += b;
      }
      if (!l)
        throw new Mn(p("The KiCad PCB file has an unterminated string."));
      n[n.length - 1].push(c);
      continue;
    }
    const a = r;
    for (; r < s && e[r] > " " && e[r] !== "(" && e[r] !== ")" && e[r] !== '"'; )
      r++;
    n[n.length - 1].push(e.slice(a, r));
  }
  if (n.length || !Array.isArray(o) || o[0] !== "kicad_pcb")
    throw new Mn(p("The file is not a valid KiCad PCB (.kicad_pcb)."));
  return o;
}
const Kc = (e) => Array.isArray(e), it = (e, t) => e.find((n) => Array.isArray(n) && n[0] === t), $n = (e, t) => e.filter((n) => Array.isArray(n) && n[0] === t), fn = (e, t) => {
  if (!e || typeof e[t] != "string")
    return;
  const n = Number(e[t]);
  return Number.isFinite(n) ? n : void 0;
}, Gt = (e, t) => e && typeof e[t] == "string" ? e[t] : void 0, vt = (e) => {
  const t = fn(e, 1), n = fn(e, 2);
  return t !== void 0 && n !== void 0 ? [t, -n] : void 0;
}, dn = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1]);
function jr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const o = e[n], r = e[(n + 1) % e.length];
    t += o[0] * r[1] - r[0] * o[1];
  }
  return t / 2;
}
function Rh(e, t, n, o = 16) {
  const r = e[0], s = e[1], i = t[0], a = t[1], c = n[0], l = n[1], b = 2 * (r * (a - l) + i * (l - s) + c * (s - a));
  if (Math.abs(b) < 1e-9)
    return [e, t, n];
  const x = r * r + s * s, M = i * i + a * a, S = c * c + l * l, g = (x * (a - l) + M * (l - s) + S * (s - a)) / b, F = (x * (c - i) + M * (r - c) + S * (i - r)) / b, _ = Math.hypot(r - g, s - F), I = Math.atan2(s - F, r - g), R = Math.atan2(a - F, i - g), B = Math.atan2(l - F, c - g), A = (K) => (K % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), j = A(R - I), X = A(B - I), Q = j <= X ? X : X - 2 * Math.PI, G = Math.max(4, Math.min(48, Math.ceil(Math.abs(Q) / (2 * Math.PI) * o * 4))), q = [];
  for (let K = 0; K <= G; K++) {
    const oe = I + Q * K / G;
    q.push([g + _ * Math.cos(oe), F + _ * Math.sin(oe)]);
  }
  return q[0] = e, q[q.length - 1] = n, q;
}
function Lh(e, t = 0.08) {
  const n = e.map((r) => [...r]), o = [];
  for (; n.length; ) {
    const r = n.shift();
    let s = !0;
    for (; s; ) {
      s = !1;
      const i = r[r.length - 1], a = r[0];
      if (r.length >= 3 && dn(a, i) <= t)
        break;
      let c = -1, l = t, b = !1;
      for (let x = 0; x < n.length; x++) {
        const M = n[x], S = dn(i, M[0]), g = dn(i, M[M.length - 1]);
        S <= l && (l = S, c = x, b = !1), g <= l && (l = g, c = x, b = !0);
      }
      if (c >= 0) {
        const x = n.splice(c, 1)[0];
        b && x.reverse(), r.push(...x.slice(1)), s = !0;
      }
    }
    if (r.length >= 4 && dn(r[0], r[r.length - 1]) <= t && r.pop(), r.length >= 3) {
      const i = [];
      for (const a of r)
        (!i.length || dn(i[i.length - 1], a) > 1e-4) && i.push(a);
      i.length >= 3 && dn(i[0], i[i.length - 1]) <= 1e-4 && i.pop(), i.length >= 3 && o.push(i);
    }
  }
  return o;
}
function Fh(e, t, n = 48) {
  const o = [];
  for (let r = 0; r < n; r++) {
    const s = 2 * Math.PI * r / n;
    o.push([e[0] + t * Math.cos(s), e[1] + t * Math.sin(s)]);
  }
  return o;
}
function Bh(e, t, n = 24) {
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
function zh(e) {
  for (const t of $n(e, "property")) {
    const n = (Gt(t, 1) ?? "").trim().toLowerCase();
    if (n === "height" || n === "height_mm" || n === "3d_height" || n === "z_height") {
      const o = (Gt(t, 2) ?? "").trim().replace(/\s*mm$/i, ""), r = Number(o);
      if (Number.isFinite(r) && r > 0 && r <= 500)
        return r;
    }
  }
}
function Uh(e, t, n, o) {
  const r = t.toLowerCase(), s = e.toUpperCase();
  return /mountinghole|fiducial|testpoint|logo|silkscreen/.test(r) || /^(H|MH|TP|FID)\d/.test(s) ? 0 : /usb|hdmi|rj45|ethernet|jack|barrel|dc_jack|jst|molex|pinheader|pinsocket|terminalblock|din|sma|bnc/.test(r) || /^(J|CN|CON|P)\d/.test(s) ? /usb_c|usb-c/.test(r) ? 3.5 : 8.5 : /sw_|switch|button|tact|push|slide/.test(r) || /^(SW|BTN|S)\d/.test(s) ? 5 : /relay|transformer|buzzer|speaker|battery|holder/.test(r) ? 10 : /cp_radial|electrolytic|to-220|to-92|dip|sip/.test(r) ? 8 : /qfn|qfp|soic|tssop|ssop|bga|sot|ic|esp32|stm32|atmega|mcu/.test(r) || /^(U|IC)\d/.test(s) ? Math.min(4, Math.max(1.2, Math.min(n, o) * 0.25)) : /led|diode|0402|0603|0805|1206/.test(r) || /^(R|C|L|D|LED|FB|Q)\d/.test(s) ? 1.5 : 2.5;
}
function Oa(e, t) {
  const n = t * Math.PI / 180, o = Math.cos(n), r = Math.sin(n);
  return [e[0] * o - e[1] * r, e[0] * r + e[1] * o];
}
function Jh(e, t) {
  const n = t === "bottom" ? [["B.CrtYd"], ["B.Fab"], ["B.SilkS", "B.Silkscreen"]] : [["F.CrtYd"], ["F.Fab"], ["F.SilkS", "F.Silkscreen"]];
  for (const a of n) {
    let c = 1 / 0, l = -1 / 0, b = 1 / 0, x = -1 / 0;
    const M = (g, F) => {
      g < c && (c = g), g > l && (l = g), F < b && (b = F), F > x && (x = F);
    }, S = (g) => {
      const F = Gt(it(g, "layer"), 1);
      return F !== void 0 && a.includes(F);
    };
    for (const g of e) {
      if (!Kc(g))
        continue;
      const F = g[0];
      if ((F === "fp_line" || F === "fp_rect") && S(g)) {
        const _ = vt(it(g, "start")), I = vt(it(g, "end"));
        _ && M(_[0], _[1]), I && M(I[0], I[1]);
      } else if (F === "fp_circle" && S(g)) {
        const _ = vt(it(g, "center")), I = vt(it(g, "end"));
        if (_ && I) {
          const R = dn(_, I);
          M(_[0] - R, _[1] - R), M(_[0] + R, _[1] + R);
        }
      } else if (F === "fp_poly" && S(g)) {
        const _ = it(g, "pts");
        if (_)
          for (const I of $n(_, "xy")) {
            const R = vt(I);
            R && M(R[0], R[1]);
          }
      }
    }
    if (Number.isFinite(c) && l - c > 0.1 && x - b > 0.1)
      return { minX: c, maxX: l, minY: b, maxY: x };
  }
  let o = 1 / 0, r = -1 / 0, s = 1 / 0, i = -1 / 0;
  for (const a of $n(e, "pad")) {
    const c = vt(it(a, "at")), l = it(a, "size"), b = (fn(l, 1) ?? 0) / 2, x = (fn(l, 2) ?? b * 2) / 2;
    c && (o = Math.min(o, c[0] - b), r = Math.max(r, c[0] + b), s = Math.min(s, c[1] - x), i = Math.max(i, c[1] + x));
  }
  return Number.isFinite(o) && r - o > 0.1 && i - s > 0.1 ? { minX: o, maxX: r, minY: s, maxY: i } : null;
}
function km(e, t, n = {}) {
  const o = n.maxBytes ?? 16777216, r = typeof t == "string" ? t : new TextDecoder().decode(t);
  if (r.length > o)
    throw new Mn(p`The KiCad PCB file exceeds the ${(o / (1024 * 1024)).toFixed(0)} MiB limit.`);
  const s = Ph(r), i = n.minHoleMm ?? 1.2, a = it(s, "general"), c = n.thicknessMm ?? fn(it(a ?? [], "thickness"), 1) ?? 1.6;
  if (!(c >= 0.1 && c <= 50))
    throw new Mn(p("The KiCad board thickness must lie between 0.1 and 50 mm."));
  const l = [], b = [];
  for (const se of s) {
    if (!Kc(se))
      continue;
    const ne = se[0];
    if (Gt(it(se, "layer"), 1) === "Edge.Cuts") {
      if (ne === "gr_rect") {
        const re = vt(it(se, "start")), ge = vt(it(se, "end"));
        if (re && ge) {
          const De = Math.min(re[0], ge[0]), Ke = Math.max(re[0], ge[0]), L = Math.min(re[1], ge[1]), N = Math.max(re[1], ge[1]);
          Ke - De > 1e-4 && N - L > 1e-4 && l.push([[De, L], [Ke, L], [Ke, N], [De, N]]);
        }
      } else if (ne === "gr_circle") {
        const re = vt(it(se, "center")), ge = vt(it(se, "end"));
        if (re && ge) {
          const De = dn(re, ge);
          De > 1e-4 && l.push(Fh(re, De));
        }
      } else if (ne === "gr_poly") {
        const re = it(se, "pts");
        if (re) {
          const ge = $n(re, "xy").map(vt).filter((De) => !!De);
          ge.length >= 3 && l.push(ge);
        }
      } else if (ne === "gr_line") {
        const re = vt(it(se, "start")), ge = vt(it(se, "end"));
        re && ge && dn(re, ge) > 1e-5 && b.push([re, ge]);
      } else if (ne === "gr_arc") {
        const re = vt(it(se, "start")), ge = vt(it(se, "mid")), De = vt(it(se, "end"));
        if (re && ge && De)
          b.push(Rh(re, ge, De));
        else if (re && De) {
          const Ke = fn(it(se, "angle"), 1);
          if (Ke !== void 0) {
            const L = dn(re, De), N = Math.atan2(De[1] - re[1], De[0] - re[0]), U = -Ke * Math.PI / 180, Me = Math.max(4, Math.min(48, Math.ceil(Math.abs(U) / (2 * Math.PI) * 64))), z = [];
            for (let me = 0; me <= Me; me++) {
              const ye = N + U * me / Me;
              z.push([re[0] + L * Math.cos(ye), re[1] + L * Math.sin(ye)]);
            }
            b.push(z);
          }
        }
      }
    }
  }
  if (l.push(...Lh(b)), !l.length)
    throw new Mn(p("The KiCad PCB has no closed board outline on Edge.Cuts."));
  l.sort((se, ne) => Math.abs(jr(ne)) - Math.abs(jr(se)));
  const x = l[0], M = l.slice(1), S = x.map((se) => se[0]), g = x.map((se) => se[1]), F = Math.min(...S), _ = Math.max(...S), I = Math.min(...g), R = Math.max(...g), B = (F + _) / 2, A = (I + R) / 2, j = _ - F, X = R - I, Q = (se) => [Number((se[0] - B).toFixed(4)), Number((se[1] - A).toFixed(4))], G = x.map(Q);
  jr(G) < 0 && G.reverse();
  const q = M.map((se) => {
    const ne = se.map(Q);
    return jr(ne) > 0 && ne.reverse(), ne;
  }), K = [...$n(s, "footprint"), ...$n(s, "module")], oe = [], ce = [];
  let te = 0, ue = 0, d = 0;
  for (const se of K) {
    const ne = Gt(se, 1) ?? "", H = it(se, "at"), re = vt(H) ?? [0, 0], ge = fn(H, 3) ?? 0, Ke = (Gt(it(se, "layer"), 1) ?? "F.Cu") === "B.Cu" ? "bottom" : "top";
    let L = "", N = "";
    for (const Ie of $n(se, "property")) {
      const ke = Gt(Ie, 1), Ne = Gt(Ie, 2) ?? "";
      ke === "Reference" ? L = Ne : ke === "Value" && (N = Ne);
    }
    if (!L || !N)
      for (const Ie of $n(se, "fp_text")) {
        const ke = Gt(Ie, 1), Ne = Gt(Ie, 2) ?? "";
        ke === "reference" && !L ? L = Ne : ke === "value" && !N && (N = Ne);
      }
    for (const Ie of $n(se, "pad")) {
      const ke = Gt(Ie, 2);
      if (ke !== "thru_hole" && ke !== "np_thru_hole")
        continue;
      const Ne = it(Ie, "drill");
      if (!Ne)
        continue;
      const Fe = Gt(Ne, 1) === "oval", Je = fn(Ne, Fe ? 2 : 1), He = Fe ? fn(Ne, 3) : void 0;
      if (Je === void 0 || Je <= 0)
        continue;
      if (Math.max(Je, He ?? Je) < i) {
        te++;
        continue;
      }
      const Ye = it(Ie, "at"), Mt = vt(Ye) ?? [0, 0], wt = fn(Ye, 3) ?? 0, nt = Oa(Mt, ge), Ht = re[0] + nt[0] - B, Qt = re[1] + nt[1] - A;
      if (Fe && He !== void 0 && Math.abs(Je - He) > 0.05) {
        const Sn = Math.max(Je, He), Fr = Math.min(Je, He), An = wt + (He > Je ? 90 : 0);
        oe.push({
          xMm: Number(Ht.toFixed(4)),
          yMm: Number(Qt.toFixed(4)),
          diameterMm: Fr,
          slotLengthMm: Sn,
          angleDeg: Number(An.toFixed(3)),
          plated: ke === "thru_hole"
        });
      } else
        oe.push({
          xMm: Number(Ht.toFixed(4)),
          yMm: Number(Qt.toFixed(4)),
          diameterMm: Je,
          plated: ke === "thru_hole"
        });
    }
    const U = Jh(se, Ke);
    if (!U)
      continue;
    const Me = U.maxX - U.minX, z = U.maxY - U.minY, me = zh(se), ye = me ?? Uh(L, ne, Me, z);
    if (!(ye > 0))
      continue;
    me !== void 0 ? ue++ : d++;
    const pe = [(U.minX + U.maxX) / 2, (U.minY + U.maxY) / 2], xe = Oa(pe, ge);
    ce.push({
      reference: L || ne || "Part",
      value: N,
      footprint: ne,
      side: Ke,
      xMm: Number((re[0] + xe[0] - B).toFixed(4)),
      yMm: Number((re[1] + xe[1] - A).toFixed(4)),
      widthMm: Number(Me.toFixed(3)),
      depthMm: Number(z.toFixed(3)),
      heightMm: Number(ye.toFixed(3)),
      heightSource: me !== void 0 ? "property" : "estimated"
    });
  }
  const m = e.replace(/\.kicad_pcb$/i, "").trim() || "KiCad board", y = Rr(m);
  y.sketches = {};
  const h = ve(), $ = {
    version: 1,
    id: h,
    name: `${m} outline`,
    plane: "XY",
    profile: { kind: "outline", id: ve(), points: G }
  };
  y.sketches[h] = $;
  const P = ve(), D = {
    id: P,
    kind: "extrusion",
    featureVersion: 1,
    sketchId: h,
    distance: c,
    symmetric: !1,
    name: `${m} PCB`,
    color: "#2d7a47",
    transform: ut(),
    reference: !0
  };
  y.nodes[P] = D;
  let W = P;
  const V = [], ee = c + 1;
  for (const se of q) {
    const ne = ve(), H = ve(), re = jr(se) < 0 ? [...se].reverse() : se;
    y.sketches[H] = {
      version: 1,
      id: H,
      name: "Board cutout",
      plane: "XY",
      profile: { kind: "outline", id: ve(), points: re }
    }, y.nodes[ne] = {
      id: ne,
      kind: "extrusion",
      featureVersion: 1,
      sketchId: H,
      distance: ee,
      symmetric: !1,
      name: "Board cutout",
      color: "#2d7a47",
      transform: { position: [0, 0, -0.5], rotation: [0, 0, 0], scale: [1, 1, 1] },
      reference: !0
    }, V.push(ne);
  }
  for (const se of oe) {
    const ne = ve();
    if (se.slotLengthMm && se.slotLengthMm > se.diameterMm) {
      const H = ve();
      y.sketches[H] = {
        version: 1,
        id: H,
        name: "Slot hole",
        plane: "XY",
        profile: { kind: "outline", id: ve(), points: Bh(se.slotLengthMm, se.diameterMm) }
      }, y.nodes[ne] = {
        id: ne,
        kind: "extrusion",
        featureVersion: 1,
        sketchId: H,
        distance: ee,
        symmetric: !1,
        name: "Slot hole",
        color: "#2d7a47",
        transform: { position: [se.xMm, se.yMm, -0.5], rotation: [0, 0, se.angleDeg ?? 0], scale: [1, 1, 1] },
        reference: !0
      };
    } else
      y.nodes[ne] = {
        id: ne,
        kind: "cylinder",
        radius: se.diameterMm / 2,
        height: ee,
        segments: 32,
        name: "Board hole",
        color: "#2d7a47",
        transform: { position: [se.xMm, se.yMm, c / 2], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      };
    V.push(ne);
  }
  if (V.length) {
    const se = ve();
    y.nodes[se] = {
      id: se,
      kind: "boolean",
      operation: "subtract",
      inputs: [P, ...V],
      name: `${m} PCB`,
      color: "#2d7a47",
      transform: ut(),
      reference: !0
    }, W = se;
  }
  if (y.roots.push(W), ce.length) {
    const se = [];
    for (const ne of ce) {
      const H = ve(), re = ne.side === "top" ? c + ne.heightMm / 2 : -ne.heightMm / 2;
      y.nodes[H] = {
        id: H,
        kind: "box",
        size: [ne.widthMm, ne.depthMm, ne.heightMm],
        name: ne.value ? `${ne.reference} (${ne.value})` : ne.reference,
        color: "#3b4252",
        transform: { position: [ne.xMm, ne.yMm, re], rotation: [0, 0, 0], scale: [1, 1, 1] },
        reference: !0
      }, se.push(H);
    }
    if (se.length === 1)
      y.roots.push(se[0]);
    else {
      const ne = ve();
      y.nodes[ne] = {
        id: ne,
        kind: "boolean",
        operation: "union",
        inputs: se,
        name: `${m} components`,
        color: "#3b4252",
        transform: ut(),
        reference: !0
      }, y.roots.push(ne);
    }
  }
  return y.version = Math.max(y.version, 16), {
    fragment: un(y),
    report: {
      fileName: e,
      sizeMm: [Number(j.toFixed(3)), Number(X.toFixed(3)), Number(c.toFixed(3))],
      offsetMm: [Number(B.toFixed(3)), Number(A.toFixed(3))],
      cutoutCount: q.length,
      holeCount: oe.length,
      skippedSmallHoles: te,
      componentCount: ce.length,
      explicitHeightCount: ue,
      estimatedHeightCount: d,
      holes: oe,
      components: ce
    }
  };
}
function vm(e) {
  const [t, n, o] = e.sizeMm;
  return `${[
    p`Imported KiCad board ${e.fileName} as reference: ${t.toFixed(1)} × ${n.toFixed(1)} × ${o.toFixed(2)} mm`,
    p`${String(e.holeCount)} holes${e.cutoutCount ? p`, ${String(e.cutoutCount)} cutouts` : ""}`,
    p`${String(e.componentCount)} components (${String(e.explicitHeightCount)} explicit heights, ${String(e.estimatedHeightCount)} estimated)`
  ].join("; ")}.`;
}
export {
  js as ATTRIBUTION_3MF_PARTS,
  Em as BrepFormatError,
  Cm as DEFAULT_FDM_SLICE_SETTINGS,
  op as DEFAULT_PRINTABILITY_SETTINGS,
  Cp as DEFAULT_VIEW,
  Im as FREECAD_LIMITS_DESKTOP,
  jm as FREECAD_LIMITS_TABLET,
  Om as FreecadError,
  Dm as GeometryResourceLimitError,
  Nm as IDENTITY_PLACEMENT,
  Mn as KicadError,
  Eh as LDRAW_LIMITS_DESKTOP,
  ym as LDRAW_LIMITS_TABLET,
  Tm as LDRAW_MIRROR_URL,
  kd as LOST_VOLUME_SHARE,
  Fc as LYL_LIMITS_DESKTOP,
  mm as LYL_LIMITS_TABLET,
  ls as LYL_READER_VERSION,
  eh as LYL_SCHEMAS,
  Tt as LdrawError,
  Ca as LdrawMissingError,
  Vt as LylError,
  gp as MAX_MANUFACTURING_FINDINGS,
  Mp as MAX_OVERLAP_BODIES,
  cm as MESH_IMPORT_FORMATS,
  pd as MODEL_LIBRARY_MESH_CHECK_VERSION,
  $o as MODEL_LIBRARY_MESH_MAX_BYTES,
  dr as MODEL_LIBRARY_MESH_MAX_TRIANGLES,
  sp as PRINTABILITY_CHECK_VERSION,
  wd as RENDER_VIEWS,
  _m as SLICER_ROLE_INFILL,
  Pm as SLICER_ROLE_INNER_WALL,
  Rm as SLICER_ROLE_OUTER_WALL,
  Lm as SLICER_ROLE_SKIN,
  Fm as SLICER_ROLE_SKIRT,
  ip as TriangleBvh,
  Bm as assemblyCutJogs,
  zm as blobSource,
  Ip as bookletPdf,
  yp as checkManufacturing,
  vp as checkMechanism,
  Au as checkMeshTopology,
  ap as checkMinWall,
  yd as checkModelLibrarySTL,
  cp as checkPrintability,
  sm as compareModelChange,
  Dp as composePlacements,
  Um as createGeometryKernel,
  im as describeLoss,
  am as describePieces,
  ya as encodePNG,
  Jm as entriesLdrawLibrary,
  Hh as export3MF,
  Qh as exportAttributed3MF,
  em as exportAttributedSTL,
  $m as exportDocumentLdraw,
  _h as exportLdrawPart,
  Gd as exportMJCF,
  dm as exportMJCFArchive,
  dp as exportMeshIssues,
  jd as exportOBJ,
  um as exportOBJArchive,
  Qd as exportSDF,
  hm as exportSDFArchive,
  md as exportSTL,
  Jd as exportURDF,
  fm as exportURDFArchive,
  Vm as firstMaterial,
  hp as formatExportMeshIssues,
  vm as formatKicadReport,
  Mm as formatLdrawExport,
  xm as formatLdrawReport,
  gm as formatLylReport,
  qm as getBundledFontData,
  Rd as import3MF,
  Lc as importMeshFile,
  Id as importOBJ,
  Dd as importPLY,
  Dc as importSTL,
  rm as insertKcadCatalogModel,
  tm as insertModelLibrarySTL,
  nm as insertModelLibrarySource,
  Bs as inspectBodies,
  wp as inspectSurfaceBlends,
  Np as invertPlacement,
  Km as isFreecadFileName,
  Tp as isIdentityPlacement,
  bd as kcadCatalogFragment,
  km as kicadImport,
  Th as ldrawFileName,
  wm as ldrawImport,
  Ym as ldrawLibraryPath,
  Ih as ldrawPartName,
  pm as lylImport,
  zs as massProperties,
  $p as materialMeasures,
  Ap as measureDesign,
  lm as meshFileFragment,
  vd as meshPieces,
  Gm as normalizeFdmSettings,
  Wm as openLdrawMirror,
  Xm as openZipLdrawLibrary,
  Nc as orientShells,
  bm as packLdrawModel,
  Zm as packedColor,
  Cd as parseMTL,
  _p as planFreecadImport,
  Hm as probeSections,
  jp as rasterize,
  Qm as readBrepTopology,
  ep as readFreecadDocument,
  ph as readLylMesh,
  rh as readLylProject,
  om as renderBodies,
  up as repairMesh,
  Pp as rotateVector,
  po as scriptParts,
  tp as sectionFrame,
  Rp as sketchIslands,
  Lp as sketchLoops,
  np as sliceBodiesForFdm,
  mp as symmetricEigen
};
