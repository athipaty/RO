// #57 seasonal events: five festivals, tokens from kills during a festival, Pim trades prizes, town decorations.
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Festive', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const cal = await A.ev(() => { const at = (y, m, d) => Date.UTC(y, m, d, 5) ; return [festNow(at(2027, 1, 14)), festNow(at(2027, 3, 12)), festNow(at(2027, 3, 25)), festNow(at(2026, 9, 31)), festNow(at(2026, 10, 5)), festNow(at(2026, 11, 24)), festNow(at(2027, 6, 1))].join(); });
    t.ok(cal === 'blossom,splash,,harvest,lanterns,,', 'the calendar: Feb blossom, Apr 10-20 splash, Oct harvest, Nov lanterns, Dec only Christmas: ' + cal);
    const drop = await A.ev(() => { enterZone('meadow'); const real = festNow; const kill = () => { const m = mobs.find(x => !x.dead); m.myDmg = 5; const n0 = loot.filter(l => l.id === 'gourdtok').length; const r = Math.random; Math.random = () => .005; killMob(m); Math.random = r; return loot.filter(l => l.id === 'gourdtok').length - n0; };
      festNow = () => 'harvest'; const got = kill(); festNow = () => null; const after = kill(); festNow = real; return { got, after, bag: !!invFind('gourdtok') }; });
    t.ok(drop.got === 1 && drop.after === 0 && !drop.bag, 'during a festival its token drops on the ground; outside festivals it does not');
    const trade = await A.ev(() => { const real = festNow; festNow = () => 'harvest'; P.inv = []; giveItem('gourdtok', 35); enterZone('town'); const pim = Z.npcs.find(n => n.role === 'festival'); openNpc(pim);
      const txt = panel.textContent; panel.querySelector('[data-act="festbuy"][data-arg="prize"]').click(); const hat = !!P.inv.find(e => e.id === 'gourdhat'), left = invFind('gourdtok').n; closePanel(); festNow = real; return { pim: !!pim, txt: /Harvest Moon/.test(txt) && /calendar/i.test(txt), hat, left }; });
    t.ok(trade.pim && trade.txt, 'Festival Keeper Pim stands in Hearthvale with the calendar');
    t.ok(trade.hat && trade.left === 5, '30 tokens buy the festival hat');
    const sold = await A.ev(() => { P.inv = []; giveItem('gourdtok', 4); giveItem('pelt', 3); enterZone('town'); const shop = Z.npcs.find(n => n.role === 'shop'); openNpc(shop); shopTab = 'sell'; shopCat = 'etc'; refreshPanel(); const b = panel.querySelector('[data-act="sellall"]'); if (b) b.click(); const y = document.querySelector('#sellAsk:not([hidden]) [data-k="yes"]'); if (y) y.click(); closePanel(); return { tok: (invFind('gourdtok') || {}).n || 0, pelt: (invFind('pelt') || {}).n || 0 }; });
    t.ok(sold.tok === 4 && sold.pelt === 0, '"Sell all loot" keeps festival tokens');
    const old = await A.ev(() => { const real = festNow; festNow = () => null; P.inv = []; const S0 = season(Date.UTC(2026, 11, 5, 5)); enterZone('town'); openNpc(Z.npcs.find(n => n.role === 'festival')); const none = !panel.querySelector('[data-arg="oldprize"]') && !/Frostfall/.test(panel.textContent); closePanel();
      giveItem('ribbontok', 31); openNpc(Z.npcs.find(n => n.role === 'festival')); const btn = panel.querySelector('[data-arg="oldprize"]'); if (btn && !btn.disabled) PANEL_ACTS.festbuy(btn.dataset.arg); const r = [none, P.inv.some(e => e.id === 'frostscarf'), invFind('ribbontok').n, S0]; closePanel(); festNow = real; return r; });
    t.ok(old.join() === 'true,true,1,snow', 'Frostfall is gone, the December snow stays, and leftover Frost Ribbons can still be traded ' + old);
    const look = await A.ev(async () => { const real = festNow; festNow = () => 'blossom'; P.inv = []; giveItem('blossomcrown'); useInv(0); enterZone('town'); let n = 0; const o = drawHat; drawHat = (id, ...a) => { if (id === 'blossomcrown') n++; return o(id, ...a); };
      for (let i = 0; i < 30 && n <= 2; i++) await new Promise(r => setTimeout(r, 100)); drawHat = o; festNow = real; return [n, P.eq.head && P.eq.head.id]; }); // the first frames in town are slow while it loads: wait for a few, up to 3 s
    t.ok(look[0] > 2, 'festival hats are drawn on your hero ' + JSON.stringify(look));
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
