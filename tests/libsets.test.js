// The Library's Sets page on a sideways phone (v2.3.696): two columns like the other tabs, a whole set card in view
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Sets', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.ev(() => save()); await g.page.setViewport({ width: 844, height: 390, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await wait(2500);
    for (let i = 0, ok = 0; i < 60 && ok < 4; i++) { ok = await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|Continue/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).catch(() => false) ? ok + 1 : 0; await wait(250); }
    for (const sort of ['lv', 'abil']) {
      const r = await g.ev(async sort => { P.tut = 'done'; P.book = 1; if (zoneId !== 'capital') enterZone('capital'); { const o = Z.npcs.find(n => n.role === 'library'); P.x = o.x; P.y = o.y + 40; } openPanel('library'); PANEL_ACTS.cxtab('rcsets'); PANEL_ACTS.rclibsort(sort); await new Promise(r => setTimeout(r, 300)); const L = panel.querySelector('.pfl'), R = panel.querySelector('.pfr'), c = R && R.querySelector('.rcset'); if (!c) return { two: false };
        const l = L.getBoundingClientRect(), q = R.getBoundingClientRect(), b = c.getBoundingClientRect();
        return { two: panel.classList.contains('pftwo') && l.right <= q.left, card: b.top >= 0 && b.bottom <= innerHeight, sort: !!L.querySelector('.rcsort') && !R.querySelector('.rcsort'), tabs: [...L.querySelectorAll('.cxtabs button')].every(x => x.scrollWidth <= x.clientWidth + 1), side: L.scrollWidth <= L.clientWidth + 1, quote: !!L.querySelector('.say') }; }, sort);
      t.ok(Object.values(r).every(Boolean), `sorted by ${sort}: filters left, the first set whole on the right ` + JSON.stringify(r)); }
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
