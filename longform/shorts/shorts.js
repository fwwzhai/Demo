// Shorts (1080x1920): top hook band + a 1080x1080 crop of a 16:9 scene (reused from episodes) + big caption.
// A(i)/B(i) = scene i of EP1/EP2. cx = horizontal centre of the crop in 1920-wide scene coordinates.
(function (G) {
  const I = G.Ink, P = I.P, text = I.text, line = I.line, shape = I.shape;
  const A = i => G.EP1.ROWS[i].sc, B = i => G.EP2.ROWS[i].sc;
  const W = 1080, H = 1920, TOP = 470, SH = 1080;
  const wrap = (t, n) => { const out = []; let cur = ''; for (const w of t.split(' ')) { if ((cur + ' ' + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur += ' ' + w; } if (cur.trim()) out.push(cur.trim()); return out; };
  // custom 16:9 scenes (centred on x=960 so the crop shows them)
  const cream = () => P.sky(1920, 1080, '#efe0c4');
  const wall = () => `<rect width="1920" height="1080" fill="#8a7a66"/>`;
  const C = {
    years: () => wall() + P.painting(960, 420, 1.1) + text(960, 760, '51,200+', { size: 190, fill: '#f4c35e', stroke: '#2b1d14', sw: 10 }) + text(960, 880, 'YEARS OLD', { size: 90, fill: '#fffaf0', stroke: '#2b1d14', sw: 8 }),
    lascaux: () => cream() + P.bars(560, 900, [{ label: 'SULAWESI', val: 51.2, top: '51,200+', col: '#c8642a' }, { label: 'LASCAUX', val: 17, top: '~17,000', col: '#9a9a9a' }], { bw: 260, gap: 260, h: 640 }) + text(960, 140, 'YEARS AGO', { size: 64 }),
    dots3000: () => cream() + text(960, 140, '1950s: ~3,000', { size: 80, fill: '#c8642a' }) + P.dots(500, 220, 3000, 60, 15.5, '#e98a2c', 5.6),
    dots150: () => cream() + text(960, 140, 'TODAY: FEWER THAN 150', { size: 74, fill: '#c4402c' }) + P.dots(700, 330, 150, 15, 36, '#c4402c', 13),
  };
  const SHORTS = [
    { id: 'short1-boba', hook: ['YOUR BOBA IS', 'FROM THE AMAZON?!'], rows: [
      ["Your bubble tea pearls came from the Amazon rainforest.", A(22), 1080],
      ["Tapioca pearls are made from cassava. Here in Malaysia, we call it ubi kayu.", A(20), 1000],
      ["Cassava was first domesticated in South America, in the southern Amazon.", A(3), 420],
      ["But raw, many varieties are poisonous. They can release cyanide unless they're properly processed.", A(20), 1200],
      ["People there were already growing it around ten thousand years ago, and worked out how to make it safe.", A(18), 960],
      ["Centuries later, traders carried it across the oceans to Africa and Asia.", A(3), 1000],
      ["So every time you sip boba... say thank you to the Amazon.", A(22), 860],
    ] },
    { id: 'short2-oldest-story', hook: ["THE WORLD'S OLDEST", 'STORY IS IN ASIA'], rows: [
      ["The oldest known picture that tells a story isn't in Europe.", A(53), 960],
      ["It's in a cave on Sulawesi, in Indonesia.", A(54), 900],
      ["In 2024, scientists dated it to at least fifty-one thousand two hundred years ago.", C.years, 960],
      ["It shows human-like figures interacting with a wild pig.", A(53), 1120],
      ["That's more than thirty thousand years older than the famous Lascaux cave paintings in France.", C.lascaux, 960],
      ["So one of the first storytellers we know of lived right here in Southeast Asia... drawing pigs.", A(54), 820],
      ["Honestly? Relatable.", A(54), 1220],
    ] },
    { id: 'short3-malayan-tiger', hook: ['UNDER 150', 'TIGERS LEFT?!'], rows: [
      ["In the 1950s, Malaysia had around three thousand wild tigers.", C.dots3000, 960],
      ["Today, the national tiger survey estimates fewer than one hundred and fifty.", C.dots150, 960],
      ["The tiger is our national animal. It's on the coat of arms, and the football team is called Harimau Malaya.", B(43), 960],
      ["The biggest threats? Snares, poaching, and forests being cleared.", B(44), 960],
      ["Bali and Java have already lost their tigers completely.", B(41), 1340],
      ["For thousands of years, people feared tigers. Now, tigers have every reason to fear us.", B(45), 760],
    ] },
  ];
  function body(sh, r) {
    const [vo, sc, cx] = r;
    return (W_, H_) => {
      let s = `<rect width="${W}" height="${H}" fill="#f8f3e6"/>`;
      s += `<svg x="0" y="${TOP}" width="${W}" height="${SH}" viewBox="${cx - 540} 0 1080 1080" preserveAspectRatio="xMidYMid slice">${sc(1920, 1080)}</svg>`;
      s += shape([[0, TOP], [W, TOP]], null, { w: 5 }) + shape([[0, TOP + SH], [W, TOP + SH]], null, { w: 5 });
      s += text(W / 2, 220, sh.hook[0], { size: 92, fill: '#fffdf8', stroke: '#2b1d14', sw: 14, font: 'Luckiest Guy', ls: 2 }) + text(W / 2, 350, sh.hook[1], { size: 104, fill: '#f4c35e', stroke: '#2b1d14', sw: 14, font: 'Luckiest Guy', ls: 2 });
      const L = wrap(vo, 24); s += `<rect x="40" y="${TOP + SH - 100 - (L.length - 1) * 74}" width="1000" height="${(L.length - 1) * 74 + 96}" rx="22" fill="#2b1d14" opacity=".82"/>`; L.forEach((t, i) => { s += text(W / 2, TOP + SH - 40 - (L.length - 1 - i) * 74, t, { size: 64, fill: '#fffaf0' }); });
      const band = sh.band || ['CURIOUS ANYWAY', 'full video on our channel']; s += text(W / 2, 1660, band[0], { size: 52, font: 'Fredoka', fill: '#7a4e34', ls: 6 }) + text(W / 2, 1730, band[1], { size: 40, fill: '#c8642a' });
      return s;
    };
  }
  G.shortBody = body;
  G.SHORTS = SHORTS.map(sh => ({ ...sh, rows: sh.rows.map(r => ({ vo: r[0], sc: body(sh, r) })) }));
  if (G.GEO_SHORTS) G.GEO_SHORTS.forEach(sh => G.SHORTS.push({ ...sh, rows: sh.rows.map(r => ({ vo: r[0], sc: body(sh, r) })) }));
  G.SHORTS_WH = [W, H];
})(typeof window !== 'undefined' ? window : globalThis);
