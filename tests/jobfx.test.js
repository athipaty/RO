// v2.3.217: every job change (first, second, third) plays a big effect in the new job's colour (js/jobfx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Changer', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; const out = {};
      let old = new Set(); const mark = () => { old = new Set(fx); return 0; }; const seen = () => fx.filter(f => !old.has(f) && /^jc/.test(f.k));
      let t1 = mark(); P.jl = 10; out.ok1 = becomeJob('arcanist'); await w(30); const a = seen(t1); out.first = { kinds: [...new Set(a.map(f => f.k))], tier: (a[0] || {}).tier, col: (a[0] || {}).col };
      await w(300);
      // second job: the trial is skipped here; promoteNow's own work runs as in the game
      const to = Object.keys(JOB2).find(id => JOB2[id].base === 'arcanist'); trialDone = () => true; const T = TRIALS.arcanist; P.gold = 1e7; if (T && T.item) giveItem(T.item, T.items || 1);
      t1 = mark(); promoteNow(to); await w(30); const b = seen(t1); out.second = { cls: P.cls, to, tier: (b[0] || {}).tier, n: b.length };
      // nothing when no change happens
      t1 = mark(); promoteNow('nosuchjob'); becomeJob('warden'); await w(30); out.none = seen(t1).length;
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['jcGather', 'jcWings', 'jcSigil', 'jcCrest', 'jcShock', 'jcSparks']) for (const x of [0, .2, .5, .9, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, col: '#ff0000', col2: '#00ff00', tier: 3, seed: 2 }, x); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; });
    t.ok(r.ok1 && ['jcGather', 'jcWings', 'jcSigil', 'jcCrest', 'jcShock', 'jcSparks'].every(k => r.first.kinds.includes(k)) && r.first.tier === 1, 'the first job plays the full effect ' + JSON.stringify(r.first));
    t.ok(r.first.col && r.first.col !== '#ffd76a', 'in the new job\'s own colour (' + r.first.col + ')');
    t.ok(r.second.cls === r.second.to && r.second.tier === 2 && r.second.n >= 6, 'the second job plays it bigger (tier 2) ' + JSON.stringify(r.second));
    t.ok(r.none === 0, 'nothing plays when the job does not change');
    t.ok(r.errs.length === 0, 'every piece draws without errors, in Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
