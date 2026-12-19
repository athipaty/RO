// v2.3.225+: second and master job skills get their own look and sound, one job at a time.
// Each row: the job, and for each skill the new effect kinds it must show and the old ones it must not.
const { player, newRoom, wait } = require('./helpers');
const JOBS = [
  ['bulwark', { ironbody: [['buPlates', 'buStomp'], []], warcry: [['buRoar', 'buDust', 'buTaunt'], ['flare', 'rune']] }],
  ['ravager', { rendingblow: [['rvTears'], ['claws', 'slash']], frenzy: [['rvAura', 'rvBeat'], ['halo']], rampage: [['rvStorm'], ['claws']] }],
  ['runeguard', { runecleave: [['rnCleave', 'rnBurst'], ['rune']], hammerquake: [['rnSlabs', 'quake'], ['icicles']], runeward: [['rnWard'], ['rune']], stormbrand: [['rnBrand'], ['crescent', 'chain']] }],
  ['stormcaller', { cinderfall: [['sc2Sky', 'sc2Meteor'], ['meteor', 'scSkyGlow', 'scRock']], haste: [['scDial', 'scSpeed'], ['vortex']], chainlightning: [['sc2Chain'], ['chain', 'scChain']] }],
  ['hexweaver', { shadowlance: [['hxThorns', 'hxDrain'], ['streak', 'vortex']], hushfield: [['hxHush'], ['rune', 'motes']], soulsiphon: [['hxSiphon'], ['nova', 'vortex']], frailty: [['hxFrail'], ['ring', 'rune']], stasis: [['hxStasis'], ['dome', 'rune']] }],
  ['sharpshooter', { piercingshot: [['spBrackets', 'spBore'], ['streak', 'spikes']], volley: [['spFan', 'spWave'], ['arrowfall', 'rune', 'streak']], rapidfire: [['spFlicker', 'spPips'], ['streak']] }],
  ['wildstalker', { toxicfang: [['wsFangs'], ['claws', 'spikes', 'motes']], eaglecall: [['wsEagle', 'wsFeathers', 'wsCrest'], ['halo', 'motes']] }],
  ['falconer', { falconstrike: [['fcStoop'], ['claws', 'streak']], falcondive: [['fcPlunge'], ['streak', 'quake']] }],
  ['templar', { crusade: [['tpSmash', 'tpStamp'], ['crescent', 'rune', 'slash', 'pillar']], holyaegis: [['tpAegis'], ['dome', 'halo']], judgment: [['tpBurst', 'tpSpear'], ['beam', 'quake', 'pillar']] }],
  ['oracle', { sanctuary: [['orCircle', 'orRibbon'], ['rune', 'motes']], radiance: [['orSun', 'orPour'], ['beam', 'rune', 'pillar']], divinegrace: [['orStar', 'orCirclet'], ['halo', 'motes']] }],
  ['runesmith', { emberwave: [['rsRoll', 'rsCracks'], ['quake', 'motes']], elementalavatar: [['rsSigil', 'rsOrbs'], ['halo', 'vortex', 'rune', 'spikes']] }],
  ['coinbreaker', { coinstrike: [['cbFlip'], ['reticle', 'motes']], cartcrash: [['cbCart'], ['crescent', 'quake', 'icicles']], jackpot: [['cbReels'], ['reticle', 'chain']], bigdeal: [['cbScroll'], ['crescent', 'halo']] }],
  ['nightblade', { mortalcut: [['nbCut'], ['crescent', 'spikes', 'reticle']], killingintent: [['nbIntent'], ['vortex', 'motes']], fanofblades: [['nbFan'], ['streak']], shadowdouble: [['nbDouble'], ['rune', 'vortex']] }],
  ['venomancer', { miasma: [['vmCloud'], ['vortex', 'quake']], venomcoat: [['vmCoat'], ['dome', 'rune']], plagueburst: [['vmBurst'], ['flare', 'icicles']] }],
  ['venomancer', { mirage: [['phMirror'], ['halo', 'dome']] }],
  ['soulreaper', { deathmark: [['srMark'], ['rune', 'crescent']], reapersharvest: [['srHarvest'], ['crescent', 'motes']], eclipseveil: [['srEclipse'], ['dome', 'halo', 'motes']] }],
  ['plaguelord', { deathbloom: [['plBloom'], ['claws', 'motes']], pestilence: [['plSwarm'], ['vortex', 'motes', 'rune']], blightnova: [['plNova'], ['flare', 'quake']] }],
  ['aegislord', { titanslam: [['alSlam'], ['quake', 'icicles', 'killburst']], fortress: [['alFort'], ['dome', 'rune', 'motes']] }],
  ['warbringer', { cataclysm: [['wbRift'], ['meteor', 'quake', 'spark']], execution: [['wbAxe'], ['crescent', 'slash', 'impact']] }],
  ['tempestsage', { thunderlance: [['tsStrike'], ['chain', 'pillar']], meteor: [['tsMeteor'], ['meteor', 'quake', 'beam', 'killburst']], tempest: [['tsStorm'], ['vortex', 'chain', 'nova', 'bolt']], timestop: [['tsClock'], ['rune', 'flare']] }],
  ['voidcaller', { lifedrain: [['vcRibbon'], ['streak', 'motes']], voidrift: [['vcTear'], ['vortex', 'rune', 'nova']] }],
  ['deadeye', { headshot: [['deSight', 'dePin'], ['reticle', 'streak', 'critburst']], arrowstorm: [['deRain'], ['meteor', 'rune', 'arrowfall']], horizonshot: [['deSun', 'deFlare'], ['reticle', 'streak', 'critburst']] }],
  ['arcanist', { stoneward: [['swRise'], ['icicles', 'gfStones']], emberwall: [['gfEmbers'], ['flare', 'motes', 'ring']] }],
  ['ranger', { thornsnare: [['gfThorns'], ['icicles', 'ring']] }],
  ['cleric', { haven: [['hvBloom'], ['rune', 'motes', 'ring']] /* v2.3.515: js/havenfx.js */, purify: [['gfWash'], ['motes', 'ring', 'heal']] }],
  ['forgemaster', { moltencore: [['fmCore'], ['quake', 'icicles', 'halo']], meteorhammer: [['fmHammer'], ['streak', 'flare', 'quake']], worldrune: [['fmRune'], ['rune', 'quake']] }],
  ['goldlord', { goldrain: [['glRain'], ['motes', 'rune', 'crescent']], royalhaul: [['glChest'], ['icicles', 'vortex', 'crescent']], fortuneblade: [['glBlade'], ['claws', 'reticle', 'halo']] }],
  ['dawnknight', { dawnbreaker: [['dkDawn'], ['beam', 'quake', 'ring', 'pillar']], solarjudgment: [['dkSolar'], ['beam', 'rune', 'pillar']], lastbreath: [['dkBreath'], ['halo', 'beam', 'quake', 'pillar', 'ring']] }],
  ['starseer', { starfall: [['ssFall'], ['meteor', 'pillar', 'ring']], resurgence: [['ssSpring'], ['beam', 'motes', 'heal']], constellation: [['ssMap'], ['motes', 'rune', 'beam', 'ring']], revive: [['ssRise'], ['motes', 'ring']] }],
  ['skywarden', { talonstorm: [['swTalons'], ['vortex', 'claws']], skydominion: [['swCrest'], ['halo', 'motes', 'ring']], skyfall: [['swPlunge'], ['reticle', 'quake', 'flare']] }],
];
module.exports = async t => {
  const g = await player('Jobfx2', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async (JOBS) => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {}; audioInit(); AU.sfx = true; const out = {};
      let chime = 0, snd = 0; const _t = tone, _n = noise; const C = AU.ctx, _co = C && C.createOscillator, _cb = C && C.createBufferSource; if (C) { C.createOscillator = function () { snd++; return _co.apply(this, arguments); }; C.createBufferSource = function () { snd++; return _cb.apply(this, arguments); }; } tone = function (o) { snd++; if (o.f === 392 && o.type === 'triangle' && !o.t) chime++; return _t.apply(this, arguments); }; noise = function () { snd++; return _n.apply(this, arguments); };
      const M = mobs.find(x => !x.dead); const kinds = new Set(); const _ba = basicAttack; basicAttack = () => {}; // the hero's own swings would add their sparks to what a skill shows
      for (const [cls, skills] of JOBS) { P.cls = cls; P.lv = 99;
        for (const id in skills) { for (const k of skills[id][0]) kinds.add(k);
          P.skills[id] = 5; S = computeStats(); S.cast = 100; P.sp = S.maxsp; P.hp = S.maxhp - 50; P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = []; MV.jump = null;
          // a fresh copy of the mob for every skill: an earlier skill's poison ticks keep hitting their old target, and their sparks would count for this one
          for (let i = mobs.length - 1; i >= 0; i--) if (mobs[i] === M || mobs[i].__fx2) mobs.splice(i, 1); const m = { ...M, __fx2: 1 }; mobs.push(m); m.dead = false; m.dying = false; m.x = P.x + 40; m.y = P.y; m.hp = m.d.hp * 5000; m.d = { ...m.d, spd: 0 }; P.target = m;
          const old = new Set(fx); chime = 0; snd = 0; lastSfx.skill = -9; P.cd = {}; P.casting = null; if (typeof CHI !== 'undefined') { CHI.n = CHI_MAX; CHI.t = now; } useSkill(id); if (typeof AIM !== 'undefined' && AIM && AIM.id === id) aimCast({ x: m.x, y: m.y });
          { const t0 = performance.now(); const seen = new Set(); while (!skills[id][0].every(k => seen.has(k)) && performance.now() - t0 < 1500) { for (const f of fx) if (!old.has(f)) seen.add(f.k); await w(20); }
          await w(40); for (const f of fx) if (!old.has(f)) seen.add(f.k); out[cls + '.' + id] = { kinds: [...seen], chime, snd }; } await w(1300); } }
      tone = _t; noise = _n; basicAttack = _ba; if (C) { C.createOscillator = _co; C.createBufferSource = _cb; }
      out.errs = []; for (const lite of [false, true]) { window.LITE = lite; for (const k of kinds) for (const a of [0, .1, .3, .5, .7, .9, 1]) {
        try { ctx.save(); FXK[k]({ x: 0, y: 0, x0: -40, y0: 10, h: 14, r: 80, w: 20, dir: -1, ang: .7, seed: 4 }, a); } catch (e) { out.errs.push(k + ': ' + e.message); } finally { ctx.restore(); } } }
      window.LITE = false; return out; }, JOBS);
    for (const [cls, skills] of JOBS) for (const id in skills) { const o = r[cls + '.' + id], [want, gone] = skills[id];
      t.ok(want.every(k => o.kinds.includes(k)) && !gone.some(k => o.kinds.includes(k)), `${cls}: ${id} shows its new effect ` + o.kinds);
      t.ok(o.chime === 0 && o.snd >= 4, `${cls}: ${id} plays its own sound ` + JSON.stringify({ chime: o.chime, snd: o.snd })); }
    t.ok(r.errs.length === 0, 'every piece draws without errors, Lite mode too ' + r.errs.join('; '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
