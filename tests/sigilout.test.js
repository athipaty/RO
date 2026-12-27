// (v2.3.740) Sigilwright Dorn takes sigils out of gear for gold: right price, right sigil, nothing lost or doubled
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Undoer', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 360, height: 740, deviceScaleFactor: 1 });
    const r = await g.ev(async () => {
      const w = ms => new Promise(q => setTimeout(q, ms)), o = {}; P.tut = 'done'; P.lv = 90;
      for (const a of ACH) if (!achData().got[a[0]]) achData().got[a[0]] = 1; // an achievement's gold may not land in the middle of this
      const sig = f => Object.keys(ITEMS).find(k => ITEMS[k].type === 'sigil' && ITEMS[k].kind === 'weapon' && f(ITEMS[k]));
      const A = sig(i => !i.bc && !i.radiant), R = sig(i => !i.bc && i.radiant), B = 'lupealpha_sig', RB = sig(i => i.bc && i.radiant);
      o.cost = [A, R, B, RB].map(soCost).join();
      o.missed = Object.values(MOBS).filter(m => m.boss && ITEMS[m.id + '_sig'] && soCost(m.id + '_sig') !== 200000).length;
      const wp = Object.keys(ITEMS).filter(k => ITEMS[k].type === 'weapon' && ITEMS[k].slots === 2);
      P.inv = [{ id: wp[1], uid: 902, r: 5, s: [R, RB], aw: { k: 'atk', v: 3, q: 0 } }]; P.eq.weapon = { id: wp[0], uid: 901, r: 0, s: [B, B] }; P.gold = 1000000; S = computeStats(); const atk2 = S.atk, bc2 = BCW.lupealpha;
      const n = id => P.inv.filter(e => e.id === id).reduce((a, e) => a + (e.n || 1), 0), b = (a, k) => panel.querySelector(`[data-act="${a}"][data-arg="${k}"]`);
      openPanel('fuse'); await w(80); o.fuse = !!b('fusego', '') || !!panel.querySelector('[data-act="fusego"]');
      b('sotab', 'out').click(); await w(400); o.rows = panel.querySelectorAll('.sosig').length;
      o.wide = [...panel.querySelectorAll('.solist *')].filter(e => e.getBoundingClientRect().right > panel.getBoundingClientRect().right).length;
      PANEL_ACTS.sogo('901:0'); o.noask = P.gold === 1000000 && P.eq.weapon.s[0] === B;
      b('soask', '901:0').click(); await w(400); o.asked = P.gold === 1000000 && P.eq.weapon.s[0] === B; b('soask', '').click(); await w(400); o.cancel = !panel.querySelector('.soask') && P.gold === 1000000;
      b('soask', '901:0').click(); await w(400); const go = b('sogo', '901:0'); go.click(); go.click(); PANEL_ACTS.sogo('901:0'); await w(100);
      o.boss = P.gold === 800000 && P.eq.weapon.s.length === 2 && P.eq.weapon.s[0] === null && P.eq.weapon.s[1] === B && n(B) === 1; o.stats = S.atk < atk2 && BCW.lupealpha === bc2 - 1;
      PANEL_ACTS.soask('902:1'); PANEL_ACTS.sogo('902:1'); const e = P.inv.find(x => x.uid === 902); o.bag = P.gold === 300000 && e.s[1] === null && e.s[0] === R && e.r === 5 && !!e.aw && n(RB) === 1;
      P.gold = 49999; refreshPanel(); await w(50); o.poor = b('soask', '902:0').disabled; PANEL_ACTS.soask('902:0'); PANEL_ACTS.sogo('902:0'); o.poor2 = P.gold === 49999 && e.s[0] === R;
      P.gold = 60000; TR.trade = { mine: { items: [], gold: 0 } }; PANEL_ACTS.soask('902:0'); PANEL_ACTS.sogo('902:0'); TR.trade = null; o.trade = P.gold === 60000 && e.s[0] === R;
      openSocket(B); SIGPICK.pick = 'eq:weapon'; PANEL_ACTS.sockok(); o.again = P.eq.weapon.s[0] === B && n(B) === 0 && S.atk === atk2;
      const saved = JSON.stringify(P); o.saved = JSON.parse(saved).eq.weapon.s.join() === [B, B].join();
      closePanel(); openPanel('fuse'); await w(50); o.first = SGO.tab === 'fuse'; P.inv = []; P.eq.weapon.s = [null, null]; PANEL_ACTS.sotab('out'); o.empty = !!panel.querySelector('.sonone');
      return o; });
    t.ok(r.cost === '10000,50000,200000,500000' && r.missed === 0, `prices by kind (${r.cost}), every boss sigil counts as one (${r.missed} missed)`);
    t.ok(r.fuse && r.first, 'Dorn still opens on fusing');
    t.ok(r.rows === 4 && r.wide === 0, `every socketed sigil is listed and fits a small phone (${r.rows})`);
    t.ok(r.noask && r.asked && r.cancel, 'the first tap only asks, and Cancel changes nothing');
    t.ok(r.boss && r.stats, 'one of two alike comes out, paid once even with quick taps, and the stats follow');
    t.ok(r.bag, 'gear in the bag keeps its refine and awakening');
    t.ok(r.poor && r.poor2, 'too little gold: nothing happens');
    t.ok(r.trade, 'not while trading');
    t.ok(r.again && r.saved, 'it can be socketed again in the freed slot');
    t.ok(r.empty, 'no sigils in your gear: it says so');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
