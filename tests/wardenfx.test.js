// v2.3.218: the Warden's Whirlwind, Second Wind, Endure and Sundering Blow each have their own effect (js/wardenfx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Wardfx', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; const out = {};
      P.cls = 'warden'; P.lv = 40;
      for (const id of ['whirl', 'secondwind', 'endure', 'sunder']) {
        P.skills[id] = 5; S = computeStats(); P.sp = S.maxsp; P.hp = S.maxhp - 50; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = [];
        const m = mobs.find(x => !x.dead); m.x = P.x + 30; m.y = P.y; m.hp = m.d.hp * 50; P.target = m;
        const old = new Set(fx); P.cd = {}; useSkill(id); await w(30);
        out[id] = [...new Set(fx.filter(f => !old.has(f)).map(f => f.k))]; await w(1500); }
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['wdSpin', 'wdGust', 'wdFling', 'wdBreeze', 'wdPulse', 'wdShell', 'wdGlow', 'wdPlate']) for (const a of [0, .2, .5, .8, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, h: 14, r: 80, seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; });
    const has = (id, ks) => ks.every(k => r[id].includes(k));
    t.ok(has('whirl', ['wdSpin', 'wdGust', 'wdFling']) && !r.whirl.includes('vortex'), 'Whirlwind spins a blade trail with wind and flung dust ' + r.whirl);
    t.ok(has('secondwind', ['wdBreeze', 'wdPulse']), 'Second Wind curls green gusts and a heartbeat ring ' + r.secondwind);
    t.ok(has('endure', ['wdShell', 'wdGlow', 'quake']) && !r.endure.includes('rune'), 'Endure cracks the ground and locks an amber shell ' + r.endure);
    t.ok(has('sunder', ['wdPlate', 'quake']) && !r.sunder.includes('crescent'), 'Sundering Blow shatters an armour plate on the foe ' + r.sunder);
    t.ok(r.errs.length === 0, 'every piece draws without errors, Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
