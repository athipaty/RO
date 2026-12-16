// v2.3.206 (user request): Map Sets need no recipe any more. Every piece forges from its materials,
// scrolls no longer drop, and old scrolls in a bag are bought back at their sell price.
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('RcBuy', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const out = {};
      // no scroll drops, even from a boss with a lucky roll
      const m = mobs.find(x => !x.dead); const real = Math.random; const n0 = (typeof loot !== 'undefined' ? loot : []).length;
      m.d = { ...m.d, boss: true }; m.myDmg = 5; m.hp = 0; Math.random = () => 0.001; try { killMob(m); } catch (e) {} Math.random = real; await sleep(50);
      out.noScroll = !(typeof loot !== 'undefined' ? loot : []).some(l => /^rcp_/.test(l.id));
      enterZone('town'); await sleep(600); const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40;
      P.rcKnown = {}; P.gold = 100000; P.lv = 30;
      const pan = () => document.getElementById('panel');
      openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50);
      out.noBuy = !pan().querySelector('[data-act="rcbuy"]') && !/Buy recipe|recipe scroll/i.test(pan().textContent);
      for (const [id, k] of Object.entries(RC_PIECE.rc_woods_h.r[2])) giveItem(id, k);
      refreshPanel(); await sleep(50);
      RCL.open = 'rc_woods_h'; refreshPanel(); const fb = pan().querySelector('[data-act="rcmake"][data-arg="rc_woods_h"]'); out.forgeBtn = !!fb && !fb.disabled;
      out.forgeAll = RC_SETS.every(s => pan().querySelector(`[data-act="rclopen"][data-arg="rc_${s.id}_h"]`)); // (v2.3.472) a tile; its Forge button shows when tapped
      PANEL_ACTS.rcmake('rc_woods_h'); await sleep(50); out.forged = P.inv.some(e => e.id === 'rc_woods_h');
      closePanel();
      // an old scroll in the bag is taken away and paid for
      const g1 = P.gold, val = sellValue('rcp_rc_woods_s') * 2; giveItem('rcp_rc_woods_s', 2); await sleep(1500);
      out.sold = [!P.inv.some(e => e.id === 'rcp_rc_woods_s'), P.gold - g1, val];
      // and the ones in storage (v2.3.207)
      const g2 = P.gold, v2 = sellValue('rcp_rc_woods_a') * 3; P.storage = [...P.storage, { id: 'rcp_rc_woods_a', n: 3 }, { id: 'red', n: 2 }]; await sleep(2000);
      out.stor = [!P.storage.some(e => e.id === 'rcp_rc_woods_a'), P.storage.some(e => e.id === 'red'), P.gold - g2, v2];
      return out; });
    t.ok(r.noScroll, 'no recipe scrolls drop from monsters');
    t.ok(r.noBuy, 'no "Buy recipe" buttons or recipe text in Map Sets');
    t.ok(r.forgeBtn && r.forgeAll, 'every set has a Forge button with no recipe');
    t.ok(r.forged, 'a piece forges from its materials alone');
    t.ok(r.sold[0] && r.sold[1] === r.sold[2], `old scrolls in the bag are bought back (+${r.sold[1]} gold)`);
    t.ok(r.stor[0] && r.stor[1] && r.stor[2] === r.stor[3], `old scrolls in storage are taken out and paid for, other items stay (+${r.stor[2]} gold)`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
