import { c as C } from "./printability-pVWSJ6Zc.js";
import "./geometry.worker-wA6rM4T3.js";
function T(r) {
  const n = r.positions, m = r.indices;
  let M = 0;
  for (let x = 0; x < m.length; x += 3) {
    const c = m[x] * 3, u = m[x + 1] * 3, g = m[x + 2] * 3, e = n[u] - n[c], l = n[u + 1] - n[c + 1], s = n[u + 2] - n[c + 2], t = n[g] - n[c], p = n[g + 1] - n[c + 1], o = n[g + 2] - n[c + 2];
    M += Math.hypot(l * o - s * p, s * t - e * o, e * p - l * t) / 2;
  }
  return M;
}
const z = 1e-3;
function A(r, n, m, M, x, c) {
  const u = (o) => m === "xy" ? o < 2 : ["x", "y", "z"].indexOf(m) === o, g = c?.(n, { min: r.bounds.min.map((o, f) => o - (u(f) ? M : 0) - 0.01), max: r.bounds.max.map((o, f) => o + (u(f) ? M : 0) + 0.01) }) ?? (c ? void 0 : n);
  if (!g)
    return { overlapMm3: 0, gapMm: null };
  const e = (o) => {
    const f = o.every((i) => i === 0) ? r : { ...r, positions: Float32Array.from(r.positions, (i, a) => i + o[a % 3]), bounds: { min: r.bounds.min.map((i, a) => i + o[a]), max: r.bounds.max.map((i, a) => i + o[a]) } };
    return x([f, g], { minVolumeMm3: z }).interfering.reduce((i, a) => i + a.volumeMm3, 0);
  }, l = e([0, 0, 0]);
  if (l > 0)
    return { overlapMm3: l, gapMm: 0 };
  const s = m === "xy" ? [0, 1] : [["x", "y", "z"].indexOf(m)];
  let t = null, p;
  for (const o of s)
    for (const f of [1, -1]) {
      const i = (d) => {
        const v = [0, 0, 0];
        return v[o] = f * d, v;
      };
      if (!(e(i(M)) > 0))
        continue;
      let a = 0, y = M;
      for (let d = 0; d < 8; d++) {
        const v = (a + y) / 2;
        e(i(v)) > 0 ? y = v : a = v;
      }
      const h = Math.floor(a * 1e3) / 1e3;
      (t === null || h < t) && (t = h, p = `${f > 0 ? "+" : "-"}${"XYZ"[o]}`);
    }
  return { overlapMm3: 0, gapMm: t, ...p ? { towards: p } : {} };
}
function O(r, n, m, M) {
  const c = r.filter((e) => !e.reference && !e.hole).map((e) => ({ id: e.id, name: e.name, volumeMm3: e.volume, areaMm2: T(e), boundsMm: { min: [...e.bounds.min], max: [...e.bounds.max] } }));
  let u;
  if (n.interference) {
    const e = m(r, {
      ...n.interference.clearanceMm !== void 0 ? { clearanceMm: n.interference.clearanceMm } : {},
      ...n.interference.minVolumeMm3 !== void 0 ? { minVolumeMm3: n.interference.minVolumeMm3 } : {}
    });
    u = { interfering: e.interfering.map(({ a: l, b: s, volumeMm3: t }) => ({ a: l, b: s, volumeMm3: t })), closerThanClearance: e.closerThanClearance.map(({ a: l, b: s, gapMm: t }) => ({ a: l, b: s, gapMm: t })) };
  }
  const g = n.gaps?.flatMap(({ a: e, b: l, searchMm: s, direction: t }) => {
    const p = r.find((d) => d.id === e), o = r.find((d) => d.id === l);
    if (!p || !o || !p.indices.length || !o.indices.length)
      return [];
    const f = { ...p, reference: !1, hole: !1 }, i = { ...o, reference: !1, hole: !1 };
    if (t)
      return [{ a: e, b: l, searchMm: s, direction: t, ...A(f, i, t, s, m, M) }];
    const a = m([f, i], { clearanceMm: s }), y = a.interfering.reduce((d, v) => d + v.volumeMm3, 0), h = a.closerThanClearance[0];
    return [{ a: e, b: l, searchMm: s, overlapMm3: y, gapMm: y > 0 ? 0 : h ? h.gapMm < 1e-6 ? 0 : h.gapMm : null }];
  });
  return { bodies: c, ...u ? { interference: u } : {}, ...g ? { gaps: g } : {}, ...n.printability ? { printability: { issues: [...C(r).issues] } } : {} };
}
export {
  O as measureDesign
};
