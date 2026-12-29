// v2.3.765: dress up the Grand Cart: try on, unlock at a smith, change free, others see it, the cart holds the same
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Painter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => {
      P.tut = 'done'; P.cart = []; P.cartTier = 2; P.gold = 1e6; const o = {}, tab = () => { openPanel('smith'); PANEL_ACTS.smtab('cart'); }, has = () => !!panel.querySelector('.cdbox');
      tab(); o.no = !has(); PANEL_ACTS.cdpick('p:1'); o.no2 = !P.cartDeco; P.cartTier = 3; P.cartSkin = 1; tab(); cartSync(); const cap = CART_MAX + '/' + CART_WEIGHT;
      o.tab = has() && panel.querySelectorAll('.cdp').length === 6 && panel.querySelectorAll('.cdd').length === 6;
      PANEL_ACTS.cdpick('p:1'); o.tryOn = cdNow().pt === 1 && cdMine().cp === 0 && cartSkin() === 1 && panel.querySelector('.cdgo').disabled;
      PANEL_ACTS.cdbuy('p:1'); o.poor = !cdOwn('p', 1) && P.gold === 1e6;
      for (const [id, n] of Object.entries(CD_PAINT[1].mats)) giveItem(id, n); refreshPanel(); panel.querySelector('.cdgo').click();
      o.paid = cdOwn('p', 1) && P.gold === 1e6 - CD_PAINT[1].gold && Object.keys(CD_PAINT[1].mats).every(id => !ccHave(id)) && cdMine().cp === 1 && cartSkin() === 3;
      const gold = P.gold; PANEL_ACTS.cdbuy('p:1'); o.once = P.gold === gold; PANEL_ACTS.cdpick('p:0'); const a = cdMine().cp; PANEL_ACTS.cdpick('p:1'); o.free = a === 0 && cdMine().cp === 1 && P.gold === gold;
      PANEL_ACTS.cdpick('d:5'); for (const [id, n] of Object.entries(CD_DECO[5].mats)) giveItem(id, n); closePanel(); PANEL_ACTS.cdbuy('d:5'); const far = !cdOwn('d', 5); tab(); PANEL_ACTS.cdbuy('d:5'); o.deco = cdOwn('d', 5) && cdMine().cd === 5; o.far = far || ccNear();
      cartSync(); o.cap = cap === CART_MAX + '/' + CART_WEIGHT; o.sent = cdSend() === 15 && cdRead(15) === 15 && [99, -1, 'x', 1.5, 60, 19, 400, 361].every(v => cdRead(v) === 0); o.saved = SAVE_EXTRA.includes('cartDeco');
      P.cartDeco = { p: [1, 99, 'x'], d: 'bad', cp: 4, cd: 3 }; const m = cdMine(); o.bad = m.p.join() === '1' && !m.cp && !m.cd; P.cartDeco = { p: [1], d: [5], cp: 1, cd: 5 };
      const shot = q => { const cv = document.createElement('canvas'); cv.width = 300; cv.height = 260; cdPic(cv, 3, 45, 66, { th: -.3, ...q }); return cv.toDataURL(); };
      o.looks = new Set([...CD_PAINT.map((x, i) => shot({ pt: i })), ...CD_DECO.slice(1).map((x, i) => shot({ dc: i + 1 }))]).size;
      const seen = [], real = cartLook; cartLook = (c, q) => { seen.push([q.tier, q.pt || 0, q.dc || 0].join('')); return real(c, q); }; drawCart({ ...P, name: 'B', ct: 1, ctt: 3, ctd: 32 }); drawCart({ ...P, name: 'C', ct: 1, ctt: 1, ctd: 32 }); cartLook = real; o.seen = seen.join();
      { const x = CD_SHAPE[3], g0 = P.gold = 2e6; tab(); PANEL_ACTS.cdpick('s:3'); o.sTry = cdNow().sh === 3 && !cdMine().cs; for (const [id, n] of Object.entries(x.mats)) giveItem(id, n); P.bossMk = { [x.boss]: x.marks - 1 }; PANEL_ACTS.cdbuy('s:3'); const poor = !cdOwn('s', 3) && P.gold === g0;
        P.bossMk[x.boss] = x.marks + 2; refreshPanel(); PANEL_ACTS.cdbuy('s:3'); o.sBuy = poor && cdOwn('s', 3) && cdMine().cs === 3 && P.gold === g0 - x.gold && bcMarks(x.boss) === 2 && Object.keys(x.mats).every(id => !ccHave(id)); o.sSent = cdSend() === 315 && cdRead(315) === 315;
        PANEL_ACTS.cdpick('p:1'); const back = cdMine().cs; PANEL_ACTS.cdpick('s:3'); o.sBack = back === 0 && cdMine().cs === 3; cartSync(); o.sCap = cap === CART_MAX + '/' + CART_WEIGHT;
        o.sLooks = new Set([0, 1, 2, 3].map(i => shot({ sh: i }))).size === 4 && [1, 2, 3].every(i => new Set(CD_DECO.map((q, d) => shot({ sh: i, dc: d }))).size === 6); }
      o.where = CD_SHAPE.every((x, i) => { if (!x.boss) return true; tab(); const c = P.cartDeco; P.cartDeco = {}; PANEL_ACTS.cdpick('s:' + i); const w = itemMobWhere(MOBS[x.boss]), ok = !!w && panel.querySelector('.cdmk').textContent.includes(w); P.cartDeco = c; return ok; }) && Object.values(MOBS).filter(m => m.world).every(m => itemMobWhere(m) === ZONES[m.world].name) && BC_LIST.every(r => itemMobWhere(MOBS[r.boss]));
      o.mats = [...CD_PAINT, ...CD_DECO, ...CD_SHAPE].every(x => !x.mats || Object.keys(x.mats).every(id => ITEMS[id] && dropFrom(id).length)); closePanel(); return o; });
    t.ok(r.no && r.no2 && r.tab, 'only the owner of a Grand Cart gets the page: six colours, five ornaments and none');
    t.ok(r.tryOn && r.poor, 'trying on costs nothing and changes nothing; no unlock without the materials');
    t.ok(r.paid && r.once && r.free, 'unlocking takes the price once, then changing is free');
    t.ok(r.deco && r.far && r.cap, 'an ornament unlocks at the smith; the cart holds the same');
    t.ok(r.sent && r.saved && r.bad, 'the choice is saved and sent; bad values are ignored');
    t.ok(r.looks === 11 && r.seen === '332,100', 'eleven different looks; others see it on the Grand Cart only ' + r.looks + ' ' + r.seen);
    t.ok(r.sTry && r.sBuy && r.sSent && r.sCap, 'a special shape: try on, needs the boss marks, paid once, sent; same capacity ' + JSON.stringify([r.sTry, r.sBuy, r.sSent, r.sCap]));
    t.ok(r.sBack && r.sLooks, 'a colour brings the carriage back; all ornaments show on all shapes');
    t.ok(r.where, 'the marks say which map the boss lives in, world bosses too');
    t.ok(r.mats, 'every material is dropped by some monster');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.slice(0, 2).join('|'));
  } finally { await g.close(); }
};
