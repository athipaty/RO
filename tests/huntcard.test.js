// The auto-hunt summary card on phones (upright and sideways) sits clear of the status box, buttons and tip card
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => { const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try { for (const [w, h, lab] of [[390, 844, 'upright'], [360, 740, 'small upright'], [844, 390, 'sideways']]) { const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=hc' + Date.now() + '&server=http://127.0.0.1:9');
    await page.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Hunter'; document.getElementById('newBtn').click(); }); await wait(2500);
    await page.evaluate(() => { enterZone('meadow'); HUNT.on = true; huntReset(); HUNT.kills = 1042; HUNT.exp = 1212345; ['pelt', 'sap', 'red', 'club', 'jelly'].forEach(i => ITEMS[i] && HUNT.items.set(i, 3)); HUNT.on = false; huntCard('Auto-hunt summary'); });
    let r = null; for (let k = 0; k < 24 && !r; k++) { await wait(500); r = await page.evaluate(() => { const H = document.getElementById('huntCard'); if (!H.classList.contains('show')) return null; const hc = H.getBoundingClientRect(), hits = [];
      for (const e of document.body.querySelectorAll('*')) { const s = getComputedStyle(e); if (s.position !== 'fixed' || s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0 || ['huntCard', 'cv', 'zoneBanner'].includes(e.id) || e.closest('#huntCard')) continue; const q = e.getBoundingClientRect(); if (q.width < 3 || q.height < 3 || q.width >= innerWidth * .95) continue;
        if (Math.min(q.right, hc.right) - Math.max(q.left, hc.left) > 2 && Math.min(q.bottom, hc.bottom) - Math.max(q.top, hc.top) > 2) { if (e.id === 'fullAsk' || e.closest('#fullAsk')) continue; hits.push(e.id || e.className); } }
      return { inside: hc.left >= 0 && hc.right <= innerWidth, hits }; }); }
    t.ok(r && r.inside && !r.hits.length, `${lab}: the hunt summary fits on screen and covers nothing ` + JSON.stringify(r));
    t.ok(!errors.length, `${lab}: no script errors` + errors.map(e => ': ' + e).join('')); await page.close(); } } finally { await browser.close(); } };
