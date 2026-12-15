// v2.3.61 (user request): fewer, fuller skills. Near-copies are merged into one skill that keeps both effects;
// saved heroes get their points back and their buttons move to the kept skill.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Trim', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.ev(() => enterZone('meadow')); await wait(1500);
    const r = await g.ev(async () => {
      const out = {}, w = ms => new Promise(res => setTimeout(res, ms));
      const n = c => CLASSES[c].skills.length;
      out.counts = Object.fromEntries(['warden', 'aegislord', 'warbringer', 'tempestsage', 'voidcaller', 'deadeye', 'skywarden', 'dawnknight', 'starseer', 'soulreaper', 'plaguelord', 'forgemaster', 'goldlord'].map(c => [c, n(c)]));
      out.noneLeft = Object.values(CLASSES).every(c => !(c.skills || []).some(s => s in SKILL_TRIM));
      out.reqOk = Object.keys(SKILL_REQ).every(id => !(id in SKILL_TRIM) && Object.keys(SKILL_REQ[id]).every(r => !(r in SKILL_TRIM)));
      out.shadowlanceReq = JSON.stringify(SKILL_REQ.shadowlance);
      // a saved hero: points back, buttons moved, no duplicate
      const keep = { cls: P.cls, skills: P.skills, pts: P.skillPts, bar: P.bar, hot: P.hot };
      P.cls = 'ravager'; P.skills = { cleave: 5, lethaledge: 4, flurry: 3, rendingblow: 2 }; P.skillPts = 0;
      P.bar = [{ s: 'flurry' }, { s: 'rendingblow' }, { s: 'lethaledge' }, null]; P.hot = ['lethaledge', null];
      const back = skillTrimMigrate();
      out.mig = { back, pts: P.skillPts, sk: JSON.stringify(P.skills), bar: JSON.stringify(P.bar), hot: JSON.stringify(P.hot), again: skillTrimMigrate() };
      // (v2.3.67, user request) one press, one damage: Rending Blow no longer fires Flurry, and keeps its own cooldown
      const m = mobs.find(x => !x.dead); m.hp = m.maxhp = 1e7; P.x = m.x - 30; P.y = m.y; P.sp = 9999; S = computeStats();
      P.skills = { rendingblow: 5 }; const used = []; const fr = SKILLS.flurry.run; SKILLS.flurry.run = function () { used.push('flurry'); return fr.apply(this, arguments); };
      for (const k in TRIM_RDY) delete TRIM_RDY[k];
      SKILLS.rendingblow.run(5, m); SKILLS.rendingblow.run(5, m); SKILLS.flurry.run = fr;
      out.rot = { used: used.length, cd: SKILLS.rendingblow.cd, own: TRIM_CD.rendingblow }; out.desc = SKILLS.bloodlust.desc(5);
      // the merged buffs that still go off with their kept skill never deal damage
      let dmg = 0; const hm = hurtMob; hurtMob = function (mm, d) { if (d > 0) dmg++; return hm.apply(this, arguments); };
      for (const b of TRIM_BOTH) { try { const sk = SKILLS[b]; P.target = m; if (sk.kind === 'target') sk.run(5, m); else if (sk.kind === 'area') sk.run(5, m.x, m.y); else sk.run(5); } catch (e) { } } hurtMob = hm; P.buffs = {}; out.bothDmg = dmg;
      // a merged passive: Bloodlust also gives Still Mind's damage cut
      P.skills = { bloodlust: 5 }; S = computeStats(); out.passive = S.dmgred;
      P.cls = 'warden'; S = computeStats(); out.passiveGated = S.dmgred;
      // a merged buff: Second Wind also gives Iron Will, folded into one buff (v2.3.424)
      P.skills = { secondwind: 5 }; for (const k in TRIM_RDY) delete TRIM_RDY[k]; P.buffs = {}; SKILLS.secondwind.run(5); out.buffs = Object.keys(P.buffs).sort().join(','); out.sw = P.buffs.secondwind && P.buffs.secondwind.b; out.swDesc = SKILLS.secondwind.desc(5);
      P.cls = keep.cls; P.skills = keep.skills; P.skillPts = keep.pts; P.bar = keep.bar; P.hot = keep.hot; P.buffs = {}; S = computeStats();
      openPanel('skills'); await w(300); out.tree = !!document.getElementById('panel').textContent; closePanel();
      return out;
    });
    t.ok(Object.entries(r.counts).every(([c, x]) => c === 'warden' || (x >= 15 && x <= 18)) && r.counts.warden === 9, 'master jobs have 15-18 skills, Warden 9 ' + JSON.stringify(r.counts));
    t.ok(r.noneLeft && r.reqOk, 'no tree and no requirement names a removed skill; Shadow Lance needs ' + r.shadowlanceReq);
    t.ok(r.mig.back === 7 && r.mig.pts === 7 && r.mig.sk === '{"cleave":5,"rendingblow":2}' && r.mig.again === 0, 'levels in removed skills come back as points, once ' + JSON.stringify(r.mig));
    t.ok(r.mig.bar.startsWith('[null,{"s":"rendingblow"},{"s":"cleave"}') && r.mig.hot === '["cleave",null]', 'hotbar buttons move to the kept skill, without doubles ' + r.mig.bar + ' ' + r.mig.hot);
    t.ok(r.rot.used === 0 && r.rot.cd === r.rot.own, 'one press, one damage: Rending Blow does not also fire Flurry, and keeps its own cooldown ' + JSON.stringify(r.rot));
    t.ok(r.bothDmg === 0, 'the merged buffs that go off with their kept skill deal no damage (' + r.bothDmg + ' hits)');
    t.ok(r.passive === 5 && r.passiveGated === 0, `Bloodlust also gives Still Mind's damage cut, only to jobs that had it (${r.passive}%, ${r.passiveGated}%)`);
    t.ok(r.buffs === 'secondwind' && r.sw && r.sw.def > 15 && r.sw.regen > 0, 'Second Wind also gives Iron Will, as ONE buff with both stats added: ' + r.buffs + ' ' + JSON.stringify(r.sw));
    t.ok((r.swDesc.match(/DEF/g) || []).length === 1 && !/every \d+s/.test(r.swDesc), 'and its description says each stat once: ' + r.swDesc);
    t.ok(/Also/.test(r.desc), 'a merged passive description says what it also gives: ' + r.desc);
    t.ok(r.tree, 'the Skills window opens');
  } finally { await g.close(); }
};
