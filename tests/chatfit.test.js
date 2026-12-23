// The last chat line is never under the bar with the quick lines (js/chateasy.js qkFit), whatever the bar's height is.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Fit', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    for (const [w, h, cls, pad, ui] of [[430, 932, 'thumbq', 64, ''], [430, 932, 'thumbq', 64, 'ui-l'], [390, 700, 'thumbq', 30, 'ui-s'], [844, 390, '', 21, '']]) {
      await g.page.setViewport({ width: w, height: h, deviceScaleFactor: process.env.SHOTS ? 2 : 1 }); await wait(200);
      const r = await g.ev(async (cls, pad, ui) => { const B = document.body, S = ms => new Promise(r => setTimeout(r, ms)); closeChat(); B.classList.remove('ui-s', 'ui-l'); B.classList.add('touchui'); B.classList.toggle('thumbq', !!cls); if (ui) B.classList.add(ui);
        let st = document.getElementById('zzpad') || document.head.appendChild(Object.assign(document.createElement('style'), { id: 'zzpad' })); st.textContent = `body.chatopen #chatbar{padding-bottom:${pad}px!important}`; // the phone's safe area
        for (let i = 0; i < 25; i++) addLog('Line ' + i, 'l-sys'); addLog('★ Expx3 became a Coinbreaker!', 'l-rare'); openChat(); await S(350);
        const l = document.getElementById('log'), rows = [...l.children].filter(d => /Coinbreaker/.test(d.textContent)), a = rows.pop().getBoundingClientRect(), b = document.getElementById('chatbar').getBoundingClientRect(); 
        const one = [Math.round(a.bottom), Math.round(b.top), Math.round(b.top - l.getBoundingClientRect().bottom)];
        st.textContent = 'body.chatopen #chatbar{padding-bottom:100px!important}'; await S(200); const c = document.getElementById('chatbar').getBoundingClientRect(); // the bar grows while open
        const two = [...l.children].filter(d => /Coinbreaker/.test(d.textContent)).pop().getBoundingClientRect().bottom <= c.top + 1; st.textContent = `body.chatopen #chatbar{padding-bottom:${pad}px!important}`; await S(100); return { open: B.classList.contains('chatopen'), one, two }; }, cls, pad, ui);
      if (process.env.SHOTS) await g.page.screenshot({ path: `${process.env.SHOTS}/chat_${w}${ui}.png` });
      t.ok(r.open && r.one[0] <= r.one[1] + 1 && r.one[2] >= 0 && r.one[2] < 14 && r.two, `${w}x${h} ${ui}: the last line ends above the bar ` + JSON.stringify(r)); }
    t.ok(g.page.errors.length === 0, 'no script errors');
  } finally { await g.close(); }
};
