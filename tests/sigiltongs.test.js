// (v2.3.762, owner's idea) Sigil Tongs: bosses drop shards, Garrow in Aurelmark smelts them, Dorn uses them up
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const eq = (a, b, m) => t.ok(a === b, m + (a === b ? '' : ' got ' + a));
  const A = await player('Tongs', newRoom(), { zone: 'capital', server: 'http://127.0.0.1:9' });
  try {
    await A.page.setViewport({ width: 360, height: 740, deviceScaleFactor: 1 });
    const r = await A.ev(async () => {
      const w = ms => new Promise(q => setTimeout(q, ms)), o = {}; P.tut = 'done'; P.lv = 80; await w(600); for (const a of ACH) if (!achData().got[a[0]]) achData().got[a[0]] = 1;
      const ch = m => ((m.drops || []).find(d => d[0] === 'tongshard') || [])[1], has = Object.values(MOBS).filter(ch);
      o.drop = has.every(m => (m.boss || m.world) && ch(m) === (m.world ? 1 : .15)) && Object.values(MOBS).filter(m => (m.drops || []).some(d => d[0] === 'guildshard')).every(ch) && has.length > 20;
      o.recipes = BC_LIST.every(r => r.mat !== 'tongshard' && r.mat !== 'guildshard'); o.whole = !Object.values(MOBS).some(m => (m.drops || []).some(d => d[0] === 'sigiltongs'));
      o.pics = itemIconURL('sigiltongs') !== itemIconURL('tongshard') && itemIconURL('tongshard') !== itemIconURL('guildshard');
      const give = () => { P.inv = []; giveItem('tongshard', 3); giveItem('emberore', 10); giveItem('glintstone', 10); P.gold = 60000; P.bossMk = { hopperchief: 3, lupealpha: 9 }; }, pan = document.getElementById('panel');
      const two = () => { PANEL_ACTS.tgmake(); PANEL_ACTS.tgmake(); return haveN('sigiltongs'); };
      give(); P.x = 3 * TILE; P.y = 3 * TILE; PANEL_ACTS.tgsrc('lupealpha'); o.far = two(); TGUI.src = []; TGUI.arm = 0;
      const n = Z.npcs.find(x => x.role === 'smith'); P.x = n.x + 30; P.y = n.y + 30; openPanel('smith'); PANEL_ACTS.smtab('boss'); await w(80); o.opens = !!pan.querySelector('[data-act="tgmake"]');
      o.none = two(); pan.querySelector('[data-act="tgsrc"][data-arg="hopperchief"]').click(); await w(30); o.part = tgPlan().got + ',' + two(); PANEL_ACTS.tgsrc('lupealpha'); await w(30);
      o.wide = [...pan.querySelectorAll('.bdboard *')].filter(e => e.getBoundingClientRect().right > pan.getBoundingClientRect().right).length;
      PANEL_ACTS.tgmake(); o.first = haveN('sigiltongs'); const g = P.gold; PANEL_ACTS.tgmake(); o.made = [haveN('sigiltongs'), haveN('tongshard'), haveN('emberore'), haveN('glintstone'), g - P.gold, bcMarks('hopperchief'), bcMarks('lupealpha')].join();
      // at Dorn's
      const S0 = f => Object.keys(ITEMS).find(k => ITEMS[k].type === 'sigil' && ITEMS[k].kind === 'weapon' && f(ITEMS[k])), pl = S0(i => !i.bc && !i.radiant), ra = S0(i => !i.bc && i.radiant), bo = 'lupealpha_sig', rb = S0(i => i.bc && i.radiant);
      o.need = [pl, ra, bo, rb].map(soTongs).join(); const e = { id: 'warblade', uid: 9001, s: [pl, ra, bo, rb] }; P.inv = [e]; P.gold = 5e6; openPanel('fuse'); PANEL_ACTS.sotab('out');
      const out = i => { const k = soKey(e) + ':' + i; PANEL_ACTS.soask(k); PANEL_ACTS.sogo(k); if (typeof soxEnd === 'function') soxEnd(); return e.s[i] === null; };
      o.out0 = [0, 1, 2, 3].map(out).join(); giveItem('sigiltongs', 5); o.out1 = [1, 2, 3].map(out).join() + '|' + haveN('sigiltongs'); giveItem('sigiltongs', 1); o.out2 = out(3) + '|' + haveN('sigiltongs') + '|' + (5e6 - P.gold);
      o.shut = pan.querySelectorAll('.bdways').length; PANEL_ACTS.tghow(); await w(40); o.ways = pan.querySelectorAll('.bdways li').length; showItemCard('tongshard'); o.card = document.querySelectorAll('#itemCard .bdways li').length; hideItemCard(); return o; });
    t.ok(r.drop && r.whole, 'every boss carries shards (15%, world bosses always), nobody drops the tongs whole'); t.ok(r.recipes, 'boss gear recipes keep their own material'); t.ok(r.pics, 'both have their own picture');
    eq(r.far, 0, 'only at Garrow'); t.ok(r.opens, 'his Boss tab opens on the tongs'); eq(r.none, 0, 'no marks are picked for you'); eq(r.part, '3,0', 'three marks are not enough'); eq(r.wide, 0, 'fits a small phone');
    eq(r.first, 0, 'asks for a second tap'); eq(r.made, '1,0,0,0,50000,0,7', 'takes 3 shards, the ore, the gold and only the marks picked');
    eq(r.need, '0,1,2,3', 'tongs per kind of sigil'); eq(r.out0, 'true,false,false,false', 'without tongs only the plain one comes out'); eq(r.out1, 'true,true,false|2', 'uses 1 and 2'); eq(r.out2, 'true|0|760000', 'uses 3, and the gold is as before');
    eq([r.shut, r.ways, r.card].join(), '0,3,3', 'a tap, and the item cards, say where to get them'); t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
