// EP009 Otw Baring: Solusi Tak Perlu, raster2d pipeline (as EP008) -> ep009-otw-baring.mp4 (45 s, 24 fps, 1080x1920).
// node render.js  |  node render.js stills  (art/sN.ppm previews)
const fs = require('fs'), { spawn } = require('child_process');
const { Img, Ctx, FONT, INK, ellipse: E, rrect: R, place: P, mask, rasterize, paint, blit, Mix, rng } = require('../../tools/raster2d.js');
const HERE = __dirname, W = 1080, H = 1920, FPS = 24, DUR = 45;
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
  const u = p => P(p, x, y, s), kavi = who === 'kavi', din = who === 'din';
  const top = kavi ? YEL : din ? '#ffffff' : OLIVE, top_d = kavi ? YEL_D : din ? '#d8d8e0' : OLIVE_D;
  const sk = kavi ? K_SKIN : din ? D_SKIN : SKIN, sk_d = kavi ? K_SKIN_D : din ? D_SKIN_D : SKIN_D;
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
const teh = (c, x, y, s = 1) => { c.shape(P([[-34, -120], [34, -120], [26, 0], [-26, 0]], x, y, s), '#c98a4f', { w: 5 }); c.shape(P(E(0, -120, 36, 13), x, y, s), CREAM, { w: 4 }); };
const roti = (c, x, y, s = 1) => { c.shape(P(E(0, 0, 90, 26), x, y, s), '#ffffff', { w: 5 }); c.shape(P(E(0, -10, 66, 20), x, y, s), '#e8b56a', { shade: '#c98f4a', w: 5 }); };
const mamak = c => { room(c, YEL, YEL_D, '#9aa0a8', '#7d838b');
  c.shape(R(150, 440, 930, 590, 16), GREEN, { shade: GREEN_D }); T(c, 'MAMAK PAK DIN', 540, 545, 72, CREAM, INK, 4); };
function drone(c, x, y, s = 1) {
  for (const dx of [-90, 90]) { c.line(P([[dx * .4, 0], [dx, -30]], x, y, s), 7); c.shape(P(E(dx, -36, 70, 12), x, y, s), '#c4c4cc', { w: 4 }); }
  c.shape(P(R(-55, -20, 55, 22, 16), x, y, s), BLUE, { shade: BLUE_D, w: 6 }); c.fill(P(E(0, 0, 10, 8), x, y, s), RED);
}

