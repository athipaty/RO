// The shape of the land (js/heights.js). (v1.99.0, user request) Only high ground with a smooth slope all the way round:
// no canals, gullies, pits, terraces or steep banks. Hills are drawn high, a tap lands on the slope, every tile edge can be
// walked across, nothing is cut off, and towns, dungeons and the arena stay flat.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Climber', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => {
      const out = {}, T = TILE, at = (x, y) => ({ x: (x + .5) * T, y: (y + .5) * T });
      enterZone('meadow'); const L = Z.lvd;
      out.hills = L ? L.hills.map(h => h.name).join(', ') : 'none';
      out.flat = ['town', 'capital', 'deep1', 'arena'].every(id => { const z = getZone(id); if (z.lvd === undefined) lvGen(z); return !z.lvd; });
      const top = at(50, 7), hTop = lvH(L, top.x, top.y); // (v2.0.22) north of the road's flat strip
      out.raised = hTop > 50 && Math.round(proj(top.x, top.y).y) === Math.round((top.x + top.y) * ISO / 2 - hTop);
      const sp = proj(top.x, top.y), back = unproj(sp.x, sp.y); out.tap = Math.hypot(back.x - top.x, back.y - top.y) < 3;
      // every region with land: only hills, no water channels, dry gullies or pits, every edge walkable, nothing cut off
      const bad = [];
      for (const id of Object.keys(LV_DESIGNS)) { const z = getZone(id); if (!z) continue; if (z.lvd === undefined) lvGen(z); const M = z.lvd; if (!M) continue;
        if (M.feats.some(f => !L.hills.includes(f) && !M.hills.includes(f))) bad.push(id + ':not a hill');
        if (M.lo < 0 || M.wet.some(v => v)) bad.push(id + ':sunken');
        const W = M.W; let steep = 0; for (let i = 0; i < W * M.Hh; i++) { const x = i % W; if (x < W - 1 && !lvStep(M, i, i + 1, 1, 0)) steep++; if (i + W < W * M.Hh && !lvStep(M, i, i + W, 0, 1)) steep++; }
        if (steep) bad.push(id + ':' + steep + ' steep edges');
        const a = lvReachable(z, null), b = lvReachable(z, M); let cut = 0; for (let i = 0; i < a.length; i++) if (a[i] && !b[i]) cut++; if (cut) bad.push(id + ':' + cut + ' cut off'); }
      out.bad = bad.join(' ');
      return out; });
    t.ok(r.hills === "Chieftain's Knoll, Lookout Hill, South Rise" && r.flat, `Greenmoss Meadow keeps its hills (${r.hills}); towns, dungeons and the arena stay flat`);
    t.ok(r.raised && r.tap, 'the top of a hill is drawn high, and a tap on it lands there');
    t.ok(r.bad === '', 'every region: only high ground, smooth slopes all round, nothing sunken or cut off ' + r.bad);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
