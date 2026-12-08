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
      const tap = async (x, y) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await wait(60); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(350); };
      const box = () => p.evaluate(() => { const c = document.getElementById('hotInfo'), bg = document.getElementById('hotInfoBg'); if (!c || c.hidden) return null; const r = c.getBoundingClientRect();
        const x = c.querySelector('.hix'), xr = x && x.getBoundingClientRect();
        return { cx: r.left + r.width / 2 - innerWidth / 2, cy: r.top + r.height / 2 - innerHeight / 2, veil: !!bg && !bg.hidden && getComputedStyle(bg).backgroundColor, x: xr ? { x: xr.left + xr.width / 2, y: xr.top + xr.height / 2, right: innerWidth - xr.right, top: xr.top - r.top } : null }; });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp }); await wait(800);
        const txt = await card(); if (SHOT) await p.screenshot({ path: SHOT + '/hotinfo-phone.png' });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(400);
        const cast = await p.evaluate(() => (P.cd.firstaid || 0) > now);
        t.ok(txt && /First Aid/.test(txt) && /SP/.test(txt) && /Heal/.test(txt), `phone: holding the button shows what it does (${(txt || '').replace(/\n/g, ' | ')})`);
        t.ok(!cast, 'phone: letting go after reading does not cast it');
        const bx = await box();
        t.ok(bx && Math.abs(bx.cx) < 3 && Math.abs(bx.cy) < 3 && bx.veil, `phone: the card sits in the middle of the screen over a dark veil (${JSON.stringify(bx)})`);
        t.ok(bx && bx.x && bx.x.top < 20, 'phone: it has a ✕ at its top right');
        await wait(2500); t.ok(!!(await card()), 'phone: it stays open until you close it');
        await tap(20, 20); const afterVeil = await p.evaluate(() => ({ open: !!document.getElementById('hotInfo') && !document.getElementById('hotInfo').hidden, moved: !!P.dest || !!P.walkTo }));
        t.ok(!afterVeil.open, 'phone: a tap outside the card closes it');
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp }); await wait(800); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(400);
        const bx2 = await box(); if (bx2 && bx2.x) await tap(bx2.x.x, bx2.x.y);
        t.ok(bx2 && !(await card()), 'phone: its ✕ closes it too');
        await p.evaluate(() => { P.cd = {}; P.casting = null; });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp }); await wait(80); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(500);
        const cast2 = await p.evaluate(() => (P.cd.firstaid || 0) > now || P.casting);
        t.ok(cast2 && !(await card()), 'phone: a quick tap still casts, with no card');
        // the hotbar editor: hold a skill in the list
        const ep = await p.evaluate(() => { P.cls = 'warden'; P.skills.cleave = 3; openPanel('hotbar'); const el = document.querySelector('#panel .hbp[data-bar="s:cleave"]'); if (!el) return null; el.scrollIntoView({ block: 'center', behavior: 'instant' }); return { bar: JSON.stringify(getBar()) }; });
        if (ep) { await wait(600); Object.assign(ep, await p.evaluate(() => { const r = document.querySelector('#panel .hbp[data-bar="s:cleave"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })); }
        if (!ep) t.ok(false, 'editor: Cleave is in the list'); else {
          await wait(300); const ept = [{ x: ep.x, y: ep.y }];
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: ept }); await wait(800); const et = await card(); if (SHOT) await p.screenshot({ path: SHOT + '/hotinfo-editor.png' });
          const onTop = await p.evaluate(() => { const c = document.getElementById('hotInfo'), r = c.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + 8); return !!e && c.contains(e) || getComputedStyle(c).pointerEvents === 'none'; });
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(400);
          const same = await p.evaluate(b0 => JSON.stringify(getBar()) === b0, ep.bar); await tap(20, 20);
          t.ok(et && /Cleave/.test(et) && /SP/.test(et), `editor: holding a skill in the list shows what it does (${(et || '').replace(/\n/g, ' | ')})`);
          t.ok(same, 'editor: letting go after reading does not put it on the bar');
          const sp = await p.evaluate(() => { const el = document.querySelector('#panel .hbs[data-arg="0"]'); const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [sp] }); await wait(800); const st = await card();
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(300);
          t.ok(st && /First Aid/.test(st), 'editor: holding a slot at the top shows what is in it');
          await tap(20, 20); t.ok(await p.evaluate(() => panelKind === 'hotbar' && !document.getElementById('panel').hidden), 'editor: closing the card leaves the editor open'); const ep2 = await p.evaluate(() => { const r = document.querySelector('#panel .hbp[data-bar="s:cleave"]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [ep2] }); await wait(80); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(400);
          t.ok(await p.evaluate(() => getBar().some(e => e && e.s === 'cleave')), 'editor: a quick tap still puts it on the bar'); }
      } else {
        await p.mouse.move(pos.x, pos.y); await wait(700); const txt = await card(); if (SHOT) await p.screenshot({ path: SHOT + '/hotinfo-desk.png' });
        t.ok(txt && /First Aid/.test(txt), `desktop: resting the mouse shows what it does`);
        await p.mouse.move(600, 300); await wait(300); t.ok(!(await card()), 'desktop: moving away hides it');
      }
      t.ok(!errs.length, `${n}: no script errors ${errs.join(' ')}`); await p.close(); }
  } finally { await b.close(); }
};
