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
    const w = await A.ev(() => { S.flee = 505; const hit = ['thornmother', 'dunetyrant', 'rimeheart'].map(i => MOBS[i].hit), f = ['thornmother', 'dunetyrant', 'rimeheart'].map(i => mobHitChance(MOBS[i])), k = S.flee; S.flee = 0; const top = mobHitChance(MOBS.rimeheart); S.flee = k; return { hit: hit.join(), f: f.join(), top, crit: ['thornmother', 'dunetyrant', 'rimeheart'].map(i => mobCritChance(MOBS[i], 109)).join(), small: mobCritChance(MOBS.rimeheart, 40) }; });
    t.ok(w.f === '45,55,55' && w.top === 95, `world bosses land at least 45%, 55%, 55% too, never above 95% (${w.f}; ${w.top}; HIT ${w.hit})`);
    t.ok(w.crit === '60,50,50' && w.small === 15, `a 109% crit build crits world bosses 60%, 50%, 50%; 40% becomes 15% on Rimeheart (${w.crit}; ${w.small})`);
    const c = await A.ev(() => { const k = Object.keys(MOBS), plain = MOBS[k.find(i => !MOBS[i].boss && MOBS[i].lv > 80)],
      big = MOBS[k.find(i => MOBS[i].boss && !MOBS[i].mini && !MOBS[i].world && MOBS[i].lv >= 60)];
      return { boss: mobCritChance(big, 109), mini: mobCritChance(MOBS.voltaris, 109), low: mobCritChance(MOBS.hopperchief, 109),
        lowSmall: mobCritChance(MOBS.hopperchief, 30), plain: mobCritChance(plain, 109) }; });
    t.ok(c.boss === 50 && c.mini === 55 && c.low === 60, `a 109% crit build crits a Lv 60+ boss 50%, a mini-boss 55%, a low boss 60% (${c.boss}, ${c.mini}, ${c.low})`);
    t.ok(c.lowSmall === 15, `a 30% crit build loses 15 points on a low boss (${c.lowSmall}%)`);
    t.ok(c.plain === 109, `ordinary monsters are still always critted (${c.plain}%)`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
