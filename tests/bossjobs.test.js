// (v2.3.302) bosses fight with job skills: each boss has a job family and three of its skills; the seed of a cast picks
// signature, job skill or both, the same in every game; warning circles fill up; the bestiary lists the job skills
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Boss', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1000);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
      const boss = mobs.find(m => m.d && m.d.boss) || null; if (!boss) return { boss: false };
      P.x = boss.x + 60; P.y = boss.y; const errs = []; const onErr = e => errs.push(String(e.message || e)); addEventListener('error', onErr);
      // every boss has a family with three known skills
      const allBosses = Object.values(MOBS).filter(d => d.boss || d.world), fams = allBosses.map(d => bjFamily(d));
      const famOk = fams.every(f => BJ_FAM[f] && BJ_FAM[f].arts.length === 3 && BJ_FAM[f].arts.every(a => BJ_ARTS[a]));
      // every job skill runs and puts filling warning circles down
      let ran = 0; const bad = [];
      for (const id of Object.keys(BJ_ARTS)) { const h0 = HZ.length, f0 = fx.filter(f => f.k === 'bwarn' || f.k === 'flare').length;
        try { bjCastArt(boss, id, P.x, P.y, 12345); } catch (e) { bad.push(id + ':' + e.message); }
        if (HZ.length > h0 && fx.filter(f => f.k === 'bwarn' || f.k === 'flare').length > f0) ran++; else bad.push(id); }
      // the same seed picks the same thing
      const pickOf = seed => { const n0 = BJ.casts, h0 = HZ.length; bossSigCast(boss, P.x, P.y, seed); return (BJ.casts > n0 ? 'job' : 'sig') + ':' + (HZ.length - h0); };
      const a = [1, 2, 3, 4, 5, 6, 7, 8].map(pickOf), b = [1, 2, 3, 4, 5, 6, 7, 8].map(pickOf);
      P.hp = S.maxhp; await w(3500); removeEventListener('error', onErr);
      return { boss: true, famOk, n: Object.keys(BJ_ARTS).length, ran, bad, same: a.join() === b.join(), kinds: [...new Set(a.map(x => x.split(':')[0]))], errs };
    });
    t.ok(r.boss && r.famOk, 'every boss has a job family with three of its skills');
    t.ok(r.ran === r.n && r.n === 18, `all ${r.n} job skills run and show filling warning circles (${r.ran} ok${r.bad && r.bad.length ? ', bad: ' + r.bad.join(' ') : ''})`);
    t.ok(r.same && r.kinds.length === 2, `the same seed always picks the same skill, and both kinds come up (${r.kinds})`);
    t.ok(!r.errs.length, 'no errors while the skills play out ' + (r.errs || []).join(' | '));
    const best = await g.ev(async () => { openPanel('mob', 'hopperchief'); await new Promise(r => setTimeout(r, 300)); const el = panel.querySelector('.bjob'); return el ? el.textContent : ''; });
    t.ok(/Job skills/.test(best) && /Whirlwind/.test(best) && /Titan Slam/.test(best), 'the bestiary lists the boss\'s job skills');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
