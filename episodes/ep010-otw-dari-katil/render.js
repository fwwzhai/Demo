// EP010 Otw Dari Katil: Solusi Tak Perlu, raster2d pipeline (rig from EP009) -> ep010-otw-dari-katil.mp4 (47.5 s, 24 fps, 1080x1920).
// node render.js  |  node render.js stills  (art/sN.ppm previews)
const fs = require('fs'), { spawn } = require('child_process');
const { Img, Ctx, FONT, INK, ellipse: E, rrect: R, place: P, mask, rasterize, paint, blit, Mix, rng } = require('../../tools/raster2d.js');
const HERE = __dirname, W = 1080, H = 1920, FPS = 24, DUR = 47.5;
const SKIN = '#f2c79c', SKIN_D = '#d9a274', HAIR = '#1e1a2b', OLIVE = '#7d8a4a', OLIVE_D = '#5f6b36', PANTS = '#263b55';
const CREAM = '#f4e9d8', CREAM_D = '#e0cfb4', GREEN = '#367c68', GREEN_D = '#28604f', YEL = '#f5b544', YEL_D = '#d99a2b', BLUE = '#263b55', BLUE_D = '#1a2a3e';
const RED = '#e76f51', RED_D = '#b3342a', SWEAT = '#8fd3f0', WOOD = '#b07a4f', WOOD_D = '#8a5a3c', TEE = '#a9d6f0';
const K_SKIN = '#c98f62', K_SKIN_D = '#a87048', D_SKIN = '#d9a274', D_SKIN_D = '#b8845a';

// ---------- REUSE (EP008 rig)
const room = (c, wall = CREAM, wall_d = CREAM_D, floor = GREEN, floor_d = GREEN_D, fy = 1500) => {
  c.fill(R(-40, -40, W + 40, fy + 10, 0), wall); c.fill(R(-40, fy * .82, W + 40, fy, 0), wall_d, .5);
  c.shape(R(-40, fy, W + 40, H + 40, 0), floor, { shade: floor_d, off: [0, 30] }); };
