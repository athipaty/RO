// v2.3.529 (user request): monster loot sells at x1.5, and each day the shops pay full price for 200 of one kind, then 60%, then 30%
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Peddler', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const r = await A.ev(() => { const out = {}; const each = sellValue('pelt'); P.soldDay = null; P.gold = 0; if (typeof SETS !== 'undefined') SETS.askSell = false;
      out.x15 = each === Math.round(ITEMS.pelt.price * 1.5);
      out.f150 = sellFor({ id: 'pelt', n: 150 }, 150) === each * 150;
      out.f300 = sellFor({ id: 'pelt', n: 300 }, 300) === each * 200 + Math.round(each * .6 * 100);
      out.f700 = sellFor({ id: 'pelt', n: 700 }, 700) === each * 200 + Math.round(each * .6 * 300) + Math.round(each * .3 * 200);
      // two sales in a row: the second one pays the lower price
      P.inv = P.inv.filter(e => e.id !== 'pelt'); P.inv.push({ id: 'pelt', n: 250 }); openPanel('shop'); panel.querySelector('[data-act="tab"][data-arg="sell"]').click(); shopCat = 'etc'; refreshPanel();
      PANEL_ACTS.sell(P.inv.findIndex(e => e.id === 'pelt'), 250); out.g1 = P.gold === each * 200 + Math.round(each * .6 * 50); out.count = P.soldDay.c.pelt === 250;
      out.rate = sellRate('pelt') === .6 && /60%/.test(sellRateNote({ id: 'pelt', n: 5 }));
      P.inv.push({ id: 'pelt', n: 10 }); shopCat = 'etc'; refreshPanel(); out.tile = /60%/.test(panel.textContent) || [...panel.querySelectorAll('.stile.sell .sp')].map(x => x.outerHTML).join(' ') + ' rate=' + sellRate('pelt') + ' n=' + JSON.stringify(P.inv.filter(e=>e.id==='pelt'));
      // other kinds and gear are not touched; a new day starts again
      out.other = sellFor({ id: 'tuft', n: 10 }, 10) === sellValue('tuft') * 10 && sellFor({ id: 'red', n: 10 }, 10) === sellValue('red') * 10;
      P.soldDay.d = '2000-1-1'; out.reset = sellRate('pelt') === 1;
      out.saved = snapshot().p.soldDay !== undefined;
      closePanel(); return out; });
    for (const [k, v] of Object.entries(r)) t.ok(v === true, k + (v === true ? '' : ' ' + v));
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.slice(0, 3).join(' | '));
  } finally { await A.close(); }
};
