// (v2.3.677) a card says what you received when you buy, smelt or craft
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => { const g = await player('Buyer', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try { await wait(300); const card = () => g.ev(() => { const e = document.getElementById('gotCard'); return e && e.classList.contains('show') ? e.textContent : ''; });
    await g.ev(() => { P.gold = 50000; P.inv = []; localStorage.removeItem(ORE_GUEST_KEY); openPanel('smith'); PANEL_ACTS.smtab('ore'); PANEL_ACTS.buyore('emberore'); });
    let c = await card(); t.ok(/Ember Ore ×1/.test(c) && /−150 gold/.test(c) && /1 in your bag/.test(c), 'buying ore shows the card: ' + c);
    await g.ev(() => { PANEL_ACTS.buyore('emberore'); PANEL_ACTS.buyore('emberore'); }); c = await card(); t.ok(/×3/.test(c) && /−450/.test(c) && /3 in your bag/.test(c), 'buying again adds to it: ' + c);
    await g.ev(() => { document.getElementById('gotCard').classList.remove('show'); PANEL_ACTS.buyore('emberore'); }); t.ok(!(await card()), 'sold out: no card');
    await g.ev(() => PANEL_ACTS.resmelt('glintstone')); c = await card(); t.ok(/Glintstone ×2/.test(c) && /−200/.test(c), 'smelting shows what came out: ' + c);
    await g.ev(() => { document.getElementById('gotCard').classList.remove('show'); PANEL_ACTS.resmelt('glintstone'); }); t.ok(!(await card()), 'nothing made: no card');
    await g.ev(() => { giveItem('sap', 4); PANEL_ACTS.craftmake('b:' + BREWS.findIndex(r => r[0] === 'red')); }); c = await card(); t.ok(/×5/.test(c) && /Made/.test(c), 'brewing too: ' + c);
    const q = await g.ev(() => { const a = qtyAsk; qtyAsk = (o, f) => f(4); try { PANEL_ACTS.buy('red'); } finally { qtyAsk = a; } return document.getElementById('gotCard').textContent; }); t.ok(/You received/.test(q) && /×4/.test(q) && /9 in your bag/.test(q), 'the store shows the card: ' + q);
    t.ok(await g.ev(() => { const r = document.getElementById('gotCard'); return getComputedStyle(r).pointerEvents === 'none' && +getComputedStyle(r).zIndex > +(getComputedStyle(panel).zIndex || 0); }), 'over the window, and taps go through it');
    await wait(3000); t.ok(!(await card()), 'it goes away by itself'); t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); } };
