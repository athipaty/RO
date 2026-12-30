// Measures where each town building's picture is really painted and writes the numbers into js/archi.js (bldBox.t).
// Run it after changing a building's shape:  node tools/bldboxes.js
const fs = require('fs'), path = require('path');
process.env.GAME_URL = 'file://' + path.join(__dirname, '..', 'index.html'); process.env.NO_WEB = '1';
const { player, newRoom, wait } = require('../tests/helpers');
(async () => {
  const g = await player('Boxes', newRoom(), { server: 'http://127.0.0.1:9' }); await wait(600);
  const t = await g.ev(async () => { const out = {}, M = 6; window.__bldFull = true;
    for (const z of ['town', 'capital']) { enterZone(z); await new Promise(r => setTimeout(r, 300));
      const main = ctx, on = cbOnScreen; cbOnScreen = () => true; const sink = document.createElement('canvas'); sink.width = sink.height = 8;
      for (const b of Z.buildings) { bldCacheClear(); ctx = sink.getContext('2d'); try { drawBuilding(b); } finally { ctx = main; }
        const e = [...BLD_CACHE.map.values()][0]; if (!e) continue; const W = e.c.width, H = e.c.height, d = e.c.getContext('2d').getImageData(0, 0, W, H).data, k = e.w / W, o = proj(b.x * TILE, b.y * TILE);
        let x0 = W, y0 = H, x1 = -1, y1 = -1; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x || y) && d[(y * W + x) * 4 + 3] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const q = [Math.floor(e.x + x0 * k - o.x) - M, Math.floor(e.y + y0 * k - o.y) - M, Math.ceil(e.x + x1 * k - o.x) + M, Math.ceil(e.y + y1 * k - o.y) + M], key = bldBoxKey(b), p = out[key];
        out[key] = p ? [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[2], q[2]), Math.max(p[3], q[3])] : q; }
      cbOnScreen = on; }
    return out; });
  await g.close(); const f = path.join(__dirname, '..', 'js', 'archi.js'), s = fs.readFileSync(f, 'utf8');
  const n = s.replace(/bldBox\.t=\{[^}]*\};/, () => 'bldBox.t={' + Object.keys(t).map(k => `'${k}':${JSON.stringify(t[k])}`).join(',') + '};');
  fs.writeFileSync(f, n); console.log(Object.keys(t).length + ' buildings measured'); process.exit(0);
})().catch(e => { console.log(e.message); process.exit(1); });
