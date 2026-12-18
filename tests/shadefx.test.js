// v2.3.224: the Shade's Twin Fang, Backstab, Smoke Step and Venom Edge each have their own look and sound (js/shadefx.js) (v2.3.511: or its new sound in js/shadesnd.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Shdfx', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; audioInit(); AU.sfx = true; const out = {};
      let chime = 0, snd = 0; const _t = tone, _n = noise; tone = function (o) { snd++; if (o.f === 392 && o.type === 'triangle' && !o.t) chime++; return _t.apply(this, arguments); }; noise = function () { snd++; return _n.apply(this, arguments); };
      P.cls = 'shade'; P.lv = 40; const M = mobs.find(x => !x.dead);
      for (const id of ['twinfang', 'backstab', 'smokestep', 'venomedge']) {
        P.skills[id] = 5; S = computeStats(); S.cast = 100; P.sp = S.maxsp; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = []; MV.jump = null;
        const m = M; if (!mobs.includes(m)) mobs.push(m); m.dead = false; m.dying = false; m.x = P.x + 40; m.y = P.y; m.hp = m.d.hp * 5000; m.d = { ...m.d, spd: 0 }; P.target = m;
        const old = new Set(fx); chime = 0; snd = 0; lastSfx.skill = -9; P.cd = {}; P.casting = null; useSkill(id);
        // Backstab may leap behind the foe first
        { const t0 = performance.now(); while (!fx.some(f => !old.has(f) && f.k && f.k.startsWith('sh')) && performance.now() - t0 < 1500) await w(20); }
        await w(30); out[id] = { kinds: [...new Set(fx.filter(f => !old.has(f)).map(f => f.k))], chime, snd, own: typeof SH_SND !== 'undefined' && !!SH_SND[id] }; await w(1600); }
      tone = _t; noise = _n;
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['shCut', 'shGhosts', 'shThrust', 'shSmoke', 'shWisps', 'shVenomCut', 'shBubbles', 'shCloud']) for (const a of [0, .1, .3, .5, .8, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, x0: -40, y0: 10, h: 14, ang: .7, seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; });
    const has = (id, ks) => ks.every(k => r[id].kinds.includes(k));
    t.ok(has('twinfang', ['shCut']) && !r.twinfang.kinds.includes('crescent'), 'Twin Fang crosses two violet cuts ' + r.twinfang.kinds);
    t.ok(has('backstab', ['shGhosts', 'shThrust']) && !r.backstab.kinds.includes('streak'), 'Backstab leaves shadow afterimages and a dark thrust ' + r.backstab.kinds);
    t.ok(has('smokestep', ['shSmoke', 'shWisps']) && !r.smokestep.kinds.includes('motes'), 'Smoke Step billows smoke with shadow wisps ' + r.smokestep.kinds);
    t.ok(has('venomedge', ['shVenomCut', 'shCloud']) && !r.venomedge.kinds.includes('crescent'), 'Venom Edge drips venom with bubbles and a toxic cloud ' + r.venomedge.kinds);
    for (const id of ['twinfang', 'backstab', 'smokestep', 'venomedge']) t.ok(r[id].chime === 0 && (r[id].snd >= 4 || r[id].own), id + ' plays its own sound ' + JSON.stringify({ chime: r[id].chime, snd: r[id].snd, own: r[id].own }));
    t.ok(r.errs.length === 0, 'every piece draws without errors, Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
