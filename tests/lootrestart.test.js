// (v2.3.734) the server's loot still arrives after a server restart, when its events are counted from 1 again
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Looter', newRoom());
  try {
    const r = await g.ev(() => {
      enterZone('meadow'); const st = (dead) => mobs.map((m, i) => [Math.round(m.x), Math.round(m.y), 1000, i === 0 && dead ? 1 : 0]);
      const run = (m) => { netMobsMsg({ z: 'meadow', ...m }); syncMobs(NET.srv, .016); return loot.map(l => l.id).filter(Boolean); };
      const d = (i) => ({ i, k: 'd', m: 0, t: NET.myId, l: ['tuft'], g: 1 }), o = {};
      run({ mb: st(false), ev: [{ i: 5000, k: 'y', m: 1 }] }); loot.length = 0;
      o.usual = run({ mb: st(true), ev: [d(5001)], en: 1 }).length; o.twice = run({ mb: st(true), ev: [d(5001)] }).length;
      loot.length = 0; o.restart = run({ mb: st(false), ev: [] }).length; o.first = run({ mb: st(true), ev: [d(3)], en: 1 }).length; o.next = run({ mb: st(true), ev: [d(4)], en: 1 }).length; o.again = run({ mb: st(true), ev: [d(3), d(4)] }).length; return o;
    });
    t.ok(r.usual === 1, 'loot arrives'); t.ok(r.twice === 1, 'and only once'); t.ok(r.restart === 0, 'nothing by itself'); t.ok(r.first === 1, 'after a restart loot still arrives'); t.ok(r.next === 2, 'and the next'); t.ok(r.again === 2, 'nothing comes twice (' + JSON.stringify(r) + ')');
    t.ok(!g.page.errors.length, 'no page errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
