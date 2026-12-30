// v2.3.816 (owner request): the guild war's arrow on the ground leads a new player, along ways one can walk
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Leaf', newRoom(), { server: 'http://127.0.0.1:9', fresh: true });
  try {
    await wait(900); const st = () => g.ev(() => { document.getElementById('zoneCard')?.classList.remove('show'); const h = document.getElementById('tpHand'); return { on: FA.on, hand: !!h && !h.hidden }; });
    await g.ev(() => { hurtP = () => {}; P.lv = 3; P.statPts = 0; window.stp = k => { P.tut = TUT_STEPS.findIndex(s => s.k === k); }; stp('talk'); enterZone('town'); });
    await st(); await wait(1200);
    const walk = await g.ev(async () => { const n = Z.npcs.find(n => n.name === 'Elder Hollis'), T = v => Math.floor(v / TILE); let b = null, bd = 0; for (let y = 3; y < Z.h - 3; y++) for (let x = 3; x < Z.w - 3; x++) { const X = (x + .5) * TILE, Y = (y + .5) * TILE, d = Math.hypot(X - n.x, Y - n.y); if (d > bd && canStand(X, Y, PR) && findPath(x, y, T(n.x), T(n.y))) { bd = d; b = [X, Y]; } }
      P.x = b[0]; P.y = b[1]; P.path = []; await new Promise(r => setTimeout(r, 600)); const h = document.getElementById('tpHand'), o = { from: Math.round(bd), on: FA.on, hand: !h.hidden }; let i = 0;
      while (i++ < 700 && FA.on) { const a = Math.atan2(Math.sin(FA.an) / 2, Math.cos(FA.an)), p = proj(P.x, P.y), w = unproj(p.x + Math.cos(a) * 60, p.y + Math.sin(a) * 60), d = Math.hypot(w.x - P.x, w.y - P.y) || 1; moveEnt(P, (w.x - P.x) / d * 7, (w.y - P.y) / d * 7, PR); await new Promise(r => requestAnimationFrame(r)); }
      o.left = Math.round(Math.hypot(n.x - P.x, n.y - P.y)); return o; });
    t.ok(walk.on && !walk.hand, 'far from Elder Hollis the arrow leads, and the hand at the edge is gone ' + JSON.stringify(walk));
    t.ok(walk.from > 700 && walk.left < 130, 'going only where it points brings you to him, right across the town');
    await wait(400); const near = await st(); t.ok(!near.on && near.hand, 'beside him the hand shows whom to tap ' + JSON.stringify(near));
    await g.ev(() => openPanel('status')); await wait(300); t.ok(!(await st()).on, 'no arrow behind a window'); await g.ev(() => { closePanel(); P.tut = 'done'; P.x += 400; goalChip(); }); await wait(500);
    const nov = await st(); t.ok(nov.on, 'after the first steps it follows the goal line');
    t.ok(await g.ev(async () => { SETS.goal = false; goalChip(); await new Promise(r => setTimeout(r, 200)); const a = FA.on; SETS.goal = true; P.cls = 'warden'; goalChip(); await new Promise(r => setTimeout(r, 200)); return !a && !FA.on; }), 'the setting turns it off, and a hero with a job has the small arrow again');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
