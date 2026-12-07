// (v2.3.110, user request) more slots on map-set gear: Lucky Forge rolls 1-3 slots, a Map Prism from the bosses adds one (up to 3)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Prism', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const out = {}, real = Math.random;
      out.odds = [rcLuckySlots(.01), rcLuckySlots(.1), rcLuckySlots(.5), rcLuckySlots(.99)].join('');
      // forge at the smithy: a lucky roll gives 3 slots, a plain one 1
      const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40; P.gold = 1e7; P.rcKnown = { rc_meadow_h: 1 };
      const forge = roll => { const rc = RC_PIECE.rc_meadow_h.r; for (const [id, k] of Object.entries(rc[2])) giveItem(id, k); Math.random = () => roll; try { rcMake('rc_meadow_h'); } finally { Math.random = real; } return P.inv.filter(e => e.id === 'rc_meadow_h').pop(); };
      const lucky = forge(.01), plain = forge(.9); out.lucky = lucky.s.length; out.plain = plain.s.length; out.name = itemName(lucky);
      // the Map Sets page shows the odds and your pieces with an Add slot button (disabled with no prism)
      openPanel('craft'); CRAFT.tab = 'region'; refreshPanel(); await sleep(50);
      const btn = () => panel.querySelector(`[data-act="rcprism"][data-arg="${plain.uid}"]`);
      out.page = /Lucky forge/.test(panel.textContent) && /Greenmoss Prism/.test(panel.textContent); out.offNoPrism = !!btn() && btn().disabled;
      // a prism adds a slot; a full piece says Max; other sets' pieces are not touched
      giveItem('rcprism_meadow', 3); refreshPanel(); await sleep(30); out.on = !btn().disabled;
      PANEL_ACTS.rcprism(plain.uid); out.after = plain.s.length; out.used = haveN('rcprism_meadow') === 2;
      PANEL_ACTS.rcprism(lucky.uid); out.capped = lucky.s.length === 3 && haveN('rcprism_meadow') === 2;
      refreshPanel(); await sleep(30); const lb = panel.querySelector(`[data-act="rcprism"][data-arg="${lucky.uid}"]`); out.maxBtn = lb && lb.disabled && /Max/.test(lb.textContent);
      // worn pieces get a slot too
      const worn = forge(.9); P.inv.splice(P.inv.indexOf(worn), 1); P.eq.head = worn; PANEL_ACTS.rcprism(worn.uid); out.worn = worn.s.length === 2;
      // drops: a meadow boss sometimes drops the prism
      enterZone('meadow'); await sleep(400); const m = mobs.find(x => !x.dead); m.d = { ...m.d, boss: true }; m.myDmg = 5; m.hp = 0; Math.random = () => 0.01; try { killMob(m); } finally { Math.random = real; } await sleep(50);
      out.drop = (typeof loot !== 'undefined' ? loot : []).some(l => l.id === 'rcprism_meadow');
      { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); drawItemIcon(g, 'rcprism_meadow'); out.icon = g.getImageData(16, 20, 1, 1).data[3] > 200; }
      // saves keep the slots
      const sv = JSON.parse(JSON.stringify(P)); out.saved = sv.inv.find(e => e.uid === lucky.uid).s.length === 3;
      return out; });
    t.ok(r.odds === '3211', 'lucky forge odds: 5% three, 18% two, else one ' + r.odds);
    t.ok(r.lucky === 3 && r.plain === 1 && /\[3\]/.test(r.name), 'a lucky forge makes a 3-slot piece, a plain one 1 slot ' + JSON.stringify(r));
    t.ok(r.page && r.offNoPrism && r.on, 'the Map Sets page shows the odds, your pieces and the Add slot button');
    t.ok(r.after === 2 && r.used && r.capped && r.maxBtn && r.worn, 'a prism adds one slot, up to 3, worn or in the bag');
    t.ok(r.drop && r.icon && r.saved, 'bosses drop the prism, it has a picture, slots are saved');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
