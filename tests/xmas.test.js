// v2.3.467 Christmas (Dec 20-31 on top of Frostfall): Candy Canes from kills, Pim's hat and cookie, a gift once a day, the tree
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Jolly', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const cal = await A.ev(() => { const at = (m, d) => Date.UTC(2026, m, d, 5); return [xmasNow(at(11, 19)), xmasNow(at(11, 20)), xmasNow(at(11, 31)), xmasNow(at(0, 2)), festNow(at(11, 24))].join(','); });
    t.ok(cal === 'false,true,true,false,snow', 'Christmas runs December 20-31 and Frostfall stays on: ' + cal);
    const drop = await A.ev(() => { enterZone('meadow'); const real = xmasNow; const kill = () => { const m = mobs.find(x => !x.dead); m.myDmg = 5; const n0 = loot.filter(l => l.id === 'candytok').length; const r = Math.random; Math.random = () => .001; killMob(m); Math.random = r; return loot.filter(l => l.id === 'candytok').length - n0; };
      xmasNow = () => true; const got = kill(); xmasNow = () => false; const after = kill(); xmasNow = real; return { got, after }; });
    t.ok(drop.got === 1 && drop.after === 0, 'Candy Canes drop only during Christmas ' + JSON.stringify(drop));
    const pim = await A.ev(() => { const real = xmasNow; xmasNow = () => true; P.inv = []; P.xmasGift = null; giveItem('candytok', 30); enterZone('town'); openNpc(Z.npcs.find(n => n.role === 'festival'));
      const box = !!panel.querySelector('.xmbox'); PANEL_ACTS.xmasgift(); const gift = invFind('candytok').n === 33 && !!invFind('gingercookie'); PANEL_ACTS.xmasgift(); const once = invFind('candytok').n === 33;
      PANEL_ACTS.xmasbuy('prize'); const hat = P.inv.some(e => e.id === 'xmashat') && (invFind('candytok')||{n:0}).n === 3; closePanel(); xmasNow = () => false; openNpc(Z.npcs.find(n => n.role === 'festival')); const gone = !panel.querySelector('.xmbox'); closePanel(); xmasNow = real;
      return { box, gift, once, hat, gone }; });
    t.ok(pim.box && pim.gone, 'Pim shows the Christmas part only during Christmas ' + JSON.stringify(pim));
    t.ok(pim.gift && pim.once, 'the gift under the tree gives 3 Candy Canes and a cookie, once a day');
    t.ok(pim.hat, '30 Candy Canes buy a Christmas Hat');
    const art = await A.ev(() => { const ok = id => { try { return !!itemIconURL(id); } catch (e) { return false; } }; let hatOk = true; try { drawHat('xmashat', 40, 40, 1); } catch (e) { hatOk = false; } return ok('candytok') && ok('xmashat') && ok('gingercookie') && hatOk; });
    t.ok(art, 'the new items have icons and the hat draws on the hero');
    // (v2.3.554) drawing the tree puts the drawing state back: its 1.35x size-up stayed on and the hero and everything drawn
    // after it came out bigger (a player's phone by the Chapel), and one unmatched save piled up every frame
    const bal = await A.ev(() => { const real = xmasNow; xmasNow = () => true; enterZone('town'); closePanel && closePanel(); const T = TILE, b = Z.buildings.find(b => b.kind === 'festival' || /Festival/.test(b.name || ''));
      P.x = (b.x + b.w / 2) * T; P.y = (b.y + b.h + 1) * T; camFX = camFY = null; let d = 0; const sv = ctx.save, rs = ctx.restore; ctx.save = function () { d++; return sv.apply(this, arguments); }; ctx.restore = function () { d--; return rs.apply(this, arguments); };
      let tree = 0; const xt = xmasTree; xmasTree = function () { tree++; return xt.apply(this, arguments); };
      try { render(); render(); } finally { delete ctx.save; delete ctx.restore; xmasTree = xt; xmasNow = real; } const m = ctx.getTransform(); return { d, tree, a: m.a, e: m.e, f: m.f, dpr: DPR }; });
    t.ok(bal.tree >= 1 && bal.d === 0 && bal.a === bal.dpr && bal.e === 0 && bal.f === 0, 'drawing the Christmas tree leaves the screen drawing exactly as it found it ' + JSON.stringify(bal));
  } finally { await A.close(); }
};
