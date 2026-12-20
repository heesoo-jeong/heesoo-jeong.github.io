// Builds the model the way a student would make it by hand at 1:200.
// - Panel cladding (many small boxes in the CAD model) becomes ONE sheet per face,
//   with the panel joints scored into it (paper) or taped over (acrylic / corrugated plastic).
// - Context buildings become closed white paper blocks, cut flat where the board ends.
// - City blocks become thin wood plates on grey road paper; paper trees stand along the kerbs.
// All coordinates are real metres (the scene scales the whole thing to 1:200).
import * as THREE from 'three';

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

export class Out {
  constructor() { this.p = []; this.n = []; this.uv = []; }
  // a, b, c: [x,y,z]; n: [x,y,z] or per-vertex [[..],[..],[..]]; uvs: [[u,v] x3]
  tri(a, b, c, n, uvs) {
    this.p.push(...a, ...b, ...c);
    if (Array.isArray(n[0])) this.n.push(...n[0], ...n[1], ...n[2]); else this.n.push(...n, ...n, ...n);
    if (uvs) this.uv.push(...uvs[0], ...uvs[1], ...uvs[2]); else this.uv.push(0, 0, 0, 0, 0, 0);
  }
  quad(a, b, c, d, n, uvs) {   // a b c d counter-clockwise seen from the normal side
    this.tri(a, b, c, n, uvs && [uvs[0], uvs[1], uvs[2]]);
    this.tri(a, c, d, n, uvs && [uvs[0], uvs[2], uvs[3]]);
  }
  get empty() { return !this.p.length; }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    return g;
  }
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const lerp3 = (o, U, V, u, v, N, w) => add(add(add(o, mul(U, u)), mul(V, v)), mul(N, w || 0));

// in-plane axes: U horizontal, V "up the wall" (or along z for horizontal sheets)
function axes(n) {
  if (Math.abs(n[1]) > 0.9) return [[1, 0, 0], norm(cross(n, [1, 0, 0]))];
  const U = norm(cross([0, 1, 0], n)); return [U, norm(cross(n, U))];
}

// ---------- plain geometry with flat normals + box-projected UVs (tile = metres per texture repeat) ----------
export function solid(pos, tile) {
  const o = new Out();
  for (let i = 0; i < pos.length; i += 9) {
    const a = [pos[i], pos[i + 1], pos[i + 2]], b = [pos[i + 3], pos[i + 4], pos[i + 5]], c = [pos[i + 6], pos[i + 7], pos[i + 8]];
    const cr = cross(sub(b, a), sub(c, a)); if (Math.hypot(...cr) < 1e-9) continue;
    const n = norm(cr), [U, V] = axes(n), uv = p => [dot(p, U) / tile, dot(p, V) / tile];
    o.tri(a, b, c, n, [uv(a), uv(b), uv(c)]);
  }
  return o;
}

// ---------- connected components (vertices welded at 2 mm) ----------
function components(pos) {
  const nT = pos.length / 9, map = new Map(), parent = new Int32Array(nT).map((_, i) => i);
  const find = i => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  for (let t = 0; t < nT; t++) for (let k = 0; k < 3; k++) {
    const i = (t * 3 + k) * 3, key = Math.round(pos[i] * 500) + ',' + Math.round(pos[i + 1] * 500) + ',' + Math.round(pos[i + 2] * 500);
    const o = map.get(key); if (o === undefined) map.set(key, t); else { const a = find(o), b = find(t); if (a !== b) parent[a] = b; }
  }
  const groups = new Map();
  for (let t = 0; t < nT; t++) { const r = find(t); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(t); }
  return [...groups.values()];
}
const triOf = (pos, t) => [[pos[t * 9], pos[t * 9 + 1], pos[t * 9 + 2]], [pos[t * 9 + 3], pos[t * 9 + 4], pos[t * 9 + 5]], [pos[t * 9 + 6], pos[t * 9 + 7], pos[t * 9 + 8]]];

/**
 * Panel cladding → sheets.
 * pos: triangles of one material. centre: building centre [x,y,z] (decides which face is "outside").
 * Returns { sheets: [{o,U,V,N,r:[u0,u1,v0,v1],lines:[[u0,v0,u1,v1]...]}], rest: Float32Array of triangles that are not thin panels }
 */