// ---------- scenes
const S = [
  c => { mamak(c); guy(c, 'amir', 280, 1000, .85, 'flat', [[160, 1220], [420, 1200]], false); table(c, 290, 1230, .9); teh(c, 200, 1225, .9); teh(c, 380, 1225, .9);  // 1 hook
    phone(c, 560, 640, 1020, 1440, '#dfe8d0'); c.line([[600, 900], [980, 820]], 22, '#ffffff', false); c.line([[760, 700], [820, 1400]], 22, '#ffffff', false);
    c.shape(R(600, 690, 900, 780, 20), '#ffffff', { w: 5 }); T(c, 'otw dah bro!!', 750, 750, 38, BLUE);
    c.shape([[860, 1060], [940, 990], [1020, 1060], [1000, 1060], [1000, 1160], [880, 1160], [880, 1060]], CREAM, { w: 6 });
    c.shape([[940, 960], [970, 900], [960, 870], [940, 860], [920, 870], [910, 900]], RED, { w: 5 }); T(c, 'KAVI', 790, 1250, 50, RED); sweat(c, 120, 720, .8); },
  c => { room(c, '#bfe0d6', '#9ccbbd', WOOD, WOOD_D);                                                  // 2 #1 launch mattress
    const b = p => P(p, 680, 1150, 1, -32); c.shape(b(R(-300, -10, 300, 80, 14)), WOOD, { shade: WOOD_D }); c.shape(b(R(-290, -60, 290, 0, 20)), CREAM, { w: 6 });
    for (let k = 0; k < 4; k++) c.line(b([[220, 90 + k * 50], [300, 110 + k * 50]]), 8);
    c.shape(R(800, 1320, 1000, 1500, 14), '#c4c4cc', { w: 6 }); c.shape(E(900, 1390, 55, 40), RED, { shade: RED_D, w: 6 }); T(c, 'LANCAR', 900, 1475, 34, INK);
    sleeper(c, 200, 1600, .75, TEE); zzz(c, 130, 1480, .8); c.pops(200, 1600, 150, 210, [200, 230, 260, 290]);
    T(c, 'BOING!', 560, 760, 110, YEL, RED, 6); c.sparkle(880, 700, 30); },
  c => { room(c, '#8fd3f0', '#7cc4e4', BLUE, BLUE_D, 1560);                                          // 3 #2 drones
    [[0, 1300], [140, 1180], [300, 1360], [440, 1240], [640, 1320], [800, 1150], [960, 1280]].forEach(([bx, by], k) => {
      c.shape(R(bx - 10, by, bx + 140, 1580, 6), k % 2 ? '#4b6a8a' : '#3a5675', { w: 6 }); for (let wy = by + 40; wy < 1520; wy += 90) c.fill(R(bx + 30, wy, bx + 60, wy + 40, 4), YEL); });
    c.shape(E(180, 560, 120, 50), '#ffffff', { w: 5 }); c.shape(E(880, 500, 140, 55), '#ffffff', { w: 5 });
    for (const [dx, bx] of [[270, 300], [840, 830], [450, 480], [660, 650]]) c.line([[dx, dx === 450 || dx === 660 ? 700 : 760], [bx, 1000]], 5, INK, false);
    bed(c, 280, 1000, 860, true, .75); drone(c, 270, 760); drone(c, 840, 760); drone(c, 450, 700, .85); drone(c, 660, 700, .85); zzz(c, 520, 860, .7);
    for (let k = 0; k < 4; k++) c.line([[60, 950 + k * 60], [200, 950 + k * 60]], 6, '#ffffff'); },
  c => { mamak(c); guy(c, 'din', 760, 820, .75, 'flat', [[600, 1050], [930, 1050]]);                  // 4 bed arrives at mamak
    bed(c, 470, 1230, 1050, true, .7); zzz(c, 480, 1000, .6);
    guy(c, 'amir', 230, 1000, .75, 'flat', [[120, 1200], [360, 1200]], false); table(c, 240, 1230, .75); teh(c, 170, 1225, .8); teh(c, 310, 1225, .8); sweat(c, 90, 760, .7); },
  c => { room(c, '#bfe0d6', '#9ccbbd', WOOD, WOOD_D);                                                  // 5 #3 move the mamak into the bedroom
    c.shape(R(150, 440, 930, 590, 16), GREEN, { shade: GREEN_D }); T(c, 'MAMAK PAK DIN', 540, 545, 72, CREAM, INK, 4);
    c.shape(R(40, 650, 360, 860, 10), '#2b2b33', { w: 6 }); c.fill(R(60, 670, 340, 840, 4), '#3fa34d'); c.fill(E(200, 755, 14, 14), '#ffffff');
    guy(c, 'din', 280, 1050, .8, 'smile', [[110, 1110], [470, 1000]]); teh(c, 470, 1010, .9); roti(c, 110, 1090, .9);
    bed(c, 540, 1300, 1060, true, .7); zzz(c, 700, 1160, .6);
    c.shape(R(860, 640, 1040, 700, 8), '#ffffff', { w: 4 }); T(c, 'MENU', 950, 690, 40, RED); },
  c => { room(c, '#f7d9c4', '#e9c3a8', '#c9b48a', '#a8946a', 1450);                                    // 6 twist: Kavi at the empty lot
    for (let k = 0; k < 9; k++) c.line([[90 + k * 100, 1400], [140 + k * 100, 1400]], 8, '#8a7a5a', false);
    for (const lx of [90, 990]) for (let k = 0; k < 5; k++) c.line([[lx, 820 + k * 110], [lx, 870 + k * 110]], 8, '#8a7a5a', false);
    c.line([[870, 1460], [870, 820]], 16, WOOD_D, false); c.shape(R(790, 620, 1065, 840, 12), '#ffffff', { w: 6 });
    T(c, 'MAMAK', 928, 700, 50, GREEN); T(c, 'DAH', 928, 760, 44, RED); T(c, 'PINDAH', 928, 818, 44, RED);
    guy(c, 'kavi', 400, 960, 1, 'happy', [[230, 1250], [640, 820]]); phone(c, 600, 700, 760, 960, GREEN); T(c, 'sampai!', 680, 850, 36, CREAM);
    c.shape(E(960, 1560, 70, 66), '#b58a50', { w: 5 }); c.line([[910, 1520], [1010, 1600]], 5); c.line([[1000, 1515], [915, 1605]], 5); c.sparkle(150, 560, 32); },
  c => { room(c, '#bfe0d6', '#9ccbbd', WOOD, WOOD_D);                                                  // 7 verdict: empty bed, Amir + Pak Din
    c.shape(R(150, 440, 930, 590, 16), GREEN, { shade: GREEN_D }); T(c, 'MAMAK PAK DIN', 540, 545, 72, CREAM, INK, 4);
    guy(c, 'din', 800, 860, .7, 'flat', [[650, 1060], [950, 1060]]);
    bed(c, 560, 1240, 1060, false); c.shape([[640, 1180], [900, 1160], [1000, 1230], [700, 1250]], TEE, { shade: '#7fb6d6' });
    guy(c, 'amir', 290, 1000, .85, 'flat', [[170, 1220], [430, 1200]], false); table(c, 300, 1230, .9); teh(c, 300, 1225, .9);
    c.line([[230, 700], [230, 640]], 6); c.line([[330, 700], [330, 640]], 6); c.line([[280, 690], [280, 620]], 6); },
];

