// The Novice's own attack skill and the two-minute job trials (v2.3.750): nothing about the hero may change
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Mali', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const a = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), o = {};
      Object.assign(P, { tut: 'done', cls: 'novice', lv: 7, jl: 6, exp: 100, jexp: 50, jrHi: 1, gold: 321, statPts: 5, skillPts: 1, skills: { firstaid: 5 }, nvBar: 0, bar: [{ s: 'firstaid' }, null, null, null, { i: 'red' }] }); enterZone('meadow'); await w(900);
      o.bar = P.bar[0].s + P.bar[1].s; o.lv = castLv('braveblow'); o.saved = 'braveblow' in snapshot().p.skills; o.keys = Object.keys(P.skills).join();
      const m = mobs.find(m => !m.dead); P.x = m.x + 25; P.y = m.y; P.target = m; m.d = { ...m.d, hp: 9000 }; m.hp = 9000; P.sp = 20; S = computeStats(); useSkill('braveblow'); o.hit = 9000 - m.hp; o.atk = S.atk; o.sp = P.sp < 18.5; o.cd = P.cd.braveblow > now;
      PANEL_ACTS.learn('braveblow'); o.pts = P.skillPts; SKP.sel = 'braveblow'; openPanel('skills'); o.panel = /braveblow/.test(panel.innerHTML) && !!panel.querySelector('.skauto'); closePanel(); return o; });
    t.ok(a.bar === 'braveblowfirstaid' && a.lv === 6, 'an older Novice gets Brave Blow first on the bar, at the Job Lv ' + JSON.stringify(a));
    t.ok(!a.saved && a.keys === 'firstaid' && a.pts === 1, 'it is not saved, counted or paid for'); t.ok(a.hit > a.atk * 1.4 && a.sp && a.cd && a.panel, 'it hits hard, costs SP, has a cooldown and a card');
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const real = () => { const s = snapshot().p; for (const k of ['uid', 'savedBuffs', 'pos', 'hp', 'sp']) delete s[k]; return JSON.stringify(s); };
      const ready = () => { S = computeStats(); P.hp = S.maxhp; P.hurtT = -99; P.casting = null; };
      for (const c of JOB_FIRST) { ready(); JRW.pick = c; openPanel('jobpeek'); const b = panel.querySelector('.jrtry'), tag = panel.querySelectorAll('.jrtag i').length; P.x = Z.spawn.x + 40; const pos = [P.x, P.y], s0 = real(), o = {}; b.click(); await w(120);
        o.in = zoneId === 'jobtry' && P.cls === c && P.lv === 30 && mobs.length === 7 && mobs.every(m => !m.d.elite && !m.d.boom) && tag === 2; o.stand = canStand(P.x, P.y, 10); o.bar = P.bar.filter(e => e && P.skills[e.s]).length >= 5; o.wield = P.eq.weapon.id === JR_WP[c] && CLASSES[c].weapons.includes(ITEMS[P.eq.weapon.id].wt); o.gear = ['armor', 'shoes', 'accessory', 'acc2'].every(k => P.eq[k] && !canEquip(ITEMS[P.eq[k].id])) && !P.eq.head && window.JOBHEAD_ON === true;
        o.save = real() === s0; o.report = jtrHero().lv === 7 && jtrHero().cls === 'novice' && !callingNow(); gnuShow(); gnuTick(); o.nudge = document.getElementById('guestNudge').hidden; const inv = JSON.stringify(P.inv), g0 = P.gold; mobs[0].myDmg = 50; killMob(mobs[0]); P.hp = 1; hurtPlayer(5000, 'x'); o.alive = !P.dead && P.hp === S.maxhp; useItem('red'); openPanel('bag'); o.shut = panel.hidden;
        o.nothing = inv === JSON.stringify(P.inv) && g0 === P.gold && !loot.length && JTR.kills === 1; for (let i = 0; i < 4; i++) { callTick(); achCheck(); dcCheck(); nvTick(); QS(); } await w(1100); o.save2 = real() === s0;
        if (c === 'shade') { JTR.end = Date.now(); await w(500); } else if (c === 'ranger') { enterZone('town'); enterZone('meadow'); P.x = pos[0]; P.y = pos[1]; } else document.querySelector('#jtH button').click();
        await w(120); o.back = zoneId === 'meadow' && P.cls === 'novice' && Math.hypot(P.x - pos[0], P.y - pos[1]) < 3 && !JTR.on && !window.JOBHEAD_ON && document.getElementById('jtH').hidden;
        const x = JSON.parse(real()), y = JSON.parse(s0); if (c === 'ranger') { delete x.visited; delete y.visited; } o.same = Object.keys({ ...x, ...y }).filter(k => JSON.stringify(x[k]) !== JSON.stringify(y[k])).join() || true; out[c] = o; closePanel(); }
      // the giant, EXP that arrives meanwhile, and who may start
      ready(); const e0 = P.exp; jtrStart('warden'); for (let i = 0; i < 12; i++) { const m = mobs.find(m => !m.dead) || mobs[0]; if (m.dead) { await w(2100); i--; continue; } killMob(m); } out.giant = mobs.some(m => m.jtBig && m.hp > 4000); gainExp(20, 0); jtrEnd(); out.exp = P.exp - e0; out.ask = panelKind === 'jobpeek' && !!panel.querySelector('.jrlast'); closePanel();
      ready(); P.hurtT = now; jtrStart('warden'); out.fight = !JTR.on; ready(); enterZone('jobtry'); out.alone = zoneId === 'town'; P.cls = 'warden'; jtrStart('ranger'); out.other = !JTR.on && !/jrtry/.test(PANELS.jobpeek());
      await w(600); out.gone = !P.bar.some(e => e && e.s === 'braveblow') && !P.skills.braveblow; out.zones = !Object.keys(ZONES).includes('jobtry'); return out; });
    for (const c in r) if (r[c] && r[c].in !== undefined) t.ok(Object.values(r[c]).every(v => v === true), c + ': lent and given back ' + JSON.stringify(r[c]));
    t.ok(r.giant && r.exp >= 20 && r.ask, 'a giant comes, EXP waits for the end, the window asks ' + JSON.stringify([r.giant, r.exp, r.ask]));
    t.ok(r.fight && r.alone && r.other, 'not in a fight, not on foot, not for other jobs ' + JSON.stringify([r.fight, r.alone, r.other])); t.ok(r.gone && r.zones, 'the skill leaves with the first job; the hall is in no list');
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
