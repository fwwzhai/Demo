// EP007 Password Mak: EP004/006-style cartoon scenes + captions + SFX -> ep007-password-mak.mp4 (58 s, 24 fps, 1080x1920).
// node render.js            (dependency-free: tools/raster2d.js + ffmpeg)
// node render.js stills     (writes art/sN.ppm previews only)
// Mak stays off-screen (bubbles only): reusable Mak design not approved yet.
const fs = require('fs'), { spawn } = require('child_process');
const { Img, Ctx, FONT, INK, ellipse: E, rrect: R, place: P, mask, rasterize, paint, blit, Mix, rng } = require('../../tools/raster2d.js');
const HERE = __dirname, W = 1080, H = 1920, FPS = 24, DUR = 58;
const SKIN = '#f2c79c', SKIN_D = '#d9a274', HAIR = '#1e1a2b', OLIVE = '#7d8a4a', OLIVE_D = '#5f6b36', PANTS = '#263b55';
const CREAM = '#f4e9d8', CREAM_D = '#e0cfb4', GREEN = '#367c68', GREEN_D = '#28604f', YEL = '#f5b544', YEL_D = '#d99a2b', BLUE = '#263b55', BLUE_D = '#1a2a3e';
const RED = '#e76f51', RED_D = '#b3342a', SWEAT = '#8fd3f0', WOOD = '#b07a4f', WOOD_D = '#8a5a3c';

// ---------- set pieces (reused from EP006)
const room = (c, wall = CREAM, wall_d = CREAM_D, floor = GREEN, floor_d = GREEN_D, fy = 1500) => {
  c.fill(R(-40, -40, W + 40, fy + 10, 0), wall); c.fill(R(-40, fy * .82, W + 40, fy, 0), wall_d, .5);
  c.shape(R(-40, fy, W + 40, H + 40, 0), floor, { shade: floor_d, off: [0, 30] }); };
const sweat = (c, x, y, s = 1) => c.shape(P([[0, -40], [22, 0], [18, 22], [0, 32], [-18, 22], [-22, 0]], x, y, s), SWEAT, { w: 5 });
function amir(c, x, y, s = 1, mood = 'smile', hands = null, legs = true) {     // (x,y) = neck
  const u = p => P(p, x, y, s);
  if (legs) for (const dx of [-55, 55]) { c.shape(u(R(dx - 38, 300, dx + 38, 470, 16)), PANTS, { w: 6 }); c.shape(u(E(dx + Math.sign(dx) * 12, 480, 52, 24)), '#3a2e2a', { w: 6 }); }
  c.shape(u(R(-120, 0, 120, 330, 60)), OLIVE, { shade: OLIVE_D }); c.shape(u([[-40, 0], [0, 50], [40, 0]]), CREAM, { w: 5 });
  for (const hp of hands || [[x - 200 * s, y + 300 * s], [x + 200 * s, y + 300 * s]]) { const sx = hp[0] < x ? -1 : 1;
    c.arm([x + sx * 105 * s, y + 70 * s], hp, { bend: .2 * sx, w: 30 * s, hand: 34 * s, col: OLIVE, glove: SKIN }); }
  c.shape(u(E(0, -170, 175, 165)), SKIN, { shade: SKIN_D });
  const sp = [[-180, -170]]; for (let i = 0; i < 11; i++) sp.push([-180 + 36 * i, -300 - (i % 2 ? 60 : 0) + (i === 0 || i === 10 ? 25 : 0)]);
  sp.push([180, -170], [150, -230], [0, -255], [-150, -230]); c.shape(u(sp), HAIR, { w: 6 });
  c.face(x, y - 140 * s, 175 * s, mood);
  for (const gx of [-58, 58]) c.outline(u(E(gx, -160, 52, 50)), 7 * s); c.line(u([[-8, -165], [8, -165]]), 6 * s);
}
const phone = (c, x0, y0, x1, y1, screen) => { c.shape(R(x0, y0, x1, y1, 22), '#2b2b33', { w: 6 }); if (screen) c.fill(R(x0 + 18, y0 + 30, x1 - 18, y1 - 30, 10), screen); };
const T = (c, s, x, y, size, fill, depth = null, w = 0) => c.letter(s, x, y, size, { fill, depth, w });
function cat(c, x, y, col, name) {
  c.line([[x + 70, y + 60], [x + 130, y - 10], [x + 120, y - 70]], 14, INK, false);
  c.shape(E(x, y + 50, 90, 70), col, { w: 6 });
  for (const sx of [-1, 1]) c.shape([[x + sx * 60, y - 85], [x + sx * 50, y - 160], [x + sx * 10, y - 110]], col, { w: 6 });
  c.shape(E(x, y - 60, 75, 65), col, { w: 6 }); c.face(x, y - 55, 75, 'happy', true);
  c.shape(R(x - 85, y + 140, x + 85, y + 200, 12), '#ffffff', { w: 5 }); T(c, name, x, y + 186, 38, BLUE);
}