// ---------- captions (start, end, text, style, y)
const CUTS = [0, 5.5, 14, 18.5, 23, 31, 38, 45];
const CAPS = [
  [0.2, 5.5, 'POV: Kawan kau\ncakap "otw dah".', 'hook', 220], [2.0, 5.5, 'Live location dia:', 'cap', 1480], [3.0, 5.5, 'ATAS KATIL.\nTak gerak 2 jam.', 'hook', 1700],
  [5.7, 14, 'SOLUSI #1', 'tag', 150], [6.3, 14, 'Tilam pintar. Baring lepas\ncakap otw = auto LANCAR.', 'cap', 300], [8.6, 14, 'Kavi kena lancar.', 'cap', 1180],
  [10.6, 14, 'Notifikasi: "Status: masih\nbaring. Lokasi: lantai."', 'bub', 1760],
  [14.2, 18.5, 'SOLUSI #2', 'tag', 150], [14.8, 18.5, 'Sewa 4 drone. Angkat Kavi\nsekali dengan katil.', 'cap', 300], [16.4, 18.5, 'Kavi: "zzz... otw..."', 'bub', 1720],
  [18.7, 23, 'Sampai mamak. Masih tidur.', 'cap', 250], [19.9, 23, 'Pak Din: "Meja untuk dua...\ndengan satu katil?"', 'bub', 1720],
  [23.2, 31, 'SOLUSI #3 (FINAL)', 'tag', 150], [23.8, 31, 'Kavi tak nak pergi mamak?\nBawak mamak pergi Kavi.', 'cap', 300],
  [26.4, 28.8, 'Pak Din: "Roti canai satu.\nDelivery... satu kedai."', 'bub', 1740], [28.8, 31, 'Kavi: "5 minit lagi bro..."', 'bub', 1740],
  [31.2, 38, '...eh jap.', 'cap', 200], [32.0, 34.7, 'Kavi: "Bro aku dah sampai\nmamak. Korang mana?"', 'bub', 1740],
  [33.3, 38, 'Kali pertama dalam\nsejarah: KAVI\nSAMPAI DULU.', 'hook', 420], [34.7, 38, 'Kavi: "Lambat la korang.\nOtw ke tak ni?"', 'bub', 1740],
  [38.2, 42.6, 'Pak Din: "30 tahun meniaga.\nBudak tu tetap menang."', 'bub', 1720],
  [42.6, 45, 'SOLUSI TAK PERLU', 'end', 760], [43.1, 45, 'masalah kecik. solusi besar.\ntag kawan "otw" kau.', 'cap', 1000],
];
const SHAKE = [[0.2, 0.8], [3.0, 3.6], [8.6, 9.3], [19.9, 20.4], [33.3, 33.9]];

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
  m.add('record_scratch', .2, .9); m.add('ding', 1.0, .5); m.add('boom', 3.0, .55); m.add('crickets', 3.7, .5, { dur: 1.6 });
  m.add('blip_kavi', 7.2, .7, { dur: .8 }); m.add('ratchet', 8.0, .6); m.add('boing', 8.6, .8); m.add('boom', 9.0, .5); m.add('ding', 10.6, .5); m.add('sad_trombone', 12.4, .45);
  m.add('glitch', 15.0, .35); m.add('blip_kavi', 16.4, .6, { dur: 1.2 }); m.add('blip_din', 19.9, .8, { dur: 1.6 }); m.add('rimshot', 22.0, .8);
  m.add('ratchet', 24.8, .6); m.add('blip_din', 26.4, .8, { dur: 1.6 }); m.add('blip_kavi', 28.8, .6, { dur: 1.2 }); m.add('sad_trombone', 30.0, .45);
  m.add('record_scratch', 31.2, .9); m.add('ding', 31.9, .6); m.add('blip_kavi', 32.0, .8, { dur: 1.6 }); m.add('boom', 33.3, .6);
  m.add('blip_kavi', 34.7, .8, { dur: 1.4 }); m.add('crickets', 36.3, .5, { dur: 1.5 });
  m.add('blip_din', 38.2, .8, { dur: 1.8 }); m.add('rimshot', 41.0, .8); m.add('cha_ching', 42.6, .7);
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
  const out = `${HERE}/ep009-otw-baring.mp4`;
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-i', wavp,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2',
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const r = rng(3), fr = { w: W, h: H, d: Buffer.alloc(W * H * 3) };
  for (let n = 0; n < DUR * FPS; n++) {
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