const sweat = (c, x, y, s = 1) => c.shape(P([[0, -40], [22, 0], [18, 22], [0, 32], [-18, 22], [-22, 0]], x, y, s), SWEAT, { w: 5 });
// who: 'amir' | 'kavi' | 'din'; (x,y) = neck
function guy(c, who, x, y, s = 1, mood = 'smile', hands = null, legs = true) {
  const u = p => P(p, x, y, s), kavi = who === 'kavi', din = who === 'din', drv = who === 'drv';
  const top = drv ? RED : kavi ? YEL : din ? '#ffffff' : OLIVE, top_d = drv ? RED_D : kavi ? YEL_D : din ? '#d8d8e0' : OLIVE_D;
  const sk = drv ? '#e0b088' : kavi ? K_SKIN : din ? D_SKIN : SKIN, sk_d = drv ? '#c4935f' : kavi ? K_SKIN_D : din ? D_SKIN_D : SKIN_D;
  if (legs) for (const dx of [-55, 55]) { c.shape(u(R(dx - 38, 300, dx + 38, 470, 16)), din ? '#3a3a44' : PANTS, { w: 6 }); c.shape(u(E(dx + Math.sign(dx) * 12, 480, 52, 24)), '#3a2e2a', { w: 6 }); }
  if (kavi) c.shape(u(E(0, -40, 150, 70)), YEL_D, { w: 6 });
  c.shape(u(R(-120, 0, 120, 330, 60)), top, { shade: top_d });
  if (kavi) { c.shape(u([[-45, 0], [0, 60], [45, 0]]), TEE, { w: 5 }); c.line(u([[-25, 20], [-30, 130]]), 5); c.line(u([[25, 20], [30, 130]]), 5); }
  else if (din) { c.shape(u(R(-85, 80, 85, 340, 24)), GREEN, { shade: GREEN_D, w: 6 }); c.line(u([[-70, 85], [-45, 5]]), 6); c.line(u([[70, 85], [45, 5]]), 6); }
  else c.shape(u([[-40, 0], [0, 50], [40, 0]]), CREAM, { w: 5 });
  for (const hp of hands || [[x - 200 * s, y + 300 * s], [x + 200 * s, y + 300 * s]]) { const sx = hp[0] < x ? -1 : 1;
    c.arm([x + sx * 105 * s, y + 70 * s], hp, { bend: .2 * sx, w: 30 * s, hand: 34 * s, col: top, glove: sk }); }
  if (din) c.shape(u(R(55, -15, 145, 95, 14)), CREAM, { w: 5 });                                   // towel on shoulder
  c.shape(u(E(0, -170, 175, 165)), sk, { shade: sk_d });
  if (kavi) { for (let i = 0; i <= 9; i++) { const a = Math.PI * (1.02 + i / 9 * .96); c.shape(u(E(150 * Math.cos(a), -185 + 140 * Math.sin(a), 52, 48)), HAIR, { w: 5 }); } }
  else if (drv) { const hp = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (1 + i / 16); hp.push([188 * Math.cos(a), -190 + 165 * Math.sin(a)]); }
    c.shape(u(hp), YEL, { shade: YEL_D, w: 6 }); c.shape(u(R(-200, -205, 200, -178, 10)), BLUE, { w: 5 }); }      // NEW npc: e-hailing driver, helmet
  else if (din) c.shape(u([[-178, -170], [-172, -255], [-100, -322], [0, -340], [110, -322], [176, -250], [180, -170], [130, -240], [20, -262], [-110, -248]]), HAIR, { w: 6 });
  else { const sp = [[-180, -170]]; for (let i = 0; i < 11; i++) sp.push([-180 + 36 * i, -300 - (i % 2 ? 60 : 0) + (i === 0 || i === 10 ? 25 : 0)]);
    sp.push([180, -170], [150, -230], [0, -255], [-150, -230]); c.shape(u(sp), HAIR, { w: 6 }); }
  c.face(x, y - 140 * s, 175 * s, mood);
  if (din) c.shape(u([[-75, -100], [-35, -126], [0, -116], [35, -126], [75, -100], [35, -108], [0, -100], [-35, -108]]), HAIR, { w: 4 });
  if (who === 'amir') { for (const gx of [-58, 58]) c.outline(u(E(gx, -160, 52, 50)), 7 * s); c.line(u([[-8, -165], [8, -165]]), 6 * s); }
}
const phone = (c, x0, y0, x1, y1, screen) => { c.shape(R(x0, y0, x1, y1, 22), '#2b2b33', { w: 6 }); if (screen) c.fill(R(x0 + 18, y0 + 30, x1 - 18, y1 - 30, 10), screen); };
const T = (c, s, x, y, size, fill, depth = null, w = 0) => c.letter(s, x, y, size, { fill, depth, w });

