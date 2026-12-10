// v2.3.211: Blue and Azure Tonic are sold in shops again (General Store and royal shop); Alchemist Verena still makes both
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Tonicmaker', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
      const out = { shop: SHOP.includes('blue'), royal: ROYAL_SHOP.includes('azure'), crimson: ROYAL_SHOP.includes('crimson'), brew: BREWS.some(b => b[0] === 'blue'),
        lab: LAB.tonic.map(x => x[0]).join() };
      enterZone('capital'); const v = Z.npcs.find(n => n.role === 'alchemy'); P.x = v.x + 30; P.y = v.y; P.gold = 5000; P.inv = [];
      giveItem('spore', 3); giveItem('sap', 2); giveItem('shard', 2);
      LAB.tab = 'tonic'; openPanel('alchemy', v); await w(100); out.tab = /SP tonics/.test(panel.textContent);
      PANEL_ACTS.labmake('tonic:0'); out.blue = (invFind('blue') || {}).n || 0;
      PANEL_ACTS.labmake('tonic:1'); out.azure = (invFind('azure') || {}).n || 0; out.blueLeft = (invFind('blue') || {}).n || 0; closePanel();
      return out; });
    t.ok(r.shop && r.royal && r.crimson, 'Blue Tonic is in the General Store and Azure Tonic in the royal shop again');
    t.ok(r.brew && r.lab === 'blue,azure' && r.tab, 'Verena has an SP tonics tab with both; everyday brewing still makes Blue');
    t.ok(r.blue === 3 && r.azure === 2 && r.blueLeft === 0, `Verena makes 3 Blue from Spores and Sap, then 2 Azure from 3 Blue and 2 Frost Shards (${r.blue}, ${r.azure})`);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
