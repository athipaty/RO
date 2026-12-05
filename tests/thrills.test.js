// (v2.3.80, user request) perfect dodge, finishing blows, party combos
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Thrill', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(1300);
      const out = {};
      const ms = mobs.filter(m => !m.dead && !m.d.boss);
      for (const m of ms) { m.d = { ...m.d, atk: 2, hit: 999, aggro: false, spd: 0, hp: 1e7, flee: 0, def: 0, range: 0 }; m.hp = 1e7; m.x = P.x + 3000; m.y = P.y + 3000; }
      let sx = 0, sy = 0, bd = 1e9; const cx = Z.w * TILE / 2, cy = Z.h * TILE / 2;
      for (let y = 96; y < Z.h * TILE - 96; y += 16) for (let x = 160; x < Z.w * TILE - 160; x += 16) { const d = Math.hypot(x - cx, y - cy); if (d < bd && clearLine(x - 120, y, x + 120, y) && canStand(x, y, PR)) { bd = d; sx = x; sy = y; } }
      const m = ms[0]; const put = () => { P.x = sx; P.y = sy; m.x = m.sx = sx + 30; m.y = m.sy = sy; m.state = 'chase'; m.hp = 1e7; m.dead = false; m.dying = 0; MV.jump = null; DG.cd = 0; DG.t0 = -9; };
      // the warning shows when a monster is about to hit you
      put(); m.atkT = .15; out.windup = mobWindup(m); m.atkT = 1.2; out.calm = mobWindup(m);
      // dodge right before the hit: no damage, PERFECT, slow motion and a counter
      put(); m.atkT = 9; P.hp = S.maxhp; const hp0 = P.hp; out.rolled = dodge(); mobAttack(m); out.perfectHp = P.hp === hp0; out.perfectBuff = !!(P.buffs.perfect && P.buffs.perfect.until > now);
      out.perfectText = texts.some(x => /PERFECT/.test(x.txt)); await sleep(400); out.counter = m.hp < 1e7;
      // no dodge: the hit lands
      put(); m.atkT = 9; P.hp = S.maxhp; DG.t0 = -9; for (let i = 0; i < 6 && P.hp === S.maxhp; i++) mobAttack(m); out.hitLands = P.hp < S.maxhp;
      // swipe the Attack button: a roll, and no attack
      put(); m.atkT = 9; P.target = null; await sleep(1200); DG.cd = 0; const b = document.getElementById('atkBtn'), br = b.getBoundingClientRect(), bx = br.left + br.width / 2, by = br.top + br.height / 2;
      b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7, clientX: bx, clientY: by }));
      document.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 7, clientX: bx - 60, clientY: by }));
      out.swipeRoll = !!MV.jump; b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7, clientX: bx - 60, clientY: by })); b.click(); out.swipeNoAttack = !P.target;
      await sleep(400);
      // Space rolls too
      DG.cd = 0; MV.jump = null; window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true })); out.spaceRoll = !!MV.jump; await sleep(400);
      // finishing blows: each family's own
      out.fin = {};
      for (const [cls, st] of [['warden', 'slam'], ['shade', 'slice'], ['arcanist', 'unmake'], ['ranger', 'pin'], ['cleric', 'ascend'], ['forgehand', 'homerun']]) {
        P.cls = cls; S = computeStats(); put(); fx.length = 0; FB.live = 0; killFx(m); const f = fx.find(x => x.k === 'fb'); out.fin[cls] = f ? f.st : null; out.fin[cls + 'Hide'] = !!m.fbHide;
        await sleep(250); }
      // party combos: taking turns with a party member builds a chain
      const realIn = inParty; inParty = () => true; const o = { peer: 'mate1', id: 'mate1', n: 'Mate', rx: sx, ry: sy, x: sx, y: sy, z: zoneId };
      put(); m.pcN = 0; m.pcT = 0; m.pcBurst = 0; m.hp = 1e7;
      const step = async who => { if (who === 'mate') otherHitFx(o, m, 100); else { const h0 = m.hp; hurtMob(m, 1000, false, 'phys'); out.dmg.push(Math.round(h0 - m.hp)); } };
      out.dmg = [];
      for (const w of ['mate', 'me', 'mate', 'me', 'mate']) await step(w);
      out.chain = m.pcN; out.burstText = texts.some(x => /PARTY COMBO x4/.test(x.txt));
      await step('me'); out.chain6 = m.pcN; out.teamBurst = texts.some(x => /TEAM BURST/.test(x.txt));
      // alone, nothing changes
      inParty = realIn; m.pcN = 0; m.pcT = 0; const h1 = m.hp; hurtMob(m, 1000, false, 'phys'); out.solo = Math.round(h1 - m.hp);
      return out; });
    t.ok(r.windup > 0 && r.calm === 0, `a monster about to hit you flashes a warning (${r.windup && r.windup.toFixed(2)})`);
    t.ok(r.rolled && r.perfectHp && r.perfectBuff && r.perfectText, 'a dodge right before the hit is PERFECT: no damage, a Perfect Dodge buff');
    t.ok(r.counter, 'a perfect dodge strikes back');
    t.ok(r.hitLands, 'without a dodge the hit lands');
    t.ok(r.swipeRoll && r.swipeNoAttack, 'a swipe on the Attack button rolls and does not attack');
    t.ok(r.spaceRoll, 'Space rolls');
    t.ok(r.fin.warden === 'slam' && r.fin.shade === 'slice' && r.fin.arcanist === 'unmake' && r.fin.ranger === 'pin' && r.fin.cleric === 'ascend' && r.fin.forgehand === 'homerun' && r.fin.wardenHide,
      'each family has its own finishing blow ' + JSON.stringify(r.fin));
    t.ok(r.chain === 5 && r.burstText, `taking turns with a party member builds a combo chain (x${r.chain})`);
    t.ok(r.dmg[0] > 1000 && r.dmg[1] > r.dmg[0], `the chain adds damage (${r.dmg.join(', ')})`);
    t.ok(r.chain6 === 6 && r.teamBurst && r.dmg[2] > r.dmg[1] * 1.3, 'reaching 5 gives your next hit a TEAM BURST');
    t.ok(r.solo === 1000, `alone, a hit is unchanged (${r.solo})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
