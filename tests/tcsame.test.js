// v2.3.173: on an upright phone, the slot arrows, the hero and the dots stay in the same place whether the slot holds a
// played hero or is empty (making a new one), so tapping through the slots never lands on something else
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await A.page.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await A.page.reload(); await new Promise(r => setTimeout(r, 2500));
    await A.ev(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Samey'; document.getElementById('newBtn').click(); }); await new Promise(r => setTimeout(r, 1500));
    await A.ev(() => save(true)); await A.page.reload(); await new Promise(r => setTimeout(r, 2500));
    const pos = () => A.ev(() => { const R = s => { const b = document.querySelector(s).getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width)]; };
      return { isNew: document.getElementById('title').classList.contains('tcNew'), p: [R('#slotPrev'), R('#slotNext'), R('#title .t-stage>.t-cv'), R('#slotDots')] }; });
    const a = await pos(); await A.ev(() => document.getElementById('slotNext').click()); await new Promise(r => setTimeout(r, 1600)); const b = await pos();
    t.ok(!a.isNew && b.isNew, 'stepped from a played hero to an empty slot');
    t.ok(a.p.every((r, i) => r.every((v, j) => Math.abs(v - b.p[i][j]) <= 2)), `arrows, hero and dots do not move (${JSON.stringify(a.p)} vs ${JSON.stringify(b.p)})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
