// (v2.3.93, user request) a quick second tap after selling must not sell the next item that slid into its place
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Guard', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(500);
      const out = {};
      // two different cheap pieces of gear, one after the other in the sell list
      const gear = Object.keys(ITEMS).filter(id => ['weapon', 'armor'].includes(ITEMS[id].type) && ITEMS[id].price > 0 && ITEMS[id].price < 2000).slice(0, 2);
      P.inv = [{ id: gear[0], uid: 7001 }, { id: gear[1], uid: 7002 }];
      try { localStorage.setItem('embervale.sellAsk', '0'); } catch (e) {}
      shopTab = 'sell'; shopCat = 'equip'; openPanel('shop'); await sleep(100);
      const btn = () => document.querySelector('#panel [data-act="sell"]');
      const name = () => P.inv.map(e => e.id).join(',');
      out.start = name();
      btn().click(); await sleep(30); out.afterFirst = name(); // the first is sold, the second slides up
      out.g1 = JSON.stringify(CG); const b2 = btn(); out.g2 = b2 ? [cgSig(b2), JSON.stringify(b2.getBoundingClientRect())].join(' ') : 'nobtn'; b2 && b2.click(); await sleep(30); out.afterQuick = name(); // a quick second tap on the same spot: ignored
      await sleep(800); btn() && btn().click(); await sleep(30); out.afterWait = name(); // a moment later it sells
      // a fast tap on a different row is on purpose: it still works
      const g3 = Object.keys(ITEMS).filter(id => ['weapon', 'armor'].includes(ITEMS[id].type) && ITEMS[id].price > 0 && ITEMS[id].price < 2000).slice(0, 3);
      P.inv = g3.map((id, i) => ({ id, uid: 7100 + i })); await sleep(700); refreshPanel(); await sleep(50);
      document.querySelectorAll('#panel [data-act="sell"]')[1].click(); await sleep(30); document.querySelectorAll('#panel [data-act="sell"]')[0].click(); await sleep(30);
      out.otherRow = P.inv.map(e => e.id).join(',') === g3[2];
      out.gear = gear;
      return out; });
    t.ok(r.afterFirst === r.gear[1], `the first tap sells the first item (${r.start} -> ${r.afterFirst})`);
    t.ok(r.afterQuick === r.gear[1], `a quick second tap does not sell the item that slid up (${r.afterQuick}) ${r.g1} ${r.g2}`);
    t.ok(r.afterWait === '', `a deliberate tap a moment later still sells it (${r.afterWait})`);
    t.ok(r.otherRow, 'a fast tap on a different row still works');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
