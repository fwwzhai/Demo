// tools/raster2d.js: dependency-free 2D rasteriser for Node (no numpy / playwright / chrome needed).
// AA nonzero polygon fill, union strokes, TTF text (glyf), EP004-style cartoon helpers with boil wobble, WAV mixer.
const fs = require('fs');
const SS = 4, INK = '#1e1a2b';
const hex = h => typeof h !== 'string' ? h : [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

class Img { constructor(w, h, bg) { this.w = w; this.h = h; this.d = new Uint8ClampedArray(w * h * 4);
  if (bg) { const c = hex(bg); for (let i = 0; i < w * h; i++) { this.d.set(c, i * 4); this.d[i * 4 + 3] = 255; } } } }

function mask(img, pts, pad = 2) {               // bbox mask for point lists
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const c of pts) for (const [x, y] of c) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  x0 = Math.max(0, Math.floor(x0 - pad)); y0 = Math.max(0, Math.floor(y0 - pad));
  x1 = Math.min(img.w - 1, Math.ceil(x1 + pad)); y1 = Math.min(img.h - 1, Math.ceil(y1 + pad));
  const w = Math.max(1, x1 - x0 + 1), h = Math.max(1, y1 - y0 + 1);
  return { x0, y0, w, h, a: new Float32Array(w * h) };
}
function addSpan(row, a, b, wt, W) {
  if (a < 0) a = 0; if (b > W) b = W; if (b <= a) return;
  const ia = Math.floor(a), ib = Math.floor(b);
  if (ia === ib) { row[ia] += (b - a) * wt; return; }
  row[ia] += (ia + 1 - a) * wt; for (let i = ia + 1; i < ib; i++) row[i] += wt; if (ib < W) row[ib] += (b - ib) * wt;
}
function rasterize(cs, m) {                       // nonzero fill of contours, max-combined into m
  const E = []; let mny = 1e9, mxy = -1e9;
  for (const c of cs) { const n = c.length; for (let i = 0; i < n; i++) { const p = c[i], q = c[(i + 1) % n]; if (p[1] === q[1]) continue;
    const dir = q[1] > p[1] ? 1 : -1, a = dir > 0 ? p : q, b = dir > 0 ? q : p;
    E.push([a[1], b[1], a[0], (b[0] - a[0]) / (b[1] - a[1]), dir]); if (a[1] < mny) mny = a[1]; if (b[1] > mxy) mxy = b[1]; } }
  const y0 = Math.max(m.y0, Math.floor(mny)), y1 = Math.min(m.y0 + m.h - 1, Math.ceil(mxy));
  const row = new Float32Array(m.w + 1), xs = [];
  for (let py = y0; py <= y1; py++) { row.fill(0); let any = false;
    for (let k = 0; k < SS; k++) { const ys = py + (k + .5) / SS; xs.length = 0;
      for (const e of E) if (ys >= e[0] && ys < e[1]) xs.push([e[2] + (ys - e[0]) * e[3], e[4]]);
      if (xs.length < 2) continue; xs.sort((u, v) => u[0] - v[0]); let w = 0;
      for (let i = 0; i < xs.length - 1; i++) { w += xs[i][1]; if (w !== 0) { addSpan(row, xs[i][0] - m.x0, xs[i + 1][0] - m.x0, 1 / SS, m.w); any = true; } } }
    if (!any) continue; const o = (py - m.y0) * m.w;
    for (let x = 0; x < m.w; x++) { const v = row[x] > 1 ? 1 : row[x]; if (v > m.a[o + x]) m.a[o + x] = v; } }
  return m;
}
function paint(img, m, col, al = 1) {             // straight-alpha "over"
  const [r, g, b] = hex(col), d = img.d, W = img.w;
  for (let y = 0; y < m.h; y++) { const iy = y + m.y0;
    for (let x = 0; x < m.w; x++) { const a = m.a[y * m.w + x] * al; if (a <= .003) continue;
      const o = (iy * W + x + m.x0) * 4, da = d[o + 3] / 255, oa = a + da * (1 - a), k = da * (1 - a);
      d[o] = (r * a + d[o] * k) / oa; d[o + 1] = (g * a + d[o + 1] * k) / oa; d[o + 2] = (b * a + d[o + 2] * k) / oa; d[o + 3] = oa * 255; } }
}

// ---- geometry
const ellipse = (cx, cy, rx, ry, rot = 0, n = 72) => { const c = Math.cos(rot), s = Math.sin(rot), o = [];
  for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, x = rx * Math.cos(t), y = ry * Math.sin(t); o.push([cx + x * c - y * s, cy + x * s + y * c]); } return o; };
