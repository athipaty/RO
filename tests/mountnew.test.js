// the four mounts drawn anew (js/mountnew.js): every heading, standing and moving, without errors; the seat stays; bosses keep theirs
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Rider', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { running = false; const out = { ids: Object.keys(MOUNTS), bad: [], same: [], blank: [], lift: [], leak: [], boss: 0, icons: [] }, main = ctx, c = document.createElement('canvas'); c.width = c.height = 260; const q = c.getContext('2d', { willReadFrequently: true });
      for (const k in MTN) for (const f in MTN[k]) { const o = MTN[k][f]; MTN[k][f] = (...a) => { try { return o(...a); } catch (e) { out.bad.push(k + ' ' + f + ' ' + e.message); } }; }
      ctx = q; let n = 0; const shot = (k, h, mv, old) => { window.MOUNT_OLDART = old; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 260, 260); const name = 'mt' + (n++); MART.phase.set(name, 1.1); MART.lastPos.set(name, { x: 130, y: 190 }); M3.pend = null; const lift = drawMount({ name, x: 130, y: 190, face: 1, moving: mv, head: h }, k); if (M3.pend) M3.pend.fn(); M3.pend = null; const s = { ...M3.seat }; if (q.globalAlpha !== 1 || q.getTransform().a !== 1) out.leak.push(k); return { lift, s, px: q.getImageData(0, 0, 260, 260).data }; };
      for (const k of out.ids) for (let i = 0; i < 8; i++) for (const mv of [false, true]) { const a = shot(k, i * Math.PI / 4, mv, true), b = shot(k, i * Math.PI / 4, mv, false); if (Math.abs(a.lift - b.lift) > .01 || Math.abs(a.s.dx - b.s.dx) > .01) out.lift.push(k + i);
        let d = 0, p = 0; for (let j = 0; j < a.px.length; j += 4) { if (b.px[j + 3] > 20) p++; if (Math.abs(a.px[j] - b.px[j]) + Math.abs(a.px[j + 1] - b.px[j + 1]) > 40) d++; } if (p < 900) out.blank.push(k + i); if (d < 300) out.same.push(k + i); }
      const keep = MTN.greylupe; MTN.greylupe = new Proxy(keep, { get(o, f) { out.boss++; return o[f]; } }); drawMount3d({ name: 'b', x: 130, y: 190, face: 1, moving: true, head: 0 }, 'greylupe', { L: MOUNT_LOOK.greylupe, key: 'b' }); MTN.greylupe = keep;
      ctx = main; M3.pend = null; window.MOUNT_OLDART = false; out.icons = out.ids.map(k => mountIconURL(k).length); out.icon = M3.icon; running = true; return out; });
    t.ok(r.ids.length === 4 && !r.bad.length, 'every mount draws in 8 headings, standing and moving, without an error ' + r.bad.slice(0, 3));
    t.ok(!r.blank.length && !r.same.length, `each one is a new drawing ${r.blank} ${r.same}`);
    t.ok(!r.lift.length, 'the rider sits exactly where they did ' + r.lift);
    t.ok(!r.leak.length && !r.icon, 'nothing leaks into the next drawing ' + r.leak);
    t.ok(r.boss === 0, 'bosses and monsters on a mount\'s body keep their own drawing');
    t.ok(r.icons.every(n => n > 2000), 'the stable shows all four ' + r.icons);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
