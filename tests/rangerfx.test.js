// v2.3.221: the Ranger's Twin Shot, Arrow Rain and Hawk Eye each have their own look and sound (js/rangerfx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Rngfx', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; audioInit(); AU.sfx = true; const out = {};
      let chime = 0, snd = 0; const _t = tone, _n = noise; tone = function (o) { snd++; if (o.f === 392 && o.type === 'triangle' && !o.t) chime++; return _t.apply(this, arguments); }; noise = function () { snd++; return _n.apply(this, arguments); };
      P.cls = 'ranger'; P.lv = 40; const M = mobs.find(x => !x.dead);
      for (const id of ['twinshot', 'arrowrain', 'hawkeye']) {
        P.skills[id] = 5; S = computeStats(); S.cast = 100; P.sp = S.maxsp; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = []; MV.jump = null;
        const m = M; if (!mobs.includes(m)) mobs.push(m); m.dead = false; m.dying = false; m.x = P.x + 120; m.y = P.y; m.hp = m.d.hp * 5000; m.d = { ...m.d, spd: 0 }; P.target = m;
        const old = new Set(fx); RGT.n = 0; chime = 0; snd = 0; lastSfx.skill = -9; P.cd = {}; P.casting = null; useSkill(id); await w(30);
        out[id] = { kinds: [...new Set(fx.filter(f => !old.has(f)).map(f => f.k))], chime, snd, styled: shots.filter(s => s.draw === rgArrow).length };
        if (id === 'twinshot') { await w(200); out.styled2 = RGT.n; await w(250); out.pierce = fx.some(f => !old.has(f) && f.k === 'rgPierce'); }
        await w(1500); }
      tone = _t; noise = _n;
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of ['rgBow', 'rgPierce', 'rgVolley', 'rgMark', 'rgRain', 'rgHawk', 'rgEye', 'rgFocus']) for (const a of [0, .2, .5, .7, .9, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, h: 14, r: 100, dir: -1, seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } }
        try { ctx.save(); rgArrow({ x: 0, y: 0, to: { x: 50, y: 10 } }); } catch (e) { out.errs.push('rgArrow: ' + e.message); } finally { ctx.restore(); } }
      window.LITE = false; return out; });
    t.ok(r.twinshot.kinds.includes('rgBow') && !r.twinshot.kinds.includes('streak') && r.styled2 >= 2, 'Twin Shot draws a glowing bow and both arrows fly with wind trails ' + JSON.stringify(r.twinshot) + ' ' + r.styled2);
    t.ok(r.pierce, 'each arrow lands with a pierce spark');
    t.ok(['rgVolley', 'rgMark', 'rgRain'].every(k => r.arrowrain.kinds.includes(k)) && !r.arrowrain.kinds.includes('arrowfall') && !r.arrowrain.kinds.includes('icicles'), 'Arrow Rain shoots a volley up and rains arrows on a marked ring ' + r.arrowrain.kinds);
    t.ok(['rgHawk', 'rgEye', 'rgFocus'].every(k => r.hawkeye.kinds.includes(k)) && !r.hawkeye.kinds.includes('reticle'), 'Hawk Eye sends a hawk, opens a golden eye and closes focus rings ' + r.hawkeye.kinds);
    for (const id of ['twinshot', 'arrowrain', 'hawkeye']) t.ok(r[id].chime === 0 && r[id].snd >= 4, id + ' plays its own sound ' + JSON.stringify({ chime: r[id].chime, snd: r[id].snd }));
    t.ok(r.errs.length === 0, 'every piece draws without errors, Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
