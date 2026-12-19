// Turns a CAD-style surface mesh into something built like a physical model:
// every flat face becomes a sheet with real thickness (cut edges get their own material),
// each sheet sits slightly off (misaligned / lifted), glue squeezes out where walls meet a surface,
// and dust settles on everything that faces up.
import * as THREE from 'three';
import { MeshBVH } from './lib/three-mesh-bvh.js';

export function rng(seed) {
  let s = seed >>> 0 || 1;
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  r.gauss = () => { let u = 0; for (let i = 0; i < 4; i++) u += r(); return (u - 2) * 1.732; };
  return r;
}

const _v = new THREE.Vector3(), _w = new THREE.Vector3();

// BVH over the original surfaces, used to keep sheets from poking out of thin parts
export function buildBVH(geos) {
  let n = 0; for (const g of geos) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3); let o = 0;
  for (const g of geos) { pos.set(g.attributes.position.array, o); o += g.attributes.position.array.length; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new MeshBVH(g);
}

class Out {
  constructor() { this.p = []; this.n = []; this.uv = []; }
  tri(a, b, c, n, ua, ub, uc) {
    this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let i = 0; i < 3; i++) this.n.push(n.x, n.y, n.z);
    this.uv.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    return g;
  }
  get empty() { return this.p.length === 0; }
}

/**
 * geo: non-indexed positions in world metres (real scale).
 * o: { thick, jitter (rad), shift (m), lift (prob), tile (m per texture repeat), edgeTile, glue, seed, bvh, ground }
 * returns { face, edge, glue, up: [{a,b,c,area}] } — up = upward triangles for dust
 */
