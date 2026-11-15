// EP006 Duit Minyak: EP004-style cartoon scenes + captions + SFX -> ep006-duit-minyak.mp4 (58 s, 24 fps, 1080x1920).
// node render.js            (dependency-free: tools/raster2d.js + ffmpeg)
// node render.js stills     (writes art/sN.ppm previews only)
const fs = require('fs'), { spawn } = require('child_process');
const { Img, Ctx, FONT, INK, ellipse: E, rrect: R, place: P, mask, rasterize, paint, blit, Mix, rng } = require('../../tools/raster2d.js');
const HERE = __dirname, W = 1080, H = 1920, FPS = 24, DUR = 58;
const SKIN = '#f2c79c', SKIN_D = '#d9a274', HAIR = '#1e1a2b', OLIVE = '#7d8a4a', OLIVE_D = '#5f6b36', PANTS = '#263b55';
const CREAM = '#f4e9d8', CREAM_D = '#e0cfb4', GREEN = '#367c68', GREEN_D = '#28604f', YEL = '#f5b544', YEL_D = '#d99a2b', BLUE = '#263b55', BLUE_D = '#1a2a3e';
const RED = '#e76f51', RED_D = '#b3342a', CARD = '#cfe6f2', SWEAT = '#8fd3f0', KSKIN = '#c98f5f', KSKIN_D = '#a8703f', TEE = '#bfe3f2', NOTE = '#9fd18b', NOTE_D = '#6fae5c';

// ---------- set pieces
const room = (c, wall = CREAM, wall_d = CREAM_D, floor = GREEN, floor_d = GREEN_D, fy = 1500) => {
  c.fill(R(-40, -40, W + 40, fy + 10, 0), wall); c.fill(R(-40, fy * .82, W + 40, fy, 0), wall_d, .5);
  c.shape(R(-40, fy, W + 40, H + 40, 0), floor, { shade: floor_d, off: [0, 30] }); };
const sweat = (c, x, y, s = 1) => c.shape(P([[0, -40], [22, 0], [18, 22], [0, 32], [-18, 22], [-22, 0]], x, y, s), SWEAT, { w: 5 });
function body(c, x, y, s, shirt, shirtD, legs) {
  const u = p => P(p, x, y, s);
  if (legs) for (const dx of [-55, 55]) { c.shape(u(R(dx - 38, 300, dx + 38, 470, 16)), PANTS, { w: 6 }); c.shape(u(E(dx + Math.sign(dx) * 12, 480, 52, 24)), '#3a2e2a', { w: 6 }); }
  c.shape(u(R(-120, 0, 120, 330, 60)), shirt, { shade: shirtD });
}
function arms(c, x, y, s, hands, col, glove) {
  for (const hp of hands || [[x - 200 * s, y + 300 * s], [x + 200 * s, y + 300 * s]]) { const sx = hp[0] < x ? -1 : 1;
    c.arm([x + sx * 105 * s, y + 70 * s], hp, { bend: .2 * sx, w: 30 * s, hand: 34 * s, col, glove }); }
}
function amir(c, x, y, s = 1, mood = 'smile', hands = null, legs = true) {     // (x,y) = neck
  const u = p => P(p, x, y, s);
  body(c, x, y, s, OLIVE, OLIVE_D, legs); c.shape(u([[-40, 0], [0, 50], [40, 0]]), CREAM, { w: 5 });
  arms(c, x, y, s, hands, OLIVE, SKIN);
  c.shape(u(E(0, -170, 175, 165)), SKIN, { shade: SKIN_D });
  const sp = [[-180, -170]]; for (let i = 0; i < 11; i++) sp.push([-180 + 36 * i, -300 - (i % 2 ? 60 : 0) + (i === 0 || i === 10 ? 25 : 0)]);
  sp.push([180, -170], [150, -230], [0, -255], [-150, -230]); c.shape(u(sp), HAIR, { w: 6 });
  c.face(x, y - 140 * s, 175 * s, mood);
  for (const gx of [-58, 58]) c.outline(u(E(gx, -160, 52, 50)), 7 * s); c.line(u([[-8, -165], [8, -165]]), 6 * s);
}
function kavi(c, x, y, s = 1, mood = 'happy', hands = null, legs = false) {
  const u = p => P(p, x, y, s);
  body(c, x, y, s, YEL, YEL_D, legs); c.shape(u(R(-45, 10, 45, 330, 20)), TEE, { w: 5 });
  arms(c, x, y, s, hands, YEL, KSKIN);
  c.shape(u(E(0, -170, 175, 165)), KSKIN, { shade: KSKIN_D });
  for (const [cx, cy, r] of [[-150, -230, 60], [-90, -290, 62], [-20, -315, 64], [55, -300, 62], [125, -255, 60], [165, -190, 46], [-170, -175, 44]]) c.shape(u(E(cx, cy, r, r * .9)), HAIR, { w: 5 });
  c.face(x, y - 140 * s, 175 * s, mood, false);
}
function car(c, glass = '#bfe0d6') {               // front view; RHD so driver sits on the viewer's left
  c.fill(R(-40, -40, W + 40, H + 40, 0), '#9cc9df'); c.fill(R(-40, 1520, W + 40, H + 40, 0), '#6f6f7c');
  c.shape(R(40, 400, W - 40, 1660, 120), RED, { shade: RED_D, off: [0, 24] });
  c.shape(R(110, 520, W - 110, 1180, 60), glass);
}
function dash(c, gauge = true) {
  c.shape(R(70, 1150, W - 70, 1430, 40), '#3a3a46', { shade: '#24242c', off: [0, 16] });
  c.outline(E(300, 1180, 130, 130), 18); c.line([[300, 1180], [300, 1305]], 14);
  if (gauge) { c.shape(E(780, 1300, 72, 72), CREAM, { w: 6 }); c.letter('E', 735, 1318, 40, { fill: RED, depth: null, w: 4 });
    c.letter('F', 825, 1318, 40, { fill: GREEN, depth: null, w: 4 }); c.line([[780, 1305], [728, 1262]], 8); }
}
const phone = (c, x0, y0, x1, y1) => c.shape(R(x0, y0, x1, y1, 16), '#2b2b33', { w: 6 });

