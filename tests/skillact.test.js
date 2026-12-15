// (v2.3.424) a skill is acted out: the hero plants their feet for a moment (no walking by keys) and the body plays the
// skill's motion; afterwards walking works again. Every active skill has a motion.
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Actor', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      for (const o of mobs) { o.x = 20; o.y = 20; }
      await wait(600); P.skills.firstaid = 1; P.cd = {}; P.sp = 9999; P.hp = 1; P.target = null;
      const x0 = P.x, y0 = P.y; useSkill('firstaid'); const act = P.act && P.act.m;
      keys.d = true; await wait(Math.max(60, (P.act.lock - (now - P.act.t0)) * 1000 - 120));
      const moved = Math.hypot(P.x - x0, P.y - y0), pose = typeof actPose === 'function' && !!actPose(P);
      await wait(600); const after = Math.hypot(P.x - x0, P.y - y0); keys.d = false;
      const missing = Object.entries(SKILLS).filter(([id, s]) => s.kind !== 'passive' && !ACT_M[actMotionOf(id, P.cls)]).map(([id]) => id);
      const unlisted = Object.entries(SKILLS).filter(([id, s]) => s.kind !== 'passive' && !ACT_OF[id]).map(([id]) => id);
      return { act, moved, pose, after, missing, unlisted };
    });
    t.ok(r.act === 'bandage', `First Aid plays its own motion (${r.act})`);
    t.ok(r.moved < 1 && r.pose, `the hero stands still while acting, holding D (moved ${r.moved.toFixed(1)}px)`);
    t.ok(r.after > 20, `and walks again once the act is done (${r.after.toFixed(0)}px)`);
    t.ok(!r.missing.length, 'every active skill has a motion ' + r.missing.join(','));
    t.ok(!r.unlisted.length, 'every active skill is given its motion by name ' + r.unlisted.join(','));
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
