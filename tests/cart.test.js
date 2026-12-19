// Pushcart: built at the Smith (js/cartcraft.js), a second load usable anywhere, drawn behind you and seen by others.
const { player, wait, newRoom } = require('./helpers');
const Q = 'window.__q=(s)=>{const e=panel.querySelector(s);if(!e)throw new Error("missing "+s+" in "+panelKind+": "+panel.textContent.slice(0,300));return e;}';

module.exports = async t => {
  const g = await player('Hauler', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.page.evaluate(Q);
    const rent = await g.ev(() => { P.gold = 5000; openPanel('storage'); const noRent = !panel.querySelector('[data-act="cartrent"]') && /Build a pushcart/.test(panel.textContent); closePanel();
      openPanel('smith'); PANEL_ACTS.smtab('cart'); const tab = !!panel.querySelector('.ccboard'), off = panel.querySelector('[data-act="cartbuild"]').disabled;
      for (const [id, n] of Object.entries(ccNeed(1))) giveItem(id, n); refreshPanel(); panel.querySelector('[data-act="cartbuild"]').click();
      const built = Array.isArray(P.cart) && P.cartTier === 1 && P.gold === 4200 && !invFind('shell') && CART_MAX === 60, next = /Sturdy/.test(panel.textContent); closePanel();
      openPanel('storage'); const after = !!panel.querySelector('[data-act="opencart"]'); closePanel(); return { noRent, tab, off, built, next, after }; });
    t.ok(rent.noRent && rent.tab && rent.off, 'Wenna no longer rents carts: the Smith has a Cart tab, Build is off until you have the parts ' + JSON.stringify(rent));
    t.ok(rent.built && rent.next && rent.after, 'Building the Basic Cart uses the parts and 800 gold, and the next tier shows ' + JSON.stringify(rent));
    const up = await g.ev(() => { P.gold = 20000; for (const t of [2, 3]) { for (const [id, n] of Object.entries(ccNeed(t))) giveItem(id, n); openPanel('smith'); PANEL_ACTS.smtab('cart'); PANEL_ACTS.cartbuild(); }
      const r = { tier: P.cartTier, max: CART_MAX, w: CART_WEIGHT, gold: P.gold, done: !panel.querySelector('[data-act="cartbuild"]') }; closePanel();
      const old = P.cartTier; delete P.cartTier; const legacy = cartTier(); P.cartTier = 2; cartSync(); return { ...r, legacy, snap: snapshot().p.cartTier }; });
    t.ok(up.tier === 3 && up.max === 130 && up.w === 10000 && up.gold === 9000 && up.done, 'Two upgrades make the Grand Cart: 130 stacks and 10,000 weight ' + JSON.stringify(up));
    t.ok(up.legacy === 2 && up.snap === 2, 'a cart rented before counts as a Sturdy Cart, and the tier is saved');
    const mv = await g.ev(() => { P.inv.push({ id: 'pelt', n: 40 }); const w0 = carryWeight(); openPanel('items'); const cbn = panel.querySelector('.cartbtn[data-act="opencart"]'), btn = !!cbn && cbn.parentElement === panel.querySelector('[data-act="vendsetup"]').parentElement;
      openPanel('cart'); PANEL_ACTS.carttab('use'); const tabs = panel.querySelectorAll('[data-act="carttab"]').length === 4 && !panel.querySelector('[data-act="cartin"][data-arg="' + P.inv.findIndex(e => e.id === 'pelt') + '"]');
      PANEL_ACTS.carttab(itemCat('pelt')); const i = P.inv.findIndex(e => e.id === 'pelt'); __q(`[data-act="cartin"][data-arg="${i}"]`).click(); { const q = document.querySelector('#qtyPick:not([hidden]) [data-q="ok"]'); if (q) q.click(); }
      const inCart = P.cart.some(e => e.id === 'pelt' && e.n === 40), w1 = carryWeight(); P.inv.push({ id: 'pelt', n: 5 }); refreshPanel(); const j = P.inv.findIndex(e => e.id === 'pelt'); __q(`[data-act="cartin"][data-arg="${j}"]`).click(); { const q = document.querySelector('#qtyPick:not([hidden]) [data-q="ok"]'); if (q) q.click(); }
      const stacked = P.cart.filter(e => e.id === 'pelt').length === 1 && P.cart.find(e => e.id === 'pelt').n === 45;
      __q('[data-act="cartout"][data-arg="0"]').click(); { const q = document.querySelector('#qtyPick:not([hidden]) [data-q="ok"]'); if (q) q.click(); } const back = (invFind('pelt') || {}).n === 45 && !P.cart.length; closePanel();
      return { btn, tabs, inCart, lighter: w1 < w0, stacked, back }; });
    t.ok(mv.tabs, 'the cart has Use / Equip / Sigils / Etc tabs like the bag, and a tab shows only its own kind');
    t.ok(mv.btn, 'the Items window has a Cart button once you own one');
    t.ok(mv.inCart && mv.lighter && mv.stacked, 'items put in the cart leave your bag weight, and stacks merge');
    t.ok(mv.back, 'and come back out into the bag');
    const all = await g.ev(() => { P.cart = []; P.inv = P.inv.filter(e => itemCat(e.id) !== 'etc'); P.inv.push({ id: 'pelt', n: 7 }, { id: 'sap', n: 3 }); openPanel('cart'); PANEL_ACTS.carttab('etc');
      const row = panel.querySelector('.cartrow'), info = !!row && /Weight \d/.test(row.textContent) && !!row.querySelector('.cartpic[data-item]');
      row.querySelector('.cartpic').click(); const card = !!document.querySelector('#itemCard:not([hidden])'); hideItemCard();
      __q('[data-act="cartinall"]').click(); const inAll = !P.inv.some(e => itemCat(e.id) === 'etc') && P.cart.length === 2 && !document.querySelector('#qtyPick:not([hidden])');
      __q('[data-act="cartoutall"]').click(); const outAll = !P.cart.length && (invFind('pelt') || {}).n === 7 && (invFind('sap') || {}).n === 3; closePanel();
      return { info, card, inAll, outAll }; });
    t.ok(all.info && all.card, 'each cart row shows what the item does and its weight, and its picture opens the item card');
    t.ok(all.inAll && all.outAll, 'Put all in / Take all out move every stack of the open tab in one tap');
    const sl = await g.ev(() => { const sig = Object.keys(ITEMS).find(id => ITEMS[id].type === 'sigil'); P.cart = [{ id: 'club', uid: 4242, s: [sig, null] }]; openPanel('cart'); PANEL_ACTS.carttab('equip');
      const row = panel.querySelector('.cartrow'), ok = !!row && row.querySelectorAll('.sigslot').length === 2 && !!row.querySelector(`.sigslot.full[data-item="${sig}"]`); P.cart = []; closePanel(); return ok; });
    t.ok(sl, 'gear in the cart shows its sigil slots and the sigils in them');
    const grp = await g.ev(() => { const pick = (ty, k) => Object.keys(ITEMS).find(id => ITEMS[id].type === ty && (!k || ITEMS[id].kind === k));
      P.cart = [{ id: pick('weapon'), uid: 5001, s: [] }, { id: pick('armor'), uid: 5002, s: [] }, { id: pick('sigil', 'weapon'), n: 1 }, { id: pick('sigil', 'armor'), n: 2 }]; openPanel('cart');
      const heads = () => [...panel.querySelectorAll('.cartcol:last-child h4.cartgk')].map(x => x.textContent.replace(/\s*\d+$/, '').trim());
      PANEL_ACTS.carttab('equip'); const eq = heads(); PANEL_ACTS.carttab('sigil'); const sg = heads(); P.cart = []; closePanel(); return { eq, sg }; });
    t.ok(grp.eq.join() === 'Weapon,Armour' && grp.sg.join() === 'Weapon,Armour', 'the cart groups gear by type and sigils by the gear they go into ' + JSON.stringify(grp));
    const sgrp = await g.ev(() => { const pick = (ty, k) => Object.keys(ITEMS).find(id => ITEMS[id].type === ty && (!k || ITEMS[id].kind === k)), keep = P.storage;
      P.storage = [{ id: pick('weapon'), uid: 5101, s: [] }, { id: pick('armor'), uid: 5102, s: [] }, { id: pick('weapon'), uid: 5103, s: [] }, { id: pick('sigil', 'armor'), n: 1 }, { id: pick('sigil', 'weapon'), n: 3 }];
      const heads = () => [...panel.querySelectorAll('h4.cartgk')].map(x => x.textContent.trim());
      openPanel('storage'); PANEL_ACTS.stoside('store'); PANEL_ACTS.stotab('equip'); const eq = heads(); const take = panel.querySelectorAll('[data-act="take"]').length;
      PANEL_ACTS.stotab('sigil'); const sg = heads(); PANEL_ACTS.stotab('all'); const all = heads().length; P.storage = keep; closePanel(); return { eq, sg, take, all }; });
    const sall = await g.ev(() => { const keep = P.storage, inv = P.inv; P.storage = []; P.inv = [{ id: 'red', n: 4 }, { id: 'pelt', n: 2 }, { id: 'club', uid: 5201, s: [] }];
      openPanel('storage'); PANEL_ACTS.stotab('etc'); panel.querySelector('[data-act="storeall"]').click(); const etc = P.inv.map(e => e.id).join() === 'red,club' && P.storage.some(e => e.id === 'pelt' && e.n === 2);
      PANEL_ACTS.stotab('all'); panel.querySelector('[data-act="storeall"]').click(); const all = P.inv.length === 0 && P.storage.length === 3 && !panel.querySelector('[data-act="storeall"]');
      P.storage = keep; P.inv = inv; closePanel(); return { etc, all }; });
    const tall = await g.ev(() => { const keep = P.storage, inv = P.inv; P.inv = [{ id: 'red', n: 1 }]; P.storage = [{ id: 'red', n: 4 }, { id: 'pelt', n: 2 }, { id: 'club', uid: 5301, s: [] }];
      openPanel('storage'); PANEL_ACTS.stoside('store'); PANEL_ACTS.stotab('use'); panel.querySelector('[data-act="takeall"]').click(); const use = invFind('red').n === 5 && P.storage.length === 2;
      PANEL_ACTS.stotab('all'); panel.querySelector('[data-act="takeall"]').click(); const all = P.storage.length === 0 && P.inv.length === 3 && !panel.querySelector('[data-act="takeall"]');
      P.storage = keep; P.inv = inv; closePanel(); return { use, all }; });
    t.ok(tall.use && tall.all, 'Take all brings everything under the chosen tab back to the bag, adding to stacks ' + JSON.stringify(tall));
    t.ok(sall.etc && sall.all, 'Store all puts everything under the chosen tab into storage ' + JSON.stringify(sall));
    t.ok(sgrp.eq.includes('Weapon 2') && sgrp.eq.includes('Armour 1') && sgrp.take === 3 && sgrp.sg.includes('Weapon 3') && sgrp.sg.includes('Armour 1') && sgrp.all === 0,
      'storage groups gear by type and sigils by the gear they go into ' + JSON.stringify(sgrp));
    const wt = await g.ev(() => { P.inv.push({ id: 'pelt', n: 5 }); const w5 = () => /Weight 2 · ×5 = 10/.test(panel.textContent);
      const r = {}; openPanel('items'); { const b = panel.querySelector('[data-arg="etc"]'); if (b) b.click(); } PANEL_ACTS.invopen(P.inv.findIndex(e => e.id === 'pelt' && e.n === 5)); r.bag = w5(); PANEL_ACTS.invclose();
      openPanel('storage'); { const b = panel.querySelector('[data-arg="etc"]'); if (b) b.click(); } PANEL_ACTS.store(P.inv.findIndex(e => e.id === 'pelt' && e.n === 5)); r.storage = /Weight 2 · ×5 = 10/.test((document.getElementById('qtyPick') || {}).textContent || ''); qtyClose(); CG.t = 0;
      openPanel('shop'); r.buy = /Weight \d/.test(panel.textContent);
      panel.querySelector('[data-act="tab"][data-arg="sell"]').click(); shopCat = 'etc'; refreshPanel(); PANEL_ACTS.sellt(P.inv.findIndex(e => e.id === 'pelt' && e.n === 5)); r.sell = /Weight 2 · ×5 = 10/.test((document.getElementById('qtyPick') || {}).textContent || ''); qtyClose(); closePanel(); return r; });
    t.ok(wt.bag && wt.storage && wt.buy && wt.sell, 'the bag, storage and shop (buy and sell) show each item\'s weight too ' + JSON.stringify(wt));
    const lim = await g.ev(() => { P.cart = []; for (let i = 0; i < 100; i++) P.cart.push({ id: 'club', uid: 9000 + i, s: [] }); const ok = cartPut({ id: 'spiked', uid: 9999, s: [] }); const n = P.cart.length; P.cart = [];
      const heavy = cartPut({ id: 'pelt', n: 100000 }); return { full: !ok && n === 100, heavy: !heavy }; });
    t.ok(lim.full && lim.heavy, 'the cart has its own limits: 100 stacks and 8,000 weight');
    // drawn behind you, sent to others, saved
    const dr = await g.ev(() => { let drawn = 0; const o = drawCart; drawCart = function () { drawn++; return o.apply(this, arguments); }; render(); drawCart = o;
      return { drawn, pres: cartPresence() }; });
    t.ok(dr.drawn >= 1 && dr.pres, 'the cart is drawn behind you and other players are told about it');
    t.ok(await g.ev(() => { ingest({ peer: 'cartpal', presence: { v: 1, n: 'Pal', c: 'novice', z: zoneId, x: P.x + 40, y: P.y, f: 1, lv: 5, ct: 1, ts: Date.now() } }); const o = NET.others.get('cartpal'); const ok = o && o.ct; NET.others.delete('cartpal'); return ok; }),
      'other players with a cart are drawn with it');
    t.ok(await g.ev(() => { P.cart = [{ id: 'red', n: 3 }]; save(true); return JSON.parse(localStorage.getItem('embervale.save.v1')).p.cart[0].n === 3; }), 'the cart and what is in it are saved with the hero');
    t.ok(await g.ev(() => { chatCommand('cart', ''); const ok = panelKind === 'cart'; closePanel(); return ok; }), '/cart opens it');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
