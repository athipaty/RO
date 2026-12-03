// v2.3.5: on an upright phone the Auto button stays in one place (v2.3.2-v2.3.4 made it jump between two spots and blink).
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    for (const [w, h, n] of [[390, 844, 'upright'], [844, 390, 'sideways']]) { const p = await b.newPage();
      await p.setViewport({ width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
      await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
      await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Steady'; document.getElementById('newBtn').click(); }); await wait(3000);
      const spots = await p.evaluate(async () => { const seen = new Set(), e = document.getElementById('autoBtn'), t0 = performance.now();
        while (performance.now() - t0 < 2000) { const r = e.getBoundingClientRect(); seen.add(Math.round(r.left) + ',' + Math.round(r.top)); await new Promise(r => requestAnimationFrame(r)); }
        return [...seen]; });
      t.ok(spots.length === 1, `${n}: the Auto button stays in one place (${spots.join(' / ')})`); await p.close(); }
  } finally { await b.close(); }
};