const rrect = (x0, y0, x1, y1, r = 20) => { r = Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2); const o = [];
  const arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const t = (a0 + i * 90 / 8) * Math.PI / 180; o.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } };
  arc(x1 - r, y0 + r, -90); arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, 90); arc(x0 + r, y0 + r, 180); return o; };
const place = (pts, cx, cy, s = 1, rot = 0) => { const c = Math.cos(rot * Math.PI / 180), n = Math.sin(rot * Math.PI / 180);
  return pts.map(([x, y]) => [cx + s * (x * c - y * n), cy + s * (x * n + y * c)]); };
function densify(pts, step, closed) { const o = [], n = pts.length;
  for (let i = 0; i < (closed ? n : n - 1); i++) { const p = pts[i], q = pts[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.max(1, Math.ceil(L / step));
    for (let j = 0; j < k; j++) o.push([p[0] + (q[0] - p[0]) * j / k, p[1] + (q[1] - p[1]) * j / k]); }
  if (!closed) o.push(pts[n - 1]); return o; }
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
function wobble(pts, amp, r) { const p = [r() * 6.3, r() * 6.3, r() * 6.3, r() * 6.3]; let L = 0;
  return pts.map((q, i) => { if (i) L += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]);
    return [q[0] + amp * (Math.sin(L / 41 + p[0]) + .5 * Math.sin(L / 13 + p[1])) / 1.5, q[1] + amp * (Math.sin(L / 37 + p[2]) + .5 * Math.sin(L / 11 + p[3])) / 1.5]; }); }
function strokeMask(img, pts, w, closed, m) {     // union of trapezoids + round joints
  const ws = typeof w === 'number' ? pts.map(() => w) : w;
  m = m || mask(img, [pts], Math.max(...ws) + 2); const n = pts.length;
  for (let i = 0; i < n; i++) { const r = ws[i] / 2; if (r > .2) rasterize([ellipse(pts[i][0], pts[i][1], r, r, 0, r > 6 ? 16 : 10)], m); }
  for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n, p = pts[i], q = pts[j], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < .01) continue;
    const nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L, a = ws[i] / 2, b = ws[j] / 2;
    rasterize([[[p[0] + nx * a, p[1] + ny * a], [q[0] + nx * b, q[1] + ny * b], [q[0] - nx * b, q[1] - ny * b], [p[0] - nx * a, p[1] - ny * a]]], m); }
  return m;
}

