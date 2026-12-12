// v2.3.220: the Arcanist's Ember Bolt, Frost Nova, Arc Storm and Mana Shield each have their own look and sound (js/arcanefx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Arcfx', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; audioInit(); AU.sfx = true; const out = {};
      let chime = 0, snd = 0; const _t = tone, _n = noise; tone = function (o) { snd++; if (o.f === 392 && o.type === 'triangle' && !o.t) chime++; return _t.apply(this, arguments); }; noise = function () { snd++; return _n.apply(this, arguments); };
      P.cls = 'arcanist'; P.lv = 40; const M = mobs.find(x => !x.dead);
      for (const id of ['emberbolt', 'frostnova', 'arcstorm', 'manashield']) {
        P.skills[id] = 5; S = computeStats(); S.cast = 100; P.sp = S.maxsp; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = [];
        const m = M; if (!mobs.includes(m)) mobs.push(m); m.dead = false; m.dying = false; m.x = P.x + 80; m.y = P.y; m.hp = m.d.hp * 5000; m.d = { ...m.d, spd: 0 }; P.target = m;
        const old = new Set(fx); chime = 0; snd = 0; lastSfx.skill = -9; P.cd = {}; P.casting = null; useSkill(id); await w(30);
        const shot = shots.find(s => s.to === m); out[id] = { kinds: [...new Set(fx.filter(f => !old.has(f)).map(f => f.k))], chime, snd, fireball: !!(shot && shot.draw === ebDraw) };
        if (id === 'emberbolt') { await w(320); out.landed = [...new Set(fx.filter(f => !old.has(f)).map(f => f.k))]; }
        await w(1500); }
      tone = _t; noise = _n;
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['ebBurst', 'ebEmbers', 'ebScorch', 'fnDisc', 'fnCrystals', 'fnMist', 'fnGlint', 'asStrike', 'asScorch', 'asArcs', 'msBubble', 'msRunes']) for (const a of [0, .2, .5, .8, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, h: 14, r: 100, seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } }
        try { ctx.save(); ebDraw({ x: 0, y: 0, to: { x: 50, y: 10 } }); } catch (e) { out.errs.push('ebDraw: ' + e.message); } finally { ctx.restore(); } }
      window.LITE = false; return out; });
    t.ok(r.emberbolt.fireball && !r.emberbolt.kinds.includes('flare'), 'Ember Bolt flies as a fireball ' + JSON.stringify(r.emberbolt));
    t.ok(['ebBurst', 'ebEmbers', 'ebScorch'].every(k => r.landed.includes(k)), 'and bursts into flame where it lands ' + r.landed);
    t.ok(['fnDisc', 'fnCrystals', 'fnMist'].every(k => r.frostnova.kinds.includes(k)) && !r.frostnova.kinds.includes('nova') && !r.frostnova.kinds.includes('icicles'), 'Frost Nova spreads frost and ice crystals ' + r.frostnova.kinds);
    t.ok(['asStrike', 'asScorch', 'asArcs'].every(k => r.arcstorm.kinds.includes(k)) && !r.arcstorm.kinds.includes('asCloud') && !r.arcstorm.kinds.includes('bolt'), 'Arc Storm: no cloud, forked strikes with scorch marks ' + r.arcstorm.kinds);
    t.ok(['msBubble', 'msRunes'].every(k => r.manashield.kinds.includes(k)) && !r.manashield.kinds.includes('dome'), 'Mana Shield knits a hex bubble with runes ' + r.manashield.kinds);
    for (const id of ['emberbolt', 'frostnova', 'arcstorm', 'manashield']) t.ok(r[id].chime === 0 && r[id].snd >= 3, id + ' plays its own sound ' + JSON.stringify({ chime: r[id].chime, snd: r[id].snd }));
    t.ok(r.errs.length === 0, 'every piece draws without errors, Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
