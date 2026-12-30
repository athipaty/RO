// v2.3.814: no thin strip of grass or flowers between two pieces of paving in the towns; the gardens stay
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Tw', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => ['town', 'capital'].map(id => { const z = getZone(id), W = z.w, a = z.t, pv = i => a[i] === 1 || a[i] === 6, gr = i => a[i] === 0 || a[i] === 7; let thin = 0, green = 0;
      for (let y = 1; y < z.h - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (gr(i)) green++; for (const d of [1, W]) if (pv(i) && gr(i + d) && (pv(i + 2 * d) || gr(i + 2 * d) && pv(i + 3 * d))) thin++; }
      return { id, thin, green, npcs: z.npcs.every(n => !BLOCK[a[Math.floor(n.y / TILE) * W + Math.floor(n.x / TILE)]]) }; }));
    for (const x of r) { t.ok(x.thin === 0, x.id + ': no grass strips across the walkways (' + x.thin + ')'); t.ok(x.green > 300, x.id + ': the gardens stay (' + x.green + ')'); t.ok(x.npcs, x.id + ': nobody stands in a wall'); }
    t.ok(g.page.errors.length === 0, 'no script errors');
  } finally { await g.close(); }
};