// ---- TrueType
function loadTTF(path) {
  const b = fs.readFileSync(path), T = {}, nt = b.readUInt16BE(4);
  for (let i = 0; i < nt; i++) { const o = 12 + 16 * i; T[b.toString('ascii', o, o + 4)] = b.readUInt32BE(o + 8); }
  const upm = b.readUInt16BE(T.head + 18), locF = b.readInt16BE(T.head + 50), nh = b.readUInt16BE(T.hhea + 34);
  let sub = 0; for (let i = 0; i < b.readUInt16BE(T.cmap + 2); i++) { const o = T.cmap + 4 + 8 * i;
    if (b.readUInt16BE(o) === 3 && b.readUInt16BE(o + 2) === 1) sub = T.cmap + b.readUInt32BE(o + 4); }
  const sx2 = b.readUInt16BE(sub + 6), ends = sub + 14, starts = ends + sx2 + 2, dels = starts + sx2, rans = dels + sx2;
  const gid = code => { for (let i = 0; i < sx2 / 2; i++) { if (code > b.readUInt16BE(ends + 2 * i)) continue; const st = b.readUInt16BE(starts + 2 * i); if (code < st) return 0;
      const dl = b.readInt16BE(dels + 2 * i), ro = b.readUInt16BE(rans + 2 * i); if (!ro) return (code + dl) & 0xffff;
      const g = b.readUInt16BE(rans + 2 * i + ro + 2 * (code - st)); return g ? (g + dl) & 0xffff : 0; } return 0; };
  const loca = i => locF ? b.readUInt32BE(T.loca + 4 * i) : b.readUInt16BE(T.loca + 2 * i) * 2;
  const adv = g => b.readUInt16BE(T.hmtx + 4 * Math.min(g, nh - 1));
  function glyph(g) { const o = T.glyf + loca(g); if (loca(g) === loca(g + 1)) return []; const nc = b.readInt16BE(o);
    if (nc < 0) { let p = o + 10, fl; const out = [];
      do { fl = b.readUInt16BE(p); const gi = b.readUInt16BE(p + 2); p += 4; let dx, dy;
        if (fl & 1) { dx = b.readInt16BE(p); dy = b.readInt16BE(p + 2); p += 4; } else { dx = b.readInt8(p); dy = b.readInt8(p + 1); p += 2; }
        let A = 1, B = 0, C = 0, D = 1; const f2 = q => b.readInt16BE(q) / 16384;
        if (fl & 8) { A = D = f2(p); p += 2; } else if (fl & 0x40) { A = f2(p); D = f2(p + 2); p += 4; } else if (fl & 0x80) { A = f2(p); B = f2(p + 2); C = f2(p + 4); D = f2(p + 6); p += 8; }
        for (const ct of glyph(gi)) out.push(ct.map(([x, y, on]) => [A * x + C * y + dx, B * x + D * y + dy, on])); } while (fl & 0x20);
      return out; }
    const ep = []; for (let i = 0; i < nc; i++) ep.push(b.readUInt16BE(o + 10 + 2 * i));
    const np = ep[nc - 1] + 1; let p = o + 10 + 2 * nc; p += 2 + b.readUInt16BE(p);
    const F = []; while (F.length < np) { const f = b.readUInt8(p++); F.push(f); if (f & 8) { let r = b.readUInt8(p++); while (r--) F.push(f); } }
    const X = [], Y = []; let v = 0;
    for (const f of F) { if (f & 2) { const d = b.readUInt8(p++); v += f & 16 ? d : -d; } else if (!(f & 16)) { v += b.readInt16BE(p); p += 2; } X.push(v); }
    v = 0; for (const f of F) { if (f & 4) { const d = b.readUInt8(p++); v += f & 32 ? d : -d; } else if (!(f & 32)) { v += b.readInt16BE(p); p += 2; } Y.push(v); }
    const cs = []; let s = 0; for (const e of ep) { const c = []; for (let i = s; i <= e; i++) c.push([X[i], Y[i], F[i] & 1]); cs.push(c); s = e + 1; } return cs; }
  function flat(ct) { if (ct.length < 2) return []; const st = ct.findIndex(q => q[2]);
    const P = st < 0 ? [[(ct[0][0] + ct[1][0]) / 2, (ct[0][1] + ct[1][1]) / 2, 1], ...ct.slice(1), ct[0]] : [...ct.slice(st), ...ct.slice(0, st)];
    const out = [[P[0][0], P[0][1]]]; let cur = P[0];
    for (let i = 1; i <= P.length; i++) { const q = P[i % P.length];
      if (q[2]) { out.push([q[0], q[1]]); cur = q; continue; }
      const nx = P[(i + 1) % P.length], end = nx[2] ? nx : [(q[0] + nx[0]) / 2, (q[1] + nx[1]) / 2, 1];
      for (let k = 1; k <= 6; k++) { const t = k / 6, u = 1 - t; out.push([u * u * cur[0] + 2 * u * t * q[0] + t * t * end[0], u * u * cur[1] + 2 * u * t * q[1] + t * t * end[1]]); }
      cur = end; if (nx[2]) i++; }
    return out; }
  const cache = {};
  return { upm,
    width(s, size) { let w = 0; for (const ch of s) w += adv(gid(ch.codePointAt(0))); return w * size / upm; },
    contours(s, x, y, size) { const k = size / upm, out = []; let pen = 0;      // y = baseline
      for (const ch of s) { const g = gid(ch.codePointAt(0)); const cs = cache[g] || (cache[g] = glyph(g).map(flat));
        for (const c of cs) out.push(c.map(([gx, gy]) => [x + (pen + gx) * k, y - gy * k])); pen += adv(g); }
      return out; } };
}
const FONT = loadTTF('/System/Library/Fonts/Supplemental/Arial Black.ttf');

