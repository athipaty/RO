// Auto-hunt Focus (v2.3.614): a choice on the Auto card opens a sheet of this area's monsters; auto-hunt goes for the
// picked ones first, fights the nearest monster when none of them is near, and always fights back a monster hitting you.
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Focuser', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      enterZone('meadow'); await sleep(300);
      for (const m of mobs) { m.d = { ...m.d, hp: 1e8, atk: 0, def: 0, aggro: false, spd: 0 }; m.hp = 1e8; }
      const ids = [...new Set(mobs.map(m => m.d.id))], a = ids[0], b = ids.find(i => i !== a);
      // one of each kind near the hero: the not-picked one closer
      const near = mobs.find(m => m.d.id === a), want = mobs.find(m => m.d.id === b);
      for (const m of mobs) if (m !== near && m !== want) m.x += 5000;
      P.x = near.x - 100; P.y = near.y; P.path = []; P.target = null; want.x = P.x + 300; want.y = P.y;
      // the choice is on the Auto card; the sheet lists this area's monsters
      document.body.classList.add('touchui'); /* the ring is for phones (v2.3.687) */ $('#autoBtn').click(); await sleep(500); const card = document.getElementById('autoPick'), fo = card.querySelector('.apFo');
      out.card = !!fo; fo.click(); await sleep(200);
      const sh = document.getElementById('afSheet');
      out.sheet = !sh.hidden && sh.querySelectorAll('.afM').length >= 2;
      sh.querySelector(`.afM[data-id="${b}"]`).click(); await sleep(50);
      out.saved = JSON.stringify(P.autoFocus[zoneId]) === JSON.stringify([b]) && SAVE_EXTRA.includes('autoFocus');
      sh.querySelector('[data-af="done"]').click(); await sleep(500);
      out.closed = sh.hidden && !card.hidden; // back on the Auto card to start the hunt
      card.querySelector('.apOpt[data-loot="1"]').click(); await sleep(300);
      // the picked monster is taken although the other one is closer
      for (let k = 0; k < 15 && P.target !== want; k++) await sleep(100);
      out.tookPicked = P.target === want;
      // a not-picked monster hitting you is fought back first
      near.state = 'chase'; near.lunge = now; near.x = P.x + 15; near.y = P.y;
      for (let k = 0; k < 15 && P.target !== near; k++) { near.lunge = now; await sleep(100); }
      out.fightBack = P.target === near;
      // with no picked monster near, the nearest one is fought as before
      near.state = 'idle'; near.lunge = -99; want.x += 5000; P.target = null; P.path = []; await sleep(800);
      out.fallback = P.target === near;
      P.auto = false; delete P.autoFocus[zoneId];
      return out; });
    t.ok(r.card, 'the Auto card has a Focus choice');
    t.ok(r.sheet, 'Focus opens a sheet with this area\'s monsters');
    t.ok(r.saved, 'a tapped monster is kept for this area and saved with the hero');
    t.ok(r.closed, 'Done goes back to the Auto card');
    t.ok(r.tookPicked, 'auto-hunt goes for the picked monster though another is closer');
    t.ok(r.fightBack, 'a monster that hits you is fought back first');
    t.ok(r.fallback, 'with no picked monster near, the nearest one is fought');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
