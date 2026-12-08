// v2.3.135: hold a hotbar button (phone) or rest the mouse on it (desktop) to see what it does, without casting it.
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
const SHOT = process.env.SHOT_DIR;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    for (const [w, h, n] of [[390, 844, 'phone'], [1200, 800, 'desktop']]) { const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.setViewport(n === 'desktop' ? { width: w, height: h } : { width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
      await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
      await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Reader'; document.getElementById('newBtn').click(); }); await wait(3000);
      // First Aid (a heal) on slot 1, hurt so a cast would show
      const pos = await p.evaluate(() => { P.skills.firstaid = 3; P.hot = ['firstaid', null, null, null]; document.getElementById('hotbar')._sig = ''; rebuildHotbar();
        const el = [...document.querySelectorAll('#hotbar .slot')].find(e => e._slot && e._slot.skill === 'firstaid'); if (!el) return null; P.hp = 50; P.sp = P.maxsp || 50; P.cd = {};
        const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      if (!pos) { t.ok(false, `${n}: First Aid on the bar`); await p.close(); continue; }
      const card = () => p.evaluate(() => { const c = document.getElementById('hotInfo'); return c && !c.hidden ? c.innerText : null; });
      if (n === 'phone') {
        const cdp = await p.target().createCDPSession(); const tp = [{ x: pos.x, y: pos.y }];
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp }); await wait(800);
        const txt = await card(); if (SHOT) await p.screenshot({ path: SHOT + '/hotinfo-phone.png' });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(400);
        const cast = await p.evaluate(() => (P.cd.firstaid || 0) > now);
        t.ok(txt && /First Aid/.test(txt) && /SP/.test(txt) && /Heal/.test(txt), `phone: holding the button shows what it does (${(txt || '').replace(/\n/g, ' | ')})`);
        t.ok(!cast, 'phone: letting go after reading does not cast it');
        await wait(2000); t.ok(!(await card()), 'phone: the card goes away by itself');
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp }); await wait(80); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(500);
        const cast2 = await p.evaluate(() => (P.cd.firstaid || 0) > now || P.casting);
        t.ok(cast2 && !(await card()), 'phone: a quick tap still casts, with no card');
      } else {
        await p.mouse.move(pos.x, pos.y); await wait(700); const txt = await card(); if (SHOT) await p.screenshot({ path: SHOT + '/hotinfo-desk.png' });
        t.ok(txt && /First Aid/.test(txt), `desktop: resting the mouse shows what it does`);
        await p.mouse.move(600, 300); await wait(300); t.ok(!(await card()), 'desktop: moving away hides it');
      }
      t.ok(!errs.length, `${n}: no script errors ${errs.join(' ')}`); await p.close(); }
  } finally { await b.close(); }
};
