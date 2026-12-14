// v2.3.64 (user request): Ambush (Phantom), Night Veil (Umbral Dancer) and Horizon Shot (Deadeye) fill the trees the
// skill trim left too small, so every job again has more skill levels than points.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Newsk', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.ev(() => enterZone('meadow')); await wait(1500);
    const r = await g.ev(async () => {
      const out = {}, w = ms => new Promise(res => setTimeout(res, ms));
      const tot = c => CLASSES[c].skills.filter(s => SKILLS[s] && s !== 'firstaid').reduce((a, s) => a + (SKILLS[s].max || 0), 0);
      out.trees = Object.keys(CLASSES).filter(c => c !== 'novice').map(c => [c, tot(c) - 49 * (CLASSES[c].tier || 1)]).filter(([, d]) => d < 0).map(x => x.join(':')).join(' ');
      out.where = CLASSES.phantom.skills.includes('ambush') && CLASSES.umbraldancer.skills.includes('ambush') && CLASSES.umbraldancer.skills.includes('nightveil') && CLASSES.deadeye.skills.includes('horizonshot') && !CLASSES.nightblade.skills.includes('ambush');
      out.req = JSON.stringify([SKILL_REQ.ambush, SKILL_REQ.nightveil, SKILL_REQ.horizonshot]);
      const m = mobs.find(x => !x.dead); m.d = { ...m.d, hp: 1e7, def: 0, flee: 0 }; m.hp = m.maxhp = 1e7;
      P.buffs = { t: { name: 't', until: now + 99, b: { maxsp: 2000, crit: -999, atk: 500 } } };
      // (v2.3.374) up close the hero also swings at the target on its own: for Horizon Shot count only the shot (the biggest hit)
      let big = 0; { const _h = hurtMob; hurtMob = function (mm, d) { if (mm === m) big = Math.max(big, d); return _h.apply(this, arguments); }; }
      const hit = async (id, from) => { big = 0; m.hp = 1e7; P.cd = {}; P.sp = S.maxsp; P.target = m; const r0 = Math.random; Math.random = () => .5; const x0 = m.x, y0 = m.y; useSkill(id); for (let i = 0; i < (id === 'horizonshot' ? 25 : 1); i++) { m.x = x0; m.y = y0; await w(80); } Math.random = r0; return id === 'horizonshot' ? big : 1e7 - m.hp; };
      // Ambush: plain vs from hiding
      P.cls = 'phantom'; P.skills = { ambush: 10, smokestep: 5 }; S = computeStats(); P.x = m.x - 30; P.y = m.y;
      out.plain = await hit('ambush'); P.cd = {}; useSkill('smokestep'); await w(50); out.wasHidden = hidden(); out.hide = await hit('ambush'); out.outAfter = !hidden();
      // Night Veil: longer, cheaper, faster hiding
      const before = [hideDur(5), hideDrain(5), hideSpeed(5)]; P.cls = 'umbraldancer'; P.skills = { ambush: 10, smokestep: 5, nightveil: 10 }; S = computeStats();
      out.veil = hideDur(5) > before[0] && hideDrain(5) < before[1] && hideSpeed(5) > before[2] && hideSpeed(5) <= 100;
      // Horizon Shot: far hits harder than near
      P.cls = 'deadeye'; P.skills = { horizonshot: 10 }; S = computeStats();
      P.x = m.x - 40; P.y = m.y; out.near = await hit('horizonshot'); out.dNear = Math.round(HZ_LAST.d); P.x = m.x - 300; P.y = m.y; out.far = await hit('horizonshot'); out.dFar = Math.round(HZ_LAST.d);
      out.want = hzMult(10, out.dFar) / hzMult(10, out.dNear); out.desc = [SKILLS.ambush.desc(10), SKILLS.nightveil.desc(10), SKILLS.horizonshot.desc(10)].every(d => d && !/undefined|NaN/.test(d));
      P.cls = 'novice'; P.skills = {}; P.buffs = {}; S = computeStats(); return out;
    });
    t.ok(r.trees === '', 'every job has more skill levels than points again ' + r.trees);
    t.ok(r.where, 'Ambush is in the Phantom and Umbral Dancer trees, Night Veil in the Umbral Dancer\'s, Horizon Shot in the Deadeye\'s');
    t.ok(/smokestep/.test(r.req) && /ambush/.test(r.req) && /headshot|arrowstorm/.test(r.req), 'each grows from a skill before it ' + r.req);
    t.ok(r.plain > 0 && r.wasHidden && r.hide > r.plain * 1.8 && r.outAfter, `Ambush from hiding hits about twice as hard (${r.plain} vs ${r.hide}) and brings you out`);
    t.ok(r.veil, 'Night Veil makes hiding longer, cheaper and faster (never past full speed)');
    t.ok(r.near > 0 && r.dFar > 250 && r.far > r.near * 1.25, `Horizon Shot hits harder from far away (${r.near} at ${r.dNear}px, ${r.far} at ${r.dFar}px)`);
    t.ok(r.desc, 'the three descriptions read right');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