// ---------- scenes
const S = [
  c => { car(c); amir(c, 300, 870, .95, 'smile', [[200, 1120], [400, 1120]], false);          // 1 hook: daily freeloader
    kavi(c, 770, 870, .95, 'happy', [[650, 1130], [900, 1100]]); dash(c); sweat(c, 160, 600, .8); sweat(c, 440, 620, .8); },
  c => { car(c, '#f7d9c4'); amir(c, 300, 870, .95, 'wow', [[200, 1120], [430, 1000]], false);   // 2 the subtle hint
    kavi(c, 770, 870, .95, 'sleepy', [[650, 1130], [880, 1130]]); dash(c); sweat(c, 150, 640, 1); },
  c => { car(c, '#d6d0e8'); amir(c, 300, 870, .95, 'smile', [[200, 1120], [400, 1120]], false); // 3 #1 taxi meter
    kavi(c, 770, 870, .95, 'happy', [[650, 1130], [610, 1060]]); dash(c, false);
    c.shape(R(540, 1060, 980, 1270, 24), '#111111'); c.letter('RM 87.40', 760, 1200, 76, { fill: '#ff5a3c', depth: null, w: 0 });
    c.shape(R(440, 300, 640, 410, 14), YEL); c.letter('TEKSI', 540, 375, 50, { fill: RED, depth: null, w: 4 }); c.sparkle(990, 1020, 34); },
  c => { room(c, '#bfe0d6', '#9ccbbd', BLUE, BLUE_D);                                            // 4 #2 DuitNow QR on face
    amir(c, 360, 900, 1, 'smile', [[160, 1150], [560, 1150]]);
    c.shape(R(195, 520, 525, 845, 16), '#ffffff'); const r = rng(6);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const corner = (i < 2 || i > 4) && (j < 2 || j > 4) && !(i > 4 && j > 4);
      if (corner || r() < .5) c.fill(R(222 + 40 * i, 545 + 40 * j, 258 + 40 * i, 581 + 40 * j, 3), '#111111'); }
    kavi(c, 820, 1000, .8, 'happy', [[700, 760], [960, 1200]]); phone(c, 640, 640, 740, 820); c.sparkle(700, 560, 30); },
  c => { room(c, '#f7d9c4', '#e9c3a8', GREEN, GREEN_D, 1450);                                     // 5 #3 present to Kavi's parents
    c.fill(R(-40, -40, W + 40, 300, 0), '#9cc9df'); c.shape([[-60, 360], [540, 90], [1140, 360]], RED, { shade: RED_D, off: [0, 14] });
    c.shape(R(590, 560, 1010, 660, 12), CREAM, { w: 6 }); c.letter('RUMAH KAVI', 800, 630, 48, { fill: BLUE, depth: null, w: 0 });
    c.shape(R(650, 720, 950, 1450, 20), '#8a5a3c', { shade: '#6b4229', off: [10, 0] }); c.shape(R(700, 780, 900, 940, 10), '#9cc9df'); c.fill(E(905, 1100, 16, 16), YEL);
    for (const [a, b] of [[[140, 760], [100, 1450]], [[380, 760], [420, 1450]]]) c.line([a, b], 12, INK, false);
    c.shape(R(50, 440, 470, 770, 16), '#ffffff', { w: 8 }); c.letter('DUIT MINYAK', 260, 505, 46, { fill: RED, depth: null, w: 0 });
    c.shape(E(160, 640, 78, 78), YEL, { w: 6 }); c.shape([[160, 640], [160, 562], [232, 610]], RED, { w: 5 });
    for (const [k, h] of [[0, 50], [1, 90], [2, 150]]) c.shape(R(280 + 55 * k, 720 - h, 320 + 55 * k, 720, 4), k === 2 ? RED : BLUE, { w: 5 });
    amir(c, 390, 1090, .7, 'smile', [[250, 760], [560, 1300]], true); sweat(c, 520, 860, .7); c.sparkle(600, 760, 26); },
  c => { room(c, YEL, '#e9a33a', '#6f6f7c', '#55555f', 1500);                                     // 6 #4 highway billboard
    for (const px of [300, 780]) c.shape(R(px - 20, 900, px + 20, 1520, 6), '#3a3a46', { w: 6 });
    c.shape(R(70, 380, 1010, 960, 20), '#ffffff', { shade: '#dcdbe3', off: [10, 10], w: 9 });
    c.letter('KAVI.', 540, 520, 120, { fill: RED, depth: INK, w: 6 }); c.letter('DUIT MINYAK', 540, 690, 96, { fill: BLUE, depth: null, w: 0 });
    c.letter('RM 87.40', 540, 890, 130, { fill: RED, depth: INK, w: 6 });
    kavi(c, 760, 1260, .6, 'happy', [[660, 1080], [900, 1350]], true); phone(c, 615, 1005, 690, 1110); c.sparkle(940, 1060, 34); c.sparkle(560, 1120, 24); },
  c => { car(c); amir(c, 300, 870, .95, 'wow', [[200, 1120], [440, 990]], false);                 // 7 twist: RM50, wants change
    kavi(c, 770, 870, .95, 'happy', [[570, 950], [900, 1100]]); dash(c);
    c.shape(P(R(-140, -70, 140, 70, 12), 520, 930, .8, -12), NOTE, { shade: NOTE_D, off: [6, 8], w: 6 });
    c.letter('RM50', 520, 948, 46, { fill: YEL, depth: null, w: 5 }); c.sparkle(560, 790, 30); c.sparkle(400, 1050, 22); },
  c => { room(c, CREAM, CREAM_D, '#8c8c99', '#6f6f7c', 1300);                                    // 8 #5 sell house + car, sleep at office
    c.shape(R(60, 660, 420, 880, 14), '#ffffff', { w: 7 }); c.letter('DIJUAL', 240, 770, 72, { fill: RED, depth: INK, w: 5 }); c.letter('RUMAH + KERETA', 240, 840, 34, { fill: BLUE, depth: null, w: 0 });
    for (const lx of [600, 980]) c.line([[lx, 950], [lx, 1300]], 12, INK, false);
    c.shape(R(560, 900, 1020, 960, 10), '#b07a4f', { w: 7 }); c.shape(R(780, 860, 820, 905, 4), '#2b2b33', { w: 5 });
    c.shape(R(690, 670, 910, 870, 12), '#2b2b33', { w: 6 }); c.fill(R(710, 690, 890, 850, 6), '#9cc9df');
    amir(c, 290, 1360, .8, 'flat', [[180, 1500], [400, 1500]], false); c.shape(R(70, 1450, 510, 1840, 90), BLUE, { shade: BLUE_D });
    kavi(c, 790, 1360, .8, 'happy', [[680, 1500], [960, 1130]]); c.shape(R(570, 1450, 1010, 1840, 90), RED, { shade: RED_D });
    c.shape(R(600, 1380, 760, 1470, 30), '#ffffff', { w: 6 }); c.sparkle(990, 1060, 26); },
];

