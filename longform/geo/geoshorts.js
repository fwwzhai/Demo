// "Curious Maps" geo Shorts. Scenes are drawn in 1920x1080 coords inside the centre crop (x 420..1500).
// Every number on screen is computed from Natural Earth 1:50m coordinates (Geo.extentWE -> great-circle km).
(function (G) {
  const I = G.Ink, P = I.P, text = I.text, Geo = G.Geo; if (!Geo || !G.GEO) { G.GEO_SHORTS = []; return; }
  const OCEAN = '#a9c9d3', LAND = '#e6d3a8', IDN = '#e98a2c', USA = '#7fa9b8';
  const sea = () => `<rect width="1920" height="1080" fill="${OCEAN}"/>`;
  const lab = (t, x, y, sz = 54, fill = '#fffaf0') => text(x, y, t, { size: sz, fill, stroke: '#2b1d14', sw: 9 });
  const kmLine = (a, b, label, col = '#c4402c') => P.arrow(a[0], a[1], b[0], b[1], col) + P.arrow(b[0], b[1], a[0], a[1], col) + lab(label, (a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 30, 64, '#fffaf0');
  const idE = Geo.extentWE('Indonesia'), usE = Geo.extentWE('United States of America', Geo.usa48);
  const round100 = k => (Math.round(k / 100) * 100).toLocaleString('en-US');
  const KPP = 5.8, IC = [118, -2.6], UC = [-96, 38.5];
  const idP = () => Geo.aeqd(IC[0], IC[1], KPP, 960, 400), usP = () => Geo.aeqd(UC[0], UC[1], KPP, 960, 400);
  const SEA_NB = ['Malaysia', 'Papua New Guinea', 'Australia', 'Philippines', 'Brunei', 'East Timor', 'Singapore', 'Thailand', 'Vietnam', 'Cambodia'];
  const sc = {
    mercWorld: () => { const pr = Geo.merc(195, 20, 5.2, 960, 400);
      let s = sea(); for (const n of Geo.names()) if (n !== 'Antarctica') s += Geo.country(n, pr, n === 'Indonesia' ? IDN : n === 'United States of America' ? USA : LAND, { w: 1.4, minPx: 2, lon0: 195 });
      return s + lab('MOST MAPS (MERCATOR)', 960, 140, 56); },
    idn: () => { const pr = idP(); let s = sea(); for (const n of SEA_NB) s += Geo.country(n, pr, LAND, { w: 1.6 }); s += Geo.country('Indonesia', pr, IDN, { w: 1.8 });
      return s + kmLine(pr(idE.W), pr(idE.E), '≈ ' + round100(idE.km) + ' KM') + lab('INDONESIA', 960, 720, 60); },
    usa: () => { const pr = usP(); let s = sea() + Geo.country('Canada', pr, LAND, { w: 1.6 }) + Geo.country('Mexico', pr, LAND, { w: 1.6 }) + Geo.country('United States of America', pr, USA, { w: 1.8, filter: Geo.usa48 });
      return s + kmLine(pr(usE.W), pr(usE.E), '≈ ' + round100(usE.km) + ' KM') + lab('MAINLAND USA', 960, 720, 60); },
    overlay: () => { const ip = idP(), up = usP(); let s = sea() + Geo.country('Indonesia', ip, IDN, { w: 1.8 }) + Geo.country('United States of America', up, USA, { w: 3, fo: .55, filter: Geo.usa48, dash: '10 6' });
      return s + lab('SAME SCALE', 960, 140, 64) + lab('INDONESIA ≈ ' + round100(idE.km) + ' KM', 960, 600, 50, '#f4c35e') + lab('USA ≈ ' + round100(usE.km) + ' KM', 960, 660, 50, '#cfe6f2'); },
    mercator: () => { let s = sea(); const y = l => 480 - Math.log(Math.tan(Math.PI / 4 + l * Math.PI / 360)) * 180 / Math.PI * 5;
      for (let l = -60; l <= 60; l += 10) s += `<line x1="420" x2="1500" y1="${y(l)}" y2="${y(l)}" stroke="#ffffff" stroke-width="${l ? 2 : 5}" opacity=".8"/>`;
      for (let x = 450; x <= 1500; x += 90) s += `<line x1="${x}" x2="${x}" y1="0" y2="1080" stroke="#ffffff" stroke-width="2" opacity=".6"/>`;
      return s + lab('EQUATOR: TRUE SIZE', 960, y(0) - 20, 52, '#f4c35e') + lab('40°N: STRETCHED ~1.3×', 960, y(40) - 20, 52, '#cfe6f2') + lab('60°N: STRETCHED 2×', 960, y(60) - 20, 52); },
    finale: () => { const pr = Geo.aeqd(IC[0], IC[1], 7, 1080, 360); let s = sea(); for (const n of SEA_NB) s += Geo.country(n, pr, LAND, { w: 1.4 }); s += Geo.country('Indonesia', pr, IDN, { w: 1.6 });
      return s + I.person({ x: 600, y: 900, s: 1.4, pose: 'think', face: { eyes: 'wide', mouth: 'smile', brows: 'up', look: 10 }, cloth: '#c8642a', pack: true }); },
  };
  G.GEO_SHORTS = [
    { id: 'geo001-indonesia-wide', hook: ['INDONESIA IS WIDER', 'THAN THE USA?!'], rows: [
      ["On most world maps, Indonesia looks kind of small. Especially next to the United States.", sc.mercWorld, 960],
      ["But measure it tip to tip, from Sumatra in the west to the Papua border in the east: about five thousand three hundred kilometres.", sc.idn, 960],
      ["Now the mainland United States, coast to coast: about four thousand three hundred.", sc.usa, 960],
      ["Put them on top of each other at the same scale, and Indonesia is roughly a thousand kilometres wider.", sc.overlay, 960],
      ["So why does it look smaller? Most world maps use the Mercator projection.", sc.mercWorld, 960],
      ["It stretches places far from the equator, like the US. Indonesia sits right on the equator, so it stays close to its true size.", sc.mercator, 960],
      ["Indonesia: thousands of islands, and much bigger than your map makes it look.", sc.finale, 960],
    ] },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