export function panelSheets(pos, centre, { gap = 0.45 } = {}) {
  const panels = [], rest = [];
  for (const comp of components(pos)) {
    // the comp's biggest plane decides its orientation
    const byN = new Map();
    let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    for (const t of comp) {
      const [a, b, c] = triOf(pos, t), cr = cross(sub(b, a), sub(c, a)), area = Math.hypot(...cr) / 2; if (area < 1e-9) continue;
      for (const p of [a, b, c]) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], p[k]); mx[k] = Math.max(mx[k], p[k]); }
      const n = norm(cr), key = n.map(x => Math.round(x * 20)).join();
      const g = byN.get(key) || { n, area: 0 }; g.area += area; byN.set(key, g);
    }
    const best = [...byN.values()].sort((a, b) => b.area - a.area)[0];
    if (!best) continue;
    // only plain rectangles count as panels; any other outline keeps its real shape
    const [bU, bV] = axes(best.n);
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (const t of comp) for (const p of triOf(pos, t)) { const u = dot(p, bU), v = dot(p, bV); a0 = Math.min(a0, u); a1 = Math.max(a1, u); b0 = Math.min(b0, v); b1 = Math.max(b1, v); }
    if (best.area / ((a1 - a0) * (b1 - b0)) < 0.93) { for (const t of comp) rest.push(...pos.subarray(t * 9, t * 9 + 9)); continue; }
    // thickness along that normal
    let lo = 1e9, hi = -1e9;
    for (const t of comp) for (const p of triOf(pos, t)) { const d = dot(p, best.n); lo = Math.min(lo, d); hi = Math.max(hi, d); }
    if (hi - lo > 0.6) { for (const t of comp) rest.push(...pos.subarray(t * 9, t * 9 + 9)); continue; }   // not a thin panel
    let N = best.n;
    const cc = mul(add(mn, mx), .5), out = sub(cc, centre); if (Math.abs(N[1]) < .9) out[1] = 0;
    if (dot(N, out) < 0) N = mul(N, -1);   // face outwards
    const [U, V] = axes(N);
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const t of comp) for (const p of triOf(pos, t)) { const u = dot(p, U), v = dot(p, V); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    panels.push({ N, U, V, mid: (dot(cc, N)), th: hi - lo, r: [u0, u1, v0, v1] });
  }
  // cluster coplanar panels that touch (within gap) into sheets
  const sheets = [], used = new Uint8Array(panels.length);
  for (let i = 0; i < panels.length; i++) {
    if (used[i]) continue;
    const P = panels[i], cl = [P]; used[i] = 1;
    for (let k = 0; k < cl.length; k++) {
      const A = cl[k];
      for (let j = 0; j < panels.length; j++) {
        if (used[j]) continue; const B = panels[j];
        if (dot(A.N, B.N) < .995 || Math.abs(A.mid - B.mid) > .15) continue;
        if (B.r[0] > A.r[1] + gap || B.r[1] < A.r[0] - gap || B.r[2] > A.r[3] + gap || B.r[3] < A.r[2] - gap) continue;
        used[j] = 1; cl.push(B);
      }
    }
    const r = [1e9, -1e9, 1e9, -1e9];
    for (const p of cl) { r[0] = Math.min(r[0], p.r[0]); r[1] = Math.max(r[1], p.r[1]); r[2] = Math.min(r[2], p.r[2]); r[3] = Math.max(r[3], p.r[3]); }
    const covered = cl.reduce((s, p) => s + (p.r[1] - p.r[0] + gap) * (p.r[3] - p.r[2] + gap), 0);
    if (cl.length > 1 && covered < 0.9 * (r[1] - r[0] + gap) * (r[3] - r[2] + gap)) {   // L-shapes, holes: one sheet per panel
      for (const p of cl) sheets.push({ N: p.N, U: p.U, V: p.V, o: mul(p.N, p.mid), r: p.r.slice(), lines: [], n: 1 });
      continue;
    }
    const mid = cl.reduce((s, p) => s + p.mid, 0) / cl.length;
    // joints: panel edges inside the sheet, merged when closer than the gap between panels
    const lines = [];
    const collect = (vert) => {
      const cand = [];
      for (const p of cl) {
        const [a0, a1, b0, b1] = vert ? [p.r[0], p.r[1], p.r[2], p.r[3]] : [p.r[2], p.r[3], p.r[0], p.r[1]];
        const [s0, s1] = vert ? [r[0], r[1]] : [r[2], r[3]];
        for (const x of [a0, a1]) if (x > s0 + .2 && x < s1 - .2) cand.push({ x, a: b0, b: b1 });
      }
      cand.sort((p, q) => p.x - q.x);
      const groups = [];
      for (const c of cand) { const g = groups[groups.length - 1]; if (g && c.x - g.x1 < gap) { g.x1 = c.x; g.items.push(c); } else groups.push({ x0: c.x, x1: c.x, items: [c] }); }
      for (const g of groups) {
        const x = (g.x0 + g.x1) / 2, iv = g.items.map(c => [c.a, c.b]).sort((p, q) => p[0] - q[0]);
        let cur = null;
        for (const [a, b] of iv) { if (cur && a <= cur[1] + gap) cur[1] = Math.max(cur[1], b); else { if (cur) lines.push(vert ? [x, cur[0], x, cur[1]] : [cur[0], x, cur[1], x]); cur = [a, b]; } }
        if (cur) lines.push(vert ? [x, cur[0], x, cur[1]] : [cur[0], x, cur[1], x]);
      }
    };
    collect(true); collect(false);
    const N = P.N, U = P.U, V = P.V;
    sheets.push({ N, U, V, o: mul(N, mid), r, lines, n: cl.length });
  }
  return { sheets, rest: new Float32Array(rest) };
}

