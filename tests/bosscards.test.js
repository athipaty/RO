// (v2.3.86, user request) every boss card has its own special power
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Cards', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(1200);
      const out = {};
      const bosses = Object.keys(MOBS).filter(id => MOBS[id].boss && ITEMS[id + '_sig']);
      out.n = bosses.length;
      out.noPower = bosses.filter(id => !ITEMS[id + '_sig'].bc);
      out.powers = new Set(bosses.map(id => ITEMS[id + '_sig'].bc)).size;
      out.oldLeft = bosses.filter(id => ['lowhp', 'bossdmg', 'firstdmg'].some(k => ITEMS[id + '_sig'].b[k]));
      out.desc = itemDesc({ id: 'cinderwyrm_sig' });
      const rad = Object.keys(ITEMS).find(k => ITEMS[k].radiant && ITEMS[k].base === 'scarabqueen_sig'); out.rad = rad ? ITEMS[rad].bcK : 'none';
      out.th = BC.cinderwyrm[1] + ' ' + BC.cinderwyrm[3]; out.thAll = Object.values(BC).every(b => b.length === 4 && b.every(Boolean));
      // try the powers on a still monster
      const ms = mobs.filter(m => !m.dead && !m.d.boss);
      for (const m of ms) { m.d = { ...m.d, atk: 1, aggro: false, spd: 0, flee: 0, def: 0, hp: 1e6 }; m.hp = 1e6; m.x = m.sx = P.x + 3000; m.y = m.sy = P.y + 3000; m.state = 'idle'; }
      const m = ms[0], m2 = ms[1];
      const wear = o => { bcSum = () => o; S = computeStats(); P.dead = false; P.hp = S.maxhp; for (const k in BCS.t) BCS.t[k] = -99; BCS.n = {}; };
      const put = (f, dx) => { f.x = f.sx = P.x + dx; f.y = f.sy = P.y; f.dead = false; f.dying = 0; f.hp = 1e6; f.ail = null; f.hexT = 0; };
      // Hex: +20% from everyone
      wear({}); put(m, 40); m.hexT = now + 4; let h = m.hp; hurtMob(m, 1000, false, 'phys'); out.hex = Math.round(h - m.hp);
      // Grave Toll finishes a monster left under 15%
      wear({ barrowqueen: 1 }); put(m, 40); m.hp = 1e5 + 50; hurtMob(m, 100, false, 'phys'); out.toll = m.dead || m.dying || m.hp <= 0;
      // Carapace blocks a hit, the next one lands
      wear({ scarabqueen: 1 }); h = P.hp; hurtPlayer(5, 'x'); out.shell = P.hp === h; hurtPlayer(5, 'x'); out.shell2 = P.hp < h;
      // Last Oath keeps you alive once
      wear({ fallenpaladin: 1 }); P.hp = 50; hurtPlayer(1e6, 'x'); out.oath = !P.dead && P.hp >= 1; out.oathT = BCS.t.oath > now; out.oathDbg = [P.hp, P.dead, BCS.t.oath, BCS.t.oathcd, now, JSON.stringify(BCW), S.dmgred].join(',');
      // Sandstorm Swing: every 5th normal attack hits around the target
      wear({ dunetyrant: 1 }); put(m, 40); put(m2, 80); const n0 = m2.hp; for (let i = 0; i < 5; i++) { P.atkT = 0; basicAttack(m); } out.sand = m2.hp < n0;
      // Elder's Wisdom gives SP back
      wear({ gnarledelder: 1 }); S.maxsp = 1e4; P.sp = 1000; castNow('firstaid' in SKILLS ? 'firstaid' : Object.keys(SKILLS)[0], 1, 100, () => {}); out.sp = P.sp;
      // Tidal Mend: stronger healing
      wear({}); P.hp = 1; healP(100); const plain = P.hp - 1; wear({ reefmatriarch: 1 }); P.hp = 1; healP(100); out.mend = [plain, P.hp - 1];
      // Chain Lightning jumps to monsters nearby
      wear({ voltaris: 1 }); put(m, 40); put(m2, 90); const real = Math.random; Math.random = () => 0; const c0 = m2.hp; hurtMob(m, 100, false, 'phys'); Math.random = real; out.chain = m2.hp < c0;
      // Frostbite Aura slows monsters near you
      wear({ frostmatron: 1 }); put(m, 40); m.slowUntil = 0; await sleep(400); out.aura = m.slowUntil > now;
      // Soul Harvest: kills hold souls that add damage
      wear({ hollowking: 1 }); for (let i = 0; i < 5; i++) { put(m2, 2000); m2.myDmg = 1; killMob(m2); } out.souls = BCS.n.soul;
      put(m, 40); h = m.hp; hurtMob(m, 1000, false, 'phys'); out.soulDmg = Math.round(h - m.hp);
      return out; });
    t.ok(r.n >= 39 && !r.noPower.length, `every boss card has a power (${r.n} cards) ${r.noPower}`);
    t.ok(r.powers === r.n, `no two boss cards share a power (${r.powers} of ${r.n})`);
    t.ok(!r.oldLeft.length, 'the old shared abilities are gone ' + r.oldLeft);
    t.ok(/★ Dragonfire/.test(r.desc) && /ไฟมังกร/.test(r.th) && r.thAll, 'the card says its power, in English and Thai: ' + r.desc);
    t.ok(r.rad === 1.5, 'a Radiant twin\'s power is 1.5x ' + r.rad);
    t.ok(r.hex === 1200, `a hexed monster takes 20% more (${r.hex})`);
    t.ok(r.toll, 'Grave Toll finishes a monster left under 15%');
    t.ok(r.shell && r.shell2, 'Carapace blocks one hit');
    t.ok(r.oath && r.oathT, 'Last Oath saves you from a killing blow ' + r.oathDbg);
    t.ok(r.sand, 'every 5th normal attack sends a sand wave');
    t.ok(r.sp === 915, `Elder's Wisdom gives 15% of the SP back (${r.sp})`);
    t.ok(r.mend[1] > r.mend[0] * 1.15, `Tidal Mend heals more (${r.mend})`);
    t.ok(r.chain, 'Chain Lightning jumps to another monster');
    t.ok(r.aura, 'Frostbite Aura slows a monster next to you');
    t.ok(r.souls === 5 && r.soulDmg === 1100, `Soul Harvest: 5 souls, +10% damage (${r.souls}, ${r.soulDmg})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
