// Gathering spots are gone: herbs and fishing went in v1.60.8, ore veins in v2.0.33 (user request). What players already
// carry still works: Iron Chunks smelt into Ember Ore and Glintstone, and old herbs and fish still brew.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Gatherer', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(async () => { const out = {};
      out.spots = Object.keys(ZONES).filter(id => { try { return getZone(id).objs.some(o => o.kind === 'gather'); } catch (e) { return false; } });
      out.recipes = BREWS.some(r => r[0] === 'emberore' && r[2].ironchunk) && BREWS.some(r => r[0] === 'glintstone' && r[2].ironchunk) && BREWS.some(r => r[2].mossherb);
      out.items = !!(ITEMS.ironchunk && ITEMS.mossherb && ITEMS.pondfish);
      enterZone('dunes'); await new Promise(r => setTimeout(r, 200)); out.render = (() => { try { render(); return true; } catch (e) { return e.message; } })();
      return out; });
    t.ok(!r.spots.length, 'no region has ore veins or any other gathering spot' + (r.spots.length ? ': ' + r.spots.join(', ') : ''));
    t.ok(r.recipes && r.items, 'Iron Chunks still smelt into Ember Ore and Glintstone, and old herbs still brew');
    t.ok(r.render === true, 'the old ore regions draw without errors');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
