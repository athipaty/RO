// v2.3.286 (user request): the Aegis Lord, Warbringer and Voidcaller each get one more finishing skill, so every
// master has at least 4 skills of its own, and the new ones land in line with the other masters' finishers.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Mast3', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.ev(() => enterZone('meadow')); await wait(1500);
    const r = await g.ev(async () => {
      const out = {}, w = ms => new Promise(res => setTimeout(res, ms));
      const masters = Object.keys(CLASSES).filter(c => CLASSES[c].tier === 3 && !(typeof JOB_RETIRE !== 'undefined' && JOB_RETIRE[c]) && Array.isArray(CLASSES[c].own));
      out.small = masters.filter(c => CLASSES[c].own.filter(s => SKILLS[s]).length < 4).join(' ');
      out.where = CLASSES.aegislord.skills.includes('aegisnova') && CLASSES.warbringer.skills.includes('ruinbreaker') && CLASSES.voidcaller.skills.includes('eventhorizon');
      out.req = JSON.stringify([SKILL_REQ.aegisnova, SKILL_REQ.ruinbreaker, SKILL_REQ.eventhorizon]);
      const m = mobs.find(x => !x.dead); m.d = { ...m.d, hp: 1e7, def: 0, flee: 0, el: 'neutral' }; m.hp = m.maxhp = 1e7;
      P.buffs = { t: { name: 't', until: now + 99, b: { maxsp: 3000, crit: -999, atk: 500, matk: 500 } } };
      const hit = async (cls, id) => { P.cls = cls; P.skills = { [id]: 10 }; S = computeStats(); m.hp = 1e7; P.cd = {}; P.sp = S.maxsp; P.target = m; P.x = m.x - 30; P.y = m.y;
        const r0 = Math.random; Math.random = () => .5; useSkill(id); for (let i = 0; i < 40 && m.hp === 1e7; i++) await w(60); Math.random = r0; return 1e7 - m.hp; };
      out.nova = await hit('aegislord', 'aegisnova'); out.novaDef = !!(P.buffs.aegisnova && P.buffs.aegisnova.b.def === 100);
      out.ruin = await hit('warbringer', 'ruinbreaker');
      out.horizon = await hit('voidcaller', 'eventhorizon');
      out.desc = ['aegisnova', 'ruinbreaker', 'eventhorizon'].every(id => { const d = SKILLS[id].desc(10); return d && !/undefined|NaN/.test(d); });
      P.cls = 'novice'; P.skills = {}; P.buffs = {}; S = computeStats(); return out;
    });
    t.ok(r.small === '', 'every master has at least 4 skills of its own ' + r.small);
    t.ok(r.where, 'Aegis Nova, Ruinbreaker and Event Horizon are in their masters\' trees');
    t.ok(/titanslam/.test(r.req) && /cataclysm/.test(r.req) && /voidrift/.test(r.req), 'each grows from a skill before it ' + r.req);
    t.ok(r.nova > 0 && r.novaDef, `Aegis Nova hits (${r.nova}) and raises DEF`);
    t.ok(r.ruin > 0, `Ruinbreaker hits (${r.ruin})`);
    t.ok(r.horizon > 0, `Event Horizon hits (${r.horizon})`);
    t.ok(r.desc, 'the three descriptions read right');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
