// v2.3.133: in every job, an attack or buff never shares its symbol with a passive (Execution looked exactly like Blade Mastery).
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Look', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const bad = new Set(); for (const c in CLASSES) { const ids = (CLASSES[c].skills || []).filter(id => SKILLS[id]);
      for (const a of ids) for (const b of ids) { const A = SKILLS[a], B = SKILLS[b]; if (a < b && (A.kind === 'passive') !== (B.kind === 'passive') && A.g === B.g) bad.add(a + '/' + b); } }
      return { bad: [...bad], ex: SKILLS.execution.g !== SKILLS.bladecraft.g && skillIconURL('execution') !== skillIconURL('bladecraft') }; });
    t.ok(r.ex, 'Execution no longer looks like Blade Mastery');
    t.ok(!r.bad.length, `no active skill shares its symbol with a passive of the same job ${r.bad.join(', ')}`);
  } finally { await g.close(); }
};
