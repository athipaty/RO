// (v1.99.3) every boss crowns an MVP: the hero who gets its drop sees a big "MVP!" sign
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Champ', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const id = Object.keys(MOBS).find(k => MOBS[k].boss && !MOBS[k].world), o = { id };
      const m = { d: MOBS[id], x: P.x + 20, y: P.y, hp: 1, myDmg: 50 }, f0 = fx.length;
      const ss = serverSim; serverSim = () => false; try { killMob(m); } finally { serverSim = ss; }
      o.sign = fx.slice(f0).some(f => f.txt === 'MVP!'); o.banner = document.querySelector('#zoneBanner b').textContent;
      const m2 = { d: MOBS[id], x: P.x, y: P.y, hp: 1 }, f1 = fx.length; serverLoot(m2, { l: [] }); o.server = fx.slice(f1).some(f => f.txt === 'MVP!');
      const m3 = { d: Object.values(MOBS).find(d => !d.boss && !d.world), x: P.x, y: P.y, hp: 1, myDmg: 5 }, f2 = fx.length;
      serverSim = () => false; try { killMob(m3); } finally { serverSim = ss; } o.normal = fx.slice(f2).some(f => f.txt === 'MVP!'); return o; });
    t.ok(r.sign && r.banner === 'MVP!', `beating a boss alone shows the MVP sign (${JSON.stringify(r)})`);
    t.ok(r.server, 'when the server gives you the boss drop, you are its MVP');
    t.ok(!r.normal, 'ordinary monsters give no MVP sign');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