// a sheet as a thin box. face/edge go to different Outs (edge = cut edge material)
export function emitSheet(s, th, face, edge, tile) {
  const { o, U, V, N, r } = s, h = th / 2, [u0, u1, v0, v1] = r;
  const P = (u, v, w) => lerp3(o, U, V, u, v, N, w), uv = (u, v) => [u / tile, v / tile];
  face.quad(P(u0, v0, h), P(u1, v0, h), P(u1, v1, h), P(u0, v1, h), N, [uv(u0, v0), uv(u1, v0), uv(u1, v1), uv(u0, v1)]);
  face.quad(P(u0, v0, -h), P(u0, v1, -h), P(u1, v1, -h), P(u1, v0, -h), mul(N, -1), [uv(-u0, v0), uv(-u0, v1), uv(-u1, v1), uv(-u1, v0)]);
  const et = (a, b) => [a / tile, b / Math.max(th * 1.2, 1e-3)];
  edge.quad(P(u0, v0, -h), P(u1, v0, -h), P(u1, v0, h), P(u0, v0, h), mul(V, -1), [et(u0, 0), et(u1, 0), et(u1, 1), et(u0, 1)]);
  edge.quad(P(u1, v1, -h), P(u0, v1, -h), P(u0, v1, h), P(u1, v1, h), V, [et(u1, 0), et(u0, 0), et(u0, 1), et(u1, 1)]);
  edge.quad(P(u0, v1, -h), P(u0, v0, -h), P(u0, v0, h), P(u0, v1, h), mul(U, -1), [et(v1, 0), et(v0, 0), et(v0, 1), et(v1, 1)]);
  edge.quad(P(u1, v0, -h), P(u1, v1, -h), P(u1, v1, h), P(u1, v0, h), U, [et(v0, 0), et(v1, 0), et(v1, 1), et(v0, 1)]);
}

