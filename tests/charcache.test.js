// v2.3.172: the account's hero list is kept on the device, so the front screen shows your heroes at once after going
// back to the title (before, it waited for the server); logging out forgets it
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const sum = { name: 'Kept', lv: 42, jl: 10, cls: 'swordsman', look: null, reborn: false, zone: 'town' };
      localStorage.setItem('embervale.charCache', JSON.stringify({ u: 'tester1', max: 6, sum: [sum, null, null, null, null, null] }));
      ACC.token = 'x'; ACC.username = 'tester1'; ACC.loaded = false;
      const p = loadCloud(); // the server here does not answer
      out.atOnce = CS.sum[0] && CS.sum[0].name === 'Kept' && /Continue as Kept/.test(document.getElementById('contBtn').textContent) && !document.getElementById('contBtn').hidden;
      await p.catch(() => {}); out.kept = CS.sum[0] && CS.sum[0].name === 'Kept';
      // someone else's list is not shown
      ACC.username = 'other'; CS.sum = Array(6).fill(null); loadCloud().catch(() => {}); out.other = !CS.sum[0];
      setAccount(null); out.cleared = localStorage.getItem('embervale.charCache') === null;
      return out; });
    t.ok(r.atOnce, 'the kept hero list shows at once, before the server answers');
    t.ok(r.kept, 'and stays if the server cannot be reached');
    t.ok(r.other, 'another account does not see it');
    t.ok(r.cleared, 'logging out forgets it');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
