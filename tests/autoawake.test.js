// v2.3.178: after 30 minutes of auto-hunt with no input, "Still there?"; no answer in 2 minutes stops auto-hunt
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Awake', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}, card = () => document.getElementById('awkCard');
      P.tut = 'done'; P.auto = true; await sleep(200);
      out.quiet = !card() || card().hidden;
      AHQ.last = Date.now() - 31 * 60e3; await sleep(300);
      out.asked = !!card() && !card().hidden && /Still there/.test(card().textContent) && /stops in 2:00|stops in 1:59/.test(card().textContent);
      card().querySelector('.awkB').click(); await sleep(200);
      out.answered = card().hidden && P.auto;
      AHQ.last = Date.now() - 31 * 60e3; await sleep(300); AHQ.ask = Date.now() - 121e3; await sleep(300);
      out.stopped = !P.auto && card().hidden && !document.getElementById('autoBtn').classList.contains('on')
        && [...document.querySelectorAll('#log div')].some(d => /nobody answered/.test(d.textContent));
      // turning auto-hunt on again starts a fresh 30 minutes
      P.auto = true; await sleep(300); out.fresh = card().hidden && Date.now() - AHQ.last < 5000;
      P.auto = false; return out; });
    t.ok(r.quiet, 'no question while you have just started');
    t.ok(r.asked, 'after 30 quiet minutes, "Still there?" with a 2-minute countdown');
    t.ok(r.answered, 'answering keeps auto-hunt going');
    t.ok(r.stopped, 'no answer in 2 minutes stops auto-hunt and says why');
    t.ok(r.fresh, 'starting auto-hunt again starts a fresh 30 minutes');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
