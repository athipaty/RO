// v2.2.1 #94 skills for player fights, merged into main skills in v2.2.2 (Haven turns arrows, Stone Ward replaces Mana Shield,
// Hushfield replaces Hex of Sloth, Holy Aegis and Sanctuary raise a barrier), Rally Call, Purify in PvP, attack speed past 3.33/s.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Warder', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const who = await g.ev(() => { const has = (c, id) => CLASSES[c].skills.includes(id), none = id => !Object.values(CLASSES).some(k => (k.skills || []).includes(id));
      return { gone: none('windveil') && none('aegisprayer') && none('manashield') && none('hexofsloth') && !SKILLS.windveil && !SKILLS.aegisprayer,
        arc: has('arcanist', 'stoneward') && has('tempestsage', 'stoneward'), hex: has('hexweaver', 'hushfield') && has('voidcaller', 'hushfield') && !has('stormcaller', 'hushfield'),
        req: !!SKILL_REQ.stoneward.manaflow && !SKILL_REQ.stoneward.emberwall && !!SKILL_REQ.darkpact.stoneward && !!SKILL_REQ.soulsiphon.hushfield && !SKILL_REQ.hexofsloth,
        sizes: ['cleric', 'templar', 'oracle', 'arcanist', 'hexweaver'].map(c => CLASSES[c].skills.length).join(','), haven: SKILLS.haven.cd === 20 && /first [0-9.]+s, arrows/.test(SKILLS.haven.desc(5)),
        aegis: /holy barrier/.test(SKILLS.holyaegis.desc(5)) && /holy barrier/.test(SKILLS.sanctuary.desc(5)) }; });
    t.ok(Object.values(who).every(Boolean) && who.sizes === '9,13,13,8,14', 'the PvP tools live inside main skills, and no skill tree grew (v2.3.61: trimmed; v2.3.83: the moves live inside main skills too) ' + JSON.stringify(who));

    // a saved hero moves over: levels go to the new skill, points in removed skills come back, the hotbar follows
    const mig = await g.ev(() => { const keep = { cls: P.cls, skills: P.skills, pts: P.skillPts, bar: P.bar, hot: P.hot };
      P.cls = 'hexweaver'; P.skills = { shadowlance: 5, hexofsloth: 4, manashield: 3, windveil: 2, aegisprayer: 1 }; P.skillPts = 0; P.hot = ['hexofsloth', 'windveil', null, null];
      P.bar = [{ s: 'manashield' }, { s: 'windveil' }, { s: 'shadowlance' }]; const back = wbMigrate();
      const out = { back, sk: JSON.stringify(P.skills), pts: P.skillPts, bar: P.bar.map(e => e && e.s).join(','), hot: P.hot.join(','), again: wbMigrate() };
      P.cls = keep.cls; P.skills = keep.skills; P.skillPts = keep.pts; P.bar = keep.bar; P.hot = keep.hot; S = computeStats(); return out; });
    t.ok(mig.back === 3 && mig.pts === 3 && mig.sk === '{"shadowlance":5,"stoneward":3,"hushfield":4}' && mig.bar.startsWith('stoneward,,shadowlance') && mig.hot === 'hushfield,,,' && mig.again === 0,
      'old saves: Hex of Sloth and Mana Shield levels move over, Windveil and Aegis Prayer points come back ' + JSON.stringify(mig));

    // attack speed: no longer stuck at 3.33 a second
    const sp = await g.ev(() => { const keep = P.buffs; P.buffs = {}; S = computeStats(); const base = 1 / S.delay;
      P.buffs = { t: { name: 't', until: now + 99, b: { aspd: 600 } } }; S = computeStats(); const fast = 1 / S.delay;
      P.buffs = { t: { name: 't', until: now + 99, b: { aspd: 5000 } } }; S = computeStats(); const top = 1 / S.delay;
      P.buffs = keep; S = computeStats(); return { base: +base.toFixed(2), fast: +fast.toFixed(2), top: +top.toFixed(2) }; });
    t.ok(sp.fast > 3.34 && sp.top > 5 && sp.top < 8 && sp.top > sp.fast && sp.base < sp.fast, 'attack speed counts past 3.33/s (at half value), and past 5/s toward 8/s (v2.3.59) ' + JSON.stringify(sp));

    // monsters: Windveil stops ranged attacks, not melee; Stone Ward stops melee a few times
    const pve = await g.ev(() => { P.hp = S.maxhp = Math.max(S.maxhp, 5000); S.flee = 0; S.luk = 0; const m = mobs.find(x => !x.dead); m.d.hit = 999;
      const hit = (dx) => { m.x = P.x + dx; m.y = P.y; const h = P.hp; for (let i = 0; i < 6; i++) mobAttack(m); return h - P.hp; };
      GZ = []; placeZone('haven', 10, P.x, P.y, 0); const farV = hit(200), nearV = hit(40); GZ[0].until -= 10.5; const lateV = hit(200);
      delete P.buffs.manashield; GZ = []; placeZone('stoneward', 1, P.x, P.y, 0); const msh = !!P.buffs.manashield; delete P.buffs.manashield; GZ = []; placeZone('stoneward', 10, P.x, P.y, 0); const msh10 = P.buffs.manashield && P.buffs.manashield.b.msh; GZ = []; placeZone('stoneward', 1, P.x, P.y, 0); WB.used.clear(); const h0 = P.hp; for (let i = 0; i < 3; i++) { m.x = P.x + 40; mobAttack(m); } const firstThree = h0 - P.hp;
      m.x = P.x + 40; const h1 = P.hp; for (let i = 0; i < 4; i++) mobAttack(m); const after = h1 - P.hp; GZ = []; P.hp = S.maxhp;
      return { farV, nearV, lateV, firstThree, after, msh, msh10 }; });
    t.ok(pve.farV === 0 && pve.nearV > 0 && pve.lateV > 0, 'Haven: for its first seconds ranged monster hits miss, melee ones land; later they land again ' + JSON.stringify(pve));
    t.ok(pve.firstThree === 0 && pve.after > 0 && pve.msh, 'Stone Ward (Lv 1) blocks 3 melee hits, then no more, and gives the mana shield');
    t.ok(pve.msh10 === 10, 'the mana shield from a Lv 10 Stone Ward pays 10% of damage with SP (was 60%): ' + pve.msh10);

    // a duel: hits from outside melee reach miss in a Windveil unless they are spells; my hits say what they are
    const pvp = await g.ev(() => {
      ingest({ peer: 'p_Foe', presence: { v: 1, n: 'Foe', c: 'sharpshooter', z: zoneId, x: P.x + 200, y: P.y, ts: Date.now(), lv: 50, id: 'foe1', lk: lookCode(lookFor('Foe')), f: -1, hp: 100, mv: 0, ch: [] } });
      const o = NET.others.get('p_Foe'); o.rx = o.x; o.ry = o.y; duelStart(o); DUEL.fightAt = now - 1; DUEL.ent.x = o.x; DUEL.ent.y = o.y;
      GZ = []; placeZone('haven', 10, P.x, P.y, 0); P.hp = S.maxhp;
      const h0 = P.hp; duelRecv(o, [{ i: 101, to: NET.myId, k: 'hit', d: 300, c: 0, t: 'p' }], false); const arrow = h0 - P.hp;
      duelRecv(o, [{ i: 101, to: NET.myId, k: 'hit', d: 300, c: 0, t: 'p' }], false); const again = h0 - P.hp;
      duelRecv(o, [{ i: 102, to: NET.myId, k: 'hit', d: 300, c: 0, t: 'g' }], false); const spell = h0 - P.hp;
      // my own hits carry their type
      NET.dl = []; hurtMob(DUEL.ent, 50, false, 'mag'); const sentG = (NET.dl[NET.dl.length - 1] || {}).t; hurtMob(DUEL.ent, 50, false); const sentP = (NET.dl[NET.dl.length - 1] || {}).t;
      return { arrow, again, spell, sentG, sentP }; });
    t.ok(pvp.arrow === 0 && pvp.again === 0 && pvp.spell > 0, 'Haven: an arrow from range misses (also when the same message comes again), a spell lands ' + JSON.stringify(pvp));
    t.ok(pvp.sentG === 'g' && pvp.sentP === 'p', 'my hits on a player say whether they are a spell or physical');

    // Hushfield from my opponent: no cast-time skills or ground skills while I stand in it
    const hush = await g.ev(() => { const o = NET.others.get('p_Foe'); o.gz = [{ k: 'hushfield', x: P.x, y: P.y, until: now + 10, l: 5, ang: 0 }];
      P.cls = 'arcanist'; P.skills.emberbolt = 5; P.skills.emberwall = 5; P.sp = 999; P.cd = {};
      const quiet = hushedHere(); GZ = []; placeZone('haven', 3, P.x + 20, P.y, 0); groundTick(); const faded = !GZ.some(z => z.k === 'haven');
      const blocked = !aimStart('emberwall'); aimCancel(); o.gz[0].until = now + 2; const later = !hushedHere(); o.gz = []; const free = !hushedHere(); return { quiet, faded, blocked, later, free }; });
    t.ok(hush.quiet && hush.blocked && hush.faded && hush.later && hush.free, 'Hushfield: no ground skills inside, my ground skills there fade, and the silence lasts only its first seconds ' + JSON.stringify(hush));

    // Purify stops stuns from players, Aegis Prayer soaks whole hits
    const sup = await g.ev(() => { P.ail = {}; PVPCC.immune = 0; purifyOn(3, false); const o = NET.others.get('p_Foe'); o.x = P.x + 30; o.y = P.y;
      const stunned = pvpCcApply('stun', 2, 'Foe'); P.ailGuard = 0;
      P.hp = S.maxhp; P.cls = 'templar'; P.skills.holyaegis = 10; P.sp = 999; P.cd = {}; delete P.buffs.aegisprayer; SKILLS.holyaegis.run(10); const viaAegis = !!P.buffs.aegisprayer; S = computeStats(); P.hp = S.maxhp; const b = P.buffs.aegisprayer, hits0 = b.hits; hurtPlayer(Math.max(1, Math.floor(b.pool / 3)), 'test'); const soaked = P.hp === S.maxhp && b.hits === hits0 - 1;
      for (let i = 0; i < 10; i++) hurtPlayer(10, 'test'); const gone = !P.buffs.aegisprayer && P.hp < S.maxhp; return { stunned, viaAegis, soaked, gone }; });
    t.ok(sup.stunned === false && sup.viaAegis && sup.soaked && sup.gone, 'Purify keeps player stuns off; Holy Aegis raises a barrier that soaks hits until its count runs out ' + JSON.stringify(sup));

    // Rally Call: a guild member far away gets a Go button that takes them to the leader
    const rl = await g.ev(async () => { DUEL = null; P.dead = false; S = computeStats(); P.hp = S.maxhp; enterZone('keep'); await new Promise(r => setTimeout(r, 900));
      GD.g = { id: 'g1', name: 'Wardens', members: [{ u: 'me', rank: 'member' }], me: 'me' }; GW.war = { on: 1 };
      ingest({ peer: 'p_Lead', presence: { v: 1, n: 'Lead', c: 'templar', z: 'keep', x: P.x + 600, y: P.y, ts: Date.now(), lv: 60, id: 'lead1', lk: lookCode(lookFor('Lead')), f: 1, hp: 100, mv: 0, ch: [] } });
      const o = NET.others.get('p_Lead'); o.guild = { n: 'Wardens' }; o.gz = [{ k: 'rally', x: o.x, y: o.y, until: now + 10, l: 1, ang: 0 }];
      const cant = !rallyCan(); const dbg = { gwf: gwFighting(), dead: P.dead, az: allZones().map(z => z.k + '/' + z.og) }; rallyCheck(); const pill = document.getElementById('rallyPill'), shown = !!pill && !pill.hidden;
      if (!shown) return { cant, shown, dbg }; pill.querySelector('button').click(); const near = Math.hypot(P.x - o.x, P.y - o.y) < 120; // a leader rallies: the flag goes up and the cooldown starts
      GD.g.members[0].rank = 'leader'; const can = rallyCan(); rallyCall(); const flag = GZ.some(z => z.k === 'rally'); const t0 = WB.rallyAt; rallyCall(); const cd = WB.rallyAt === t0 && now - t0 < 2 && GZ.filter(z => z.k === 'rally').length === 1;
      GW.war = null; return { cant, shown, near, can, flag, cd }; });
    t.ok(rl.cant && rl.shown && rl.near && rl.can && rl.flag && rl.cd, 'Rally Call: members get a Go button that brings them to the leader; plain members cannot rally ' + JSON.stringify(rl));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
