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
      P.inv = [{ id: wp[1], uid: 902, r: 5, s: [R, RB], aw: { k: 'atk', v: 3, q: 0 } }]; P.eq.weapon = { id: wp[0], uid: 901, r: 0, s: [B, B] }; P.gold = 1000000; const tg = n => { const e = invFind('sigiltongs'); if (e) takeItem('sigiltongs', e.n); if (n) giveItem('sigiltongs', n); }; tg(20); S = computeStats(); const atk2 = S.atk, bc2 = BCW.lupealpha;
      const n = id => P.inv.filter(e => e.id === id).reduce((a, e) => a + (e.n || 1), 0), b = (a, k) => panel.querySelector(`[data-act="${a}"][data-arg="${k}"]`);
      openPanel('fuse'); await w(80); o.fuse = !!b('fusego', '') || !!panel.querySelector('[data-act="fusego"]');
      b('sotab', 'out').click(); await w(400); o.rows = panel.querySelectorAll('.sosig').length;
      o.wide = [...panel.querySelectorAll('.solist *')].filter(e => e.getBoundingClientRect().right > panel.getBoundingClientRect().right).length;
      const K = u => soKey([P.eq.weapon, ...P.inv].find(x => x.uid === u)); const k1 = K(901) + ':0', k2 = K(902);
      PANEL_ACTS.sogo(k1); o.noask = P.gold === 1000000 && P.eq.weapon.s[0] === B;
      b('soask', k1).click(); await w(400); o.asked = P.gold === 1000000 && P.eq.weapon.s[0] === B; b('soask', '').click(); await w(400); o.cancel = !panel.querySelector('.soask') && P.gold === 1000000;
      b('soask', k1).click(); await w(400); const go = b('sogo', k1); go.click(); go.click(); PANEL_ACTS.sogo(k1); await w(100);
      o.boss = P.gold === 800000 && P.eq.weapon.s.length === 2 && P.eq.weapon.s[0] === null && P.eq.weapon.s[1] === B && n(B) === 1; o.stats = S.atk < atk2 && BCW.lupealpha === bc2 - 1;
      PANEL_ACTS.soask(k2 + ':1'); PANEL_ACTS.sogo(k2 + ':1'); const e = P.inv.find(x => x.uid === 902); o.bag = P.gold === 300000 && e.s[1] === null && e.s[0] === R && e.r === 5 && !!e.aw && n(RB) === 1;
      P.gold = 49999; refreshPanel(); await w(50); o.poor = b('soask', k2 + ':0').disabled; PANEL_ACTS.soask(k2 + ':0'); PANEL_ACTS.sogo(k2 + ':0'); o.poor2 = P.gold === 49999 && e.s[0] === R;
      P.gold = 60000; TR.trade = { mine: { items: [], gold: 0 } }; PANEL_ACTS.soask(k2 + ':0'); PANEL_ACTS.sogo(k2 + ':0'); TR.trade = null; o.trade = P.gold === 60000 && e.s[0] === R;
      openSocket(B); SIGPICK.pick = 'eq:weapon'; PANEL_ACTS.sockok(); o.again = P.eq.weapon.s[0] === B && n(B) === 0 && S.atk === atk2;
      // the effect: it plays over the window, a tap skips to the result, the next closes it, and it goes away by itself
      soxEnd(); await w(260); P.gold = 900000; openPanel('fuse'); PANEL_ACTS.sotab('out'); const kf = soKey(P.eq.weapon) + ':0', fx1 = () => document.getElementById('sigOutFx'); PANEL_ACTS.soask(kf); PANEL_ACTS.sogo(kf); const f = fx1();
      o.fx = !!f && n(B) === 1 && !f.classList.contains('show'); f.click(); o.fx = o.fx && f.classList.contains('show') && f.textContent.includes(ITEMS[B].name); await w(300); f.click(); await w(250); o.fxClosed = !fx1();
      openSocket(B); SIGPICK.pick = 'eq:weapon'; PANEL_ACTS.sockok(); soxPlay(wp[0], B); await w(3700); o.fxSelf = !fx1() && !SOX.run;
      const saved = JSON.stringify(P); o.saved = JSON.parse(saved).eq.weapon.s.join() === [B, B].join();
      // two pieces with the same number (one came from the shared Storage): the sigil comes out of the piece you tapped
      const X = { id: wp[0], uid: 950, r: 0, s: [A, null] }, Y = { id: wp[1], uid: 950, r: 0, s: [B, null] }; P.inv = [X, Y]; P.gold = 900000; tg(20); const ky = soKey(Y) + ':0'; PANEL_ACTS.soask(ky); PANEL_ACTS.sogo(ky);
      o.twin = Y.s[0] === null && X.s[0] === A && n(B) === 1 && n(A) === 0; openPanel('items'); o.tidy = X.uid !== Y.uid && uid > Y.uid && uid > X.uid;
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
    t.ok(r.fx && r.fxClosed && r.fxSelf, 'the effect shows the sigil, can be skipped, and closes by itself ' + [r.fx, r.fxClosed, r.fxSelf]);
    t.ok(r.twin && r.tidy, 'gear sharing a number: the right piece is opened, and the numbers are put right');
    t.ok(r.empty, 'no sigils in your gear: it says so');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
