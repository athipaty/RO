// v2.3.189: opened inside Messenger / Facebook / LINE, the game offers to open in the phone's real browser
const pptr = require('puppeteer-core');
const { BROWSER } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html'));
const UA = {
  iosMessenger: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/MessengerForiOS;FBAV/450.0;FBBV/1;FBDV/iPhone14,5]',
  androidFb: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/460.0.0.0;]',
  line: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36 Line/14.5.0',
  chrome: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36' };
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const look = async (ua, q = '') => { const page = await browser.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
      await page.setUserAgent(ua); await page.setViewport({ width: 390, height: 780, isMobile: true, hasTouch: true });
      await page.goto(GAME + '?server=http://127.0.0.1:9' + q); await new Promise(r => setTimeout(r, 1500));
      const r = await page.evaluate(() => { const c = document.getElementById('inappCard');
        return { app: INAPP.app, card: !!c, open: !!(c && c.querySelector('.iago')), steps: !!(c && /•••/.test(c.textContent) && c.querySelector('.iacp')), url: inappUrl() }; });
      await page.close(); return { ...r, errs }; };
    const a = await look(UA.iosMessenger);
    t.ok(a.app === 'Messenger' && a.card && a.steps && !a.open, 'iPhone Messenger: a card with the two taps to open in Safari');
    const b = await look(UA.androidFb);
    t.ok(b.app === 'Facebook' && b.card && b.open && /^intent:\/\/.*package=com\.android\.chrome/.test(b.url || ''), 'Android Facebook: an Open in browser button that hands the page to Chrome');
    const c = await look(UA.line, '&openExternalBrowser=1');
    t.ok(c.app === 'LINE' && /openExternalBrowser=1/.test(c.url || ''), 'LINE: asks LINE to open the phone browser');
    const d = await look(UA.chrome);
    t.ok(!d.app && !d.card, 'a normal browser shows nothing');
    t.ok(![a, b, c, d].some(x => x.errs.length), 'no script errors');
  } finally { await browser.close(); }
};
