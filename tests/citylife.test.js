// v2.3.74: the cities from a player's walk-through: no two Hearthvale names overlap, the map edge is not black,
// Aurelmark's district is added to the region name (no big title), townsfolk stroll and talk, pond rims are drawn
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => { const g = await player('Walker', newRoom(), { server: 'http://127.0.0.1:9' });
  try { await wait(1500);
    const town = await g.ev(async () => { enterZone('town'); await new Promise(r => setTimeout(r, 900));
      const S = n => proj(n.x, n.y), box = n => { const p = S(n); return { l: p.x - 55, r: p.x + 55, t: p.y - 62, b: p.y + 22 }; };
      const hit = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b, close = [];
      for (let i = 0; i < Z.npcs.length; i++) for (let j = i + 1; j < Z.npcs.length; j++) if (hit(box(Z.npcs[i]), box(Z.npcs[j]))) close.push(Z.npcs[i].name + ' + ' + Z.npcs[j].name);
      const hilde = Z.npcs.find(n => n.name === 'Forgemistress Hilde'), q = typeof QNPC !== 'undefined' ? Object.values(QNPC).find(x => x.name === 'Forgemistress Hilde') : null;
      const off = offMapLook(); return { close, n: Z.npcs.length, hilde: hilde && [hilde.x / TILE, hilde.y / TILE], qh: q && [q.tx, q.ty], off: off.col, pat: !!off.pat,
        sign: Z.signs.map(s => s.name).join(','), pond: !!pondLook() }; });
    t.ok(town.n >= 15 && town.close.length === 0, 'Hearthvale: no two people stand so close that their names run together: ' + town.close.join('; '));
    t.ok(town.hilde && town.qh && town.hilde[0] === town.qh[0] && town.hilde[1] === town.qh[1], 'a moved story giver and their quest record agree: ' + town.hilde + ' / ' + town.qh);
    t.ok(town.off !== '#0b0d12' && /^rgba/.test(town.off) && town.pat, 'past the map edge: the ground colour with a forest, not black: ' + town.off);
    t.ok(/Market Square/.test(town.sign) && !/Market Row/.test(town.sign), /* (v2.3.439) the new Hearthvale's quarters */ "Hearthvale's sign no longer shares a name with Aurelmark's district: " + town.sign);
    t.ok(town.pond, 'the duck pond gets a stone rim');
    const cap = await g.ev(async () => { enterZone('capital'); await new Promise(r => setTimeout(r, 900)); P.x = 14 * TILE; P.y = 12 * TILE;
      await new Promise(r => setTimeout(r, 900)); const zn = document.getElementById('zName').textContent, ban = document.getElementById('zoneBanner'), bt = ban ? ban.textContent : '';
      const folk = Z.npcs.filter(n => n.folk), at0 = folk.map(n => n.x + ',' + n.y).join('|');
      for (const f of folk) f.rest = 0; await new Promise(r => setTimeout(r, 2500)); const moved = folk.filter((n, i) => n.x + ',' + n.y !== at0.split('|')[i]).length;
      const wet = folk.filter(n => Z.t[Math.floor(n.y / TILE) * Z.w + Math.floor(n.x / TILE)] === 3).length;
      const f = folk[0]; openNpc(f); const said = f.bubble && f.bubble.txt; const pan = typeof panel !== 'undefined' && panel && !panel.hidden && panel.dataset.kind;
      const mark = npcMark(f); P.x = 3 * TILE; P.y = 21 * TILE; await new Promise(r => setTimeout(r, 900)); const zn2 = document.getElementById('zName').textContent;
      return { zn, zn2, bt, n: folk.length, moved, wet, said, pan, mark }; });
    t.ok(/Aurelmark · Artisans' Row/.test(cap.zn) && !/Artisans' Row/.test(cap.bt), /* (v2.3.440) the new district names */ 'the district is added to the region name, not a big title in the middle: ' + cap.zn);
    t.ok(cap.zn2 === 'Aurelmark', 'between districts the name is just the city: ' + cap.zn2);
    t.ok(cap.n >= 6 && cap.moved >= 3 && cap.wet === 0, 'townsfolk stroll around Aurelmark, never into the pond: ' + cap.n + ' folk, ' + cap.moved + ' moved, ' + cap.wet + ' in water');
    t.ok(cap.said && !cap.pan && cap.mark === null, 'tapping one: they say something, no shop opens, no marker over their head: ' + cap.said);
    const back = await g.ev(async () => { enterZone('town'); await new Promise(r => setTimeout(r, 600)); return { zn: document.getElementById('zName').textContent, folk: Z.npcs.some(n => n.folk) }; });
    t.ok(back.zn === 'Hearthvale' && !back.folk, 'back in Hearthvale: plain name, no Aurelmark townsfolk: ' + back.zn);
  } finally { await g.close(); } };
