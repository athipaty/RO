// v2.3.202: on a computer, windows from talking to townsfolk open in the middle of the screen, even if a spot was saved
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Centre', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    const r = await g.ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), out = [];
      // an old saved spot (as a click on the title used to store) must not move them
      for (const k of ['talk', 'shop', 'smith', 'storage']) winPos[k] = [20, 30]; saveWinPos();
      for (const role of ['talk', 'shop', 'smith', 'storage', 'job']) { closePanel(); const n = Z.npcs.find(n => n.role === role); P.x = n.x + 40; P.y = n.y; openNpc(n); await sl(300);
        const b = panel.getBoundingClientRect(); out.push([role, Math.round(b.left + b.width / 2 - innerWidth / 2), Math.round(b.top + b.height / 2 - innerHeight / 2)]); }
      closePanel();
      // a click on the title without moving does not save a spot
      delete winPos.items; saveWinPos(); openPanel('items'); await sl(200); const h = panel.querySelector('h2').getBoundingClientRect();
      return { out, hx: h.left + 30, hy: h.top + h.height / 2 }; });
    const off = r.out.filter(([, dx, dy]) => Math.abs(dx) > 3 || Math.abs(dy) > 3);
    t.ok(!off.length, 'townsfolk windows open centred: ' + JSON.stringify(r.out));
    await g.page.mouse.click(r.hx, r.hy); await wait(200);
    const c = await g.ev(() => { const b = panel.getBoundingClientRect(); return { saved: !!winPos.items, dx: Math.round(b.left + b.width / 2 - innerWidth / 2), dy: Math.round(b.top + b.height / 2 - innerHeight / 2) }; });
    t.ok(!c.saved && Math.abs(c.dx) <= 3 && Math.abs(c.dy) <= 3, 'clicking a title without dragging keeps the window centred and saves nothing ' + JSON.stringify(c));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
