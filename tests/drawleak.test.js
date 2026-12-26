// (v2.3.675) every monster's picture must leave the canvas as it found it: one that did not (Ash Wraith, Flame Wraith) made
// everything drawn after it vanish, the hero and the tower's pillars too
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Leak', newRoom(), { zone: 'keep2', server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { const bad = {}; let n = 0; const real = mobs.slice(), base = real[0];
      const look = (id, set) => { const m = Object.assign({}, base, { d: MOBS[id], id, hp: MOBS[id].hp, x: P.x, y: P.y, ph: 0, dead: false, dying: 0, _m3: null, lunge: 0, aggroed: false, cast: null }, set); const d0 = CTX_D.n; ctx.save(); const d1 = CTX_D.n; try { drawMob(m); } catch (e) { bad[id] = 'threw ' + e.message; } if (CTX_D.n !== d1) bad[id] = 'left ' + (CTX_D.n - d1); while (CTX_D.n > d0) ctx.restore(); n++; };
      for (const id in MOBS) for (const set of [{}, { aggroed: true, moving: true, lunge: now - .1 }, { face: -1, hitT: now, flash: now + 1 }]) look(id, set);
      return { bad, n }; });
    t.ok(r.n > 300 && !Object.keys(r.bad).length, 'every monster leaves the canvas as it found it (' + r.n + ' pictures) ' + JSON.stringify(r.bad).slice(0, 400));
    // the guard: a drawing that stops half way does not take the rest of the scene with it
    const q = await g.ev(() => { const f = drawObj; let after = 0, m0 = null, moved = 0, k = 0; const l0 = CTX_D.left;
      drawObj = function (o) { const m = ctx.getTransform(); if (m0 && Math.abs(m.a - m0.a) > 1e-6) moved++; m0 = m0 || m; after++; if (++k === 2) { ctx.save(); ctx.scale(3, 3); return; } return f.apply(this, arguments); };
      try { render(); } finally { drawObj = f; } return { after, moved, left: CTX_D.left - l0, depth: CTX_D.n }; });
    t.ok(q.after > 5 && !q.moved && q.left >= 1 && q.depth === 0, 'a drawing that stops half way does not move the rest ' + JSON.stringify(q));
    const e = await g.ev(() => { P.x = 25.5 * TILE; P.y = 46.5 * TILE; Z._off = null; offMapFill(); return { col: Z._off.col, water: THEMES[Z.D.theme].water, pat: !!Z._off.pat }; });
    t.ok(e.pat && e.col === e.water, 'the lava goes on past the edge of the tower ' + JSON.stringify(e));
    await wait(300); const left = await g.ev(() => CTX_D.left); await wait(1500); t.ok((await g.ev(() => CTX_D.left)) === left, 'nothing leaks while playing');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