export function boardify(geo, o) {
  const r = rng(o.seed || 7);
  const P = geo.attributes.position.array, nT = P.length / 9;
  // weld vertices (2 mm) so faces can find their neighbours
  const vmap = new Map(), V = [], vid = new Int32Array(nT * 3);
  for (let i = 0; i < nT * 3; i++) {
    const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
    const k = Math.round(x * 500) + ',' + Math.round(y * 500) + ',' + Math.round(z * 500);
    let id = vmap.get(k); if (id === undefined) { id = V.length; vmap.set(k, id); V.push(new THREE.Vector3(x, y, z)); }
    vid[i] = id;
  }
  const TN = [], TD = new Float32Array(nT), ok = new Uint8Array(nT);
  for (let t = 0; t < nT; t++) {
    const a = V[vid[t * 3]], b = V[vid[t * 3 + 1]], c = V[vid[t * 3 + 2]];
    const n = new THREE.Vector3().subVectors(b, a).cross(_w.subVectors(c, a));
    const l = n.length(); TN.push(n.divideScalar(l || 1)); TD[t] = n.dot(a);
    ok[t] = l > 1e-7 && vid[t * 3] !== vid[t * 3 + 1] && vid[t * 3 + 1] !== vid[t * 3 + 2] && vid[t * 3] !== vid[t * 3 + 2];
  }
  // union coplanar neighbours into sheets
  const parent = new Int32Array(nT).map((_, i) => i);
  const find = i => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const edges = new Map();
  const ekey = (a, b) => a < b ? a * 4194304 + b : b * 4194304 + a;
  for (let t = 0; t < nT; t++) if (ok[t]) for (let e = 0; e < 3; e++) {
    const a = vid[t * 3 + e], b = vid[t * 3 + (e + 1) % 3], k = ekey(a, b);
    const l = edges.get(k); if (l) l.push(t); else edges.set(k, [t]);
  }
  for (const l of edges.values()) for (let i = 1; i < l.length; i++) {
    const s = l[0], t = l[i];
    if (TN[s].dot(TN[t]) > 0.9995 && Math.abs(TD[s] - TD[t]) < 0.01) parent[find(s)] = find(t);
  }
  const regions = new Map();
  for (let t = 0; t < nT; t++) if (ok[t]) { const k = find(t); (regions.get(k) || regions.set(k, []).get(k)).push(t); }

  const face = new Out(), edge = new Out(), glue = new Out(), up = [];
  const q = new THREE.Quaternion(), ray = new THREE.Ray(), m = new THREE.Matrix4();
  const tmp = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];

  // pass 1: per-sheet frame, size and thickness
  const R = [], regionOf = new Int32Array(nT).fill(-1);
  for (const tris of regions.values()) {
    const id = R.length; for (const t of tris) regionOf[t] = id;
    const n = TN[tris[0]].clone();
    const a1 = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0).cross(n).normalize() : new THREE.Vector3(1, 0, 0).addScaledVector(n, -n.x).normalize();
    const a2 = new THREE.Vector3().crossVectors(n, a1);
    let min1 = Infinity, max1 = -Infinity, min2 = Infinity, max2 = -Infinity, minY = Infinity, area = 0, big = tris[0], bigA = 0;
    const cen = new THREE.Vector3();
    for (const t of tris) {
      for (let e = 0; e < 3; e++) {
        const p = V[vid[t * 3 + e]], d1 = p.dot(a1), d2 = p.dot(a2);
        min1 = Math.min(min1, d1); max1 = Math.max(max1, d1); min2 = Math.min(min2, d2); max2 = Math.max(max2, d2); minY = Math.min(minY, p.y);
      }
      const A = _v.subVectors(V[vid[t * 3 + 1]], V[vid[t * 3]]).cross(_w.subVectors(V[vid[t * 3 + 2]], V[vid[t * 3]])).length() / 2;
      area += A; cen.addScaledVector(V[vid[t * 3]], A).addScaledVector(V[vid[t * 3 + 1]], A).addScaledVector(V[vid[t * 3 + 2]], A);
      if (A > bigA) { bigA = A; big = t; }
    }
    cen.divideScalar(area * 3 || 1);
    const e1 = max1 - min1, e2 = max2 - min2;
    let th = o.fixedThick || Math.min(o.thick, Math.min(e1, e2) * 0.45);
    if (o.bvh && th > 0.02 && !o.fixedThick) {   // never thicker than ~half of what is behind the face
      const c3 = _v.copy(V[vid[big * 3]]).add(V[vid[big * 3 + 1]]).add(V[vid[big * 3 + 2]]).divideScalar(3);
      ray.origin.copy(c3).addScaledVector(n, -0.004); ray.direction.copy(n).negate();
      const hit = o.bvh.raycastFirst(ray, THREE.DoubleSide);
      if (hit && hit.distance > 0.001) th = Math.min(th, hit.distance * 0.45);
    }
    R.push({ tris, n, a1, a2, e1, e2, cen, minY, th, sides: th > 0.025, disp: new Map() });
  }

  // pass 2: butt joints. At a convex ~90° corner one sheet runs over the other's edge (tops over walls,
  // walls alternate), so the other is cut back by that sheet's thickness and the cut edge shows on the face.
  for (const [k, tl] of edges) {
    if (tl.length < 2) continue;
    const ia = Math.floor(k / 4194304), ib = k % 4194304;
    const rs = [...new Set(tl.map(t => regionOf[t]).filter(x => x >= 0))];
    if (rs.length !== 2) continue;
    const [A, B] = rs.map(i => R[i]);
    if (Math.abs(A.n.dot(B.n)) > 0.25) continue;
    const mid = _v.copy(V[ia]).add(V[ib]).multiplyScalar(0.5);
    if (_w.subVectors(B.cen, mid).dot(A.n) > -1e-4 || _w.subVectors(A.cen, mid).dot(B.n) > -1e-4) continue;   // concave corner
    let W = A, L = B;
    const hA = Math.abs(A.n.y) > 0.7, hB = Math.abs(B.n.y) > 0.7;
    if (hB && !hA) { W = B; L = A; } else if (hA === hB && ((rs[0] * 2654435761 + rs[1]) >>> 0) % 2) { W = B; L = A; }
    if (!W.sides || !L.sides) continue;
    const d = W.n.clone().multiplyScalar(-W.th);
    for (const v of [ia, ib]) { const c = L.disp.get(v); if (c) { if (c.dot(d) < 1e-6) c.add(d); } else L.disp.set(v, d.clone()); }
  }

  // pass 3: emit
  for (const reg of R) {
    const { tris, n, a1, a2, e1, e2, cen, minY, th, sides } = reg;
    const gAxis = e1 > e2 ? a1 : a2, uAxis = e1 > e2 ? a2 : a1;
    const P0 = i => { const d = reg.disp.get(i); return d ? V[i].clone().add(d) : V[i]; };

    // hand-made imperfection: small tilt about an in-plane axis + a nudge; a few sheets visibly lifted
    m.identity(); q.identity();
    if (o.jitter) {
      const lifted = r() < o.lift;
      const ang = r.gauss() * o.jitter * (lifted ? 3.5 : 1) * Math.min(1, 6 / Math.max(1, Math.max(e1, e2)));   // big sheets bend less
      const th0 = r() * Math.PI * 2;
      const axis = _v.copy(a1).multiplyScalar(Math.cos(th0)).addScaledVector(a2, Math.sin(th0)).normalize();
      q.setFromAxisAngle(axis, ang);
      const nudge = new THREE.Vector3().addScaledVector(n, (lifted ? Math.abs(r.gauss()) * 2 : r.gauss()) * o.shift)
        .addScaledVector(a1, r.gauss() * o.shift).addScaledVector(a2, r.gauss() * o.shift);
      m.makeTranslation(-cen.x, -cen.y, -cen.z).premultiply(new THREE.Matrix4().makeRotationFromQuaternion(q))
        .premultiply(new THREE.Matrix4().makeTranslation(cen.x + nudge.x, cen.y + nudge.y, cen.z + nudge.z));
    }
    const nn = n.clone().applyQuaternion(q);
    const ou = r() * 10, ov = r() * 10;
    const uvOf = p => [(p.dot(uAxis)) / o.tile + ou, (p.dot(gAxis)) / o.tile + ov];
    const X = p => p.clone().applyMatrix4(m);

    for (const t of tris) {
      const A = P0(vid[t * 3]), B = P0(vid[t * 3 + 1]), C = P0(vid[t * 3 + 2]);
      const a = X(A), b = X(B), c = X(C);
      face.tri(a, b, c, nn, uvOf(A), uvOf(B), uvOf(C));
      if (nn.y > 0.85) up.push({ a, b, c, area: _v.subVectors(b, a).cross(_w.subVectors(c, a)).length() / 2 });
    }
    if (!sides && !o.glue) continue;

    const cnt = new Map();
    for (const t of tris) for (let e = 0; e < 3; e++) {
      const k = ekey(vid[t * 3 + e], vid[t * 3 + (e + 1) % 3]);
      cnt.set(k, (cnt.get(k) || 0) + 1);
    }
    const back = nn.clone().multiplyScalar(-th);
    for (const t of tris) for (let e = 0; e < 3; e++) {
      const ia = vid[t * 3 + e], ib = vid[t * 3 + (e + 1) % 3];
      if (cnt.get(ekey(ia, ib)) !== 1) continue;
      const A = P0(ia), B = P0(ib), len = A.distanceTo(B);
      if (len < 1e-4) continue;
      const a = X(A), b = X(B);
      if (sides) {
        const out = _v.subVectors(b, a).cross(nn).normalize().clone();
        const a2_ = tmp[0].copy(a).add(back), b2_ = tmp[1].copy(b).add(back);
        const u0 = (A.dot(gAxis) + A.dot(uAxis)) / o.edgeTile + ou, u1 = u0 + len / o.edgeTile;
        edge.tri(a, a2_, b2_, out, [u0, 0], [u0, 1], [u1, 1]);
        edge.tri(a, b2_, b, out, [u0, 0], [u1, 1], [u1, 0]);
      }
      // glue bead where an upright sheet stands on something
      if (o.glue && Math.abs(nn.y) < 0.35 && Math.abs(A.y - B.y) < 0.02 && A.y - minY < 0.02 && len > 0.4) {
        const outN = _v.subVectors(b, a).cross(nn).normalize();
        if (outN.y > -0.9) continue;            // only bottom edges (outward points down)
        bead(glue, a, b, nn, r, o.glue);
        if (sides) bead(glue, tmp[2].copy(a).add(back), tmp[3].copy(b).add(back), nn.clone().negate(), r, o.glue);
      }
    }
  }
  return { face: face.empty ? null : face.geo(), edge: edge.empty ? null : edge.geo(), glue: glue.empty ? null : glue.geo(), up };
}

