// v2.3.714: the world map opens a bit further out; two fingers, + / − buttons, mouse wheel and mouse drag zoom and move it
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  for (const [name, w, h, mobile] of [['phone', 412, 900, true], ['sideways', 844, 390, true], ['computer', 1366, 768, false]]) {
    const p = await player('Zoom' + name, newRoom(), { server: 'http://127.0.0.1:9', mobile });
    try {
      await p.page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
      const a = await p.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); if (!P) { document.getElementById('nameIn').value = 'Zoomer'; document.getElementById('newBtn').click(); await w(2500); } P.tut = 'done'; hurtPlayer = () => {}; if (zoneId !== 'town') enterZone('town'); P.visited = ZONE_ORDER.slice(0, 30).concat('capital');
        localStorage.removeItem(MZ.key); MZ.z = 0; closePanel(); await w(700); openPanel('warp'); await w(500); const sc = mzBox(), r = sc.getBoundingClientRect(), b = panel.querySelectorAll('.mzbtn button');
        return { z: mzZ(), x: r.left + r.width / 2, y: r.top + r.height / 2, n: b.length, size: b[0].getBoundingClientRect().width }; });
      t.ok(a.z < 1 && a.n === 2 && a.size >= 40, `${name}: the map opens further out, with + and − buttons (${JSON.stringify(a)})`);
      const st = () => p.ev(() => { const s = mzBox(); return { z: mzZ(), l: s.scrollLeft, t: s.scrollTop, sel: WSMAP.sel, w: s.scrollWidth, cw: s.clientWidth, kind: panelKind }; });
      if (mobile) {
        const c = await p.page.createCDPSession(), T = (type, d) => c.send('Input.dispatchTouchEvent', { type, touchPoints: d == null ? [] : [{ x: a.x - d, y: a.y, id: 1 }, { x: a.x + d, y: a.y, id: 2 }] });
        const s0 = await st(); await T('touchStart', 40); for (const d of [50, 60, 70]) await T('touchMove', d); await T('touchEnd'); await new Promise(r => setTimeout(r, 500));
        const s1 = await st(); t.ok(s1.z > s0.z * 1.3 && s1.sel === s0.sel && s1.kind === 'warp', `${name}: spreading two fingers zooms in and picks nothing (${s0.z} -> ${s1.z})`);
        await T('touchStart', 90); for (const d of [70, 50, 25]) await T('touchMove', d); await T('touchEnd'); await new Promise(r => setTimeout(r, 500));
        const s2 = await st(); t.ok(s2.z < s1.z * .7, `${name}: pinching zooms out (${s1.z} -> ${s2.z})`);
      } else {
        const s0 = await st(); await p.page.mouse.move(a.x, a.y); await p.page.mouse.wheel({ deltaY: -200 }); await new Promise(r => setTimeout(r, 200));
        const s1 = await st(); t.ok(s1.z > s0.z, `the mouse wheel zooms (${s0.z} -> ${s1.z})`);
        await p.page.mouse.down(); await p.page.mouse.move(a.x - 60, a.y - 30, { steps: 4 }); await p.page.mouse.up(); await new Promise(r => setTimeout(r, 200));
        const s2 = await st(); t.ok(s2.l > s1.l + 30 && s2.sel === s1.sel, `dragging with the mouse moves the map and picks nothing (${s1.l} -> ${s2.l})`);
      }
      // out as far as it goes, then a tap still picks the right place, and the zoom stays
      const q = await p.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), m = panel.querySelector('[data-mz="-1"]'); for (let i = 0; i < 9 && !m.disabled; i++) { m.click(); await w(30); } await w(400);
        const s = mzBox(), e = panel.querySelector('.wsmt[data-arg="willow"]') || panel.querySelectorAll('.wsmt')[5]; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect();
        return { off: panel.querySelector('[data-mz="-1"]').disabled, fits: s.scrollWidth <= s.clientWidth + 2 || s.scrollHeight <= s.clientHeight + 2, id: e.dataset.arg, x: r.left + r.width / 2, y: r.top + r.height * .45, z: mzZ(), saved: +localStorage.getItem(MZ.key) }; });
      t.ok(q.off && q.fits && Math.abs(q.saved - q.z) < .01, `${name}: − goes out until the world fits, and it is remembered (${JSON.stringify(q)})`);
      if (mobile) await p.page.touchscreen.tap(q.x, q.y); else await p.page.mouse.click(q.x, q.y);
      await new Promise(r => setTimeout(r, 900)); const e = await st();
      t.ok(e.sel === q.id && Math.abs(e.z - q.z) < .01, `${name}: a tap picks that place and keeps the zoom (${e.sel})`);
      t.ok(!p.page.errors.length, `${name}: no script errors ` + p.page.errors.slice(0, 2).join('|'));
    } finally { await p.close(); }
  }
};
