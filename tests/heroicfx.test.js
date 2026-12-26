// v2.3.216: First Aid (every new player's first skill) and the base level up have richer effects (js/heroicfx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Fresh', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; const out = {};
      P.skills.firstaid = Math.max(1, P.skills.firstaid || 0); S = computeStats(); P.hp = Math.round(S.maxhp / 2); P.sp = S.maxsp;
      let t1 = now; P.cd = {}; useSkill('firstaid'); await w(30); out.fa = [...new Set(fx.filter(f => f.t0 >= t1).map(f => f.k))];
      await w(1500); t1 = now; const lv = P.lv; P.exp = expNeed(P.lv) - 1; gainExp(50, 0); await w(30);
      out.up = P.lv > lv; out.lu = [...new Set(fx.filter(f => f.t0 >= t1 - .001).map(f => f.k))];
      await w(200); t1 = now; gainExp(1, 0); await w(30); out.quiet = fx.filter(f => f.t0 >= t1 && /^lu/.test(f.k)).length;
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['faAura', 'faCross', 'faRings', 'faSpiral', 'luRune', 'luRibbons', 'luShock', 'luStars']) for (const a of [0, .2, .5, .9, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, seed: 5 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; });
    t.ok(['faAura', 'faCross', 'faRings', 'faSpiral'].every(k => r.fa.includes(k)), 'First Aid: a green glow, a cross over the head, healing rings and rising sparkles ' + JSON.stringify(r.fa));
    t.ok(r.up && r.lu.includes('lvpillar') && !['luRune', 'luShock', 'luRibbons', 'luStars', 'lvl'].some(k => r.lu.includes(k)), 'a level up is one calm light, without the old circle, ribbons, star rain and floating words (v2.3.663) ' + JSON.stringify(r.lu));
    t.ok(r.quiet === 0, 'EXP without a level up shows none of it');
    t.ok(r.errs.length === 0, 'every piece draws without errors, in Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
