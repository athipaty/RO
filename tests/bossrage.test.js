// v2.3.429: an enraged boss's rage move (js/bossrage.js), one per boss family, hurts a hero who stands still and
// spares one who does what it asks
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Rager', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const r = await g.ev(async () => {
      const out = {};
      const boss = id => { for (const m of mobs) m.dead = true; const m = spawnMob(id); m.x = P.x + 160; m.y = P.y; m.state = 'idle'; m.atkT = 99; m.slamT = 1e9; m.zoneT = 1e9; m.sigT = 1e9; m.bjMvT = 1e9; mobs.push(m); m.hp = Math.round(m.d.hp * .5); m.sum = 2; return m; };
      const run = (secs) => { const dt = 1 / 30; for (let t = 0; t < secs; t += dt) { now += dt; try { update(dt); } catch (e) {} } };
      const fams = { warden: 'warlord', arcanist: 'ignarok', ranger: 'scarabqueen', cleric: 'paleregent', shade: 'hollowking', forgehand: 'geodecolossus' };
      P.hp = S.maxhp = 1e9; const mh = S.maxhp; P.buffs = {};
      for (const f in fams) {
        const m = boss(fams[f]); m.atkT = 1e9; P.dead = false; P.hp = 1e9; RG.length = 0; HZ.length = 0; P.ail = {}; P.curse = {};
        const keepX = P.x, keepY = P.y; const ok = rageCast(m, 12345); run(.05);
        // stand still in front of it (cleric: far enough to be in the ring; arcanist: anywhere but a safe circle)
        if (f === 'cleric') { P.x = m.x - 300; P.y = m.y; }
        if (f === 'forgehand') { P.x = m.x - 120; P.y = m.y; }
        if (f === 'arcanist') { const s = RG.find(h => h.t === 'safe'); P.x = m.x - 50; P.y = m.y + 10; out.safes = s ? s.safes.length : 0; }
        if (f === 'warden') { P.x = m.x + Math.cos(0) * 0; } // stays where it is: cracks go out in every direction
        const log = []; const _h = hurtPlayer; hurtPlayer = function (d) { log.push(Math.round(d * HP_K)); }; run(4.5); hurtPlayer = _h; out[f] = { cast: ok, hurt: log.reduce((a, b) => a + b, 0), n: log.length };
        P.x = keepX; P.y = keepY; m.dead = true;
      }
      // doing what it asks: into a safe circle, and right up to the cleric boss
      { const m = boss('ignarok'); m.atkT = 1e9; P.hp = 1e9; RG.length = 0; HZ.length = 0; rageCast(m, 777); run(.05); const s = RG.find(h => h.t === 'safe'); P.x = s.safes[0][0]; P.y = s.safes[0][1]; let n = 0; const _h = hurtPlayer; hurtPlayer = function () { n++; }; run(3); hurtPlayer = _h; out.safeOk = n; m.dead = true; }
      { const m = boss('paleregent'); m.atkT = 1e9; P.hp = 1e9; RG.length = 0; HZ.length = 0; P.x = m.x - m.d.size - 20; P.y = m.y; rageCast(m, 99); run(.05); let n = 0; const _h = hurtPlayer; hurtPlayer = function () { n++; }; run(3); hurtPlayer = _h; out.inOk = n; m.dead = true; }
      // not enraged: never the rage move
      { const m = boss('ignarok'); m.hp = m.d.hp; let any = 0; const c0 = BJ.casts; for (let i = 1; i < 40; i++) { RG.length = 0; bossSigCast(m, P.x, P.y, i * 97); if (RG.some(h => h.m === m)) any++; } out.calmRage = any; m.dead = true; }
      // summons: alone, an enraged boss calls monsters of its region to its side, at its enrage line and again at 30%
      { enterZone('fen'); run(.2); const m = mobs.find(o => o.d.boss && !o.world); P.dead = false; hurtPlayer = function () {}; P.x = m.x + 200; P.y = m.y; m.state = 'chase'; m.aggroed = true;
        const reg = mobs.filter(o => o !== m && !o.d.boss && !o.lead); reg[0].dead = true; reg[0].respawnAt = now + 999;
        m.hp = m.d.hp * (m.d.enrage - .01); run(.1); const near = () => reg.filter(o => !o.dead && o.state === 'chase' && Math.hypot(o.x - m.x, o.y - m.y) < 220).length;
        out.sum1 = { sum: m.sum, near: near(), risen: !reg[0].dead }; m.hp = m.d.hp * .29; run(.1); out.sum2 = m.sum; m.hp = m.d.hp * .2; run(.1); out.sum3 = m.sum;
        out.sumLog = [...document.querySelectorAll('#log div')].some(e => /summons \d+ of its minions/.test(e.textContent)); }
      return out;
    });
    for (const f of ['warden', 'arcanist', 'ranger', 'cleric', 'shade', 'forgehand']) t.ok(r[f] && r[f].cast && r[f].hurt > 0, `${f} rage move lands on a hero who stands still (${r[f] && r[f].n} hits, ${r[f] && r[f].hurt} damage)`);
    t.ok(r.safes === 2, `Cataclysm leaves two safe circles (${r.safes})`);
    t.ok(r.safeOk === 0, `standing in a safe circle takes nothing (${r.safeOk})`);
    t.ok(r.inOk === 0, `right up against the boss, Halo of Judgment misses (${r.inOk})`);
    t.ok(r.calmRage === 0, `a boss that is not enraged never uses its rage move (${r.calmRage})`);
    t.ok(r.sum1 && r.sum1.sum === 1 && r.sum1.near >= 4 && r.sum1.risen, `at its enrage line the Mire Matriarch summons 4 minions, a fallen one rising first (${JSON.stringify(r.sum1)})`);
    t.ok(r.sum2 === 2 && r.sum3 === 2 && r.sumLog, `again at 30%, never a third time, and the log says so (${r.sum2}, ${r.sum3}, ${r.sumLog})`);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
