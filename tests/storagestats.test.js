// (v2.3.738) Storage: a sigil's tile says what it gives, and one tap shows the item's card before anything moves
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Keeper', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 360, height: 740, deviceScaleFactor: 1 });
    const r = await g.ev(async () => {
      const w = ms => new Promise(q => setTimeout(q, ms)), o = {}; P.tut = 'done'; const all = Object.keys(ITEMS).filter(k => ITEMS[k].type === 'sigil');
      o.miss = all.filter(id => !/\d/.test(sigTileStats(id))).length; o.plain = sigTileStats('red');
      const wp = Object.keys(ITEMS).find(k => ITEMS[k].type === 'weapon'); P.inv = []; P.storage = [...all.filter((k, i) => i % 9 === 0).map(id => ({ id, n: 1 })), { id: wp, uid: 77, s: [] }];
      openPanel('storage'); PANEL_ACTS.stoside('store'); PANEL_ACTS.stotab('all'); await w(500);
      const T = [...panel.querySelectorAll('.stile .tst')]; o.tiles = T.length; o.want = P.storage.length - 1;
      o.out = T.filter(e => { const b = e.closest('.stile').getBoundingClientRect(); return [...e.querySelectorAll('u,.mo')].some(u => { const a = u.getBoundingClientRect(); return a.right > b.right + 1 || a.left < b.left - 1 || a.bottom > b.bottom; }); }).length;
      const q = () => document.querySelector('#qtyPick:not([hidden])'), n0 = P.storage.length, sig = P.storage[0].id;
      const tap = (a, i) => panel.querySelector(`[data-act="${a}"][data-arg="${i}"]`).click();
      tap('take', 0); await w(60); o.first = P.storage.length === n0 && !!q() && q().textContent.includes(ITEMS[sig].name) && /\d/.test(q().querySelector('.qdesc').textContent);
      q().querySelector('[data-q="cancel"]').click(); await w(60); o.cancel = P.storage.length === n0 && !q();
      await w(500); tap('take', 0); await w(60); q().querySelector('[data-q="ok"]').click(); await w(300); o.took = P.storage.length === n0 - 1 && P.inv.length === 1 && P.inv[0].id === sig;
      PANEL_ACTS.stoside('bag'); await w(500); tap('store', 0); await w(60); o.bag = P.inv.length === 1 && !!q(); q().querySelector('[data-q="ok"]').click(); await w(300); o.stored = !P.inv.length && P.storage.length === n0;
      PANEL_ACTS.stoside('store'); const mw = maxWeight; maxWeight = () => 0; await w(500); tap('take', 0); await w(60); o.heavy = q().querySelector('[data-q="ok"]').disabled && !!q().querySelector('.qdesc'); maxWeight = mw; qtyClose();
      return o; });
    t.ok(r.miss === 0 && r.plain === '', `every sigil has its numbers on the tile, other things have none (${r.miss} missing)`);
    t.ok(r.tiles === r.want && r.out === 0, `on a small phone nothing runs out of its tile (${r.out} of ${r.tiles})`);
    t.ok(r.first && r.cancel, 'the first tap only shows the card, and Cancel leaves it there');
    t.ok(r.took && r.bag && r.stored, 'Take and Store on the card move it');
    t.ok(r.heavy, 'too heavy: the card still tells what it does, Take is off');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