// ---------- captions (start, end, text, style, y) styles: hook | tag | cap | bub | end
const CUTS = [0, 5, 11.5, 19, 26.5, 34, 42, 49.5, 58];
const CAPS = [
  [0.2, 5, 'POV: Kawan selalu\ntumpang.', 'hook', 230], [2.4, 5, 'Duit minyak? Tak pernah.', 'cap', 1770],
  [5.2, 11.5, 'Hint halus dah cuba:', 'cap', 170], [6.2, 11.5, 'Amir: "Mahal gila minyak\nsekarang kan..."', 'cap', 320], [8.8, 11.5, 'Kavi: "Haah. Kesian kau."', 'bub', 1770],
  [11.7, 19, 'SOLUSI #1', 'tag', 150], [12.3, 19, 'Pasang meter teksi.', 'cap', 1700], [15.6, 19, 'Kavi: "Wah, ada jam!"', 'cap', 1820],
  [19.2, 26.5, 'SOLUSI #2', 'tag', 150], [19.8, 26.5, 'QR DuitNow.\nTerus kat muka.', 'cap', 300], [22.6, 26.5, 'Kavi scan...', 'cap', 1700], [24.4, 26.5, '...untuk selfie.', 'cap', 1820],
  [26.7, 34, 'SOLUSI #3', 'tag', 150], [27.3, 34, 'Pergi rumah dia.\nPresent kat mak ayah dia.', 'cap', 300], [29.8, 34, 'Mak: "Oh, kau la driver dia?"', 'cap', 1600], [31.6, 34, 'Ayah: "Esok hantar pakcik\nklinik eh."', 'bub', 1790],
  [34.2, 42, 'SOLUSI #4 (FINAL)', 'tag', 150], [34.8, 42, 'Billboard tepi highway.', 'cap', 280], [38.2, 42, 'Kavi: "WEH AKU FAMOUS!"', 'bub', 1810],
  [42.3, 49.5, '...eh jap.', 'cap', 260], [43.4, 49.5, 'Kavi hulur RM50?!', 'hook', 400], [45.4, 49.5, '"Bagi baki RM45 eh.\nNak top up Touch \'n Go."', 'cap', 1710], [47.9, 49.5, 'Untung: RM5.', 'hook', 1850],
  [49.7, 58, 'SOLUSI #5', 'tag', 150], [50.2, 58, 'Jual rumah.\nJual kereta.\nTidur ofis.', 'hook', 420], [52.4, 55.6, 'Kavi: "Bro, aku tumpang\ntidur sekali."', 'cap', 1740],
  [55.6, 58, 'SOLUSI TAK PERLU', 'end', 760], [56.2, 58, 'masalah kecik. solusi besar.\nfollow utk lagi.', 'cap', 1000],
];
const SHAKE = [[0.2, 0.8], [8.8, 9.3], [38.2, 38.8], [43.4, 44.1], [47.9, 48.5]];

