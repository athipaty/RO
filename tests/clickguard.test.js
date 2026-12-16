// (v2.3.93, user request) a quick second tap after selling must not sell the next item that slid into its place.
// (v2.3.461) the Sell tab shows tiles; a tap opens the item's card and its Sell button sells. After a sale the tile that
// slid into the same spot ignores a quick tap (no card pops up for the wrong item); a deliberate tap a moment later works.
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Guard', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(500);
      const out = {};
      const card = () => { const q = document.getElementById('qtyPick'); return q && !q.hidden ? q : null; };
      const sellCard = () => { const c = card(); if (c) c.querySelector('[data-q="ok"]').click(); return !!c; };
      const gear = Object.keys(ITEMS).filter(id => ['weapon', 'armor'].includes(ITEMS[id].type) && ITEMS[id].price > 0 && ITEMS[id].price < 2000 && rarityOf(id) < 2).slice(0, 2);
      P.inv = [{ id: gear[0], uid: 7001 }, { id: gear[1], uid: 7002 }];
      SETS.askSell = false; shopTab = 'sell'; shopCat = 'equip'; shopGear = 'all'; openPanel('shop'); await sleep(100);
      const tile = () => document.querySelector('#panel [data-act="sellt"]');
      const name = () => P.inv.map(e => e.id).join(',');
      out.start = name(); out.gear1 = gear[1];
      tile().click(); await sleep(30); out.firstCard = sellCard(); await sleep(30); out.afterFirst = name(); // the card's Sell sells the first; the second slides up
      tile() && tile().click(); await sleep(30); out.quickCard = !!card(); // a quick tap on the same spot: ignored, no card
      out.grey = !!(tile() && tile().classList.contains('cgWait'));
      await sleep(2400); tile() && tile().click(); await sleep(30); out.slowCard = sellCard(); await sleep(30); out.afterWait = name(); // a moment later it opens and sells
      return out; });
    t.ok(r.firstCard && r.afterFirst === r.gear1, `tapping a tile opens its card and Sell sells it (${r.start} -> ${r.afterFirst})`);
    t.ok(!r.quickCard && r.grey, 'a quick second tap on the tile that slid up is ignored, and the tile shows it is waiting');
    t.ok(r.slowCard && r.afterWait === '', `a deliberate tap a moment later still opens the card and sells (${r.afterWait})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
