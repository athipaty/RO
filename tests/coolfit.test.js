// v2.3.716: the Warden family's new outfits: drawn without a hidden error in every pose, different from the old ones and from each other, and dyeable
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Fitter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { const jobs = ['warden', 'bulwark', 'ravager', 'aegislord', 'warbringer'], o = { bad: [], same: [], twin: [], dye: [], ms: 0 }; enterZone('town'); P.riding = null; P.eq.head = null;
      const at = now; now = 20.4;
      const pic = (j, back, off) => { window.FIT3_OFF = off; P.cls = j; P.x = 500; P.y = 500; P.back = back; P.face = 1; HW.m.clear(); const c = document.createElement('canvas'); c.width = 160; c.height = 160; const m = ctx; ctx = c.getContext('2d'); try { ctx.setTransform(2, 0, 0, 2, 80, 130); ctx.translate(-500, -500); drawPlayer(P); return c.getContext('2d').getImageData(0, 0, 160, 160).data; } finally { ctx = m; window.FIT3_OFF = false; } };
      const diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) n++; return n; };
      // the drawings themselves, without the safety net round them
      const fs = () => { ctx.fill(); ctx.stroke(); };
      for (const j of jobs) for (const bk of [false, true]) for (const f of [-1, 1]) for (const k of [-1, 1]) for (const part of ['back', 'leg', 'arm', 'torso']) { try { ctx.save(); FIT3_DRAW[j][part]({ x: 50, y: 60, by: 51, hip: 53, f, bk, sway: 1, OL: '#000', fs, fx: 54, fy: 60, k, sx: 50 + k * 8, sy: 40, hx: 50 + k * 10, hy2: 50 }, FIT3[j]); } catch (e) { o.bad.push(j + part + e.message); } finally { ctx.restore(); } }
      const A = jobs.map(j => [pic(j, false), pic(j, true)]);
      jobs.forEach((j, i) => { if (diff(A[i][0], pic(j, false, true)) < 900) o.same.push(j); for (let q = 0; q < i; q++) if (diff(A[i][0], A[q][0]) < 900 || diff(A[i][1], A[q][1]) < 500) o.twin.push(j + jobs[q]);
        const K = OUTFITS.warden[j], d = wardDyed(K, WARD_DYES.find(x => x[3] > 0)[0], 't' + j); if (d.fam !== 'fit3' || d.job !== j || d.c === K.c) o.dye.push(j); });
      const t0 = performance.now(); for (let i = 0; i < 40; i++) for (const j of jobs) pic(j, false); o.neu = performance.now() - t0; const t1 = performance.now(); for (let i = 0; i < 40; i++) for (const j of jobs) pic(j, false, true); o.old = performance.now() - t1; now = at; return o; });
    t.ok(!r.bad.length, 'every part draws in every direction' + r.bad.slice(0, 3).join());
    t.ok(!r.same.length, 'all five changed ' + r.same); t.ok(!r.twin.length, 'no two look alike, front or back ' + r.twin); t.ok(!r.dye.length, 'the wardrobe dyes still colour them ' + r.dye);
    t.ok(r.neu < r.old * 1.5, `drawing time ${r.neu.toFixed(0)} ms (older outfits ${r.old.toFixed(0)} ms)`);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.join());
  } finally { await g.close(); }
};
