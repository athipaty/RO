// v2.3.132: the open chat has a ✕ that closes it (phone: top right of the chat sheet; desktop: after Send).
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    for (const [w, h, n] of [[390, 844, 'upright phone'], [844, 390, 'sideways phone'], [1200, 800, 'desktop']]) { const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.setViewport(n === 'desktop' ? { width: w, height: h } : { width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
      await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
      await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Closer'; document.getElementById('newBtn').click(); }); await wait(3000);
      const r = await p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const x0 = document.getElementById('chatX'), hidden0 = !x0 || x0.hidden || !x0.offsetParent;
        openChat(); await w(400); const x = document.getElementById('chatX'); const rc = x.getBoundingClientRect(), hit = document.elementFromPoint(rc.left + rc.width / 2, rc.top + rc.height / 2);
        const lg = document.getElementById('log').getBoundingClientRect(), phone = document.body.classList.contains('touchui');
        const topRight = !phone || (Math.abs(rc.right - lg.right) < 20 && Math.abs(rc.top - lg.top) < 20);
        x.click(); await w(400); return { hidden0, shown: rc.width > 30, onTop: hit === x, topRight, closed: document.getElementById('chatbar').hidden, gone: x.hidden || !x.offsetParent }; });
      t.ok(r.hidden0 && r.shown && r.onTop, `${n}: the ✕ shows only while the chat is open, and nothing covers it`);
      t.ok(r.topRight, `${n}: it sits at the top right of the chat sheet (phones) or after Send (desktop)`);
      t.ok(r.closed && r.gone && !errs.length, `${n}: tapping it closes the chat ${errs.join(' ')}`); await p.close(); }
  } finally { await b.close(); }
};
