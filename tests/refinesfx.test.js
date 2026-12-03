// v1.51.2: refining has its own sounds: anvil strikes and a chime on success, a crack and a shatter on failure.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const A = await player('Smithy', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(2000);
    const r = await A.ev(() => {
      const heard = [], real = sfx, rnd = Math.random; sfx = n => { heard.push(n); };
      const setup = lv => { P.eq.weapon = { id: 'sword', uid: 7001 + lv, s: [], r: lv }; giveItem(refineMat('sword'), 5); P.gold = 1e7; refineArm = null; };
      setup(0); Math.random = () => 0; doRefine('eq:weapon'); const ok = heard.slice(); heard.length = 0;
      // a risky refine asks twice, then fails
      let lv = 0; while (refineOdds(lv + 1) >= 1) lv++; setup(lv); Math.random = () => .9999; doRefine('eq:weapon'); doRefine('eq:weapon'); const bad = heard.slice();
      Math.random = rnd; sfx = real;
      // the sounds themselves play without errors
      let err = null; try { if (typeof audioInit === 'function') audioInit(); sfx('refineOk'); sfx('refineFail'); } catch (e) { err = e.message; }
      return { ok, bad, err, gone: !P.eq.weapon };
    });
    t.ok(r.ok.includes('refineOk') && !r.ok.includes('levelup'), 'a successful refine plays its own success sound (' + r.ok.join(',') + ')');
    t.ok(r.bad.includes('refineFail') && !r.bad.includes('hurt') && r.gone, 'a failed refine plays its own failure sound (' + r.bad.join(',') + ')');
    // (v2.3.49) bad-luck reward: 5 failed risky refines in a row and the next one cannot fail
    const pr = await A.ev(() => { const rnd = Math.random; let lv = 0; while (refineOdds(lv + 1) >= 1) lv++;
      const setup = () => { P.eq.weapon = { id: 'sword', uid: 8100 + Math.floor(rnd() * 1e5), s: [], r: lv }; giveItem(refineMat('sword'), 3); P.gold = 1e7; refineArm = null; };
      P.refPity = 0; Math.random = () => .9999; const counts = [];
      for (let i = 0; i < 5; i++) { setup(); doRefine('eq:weapon'); doRefine('eq:weapon'); counts.push(P.refPity); }
      setup(); openPanel('smith'); const shows = /next refine cannot fail/.test(panel.textContent) && /100% \(bad-luck reward\)/.test(panel.textContent); closePanel();
      doRefine('eq:weapon'); const sure = P.eq.weapon && P.eq.weapon.r === lv + 1 && P.refPity === 0;
      Math.random = rnd; return { counts, shows, sure, saved: snapshot().p.refPity !== undefined }; });
    t.ok(pr.counts.join() === '1,2,3,4,5' && pr.shows && pr.sure && pr.saved, 'after 5 failed refines in a row the next cannot fail (shown as 100%), then the count resets; it is saved ' + JSON.stringify(pr));
    t.ok(!r.err, 'both sounds play without errors' + (r.err ? ': ' + r.err : ''));
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
