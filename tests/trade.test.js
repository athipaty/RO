// Trading and player shops, refereed by the game server. Needs a local copy of the server:
//   EMBER_SERVER=http://localhost:5055 GAME_URL=http://localhost:8080/index.html npm test -- trade
const { player, wait, newRoom } = require('./helpers');
// (v2.3.374) trading needs an account since v2.3.177: both players log in first
async function account(prefix) {
  const username = (prefix + Math.random().toString(36).slice(2, 9)).slice(0, 16);
  const r = await fetch(process.env.EMBER_SERVER + '/api/embervale/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username, password: 'secret1' }) });
  const j = await r.json(); if (!j.token) throw new Error('register failed: ' + JSON.stringify(j)); return j;
}
const login = (g, a) => g.ev((tok, u) => { ACC.token = tok; ACC.username = u; NET.room.relogin(); }, a.token, a.username);

module.exports = async t => {
  if (!process.env.EMBER_SERVER) { t.ok(true, 'skipped (set EMBER_SERVER to run against a local game server)'); return; }
  const room = newRoom();
  const A = await player('Alpha', room, { zone: 'meadow' });
  const B = await player('Beta', room, { zone: 'meadow' });
  const stand = (g, dx) => g.ev(dx => { P.x = Z.spawn.x + dx; P.y = Z.spawn.y; P.path = []; NET.lastSent = ''; netTick(0); }, dx);
  const log = g => g.ev(() => document.getElementById('log').textContent);
  try {
    { const [aa, ab] = await Promise.all([account('tra'), account('trb')]); await login(A, aa); await login(B, ab); await wait(1500); }
    await stand(A, 0); await stand(B, 40); await wait(2500);
    const g0 = { a: await A.ev(() => ({ gold: P.gold, red: invFind('red').n })), b: await B.ev(() => ({ gold: P.gold, red: invFind('red').n, scroll: invFind('scroll').n })) };

    // ---- a trade
    await A.ev(() => sendChat('/trade Beta')); await wait(1000);
    t.ok(await B.ev(() => !document.getElementById('tradeAsk').hidden), 'Beta gets a trade request card');
    await B.ev(() => document.getElementById('taYes').click()); await wait(1000);
    t.ok(await A.ev(() => panelKind === 'trade') && await B.ev(() => panelKind === 'trade'), 'both get the trade window');
    await A.ev(() => { const i = P.inv.findIndex(e => e.id === 'red'); tradeAddN(i, 3); document.getElementById('tGold').value = 50; PANEL_ACTS.tradeGold(); });
    await B.ev(() => PANEL_ACTS.tradeAdd(P.inv.findIndex(e => e.id === 'scroll')));
    await wait(1000);
    t.ok(await B.ev(() => { const th = TR.trade.state.them; return th.items.some(e => e.id === 'red' && e.n === 3) && th.gold === 50; }), "Beta sees Alpha's offer (3 Red Tonics and 50 gold)");
    t.ok(await A.ev(r => { const s = snapshot().p; return s.inv.filter(e => e.id === 'red').reduce((a, e) => a + e.n, 0) === r; }, g0.a.red), 'items on offer are still saved with their owner');
    await A.ev(() => PANEL_ACTS.tradeLock()); await wait(600);
    t.ok(await A.ev(() => !panel.querySelector('[data-act="tradeConfirm"]')), 'Trade is not possible until both have locked');
    await B.ev(() => PANEL_ACTS.tradeLock()); await wait(800);
    await A.ev(() => PANEL_ACTS.tradeConfirm()); await wait(500);
    t.ok(await A.ev(() => !!TR.trade), 'one side pressing Trade is not enough');
    await B.ev(() => PANEL_ACTS.tradeConfirm()); await wait(1200);
    const after = { a: await A.ev(() => ({ gold: P.gold, red: invFind('red').n, scroll: (invFind('scroll') || {}).n, open: !!TR.trade })), b: await B.ev(() => ({ gold: P.gold, red: invFind('red').n, scroll: (invFind('scroll') || {}).n || 0, open: !!TR.trade })) };
    t.ok(!after.a.open && !after.b.open, 'the trade completes when both press Trade');
    t.ok(after.a.red === g0.a.red - 3 && after.a.gold === g0.a.gold - 50 && after.a.scroll === g0.b.scroll + 1, 'Alpha gave 3 tonics and 50 gold and got the scroll');
    t.ok(after.b.red === g0.b.red + 3 && after.b.gold === g0.b.gold + 50 && after.b.scroll === g0.b.scroll - 1, 'Beta got 3 tonics and 50 gold and gave the scroll');

    // ---- cancelling returns everything
    await A.ev(() => sendChat('/trade Beta')); await wait(1000);
    await B.ev(() => document.getElementById('taYes').click()); await wait(1000);
    await A.ev(() => PANEL_ACTS.tradeAdd(P.inv.findIndex(e => e.id === 'red'))); await wait(500);
    await B.ev(() => PANEL_ACTS.tradeCancel()); await wait(1000);
    t.ok(await A.ev(r => !TR.trade && invFind('red').n === r && panelKind !== 'trade', after.a.red), 'a cancelled trade returns the items to the bag');

    // ---- you must stand close to trade
    await stand(B, 900); await wait(800);
    await A.ev(() => sendChat('/trade Beta')); await wait(1000);
    t.ok((await log(A)).includes('Stand next to Beta to trade.'), 'trading from far away is refused');
    await stand(B, 40); await wait(800);

    // ---- a player shop
    await A.ev(() => { PANEL_ACTS.vendsetup(); const i = P.inv.findIndex(e => e.id === 'red'); PANEL_ACTS.vendPick(i); document.getElementById('vqE').value = 2; document.getElementById('vpE').value = 10;
      document.getElementById('vTitle').value = 'Cheap tonics'; PANEL_ACTS.vendList(i); PANEL_ACTS.vendOpen(); });
    await wait(1500);
    t.ok(await A.ev(() => !!TR.vend && P.sitting), 'opening a shop sits you down');
    t.ok(await B.ev(() => [...NET.others.values()].some(o => o.vd === 'Cheap tonics')), 'other players see the shop sign');
    await B.ev(() => soc('vendView', { peer: [...NET.others.keys()][0] })); await wait(1000);
    t.ok(await B.ev(() => panelKind === 'vendview' && /Cheap tonics/.test(panel.textContent)), 'clicking the shop shows its items and prices');
    // the seller's connection drops and comes back: the shop is open again and can be bought from
    await A.ev(() => SOCK.io.engine.close()); await wait(9000);
    t.ok(await A.ev(() => !!TR.vend && !TR.again && SOCK.connected), 'after a dropped connection the shop opens again by itself');
    await B.ev(() => { closePanel(); TR.view = null; const o = [...NET.others.entries()].find(([, o]) => o.vd); if (o) soc('vendView', { peer: o[0] }); }); await wait(1200);
    t.ok(await B.ev(() => panelKind === 'vendview' && !!TR.view && TR.view.items.length === 1 && TR.view.items[0].e.n === 2), 'a buyer sees the same goods, not "That shop is closed"');
    // the owner changes the price and the amount while a buyer is looking
    const e0 = await A.ev(() => { const o = { bag: invFind('red') ? invFind('red').n : 0 }; openPanel('myshop'); PANEL_ACTS.vendEd(TR.vend.items[0].k); TR.ed.p = 25; TR.ed.n = 3; PANEL_ACTS.vendEdSave(); return o; }); await wait(2500);
    const e1 = await A.ev(() => ({ bag: invFind('red') ? invFind('red').n : 0, left: TR.vend.items[0].left, price: TR.vend.items[0].price, ed: !!TR.ed, form: !!panel.querySelector('.vsform') }));
    t.ok(e1.bag === e0.bag - 1 && e1.left === 3 && e1.price === 25 && !e1.ed && !e1.form, 'the owner sets a new price and adds one from the bag, the shop stays open ' + JSON.stringify([e0, e1]));
    const g1 = await B.ev(() => P.gold); await B.ev(() => PANEL_ACTS.vendBuy(TR.view.items[0].k)); await wait(1200);
    t.ok(await B.ev(g => P.gold === g && TR.view.items[0].price === 25 && TR.view.items[0].e.n === 3, g1), 'a buyer looking at the old price is not charged: the new price is shown first');
    await A.ev(() => { PANEL_ACTS.vendEd(TR.vend.items[0].k); TR.ed.p = 10; TR.ed.n = 2; PANEL_ACTS.vendEdSave(); }); await wait(2500);
    t.ok(await A.ev(b => invFind('red').n === b && TR.vend.items[0].left === 2, e0.bag), 'fewer on sale: the rest goes back to the bag');
    await B.ev(() => { const o = [...NET.others.entries()].find(([, o]) => o.vd); soc('vendView', { peer: o[0] }); }); await wait(1000);
    await A.ev(() => { openPanel('myshop'); PANEL_ACTS.shopRename('go'); document.getElementById('vsTitle').value = 'Best tonics'; PANEL_ACTS.shopRename('ok'); }); await wait(1500);
    await B.ev(() => { const o = [...NET.others.entries()].find(([, o]) => o.vd); window.__sign = o && o[1].vd; soc('vendView', { peer: o[0] }); }); await wait(1000);
    t.ok(await B.ev(() => window.__sign === 'Best tonics' && TR.view.title === 'Best tonics'), 'the shop gets a new name on its sign and in its window, and stays open');
    await A.ev(() => { window.__rang = 0; const s = sfx; sfx = function (n) { if (n === 'sale') window.__rang++; return s.apply(this, arguments); }; });
    const b1 = await B.ev(() => ({ gold: P.gold, red: invFind('red').n }));
    await B.ev(() => PANEL_ACTS.vendBuy(TR.view.items[0].k)); await wait(1200);
    t.ok(await B.ev(b => P.gold === b.gold - 10 && invFind('red').n === b.red + 1, b1), 'buying 1 costs 10 gold and adds it to the bag');
    t.ok(await A.ev(() => { const c = document.getElementById('gotCard'); return window.__rang === 1 && c && c.classList.contains('sold') && /10/.test(c.textContent) && /Beta/.test(c.textContent); }), 'the seller hears the sale and sees what was sold, for how much and to whom');
    t.ok(await A.ev(g => TR.vend && TR.vend.items[0].left === 1 && (document.getElementById('log').textContent.includes('Sold 1× Red Tonic to Beta')), g0.a.gold), 'the seller is told and paid');
    await B.ev(() => PANEL_ACTS.vendBuy(TR.view.items[0].k)); await wait(1200);
    t.ok(await A.ev(() => !TR.vend) && (await log(A)).includes('Your shop sold out.'), 'selling the last item closes the shop');

    // ---- standing up closes a shop and returns unsold items
    const s0 = await A.ev(() => invFind('scroll').n);
    await A.ev(() => { PANEL_ACTS.vendsetup(); const i = P.inv.findIndex(e => e.id === 'scroll'); PANEL_ACTS.vendPick(i); document.getElementById('vpE').value = 99; PANEL_ACTS.vendList(i); PANEL_ACTS.vendOpen(); });
    await wait(1200);
    // one more thing goes on sale while the shop is open
    const a0 = await A.ev(() => { giveItem('blue', 5); openPanel('myshop'); PANEL_ACTS.shopAdd('go'); const n = invFind('blue').n; PANEL_ACTS.shopAdd(P.inv.indexOf(invFind('blue'))); TR.add.p = 33; TR.add.n = 2; PANEL_ACTS.shopAdd('ok'); return n; }); await wait(2500);
    await B.ev(() => { const o = [...NET.others.entries()].find(([, o]) => o.vd); soc('vendView', { peer: o[0] }); }); await wait(1000);
    t.ok(await A.ev(n => TR.vend && TR.vend.items.length === 2 && invFind('blue').n === n - 2 && !TR.add, a0) && await B.ev(() => TR.view.items.some(x => x.e.id === 'blue' && x.e.n === 2 && x.price === 33)), 'a new thing goes on sale while the shop stays open, and buyers see it');
    const c0 = await B.ev(() => ({ g: P.gold, n: (invFind('blue') || { n: 0 }).n })); await B.ev(() => PANEL_ACTS.vendBuy(TR.view.items.find(x => x.e.id === 'blue').k)); await wait(1500);
    t.ok(await B.ev(c => P.gold === c.g - 33 && invFind('blue').n === c.n + 1, c0) && await A.ev(() => TR.vend.items[1].left === 1), 'and it can be bought');
    await A.ev(() => { PANEL_ACTS.vendEd(TR.vend.items[1].k); PANEL_ACTS.vendEdOff(); }); await wait(2500);
    await A.ev(() => { TR.vend.items[0].e.n; PANEL_ACTS.vendEd(TR.vend.items[0].k); PANEL_ACTS.vendEdOff(); }); await wait(2500);
    t.ok(await A.ev(s => !TR.vend && invFind('scroll').n === s, s0), 'taking the last thing off sale returns it and closes the shop');
    await A.ev(() => { PANEL_ACTS.vendsetup(); const i = P.inv.findIndex(e => e.id === 'scroll'); PANEL_ACTS.vendPick(i); document.getElementById('vpE').value = 99; PANEL_ACTS.vendList(i); PANEL_ACTS.vendOpen(); });
    await wait(1500);
    await A.ev(() => { P.sitting = false; }); await wait(800);
    t.ok(await A.ev(s => !TR.vend && invFind('scroll').n === s, s0), 'standing up closes the shop and returns unsold items');
    t.ok(A.page.errors.length === 0 && B.page.errors.length === 0, 'no script errors' + [...A.page.errors, ...B.page.errors].map(e => ': ' + e).join(''));
  } finally { await A.close(); await B.close(); }
};
