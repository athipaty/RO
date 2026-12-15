// (v2.3.424) a high FLEE no longer dodges almost every boss blow: Lv 60+ bosses land at least 55%, Lv 60+ mini-bosses 50% (45%
// and bosses below Lv 60); ordinary monsters still miss a dodge build almost always
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Dodger', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(() => { S.flee = 505; return { voltaris: mobHitChance(MOBS.voltaris), mire: mobHitChance(MOBS.mirematriarch), hopper: mobHitChance(MOBS.hopperchief),
      plain: mobHitChance(MOBS[Object.keys(MOBS).find(k => !MOBS[k].boss && MOBS[k].lv > 80)]) }; });
    t.ok(r.voltaris === 50 && r.mire === 50, `FLEE 505: the Lv 60+ mini-bosses Voltaris and the Mire Matriarch still land 50% of their blows (${r.voltaris}%, ${r.mire}%)`);
    t.ok(r.hopper === 45, `a low mini-boss lands 45% (${r.hopper}%)`);
    t.ok(r.plain === 5, `an ordinary monster still lands only 5% (${r.plain}%)`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
