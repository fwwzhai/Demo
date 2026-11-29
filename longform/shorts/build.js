// node build.js : for every short -> vo (python tts) must exist; writes <id>.timeline.json and <id>-video.mp4
const fs = require('fs'), D = __dirname, { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process');
require('../ink.js'); global.window = global; require('../ep001-rainforest/episode.js'); global.EP1 = EP; require('../ep002-tigers/episode.js'); global.EP2 = EP; require('../geo/world.js'); require('../geo/geo.js'); require('../geo/geoshorts.js'); require('./shorts.js');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const sh of SHORTS.filter(s => !process.env.ONLY || s.id.startsWith(process.env.ONLY))) {
    let t = 0; const tl = sh.rows.map((r, i) => { const v = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${D}/vo/${sh.id}_${String(i).padStart(2, '0')}.mp3`]).toString(); const d = v + (i === sh.rows.length - 1 ? 1.2 : .3); const o = { i, start: +t.toFixed(3), dur: +d.toFixed(3), vo: v }; t += d; return o; });
    fs.writeFileSync(`${D}/${sh.id}.timeline.json`, JSON.stringify(tl));
    await p.goto(`file://${D}/render.html?id=${sh.id}`); await p.waitForFunction('window.READY', null, { timeout: 60000 });
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', `${D}/${sh.id}-video.mp4`]);
    for (let k = 0; k < Math.ceil(t * 30); k++) { const u = await p.evaluate(tt => frameJpeg(tt), k / 30); if (!ff.stdin.write(Buffer.from(u.slice(23), 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log(sh.id, t.toFixed(1) + 's');
  }
  await b.close();
})();
