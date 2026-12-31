// Every melee job swings its own way (js/jobswing.js, v2.3.820): three moves each, the weapon in the right fist; looks only
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Swing', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const o = { bad: [], reach: 0, shots: 0, n: 0 }, wOf = c => Object.keys(ITEMS).find(k => ITEMS[k].wt === CLASSES[c].weapons[1]);
      const live = Object.keys(CLASSES).filter(c => ['warden', 'cleric', 'shade', 'forgehand'].includes(baseOf(c)) && !JOB_RETIRE[c]);
      o.live = live.length; o.noSet = live.filter(c => !jswSet({ cls: c }));
      const sig = (c, k) => [.2, .35, .41, .52, .7].map(q => { const h = hitPose({ cls: c, face: 1, nvK: k, swingT: 5, _hfx: 5 }, q, ITEMS[wOf(c)]); return [h.push, h.lean, h.hop, h.ang].map(v => v.toFixed(2)); }).join('|');
      const all = Object.keys(JSW_SET).flatMap(c => [0, 1, 2].map(k => sig(c, k))); o.moves = all.length; o.own = new Set(all).size;
      o.master = sig('dawnknight', 0) === sig('templar', 0) && hitPose({ cls: 'dawnknight', face: 1, nvK: 0, swingT: 5, _hfx: 5 }, .52, ITEMS[wOf('templar')]).ghost === true;
      const wand = ITEMS[Object.keys(ITEMS).find(k => ITEMS[k].wt === 'wand')]; o.wand = rightArm({ ...P, cls: 'cleric', swingT: 0, act: null }, wand) === null;
      // drawn from all four sides through every move: the weapon exactly once a picture, never out of the arm's reach
      const c = document.createElement('canvas'), main = ctx, dw = drawWeaponShape, rd = rightArmDraw; ctx = c.getContext('2d'); let drawn = 0;
      drawWeaponShape = function () { drawn++; return dw.apply(this, arguments); };
      rightArmDraw = function () { const q = rd.apply(this, arguments); if (q) o.reach = Math.max(o.reach, Math.hypot(q[2] - q[0], q[3] - q[1])); return q; };
      try { for (const cls of live) for (const [face, back] of [[1, false], [-1, false], [1, true], [-1, true]]) for (const nvK of [0, 1, 2]) for (const k of [0, .3, .41, .52, .8]) {
        const p = { ...P, cls, x: 50, y: 60, face, back, nvK, moving: false, sitting: false, riding: null, casting: null, act: null, held: true, swingDur: .6, swingT: k ? now - k * .6 : 0 }; drawn = 0; drawPlayerBody(p, wOf(cls)); o.n++;
        if (drawn !== 1) o.bad.push([cls, face, back, nvK, k, drawn].join()); if (p.face !== face || p.back !== back) o.bad.push(cls + ' turned'); } }
      finally { drawWeaponShape = dw; rightArmDraw = rd; ctx = main; }
      // a real attack: the moves in turn, the blow inside the swing, the speed from the hero's numbers alone
      Object.assign(P, { cls: 'warden', lv: 30 }); P.buffs = {}; S = computeStats(); o.delay = S.delay; JSW.on = false; o.delay0 = computeStats().delay; JSW.on = true;
      const m = spawnMob(Object.keys(MOBS)[0]); m.d = { ...m.d, hp: 9e5, boss: 0 }; m.hp = 9e5; m.dead = false; P.x = m.x + 25; P.y = m.y; o.seq = [];
      for (let i = 0; i < 4; i++) { now += 1.1; basicAttack(m); o.seq.push(P.nvK); o.at = (P.meleeHit.at - now) / P.swingDur; now += .5; meleeImpact(); } o.dur = P.swingDur; o.hit = m.hp < 9e5; return o; });
    t.ok(r.live >= 20 && !r.noSet.length, `every melee job in the game has its moves (${r.live}) ${r.noSet}`);
    t.ok(r.moves === 36 && r.own === 36, `12 sets of three, no two moves alike (${r.own}/${r.moves})`);
    t.ok(r.master, 'a master fights like the job it came from, with afterimages');
    t.ok(r.wand, 'a wand keeps its own motion');
    t.ok(!r.bad.length, `the weapon is drawn exactly once from every side (${r.n} pictures) ${r.bad.slice(0, 5)}`);
    t.ok(r.reach > 9 && r.reach < 15.1, 'the hand never leaves the reach of the arm ' + r.reach);
    t.ok(r.seq.join() === '0,1,2,0' && Math.abs(r.at - .5) < .01 && r.hit, 'the moves come in turn and the blow lands mid-swing ' + JSON.stringify([r.seq, r.at, r.dur]));
    t.ok(r.delay === r.delay0 && r.dur < r.delay, 'attack speed is untouched and a swing fits between attacks ' + r.delay);
  } finally { await g.close(); }
};
