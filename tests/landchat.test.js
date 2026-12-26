// Phones held sideways (v2.3.689): the big chat never covers the status card, online badge or round buttons; computer-only news stays off phones
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Sideways', newRoom(), { server: 'http://127.0.0.1:9' }); await g.ev(() => save()); /* saved before touch is switched on, as that reloads the page */
  try {
    await g.page.setViewport({ width: 930, height: 423, isMobile: true, hasTouch: true }); await wait(1800);
    // the page reloads when touch is switched on, sometimes late: press Continue whenever it shows, until the hero has stood there for a second
    for (let i = 0, ok = 0; i < 60 && ok < 4; i++) { ok = await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|Continue/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).catch(() => false) ? ok + 1 : 0; await wait(300); }
    await g.ev(() => { P.tut = 'done'; P.lv = 99; P.jl = 50; P.gold = 2640000; hurtP = () => {}; S = computeStats(); enterZone('town'); });
    const look = () => g.ev(() => { const R = e => e.getBoundingClientRect(), l = R(document.getElementById('log')), bad = []; for (const e of document.querySelectorAll('#hud,#onlineBadge,#quickL>button,#quickL .qk')) { if (!e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') continue; const r = R(e); if (r.width && r.left < l.right - 1 && l.left < r.right - 1 && r.top < l.bottom - 1 && l.top < r.bottom - 1) bad.push(e.id || e.className); }
      const w = document.getElementById('weight'), q = document.querySelector('#quickL>button'); return { bad, h: Math.round(l.height), w: Math.round(l.width), wrap: w.getClientRects().length && w.offsetHeight > 20, btn: !!q && getComputedStyle(q).visibility !== 'hidden' }; });
    for (const mini of [true, false]) for (const [w, h] of [[930, 423], [844, 390], [740, 360], [667, 375]]) {
      await g.page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true }); await g.ev(m => { hudMini(m, true); for (let i = 0; i < 25; i++) addLog('line ' + i, 'l-good'); if (LOGUI.big) document.getElementById('logToggle').click(); }, mini); await wait(700);
      const small = await look(); await g.ev(() => document.getElementById('logToggle').click()); await wait(700); const big = await look();
      t.ok(!small.bad.length && !big.bad.length && big.h > small.h + 15 && big.w >= small.w && !big.wrap && small.btn, `${w}x${h}, ${mini ? 'folded' : 'open'} status card: the big chat covers nothing and is taller ` + JSON.stringify([small, big]));
    }
    const n = await g.ev(() => { const L = [['9.9.9', ['จอคอม: ก', 'ข'], ['Computers: a', 'b']]], o = updLines(L, '1.0.0', 3).length; document.body.classList.remove('touchui'); const d = updLines(L, '1.0.0', 3).length; document.body.classList.add('touchui'); return [o, d]; });
    t.ok(n[0] === 1 && n[1] === 2, 'phones skip news about computers ' + n);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
