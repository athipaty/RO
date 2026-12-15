// v2.3.429: an enraged boss's rage move (js/bossrage.js), one per boss family, hurts a hero who stands still and
// spares one who does what it asks; the boss info window shows every number against your hero, and the blow it
// lists is the blow that lands
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Rager', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const r = await g.ev(async () => {
      const out = {};
      const boss = id => { for (const m of mobs) m.dead = true; const m = spawnMob(id); m.x = P.x + 160; m.y = P.y; m.state = 'idle'; m.atkT = 99; m.slamT = 1e9; m.zoneT = 1e9; m.sigT = 1e9; m.bjMvT = 1e9; mobs.push(m); m.hp = Math.round(m.d.hp * .5); return m; };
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
      // the info window: the numbers, and the blow it lists matches a real blow
      { S = computeStats(); P.hp = S.maxhp; openPanel('mob', 'ignarok'); await new Promise(r => setTimeout(r, 300)); const box = panel.querySelector('.bnums'); out.panel = box ? box.innerText : '';
        const d = MOBS.ignarok, m = boss('ignarok'), el = d.el || 'neutral'; const res0 = SFX['res_' + el]; SFX['res_' + el] = 20; S.dmgred = 10;
        const [lo, hi] = bnHit(d, 1, .85, 1.1); out.res = bnRes(d); const seen = [];
        for (let i = 0; i < 40; i++) { P.dead = false; P.hp = 1e9; const h0 = P.hp; SFX_ATK = m; try { hurtPlayer(Math.max(1, Math.round(d.atk * (0.85 + 0.25 * i / 39) - S.def * .6)), d.name); } finally { SFX_ATK = null; } seen.push(h0 - P.hp); }
        SFX['res_' + el] = res0; S = computeStats();
        out.blow = { lo, hi, min: Math.min(...seen), max: Math.max(...seen) }; m.dead = true; }
      return out;
    });
    for (const f of ['warden', 'arcanist', 'ranger', 'cleric', 'shade', 'forgehand']) t.ok(r[f] && r[f].cast && r[f].hurt > 0, `${f} rage move lands on a hero who stands still (${r[f] && r[f].n} hits, ${r[f] && r[f].hurt} damage)`);
    t.ok(r.safes === 2, `Cataclysm leaves two safe circles (${r.safes})`);
    t.ok(r.safeOk === 0, `standing in a safe circle takes nothing (${r.safeOk})`);
    t.ok(r.inOk === 0, `right up against the boss, Halo of Judgment misses (${r.inOk})`);
    t.ok(r.calmRage === 0, `a boss that is not enraged never uses its rage move (${r.calmRage})`);
    t.ok(/Its blow/.test(r.panel) && /Enraged: Cataclysm/.test(r.panel) && /Your crit chance/.test(r.panel) && /Ground Slam/.test(r.panel), 'the info window lists the numbers: ' + r.panel.replace(/\n/g, ' | ').slice(0, 400));
    t.ok(Math.abs(r.blow.min - r.blow.lo) <= 1 && Math.abs(r.blow.max - r.blow.hi) <= 1, `with 20% element resistance and a 10% damage cut, the blow it lists (${r.blow.lo}–${r.blow.hi}) is what lands (${r.blow.min}–${r.blow.max})`);
    t.ok(r.res === 20, `it reads your element resistance (${r.res}%)`);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
