// The shop's Sell list shows the sigils (cards) socketed in a piece of gear
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Seller', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const sig = Object.keys(ITEMS).find(id => ITEMS[id].type === 'sigil');
      P.inv.push({ id: 'club', uid: 777, s: [sig, null] }); openPanel('shop'); shopTab = 'sell'; shopCat = 'equip'; refreshPanel();
      const row = [...panel.querySelectorAll('.row')].find(x => x.querySelector('[data-act=sell]') && /Club/.test(x.textContent));
      const ok = !!row && !!row.querySelector(`.sigslot.full[data-item="${sig}"]`) && row.querySelectorAll('.sigslot').length === 2 && row.textContent.includes(ITEMS[sig].name); closePanel(); return ok; });
    t.ok(r, 'a piece of gear in the Sell list shows its sigil slots and names the sigil in it');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
