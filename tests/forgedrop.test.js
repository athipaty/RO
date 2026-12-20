// (v2.3.564) Anvil Drop, Meteor Hammer and Forge Fire are redrawn (js/forgedrop.js): shaded metal, squash and sink; lower, softer flames (v2.3.565: the Hammer Quake maul and the Cart Crash cart too)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Fdrop', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => {
      const c = document.createElement('canvas'); c.width = 240; c.height = 320; const gg = c.getContext('2d', { willReadFrequently: true });
      const shot = (k, a, on, lite) => { FGD_ON = on; window.LITE = lite; gg.setTransform(1, 0, 0, 1, 0, 0); gg.clearRect(0, 0, 240, 320); gg.setTransform(1, 0, 0, 1, 120, 290);
        const main = ctx; ctx = gg; let err = null; try { gg.save(); FXK[k]({ x: 0, y: 0, h: 14, dur: k === 'fmHammer' ? 1 : k === 'fg2Forge' ? 1.5 : k === 'rs2Quake' ? 1.3 : .9 }, a); gg.restore(); } catch (e) { err = e.message; } finally { ctx = main; FGD_ON = true; window.LITE = false; }
        return { err, d: gg.getImageData(0, 0, 240, 320).data }; };
      const top = d => { for (let y = 0; y < 320; y++) for (let x = 0; x < 240; x++) if (d[(y * 240 + x) * 4 + 3] > 40) return 290 - y; return 0; };
      const out = { errs: [] };
      for (const k of ['fgDrop', 'fmHammer', 'fgFlames', 'fg2Forge', 'rs2Quake', 'cbCart', 'cb2Crash']) for (const a of [0, .1, .2, .3, .45, .6, .8, .99]) for (const lite of [false, true]) { const s = shot(k, a, true, lite); if (s.err) out.errs.push(k + a + s.err); }
      const diff = (k, a) => { const x = shot(k, a, true, false).d, y = shot(k, a, false, false).d; let n = 0; for (let i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 3] - y[i + 3]) > 60) n++; return n; };
      out.anvil = diff('fgDrop', .15); out.hammer = diff('fmHammer', .08); out.maul = diff('rs2Quake', .1); out.cart = diff('cbCart', .2); out.bits = diff('cb2Crash', .45);
      out.fireNew = top(shot('fg2Forge', .4, true, false).d); out.fireOld = top(shot('fg2Forge', .4, false, false).d);
      return out; });
    t.ok(r.errs.length === 0, 'every new drawing runs without errors, Lite mode too ' + r.errs.join(';'));
    t.ok(r.anvil > 200 && r.hammer > 200 && r.maul > 200, 'the anvil, the Meteor Hammer and the Hammer Quake maul have their new look ' + r.anvil + ',' + r.hammer + ',' + r.maul); t.ok(r.cart > 200 && r.bits > 30, 'the Cart Crash cart and its flying crates have their new look ' + r.cart + ',' + r.bits);
    t.ok(r.fireNew > 0 && r.fireNew < r.fireOld * .8, 'Forge Fire flames are lower than before ' + r.fireNew + ' < ' + r.fireOld);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
