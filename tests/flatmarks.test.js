// (v2.3.559) the long, low monsters each get something of their own (slime, lights, swamp water, lava) and are drawn bigger
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Flats', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => {
      const c = document.createElement('canvas'); c.width = c.height = 200; const gg = c.getContext('2d', { willReadFrequently: true });
      const draw = (id, marks) => { const d = MOBS[id], keep = FM[id]; if (!marks) FM[id] = {}; gg.setTransform(1, 0, 0, 1, 0, 0); gg.clearRect(0, 0, 200, 200); gg.setTransform(2, 0, 0, 2, 100, 180);
        const main = ctx, n0 = now; ctx = gg; now = 3.3; try { drawMob({ d, x: 0, y: 0, face: 1, ph: 0, hp: d.hp, dead: false, hitF: -9, lunge: 0, kbT: 0, state: 'idle', moving: false, slowUntil: 0, id: 1 }); } finally { ctx = main; now = n0; FM[id] = keep; }
        return gg.getImageData(0, 0, 200, 200).data; };
      const out = {};
      for (const id of ['marshleech', 'grottoeel2', 'fenlurker', 'basaltcrawler']) { const a = draw(id, true), b = draw(id, false); let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 3] - b[i + 3]) > 60) n++; out[id] = n; }
      out.k = ['marshleech', 'grottoeel2', 'fenlurker', 'basaltcrawler'].map(id => MA_K[id]);
      return out; });
    t.ok(['marshleech', 'grottoeel2', 'fenlurker', 'basaltcrawler'].every(id => r[id] > 80), 'each long monster draws its own extra (slime trail, light pulse and bubbles, swamp water, lava seams) ' + JSON.stringify(r));
    t.ok(r.k.every(k => k >= 1.45), 'the long monsters are drawn bigger (picture only) ' + r.k.join(','));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
