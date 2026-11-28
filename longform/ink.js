// longform/ink.js: hand-drawn "ink" scene kit for long-form stills (16:9). Pure SVG strings, seeded wobble.
// Every scene = one short spec -> one SVG frame. Styles swap paper/ink/palette/texture without touching scenes.
(function (G) {
  const STYLES = {
    clean: { name: 'A · Clean Ink', paper: '#ffffff', ink: '#141414', lw: 3.6, amp: 1.6, dbl: false, wash: false, grain: 0,
      font: 'Patrick Hand', sky: '#bfdde9', ground: '#dcbc72', grass: '#8fb35a', water: '#6aa6c8', wood: '#a7774a', thatch: '#c99b52',
      leaf: '#5f9a48', skin: '#ffffff', cloth: '#a0673a', cloth2: '#d8c39a', hair: '#3a2416', fire: '#f39a2b', accent: '#e23b2e' },
    kopi: { name: 'B · Kopi Paper (Curious Anyway)', paper: '#f8f3e6', ink: '#2b1d14', lw: 3.2, amp: 2.2, dbl: false, wash: true, grain: .18, round: true,
      font: 'Gochi Hand', sky: '#cfe3e6', ground: '#e2c48a', grass: '#8fae6a', water: '#7fa9b8', wood: '#7a4e34', thatch: '#c8a060',
      leaf: '#6b8f5b', skin: '#fffdf8', cloth: '#c8642a', cloth2: '#e0c9a0', hair: '#7a4e34', fire: '#e98a2c', accent: '#c4402c', ochre: '#f4c35e' },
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
    sit: { aL: [30, 40], aR: [30, 40], lL: [80, -150], lR: [80, -150] },
    blow: { aL: [-20, -130], aR: [60, -150], lL: [6, 0], lR: [6, 0] },
    bow: { aL: [95, 0], aR: [80, -150], lL: [14, 0], lR: [10, 0] },
    hug: { aL: [110, -60], aR: [110, -60], lL: [20, 10], lR: [20, 10] },
    hold: { aL: [14, 8], aR: [40, -110], lL: [6, 0], lR: [6, 0] },
    think: { aL: [14, 8], aR: [30, -150], lL: [6, 0], lR: [6, 0] },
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
    if (e === 'oval') s += S.round ? oval(lx, 5, 5.4) + oval(rx, 5, 5.4) : oval(lx, 4.2, 7.5) + oval(rx, 4.2, 7.5);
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
    let back = '';
    if (o.prop === 'blowpipe') back = line([[-12, -214], [300, -226]], { w: S.lw * 1.6 }) + line([[-12, -214], [300, -226]], { w: S.lw * .6, col: '#c9a26a', single: 1 });
    if (o.prop === 'phone') back = shape([[armR.end[0] - 12, armR.end[1] - 34], [armR.end[0] + 12, armR.end[1] - 34], [armR.end[0] + 12, armR.end[1] + 6], [armR.end[0] - 12, armR.end[1] + 6]], '#2b3b55', { w: 2.6 }) + `<rect x="${armR.end[0] - 8}" y="${armR.end[1] - 30}" width="16" height="30" fill="#bfe6ff" opacity=".9"/>`;
    if (o.prop === 'bow') back = line([[armL.end[0] - 10, armL.end[1] - 70], [armL.end[0] - 34, armL.end[1]], [armL.end[0] - 10, armL.end[1] + 70]], { w: S.lw * 1.2, col: '#7a5230' }) + line([[armL.end[0] - 10, armL.end[1] - 70], [armR.end[0], armR.end[1]], [armL.end[0] - 10, armL.end[1] + 70]], { w: 1.6, single: 1 }) + line([[armR.end[0], armR.end[1]], [armL.end[0] - 60, armL.end[1]]], { w: 2.6, single: 1 });
    if (o.prop && typeof o.prop === 'object') back = g(o.prop.svg, armR.end[0], armR.end[1], o.prop.s || 1);
    if (o.prop === 'spear') back = o.prop === 'spear' ? line([[armL.end[0] - 30, armL.end[1] + 60], [armR.end[0] + 70, armR.end[1] - 80]], { w: S.lw * 1.1, col: S.ink }) + shape([[armR.end[0] + 70, armR.end[1] - 80], [armR.end[0] + 62, armR.end[1] - 100], [armR.end[0] + 88, armR.end[1] - 104], [armR.end[0] + 82, armR.end[1] - 80]].map(([x, y]) => [x + 6, y + 4]), '#9a9a9a') : '';
    if (o.pack) s += shape([[-58, -196], [-22, -196], [-20, -110], [-56, -110]], '#a8703e') + circle(-39, -206, 26, 18, '#c8915a', { w: S.lw * .9 }) + circle(-39, -206, 9, 7, '#a8703e', { w: 2.2 });
    // tunic: bark cloth with ragged hem + sash
    if (o.outfit === 'tee') {        // the modern "YOU": yellow tee, green shorts
      s += shape([[-28, -100], [28, -100], [32, -64], [4, -64], [0, -84], [-4, -64], [-32, -64]], o.shorts || '#367c68');
      s += shape([[-22, -186], [22, -186], [44, -160], [32, -148], [26, -154], [27, -100], [-27, -100], [-26, -154], [-32, -148], [-44, -160]], o.cloth || '#f5b544');
      s += line([[-9, -186], [0, -176], [9, -186]], { w: 2.2, single: 1 });
    } else {
      const hem = []; for (let i = 0; i <= 6; i++) hem.push([36 - i * 12, -84 + (i % 2 ? 9 : 0)]);
      s += shape([[-20, -184], [20, -184], [36, -84], ...hem.slice(1, -1), [-36, -84]], c);
      s += o.pack ? shape([[-22, -184], [-12, -184], [16, -92], [6, -90]], '#fffdf8', { w: S.lw * .7 }) : line([[-24, -150], [27, -128]], { w: S.lw * .8, col: S.ink });
      s += `<g opacity=".55">${line([[-6, -170], [-10, -140]], { w: 2, single: 1 })}${line([[8, -120], [4, -104]], { w: 2, single: 1 })}</g>`;
    }
    s += line(armL.pts) + line(armR.pts) + back;
    // head (egg: a bit taller than wide) + hair
    s += S.round ? circle(0, -232, 50, 50, o.skin || S.skin) : circle(0, -234, 46, 52, o.skin || S.skin);
    const hair = [], hc = o.hair || S.hair;
    for (let i = 0; i <= 16; i++) { const t = Math.PI * (1.02 + .96 * i / 16), rr = i % 2 ? 60 + R() * 10 : 47 + R() * 3; hair.push([Math.cos(t) * rr * 1.04, -240 + Math.sin(t) * rr * 1.04]); }
    hair.push([44, -246], [30, -258], [20, -248], [6, -262], [-8, -252], [-22, -262], [-34, -250], [-46, -244]);
    s += shape(hair, hc, { w: S.lw * .9 });
    s += face(o.face);
    if (o.sweat) s += shape([[52, -270], [44, -250], [52, -244], [60, -250]], '#bfe6ff', { w: 2.4, single: 1 });
    if (o.lie) return `<g transform="translate(${o.x} ${o.y}) rotate(${o.flip ? 90 : -90}) scale(${o.s || 1})">${s}</g>`;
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
  P.logo = (W, H, href) => `<image href="${href}" x="${W - 150}" y="${H - 150}" width="120" height="120" opacity=".9"/>`;
  P.mascot = (W, H) => g(circle(0, 0, 34, 38, S.skin, { w: 2.4 }) + `<ellipse cx="-11" cy="-6" rx="3" ry="5" fill="${S.ink}"/><ellipse cx="10" cy="-6" rx="3" ry="5" fill="${S.ink}"/>` + line([[-8, 14], [0, 18], [8, 14]], { w: 2.2, single: 1 })
    + shape([[30, 18], [54, 18], [50, 52], [34, 52]], '#c98a4b', { w: 2.2 }) + line([[36, 10], [40, 0]], { w: 1.6, single: 1 }) + line([[46, 10], [44, -2]], { w: 1.6, single: 1 }), W - 80, H - 70, 1);

  // ---------- EP001 rainforest kit ----------
  let CLIP = 0;
  P.bigtree = (x, y, h = 700, w = 60, crown = 1) => {   // giant rainforest tree with buttress roots
    let s = shape([[x - w * 2.6, y], [x - w * .9, y - 60], [x - w * .55, y - h], [x + w * .55, y - h], [x + w * .9, y - 60], [x + w * 2.6, y], [x + w * .6, y - 18], [x, y - 8], [x - w * .6, y - 18]], S.wood);
    for (let i = 1; i < 6; i++) s += line([[x - w * .3 + n2() * 6, y - h * i / 6], [x - w * .1, y - h * i / 6 - 30]], { w: 2, single: 1 });
    if (crown) for (const [dx, dy, cw, ch] of [[-200, -40, 360, 170], [170, -30, 380, 180], [-20, -110, 420, 200], [-320, 30, 260, 120], [300, 40, 260, 120]]) s += P.bush(x + dx * crown, y - h + dy * crown, cw * crown, ch * crown, R() > .5 ? S.leaf : S.grass);
    return s;
  };
  P.vine = (x, y1, y2) => line(Array.from({ length: 8 }, (_, i) => [x + Math.sin(i * 1.3) * 14, y1 + (y2 - y1) * i / 7]), { w: S.lw * .8, col: '#4c7a3c' });
  P.fern = (x, y, s = 1) => { let f = ''; for (let i = 0; i < 5; i++) { const a = -2.6 + i * .45, L = 90 * s; f += shape([[x, y], [x + Math.cos(a) * L * .5 - 10, y + Math.sin(a) * L * .5], [x + Math.cos(a) * L, y + Math.sin(a) * L], [x + Math.cos(a) * L * .5 + 10, y + Math.sin(a) * L * .5 + 8]], S.grass, { w: S.lw * .7 }); } return f; };
  P.forest = (W, H, gy, o = {}) => {                   // standard rainforest backdrop
    let s = P.sky(W, H, o.sky || '#d6e4cf');
    s += P.jungle(W, gy - 260).replace(/fill="#[0-9a-f]+"/g, m => m) ;
    s += P.bigtree(240, gy, 760, 46, .9) + P.bigtree(1640, gy, 820, 52, .95);
    s += P.ground(W, H, gy, o.ground || '#b99a62');
    s += P.vine(420, 0, gy - 260) + P.vine(1480, 0, gy - 300);
    s += P.fern(120, gy + 40) + P.fern(1800, gy + 30) + P.fern(980, gy + 60, .8);
    return s;
  };
  P.mist = (W, y) => `<rect x="0" y="${y}" width="${W}" height="140" fill="#ffffff" opacity=".35"/>`;
  P.cave = (W, H, gy) => {                              // big cave mouth (Niah-ish), we look out of the cave? no: we look INTO it
    let s = `<rect width="${W}" height="${H}" fill="#3a2e26"/>`;
    s += shape([[300, gy], [360, 420], [620, 240], [960, 200], [1300, 240], [1560, 420], [1620, gy]], '#d3e3d0', { noline: 1 });
    s += P.jungle(W, gy - 10).replace(/<path/g, '<path opacity=".9"');
    s += shape([[-20, -20], [W + 20, -20], [W + 20, gy + 40], [1620, gy + 40], [1560, 420], [1300, 240], [960, 200], [620, 240], [360, 420], [300, gy + 40], [-20, gy + 40]], '#8a7a66');
    for (let i = 0; i < 9; i++) { const x = 560 + i * 95 + n2() * 20, yy = 222 + Math.abs(i - 4) * 14; s += shape([[x - 16, yy], [x + 16, yy], [x + 2, yy + 50 + R() * 40]], '#8a7a66', { w: S.lw * .8 }); }
    for (let i = 0; i < 7; i++) s += line([[60 + i * 260, 80 + n2() * 40], [140 + i * 260, 100 + n2() * 60]], { w: 2, single: 1, col: '#5a4c40' });
    s += P.ground(W, H, gy, '#9c8466');
    return s;
  };
  P.bat = (x, y, s = 1) => g(shape([[-30, 0], [-16, -10], [-8, -2], [0, -8], [8, -2], [16, -10], [30, 0], [14, 4], [0, 8], [-14, 4]], '#2a1c13', { w: 2 }), x, y, s);
  P.monkey = (x, y, s = 1, flip) => g(
    line([[16, -20], [50, 10], [56, 60], [40, 80], [28, 70]], { w: S.lw * 1.3, col: '#6b4a2e' })
    + circle(0, -20, 34, 40, '#8a6240') + circle(0, -78, 30, 28, '#8a6240') + circle(0, -72, 20, 17, '#e9cfa8', { w: 2.2 })
    + `<ellipse cx="-8" cy="-80" rx="3" ry="5" fill="${S.ink}"/><ellipse cx="8" cy="-80" rx="3" ry="5" fill="${S.ink}"/>` + line([[-6, -64], [0, -62], [8, -66]], { w: 2.2, single: 1 })
    + circle(-30, -84, 9, 9, '#e9cfa8', { w: 2 }) + circle(30, -84, 9, 9, '#e9cfa8', { w: 2 }), x, y, s, flip);
  P.squirrel = (x, y, s = 1, flip) => g(shape([[10, 0], [30, -30], [40, -70], [26, -90], [10, -60], [0, -20]], '#b0703e') + circle(-6, -18, 18, 20, '#b0703e') + circle(-16, -42, 13, 12, '#b0703e') + `<circle cx="-20" cy="-44" r="2.6" fill="${S.ink}"/>`, x, y, s, flip);
  P.pig = (x, y, s = 1, flip) => g(                    // bearded pig
    shape([[-110, -30], [-80, -80], [10, -92], [80, -70], [118, -50], [140, -36], [138, -14], [100, -10], [60, 0], [-60, 0], [-104, -6]], '#a69580')
    + [-70, -30, 40, 74].map(lx => line([[lx, -6], [lx + n2() * 4, 30]], { w: S.lw * 1.2 })).join('')
    + shape([[134, -38], [150, -38], [150, -16], [134, -14]], '#d8b9a8', { w: 2.4 }) + `<circle cx="96" cy="-56" r="4" fill="${S.ink}"/>`
    + Array.from({ length: 6 }, (_, i) => line([[96 + i * 6, -30], [92 + i * 6, -10]], { w: 2, single: 1, col: '#f4e9d8' })).join('')
    + line([[-108, -40], [-124, -54], [-116, -60]], { w: 2.4, single: 1 }), x, y, s, flip);
  P.capybara = (x, y, s = 1, flip) => g(              // the Amazon's resident "does nothing" animal
    shape([[-120, -10], [-130, -70], [-90, -110], [40, -112], [100, -100], [140, -96], [150, -60], [140, -30], [100, -16], [60, 0], [-80, 0]], '#9a6b44')
    + circle(108, -112, 10, 10, '#7a5230', { w: 2 }) + line([[96, -82], [116, -82]], { w: 3, single: 1 }) + `<circle cx="146" cy="-66" r="3.5" fill="${S.ink}"/>`
    + [-80, -40, 50, 90].map(lx => line([[lx, -6], [lx, 18]], { w: S.lw * 1.2 })).join(''), x, y, s, flip);
  P.biawakTag = '';
  P.skull = (x, y, s = 1) => g(circle(0, 0, 22, 20, '#ffffff', { w: 2.4 }) + shape([[-12, 14], [12, 14], [10, 28], [-10, 28]], '#ffffff', { w: 2.2 }) + `<circle cx="-8" cy="0" r="5.5" fill="${S.ink}"/><circle cx="8" cy="0" r="5.5" fill="${S.ink}"/>`, x, y, s);
  P.nut = (x, y, s = 1) => g(circle(0, 0, 30, 34, '#8a5a34') + line([[-14, -14], [-4, 18]], { w: 2, single: 1 }) + line([[10, -16], [14, 16]], { w: 2, single: 1 }), x, y, s);
  P.yam = (x, y, s = 1) => g(shape([[-60, -10], [-20, -30], [40, -24], [70, 0], [40, 22], [-20, 26], [-58, 12]], '#c79a62') + [-30, 0, 30].map(i => line([[i, -20], [i + 6, 18]], { w: 2, single: 1, col: '#7a5230' })).join(''), x, y, s);
  P.manioc = (x, y, s = 1) => g(shape([[-90, -6], [-40, -24], [40, -16], [110, 2], [40, 18], [-40, 22]], '#8a5a34') + shape([[-90, -6], [-60, -12], [-60, 12]], '#f4e9d8', { w: 2.4 }) + Array.from({ length: 4 }, (_, i) => line([[-30 + i * 30, -18], [-24 + i * 30, 16]], { w: 2, single: 1, col: '#5a3a22' })).join(''), x, y, s);
  P.cacao = (x, y, s = 1) => g(shape([[-70, 0], [-40, -34], [20, -38], [70, -10], [74, 6], [20, 36], [-40, 32]], '#e3a33b') + [-40, -14, 12, 38].map(i => line([[i, -30], [i + 4, 30]], { w: 2.4, single: 1, col: '#9a5a20' })).join(''), x, y, s);
  P.choc = (x, y, s = 1) => g(shape([[-60, -36], [60, -36], [60, 36], [-60, 36]], '#5a3424') + line([[-20, -36], [-20, 36]], { w: 2.2, single: 1 }) + line([[20, -36], [20, 36]], { w: 2.2, single: 1 }) + line([[-60, 0], [60, 0]], { w: 2.2, single: 1 }) + shape([[-64, 10], [64, 10], [64, 50], [-64, 50]], '#c4402c'), x, y, s);
  P.fruit = (x, y, r = 16, col = '#e76f51') => circle(x, y, r, r * 1.1, col, { w: 2.4 });
  P.arrowhead = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${shape([[0, -60], [14, -10], [8, 40], [-8, 40], [-14, -10]], '#efe2c6', { w: 2.6 })}</g>`;
  P.rain = (W, H, k = 120) => { let r = ''; for (let i = 0; i < k; i++) { const x = R() * W, y = R() * H; r += `<path d="M${x} ${y}l-10 34" stroke="#6f93a8" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`; } return r; };
  P.stars = (W, H, k = 60) => Array.from({ length: k }, () => `<circle cx="${R() * W}" cy="${R() * H}" r="${1.2 + R() * 2.2}" fill="#fff6dc" opacity="${.5 + R() * .5}"/>`).join('');
  P.shelter = (x, y, w = 420, h = 260) => {             // lean-to of big leaves
    let s = line([[x - w / 2, y], [x - w / 2 + 20, y - h]], { w: S.lw * 1.2, col: S.ink }) + line([[x + w / 2, y], [x + w / 2 - 20, y - h * .7]], { w: S.lw * 1.2 });
    for (let i = 0; i < 6; i++) s += shape([[x - w / 2 - 40 + i * (w + 60) / 6, y - h - 10 + i * h * .06], [x - w / 2 + 40 + i * (w + 60) / 6, y - h - 40 + i * h * .06], [x - w / 2 + 110 + i * (w + 60) / 6, y - h + 30 + i * h * .06], [x - w / 2 + i * (w + 60) / 6, y - h + 40 + i * h * .06]], S.leaf, { w: S.lw * .8 });
    return s;
  };
  P.bed = (x, y) => shape([[x - 220, y], [x + 220, y], [x + 220, y - 70], [x - 220, y - 70]], '#c8a060') + shape([[x - 200, y - 70], [x + 200, y - 70], [x + 210, y - 120], [x - 120, y - 130]], '#7fa9b8') + shape([[x - 210, y - 110], [x - 130, y - 110], [x - 130, y - 150], [x - 210, y - 150]], '#ffffff');
  P.desk = (x, y) => shape([[x - 260, y - 120], [x + 260, y - 120], [x + 260, y - 100], [x - 260, y - 100]], S.wood) + line([[x - 240, y - 100], [x - 240, y]], { w: S.lw * 1.2 }) + line([[x + 240, y - 100], [x + 240, y]], { w: S.lw * 1.2 })
    + Array.from({ length: 6 }, (_, i) => shape([[x + 80 + n2() * 4, y - 120 - i * 22], [x + 200 + n2() * 4, y - 120 - i * 22], [x + 200, y - 140 - i * 22], [x + 80, y - 140 - i * 22]], '#ffffff', { w: 2.2 })).join('');
  // study card: taped paper with title / authors / journal. lines auto-wrap.
  P.paper = (x, y, w, h, o) => {
    const wrap = (t, n) => { const out = []; let cur = ''; for (const wd of t.split(' ')) { if ((cur + ' ' + wd).trim().length > n) { out.push(cur.trim()); cur = wd; } else cur += ' ' + wd; } if (cur.trim()) out.push(cur.trim()); return out; };
    let s = shape([[x, y], [x + w, y + 8], [x + w - 6, y + h], [x + 4, y + h - 6]], '#fffaf0');
    s += shape([[x + w / 2 - 60, y - 22], [x + w / 2 + 60, y - 18], [x + w / 2 + 56, y + 22], [x + w / 2 - 64, y + 18]], '#e8d9a8', { w: 2, fo: .85 });
    s += text(x + 60, y + 86, o.tag || 'STUDY', { size: 40, anchor: 'start', fill: S.accent, ls: 4 });
    const tl = wrap(o.title, Math.floor(w / 35)); tl.forEach((t, i) => { s += text(x + 60, y + 170 + i * 78, t, { size: 68, anchor: 'start' }); });
    const yy = y + 190 + tl.length * 78;
    s += text(x + 60, yy + 30, o.who, { size: 46, anchor: 'start', fill: '#6b5440' });
    for (let i = 0; i < 3; i++) s += line([[x + 50, yy + 70 + i * 34], [x + w - 80 - R() * 120, yy + 70 + i * 34]], { w: 2.2, col: '#c9b79a', single: 1 });
    return s;
  };
  P.bars = (x, y, items, o = {}) => {                  // items [{label,val,col}] ; y = baseline
    const max = o.max || Math.max(...items.map(i => i.val)), bh = o.h || 420, bw = o.bw || 200, gap = o.gap || 160; let s = line([[x - 40, y], [x + items.length * (bw + gap), y]], { w: S.lw * 1.2 });
    items.forEach((it, i) => { const bx = x + i * (bw + gap), hh = bh * it.val / max; s += shape([[bx, y], [bx, y - hh], [bx + bw, y - hh], [bx + bw, y]], it.col || S.cloth); s += text(bx + bw / 2, y - hh - 24, it.top || String(it.val), { size: 60 }); s += text(bx + bw / 2, y + 64, it.label, { size: 46 }); });
    return s;
  };
  P.panel = (x, y, w, h, inner, o = {}) => { const id = 'c' + (++CLIP); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>` + shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], null, { w: S.lw * 1.3 }) + (o.label ? text(x + w / 2, y + h + 66, o.label, { size: o.ls || 48 }) : ''); };
  P.redCircle = (cx, cy, rx, ry) => line(Array.from({ length: 30 }, (_, i) => { const t = -1 + i / 29 * 6.9; return [cx + Math.cos(t) * rx * (1 + i * .004), cy + Math.sin(t) * ry * (1 + i * .004)]; }), { w: 7, col: S.accent, single: 1 });
  P.arrow = (x1, y1, x2, y2, col) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 26; return line([[x1, y1], [(x1 + x2) / 2, (y1 + y2) / 2 - 20], [x2, y2]], { w: 5, col: col || S.accent, single: 1 }) + line([[x2 - Math.cos(a - .5) * L, y2 - Math.sin(a - .5) * L], [x2, y2], [x2 - Math.cos(a + .5) * L, y2 - Math.sin(a + .5) * L]], { w: 5, col: col || S.accent, single: 1 }); };
  P.painting = (x, y, s = 1, col = '#b5482c') => g(     // our own ochre "pig + people" wall art
    `<g opacity=".85">` + shape([[-120, -10], [-90, -60], [30, -70], [100, -50], [130, -30], [120, -6], [60, 4], [-80, 6]], col, { w: 0, noline: 1 })
    + [-70, -30, 40, 80].map(lx => `<path d="M${lx} 0 l${n2() * 4} 40" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`).join('')
    + [[-260, 0], [-200, -20], [240, 10]].map(([fx, fy]) => `<g transform="translate(${fx} ${fy})"><circle cx="0" cy="-90" r="16" fill="${col}"/><path d="M0 -74 L0 -20 M0 -20 L-16 20 M0 -20 L16 20 M0 -60 L-26 -40 M0 -60 L30 -70" stroke="${col}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M30 -70 L120 -60" stroke="${col}" stroke-width="5"/></g>`).join('') + `</g>`, x, y, s);
  P.hand = (x, y, s = 1, col = '#b5482c') => g(`<g opacity=".8"><ellipse cx="0" cy="0" rx="30" ry="36" fill="${col}"/>` + [-24, -10, 6, 20].map((fx, i) => `<rect x="${fx - 6}" y="${-90 + Math.abs(i - 1.5) * 8}" width="12" height="60" rx="6" fill="${col}"/>`).join('') + `<rect x="26" y="-30" width="12" height="44" rx="6" fill="${col}" transform="rotate(40 30 0)"/></g>`, x, y, s);
  P.clock = (x, y, r, hh, mm) => { const a1 = (hh % 12 + mm / 60) / 12 * 6.283 - 1.571, a2 = mm / 60 * 6.283 - 1.571; return circle(x, y, r, r, '#fffaf0') + line([[x, y], [x + Math.cos(a1) * r * .5, y + Math.sin(a1) * r * .5]], { w: S.lw * 1.6, single: 1 }) + line([[x, y], [x + Math.cos(a2) * r * .78, y + Math.sin(a2) * r * .78]], { w: S.lw, single: 1 }) + Array.from({ length: 12 }, (_, i) => { const t = i / 12 * 6.283; return line([[x + Math.cos(t) * r * .84, y + Math.sin(t) * r * .84], [x + Math.cos(t) * r * .94, y + Math.sin(t) * r * .94]], { w: 2.4, single: 1 }); }).join(''); };
  P.soil = (x, y, w, h, dark) => {                      // soil cross-section column
    let s = shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], dark ? '#2f241d' : '#d9a35a');
    s += shape([[x, y - 20], [x + w, y - 20], [x + w, y + 10], [x, y + 10]], S.grass, { w: S.lw * .8 });
    for (let i = 0; i < (dark ? 16 : 6); i++) { const px = x + 30 + R() * (w - 60), py = y + 50 + R() * (h - 80); s += dark ? (i % 2 ? shape([[px, py], [px + 30, py + 6], [px + 18, py + 26]], '#c4602c', { w: 2 }) : `<circle cx="${px}" cy="${py}" r="${5 + R() * 6}" fill="#0e0a08"/>`) : `<circle cx="${px}" cy="${py}" r="${4 + R() * 5}" fill="#b07a3a"/>`; }
    return s;
  };
  P.globeStrip = (W, H) => {                            // "opposite sides of the planet" map strip (not to scale)
    let s = P.sky(W, H, '#a9c9d3');
    for (let i = 0; i < 14; i++) s += line([[60 + i * 140 + n2() * 20, 620 + n2() * 200], [110 + i * 140, 610 + n2() * 200]], { w: 2.4, col: '#ffffff', single: 1 });
    s += shape([[140, 260], [300, 220], [420, 300], [470, 420], [420, 560], [360, 700], [300, 860], [250, 840], [230, 640], [160, 480], [110, 360]], S.ground);
    s += shape([[170, 320], [320, 290], [420, 360], [380, 470], [230, 480], [180, 400]], S.leaf, { w: S.lw * .8 });
    s += text(300, 960, 'SOUTH AMERICA', { size: 44 });
    s += shape([[1340, 300], [1420, 290], [1440, 360], [1500, 420], [1470, 470], [1400, 440], [1360, 380]], S.ground);
    s += shape([[1500, 500], [1600, 470], [1680, 520], [1660, 640], [1560, 670], [1500, 600]], S.leaf);
    s += shape([[1700, 520], [1740, 500], [1730, 600], [1770, 650], [1720, 640], [1700, 580]], S.ground, { w: S.lw * .8 });
    s += shape([[1440, 720], [1600, 740], [1700, 760], [1600, 780], [1440, 760]], S.ground, { w: S.lw * .8 });
    s += text(1590, 840, 'SOUTHEAST ASIA', { size: 44 });
    return s;
  };
  // ---------- EP002 tiger kit ----------
  const ORG = '#e98a2c';
  P.tiger = (x, y, s = 1, flip, o = {}) => {          // side view, y = ground. o.crouch 0..1, o.eyes 'open'|'closed'|'glow', o.color
    const c = o.crouch || 0, by = -70 + c * 30, col = o.color || ORG, st = o.stripes !== false;
    let t = '';
    t += line([[-130, by - 10], [-180, by - 40 + c * 20], [-205, by - 90 + c * 40], [-190, by - 120 + c * 40]], { w: S.lw * 2.6, col: S.ink }) + line([[-130, by - 10], [-180, by - 40 + c * 20], [-205, by - 90 + c * 40], [-190, by - 120 + c * 40]], { w: S.lw * 1.6, col, single: 1 });
    for (const [lx, d] of [[-100, -1], [-70, 1], [70, -1], [100, 1]]) t += shape([[lx - 12, by + 20], [lx + 12, by + 20], [lx + 10 + d * 4, -4], [lx + 22 + d * 4, 0], [lx - 12 + d * 4, 0]], col, { w: S.lw * .9 });
    t += shape([[-140, by - 10], [-120, by - 50], [-40, by - 60 + c * 4], [60, by - 58 + c * 4], [120, by - 48], [140, by - 10], [120, by + 26], [-120, by + 26]], col);
    t += shape([[-90, by + 22], [90, by + 22], [70, by + 34], [-70, by + 34]], '#fffaf0', { w: S.lw * .7, single: 1 });
    if (st) for (let i = 0; i < 7; i++) { const sx = -110 + i * 34; t += line([[sx, by - 50], [sx + 8, by - 26], [sx - 2, by - 4]], { w: S.lw * 1.4, single: 1 }); }
    const hx = 160, hy = by - 50 - c * 10;                                                                       // head
    t += circle(hx - 22, hy - 40, 14, 14, col, { w: S.lw * .9 }) + circle(hx + 22, hy - 42, 14, 14, col, { w: S.lw * .9 });
    t += circle(hx, hy, 52, 46, col);
    t += shape([[hx + 6, hy + 4], [hx + 58, hy + 2], [hx + 60, hy + 36], [hx + 14, hy + 40]], '#fffaf0', { w: S.lw * .8 });
    t += shape([[hx + 44, hy + 4], [hx + 60, hy + 4], [hx + 54, hy + 16]], '#2b1d14', { w: 2 });
    if (st) for (const [a, b2] of [[-40, -20], [-20, -36], [0, -44]]) t += line([[hx + a, hy + b2], [hx + a + 10, hy + b2 + 18]], { w: S.lw * 1.2, single: 1 });
    const ey = hy - 10, ex = hx + 22;
    if (o.eyes === 'closed') t += line([[ex - 9, ey], [ex, ey + 4], [ex + 9, ey]], { w: 3, single: 1 });
    else t += shape([[ex - 12, ey], [ex, ey - 7], [ex + 12, ey], [ex, ey + 6]], o.eyes === 'glow' ? '#ffd23a' : '#f4e3a0', { w: 2.2, single: 1 }) + `<ellipse cx="${ex}" cy="${ey}" rx="2.6" ry="6" fill="${S.ink}"/>`;
    if (o.q) t += text(hx + 10, hy - 90, '?', { size: 90, fill: S.accent });
    return g(t, x, y, s, flip);
  };
  P.tigerFace = (x, y, s = 1, o = {}) => {            // front face (thumbnails, close-ups)
    let t = circle(-70, -70, 30, 30, ORG) + circle(70, -70, 30, 30, ORG) + circle(-70, -70, 14, 14, '#fffaf0', { w: 2 }) + circle(70, -70, 14, 14, '#fffaf0', { w: 2 });
    t += circle(0, 0, 110, 96, ORG);
    t += circle(-36, 44, 44, 32, '#fffaf0', { w: S.lw * .8 }) + circle(36, 44, 44, 32, '#fffaf0', { w: S.lw * .8 }) + circle(0, 72, 22, 14, '#fffaf0', { w: S.lw * .6 });
    t += shape([[-16, 24], [16, 24], [0, 42]], '#2b1d14', { w: 2 }) + line([[0, 42], [0, 56], [-16, 64]], { w: 2.6, single: 1 }) + line([[0, 56], [16, 64]], { w: 2.6, single: 1 });
    for (const [a, b2, d] of [[-20, -96, 1], [0, -98, 0], [20, -96, -1], [-100, -20, 1], [100, -20, -1], [-96, 20, 1], [96, 20, -1]]) t += line([[a, b2], [a + d * 18 + (d ? 0 : 0), b2 + 30]], { w: S.lw * 1.6, single: 1 });
    for (const sx of [-40, 40]) t += shape([[sx - 20, -24], [sx, -36], [sx + 20, -24], [sx, -14]], o.glow ? '#ffd23a' : '#f4e3a0', { w: 2.4 }) + `<ellipse cx="${sx}" cy="-25" rx="3.4" ry="9" fill="${S.ink}"/>`;
    return g(t, x, y, s);
  };
  P.lion = (x, y, s = 1, flip) => g(circle(160, -150, 74, 70, '#9a6b44') + P.tiger(0, 0, 1, false, { color: '#d9a85e', stripes: false }), x, y, s, flip);
  P.deer = (x, y, s = 1, flip) => g(shape([[-80, -110], [60, -116], [90, -100], [70, -70], [-70, -70], [-90, -90]], '#b07a3a') + [-60, -40, 40, 60].map(lx => line([[lx, -72], [lx, 0]], { w: S.lw * 1.1 })).join('') + line([[70, -110], [110, -170]], { w: S.lw * 2.4, col: '#b07a3a' }) + circle(120, -180, 24, 18, '#b07a3a') + `<circle cx="128" cy="-184" r="3.2" fill="${S.ink}"/>` + line([[110, -196], [96, -240], [80, -250]], { w: 2.6, single: 1 }) + line([[96, -240], [110, -256]], { w: 2.6, single: 1 }), x, y, s, flip);
  P.bear = (x, y, s = 1, flip) => g(circle(0, -80, 90, 80, '#5a3a22') + circle(80, -150, 46, 42, '#5a3a22') + circle(60, -190, 14, 14, '#5a3a22', { w: 2 }) + circle(104, -188, 14, 14, '#5a3a22', { w: 2 }) + circle(110, -140, 18, 14, '#b08a5e', { w: 2 }) + `<circle cx="92" cy="-160" r="3.4" fill="${S.ink}"/>` + [-50, 50].map(lx => line([[lx, -10], [lx, 6]], { w: S.lw * 3 })).join(''), x, y, s, flip);
  P.mangrove = (x, y, s = 1) => { let m = ''; for (let i = 0; i < 5; i++) { const rx = -60 + i * 30; m += line([[0, -60], [rx, -20], [rx * 1.4, 10]], { w: S.lw * .9, col: '#5a3a22' }); } return g(m + line([[0, -60], [0, -200]], { w: S.lw * 2.2, col: '#5a3a22' }) + P.bush(0, -190, 220, 110, '#4f7a4a'), x, y, s); };
  P.boat = (x, y, s = 1) => g(shape([[-160, 0], [160, 0], [130, 40], [-130, 40]], '#7a4e34') + line([[-120, 0], [-150, -16]], { w: S.lw }) + line([[120, 0], [150, -16]], { w: S.lw }), x, y, s);
  P.mask = (x, y, s = 1) => g(circle(0, 0, 34, 40, '#f4e3c4', { w: 2.6 }) + `<ellipse cx="-12" cy="-8" rx="4" ry="5" fill="${S.ink}"/><ellipse cx="12" cy="-8" rx="4" ry="5" fill="${S.ink}"/>` + line([[-10, 16], [0, 20], [10, 16]], { w: 2.4, single: 1 }) + line([[-34, -4], [-56, -10]], { w: 1.8, single: 1 }) + line([[34, -4], [56, -10]], { w: 1.8, single: 1 }), x, y, s);
  P.helmet = (x, y, s = 1) => g(shape([[-60, 0], [-50, -40], [0, -62], [50, -40], [60, 0], [76, 6], [-76, 6]], '#e0c9a0'), x, y, s);   // pith helmet
  P.rifle = (x, y, s = 1, rot = -20) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${shape([[-120, -6], [60, -6], [60, 4], [-120, 4]], '#3a2a20', { w: 2.4 })}${shape([[60, -8], [130, -4], [140, 20], [70, 12]], '#7a4e34', { w: 2.4 })}</g>`;
  P.shrine = (x, y, s = 1) => g(shape([[-90, 0], [90, 0], [90, -20], [-90, -20]], '#c8a060') + shape([[-60, -20], [60, -20], [60, -130], [-60, -130]], '#efe2c6') + shape([[-90, -130], [0, -200], [90, -130]], '#c4402c') + [-50, -20, 10, 40].map(fx => P.fruit(fx, -10, 9, ['#f4c35e', '#e76f51', '#fffaf0', '#f4c35e'][(fx + 50) / 30])).join(''), x, y, s);
  P.statue = (x, y, s = 1) => g(shape([[-150, 0], [150, 0], [130, -60], [-130, -60]], '#a69580') + P.tiger(0, -60, .8, false, { color: '#c9b79a', stripes: false, eyes: 'closed' }), x, y, s);
  P.zodiac = (x, y, r, hi = 2) => { const names = ['RAT', 'OX', 'TIGER', 'RABBIT', 'DRAGON', 'SNAKE', 'HORSE', 'GOAT', 'MONKEY', 'ROOSTER', 'DOG', 'PIG']; let z = circle(x, y, r, r, '#fffaf0'); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 - 1.571, a2 = a + .2618; z += line([[x + Math.cos(a - .2618) * r * .35, y + Math.sin(a - .2618) * r * .35], [x + Math.cos(a - .2618) * r, y + Math.sin(a - .2618) * r]], { w: 2.2, single: 1 }); z += text(x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7 + 12, names[i], { size: i === hi ? 40 : 28, fill: i === hi ? S.accent : S.ink }); } return z + circle(x, y, r * .35, r * .35, '#f4c35e'); };
  P.dots = (x, y, n, cols, gap, col, r) => { let d = ''; for (let i = 0; i < n; i++) d += `<circle cx="${x + (i % cols) * gap}" cy="${y + Math.floor(i / cols) * gap}" r="${r}" fill="${col}"/>`; return d; };
  P.snare = (x, y, s = 1) => g(line([[0, 0], [0, -120]], { w: S.lw * 1.4, col: '#7a4e34' }) + line(Array.from({ length: 22 }, (_, i) => { const t = i / 21 * 6.6; return [40 + Math.cos(t) * 50, -10 + Math.sin(t) * 20]; }), { w: 2.4, col: '#7a7a7a', single: 1 }) + line([[0, -110], [40, -20]], { w: 2.4, col: '#7a7a7a', single: 1 }), x, y, s);
  P.asiaStrip = (W, H, o = {}) => {                  // Asia sketch (not to scale) + optional tiger-range band
    let a = P.sky(W, H, '#a9c9d3');
    a += shape([[120, 330], [420, 250], [800, 180], [1300, 150], [1760, 210], [1820, 360], [1700, 470], [1560, 520], [1470, 640], [1330, 600], [1250, 700], [1150, 640], [1060, 760], [960, 700], [880, 560], [700, 520], [560, 600], [420, 520], [260, 470], [140, 430]], S.ground);
    a += shape([[1180, 760], [1260, 780], [1300, 860], [1230, 880], [1170, 820]], S.ground, { w: S.lw * .8 });           // peninsula tip
    a += shape([[1260, 900], [1500, 920], [1600, 940], [1500, 960], [1250, 940]], S.ground, { w: S.lw * .8 });           // Java-ish
    a += shape([[1340, 760], [1460, 740], [1520, 800], [1460, 860], [1360, 840]], S.ground, { w: S.lw * .8 });           // Borneo-ish
    if (o.range) a += `<path d="M180 360 C 500 300, 900 280, 1250 300 S 1700 260, 1740 330 L 1560 470 C 1400 560, 1300 640, 1240 760 L 1290 870 L 1560 930 L 1480 950 L 1220 900 C 1100 760, 1000 640, 860 560 C 600 470, 400 470, 200 420 Z" fill="${S.accent}" opacity=".28"/>`;
    a += text(260, 300, 'TURKEY', { size: 38 }) + text(1600, 200, 'RUSSIAN FAR EAST', { size: 38 }) + text(1080, 840, 'MALAYA', { size: 34 }) + text(1640, 990, 'JAVA · BALI', { size: 34 }) + text(1440, 720, 'BORNEO', { size: 34 }) + text(W - 40, H - 30, '(NOT TO SCALE)', { size: 28, anchor: 'end' });
    return a;
  };

  // ---------- frame ----------
  function frame(style, seed, W, H, body) {
    S = STYLES[style]; R = rng(seed);
    const defs = `<defs>
      <filter id="wash" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .14  0 0 0 0 .08  0 0 0 ${S.grain} 0"/></filter></defs>`;
    const inner = body(W, H);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}<rect width="${W}" height="${H}" fill="${S.paper}"/>${inner}${S.grain ? `<rect width="${W}" height="${H}" filter="url(#grain)"/>` : ''}</svg>`;
  }
  G.Ink = { rand: () => R(), STYLES, POSES, frame, person, line, shape, circle, text, g, P, get S() { return S; } };
})(typeof window !== 'undefined' ? window : globalThis);
