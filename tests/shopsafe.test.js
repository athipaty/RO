// v2.3.0 shop safety: Sell all and stack Sell all ask first, valuable gear asks, big buys ask, Buy back the last 10 sales,
// and a Settings switch that turns the questions off.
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
      PANEL_ACTS.sellall(); press('yes'); const sold = P.inv.length === 0 && P.gold === 1000 + lootGold && SB.list.length === loot.length;
      refreshPanel(); const listed = panel.querySelectorAll('.sbbox [data-act="sbback"]').length === loot.length;
      const b0 = SB.list[0], back0 = b0.e.id; PANEL_ACTS.sbback(0); const back = !!invFind(back0) && invFind(back0).n === 5 && P.gold === 1000 + lootGold - b0.gold && SB.list.length === loot.length - 1;
      // a stack's Sell all asks too
      const i = P.inv.findIndex(e => e.id === back0); PANEL_ACTS.sellstack(i); const stackAsk = open(); press('yes'); const stackGone = !invFind(back0);
      // valuable gear asks, plain gear sells at once
      const gearIds = Object.keys(ITEMS).filter(id => ITEMS[id].type === 'weapon' && ITEMS[id].price > 0);
      const plain = gearIds.find(id => rarityOf(id) < 2); P.inv.push({ id: plain, uid: 9001, r: 0, s: [] }); PANEL_ACTS.sell(P.inv.length - 1); const plainNoAsk = !open() && !P.inv.some(e => e.uid === 9001);
      P.inv.push({ id: plain, uid: 9002, r: 7, s: [] }); PANEL_ACTS.sell(P.inv.length - 1); const refAsk = open(); press('no'); const refKept = P.inv.some(e => e.uid === 9002);
      PANEL_ACTS.sell(P.inv.findIndex(e => e.uid === 9002)); press('yes'); PANEL_ACTS.sbback(0); const refBack = P.inv.some(e => e.uid === 9002 && e.r === 7);
      // a big buy asks (more than a quarter of your gold and at least 1,000)
      const pricey = Object.keys(ITEMS).find(id => ITEMS[id].type === 'weapon' && ITEMS[id].price >= 1000 && shopStock().includes(id)) || Object.keys(ITEMS).find(id => ITEMS[id].price >= 1000);
      P.gold = ITEMS[pricey].price * 2; const n0 = P.inv.length; PANEL_ACTS.buy(pricey); const qty = document.getElementById('qtyPick'); if (qty && !qty.hidden) qty.querySelector('[data-q="ok"]').click();
      const buyAsk = open(); press('yes'); const bought = P.inv.length === n0 + 1;
      // the switch turns the questions off; Buy back stays
      PANEL_ACTS.setasksell(); const off = SETS.askSell === false; for (const id of loot) giveItem(id, 2); PANEL_ACTS.sellall(); const noAsk = !open() && !P.inv.some(e => loot.includes(e.id));
      PANEL_ACTS.setasksell(); openPanel('settings'); const row = /Ask before selling/.test(panel.innerHTML); closePanel();
      // ten at most
      for (let k = 0; k < 14; k++) sbRecord({ id: loot[0], n: 1 }, 1, 1); const ten = SB.list.length === 10;
      return { asked, kept, sold, listed, back, stackAsk, stackGone, plainNoAsk, refAsk, refKept, refBack, buyAsk, bought, off, noAsk, row, ten }; });
    const bad = Object.entries(r).filter(([, v]) => !v).map(([k]) => k);
    t.ok(r.asked && r.kept && r.sold, 'Sell all monster loot shows what goes and the gold; Cancel keeps everything ' + bad.join(','));
    t.ok(r.listed && r.back, 'Buy back lists the sales on the Sell tab and returns a stack for the gold you got');
    t.ok(r.stackAsk && r.stackGone, "a stack's Sell all asks first");
    t.ok(r.plainNoAsk && r.refAsk && r.refKept && r.refBack, 'plain gear sells in one tap; refined gear asks, and comes back with its refine');
    t.ok(r.buyAsk && r.bought, 'a buy that takes a big part of your gold asks first');
    t.ok(r.off && r.noAsk && r.row && r.ten, 'Settings switch turns the questions off; Buy back keeps the last 10');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
