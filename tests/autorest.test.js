// v2.3.205: auto-hunt sits down between fights when HP or SP is low, and gets up when rested or when a monster comes
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Rester', newRoom(), { server: 'http://127.0.0.1:9', zone: 'meadow' });
  try {
    await wait(800);
    const r = await g.ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), out = {};
      for (const m of mobs) { m.dead = true; } // a quiet field
      S = computeStats(); P.auto = true; P.target = null; P.path = []; P.hp = Math.round(S.maxhp * .45); P.sp = S.maxsp; autoHunt();
      out.sat = P.sitting === true && AREST.on;
      P.hp = Math.round(S.maxhp * .8); autoHunt(); out.still = P.sitting && AREST.on;
      P.hp = Math.round(S.maxhp * .95); autoHunt(); out.up = !AREST.on && !P.sitting;
      P.hp = S.maxhp; P.sp = Math.round(S.maxsp * .1); autoHunt(); out.sp = AREST.on && P.sitting;
      // a monster coming: stand up and fight
      const m = mobs[0]; m.dead = false; m.dying = false; m.hp = m.d.hp; m.x = P.x + 120; m.y = P.y; m.state = 'chase'; autoHunt(); out.threat = !AREST.on && !P.sitting;
      // with a monster already chasing, it does not sit down at all
      P.hp = Math.round(S.maxhp * .3); P.sp = S.maxsp; P.target = null; autoHunt(); out.noSit = !AREST.on;
      // the Grand Tonic heals more
      out.grand = ITEMS.grandtonic.heal === 1300;
      P.auto = false; return out; });
    t.ok(r.sat && r.still && r.up, 'low HP with nothing around: the hero sits, stays down until 90% HP, then gets up');
    t.ok(r.sp, 'low SP makes the hero rest too');
    t.ok(r.threat && r.noSit, 'a monster coming makes the hero stand (and no rest starts while one is coming)');
    t.ok(r.grand, 'the Grand Tonic restores 1300 HP');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
