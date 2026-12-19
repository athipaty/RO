// v2.3.147 desktop: a closer camera on big screens (clicks still land where you point), at most 60 frames a second,
// menu buttons with their names and keys, the monster card on by default. Phones are untouched.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Desk', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9', camera: 'normal' });
  try {
    await g.page.setViewport({ width: 1536, height: 864 }); await wait(600);
    const z = await g.ev(() => ({ zoom: window.VZOOM, vw: VW, cw: cv.clientWidth, px: cv.width, dpr: DPR }));
    t.ok(z.zoom > 1.2 && Math.abs(z.vw * z.zoom - z.cw) < 1 && Math.abs(z.px - z.cw * z.dpr / z.zoom) < 2, 'on a computer the camera comes closer (the canvas keeps its full sharpness) ' + JSON.stringify(z));
    // a click lands on the world spot under the mouse
    const c = await g.ev(() => { const m = mobs.find(m => !m.dead); const p = proj(m.x, m.y), r = cv.getBoundingClientRect();
      const s = screenAt({ clientX: r.left + (p.x - camX) * r.width / VW, clientY: r.top + (p.y - camY) * r.height / VH });
      return { dx: Math.round(s.x - p.x), dy: Math.round(s.y - p.y) }; });
    t.ok(Math.abs(c.dx) <= 1 && Math.abs(c.dy) <= 1, 'clicking under the mouse finds the right spot in the world ' + JSON.stringify(c));
    // Settings > Camera: Wide shows the most (but no longer unlimited), Close is closer still
    const cam = await g.ev(async () => { const s = ms => new Promise(r => setTimeout(r, ms)); openPanel('settings'); await s(150);
      const has = !!document.querySelector('[data-act="setcam"][data-arg="wide"]') && !!document.querySelector('[data-act="setfps60"]');
      document.querySelector('[data-act="setcam"][data-arg="wide"]').click(); await s(100); const wide = window.VZOOM, vwW = VW;
      document.querySelector('[data-act="setcam"][data-arg="close"]').click(); await s(100); const close = window.VZOOM;
      const saved = JSON.parse(localStorage.getItem(SET_KEY)).camera; closePanel(); return { has, wide, vwW, close, saved }; });
    t.ok(cam.has && cam.wide > 1 && cam.wide < z.zoom && Math.abs(cam.vwW - 1000) < 2 && cam.close > z.zoom && cam.saved === 'close', 'Settings > Camera switches between Wide and closer views, and remembers it ' + JSON.stringify(cam));
    // (v2.3.402) a very wide window does not see further: it comes closer instead
    await g.ev(() => { SETS.camera = 'normal'; deskApplyZoom(); }); await g.page.setViewport({ width: 2560, height: 1080 }); await wait(400);
    const ultra = await g.ev(() => ({ vw: VW, vh: VH, zoom: window.VZOOM }));
    t.ok(ultra.vw <= 861 && ultra.vh <= 581, 'an ultrawide window shows no more of the world than the camera allows ' + JSON.stringify(ultra));
    await g.page.setViewport({ width: 1536, height: 864 }); await wait(400);
    // a phone never zooms
    const phone = await g.ev(() => { document.body.classList.add('touchui'); deskApplyZoom(); render(); const r = { zoom: window.VZOOM, vw: VW, cw: cv.clientWidth };
      document.body.classList.remove('touchui'); deskApplyZoom(); render(); return r; });
    // (user request: desktop and phone feel the same) a touch screen this big is a tablet: it comes closer, to about a phone's view
    t.ok(phone.zoom > 1.5 && phone.vw * (phone.vw * 864 / 1536) < 400000, 'a tablet-sized touch screen comes closer, to about a phone view ' + JSON.stringify(phone));
    await g.page.setViewport({ width: 844, height: 390 }); await wait(400);
    const small = await g.ev(() => { document.body.classList.add('touchui'); deskApplyZoom(); render(); const r = { zoom: window.VZOOM, vw: VW, cw: cv.clientWidth };
      document.body.classList.remove('touchui'); deskApplyZoom(); render(); return r; });
    t.ok(small.zoom === 1 && small.vw === small.cw, 'a phone keeps its own camera ' + JSON.stringify(small));
    // (v2.3.553) a phone never zooms, even when the page looks like a computer's (no touch layout yet, a wide page)
    const ph = await g.ev(() => { window.__deskPhone = true; document.body.classList.remove('touchui'); deskApplyZoom(); render(); const r = { zoom: window.VZOOM || 1, vw: VW, cw: cv.clientWidth };
      delete window.__deskPhone; deskApplyZoom(); render(); return r; });
    t.ok(ph.zoom === 1 && ph.vw === ph.cw, 'a phone never zooms the world, even with a desktop-sized page ' + JSON.stringify(ph));
    const dl = await g.ev(() => { const b = document.getElementById('onlineBadge'); for (let i = 0; i < 5; i++) b.click(); const e = document.getElementById('diagLine'), txt = e && !e.hidden ? e.textContent : '';
      if (e) e.click(); const l = document.getElementById('whoList'); if (l) l.hidden = true; return { txt, hid: !e || e.hidden }; });
    t.ok(/ z[\d.]+ dpr/.test(dl.txt) && dl.hid, 'five taps on the online badge show the screen readout, a tap hides it: ' + dl.txt);
    // (v2.3.552) a tablet's zoom follows the screen, not the page: the address bar sliding away (the page getting taller) leaves it
    await g.page.setViewport({ width: 1024, height: 1290 }); await wait(400);
    const bar = await g.ev(() => { window.__tabArea = 1024 * 1366 * .9; document.body.classList.add('touchui'); deskApplyZoom(); render(); return window.VZOOM; });
    await g.page.setViewport({ width: 1024, height: 1366 }); await wait(400);
    const bar2 = await g.ev(() => { document.body.classList.add('touchui'); deskApplyZoom(); render(); const z = window.VZOOM; delete window.__tabArea; document.body.classList.remove('touchui'); deskApplyZoom(); render(); return z; });
    t.ok(bar > 1.5 && bar === bar2, `a tablet keeps the same zoom when the address bar slides away (${bar} -> ${bar2})`);
    await g.page.setViewport({ width: 1536, height: 864 }); await wait(400);
    // at most 60 a second on a computer; idling at 30 only on battery; the setting turns the cap off
    const fr = await g.ev(() => { delete window.__pwrForce; const on = pwrOn(), plug = (PWR.onBatt = false, pwrIdleOk()), batt = (PWR.onBatt = true, pwrIdleOk()); PWR.onBatt = false;
      SETS.fps60 = false; const off = pwrOn(); delete SETS.fps60; return { on, plug, batt, off }; });
    t.ok(fr.on && !fr.plug && fr.batt && !fr.off, 'a computer draws at most 60 a second, idles at 30 only on battery, and Settings can lift the cap ' + JSON.stringify(fr));
    // menu buttons: name and key
    const dock = await g.ev(() => { const b = document.querySelector('#menu .dk[data-open="skills"]'); return { key: b.dataset.key, title: b.dataset.tip, label: getComputedStyle(b.querySelector('span')).display }; });
    t.ok(dock.key === 'K' && /Skills \(K\)/.test(dock.title) && dock.label !== 'none', 'menu buttons show their name and key on a wide screen ' + JSON.stringify(dock));
    // the monster card: on by default on a computer
    const card = await g.ev(async () => { delete SETS.targetBox; P.target = mobs.find(m => !m.dead); updateHud(); await new Promise(r => setTimeout(r, 50)); return !document.getElementById('target').hidden; });
    t.ok(card, 'the monster card shows your target on a computer');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
