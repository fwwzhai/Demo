// longform/ink.js: hand-drawn "ink" scene kit for long-form stills (16:9). Pure SVG strings, seeded wobble.
// Every scene = one short spec -> one SVG frame. Styles swap paper/ink/palette/texture without touching scenes.
(function (G) {
  const STYLES = {
    clean: { name: 'A · Clean Ink', paper: '#ffffff', ink: '#141414', lw: 3.6, amp: 1.6, dbl: false, wash: false, grain: 0,
      font: 'Patrick Hand', sky: '#bfdde9', ground: '#dcbc72', grass: '#8fb35a', water: '#6aa6c8', wood: '#a7774a', thatch: '#c99b52',
      leaf: '#5f9a48', skin: '#ffffff', cloth: '#a0673a', cloth2: '#d8c39a', hair: '#3a2416', fire: '#f39a2b', accent: '#e23b2e' },
    kopi: { name: 'B · Kopi Paper', paper: '#f4e9d8', ink: '#2a1c13', lw: 3.2, amp: 2.2, dbl: false, wash: true, grain: .22,
      font: 'Gochi Hand', sky: '#cfe0dc', ground: '#e2c48a', grass: '#9bb36a', water: '#7fa9b8', wood: '#9a6b44', thatch: '#c8a060',
      leaf: '#6f9a5a', skin: '#fffaf0', cloth: '#b5653f', cloth2: '#e0c9a0', hair: '#2a1c13', fire: '#e98a2c', accent: '#c4402c' },
    marker: { name: 'C · Bold Marker', paper: '#fffdf6', ink: '#1e1a2b', lw: 6, amp: 1.2, dbl: true, wash: false, grain: 0,
      font: 'Permanent Marker', sky: '#7fc4e8', ground: '#f5b544', grass: '#367c68', water: '#2f7fb5', wood: '#9b5a35', thatch: '#e3a33b',
      leaf: '#367c68', skin: '#ffffff', cloth: '#e76f51', cloth2: '#f4e9d8', hair: '#1e1a2b', fire: '#f5b544', accent: '#e76f51' },
  };

  // ---------- seeded noise + wobbly paths ----------
  function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  let R = rng(7), S = STYLES.clean;
  const n2 = () => R() * 2 - 1;
  function cr(p, closed) {                                     // Catmull-Rom -> cubic bezier
    const n = p.length, P = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
    let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2);
      d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
    }
    return d + (closed ? 'Z' : '');
  }
  function jitter(pts, closed, amp = S.amp, seg = 26) {      // subdivide + perpendicular noise
    const out = [], n = pts.length, m = closed ? n : n - 1;
    for (let i = 0; i < m; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % n], L = Math.hypot(x2 - x1, y2 - y1), k = Math.max(1, Math.round(L / seg));
      const nx = -(y2 - y1) / (L || 1), ny = (x2 - x1) / (L || 1);
      for (let j = 0; j < k; j++) { const t = j / k, o = (i === 0 && j === 0 && !closed) ? 0 : n2() * amp; out.push([x1 + (x2 - x1) * t + nx * o, y1 + (y2 - y1) * t + ny * o]); }
    }
    if (!closed) out.push(pts[n - 1]);
    return out;
  }
  const stroke = (d, w = S.lw, col = S.ink) => {
    let s = `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return s;
  };
  // open line through points
  function line(pts, o = {}) {
    const w = o.w ?? S.lw, a = o.amp ?? S.amp; let s = stroke(cr(jitter(pts, false, a), false), w, o.col);
    if (S.dbl && !o.single) s += `<g opacity=".35">${stroke(cr(jitter(pts, false, a * 1.6), false), w * .45, o.col)}</g>`;
    return s;
  }
  // closed shape with fill (fill drawn slightly off the line, like a quick colouring pass)
  function shape(pts, fill, o = {}) {
    const a = o.amp ?? S.amp, w = o.w ?? S.lw;
    const f = fill ? `<path d="${cr(jitter(pts, true, a * .8), true)}" fill="${fill}" ${S.wash ? 'filter="url(#wash)"' : ''} ${o.fo ? `opacity="${o.fo}"` : ''}/>` : '';
    if (o.noline) return f;
    let s = f + stroke(cr(jitter(pts, true, a), true), w, o.col);
    if (S.dbl && !o.single) s += `<g opacity=".3">${stroke(cr(jitter(pts, true, a * 1.8), true), w * .4, o.col)}</g>`;
    return s;
  }
  function ellipsePts(cx, cy, rx, ry, k = 24, a0 = 0, sweep = Math.PI * 2) {
    const p = []; for (let i = 0; i <= k; i++) { const t = a0 + sweep * i / k; p.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); } return p;
  }
  // hand-drawn circle: fill + an outline that overshoots its start (pen doesn't close perfectly)
  function circle(cx, cy, rx, ry, fill, o = {}) {
    ry = ry ?? rx; const a0 = R() * 6.28, w = o.w ?? S.lw;
    const f = fill ? `<path d="${cr(jitter(ellipsePts(cx, cy, rx, ry, 20).slice(0, -1), true, S.amp * .5), true)}" fill="${fill}" ${S.wash && o.wash !== false ? 'filter="url(#wash)"' : ''}/>` : '';
    const ol = ellipsePts(cx, cy, rx * 1.01, ry * 1.01, 26, a0, Math.PI * 2 + .35).map(([x, y], i) => [x + n2() * S.amp * .6, y + n2() * S.amp * .6 + i * .05]);
    return f + stroke(cr(ol, false), w, o.col);
  }
  const text = (x, y, str, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || S.font}" font-size="${o.size || 64}" fill="${o.fill || S.ink}" text-anchor="${o.anchor || 'middle'}" ${o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || 10}" paint-order="stroke" stroke-linejoin="round"` : ''} ${o.rot ? `transform="rotate(${o.rot} ${x} ${y})"` : ''} letter-spacing="${o.ls ?? 1}">${str}</text>`;
  const g = (inner, tx = 0, ty = 0, sc = 1, flip = false) => `<g transform="translate(${tx} ${ty}) scale(${flip ? -sc : sc} ${sc})">${inner}</g>`;

  // ---------- character ----------
  // Our design (not theirs): egg head, tall oval eyes, ink brows doing the acting, bark-cloth tunic with a sash.
  const POSES = {      // [upper, lower] angles in degrees from straight down (+ = outward), arms L/R, legs L/R
    stand: { aL: [12, 6], aR: [12, 6], lL: [6, 0], lR: [6, 0] },
    point: { aL: [14, 8], aR: [100, 96], lL: [8, 0], lR: [6, 0] },
    shrug: { aL: [70, -40], aR: [70, -40], lL: [6, 0], lR: [6, 0] },
    hips: { aL: [55, -70], aR: [55, -70], lL: [10, 0], lR: [10, 0] },
    wave: { aL: [12, 6], aR: [150, 175], lL: [6, 0], lR: [6, 0] },
    spear: { aL: [40, 95], aR: [30, 110], lL: [18, 2], lR: [-4, 10] },
    stretch: { aL: [165, 175], aR: [165, 175], lL: [8, 0], lR: [8, 0] },
    panic: { aL: [140, 120], aR: [140, 120], lL: [22, -10], lR: [14, 12] },
    run: { aL: [-40, -80], aR: [50, 100], lL: [-35, 20], lR: [45, -30] },
  };
  function limb(x, y, ang, L1, L2, side) {
    const r = d => d * Math.PI / 180, a1 = r(ang[0]) * side, a2 = r(ang[0] + ang[1]) * side;
    const kx = x + Math.sin(a1) * L1, ky = y + Math.cos(a1) * L1, hx = kx + Math.sin(a2) * L2, hy = ky + Math.cos(a2) * L2;
    return { pts: [[x, y], [kx, ky], [hx, hy]], end: [hx, hy], a2 };
  }
  function face(f = {}) {
    const ink = S.ink, e = f.eyes || 'oval', m = f.mouth || 'flat', b = f.brows || 'none', lx = -18 + (f.look || 0), rx = 16 + (f.look || 0), ey = -246;
    let s = '';
    const oval = (x, rx_, ry_) => `<ellipse cx="${x}" cy="${ey}" rx="${rx_}" ry="${ry_}" fill="${ink}" transform="rotate(${n2() * 4} ${x} ${ey})"/>`;
    if (e === 'oval') s += oval(lx, 4.2, 7.5) + oval(rx, 4.2, 7.5);
    if (e === 'wide') s += circle(lx, ey, 12, 13, '#fff', { w: 2.4, wash: false }) + circle(rx, ey, 12, 13, '#fff', { w: 2.4, wash: false }) + `<circle cx="${lx + (f.look || 0) * .3}" cy="${ey + 1}" r="3.5" fill="${ink}"/><circle cx="${rx + (f.look || 0) * .3}" cy="${ey + 1}" r="3.5" fill="${ink}"/>`;
    if (e === 'closed') s += line([[lx - 8, ey], [lx, ey + 4], [lx + 8, ey]], { w: 3, single: 1 }) + line([[rx - 8, ey], [rx, ey + 4], [rx + 8, ey]], { w: 3, single: 1 });
    if (e === 'half') s += line([[lx - 8, ey], [lx + 8, ey]], { w: 3, single: 1 }) + line([[rx - 8, ey], [rx + 8, ey]], { w: 3, single: 1 }) + oval(lx + 2, 3.6, 3.4).replace(`cy="${ey}"`, `cy="${ey + 4}"`) + oval(rx + 2, 3.6, 3.4).replace(`cy="${ey}"`, `cy="${ey + 4}"`);
    const BR = { none: null, flat: [[0, -2], [0, -2]], angry: [[-6, 6], [6, -6]], worried: [[6, -6], [-6, 6]], up: [[-4, -8], [4, -8]], skeptic: [[-5, 5], [0, -9]] }[b];
    if (BR) { s += line([[lx - 10, ey - 17 + BR[0][0]], [lx + 9, ey - 17 + BR[0][1]]], { w: 3.4, single: 1 }); s += line([[rx - 9, ey - 17 + BR[1][1] * -1 + (b === 'skeptic' ? -12 : 0)], [rx + 10, ey - 17 + BR[1][0] * -1 + (b === 'skeptic' ? -6 : 0)]], { w: 3.4, single: 1 }); }
    const my = -214, mx = (f.look || 0) * .4;
    const MO = {
      flat: () => line([[mx - 12, my], [mx + 10, my + 1]], { w: 3, single: 1 }),
      smile: () => line([[mx - 15, my - 3], [mx, my + 6], [mx + 14, my - 3]], { w: 3, single: 1 }),
      frown: () => line([[mx - 13, my + 5], [mx, my - 3], [mx + 13, my + 5]], { w: 3, single: 1 }),
      wobble: () => line([[mx - 14, my], [mx - 7, my - 4], [mx, my + 1], [mx + 7, my - 4], [mx + 14, my]], { w: 3, single: 1 }),
      open: () => shape(ellipsePts(mx, my + 2, 9, 11, 14).slice(0, -1), S.ink, { w: 2.5, single: 1 }),
      grin: () => shape([[mx - 18, my - 5], [mx + 18, my - 5], [mx + 10, my + 9], [mx - 10, my + 9]], '#fff', { w: 2.8, single: 1 }) + line([[mx - 14, my + 1], [mx + 14, my + 1]], { w: 2, single: 1 }),
      yawn: () => shape(ellipsePts(mx, my + 4, 11, 16, 14).slice(0, -1), S.ink, { w: 2.5, single: 1 }),
      smirk: () => line([[mx - 12, my + 2], [mx + 4, my + 2], [mx + 14, my - 6]], { w: 3, single: 1 }),
    };
    return s + (MO[m] || MO.flat)();
  }
  // person({x,y,s,pose,face,cloth,hair,flip,prop})  y = ground line under the feet
  function person(o) {
    const P = typeof o.pose === 'string' ? POSES[o.pose] : (o.pose || POSES.stand), c = o.cloth || S.cloth;
    let s = '';
    const legL = limb(-11, -96, P.lL, 50, 48, -1), legR = limb(11, -96, P.lR, 50, 48, 1);
    s += line(legL.pts) + line(legR.pts);
    s += line([legL.end, [legL.end[0] - 14, legL.end[1] + 1]]) + line([legR.end, [legR.end[0] + 14, legR.end[1] + 1]]);
    const armL = limb(-17, -172, P.aL, 44, 42, -1), armR = limb(17, -172, P.aR, 44, 42, 1);
    const back = o.prop === 'spear' ? line([[armL.end[0] - 30, armL.end[1] + 60], [armR.end[0] + 70, armR.end[1] - 80]], { w: S.lw * 1.1, col: S.ink }) + shape([[armR.end[0] + 70, armR.end[1] - 80], [armR.end[0] + 62, armR.end[1] - 100], [armR.end[0] + 88, armR.end[1] - 104], [armR.end[0] + 82, armR.end[1] - 80]].map(([x, y]) => [x + 6, y + 4]), '#9a9a9a') : '';
    // tunic: bark cloth with ragged hem + sash
    const hem = []; for (let i = 0; i <= 6; i++) hem.push([36 - i * 12, -84 + (i % 2 ? 9 : 0)]);
    s += shape([[-20, -184], [20, -184], [36, -84], ...hem.slice(1, -1), [-36, -84]], c);
    s += line([[-24, -150], [27, -128]], { w: S.lw * .8, col: S.ink }) ;
    s += `<g opacity=".55">${line([[-6, -170], [-10, -140]], { w: 2, single: 1 })}${line([[8, -120], [4, -104]], { w: 2, single: 1 })}</g>`;
    s += line(armL.pts) + line(armR.pts) + back;
    // head (egg: a bit taller than wide) + hair
    s += circle(0, -234, 46, 52, S.skin);
    const hair = [], hc = o.hair || S.hair;
    for (let i = 0; i <= 16; i++) { const t = Math.PI * (1.02 + .96 * i / 16), rr = i % 2 ? 60 + R() * 10 : 47 + R() * 3; hair.push([Math.cos(t) * rr * 1.04, -240 + Math.sin(t) * rr * 1.04]); }
    hair.push([44, -246], [30, -258], [20, -248], [6, -262], [-8, -252], [-22, -262], [-34, -250], [-46, -244]);
    s += shape(hair, hc, { w: S.lw * .9 });
    s += face(o.face);
    if (o.sweat) s += shape([[52, -270], [44, -250], [52, -244], [60, -250]], '#bfe6ff', { w: 2.4, single: 1 });
    return g(s, o.x, o.y, o.s || 1, o.flip);
  }

  // ---------- props / backgrounds ----------
  const P = {};
  P.sky = (W, H, col) => `<rect width="${W}" height="${H}" fill="${col || S.sky}"/>`;
  P.ground = (W, H, y, col) => shape([[-20, y], ...Array.from({ length: 9 }, (_, i) => [W / 8 * i, y + n2() * 6]), [W + 20, y], [W + 20, H + 20], [-20, H + 20]], col || S.ground, { amp: 1 });
  P.grass = (x, y, k = 5) => { let s = ''; for (let i = 0; i < k; i++) { const bx = x + i * 9 + n2() * 3; s += line([[bx, y], [bx + n2() * 8, y - 16 - R() * 14]], { w: S.lw * .55, single: 1 }); } return s; };
  P.river = (W, y1, y2) => shape([[-20, y1], [W * .3, y1 + 18], [W * .6, y1 - 6], [W + 20, y1 + 12], [W + 20, y2], [W * .55, y2 + 14], [-20, y2 - 4]], S.water)
    + Array.from({ length: 7 }, (_, i) => line([[80 + i * 260 + n2() * 40, (y1 + y2) / 2 + n2() * 30], [130 + i * 260 + n2() * 40, (y1 + y2) / 2 + n2() * 30]], { w: 2.4, col: '#ffffff', single: 1 })).join('');
  P.sun = (x, y, r = 60) => circle(x, y, r, r, '#ffd45a') + Array.from({ length: 10 }, (_, i) => { const t = i / 10 * 6.28; return line([[x + Math.cos(t) * (r + 14), y + Math.sin(t) * (r + 14)], [x + Math.cos(t) * (r + 36), y + Math.sin(t) * (r + 36)]], { w: S.lw * .7, single: 1 }); }).join('');
  P.cloud = (x, y, s = 1) => g(shape([[-90, 20], [-80, -10], [-50, -24], [-20, -40], [20, -36], [50, -18], [86, -14], [100, 20]], '#ffffff', { w: S.lw * .8 }), x, y, s);
  P.palm = (x, y, h = 380, lean = 30) => {
    const top = [x + lean, y - h]; let s = shape([[x - 12, y], [x + lean * .4 - 9, y - h * .5], [top[0] - 6, top[1]], [top[0] + 6, top[1]], [x + lean * .4 + 9, y - h * .5], [x + 12, y]], S.wood);
    for (let i = 1; i < 7; i++) { const t = i / 7, cx = x + lean * t * t, cy = y - h * t; s += line([[cx - 9, cy], [cx + 9, cy + 4]], { w: 2, single: 1 }); }
    for (let i = 0; i < 7; i++) { const a = -2.9 + i * .58, L = 150 + R() * 40, ex = top[0] + Math.cos(a) * L, ey = top[1] + Math.sin(a) * L * .55 + 40, mx = top[0] + Math.cos(a) * L * .5, my = top[1] - 30 + Math.sin(a) * 20;
      s += shape([[top[0], top[1]], [mx, my - 14], [ex, ey], [mx, my + 16]], S.leaf, { w: S.lw * .85 }); }
    return s + circle(top[0] - 10, top[1] + 12, 13, 13, '#7a5a2f') + circle(top[0] + 12, top[1] + 16, 13, 13, '#7a5a2f');
  };
  P.bush = (x, y, w = 220, h = 120, col) => { const p = [], nb = 4 + Math.round(w / 110); for (let i = 0; i <= 64; i++) { const t = Math.PI + Math.PI * i / 64, k = .82 + .2 * Math.abs(Math.sin(nb * (t - Math.PI) )); p.push([x + Math.cos(t) * w / 2 * k, y + Math.sin(t) * h * k]); } return shape(p, col || S.leaf, { amp: S.amp * .4 }); };
  P.jungle = (W, y) => { let s = ''; for (let i = 0; i < 9; i++) s += P.bush(i * 240 + n2() * 30, y + n2() * 10, 300, 170 + R() * 60, i % 2 ? S.leaf : S.grass); return s; };
  P.hut = (x, y, s = 1) => {          // stilt house (rumah panggung-ish), y = ground
    let h = '';
    for (const px of [-120, -40, 40, 120]) h += shape([[px - 7, 0], [px - 7, -120], [px + 7, -120], [px + 7, 0]], S.wood, { w: S.lw * .8 });
    h += shape([[-150, -120], [150, -120], [150, -132], [-150, -132]], S.wood);
    h += shape([[-135, -132], [135, -132], [135, -250], [-135, -250]], S.cloth2);
    for (let i = 1; i < 6; i++) h += line([[-135 + i * 45, -132], [-135 + i * 45, -250]], { w: 2, single: 1 });
    h += shape([[-30, -132], [30, -132], [30, -215], [-30, -215]], '#5a3a22');
    h += shape([[-190, -240], [0, -360], [190, -240]], S.thatch);
    for (let i = 0; i < 8; i++) h += line([[-150 + i * 42, -250 + Math.abs(i - 3.5) * -2], [-120 + i * 34, -300 + Math.abs(i - 3.5) * 14]], { w: 2, single: 1 });
    h += line([[-30, 0], [-20, -120]], { w: S.lw * .8 }) + line([[30, 0], [20, -120]], { w: S.lw * .8 });
    for (let i = 1; i < 5; i++) h += line([[-30 + i * 2.5, -i * 24], [30 - i * 2.5, -i * 24]], { w: 2.4, single: 1 });
    return g(h, x, y, s);
  };
  P.fire = (x, y, s = 1) => g(Array.from({ length: 7 }, (_, i) => circle(-54 + i * 18, 6, 14, 9, '#9a9a9a', { w: 2.4 })).join('')
    + shape([[-34, 0], [-40, -40], [-16, -30], [-4, -84], [14, -36], [30, -52], [34, 0]], S.fire) + shape([[-14, 0], [-14, -24], [0, -44], [12, -22], [12, 0]], '#ffe07a', { w: 2.2 }), x, y, s);
  P.fish = (x, y, s = 1, flip) => g(shape([[-36, 0], [-10, -16], [20, -12], [36, -2], [20, 10], [-10, 14]], '#9ec3d6') + shape([[34, -2], [56, -18], [52, 0], [56, 16]], '#9ec3d6', { w: 2.6 }) + `<circle cx="-22" cy="-3" r="3.5" fill="${S.ink}"/>`, x, y, s, flip);
  // biawak (monitor lizard): recurring local sight-gag thief
  P.biawak = (x, y, s = 1, flip) => {
    let b = shape([[-150, -4], [-90, -16], [-40, -30], [30, -34], [70, -28], [96, -40], [134, -36], [146, -26], [126, -16], [80, -10], [40, 0], [-40, 0], [-110, 4]], '#7d8a5a');
    for (const [lx, d] of [[-20, -1], [40, 1]]) b += line([[lx, -8], [lx + 14 * d, 14], [lx + 26 * d, 16]], { w: S.lw * .9 });
    b += `<circle cx="120" cy="-32" r="3.5" fill="${S.ink}"/>` + line([[146, -26], [168, -24]], { w: 2.4, col: S.accent, single: 1 }) + line([[168, -24], [176, -30]], { w: 2, col: S.accent, single: 1 }) + line([[168, -24], [176, -18]], { w: 2, col: S.accent, single: 1 });
    for (let i = 0; i < 6; i++) b += `<circle cx="${-60 + i * 22}" cy="${-18 + n2() * 3}" r="3" fill="${S.ink}" opacity=".45"/>`;
    return g(b, x, y, s, flip);
  };
  P.eyesInDark = (x, y, s = 1) => g(shape([[-26, 0], [0, -12], [26, 0], [0, 10]], '#ffd23a', { w: 2.6 }) + shape([[54, 0], [80, -12], [106, 0], [80, 10]], '#ffd23a', { w: 2.6 }) + `<ellipse cx="0" cy="-1" rx="3" ry="9" fill="${S.ink}"/><ellipse cx="80" cy="-1" rx="3" ry="9" fill="${S.ink}"/>`, x, y, s);
  P.caption = (W, y, str, o = {}) => text(W / 2, y, str, { size: o.size || 58, ls: 3, ...o });
  P.bubble = (x, y, w, h, str, tailX, tailY, o = {}) => shape([[x, y], [x + w, y], [x + w, y + h], [x + w * .35 + 30, y + h], [tailX, tailY], [x + w * .35, y + h], [x, y + h]], '#ffffff', { w: S.lw * .8 }) + text(x + w / 2, y + h / 2 + (o.size || 40) * .35, str, { size: o.size || 40 });
  P.mascot = (W, H) => g(circle(0, 0, 34, 38, S.skin, { w: 2.4 }) + `<ellipse cx="-11" cy="-6" rx="3" ry="5" fill="${S.ink}"/><ellipse cx="10" cy="-6" rx="3" ry="5" fill="${S.ink}"/>` + line([[-8, 14], [0, 18], [8, 14]], { w: 2.2, single: 1 })
    + shape([[30, 18], [54, 18], [50, 52], [34, 52]], '#c98a4b', { w: 2.2 }) + line([[36, 10], [40, 0]], { w: 1.6, single: 1 }) + line([[46, 10], [44, -2]], { w: 1.6, single: 1 }), W - 80, H - 70, 1);

  // ---------- frame ----------
  function frame(style, seed, W, H, body) {
    S = STYLES[style]; R = rng(seed);
    const defs = `<defs>
      <filter id="wash" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .14  0 0 0 0 .08  0 0 0 ${S.grain} 0"/></filter></defs>`;
    const inner = body(W, H);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}<rect width="${W}" height="${H}" fill="${S.paper}"/>${inner}${S.grain ? `<rect width="${W}" height="${H}" filter="url(#grain)"/>` : ''}</svg>`;
  }
  G.Ink = { STYLES, POSES, frame, person, line, shape, circle, text, g, P, get S() { return S; } };
})(typeof window !== 'undefined' ? window : globalThis);
