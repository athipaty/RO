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
      out.grey = !!(btn() && btn().classList.contains('cgWait')); // the button that slid up shows it is waiting
      await sleep(900); out.g9 = JSON.stringify(CG); btn() && btn().click(); await sleep(30); out.afterSlow = name(); // (v2.3.146) a slower second tap (0.9 s) is still held
      await sleep(1500); out.ready = !!(btn() && !btn().classList.contains('cgWait')); btn() && btn().click(); await sleep(30); out.afterWait = name(); // a moment later it sells
      // a fast tap on a different row is on purpose: it still works
      const g3 = Object.keys(ITEMS).filter(id => ['weapon', 'armor'].includes(ITEMS[id].type) && ITEMS[id].price > 0 && ITEMS[id].price < 2000).slice(0, 3);
      P.inv = g3.map((id, i) => ({ id, uid: 7100 + i })); await sleep(1500); refreshPanel(); await sleep(50);
      document.querySelectorAll('#panel [data-act="sell"]')[1].click(); await sleep(30); document.querySelectorAll('#panel [data-act="sell"]')[0].click(); await sleep(30);
      out.otherRow = P.inv.map(e => e.id).join(',') === g3[2];
      // (phones) the "how many?" box closes and the next tap falls through onto the list: ignored for a moment
      const loot = Object.keys(ITEMS).filter(id => ITEMS[id].type === 'etc' && !ITEMS[id].keep && ITEMS[id].price > 0).slice(0, 2);
      P.inv = [{ id: loot[0], n: 5 }, { id: loot[1], n: 3 }]; shopCat = 'etc'; await sleep(1500); refreshPanel(); await sleep(50);
      document.querySelector('#panel [data-act="sell"]').click(); await sleep(50);
      const ok = document.querySelector('[data-q="ok"]'); out.box = !!ok; ok && ok.click(); await sleep(20);
      document.querySelector('#panel [data-act="sell"]') && document.querySelector('#panel [data-act="sell"]').click(); await sleep(50);
      out.fall = P.inv.map(e => e.id + ':' + e.n).join(',') === loot[1] + ':3' && !(document.querySelector('[data-q="ok"]') && document.querySelector('[data-q="ok"]').offsetParent);
      out.gear = gear;
      return out; });
    t.ok(r.afterFirst === r.gear[1], `the first tap sells the first item (${r.start} -> ${r.afterFirst})`);
    t.ok(r.afterQuick === r.gear[1], `a quick second tap does not sell the item that slid up (${r.afterQuick}) ${r.g1} ${r.g2}`);
    t.ok(r.grey && r.afterSlow === r.gear[1], `a slower second tap (0.9 s) is held too, and the button shows it is waiting (${r.afterSlow})`);
    t.ok(r.ready && r.afterWait === '', `a deliberate tap a moment later still sells it (${r.afterWait})`);
    t.ok(r.box && r.fall, 'on a phone, a tap right after the "how many?" box closes does not fall through onto the next item');
    t.ok(r.otherRow, 'a fast tap on a different row still works');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
