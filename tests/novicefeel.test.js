// The Novice's first fights (v2.3.819): faster swings and no misses up to Lv 10, three swings in turn, damage unchanged
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Mali', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const o = {}, d = (cls, lv, rb) => { Object.assign(P, { cls, lv, reborn: rb }); S = computeStats(); return S.delay; };
      P.buffs = {}; P.pet = null; P.st = { str: 1, agi: 1, vit: 1, int: 1, dex: 1, luk: 1 }; o.lv1 = d('novice', 1, 0); o.lv10 = d('novice', 10, 0); o.lv11 = d('novice', 11, 0); o.rb = d('novice', 1, 1); o.war = d('warden', 5, 0);
      NVF.LV = 0; const a0 = (d('novice', 1, 0), S.atk); o.slow = S.delay; NVF.LV = 10; d('novice', 1, 0); o.atk = S.atk === a0;
      const rnd0 = Math.random; let miss = 0; const ft = floatT; floatT = (x, y, s) => { if (s === 'Miss') miss++; }; Math.random = () => .985;
      const mk = lv => { const m = spawnMob(Object.keys(MOBS).find(k => MOBS[k].lv === lv && !MOBS[k].boss) || Object.keys(MOBS)[0]); m.d = { ...m.d, lv, flee: 60, hp: 9e5, boss: 0 }; m.hp = 9e5; return m; };
      const e = mk(3), h = mk(9); dealPhys(e, 1); o.easy = miss; dealPhys(h, 1); o.hard = miss; Math.random = rnd0; floatT = ft;
      P.x = e.x + 25; P.y = e.y; e.dead = false; o.seq = []; for (let i = 0; i < 4; i++) { now += 1.1; basicAttack(e); o.seq.push(P.nvK); o.at = (P.meleeHit.at - now) / P.swingDur; now += .4; meleeImpact(); }
      o.dur = P.swingDur; o.kb = e.kbA;
      const ps = [0, 1, 2].map(k => JSON.stringify(hitPose({ cls: 'novice', nvK: k, face: 1, swingT: 5 }, .35, ITEMS.club))); o.poses = new Set(ps).size;
      // the weapon stays in the right hand from all four sides, in the fist, at an arm's length from the shoulder
      const c = document.createElement('canvas'), main = ctx, dw = drawWeaponShape, rd = rightArmDraw; ctx = c.getContext('2d'); o.side = []; o.reach = 0; o.drawn = 0;
      drawWeaponShape = function () { o.drawn++; return dw.apply(this, arguments); };
      rightArmDraw = function (v, W) { if (W.o) o.reach = Math.max(o.reach, Math.hypot(W.o.u * W.f - W.k * 7.4 * v.bw - W.o.s * W.f, W.o.h - 12)); return rd.apply(this, arguments); };
      try { for (const [face, back] of [[1, false], [-1, false], [1, true], [-1, true]]) { const q = { ...P, cls: 'novice', x: 50, y: 60, face, back, moving: false, sitting: false, riding: null, casting: null, act: null, held: true, swingT: 0 };
        o.side.push(rightArm(q, ITEMS.club).k); drawPlayerBody(q, 'club'); for (const nvK of [0, 1, 2]) for (const k of [.2, .41, .52, .7]) drawPlayerBody({ ...q, nvK, swingDur: .6, swingT: now - k * .6 }, 'club'); } }
      finally { drawWeaponShape = dw; rightArmDraw = rd; ctx = main; }
      o.bow = hitPose({ cls: 'novice', nvK: 0, swingT: 5 }, .35, { wt: 'bow' }); return o; });
    const near = (a, b) => Math.abs(a - b) < .01;
    t.ok(near(r.lv1 * 1.6, r.slow) && near(r.lv10, r.lv1), 'a Novice up to Lv 10 attacks 1.6 times as fast ' + JSON.stringify(r));
    t.ok(near(r.lv11, r.slow) && near(r.rb, r.slow) && r.war > 1.2, 'not from Lv 11, not reborn, not another job');
    t.ok(r.atk, 'the damage is unchanged');
    t.ok(r.easy === 0 && r.hard === 1, 'no misses on the first monsters, higher ones can still dodge');
    t.ok(r.seq.join() === '0,1,2,0' && r.poses === 3, 'three different swings in turn');
    t.ok(near(r.at, .5) && r.dur > .5 && r.dur < r.lv1, 'the blow lands when the weapon comes down, inside the time between attacks');
    t.ok(r.kb > 7 && r.bow === null, 'the monster is pushed further; a bow keeps its own draw');
    t.ok(r.side.join() === '-1,-1,1,1', "the weapon is in the hero's right hand from every side " + r.side);
    t.ok(r.drawn === 52, 'and drawn exactly once a picture, standing and swinging ' + r.drawn);
    t.ok(r.reach > 9 && r.reach < 17.5, 'the hand never leaves the reach of the arm ' + r.reach);
  } finally { await g.close(); }
};
