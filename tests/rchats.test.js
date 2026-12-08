// v2.3.143: every map-set head shows on the hero (they had a bag picture but nothing on the character)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('RcHat', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      await new Promise(r => setTimeout(r, 800));
      const cv = document.createElement('canvas'); cv.width = cv.height = 80; const g = cv.getContext('2d'), old = ctx, miss = [], pics = new Set();
      const heads = Object.keys(ITEMS).filter(id => ITEMS[id].type === 'head');
      for (const id of heads) { g.clearRect(0, 0, 80, 80); ctx = g; try { drawHat(id, 40, 50, 1); } catch (e) { miss.push(id + ':' + e.message); } ctx = old;
        const d = g.getImageData(0, 0, 80, 80).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++; if (n < 20) miss.push(id);
        if (/^rc_/.test(id)) pics.add(cv.toDataURL()); }
      return { n: heads.length, miss, rc: heads.filter(id => /^rc_/.test(id)).length, pics: pics.size };
    });
    t.ok(r.miss.length === 0, `every head item (${r.n}) is drawn on the hero (missing: ${r.miss.join(' ') || 'none'})`);
    t.ok(r.rc === 35 && r.pics === 35, `the 35 map-set heads each look different on the hero (${r.pics})`);
  } finally { await A.close(); }
};
