// v2.3.472 shop tiles show a piece's sigil slots (gold = a sigil is in it, empty box = free)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Slotty', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => { giveItem('bastion', 1); giveItem('club', 1); const e = P.inv.find(e => e.id === 'bastion'); e.s[0] = Object.keys(ITEMS).find(k => ITEMS[k].type === 'sigil');
      openPanel('shop'); shopTab = 'sell'; shopCat = 'equip'; refreshPanel(); await new Promise(r => setTimeout(r, 200));
      const tiles = [...document.querySelectorAll('.stile.sell')].map(b => ({ name: b.title, pips: b.querySelectorAll('.slp i').length, on: b.querySelectorAll('.slp i.on').length }));
      shopTab = 'buy'; refreshPanel(); await new Promise(r => setTimeout(r, 200));
      const buy = [...document.querySelectorAll('.stile')].filter(b => b.dataset.act === 'buy' && b.dataset.arg === 'sword').map(b => b.querySelectorAll('.slp i').length);
      closePanel(); return { tiles, buy }; });
    const bas = r.tiles.find(x => /Bastion/.test(x.name)), club = r.tiles.find(x => /Wooden Club/.test(x.name));
    t.ok(bas && bas.pips === 1 && bas.on === 1, 'selling: a filled slot shows gold ' + JSON.stringify(r));
    t.ok(club && club.pips === 0, 'a piece with no slots shows none');
    t.ok(!r.buy.length || r.buy[0] === 1, 'buying: the slots show too');
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
