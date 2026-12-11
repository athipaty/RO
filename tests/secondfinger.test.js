// (v1.95.0) phones: while one thumb holds the joystick, a second finger can tap the shortcut page button and Ride;
// and the hotbar editor sets the cast level of the selected skill slot
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 390, height: 780, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=fing' + Date.now() + '&server=http://127.0.0.1:9');
    await page.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Thumbs'; document.getElementById('newBtn').click(); });
    await wait(1500); const ev = (f, ...a) => page.evaluate(f, ...a);
    await ev(async () => { P.lv = 20; P.mounts = ['hopper']; enterZone('meadow'); await new Promise(r => setTimeout(r, 2600)); });
    const cdp = await page.target().createCDPSession();
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(p => ({ radiusX: 4, radiusY: 4, force: 1, ...p })) });
    const mid = sel => ev(s => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
    // thumb on the game, dragged into a walk
    const J0 = { x: 80, y: 420, id: 1 }, J1 = { x: 80, y: 360, id: 1 };
    await touch('touchStart', [J0]); for (let k = 1; k <= 4; k++) await touch('touchMove', [{ x: 80, y: 420 - k * 15, id: 1 }]); await wait(150);
    t.ok(await ev(() => JOY.on), 'the joystick is held');
    const secondTap = async sel => { const p = await mid(sel); const F = { x: p.x, y: p.y, id: secondTap.n = (secondTap.n || 1) + 1 };
      await touch('touchStart', [J1, F]); await wait(60); await touch('touchEnd', [F]); await wait(300); };
    const p0 = await ev(() => HP.page);
    await secondTap('#hotPage');
    t.ok(await ev(p => HP.page === (p + 1) % 3, p0), 'a second finger on the page button switches the shortcut page while walking');
    await secondTap('#rideBtn');
    t.ok(await ev(() => !!P.riding && JOY.on), 'a second finger on Ride gets you in the saddle while walking');
    // (v2.3.186) the minimap pill opens and closes the map while walking
    const m0 = await ev(() => document.getElementById('minibox').classList.contains('pmap'));
    await secondTap('#zName');
    const m1 = await ev(() => document.getElementById('minibox').classList.contains('pmap'));
    await secondTap('#zName');
    const m2 = await ev(() => document.getElementById('minibox').classList.contains('pmap'));
    t.ok(m1 !== m0 && m2 === m0 && await ev(() => JOY.on), `a second finger on the minimap pill opens and closes the map while walking (${m0} → ${m1} → ${m2})`);
    // (v2.3.304) a second finger on Auto while auto-hunting just stops it (it used to be pressed twice: off, then the Auto choices)
    await ev(() => { P.auto = true; document.getElementById('autoBtn').classList.add('on'); });
    await secondTap('#autoBtn'); await wait(400);
    const au = await ev(() => ({ auto: !!P.auto, card: !document.getElementById('autoPick').hidden }));
    t.ok(!au.auto && !au.card, `a second finger on Auto stops auto-hunt without opening the choices (${JSON.stringify(au)})`);
    await touch('touchEnd', [J1]); await wait(200);
    // cast level in the hotbar editor
    const lv = await ev(() => { HP.page = 0; P.skills.firstaid = 5; delete (P.useLv || {}).firstaid; barSet(0, { s: 'firstaid' }); barSel = 0; openPanel('hotbar');
      const box = panel.querySelector('.hblv'), minus = () => panel.querySelector('.hblv [data-act="castlv"][data-arg="firstaid:-1"]');
      if (box) { minus().click(); minus().click(); }
      return { box: !!box, cast: castLv('firstaid'), again: !!panel.querySelector('.hblv .castlv .low') }; });
    t.ok(lv.box && lv.cast === 3 && lv.again, `the hotbar editor lowers the selected skill's cast level (${JSON.stringify(lv)})`);
    t.ok(errors.length === 0, 'no script errors' + errors.map(e => ': ' + e).join(''));
  } finally { await browser.close(); }
};
