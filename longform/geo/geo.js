// longform/geo/geo.js : real-map helpers on top of ink.js (needs world.js). All distances = great-circle km.
(function (G) {
  const r = Math.PI / 180, R = 6371;
  const hav = (a, b) => { const dl = (b[1] - a[1]) * r, dn = (b[0] - a[0]) * r, h = Math.sin(dl / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dn / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  // azimuthal equidistant: true distances from the centre -> fair size comparisons. kpp = km per pixel
  const aeqd = (lon0, lat0, kpp, cx, cy) => ([lon, lat]) => { const p = lat * r, p0 = lat0 * r, dl = (lon - lon0) * r;
    const c = Math.acos(Math.min(1, Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(dl))), k = c ? c / Math.sin(c) : 1;
    return [cx + R * k * Math.cos(p) * Math.sin(dl) / kpp, cy - R * k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(dl)) / kpp]; };
  const merc = (lon0, lat0, ppd, cx, cy) => { const y0 = Math.log(Math.tan(Math.PI / 4 + lat0 * r / 2)); return ([lon, lat]) => [cx + (lon - lon0) * ppd, cy - (Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * r / 2)) - y0) / r * ppd]; };
  const filt = (name, f) => (G.GEO[name] || []).filter(ring => !f || ring.some(([x, y]) => f(x, y)));
  const usa48 = (x, y) => x > -130 && x < -60 && y > 23 && y < 50;
  function country(name, pr, fill, o = {}) {
    const S = G.Ink.S, rings = filt(name, o.filter);
    let d = ''; for (const ring0 of rings) { let ring = ring0; if (o.lon0 !== undefined) { let prev = null; ring = ring0.map(([x, y]) => { let X = ((x - o.lon0 + 540) % 360) - 180 + o.lon0; if (prev !== null) { while (X - prev > 180) X -= 360; while (prev - X > 180) X += 360; } prev = X; return [X, y]; }); } const pts = ring.map(pr); if (o.minPx && Math.max(...pts.map(p => p[0])) - Math.min(...pts.map(p => p[0])) < o.minPx) continue; d += 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z'; }
    return `<path d="${d}" fill="${fill}" fill-opacity="${o.fo ?? 1}" stroke="${o.col || S.ink}" stroke-width="${o.w ?? S.lw * .8}" stroke-linejoin="round" ${o.dash ? `stroke-dasharray="${o.dash}"` : ''}/>`;
  }
  function extentWE(name, f) { let W = null, E = null; for (const ring of filt(name, f)) for (const p of ring) { if (f && !f(p[0], p[1])) continue; if (!W || p[0] < W[0]) W = p; if (!E || p[0] > E[0]) E = p; } return { W, E, km: hav(W, E) }; }
  function center(name, f) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const ring of filt(name, f)) for (const [x, y] of ring) { if (f && !f(x, y)) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [(x0 + x1) / 2, (y0 + y1) / 2]; }
  G.Geo = { hav, aeqd, merc, country, extentWE, center, usa48, names: () => Object.keys(G.GEO) };
})(window);