// a dried PVA bead: broken runs of a squashed half-tube along the joint, swelling and thinning
function bead(out, a, b, side, r, size) {
  const len = a.distanceTo(b), dir = new THREE.Vector3().subVectors(b, a).normalize();
  const upv = new THREE.Vector3(0, 1, 0);
  let s = r() * 0.3;
  while (s < len) {
    const run = Math.min(len - s, 0.3 + r() * 2.5), gap = r() * 1.6;
    if (r() < 0.55) {
      const R = size * (0.5 + r()), seg = Math.max(3, Math.round(run / 0.3)), K = 4;
      let prev = null;
      for (let i = 0; i <= seg; i++) {
        const f = i / seg, w = Math.pow(Math.sin(Math.PI * f), 0.6) * R * (0.8 + 0.4 * Math.sin(f * 9 + s));
        const c = new THREE.Vector3().copy(a).addScaledVector(dir, s + f * run);
        const ring = [];
        for (let k = 0; k <= K; k++) {
          const ang = (k / K) * Math.PI;   // from the wall face over the top to the floor
          ring.push(c.clone().addScaledVector(side, Math.sin(ang) * w * 1.3).addScaledVector(upv, Math.cos(ang) * w * 0.9 + 0.002));
        }
        if (prev) for (let k = 0; k < K; k++) {
          const p0 = prev[k], p1 = prev[k + 1], q0 = ring[k], q1 = ring[k + 1];
          const nrm = new THREE.Vector3().subVectors(q0, p0).cross(new THREE.Vector3().subVectors(p1, p0)).normalize();
          if (nrm.dot(side) + nrm.y < 0) nrm.negate();
          out.tri(p0, q0, p1, nrm, [0, 0], [1, 0], [0, 1]); out.tri(p1, q0, q1, nrm, [0, 1], [1, 0], [1, 1]);
        }
        prev = ring;
      }
    }
    s += run + gap;
  }
}

