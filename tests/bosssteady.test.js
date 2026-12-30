// v2.3.800: high bosses (Lv 50+) and world bosses keep walking while they are shot; low bosses and monsters still stumble
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Steady', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(600);
    const r = await g.ev(() => {
      running = false; const n0 = now, o = {}, px = P.x, py = P.y;
      const run = (id, ail) => { const m = spawnMob(id); m.d = { ...MOBS[id], calls: 0, skill: null }; delete m.elite; m.x = m.sx = px + 380; m.y = m.sy = py; m.hp = 1e9; m.state = 'chase'; m.stunUntil = 0; let gone = 0;
        const step = mobStep; mobStep = (q, x, y, s) => { gone += s; return [1, 0]; };
        try { for (let i = 0; i < 60; i++) { now += 1 / 30; m.slamT = m.zoneT = m.sigT = m.bjMvT = now + 99; if (ail) { m.ail = 'stun'; m.ailUntil = now + 1; } if (i % 4 === 0) knock(m, P); updateMob(m, 1 / 30, [P]); } } finally { mobStep = step; } return Math.round(gone); };
      o.high = run('leviathan'); o.world = run('thornmother'); o.low = run('lupealpha'); o.mob = run('hopper' in MOBS ? 'hopper' : Object.keys(MOBS).find(k => !MOBS[k].boss)); o.ail = run('leviathan', true);
      now = n0; const txt = id => { openPanel('mob', id); const e = panel.querySelector('.bjst'); return !!e; }; try { o.says = txt('leviathan'); o.quiet = !txt('lupealpha'); } catch (e) { o.err = String(e); } return o; });
    t.ok(r.high > 100 && r.world > 80, 'a high boss and a world boss walk on while hit 7 times a second ' + JSON.stringify(r));
    t.ok(r.low < 15 && r.mob < 15, 'a low boss and an ordinary monster still stumble');
    t.ok(r.ail === 0, 'a stun still holds a high boss');
    t.ok(r.says && r.quiet, 'the bestiary says so on the bosses it is true for ' + (r.err || ''));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
