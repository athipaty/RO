// v2.3.205: gold sinks for rich heroes: refining +8 to +10 costs 20k / 50k / 100k; premium Wardrobe colours
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Rich', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(600);
    const r = await g.ev(() => { const out = { fee: [1, 4, 7, 8, 9, 10].map(refineFee) };
      P.lv = 99; P.ward = {}; const t = { ...wardMine(), dye: 'gilded' }; out.prem = wardBill(t).total; out.normal = wardBill({ ...wardMine(), dye: 'jade' }).total;
      out.sw = ['gilded', 'obsidian', 'pearl'].map(wardSwatch); out.parse = wardParse('obsidian|pearl||gilded');
      return out; });
    t.ok(JSON.stringify(r.fee) === JSON.stringify([200, 800, 1400, 20000, 50000, 100000]), 'refine fees: 200 x level up to +7, then 20k / 50k / 100k ' + JSON.stringify(r.fee));
    t.ok(r.prem === 300000 && r.normal < 20000, `a premium dye costs 300,000 (a normal one ${r.normal})`);
    t.ok(r.sw.every(Boolean) && r.parse && r.parse.dye === 'obsidian' && r.parse.cape === 'pearl' && r.parse.aura === 'gilded', 'the premium colours draw and other players see them');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
