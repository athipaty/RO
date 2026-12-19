// v2.3.223: the Forgehand's Wide Chop, Anvil Drop and Forge Fire each have their own look and sound (js/forgefx.js) (v2.3.516: or its new sound in js/forgesnd.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Frgfx', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; audioInit(); AU.sfx = true; const out = {};
      let chime = 0, snd = 0; const _t = tone, _n = noise; tone = function (o) { snd++; if (o.f === 392 && o.type === 'triangle' && !o.t) chime++; return _t.apply(this, arguments); }; noise = function () { snd++; return _n.apply(this, arguments); };
      P.cls = 'forgehand'; P.lv = 40; const M = mobs.find(x => !x.dead);
      for (const id of ['widechop', 'anvildrop', 'forgefire']) {
        P.skills[id] = 5; S = computeStats(); S.cast = 100; P.sp = S.maxsp; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = []; MV.jump = null;
        const m = M; if (!mobs.includes(m)) mobs.push(m); m.dead = false; m.dying = false; m.x = P.x + 40; m.y = P.y; m.hp = m.d.hp * 5000; m.d = { ...m.d, spd: 0 }; P.target = m;
        const old = new Set(fx); chime = 0; snd = 0; lastSfx.skill = -9; P.cd = {}; P.casting = null; useSkill(id);
        // Anvil Drop may leap first and drop on landing
        { const t0 = performance.now(); while (!fx.some(f => !old.has(f) && f.k && f.k.startsWith('fg')) && performance.now() - t0 < 1500) await w(20); }
        await w(30); out[id] = { kinds: [...new Set(fx.filter(f => !old.has(f)).map(f => f.k))], chime, snd, own: typeof FG_SND !== 'undefined' && !!FG_SND[id] }; await w(1600); }
      tone = _t; noise = _n;
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['fgSweep', 'fgCut', 'fgDrop', 'fgSparks', 'fgDust', 'fgStars', 'fgCoals', 'fgFlames', 'fgStrike']) for (const a of [0, .1, .3, .5, .8, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, h: 14, r: 80, dir: -1, seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; });
    const has = (id, ks) => ks.every(k => r[id].kinds.includes(k));
    t.ok(has('widechop', ['fgSweep', 'fgCut']) && !r.widechop.kinds.includes('crescent'), 'Wide Chop sweeps a copper axe arc with flying chips ' + r.widechop.kinds);
    t.ok(has('anvildrop', ['fgDrop', 'fgSparks', 'fgDust', 'fgStars']) && !r.anvildrop.kinds.includes('streak'), 'Anvil Drop drops a real anvil with sparks, dust and stars ' + r.anvildrop.kinds);
    t.ok(has('forgefire', ['fgCoals', 'fgFlames', 'fgStrike']) && !r.forgefire.kinds.includes('vortex'), 'Forge Fire lights coals, flames and hammer sparks ' + r.forgefire.kinds);
    for (const id of ['widechop', 'anvildrop', 'forgefire']) t.ok(r[id].chime === 0 && (r[id].snd >= 4 || r[id].own), id + ' plays its own sound ' + JSON.stringify({ chime: r[id].chime, snd: r[id].snd, own: r[id].own }));
    t.ok(r.errs.length === 0, 'every piece draws without errors, Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
