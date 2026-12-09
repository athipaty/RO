// v2.3.169: on a phone, tapping a chat tab (Chat, Party...) in the open chat sheet switches the tab and keeps the sheet open
// (the tabs sit inside the chat <form> there, and a plain <button> in a form is a Send button that closed it)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Tabby', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}; P.tut = 'done';
      document.body.classList.add('touchui'); openChat(); await sleep(100);
      out.inForm = !!document.querySelector('#chatbar #logTabs');
      let sent = 0; const f = document.getElementById('chatbar'), h = () => sent++; f.addEventListener('submit', h, true);
      for (const k of ['chat', 'party', 'all']) { document.querySelector(`#logTabs [data-tab="${k}"]`).click(); await sleep(50); }
      f.removeEventListener('submit', h, true);
      out.open = !document.getElementById('chatbar').hidden && document.body.classList.contains('chatopen');
      out.sent = sent; out.tab = SOC.tab; closeChat(); return out; });
    t.ok(r.inForm, 'the tab row sits in the open chat sheet');
    t.ok(r.open && r.sent === 0, `tapping tabs keeps the chat open and sends nothing (submits: ${r.sent})`);
    t.ok(r.tab === 'all', 'the tab switches each time');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
