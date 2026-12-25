// (v2.3.703) bigger regions: every gate and every place can be walked to, the server gets the same maps, and landmarks draw
const fs = require('fs'), path = require('path');
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Maps', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const W = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'embervale-world.json'), 'utf8'));
    const r = await A.ev(() => { const o = {}; for (const id in BGM_PLACES) { const z = getZone(id), bad = [];
      const w = z.w, seen = new Uint8Array(w * z.h), q = [(z.spawn.y / TILE | 0) * w + (z.spawn.x / TILE | 0)]; seen[q[0]] = 1;
      while (q.length) { const i = q.pop(); for (const n of [i - 1, i + 1, i - w, i + w]) if (n >= 0 && n < seen.length && !seen[n] && !BLOCK[z.t[n]]) { seen[n] = 1; q.push(n); } }
      const on = (x, y) => seen[Math.floor(y) * w + Math.floor(x)];
      for (const p of z.portals) if (!on(p.x / TILE, p.y / TILE)) bad.push('gate ' + p.to);
      for (const p of z.places) { const e = p.trail[p.trail.length - 1]; // the trail's end may round onto the landmark's own foot or the pool's edge: the tiles round it count
        if (![[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => on(Math.round(e[0]) + a, Math.round(e[1]) + b))) bad.push(p.name); }
      if (z.places.length !== BGM_PLACES[id].length) bad.push('places ' + z.places.length);
      let s = ''; for (const v of z.t) s += String.fromCharCode(v);
      const m = {}; for (const [k, n, l] of ZONES[id].mobs) if (MOBS[k].boss) m[k] = n;
      o[id] = { bad, t: btoa(s), w: z.w, h: z.h, boss: Object.values(m), n: ZONES[id].mobs.reduce((a, x) => a + x[1], 0) }; } return o; });
    const bad = Object.entries(r).filter(([, v]) => v.bad.length).map(([k, v]) => k + ': ' + v.bad.join(', '));
    t.ok(!bad.length, 'every gate and every place can be reached ' + bad.join(' | '));
    const diff = Object.keys(r).filter(id => { const a = Buffer.from(r[id].t, 'base64'), b = Buffer.from(W.zones[id].t, 'base64'); return !a.equals(b) || r[id].w !== W.zones[id].w || r[id].n !== W.zones[id].mobs.reduce((s, m) => s + m[1], 0); });
    t.ok(!diff.length, 'the server map file is the same map (run tools/export-world.js) ' + diff.join(', '));
    t.ok(Object.values(r).every(v => v.boss.every(n => n === 1)), 'one of each boss, as before');
    const size = await A.ev(() => [ZONES.meadow.w, ZONES.meadow.h, ZONES.woods.w, ZONES.woods.h, ZONES.town.w, ZONES.deep1.w, ZONES.keep1.w]);
    t.ok(JSON.stringify(size) === '[64,44,77,55,48,54,67]', 'open regions are bigger; the first field, towns, dungeons and the Keep are not ' + size);
    const art = await A.ev(() => { const bad = []; for (const id in BGM_PLACES) for (const p of BGM_PLACES[id]) { if (p[0] === 'big' && !(bgmBig(p[3]).c.width > 50)) bad.push(p[1]); if (p[0] === 'ring' && !/^wl/.test(p[3]) && !MD_PIC[p[3]]) bad.push(p[1]); if (!DSIGN_TH[p[1]]) bad.push('th ' + p[1]); } return bad; });
    t.ok(!art.length, 'every landmark has its picture and a Thai name ' + art.join(', '));
    const same = await A.ev(() => { const l = Object.values(BGM_PLACES).flat().filter(p => p[0] === 'big').map(p => p[3]), n = Object.values(BGM_PLACES).flat().map(p => p[2]);
      return { twice: l.filter((k, i) => l.indexOf(k) !== i), kin: ['arch', 'tower', 'crystal', 'tomb'].filter(k => l.filter(x => x.startsWith(k + ':')).length > 1), names: n.filter((k, i) => n.indexOf(k) !== i), noLand: Object.keys(BGM_PLACES).filter(id => !BGM_SAME[id] && id !== 'woods' && !BGM_LAY[id]) }; });
    t.ok(!same.twice.length && !same.kin.length && !same.names.length && !same.noLand.length, 'no two regions share a landmark, a place name or a lie of the land ' + JSON.stringify(same));
    const seenBig = await A.ev(async () => { hurtPlayer = () => {}; enterZone('steppe'); const p = Z.places.find(p => p.kind === 'big'); P.x = (p.x + 3) * TILE; P.y = (p.y + 3) * TILE; await new Promise(r => setTimeout(r, 900)); return Z.objs.filter(o => o.kind === 'bmbig' || o.pic === p.pic).length; });
    t.ok(seenBig >= 1, 'the landmark stands on the map');
    // (v2.3.704) leaving a region frees its ground picture; coming back draws it again, landmark and all
    const back = await A.ev(() => { const n = () => Z.objs.filter(o => o.kind === 'bmbig').length, out = []; for (const id of ['woods', 'fen', 'farms']) { enterZone(id); isoGround(Z); const a = n(); enterZone('town'); gkRelease(getZone(id)); enterZone(id); isoGround(Z); out.push([a, n()]); } return out; });
    t.ok(back.every(([a, b]) => a === 1 && b === 1), 'and it is still there after leaving and coming back ' + JSON.stringify(back));
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
