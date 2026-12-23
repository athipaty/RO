// Guild war on every floor (js/warfloors.js): the walls fall, the flags, where the fallen come back, the bar and the arrow.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Banner', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  const shot = async n => { if (process.env.SHOTS) await g.page.screenshot({ path: `${process.env.SHOTS}/${n}.png` }); };
  try {
    await wait(400);
    await g.ev(() => { P.lv = 60; P.gender = 'm'; S = computeStats(); hurtP = () => {}; P.hp = S.maxhp;
      window.RED = { id: 'g1', name: 'Red', emblem: [1, 2, 0] }; window.BLUE = { id: 'g2', name: 'Blue', emblem: [2, 3, 1] }; GD.g = { ...RED, members: [] }; GW.owner = null; GW.infoAt = 1;
      window.WAR = (fl, o) => { GW.war = gwWar({ on: 1, left: 600, len: 900, fl, top: [{ ...RED, pts: 42 }, { ...BLUE, pts: 30 }], ...o }); gwBar(); };
      window.LEN = () => { const [a, b] = Z.portals, f = v => Math.floor(v / TILE), p = findPath(f(a.x), f(a.y), f(b.x), f(b.y)); let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y); return Math.round(L / TILE); };
      window.N = { h: null, c: null, x: false }; });
    const before = await g.ev(() => ['keep1', 'keep2', 'keep3'].map(id => { enterZone(id); return [LEN(), !!Z.flag]; }));
    // standing in a passage of the maze when the war starts
    await g.ev(() => { enterZone('keep1'); WAR([N, N, N]); }); await wait(700);
    t.ok(await g.ev(() => Z.D.tower === 1 && !!Z.flag && canStand(P.x, P.y, PR) && Z.objs.some(o => o.kind === 'wfflag')), 'when the war begins the floor you are on opens and its flag is there');
    const war = await g.ev(() => ['keep1', 'keep2', 'keep3'].map((id, i) => { enterZone(id, i ? 'keep' + i : 'town'); const f = v => Math.floor(v / TILE); return [LEN(), !!findPath(f(P.x), f(P.y), f(Z.flag.x), f(Z.flag.y))]; }));
    t.ok(war.every(([l, f], i) => f && !before[i][1] && l < before[i][0] * .9) && war.reduce((s, x) => s + x[0], 0) < before.reduce((s, x) => s + x[0], 0) * .6, 'the middle way is much shorter, only in a war ' + JSON.stringify([before, war]));
    // the arrow: flag, then stairs / Gate Warden
    const goal = await g.ev(() => { const r = []; enterZone('keep1', 'town'); r.push(wfGoal().k); WAR([{ h: RED, c: null, x: false }, N, N]); r.push(wfGoal().k); enterZone('keep3', 'keep2'); WAR([N, N, { h: RED }]); r.push(wfGoal().k); const w = gtWarden(); w.dead = true; w.respawnAt = now + 99; r.push(wfGoal().k); enterZone('keep', 'keep3'); r.push(wfGoal().k); return r; });
    t.ok(goal.join() === 'flag,stairs,warden,stairs,crystal', 'the arrow leads to the flag, then up ' + goal);
    // where the fallen come back
    const home = await g.ev(() => { const at = fl => { WAR(fl); enterZone('keep1', 'town'); P.x += 300; wfRespawn(); return zoneId; }; const R = { h: RED }, B = { h: BLUE }; return [at([N, N, N]), at([R, B, N]), at([R, R, B]), at([B, B, R]), at([B, B, B])]; });
    t.ok(home.join() === 'keep1,keep1,keep2,keep3,keep1', 'you come back at the highest floor whose flag your guild holds ' + home);
    t.ok(await g.ev(() => { P.hp = 0; die('a test'); const b = document.getElementById('wfRevive'), ok = !b.hidden; WAR([N, { h: RED }, N]); b.click(); return ok && !P.dead && zoneId === 'keep2' && document.getElementById('death').hidden; }), 'after falling to a monster you can go straight back into the war');
    // fights on the floors
    t.ok(await g.ev(() => { const o = { z: zoneId, guild: { n: 'Blue' } }; return gwFighting() && gwFoe(o) && !gwFoe({ ...o, z: 'keep1' }) && !gwFoe({ ...o, guild: { n: 'Red' } }); }), 'rivals on the same floor can be fought');
    // the bar
    const bar = await g.ev(() => { enterZone('keep2', 'keep1'); WAR([{ h: RED }, { h: null, c: { ...BLUE, pct: 60 }, x: false }, N]); const b = document.getElementById('gwBar'); return [b.classList.contains('wfBar'), b.querySelectorAll('.wff').length, b.querySelector('.wff.on').textContent, b.querySelector('.wff.mine').textContent, b.textContent]; });
    t.ok(bar[0] && bar[1] === 4 && /2/.test(bar[2]) && /1Red/.test(bar[3]) && /Blue.*(taking the flag|กำลังยึดธง)/.test(bar[4]), 'the bar shows who holds every floor ' + JSON.stringify(bar));
    if (process.env.SHOTS) {
      await g.ev(() => { try { tutDone = true; } catch (e) {} const st = document.createElement('style'); st.textContent = '#zoneCard,#zoneBanner,#achToast,#tpHand,#tpRing{display:none!important}'; document.head.appendChild(st); });
      const go = (n, from, fl, near) => g.ev((n, from, fl, near) => { enterZone(n, from); WAR(fl.map(f => ({ h: f.h && window[f.h], c: f.c && { ...window[f.c], pct: 60 }, x: f.x }))); P.target = null; P.path = [];
        if (near) { for (const m of mobs) { m.dead = true; m.dying = 0; m.respawnAt = now + 999; } P.x = Z.flag.x + 66; P.y = Z.flag.y + 20; } else P.x += 170; S = computeStats(); P.hp = S.maxhp; }, n, from, fl, near);
      const set = async tag => { await go('keep1', 'town', [{ h: 'RED' }, { h: 'BLUE' }, {}], true); await wait(1500); await shot(tag + '_held'); await go('keep2', 'keep1', [{ h: 'RED' }, { h: 'BLUE', c: 'RED' }, {}], true); await wait(1500); await shot(tag + '_taking'); await go('keep1', 'town', [{}, {}, {}], false); await wait(1500); await shot(tag + '_arrow'); };
      await set('pc');
      await g.ev(() => document.body.classList.add('touchui')); await g.page.setViewport({ width: 390, height: 800, deviceScaleFactor: 2 }); await wait(900); await set('up');
      await g.page.setViewport({ width: 1200, height: 800 }); await g.ev(() => document.body.classList.remove('touchui'));
    }
    // the war ends: the maze is back and nobody is left inside a wall
    const end = await g.ev(async () => { const bad = []; for (const id of ['keep1', 'keep2', 'keep3']) { WAR([N, N, N]); await new Promise(r => setTimeout(r, 400)); enterZone(id, 'town'); for (let k = -4; k < 5; k++) { WAR([N, N, N]); wfWalls(true); P.x = Z.flag.x + k * 60; P.y = Z.flag.y + 40; if (!canStand(P.x, P.y, PR)) continue; GW.war = null; wfWalls(false); if (Z.flag || !canStand(P.x, P.y, PR) || mobs.some(m => !m.dead && !canStand(m.x, m.y, Math.min(m.d.size * .6, 11)))) bad.push(id + k); } } return [bad, LEN()]; });
    t.ok(!end[0].length && end[1] === before[2][0], 'when it ends the maze is back and nobody is stuck in a wall ' + JSON.stringify(end));
    t.ok(await g.ev(() => { GW.war = gwWar({ on: 1, left: 600, top: [] }); wfWalls(wfOn()); enterZone('keep1', 'town'); return !Z.flag && !wfFloor() && !gwFighting(); }), 'an older server without flags leaves the maze as it was');
    await wait(400); t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
