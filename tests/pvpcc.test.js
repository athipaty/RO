// v2.1.2 player fights: skills with follow-up hits land them all on a player, and freeze / stun / slow reach players
// with player-fight rules (half as long, at most 1.5 s, then 4 s of immunity; slow at most 2.5 s), only from the
// opponent you are really fighting, close by.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Ccer', newRoom(), { server: 'http://127.0.0.1:9', zone: 'meadow' });
  try {
    await wait(1200);
    const r = await g.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; P.lv = 60; P.st.vit = 1; S = computeStats();
      const foe = { id: 'foe', n: 'Foe', z: zoneId, x: P.x + 50, y: P.y, rx: P.x + 50, ry: P.y, hp: 5000, mh: 5000, lv: 60, fl: 0, df: 0, dlSeen: 0 };
      const dO = dlOther; dlOther = id => id === 'foe' ? foe : dO(id);
      const sent = []; const ds = dlSend; dlSend = (to, k, x) => { sent.push([to, k, x]); };
      const ent = { pvp: true, x: foe.x, y: foe.y, hp: 100, dead: false, hitF: -9, idx: -1, state: 'idle', d: { id: 'duel', name: 'Foe', lv: 60, hp: 100, size: 12, flee: 0, def: 0, el: 'neutral', drops: [] } };
      DUEL = { id: 'foe', peer: 'p', name: 'Foe', fightAt: now - 5, until: now + 999, ent, farT: 0 }; for (const m of mobs) { m.dead = true; m.respawnAt = now + 1e6; }
      // follow-up hits: Twin Fang stabs twice
      P.cls = 'shade'; P.skills = { twinfang: 5 }; P.st.dex = 99; S = computeStats(); /* a duel foe has real FLEE (60 here): with low DEX a stab misses about 1 time in 5, so the count was flaky */ P.sp = S.maxsp; P.cd = {}; P.atkT = 1e9; P.target = ent; useSkill('twinfang'); await sleep(600);
      const stabs = sent.filter(s => s[1] === 'hit').length;
      // sending control effects
      sent.length = 0; ailMob(ent, 'stun', 3); slowMob(ent, 2); ailMob(ent, 'stun', 3);
      const out = sent.filter(s => s[1] === 'cc').map(s => s[2].a + ':' + s[2].t);
      // receiving
      const got = {}; P.ail = {}; PVPCC.immune = 0;
      duelRecv(foe, [{ i: 1, to: NET.myId, k: 'cc', a: 'stun', t: 3 }], false); got.stun = Math.round(((P.ail.stun || 0) - now) * 10) / 10; got.held = ailHeld();
      duelRecv(foe, [{ i: 2, to: NET.myId, k: 'cc', a: 'freeze', t: 3 }], false); got.immune = !(P.ail.freeze > now);
      duelRecv(foe, [{ i: 3, to: NET.myId, k: 'cc', a: 'slow', t: 2 }], false); got.slow = P.slowUntil > now && P.slowK === .6;
      // not from someone else, and not from far away
      P.ail = {}; PVPCC.immune = 0; const other = { id: 'x', n: 'X', x: P.x + 40, y: P.y, rx: P.x + 40, ry: P.y };
      duelRecv(other, [{ i: 1, to: NET.myId, k: 'cc', a: 'stun', t: 3 }], false); got.stranger = !(P.ail.stun > now);
      foe.rx = P.x + 900; duelRecv(foe, [{ i: 4, to: NET.myId, k: 'cc', a: 'stun', t: 3 }], false); got.far = !(P.ail.stun > now);
      DUEL = null; dlSend = ds; dlOther = dO; P.ail = {}; return { stabs, out, got };
    });
    t.ok(r.stabs === 2, 'Twin Fang lands both stabs on a player, not just the first (' + r.stabs + ')');
    t.ok(r.out.join() === 'stun:3,slow:2', 'stun and slow on a player are sent to them, once per moment ' + JSON.stringify(r.out));
    t.ok(r.got.stun > 0 && r.got.stun <= 1.5 && r.got.held, 'a stun from my opponent holds me, half as long and at most 1.5 s ' + JSON.stringify(r.got));
    t.ok(r.got.immune && r.got.slow, 'right after, I am immune to stun and freeze; a slow still lands (60% speed)');
    t.ok(r.got.stranger && r.got.far, 'effects from someone I am not fighting, or from far away, are ignored');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
