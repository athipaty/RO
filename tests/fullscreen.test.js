// phones: joining offers full screen on a small card (v2.3.290: no longer a menu button) and Settings has it; the page can be
// added to the Home Screen
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 780, height: 390, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=full' + Date.now() + '&server=http://127.0.0.1:9');
    await page.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Wide'; document.getElementById('newBtn').click(); });
    await wait(1500); const ev = (f, ...a) => page.evaluate(f, ...a);
    const meta = await ev(() => ({ manifest: !!document.querySelector('link[rel="manifest"]'), apple: !!document.querySelector('meta[name="apple-mobile-web-app-capable"]'), icon: !!document.querySelector('link[rel="apple-touch-icon"]') }));
    t.ok(meta.manifest && meta.apple && meta.icon, 'the page can be added to the Home Screen (opens without the browser bar)');
    // (v2.3.307) not during a new player's first steps: it waits until they are done
    await wait(3000); const early = await ev(() => document.getElementById('fullAsk') && document.getElementById('fullAsk').classList.contains('show'));
    t.ok(!early, 'it is not offered during the first steps');
    // (v2.3.710) and only in a town with nobody targeted, never over a hunt
    await ev(() => { P.tut = 'done'; }); await wait(7000);
    const hunt = await ev(() => { const c = document.getElementById('fullAsk'); return !ZONES[zoneId].safe && !!c && c.classList.contains('show'); }); t.ok(!hunt, 'it does not cover the hunting ground');
    await ev(() => { enterZone('town'); P.target = null; }); await wait(3500);
    const card = await ev(() => { const c = document.getElementById('fullAsk'), b = c && c.querySelector('[data-fa="go"]'); if (!b || !c.classList.contains('show')) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    const inMenu = await ev(() => { document.getElementById('menuBtn').click(); const b = document.getElementById('mFull'); const v = !!(b && b.getClientRects().length); document.getElementById('menuBtn').click(); return v; });
    t.ok(card && !inMenu, 'joining offers full screen on a small card, and the menu has no Full screen button');
    await wait(400); if (card) await page.touchscreen.tap(card.x, card.y); await wait(600);
    t.ok(await ev(() => !!document.fullscreenElement && !document.getElementById('fullAsk').classList.contains('show')), 'its Full screen button goes full screen');
    const again = await ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); await document.exitFullscreen(); await w(300); const c = document.getElementById('fullAsk'); c.querySelector('[data-fa="never"]').click(); pqFullAsk(); return !c.classList.contains('show') && localStorage.getItem('sigil.fullNoAsk') === '1'; });
    t.ok(again, "\"Don't ask again\" stops the card");
    const s = await ev(() => { openPanel('settings'); const ok = !!panel.querySelector('[data-act="setfull"]'); closePanel(); return ok; });
    t.ok(s, 'Settings has a Full screen switch too');
    t.ok(errors.length === 0, 'no script errors' + errors.map(e => ': ' + e).join(''));
  } finally { await browser.close(); }
};
