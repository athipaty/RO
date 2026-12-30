// v2.3.817 (owner request): opened again soon after playing, the game goes straight back to the hero
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Backa', newRoom(), { server: 'http://127.0.0.1:9', gate: true, back: true });
  const st = () => g.ev(() => { const v = id => !!document.getElementById(id).getClientRects().length; return { run: running, name: P && P.name, x: P && Math.round(P.x), title: v('title'), id: v('acUser'), cont: v('contBtn'), wait: !!document.getElementById('enterWait')?.getClientRects().length }; });
  // opened from a file, Chrome sometimes loses what was written just before a reload (never over http): a moment to write it down
  const again = async f => { if (f) await g.ev(f); await wait(900); await g.page.reload(); for (let i = 0; i < 24; i++) { await wait(250); if (await g.ev(() => typeof BK !== 'undefined' && document.readyState === 'complete' && (running || !BK.want)).catch(() => 0)) break; } await wait(300); return st(); };
  try {
    await g.ev(() => { localStorage.removeItem('sh.lastUser'); sessionStorage.clear(); });
    const a = await again(() => { BK.play = 5; }); t.ok(!a.run && a.cont && !a.id, 'played only a few seconds: the first page, with the hero and no ID and password ' + JSON.stringify(a));
    await g.ev(() => document.getElementById('contBtn').click()); await wait(700);
    const x = await g.ev(() => { BK.play = 60; return Math.round(P.x); }); const b = await again();
    t.ok(b.run && b.name === 'Backa' && !b.title && Math.abs(b.x - x) < 60, 'played, then the page was dropped: straight back, same hero and spot ' + JSON.stringify(b));
    await wait(1200); t.ok(!(await st()).wait, 'the waiting window goes away');
    const c = await again(); t.ok(!c.run && c.cont, 'a game that did not last 20 s is not started again by itself ' + JSON.stringify(c));
    const mark = (age, more) => g.ev((age, more) => { BK.off = true; localStorage.setItem('sh.back', JSON.stringify({ t: Date.now() - age, slot: CS.slot, u: '', sid: '', ...more })); }, age, more);
    await mark(30 * 3600e3); const d = await again(); t.ok(d.run && d.name === 'Backa', 'a day later with only one hero: straight back');
    await mark(73 * 3600e3); const d2 = await again(); t.ok(!d2.run && d2.cont, 'after more than 3 days: the first page');
    await g.ev(() => { localStorage.setItem(slotKey(1), localStorage.getItem(slotKey(0)).replace(/Backa/g, 'Second')); }); await mark(2 * 3600e3); const d3 = await again(); t.ok(!d3.run && d3.cont, 'two heroes and more than an hour: you choose');
    await mark(600e3); const d4 = await again(); t.ok(d4.run && d4.name === 'Backa', 'two heroes within the hour: the one you played'); await g.ev(() => { BK.off = true; localStorage.removeItem(slotKey(1)); });
    await mark(1000, { u: 'someone' }); const e = await again(); t.ok(!e.run && e.cont, 'not into another account\'s game');
    await mark(1000, { slot: 3 }); const f = await again(); t.ok(!f.run && f.cont && !f.wait, 'a deleted hero: the first page, no waiting window left');
    // the menu's way out
    await g.ev(() => document.getElementById('contBtn').click()); await wait(600); await g.ev(() => { BK.play = 60; bkMark(); switchCharacter(); }); await wait(2500);
    const h = await st(); t.ok(!h.run && h.cont, 'left through the menu: the first page stays ' + JSON.stringify(h));
    // another tab has the game open
    const held = await g.ev(async () => { if (!navigator.locks) return 'none'; navigator.locks.request('sh.play', () => new Promise(() => {})); await new Promise(r => setTimeout(r, 100)); CS.sum[CS.slot] && await bkGo({ slot: CS.slot, u: '', sid: '' }); return running; });
    t.ok(held === 'none' || held === false, 'another tab is playing: this one waits on the first page ' + held);
    // an account: the server says whether another device took the hero over
    const acc = await g.ev(async () => { const o = []; ACC.token = 't'; ACC.username = 'me'; ACC.loaded = true; const _a = api, _p = playSlot; navigator.locks && (navigator.locks.query = async () => ({ held: [] }));
      playSlot = async () => { o.push('play'); }; for (const sid of ['mine', 'other']) { api = async () => ({ sid }); await bkGo({ slot: CS.slot, u: 'me', sid: 'mine' }); o.push(sid); } api = _a; playSlot = _p; ACC.token = null; return o.join(); }).catch(e => e.message);
    t.ok(acc === 'play,mine,other', 'an account goes back only if no other device has the hero ' + acc);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
