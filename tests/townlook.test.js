// v2.3.806 the ground of Hearthvale and Aurelmark: painted once, prettier, and quicker to make than before
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Mason', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(600);
    const r = await g.ev(async () => {
      const out = {}, px = (c, x, y) => [...c.getContext('2d').getImageData(x, y, 1, 1).data];
      const fresh = (id, old) => { window.TOWN_OLDART = old; const z0 = zoneCache[id]; if (z0) gkRelease(z0); delete zoneCache[id]; return getZone(id); };
      const sig = z => JSON.stringify([[...z.t], z.spawnTiles.length, z.objs.filter(o => o.kind !== 'clp').map(o => [o.x, o.y, o.kind, o.v, o.sc])]);
      const time = z => { const L = []; for (let i = 0; i < 3; i++) { gkRelease(z); const a = performance.now(), c = isoGround(z); px(c, 5, 5); L.push(performance.now() - a); } return Math.min(...L); };
      for (const id of ['town', 'capital']) {
        const o = fresh(id, true), so = sig(o), to = time(o), oc = isoGround(o), w = oc.width, h = oc.height, ox = oc._ox;
        const n = fresh(id, false), sn = sig(n), noFlat = !n.img, tn = time(n), c = isoGround(n), T = TILE;
        // every tile is painted, none see-through
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let holes = 0, cols = new Set();
        for (let y = 0; y < n.h; y++) for (let x = 0; x < n.w; x++) { const X = Math.round((x - y) * T * ISO + c._ox), Y = Math.round((x + y + 1) * T * ISO / 2), i = (Y * c.width + X) * 4; if (d[i + 3] < 250) holes++; cols.add((d[i] >> 3) + ',' + (d[i + 1] >> 3) + ',' + (d[i + 2] >> 3)); }
        const size = c.width === w && c.height === h && c._ox === ox; n._gkBad = true; const c2 = isoGround(n);
        out[id] = { same: so === sn, size, noFlat, holes, cols: cols.size, to: Math.round(to), tn: Math.round(tn), again: c2 !== c && c2.width === w && px(c2, c2._ox, h >> 1)[3] === 255, mini: n.mini && n.mini.width === n.w };
      }
      enterZone('capital'); await new Promise(r => setTimeout(r, 900)); out.off = !!offMapLook().pat;
      // inside the map nothing is painted under the ground; at its edge the forest is, and it is kept in the ground picture
      { const vw = VW, vh = VH, cx = camX, cy = camY, at = (x, y) => { VW = 384; VH = 700; camX = (x - y) * TILE * ISO - VW / 2; camY = (x + y) * TILE * ISO / 2 - VH / 2; return offMapHidden(); };
        out.hidden = [at(28, 22), at(40, 38)]; VW = vw; VH = vh; camX = cx; camY = cy; }
      out.baked = !!Z._iso._off && px(Z._iso, 3, 3)[3] === 255 && px(Z._iso, Z._iso.width - 3, Z._iso.height - 3)[3] === 255;
      const s = getZone('siege'); out.siege = isoGround(s).width > 100; gkRelease(s);
      return out;
    });
    for (const [id, name] of [['town', 'Hearthvale'], ['capital', 'Aurelmark']]) { const q = r[id];
      t.ok(q.same, name + ': the same tiles, trees and spawn spots as with the old ground');
      t.ok(q.size && q.holes === 0 && q.cols > 60, `${name}: the picture is as large as before and has no holes (${q.holes} holes, ${q.cols} shades)`);
      t.ok(q.noFlat && q.mini, name + ': no second full-size picture is made, and the minimap is there');
      t.ok(q.again, name + ': a wiped ground is painted again');
      t.ok(q.tn < q.to * .75, `${name}: quicker to make than the old one (${q.to} ms before, ${q.tn} ms now)`); }
    t.ok(r.off, 'a forest lies past the edge of Aurelmark instead of a dark void');
    t.ok(r.hidden[0] === true && r.hidden[1] === false, 'the forest is painted only when the edge of the map is on the screen ' + JSON.stringify(r.hidden));
    t.ok(r.baked, 'and it is painted once, into the corners of the ground picture');
    t.ok(r.siege, 'the invasion battlefield gets the same ground');
    t.ok(!g.errs || g.errs.length === 0, 'no page errors');
  } finally { await g.close(); }
};
