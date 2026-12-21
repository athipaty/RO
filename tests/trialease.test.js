// (v2.3.622) an easier first-job trial: fewer kills and drops, and Corvin's Blessing against your trial monster only
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Easy', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(() => {
      const needs = Object.entries(TRIALS).map(([k, T]) => k + ':' + T.need + '/' + T.items).join(' ');
      P.cls = 'warden'; P.jl = 40; S = computeStats();
      const fake = id => ({ d: MOBS[id], hp: 99999, x: P.x + 40, y: P.y, idx: 0 });
      const hit = (id, n) => { const m = fake(id), h0 = m.hp; hurtMob(m, n, false, 'phys'); return h0 - m.hp; };
      const hurt = (id, n) => { P.hp = 99999; const h0 = P.hp; hurtPlayer(n, MOBS[id].name); return h0 - P.hp; };
      const before = { hit: hit('bonearcher', 100), hurt: hurt('bonearcher', 100) };
      openPanel('job'); panel.querySelector('[data-act="trial"]').click();
      const on = { hit: hit('bonearcher', 100), hurt: hurt('bonearcher', 100), other: hit('wraith', 100), otherHurt: hurt('wraith', 100) };
      const note = (panel.querySelector('.trease') || {}).textContent || '';
      P.trial = null; const after = { hit: hit('bonearcher', 100) }; P.hp = 1; closePanel();
      return { needs, before, on, after, note };
    });
    t.ok(/warden:15\/8/.test(r.needs) && /cleric:15\/6/.test(r.needs) && /shade:15\/8/.test(r.needs) && /forgehand:15\/8/.test(r.needs), 'every trial asks for 15 kills and fewer drops: ' + r.needs);
    t.ok(r.before.hit === 100 && r.before.hurt === r.on.otherHurt, 'no blessing before the trial starts');
    t.ok(r.on.hit === 150 && Math.abs(r.on.hurt / r.before.hurt - .6) < .01, `on the trial you hit the trial monster 50% harder and take 40% less (${r.on.hit}, ${r.on.hurt})`);
    t.ok(r.on.other === 100 && r.on.otherHurt === r.before.hurt, 'other monsters are unchanged');
    t.ok(r.after.hit === 100, 'the blessing ends with the trial');
    t.ok(/50%/.test(r.note) && /40%/.test(r.note), 'the trial card tells you about the blessing: ' + r.note);
  } finally { await g.close(); }
};
