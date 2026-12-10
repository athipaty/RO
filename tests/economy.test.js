// v1.75.0: money that keeps up with the hunt (js/economy.js); v2.3.193: late loot sells for less, the Grand Tonic, smoother late gear
// prices, a little less quest gold from Lv 40.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Merchant', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(2000);
    const r = await A.ev(() => { const mat = (mob) => (MOBS[mob].drops || []).find(([id, p]) => ITEMS[id] && ITEMS[id].type === 'etc' && p >= .3)[0];
      const early = mat('hopper'), late = mat('astralserpent');
      const g = ITEMS.grandtonic, c = ITEMS.crimson, ph = ITEMS.phoenix;
      P.lv = 75; P.inv = [{ id: 'grandtonic', n: 3 }, { id: 'crimson', n: 3 }]; S = computeStats(); P.hp = Math.round(S.maxhp * .3); P.cd = {}; P.auto = true; P.target = null; enterZone('meadow');
      const before = P.hp; autoHunt(); const drank = before < P.hp ? (P.inv.find(i => i.id === 'grandtonic') || { n: 0 }).n : -1;
      P.lv = 70; const dq = (() => { dqEnsure(); const q = P.qs.dq; const id = Object.keys(q.list)[0]; const x = q.list[id]; return { lv: MOBS[x.mob].lv, gold: QUESTS[id].reward.gold }; })();
      return { early: [early, sellValue(early), ITEMS[early].price], late: [late, sellValue(late), ITEMS[late].price, ITEMS[late]._sellK], perHp: [g.price / g.heal, c.price / c.heal, ph.price / ph.heal], royal: ROYAL_SHOP.includes('grandtonic'),
        storm: ITEMS.stormaxe.price, sun: ITEMS.sunplate.price, star: ITEMS.staraxe.price, drank, dq, k: [ECON_QK(30), ECON_QK(45), ECON_QK(70)], mid: [ECON_SELL_K(40), ECON_SELL_K(65), ECON_SELL_K(90), ECON_SELL_K(99)] }; });
    t.ok(r.early[1] === Math.round(r.early[2] * 2.5) && r.late[3] === 1.625 && r.late[1] === Math.round(r.late[2] * 1.625), `late loot sells for less (${r.late[0]} ${r.late[1]} gold, x${r.late[3]}), early loot keeps x2.5 (${r.early[0]} ${r.early[1]})`);
    t.ok(r.mid[0] === 2.5 && Math.abs(r.mid[1] - 2.0625) < 1e-9 && r.mid[2] === 1.625 && r.mid[3] === 1.625, 'the sell factor goes x2.5 at Lv 40 down to x1.625 from Lv 90');
    t.ok(r.royal && r.perHp[0] < r.perHp[1] && r.perHp[0] < r.perHp[2], 'the Grand Tonic in the royal shop is the cheapest healing per HP');
    t.ok(r.drank === 2, 'auto-hunt drinks it when it covers what is missing');
    t.ok(r.storm === 44200 && r.sun === 110900 && r.star === 90000, 'the Lv 60 Storm and Lv 90 Sun gear cost 15% less; the Star gear stays');
    t.ok(r.k[0] === 1.3 && Math.abs(r.k[1] - .925) < 1e-9 && r.k[2] === .85, 'quest gold: x1.3 up to Lv 30, x1 at 40, x0.85 from 50');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.slice(0, 3).join(' | '));
  } finally { await A.close(); }
};
