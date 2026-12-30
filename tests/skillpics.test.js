// (v2.3.668) every skill a job can learn has its own drawn picture
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Pics', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { const ids = [...new Set(Object.values(CLASSES).flatMap(C => [...(C.own || []), ...(C.skills || [])]))].filter(i => SKILLS[i]);
      const miss = ids.filter(i => !Object.hasOwn(SKART, i)), bad = [], seen = new Map(), dup = []; let ms = 0, worst = 0;
      for (const id in SKART) { if (!SKILLS[id]) { bad.push(id + ' is no skill'); continue; }
        const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(2, 2);
        const t0 = performance.now(); try { skartDraw(x, id); } catch (e) { bad.push(id + ': ' + e.message); } const d = performance.now() - t0; ms += d; worst = Math.max(worst, d);
        if (x.globalAlpha !== 1) bad.push(id + ' leaves the brush changed');
        const u = c.toDataURL(); if (seen.has(u)) dup.push(id + '=' + seen.get(u)); seen.set(u, id); }
      const im = new Image(); im.src = skillIconURL('cleave'); await im.decode();
      const old = skillIconURL(Object.keys(SKILLS).find(i => !Object.hasOwn(SKART, i)));
      return { n: ids.length, miss, bad, dup, avg: +(ms / Object.keys(SKART).length).toFixed(2), worst: +worst.toFixed(1), w: im.width, old: /^(data:image|blob:)/.test(old) }; });
    t.ok(r.n > 100 && !r.miss.length, 'all ' + r.n + ' job skills have a picture ' + r.miss.join());
    t.ok(!r.bad.length, 'they all draw ' + r.bad.join('; '));
    t.ok(!r.dup.length, 'no two are the same ' + r.dup.join());
    t.ok(r.w === 128 && r.old, 'sharp (128 px), and a skill without one keeps its old badge');
    t.ok(r.avg < 25, 'quick to draw: ' + r.avg + ' ms each, slowest ' + r.worst);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