// ---- cartoon context (EP004 look: flat fills, thick wobbly ink, offset shade, boil)
class Ctx {
  constructor(w, h, seed, boil, bg = '#ffffff') { this.img = new Img(w, h, bg); this.seed = seed; this.boil = boil; this.n = 0; this.amp = 2.4; }
  jit(pts, closed = true) { this.n++; return wobble(densify(pts, 9, closed), this.amp, rng(this.seed * 7919 + this.n * 104729 + this.boil * 15485863)); }
  fill(pts, col, al = 1) { const m = mask(this.img, [pts]); paint(this.img, rasterize([pts], m), col, al); }
  shape(pts, col, { w = 7, shade = null, off = [12, 14] } = {}) {
    const p = this.jit(pts); this.fill(p, col);
    if (shade) { const A = mask(this.img, [p], 30), B = { ...A, a: new Float32Array(A.a.length) };
      rasterize([p], A); rasterize([p.map(([x, y]) => [x - off[0], y - off[1]])], B);
      for (let i = 0; i < A.a.length; i++) A.a[i] *= 1 - B.a[i]; paint(this.img, A, shade); }
    if (w > .5) paint(this.img, strokeMask(this.img, p, w, true), INK);
  }
  outline(pts, w = 7, col = INK) { const p = this.jit(pts); paint(this.img, strokeMask(this.img, p, w, true), col); }
  line(pts, w = 6, col = INK, taper = true) { const p = this.jit(pts, false), n = p.length;
    const ws = p.map((_, i) => taper ? w * Math.min(1, .35 + Math.min(i, n - 1 - i) / 4) : w); paint(this.img, strokeMask(this.img, p, ws, false), col); }
  bend(p0, p1, bend) { const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1];
    const c = [mx - dy * bend, my + dx * bend], o = []; for (let k = 0; k <= 12; k++) { const t = k / 12, u = 1 - t; o.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]); } return o; }
  arm(p0, p1, { bend = .2, w = 30, hand = 32, col = '#f2c79c', glove = '#f2c79c' } = {}) {
    const p = this.jit(this.bend(p0, p1, bend), false);
    paint(this.img, strokeMask(this.img, p, w + 12, false), INK); paint(this.img, strokeMask(this.img, p, w, false), col);
    this.shape(ellipse(p1[0], p1[1], hand, hand * .92), glove, { w: 6 });
  }
  face(cx, cy, size, mood = 'happy', blush = true) {
    const u = size / 100, X = pts => place(pts, cx, cy, u), lw = Math.max(3, 5.4 * u), ex = 34, ey = -8;
    const dot = sx => { this.fill(X(ellipse(sx * ex, ey, 7.5, 10.5)), INK); this.fill(X(ellipse(sx * ex - 2.2, ey - 4.2, 2.6, 3.2)), '#ffffff'); };
    if (mood === 'happy') { for (const sx of [-1, 1]) this.line(X([[sx * ex - 12, ey + 6], [sx * ex, ey - 7], [sx * ex + 12, ey + 6]]), lw);
      const mouth = X([[-24, 14], [-10, 17], [10, 17], [24, 14], [22, 18], [12, 38], [0, 43], [-12, 38], [-22, 18]]);
      this.shape(mouth, '#6b2723', { w: lw * .9 }); this.fill(X(ellipse(1, 36, 11, 6)), '#ef6b5d'); }
    else if (mood === 'wow') { dot(-1); dot(1); this.shape(X(ellipse(0, 27, 9, 11)), '#6b2723', { w: lw * .85 }); }
    else if (mood === 'sleepy') { for (const sx of [-1, 1]) this.line(X([[sx * ex - 12, ey - 2], [sx * ex, ey + 6], [sx * ex + 12, ey - 2]]), lw * .9);
      this.line(X([[-8, 22], [0, 27], [8, 22]]), lw * .8); }
    else if (mood === 'flat') { dot(-1); dot(1); this.line(X([[-16, 24], [16, 24]]), lw);
      for (const sx of [-1, 1]) this.line(X([[sx * ex - 14, ey - 22], [sx * ex + 14, ey - 18 - sx * 4]]), lw * .8); }
    else { dot(-1); dot(1); this.line(X([[-17, 17], [0, 29], [17, 17]]), lw); }
    if (blush) for (const sx of [-1, 1]) this.fill(X(ellipse(sx * (ex + 11), ey + 23, 15, 8.5)), '#f29a9a', .7);
  }
  letter(s, x, y, size, { fill = '#f5b544', depth = '#e76f51', w = 7, anchor = 'm' } = {}) {   // y = baseline
    const x0 = anchor === 'm' ? x - FONT.width(s, size) / 2 : x, cs = FONT.contours(s, x0, y, size);
    if (depth) { const sh = cs.map(c => c.map(([a, b]) => [a + 5, b + 7])); paint(this.img, rasterize(sh, mask(this.img, sh)), depth); }
    if (w) { const m = mask(this.img, cs, w + 2); for (const c of cs) strokeMask(this.img, c, w, true, m); paint(this.img, m, INK); }
    paint(this.img, rasterize(cs, mask(this.img, cs)), fill);
  }
  sparkle(x, y, r, col = '#f5b544') { const p = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .14, rr = i % 2 ? r * .35 : r; p.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); } this.shape(p, col, { w: 5 }); }
  speed(p0, p1, ang, n = 6, len = [60, 140]) { const r = rng(this.seed + this.n * 31), a = ang * Math.PI / 180;
    for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : .5, x = p0[0] + (p1[0] - p0[0]) * t, y = p0[1] + (p1[1] - p0[1]) * t, L = len[0] + r() * (len[1] - len[0]);
      this.line([[x, y], [x + L * Math.cos(a), y + L * Math.sin(a)]], 5); } }
  pops(cx, cy, r0, r1, angs) { for (const d of angs) { const a = d * Math.PI / 180; this.line([[cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)]], 6); } }
  burst(cx, cy, rx, ry, col = '#e76f51', n = 16) { const p = []; for (let i = 0; i < 2 * n; i++) { const a = i * Math.PI / n, k = i % 2 ? .7 : 1; p.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]); } this.shape(p, col); }
}

