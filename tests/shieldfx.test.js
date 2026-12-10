// v2.3.214: Shield Charge has its own effect: a glowing ward rides in front during the charge, and the impact slams it
// into the foe with forward shock rings and sparks (js/shieldfx.js)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Charger', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); achCheck = () => {};
      P.cls = 'bulwark'; P.lv = 60; P.skills.unbreakable = 3; P.skills.shieldcharge = 10; S = computeStats(); P.sp = S.maxsp; P.hp = S.maxhp;
      P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = []; for (const m of mobs) { m.x = -9999; m.y = -9999; } const m = mobs.find(x => !x.dead); m.x = P.x + 150; m.y = P.y; m.d = { ...m.d, spd: 0, aggro: false }; m.hp = m.d.hp * 50; P.target = m;
      let drawn = 0; const d = scDrawCharge; scDrawCharge = function () { if (scOn()) drawn++; return d.apply(this, arguments); };
      P.cd = {}; useSkill('shieldcharge'); const charging = scOn();
      await w(900); scDrawCharge = d;
      for (let i = 0; i < 40 && MV.jump; i++) await w(50);
      // a foe right beside you is hit at once: the impact
      m.x = P.x + 30; m.y = P.y; const t1 = now; P.cd = {}; P.sp = S.maxsp; useSkill('shieldcharge'); await w(100); const kinds = fx.filter(f => f.t0 >= t1).map(f => f.k);
      // an aimed charge (a drag) counts too
      LSHOTS.push({ id: 'shieldcharge', l: 1, x: P.x, y: P.y, ux: 1, uy: 0, left: 0, hit: new Set(), dash: true }); const aimed = SCFX.t === now; LSHOTS.length = 0;
      return { charging, drawn, kinds, aimed, trail: SCFX.trail.length }; });
    t.ok(r.charging && r.drawn >= 3, `while charging, the ward is drawn in front of the hero (${r.drawn} frames)`);
    t.ok(['scSlam', 'scWave', 'scSparks'].every(k => r.kinds.includes(k)), 'the impact slams the ward in with shock rings and sparks ' + JSON.stringify(r.kinds));
    t.ok(!r.kinds.includes('streak'), 'the old plain streak is gone');
    t.ok(r.aimed, 'an aimed (dragged) charge shows the ward too');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
