// Phones held sideways (v2.3.692): what the buttons OPEN lands on the screen and answers a real tap; party box, shop button and boss bar cover nothing
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Taps', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    for (const [w, h] of [[844, 390], [667, 375]]) {
      await g.page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true }); await wait(2200);
      for (let i = 0; i < 20 && !(await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|Continue/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).catch(() => false)); i++) await wait(500);
      await g.ev(() => { P.tut = 'done'; P.lv = 60; hurtP = () => {}; enterZone('meadow'); mobs.length = 0; P.bar = [{ i: 'red' }, { i: 'blue' }, { i: 'scroll' }, { i: 'orange' }, null, null, null, null]; rebuildHotbar(); if (!window.EM) { window.EM = []; const d = doEmote; doEmote = function (k) { EM.push(k); return d.apply(this, arguments); }; }
        if (!document.getElementById('tst')) { const st = document.createElement('style'); st.id = 'tst'; st.textContent = '#achToast,#zoneCard,#lvCard,#tpHand,#fullAsk,#vcHint{display:none!important}'; document.head.appendChild(st); } }); await wait(1200);
      const mid = s => g.ev(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = document.elementFromPoint(x, y); return { x, y, on: !!t && e.contains(t) }; }, s);
      const tap = async s => { const p = await mid(s); await g.page.touchscreen.tap(Math.max(0, p.x), Math.max(0, p.y)); await wait(450); return p.on; };
      const n = await g.ev(() => EM.length), a = await tap('#emoR'), bar = await g.ev(() => { const r = document.getElementById('emoteBar').getBoundingClientRect(); return [r.left, r.top, innerWidth - r.right, innerHeight - r.bottom].every(v => v >= 0) && r.height > 20 && [...document.querySelectorAll('#hotbar .slot')].every(e => { const q = e.getBoundingClientRect(); return q.left >= r.right || q.top >= r.bottom || q.bottom <= r.top; }); });
      const b = bar && await tap('#emoteBar button:nth-child(2)'); const sent = await g.ev(() => EM.length) - n;
      t.ok(a && bar && b && sent === 1, `${w}x${h}: 😊 opens the emotes on the screen and a tap sends one ` + JSON.stringify([a, bar, b, sent]));
      for (const [s, k] of [['#ldpBag', 'items'], ['#hbEdit', 'hotbar']]) { const on = await tap(s), k2 = await g.ev(() => { const k = panelKind; closePanel(); return k; }); await wait(350); t.ok(on && k2 === k, `${w}x${h}: ${s} opens ${k} (${k2})`); }
      const drag = async dx => { const p = await mid('#hotPage'), c = await g.page.target().createCDPSession(); const T = (type, x) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: p.y }] }); await T('touchStart', p.x); for (let i = 1; i <= 4; i++) await T('touchMove', p.x + dx * i / 4); await T('touchEnd'); await wait(350); return g.ev(() => HP.page); };
      await g.ev(() => hpSet(0)); const pg = [await drag(-45), await drag(-45), await drag(-45), await drag(45), await drag(45), await drag(5)]; await g.ev(() => hpSet(0));
      const ab = await g.ev(() => { const a = document.getElementById('atkBtn').getBoundingClientRect(), p = document.getElementById('hotPage').getBoundingClientRect(); return p.bottom < a.top && p.left < a.left + a.width / 2 && p.right > a.left + a.width / 2 && a.width > 88; });
      t.ok(pg.join() === '1,2,0,2,1,2' && ab, `${w}x${h}: the strip above a bigger Attack changes the page: drag left = next, right = back, tap = next ` + pg);
      const m = await tap('#menuBtn'), mo = await g.ev(() => { const d = document.getElementById('dock'), o = d.classList.contains('open'), all = [...document.querySelectorAll('#menu .dk')].filter(e => e.getClientRects().length).every(e => { const r = e.getBoundingClientRect(); return r.right <= innerWidth && r.left >= 0; }); d.classList.remove('open'); return o && all; }); await wait(350); t.ok(m && mo, `${w}x${h}: Menu opens`);
      const c = await tap('#logSay'), co = await g.ev(() => { const o = document.body.classList.contains('chatopen'); closeChat(); return o; }); await wait(500); t.ok(c && co, `${w}x${h}: 💬 opens the chat`);
      const hit = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), R = i => document.getElementById(i).getBoundingClientRect(), x = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1, bad = [];
        const s0 = SOCK; SOCK = { id: 'me', connected: true, emit() {}, on() {} }; SOC.party = { leader: 'me', mode: 'share', loot: 'each', members: ['me', 'b', 'c', 'd'].map(p => ({ peer: p, name: p })) }; renderParty(); await w(700); for (const i of ['onlineBadge', 'hud', 'log', 'emoR', 'ldpVit']) if (x(R('partyBox'), R(i))) bad.push('party/' + i); SOC.party = null; SOCK = s0; renderParty();
        TR.vend = { items: [] }; myShopPill(); const p = document.getElementById('myShopPill'), pr = p.getBoundingClientRect(); for (const i of ['ldpVit', 'atkBtn', 'emoR', 'log']) if (x(pr, R(i))) bad.push('shop/' + i); if (!pr.width || pr.bottom > innerHeight) bad.push('shop off'); TR.vend = null; myShopPill();
        const bn = bossNow, mk = { d: { ...MOBS.sproutling, boss: true, name: 'Boss', hp: 9 }, hp: 5, x: P.x, y: P.y }; bossNow = () => mk; try { bossBar(); const b = R('bossBar'); if (!b.width) bad.push('no boss bar'); for (const i of ['hud', 'minibox', 'ldpBag']) if (x(b, R(i))) bad.push('boss/' + i); } finally { bossNow = bn; } return bad; });
      const th = await g.ev(() => { const a = document.getElementById('atkBtn').getBoundingClientRect(); return [Math.round(innerWidth - a.left - a.width / 2), Math.round(innerHeight - a.top - a.height / 2), Math.round(document.getElementById('hud').getBoundingClientRect().left)]; });
      t.ok(th[0] >= 100 && th[0] <= 125 && th[1] >= 100 && th[1] <= 118 && th[2] <= 14, `${w}x${h}: Attack sits under the thumb, away from the corner; the left column stays at the edge ` + th);
      t.ok(!hit.length, `${w}x${h}: party box, my-shop button and boss bar cover nothing ` + hit.join());
    }
    // a brand new hero: Sit, Auto and the page strip are still hidden; Menu and Bag stay in the top row
    const nw = await g.ev(async () => { document.body.classList.add('flCalm'); await new Promise(r => setTimeout(r, 900)); const r = i => document.getElementById(i).getBoundingClientRect(), o = { strip: document.getElementById('hotPage').getClientRects().length, menu: Math.round(r('menuBtn').bottom), bag: Math.round(r('ldpBag').bottom), right: innerWidth - r('menuBtn').right }; document.body.classList.remove('flCalm'); return o; });
    t.ok(!nw.strip && nw.menu < 100 && nw.bag < 100 && nw.right >= 0, 'a new hero: no page strip yet, Menu and Bag in the top row ' + JSON.stringify(nw));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.join());
  } finally { await g.close(); }
};
