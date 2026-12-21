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
    // (v2.3.623) the Novice job stories
    const n = await g.ev(() => {
      const kills = ['ws2', 'rs3'].map(id => QUESTS[id].obj.find(o => o.kill)).map(o => o.kill + ':' + o.n).join(' ');
      P.cls = 'novice'; P.trial = null; const z0 = zoneId;
      const fake = id => ({ d: MOBS[id], hp: 99999, x: P.x + 40, y: P.y, idx: 0 });
      const hit = id => { const m = fake(id), h0 = m.hp; hurtMob(m, 100, false, 'phys'); return h0 - m.hp; };
      const hurt = id => { P.hp = 99999; hurtPlayer(100, MOBS[id].name); return 99999 - P.hp; };
      const s = QS(); const had = s.active.rs3; zoneId = 'heights';
      const off = { hit: hit('ridgeram'), hurt: hurt('ridgeram') };
      s.active.rs3 = { s: 0, k: {} };
      const on = { hit: hit('ridgeram'), hurt: hurt('ridgeram'), boss: hit('hornback') };
      zoneId = 'town'; const town = hit('ridgeram'); zoneId = z0;
      if (had) s.active.rs3 = had; else delete s.active.rs3; P.hp = 1;
      return { kills, off, on, town };
    });
    t.ok(n.kills === 'turnipsprite:4 ridgeram:3', 'the Novice job stories ask for fewer kills: ' + n.kills);
    t.ok(n.off.hit === 100 && n.on.hit === 150 && Math.abs(n.on.hurt / n.off.hurt - .6) < .01, `on a job story a Novice hits 50% harder and takes 40% less in the story regions (${n.off.hit}->${n.on.hit}, ${n.off.hurt}->${n.on.hurt})`);
    t.ok(n.on.boss === 100 && n.town === 100, 'bosses and other regions are unchanged');
  } finally { await g.close(); }
};
