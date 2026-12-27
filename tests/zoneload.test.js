// (v2.3.744) a loading page between maps on devices where the change is slow
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Loader', newRoom(), { server: 'http://127.0.0.1:9' });
  const gone = () => g.page.waitForFunction(() => !ZL.on && !ZL.busy && document.getElementById('zoneLoad').hidden, { timeout: 15000 });
  try {
    await g.page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
    await g.ev(() => { P.tut = 'done'; P.lv = 60; P.gold = 1e6; P.visited = Object.keys(ZONES); P.pet = null; enterZone('meadow', 'town'); });
    await wait(3000);
    // walk onto a gate, slow device
    const a = await g.ev(async () => { ZL.ms = { cold: 3000, warm: 3000 }; const pt = Z.portals.find(p => p.to !== 'town') || Z.portals[0], ez = enterZone; window.__up = null;
      enterZone = function () { window.__up = { on: ZL.on, shown: !!ZL.el && !ZL.el.hidden && getComputedStyle(ZL.el).display !== 'none', name: ZL.el && ZL.el.querySelector('b').textContent }; enterZone = ez; return ez.apply(this, arguments); };
      P.portalLock = 0; P.target = null; P._goal = null; P.path = []; P.x = pt.x; P.y = pt.y; const c = P.hp, t0 = Date.now(); while (zoneId === 'meadow' && Date.now() - t0 < 9000) await new Promise(r => setTimeout(r, 20)); return { to: pt.to, z: zoneId, up: window.__up, name: ZONES[pt.to].name }; });
    t.ok(a.z === a.to && a.up && a.up.on && a.up.shown && a.up.name === a.name, 'a gate: the page with the place\'s name is up before the work starts ' + JSON.stringify(a));
    await gone(); t.ok(true, 'and it goes away by itself');
    const b = await g.ev(async () => { const x = P.x; const n = now; let k = 0; zlShow('woods'); const up = netTick; netTick = function () { k++; return up.apply(this, arguments); }; await new Promise(r => setTimeout(r, 400)); const held = k; zlHide(); await new Promise(r => setTimeout(r, 400)); netTick = up; return [held, k > 0]; });
    t.ok(b[0] === 0 && b[1], 'the world waits behind the page, and goes on after ' + b);
    // quick device: nothing in between
    const c = await g.ev(async () => { ZL.ms = { cold: 100, warm: 100 }; const from = zoneId; zoneGo('woods', () => enterZone('woods', from), true); return [zoneId, ZL.on]; });
    t.ok(c[0] === 'woods' && !c[1], 'a quick device goes straight through ' + c); await wait(2800);
    // a real tap on a Waystation trip: paid once even with two quick taps
    const xy = await g.ev(() => { ZL.ms = { cold: 3000, warm: 3000 }; const d = document.createElement('button'); d.id = 'zlT'; d.style.cssText = 'position:fixed;left:100px;top:300px;width:160px;height:80px;z-index:9999'; d.dataset.act = 'warp'; d.dataset.arg = 'meadow'; panel.hidden = false; openPanel('inv'); panel.appendChild(d); const r = d.getBoundingClientRect(); window.__g = P.gold; window.__c = warpFare('meadow'); return [r.x + 40, r.y + 30]; });
    await g.page.mouse.click(xy[0], xy[1]); await g.page.mouse.click(xy[0], xy[1]);
    await g.page.waitForFunction(() => zoneId === 'meadow', { timeout: 9000 }); await gone();
    const d = await g.ev(() => [window.__g - P.gold, window.__c]); t.ok(d[0] === d[1], 'a trip by tap: paid once with two quick taps ' + d);
    const e = await g.ev(async () => { const go = f => { ZL.busy = false; zoneGo('woods', f, true); }; go(() => { }); await new Promise(r => setTimeout(r, 900)); const x = ZL.on; go(() => enterZone('woods')); enterZone('town'); await new Promise(r => setTimeout(r, 900)); return [x, zoneId, +(JSON.parse(localStorage.getItem('sh_zl')) || {}).cold > 0]; });
    await gone(); t.ok(!e[0] && e[1] === 'town' && e[2], 'a trip that did not happen never leaves the page up; moved elsewhere meanwhile: that place wins ' + e);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
