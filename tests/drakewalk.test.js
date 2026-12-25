// v2.3.715: the Emberdrake you ride runs on legs you can follow (it seemed to float); bosses on the same body keep theirs
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Drake', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { P.lv = 70; P.mounts = ['emberdrake']; enterZone('meadow'); mountUp('emberdrake'); const o = { speed: S.speed, up: M3_RIG.emberdrake.up, stride: M3_RIG.emberdrake.stride };
      const R = M3_RIDE.emberdrake; o.frames = 4 * R.cad / (S.speed / 30); o.old = 4 * M3_RIG.emberdrake.stride / (S.speed / 30);
      // draw the running drake a quarter of a stride apart: the part under the belly has to look different, and standing still it does not
      const pic = (dx, mv) => { const c = document.createElement('canvas'); c.width = 160; c.height = 60; const m = ctx; ctx = c.getContext('2d'); const x = P.x, y = P.y; const p = { name: 'walker', x: 500 + dx, y: 500 - dx, moving: mv, face: 1, back: false, head: -Math.PI / 4 };
        try { ctx.translate(80 - p.x, 45 - p.y); MART.trail.length = 0; drawMount3d(p, 'emberdrake'); } finally { ctx = m; } M3.pend = null; return ctx && c.getContext('2d').getImageData(0, 18, 160, 34).data; };
      const diff = (a, b) => { let n = 0; for (let i = 3; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) > 60) n++; return n; };
      for (let i = 0; i < 4; i++) pic(i * 5, true); const a = pic(20, true), b = pic(34, true); o.run = diff(a, b); for (let i = 0; i < 30; i++) pic(34, false); const c1 = pic(34, false), c2 = pic(34, false); o.stand = diff(c1, c2); return o; });
    t.ok(r.frames >= 8 && r.old < 5, `one round of the legs takes ${r.frames.toFixed(1)} pictures at 30 a second (was ${r.old.toFixed(1)})`);
    t.ok(r.run > 60 && r.stand < r.run / 4, `the legs move when it runs and rest when it stands (${r.run} and ${r.stand} points)`);
    t.ok(r.up === 21 && r.stride === 9, 'bosses and monsters on this body are unchanged');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
