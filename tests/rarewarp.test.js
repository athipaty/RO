// v2.3.196: Waystone Shard and Kinship Charm are rare finds, not shop goods
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Wayfinder', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const out = { shop: SHOP.includes('waystone') || SHOP.includes('kinship') || ROYAL_SHOP.includes('waystone') || ROYAL_SHOP.includes('kinship') };
      const count = id => loot.filter(l => l.id === id).length;
      const kill = (zone, pick, roll) => { enterZone(zone); const m = mobs.find(x => !x.dead && pick(x)); if (!m) return null; m.myDmg = 5;
        const a = count('waystone'), b = count('kinship'), rr = Math.random; Math.random = () => roll; killMob(m); Math.random = rr; return [count('waystone') - a, count('kinship') - b, m.d.lv]; };
      out.lucky = kill('meadow', x => x.d.lv >= 10 && !x.d.boss, .001) || kill('fen', x => !x.d.boss, .001);
      out.unlucky = kill('fen', x => !x.d.boss, .5);
      out.gift = LOGIN_GIFTS[4].t();
      P.inv = []; LOGIN_GIFTS[4].g(); out.gave = [(invFind('waystone') || {}).n || 0, (invFind('kinship') || {}).n || 0];
      out.desc = /Rare/.test(ITEMS.waystone.desc) && /Rare/.test(ITEMS.kinship.desc);
      return out; });
    t.ok(!r.shop, 'no shop sells Waystone Shards or Kinship Charms');
    t.ok(r.lucky && r.lucky[0] === 1 && r.lucky[1] === 1 && r.unlucky && r.unlucky[0] === 0 && r.unlucky[1] === 0, `monsters drop them now and then (${JSON.stringify(r.lucky)} / ${JSON.stringify(r.unlucky)})`);
    t.ok(/Kinship Charm/.test(r.gift) && r.gave[0] >= 2 && r.gave[1] >= 1, `the day-5 daily gift has both (${r.gift})`);
    t.ok(r.desc, 'their descriptions say they are rare');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