// knife-back score: a hair-thin V groove pressed into the face (two strips whose normals lean into the line)
export function emitScores(s, th, out, tile, w = 0.07) {
  const { o, U, V, N } = s, h = th / 2 + 0.004, k = 0.8;
  for (const [ua, va, ub, vb] of s.lines) {
    const dir = norm([ub - ua, vb - va]), side = [-dir[1], dir[0]];
    const L = (u, v, sd) => lerp3(o, U, V, u + side[0] * sd, v + side[1] * sd, N, h);
    const sv = add(mul(U, side[0]), mul(V, side[1]));
    const nl = norm(sub(N, mul(sv, k))), nr = norm(add(N, mul(sv, k)));
    const uv = (u, v) => [u / tile, v / tile];
    out.quad(L(ua, va, 0), L(ub, vb, 0), L(ub, vb, w / 2), L(ua, va, w / 2), nl, [uv(ua, va), uv(ub, vb), uv(ub, vb), uv(ua, va)]);
    out.quad(L(ua, va, -w / 2), L(ub, vb, -w / 2), L(ub, vb, 0), L(ua, va, 0), nr, [uv(ua, va), uv(ub, vb), uv(ub, vb), uv(ua, va)]);
  }
}

// thin masking tape over the panel joints and round the sheet's edge, on the outside face
export function emitTape(s, th, out, { w = 0.045, border = false } = {}) {
  const { o, U, V, N, r } = s, [u0, u1, v0, v1] = r;
  const lines = s.lines.slice();
  if (border) lines.push([u0 + w / 2, v0, u0 + w / 2, v1], [u1 - w / 2, v0, u1 - w / 2, v1], [u0, v0 + w / 2, u1, v0 + w / 2], [u0, v1 - w / 2, u1, v1 - w / 2]);
  for (const [ua, va, ub, vb] of lines) {
    const vert = Math.abs(ua - ub) < 1e-6, h = th / 2 + (vert ? 0.02 : 0.035);   // crossing tapes overlap, not z-fight
    const dir = norm([ub - ua, vb - va]), side = [-dir[1] * w / 2, dir[0] * w / 2];
    const P = (u, v, sg) => lerp3(o, U, V, u + side[0] * sg, v + side[1] * sg, N, h);
    const len = Math.hypot(ub - ua, vb - va), uv = (x, y) => [x / 1.2, y];
    out.quad(P(ua, va, -1), P(ub, vb, -1), P(ub, vb, 1), P(ua, va, 1), N, [uv(0, 0), uv(len, 0), uv(len, 1), uv(0, 1)]);
  }
}

// ---------- 2D helpers (x, z plane) ----------
function clipPoly(poly, x0, x1, z0, z1) {   // Sutherland–Hodgman against an axis box
  const planes = [[0, 1, x0], [0, -1, -x1], [1, 1, z0], [1, -1, -z1]];
  for (const [ax, sg, lim] of planes) {
    const out = [], inside = p => sg * p[ax] >= lim;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], ia = inside(a), ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) { const t = (lim / sg - a[ax]) / (b[ax] - a[ax]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    poly = out; if (poly.length < 3) return [];
  }
  return poly;
}
const area2 = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
const ek = (a, b) => { const k = p => Math.round(p[0] * 20) + ':' + Math.round(p[1] * 20); const ka = k(a), kb = k(b); return ka < kb ? ka + '|' + kb : kb + '|' + ka; };

// extrude 2D polygons (each with its own top height) into closed masses; walls only where no neighbour continues
function prisms(polys, base, face, tile, { cap = true } = {}) {
  const edges = new Map();
  for (const P of polys) {
    const p = area2(P.pts) < 0 ? P.pts.slice().reverse() : P.pts;   // counter-clockwise in (x,z)
    if (cap) for (let i = 1; i < p.length - 1; i++) {
      const A = [p[0][0], P.h, p[0][1]], B = [p[i][0], P.h, p[i][1]], C = [p[i + 1][0], P.h, p[i + 1][1]];
      face.tri(A, C, B, [0, 1, 0], [[A[0] / tile, A[2] / tile], [C[0] / tile, C[2] / tile], [B[0] / tile, B[2] / tile]]);
    }
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], k = ek(a, b);
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-4) continue;
      const e = edges.get(k); if (e) e.list.push({ a, b, h: P.h }); else edges.set(k, { list: [{ a, b, h: P.h }] });
    }
  }
  for (const { list } of edges.values()) {
    let lo, hi, a, b;
    if (list.length === 1) ({ a, b } = list[0]), lo = base, hi = list[0].h;
    else if (list.length === 2) { const [p, q] = list[0].h >= list[1].h ? list : [list[1], list[0]]; if (p.h - q.h < .05) continue; a = p.a; b = p.b; lo = q.h; hi = p.h; }
    else continue;
    const n = norm([-(b[1] - a[1]), 0, b[0] - a[0]]);   // outward (polygons are made counter-clockwise in (x,z))
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    face.quad([a[0], lo, a[1]], [b[0], lo, b[1]], [b[0], hi, b[1]], [a[0], hi, a[1]], n, [[0, lo / tile], [L / tile, lo / tile], [L / tile, hi / tile], [0, hi / tile]]);
  }
  return edges;
}