// ---------- NEW props (code-drawn, reusable)
const zzz = (c, x, y, s = 1) => { T(c, 'Z', x, y, 60 * s, BLUE); T(c, 'Z', x + 50 * s, y - 60 * s, 80 * s, BLUE); T(c, 'Z', x + 115 * s, y - 140 * s, 100 * s, BLUE); };
function sleeper(c, x, y, s = 1, blanket = TEE) {                                                  // Kavi lying down, head at (x,y)
  c.shape(E(x - 10 * s, y + 40 * s, 150 * s, 62 * s), '#ffffff', { w: 6 });
  c.shape(R(x + 80 * s, y - 50 * s, x + 560 * s, y + 105 * s, 55 * s), blanket, { shade: '#7fb6d6', w: 7 });
  c.shape(E(x, y, 112 * s, 106 * s), K_SKIN, { shade: K_SKIN_D });
  for (let i = 0; i <= 7; i++) { const a = Math.PI * (.62 + i / 7 * .9); c.shape(E(x + 100 * s * Math.cos(a), y + 96 * s * Math.sin(a), 38 * s, 36 * s), HAIR, { w: 4 }); }
  c.face(x + 22 * s, y + 6 * s, 105 * s, 'sleepy');
}
function bed(c, x0, y0, x1, kavi = true, s = .8) {                                                  // y0 = frame top
  c.shape(R(x0 - 20, y0 - 200, x0 + 30, y0 + 140, 12), WOOD, { shade: WOOD_D });
  for (const lx of [x0 + 30, x1 - 40]) c.shape(R(lx, y0 + 80, lx + 26, y0 + 150, 6), WOOD_D, { w: 5 });
  c.shape(R(x0, y0, x1, y0 + 90, 14), WOOD, { shade: WOOD_D });
  c.shape(R(x0 + 10, y0 - 45, x1 - 10, y0 + 12, 20), CREAM, { w: 6 });
  if (kavi) sleeper(c, x0 + 120, y0 - 95, s);
}
const table = (c, x, y, s = 1) => { c.shape(P(R(-20, 0, 20, 300, 6), x, y, s), '#c4c4cc', { w: 6 }); c.shape(P(E(0, 300, 120, 22), x, y, s), '#c4c4cc', { w: 5 });
  c.shape(P(E(0, 0, 270, 55), x, y, s), RED, { shade: RED_D }); };
const teh = (c, x, y, s = 1, ais = false) => { c.shape(P([[-34, -120], [34, -120], [26, 0], [-26, 0]], x, y, s), ais ? '#d9a06a' : '#c98a4f', { w: 5 });
  if (ais) for (const [ix, iy] of [[-14, -95], [12, -70], [-8, -40]]) c.shape(P(R(ix - 12, iy - 12, ix + 12, iy + 12, 4), x, y, s), '#e8f6fb', { w: 3 });
  else c.shape(P(E(0, -120, 36, 13), x, y, s), CREAM, { w: 4 }); };
const clock = (c, x, y, r) => { c.shape(E(x, y, r, r), '#ffffff', { w: 8 }); c.line([[x, y], [x, y - r * .75]], 9); c.line([[x, y], [x - r * .45, y + r * .26]], 11); c.fill(E(x, y, 10, 10), INK); };
const stool = (c, x, y) => c.shape([[x - 70, y], [x + 70, y], [x + 55, y + 170], [x - 55, y + 170]], RED, { shade: RED_D, w: 6 });
const roti = (c, x, y, s = 1) => { c.shape(P(E(0, 0, 90, 26), x, y, s), '#ffffff', { w: 5 }); c.shape(P(E(0, -10, 66, 20), x, y, s), '#e8b56a', { shade: '#c98f4a', w: 5 }); };
const mamak = c => { room(c, YEL, YEL_D, '#9aa0a8', '#7d838b');
  c.shape(R(150, 440, 930, 590, 16), GREEN, { shade: GREEN_D }); T(c, 'MAMAK PAK DIN', 540, 545, 72, CREAM, INK, 4); };
const BEDROOM = c => room(c, '#bfe0d6', '#9ccbbd', WOOD, WOOD_D);

