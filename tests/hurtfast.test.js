// v2.3.150: the red flash when you are hit no longer uses a canvas filter (very slow on phones, and with 10+ monsters
// hitting you it was on nearly every frame)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('HurtFast', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      await new Promise(r => setTimeout(r, 600)); P.tut = 'done';
      const c = document.createElement('canvas'); c.width = 300; c.height = 300; const g = c.getContext('2d'), old = ctx; let filters = 0;
      const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'filter');
      Object.defineProperty(CanvasRenderingContext2D.prototype, 'filter', { configurable: true, get() { return d.get.call(this); }, set(v) { if (v && v !== 'none') filters++; d.set.call(this, v); } });
      const red = hurt => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 300, 300); g.setTransform(2, 0, 0, 2, -P.x * 2 + 150, -P.y * 2 + 220); P.hurtT = hurt ? now - .03 : -99;
        ctx = g; try { drawPlayer(P, P.eq.weapon && P.eq.weapon.id); } finally { ctx = old; }
        const px = g.getImageData(0, 0, 300, 300).data; let rs = 0, gs = 0, n = 0; for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200) { rs += px[i]; gs += px[i + 1]; n++; } return { n, r: rs / n, g: gs / n }; };
      const a = red(false), b = red(true); P.hurtT = -99;
      Object.defineProperty(CanvasRenderingContext2D.prototype, 'filter', d);
      return { filters, a, b };
    });
    t.ok(r.filters === 0, `drawing a hit hero sets no canvas filter (${r.filters})`);
    t.ok(r.b.n > r.a.n * .6 && r.b.r - r.b.g > r.a.r - r.a.g + 20, `the hit hero still flashes red (red−green ${Math.round(r.a.r - r.a.g)} → ${Math.round(r.b.r - r.b.g)})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
