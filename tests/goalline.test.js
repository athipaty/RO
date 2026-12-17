// v2.3.166: a phone held sideways shows the quest line on one line; (v2.3.485) on the left under the status box, so the top is free for buffs and the boss bar ("Ape Fur 0/6 · via Greenmoss Meadow")
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const pg = A.page; await pg.setViewport({ width: 1000, height: 455, isMobile: true, hasTouch: true }); await pg.reload(); await new Promise(r => setTimeout(r, 2500));
    await A.ev(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Liner'; document.getElementById('newBtn').click(); }); await new Promise(r => setTimeout(r, 1500));
    const r = await A.ev(async () => {
      P.tut = 'done'; document.body.classList.remove('newbie'); enterZone('town'); await new Promise(r => setTimeout(r, 800));
      goalWhat = () => ({ text: 'Ape Fur 0/6', zone: 'meadow' }); goalPoint = () => ({ x: 0, y: 0, gate: 'Greenmoss Meadow' }); goalChip();
      const el = document.getElementById('goalChip'), b = el.getBoundingClientRect(), gw = el.querySelector('.gw');
      const hits = [...document.querySelectorAll('#hud,#menuR>*')].filter(e => e.getClientRects().length).some(e => { const o = e.getBoundingClientRect(); return Math.min(o.right, b.right) - Math.max(o.left, b.left) > 2 && Math.min(o.bottom, b.bottom) - Math.max(o.top, b.top) > 2; });
      const hud = document.getElementById('hud').getBoundingClientRect(); return { h: b.height, left: Math.abs(b.left - hud.left) <= 2 && b.top > hud.bottom && b.top > 60, lx: b.left, ty: b.top, full: gw.scrollWidth <= gw.clientWidth + 1 && /Greenmoss Meadow/.test(gw.textContent), hits }; });
    t.ok(r.h <= 34, `one line (${Math.round(r.h)}px tall)`);
    t.ok(r.left, `v2.3.485: on the left under the status box, not at the top (${Math.round(r.lx)}, ${Math.round(r.ty)})`);
    t.ok(r.full, 'the whole "via Greenmoss Meadow" shows');
    t.ok(!r.hits, 'it covers neither the status box nor the round buttons');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
