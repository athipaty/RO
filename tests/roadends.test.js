// (v2.3.75) a road never runs off the edge of a region unless there is a gate there
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Roads', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const bad = await A.ev(() => { const out = [];
      for (const id of Object.keys(ZONES)) { const z = getZone(id), W = z.w, H = z.h, road = (x, y) => { const v = z.t[y * W + x]; return v === 1 || v === 6; };
        const sides = { north: [], south: [], west: [], east: [] };
        for (let x = 0; x < W; x++) { if (road(x, 0) || road(x, 1)) sides.north.push(x); if (road(x, H - 1) || road(x, H - 2)) sides.south.push(x); }
        for (let y = 0; y < H; y++) { if (road(0, y) || road(1, y)) sides.west.push(y); if (road(W - 1, y) || road(W - 2, y)) sides.east.push(y); }
        for (const s in sides) for (const c of sides[s]) { const gate = z.portals.some(p => { const px = p.x / TILE, py = p.y / TILE, on = s === 'north' ? py < 4 : s === 'south' ? py > H - 4 : s === 'west' ? px < 4 : px > W - 4, k = s === 'north' || s === 'south' ? px : py; return on && Math.abs(k - c) <= 6; });
          if (!gate) { out.push(`${id} ${s} ${c}`); break; } } }
      return out; });
    t.ok(!bad.length, 'every road that reaches the edge of a region ends at a gate ' + bad.join(', '));
    const gates = await A.ev(() => Object.keys(ZONES).every(id => { const z = getZone(id); return Object.values(ZONES[id].links || {}).every(to => !ZONES[to] || z.portals.some(p => p.to === to)); }));
    t.ok(gates, 'every road on the world map has its gate in the region');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