/**
 * Context from the studio city model.
 * pos: triangles (real m, y up). box: {x0,x1,z0,z1} board; foot: {x0,x1,z0,z1} the project's footprint (left empty).
 * Returns { blocks: [polys], masses: Out, plates: Out(top), plateEdge: Out, kerbs: [{a,b,in}] }
 */
export function cityModel(pos, box, foot, { plate = 0.2, ground = 0.06, tile = 8, yOff = 0.355 } = {}) {
  const roofs = [], blocks = [];
  const inFoot = (x, z) => x > foot.x0 && x < foot.x1 && z > foot.z0 && z < foot.z1;
  for (let i = 0; i < pos.length; i += 9) {
    const a = [pos[i], pos[i + 1], pos[i + 2]], b = [pos[i + 3], pos[i + 4], pos[i + 5]], c = [pos[i + 6], pos[i + 7], pos[i + 8]];
    const cr = cross(sub(b, a), sub(c, a)), l = Math.hypot(...cr); if (l < 1e-8) continue;
    const ny = cr[1] / l, ymax = Math.max(a[1], b[1], c[1]);
    if (ny < 0.9) continue;                                  // walls are rebuilt from the roofs
    const pts = clipPoly([[a[0], a[2]], [b[0], b[2]], [c[0], c[2]]], box.x0, box.x1, box.z0, box.z1);
    if (!pts.length) continue;
    if (ymax <= 0.9) blocks.push({ pts, h: ground + plate });
    else {
      const cx = (a[0] + b[0] + c[0]) / 3, cz = (a[2] + b[2] + c[2]) / 3;
      if (inFoot(cx, cz)) continue;
      roofs.push({ pts, h: Math.max(ground + plate + 1, (a[1] + b[1] + c[1]) / 3 - yOff + ground + plate) });
    }
  }
  const masses = new Out(); prisms(roofs, ground + plate, masses, tile);
  const plates = new Out(), plateEdge = new Out();
  const bedges = prisms(blocks, ground, plates, tile, { cap: true });
  // plate edges went into `plates` above; split them out so they get the cut-wood material
  const plateTop = new Out();
  for (let i = 0; i < plates.p.length; i += 9) {
    const target = plates.n[i + 1] > 0.9 ? plateTop : plateEdge;
    target.p.push(...plates.p.slice(i, i + 9)); target.n.push(...plates.n.slice(i, i + 9)); target.uv.push(...plates.uv.slice((i / 9) * 6, (i / 9) * 6 + 6));
  }
  // kerbs = block edges that face a road (not the board's own edge)
  const kerbs = [];
  for (const { list } of bedges.values()) {
    if (list.length !== 1) continue;
    const { a, b } = list[0];
    const onBox = (p) => Math.abs(p[0] - box.x0) < .05 || Math.abs(p[0] - box.x1) < .05 || Math.abs(p[1] - box.z0) < .05 || Math.abs(p[1] - box.z1) < .05;
    if (onBox(a) && onBox(b)) continue;
    kerbs.push({ a, b });
  }
  return { masses, plateTop, plateEdge, kerbs, roofs, blocks };
}

export function pointInTri2(p, t) {
  const s = (a, b, c) => (a[0] - c[0]) * (b[1] - c[1]) - (b[0] - c[0]) * (a[1] - c[1]);
  for (let i = 1; i < t.length - 1; i++) {
    const A = t[0], B = t[i], C = t[i + 1], d1 = s(p, A, B), d2 = s(p, B, C), d3 = s(p, C, A);
    if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) return true;
  }
  return false;
}

