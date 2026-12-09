// v2.3.179: a Map Prism sells to a shop for about what a boss's other rare drops fetch, not 6,000-93,000 gold
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Prismy', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(() => { const v = RC_SETS.map(s => sellValue(rcPrism(s)));
      const top = Math.max(...Object.keys(ITEMS).filter(k => ITEMS[k].type === 'etc' && !k.startsWith('rcprism_')).map(sellValue));
      return { lo: Math.min(...v), hi: Math.max(...v), top }; });
    t.ok(r.hi <= r.top && r.lo >= 300, `prisms sell for ${r.lo}-${r.hi} gold, no more than the best other loot (${r.top})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
