// v2.3.219 (sounds remade v2.3.493): each Warden skill plays its own sound instead of the shared skill chime (js/wardensnd.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Wardsnd', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; audioInit(); AU.sfx = true; const out = {};
      // count the sounds each cast makes, and catch the shared chime by its first note (a 392 Hz triangle)
      let n = 0, chime = 0; const _t = tone, _n = noise; tone = function (o) { n++; if (o.f === 392 && o.type === 'triangle' && !o.t) chime++; return _t.apply(this, arguments); }; noise = function () { n++; return _n.apply(this, arguments); };
      // (v2.3.493) the remade sounds build their own oscillators and noise sources (js/wardensnd2.js): count those too
      const C = AU.ctx, _co = C.createOscillator, _cb = C.createBufferSource; C.createOscillator = function () { n++; return _co.apply(this, arguments); }; C.createBufferSource = function () { n++; return _cb.apply(this, arguments); };
      P.cls = 'warden'; P.lv = 40;
      for (const id of ['cleave', 'whirl', 'secondwind', 'endure', 'sunder', 'firstaid', 'ironwill']) {
        P.skills[id] = 5; S = computeStats(); P.sp = S.maxsp; P.hp = S.maxhp - 50; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = [];
        const m = mobs.find(x => !x.dead); m.x = P.x + 30; m.y = P.y; m.hp = m.d.hp * 50; P.target = m;
        n = 0; chime = 0; lastSfx.skill = -9; P.cd = {}; P.casting = null; castNow(id, 5, 0, () => {}); out[id] = { n, chime }; await w(100); }
      out.errs = []; for (const k in WD_SND) try { WD_SND[k](AU.ctx.currentTime); } catch (e) { out.errs.push(k + ': ' + e.message); }
      AU.sfx = false; n = 0; castNow('whirl', 5, 0, () => {}); out.off = n; AU.sfx = true;
      tone = _t; noise = _n; C.createOscillator = _co; C.createBufferSource = _cb; return out; });
    for (const id of ['cleave', 'whirl', 'secondwind', 'endure', 'sunder', 'firstaid'])
      t.ok(r[id].n >= 4 && r[id].chime === 0, id + ' plays its own sound, not the shared chime ' + JSON.stringify(r[id]));
    t.ok(r.ironwill.chime === 1, 'other skills still play the shared chime ' + JSON.stringify(r.ironwill));
    t.ok(r.off === 0, 'no sound when Sound effects are off');
    t.ok(r.errs.length === 0, 'every sound plays without errors ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
