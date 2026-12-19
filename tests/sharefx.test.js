// (v2.3.312, owner request) js/sharefx.js: other heroes' skills and refines are seen (and heard) by everyone nearby.
// A skill use goes out as sc (numbered), a refine as rf; the others draw the effect over that hero (v2.3.543: the real effect, no name),
// and play the anvil show. What a hero did before you met them is skipped.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Watcher', newRoom(), { server: 'http://127.0.0.1:9', zone: 'meadow' });
  try {
    await wait(800);
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms));
      const m = mobs.find(x => !x.dead) || mobs[0];
      const pres = extra => ({ v: 1, n: 'Pal', c: 'warden', z: zoneId, x: P.x + 60, y: P.y, lv: 30, lk: [1, 2, 3, 4], ts: Date.now(), ...extra });
      const room0 = NET.room; NET.room = NET.room || { fake: true, presence() { return Promise.resolve(); }, onPeers() {} };
      const texts = []; const f0 = floatT; floatT = function (x, y, txt) { texts.push(txt); return f0.apply(this, arguments); };
      const sounds = []; const s0 = sfx; sfx = function (n) { sounds.push(n); return s0.apply(this, arguments); };
      // first sight: an old skill and an old refine are not replayed
      ingest({ peer: 'p1', presence: pres({ sc: [{ i: 3, k: 'cleave', m: m.idx }], rf: { i: 2, ok: 1, id: 'club', n: 4 } }) });
      window.__bsForce = 0; SETS.ofx = 'full';
      const oldShown = fx.length > 0 && fx.some(f => f.k === 'slash') || RSHOW.others.size > 0;
      // a new skill use, then a new refine
      const fx0 = fx.length;
      ingest({ peer: 'p1', presence: pres({ sc: [{ i: 3, k: 'cleave', m: m.idx }, { i: 4, k: 'cleave', m: m.idx }], rf: { i: 2, ok: 1, id: 'club', n: 4 } }) });
      const skillShown = fx.length - fx0, nameShown = texts.includes('Cleave');
      ingest({ peer: 'p1', presence: pres({ sc: [{ i: 4, k: 'cleave', m: m.idx }], rf: { i: 3, ok: 1, id: 'club', n: 5 } }) });
      const showOn = RSHOW.others.size === 1;
      await w(4000); // (v2.3.470) a risky refine holds its breath before the answer
      const burst = texts.includes('+5!'), strikes = sounds.filter(n => /^rsStrike/.test(n)).length, win = sounds.includes('rsWin');
      // my own skills go out
      const sc0 = NET.sc.length; P.target = m; m.hp = 1e7; P.cls = 'warden'; P.skills = { cleave: 5 }; S = computeStats(); P.sp = S.maxsp; P.cd = {}; P.x = m.x - 30; P.y = m.y;
      useSkill('cleave'); await w(300);
      const last = NET.sc[NET.sc.length - 1];
      const sent = NET.sc.length > sc0 && last.k === 'cleave' && last.m === m.idx;
      // (v2.3.543 js/otherfx.js) it carries the real effect, and a watcher replays exactly that
      const real = Array.isArray(last.f) && last.f.length > 0, kinds = real ? last.f.map(f => f.k).filter(Boolean) : [];
      fx.length = 0; ingest({ peer: 'p2', presence: pres({ sc: [] }) }); ingest({ peer: 'p2', presence: pres({ sc: [{ ...last, i: 1 }] }) });
      const replayed = kinds.length > 0 && kinds.every(k => fx.some(f => f.k === k));
      // (v2.3.544) a phone that stalled (black flash, lower quality, screen restored) keeps everyone's real effects
      window.__bsForce = 3; await w(100); cv.dispatchEvent(new Event('contextlost')); cv.dispatchEvent(new Event('contextrestored'));
      Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange'));
      Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); await w(300);
      fx.length = 0; ingest({ peer: 'p2', presence: pres({ sc: [{ ...last, i: 5 }] }) });
      const afterStall = kinds.every(k => fx.some(f => f.k === k)); window.__bsForce = 0; delete document.hidden;
      SETS.ofx = 'off'; fx.length = 0; ingest({ peer: 'p2', presence: pres({ sc: [{ ...last, i: 6 }] }) }); const offQuiet = fx.length === 0;
      SETS.ofx = 'simple'; fx.length = 0; ingest({ peer: 'p2', presence: pres({ sc: [{ ...last, i: 7 }] }) }); const simple = fx.length > 0 && !kinds.every(k => fx.some(f => f.k === k));
      SETS.ofx = 'full'; texts.length = 0; const tc = []; const f1 = floatT; floatT = function (x, y, txt, col) { tc.push(col); return f1.apply(this, arguments); };
      otherDmgText(m, 50, true); otherDmgText(m, 50, false); floatT = f1;
      const critGold = tc[0] !== tc[1];
      // (v2.3.544) a leaping skill (Hammer Leap, Anvil Drop, Shadow Hop, Guardian Swap) sends the effect it draws on landing
      SKILLS.hammerleap.run(3, P.x + 60, P.y); await w(800);
      const leap = NET.sc.some(e => e.k === 'hammerleap' && e.c === 1 && Array.isArray(e.f) && e.f.some(f => f.k === 'quake'));
      // (v2.3.545) their skill's sound: the cast sound by name and each note it played; their hits sound like hits, crits like crits
      const au0 = { ctx: AU.ctx, sfx: AU.sfx }, t0 = tone, n0 = noise, s1 = sfx, wd0 = WD_SND.cleave; let notes = 0, cast = 0; const heard = [];
      AU.ctx = AU.ctx || { currentTime: 0 }; AU.sfx = true; tone = () => { notes++; }; noise = () => { notes++; }; WD_SND.cleave = () => { cast++; };
      sfx = function (n) { heard.push(n); };
      ingest({ peer: 'p2', presence: pres({ sc: [{ i: 8, k: 'cleave', m: m.idx, w: 1, s: [{ n: 0, d: 0, f: 300, dur: .2, vol: .3 }, { n: 1, d: .1, f: 900, dur: .1, vol: .2, ft: 'bandpass' }] }] }) });
      const castSound = cast === 1 && notes === 2;
      const p2 = NET.others.get('p2'); p2.wid = null; otherHitFx(p2, m, 5, false, true, false); otherHitFx(p2, m, 5, false, false, true); otherHitFx(p2, m, 5, false, false, false);
      const hitSounds = heard.slice();
      tone = t0; noise = n0; sfx = s1; WD_SND.cleave = wd0; AU.ctx = au0.ctx; AU.sfx = au0.sfx;
      // (v2.3.546) a fast many-hit skill keeps its first entry (with the cast sound) instead of pushing it out
      NET.sc = []; P.sp = 9999; P.cd = {}; m.hp = 1e7; P.x = m.x - 30; P.y = m.y;
      const out = []; const pr0 = NET.room.presence; NET.room.presence = function (st) { if (st && Array.isArray(st.sc)) out.push(...st.sc); return pr0.apply(this, arguments); };
      castNow('hundredpalms', 10, 0, () => SKILLS.hundredpalms.run(10, m)); await w(1500); NET.room.presence = pr0;
      const palms = [...out, ...NET.sc].some(e => e.k === 'hundredpalms' && !e.c && e.w === 1);
      openPanel('settings'); await w(100); const setRow = /Other players|ผู้เล่นอื่น/.test(document.body.innerText); closePanel();
      delete SETS.ofx; delete window.__bsForce;
      floatT = f0; sfx = s0; NET.room = room0; NET.others.clear(); RSHOW.others.clear(); P.cls = 'novice'; P.skills = {}; S = computeStats();
      return { oldShown, skillShown, nameShown, showOn, burst, strikes, win, sent, real, kinds, replayed, offQuiet, simple, critGold, setRow, afterStall, leap, castSound, hitSounds, palms };
    });
    t.ok(!r.oldShown, 'a skill or refine from before you met is not replayed');
    t.ok(r.skillShown > 0 && !r.nameShown, `a new skill use shows an effect, without its name (${r.skillShown} fx, name ${r.nameShown})`);
    t.ok(r.showOn && r.burst && r.strikes === 3 && r.win, `another hero's refine plays nearby: three strikes, the chime and +5! (show ${r.showOn}, strikes ${r.strikes}, chime ${r.win}, burst ${r.burst})`);
    t.ok(r.sent, 'my own skill use goes out with my presence (sc)');
    t.ok(r.real && r.replayed, `it carries the real effect and a watcher replays it (${r.kinds.join(',')})`);
    t.ok(r.offQuiet && r.simple, `Off shows nothing, Simple shows the plain stand-in (off ${r.offQuiet}, simple ${r.simple})`);
    t.ok(r.afterStall, 'after a stall (lower quality, screen lost and restored, app hidden and back) the real effects still play');
    t.ok(r.leap, 'a leaping skill sends its landing effect');
    t.ok(r.castSound, "another hero's skill plays its cast sound and its notes");
    t.ok(r.hitSounds.includes('crit') && r.hitSounds.includes('zap') && r.hitSounds.includes('hitBlunt'), `their hits sound like hits: crit, magic, weapon (${r.hitSounds.join(',')})`);
    t.ok(r.palms, 'Hundred Palms sends its cast sound (its many hits do not push it out)');
    t.ok(r.critGold, "another hero's crit number looks different from a normal hit");
    t.ok(r.setRow, "Settings has the Other players' effects row");
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
