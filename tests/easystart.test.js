// (v2.3.667) only the weakest monster appears round the spot where new heroes start
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Easy', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { const E = EASY_START.meadow, near = {}, all = {}; let den = 0;
      for (let k = 0; k < 40; k++) { enterZone('meadow'); for (const m of mobs) { const id = m.d.id; all[id] = (all[id] || 0) + 1; if (Math.hypot(m.x - E.x, m.y - E.y) < E.r) near[id] = (near[id] || 0) + 1; } }
      const sp = getZone('meadow').spawn; enterZone('woods'); const woods = mobs.length;
      return { near, all, off: Math.hypot(sp.x - E.x, sp.y - E.y), woods, hp: MOBS.hopper.hp }; });
    t.ok(Object.keys(r.near).join() === 'sproutling', 'only sproutlings near the start: ' + JSON.stringify(r.near));
    t.ok(r.near.sproutling / 40 > 7 && r.near.sproutling < r.all.sproutling, 'plenty near, some elsewhere: ' + (r.near.sproutling / 40).toFixed(1) + ' of 16');
    t.ok(r.all.hopper === 14 * 40 && r.all.mossbug === 9 * 40, 'as many monsters as before in the region');
    t.ok(r.off < 40, 'the safe spot is where heroes start (' + r.off + ')');
    t.ok(r.woods > 0, 'other regions still fill up');
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
