// v2.3.162: guest players are reminded to log in (their heroes live on this device only): a line on the start screen,
// and now and then a card in the game whose "Log in now" goes to the start screen with the log-in form open
const { player, openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Guesty', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}, vis = () => { const c = document.getElementById('guestNudge'); return !!c && !c.hidden; };
      P.tut = 'done'; document.body.classList.remove('newbie'); closePanel(); localStorage.removeItem(GNUDGE.key);
      P.lv = 3; GNUDGE.t0 = Date.now() - 9 * 60e3; gnuTick(); out.low = vis();
      P.lv = 12; gnuTick(); out.shown = vis(); out.text = document.getElementById('guestNudge').textContent;
      document.querySelector('#guestNudge [data-gn="later"]').click(); out.later = !vis();
      gnuTick(); out.cool = !vis();                                     // 40 minutes before the next one
      localStorage.setItem(GNUDGE.key, String(Date.now() - 20 * 60e3)); GNUDGE.lv = 19; P.lv = 20; gnuTick(); out.mile = vis(); gnuHide();
      localStorage.removeItem(GNUDGE.key); ACC.token = 'x'; gnuTick(); out.acct = !vis(); ACC.token = null;
      let sw = 0; const _s = switchCharacter; switchCharacter = () => { sw++; }; gnuShow();
      document.querySelector('#guestNudge [data-gn="login"]').click(); switchCharacter = _s;
      out.login = sw === 1 && sessionStorage.getItem('embervale.openLogin') === '1' && !vis();
      return out; });
    t.ok(!r.low, 'no reminder below level 5');
    t.ok(r.shown && /this device only/.test(r.text) && /Log in now/.test(r.text), 'a guest at level 12 after 8 minutes sees the reminder');
    t.ok(r.later && r.cool, '"Later" closes it, and it waits 40 minutes before showing again');
    t.ok(r.mile, 'reaching level 20 reminds again (15 minutes after the last one)');
    t.ok(r.acct, 'a logged-in player never sees it');
    t.ok(r.login, '"Log in now" saves and goes back to the start screen');
    // the start screen opens the log-in form and shows the guest line
    await A.page.reload(); await new Promise(r => setTimeout(r, 2000));
    const s = await A.ev(() => ({ form: !document.getElementById('acIn').hidden, warn: (document.getElementById('gnWarn') || {}).textContent || '', flag: sessionStorage.getItem('embervale.openLogin') }));
    t.ok(s.form && !s.flag, 'back on the start screen the log-in form is open');
    t.ok(/this device only/.test(s.warn), 'the start screen tells a guest their heroes are saved on this device only');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
