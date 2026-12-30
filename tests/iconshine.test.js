// v2.3.813: every item picture through the finish: none empty, none cut off, all different; the PNG is the same picture
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Icon', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(async () => { const out = { on: ISH.on, empty: [], small: [], same: [], n: 0 }, seen = new Map();
      for (const id in ITEMS) { if (ITEMS[id].type === 'sigil') continue; out.n++; const c = itemIconCanvas(id), d = c.getContext('2d').getImageData(0, 0, 64, 64).data; let n = 0, h = 0, x0 = 64, x1 = 0, y0 = 64, y1 = 0;
        for (let i = 0; i < 4096; i++) { const a = d[i * 4 + 3]; if (a > 120) { n++; const x = i % 64, y = i >> 6; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } h = (h * 31 + d[i * 4] + d[i * 4 + 1] * 3 + a) | 0; }
        if (n < 90) out.empty.push(id); if (Math.max(x1 - x0, y1 - y0) < 40) out.small.push(id); if (seen.has(h)) out.same.push(id + '=' + seen.get(h)); seen.set(h, id); if (out.n % 60 === 0) await new Promise(r => setTimeout(r, 0)); }
      const im = new Image(); im.src = itemIconURL('sword'); await im.decode(); const a = document.createElement('canvas'); a.width = a.height = 64; const x = a.getContext('2d'); x.drawImage(im, 0, 0); const p = x.getImageData(0, 0, 64, 64).data, q = itemIconCanvas('sword').getContext('2d').getImageData(0, 0, 64, 64).data; out.png = im.width === 64 && p.every((v, i) => q[(i | 3)] < 40 || Math.abs(v - q[i]) < 8);
      return out; });
    t.ok(r.on && r.n > 600, 'the finish is on for ' + r.n + ' items');
    t.ok(!r.empty.length, 'no empty picture ' + r.empty.slice(0, 8)); t.ok(!r.small.length, 'none is tiny in its box ' + r.small.slice(0, 8)); t.ok(!r.same.length, 'no two items share a picture ' + r.same.slice(0, 8));
    t.ok(r.png, 'the picture file is the picture that was drawn');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