function card(text, style) {
  const size = { hook: 84, tag: 62, cap: 54, bub: 66, end: 92 }[style], lines = text.split('\n'), lh = size * 1.22;
  const tw = Math.max(...lines.map(l => FONT.width(l, size))), px = 38, py = 30, cw = Math.ceil(tw + 2 * px + 12), ch = Math.ceil(lines.length * lh + 2 * py + 12);
  const [bg, fg] = { hook: [CREAM, INK], tag: [RED, CREAM], cap: ['#ffffff', INK], bub: ['#ffffff', RED], end: [YEL, INK] }[style];
  const im = new Img(cw, ch), m = (pts) => rasterize([pts], mask(im, [pts], 0));
  paint(im, m(R(10, 10, cw - 1, ch - 1, 28)), INK); paint(im, m(R(0, 0, cw - 11, ch - 11, 28)), INK); paint(im, m(R(7, 7, cw - 18, ch - 18, 22)), bg);
  lines.forEach((l, i) => { const cs = FONT.contours(l, (cw - 11 - FONT.width(l, size)) / 2, py + i * lh + size * .86, size); paint(im, rasterize(cs, mask(im, cs, 0)), fg); });
  return im;
}

function audio(path) {
  const m = new Mix(DUR);
  m.add('kampung_loop_20s', 0, .4, { loop: true });
  for (const t of CUTS.slice(1, -1)) m.add('whoosh', t - .15, .5);
  for (const [a, , , st] of CAPS) if (st === 'tag') m.add('slide_up', a, .45); else if (st === 'hook' || st === 'cap') m.add('pop', a, .35);
  m.add('record_scratch', .2, .9); m.add('blip_kavi', .6, .6, { dur: 1.2 });
  m.add('blip_amir', 6.3, .7, { dur: 1.8 }); m.add('blip_kavi', 8.8, .8, { dur: 1.1 }); m.add('crickets', 9.9, .5, { dur: 1.5 });
  m.add('cha_ching', 12.4, .6); m.add('blip_kavi', 15.6, .8, { dur: 1 }); m.add('sad_trombone', 16.9, .45);
  m.add('ding', 22.6, .5); m.add('click', 24.4, .9); m.add('rimshot', 25.0, .8);
  m.add('ding', 27.4, .6); m.add('blip_makcik', 29.8, .8, { dur: 1.4 }); m.add('blip_din', 31.6, .8, { dur: 1.6 }); m.add('sad_trombone', 33.0, .45);
  m.add('boom', 34.8, .8); m.add('blip_kavi', 38.2, 1, { dur: 1.3 }); m.add('click', 39.6, .9); m.add('crickets', 40.0, .6, { dur: 1.8 });
  m.add('record_scratch', 42.3, .9); m.add('cha_ching', 43.4, .7); m.add('blip_kavi', 45.4, .8, { dur: 1.6 }); m.add('boom', 47.9, .6); m.add('sad_trombone', 48.2, .7);
  m.add('whoosh', 50.2, .8); m.add('glitch', 50.9, .5); m.add('blip_kavi', 52.4, .8, { dur: 1.3 }); m.add('rimshot', 54.4, .8);
  m.add('cha_ching', 55.6, .7);
  m.write(path);
}

