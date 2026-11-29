// node build.js [timeline|video] : timeline.json from VO durations, then Ken Burns render -> ep002-video.mp4 (silent)
const fs = require('fs'), path = require('path'), D = __dirname;
require('../ink.js'); require('./episode.js');
const step = process.argv[2] || 'all';
if (step === 'timeline' || step === 'all') {
  const dur = JSON.parse(fs.readFileSync(D + '/vo/durations.json')); let t = 0;
  const tl = EP.ROWS.map((r, i) => { const PAD = +(process.env.PAD || .45), d = Math.max(2.2, dur[i] + (r.sfx === 'whoosh' ? PAD + .3 : PAD)); const o = { i, start: +t.toFixed(3), dur: +d.toFixed(3), vo: dur[i], sfx: r.sfx || null, cam: r.cam || null }; t += d; return o; });
  fs.writeFileSync(D + '/timeline.json', JSON.stringify(tl, null, 0)); console.log('total', (t / 60).toFixed(2), 'min');
}
if (step === 'video' || step === 'all') (async () => {
  const { chromium } = require('playwright'), { spawn } = require('child_process');
  const tl = JSON.parse(fs.readFileSync(D + '/timeline.json')), T = tl.at(-1).start + tl.at(-1).dur, FPS = 24, N = Math.ceil(T * FPS);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + D + '/render.html?render=1'); await p.waitForFunction('window.READY', null, { timeout: 120000 });
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', D + '/ep002-video.mp4']);
  const t0 = Date.now();
  for (let k = 0; k < N; k++) {
    const u = await p.evaluate(t => frameJpeg(t), k / FPS), buf = Buffer.from(u.slice(23), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (k % 1200 === 0) console.log(k, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('video done', ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
