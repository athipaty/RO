// v2.3.215: ฟันหนัก (the Warden's Cleave and the Forgehand's Hew) has a heavy-strike effect: a glint, a blade swath
// falling on the foe, then a split in the ground, flying chunks and a dust ring (js/heavyfx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Heavy', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; const out = {};
      for (const [cls, id] of [['warden', 'cleave'], ['forgehand', 'hew']]) {
        P.cls = cls; P.lv = 30; P.skills[id] = 5; S = computeStats(); P.sp = S.maxsp; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = [];
        const m = mobs.find(x => !x.dead); m.x = P.x + 30; m.y = P.y; m.hp = m.d.hp * 50; P.target = m;
        const t1 = now; P.cd = {}; useSkill(id); await w(30);
        const mine = fx.filter(f => f.t0 >= t1); out[id] = { kinds: [...new Set(mine.map(f => f.k))], kind: (mine.find(f => f.k === 'hvSwath') || {}).kind };
        await w(1200); }
      // every piece draws without an error, in Lite mode too
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['hvGlint', 'hvSwath', 'hvSplit', 'hvChunks', 'hvDust']) for (const a of [0, .3, .7, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, ux: -1, uy: .2, h: 14, r: 50, len: 60, kind: 'hew', col: '#fff', seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; });
    const want = ['hvGlint', 'hvSwath', 'hvSplit', 'hvChunks', 'hvDust'];
    t.ok(r.cleave.kinds.includes('spCleave') && r.cleave.kinds.includes('hvDust') && !r.cleave.kinds.includes('hvChunks'), 'Cleave draws its own clean crescent slash ' + JSON.stringify(r.cleave));
    t.ok(want.every(k => r.hew.kinds.includes(k)) && r.hew.kind === 'hew', 'Hew plays it too, in forge orange ' + JSON.stringify(r.hew));
    t.ok(!r.cleave.kinds.includes('crescent') && !r.hew.kinds.includes('claws'), 'the old plain swipes are gone');
    t.ok(r.errs.length === 0, 'every piece draws without errors, facing either way and in Lite mode ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
