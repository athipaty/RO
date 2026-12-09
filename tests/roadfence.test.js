// v2.3.169: the roads to Aurelmark in the regions beside it (Old Orchard, Goldleaf Downs) are fenced for their last stretch
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Fency', newRoom(), { zone: 'orchard', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}; P.tut = 'done'; P.lv = 30;
      for (const z of ['orchard', 'downs', 'meadow']) { enterZone(z); await sleep(400);
        const f = Z.fence || [], pt = Z.portals.find(p => p.to === 'capital');
        out[z] = { n: f.length, blocked: f.every(([x, y]) => BLOCK[Z.t[y * Z.w + x]]), objs: Z.objs.filter(o => o.kind === 'fence').length,
          ends: f.filter(q => q[2]).length, reach: pt ? !!Z.reach[Math.floor(pt.y / TILE) * Z.w + Math.floor(pt.x / TILE)] : null }; }
      return out; });
    for (const z of ['orchard', 'downs']) { const o = r[z];
      t.ok(o.n >= 20 && o.blocked && o.objs === o.n, `${z}: ${o.n} fence tiles beside the road, solid and drawn`);
      t.ok(o.ends === 2 && o.reach, `${z}: lantern posts at the gate and the gate still reachable`); }
    t.ok(r.meadow.n === 0, 'a region that does not lead to Aurelmark has no fence');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
