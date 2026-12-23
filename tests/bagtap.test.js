// v2.3.664: one tap on an item opens its card and it stays open, also when the phone never said an earlier finger was lifted
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Tapper', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1000);
    await g.page.setViewport({ width: 390, height: 780, deviceScaleFactor: 1 }); await wait(600); // a phone held upright: the tile stays under the finger when the card opens
    await g.page.addStyleTag({ content: '#fullAsk{display:none!important}' }); // the one-time full screen question must not catch a tap
    await g.ev(() => { achCheck = () => {}; P.tut = 'done'; hurtPlayer = () => {}; P.inv.length = 0; giveItem('sap', 2); giveItem('pelt', 3); invTab = 'etc'; INVC.e = null; openPanel('items'); window.__n = 0; const o = PANEL_ACTS.invopen; PANEL_ACTS.invopen = function () { __n++; return o.apply(this, arguments); }; });
    await wait(500);
    const cdp = await g.page.createCDPSession();
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    const at = sel => g.ev(s => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, sel);
    const down = pts => cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts }), up = pts => cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: pts || [] });
    const tap = async (p, gap = 350) => { await down([{ ...p, id: 1 }]); await wait(50); await up(); await wait(gap); };
    const state = () => g.ev(() => ({ n: __n, open: !!panel.querySelector('.invcard') }));
    const reset = () => g.ev(() => { __n = 0; INVC.e = null; refreshPanel(); });
    const tile = () => at('#panel .stile.bag');
    await tap(await tile()); let r = await state();
    t.ok(r.n === 1 && r.open, 'a normal tap opens the card ' + JSON.stringify(r));
    // a finger the phone never reported as lifted (a call, a swipe from the edge, another app)
    const ghost = () => g.ev(() => document.body.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 987, pointerType: 'touch', bubbles: true, clientX: 5, clientY: 5 })));
    await wait(700); await reset(); await ghost(); await tap(await tile()); r = await state();
    t.ok(r.n === 1 && r.open, 'after a lost finger one tap is still one tap, and the card stays open ' + JSON.stringify(r));
    t.ok(await g.ev(() => TT.down.size) === 0, 'the lost finger is forgotten');
    // a phone that sends its own click to the redrawn tile as well: still one press
    await wait(700); await reset(); r = await g.ev(async () => { const c = () => { const q = panel.querySelector('.stile.bag').getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, p = c(), el = document.elementFromPoint(p.x, p.y), ev = (k, id) => el.dispatchEvent(new PointerEvent(k, { pointerId: id, pointerType: 'touch', bubbles: true, clientX: p.x, clientY: p.y }));
      document.body.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 986, pointerType: 'touch', bubbles: true, clientX: 5, clientY: 5 })); ev('pointerdown', 988); ev('pointerup', 988); await new Promise(r => setTimeout(r, 80)); return { n: __n, p }; });
    const cdp2 = r.p; await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await g.page.mouse.click(cdp2.x, cdp2.y); await wait(100); const r2 = await state(); await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    t.ok(r.n === 1 && r2.n === 1 && r2.open, "the game's press and the phone's click on the redrawn tile count once " + JSON.stringify([r.n, r2]));
    // impatient taps
    await g.ev(() => window.dispatchEvent(new Event('blur'))); await wait(700); await reset(); for (let i = 0; i < 4; i++) await tap(await tile(), 120); r = await state();
    t.ok(r.open, 'four quick taps leave the card open ' + JSON.stringify(r));
    await wait(900); await tap(await tile()); r = await state(); t.ok(!r.open, 'a calm second tap still closes it');
    await wait(900); await tap(await tile()); await tap(await at('#panel .invx')); r = await state(); t.ok(!r.open, 'the ✕ closes it at once ' + JSON.stringify(r));
    // the reason twothumb.js exists: a second finger's tap while the first one holds
    await wait(700); await reset(); const b = await tile(), a = { x: 200, y: 770 }; await down([{ ...a, id: 1 }]); await wait(60); await down([{ ...a, id: 1 }, { ...b, id: 2 }]); await wait(50); await up([{ ...b, id: 2 }]); await wait(300); r = await state(); await up([{ ...a, id: 1 }]);
    t.ok(r.n === 1 && r.open, 'with one thumb held down, the other thumb\'s tap works, once ' + JSON.stringify(r));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
