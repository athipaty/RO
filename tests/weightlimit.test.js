// (v2.3.736) the weight limit is 800 + STR x 30 + level x 10
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Porter', newRoom());
  try {
    const r = await g.ev(async () => {
      const w = ms => new Promise(q => setTimeout(q, ms)), at = (lv, str) => { P.lv = lv; P.st.str = str; S = computeStats(); return maxWeight() - S.str * 30; }, o = {};
      o.lv = [1, 40, 60, 99].map(l => at(l, 1)); o.str = (at(60, 1), maxWeight()); at(60, 11); o.more = maxWeight() - o.str;
      // a Lv 99 hero without STR: 120 potions no longer stop the regeneration, and the 90% rule still works
      at(99, 1); P.inv = [{ id: 'crimson', n: 120 }]; await w(300); o.regen = P.heavy; o.hud = document.body.innerText.includes(fmt(maxWeight()));
      P.inv = [{ id: 'crimson', n: Math.ceil(maxWeight() * .92 / itemWeight('crimson')) }]; await w(300); o.full = P.heavy; return o;
    });
    t.ok(JSON.stringify(r.lv) === '[810,1200,1400,1790]', 'level adds 10 each ' + r.lv); t.ok(r.more === 300, '10 STR add 300 (' + r.more + ')');
    t.ok(r.regen === 0, '120 potions are fine at Lv 99'); t.ok(r.full === 2, 'over 90% still stops attacks'); t.ok(r.hud, 'the screen shows the new limit');
    t.ok(!g.page.errors.length, 'no page errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
