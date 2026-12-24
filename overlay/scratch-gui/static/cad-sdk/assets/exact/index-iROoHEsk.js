var _f = Object.defineProperty;
var Cf = (e, t, n) => t in e ? _f(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Xe = (e, t, n) => Cf(e, typeof t != "symbol" ? t + "" : t, n);
import { B as fo, t as $, C as Cr, E as xi, F as Lt, G as Wn, H as Ts, J as vn, K as Of, L as Ff, O as Nn, P as Ls, Q as Mi, R as Qi, T as mr, U as fs, V as ko, W as qn, X as Or, Y as Fc, Z as Df, _ as Dc, $ as vi, a0 as Rf, a1 as ea, a2 as zf, a3 as Lf, a4 as $i, a5 as Rc, a6 as zc, a7 as Lc, a8 as Fr, a9 as Ut, aa as Bf, ab as Yo, ac as Bc, ad as Uf, ae as Uc, af as Bs, ag as ss, ah as sr, ai as Us, aj as Dr, ak as Gf, al as jf, am as Vf, an as Xf, ao as Ei, u as Kt, ap as Hf, aq as Pn, ar as Kf, as as zo, at as Gs, au as Si, av as Wf, aw as Yf, ax as qf, ay as Zf, az as Jf, aA as Gc, aB as ta, aC as Ze, aD as na, aE as Qf, aF as eu, aG as tu, aH as nu, aI as ou, aJ as su, aK as Rr, aL as ru, aM as iu, aN as au, aO as gr, A as cu, aP as lu, aQ as fu, aR as uu, aS as Ti, aT as ge, aU as Ai, aV as hu, aW as du, aX as rr, aY as oa, aZ as jc, a_ as sa, a$ as pu, b0 as mu, b1 as ra, b2 as Bn, b3 as us, b4 as ia, b5 as gu, b6 as bu, b7 as yu, f as wu } from "../geometry.worker-y2DjmBj9.js";
const xu = 1, br = 1e-6, hs = (e) => [...e.matchAll(/'((?:[^']|'')*)'/g)].map((t) => t[1].replace(/''/g, "'"));
function Mu(e) {
  const t = /HEADER\s*;([\s\S]*?)ENDSEC\s*;/i.exec(e.slice(0, 65536))?.[1] ?? "", n = (l) => new RegExp(`${l}\\s*\\(([\\s\\S]*?)\\)\\s*;`, "i").exec(t)?.[1], o = n("FILE_DESCRIPTION"), s = n("FILE_NAME"), r = n("FILE_SCHEMA"), i = s ? hs(s) : [], a = o ? hs(o) : [], c = (l, h) => h && h.trim() ? { [l]: h.trim().slice(0, 200) } : {}, f = s ? [...s.matchAll(/\(([^()]*)\)/g)].map((l) => l[0]) : [], u = s ? hs(s.replace(/\([^()]*\)/g, "")) : [];
  return {
    schema: r ? hs(r).map((l) => l.trim()).filter(Boolean) : [],
    ...c("description", a[0]),
    ...c("name", i[0]),
    ...c("timestamp", i[1]),
    ...f.length >= 2 ? { ...c("preprocessor", u[2]), ...c("originatingSystem", u[3]) } : {}
  };
}
const Oo = (e, t) => e.map((n, o) => n - t[o]), ds = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], aa = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function vu(e, t) {
  const n = (s) => [t.positions[3 * s], t.positions[3 * s + 1], t.positions[3 * s + 2]];
  let o = 1 / 0;
  for (let s = 0; s < t.indices.length; s += 3) {
    const r = [n(t.indices[s]), n(t.indices[s + 1]), n(t.indices[s + 2])], i = aa(Oo(r[1], r[0]), Oo(r[2], r[0])), a = Math.hypot(...i);
    if (a < 1e-18)
      continue;
    let c = !0;
    for (let f = 0; f < 3; f++) {
      const u = r[f], l = Oo(r[(f + 1) % 3], u), h = Oo([...e], u);
      ds(aa(l, h), i) < 0 && (c = !1);
      const d = Math.max(0, Math.min(1, ds(h, l) / (ds(l, l) || 1)));
      o = Math.min(o, Math.hypot(...h.map((p, m) => p - d * l[m])));
    }
    c && (o = Math.min(o, Math.abs(ds(Oo([...e], r[0]), i)) / a));
  }
  return o;
}
const _t = (e) => {
  const t = Number(e);
  return Number.isFinite(t) ? t : NaN;
};
function $u(e, t = { maxLoops: 16, maxPoints: 256 }) {
  const n = fo(e.properties.get("Geometry")?.element, "GeometryList");
  if (!n)
    return { problem: $("the sketch has no geometry") };
  const o = [], s = [], r = /* @__PURE__ */ new Set();
  for (const l of Cr(n, "Geometry")) {
    const h = l.attributes.type ?? "";
    if (!(fo(l, "Construction")?.attributes.value === "1" || /1.$/.test(Cr(fo(l, "GeoExtensions"), "GeoExtension").find((p) => p.attributes.type === "Sketcher::SketchGeometryExtension")?.attributes.geometryModeFlags ?? "") || h === "Part::GeomPoint"))
      if (h === "Part::GeomLineSegment") {
        const p = fo(l, "LineSegment");
        if (!p) {
          r.add(h);
          continue;
        }
        const m = [_t(p.attributes.StartX), _t(p.attributes.StartY)], b = [_t(p.attributes.EndX), _t(p.attributes.EndY)];
        if ([...m, ...b].some(Number.isNaN))
          return { problem: $("a line of the sketch has no valid ends") };
        if (Math.hypot(b[0] - m[0], b[1] - m[1]) < 1e-9)
          continue;
        o.push({ a: m, b, bulge: 0 });
      } else if (h === "Part::GeomArcOfCircle" || h === "Part::GeomCircle") {
        const p = fo(l, h === "Part::GeomCircle" ? "Circle" : "ArcOfCircle");
        if (!p) {
          r.add(h);
          continue;
        }
        const m = [_t(p.attributes.CenterX), _t(p.attributes.CenterY)], b = _t(p.attributes.Radius), g = _t(p.attributes.NormalZ), x = _t(p.attributes.AngleXU) || 0;
        if (m.some(Number.isNaN) || !(b > 0))
          return { problem: $("an arc of the sketch has no valid centre or radius") };
        if (Math.abs(_t(p.attributes.NormalX) || 0) > 1e-9 || Math.abs(_t(p.attributes.NormalY) || 0) > 1e-9 || !(Math.abs(g) > 0.999999))
          return { problem: $("an arc of the sketch does not lie in the sketch plane") };
        if (h === "Part::GeomCircle") {
          s.push({ kind: "circle", center: m, radius: b });
          continue;
        }
        const y = g > 0 ? 1 : -1, M = _t(p.attributes.StartAngle), v = _t(p.attributes.EndAngle);
        if (Number.isNaN(M) || Number.isNaN(v))
          return { problem: $("an arc of the sketch has no valid angles") };
        let A = v - M;
        for (; A <= 0; )
          A += 2 * Math.PI;
        for (; A > 2 * Math.PI; )
          A -= 2 * Math.PI;
        const S = (w) => {
          const T = x + y * w;
          return [m[0] + b * Math.cos(T), m[1] + b * Math.sin(T)];
        };
        o.push({ a: S(M), b: S(M + A), bulge: y * Math.tan(A / 4) });
      } else
        r.add(h.replace(/^Part::Geom/, ""));
  }
  if (r.size)
    return { problem: $`the sketch has geometry CrispCAD does not replay (${[...r].join(", ")})` };
  const a = 1e-6 * Math.max(1, ...o.flatMap((l) => [...l.a, ...l.b].map(Math.abs))), c = [...s], f = new Array(o.length).fill(!1), u = (l, h) => Math.hypot(l[0] - h[0], l[1] - h[1]) <= a;
  for (let l = 0; l < o.length; l++) {
    if (f[l])
      continue;
    f[l] = !0;
    const h = [o[l].a], d = [o[l].bulge];
    let p = o[l].b;
    for (let m = 0; !u(p, h[0]); m++) {
      if (m > o.length)
        return { problem: $("the sketch outline does not close") };
      const b = [];
      for (let y = 0; y < o.length; y++)
        !f[y] && (u(o[y].a, p) || u(o[y].b, p)) && b.push(y);
      if (b.length !== 1)
        return { problem: b.length ? $("the sketch outline branches (more than two sides meet at a point)") : $("the sketch outline does not close") };
      const g = b[0], x = o[g];
      f[g] = !0, u(x.a, p) ? (h.push(x.a), d.push(x.bulge), p = x.b) : (h.push(x.b), d.push(x.bulge ? -x.bulge : 0), p = x.a);
    }
    if (h.length < 2 || h.length === 2 && d.every((m) => m === 0))
      return { problem: $("the sketch outline does not enclose an area") };
    if (h.length > t.maxPoints)
      return { problem: $`a sketch outline has more than ${t.maxPoints} corners` };
    c.push({ kind: "outline", points: h, bulges: d });
  }
  for (const l of c)
    if (l.kind === "outline") {
      for (let h = 0; h < l.points.length; h++)
        for (let d = h + 1; d < l.points.length; d++)
          if (u(l.points[h], l.points[d]))
            return { problem: $("the sketch outline touches itself") };
    }
  return c.length ? c.length > t.maxLoops ? { problem: $`the sketch has more than ${t.maxLoops} closed outlines` } : { loops: c } : { problem: $("the sketch has no closed outline") };
}
function Eu(e) {
  if (e.kind === "circle")
    return Array.from({ length: 48 }, (n, o) => [e.center[0] + e.radius * Math.cos(o * Math.PI / 24), e.center[1] + e.radius * Math.sin(o * Math.PI / 24)]);
  const t = [];
  return e.points.forEach((n, o) => {
    t.push(n);
    const s = e.points[(o + 1) % e.points.length], r = e.bulges[o];
    r && t.push([(n[0] + s[0] + (s[1] - n[1]) * r) / 2, (n[1] + s[1] - (s[0] - n[0]) * r) / 2]);
  }), t;
}
const Su = ([e, t], n) => {
  let o = !1;
  for (let s = 0, r = n.length - 1; s < n.length; r = s++) {
    const [i, a] = n[s], [c, f] = n[r];
    a > t != f > t && e < i + (t - a) * (c - i) / (f - a) && (o = !o);
  }
  return o;
}, Tu = (e) => Math.abs(e.reduce((t, [n, o], s) => {
  const [r, i] = e[(s + 1) % e.length];
  return t + n * i - r * o;
}, 0) / 2);
function Au(e) {
  const t = e.map(Eu), n = t.map(Tu), o = (a) => e[a].kind === "circle" ? [e[a].center[0] + e[a].radius, e[a].center[1]] : t[a][0], s = e.map((a, c) => e.map((f, u) => u).filter((f) => f !== c && n[f] > n[c] && Su(o(c), t[f]))), r = s.map((a) => a.length), i = /* @__PURE__ */ new Map();
  return e.forEach((a, c) => {
    r[c] % 2 === 0 && i.set(c, [a]);
  }), e.forEach((a, c) => {
    if (r[c] % 2 === 0)
      return;
    const f = s[c].filter((u) => r[u] === r[c] - 1).sort((u, l) => n[u] - n[l])[0];
    i.get(f)?.push(a);
  }), [...i.values()];
}
const Iu = /^(App::(Origin|Line|Plane|Point)|Part::Datum|PartDesign::(Plane|Line|Point|CoordinateSystem|ShapeBinder|SubShapeBinder))/, As = /* @__PURE__ */ new Set(["App::Part", "App::DocumentObjectGroup", "App::DocumentObjectGroupPython"]), ku = /* @__PURE__ */ new Set(["mm", "cm", "m", "in", "deg", "rad"]), zr = (e, t) => [
  e[3] * t[0] + e[0] * t[3] + e[1] * t[2] - e[2] * t[1],
  e[3] * t[1] - e[0] * t[2] + e[1] * t[3] + e[2] * t[0],
  e[3] * t[2] + e[0] * t[1] - e[1] * t[0] + e[2] * t[3],
  e[3] * t[3] - e[0] * t[0] - e[1] * t[1] - e[2] * t[2]
], Ii = (e, t) => {
  const n = zr(zr(e, [t[0], t[1], t[2], 0]), [-e[0], -e[1], -e[2], e[3]]);
  return [n[0], n[1], n[2]];
};
function Yt(e, t) {
  const n = Ii(e.rotation, t.position);
  return { position: [n[0] + e.position[0], n[1] + e.position[1], n[2] + e.position[2]], rotation: zr(e.rotation, t.rotation) };
}
function Nu(e) {
  const t = [-e.rotation[0], -e.rotation[1], -e.rotation[2], e.rotation[3]];
  return { position: Ii(t, [-e.position[0], -e.position[1], -e.position[2]]), rotation: t };
}
const Q0 = (e) => e.position.every((t) => Math.abs(t) < 1e-12) && Math.abs(Math.abs(e.rotation[3]) - 1) < 1e-12;
function Pu(e, t) {
  let n = e.replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z]+/, "").slice(0, 36) || "p";
  (ku.has(n) || ["constructor", "prototype"].includes(n)) && (n = `${n}_`);
  let o = n;
  for (let s = 2; t.has(o); s++)
    o = `${n.slice(0, 34)}_${s}`;
  return t.add(o), o;
}
const _u = { "": { unit: "scalar", factor: 1 }, mm: { unit: "mm", factor: 1 }, cm: { unit: "mm", factor: 10 }, m: { unit: "mm", factor: 1e3 }, in: { unit: "mm", factor: 25.4 }, '"': { unit: "mm", factor: 25.4 }, ft: { unit: "mm", factor: 304.8 }, "°": { unit: "deg", factor: 1 }, deg: { unit: "deg", factor: 1 }, rad: { unit: "deg", factor: 180 / Math.PI } };
function Cu(e) {
  const t = /^=?\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*(mm|cm|m|in|"|ft|°|deg|rad)?\s*$/.exec(e.trim());
  if (!t)
    return;
  const n = _u[t[2] ?? ""];
  return { value: Number(t[1]) * n.factor, unit: n.unit };
}
function Ou(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = [], s = /* @__PURE__ */ new Set(), r = (i, a, c, f) => {
    const u = Pu(a, s);
    t.push({ name: u, source: `${i.label}.${a}`, value: c, unit: f });
    for (const l of /* @__PURE__ */ new Set([i.name, i.label]))
      for (const h of [`${l}.${a}`, `<<${l}>>.${a}`])
        n.set(h, u);
  };
  for (const i of e.objects)
    if (i.type === "Spreadsheet::Sheet") {
      const a = fo(i.properties.get("cells")?.element, "Cells"), c = [];
      for (const f of Cr(a, "Cell")) {
        const u = f.attributes.alias, l = f.attributes.content ?? "", h = f.attributes.address ?? "";
        if (!u)
          continue;
        const d = i.properties.get(u) ?? i.properties.get(h);
        let p = vn(d), m = /Length|Distance/.test(d?.type ?? "") ? "mm" : /Angle/.test(d?.type ?? "") ? "deg" : "scalar";
        const b = Cu(l);
        if (p === void 0 && b ? (p = b.value, m = b.unit) : b && m === "scalar" && (m = b.unit), p === void 0) {
          c.push(u);
          continue;
        }
        r(i, u, p, m);
      }
      c.length && o.push($`${i.label}: ${c.length} aliased cells hold no number and were not made parameters (${c.slice(0, 6).join(", ")}).`);
    } else if (i.type === "App::VarSet")
      for (const a of i.properties.values()) {
        if (["Label", "Label2", "ExpressionEngine", "Visibility"].includes(a.name) || !/Float|Length|Distance|Angle|Integer|Quantity|Percent/.test(a.type))
          continue;
        const c = vn(a);
        c !== void 0 && r(i, a.name, c, /Length|Distance/.test(a.type) ? "mm" : /Angle/.test(a.type) ? "deg" : "scalar");
      }
  return { params: t, refs: n, notes: o };
}
function Vc(e, t, n) {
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
function yr(e, t, n, o) {
  const s = vn(e.properties.get(t)) ?? 0, r = Mi(e).get(t);
  if (r === void 0)
    return { value: s };
  const i = Vc(r, n);
  return i ? { value: s, expression: i } : { value: s, unbound: r };
}
function Fu(e, t, n) {
  const o = Ts(t.properties.get("Shape")), s = t.type, r = Ts(t.properties.get("AddSubShape")), i = /^PartDesign::(Pocket|Groove|Hole|Subtractive)/.test(s) ? "subtract" : /^PartDesign::(Pad|Revolution|Additive|Loft|Pipe|Helix)/.test(s) ? "union" : void 0, a = r && i ? { tool: { shape: r, operation: i } } : {};
  if (s === "PartDesign::Pad" || s === "PartDesign::Pocket") {
    const c = Qi(t.properties.get("Profile")), f = c ? e.byName.get(c.object) : void 0, u = Wn(f?.properties.get("Placement")) ?? Lt;
    let l;
    const h = f ? f.type !== "Sketcher::SketchObject" ? { problem: $`its profile is a ${f.type}, not a sketch` } : c.subs.some((S) => S) ? { problem: $("it uses only some faces of its sketch") } : $u(f) : { problem: $("its profile is missing") };
    Math.abs(vn(t.properties.get("TaperAngle")) ?? 0) > 1e-9 || Math.abs(vn(t.properties.get("TaperAngle2")) ?? 0) > 1e-9 ? l = $("it is tapered") : Nn(t.properties.get("UseCustomVector")) ? l = $("it runs along a custom direction") : Math.abs(vn(t.properties.get("Offset")) ?? 0) > 1e-9 && (l = $("it has an offset"));
    const d = mr(t.properties.get("SideType")) ?? "0", p = /two/i.test(d) || d === "1", m = /symm/i.test(d) || d === "2", b = p ? "TwoLengths" : mr(t.properties.get("Type")) ?? "0", g = f ? [...fs(f.properties.get("AttachmentSupport")), ...fs(f.properties.get("Support"))] : [], x = [...new Set(g.map((S) => S.object))];
    let y = x.length === 1 ? x[0] : void 0, M, v;
    const A = (S) => {
      const w = Mi(S);
      for (const [T, E] of [["AttachmentOffset.Base.z", "AttachmentOffset"], ["Placement.Base.z", "Placement"]]) {
        const N = w.get(T);
        if (N === void 0)
          continue;
        const C = Wn(S.properties.get(E))?.position[2] ?? 0, D = Vc(N, n);
        return D ? { value: C, expression: D } : { value: C, unbound: N };
      }
    };
    if (f && (v = A(f)), y) {
      const S = e.byName.get(y);
      if (S?.type === "PartDesign::Plane") {
        M = S.label, v || (v = A(S));
        const w = [...new Set([...fs(S.properties.get("AttachmentSupport")), ...fs(S.properties.get("Support"))].map((T) => T.object))];
        y = w.length === 1 ? w[0] : void 0;
      } else if (S && !/^App::(Origin|Plane|Line|Point)$/.test(S.type)) {
        const w = g.find((T) => T.object === y && T.sub)?.sub;
        M = w ? `${S.label} (${w})` : S.label;
      }
    }
    return {
      kind: s === "PartDesign::Pad" ? "pad" : "pocket",
      object: t,
      shape: o,
      sketch: f,
      loops: h,
      plane: u,
      type: b,
      length: yr(t, "Length", n),
      length2: yr(t, "Length2", n),
      midplane: m || !!Nn(t.properties.get("Midplane")),
      reversed: !!Nn(t.properties.get("Reversed")),
      ...y ? { attachedTo: y } : {},
      ...M ? { attachedLabel: M } : {},
      ...v ? { planeOffset: v } : {},
      ...l ? { problem: l } : {},
      ...a
    };
  }
  if (s === "PartDesign::Fillet" || s === "PartDesign::Chamfer") {
    const c = Qi(t.properties.get("Base")), f = !!Nn(t.properties.get("UseAllEdges")), u = s === "PartDesign::Chamfer" ? mr(t.properties.get("ChamferType")) : void 0, l = c ? Ts(e.byName.get(c.object)?.properties.get("Shape")) : void 0;
    return {
      kind: s === "PartDesign::Fillet" ? "fillet" : "chamfer",
      object: t,
      shape: o,
      base: c?.object,
      ...l ? { baseShape: l } : {},
      edges: c?.subs.filter((h) => h) ?? [],
      allEdges: f,
      size: yr(t, s === "PartDesign::Fillet" ? "Radius" : "Size", n),
      ...u !== void 0 ? { chamferType: u } : {}
    };
  }
  return { kind: "other", object: t, shape: o, ...a };
}
function Du(e, t, n, o) {
  const s = e.byName.get(Ls(t.properties.get("Tip")) ?? "");
  if (!s)
    return;
  const r = [];
  for (let c = s; c; ) {
    if (r.includes(c) || r.length > 1e4)
      return;
    r.unshift(c);
    const f = Ls(c.properties.get("BaseFeature"));
    if (c = f ? e.byName.get(f) : void 0, c && !xi(t.properties.get("Group")).includes(c.name)) {
      r.unshift(c);
      break;
    }
  }
  const i = r.filter((c) => !Nn(c.properties.get("Suppressed"))).map((c) => Fu(e, c, n)), a = r.filter((c) => Nn(c.properties.get("Suppressed")));
  return a.length && o.push($`${t.label}: ${a.length} suppressed features are left out, as in FreeCAD (${a.map((c) => c.label).slice(0, 6).join(", ")}).`), i;
}
function Xc(e, t, n = 0) {
  const o = (c) => vn(e.properties.get(c)), s = Wn(e.properties.get("Placement")) ?? Lt, r = [...Mi(e).values()], i = (c, f) => {
    const u = o(c);
    return u === void 0 || Math.abs(u - f) < 1e-9;
  };
  if (e.type === "Part::Box") {
    const c = o("Length"), f = o("Width"), u = o("Height");
    if (c && f && u && c > 0 && f > 0 && u > 0)
      return { kind: "box", size: [c, f, u], placement: s, unbound: r };
  }
  if (e.type === "Part::Cylinder" && i("Angle", 360)) {
    const c = o("Radius"), f = o("Height");
    if (c && f && c > 0 && f > 0)
      return { kind: "cylinder", radius: c, height: f, placement: s, unbound: r };
  }
  if (e.type === "Part::Sphere" && i("Angle1", -90) && i("Angle2", 90) && i("Angle3", 360)) {
    const c = o("Radius");
    if (c && c > 0)
      return { kind: "sphere", radius: c, placement: s, unbound: r };
  }
  const a = e.type === "Part::Cut" ? "subtract" : e.type === "Part::Fuse" || e.type === "Part::MultiFuse" ? "union" : e.type === "Part::Common" || e.type === "Part::MultiCommon" ? "intersect" : void 0;
  if (a && t && n < 8) {
    const f = (e.properties.has("Shapes") ? xi(e.properties.get("Shapes")) : [Ls(e.properties.get("Base")), Ls(e.properties.get("Tool"))].filter((l) => !!l)).map((l) => t.byName.get(l));
    if (f.length < 2 || f.some((l) => !l))
      return;
    const u = f.map((l) => Xc(l, t, n + 1));
    return u.some((l) => !l) ? void 0 : { kind: "boolean", operation: a, operands: u, labels: f.map((l) => l.label), placement: s, unbound: r };
  }
}
function Ru(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.objects)
    if (!(As.has(n.type) || n.type === "PartDesign::Body" || n.type.startsWith("App::Link")))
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
function zu(e) {
  const t = [], n = [], o = [], s = [], { params: r, refs: i, notes: a } = Ou(e);
  t.push(...a);
  const c = /* @__PURE__ */ new Map();
  for (const m of e.objects)
    if (As.has(m.type) || m.type === "PartDesign::Body")
      for (const b of xi(m.properties.get("Group")))
        c.has(b) || c.set(b, m);
  const f = (m) => {
    const b = [];
    for (let g = c.get(m.name); g && b.length < 64 && !b.includes(g); g = c.get(g.name))
      b.unshift(g);
    return b;
  }, u = Ru(e);
  let l = 0, h = 0;
  const d = /* @__PURE__ */ new Set(), p = (m) => e.views.get(m.name)?.visible ?? Nn(m.properties.get("Visibility"));
  for (const m of e.objects) {
    const b = m.type, g = f(m), x = g.some((N) => N.type === "PartDesign::Body");
    if (Iu.test(b) || x || As.has(b)) {
      As.has(b) || l++;
      continue;
    }
    if (b === "Spreadsheet::Sheet" || b === "App::VarSet" || b === "App::TextDocument" || b === "App::MaterialObjectPython" || b.startsWith("TechDraw::"))
      continue;
    if (b === "Sketcher::SketchObject") {
      u.has(m.name) || n.push({ label: m.label, type: b, reason: $("a sketch on its own (no solid)") });
      continue;
    }
    if (b === "App::Link") {
      let N = Lt;
      for (const O of g)
        O.type === "App::Part" && (N = Yt(N, Wn(O.properties.get("Placement")) ?? Lt));
      const D = ((O) => {
        let I = O, k = Lt, _ = !1;
        const P = /* @__PURE__ */ new Set();
        for (let F = 0; F < 8; F++) {
          if (P.has(I.name))
            return $("the link refers to itself");
          if (P.add(I.name), (vn(I.properties.get("ElementCount")) ?? 0) > 0)
            return $("link arrays are not imported yet");
          const R = vn(I.properties.get("Scale")), B = Of(I.properties.get("ScaleVector"));
          if (R !== void 0 && Math.abs(R - 1) > 1e-9 || B && B.some((ne) => Math.abs(ne - 1) > 1e-9))
            return $("scaled links are not imported yet");
          const X = Ff(I.properties.get("LinkedObject"));
          if (X?.file)
            return $("links to objects in other files are not imported");
          if (!X?.object)
            return $("its linked object is missing");
          if (X.sub)
            return $("links to sub-elements are not imported yet");
          const j = e.byName.get(X.object);
          if (!j)
            return $("its linked object is missing");
          const V = Wn(I.properties.get("Placement")) ?? Lt, J = !!Nn(I.properties.get("LinkTransform"));
          if (k = F === 0 ? V : _ ? Yt(k, V) : k, _ = (F === 0 || _) && J, j.type !== "App::Link") {
            const ne = e.views.get(O.name);
            return { object: O, name: O.label, target: j.name, ...ne?.color ? { color: ne.color } : {}, placement: N, linkPlacement: k, linkTransform: _, hidden: p(O) === !1, groups: g.map((Q) => Q.label) };
          }
          I = j;
        }
        return $("the link chain is too deep");
      })(m);
      typeof D == "string" ? n.push({ label: m.label, type: b, reason: D }) : s.push(D);
      continue;
    }
    const y = Ts(m.properties.get("Shape")), M = b === "PartDesign::Body";
    if (!m.properties.has("Shape")) {
      b.startsWith("App::Link") ? n.push({ label: m.label, type: b, reason: $("links to other objects are not imported yet") }) : (h++, d.add(b));
      continue;
    }
    const v = p(m);
    if (!M && u.has(m.name) && v !== !0)
      continue;
    if (!y) {
      n.push({ label: m.label, type: b, reason: $("the file holds no shape for it (save it in FreeCAD after a recompute)") });
      continue;
    }
    let A = Lt;
    for (const N of g)
      N.type === "App::Part" && (A = Yt(A, Wn(N.properties.get("Placement")) ?? Lt));
    const S = e.views.get(m.name), w = M ? Du(e, m, i, t) : void 0, T = Xc(m, e), E = Wn(m.properties.get("Placement")) ?? Lt;
    o.push({
      object: m,
      name: m.label,
      ...S?.color ? { color: S.color } : {},
      ...S?.faceColorCount ? { faceColorCount: S.faceColorCount } : {},
      shape: y,
      placement: A,
      bodyPlacement: M ? E : Lt,
      ownPlacement: E,
      hidden: v === !1,
      ...w ? { steps: w } : {},
      groups: g.map((N) => N.label),
      ...T ? { primitive: T } : {}
    });
  }
  return h && t.push($`${h} objects without a shape (${[...d].slice(0, 8).join(", ")}) are not imported.`), { bodies: o, links: s, parameters: r, leftOut: n, construction: l, notes: t };
}
var L = class extends Error {
  constructor(t, n, o) {
    super(n, o);
    Xe(this, "code");
    this.name = "ExactKernelError", this.code = t;
  }
}, Hc = class {
  constructor(e) {
    this.id = e;
  }
}, Lu = class {
  constructor(e) {
    this.name = e;
  }
}, Bu = class {
  constructor(e, t) {
    this.type = e, this.value = t;
  }
}, Uu = /^(PRODUCT|PRODUCT_DEFINITION|PRODUCT_DEFINITION_FORMATION|PRODUCT_DEFINITION_FORMATION_WITH_SPECIFIED_SOURCE|PRODUCT_DEFINITION_SHAPE|SHAPE_DEFINITION_REPRESENTATION|NEXT_ASSEMBLY_USAGE_OCCURRENCE|ASSEMBLY_USAGE_OCCURRENCE|PRODUCT_DEFINITION_USAGE|CONTEXT_DEPENDENT_SHAPE_REPRESENTATION|SHAPE_REPRESENTATION_RELATIONSHIP|REPRESENTATION_RELATIONSHIP|CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP|MAPPED_ITEM|REPRESENTATION_MAP|MANIFOLD_SOLID_BREP|BREP_WITH_VOIDS|SHELL_BASED_SURFACE_MODEL|[A-Z_]*REPRESENTATION)$/, ca = ["SHAPE_REPRESENTATION_RELATIONSHIP", "REPRESENTATION_RELATIONSHIP", "CONSTRUCTIVE_GEOMETRY_REPRESENTATION_RELATIONSHIP"], Gu = /* @__PURE__ */ new Set(["MANIFOLD_SOLID_BREP", "BREP_WITH_VOIDS", "SHELL_BASED_SURFACE_MODEL"]), la = class {
  constructor(e) {
    Xe(this, "at", 0);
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
      return this.at += o[0].length, new Hc(Number(o[1]));
    }
    if (e === "'") return this.string();
    if (e === ".") {
      const o = this.text.indexOf(".", this.at + 1);
      if (o < 0) throw new SyntaxError("bad enumeration");
      const s = this.text.slice(this.at + 1, o);
      return this.at = o + 1, new Lu(s);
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
      return new Bu(t[0].toUpperCase(), o.length === 1 ? o[0] : o);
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
      return ju(e);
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
function ju(e) {
  return e.includes("\\") ? e.replace(/\\X2\\((?:[0-9A-Fa-f]{4})*)\\X0\\/g, (t, n) => String.fromCharCode(...(n.match(/.{4}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X4\\((?:[0-9A-Fa-f]{8})*)\\X0\\/g, (t, n) => String.fromCodePoint(...(n.match(/.{8}/g) ?? []).map((o) => parseInt(o, 16)))).replace(/\\X\\([0-9A-Fa-f]{2})/g, (t, n) => String.fromCharCode(parseInt(n, 16))).replace(/\\S\\(.)/g, (t, n) => String.fromCharCode(n.charCodeAt(0) + 128)).replace(/\\\\/g, "\\") : e;
}
function Vu(e) {
  const t = e.replace(/\/\*[\s\S]*?\*\//g, ""), n = t.search(/\bDATA\s*(\([^)]*\))?\s*;/);
  if (n < 0) throw new SyntaxError("no DATA section");
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let r = t.indexOf(";", n) + 1;
  const i = t.length;
  for (; r < i; ) {
    let a = r, c = !1;
    for (; a < i; a++) {
      const m = t.charCodeAt(a);
      if (m === 39) c = !c;
      else if (m === 59 && !c) break;
    }
    const f = t.slice(r, a).trim();
    if (r = a + 1, !f.startsWith("#")) {
      if (/^ENDSEC$/.test(f)) break;
      continue;
    }
    const u = /^#(\d+)\s*=\s*/.exec(f);
    if (!u) continue;
    const l = Number(u[1]), h = f.slice(u[0].length);
    if (h.startsWith("(")) {
      if (!/REPRESENTATION_RELATIONSHIP|REPRESENTATION\s*\(/.test(h)) continue;
      const m = new la(h);
      m.at = 1;
      const b = /* @__PURE__ */ new Map();
      for (; m.space(), !(h[m.at] === ")" || m.at >= h.length); ) {
        const g = /^[A-Za-z_][A-Za-z0-9_]*/.exec(h.slice(m.at, m.at + 200));
        if (!g) break;
        m.at += g[0].length, m.space(), b.set(g[0].toUpperCase(), m.list());
      }
      s.set(l, b);
      continue;
    }
    const d = /^[A-Za-z_][A-Za-z0-9_]*/.exec(h)?.[0].toUpperCase();
    if (!d || !Uu.test(d)) continue;
    const p = new la(h);
    p.at = d.length, p.space(), o.set(l, { type: d, args: p.list() });
  }
  return { simple: o, complex: s };
}
var Ke = (e) => e instanceof Hc ? e.id : void 0, so = (e) => typeof e == "string" && e.trim() ? e : void 0;
function Xu(e) {
  const { simple: t, complex: n } = Vu(e), o = (S) => S === void 0 ? void 0 : t.get(S), s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = (S, w) => {
    if (!Array.isArray(w)) return;
    const T = /* @__PURE__ */ new Set();
    for (const E of w) {
      const N = Ke(E);
      if (N === void 0) continue;
      T.add(N);
      const C = r.get(N);
      C ? C.push(S) : r.set(N, [S]);
    }
    s.set(S, T);
  };
  for (const [S, w] of t) w.type.endsWith("REPRESENTATION") && w.args.length >= 2 && i(S, w.args[1]);
  for (const [S, w] of n) for (const [T, E] of w) if (T.endsWith("REPRESENTATION") && E.length >= 2 && !s.has(S)) {
    const N = /* @__PURE__ */ new Set();
    for (const C of Array.isArray(E[1]) ? E[1] : []) {
      const D = Ke(C);
      D !== void 0 && N.add(D);
    }
    s.set(S, N);
  }
  const a = (S) => {
    const w = o(S);
    if (!w || !w.type.includes("PRODUCT_DEFINITION") || w.type.includes("SHAPE")) return null;
    const T = o(Ke(w.args[2])), E = o(Ke(T?.args[2]));
    return E ? so(E.args[1]) ?? so(E.args[0]) ?? null : null;
  }, c = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const [, S] of t) {
    if (S.type !== "SHAPE_DEFINITION_REPRESENTATION") continue;
    const w = o(Ke(S.args[0])), T = Ke(S.args[1]);
    if (!w || T === void 0) continue;
    const E = Ke(w.args[2]), N = o(E);
    if (!N || !N.type.includes("PRODUCT_DEFINITION") || N.type.includes("SHAPE")) continue;
    w.type === "PRODUCT_DEFINITION_SHAPE" && (c.set(E, T), u.set(T, E));
    const C = a(E);
    C && f.set(T, C);
  }
  for (let S = 0; S < 4; S++) {
    let w = !1;
    for (const [, T] of t) {
      if (!ca.includes(T.type) || T.args.length < 4) continue;
      const E = Ke(T.args[2]), N = Ke(T.args[3]);
      if (!(E === void 0 || N === void 0))
        for (const [C, D] of [[E, N], [N, E]]) !f.has(C) && f.has(D) && (f.set(C, f.get(D)), w = !0);
    }
    if (!w) break;
  }
  const l = /* @__PURE__ */ new Map();
  for (const [, S] of t) {
    if (S.type !== "CONTEXT_DEPENDENT_SHAPE_REPRESENTATION") continue;
    const w = Ke(S.args[0]), T = o(Ke(S.args[1])), E = o(Ke(T?.args[2]));
    w !== void 0 && E && (E.type.includes("ASSEMBLY_USAGE_OCCURRENCE") || E.type === "PRODUCT_DEFINITION_USAGE") && l.set(w, E);
  }
  const h = /* @__PURE__ */ new Map(), d = (S, w, T) => {
    const E = h.get(S);
    E ? E.push([w, T]) : h.set(S, [[w, T]]);
  };
  for (const [S, w] of n) {
    const T = w.get("REPRESENTATION_RELATIONSHIP"), E = w.get("REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION");
    if (!T || !E) continue;
    const N = Ke(T[2]), C = Ke(T[3]);
    if (N === void 0 || C === void 0) continue;
    const D = o(Ke(E[0]));
    if (D && D.type !== "ITEM_DEFINED_TRANSFORMATION") continue;
    let O = N, I = C;
    const k = l.get(S);
    if (k) {
      const P = Ke(k.args[3]), F = Ke(k.args[4]);
      (P !== void 0 && c.get(P) === N || F !== void 0 && c.get(F) === C) && ([O, I] = [C, N]);
    }
    const _ = k ? { product: a(Ke(k.args[4])) ?? f.get(O) ?? null, instance: so(k.args[1]) ?? so(k.args[0]) ?? null } : { product: f.get(O) ?? null, instance: null };
    d(O, I, _);
  }
  const p = new Set(c.values());
  for (const [S, w] of t)
    if (ca.includes(w.type) && w.args.length >= 4) {
      const T = Ke(w.args[2]), E = Ke(w.args[3]);
      if (T === void 0 || E === void 0) continue;
      p.has(T) && !p.has(E) ? d(E, T, null) : p.has(E) && !p.has(T) ? d(T, E, null) : d(E, T, null);
    } else if (w.type === "MAPPED_ITEM") {
      const T = o(Ke(w.args[1])), E = Ke(T?.args[1]);
      if (E === void 0) continue;
      for (const [N, C] of s) C.has(S) && d(E, N, { product: f.get(E) ?? null, instance: so(w.args[0]) ?? null });
    }
  const m = /* @__PURE__ */ new Map(), b = (S, w = 0) => {
    const T = m.get(S);
    if (T) return T;
    const E = h.get(S);
    if (w > 32 || !E) return [[{ product: f.get(S) ?? null, instance: null }]];
    const N = [];
    for (const [D, O] of E) for (const I of b(D, w + 1)) N.push([...I, O]);
    const C = N.length ? N : [[{ product: f.get(S) ?? null, instance: null }]];
    return m.set(S, C), C;
  }, g = /* @__PURE__ */ new Map(), x = (S, w = 0) => {
    if (!g.has(S)) {
      g.set(S, !1);
      let T = p.has(S);
      if (!T && w < 32) {
        for (const [E] of h.get(S) ?? []) if (x(E, w + 1)) {
          T = !0;
          break;
        }
      }
      g.set(S, T);
    }
    return g.get(S);
  }, y = [], M = [], v = [];
  let A = !1;
  for (const [S, w] of t) {
    if (!Gu.has(w.type)) continue;
    const T = r.get(S) ?? [], E = T.filter((k) => x(k)), N = E.length ? E : T;
    let C = "";
    for (const k of N) {
      const _ = f.get(k);
      if (_ !== void 0) {
        C = _;
        break;
      }
    }
    const D = so(w.args[0]) ?? (C || null), O = /* @__PURE__ */ new Set(), I = [];
    for (const k of N) for (const _ of b(k)) {
      const P = _.filter((R) => R !== null), F = JSON.stringify(P);
      O.has(F) || (O.add(F), I.push(P));
    }
    I.length || I.push([{ product: C || null, instance: null }]);
    for (const k of I)
      k.length > 1 && (A = !0), y.push(k), M.push(D), v.push(S);
  }
  return { bodies: y, names: M, solids: v, assembly: A };
}
var js = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
function Vs(e, t) {
  const n = new Array(12);
  for (let o = 0; o < 3; o++) for (let s = 0; s < 4; s++)
    n[o * 4 + s] = e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0);
  return n;
}
function Hu(e) {
  const [t, n, o, , s, r, i, , a, c, f] = e, u = t * (r * f - i * c) - n * (s * f - i * a) + o * (s * c - r * a);
  if (!Number.isFinite(u) || Math.abs(u) < 1e-300) throw new An("a location of the .brep file cannot be inverted");
  const l = [(r * f - i * c) / u, (o * c - n * f) / u, (n * i - o * r) / u, (i * a - s * f) / u, (t * f - o * a) / u, (o * s - t * i) / u, (s * c - r * a) / u, (n * a - t * c) / u, (t * r - n * s) / u], h = [e[3], e[7], e[11]];
  return [l[0], l[1], l[2], -(l[0] * h[0] + l[1] * h[1] + l[2] * h[2]), l[3], l[4], l[5], -(l[3] * h[0] + l[4] * h[1] + l[5] * h[2]), l[6], l[7], l[8], -(l[6] * h[0] + l[7] * h[1] + l[8] * h[2])];
}
function Ku(e, t) {
  const n = t < 0 ? Hu(e) : e;
  let o = js;
  for (let s = Math.abs(t); s > 0; s--) o = Vs(o, n);
  return o;
}
var fa = (e, t) => e.every((n, o) => Math.abs(n - js[o]) <= (o % 4 === 3 ? t : 1e-9)), An = class extends Error {
}, ua = 2e6, Wu = 1e3, Yu = /* @__PURE__ */ new Set(["Ve", "Ed", "Wi", "Fa", "Sh", "So", "CS", "Co"]), qu = /^[01]{7}$/, ha = /^([+\-ie])(\d+)$/;
function Zu(e, t) {
  const n = Number(/^Locations\s+(\d+)\s*$/.exec(e[t])[1]), o = [];
  let s = t + 1;
  for (; s < e.length && !/^Curve2ds\b/.test(e[s]); ) o.push(...e[s++].trim().split(/\s+/).filter(Boolean));
  const r = [js];
  let i = 0;
  const a = () => {
    if (i >= o.length) throw new An("the Locations section of the .brep file is cut short");
    return Number(o[i++]);
  };
  for (let c = 0; c < n; c++) {
    const f = a();
    if (f === 1) {
      const u = [];
      for (let l = 0; l < 12; l++) u.push(a());
      if (u.some((l) => !Number.isFinite(l))) throw new An(`location ${c + 1} of the .brep file is not a matrix of numbers`);
      r.push(u);
    } else if (f === 2) {
      let u = js;
      for (let l = a(); l !== 0; l = a()) {
        const h = a();
        if (!Number.isInteger(l) || l < 1 || l > c || !Number.isInteger(h) || Math.abs(h) > Wu) throw new An(`location ${c + 1} of the .brep file refers to a location that is not above it`);
        u = Vs(Ku(r[l], h), u);
      }
      r.push(u);
    } else throw new An(`location ${c + 1} of the .brep file is of an unknown kind (${f})`);
  }
  if (i !== o.length) throw new An("the Locations section of the .brep file holds more than it lists");
  return { matrices: r, end: s };
}
var da = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17);
function pa(e) {
  const t = e.split(/\r?\n/), n = t.findIndex((I) => /^Locations\s+\d+\s*$/.test(I)), o = t.findIndex((I) => /^TShapes\s+\d+\s*$/.test(I));
  if (n < 0 || o < 0 || o < n) return e;
  const s = Number(/CASCADE Topology V(\d+)/.exec(e)?.[1] ?? 1), { matrices: r, end: i } = Zu(t, n);
  if (r.length === 1) return e;
  const a = Number(/^TShapes\s+(\d+)/.exec(t[o])[1]), c = [];
  let f = o + 1;
  const u = (I) => {
    throw new An(`the shapes section of the .brep file ${I}`);
  };
  for (; c.length < a; ) {
    for (; f < t.length && !t[f].trim(); ) f++;
    const I = t[f]?.trim();
    (!I || !Yu.has(I)) && u(`has "${I ?? "end of file"}" where shape ${c.length + 1} of ${a} should begin`), f++;
    const k = [];
    for (; f < t.length && !qu.test(t[f].trim()); ) k.push(t[f++]);
    f >= t.length && u(`is cut short in shape ${c.length + 1}`);
    const _ = t[f++].trim(), P = [];
    for (; ; ) {
      f >= t.length && u(`is cut short in shape ${c.length + 1}`);
      const F = t[f++].trim().split(/\s+/).filter(Boolean);
      let R = !1;
      for (let B = 0; B < F.length; B++) {
        if (F[B] === "*") {
          R = !0, B !== F.length - 1 && u(`has text after the end of shape ${c.length + 1}`);
          break;
        }
        const X = ha.exec(F[B]), j = Number(F[B + 1]);
        (!X || !Number.isInteger(j) || j < 0 || j >= r.length) && u(`has a malformed sub-shape in shape ${c.length + 1}`);
        const V = Number(X[2]);
        (V < 1 || V > a) && u(`refers to shape ${V} of ${a}`), P.push({ orientation: X[1], shape: V, location: j }), B++;
      }
      if (R) break;
    }
    c.push({ kind: I, data: k, flags: _, uses: P });
  }
  let l = t.length - 1;
  for (; l >= f && !t[l].trim(); ) l--;
  const h = (t[l] ?? "").trim().split(/\s+/), d = ha.exec(h[0] ?? ""), p = Number(h[1]);
  if (l < f || h.length !== 2 || !d || !Number.isInteger(p) || p < 0 || p >= r.length) return e;
  const m = Number(d[2]);
  if (m < 1 || m > a || !p && c.every((I) => I.uses.every((k) => !k.location))) return e;
  const b = (I) => a - I, g = 1e-9 * Math.max(1, ...r.map((I) => Math.max(Math.abs(I[3]), Math.abs(I[7]), Math.abs(I[11])))), x = (I, k) => I.every((_, P) => Math.abs(_ - k[P]) <= (P % 4 === 3 ? g : 1e-9)), y = [], M = (I) => {
    if (fa(I, g)) return 0;
    for (let _ = 1; _ < r.length; _++) if (x(r[_], I)) return _;
    const k = y.findIndex((_) => x(_, I));
    return k >= 0 ? r.length + k : (y.push(I), r.length + y.length - 1);
  }, v = (I, k) => {
    const _ = Number(k);
    return (!Number.isInteger(_) || _ < 0 || _ >= r.length) && u(`names location ${k}, which is not listed`), String(M(Vs(I, r[_])));
  };
  function A(I, k) {
    const _ = [], P = I.data;
    if (I.kind === "Ve") {
      let F = 0;
      for (; F < P.length && !P[F].trim(); ) _.push(P[F++]);
      _.push(P[F++]);
      const R = P[F++].trim().split(/\s+/).map(Number);
      for ((R.length !== 3 || R.some((B) => !Number.isFinite(B))) && u("has a vertex without a point"), _.push([0, 1, 2].map((B) => da(k[B * 4] * R[0] + k[B * 4 + 1] * R[1] + k[B * 4 + 2] * R[2] + k[B * 4 + 3])).join(" ")); F < P.length; F++) {
        const B = P[F].trim().split(/\s+/).filter(Boolean);
        B.length >= 4 && !(B.length === 2 && B[0] === "0") ? (B[B.length - 1] = v(k, B[B.length - 1]), _.push(B.join(" "))) : _.push(P[F]);
      }
      return _;
    }
    if (I.kind === "Ed") {
      let F = 0;
      for (; F < P.length && !P[F].trim(); ) _.push(P[F++]);
      for (_.push(P[F++]); F < P.length; F++) {
        const R = P[F].trim().split(/\s+/).filter(Boolean), B = R[0];
        if (R.length === 1 && B === "0") {
          _.push(P[F]);
          continue;
        }
        if (!R.length) {
          _.push(P[F]);
          continue;
        }
        if (!(B === "5" || B === "6" || B === "7")) {
          if (B === "1" || B === "2" || B === "3") {
            R[R.length - 3] = v(k, R[R.length - 3]), _.push(R.join(" ")), (B === "2" || B === "3") && s >= 2 && F + 1 < P.length && P[F + 1].trim().split(/\s+/).length === 4 && _.push(P[++F]);
            continue;
          }
          if (B === "4") {
            R[R.length - 1] = v(k, R[R.length - 1]), R[R.length - 3] = v(k, R[R.length - 3]), _.push(R.join(" "));
            continue;
          }
          u(`has an edge representation of an unknown kind (${B})`);
        }
      }
      return _;
    }
    if (I.kind === "Fa") {
      let F = 0;
      for (; F < P.length && !P[F].trim(); ) _.push(P[F++]);
      const R = P[F++].trim().split(/\s+/);
      for (R.length !== 4 && u("has a face without its surface"), R[3] = v(k, R[3]), _.push(R.join(" ")); F < P.length; F++) /^\s*2\s+\d+\s*$/.test(P[F]) || _.push(P[F]);
      return _;
    }
    return P;
  }
  const S = [], w = c.map(() => []);
  let T = 0;
  const E = (I, k) => {
    const _ = w[I].find((B) => x(B.place, k));
    if (_) return _.index;
    ++T > ua && u(`uses its shapes at more than ${ua} places`);
    const P = c[I], F = P.uses.map((B) => (b(B.shape) >= I && u(`lists shape ${B.shape} after its parent`), { orientation: B.orientation, shape: E(b(B.shape), Vs(k, r[B.location])), location: 0 })), R = fa(k, g) ? P.data : A(P, k);
    return S.push({ shape: P, data: R, uses: F }), w[I].push({ place: k, index: S.length - 1 }), S.length - 1;
  }, N = E(b(m), r[p]), C = S.length, D = (I) => C - I, O = t.slice(0, n);
  O.push(`Locations ${r.length - 1 + y.length}`, ...t.slice(n + 1, i));
  for (const I of y) O.push("1", ...[0, 1, 2].map((k) => [0, 1, 2, 3].map((_) => da(I[k * 4 + _])).join(" ")));
  O.push(...t.slice(i, o), `TShapes ${C}`);
  for (const { shape: I, data: k, uses: _ } of S)
    O.push(I.kind, ...k, I.flags, `${_.map((P) => `${P.orientation}${D(P.shape)} 0`).join(" ")}${_.length ? " " : ""}*`);
  return O.push("", `${d[1]}${D(N)} 0`, ""), O.join(`
`);
}
function Ju(e) {
  const t = e.map((s) => [...s]), n = [0, 1, 2, 3].map((s) => [0, 1, 2, 3].map((r) => s === r ? 1 : 0));
  for (let s = 0; s < 100; s++) {
    let r = 0;
    for (let i = 0; i < 4; i++) for (let a = i + 1; a < 4; a++) r += Math.abs(t[i][a]);
    if (r < 1e-300) break;
    for (let i = 0; i < 4; i++) for (let a = i + 1; a < 4; a++) {
      if (Math.abs(t[i][a]) < 1e-300) continue;
      const c = (t[a][a] - t[i][i]) / (2 * t[i][a]), f = Math.sign(c || 1) / (Math.abs(c) + Math.sqrt(c * c + 1)), u = 1 / Math.sqrt(f * f + 1), l = f * u;
      for (let h = 0; h < 4; h++) {
        const d = t[h][i], p = t[h][a];
        t[h][i] = u * d - l * p, t[h][a] = l * d + u * p;
      }
      for (let h = 0; h < 4; h++) {
        const d = t[i][h], p = t[a][h];
        t[i][h] = u * d - l * p, t[a][h] = l * d + u * p;
      }
      for (let h = 0; h < 4; h++) {
        const d = n[h][i], p = n[h][a];
        n[h][i] = u * d - l * p, n[h][a] = l * d + u * p;
      }
    }
  }
  let o = 0;
  for (let s = 1; s < 4; s++) t[s][s] > t[o][o] && (o = s);
  return [n[0][o], n[1][o], n[2][o], n[3][o]];
}
function Qu(e, t) {
  const n = e.length, o = [0, 0, 0], s = [0, 0, 0];
  for (let S = 0; S < n; S++) for (let w = 0; w < 3; w++)
    o[w] += e[S][w] / n, s[w] += t[S][w] / n;
  const r = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let S = 0; S < n; S++) for (let w = 0; w < 3; w++) for (let T = 0; T < 3; T++) r[w][T] += (e[S][w] - o[w]) * (t[S][T] - s[T]);
  const [[i, a, c], [f, u, l], [h, d, p]] = r, m = Ju([
    [i + u + p, l - d, h - c, a - f],
    [l - d, i - u - p, a + f, h + c],
    [h - c, a + f, -i + u - p, l + d],
    [a - f, h + c, l + d, -i - u + p]
  ]), b = Math.hypot(...m), [g, x, y, M] = m.map((S) => S / b), v = [
    [1 - 2 * (y * y + M * M), 2 * (x * y - g * M), 2 * (x * M + g * y)],
    [2 * (x * y + g * M), 1 - 2 * (x * x + M * M), 2 * (y * M - g * x)],
    [2 * (x * M - g * y), 2 * (y * M + g * x), 1 - 2 * (x * x + y * y)]
  ], A = Kc(v, o);
  return { rotation: v, translation: [s[0] - A[0], s[1] - A[1], s[2] - A[2]] };
}
var Kc = (e, t) => [
  e[0][0] * t[0] + e[0][1] * t[1] + e[0][2] * t[2],
  e[1][0] * t[0] + e[1][1] * t[1] + e[1][2] * t[2],
  e[2][0] * t[0] + e[2][1] * t[1] + e[2][2] * t[2]
], ma = (e, t) => {
  const n = Kc(e.rotation, t);
  return [n[0] + e.translation[0], n[1] + e.translation[1], n[2] + e.translation[2]];
};
function eh(e, t) {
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
function th(e, t, n = 1e-6) {
  if (e.faces !== t.faces || e.edges !== t.edges || e.vertices.length !== t.vertices.length || Math.abs(e.volume - t.volume) > n * Math.max(Math.abs(e.volume), 1)) return null;
  let o = 0;
  for (const l of [...e.vertices, ...t.vertices]) o = Math.max(o, Math.abs(l[0]), Math.abs(l[1]), Math.abs(l[2]));
  o = Math.max(1, o);
  const s = [...e.vertices, e.centroid], r = [...t.vertices, t.centroid];
  if (!eh(s, o)) return null;
  const i = Qu(s, r), a = n * o, c = (l, h) => Math.hypot(l[0] - h[0], l[1] - h[1], l[2] - h[2]);
  if (e.vertices.some((l, h) => c(ma(i, l), t.vertices[h]) > a) || c(ma(i, e.centroid), t.centroid) > a) return null;
  const f = i.rotation;
  let u = 0;
  for (const l of e.inertia) for (const h of l) u = Math.max(u, Math.abs(h));
  for (let l = 0; l < 3; l++) for (let h = 0; h < 3; h++) {
    let d = 0;
    for (let p = 0; p < 3; p++) for (let m = 0; m < 3; m++) d += f[l][p] * e.inertia[p][m] * f[h][m];
    if (Math.abs(d - t.inertia[l][h]) > 1e-5 * Math.max(u, 1e-12)) return null;
  }
  return i;
}
var U = (e) => {
  throw new L("invalid-input", e);
};
function ve(e, ...t) {
  for (const n of t) (typeof n != "number" || !Number.isFinite(n)) && U(`${e} must be finite numbers (got ${String(n)}).`);
}
function _e(e, ...t) {
  ve(e, ...t);
  for (const n of t) n > 0 || U(`${e} must be positive (got ${n}).`);
}
function $n(e, t) {
  if (!Array.isArray(t) || t.length !== 3) return U(`${e} must be a 3-vector.`);
  ve(e, ...t);
  const n = Math.hypot(t[0], t[1], t[2]);
  return n > 1e-12 || U(`${e} must be a non-zero vector.`), [t[0] / n, t[1] / n, t[2] / n];
}
function Gt(e, t) {
  return !Array.isArray(t) || t.length !== 3 ? U(`${e} must be a 3D point.`) : (ve(e, ...t), t);
}
function nh(e) {
  const t = e.map((o) => [...o]), n = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let o = 0; o < 64 && !(Math.abs(t[0][1]) + Math.abs(t[0][2]) + Math.abs(t[1][2]) < 1e-30); o++)
    for (const [r, i] of [[0, 1], [0, 2], [1, 2]]) {
      if (Math.abs(t[r][i]) < 1e-300) continue;
      const a = (t[i][i] - t[r][r]) / (2 * t[r][i]), c = Math.sign(a || 1) / (Math.abs(a) + Math.sqrt(a * a + 1)), f = 1 / Math.sqrt(c * c + 1), u = c * f;
      for (let l = 0; l < 3; l++) {
        const h = t[l][r], d = t[l][i];
        t[l][r] = f * h - u * d, t[l][i] = u * h + f * d;
      }
      for (let l = 0; l < 3; l++) {
        const h = t[r][l], d = t[i][l];
        t[r][l] = f * h - u * d, t[i][l] = u * h + f * d;
      }
      for (let l = 0; l < 3; l++) {
        const h = n[l][r], d = n[l][i];
        n[l][r] = f * h - u * d, n[l][i] = u * h + f * d;
      }
    }
  return { values: [t[0][0], t[1][1], t[2][2]], vectors: [0, 1, 2].map((o) => [n[0][o], n[1][o], n[2][o]]) };
}
function Wc(e, t) {
  const n = new Float64Array(e.length);
  for (let o = 0; o < t.length; o += 3) {
    const s = t[o] * 3, r = t[o + 1] * 3, i = t[o + 2] * 3, a = e[r] - e[s], c = e[r + 1] - e[s + 1], f = e[r + 2] - e[s + 2], u = e[i] - e[s], l = e[i + 1] - e[s + 1], h = e[i + 2] - e[s + 2], d = c * h - f * l, p = f * u - a * h, m = a * l - c * u;
    for (const b of [s, r, i])
      n[b] += d, n[b + 1] += p, n[b + 2] += m;
  }
  for (let o = 0; o < n.length; o += 3) {
    const s = Math.hypot(n[o], n[o + 1], n[o + 2]);
    s > 0 && (n[o] /= s, n[o + 1] /= s, n[o + 2] /= s);
  }
  return n;
}
var Qt = (e) => ({ part: e, dispose: () => e.dispose() }), mt = (e, t, n) => ({ sketch: e, outline: t, polygon: n, dispose: () => {
  e.dispose(), t?.dispose();
} }), Lo = (e) => ({ shell: e, dispose: () => e.dispose() }), me = (e) => {
  const t = e;
  return t?.part ?? U(t?.shell ? "This is an open sheet, not a solid." : "Not a solid of this kernel.");
}, ft = (e) => {
  const t = e;
  return t?.shell ?? U(t?.part ? "This is a solid, not a sheet." : "Not a sheet of this kernel.");
}, ki = (e) => {
  const t = e;
  return t?.part ?? t?.shell ?? U("Not a solid or sheet of this kernel.");
}, We = (e) => e?.sketch ?? U("Not a profile of this kernel."), Xs = (e) => e?.outline, ga = (e) => e?.polygon, Te = (e) => [e[0], e[1], e[2]];
function K(e, t) {
  try {
    return t();
  } catch (n) {
    if (n instanceof L) throw n;
    const o = n instanceof Error ? n.message : String(n);
    throw new L("kernel-failure", `SMLib ${e} failed: ${o}`, { cause: n });
  }
}
var oh = (e) => Array.isArray(e) && typeof e[0] == "number" || !!e && typeof e == "object" && "faceNormal" in e;
function ir(e, t) {
  const n = [...e.faces()];
  return (!Array.isArray(t) || !t.length) && U("Select at least one face."), new Set(t).size !== t.length && U("Each face may be selected once."), t.map((o) => Number.isInteger(o) && n[o] || U(`Face index ${o} is not a face of this body (it has ${n.length}).`));
}
function sh(e) {
  const t = (r, i) => {
    if (!(i instanceof e.Part)) throw new L("kernel-failure", `SMLib ${r} did not produce a solid (got ${i?.constructor?.name ?? typeof i}).`);
    return Qt(i);
  }, n = (r, i) => {
    const { faceNormal: a, outermost: c } = Array.isArray(i) ? { faceNormal: i, outermost: !1 } : i, f = $n("Face normal", a), u = (h) => {
      const d = h.center();
      return d.x * f[0] + d.y * f[1] + d.z * f[2];
    }, l = [...r.faces()].filter((h) => {
      if (!h.isPlanar) return !1;
      const d = h.normalAt();
      return d.x * f[0] + d.y * f[1] + d.z * f[2] > 1 - 1e-9;
    });
    return c && l.length ? l.sort((h, d) => u(d) - u(h))[0] : (l.length !== 1 && U(`Expected exactly one planar face with outward normal [${f.join(", ")}], found ${l.length}.`), l[0]);
  };
  return { sm: e, solid: t, face: n, faces: (r, i) => {
    if (i && typeof i == "object" && "faceIndices" in i) return ir(r, i.faceIndices);
    const a = oh(i) ? [i] : i;
    return Array.isArray(a) || U("Select faces by a normal, a { faceNormal } selector, a list of those, or { faceIndices }."), a.map((c) => n(r, c));
  }, sheet: (r, i) => {
    if (!(i instanceof e.Shell)) throw new L("kernel-failure", `SMLib ${r} did not produce a sheet (got ${i?.constructor?.name ?? typeof i}).`);
    return Lo(i);
  } };
}
var qo = 1e-7, ba = 0.1, it = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Et = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], ut = (e, t) => [e[0] * t, e[1] * t, e[2] * t], nt = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Yc = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Hs = (e) => Math.sqrt(nt(e, e)), Wt = (e, t) => Hs(it(e, t)), Ni = (e) => ut(e, 1 / Hs(e));
function rh(e, t, n, o) {
  const s = it(e, t), r = Math.cos(o), i = Math.sin(o);
  return Et(t, Et(Et(ut(s, r), ut(Yc(n, s), i)), ut(n, nt(n, s) * (1 - r))));
}
function qc(e) {
  let t = 0, n = [0, 0, 0], o = [0, 0, 0];
  for (let s = 0; s < e.length; s++) {
    const r = e[s], i = e[(s + 1) % e.length], a = Wt(r, i);
    t += a, n = Et(n, ut(Et(r, i), a / 2)), o = Et(o, [(r[1] - i[1]) * (r[2] + i[2]), (r[2] - i[2]) * (r[0] + i[0]), (r[0] - i[0]) * (r[1] + i[1])]);
  }
  return { pos: ut(n, 1 / t), axis: Ni(o) };
}
function ya(e, t, n) {
  let o = Et(e, it(n.pos, t.pos)), s = t.axis, r = n.axis;
  const i = Math.acos(Math.max(-1, Math.min(1, nt(s, r))));
  if (i <= 1e-4 || i >= Math.PI - 1e-4) return o;
  const a = it(n.pos, t.pos);
  nt(a, s) < -1e-7 && (s = ut(s, -1)), nt(a, r) < 1e-7 && (r = ut(r, -1));
  const c = Yc(s, r), f = Et(ut(r, nt(a, s)), ut(s, -nt(a, r))), u = nt(f, s), l = nt(f, r), h = u * l > 0 && Math.abs(u) > 1e-4 && Math.abs(l) > 1e-4 ? -1 : 1, d = Math.acos(Math.max(-1, Math.min(1, nt(s, r) / (Hs(s) * Hs(r)))));
  return o = rh(o, n.pos, Ni(c), d * h), o;
}
function ih(e, t, n, o) {
  const s = it(t, e), r = it(o, n), i = it(e, n), a = nt(s, s), c = nt(s, r), f = nt(r, r), u = nt(s, i), l = nt(r, i), h = a * f - c * c;
  if (!(h <= 1e-24 * a * f))
    return { s: (c * l - f * u) / h, t: (a * l - c * u) / h };
}
function wa(e, t, n) {
  const o = it(n, t);
  return nt(it(e, t), o) / nt(o, o);
}
function ah(e, t, n) {
  const o = [1 / 0, 1 / 0, 1 / 0], s = [-1 / 0, -1 / 0, -1 / 0];
  for (const { p: l } of e) for (let h = 0; h < 3; h++)
    o[h] = Math.min(o[h], l[h]), s[h] = Math.max(s[h], l[h]);
  const r = Math.hypot(s[0] - o[0], s[1] - o[1], s[2] - o[2]), i = Et(t, ut(Ni(it(n, t)), r)), a = [], c = (l) => l > 0 && l < 1;
  for (const l of e) for (const h of [t, i]) a.push({ vertex: l, p: l.p, d: Wt(h, l.p) });
  for (let l = 0; l < e.length; l++) {
    const h = e[l].p, d = e[(l + 1) % e.length].p;
    for (const p of [t, i]) {
      const m = wa(p, h, d);
      if (c(m)) {
        const b = Et(h, ut(it(d, h), m));
        a.push({ edge: l, t: m, p: b, d: Wt(p, b) });
      }
    }
  }
  for (const l of e) {
    const h = wa(l.p, t, i);
    c(h) && a.push({ vertex: l, p: l.p, d: Wt(l.p, Et(t, ut(it(i, t), h))) });
  }
  for (let l = 0; l < e.length; l++) {
    const h = e[l].p, d = e[(l + 1) % e.length].p, p = ih(t, i, h, d);
    if (!p || !c(p.s) || !c(p.t)) continue;
    const m = Et(h, ut(it(d, h), p.t));
    a.push({ edge: l, t: p.t, p: m, d: Wt(m, Et(t, ut(it(i, t), p.s))) });
  }
  if (!a.length) return;
  const f = Math.min(...a.map((l) => l.d));
  let u;
  for (const l of a) l.d <= f + qo && (!u || Wt(n, l.p) < Wt(n, u.p)) && (u = l);
  return u;
}
function xa(e, t, n, o, s) {
  const r = ah(e, t, n);
  if (!r) return;
  if (r.vertex) return r.vertex;
  const i = r.edge, a = e[i], c = e[(i + 1) % e.length], f = r.t;
  let u;
  if (f < ba ? u = a : 1 - f < ba && (u = c), u && !o(u)) return u;
  const l = Wt(a.p, c.p);
  if (f * l < qo || (1 - f) * l < qo) return u;
  const h = { id: s(), p: r.p };
  return e.splice(i + 1, 0, h), h;
}
function ch(e, t = "authored") {
  const n = e.length;
  if (n < 2) return e.map((b) => [...b]);
  if (e.every((b) => b.length === e[0].length)) return t === "closest" ? lh(e) : e.map((b) => [...b]);
  let o = 0;
  const s = () => o++, r = e.map((b) => b.map((g) => ({ id: s(), p: g }))), i = e.map(qc), a = e.reduce((b, g) => b + g.length, 0), c = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set();
  for (let b = n - 1; b > 0; b--) {
    const g = [...r[b]];
    if (g.length > a) return;
    for (const x of g) {
      const y = ya(x.p, i[b], i[b - 1]);
      if (Wt(y, i[b - 1].pos) <= qo) continue;
      const M = xa(r[b - 1], i[b - 1].pos, y, (v) => f.has(v.id), s);
      if (!M) return;
      c.set(x.id, M.id), f.add(M.id);
    }
  }
  const u = /* @__PURE__ */ new Map();
  for (const [b, g] of c) u.has(g) || u.set(g, b);
  const l = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const b of r[0]) {
    const g = [b.id];
    h.set(b.id, b.id);
    let x = b.id;
    for (; g.length < n && u.has(x) && (x = u.get(x), x !== b.id); )
      g.push(x), h.set(x, b.id);
    l.set(b.id, g);
  }
  const d = r[0].length;
  for (let b = 0; b < n - 1; b++) {
    const g = [...r[b]];
    if (g.length > a || g.length > d) return;
    for (const x of g) {
      const y = h.get(x.id);
      if (y === void 0) return;
      const M = l.get(y), v = new Set(r[b + 1].map((w) => w.id));
      if (M.some((w) => v.has(w))) continue;
      const A = ya(x.p, i[b], i[b + 1]);
      if (Wt(A, i[b + 1].pos) <= qo) continue;
      const S = xa(r[b + 1], i[b + 1].pos, A, (w) => h.has(w.id), s);
      if (!S) return;
      M.push(S.id), h.set(S.id, y);
    }
  }
  const p = r[0], m = [p.map((b) => b.p)];
  for (let b = 1; b < n; b++) {
    const g = r[b];
    if (g.length !== p.length) return;
    const x = l.get(p[0].id)?.[b], y = l.get(p[1].id)?.[b], M = g.findIndex((w) => w.id === x), v = g.findIndex((w) => w.id === y);
    if (M < 0 || v < 0) return;
    const A = g.length, S = (M + 1) % A === v ? 1 : (v + 1) % A === M ? -1 : 0;
    if (!S) return;
    m.push(Array.from({ length: A }, (w, T) => g[((M + S * T) % A + A) % A].p));
  }
  return m;
}
function lh(e) {
  return Jc(e).map((t, n) => Zc(e[n], t));
}
var Zc = (e, { start: t, forward: n }) => Array.from({ length: e.length }, (o, s) => e[n ? (t + s) % e.length : ((t - s) % e.length + e.length) % e.length]);
function Jc(e, t = e.map(qc)) {
  const n = t[0], o = [{ start: 0, forward: !0 }];
  let s = e[0], r = n.pos;
  for (let i = 1; i < e.length; i++) {
    const a = e[i], c = a.length;
    let f = t[i].pos;
    const u = it(f, r);
    f = it(f, ut(n.axis, nt(u, n.axis)));
    const l = it(r, f);
    let h = 1 / 0, d = 0, p = !0;
    const m = (g) => {
      let x = 0;
      for (let y = 0; y < c; y++) x += Wt(s[y], Et(a[g(y)], l));
      return x;
    };
    for (let g = 0; g < c; g++) {
      const x = m((M) => (g + M) % c);
      x < h && (h = x, d = g, p = !0);
      const y = m((M) => ((g - M) % c + c) % c);
      y < h && (h = y, d = g, p = !1);
    }
    const b = { start: d, forward: p };
    o.push(b), s = Zc(a, b), r = f;
  }
  return o;
}
var Pi = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], Lr = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ln = (e) => [e.x, e.y, e.z], Zo = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return t > 1e-15 ? [e[0] / t, e[1] / t, e[2] / t] : null;
}, yn = (e, ...t) => {
  const n = [e[0], e[1], e[2]];
  for (const [o, s] of t)
    n[0] += o * s[0], n[1] += o * s[1], n[2] += o * s[2];
  return n;
};
function Qc(e) {
  const t = e.bbox(), n = Math.max(1, t.diagonal), o = 1e-7 * n, s = { min: [1 / 0, 1 / 0, 1 / 0], max: [-1 / 0, -1 / 0, -1 / 0], tol: o };
  for (const r of e.vertices()) tn(s, [r.x, r.y, r.z]);
  for (const r of e.edges({ seams: !0 })) fh(r, s);
  for (const r of e.faces()) ph(r, s);
  return Number.isFinite(s.min[0]) ? { min: s.min, max: s.max } : { min: [t.min.x, t.min.y, t.min.z], max: [t.max.x, t.max.y, t.max.z] };
}
function tn(e, t) {
  for (let n = 0; n < 3; n++)
    t[n] < e.min[n] && (e.min[n] = t[n]), t[n] > e.max[n] && (e.max[n] = t[n]);
}
var rs = (e, t) => t.some((n, o) => n < e.min[o] - e.tol || n > e.max[o] + e.tol), el = (e, t) => t.some((n) => rs(e, [n.x, n.y, n.z]));
function fh(e, t) {
  tn(t, ln(e.start)), tn(t, ln(e.end));
  const n = e.geomType;
  if (n === "line" || n === "circle" && uh(e, t)) return;
  let o = null;
  try {
    if (o = e.nurbs(), !el(t, o.points)) return;
  } catch {
  }
  Ma(n === "bspline" && o ? dh(o) : { t0: 0, t1: 1, spans: 1, at: (s) => ln(e.pointAt(s)) }, t);
}
function uh(e, t) {
  const n = ln(e.arcCenter), o = Zo(ln(e.normal)), s = e.radius;
  if (!o) return !1;
  for (const r of Pi) {
    const i = Zo(yn(r, [-Lr(r, o), o]));
    if (i)
      for (const a of [1, -1]) {
        const c = yn(n, [a * s, i]);
        rs(t, c) && (e.isClosed || e.distanceTo(c) <= t.tol) && tn(t, c);
      }
  }
  return !0;
}
function Ma(e, t) {
  const n = Math.min(1024, Math.max(64, 8 * e.spans)), o = (e.t1 - e.t0) / n, s = [], r = (i) => i === n ? e.t1 : e.t0 + i * o;
  for (let i = 0; i <= n; i++) {
    const a = e.at(r(i));
    s.push(a), tn(t, a);
  }
  for (let i = 0; i < 3; i++) for (const a of [1, -1]) {
    let c = 0;
    for (let u = 1; u <= n; u++) a * s[u][i] > a * s[c][i] && (c = u);
    hh((u) => {
      const l = e.at(u);
      return tn(t, l), a * l[i];
    }, r(Math.max(0, c - 1)), r(Math.min(n, c + 1)));
  }
}
function hh(e, t, n) {
  const o = (Math.sqrt(5) - 1) / 2, s = 1e-12 * Math.max(1, Math.abs(t), Math.abs(n));
  let r = n - o * (n - t), i = t + o * (n - t), a = e(r), c = e(i);
  for (let f = 0; f < 60 && n - t > s; f++)
    a < c ? (t = r, r = i, a = c, i = t + o * (n - t), c = e(i)) : (n = i, i = r, c = a, r = n - o * (n - t), a = e(r));
}
function dh(e) {
  const t = e.degree, n = e.knots, o = e.points.length - 1, s = e.weights, r = e.points.map((l, h) => {
    const d = s ? s[h] : 1;
    return [l.x * d, l.y * d, l.z * d, d];
  }), i = n[t], a = n[o + 1];
  let c = 0;
  for (let l = t; l <= o; l++) n[l + 1] > n[l] && c++;
  const f = Array.from({ length: t + 1 }, () => [0, 0, 0, 0]), u = (l) => {
    l = Math.min(a, Math.max(i, l));
    let h = t;
    for (; h < o && n[h + 1] <= l; ) h++;
    for (let p = 0; p <= t; p++) for (let m = 0; m < 4; m++) f[p][m] = r[p + h - t][m];
    for (let p = 1; p <= t; p++) for (let m = t; m >= p; m--) {
      const b = n[m + h - t], g = n[m + 1 + h - p] - b, x = g > 0 ? (l - b) / g : 0;
      for (let y = 0; y < 4; y++) f[m][y] = (1 - x) * f[m - 1][y] + x * f[m][y];
    }
    const d = f[t];
    return [d[0] / d[3], d[1] / d[3], d[2] / d[3]];
  };
  return { t0: i, t1: a, spans: Math.max(1, c), at: u };
}
function ph(e, t) {
  const n = e.geomType;
  if (n === "plane" || n === "cylinder" || n === "cone" || n === "extrusion") return;
  const o = (s) => rs(t, s) && e.distanceTo(s) <= t.tol;
  if (n === "sphere") return mh(e, t, o);
  if (!(n === "torus" && gh(e, t, o)) && !e.isPlanar) {
    try {
      const s = e.nurbs();
      if (s.degrees[0] === 1 || s.degrees[1] === 1 || !el(t, s.points.flat())) return;
    } catch {
    }
    yh(e, t);
  }
}
function mh(e, t, n) {
  const o = ln(e.axis.origin), s = e.radius;
  for (const r of Pi) for (const i of [1, -1]) {
    const a = yn(o, [i * s, r]);
    n(a) && tn(t, a);
  }
}
function gh(e, t, n) {
  const o = e.axis, s = ln(o.origin), r = Zo(ln(o.direction)), i = e.majorRadius, a = e.radius;
  if (!r) return !1;
  for (const c of Pi) {
    const f = Zo(yn(c, [-Lr(c, r), r]));
    if (f && Math.abs(Lr(c, r)) < 1 - 1e-12)
      for (const u of [1, -1]) for (const l of [1, -1]) {
        const h = yn(s, [u * i, f], [l * a, c]);
        n(h) && tn(t, h);
      }
    else bh(s, r, i, a, t, n);
  }
  return !0;
}
function bh(e, t, n, o, s, r) {
  const i = Zo(Math.abs(t[0]) < 0.9 ? yn([1, 0, 0], [-t[0], t]) : yn([0, 1, 0], [-t[1], t])), a = [t[1] * i[2] - t[2] * i[1], t[2] * i[0] - t[0] * i[2], t[0] * i[1] - t[1] * i[0]];
  for (const c of [1, -1])
    if (rs(s, yn(e, [c * o, t])))
      for (let f = 0; f < 72; f++) {
        const u = 2 * Math.PI * f / 72, l = yn(e, [n * Math.cos(u), i], [n * Math.sin(u), a], [c * o, t]);
        if (r(l)) {
          tn(s, l);
          break;
        }
      }
}
function yh(e, t) {
  const o = [];
  for (let s = 0; s <= 24; s++) for (let r = 0; r <= 24; r++) o.push({ u: s / 24, v: r / 24, p: ln(e.positionAt(s / 24, r / 24)) });
  for (let s = 0; s < 3; s++) for (const r of [1, -1]) {
    const a = o.filter((f) => rs(t, f.p)).sort((f, u) => r * u.p[s] - r * f.p[s]).find((f) => e.distanceTo(f.p) <= t.tol);
    if (!a) continue;
    tn(t, a.p);
    const c = wh(e, a, s, r, 1 / 24);
    e.distanceTo(c) <= t.tol && tn(t, c);
  }
}
function wh(e, t, n, o, s) {
  let { u: r, v: i } = t, a = o * t.p[n], c = t.p;
  for (let f = s; f > 1e-9; f /= 2)
    for (let u = !0, l = 0; u && l < 64; l++) {
      u = !1;
      for (const [h, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const p = Math.min(1, Math.max(0, r + h * f)), m = Math.min(1, Math.max(0, i + d * f)), b = ln(e.positionAt(p, m));
        o * b[n] > a && (r = p, i = m, a = o * b[n], c = b, u = !0);
      }
    }
  return c;
}
var va = 1024, In = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], At = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Ks = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
function tl(e) {
  const n = 1e-9 * Math.max(1, ...e.flatMap((r) => r.map(Math.abs))), o = xh(e, n);
  if (o.length > va) throw new L("unsupported", `Hull of ${o.length} distinct vertices exceeds the exact hull budget (${va}).`);
  if (o.length < 4) throw new L("invalid-input", "A hull needs at least four non-coplanar points.");
  const s = Mh(o, n);
  return vh(o, s, Math.min(n, 1e-9));
}
function xh(e, t) {
  const n = Math.max(t * 4, 1e-300), o = /* @__PURE__ */ new Map(), s = [];
  for (const r of e) {
    const i = r.map((f) => Math.floor(f / n));
    let a = !1;
    for (let f = -1; f <= 1 && !a; f++) for (let u = -1; u <= 1 && !a; u++) for (let l = -1; l <= 1 && !a; l++)
      for (const h of o.get(`${i[0] + f},${i[1] + u},${i[2] + l}`) ?? []) if (Math.hypot(...In(r, h)) <= t) {
        a = !0;
        break;
      }
    if (a) continue;
    const c = i.join(",");
    (o.get(c) ?? o.set(c, []).get(c)).push(r), s.push(r);
  }
  return s;
}
function $a(e, t, n, o) {
  const s = Ks(In(e[n], e[t]), In(e[o], e[t])), r = Math.hypot(...s), i = r > 0 ? [s[0] / r, s[1] / r, s[2] / r] : [0, 0, 0], a = [(e[t][0] + e[n][0] + e[o][0]) / 3, (e[t][1] + e[n][1] + e[o][1]) / 3, (e[t][2] + e[n][2] + e[o][2]) / 3];
  return { v: [t, n, o], n: i, d: At(i, a), area: r / 2, alive: !0 };
}
function Mh(e, t) {
  const n = e.length;
  let o = 0;
  for (let g = 1; g < n; g++) e[g][0] < e[o][0] && (o = g);
  let s = -1, r = -1;
  for (let g = 0; g < n; g++) {
    const x = Math.hypot(...In(e[g], e[o]));
    x > r && (r = x, s = g);
  }
  let i = -1;
  r = -1;
  const a = In(e[s], e[o]);
  for (let g = 0; g < n; g++) {
    const x = Math.hypot(...Ks(a, In(e[g], e[o])));
    x > r && (r = x, i = g);
  }
  if (!(r > t * Math.hypot(...a))) throw new L("invalid-input", "The hull is flat (all points collinear).");
  const c = $a(e, o, s, i);
  let f = -1;
  r = -1;
  for (let g = 0; g < n; g++) {
    const x = Math.abs(At(c.n, e[g]) - c.d);
    x > r && (r = x, f = g);
  }
  if (!(r > t)) throw new L("invalid-input", "The hull is flat (all points coplanar).");
  const u = [], l = /* @__PURE__ */ new Map(), h = (g, x, y) => {
    const M = $a(e, g, x, y), v = u.length;
    return u.push(M), l.set(g * n + x, v), l.set(x * n + y, v), l.set(y * n + g, v), v;
  }, d = (g) => {
    const x = u[g];
    x.alive = !1;
    const [y, M, v] = x.v;
    for (const A of [y * n + M, M * n + v, v * n + y]) l.get(A) === g && l.delete(A);
  };
  At(c.n, e[f]) - c.d > 0 ? (h(o, i, s), h(o, s, f), h(s, i, f), h(i, o, f)) : (h(o, s, i), h(o, f, s), h(s, f, i), h(i, f, o));
  const p = /* @__PURE__ */ new Set([o, s, i, f]), m = e.reduce((g, x) => [g[0] + x[0] / n, g[1] + x[1] / n, g[2] + x[2] / n], [0, 0, 0]), b = [...e.keys()].filter((g) => !p.has(g)).sort((g, x) => Math.hypot(...In(e[x], m)) - Math.hypot(...In(e[g], m)));
  for (const g of b) {
    const x = e[g];
    let y = -1, M = t;
    for (let w = 0; w < u.length; w++) {
      const T = u[w];
      if (!T.alive) continue;
      const E = At(T.n, x) - T.d;
      E > M && (M = E, y = w);
    }
    if (y < 0) continue;
    const v = /* @__PURE__ */ new Set([y]), A = [y];
    for (; A.length; ) {
      const w = A.pop(), [T, E, N] = u[w].v;
      for (const [C, D] of [[T, E], [E, N], [N, T]]) {
        const O = l.get(D * n + C);
        O === void 0 || v.has(O) || At(u[O].n, x) - u[O].d > t && (v.add(O), A.push(O));
      }
    }
    const S = [];
    for (const w of v) {
      const [T, E, N] = u[w].v;
      for (const [C, D] of [[T, E], [E, N], [N, T]]) {
        const O = l.get(D * n + C);
        (O === void 0 || !v.has(O)) && S.push([C, D]);
      }
    }
    for (const w of v) d(w);
    for (const [w, T] of S) h(w, T, g);
  }
  return u.filter((g) => g.alive);
}
function vh(e, t, n) {
  const o = e.length, s = /* @__PURE__ */ new Map();
  t.forEach((h, d) => {
    const [p, m, b] = h.v;
    s.set(p * o + m, d), s.set(m * o + b, d), s.set(b * o + p, d);
  });
  const r = new Array(t.length).fill(-1), i = [], a = [...t.keys()].sort((h, d) => t[d].area - t[h].area);
  for (const h of a) {
    if (r[h] >= 0) continue;
    const { n: d, d: p } = t[h], m = i.length, b = [h];
    r[h] = m;
    for (let x = 0; x < b.length; x++) {
      const [y, M, v] = t[b[x]].v;
      for (const [A, S] of [[y, M], [M, v], [v, y]]) {
        const w = s.get(S * o + A);
        if (w === void 0 || r[w] >= 0) continue;
        const T = t[w];
        At(T.n, d) < 1 - 1e-6 || T.v.some((E) => Math.abs(At(d, e[E]) - p) > n) || (r[w] = m, b.push(w));
      }
    }
    const g = b.length > 1 ? $h(b.map((x) => t[x].v), o) : t[h].v.slice();
    if (g) i.push(g);
    else {
      r[h] = m, i.push(t[h].v.slice());
      for (const x of b.slice(1))
        r[x] = i.length, i.push(t[x].v.slice());
    }
  }
  const c = /* @__PURE__ */ new Map();
  for (const h of i) for (const d of h) c.set(d, (c.get(d) ?? 0) + 1);
  const f = i.map((h) => {
    const d = h.filter((p) => (c.get(p) ?? 0) > 2);
    return d.length >= 3 ? d : h;
  }), u = [...new Set(f.flat())].sort((h, d) => h - d), l = new Map(u.map((h, d) => [h, d]));
  return { points: u.map((h) => e[h]), faces: f.map((h) => h.map((d) => l.get(d))) };
}
function $h(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const [i, a, c] of e) for (const [f, u] of [[i, a], [a, c], [c, i]]) n.add(f * t + u);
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
function Eh(e, t, n = 1e-9) {
  const o = [];
  for (const s of t) {
    const r = Sh(e, s);
    if (s.length === 3 || !r) {
      o.push([...s]);
      continue;
    }
    const i = s.reduce((a, c) => a + At(r, e[c]), 0) / s.length;
    if (s.every((a) => Math.abs(At(r, e[a]) - i) <= n)) {
      o.push([...s]);
      continue;
    }
    o.push(...Th(e, s, r));
  }
  return o;
}
function Sh(e, t) {
  const n = [0, 0, 0];
  for (let s = 0; s < t.length; s++) {
    const r = e[t[s]], i = e[t[(s + 1) % t.length]];
    n[0] += (r[1] - i[1]) * (r[2] + i[2]), n[1] += (r[2] - i[2]) * (r[0] + i[0]), n[2] += (r[0] - i[0]) * (r[1] + i[1]);
  }
  const o = Math.hypot(...n);
  return o > 0 ? [n[0] / o, n[1] / o, n[2] / o] : null;
}
function Th(e, t, n) {
  const o = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], s = Ks(n, o), r = Math.hypot(...s), i = [s[0] / r, s[1] / r, s[2] / r], a = Ks(n, i), c = new Map(t.map((p) => [p, [At(e[p], i), At(e[p], a)]])), f = (p, m, b) => {
    const [g, x] = c.get(p), [y, M] = c.get(m), [v, A] = c.get(b);
    return (y - g) * (A - x) - (M - x) * (v - g);
  }, u = (p, m, b, g) => f(m, b, p) >= 0 && f(b, g, p) >= 0 && f(g, m, p) >= 0, l = [...t], h = [];
  let d = 0;
  for (; l.length > 3 && d++ < 10 * t.length * t.length; ) {
    let p = !1;
    for (let m = 0; m < l.length; m++) {
      const b = l[(m + l.length - 1) % l.length], g = l[m], x = l[(m + 1) % l.length];
      if (!(f(b, g, x) <= 0) && !l.some((y) => y !== b && y !== g && y !== x && u(y, b, g, x))) {
        h.push([b, g, x]), l.splice(m, 1), p = !0;
        break;
      }
    }
    if (!p) break;
  }
  if (l.length > 3)
    for (let p = 1; p + 1 < l.length; p++) h.push([l[0], l[p], l[p + 1]]);
  else h.push(l);
  return h;
}
function Ah(e, t) {
  const n = Math.max(1, ...e.flatMap((s) => s.map(Math.abs))), o = 1e-9 * n;
  for (const s of t) {
    const r = [0, 0, 0];
    for (let f = 0; f < s.length; f++) {
      const u = e[s[f]], l = e[s[(f + 1) % s.length]];
      r[0] += (u[1] - l[1]) * (u[2] + l[2]), r[1] += (u[2] - l[2]) * (u[0] + l[0]), r[2] += (u[0] - l[0]) * (u[1] + l[1]);
    }
    const i = Math.hypot(...r);
    if (!(i > 0)) return !1;
    const a = [r[0] / i, r[1] / i, r[2] / i], c = At(a, e[s[0]]);
    if (s.some((f) => Math.abs(At(a, e[f]) - c) > o) || e.some((f) => At(a, f) - c > o)) return !1;
  }
  return !0;
}
var pn = (e) => [e.x, e.y, e.z], Ea = (e) => e._identity(), Sa = 48;
function Ih(e) {
  const t = e.degree, n = e.knots, o = e.points.length - 1, s = e.weights, r = e.points.map((f, u) => {
    const l = s ? s[u] : 1;
    return [f.x * l, f.y * l, f.z * l, l];
  }), i = n[t], a = n[o + 1], c = Array.from({ length: t + 1 }, () => [0, 0, 0, 0]);
  return (f) => {
    const u = Math.min(a, Math.max(i, i + f * (a - i)));
    let l = t;
    for (; l < o && n[l + 1] <= u; ) l++;
    for (let d = 0; d <= t; d++) for (let p = 0; p < 4; p++) c[d][p] = r[d + l - t][p];
    for (let d = 1; d <= t; d++) for (let p = t; p >= d; p--) {
      const m = n[p + l - t], b = n[p + 1 + l - d] - m, g = b > 0 ? (u - m) / b : 0;
      for (let x = 0; x < 4; x++) c[p][x] = (1 - g) * c[p - 1][x] + g * c[p][x];
    }
    const h = c[t];
    return [h[0] / h[3], h[1] / h[3], h[2] / h[3]];
  };
}
function kh(e, t) {
  const n = pn(e.start), o = pn(e.end);
  if (t === "line") return [n, o];
  let s = (a) => pn(e.pointAt(a)), r = 16;
  if (t === "circle") {
    const a = e.length / (2 * Math.PI * Math.max(e.radius, 1e-12));
    r = Math.max(4, Math.min(Sa, Math.ceil(48 * a)));
  } else if (t === "bspline")
    try {
      const a = e.nurbs(), c = Ih(a), f = c(0), u = (l, h) => Math.hypot(l[0] - h[0], l[1] - h[1], l[2] - h[2]);
      s = u(f, n) <= u(f, o) ? c : (l) => c(1 - l), r = Math.max(8, Math.min(Sa, 4 * (a.points.length - a.degree)));
    } catch {
    }
  const i = [n];
  for (let a = 1; a < r; a++) i.push(s(a / r));
  return i.push(o), i;
}
function nl(e) {
  const t = [...e.faces()], n = /* @__PURE__ */ new Map(), o = t.map((r, i) => {
    n.set(Ea(r), i);
    const a = r.geomType, c = r.interiorPoint(), f = { index: i, name: r.name, surface: a, area: r.area, point: pn(c), normal: pn(r.normalAt(c)) };
    if (a === "cylinder" || a === "cone" || a === "sphere" || a === "torus") {
      const u = r.axis;
      return { ...f, radius: r.radius, axis: { origin: pn(u.origin), direction: pn(u.direction) } };
    }
    return f;
  }), s = [...e.edges()].map((r, i) => {
    const a = r.geomType, c = kh(r, a), f = [...r.faces()].map((l) => n.get(Ea(l))).filter((l) => l !== void 0), u = { index: i, curve: a, faces: f, length: r.length, closed: r.isClosed, points: c };
    return a === "circle" ? { ...u, radius: r.radius, center: pn(r.arcCenter), axis: pn(r.normal) } : u;
  });
  return { faces: o, edges: s };
}
function Nh(e, t) {
  const n = [...e.faces()];
  if (t.length !== n.length) throw new RangeError(`nameFaces: ${t.length} names for ${n.length} faces.`);
  const o = t.flatMap((r, i) => r === null ? [] : [i]);
  return o.length ? e._withFaceAttrs("named", o.map((r) => n[r]), null, o.map((r) => t[r])) : e;
}
function _i(e, t) {
  const n = [...e.edges()];
  if (!t.length) throw new RangeError("Select at least one edge.");
  if (new Set(t).size !== t.length) throw new RangeError("Each edge may be selected once.");
  return t.map((o) => {
    if (!Number.isInteger(o) || o < 0 || o >= n.length) throw new RangeError(`Edge index ${o} is not an edge of this solid (it has ${n.length}).`);
    return n[o];
  });
}
var Ta = 1e-6;
function ol(e, t, n, o) {
  const [s, r] = o;
  return s || r ? e.Spline([t, ...n], { tangents: [s ?? null, r ?? null] }) : e.Spline(t, ...n);
}
function Br(e, t, n, o) {
  (!Number.isInteger(o) || o < 1 || o > 32) && U(`${e}: the degree must be a whole number from 1 to 32.`), (!Array.isArray(t) || t.length !== n + o + 1) && U(`${e}: ${n} control points of degree ${o} need ${n + o + 1} knots.`), ve(`${e} knots`, ...t), t.some((s, r) => r > 0 && s < t[r - 1]) && U(`${e}: the knots must not decrease.`);
}
function sl(e, t, n) {
  const o = n.points.map((c) => Gt("NURBS point", c));
  Br("A NURBS curve", n.knots, o.length, n.degree), n.weights && (n.weights.length !== o.length && U("A NURBS curve needs one weight per control point."), _e("NURBS weights", ...n.weights));
  const s = e.Edge.fromNurbs({ degree: n.degree, knots: [...n.knots], points: o.map(Te), weights: n.weights ? [...n.weights] : null }), r = s.pointAt(0), i = s.pointAt(1), a = o.at(-1);
  return Math.hypot(r.x - t[0], r.y - t[1], r.z - t[2]) > Ta && U("A NURBS curve must start where the path before it ends."), Math.hypot(i.x - a[0], i.y - a[1], i.z - a[2]) > Ta && U("A NURBS curve must end at its last control point (repeat the end knots degree + 1 times)."), s;
}
function Ph(e, t, n) {
  if (n.kind === "line") {
    const o = Te(Gt("Curve point", n.to));
    return { edge: e.Line(t, o), to: o };
  }
  if (n.kind === "arc") {
    const o = Te(Gt("Curve point", n.to));
    return { edge: e.ThreePointArc(t, Te(Gt("Arc point", n.via)), o), to: o };
  }
  if (n.kind === "spline") {
    (!Array.isArray(n.through) || !n.through.length) && U("A spline needs at least one point.");
    const o = n.through.map((r) => Te(Gt("Spline point", r))), s = [n.startTangent, n.endTangent].map((r) => r && $n("Spline tangent", r));
    return { edge: ol(e, t, o, s), to: o.at(-1) };
  }
  return n.kind === "nurbs" ? (n.curve?.points?.length || U("A NURBS curve needs control points."), { edge: sl(e, t, n.curve), to: Te(n.curve.points.at(-1)) }) : U(`Unknown curve segment kind '${n.kind}'.`);
}
function _h(e, t) {
  (!Array.isArray(t.segments) || !t.segments.length) && U("A curve needs at least one segment.");
  let n = Te(Gt("Curve start", t.start));
  return t.segments.map((o) => {
    const { edge: s, to: r } = Ph(e, n, o);
    return n = r, s;
  });
}
var Ch = (e) => !!e && typeof e == "object" && "edgeIndices" in e;
function rl(e, t) {
  if ((!t || typeof t != "object") && U("A curve is { start, segments } or { body, edgeIndices }."), !Ch(t)) return _h(e, t);
  try {
    return _i(ki(t.body), t.edgeIndices);
  } catch (n) {
    if (n instanceof RangeError) return U(n.message);
    throw n;
  }
}
function Ur(e, t) {
  const n = rl(e, t);
  return n.length === 1 ? n[0] : new e.Wire(n);
}
function Oh(e) {
  if (e === void 0) return null;
  if (!Array.isArray(e) || e.length < 2) return U("The sweep scale must be [start, end] or [fraction, scale] pairs.");
  if (!Array.isArray(e[0]))
    return e.length !== 2 && U("The sweep scale must be [start, end] or [fraction, scale] pairs."), _e("Sweep scale", ...e), [...e];
  const t = e;
  for (const [n, o] of t)
    ve("Sweep scale fraction", n), (n < 0 || n > 1) && U("Sweep scale fractions run from 0 to 1."), _e("Sweep scale", o);
  return t.some(([n], o) => o > 0 && n <= t[o - 1][0]) && U("Sweep scale fractions must increase."), t.map(([n, o]) => [n, o]);
}
function Fh(e) {
  const { up: t, twist: n, anchor: o, orient: s, corners: r } = e, i = {};
  t === "fixed" ? i.translational = !0 : t === "frenet" ? i.up = "frenet" : t !== void 0 && (i.up = $n("Sweep up direction", t)), n !== void 0 && (ve("Sweep twist", n), i.twist = n);
  const a = Oh(e.scale);
  return a && (i.scale = a), o === "origin" ? i.anchor = [0, 0, 0] : o === "centre" ? i.anchor = "center" : o !== void 0 && ((!Array.isArray(o) || o.length !== 2) && U("The sweep anchor must be 'centre', 'origin' or a 2D point."), ve("Sweep anchor", ...o), i.anchor = [o[0], o[1], 0]), s !== void 0 && (i.orient = s), r !== void 0 && r !== "mitre" && r !== "pieces" && U("Sweep corners must be 'mitre' or 'pieces'."), r !== void 0 && (i.sharpCorners = r === "mitre"), i;
}
var Aa = (e) => Array.isArray(e);
function Dh({ sm: e, solid: t }, n, o, s) {
  if (Aa(o)) {
    o.length < 2 && U("A sweep rail needs at least two points.");
    for (const i of o) ve("Sweep rail points", ...i);
  } else (!o || typeof o != "object") && U("A sweep rail is a list of points or { start, segments }.");
  const r = Fh(s);
  return K("sweep", () => e.scope(() => {
    const i = Aa(o) ? o.length === 2 ? e.Line(Te(o[0]), Te(o[1])) : e.Polyline(o.map(Te)) : Ur(e, o);
    return t("sweep", e.sweep(We(n), i, r));
  }));
}
function Rh(e) {
  const t = e.length;
  if (t < 4) return null;
  let n = 1;
  for (const s of e) n = Math.max(n, Math.abs(s[0]), Math.abs(s[1]));
  const o = zh(e, 1e-9 * n);
  for (let s = 0; s < t; s++) {
    for (let r = s + 2; r < t; r++) {
      const i = s === 0 && r === t - 1 ? null : o.edgesCross(s, r);
      if (i) return { edges: [s, r], at: i };
    }
    for (let r = 0; r < t; r++) if (o.passesThrough(s, r)) return { edges: [s, (r - 1 + t) % t], at: [e[r][0], e[r][1]] };
  }
  return null;
}
function zh(e, t) {
  const n = e.length, o = (a) => e[(a % n + n) % n], s = (a, c, f) => {
    const u = Math.hypot(c[0] - a[0], c[1] - a[1]), l = u <= t ? 0 : ((c[0] - a[0]) * (f[1] - a[1]) - (c[1] - a[1]) * (f[0] - a[0])) / u;
    return Math.abs(l) <= t ? 0 : Math.sign(l);
  }, r = (a, c, f) => {
    const u = Math.hypot(c[0] - a[0], c[1] - a[1]), l = ((f[0] - a[0]) * (c[0] - a[0]) + (f[1] - a[1]) * (c[1] - a[1])) / u;
    return l > t && l < u - t;
  }, i = (a, c, f, u) => {
    for (let l = 1; l < n; l++) {
      const h = s(a, c, o(f + u * l));
      if (h) return h;
    }
    return 0;
  };
  return {
    /** Where edges i and j cross in their interiors, or null. */
    edgesCross(a, c) {
      const f = o(a), u = o(a + 1), l = o(c), h = o(c + 1);
      if (s(f, u, l) * s(f, u, h) >= 0 || s(l, h, f) * s(l, h, u) >= 0) return null;
      const d = (u[0] - f[0]) * (h[1] - l[1]) - (u[1] - f[1]) * (h[0] - l[0]), p = ((l[0] - f[0]) * (h[1] - l[1]) - (l[1] - f[1]) * (h[0] - l[0])) / d;
      return [f[0] + p * (u[0] - f[0]), f[1] + p * (u[1] - f[1])];
    },
    /** Whether vertex k lies inside edge i and the outline passes there from one side to the other. */
    passesThrough(a, c) {
      if (c === a || c === (a + 1) % n) return !1;
      const f = o(a), u = o(a + 1), l = o(c);
      return s(f, u, l) !== 0 || !r(f, u, l) ? !1 : i(f, u, c, -1) * i(f, u, c, 1) < 0;
    }
  };
}
var ct = (e) => [e[0], e[1], 0];
function Lh(e, t) {
  return e.kind === "spline" ? t("Spline point", e.through.at(-1) ?? U("A spline needs at least one point.")) : e.kind === "nurbs" ? t("NURBS point", e.points?.at(-1) ?? U("A NURBS curve needs control points.")) : t("Path point", e.to);
}
function Bh(e, t, n) {
  let o = t;
  const s = [], r = (i, a) => ((!Array.isArray(a) || a.length !== 2) && U(`${i} must be a 2D point.`), ve(i, a[0], a[1]), a);
  for (const i of n) {
    const a = Lh(i, r);
    i.kind === "line" ? s.push(e.Line(ct(o), ct(a))) : i.kind === "arc" ? s.push(e.ThreePointArc(ct(o), ct(r("Arc point", i.via)), ct(a))) : i.kind === "radiusArc" ? (ve("Arc radius", i.radius), s.push(e.RadiusArc(ct(o), ct(a), i.radius))) : i.kind === "sagittaArc" ? (ve("Arc sagitta", i.sagitta), s.push(e.SagittaArc(ct(o), ct(a), i.sagitta))) : i.kind === "spline" ? s.push(ol(e, ct(o), i.through.map((c) => ct(r("Spline point", c))), [i.startTangent, i.endTangent].map((c) => c && ct(r("Spline tangent", c))))) : i.kind === "nurbs" ? s.push(sl(e, ct(o), { ...i, points: i.points.map((c) => ct(r("NURBS point", c))) })) : U(`Unknown path segment kind '${i.kind}'.`), o = a;
  }
  return Math.hypot(o[0] - t[0], o[1] - t[1]) > 1e-9 && s.push(e.Line(ct(o), ct(t))), s;
}
function Ia(e, t) {
  const n = Rh(t);
  if (!n) return;
  const [o, s] = n.at.map((r) => +r.toPrecision(6));
  U(`The ${e} crosses itself at (${o}, ${s}), so it bounds no region. Reorder its points so no edges cross, or give each region its own contour.`);
}
function Uh(e) {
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
function Gh(e) {
  return {
    polygon(t) {
      (!Array.isArray(t) || !t.length) && U("A polygon profile needs at least one contour.");
      for (const n of t) {
        (!Array.isArray(n) || n.length < 3) && U("Each polygon contour needs at least three points.");
        for (const o of n) ve("Polygon points", o[0], o[1]);
        Ia("polygon contour", n);
      }
      return K("Polygon", () => {
        const n = t.map((s) => e.Polygon(s.map((r) => [r[0], r[1]]))).sort((s, r) => r.area - s.area), o = t.length === 1 ? t[0].filter((s, r, i) => r < i.length - 1 || s[0] !== i[0][0] || s[1] !== i[0][1]) : void 0;
        return mt(n.length === 1 ? n[0] : e.xor(n[0], ...n.slice(1)), void 0, o?.map((s) => [s[0], s[1], 0]));
      });
    },
    circle(t) {
      return _e("Circle radius", t), K("Circle", () => mt(e.Circle(t)));
    },
    rectangle(t, n, o) {
      return _e("Rectangle size", t, n), K("Rectangle", () => mt(o ? e.Rectangle(t, n) : e.Rectangle(t, n, { align: "min" })));
    },
    roundedRectangle(t, n, o) {
      return _e("Rounded rectangle size and radius", t, n, o), o >= Math.min(t, n) / 2 && U("The corner radius must be below half the short side."), K("RoundedRectangle", () => mt(e.RoundedRectangle(t, n, o)));
    },
    path(t, n) {
      return (!Array.isArray(n) || !n.length) && U("A path profile needs at least one segment."), ve("Path start", ...Array.isArray(t) ? t : [NaN]), K("path", () => {
        const o = Bh(e, t, n), s = Uh(o);
        Ia("path outline", s);
        const r = s.length === o.length ? s.map(([i, a]) => [i, a, 0]) : void 0;
        return mt(e.makeFace(new e.Wire(o)), new e.Wire(o), r);
      });
    },
    text(t, n) {
      (typeof t != "string" || !t.length) && U("Text must be a non-empty string."), _e("Text size", n);
      try {
        return mt(e.Text(t, n));
      } catch (o) {
        if (o instanceof e.FontError) throw new L("unsupported", `Text needs a font, and this package ships none (the upstream default font is left out): ${o.message}`, { cause: o });
        return K("Text", () => {
          throw o;
        });
      }
    },
    union: (t, ...n) => K("fuse (2D)", () => mt(n.length ? e.fuse(We(t), ...n.map(We)) : We(t))),
    subtract: (t, ...n) => K("cut (2D)", () => mt(n.length ? e.cut(We(t), ...n.map(We)) : We(t))),
    intersect: (t, ...n) => K("intersect (2D)", () => mt(n.length ? e.intersect(We(t), ...n.map(We)) : We(t))),
    hull: (...t) => (t.length || U("A hull needs at least one profile."), K("Hull (2D)", () => mt(e.Hull(...t.map(We))))),
    translate: (t, [n, o]) => (ve("Profile offset", n, o), K("translate (2D)", () => mt(We(t).translate([n, o, 0])))),
    rotate: (t, n) => (ve("Profile angle", n), K("rotate (2D)", () => mt(We(t).rotate(e.Axis.Z, n)))),
    scale: (t, [n, o]) => (ve("Profile scale", n, o), (n === 0 || o === 0) && U("A zero profile scale flattens the profile."), K("scale (2D)", () => mt(We(t).scale([n, o, 1])))),
    offset: (t, n, o) => (ve("Profile offset distance", n), K("offset (2D)", () => mt(e.offset(We(t), n, { corners: o ? "round" : "sharp" })))),
    bounds: (t) => {
      const n = We(t).bbox();
      return { min: [n.min.x, n.min.y], max: [n.max.x, n.max.y] };
    },
    area: (t) => K("area (2D)", () => We(t).area)
  };
}
var Me = (e) => [e.x, e.y, e.z], It = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], on = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], sn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Is = (e, t) => [
  e[1] * t[2] - e[2] * t[1],
  e[2] * t[0] - e[0] * t[2],
  e[0] * t[1] - e[1] * t[0]
], is = (e) => Math.hypot(e[0], e[1], e[2]), gt = (e, t) => is(on(e, t)), lt = (e) => {
  const t = is(e);
  return t > 1e-12 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 1];
}, bo = (e) => `${Math.round(e[0] * 1e3)},${Math.round(e[1] * 1e3)},${Math.round(e[2] * 1e3)}`, ks = (e) => {
  const t = bo(Me(e.pointAt(0))), n = bo(Me(e.pointAt(1))), o = bo(Me(e.pointAt(0.5)));
  return t < n ? `${t}|${o}|${n}` : `${n}|${o}|${t}`;
};
function ro(e, t, n, o) {
  if (is(Is(on(n, t), on(o, t))) < 1e-9) return null;
  const s = e.Polyline(t, n, o, { close: !0 });
  return e.fill([s], { tangent: !1 });
}
function jh(e, t, n, o) {
  const s = It(t, n), r = is(s);
  if (r < 1e-9) return It(e, t, o);
  const i = 1 + sn(t, n), a = i >= 0.25 ? o / i : Math.min(2.5 * o, o / Math.max(0.1, i)) / (r / 2);
  return i >= 0.25 ? It(e, s, a) : It(e, lt(s), Math.min(2.5 * o, o / Math.max(0.2, r / 2)));
}
function Vh(e, t) {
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
function Xh(e, t, n) {
  const o = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], s = [0, 0, 0];
  for (const c of t)
    for (let f = 0; f < 3; f++) {
      s[f] += c[f] * n;
      for (let u = 0; u < 3; u++) o[f][u] += c[f] * c[u];
    }
  const r = lt(t.reduce((c, f) => It(c, f), [0, 0, 0])), i = Vh(o, s);
  if (i && is(i) <= 2.5 * n && sn(i, r) > 0)
    return It(e, i);
  const a = Math.max(0.4, Math.min(...t.map((c) => sn(c, r))));
  return It(e, r, n / a);
}
function ka(e, t, n, o, s) {
  const r = ks(n), i = Me(n.pointAt(0)), a = Me(n.pointAt(1)), c = Me(n.pointAt(0.5)), f = lt(Me(t.normalAt(i))), u = lt(Me(t.normalAt(a))), l = lt(Me(t.normalAt(c))), h = It(i, f, o * s), d = It(a, u, o * s), p = It(c, l, o * s), m = Me(t.center());
  for (const b of e.faces()) {
    if (gt(Me(b.center()), m) < 1e-3) continue;
    const g = [...b.edges()];
    if (!g.some((v) => ks(v) === r)) continue;
    let y = null, M = 1 / 0;
    for (const v of g) {
      if (ks(v) === r) continue;
      const A = Me(v.pointAt(0.5)), S = Me(v.pointAt(0)), w = Me(v.pointAt(1)), T = Math.min(gt(S, h) + gt(w, d), gt(S, d) + gt(w, h)), E = gt(A, p) + T * 0.5;
      E < M && (M = E, y = v);
    }
    if (y && M < Math.max(0.5, s * 0.5))
      return { wall: b, offsetEdge: y };
  }
  return null;
}
function Na(e, t, n) {
  const o = Me(e.pointAt(0)), s = Me(e.pointAt(1)), r = gt(s, t) < gt(o, t), i = [];
  for (let a = 0; a < n; a++) {
    const c = r ? 1 - a / (n - 1) : a / (n - 1);
    i.push(Me(e.pointAt(c)));
  }
  return i;
}
function wr(e, t, n, o = !1) {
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
    for (const x of s[g].edges()) {
      const y = ks(x);
      let M = c.get(y);
      M || (M = { edge: x, faceIndices: [] }, c.set(y, M)), M.faceIndices.includes(g) || M.faceIndices.push(g);
    }
  const f = s.map((g) => Me(g.center())), u = [];
  let l = !1;
  for (const { edge: g, faceIndices: x } of c.values()) {
    if (x.length !== 2) continue;
    const [y, M] = x, v = Me(g.pointAt(0.5)), A = lt(Me(s[y].normalAt(v))).map((Q) => Q * r), S = lt(Me(s[M].normalAt(v))).map((Q) => Q * r);
    if (sn(A, S) > 1 - 1e-6) continue;
    const w = lt(on(Me(g.pointAt(0.55)), Me(g.pointAt(0.45))));
    let T = lt(Is(S, w));
    if (sn(T, on(f[M], v)) < 0 && (T = [-T[0], -T[1], -T[2]]), sn(A, T) >= -1e-4) {
      l = !0;
      continue;
    }
    const E = ka(a[y], s[y], g, r, i), N = ka(a[M], s[M], g, r, i);
    if (!E || !N)
      throw new Error("Could not locate crease side wall on thickened face.");
    const C = Me(g.pointAt(0)), D = Me(g.pointAt(1)), O = It(C, on(D, C), 0.5), I = gt(v, O) < 1e-5 * Math.max(1, gt(C, D)), k = I ? 2 : 9, _ = It(C, lt(Me(s[y].normalAt(C))), r * i), P = It(C, lt(Me(s[M].normalAt(C))), r * i), F = gt(Me(E.offsetEdge.pointAt(1)), _) < gt(Me(E.offsetEdge.pointAt(0)), _), R = gt(Me(N.offsetEdge.pointAt(1)), P) < gt(Me(N.offsetEdge.pointAt(0)), P), B = Na(E.offsetEdge, _, k), X = Na(N.offsetEdge, P, k), j = [];
    for (let Q = 0; Q < k; Q++) {
      const be = Q / (k - 1), fe = Me(g.pointAt(be)), z = lt(on(B[Q], fe)), G = lt(on(X[Q], fe));
      j.push(jh(fe, z, G, i));
    }
    const V = [...j].reverse(), J = I ? e.Line(j[0], j[1]) : e.Spline(...j), ne = I ? e.Line(V[0], V[1]) : e.Spline(...V);
    u.push({
      edge: g,
      fa: y,
      fb: M,
      wallA: E.wall,
      wallB: N.wall,
      offsetEdgeA: E.offsetEdge,
      offsetEdgeB: N.offsetEdge,
      revA: F,
      revB: R,
      mitreEdge: J,
      mitreEdgeRev: ne,
      p0: C,
      p1: D,
      pa0: B[0],
      pa1: B[k - 1],
      pb0: X[0],
      pb1: X[k - 1],
      m0: j[0],
      m1: j[k - 1]
    });
  }
  const h = /* @__PURE__ */ new Map();
  for (const g of u)
    for (const [x, y] of [[g.p0, 0], [g.p1, 1]]) {
      const M = bo(x);
      let v = h.get(M);
      v || (v = { pos: x, creases: [] }, h.set(M, v)), v.creases.push({ crease: g, end: y });
    }
  const d = (g, x) => {
    if (g.creases.length < 2) return null;
    const y = g.pos, M = /* @__PURE__ */ new Set(), v = [], A = /* @__PURE__ */ new Set(), S = (_, P) => {
      const F = bo(_);
      A.has(F) || (A.add(F), v.push({ pt: _, isMitre: P }));
    };
    for (const { crease: _, end: P } of g.creases)
      M.add(_.fa), M.add(_.fb), S(P === 0 ? _.pa0 : _.pa1, !1), S(P === 0 ? _.pb0 : _.pb1, !1), S(P === 0 ? _.m0 : _.m1, !0);
    if (v.length < 3) return null;
    const w = [...M].map((_) => lt(Me(s[_].normalAt(y))).map((P) => P * r)), T = lt(w.reduce((_, P) => It(_, P), [0, 0, 0])), E = Xh(y, w, i), N = Math.abs(T[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], C = lt(Is(T, N)), D = Is(T, C);
    v.sort((_, P) => {
      const F = on(_.pt, y), R = on(P.pt, y);
      return Math.atan2(sn(F, D), sn(F, C)) - Math.atan2(sn(R, D), sn(R, C));
    });
    const O = [], I = [];
    for (let _ = 0; _ < v.length; _++) {
      const P = v[_].pt, F = v[(_ + 1) % v.length].pt, R = ro(e, E, P, F);
      if (R && O.push(R), x) {
        const B = ro(e, y, P, F);
        B && I.push(B);
      }
    }
    if (!x) return O;
    const [k] = e.stitch(...O, ...I, { report: !0 });
    return k instanceof e.Part ? k : null;
  };
  if (!l && u.length > 0) {
    const g = [];
    for (const v of u)
      g.push(v.wallA, v.wallB);
    const x = (v) => g.some((A) => A.equals(v)), y = [];
    for (const v of a)
      for (const A of v.faces())
        x(A) || y.push(A.toShell());
    for (const v of u) {
      y.push(e.ruled(v.offsetEdgeA, v.revA ? v.mitreEdgeRev : v.mitreEdge)), y.push(e.ruled(v.revB ? v.mitreEdgeRev : v.mitreEdge, v.offsetEdgeB));
      for (const [A, S, w, T] of [
        [v.p0, v.pa0, v.pb0, v.m0],
        [v.p1, v.pa1, v.pb1, v.m1]
      ]) {
        const E = h.get(bo(A));
        if (!E || E.creases.length < 2) {
          const N = ro(e, A, S, T), C = ro(e, A, T, w);
          N && y.push(N), C && y.push(C);
        }
      }
    }
    for (const v of h.values()) {
      const A = d(v, !1);
      A && y.push(...A);
    }
    const [M] = e.stitch(...y, { tolerance: 1e-3, report: !0 });
    if (M instanceof e.Part) return M;
  }
  const p = [...a];
  for (const g of u) {
    const x = [
      g.wallA.toShell(),
      g.wallB.toShell(),
      e.ruled(g.offsetEdgeA, g.revA ? g.mitreEdgeRev : g.mitreEdge),
      e.ruled(g.revB ? g.mitreEdgeRev : g.mitreEdge, g.offsetEdgeB)
    ];
    for (const [M, v, A, S] of [
      [g.p0, g.pa0, g.pb0, g.m0],
      [g.p1, g.pa1, g.pb1, g.m1]
    ]) {
      const w = ro(e, M, v, S), T = ro(e, M, S, A);
      w && x.push(w), T && x.push(T);
    }
    const [y] = e.stitch(...x, { tolerance: 1e-3, report: !0 });
    y instanceof e.Part && p.push(y);
  }
  for (const g of h.values()) {
    const x = d(g, !0);
    x && p.push(x);
  }
  let m = p[0];
  const b = p.slice(1);
  for (; b.length; ) {
    let g = !1;
    for (let x = 0; x < b.length; x++)
      try {
        m = e.fuse(m, b[x]), b.splice(x, 1), g = !0;
        break;
      } catch {
      }
    if (!g) {
      m = e.fuse(m, ...b);
      break;
    }
  }
  return m;
}
function Pa(e, t, n) {
  const o = t.map((i) => ({ c: Me(i.center()), area: i.area })), s = Math.min(0.25 * Math.abs(n), 0.1), r = [];
  for (const i of e.faces()) {
    const a = Me(i.center()), c = i.area;
    o.some((u) => gt(a, u.c) < s && Math.abs(c - u.area) < 0.01 * Math.max(1, u.area)) || r.push(i.toShell());
  }
  return r;
}
function Hh(e, t, n, o) {
  return e.scope(() => {
    if (!o) return wr(e, t, n);
    const s = n / 2, r = wr(e, t, s, !0), i = wr(e, t, -s, !0), a = [...t.faces()], c = [...Pa(r, a, s), ...Pa(i, a, s)], [f] = e.stitch(...c, { tolerance: 1e-3, report: !0 });
    return f instanceof e.Part ? f : e.fuse(r, i);
  });
}
var Fo = (e) => [e.x, e.y, e.z], Ws = 1e5;
function il(e, t, n) {
  return !Array.isArray(t) || t.length < n || t.some((o) => !Array.isArray(o) || o.length !== t[0].length) || t[0].length < n ? U(`${e} needs at least ${n} x ${n} points, in rows of equal length.`) : (t.length * t[0].length > Ws && U(`${e} takes at most ${Ws.toLocaleString("en")} points.`), t.map((o) => o.map((s) => Te(Gt(`${e} points`, s)))));
}
function Kh({ sm: e, sheet: t }) {
  return {
    grid: (n, o = {}) => {
      const s = il("A surface grid", n, 4);
      return K("surface", () => t("surface", e.surface(s, { interpolate: o.interpolate ?? !0 })));
    },
    fitPoints: (n, o = {}) => {
      (!Array.isArray(n) || n.length < 4 || n.length > Ws) && U(`A point cloud needs from 4 to ${Ws.toLocaleString("en")} points.`);
      const s = n.map((i) => Te(Gt("Cloud points", i))), r = Wh(o);
      return K("surface", () => {
        const [i, a] = e.surface(s, { ...r, report: !0 }), c = { maxDistance: a.maxDistance, rmsDistance: a.rmsDistance, distances: [...a.distances] };
        return { sheet: t("surface", i), report: c };
      });
    },
    nurbs: (n) => {
      const o = Yh(n);
      return K("nurbsSurface", () => t("nurbsSurface", e.Shell.fromNurbs(o)));
    },
    ruled: (n, o) => K("ruled", () => e.scope(() => t("ruled", e.ruled(Ur(e, n), Ur(e, o))))),
    fill: (n, o = {}) => {
      (!Array.isArray(n) || !n.length) && U("A fill needs the curves around it.");
      const s = o.tangent ?? n.every((r) => "edgeIndices" in r);
      return K("fill", () => e.scope(() => t("fill", e.fill(n.flatMap((r) => rl(e, r)), { tangent: s }))));
    },
    facesOf: (n, o) => K("stitch", () => {
      const s = ir(ki(n), o), r = e.stitch(...s);
      return r instanceof e.Part && U("These faces close around a volume: they are a solid, not a sheet."), t("stitch", r);
    })
  };
}
function Wh({ controls: e, smoothing: t }) {
  const n = e === void 0 ? [] : typeof e == "number" ? [e] : [...e];
  return (n.some((o) => !Number.isInteger(o) || o < 4 || o > 64) || n.length > 2) && U("A fitted surface takes from 4 to 64 control points each way."), t !== void 0 && !(t >= 0 && t <= 1) && U("The smoothing must lie between 0 and 1."), { ...e === void 0 ? {} : { controls: typeof e == "number" ? e : [e[0], e[1]] }, ...t === void 0 ? {} : { smoothing: t } };
}
function Yh(e) {
  if (!e || !Array.isArray(e.degrees) || !Array.isArray(e.knots)) return U("NURBS surface data is { degrees, knots, points, weights }.");
  const t = il("A NURBS surface", e.points, 2), [n, o] = e.degrees;
  Br("A NURBS surface along u", e.knots[0], t.length, n), Br("A NURBS surface along v", e.knots[1], t[0].length, o);
  const s = e.weights ?? null;
  if (s) {
    (s.length !== t.length || s.some((r) => r.length !== t[0].length)) && U("A NURBS surface needs one weight per control point, in the same rows.");
    for (const r of s) _e("NURBS weights", ...r);
  }
  return { degrees: [n, o], knots: [[...e.knots[0]], [...e.knots[1]]], points: t, weights: s?.map((r) => [...r]) ?? null };
}
function qh({ sm: e, sheet: t, solid: n }) {
  return {
    stitch: (o, s = {}) => ((!Array.isArray(o) || !o.length) && U("Stitching needs at least one sheet."), s.tolerance !== void 0 && _e("Stitch tolerance", s.tolerance), K("stitch", () => {
      const [r, i] = e.stitch(...o.map(ft), { tolerance: s.tolerance ?? null, report: !0 }), a = { sewnEdges: i.sewnEdges, openEdges: i.openEdges, maxGap: i.maxGap, turnedFaces: i.turnedFaces, tolerance: i.tolerance };
      return r instanceof e.Part ? { kind: "solid", solid: Qt(r), report: a } : { kind: "sheet", sheet: t("stitch", r), report: a };
    })),
    fillet: (o, s, r, i = {}) => {
      _e("Surface fillet radius", r);
      const { radius2: a, shape: c = "round", sides: f = [1, 1], trim: u = !1 } = i;
      return c !== "round" && c !== "chamfer" && U("A surface fillet's shape must be 'round' or 'chamfer'."), a !== void 0 && (_e("Surface fillet radius2", a), c !== "chamfer" && U("Only a chamfer takes a second distance.")), (!Array.isArray(f) || f.length !== 2 || f.some((l) => l !== 1 && l !== -1)) && U("The sides of a surface fillet are 1 or -1, one per face."), K("surfaceFillet", () => t("surfaceFillet", e.surfaceFillet(ft(o), ft(s), r, { radius2: a ?? null, shape: c, sides: [f[0], f[1]], trim: u })));
    },
    thicken: (o, s, r = {}) => {
      ve("Sheet thickness", s), s === 0 && U("The sheet thickness must not be 0.");
      const i = r.both ?? !1;
      return K("thicken", () => {
        const a = ft(o);
        try {
          return n("thicken", e.thicken(a, s, { both: i }));
        } catch (c) {
          if ([...a.faces()].length < 2) throw c;
          try {
            return n("thicken", Hh(e, a, s, i));
          } catch {
            throw c;
          }
        }
      });
    },
    split: (o, s) => K("split", () => {
      const [r, i] = e.split(me(o), ft(s), "both");
      return [n("split", r), n("split", i)];
    }),
    trim: (o, s, r) => (r !== "outside" && r !== "inside" && U("Trim keeps the part 'outside' or 'inside' the solid."), K("trim", () => {
      const i = ft(o), a = me(s), c = r === "outside" ? e.cut(i, a) : e.intersect(i, a);
      return [...c.faces()].length || U(`Nothing of the sheet lies ${r} the solid.`), t("trim", c);
    }))
  };
}
function Zh({ sm: e }) {
  return {
    translate: (t, n) => (ve("Translation", ...n), K("translate", () => Lo(ft(t).translate(Te(n))))),
    rotate: (t, n, o, s = [0, 0, 0]) => {
      const r = $n("Rotation axis", n);
      return ve("Rotation angle and pivot", o, ...s), K("rotate", () => Lo(ft(t).rotate(new e.Axis(Te(s), r), o)));
    },
    mirror: (t, n, o = [0, 0, 0]) => {
      const s = $n("Mirror normal", n);
      return ve("Mirror origin", ...o), K("mirror", () => Lo(ft(t).mirror(new e.Plane(Te(o), void 0, s))));
    },
    scale: (t, n) => (ve("Scale factors", ...n), n.some((o) => o === 0) && U("A zero scale factor flattens the sheet."), K("scale", () => Lo(ft(t).scale(Te(n), [0, 0, 0]))))
  };
}
function Jh({ sm: e }, t) {
  const n = (o, s) => ir(ki(o), [s])[0];
  return {
    area: (o) => K("area", () => ft(o).area),
    // The box takes its points from faces, edges and vertices, which a sheet has as a solid does.
    bbox: (o) => K("bbox", () => Qc(ft(o))),
    problems: (o) => K("check", () => ft(o).check().map((s) => s.message)),
    topology: (o) => K("topology", () => e.scope(() => nl(ft(o)))),
    tessellate: (o, s = {}) => {
      const { tolerance: r, angle: i } = t(s);
      return K("mesh", () => e.scope(() => {
        const a = ft(o).mesh(r, i), c = Float64Array.from(a.vertices), f = Uint32Array.from(a.triangles);
        return { positions: c, normals: Wc(c, f), indices: f };
      }));
    },
    exportStep: (o, s = {}) => {
      const r = s.name ?? "sheet";
      return (typeof r != "string" || !r || r.length > 1e3) && U("The sheet name must have 1 to 1,000 characters."), K("toStep", () => e.toStep(ft(o), { name: r }));
    },
    nurbsOf: (o, s) => K("nurbs", () => {
      const r = n(o, s).nurbs();
      return { degrees: [r.degrees[0], r.degrees[1]], knots: [[...r.knots[0]], [...r.knots[1]]], points: r.points.map((i) => i.map(Fo)), weights: r.weights?.map((i) => [...i]) ?? null };
    }),
    curvatureAt: (o, s, r) => {
      const i = r === void 0 ? null : Te(Gt("Curvature point", r));
      return K("curvatureAt", () => {
        const a = n(o, s).curvatureAt(i);
        return { k1: a.k1, k2: a.k2, direction1: Fo(a.dir1), direction2: Fo(a.dir2), normal: Fo(a.normal), point: Fo(a.point), mean: a.mean, gaussian: a.gaussian };
      });
    }
  };
}
function Qh(e, t) {
  return { ...Kh(e), ...qh(e), ...Zh(e), ...Jh(e, t) };
}
var Jo = (e) => [e.x, e.y, e.z], ed = 0.44, _a = 0.11, td = (e, t) => Math.min(0.5, Math.max(0, (0.65 + 0.5 * Math.log10(e / t)) / 2));
function Uo(e) {
  return (typeof e != "number" || !(e >= 0 && e <= 1)) && U(`A K-factor lies between 0 and 1 (got ${String(e)}).`), e;
}
function al(e) {
  if (e === void 0) return null;
  if (typeof e == "number") return Uo(e);
  if (e === "din6935") return e;
  if (Array.isArray(e)) {
    const n = e;
    (!n.length || n.some((o) => !Array.isArray(o) || o.length !== 2)) && U("A K-factor table holds [radius / thickness, k] pairs.");
    for (const [o, s] of n)
      _e("K-factor table ratios", o), Uo(s);
    return n.map(([o, s]) => [o, s]);
  }
  const t = e?.byRadius;
  return !t || typeof t != "object" ? U("The K-factor must be a number, 'din6935', [radius / thickness, k] pairs or { byRadius }.") : new Map(Object.entries(t).map(([n, o]) => (_e("K-factor radii", Number(n)), [Number(n), Uo(o)])));
}
var Ca = (e) => e === void 0 ? {} : { kFactor: Uo(e) };
function Oa(e) {
  ve("Bend radius", e), e < _a && U(`The inside bend radius must be at least ${_a} mm.`);
}
function Fa(e, t) {
  try {
    return _i(e, t);
  } catch (n) {
    if (n instanceof RangeError) return U(n.message);
    throw n;
  }
}
var cl = (e) => ({
  angle: e.angle,
  radius: e.radius,
  thickness: e.thickness,
  kFactor: e.kFactor,
  length: e.length,
  allowance: e.allowance,
  axis: e.axis ? { origin: Jo(e.axis.origin), direction: Jo(e.axis.direction) } : null
});
function nd(e) {
  const t = e.line ?? U("The flat pattern gives a bend without a line.");
  return { ...cl(e), line: [Jo(t.start), Jo(t.end)], direction: e.direction === "down" ? "down" : "up" };
}
function Da(e, t) {
  return { kFactor: al(t.kFactor), fixed: t.fixedFace === void 0 ? null : ir(e, [t.fixedFace])[0] };
}
function od({ sm: e, solid: t }) {
  const n = (o, s, r) => {
    if (s && typeof s == "object" && "edgeIndex" in s) return Fa(o, [s.edgeIndex])[0];
    if (!Array.isArray(s) || s.length !== 2) return U("A fold line is two points or { edgeIndex }.");
    const [i, a] = s.map((f) => Te(Gt("Fold line points", f))), c = [a[0] - i[0], a[1] - i[1], a[2] - i[2]];
    return Math.hypot(...c) > 1e-9 || U("The two points of a fold line must differ."), r ? e.Line(i, a) : new e.Axis(i, c);
  };
  return {
    fold: (o, s, r, i) => {
      ve("Fold angle", r), (r === 0 || Math.abs(r) > 180) && U("The fold angle must lie between -180 and 180 degrees and not be 0."), Oa(i?.radius);
      const { radius: a, kFactor: c, partial: f = !1 } = i, u = i.fixed === void 0 ? null : Te(Gt("Fixed point", i.fixed));
      return K("fold", () => {
        const l = me(o);
        return t("fold", e.fold(l, n(l, s, f), r, { radius: a, ...Ca(c), fixed: u, partial: f }));
      });
    },
    flange: (o, s, r, i) => {
      _e("Flange length", r), Oa(i?.radius);
      const { radius: a, angle: c = 90, kFactor: f } = i;
      return ve("Flange angle", c), (c === 0 || Math.abs(c) >= 180) && U("The flange angle must lie between -180 and 180 degrees and not be 0."), K("flange", () => {
        const u = me(o), l = Fa(u, s);
        return t("flange", e.flange(u, l.length === 1 ? l[0] : new e.ShapeList(...l), r, { radius: a, angle: c, ...Ca(f) }));
      });
    }
  };
}
function sd(e, t) {
  const n = e.includes(`\r
`) ? `\r
` : `
`, o = e.split(n), s = [];
  for (let b = 0; b + 1 < o.length; b += 2) s.push([o[b], o[b + 1]]);
  const r = (b, g, x) => s[b]?.[0].trim() === g && (x === void 0 || s[b][1] === x), i = (b, g, x) => {
    for (let y = b; y < s.length; y++) if (r(y, g, x)) return y;
    throw new Error(`the DXF writer wrote no ${x}`);
  };
  let a = 0;
  for (let b = i(0, "2", "ENTITIES"); !r(b, "0", "ENDSEC"); b++) r(b, "8", "0") && (s[b][1] = t[a++] ?? "0");
  if (a !== t.length) throw new Error(`the DXF writer wrote ${a} bend lines of ${t.length}`);
  const c = i(0, "2", "LAYER"), f = i(c, "2", "0"), u = i(0, "9", "$HANDSEED") + 1;
  let l = f, h = f + 1;
  for (; !r(l, "0"); ) l--;
  for (; !r(h, "0"); ) h++;
  let d = parseInt(s[u][1], 16);
  const p = [...new Set(t)].flatMap((b) => s.slice(l, h).map(([g, x]) => [g, g.trim() === "5" ? (d++).toString(16).toUpperCase() : g.trim() === "2" ? b : x])), m = s.findIndex((b, g) => g > c && r(g, "70"));
  return s[m][1] = String(Number(s[m][1]) + new Set(t).size), s[u][1] = d.toString(16).toUpperCase(), s.splice(h, 0, ...p), s.flat().join(n) + n;
}
function rd({ sm: e, solid: t }) {
  return {
    bends: (n, o = {}) => K("bends", () => me(n).bends({ kFactor: al(o.kFactor) }).map(cl)),
    unfold: (n, o = {}) => K("unfold", () => {
      const s = me(n);
      return t("unfold", e.unfold(s, Da(s, o)));
    }),
    flatPattern: (n, o = {}) => K("flatPattern", () => {
      const s = me(n), r = e.flatPattern(s, Da(s, o)), i = Qt(r.part), a = mt(r.outline);
      return {
        solid: i,
        outline: a,
        bends: r.bends.map(nd),
        thickness: r.thickness,
        kFactor: r.kFactor,
        size: Jo(r.size),
        dispose: () => {
          i.dispose(), a.dispose();
        }
      };
    }),
    flatPatternDxf: (n, o = {}) => {
      const { unit: s = "mm", curves: r = "exact", bendLines: i = !0 } = o;
      return ["mm", "cm", "m", "inch", "ft"].includes(s) || U("The DXF unit must be mm, cm, m, inch or ft."), r !== "exact" && r !== "arcs" && U("DXF curves must be 'exact' or 'arcs'."), K("toDxf", () => e.scope(() => {
        const a = i ? n.bends : [], c = e.toDxf([We(n.outline).named("OUTLINE"), ...a.map((f) => e.Line(Te(f.line[0]), Te(f.line[1])))], { unit: s, curves: r });
        return a.length ? sd(c, a.map((f) => f.direction === "up" ? "BEND_UP" : "BEND_DOWN")) : c;
      }));
    }
  };
}
function id({ sm: e }) {
  const t = (n, o) => {
    _e("Bend angle, radius and thickness", n, o?.radius, o?.thickness);
    const { radius: s, thickness: r } = o;
    return { radius: s, thickness: r, kFactor: o.kFactor === "din6935" ? td(s, r) : Uo(o.kFactor ?? ed) };
  };
  return {
    bendAllowance: (n, o) => {
      const s = t(n, o);
      return K("bendAllowance", () => e.bendAllowance(n, s));
    },
    bendDeduction: (n, o) => {
      const s = t(n, o);
      return n >= 180 && U("A bend deduction exists below 180 degrees only."), K("bendDeduction", () => e.bendDeduction(n, s));
    }
  };
}
var ad = (e) => ({ ...od(e), ...rd(e), ...id(e) }), cd = 0.01, ld = 10, fd = "MIT AND Apache-2.0", Hn = 65536, Gr, io, ud = () => new URL("" + new URL("smlibwasm-Dzc0A-Ai.wasm", import.meta.url).href, import.meta.url);
async function hd(e) {
  if (e.wasmModule) return e.wasmModule;
  if (e.wasmBinary) return e.wasmBinary;
  const t = ud(), n = e.locateFile ? e.locateFile("smlibwasm.wasm", new URL(".", t).href) : t.href, o = !!globalThis.process?.versions?.node;
  if (n.startsWith("file:") || o && !/^[a-z]+:/i.test(n)) {
    const { readFile: r } = await import("../geometry.worker-y2DjmBj9.js").then(function(a) {
      return a.ed;
    }), { fileURLToPath: i } = await import("../geometry.worker-y2DjmBj9.js").then(function(a) {
      return a.ed;
    });
    return r(n.startsWith("file:") ? i(n) : n);
  }
  const s = await fetch(n);
  if (!s.ok) throw new Error(`fetching ${n}: ${s.status} ${s.statusText}`);
  return new Uint8Array(await s.arrayBuffer());
}
var un = { module: "a", name: "D" };
function dd(e, t, n) {
  const o = Math.floor(t / Hn);
  return (s, r) => {
    let i;
    const a = s[un.module], c = a?.[un.name];
    return a && typeof c == "function" && (a[un.name] = (f) => {
      i = f >>> 0;
      try {
        return c(f);
      } finally {
        i = void 0;
      }
    }), (async () => {
      if (!a || typeof c != "function") throw new Error(`the loader has no heap-resize import ${un.module}.${un.name} to hold the memory ceiling with`);
      const f = await hd(e), u = f instanceof WebAssembly.Module ? f : await WebAssembly.compile(f);
      if (!WebAssembly.Module.imports(u).some((p) => p.module === un.module && p.name === un.name && p.kind === "function"))
        throw new Error(`the module imports no function ${un.module}.${un.name}: it is not the pinned smlibwasm build`);
      const l = await WebAssembly.instantiate(u, s), h = Object.values(l.exports).find((p) => p instanceof WebAssembly.Memory);
      if (!h) throw new Error("the module exports no memory");
      if (h.buffer.byteLength > o * Hn) throw new Error(`the memory ceiling ${t} bytes is below the module's initial ${h.buffer.byteLength} bytes`);
      const d = h.grow.bind(h);
      Object.defineProperty(h, "grow", {
        configurable: !0,
        value: (p) => {
          const m = h.buffer.byteLength / Hn;
          if (i === void 0 || Math.ceil(i / Hn) > o || m >= o) throw new RangeError(`WebAssembly memory ceiling of ${o * Hn} bytes reached`);
          return d(Math.min(p, o - m));
        }
      }), r(l);
    })().catch((f) => n(f instanceof Error ? f : new Error(String(f)))), {};
  };
}
async function pd(e) {
  const { init: t } = await import("./chunk-WNM5TYC5-D_2oVo6v.js").then(function(r) {
    return r.c;
  }), { maxMemoryBytes: n, ...o } = e, s = { ...o };
  delete s.guardSeconds;
  try {
    if (n === void 0) return await t(s);
    (!(n > 0) || !Number.isFinite(n)) && U("maxMemoryBytes must be a positive number of bytes.");
    const r = Math.floor(n / Hn) * Hn;
    if (io)
      return r !== io.bytes && U(`The kernel was loaded with a memory ceiling of ${io.bytes} bytes; it loads once per process or worker.`), await io.loaded;
    let i = () => {
    };
    const a = new Promise((f, u) => {
      i = u;
    }), c = Promise.race([t({ instantiateWasm: dd(s, n, i) }), a]);
    io = { bytes: r, loaded: c };
    try {
      const f = await c;
      return Gr = r, f;
    } catch (f) {
      throw io = void 0, f;
    }
  } catch (r) {
    throw r instanceof L ? r : new L("invalid-input", `Could not load SMLib: ${r instanceof Error ? r.message : String(r)}`, { cause: r });
  }
}
var jr = (e) => {
  const t = e.tolerance ?? cd, n = e.angleDeg ?? ld;
  return _e("Tessellation tolerance and angle", t, n), { tolerance: t, angle: n };
};
function md({ sm: e, solid: t }) {
  return {
    box(n) {
      return _e("Box size", ...n), K("Box", () => t("Box", e.Box(n[0], n[1], n[2])));
    },
    cylinder(n, o) {
      return _e("Cylinder radius and height", n, o), K("Cylinder", () => t("Cylinder", e.Cylinder(n, o)));
    },
    cone(n, o, s) {
      return ve("Cone radii", n, o), _e("Cone height", s), (n < 0 || o < 0 || !(n > 0 || o > 0)) && U("Cone radii must be non-negative and not both zero."), K("Cone", () => t("Cone", n === o ? e.Cylinder(n, s) : e.Cone(n, o, s)));
    },
    sphere(n) {
      return _e("Sphere radius", n), K("Sphere", () => t("Sphere", e.Sphere(n)));
    },
    torus(n, o) {
      return _e("Torus radii", n, o), o >= n && U("The tube radius must be smaller than the major radius."), K("Torus", () => t("Torus", e.Torus(n, o)));
    },
    polyhedron(n, o) {
      (!Array.isArray(n) || n.length < 4 || !Array.isArray(o) || o.length < 4) && U("A polyhedron needs at least four points and four faces.");
      for (const s of n) ve("Polyhedron points", s[0], s[1], s[2]);
      for (const s of o) (!Array.isArray(s) || s.length < 3 || s.some((r) => !Number.isInteger(r) || r < 0 || r >= n.length)) && U("Polyhedron faces must index at least three existing points.");
      return K("stitch (polyhedron)", () => e.scope(() => {
        const s = Eh(n, o).map((i) => {
          const a = i.map((c) => Te(n[c]));
          return e.makeFace(e.Polyline(...a, a[0]));
        }), r = e.stitch(...s);
        return (!(r instanceof e.Part) || !r.isValid()) && U("The polyhedron faces do not close around a valid solid."), Qt(r);
      }));
    }
  };
}
function ll(e, t, n) {
  return (ch(t, n) ?? U("The loft sections cannot be matched vertex to vertex.")).map((s) => new e.Wire(s.map((r, i) => e.Line(Te(r), Te(s[(i + 1) % s.length])))));
}
var gd = 1e-6, Un = (e) => [e.x, e.y, e.z];
function bd(e, t) {
  const n = t.map((a, c) => yd(a, c));
  if (n.every((a) => a.every((c) => c.geomType === "line")))
    return ll(e, n.map((a) => a.map((c) => Un(c.start))), "closest");
  if (n.some((a) => a.length !== n[0].length))
    throw new L("unsupported", `Loft pairing 'closest' matches sections with different edge counts (${n.map((a) => a.length).join(", ")}) only when every edge is straight; these have curved edges. Use pairing 'authored', or give the sections equal edge counts.`);
  const o = (a) => a.some((c, f) => {
    const u = a[(f + a.length - 1) % a.length].tangentAt(1), l = c.tangentAt(0);
    return Math.acos(Math.max(-1, Math.min(1, u.x * l.x + u.y * l.y + u.z * l.z))) > gd;
  });
  if (!n.some(o)) return;
  const s = n.map((a) => ({ pos: wd(a), axis: [0, 0, 1] })), r = Jc(n.map((a) => a.map((c) => Un(c.start))), s), i = t.map((a) => !!Xs(a.profile));
  return n.map((a, c) => {
    const { start: f, forward: u } = r[c], l = a.length, h = Array.from({ length: l }, (d, p) => u ? a[(f + p) % l] : a[((f - 1 - p) % l + l) % l]);
    return new e.Wire(h.map((d) => {
      const [p, m] = u ? [d.start, d.end] : [d.end, d.start];
      if (d.geomType === "line") return e.Line(Un(p), Un(m));
      if (d.geomType === "circle") return e.ThreePointArc(Un(p), Un(d.pointAt(0.5)), Un(m));
      if (u && i[c]) return d;
      throw new L("unsupported", `Loft pairing 'closest' would run section ${c + 1} ${u ? "from another vertex" : "the other way round"}, and it has a ${d.geomType} edge, which this kernel re-starts only as drawn in a path profile; it re-starts lines and circular arcs. Use pairing 'authored', or draw the section from the vertex and in the direction it pairs with.`);
    }));
  });
}
function yd(e, t) {
  const n = (i) => {
    throw new L("unsupported", `Loft pairing 'closest' needs single-outline sections; section ${t + 1} ${i}. Use pairing 'authored' for it.`);
  };
  let o = Xs(e.profile);
  if (!o) {
    const i = [...We(e.profile).faces()];
    i.length !== 1 && n(`has ${i.length} regions`), [...i[0].innerWires()].length && n("has holes"), o = i[0].outerWire();
  }
  const s = [...o.translate(Te(e.at)).edges()], r = (i, a) => Math.hypot(i.x - a.x, i.y - a.y, i.z - a.z) <= 1e-7;
  for (let i = 0; i < s.length; i++) {
    const a = s[i], c = s[(i + 1) % s.length];
    r(a.end, c.start) || n("is not one closed chain of edges"), a.isClosed && s.length > 1 && n("has a closed edge among others");
  }
  return s;
}
function wd(e) {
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
function xd(e) {
  const { sm: t, solid: n } = e;
  return {
    extrude(o, s) {
      return _e("Extrusion height", s), K("extrude", () => n("extrude", t.extrude(We(o), s)));
    },
    revolve(o, s) {
      return ve("Revolution angle", s), (s === 0 || Math.abs(s) > 360) && U("Revolution angle must be in (0, 360] degrees in magnitude."), K("revolve", () => t.scope(() => {
        const r = We(o).rotate(t.Axis.X, 90), i = t.revolve(r, t.Axis.Z, Math.abs(s));
        return n("revolve", s < 0 ? i.mirror(new t.Plane([0, 0, 0], void 0, [0, 1, 0])) : i);
      }));
    },
    loft(o, s = {}) {
      (!Array.isArray(o) || o.length < 2) && U("A loft needs at least two sections.");
      for (const i of o) ve("Loft section position", ...i.at);
      const r = s.pairing ?? "authored";
      return r !== "authored" && r !== "closest" && U(`Unknown loft pairing '${String(r)}' (authored or closest).`), K("loft", () => t.scope(() => {
        const i = !!s.ruled, a = o.map((l) => ga(l.profile)?.length), c = a.some((l) => l !== a[0]);
        if (a.every((l) => l !== void 0) && (c || r === "closest"))
          return n("loft", t.loft(ll(t, o.map((l) => ga(l.profile).map((h) => [h[0] + l.at[0], h[1] + l.at[1], h[2] + l.at[2]])), r), { ruled: i }));
        if (r === "closest") {
          const l = bd(t, o);
          if (l) return n("loft", t.loft(l, { ruled: i }));
        }
        const u = (o.every((l) => Xs(l.profile)) ? o.map((l) => Xs(l.profile).translate(Te(l.at))) : void 0) ?? o.map((l) => We(l.profile).translate(Te(l.at)));
        return n("loft", t.loft(u, { ruled: i }));
      }));
    },
    sweep: (o, s, r = {}) => Dh(e, o, s, r)
  };
}
function Md({ sm: e, solid: t }) {
  return {
    union: (n, ...o) => K("fuse", () => t("fuse", o.length ? e.fuse(me(n), ...o.map(me)) : me(n))),
    subtract: (n, ...o) => K("cut", () => t("cut", o.length ? e.cut(me(n), ...o.map(me)) : me(n))),
    intersect: (n, ...o) => K("intersect", () => t("intersect", o.length ? e.intersect(me(n), ...o.map(me)) : me(n))),
    splitByPlane: (n, o, s) => {
      const r = $n("Split normal", o);
      return ve("Split offset", s), K("split", () => {
        const [i, a] = e.split(me(n), new e.Plane([r[0] * s, r[1] * s, r[2] * s], void 0, r), "both");
        return [t("split", i), t("split", a)];
      });
    },
    translate: (n, o) => (ve("Translation", ...o), K("translate", () => Qt(me(n).translate(Te(o))))),
    rotate: (n, o, s, r = [0, 0, 0]) => {
      const i = $n("Rotation axis", o);
      return ve("Rotation angle and pivot", s, ...r), K("rotate", () => Qt(me(n).rotate(new e.Axis(Te(r), i), s)));
    },
    mirror: (n, o, s = [0, 0, 0]) => {
      const r = $n("Mirror normal", o);
      return ve("Mirror origin", ...s), K("mirror", () => Qt(me(n).mirror(new e.Plane(Te(s), void 0, r))));
    },
    scale: (n, o) => (ve("Scale factors", ...o), o.some((s) => s === 0) && U("A zero scale factor flattens the solid."), K("scale", () => Qt(me(n).scale(Te(o), [0, 0, 0]))))
  };
}
function vd(e) {
  const { sm: t, solid: n, face: o, faces: s } = e, r = (i, a) => {
    if (a === "all") return i.edges();
    if (a && typeof a == "object" && "edgeIndices" in a) {
      Array.isArray(a.edgeIndices) || U("edgeIndices must be an array of edge indices.");
      try {
        return _i(i, a.edgeIndices);
      } catch (c) {
        throw c instanceof RangeError && U(c.message), c;
      }
    }
    return o(i, a).edges();
  };
  return {
    fillet: (i, a, c = "all", f) => (typeof a == "number" ? _e("Fillet radius", a) : a && typeof a == "object" && "start" in a && "end" in a ? (_e("Fillet start radius", a.start), _e("Fillet end radius", a.end)) : U("Fillet radius must be a positive number or { start, end }."), f?.setback !== void 0 && _e("Fillet setback", f.setback), K("fillet", () => n("fillet", f ? t.fillet(r(me(i), c), a, f) : t.fillet(r(me(i), c), a)))),
    chamfer: (i, a, c = "all", f) => (_e("Chamfer distance", a), f && $d(f), K("chamfer", () => {
      const u = me(i), l = r(u, c);
      return f ? n("chamfer", t.chamfer(l, a, { length2: f.distance2 ?? null, angle: f.angle ?? null, reference: s(u, f.reference) })) : n("chamfer", t.chamfer(l, a));
    })),
    draft: (i, a, c, f) => {
      ve("Draft angle", c), (c === 0 || Math.abs(c) >= 90) && U("The draft angle must lie between -90 and 90 degrees and not be 0.");
      const u = $n("Pull direction", f?.normal), l = Gt("Neutral plane origin", f.origin);
      return K("draft", () => {
        const h = me(i), d = s(h, a);
        return d.length || U("Select at least one face."), n("draft", t.draft(h, d, c, new t.Plane(Te(l), void 0, u)));
      });
    },
    topology: (i) => K("topology", () => t.scope(() => nl(me(i)))),
    nameFaces: (i, a) => ((!Array.isArray(a) || a.some((c) => c !== null && typeof c != "string")) && U("Face names must be strings or null."), K("named", () => {
      try {
        return n("named", Nh(me(i), a));
      } catch (c) {
        throw c instanceof RangeError && U(c.message), c;
      }
    })),
    shell: (i, a, c = [], f = {}) => {
      _e("Shell thickness", a);
      const { direction: u = "inward", corners: l } = f;
      return u !== "inward" && u !== "outward" && U("The shell direction must be 'inward' or 'outward'."), l !== void 0 && l !== "round" && l !== "sharp" && U("Shell corners must be 'round' or 'sharp'."), K("shell", () => {
        const h = me(i), d = s(h, c);
        return n("shell", t.shell(h, a, d.length ? d : null, { outward: u === "outward", corners: l ?? null }));
      });
    },
    removeFillets: (i, a, c = {}) => {
      const { partial: f = !1 } = c;
      return typeof f != "boolean" && U("removeFillets partial option must be a boolean."), K("removeFillets", () => {
        const u = me(i), l = a === void 0 ? null : s(u, a);
        return l && !l.length && U("Select at least one fillet face."), n("removeFillets", t.removeFillets(u, l, { partial: f }));
      });
    },
    removeFaces: (i, a, c = {}) => {
      const { partial: f = !1 } = c;
      return typeof f != "boolean" && U("removeFaces partial option must be a boolean."), K("removeFaces", () => {
        const u = me(i), l = s(u, a);
        return l.length || U("Select at least one face."), n("removeFaces", t.removeFaces(u, l, { partial: f }));
      });
    }
  };
}
function $d(e) {
  e.distance2 === void 0 == (e.angle === void 0) && U("An asymmetric chamfer takes either distance2 or angle."), e.distance2 !== void 0 && _e("Chamfer distance2", e.distance2), e.angle !== void 0 && !(e.angle > 0 && e.angle < 90) && U("The chamfer angle must lie between 0 and 90 degrees."), e.reference || U("An asymmetric chamfer needs the reference face its distance is measured on.");
}
function Ed({ sm: e }) {
  return {
    volume: (t) => K("volume", () => me(t).volume),
    area: (t) => K("area", () => me(t).area),
    // Not SMLib's bbox(): it misses interior extremes of some rotated spheres (see bbox.ts).
    bbox: (t) => K("bbox", () => Qc(me(t))),
    massProperties: (t) => K("massProperties", () => {
      const n = me(t).massProperties(1), o = n.inertia, s = (c, f) => (o[c][f] + o[f][c]) / 2, r = [[o[0][0], s(0, 1), s(0, 2)], [s(0, 1), o[1][1], s(1, 2)], [s(0, 2), s(1, 2), o[2][2]]], { values: i, vectors: a } = nh(r);
      return { volume: n.volume, centroid: [n.center.x, n.center.y, n.center.z], inertia: r, principalMoments: i, principalAxes: a };
    }),
    isValid: (t) => K("isValid", () => me(t).isValid()),
    solidCount: (t) => K("solids", () => e.scope(() => me(t).solids().length)),
    components: (t) => K("solids", () => [...me(t).solids()].map(Qt))
  };
}
var Ci = () => {
}, Ra = 1e3, Sd = "ISO-10303-21", Td = /END-ISO-10303-21;\s*$/;
function Ad(e) {
  let t = e.length;
  for (; t > 0 && (e.charCodeAt(t - 1) === 0 || e.charCodeAt(t - 1) === 26); ) t--;
  return e.slice(0, t);
}
function fl(e) {
  if (typeof e == "string") return e;
  if (e instanceof Uint8Array) {
    let t = "";
    for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
    return t;
  }
  return U("STEP input must be text or bytes (a Uint8Array).");
}
function Id(e, t, n) {
  const o = fl(t);
  o.length || U("STEP input must not be empty."), o.replace(/^\uFEFF|^\xEF\xBB\xBF/, "").trimStart().startsWith(Sd) || U("This is not a STEP file: it does not start with ISO-10303-21."), Td.test(Ad(o)) || U("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).");
  const s = [];
  let r;
  e.setWarningHandler((u) => {
    s.push(String(u));
  });
  try {
    r = e.fromStep(o, { strict: !0 });
  } catch (u) {
    const l = u instanceof Error ? u.message : String(u);
    throw u instanceof e.KernelError ? new L("kernel-failure", `SMLib fromStep failed: ${l}`, { cause: u }) : u instanceof e.ModelingError ? new L("unsupported", /holds no B-rep/.test(l) ? "The STEP file holds no solid (no B-rep body)." : `The STEP file cannot be read exactly: ${l.replace(/^import STEP: /, "")}`, { cause: u }) : new L("invalid-input", `The STEP file is malformed: ${l}`, { cause: u });
  } finally {
    e.setWarningHandler(Ci);
  }
  const i = Array.isArray(r) ? [...r] : [r], a = () => i.forEach((u) => u?.dispose?.());
  try {
    if (!i.length) throw new L("unsupported", "The STEP file holds no solid (no B-rep body).");
    if (i.length > n) throw new L("unsupported", `The STEP file holds ${i.length} bodies; at most ${n} can be imported.`);
    const u = (l, h) => l.name ? `body ${h + 1} ('${l.name}')` : `body ${h + 1}`;
    i.forEach((l, h) => {
      if (!(l instanceof e.Part)) {
        const m = l instanceof e.Shell ? "an open surface (a sheet), not a closed solid" : `not a solid (${l?.constructor?.name ?? typeof l})`;
        throw new L("unsupported", `The STEP file's ${u(l, h)} is ${m}.`);
      }
      const d = K("isValid", () => l.isValid()), p = d ? K("volume", () => l.volume) : 0;
      if (!d || !(p > 0)) throw new L("unsupported", `The STEP file's ${u(l, h)} is not a valid closed solid, even after repair.`);
    });
  } catch (u) {
    throw a(), u;
  }
  const c = i.map((u) => {
    const l = u.color;
    return { solid: Qt(u), name: typeof u.name == "string" && u.name ? u.name : null, color: l ? [Number(l[0]), Number(l[1]), Number(l[2])] : null, occurrence: null, instanceOf: null, placement: null };
  });
  let f = "unknown";
  try {
    const u = Xu(o);
    u.bodies.length === c.length && u.names.every((l, h) => l === c[h].name) ? (c.forEach((l, h) => {
      l.occurrence = u.bodies[h];
    }), f = u.assembly ? "assembly" : "flat", Dd(e, i, u.solids, c, s)) : s.push(`The product structure was not kept: it lists ${u.bodies.length} bodies where the reader built ${c.length}, or names them differently; the bodies are imported without it.`);
  } catch (u) {
    s.push(`The product structure was not kept: ${u instanceof Error ? u.message : String(u)}.`);
  }
  return { bodies: c, notes: s, structure: f };
}
var kd = (e) => (e instanceof Error ? e.message : String(e)).replace(/^fromBrep: /, "");
function Nd(e) {
  return String.fromCharCode(...e.subarray(0, 512)).includes("CASCADE Topology");
}
function za(e, t, n) {
  const o = [];
  let s;
  e.setWarningHandler((c) => {
    o.push(String(c).replace(/^fromBrep: /, ""));
  });
  try {
    s = e.fromBrep(t, { strict: !0, check: !0, heal: n });
  } finally {
    e.setWarningHandler(Ci);
  }
  const r = Array.isArray(s) ? [...s] : [s], i = r.filter((c) => c instanceof e.Part);
  r.filter((c) => !(c instanceof e.Part)).forEach((c) => c?.dispose?.());
  const a = i.filter((c) => K("isValid", () => c.isValid()) && K("volume", () => c.volume) > 0).length;
  return { parts: i, valid: a, shells: r.length - i.length, notes: o };
}
function Pd(e, t) {
  const n = kd(t);
  return t instanceof e.KernelError ? new L("kernel-failure", `SMLib fromBrep failed: ${n}`, { cause: t }) : t instanceof e.ModelingError ? new L("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : /holds no solid, shell or face/.test(n) ? new L("unsupported", "The .brep file holds no faces (only wires, edges or points).", { cause: t }) : /has no "CASCADE Topology" banner/.test(n) ? new L("invalid-input", 'This is not a .brep file: it has no "CASCADE Topology" banner.', { cause: t }) : /the shape is broken/.test(n) ? new L("unsupported", `The .brep file cannot be read exactly: ${n}`, { cause: t }) : new L("invalid-input", `The .brep file is malformed: ${n}`, { cause: t });
}
function _d(e, t, n) {
  typeof t != "string" && !(t instanceof Uint8Array) && U(".brep input must be text or bytes (a Uint8Array)."), t.length || U("The .brep file is empty.");
  let o = t;
  try {
    typeof t == "string" ? o = pa(t) : Nd(t) && (o = pa(fl(t)));
  } catch (l) {
    throw l instanceof An ? new L("invalid-input", `The .brep file is malformed: ${l.message}.`, { cause: l }) : l;
  }
  const s = (l) => l.forEach((h) => h.dispose());
  let r, i;
  try {
    r = za(e, o, !1);
  } catch (l) {
    i = Pd(e, l);
  }
  if (i ? /cannot be read exactly: the shape is broken/.test(i.message) : r.shells > 0 || r.valid < r.parts.length) {
    let l;
    try {
      l = za(e, o, !0);
    } catch {
    }
    const h = r ? { parts: r.parts.length, valid: r.valid, shells: r.shells } : { parts: 0, valid: 0, shells: 0 };
    if (l && l.valid === l.parts.length && l.parts.length >= h.parts && l.valid > h.valid && l.parts.length + l.shells >= h.parts + h.shells) {
      r && s(r.parts);
      const d = i ? `refused it (${i.message.replace(/^The \.brep file cannot be read exactly: /, "")})` : `gave ${h.valid} valid solids, ${h.parts - h.valid} invalid and ${h.shells} shells`;
      l.notes.unshift(`Read with the kernel's healer: the reader alone ${d}; healed, ${l.valid} valid solids and ${l.shells} shells.`), r = l, i = void 0;
    } else l && s(l.parts);
  }
  if (i) throw i;
  const { parts: c, shells: f, notes: u } = r;
  try {
    if (c.length > n) throw new L("unsupported", `The .brep file holds ${c.length} solids; at most ${n} can be imported.`);
    c.forEach((l, h) => {
      const d = K("isValid", () => l.isValid()), p = d ? K("volume", () => l.volume) : 0;
      if (!d || !(p > 0)) throw new L("unsupported", `The .brep file's solid ${h + 1} is not a valid closed solid.`);
    });
  } catch (l) {
    throw s(c), l;
  }
  return { bodies: c.map((l) => ({ solid: Qt(l) })), sheets: f, notes: u };
}
function Cd(e, t) {
  const n = () => U(`The placement of STEP body ${t + 1} must be { rotation: 3 rows of 3 numbers, proper and orthonormal, translation: [x, y, z] }.`);
  (!e || typeof e != "object" || !Array.isArray(e.rotation) || e.rotation.length !== 3 || !Array.isArray(e.translation) || e.translation.length !== 3) && n();
  const o = e.rotation;
  (o.some((r) => !Array.isArray(r) || r.length !== 3 || r.some((i) => typeof i != "number" || !Number.isFinite(i))) || e.translation.some((r) => typeof r != "number" || !Number.isFinite(r))) && n();
  for (let r = 0; r < 3; r++) for (let i = 0; i < 3; i++) {
    const a = o[0][r] * o[0][i] + o[1][r] * o[1][i] + o[2][r] * o[2][i];
    Math.abs(a - (r === i ? 1 : 0)) > 1e-9 && n();
  }
  return o[0][0] * (o[1][1] * o[2][2] - o[1][2] * o[2][1]) - o[0][1] * (o[1][0] * o[2][2] - o[1][2] * o[2][0]) + o[0][2] * (o[1][0] * o[2][1] - o[1][1] * o[2][0]) < 0 && n(), e;
}
var xr = (e) => (Object.is(e, -0) ? 0 : e).toPrecision(17).replace("e", "E"), Od = (e) => `'${e.replace(/'/g, "''")}'`;
function Fd(e, t, n) {
  const s = K("toStep", () => e.scope(() => {
    const d = /* @__PURE__ */ new Map(), p = t.map(({ part: m, name: b, color: g, solid: x }) => {
      let y = d.get(x);
      if (!y) {
        let M = b === void 0 ? m : m.named(b);
        g !== void 0 && (M = M.colored([g[0], g[1], g[2]])), d.set(x, y = M);
      }
      return y;
    });
    return e.toStep(p, { name: n ?? "assembly", assembly: !0 });
  })).split(`
`), r = /^#(\d+)=(.*);$/, i = /* @__PURE__ */ new Map();
  let a = 0;
  s.forEach((d, p) => {
    const m = r.exec(d);
    m && (i.set(Number(m[1]), p), a = Math.max(a, Number(m[1])));
  });
  const c = s.lastIndexOf("ENDSEC;"), f = [], u = [];
  if (s.forEach((d, p) => {
    /^#\d+=ITEM_DEFINED_TRANSFORMATION\(/.test(d) ? f.push(p) : /^#\d+=NEXT_ASSEMBLY_USAGE_OCCURRENCE\(/.test(d) && u.push(p);
  }), f.length !== t.length || u.length !== t.length || c < 0)
    throw new L("kernel-failure", `exportStep: the assembly writer wrote ${f.length} placements for ${t.length} bodies.`);
  const l = [], h = (d) => (l.push(`#${++a}=${d};`), a);
  return t.forEach((d, p) => {
    const m = d.placement;
    if (m) {
      const b = /,#(\d+)\);$/.exec(s[f[p]]), g = b ? i.get(Number(b[1])) : void 0;
      if (g === void 0 || !/^#\d+=AXIS2_PLACEMENT_3D\(/.test(s[g])) throw new L("kernel-failure", "exportStep: unexpected assembly placement.");
      const x = m.rotation, y = m.translation, M = h(`CARTESIAN_POINT('',(${y.map(xr).join(",")}))`), v = h(`DIRECTION('',(${[x[0][2], x[1][2], x[2][2]].map(xr).join(",")}))`), A = h(`DIRECTION('',(${[x[0][0], x[1][0], x[2][0]].map(xr).join(",")}))`);
      s[g] = s[g].replace(/=AXIS2_PLACEMENT_3D\(.*\);$/, `=AXIS2_PLACEMENT_3D('',#${M},#${v},#${A});`);
    }
    d.name !== void 0 && (s[u[p]] = s[u[p]].replace(/^(#\d+=NEXT_ASSEMBLY_USAGE_OCCURRENCE\('[^']*',)'(?:[^']|'')*'/, (b, g) => g + Od(d.name)));
  }), s.splice(c, 0, ...l), s.join(`
`);
}
function Dd(e, t, n, o, s) {
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = new Set(n.filter((u, l) => n.indexOf(u) !== l)), c = (u) => {
    let l = i.get(u);
    return l || (l = K("massProperties", () => e.scope(() => {
      const h = t[u], d = h.massProperties(1), p = d.inertia;
      return {
        vertices: [...h.vertices()].map((m) => {
          const b = m.point;
          return [b.x, b.y, b.z];
        }),
        edges: h.edges().length,
        faces: h.faces().length,
        volume: d.volume,
        centroid: [d.center.x, d.center.y, d.center.z],
        inertia: [0, 1, 2].map((m) => [0, 1, 2].map((b) => (p[m][b] + p[b][m]) / 2))
      };
    })), i.set(u, l)), l;
  };
  let f = 0;
  n.forEach((u, l) => {
    if (!a.has(u)) return;
    const h = r.get(u);
    if (h === void 0) {
      r.set(u, l);
      return;
    }
    const d = th(c(h), c(l));
    d ? (o[l].instanceOf = h, o[l].placement = d) : f++;
  }), f && s.push(`${f} occurrences of repeated parts are not placed copies of their first occurrence on the geometry (mirrored, or read differently); they are imported as bodies of their own.`);
}
var La = 1e3;
function Ba(e, t) {
  if (e !== void 0)
    return (typeof e != "string" || !e.length || e.length > La || [...e].some((n) => n.charCodeAt(0) < 32 || n.charCodeAt(0) === 127)) && U(`${t} must be a non-empty string of at most ${La} characters without control characters.`), e;
}
function Rd(e, t, n) {
  (!n || typeof n != "object") && U("exportStep options must be an object.");
  const o = Ba(n.product, "The STEP product name");
  if (!Array.isArray(t)) {
    const i = me(t);
    return K("toStep", () => e.toStep(i, o === void 0 ? {} : { name: o }));
  }
  const s = t;
  s.length || U("exportStep needs at least one body.");
  const r = s.map((i, a) => {
    (!i || typeof i != "object") && U(`exportStep body ${a + 1} must be { solid, name?, color? }.`);
    const c = me(i.solid), f = Ba(i.name, `The name of STEP body ${a + 1}`), u = i.color;
    u !== void 0 && (!Array.isArray(u) || u.length !== 3 || u.some((h) => typeof h != "number" || !(h >= 0 && h <= 1))) && U(`The colour of STEP body ${a + 1} must be [r, g, b] with each from 0 to 1.`);
    const l = i.placement === void 0 ? void 0 : Cd(i.placement, a);
    return { part: c, name: f, color: u, placement: l, solid: i.solid };
  });
  return r.some((i) => i.placement !== void 0) ? Fd(e, r, o) : K("toStep", () => e.scope(() => {
    const i = r.map(({ part: c, name: f, color: u }) => {
      let l = f === void 0 ? c : c.named(f);
      return u !== void 0 && (l = l.colored([u[0], u[1], u[2]])), l;
    }), a = o ?? (r.length === 1 ? r[0].name : void 0);
    return e.toStep(i, a === void 0 ? {} : { name: a });
  }));
}
function zd({ sm: e, solid: t }) {
  return {
    tessellate: (n, o = {}) => {
      const { tolerance: s, angle: r } = jr(o);
      return K("mesh", () => e.scope(() => {
        const i = me(n).mesh(s, r), a = Float64Array.from(i.vertices), c = Uint32Array.from(i.triangles);
        return { positions: a, normals: Wc(a, c), indices: c };
      }));
    },
    exportStl: (n, o = {}) => {
      const { tolerance: s, angle: r } = jr(o);
      return K("toStl", () => e.toStl(me(n), { tolerance: s, angle: r }));
    },
    exportStep: (n, o = {}) => Rd(e, n, o),
    importStep: (n) => ((typeof n != "string" || !n.length) && U("STEP input must be non-empty text."), K("fromStep", () => {
      const o = e.fromStep(n);
      if (Array.isArray(o) && o.length && o.every((s) => s instanceof e.Part)) {
        const s = o;
        return t("fromStep", s.length === 1 ? s[0] : e.fuse(s[0], ...s.slice(1)));
      }
      return t("fromStep", o);
    })),
    importStepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? Ra;
      return (!Number.isInteger(s) || s < 1) && U("maxBodies must be a positive whole number."), Id(e, n, s);
    },
    importBrepBodies: (n, o = {}) => {
      const s = o.maxBodies ?? Ra;
      return (!Number.isInteger(s) || s < 1) && U("maxBodies must be a positive whole number."), _d(e, n, s);
    }
  };
}
async function Ld(e = {}) {
  const t = await pd(e);
  e.guardSeconds !== void 0 && (e.guardSeconds >= 0 || U("guardSeconds must be 0 or more."), t.setGuardSeconds(e.guardSeconds)), t.setWarningHandler(Ci);
  const n = sh(t);
  return {
    name: "@classcad/smlibwasm",
    version: t.version,
    licence: fd,
    profile: Gh(t),
    ...md(n),
    ...xd(n),
    ...Md(n),
    ...vd(n),
    sheet: Qh(n, jr),
    sheetMetal: ad(n),
    ...Ed(n),
    ...zd(n),
    memory: () => {
      const o = t.memoryUsage();
      return { used: o.used, heap: o.heap, handles: o.handles };
    },
    scope: (o) => t.scope(o),
    setGuardSeconds: (o) => (Number(o) >= 0 || U("The guard must be 0 or more seconds."), t.setGuardSeconds(o)),
    guardSeconds: () => t.GUARD_SECONDS,
    ...Gr !== void 0 ? { maxMemoryBytes: Gr } : {}
  };
}
const ul = "@crispcad/exact-kernel", hl = "0.1.21", dl = "smlib", pl = Object.freeze({ id: dl, package: ul, version: hl }), Bd = 1e-6, ml = (e, t) => e ? t && t.d < e.d - Bd ? t : e : t, Ud = (e, t) => e && { d: e.d, id: t + e.id, ...e.corner ? { corner: t + e.corner } : {} };
function gl(e, t, n) {
  const o = n[0] - t[0], s = n[1] - t[1], r = o * o + s * s, i = r ? ((e[0] - t[0]) * o + (e[1] - t[1]) * s) / r : 0, a = Math.max(0, Math.min(1, i));
  return { d: Math.hypot(e[0] - t[0] - a * o, e[1] - t[1] - a * s), corner: a !== i || a === 0 || a === 1 };
}
function Gd(e, t, n, o) {
  const [s, r] = t, i = n[0] - s, a = n[1] - r, c = o[0] - s, f = o[1] - r, u = 2 * (i * f - a * c);
  if (Math.abs(u) < 1e-12)
    return gl(e, t, o);
  const l = s + (f * (i * i + a * a) - a * (c * c + f * f)) / u, h = r + (i * (c * c + f * f) - c * (i * i + a * a)) / u, d = Math.hypot(s - l, r - h), p = (y) => Math.atan2(y[1] - h, y[0] - l), m = (y) => (y % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), b = p(t), g = m(p(n) - b) < m(p(o) - b), x = (y) => m(g ? p(y) - b : b - p(y));
  return x(e) <= x(o) ? { d: Math.abs(Math.hypot(e[0] - l, e[1] - h) - d), corner: !1 } : { d: Math.min(Math.hypot(e[0] - t[0], e[1] - t[1]), Math.hypot(e[0] - o[0], e[1] - o[1])), corner: !0 };
}
const Zn = (e, t = "", n) => (o) => {
  let s;
  const r = e.length;
  for (let i = 0; i < r; i++) {
    const a = e[i], c = e[(i + 1) % r], f = n?.[i] ?? 0, { d: u, corner: l } = f ? Gd(o, a, Dc(e[i], e[(i + 1) % r], f), c) : gl(o, a, c), h = Math.hypot(o[0] - a[0], o[1] - a[1]) <= Math.hypot(o[0] - c[0], o[1] - c[1]) ? i : (i + 1) % r;
    s = ml(s, { d: u, id: `${t}${i}.${r}`, ...l ? { corner: `${t}${h}.${r}` } : {} });
  }
  return s;
}, Vr = (e, t, n) => (o) => ({ d: Math.abs(Math.hypot(o[0] - e, o[1] - t) - n), id: "c" }), Ns = (e) => (t, n) => e.reduce((o, { source: s, prefix: r }) => ml(o, Ud(s(t, n), r)), void 0);
function Ys(e, t) {
  const n = e.profile, o = t;
  switch (n.kind) {
    case "rectangle": {
      const s = o(n.width) / 2, r = o(n.depth) / 2;
      return Zn([[-s, -r], [s, -r], [s, r], [-s, r]], "s");
    }
    case "circle":
      return Vr(n.center?.[0] ?? 0, n.center?.[1] ?? 0, o(n.radius));
    case "outline":
      return Zn(n.points, "s", n.bulges);
    case "region":
      return Ns(n.loops.map((s, r) => ({ prefix: `l${r}.${n.loops.length}.`, source: s.kind === "circle" ? Vr(o(s.center[0]), o(s.center[1]), o(s.radius)) : Zn(s.points, "s", s.bulges) })));
    default:
      return () => {
      };
  }
}
const bl = (e) => Zn(e, "s"), jd = (e, t) => (n, o) => e([n[0] - t, n[1]], o && [[o[0][0] - t, o[0][1]], [o[1][0] - t, o[1][1]]]);
function po(e, t) {
  const n = (o, s, r) => {
    const i = po(o, t);
    return (a, c) => {
      const f = i(s(a), c && [s(c[0]), s(c[1])]);
      return f && { ...f, d: f.d * r };
    };
  };
  switch (e.kind) {
    case "polygon":
      return e.contours.length === 1 ? Zn(e.contours[0], "s") : Ns(e.contours.map((o, s) => ({ prefix: "", source: Zn(o, `s${s}.`) })));
    case "circle":
      return Vr(0, 0, e.radius);
    case "rectangle": {
      const [o, s] = e.size, r = e.center ? -o / 2 : 0, i = e.center ? -s / 2 : 0;
      return Zn([[r, i], [r + o, i], [r + o, i + s], [r, i + s]], "s");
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
      const [o, s, r, i, a, c] = e.matrix, f = o * a - s * i;
      return n(e.profile, (u) => {
        const l = u[0] - r, h = u[1] - c;
        return [(a * l - s * h) / f, (o * h - i * l) / f];
      }, Math.sqrt(Math.abs(f)));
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
      return Ns(e.profiles.map((o, s) => ({ prefix: `p${s}.`, source: po(o, t) })));
    case "offset": {
      const o = po(e.profile, t), s = Math.abs(e.distance);
      return (r) => {
        const i = o(r);
        return i && { d: Math.abs(i.d - s), id: i.corner ? `v.${i.corner}` : `o.${i.id}` };
      };
    }
    case "hull": {
      const o = Ns(e.profiles.map((s, r) => ({ prefix: `p${r}.`, source: po(s, t) })));
      return (s, r) => {
        const i = o(s);
        if (i && i.d < 1e-5 || !r)
          return i;
        const a = t(e), [c, f] = r, u = a && [(a.min[0] + a.max[0]) / 2, (a.min[1] + a.max[1]) / 2], l = r.map((h) => {
          const d = o(h);
          return d?.corner ?? d?.id ?? "";
        });
        return u && (f[0] - c[0]) * (u[1] - c[1]) - (f[1] - c[1]) * (u[0] - c[0]) < 0 && l.reverse(), { d: 0, id: `h${ko(l.join("+")).slice(0, 8)}` };
      };
    }
    default:
      return () => {
      };
  }
}
const yl = (e, t) => e.localeCompare(t, "en", { numeric: !0 }), Vd = (e) => e.length === 2 ? e[0].map((t, n) => (t + e[1][n]) / 2) : e[Math.floor(e.length / 2)], ao = (e) => Math.round(e * 1e5) / 1e5 + 0;
function No(e, t, n, o, s = "") {
  const r = n.faces.map(o), i = Oi(n), a = n.faces.map((c, f) => f).filter((c) => !r[c]).sort((c, f) => Xr(i[c], i[f]) || n.faces[c].area - n.faces[f].area);
  return a.forEach((c, f) => {
    r[c] = `w${f}.${a.length}`;
  }), e.nameFaces(t, r.map((c) => s + c));
}
const Xr = (e, t) => ao(e[0]) - ao(t[0]) || ao(e[1]) - ao(t[1]) || ao(e[2]) - ao(t[2]);
function Oi(e) {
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
function Qo(e, t, n, o = "") {
  const s = e.topology(t), r = s.edges.reduce((c, f) => f.points.reduce((u, l) => Math.max(u, Math.abs(l[0]), Math.abs(l[1]), Math.abs(l[2])), c), 1), i = (c) => Math.abs(c[2]) < 1e-7 * r, a = s.faces.map(() => []);
  for (const c of s.edges) {
    if (!c.points.every(i))
      continue;
    const f = Vd(c.points), u = c.points[0], l = c.points.at(-1), h = n([f[0], f[1]], [[u[0], u[1]], [l[0], l[1]]]);
    if (h && h.d < 1e-4 * r)
      for (const d of c.faces)
        a[d].push(h.id);
  }
  return No(e, t, s, (c) => c.surface === "plane" && Math.abs(c.normal[2]) > 1 - 1e-9 ? i(c.point) ? "b" : "t" : [...new Set(a[c.index])].sort(yl)[0], o);
}
function Hr(e, t, n, o, s = "") {
  const r = e.topology(t), i = o ? -1 : 1;
  return No(e, t, r, (a) => {
    const [c, f, u] = a.point;
    return a.surface === "plane" && Math.abs(a.normal[2]) < 1e-9 && Math.abs(c * a.normal[0] + f * a.normal[1]) < 1e-6 * Math.max(1, Math.hypot(c, f)) ? Math.abs(f) < 1e-6 * Math.max(1, Math.abs(c)) && c * i > 0 ? "b" : "t" : n([i * Math.hypot(c, f), u])?.id;
  }, s);
}
const wl = (e, t, n = "") => {
  const { faces: o } = e.topology(t);
  return e.nameFaces(t, o.map((s) => `${n}${s.index}.${o.length}`));
}, Kr = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], es = (e, t) => e.map((n, o) => n - t[o]), gn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
function Xd(e, t, n, o, s = "") {
  const r = e.topology(t), i = n.reduce((l, h) => Math.max(l, ...h.map(Math.abs)), 1), a = 1e-6 * i, c = o.map((l) => {
    let h = [0, 0, 0];
    for (let p = 0; p < l.length; p++) {
      const m = n[l[p]], b = n[l[(p + 1) % l.length]], g = Kr(m, b);
      h = h.map((x, y) => x + g[y]);
    }
    const d = Math.hypot(...h) || 1;
    return { normal: h.map((p) => p / d), offset: gn(h.map((p) => p / d), n[l[0]]) };
  }), f = o.map((l, h) => h), u = (l) => f[l] === l ? l : f[l] = u(f[l]);
  if (r.faces.length !== o.length) {
    const l = /* @__PURE__ */ new Map();
    o.forEach((h, d) => h.forEach((p, m) => {
      const b = h[(m + 1) % h.length], g = p < b ? `${p},${b}` : `${b},${p}`, x = l.get(g);
      if (x === void 0)
        l.set(g, d);
      else if (gn(c[d].normal, c[x].normal) > 1 - 1e-9 && Math.abs(c[d].offset - c[x].offset) < a) {
        const [y, M] = [u(d), u(x)].sort((v, A) => v - A);
        f[M] = y;
      }
    }));
  }
  return No(e, t, r, (l) => {
    let h = -1, d = 1 / 0;
    return o.forEach((p, m) => {
      const { normal: b, offset: g } = c[m];
      if (gn(b, l.normal) < 1 - 1e-6 || Math.abs(gn(b, l.point) - g) > a)
        return;
      let x = 0;
      for (let y = 0; y < p.length; y++) {
        const M = n[p[y]], v = n[p[(y + 1) % p.length]], A = es(v, M);
        x = Math.max(x, -gn(Kr(A, es(l.point, M)), b) / (Math.hypot(...A) || 1));
      }
      x < d - a && (d = x, h = m);
    }), h < 0 ? void 0 : `p${u(h)}.${o.length}`;
  }, s);
}
function Hd(e, t, n, o = "") {
  const s = n.reduce((r, i) => Math.max(r, ...i.map(Math.abs)), 1);
  return No(e, t, e.topology(t), (r) => {
    const i = n.flatMap((a, c) => Math.abs(gn(es(a, r.point), r.normal)) < 1e-6 * s ? [c] : []);
    return i.length > 2 ? `h${ko(i.join()).slice(0, 8)}` : void 0;
  }, o);
}
function Ua(e, t, n, o = "") {
  const s = e.topology(t), r = n.flat().reduce((f, u) => Math.max(f, ...u.map(Math.abs)), 1), i = (f, u) => Math.hypot(f[0] - u[0], f[1] - u[1], f[2] - u[2]) < 1e-5 * r, a = s.faces.map(() => []);
  for (const f of s.edges) {
    const u = f.points[0], l = f.points.at(-1);
    n.forEach((h, d) => h.forEach((p, m) => {
      const b = h[0][2], g = (M) => [M[0], M[1], b], x = g(p), y = g(h[(m + 1) % h.length]);
      if (i(u, x) && i(l, y) || i(u, y) && i(l, x))
        for (const M of f.faces)
          a[M].push(`l${d}.${m}.${h.length}`);
    }));
  }
  const c = n[0][0][2];
  return No(e, t, s, (f) => {
    const u = f.point[2];
    return f.surface === "plane" && Math.abs(f.normal[2]) > 1 - 1e-9 ? Math.abs(u - c) < 1e-5 * r ? "b" : "t" : [...new Set(a[f.index])].sort(yl)[0];
  }, o);
}
function Kd(e, t, n = "") {
  const o = e.topology(t), { min: s, max: r } = e.bbox(t), i = Oi(o);
  return No(e, t, o, (a) => "n" + [0, 1, 2].map((c) => {
    const f = (i[a.index][c] - (s[c] + r[c]) / 2) / ((r[c] - s[c]) / 2);
    return f > 0.2 ? "p" : f < -0.2 ? "m" : "o";
  }).join(""), n);
}
const Fi = (e) => e.kind === "hull" ? [] : "shapes" in e ? e.shapes : "shape" in e ? [e.shape] : [];
function Wd(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), o = (s, r, i) => {
    const a = Fi(s), c = `${r}>${Df(s, !a.length) ?? s.kind}`;
    if (a.length)
      return a.forEach((l, h) => o(l, c, `${i}/${h}`));
    const f = ko(c).slice(0, 10), u = t.get(f);
    n.set(i, f), u ? u.push(i) : t.set(f, [i]);
  };
  return o(e, "", ""), {
    origins: /* @__PURE__ */ new Map(),
    prefix(s) {
      const r = n.get(s), i = t.get(r);
      return r + (i.length > 1 ? `x${i.indexOf(s)}.${i.length}` : "") + ".";
    }
  };
}
function Yd(e, t, n, o, s, r) {
  const i = e.topology(t), a = i.faces.filter((l) => !l.name);
  if (!a.length || a.length > 2e3)
    return t;
  const c = i.faces.map(() => null);
  if (s === "shell") {
    const l = e.topology(n).faces.filter((m) => qn(m.name)), h = 1e-5 * Math.max(1, r), d = (m, b) => Math.abs(gn(m, b)) / (Math.hypot(...m) * Math.hypot(...b) || 1) > 1 - 1e-9, p = (m, b) => {
      if (m.surface !== b.surface)
        return !1;
      if (m.surface === "plane")
        return gn(m.normal, b.normal) < -1 + 1e-9 && Math.abs(Math.abs(gn(es(b.point, m.point), m.normal)) - r) < h;
      if (!m.axis || !b.axis || m.radius === void 0 || b.radius === void 0 || Math.abs(Math.abs(m.radius - b.radius) - r) > h)
        return !1;
      const g = es(b.axis.origin, m.axis.origin);
      return m.surface === "cylinder" ? d(m.axis.direction, b.axis.direction) && Math.hypot(...Kr(g, m.axis.direction)) < h * Math.hypot(...m.axis.direction) : (m.surface === "sphere" || m.surface === "torus" && d(m.axis.direction, b.axis.direction)) && Math.hypot(...g) < h;
    };
    for (const m of a) {
      const b = l.filter((g) => p(g, m));
      b.length === 1 && (c[m.index] = Or(o, "along", [b[0].name]));
    }
  } else {
    const l = i.faces.map(() => /* @__PURE__ */ new Set());
    for (const h of i.edges)
      if (h.faces.length === 2) {
        const [d, p] = h.faces;
        for (const [m, b] of [[d, p], [p, d]]) {
          const g = i.faces[b].name;
          qn(g) && l[m].add(g);
        }
      }
    for (const h of a)
      l[h.index].size > 1 && (c[h.index] = Or(o, "between", [...l[h.index]]));
  }
  const f = /* @__PURE__ */ new Map();
  for (const l of c)
    l && f.set(l, (f.get(l) ?? 0) + 1);
  const u = c.map((l) => l && f.get(l) === 1 && l.length <= Fc && qn(l) ? l : null);
  return u.some(Boolean) ? e.nameFaces(t, u) : t;
}
function xl(e) {
  const t = Oi(e), n = e.faces.map((a, c) => c).filter((a) => !e.faces[a].name).sort((a, c) => Xr(t[a], t[c])), o = e.faces.map((a, c) => a.name ?? `w${n.indexOf(c)}.${n.length}`), s = /* @__PURE__ */ new Map();
  o.forEach((a, c) => {
    const f = s.get(a);
    f ? f.push(c) : s.set(a, [c]);
  });
  const r = [...o];
  if ([...s.values()].every((a) => a.length === 1))
    return r;
  const i = e.faces.map(() => /* @__PURE__ */ new Set());
  for (const a of e.edges)
    if (a.faces.length === 2) {
      const [c, f] = a.faces;
      c !== f && (i[c].add(o[f]), i[f].add(o[c]));
    }
  for (const a of s.values()) {
    if (a.length === 1)
      continue;
    const c = a.map((u) => ko([...i[u]].sort().join("&")).slice(0, 8)), f = /* @__PURE__ */ new Map();
    a.forEach((u, l) => {
      const h = f.get(c[l]);
      h ? h.push(u) : f.set(c[l], [u]);
    });
    for (const [u, l] of f)
      l.length === 1 ? r[l[0]] += `~${u}` : [...l].sort((h, d) => Xr(t[h], t[d]) || e.faces[h].area - e.faces[d].area).forEach((h, d) => {
        r[h] += `~${u}~w${d}.${l.length}`;
      });
  }
  return r;
}
function Ml(e) {
  return !["extrude", "profile-extrude", "union", "intersect", "hull", "repeat"].includes(e.kind) && Fi(e).every(Ml);
}
const Wr = 16, Yr = 2048, ot = (e) => {
  throw new L("unsupported", e);
}, to = (e) => {
  throw new L("invalid-input", e);
};
function Yn(e, t) {
  t < Wr && ot(`${e} with ${t} segments is ambiguous for an exact kernel (a polygon or a circle?); use ${Wr}+ segments for a true circle, or polygon2d/polyhedron for a polygonal shape.`);
}
const qd = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], qr = (e, t) => {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 4; s++)
      n.push(e[o * 4] * t[s] + e[o * 4 + 1] * t[4 + s] + e[o * 4 + 2] * t[8 + s] + (s === 3 ? e[o * 4 + 3] : 0));
  return n;
}, co = (e, t) => [0, 1, 2].map((n) => e[n * 4] * t[0] + e[n * 4 + 1] * t[1] + e[n * 4 + 2] * t[2] + e[n * 4 + 3]), Ga = (e) => [1, 0, 0, e[0], 0, 1, 0, e[1], 0, 0, 1, e[2]], Zd = (e) => [e[0], 0, 0, 0, 0, e[1], 0, 0, 0, 0, e[2], 0];
function Ps(e, t) {
  const n = Math.hypot(...e);
  n > 0 || to("Rotation axis must be non-zero.");
  const [o, s, r] = e.map((u) => u / n), i = t * Math.PI / 180, a = Math.cos(i), c = Math.sin(i), f = 1 - a;
  return [f * o * o + a, f * o * s - c * r, f * o * r + c * s, 0, f * o * s + c * r, f * s * s + a, f * s * r - c * o, 0, f * o * r - c * s, f * s * r + c * o, f * r * r + a, 0];
}
const Jd = (e) => qr(Ps([0, 0, 1], e[2]), qr(Ps([0, 1, 0], e[1]), Ps([1, 0, 0], e[0])));
function Qd(e) {
  const t = Math.hypot(...e);
  t > 0 || to("Mirror normal must be non-zero.");
  const [n, o, s] = e.map((r) => r / t);
  return [1 - 2 * n * n, -2 * n * o, -2 * n * s, 0, -2 * n * o, 1 - 2 * o * o, -2 * o * s, 0, -2 * n * s, -2 * o * s, 1 - 2 * s * s, 0];
}
function ep(e) {
  const [t, n, o, , s, r, i, , a, c, f] = e, u = Math.max(-1, Math.min(1, (t + r + f - 1) / 2)), l = Math.acos(u);
  if (l < 1e-15)
    return null;
  let h = [c - i, o - a, s - n];
  return Math.hypot(...h) < 1e-9 && (h = [[t + 1, s, a], [n, r + 1, c], [o, i, f + 1]].reduce((p, m) => Math.hypot(...m) > Math.hypot(...p) ? m : p)), { axis: h, degrees: l * 180 / Math.PI };
}
function tp(e) {
  const t = [0, 1, 2].map((i) => [e[i], e[4 + i], e[8 + i]]), n = t.map((i) => Math.hypot(...i));
  n.some((i) => !(i > 1e-12)) && to("Affine matrix is singular.");
  for (const [i, a] of [[0, 1], [0, 2], [1, 2]]) {
    const c = t[i][0] * t[a][0] + t[i][1] * t[a][1] + t[i][2] * t[a][2];
    Math.abs(c) > 1e-9 * n[i] * n[a] && ot("Affine transforms with shear (non-orthogonal columns) have no exact B-rep lowering here.");
  }
  const o = t[0][0] * (t[1][1] * t[2][2] - t[1][2] * t[2][1]) - t[1][0] * (t[0][1] * t[2][2] - t[0][2] * t[2][1]) + t[2][0] * (t[0][1] * t[1][2] - t[0][2] * t[1][1]), s = [n[0], n[1], o < 0 ? -n[2] : n[2]], r = [0, 1, 2].flatMap((i) => [e[i * 4] / s[0], e[i * 4 + 1] / s[1], e[i * 4 + 2] / s[2], 0]);
  return { scale: s, rotation: r, translate: [e[3], e[7], e[11]] };
}
function vl(e, t, n, o) {
  const s = e.map((i, a) => {
    if (!i)
      return 0;
    const c = o[a] - n[a];
    return c < 1e-12 && to("Cannot resize a degenerate shape."), i / c;
  }), r = Math.max(...s) || 1;
  return s.map((i, a) => e[a] ? i : t?.[a] ? r : 1);
}
function rn(e, t) {
  switch (t.kind) {
    case "empty":
      return null;
    case "polygon":
      return e.profile.polygon(t.contours);
    case "circle":
      return Yn("circle2d", t.segments), e.profile.circle(t.radius);
    case "rectangle":
      return e.profile.rectangle(t.size[0], t.size[1], t.center);
    case "move": {
      const n = rn(e, t.profile);
      return n && e.profile.translate(n, t.vector);
    }
    case "rotate": {
      const n = rn(e, t.profile);
      return n && e.profile.rotate(n, t.angle);
    }
    case "scale": {
      const n = rn(e, t.profile);
      return n && e.profile.scale(n, t.vector);
    }
    case "affine": {
      const n = rn(e, t.profile);
      if (!n)
        return null;
      const [o, s, r, i, a, c] = t.matrix, f = Math.hypot(o, i), u = Math.hypot(s, a);
      f > 1e-12 && u > 1e-12 || to("2D affine matrix is singular."), Math.abs(o * s + i * a) > 1e-9 * f * u && ot("2D affine transforms with shear have no exact lowering here.");
      const l = o * a - s * i;
      return e.profile.translate(e.profile.rotate(e.profile.scale(n, [f, l < 0 ? -u : u]), Math.atan2(i, o) * 180 / Math.PI), [r, c]);
    }
    case "resize": {
      const n = rn(e, t.profile);
      if (!n)
        return null;
      const o = e.profile.bounds(n), s = vl(t.size, t.auto, o.min, o.max);
      return e.profile.scale(n, [s[0], s[1]]);
    }
    case "offset": {
      t.round && Yn("offset2d", t.segments);
      const n = rn(e, t.profile);
      return n && e.profile.offset(n, t.distance, t.round);
    }
    case "text":
      return ot("text2d needs a font outline path, and the exact kernel package ships no font.");
    case "minkowski":
      return ot("minkowski2d has no exact lowering (planar Minkowski sums of curved profiles are not exposed by this kernel adapter).");
    case "union":
    case "subtract":
    case "intersect":
    case "hull": {
      const n = t.profiles.map((r) => rn(e, r)), o = n.filter((r) => r !== null);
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
      return ot(`Profile '${t.kind}' has no exact lowering.`);
  }
}
function uo(e) {
  switch (e.kind) {
    case "polygon":
      return e.contours.flat();
    case "rectangle": {
      const [t, n] = e.size, o = e.center ? -t / 2 : 0, s = e.center ? -n / 2 : 0;
      return [[o, s], [o + t, s], [o + t, s + n], [o, s + n]];
    }
    case "move":
      return uo(e.profile).map(([t, n]) => [t + e.vector[0], n + e.vector[1]]);
    case "scale":
      return uo(e.profile).map(([t, n]) => [t * e.vector[0], n * e.vector[1]]);
    case "rotate": {
      const t = e.angle * Math.PI / 180, n = Math.cos(t), o = Math.sin(t);
      return uo(e.profile).map(([s, r]) => [n * s - o * r, o * s + n * r]);
    }
    case "affine": {
      const t = e.matrix;
      return uo(e.profile).map(([n, o]) => [t[0] * n + t[1] * o + t[2], t[3] * n + t[4] * o + t[5]]);
    }
    case "union":
    case "hull":
      return e.profiles.flatMap(uo);
    case "empty":
      return [];
    default:
      return ot(`hull of an extruded '${e.kind}' profile has no exact lowering (only straight-edged profiles).`);
  }
}
function Zr(e, t, n) {
  const o = (s, r) => Zr(r, qr(t, s), n);
  switch (e.kind) {
    case "empty":
      return;
    case "union":
    case "hull":
      for (const s of e.shapes)
        Zr(s, t, n);
      return;
    case "move":
      return o(Ga(e.vector), e.shape);
    case "rotate":
      return o(Jd(e.vector), e.shape);
    case "scale":
      return o(Zd(e.vector), e.shape);
    case "mirror":
      return o(Qd(e.vector), e.shape);
    case "axisRotate":
      return o(Ps(e.vector, e.angle), e.shape);
    case "affine":
      return o(e.matrix.slice(0, 12), e.shape);
    case "repeat":
      for (let s = 0; s < e.count; s++)
        o(Ga(e.step.map((r) => r * s)), e.shape);
      return;
    case "box": {
      const [s, r, i] = e.size.map((a) => a / 2);
      for (const a of [-s, s])
        for (const c of [-r, r])
          for (const f of [-i, i])
            n.points.push(co(t, [a, c, f]));
      return;
    }
    case "polyhedron":
      for (const s of e.points)
        n.points.push(co(t, s));
      return;
    case "extrude":
      for (const [s, r] of e.points)
        for (const i of [0, e.height])
          n.points.push(co(t, [s, r, i]));
      return;
    case "profile-extrude": {
      e.twist !== 0 && ot("hull of a twisted extrusion has no exact lowering.");
      for (const [s, r] of uo(e.profile))
        n.points.push(co(t, [s, r, 0])), n.points.push(co(t, [s * e.scaleTop[0], r * e.scaleTop[1], e.height]));
      return;
    }
    case "sphere": {
      Yn("sphere", e.segments);
      const s = [0, 1, 2].map((r) => Math.hypot(t[r], t[4 + r], t[8 + r]));
      Math.max(...s) - Math.min(...s) > 1e-12 * Math.max(...s) && ot("hull of a non-uniformly scaled sphere (an ellipsoid) has no exact lowering."), n.spheres.push({ centre: co(t, [0, 0, 0]), radius: e.radius * s[0] });
      return;
    }
    default:
      ot(`hull of '${e.kind}' has no exact lowering (supported: polyhedral solids, or equal spheres at the corners of a box).`);
  }
}
function np(e, t, n) {
  const o = { points: [], spheres: [] };
  for (const p of t)
    Zr(p, qd, o);
  if (o.points.length && o.spheres.length && ot("hull mixing spheres and polyhedral solids has no exact lowering."), o.points.length) {
    const p = tl(o.points), m = e.polyhedron(p.points, p.faces);
    return n === void 0 ? m : Hd(e, m, o.points, n);
  }
  if (!o.spheres.length)
    return null;
  const s = o.spheres[0].radius;
  o.spheres.some((p) => Math.abs(p.radius - s) > 1e-12 * s) && ot("hull of spheres with different radii has no exact lowering.");
  const r = o.spheres.map((p) => p.centre), i = [0, 1, 2].map((p) => Math.min(...r.map((m) => m[p]))), a = [0, 1, 2].map((p) => Math.max(...r.map((m) => m[p]))), c = a.map((p, m) => p - i[m]), f = 1e-9 * Math.max(1, ...c);
  if (c.every((p) => p <= f))
    return e.translate(n === void 0 ? e.sphere(s) : wl(e, e.sphere(s), n), i);
  const u = (p) => [p & 1 ? a[0] : i[0], p & 2 ? a[1] : i[1], p & 4 ? a[2] : i[2]];
  (![0, 1, 2, 3, 4, 5, 6, 7].every((p) => r.some((m) => m.every((b, g) => Math.abs(b - u(p)[g]) <= f))) || c.some((p) => p <= f)) && ot("hull of spheres is lowered exactly only when the centres span an axis-aligned box (an all-edge fillet).");
  const h = e.box(c.map((p) => p + 2 * s)), d = e.fillet(h, s, "all");
  return e.translate(n === void 0 ? d : Kd(e, d, n), i.map((p, m) => p + c[m] / 2));
}
function Di(e, t, n) {
  const o = e.profile.bounds(t), s = o.max[0] <= 0;
  o.min[0] < -1e-8 && !s && to("Revolved profiles must stay on one side of the radial axis.");
  const r = Math.abs(n);
  r > 360 && to("Revolution angle exceeds 360 degrees.");
  let i = e.revolve(s ? e.profile.scale(t, [-1, 1]) : t, n);
  return s && r !== 360 && (i = e.rotate(i, [0, 0, 1], 180)), i;
}
function op(e, t, n) {
  const { scale: o, rotation: s, translate: r } = tp(n);
  let i = o.every((c) => Math.abs(c - 1) < 1e-15) ? t : e.scale(t, o);
  const a = ep(s);
  return a && (i = e.rotate(i, a.axis, a.degrees)), r.some((c) => c !== 0) ? e.translate(i, r) : i;
}
function ar(e, t, n) {
  const o = n && ("names" in n ? n : { names: n, at: "", calls: "" }), s = o && `${o.calls}>${ea(t) ?? ""}`, r = (u) => o && { names: o.names, at: `${o.at}/${u}`, calls: s }, i = (u, l = r(0)) => ar(e, u, l), a = o && Fi(t).length === 0 ? o.names.prefix(o.at) : void 0, c = (u) => {
    if (a === void 0)
      return u;
    const { faces: l } = e.topology(u), h = ko(s);
    for (const d of l)
      o.names.origins.set(`${a}${d.index}.${l.length}`, `${h}.${d.index}/${l.length}`);
    return wl(e, u, a);
  }, f = (u) => {
    const l = rn(e, u);
    return l ? e.profile.bounds(l) : void 0;
  };
  switch (t.kind) {
    case "empty":
      return null;
    case "box":
      return c(e.box(t.size));
    case "cylinder":
      return Yn("cylinder", t.segments), c(e.cylinder(t.radius, t.height));
    case "frustum":
      return Yn("frustum", t.segments), c(e.cone(t.bottom, t.top, t.height));
    case "sphere":
      return Yn("sphere", t.segments), c(e.sphere(t.radius));
    case "extrude": {
      const u = e.extrude(e.profile.polygon([t.points]), t.height);
      return a === void 0 ? u : Qo(e, u, bl(t.points), a);
    }
    case "profile-extrude": {
      t.twist !== 0 && ot("Twisted extrusions (extrudeProfile twist) have no exact lowering yet (would need a helical sweep)."), (t.scaleTop[0] !== 1 || t.scaleTop[1] !== 1) && ot("Tapered extrusions (extrudeProfile top scale) have no exact lowering yet (would need a ruled loft).");
      const u = rn(e, t.profile), l = u && e.extrude(u, t.height);
      return l && a !== void 0 ? Qo(e, l, po(t.profile, f), a) : l;
    }
    case "revolve": {
      if (Yn("revolve", t.segments), t.angle === 0)
        return null;
      const u = rn(e, t.profile), l = u && Di(e, u, t.angle);
      return l && a !== void 0 ? Hr(e, l, po(t.profile, f), e.profile.bounds(u).max[0] <= 0, a) : l;
    }
    case "polyhedron": {
      if (t.smooth) {
        const l = ip(e, t.smooth, t.closest);
        return a === void 0 ? l : Ua(e, l, t.closest ?? t.smooth, a);
      }
      if (t.ruled) {
        const l = rp(e, t.closest ?? t.ruled, t.points, t.faces, t.closest ? "closest" : "authored");
        return a === void 0 ? l : Ua(e, l, t.closest ?? t.ruled, a);
      }
      const u = (l) => a === void 0 ? l : Xd(e, l, t.points, t.faces, a);
      if (t.faces.length > Yr && ot(`A polyhedron of ${t.faces.length} faces exceeds the exact faceted-solid budget (${Yr} faces).`), Ah(t.points, t.faces)) {
        const l = tl(t.points);
        return u(e.polyhedron(l.points, l.faces));
      }
      return u(e.polyhedron(t.points, t.faces));
    }
    case "union":
    case "subtract":
    case "intersect": {
      const u = ([b, g]) => b.kind === "union" ? b.shapes.flatMap((x, y) => u([x, g && { names: g.names, at: `${g.at}/${y}`, calls: `${g.calls}>${ea(b) ?? ""}` }])) : [[b, g]], l = t.shapes.map((b, g) => [b, r(g)]), d = (t.kind === "subtract" ? [l[0], ...l.slice(1).flatMap(u)] : l).map(([b, g]) => i(b, g)), p = d.filter((b) => b !== null);
      if (t.kind === "union")
        return p.length ? e.union(p[0], ...p.slice(1)) : null;
      if (t.kind === "intersect")
        return d.some((b) => b === null) || !p.length ? null : e.intersect(p[0], ...p.slice(1));
      if (!d[0])
        return null;
      const m = d.slice(1).filter((b) => b !== null);
      return m.length ? e.subtract(d[0], ...m) : d[0];
    }
    case "hull":
      return np(e, t.shapes, a);
    case "minkowski":
      return ot("minkowski has no exact lowering (a general Minkowski sum is not a B-rep operation of this adapter; use fillet/offset intent instead).");
    case "move": {
      const u = i(t.shape);
      return u && e.translate(u, t.vector);
    }
    case "rotate": {
      const u = i(t.shape);
      if (!u)
        return null;
      let l = u;
      for (const [h, d] of [[[1, 0, 0], t.vector[0]], [[0, 1, 0], t.vector[1]], [[0, 0, 1], t.vector[2]]])
        d && (l = e.rotate(l, h, d));
      return l;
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
      return u && op(e, u, t.matrix.slice(0, 12));
    }
    case "resize": {
      const u = i(t.shape);
      if (!u)
        return null;
      const l = e.bbox(u);
      return e.scale(u, vl(t.vector, t.auto, l.min, l.max));
    }
    case "repeat": {
      const u = t.count >= 1 ? i(t.shape) : null;
      if (!u)
        return null;
      const l = o && e.topology(u).faces.map((p) => p.name);
      if (o)
        for (const p of l) {
          const m = p && o.names.origins.get(p);
          if (m)
            for (let b = 0; b < t.count; b++)
              o.names.origins.set(`${p}~${b}`, `${m}~${b}`);
        }
      const h = (p) => l ? e.nameFaces(u, l.map((m) => m && `${m}~${p}`)) : u, d = Array.from({ length: t.count }, (p, m) => m === 0 ? h(m) : e.translate(h(m), t.step.map((b) => b * m)));
      return d.length > 1 ? e.union(d[0], ...d.slice(1)) : d[0];
    }
    case "fillet":
    case "chamfer":
    case "shell": {
      const u = i(t.shape);
      if (!u)
        return null;
      const l = {
        top: [0, 0, 1],
        bottom: [0, 0, -1],
        front: [0, -1, 0],
        back: [0, 1, 0],
        right: [1, 0, 0],
        left: [-1, 0, 0]
      }, h = t.face ? { faceNormal: l[t.face], outermost: !0 } : void 0, d = t.edgeIndices?.length ? { edgeIndices: t.edgeIndices } : h ?? "all";
      return t.kind === "fillet" ? e.fillet(u, t.endSize !== void 0 ? { start: t.size, end: t.endSize } : t.size, d) : t.kind === "chamfer" ? e.chamfer(u, t.size, d) : e.shell(u, t.size, h ? [h] : []);
    }
    default:
      return ot(`CAD Script '${t.kind}' has no exact lowering.`);
  }
}
function sp(e, t) {
  let n = 0;
  for (const o of t)
    for (let s = 1; s + 1 < o.length; s++) {
      const r = e[o[0]], i = e[o[s]], a = e[o[s + 1]];
      n += r[0] * (i[1] * a[2] - i[2] * a[1]) - r[1] * (i[0] * a[2] - i[2] * a[0]) + r[2] * (i[0] * a[1] - i[1] * a[0]);
    }
  return n / 6;
}
function rp(e, t, n, o, s = "authored") {
  const r = e.loft(t.map((c) => ({ profile: e.profile.polygon([c.map((f) => [f[0], f[1]])]), at: [0, 0, c[0][2]] })), s === "closest" ? { ruled: !0, pairing: s } : { ruled: !0 }), i = sp(n, o), a = e.volume(r);
  if (!(Math.abs(a - i) <= 1e-7 * Math.abs(i)))
    throw r.dispose(), new L("kernel-failure", `The ruled loft's volume ${a} differs from its faceted volume ${i}; the kernel did not keep the vertex correspondence.`);
  return r;
}
function ip(e, t, n) {
  const o = e.loft((n ?? t).map((i) => ({ profile: e.profile.polygon([i.map((a) => [a[0], a[1]])]), at: [0, 0, i[0][2]] })), n ? { ruled: !1, pairing: "closest" } : { ruled: !1 }), s = zf(Lf(t)), r = e.volume(o);
  if (!(Math.abs(r - s) <= 1e-7 * Math.abs(s)))
    throw o.dispose(), new L("kernel-failure", `The smooth loft's volume ${r} differs from the volume ${s} of the surface CAD Script defines; the kernel built another surface.`);
  return o;
}
function ap(e, t) {
  let n;
  try {
    n = vi(t).shape;
  } catch (s) {
    throw s instanceof Rf ? new L("invalid-input", `CAD Script: ${s.message}`, { cause: s }) : s;
  }
  const o = e.scope(() => ar(e, n));
  if (!o)
    throw new L("invalid-input", "The program produces no solid.");
  if (!(e.volume(o) > 0))
    throw o.dispose(), new L("kernel-failure", "The exact result has no positive volume.");
  return o;
}
const cp = (e) => ({ version: 1, language: "brickwright-cad-script", source: e, parameters: {} }), $l = 8, qt = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x), Go = (e, t) => e.x === t.x && e.y === t.y;
function lp(e, t) {
  let n = 0;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++)
    n += e[2 * t[s]] * e[2 * t[o] + 1] - e[2 * t[o]] * e[2 * t[s] + 1];
  return n / 2;
}
function ja(e, t, n) {
  let o, s;
  for (const r of t) {
    const i = { i: r, x: e[2 * r], y: e[2 * r + 1], removed: !1 };
    o ? (s.next = i, i.prev = s) : o = i, s = i, n.push(i);
  }
  return s.next = o, o.prev = s, o;
}
function Mr(e, t) {
  const n = e.prev, o = e.next;
  return qt(n, e, o) >= 0 ? qt(e, o, t) > 0 && qt(e, t, n) > 0 : !(qt(e, n, t) > 0 && qt(e, t, o) > 0);
}
function El(e, t, n, o, s) {
  const r = qt(e, t, o), i = qt(t, n, o), a = qt(n, e, o);
  return s ? r > 0 && i > 0 && a > 0 : r >= 0 && i >= 0 && a >= 0;
}
function fp(e, t, n) {
  const o = { ...e }, s = { ...t }, r = e.next, i = t.prev;
  e.next = t, t.prev = e, o.next = r, r.prev = o, s.next = o, o.prev = s, i.next = s, s.prev = i, n.push(o, s);
}
function up(e, t) {
  let n, o = 1 / 0, s = t;
  do {
    const f = s.next;
    if (s.y <= e.y && e.y < f.y || f.y <= e.y && e.y < s.y) {
      const u = s.y === e.y ? s.x : f.y === e.y ? f.x : s.x + (e.y - s.y) * (f.x - s.x) / (f.y - s.y);
      if (u === e.x)
        return;
      u > e.x && u < o && (o = u, n = s.y === e.y ? s : f.y === e.y ? f : s.x > f.x ? s : f);
    }
    s = f;
  } while (s !== t);
  if (!n)
    return;
  const r = { x: o, y: e.y };
  let i = n, a = -1 / 0, c = 1 / 0;
  if (n.x !== o || n.y !== e.y) {
    a = (n.x - e.x) / Math.hypot(n.x - e.x, n.y - e.y), c = Math.hypot(n.x - e.x, n.y - e.y);
    const [f, u, l] = qt(e, r, n) > 0 ? [e, r, n] : [e, n, r];
    s = t;
    do {
      if (s !== n && !Go(s, n) && El(f, u, l, s, !1) && !(s.x === e.x && s.y === e.y)) {
        const h = Math.hypot(s.x - e.x, s.y - e.y), d = (s.x - e.x) / h;
        (d > a || d === a && h < c) && Mr(s, e) && (i = s, a = d, c = h);
      }
      s = s.next;
    } while (s !== t);
  }
  if (!Mr(i, e)) {
    s = t;
    do {
      if (Go(s, i) && Mr(s, e))
        return s;
      s = s.next;
    } while (s !== t);
    return;
  }
  return i;
}
function Sl(e, t) {
  if (!t.length || t.some((w) => w.length < 3))
    return null;
  const n = [], o = t.map((w) => lp(e, w));
  if (!(Math.abs(o[0]) > 0))
    return null;
  const s = t.map((w, T) => T === 0 == o[T] > 0 ? w : [...w].reverse()), r = ja(e, s[0], n), i = s.slice(1).map((w) => {
    const T = ja(e, w, n);
    let E = T, N = T.next;
    for (; N !== T; )
      (N.x > E.x || N.x === E.x && N.y > E.y) && (E = N), N = N.next;
    return E;
  });
  i.sort((w, T) => T.x - w.x || T.y - w.y);
  for (const w of i) {
    const T = up(w, r);
    if (!T)
      return null;
    fp(T, w, n);
  }
  let a = 1 / 0, c = 1 / 0, f = -1 / 0, u = -1 / 0;
  for (const w of n)
    w.x < a && (a = w.x), w.y < c && (c = w.y), w.x > f && (f = w.x), w.y > u && (u = w.y);
  const l = Math.max(1, Math.min(1024, Math.ceil(Math.sqrt(n.length / 2)))), h = (f - a) / l || 1, d = (u - c) / l || 1, p = (w, T, E) => Math.min(l - 1, Math.max(0, Math.floor((w - T) / E))), m = Array.from({ length: l * l }, () => []);
  for (const w of n)
    m[p(w.y, c, d) * l + p(w.x, a, h)].push(w);
  const b = (w, T) => {
    const E = w.prev, N = w.next, C = qt(E, w, N);
    if (T ? C < 0 : C <= 0)
      return !1;
    const D = p(Math.min(E.x, w.x, N.x), a, h), O = p(Math.max(E.x, w.x, N.x), a, h), I = p(Math.min(E.y, w.y, N.y), c, d), k = p(Math.max(E.y, w.y, N.y), c, d);
    for (let _ = I; _ <= k; _++)
      for (let P = D; P <= O; P++)
        for (const F of m[_ * l + P])
          if (!(F.removed || F === E || F === w || F === N || Go(F, E) || Go(F, w) || Go(F, N)) && El(E, w, N, F, !1))
            return !1;
    return !0;
  }, g = [];
  let x = r, y = x, M = !1, v = 0;
  {
    let w = r;
    do
      v++, w = w.next;
    while (w !== r);
  }
  for (; v > 3; ) {
    if (b(x, M)) {
      g.push(x.prev.i, x.i, x.next.i), x.removed = !0, x.prev.next = x.next, x.next.prev = x.prev, v--, x = x.next, y = x, M = !1;
      continue;
    }
    if (x = x.next, x === y) {
      if (M)
        return null;
      M = !0;
    }
  }
  if (qt(x.prev, x, x.next) < 0)
    return null;
  g.push(x.prev.i, x.i, x.next.i);
  const A = o.reduce((w, T, E) => w + (E === 0 ? Math.abs(T) : -Math.abs(T)), 0);
  let S = 0;
  for (let w = 0; w < g.length; w += 3) {
    const T = g[w], E = g[w + 1], N = g[w + 2];
    S += ((e[2 * E] - e[2 * T]) * (e[2 * N + 1] - e[2 * T + 1]) - (e[2 * E + 1] - e[2 * T + 1]) * (e[2 * N] - e[2 * T])) / 2;
  }
  return Math.abs(S - A) <= 1e-9 * Math.abs(o[0]) + 1e-12 ? g : null;
}
const Tl = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
class Mo {
  constructor() {
    Xe(this, "buckets", /* @__PURE__ */ new Map());
  }
  static hash(t, n, o) {
    return Math.imul(t | 0, 73856093) ^ Math.imul(n | 0, 19349663) ^ Math.imul(o | 0, 83492791) ^ Math.imul(Math.floor(t / 4294967296) | 0, 2654435761);
  }
  get(t, n, o) {
    const s = this.buckets.get(Mo.hash(t, n, o));
    if (s) {
      for (let r = 0; r < s.length; r += 4)
        if (s[r] === t && s[r + 1] === n && s[r + 2] === o)
          return s[r + 3];
    }
  }
  set(t, n, o, s) {
    const r = Mo.hash(t, n, o), i = this.buckets.get(r);
    i ? i.push(t, n, o, s) : this.buckets.set(r, [t, n, o, s]);
  }
}
const _n = (e, t) => e * 67108864 + t, or = class or {
  constructor() {
    Xe(this, "positions", []);
    Xe(this, "cells", new Mo());
  }
  add(t, n, o) {
    const s = or.Q, r = Math.round(t / s), i = Math.round(n / s), a = Math.round(o / s);
    let c = this.cells.get(r, i, a);
    if (c !== void 0)
      return c;
    const f = t / s - r, u = n / s - i, l = o / s - a, h = Math.abs(f) > 0.4 ? Math.sign(f) : 0, d = Math.abs(u) > 0.4 ? Math.sign(u) : 0, p = Math.abs(l) > 0.4 ? Math.sign(l) : 0;
    if (h || d || p) {
      for (const m of h ? [0, h] : [0])
        for (const b of d ? [0, d] : [0])
          for (const g of p ? [0, p] : [0])
            if (c = this.cells.get(r + m, i + b, a + g), c !== void 0)
              return this.cells.set(r, i, a, c), c;
    }
    return c = this.positions.length / 3, this.positions.push(t, n, o), this.cells.set(r, i, a, c), c;
  }
};
Xe(or, "Q", 1e-6);
let Jr = or;
function hp(e) {
  const t = Tl(e);
  if (!t)
    return !1;
  for (const n of t.faces())
    if (n.geomType === "plane" && n.wires().length >= $l)
      return !0;
  return !1;
}
function Rn(e, t, n) {
  const o = Tl(t);
  if (!o)
    return;
  const s = [...o.faces()], r = new Jr(), i = [], a = n.faces ? [] : void 0, c = a ? new Map(s.map((g, x) => [g._identity(), x])) : void 0;
  let f = 0;
  const u = (g) => {
    if (a && c)
      for (f = c.get(g._identity()); a.length < i.length / 3; )
        a.push(f);
  }, l = /* @__PURE__ */ new Map(), h = (g) => {
    const x = new Uint32Array(g.vertices.length / 3);
    for (let v = 0; v < x.length; v++)
      x[v] = r.add(g.vertices[3 * v], g.vertices[3 * v + 1], g.vertices[3 * v + 2]);
    const y = /* @__PURE__ */ new Set(), M = [];
    for (let v = 0; v < g.triangles.length; v += 3) {
      const A = x[g.triangles[v]], S = x[g.triangles[v + 1]], w = x[g.triangles[v + 2]];
      A === S || S === w || w === A || (i.push(A, S, w), y.add(_n(A, S)), y.add(_n(S, w)), y.add(_n(w, A)));
    }
    for (const v of y) {
      const A = Math.floor(v / 67108864), S = v - A * 67108864;
      y.has(_n(S, A)) || M.push([A, S]);
    }
    return M;
  }, d = [], p = n.bands !== !1 ? pp(s, n) : /* @__PURE__ */ new Map();
  for (const g of s) {
    if (g.geomType === "plane") {
      d.push(g);
      continue;
    }
    l.set(g._identity(), h(p.get(g._identity()) ?? g.mesh(n.tolerance, n.angleDeg))), u(g);
  }
  const m = p.size;
  let b = 0;
  for (const g of d) {
    const x = gp(g, r, l), y = g.normalAt(), M = [y.x, y.y, y.z], v = Math.abs(M[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], A = cr(Jn(v, M)), S = Jn(M, A);
    let w = null;
    if (x && x.length === g.wires().length) {
      const T = [...new Set(x.flat())], E = new Map(T.map((D, O) => [D, O])), N = new Float64Array(2 * T.length);
      T.forEach((D, O) => {
        const I = r.positions;
        N[2 * O] = I[3 * D] * A[0] + I[3 * D + 1] * A[1] + I[3 * D + 2] * A[2], N[2 * O + 1] = I[3 * D] * S[0] + I[3 * D + 1] * S[1] + I[3 * D + 2] * S[2];
      });
      const C = Sl(N, x.map((D) => D.map((O) => E.get(O))));
      C && (w = C.map((D) => T[D]));
    }
    w ? i.push(...w) : (b++, h(g.mesh(n.tolerance, n.angleDeg))), u(g);
  }
  return { positions: r.positions, indices: i, planar: d.length - b, planarFallbacks: b, bands: m, ...a ? { faceOf: a } : {} };
}
const dp = (e, t) => `${Math.round(e.x * 1e6)},${Math.round(e.y * 1e6)},${Math.round(e.z * 1e6)},${Math.round(t * 1e6)}`, jn = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], lo = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]];
function pp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) {
    const r = s.geomType;
    if (r !== "cylinder" && r !== "cone" && r !== "torus" && r !== "revolution")
      continue;
    const i = [...s.edges()], a = s._identity();
    if (i.length !== 2)
      continue;
    const c = [], f = [], u = [];
    for (const h of i) {
      if (h.geomType !== "circle" || !h.isClosed)
        break;
      const d = [...h.faces()].filter((g) => g._identity() !== a);
      if (d.length !== 1)
        break;
      const p = h.arcCenter, m = h.normal, b = h.radius;
      if (!(b > 0))
        break;
      c.push({ center: [p.x, p.y, p.z], radius: b, normal: cr([m.x, m.y, m.z]) }), f.push(dp(p, b)), u.push(d[0]);
    }
    if (c.length !== 2 || f[0] === f[1] || Math.abs(jn(c[0].normal, c[1].normal)) < 1 - 1e-9)
      continue;
    let l;
    try {
      l = [0.5, 0.1, 0.25, 0.4, 0.6, 0.75, 0.9].map((h) => {
        const d = s.positionAt(h, h);
        return [d.x, d.y, d.z];
      });
    } catch {
      continue;
    }
    n.set(a, { face: s, id: a, keys: f, others: u, circles: c, samples: l });
  }
  const o = /* @__PURE__ */ new Map();
  for (; ; ) {
    for (let c = !0; c; ) {
      c = !1;
      for (const [f, u] of n)
        u.others.some((l) => l.geomType !== "plane" && !n.has(l._identity())) && (n.delete(f), c = !0);
    }
    const s = /* @__PURE__ */ new Map(), r = (c) => {
      let f = s.get(c) ?? c;
      for (; f !== (s.get(f) ?? f); )
        f = s.get(f);
      return s.set(c, f), f;
    };
    for (const c of n.values()) {
      const f = r(c.keys[0]), u = r(c.keys[1]);
      f !== u && s.set(f, u);
    }
    const i = /* @__PURE__ */ new Map();
    for (const c of n.values()) {
      const f = r(c.keys[0]), u = i.get(f);
      u ? u.push(c) : i.set(f, [c]);
    }
    const a = [];
    o.clear();
    for (const c of i.values()) {
      const f = mp(c, t);
      if (f)
        for (const [u, l] of f)
          o.set(u, l);
      else
        a.push(...c.map((u) => u.id));
    }
    if (!a.length)
      return o;
    for (const c of a)
      n.delete(c);
  }
}
function mp(e, t) {
  const n = e[0].circles[0].center, o = e[0].circles[0].normal, s = Math.max(1, ...e.flatMap((b) => b.circles.map((g) => g.radius))), r = (b) => {
    const g = lo(b, n), x = jn(g, o);
    return [Math.hypot(g[0] - x * o[0], g[1] - x * o[1], g[2] - x * o[2]), x];
  }, i = t.angleDeg * Math.PI / 180, a = /* @__PURE__ */ new Map();
  for (const b of e) {
    for (const _ of b.circles) {
      if (Math.abs(jn(_.normal, o)) < 1 - 1e-9)
        return;
      const P = lo(_.center, n), F = jn(P, o);
      if (Math.hypot(P[0] - F * o[0], P[1] - F * o[1], P[2] - F * o[2]) > 1e-7 * s)
        return;
    }
    const [g, x] = [b.circles[0].radius, jn(lo(b.circles[0].center, n), o)], [y, M] = [b.circles[1].radius, jn(lo(b.circles[1].center, n), o)], v = 1e-6 * s, A = b.samples.map(r), [S, w] = A[0];
    let T;
    const E = y - g, N = M - x, C = S - g, D = w - x, O = 2 * (E * D - N * C), I = Math.hypot(E, N);
    if (!(I > v))
      return;
    const k = Math.abs(O) / I <= 2 * v;
    if (k || b.face.geomType === "cylinder" || b.face.geomType === "cone") {
      if (!k)
        return;
      for (const [_, P] of A)
        if (Math.abs((_ - g) * N - (P - x) * E) / I > v)
          return;
      if (b.face.geomType === "cylinder" && (Math.abs(g - y) > v || Math.abs(b.face.radius - g) > v))
        return;
      T = [[g, x], [y, M]];
    } else {
      const _ = E * E + N * N, P = C * C + D * D, F = (D * _ - N * P) / O, R = (E * P - C * _) / O, B = g + F, X = x + R, j = Math.hypot(F, R);
      if (!(j > v) || !Number.isFinite(j))
        return;
      for (const [z, G] of A)
        if (Math.abs(Math.hypot(z - B, G - X) - j) > v)
          return;
      const V = (z, G) => Math.atan2(G - X, z - B), J = (z) => (z % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), ne = V(g, x);
      let Q = J(V(y, M) - ne);
      J(V(S, w) - ne) > Q && (Q -= 2 * Math.PI);
      for (const [z, G] of A)
        if ((Q > 0 ? J(V(z, G) - ne) : J(ne - V(z, G))) > Math.abs(Q) + 1e-9)
          return;
      const be = Math.min(i, 2 * Math.acos(Math.max(-1, 1 - t.tolerance / j))), fe = Math.max(1, Math.ceil(Math.abs(Q) / be - 1e-9));
      T = Array.from({ length: fe + 1 }, (z, G) => G === 0 ? [g, x] : G === fe ? [y, M] : [B + j * Math.cos(ne + Q * G / fe), X + j * Math.sin(ne + Q * G / fe)]);
    }
    if (T.some(([_]) => !(_ > v)))
      return;
    a.set(b.id, T);
  }
  const c = [...a.values()].flat().map(([b]) => b), f = Math.max(8, Math.ceil(360 / t.angleDeg - 1e-9), ...c.map((b) => Math.ceil(Math.PI / Math.max(Math.acos(Math.max(-1, 1 - t.tolerance / b)), 1e-9))));
  if (f > 4096)
    return;
  const u = Math.abs(o[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], l = cr(Jn(u, o)), h = Jn(o, l), d = Array.from({ length: f }, (b, g) => Math.cos(2 * Math.PI * g / f)), p = Array.from({ length: f }, (b, g) => Math.sin(2 * Math.PI * g / f)), m = /* @__PURE__ */ new Map();
  for (const b of e) {
    const g = a.get(b.id), x = new Float64Array(3 * f * g.length);
    g.forEach(([I, k], _) => {
      for (let P = 0; P < f; P++)
        for (let F = 0; F < 3; F++)
          x[3 * (_ * f + P) + F] = n[F] + k * o[F] + I * (d[P] * l[F] + p[P] * h[F]);
    });
    const y = Math.floor((g.length - 1) / 2), M = y * f, v = M + 1, A = M + f + 1, S = (I) => [x[3 * I], x[3 * I + 1], x[3 * I + 2]], w = S(M), T = S(v), E = S(A), N = [0, 1, 2].map((I) => (w[I] + T[I] + E[I]) / 3);
    let C;
    try {
      C = b.face.normalAt(N);
    } catch {
      return;
    }
    const D = jn(Jn(lo(T, w), lo(E, w)), [C.x, C.y, C.z]);
    if (!D)
      return;
    const O = new Uint32Array(6 * f * (g.length - 1));
    for (let I = 0; I + 1 < g.length; I++)
      for (let k = 0; k < f; k++) {
        const _ = I * f + k, P = I * f + (k + 1) % f, F = _ + f, R = P + f;
        O.set(D > 0 ? [_, P, R, _, R, F] : [_, R, P, _, F, R], 6 * (I * f + k));
      }
    m.set(b.id, { vertices: x, triangles: O });
  }
  return m;
}
const Jn = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], cr = (e) => {
  const t = Math.hypot(e[0], e[1], e[2]);
  return e.map((n) => n / t);
};
function gp(e, t, n) {
  const o = e._identity(), s = e.normalAt(), r = /* @__PURE__ */ new Set(), i = t.positions;
  let a;
  const c = /* @__PURE__ */ new Set();
  for (const v of e.edges()) {
    const A = [...v.faces()].filter((w) => w._identity() !== o);
    if (A.length !== 1)
      return;
    const S = A[0];
    if (S.geomType === "plane") {
      if (!(v._isStraight ? v._isStraight() : v.geomType === "line"))
        return;
      const w = v.start, T = v.end, E = t.add(w.x, w.y, w.z), N = t.add(T.x, T.y, T.z);
      a ?? (a = s.x * w.x + s.y * w.y + s.z * w.z), E !== N && r.add(E < N ? `${E},${N}` : `${N},${E}`);
    } else if (c.add(S._identity()), a === void 0) {
      const w = v.start;
      a = s.x * w.x + s.y * w.y + s.z * w.z;
    }
  }
  if (a === void 0)
    return;
  const f = 2e-5 + 1e-9 * Math.abs(a), u = (v) => Math.abs(s.x * i[3 * v] + s.y * i[3 * v + 1] + s.z * i[3 * v + 2] - a) <= f;
  for (const v of c) {
    const A = n.get(v);
    if (!A)
      return;
    for (const [S, w] of A)
      u(S) && u(w) && r.add(S < w ? `${S},${w}` : `${w},${S}`);
  }
  const l = /* @__PURE__ */ new Map();
  for (const v of r) {
    const [A, S] = v.split(",").map(Number);
    for (const [w, T] of [[A, S], [S, A]]) {
      const E = l.get(w);
      E ? E.push(T) : l.set(w, [T]);
    }
  }
  for (const v of l.values())
    if (v.length !== 2)
      return;
  const h = [], d = /* @__PURE__ */ new Set();
  for (const v of l.keys()) {
    if (d.has(v))
      continue;
    const A = [v];
    d.add(v);
    let S = v, w = l.get(v)[0];
    for (; w !== v; ) {
      if (d.has(w))
        return;
      A.push(w), d.add(w);
      const [T, E] = l.get(w), N = T === S ? E : T;
      S = w, w = N;
    }
    if (A.length < 3)
      return;
    h.push(A);
  }
  const p = Math.abs(s.x) < 0.9 ? [1, 0, 0] : [0, 1, 0], m = [s.x, s.y, s.z], b = cr(Jn(p, m)), g = Jn(m, b), x = (v) => {
    let A = 0;
    for (let S = 0, w = v.length - 1; S < v.length; w = S++) {
      const T = v[w], E = v[S], N = i[3 * T] * b[0] + i[3 * T + 1] * b[1] + i[3 * T + 2] * b[2], C = i[3 * T] * g[0] + i[3 * T + 1] * g[1] + i[3 * T + 2] * g[2], D = i[3 * E] * b[0] + i[3 * E + 1] * b[1] + i[3 * E + 2] * b[2], O = i[3 * E] * g[0] + i[3 * E + 1] * g[1] + i[3 * E + 2] * g[2];
      A += N * O - D * C;
    }
    return Math.abs(A);
  }, y = h.map(x), M = y.indexOf(Math.max(...y));
  return [h[M], ...h.filter((v, A) => A !== M)];
}
const vr = (e) => {
  const t = Math.round(e * 1e6) / 1e6;
  return Object.is(t, -0) ? 0 : t;
};
function Qr(e, t) {
  const n = [], o = [], s = new Mo(), r = new Uint32Array(e.positions.length / 3);
  for (let a = 0; a < r.length; a++) {
    const c = Math.round(e.positions[3 * a] * 1e6), f = Math.round(e.positions[3 * a + 1] * 1e6), u = Math.round(e.positions[3 * a + 2] * 1e6);
    let l = s.get(c, f, u);
    l === void 0 && (l = n.length / 3, s.set(c, f, u, l), n.push(vr(e.positions[3 * a]), vr(e.positions[3 * a + 1]), vr(e.positions[3 * a + 2]))), r[a] = l;
  }
  const i = /* @__PURE__ */ new Map();
  for (let a = 0; a < e.indices.length; a += 3) {
    const c = r[e.indices[a]], f = r[e.indices[a + 1]], u = r[e.indices[a + 2]];
    if (!(c === f || f === u || u === c)) {
      o.push(c, f, u);
      for (const l of [_n(c, f), _n(f, u), _n(u, c)])
        i.set(l, (i.get(l) ?? 0) + 1);
    }
  }
  for (const [a, c] of i) {
    const f = Math.floor(a / 67108864), u = a - f * 67108864;
    if (c !== 1 || i.get(_n(u, f)) !== 1)
      throw new L("kernel-failure", $`${t}: the exact tessellation is not a closed surface, so it cannot be displayed.`);
  }
  if (n.length > Rc || o.length > zc)
    throw new L("unsupported", $`${t}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`);
  if (o.length < 12)
    throw new L("kernel-failure", $`${t}: the exact result has no displayable solid.`);
  return { positions: n, indices: o };
}
function wn(e, t, n, o = $i) {
  if (hp(t))
    for (const s of [!0, !1])
      try {
        const r = Rn(e, t, { ...o, bands: s });
        if (!r)
          break;
        if (r.bands && r.planarFallbacks)
          continue;
        return Qr(r, n);
      } catch (r) {
        if (r instanceof L && r.code === "unsupported")
          throw r;
      }
  return Qr(e.tessellate(t, o), n);
}
function ts({ positions: e, indices: t }) {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const [s, r, i] = [3 * t[o], 3 * t[o + 1], 3 * t[o + 2]];
    n += e[s] * (e[r + 1] * e[i + 2] - e[r + 2] * e[i + 1]) - e[s + 1] * (e[r] * e[i + 2] - e[r + 2] * e[i]) + e[s + 2] * (e[r] * e[i + 1] - e[r + 1] * e[i]);
  }
  return n / 6;
}
const yo = 1048576, Ri = 4, Al = Object.freeze({ maxFeatureEdges: 400, maxShellFaces: 160, maxMemoryBytes: 512 * yo, recycleAboveBytes: 192 * yo, requestTimeoutMs: 6e4, maxStepImportBytes: 4 * yo }), bp = Object.freeze({ maxFeatureEdges: 1e3, maxShellFaces: 500, maxMemoryBytes: 2048 * yo, recycleAboveBytes: 512 * yo, requestTimeoutMs: 12e4, maxStepImportBytes: 16 * yo }), yp = Object.freeze({ maxFeatureEdges: 1 / 0, maxShellFaces: 1 / 0, maxMemoryBytes: 1 / 0, recycleAboveBytes: 1 / 0, requestTimeoutMs: 1 / 0, maxStepImportBytes: 1 / 0 });
function wp(e, t = Al) {
  const n = { ...t };
  for (const o of Object.keys(t)) {
    const s = e?.[o];
    typeof s == "number" && s > 0 && (n[o] = s);
  }
  return Object.freeze(n);
}
function Il(e) {
  const t = e.requestTimeoutMs;
  return Number.isFinite(t) && t > 0 ? Math.max(1, Math.floor(t / 2e3)) : void 0;
}
function kl(e) {
  const t = Il(e);
  return { ...Number.isFinite(e.maxMemoryBytes) && e.maxMemoryBytes > 0 ? { maxMemoryBytes: e.maxMemoryBytes } : {}, ...t !== void 0 ? { guardSeconds: t } : {} };
}
const xp = (e) => {
  const t = e.part;
  return t && typeof t.faces == "function" ? t : void 0;
};
function Mp(e, t) {
  const [n, o, s] = t.faceNormal, r = Math.hypot(n, o, s);
  if (!(r > 0))
    return;
  const i = [n / r, o / r, s / r], a = e.filter((f) => {
    if (f.isPlanar === !1 || f.isPlanar === void 0 && f.geomType !== "plane")
      return !1;
    const u = f.normalAt();
    return u.x * i[0] + u.y * i[1] + u.z * i[2] > 1 - 1e-9;
  });
  if (!t.outermost)
    return a.length === 1 ? a[0] : void 0;
  const c = (f) => {
    const u = f.center?.();
    return u ? u.x * i[0] + u.y * i[1] + u.z * i[2] : 0;
  };
  return a.sort((f, u) => c(u) - c(f))[0];
}
function Nl(e, t, n = "all") {
  const o = xp(e);
  if (!o)
    return;
  const s = [...o.faces()];
  let r;
  if (t !== "shell" && t !== "draft" && n !== "all" && "edgeIndices" in n) {
    if (!o.edges)
      return;
    const c = [...o.edges()];
    r = n.edgeIndices.map((f) => c[f]).filter(Boolean);
  } else if (t !== "shell" && t !== "draft" && n !== "all") {
    const c = Mp(s, n);
    if (!c)
      return { edges: 0, curvedEdges: 0, faces: s.length, weightedEdges: 0 };
    r = c.edges();
  } else if (o.edges)
    r = o.edges();
  else {
    const c = /* @__PURE__ */ new Map();
    let f = 0;
    for (const u of s)
      for (const l of u.edges())
        c.set(l._identity?.() ?? String(f++), l);
    r = c.values();
  }
  let i = 0, a = 0;
  for (const c of r)
    i++, c.geomType !== "line" && a++;
  return { edges: i, curvedEdges: a, faces: s.length, weightedEdges: i - a + Ri * a };
}
function Pl(e, t, n, o) {
  if (!Number.isFinite(o.maxFeatureEdges) && !Number.isFinite(o.maxShellFaces))
    return;
  const s = Nl(e, t, n);
  if (s) {
    if (t === "shell") {
      if (s.faces > o.maxShellFaces)
        throw new L("unsupported", $`Shelling a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Shell a simpler body, or add the holes after shelling.`);
    } else if (t === "draft") {
      if (s.faces > o.maxShellFaces)
        throw new L("unsupported", $`Drafting a body with ${s.faces} faces is too much for the exact kernel on this device, which allows ${o.maxShellFaces}. Draft a simpler body, or add the details after the draft. The model was not changed.`);
    } else if (s.weightedEdges > o.maxFeatureEdges) {
      const r = Math.floor(o.maxFeatureEdges / Ri), i = o.maxFeatureEdges;
      throw new L("unsupported", t === "fillet" ? $`Rounding ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.` : $`Beveling ${s.edges} edges (${s.curvedEdges} of them curved) at once is too much for the exact kernel on this device, which allows about ${r} curved or ${i} straight edges per feature. Choose a face with fewer edges.`);
    }
    return s;
  }
}
const en = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], Bt = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], bt = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Zt = (e) => Math.hypot(e[0], e[1], e[2]), kn = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2] + e.t[n]), vo = (e, t) => [0, 1, 2].map((n) => e.r[n][0] * t[0] + e.r[n][1] * t[1] + e.r[n][2] * t[2]), Va = (e, t) => ({ r: [0, 1, 2].map((n) => [0, 1, 2].map((o) => e.r[n][0] * t.r[0][o] + e.r[n][1] * t.r[1][o] + e.r[n][2] * t.r[2][o])), t: kn(e, t.t) }), Xa = (e) => {
  const t = [0, 1, 2].map((o) => [0, 1, 2].map((s) => e.r[s][o])), n = [0, 1, 2].map((o) => -(t[o][0] * e.t[0] + t[o][1] * e.t[1] + t[o][2] * e.t[2]));
  return { r: t, t: n };
}, _s = { r: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], t: [0, 0, 0] };
function vp(e) {
  const { o: t, u: n, v: o } = e.flat, { origin: s, u: r, v: i } = e.frame, a = [0, 1, 2].map((h) => r[h] * n[0] + i[h] * o[0]), c = [0, 1, 2].map((h) => r[h] * n[1] + i[h] * o[1]), f = Bt(a, c), u = [0, 1, 2].map((h) => [a[h], c[h], f[h]]), l = vo({ r: u }, [t[0], t[1], 0]);
  return { r: u, t: bt(s, l) };
}
function _l(e) {
  const t = e.r[0][0] + e.r[1][1] + e.r[2][2], n = Math.acos(Math.max(-1, Math.min(1, (t - 1) / 2)));
  if (n < 1e-9)
    return;
  let o = [e.r[2][1] - e.r[1][2], e.r[0][2] - e.r[2][0], e.r[1][0] - e.r[0][1]];
  Zt(o) < 1e-9 && (o = [0, 1, 2].map((g) => [0, 1, 2].map((x) => e.r[x][g] + (x === g ? 1 : 0))).sort((g, x) => Zt(x) - Zt(g))[0]);
  const s = o.map((b) => b / Zt(o)), r = en(e.t, s), i = bt(e.t, s.map((b) => b * r)), a = Math.abs(s[0]) < 0.9 ? Bt(s, [1, 0, 0]) : Bt(s, [0, 1, 0]), c = a.map((b) => b / Zt(a)), f = Bt(s, c), u = bt(c, vo(e, c)), l = bt(f, vo(e, f)), h = en(Bt(u, l), s);
  if (Math.abs(h) < 1e-12)
    return;
  const d = en(Bt(i, l), s) / h, p = en(Bt(u, i), s) / h;
  return { c: [0, 1, 2].map((b) => c[b] * d + f[b] * p), w: s, angle: n };
}
function $p(e, t) {
  if (t >= 1)
    return e;
  const n = _l(e);
  if (!n)
    return { r: _s.r, t: e.t.map((g) => g * t) };
  const { c: o, w: s, angle: r } = n, i = en(e.t, s), a = Math.abs(s[0]) < 0.9 ? Bt(s, [1, 0, 0]) : Bt(s, [0, 1, 0]), c = a.map((g) => g / Zt(a)), f = r * t, u = Math.cos(f), l = Math.sin(f), h = [[0, -s[2], s[1]], [s[2], 0, -s[0]], [-s[1], s[0], 0]], d = [0, 1, 2].map((g) => [0, 1, 2].map((x) => (g === x ? u : 0) + l * h[g][x] + (1 - u) * s[g] * s[x])), m = (en(Bt(c, vo(e, c)), s) >= 0 ? 1 : -1) > 0 ? d : [0, 1, 2].map((g) => [0, 1, 2].map((x) => (g === x ? u : 0) - l * h[g][x] + (1 - u) * s[g] * s[x])), b = bt(o, vo({ r: m }, o)).map((g, x) => g + s[x] * i * t);
  return { r: m, t: b };
}
function Ha(e, t) {
  const [n, o, s] = t, r = Bt(bt(o, n), bt(s, n)), i = Zt(r);
  if (i < 1e-12)
    return !1;
  const a = e.map((c) => en(bt(c, n), r) / i);
  return [0, 1, 2].some((c) => {
    const f = (c + 1) % 3;
    if (!(a[c] > 1e-5 && a[f] < -1e-5 || a[c] < -1e-5 && a[f] > 1e-5))
      return !1;
    const u = a[c] / (a[c] - a[f]), l = [0, 1, 2].map((h) => e[c][h] + (e[f][h] - e[c][h]) * u);
    return [[n, o], [o, s], [s, n]].every(([h, d]) => en(Bt(bt(d, h), bt(l, h)), r) > -1e-9 * i);
  });
}
function Ka(e, t, n, o) {
  const s = [];
  for (const i of e) {
    const a = (i[0][0] + i[1][0] + i[2][0]) / 3, c = (i[0][1] + i[1][1] + i[2][1]) / 3, f = (h) => [h[0] + (a - h[0]) * 1e-3, h[1] + (c - h[1]) * 1e-3, 0], u = i.map(f), l = u.map((h) => [h[0] + n[0] * t * 0.999, h[1] + n[1] * t * 0.999, h[2] + n[2] * t * 0.999]);
    s.push(u.map((h) => kn(o, h)), l.map((h) => kn(o, h)));
  }
  const r = s.map((i) => ({ min: [0, 1, 2].map((a) => Math.min(i[0][a], i[1][a], i[2][a])), max: [0, 1, 2].map((a) => Math.max(i[0][a], i[1][a], i[2][a])) }));
  return { faces: s, boxes: r, min: [0, 1, 2].map((i) => Math.min(...r.map((a) => a.min[i]))), max: [0, 1, 2].map((i) => Math.max(...r.map((a) => a.max[i]))) };
}
const $r = (e, t) => [0, 1, 2].every((n) => e.min[n] <= t.max[n] && t.min[n] <= e.max[n]), Wa = (e, t) => $r(e, t) && e.faces.some((n, o) => $r(e.boxes[o], t) && t.faces.some((s, r) => $r(e.boxes[o], t.boxes[r]) && (Ha(n, s) || Ha(s, n))));
function Ep(e, t, n, o = 2e4) {
  const s = e.map(vp), r = t.map((O) => O.from !== O.to && e[O.from] && e[O.to]), i = e.map(() => -1);
  t.forEach((O, I) => {
    r[I] && i[O.to] < 0 && O.to !== 0 && (i[O.to] = I);
  });
  const a = t.map((O, I) => r[I] ? Va(Xa(s[O.from]), s[O.to]) : _s), c = e.map((O, I) => {
    const k = vo(Xa(s[I]), O.frame.n.map((P) => -P)), _ = Zt(k) || 1;
    return k.map((P) => P / _);
  }), f = (O) => {
    const I = [];
    for (let k = O, _ = 0; i[k] >= 0 && _ < 1e3; _++)
      I.unshift(i[k]), k = t[i[k]].from;
    return I;
  }, u = e.map((O, I) => f(I)), l = (O, I, k, _ = 1) => u[O].reduce((P, F) => Va(P, F === k ? $p(a[F], _) : I.has(F) ? a[F] : _s), _s), h = (O, I) => t.some((k, _) => r[_] && (k.from === O && k.to === I || k.from === I && k.to === O)), d = e.flatMap((O) => O.triangles.flat()), p = d.length ? Math.hypot(Math.max(...d.map((O) => O[0])) - Math.min(...d.map((O) => O[0])), Math.max(...d.map((O) => O[1])) - Math.min(...d.map((O) => O[1]))) : 100, m = Math.max(p, 20), b = t.map((O, I) => {
    if (!r[I])
      return;
    const k = _l(a[I]);
    if (!k)
      return;
    const _ = e[O.to].triangles.flat(), P = e[O.from].triangles.flat();
    if (!_.length || !P.length)
      return;
    let F = 1 / 0, R = -1 / 0, B = 0, X = 0, j = 0, V = 0;
    for (const ee of _) {
      const pe = [ee[0], ee[1], 0], le = en(bt(pe, k.c), k.w);
      le < F && (F = le), le > R && (R = le), B += ee[0], X += ee[1];
    }
    for (const ee of P)
      j += ee[0], V += ee[1];
    B /= _.length, X /= _.length, j /= P.length, V /= P.length;
    const J = Math.min(1, (R - F) * 0.1);
    if (R - F <= J * 2 + 1e-3)
      return;
    const ne = (F + R) / 2, Q = [k.c[0] + k.w[0] * ne, k.c[1] + k.w[1] * ne, k.c[2] + k.w[2] * ne], be = (ee) => {
      const pe = bt(ee, Q), le = en(pe, k.w), $e = bt(pe, k.w.map((ce) => ce * le)), Re = Zt($e) || 1;
      return $e.map((ce) => ce / Re);
    }, fe = be([j, V, 0]), z = be(kn(a[I], [B, X, 0])), G = [fe[0] + z[0], fe[1] + z[1], fe[2] + z[2]], te = Zt(G), Z = te > 1e-6 ? G.map((ee) => ee / te) : en(bt(kn(a[I], [B, X, 0]), [B, X, 0]), c[O.from]) >= 0 ? c[O.from] : c[O.from].map((ee) => -ee), ie = Math.max(n * 2, 0.5), xe = (ee, pe) => [k.c[0] + k.w[0] * ee + Z[0] * pe, k.c[1] + k.w[1] * ee + Z[1] * pe, k.c[2] + k.w[2] * ee + Z[2] * pe], Ie = xe(F + J, ie), Ve = xe(R - J, ie), Le = xe(R - J, ie + m), q = xe(F + J, ie + m);
    return [[Ie, Ve, Le], [Ie, Le, q]];
  }), g = (O) => {
    const I = O.map((k) => ({ min: [0, 1, 2].map((_) => Math.min(k[0][_], k[1][_], k[2][_])), max: [0, 1, 2].map((_) => Math.max(k[0][_], k[1][_], k[2][_])) }));
    return { faces: O, boxes: I, min: [0, 1, 2].map((k) => Math.min(...I.map((_) => _.min[k]))), max: [0, 1, 2].map((k) => Math.max(...I.map((_) => _.max[k]))) };
  };
  let x = 0;
  function y(O, I) {
    const k = e.map((F, R) => u[R].includes(O));
    let _ = 0;
    e.forEach((F, R) => {
      if (!k[R])
        return;
      const B = l(R, I, O, 0), X = l(R, I, O, 1);
      for (const j of F.triangles)
        for (const V of j) {
          const J = [V[0], V[1], 0];
          _ = Math.max(_, Zt(bt(kn(X, J), kn(B, J))));
        }
    });
    const P = Math.max(4, Math.min(48, Math.ceil(_ * 1.6 / Math.max(n, 1e-3))));
    for (let F = 1; F <= P; F++) {
      const R = F / P;
      x++;
      const B = e.map((X, j) => Ka(X.triangles, n, c[j], l(j, I, O, R)));
      for (let X = 0; X < e.length; X++)
        if (k[X]) {
          for (let j = 0; j < e.length; j++)
            if (!k[j] && !h(X, j) && Wa(B[X], B[j]))
              return j;
        }
    }
    return -1;
  }
  function M(O) {
    const I = /* @__PURE__ */ new Set(), k = [];
    for (const _ of O) {
      const P = b[_];
      if (P) {
        const F = e.map((X, j) => Ka(X.triangles, n, c[j], l(j, I, _, 1))), R = l(t[_].from, I, _, 1), B = g(P.map((X) => X.map((j) => kn(R, j))));
        for (let X = 0; X < e.length; X++)
          if (X !== t[_].from && X !== t[_].to && Wa(B, F[X])) {
            k.push({ bend: _, region: X });
            break;
          }
      }
      I.add(_);
    }
    return k;
  }
  const v = t.map((O, I) => I).filter((O) => r[O]), A = [], S = /* @__PURE__ */ new Set();
  let w = !0;
  for (const O of v) {
    const I = y(O, S);
    if (I >= 0) {
      A.push({ bend: O, region: I }), w = !1;
      break;
    }
    S.add(O);
  }
  if (w) {
    const O = M(v);
    return { steps: v, blocked: A, ...O.length ? { toolingBlocked: O } : {} };
  }
  const T = [], E = /* @__PURE__ */ new Set(), N = () => {
    if (T.length === v.length)
      return !0;
    for (const O of v)
      if (!(E.has(O) || x > o) && !(y(O, E) >= 0)) {
        if (E.add(O), T.push(O), N())
          return !0;
        E.delete(O), T.pop();
      }
    return !1;
  };
  if (N()) {
    const O = M(T);
    return { steps: [...T], blocked: A, ...O.length ? { toolingBlocked: O } : {} };
  }
  const C = new Set(v), D = [];
  for (const O of v) {
    C.delete(O);
    const I = y(O, C);
    I >= 0 && D.push({ bend: O, region: I }), C.add(O);
  }
  return { blocked: D.length ? D : A };
}
const W = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], ae = (e, t, n = 1) => [e[0] + t[0] * n, e[1] + t[1] * n, e[2] + t[2] * n], re = (e, t) => ae(e, t, -1), Be = (e, t) => [e[0] * t, e[1] * t, e[2] * t], ht = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Ft = (e) => Math.hypot(e[0], e[1], e[2]), et = (e) => Be(e, 1 / (Ft(e) || 1)), kt = Math.PI / 180, we = (e) => {
  throw new L("invalid-input", e);
}, wt = /* @__PURE__ */ new WeakMap(), Sp = (e) => wt.get(e);
function xn(e, t) {
  const n = e && wt.get(e);
  return n && e !== t && wt.set(t, n), t;
}
function Ya(e, t, n, o, s = 1) {
  const r = wt.get(e);
  if (!r)
    return t;
  const i = (c) => [c[0] * s, c[1] * s], a = (c) => ({ origin: o(c.origin), u: n(c.u), v: n(c.v), n: n(c.n) });
  return wt.set(t, {
    ...r,
    thickness: r.thickness * s,
    regions: r.regions.map((c) => ({ ...c, frame: a(c.frame), flat: { ...c.flat, o: i(c.flat.o) } })),
    bends: r.bends.map((c) => ({ ...c, radius: c.radius * s, allowance: c.allowance * s, axis: o(c.axis), along: n(c.along), start: n(c.start), out: n(c.out), strip: { ...c.strip, o: i(c.strip.o), from: c.strip.from * s, to: c.strip.to * s } }))
  }), t;
}
function Tp(e, t) {
  const n = wt.get(e)?.bends.find((o) => o.feature === t);
  return n && { radius: n.radius, kFactor: n.kFactor, kSource: n.din ? "din6935" : "feature", allowance: n.allowance, ...n.position ? { bendPosition: n.position, cutBack: n.cutBack ?? 0 } : {} };
}
const as = (e, t, n) => [e.o[0] + t * e.u[0] + n * e.v[0], e.o[1] + t * e.u[1] + n * e.v[1]], $o = (e, t, n) => [t * e.u[0] + n * e.v[0], t * e.u[1] + n * e.v[1]], Eo = (e, t) => {
  const n = re(t, e.origin);
  return [W(n, e.u), W(n, e.v)];
}, ei = (e, t, n) => ae(ae(e.origin, e.u, t), e.v, n), zn = (e) => wt.get(e) ?? we($("This body is not sheet metal. Make a sheet of a flat plate first (sheetmetal plate).")), jt = (e, t, n) => Math.abs(e - t) <= 1e-6 * Math.max(1, n);
function Ap(e, t, n) {
  const o = () => we($("A sheet is a flat plate of one thickness: extrude a closed sketch, and round or bevel its edges after bending."));
  if (e.solidCount(t) !== 1)
    return we($("A sheet is one piece; this body has several."));
  const { faces: s } = e.topology(t), r = s.filter((g) => g.surface === "plane").sort((g, x) => x.area - g.area)[0];
  if (!r)
    return o();
  const i = s.filter((g) => g.surface === "plane" && W(g.normal, r.normal) < -1 + 1e-9 && jt(g.area, r.area, r.area)).sort((g, x) => W(re(r.point, x.point), r.normal) - W(re(r.point, g.point), r.normal))[0], a = i ? W(re(r.point, i.point), r.normal) : 0;
  if (!i || !(a > 0) || !jt(e.volume(t), a * r.area, a * r.area))
    return o();
  const c = [0, 1, 2].reduce((g, x) => Math.abs(r.normal[x]) > Math.abs(r.normal[g]) + 1e-9 ? x : g, 0), f = r.normal[c] > 0 ? r : i, u = f === r ? i : r, l = et(f.normal);
  if (!f.name || !u.name)
    return o();
  const h = c === 0 ? [0, 1, 0] : [1, 0, 0], d = et(ae(h, l, -W(h, l))), p = c === 2 ? [0, 1, 0] : [0, 0, 1], m = et(ae(ae(p, l, -W(p, l)), d, -W(p, d))), b = e.nameFaces(t, s.map(() => null));
  return wt.set(b, { thickness: a, radius: n.size, kFactor: n.kFactor ?? Lc, regions: [{ feature: "", a: f.name, b: u.name, frame: { origin: Be(l, W(l, f.point)), u: d, v: m, n: l }, flat: { o: [0, 0], u: [1, 0], v: [0, 1] } }], bends: [] }), b;
}
function zi(e, t, n, o) {
  const s = n.radius ?? t.radius, r = n.kFactor ?? t.kFactor, { thickness: i } = t;
  s >= Fr || we($`The inside radius of a bend must be at least ${Fr} mm.`);
  const a = r === "din6935" ? (e.sheetMetal.bendAllowance(90, { radius: s, thickness: i, kFactor: "din6935" }) / (90 * kt) - s) / i : r;
  return { angle: o, radius: s, kFactor: a, din: r === "din6935", allowance: o * kt * (s + a * i) };
}
const Ae = (e) => String(Number(e.toFixed(3)));
function Li(e, t) {
  const n = e instanceof Error ? e.message : String(e);
  if (/not cut free/i.test(n))
    return we($`Beside this bend the sheet stands still, so it would tear. Cut a slot at both ends of the bend first, from the edge to at least ${Ae(t / 2)} mm past the bend line, or bend along a whole side.`);
  if (/does not cross the sheet/i.test(n))
    return we($("The bend line does not cross the sheet."));
  if (/does not cut the sheet in two/i.test(n))
    return we($`The bend does not divide the sheet in two. Keep the line at least ${Ae(t / 2)} mm away from edges along it, and let it cross the whole sheet.`);
  if (/holds more than the sheet/i.test(n))
    return we($("Another bend or flange stands where this bend would be. Move the bend line."));
  throw e;
}
const Bi = (e, t, n) => {
  const o = e.bbox(t), s = e.bbox(n);
  if ([0, 1, 2].some((i) => o.max[i] <= s.min[i] || s.max[i] <= o.min[i]))
    return 0;
  const r = e.intersect(t, n);
  return Math.abs(e.volume(r));
};
function fn(e, t, { u: n, v: o }, s) {
  const r = ht(n, o), i = [[n[0], o[0], r[0]], [n[1], o[1], r[1]], [n[2], o[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.max(-1, Math.min(1, (a - 1) / 2)), f = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]], u = Ft(f) / 2;
  let l = t;
  if (u > 1e-12)
    l = e.rotate(l, et(f), Math.atan2(u, c) / kt);
  else if (c < 0) {
    const h = [0, 1, 2].reduce((p, m) => i[m][m] > i[p][p] ? m : p, 0), d = [0, 1, 2].map((p) => (i[p][h] + (h === p ? 1 : 0)) / 2);
    l = e.rotate(l, et(d), 180);
  }
  return e.translate(l, [s[0], s[1], s[2]]);
}
function Ip(e, t, n) {
  const o = Rn(e, t, { tolerance: 0.02, angleDeg: 10, faces: !0 });
  if (!o?.faceOf)
    return !1;
  const s = [[], []];
  for (let i = 0; i < o.faceOf.length; i++) {
    const a = n(o.faceOf[i]);
    if (a === void 0)
      continue;
    const c = [0, 1, 2].map((f) => {
      const u = 3 * o.indices[3 * i + f];
      return [o.positions[u], o.positions[u + 1], o.positions[u + 2]];
    });
    s[a].push({ p: c, min: [0, 1, 2].map((f) => Math.min(c[0][f], c[1][f], c[2][f])), max: [0, 1, 2].map((f) => Math.max(c[0][f], c[1][f], c[2][f])) });
  }
  const r = (i, a) => {
    const [c, f, u] = a.p, l = ht(re(f, c), re(u, c)), h = Ft(l);
    if (h < 1e-12)
      return !1;
    const d = i.p.map((p) => W(re(p, c), l) / h);
    return [0, 1, 2].some((p) => {
      const m = (p + 1) % 3, b = d[p], g = d[m];
      if (!(b > 1e-5 && g < -1e-5 || b < -1e-5 && g > 1e-5))
        return !1;
      const x = ae(i.p[p], re(i.p[m], i.p[p]), b / (b - g));
      return [[c, f], [f, u], [u, c]].every(([y, M]) => W(ht(re(M, y), re(x, y)), l) >= 0);
    });
  };
  return s[0].some((i) => s[1].some((a) => [0, 1, 2].every((c) => i.min[c] < a.max[c] && a.min[c] < i.max[c]) && (r(i, a) || r(a, i))));
}
const Cl = (e, t, n) => e.name === t.name && e.surface === t.surface && jt(e.area, t.area, e.area) && (e.surface !== "plane" ? jt(e.radius ?? 0, t.radius ?? 0, n) : W(e.normal, t.normal) > 1 - 1e-9 && Math.abs(W(re(e.point, t.point), e.normal)) < 1e-6 * Math.max(1, n)), So = (e) => e.edges.reduce((t, n) => n.points.reduce((o, s) => Math.max(o, Math.abs(s[0]), Math.abs(s[1]), Math.abs(s[2])), t), 1);
function lr(e, t, n, o, s) {
  const r = n.faces.filter((i, a) => !qn(s[a] ?? i.name)).sort((i, a) => i.point[0] - a.point[0] || i.point[1] - a.point[1] || i.point[2] - a.point[2]);
  return r.forEach((i, a) => {
    s[i.index] = Ut(o, `w${a}.${r.length}`);
  }), e.nameFaces(t, s);
}
function qa(e, t, n) {
  const o = t.edges[n], s = o.faces.map((f) => t.faces[f].name), r = e.regions.findIndex((f) => s.includes(f.a) || s.includes(f.b)), i = e.regions[r], a = i && o.faces.find((f) => [i.a, i.b].includes(t.faces[f].name)), c = o.faces.find((f) => f !== a);
  return !i || a === void 0 || c === void 0 || o.curve !== "line" || Math.abs(W(t.faces[c].normal, t.faces[a].normal)) > 1e-6 || t.faces[c].surface !== "plane" ? we($("A flange stands on a straight edge between a flat side of the sheet and its rim. Choose such an edge.")) : { p: o.points[0], q: o.points.at(-1), region: r, top: t.faces[a].name === i.a };
}
function Qn(e, t, n, o = [0, 0, 0]) {
  const s = et(re(n.q, n.p)), r = ae(n.p, o), i = n.top ? t.regions[n.region].a : t.regions[n.region].b, a = (c) => Ft(ht(re(c, r), s)) < 1e-5 * Math.max(1, Ft(r));
  return e.edges.flatMap((c) => c.curve === "line" && c.faces.some((f) => e.faces[f].name === i && e.faces[f].surface === "plane") && a(c.points[0]) && a(c.points.at(-1)) ? [{ index: c.index, p: c.points[0], q: c.points.at(-1) }] : []);
}
function kp(e, t) {
  const n = [], o = [], s = (i) => o[i] === i ? i : o[i] = s(o[i]), r = (i) => {
    const a = n.findIndex((c) => Ft(re(c, i)) < 1e-6 * Math.max(1, Ft(i)));
    return a >= 0 ? a : (n.push(i), o.push(n.length - 1), n.length - 1);
  };
  for (const i of e.edges)
    i.faces.includes(t) && (o[s(r(i.points[0]))] = s(r(i.points.at(-1))));
  return new Set(o.map((i, a) => s(a))).size;
}
function Ol(e, t, n, o, s, r, i) {
  const a = zn(n), c = e.topology(n), f = 4 * So(c), u = et(re(s.q, s.p)), l = ht(r, u), h = (k) => W(re(k, s.p), r), d = Be(ae(s.p, s.q), 0.5), p = s.top ? a.regions[s.region].a : a.regions[s.region].b, m = (k, _) => fn(e, e.translate(e.extrude(e.profile.polygon([[[k[0], k[1]], [_[0], k[1]], [_[0], _[1]], [k[0], _[1]]]]), _[2] - k[2]), [0, 0, k[2]]), { u: r, v: u, origin: ae(s.p, [0, 0, 0]) }, s.p), b = e.components(e.intersect(n, m([-i, -f, -f], [1, f, f]))), g = b.find((k) => Qn(e.topology(k), a, s).some((_) => W(re(_.p, d), u) * W(re(_.q, d), u) <= 0));
  if (!g)
    throw new L("kernel-failure", $("The sheet could not be cut back for this bend. The model was not changed."));
  const x = e.topology(g), y = x.edges.flatMap((k) => k.points), M = new Set(x.faces.map((k) => k.name)), v = () => we($`The outside size can only stay if the sheet is cut back by ${Ae(i)} mm for this bend, and there is not that much sheet here. Bend it at the edge (position edge), or use a smaller radius or angle.`);
  for (const k of a.bends)
    if ((M.has(k.inner) || M.has(k.outer)) && Math.abs(W(k.along, r)) < 1 - 1e-7)
      return Math.abs(W(k.along, r)) < 1e-7 ? we($`The outside size can only stay if the sheet is cut back by ${Ae(i)} mm, and the bend of ${t.nodes[k.feature]?.name ?? k.feature} lies there. Bend it at the edge (position edge), or use a smaller radius or angle.`) : we($`This flange meets ${t.nodes[k.feature]?.name ?? k.feature} at a corner that is not square. There the outside size cannot be kept yet. At corners under 90° both can bend at the edge (position edge); at wider ones flanges side by side are not possible yet.`);
  if (y.some((k) => h(k) > 1e-5))
    return we($`Beside this bend the sheet stands still, so it would tear. Cut a slot at both ends of the bend first, from the edge to at least ${Ae(i)} mm past where the bend starts, or bend along a whole side.`);
  const A = (k) => {
    const _ = k.map((P) => P.name?.split("/").pop().split(":")[0]).map((P) => P && t.nodes[P]).find((P) => P && P.kind === "exact-feature");
    return we($`${_ ? _.name : $("A hole")} lies where this flange bends, because the outside size stays and the sheet is cut back by ${Ae(i)} mm. Move it, or bend at the edge (position edge).`);
  }, S = x.faces.filter((k) => _p(t, k.name) === "cutout"), w = b.length === 1 ? m([-i, Math.min(...y.map((k) => W(re(k, s.p), u))) - 1, Math.min(...y.map((k) => W(re(k, s.p), l))) - 1], [1, Math.max(...y.map((k) => W(re(k, s.p), u))) + 1, Math.max(...y.map((k) => W(re(k, s.p), l))) + 1]) : g;
  if (Qn(x, a, s).length > 1 || x.faces.some((k) => k.name === p && k.surface === "plane" && kp(x, k.index) > 1))
    return A(S);
  let T;
  try {
    T = e.subtract(n, w);
  } catch {
    return v();
  }
  if (!(e.volume(T) > 1e-6) || e.solidCount(T) !== 1)
    return v();
  const E = e.topology(T), N = Qn(E, a, s, Be(r, -i));
  if (!N.length)
    return v();
  if (N.length > 1)
    return A(S);
  const C = (k, _) => new Set(k.edges.filter((P) => P.faces.includes(_)).flatMap((P) => P.faces).filter((P) => P !== _).map((P) => k.faces[P].name)), D = (k, _) => k.faces.filter((P) => P.surface === "plane" && W(P.normal, r) > 1 - 1e-7 && Math.abs(h(P.point) - _) < 1e-5), O = D(c, 0).map((k) => ({ name: k.name, next: C(c, k.index) })), I = E.faces.map(() => null);
  for (const k of D(E, -i)) {
    const _ = C(E, k.index);
    let P = null, F = 0;
    for (const R of O) {
      const B = [...R.next].filter((X) => X && _.has(X)).length;
      B > F && (F = B, P = R.name);
    }
    P && (I[k.index] = P);
  }
  return xn(n, lr(e, T, E, o, I));
}
function Np(e, t) {
  const n = zl(e, e.nodes[t]?.source ?? ""), o = n.map((c) => e.nodes[c]);
  let s = -1;
  o.forEach((c, f) => {
    c?.kind === "exact-feature" && Pp(c.operation) && (s = f);
  });
  const r = (c) => c?.kind === "exact-feature" && (c.operation === "fillet" || c.operation === "chamfer") || c?.kind === "boolean" && c.operation === "subtract", i = s < 0 ? [] : o.slice(s + 1), a = [...i].reverse().find((c) => c && !r(c)) ?? i[0];
  a && we($`${a.name} broke the sheet: after it the body is no longer one sheet of one thickness. Cut sheet metal with Cut-out (sheetmetal cut), straight through a flat part of the sheet, then ${e.nodes[t]?.name ?? t} can follow.`);
}
const Pp = (e) => e === "sheet" || e === "flange" || e === "bend" || e === "cutout", _p = (e, t) => {
  const n = t ? e.nodes[t.split("/").pop().split(":")[0]] : void 0;
  return n?.kind === "exact-feature" ? n.operation : void 0;
};
function Cp(e, t, n, o, s, r, i) {
  const a = zn(n), { thickness: c } = a, f = s.angle, u = zi(e, a, s, f), { radius: l, allowance: h } = u, d = a.regions[r.region], p = (l + c) * Math.tan(f * kt / 2), m = s.size;
  if (m <= p + 1e-6 && we($`This flange must be longer than ${Ae(p)} mm: that much of its length is the bend itself (radius ${Ae(l)}, thickness ${Ae(c)}, ${Ae(f)}°).`), s.inset)
    return Dl(e, t, n, o, s, r, i, { steps: [{ arc: f, r: l }, { line: m - p }], reach: s.bendPosition === "inward" ? p : 0, kind: "flange", inset: s.inset, ...s.relief ? { relief: s.relief } : {}, setback: p });
  const b = () => we($("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), g = e.topology(n), [x, ...y] = Qn(g, a, r).filter((he) => [he.p, he.q].every((at) => W(re(at, r.p), re(at, r.q)) < 1e-6));
  if (!x || y.length)
    return b();
  const M = et(g.edges[x.index].faces.map((he) => g.faces[he]).find((he) => he.name !== d.a && he.name !== d.b).normal), v = s.bendPosition === "inward", A = v ? Ol(e, t, n, o, { ...r, p: x.p, q: x.q }, M, p) : n, S = v ? e.topology(A) : g, w = v ? Qn(S, a, { ...r, p: x.p, q: x.q }, Be(M, -p))[0] : x;
  if (!w)
    return b();
  const T = w.index;
  let [E, N] = [w.p, w.q];
  const C = et(re(N, E)), D = W(C, d.frame.u), O = W(C, d.frame.v);
  (Math.abs(D) > 1e-9 ? D < 0 : O < 0) && ([E, N] = [N, E]);
  const I = et(re(N, E)), k = Ft(re(N, E)), _ = r.top ? d.frame.n : Be(d.frame.n, -1), P = W(re(E, d.frame.origin), I), F = Math.cos(f * kt), R = Math.sin(f * kt), B = ae(Be(M, F), _, R), X = ae(Be(_, F), M, -R), j = ae(E, _, l), V = ae(j, X, -(r.top ? l : l + c)), J = { origin: ae(V, B, -p), u: I, v: B, n: r.top ? X : Be(X, -1) }, ne = { ...J, origin: ae(J.origin, I, -P) }, Q = Math.min(1e-3, c / 100), be = e.translate(e.extrude(e.profile.polygon([[[Q, p + Q], [k - Q, p + Q], [k - Q, m - Q], [Q, m - Q]]]), c - 2 * Q), [0, 0, Q]), fe = W(ht(J.u, J.v), J.n) > 0 ? Be(J.n, -c) : [0, 0, 0];
  m - p > 2 * Q && k > 2 * Q && Bi(e, fn(e, be, J, ae(J.origin, fe)), A) > 1e-6 && we($("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  let z;
  try {
    z = e.sheetMetal.flange(A, [T], m, { radius: l, angle: f, kFactor: u.kFactor });
  } catch (he) {
    return /holds more than the sheet/i.test(he instanceof Error ? he.message : "") ? we($("Another bend or flange reaches beside this edge. At a corner wider than 90° leave a gap between the two flanges: an inset of at least 0.05 mm at that end (--inset).")) : Li(he, h);
  }
  const G = e.volume(z) - e.volume(A), te = k * c * (m - p + f * kt * (l + c / 2));
  if (Math.abs(G - te) > 1e-5 * te)
    throw new L("kernel-failure", $`The exact kernel built a flange of ${Ae(G)} mm³ instead of ${Ae(te)} mm³. The model was not changed.`);
  const Z = e.topology(z), ie = So(Z), xe = Ut(o, `fbi${i}`), Ie = Ut(o, `fbo${i}`), Ve = Z.faces.map((he) => {
    if (S.faces.some((se) => Cl(se, he, ie)))
      return null;
    const at = (se) => Ut(o, se + i), pt = (se, Ce) => he.surface === "plane" && W(he.normal, se) > 1 - 1e-7 && Math.abs(W(re(he.point, Ce), se)) < 1e-5 * ie;
    if (he.surface === "cylinder")
      return jt(he.radius ?? 0, l, ie) ? xe : jt(he.radius ?? 0, l + c, ie) ? Ie : null;
    const st = ae(j, X, -l);
    if (pt(X, st))
      return at("fi");
    if (pt(Be(X, -1), ae(j, X, -(l + c))))
      return at("fo");
    if (pt(B, ae(ne.origin, B, m)))
      return at("fe");
    const qe = pt(Be(I, -1), E) ? "s" : pt(I, N) ? "z" : void 0, H = Z.edges.filter((se) => se.faces.includes(he.index)).flatMap((se) => se.faces).map((se) => Z.faces[se]).filter((se) => se.surface === "cylinder");
    return qe ? at([l, l + c].every((se) => H.some((Ce) => jt(Ce.radius ?? 0, se, ie))) ? `fb${qe}` : `f${qe}`) : null;
  }), Le = lr(e, z, Z, o, Ve), q = d.flat, ee = Eo(d.frame, E), pe = as(q, ee[0], ee[1]), le = $o(q, W(I, d.frame.u), W(I, d.frame.v)), $e = $o(q, W(M, d.frame.u), W(M, d.frame.v)), Re = h - p, ce = Ut(o, `fi${i}`), Ye = Ut(o, `fo${i}`);
  return wt.set(Le, {
    ...a,
    regions: [...a.regions, { feature: o, a: r.top ? ce : Ye, b: r.top ? Ye : ce, frame: ne, flat: { o: [pe[0] + $e[0] * Re - le[0] * P, pe[1] + $e[1] * Re - le[1] * P], u: le, v: $e } }],
    bends: [...a.bends, { feature: o, inner: xe, outer: Ie, ...u, position: s.bendPosition, cutBack: s.bendPosition === "inward" ? p : 0, axis: j, along: I, start: Be(_, -1), out: M, from: r.region, to: a.regions.length, strip: { o: pe, u: le, v: $e, from: 0, to: k }, up: r.top }]
  }), Le;
}
const ti = (e, t) => [e[0] * Math.cos(t) - e[1] * Math.sin(t), e[0] * Math.sin(t) + e[1] * Math.cos(t)];
function Ui(e, t) {
  let n = [0, 0], o = [1, 0];
  const s = [];
  for (const r of e) {
    const i = [-o[1], o[0]];
    if ("line" in r) {
      s.push({ start: n, d: o, left: i, line: r.line }), n = [n[0] + o[0] * r.line, n[1] + o[1] * r.line];
      continue;
    }
    const a = r.arc > 0, c = a ? r.r : r.r + t, f = a ? [n[0] + i[0] * c, n[1] + i[1] * c] : [n[0] - i[0] * c, n[1] - i[1] * c], u = r.arc * kt;
    s.push({ start: n, d: o, left: i, arc: { center: f, sweep: u, r: r.r, ref: c } });
    const l = ti([n[0] - f[0], n[1] - f[1]], u);
    n = [f[0] + l[0], f[1] + l[1]], o = ti(o, u);
  }
  return { pieces: s, end: n, d: o };
}
function Gi(e, { pieces: t }, n) {
  const o = [], s = [];
  let r = [0, -n];
  const i = [r];
  for (const c of t) {
    if (c.line !== void 0) {
      const p = [c.start[0] + c.d[0] * c.line, c.start[1] + c.d[1] * c.line];
      o.push({ kind: "line", to: [p[0], p[1]] }), r = [r[0] + c.d[0] * c.line, r[1] + c.d[1] * c.line], i.push(r), s.push({ kind: "line", to: [0, 0] });
      continue;
    }
    const { center: f, sweep: u, ref: l } = c.arc, h = (p, m) => {
      const b = ti([p[0] - f[0], p[1] - f[1]], u * m);
      return [f[0] + b[0], f[1] + b[1]];
    };
    o.push({ kind: "arc", via: h(c.start, 0.5), to: h(c.start, 1) });
    const d = r;
    r = h(d, 1), i.push(r), s.push({ kind: "arc", via: h(d, 0.5), to: [0, 0] });
  }
  const a = [...o, { kind: "line", to: [i.at(-1)[0], i.at(-1)[1]] }];
  for (let c = s.length - 1; c >= 0; c--) {
    const f = i[c], u = s[c];
    a.push(u.kind === "arc" ? { kind: "arc", via: u.via, to: [f[0], f[1]] } : { kind: "line", to: [f[0], f[1]] });
  }
  return a.push({ kind: "line", to: [0, 0] }), e.profile.path([0, 0], a);
}
function Op(e, t) {
  const { hem: n, size: o, gap: s = 0, angle: r = 180 } = e;
  if (n === "single" || n === "double") {
    const d = s / 2, p = d + t, m = n === "single" ? o - p : o - 2 * p;
    return m > 1e-6 || we(n === "single" ? $`This hem must be longer than ${Ae(p)} mm: that much of its length is the fold (gap ${Ae(s)}, thickness ${Ae(t)}).` : $`This double hem must be longer than ${Ae(2 * p)} mm: that much of its length are its two folds (gap ${Ae(s)}, thickness ${Ae(t)}).`), { steps: n === "single" ? [{ arc: 180, r: d }, { line: m }] : [{ arc: 180, r: d }, { line: m }, { arc: -180, r: d }, { line: m + p }], reach: p };
  }
  const i = o, a = i + t;
  if (n === "rolled")
    return { steps: [{ arc: r, r: i }], reach: a };
  const c = r * kt, f = i - i * Math.cos(c), u = i - (i + t) * Math.cos(c), l = Math.min(f, u), h = (l - s) / -Math.sin(c);
  return s < 1e-3 && we($("A teardrop hem needs a gap between its end and the sheet, at least 0.001 mm: touching, it would not be one solid.")), h > 1e-6 || we($`At ${Ae(r)}° the end of this teardrop hem is closer than ${Ae(s)} mm to the sheet already. Turn it less or make the gap smaller.`), { steps: [{ arc: r, r: i }, { line: h }], reach: a };
}
function Fp(e, t, n, o, s, r, i) {
  const { steps: a, reach: c } = Op(s, zn(n).thickness);
  return Dl(e, t, n, o, s, r, i, { steps: a, reach: c, kind: "hem" });
}
function Dp(e, t, n, o, s) {
  s.kind === "round" && we($("A corner relief is rectangular or tear: a round one would have to be wrapped onto the bends, and the exact kernel cannot cut that so that the part still lays flat."));
  const r = zn(n), { thickness: i } = r, a = r.bends.filter((d) => d.feature === o), c = s.kind === "tear" ? Fl / 2 : s.size < 0 ? i : s.size;
  let f = n, u = 0;
  const l = /* @__PURE__ */ new Set(), h = Math.min(0.01, i / 50);
  for (const d of a)
    for (const p of r.bends) {
      if (d === p || d.from !== p.from)
        continue;
      const m = [r.bends.indexOf(d), r.bends.indexOf(p)].sort().join();
      if (l.has(m) || (l.add(m), Math.abs(W(d.along, p.along)) > 1 - 1e-6))
        continue;
      const { frame: b } = r.regions[d.from], g = (V) => ae(V.axis, V.start, V.radius), x = Eo(b, g(d)), y = Eo(b, g(p)), M = [W(d.along, b.u), W(d.along, b.v)], v = [W(p.along, b.u), W(p.along, b.v)], A = M[0] * v[1] - M[1] * v[0];
      if (Math.abs(A) < 1e-9)
        continue;
      const S = ((y[0] - x[0]) * v[1] - (y[1] - x[1]) * v[0]) / A, w = [x[0] + M[0] * S, x[1] + M[1] * S], T = (V) => W(re(ei(b, w[0], w[1]), V.axis), V.along), E = (V) => Math.min(Math.abs(T(V) - V.strip.from), Math.abs(T(V) - V.strip.to)) <= c + 2 * (Math.max(d.radius, p.radius) + i) + 1e-6;
      if (!E(d) || !E(p))
        continue;
      const N = [], C = (V) => {
        const J = [W(V.out, b.u), W(V.out, b.v)];
        return [-J[0], -J[1]];
      }, D = C(p), O = C(d), I = [M[0] * (W(D, M) >= 0 ? 1 : -1), M[1] * (W(D, M) >= 0 ? 1 : -1)], k = [v[0] * (W(O, v) >= 0 ? 1 : -1), v[1] * (W(O, v) >= 0 ? 1 : -1)], _ = w, P = c, F = [_, [_[0] + I[0] * P, _[1] + I[1] * P], [_[0] + (I[0] + k[0]) * P, _[1] + (I[1] + k[1]) * P], [_[0] + k[0] * P, _[1] + k[1] * P]], R = W(ht(b.u, b.v), b.n) > 0, B = i + 2 * h;
      N.push(fn(e, e.translate(e.extrude(e.profile.polygon([F.map((V) => [V[0], V[1]])]), B), [0, 0, R ? -i - h : -h]), b, b.origin));
      for (const [V, J] of [[d, I], [p, k]]) {
        const ne = V.angle, Q = Be(V.start, -1), be = V.out, fe = ht(be, Q), z = T(V), G = Math.sign(J[0] * W(V.along, b.u) + J[1] * W(V.along, b.v)) || 1, te = z, Z = z + G * c, ie = Math.min(0.5, ne / 10), xe = e.extrude(Gi(e, Ui([{ arc: ne + ie, r: V.radius - h }], i + 2 * h), i + 2 * h), c), Ie = ae(ae(V.axis, V.start, V.radius - h), V.along, W(fe, V.along) > 0 ? Math.min(te, Z) : Math.max(te, Z));
        N.push(e.rotate(fn(e, xe, { u: be, v: Q }, Ie), [V.along[0], V.along[1], V.along[2]], -ie * (W(ht(V.start, V.out), V.along) > 0 ? 1 : -1), [V.axis[0], V.axis[1], V.axis[2]]));
      }
      const X = e.volume(f), j = e.subtract(f, ...N);
      e.solidCount(j) !== 1 && we($("This corner relief would cut the sheet apart. Make it smaller.")), X - e.volume(j) > 1e-9 && (f = xn(n, j), u++);
    }
  return u || we($("There is no corner here where this flange meets another: a corner relief needs two bends whose lines meet at their ends.")), f;
}
const Fl = 0.1;
function Dl(e, t, n, o, s, r, i, a) {
  const c = zn(n), { thickness: f } = c, u = c.regions[r.region], { steps: l, reach: h, kind: d } = a, p = d === "hem", m = () => we(p ? $("An earlier hem of this feature took an edge away. Give the edges to separate hem features.") : $("An earlier flange of this feature took an edge away. Give the edges to separate flange features.")), b = e.topology(n), [g, ...x] = Qn(b, c, r).filter((q) => [q.p, q.q].every((ee) => W(re(ee, r.p), re(ee, r.q)) < 1e-6));
  if (!g || x.length)
    return m();
  const y = et(b.edges[g.index].faces.map((q) => b.faces[q]).find((q) => q.name !== u.a && q.name !== u.b).normal);
  let M, v, A;
  const S = (q, ee) => {
    const pe = et(re(ee, q)), le = W(pe, u.frame.u), $e = W(pe, u.frame.v);
    return (Math.abs(le) > 1e-9 ? le < 0 : $e < 0) ? [ee, q] : [q, ee];
  }, [w, T] = a.inset ?? [0, 0];
  if (a.inset) {
    [v, A] = S(g.p, g.q);
    const q = Ft(re(A, v));
    if (q - w - T > 1e-3 || we($`This edge is ${Ae(q)} mm long: there is nothing left of it between the two insets.`), M = n, h > 0) {
      const ee = a.relief ?? { kind: "rectangular", width: -1, depth: -1 }, pe = ee.kind === "tear" ? Fl : ee.width < 0 ? f : ee.width, le = ee.kind === "tear" ? 0 : ee.depth < 0 ? f : ee.depth, $e = w > 1e-9 ? w - pe : -1, Re = q - T + (T > 1e-9 ? pe : 1), ce = [e.profile.polygon([[[-h, $e], [1, $e], [1, Re], [-h, Re]]])];
      for (const [pt, st, qe] of [[w, w - pe, w], [T, q - T, q - T + pe]])
        pt <= 1e-9 || le <= 0 || (ee.kind === "round" && le > pe / 2 ? ce.push(e.profile.polygon([[[-(h + le - pe / 2), st], [-h, st], [-h, qe], [-(h + le - pe / 2), qe]]]), e.profile.translate(e.profile.circle(pe / 2), [-(h + le - pe / 2), (st + qe) / 2])) : ce.push(e.profile.polygon([[[-(h + le), st], [-h, st], [-h, qe], [-(h + le), qe]]])));
      const Ye = 4 * So(b), he = fn(e, e.translate(e.extrude(e.profile.union(ce[0], ...ce.slice(1)), 2 * Ye), [0, 0, -Ye]), { u: y, v: et(re(A, v)) }, v), at = e.subtract(n, he);
      e.solidCount(at) !== 1 && we($("The notch for this flange and its reliefs would cut the sheet apart. Make the reliefs smaller, or the insets larger.")), M = xn(n, at);
    }
    v = ae(v, y, -h), A = ae(A, y, -h);
  } else {
    M = h > 0 ? Ol(e, t, n, o, { ...r, p: g.p, q: g.q }, y, h) : n;
    const q = h > 0 ? Qn(e.topology(M), c, { ...r, p: g.p, q: g.q }, Be(y, -h))[0] : g;
    if (!q)
      return m();
    [v, A] = S(q.p, q.q);
  }
  const E = e.topology(M), N = et(re(A, v)), C = Ft(re(A, v)), D = C - w - T, O = r.top ? u.frame.n : Be(u.frame.n, -1), I = W(re(v, u.frame.origin), N), k = Ui(l, f), _ = (q, ee, pe = 0) => ae(ae(ae(v, y, q), O, ee), N, pe), P = (q) => ae(Be(y, q[0]), O, q[1]);
  let F;
  try {
    F = e.extrude(Gi(e, k, f), D);
  } catch {
    return we(p ? $("This hem turns so far that it runs into itself. Turn it less, or make it larger.") : $("This flange could not be built. Make it longer, or bend it less."));
  }
  const R = ht(y, O);
  F = fn(e, F, { u: y, v: O }, W(R, N) > 0 ? ae(v, N, w) : ae(A, N, -T)), Bi(e, F, M) > 1e-6 && we(p ? $("This hem would run into another part of the sheet. Make it smaller, or turn it less.") : $("This flange would run into another part of the sheet. Make it shorter or bend it less."));
  const B = e.union(M, F), X = k.pieces.reduce((q, ee) => q + (ee.line ?? Math.abs(ee.arc.sweep) * (ee.arc.r + f / 2)), 0), j = e.volume(B) - e.volume(M), V = D * f * X;
  if (e.solidCount(B) !== 1 || Math.abs(j - V) > 1e-5 * V)
    throw new L("kernel-failure", p ? $`The exact kernel built a hem of ${Ae(j)} mm³ instead of ${Ae(V)} mm³. The model was not changed.` : $`The exact kernel built a flange of ${Ae(j)} mm³ instead of ${Ae(V)} mm³. The model was not changed.`);
  const J = e.topology(B), ne = So(J), Q = (q) => Ut(o, `${q}${i}`), be = (q, ee) => p ? Ut(o, `h${q}${i}.${ee}`) : Ut(o, `${q === "r" ? "fi" : q === "o" ? "fo" : q === "bi" ? "fbi" : "fbo"}${i}`), fe = $o(u.flat, W(y, u.frame.u), W(y, u.frame.v)), z = $o(u.flat, W(N, u.frame.u), W(N, u.frame.v)), G = Eo(u.frame, v), te = as(u.flat, G[0], G[1]), Z = [], ie = [];
  let xe = 0, Ie = r.region;
  const Ve = J.faces.map((q) => {
    if (E.faces.some((le) => Cl(le, q, ne)))
      return null;
    for (const [le, $e] of k.pieces.entries()) {
      if ($e.arc && q.surface === "cylinder" && q.axis && Math.abs(W(et(q.axis.direction), N)) > 1 - 1e-9 && Ft(ht(re(q.axis.origin, _(...$e.arc.center)), N)) < 1e-5 * ne) {
        if (jt(q.radius ?? 0, $e.arc.r, ne))
          return be("bi", le);
        if (jt(q.radius ?? 0, $e.arc.r + f, ne))
          return be("bo", le);
      }
      if ($e.line !== void 0 && q.surface === "plane") {
        const Re = P($e.left), ce = _(...$e.start), Ye = W(re(q.point, ce), P($e.d));
        if (Ye < -1e-6 * ne || Ye > $e.line + 1e-6 * ne)
          continue;
        if (W(q.normal, Re) > 1 - 1e-7 && Math.abs(W(re(q.point, ce), Re)) < 1e-5 * ne)
          return be("r", le);
        if (W(q.normal, Re) < -1 + 1e-7 && Math.abs(W(re(q.point, ae(ce, Re, -f)), Re)) < 1e-5 * ne)
          return be("o", le);
      }
    }
    const ee = k.d, pe = _(...k.end);
    return q.surface === "plane" && W(q.normal, P(ee)) > 1 - 1e-7 && Math.abs(W(re(q.point, pe), P(ee))) < 1e-5 * ne ? Q(p ? "he" : "fe") : null;
  }), Le = lr(e, B, J, o, Ve);
  for (const [q, ee] of k.pieces.entries()) {
    if (ee.line !== void 0) {
      const qe = !p && !Z.length ? a.setback ?? 0 : 0, H = P(ee.left), se = _(...ee.start), Ce = r.top ? se : ae(se, H, -f), En = P(ee.d), _o = r.top ? H : Be(H, -1), cs = [te[0] + fe[0] * (xe - qe) - z[0] * I, te[1] + fe[1] * (xe - qe) - z[1] * I];
      Z.push({ feature: o, a: r.top ? be("r", q) : be("o", q), b: r.top ? be("o", q) : be("r", q), frame: { origin: ae(ae(Ce, N, -I), En, -qe), u: N, v: En, n: _o }, flat: { o: cs, u: z, v: fe } }), Ie = c.regions.length + Z.length - 1, xe += ee.line;
      continue;
    }
    const { center: pe, sweep: le, r: $e } = ee.arc, Re = zi(e, c, { ...s, radius: $e }, Math.abs(le) / kt), ce = _(...pe), Ye = _(...ee.start), he = le > 0, at = be("bi", q), pt = be("bo", q), st = k.pieces[q + 1]?.line !== void 0 ? c.regions.length + Z.length : Ie;
    ie.push({ feature: o, inner: at, outer: pt, ...Re, ...p ? {} : { position: s.bendPosition, cutBack: h }, axis: ce, along: N, start: et(re(Ye, ce)), out: P(ee.d), from: Ie, to: st, strip: { o: [te[0] + fe[0] * xe, te[1] + fe[1] * xe], u: z, v: fe, from: w, to: C - T }, up: he === r.top }), xe += Re.allowance;
  }
  return wt.set(Le, { ...c, regions: [...c.regions, ...Z], bends: [...c.bends, ...ie] }), Le;
}
const Rp = (e, t, n) => {
  const o = Math.atan2(W(e, n), W(e, t));
  return o < -1e-9 ? o + 2 * Math.PI : o;
};
function zp(e, t, { from: n, along: o, normal: s, out: r, allowance: i, radius: a, thickness: c }) {
  const f = ae(n, r, -i / 2), u = 4 * So(e.topology(t)), l = s, h = (N, C) => fn(e, e.translate(e.extrude(e.profile.polygon([[[N, -u], [C, -u], [C, u], [N, u]]]), 2 * u), [0, 0, -u]), { u: r, v: o }, f), d = e.intersect(t, h(-u, 0)), p = e.intersect(t, h(0, i)), m = e.intersect(t, h(i, u)), b = e.topology(p).edges.flatMap((N) => N.points).map((N) => W(re(N, f), o)), g = Math.min(...b), x = Math.max(...b), y = x - g;
  if (!(e.volume(d) > 1e-9) || !(e.volume(m) > 1e-9) || !(e.volume(p) > 1e-9))
    return Li(new Error("does not cut the sheet in two"), i);
  (e.solidCount(p) !== 1 || Math.abs(e.volume(p) - y * i * c) > 1e-6 * y * i * c) && we($("A fold of 180° needs the sheet whole across the bend: no hole or notch may reach into it. Move the line, or fold it less."));
  const M = Ui([{ arc: 180, r: a }], c);
  let v = fn(e, e.extrude(Gi(e, M, c), y), { u: r, v: l }, f);
  const A = ht(r, l), S = W(A, o) > 0;
  v = e.translate(v, Be(o, S ? g : x));
  const w = ae(f, l, a), T = e.rotate(e.translate(m, Be(r, -i)), [o[0], o[1], o[2]], 180, [w[0], w[1], w[2]]);
  Bi(e, T, d) > 1e-6 && we($("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const E = e.union(d, v, T);
  if (e.solidCount(E) !== 1 || !e.isValid(E))
    throw new L("kernel-failure", $("The fold of 180° could not be built as one valid solid. The model was not changed."));
  return E;
}
function Lp(e, t, n, o, s) {
  const r = zn(t), { thickness: i } = r, a = o.size, c = zi(e, r, o, a), { radius: f, allowance: u } = c, l = r.regions[s.region], { frame: h } = l, [d, p, m, b] = o.line, g = s.top ? h.n : Be(h.n, -1), x = s.top ? 0 : -i, y = (H) => ae(H, h.n, x), M = y(ei(h, d, p)), v = y(ei(h, m, b)), A = et(re(v, M)), S = ht(A, g), w = o.moves === "left" ? Be(S, -1) : S, T = e.topology(t), E = ae(M, w, -u);
  let N;
  if (a >= 180 - 1e-9)
    N = zp(e, t, { from: M, along: A, normal: g, out: w, allowance: u, radius: f, thickness: i });
  else
    try {
      N = e.sheetMetal.fold(t, [M, v], a, { radius: f, kFactor: c.kFactor, fixed: E });
    } catch (H) {
      return Li(H, u);
    }
  const C = ae(M, w, -u / 2), D = ae(C, g, f), O = Math.cos(a * kt), I = Math.sin(a * kt), k = (H) => {
    const se = W(H, w), Ce = W(H, g);
    return ae(ae(ae(H, w, se * (O - 1) - Ce * I), g, Ce * (O - 1) + se * I), A, 0);
  }, _ = (H) => ae(D, k(re(ae(H, w, -u), D))), P = e.volume(t), F = a * kt * i * i * Math.abs(0.5 - c.kFactor), R = e.topology(N), B = So(R), X = T.edges.filter((H) => H.faces.some((se) => T.faces[se].name === l.a)).flatMap((H) => H.points.map((se) => W(re(se, M), A))), j = Math.min(...X), V = Math.max(...X);
  if (Math.abs(e.volume(N) - P) > 3 * F * (V - j) + 1e-5 * P)
    throw new L("kernel-failure", $`The exact kernel folded ${Ae(P)} mm³ into ${Ae(e.volume(N))} mm³. The model was not changed.`);
  const J = (H, se) => H.surface === "cylinder" && jt(H.radius ?? 0, se, B) && !!H.axis && Math.abs(W(et(H.axis.direction), A)) > 1 - 1e-9 && Ft(ht(re(H.axis.origin, D), A)) < 1e-5 * B, ne = R.faces.map((H) => J(H, f) ? "inner" : J(H, f + i) ? "outer" : "rest"), Q = R.faces.map(() => /* @__PURE__ */ new Set());
  for (const H of R.edges)
    for (const se of H.faces)
      for (const Ce of H.faces)
        se !== Ce && Q[se].add(Ce);
  const be = new Set(R.faces.flatMap((H, se) => ne[se] !== "rest" || [...Q[se]].some((Ce) => ne[Ce] === "inner") && [...Q[se]].some((Ce) => ne[Ce] === "outer") ? [se] : [])), fe = /* @__PURE__ */ new Set(), z = [], G = k(g), te = _(ae(M, w, u / 2));
  for (R.faces.forEach((H, se) => {
    if (!(ne[se] !== "rest" || H.surface !== "plane" || ![...Q[se]].some((Ce) => ne[Ce] !== "rest")))
      for (const [Ce, En] of [[G, 0], [Be(G, -1), -i]])
        W(H.normal, Ce) > 1 - 1e-7 && Math.abs(W(re(H.point, ae(te, G, En)), Ce)) < 1e-5 * B && W(re(H.point, te), k(w)) > -1e-6 * B && z.push(se);
  }); z.length; ) {
    const H = z.pop();
    fe.has(H) || be.has(H) || (fe.add(H), z.push(...Q[H]));
  }
  Ip(e, N, (H) => fe.has(H) ? 1 : be.has(H) ? void 0 : 0) && we($("Folded like this the sheet would run into itself. Bend it less, or move the line."));
  const Z = new Set(R.faces.flatMap((H, se) => !fe.has(se) && !be.has(se) && H.name ? [H.name] : [])), ie = (H) => Ut(n, H), xe = s.top ? l.a : l.b, Ie = s.top ? l.b : l.a, Ve = new Set(R.faces.flatMap((H, se) => fe.has(se) && H.name ? [H.name] : [])), Le = ie("fbi0"), q = ie("fbo0"), ee = (H, se) => {
    const Ce = Or(n, H, [se]);
    return Ce.length <= Fc && qn(Ce) ? Ce : "";
  }, pe = R.faces.map((H, se) => ne[se] === "inner" ? Le : ne[se] === "outer" ? q : fe.has(se) ? H.name === xe ? ie("fi0") : H.name === Ie ? ie("fo0") : H.name && Z.has(H.name) ? ee("along", H.name) : null : be.has(se) && H.name && (Z.has(H.name) || Ve.has(H.name)) ? ee("between", H.name) : null), le = lr(e, N, R, n, pe), $e = (H) => ({ origin: _(H.origin), u: k(H.u), v: k(H.v), n: k(H.n) }), Re = r.regions.map((H, se) => se !== s.region && Ve.has(H.a) ? { ...H, frame: $e(H.frame) } : H), ce = Re.length, Ye = r.bends.map((H) => Ve.has(H.inner) ? { ...H, axis: _(H.axis), along: k(H.along), start: k(H.start), out: k(H.out), from: H.from === s.region ? ce : H.from, to: H.to === s.region ? ce : H.to } : H), he = Eo(h, C), at = $o(l.flat, W(A, h.u), W(A, h.v)), pt = $o(l.flat, W(w, h.u), W(w, h.v)), st = ie("fi0"), qe = ie("fo0");
  return wt.set(le, {
    ...r,
    regions: [...Re, { feature: n, a: s.top ? st : qe, b: s.top ? qe : st, frame: $e(h), flat: l.flat }],
    bends: [...Ye, { feature: n, inner: Le, outer: q, ...c, axis: D, along: A, start: Be(g, -1), out: w, from: s.region, to: ce, strip: { o: as(l.flat, he[0], he[1]), u: at, v: pt, from: j, to: V }, up: s.top }]
  }), le;
}
function Rl(e, t) {
  const n = t.reduce((s, [r, i], a) => {
    const [c, f] = t[(a + 1) % t.length];
    return s + r * f - c * i;
  }, 0) < 0 ? -1 : 1;
  let o = [...e];
  for (let s = 0; s < t.length && o.length; s++) {
    const [r, i] = t[s], [a, c] = t[(s + 1) % t.length], f = ([l, h]) => n * ((a - r) * (h - i) - (c - i) * (l - r)), u = [];
    o.forEach((l, h) => {
      const d = o[(h + 1) % o.length], p = f(l), m = f(d);
      if (p >= 0 && u.push(l), p > 0 && m < 0 || p < 0 && m > 0) {
        const b = p / (p - m);
        u.push([l[0] + b * (d[0] - l[0]), l[1] + b * (d[1] - l[1])]);
      }
    }), o = u;
  }
  return Math.abs(o.reduce((s, [r, i], a) => {
    const [c, f] = o[(a + 1) % o.length];
    return s + r * f - c * i;
  }, 0)) / 2;
}
function Bp(e) {
  const { size: t, height: n, loops: o } = e;
  if (!o)
    return n !== void 0 ? { kind: "rectangle", width: t, depth: n } : { kind: "circle", radius: t / 2, segments: 64 };
  const s = o.map((i, a) => i.kind === "circle" ? { kind: "circle", id: `l${a}`, center: [i.center[0] * t, i.center[1] * t], radius: i.radius * t, segments: 64 } : { kind: "outline", id: `l${a}`, points: i.points.map(([c, f]) => [c * t, f * t]), ...i.bulges ? { bulges: i.bulges } : {} });
  if (s.length > 1)
    return { kind: "region", loops: s };
  const [r] = s;
  return r.kind === "circle" ? { kind: "circle", center: r.center, radius: r.radius, segments: 64 } : { kind: "outline", points: r.points, ...r.bulges ? { bulges: r.bulges } : {} };
}
function Up(e, t, n, o, s, r, i) {
  const a = zn(n), { thickness: c } = a, f = a.regions[r.region], [u, l] = s.at, h = { version: 1, id: "cut", name: "", plane: "XY", profile: Bp(s) }, d = Math.min(0.05, Fr / 4), p = e.profile.translate(s.angle ? e.profile.rotate(i(h), s.angle) : i(h), [u, l]), m = e.extrude(i(h), c + 2 * d);
  let b = Qo(e, m, Ys(h, (E) => Number(E)), `${o}:g`);
  s.angle && (b = e.rotate(b, [0, 0, 1], s.angle));
  const { frame: g } = f, x = W(ht(g.u, g.v), g.n) > 0, y = fn(e, e.translate(b, [u, l, 0]), g, ae(g.origin, g.n, x ? -c - d : d)), M = e.tessellate(e.extrude(p, 1), { tolerance: 0.01, angleDeg: 5 }), v = [];
  for (let E = 0; E < M.indices.length; E += 3) {
    const N = [0, 1, 2].map((C) => {
      const D = 3 * M.indices[E + C];
      return [M.positions[D], M.positions[D + 1], M.positions[D + 2]];
    });
    N.every((C) => Math.abs(C[2]) < 1e-9) && v.push(N.map((C) => as(f.flat, C[0], C[1])));
  }
  for (const E of a.bends) {
    if (E.from !== r.region && E.to !== r.region)
      continue;
    const { o: N, u: C, v: D, from: O, to: I } = E.strip, k = (P, F) => [N[0] + P * C[0] + F * D[0], N[1] + P * C[1] + F * D[1]], _ = [k(O, 0), k(I, 0), k(I, E.allowance), k(O, E.allowance)];
    v.reduce((P, F) => P + Rl(F, _), 0) > 1e-6 && we($`This cut-out reaches into the bend of ${t.nodes[E.feature]?.name ?? E.feature}. Move it, or cut it into the flat sheet before that bend (a cut-out may run across the line of a later bend).`);
  }
  const A = e.volume(n), S = e.subtract(n, y), w = A - e.volume(S), T = e.profile.area(p) * c;
  if (w > 1e-6 || we($("This cut-out misses the sheet.")), w > T * (1 + 1e-5) + 1e-6)
    throw new L("kernel-failure", $`The exact kernel cut ${Ae(w)} mm³ out of the sheet instead of at most ${Ae(T)} mm³. The model was not changed.`);
  return e.solidCount(S) !== 1 && we($("This cut-out would cut the sheet into pieces.")), xn(n, S);
}
function Gp(e, t, n, o, s, r) {
  if (s.operation === "sheet") {
    const c = Ap(e, n, s), f = wt.get(c);
    return wt.set(c, { ...f, regions: f.regions.map((u) => ({ ...u, feature: o })) }), c;
  }
  wt.has(n) || Np(t, o);
  const i = zn(n);
  if (s.operation === "flange") {
    const c = e.topology(n), u = r.edges().map((l) => qa(i, c, l)).reduce((l, h, d) => Cp(e, t, l, o, s, h, d), n);
    return s.cornerRelief ? Dp(e, t, u, o, s.cornerRelief) : u;
  }
  if (s.operation === "hem") {
    const c = e.topology(n);
    return r.edges().map((u) => qa(i, c, u)).reduce((u, l, h) => Fp(e, t, u, o, s, l, h), n);
  }
  const a = () => {
    if (!s.on)
      return { region: 0, top: !0 };
    const { faces: c } = e.topology(n), f = new Set(r.faces([s.on]).map((l) => c[l].name)), u = i.regions.findIndex((l) => f.has(l.a) || f.has(l.b));
    return u < 0 ? we($("Choose a flat side of the sheet, not its rim or a bend.")) : { region: u, top: f.has(i.regions[u].a) };
  };
  return s.operation === "bend" ? Lp(e, n, o, s, a()) : Up(e, t, n, o, s, a(), r.profile);
}
function jp(e, t, n) {
  const o = Rn(e, t, { tolerance: 0.02, angleDeg: 5, faces: !0 }), { faces: s } = e.topology(t);
  if (!o?.faceOf)
    return [];
  const r = /* @__PURE__ */ new Map();
  o.faceOf.forEach((a, c) => {
    const f = [0, 1, 2].map((l) => {
      const h = 3 * o.indices[3 * c + l];
      return [o.positions[h], o.positions[h + 1], o.positions[h + 2]];
    }), u = r.get(a);
    u ? u.push(f) : r.set(a, [f]);
  });
  const i = (a, c, f, u) => {
    const l = s.filter((p) => p.name === c && p.surface === f).flatMap((p) => r.get(p.index) ?? []), h = l.map((p) => p.map(u)), d = h.flat();
    return { feature: a, triangles: h, bent: l, box: d.reduce((p, [m, b]) => [Math.min(p[0], m), Math.min(p[1], b), Math.max(p[2], m), Math.max(p[3], b)], [1 / 0, 1 / 0, -1 / 0, -1 / 0]) };
  };
  return [
    ...n.regions.map((a) => i(a.feature, a.a, "plane", (c) => {
      const [f, u] = Eo(a.frame, c);
      return as(a.flat, f, u);
    })),
    ...n.bends.map((a) => i(a.feature, a.inner, "cylinder", (c) => {
      const f = re(c, a.axis), u = Math.min(1, Rp(f, a.start, a.out) / (a.angle * kt)) * a.allowance, l = W(f, a.along), { o: h, u: d, v: p } = a.strip;
      return [h[0] + l * d[0] + u * p[0], h[1] + l * d[1] + u * p[1]];
    }))
  ];
}
function Vp(e, t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((o, s) => t.slice(s + 1).forEach((r) => {
    if (o.box[0] >= r.box[2] || r.box[0] >= o.box[2] || o.box[1] >= r.box[3] || r.box[1] >= o.box[3])
      return;
    let i = 0;
    const a = /* @__PURE__ */ new Set();
    if (o.triangles.forEach((u, l) => r.triangles.forEach((h, d) => {
      const p = Rl(u, h);
      p > 1e-6 && (i += p, a.add(o.bent[l]), a.add(r.bent[d]));
    })), i < 0.01)
      return;
    const c = [o.feature, r.feature].sort().join("|"), f = n.get(c);
    if (f) {
      f.area += i;
      for (const u of a)
        f.marks.add(u);
    } else
      n.set(c, { a: o.feature, b: r.feature, area: i, marks: a });
  })), [...n.values()].map(({ a: o, b: s, area: r, marks: i }) => ({ features: [o, s], names: [e.nodes[o]?.name ?? o, e.nodes[s]?.name ?? s], area: r, marks: [...i].flatMap((a) => a.flatMap((c) => [c[0], c[1], c[2]])) }));
}
function Xp(e, t, n, o, s) {
  const r = wt.get(o), i = e.topology(o), a = t.nodes[n].name, c = r ? { regions: r.regions.map(({ feature: v, a: A, b: S, frame: w }) => ({ feature: v, a: A, b: S, ...w })), defaults: { radius: r.radius, kFactor: r.kFactor } } : {};
  if (s.partsOnly)
    return { id: n, name: a, thickness: r?.thickness ?? 0, size: [0, 0], area: 0, outline: [], bends: [], overlaps: [], ...c };
  const f = r ? jp(e, o, r) : [], u = r ? Vp(t, f) : [], l = r && i.faces.filter((v) => v.name === r.regions[0].b && v.surface === "plane").sort((v, A) => A.area - v.area)[0], h = e.sheetMetal.flatPattern(o, { ...l ? { fixedFace: l.index } : {}, ...r ? {} : { kFactor: s.kFactor ?? Lc } }), d = e.sheetMetal.bends(o);
  if (r && !u.length) {
    const v = (w) => {
      const T = /* @__PURE__ */ new Map();
      for (const E of w)
        E.name && E.surface === "plane" && T.set(E.name, (T.get(E.name) ?? 0) + E.area);
      return T;
    }, A = v(i.faces), S = v(e.topology(h.solid).faces);
    for (const w of r.regions)
      for (const T of [w.a, w.b]) {
        const E = A.get(T);
        if (E !== void 0 && !jt(E, S.get(T) ?? 0, E))
          throw new L("kernel-failure", $`The flat pattern is not complete: ${t.nodes[w.feature]?.name ?? w.feature} has ${Ae(E)} mm² on the bent part and ${Ae(S.get(T) ?? 0)} mm² in the flat.`);
      }
  }
  const p = [], m = h.bends.map((v, A) => {
    const S = d.length === h.bends.length ? d[A]?.axis : void 0, w = S && r?.bends.find((T) => jt(T.radius, v.radius, 1) && Math.abs(W(et(S.direction), T.along)) > 1 - 1e-7 && Ft(ht(re(S.origin, T.axis), T.along)) < 1e-4);
    return p.push(w || void 0), {
      ...w ? { feature: w.feature, name: t.nodes[w.feature]?.name ?? w.feature } : {},
      angle: v.angle,
      radius: v.radius,
      kFactor: v.kFactor,
      kSource: w ? w.din ? "din6935" : "feature" : s.kFactor === "din6935" ? "din6935" : "assumed",
      allowance: v.allowance,
      length: v.length,
      direction: v.direction,
      line: [[v.line[0][0], v.line[0][1]], [v.line[1][0], v.line[1][1]]],
      ...w ? { marks: i.edges.filter((T) => T.faces.some((E) => i.faces[E].name === w.inner || i.faces[E].name === w.outer)).map((T) => T.points.flat()) } : {}
    };
  }), b = e.topology(h.solid), g = b.faces.map((v) => v.surface === "plane" && v.normal[2] < -1 + 1e-9), x = b.edges.filter((v) => v.faces.filter((A) => g[A]).length === 1).map((v) => v.points.flatMap((A) => [A[0], A[1]]));
  let y;
  if (s.order && r && r.bends.length && r.bends.every((v) => p.includes(v))) {
    const v = Ep(r.regions.map((w, T) => ({ frame: w.frame, flat: w.flat, triangles: f[T]?.triangles ?? [] })), r.bends, r.thickness), A = (w) => p.indexOf(r.bends[w]), S = (w) => t.nodes[r.regions[w].feature]?.name ?? r.regions[w].feature;
    y = { ...v.steps ? { steps: v.steps.map(A) } : {}, blocked: v.blocked.map(({ bend: w, region: T }) => ({ bend: A(w), by: S(T) })) };
  }
  let M;
  if (s.dxf && !u.length) {
    const v = s.kerfMm && s.kerfMm > 0 ? s.kerfMm : 0;
    if (v > 0) {
      const A = e.profile.offset(h.outline, v / 2, !1);
      try {
        M = e.sheetMetal.flatPatternDxf({ ...h, outline: A }, { bendLines: !!s.bendLines });
      } finally {
        A.dispose();
      }
    } else
      M = e.sheetMetal.flatPatternDxf(h, { bendLines: !!s.bendLines });
  }
  return { id: n, name: a, thickness: h.thickness, size: [h.size[0], h.size[1]], area: e.profile.area(h.outline), outline: x, bends: m, overlaps: u, ...c, ...y ? { order: y } : {}, ...M !== void 0 ? { dxf: M } : {} };
}
function zl(e, t) {
  const n = [];
  for (let o = t; o && e.nodes[o] && !n.includes(o); ) {
    n.unshift(o);
    const s = e.nodes[o];
    o = s.source ?? s.inputs?.[0];
  }
  return n;
}
function Ll(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (s?.kind !== "exact-feature" && s?.kind !== "code")
    throw new L("invalid-input", $`${n} is not an exact feature`);
  const r = nn(e, t, n, { local: !0, limits: o.limits, breps: o.breps });
  if (!e.isValid(r))
    throw new L("kernel-failure", $`${s.name}: the exact result is not a valid closed solid.`);
  const i = wn(e, r, s.name);
  if (s.kind === "code")
    return { display: { sourceKey: Bf(s.program), ...i }, volume: e.volume(r) };
  const a = Tp(r, n), c = s.sketchId ? e.solidCount(r) : 1;
  return { display: { sourceKey: Yo(t, n), ...i }, volume: e.volume(r), ...a ? { bend: a } : {}, ...c > 1 ? { pieces: c } : {} };
}
class To extends L {
  constructor(n, o, s, r = $("It was not used, and nothing was changed.")) {
    const i = s ?? $("Change the order in which its parts are joined, or export STL.");
    super("kernel-failure", `${o} ${r} ${i}`);
    Xe(this, "bodyName");
    Xe(this, "finding");
    Xe(this, "wayOut");
    this.bodyName = n, this.finding = o, this.name = "CrossCheckError", this.wayOut = i;
  }
}
const fr = /* @__PURE__ */ new WeakMap();
function Bl(e, t, n) {
  fr.set(e, { mesh: t, ...n ? { observe: n } : {}, volumes: /* @__PURE__ */ new WeakMap(), moved: /* @__PURE__ */ new WeakMap(), seen: /* @__PURE__ */ new Map() });
}
const Hp = 64;
function Kp(e, t) {
  const n = {}, o = (s) => {
    n[s] || (n[s] = e.nodes[s], Uc(e.nodes[s]).forEach(o));
  };
  return o(t), Uf({ ...e, roots: [t], nodes: n, assembly: void 0 });
}
const Wp = (e) => fr.has(e), Za = (e) => {
  const t = Math.abs(e) * 100;
  return t >= 10 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toPrecision(2);
}, Cs = (e, t) => Math.max(...[0, 1, 2].flatMap((n) => [Math.abs(e.min[n] - t.min[n]), Math.abs(e.max[n] - t.max[n])])), ns = (e) => Math.max(...[0, 1, 2].flatMap((t) => [Math.abs(e.min[t]), Math.abs(e.max[t])]));
function Ul(e, t) {
  const n = e.bbox(t), o = [...n.min], s = [...n.max], { positions: r } = e.tessellate(t, { tolerance: Math.max(...o.map((i, a) => s[a] - i)) * 2e-4, angleDeg: 5 });
  for (let i = 0; i < r.length; i++)
    o[i % 3] = Math.min(o[i % 3], r[i]), s[i % 3] = Math.max(s[i % 3], r[i]);
  return { min: o, max: s };
}
const Yp = /* @__PURE__ */ new Set(["plane", "cylinder", "cone", "sphere", "torus"]), qp = (e, t) => e.topology(t).faces.every((n) => Yp.has(n.surface)) ? e.bbox(t) : Ul(e, t);
function Gl(e, t, n, o = "", s = "", r) {
  const i = e.volume(t);
  let a = e.bbox(t);
  const c = e.solidCount(t), f = Math.max(ns(a), ns(n.bounds)), u = n.area * f * 12e-8 + 1e-7 * n.volume, l = n.faceting.volume + u, h = 4 * n.faceting.sag + f * 1e-6 + 1e-4;
  let d = Cs(a, n.bounds);
  if (d > h && (a = Ul(e, t), d = Cs(a, n.bounds)), d > h && r) {
    const x = r(), y = Cs(a, x.bounds);
    x.faceting.sag <= n.faceting.sag / 4 && y <= 0.4 * d && (d = Math.min(y, h));
  }
  const p = i - n.volume, { most: m, least: b } = n.solids, g = Math.abs(p) <= l ? d <= h ? c < b || c > m ? "solids" : void 0 : "box" : p < 0 ? "smaller" : "larger";
  return { id: o, name: s, volume: i, meshVolume: n.volume, volumeLimit: l, boxShift: d, boxLimit: h, solids: c, meshSolids: n.solids, ...g ? { fault: g } : {} };
}
function Zp(e) {
  const { name: t, fault: n } = e, o = e.volume / e.meshVolume - 1;
  throw new To(t, n === "smaller" ? $`The exact result of “${t}” is ${Za(o)} % smaller than the model.` : n === "larger" ? $`The exact result of “${t}” is ${Za(o)} % larger than the model.` : n === "box" ? $`The exact result of “${t}” reaches ${e.boxShift.toPrecision(2)} mm further or less far than the model.` : $`The exact result of “${t}” has ${e.solids} separate solids, the model has ${e.meshSolids.most}.`);
}
function Jp(e, t, n, o, s) {
  const { positions: r, indices: i } = o, a = ts(o), c = Bc(r, i), f = Math.min(1.5 * c.sag, s), u = [1 / 0, 1 / 0, 1 / 0], l = u.map((m) => -m);
  for (let m = 0; m < r.length; m++)
    u[m % 3] = Math.min(u[m % 3], r[m]), l[m % 3] = Math.max(l[m % 3], r[m]);
  const h = ns(n), d = f * c.area + h * h * h * 1e-9 + 1e-6 * Math.abs(a), p = Cs(n, { min: u, max: l });
  if (!(Math.abs(t - a) <= d && p <= 4 * s + 1e-6 * h))
    throw new L("kernel-failure", $`${e}: the kernel gives it ${t.toPrecision(6)} mm³, but its surface encloses ${a.toPrecision(6)} mm³, so the body in this file is damaged or was read wrongly. It was not imported. Import it as a mesh (STL, 3MF) instead.`);
}
function Qp(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u])), i = e.tessellate(n, { tolerance: r * 2e-5, angleDeg: 2 }), a = ts(i), c = Bc(i.positions, i.indices), f = 1.5 * Math.min(c.sag, r * 2e-5) * c.area + ns(s) ** 3 * 1e-9 + 1e-6 * o;
  if (Math.abs(o - a) > f)
    throw new To(t, $`The exact volume of “${t}” (${o.toPrecision(7)} mm³) does not fit its own surface, which encloses ${a.toPrecision(7)} mm³.`, $("This happens at rounded corners that are not square. Its shape is right: STEP export works, and the mesh measures are closer."), $("No exact measure is given."));
}
function em(e) {
  const t = fr.get(e);
  if (!t)
    return;
  const n = /* @__PURE__ */ new Map();
  return {
    body(o, s, r) {
      const i = o.nodes[s];
      if (i.kind === "exact-feature" || i.kind === "code" && vi(i.program).usesExactPostOp)
        return;
      const a = Kp(o, s);
      let c = t.seen.get(a);
      c || (c = t.mesh.witness(o, s, new Map([...n].map(([u, l]) => [u, l()])), e.volume(r)), t.seen.set(a, c), t.seen.size > Hp && t.seen.delete(t.seen.keys().next().value));
      const f = Gl(e, r, c, s, i.name, () => t.mesh.witness(o, s, new Map([...n].map(([u, l]) => [u, l()])), e.volume(r) * 1e-3));
      t.observe?.(f), f.fault && Zp(f);
    },
    feature(o, s, r, i, a, c) {
      nm(e, s.name, r, i, a);
      let f;
      n.set(s.id, () => f || (f = { ...(s.kind === "exact-feature" && s.display?.sourceKey === Yo(o, s.id) ? s.display : void 0) ?? c(), sag: tm }));
    }
  };
}
const tm = 0.01;
function nm(e, t, n, o, s) {
  if (n.sheet || n.sketchId || n.surface)
    return;
  const r = e.volume(o), i = e.volume(s), a = e.bbox(o), c = e.bbox(s), f = Math.max(ns(a), 1), u = e.topology(o), l = u.faces.reduce((M, v) => M + v.area, 0), h = u.edges.reduce((M, v) => M + v.length, 0), d = (M) => {
    throw new To(t, M, $("Try another size, or choose fewer edges or faces."));
  }, p = Math.max(...[0, 1, 2].flatMap((M) => [a.min[M] - c.min[M], c.max[M] - a.max[M]])), m = n.size, b = 1e-6 * (r + l * f * 0.01) + 1e-6, g = (M, v, A) => {
    i >= M - b && i <= v + b || d($`The exact result of “${t}” has ${i.toPrecision(6)} mm³. From ${r.toPrecision(6)} mm³ this step can make ${Math.max(0, M).toPrecision(6)} to ${v.toPrecision(6)} mm³.`), p > A + 1e-4 + 1e-6 * f && d($`The exact result of “${t}” reaches ${p.toPrecision(2)} mm further than this step can.`), e.solidCount(s) !== e.solidCount(o) && n.operation !== "shell" && d($`The exact result of “${t}” has ${e.solidCount(s)} separate solids, before it there were ${e.solidCount(o)}.`);
  };
  if (n.operation === "fillet" || n.operation === "chamfer") {
    const M = n.operation === "chamfer" ? n.distance2 ?? (n.angle !== void 0 ? m * Math.tan(n.angle * Math.PI / 180) : m) : n.endSize ?? m, v = 2.5 * m * Math.max(m, M) * h;
    return g(r - v, r + v, 0);
  }
  if (n.operation === "shell") {
    const M = l * m, v = m * m * h * 2 + 8 * m ** 3;
    return n.direction === "outward" ? g(0, M + v, m) : g(0, Math.min(r, M + v), 0);
  }
  const x = Math.hypot(...[0, 1, 2].map((M) => a.max[M] - a.min[M])), y = x * Math.tan(Math.abs(m) * Math.PI / 180);
  g(r - l * y, r + l * y, y);
}
function ji(e) {
  const t = fr.get(e);
  if (!t)
    return e;
  const n = (c) => {
    let f = t.volumes.get(c);
    if (f === void 0) {
      const u = t.moved.get(c);
      f = u ? n(u) : e.volume(c), t.volumes.set(c, f);
    }
    return f;
  }, o = (c) => {
    throw new L("kernel-failure", c);
  }, s = (c, ...f) => {
    const u = e.union(c, ...f);
    if (!f.length)
      return u;
    const l = [c, ...f], h = l.map(n), d = h.reduce((g, x) => g + x, 0), p = Math.max(...h), m = n(u), b = 1e-6 * d;
    return m < p - b && o($`The exact kernel joined ${l.length} parts into a body of ${m.toPrecision(6)} mm³, less than the largest of them (${p.toPrecision(6)} mm³). Change the order in which they are joined, or export STL.`), m > d + b && o($`The exact kernel joined ${l.length} parts into a body of ${m.toPrecision(6)} mm³, more than all of them together (${d.toPrecision(6)} mm³). Change the order in which they are joined, or export STL.`), u;
  }, r = (c, ...f) => {
    const u = e.subtract(c, ...f);
    if (!f.length)
      return u;
    const l = n(c), h = n(u), d = f.reduce((m, b) => m + n(b), 0), p = 1e-6 * l + 1e-6 * Math.min(d, l);
    return (h > l + p || h < l - d - p) && o($`The exact kernel cut a body of ${l.toPrecision(6)} mm³ down to ${h.toPrecision(6)} mm³ with tools of ${d.toPrecision(6)} mm³, which cannot be. Change the order of the cuts, or export STL.`), u;
  }, i = (c, ...f) => {
    const u = e.intersect(c, ...f), l = Math.min(...[c, ...f].map(n)), h = n(u);
    return h > l * (1 + 1e-6) && o($`The exact kernel found a common part of ${h.toPrecision(6)} mm³ for bodies of which one has only ${l.toPrecision(6)} mm³. Export STL instead.`), u;
  }, a = /* @__PURE__ */ new Set(["translate", "rotate", "mirror"]);
  return new Proxy(e, { get: (c, f) => {
    if (f === "union")
      return s;
    if (f === "subtract")
      return r;
    if (f === "intersect")
      return i;
    const u = Reflect.get(c, f, c);
    return a.has(f) ? (l, ...h) => {
      const d = u.call(c, l, ...h);
      return d !== l && t.moved.set(d, l), d;
    } : typeof u == "function" ? u.bind(c) : u;
  } });
}
const Ja = 1e-7, Qa = 1e-6, om = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, ec = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12), ni = (e) => [e[0], e[1], e[2]], sm = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function Vi(e) {
  if (!(e instanceof L))
    return e;
  const t = e.message;
  let n, o;
  return /^This is not a STEP file/.test(t) ? o = $("This is not a STEP file: it does not start with ISO-10303-21.") : /^The STEP file is incomplete/.test(t) ? o = $("The STEP file is incomplete: it does not end with END-ISO-10303-21; (was it cut short?).") : /^STEP input must not be empty/.test(t) ? o = $("The STEP file is empty.") : /^The STEP file holds no solid/.test(t) ? o = $("The STEP file holds no solid (no B-rep body).") : (n = /^The STEP file is malformed: ([\s\S]*)$/.exec(t)) ? o = $`The STEP file is malformed: ${n[1]}` : (n = /^The STEP file cannot be read exactly: ([\s\S]*)$/.exec(t)) ? o = $`The STEP file cannot be read exactly, so nothing was imported: ${n[1]}` : (n = /^The STEP file's (.*) is an open surface \(a sheet\), not a closed solid\.$/.exec(t)) ? o = $`The STEP file's ${n[1]} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (n = /^The STEP file's (.*) is not a valid closed solid, even after repair\.$/.exec(t)) ? o = $`The STEP file's ${n[1]} is not a valid closed solid, even after repair, so nothing was imported.` : (n = /^The STEP file holds (\d+) bodies; at most (\d+) can be imported\.$/.exec(t)) && (o = $`The STEP file holds ${n[1]} bodies; at most ${n[2]} can be imported at once.`), o ? new L(e.code, o, { cause: e }) : e;
}
function jl(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new L("invalid-input", $("The STEP file is empty."));
  if (t.byteLength > Bs)
    throw new L("unsupported", $`The STEP file is larger than ${Bs / 1048576} MiB.`);
  let s;
  o?.({ phase: "read", done: 0, total: 1 });
  try {
    s = e.importStepBodies(t, { maxBodies: ss });
  } catch (c) {
    throw Vi(c);
  }
  const r = n.replace(/\.(step|stp)$/i, "") || "STEP body", i = s.bodies.length, a = s.bodies.map(({ solid: c, name: f, color: u, occurrence: l, instanceOf: h, placement: d }, p) => {
    o?.({ phase: "body", done: p, total: i });
    const m = sm(f) || (i > 1 ? `${r} ${p + 1}` : r), b = { name: m, occurrence: l ? l.map((g) => ({ product: g.product, instance: g.instance })) : null, color: om(u) };
    if (typeof h == "number" && d) {
      const g = d.rotation;
      return { ...b, copyOf: { source: h, transform: { position: ni(d.translation), rotation: sr([g[0][0], g[0][1], g[0][2], g[1][0], g[1][1], g[1][2], g[2][0], g[2][1], g[2][2]]), scale: [1, 1, 1] } } };
    }
    return { ...b, body: Dt(e, c, m) };
  });
  return o?.({ phase: "body", done: i, total: i }), { bodies: a, notes: s.notes };
}
function Dt(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  if (i.length > Us)
    throw new L("unsupported", $`${n}: its exact B-rep is larger than ${Us / 1048576} MiB as STEP, so it cannot be stored in the model.`);
  const a = wn(e, t, n, Dr);
  return Jp(n, o, r, a, Dr.tolerance), { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: ni(r.min), max: ni(r.max) }, display: a };
}
function os(e, t, n) {
  const o = e.importStepBodies(t.brep.text, { maxBodies: 1 });
  if (o.bodies.length !== 1)
    throw new L("kernel-failure", $`${n}: the stored exact B-rep does not hold exactly one solid.`);
  const s = o.bodies[0].solid, r = e.bbox(s), i = t.measures;
  if (ec(e.volume(s), i.volume) > Ja || ec(e.area(s), i.area) > Ja || [0, 1, 2].some((a) => Math.abs(r.min[a] - i.min[a]) > Qa || Math.abs(r.max[a] - i.max[a]) > Qa))
    throw s.dispose(), new L("kernel-failure", $`${n}: its stored exact B-rep does not read back as it was imported (volume, area or box differ), so exact work on it is refused. Import the STEP file again.`);
  return s;
}
function jo(e, t = 16) {
  const n = /* @__PURE__ */ new Map(), o = (r, i) => os(e, r, i), s = (r) => `${Gf(r)}|${JSON.stringify(r.measures)}`;
  return {
    /** Read every exact body of `nodes` that is not cached yet. Call outside `k.scope`. The bodies of
     * this request are all kept (a 58-body STEP board measured with only 16 kept read 42 of them
     * twice); older ones are dropped down to `capacity`. */
    warm(r) {
      const i = /* @__PURE__ */ new Set();
      for (const a of r) {
        if (a.kind !== "exact-body")
          continue;
        const c = a, f = s(c), u = n.get(f);
        if (i.add(f), u) {
          n.delete(f), n.set(f, u);
          continue;
        }
        n.set(f, o(c, c.name));
      }
      for (const [a, c] of n) {
        if (n.size <= Math.max(t, i.size))
          break;
        i.has(a) || (n.delete(a), c.dispose());
      }
    },
    /** The cached solid, or one read now (owned by the caller's scope). */
    solid(r) {
      return n.get(s(r)) ?? o(r, r.name);
    },
    get size() {
      return n.size;
    },
    clear() {
      for (const r of n.values())
        r.dispose();
      n.clear();
    }
  };
}
const ps = (e) => String(Number(e.toPrecision(6))), rm = 1;
function im(e, t, n, o, s) {
  if (typeof s.plane != "object")
    throw new L("invalid-input", $`${n.name}: its sketch does not lie on a face.`);
  if (typeof s.plane != "object" || !("face" in s.plane))
    throw new L("invalid-input", $("Sketch does not lie on a face."));
  const r = s.plane.face, i = e.topology(o).faces.filter((a) => a.name === r);
  try {
    return Vf(t, n.source, r, Xf(i, () => Ei(t, r)));
  } catch (a) {
    throw new L("invalid-input", a instanceof Error ? a.message : String(a));
  }
}
function am(e, t, n) {
  const { min: o, max: s } = e.bbox(t), r = [0, 1, 2, 3, 4, 5, 6, 7].map((a) => [a & 1 ? s[0] : o[0], a & 2 ? s[1] : o[1], a & 4 ? s[2] : o[2]]), i = (a) => [0, 1, 2].reduce((c, f) => c + (a[f] - n.origin[f]) * n.n[f], 0);
  return Math.max(0, -Math.min(...r.map(i))) + rm;
}
function tc(e, t, n, o, s, r, i, a) {
  const c = Qo(e, e.extrude(s, a - i), Ys(o, (f) => Kt(f, t)), `${n}:g`);
  return fn(e, e.translate(c, [0, 0, i]), r, r.origin);
}
function cm(e, t, n, o, s, r) {
  const i = jf(t, s.sketchId, n.name), a = im(e, t, n, o, i), c = r(i), f = e.profile.area(c), u = e.volume(o), l = e.solidCount(o), h = (y) => {
    throw new L("invalid-input", y);
  };
  if (s.operation === "extrude") {
    const y = tc(e, t, n.id, i, c, a, 0, s.size), M = e.union(o, y), v = e.volume(M) - u, A = f * s.size;
    if (e.solidCount(M) > l && h($("This extrusion does not touch the body: draw the sketch where the face is.")), v > 1e-9 || h($("This extrusion adds nothing to the body: it lies inside it.")), v > A * (1 + 1e-6) + 1e-6)
      throw new L("kernel-failure", $`The exact kernel added ${ps(v)} mm³ instead of at most ${ps(A)} mm³. The model was not changed.`);
    return M;
  }
  const d = s.through ? am(e, o, a) : s.size, p = tc(e, t, n.id, i, c, a, -d, 0), m = e.subtract(o, p), b = u - e.volume(m), g = f * d;
  if (b > 1e-9 || h($("This cut misses the body: draw the sketch where the face is.")), b > g * (1 + 1e-6) + 1e-6)
    throw new L("kernel-failure", $`The exact kernel cut ${ps(b)} mm³ out of the body instead of at most ${ps(g)} mm³. The model was not changed.`);
  e.volume(m) > 1e-9 || h($("This cut takes away the whole body."));
  const x = Sp(o);
  return x && e.solidCount(m) === l && Math.abs(b - f * x.thickness) <= 1e-6 * Math.max(1, b) && xn(o, m), m;
}
const Ue = (e, t = "invalid-input") => {
  throw new L(t, e);
}, oi = (e) => {
  const t = [e.start, ...e.segments.map(lm)], n = [];
  for (let o = e.segments.length - 1; o >= 0; o--) {
    const s = e.segments[o], r = t[o];
    n.push(s.kind === "line" ? { kind: "line", to: r } : s.kind === "arc" ? { kind: "arc", via: s.via, to: r } : { kind: "spline", through: [...s.through.slice(0, -1).reverse(), r] });
  }
  return { start: zo(e), segments: n };
}, lm = (e) => e.kind === "spline" ? e.through[e.through.length - 1] : e.to, fm = (e, t) => {
  const n = (o) => [o[0] + t[0], o[1] + t[1], o[2] + t[2]];
  return { start: n(e.start), segments: e.segments.map((o) => o.kind === "line" ? { kind: "line", to: n(o.to) } : o.kind === "arc" ? { kind: "arc", via: n(o.via), to: n(o.to) } : { kind: "spline", through: o.through.map(n) }) };
}, Do = (e) => ({ start: e.start, segments: e.segments.map((t) => t.kind === "spline" ? { kind: "spline", through: t.through } : t) }), St = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), Vo = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], ms = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], ho = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], $t = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n, e[2] + (t[2] - e[2]) * n];
function um(e, t, n, o = 32) {
  const s = Vo(t, e), r = Vo(n, e), i = ms(s, r), a = ho(i, i);
  if (a < 1e-18)
    return [t, n];
  const c = ho(s, s), f = ho(r, r), u = ms(r, i), l = ms(i, s), h = [e[0] + (c * u[0] + f * l[0]) / (2 * a), e[1] + (c * u[1] + f * l[1]) / (2 * a), e[2] + (c * u[2] + f * l[2]) / (2 * a)], d = St(e, h);
  if (!(d > 1e-12))
    return [t, n];
  const p = [(e[0] - h[0]) / d, (e[1] - h[1]) / d, (e[2] - h[2]) / d], m = Math.sqrt(a), b = [i[0] / m, i[1] / m, i[2] / m];
  let g = ms(b, p);
  const x = (A) => {
    const S = Vo(A, h), w = Math.atan2(ho(S, g), ho(S, p));
    return w < 0 ? w + 2 * Math.PI : w;
  }, y = x(t);
  let M = x(n);
  y > M && (g = [-g[0], -g[1], -g[2]], M = 2 * Math.PI - M);
  const v = [];
  for (let A = 1; A <= o; A++) {
    const S = M * (A / o), w = Math.cos(S), T = Math.sin(S);
    v.push(A === o ? n : [h[0] + d * (w * p[0] + T * g[0]), h[1] + d * (w * p[1] + T * g[1]), h[2] + d * (w * p[2] + T * g[2])]);
  }
  return v;
}
function hm(e, t = 16) {
  if (e.length <= 2)
    return e.slice(1);
  const n = e.length, o = [[2 * e[0][0] - e[1][0], 2 * e[0][1] - e[1][1], 2 * e[0][2] - e[1][2]], ...e, [2 * e[n - 1][0] - e[n - 2][0], 2 * e[n - 1][1] - e[n - 2][1], 2 * e[n - 1][2] - e[n - 2][2]]], s = [];
  for (let r = 0; r < n - 1; r++) {
    const i = o[r], a = o[r + 1], c = o[r + 2], f = o[r + 3], u = 0, l = u + Math.max(1e-6, Math.sqrt(St(i, a))), h = l + Math.max(1e-6, Math.sqrt(St(a, c))), d = h + Math.max(1e-6, Math.sqrt(St(c, f)));
    for (let p = 1; p <= t; p++) {
      if (p === t) {
        s.push(c);
        continue;
      }
      const m = l + (h - l) * (p / t), b = $t(i, a, (m - u) / (l - u)), g = $t(a, c, (m - l) / (h - l)), x = $t(c, f, (m - h) / (d - h)), y = $t(b, g, (m - u) / (h - u)), M = $t(g, x, (m - l) / (d - l));
      s.push($t(y, M, (m - l) / (h - l)));
    }
  }
  return s;
}
function Cn(e, t) {
  const n = [e.start];
  let o = e.start;
  for (const c of e.segments)
    if (c.kind === "line") {
      for (let f = 1; f <= 16; f++)
        n.push(f === 16 ? c.to : $t(o, c.to, f / 16));
      o = c.to;
    } else c.kind === "arc" ? (n.push(...um(o, c.via, c.to)), o = c.to) : (n.push(...hm([o, ...c.through])), o = c.through[c.through.length - 1]);
  const s = [0];
  for (let c = 1; c < n.length; c++)
    s.push(s[c - 1] + St(n[c - 1], n[c]));
  const r = s[s.length - 1];
  if (!(r > 1e-12))
    return Array.from({ length: t }, () => [...e.start]);
  const i = [n[0]];
  let a = 0;
  for (let c = 1; c < t - 1; c++) {
    const f = r * (c / (t - 1));
    for (; a + 1 < s.length - 1 && s[a + 1] < f; )
      a++;
    const u = s[a + 1] - s[a], l = u > 1e-12 ? (f - s[a]) / u : 0;
    i.push($t(n[a], n[a + 1], l));
  }
  return i.push(n[n.length - 1]), i;
}
function dm(e, t = 13) {
  const n = Cn(e[0], t), o = Cn(e[1], t), s = Cn(oi(e[2]), t), r = Cn(oi(e[3]), t), i = n[0], a = n[t - 1], c = s[t - 1], f = s[0], u = [];
  for (let l = 0; l < t; l++) {
    const h = l / (t - 1), d = [];
    for (let p = 0; p < t; p++) {
      const m = p / (t - 1);
      d.push([0, 1, 2].map((b) => (1 - h) * n[p][b] + h * s[p][b] + (1 - m) * r[l][b] + m * o[l][b] - (1 - m) * (1 - h) * i[b] - m * (1 - h) * a[b] - m * h * c[b] - (1 - m) * h * f[b]));
    }
    u.push(d);
  }
  return u;
}
function gs(e, t, n) {
  const o = e.length;
  if (o === 2) {
    const a = e[1] - e[0], c = a > 1e-12 ? (n - e[0]) / a : 0;
    return $t(t[0], t[1], c);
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
    const c = new Array(o).fill(0), f = new Array(o).fill(0), u = new Array(o).fill(1), l = new Array(o).fill(0), h = new Array(o).fill(0);
    for (let g = 1; g < o - 1; g++)
      f[g] = 3 / r[g] * (t[g + 1][a] - t[g][a]) - 3 / r[g - 1] * (t[g][a] - t[g - 1][a]);
    for (let g = 1; g < o - 1; g++)
      u[g] = 2 * (e[g + 1] - e[g - 1]) - r[g - 1] * l[g - 1], l[g] = r[g] / u[g], h[g] = (f[g] - r[g - 1] * h[g - 1]) / u[g];
    for (let g = o - 2; g >= 1; g--)
      c[g] = h[g] - l[g] * c[g + 1];
    const d = r[s], p = n - e[s], m = (t[s + 1][a] - t[s][a]) / d - d * (c[s + 1] + 2 * c[s]) / 3, b = (c[s + 1] - c[s]) / (3 * d);
    i[a] = t[s][a] + m * p + c[s] * p * p + b * p * p * p;
  }
  return i;
}
function pm(e, t) {
  let n = 0, o = 0, s = 1 / 0;
  for (let r = 0; r < e.length; r++)
    for (let i = 0; i < t.length; i++) {
      const a = e[r][0] - t[i][0], c = e[r][1] - t[i][1], f = e[r][2] - t[i][2], u = a * a + c * c + f * f;
      u < s && (s = u, n = r, o = i);
    }
  return { ua: n / (e.length - 1), ub: o / (t.length - 1), point: $t(e[n], t[o], 0.5), dist: Math.sqrt(s) };
}
function mm(e, t, n, o = 9) {
  const s = e.length, r = t.length, i = 65, a = e.map((y) => Cn(y, i)), c = t.map((y) => Cn(y, i)), f = Math.max(1, ...[...a, ...c].flat().flatMap((y) => y.map(Math.abs))), u = Math.max(0.25, 0.01 * f), l = Array.from({ length: s }, () => new Array(r)), h = new Array(r).fill(0), d = new Array(s).fill(0);
  for (let y = 0; y < s; y++)
    for (let M = 0; M < r; M++) {
      const v = pm(a[y], c[M]);
      v.dist > u && Ue($`${n}: U curve ${y + 1} and V curve ${M + 1} miss by ${v.dist.toPrecision(3)} mm. All U and V curves of a network must intersect.`), l[y][M] = v.point, h[M] += v.ua, d[y] += v.ub;
    }
  const p = h.map((y, M) => M === 0 ? 0 : M === r - 1 ? 1 : y / s), m = d.map((y, M) => M === 0 ? 0 : M === s - 1 ? 1 : y / r);
  for (let y = 1; y < r; y++)
    p[y] > p[y - 1] + 1e-6 || Ue($`${n}: V curves must cross the U curves in strictly increasing order.`);
  for (let y = 1; y < s; y++)
    m[y] > m[y - 1] + 1e-6 || Ue($`${n}: U curves must cross the V curves in strictly increasing order.`);
  const b = e.map((y) => Cn(y, o)), g = t.map((y) => Cn(y, o)), x = [];
  for (let y = 0; y < o; y++) {
    const M = y / (o - 1), v = [];
    for (let A = 0; A < o; A++) {
      const S = A / (o - 1), w = gs(m, b.map((N) => N[A]), M), T = gs(p, g.map((N) => N[y]), S), E = gs(m, l.map((N) => gs(p, N, S)), M);
      v.push([w[0] + T[0] - E[0], w[1] + T[1] - E[1], w[2] + T[2] - E[2]]);
    }
    x.push(v);
  }
  return x;
}
function gm(e, t, n) {
  const o = (p, m, b, g) => {
    const x = p[g];
    let y = m;
    if (b >= x)
      y = g - 1;
    else
      for (; y < g - 1 && p[y + 1] <= b; )
        y++;
    const M = new Array(m + 1).fill(0);
    M[0] = 1;
    const v = new Array(m + 1).fill(0), A = new Array(m + 1).fill(0);
    for (let S = 1; S <= m; S++) {
      v[S] = b - p[y + 1 - S], A[S] = p[y + S] - b;
      let w = 0;
      for (let T = 0; T < S; T++) {
        const E = A[T + 1] + v[S - T], N = E ? M[T] / E : 0;
        M[T] = w + A[T + 1] * N, w = v[S - T] * N;
      }
      M[S] = w;
    }
    return { k: y, N: M };
  }, [s, r] = e.degrees, i = e.points.length, a = e.points[0].length, c = o(e.knots[0], s, t, i), f = o(e.knots[1], r, n, a);
  let u = 0, l = 0, h = 0, d = 0;
  for (let p = 0; p <= s; p++)
    for (let m = 0; m <= r; m++) {
      const b = c.k - s + p, g = f.k - r + m, x = e.points[b][g], y = (e.weights ? e.weights[b][g] : 1) * c.N[p] * f.N[m];
      u += y * x[0], l += y * x[1], h += y * x[2], d += y;
    }
  return d > 1e-15 ? [u / d, l / d, h / d] : [u, l, h];
}
function bs(e, t, n) {
  let o = 3 * e[0] - 4 * t[0] + n[0], s = 3 * e[1] - 4 * t[1] + n[1], r = 3 * e[2] - 4 * t[2] + n[2], i = Math.hypot(o, s, r);
  return i < 1e-12 && (o = e[0] - t[0], s = e[1] - t[1], r = e[2] - t[2], i = Math.hypot(o, s, r)), i > 1e-12 ? [o / i, s / i, r / i] : [0, 0, 0];
}
function bm(e, t, n, o, s) {
  e.sheet.topology(n).faces.length !== 1 && Ue($`${t}: only a single-face sheet can be extended.`);
  const i = e.sheet.nurbsOf(n, 0), [a, c] = i.degrees, f = i.points.length, u = i.points[0].length, l = i.knots[0][a], h = i.knots[0][f], d = i.knots[1][c], p = i.knots[1][u], m = 7;
  let b = Array.from({ length: m }, (y, M) => {
    const v = d + (p - d) * (M / (m - 1));
    return Array.from({ length: m }, (A, S) => gm(i, l + (h - l) * (S / (m - 1)), v));
  });
  const g = (y, M, v) => [y[0] + M[0] * v, y[1] + M[1] * v, y[2] + M[2] * v];
  if ((s === "all" || s === "u0") && (b = b.map((y) => [g(y[0], bs(y[0], y[1], y[2]), o), ...y])), (s === "all" || s === "u1") && (b = b.map((y) => {
    const M = y.length - 1;
    return [...y, g(y[M], bs(y[M], y[M - 1], y[M - 2]), o)];
  })), s === "all" || s === "v0") {
    const y = b[0].length;
    b = [Array.from({ length: y }, (v, A) => g(b[0][A], bs(b[0][A], b[1][A], b[2][A]), o)), ...b];
  }
  if (s === "all" || s === "v1") {
    const y = b.length - 1, M = b[0].length, v = Array.from({ length: M }, (A, S) => g(b[y][S], bs(b[y][S], b[y - 1][S], b[y - 2][S]), o));
    b = [...b, v];
  }
  const x = e.sheet.grid(b);
  return no(e, t, x), x;
}
function ym(e, t) {
  const n = St(e.start, t.start) + St(zo(e), zo(t));
  return St(e.start, zo(t)) + St(zo(e), t.start) < n - 1e-9 ? { b: oi(t), turned: !0 } : { b: t, turned: !1 };
}
function Ro(e, t, n) {
  const { scale: o, rotation: s, position: r } = n.transform;
  let i = t;
  return o.some((a) => a !== 1) && (i = e.sheet.scale(i, o)), [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, c) => {
    s[c] && (i = e.sheet.rotate(i, a, s[c]));
  }), r.some((a) => a !== 0) && (i = e.sheet.translate(i, r)), i;
}
function Vl(e, t = 45) {
  const n = e.length, o = e[0]?.length ?? 0, s = Math.cos(t * Math.PI / 180), r = (c, f, u) => {
    const l = Vo(f, c), h = Vo(u, f), d = Math.hypot(l[0], l[1], l[2]), p = Math.hypot(h[0], h[1], h[2]);
    return d > 1e-6 && p > 1e-6 ? ho(l, h) / (d * p) < s : null;
  }, i = [], a = [];
  for (let c = 1; c < n - 1; c++) {
    let f = !1, u = !0;
    for (let l = 0; l < o; l++) {
      const h = r(e[c - 1][l], e[c][l], e[c + 1][l]);
      if (h !== null && (f = !0, !h)) {
        u = !1;
        break;
      }
    }
    f && u && i.push(c);
  }
  for (let c = 1; c < o - 1; c++) {
    let f = !1, u = !0;
    for (let l = 0; l < n; l++) {
      const h = r(e[l][c - 1], e[l][c], e[l][c + 1]);
      if (h !== null && (f = !0, !h)) {
        u = !1;
        break;
      }
    }
    f && u && a.push(c);
  }
  return { rows: i, cols: a };
}
function nc(e) {
  return e.length >= 4 ? [...e] : e.length === 2 ? [e[0], $t(e[0], e[1], 1 / 3), $t(e[0], e[1], 2 / 3), e[1]] : [e[0], $t(e[0], e[1], 0.5), e[1], $t(e[1], e[2], 0.5), e[2]];
}
function wm(e, t) {
  const n = t.length, o = t[0]?.length ?? 0, { rows: s, cols: r } = Vl(t);
  if (!s.length && !r.length)
    return e.sheet.grid(t);
  const i = [0, ...s, n - 1], a = [0, ...r, o - 1];
  if ((i.length - 1) * (a.length - 1) > 64)
    return e.sheet.grid(t);
  const c = [];
  for (let u = 0; u < i.length - 1; u++)
    for (let l = 0; l < a.length - 1; l++) {
      const h = t.slice(i[u], i[u + 1] + 1).map((b) => nc(b.slice(a[l], a[l + 1] + 1))), d = h[0].length, p = Array.from({ length: d }, (b, g) => nc(h.map((x) => x[g]))), m = Array.from({ length: p[0].length }, (b, g) => Array.from({ length: d }, (x, y) => p[y][g]));
      c.push(e.sheet.grid(m));
    }
  const f = e.sheet.stitch(c);
  return f.kind === "sheet" ? f.sheet : e.sheet.grid(t);
}
function Xl(e, t, n) {
  let o, s, r = !1;
  switch (n.from) {
    case "grid":
      o = wm(e, n.rows);
      break;
    case "cloud": {
      const i = n.points, a = [0, 1, 2].map((h) => Math.min(...i.map((d) => d[h]))), c = [0, 1, 2].map((h) => Math.max(...i.map((d) => d[h]))), f = Math.hypot(...c.map((h, d) => h - a[d])), u = e.sheet.fitPoints(i, { ...n.controls !== void 0 ? { controls: n.controls } : {}, ...n.smoothing !== void 0 ? { smoothing: n.smoothing } : {} });
      o = u.sheet, s = { maxDistance: u.report.maxDistance, rmsDistance: u.report.rmsDistance };
      const l = n.tolerance ?? Kf(f);
      s.maxDistance <= l || Ue($`${n.name}: the points lie up to ${s.maxDistance.toPrecision(3)} mm from the fitted surface, more than the ${l.toPrecision(3)} mm allowed. They are no surface seen from one side (a height field). Give them as rows (a grid), or allow more with --tolerance.`);
      break;
    }
    case "between": {
      const i = ym(n.curves[0], n.curves[1]);
      r = i.turned, o = e.sheet.ruled(Do(n.curves[0]), Do(i.b));
      break;
    }
    case "along": {
      const i = Kt(n.distance, t), a = n.direction.map((c) => c * i);
      o = e.sheet.ruled(Do(n.curves[0]), Do(fm(n.curves[0], a)));
      break;
    }
    case "fill":
      o = e.sheet.fill(n.curves.map(Do), { tangent: !1 });
      break;
    case "coons":
      o = e.sheet.grid(dm(n.curves));
      break;
    case "network":
      o = e.sheet.grid(mm(n.uCurves, n.vCurves, n.name));
      break;
  }
  return no(e, n.name, o), { sheet: o, ...s ? { fit: s } : {}, ...r ? { turned: r } : {} };
}
function no(e, t, n) {
  const o = e.sheet.problems(n);
  o.length && Ue($`${t}: the kernel finds the surface faulty (${o.slice(0, 3).join("; ")}). It was not used.`, "kernel-failure");
  const s = e.sheet.bbox(n), r = Math.max(1e-6, ...[0, 1, 2].map((f) => s.max[f] - s.min[f])), i = e.sheet.area(n), a = e.sheet.tessellate(n, { tolerance: r * 1e-4, angleDeg: 5 }), c = Hl(a);
  Math.abs(i - c) <= 0.01 * i + r * r * 1e-9 || Ue($`${t}: the kernel gives the surface ${i.toPrecision(6)} mm², but its mesh has ${c.toPrecision(6)} mm². It was not used.`, "kernel-failure");
}
const Hl = ({ positions: e, indices: t }) => {
  let n = 0;
  for (let o = 0; o < t.length; o += 3) {
    const s = 3 * t[o], r = 3 * t[o + 1], i = 3 * t[o + 2], a = [e[r] - e[s], e[r + 1] - e[s + 1], e[r + 2] - e[s + 2]], c = [e[i] - e[s], e[i + 1] - e[s + 1], e[i + 2] - e[s + 2]];
    n += Math.hypot(a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]) / 2;
  }
  return n;
};
function On(e, t, n, o) {
  const s = o.cache.get(n);
  if (s)
    return s;
  const r = t.nodes[n];
  let i;
  if (r?.kind === "surface")
    i = Ro(e, Xl(e, t, r).sheet, r);
  else if (r?.kind === "exact-feature" && r.operation === "join") {
    const a = Xi(e, t, r, Pn(r, t).surface, o);
    if (a.kind === "solid")
      return Ue($`${r.name} is closed: it is a solid now, not a sheet. Use it as a body.`);
    i = Ro(e, a.sheet, r);
  } else if (r?.kind === "exact-feature" && r.operation === "sheet-fillet") {
    const a = Pn(r, t).surface, c = On(e, t, r.source, o), f = On(e, t, r.others[0], o);
    let u, l;
    for (const h of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
      try {
        u = e.sheet.fillet(c, f, a.size, { trim: !0, sides: h });
        break;
      } catch (d) {
        l ?? (l = d);
      }
    if (!u)
      throw l;
    no(e, r.name, u), i = Ro(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "trim") {
    const a = Pn(r, t).surface, c = On(e, t, r.source, o), f = o.solid(r.others[0]), u = e.sheet.trim(c, f, a.keep === "inside" ? "inside" : "outside");
    no(e, r.name, u), i = Ro(e, u, r);
  } else if (r?.kind === "exact-feature" && r.operation === "extend") {
    const a = Pn(r, t).surface, c = On(e, t, r.source, o), f = a.keep ?? "all";
    i = Ro(e, bm(e, r.name, c, a.size, f), r);
  } else
    return Ue($`${r?.name ?? n} is a solid, not a sheet. Thicken, join and cut take sheets; use Split for a flat cut of a solid.`);
  return o.cache.set(n, i), i;
}
function Kl(e) {
  const t = e.edges.filter((a) => a.faces.length === 1), n = new Set(t.map((a) => a.index)), o = [], s = (a) => {
    const c = e.edges[a].points;
    return [c[0], c[c.length - 1]];
  }, r = Math.max(1, ...t.flatMap((a) => a.points.flatMap((c) => c.map(Math.abs)))), i = 1e-6 * r;
  for (; n.size; ) {
    const a = n.values().next().value;
    n.delete(a);
    const c = [a];
    let [f, u] = s(a);
    for (let l = !0; l && St(f, u) > i; ) {
      l = !1;
      for (const h of n) {
        const [d, p] = s(h);
        if (St(d, u) <= i)
          u = p;
        else if (St(p, u) <= i)
          u = d;
        else if (St(d, f) <= i)
          f = p;
        else if (St(p, f) <= i)
          f = d;
        else
          continue;
        c.push(h), n.delete(h), l = !0;
        break;
      }
    }
    o.push(c);
  }
  return o;
}
function xm(e, t) {
  const n = t.flatMap((c) => e.edges[c].points), o = n.length, s = [0, 1, 2].map((c) => n.reduce((f, u) => f + u[c], 0) / o), r = [0, 0, 0];
  for (let c = 0; c < o; c++) {
    const f = n[c], u = n[(c + 1) % o];
    r[0] += (f[1] - u[1]) * (f[2] + u[2]), r[1] += (f[2] - u[2]) * (f[0] + u[0]), r[2] += (f[0] - u[0]) * (f[1] + u[1]);
  }
  const i = Math.hypot(...r), a = Math.max(...[0, 1, 2].map((c) => Math.max(...n.map((f) => f[c])) - Math.min(...n.map((f) => f[c]))));
  return i < 1e-12 ? { off: 1 / 0, size: a } : { off: Math.max(...n.map((c) => Math.abs(c.reduce((f, u, l) => f + (u - s[l]) * r[l], 0)) / i)), size: a };
}
function Xi(e, t, n, o, s) {
  const r = [n.source, ...n.others ?? []].map((p) => On(e, t, p, s)), i = o.size;
  let a = e.sheet.stitch(r, { tolerance: i }), c = r.reduce((p, m) => p + e.sheet.area(m), 0);
  if (o.close && a.kind === "sheet") {
    const p = a.sheet, m = e.sheet.topology(p), b = [];
    for (const g of Kl(m)) {
      const { off: x, size: y } = xm(m, g);
      x <= Math.max(1e-6 * y, i) || Ue($`${n.name}: an opening of ${y.toPrecision(3)} mm is not flat (${x === 1 / 0 ? "its edges do not go round" : `${x.toPrecision(2)} mm out of its plane`}), so it cannot be capped. Fill it with a surface (surface fill) and join that.`), b.push(e.sheet.fill([{ body: p, edgeIndices: g }], { tangent: !1 }));
    }
    c += b.reduce((g, x) => g + e.sheet.area(x), 0), b.length && (a = e.sheet.stitch([p, ...b], { tolerance: i }));
  }
  if (a.kind === "sheet")
    return no(e, n.name, a.sheet), { kind: "sheet", sheet: a.sheet, open: a.report.openEdges };
  const f = a.solid, u = e.volume(f), l = e.bbox(f), h = Math.max(...[0, 1, 2].map((p) => l.max[p] - l.min[p]));
  (!(u > 1e-6 * h ** 3) || !e.isValid(f)) && Ue($`${n.name}: the pieces close, but around no volume (${u.toPrecision(3)} mm³): some lie on each other. Leave out the doubled piece.`);
  const d = e.area(f);
  return Math.abs(d - c) <= 1e-6 * c + 1e-9 || Ue($`${n.name}: the joined body has ${d.toPrecision(7)} mm² of surface, its pieces ${c.toPrecision(7)} mm². It was not used.`, "kernel-failure"), Hi(e, n.name, f, u), { kind: "solid", solid: f, open: 0 };
}
function Mm(e, t, n, o) {
  Hi(e, t, n, o);
}
function Hi(e, t, n, o) {
  const s = e.bbox(n), r = Math.max(...[0, 1, 2].map((u) => s.max[u] - s.min[u])), i = r * 1e-4, a = e.tessellate(n, { tolerance: i, angleDeg: 5 }), c = ts(a), f = Hl(a);
  Math.abs(o - c) <= 1.5 * i * f + 1e-6 * o || Ue($`${t}: the kernel gives it ${o.toPrecision(7)} mm³, but its surface encloses ${c.toPrecision(7)} mm³. It was not used.`, "kernel-failure");
}
function vm(e, t, n, o, s) {
  if (o.operation === "thicken") {
    const m = On(e, t, n.source, s), b = e.sheet.area(m), g = Math.abs(o.size), x = e.sheet.thicken(m, o.size, o.both ? { both: !0 } : {}), y = e.volume(x), M = e.sheet.bbox(m), v = e.bbox(x);
    (!e.isValid(x) || e.solidCount(x) !== 1) && Ue($`${n.name}: the thickened sheet is not one closed solid.`, "kernel-failure");
    const A = e.sheet.topology(m).edges.reduce((E, N) => E + (N.faces.length === 1 ? N.length : 0), 0), S = (e.area(x) - A * g) / 2, w = S * g;
    y >= 0.5 * b * g && y <= 1.5 * b * g && Math.abs(y - w) <= 0.02 * w || Ue($`${n.name}: a sheet of ${b.toPrecision(6)} mm² thickened by ${g} mm has ${y.toPrecision(6)} mm³; its surface says ${w.toPrecision(6)} mm³. It was not used.`, "kernel-failure");
    const T = Math.max(...[0, 1, 2].flatMap((E) => [M.min[E] - v.min[E], v.max[E] - M.max[E]]));
    return T > g * (1 + 1e-6) + 1e-4 && Ue($`${n.name}: the thickened sheet reaches ${T.toPrecision(3)} mm beyond the sheet, more than its thickness. It was not used.`, "kernel-failure"), Hi(e, n.name, x, y), x;
  }
  if (o.operation === "join") {
    const m = Xi(e, t, n, o, s);
    return m.kind === "sheet" && Ue($`${n.name}: ${m.open} edges are still open, so it is a sheet, not a solid. Join the missing pieces, or close flat openings (surface close). ${Gs(n)}`), m.solid;
  }
  (o.operation === "sheet-fillet" || o.operation === "trim" || o.operation === "extend") && Ue(Gs(n));
  const r = s.solid(n.source), i = On(e, t, n.others[0], s);
  let a;
  try {
    a = e.sheet.split(r, i);
  } catch (m) {
    throw m instanceof Error && /does not cut through/i.test(m.message) && Ue($`${n.name}: the sheet does not cut through the body. Its edges end inside the body or it misses it: make the sheet reach past the body on every side.`), m;
  }
  const c = e.volume(r), [f, u] = a.map((m) => e.volume(m)), l = e.bbox(r), h = Math.max(...[0, 1, 2].map((m) => l.max[m] - l.min[m]));
  f > 1e-9 * h ** 3 && u > 1e-9 * h ** 3 || Ue($`${n.name}: the sheet does not cut through the body, so nothing is cut off.`), Math.abs(f + u - c) <= 1e-6 * c || Ue($`${n.name}: the two sides have ${(f + u).toPrecision(7)} mm³ together, the body had ${c.toPrecision(7)} mm³. It was not used.`, "kernel-failure");
  const d = o.keep === "below" ? a[1] : a[0], p = e.bbox(d);
  return [0, 1, 2].some((m) => p.min[m] < l.min[m] - 1e-6 * h - 1e-6 || p.max[m] > l.max[m] + 1e-6 * h + 1e-6) && Ue($`${n.name}: the side kept reaches out of the body it was cut from. It was not used.`, "kernel-failure"), d;
}
const $m = (e, t, n) => e.nameFaces(t, xl(e.topology(t)).map((o) => Ut(n, o)));
function Er(e, t, n) {
  const o = e.sheet.tessellate(t, $i), s = [], r = [], i = new Mo(), a = new Uint32Array(o.positions.length / 3), c = (u) => {
    const l = Math.round(u * 1e6) / 1e6;
    return Object.is(l, -0) ? 0 : l;
  };
  for (let u = 0; u < a.length; u++) {
    const l = Math.round(o.positions[3 * u] * 1e6), h = Math.round(o.positions[3 * u + 1] * 1e6), d = Math.round(o.positions[3 * u + 2] * 1e6);
    let p = i.get(l, h, d);
    p === void 0 && (p = s.length / 3, i.set(l, h, d, p), s.push(c(o.positions[3 * u]), c(o.positions[3 * u + 1]), c(o.positions[3 * u + 2]))), a[u] = p;
  }
  for (let u = 0; u < o.indices.length; u += 3) {
    const l = a[o.indices[u]], h = a[o.indices[u + 1]], d = a[o.indices[u + 2]];
    l !== h && h !== d && d !== l && r.push(l, h, d);
  }
  r.length || Ue($`${n}: the surface has no area to show.`, "kernel-failure"), (s.length > Rc || r.length > zc) && Ue($`${n}: the exact display mesh exceeds 250000 vertices or 500000 triangles.`, "unsupported");
  const f = e.sheet.topology(t).edges.filter((u) => u.faces.length === 1).slice(0, 4096).map((u) => u.points.slice(0, 1e3).flatMap((l) => l.map(c)));
  return { positions: s, indices: r, sheet: !0, ...f.length ? { openEdges: f } : {} };
}
function Em(e, t, n, o) {
  const s = t.nodes[n];
  if (s?.kind === "surface") {
    const i = Xl(e, t, s);
    return { display: { sourceKey: Hf(t, n), ...Er(e, i.sheet, s.name), ...i.fit ? { fit: i.fit } : {} }, area: e.sheet.area(i.sheet) };
  }
  if (s?.kind !== "exact-feature")
    return;
  if (s.operation === "sheet-fillet" || s.operation === "trim" || s.operation === "extend") {
    const i = On(e, t, n, o);
    return { display: { sourceKey: Yo(t, n), ...Er(e, i, s.name) }, area: e.sheet.area(i) };
  }
  if (s.operation !== "join")
    return;
  const r = Xi(e, t, s, Pn(s, t).surface, o);
  if (r.kind !== "solid")
    return { display: { sourceKey: Yo(t, n), ...Er(e, r.sheet, s.name) }, area: e.sheet.area(r.sheet) };
}
class wo extends L {
  constructor(n, o) {
    super(n.code, n.message, o);
    Xe(this, "diagnostic");
    this.diagnostic = n, this.name = "ExactLoweringError";
  }
}
const mo = (e) => {
  throw new L("unsupported", e);
};
function oc(e, t, n) {
  if (!n?.some((s) => s !== 0))
    return ta([...t]), e.profile.polygon([t]);
  ta([...t], [...n]);
  const o = t.map((s, r) => {
    const i = t[(r + 1) % t.length], a = n[r] ?? 0;
    return a ? { kind: "arc", via: Dc(s, i, a), to: i } : { kind: "line", to: i };
  });
  return e.profile.path(t[0], o);
}
const sc = (e, t, n) => {
  const o = e.profile.circle(n);
  return t[0] || t[1] ? e.profile.translate(o, [t[0], t[1]]) : o;
};
function Bo(e, t, n) {
  const o = t.profile;
  switch (o.kind) {
    case "rectangle":
      return e.profile.rectangle(Kt(o.width, n), Kt(o.depth, n), !0);
    case "circle":
      return sc(e, o.center ?? [0, 0], Kt(o.radius, n));
    case "outline":
      return oc(e, o.points, o.bulges);
    case "region": {
      Jf(o.loops, (i) => Kt(i, n));
      const s = (i) => i.kind === "circle" ? sc(e, [Kt(i.center[0], n), Kt(i.center[1], n)], Kt(i.radius, n)) : oc(e, i.points, i.bulges), r = o.loops.map(s).map((i) => ({ profile: i, area: e.profile.area(i) })).sort((i, a) => a.area - i.area);
      return e.profile.subtract(r[0].profile, ...r.slice(1).map((i) => i.profile));
    }
    case "path":
      return mo("Close the sketch path before creating a solid.");
    default:
      return mo(`Sketch profile '${o.kind}' has no exact lowering.`);
  }
}
function Gn(e, t, n) {
  let o = t;
  return [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((s, r) => {
    n[r] && (o = e.rotate(o, s, n[r]));
  }), o;
}
const xo = () => ({ origins: /* @__PURE__ */ new Map(), old: /* @__PURE__ */ new Map() }), Sm = /* @__PURE__ */ new Set(["box", "cylinder", "sphere", "hole", "code", "extrusion", "revolution", "exact-body"]);
function Tm(e, t, n, o, s) {
  const r = e.topology(t), { faces: i } = r, { id: a } = n;
  if (au.has(n.kind)) {
    if (n.kind !== "exact-body")
      for (const l of i)
        o.origins.set(gr(a, l.index), `${a}~${n.kind}.${l.index}/${i.length}`);
    return e.nameFaces(t, i.map((l) => gr(a, l.index)));
  }
  const c = xl(r).map((l) => Ut(a, l)), f = s ? Ml(s.shape) : n.kind !== "extrusion", u = n.kind === "code" ? ko(n.program.version + n.program.source) : "";
  return f || (o.unsteady = !0), c.forEach((l, h) => {
    o.old.set(gr(a, h), { name: l, sure: f });
    const d = s && i[h].name && s.names.origins.get(i[h].name);
    d && o.origins.set(l, `${a}~${u}.${d}`);
  }), e.nameFaces(t, c);
}
const Am = (e, t, n, o) => e.nameFaces(t, e.topology(t).faces.map((s) => qn(s.name) ? iu(n, o, s.name) : null));
function Xo(e, t, n, o) {
  return Zf(e.topology(n), o, (s) => Ei(t, s));
}
function Im(e, t) {
  const n = t.lastIndexOf("/") + 1, o = e.old.get(t.slice(n));
  return o ? { name: t.slice(0, n) + o.name, sure: o.sure } : void 0;
}
function Wl(e) {
  const t = new Map([...e.old].map(([n, { name: o, sure: s }]) => [o, { name: n, sure: s }]));
  return (n) => {
    const o = n.lastIndexOf("/") + 1, s = t.get(n.slice(o));
    return s && { name: n.slice(0, o) + s.name, sure: s.sure };
  };
}
function Ki(e, t, n, o, s, r) {
  const i = Si(n.edges) ? n.edges.group : void 0;
  if (i)
    return Wf(e.topology(o), i, t, n);
  if (!s.some((v) => Yf(t, v)))
    return Xo(e, t, o, s);
  let a = !0;
  const c = s.map((v) => ({ ...v, faces: v.faces.map((A) => {
    if (!qf(t, A))
      return A;
    const S = Im(r, A);
    return S?.sure || (a = !1), S?.name ?? A;
  }).sort() }));
  if (a)
    return Xo(e, t, o, c);
  const f = () => {
    throw new Gc([], $("Its edges were chosen in an older version by face numbers that can change, and nothing shows any more which edges were meant. Choose the edges again; nothing was rebuilt."));
  }, { display: u } = n;
  if (!u || u.sourceKey !== Yo(t, n.id))
    return f();
  const l = e.topology(o), h = l.edges.reduce((v, A) => A.points.reduce((S, w) => Math.max(S, ...w.map(Math.abs)), v), 1), { size: d, endSize: p, operation: m } = Pn(n, t), b = 2 * $i.tolerance, g = l.edges.flatMap((v, A) => {
    const S = v.points.length, w = v.curve === "line", T = w ? [v.points[0].map((E, N) => (E + v.points[S - 1][N]) / 2)] : Array.from({ length: Math.min(5, S) }, (E, N) => v.points[Math.round((S - 1) * (0.3 + 0.1 * N))]);
    return Math.max(...T.map((E) => vu(E, u))) > (w ? 1e-5 * h : b) ? [A] : [];
  }), x = ts(u), y = (v) => {
    if (!v.every((A) => g.includes(A)))
      return !1;
    try {
      const A = m === "fillet" ? e.fillet(o, p !== void 0 ? { start: d, end: p } : d, { edgeIndices: v }) : e.chamfer(o, d, { edgeIndices: v });
      return Math.abs(ts(wn(e, A, n.name)) - x) <= 1e-6 * Math.abs(x);
    } catch {
      return !1;
    }
  };
  let M;
  try {
    M = Xo(e, t, o, c);
  } catch {
  }
  return M && y(M) ? M : g.length === s.length && y(g) ? g : f();
}
function Wi(e, t, n, o) {
  const { faces: s } = e.topology(n), r = /* @__PURE__ */ new Set();
  for (const i of o) {
    let a;
    if ("face" in i) {
      if (a = s.flatMap((c) => c.name === i.face ? [c.index] : []), !a.length)
        throw new L("invalid-input", $`The face ${Ei(t, i.face)} no longer exists after an upstream change. Choose the face again; nothing was rebuilt.`);
    } else {
      const [c, f, u] = i.faceNormal, l = (m) => m[0] * c + m[1] * f + m[2] * u, h = s.filter((m) => m.surface === "plane" && l(m.normal) > 1 - 1e-9), d = Math.max(...h.map((m) => l(m.point))), p = i.outermost ? h.filter((m) => d - l(m.point) < 1e-6 * Math.max(1, Math.abs(d))) : h;
      if (!p.length || !i.outermost && p.length > 1)
        throw new L("invalid-input", p.length ? $`Several flat faces look in the direction ${i.faceNormal.join(", ")}; choose one by its name.` : $`No flat face looks in the direction ${i.faceNormal.join(", ")}.`);
      a = p.map((m) => m.index);
    }
    for (const c of a)
      r.add(c);
  }
  return [...r];
}
function km(e, t, n, o) {
  if ("origin" in o)
    return o;
  const { faces: s } = e.topology(n), [r, ...i] = Wi(e, t, n, [o]).map((c) => s[c]), a = (c) => c.surface === "plane" && c.normal.every((f, u) => Math.abs(f - r.normal[u]) < 1e-9) && Math.abs(c.normal.reduce((f, u, l) => f + u * (c.point[l] - r.point[l]), 0)) < 1e-6;
  if (r.surface !== "plane" || !i.every(a))
    throw new L("invalid-input", $("The face that keeps its size must be flat."));
  return { origin: r.point, normal: r.normal.map((c) => -c) };
}
const Nm = (e) => e === "fillet" || e === "chamfer";
function Pm(e, t, n, o, s) {
  const { operation: r, size: i } = o, a = (c) => ({ faceIndices: Wi(e, t, n, c) });
  if (r === "fillet")
    return e.fillet(n, o.endSize !== void 0 ? { start: i, end: o.endSize } : i, s);
  if (r === "chamfer") {
    if (!o.measuredOn)
      return e.chamfer(n, i, s);
    const c = a(o.measuredOn);
    return e.chamfer(n, i, s, o.angle !== void 0 ? { angle: o.angle, reference: c } : { distance2: o.distance2, reference: c });
  }
  if (r === "shell") {
    const { openFaces: c = [], direction: f, corners: u } = o, l = { ...f ? { direction: f } : {}, ...u ? { corners: u } : {} };
    return c.every((h) => "faceNormal" in h) ? e.shell(n, i, c, l) : e.shell(n, i, a(c), l);
  }
  return e.draft(n, a(o.faces), i, km(e, t, n, o.neutral));
}
const rc = /* @__PURE__ */ new WeakMap(), _m = (e) => {
  let t = rc.get(e);
  return t || (t = /* @__PURE__ */ new Map(), rc.set(e, t)), t;
};
function zt(e, t, n, o, s, r, i = !1, a, c = xo(), f) {
  const u = i ? "named:" + n : n, l = s.get(u);
  if (l)
    return l;
  const h = t.nodes[n];
  let d, p;
  try {
    switch (h.kind) {
      case "box":
        d = e.box(h.size);
        break;
      case "cylinder":
        d = e.cylinder(h.radius, h.height);
        break;
      case "sphere":
        d = e.sphere(h.radius);
        break;
      // A standard hole: the same profile Manifold revolves; SMLib makes its walls true cylinders and cones.
      case "hole": {
        const y = su(h);
        d = e.revolve(e.profile.polygon([y]), 360), i && (d = Hr(e, d, bl(y), !1));
        break;
      }
      case "code": {
        const { shape: y } = vi(h.program), M = i ? Wd(y) : void 0, v = ar(e, y, M);
        if (M && (p = { shape: y, names: M }), !v)
          throw new L("invalid-input", "Code produces no printable solid.");
        d = v;
        break;
      }
      case "extrusion": {
        const { distance: y, start: M, plane: v, datumTransform: A } = ou(h, t), S = t.sketches[h.sketchId];
        d = e.extrude(Bo(e, S, t), y), i && (d = Qo(e, d, Ys(S, (w) => Kt(w, t)))), M && (d = e.translate(d, [0, 0, M])), v === "XZ" ? d = Gn(e, d, [90, 0, 0]) : v === "YZ" && (d = Gn(e, d, [90, 0, 90])), A && (A.rotation.some((w) => w !== 0) && (d = Gn(e, d, A.rotation)), A.position.some((w) => w !== 0) && (d = e.translate(d, A.position)));
        break;
      }
      case "revolution": {
        const { plane: y, datumTransform: M, angle: v, axisOffset: A } = nu(h, t);
        let S = Bo(e, t.sketches[h.sketchId], t);
        A && (S = e.profile.translate(S, [-A, 0])), d = Di(e, S, v), i && (d = Hr(e, d, jd(Ys(t.sketches[h.sketchId], (w) => Kt(w, t)), -A), e.profile.bounds(S).max[0] <= 0)), y === "XY" ? d = Gn(e, d, [-90, 0, 0]) : y === "YZ" && (d = Gn(e, d, [0, 0, 90])), A && (d = e.translate(d, y === "YZ" ? [0, A, 0] : [A, 0, 0])), M && (M.rotation.some((w) => w !== 0) && (d = Gn(e, d, M.rotation)), M.position.some((w) => w !== 0) && (d = e.translate(d, M.position)));
        break;
      }
      case "mirror": {
        if (h.suppressed) {
          d = zt(e, t, h.source, o, s, r, i, a, c, f);
          break;
        }
        const { axis: y, offset: M } = tu(h, t), v = [0, 0, 0];
        v[y] = 1;
        const A = zt(e, t, h.source, o, s, r, i, a, c, f);
        if (d = e.mirror(A, v), M) {
          const w = [0, 0, 0];
          w[y] = 2 * M, d = e.translate(d, w);
        }
        const S = (w) => w.map((T, E) => E === y ? -T : T);
        Ya(A, d, S, (w) => S(w).map((T, E) => E === y ? T + 2 * M : T));
        break;
      }
      case "split": {
        if (h.suppressed) {
          d = zt(e, t, h.source, o, s, r, i, a, c, f);
          break;
        }
        const { normal: y, offset: M } = eu(h, t), v = zt(e, t, h.source, o, s, r, i, a, c, f), A = () => new L("invalid-input", h.side === "positive" ? $("Nothing of the body lies on the + side of the split plane") : $("Nothing of the body lies on the − side of the split plane"));
        let S;
        try {
          S = e.splitByPlane(v, y, M);
        } catch (w) {
          throw w instanceof Error && /nothing of the part lies/i.test(w.message) ? A() : w;
        }
        if (d = h.side === "positive" ? S[0] : S[1], e.solidCount(d) < 1 || !(e.volume(d) > 1e-8))
          throw A();
        xn(v, d);
        break;
      }
      case "pattern": {
        if (h.suppressed) {
          d = zt(e, t, h.source, o, s, r, i, a, c, f);
          break;
        }
        const y = Qf(h, t), M = zt(e, t, h.source, o, s, r, i, a, c, f), v = [M];
        if (y.mode === "linear")
          for (let A = 1; A < y.count; A++) {
            const S = [0, 0, 0];
            S[y.axis] = A * y.spacing, v.push(e.translate(M, S));
          }
        else {
          const A = y.sweep / (Math.abs(y.sweep) === 360 ? y.count : y.count - 1), S = [0, 0, 0];
          S[y.axis] = 1;
          for (let w = 1; w < y.count; w++)
            v.push(e.rotate(M, S, w * A, y.center));
        }
        i && v.forEach((A, S) => {
          v[S] = Am(e, A, n, S);
        }), d = e.union(v[0], ...v.slice(1)), c.unsteady = !0;
        break;
      }
      case "boolean": {
        (h.useHoleRoles || h.operation !== "subtract") && (c.unsteady = !0);
        const y = h.inputs.map((M) => zt(e, t, M, o, s, r, i, a, c, f));
        if (h.useHoleRoles) {
          const M = y.filter((S, w) => t.nodes[h.inputs[w]].role !== "hole"), v = y.filter((S, w) => t.nodes[h.inputs[w]].role === "hole");
          M.length || mo("A combination of holes only has no solid to export.");
          const A = M.length > 1 ? e.union(M[0], ...M.slice(1)) : M[0];
          d = v.length ? e.subtract(A, ...v) : A, M.length === 1 && xn(A, d);
        } else
          d = h.operation === "union" ? e.union(y[0], ...y.slice(1)) : h.operation === "subtract" ? e.subtract(y[0], ...y.slice(1)) : e.intersect(y[0], ...y.slice(1));
        !h.useHoleRoles && h.operation === "subtract" && xn(y[0], d);
        break;
      }
      case "exact-feature": {
        if (h.suppressed) {
          d = zt(e, t, h.source, o, s, r, i, a, c, f);
          break;
        }
        const y = Pn(h, t);
        if (y.surface) {
          const S = { solid: (w) => {
            const T = zt(e, t, w, o, s, r, i, a, c, f);
            return f?.body(t, w, T), T;
          }, cache: _m(s) };
          d = vm(e, t, h, y.surface, S), f?.feature(t, h, y, d, d, () => wn(e, d, h.name)), i && (d = $m(e, d, h.id)), c.unsteady = !0;
          break;
        }
        const M = Si(y.edges) ? y.edges.references : void 0, v = zt(e, t, h.source, o, s, r, i || !!M || !!y.sheet || !!y.sketchId || na(y).length > 0, a, c, f);
        if (f?.body(t, h.source, v), y.sheet) {
          d = Gp(e, t, v, n, y.sheet, { edges: () => Xo(e, t, v, M), faces: (S) => Wi(e, t, v, S), profile: (S) => Bo(e, S, t) }), f?.feature(t, h, y, v, d, () => wn(e, d, h.name));
          break;
        }
        if (y.sketchId) {
          d = cm(e, t, h, v, y, (S) => Bo(e, S, t)), f?.feature(t, h, y, v, d, () => wn(e, d, h.name));
          break;
        }
        const A = M ? { edgeIndices: Ki(e, t, h, v, M, c) } : y.edges;
        r && Pl(v, y.operation, A, r), d = Pm(e, t, v, y, A), f?.feature(t, h, y, v, d, () => wn(e, d, h.name)), (i || M || na(y).length) && (d = Yd(e, d, v, h.id, y.operation, y.size)), Nm(y.operation) && xn(v, d);
        break;
      }
      case "exact-body":
        d = a ? a.solid(h) : jo(e, 0).solid(h);
        break;
      case "instance": {
        const y = t.nodes[h.source], M = (i ? "named:" : "") + "local:" + h.source;
        let v = s.get(M);
        if (!v) {
          const A = { ...t, nodes: { ...t.nodes, [y.id]: { ...y, transform: { ...Ze(), scale: [...y.transform.scale] } } } };
          v = zt(e, A, y.id, o, /* @__PURE__ */ new Map(), r, i, a, c, f), s.set(M, v);
        }
        d = v;
        break;
      }
      case "surface":
        return mo(Gs(h));
      case "mesh":
        return mo(h.surface ? "Reference surfaces have no exact solid." : "Imported meshes have no exact B-rep; only bodies built from primitives, sketches, features and CAD Script can be exported or measured exactly.");
      default:
        return mo(`'${h.kind}' has no exact lowering.`);
    }
    i && Sm.has(h.kind) && (d = Tm(e, d, h, c, p));
    const { scale: m, rotation: b, position: g } = h.transform, x = d;
    if (m.some((y) => y !== 1) && (d = e.scale(d, m)), d = Gn(e, d, b), g.some((y) => y !== 0) && (d = e.translate(d, g)), d !== x && m.every((y) => y === m[0])) {
      const y = Rr(b), M = (v) => [0, 1, 2].map((A) => y[3 * A] * v[0] + y[3 * A + 1] * v[1] + y[3 * A + 2] * v[2]);
      Ya(x, d, M, (v) => M(v).map((A, S) => A * m[0] + g[S]), m[0]);
    }
  } catch (m) {
    if (m instanceof wo)
      throw m;
    const b = m instanceof L ? m.code : "invalid-input";
    if (m instanceof Gc)
      throw new wo({ code: "invalid-input", bodyId: o, nodeId: n, feature: h.kind, reason: m.code, ...m instanceof ru ? { counts: { chosen: m.count, found: m.found } } : {}, message: `${h.name}: ${m.message}` }, { cause: m });
    let g = m instanceof Error ? m.message : String(m);
    const x = /the kernel did not finish within ([\d.]+) s/.exec(g);
    throw x && (g = $`The exact kernel stopped this step at its own ${x[1]} s limit, so it was not built. The model was not changed. Try a simpler body.`), new wo({ code: b, bodyId: o, nodeId: n, feature: h.kind, message: `${h.name} (${h.kind}): ${g}` }, { cause: m });
  }
  return s.set(u, d), d;
}
function Yl(e, t, n, o, s, r) {
  const i = em(e), a = zt(ji(e), t, n, o, /* @__PURE__ */ new Map(), r.limits, s, r.breps, r.notes, i);
  return i?.body(t, n, a), a;
}
function ur(e, t, n, o = {}) {
  if (!t.roots.includes(n))
    throw new L("invalid-input", `${n} is not a top-level body.`);
  return Yl(e, t, n, n, !!o.named, o);
}
function nn(e, t, n, o = {}) {
  const s = t.nodes[n];
  if (!s)
    throw new L("invalid-input", `${n} is not a node of this model.`);
  const r = o.local ? { ...t, nodes: { ...t.nodes, [n]: { ...s, transform: Ze() } } } : t, i = t.roots.find((a) => a === n) ?? n;
  return Yl(e, r, n, i, !!o.named, o);
}
const si = 2e3, ri = 6e3, qs = 4e5;
function Yi(e) {
  const t = Math.hypot(...e.max.map((n, o) => n - e.min[o]));
  return Math.min(0.05, Math.max(0.01, t * 2e-4));
}
const Cm = (e) => e.flatMap((t) => [t[0], t[1], t[2]]);
function Om(e, t) {
  if (!e || !t)
    return;
  const n = e.lastIndexOf("/") + 1, o = t.get(e.slice(n));
  return o && e.slice(0, n) + o;
}
function ql(e, t, n, o, s = { triangles: qs }, r) {
  const i = r && Wl(r), a = e.topology(t);
  if (a.faces.length > si || a.edges.length > ri)
    throw new L("unsupported", $`${o} has ${a.faces.length} faces and ${a.edges.length} edges, more than an exact drawing takes (${si} and ${ri}).`);
  const c = e.bbox(t), f = { min: [...c.min], max: [...c.max] }, u = Yi(f);
  let l = Rn(e, t, { tolerance: u, angleDeg: 10, faces: !0 });
  if (l?.bands && l.planarFallbacks && (l = Rn(e, t, { tolerance: u, angleDeg: 10, bands: !1, faces: !0 })), !l?.faceOf)
    throw new L("unsupported", $`${o}: the exact kernel did not mesh the body face by face.`);
  const h = l.indices.length / 3;
  if (h > s.triangles)
    throw new L("unsupported", $`${o}: the exact drawing would need more than ${qs} triangles.`);
  return s.triangles -= h, {
    id: n,
    name: o,
    tolerance: u,
    bounds: f,
    faces: a.faces.map((d) => {
      const p = Om(d.name, r?.origins), m = d.name ? i?.(d.name) : void 0;
      return {
        surface: d.surface,
        ...d.name ? { name: d.name } : {},
        ...p ? { origin: p } : {},
        ...m ? { old: m } : {},
        point: [...d.point],
        normal: [...d.normal],
        ...d.radius !== void 0 ? { radius: d.radius } : {},
        ...d.axis ? { axis: { origin: [...d.axis.origin], direction: [...d.axis.direction] } } : {}
      };
    }),
    edges: a.edges.map((d) => ({
      curve: d.curve,
      faces: [...d.faces],
      points: Cm(d.points),
      closed: d.closed,
      length: d.length,
      ...d.curve === "circle" && d.radius !== void 0 && d.center && d.axis ? { circle: { center: [...d.center], radius: d.radius, axis: [...d.axis] } } : {}
    })),
    mesh: { positions: Float64Array.from(l.positions), indices: Uint32Array.from(l.indices), faceOf: Uint32Array.from(l.faceOf) }
  };
}
function Zl(e, t, n, o) {
  const s = [], r = [], i = { triangles: qs };
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      s.push(e.scope(() => {
        const f = xo(), u = ur(e, t, a, { limits: o.limits, breps: o.breps, named: !0, notes: f });
        if (!e.isValid(u))
          throw new L("kernel-failure", $`${c}: the exact result is not a valid closed solid.`);
        return ql(e, u, a, c, i, f);
      }));
    } catch (f) {
      if (o.fatal(f))
        throw f;
      const u = f instanceof wo ? f.diagnostic.code : f instanceof L ? f.code : "kernel-failure";
      r.push({ id: a, name: c, code: u, message: f instanceof Error ? f.message : String(f) });
    }
  }
  return { bodies: s, failures: r };
}
const Jl = 5, ii = 4e3, ic = (e) => ({
  surface: e.surface,
  point: [...e.point],
  normal: [...e.normal],
  ...e.radius !== void 0 ? { radius: e.radius } : {},
  ...e.axis ? { axis: { origin: [...e.axis.origin], direction: [...e.axis.direction] } } : {}
});
function Ql(e, t, n, o) {
  const s = e.bbox(t), r = s.max[n] - s.min[n], i = Math.max(1e-9, r * 1e-12);
  if (!(o > s.min[n] + i && o < s.max[n] - i))
    return [];
  const a = [n === 0 ? 1 : 0, n === 1 ? 1 : 0, 0];
  let c;
  try {
    c = e.splitByPlane(t, a, o);
  } catch (h) {
    if (h instanceof L && /nothing of the part lies/.test(h.message))
      return [];
    throw h;
  }
  const f = e.topology(c[0]), u = new Set(f.faces.filter((h) => h.surface === "plane" && h.normal[n] < -1 + 1e-9 && Math.abs(h.point[n] - o) <= Math.max(1e-7, Math.abs(o) * 1e-12)).map((h) => h.index));
  if (!u.size)
    return [];
  const l = f.edges.filter((h) => h.faces.some((d) => u.has(d)) && !h.faces.every((d) => u.has(d)));
  if (l.length > ii)
    throw new L("unsupported", $`The section's cut face has ${l.length} edges, more than ${ii}.`);
  return l.map((h) => {
    const d = h.faces.find((b) => u.has(b)), p = h.faces.find((b) => !u.has(b)), m = [ic(f.faces[d]), ...p !== void 0 ? [ic(f.faces[p])] : []];
    return {
      curve: h.curve,
      faces: m.map((b, g) => g),
      points: h.points.flatMap((b) => [b[0], b[1], b[2]]),
      closed: h.closed,
      length: h.length,
      surfaces: m,
      ...h.curve === "circle" && h.radius !== void 0 && h.center && h.axis ? { circle: { center: [...h.center], radius: h.radius, axis: [...h.axis] } } : {}
    };
  });
}
function ef(e, t, n, o, s) {
  if (o.axis !== 0 && o.axis !== 1 || !Array.isArray(o.positions) || !o.positions.length || o.positions.length > Jl || !o.positions.every((a) => typeof a == "number" && Number.isFinite(a) && Math.abs(a) <= 1e5))
    throw new L("invalid-input", $("Give the section axis and up to five cut positions."));
  const r = [], i = [];
  for (const a of n) {
    const c = t.nodes[a].name;
    try {
      r.push(e.scope(() => {
        const f = ur(e, t, a, { limits: s.limits, breps: s.breps });
        if (!e.isValid(f))
          throw new L("kernel-failure", $`${c}: the exact result is not a valid closed solid.`);
        return { id: a, name: c, legs: o.positions.map((u) => Ql(e, f, o.axis, u)) };
      }));
    } catch (f) {
      if (s.fatal(f))
        throw f;
      const u = f instanceof wo ? f.diagnostic.code : f instanceof L ? f.code : "kernel-failure";
      i.push({ id: a, name: c, code: u, message: f instanceof Error ? f.message : String(f) });
    }
  }
  return { axis: o.axis, positions: [...o.positions], bodies: r, failures: i };
}
class Y extends Error {
  constructor(n, o = "invalid-input") {
    super(n);
    Xe(this, "code");
    this.name = "IgesError", this.code = o;
  }
}
const ai = 16 * 1024 * 1024, ci = 2e5, Fm = 1e6, Dm = { 1: 25.4, 2: 1, 4: 304.8, 5: 1609344, 6: 1e3, 7: 1e6, 8: 0.0254, 9: 1e-3, 10: 10, 11: 254e-7 }, Rm = { IN: 25.4, INCH: 25.4, MM: 1, FT: 304.8, MI: 1609344, M: 1e3, KM: 1e6, MIL: 0.0254, UM: 1e-3, MICRON: 1e-3, CM: 10, UIN: 254e-7 };
function Ho(e) {
  const t = e.replace(/\s+/g, "").replace(/[dD]/, "E");
  return t ? /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t) ? Number(t) : NaN : NaN;
}
function tf(e, t, n, o = Fm) {
  const s = [];
  let r = 0;
  const i = e.length;
  for (; ; ) {
    if (s.length > o)
      throw new Y($`An IGES entity has more than ${o} parameters.`);
    for (; r < i && e[r] === " "; )
      r++;
    const a = /^(\d+)[Hh]/.exec(e.slice(r, r + 12));
    let c;
    if (a) {
      const u = Number(a[1]), l = r + a[0].length;
      if (l + u > i)
        throw new Y($("The IGES file is malformed: a Hollerith string runs past the end of its section."));
      for (c = { text: e.slice(l, l + u), string: !0 }, r = l + u; r < i && e[r] === " "; )
        r++;
    } else {
      let u = r;
      for (; u < i && e[u] !== t && e[u] !== n; )
        u++;
      c = { text: e.slice(r, u).trim(), string: !1 }, r = u;
    }
    if (s.push(c), r >= i)
      return { parameters: s, end: i };
    const f = e[r++];
    if (f === n)
      return { parameters: s, end: r };
    if (f !== t)
      throw new Y($("The IGES file is malformed: a parameter is followed by text that is not a delimiter."));
  }
}
const hn = (e, t) => e.slice(t * 8, t * 8 + 8), Vt = (e) => {
  const t = e.trim();
  if (!t)
    return 0;
  const n = Number(t);
  return Number.isInteger(n) ? n : NaN;
};
function zm(e) {
  let t = "";
  for (let o = 0; o < e.length; o += 65536)
    t += String.fromCharCode(...e.subarray(o, Math.min(e.length, o + 65536)));
  let n = t.split(/\r\n|\n|\r/);
  return n.length && n[n.length - 1] === "" && n.pop(), n.length === 1 && n[0].length > 80 && n[0].length % 80 === 0 && (n = n[0].match(/[\s\S]{80}/g)), n.map((o) => o.length < 80 ? o.padEnd(80, " ") : o);
}
function nf(e) {
  if (!e.byteLength)
    throw new Y($("The IGES file is empty."));
  if (e.byteLength > ai)
    throw new Y($`The IGES file is larger than ${ai / 1048576} MiB.`);
  const t = zm(e), n = t[0] ?? "";
  if (n[72] === "B" || n[72] === "C")
    throw new Y($("This IGES file uses the binary or compressed form; only the fixed 80-column ASCII form can be read."));
  const o = { S: [], G: [], D: [], P: [], T: [] };
  let s = "";
  for (const h of t) {
    if (h.length > 80 && h.slice(80).trim())
      throw new Y($("This is not an IGES file: its records are longer than 80 columns."));
    const d = h[72];
    if (!(d in o))
      throw new Y($("This is not an IGES file: a record has no section letter (S, G, D, P or T) in column 73."));
    if (s[s.length - 1] !== d) {
      if (s.includes(d))
        throw new Y($("This is not an IGES file: its sections are not in the order Start, Global, Directory, Parameter, Terminate."));
      s += d;
    }
    o[d].push(h);
  }
  if (!/^S?GDPT$/.test(s) && !/^S?GT$/.test(s))
    throw new Y(s.includes("T") ? $("This is not an IGES file: its sections are not in the order Start, Global, Directory, Parameter, Terminate.") : $("The IGES file is incomplete: it has no Terminate section (was it cut short?)."));
  const r = o.T[0], i = [0, 1, 2, 3].map((h) => {
    const d = r.slice(h * 8, h * 8 + 8);
    return { letter: d[0], count: Vt(d.slice(1)) };
  });
  for (const { letter: h, count: d } of i)
    if (h in o && o[h].length !== d)
      throw new Y($`The IGES file is incomplete: its Terminate section counts ${d} ${h} records but the file has ${o[h].length} (was it cut short?).`);
  if (o.D.length % 2)
    throw new Y($("The IGES file is malformed: its Directory Entry section has an odd number of records."));
  const a = o.D.length / 2;
  if (a > ci)
    throw new Y($`The IGES file has ${a} entities; at most ${ci} can be read.`);
  const c = Lm(o.G.map((h) => h.slice(0, 72)).join("")), f = [];
  for (let h = 0; h < a; h++) {
    const d = o.D[2 * h], p = o.D[2 * h + 1], m = hn(d, 8).trim().padStart(8, "0"), b = {
      de: 2 * h + 1,
      type: Vt(hn(d, 0)),
      form: Vt(hn(p, 4)),
      transform: Vt(hn(d, 6)),
      color: Vt(hn(p, 2)),
      blank: Vt(m.slice(0, 2)),
      subordinate: Vt(m.slice(2, 4)),
      use: Vt(m.slice(4, 6)),
      label: hn(p, 7).trim(),
      subscript: Vt(hn(p, 8)),
      parameterStart: Vt(hn(d, 1)),
      parameterLines: Vt(hn(p, 3))
    };
    if (![b.type, b.form, b.transform, b.color, b.parameterStart, b.parameterLines].every(Number.isFinite) || b.type < 0)
      throw new Y($`The IGES file is malformed: directory entry ${b.de} is not a valid entry.`);
    f.push({ ...b, subscript: Number.isFinite(b.subscript) ? b.subscript : 0 });
  }
  const u = o.P, l = /* @__PURE__ */ new Map();
  return {
    start: o.S.map((h) => h.slice(0, 72).trimEnd()).join(`
`).trim(),
    global: c,
    entities: f,
    entity(h) {
      if (!(!Number.isInteger(h) || h < 1 || h % 2 !== 1))
        return f[(h - 1) / 2];
    },
    parameters(h) {
      const d = l.get(h.de);
      if (d)
        return d;
      if (h.parameterStart < 1 || h.parameterLines < 1 || h.parameterStart - 1 + h.parameterLines > u.length)
        throw new Y($`The IGES file is malformed: the parameters of entity ${h.type} (directory entry ${h.de}) lie outside the Parameter Data section.`);
      let p = "";
      for (let x = h.parameterStart - 1; x < h.parameterStart - 1 + h.parameterLines; x++)
        p += u[x].slice(0, 64);
      const { parameters: m } = tf(p, c.parameterDelimiter, c.recordDelimiter);
      if (Ho(m[0]?.text ?? "") !== h.type)
        throw new Y($`The IGES file is malformed: directory entry ${h.de} names entity ${h.type} but its parameters start with ${m[0]?.text ?? ""}.`);
      const g = m.slice(1);
      return l.set(h.de, g), g;
    }
  };
}
function Lm(e) {
  let t = 0, n = ",", o = ";";
  const s = (d) => {
    if (e.startsWith("1H", t) || e.startsWith("1h", t)) {
      const p = e[t + 2];
      return t += 3, p;
    }
    return d;
  };
  if (n = s(","), e[t] !== n)
    throw new Y($("The IGES file is malformed: its Global section does not start with the parameter delimiter."));
  if (t++, o = s(";"), n === o)
    throw new Y($("The IGES file is malformed: its parameter and record delimiters are the same character."));
  if (e[t] !== n && e[t] !== o)
    throw new Y($("The IGES file is malformed: its Global section does not start with the parameter delimiter."));
  const r = e[t] === o ? [] : tf(e.slice(t + 1), n, o, 64).parameters, i = (d) => r[d - 3], a = (d) => i(d)?.text ?? "", c = (d, p) => {
    const m = i(d);
    if (!m || !m.text)
      return p;
    const b = Ho(m.text);
    return Number.isFinite(b) ? b : p;
  }, f = c(14, 1), u = a(15).trim().toUpperCase();
  let l = f === 3 ? Rm[u.replace(/[^A-Z]/g, "")] : Dm[f];
  if (l === void 0)
    throw new Y(f === 3 ? $`The IGES file's units (${u || "?"}) are not known.` : $`The IGES file's units flag ${f} is not defined.`);
  const h = c(13, 1);
  if (!(h > 0))
    throw new Y($("The IGES file is malformed: its model space scale is not positive."));
  return {
    parameterDelimiter: n,
    recordDelimiter: o,
    senderProductId: a(3),
    fileName: a(4),
    system: a(5),
    preprocessor: a(6),
    modelScale: h,
    unitsFlag: f,
    unitsName: u,
    unitMm: l,
    resolution: Math.abs(c(19, 0)),
    maxCoordinate: Math.abs(c(20, 0)),
    version: c(23, 0)
  };
}
const Pe = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], ke = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Ee = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Ne = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], He = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], Se = (e) => Math.hypot(e[0], e[1], e[2]), ze = (e, t) => Math.hypot(e[0] - t[0], e[1] - t[1], e[2] - t[2]), je = (e) => {
  const t = Se(e);
  return t > 0 ? [e[0] / t, e[1] / t, e[2] / t] : [0, 0, 0];
};
function Ko(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return je(He(e, t));
}
const Xt = 2 * Math.PI, Sr = { m: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] }, Bm = (e) => ({ m: [e, 0, 0, 0, e, 0, 0, 0, e], t: [0, 0, 0] }), Fn = (e, t) => [e.m[0] * t[0] + e.m[1] * t[1] + e.m[2] * t[2], e.m[3] * t[0] + e.m[4] * t[1] + e.m[5] * t[2], e.m[6] * t[0] + e.m[7] * t[1] + e.m[8] * t[2]], Mt = (e, t) => Pe(Fn(e, t), e.t);
function ys(e, t) {
  const n = [];
  for (let o = 0; o < 3; o++)
    for (let s = 0; s < 3; s++)
      n.push(e.m[3 * o] * t.m[s] + e.m[3 * o + 1] * t.m[3 + s] + e.m[3 * o + 2] * t.m[6 + s]);
  return { m: n, t: Mt(e, t.t) };
}
const Tr = (e) => e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6]);
function Os(e) {
  const t = [0, 1, 2].map((s) => [e.m[s], e.m[3 + s], e.m[6 + s]]), n = Se(t[0]);
  return n > 0 && t.every((s) => Math.abs(Se(s) - n) <= 1e-9 * n) && Math.abs(Ne(t[0], t[1])) <= 1e-9 * n * n && Math.abs(Ne(t[0], t[2])) <= 1e-9 * n * n && Math.abs(Ne(t[1], t[2])) <= 1e-9 * n * n ? n : null;
}
function Zs(e, t, n, o) {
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
function Js(e, t, n, o) {
  const s = [1], r = [0], i = [0];
  for (let a = 1; a <= t; a++) {
    r[a] = o - e[n + 1 - a], i[a] = e[n + a] - o;
    let c = 0;
    for (let f = 0; f < a; f++) {
      const u = i[f + 1] + r[a - f], l = u !== 0 ? s[f] / u : 0;
      s[f] = c + i[f + 1] * l, c = r[a - f] * l;
    }
    s[a] = c;
  }
  return s;
}
function Um(e, t) {
  const n = e.poles.length, o = Zs(e.knots, e.degree, n, t), s = Js(e.knots, e.degree, o, t);
  let r = 0, i = 0, a = 0, c = 0;
  for (let f = 0; f <= e.degree; f++) {
    const u = o - e.degree + f, l = (e.weights ? e.weights[u] : 1) * s[f], h = e.poles[u];
    r += h[0] * l, i += h[1] * l, a += h[2] * l, c += l;
  }
  return [r / c, i / c, a / c];
}
function Gm(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = Zs(e.knotsU, e.degreeU, o, t), i = Zs(e.knotsV, e.degreeV, s, n), a = Js(e.knotsU, e.degreeU, r, t), c = Js(e.knotsV, e.degreeV, i, n);
  let f = 0, u = 0, l = 0, h = 0;
  for (let d = 0; d <= e.degreeU; d++)
    for (let p = 0; p <= e.degreeV; p++) {
      const m = r - e.degreeU + d, b = i - e.degreeV + p, g = (e.weights ? e.weights[m][b] : 1) * a[d] * c[p], x = e.poles[m][b];
      f += x[0] * g, u += x[1] * g, l += x[2] * g, h += g;
    }
  return [f / h, u / h, l / h];
}
function ws(e, t, n) {
  const o = e.poles.length, s = e.poles[0].length, r = t === "u", i = r ? e.degreeU : e.degreeV, a = r ? e.knotsU : e.knotsV, f = Zs(a, i, r ? o : s, n), u = Js(a, i, f, n), l = r ? s : o, h = [], d = [];
  for (let m = 0; m < l; m++) {
    let b = 0, g = 0, x = 0, y = 0;
    for (let M = 0; M <= i; M++) {
      const v = f - i + M, [A, S] = r ? [v, m] : [m, v], w = (e.weights ? e.weights[A][S] : 1) * u[M], T = e.poles[A][S];
      b += T[0] * w, g += T[1] * w, x += T[2] * w, y += w;
    }
    h.push([b / y, g / y, x / y]), d.push(y);
  }
  const p = d.some((m) => Math.abs(m - d[0]) > 1e-12 * Math.abs(d[0]));
  return { degree: r ? e.degreeV : e.degreeU, knots: r ? [...e.knotsV] : [...e.knotsU], poles: h, weights: p ? d : null };
}
function vt(e) {
  return e.kind === "line" ? [0, 1] : e.kind === "circle" ? [e.a0, e.a1] : [e.t0, e.t1];
}
function Ge(e, t) {
  if (e.kind === "line")
    return Pe(e.p, Ee(ke(e.q, e.p), t));
  if (e.kind === "circle") {
    const n = He(e.n, e.x);
    return Pe(e.c, Pe(Ee(e.x, e.r * Math.cos(t)), Ee(n, e.r * Math.sin(t))));
  }
  return Um(e, t);
}
function of(e) {
  if (e.kind === "line")
    return 3;
  if (e.kind === "circle")
    return Math.max(5, Math.ceil((e.a1 - e.a0) / Xt * 48) + 1);
  const t = new Set(e.knots.filter((n) => n > e.t0 && n < e.t1)).size + 1;
  return Math.min(400, Math.max(9, t * Math.max(4, 2 * e.degree) + 1));
}
function Vn(e, t) {
  if (e.kind === "line")
    return { kind: "line", p: Mt(t, e.p), q: Mt(t, e.q) };
  if (e.kind === "nurbs")
    return { ...e, poles: e.poles.map((r) => Mt(t, r)) };
  const n = Os(t);
  if (n === null)
    return Vn(Qs(e), t);
  const o = je(Fn(t, e.x)), s = je(Fn(t, He(e.n, e.x)));
  return { kind: "circle", c: Mt(t, e.c), n: je(He(o, s)), x: o, r: e.r * n, a0: e.a0, a1: e.a1 };
}
function Qs(e) {
  const t = e.a1 - e.a0, n = Math.max(1, Math.ceil(t / (Math.PI / 2) - 1e-9)), o = t / n, s = Math.cos(o / 2), r = He(e.n, e.x), i = (u, l) => Pe(e.c, Pe(Ee(e.x, l * Math.cos(u)), Ee(r, l * Math.sin(u)))), a = [], c = [], f = [0, 0, 0];
  for (let u = 0; u < n; u++) {
    const l = e.a0 + u * o;
    u === 0 && (a.push(i(l, e.r)), c.push(1)), a.push(i(l + o / 2, e.r / s)), c.push(s), a.push(i(l + o, e.r)), c.push(1), u > 0 && f.push(u / n, u / n);
  }
  return f.push(1, 1, 1), { kind: "nurbs", degree: 2, knots: f, poles: a, weights: c, t0: 0, t1: 1 };
}
function ac(e) {
  return e.kind === "nurbs" ? e : e.kind === "circle" ? Qs(e) : { kind: "nurbs", degree: 1, knots: [0, 0, 1, 1], poles: [e.p, e.q], weights: null, t0: 0, t1: 1 };
}
const jm = (e, t, n, o) => {
  const s = ke(e, t), r = Math.cos(o), i = Math.sin(o);
  return Pe(t, Pe(Pe(Ee(s, r), Ee(He(n, s), i)), Ee(n, Ne(n, s) * (1 - r))));
};
function Tt(e, t, n) {
  switch (e.kind) {
    case "plane":
      return Pe(e.o, Pe(Ee(e.x, t), Ee(He(e.n, e.x), n)));
    case "cylinder": {
      const o = He(e.z, e.x);
      return Pe(e.o, Pe(Pe(Ee(e.x, e.r * Math.cos(t)), Ee(o, e.r * Math.sin(t))), Ee(e.z, n)));
    }
    case "cone": {
      const o = He(e.z, e.x), s = e.r + n * Math.tan(e.semiAngle);
      return Pe(e.o, Pe(Pe(Ee(e.x, s * Math.cos(t)), Ee(o, s * Math.sin(t))), Ee(e.z, n)));
    }
    case "sphere": {
      const o = He(e.z, e.x), s = e.r * Math.cos(n);
      return Pe(e.o, Pe(Pe(Ee(e.x, s * Math.cos(t)), Ee(o, s * Math.sin(t))), Ee(e.z, e.r * Math.sin(n))));
    }
    case "torus": {
      const o = He(e.z, e.x), s = e.major + e.minor * Math.cos(n);
      return Pe(e.o, Pe(Pe(Ee(e.x, s * Math.cos(t)), Ee(o, s * Math.sin(t))), Ee(e.z, e.minor * Math.sin(n))));
    }
    case "revolution":
      return jm(Ge(e.curve, n), e.p, e.d, t);
    case "extrusion":
      return Pe(Ge(e.curve, t), Ee(e.d, n));
    case "nurbs":
      return Gm(e, t, n);
  }
}
function hr(e) {
  switch (e.kind) {
    case "revolution": {
      const t = vt(e.curve);
      return { u: [0, Xt], v: t, periodU: Xt, periodV: cc(e.curve) ? t[1] - t[0] : 0 };
    }
    case "extrusion": {
      const t = vt(e.curve);
      return { u: t, v: [0, 1], periodU: cc(e.curve) ? t[1] - t[0] : 0, periodV: 0 };
    }
    case "nurbs": {
      const t = [e.knotsU[e.degreeU], e.knotsU[e.poles.length]], n = [e.knotsV[e.degreeV], e.knotsV[e.poles[0].length]], o = Math.max(1e-12, ...e.poles.flat().map((r) => Math.abs(r[0]) + Math.abs(r[1]) + Math.abs(r[2]))), s = (r) => [0, 0.25, 0.5, 0.75, 1].every((i) => {
        const a = r === "u" ? Tt(e, t[0], n[0] + i * (n[1] - n[0])) : Tt(e, t[0] + i * (t[1] - t[0]), n[0]), c = r === "u" ? Tt(e, t[1], n[0] + i * (n[1] - n[0])) : Tt(e, t[0] + i * (t[1] - t[0]), n[1]);
        return ze(a, c) <= 1e-9 * o;
      });
      return { u: t, v: n, periodU: s("u") ? t[1] - t[0] : 0, periodV: s("v") ? n[1] - n[0] : 0 };
    }
    case "torus":
      return { u: [0, Xt], v: [0, Xt], periodU: Xt, periodV: Xt };
    case "sphere":
      return { u: [0, Xt], v: [-Math.PI / 2, Math.PI / 2], periodU: Xt, periodV: 0 };
    case "cylinder":
    case "cone":
      return { u: [0, Xt], v: [-1, 1], periodU: Xt, periodV: 0 };
    case "plane":
      return { u: [-1, 1], v: [-1, 1], periodU: 0, periodV: 0 };
  }
}
function cc(e) {
  const [t, n] = vt(e), o = Ge(e, t), s = Ge(e, n);
  return ze(o, s) <= 1e-9 * Math.max(1, Se(o));
}
function sf(e, t, n) {
  const o = hr(e), s = 1e-6 * Math.max(1e-3, o.u[1] - o.u[0]), r = 1e-6 * Math.max(1e-3, o.v[1] - o.v[0]), i = Tt(e, t, n), a = (m) => e.kind === "nurbs" ? Math.min(o.u[1], Math.max(o.u[0], m)) : m, c = (m) => e.kind === "nurbs" ? Math.min(o.v[1], Math.max(o.v[0], m)) : m, f = a(t - s), u = a(t + s), l = c(n - r), h = c(n + r), d = Ee(ke(Tt(e, u, n), Tt(e, f, n)), 1 / (u - f || 1)), p = Ee(ke(Tt(e, t, h), Tt(e, t, l)), 1 / (h - l || 1));
  return { p: i, su: d, sv: p };
}
function Vm(e, t) {
  switch (e.kind) {
    case "plane": {
      const n = ke(t, e.o);
      return [Ne(n, e.x), Ne(n, He(e.n, e.x))];
    }
    case "cylinder":
    case "cone": {
      const n = ke(t, e.o), o = He(e.z, e.x);
      return [Math.atan2(Ne(n, o), Ne(n, e.x)), Ne(n, e.z)];
    }
    case "sphere": {
      const n = ke(t, e.o), o = He(e.z, e.x);
      return [Math.atan2(Ne(n, o), Ne(n, e.x)), Math.asin(Math.max(-1, Math.min(1, Ne(n, e.z) / e.r)))];
    }
    case "torus": {
      const n = ke(t, e.o), o = He(e.z, e.x), s = Ne(n, e.x), r = Ne(n, o);
      return [Math.atan2(r, s), Math.atan2(Ne(n, e.z), Math.hypot(s, r) - e.major)];
    }
    default:
      return null;
  }
}
function Xm(e, t, n, o = 0) {
  const s = Vm(e, t);
  if (s)
    return { u: s[0], v: s[1], gap: ze(Tt(e, s[0], s[1]), t) };
  const r = hr(e), i = (f, u) => {
    for (let l = 0; l < 40; l++) {
      const { p: h, su: d, sv: p } = sf(e, f, u), m = ke(h, t), b = Ne(d, d), g = Ne(d, p), x = Ne(p, p), y = -Ne(d, m), M = -Ne(p, m), v = b * x - g * g;
      if (!(Math.abs(v) > 1e-300))
        break;
      let A = (y * x - g * M) / v, S = (b * M - g * y) / v;
      const w = (r.u[1] - r.u[0]) / 2, T = (r.v[1] - r.v[0]) / 2;
      if (Math.abs(A) > w && (A = Math.sign(A) * w), Math.abs(S) > T && (S = Math.sign(S) * T), f += A, u += S, e.kind === "nurbs") {
        if (r.periodU) {
          for (; f < r.u[0]; )
            f += r.periodU;
          for (; f > r.u[1]; )
            f -= r.periodU;
        } else
          f = Math.min(r.u[1], Math.max(r.u[0], f));
        if (r.periodV) {
          for (; u < r.v[0]; )
            u += r.periodV;
          for (; u > r.v[1]; )
            u -= r.periodV;
        } else
          u = Math.min(r.v[1], Math.max(r.v[0], u));
      }
      if (Math.abs(A) < 1e-12 * (r.u[1] - r.u[0] + 1) && Math.abs(S) < 1e-12 * (r.v[1] - r.v[0] + 1))
        break;
    }
    return { u: f, v: u, gap: ze(Tt(e, f, u), t) };
  };
  let a;
  if (n) {
    let [f, u] = n;
    if (e.kind === "nurbs") {
      if (r.periodU) {
        for (; f < r.u[0]; )
          f += r.periodU;
        for (; f > r.u[1]; )
          f -= r.periodU;
      } else
        f = Math.min(r.u[1], Math.max(r.u[0], f));
      if (r.periodV) {
        for (; u < r.v[0]; )
          u += r.periodV;
        for (; u > r.v[1]; )
          u -= r.periodV;
      } else
        u = Math.min(r.v[1], Math.max(r.v[0], u));
    }
    a = i(f, u);
  }
  const c = Math.max(1, Se(t));
  if (!a || a.gap > Math.max(o, 1e-7 * c)) {
    let u = [r.u[0], r.v[0]], l = 1 / 0;
    for (let d = 0; d <= 16; d++)
      for (let p = 0; p <= 16; p++) {
        const m = r.u[0] + (r.u[1] - r.u[0]) * d / 16, b = r.v[0] + (r.v[1] - r.v[0]) * p / 16, g = ze(Tt(e, m, b), t);
        g < l && (l = g, u = [m, b]);
      }
    const h = i(u[0], u[1]);
    (!a || h.gap < a.gap) && (a = h);
  }
  return a;
}
function Hm(e, t, n = 0) {
  const o = hr(e), s = Math.max(1e-9, ...t.map((g) => ze(g, t[0]))), r = [], i = [];
  let a, c = !1, f = !1, u = 0;
  for (const g of t) {
    const x = Xm(e, g, a, n);
    u = Math.max(u, x.gap);
    const { su: y, sv: M } = sf(e, x.u, x.v);
    if (Se(He(y, M)) <= 1e-10 * Math.max(Se(y) * Se(M), 1e-300) || Se(y) < 1e-9 * s && o.periodU > 0 || Se(M) < 1e-9 * s && o.periodV > 0) {
      c = !0;
      continue;
    }
    let A = x.u, S = x.v;
    a && (o.periodU && (A += Math.round((a[0] - A) / o.periodU) * o.periodU), o.periodV && (S += Math.round((a[1] - S) / o.periodV) * o.periodV)), c && (r.length ? i.push(r.length) : f = !0), c = !1, r.push([A, S]), a = [A, S];
  }
  if (c && (f = !0), r.length < 3)
    return { kind: "closed", area: 0, gap: u };
  const l = r[r.length - 1][0] - r[0][0], h = r[r.length - 1][1] - r[0][1], d = o.periodU ? Math.round(l / o.periodU) : 0, p = o.periodV ? Math.round(h / o.periodV) : 0, m = i.length + (f ? 1 : 0);
  if ((d || p) && m === 1) {
    if (i.length)
      for (let g = i[0]; g < r.length; g++)
        r[g][0] -= d * o.periodU, r[g][1] -= p * o.periodV;
  } else {
    if (d && !p)
      return { kind: "wrap", along: "u", advance: Math.sign(d), across: r.reduce((g, x) => g + x[1], 0) / r.length, gap: u };
    if (p && !d)
      return { kind: "wrap", along: "v", advance: Math.sign(p), across: r.reduce((g, x) => g + x[0], 0) / r.length, gap: u };
  }
  let b = 0;
  for (let g = 0; g < r.length; g++) {
    const x = r[g], y = r[(g + 1) % r.length];
    b += x[0] * y[1] - y[0] * x[1];
  }
  return { kind: "closed", area: b / 2, gap: u };
}
function rt(e) {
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
const Ar = (e) => `'${e.replace(/[^\x20-\x7e]/g, "_").replace(/\\/g, "\\\\").replace(/'/g, "''")}'`, Ir = (e) => e ? ".T." : ".F.";
function kr(e) {
  const t = [], n = [];
  for (const o of e)
    t.length && o === t[t.length - 1] ? n[n.length - 1]++ : (t.push(o), n.push(1));
  return { values: t, mults: n };
}
function Km(e, t) {
  const n = [];
  let o = 1;
  const s = (I) => {
    const k = o++;
    return n.push(`#${k}=${I};`), k;
  }, r = (I) => `#${I}`, i = (I) => s(`CARTESIAN_POINT('',(${I.map(rt).join(",")}))`), a = (I) => {
    const k = je(I);
    return s(`DIRECTION('',(${k.map(rt).join(",")}))`);
  }, c = (I, k, _) => s(`AXIS2_PLACEMENT_3D('',${r(i(I))},${r(a(k))},${r(a(_))})`), f = s("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");
  s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,${r(f)})`);
  const u = s(`PRODUCT_CONTEXT('',${r(f)},'mechanical')`), l = s(`PRODUCT('iges','iges','',(${r(u)}))`);
  s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${r(l)}))`);
  const h = s(`PRODUCT_DEFINITION_FORMATION('','',${r(l)})`), d = s(`PRODUCT_DEFINITION_CONTEXT('part definition',${r(f)},'design')`), p = s(`PRODUCT_DEFINITION('design','',${r(h)},${r(d)})`), m = s(`PRODUCT_DEFINITION_SHAPE('','',${r(p)})`), b = s("(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))"), g = s("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))"), x = s("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())"), y = s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-7),${r(b)},'distance_accuracy_value','confusion accuracy')`), M = s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((${r(y)})) GLOBAL_UNIT_ASSIGNED_CONTEXT((${r(b)},${r(g)},${r(x)})) REPRESENTATION_CONTEXT('Context #1','3D Context with UNIT and UNCERTAINTY'))`), v = c([0, 0, 0], [0, 0, 1], [1, 0, 0]), A = (I) => {
    if (I.kind === "line") {
      const F = [I.q[0] - I.p[0], I.q[1] - I.p[1], I.q[2] - I.p[2]], R = Se(F);
      return s(`LINE('',${r(i(I.p))},${r(s(`VECTOR('',${r(a(F))},${rt(R)})`))})`);
    }
    if (I.kind === "circle")
      return s(`CIRCLE('',${r(c(I.c, I.n, I.x))},${rt(I.r)})`);
    const k = I.poles.map((F) => r(i(F))).join(","), { values: _, mults: P } = kr(I.knots);
    return I.weights ? s(`(BOUNDED_CURVE() B_SPLINE_CURVE(${I.degree},(${k}),.UNSPECIFIED.,.F.,.F.) B_SPLINE_CURVE_WITH_KNOTS((${P.join(",")}),(${_.map(rt).join(",")}),.UNSPECIFIED.) CURVE() GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_CURVE((${I.weights.map(rt).join(",")})) REPRESENTATION_ITEM(''))`) : s(`B_SPLINE_CURVE_WITH_KNOTS('',${I.degree},(${k}),.UNSPECIFIED.,.F.,.F.,(${P.join(",")}),(${_.map(rt).join(",")}),.UNSPECIFIED.)`);
  }, S = (I) => {
    switch (I.kind) {
      case "plane":
        return s(`PLANE('',${r(c(I.o, I.n, I.x))})`);
      case "cylinder":
        return s(`CYLINDRICAL_SURFACE('',${r(c(I.o, I.z, I.x))},${rt(I.r)})`);
      case "cone":
        return s(`CONICAL_SURFACE('',${r(c(I.o, I.z, I.x))},${rt(I.r)},${rt(I.semiAngle)})`);
      case "sphere":
        return s(`SPHERICAL_SURFACE('',${r(c(I.o, I.z, I.x))},${rt(I.r)})`);
      case "torus":
        return s(`TOROIDAL_SURFACE('',${r(c(I.o, I.z, I.x))},${rt(I.major)},${rt(I.minor)})`);
      case "revolution":
        return s(`SURFACE_OF_REVOLUTION('',${r(A(I.curve))},${r(s(`AXIS1_PLACEMENT('',${r(i(I.p))},${r(a(I.d))})`))})`);
      case "extrusion":
        return s(`SURFACE_OF_LINEAR_EXTRUSION('',${r(A(I.curve))},${r(s(`VECTOR('',${r(a(I.d))},${rt(Se(I.d))})`))})`);
      case "nurbs": {
        const k = `(${I.poles.map((R) => `(${R.map((B) => r(i(B))).join(",")})`).join(",")})`, _ = kr(I.knotsU), P = kr(I.knotsV), F = `(${_.mults.join(",")}),(${P.mults.join(",")}),(${_.values.map(rt).join(",")}),(${P.values.map(rt).join(",")})`;
        return I.weights ? s(`(BOUNDED_SURFACE() B_SPLINE_SURFACE(${I.degreeU},${I.degreeV},${k},.UNSPECIFIED.,.F.,.F.,.F.) B_SPLINE_SURFACE_WITH_KNOTS(${F},.UNSPECIFIED.) GEOMETRIC_REPRESENTATION_ITEM() RATIONAL_B_SPLINE_SURFACE((${I.weights.map((R) => `(${R.map(rt).join(",")})`).join(",")})) REPRESENTATION_ITEM('') SURFACE())`) : s(`B_SPLINE_SURFACE_WITH_KNOTS('',${I.degreeU},${I.degreeV},${k},.UNSPECIFIED.,.F.,.F.,.F.,${F},.UNSPECIFIED.)`);
      }
    }
  }, w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), E = (I) => {
    let k = w.get(I);
    return k === void 0 && (k = s(`VERTEX_POINT('',${r(i(e.vertices[I].point))})`), w.set(I, k)), k;
  }, N = (I) => {
    let k = T.get(I);
    if (k === void 0) {
      const _ = e.edges[I];
      k = s(`EDGE_CURVE('',${r(E(_.start))},${r(E(_.end))},${r(A(_.curve))},.T.)`), T.set(I, k);
    }
    return k;
  }, C = (I) => {
    const k = I.faces.map((_) => {
      const P = S(_.surface), F = _.bounds.map((R) => {
        const B = R.edges.map((j) => s(`ORIENTED_EDGE('',*,*,${r(N(j.edge))},${Ir(j.sense)})`)), X = s(`EDGE_LOOP('',(${B.map(r).join(",")}))`);
        return s(`${R.outer ? "FACE_OUTER_BOUND" : "FACE_BOUND"}('',${r(X)},${Ir(R.orientation)})`);
      });
      return s(`ADVANCED_FACE('',(${F.map(r).join(",")}),${r(P)},${Ir(_.sameSense)})`);
    });
    return s(`CLOSED_SHELL('',(${k.map(r).join(",")}))`);
  }, D = e.bodies.map((I) => {
    const k = C(I.shell);
    if (!I.voids.length)
      return s(`MANIFOLD_SOLID_BREP(${Ar(I.name)},${r(k)})`);
    const _ = I.voids.map((P) => s(`ORIENTED_CLOSED_SHELL('',*,${r(C(P))},.F.)`));
    return s(`BREP_WITH_VOIDS(${Ar(I.name)},${r(k)},(${_.map(r).join(",")}))`);
  }), O = s(`ADVANCED_BREP_SHAPE_REPRESENTATION('iges',(${[v, ...D].map(r).join(",")}),${r(M)})`);
  return s(`SHAPE_DEFINITION_REPRESENTATION(${r(m)},${r(O)})`), [
    "ISO-10303-21;",
    "HEADER;",
    "FILE_DESCRIPTION(('CrispCAD IGES import'),'2;1');",
    `FILE_NAME(${Ar(t)},'',(''),(''),'CrispCAD IGES reader','','');`,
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
const Xn = 64, Fs = 2e4, li = 1e3, Ht = 25e4, Nr = 16, lc = 64 * 1024 * 1024, rf = {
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
}, Wm = {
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
}, af = (e) => (cu() === "de" ? Wm[e] : rf[e]) ?? $("unknown entity"), oe = (e) => $`entity ${e.type} (${af(e.type)}) at directory entry ${e.de}`, Ym = /* @__PURE__ */ new Set([100, 102, 104, 106, 110, 112, 116, 123, 126, 130, 142]), qm = /* @__PURE__ */ new Set([108, 114, 118, 120, 122, 128, 143, 144, 190, 192, 194, 196, 198]), Zm = { 1: "#000000", 2: "#ff0000", 3: "#00ff00", 4: "#0000ff", 5: "#ffff00", 6: "#ff00ff", 7: "#00ffff", 8: "#ffffff" }, xt = (e, t) => {
  const [n, o] = vt(e.curve);
  return Ge(e.curve, e.reversed ? o + (n - o) * t : n + (o - n) * t);
}, fi = (e) => ({ curve: e.curve, reversed: !e.reversed });
function cf(e, t) {
  const n = nf(e);
  return new Jm(n, t).run();
}
class Jm {
  constructor(t, n) {
    Xe(this, "file");
    Xe(this, "fileName");
    Xe(this, "unit");
    Xe(this, "used", /* @__PURE__ */ new Set());
    Xe(this, "matrices", /* @__PURE__ */ new Map());
    Xe(this, "instances", 0);
    Xe(this, "notes", []);
    this.file = t, this.fileName = n, this.unit = Bm(t.global.unitMm / t.global.modelScale);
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
      throw new Y($`The IGES file is malformed: ${oe(t)} is missing parameter ${o + 1}.`);
    }
    const i = Ho(r.text);
    if (!Number.isFinite(i) || r.string)
      throw new Y($`The IGES file is malformed: parameter ${o + 1} of ${oe(t)} is not a number.`);
    return i;
  }
  int(t, n, o, s) {
    const r = this.num(t, n, o, s);
    if (!Number.isInteger(r))
      throw new Y($`The IGES file is malformed: parameter ${o + 1} of ${oe(t)} is not an integer.`);
    return r;
  }
  count(t, n, o, s) {
    const r = this.int(t, n, o);
    if (r < 0 || r > s)
      throw new Y($`The IGES file is malformed: parameter ${o + 1} of ${oe(t)} is out of range.`);
    return r;
  }
  ref(t, n, o) {
    const s = Math.abs(this.int(t, n, o)), r = this.file.entity(s);
    if (!r)
      throw new Y($`The IGES file is malformed: ${oe(t)} points to directory entry ${s}, which does not exist.`);
    return r;
  }
  point(t, n, o) {
    return [this.num(t, n, o), this.num(t, n, o + 1), this.num(t, n, o + 2)];
  }
  unsupported(t, n) {
    throw new Y($`${oe(t)}: ${n}`, "unsupported");
  }
  // ------------------------------------------------------------ placement
  /** The entity's own transformation (its 124 chain), definition space → parent space. */
  matrix(t, n = 0) {
    if (!t.transform)
      return Sr;
    const o = this.matrices.get(t.de);
    if (o)
      return o;
    if (n > Nr)
      throw new Y($`The IGES file is malformed: the transformation matrices of ${oe(t)} are nested too deep or form a cycle.`);
    const s = this.file.entity(t.transform);
    if (!s || s.type !== 124)
      throw new Y($`The IGES file is malformed: ${oe(t)} names directory entry ${t.transform} as its transformation, which is not a transformation matrix (124).`);
    this.used.add(s.de);
    const r = this.params(s), i = Array.from({ length: 12 }, (f, u) => this.num(s, r, u)), a = { m: [i[0], i[1], i[2], i[4], i[5], i[6], i[8], i[9], i[10]], t: [i[3], i[7], i[11]] };
    if (!a.m.every(Number.isFinite) || Math.abs(a.m[0] * (a.m[4] * a.m[8] - a.m[5] * a.m[7]) - a.m[1] * (a.m[3] * a.m[8] - a.m[5] * a.m[6]) + a.m[2] * (a.m[3] * a.m[7] - a.m[4] * a.m[6])) < 1e-12)
      throw new Y($`${oe(s)} is singular, so the geometry it places cannot be read.`, "unsupported");
    const c = ys(this.matrix(s, n + 1), a);
    return this.matrices.set(t.de, c), c;
  }
  place(t, n) {
    return this.used.add(n.de), ys(t, this.matrix(n));
  }
  // ------------------------------------------------------------ curves
  /** The curve entity as segments in parent space, in the order and direction it runs. */
  curve(t, n, o = 0) {
    if (o > Nr)
      throw new Y($`The IGES file is malformed: composite curves are nested too deep or form a cycle at ${oe(t)}.`);
    const s = this.place(n, t), r = this.params(t);
    switch (t.type) {
      case 110:
        return t.form !== 0 && this.unsupported(t, $("an unbounded line cannot bound a face.")), [{ curve: { kind: "line", p: Mt(s, this.point(t, r, 0)), q: Mt(s, this.point(t, r, 3)) }, reversed: !1 }];
      case 100: {
        const i = this.num(t, r, 0), a = [this.num(t, r, 1), this.num(t, r, 2), i], c = [this.num(t, r, 3), this.num(t, r, 4), i], f = [this.num(t, r, 5), this.num(t, r, 6), i], u = ze(a, c);
        if (!(u > 0))
          throw new Y($`The IGES file is malformed: ${oe(t)} has zero radius.`);
        const l = je(ke(c, a)), h = He([0, 0, 1], l), d = ke(f, a);
        let p = Math.atan2(Ne(d, h), Ne(d, l));
        return p <= 1e-12 && (p += 2 * Math.PI), [{ curve: Vn({ kind: "circle", c: a, n: [0, 0, 1], x: l, r: u, a0: 0, a1: p }, s), reversed: !1 }];
      }
      case 104:
        return [{ curve: Vn(this.conicArc(t, r), s), reversed: !1 }];
      case 112:
        return [{ curve: Vn(this.parametricSplineCurve(t, r), s), reversed: !1 }];
      case 126:
        return [{ curve: Vn(this.bsplineCurve(t, r), s), reversed: !1 }];
      case 102: {
        const i = this.count(t, r, 0, 1e5), a = [];
        for (let c = 0; c < i; c++)
          a.push(...this.curve(this.ref(t, r, 1 + c), s, o + 1));
        return a;
      }
      case 106: {
        const i = this.int(t, r, 0), a = this.count(t, r, 1, 1e6);
        [11, 12, 13, 63].includes(t.form) || this.unsupported(t, $("copious data that is a set of points, not a polyline, cannot bound a face."));
        const c = [];
        if (i === 1) {
          const u = this.num(t, r, 2);
          for (let l = 0; l < a; l++)
            c.push([this.num(t, r, 3 + 2 * l), this.num(t, r, 4 + 2 * l), u]);
        } else if (i === 2)
          for (let u = 0; u < a; u++)
            c.push(this.point(t, r, 2 + 3 * u));
        else if (i === 3)
          for (let u = 0; u < a; u++)
            c.push(this.point(t, r, 2 + 6 * u));
        else
          throw new Y($`The IGES file is malformed: ${oe(t)} has an unknown interpretation flag.`);
        t.form === 63 && c.length > 1 && ze(c[0], c[c.length - 1]) > 0 && c.push(c[0]);
        const f = [];
        for (let u = 0; u + 1 < c.length; u++)
          ze(c[u], c[u + 1]) > 0 && f.push({ curve: { kind: "line", p: Mt(s, c[u]), q: Mt(s, c[u + 1]) }, reversed: !1 });
        return f;
      }
      case 142:
        return this.int(t, r, 3, 0) || this.unsupported(t, $("the curve on a surface has no model-space curve.")), this.curve(this.ref(t, r, 3), s, o + 1);
      default:
        return this.unsupported(t, $("this curve type is not supported."));
    }
  }
  bsplineCurve(t, n) {
    const o = this.int(t, n, 0), s = this.int(t, n, 1);
    if (o < 1 || s < 1 || s > 25 || o + 1 > Ht || s > o)
      throw new Y(o + 1 > Ht ? $`${oe(t)} has more than ${Ht} control points.` : $`The IGES file is malformed: ${oe(t)} has an invalid degree or control point count.`, o + 1 > Ht ? "unsupported" : "invalid-input");
    const r = this.int(t, n, 4, 0) === 1;
    let i = 6;
    const a = [];
    for (let d = 0; d < o + s + 2; d++)
      a.push(this.num(t, n, i++));
    const c = [];
    for (let d = 0; d <= o; d++)
      c.push(this.num(t, n, i++));
    const f = [];
    for (let d = 0; d <= o; d++)
      f.push(this.point(t, n, i)), i += 3;
    const u = this.num(t, n, i), l = this.num(t, n, i + 1);
    if (this.checkKnots(t, a), c.some((d) => !(d > 0)))
      throw new Y($`The IGES file is malformed: ${oe(t)} has a weight that is not positive.`);
    if (!(l > u) || u < a[s] - 1e-9 * Math.abs(a[s] || 1) || l > a[o + 1] + 1e-9 * Math.abs(a[o + 1] || 1))
      throw new Y($`The IGES file is malformed: ${oe(t)} has a parameter range outside its knots.`);
    const h = !r && c.some((d) => Math.abs(d - c[0]) > 1e-12 * c[0]);
    return { kind: "nurbs", degree: s, knots: a, poles: f, weights: h ? c : null, t0: Math.max(u, a[s]), t1: Math.min(l, a[o + 1]) };
  }
  /** Entity 104 (conic arc): A x² + B xy + C y² + D x + E y + F = 0 in z = ZT from (X1,Y1) to (X2,Y2),
   * converted exactly to a rational quadratic NURBS curve (clean-room IGES 5.3 analytic conic math). */
  conicArc(t, n) {
    const o = this.num(t, n, 0), s = this.num(t, n, 1), r = this.num(t, n, 2), i = this.num(t, n, 3), a = this.num(t, n, 4), c = this.num(t, n, 5), f = this.num(t, n, 6), u = this.num(t, n, 7), l = this.num(t, n, 8), h = this.num(t, n, 9), d = this.num(t, n, 10), p = s * s - 4 * o * r, m = Math.max(Math.abs(o), Math.abs(s), Math.abs(r), 1);
    if (t.form === 1 || t.form === 0 && p < -1e-12 * m * m) {
      const fe = Math.abs(s) > 1e-14 || Math.abs(o - r) > 1e-14 ? 0.5 * Math.atan2(s, o - r) : 0, z = Math.cos(fe), G = Math.sin(fe), te = o * z * z + s * z * G + r * G * G, Z = o * G * G - s * z * G + r * z * z, ie = i * z + a * G, xe = -i * G + a * z;
      if (Math.abs(te) < 1e-14 || Math.abs(Z) < 1e-14 || te * Z <= 0)
        throw new Y($`The IGES file is malformed: ${oe(t)} is a degenerate ellipse.`);
      const Ie = -ie / (2 * te), Ve = -xe / (2 * Z), Le = c - te * Ie * Ie - Z * Ve * Ve, q = -Le / te, ee = -Le / Z;
      if (!(q > 0 && ee > 0))
        throw new Y($`The IGES file is malformed: ${oe(t)} has non-positive ellipse axes.`);
      const pe = Math.sqrt(q), le = Math.sqrt(ee), $e = (Pt, Ln) => [Pt * z + Ln * G - Ie, -Pt * G + Ln * z - Ve], Re = (Pt, Ln) => {
        const ls = Pt + Ie, Co = Ln + Ve;
        return [ls * z - Co * G, ls * G + Co * z, f];
      }, [ce, Ye] = $e(u, l), [he, at] = $e(h, d), pt = Math.atan2(Ye / le, ce / pe);
      let st = Math.atan2(at / le, he / pe) - pt;
      st <= 1e-12 && (st += 2 * Math.PI);
      const qe = Math.max(1, Math.ceil(st / (Math.PI / 2))), H = st / qe, se = Math.cos(H / 2), Ce = [], En = [], _o = [0, 0, 0], cs = (Pt) => Re(pe * Math.cos(Pt), le * Math.sin(Pt));
      Ce.push(cs(pt)), En.push(1);
      for (let Pt = 0; Pt < qe; Pt++) {
        const Ln = pt + Pt * H, ls = Ln + H, Co = Ln + H / 2;
        Ce.push(Re(pe * Math.cos(Co) / se, le * Math.sin(Co) / se), cs(ls)), En.push(se, 1);
        const pr = (Pt + 1) / qe;
        _o.push(pr, pr), Pt === qe - 1 && _o.push(pr);
      }
      return { kind: "nurbs", degree: 2, knots: _o, poles: Ce, weights: En, t0: 0, t1: 1 };
    }
    const b = (fe, z) => [2 * o * fe + s * z + i, s * fe + 2 * r * z + a], g = b(u, l), x = b(h, d), y = -g[1], M = g[0], v = -x[1], A = x[0], S = y * A - M * v;
    if (Math.abs(S) < 1e-14)
      throw new Y($`The IGES file is malformed: ${oe(t)} has parallel endpoint tangents.`);
    const w = h - u, T = d - l, E = (w * A - T * v) / S, N = u + E * y, C = l + E * M, D = [u, l, f], O = [N, C, f], I = [h, d, f];
    if (t.form === 3 || t.form === 0 && Math.abs(p) <= 1e-12 * m * m)
      return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [D, O, I], weights: null, t0: 0, t1: 1 };
    const k = (u + h) / 2, _ = (l + d) / 2, P = N - k, F = C - _, R = o * P * P + s * P * F + r * F * F, B = 2 * o * k * P + s * (k * F + _ * P) + 2 * r * _ * F + i * P + a * F, X = o * k * k + s * k * _ + r * _ * _ + i * k + a * _ + c, j = B * B - 4 * R * X;
    if (!(j >= 0) || Math.abs(R) < 1e-14)
      throw new Y($`The IGES file is malformed: ${oe(t)} is a degenerate hyperbola.`);
    const V = Math.sqrt(j), J = (-B + V) / (2 * R), ne = (-B - V) / (2 * R), Q = [J, ne].find((fe) => fe > 1e-9 && fe < 1 - 1e-9);
    if (Q === void 0)
      throw new Y($`The IGES file is malformed: ${oe(t)} has endpoints on different hyperbola branches.`);
    const be = Q / (1 - Q);
    return { kind: "nurbs", degree: 2, knots: [0, 0, 0, 1, 1, 1], poles: [D, O, I], weights: [1, be, 1], t0: 0, t1: 1 };
  }
  /** Entity 112 (parametric spline curve): piecewise cubic polynomials converted exactly to degree-3 NURBS. */
  parametricSplineCurve(t, n) {
    const o = this.count(t, n, 3, 1e5);
    if (3 * o + 1 > Ht)
      throw new Y($`${oe(t)} has more than ${Ht} control points.`, "unsupported");
    const s = [];
    for (let c = 0; c <= o; c++)
      s.push(this.num(t, n, 4 + c));
    for (let c = 1; c <= o; c++)
      if (!(s[c] > s[c - 1]))
        throw new Y($`The IGES file is malformed: the breakpoints of ${oe(t)} must strictly increase.`);
    const r = [], i = [s[0], s[0], s[0], s[0]];
    let a = 5 + o;
    for (let c = 0; c < o; c++) {
      const f = s[c + 1] - s[c], u = f * f, l = u * f, h = this.num(t, n, a++), d = this.num(t, n, a++), p = this.num(t, n, a++), m = this.num(t, n, a++), b = this.num(t, n, a++), g = this.num(t, n, a++), x = this.num(t, n, a++), y = this.num(t, n, a++), M = this.num(t, n, a++), v = this.num(t, n, a++), A = this.num(t, n, a++), S = this.num(t, n, a++), w = [h, b, M], T = [h + d * f / 3, b + g * f / 3, M + v * f / 3], E = [h + 2 * d * f / 3 + p * u / 3, b + 2 * g * f / 3 + x * u / 3, M + 2 * v * f / 3 + A * u / 3], N = [h + d * f + p * u + m * l, b + g * f + x * u + y * l, M + v * f + A * u + S * l];
      c === 0 && r.push(w), r.push(T, E, N), i.push(s[c + 1], s[c + 1], s[c + 1]), c === o - 1 && i.push(s[c + 1]);
    }
    return { kind: "nurbs", degree: 3, knots: i, poles: r, weights: null, t0: s[0], t1: s[o] };
  }
  /** Entity 114 (parametric spline surface): piecewise bicubic polynomials converted exactly to degree-(3,3) NURBS. */
  parametricSplineSurface(t, n, o) {
    const s = this.count(t, n, 2, 1e4), r = this.count(t, n, 3, 1e4);
    if ((3 * s + 1) * (3 * r + 1) > Ht)
      throw new Y($`${oe(t)} has more than ${Ht} control points.`, "unsupported");
    const i = [], a = [];
    let c = 4;
    for (let y = 0; y <= s; y++)
      i.push(this.num(t, n, c++));
    for (let y = 0; y <= r; y++)
      a.push(this.num(t, n, c++));
    for (let y = 1; y <= s; y++)
      if (!(i[y] > i[y - 1]))
        throw new Y($`The IGES file is malformed: the U breakpoints of ${oe(t)} must strictly increase.`);
    for (let y = 1; y <= r; y++)
      if (!(a[y] > a[y - 1]))
        throw new Y($`The IGES file is malformed: the V breakpoints of ${oe(t)} must strictly increase.`);
    const f = [[1, 0, 0, 0], [1, 1 / 3, 0, 0], [1, 2 / 3, 1 / 3, 0], [1, 1, 1, 1]], u = Array.from({ length: 3 * s + 1 }, () => Array.from({ length: 3 * r + 1 }, () => [0, 0, 0])), l = c;
    for (let y = 0; y < s; y++) {
      const M = i[y + 1] - i[y], v = [1, M, M * M, M * M * M];
      for (let A = 0; A < r; A++) {
        const S = a[A + 1] - a[A], w = [1, S, S * S, S * S * S], T = l + (y * (r + 1) + A) * 48, E = (O) => {
          const I = T + O * 16, k = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let P = 0; P < 4; P++)
            for (let F = 0; F < 4; F++)
              k[F][P] = this.num(t, n, I + P * 4 + F) * v[F] * w[P];
          const _ = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
          for (let P = 0; P < 4; P++)
            for (let F = 0; F < 4; F++) {
              let R = 0;
              for (let B = 0; B < 4; B++)
                for (let X = 0; X < 4; X++)
                  R += f[P][B] * k[B][X] * f[F][X];
              _[P][F] = R;
            }
          return _;
        }, N = E(0), C = E(1), D = E(2);
        for (let O = 0; O < 4; O++)
          for (let I = 0; I < 4; I++)
            u[y * 3 + O][A * 3 + I] = Mt(o, [N[O][I], C[O][I], D[O][I]]);
      }
    }
    const h = [i[0], i[0], i[0], i[0]], d = [a[0], a[0], a[0], a[0]];
    for (let y = 1; y <= s; y++)
      h.push(i[y], i[y], i[y]), y === s && h.push(i[y]);
    for (let y = 1; y <= r; y++)
      d.push(a[y], a[y], a[y]), y === r && d.push(a[y]);
    const p = { kind: "nurbs", degreeU: 3, degreeV: 3, knotsU: h, knotsV: d, poles: u, weights: null }, m = i[0], b = i[s], g = a[0], x = a[r];
    return { surface: p, boundary: () => {
      const y = (M, v, A, S) => ({ curve: { kind: "nurbs", ...ws(p, M, v), t0: Math.min(A, S), t1: Math.max(A, S) }, reversed: A > S });
      return [y("v", g, m, b), y("u", b, g, x), y("v", x, b, m), y("u", m, x, g)];
    } };
  }
  checkKnots(t, n) {
    for (let o = 1; o < n.length; o++)
      if (!(n[o] >= n[o - 1]))
        throw new Y($`The IGES file is malformed: the knots of ${oe(t)} decrease.`);
  }
  /** The one curve a surface is built from; `refusal` says which one is composite. */
  single(t, n, o) {
    n.length !== 1 && this.unsupported(t, o);
    const s = n[0];
    return s.reversed ? ui(s.curve) : s.curve;
  }
  // ------------------------------------------------------------ surfaces
  /** The surface entity in parent space, and its natural boundary (when it has one). */
  surface(t, n) {
    const o = this.place(n, t), s = this.params(t);
    switch (t.type) {
      case 128: {
        const r = this.int(t, s, 0), i = this.int(t, s, 1), a = this.int(t, s, 2), c = this.int(t, s, 3);
        if (r < 1 || i < 1 || a < 1 || c < 1 || a > 25 || c > 25 || a > r || c > i)
          throw new Y($`The IGES file is malformed: ${oe(t)} has an invalid degree or control point count.`);
        if ((r + 1) * (i + 1) > Ht)
          throw new Y($`${oe(t)} has more than ${Ht} control points.`, "unsupported");
        const f = this.int(t, s, 6, 0) === 1;
        let u = 9;
        const l = [], h = [];
        for (let T = 0; T < r + a + 2; T++)
          l.push(this.num(t, s, u++));
        for (let T = 0; T < i + c + 2; T++)
          h.push(this.num(t, s, u++));
        this.checkKnots(t, l), this.checkKnots(t, h);
        const d = Array.from({ length: r + 1 }, () => []), p = Array.from({ length: r + 1 }, () => []);
        for (let T = 0; T <= i; T++)
          for (let E = 0; E <= r; E++)
            d[E][T] = this.num(t, s, u++);
        for (let T = 0; T <= i; T++)
          for (let E = 0; E <= r; E++)
            p[E][T] = Mt(o, this.point(t, s, u)), u += 3;
        if (d.flat().some((T) => !(T > 0)))
          throw new Y($`The IGES file is malformed: ${oe(t)} has a weight that is not positive.`);
        const m = this.num(t, s, u, l[a]), b = this.num(t, s, u + 1, l[r + 1]), g = this.num(t, s, u + 2, h[c]), x = this.num(t, s, u + 3, h[i + 1]), y = !f && d.flat().some((T) => Math.abs(T - d[0][0]) > 1e-12 * d[0][0]), M = { kind: "nurbs", degreeU: a, degreeV: c, knotsU: l, knotsV: h, poles: p, weights: y ? d : null }, v = Math.max(m, l[a]), A = Math.min(b, l[r + 1]), S = Math.max(g, h[c]), w = Math.min(x, h[i + 1]);
        if (!(A > v && w > S))
          throw new Y($`The IGES file is malformed: ${oe(t)} has an empty parameter range.`);
        return { surface: M, boundary: () => {
          const T = (E, N, C, D) => ({ curve: { kind: "nurbs", ...ws(M, E, N), t0: Math.min(C, D), t1: Math.max(C, D) }, reversed: C > D });
          return [T("v", S, v, A), T("u", A, S, w), T("v", w, A, v), T("u", v, w, S)];
        } };
      }
      case 108: {
        const r = [this.num(t, s, 0), this.num(t, s, 1), this.num(t, s, 2)], i = this.num(t, s, 3), a = Se(r);
        if (!(a > 0))
          throw new Y($`The IGES file is malformed: ${oe(t)} has no normal.`);
        const c = je(r), f = Ee(c, i / a), u = Ko(c), l = He(c, u), h = lf(Mt(o, f), Fn(o, u), Fn(o, l)), d = t.form === 1 ? () => (this.int(t, s, 4, 0) || this.unsupported(t, $("the bounded plane has no boundary curve.")), this.curve(this.ref(t, s, 4), o)) : null;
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
        const r = this.single(t, this.curve(this.ref(t, s, 0), o), $("its directrix is a composite curve; only a single line, arc or B-spline curve is supported there.")), [i] = vt(r), a = Ge(r, i), c = Mt(o, this.point(t, s, 1)), f = ke(c, a);
        if (!(Se(f) > 0))
          throw new Y($`The IGES file is malformed: ${oe(t)} has a zero-length generatrix.`);
        return { surface: r0(r, f), boundary: () => {
          const u = Vn(r, { m: Sr.m, t: f }), [l, h] = vt(r), d = Ge(r, l), p = Ge(r, h);
          return [{ curve: r, reversed: !1 }, { curve: { kind: "line", p, q: Pe(p, f) }, reversed: !1 }, { curve: u, reversed: !0 }, { curve: { kind: "line", p: d, q: Pe(d, f) }, reversed: !0 }];
        } };
      }
      default:
        return this.unsupported(t, $("this surface type is not supported."));
    }
  }
  /** 190–198: the analytic surfaces a B-rep face may lie on (unbounded). */
  analytic(t, n, o) {
    const s = (c) => {
      const f = this.ref(t, n, c);
      if (f.type !== 116)
        throw new Y($`The IGES file is malformed: ${oe(t)} needs a point (116) as parameter ${c + 1}.`);
      return Mt(this.place(o, f), this.point(f, this.params(f), 0));
    }, r = (c) => {
      const f = this.ref(t, n, c);
      if (f.type !== 123)
        throw new Y($`The IGES file is malformed: ${oe(t)} needs a direction (123) as parameter ${c + 1}.`);
      const u = je(Fn(this.place(o, f), this.point(f, this.params(f), 0)));
      if (!(Se(u) > 0))
        throw new Y($`The IGES file is malformed: ${oe(t)} has a zero direction.`);
      return u;
    }, i = (c, f) => {
      if (!(t.form === 1 && this.int(t, n, f, 0) !== 0))
        return Ko(c);
      const l = r(f);
      return je(ke(l, Ee(c, Ne(l, c))));
    }, a = o0(o);
    switch (t.type) {
      case 190: {
        const c = s(0), f = r(1), u = i(f, 2);
        return { kind: "plane", o: c, n: f, x: u };
      }
      case 192: {
        const c = s(0), f = r(1), u = this.num(t, n, 2) * a;
        return { kind: "cylinder", o: c, z: f, x: i(f, 3), r: u };
      }
      case 194: {
        const c = s(0), f = r(1), u = this.num(t, n, 2) * a, l = this.num(t, n, 3) * Math.PI / 180;
        if (!(l > 0 && l < Math.PI / 2))
          throw new Y($`The IGES file is malformed: ${oe(t)} has a semi-angle outside 0°–90°.`);
        return { kind: "cone", o: c, z: f, x: i(f, 4), r: u, semiAngle: l };
      }
      case 196: {
        const c = s(0), f = this.num(t, n, 1) * a, u = t.form === 1 ? r(2) : je(Fn(o, [0, 0, 1]));
        return { kind: "sphere", o: c, z: u, x: t.form === 1 ? i(u, 3) : Ko(u), r: f };
      }
      default: {
        const c = s(0), f = r(1), u = this.num(t, n, 2) * a, l = this.num(t, n, 3) * a;
        return { kind: "torus", o: c, z: f, x: i(f, 4), major: u, minor: l };
      }
    }
  }
  ruled(t, n, o) {
    let s = this.single(t, this.curve(this.ref(t, n, 0), o), $("its first curve is a composite curve; only a single line, arc or B-spline curve is supported there.")), r = this.single(t, this.curve(this.ref(t, n, 1), o), $("its second curve is a composite curve; only a single line, arc or B-spline curve is supported there."));
    this.int(t, n, 2, 0) === 1 && (r = ui(r));
    const i = this.int(t, n, 3, 0);
    let a, c;
    if (s.kind === "line" && r.kind === "line")
      a = ac(s), c = ac(r);
    else if (s.kind === "circle" && r.kind === "circle" && Math.abs(s.a1 - s.a0 - (r.a1 - r.a0)) < 1e-9)
      a = Qs(s), c = Qs(r);
    else if (s.kind === "nurbs" && r.kind === "nurbs")
      a = hc(s), c = hc(r), (a.degree !== c.degree || a.knots.length !== c.knots.length || a.knots.some((l, h) => Math.abs(l - c.knots[h]) > 1e-9)) && this.unsupported(t, $("its two B-spline curves have different degrees or knots; only compatible curves can be ruled exactly.")), i !== 1 && this.notes.push($`${oe(t)}: ruled by equal parameter (the file asks for equal arc length).`);
    else
      return this.unsupported(t, $("it rules curves of different kinds (or arcs of different sweep); only two lines, two arcs of equal sweep or two compatible B-spline curves can be ruled exactly."));
    const f = a.weights || c.weights ? a.poles.map((l, h) => [a.weights?.[h] ?? 1, c.weights?.[h] ?? 1]) : null;
    return { surface: { kind: "nurbs", degreeU: a.degree, degreeV: 1, knotsU: [...a.knots], knotsV: [0, 0, 1, 1], poles: a.poles.map((l, h) => [l, c.poles[h]]), weights: f }, boundary: () => {
      const [, l] = vt(s), [h] = vt(s), [d, p] = vt(r), m = [{ curve: s, reversed: !1 }], b = { curve: { kind: "line", p: Ge(s, l), q: Ge(r, p) }, reversed: !1 }, g = { curve: { kind: "line", p: Ge(s, h), q: Ge(r, d) }, reversed: !0 };
      return m.push(b, { curve: r, reversed: !0 }, g), m;
    } };
  }
  revolution(t, n, o) {
    const s = this.ref(t, n, 0);
    if (s.type !== 110)
      throw new Y($`The IGES file is malformed: the axis of ${oe(t)} is not a line (110).`);
    const r = this.single(t, this.curve(s, o), $("its axis is a composite curve; only a single line is supported there."));
    if (r.kind !== "line")
      throw new Y($`The IGES file is malformed: the axis of ${oe(t)} is not a line (110).`);
    const i = this.single(t, this.curve(this.ref(t, n, 1), o), $("its generatrix is a composite curve; only a single line, arc or B-spline curve is supported there.")), a = this.num(t, n, 2, 0), c = this.num(t, n, 3, 2 * Math.PI);
    if (!(c > a) || c - a > 2 * Math.PI + 1e-9)
      throw new Y($`The IGES file is malformed: ${oe(t)} has invalid start and end angles.`);
    const f = r.p, u = je(ke(r.q, r.p));
    if (!(Se(ke(r.q, r.p)) > 0))
      throw new Y($`The IGES file is malformed: the axis of ${oe(t)} has zero length.`);
    return { surface: s0(f, u, i), boundary: () => {
      const [h, d] = vt(i), p = Ge(i, h), m = Ge(i, d), b = (v) => Vn(i, n0(f, u, v)), g = (v) => {
        const A = Pe(f, Ee(u, Ne(ke(v, f), u))), S = ze(v, A);
        if (S <= 1e-9 * Math.max(1, Se(v)))
          return null;
        const w = je(ke(v, A));
        return { kind: "circle", c: A, n: u, x: w, r: S, a0: a, a1: c };
      }, x = [], y = g(p), M = g(m);
      return y && x.push({ curve: y, reversed: !1 }), x.push({ curve: b(c), reversed: !1 }), M && x.push({ curve: M, reversed: !0 }), x.push({ curve: b(a), reversed: !0 }), x;
    } };
  }
  // ------------------------------------------------------------ faces
  /** A trimmed (144), bounded (143) or untrimmed surface as one face. */
  face(t, n) {
    const o = this.place(n, t), s = this.params(t);
    if (t.type === 144) {
      const a = this.ref(t, s, 0), { surface: c, boundary: f } = this.surface(a, o), u = this.int(t, s, 1, 0), l = this.count(t, s, 2, 1e5), h = [];
      u === 0 ? (f || this.unsupported(t, $("its surface is unbounded and the trimmed surface gives no outer boundary.")), h.push({ segs: f(), outer: !0 })) : h.push({ segs: this.boundaryCurve(this.ref(t, s, 3), o, c), outer: !0 });
      for (let d = 0; d < l; d++)
        h.push({ segs: this.boundaryCurve(this.ref(t, s, 4 + d), o, c), outer: !1 });
      return { surface: c, loops: h, source: t, color: t.color };
    }
    if (t.type === 143) {
      const a = this.ref(t, s, 1), { surface: c } = this.surface(a, o), f = this.count(t, s, 2, 1e5), u = [];
      for (let l = 0; l < f; l++) {
        const h = this.ref(t, s, 3 + l);
        if (h.type !== 141)
          throw new Y($`The IGES file is malformed: ${oe(t)} names a boundary that is not a boundary entity (141).`);
        const d = this.place(o, h), p = this.params(h), m = this.count(h, p, 3, 1e5), b = [];
        let g = 4;
        for (let x = 0; x < m; x++) {
          const y = this.ref(h, p, g), M = this.int(h, p, g + 1, 1), v = this.count(h, p, g + 2, 1e3), A = this.curve(y, d);
          b.push(...M === 2 ? A.reverse().map(fi) : A);
          for (let S = 0; S < v; S++)
            this.used.add(Math.abs(this.int(h, p, g + 3 + S)));
          g += 3 + v;
        }
        u.push({ segs: b, outer: l === 0 });
      }
      return u.length || this.unsupported(t, $("the bounded surface has no boundary.")), { surface: c, loops: u, source: t, color: t.color };
    }
    const { surface: r, boundary: i } = this.surface(t, n);
    return i || this.unsupported(t, $("an unbounded surface cannot be a face on its own.")), { surface: r, loops: [{ segs: i(), outer: !0 }], source: t, color: t.color };
  }
  /** A 142 curve on a surface (or a plain curve) bounding a trimmed surface. */
  boundaryCurve(t, n, o) {
    if (t.type !== 142)
      return this.curve(t, n);
    const s = this.place(n, t), r = this.params(t);
    return this.int(t, r, 3, 0) ? this.curve(this.ref(t, r, 3), s) : ((!this.int(t, r, 2, 0) || o.kind !== "nurbs") && this.unsupported(t, $("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only.")), this.curve(this.ref(t, r, 2), Sr).map((f) => {
      const [u, l] = vt(f.curve), h = xt(f, 0), d = xt(f, 1);
      (f.curve.kind !== "line" && !(f.curve.kind === "nurbs" && f.curve.degree === 1 && f.curve.poles.length === 2) || u === l) && this.unsupported(t, $("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
      const p = 1e-9 * Math.max(1, Math.abs(h[0]) + Math.abs(h[1]));
      let m;
      return Math.abs(h[0] - d[0]) <= p ? (m = { kind: "nurbs", ...ws(o, "u", h[0]), t0: Math.min(h[1], d[1]), t1: Math.max(h[1], d[1]) }, { curve: m, reversed: h[1] > d[1] }) : Math.abs(h[1] - d[1]) <= p ? (m = { kind: "nurbs", ...ws(o, "v", h[1]), t0: Math.min(h[0], d[0]), t1: Math.max(h[0], d[0]) }, { curve: m, reversed: h[0] > d[0] }) : this.unsupported(t, $("the trimming curve has only a parameter-space form, which is supported for straight iso-parameter lines on B-spline surfaces only."));
    }));
  }
  /** The faces of a shell (514), with the file's orientation flags. */
  shellFaces(t, n, o) {
    if (t.type !== 514)
      throw new Y($`The IGES file is malformed: ${oe(t)} is not a shell (514).`);
    const s = this.place(n, t), r = this.params(t), i = this.count(t, r, 0, Fs), a = [];
    for (let c = 0; c < i; c++) {
      const f = this.ref(t, r, 1 + 2 * c), u = this.int(t, r, 2 + 2 * c, 1) !== 0;
      if (f.type !== 510)
        throw new Y($`The IGES file is malformed: ${oe(t)} names a face that is not a face (510).`);
      a.push(this.brepFace(f, s, u === o));
    }
    return a;
  }
  brepFace(t, n, o) {
    const s = this.place(n, t), r = this.params(t), i = this.ref(t, r, 0), { surface: a } = this.surface(i, s), c = this.count(t, r, 1, 1e5), f = this.int(t, r, 2, 1) !== 0, u = [];
    for (let l = 0; l < c; l++) {
      const h = this.ref(t, r, 3 + l);
      if (h.type !== 508)
        throw new Y($`The IGES file is malformed: ${oe(t)} names a loop that is not a loop (508).`);
      u.push({ segs: this.brepLoop(h, s), outer: f && l === 0 });
    }
    return { surface: a, loops: u, source: t, color: t.color, ...[128, 108, 190].includes(i.type) ? { outward: o } : {} };
  }
  brepLoop(t, n) {
    const o = this.place(n, t), s = this.params(t), r = this.count(t, s, 0, 1e5), i = [];
    let a = 1;
    for (let c = 0; c < r; c++) {
      const f = this.int(t, s, a), u = this.ref(t, s, a + 1), l = this.int(t, s, a + 2), h = this.int(t, s, a + 3, 1) !== 0, d = this.count(t, s, a + 4, 1e3);
      for (let y = 0; y < d; y++)
        this.used.add(Math.abs(this.int(t, s, a + 6 + 2 * y, 0)));
      if (a += 5 + 2 * d, f === 1) {
        this.used.add(u.de);
        continue;
      }
      if (u.type !== 504)
        throw new Y($`The IGES file is malformed: ${oe(t)} names an edge list that is not an edge list (504).`);
      const p = this.place(o, u), m = this.params(u), b = this.count(u, m, 0, 1e6);
      if (l < 1 || l > b)
        throw new Y($`The IGES file is malformed: ${oe(t)} names edge ${l} of a list of ${b}.`);
      const g = 1 + 5 * (l - 1), x = this.curve(this.ref(u, m, g), p);
      for (const y of [g + 1, g + 3])
        this.used.add(Math.abs(this.int(u, m, y, 0)));
      i.push(...h ? x : x.reverse().map(fi));
    }
    return i;
  }
  // ------------------------------------------------------------ the file
  run() {
    const t = this.file, n = t.global, o = this.roots(), s = [], r = [], i = /* @__PURE__ */ new Map(), a = (w, T) => {
      const E = `${w.type}|${T}`, N = i.get(E) ?? { type: w.type, reason: T, des: [] };
      N.des.push(w.de), i.set(E, N);
    }, c = (w, T, E, N) => {
      if (w.type === 186) {
        const C = this.place(T, w), D = this.params(w), O = this.int(w, D, 1, 1) !== 0, I = this.count(w, D, 2, 1e3), k = this.shellFaces(this.ref(w, D, 0), C, O), _ = [];
        for (let P = 0; P < I; P++)
          _.push(this.shellFaces(this.ref(w, D, 3 + 2 * P), C, this.int(w, D, 4 + 2 * P, 1) !== 0 === O));
        s.push({ faces: k, voids: _, source: w, name: dc(w), color: w.color, ...N ? { subfig: { key: N, affine: C } } : {} });
      } else if (w.type === 514) {
        if (w.form !== 1) {
          a(w, $("an open shell, not a solid"));
          return;
        }
        s.push({ faces: this.shellFaces(w, T, !0), voids: [], source: w, name: dc(w), color: w.color, ...N ? { subfig: { key: N, affine: T } } : {} });
      } else if (w.type === 408) {
        if (++this.instances > li)
          throw new Y($`The IGES file places more than ${li} subfigure instances.`, "unsupported");
        if (E > Nr)
          throw new Y($`The IGES file is malformed: subfigures are nested too deep or form a cycle at ${oe(w)}.`);
        const C = this.params(w), D = this.ref(w, C, 0);
        if (D.type !== 308)
          throw new Y($`The IGES file is malformed: ${oe(w)} does not name a subfigure definition (308).`);
        const O = [this.num(w, C, 1, 0), this.num(w, C, 2, 0), this.num(w, C, 3, 0)], I = this.num(w, C, 4, 1);
        if (!(I > 0))
          throw new Y($`The IGES file is malformed: ${oe(w)} has a scale that is not positive.`);
        const k = ys(this.place(T, w), { m: [I, 0, 0, 0, I, 0, 0, 0, I], t: O }), _ = this.place(k, D), P = this.params(D), F = this.count(D, P, 2, 1e6);
        for (let R = 0; R < F; R++)
          c(this.ref(D, P, 3 + R), _, E + 1, N ? `${N}/${D.de}:${R}` : `${D.de}:${R}`);
      } else if (w.type === 308)
        a(w, $("a subfigure definition without an instance"));
      else if (qm.has(w.type)) {
        if (w.type === 108 && w.form !== 1 || w.type >= 190) {
          a(w, $("an unbounded surface"));
          return;
        }
        r.push(this.face(w, T));
      } else Ym.has(w.type) ? a(w, $("wireframe geometry (curves and points are not imported)")) : w.type === 124 || w.type === 314 || w.type === 406 || w.type === 402 || w.type === 0 ? a(w, $("not geometry")) : w.type >= 200 ? a(w, $("annotation or structure, not geometry")) : a(w, $("not supported by this reader"));
    };
    for (const w of o) {
      if (w.blank === 1 && w.type !== 408) {
        a(w, $("hidden (blanked)"));
        continue;
      }
      if (w.use === 6 || w.use === 5) {
        a(w, $("construction or parameter-space geometry"));
        continue;
      }
      c(w, this.unit, 0);
    }
    const f = [], u = n.unitsFlag === 3 ? n.unitsName : { 1: "inch", 2: "mm", 4: "foot", 5: "mile", 6: "metre", 7: "km", 8: "mil", 9: "micron", 10: "cm", 11: "microinch" }[n.unitsFlag], l = n.unitMm / n.modelScale;
    f.push($`IGES file from ${(n.system || n.preprocessor || "an unnamed system").trim()}: ${t.entities.length} entities, units ${u}${l !== 1 ? $` (× ${Wo(l)} to millimetres${n.modelScale !== 1 ? $`, model scale ${Wo(n.modelScale)}` : ""})` : ""}.`);
    const h = this.tolerance([...s.flatMap((w) => [...w.faces, ...w.voids.flat()]), ...r]), d = { vertices: [], edges: [], bodies: [] }, p = [], m = this.fileName.replace(/\.(igs|iges)$/i, "") || "IGES body";
    let b = 0;
    const g = (w, T, E, N) => {
      if (b += T.faces.length + E.reduce((C, D) => C + D.faces.length, 0), b > Fs)
        throw new Y($`The IGES file's solids have more than ${Fs} faces.`, "unsupported");
      if (p.length >= Xn)
        throw new Y($`The IGES file holds more than ${Xn} solids; at most ${Xn} can be imported at once.`, "unsupported");
      d.bodies.push({ name: w, shell: T, voids: E }), p.push({ name: w, color: N, faces: T.faces.length });
    }, x = (w, T) => {
      const E = Os(w), N = Os(T);
      if (E === null || N === null || Math.abs(E - N) > 1e-7 * Math.max(E, 1) || Tr(w) * Tr(T) <= 0)
        return null;
      const C = 1 / (E * E), D = w.m, O = [D[0] * C, D[3] * C, D[6] * C, D[1] * C, D[4] * C, D[7] * C, D[2] * C, D[5] * C, D[8] * C], I = [-(O[0] * w.t[0] + O[1] * w.t[1] + O[2] * w.t[2]), -(O[3] * w.t[0] + O[4] * w.t[1] + O[5] * w.t[2]), -(O[6] * w.t[0] + O[7] * w.t[1] + O[8] * w.t[2])], k = ys(T, { m: O, t: I }), _ = Os(k);
      return _ !== null && Math.abs(_ - 1) <= 1e-6 && Tr(k) > 0 ? k : null;
    }, y = /* @__PURE__ */ new Map(), M = [];
    for (const w of s) {
      const T = w.subfig ? y.get(w.subfig.key) : void 0, E = T && w.subfig ? x(T.affine, w.subfig.affine) : null;
      if (T && E) {
        if (p.length >= Xn)
          throw new Y($`The IGES file holds more than ${Xn} solids; at most ${Xn} can be imported at once.`, "unsupported");
        p.push({ name: w.name, color: this.color(w.color), faces: w.faces.length, copyOf: { source: T.bodyIndex, affine: E } });
        continue;
      }
      const N = p.length, C = new fc(h, d), D = C.shell(w.faces, "solid", oe(w.source)), O = w.voids.map((I) => C.shell(I, "solid", oe(w.source)));
      g(w.name, D, O, this.color(w.color)), w.subfig && !y.has(w.subfig.key) && y.set(w.subfig.key, { bodyIndex: N, affine: w.subfig.affine }), M.push($`${w.faces.length} faces from ${oe(w.source)}`);
    }
    if (r.length) {
      const w = new fc(h, d), T = w.groups(r), E = T.filter((N) => !N.closed);
      if (E.length) {
        const N = E.flatMap((D) => D.faces), C = N.slice(0, 6).map((D) => oe(D.source)).join("; ");
        throw new Y($`${N.length} of the file's ${r.length} surfaces do not close into a solid (${E.reduce((D, O) => D + O.openEdges, 0)} open edges; ${C}${N.length > 6 ? " …" : ""}). The exact kernel imports closed solids only, so nothing was imported.`, "unsupported");
      }
      for (const N of T) {
        const C = w.shell(N.faces, "pool", oe(N.faces[0].source)), D = new Set(N.faces.map((O) => O.color));
        g("", C, [], D.size === 1 ? this.color(N.faces[0].color) : null), M.push($`${N.faces.length} surfaces stitched into a closed shell (${[...new Set(N.faces.map((O) => O.source.type))].sort().map((O) => `${O}`).join(", ")})`);
      }
    }
    if (!d.bodies.length) {
      const w = [...i.values()].map((T) => `${T.des.length} × ${T.type}`).join(", ");
      throw new Y($`The IGES file holds no solid and no surfaces that close into one${w ? $` (it holds ${w})` : ""}, so nothing was imported.`, "unsupported");
    }
    const v = p.map((w, T) => w.name || (p.length > 1 ? `${m} ${T + 1}` : m));
    p.forEach((w, T) => {
      w.name = v[T];
    });
    let A = 0;
    d.bodies = p.flatMap((w, T) => w.copyOf ? [] : [{ ...d.bodies[A++], name: v[T] }]), f.push($`Closed solids: ${p.length} (${M.join("; ")}).`);
    for (const w of i.values()) {
      const T = w.des.slice(0, 8).join(", ") + (w.des.length > 8 ? " …" : "");
      f.push($`Not imported: ${w.des.length} × entity ${w.type} (${af(w.type)}), ${w.reason}: directory entries ${T}.`);
    }
    f.push(...this.notes);
    const S = Km(d, this.fileName);
    if (S.length > lc)
      throw new Y($`The IGES file's solids are larger than ${lc / 1048576} MiB as STEP.`, "unsupported");
    return { step: S, bodies: p, report: f };
  }
  /** Independent entities not referenced by another entity's structure. */
  roots() {
    const t = /* @__PURE__ */ new Set(), n = (s, r) => {
      const i = this.params(s);
      for (const a of r) {
        const c = Ho(i[a]?.text ?? "");
        Number.isInteger(c) && c && t.add(Math.abs(c));
      }
    }, o = (s, r, i = 1) => Array.from({ length: Math.max(0, r) }, (a, c) => s + c * i);
    for (const s of this.file.entities) {
      const r = (i) => {
        const a = Ho(this.params(s)[i]?.text ?? "");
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
      return Zm[t] ?? null;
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
          for (const f of [xt(c, 0), xt(c, 0.5)])
            for (let u = 0; u < 3; u++)
              n[u] = Math.min(n[u], f[u]), o[u] = Math.max(o[u], f[u]);
    const s = Number.isFinite(n[0]) ? ze(n, o) : 1, r = this.file.global.resolution * this.file.global.unitMm / this.file.global.modelScale;
    return Math.min(Math.max(r, 1e-6 * s, 1e-9), 1e-3 * s || 1e-3);
  }
}
class fc {
  constructor(t, n) {
    Xe(this, "tol");
    Xe(this, "model");
    Xe(this, "grid", /* @__PURE__ */ new Map());
    Xe(this, "edgeIndex", /* @__PURE__ */ new Map());
    this.tol = t, this.model = n;
  }
  vertex(t) {
    const n = this.tol * 4, o = (l, h, d) => `${l},${h},${d}`, s = Math.floor(t[0] / n), r = Math.floor(t[1] / n), i = Math.floor(t[2] / n);
    let a = -1, c = 1 / 0;
    for (let l = -1; l <= 1; l++)
      for (let h = -1; h <= 1; h++)
        for (let d = -1; d <= 1; d++)
          for (const p of this.grid.get(o(s + l, r + h, i + d)) ?? []) {
            const m = ze(this.model.vertices[p].point, t);
            m <= this.tol && m < c && (a = p, c = m);
          }
    if (a >= 0)
      return a;
    const f = this.model.vertices.length;
    this.model.vertices.push({ point: t });
    const u = o(s, r, i);
    return (this.grid.get(u) ?? this.grid.set(u, []).get(u)).push(f), f;
  }
  /** Loops chained head to tail, without degenerate pieces; each piece with its end vertices. */
  chain(t, n) {
    return t.loops.map((o) => {
      let s = o.segs.map((i) => ({ seg: i, from: this.vertex(xt(i, 0)), to: this.vertex(xt(i, 1)) }));
      if (s = s.filter((i) => !(i.from === i.to && ze(xt(i.seg, 0.5), this.model.vertices[i.from].point) <= this.tol && ze(xt(i.seg, 0.25), this.model.vertices[i.from].point) <= this.tol)), !s.length)
        throw new Y($`${n}: a face boundary has no length.`, "unsupported");
      const r = (i) => ({ seg: fi(i.seg), from: i.to, to: i.from });
      s.length > 1 && s[0].to !== s[1].from && s[0].to !== s[1].to && (s[0].from === s[1].from || s[0].from === s[1].to) && (s[0] = r(s[0]));
      for (let i = 1; i < s.length; i++) {
        if (s[i].from === s[i - 1].to)
          continue;
        if (s[i].to === s[i - 1].to) {
          s[i] = r(s[i]);
          continue;
        }
        const a = Math.min(ze(this.model.vertices[s[i].from].point, this.model.vertices[s[i - 1].to].point), ze(this.model.vertices[s[i].to].point, this.model.vertices[s[i - 1].to].point));
        throw new Y($`${n}: a face boundary is not connected (a gap of ${Wo(a)} mm).`, "unsupported");
      }
      if (s[s.length - 1].to !== s[0].from) {
        const i = ze(this.model.vertices[s[s.length - 1].to].point, this.model.vertices[s[0].from].point);
        throw new Y($`${n}: a face boundary does not close (a gap of ${Wo(i)} mm).`, "unsupported");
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
    const n = Math.max(10 * this.tol, 1e-9), o = (s, r) => Rs(r.seg.curve, xt(s.seg, 0.5)) <= n && Rs(s.seg.curve, xt(r.seg, 0.5)) <= n;
    for (let s = 0; s < 8; s++) {
      const r = [];
      for (const l of t)
        for (const h of l)
          for (const d of h)
            r.push({ piece: d, loop: h });
      const i = /* @__PURE__ */ new Map(), a = (l) => l.from < l.to ? `${l.from}-${l.to}` : `${l.to}-${l.from}`;
      for (const { piece: l } of r)
        (i.get(a(l)) ?? i.set(a(l), []).get(a(l))).push(l);
      const c = r.filter(({ piece: l }) => !(i.get(a(l)) ?? []).some((h) => h !== l && o(l, h)));
      if (!c.length)
        return;
      const f = [...new Set(c.flatMap(({ piece: l }) => [l.from, l.to]))];
      if (c.length * f.length > 2e6)
        return;
      let u = !1;
      for (const { piece: l, loop: h } of c) {
        const d = l.seg.curve, [p, m] = vt(d);
        for (const b of f) {
          if (b === l.from || b === l.to)
            continue;
          const g = this.model.vertices[b].point, x = Ds(d, g);
          if (ze(Ge(d, x), g) > this.tol || ze(Ge(d, p), g) <= this.tol || ze(Ge(d, m), g) <= this.tol)
            continue;
          const y = { curve: uc(d, p, x), reversed: l.seg.reversed }, M = { curve: uc(d, x, m), reversed: l.seg.reversed }, v = l.seg.reversed ? [{ seg: M, from: l.from, to: b }, { seg: y, from: b, to: l.to }] : [{ seg: y, from: l.from, to: b }, { seg: M, from: b, to: l.to }];
          h.splice(h.indexOf(l), 1, ...v), u = !0;
          break;
        }
      }
      if (!u)
        return;
    }
  }
  /** The model edge a piece runs along (made on first use), and whether it runs the edge's way. */
  edge(t) {
    const n = t.from < t.to ? `${t.from}-${t.to}` : `${t.to}-${t.from}`, o = xt(t.seg, 0.5), s = Math.max(10 * this.tol, 1e-9);
    for (const a of this.edgeIndex.get(n) ?? []) {
      const c = this.model.edges[a];
      if (Rs(c.curve, o) > s || t0(t.seg, Ge(c.curve, e0(c.curve))) > s)
        continue;
      if (c.start !== c.end)
        return { edge: a, sense: t.from === c.start };
      const f = Ds(c.curve, xt(t.seg, 0.25)), u = Ds(c.curve, xt(t.seg, 0.75));
      return { edge: a, sense: f < u };
    }
    const r = t.seg.reversed ? ui(t.seg.curve) : t.seg.curve, i = this.model.edges.length;
    return this.model.edges.push({ curve: r, start: t.from, end: t.to }), (this.edgeIndex.get(n) ?? this.edgeIndex.set(n, []).get(n)).push(i), { edge: i, sense: !0 };
  }
  /** Faces grouped by shared edges, each group closed or not. */
  groups(t) {
    const n = t.map((a) => this.chain(a, oe(a.source)));
    this.splitTJunctions(n);
    const o = t.map((a, c) => c), s = (a) => o[a] === a ? a : o[a] = s(o[a]), r = /* @__PURE__ */ new Map();
    n.forEach((a, c) => {
      for (const f of a)
        for (const u of f) {
          const { edge: l } = this.edge(u);
          (r.get(l) ?? r.set(l, []).get(l)).push(c);
        }
    });
    for (const a of r.values())
      for (const c of a)
        o[s(c)] = s(a[0]);
    const i = /* @__PURE__ */ new Map();
    t.forEach((a, c) => {
      const f = s(c);
      (i.get(f) ?? i.set(f, { faces: [], closed: !0, openEdges: 0 }).get(f)).faces.push(a);
    });
    for (const [a, c] of r)
      if (c.length !== 2) {
        const f = i.get(s(c[0]));
        f.closed = !1, f.openEdges++;
      }
    return [...i.values()];
  }
  /** One closed shell: faces with their loops oriented on their surfaces and against each other. */
  shell(t, n, o) {
    const s = t.map((p) => this.chain(p, oe(p.source)));
    this.splitTJunctions(s);
    const r = /* @__PURE__ */ new Map(), i = s.map((p, m) => p.map((b, g) => ({
      edges: b.map((x, y) => {
        const M = this.edge(x);
        return (r.get(M.edge) ?? r.set(M.edge, []).get(M.edge)).push({ face: m, loop: g, index: y, sense: M.sense }), M;
      }),
      orientation: !0,
      outer: t[m].loops[g].outer
    })));
    let a = 0;
    for (const p of r.values())
      p.length !== 2 && a++;
    if (a)
      throw new Y($`${o}: the shell is not closed (${a} edges are not shared by exactly two faces), so it is not a solid.`, "unsupported");
    const c = t.map(() => !0);
    t.forEach((p, m) => {
      const b = s[m].map((y) => {
        const M = [];
        for (const A of y) {
          const S = of(A.seg.curve);
          for (let w = 0; w < S - 1; w++)
            M.push(xt(A.seg, w / (S - 1)));
        }
        const v = Hm(p.surface, M, this.tol);
        if (v.gap > Math.max(100 * this.tol, 1e-6))
          throw new Y($`${oe(p.source)}: its boundary lies up to ${Wo(v.gap)} mm off its surface.`, "unsupported");
        return v;
      }), g = b.filter((y) => y.kind === "wrap"), x = g.length ? g.reduce((y, M) => y + M.across, 0) / g.length : 0;
      b.forEach((y, M) => {
        const v = i[m][M];
        if (y.kind === "closed")
          Math.abs(y.area) > 0 && (v.orientation = y.area > 0 === (v.outer || b.length === 1));
        else if (g.length > 1) {
          const A = y.across < x, S = y.along === "u" ? A ? 1 : -1 : A ? -1 : 1;
          v.orientation = y.advance === S;
        } else if (n === "solid")
          p.outward === !1 && (c[m] = !1);
        else {
          const A = hr(p.surface), S = Qm(p.surface, y.along, A), w = y.along === "u" ? S : -S;
          v.orientation = y.advance === w;
        }
      });
    });
    const f = t.map(() => 0), u = t.map(() => !1), l = t.map(() => []), h = (p) => p.sense === i[p.face][p.loop].orientation;
    for (const [, p] of r) {
      const [m, b] = p;
      if (m.face === b.face)
        continue;
      const g = h(m) === h(b);
      l[m.face].push({ face: b.face, same: g }), l[b.face].push({ face: m.face, same: g });
    }
    for (let p = 0; p < t.length; p++) {
      if (u[p])
        continue;
      u[p] = !0;
      const m = [p];
      for (; m.length; ) {
        const b = m.pop();
        for (const { face: g, same: x } of l[b]) {
          const y = f[b] ^ (x ? 1 : 0);
          if (!u[g])
            u[g] = !0, f[g] = y, m.push(g);
          else if (f[g] !== y)
            throw new Y($`${o}: its faces cannot be oriented consistently (the shell is not orientable or its faces are joined wrongly).`, "unsupported");
        }
      }
    }
    if (n === "solid") {
      let p = 0, m = 0;
      if (t.forEach((b, g) => {
        b.outward !== void 0 && (c[g] !== !!f[g] === b.outward ? p++ : m++);
      }), m > p)
        for (let b = 0; b < f.length; b++)
          f[b] ^= 1;
    }
    return { faces: t.map((p, m) => ({
      surface: p.surface,
      sameSense: c[m] !== !!f[m],
      bounds: i[m].map((b) => ({ edges: b.edges, orientation: b.orientation !== !!f[m], outer: b.outer }))
    })) };
  }
}
function Qm(e, t, n) {
  const o = t === "u" ? n.v : n.u, s = (r) => {
    const i = [0, 0.25, 0.5, 0.75].map((a) => t === "u" ? Tt(e, n.u[0] + a * (n.u[1] - n.u[0]), r) : Tt(e, r, n.v[0] + a * (n.v[1] - n.v[0])));
    return Math.max(...i.map((a) => ze(a, i[0])));
  };
  return s(o[1]) < s(o[0]) ? 1 : -1;
}
function uc(e, t, n) {
  return e.kind === "line" ? { kind: "line", p: Ge(e, t), q: Ge(e, n) } : e.kind === "circle" ? { ...e, a0: t, a1: n } : { ...e, t0: t, t1: n };
}
function e0(e) {
  const [t, n] = vt(e);
  return (t + n) / 2;
}
function Ds(e, t) {
  const [n, o] = vt(e), s = Math.max(32, 2 * of(e));
  let r = n, i = 1 / 0;
  for (let f = 0; f <= s; f++) {
    const u = n + (o - n) * f / s, l = ze(Ge(e, u), t);
    l < i && (i = l, r = u);
  }
  let a = Math.max(n, r - (o - n) / s), c = Math.min(o, r + (o - n) / s);
  for (let f = 0; f < 60; f++) {
    const u = a + (c - a) * 0.382, l = a + (c - a) * 0.618;
    ze(Ge(e, u), t) < ze(Ge(e, l), t) ? c = l : a = u;
  }
  return (a + c) / 2;
}
const Rs = (e, t) => ze(Ge(e, Ds(e, t)), t), t0 = (e, t) => Rs(e.curve, t);
function ui(e) {
  if (e.kind === "line")
    return { kind: "line", p: e.q, q: e.p };
  if (e.kind === "circle") {
    const r = Ee(e.n, -1), i = He(e.n, e.x), a = Pe(Ee(e.x, Math.cos(e.a1)), Ee(i, Math.sin(e.a1)));
    return { kind: "circle", c: e.c, n: r, x: je(a), r: e.r, a0: 0, a1: e.a1 - e.a0 };
  }
  const [t, n] = [e.t0, e.t1], o = e.knots.length, s = e.knots.map((r, i) => -e.knots[o - 1 - i]);
  return { kind: "nurbs", degree: e.degree, knots: s, poles: [...e.poles].reverse(), weights: e.weights ? [...e.weights].reverse() : null, t0: -n, t1: -t };
}
function hc(e) {
  const t = e.knots[e.degree], n = e.knots[e.poles.length];
  return Math.abs(e.t0 - t) > 1e-9 * (Math.abs(t) + 1) || Math.abs(e.t1 - n) > 1e-9 * (Math.abs(n) + 1) ? e : { ...e, knots: e.knots.map((o) => (o - t) / (n - t)), t0: 0, t1: 1 };
}
function n0(e, t, n) {
  const o = Math.cos(n), s = Math.sin(n), [r, i, a] = t, c = 1 - o, f = [o + r * r * c, r * i * c - a * s, r * a * c + i * s, i * r * c + a * s, o + i * i * c, i * a * c - r * s, a * r * c - i * s, a * i * c + r * s, o + a * a * c];
  return { m: f, t: ke(e, Fn({ m: f }, e)) };
}
const o0 = (e) => Math.cbrt(Math.abs(e.m[0] * (e.m[4] * e.m[8] - e.m[5] * e.m[7]) - e.m[1] * (e.m[3] * e.m[8] - e.m[5] * e.m[6]) + e.m[2] * (e.m[3] * e.m[7] - e.m[4] * e.m[6])));
function lf(e, t, n) {
  const o = je(He(t, n));
  return { kind: "plane", o: e, n: o, x: je(t) };
}
function s0(e, t, n) {
  const o = (s) => Pe(e, Ee(t, Ne(ke(s, e), t)));
  if (n.kind === "line") {
    const s = ke(n.q, n.p), r = Se(s), i = je(s), a = ke(n.p, o(n.p)), c = Math.abs(Ne(He(t, a), i)) <= 1e-12 * Math.max(1, Se(a)) * r / r, f = Ne(i, t);
    if (c && Math.abs(Math.abs(f) - 1) < 1e-12 && Se(a) > 0)
      return { kind: "cylinder", o: o(n.p), z: t, x: je(a), r: Se(a) };
    if (c && Math.abs(f) < 1e-12) {
      const u = o(n.p), l = Se(a) > Se(ke(n.q, o(n.q))) ? je(a) : je(ke(n.q, o(n.q)));
      return { kind: "plane", o: u, n: t, x: Se(l) > 0 ? l : Ko(t) };
    }
    if (c) {
      const u = Se(a), l = Se(ke(n.q, o(n.q))), h = u >= l ? n.p : n.q, d = u >= l ? n.q : n.p, p = Math.max(u, l);
      if (p > 0) {
        const m = je(ke(o(h), o(d))), b = Se(m) > 0 ? m : t, g = Math.atan2(Math.abs(u - l), Math.abs(Ne(ke(h, d), t)));
        if (g > 1e-12 && g < Math.PI / 2 - 1e-12)
          return { kind: "cone", o: o(h), z: b, x: je(ke(h, o(h))), r: p, semiAngle: g };
      }
    }
  }
  if (n.kind === "circle") {
    const s = Math.abs(Ne(n.n, t)) < 1e-12, r = ke(n.c, o(n.c)), i = s && Math.abs(Ne(ke(n.c, e), n.n)) <= 1e-9 * Math.max(1, n.r);
    if (i && Se(r) <= 1e-9 * Math.max(1, n.r))
      return { kind: "sphere", o: n.c, z: t, x: Ko(t), r: n.r };
    if (i && Se(r) > n.r)
      return { kind: "torus", o: o(n.c), z: t, x: je(r), major: Se(r), minor: n.r };
  }
  return { kind: "revolution", p: e, d: t, curve: n };
}
function r0(e, t) {
  if (e.kind === "line") {
    const n = ke(e.q, e.p);
    if (Se(He(n, t)) > 0)
      return lf(e.p, n, t);
  }
  if (e.kind === "circle" && Se(He(e.n, je(t))) < 1e-12) {
    const n = je(t);
    return { kind: "cylinder", o: e.c, z: n, x: e.x, r: e.r };
  }
  return { kind: "extrusion", curve: e, d: t };
}
const dc = (e) => {
  const t = e.label.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return t && e.subscript ? `${t} ${e.subscript}` : t;
}, Wo = (e) => Number(e.toPrecision(6)).toString(), hi = (e) => /\.(igs|iges)$/i.test(e);
function i0(e, t) {
  if (!(e instanceof L))
    return e;
  const n = e.message;
  let o, s;
  const r = (i) => t[Number(i) - 1] ?? i;
  return (o = /^The STEP file's body (\d+)[^]*is an open surface/.exec(n)) ? s = $`The IGES file's solid ${r(o[1])} is an open surface (a sheet), not a closed solid, so nothing was imported.` : (o = /^The STEP file's body (\d+)[^]*is not a valid closed solid/.exec(n)) ? s = $`The IGES file's solid ${r(o[1])} is not a valid closed solid, even after repair, so nothing was imported.` : s = $`The exact kernel could not build the IGES file's solids, so nothing was imported: ${n}`, new L(e.code, s, { cause: e });
}
function ff(e, t, n, o) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new L("invalid-input", $("The IGES file is empty."));
  o?.({ phase: "read", done: 0, total: 1 });
  let s;
  try {
    s = cf(t, n);
  } catch (u) {
    throw u instanceof Y ? new L(u.code, u.message, { cause: u }) : u;
  }
  const r = s.bodies.filter((u) => !u.copyOf).map((u) => u.name);
  let i;
  try {
    i = e.importStepBodies(s.step, { maxBodies: ss });
  } catch (u) {
    throw i0(u, r);
  }
  if (i.bodies.length !== r.length)
    throw new L("kernel-failure", $`The exact kernel built ${i.bodies.length} solids from the IGES file's ${r.length}, so nothing was imported.`);
  const a = s.bodies.length;
  let c = 0;
  const f = s.bodies.map((u, l) => {
    if (o?.({ phase: "body", done: l, total: a }), u.copyOf) {
      const { source: m, affine: b } = u.copyOf, g = b.m;
      return { name: u.name, occurrence: null, color: u.color, copyOf: { source: m, transform: { position: [b.t[0], b.t[1], b.t[2]], rotation: sr([g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8]]), scale: [1, 1, 1] } } };
    }
    const { solid: h } = i.bodies[c++], d = e.volume(h), p = e.area(h);
    if (!(d > 0) || !(p > 0))
      throw new L("kernel-failure", $`The IGES file's solid ${u.name} reads inside out (volume ${d}, area ${p}), so nothing was imported.`);
    return { name: u.name, occurrence: null, color: u.color, body: Dt(e, h, u.name) };
  });
  return o?.({ phase: "body", done: a, total: a }), { bodies: f, notes: i.notes, report: [...s.report] };
}
const pc = 1e-6, mc = 1e-4, a0 = 1e-7, c0 = 1e-6;
function Rt(e, t, n) {
  const o = e.volume(t), s = e.volume(n), r = e.bbox(t), i = e.bbox(n), a = Math.abs(o - s) / Math.max(Math.abs(s), 1e-12);
  let c = 0;
  for (let h = 0; h < 3; h++)
    c = Math.max(c, Math.abs(r.min[h] - i.min[h]), Math.abs(r.max[h] - i.max[h]));
  const f = Math.max(...[0, 1, 2].map((h) => i.max[h] - i.min[h]));
  if (a > pc * 100 || c > mc * 100 + f * 1e-3)
    return { volume: a, box: c, mismatch: NaN, same: !1 };
  const u = (h, d) => {
    try {
      const p = e.subtract(h, d);
      return e.solidCount(p) ? e.volume(p) : 0;
    } catch (p) {
      if (p instanceof L && /empty|nothing|no solid/i.test(p.message))
        return 0;
      throw p;
    }
  }, l = u(t, n) + u(n, t);
  return { volume: a, box: c, mismatch: l, same: a <= pc && c <= mc + f * a0 && l <= c0 * Math.max(s, 1e-9) };
}
function Oe(e) {
  const t = e instanceof Error ? e.message : String(e);
  return /\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed|cancel/i.test(t) || typeof WebAssembly < "u" && e instanceof WebAssembly.RuntimeError ? !0 : e instanceof L ? e.code !== "unsupported" && e.code !== "invalid-input" && e.code !== "kernel-failure" : !(e instanceof Error);
}
const gc = 1e-5, bc = 1e-4, yc = (e, t) => Math.abs(e - t) / Math.max(Math.abs(t), 1e-12);
function uf(e, t, n) {
  try {
    return e.scope(() => os(e, t, n)), t;
  } catch (o) {
    if (!(o instanceof L && o.code === "kernel-failure" && !Oe(o)))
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
      if (!(r > 0) || yc(r, c.volume) > gc || yc(i, c.area) > gc || [0, 1, 2].some((u) => Math.abs(a.min[u] - c.min[u]) > bc || Math.abs(a.max[u] - c.max[u]) > bc))
        return null;
      const f = { ...t, measures: { volume: r, area: i, min: [a.min[0], a.min[1], a.min[2]], max: [a.max[0], a.max[1], a.max[2]] } };
      return os(e, f, n), f;
    });
  } catch (o) {
    if (o instanceof L && !Oe(o))
      return null;
    throw o;
  }
}
const l0 = "#ccccd0", f0 = (e) => {
  const [t, n, o, s] = e;
  return [1 - 2 * (n * n + o * o), 2 * (t * n - o * s), 2 * (t * o + n * s), 2 * (t * n + o * s), 1 - 2 * (t * t + o * o), 2 * (n * o - t * s), 2 * (t * o - n * s), 2 * (n * o + t * s), 1 - 2 * (t * t + n * n)];
}, eo = (e) => ({ position: [...e.position], rotation: sr(f0(e.rotation)), scale: [1, 1, 1] }), Qe = (e) => String(Number(e.toPrecision(6)) + 0), wc = (e) => e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "FreeCAD body";
function u0(e, t) {
  if (typeof e.importBrepBodies != "function")
    throw new L("unsupported", $("This exact kernel cannot read FreeCAD shapes (.brep); it needs @crispcad/exact-kernel 0.1.16 or later."));
  return t.byteLength ? e.importBrepBodies(t, { maxBodies: ss }) : { bodies: [], sheets: 0, notes: [] };
}
const tt = (e, ...t) => ({ constant: e, terms: t.filter(([n]) => n !== 0).map(([n, o]) => ({ factor: n, scalar: o })) }), an = (e) => e.constant + e.terms.reduce((t, { factor: n, scalar: o }) => t + n * o.value, 0), h0 = (e) => e.terms.some((t) => t.scalar.expression !== void 0);
function Pr(e) {
  if (!h0(e))
    return;
  const t = e.terms.map(({ factor: n, scalar: o }) => {
    const s = o.expression ?? `${Qe(o.value)} mm`, r = /^[A-Za-z_][A-Za-z0-9_]*$/.test(s) ? s : `(${s})`;
    return n === 1 ? r : `${Qe(n)} * ${r}`;
  });
  return Math.abs(e.constant) > 1e-12 && t.push(`${Qe(e.constant)} mm`), t.join(" + ").replace(/\+ -/g, "- ");
}
const d0 = (e, t) => ({ constant: e.constant - t.constant, terms: [...e.terms, ...t.terms.map((n) => ({ factor: -n.factor, scalar: n.scalar }))] });
function p0(e, t) {
  const n = e.length, o = e.length2, s = e.kind === "pocket", r = [], i = (m, b, g) => {
    an(b) - an(m) > 1e-9 && !r.some((x) => Math.abs(an(x.from) - an(m)) < 1e-9 && Math.abs(an(x.to) - an(b)) < 1e-9) && r.push({ from: m, to: b, label: g });
  }, a = (s ? -1 : 1) * (e.reversed ? -1 : 1), c = e.type.toLowerCase(), f = c === "1" && s || /through/.test(c), u = c === "4" || /two/.test(c);
  if (f)
    return e.midplane && i(tt(-t), tt(t), $("through all, both ways")), i(a > 0 ? tt(0) : tt(-t), a > 0 ? tt(t) : tt(0), $("through all")), i(tt(-t), tt(t), $("through all, both ways")), r;
  if (!(c === "0" || c === "length" || u))
    return r;
  const l = (m) => m > 0 ? { from: tt(0), to: tt(0, [1, n]) } : { from: tt(0, [-1, n]), to: tt(0) }, h = { from: tt(0, [-0.5, n]), to: tt(0, [0.5, n]) };
  u && i(a > 0 ? tt(0, [-1, o]) : tt(0, [-1, n]), a > 0 ? tt(0, [1, n]) : tt(0, [1, o]), $("two lengths")), e.midplane && i(h.from, h.to, $("symmetric"));
  const d = l(a);
  i(d.from, d.to, $("one way")), i(h.from, h.to, $("symmetric"));
  const p = l(-a);
  return i(p.from, p.to, $("the other way")), r.slice(0, 4);
}
function m0(e) {
  const t = (n) => n.kind === "circle" ? { kind: "circle", id: ge(), center: [n.center[0], n.center[1]], radius: n.radius, segments: 64 } : { kind: "outline", id: ge(), points: n.points.map((o) => [o[0], o[1]]), bulges: [...n.bulges] };
  return e.length === 1 ? t(e[0]) : { kind: "region", id: ge(), loops: e.map(t) };
}
function g0(e, t, n) {
  const o = 1e-5 * n + 1e-6, s = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) <= o, r = (a, c) => {
    let f = 1 / 0;
    for (let u = 1; u < c.length; u++) {
      const l = c[u - 1], h = c[u], d = [h[0] - l[0], h[1] - l[1], h[2] - l[2]], p = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], m = p ? Math.max(0, Math.min(1, ((a[0] - l[0]) * d[0] + (a[1] - l[1]) * d[1] + (a[2] - l[2]) * d[2]) / p)) : 0;
      f = Math.min(f, Math.hypot(l[0] + m * d[0] - a[0], l[1] + m * d[1] - a[1], l[2] + m * d[2] - a[2]));
    }
    return f;
  }, i = [];
  return e.edges.forEach((a, c) => {
    const f = a.points;
    if (!f.length)
      return;
    const u = f[0], l = f[f.length - 1];
    (s(u, t.start) && s(l, t.end) || s(u, t.end) && s(l, t.start)) && (t.middle && r(t.middle, f) > Math.max(o, 0.02 * a.length) || i.push(c));
  }), i.length === 1 ? i[0] : i.length ? $`more than one edge of the replayed body lies where ${"Edge" + t.index} is` : $`${"Edge" + t.index} has no counterpart on the replayed body`;
}
function hf(e, t, n, o, s = {}) {
  const r = e;
  let i;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    i = lu(t, s.limits ?? fu);
  } catch (E) {
    throw E instanceof uu ? new L("invalid-input", E.message, { cause: E }) : E;
  }
  const a = zu(i), c = Ti(t), f = { format: "brickwright-cad", version: Ai, units: "mm", id: ge(), title: n.replace(/\.fcstd$/i, ""), nodes: {}, roots: [] }, u = [], l = [], h = [], d = [...a.leftOut], p = [], m = /* @__PURE__ */ new Map(), b = [], g = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), y = (E) => {
    if (!E)
      return $("the file holds no shape for it");
    const N = x.get(E);
    if (N)
      return N;
    const C = i.file(E);
    if (!C)
      return $`the file lacks its shape ${E}`;
    try {
      const D = u0(r, C);
      return x.set(E, D), D;
    } catch (D) {
      if (Oe(D) || !(D instanceof L))
        throw D;
      return D.message.replace(/^The \.brep file/, $("its stored shape"));
    }
  };
  a.parameters.length && (f.parametric = { version: 1, parameters: Object.fromEntries(a.parameters.map((E) => [E.name, { expression: E.unit === "scalar" ? Qe(E.value) : `${Qe(E.value)} ${E.unit}`, unit: E.unit }])), bindings: [] });
  const M = a.bodies.length;
  a.bodies.forEach((E, N) => {
    s.progress?.({ phase: "body", done: N, total: M });
    const C = wc(E.name), D = E.color ?? l0, O = eo(Yt(E.placement, E.bodyPlacement));
    let I = [], k = Lt;
    const _ = E.steps?.length ? y0(r, E, C, D, o, y, (P) => i.file(P), l, f) : void 0;
    if (_?.current) {
      Object.assign(f.nodes, _.nodes), f.sketches = { ...f.sketches ?? {}, ..._.sketches }, _.bindings.length && (f.parametric ?? (f.parametric = { version: 1, parameters: {}, bindings: [] }), f.parametric.bindings.push(..._.bindings)), h.push(..._.features);
      const P = f.nodes[_.current];
      f.nodes[_.current] = { ...P, name: C, color: D, transform: O }, I = [_.current], _.unbound.length && u.push($`${C}: these FreeCAD expressions could not be written as CrispCAD parameters and were imported as their values: ${[...new Set(_.unbound)].slice(0, 6).join("; ")}.`);
      for (const F of _.fixedAttachments ?? [])
        u.push($`${C} › ${F.feature}: its sketch is attached to ${F.attachedTo} and stays where FreeCAD placed it.`);
    } else {
      const P = y(E.shape);
      if (typeof P == "string") {
        d.push({ label: E.name, type: E.object.type, reason: P });
        return;
      }
      if (!P.bodies.length) {
        d.push({ label: E.name, type: E.object.type, reason: P.sheets ? $("its shape is an open surface, not a closed solid") : $("its shape holds no solid") });
        return;
      }
      if (E.primitive && P.bodies.length === 1) {
        const R = b0(e, E, C, D, P.bodies[0].solid, o, f, l);
        if (R) {
          Object.assign(f.nodes, R.nodes), I.push(R.root.id);
          const B = E.primitive;
          k = B.kind === "box" ? { position: [B.size[0] / 2, B.size[1] / 2, B.size[2] / 2], rotation: [0, 0, 0, 1] } : B.kind === "cylinder" ? { position: [0, 0, B.height / 2], rotation: [0, 0, 0, 1] } : Lt;
        }
      }
      const F = eo(E.placement);
      if (!I.length)
        try {
          k = Nu(E.ownPlacement), P.bodies.forEach(({ solid: R }, B) => {
            const X = P.bodies.length > 1 ? `${C} ${B + 1}` : C, j = ge(), V = Dt(e, R, X), J = uf(e, V, X);
            if (!J) {
              f.nodes[j] = { id: j, name: X, color: D, transform: { ...F }, kind: "mesh", positions: [...V.display.positions], indices: [...V.display.indices] }, b.push(X), I.push(j);
              return;
            }
            f.nodes[j] = { id: j, name: X, color: D, transform: { ...F }, kind: "exact-body", bodyVersion: 1, ...J, origin: { file: n.split(/[\\/]/).pop().slice(-255), sha256: c, bytes: t.byteLength, body: N + 1, bodies: Math.max(M, N + 1) } }, I.push(j);
          });
        } catch (R) {
          if (R instanceof L && (R.code === "unsupported" || R.code === "invalid-input")) {
            d.push({ label: E.name, type: E.object.type, reason: R.message });
            for (const B of I)
              delete f.nodes[B];
            return;
          }
          throw R;
        }
      P.sheets && u.push($`${C}: ${P.sheets} open surfaces of its shape are not imported (only closed solids are).`);
    }
    if (E.faceColorCount && E.faceColorCount > 1 && u.push($`${C}: has ${E.faceColorCount} face colours; CrispCAD keeps one colour per body (the first is used).`), I.length === 1 && g.set(E.object.name, { rootId: I[0], color: D, ownPlacement: E.ownPlacement, localBase: k }), f.roots.push(...I), E.hidden && p.push(...I), E.groups.length) {
      const P = E.groups.join("\0");
      m.set(P, [...m.get(P) ?? [], ...I]);
    }
  });
  let v = 0;
  for (const E of a.links) {
    const N = g.get(E.target);
    if (!N) {
      d.push({ label: E.name, type: E.object.type, reason: $("its linked object was not imported as a body") });
      continue;
    }
    if (v >= oa) {
      d.push({ label: E.name, type: E.object.type, reason: $`At most ${oa} linked instances` });
      continue;
    }
    const C = ge(), D = E.linkTransform ? Yt(E.placement, Yt(E.linkPlacement, N.ownPlacement)) : Yt(E.placement, E.linkPlacement);
    if (f.nodes[C] = { id: C, name: wc(E.name), color: E.color ?? N.color, transform: eo(Yt(D, N.localBase)), kind: "instance", instanceVersion: 1, source: N.rootId }, f.roots.push(C), v++, E.hidden && p.push(C), E.groups.length) {
      const O = E.groups.join("\0");
      m.set(O, [...m.get(O) ?? [], C]);
    }
  }
  if (s.progress?.({ phase: "body", done: M, total: M }), !f.roots.length)
    throw new L("unsupported", a.leftOut.length || d.length ? $`The FreeCAD file holds nothing CrispCAD can import as a solid: ${d.slice(0, 4).map((E) => `${E.label} (${E.reason})`).join("; ")}.` : $("The FreeCAD file holds no solid."));
  if (m.size || p.length) {
    const E = [], N = /* @__PURE__ */ new Map();
    for (const [C, D] of m) {
      const O = C.split("\0");
      let I;
      O.forEach((k, _) => {
        const P = O.slice(0, _ + 1).join("\0");
        let F = N.get(P);
        F || (F = ge(), N.set(P, F), E.push({ id: F, name: k.slice(0, 160) || $("FreeCAD part"), members: [], ...I ? { parent: I } : {} })), I = F;
      }), E.find((k) => k.id === I).members.push(...D);
    }
    f.assembly = { version: 1, ...E.length ? { groups: E } : {}, ...p.length ? { suppressed: p } : {} };
  }
  const A = l.filter((E) => E.outcome === "replayed").length, S = l.filter((E) => E.outcome === "tool" || E.outcome === "change").length, w = l.length - A - S;
  u.unshift($`Read ${n} (FreeCAD ${i.programVersion || "?"}): ${f.roots.length} bodies, ${a.parameters.length} parameters.`), l.length && u.push($`PartDesign steps: ${A} replayed as CrispCAD features and matching FreeCAD's stored shapes, ${S} added as FreeCAD's shapes for the step, ${w} taken from the stored shapes or not kept.`);
  for (const E of l) {
    const N = E.difference ? $` (volume ${E.difference.volume.toExponential(1)}, box ${Qe(E.difference.box)} mm, difference ${Number.isNaN(E.difference.mismatch) ? "–" : Qe(E.difference.mismatch)} mm³)` : "";
    u.push(E.outcome === "replayed" ? E.reason ? $`  ${E.body} › ${E.feature}: replayed (${E.reason})${N}.` : $`  ${E.body} › ${E.feature}: replayed${N}.` : E.outcome === "tool" ? $`  ${E.body} › ${E.feature}: FreeCAD's tool shape for this step, as an exact body, joined or cut by a CrispCAD Boolean (${E.reason ?? ""})${N}.` : E.outcome === "change" ? $`  ${E.body} › ${E.feature}: the change FreeCAD made in this step, as exact bodies joined or cut by CrispCAD Booleans (${E.reason ?? ""})${N}.` : E.outcome === "superseded" ? $`  ${E.body} › ${E.feature}: replayed, but not kept: a later step uses FreeCAD's whole shape.` : $`  ${E.body} › ${E.feature}: stored shape used: ${E.reason ?? ""}${N}.`);
  }
  for (const E of a.parameters)
    u.push($`Parameter ${E.name} = ${Qe(E.value)}${E.unit === "scalar" ? "" : " " + E.unit} (from ${E.source}).`);
  for (const E of a.notes)
    u.push(E);
  const T = /* @__PURE__ */ new Map();
  for (const E of d)
    T.set(E.reason, [...T.get(E.reason) ?? [], E.label]);
  for (const [E, N] of T)
    u.push(N.length <= 4 ? $`Not imported: ${N.join(", ")} (${E}).` : $`Not imported: ${N.length} objects (${E}): ${N.slice(0, 6).join(", ")} …`);
  return a.construction && u.push($`${a.construction} construction objects, sketches and features inside bodies are part of the bodies above, not bodies of their own.`), b.length && u.push($`Imported as meshes, not exact bodies (their exact shape does not read back the same once stored, so exact work on them would not be exact): ${b.slice(0, 8).join(", ")}${b.length > 8 ? " …" : ""}.`), i.hasGui || u.push($("The file was saved without its view settings (GuiDocument.xml), so it has no colours.")), { fragment: f, report: u, steps: l, bodies: f.roots.length, features: h };
}
function b0(e, t, n, o, s, r, i, a) {
  const c = t.primitive, f = {}, u = (m, b) => {
    const g = ge();
    if (m.kind === "boolean") {
      const M = m.operands.map((v, A) => u(v, m.labels[A]).id);
      return f[g] = { id: g, name: b, color: o, transform: eo(m.placement), kind: "boolean", operation: m.operation, inputs: M };
    }
    const x = m.kind === "box" ? [m.size[0] / 2, m.size[1] / 2, m.size[2] / 2] : m.kind === "cylinder" ? [0, 0, m.height / 2] : [0, 0, 0], y = m.kind === "box" ? { kind: "box", size: [...m.size] } : m.kind === "cylinder" ? { kind: "cylinder", radius: m.radius, height: m.height, segments: 64 } : { kind: "sphere", radius: m.radius, segments: 64 };
    return f[g] = { id: g, name: b, color: o, transform: eo(Yt(m.placement, { position: x, rotation: [0, 0, 0, 1] })), ...y };
  }, l = u(c, n), h = (m) => [...m.unbound, ...m.kind === "boolean" ? m.operands.flatMap(h) : []], d = (m, b, g) => a.push({ body: n, feature: t.object.label, type: t.object.type, outcome: m, ...b ? { reason: b } : {}, ...g ? { difference: g } : {} }), p = c.kind === "boolean" ? $("Boolean") : c.kind;
  try {
    const m = r.lower({ ...i, nodes: f, roots: [l.id], sketches: {} }, l.id, !1), b = Rt(e, m, s), g = { volume: b.volume, box: b.box, mismatch: b.mismatch };
    if (!b.same) {
      d("stored", $`the ${p} differs from the stored shape`, g);
      return;
    }
    const x = h(c);
    d("replayed", x.length ? $`expressions kept as values: ${x.join("; ")}` : void 0, g);
    const y = { ...l, transform: eo(Yt(t.placement, c.kind === "boolean" ? c.placement : Yt(c.placement, { position: c.kind === "box" ? [c.size[0] / 2, c.size[1] / 2, c.size[2] / 2] : c.kind === "cylinder" ? [0, 0, c.height / 2] : [0, 0, 0], rotation: [0, 0, 0, 1] }))) };
    return { root: y, nodes: { ...f, [l.id]: y } };
  } catch (m) {
    if (Oe(m))
      throw m;
    d("stored", $`the kernel could not build the ${p}: ${er(m)}`);
    return;
  }
}
function y0(e, t, n, o, s, r, i, a, c) {
  const f = t.steps, u = [], l = { nodes: {}, sketches: {}, bindings: [], features: [], unbound: [] }, h = () => ({ ...c, nodes: { ...l.nodes }, sketches: { ...l.sketches }, roots: l.current ? [l.current] : [], ...c.parametric ? { parametric: { ...c.parametric, bindings: [...c.parametric.bindings, ...l.bindings] } } : {} }), d = (M) => {
    const v = r(M);
    return typeof v == "string" ? v : v.bodies.length !== 1 ? v.bodies.length ? $`its stored shape holds ${v.bodies.length} solids` : $("its stored shape holds no solid") : v.bodies[0].solid;
  }, p = (M, v, A) => {
    const S = d(M.shape);
    if (u.push({ body: n, feature: M.object.label, type: M.object.type, outcome: "stored", reason: v, ...A ? { difference: A } : {} }), typeof S == "string")
      return !1;
    const w = ge(), T = Dt(e, S, M.object.label), E = uf(e, T, M.object.label);
    return E ? (l.nodes = {}, l.sketches = {}, l.bindings = [], l.features = [], l.ends = [], l.fixedAttachments = [], l.nodes[w] = { id: w, name: `${M.object.label}`, color: o, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...E }, l.current = w, !0) : (u[u.length - 1] = { ...u[u.length - 1], reason: $`${v}; its stored shape does not read back exactly, so the body is FreeCAD's result` }, !1);
  }, m = (M, v, A, S) => {
    if (!l.current && v.operation === "subtract")
      return { ok: !1, reason: S };
    const w = d(v.shape);
    if (typeof w == "string")
      return { ok: !1, reason: S };
    const T = ge(), E = { ...l.nodes };
    E[T] = { id: T, name: $`${M.object.label} (FreeCAD shape)`, color: o, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, w, M.object.label) };
    let N = T;
    if (l.current) {
      const D = ge();
      E[D] = { id: D, name: M.object.label, color: o, transform: Ze(), kind: "boolean", operation: v.operation, inputs: [l.current, T] }, N = D;
    }
    const C = { nodes: l.nodes, current: l.current };
    try {
      Object.assign(l, { nodes: E, current: N });
      let D;
      try {
        D = s.lower(h(), N, !1);
      } finally {
        Object.assign(l, C);
      }
      const O = Rt(e, D, A), I = { volume: O.volume, box: O.box, mismatch: O.mismatch };
      return O.same ? { ok: !0, state: { ...l, nodes: E, current: N }, difference: I, reason: S } : { ok: !1, reason: S, difference: I };
    } catch (D) {
      if (Oe(D))
        throw D;
      return { ok: !1, reason: S };
    }
  }, b = (M, v, A) => {
    if (!l.current)
      return { ok: !1, reason: A };
    let S;
    try {
      S = s.lower(h(), l.current, !1);
    } catch (I) {
      if (Oe(I))
        throw I;
      return { ok: !1, reason: A };
    }
    const w = (I) => {
      const k = e.volume(v);
      return e.solidCount(I) ? e.components(I).filter((_) => e.volume(_) > 1e-9 * Math.max(k, 1)) : [];
    };
    let T, E;
    try {
      T = w(e.subtract(v, S)), E = w(e.subtract(S, v));
    } catch (I) {
      if (Oe(I))
        throw I;
      return { ok: !1, reason: A };
    }
    if (!T.length && !E.length || T.length + E.length > 64)
      return { ok: !1, reason: A };
    const N = { ...l.nodes }, C = (I, k) => {
      const _ = ge();
      return N[_] = { id: _, name: k, color: o, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, I, k) }, _;
    };
    let D = l.current;
    try {
      if (E.length) {
        const I = E.map((_, P) => C(_, $`${M.object.label}: removed ${P + 1}`)), k = ge();
        N[k] = { id: k, name: M.object.label, color: o, transform: Ze(), kind: "boolean", operation: "subtract", inputs: [D, ...I] }, D = k;
      }
      if (T.length) {
        const I = T.map((_, P) => C(_, $`${M.object.label}: added ${P + 1}`)), k = ge();
        N[k] = { id: k, name: M.object.label, color: o, transform: Ze(), kind: "boolean", operation: "union", inputs: [D, ...I] }, D = k;
      }
    } catch (I) {
      if (I instanceof L && !Oe(I))
        return { ok: !1, reason: A };
      throw I;
    }
    const O = { nodes: l.nodes, current: l.current };
    try {
      Object.assign(l, { nodes: N, current: D });
      let I;
      try {
        I = s.lower(h(), D, !1);
      } finally {
        Object.assign(l, O);
      }
      const k = Rt(e, I, v), _ = { volume: k.volume, box: k.box, mismatch: k.mismatch };
      return k.same ? { ok: !0, state: { ...l, nodes: N, current: D }, difference: _, reason: A } : { ok: !1, reason: A, difference: _ };
    } catch (I) {
      if (Oe(I))
        throw I;
      return { ok: !1, reason: A };
    }
  };
  let g = !0;
  for (const M of f) {
    const v = d(M.shape);
    if (typeof v == "string") {
      u.push({ body: n, feature: M.object.label, type: M.object.type, outcome: "stored", reason: v }), g = !1;
      break;
    }
    let A;
    M.kind === "other" ? A = { ok: !1, reason: $`CrispCAD does not replay ${M.object.type.replace(/^PartDesign::/, "")} features yet` } : "problem" in M && M.problem ? A = { ok: !1, reason: M.problem } : A = M.kind === "fillet" || M.kind === "chamfer" ? x0(e, M, l, h, s, v, o, i) : w0(e, M, l, h, s, v, o);
    let S = "replayed";
    const w = "tool" in M ? M.tool : void 0;
    if (!A.ok && w) {
      const T = m(M, w, v, A.reason);
      T.ok && (A = T, S = "tool");
    }
    if (!A.ok && l.current) {
      const T = b(M, v, A.reason);
      T.ok && (A = T, S = "change");
    }
    if (A.ok)
      Object.assign(l, A.state), u.push({ body: n, feature: M.object.label, type: M.object.type, outcome: S, difference: A.difference, ...S !== "replayed" && A.reason ? { reason: A.reason } : {} });
    else if (!p(M, A.reason, A.difference)) {
      g = !1;
      break;
    }
  }
  const x = g ? u.map((M) => M.outcome).lastIndexOf("stored") : u.length, y = u.map((M, v) => v < x && M.outcome !== "stored" ? { ...M, outcome: "superseded" } : M);
  return a.push(...y), g && y.some((M) => M.outcome === "replayed" || M.outcome === "tool" || M.outcome === "change") ? l : void 0;
}
const er = (e) => e instanceof Error ? e.message : String(e);
function w0(e, t, n, o, s, r, i) {
  if ("problem" in t.loops)
    return { ok: !1, reason: t.loops.problem };
  if (t.kind === "pocket" && !n.current)
    return { ok: !1, reason: $("a pocket without a body before it") };
  const a = e.bbox(r), c = 2 * Math.hypot(a.max[0] - a.min[0], a.max[1] - a.min[1], a.max[2] - a.min[2]) + 10, f = p0(t, c);
  if (!f.length)
    return { ok: !1, reason: $`CrispCAD does not replay a ${t.kind} of type ${t.type} (up to a face or shape)` };
  const u = Ii(t.plane.rotation, [0, 0, 1]), l = [t.length, t.length2, ...t.planeOffset ? [t.planeOffset] : []].filter((y) => y.unbound).map((y) => y.unbound), h = (y, M) => y[0] * M[0] + y[1] * M[1] + y[2] * M[2], d = h(u, t.plane.position), p = t.planeOffset?.value ?? 0, m = t.attachedTo ? (n.ends ?? []).find((y) => y.feature === t.attachedTo && Math.abs(Math.abs(h(y.normal, u)) - 1) < 1e-9 && Math.abs(h(y.normal, t.plane.position) - (y.value + (h(y.normal, u) > 0 ? p : -p))) < 1e-6 * Math.max(1, Math.abs(y.value), Math.abs(p))) : void 0, b = t.planeOffset?.expression, g = [...n.fixedAttachments ?? [], ...!m && !b && t.attachedLabel ? [{ feature: t.object.label, attachedTo: t.attachedLabel }] : []];
  let x;
  for (const y of f) {
    const M = an(y.from), v = an(y.to) - M, A = t.plane.position.map((R, B) => R + u[B] * M), S = { ...eo(t.plane), position: A }, w = Pr(d0(y.to, y.from)), T = Pr(y.from), E = Au(t.loops.loops), N = {}, C = { ...n.nodes }, D = [], O = [];
    E.forEach((R, B) => {
      const X = ge(), j = ge();
      N[X] = { version: 1, id: X, name: (t.sketch?.label ?? $("Sketch")) + (E.length > 1 ? ` ${B + 1}` : ""), plane: "XY", profile: m0(R) }, C[j] = { id: j, name: t.object.label + (E.length > 1 ? ` ${B + 1}` : ""), color: i, transform: { ...S, position: [...A] }, kind: "extrusion", featureVersion: 1, sketchId: X, distance: w ?? v, symmetric: !1 }, (T || m || b) && ["positionX", "positionY", "positionZ"].forEach((V, J) => {
        const ne = [`${Qe(t.plane.position[J])} mm`];
        T && Math.abs(u[J]) > 1e-12 ? ne.push(`${Qe(u[J])} * (${T})`) : Math.abs(u[J] * M) > 1e-12 && ne.push(`${Qe(u[J] * M)} mm`), m && Math.abs(m.normal[J]) > 1e-12 && ne.push(`${Qe(m.normal[J])} * ((${m.expression}) - ${Qe(m.value)} mm)`), b && Math.abs(u[J]) > 1e-12 && ne.push(`${Qe(u[J])} * ((${b}) - ${Qe(p)} mm)`), ne.length > 1 && D.push({ nodeId: j, property: V, expression: ne.join(" + ") });
      }), O.push(j);
    });
    let I = O[0];
    if (n.current || O.length > 1) {
      const R = ge();
      C[R] = { id: R, name: t.object.label, color: i, transform: Ze(), kind: "boolean", operation: t.kind === "pad" || !n.current ? "union" : "subtract", inputs: n.current ? [n.current, ...O] : O }, I = R;
    }
    const k = m ? `(${m.expression})${h(m.normal, u) < 0 ? " * -1" : ""}` : void 0, _ = k && b ? `(${k}) + (${b})` : k ?? (b ? `${Qe(d - p)} mm + (${b})` : void 0), P = [...n.ends ?? []];
    for (const R of [y.from, y.to]) {
      const B = Pr(R);
      !B && !_ || P.push({ feature: t.object.name, normal: u, value: d + an(R), expression: `${_ ?? `${Qe(d)} mm`} + ${B ?? `${Qe(an(R))} mm`}` });
    }
    const F = { ...n, nodes: C, sketches: { ...n.sketches, ...N }, bindings: [...n.bindings, ...D], current: I, unbound: [...n.unbound, ...l], ends: P, fixedAttachments: g };
    try {
      const R = { nodes: n.nodes, sketches: n.sketches, bindings: n.bindings, current: n.current };
      Object.assign(n, { nodes: F.nodes, sketches: F.sketches, bindings: F.bindings, current: F.current });
      let B;
      try {
        B = s.lower(o(), I, !1);
      } finally {
        Object.assign(n, R);
      }
      const X = Rt(e, B, r), j = { volume: X.volume, box: X.box, mismatch: X.mismatch };
      if (X.same)
        return { ok: !0, state: F, difference: j };
      x = { ok: !1, reason: $`the replayed ${t.kind} differs from the stored shape (tried: ${f.map((V) => V.label).join(", ")})`, difference: x && !x.ok && x.difference && x.difference.volume < j.volume ? x.difference : j };
    } catch (R) {
      if (Oe(R))
        throw R;
      x = { ok: !1, reason: $`the kernel could not build the replayed ${t.kind}: ${er(R)}` };
    }
  }
  return x;
}
function x0(e, t, n, o, s, r, i, a) {
  if (!n.current)
    return { ok: !1, reason: $`a ${t.kind} without a body before it` };
  if (t.kind === "chamfer" && t.chamferType !== void 0 && !/^(0|Equal distance)$/i.test(t.chamferType))
    return { ok: !1, reason: $`CrispCAD replays chamfers of equal distances only (this one: ${t.chamferType})` };
  if (!(t.size.value > 0))
    return { ok: !1, reason: $`its size is ${Qe(t.size.value)} mm` };
  const c = t.size.unbound ? [t.size.unbound] : [];
  let f;
  if (t.allEdges)
    f = "all";
  else {
    if (!t.edges.length)
      return { ok: !1, reason: $("it names no edges") };
    const p = t.baseShape ? a(t.baseShape) : void 0;
    if (!p)
      return { ok: !1, reason: $("the shape of the feature it rounds is not stored") };
    let m;
    try {
      m = hu(p);
    } catch (v) {
      if (v instanceof du)
        return { ok: !1, reason: v.message };
      throw v;
    }
    let b, g;
    try {
      b = s.lower(o(), n.current, !0), g = e.topology(b);
    } catch (v) {
      if (Oe(v))
        throw v;
      return { ok: !1, reason: $`the kernel could not build the body before it: ${er(v)}` };
    }
    const x = e.bbox(b), y = Math.max(1, ...[0, 1, 2].map((v) => Math.max(Math.abs(x.min[v]), Math.abs(x.max[v])))), M = [];
    for (const v of t.edges) {
      const A = /^Edge(\d+)$/.exec(v);
      if (!A)
        return { ok: !1, reason: $`it names ${v}, not an edge` };
      const S = m.edges[Number(A[1]) - 1];
      if (!S)
        return { ok: !1, reason: $`${v} does not exist on the stored shape of the feature before it` };
      const w = g0(g, S, y);
      if (typeof w == "string")
        return { ok: !1, reason: w };
      const T = rr(g, w);
      if (!T.reference)
        return { ok: !1, reason: T.reason === "seam" ? $`${v} is a seam` : $`${v} lies on a face without a stable name (a rounding made before it)` };
      M.push(T.reference);
    }
    f = { references: M };
  }
  const u = ge(), l = { id: u, name: t.object.label, color: i, transform: Ze(), kind: "exact-feature", featureVersion: 1, source: n.current, operation: t.kind, size: t.size.expression ?? t.size.value, edges: f }, h = { ...n, nodes: { ...n.nodes, [u]: l }, current: u, features: [...n.features, u], unbound: [...n.unbound, ...c] }, d = { nodes: n.nodes, current: n.current };
  try {
    Object.assign(n, { nodes: h.nodes, current: u });
    let p;
    try {
      p = s.lower(o(), u, !1);
    } finally {
      Object.assign(n, d);
    }
    const m = Rt(e, p, r), b = { volume: m.volume, box: m.box, mismatch: m.mismatch };
    return m.same ? { ok: !0, state: h, difference: b } : { ok: !1, reason: $`the replayed ${t.kind} differs from the stored shape`, difference: b };
  } catch (p) {
    if (Oe(p))
      throw p;
    return { ok: !1, reason: $`the kernel could not build the replayed ${t.kind}: ${er(p)}` };
  }
}
const di = 1500, M0 = 6e4, _r = 48, Je = 0.2, v0 = "#ccccd0", ye = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], de = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], Nt = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], Fe = (e, t) => [e[0] * t, e[1] * t, e[2] * t], dt = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], De = (e) => Math.hypot(e[0], e[1], e[2]), yt = (e) => {
  const t = De(e);
  return [e[0] / t, e[1] / t, e[2] / t];
}, ue = (e) => String(Number(e.toPrecision(6)) + 0), Ao = (e) => `${ue(e)} mm`, xc = (e) => Math.abs(e) < 1e-12 ? "0" : e.toExponential(1), Mc = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "", $0 = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null;
function df(e) {
  const t = yt(e);
  for (const n of t)
    if (Math.abs(n) > 1e-9)
      return n < 0 ? Fe(t, -1) : t;
  return t;
}
const Ot = (e, t, n = 1e-6) => De(dt(e, t)) <= n;
function oo(e) {
  const t = Math.abs(e[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  return yt(dt(e, t));
}
function qi(e, t, n, o) {
  const s = [t[0], n[0], o[0], t[1], n[1], o[1], t[2], n[2], o[2]];
  return { position: [...e], rotation: sr(s), scale: [1, 1, 1] };
}
function Mn(e, t, n, o, s, r) {
  const i = [[o[0], s[0], r[0]], [o[1], s[1], r[1]], [o[2], s[2], r[2]]], a = i[0][0] + i[1][1] + i[2][2], c = Math.acos(Math.max(-1, Math.min(1, (a - 1) / 2)));
  let f = t;
  if (c > 1e-12) {
    let u = [i[2][1] - i[1][2], i[0][2] - i[2][0], i[1][0] - i[0][1]];
    if (De(u) < 1e-9) {
      const l = [[i[0][0] + 1, i[0][1], i[0][2]], [i[1][0], i[1][1] + 1, i[1][2]], [i[2][0], i[2][1], i[2][2] + 1]], h = [0, 1, 2].map((d) => [l[0][d], l[1][d], l[2][d]]);
      u = h.reduce((d, p) => De(p) > De(d) ? p : d, h[0]);
    }
    f = e.rotate(t, yt(u), c * 180 / Math.PI, [0, 0, 0]);
  }
  return De(n) > 0 ? e.translate(f, n) : f;
}
function Po(e) {
  if (e.curve === "line")
    return e.points.length >= 2;
  if (e.curve !== "bspline" || e.points.length < 2)
    return !1;
  const t = e.points[0], n = e.points[e.points.length - 1], o = de(n, t), s = De(o);
  if (s < 1e-12)
    return !1;
  const r = Fe(o, 1 / s);
  return e.points.every((i) => De(Jt(i, t, r)) <= 1e-7 * Math.max(1, s));
}
function bn(e, t) {
  const n = e.topology(t), o = n.faces.map(() => []);
  for (const i of n.edges)
    for (const a of i.faces)
      o[a]?.push(i.index);
  const s = e.bbox(t), r = Math.max(1, ...[0, 1, 2].map((i) => s.max[i] - s.min[i]));
  return { topology: n, faceEdges: o, span: r, tol: 1e-6 * r + 1e-7 };
}
const pi = (e, t) => e.faceEdges[t].flatMap((n) => e.topology.edges[n].points);
function tr(e, t, n, o) {
  let s = 1 / 0, r = -1 / 0;
  for (const i of pi(e, t)) {
    const a = ye(de(i, n), o);
    s = Math.min(s, a), r = Math.max(r, a);
  }
  return [s, r];
}
const Jt = (e, t, n) => {
  const o = de(e, t);
  return de(o, Fe(n, ye(o, n)));
};
function pf(e) {
  if (!e.axis)
    return !1;
  const t = e.axis.origin, n = yt(e.axis.direction);
  return ye(e.normal, Jt(e.point, t, n)) < 0;
}
function E0(e, t, n) {
  const o = oo(n), s = dt(n, o), r = e.map((a) => {
    const c = Jt(a, t, n);
    return De(c) < 1e-12 ? NaN : Math.atan2(ye(c, s), ye(c, o));
  }).filter((a) => !Number.isNaN(a)).sort((a, c) => a - c);
  if (r.length < 3)
    return !1;
  let i = r[0] + 2 * Math.PI - r[r.length - 1];
  for (let a = 1; a < r.length; a++)
    i = Math.max(i, r[a] - r[a - 1]);
  return i < 40 * Math.PI / 180;
}
function S0(e, t, n, o) {
  for (const s of e.faceEdges[t]) {
    const r = e.topology.edges[s];
    if (r.curve === "circle" && r.center && r.radius !== void 0 && Math.abs(ye(de(r.center, n.origin), n.dir) - o) <= e.tol * 10)
      return r.radius;
  }
}
function mf(e) {
  const { topology: t, tol: n } = e, o = t.faces, s = [], r = (c) => {
    const f = df(c.axis.direction), u = c.axis.origin;
    return { dir: f, o: u, found: s.find((l) => Ot(l.dir, f, 1e-6) && De(Jt(u, l.origin, l.dir)) <= n * 100) };
  }, i = [];
  for (const c of o) {
    if (c.surface !== "cylinder" && c.surface !== "cone" || !c.axis)
      continue;
    if (c.surface === "cone" && De(Jt(c.point, c.axis.origin, yt(c.axis.direction))) <= n * 10) {
      i.push(c);
      continue;
    }
    if (!pf(c))
      continue;
    const { dir: f, o: u, found: l } = r(c);
    l ? l.faces.push(c.index) : s.push({ origin: de(u, Fe(f, ye(u, f))), dir: f, faces: [c.index] });
  }
  for (const c of i) {
    const f = r(c).found;
    f && e.faceEdges[c.index].some((u) => t.edges[u].faces.some((l) => f.faces.includes(l))) && f.faces.push(c.index);
  }
  const a = [];
  for (const c of s) {
    const f = [];
    for (const h of c.faces) {
      const d = o[h];
      let [p, m] = tr(e, h, c.origin, c.dir);
      if (d.surface === "cone" && m - p <= n * 10) {
        const M = p, v = S0(e, h, c, M), A = De(Jt(d.normal, [0, 0, 0], c.dir)), S = Math.abs(ye(d.normal, c.dir));
        if (v !== void 0 && S > 1e-9) {
          const w = ye(de(d.point, c.origin), c.dir), T = M + Math.sign(w - M || 1) * v * A / S;
          p = Math.min(M, T), m = Math.max(M, T);
        }
      }
      const b = (M) => {
        for (const S of e.faceEdges[h]) {
          const w = t.edges[S];
          if (w.curve === "circle" && w.center && w.radius !== void 0 && Math.abs(ye(de(w.center, c.origin), c.dir) - M) <= n * 10)
            return w.radius;
        }
        if (d.surface === "cylinder")
          return d.radius;
        let v = 0, A = 0;
        for (const S of pi(e, h))
          Math.abs(ye(de(S, c.origin), c.dir) - M) <= n * 10 && (v += De(Jt(S, c.origin, c.dir)), A++);
        return A ? v / A : 0;
      }, g = d.surface === "cylinder" ? d.radius : b(p), x = d.surface === "cylinder" ? d.radius : b(m), y = f.find((M) => M.kind === d.surface && Math.abs(M.s0 - p) <= n * 10 && Math.abs(M.s1 - m) <= n * 10 && Math.abs(M.r0 - g) <= n * 10 && Math.abs(M.r1 - x) <= n * 10);
      y ? y.faces.push(h) : f.push({ kind: d.surface, faces: [h], s0: p, s1: m, r0: g, r1: x });
    }
    const u = f.filter((h) => E0(h.faces.flatMap((d) => pi(e, d)), c.origin, c.dir));
    u.sort((h, d) => h.s0 - d.s0);
    const l = [];
    for (const h of u) {
      const d = l[l.length - 1];
      d && Math.abs(d[d.length - 1].s1 - h.s0) <= n * 10 ? d.push(h) : l.push([h]);
    }
    for (const h of l) {
      const d = h[0], p = h[h.length - 1], m = (P, F, R) => {
        if (P.kind === "cone" && R <= n * 10)
          return "tip";
        for (const B of P.faces)
          for (const X of e.faceEdges[B]) {
            const j = t.edges[X];
            if (!(j.curve !== "circle" || !j.center || Math.abs(ye(de(j.center, c.origin), c.dir) - F) > n * 10))
              for (const V of j.faces) {
                if (P.faces.includes(V))
                  continue;
                const J = o[V];
                if (J.surface === "plane" && Ot(J.normal, c.dir, 1e-6) && e.faceEdges[V].every((ne) => {
                  const Q = t.edges[ne];
                  return Q.curve === "circle" && Q.center && De(Jt(Q.center, c.origin, c.dir)) <= n * 10 && Math.abs(ye(de(Q.center, c.origin), c.dir) - F) <= n * 10;
                }))
                  return "floor";
              }
          }
        return "open";
      }, b = m(d, d.s0, d.r0), g = m(p, p.s1, p.r1);
      if (b !== "open" && g !== "open")
        continue;
      const x = b === "open" && (g !== "open" ? !0 : d.r0 > p.r1 + n * 10), y = x ? c.dir : Fe(c.dir, -1), M = x ? d.s0 : p.s1, v = Nt(c.origin, Fe(c.dir, M)), S = (x ? h : [...h].reverse()).map((P) => x ? { kind: P.kind, from: P.s0 - M, to: P.s1 - M, r0: P.r0, r1: P.r1 } : { kind: P.kind, from: M - P.s1, to: M - P.s0, r0: P.r1, r1: P.r0 }), w = b === "open" && g === "open", T = p.s1 - d.s0, E = b === "tip" || g === "tip", N = [];
      let C = S;
      const D = (P, F, R) => !!F && P.kind === "cone" && F.kind === "cylinder" && Math.abs((R === "in" ? P.r0 - P.r1 : P.r1 - P.r0) - (P.to - P.from)) <= n * 100 && Math.abs((R === "in" ? P.r1 : P.r0) - F.r0) <= n * 100 && P.to - P.from > n * 100;
      D(C[0], C[1], "in") && (N.push({ at: "mouth", size: C[0].to - C[0].from }), C = C.slice(1));
      const O = C[C.length - 1];
      w && C.length > 1 && D(O, C[C.length - 2], "out") && (N.push({ at: "end", size: O.to - O.from }), C = C.slice(0, -1));
      let I;
      if (C.length >= 2 && C[0].kind === "cone" && C[1].kind === "cylinder" && C[0].r0 > C[0].r1 + n * 10 && C[0].r1 > n * 10 && Math.abs(C[0].r1 - C[1].r0) <= n * 100 && C[0].to - C[0].from > n * 10) {
        const P = C[0], F = P.to - P.from, R = P.r0 * F / (P.r0 - P.r1);
        (w || R <= T + n * 10) && (I = { radius: P.r0, depth: F, angle: 2 * Math.atan2(P.r0 - P.r1, F) * 180 / Math.PI }, C = C.slice(1));
      }
      let k;
      if (E && C.length >= 2) {
        const P = C[C.length - 1], F = C[C.length - 2];
        if (P.kind === "cone" && F.kind === "cylinder" && P.r1 <= n * 10 && P.r0 > n * 10 && Math.abs(P.r0 - F.r0) <= n * 100 && P.to - P.from > n * 10) {
          const R = P.to - P.from;
          k = { radius: P.r0, depth: R, angle: 2 * Math.atan2(P.r0, R) * 180 / Math.PI, at: P.from }, C = C.slice(0, -1);
        }
      }
      const _ = (!E || !!k) && C.length > 0 && C.every((P) => P.kind === "cylinder") && C.every((P, F) => F === 0 || P.r0 < C[F - 1].r0 - n * 10);
      a.push({ faces: h.flatMap((P) => P.faces), mouth: v, dir: y, segments: S, through: w, length: T, tip: E, plain: _, core: C, rims: N, ...I ? { countersink: I } : {}, ...k ? { drillTip: k } : {} });
    }
  }
  return a;
}
function Zi(e, t) {
  const n = oo(t.dir), o = dt(t.dir, n), s = t.segments.map((r) => {
    const i = r.to - r.from, a = r.kind === "cylinder" ? e.cylinder(r.r0, i) : e.cone(Math.max(r.r0, 0), Math.max(r.r1, 0), i);
    return Mn(e, a, Nt(t.mouth, Fe(t.dir, (r.from + r.to) / 2)), n, o, t.dir);
  });
  return s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function gf(e) {
  return e.core.map((t, n) => ({ radius: t.r0, length: Je + (e.through && n === e.core.length - 1 ? e.length + Je : t.to) }));
}
function bf(e, t) {
  const n = oo(t.dir), o = dt(t.dir, n), s = gf(t).map((r) => Mn(e, e.cylinder(r.radius, r.length), Nt(t.mouth, Fe(t.dir, r.length / 2 - Je)), n, o, t.dir));
  if (t.countersink) {
    const r = t.countersink.radius / Math.tan(t.countersink.angle * Math.PI / 360);
    s.push(Mn(e, e.cone(t.countersink.radius, 0, r), Nt(t.mouth, Fe(t.dir, r / 2)), n, o, t.dir)), s.push(Mn(e, e.cylinder(t.countersink.radius, Je), Nt(t.mouth, Fe(t.dir, -Je / 2)), n, o, t.dir));
  }
  return t.drillTip && s.push(Mn(e, e.cone(t.drillTip.radius, 0, t.drillTip.depth), Nt(t.mouth, Fe(t.dir, t.drillTip.at + t.drillTip.depth / 2)), n, o, t.dir)), s.length > 1 ? e.union(s[0], ...s.slice(1)) : s[0];
}
function Ji(e, t) {
  const n = oo(t.dir), o = dt(t.dir, n), s = Zi(e, t), r = t.segments[0].r0, i = Mn(e, e.cylinder(r, Je), Nt(t.mouth, Fe(t.dir, -Je / 2)), n, o, t.dir);
  let a = e.union(s, i);
  if (t.through) {
    const c = t.segments[t.segments.length - 1];
    a = e.union(a, Mn(e, e.cylinder(c.r1, Je), Nt(t.mouth, Fe(t.dir, t.length + Je / 2)), n, o, t.dir));
  }
  return a;
}
const T0 = (e) => `${e.through ? "T" : "B"}|${e.tip ? "P" : ""}|${e.segments.map((t) => `${t.kind[1]}${t.r0.toFixed(4)}/${t.r1.toFixed(4)}@${t.from.toFixed(4)}-${t.to.toFixed(4)}`).join(";")}${e.through ? `|${e.length.toFixed(4)}` : ""}`;
function vc(e, t, n) {
  const { topology: o } = e, s = e.faceEdges[t].map((a) => o.edges[a]).filter((a) => Po(a) && Ot(yt(de(a.points[a.points.length - 1], a.points[0])), n, 1e-6)), r = /* @__PURE__ */ new Set();
  for (const a of s)
    for (const c of a.faces)
      c !== t && r.add(c);
  const i = [...r];
  if (i.length === 2 && i.every((a) => o.faces[a].surface === "plane"))
    return [i[0], i[1]];
}
function $c(e, t, n, o, s) {
  const r = dt(t, o);
  if (De(r) < 1e-9)
    return;
  const i = ye(t, de(e, s)), a = ye(o, de(n, s)), c = ye(t, o), f = 1 - c * c, u = (i - c * a) / f, l = (a - c * i) / f;
  return Nt(s, Nt(Fe(t, u), Fe(o, l)));
}
function A0(e, t) {
  const n = e.topology.faces[t], o = e.tol * 10;
  if (n.surface === "cylinder" && n.axis && n.radius) {
    const s = yt(n.axis.direction), r = n.axis.origin, i = n.radius, a = vc(e, t, s);
    if (!a)
      return;
    const [c, f] = a.map((M) => e.topology.faces[M]), u = ye(de(r, c.point), c.normal), l = ye(de(r, f.point), f.normal);
    if (Math.abs(Math.abs(u) - i) > o || Math.abs(Math.abs(l) - i) > o || !Ot(dt(c.normal, f.normal), s, 1e-4) && De(dt(c.normal, f.normal)) > 1e-9)
      return;
    const h = $c(c.point, c.normal, f.point, f.normal, r);
    if (!h)
      return;
    const d = de(r, Fe(c.normal, u)), p = de(r, Fe(f.normal, l));
    if (De(Jt(h, r, s)) < 1e-9)
      return;
    const m = Nt(r, Fe(yt(Jt(h, r, s)), i)), [b, g] = tr(e, t, r, s), x = (M) => de(M, Fe(s, ye(de(M, r), s))), y = x(h);
    return { kind: "fillet", face: t, size: i, corner: y, dir: s, s0: b, s1: g, convex: !pf(n), points: [y, x(d), x(p)], arcMiddle: x(m) };
  }
  if (n.surface === "plane") {
    const s = e.faceEdges[t].map((w) => e.topology.edges[w]).filter(Po);
    if (s.length !== 4)
      return;
    const r = [...s].sort((w, T) => T.length - w.length), i = yt(de(r[0].points[r[0].points.length - 1], r[0].points[0])), a = vc(e, t, i);
    if (!a)
      return;
    const [c, f] = a.map((w) => e.topology.faces[w]);
    if (Ot(c.normal, n.normal, 1e-6) || Ot(f.normal, n.normal, 1e-6))
      return;
    const u = r[0].points[0], l = $c(c.point, c.normal, f.point, f.normal, u);
    if (!l)
      return;
    const h = (w) => {
      const T = s.find((E) => E.faces.includes(w) && Ot(yt(de(E.points[E.points.length - 1], E.points[0])), i, 1e-6));
      return T ? T.points[0] : void 0;
    }, d = h(a[0]), p = h(a[1]);
    if (!d || !p)
      return;
    const m = (w) => de(w, Fe(i, ye(de(w, u), i))), b = m(l), g = m(d), x = m(p), y = De(de(g, b)), M = De(de(x, b)), v = ye(n.normal, de(b, g)) > 0, [A, S] = tr(e, t, u, i);
    return { kind: "chamfer", face: t, size: Math.min(y, M), ...Math.abs(y - M) > o ? { size2: Math.max(y, M) } : {}, corner: b, dir: i, s0: A, s1: S, convex: v, points: [b, g, x] };
  }
}
function Ec(e, t) {
  const n = t.points[0], o = t.dir, s = ye(dt(de(t.points[1], n), de(t.points[2], n)), o), [r, i] = s >= 0 ? [t.points[1], t.points[2]] : [t.points[2], t.points[1]], a = yt(de(r, n)), c = yt(dt(o, a)), f = (p) => [ye(de(p, n), a), ye(de(p, n), c)], u = f(r), l = f(i), h = t.arcMiddle ? [{ kind: "line", to: u }, { kind: "arc", via: f(t.arcMiddle), to: l }, { kind: "line", to: [0, 0] }] : [{ kind: "line", to: u }, { kind: "line", to: l }, { kind: "line", to: [0, 0] }], d = e.profile.path([0, 0], h);
  return Mn(e, e.extrude(d, t.s1 - t.s0), Nt(n, Fe(o, t.s0)), a, c, o);
}
const go = (e, t, n) => Math.hypot(e[0] - t[0], e[1] - t[1]) <= n;
function nr(e) {
  if (e.kind === "circle")
    return Math.PI * e.radius * e.radius;
  let t = 0;
  const n = e.points.length;
  for (let o = 0; o < n; o++) {
    const s = e.points[o], r = e.points[(o + 1) % n], i = e.bulges[o] ?? 0;
    if (t += (s[0] * r[1] - r[0] * s[1]) / 2, i) {
      const a = Math.hypot(r[0] - s[0], r[1] - s[1]), c = 4 * Math.atan(Math.abs(i)), f = a / (2 * Math.sin(c / 2));
      t += Math.sign(i) * f * f / 2 * (c - Math.sin(c));
    }
  }
  return t;
}
function dr(e) {
  if (e.kind === "circle")
    return e;
  let t = e.points, n = e.bulges;
  if (nr(e) < 0) {
    const s = t.length;
    t = [...t].reverse(), n = t.map((r, i) => -(e.bulges[(s - 2 - i + s) % s] ?? 0));
  }
  let o = 0;
  return t.forEach((s, r) => {
    const i = t[o];
    (s[0] < i[0] - 1e-7 || Math.abs(s[0] - i[0]) <= 1e-7 && s[1] < i[1]) && (o = r);
  }), { kind: "outline", points: [...t.slice(o), ...t.slice(0, o)], bulges: [...n.slice(o), ...n.slice(0, o)] };
}
function xs(e, t, n) {
  return e.kind !== t.kind ? !1 : e.kind === "circle" && t.kind === "circle" ? go(e.center, t.center, n) && Math.abs(e.radius - t.radius) <= n : e.kind !== "outline" || t.kind !== "outline" || e.points.length !== t.points.length ? !1 : e.points.every((o, s) => go(o, t.points[s], n) && Math.abs((e.bulges[s] ?? 0) - (t.bulges[s] ?? 0)) <= 1e-6);
}
function yf(e) {
  if (e.kind === "circle")
    return Array.from({ length: 64 }, (o, s) => [e.center[0] + e.radius * Math.cos(s * Math.PI / 32), e.center[1] + e.radius * Math.sin(s * Math.PI / 32)]);
  const t = [], n = e.points.length;
  for (let o = 0; o < n; o++) {
    const s = e.points[o], r = e.points[(o + 1) % n], i = e.bulges[o] ?? 0;
    if (t.push(s), !i)
      continue;
    const a = 4 * Math.atan(i), c = Math.hypot(r[0] - s[0], r[1] - s[1]), f = c / (2 * Math.sin(Math.abs(a) / 2)), u = [(s[0] + r[0]) / 2, (s[1] + r[1]) / 2], l = -(r[1] - s[1]) / c, h = (r[0] - s[0]) / c, d = f * Math.cos(Math.abs(a) / 2) * Math.sign(a), p = [u[0] + l * d, u[1] + h * d], m = Math.atan2(s[1] - p[1], s[0] - p[0]);
    for (let b = 1; b < 16; b++) {
      const g = m + a * b / 16;
      t.push([p[0] + f * Math.cos(g), p[1] + f * Math.sin(g)]);
    }
  }
  return t;
}
function I0(e, t) {
  let n = !1;
  for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
    const r = t[o], i = t[s];
    r[1] > e[1] != i[1] > e[1] && e[0] < (i[0] - r[0]) * (e[1] - r[1]) / (i[1] - r[1]) + r[0] && (n = !n);
  }
  return n;
}
function Sc(e, t) {
  if (e.kind === "circle")
    return [...e.center];
  const n = yf(dr(e));
  let o = 0, s = -1;
  for (let f = 0; f < n.length; f++) {
    const u = n[f], l = n[(f + 1) % n.length], h = Math.hypot(l[0] - u[0], l[1] - u[1]);
    h > s && (s = h, o = f);
  }
  const r = n[o], i = n[(o + 1) % n.length], a = s, c = Math.max(t * 100, Math.min(a * 0.01, 0.01));
  return [(r[0] + i[0]) / 2 - (i[1] - r[1]) / a * c, (r[1] + i[1]) / 2 + (i[0] - r[0]) / a * c];
}
const mi = (e, t) => t.kind === "circle" ? Math.hypot(e[0] - t.center[0], e[1] - t.center[1]) < t.radius : I0(e, yf(t)), Tc = (e, t) => t.some((n) => mi(e, n.outer) && !n.inner.some((o) => mi(e, o)));
function wf(e, t, n, o, s) {
  const { topology: r } = e, i = (u) => [ye(u, n), ye(u, o)], a = [], c = [];
  for (const u of e.faceEdges[t]) {
    const l = r.edges[u], h = l.points;
    if (l.curve === "circle" && l.center && l.radius !== void 0) {
      if (l.closed) {
        c.push({ kind: "circle", center: i(l.center), radius: l.radius });
        continue;
      }
      const d = i(l.center), p = i(h[0]), m = i(h[h.length - 1]), b = i(h[Math.floor(h.length / 2)]), g = (A) => Math.atan2(A[1] - d[1], A[0] - d[0]), x = (A) => (A % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), y = x(g(m) - g(p)), v = x(g(b) - g(p)) < y ? y : -(2 * Math.PI - y);
      a.push({ a: p, b: m, bulge: Math.tan(v / 4) });
    } else if (Po(l))
      a.push({ a: i(h[0]), b: i(h[h.length - 1]), bulge: 0 });
    else
      throw new Error($`its section holds a ${l.curve} curve, which an outline cannot hold`);
  }
  const f = /* @__PURE__ */ new Set();
  for (let u = 0; u < a.length; u++) {
    if (f.has(u))
      continue;
    f.add(u);
    const l = [a[u].a], h = [a[u].bulge];
    let d = a[u].b;
    for (let p = 0; p < a.length && !go(d, l[0], s * 100); p++) {
      let m = -1, b = !1;
      for (let x = 0; x < a.length && m < 0; x++)
        f.has(x) || (go(a[x].a, d, s * 100) ? m = x : go(a[x].b, d, s * 100) && (m = x, b = !0));
      if (m < 0)
        throw new Error($("its section does not close"));
      f.add(m);
      const g = a[m];
      l.push(b ? g.b : g.a), h.push(b ? -g.bulge : g.bulge), d = b ? g.a : g.b;
    }
    if (!go(d, l[0], s * 100))
      throw new Error($("its section does not close"));
    c.push(dr({ kind: "outline", points: l, bulges: h }));
  }
  return c;
}
function Ms(e, t, n, o, s) {
  let r;
  if (t.kind === "circle")
    r = e.profile.translate(e.profile.circle(t.radius), t.center);
  else {
    const i = dr(t), a = i.points, c = a.length, f = [];
    for (let u = 0; u < c; u++) {
      const l = a[u], h = a[(u + 1) % c], d = i.bulges[u] ?? 0;
      if (!d) {
        f.push({ kind: "line", to: h });
        continue;
      }
      const p = 4 * Math.atan(d), m = Math.hypot(h[0] - l[0], h[1] - l[1]), b = m / (2 * Math.sin(Math.abs(p) / 2)), g = [(l[0] + h[0]) / 2, (l[1] + h[1]) / 2], x = -(h[1] - l[1]) / m, y = (h[0] - l[0]) / m, M = b * Math.cos(Math.abs(p) / 2) * Math.sign(p), v = [g[0] + x * M, g[1] + y * M], A = Math.atan2(l[1] - v[1], l[0] - v[0]) + p / 2;
      f.push({ kind: "arc", via: [v[0] + b * Math.cos(A), v[1] + b * Math.sin(A)], to: h });
    }
    r = e.profile.path(a[0], f);
  }
  return Mn(e, e.extrude(r, s), Fe(n.d, o), n.u, n.v, n.d);
}
function k0(e, t, n) {
  let o = t;
  const s = [];
  for (let r = 0; r < 12; r++) {
    const i = bn(e, o), { topology: a, tol: c } = i, f = e.volume(o);
    let u = !1;
    for (const l of a.faces) {
      if (l.surface !== "plane" || Math.abs(ye(l.normal, n)) > 1e-6)
        continue;
      const h = yt(l.normal), d = ye(l.point, h), p = /* @__PURE__ */ new Set();
      for (const w of i.faceEdges[l.index])
        for (const T of a.edges[w].faces)
          T !== l.index && p.add(T);
      if (!p.size)
        continue;
      const m = [...p];
      if (!m.every((w) => {
        const T = a.faces[w];
        return T.surface === "plane" ? Math.abs(ye(T.normal, h)) < 1e-6 : T.surface === "cylinder" && T.axis ? Ot(T.axis.direction, h, 1e-6) : !1;
      }))
        continue;
      const g = m.map((w) => tr(i, w, [0, 0, 0], h)), x = g.every(([w, T]) => w >= d - c * 10 && T > d + c * 10), y = !x && g.every(([w, T]) => T <= d + c * 10 && w < d - c * 10);
      if (!x && !y)
        continue;
      const { u: M, v } = gi(i, h);
      let A;
      try {
        A = wf(i, l.index, M, v, c);
      } catch {
        continue;
      }
      if (A.length !== 1)
        continue;
      const S = A[0];
      if (x) {
        const w = Math.min(...g.map(([, E]) => E)), T = w - d;
        if (!(T > c * 10))
          continue;
        try {
          const E = Ms(e, S, { d: h, u: M, v }, d, T), N = Ms(e, S, { d: h, u: M, v }, d, T + Je), C = e.union(o, E);
          if (!Rt(e, e.subtract(C, N), o).same)
            continue;
          o = C, s.push({ kind: "pocket", frame: { d: h, u: M, v }, loop: S, from: w, distance: T }), u = !0;
          break;
        } catch (E) {
          if (Oe(E))
            throw E;
          continue;
        }
      } else {
        const w = Math.max(...g.map(([N]) => N)), T = d - w;
        if (!(T > c * 10))
          continue;
        let E = 1 / 0;
        for (const N of a.edges)
          for (const C of N.points)
            E = Math.min(E, ye(C, h));
        if (w <= E + c * 10)
          continue;
        try {
          const N = Ms(e, S, { d: h, u: M, v }, w, T);
          if (e.volume(N) >= 0.5 * f)
            continue;
          const C = Ms(e, S, { d: h, u: M, v }, w, T + Je), D = e.subtract(o, C);
          if (!Rt(e, e.union(D, N), o).same)
            continue;
          o = D, s.push({ kind: "boss", frame: { d: h, u: M, v }, loop: S, from: w, distance: T }), u = !0;
          break;
        } catch (N) {
          if (Oe(N))
            throw N;
          continue;
        }
      }
    }
    if (!u)
      break;
  }
  return { base: o, features: s };
}
function Ac(e, t, n, o, s, r, i) {
  const [, a] = e.splitByPlane(t, n, r), c = bn(e, a), { topology: f } = c, u = [];
  for (const l of f.faces) {
    if (l.surface !== "plane" || ye(l.normal, n) < 1 - 1e-9 || Math.abs(ye(l.point, n) - r) > i * 10)
      continue;
    const h = wf(c, l.index, o, s, i);
    h.length && (h.sort((d, p) => Math.abs(nr(p)) - Math.abs(nr(d))), u.push({ outer: h[0], inner: h.slice(1) }));
  }
  return u;
}
function vs(e, t, n) {
  return e.topology.faces.map((o) => n.has(o.index) ? "wall" : o.surface === "plane" ? Ot(o.normal, t, 1e-7) ? "cap" : Math.abs(ye(o.normal, t)) < 1e-7 ? "wall" : "blend" : (o.surface === "cylinder" || o.surface === "extrusion") && o.axis && Ot(o.axis.direction, t, 1e-7) ? "wall" : o.surface === "cylinder" ? "blend" : "other");
}
function Ic(e) {
  const t = [], n = (o) => {
    const s = df(o);
    t.some((r) => Ot(r, s, 1e-7)) || t.push(s);
  };
  for (const o of e.topology.faces)
    o.surface === "plane" && n(o.normal);
  for (const o of e.topology.faces)
    o.surface === "cylinder" && o.axis && n(o.axis.direction);
  return t.slice(0, 24);
}
function $s(e, t, n) {
  const o = [];
  return e.topology.faces.forEach((s, r) => {
    if (n[r] === "cap") {
      const i = ye(s.point, t);
      o.some((a) => Math.abs(a - i) <= e.tol * 10) || o.push(i);
    }
  }), o.sort((s, r) => s - r);
}
function gi(e, t) {
  const n = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], o = n.findIndex((i) => Ot(i, t, 1e-9));
  if (o >= 0) {
    const i = n[(o + 1) % 3];
    return { u: i, v: dt(t, i) };
  }
  let s;
  for (const i of e.topology.faces)
    i.surface === "plane" && Math.abs(ye(i.normal, t)) < 1e-7 && (!s || i.area > s.area) && (s = i);
  const r = s ? yt(dt(s.normal, t)) : oo(t);
  return { u: r, v: dt(t, r) };
}
function xf(e, t) {
  let n = t.slice(0, 36);
  for (let o = 2; e.used.has(n); o++)
    n = `${t.slice(0, 32)}_${o}`;
  return e.used.add(n), n;
}
function cn(e, t, n) {
  const o = xf(e, t);
  return e.parameters[o] = { expression: Ao(n), unit: "mm" }, o;
}
function kc(e, t, n) {
  const o = Math.abs(n - Math.round(n * 10) / 10) < 1e-3 ? Math.round(n * 10) / 10 : n, s = xf(e, t);
  return e.parameters[s] = { expression: `${ue(o)} deg`, unit: "deg" }, s;
}
function N0(e, t) {
  const n = (o) => {
    if (o.kind === "circle")
      return { kind: "circle", id: ge(), center: [o.center[0], t ? -o.center[1] : o.center[1]], radius: o.radius, segments: 64 };
    const s = o.points.map((a) => [a[0], t ? -a[1] : a[1]]), r = o.bulges.map((a) => t ? -a : a), i = dr({ kind: "outline", points: s, bulges: r });
    return { kind: "outline", id: ge(), points: i.points.map((a) => [a[0], a[1]]), bulges: [...i.bulges] };
  };
  return e.length === 1 ? n(e[0]) : { kind: "region", id: ge(), loops: e.map(n) };
}
function Kn(e, t, n, o, s, r, i, a = !1) {
  const c = ge(), f = ge(), { d: u, u: l, v: h } = s, d = N0(o, a);
  e.sketches[c] = { version: 1, id: c, name: t, plane: "XY", profile: d };
  const p = a ? Fe(u, -1) : u, m = a ? Fe(h, -1) : h;
  return e.nodes[f] = { id: f, name: t, color: n, transform: qi(Fe(u, r), l, m, p), kind: "extrusion", featureVersion: 1, sketchId: c, distance: i, symmetric: !1 }, f;
}
function Dn(e, t, n, o, s) {
  if (s.length === 1)
    return s[0];
  const r = ge();
  return e.nodes[r] = { id: r, name: t, color: n, transform: Ze(), kind: "boolean", operation: o, inputs: s }, r;
}
function P0(e, t, n, o, s, r) {
  const i = ge(), a = ge(), c = oo(o.dir), f = dt(o.dir, c);
  return e.sketches[i] = { version: 1, id: i, name: t, plane: "XY", profile: { kind: "circle", id: ge(), radius: s, segments: 64 } }, e.nodes[a] = { id: a, name: t, color: n, transform: qi(de(o.mouth, Fe(o.dir, Je)), c, f, o.dir), kind: "extrusion", featureVersion: 1, sketchId: i, distance: r, symmetric: !1 }, a;
}
function Nc(e, t, n, o, s, r, i, a, c, f, u) {
  const l = s === "tip" ? -0.02 : -0.1;
  let h = s === "tip" ? e.drillTipSketch : e.countersinkSketch;
  h || (h = ge(), e.sketches[h] = { version: 1, id: h, name: s === "tip" ? $("Drill point cone") : $("Countersink cone"), plane: "XZ", profile: { kind: "outline", id: ge(), points: [[0, l], [1, l], [1, 0], [0, 1]], bulges: [0, 0, 0, 0] } }, s === "tip" ? e.drillTipSketch = h : e.countersinkSketch = h);
  const d = ge(), p = oo(o.dir), m = dt(o.dir, p), b = { ...qi(r, p, m, o.dir), scale: [i, i, a] };
  e.nodes[d] = { id: d, name: t, color: n, transform: b, kind: "revolution", featureVersion: 1, sketchId: h, angle: 360, axisOffset: 0 };
  const g = `(${c} / 2) / (1 mm)`, x = `(${c} / (2 * tan(${f} / 2))) / (1 mm)`;
  return e.bindings.push({ nodeId: d, property: "scaleX", expression: g }, { nodeId: d, property: "scaleY", expression: g }, { nodeId: d, property: "scaleZ", expression: x }), u && ["positionX", "positionY", "positionZ"].forEach((y, M) => {
    Math.abs(o.dir[M]) > 1e-12 && e.bindings.push({ nodeId: d, property: y, expression: `${Ao(o.mouth[M])} + ${ue(o.dir[M])} * ${u}` });
  }), d;
}
function dn(e) {
  if (e.kind === "circle")
    return $`circle Ø${ue(e.radius * 2)} mm`;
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
      return $`rectangle ${ue(Math.hypot(...o[0]))} × ${ue(Math.hypot(...o[1]))} mm`;
  }
  return n ? $`outline of ${t - n} straight sides and ${n} arcs` : $`outline of ${t} sides`;
}
function _0(e) {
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
function C0(e, t, n) {
  if (typeof e.removeFillets != "function")
    return;
  const o = [];
  for (const p of n.topology.faces)
    if (p.surface === "cylinder" && p.radius)
      o.push({ point: p.point, radius: p.radius, surface: p.surface });
    else if (p.surface !== "plane" && p.surface !== "cylinder") {
      let m = 1 / 0;
      const b = [];
      for (const g of n.faceEdges[p.index]) {
        const x = n.topology.edges[g];
        x.curve === "circle" && x.radius !== void 0 && (!x.closed && x.radius < m ? m = x.radius : x.closed && b.push(x.radius));
      }
      if (!Number.isFinite(m) && b.length >= 2) {
        const g = Math.max(...b) - Math.min(...b);
        g > n.tol * 10 && (m = g);
      }
      Number.isFinite(m) && m > n.tol * 10 && o.push({ point: p.point, radius: m, surface: p.surface });
    }
  if (!o.length)
    return;
  let s;
  try {
    s = e.removeFillets(t, void 0, { partial: !0 });
  } catch (p) {
    if (Oe(p))
      throw p;
    return;
  }
  if (!e.isValid(s) || Rt(e, s, t).same)
    return;
  const r = bn(e, s), i = Math.max(n.tol * 20, 1e-4), a = o.filter((p) => !r.topology.faces.some((m) => m.surface === p.surface && m.radius !== void 0 && Math.abs(m.radius - p.radius) <= i)), c = a.length ? a : o, f = (p) => {
    const m = p.points[0], b = p.points[p.points.length - 1];
    return p.points.length <= 2 || Po(p) ? [(m[0] + b[0]) / 2, (m[1] + b[1]) / 2, (m[2] + b[2]) / 2] : p.points[Math.floor(p.points.length / 2)];
  }, u = n.topology.edges.map((p) => ({ a: p.points[0], b: p.points[p.points.length - 1], mid: f(p), curve: p.curve, center: p.center, radius: p.radius })), l = (p, m) => De(de(p, m)) <= i, h = (p) => {
    const m = p.points[0], b = p.points[p.points.length - 1], g = f(p);
    return u.some((x) => p.curve === "circle" && x.curve === "circle" && p.center && x.center && p.radius !== void 0 && x.radius !== void 0 && p.closed ? l(p.center, x.center) && Math.abs(p.radius - x.radius) <= i : l(g, x.mid) && (l(m, x.a) && l(b, x.b) || l(m, x.b) && l(b, x.a)));
  }, d = [];
  for (const p of r.topology.edges) {
    if (!p.points.length || h(p))
      continue;
    const m = p.points[0], b = p.points[p.points.length - 1], g = f(p);
    let x = c[0], y = 1 / 0;
    for (const M of c) {
      const v = Math.min(De(de(g, M.point)), De(de(m, M.point)), De(de(b, M.point)));
      v < y && (y = v, x = M);
    }
    d.push({ radius: x.radius, a: m, b, mid: g, curve: p.curve, ...p.center ? { center: p.center } : {}, ...p.radius !== void 0 ? { edgeRadius: p.radius } : {} });
  }
  return d.length ? { sharp: s, edges: d } : void 0;
}
function O0(e, t, n, o, s, r, i, a, c, f) {
  const u = /* @__PURE__ */ new Map();
  for (const b of o) {
    const g = b.radius.toFixed(4);
    u.set(g, [...u.get(g) ?? [], b]);
  }
  let l = n, h = f;
  const d = [], p = [], m = (b, g) => De(de(b, g)) <= c * 20;
  for (const b of u.values()) {
    const g = b[0].radius, x = i.lower(Io(t, l), l, !0), y = e.topology(x), M = [];
    for (const S of b) {
      const w = y.edges.filter((T) => {
        if (!T.points.length)
          return !1;
        if (S.curve === "circle" && S.center && S.edgeRadius !== void 0)
          return T.curve === "circle" && !!T.center && T.radius !== void 0 && m(T.center, S.center) && Math.abs(T.radius - S.edgeRadius) <= c * 20;
        const E = T.points[0], N = T.points[T.points.length - 1], C = T.points.length <= 2 || Po(T) ? [(E[0] + N[0]) / 2, (E[1] + N[1]) / 2, (E[2] + N[2]) / 2] : T.points[Math.floor(T.points.length / 2)];
        return m(C, S.mid) && (m(E, S.a) && m(N, S.b) || m(E, S.b) && m(N, S.a));
      });
      if (!w.length)
        throw new Error($`the edge of a ${"fillet"} was not found on the rebuilt part`);
      for (const T of w) {
        const E = rr(y, T.index);
        if (!E.reference)
          throw new Error($`an edge of a ${"fillet"} has no stable name on the rebuilt part`);
        M.some((N) => JSON.stringify(N) === JSON.stringify(E.reference)) || M.push(E.reference);
      }
    }
    const v = cn(t, a(`fillet${++h}_r`), g), A = ge();
    t.nodes[A] = { id: A, name: $`Fillet R${ue(g)}`, color: r, transform: Ze(), kind: "exact-feature", featureVersion: 1, source: l, operation: "fillet", size: v, edges: { references: M } }, l = A, d.push(A), p.push({ body: s, kind: "fillet", label: $`R${ue(g)} mm on ${M.length} edges`, parameters: [v], outcome: "rebuilt" });
  }
  return { root: l, ids: d, features: p };
}
function F0(e, t, n, o, s, r, i) {
  const a = bn(e, t), c = a.topology.faces.length, f = [], u = (z, G) => {
    const te = ge();
    return { root: te, nodes: { [te]: { id: te, name: n, color: o, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, t, n) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: n, kind: "imported", label: $("the whole body, as imported"), parameters: [], outcome: "imported", reason: z }], body: { name: n, outcome: "imported", faces: c, leftover: c, reason: z, ...G ? { difference: G } : {} }, exactFeatures: [] };
  };
  if (c > di)
    return u($`it has ${c} faces; features are recognised in parts of up to ${di}`);
  const l = (z) => i + z, h = performance.now() + M0, d = [], p = [], m = [];
  for (const z of mf(a))
    try {
      m.push({ hole: z, fill: Zi(e, z), cutter: z.plain && !z.rims.length ? bf(e, z) : Ji(e, z) });
    } catch (G) {
      if (Oe(G))
        throw G;
      p.push({ hole: z, reason: G instanceof Error ? G.message : String(G) });
    }
  const b = (z) => {
    try {
      return Rt(e, e.subtract(e.union(t, ...z.map((G) => G.fill)), ...z.map((G) => G.cutter)), t).same;
    } catch (G) {
      if (Oe(G))
        throw G;
      return !1;
    }
  };
  if (m.length && b(m))
    d.push(...m);
  else
    for (const z of m) {
      if (performance.now() > h) {
        p.push({ hole: z.hole, reason: $("not checked: the time for recognising this body ran out") });
        continue;
      }
      b([z]) ? d.push(z) : p.push({ hole: z.hole, reason: $("cutting it again does not give the imported shape (something else lies along its line)") });
    }
  let g = t;
  if (d.length)
    try {
      g = e.union(t, ...d.map((z) => z.fill));
    } catch (z) {
      if (Oe(z))
        throw z;
      d.length = 0, g = t;
    }
  const x = d.length ? bn(e, g) : a;
  let y, M = $("no flat faces to extrude from"), v = [], A = g, S = [], w = [];
  const T = Ic(x).map((z) => {
    const G = vs(x, z, /* @__PURE__ */ new Set());
    return { d: z, roles: G, others: G.filter((te) => te === "other").length, blends: G.filter((te) => te === "blend").length, levels: $s(x, z, G).length };
  }).sort((z, G) => z.others - G.others || z.blends - G.blends || z.levels - G.levels);
  for (const z of T.slice(0, 4)) {
    const G = k0(e, g, z.d), te = G.features.length ? G.base : g, Z = G.features.length ? bn(e, te) : x, ie = G.features.length ? vs(Z, z.d, /* @__PURE__ */ new Set()) : z.roles, xe = ie.filter((ce) => ce === "other").length;
    if (xe) {
      M = $`${xe} of its faces are neither flat nor cylinders along one direction`;
      continue;
    }
    const Ie = [];
    let Ve = 0;
    if (ie.forEach((ce, Ye) => {
      if (ce !== "blend")
        return;
      const he = A0(Z, Ye);
      he ? Ie.push(he) : Ve++;
    }), Ve) {
      M = $`${Ve} of its faces are curved or sloped in a way not recognised (not a fillet or chamfer of a straight edge between two flat faces)`;
      continue;
    }
    let Le = te;
    if (Ie.length)
      try {
        const ce = Ie.filter((he) => he.convex).map((he) => Ec(e, he)), Ye = Ie.filter((he) => !he.convex).map((he) => Ec(e, he));
        ce.length && (Le = e.union(Le, ...ce)), Ye.length && (Le = e.subtract(Le, ...Ye));
      } catch (ce) {
        if (Oe(ce))
          throw ce;
        M = $`its fillets and chamfers could not be filled to sharp edges: ${ce instanceof Error ? ce.message : String(ce)}`;
        continue;
      }
    const q = Ie.length ? bn(e, Le) : Z, ee = vs(q, z.d, /* @__PURE__ */ new Set()), pe = ee.filter((ce) => ce !== "cap" && ce !== "wall").length;
    if (pe) {
      M = $`${pe} of its faces remain after filling its fillets and chamfers (corners where roundings meet)`;
      continue;
    }
    const le = $s(q, z.d, ee);
    if (le.length < 2) {
      M = $("it has no flat faces across the direction to extrude along");
      continue;
    }
    if (le.length - 1 > _r) {
      M = $`it has ${le.length - 1} levels; at most ${_r} are recognised`;
      continue;
    }
    const { u: $e, v: Re } = gi(q, z.d);
    try {
      const ce = le.slice(0, -1).map((Ye, he) => Ac(e, Le, z.d, $e, Re, (Ye + le[he + 1]) / 2, q.tol));
      y = { d: z.d, u: $e, v: Re, levels: le, slabs: ce }, v = Ie, A = Le, S = G.features;
      break;
    } catch (ce) {
      if (Oe(ce))
        throw ce;
      M = ce instanceof Error ? ce.message : String(ce);
    }
  }
  if (!y) {
    const z = C0(e, g, x);
    if (z) {
      const G = bn(e, z.sharp), te = Ic(G).map((Z) => {
        const ie = vs(G, Z, /* @__PURE__ */ new Set());
        return { d: Z, roles: ie, others: ie.filter((xe) => xe === "other").length, blends: ie.filter((xe) => xe === "blend").length, levels: $s(G, Z, ie).length };
      }).sort((Z, ie) => Z.others - ie.others || Z.blends - ie.blends || Z.levels - ie.levels);
      for (const Z of te.slice(0, 4)) {
        if (Z.others || Z.blends)
          continue;
        const ie = $s(G, Z.d, Z.roles);
        if (ie.length < 2 || ie.length - 1 > _r)
          continue;
        const { u: xe, v: Ie } = gi(G, Z.d);
        try {
          const Ve = ie.slice(0, -1).map((Le, q) => Ac(e, z.sharp, Z.d, xe, Ie, (Le + ie[q + 1]) / 2, G.tol));
          y = { d: Z.d, u: xe, v: Ie, levels: ie, slabs: Ve }, v = [], A = z.sharp, S = [], w = z.edges;
          break;
        } catch (Ve) {
          if (Oe(Ve))
            throw Ve;
        }
      }
    }
  }
  const E = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: r }, N = Math.max(a.tol * 100, 1e-5);
  let C, D = [];
  if (y)
    try {
      const z = D0(E, y, n, o, N, l), G = s.lower(Io(E, z.root), z.root, !1), te = Rt(e, G, A);
      te.same ? (C = z.root, D = z.features.map((Z) => ({ ...Z, body: n }))) : M = $`its outlines rebuilt differ from it (volume ${te.volume.toExponential(1)}, box ${ue(te.box)} mm)`;
    } catch (z) {
      if (Oe(z))
        throw z;
      M = z instanceof Error ? z.message : String(z);
    }
  let O = [], I = [];
  if (C && (v.length || w.length))
    try {
      if (v.length) {
        const z = R0(e, E, C, v, n, o, s, l, N);
        C = z.root, O = z.ids, I = z.features;
      }
      if (w.length) {
        const z = I.filter((te) => te.kind === "fillet").length, G = O0(e, E, C, w, n, o, s, l, N, z);
        C = G.root, O = [...O, ...G.ids], I = [...I, ...G.features];
      }
    } catch (z) {
      if (Oe(z))
        throw z;
      M = $`its fillets and chamfers could not be placed on the rebuilt edges: ${z instanceof Error ? z.message : String(z)}`, C = void 0, D = [], O = [], I = [];
    }
  if (C && S.length) {
    let z = D.filter((te) => te.kind === "boss").length, G = D.filter((te) => te.kind === "pocket").length;
    for (let te = S.length - 1; te >= 0; te--) {
      const Z = S[te];
      if (Z.kind === "boss") {
        z++;
        const ie = cn(E, l(`boss${z}_height`), Z.distance), xe = Kn(E, `${$("Boss")} ${z}`, o, [Z.loop], Z.frame, Z.from, ie);
        C = Dn(E, $("Base and bosses"), o, "union", [C, xe]), D.push({ body: n, kind: "boss", label: $`${dn(Z.loop)}, ${ue(Z.distance)} mm high, from ${ue(Z.from)} mm`, parameters: [ie], outcome: "rebuilt" });
      } else {
        G++;
        const ie = cn(E, l(`pocket${G}_depth`), Z.distance), xe = Kn(E, `${$("Pocket")} ${G}`, o, [Z.loop], Z.frame, Z.from + Je, `${ie} + ${Ao(Je)}`, !0);
        C = Dn(E, $("Pockets and cut-outs"), o, "subtract", [C, xe]), D.push({ body: n, kind: "pocket", label: $`${dn(Z.loop)}, ${ue(Z.distance)} mm deep, from the side`, parameters: [ie], outcome: "rebuilt" });
      }
    }
  }
  const k = ge();
  if (!C) {
    for (const z of Object.keys(E.nodes))
      delete E.nodes[z];
    for (const z of Object.keys(E.sketches))
      delete E.sketches[z];
    for (const z of Object.keys(E.parameters))
      delete E.parameters[z], r.delete(z);
    E.bindings.length = 0, E.drillTipSketch = void 0, E.countersinkSketch = void 0, E.nodes[k] = { id: k, name: d.length ? $`${n} (imported shape, holes filled)` : $`${n} (imported shape)`, color: o, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, g, n) }, C = k;
  }
  const _ = { nodes: new Set(Object.keys(E.nodes)), sketches: new Set(Object.keys(E.sketches)), parameters: new Set(Object.keys(E.parameters)), bindings: E.bindings.length };
  let P = bi(e, E, d.map((z) => z.hole), p, n, o, l), F = !1, R = P.cutters.length ? Dn(E, n, o, "subtract", [C, ...P.cutters]) : C;
  if (P.rims.length)
    try {
      const z = Mf(e, E, R, P.rims, n, o, s, N);
      R = z.root, O = [...O, ...z.ids];
    } catch (z) {
      if (Oe(z))
        throw z;
      for (const G of Object.keys(E.nodes))
        _.nodes.has(G) || delete E.nodes[G];
      for (const G of Object.keys(E.sketches))
        _.sketches.has(G) || delete E.sketches[G];
      for (const G of Object.keys(E.parameters))
        _.parameters.has(G) || (delete E.parameters[G], r.delete(G));
      E.bindings.length = _.bindings, E.drillTipSketch = void 0, E.countersinkSketch = void 0, P = bi(e, E, d.map((G) => G.hole), p, n, o, l, !0), F = !0, R = P.cutters.length ? Dn(E, n, o, "subtract", [C, ...P.cutters]) : C;
    }
  const B = P.features;
  R === C && E.nodes[R] && (E.nodes[R] = { ...E.nodes[R], name: n });
  const X = (z) => Rt(e, s.lower(Io(E, z), z, !1), t);
  let j;
  try {
    j = X(R);
  } catch (z) {
    if (Oe(z))
      throw z;
    const G = $`the rebuilt part could not be built: ${z instanceof Error ? z.message : String(z)}`;
    return C !== k && d.length ? Pc(e, t, g, n, o, s, r, i, d, p, a, G) : u(G);
  }
  const V = (z) => ({ volume: z.volume, box: z.box, mismatch: z.mismatch });
  if (!j.same)
    return C !== k && d.length ? Pc(e, t, g, n, o, s, r, i, d, p, a, $("the rebuilt outline did not hold together with the holes")) : u($`the rebuilt part differs from the imported one (volume ${j.volume.toExponential(1)}, box ${ue(j.box)} mm)`, V(j));
  const J = C !== k;
  E.nodes[R] && (E.nodes[R] = { ...E.nodes[R], name: n }), f.push(...J ? D : [{ body: n, kind: "imported", label: $("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: M }], ...I, ...B);
  const ne = [...d.map((z) => z.hole).filter((z) => !z.plain || F && z.rims.length), ...p.map((z) => z.hole)], Q = J ? ne.reduce((z, G) => z + G.faces.length, 0) : Math.max(0, c - d.reduce((z, G) => z + G.hole.faces.length, 0)), be = J && !p.length && B.every((z) => z.outcome === "rebuilt") ? "rebuilt" : d.length || J ? "partial" : "imported";
  if (be === "imported")
    return u(M, V(j));
  const fe = J ? be === "partial" ? $`holes kept as the imported shape: ${ne.length}` : void 0 : M;
  return { root: R, nodes: E.nodes, sketches: E.sketches, parameters: E.parameters, bindings: E.bindings, features: f, body: { name: n, outcome: be, faces: c, leftover: Q, ...fe ? { reason: fe } : {}, difference: V(j) }, exactFeatures: O };
}
function Pc(e, t, n, o, s, r, i, a, c, f, u, l) {
  const h = { nodes: {}, sketches: {}, parameters: {}, bindings: [], used: i }, d = ge();
  h.nodes[d] = { id: d, name: $`${o} (imported shape, holes filled)`, color: s, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, n, o) };
  const p = bi(e, h, c.map((v) => v.hole), f, o, s, (v) => a + v), m = p.cutters, b = [{ body: o, kind: "imported", label: $("the body without its holes, as imported"), parameters: [], outcome: "imported", reason: l }, ...p.features];
  let g = Dn(h, o, s, "subtract", [d, ...m]), x = [];
  if (p.rims.length)
    try {
      const v = Mf(e, h, g, p.rims, o, s, r, Math.max(u.tol * 100, 1e-5));
      g = v.root, x = v.ids;
    } catch (v) {
      if (Oe(v))
        throw v;
    }
  let y;
  try {
    y = Rt(e, r.lower(Io(h, g), g, !1), t);
  } catch (v) {
    if (Oe(v))
      throw v;
    const A = v instanceof Error ? v.message : String(v);
    l.includes(A) || (l = $`${l}; with its holes cut again: ${A}`);
  }
  const M = u.topology.faces.length;
  if (!y?.same) {
    for (const A of Object.keys(h.parameters))
      i.delete(A);
    const v = ge();
    return { root: v, nodes: { [v]: { id: v, name: o, color: s, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, t, o) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: o, kind: "imported", label: $("the whole body, as imported"), parameters: [], outcome: "imported", reason: l }], body: { name: o, outcome: "imported", faces: M, leftover: M, reason: l }, exactFeatures: [] };
  }
  return h.nodes[g] = { ...h.nodes[g], name: o }, { root: g, nodes: h.nodes, sketches: h.sketches, parameters: h.parameters, bindings: h.bindings, features: b, body: { name: o, outcome: "partial", faces: M, leftover: Math.max(0, M - c.reduce((v, A) => v + A.hole.faces.length, 0)), reason: l, difference: { volume: y.volume, box: y.box, mismatch: y.mismatch } }, exactFeatures: x };
}
function Mf(e, t, n, o, s, r, i, a) {
  const c = /* @__PURE__ */ new Map();
  for (const { hole: l, rims: h } of o)
    for (const d of h)
      c.set(d.parameter, [...c.get(d.parameter) ?? [], { hole: l, at: d.at }]);
  let f = n;
  const u = [];
  for (const [l, h] of c) {
    const d = e.topology(i.lower(Io(t, f), f, !0)), p = [];
    for (const { hole: g, at: x } of h) {
      const y = x === "mouth" ? g.mouth : Nt(g.mouth, Fe(g.dir, g.length)), M = x === "mouth" ? g.core[0].r0 : g.core[g.core.length - 1].r0, v = d.edges.filter((A) => A.curve === "circle" && A.center && A.radius !== void 0 && Math.abs(A.radius - M) <= a * 10 && De(de(A.center, y)) <= a * 10);
      if (!v.length)
        throw new Error($`the edge of a ${"chamfer"} was not found on the rebuilt part`);
      for (const A of v) {
        const S = rr(d, A.index);
        if (!S.reference)
          throw new Error($`an edge of a ${"chamfer"} has no stable name on the rebuilt part`);
        p.push(S.reference);
      }
    }
    const m = ge(), b = Number(t.parameters[l].expression.replace(/ mm$/, ""));
    t.nodes[m] = { id: m, name: $`Chamfer ${ue(b)} mm`, color: r, transform: Ze(), kind: "exact-feature", featureVersion: 1, source: f, operation: "chamfer", size: l, edges: { references: p } }, f = m, u.push(m);
  }
  return { root: f, ids: u };
}
function bi(e, t, n, o, s, r, i, a = !1) {
  const c = /* @__PURE__ */ new Map();
  for (const d of n) {
    const p = T0(d);
    c.set(p, [...c.get(p) ?? [], d]);
  }
  const f = [], u = [], l = [];
  let h = 0;
  for (const d of c.values()) {
    h++;
    const p = d[0], m = _c(p, d.length);
    if (!p.plain || a && p.rims.length) {
      d.forEach((S, w) => {
        const T = ge(), E = $`Hole ${h}.${w + 1} (imported shape)`;
        t.nodes[T] = { id: T, name: E, color: r, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, Ji(e, S), E) }, f.push(T);
      }), u.push({ body: s, kind: "hole", label: m, parameters: [], outcome: "imported", reason: p.plain ? $("its rim chamfers could not be placed on the rebuilt part") : p.tip ? $("a drill point is kept as the imported shape") : $("cones (countersinks) and holes that widen inward are kept as the imported shape") });
      continue;
    }
    const b = [], g = p.core.length;
    let x, y;
    p.countersink && (x = cn(t, i(`hole${h}_cs_d`), p.countersink.radius * 2), y = kc(t, i(`hole${h}_cs_angle`), p.countersink.angle), b.push(x, y));
    const M = p.core.map((S, w) => {
      const T = g === 1 ? "" : w === 0 && g === 2 ? "_cb" : g > 2 ? `_${w + 1}` : "", E = cn(t, i(`hole${h}${T}_d`), S.r0 * 2);
      b.push(E);
      const N = w === g - 1 && p.through ? void 0 : cn(t, i(`hole${h}${T}_depth`), S.to);
      return N && b.push(N), { d: E, depth: N };
    });
    let v;
    p.drillTip && (v = kc(t, i(`hole${h}_tip_angle`), p.drillTip.angle), b.push(v)), d.forEach((S, w) => {
      const T = d.length > 1 ? `${$("Hole")} ${h}.${w + 1}` : `${$("Hole")} ${h}`;
      if (gf(S).forEach((E, N) => {
        const { d: C, depth: D } = M[N];
        f.push(P0(t, N === 0 && g > 1 ? `${T} ${$("counterbore")}` : T, r, S, `${C} / 2`, D ? `${D} + ${Ao(Je)}` : E.length));
      }), S.countersink && x && y) {
        const E = S.countersink.radius / Math.tan(S.countersink.angle * Math.PI / 360);
        f.push(Nc(t, `${T} ${$("countersink")}`, r, S, "countersink", S.mouth, S.countersink.radius, E, x, y));
      }
      if (S.drillTip && v) {
        const E = M[M.length - 1];
        f.push(Nc(t, `${T} ${$("drill point")}`, r, S, "tip", Nt(S.mouth, Fe(S.dir, S.drillTip.at)), S.drillTip.radius, S.drillTip.depth, E.d, v, E.depth));
      }
    });
    const A = /* @__PURE__ */ new Map();
    for (const S of p.rims) {
      const w = S.size.toFixed(5);
      if (!A.has(w)) {
        const T = cn(t, i(`hole${h}_chamfer${A.size ? `_${A.size + 1}` : ""}`), S.size);
        A.set(w, T), b.push(T);
      }
    }
    if (p.rims.length)
      for (const S of d)
        l.push({ hole: S, rims: S.rims.map((w) => ({ ...w, parameter: A.get(w.size.toFixed(5)) })) });
    u.push({ body: s, kind: "hole", label: m, parameters: b, outcome: "rebuilt" });
  }
  for (const { hole: d, reason: p } of o)
    u.push({ body: s, kind: "hole", label: _c(d, 1), parameters: [], outcome: "imported", reason: p });
  return { cutters: f, features: u, rims: l };
}
function _c(e, t) {
  const n = t > 1 ? `${t} × ` : "", o = e.through ? $("through") : $`${ue(e.drillTip ? e.drillTip.at : e.length)} mm deep`, s = e.rims.length ? $`, rim chamfered ${[...new Set(e.rims.map((c) => ue(c.size)))].join("/")} mm` : "";
  if (e.plain) {
    const c = e.core[e.core.length - 1], f = e.core[0], u = e.countersink ? $`, countersunk Ø${ue(e.countersink.radius * 2)} mm` : "", l = e.drillTip ? $`, with a drill point` : "";
    return e.core.length === 2 ? $`${n}Ø${ue(c.r0 * 2)} mm, ${o}, counterbore Ø${ue(f.r0 * 2)} mm × ${ue(f.to)} mm` + u + s + l : e.core.length === 1 ? $`${n}Ø${ue(c.r0 * 2)} mm, ${o}` + u + s + l : $`${n}stepped hole Ø${e.core.map((h) => ue(h.r0 * 2)).join("/")} mm, ${o}` + u + s + l;
  }
  const r = e.segments[0], i = e.segments.find((c) => c.kind === "cylinder") ?? r, a = e.segments.filter((c) => c.kind === "cylinder");
  if (e.tip && a.length && e.segments.slice(0, -1).every((c) => c.kind === "cylinder")) {
    const c = $`${ue(a[a.length - 1].to)} mm deep`;
    return a.length === 1 ? $`${n}Ø${ue(a[0].r0 * 2)} mm, ${c}, with a drill point` : $`${n}Ø${a.map((f) => ue(f.r0 * 2)).join("/")} mm, ${c}, with a drill point`;
  }
  return r.kind === "cone" ? $`${n}Ø${ue(i.r0 * 2)} mm, ${o}, countersunk Ø${ue(Math.max(r.r0, r.r1) * 2)} mm` : $`${n}stepped hole Ø${e.segments.map((c) => ue(Math.max(c.r0, c.r1) * 2)).join("/")} mm, ${o}`;
}
function Io(e, t) {
  return {
    format: "brickwright-cad",
    version: Ai,
    units: "mm",
    id: "step-features",
    title: "step-features",
    nodes: { ...e.nodes },
    sketches: { ...e.sketches },
    roots: [t],
    ...Object.keys(e.parameters).length ? { parametric: { version: 1, parameters: { ...e.parameters }, bindings: [...e.bindings] } } : {}
  };
}
function D0(e, t, n, o, s, r) {
  const { slabs: i, levels: a } = t, c = { d: t.d, u: t.u, v: t.v }, f = i.length, u = [];
  let l = 0, h = 0, d = -1;
  i.forEach((k, _) => k.forEach((P, F) => {
    const R = Math.abs(nr(P.outer));
    R > d && (d = R, l = _, h = F);
  }));
  const p = i[l][h].outer, m = (k) => i[k].some((_) => xs(_.outer, p, s));
  let b = l, g = l;
  for (; b > 0 && m(b - 1); )
    b--;
  for (; g < f - 1 && m(g + 1); )
    g++;
  const x = a[g + 1] - a[b], y = Kn(e, $("Base"), o, [p], c, a[b], x), M = _0(p);
  u.push({ body: n, kind: "base", label: M.length ? $`${dn(p)}, ${ue(x)} mm, rounded corners R${M.map(ue).join("/")} mm in the sketch` : $`${dn(p)}, ${ue(x)} mm`, parameters: [], outcome: "rebuilt" });
  const v = i.map((k, _) => k.map((P) => _ >= b && _ <= g && xs(P.outer, p, s))), A = [];
  let S = 0;
  i.forEach((k, _) => k.forEach((P, F) => {
    if (v[_][F])
      return;
    let R = _;
    v[_][F] = !0;
    for (let V = _ + 1; V < f; V++) {
      const J = i[V].findIndex((ne, Q) => !v[V][Q] && xs(ne.outer, P.outer, s));
      if (J < 0)
        break;
      v[V][J] = !0, R = V;
    }
    S++;
    const B = a[R + 1] - a[_], X = cn(e, r(`boss${S}_height`), B), j = Kn(e, `${$("Boss")} ${S}`, o, [P.outer], c, a[_], X);
    A.push({ id: j, outer: P.outer, slab: _ }), u.push({ body: n, kind: "boss", label: $`${dn(P.outer)}, ${ue(B)} mm high, from ${ue(a[_])} mm`, parameters: [X], outcome: "rebuilt" });
  }));
  const w = i.map((k) => k.map((_) => _.inner.map(() => !1))), T = [];
  let E = 0, N = 0;
  i.forEach((k, _) => k.forEach((P, F) => P.inner.forEach((R, B) => {
    if (w[_][F][B])
      return;
    w[_][F][B] = !0;
    const X = (te) => {
      for (let Z = 0; Z < i[te].length; Z++) {
        const ie = i[te][Z].inner.findIndex((xe, Ie) => !w[te][Z][Ie] && xs(xe, R, s));
        if (ie >= 0)
          return [Z, ie];
      }
    };
    let j = _;
    for (let te = _ + 1; te < f; te++) {
      const Z = X(te);
      if (!Z)
        break;
      w[te][Z[0]][Z[1]] = !0, j = te;
    }
    const V = Sc(R, s), J = j === f - 1 || !Tc(V, i[j + 1]), ne = _ === 0 || !Tc(V, i[_ - 1]);
    if (!J && !ne)
      throw new Error($`a hollow inside it (${dn(R)}) opens to no side`);
    const Q = a[_], be = a[j + 1];
    if (J && ne) {
      N++, T.push({ id: Kn(e, `${$("Cut-out")} ${N}`, o, [R], c, Q - Je, be - Q + 2 * Je), loop: R, slabs: [_, j] }), u.push({ body: n, kind: "cut-out", label: $`${dn(R)}, through ${ue(be - Q)} mm`, parameters: [], outcome: "rebuilt" });
      return;
    }
    E++;
    const fe = be - Q, z = cn(e, r(`pocket${E}_depth`), fe), G = J ? Kn(e, `${$("Pocket")} ${E}`, o, [R], c, be + Je, `${z} + ${Ao(Je)}`, !0) : Kn(e, `${$("Pocket")} ${E}`, o, [R], c, Q - Je, `${z} + ${Ao(Je)}`);
    T.push({ id: G, loop: R, slabs: [_, j] }), u.push({ body: n, kind: "pocket", label: J ? $`${dn(R)}, ${ue(fe)} mm deep, from the top` : $`${dn(R)}, ${ue(fe)} mm deep, from the bottom`, parameters: [z], outcome: "rebuilt" });
  })));
  const C = (k) => T.some((_) => k.slab >= _.slabs[0] && k.slab <= _.slabs[1] + 1 && mi(Sc(k.outer, s), _.loop)), D = A.filter((k) => !C(k)), O = A.filter((k) => C(k));
  let I = Dn(e, $("Base and bosses"), o, "union", [y, ...D.map((k) => k.id)]);
  return T.length && (I = Dn(e, $("Pockets and cut-outs"), o, "subtract", [I, ...T.map((k) => k.id)])), O.length && (I = Dn(e, $("Bosses in pockets"), o, "union", [I, ...O.map((k) => k.id)])), { root: I, features: u };
}
function R0(e, t, n, o, s, r, i, a, c) {
  const f = /* @__PURE__ */ new Map();
  for (const m of o) {
    if (m.size2 !== void 0)
      throw new Error($`a chamfer of two different distances (${ue(m.size)} and ${ue(m.size2)} mm)`);
    const b = `${m.kind}|${m.size.toFixed(5)}`;
    f.set(b, [...f.get(b) ?? [], m]);
  }
  let u = n;
  const l = [], h = [];
  let d = 0, p = 0;
  for (const m of f.values()) {
    const b = m[0], g = i.lower(Io(t, u), u, !0), x = e.topology(g), y = [];
    for (const S of m) {
      const w = x.edges.filter((T) => {
        if (!Po(T))
          return !1;
        const E = T.points[0], N = T.points[T.points.length - 1];
        if (!Ot(yt(de(N, E)), S.dir, 1e-6))
          return !1;
        const C = (I) => De(Jt(I, S.corner, S.dir));
        if (C(E) > c * 10 || C(N) > c * 10)
          return !1;
        const D = ye(de(E, S.corner), S.dir), O = ye(de(N, S.corner), S.dir);
        return Math.min(Math.max(D, O), S.s1) - Math.max(Math.min(D, O), S.s0) > c;
      });
      if (!w.length)
        throw new Error($`the edge of a ${S.kind} was not found on the rebuilt part`);
      for (const T of w) {
        const E = rr(x, T.index);
        if (!E.reference)
          throw new Error($`an edge of a ${S.kind} has no stable name on the rebuilt part`);
        y.some((N) => JSON.stringify(N) === JSON.stringify(E.reference)) || y.push(E.reference);
      }
    }
    const M = b.kind === "fillet" ? ++d : ++p, v = cn(t, a(b.kind === "fillet" ? `fillet${M}_r` : `chamfer${M}_d`), b.size), A = ge();
    t.nodes[A] = { id: A, name: b.kind === "fillet" ? $`Fillet R${ue(b.size)}` : $`Chamfer ${ue(b.size)} mm`, color: r, transform: Ze(), kind: "exact-feature", featureVersion: 1, source: u, operation: b.kind, size: v, edges: { references: y } }, u = A, l.push(A), h.push({ body: s, kind: b.kind, label: b.kind === "fillet" ? $`R${ue(b.size)} mm on ${y.length} edges` : $`${ue(b.size)} mm on ${y.length} edges`, parameters: [v], outcome: "rebuilt" });
  }
  return { root: u, ids: l, features: h };
}
function vf(e, t, n, o, s = {}) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new L("invalid-input", $("The STEP file is empty."));
  let r;
  s.progress?.({ phase: "read", done: 0, total: 1 });
  try {
    r = e.importStepBodies(t, { maxBodies: ss });
  } catch (b) {
    throw Vi(b);
  }
  const i = n.replace(/\.(step|stp)$/i, "") || "STEP body", a = r.bodies.length, c = new Set(s.usedParameters ?? []), f = { format: "brickwright-cad", version: Ai, units: "mm", id: ge(), title: i, nodes: {}, roots: [], sketches: {} }, u = {}, l = [], h = [], d = [], p = [], m = /* @__PURE__ */ new Set();
  return r.bodies.forEach(({ solid: b, name: g, color: x }, y) => {
    s.progress?.({ phase: "body", done: y, total: a });
    let M = Mc(g) || (a > 1 ? `${i} ${y + 1}` : i);
    for (let w = 2; m.has(M); w++)
      M = `${Mc(g) || i} (${w})`;
    m.add(M);
    const v = a > 1 ? `b${y + 1}_` : "", A = $0(x) ?? v0;
    let S;
    try {
      S = F0(e, b, M, A, o, c, v);
    } catch (w) {
      if (Oe(w))
        throw w;
      const T = $`recognising its features failed in the kernel: ${w instanceof Error ? w.message : String(w)}`, E = ge(), N = e.topology(b).faces.length;
      S = { root: E, nodes: { [E]: { id: E, name: M, color: A, transform: Ze(), kind: "exact-body", bodyVersion: 1, ...Dt(e, b, M) } }, sketches: {}, parameters: {}, bindings: [], features: [{ body: M, kind: "imported", label: $("the whole body, as imported"), parameters: [], outcome: "imported", reason: T }], body: { name: M, outcome: "imported", faces: N, leftover: N, reason: T }, exactFeatures: [] };
    }
    Object.assign(f.nodes, S.nodes), Object.assign(f.sketches, S.sketches), Object.assign(u, S.parameters), l.push(...S.bindings), f.roots.push(S.root), h.push(...S.features), d.push(S.body), p.push(...S.exactFeatures);
  }), s.progress?.({ phase: "body", done: a, total: a }), Object.keys(u).length && (f.parametric = { version: 1, parameters: u, bindings: l }), { fragment: f, report: $f(n, h, d), features: h, bodies: d, exactFeatures: p };
}
function $f(e, t, n) {
  const o = n.filter((a) => a.outcome === "rebuilt").length, s = n.filter((a) => a.outcome === "partial").length, r = [$`Read ${e} into features: ${n.length} bodies, ${o} rebuilt from features, ${s} in part, ${n.length - o - s} as imported.`], i = { base: $("Base"), hole: $("Hole"), pocket: $("Pocket"), "cut-out": $("Cut-out"), boss: $("Boss"), fillet: $("Fillet"), chamfer: $("Chamfer"), imported: $("Imported shape") };
  for (const a of n) {
    const c = a.difference ? $` (volume ${xc(a.difference.volume)}, box ${xc(a.difference.box)} mm, difference ${Number.isNaN(a.difference.mismatch) ? "–" : ue(a.difference.mismatch)} mm³)` : "";
    r.push(a.outcome === "rebuilt" ? $`${a.name}: rebuilt from features, matching the imported solid${c}.` : a.outcome === "partial" ? $`${a.name}: in part; ${a.leftover} of ${a.faces} faces stay the imported shape (${a.reason ?? ""})${c}.` : $`${a.name}: imported as it is (${a.reason ?? ""}).`);
    for (const f of t.filter((u) => u.body === a.name)) {
      if (f.kind === "imported" && a.outcome === "imported")
        continue;
      const u = f.parameters.length ? $` · parameters ${f.parameters.join(", ")}` : "";
      r.push(f.outcome === "rebuilt" ? `  ${i[f.kind]}: ${f.label}${u}` : $`  ${i[f.kind]}: ${f.label}, kept as the imported shape (${f.reason ?? ""})`);
    }
  }
  return r;
}
function z0(e, t) {
  return mf(bn(e, t)).map((n) => ({ through: n.through, plain: n.plain, tip: n.tip, segments: n.segments, rims: n.rims, fill: Zi(e, n), cutter: n.plain && !n.rims.length ? bf(e, n) : Ji(e, n) }));
}
const L0 = (e) => e && e.length === 3 && e.every((t) => Number.isFinite(t)) ? "#" + e.map((t) => Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")).join("") : null, B0 = (e) => e?.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "";
function yi(e, t, n) {
  if (!(t instanceof Uint8Array) || !t.byteLength)
    throw new L("invalid-input", $("The STEP file is empty."));
  if (t.byteLength > Bs)
    throw new L("unsupported", $`The STEP file is larger than ${Bs / 1048576} MiB.`);
  let o;
  try {
    o = e.importStepBodies(t, { maxBodies: ss });
  } catch (a) {
    throw Vi(a);
  }
  const s = n.replace(/\.(step|stp)$/i, "") || "STEP body", r = o.bodies.map(({ solid: a, name: c, color: f }, u) => {
    var b, g;
    const l = e.topology(a), h = e.bbox(a), d = e.massProperties(a), p = {}, m = {};
    for (const x of l.faces) {
      const y = p[b = x.surface] ?? (p[b] = { count: 0, areaMm2: 0 });
      y.count++, y.areaMm2 += x.area;
    }
    for (const x of l.edges) {
      const y = m[g = x.curve] ?? (m[g] = { count: 0, lengthMm: 0 });
      y.count++, y.lengthMm += x.length;
    }
    return {
      name: B0(c) || (o.bodies.length > 1 ? `${s} ${u + 1}` : s),
      color: L0(f),
      valid: e.isValid(a),
      solids: e.solidCount(a),
      volumeMm3: e.volume(a),
      areaMm2: e.area(a),
      bounds: { min: [...h.min], max: [...h.max] },
      centroid: [...d.centroid],
      principalMoments: [...d.principalMoments].sort((x, y) => x - y),
      faces: { total: l.faces.length, bySurface: p, smallestMm2: l.faces.length ? Math.min(...l.faces.map((x) => x.area)) : 0 },
      edges: {
        total: l.edges.length,
        byCurve: m,
        closed: l.edges.filter((x) => x.closed).length,
        free: l.edges.filter((x) => x.faces.length !== 2).length,
        shortestMm: l.edges.length ? Math.min(...l.edges.map((x) => x.length)) : 0
      }
    };
  }), i = new TextDecoder("latin1").decode(t.subarray(0, 64 * 1024));
  return {
    version: xu,
    file: { name: n, bytes: t.byteLength, sha256: Ti(t), header: Mu(i) },
    bodies: r,
    notes: [...o.notes],
    totals: { volumeMm3: r.reduce((a, c) => a + c.volumeMm3, 0), areaMm2: r.reduce((a, c) => a + c.areaMm2, 0), faces: r.reduce((a, c) => a + c.faces.total, 0), edges: r.reduce((a, c) => a + c.edges.total, 0) },
    disclaimer: $("Evidence from the exact kernel’s reading of the file: measures and topology as read, not a certificate of the design or of the exporting system.")
  };
}
const Ct = (e, t = "kernel-failure") => {
  throw new L(t, e);
}, Cc = 64;
function Ef(e, t, n = {}) {
  return e.scope(() => {
    const o = n.name ?? $("Freeform"), s = performance.now(), r = [], i = t.points.length, a = t.points[0]?.length ?? 0;
    (i < 2 || a < (t.closed ? 3 : 2)) && Ct($("A cage needs at least two rows and two columns of points (a tube three columns)."), "invalid-input");
    const c = jc(t);
    c.length > Cc && Ct($`The cage has ${c.length} pieces between its creases; at most ${Cc} are built.`, "unsupported");
    const f = [];
    let u = 0;
    const l = [0, 1, 2].map((y) => Math.max(...t.points.flat().map((M) => M[y])) - Math.min(...t.points.flat().map((M) => M[y]))), h = Math.max(1, ...l);
    for (const [y, M] of c.entries()) {
      const v = e.sheet.nurbs({ degrees: [3, 3], knots: [M.knots[0], M.knots[1]], points: M.points });
      no(e, `${o} ${y + 1}`, v);
      const A = e.sheet.nurbsOf(v, 0), S = M.knots[0], w = M.knots[1];
      for (const T of [0, 0.25, 0.5, 0.75, 1])
        for (const E of [0, 0.3, 0.6, 1]) {
          const N = S[0] + (S[S.length - 1] - S[0]) * T, C = w[0] + (w[w.length - 1] - w[0]) * E, D = sa(M, N, C), O = sa({ knots: [A.knots[0], A.knots[1]], points: A.points }, A.knots[0][0] + (A.knots[0][A.knots[0].length - 1] - A.knots[0][0]) * T, A.knots[1][0] + (A.knots[1][A.knots[1].length - 1] - A.knots[1][0]) * E);
          u = Math.max(u, Math.hypot(D[0] - O[0], D[1] - O[1], D[2] - O[2]));
        }
      f.push(v);
    }
    u <= 1e-6 * h || Ct($`${o}: the kernel's surface lies ${u.toPrecision(3)} mm from the cage's. It was not used.`), r.push($`${c.length} exact NURBS faces; each passes the kernel's checks, and its points lie within ${Math.max(u, 1e-12).toPrecision(2)} mm of the preview's surface.`);
    const d = 1e-4 * h;
    let p = e.sheet.stitch(f, { tolerance: d }), m;
    if (t.closed) {
      if (p.kind !== "sheet")
        return Ct($`${o}: the tube closed without its ends. It was not used.`);
      const y = p.sheet, M = e.sheet.topology(y), v = Kl(M);
      v.length !== 2 && Ct($`${o}: the surface has ${v.length} open loops where a tube has two (its ends). The cage may cross itself.`);
      const A = v.map((S) => e.sheet.fill([{ body: y, edgeIndices: S }], { tangent: !1 }));
      if (A.forEach((S, w) => {
        try {
          no(e, `${o} ${$("cap")} ${w + 1}`, S);
        } catch (T) {
          if (!/parallel/i.test(String(T)))
            throw T;
        }
      }), p = e.sheet.stitch([y, ...A], { tolerance: d }), p.kind !== "solid")
        return Ct($`${o}: ${p.report.openEdges} edges stay open after its ends were filled, so it is not a solid. Its cage may cross itself.`);
      m = p.solid, r.push($`Sewn into one closed solid: ${p.report.sewnEdges} edges sewn, none open, the widest gap ${p.report.maxGap.toPrecision(2)} mm; both ends filled.`);
    } else {
      if (p.kind !== "sheet")
        return Ct($`${o}: the sheet closed on itself. It was not used.`);
      const y = n.thickness ?? 2;
      Math.abs(y) >= 0.2 && Math.abs(y) <= 100 || Ct($("Thicken the sheet by 0.2 to 100 mm."), "invalid-input");
      const M = p.sheet, v = e.sheet.area(M), A = e.sheet.topology(M).edges.reduce((C, D) => C + (D.faces.length === 1 ? D.length : 0), 0);
      let S = !1;
      try {
        m = e.sheet.thicken(M, y);
      } catch (C) {
        if (!(C instanceof L))
          throw C;
        m = U0(e, t, y, o, d), S = !0;
      }
      const w = e.volume(m), T = (e.area(m) - A * Math.abs(y)) / 2, E = T * Math.abs(y), N = S ? 0.08 : 0.02;
      w >= 0.5 * v * Math.abs(y) && w <= 1.5 * v * Math.abs(y) && Math.abs(w - E) <= N * E || Ct($`${o}: a sheet of ${v.toPrecision(6)} mm² thickened by ${Math.abs(y)} mm has ${w.toPrecision(6)} mm³; its surface says ${E.toPrecision(6)} mm³. It was not used.`), r.push(S ? $`Sheet of ${v.toFixed(1)} mm² with creases: the kernel cannot offset it, so the cage was moved by ${Math.abs(y)} mm and the two layers closed by walls (the thickness is close to, not exactly, ${Math.abs(y)} mm): ${w.toFixed(1)} mm³, ${(100 * Math.abs(w - E) / E).toFixed(2)} % from area × thickness.` : $`Sheet of ${v.toFixed(1)} mm² thickened by ${Math.abs(y)} mm (an exact offset): ${w.toFixed(1)} mm³, ${(100 * Math.abs(w - E) / E).toFixed(2)} % from area × thickness.`);
    }
    (!e.isValid(m) || e.solidCount(m) !== 1) && Ct($`${o}: the result is not one valid closed solid. It was not used.`);
    const b = e.volume(m);
    if (Mm(e, o, m, b), r.push($`One valid solid of ${b.toFixed(1)} mm³, the volume its own fine mesh encloses.`), t.closed) {
      const y = pu(t, 32), M = Math.abs(b - y) / b, v = [0, i - 1].map((w) => {
        const T = t.points[w].map((E) => E[2]);
        return Math.max(...T) - Math.min(...T);
      }), S = 0.01 + Math.max(...v) / Math.max(1e-6, l[2]) * 0.5;
      M <= S || Ct($`${o}: the exact solid has ${b.toFixed(1)} mm³, the preview ${y.toFixed(1)} mm³ (${(M * 100).toFixed(1)} % apart). It was not used.`), r.push($`The preview with flat ends encloses ${y.toFixed(1)} mm³: ${(M * 100).toFixed(2)} % from the exact volume.`);
    }
    const g = performance.now(), x = G0(e, m, o);
    return os(e, x, o).dispose(), r.push($`Written as STEP (${Math.round(x.brep.text.length / 1024)} KB) and read back with the same volume, area and box; its display mesh is closed.`), { body: x, kind: t.closed ? "tube" : "sheet", pieces: c.length, checks: r, timing: { buildMs: g - s, checkMs: performance.now() - g } };
  });
}
function U0(e, t, n, o, s) {
  const r = mu(t, n), i = [];
  for (const l of [t, r])
    for (const h of jc(l))
      i.push(e.sheet.nurbs({ degrees: [3, 3], knots: [h.knots[0], h.knots[1]], points: h.points }));
  const a = t.points.length, c = t.points[0].length, f = (l) => ({ start: l.points[0], segments: [{ kind: "nurbs", curve: { degree: 3, knots: l.knots, points: l.points } }] });
  for (const [l, h] of [["row", 0], ["row", a - 1], ["column", 0], ["column", c - 1]]) {
    const d = ra(t, l, h), p = ra(r, l, h);
    d.forEach((m, b) => i.push(e.sheet.ruled(f(m), f(p[b]))));
  }
  const u = e.sheet.stitch(i, { tolerance: s });
  return u.kind !== "solid" ? Ct($`${o}: the two layers and their walls leave ${u.report.openEdges} edges open, so it is no solid. Thicken it less.`) : u.solid;
}
function G0(e, t, n) {
  const o = e.volume(t), s = e.area(t), r = e.bbox(t), i = e.exportStep(t);
  i.length > Us && Ct($`${n}: its exact B-rep is larger than ${Us / 1048576} MiB as STEP, so it cannot be stored in the model.`, "unsupported");
  const a = wn(e, t, n, Dr), c = (f) => [f[0], f[1], f[2]];
  return { brep: { format: "step", text: i }, measures: { volume: o, area: s, min: c(r.min), max: c(r.max) }, display: a };
}
const mn = 64, Sf = 64 * 1024 * 1024, zs = 5e3, Tf = 4e5;
function Af(e, t) {
  let n;
  if (t?.length) {
    n = [...new Set(t)];
    for (const o of n) {
      if (!e.roots.includes(o))
        throw new L("invalid-input", $`Unknown object id: ${o}`);
      const s = e.nodes[o];
      if (yu(e, o))
        throw new L("invalid-input", Gs(s));
      if (s.reference)
        throw new L("invalid-input", $`${s.name} is a reference body and is never exported or measured.`);
      if (s.role === "hole")
        throw new L("invalid-input", $`${s.name} is a hole body; combine it with a solid first.`);
    }
  } else
    n = wu(e).filter((o) => !e.nodes[o].reference && e.nodes[o].role !== "hole");
  if (!n.length)
    throw new L("invalid-input", $("The design has no solid bodies to export"));
  if (n.length > mn)
    throw new L("invalid-input", $`Exact commands are limited to ${mn} bodies.`);
  return n;
}
function Sn(e, t) {
  const n = /* @__PURE__ */ new Set(), o = (s) => {
    n.has(s) || (n.add(s), Uc(e.nodes[s]).forEach(o));
  };
  return t.forEach(o), [...n].map((s) => e.nodes[s]);
}
const j0 = (e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), V0 = { rotation: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], translation: [0, 0, 0] };
function X0(e, t) {
  const n = /* @__PURE__ */ new Map(), o = (s) => [[s[0], s[1], s[2]], [s[3], s[4], s[5]], [s[6], s[7], s[8]]];
  for (const s of t) {
    const r = e.nodes[s];
    if (r?.kind !== "instance" || !t.includes(r.source))
      continue;
    const i = o(Rr(e.nodes[r.source].transform.rotation)), a = o(Rr(r.transform.rotation)), c = [0, 1, 2].map((h) => [0, 1, 2].map((d) => a[h][0] * i[d][0] + a[h][1] * i[d][1] + a[h][2] * i[d][2])), f = e.nodes[r.source].transform.position, u = r.transform.position, l = [0, 1, 2].map((h) => u[h] - (c[h][0] * f[0] + c[h][1] * f[1] + c[h][2] * f[2]));
    n.set(s, { source: r.source, placement: { rotation: c, translation: l } });
  }
  return n.size ? n : void 0;
}
const wi = (e) => [0, 1, 2].map((t) => Math.round(e.reduce((n, o) => n + o[t], 0) / e.length * 1e5) / 1e5), If = (e, t) => e[0] - t[0] || e[1] - t[1] || e[2] - t[2];
function Oc(e, t) {
  const n = e.edges.map((s, r) => r);
  if (!t.unsteady)
    return n;
  const o = e.edges.map((s) => wi(s.points));
  return n.sort((s, r) => If(o[s], o[r]) || e.edges[s].length - e.edges[r].length);
}
function H0(e, t) {
  if (!t.unsteady)
    return e.faces;
  const n = e.faces.map(() => []);
  for (const s of e.edges)
    for (const r of s.faces)
      n[r].push(wi(s.points));
  const o = n.map((s, r) => s.length ? wi(s) : [...e.faces[r].point]);
  return e.faces.map((s, r) => r).sort((s, r) => If(o[s], o[r]) || e.faces[s].area - e.faces[r].area).map((s) => e.faces[s]);
}
const K0 = (e) => e.length > 0 && e.length <= 1e3 && ![...e].some((t) => t.charCodeAt(0) < 32 || t.charCodeAt(0) === 127);
function kf(e, t, n = e.maxMemoryBytes) {
  Bl(e, t);
  const o = Object.freeze({ ...pl, smlib: e.version, licence: e.licence }), s = jo(e), r = (a, c) => {
    const f = Bn(a), u = Af(f, c);
    return s.warm(Sn(f, u)), { doc: f, targets: u };
  }, i = ({ doc: a, targets: c }, f = {}) => ({ doc: a, targets: c, solids: c.map((u) => {
    const l = ur(e, a, u, { ...f, breps: s });
    if (!e.isValid(l))
      throw new L("kernel-failure", $`${a.nodes[u].name}: the exact result is not a valid closed solid.`);
    return l;
  }) });
  return {
    kernel: e,
    info: o,
    ...n ? { memoryCapBytes: n } : {},
    measure(a, c, f) {
      const u = r(a, c);
      return e.scope(() => {
        const { doc: l, targets: h, solids: d } = i(u, f);
        return { kernel: o, bodies: d.map((p, m) => {
          const b = qp(e, p), g = e.massProperties(p), x = e.volume(p);
          return Sn(l, [h[m]]).some((y) => y.kind === "exact-feature") && Qp(e, l.nodes[h[m]].name, p, x), { id: h[m], name: l.nodes[h[m]].name, volume: x, area: e.area(p), bounds: { min: [...b.min], max: [...b.max] }, centroid: [...g.centroid], solids: e.solidCount(p) };
        }) };
      });
    },
    edges(a, c, f = {}) {
      const u = Bn(a), l = [...new Set(c)];
      if (!l.length)
        throw new L("invalid-input", $("Name or select the bodies whose edges to list."));
      if (l.length > mn)
        throw new L("invalid-input", $`Exact commands are limited to ${mn} bodies.`);
      for (const h of l)
        if (!u.nodes[h] || !u.roots.includes(h) && !Object.values(u.nodes).some((d) => d.kind === "exact-feature" && d.source === h))
          throw new L("invalid-input", $`Unknown object id: ${h}`);
      return s.warm(Sn(u, l)), { kernel: o, bodies: l.map((h) => e.scope(() => {
        const d = xo(), p = nn(e, u, h, { named: !0, limits: f.limits, breps: s, notes: d }), m = e.topology(p);
        if (m.edges.length > zs)
          throw new L("unsupported", $`${u.nodes[h].name} has ${m.edges.length} edges, more than ${zs} can be listed. Fillet every edge or a face instead.`);
        const b = us(m);
        return { id: h, name: u.nodes[h].name, edges: Oc(m, d).map((g, x) => {
          const y = m.edges[g], M = b[g];
          return { number: x + 1, curve: y.curve, length: y.length, points: y.points.map((v) => [...v]), ...M.reference ? { reference: M.reference } : { unreferable: M.reason } };
        }) };
      })) };
    },
    flatPatterns(a, c, f, u = {}) {
      const { doc: l, targets: h } = r(a, c);
      return { kernel: o, bodies: h.map((d) => e.scope(() => {
        const p = nn(e, l, d, { named: !0, limits: u.limits, breps: s });
        try {
          return Xp(e, l, d, p, f);
        } catch (m) {
          if (Tn(m))
            throw m;
          const b = zl(l, d), g = (A) => {
            try {
              return e.scope(() => {
                const S = nn(e, l, A, { named: !0, limits: u.limits, breps: s });
                e.sheetMetal.flatPattern(S);
              }), !0;
            } catch (S) {
              if (Tn(S))
                throw S;
              return !1;
            }
          }, x = b.map(g), y = x.lastIndexOf(!0), M = y >= 0 && y < b.length - 1 ? l.nodes[b[y + 1]] : void 0, v = m instanceof Error ? m.message : String(m);
          throw new L("invalid-input", M ? $`${l.nodes[d].name} cannot be laid flat since ${M.name}: it changes the sheet in a way that has no flat form. Cut sheet metal with a cut-out (sheetmetal cut), straight through the sheet. (${v})` : $`${l.nodes[d].name} cannot be laid flat: it is not a sheet of one thickness with round bends. (${v})`);
        }
      })) };
    },
    edgeNames(a, c, f = {}) {
      const u = Bn(a);
      return s.warm(Sn(u, c)), { kernel: o, features: c.map((l) => e.scope(() => {
        const h = u.nodes[l];
        if (h?.kind !== "exact-feature")
          throw new L("invalid-input", $`${l} is not an exact feature`);
        const d = Pn(h, u).edges;
        if (!Si(d))
          return { id: l };
        try {
          const p = xo(), m = nn(e, u, h.source, { named: !0, limits: f.limits, breps: s, notes: p }), b = d.group ? bu(e.topology(m), d.group, u) : Ki(e, u, h, m, d.references, p), g = us(e.topology(m));
          return { id: l, references: b.map((x) => g[x].reference) };
        } catch (p) {
          if (Tn(p))
            throw p;
          return { id: l, problem: p instanceof Error ? p.message : String(p) };
        }
      })) };
    },
    featureDisplays(a, c, f = {}) {
      const u = Bn(a), l = c?.length ? [...new Set(c)] : gu(u);
      if (l.length > mn)
        throw new L("invalid-input", $`Exact commands are limited to ${mn} bodies.`);
      for (const h of l)
        if (u.nodes[h]?.kind !== "exact-feature" && u.nodes[h]?.kind !== "surface" && u.nodes[h]?.kind !== "code")
          throw new L("invalid-input", $`${h} is not an exact feature`);
      return s.warm(Sn(u, l)), { kernel: o, features: l.map((h) => e.scope(() => {
        const d = { ...u, nodes: { ...u.nodes, [h]: { ...u.nodes[h], transform: Ze() } } }, p = Em(e, d, h, { solid: (m) => nn(e, d, m, { limits: f.limits, breps: s }), cache: /* @__PURE__ */ new Map() });
        return p ? { id: h, name: u.nodes[h].name, display: { ...p.display, sourceKey: p.display.sourceKey }, volume: 0, area: p.area } : { id: h, name: u.nodes[h].name, ...Ll(e, u, h, { ...f, breps: s }) };
      })) };
    },
    drawing(a, c, f = {}) {
      const { doc: u, targets: l } = r(a, c);
      return { kernel: o, ...Zl(e, u, l, { limits: f.limits, breps: s, fatal: Tn }) };
    },
    section(a, c, f, u = {}) {
      const { doc: l, targets: h } = r(a, c);
      return { kernel: o, ...ef(e, l, h, f, { limits: u.limits, breps: s, fatal: Tn }) };
    },
    faces(a, c, f = {}, u = !1) {
      const l = Bn(a), h = [...new Set(c)];
      if (!h.length)
        throw new L("invalid-input", $("Name or select the bodies whose faces to list."));
      if (h.length > mn)
        throw new L("invalid-input", $`Exact commands are limited to ${mn} bodies.`);
      for (const m of h)
        if (!l.roots.includes(m))
          throw new L("invalid-input", $`Unknown object id: ${m}`);
      s.warm(Sn(l, h));
      const d = { triangles: Tf }, p = (m, b, g) => {
        const x = e.bbox(m), y = Yi({ min: [...x.min], max: [...x.max] });
        let M = Rn(e, m, { tolerance: y, angleDeg: 15, faces: !0 });
        if (M?.bands && M.planarFallbacks && (M = Rn(e, m, { tolerance: y, angleDeg: 15, bands: !1, faces: !0 })), !M?.faceOf || M.indices.length / 3 > g.triangles)
          return {};
        g.triangles -= M.indices.length / 3;
        const v = new Map(b.map((w, T) => [w.name, T])), S = e.topology(m).faces.map((w) => w.name ? v.get(w.name) ?? -1 : -1);
        return { mesh: { positions: Float32Array.from(M.positions), indices: Uint32Array.from(M.indices), face: Int32Array.from(M.faceOf, (w) => S[w] ?? -1) } };
      };
      return { kernel: o, bodies: h.map((m) => e.scope(() => {
        const b = xo(), g = nn(e, l, m, { named: !0, limits: f.limits, breps: s, notes: b }), x = /* @__PURE__ */ new Map(), y = e.topology(g), M = Wl(b);
        let v = 0;
        for (const w of H0(y, b)) {
          if (!w.name || !qn(w.name)) {
            v++;
            continue;
          }
          const T = x.get(w.name), E = M(w.name), N = { name: w.name, ...E ? { old: E } : {}, surface: w.surface, area: w.area, point: [...w.point], normal: [...w.normal], ...w.radius !== void 0 ? { radius: w.radius } : {}, ...w.axis ? { axis: { origin: [...w.axis.origin], direction: [...w.axis.direction] } } : {} };
          T ? x.set(w.name, { ...N.area > T.area ? N : T, area: T.area + N.area }) : x.set(w.name, N);
        }
        const A = [...x.values()];
        let S;
        if (y.edges.length <= zs) {
          const w = us(y), T = us({ faces: y.faces.map((E) => ({ name: E.name && (M(E.name)?.name ?? E.name) })), edges: y.edges }, !0);
          S = Oc(y, b).flatMap((E, N) => {
            const C = y.edges[E], D = w[E].reference;
            if (!D)
              return [];
            const O = T[E].reference, I = C.faces.map((P) => M(y.faces[P].name)), k = O && I.some(Boolean) ? { name: ia(O), sure: I.every((P) => !P || P.sure) } : void 0, _ = { name: ia(D), ...k ? { old: k } : {}, number: N + 1, length: C.length };
            if (C.curve === "line" && C.points.length >= 2) {
              const P = C.points[0], F = C.points[C.points.length - 1], R = [F[0] - P[0], F[1] - P[1], F[2] - P[2]], B = Math.hypot(R[0], R[1], R[2]);
              return B > 1e-12 ? [{ ..._, curve: "line", point: [P[0], P[1], P[2]], direction: [R[0] / B, R[1] / B, R[2] / B] }] : [];
            }
            return C.curve === "circle" && C.center && C.axis && C.radius !== void 0 ? [{ ..._, curve: "circle", point: [...C.center], direction: [...C.axis], radius: C.radius }] : [];
          });
        }
        return { id: m, name: l.nodes[m].name, faces: A, ...S ? { edges: S } : {}, unnamed: v, ...u ? p(g, A, d) : {} };
      })) };
    },
    importStep(a, c, f = {}) {
      const u = f.limits?.maxStepImportBytes;
      if (u !== void 0 && a.byteLength > u)
        throw new L("unsupported", hi(c) ? $`${c} is ${(a.byteLength / 1048576).toFixed(1)} MiB; this device imports IGES files of up to ${Math.round(u / 1048576)} MiB. Import it on a computer.` : $`${c} is ${(a.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(u / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      return hi(c) ? { kernel: o, ...e.scope(() => ff(e, a, c, f.progress)) } : { kernel: o, ...e.scope(() => jl(e, a, c, f.progress)) };
    },
    importFreecad(a, c, f = {}) {
      const u = f.limits?.maxStepImportBytes;
      if (u !== void 0 && a.byteLength > u)
        throw new L("unsupported", $`${c} is ${(a.byteLength / 1048576).toFixed(1)} MiB; this device imports FreeCAD files of up to ${Math.round(u / 1048576)} MiB. Import it on a computer.`);
      const l = e.scope(() => {
        const d = jo(e, Number.MAX_SAFE_INTEGER);
        return hf(e, a, c, { lower: (p, m, b) => {
          const g = Bn(p);
          return d.warm(Sn(g, [m])), nn(e, g, m, { named: b, limits: f.limits, breps: d });
        } }, { progress: f.progress });
      });
      let h = l.fragment;
      if (l.features.length)
        try {
          const d = this.featureDisplays(h, l.features, f).features;
          h = { ...h, nodes: { ...h.nodes } };
          for (const p of d) {
            const m = h.nodes[p.id];
            m?.kind === "exact-feature" && (h.nodes[p.id] = { ...m, display: p.display });
          }
        } catch (d) {
          if (Tn(d))
            throw d;
        }
      return { kernel: o, fragment: h, report: l.report, steps: l.steps };
    },
    importStepFeatures(a, c, f, u = {}) {
      const l = u.limits?.maxStepImportBytes;
      if (l !== void 0 && a.byteLength > l)
        throw new L("unsupported", $`${c} is ${(a.byteLength / 1048576).toFixed(1)} MiB; this device imports STEP files of up to ${Math.round(l / 1048576)} MiB. Import it on a computer, or split the assembly.`);
      const h = e.scope(() => {
        const p = jo(e, Number.MAX_SAFE_INTEGER);
        return vf(e, a, c, { lower: (m, b, g) => {
          const x = Bn(m);
          return p.warm(Sn(x, [b])), nn(e, x, b, { named: g, limits: u.limits, breps: p });
        } }, { usedParameters: f, progress: u.progress });
      });
      let d = h.fragment;
      if (h.exactFeatures.length)
        try {
          const p = this.featureDisplays(d, h.exactFeatures, u).features;
          d = { ...d, nodes: { ...d.nodes } };
          for (const m of p) {
            const b = d.nodes[m.id];
            b?.kind === "exact-feature" && (d.nodes[m.id] = { ...b, display: m.display });
          }
        } catch (p) {
          if (Tn(p))
            throw p;
        }
      return { kernel: o, fragment: d, report: h.report, features: h.features, bodies: h.bodies };
    },
    stepEvidence(a, c = {}) {
      if ("bytes" in a) {
        const x = c.limits?.maxStepImportBytes;
        if (x !== void 0 && a.bytes.byteLength > x)
          throw new L("unsupported", $`${a.file} is ${(a.bytes.byteLength / 1048576).toFixed(1)} MiB; this device reads STEP files of up to ${Math.round(x / 1048576)} MiB.`);
        return { kernel: o, evidence: e.scope(() => yi(e, a.bytes, a.file)) };
      }
      const f = this.measure(a.doc, a.ids, c), u = f.bodies.map((x) => {
        const y = this.exportStep(a.doc, [x.id], c).step, M = new TextEncoder().encode(y);
        return { id: x.id, bytes: M, evidence: e.scope(() => yi(e, M, x.name + ".step")) };
      });
      for (const x of u)
        if (x.evidence.bodies.length !== 1)
          throw new L("kernel-failure", $`The STEP file read back with ${x.evidence.bodies.length} bodies instead of ${1}.`);
      const l = (a.doc.title.replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g, "-").trim().slice(0, 230) || "design") + ".step", h = new Uint8Array(u.reduce((x, y) => x + y.bytes.byteLength, 0));
      let d = 0;
      for (const x of u)
        h.set(x.bytes, d), d += x.bytes.byteLength;
      const p = u.map((x) => x.evidence.bodies[0]), m = {
        ...u[0].evidence,
        file: { name: l, bytes: h.byteLength, sha256: Ti(h), header: u[0].evidence.file.header },
        bodies: p,
        notes: u.flatMap((x) => x.evidence.notes),
        totals: { volumeMm3: p.reduce((x, y) => x + y.volumeMm3, 0), areaMm2: p.reduce((x, y) => x + y.areaMm2, 0), faces: p.reduce((x, y) => x + y.faces.total, 0), edges: p.reduce((x, y) => x + y.edges.total, 0) }
      }, b = (x, y) => Math.abs(x - y) / Math.max(Math.abs(x), 1e-12), g = f.bodies.map((x, y) => {
        const M = p[y], v = b(x.volume, M.volumeMm3), A = b(x.area, M.areaMm2);
        return { id: x.id, name: x.name, volumeMm3: x.volume, readVolumeMm3: M.volumeMm3, areaMm2: x.area, readAreaMm2: M.areaMm2, volumeDeviation: v, areaDeviation: A, pass: M.valid && v <= br && A <= br };
      });
      return { kernel: o, evidence: { ...m, roundTrip: { tolerance: br, bodies: g, pass: g.every((x) => x.pass) } } };
    },
    exportStep(a, c, f) {
      const u = r(a, c);
      return e.scope(() => {
        const { doc: l, targets: h, solids: d } = (() => {
          try {
            return i(u, f);
          } catch (g) {
            throw g instanceof To ? new To(g.bodyName, g.finding, g.wayOut, $("STEP export was stopped; nothing was written.")) : g;
          }
        })(), p = X0(l, h);
        if (d.length > 1 && !p) {
          const g = d.reduce((y, M) => y + e.solidCount(M), 0), x = ji(e).union(d[0], ...d.slice(1));
          if (e.solidCount(x) !== g) {
            for (let y = 0; y < d.length; y++)
              for (let M = y + 1; M < d.length; M++)
                if (e.solidCount(e.union(d[y], d[M])) < e.solidCount(d[y]) + e.solidCount(d[M]))
                  throw new L("unsupported", $`${l.nodes[h[y]].name} and ${l.nodes[h[M]].name} touch or overlap, so one STEP file would merge them. Export them separately or combine them first.`);
            throw new L("unsupported", $("Selected bodies touch or overlap, so one STEP file would merge them. Export them separately or combine them first."));
          }
        }
        const m = e.exportStep(h.map((g, x) => {
          const y = { name: l.nodes[g].name, color: j0(l.nodes[g].color) }, M = p?.get(g);
          return p ? M ? { ...y, solid: d[h.indexOf(M.source)], placement: M.placement } : { ...y, solid: d[x], placement: V0 } : { ...y, solid: d[x] };
        }), h.length > 1 && K0(l.title) ? { product: l.title } : {}), b = new TextEncoder().encode(m).byteLength;
        if (b > Sf)
          throw new L("unsupported", $("The STEP file exceeds 64 MiB."));
        return { kernel: o, bodies: h.map((g) => ({ id: g, name: l.nodes[g].name })), step: m, bytes: b };
      });
    }
  };
}
let Es;
function Nf(e = {}) {
  const { mesh: t, ...n } = e;
  return Es ?? (Es = Promise.all([Ld(n), t ?? import("../dist-C4JtXKkQ.js").then((o) => o.createGeometryKernel())]).then(([o, s]) => kf(o, s), (o) => {
    throw Es = void 0, o;
  })), Es;
}
function Tn(e) {
  for (let t = e, n = 0; t && n < 8; t = t.cause, n++) {
    if (typeof WebAssembly < "u" && t instanceof WebAssembly.RuntimeError || t instanceof RangeError && /memory|allocat/i.test(t.message))
      return !0;
    const o = t instanceof Error ? t.message : typeof t == "string" ? t : "";
    if (/\bAborted\(|out of memory|memory access out of bounds|bad_alloc|Cannot enlarge memory|memory may be damaged|kernel crashed/i.test(o))
      return !0;
  }
  return !1;
}
const W0 = (e) => {
  if (!e.section)
    throw new L("invalid-input", $("Give the section axis and up to five cut positions."));
  return e.section;
}, Ss = (e) => {
  const t = e.step?.bytes;
  if (t instanceof Uint8Array)
    return t;
  if (t instanceof ArrayBuffer)
    return new Uint8Array(t);
  throw new L("invalid-input", $("Give the STEP file to import."));
};
function Y0(e, t) {
  if (!t.freeform)
    throw new L("invalid-input", $("Give the cage to build."));
  const { cage: n, thickness: o, name: s } = t.freeform, r = Ef(e.kernel, n, { ...o !== void 0 ? { thickness: o } : {}, ...s ? { name: s } : {} });
  return { body: r.body, kind: r.kind, pieces: r.pieces, checks: r.checks, buildMs: r.timing.buildMs, checkMs: r.timing.checkMs };
}
function Pf(e, t, n = 0, o = {}) {
  const s = performance.now();
  return { ...t.operation === "measure" ? { operation: "measure", ...e.measure(t.document, t.bodies, o) } : t.operation === "feature-display" ? { operation: "feature-display", ...e.featureDisplays(t.document, t.bodies, o) } : t.operation === "edge-names" ? { operation: "edge-names", ...e.edgeNames(t.document, t.bodies, o) } : t.operation === "flat-pattern" ? { operation: "flat-pattern", ...e.flatPatterns(t.document, t.bodies, t.flat ?? {}, o) } : t.operation === "edges" ? { operation: "edges", ...e.edges(t.document, t.bodies, o) } : t.operation === "drawing" ? { operation: "drawing", ...e.drawing(t.document, t.bodies, o) } : t.operation === "section" ? { operation: "section", ...e.section(t.document, t.bodies, W0(t), o) } : t.operation === "import-step" || t.operation === "import-iges" ? { operation: t.operation, ...e.importStep(Ss(t), t.step.name, o) } : t.operation === "import-freecad" ? { operation: "import-freecad", ...e.importFreecad(Ss(t), t.step.name, o) } : t.operation === "import-step-features" ? { operation: "import-step-features", ...e.importStepFeatures(Ss(t), t.step.name, Object.keys(t.document.parametric?.parameters ?? {}), o) } : t.operation === "faces" ? { operation: "faces", ...e.faces(t.document, t.bodies, o, t.faceMesh === !0) } : t.operation === "freeform" ? { operation: "freeform", kernel: e.info, ...Y0(e, t) } : t.operation === "step-evidence" ? { operation: "step-evidence", ...e.stepEvidence(t.step ? { bytes: Ss(t), file: t.step.name } : { doc: t.document, ids: t.bodies }, o) } : { operation: "export-step", ...e.exportStep(t.document, t.bodies, o) }, timing: { loadMs: n, runMs: performance.now() - s, memoryBytes: e.kernel.memory().heap } };
}
function q0(e = {}) {
  const { limits: t, ...n } = e, o = { ...t && typeof t.maxMemoryBytes == "number" && typeof t.requestTimeoutMs == "number" ? kl(t) : {}, ...n }, s = () => new Error($("Request cancelled"));
  return {
    async run(r, i) {
      if (i?.aborted)
        throw s();
      const a = performance.now(), c = await Nf(o), f = performance.now();
      if (i?.aborted || (await new Promise((l) => setTimeout(l, 0)), i?.aborted))
        throw s();
      const u = Pf(c, r, f - a, { limits: t });
      if (i?.aborted)
        throw s();
      return u;
    }
  };
}
var e1 = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  CURVED_EDGE_WEIGHT: Ri,
  CrossCheckError: To,
  EXACT_KERNEL_ID: dl,
  EXACT_KERNEL_PACKAGE: ul,
  EXACT_KERNEL_VERSION: hl,
  EXACT_LIMITS_DESKTOP: bp,
  EXACT_LIMITS_NONE: yp,
  EXACT_LIMITS_TABLET: Al,
  ExactKernelError: L,
  ExactLoweringError: wo,
  IGES_ENTITY_NAMES: rf,
  MANY_LOOPS: $l,
  MAX_DRAWING_EDGES: ri,
  MAX_DRAWING_FACES: si,
  MAX_DRAWING_TRIANGLES: qs,
  MAX_EXACT_BODIES: mn,
  MAX_IGES_BODIES: Xn,
  MAX_IGES_ENTITIES: ci,
  MAX_IGES_FACES: Fs,
  MAX_IGES_IMPORT_BYTES: ai,
  MAX_IGES_INSTANCES: li,
  MAX_IGES_POLES: Ht,
  MAX_LISTED_EDGES: zs,
  MAX_PICK_TRIANGLES: Tf,
  MAX_POLYHEDRON_FACES: Yr,
  MAX_RECOGNISED_FACES: di,
  MAX_SECTION_EDGES: ii,
  MAX_SECTION_PLANES: Jl,
  MAX_STEP_BYTES: Sf,
  MIN_EXACT_SEGMENTS: Wr,
  buildFreeform: Ef,
  cadScript: cp,
  checkExactFeatureCost: Pl,
  checkedKernel: ji,
  compareSolids: Rt,
  compareWithMesh: Gl,
  createBrepCache: jo,
  createExactBackend: Nf,
  createExactBackendFromKernel: kf,
  createInThreadExactHost: q0,
  detectGridCreases: Vl,
  displayMesh: Qr,
  displayTessellation: wn,
  drawingMeshTolerance: Yi,
  evaluateCadScript: ap,
  exactDrawingBody: ql,
  exactDrawingData: Zl,
  exactFeatureCost: Nl,
  exactFeatureDisplay: Ll,
  exactGuardSeconds: Il,
  exactKernelIdentity: pl,
  exactKernelOptions: kl,
  exactSectionData: ef,
  exactTargets: Af,
  faceNotes: xo,
  facewiseMesh: Rn,
  featureEdges: Ki,
  guardKernel: Bl,
  igesToStep: cf,
  importFreecadFile: hf,
  importIgesBodies: ff,
  importStepBodies: jl,
  importStepFeatures: vf,
  isFatalExactError: Tn,
  isGuarded: Wp,
  isIgesFileName: hi,
  lowerCodeShape: ar,
  lowerDocumentBody: ur,
  lowerDocumentNode: nn,
  readIges: nf,
  readStoredBody: os,
  resolveExactLimits: wp,
  resolveFeatureEdges: Xo,
  revolveProfile: Di,
  runExactRequest: Pf,
  sectionEdges: Ql,
  sketchProfile: Bo,
  stepFeatureReport: $f,
  stepFileEvidence: yi,
  stepHoles: z0,
  storedBody: Dt,
  triangulatePolygon: Sl
});
export {
  Q0 as a,
  $u as b,
  Yt as c,
  e1 as d,
  Nu as i,
  zu as p,
  Ii as r,
  Au as s
};
