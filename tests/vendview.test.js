// A player's shop: words are not squeezed, how many and the total work, and the right number is asked for.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Buyer', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    for (const [w, h, n] of [[390, 844, 'upright'], [844, 390, 'sideways'], [1440, 800, 'computer']]) {
      await g.page.setViewport({ width: w, height: h }); await wait(500); await g.ev(() => document.body.classList.toggle('touchui', innerWidth < 1000));
      const r = await g.ev(async () => { P.gold = 100000; TR.bq = {}; TR.view = { peer: 'x', title: 'My shop', seller: 'Gmail Test', items: [{ k: 1, price: 8000, e: { id: 'waystone', n: 17 } }, { k: 2, price: 500, e: { id: 'red', n: 40 } }, { k: 3, price: 900000, e: { id: 'twinfang', s: [null] } }] };
        TR.vs = null; openPanel('vendview'); await new Promise(r => setTimeout(r, 400));
        const tl = [...panel.querySelectorAll('.vstile')], tiles = { n: tl.length, txt: tl.map(e => e.textContent).join(), cards: panel.querySelectorAll('.vscard').length, fit: tl.every(e => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().height >= 60) };
        tl[2].click(); const c2 = panel.querySelector('.vscard'), poor = c2.querySelector('.vsbuy').disabled, noq = !c2.querySelector('input'); panel.querySelectorAll('.vstile')[0].click(); await new Promise(r => setTimeout(r, 200));
        const p = panel.getBoundingClientRect(), c = [...panel.querySelectorAll('.vscard')];
        const o = { cards: c.length, wide: c.every(e => e.querySelector('.ds').getBoundingClientRect().width > e.getBoundingClientRect().width * .8), in: [...panel.querySelectorAll('.vscard,.vscard button,.vscard input')].every(e => { const q = e.getBoundingClientRect(); return q.left >= p.left && q.right <= p.right + 1; }),
          tap: [...panel.querySelectorAll('.vscard button')].every(e => e.getBoundingClientRect().height >= 38), poor, noq, tiles };
        PANEL_ACTS.vendN('1:+'); PANEL_ACTS.vendN('1:+'); o.three = panel.querySelector('.vsn').value + '|' + panel.querySelector('.vsbuy').textContent; refreshPanel(); o.kept = document.getElementById('bq1').value;
        PANEL_ACTS.vendN('1:all'); o.all = document.getElementById('bq1').value; const q = document.getElementById('bq1'); q.value = 5; q.dispatchEvent(new Event('input', { bubbles: true })); o.typed = panel.querySelector('.vsbuy').textContent;
        soc = (k, m) => { o.sent = [k, m.k, m.n]; }; ACC.token = 'x'; mkAfterSave = f => f(); PANEL_ACTS.vendBuy(1); ACC.token = ''; closePanel(); return o; });
      const s = ' ' + JSON.stringify(r);
      t.ok(r.cards === 1 && r.wide && r.in && r.tap, `${n}: the words use the whole card, nothing sticks out, buttons are big enough` + s);
      t.ok(r.tiles.n === 3 && r.tiles.cards === 0 && r.tiles.fit && /×17/.test(r.tiles.txt) && /8,000/.test(r.tiles.txt), `${n}: the goods are tiles with amount and price; a card opens on a tap` + s);
      t.ok(/^3\|.*24,000/.test(r.three) && r.kept === '3' && r.all === '12' && /40,000/.test(r.typed) && r.poor && r.noq, `${n}: − + All and typing change the total` + s);
      t.ok(r.sent && r.sent[1] === 1 && r.sent[2] === 5, `${n}: Buy asks for the number shown` + s);
    }
    // the owner looks at their own shop by clicking themselves; it stays open
    const own = await g.ev(async () => { P.dead = false; P.hp = S.maxhp; P.sitting = true; P.path = []; TR.vend = { title: 'Mine', items: [{ k: 1, e: { id: 'red', n: 40 }, price: 90, left: 30, got: 900 }] };
      await new Promise(r => setTimeout(r, 800)); const o = { pill: !!document.getElementById('myShopPill') && document.getElementById('myShopPill').getClientRects().length > 0 };
      const p = proj(P.x, P.y), r = cv.getBoundingClientRect(), k = r.width / VW; cv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse', clientX: r.left + (p.x - camX) * k, clientY: r.top + (p.y - 30 - camY) * k }));
      await new Promise(r => setTimeout(r, 500)); o.kind = panelKind; o.open = !!TR.vend && P.sitting; o.head = panel.textContent; const tl = [...panel.querySelectorAll('.vstile')]; o.tiles = tl.length; tl[0].click(); o.form = !!panel.querySelector('.vscard .vsform'); o.txt = panel.textContent; panel.querySelector('.vstile').click(); o.shut = !panel.querySelector('.vscard') && !TR.ed; panel.querySelector('.vsaddt').click(); o.add = !!panel.querySelector('.vsaddc'); PANEL_ACTS.shopAdd('no'); panel.querySelector('.vsname').click(); let q = document.getElementById('vsTitle'); o.foc = document.activeElement === q; q.value = 'Best'; q.dispatchEvent(new Event('input', { bubbles: true })); refreshPanel(); q = document.getElementById('vsTitle'); o.kept = document.activeElement === q && q.value === 'Best'; panel.querySelector('.vsren .primary').click(); o.ren = TR.vend.title; PANEL_ACTS.myShopClose(); await new Promise(r => setTimeout(r, 700)); o.closed = !TR.vend && panelKind !== 'myshop' && document.getElementById('myShopPill').hidden; return o; });
    t.ok(own.pill && own.kind === 'myshop' && own.open && /900/.test(own.txt) && /10/.test(own.txt), 'clicking yourself shows your own shop and keeps it open ' + JSON.stringify(own));
    t.ok(own.tiles === 2 && /×30/.test(own.head) && own.form && own.shut && own.add, 'my shop shows tiles too: a tap opens the price form, a second tap closes it, the last tile adds goods');
    t.ok(own.ren === 'Best' && own.foc && own.kept, 'the pencil or the name opens the name box with the cursor in it, a redraw while typing keeps it, Save renames');
    t.ok(own.closed, 'the button closes the shop');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
