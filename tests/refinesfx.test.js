// v1.51.2: refining has its own sounds: anvil strikes and a chime on success, a crack and a shatter on failure (since v2.3.174 the piece only slips back a level).
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const A = await player('Smithy', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(2000);
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      const heard = [], real = sfx, rnd = Math.random; sfx = n => { heard.push(n); };
      const setup = lv => { P.eq.weapon = { id: 'sword', uid: 7001 + lv, s: [], r: lv }; giveItem(refineMat('sword'), 5); P.gold = 1e7; refineArm = null; };
      setup(0); Math.random = () => 0; doRefine('eq:weapon'); await sleep(3400); const ok = heard.slice(); heard.length = 0;
      // a risky refine asks twice, then fails
      let lv = 0; while (refineOdds(lv + 1) >= 1) lv++; setup(lv); Math.random = () => .9999; doRefine('eq:weapon'); doRefine('eq:weapon'); await sleep(3400); const bad = heard.slice();
      Math.random = rnd; sfx = real;
      // the sounds themselves play without errors
      let err = null; try { if (typeof audioInit === 'function') audioInit(); for (const n of ['rsRumble', 'rsStrike1', 'rsStrike2', 'rsStrike3', 'rsWin', 'rsLose', 'refineOk', 'refineFail']) sfx(n); } catch (e) { err = e.message; }
      return { ok, bad, err, gone: !!P.eq.weapon && P.eq.weapon.r === lv - 1 }; // (v2.3.174) a failure slips back a level instead of shattering
    });
    t.ok(r.ok.includes('rsWin') && r.ok.includes('rsStrike3') && r.ok.includes('rsRumble') && !r.ok.includes('levelup'), 'a successful refine plays its own success sound (' + r.ok.join(',') + ')');
    t.ok(r.bad.includes('rsLose') && !r.bad.includes('hurt') && r.gone, 'a failed refine plays its own failure sound (' + r.bad.join(',') + ')');
    t.ok(!r.err, 'both sounds play without errors' + (r.err ? ': ' + r.err : ''));
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
