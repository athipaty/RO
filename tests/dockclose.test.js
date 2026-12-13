// v2.3.6: with the menu card open, the first tap outside only closes it (the hero does not walk); ☰ shows ✕ while open.
// (v2.3.374) upright the hero now starts in Greenmoss Meadow beside a tree patch (taps on trees do not walk): tap the open path above the hero
// (v2.3.289) upright, the grouped menu (js/menusheet.js) reaches higher up the screen: the taps go above it
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    for (const [w, h, n] of [[390, 844, 'upright'], [844, 390, 'sideways']]) { const p = await b.newPage();
      await p.setViewport({ width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
      await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
      await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Dock'; document.getElementById('newBtn').click(); }); await wait(2500);
      await p.evaluate(() => { P.tut = 'done'; }); await wait(1500); await p.tap('#menuBtn'); await wait(300);
      const x = await p.evaluate(() => { const m = document.getElementById('menuBtn'); return document.getElementById('dock').classList.contains('open') && m.classList.contains('mopen') && getComputedStyle(m.querySelector('.mx')).display !== 'none'; });
      const a = await p.evaluate(() => [P.x, P.y]);
      await p.touchscreen.tap(Math.round(w * (w < h ? .55 : .3)), Math.round(h * (w < h ? .35 : .45))); await wait(900);
      const c = await p.evaluate(() => [P.x, P.y, document.getElementById('dock').classList.contains('open'), document.getElementById('menuBtn').classList.contains('mopen')]);
      await p.touchscreen.tap(Math.round(w * (w < h ? .55 : .3)), Math.round(h * (w < h ? .35 : .45))); await wait(900);
      const d = await p.evaluate(() => [P.x, P.y]);
      t.ok(x, `${n}: the open menu's button shows ✕`);
      t.ok(!c[2] && !c[3] && Math.hypot(c[0] - a[0], c[1] - a[1]) < 1, `${n}: the first tap outside only closes the menu (no walking)`);
      t.ok(Math.hypot(d[0] - c[0], d[1] - c[1]) > 3, `${n}: the next tap walks as usual`); await p.close(); }
  } finally { await b.close(); }
};