// ---------- scenes
const S = [
  c => { room(c); amir(c, 380, 960, 1, 'wow', [[230, 1240], [690, 1100]]);                      // 1 hook: Mak calls
    phone(c, 620, 800, 880, 1240, GREEN); T(c, 'MAK', 750, 960, 72, CREAM); T(c, 'memanggil...', 750, 1020, 30, CREAM);
    c.shape(E(750, 1130, 46, 46), '#5fd46a', { w: 6 }); sweat(c, 180, 700, .9); sweat(c, 560, 690, .8); },
  c => { room(c, '#bfe0d6', '#9ccbbd', BLUE, BLUE_D); amir(c, 300, 1000, .9, 'flat', [[160, 1260], [520, 1000]]);  // 2 reset, forgot again
    c.shape(R(540, 620, 1030, 1010, 24), '#ffffff', { shade: '#dcdbe3', off: [10, 10], w: 8 });
    T(c, 'PASSWORD', 785, 710, 48, BLUE); c.shape(R(590, 760, 980, 860, 12), CREAM, { w: 5 }); T(c, 'Mak123', 785, 835, 64, RED);
    c.shape(R(650, 900, 920, 975, 30), GREEN, { w: 5 }); T(c, 'RESET', 785, 955, 40, CREAM); sweat(c, 140, 720, .8); },
  c => { room(c); c.shape(R(470, 560, 1010, 920, 18), '#2b2b33', { w: 8 }); c.fill(R(500, 590, 980, 890, 8), '#4a6b8a');  // 3 #1 note on TV
    c.shape(R(720, 920, 760, 1000, 4), '#2b2b33', { w: 5 }); c.shape(R(620, 1000, 860, 1030, 8), '#2b2b33', { w: 5 });
    c.shape(P(R(-150, -95, 150, 95, 6), 740, 740, 1, -6), YEL, { shade: YEL_D, off: [6, 8], w: 6 }); T(c, 'PW: Mak123', 740, 758, 42, RED);
    c.shape(R(800, 1240, 960, 1480, 14), '#8c8c99', { w: 6 }); c.shape(E(880, 1225, 46, 38), YEL, { w: 5 }); c.line([[860, 1210], [895, 1240]], 5);
    amir(c, 260, 1010, .9, 'smile', [[140, 1270], [470, 790]]); c.sparkle(1000, 560, 30); },
  c => { room(c, '#f7d9c4', '#e9c3a8', GREEN, GREEN_D); amir(c, 540, 760, .75, 'wow', [[380, 900], [700, 900]]);  // 4 #2 cat names
    cat(c, 150, 1300, '#f39c4a', 'OYEN'); cat(c, 400, 1340, '#ffffff', 'COMOT'); cat(c, 660, 1300, '#e8d2b0', 'TOMPOK'); cat(c, 920, 1340, '#f39c4a', 'OYEN 2');
    sweat(c, 400, 520, .7); },
  c => { room(c, '#bfe0d6', '#9ccbbd', '#8c8c99', '#6f6f7c', 1450);                                 // 5 #3 tudung saji
    amir(c, 850, 760, .6, 'smile', [[700, 900], [990, 640]], false);
    for (const lx of [150, 930]) c.line([[lx, 1200], [lx, 1450]], 14, INK, false); c.shape(R(60, 1160, 1020, 1220, 12), WOOD, { shade: WOOD_D });
    const dome = []; for (let i = 0; i <= 40; i++) { const a = Math.PI + i / 40 * Math.PI; dome.push([540 + 380 * Math.cos(a), 1165 + 320 * Math.sin(a)]); }
    c.shape(dome, RED, { shade: RED_D, off: [12, 0] }); c.shape(E(540, 840, 40, 26), YEL, { w: 6 });
    for (const yy of [950, 1100]) c.line([[540 - 380 * Math.sqrt(1 - ((1165 - yy) / 320) ** 2), yy], [540 + 380 * Math.sqrt(1 - ((1165 - yy) / 320) ** 2), yy]], 6);
    T(c, 'Mak123', 540, 1065, 100, YEL, INK, 6); c.sparkle(150, 900, 34); c.sparkle(960, 1060, 26); },
  c => { room(c, BLUE, BLUE_D, '#1a2a3e', '#121e2c');                                             // 6 #4 Face ID vs bedak sejuk
    phone(c, 220, 480, 860, 1520, '#111111');
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.line([[540 + sx * 250, 720 * (sy < 0) + 1170 * (sy > 0) + 70 * -sy], [540 + sx * 250, 720 * (sy < 0) + 1170 * (sy > 0)], [540 + sx * 180, 720 * (sy < 0) + 1170 * (sy > 0)]], 10, RED, false);
    c.shape(E(540, 940, 190, 215), '#fbf7ee', { w: 7 }); const r = rng(9);
    for (let k = 0; k < 26; k++) { const a = r() * 6.28, d = Math.sqrt(r()) * .85; c.fill(E(540 + 190 * d * Math.cos(a), 940 + 215 * d * Math.sin(a), 9, 7), '#e3d8c3'); }
    c.face(540, 960, 190, 'flat', false); T(c, 'WAJAH TIDAK', 540, 1290, 56, RED); T(c, 'DIKENALI', 540, 1370, 56, RED); },
  c => { room(c, YEL, '#e9a33a', GREEN, GREEN_D); amir(c, 300, 1000, .9, 'wow', [[110, 760], [500, 780]]);   // 7 twist: Shopee remembered
    phone(c, 560, 560, 1010, 1420, '#ee4d2d'); T(c, '11.11', 785, 880, 130, CREAM, INK, 6); T(c, 'CHECKOUT', 785, 1000, 46, CREAM);
    c.shape(R(640, 1080, 930, 1180, 30), CREAM, { w: 5 }); T(c, 'BAYAR', 785, 1150, 48, RED);
    c.sparkle(560, 520, 36); c.sparkle(1010, 1460, 28); c.sparkle(130, 640, 24); sweat(c, 520, 720, .8); },
  c => { room(c, '#f7d9c4', '#e9c3a8', BLUE, BLUE_D); amir(c, 540, 1000, 1, 'flat');                  // 8 #5 password = own name
    c.shape(R(470, 1090, 610, 1170, 10), '#ffffff', { w: 5 }); T(c, 'AMIR', 540, 1150, 44, RED);
    c.shape(R(160, 580, 920, 700, 20), '#ffffff', { shade: '#dcdbe3', off: [8, 8], w: 7 }); T(c, 'PASSWORD: AMIR', 540, 662, 60, BLUE);
    c.sparkle(940, 560, 28); },
];

