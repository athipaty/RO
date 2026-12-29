// v2.3.0 shop safety: Sell all and stack Sell all ask first, valuable gear asks, big buys ask, and a Settings switch that
// turns the questions off. (v2.3.3: the Buy back list was removed at the user's request.)
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Seller', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(() => { const box = () => document.getElementById('sellAsk'), open = () => !!box() && !box().hidden, press = k => box().querySelector(`[data-k="${k}"]`).click();
      SETS.askSell = true; P.gold = 1000; P.inv = []; const loot = Object.keys(ITEMS).filter(id => ITEMS[id].type === 'etc' && !ITEMS[id].keep && sellValue(id) > 0).slice(0, 3);
      for (const id of loot) giveItem(id, 5); const lootGold = loot.reduce((a, id) => a + sellValue(id) * 5, 0);
      openPanel('shop'); shopTab = 'sell'; refreshPanel();
      // Sell all asks; Cancel keeps everything
      PANEL_ACTS.sellall(); const asked = open() && box().querySelectorAll('.row').length === loot.length; press('no'); const kept = P.inv.length === loot.length && P.gold === 1000 && !open();
      // Sell all for real, then buy one stack back
      PANEL_ACTS.sellall(); press('yes'); const sold = P.inv.length === 0 && P.gold === 1000 + lootGold;
      refreshPanel(); const listed = !panel.querySelector('.sbbox, [data-act="sbback"]'); const back0 = loot[0]; giveItem(back0, 5); const back = !!invFind(back0);
      // a stack's Sell all asks too
      const i = P.inv.findIndex(e => e.id === back0); PANEL_ACTS.sellstack(i); const stackAsk = open(); press('yes'); const stackGone = !invFind(back0);
      // valuable gear asks, plain gear sells at once
      const gearIds = Object.keys(ITEMS).filter(id => ITEMS[id].type === 'weapon' && ITEMS[id].price > 0);
      const plain = gearIds.find(id => rarityOf(id) < 2); P.inv.push({ id: plain, uid: 9001, r: 0, s: [] }); PANEL_ACTS.sell(P.inv.length - 1); const plainNoAsk = !open() && !P.inv.some(e => e.uid === 9001);
      P.inv.push({ id: plain, uid: 9002, r: 7, s: [] }); PANEL_ACTS.sell(P.inv.length - 1); const refAsk = open(); press('no'); const refKept = P.inv.some(e => e.uid === 9002);
      PANEL_ACTS.sell(P.inv.findIndex(e => e.uid === 9002)); press('yes'); const refBack = !P.inv.some(e => e.uid === 9002);
      // a big buy asks (more than a quarter of your gold and at least 1,000)
      const pricey = Object.keys(ITEMS).find(id => ITEMS[id].type === 'weapon' && ITEMS[id].price >= 1000 && shopStock().includes(id)) || Object.keys(ITEMS).find(id => ITEMS[id].price >= 1000);
      P.gold = ITEMS[pricey].price * 2; const n0 = P.inv.length; PANEL_ACTS.buy(pricey); const qty = document.getElementById('qtyPick'); if (qty && !qty.hidden) qty.querySelector('[data-q="ok"]').click();
      const buyAsk = open(); press('yes'); const bought = P.inv.length === n0 + 1;
      // the switch turns the questions off; Buy back stays
      PANEL_ACTS.setasksell(); const off = SETS.askSell === false; for (const id of loot) giveItem(id, 2); PANEL_ACTS.sellall(); const noAsk = !open() && !P.inv.some(e => loot.includes(e.id));
      PANEL_ACTS.setasksell(); openPanel('settings'); const row = /Ask before selling/.test(panel.innerHTML); closePanel();
      const ten = typeof sbRecord === 'undefined';
      return { asked, kept, sold, listed, back, stackAsk, stackGone, plainNoAsk, refAsk, refKept, refBack, buyAsk, bought, off, noAsk, row, ten }; });
    const bad = Object.entries(r).filter(([, v]) => !v).map(([k]) => k);
    t.ok(r.asked && r.kept && r.sold, 'Sell all monster loot shows what goes and the gold; Cancel keeps everything ' + bad.join(','));
    t.ok(r.listed && r.back && r.ten, 'no Buy back list on the Sell tab (removed in v2.3.3)');
    t.ok(r.stackAsk && r.stackGone, "a stack's Sell all asks first");
    t.ok(r.plainNoAsk && r.refAsk && r.refKept && r.refBack, 'plain gear sells in one tap; refined gear asks, and Sell goes through');
    t.ok(r.buyAsk && r.bought, 'a buy that takes a big part of your gold asks first');
    t.ok(r.off && r.noAsk && r.row, 'the Settings switch turns the questions off');
    // (v2.3.784) no shop buys Tongs Shards or Sigil Tongs: from the bag or the cart, one, a stack or all; other loot still sells
    const n = await g.ev(() => { SETS.askSell = false; P.gold = 0; P.inv = []; giveItem('tongshard', 4); giveItem('sigiltongs', 2); giveItem('shell', 2); openPanel('shop'); shopTab = 'sell'; PANEL_ACTS.shopcat('etc'); refreshPanel();
      const at = () => P.inv.findIndex(e => e.id === 'tongshard'), tile = !!panel.querySelector('.stile.nobuy'), qty = () => { const q = document.getElementById('qtyPick'); return !!q && !q.hidden; };
      PANEL_ACTS.sellt(at()); const card = !qty() && !document.getElementById('itemCard').hidden; hideItemCard(); PANEL_ACTS.sell(at()); PANEL_ACTS.sell(at(), 4); PANEL_ACTS.sellstack(at()); const st = P.inv.findIndex(e => e.id === 'sigiltongs'); PANEL_ACTS.sellt(st); PANEL_ACTS.sell(st, 2); PANEL_ACTS.sellstack(st); const g0 = P.gold; hideItemCard();
      PANEL_ACTS.sellall(); const o = { tile, card, g0, left: P.inv.map(e => e.id + e.n).join(), sold: P.gold > 0 }; const oc = window.hasCart, cart = P.cart;
      P.cart = [{ id: 'tongshard', n: 3 }]; PANEL_ACTS.sellc(0); PANEL_ACTS.cartsellall('etc'); o.cart = P.cart[0] && P.cart[0].n; P.cart = cart; hideItemCard(); SETS.askSell = true; closePanel(); return o; });
    t.ok(n.tile && n.card && n.g0 === 0 && n.left === 'tongshard4,sigiltongs2' && n.sold && n.cart === 3, 'no shop buys Tongs Shards or Sigil Tongs, other loot still sells ' + JSON.stringify(n));
    // (v2.3.477) every Sell tab has Sell all: it asks, sells what the tab shows, and keeps valuable gear
    const c = await g.ev(() => { const box = () => document.getElementById('sellAsk'); SETS.askSell = true; P.inv = []; P.gold = 0;
      for (const id of ['sword', 'club']) giveItem(id, 1); P.inv.push({ id: 'sword', uid: 4711, r: 4 }); giveItem('shell', 3);
      openPanel('shop'); shopTab = 'sell'; refreshPanel(); PANEL_ACTS.shopgear('weapon');
      const bar = !!panel.querySelector('.sellbar [data-act="sellcat"]'); PANEL_ACTS.sellcat();
      const asked = !!box() && !box().hidden; box().querySelector('[data-k="yes"]').click();
      const left = P.inv.map(e => e.id + (e.r ? '+' + e.r : '')); PANEL_ACTS.shopcat('use'); const useBar = !panel.querySelector('[data-act="sellcat"]') || !!panel.querySelector('.sellbar');
      closePanel(); return { bar, asked, left, gold: P.gold, useBar }; });
    t.ok(c.bar && c.asked && c.left.includes('sword+4') && !c.left.includes('club') && !c.left.includes('sword') && c.left.includes('shell') && c.gold > 0,
      'every Sell tab has Sell all: it asks, sells the plain weapons, keeps the refined one and leaves other tabs alone ' + JSON.stringify(c));
    // (v2.3.480) Etc's Sell all keeps the smith's refining ores
    const ore = await g.ev(() => { SETS.askSell = false; P.inv = []; giveItem('emberore', 3); giveItem('glintstone', 2); giveItem('shell', 4); PANEL_ACTS.sellall(); SETS.askSell = true;
      return P.inv.map(e => e.id + 'x' + e.n).join(); });
    t.ok(ore === 'emberorex3,glintstonex2', "Etc's Sell all keeps Ember Ore and Glintstone (" + ore + ')');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
