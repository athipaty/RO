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
      o.bow = hitPose({ cls: 'novice', nvK: 0, swingT: 5 }, .35, { wt: 'bow' }); return o; });
    const near = (a, b) => Math.abs(a - b) < .01;
    t.ok(near(r.lv1 * 1.6, r.slow) && near(r.lv10, r.lv1), 'a Novice up to Lv 10 attacks 1.6 times as fast ' + JSON.stringify(r));
    t.ok(near(r.lv11, r.slow) && near(r.rb, r.slow) && r.war > 1.2, 'not from Lv 11, not reborn, not another job');
    t.ok(r.atk, 'the damage is unchanged');
    t.ok(r.easy === 0 && r.hard === 1, 'no misses on the first monsters, higher ones can still dodge');
    t.ok(r.seq.join() === '0,1,2,0' && r.poses === 3, 'three different swings in turn');
    t.ok(near(r.at, .5) && r.dur > .5 && r.dur < r.lv1, 'the blow lands when the weapon comes down, inside the time between attacks');
    t.ok(r.kb > 7 && r.bow === null, 'the monster is pushed further; a bow keeps its own draw');
  } finally { await g.close(); }
};
