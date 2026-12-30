// (v2.3.743) the Take out page tells the truth about limits: its numbers are the ones the game really uses
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Fair', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 360, height: 740, deviceScaleFactor: 1 });
    const r = await g.ev(async () => {
      const o = { bad: [], n: 0, marg: [] }; P.tut = 'done'; P.lv = 90; P.gold = 1e6; P.pet = null; P.buffs = {};
      const wp = Object.keys(ITEMS).find(k => ITEMS[k].type === 'weapon' && !ITEMS[k].b), sigs = Object.values(ITEMS).filter(i => i.type === 'sigil');
      const wear = (...s) => { P.eq = { weapon: { id: wp, uid: 1, r: 0, s }, armor: null, accessory: null, head: null, face: null, mouth: null }; S = computeStats(); return slRead(); };
      const got = k => STAT_KNEE[k] ? S[k] : (SFX[k] || 0);
      // every bonus with a limit, stacked far past it: added up, the page's figure is what the hero has
      const keys = new Set([...Object.keys(STAT_KNEE), ...Object.keys(SFX_CAP), 'res_fire', 'res_water', 'res_wind', 'res_earth', 'res_shadow']);
      for (const k of keys) { const id = sigs.filter(i => i.b && i.b[k] > 0).sort((a, b) => b.b[k] - a.b[k]).map(i => i.id)[0]; if (!id) continue; const n = Math.ceil(slKnee(k)[0] / ITEMS[id].b[k]) + 3;
        const L = wear(...Array(n).fill(id)), all = got(k); o.n++; if (Math.abs(slReal(k, L.raw[k]) - all) > .06 || !(all < L.raw[k])) o.bad.push(k + ' ' + slReal(k, L.raw[k]) + '/' + all);
        const m = (slGives(L, id).stats.find(x => x[0] === k) || [])[2]; wear(...Array(n - 1).fill(id)); if (m === undefined || Math.abs(all - got(k) - m) > .11) o.marg.push(k + ' ' + m + '/' + (all - got(k))); }
      // attack speed: what one sigil really adds
      const as = sigs.filter(i => i.b && i.b.aspd && !i.b.agi && !i.b.dex).sort((a, b) => b.b.aspd - a.b.aspd)[0]; P.st.agi = 99; P.st.dex = 60; { const L = wear(...Array(8).fill(as.id)), y = 1 / S.delay; wear(...Array(7).fill(as.id)); const y0 = 1 / S.delay; const m = slGives(L, as.id).stats.find(x => x[0] === 'aspd'); o.aspd = [slRate(L.rate) - y, m && m[2] / m[1], (slRate(L.rate) - slRate(L.rate * (1 + (L.raw.aspd - as.b.aspd) / 100) / (1 + L.raw.aspd / 100))) - (y - y0), L.rate > SL_ASPD]; }
      // boss powers
      P.st.agi = 1; const p = (...s) => { const L = wear(...s); return s.map(id => { const w = slGives(L, id).pw; return w ? w[1] : 'full'; }).join(); }, W = 'warlord_sig', RW = radId(W), Q = 'scarabqueen_sig';
      o.pow = [p(W), p(W, W), p(W, W, W, W), p(W, RW), p(Q, Q)].join(' | '); wear(W, W, W); o.used = BCW.warlord;
      const bf = P.buffs = { x: { until: now + 99, b: { aspd: 50 } } }; S = computeStats(); const d = S.delay; slRead(); o.clean = P.buffs === bf && S.delay === d;
      P.buffs = {}; wear(W); openPanel('fuse'); PANEL_ACTS.sotab('out'); o.ok = !!panel.querySelector('.slok') && !panel.querySelector('.sltag');
      const gr = sigs.find(i => i.id === 'skygriffin_sig'); wear(gr.id, gr.id, gr.id, W, W, W); refreshPanel(); await new Promise(q => setTimeout(q, 200)); o.over = /(^|\D)3 sigils, 1 more/.test(panel.querySelector('.slbox').textContent); o.box = panel.querySelectorAll('.slbox .slr:not(.slhd)').length; o.none = panel.querySelectorAll('.sltag.none').length;
      giveItem('sigiltongs', 20); refreshPanel(); const pr = panel.getBoundingClientRect(); o.out = [...panel.querySelectorAll('.slbox *, .sltag')].filter(e => e.getBoundingClientRect().right > pr.right).length;
      const wn = () => panel.querySelectorAll('.sltag.none').length, x = panel.querySelectorAll('.sobtn')[3]; window.FUSEFX_OFF = true; x.click(); panel.querySelector('[data-act="sogo"]').click(); o.after = wn(); return o; });
    t.ok(r.n >= 15 && !r.bad.length, `every limited bonus (${r.n}) shows what the hero really has ` + r.bad.join('; '));
    t.ok(!r.marg.length, 'and what one sigil really adds is the difference it makes when taken out ' + r.marg.join('; '));
    t.ok(Math.abs(r.aspd[0]) < .01 && r.aspd[1] < .95 && Math.abs(r.aspd[2]) < .02 && r.aspd[3], 'attack speed past 3.33/s too ' + JSON.stringify(r.aspd));
    t.ok(r.pow === 'full | full,full | 0,0,0,0 | 0.5,1 | 0.5,0.5' && r.used === 2, 'boss powers stop at 2x, six of them at 1.5x: ' + r.pow);
    t.ok(r.clean, 'reading it leaves the hero and the buffs as they were');
    t.ok(r.ok, 'under every limit it says all is counted in full');
    t.ok(r.over && r.box === 2 && r.none === 3 && r.out === 0, 'past a limit: a line for each, tags on the sigils, all inside a small phone ' + [r.box, r.none, r.out]);
    t.ok(r.after === 0, 'take one of three out and the warning goes away');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
