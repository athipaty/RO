// The Market Board split by kind, with order and "Fits me" (js/marketcats.js). The board is set by hand; no server.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Cats', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await wait(300);
    const o = await g.ev(() => { NET.sock = { connected: true, on() {}, emit() {}, __mk: 1 }; P.lv = 30; const L = (k, id, price, x) => ({ k, e: { id, ...(x || { s: [], r: 0 }) }, price, seller: 'Aom', mine: false });
      MK.board = { items: [L('a', 'bastion', 190333), L('b', 'club', 500), L('c', 'plate', 42000), L('d', 'strawhat', 900), L('e', 'leatherboots', 1500), L('f', 'alphafang', 71634), L('g', 'mossbug_sig', 8000, { n: 1 }), L('h', 'red', 900, { n: 30 }), L('i', 'shell', 400, { n: 100 }), L('j', 'orange', 800, { n: 10 }), L('k', 'monocle', 3000)], mine: [], purse: null, account: true, max: 8 };
      MK.at = Date.now(); MK.tab = 'browse'; openPanel('market'); const ks = () => [...panel.querySelectorAll('.mkgrid .stile')].map(b => b.dataset.arg).join(''), tap = s => panel.querySelector(s).click(), o = {};
      o.kinds = panel.querySelectorAll('.mkcb').length; o.heads = panel.querySelectorAll('h3.mkch').length; o.all = ks().length;
      tap('[data-act="mkbcat"][data-arg="weapon"]'); o.weapon = ks(); tap('[data-act="mksort"][data-arg="low"]'); o.low = ks();
      tap('[data-act="mkbcat"][data-arg="use"]'); o.use = ks(); tap('[data-act="mkbcat"][data-arg="head"]'); o.head = ks();
      tap('[data-act="mkbcat"][data-arg="all"]'); tap('[data-act="mkfit"]'); o.fit = ks(); o.bad = [...o.fit].map(k => ITEMS[MK.board.items.find(l => l.k === k).e.id]).filter(it => it.lv > P.lv || (it.type === 'weapon' && !CLASSES[P.cls].weapons.includes(it.wt)) || ['use', 'etc', 'sigil'].includes(it.type)).length; tap('[data-act="mkfit"]');
      o.cover = Object.keys(ITEMS).every(id => mkcOf(id)); tap('.mkgrid .stile'); o.card = !!panel.querySelector('.mkcard'); PANEL_ACTS.mkpeek(''); 
      PANEL_ACTS.mktab('sell'); o.sell = panel.querySelectorAll('.mkcb').length; const b = panel.querySelector('[data-act="mkcat"][data-arg="use"]'); if (b) b.click(); o.sellUse = [...panel.querySelectorAll('.trbag .stile')].every(x => ITEMS[P.inv[+x.dataset.arg].id].type === 'use'); PANEL_ACTS.mktab('browse'); return o; });
    t.ok(o.kinds === 9 && o.heads === 8 && o.all === 11, 'every kind has a button and a heading ' + JSON.stringify(o));
    t.ok(o.weapon === 'ab' && o.low === 'ba', 'Weapons shows only weapons; Cheapest orders them');
    t.ok(o.use === 'hj' && o.head === 'dk', 'cheapest goes by the price of one; face gear is with the hats');
    t.ok(o.bad === 0 && o.fit.includes('d') && o.fit.includes('b') && !o.fit.includes('a'), 'Fits me: only gear my job and level can wear ' + o.fit);
    t.ok(o.cover && o.card, 'every item has a kind; a tap still opens the card');
    t.ok(o.sell >= 2 && o.sellUse, 'the Sell tab uses the same kinds');
    await g.ev(() => { MK.fit = false; MK.sort = 'new'; });
    for (const [n, w, h] of [['tall', 390, 844], ['wide', 844, 390], ['pc', 1200, 760]]) { await g.page.setViewport({ width: w, height: h, deviceScaleFactor: process.env.SHOTS ? 2 : 1 }); await wait(500); await g.ev(() => refreshPanel()); await wait(300); if (process.env.SHOTS) await g.page.screenshot({ path: `${process.env.SHOTS}/mk_${n}.png` });
      t.ok(await g.ev(() => panel.scrollWidth <= panel.clientWidth + 1 && [...panel.querySelectorAll('.mkcb')].every(b => b.getBoundingClientRect().height >= 40)), `fits ${w}x${h}`);
      t.ok(await g.ev(() => panel.querySelector('.mkgrid .stile').getBoundingClientRect().top < Math.min(innerHeight, panel.getBoundingClientRect().bottom) - 30), 'goods are in sight without scrolling');
      t.ok(await g.ev(() => { const a = panel.querySelector('.mkcs').getBoundingClientRect(), b = panel.querySelector('.mkgrid').getBoundingClientRect(); return a.right <= b.left && a.top < b.bottom && b.width > a.width; }), 'the kinds stand to the left of the goods'); }
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