// dust: tiny flat specks and the odd fibre on everything facing up
export function dust(up, count, seed) {
  const r = rng(seed), specks = new Out(), fibres = new Out();
  let total = 0; const cum = up.map(t => (total += t.area));
  if (!total) return {};
  const n = new THREE.Vector3(0, 1, 0), uv = [0, 0];
  const pick = () => { const x = r() * total; let lo = 0, hi = cum.length - 1; while (lo < hi) { const mid = (lo + hi) >> 1; if (cum[mid] < x) lo = mid + 1; else hi = mid; } return up[lo]; };
  const point = t => { let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v; } return new THREE.Vector3().copy(t.a).addScaledVector(_v.subVectors(t.b, t.a), u).addScaledVector(_w.subVectors(t.c, t.a), v).add(new THREE.Vector3(0, 0.003, 0)); };
  for (let i = 0; i < count; i++) {
    const t = pick(), p = point(t), s = 0.012 + Math.pow(r(), 3) * 0.07, a0 = r() * 6.28;
    const P = k => new THREE.Vector3(p.x + Math.cos(a0 + k * 2.1 + r() * .6) * s, p.y, p.z + Math.sin(a0 + k * 2.1 + r() * .6) * s);
    specks.tri(P(0), P(2), P(1), n, uv, uv, uv);
  }
  for (let i = 0; i < count / 60; i++) {
    const t = pick(); let p = point(t), a0 = r() * 6.28; const w = 0.006 + r() * 0.006, L = 0.15 + r() * 0.6, seg = 6;
    for (let k = 0; k < seg; k++) {
      a0 += r.gauss() * 0.35;
      const d = new THREE.Vector3(Math.cos(a0), 0, Math.sin(a0)), q = p.clone().addScaledVector(d, L / seg), side = new THREE.Vector3(-d.z, 0, d.x).multiplyScalar(w);
      fibres.tri(p.clone().add(side), q.clone().sub(side), q.clone().add(side), n, uv, uv, uv);
      fibres.tri(p.clone().add(side), p.clone().sub(side), q.clone().sub(side), n, uv, uv, uv);
      p = q;
    }
  }
  return { specks: specks.geo(), fibres: fibres.geo() };
}
