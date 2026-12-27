// (v2.3.745) heroes with light and volume: every job draws, the canvas is left as it was, slow devices and crowds stay cheap
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Volume', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => {
      window.__pbForce = false; mobs.length = 0; const o = { bad: [], flat: [], out: [] }, main = ctx, c = document.createElement('canvas'); c.width = c.height = 240; const gg = c.getContext('2d', { willReadFrequently: true });
      const shot = (q, on) => { window.__h3All = on; gg.setTransform(1, 0, 0, 1, 0, 0); gg.clearRect(0, 0, 240, 240); gg.setTransform(2, 0, 0, 2, 120 - 2 * P.x, 180 - 2 * P.y); ctx = gg; const n0 = H3V.n, a = gg.globalAlpha; let same; try { drawPlayer(q, null); same = ctx === gg && gg.globalAlpha === a && Math.abs(gg.getTransform().a - 2) < 1e-6; } finally { ctx = main; }
        const d = gg.getImageData(0, 0, 240, 240).data; let px = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) px++; return { n: H3V.n - n0, px, same }; };
      const keep = now; for (const cls of Object.keys(CLASSES)) for (const x of [{}, { back: true, moving: true }, { sitting: true }]) { const q = { ...P, cls, name: 'H' + cls, face: 1, back: false, moving: false, ...x }; now = keep; try { const a = shot(q, false), b = shot(q, true); if (a.n || !b.same || !a.same) o.bad.push(cls); if (b.n < 5) o.flat.push(cls); if (Math.abs(a.px - b.px) > a.px * .12) o.out.push(cls + ' ' + a.px + '/' + b.px); } catch (e) { o.bad.push(cls + ' ' + e.message); } }
      delete window.__h3All; window.__pbForce = true; const n = H3V.n; ctx = gg; drawPlayer(P, null); ctx = main; o.slow = H3V.n - n; window.__pbForce = false;
      const crowd = k => { LD.f++; for (let i = 0; i < k; i++) drawPlayer({ ...P, name: 'x' + i }, null); LD.f++; const a = H3V.n; drawPlayer({ ...P, name: 'other' }, null); const b = H3V.n; drawPlayer(P, null); return [b - a > 0, H3V.n - b > 0]; }; o.crowd = [crowd(3), crowd(12), crowd(2)].join(' '); return o; });
    t.ok(!r.bad.length, 'every job draws and leaves the canvas as it was ' + r.bad); t.ok(!r.flat.length, 'every job gets its light ' + r.flat);
    t.ok(!r.out.length, 'the same shape as before, only lit ' + r.out); t.ok(r.slow === 0, 'a slow device keeps the plain drawing');
    t.ok(r.crowd === 'true,true false,true true,true', 'in a crowd only your own hero keeps it: ' + r.crowd);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
