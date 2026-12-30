// v2.3.814: the drawn icon set on the menu, round buttons and tabs; the buttons keep their places
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Uic', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.ev(() => save()); // saved first: switching touch on reloads the page
    await g.page.setViewport({ width: 384, height: 844, isMobile: true, hasTouch: true }); await wait(2500);
    for (let i = 0, ok = 0; i < 60 && ok < 4; i++) { ok = await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|Continue/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).catch(() => false) ? ok + 1 : 0; await wait(300); }
    for (let i = 0; i < 100 && !await g.ev(() => UIC.on).catch(() => false); i++) await wait(250);
    await g.ev(() => { P.tut = 'done'; P.lv = 30; P.kills = 99; }); await wait(4000);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = { on: UIC.on, empty: Object.keys(UIC.art).filter(k => !UIC.url[k]) };
      out.sizes = await Promise.all(Object.values(UIC.url).map(u => { const i = new Image(); i.src = u; return i.decode().then(() => i.width).catch(() => 0); }));
      const pos = () => [...document.querySelectorAll('#actions>.act,#quick .qk,#quickL .qk,#emoR')].filter(e => e.getClientRects().length).map(e => { const q = e.getBoundingClientRect(); return [e.id || e.dataset.open, q.left, q.top, q.width, q.height].map(v => typeof v === 'number' ? Math.round(v) : v).join(); }).join('|');
      const st = document.getElementById('uiIcons'), a = pos(); st.disabled = true; await w(60); const b = pos(); st.disabled = false; out.same = a === b; out.pos = a + ' <> ' + b; out.n = a.split('|').length;
      document.getElementById('dock').classList.add('open'); await w(300);
      out.left = [...document.querySelectorAll('#menu .dk')].filter(b => b.getClientRects().length && !/^url\("blob:/.test(getComputedStyle(b.querySelector('i'), '::before').backgroundImage)).map(b => b.dataset.open || b.id);
  openPanel('items'); await w(300); out.tabs = [...panel.querySelectorAll('.wtab svg,svg.tabi')].filter(s => s.getClientRects().length && !/^url\("blob:/.test(getComputedStyle(s).backgroundImage)).length; return out; });
    t.ok(r.on && !r.empty.length, 'the set is made and switched on ' + r.empty); t.ok(r.sizes.every(w => w === 72), 'every picture opens');
    t.ok(r.same && r.n >= 7, 'no round button moved or changed size (' + r.n + ')' + (r.same ? '' : r.pos)); t.ok(!r.left.length, 'every menu button has its picture ' + r.left); t.ok(r.tabs === 0, 'and every tab in the bag');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
