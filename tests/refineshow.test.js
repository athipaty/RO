// v2.3.176: refining closes the smith's window, plays the strike over the hero, reveals the result, then opens the window again
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Showy', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}; P.tut = 'done'; P.gold = 1e7;
      const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40;
      P.eq.weapon = { id: 'sword', uid: 7301, s: [], r: 0 }; giveItem(refineMat('sword'), 5);
      openPanel('smith'); await sleep(50);
      const real = Math.random; Math.random = () => 0; doRefine('eq:weapon'); Math.random = real;
      out.closed = panelKind === null; out.saved = P.eq.weapon.r; out.busy = rsBusy();
      const g0 = P.gold; doRefine('eq:weapon'); out.blocked = P.gold === g0 && P.eq.weapon.r === 1;
      const logHas = () => [...document.querySelectorAll('#log div')].some(d => /Success! It is now/.test(d.textContent));
      await sleep(800); out.early = logHas();
      await sleep(1400); out.revealed = logHas();
      await sleep(1600); out.reopened = panelKind === 'smith'; out.free = !rsBusy();
      return out; });
    t.ok(r.closed, 'the smith window closes for the show');
    t.ok(r.saved === 1 && r.busy, 'the result is decided and saved straight away');
    t.ok(r.blocked, 'a second refine waits until the show ends');
    t.ok(!r.early && r.revealed, 'the result is revealed after the strikes, not before');
    t.ok(r.reopened && r.free, 'the smith window opens again afterwards');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
