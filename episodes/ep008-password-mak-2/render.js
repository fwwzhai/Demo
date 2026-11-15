// EP008 Password Mak 2: sequel to EP007, same raster2d pipeline -> ep008-password-mak-2.mp4 (58 s, 24 fps, 1080x1920).
// node render.js            (dependency-free: tools/raster2d.js + ffmpeg)
// node render.js stills     (writes art/sN.ppm previews only)
// Mak stays off-screen (bubbles only): reusable Mak design not approved yet.
const fs = require('fs'), { spawn } = require('child_process');
const { Img, Ctx, FONT, INK, ellipse: E, rrect: R, place: P, mask, rasterize, paint, blit, Mix, rng } = require('../../tools/raster2d.js');
const HERE = __dirname, W = 1080, H = 1920, FPS = 24, DUR = 58;
const SKIN = '#f2c79c', SKIN_D = '#d9a274', HAIR = '#1e1a2b', OLIVE = '#7d8a4a', OLIVE_D = '#5f6b36', PANTS = '#263b55';
const CREAM = '#f4e9d8', CREAM_D = '#e0cfb4', GREEN = '#367c68', GREEN_D = '#28604f', YEL = '#f5b544', YEL_D = '#d99a2b', BLUE = '#263b55', BLUE_D = '#1a2a3e';
const RED = '#e76f51', RED_D = '#b3342a', SWEAT = '#8fd3f0', WOOD = '#b07a4f', WOOD_D = '#8a5a3c', TEE = '#a9d6f0';
const K_SKIN = '#c98f62', K_SKIN_D = '#a87048';

// ---------- set pieces (REUSE from EP006/007)
const room = (c, wall = CREAM, wall_d = CREAM_D, floor = GREEN, floor_d = GREEN_D, fy = 1500) => {
  c.fill(R(-40, -40, W + 40, fy + 10, 0), wall); c.fill(R(-40, fy * .82, W + 40, fy, 0), wall_d, .5);
  c.shape(R(-40, fy, W + 40, H + 40, 0), floor, { shade: floor_d, off: [0, 30] }); };
