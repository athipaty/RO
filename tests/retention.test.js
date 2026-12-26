// v2.1.0 keeping players coming back: welcome-back gift after 3+ days away, Friends window, the grand weekly prize.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Return', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    // ---- welcome back
    const wb = await g.ev(async () => { const s = snapshot(); s.p.lastSeen = Date.now() - 5 * 864e5; s.p.wbGift = null; startWith(s);
      await new Promise(r => setTimeout(r, 1300)); const pill = document.getElementById('backPill'), shown = !!pill && !pill.hidden && (pill.getClientRects().length > 0 || document.body.classList.contains('newbie'));
      const gift = P.wbGift && P.wbGift.days, g0 = P.gold, b0 = P.blessUntil || 0; pill.click();
      const paid = P.gold > g0 && (P.blessUntil || 0) > Date.now() + 60 * 60000 && !P.wbGift;
      await new Promise(r => setTimeout(r, 1200)); const gone = pill.hidden;
      // a short break gives nothing
      const s2 = snapshot(); s2.p.lastSeen = Date.now() - 3600e3; startWith(s2); const none = !P.wbGift;
      return { shown, gift, paid, gone, none, seen: Date.now() - P.lastSeen < 5000 }; });
    t.ok(wb.shown && wb.gift === 5, 'after 5 days away a welcome-back pill waits at the top ' + JSON.stringify(wb));
    t.ok(wb.paid && wb.gone, 'tapping it pays gold and a long EXP blessing, then the pill goes away');
    t.ok(wb.none && wb.seen, 'an hour away gives no gift, and the last-played time is kept');
    // ---- friends window
    const fr = await g.ev(async () => { P.friends = []; const btn = !!document.getElementById('mFriends'); PLC.tab = 'mine'; openPanel('friends'); const empty = /No friends yet/.test(panel.textContent);
      panel.querySelector('#frName').value = 'Mira'; panel.querySelector('[data-act="fradd"]').click(); const added = P.friends.includes('Mira') && panel.querySelectorAll('.frrow').length === 1;
      FR.wait = true; frGot({ online: ['mira'] }); const on = !!panel.querySelector('.frdot.on') && !!panel.querySelector('[data-act="frwhisper"]');
      FR.wait = true; frGot({ online: [] }); const off = !!panel.querySelector('.frdot.off') && !panel.querySelector('[data-act="frwhisper"]');
      panel.querySelector('[data-act="frdel"]').click(); const armed = P.friends.length === 1; await new Promise(r => setTimeout(r, 700)); /* the double-tap guard ignores a second tap within 0.6 s */ panel.querySelector('[data-act="frdel"]').click();
      const removed = P.friends.length === 0; closePanel(); return { btn, empty, added, on, off, armed, removed }; });
    t.ok(fr.btn && fr.empty && fr.added, 'the menu has Friends; the window adds a friend by name ' + JSON.stringify(fr));
    t.ok(fr.on && fr.off, 'online friends get a green dot and Whisper, offline ones a grey dot');
    t.ok(fr.armed && fr.removed, 'Remove asks once (Sure?) before taking a friend off the list');
    // ---- grand weekly prize
    const gp = await g.ev(() => { const w = wkState(); w.got = {}; w.grand = 0; openPanel('today'); const off = panel.querySelector('[data-act="tdgrand"]').disabled;
      for (const x of WK_GOALS) w.got[x.k] = Date.now(); refreshPanel(); const b = panel.querySelector('[data-act="tdgrand"]'), g0 = P.gold; b.click();
      const paid = P.gold > g0 && !!w.grand && !panel.querySelector('[data-act="tdgrand"]'); closePanel(); return { off, paid }; });
    t.ok(gp.off && gp.paid, 'Today: the grand prize opens once all four weekly goals are claimed ' + JSON.stringify(gp));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