// paper trees, the kinds students cut by hand: slotted silhouettes (round, cloud, conifer, poplar)
// or paper discs threaded on a stick. Returns nothing; writes faces into out, cut edges into edge.
function outline(kind, h, r, R) {
  const trunkW = 0.14, pts = [];
  const trunkH = kind === 'conifer' ? h * 0.14 : kind === 'poplar' ? h * 0.2 : h * 0.32;
  const top = h, bot = trunkH, cy = (top + bot) / 2, ry = (top - bot) / 2;
  const crown = [];
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = -Math.PI / 2 + 0.2 + t * (2 * Math.PI - 0.4);
    let x = Math.cos(a), y = Math.sin(a);
    if (kind === 'cloud') { const k = 1 + 0.07 * Math.abs(Math.sin(a * 3.5 + .4)) + (R() - .5) * .03; x *= k; y *= k; }
    else if (kind === 'poplar') { x *= 0.42; }
    else if (kind === 'conifer') {   // zig-zag tiers narrowing to the tip
      const yy = -1 + 2 * (i <= n / 2 ? i / (n / 2) : 2 - i / (n / 2)), tier = (yy + 1) / 2 * 4, f = 1 - (tier % 1) * .35;
      x = (i <= n / 2 ? 1 : -1) * (1 - (yy + 1) / 2) * f; y = yy;
    } else { const k = 1 + (R() - .5) * .05; x *= k; y *= k; }
    crown.push([x * r, cy + y * ry]);
  }
  if (kind === 'conifer') crown.sort((p, q) => Math.atan2(p[1] - cy, p[0]) - Math.atan2(q[1] - cy, q[0]));
  pts.push([trunkW, 0], [trunkW, Math.min(...crown.map(p => p[1]))]);
  const right = crown.filter(p => p[0] >= 0).sort((p, q) => p[1] - q[1]), left = crown.filter(p => p[0] < 0).sort((p, q) => q[1] - p[1]);
  pts.push(...right, ...left, [-trunkW, Math.min(...crown.map(p => p[1]))], [-trunkW, 0]);
  return { pts, ctr: [0, cy] };
}
export function paperTree(out, edge, x, y, z, { h = 7, r = 2, rot = 0, seed = 1, th = 0.1, tile = 8, kind = 'round', blades = 2, trunk = null } = {}) {
  const R = rng(seed);
  if (kind === 'stack') {   // paper discs on a stick, getting smaller to the top
    const rod = 0.07, n = 5 + Math.floor(R() * 3);
    stick(trunk || out, x, y, z, rod, h * 0.95);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), yy = y + h * (0.35 + 0.6 * t), rr = r * (1.05 - 0.6 * t) * (0.9 + R() * .2);
      disc(out, edge, x + (R() - .5) * .1, yy, z + (R() - .5) * .1, rr, th, R, tile);
    }
    return;
  }
  const { pts, ctr } = outline(kind, h, r, R);
  for (let bI = 0; bI < blades; bI++) {
    const ang = rot + bI * Math.PI / blades, c = Math.cos(ang), s = Math.sin(ang);
    const W = (px, py, w) => [x + c * px - s * w, y + py, z + s * px + c * w];
    const N = [-s, 0, c];
    for (const side of [1, -1]) {
      const w = side * th / 2, nn = mul(N, side);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        const A = W(ctr[0], ctr[1], w), B = W(a[0], a[1], w), C = W(b[0], b[1], w);
        const uv = p => [p[0] / tile, p[1] / tile];
        if (side > 0) out.tri(A, B, C, nn, [uv(ctr), uv(a), uv(b)]); else out.tri(A, C, B, nn, [uv(ctr), uv(b), uv(a)]);
      }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d) || 1, n2 = [d[1] / l, -d[0] / l];
      edge.quad(W(a[0], a[1], -th / 2), W(b[0], b[1], -th / 2), W(b[0], b[1], th / 2), W(a[0], a[1], th / 2), norm([c * n2[0], n2[1], s * n2[0]]));
    }
  }
}
function stick(out, x, y, z, r, h) {
  const n = 6;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.283, b = (i + 1) / n * 6.283, nm = [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)];
    out.quad([x + Math.cos(a) * r, y, z + Math.sin(a) * r], [x + Math.cos(b) * r, y, z + Math.sin(b) * r], [x + Math.cos(b) * r, y + h, z + Math.sin(b) * r], [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r], nm);
  }
}
function disc(out, edge, x, y, z, r, th, R, tile) {
  const n = 24, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, k = 1 + (R() - .5) * .08; pts.push([x + Math.cos(a) * r * k, z + Math.sin(a) * r * k]); }
  for (const [yy, ny] of [[y + th / 2, 1], [y - th / 2, -1]]) for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], uv = p => [p[0] / tile, p[1] / tile];
    out.tri([x, yy, z], [a[0], yy, a[1]], [b[0], yy, b[1]], [0, ny, 0], [uv([x, z]), uv(a), uv(b)]);
  }
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], nm = norm([(a[0] + b[0]) / 2 - x, 0, (a[1] + b[1]) / 2 - z]);
    edge.quad([a[0], y - th / 2, a[1]], [b[0], y - th / 2, b[1]], [b[0], y + th / 2, b[1]], [a[0], y + th / 2, a[1]], nm);
  }
}

