// v2.3.60 (user request): no stat limits in player fights; strong builds are answered by counters instead
// (Pierce, Wound, Silence, True Strike, Steady cast, Reflect), from sigils and one passive of each first job.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Counter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => {
      const out = {}, keep = P.buffs, rnd0 = Math.random, set = b => { P.buffs = { t: { name: 't', until: now + 99, b } }; S = computeStats(); };
      // damage cut counts in full in PvP, Pierce ignores part of it
      set({ maxhp: 1e6 }); P.hp = S.maxhp; const plain = pvpTaken(3000, { lv: 99 });
      set({ maxhp: 1e6, dmgred: 70 }); P.hp = S.maxhp; const red = S.dmgred, walled = pvpTaken(3000, { lv: 99 }), pierced = pvpTaken(3000, { lv: 99, cPierce: 50 });
      out.cut = { plain, walled, pierced, red };
      // FLEE counts in full
      out.flee = pvpFlee({ lv: 10, fl: 300 });
      // Wound: healing cut while in a player fight
      set({ maxhp: 1e6 }); const was = DUEL; DUEL = { id: 'x', ent: null };
      try { pvpTaken(100, { lv: 99, cWound: 50 }); P.hp = 1000; healP(1000); out.woundHeal = P.hp - 1000; PVPW.until = 0; P.hp = 1000; healP(1000); out.freeHeal = P.hp - 1000; }
      finally { DUEL = was; }
      // Silence: lands, then 5 s immunity
      Math.random = () => 0; P.ail = {}; PVPSIL.immune = 0; pvpTaken(100, { lv: 99, cSil: 30 }); out.silenced = P.ail.silence > now;
      P.ail = {}; pvpTaken(100, { lv: 99, cSil: 30 }); out.immune = !(P.ail.silence > now); P.ail = {}; PVPSIL.immune = 0;
      // Steady cast: a plain hit does not interrupt
      set({ steady: 1000 }); out.steady = S.steady; P.casting = { id: 'emberbolt', l: 1, cost: 0, fn: () => {}, t0: now, dur: 5 }; interruptCast(); out.kept = !!P.casting;
      set({}); interruptCast(); out.cut2 = !P.casting; Math.random = rnd0;
      // passives and sigils give counters; the Status window lists them; presence carries them
      const sk0 = P.skills; P.skills = { ...sk0, manaflow: 5, faith: 5, huntersluck: 5, stoneblood: 5 }; set({ pierce: 10 });
      out.passive = { steady: S.steady, silence: S.silence, wound: S.wound, thorns: SFX.thorns };
      openPanel('status'); out.rows = ['Pierce', 'Wound', 'Silence chance', 'Steady cast', 'Reflect melee damage'].filter(n => !document.getElementById('panel').textContent.includes(n)); closePanel();
      out.pres = pvpCounterOut(); out.desc = SKILLS.manaflow.desc(5);
      P.skills = sk0;
      out.sig = ['ridgeram', 'thornling', 'cropweevil', 'miragewisp', 'gloomcap'].map(id => ITEMS[id + '_sig'].desc);
      // thorns and other sigil abilities grow past their old top
      SFX = {}; const eqw = P.eq.armor; out.thTop = soft1(60, 20, 50);
      P.buffs = keep; S = computeStats(); P.hp = S.maxhp; return out;
    });
    const c = r.cut;
    t.ok(c.walled < c.plain * .35 && c.walled > c.plain * .25, `damage cut ${c.red}% counts in full in PvP (${c.plain} → ${c.walled})`);
    t.ok(c.pierced > c.walled * 1.8, `Pierce 50% ignores half of it (${c.walled} → ${c.pierced})`);
    t.ok(r.flee === 300, `FLEE counts in full in PvP (${r.flee})`);
    t.ok(r.woundHeal > 0 && r.woundHeal < r.freeHeal * .6, `Wound cuts healing in a player fight (${r.woundHeal} vs ${r.freeHeal})`);
    t.ok(r.silenced && r.immune, 'Silence lands, then 5 s of immunity');
    t.ok(r.steady > 40 && r.steady < 90 && r.kept && r.cut2, `Steady cast ${r.steady}%: a hit does not interrupt; without it, it does`);
    t.ok(r.passive.steady === 15 && r.passive.silence === 4 && r.passive.wound === 10 && r.passive.thorns > 0, 'job passives give counters ' + JSON.stringify(r.passive));
    t.ok(r.rows.length === 0, 'the Status window lists the counters' + (r.rows.length ? ' (missing ' + r.rows + ')' : ''));
    t.ok(r.pres.xpc > 0 && r.pres.xwn > 0 && r.pres.xsl > 0 && r.pres.xth > 0, 'other players learn my counters ' + JSON.stringify(r.pres));
    t.ok(/15% chance not to interrupt your spell/.test(r.desc), "Mana Flow says getting hit may not interrupt a spell: " + r.desc);
    t.ok(/Pierce/.test(r.sig[0]) && /Wound/.test(r.sig[1]) && /True Strike/.test(r.sig[2]) && /Silence/.test(r.sig[3]) && /Steady/.test(r.sig[4]), 'sigils carry the counters: ' + r.sig.join(' | '));
    t.ok(r.thTop > 20 && r.thTop < 50, `sigil abilities grow past their old top (thorns 60 → ${r.thTop}%)`);
  } finally { await g.close(); }
};
