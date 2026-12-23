// Emberkeep is a tower (js/keeptower.js, js/keeptowerfx.js): the floors, the shut stairs, the winners' hall.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Climber', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    await g.ev(() => { P.lv = 60; S = computeStats(); hurtP = () => {}; window.OWN = { id: 'g1', name: 'Red', emblem: [1, 2, 3] };
      window.MINE = () => { GD.g = { id: 'g1', name: 'Red', emblem: [1, 2, 3], members: [] }; }; GW.owner = null; GW.war = null; GW.infoAt = 1; });
    // the floors can be walked from the way in to the way up
    const walk = await g.ev(() => ['keep1', 'keep2', 'keep3', 'keep'].map(id => { enterZone(id, null); if (zoneId !== id) return id + ' refused'; const a = Z.portals[0], b = Z.portals[1] || { x: (KEEP_C[0] + 2.5) * TILE, y: (KEEP_C[1] + .5) * TILE };
      const T = v => Math.floor(v / TILE); return findPath(T(P.x), T(P.y), T(b.x), T(b.y)) && findPath(T(P.x), T(P.y), T(a.x), T(a.y)) ? 'ok' : id + ' blocked'; }));
    t.ok(walk.slice(0, 3).every(x => x === 'ok'), 'each floor can be walked from its stairs to the next: ' + walk.join(', '));
    t.ok(walk[3] === 'keep refused', 'nobody lands on the top floor without climbing');
    const len = await g.ev(() => ['keep1', 'keep2', 'keep3'].map(id => { enterZone(id, null); const [a, b] = Z.portals, f = v => Math.floor(v / TILE), p = findPath(f(a.x), f(a.y), f(b.x), f(b.y)); let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y); return [Math.round(L / TILE), Math.round(Math.hypot(a.x - b.x, a.y - b.y) / TILE)]; }));
    t.ok(len[0][0] > 90 && len[1][0] > 120 && len[2][0] > 55 && len.every(([l, d]) => l > d * 1.1), 'the floors are mazes: way through / straight line in tiles ' + JSON.stringify(len));
    t.ok(await g.ev(() => mobs.every(m => m.x > (4 + 7 * 5 - 1) * TILE)), 'the Gate Warden waits in its own room');
    const mobsOk = await g.ev(() => { const r = {}; for (const id of ['keep1', 'keep2', 'keep3']) { enterZone(id, null); r[id] = { n: mobs.length, near: mobs.filter(m => Math.hypot(m.x - Z.portals[0].x, m.y - Z.portals[0].y) < 6 * TILE).length, lv: Math.max(...mobs.map(m => m.d.lv)) }; } return r; });
    t.ok(mobsOk.keep1.n >= 12 && mobsOk.keep1.lv < mobsOk.keep2.lv && mobsOk.keep3.n === 5 && mobsOk.keep1.near === 0, 'monsters on every floor, stronger higher up, none at the stairs ' + JSON.stringify(mobsOk));
    const gate = await g.ev(() => { enterZone('keep3', 'keep2'); const w = gtWarden(); enterZone('keep', 'keep3'); const shut = zoneId; w.dead = true; w.respawnAt = now + 99; enterZone('keep', 'keep3'); return { shut, open: zoneId, resp: MOBS.gatewarden.respawn }; });
    t.ok(gate.shut === 'keep3' && gate.open === 'keep', 'the stairs stay shut until the Gate Warden falls ' + JSON.stringify(gate));
    // coming back to a floor whose picture was dropped in between (groundkeeper.js)
    const again = await g.ev(() => ['keep1', 'keep3', 'keep'].map(id => { const z = getZone(id), n = k => z.objs.filter(o => o.kind === k).length, c = () => [n('gtwall'), n('gtgate'), n('gtchest'), n('pillar'), z.npcs.length].join(); isoGround(z); const a = c(); gkRelease(z); isoGround(z); return [a, c()]; }));
    t.ok(again.every(([a, b]) => a === b) && +again[0][0].split(',')[0] > 100, 'coming back, the low walls, the gate and the chest are still there ' + JSON.stringify(again));
    // somebody else's hall
    const other = await g.ev(() => { GD.g = null; GW.owner = OWN; enterZone('keep3', 'keep2'); gtWarden().dead = true; enterZone('keep', 'keep3'); const a = zoneId; PANEL_ACTS.gwgo(); return [a, zoneId]; });
    t.ok(other[0] === 'keep3' && other[1] === 'keep1', 'the hall is shut to other guilds, and the herald takes them to 1F ' + other);
    // the winners
    const hall = await g.ev(() => { MINE(); PANEL_ACTS.gwgo(); const z = zoneId; P.hp = 5; P.sp = 0; PANEL_ACTS.gtrest(); const rest = P.hp === S.maxhp && P.sp === S.maxsp;
      const n = id => (P.inv || []).filter(i => i && i.id === id).reduce((s, i) => s + (i.n || 1), 0), g0 = P.gold, o0 = n('emberore'); PANEL_ACTS.gtchest(); const got = [P.gold - g0, n('emberore') - o0]; PANEL_ACTS.gtchest(); return { z, rest, got, twice: P.gold - g0, saved: SAVE_EXTRA.includes('gtChest') }; });
    t.ok(hall.z === 'keep' && hall.rest, 'winners go straight up and rest by the fire');
    t.ok(hall.got[0] === 6000 && hall.twice === 6000 && hall.saved, 'the guild chest opens once a day ' + JSON.stringify(hall));
    t.ok(await g.ev(() => { document.querySelectorAll('.bxpop,.boxpop').forEach(e => e.remove()); openPanel('keep'); const s = panel.textContent; closePanel(); return /Gate Warden|ผู้พิทักษ์ประตู/.test(s) && /Red/.test(s) && panel.querySelectorAll('.gtf').length === 4; }), 'the herald shows the tower');
    // in a war nothing skips the climb
    const war = await g.ev(() => { GW.war = { left: 900, at: now, top: [], holder: null }; enterZone('keep3'); const a = zoneId; enterZone('keep'); const b = zoneId; PANEL_ACTS.gwgo(); const c = zoneId; GW.war = null; return [a, b, c]; });
    t.ok(war.every(z => z === 'keep1'), 'in a war every way in starts at the first floor ' + war);
    const q = await g.ev(() => ({ dq: dqBosses(50).some(m => m.id === 'gatewarden'), zone: ['bonearcher', 'emberimp', 'ashgolem', 'ashwraith'].map(bMobZone) }));
    t.ok(!q.dq && q.zone.every(z => z && !z.startsWith('keep')), 'quests do not send anyone into the tower ' + q.zone);
    await wait(400); t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
