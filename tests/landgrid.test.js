// v2.3.156: a phone held sideways shows every hero slot as a 3x2 grid on the left; the name and looks move to the top of
// the right card (above Log in); turning upright puts everything back
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const pg = A.page; await pg.setViewport({ width: 844, height: 390, isMobile: true, hasTouch: true }); await new Promise(r => setTimeout(r, 1200));
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), q = id => document.getElementById(id), out = {};
      CS.sum = [{ name: 'Aria', lv: 42, cls: 'warden', look: lookFor('Aria') }, null, null, null, { name: 'Dov', lv: 9, cls: 'novice', look: lookFor('Dov') }, null];
      setSlot(0); refreshTitle(); await sleep(100);
      const tiles = [...document.querySelectorAll('#tcGrid .tcTile')];
      out.tiles = tiles.length; out.on = tiles.findIndex(b => b.classList.contains('on')); out.names = tiles.map(b => b.querySelector('b').textContent);
      out.land = q('title').classList.contains('tcLand'); out.bigHidden = getComputedStyle(document.querySelector('#title .t-cv')).display === 'none';
      { const del = q('slotDel').getBoundingClientRect(), t0 = tiles[0].getBoundingClientRect(); out.delIn = del.top >= t0.top && del.top < t0.top + 20 && del.right <= t0.right && del.right > t0.right - 20; }
      out.looksInPanel = !!document.querySelector('#title .t-panel #tcLooks #nameIn'); out.looksHiddenForHero = q('tcLooks').hidden;
      const lk = q('tcLooks').getBoundingClientRect().top, ac = q('acBar').getBoundingClientRect().top;
      tiles[1].click(); await sleep(400); out.picked = CS.slot; out.looksShown = !q('tcLooks').hidden && lk < q('acBar').getBoundingClientRect().top;
      { const b = q('lkRand').getBoundingClientRect(); out.rand = b.width > 0 && b.bottom <= innerHeight && (document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2) || document.body).closest('#lkRand') === q('lkRand'); }
      out.bigNew = q('title').classList.contains('tcLandNew') && document.querySelector('#title .t-cv').getBoundingClientRect().width > 180;
      const c = document.querySelector('#tcGrid .tcTile.on canvas'), d = c.getContext('2d').getImageData(0, 0, 240, 240).data; let ink = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) ink++; out.live = ink;
      return out; });
    t.ok(r.land && r.tiles === 6 && r.on === 0 && r.names[0] === 'Aria' && r.names[4] === 'Dov', `sideways: all six slots in a grid (${r.names.join(', ')})`);
    t.ok(r.delIn, 'the delete button sits on the top-right corner of the picked hero');
    t.ok(r.bigHidden, 'the big single hero picture is replaced by the grid');
    t.ok(r.looksInPanel && r.looksHiddenForHero, 'the name and looks sit in the right card (hidden while a saved hero is picked)');
    t.ok(r.picked === 1 && r.looksShown && r.live > 2000, `tapping an empty tile picks it, shows the looks above Log in, and the tile shows the live preview (${r.live})`);
    t.ok(r.bigNew, 'making a new hero sideways: the hero fills the left card, the slots become a strip');
    t.ok(r.rand, 'Surprise me shows on screen (not under the start button)');
    await pg.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true }); await new Promise(r => setTimeout(r, 500));
    const u = await A.ev(() => ({ land: document.getElementById('title').classList.contains('tcLand'), back: !!document.querySelector('#title .t-stage #nameIn') && !!document.querySelector('#title .t-stage #creator'),
      grid: document.getElementById('tcGrid').hidden, cv: getComputedStyle(document.querySelector('#title .t-cv')).display !== 'none', delTop: document.getElementById('slotDel').style.top, rand: (() => { const b = document.getElementById('lkRand'), st = document.querySelector('.tcRandRow .t-step'); return !!b.closest('.tcRandRow') && b.getBoundingClientRect().left >= st.getBoundingClientRect().right; })() }));
    t.ok(!u.land && u.back && u.grid && u.cv && !u.delTop && u.rand, 'upright again: the hero card, the name and the looks are back where they were; Surprise me sits on the Build row without overlapping');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
