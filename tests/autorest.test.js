// v2.3.253: auto-hunt no longer sits down by itself (it did from v2.3.205)
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Rester', newRoom(), { server: 'http://127.0.0.1:9', zone: 'meadow' });
  try {
    await wait(800);
    const r = await g.ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), out = {};
      for (const m of mobs) { m.dead = true; } // a quiet field
      S = computeStats(); P.auto = true; P.target = null; P.path = []; P.sitting = false;
      // v2.3.253: auto-hunt never sits down by itself, solo, in a party or following
      P.hp = Math.round(S.maxhp * .3); autoHunt(); out.soloLowHp = !AREST.on && !P.sitting;
      P.hp = S.maxhp; P.sp = Math.round(S.maxsp * .1); P.target = null; P.path = []; autoHunt(); out.soloLowSp = !AREST.on && !P.sitting;
      const _pm = partyMatesHere; partyMatesHere = () => [{ n: 'Mate' }]; P.hp = Math.round(S.maxhp * .3); P.target = null; P.path = []; autoHunt(); out.party = !AREST.on && !P.sitting; partyMatesHere = _pm;
      // a rest left going from before stands up
      AREST.on = true; P.sitting = true; autoHunt(); out.standsUp = !AREST.on && !P.sitting;
      // the Grand Tonic heals more
      out.grand = ITEMS.grandtonic.heal === 1300;
      P.auto = false; return out; });
    t.ok(r.soloLowHp && r.soloLowSp, 'alone with low HP or SP, auto-hunt does not sit down ' + JSON.stringify([r.soloLowHp, r.soloLowSp]));
    t.ok(r.party, 'with a party member here, auto-hunt does not sit down');
    t.ok(r.standsUp, 'a rest still going from before stands up');
    t.ok(r.grand, 'the Grand Tonic restores 1300 HP');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