// ---------- scenes
const S = [
  c => { mamak(c); guy(c, 'amir', 280, 1000, .85, 'flat', [[160, 1220], [420, 1200]], false); table(c, 290, 1230, .9); teh(c, 200, 1225, .9, true); teh(c, 380, 1225, .9, true);  // 1 hook
    phone(c, 560, 640, 1020, 1440, '#dfe8d0'); c.shape(R(600, 760, 980, 900, 40), '#ffffff', { w: 5 }); c.shape([[630, 795], [630, 865], [685, 830]], GREEN, { w: 4 });
    for (let k = 0; k < 11; k++) { const h = 14 + 34 * Math.abs(Math.sin(k * 1.7)); c.fill(R(705 + k * 22, 830 - h, 717 + k * 22, 830 + h, 5), BLUE); }
    T(c, 'KAVI', 790, 730, 44, RED); T(c, '0:07', 900, 960, 34, BLUE); sweat(c, 120, 720, .8); },
  c => { room(c, '#f7d9c4', '#e9c3a8', '#c9b48a', '#a8946a');                                         // 2 #1 translator app
    c.shape(R(110, 420, 970, 1560, 40), '#2b2b33', { w: 7 }); c.fill(R(140, 450, 940, 1530, 24), '#eef2f5');
    c.fill(R(140, 450, 940, 560, 24), GREEN); T(c, 'PENTERJEMAH OTW', 540, 525, 50, CREAM);
    c.shape(R(180, 610, 900, 930, 26), '#ffffff', { w: 5 }); T(c, 'KAVI CAKAP', 540, 665, 34, BLUE);
    c.line([[540, 950], [540, 1010]], 12); c.shape([[495, 1000], [585, 1000], [540, 1050]], INK);
    c.shape(R(180, 1070, 900, 1420, 26), '#fff4e0', { w: 5 }); T(c, 'MAKSUD SEBENAR', 540, 1125, 34, RED);
    guy(c, 'amir', 930, 1820, .45, 'wow', [[820, 1900], [1040, 1900]], false); sweat(c, 1040, 1640, .5); },
  c => { BEDROOM(c); bed(c, 430, 1260, 1050, true, .75); zzz(c, 540, 1060, .7);                          // 3 #2 e-hailing to the bed
    c.shape(R(30, 520, 300, 1500, 8), WOOD, { shade: WOOD_D }); c.fill(E(260, 1020, 14, 14), YEL);
    guy(c, 'drv', 250, 960, .7, 'smile', [[120, 1150], [400, 900]]); phone(c, 370, 800, 450, 940, GREEN); },
  c => { mamak(c);                                                                                      // 4 driver joins the waiting club
    guy(c, 'amir', 260, 1000, .75, 'flat', [[380, 1220], [440, 1220]], false); guy(c, 'drv', 820, 1000, .75, 'flat', [[640, 1220], [700, 1220]], false);
    table(c, 540, 1240, .95); teh(c, 450, 1235, .85, true); teh(c, 630, 1235, .85, true); sweat(c, 90, 780, .7); sweat(c, 990, 780, .7); },
  c => { BEDROOM(c);                                                                                    // 5 #3 fake the time
    clock(c, 300, 760, 125); c.shape(R(620, 620, 1020, 1000, 10), '#8fd3f0', { w: 7 });
    c.line([[1020, 640], [790, 720]], 14, '#c4c4cc'); c.line([[790, 720], [790, 770]], 5); c.shape(E(790, 860, 95, 95), YEL, { shade: YEL_D, w: 6 }); T(c, 'PALSU', 790, 880, 34, RED);
    guy(c, 'amir', 300, 1090, .7, 'happy', [[200, 900], [410, 900]]); bed(c, 560, 1420, 1060, true, .6); zzz(c, 660, 1250, .5); },
  c => { mamak(c); guy(c, 'amir', 250, 1000, .8, 'flat', [[150, 1210], [380, 1120]], false); table(c, 250, 1230, .85); teh(c, 180, 1225, .85, true);  // 6 twist
    phone(c, 340, 1000, 450, 1180, GREEN); for (const sx of [610, 780, 950]) stool(c, sx, 1380);
    sleeper(c, 600, 1310, .62); zzz(c, 560, 1180, .55); },
  c => { mamak(c); guy(c, 'din', 540, 1060, 1.05, 'flat', [[330, 1400], [750, 1400]]); },             // 7 verdict
];

