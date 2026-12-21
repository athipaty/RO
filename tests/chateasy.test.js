// (v2.3.615) easier chat: quick lines above the box on phones, a menu on a tapped name, Guild and Room tabs only when in one
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Easy', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const sent = [], _soc = soc; soc = (k, d) => sent.push([k, d && d.text, d && d.to]);
      document.body.classList.add('touchui'); openChat(); await sleep(100);
      const row = document.getElementById('qkRow');
      out.row = !!row && row.querySelectorAll('.qk').length >= 6 && getComputedStyle(row).display !== 'none';
      const n0 = NET.myChat.length; row.querySelector('.qk').click(); await sleep(50);
      out.quick = NET.myChat.length === n0 + 1 && !$('#chatbar').hidden;
      // a /w Name in the box: the quick line goes to that person
      $('#chatIn').value = '/w Mira '; row.querySelectorAll('.qk')[1].click(); await sleep(50);
      out.quickW = sent.some(s => s[0] === 'whisper' && s[2] === 'Mira');
      // a tapped name opens the menu; Whisper starts a whisper
      chatLog('Mira', 'hello', zoneId, false); await sleep(50);
      [...document.querySelectorAll('#log .l-chat:not(.me) b')].pop().click(); await sleep(50);
      const mn = document.getElementById('nmMenu'); out.menu = !mn.hidden && /Mira/.test(mn.textContent);
      mn.querySelector('[data-k="w"]').click(); await sleep(50); out.menuW = $('#chatIn').value === '/w Mira ' && mn.hidden;
      // tabs: no guild or room, so those tabs are hidden
      chtTabsShow(); const vis = [...document.querySelectorAll('#logTabs [data-tab]')].filter(b => !b.hidden).map(b => b.dataset.tab);
      out.tabs = !vis.includes('guild') && !vis.includes('room') && vis.includes('party') && vis.includes('whisper');
      soc = _soc; $('#chatIn').value = ''; closeChat(); document.body.classList.remove('touchui');
      return out; });
    t.ok(r.row, 'phones: a row of quick lines above the message box');
    t.ok(r.quick, 'a quick line is sent with one tap and the chat stays open');
    t.ok(r.quickW, 'with /w Name in the box, the quick line is whispered to that person');
    t.ok(r.menu && r.menuW, 'a tapped name opens a menu; Whisper starts a whisper');
    t.ok(r.tabs, 'Guild and Room tabs are hidden until you are in one');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
