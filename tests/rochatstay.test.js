// (v2.3.569) the owner of an open chat room cannot walk (keys, stick, tap) until the room is closed; others still walk
const { player, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Roomy', 'rcs' + Date.now(), { server: 'http://127.0.0.1:9' });
  try {
    const walk = async (how) => {
      const p0 = await g.ev(how => { P.target = null; const x = P.x, y = P.y; if (how === 'key') keys.d = true; else { const tx = Math.floor(P.x / TILE) + 4, ty = Math.floor(P.y / TILE); if (typeof walkTo === 'function') walkTo((tx + .5) * TILE, (ty + .5) * TILE); else P.path = [{ x: (tx + .5) * TILE, y: (ty + .5) * TILE }]; } return { x, y }; }, how);
      await wait(700);
      return g.ev(p0 => { keys.d = false; P.path = []; return Math.round(Math.hypot(P.x - p0.x, P.y - p0.y)); }, p0); };
    const free = await walk('key');
    await g.ev(() => { CR.room = 'crtest'; CR.members = ['Roomy']; RC.mine = { r: 'crtest', t: 'Hello', max: 6 }; });
    await g.ev(() => { RC.walkHintT = 0; keys.d = true; }); await wait(250);
    const hint = await g.ev(() => { keys.d = false; return texts.some(x => /chat room to walk/.test(x.txt || '')); });
    const byKey = await walk('key'), byTap = await walk('tap');
    await g.ev(() => { RC.mine = null; CR.room = null; });
    const after = await walk('key');
    t.ok(free > 30, 'without a room the hero walks ' + free);
    t.ok(byKey === 0 && byTap === 0, 'the owner of an open chat room stays put (keys ' + byKey + ', tap ' + byTap + ')');
    t.ok(hint, 'trying to walk shows a reminder');
    t.ok(after > 30, 'after closing the room the hero walks again ' + after);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
