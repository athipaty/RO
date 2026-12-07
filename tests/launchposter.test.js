// (v2.3.99, user request) a big Google Play launch poster (9 Jan 2027) beside each gate, with cartoon heroes
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Launch', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(600);
      const out = {};
      const p = Z.npcs.find(n => n.poster); out.town = !!p && canStand(p.x, p.y, 10);
      const c = lpPoster(); out.size = c.width + 'x' + c.height;
      out.first = gnTitle(gnList()[0]); out.days = lpCount();
      // tap the picture: the news opens with the poster on top
      P.x = p.x + 60; P.y = p.y + 90; P.path = []; await sleep(400);
      const h = LP_HIT.find(h => now - h.t < .5); out.hit = !!h;
      if (h) { const r0 = cv.getBoundingClientRect(); cv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: (h.x0 + h.x1) / 2 - camX + r0.left, clientY: (h.y0 + h.y1) / 2 - camY + r0.top, pointerType: 'mouse' })); }
      await sleep(200); out.open = panelKind === 'news' && !!document.querySelector('#panel .lpimg');
      out.order = [...document.querySelectorAll('#panel .gnpost b')].map(b => b.textContent)[0];
      closePanel(); enterZone('capital'); await sleep(600); const q = Z.npcs.find(n => n.poster); out.cap = !!q && canStand(q.x, q.y, 10);
      return out; });
    t.ok(r.town && r.cap, 'a launch poster stands by the gate in Hearthvale and in Aurelmark');
    t.ok(r.size === '600x840', 'the poster is drawn big and sharp ' + r.size);
    t.ok(/Google Play/.test(r.first) && /Google Play/.test(r.order), 'the launch leads the ticker and the news ' + r.first);
    t.ok(/days to go|Tomorrow|Out/.test(r.days), 'it counts the days ' + r.days);
    t.ok(r.hit && r.open, 'tapping the poster opens the news with the poster on top');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
