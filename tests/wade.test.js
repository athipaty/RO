// (v1.99.2) water can be waded (slower), never lava; the hero sinks deeper further in
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Wader', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { enterZone('meadow'); const W = Z.w, o = {}; let deep = -1, edge = -1;
      for (let i = 0; i < Z.t.length; i++) if (Z.t[i] === 3) { const d = wadeAt((i % W + .5) * TILE, ((i / W | 0) + .5) * TILE); if (d === 1 && edge < 0) edge = i; if (d >= 2 && deep < 0) deep = i; }
      const tx = deep % W, ty = deep / W | 0; o.found = deep >= 0 && edge >= 0; o.open = !blockedT(tx, ty);
      const e = { x: (tx + .5) * TILE, y: (ty + .5) * TILE }, x0 = e.x; moveEnt(e, 4, 0, 8); o.waterStep = +(e.x - x0).toFixed(2);
      o.path = !!findPath(Math.floor(P.x / TILE), Math.floor(P.y / TILE), tx, ty);
      const th = THEMES[Z.D.theme], was = th.lava; th.lava = true; o.lavaBlocks = blockedT(tx, ty); th.lava = was;
      return o; });
    t.ok(r.found && r.open && r.path, `water is open to walk into, and a path can lead there (${JSON.stringify(r)})`);
    t.ok(r.waterStep > 0 && r.waterStep < 3, 'wading is slower than walking');
    t.ok(r.lavaBlocks, 'lava still cannot be walked into');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