// ---------- captions (start, end, text, style, y) styles: hook | tag | cap | bub | end
const CUTS = [0, 5, 11.5, 19, 26.5, 34, 42, 49.5, 58];
const CAPS = [
  [0.2, 5, 'POV: Mak call.', 'hook', 230], [1.4, 5, 'Mak: "Amir, password\nFacebook mak apa ye?"', 'bub', 1700], [3.3, 5, 'Kali ke-47 bulan ni.', 'cap', 400],
  [5.2, 11.5, 'Dah reset.\nPassword baru: "Mak123"', 'cap', 260], [8.2, 11.5, 'Esok pagi:', 'cap', 1600], [9.0, 11.5, 'Mak: "Amir, password apa ye?"', 'bub', 1770],
  [11.7, 19, 'SOLUSI #1', 'tag', 150], [12.3, 19, 'Tulis besar-besar.\nTampal kat TV.', 'cap', 300], [15.4, 19, 'Mak: "Kertas kuning semak tu\nmak dah buang."', 'bub', 1740],
  [19.2, 26.5, 'SOLUSI #2', 'tag', 150], [19.8, 26.5, 'Password = nama kucing.\nMesti ingat.', 'cap', 300], [22.6, 26.5, 'Mak: "Kucing mana satu?"', 'cap', 1620], [24.2, 26.5, 'Oyen? Comot? Tompok?\nOyen 2?', 'bub', 1790],
  [26.7, 34, 'SOLUSI #3', 'tag', 150], [27.3, 34, 'Cetak password\natas tudung saji.', 'cap', 300], [29.6, 34, 'Mak: "Eh, lawanya!"', 'cap', 1600], [31.4, 34, '"Mak dah bagi kat\nMakcik Rosnah."', 'bub', 1780],
  [34.2, 42, 'SOLUSI #4 (FINAL)', 'tag', 150], [34.8, 42, 'Upgrade Face ID.\nTak payah ingat apa-apa.', 'cap', 300], [37.6, 42, 'Malam. Mak pakai bedak sejuk.', 'cap', 1640], [39.4, 42, '"Wajah tidak dikenali."', 'bub', 1790],
  [42.3, 49.5, '...eh jap.', 'cap', 230], [43.2, 49.5, 'Password Shopee?', 'hook', 380], [44.6, 49.5, 'Mak: "Ingat la.\n11.11 kan."', 'cap', 1560], [47.2, 49.5, 'Facebook: lupa.\nShopee: hafal.', 'hook', 1770],
  [49.7, 58, 'SOLUSI #5', 'tag', 150], [50.2, 58, 'Tukar password jadi\nnama anak sendiri.', 'cap', 360], [51.8, 55.6, 'Takkan lupa kan?', 'cap', 1540], [53.0, 55.6, 'Mak: "Haziq ke? Hafiz?\n...Oyen?"', 'bub', 1770],
  [55.6, 58, 'SOLUSI TAK PERLU', 'end', 760], [56.2, 58, 'masalah kecik. solusi besar.\nfollow utk lagi.', 'cap', 1000],
];
const SHAKE = [[0.2, 0.8], [9.0, 9.5], [39.4, 40.0], [43.2, 43.9], [53.0, 53.6]];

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
  m.add('record_scratch', .2, .9); m.add('blip_makcik', 1.4, .8, { dur: 1.7 });
  m.add('blip_amir', 5.3, .6, { dur: 1.2 }); m.add('blip_makcik', 9.0, .8, { dur: 1.3 }); m.add('crickets', 10.3, .5, { dur: 1.2 });
  m.add('ratchet', 12.4, .6); m.add('blip_makcik', 15.4, .8, { dur: 1.6 }); m.add('sad_trombone', 17.2, .45);
  m.add('boing', 20.0, .5); m.add('blip_makcik', 22.6, .8, { dur: 1 }); m.add('blip_makcik', 24.2, .8, { dur: 1.3 }); m.add('rimshot', 25.6, .8);
  m.add('ding', 27.4, .6); m.add('blip_makcik', 29.6, .8, { dur: .9 }); m.add('blip_makcik', 31.4, .8, { dur: 1.5 }); m.add('sad_trombone', 33.0, .45);
  m.add('cha_ching', 35.0, .5); m.add('fwip', 37.6, .6); m.add('glitch', 39.4, .7); m.add('crickets', 40.2, .6, { dur: 1.6 });
  m.add('record_scratch', 42.3, .9); m.add('blip_makcik', 44.6, .8, { dur: 1.3 }); m.add('cha_ching', 46.0, .7); m.add('boom', 47.2, .6); m.add('sad_trombone', 47.6, .6);
  m.add('whoosh', 50.2, .8); m.add('ding', 51.8, .5); m.add('blip_makcik', 53.0, .8, { dur: 2 }); m.add('rimshot', 54.9, .8);
  m.add('cha_ching', 55.6, .7);
  m.write(path);
}

