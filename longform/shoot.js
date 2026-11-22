// node longform/shoot.js <html> <outdir> : screenshots every .f element's SVG as PNG (element id = filename)
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [html, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('ERR', e.message));
  await p.goto('file://' + path.resolve(html)); await p.waitForFunction('window.READY'); await p.evaluate(() => document.fonts.ready);
  for (const el of await p.$$('.f')) { const id = await el.getAttribute('id'); await (await el.$('svg')).screenshot({ path: path.join(out, id + '.png') }); console.log(id); }
  await b.close();
})();
