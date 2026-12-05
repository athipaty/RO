// (v2.3.79, user request) quick movement skills: each family gets one; walls stop the move; others see the jump
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Mover', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(1200);
      const out = {};
      // every family has its move
      const fam = { shade: ['shadowhop', 'shadowswap'], arcanist: ['blink'], ranger: ['backflip'], cleric: ['guardswap'], forgehand: ['hammerleap'] };
      out.trees = [];
      for (const c in CLASSES) { const b = CLASSES[c].base || c; if (fam[b]) for (const id of fam[b]) if (!CLASSES[c].skills.includes(id)) out.trees.push(c + ':' + id); }
      const ms = mobs.filter(m => !m.dead && !m.d.boss);
      for (const m of ms) { m.d = { ...m.d, atk: 0, aggro: false, spd: 0, hp: 1e7, flee: 0, def: 0 }; m.hp = 1e7; m.x = P.x + 3000; m.y = P.y + 3000; }
      // find open ground: a spot with 260px clear to the east
      let sx = 0, sy = 0, bd = 1e9; const cx = Z.w * TILE / 2, cy = Z.h * TILE / 2; for (let y = 64; y < Z.h * TILE - 64; y += 16) for (let x = 200; x < Z.w * TILE - 340; x += 16) { const d = Math.hypot(x - cx, y - cy); if (d < bd && clearLine(x - 150, y, x + 260, y) && canStand(x, y, PR)) { bd = d; sx = x; sy = y; } }
      const zone0 = zoneId;
      const reset = () => { P.x = sx; P.y = sy; P.cd = {}; P.sp = 9999; P.casting = null; P.path = []; P.target = null; MV.jump = null; };
      const m = ms[0]; const put = d => { m.x = m.sx = sx + d; m.y = m.sy = sy; m.state = "idle"; m.hp = 1e7; m.dead = false; m.ail = null; };
      const until = async f => { const t0 = performance.now(); while (!f() && performance.now() - t0 < 6000) await sleep(10); };
      // count the hits that land on each monster (its HP can be topped up again by the game while the test runs)
      const hits = new Map(); { const keep = dealPhys; dealPhys = function (t) { hits.set(t, (hits.get(t) || 0) + 1); return keep.apply(this, arguments); }; }
      const hitN = t => hits.get(t) || 0;
      // Shield Charge: a tap charges in
      P.cls = 'bulwark'; P.skills = { shieldcharge: 5, shadowhop: 5, shadowswap: 5, blink: 5, backflip: 5, hammerleap: 5 }; S = computeStats();
      reset(); put(170); P.target = m; useSkill('shieldcharge'); out.scJump = !!MV.jump; await until(() => !MV.jump); out.scNear = Math.hypot(P.x - m.x, P.y - m.y); out.scHp = hitN(m) > 0;
      // Shadow Hop: in and back again (every jump is recorded)
      const jumps = []; { const keep = mvJump; mvJump = function (x, y, o) { jumps.push(Math.round(x - sx)); return keep.apply(this, arguments); };
        reset(); put(150); P.target = m; window.__nh = hitN(m); useSkill('shadowhop'); await until(() => jumps.length >= 2 && !MV.jump); mvJump = keep; }
      out.hopOut = jumps[0]; out.hopBack = Math.abs(jumps[1]); out.hopHp = hitN(m) > window.__nh; out.hopDbg = jumps.join(',');
      // Shadow Swap: trade places
      reset(); put(150); P.target = m; useSkill('shadowswap'); await until(() => !MV.jump);
      out.swapMe = Math.hypot(P.x - (sx + 150), P.y - sy); out.swapMob = Math.hypot(m.x - sx, m.y - sy);
      // Blink: aimed teleport, stopped by a wall
      reset(); aimStart('blink'); aimCast({ x: sx + 150, y: sy }); await until(() => !MV.jump); out.blinkX = P.x - sx;
      let wx = 0, wy = 0; for (let y = 64; y < Z.h * TILE - 64 && !wx; y += 16) for (let x = 64; x < Z.w * TILE - 340; x += 16) if (canStand(x, y, PR) && !clearLine(x, y, x + 200, y) && clearLine(x, y, x + 20, y)) { wx = x; wy = y; break; }
      out.wallFound = !!wx; P.x = wx; P.y = wy; P.cd = {}; aimStart('blink'); aimCast({ x: wx + 200, y: wy }); await until(() => !MV.jump);
      out.wallStand = canStand(P.x, P.y, PR); out.wallShort = P.x - wx < 200; out.wallClear = clearLine(wx, wy, P.x, P.y);
      // Backflip: shoots and hops away
      reset(); put(150); P.target = m; useSkill('backflip'); await until(() => !MV.jump); out.flipBack = sx - P.x;
      // Hammer Leap: jumps and slams
      reset(); put(160); m.hp = 1e7; const n0 = hitN(m); aimStart('hammerleap'); aimCast({ x: sx + 160, y: sy }); out.leapH = 0; const t1 = performance.now();
      while (MV.jump && performance.now() - t1 < 1500) { out.leapH = Math.max(out.leapH, mvHeight(MV.jump)); await sleep(10); }
      out.smash = fx.some(f => f.k === 'smash'); out.raised = typeof P.swingT === 'number' && now - P.swingT < 1; out.leapX = P.x - sx; out.leapHp = hitN(m) > n0;
      // the presence update carries the jump
      reset(); aimStart('blink'); aimCast({ x: sx + 100, y: sy }); out.mj = awOut().mj; await until(() => !MV.jump);
      // a fake other player sees it
      const o = { z: zoneId, rx: 0, ry: 0 }; mvIn(o, {}); mvIn(o, { mj: [5, 10, 10, 90, 10, 250, 30, 0] }); out.oJ = !!o.mvJ;
      // PvP reach is shorter
      out.range = SKILLS.blink.range; out.sameZone = zoneId === zone0;
      return out; });
    t.ok(!r.trees.length, 'every class of each family has its move ' + r.trees.join(','));
    t.ok(r.scJump && r.scNear < 50 && r.scHp, `a tapped Shield Charge charges in and hits (${Math.round(r.scNear)}px away)`);
    t.ok(r.hopOut > 90 && r.hopBack < 12 && r.hopHp, `Shadow Hop leaps in (${Math.round(r.hopOut)}px), hits and comes back (${Math.round(r.hopBack)}px off) jumps ${r.hopDbg}`);
    t.ok(r.swapMe < 12 && r.swapMob < 4, `Shadow Swap trades places (${Math.round(r.swapMe)} / ${Math.round(r.swapMob)}px)`);
    t.ok(Math.abs(r.blinkX - 150) < 4, `Blink lands where aimed (${Math.round(r.blinkX)}px)`);
    t.ok(r.wallFound && r.wallStand && r.wallShort && r.wallClear, 'a wall stops Blink on the near side');
    t.ok(r.flipBack > 80, `Backflip hops back ${Math.round(r.flipBack)}px`);
    t.ok(Math.abs(r.leapX - 160) < 4 && r.leapH > 30 && r.leapHp, `Hammer Leap arcs (${Math.round(r.leapH)}px high) and slams`);
    t.ok(r.smash && r.raised, 'Hammer Leap raises the weapon in the air and smashes it down on landing');
    t.ok(Array.isArray(r.mj) && r.mj.length === 9 && r.oJ, 'others are told about the jump and draw it');
    t.ok(r.sameZone, 'still in the same map');
    t.ok(r.range === 200, 'Blink reaches 200px outside player fights');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
