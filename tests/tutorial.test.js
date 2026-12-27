// First steps for new players (js/tutorial.js): the tip card walks a new character through walking, Elder Hollis,
// the meadow, a fight, loot and stat points; it can be skipped; older characters never see it.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Newbie', newRoom(), { server: 'http://127.0.0.1:9', fresh: true });
  try {
    await wait(1500);
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms)), out = {}, card = () => document.getElementById('tutCard'), txt = () => card() && !card().hidden ? card().textContent : '';
      // (v2.3.307) a new hero starts in Greenmoss Meadow: walk, (the meadow ticks itself), fight, loot, stat points, Elder Hollis, level up
      out.start = P.tut === 0 && /walk/i.test(txt()) && zoneId === 'meadow';
      P.x += 140; await w(1100); out.walk = TUT_STEPS[P.tut].k === 'kill' && /monster/.test(txt());
      const m = mobs.find(x => !x.dead); questKill(m.d.id); await w(500); out.kill = TUT_STEPS[P.tut].k === 'loot' && /Pick up/.test(txt());
      loot.push({ uid: 99999, id: 'red', n: 1, x: P.x, y: P.y, t0: now - 1, exp: now + 60 }); pickUp(loot[loot.length - 1]); await w(500);
      out.loot = TUT_STEPS[P.tut].k === 'points' && /stat points/.test(txt()) && document.querySelector('.qk[data-open="status"]').classList.contains('tutGlow');
      P.statPts = 0; await w(500); out.grow = TUT_STEPS[P.tut].k === 'grow' && /until Lv 3 \(now Lv 1\)/.test(txt()) && goalWhat().zone === 'meadow'; P.lv = 2; await w(500); out.grow = out.grow && /now Lv 2/.test(txt()); P.lv = 3; await w(500); out.points = TUT_STEPS[P.tut].k === 'talk' && /Head back west/.test(txt()) && /Elder Hollis/.test(txt()) && !document.querySelector('.qk[data-open="status"]').classList.contains('tutGlow');
      enterZone('town'); await w(400); out.townTalk = /^First steps\s*Talk to Elder Hollis/.test(txt());
      P.statPts = 5; const id = Object.keys(QUESTS).find(k => QUESTS[k].from === 'hollis'); QS().active[id] = { k: {} }; await w(500); out.talk = TUT_STEPS[P.tut].k === 'stats';
      openPanel('status'); await w(400); out.hiddenInWindow = card().hidden; panel.querySelector('[data-act="stat"][data-arg="str"]').click(); PANEL_ACTS.pendsave(); closePanel(); await w(600);
      out.stats = P.tut === 'done' && /Well done/.test(txt());
      card().querySelector('[data-tut]').click(); await w(400); out.closed = card().hidden;
      // the skip button, and an older character
      P.tut = 0; await w(400); card().querySelector('[data-tut="skip"]').click(); await w(400); out.skip = P.tut === 'done' && card().hidden;
      return out;
    });
    t.ok(r.start, 'a new character starts in Greenmoss Meadow with the first tip: walk');
    t.ok(r.walk && r.kill && r.loot, 'in the meadow: walking, a fight and picking up loot tick off in order');
    t.ok(r.grow, 'the card keeps a new hero fighting to Lv 3, and shows the level');
    t.ok(r.points && r.townTalk && r.talk, 'then stat points (Stats glows), the way back to town, and Elder Hollis');
    t.ok(r.hiddenInWindow, 'the tip hides while a window is open');
    t.ok(r.stats && r.closed, 'spending stat points finishes the steps, and Got it closes the card');
    t.ok(r.skip, 'Skip tips turns them off');
    const mv = await g.ev(() => [4, 5, 6].map(n => { P.tut = n; P.tutV = 3; tutStart(); return TUT_STEPS[P.tut].k; }).join());
    t.ok(mv === 'points,talk,stats', 'an older save keeps its step');
    const old = await g.ev(() => { P.tut = undefined; P.lv = 20; tutStart(); return P.tut; });
    t.ok(old === 'done', 'an older character never sees the tips');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
