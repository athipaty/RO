// v2.3.725: the three carts have their own shapes, for you and for others, and the smith shows the real ones
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Carter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; P.cart = []; const O = ctx, sh = [], out = { err: 0, others: 0 };
      const shot = (tier, ld, th) => { const cv = document.createElement('canvas'); cv.width = cv.height = 200; const c = cv.getContext('2d'); cartLook(c, { ox: 100, oy: 130, th, rot: 1, w: 0, mv: true, tier, ld, hx: 130, hy: 120, t: 1 }); return [...c.getImageData(0, 0, 200, 200).data].filter((v, i) => i % 4 === 3).map(v => v > 200 ? 1 : 0); };
      const S = [1, 2, 3].map(k => shot(k, 1, -.4)), diff = (a, b) => { let n = 0, u = 0; a.forEach((v, i) => { if (v !== b[i]) n++; if (v || b[i]) u++; }); return +(n / u).toFixed(2); };
      out.d = [diff(S[0], S[1]), diff(S[1], S[2]), diff(S[0], S[2])];
      out.load = [1, 2, 3].map(k => [0, 1, 2, 3].map(l => { const cv = document.createElement('canvas'); cv.width = cv.height = 200; cartLook(cv.getContext('2d'), { ox: 100, oy: 130, th: .3, rot: 0, w: 0, mv: false, tier: k, ld: l, hx: 130, hy: 120, t: 1 }); return cv.toDataURL(); })).map(a => new Set(a).size);
      const seen = [], real = cartLook; cartLook = (c, o) => { seen.push(o.tier); return real(c, o); };
      for (const k of [1, 2, 3]) { P.cartTier = k; drawCart(P); drawCart(P); drawCart({ ...P, name: 'Other' + k, ct: 1, ctt: k }); }
      cartLook = real; out.seen = seen.join(); openPanel('smith'); PANEL_ACTS.smtab('cart'); await w(300);
      out.pics = [...panel.querySelectorAll('.ccpic')].map(c => c.width === 240 && c.getContext('2d').getImageData(0, 0, 240, 180).data.some(v => v)); closePanel(); return out; });
    t.ok(r.d.every(v => v > .3), 'the three outlines differ clearly ' + JSON.stringify(r.d));
    t.ok(r.load.every(n => n === 4), 'the load still shows how full each cart is ' + JSON.stringify(r.load));
    t.ok(r.seen === '1,1,2,2,3,3', 'you and other players see the right cart ' + r.seen);
    t.ok(r.pics.length === 3 && r.pics.every(Boolean), 'the smith shows all three real carts');
    const roll = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); let n = 0, f = 0; const real = cartLook, d3 = drawCart3d; cartLook = (c, o) => { n++; return real(c, o); }; drawCart3d = p => { f++; return d3(p); }; P.moving = false; await w(1500); cartLook = real; drawCart3d = d3; return { n, f }; });
    t.ok(roll.n >= 2 && roll.n <= 12, 'a standing cart is redrawn only a few times a second ' + JSON.stringify(roll));
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.slice(0, 2).join('|'));
  } finally { await g.close(); }
};
