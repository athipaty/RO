// v2.3.436: the Gear Box gives gear of any level (about 1 in 10 rare; since v2.3.512 not refined, most with extra sigil slots), the Sigil Box a monster sigil
// (about 1 in 20 a boss's); the Relic Mimic, the Relic Rat and bosses drop them, ordinary monsters do not, and the daily gift brings them on days 2 and 5
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Boxer', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const r = await g.ev(() => {
      const out = {}; P.inv = P.inv.filter(e => !['gearbox', 'sigilbox'].includes(e.id));
      const before = P.inv.length; giveItem('gearbox', 300); const lvs = new Set(); let rare = 0, ref = 0, gear = 0, fewer = 0, more = 0;
      const sold = new Set(SHOP);
      for (let i = 0; i < 300; i++) { const n0 = P.inv.length; useItem('gearbox'); const e = P.inv[P.inv.length - 1]; if (P.inv.length > n0 - 1 && e && e.uid !== undefined) { gear++; lvs.add(ITEMS[e.id].lv || 1); if (!sold.has(e.id)) rare++; if (e.r) ref++; const b = ITEMS[e.id].slots | 0, n = (e.s || []).length; if (n < b) fewer++; if (n > b) more++; } }
      out.gear = { gear, rare, ref, fewer, more, maxLv: Math.max(...lvs), left: !!invFind('gearbox') };
      giveItem('sigilbox', 200); let sig = 0, bossSig = 0;
      for (let i = 0; i < 200; i++) { const n = P.inv.reduce((a, e) => a + (ITEMS[e.id] && ITEMS[e.id].type === 'sigil' ? (e.n || 1) : 0), 0); useItem('sigilbox'); const n2 = P.inv.reduce((a, e) => a + (ITEMS[e.id] && ITEMS[e.id].type === 'sigil' ? (e.n || 1) : 0), 0); if (n2 > n) sig++; }
      for (const e of P.inv) if (ITEMS[e.id] && ITEMS[e.id].type === 'sigil' && MOBS[e.id.replace(/_sig$/, '')] && MOBS[e.id.replace(/_sig$/, '')].boss) bossSig += e.n || 1;
      out.sig = { sig, bossSig, left: !!invFind('sigilbox') };
      const d = id => (MOBS[id].drops || []).filter(x => x[0] === 'gearbox' || x[0] === 'sigilbox').map(x => x[1]);
      out.drops = { plain: d('greylupe'), mimic: d('relicmimic'), rat: d('relicrat'), mini: d('hopperchief'), boss: d('ignarok') };
      out.gift = [LOGIN_GIFTS[1].t(), LOGIN_GIFTS[4].t()];
      return out;
    });
    t.ok(r.gear.gear === 300 && !r.gear.left, `300 Gear Boxes give 300 pieces of gear and are used up (${JSON.stringify(r.gear)})`);
    t.ok(r.gear.rare >= 12 && r.gear.rare <= 55, `about 1 in 10 is rare (${r.gear.rare} of 300)`);
    t.ok(r.gear.ref === 0, `none comes refined (${r.gear.ref} of 300)`);
    t.ok(r.gear.fewer === 0 && r.gear.more >= 150, `never fewer sigil slots than usual, most have more (${r.gear.more} of 300)`);
    t.ok(r.gear.maxLv >= 60, `a Lv 1 hero can get high-level gear (up to Lv ${r.gear.maxLv})`);
    t.ok(r.sig.sig === 200 && !r.sig.left && r.sig.bossSig >= 1 && r.sig.bossSig <= 30, `200 Sigil Boxes give 200 sigils, a few of them boss sigils (${JSON.stringify(r.sig)})`);
    t.ok(r.drops.plain.join() === '' && r.drops.mimic.join() === '0.08,0.05' && r.drops.rat.join() === '0.02,0.01' && r.drops.mini.join() === '0.15,0.1' && r.drops.boss.join() === '0.3,0.2', `drop chances: ${JSON.stringify(r.drops)}`);
    t.ok(/Gear Box/.test(r.gift[0]) && /Sigil Box/.test(r.gift[1]), `the daily gift brings them on days 2 and 5: ${r.gift.join(' | ')}`);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
