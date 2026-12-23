// A tidier play screen (js/playtidy.js): nothing on top of the boss bar, whole counts, no box over another.
const { player, wait, newRoom } = require('./helpers');
const hit = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
module.exports = async t => {
  const g = await player('Tidy', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  const box = id => g.ev(id => { const e = document.getElementById(id); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom }; }, id);
  try {
    // a hero past the first minutes, so every button is there
    await g.ev(() => { P.lv = 45; P.tut = 'done'; P.gold = 5e4; S = computeStats(); }); await wait(1200);
    t.ok(await g.ev(() => !document.body.classList.contains('newbie') && !document.body.classList.contains('flCalm')), 'the whole play screen is showing');
    for (const w of [1180, 1280, 1366, 1536, 1920]) { await g.page.setViewport({ width: w, height: 768 }); await wait(500);
      const d = await box('dock'), h = await box('hotbar'), l = await box('log');
      t.ok(d && h && !hit(d, h) && !hit(l, h) && d.right <= w, `${w} px wide: menu, hotbar and chat do not touch ` + JSON.stringify([l, h, d])); }
    const rows = await g.ev(() => new Set([...document.querySelectorAll('#menu .dk')].filter(e => e.getClientRects().length).map(e => Math.round(e.getBoundingClientRect().top))).size);
    t.ok(rows === 2, 'the menu is two rows: ' + rows);
    await g.ev(() => { const p = document.createElement('button'); if (!document.getElementById('launchPill')) { p.id = 'launchPill'; p.textContent = 'x'; document.body.appendChild(p); } let b = document.getElementById('bossBar'); if (!b) { b = document.createElement('div'); b.id = 'bossBar'; b.textContent = 'Boss'; document.body.appendChild(b); } b.hidden = false; window.__bb = setInterval(() => { b.hidden = false; }, 20); });
    await wait(700); t.ok(!(await box('launchPill')) && !(await box('onlineBadge')), 'in a boss fight the gift button and the online badge step aside');
    await g.ev(() => { clearInterval(window.__bb); document.getElementById('bossBar').hidden = true; }); await wait(700);
    const back = await g.ev(() => ({ cls: document.body.className, b: getComputedStyle(document.getElementById('onlineBadge')).display, hid: document.getElementById('onlineBadge').hidden, bar: document.getElementById('bossBar').hidden, pill: getComputedStyle(document.getElementById('launchPill')).display }));
    t.ok(!/ptBoss/.test(back.cls) && back.b !== 'none', 'and come back afterwards ' + JSON.stringify(back));
    t.ok(await g.ev(() => { const r = NET.room; NET.room = NET.room || {}; document.getElementById('onlineBadge').click(); const h = document.getElementById('whoList').hidden; NET.room = r; return h; }), 'tapping the online badge does not list who is online');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