const pop = x => (x = Math.min(Math.max(x, 0), 1), x < 1 ? 1 + .18 * Math.sin(Math.PI * x) * (1 - x) : 1);
async function main() {
  fs.mkdirSync(`${HERE}/art`, { recursive: true });
  const ART = S.map((f, i) => [0, 1, 2].map(b => { const c = new Ctx(W, H, 70 + i, b); f(c); return c.img; }));
  ART.forEach((a, i) => { const im = a[0], ppm = Buffer.alloc(W * H * 3); for (let k = 0; k < W * H; k++) { ppm[k * 3] = im.d[k * 4]; ppm[k * 3 + 1] = im.d[k * 4 + 1]; ppm[k * 3 + 2] = im.d[k * 4 + 2]; }
    fs.writeFileSync(`${HERE}/art/s${i + 1}.ppm`, Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), ppm])); });
  if (process.argv[2] === 'stills') return;
  const CARDS = CAPS.map(([, , t, s]) => card(t, s));
  const wavp = `${HERE}/soundtrack.wav`; audio(wavp);
  const out = `${HERE}/ep007-password-mak.mp4`;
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
    if (n % 480 === 0) console.log('frame', n);
  }
  ff.stdin.end(); await new Promise(res => ff.on('close', res)); console.log(out);
}
main();
