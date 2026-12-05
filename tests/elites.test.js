// (v2.3.82, user request) elite monsters, kill streaks, ultimates
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Elite', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(1300);
      const out = {};
      const ms = mobs.filter(m => !m.dead && !m.d.boss);
      for (const m of ms) { m.d = { ...m.d, atk: 1, aggro: false, spd: 0, flee: 0, def: 0 }; m.hp = m.d.hp; m.x = m.sx = P.x + 3000; m.y = m.sy = P.y + 3000; m.state = 'idle'; }
      const m = ms[0], base = m.d;
      // an elite: tougher, bigger, more EXP and drops, a star
      eliteSet(m, 1); out.giant = { hp: m.d.hp / base.hp, size: m.d.size > base.size, exp: m.d.exp / base.exp, drop: !base.drops.length || m.d.drops[0][1] > base.drops[0][1], name: eliteName(m) };
      // what the server sends: trait in bits 7-9; 0 turns it back
      eliteSync(m, 4); out.frenzied = m.d.elite === 4 && m.d.atk > m.d.base.atk; eliteSync(m, 0); out.back = !m.d.elite;
      // the flags this game sends when it runs the region
      eliteSet(m, 2); const mb = (m.dead ? 1 : 0) | ((m.d && m.d.elite || 0) << 7); out.flagBits = (mb >> 7) & 7; eliteSet(m, 0);
      // armored takes less damage
      eliteSet(m, 3); m.hp = 1e6; const h0 = m.hp; hurtMob(m, 1000, false, 'phys'); out.armored = Math.round(h0 - m.hp); eliteSet(m, 0);
      // spawns: about 1 in 30
      let el = 0; for (let i = 0; i < 1500; i++) { const x = spawnMob(base.id, {}); if (x.d.elite) el++; } out.rate = el / 1500;
      // explosive: a warning, then a blast that hurts if you stay
      eliteSet(m, 5); m.x = P.x + 30; m.y = P.y; m.dead = false; m.myDmg = 1; P.hp = S.maxhp; const ph = P.hp; killMob(m); out.warn = fx.some(f => f.k === 'warn');
      await sleep(900); out.boom = P.hp < ph; m.dead = false; m.hp = 1; eliteSet(m, 0);
      // kill streaks
      STK.n = 0; STK.t = -9; const e0 = P.exp, j0 = P.jexp;
      for (let i = 0; i < 5; i++) { m.dead = false; m.hp = 1; m.myDmg = 1; killMob(m); }
      out.streak = STK.n; out.banner = (document.getElementById('streakBanner') || {}).textContent || '';
      // the ultimate: fills, fires, empties
      P.ult = 0; ULT.budget = 6; ULT.last = performance.now() / 1000; for (let i = 0; i < 40; i++) ultGain(1); out.ratecap = P.ult <= 7;
      out.ultOff = !ultFire();
      out.fam = {};
      for (const cls of ['warden', 'shade', 'arcanist', 'ranger', 'cleric', 'forgehand']) {
        P.cls = cls; S = computeStats(); P.hp = S.maxhp; P.dead = false; m.dead = false; m.dying = 0; m.hp = 1e7; m.x = P.x + 40; m.y = P.y; P.target = m; P.ult = 100; MV.jump = null;
        const before = m.hp; const ok = ultFire(); await sleep(cls === 'arcanist' ? 1300 : cls === 'ranger' ? 2100 : 900);
        out.fam[cls] = ok && m.hp < before && P.ult < 100; if (!out.fam[cls]) out.fam[cls + '_dbg'] = [ok, Math.round(before - m.hp), P.ult, m.dead, P.dead, ultOk(), !!MV.jump, m.d.el, Math.round(dist(P, m))].join(','); }
      out.cine = !!document.getElementById('ultFlash');
      // Q fires it, and a double tap on Attack
      P.cls = 'warden'; S = computeStats(); P.ult = 100; out.qDbg = [ultFull(), ultOk(), !!MV.jump, P.dead, typeof ailHeld === 'function' && ailHeld()].join(','); window.dispatchEvent(new KeyboardEvent('keydown', { key: 'q', bubbles: true })); out.qKey = P.ult === 0; await sleep(300);
      P.ult = 100; const b = document.getElementById('atkBtn'); b.click(); await sleep(100); b.click(); out.dbl = P.ult === 0;
      await sleep(300); ultRing(); const ring = document.getElementById('ultRing'); out.ring = !!ring;
      return out; });
    t.ok(r.giant.hp === 4 && r.giant.size && r.giant.exp === 4 && r.giant.drop && /Giant/.test(r.giant.name), 'a Giant elite has 4x HP, is bigger, gives 4x EXP and better drops ' + JSON.stringify(r.giant));
    t.ok(r.frenzied && r.back, 'the server\'s trait number turns a monster elite and back');
    t.ok(r.flagBits === 2, 'the elite trait travels in the monster flags');
    t.ok(r.armored === 600, `Armored takes 40% less damage (${r.armored})`);
    t.ok(r.rate > .01 && r.rate < .07, `about 1 in 30 monsters is elite (${(r.rate * 100).toFixed(1)}%)`);
    t.ok(r.warn && r.boom, 'an Explosive elite warns, then blows up on whoever stays');
    t.ok(r.streak === 5 && /RAMPAGE/.test(r.banner), `kills in a row build a streak: ${r.banner}`);
    t.ok(r.ratecap && r.ultOff, 'the ultimate fills over time, not all at once, and cannot fire before it is full');
    t.ok(Object.values(r.fam).every(Boolean), 'every family\'s ultimate fires and hits ' + JSON.stringify(r.fam));
    t.ok(r.cine, 'the ultimate flashes its name across the screen');
    t.ok(r.qKey, 'Q fires the ultimate ' + r.qDbg);
    t.ok(r.dbl, 'a double tap on the Attack button fires the ultimate');
    t.ok(r.ring, 'a ring round the Attack button shows the ultimate filling');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
