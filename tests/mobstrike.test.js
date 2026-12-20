// (v2.3.557) monsters hit with their whole body: a wind-up before the swing, a strike toward whoever they hit, a hit arc,
// then back; three styles by kind; bosses keep their own 3D moves; the time a hit lands is unchanged
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Striker', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => {
      enterZone('meadow'); const n0 = now, out = {};
      const at = (m, tt) => { now = tt; const p = msPose(m); return p; };
      const d = MOBS.greylupe, m = { d, x: 0, y: 0, face: 1, lunge: 50 - (d.atkIv || 1.6), state: 'chase', moving: false };
      const wind = at(m, 49.9); m.lunge = 50; const hit = at(m, 50.07), back = at(m, 50.6);
      out.wind = !!wind && wind.f < 0; out.hit = !!hit && hit.f > .9 && hit.hit; out.back = back === null;
      out.kinds = [msKind(MOBS.greylupe), msKind(MOBS.claygolem), msKind(MOBS.cavebat), msKind(MOBS.bonearcher)].join();
      // aimed at you: you stand to the lower left of it, so it moves that way on screen
      P.x = 300; P.y = 400; P.dead = false; const m2 = { d, x: 340, y: 380, face: 1, lunge: 0 }; const a = msAim(m2); out.aim = a.x < -.5; out.aimV = a;
      // drawing every monster mid-strike and mid-wind-up throws nothing; a boss draws as before
      let bad = []; const c = document.createElement('canvas'); c.width = c.height = 200; const gg = c.getContext('2d'), main = ctx; ctx = gg;
      try { for (const id of Object.keys(MOBS)) { const dd = MOBS[id], mm = { d: dd, x: 100, y: 150, face: 1, ph: 0, hp: dd.hp, dead: false, hitF: -9, lunge: 50, kbT: 0, state: 'chase', moving: false, slowUntil: 0, id: 1 };
        for (const tt of [49.95, 50.03, 50.1, 50.3]) { now = tt; if (tt < 50) mm.lunge = 50 - (dd.atkIv || 1.6); else mm.lunge = 50; try { drawMob(mm); } catch (e) { bad.push(id + ':' + e.message); break; } } } } finally { ctx = main; now = n0; }
      out.bad = bad.slice(0, 3); return out; });
    t.ok(r.wind && r.hit && r.back, `a monster winds up before its swing, strikes forward with a hit arc, then settles back ${JSON.stringify(r)}`);
    t.ok(r.kinds === 'pounce,slam,swoop,shoot', 'beasts pounce, golems slam, flyers swoop, archers rock back: ' + r.kinds);
    t.ok(r.aim, 'the strike is aimed at the hero it hits');
    t.ok(r.bad.length === 0, 'every monster draws mid-attack without errors ' + r.bad.join(' '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
