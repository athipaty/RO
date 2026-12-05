// (v2.3.76) a cast lasts its listed time in real seconds, even through hit-freezes (crits, kills, finishers)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Mage', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => { P.skills.emberbolt = 5; const m = mobs.find(x => !x.d.boss); for (const o of mobs) if (o !== m) { o.x = 20; o.y = 20; }
      m.hp = 1e9; m.d.aggro = false; await new Promise(r => setTimeout(r, 1300)); P.buffs.__t = { b: { cast: 50 }, until: now + 999 }; S = computeStats(); const want = castTime('emberbolt');
      m.x = P.x + 80; m.y = P.y; P.target = m; P.cd = {}; P.sp = 9999; const t0 = performance.now(); useSkill('emberbolt'); if (!P.casting) return { started: false };
      setTimeout(() => hitStop(.09), 60); setTimeout(() => hitStop(.09), 180);
      while (P.casting && performance.now() - t0 < 5000) await new Promise(r => setTimeout(r, 5));
      return { started: true, want, real: (performance.now() - t0) / 1000 }; });
    t.ok(r.started && Math.abs(r.real - r.want) < .06, `a 50% faster Ember Bolt lasts its listed ${r.want && r.want.toFixed(2)}s through two crit freezes (${r.real && r.real.toFixed(2)}s)`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
