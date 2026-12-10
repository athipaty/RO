// v2.3.62 (user request): Smoke Step hides a Shade (monsters and players lose them, they can still walk), Hawk Eye
// reveals hidden players, and the Dawnknight's Last Breath spends all SP on one huge blow after gathering 5 chi.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Hider', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500); await g.ev(() => enterZone('meadow')); await wait(1500);
    const r = await g.ev(async () => {
      const out = {}, w = ms => new Promise(res => setTimeout(res, ms));
      // hide: monsters stop chasing and cannot target me; slower; SP drains; presence says so
      P.cls = 'shade'; P.skills = { smokestep: 5 }; P.buffs = { t: { name: 't', until: now + 99, b: { maxsp: 2000 } } }; S = computeStats(); P.sp = S.maxsp; P.cd = {}; const sp0 = S.speed;
      const m = mobs.find(x => !x.dead); m.state = 'chase'; m.aggroed = true;
      useSkill('smokestep'); await w(50);
      out.hidden = hidden(); out.chase = m.state; out.targets = mobTargets().includes(P); out.slow = S.speed < sp0; out.pres = JSON.stringify(hideOut());
      const spA = P.sp; await w(1200); out.drain = P.sp < spA;
      // attacking brings me out, with the old Smoke Step burst
      P.target = m; basicAttack(m); out.out = !hidden() && !!P.buffs.smokestep; out.speedBack = S.speed === sp0;
      // press again to step out
      P.cd = {}; useSkill('smokestep'); await w(30); const again = hidden(); P.cd = {}; useSkill('smokestep'); out.toggle = again && !hidden();
      // revealed: out, and no hiding again for 5 s
      P.cd = {}; useSkill('smokestep'); hideEnd('revealed'); P.cd = {}; useSkill('smokestep'); out.noRehide = !hidden(); HIDE.noHideUntil = 0;
      // another hidden player: not targetable by monsters, not drawn, revealed by Hawk Eye
      const o = { id: 'x1', z: zoneId, x: P.x + 50, y: P.y, rx: P.x + 50, ry: P.y, cloak: false, peer: 'zz' }; hideIn(o, { ck: 1 }); out.otherHidden = o.cloak;
      let drawn = false; const keepD = drawOther; NET.others.set('x1', o); const T = mobTargets(); out.otherTarget = T.includes(o);
      const sent = []; const keepS = dlSend; dlSend = (to, k) => sent.push(to + ':' + k);
      P.cls = 'ranger'; P.skills = { hawkeye: 5 }; P.cd = {}; P.sp = 200; useSkill('hawkeye'); dlSend = keepS;
      out.revealed = !o.cloak && sent.includes('x1:rv'); hideIn(o, { ck: 1 }); out.stayRevealed = !o.cloak; NET.others.delete('x1');
      await w(600); // Hawk Eye flips you back 110px: land first
      // Last Breath: needs 5 chi and 30% SP; spends all SP; no regen for 6 s; huge blow
      P.cls = 'dawnknight'; P.skills = { lastbreath: 10, solarjudgment: 3 }; P.cd = {}; S = computeStats(); P.sp = S.maxsp;
      out.inTree = CLASSES.dawnknight.skills.includes('lastbreath') && !CLASSES.dawnknight.skills.includes('hundredpalms');
      const m2 = mobs.find(x => !x.dead && x !== m) || m; m2.hp = m2.maxhp = 1e7; m2.d = { ...m2.d, hp: 1e7, def: 0, flee: 0, spd: 0 }; /* stands still: a wandering monster can walk out of reach during the cast */ P.x = m2.x - 30; P.y = m2.y; P.target = m2;
      CHI.n = 0; useSkill('lastbreath'); out.needChi = !P.casting && P.sp === S.maxsp;
      for (let i = 0; i < 5; i++) chiGain(1); out.chi = CHI.n;
      const hp0 = m2.hp, mx = m2.x, my = m2.y, pin = setInterval(() => { m2.x = mx; m2.y = my; P.x = mx - 30; P.y = my; }, 10); for (let i = 0; i < 20 && typeof MV !== 'undefined' && MV.jump; i++) await w(50); /* skills wait while a leap from earlier is still in the air */ P.cd = {}; useSkill('lastbreath'); for (let i = 0; i < 30 && P.casting; i++) await w(100); clearInterval(pin);
      out.dmg = hp0 - m2.hp; out.spAfter = P.sp; out.chiAfter = CHI.n; await w(700); out.noRegen = P.sp === 0;
      out.atk = S.atk; out.desc = SKILLS.lastbreath.desc(10);
      P.cls = 'novice'; P.skills = {}; P.buffs = {}; S = computeStats();
      return out;
    });
    t.ok(r.hidden && r.chase === 'idle' && !r.targets && r.slow && r.pres === '{"ck":1}', 'Smoke Step hides you: monsters stop chasing and cannot target you, you walk slower, others are told ' + JSON.stringify(r));
    t.ok(r.drain, 'hiding uses SP each second');
    t.ok(r.out && r.speedBack, 'attacking brings you out, with the FLEE and CRIT burst, at full speed');
    t.ok(r.toggle, 'pressing Smoke Step again steps out');
    t.ok(r.noRehide, 'once revealed you cannot hide again for a moment');
    t.ok(r.otherHidden && !r.otherTarget, 'another hidden player cannot be targeted by monsters');
    t.ok(r.revealed && r.stayRevealed, 'Hawk Eye reveals hidden players nearby and tells them; they stay revealed');
    t.ok(r.inTree, 'Last Breath is in the Dawnknight tree, in the place Hundred Palms left');
    t.ok(r.needChi && r.chi === 5, 'Last Breath needs 5 chi; normal attacks and Holy strikes gather it');
    t.ok(r.dmg > r.atk * 15 && r.spAfter === 0 && r.chiAfter === 0 && r.noRegen, `Last Breath at full SP hits for ${r.dmg} (ATK ${r.atk}), spends all SP and the chi, and SP stays at 0 for a while`);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
