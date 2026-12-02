// v2.1.1 boss fights felt laggy: a walking monster keeps going through a late server update (no freeze), and the
// optional lag meter (Settings) shows fps, ping and update age.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Laggy', newRoom(), { server: 'http://127.0.0.1:9', zone: 'meadow' });
  try {
    await wait(1500);
    const ex = await g.ev(() => {
      const m = mobs.find(x => !x.dead), i = mobs.indexOf(m); const st = (x, y, mv) => [Math.round(x), Math.round(y), 1000, mv ? 2 : 0];
      // an open direction for 150 px
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]], open = d => [30, 60, 90, 120, 150].every(s => !blockedT(Math.floor((m.x + d[0] * s) / TILE), Math.floor((m.y + d[1] * s) / TILE)));
      const d = dirs.find(open); if (!d) return { skip: true };
      const x0 = m.x, y0 = m.y, mb = () => mobs.map(o => [Math.round(o.x), Math.round(o.y), 1000, 0]);
      // two updates 0.1 s apart: walking 10 px per 0.1 s (100 px/s)
      let a = mb(); a[i] = st(x0, y0, 1); syncMobs({ mb: a, at: now - .7 }, 0);
      let b = mb(); b[i] = st(x0 + d[0] * 10, y0 + d[1] * 10, 1); const host = { mb: b, at: now - .6 }; for (let k = 0; k < 20; k++) syncMobs(host, .05);
      const went = (m.x - x0) * d[0] + (m.y - y0) * d[1];
      // a monster standing still does not drift
      const y = mb(); y[i] = st(x0, y0, 0); const h2 = { mb: y, at: now - .6 }; syncMobs(h2, 0); for (let k = 0; k < 20; k++) syncMobs(h2, .05);
      const still = Math.hypot(m.x - x0, m.y - y0);
      return { went: Math.round(went), still: Math.round(still) };
    });
    t.ok(ex.skip || (ex.went > 40 && ex.went < 75), 'a walking monster keeps walking while the next server update is late (moved ' + ex.went + ' px, the last update said 10) ' + JSON.stringify(ex));
    t.ok(ex.skip || ex.still < 3, 'a monster standing still stays put');
    const lm = await g.ev(async () => { SETS.lagMeter = false; openPanel('settings'); const btn = panel.querySelector('[data-act="setlag"]'); btn.click(); await new Promise(r => setTimeout(r, 600));
      const el = document.getElementById('lagMeter'), on = !!el && !el.hidden && /fps/.test(el.textContent) && /upd/.test(el.textContent);
      panel.querySelector('[data-act="setlag"]').click(); await new Promise(r => setTimeout(r, 400)); const off = el.hidden; closePanel(); return { on, off, txt: el.textContent }; });
    t.ok(lm.on && lm.off, 'Settings → Lag meter shows fps, ping and update age at the top, and hides again ' + JSON.stringify(lm));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
