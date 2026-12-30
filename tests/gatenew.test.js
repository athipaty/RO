// v2.3.746 the first page for someone new: Play now first; people who played here before get the sign-in window
const { openGame, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await openGame(newRoom(), { server: 'http://127.0.0.1:9', gate: true });
  // opened from a file, Chrome sometimes loses what was written just before a reload (never over http): then once more
  const fresh = async (key, val) => { for (let i = 0; i < 4; i++) {
    await g.ev((k, v) => { localStorage.clear(); sessionStorage.clear(); if (k) localStorage.setItem(k, v); }, key, val); await g.page.reload(); await wait(1500);
    if (!key || await g.ev(k => localStorage.getItem(k) !== null, key)) return; } };
  const see = () => g.ev(() => { const v = id => !!document.getElementById(id).getClientRects().length; return { play: v('gnPlay'), have: v('gnHave'), id: v('acUser'), guest: v('gtGuest'), chars: !!document.querySelector('#title .t-main').getClientRects().length }; });
  try {
    await fresh(); const a = await see();
    t.ok(await g.ev(() => document.getElementById('gnCast').dataset.done === '1' && !window.JOBHEAD_ON), 'the line-up is drawn, and headpieces are off again for the world');
    t.ok(a.play && a.have && !a.id && !a.guest && !a.chars, 'a new device sees Play now, not the ID and password ' + JSON.stringify(a));
    await g.ev(() => document.getElementById('gnPlay').click()); await wait(300); const b = await see();
    t.ok(b.chars && !b.play, 'Play now goes straight to making a hero ' + JSON.stringify(b));
    await g.ev(() => document.getElementById('acOpen').click()); await wait(300); const c = await see();
    t.ok(c.id && !c.play, 'Log in from there opens the sign-in window ' + JSON.stringify(c));
    await fresh(); await g.ev(() => document.getElementById('gnHave').click()); await wait(100); const d = await see();
    t.ok(d.id && d.guest && !d.play, 'I have an account opens the sign-in window ' + JSON.stringify(d));
    await fresh('sh.lastUser', 'hero'); const e = await see();
    t.ok(e.id && !e.play, 'a remembered ID: the sign-in window as before ' + JSON.stringify(e));
    await fresh(await g.ev(() => SAVE_KEY + '.s2'), JSON.stringify({ v: 1, p: { name: 'Old', lv: 9, cls: 'novice' } })); const f = await see();
    t.ok(f.chars && !f.id && !f.play, 'a guest hero saved here: the heroes, no sign-in window (v2.3.817) ' + JSON.stringify(f));
    const s = await g.ev(async () => { const src = []; const ap = document.head.appendChild; document.head.appendChild = n => { src.push(n.crossOrigin || 'plain'); setTimeout(() => src.length < 2 ? n.onerror() : n.onload(), 5); };
      try { await loadScript('x.js'); } finally { document.head.appendChild = ap; } return src; });
    t.ok(s.join() === 'anonymous,plain', 'a refused script is asked for once more the plain way ' + s);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(x => ': ' + x).join(''));
  } finally { await g.close(); }
};
