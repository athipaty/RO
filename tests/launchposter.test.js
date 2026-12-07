// (v2.3.99 / v2.3.100, user request) the Google Play launch advert (9 Jan 2027) on a bigger gate arch, with cartoon heroes
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Launch', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(600);
      const out = {};
      out.noBillboard = !Z.npcs.some(n => n.poster) && Z.npcs.filter(n => n.role === 'news').length === 1;
      const c = lpAdvert(); out.size = c.width + 'x' + c.height;
      out.first = gnTitle(gnList()[0]); out.days = lpCount();
      // walk to the gate: the arch billboard is drawn, and a tap on it opens the news
      P.x = 5 * TILE; P.y = 15 * TILE; P.path = []; await sleep(500);
      const h = LP_HIT.find(h => now - h.t < .5); out.hit = !!h;
      if (h) { const r0 = cv.getBoundingClientRect(); cv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: (h.x0 + h.x1) / 2 - camX + r0.left, clientY: h.y0 + 20 - camY + r0.top, pointerType: 'mouse' })); }
      await sleep(200); out.open = panelKind === 'news'; out.plain = !document.querySelector('#panel .lpimg');
      closePanel(); enterZone('capital'); await sleep(600); out.cap = Z.buildings.filter(gnGate).length === 1 && Z.npcs.filter(n => n.role === 'news').length === 1;
      return out; });
    t.ok(r.noBillboard && r.cap, 'the advert is on the arch, the notice board is back as it was');
    t.ok(r.size === '1200x600', 'the wide advert is drawn big and sharp ' + r.size);
    t.ok(/Google Play/.test(r.first), 'the launch leads the ticker and the news ' + r.first);
    t.ok(/days to go|Tomorrow|Out/.test(r.days), 'it counts the days ' + r.days);
    t.ok(r.hit && r.open && r.plain, 'tapping the arch advert opens the news');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
