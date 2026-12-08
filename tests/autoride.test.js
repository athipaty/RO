// v2.3.134: Auto-hunt fights on foot: no climbing on a mount while it is on, and turning it on puts a rider on foot.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Rider', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const k = Object.keys(MOUNTS)[0]; P.mounts = [k]; enterZone('meadow'); await w(300);
      P.auto = false; mountUp(k); const rodeOff = riding(); dismount();
      P.auto = true; mountUp(k); const rodeOn = riding(); const said = [...document.querySelectorAll('#log div')].slice(-3).some(d => /Turn it off to ride/.test(d.textContent));
      toggleRide(); const toggled = riding();
      P.auto = false; mountUp(k); const back = riding(); P.auto = true; await w(500); const after = riding(); P.auto = false;
      return { rodeOff, rodeOn, said, toggled, back, after }; });
    t.ok(r.rodeOff, 'with Auto-hunt off you can ride');
    t.ok(!r.rodeOn && !r.toggled && r.said, 'with Auto-hunt on you cannot climb on, and a note says why');
    t.ok(r.back && !r.after, 'turning Auto-hunt on while riding puts you on foot');
  } finally { await g.close(); }
};
