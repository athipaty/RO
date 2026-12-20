// (v2.3.558) the hooded ghosts each carry a mark of their own, and the small flyers are drawn big enough to read
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Ghosts', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => {
      const c = document.createElement('canvas'); c.width = c.height = 200; const gg = c.getContext('2d', { willReadFrequently: true });
      const draw = (id, marks) => { const d = MOBS[id], keep = GM[id]; if (!marks) GM[id] = {}; gg.setTransform(1, 0, 0, 1, 0, 0); gg.clearRect(0, 0, 200, 200); gg.setTransform(2, 0, 0, 2, 100, 180);
        const main = ctx, n0 = now; ctx = gg; now = 3.3; try { drawMob({ d, x: 0, y: 0, face: 1, ph: 0, hp: d.hp, dead: false, hitF: -9, lunge: 0, kbT: 0, state: 'idle', moving: false, slowUntil: 0, id: 1 }); } finally { ctx = main; now = n0; GM[id] = keep; }
        return gg.getImageData(0, 0, 200, 200).data; };
      const out = {};
      for (const id of ['deepshade', 'barrowshade', 'ashwraith', 'ashrevenant']) { const a = draw(id, true), b = draw(id, false); let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 3] - b[i + 3]) > 60) n++; out[id] = n; }
      out.k = ['orchardbee', 'galemoth', 'prismmoth', 'seagull', 'cragkestrel'].map(id => MA_K[id]);
      return out; });
    t.ok(['deepshade', 'barrowshade', 'ashwraith', 'ashrevenant'].every(id => r[id] > 80), 'each hooded ghost draws its own mark (motes, crown and chain, ember cracks, miner\'s helmet and lamp) ' + JSON.stringify(r));
    t.ok(r.k.every(k => k >= 1.8), 'the small flyers are drawn bigger (picture only) ' + r.k.join(','));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