/**
 * Paper cladding the way it is made: every outside plane of the cladding is ONE sheet of paper,
 * cut to the outline the panels cover (openings stay open), folded round the corners,
 * with the panel joints scored in. Inside faces of the CAD panels are dropped.
 * Returns { face: Out, score: Out }.
 */
export function paperCladding(pos, centre, tile, { gap = 0.16, cell = 0.05 } = {}) {
  const face = new Out(), score = new Out();
  const comps = components(pos), compOf = new Int32Array(pos.length / 9);
  comps.forEach((c, i) => { for (const t of c) compOf[t] = i; });
  // outward triangles grouped by plane
  const groups = [];
  for (let t = 0; t < pos.length / 9; t++) {
    const [a, b, c] = triOf(pos, t), cr = cross(sub(b, a), sub(c, a)), l = Math.hypot(...cr); if (l < 2e-6) continue;
    const n = mul(cr, 1 / l), cc = mul(add(add(a, b), c), 1 / 3), out = sub(cc, centre);
    if (Math.abs(n[1]) < .9) { out[1] = 0; if (dot(n, out) < 0) continue; } else if (n[1] < 0) continue;
    const d = dot(cc, n);
    let g = groups.find(g => dot(g.n, n) > .999 && Math.abs(g.d - d) < .14);
    if (!g) { g = { n, d, tris: [], dmax: -1e9 }; groups.push(g); }
    g.tris.push(t); g.dmax = Math.max(g.dmax, d);
  }
  for (const g of groups) {
    const [U, V] = axes(g.n);
    let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    const T2 = g.tris.map(t => triOf(pos, t).map(p => [dot(p, U), dot(p, V)]));
    for (const tr of T2) for (const [u, v] of tr) { u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
    const nu = Math.max(1, Math.round((u1 - u0) / cell)), nv = Math.max(1, Math.round((v1 - v0) / cell));
    if (nu * nv > 4e6) continue;
    const cu = (u1 - u0) / nu, cv = (v1 - v0) / nv, grid = new Uint8Array(nu * nv);
    // rasterise the panel faces (cell centres inside a triangle)
    for (const [A, B, C] of T2) {
      const iu0 = Math.max(0, Math.floor((Math.min(A[0], B[0], C[0]) - u0) / cu)), iu1 = Math.min(nu - 1, Math.ceil((Math.max(A[0], B[0], C[0]) - u0) / cu));
      const iv0 = Math.max(0, Math.floor((Math.min(A[1], B[1], C[1]) - v0) / cv)), iv1 = Math.min(nv - 1, Math.ceil((Math.max(A[1], B[1], C[1]) - v0) / cv));
      for (let j = iv0; j <= iv1; j++) for (let i = iu0; i <= iu1; i++) {
        const p = [u0 + (i + .5) * cu, v0 + (j + .5) * cv];
        if (pointInTri2(p, [A, B, C])) grid[j * nu + i] = 1;
      }
    }
    // close the joints between panels (gap) so the sheet is continuous; openings wider than that stay
    const k = Math.ceil(gap / Math.min(cu, cv) / 2);
    const morph = (src, dil) => {
      const tmp = new Uint8Array(src.length), out = new Uint8Array(src.length);
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        let v = dil ? 0 : 1;
        for (let x = Math.max(0, i - k); x <= Math.min(nu - 1, i + k); x++) { const s = src[j * nu + x]; if (dil ? s : !s) { v = dil ? 1 : 0; break; } }
        tmp[j * nu + i] = v;
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        let v = dil ? 0 : 1;
        for (let y = Math.max(0, j - k); y <= Math.min(nv - 1, j + k); y++) { const s = tmp[y * nu + i]; if (dil ? s : !s) { v = dil ? 1 : 0; break; } }
        out[j * nu + i] = v;
      }
      return out;
    };
    const closed = morph(morph(grid, true), false);
    for (let i = 0; i < grid.length; i++) closed[i] |= grid[i];
    // greedy rectangles → quads on the outermost plane of the group
    const o = mul(g.n, g.dmax), used = new Uint8Array(closed.length);
    const P = (u, v) => lerp3(o, U, V, u, v, g.n, 0.01), uv = (u, v) => [u / tile, v / tile];
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      if (!closed[j * nu + i] || used[j * nu + i]) continue;
      let w = 1; while (i + w < nu && closed[j * nu + i + w] && !used[j * nu + i + w]) w++;
      let h = 1;
      grow: while (j + h < nv) { for (let x = i; x < i + w; x++) if (!closed[(j + h) * nu + x] || used[(j + h) * nu + x]) break grow; h++; }
      for (let y = j; y < j + h; y++) for (let x = i; x < i + w; x++) used[y * nu + x] = 1;
      const a0 = u0 + i * cu, a1 = u0 + (i + w) * cu, b0 = v0 + j * cv, b1 = v0 + (j + h) * cv;
      face.quad(P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1), g.n, [uv(a0, b0), uv(a1, b0), uv(a1, b1), uv(a0, b1)]);
    }
    // score lines along the panel edges that fall inside the sheet
    const rects = new Map();
    g.tris.forEach((t, ti) => {
      const c = compOf[t], r = rects.get(c) || [1e9, -1e9, 1e9, -1e9];
      for (const [u, v] of T2[ti]) { r[0] = Math.min(r[0], u); r[1] = Math.max(r[1], u); r[2] = Math.min(r[2], v); r[3] = Math.max(r[3], v); }
      rects.set(c, r);
    });
    const inside = (u, v) => { const i = Math.floor((u - u0) / cu), j = Math.floor((v - v0) / cv); return i >= 0 && j >= 0 && i < nu && j < nv && closed[j * nu + i]; };
    const lines = [];
    const collect = (vert) => {
      const cand = [];
      for (const r of rects.values()) {
        const [a0, a1, b0, b1] = vert ? r : [r[2], r[3], r[0], r[1]];
        for (const x of [a0, a1]) cand.push({ x, a: b0, b: b1 });
      }
      cand.sort((p, q) => p.x - q.x);
      const gs = [];
      for (const c of cand) { const G = gs[gs.length - 1]; if (G && c.x - G.x1 < gap) { G.x1 = c.x; G.items.push(c); } else gs.push({ x0: c.x, x1: c.x, items: [c] }); }
      for (const G of gs) {
        const x = (G.x0 + G.x1) / 2, iv = G.items.map(c => [c.a, c.b]).sort((p, q) => p[0] - q[0]);
        let cur = null;
        const push = () => {
          if (!cur) return; const m = (cur[0] + cur[1]) / 2, e = .2;
          const ok = vert ? inside(x - e, m) && inside(x + e, m) : inside(m, x - e) && inside(m, x + e);   // a joint, not the sheet's own edge
          if (ok) lines.push(vert ? [x, cur[0], x, cur[1]] : [cur[0], x, cur[1], x]);
        };
        for (const [a, b] of iv) { if (cur && a <= cur[1] + gap) cur[1] = Math.max(cur[1], b); else { push(); cur = [a, b]; } }
        push();
      }
    };
    collect(true); collect(false);
    emitScores({ o, U, V, N: g.n, lines }, 0.02, score, tile, 0.05);
  }
  return { face, score };
}
