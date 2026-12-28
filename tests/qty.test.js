// Choose how many: buying, selling, storing, taking and the pushcart ask how many for stacks (gear moves with one tap)
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Qty', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const pick = n => { const el = document.getElementById('qtyPick'); if (!el || el.hidden) return false; const inp = el.querySelector('input[type=number]'); inp.value = n; inp.dispatchEvent(new Event('input', { bubbles: true })); el.querySelector('[data-q="ok"]').click(); return true; };
      const btn = (a, arg) => panel.querySelector(`[data-act="${a}"][data-arg="${arg}"]`);
      enterZone('town'); await sleep(200); P.gold = 10000; const shop = Z.npcs.find(n => n.role === 'shop'); P.x = shop.x + 30; P.y = shop.y + 30; openNpc(shop);
      // buy 7 Red Tonics
      const red0 = (invFind('red') || {}).n || 0, price = ITEMS.red.price; btn('buy', 'red').click(); out.buyBox = !!document.querySelector('#qtyPick:not([hidden])');
      out.buyTotal = document.querySelector('#qtyPick .qtotal').textContent; pick(7); await sleep(500);
      out.bought = (invFind('red') || {}).n === red0 + 7 && P.gold === 10000 - price * 7;
      // sell 3 of 10 Sap Drops
      P.inv = P.inv.filter(e => e.id !== 'sap'); giveItem('sap', 10); shopTab = 'sell'; shopCat = 'etc'; refreshPanel(); await sleep(50);
      const g0 = P.gold, si = P.inv.findIndex(e => e.id === 'sap'); btn('sellt', si).click(); pick(3); await sleep(500);
      out.sold = invFind('sap').n === 7 && P.gold === g0 + sellValue('sap') * 3;
      // one sword: its card shows no how-many controls, and Sell sells it
      giveItem('sword', 1); if (typeof CG !== 'undefined') CG.t = 0; // the tap-guard is tested in clickguard.test.js
      refreshPanel(); shopCat = 'equip'; shopGear = 'all'; refreshPanel(); const sw = P.inv.findIndex(e => e.id === 'sword'); const g1 = P.gold; btn('sellt', sw).click(); const card = document.querySelector('#qtyPick:not([hidden])'); const noQty = card && !card.querySelector('.qrow'); card && card.querySelector('[data-q="ok"]').click(); await sleep(500);
      out.gearOneTap = noQty && P.gold > g1 && !P.inv.some(e => e.id === 'sword');
      closePanel();
      // store 4 of the 7 sap, then take 2 back
      openPanel('storage'); await sleep(50); btn('store', P.inv.findIndex(e => e.id === 'sap')).click(); pick(4); await sleep(500);
      const st = P.storage.find(e => e.id === 'sap'); out.stored = st && st.n === 4 && invFind('sap').n === 3;
      PANEL_ACTS.stoside('store'); btn('take', P.storage.indexOf(st)).click(); pick(2); await sleep(500); // (v2.3.480) storage has its own tab
      const st2 = P.storage.find(e => e.id === 'sap'); out.taken = st2 && st2.n === 2 && invFind('sap').n === 5;
      closePanel();
      // pushcart (v2.3.526 tiles like storage): tap a stack, choose how many; in the cart tap it to take some back
      const cp = (side, i) => panel.querySelector(`[data-act="cupick"][data-arg="${side}:${i}"]`);
      P.cart = []; openPanel('cart'); PANEL_ACTS.cuside('bag'); PANEL_ACTS.carttab(itemCat('sap')); await sleep(50); CG.t = 0; CG.block = 0; cp('bag', P.inv.findIndex(e => e.id === 'sap')).click(); pick(2); await sleep(400);
      out.cartIn = P.cart.find(e => e.id === 'sap').n === 2 && invFind('sap').n === 3;
      PANEL_ACTS.cuside('cart'); CG.t = 0; CG.block = 0; cp('cart', 0).click(); pick(1); await sleep(400); out.cartOut = P.cart.find(e => e.id === 'sap').n === 1 && invFind('sap').n === 4;
      PANEL_ACTS.cuside('bag'); PANEL_ACTS.cartinall(); document.querySelector('#sellAsk [data-k="yes"]').click(); const allIn = P.cart.find(e => e.id === 'sap').n === 5 && !invFind('sap');
      PANEL_ACTS.cuside('cart'); PANEL_ACTS.cartoutall(); document.querySelector('#sellAsk [data-k="yes"]').click(); out.cancel = allIn && !P.cart.length && invFind('sap').n === 5;
      // +10 adds ten each press (and never goes past what you have)
      { const q = document.getElementById('qtyPick'); P.inv.push({ id: 'pelt', n: 25 }); qtyAsk({ id: 'pelt', max: 25, def: 1 }, () => {}); const num = () => +q.querySelector('input[type=number]').value;
        q.querySelector('[data-q="1"]').click(); q.querySelector('[data-q="a10"]').click(); const a1 = num(); q.querySelector('[data-q="a10"]').click(); const a2 = num(); q.querySelector('[data-q="a10"]').click(); const a3 = num();
        out.plus10 = a1 === 11 && a2 === 21 && a3 === 25 && !q.querySelector('[data-q="a100"]'); q.querySelector('[data-q="cancel"]').click(); }
      closePanel(); return out; });
    t.ok(r.buyBox && /Total: [\d,]+ gold/.test(r.buyTotal), 'Buy asks how many and shows the total (' + r.buyTotal + ')');
    t.ok(r.bought, 'buying 7 gives 7 and takes 7 prices');
    t.ok(r.sold, 'selling 3 of a stack of 10 leaves 7 and pays for 3');
    t.ok(r.gearOneTap, 'a single piece of gear opens its card with just Sell, and Sell sells it');
    t.ok(r.stored && r.taken, 'storage takes part of a stack and gives part back');
    t.ok(r.cartIn && r.cartOut, 'the pushcart asks how many when you tap a stack, both ways');
    t.ok(r.plus10, '+10 adds ten more on every press, up to what you have (1 → 11 → 21 → 25)');
    t.ok(r.cancel, 'Put all in / Take all out move the whole stack');
    // (v2.3.753) a card you cannot pay for has no number box: Cancel still closes it
    const blk = await g.ev(async () => { let cb = 0; qtyAsk({ id: 'red', max: 5, verb: 'Buy', card: {}, block: 'You need gold' }, () => cb++); const el = QTY.el, open = !el.hidden, no = !el.querySelector('input[type=number]');
      el.querySelector('[data-q="cancel"]').click(); await new Promise(r => setTimeout(r, 100)); return { open, no, closed: el.hidden, cb }; });
    t.ok(blk.open && blk.no && blk.closed && !blk.cb, 'Cancel closes a card you cannot buy from ' + JSON.stringify(blk));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
