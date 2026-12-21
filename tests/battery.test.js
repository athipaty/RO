// v2.3.124 battery saver on phones: at most 60 frames a second, 30 while nothing is going on, straight back to 60 on a
// touch; the game clock runs at real speed either way; phones draw the world at 1.5x; UI timers rest in the background
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Battery', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const rate = () => g.ev(() => new Promise(res => { const r0 = PWR.runs, n0 = now, t0 = performance.now();
      setTimeout(() => { const s = (performance.now() - t0) / 1000; res({ fps: Math.round((PWR.runs - r0) / s), clock: +((now - n0) / s).toFixed(2), idle: PWR.idle }); }, 1500); }));
    // let the start-up work (pictures made for the first time) finish first: it is not what this test measures
    await wait(3000);
    await g.ev(() => { window.__pwrForce = 'off'; }); const full = await rate();
    // a phone, standing still in town with nothing going on
    await g.ev(() => { window.__pwrForce = 'phone'; P.target = null; P.auto = false; P.path = []; fx.length = 0; texts.length = 0;
      mobs.length = 0; PWR.lastInput = performance.now() - 5000; PWR.lastMove = 0; });
    await wait(1500); const idle = await rate();
    t.ok(idle.idle && idle.fps >= 24 && idle.fps <= 36, `idle on a phone it draws about 30 a second (${idle.fps}, full speed was ${full.fps})`);
    t.ok(Math.abs(idle.clock - 1) < .1 && Math.abs(full.clock - 1) < .1, `the game clock runs at real speed (${idle.clock}, ${full.clock})`);
    // a touch brings 60 back at once, and walking keeps it
    const woke = await g.ev(() => { document.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); return PWR.idle; });
    t.ok(woke === false, 'a touch ends the slow mode straight away');
    const tick = setInterval(() => g.ev(() => document.dispatchEvent(new PointerEvent('pointermove', { bubbles: true }))).catch(() => {}), 300);
    const act = await rate(); clearInterval(tick);
    t.ok(!act.idle && act.fps >= 50, `while playing it draws at full speed (${act.fps})`);
    // a fight: no slow mode even without touches
    const fight = await g.ev(() => new Promise(res => { PWR.lastInput = performance.now() - 5000; fx.push({ k: 'spark', x: P.x, y: P.y, t0: now, dur: 9, r: 0 }); setTimeout(() => { const i = PWR.idle; fx.length = 0; res(i); }, 400); }));
    t.ok(fight === false, 'with effects on screen it never slows down');
    // (v2.3.640) auto-hunt left alone for 20 s slows to 30 too, even mid-fight; any touch brings 60 back
    const afk = await g.ev(() => new Promise(res => { P.auto = true; fx.push({ k: 'spark', x: P.x, y: P.y, t0: now, dur: 9, r: 0 });
      PWR.lastInput = performance.now() - 5000; setTimeout(() => { const early = PWR.idle; PWR.lastInput = performance.now() - 25000;
        setTimeout(() => { const late = PWR.idle; document.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); const woke = PWR.idle;
          P.auto = false; fx.length = 0; res({ early, late, woke }); }, 300); }, 300); }));
    t.ok(afk.early === false && afk.late === true && afk.woke === false, 'auto-hunt alone for 20 s draws 30 a second, a touch gives 60 again ' + JSON.stringify(afk));
    // 1.5x on phones, full quality for name pictures
    const dpr = await g.ev(() => { Object.defineProperty(window, 'devicePixelRatio', { get: () => 3, configurable: true }); const o = window.PWR_DPR; window.PWR_DPR = 1.5;
      const r = { world: bsMaxDPR(), pics: bsMaxDPR(true) }; window.PWR_DPR = o; delete window.devicePixelRatio; return r; });
    t.ok(dpr.world === 1.5 && dpr.pics === 2, 'phones draw the world at 1.5x, pictures of names at 2x ' + JSON.stringify(dpr));
    // background: UI timers rest, connection timers keep going
    const bg = await g.ev(() => new Promise(res => { let ui = 0, net = 0; const a = setInterval(() => { ui++; }, 50), b = setInterval(function () { if (typeof SOCK !== 'undefined') net++; else net++; }, 50);
      Object.defineProperty(document, 'hidden', { get: () => true, configurable: true });
      setTimeout(() => { delete document.hidden; clearInterval(a); clearInterval(b); res({ ui, net }); }, 400); }));
    t.ok(bg.ui === 0 && bg.net > 3, 'in the background UI timers rest and connection timers keep running ' + JSON.stringify(bg));
    // Settings > Battery saver: shown on phones, on by default; off gives full speed and is remembered
    const sw = await g.ev(async () => { window.PWR_PHONE = true; openPanel('settings'); await new Promise(r => setTimeout(r, 200));
      const b = () => document.querySelector('[data-act="setbattery"]'); const was = b() && b().classList.contains('on');
      b().click(); await new Promise(r => setTimeout(r, 200)); const off = { on: b().classList.contains('on'), saved: JSON.parse(localStorage.getItem(SET_KEY)).battery, pwr: pwrOn(), dpr: window.PWR_DPR };
      PWR.lastInput = performance.now() - 5000; const r0 = PWR.runs; await new Promise(r => setTimeout(r, 1000)); off.fps = PWR.runs - r0;
      await new Promise(r => setTimeout(r, 1300)); b().click(); await new Promise(r => setTimeout(r, 200));
      return { was, off, back: b().classList.contains('on') && pwrOn() && window.PWR_DPR === 1.5 }; });
    t.ok(sw.was && !sw.off.on && sw.off.saved === false && !sw.off.pwr && sw.off.dpr === 2 && sw.off.fps >= 40, 'the Battery saver switch turns it off: full speed and sharpness, saved ' + JSON.stringify(sw.off));
    t.ok(sw.back, 'and on again');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
