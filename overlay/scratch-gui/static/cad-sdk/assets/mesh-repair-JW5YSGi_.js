import { x as Xe, t as Ee, y as ft, A as lt, B as Ye, D as ut, I as Je, C as ze } from "./geometry.worker-wA6rM4T3.js";
import { T as ht, c as dt } from "./printability-pVWSJ6Zc.js";
function Be(e, n) {
  const { positions: d, indices: u } = e, r = () => {
    throw new Error(Ee("The mesh has invalid or excessive triangle data."));
  };
  (d.length % 3 || u.length % 3) && r();
  const o = n ? new Float64Array(d.length) : void 0;
  for (let t = 0; t < d.length; t += 3) {
    o && n && o.set(Xe([d[t], d[t + 1], d[t + 2]], n), t);
    const c = o ?? d;
    (!Number.isFinite(c[t]) || !Number.isFinite(c[t + 1]) || !Number.isFinite(c[t + 2])) && r();
  }
  for (let t = 0; t < u.length; t++)
    (!Number.isInteger(u[t]) || u[t] < 0 || u[t] >= d.length / 3) && r();
  return { positions: o ?? d, indices: u };
}
function ye(e, n) {
  const d = e.indices[n] * 3, u = e.positions;
  return [u[d], u[d + 1], u[d + 2]];
}
const Oe = (e, n) => [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2, (e[2] + n[2]) / 2];
function Ce(e, n, d) {
  return [e.join(), n.join(), d.join()].sort().join("|");
}
function Le(e, n, d) {
  const u = { maxMm: null, rmsMm: null, samples: 0 };
  if (!e.indices.length || !n.indices.length)
    return u;
  const r = /* @__PURE__ */ new Set();
  for (let i = 0; i < n.indices.length; i += 3) {
    const l = ye(n, i), s = ye(n, i + 1), f = ye(n, i + 2), v = s[0] - l[0], h = s[1] - l[1], w = s[2] - l[2], k = f[0] - l[0], I = f[1] - l[1], m = f[2] - l[2];
    Math.hypot(h * m - w * I, w * k - v * m, v * I - h * k) >= 2e-12 && r.add(Ce(l, s, f));
  }
  if (!r.size)
    return u;
  let o, t = 0, c = 0, g;
  const p = d ? new Float64Array(e.indices.length / 3) : void 0;
  for (let i = 0; i < e.indices.length; i += 3) {
    const l = ye(e, i), s = ye(e, i + 1), f = ye(e, i + 2);
    if (r.has(Ce(l, s, f)))
      continue;
    o ?? (o = new ht({ vertices: n.positions, triangles: n.indices }));
    const v = [(l[0] + s[0] + f[0]) / 3, (l[1] + s[1] + f[1]) / 3, (l[2] + s[2] + f[2]) / 3];
    for (const h of [l, s, f, Oe(l, s), Oe(s, f), Oe(f, l), v]) {
      const w = o.closestPoint(h);
      if (!w)
        return u;
      const k = w.distance;
      c += k * k, k > t && (t = k, g = { triangle: i / 3, point: h, nearest: w.point }), p && k > p[i / 3] && (p[i / 3] = k);
    }
  }
  const y = e.indices.length / 3 * 7;
  return { maxMm: t, rmsMm: Math.sqrt(c / y), samples: y, ...g ? { worst: g } : {}, ...p ? { faceMm: p } : {} };
}
function pt(e, n, d = {}) {
  const u = Be(e, d.transform), r = Be(n, d.transform), o = Le(u, r, !!d.perFace), t = Le(r, u, !!d.perFace);
  return {
    originalToRepaired: o,
    repairedToOriginal: t,
    maxMm: o.maxMm === null || t.maxMm === null ? null : Math.max(o.maxMm, t.maxMm)
  };
}
function Bt(e, n = 1) {
  const d = Ye * n;
  return e.map(({ c: u, v: r, p: o }) => {
    const t = new Array(9);
    for (let c = 0; c < 3; c++)
      t[c * 3] = r[c * 3] * d, t[c * 3 + 1] = r[c * 3 + 2] * d, t[c * 3 + 2] = -r[c * 3 + 1] * d;
    return { c: u, v: t, p: o };
  });
}
function Ct(e) {
  const n = [1 / 0, 1 / 0, 1 / 0], d = [-1 / 0, -1 / 0, -1 / 0];
  for (const { v: u } of e)
    for (let r = 0; r < 9; r++)
      n[r % 3] = Math.min(n[r % 3], u[r]), d[r % 3] = Math.max(d[r % 3], u[r]);
  return { min: n, max: d, size: d.map((u, r) => u - n[r]) };
}
function ce(e) {
  const n = e[3] - e[0], d = e[4] - e[1], u = e[5] - e[2], r = e[6] - e[0], o = e[7] - e[1], t = e[8] - e[2], c = d * t - u * o, g = u * r - n * t, p = n * o - d * r, y = Math.hypot(c, g, p);
  return y === 0 ? null : [c / y, g / y, p / y, y / 2];
}
function gt(e, n) {
  const d = /* @__PURE__ */ new Map(), u = [], r = [], o = (t, c, g) => {
    const p = Math.round(t / n), y = Math.round(c / n), i = Math.round(g / n);
    for (let v = -1; v <= 1; v++)
      for (let h = -1; h <= 1; h++)
        for (let w = -1; w <= 1; w++) {
          const k = d.get(`${p + v},${y + h},${i + w}`);
          if (k)
            for (const I of k) {
              const m = u[I];
              if (Math.abs(m[0] - t) <= n && Math.abs(m[1] - c) <= n && Math.abs(m[2] - g) <= n)
                return I;
            }
        }
    const l = u.length;
    u.push([t, c, g]);
    const s = `${p},${y},${i}`;
    let f = d.get(s);
    return f || d.set(s, f = []), f.push(l), l;
  };
  for (const t of e) {
    const c = o(t.v[0], t.v[1], t.v[2]), g = o(t.v[3], t.v[4], t.v[5]), p = o(t.v[6], t.v[7], t.v[8]);
    c === g || g === p || c === p || r.push([c, g, p, t.c]);
  }
  return { verts: u, faces: r };
}
const he = (e, n) => e < n ? `${e},${n}` : `${n},${e}`;
function Ae(e) {
  const n = /* @__PURE__ */ new Map();
  for (const [d, u, r] of e)
    for (const [o, t] of [[d, u], [u, r], [r, d]])
      n.set(he(o, t), (n.get(he(o, t)) ?? 0) + 1);
  return n;
}
function Ze(e, n) {
  const { verts: d } = e;
  let u = e.faces;
  for (let r = 0; r < 8; r++) {
    const o = Ae(u), t = (f, v) => o.get(he(f, v)) === 1, c = /* @__PURE__ */ new Set();
    for (const [f, v] of o)
      if (v === 1)
        for (const h of f.split(","))
          c.add(+h);
    const g = 2, p = /* @__PURE__ */ new Map();
    for (const f of c) {
      const v = d[f].map((w) => Math.floor(w / g)).join(",");
      let h = p.get(v);
      h || p.set(v, h = []), h.push(f);
    }
    const y = (f, v) => {
      const h = [0, 1, 2].map((I) => Math.floor((Math.min(f[I], v[I]) - n) / g)), w = [0, 1, 2].map((I) => Math.floor((Math.max(f[I], v[I]) + n) / g));
      if ((w[0] - h[0] + 1) * (w[1] - h[1] + 1) * (w[2] - h[2] + 1) > p.size)
        return c;
      const k = [];
      for (let I = h[0]; I <= w[0]; I++)
        for (let m = h[1]; m <= w[1]; m++)
          for (let b = h[2]; b <= w[2]; b++) {
            const a = p.get(`${I},${m},${b}`);
            a && k.push(...a);
          }
      return k;
    }, i = (f, v) => {
      const h = d[f], w = d[v], k = [w[0] - h[0], w[1] - h[1], w[2] - h[2]], I = k[0] * k[0] + k[1] * k[1] + k[2] * k[2], m = [];
      for (const b of y(h, w)) {
        if (b === f || b === v)
          continue;
        const a = d[b], M = [a[0] - h[0], a[1] - h[1], a[2] - h[2]], _ = (M[0] * k[0] + M[1] * k[1] + M[2] * k[2]) / I;
        if (_ <= 1e-6 || _ >= 1 - 1e-6)
          continue;
        const x = [M[0] - _ * k[0], M[1] - _ * k[1], M[2] - _ * k[2]];
        x[0] * x[0] + x[1] * x[1] + x[2] * x[2] < n * n && m.push([_, b]);
      }
      return m.sort((b, a) => b[0] - a[0]).map((b) => b[1]);
    };
    let l = 0;
    const s = [];
    for (const f of u) {
      const [v, h, w, k] = f;
      let I = null;
      for (const [x, z, O] of [[v, h, w], [h, w, v], [w, v, h]]) {
        if (!t(x, z))
          continue;
        const B = i(x, z);
        if (B.length) {
          I = [x, z, O, B];
          break;
        }
      }
      if (!I) {
        s.push(f);
        continue;
      }
      const [m, b, a, M] = I, _ = [m, ...M, b];
      for (let x = 0; x + 1 < _.length; x++)
        s.push([_[x], _[x + 1], a, k]);
      l++;
    }
    if (u = s, !l)
      break;
  }
  return { verts: d, faces: u };
}
function _e(e) {
  const { verts: n, faces: d } = e, u = /* @__PURE__ */ new Map(), r = (m, b) => d[m][b % 3];
  d.forEach((m, b) => {
    for (let a = 0; a < 3; a++) {
      const M = he(r(b, a), r(b, a + 1)), _ = { face: b, at: a, forward: r(b, a) < r(b, a + 1) }, x = u.get(M);
      x ? x.push(_) : u.set(M, [_]);
    }
  });
  const o = [...u.values()].filter((m) => m.length > 2 || m.length === 2 && m[0].forward === m[1].forward);
  if (!o.length)
    return e;
  const t = new Set(o.flatMap(([{ face: m, at: b }]) => [r(m, b), r(m, b + 1)])), c = Array.from({ length: d.length * 3 }, (m, b) => b), g = (m) => {
    for (; c[m] !== m; )
      m = c[m] = c[c[m]];
    return m;
  }, p = (m, b) => {
    c[g(m.face * 3 + m.at)] = g(b.face * 3 + (b.at + 1) % 3), c[g(m.face * 3 + (m.at + 1) % 3)] = g(b.face * 3 + b.at);
  }, y = [], i = (m, b) => [m[0] - b[0], m[1] - b[1], m[2] - b[2]], l = (m, b) => m[0] * b[0] + m[1] * b[1] + m[2] * b[2];
  for (const m of u.values()) {
    if (m.length === 2 && m[0].forward !== m[1].forward) {
      p(m[0], m[1]);
      continue;
    }
    if (m.length < 2)
      continue;
    const [b] = m, a = n[r(b.face, b.at)], M = i(n[r(b.face, b.at + 1)], a), _ = l(M, M), x = m.map(({ face: B, at: P }) => {
      const S = d[B], A = i(n[r(B, P + 2)], a), N = l(A, M) / _, j = A.map((K, U) => K - N * M[U]), C = ce([...n[S[0]], ...n[S[1]], ...n[S[2]]]) ?? [0, 0, 1, 0], G = Math.hypot(j[0], j[1], j[2]) || 1;
      return { d: j.map((K) => K / G), n: C };
    }), z = [];
    m.forEach((B, P) => {
      B.forward && m.forEach((S, A) => {
        if (S.forward)
          return;
        const N = Math.atan2(-l(x[A].d, x[P].n), l(x[A].d, x[P].d));
        z.push([N > 1e-6 ? N : N + 2 * Math.PI, P, A]);
      });
    });
    const O = /* @__PURE__ */ new Set();
    for (const [, B, P] of z.sort((S, A) => S[0] - A[0]))
      O.has(B) || O.has(P) || (O.add(B), O.add(P), p(m[B], m[P]), y.push([m[B], m[P]]));
  }
  const s = [...n], f = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Set(), h = (m, b) => {
    if (!t.has(m))
      return m;
    const a = g(b);
    let M = f.get(a);
    return M === void 0 && (v.has(m) ? (M = s.length, s.push([...n[m]])) : (M = m, v.add(m)), f.set(a, M)), M;
  }, w = d.map(([m, b, a, M], _) => [h(m, _ * 3), h(b, _ * 3 + 1), h(a, _ * 3 + 2), M]), k = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map();
  for (const [m, b] of y) {
    const a = w[m.face][m.at], M = w[m.face][(m.at + 1) % 3], _ = he(a, M);
    if (!k.has(_)) {
      k.add(_);
      continue;
    }
    const x = s.length;
    s.push(s[a].map((z, O) => (z + s[M][O]) / 2));
    for (const [z, O, B] of [[m.face, a, M], [b.face, M, a]]) {
      const P = I.get(z) ?? [w[z]], S = P.findIndex((C) => [0, 1, 2].some((G) => C[G] === O && C[(G + 1) % 3] === B));
      if (S < 0)
        continue;
      const A = P[S], N = [0, 1, 2].find((C) => A[C] === O && A[(C + 1) % 3] === B), j = A[(N + 2) % 3];
      P.splice(S, 1, [O, x, j, A[3]], [x, B, j, A[3]]), I.set(z, P);
    }
  }
  return I.size ? { verts: s, faces: [...w.map((m, b) => I.get(b)?.[0] ?? m), ...[...I.values()].flatMap((m) => m.slice(1))] } : { verts: s, faces: w };
}
const mt = 30, et = [{ across: !0, rings: !0 }, { across: !1, rings: !0 }, { across: !0, rings: !1 }, { across: !1, rings: !1 }];
function Mt({ verts: e, faces: n }, d) {
  const u = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  n.forEach(([p, y, i], l) => {
    for (const [s, f] of [[p, y], [y, i], [i, p]]) {
      const v = he(s, f);
      let h = u.get(v);
      h || u.set(v, h = [[], []]), h[s < f ? 0 : 1].push({ p: s, q: f, face: l });
    }
  });
  for (const [p, y] of u.values())
    for (const i of p.length > y.length ? p.slice(y.length) : y.slice(p.length)) {
      const l = r.get(i.p);
      l ? l.push(i) : r.set(i.p, [i]);
    }
  const o = (p, y) => {
    const i = r.get(y);
    if (!i?.length)
      return;
    let l = i.length - 1;
    if (d && p && i.length > 1) {
      const s = e[y], f = e[p.p].map((b, a) => b - s[a]), [v, h, w] = n[p.face], k = ce([...e[v], ...e[h], ...e[w]]) ?? [0, 0, 1, 0], I = [k[1] * f[2] - k[2] * f[1], k[2] * f[0] - k[0] * f[2], k[0] * f[1] - k[1] * f[0]];
      let m = 1 / 0;
      i.forEach(({ q: b }, a) => {
        const M = e[b].map((z, O) => z - s[O]), _ = Math.atan2(I[0] * M[0] + I[1] * M[1] + I[2] * M[2], f[0] * M[0] + f[1] * M[1] + f[2] * M[2]), x = _ >= -1e-9 ? _ : _ + 2 * Math.PI;
        x < m && (m = x, l = a);
      });
    }
    return i.splice(l, 1)[0];
  }, t = [], c = [];
  let g = 0;
  for (const p of r.keys())
    for (; r.get(p).length; ) {
      const y = [p], i = [], l = /* @__PURE__ */ new Map([[p, 0]]);
      for (; ; ) {
        const s = o(i[i.length - 1], y[y.length - 1]);
        if (!s) {
          y.length > 1 && g++;
          break;
        }
        i.push(s);
        const f = l.get(s.q);
        if (f === void 0) {
          l.set(s.q, y.length), y.push(s.q);
          continue;
        }
        const v = y.splice(f + 1);
        t.push([s.q, ...v]), c.push(n[i[f].face][3]), i.length = f;
        for (const h of v)
          l.delete(h);
        if (y.length === 1)
          break;
      }
    }
  return { loops: t, colours: c, stray: g };
}
function yt(e, n, d) {
  let u = 0;
  for (let r = 0; r < n.length; r++) {
    const o = n[r].map((c, g) => c - e[g]), t = n[(r + 1) % n.length].map((c, g) => c - e[g]);
    u += Math.atan2((o[1] * t[2] - o[2] * t[1]) * d[0] + (o[2] * t[0] - o[0] * t[2]) * d[1] + (o[0] * t[1] - o[1] * t[0]) * d[2], o[0] * t[0] + o[1] * t[1] + o[2] * t[2]);
  }
  return Math.abs(u) > Math.PI;
}
const tt = 320;
function Fe(e, n, d, u = !1) {
  const r = e.length;
  if (r < 3 || r > tt)
    return null;
  const o = e.map((i) => n[i]), t = new Float64Array(r * r).fill(1 / 0), c = new Int16Array(r * r).fill(-1), g = (i, l) => l - i === 1 || i === 0 && l === r - 1 || !d(e[i], e[l]);
  for (let i = 0; i + 1 < r; i++)
    t[i * r + i + 1] = 0;
  for (let i = 2; i < r; i++)
    for (let l = 0; l + i < r; l++) {
      const s = l + i;
      if (g(l, s))
        for (let f = l + 1; f < s; f++) {
          const v = t[l * r + f] + t[f * r + s];
          if (!(v < t[l * r + s]))
            continue;
          const h = ce([...o[l], ...o[f], ...o[s]])?.[3] ?? 0;
          h < 1e-9 && !u || v + h < t[l * r + s] && (t[l * r + s] = v + h, c[l * r + s] = f);
        }
    }
  if (!Number.isFinite(t[r - 1]))
    return null;
  const p = [], y = [[0, r - 1]];
  for (; y.length; ) {
    const [i, l] = y.pop();
    if (l - i < 2)
      continue;
    const s = c[i * r + l];
    p.push([i, s, l]), y.push([i, s], [s, l]);
  }
  return p;
}
function je(e, n, d = et[0]) {
  const u = [], r = [...e.verts], o = [...e.faces], { loops: t, colours: c, stray: g } = Mt({ verts: r, faces: o }, d.across), p = [], y = new Set(Ae(o).keys()), i = (h, w) => y.has(he(h, w));
  let l = g;
  const s = (h, w) => {
    p.push([o.length, o.length + h.length]);
    for (const [k, I, m] of h) {
      o.push([k, I, m, w]);
      for (const [b, a] of [[k, I], [I, m], [m, k]])
        y.add(he(b, a));
    }
  }, f = (h) => {
    const w = h.map((M) => r[M]), k = [0, 1, 2].map((M) => w.reduce((_, x) => _ + x[M], 0) / w.length), I = [0, 0, 0];
    for (let M = 0; M < w.length; M++) {
      const _ = w[M], x = w[(M + 1) % w.length];
      I[0] += (_[1] - x[1]) * (_[2] + x[2]), I[1] += (_[2] - x[2]) * (_[0] + x[0]), I[2] += (_[0] - x[0]) * (_[1] + x[1]);
    }
    const m = Math.hypot(I[0], I[1], I[2]), b = I.map((M) => M / (m || 1)), a = (M) => Math.abs((M[0] - k[0]) * b[0] + (M[1] - k[1]) * b[1] + (M[2] - k[2]) * b[2]);
    return { P: w, cen: k, len: m, u: b, off: a, flat: m > 0 && w.every((M) => a(M) < n) };
  }, v = /* @__PURE__ */ new Set();
  if (d.rings) {
    const h = t.map(f), w = t.map((b, a) => a).filter((b) => h[b].flat).sort((b, a) => h[b].len - h[a].len), k = t.map((b) => {
      const a = [1 / 0, 1 / 0, 1 / 0], M = [-1 / 0, -1 / 0, -1 / 0];
      for (const _ of b)
        for (let x = 0; x < 3; x++) {
          const z = r[_][x];
          z < a[x] && (a[x] = z), z > M[x] && (M[x] = z);
        }
      return { min: a, max: M };
    }), I = /* @__PURE__ */ new Map(), m = n * 2;
    for (let b = 0; b < w.length; b++) {
      const a = w[b], M = h[a], _ = k[a];
      let x;
      for (let z = b + 1; z < w.length; z++) {
        const O = w[z];
        if (h[O].len <= M.len)
          continue;
        const B = k[O];
        if (!(_.min[0] < B.min[0] - m || _.max[0] > B.max[0] + m || _.min[1] < B.min[1] - m || _.max[1] > B.max[1] + m || _.min[2] < B.min[2] - m || _.max[2] > B.max[2] + m) && h[O].u[0] * M.u[0] + h[O].u[1] * M.u[1] + h[O].u[2] * M.u[2] < -0.999 && M.P.every((P) => h[O].off(P) < m) && yt(M.P[0], h[O].P, h[O].u)) {
          x = O;
          break;
        }
      }
      if (x !== void 0) {
        const z = I.get(x);
        z ? z.push(a) : I.set(x, [a]), v.add(a);
      }
    }
    for (const [b, a] of I) {
      if (v.has(b)) {
        a.forEach((x) => v.delete(x));
        continue;
      }
      let M = t[b];
      for (const x of a) {
        let z = [0, 0], O = 1 / 0;
        M.forEach((A, N) => t[x].forEach((j, C) => {
          const G = Math.hypot(...r[A].map((K, U) => K - r[j][U]));
          G < O && (O = G, z = [N, C]);
        }));
        const [B, P] = z, S = t[x];
        M = [...M.slice(0, B + 1), ...S.slice(P), ...S.slice(0, P + 1), ...M.slice(B)];
      }
      const _ = We(M.map((x) => r[x]), h[b].u);
      if (!_) {
        a.forEach((x) => v.delete(x));
        continue;
      }
      u.push(t[b]), s(_.map(([x, z, O]) => [M[x], M[O], M[z]]), c[b]), v.add(b);
    }
  }
  return t.forEach((h, w) => {
    if (v.has(w))
      return;
    const k = c[w];
    if (h.length < 3) {
      l++;
      return;
    }
    const { P: I, cen: m, len: b, u: a, off: M, flat: _ } = f(h);
    if (_ && I.every((P, S) => {
      const A = ce([...m, ...P, ...I[(S + 1) % I.length]]);
      return !!A && A[0] * a[0] + A[1] * a[1] + A[2] * a[2] > 0.5;
    })) {
      const P = r.length;
      r.push(m), u.push(h), s(h.map((S, A) => [P, h[(A + 1) % h.length], S]), k);
      return;
    }
    const z = b > 0 && I.every((P) => M(P) < n * 5) ? We(I, a) : null, B = z?.every(([P, S, A]) => [[P, S], [S, A], [A, P]].every(([N, j]) => Math.abs(N - j) === 1 || Math.abs(N - j) === h.length - 1 || !i(h[N], h[j]))) ? z : Fe(h, r, i) ?? z ?? Fe(h, r, () => !1) ?? Fe(h, r, () => !1, !0);
    if (!B) {
      if (!(b > 0 && I.every((S, A) => {
        const N = ce([...m, ...S, ...I[(A + 1) % I.length]]);
        return !!N && N[0] * a[0] + N[1] * a[1] + N[2] * a[2] > 0.05;
      }))) {
        l++;
        return;
      }
      const P = r.length;
      r.push(m), u.push(h), s(h.map((S, A) => [P, h[(A + 1) % h.length], S]), k);
      return;
    }
    u.push(h), s(B.map(([P, S, A]) => [h[P], h[A], h[S]]), k);
  }), { verts: r, faces: o, capped: p.length, skipped: l, caps: p, loops: u };
}
const He = /* @__PURE__ */ new WeakMap();
function Me(e) {
  let n = He.get(e.faces);
  return n || He.set(e.faces, n = new Je(e)), n;
}
const ge = (e, n) => Me(e).winding(n), pe = 0.1, Ie = 5e-3, wt = 0.05;
function De(e, n, d) {
  let u = 0;
  for (const r of e) {
    const o = d[r];
    let t = 1 / 0;
    n.forEach((c, g) => {
      const p = d[c], y = d[n[(g + 1) % n.length]], i = y.map((f, v) => f - p[v]), l = i[0] * i[0] + i[1] * i[1] + i[2] * i[2], s = l ? Math.max(0, Math.min(1, ((o[0] - p[0]) * i[0] + (o[1] - p[1]) * i[1] + (o[2] - p[2]) * i[2]) / l)) : 0;
      t = Math.min(t, Math.hypot(...o.map((f, v) => f - p[v] - s * i[v])));
    }), u = Math.max(u, t);
  }
  return u;
}
function nt(e, n, d, u) {
  return u.faces.length > 0 && e.every((r) => {
    const o = ce(r);
    return !o || o[3] < 1e-6 ? !0 : [[1 / 3, 1 / 3, 1 / 3], [0.6, 0.2, 0.2], [0.2, 0.6, 0.2], [0.2, 0.2, 0.6], [0.06, 0.47, 0.47], [0.47, 0.06, 0.47], [0.47, 0.47, 0.06]].every(([t, c, g]) => {
      const p = [0, 1, 2].map((y) => r[y] * t + r[y + 3] * c + r[y + 6] * g);
      return ge(u, p.map((y, i) => y + o[i] * pe)) > 0.5 || Me({ verts: n, faces: d }).near(p, pe);
    });
  });
}
function vt(e, n, d, u, r) {
  const o = e.length;
  if (o < 4 || o > tt || !u.faces.length)
    return null;
  const t = e.map((i) => n[i]), c = [0, 1, 2].map((i) => t.reduce((l, s) => l + s[i], 0) / o), g = [0, 0, 0];
  for (let i = 0; i < o; i++) {
    const l = t[i], s = t[(i + 1) % o];
    g[0] += (l[1] - s[1]) * (l[2] + s[2]), g[1] += (l[2] - s[2]) * (l[0] + s[0]), g[2] += (l[0] - s[0]) * (l[1] + s[1]);
  }
  const p = Math.hypot(g[0], g[1], g[2]);
  if (!p)
    return null;
  const y = Math.max(...t.map((i) => Math.hypot(...i.map((l, s) => l - c[s]))));
  for (let i = 0; i <= 20; i++)
    for (const l of i ? [1, -1] : [1]) {
      const s = c.map((v, h) => v + g[h] / p * l * i * 0.05 * y);
      if (ge(u, s) < 0.5 || !nt(t.map((v, h) => [...s, ...t[(h + 1) % o], ...v]), n, d, u))
        continue;
      const f = n.length;
      return n.push(s), e.map((v, h) => [f, e[(h + 1) % o], v, r]);
    }
  return null;
}
function Ve(e, n, d, u, r) {
  const o = e.length, t = [...n].reverse(), c = t.length, g = (h, w) => Math.hypot(...d[e[h % o]].map((k, I) => k - d[t[w % c]][I]));
  if (De(e, n, d) > u || De(n, e, d) > u)
    return null;
  let p = 0, y = 0, i = 1 / 0;
  for (let h = 0; h < o; h++)
    for (let w = 0; w < c; w++)
      g(h, w) < i && (i = g(h, w), p = h, y = w);
  const l = [];
  let s = 0, f = 0;
  for (; s < o || f < c; ) {
    const h = f >= c || s < o && g(p + s + 1, y + f) <= g(p + s, y + f + 1), w = e[(p + s) % o], k = t[(y + f) % c];
    h ? (l.push([e[(p + s + 1) % o], w, k, r]), s++) : (l.push([w, k, t[(y + f + 1) % c], r]), f++);
  }
  const v = l.filter(([h, w, k]) => h !== w && w !== k && h !== k);
  return v.length ? v : null;
}
const le = 2.5, bt = 12, st = 0.1, ot = 0.2;
function xt(e, n, d, u) {
  const r = { dropped: 0, thickened: 0, areaMm2: 0, from: 1 / 0 }, { verts: o, caps: t, loops: c } = n, g = { count: 0, areaMm2: 0 };
  let { faces: p, skipped: y } = n;
  const i = p, l = e.faces, s = { verts: o, faces: l }, f = (E, ...F) => {
    const R = E.map(([Z, q, D]) => ({ c: [0, 1, 2].map((Q) => (o[Z][Q] + o[q][Q] + o[D][Q]) / 3), n: ce([...o[Z], ...o[q], ...o[D]]) })).flatMap(({ c: Z, n: q }) => q ? [{ c: Z, n: q }] : []).sort((Z, q) => q.n[3] - Z.n[3]), $ = R.reduce((Z, q) => Z + q.n[3], 0);
    let T = 0, H = 0, ne = !1;
    for (const { c: Z, n: q } of R.slice(0, c.length > 200 ? 4 : 8)) {
      if (Me(s).near(Z, pe))
        continue;
      const D = Z.map((W, ee) => W + q[ee] * pe), Q = ge(s, D);
      if (!(Q > 0.9)) {
        F.reduce((W, ee) => W + ge({ verts: o, faces: ee }, D), Q) <= 0.5 && (ne = !0);
        for (const W of ut) {
          const ee = W[0] * q[0] + W[1] * q[1] + W[2] * q[2];
          if (ee < 0.15 || Me(s).ray(D, W, !0))
            continue;
          T++;
          const L = Me(s).ray(Z, W.map((ae) => -ae));
          (!L || !L.back && L.far * ee > pe * 2) && H++;
        }
      }
    }
    const J = T > 0;
    return { shows: ne || J, seen: J, founded: H <= 0.1 * T || $ <= wt, area: $ };
  };
  let v = 0;
  const h = (E) => {
    E.seen ? (g.count++, g.areaMm2 += E.area) : E.shows && (v += E.area);
  }, w = p.map((E, F) => F), k = (E) => {
    for (; w[E] !== E; )
      E = w[E] = w[w[E]];
    return E;
  }, I = /* @__PURE__ */ new Map();
  p.forEach((E, F) => {
    for (const [R, $] of [[E[0], E[1]], [E[1], E[2]], [E[2], E[0]]]) {
      const T = he(R, $), H = I.get(T);
      H === void 0 ? I.set(T, F) : w[k(F)] = k(H);
    }
  });
  const m = /* @__PURE__ */ new Map();
  t.length && p.forEach(([E, F, R], $) => {
    const T = k($), H = o[p[T][0]], [ne, J, Z] = [E, F, R].map((D) => o[D].map((Q, W) => Q - H[W])), q = m.get(T) ?? { volume: 0, area: 0 };
    q.volume += (ne[0] * (J[1] * Z[2] - J[2] * Z[1]) - ne[1] * (J[0] * Z[2] - J[2] * Z[0]) + ne[2] * (J[0] * Z[1] - J[1] * Z[0])) / 6, q.area += ce([...o[E], ...o[F], ...o[R]])?.[3] ?? 0, m.set(T, q);
  });
  const b = c.map((E) => {
    const F = [1 / 0, 1 / 0, 1 / 0], R = [-1 / 0, -1 / 0, -1 / 0];
    for (const $ of E)
      for (let T = 0; T < 3; T++)
        F[T] = Math.min(F[T], o[$][T]), R[T] = Math.max(R[T], o[$][T]);
    return { min: F, max: R };
  }), a = (E, F) => {
    const R = c[E], $ = R.length;
    if (c[F].length !== $)
      return;
    const [T, H] = [b[E], b[F]];
    if ([0, 1, 2].some((L) => Math.abs(T.max[L] - T.min[L] - H.max[L] + H.min[L]) > 2 * le + 0.1) || [0, 1, 2].some((L) => Math.abs(T.max[L] - T.min[L] - H.max[L] + H.min[L]) > 0.1) && [0, 1, 2].some((L) => Math.abs(T.max[L] - H.max[L]) > le + 0.1 || Math.abs(T.min[L] - H.min[L]) > le + 0.1))
      return;
    const ne = [...c[F]].reverse();
    let J;
    for (let L = 0; L < $; L++) {
      const ae = R.map((se, ie) => ne[(ie + L) % $]), oe = R.reduce((se, ie, fe) => se + Math.hypot(...o[ie].map((it, ct) => it - o[ae[fe]][ct])), 0) / $;
      (!J || oe < J.far) && (J = { b: ae, far: oe });
    }
    if (!J || J.far <= Ie)
      return;
    const { b: Z, far: q } = J, D = [0, 1, 2].map((L) => R.reduce((ae, oe, se) => ae + o[Z[se]][L] - o[oe][L], 0) / $), Q = Math.max(0.02, 0.05 * q), W = R.every((L, ae) => Math.hypot(...D.map((oe, se) => o[Z[ae]][se] - o[L][se] - oe)) <= Q), ee = !W && q <= le && R.every((L, ae) => Math.abs(Math.hypot(...o[L].map((oe, se) => oe - o[Z[ae]][se])) - q) <= Math.max(0.05, 0.15 * q));
    return W || ee ? J : void 0;
  }, M = t.map(([E, F]) => p.slice(E, F)), _ = M.flat(), x = (E, F) => {
    const R = c[E].join();
    let $ = u.get(R);
    return $ || u.set(R, $ = F()), $;
  }, z = t.map(([E], F) => {
    const { volume: R, area: $ } = m.get(k(E));
    return Math.abs(R) < Ie * $ ? void 0 : x(F, () => f(M[F], _));
  }), O = new Set(M.flatMap((E, F) => {
    const R = E.map(([$, T, H]) => ce([...o[$], ...o[T], ...o[H]])).filter(($) => !!$);
    return z[F] && (z[F].seen || d.has(F)) && R.some(($) => $[0] * R[0][0] + $[1] * R[0][1] + $[2] * R[0][2] < 0.999) ? [F] : [];
  })), B = /* @__PURE__ */ new Set(), P = t.map(([E]) => k(E)), S = p.map((E, F) => k(F));
  for (let E = O.size > 0; E; ) {
    E = !1;
    const F = new Set([...O].map((T) => P[T])), R = [];
    p.forEach((T, H) => {
      H < l.length && !F.has(S[H]) && R.push(T);
    }), M.forEach((T, H) => {
      F.has(P[H]) || R.push(...T);
    });
    const $ = { verts: o, faces: R };
    for (const T of [...O]) {
      const H = M[T].map((J) => [0, 1, 2].flatMap((Z) => o[J[Z]])), ne = !d.has(T) && nt(H, o, l, $) ? M[T] : vt(c[T], o, l, $, M[T][0][3]);
      ne && (M[T] = ne, z[T] = { shows: !1, seen: !1, founded: !0, area: 0 }, O.delete(T), B.add(T), E = !0);
    }
  }
  const A = M.flat();
  for (const E of O)
    z[E] = f(M[E], A);
  const N = z.map((E, F) => !E?.founded || d.has(F) && !B.has(F)), j = [], C = [], G = /* @__PURE__ */ new Map();
  t.forEach((E, F) => {
    if (N[F])
      j.push(F);
    else {
      C.push(M[F]);
      for (const R of M[F])
        G.set(R, F);
      h(z[F]);
    }
  });
  const K = /* @__PURE__ */ new Set(), U = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map();
  if (j.length)
    for (let E = 0; E < l.length; E++) {
      const F = S[E], R = V.get(F);
      R ? R.push(l[E]) : V.set(F, [l[E]]);
    }
  const re = (E) => {
    const F = o[E[0][0]];
    let R = 0, $ = 0;
    for (const [T, H, ne] of E) {
      const [J, Z, q] = [T, H, ne].map((D) => o[D].map((Q, W) => Q - F[W]));
      R += (J[0] * (Z[1] * q[2] - Z[2] * q[1]) - J[1] * (Z[0] * q[2] - Z[2] * q[0]) + J[2] * (Z[0] * q[1] - Z[1] * q[0])) / 6, $ += ce([...J, ...Z, ...q])?.[3] ?? 0;
    }
    return Math.abs(R) < Ie * $;
  }, te = (E, F, R, $ = !1) => {
    if (P[E] !== P[F])
      return !1;
    const T = V.get(P[E]) ?? [];
    if ($ && !re([...T, ...M.flatMap((ne, J) => J !== E && J !== F && P[J] === P[E] ? ne : []), ...R]))
      return !1;
    let H = U.get(P[E]);
    return H || U.set(P[E], H = { verts: o, faces: T }), R.every(([ne, J, Z]) => Me(H).near([0, 1, 2].map((q) => (o[ne][q] + o[J][q] + o[Z][q]) / 3), pe));
  };
  let X = C.length;
  const Y = g.areaMm2;
  if (j.length) {
    const E = [], F = (q) => {
      const D = c[q], Q = D.reduce((ee, L, ae) => ee + Math.hypot(...o[L].map((oe, se) => oe - o[D[(ae + 1) % D.length]][se])), 0);
      return M[q].reduce((ee, [L, ae, oe]) => ee + (ce([...o[L], ...o[ae], ...o[oe]])?.[3] ?? 0), 0) < Q / 2 * st;
    }, R = /* @__PURE__ */ new Map();
    for (const q of j) {
      if (F(q))
        continue;
      const D = c[q].length, Q = R.get(D);
      Q ? Q.push(q) : R.set(D, [q]);
    }
    for (const q of R.values())
      for (let D = 0; D < q.length; D++)
        for (let Q = D + 1; Q < q.length; Q++) {
          const W = q[D], ee = q[Q], L = a(W, ee);
          L && E.push({ i: W, j: ee, ...L });
        }
    const $ = K, T = [], H = t.map((q, D) => D).filter((q) => !!z[q]).sort((q, D) => b[q].min[0] - b[D].min[0]), ne = (q) => {
      let D = 0, Q = H.length;
      for (; D < Q; ) {
        const W = D + Q >> 1;
        b[H[W]].min[0] < q ? D = W + 1 : Q = W;
      }
      return D;
    };
    for (const q of j) {
      if ($.has(q) || !z[q])
        continue;
      const D = b[q];
      for (let Q = ne(D.min[0] - le); Q < H.length; Q++) {
        const W = H[Q], ee = b[W];
        if (ee.min[0] > D.min[0] + le)
          break;
        if (W === q || $.has(W) || Math.abs(D.max[0] - ee.max[0]) > le || Math.abs(D.min[1] - ee.min[1]) > le || Math.abs(D.max[1] - ee.max[1]) > le || Math.abs(D.min[2] - ee.min[2]) > le || Math.abs(D.max[2] - ee.max[2]) > le)
          continue;
        const L = Ve(c[q], c[W], o, le, i[t[q][0]][3]);
        if (!L || te(q, W, L, !0))
          continue;
        const ae = f(L, _, L);
        if (!ae.founded)
          continue;
        const oe = C.indexOf(M[W]);
        if (oe >= 0) {
          C.splice(oe, 1);
          const se = z[W];
          se.seen ? (g.count--, g.areaMm2 -= se.area) : se.shows && (v -= se.area);
        }
        $.add(q), $.add(W), T.push(...L), h(ae);
        break;
      }
    }
    const J = j.filter((q) => !$.has(q) && !!z[q]);
    if (J.length) {
      const q = /* @__PURE__ */ new Map();
      for (let D = 0; D < t.length; D++) {
        if ($.has(D) || !z[D])
          continue;
        const Q = c[D], W = Q.map((oe) => o[oe]), ee = [0, 0, 0], L = [0, 0, 0];
        for (let oe = 0; oe < W.length; oe++) {
          const se = W[oe], ie = W[(oe + 1) % W.length];
          ee[0] += se[0], ee[1] += se[1], ee[2] += se[2], L[0] += (se[1] - ie[1]) * (se[2] + ie[2]), L[1] += (se[2] - ie[2]) * (se[0] + ie[0]), L[2] += (se[0] - ie[0]) * (se[1] + ie[1]);
        }
        ee[0] /= W.length, ee[1] /= W.length, ee[2] /= W.length;
        const ae = Math.hypot(L[0], L[1], L[2]);
        ae > 1e-9 && q.set(D, { cen: ee, u: [L[0] / ae, L[1] / ae, L[2] / ae] });
      }
      for (const D of J) {
        const Q = q.get(D);
        if (!($.has(D) || !Q))
          for (const [W, ee] of q) {
            if (W === D || $.has(W) || Q.u[0] * ee.u[0] + Q.u[1] * ee.u[1] + Q.u[2] * ee.u[2] > -0.99)
              continue;
            const L = [Q.cen[0] - ee.cen[0], Q.cen[1] - ee.cen[1], Q.cen[2] - ee.cen[2]];
            if (Math.abs(L[0] * Q.u[0] + L[1] * Q.u[1] + L[2] * Q.u[2]) > 0.5 || Math.hypot(L[0], L[1], L[2]) > 0.5)
              continue;
            const oe = Ve(c[D], c[W], o, bt, i[t[D][0]][3]);
            if (!oe || te(D, W, oe, !0))
              continue;
            const se = f(oe, _, oe);
            if (!se.founded)
              continue;
            const ie = C.indexOf(M[W]);
            if (ie >= 0) {
              C.splice(ie, 1);
              const fe = z[W];
              fe.seen ? (g.count--, g.areaMm2 -= fe.area) : fe.shows && (v -= fe.area);
            }
            $.add(D), $.add(W), T.push(...oe), h(se);
            break;
          }
      }
    }
    const Z = [...l, ...C.flat(), ...T];
    for (const { i: q, j: D, b: Q } of E.sort((W, ee) => W.far - ee.far)) {
      if ($.has(q) || $.has(D))
        continue;
      const W = c[q], ee = W.length, L = i[t[q][0]][3], ae = W.flatMap((se, ie) => {
        const fe = (ie + 1) % ee;
        return [[W[fe], se, Q[ie], L], [W[fe], Q[ie], Q[fe], L]];
      });
      if (ae.some(([se, ie, fe]) => se === ie || ie === fe || se === fe) || te(q, D, ae))
        continue;
      const oe = f(ae, _, ae);
      oe.founded && ($.add(q), $.add(D), Z.push(...ae), h(oe), X++);
    }
    y += j.filter((q) => !$.has(q)).length, p = Z;
  } else
    p = [...l, ...C.flat()];
  if (j.length) {
    const E = /* @__PURE__ */ new Map();
    for (const F of j)
      if (!K.has(F) && !z[F]) {
        const R = k(t[F][0]), $ = E.get(R);
        $ ? $.push(F) : E.set(R, [F]);
      }
    if (E.size) {
      const F = kt(o, p, l.length, k, E);
      p = F.faces, r.dropped = F.dropped, r.thickened = F.thickened, r.areaMm2 = F.areaMm2, r.from = F.from, y -= [...E.values()].reduce((R, $) => R + $.length, 0);
    }
  }
  return { verts: o, faces: p, capped: X, skipped: y, visible: g, capsMm2: Y, unseenMm2: v, sheets: r, capOf: G, covers: j.some((E) => !!z[E] && !K.has(E)) };
}
function kt(e, n, d, u, r) {
  const o = /* @__PURE__ */ new Map(), t = [];
  n.forEach((l, s) => {
    const f = s < d ? u(s) : -1;
    if (r.has(f)) {
      const v = o.get(f);
      v ? v.push(l) : o.set(f, [l]);
    } else
      t.push(l);
  });
  const c = { verts: e, faces: t }, g = [...t];
  let p = 0, y = 0, i = 0;
  for (const l of o.values()) {
    const s = l.map(([a, M, _]) => ({ c: [0, 1, 2].map((x) => (e[a][x] + e[M][x] + e[_][x]) / 3), n: ce([...e[a], ...e[M], ...e[_]]) })).flatMap(({ c: a, n: M }) => M ? [{ c: a, n: M }] : []).sort((a, M) => M.n[3] - a.n[3]), f = s.reduce((a, M) => a + M.n[3], 0), v = Ae(l), h = [...v].filter(([, a]) => a === 1).reduce((a, [M]) => {
      const [_, x] = M.split(",").map(Number);
      return a + Math.hypot(...e[_].map((z, O) => z - e[x][O]));
    }, 0);
    if (!s.length || f < h / 2 * st) {
      p++;
      continue;
    }
    const w = s.slice(0, 8).map(({ c: a, n: M }) => ({ near: Me(c).near(a, pe), front: ge(c, a.map((_, x) => _ + M[x] * pe)), back: ge(c, a.map((_, x) => _ - M[x] * pe)) }));
    if (w.every((a) => a.near || a.front > 0.5 && a.back > 0.5)) {
      p++;
      continue;
    }
    const k = s[0].n, I = w.reduce((a, M) => a + M.front - M.back, 0) > 0.5 * w.length ? 1 : -1, m = /* @__PURE__ */ new Map(), b = (a) => {
      let M = m.get(a);
      return M === void 0 && (M = e.length, e.push(e[a].map((_, x) => _ + I * k[x] * ot)), m.set(a, M)), M;
    };
    for (const [a, M, _, x] of l) {
      const z = [b(a), b(_), b(M), x];
      I < 0 ? g.push([a, M, _, x], z) : g.push([a, _, M, x], [z[0], z[2], z[1], x]);
    }
    for (const [a, M, _, x] of l)
      for (const [z, O] of [[a, M], [M, _], [_, a]])
        if (v.get(he(z, O)) === 1) {
          const [B, P] = [b(z), b(O)];
          I < 0 ? g.push([O, z, B, x], [O, B, P, x]) : g.push([z, O, P, x], [z, P, B, x]);
        }
    y++, i += f;
  }
  return { faces: g, dropped: p, thickened: y, areaMm2: i, from: t.length };
}
function We(e, n) {
  const d = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  let u = [n[1] * d[2] - n[2] * d[1], n[2] * d[0] - n[0] * d[2], n[0] * d[1] - n[1] * d[0]];
  const r = Math.hypot(u[0], u[1], u[2]);
  u = u.map((i) => i / r);
  const o = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], t = e.map((i) => [i[0] * u[0] + i[1] * u[1] + i[2] * u[2], i[0] * o[0] + i[1] * o[1] + i[2] * o[2]]), c = (i, l, s) => (l[0] - i[0]) * (s[1] - i[1]) - (l[1] - i[1]) * (s[0] - i[0]), g = t.map((i, l) => l), p = [];
  let y = g.length * g.length;
  for (; g.length > 3 && y-- > 0; ) {
    let i = !1;
    for (let l = 0; l < g.length; l++) {
      const s = g[(l + g.length - 1) % g.length], f = g[l], v = g[(l + 1) % g.length], [h, w, k] = [t[s], t[f], t[v]];
      if (c(h, w, k) <= 1e-12)
        continue;
      const I = (b, a) => b[0] === a[0] && b[1] === a[1];
      if (!g.some((b) => {
        if (b === s || b === f || b === v)
          return !1;
        const a = t[b];
        return I(a, h) || I(a, w) || I(a, k) ? !1 : c(h, w, a) >= 0 && c(w, k, a) >= 0 && c(k, h, a) >= 0;
      })) {
        p.push([s, f, v]), g.splice(l, 1), i = !0;
        break;
      }
    }
    if (!i)
      return null;
  }
  if (g.length === 3) {
    if (c(t[g[0]], t[g[1]], t[g[2]]) <= 1e-12)
      return null;
    p.push([g[0], g[1], g[2]]);
  }
  return p.length === e.length - 2 ? p : null;
}
function Et(e, n) {
  if (!It(e))
    return 0;
  const { min: d, max: u } = Te(e), r = (u[0] - d[0]) * (u[1] - d[1]) * (u[2] - d[2]), o = 4e3;
  let t = 0;
  for (let c = 1; c <= o; c++) {
    const g = ge(e, [0.8191725133961645, 0.6710436067037893, 0.5497004779019703].map((p, y) => d[y] + (0.5 + c * p) % 1 * (u[y] - d[y])));
    g > 1.5 && (t += Math.round(g) - 1);
  }
  return n > 0 ? t / o * r / n : 0;
}
function It(e) {
  const n = e.faces.map(([c, g, p]) => ce([...e.verts[c], ...e.verts[g], ...e.verts[p]])), d = n.reduce((c, g) => c + (g ? g[3] : 0), 0);
  if (!d)
    return 0;
  const u = 120;
  let r = 0, o = d / u / 2, t = 0;
  return e.faces.forEach(([c, g, p], y) => {
    const i = n[y];
    if (!i || (r += i[3], r < o))
      return;
    const l = Math.floor((r - o) / (d / u)) + 1;
    o += l * d / u;
    const s = [0, 1, 2].map((f) => (e.verts[c][f] + e.verts[g][f] + e.verts[p][f]) / 3 - i[f] * pe);
    ge(e, s) > 1.5 && (t += l);
  }), t / u;
}
function Te({ verts: e, faces: n }) {
  const d = [1 / 0, 1 / 0, 1 / 0], u = [-1 / 0, -1 / 0, -1 / 0];
  for (const r of n)
    for (let o = 0; o < 3; o++)
      for (let t = 0; t < 3; t++) {
        const c = e[r[o]][t];
        d[t] = Math.min(d[t], c), u[t] = Math.max(u[t], c);
      }
  return { min: d, max: u };
}
const St = 2e-3;
function Ge({ faces: e }) {
  const n = /* @__PURE__ */ new Map();
  for (const [d, u, r] of e)
    for (const [o, t] of [[d, u], [u, r], [r, d]]) {
      const c = he(o, t), g = n.get(c) ?? 0, p = o < t ? 1 : 2;
      if (g & p)
        return !1;
      n.set(c, g | p);
    }
  return [...n.values()].every((d) => d === 3);
}
function $e({ verts: e, faces: n }) {
  const d = Ae(n), u = /* @__PURE__ */ new Map();
  for (const [i, l, s] of n)
    for (const [f, v] of [[i, l], [l, s], [s, i]])
      u.set(`${f},${v}`, (u.get(`${f},${v}`) ?? 0) + 1);
  let r = 0, o = 0, t = 0;
  for (const i of d.values())
    i === 1 ? r++ : i > 2 && o++;
  for (const i of u.values())
    i > 1 && t++;
  const c = [1 / 0, 1 / 0, 1 / 0], g = [-1 / 0, -1 / 0, -1 / 0];
  for (const i of e)
    for (let l = 0; l < 3; l++)
      c[l] = Math.min(c[l], i[l]), g[l] = Math.max(g[l], i[l]);
  let p = 0, y = 0;
  for (const [i, l, s] of n) {
    const [f, v, h] = [e[i], e[l], e[s]];
    y += ce([...f, ...v, ...h])?.[3] ?? 0, p += (f[0] * (v[1] * h[2] - v[2] * h[1]) - f[1] * (v[0] * h[2] - v[2] * h[0]) + f[2] * (v[0] * h[1] - v[1] * h[0])) / 6;
  }
  return {
    volume: p,
    triangles: n.length,
    vertices: e.length,
    edges: d.size,
    boundaryEdges: r,
    nonManifoldEdges: o,
    inconsistentlyOrientedEdges: t,
    watertight: r === 0 && o === 0 && t === 0 && p > Ie * y,
    sizeMm: g.map((i, l) => +(i - c[l]).toFixed(2))
  };
}
function Lt(e, { names: n = /* @__PURE__ */ new Map(), base: d = "model", weldMm: u = 0.015, repair: r = !0, placements: o, shift: t = [0, 0, 0] } = {}) {
  const c = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  for (const p of e) {
    let y = c.get(p.p);
    y || c.set(p.p, y = []), y.push(p);
  }
  return [...c].map(([p, y]) => {
    const i = o?.get(p), l = i && `${n.get(p)?.toLowerCase()} ${i.colour}`, s = l === void 0 ? void 0 : g.get(l);
    if (s && s.triangles === y.length) {
      const x = ft(s.matrix, i.matrix);
      if (x) {
        const z = Ye, B = { verts: s.shell.mesh.verts.map((P) => {
          const S = (P[0] - t[0]) / z, A = -(P[2] - t[2]) / z, N = (P[1] - t[1]) / z, [j, C, G] = [0, 4, 8].map((K) => x[K] * S + x[K + 1] * A + x[K + 2] * N + x[K + 3]);
          return [j * z + t[0], G * z + t[1], -C * z + t[2]];
        }), faces: s.shell.mesh.faces };
        return { ...s.shell, mesh: B, instance: p, report: $e(B) };
      }
    }
    let f = gt(y, u), v = { capped: 0, leftOpen: 0 }, h = { count: 0, areaMm2: 0 }, w, k;
    if (r) {
      const x = _e(Ze(f, 5e-3)), z = Te(x);
      let O, B = !1, P = !1;
      const S = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map();
      for (const N of et) {
        const j = je(x, 0.02, N), C = /* @__PURE__ */ new Set(), G = j.loops.map((K) => K.join()).join(";") + j.skipped;
        if (!S.has(G)) {
          S.add(G);
          for (let K = 0; K < 5; K++) {
            const U = xt(x, { ...j, verts: [...j.verts] }, C, A), V = _e({ verts: U.verts, faces: U.faces });
            if (!Ge(V)) {
              U.covers && (B = !0), P = U.skipped > mt;
              break;
            }
            const re = Te(V), te = 0.02 + (U.sheets.thickened ? ot : 0), X = [0, 1, 2].some((E) => z.min[E] - re.min[E] > te || re.max[E] - z.max[E] > te || re.min[E] - z.min[E] > 0.02 || z.max[E] - re.max[E] > 0.02), Y = lt(x, V, U.sheets.from);
            if (X || Y.shape > St) {
              B = !0;
              const E = C.size;
              for (const F of Y.covering) {
                const R = U.capOf.get(U.faces[F]);
                R !== void 0 && C.add(R);
              }
              if (C.size > E)
                continue;
              break;
            }
            (!O || Y.shape + Y.unfinished < O.look.shape + O.look.unfinished) && (O = { mesh: V, settled: U, look: Y });
            break;
          }
          if (P || O && !O.look.shape && !O.look.unfinished)
            break;
        }
      }
      if (O) {
        const { settled: N, look: j } = O;
        f = O.mesh, v = { capped: N.capped, leftOpen: 0 }, h = N.visible, k = { look: j, unseenMm2: N.unseenMm2, sheets: N.sheets };
      } else
        f = x, Ge(x) || (w = B ? "opening" : "unclosed");
    }
    let I = $e(f), m = !1;
    I.boundaryEdges === 0 && I.nonManifoldEdges === 0 && I.inconsistentlyOrientedEdges === 0 && I.volume < 0 && (f = { verts: f.verts, faces: f.faces.map(([x, z, O, B]) => [x, O, z, B]) }, I = $e(f), m = !0);
    const b = I.watertight ? Et(f, I.volume) : 0, a = /* @__PURE__ */ new Map();
    for (const [x, z, O, B] of f.faces) {
      const P = ce([...f.verts[x], ...f.verts[z], ...f.verts[O]]);
      a.set(B, (a.get(B) ?? 0) + (P ? P[3] : 0));
    }
    const M = [...a].sort((x, z) => z[1] - x[1])[0]?.[0] ?? "16", _ = { mesh: f, holes: v, visible: h, doubled: b, ...k ? { repair: k } : {}, ...w && !I.watertight ? { reason: w } : {}, colour: M, instance: p, name: n.get(p) ?? d, report: I, turned: m };
    return l !== void 0 && !s && g.set(l, { shell: _, matrix: i.matrix, triangles: y.length }), _;
  });
}
function at(e, n) {
  const d = [0, 1, 2].map((t) => e.reduce((c, g) => c + g[t], 0) / e.length), u = [0, 0, 0];
  for (let t = 0; t < e.length; t++) {
    const c = e[t], g = e[(t + 1) % e.length];
    for (let p = 0; p < 3; p++) {
      const y = (p + 1) % 3, i = (p + 2) % 3;
      u[p] += (c[y] - g[y]) * (c[i] + g[i]);
    }
  }
  const r = Math.hypot(...u), o = r > 0 && e.every((t) => Math.abs(u.reduce((c, g, p) => c + g * (t[p] - d[p]), 0)) < r * n);
  return { centre: d, flat: o };
}
function _t(e, n, d) {
  let u = 0, r = 0, o = 0;
  const t = /* @__PURE__ */ new Set();
  for (const c of e.keys()) {
    if (t.has(c))
      continue;
    const g = [c];
    t.add(c);
    for (const l of g)
      for (const s of e.get(l))
        t.has(s) || (t.add(s), g.push(s));
    if (g.some((l) => e.get(l).length !== 2)) {
      o++;
      continue;
    }
    let p = -1, y = c;
    const i = [];
    do {
      i.push(n[y]);
      const [l, s] = e.get(y), f = l === p ? s : l;
      p = y, y = f;
    } while (y !== c);
    at(i, d).flat ? u++ : r++;
  }
  return { planarHoles: u, nonPlanarHoles: r, irregularBoundaries: o };
}
function rt(e, [n, d, u], r) {
  const o = (t, c) => Math.hypot(e[t][0] - e[c][0], e[t][1] - e[c][1], e[t][2] - e[c][2]);
  return r ? 2 * r / Math.max(o(n, d), o(d, u), o(u, n)) : 0;
}
function At({ verts: e, faces: n }, d, u, r, o) {
  const t = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), g = {}, p = (b, ...a) => {
    if (!r)
      return;
    const M = g[b] ?? (g[b] = []);
    M.length < 512 && M.push(a.map((_) => e[_]));
  }, y = (b, [a, M, _]) => p(b, a, M, _, a);
  let i = 0, l = 0, s = 0, f = 0, v = 0;
  for (const [b, a] of n.entries()) {
    const [M, _, x] = a, z = ce([...e[M], ...e[_], ...e[x]])?.[3] ?? 0;
    if (v += z, z ? rt(e, a, z) <= d && (l++, y("sliverTriangles", a)) : (i++, y("degenerateTriangles", a)), M === _ || _ === x || x === M)
      continue;
    const O = [M, _, x].sort((S, A) => S - A).join(), B = c.get(O) ?? { first: b, even: 0, odd: 0 }, P = B.even + B.odd;
    P === 1 && (s++, y("duplicateFaces", n[B.first])), P && (s++, y("duplicateFaces", a)), (M < _ ? 1 : 0) + (_ < x ? 1 : 0) + (x < M ? 1 : 0) == 2 ? B.even++ : B.odd++, c.set(O, B);
    for (const [S, A] of [[M, _], [_, x], [x, M]]) {
      const N = S < A ? S + "," + A : A + "," + S, j = t.get(N) ?? [0, 0];
      j[S < A ? 0 : 1]++, t.set(N, j);
    }
  }
  for (const b of c.values())
    f += Math.min(b.even, b.odd);
  const h = /* @__PURE__ */ new Map();
  let w = 0, k = 0, I = 0, m = 0;
  for (const [b, [a, M]] of t) {
    if (a === 1 && M === 1)
      continue;
    const [_, x] = b.split(",").map(Number);
    if (a + M === 1) {
      w++, p("openEdges", _, x);
      for (const [z, O] of [[_, x], [x, _]]) {
        const B = h.get(z) ?? [];
        B.push(O), h.set(z, B);
      }
    } else a + M > 2 ? (k++, p("nonManifoldEdges", _, x)) : (I++, p("flippedEdges", _, x));
  }
  if (I) {
    const b = o(n);
    m = b.turned, r && b.faces.forEach((a, M) => {
      a !== n[M] && y("inconsistentFaces", a);
    });
  }
  return {
    openEdges: w,
    nonManifoldEdges: k,
    flippedEdges: I,
    inconsistentFaces: m,
    degenerateTriangles: i,
    areaMm2: v,
    duplicateFaces: s,
    oppositePairs: f,
    sliverTriangles: l,
    ..._t(h, e, u),
    ...r ? { marks: g } : {}
  };
}
const Ke = 25e4, Ue = ["joined-corners", "degenerate", "duplicate", "inner-pair", "t-junction", "touching-edge", "turned-triangles", "closed-opening", "loose-piece", "turned-shell", "merged-shells", "resolved-self-crossing"], zt = 5e-3, Ot = 5e-3, de = (e, n) => e < n ? `${e},${n}` : `${n},${e}`, ke = (e, [n, d, u]) => ce([...e[n], ...e[d], ...e[u]])?.[3] ?? 0;
function Se(e, n) {
  let d = 0;
  for (const [u, r, o] of n) {
    const t = e[u], c = e[r], g = e[o];
    d += t[0] * (c[1] * g[2] - c[2] * g[1]) - t[1] * (c[0] * g[2] - c[2] * g[0]) + t[2] * (c[0] * g[1] - c[1] * g[0]);
  }
  return d / 6;
}
function qe(e, n, d, u = !1) {
  const r = At(e, n, d, u, Ne), o = Se(e.verts, e.faces), { openEdges: t, nonManifoldEdges: c, flippedEdges: g, degenerateTriangles: p, duplicateFaces: y } = r;
  return {
    ...r,
    triangles: e.faces.length,
    vertices: e.verts.length,
    shells: Pe(e.faces).length,
    closed: !t && !c && !g && !p && !y && o > 0,
    volumeMm3: o
  };
}
function Pe(e) {
  const n = e.map((o, t) => t), d = (o) => {
    for (; n[o] !== o; )
      o = n[o] = n[n[o]];
    return o;
  }, u = /* @__PURE__ */ new Map();
  e.forEach(([o, t, c], g) => {
    for (const [p, y] of [[o, t], [t, c], [c, o]]) {
      const i = de(p, y), l = u.get(i);
      l === void 0 ? u.set(i, g) : n[d(g)] = d(l);
    }
  });
  const r = /* @__PURE__ */ new Map();
  return e.forEach((o, t) => {
    const c = d(t), g = r.get(c);
    g ? g.push(t) : r.set(c, [t]);
  }), [...r.values()];
}
const we = (e, n) => [0, 1, 2].map((d) => (e[n[0]][d] + e[n[1]][d] + e[n[2]][d]) / 3), me = (e) => e.map((n) => Math.round(n * 1e3) / 1e3);
function Ne(e) {
  const n = /* @__PURE__ */ new Map();
  e.forEach(([g, p, y], i) => {
    for (const [l, s] of [[g, p], [p, y], [y, g]]) {
      const f = de(l, s), v = n.get(f);
      v ? v.push(i) : n.set(f, [i]);
    }
  });
  const d = (g, p, y) => [0, 1, 2].some((i) => g[i] === p && g[(i + 1) % 3] === y), u = new Int8Array(e.length).fill(-1), r = [...e];
  let o = 0, t = 0, c;
  for (let g = 0; g < e.length; g++) {
    if (u[g] >= 0)
      continue;
    const p = [g];
    u[g] = 0;
    let y = !1;
    for (let s = 0; s < p.length; s++) {
      const f = p[s], [v, h, w] = e[f];
      for (const [k, I] of [[v, h], [h, w], [w, v]]) {
        const m = n.get(de(k, I));
        if (m.length !== 2)
          continue;
        const b = m[0] === f ? m[1] : m[0], a = d(e[b], k, I), M = u[f] ^ (a ? 1 : 0);
        u[b] < 0 ? (u[b] = M, p.push(b)) : u[b] !== M && (y = !0);
      }
    }
    if (y) {
      t++, c ?? (c = p[0]);
      for (const s of p)
        u[s] = 0;
      continue;
    }
    const i = p.filter((s) => u[s] === 1).length, l = i * 2 > p.length;
    for (const s of p)
      if (u[s] === 1 !== l) {
        const [v, h, w, k] = e[s];
        r[s] = [v, w, h, k], o++;
      }
  }
  return { input: e, faces: r, turned: o, oneSided: t, ...c !== void 0 ? { oneSidedAt: c } : {} };
}
const xe = (e, n, d) => (Math.imul(e | 0, 73856093) ^ Math.imul(n | 0, 19349663) ^ Math.imul(d | 0, 83492791)) >>> 0;
function Ft(e, n) {
  const d = /* @__PURE__ */ new Map(), u = [], r = [], o = (t, c, g) => {
    const p = Math.round(t / n), y = Math.round(c / n), i = Math.round(g / n);
    for (let v = -1; v <= 1; v++)
      for (let h = -1; h <= 1; h++)
        for (let w = -1; w <= 1; w++) {
          const k = d.get(xe(p + v, y + h, i + w));
          if (k)
            for (const I of k) {
              const m = u[I];
              if (Math.abs(m[0] - t) <= n && Math.abs(m[1] - c) <= n && Math.abs(m[2] - g) <= n)
                return I;
            }
        }
    const l = u.length, s = xe(p, y, i);
    u.push([t, c, g]);
    const f = d.get(s);
    return f ? f.push(l) : d.set(s, [l]), l;
  };
  for (const { v: t } of e) {
    const c = o(t[0], t[1], t[2]), g = o(t[3], t[4], t[5]), p = o(t[6], t[7], t[8]);
    c !== g && g !== p && c !== p && r.push([c, g, p, "0"]);
  }
  return { verts: u, faces: r };
}
function Qe(e, n, d = 2e3) {
  const u = n.length;
  if (u < 2)
    return [];
  const r = new Float64Array(u * 6);
  let o = 0;
  n.forEach((y, i) => {
    for (let l = 0; l < 3; l++) {
      const s = e[y[0]][l], f = e[y[1]][l], v = e[y[2]][l];
      r[i * 6 + l] = Math.min(s, f, v), r[i * 6 + 3 + l] = Math.max(s, f, v), o += r[i * 6 + 3 + l] - r[i * 6 + l];
    }
  });
  const t = Math.max(o / (3 * u) * 2, 1e-6), c = /* @__PURE__ */ new Map(), g = [], p = (y) => Math.floor(y / t);
  for (let y = 0; y < u; y++) {
    const i = [0, 1, 2].map((s) => p(r[y * 6 + s])), l = [0, 1, 2].map((s) => p(r[y * 6 + 3 + s]));
    if (!((l[0] - i[0] + 1) * (l[1] - i[1] + 1) * (l[2] - i[2] + 1) > 4096))
      for (let s = i[0]; s <= l[0]; s++)
        for (let f = i[1]; f <= l[1]; f++)
          for (let v = i[2]; v <= l[2]; v++) {
            const h = xe(s, f, v), w = c.get(h);
            w ? w.push(y) : c.set(h, [y]);
          }
  }
  for (const y of c.values())
    for (let i = 0; i < y.length; i++)
      for (let l = i + 1; l < y.length; l++) {
        const s = y[i], f = y[l];
        if (s === f || [0, 1, 2].some((m) => r[s * 6 + m] > r[f * 6 + 3 + m] || r[f * 6 + m] > r[s * 6 + 3 + m]))
          continue;
        const v = p(Math.max(r[s * 6], r[f * 6])), h = p(Math.max(r[s * 6 + 1], r[f * 6 + 1])), w = p(Math.max(r[s * 6 + 2], r[f * 6 + 2]));
        if (c.get(xe(v, h, w)) !== y)
          continue;
        const k = n[s], I = n[f];
        if (![0, 1, 2].some((m) => I[0] === k[m] || I[1] === k[m] || I[2] === k[m]) && $t(e[k[0]], e[k[1]], e[k[2]], e[I[0]], e[I[1]], e[I[2]]) && (g.push(s < f ? [s, f] : [f, s]), g.length >= d))
          return g;
      }
  return [...new Map(g.map((y) => [y[0] * u + y[1], y])).values()];
}
const be = (e, n) => [e[0] - n[0], e[1] - n[1], e[2] - n[2]], ue = (e, n) => e[0] * n[0] + e[1] * n[1] + e[2] * n[2], Re = (e, n) => [e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0]];
function ve(e, n, d, u, r) {
  const o = be(n, e), t = be(u, d), c = be(r, d), g = Re(o, c), p = ue(t, g), y = Math.sqrt(ue(t, t) * ue(c, c) * ue(o, o));
  if (Math.abs(p) <= 1e-9 * y)
    return !1;
  const i = be(e, d), l = ue(i, g) / p;
  if (l <= 1e-7 || l >= 1 - 1e-7)
    return !1;
  const s = Re(i, t), f = ue(o, s) / p;
  if (f <= 1e-7 || l + f >= 1 - 1e-7)
    return !1;
  const v = ue(c, s) / p;
  return v > 1e-7 && v < 1 - 1e-7;
}
function $t(e, n, d, u, r, o) {
  return ve(e, n, u, r, o) || ve(n, d, u, r, o) || ve(d, e, u, r, o) || ve(u, r, e, n, d) || ve(r, o, e, n, d) || ve(o, u, e, n, d);
}
function qt(e, n, d, u, r, o, t, c, g, p) {
  if (ue(u, g) > -0.999 || Math.abs(ue(u, o) - r) > p || Math.abs(ue(u, t) - r) > p || Math.abs(ue(u, c) - r) > p)
    return !1;
  const y = Math.abs(u[0]) >= Math.abs(u[1]) && Math.abs(u[0]) >= Math.abs(u[2]) ? 0 : Math.abs(u[1]) >= Math.abs(u[2]) ? 1 : 2, i = (y + 1) % 3, l = (y + 2) % 3, s = (w) => [w[i], w[l]], f = [s(e), s(n), s(d)];
  (f[1][0] - f[0][0]) * (f[2][1] - f[0][1]) - (f[1][1] - f[0][1]) * (f[2][0] - f[0][0]) < 0 && ([f[1], f[2]] = [f[2], f[1]]);
  let v = [s(o), s(t), s(c)];
  for (let w = 0; w < 3; w++) {
    const k = f[w], I = f[(w + 1) % 3], m = I[0] - k[0], b = I[1] - k[1], a = (_) => m * (_[1] - k[1]) - b * (_[0] - k[0]), M = [];
    for (let _ = 0; _ < v.length; _++) {
      const x = v[_], z = v[(_ + 1) % v.length], O = a(x), B = a(z);
      if (O >= 0) {
        if (M.push(x), B < 0) {
          const P = O / (O - B);
          M.push([x[0] + P * (z[0] - x[0]), x[1] + P * (z[1] - x[1])]);
        }
      } else if (B >= 0) {
        const P = O / (O - B);
        M.push([x[0] + P * (z[0] - x[0]), x[1] + P * (z[1] - x[1])]);
      }
    }
    if (v = M, v.length < 3)
      return !1;
  }
  let h = 0;
  for (let w = 0; w < v.length; w++) {
    const k = v[w], I = v[(w + 1) % v.length];
    h += k[0] * I[1] - I[0] * k[1];
  }
  return Math.abs(h) * 0.5 > p * p * 10;
}
function jt(e, n, d, u) {
  const r = n.length, o = /* @__PURE__ */ new Set();
  if (r < 2)
    return o;
  const t = new Float64Array(r * 6), c = new Float64Array(r * 4);
  let g = 0;
  n.forEach((s, f) => {
    const v = e[s[0]], h = e[s[1]], w = e[s[2]], k = Re(be(h, v), be(w, v)), I = Math.hypot(k[0], k[1], k[2]);
    I > 0 && (c[f * 4] = k[0] / I, c[f * 4 + 1] = k[1] / I, c[f * 4 + 2] = k[2] / I, c[f * 4 + 3] = ue([c[f * 4], c[f * 4 + 1], c[f * 4 + 2]], v));
    for (let m = 0; m < 3; m++)
      t[f * 6 + m] = Math.min(v[m], h[m], w[m]) - u, t[f * 6 + 3 + m] = Math.max(v[m], h[m], w[m]) + u, g += t[f * 6 + 3 + m] - t[f * 6 + m];
  });
  const p = Math.max(g / (3 * r) * 2, u * 4, 1e-6), y = /* @__PURE__ */ new Map(), i = (s) => Math.floor(s / p);
  for (let s = 0; s < r; s++) {
    if (!c[s * 4] && !c[s * 4 + 1] && !c[s * 4 + 2])
      continue;
    const f = [0, 1, 2].map((h) => i(t[s * 6 + h])), v = [0, 1, 2].map((h) => i(t[s * 6 + 3 + h]));
    if (!((v[0] - f[0] + 1) * (v[1] - f[1] + 1) * (v[2] - f[2] + 1) > 4096))
      for (let h = f[0]; h <= v[0]; h++)
        for (let w = f[1]; w <= v[1]; w++)
          for (let k = f[2]; k <= v[2]; k++) {
            const I = xe(h, w, k), m = y.get(I);
            m ? m.push(s) : y.set(I, [s]);
          }
  }
  const l = /* @__PURE__ */ new Set();
  for (const s of y.values())
    for (let f = 0; f < s.length; f++)
      for (let v = f + 1; v < s.length; v++) {
        const h = s[f], w = s[v], k = d[h], I = d[w];
        if (k === I)
          continue;
        const m = k < I ? `${k},${I}` : `${I},${k}`;
        if (l.has(m) || [0, 1, 2].some((z) => t[h * 6 + z] > t[w * 6 + 3 + z] || t[w * 6 + z] > t[h * 6 + 3 + z]))
          continue;
        const b = i(Math.max(t[h * 6], t[w * 6])), a = i(Math.max(t[h * 6 + 1], t[w * 6 + 1])), M = i(Math.max(t[h * 6 + 2], t[w * 6 + 2]));
        if (y.get(xe(b, a, M)) !== s)
          continue;
        const _ = n[h], x = n[w];
        qt(e[_[0]], e[_[1]], e[_[2]], [c[h * 4], c[h * 4 + 1], c[h * 4 + 2]], c[h * 4 + 3], e[x[0]], e[x[1]], e[x[2]], [c[w * 4], c[w * 4 + 1], c[w * 4 + 2]], u) && (l.add(m), o.add(k), o.add(I));
      }
  return o;
}
function Tt(e, n, d = {}) {
  if (!n.length || e.length % 3 || n.length % 3 || e.length > Ke * 3)
    throw new Error(Ee("The mesh has invalid or excessive triangle data."));
  const u = e.length / 3;
  for (let S = 0; S < n.length; S++)
    if (!Number.isInteger(n[S]) || n[S] < 0 || n[S] >= u)
      throw new Error(Ee("The mesh has invalid or excessive triangle data."));
  const r = [];
  for (let S = 0; S < n.length; S += 3) {
    const A = [];
    for (let N = 0; N < 3; N++)
      for (let j = 0; j < 3; j++)
        A.push(e[n[S + N] * 3 + j]);
    r.push({ c: "0", v: A });
  }
  const o = [1 / 0, 1 / 0, 1 / 0], t = [-1 / 0, -1 / 0, -1 / 0];
  for (let S = 0; S < e.length; S++) {
    if (!Number.isFinite(e[S]))
      throw new Error(Ee("The mesh has invalid or excessive triangle data."));
    o[S % 3] = Math.min(o[S % 3], e[S]), t[S % 3] = Math.max(t[S % 3], e[S]);
  }
  const c = Math.hypot(...t.map((S, A) => S - o[A])) || 1, g = d.mode ?? "standard", p = g === "conservative", y = d.weldMm ?? Math.min(1e-3, Math.max(1e-5, c * 2e-6)) * (g === "aggressive" ? 5 : 1), i = d.largestOpeningShare ?? (p ? 0.01 : g === "aggressive" ? 0.2 : 0.05);
  if (!["standard", "conservative", "aggressive"].includes(g) || !Number.isFinite(y) || y <= 0 || !Number.isFinite(i) || i < 0 || i > 1)
    throw new Error(Ee("Invalid mesh repair settings."));
  const l = Math.max(y * 20, c * 1e-5), s = (S) => !d.skip?.includes(S), f = new Set(d.leaveOpen), v = { mode: g, weldMm: y }, h = /* @__PURE__ */ new Map(), w = { verts: [], faces: [] };
  for (const S of r) {
    const A = [0, 1, 2].map((N) => {
      const j = S.v.slice(N * 3, N * 3 + 3), C = j.join();
      let G = h.get(C);
      return G === void 0 && (G = w.verts.length, w.verts.push(j), h.set(C, G)), G;
    });
    w.faces.push([A[0], A[1], A[2], "0"]);
  }
  const k = qe(w, y, l * 5, d.marks), I = [], m = [], b = (S) => {
    S.count > 0 && I.push(S);
  };
  let a = w;
  if (s("degenerate") && s("joined-corners")) {
    a = Ft(r, y), b({ kind: "joined-corners", count: w.verts.length - a.verts.length });
    let S = r.length - a.faces.length;
    a = { verts: a.verts, faces: a.faces.filter((A) => {
      const N = rt(a.verts, A, ke(a.verts, A)) > y;
      return N || S++, N;
    }) }, b({ kind: "degenerate", count: S });
  }
  {
    const S = /* @__PURE__ */ new Map();
    a.faces.forEach(([C, G, K], U) => {
      const V = [C, G, K].sort((Y, E) => Y - E), re = C === V[0] && G === V[1] || G === V[0] && K === V[1] || K === V[0] && C === V[1], te = V.join(), X = S.get(te);
      X ? X.push({ i: U, even: re }) : S.set(te, [{ i: U, even: re }]);
    });
    const A = /* @__PURE__ */ new Set();
    let N = 0, j = 0;
    for (const C of S.values()) {
      if (C.length < 2)
        continue;
      const G = C.filter((V) => V.even), K = C.filter((V) => !V.even), U = s("inner-pair") ? Math.min(G.length, K.length) : 0;
      for (let V = 0; V < U; V++)
        A.add(G[V].i), A.add(K[V].i);
      if (j += U, s("duplicate"))
        for (const V of [...G.slice(U + 1), ...K.slice(U + 1)])
          A.add(V.i), N++;
    }
    A.size && (a = { verts: a.verts, faces: a.faces.filter((C, G) => !A.has(G)) }), b({ kind: "duplicate", count: N }), b({ kind: "inner-pair", count: j });
  }
  if (s("t-junction")) {
    const S = new Set(a.faces), A = Ze(a, Math.max(y * 10, c * 1e-6));
    b({ kind: "t-junction", count: a.faces.length - A.faces.filter((N) => S.has(N)).length }), a = A;
  }
  const M = Ne(a.faces);
  s("turned-triangles") && (a = { verts: a.verts, faces: M.faces }, b({ kind: "turned-triangles", count: M.turned, ...M.turned ? { at: me(we(a.verts, a.faces[M.faces.findIndex((S, A) => S !== M.input[A])])) } : {} })), M.oneSided && m.push({ kind: "one-sided", count: M.oneSided, ...M.oneSidedAt !== void 0 ? { at: me(we(a.verts, a.faces[M.oneSidedAt])) } : {} });
  {
    const S = /* @__PURE__ */ new Map();
    for (const [N, j, C] of a.faces)
      for (const [G, K] of [[N, j], [j, C], [C, N]])
        S.set(de(G, K), (S.get(de(G, K)) ?? 0) + 1);
    const A = [...S.values()].filter((N) => N > 2).length;
    A && s("touching-edge") && (a = _e(a), b({ kind: "touching-edge", count: A }));
  }
  const _ = a.faces.reduce((S, A) => S + ke(a.verts, A), 0), x = /* @__PURE__ */ new Map();
  if (s("closed-opening") && (s("turned-triangles") || !M.turned)) {
    const S = je(a, l), A = /* @__PURE__ */ new Set();
    S.caps.forEach(([j, C], G) => {
      const K = S.loops[G], U = S.faces.slice(j, C), V = U.reduce((E, F) => E + ke(S.verts, F), 0), { centre: re, flat: te } = at(K.map((E) => S.verts[E]), l * 5), X = me(re);
      if (te && p && V > 0.05 * _) {
        for (let E = j; E < C; E++)
          A.add(E);
        m.push({ kind: "large-flat", count: 1, areaMm2: V, edges: K.length, at: X });
        return;
      }
      if (!te && V > i * _) {
        for (let E = j; E < C; E++)
          A.add(E);
        m.push({ kind: "large-opening", count: 1, areaMm2: V, edges: K.length, at: X });
        return;
      }
      const Y = { kind: "closed-opening", count: 1, opening: G, areaMm2: V, edges: K.length, flat: te, at: X };
      I.push(Y);
      for (const E of U)
        x.set(E, Y);
    }), S.skipped && m.push({ kind: "open-walk", count: S.skipped }), a = { verts: S.verts, faces: S.faces.filter((j, C) => !A.has(C)) };
    const N = /* @__PURE__ */ new Map();
    for (const [j, C, G] of a.faces)
      for (const [K, U] of [[j, C], [C, G], [G, j]])
        N.set(de(K, U), (N.get(de(K, U)) ?? 0) + 1);
    if (s("touching-edge") && [...N.values()].some((j) => j > 2)) {
      const j = a.faces, C = _e(a);
      C.faces.forEach((G, K) => {
        const U = j[K], V = U && x.get(U);
        V && G !== U && x.set(G, V);
      }), a = C;
    }
  }
  {
    const S = Pe(a.faces), A = [], N = /* @__PURE__ */ new Set();
    let j = 0, C = 0, G = 0, K;
    const U = (te) => {
      const X = /* @__PURE__ */ new Map();
      for (const Y of te) {
        const [E, F, R] = a.faces[Y];
        for (const [$, T] of [[E, F], [F, R], [R, E]]) {
          const H = de($, T), ne = $ < T ? 1 : 2, J = X.get(H) ?? 0;
          if (J & ne)
            return !1;
          X.set(H, J | ne);
        }
      }
      return [...X.values()].every((Y) => Y === 3);
    };
    for (const te of S) {
      const X = te.reduce(($, T) => $ + ke(a.verts, a.faces[T]), 0), Y = Math.abs(Se(a.verts, te.map(($) => a.faces[$])));
      if (U(te) && Y > Ot * X) {
        A.push(te);
        continue;
      }
      const E = te.filter(($) => !x.has(a.faces[$])), F = E.reduce(($, T) => $ + ke(a.verts, a.faces[T]), 0);
      for (const $ of te) {
        const T = x.get(a.faces[$]);
        if (T) {
          N.add($);
          const H = I.indexOf(T);
          H >= 0 && I.splice(H, 1);
        }
      }
      if (!p && s("loose-piece") && s("closed-opening") && F < zt * _) {
        j++, C += F, E.forEach(($) => N.add($));
        continue;
      }
      const R = /* @__PURE__ */ new Map();
      for (const $ of E) {
        const [T, H, ne] = a.faces[$];
        for (const [J, Z] of [[T, H], [H, ne], [ne, T]])
          R.set(de(J, Z), (R.get(de(J, Z)) ?? 0) + 1);
      }
      G += [...R.values()].filter(($) => $ === 1).length, K ?? (K = me(we(a.verts, a.faces[E[0]])));
    }
    j && I.push({ kind: "loose-piece", count: j, areaMm2: C });
    const V = [...a.faces];
    let re = 0;
    if (A.length && s("turned-shell")) {
      const te = A.length > 1 && A.length <= 200 ? A.map((X) => new Je({ verts: a.verts, faces: X.map((Y) => V[Y]) })) : void 0;
      A.forEach((X, Y) => {
        const E = [...new Set(X.flatMap((H) => [V[H][0], V[H][1], V[H][2]]))], F = Math.max(1, Math.floor(E.length / 16)), R = E.filter((H, ne) => ne % F === 0).slice(0, 16).map((H) => a.verts[H]), $ = te ? te.filter((H, ne) => ne !== Y && R.every((J) => Math.abs(H.winding(J)) > 0.5)).length : 0;
        if (Se(a.verts, X.map((H) => V[H])) > 0 != ($ % 2 === 0)) {
          for (const H of X) {
            const [ne, J, Z, q] = V[H];
            V[H] = [ne, Z, J, q];
          }
          re++;
        }
      });
    }
    if (f.size)
      for (const te of A)
        for (const X of te) {
          const Y = x.get(a.faces[X]);
          if (Y?.opening === void 0 || !f.has(Y.opening))
            continue;
          N.add(X);
          const E = I.indexOf(Y);
          E >= 0 && (I.splice(E, 1), G += Y.edges ?? 0, K ?? (K = Y.at));
        }
    b({ kind: "turned-shell", count: re }), a = { verts: a.verts, faces: V.filter((te, X) => !N.has(X)) }, G && m.push({ kind: "still-open", count: G, ...K ? { at: K } : {} });
  }
  let z;
  {
    const S = Pe(a.faces), A = new Int32Array(a.faces.length);
    S.forEach((U, V) => U.forEach((re) => {
      A[re] = V;
    }));
    const N = Qe(a.verts, a.faces), j = N.filter(([U, V]) => A[U] === A[V]), C = N.filter(([U, V]) => A[U] !== A[V]), G = !m.some((U) => U.kind === "still-open" || U.kind === "one-sided" || U.kind === "large-opening" || U.kind === "large-flat" || U.kind === "open-walk"), K = S.length > 1 && G && !j.length && d.union ? jt(a.verts, a.faces, A, Math.max(y * 10, c * 1e-5)) : /* @__PURE__ */ new Set();
    if (C.length || K.size) {
      const U = /* @__PURE__ */ new Set([...C.flatMap(([X, Y]) => [A[X], A[Y]]), ...K]), V = G && !j.length && !p && s("merged-shells") ? d.union : void 0, re = S.map((X) => {
        const Y = X.map((E) => a.faces[E]);
        return { list: X, faces: Y, volume: Se(a.verts, Y) };
      }), te = V?.(re.map(({ faces: X, volume: Y }) => {
        const E = /* @__PURE__ */ new Map(), F = [], R = [];
        for (const $ of X)
          for (let T = 0; T < 3; T++) {
            const H = $[T];
            let ne = E.get(H);
            ne === void 0 && (ne = E.size, E.set(H, ne), F.push(...a.verts[H])), R.push(ne);
          }
        return { positions: F, indices: R, inward: Y < 0 };
      }));
      te && te.indices.length ? (z = te, I.push({ kind: "merged-shells", count: U.size, volumeBeforeMm3: re.reduce((X, Y) => X + Y.volume, 0), volumeAfterMm3: te.volume })) : C.length && m.push({ kind: "overlapping-shells", count: new Set(C.flatMap(([X, Y]) => [A[X], A[Y]])).size, at: me(we(a.verts, a.faces[C[0][0]])) });
    }
    if (j.length) {
      const U = new Set(j.flatMap(([re, te]) => [re, te]));
      let V = !1;
      if (s("resolved-self-crossing") && s("closed-opening") && s("turned-triangles") && !p && G && !z && U.size < a.faces.length * 0.25) {
        const re = { verts: a.verts, faces: a.faces.filter((Y, E) => !U.has(E)) }, te = Math.max(y * 20, c * 1e-5), X = je(re, te);
        if (!X.skipped) {
          const Y = Ne(X.faces);
          if (!Y.oneSided) {
            const E = { verts: X.verts, faces: Y.faces }, F = qe(E, y, te * 5);
            F.closed && F.volumeMm3 > 0 && Qe(E.verts, E.faces, 1).length === 0 && (a = E, I.push({ kind: "resolved-self-crossing", count: j.length, at: me(we(X.verts, re.faces[0] ?? X.faces[0])) }), V = !0);
          }
        }
      }
      V || m.push({ kind: "crosses-itself", count: j.length, at: me(we(a.verts, a.faces[j[0][0]])) });
    }
  }
  let O;
  if (z)
    O = z;
  else {
    const S = /* @__PURE__ */ new Map(), A = [], N = [];
    for (const j of a.faces)
      for (let C = 0; C < 3; C++) {
        const G = j[C];
        let K = S.get(G);
        K === void 0 && (K = S.size, S.set(G, K), A.push(...a.verts[G])), N.push(K);
      }
    O = { positions: A, indices: N };
  }
  if (!O.indices.length || O.positions.length > Ke * 3)
    return { ...v, version: ze, positions: Array.from(e), indices: Array.from(n), changes: [], refused: [{ kind: O.indices.length ? "too-large" : "empty", count: 1 }], before: k, after: k, solid: !1 };
  I.sort((S, A) => Ue.indexOf(S.kind) - Ue.indexOf(A.kind));
  const B = { verts: Array.from({ length: O.positions.length / 3 }, (S, A) => O.positions.slice(A * 3, A * 3 + 3)), faces: Array.from({ length: O.indices.length / 3 }, (S, A) => [O.indices[A * 3], O.indices[A * 3 + 1], O.indices[A * 3 + 2], "0"]) }, P = I.length ? qe(B, y, l * 5, d.marks) : k;
  return I.length ? { ...v, version: ze, positions: O.positions, indices: O.indices, changes: I, refused: m, before: k, after: P, solid: P.closed } : { ...v, version: ze, positions: Array.from(e), indices: Array.from(n), changes: I, refused: m, before: k, after: k, solid: k.closed };
}
function Pt(e, n, d = {}) {
  const u = Tt(e, n, d), r = d.deviation ? { ...u, deviation: pt({ positions: e, indices: n }, u, { perFace: d.marks, transform: d.print?.transform }) } : u;
  if (!d.print || !r.solid || r.refused.length)
    return r;
  const { transform: o, minWallMm: t } = d.print, c = new Float32Array(r.positions);
  if (o)
    for (let w = 0; w < c.length; w += 3)
      c.set(Xe([r.positions[w], r.positions[w + 1], r.positions[w + 2]], o), w);
  const g = { id: "mesh", name: "mesh", positions: c, indices: new Uint32Array(r.indices) }, [p] = dt([g], { minWallMm: t }).bodies, y = p.orientations?.[0], i = p.current;
  if (!i || !y)
    return r;
  const { thresholdMm: l, thinnestMm: s, sampleCount: f, violations: v, truncated: h } = p.minWall;
  return { ...r, print: {
    thresholdMm: l,
    thinnestMm: s,
    sampleCount: f,
    thinSpots: v,
    truncated: h,
    unsupportedAreaMm2: i.unsupportedAreaMm2,
    fitsBed: i.fitsBed,
    bestAxis: y.label ?? "+z",
    bestUnsupportedAreaMm2: y.unsupportedAreaMm2,
    bestFitsBed: y.fitsBed
  } };
}
var Ht = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  repairMesh: Pt
});
export {
  St as S,
  Lt as a,
  Ct as b,
  ot as c,
  pt as d,
  Ht as e,
  $e as m,
  ce as n,
  Pt as r,
  Bt as t,
  gt as w
};