// ---------- captions (start, end, text, style, y)
const CUTS = [0, 5.5, 15.5, 21, 25.5, 33.5, 40.5, 47.5];
const CAPS = [
  [0.2, 5.5, 'POV: Kawan kau\ncakap "otw dah".', 'hook', 220], [1.8, 5.5, 'Tapi voice note dia\nada bunyi kipas siling.', 'cap', 1500], [3.5, 5.5, 'Teh tarik aku dah\njadi teh ais.', 'bub', 1760],
  [5.7, 15.5, 'SOLUSI #1', 'tag', 150], [6.2, 15.5, 'App Penterjemah Otw.', 'cap', 300],
  [7.0, 8.7, '"otw dah"', 'cap', 790], [7.5, 8.7, 'baru buka mata', 'hook', 1260],
  [8.7, 10.4, '"5 minit lagi"', 'cap', 790], [9.2, 10.4, '45 minit lagi', 'hook', 1260],
  [10.4, 12.1, '"dah dekat ni"', 'cap', 790], [10.9, 12.1, 'baru nak mandi', 'hook', 1260],
  [12.1, 13.6, '"aku kat depan"', 'cap', 790], [12.6, 13.6, 'kat depan... TV', 'hook', 1260],
  [13.6, 15.5, 'Sekarang aku tahu.\nDan aku lagi sakit hati.', 'bub', 1000],
  [15.7, 21, 'SOLUSI #2', 'tag', 150], [16.2, 21, 'Tempah e-hailing.\nPickup point: ATAS KATIL.', 'cap', 300],
  [17.6, 19.3, 'Driver: "Bang, saya\ndah sampai."', 'bub', 1740], [19.3, 21, 'Kavi: "otw bang..."', 'bub', 1740],
  [21.2, 25.5, '40 minit kemudian.', 'cap', 250], [22.2, 24.0, 'Driver: "Abang pun\ntunggu dia ke?"', 'bub', 1720], [24.0, 25.5, 'Amir: "Selamat datang\nke kelab."', 'bub', 1720],
  [25.7, 33.5, 'SOLUSI #3 (FINAL)', 'tag', 150], [26.2, 33.5, 'Tipu masa. Cakap jumpa 8,\nsebenarnya 10.', 'cap', 300],
  [28.0, 30.6, 'Tukar SEMUA jam dia.\n+ matahari palsu.', 'cap', 1720], [30.6, 33.5, 'Kavi sampai\nTEPAT PUKUL 8!', 'hook', 1700],
  [33.7, 40.5, '...berjaya?', 'cap', 200], [34.5, 36.4, 'Kavi: "Eh awal lagi.\nAku baring jap."', 'bub', 1720],
  [36.6, 40.5, 'Amir: "Weh, mana?"', 'cap', 420], [38.0, 40.5, 'Kavi (sebelah dia): "otw."', 'bub', 1720],
  [40.8, 45, 'Pak Din: "Otw tu bukan lokasi.\nTu personaliti."', 'bub', 1720],
  [45.0, 47.5, 'SOLUSI TAK PERLU', 'end', 760], [45.5, 47.5, 'masalah kecik. solusi besar.\ntag kawan "otw" dari katil.', 'cap', 1000],
];
const SHAKE = [[0.2, 0.8], [3.5, 4.0], [12.6, 13.1], [28.0, 28.6], [36.4, 36.9], [38.0, 38.5]];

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
  m.add('mamak_ambience_10s', 0, .15, { loop: true });
  for (const t of CUTS.slice(1, -1)) m.add('whoosh', t - .15, .5);
  for (const [a, , , st] of CAPS) if (st === 'tag') m.add('slide_up', a, .45); else if (st === 'hook' || st === 'cap') m.add('pop', a, .35);
  m.add('record_scratch', .2, .9); m.add('blip_kavi', 1.8, .5, { dur: 1.2 }); m.add('boom', 3.5, .5); m.add('crickets', 4.0, .45, { dur: 1.4 });
  for (const t of [7.5, 9.2, 10.9]) m.add('ding', t, .45); m.add('boom', 12.6, .55); m.add('sad_trombone', 13.8, .45);
  m.add('blip_uk', 17.6, .7, { dur: 1.4 }); m.add('blip_kavi', 19.3, .6, { dur: 1.0 });
  m.add('blip_uk', 22.2, .7, { dur: 1.5 }); m.add('blip_amir', 24.0, .7, { dur: 1.2 }); m.add('rimshot', 25.0, .7);
  m.add('ratchet', 27.0, .6); m.add('boom', 28.0, .55); m.add('click', 29.0, .6); m.add('click', 29.4, .6); m.add('cha_ching', 30.6, .6);
  m.add('blip_kavi', 34.5, .8, { dur: 1.5 }); m.add('record_scratch', 36.4, .9); m.add('blip_amir', 36.6, .6, { dur: .8 });
  m.add('ding', 37.6, .6); m.add('blip_kavi', 38.0, .8, { dur: .5 }); m.add('crickets', 38.7, .5, { dur: 1.7 });
  m.add('blip_din', 40.8, .8, { dur: 1.8 }); m.add('rimshot', 43.6, .8); m.add('cha_ching', 45.0, .7);
  m.write(path);
}