const pop = x => (x = Math.min(Math.max(x, 0), 1), x < 1 ? 1 + .18 * Math.sin(Math.PI * x) * (1 - x) : 1);
async function main() {
  fs.mkdirSync(`${HERE}/art`, { recursive: true });
  console.time('draw');
  const ART = S.map((f, i) => [0, 1, 2].map(b => { const c = new Ctx(W, H, 60 + i, b); f(c); return c.img; }));
  console.timeEnd('draw');
  ART.forEach((a, i) => { const im = a[0], ppm = Buffer.alloc(W * H * 3); for (let k = 0; k < W * H; k++) { ppm[k * 3] = im.d[k * 4]; ppm[k * 3 + 1] = im.d[k * 4 + 1]; ppm[k * 3 + 2] = im.d[k * 4 + 2]; }
    fs.writeFileSync(`${HERE}/art/s${i + 1}.ppm`, Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), ppm])); });
  if (process.argv[2] === 'stills') return;
  const CARDS = CAPS.map(([, , t, s]) => card(t, s));
  const wavp = `${HERE}/soundtrack.wav`; audio(wavp);
  const out = `${HERE}/ep006-duit-minyak.mp4`;
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-i', wavp,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const r = rng(3), fr = { w: W, h: H, d: Buffer.alloc(W * H * 3) };
  for (let n = 0; n < DUR * FPS; n++) {
    const t = n / FPS; let i = 0; while (i < 7 && CUTS[i + 1] <= t) i++; const lt = t - CUTS[i], sl = CUTS[i + 1] - CUTS[i];
    const z = 1 + .06 * lt / sl + .08 * Math.max(0, 1 - lt / .25);
    let dx = 0, dy = 0; if (SHAKE.some(([a, b]) => a <= t && t < b)) { dx = (r() - .5) * 36; dy = (r() - .5) * 36; }
    blit(fr, ART[i][Math.floor(t * 8) % 3], W / 2 + dx, H / 2 + dy, z);
    CAPS.forEach(([a, b, , st, y], k) => { if (t < a || t >= b) return;
      const s = t - a < .12 ? .15 + .85 * (t - a) / .12 : pop((t - a) / .3), rot = ({ tag: -4, bub: 5, end: -3 }[st] || 0) * Math.PI / 180;
      blit(fr, CARDS[k], W / 2, y, s, rot); });
    if (lt < .06 && i) for (let k = 0; k < fr.d.length; k++) fr.d[k] = fr.d[k] * .4 + 153;
    if (!ff.stdin.write(Buffer.from(fr.d))) await new Promise(res => ff.stdin.once('drain', res));
    if (n % 240 === 0) console.log('frame', n);
  }
  ff.stdin.end(); await new Promise(res => ff.on('close', res)); console.log(out);
}
main();