// ---- compositing for the video
function blit(dst, src, cx, cy, s = 1, rot = 0) {            // RGBA src -> RGB Buffer dst (W*H*3), centre at cx,cy
  const W = dst.w, H = dst.h, d = dst.d, S = src.d, sw = src.w, sh = src.h, c = Math.cos(rot), n = Math.sin(rot);
  const hw = sw * s / 2, hh = sh * s / 2, R = Math.abs(hw * c) + Math.abs(hh * n), Q = Math.abs(hw * n) + Math.abs(hh * c);
  const x0 = Math.max(0, Math.floor(cx - R)), x1 = Math.min(W - 1, Math.ceil(cx + R)), y0 = Math.max(0, Math.floor(cy - Q)), y1 = Math.min(H - 1, Math.ceil(cy + Q));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = x + .5 - cx, dy = y + .5 - cy, u = (c * dx + n * dy) / s + sw / 2 - .5, v = (-n * dx + c * dy) / s + sh / 2 - .5;
    if (u < -1 || v < -1 || u > sw || v > sh) continue;
    const iu = Math.floor(u), iv = Math.floor(v), fu = u - iu, fv = v - iv; let r = 0, g = 0, b = 0, a = 0;
    for (let k = 0; k < 4; k++) { const xx = iu + (k & 1), yy = iv + (k >> 1); if (xx < 0 || yy < 0 || xx >= sw || yy >= sh) continue;
      const wgt = (k & 1 ? fu : 1 - fu) * (k >> 1 ? fv : 1 - fv), o = (yy * sw + xx) * 4, al = S[o + 3] / 255 * wgt; r += S[o] * al; g += S[o + 1] * al; b += S[o + 2] * al; a += al; }
    if (a < .003) continue; const o = (y * W + x) * 3;
    d[o] = r + d[o] * (1 - a); d[o + 1] = g + d[o + 1] * (1 - a); d[o + 2] = b + d[o + 2] * (1 - a); }
}

// ---- audio: mix the exported assets/sfx wavs (mono 16-bit 48 kHz)
const SR = 48000, SFX = __dirname + '/../assets/sfx/', _w = {};
function wav(name) { if (_w[name]) return _w[name]; const b = fs.readFileSync(SFX + name + '.wav'); let p = 12;
  while (b.toString('ascii', p, p + 4) !== 'data') p += 8 + b.readUInt32LE(p + 4);
  const n = b.readUInt32LE(p + 4) / 2, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = b.readInt16LE(p + 8 + 2 * i) / 32768; return (_w[name] = a); }
class Mix {
  constructor(d) { this.L = new Float32Array(Math.ceil(d * SR)); }
  add(name, t, g = 1, { dur, loop = false } = {}) { const a = wav(name), s0 = Math.round(t * SR), N = dur ? Math.round(dur * SR) : loop ? this.L.length - s0 : a.length, fo = Math.round(.03 * SR);
    for (let i = 0; i < N && s0 + i < this.L.length; i++) { if (!loop && i >= a.length) break; const f = dur && i > N - fo ? (N - i) / fo : 1; this.L[s0 + i] += a[i % a.length] * g * f; } }
  write(path) { const n = this.L.length, b = Buffer.alloc(44 + n * 2);
    b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
    b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
    for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.tanh(this.L[i] * .7) * 32000), 44 + 2 * i); fs.writeFileSync(path, b); }
}

module.exports = { Img, Ctx, FONT, INK, hex, ellipse, rrect, place, mask, rasterize, paint, strokeMask, blit, Mix, rng };