const pop = x => (x = Math.min(Math.max(x, 0), 1), x < 1 ? 1 + .18 * Math.sin(Math.PI * x) * (1 - x) : 1);
async function main() {
  fs.mkdirSync(`${HERE}/art`, { recursive: true });
  const ART = S.map((f, i) => [0, 1, 2].map(b => { const c = new Ctx(W, H, 90 + i, b); f(c); return c.img; }));
  ART.forEach((a, i) => { const im = a[0], ppm = Buffer.alloc(W * H * 3); for (let k = 0; k < W * H; k++) { ppm[k * 3] = im.d[k * 4]; ppm[k * 3 + 1] = im.d[k * 4 + 1]; ppm[k * 3 + 2] = im.d[k * 4 + 2]; }
    fs.writeFileSync(`${HERE}/art/s${i + 1}.ppm`, Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), ppm])); });
  if (process.argv[2] === 'stills') return;
  const CARDS = CAPS.map(([, , t, s]) => card(t, s));
  const wavp = `${HERE}/soundtrack.wav`; audio(wavp);
  const out = `${HERE}/ep010-otw-dari-katil.mp4`;
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-i', wavp,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const r = rng(3), fr = { w: W, h: H, d: Buffer.alloc(W * H * 3) };
  for (let n = 0; n < Math.round(DUR * FPS); n++) {
    const t = n / FPS; let i = 0; while (i < S.length - 1 && CUTS[i + 1] <= t) i++; const lt = t - CUTS[i], sl = CUTS[i + 1] - CUTS[i];
    const z = 1 + .06 * lt / sl + .08 * Math.max(0, 1 - lt / .25);
    let dx = 0, dy = 0; if (SHAKE.some(([a, b]) => a <= t && t < b)) { dx = (r() - .5) * 36; dy = (r() - .5) * 36; }
    blit(fr, ART[i][Math.floor(t * 8) % 3], W / 2 + dx, H / 2 + dy, z);
    CAPS.forEach(([a, b, , st, y], k) => { if (t < a || t >= b) return;
      const s = t - a < .12 ? .15 + .85 * (t - a) / .12 : pop((t - a) / .3), rot = ({ tag: -4, bub: 5, end: -3 }[st] || 0) * Math.PI / 180;
      blit(fr, CARDS[k], W / 2, y, s, rot); });
    if (lt < .06 && i) for (let k = 0; k < fr.d.length; k++) fr.d[k] = fr.d[k] * .4 + 153;
    if (!ff.stdin.write(Buffer.from(fr.d))) await new Promise(res => ff.stdin.once('drain', res));
    if (n % 480 === 0) console.log('frame', n);
  }
  ff.stdin.end(); await new Promise(res => ff.on('close', res)); console.log(out);
}
main();