const sweat = (c, x, y, s = 1) => c.shape(P([[0, -40], [22, 0], [18, 22], [0, 32], [-18, 22], [-22, 0]], x, y, s), SWEAT, { w: 5 });
// generic guy: Amir (default) or Kavi ({kavi:true}); (x,y) = neck
function guy(c, x, y, s = 1, mood = 'smile', hands = null, legs = true, kavi = false) {
  const u = p => P(p, x, y, s), top = kavi ? YEL : OLIVE, top_d = kavi ? YEL_D : OLIVE_D, sk = kavi ? K_SKIN : SKIN, sk_d = kavi ? K_SKIN_D : SKIN_D;
  if (legs) for (const dx of [-55, 55]) { c.shape(u(R(dx - 38, 300, dx + 38, 470, 16)), PANTS, { w: 6 }); c.shape(u(E(dx + Math.sign(dx) * 12, 480, 52, 24)), '#3a2e2a', { w: 6 }); }
  if (kavi) c.shape(u(E(0, -40, 150, 70)), YEL_D, { w: 6 });                                   // hood behind neck
  c.shape(u(R(-120, 0, 120, 330, 60)), top, { shade: top_d });
  if (kavi) { c.shape(u([[-45, 0], [0, 60], [45, 0]]), TEE, { w: 5 }); c.line(u([[-25, 20], [-30, 130]]), 5); c.line(u([[25, 20], [30, 130]]), 5); }
  else c.shape(u([[-40, 0], [0, 50], [40, 0]]), CREAM, { w: 5 });
  for (const hp of hands || [[x - 200 * s, y + 300 * s], [x + 200 * s, y + 300 * s]]) { const sx = hp[0] < x ? -1 : 1;
    c.arm([x + sx * 105 * s, y + 70 * s], hp, { bend: .2 * sx, w: 30 * s, hand: 34 * s, col: top, glove: sk }); }
  c.shape(u(E(0, -170, 175, 165)), sk, { shade: sk_d });
  if (kavi) { for (let i = 0; i <= 9; i++) { const a = Math.PI * (1.02 + i / 9 * .96); c.shape(u(E(150 * Math.cos(a), -185 + 140 * Math.sin(a), 52, 48)), HAIR, { w: 5 }); } }
  else { const sp = [[-180, -170]]; for (let i = 0; i < 11; i++) sp.push([-180 + 36 * i, -300 - (i % 2 ? 60 : 0) + (i === 0 || i === 10 ? 25 : 0)]);
    sp.push([180, -170], [150, -230], [0, -255], [-150, -230]); c.shape(u(sp), HAIR, { w: 6 }); }
  c.face(x, y - 140 * s, 175 * s, mood);
  if (!kavi) { for (const gx of [-58, 58]) c.outline(u(E(gx, -160, 52, 50)), 7 * s); c.line(u([[-8, -165], [8, -165]]), 6 * s); }
}
const amir = (c, x, y, s, mood, hands, legs = true) => guy(c, x, y, s, mood, hands, legs, false);
const kavi = (c, x, y, s, mood, hands, legs = true) => guy(c, x, y, s, mood, hands, legs, true);
const phone = (c, x0, y0, x1, y1, screen) => { c.shape(R(x0, y0, x1, y1, 22), '#2b2b33', { w: 6 }); if (screen) c.fill(R(x0 + 18, y0 + 30, x1 - 18, y1 - 30, 10), screen); };
const T = (c, s, x, y, size, fill, depth = null, w = 0) => c.letter(s, x, y, size, { fill, depth, w });
// NEW helpers (code-drawn, reusable)
const note = (c, x, y, s = 1) => { c.line(P([[22, 0], [22, -110], [62, -80]], x, y, s), 9 * s, INK, false); c.shape(P(E(0, 0, 28, 20), x, y, s, -.3), INK, { w: 4 }); };
const heart = (c, x, y, s = 1, col = RED) => { const p = []; for (let i = 0; i < 40; i++) { const t = i / 40 * 6.283;
  p.push([x + s * 16 * Math.sin(t) ** 3, y - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } c.shape(p, col, { w: 5 }); };
const onion = (c, x, y, s = 1) => { c.shape(P([[0, -70], [30, -30], [48, 10], [30, 45], [0, 55], [-30, 45], [-48, 10], [-30, -30]], x, y, s), '#9b5a8c', { shade: '#7a3f6d', w: 5 }); c.line(P([[0, -70], [4, -95]], x, y, s), 5 * s); };
const head = (c, x, y, r, col = SKIN) => { c.shape(E(x, y, r, r * .95), col, { w: 5 }); c.face(x, y + r * .1, r, 'happy', true); };

// ---------- scenes
const S = [
  c => { room(c); amir(c, 380, 960, 1, 'wow', [[230, 1240], [690, 1100]]);                     // 1 hook: Mak calls again
    c.shape(P(R(-170, -60, 170, 60, 8), 220, 380, 1, -.05), '#ffffff', { w: 6 }); T(c, 'PW: AMIR', 220, 400, 48, RED);
    phone(c, 620, 800, 880, 1240, GREEN); T(c, 'MAK', 750, 960, 72, CREAM); T(c, 'memanggil...', 750, 1020, 30, CREAM);
    c.shape(E(750, 1130, 46, 46), '#5fd46a', { w: 6 }); sweat(c, 180, 700, .9); sweat(c, 560, 690, .8); },
  c => { room(c, '#f7d9c4', '#e9c3a8', GREEN, GREEN_D);                                         // 2 #1 jingle -> kenduri
    amir(c, 280, 1000, .85, 'happy', [[150, 1240], [420, 780]]); c.line([[420, 780], [430, 860]], 12, INK, false); c.shape(E(420, 760, 34, 34), '#555566', { w: 5 });
    c.shape([[560, 900], [810, 700], [1060, 900]], RED, { shade: RED_D, w: 7 }); c.shape(R(570, 900, 1050, 940, 6), YEL, { w: 6 });
    for (const lx of [590, 1030]) c.line([[lx, 940], [lx, 1480]], 12, INK, false);
    [[660, 1120], [790, 1080], [920, 1120], [720, 1250], [860, 1250], [990, 1240]].forEach(([hx, hy], k) => head(c, hx, hy, 55, k % 2 ? K_SKIN : SKIN));
    note(c, 520, 600); note(c, 700, 520, .8); note(c, 900, 600, 1.1); note(c, 600, 1020, .7); c.sparkle(1000, 480, 30); },
  c => { room(c, '#bfe0d6', '#9ccbbd', BLUE, BLUE_D); amir(c, 230, 1060, .7, 'wow', [[120, 1260], [420, 1040]]);   // 3 #2 password manager
    phone(c, 430, 480, 1010, 1440, '#ffffff');
    c.outline(R(640, 600, 800, 780, 70), 22); c.shape(R(600, 700, 840, 900, 24), YEL, { shade: YEL_D, w: 7 }); c.shape(E(720, 790, 22, 22), INK, { w: 2 });
    T(c, 'MASTER', 720, 1010, 56, BLUE); T(c, 'PASSWORD', 720, 1075, 56, BLUE);
    c.shape(R(500, 1130, 940, 1240, 14), CREAM, { w: 5 }); T(c, '? ? ? ?', 720, 1210, 70, RED); sweat(c, 120, 820, .7); sweat(c, 360, 800, .6); },
  c => { room(c); amir(c, 270, 960, .8, 'wow', [[120, 760], [430, 760]]);                     // 4 #3 voice login -> 11 kg onions
    c.shape(R(640, 640, 900, 1060, 60), BLUE, { shade: BLUE_D, w: 7 }); c.shape(R(660, 650, 880, 700, 25), '#5fd4e8', { w: 5 });
    for (let k = 0; k < 3; k++) c.line([[930 + k * 30, 760 - k * 20], [960 + k * 30, 840], [930 + k * 30, 920 + k * 20]], 7, INK, false);
    c.shape(R(560, 1150, 960, 1500, 40), '#c9a46b', { shade: '#a8834f', w: 7 }); T(c, 'BAWANG', 760, 1300, 60, INK); T(c, '11 KG', 760, 1400, 80, RED);
    [[160, 1560], [290, 1610], [420, 1570], [520, 1650], [990, 1580], [880, 1650], [220, 1720], [370, 1740]].forEach(([ox, oy], k) => onion(c, ox, oy, .9 + (k % 3) * .1));
    sweat(c, 130, 640, .8); },
  c => { room(c, '#f7d9c4', '#e9c3a8', GREEN, GREEN_D);                                        // 5 #4 Kavi bodyguard, 3 days late
    c.shape(R(640, 330, 1010, 640, 14), '#ffffff', { w: 6 }); c.fill(R(640, 330, 1010, 400, 0), RED); T(c, 'NOV', 825, 385, 44, CREAM);
    for (let k = 0; k < 6; k++) { const gx = 690 + (k % 3) * 115, gy = 470 + Math.floor(k / 3) * 100; T(c, String(14 + k), gx, gy, 40, BLUE);
      if (k < 3) { c.line([[gx - 35, gy - 45], [gx + 35, gy + 10]], 8, RED); c.line([[gx + 35, gy - 45], [gx - 35, gy + 10]], 8, RED); } }
    kavi(c, 400, 960, 1, 'happy', [[230, 1250], [640, 820]]); phone(c, 600, 700, 760, 960, GREEN); T(c, 'otw', 680, 850, 46, CREAM);
    c.shape(R(310, 1080, 490, 1150, 10), RED, { w: 5 }); T(c, 'BODYGUARD', 400, 1130, 28, CREAM); c.sparkle(150, 560, 30); },
  c => { room(c, BLUE_D, '#121e2c', '#121e2c', '#0b131c');                                     // 6 #5 no password -> hacker gets Mak's call
    c.shape(R(160, 1120, 920, 1180, 10), WOOD_D, { w: 7 }); c.shape(R(250, 820, 830, 1130, 18), '#2b2b33', { w: 7 }); c.fill(R(275, 845, 805, 1100, 6), '#1f6b46');
    T(c, 'HACKED', 540, 1000, 80, '#7dff9b');
    c.shape(E(540, 560, 230, 250), '#2b2b33', { w: 7 }); c.fill(E(540, 590, 150, 165), '#0a0a0a');
    for (const sx of [-1, 1]) c.shape(E(540 + sx * 55, 570, 26, 14), '#7dff9b', { w: 2 }); c.line([[505, 670], [575, 660]], 7, '#7dff9b');
    phone(c, 760, 380, 960, 700, GREEN); T(c, 'MAK', 860, 520, 52, CREAM); c.shape(E(860, 620, 30, 30), '#5fd46a', { w: 5 });
    sweat(c, 330, 420, .9); sweat(c, 750, 360, .7); },
  c => { room(c, YEL, '#e9a33a', GREEN, GREEN_D); amir(c, 260, 1020, .85, 'wow', [[100, 780], [450, 800]]);  // 7 twist: Mak on TikTok
    phone(c, 520, 420, 1020, 1480, '#111111'); c.fill(R(560, 470, 980, 1430, 10), '#e76f9a');
    T(c, 'IT SUPPORT', 770, 780, 52, CREAM, INK, 5); T(c, 'PERCUMA', 770, 870, 74, YEL, INK, 5); T(c, 'DM je ya', 770, 960, 44, CREAM);
    heart(c, 930, 1120, 3.2); T(c, '2.1J', 930, 1230, 40, CREAM); heart(c, 640, 1260, 2); heart(c, 700, 1360, 1.5, '#ffffff');
    c.sparkle(520, 380, 34); c.sparkle(1030, 1520, 26); sweat(c, 470, 740, .8); },
  c => { room(c, '#bfe0d6', '#9ccbbd', BLUE, BLUE_D); amir(c, 270, 1040, .85, 'flat', [[110, 1280], [520, 1020]]);   // 8 999+ makcik DMs
    phone(c, 520, 480, 1020, 1480, '#ffffff');
    ['Mak Rosnah', 'Mak Jah', 'Kak Ton', 'Mak Limah', 'Cik Pah', 'Mak Esah'].forEach((n, k) => { const ry = 560 + k * 140;
      c.shape(E(600, ry + 50, 40, 40), k % 2 ? K_SKIN : SKIN, { w: 4 }); T(c, n, 800, ry + 45, 40, BLUE); T(c, 'password...', 790, ry + 90, 28, '#888899'); });
    c.shape(E(990, 470, 95, 60), RED, { w: 6 }); T(c, '999+', 990, 490, 50, CREAM); sweat(c, 120, 820, .8); },
];

// ---------- captions (start, end, text, style, y) styles: hook | tag | cap | bub | end
const CUTS = [0, 5, 12, 19.5, 27, 34.5, 42.5, 50, 58];
const CAPS = [
  [0.2, 5, 'POV: Password Mak\ndah jadi "AMIR".', 'hook', 200], [1.6, 5, 'Seminggu kemudian:', 'cap', 1480], [2.6, 5, 'Mak: "Amir, nama kamu tu\nhuruf besar ke kecik?"', 'bub', 1720],
  [5.2, 12, 'SOLUSI #1', 'tag', 150], [5.8, 12, 'Cipta jingle password.\n"M-A-K satu dua tigaaa~"', 'cap', 300], [8.0, 12, 'Mak: "Sedap! Mak dah\nnyanyi kat kenduri tadi."', 'bub', 1740], [10.4, 12, 'Satu kampung dah hafal.', 'cap', 1520],
  [12.2, 19.5, 'SOLUSI #2', 'tag', 150], [12.8, 19.5, 'Install password manager.\n1 password untuk semua.', 'cap', 300], [15.4, 19.5, 'Mak: "Password untuk app\npassword tu apa?"', 'bub', 1740], [17.6, 19.5, 'Inception.', 'cap', 1540],
  [19.7, 27, 'SOLUSI #3', 'tag', 150], [20.3, 27, 'Voice login.\nCakap je, terus masuk.', 'cap', 300], [22.4, 27, 'Mak: "BUKAK PESBUK!!"', 'bub', 1560], [24.4, 27, 'Asisten: "Memesan bawang\nbesar 11 kg..."', 'cap', 1760],
  [27.2, 34.5, 'SOLUSI #4', 'tag', 150], [27.8, 34.5, 'Upah Kavi jadi bodyguard\npassword 24 jam.', 'cap', 300], [29.6, 31.2, 'Kavi: "Otw!"', 'bub', 1600], [31.2, 34.5, '3 hari kemudian:', 'cap', 1560], [32.2, 34.5, 'Kavi: "Dah sampai.\nPassword apa eh?"', 'bub', 1770],
  [34.7, 42.5, 'SOLUSI #5 (FINAL)', 'tag', 150], [35.3, 42.5, 'Buang password terus.\nAuto log masuk.', 'cap', 300], [37.4, 42.5, 'Esok: akaun Mak kena hack.', 'cap', 1540], [39.4, 42.5, 'Hacker: "Bro... mak kau\ncall aku tanya password."', 'bub', 1740],
  [42.7, 50, '...eh jap.', 'cap', 200], [43.4, 46.2, 'Mak: "Takpe Amir. Mak dah\ntak main Facebook."', 'bub', 1720], [45.0, 50, 'Mak main TikTok\nsekarang.', 'hook', 340], [46.4, 50, 'Video Mak: "Anak mak\nreset password free."', 'bub', 1720],
  [50.2, 55.6, 'Esok pagi:', 'cap', 200], [50.8, 55.6, '999+ DM. Semua makcik.', 'hook', 330], [52.4, 55.6, 'Makcik Rosnah: "Amir,\npassword makcik apa ye?"', 'bub', 1740],
  [55.6, 58, 'SOLUSI TAK PERLU', 'end', 760], [56.2, 58, 'masalah kecik. solusi besar.\nfollow utk part 3.', 'cap', 1000],
];
const SHAKE = [[0.2, 0.8], [8.0, 8.5], [22.4, 23.2], [39.4, 40.0], [45.0, 45.6], [50.8, 51.5]];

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
  m.add('kampung_loop_20s', 0, .3, { loop: true });
  for (const t of CUTS.slice(1, -1)) m.add('whoosh', t - .15, .5);
  for (const [a, , , st] of CAPS) if (st === 'tag') m.add('slide_up', a, .45); else if (st === 'hook' || st === 'cap') m.add('pop', a, .35);
  m.add('record_scratch', .2, .9); m.add('blip_makcik', 2.6, .8, { dur: 1.8 });
  m.add('blip_amir', 5.9, .7, { dur: 1.6 }); m.add('blip_makcik', 8.0, .8, { dur: 1.6 }); m.add('cha_ching', 10.4, .5); m.add('sad_trombone', 10.9, .45);
  m.add('click', 13.0, .6); m.add('blip_makcik', 15.4, .8, { dur: 1.5 }); m.add('glitch', 17.0, .5); m.add('boom', 17.6, .55);
  m.add('ding', 20.4, .6); m.add('blip_makcik', 22.4, .95, { dur: 1.1 }); m.add('glitch', 23.4, .5); m.add('cha_ching', 24.4, .6); m.add('rimshot', 26.0, .8);
  m.add('blip_kavi', 29.6, .8, { dur: .8 }); m.add('crickets', 30.3, .5, { dur: .9 }); m.add('fwip', 31.2, .6); m.add('blip_kavi', 32.2, .8, { dur: 1.4 }); m.add('sad_trombone', 33.6, .45);
  m.add('click', 35.4, .6); m.add('glitch', 37.4, .7); m.add('blip_uk', 39.4, .8, { dur: 1.7 }); m.add('rimshot', 41.6, .8);
  m.add('record_scratch', 42.7, .9); m.add('blip_makcik', 43.4, .8, { dur: 1.5 }); m.add('boom', 45.0, .6); m.add('blip_makcik', 46.4, .8, { dur: 1.5 }); m.add('cha_ching', 48.2, .6);
  m.add('ding', 50.2, .5); for (let k = 0; k < 6; k++) m.add('pop', 50.9 + k * .18, .4); m.add('blip_makcik', 52.4, .8, { dur: 1.8 }); m.add('sad_trombone', 54.4, .55);
  m.add('cha_ching', 55.6, .7);
  m.write(path);
}

const pop = x => (x = Math.min(Math.max(x, 0), 1), x < 1 ? 1 + .18 * Math.sin(Math.PI * x) * (1 - x) : 1);
async function main() {
  fs.mkdirSync(`${HERE}/art`, { recursive: true });
  const ART = S.map((f, i) => [0, 1, 2].map(b => { const c = new Ctx(W, H, 80 + i, b); f(c); return c.img; }));
  ART.forEach((a, i) => { const im = a[0], ppm = Buffer.alloc(W * H * 3); for (let k = 0; k < W * H; k++) { ppm[k * 3] = im.d[k * 4]; ppm[k * 3 + 1] = im.d[k * 4 + 1]; ppm[k * 3 + 2] = im.d[k * 4 + 2]; }
    fs.writeFileSync(`${HERE}/art/s${i + 1}.ppm`, Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), ppm])); });
  if (process.argv[2] === 'stills') return;
  const CARDS = CAPS.map(([, , t, s]) => card(t, s));
  const wavp = `${HERE}/soundtrack.wav`; audio(wavp);
  const out = `${HERE}/ep008-password-mak-2.mp4`;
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
