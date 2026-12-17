// (v2.3.302) bosses fight with job skills: each boss has a job family and three of its skills; the seed of a cast picks
// signature, job skill or both, the same in every game; warning circles fill up; the bestiary lists the job skills
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Boss', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1000);
    // (v2.3.424) bosses now land their blows through any FLEE: a harmless boss keeps the test hero alive while its moves are watched
    await g.ev(() => { for (const m of mobs) if (m.d && m.d.boss) m.d = { ...m.d, atk: 1 }; });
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
      return { boss: true, be: Object.keys(BE_ARTS).length, famOk, n: Object.keys(BJ_ARTS).length, ran, bad, same: a.join() === b.join(), kinds: [...new Set(a.map(x => x.split(':')[0]))], errs };
    });
    t.ok(r.boss && r.famOk, 'every boss has a job family with three of its skills');
    t.ok(r.ran === r.n && r.n === 18 + r.be, `all ${r.n} job skills run and show filling warning circles (${r.ran} ok${r.bad && r.bad.length ? ', bad: ' + r.bad.join(' ') : ''})`);
    t.ok(r.same && r.kinds.length === 2, `the same seed always picks the same skill, and both kinds come up (${r.kinds})`);
    t.ok(!r.errs.length, 'no errors while the skills play out ' + (r.errs || []).join(' | '));
    // (v2.3.303) boss moves: leap, charge, windwalk (vanish) and blink, from the server's event 'j'
    const mv = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const boss = mobs.find(m => m.d && m.d.boss); const out = {};
      for (const [mk, t, wu] of [['l', 1.1, 0], ['c', .55, .7], ['v', 1.6, 0], ['b', .6, 0]]) {
        P.hp = S.maxhp; const x0 = Math.round(boss.x), y0 = Math.round(boss.y), x1 = x0 + 120, y1 = y0 + 40;
        let drawn = 0; const od = drawMob; drawMob = function (m) { if (m === boss) drawn++; return od.apply(this, arguments); };
        mobSkillEvent(boss, { k: 'j', mk, x0, y0, x1, y1, t, w: wu }); await w(250);
        const hp0 = boss.hp; hurtMob(boss, 5); const hitWhile = boss.hp !== hp0 || boss.myDmg > (boss._md || 0);
        const shown = drawn; drawMob = od; // (drawn counts calls; vanish returns before the real draw)
        const gone = bjGone(boss); let landed = false; for (let i = 0; i < 80 && boss.bjMv; i++) await w(40);
        landed = Math.abs(boss.x - x1) < 3 && Math.abs(boss.y - y1) < 3;
        out[mk] = { gone, landed, done: !boss.bjMv };
        boss.x = x0; boss.y = y0; await w(200); }
      return out; });
    t.ok(mv.l && mv.l.gone && mv.l.landed && mv.v && mv.v.gone && mv.v.landed, `Titan Leap and Windwalk: it cannot be hit in the air or vanished, and it lands where the move said (${JSON.stringify(mv)})`);
    t.ok(mv.c && mv.c.landed && !mv.c.gone && mv.b && mv.b.landed && !mv.b.gone, 'Rampage and Blink end at the new spot (it can be hit meanwhile)');
    const solo = await g.ev(async () => { const boss = mobs.find(m => m.d && m.d.boss); boss.bjMvT = now + .5; boss.state = 'chase'; boss.sigT = now + 99; boss.sx = boss.x; boss.sy = boss.y; boss.bjMv = null;
      P.x = boss.x + 220; P.y = boss.y; let seen = null; const dead0 = P.dead; P.dead = false; P.hp = S.maxhp; const keep = setInterval(() => { P.hp = S.maxhp; }, 50);
      for (let i = 0; i < 40 && !seen; i++) { await new Promise(r => setTimeout(r, 150)); boss.state = 'chase'; if (boss.bjMv) seen = boss.bjMv.k[0]; if (Math.hypot(P.x - boss.x, P.y - boss.y) < 150) { P.x = boss.x + 220; P.y = boss.y; } }
      clearInterval(keep); return { seen, want: bjMoveKind(boss.d)[0], dead0 }; });
    t.ok(solo.seen === solo.want, `played alone the game moves the boss itself (${JSON.stringify(solo)})`);
    const best = await g.ev(async () => { openPanel('mob', 'hopperchief'); await new Promise(r => setTimeout(r, 300)); const el = panel.querySelector('.bjob'); return el ? el.textContent : ''; });
    t.ok(/Job skills/.test(best) && /Whirlwind/.test(best) && /Titan Slam/.test(best) && /Titan Leap/.test(best), 'the bestiary lists the boss\'s job skills and its move');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
