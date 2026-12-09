// v2.3.168: Aurelmark has a south gate (two towers, an arch, two guards) on the road to the Old Orchard, and back
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Southy', newRoom(), { zone: 'capital', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}; P.tut = 'done'; P.lv = 30; enterZone('capital'); await sleep(500);
      out.link = ZONES.capital.links.south === 'orchard' && ZONES.orchard.links.north === 'capital';
      out.portal = Z.portals.some(p => p.to === 'orchard' && p.side === 'south');
      out.towers = Z.buildings.filter(b => b.kind === 'gatetower' && b.sgate).length;
      out.guards = Z.npcs.filter(n => n.role === 'gateguard').map(n => n.name);
      const H = Z.D.h; out.open = [26, 27, 28, 29].every(x => !BLOCK[Z.t[(H - 1) * Z.w + x]]);
      openNpc(Z.npcs.find(n => n.role === 'gateguard')); await sleep(100); out.talk = panelKind === 'gateguard' && /Old Orchard/.test(document.getElementById('panel').textContent); closePanel();
      P.x = 28 * TILE; P.y = (H - 1.6) * TILE; await sleep(1500); out.to = zoneId;
      out.back = Z.portals.some(p => p.to === 'capital' && p.side === 'north');
      const pt = Z.portals.find(p => p.to === 'capital'); P.x = pt.x; P.y = pt.y; await sleep(1500); out.home = zoneId; out.at = Math.round(P.y / TILE);
      return out; });
    t.ok(r.link && r.portal, 'Aurelmark and the Old Orchard are joined by a south gate');
    t.ok(r.towers === 2 && r.open, 'two gate towers either side of an open road through the wall');
    t.ok(r.guards.length === 2 && r.talk, `two guards (${r.guards.join(', ')}); tapping one tells you about the road`);
    t.ok(r.to === 'orchard' && r.back, 'walking out of the gate takes you to the Old Orchard, which has a north gate back');
    t.ok(r.home === 'capital' && r.at >= 36, `and back again, arriving just inside the south gate (row ${r.at})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
