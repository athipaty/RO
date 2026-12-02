// Monster status you can see: stunned / frozen / slowed / weakened monsters show badges with seconds left, on top of everything
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Stunner', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(async () => { const m = mobs.find(x => !x.dead); m.x = P.x + 60; m.y = P.y; m.d.aggro = false;
      ailMob(m, 'stun', 5); m.slowUntil = now + 4; curseFrail(m, .2, 6);
      const k = mobStatus(m).map(x => x[0]).join(','); let n = 0, nd = 0; const o = mobStatusBadges, od = drawFx; mobStatusBadges = function () { n++; return o.apply(this, arguments); }; drawFx = function () { nd++; return od.apply(this, arguments); };
      await new Promise(r => setTimeout(r, 400)); mobStatusBadges = o; drawFx = od;
      m.ailUntil = 0; m.slowUntil = 0; m.frailUntil = 0; const none = mobStatus(m).length; ailMob(m, 'freeze', 3); const fr = mobStatus(m)[0][0]; return { k, n, nd, none, fr }; });
    t.ok(r.k === 'stun,slow,frail', 'a stunned, slowed and weakened monster lists all three: ' + r.k);
    t.ok(r.n >= 1 && r.n === r.nd, `the badges are drawn every frame (${r.n} of ${r.nd})`);
    t.ok(r.none === 0 && r.fr === 'freeze', 'they go when it wears off, and frozen shows too');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
