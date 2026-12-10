// v2.3.222: the Cleric's Smite, Mend, Blessing and Holy Strike each have their own look and sound (js/clericfx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Clrfx', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; audioInit(); AU.sfx = true; const out = {};
      let chime = 0, snd = 0; const _t = tone, _n = noise; tone = function (o) { snd++; if (o.f === 392 && o.type === 'triangle' && !o.t) chime++; return _t.apply(this, arguments); }; noise = function () { snd++; return _n.apply(this, arguments); };
      P.cls = 'cleric'; P.lv = 40; const M = mobs.find(x => !x.dead);
      for (const id of ['smite', 'mend', 'blessing', 'holystrike']) {
        P.skills[id] = 5; S = computeStats(); S.cast = 100; P.sp = S.maxsp; P.hp = S.maxhp - 50; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = []; MV.jump = null;
        const m = M; if (!mobs.includes(m)) mobs.push(m); m.dead = false; m.dying = false; m.x = P.x + 40; m.y = P.y; m.hp = m.d.hp * 5000; m.d = { ...m.d, spd: 0 }; P.target = m;
        const old = new Set(fx); chime = 0; snd = 0; lastSfx.skill = -9; P.cd = {}; P.casting = null; useSkill(id); await w(30);
        out[id] = { kinds: [...new Set(fx.filter(f => !old.has(f)).map(f => f.k))], chime, snd }; await w(1600); }
      tone = _t; noise = _n;
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['clSkyRing', 'clColumn', 'clCross', 'clRays', 'clFeathers', 'clRibbons', 'clBloom', 'clRiseCross', 'clCrown', 'clOrbs', 'clCarve', 'clSeal']) for (const a of [0, .1, .3, .5, .8, .9, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, h: 14, w: 20, seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; });
    const has = (id, ks) => ks.every(k => r[id].kinds.includes(k));
    t.ok(has('smite', ['clSkyRing', 'clColumn', 'clCross', 'clRays', 'clFeathers']) && !r.smite.kinds.includes('pillar') && !r.smite.kinds.includes('beam'), 'Smite drops a column of light and a cross on the foe ' + r.smite.kinds);
    t.ok(has('mend', ['clRibbons', 'clBloom', 'clRiseCross']) && !r.mend.kinds.includes('rune'), 'Mend spirals ribbons down and blooms petals ' + r.mend.kinds);
    t.ok(has('blessing', ['clColumn', 'clCrown', 'clOrbs']) && !r.blessing.kinds.includes('halo'), 'Blessing sets a crown of light and three orbs ' + r.blessing.kinds);
    t.ok(has('holystrike', ['clCarve', 'clSeal']) && !r.holystrike.kinds.includes('pillar') && !r.holystrike.kinds.includes('crescent'), 'Holy Strike carves a burning cross ' + r.holystrike.kinds);
    for (const id of ['smite', 'mend', 'blessing', 'holystrike']) t.ok(r[id].chime === 0 && r[id].snd >= 4, id + ' plays its own sound ' + JSON.stringify({ chime: r[id].chime, snd: r[id].snd }));
    t.ok(r.errs.length === 0, 'every piece draws without errors, Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
