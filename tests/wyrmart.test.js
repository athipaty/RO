// the bosses drawn anew (js/wyrmart.js, js/bossart2.js, js/bossart3.js, js/bossart4.js, js/bossart5.js, js/bossart6.js, js/bossart7.js, js/bossart8.js, js/bossart9.js, js/bossart10.js): each draws from every side, walking and breathing fire; numbers untouched; light enough
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Hero', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    for (const [id, num] of [['cinderwyrm', '600000,757,150,28,70'], ['hrimfang', '475000,562,130,28,65'], ['ignarok', '1520000,1066,190,32,65'], ['astrael', '315000,778,145,30,62'], ['ashcolossus', '258000,312,92,32,70'], ['gatewarden', '90000,200,70,27,62'], ['voltaris', '700000,778,160,30,110'], ['paleregent', '640000,992,130,32,60'], ['hollowking', '500000,574,140,28,70'], ['barrowqueen', '250000,605,120,28,62'], ['krakenmatron', '445000,605,130,26,60'], ['leviathan', '488000,665,104,34,60'], ['hopperchief', '9300,57,15,20,60'], ['hornback', '12000,72,22,21,62'], ['woolhorn', '14100,74,24,24,65'], ['lupealpha', '18900,90,30,22,85'], ['grandscarecrow', '16500,79,28,22,55'], ['bramblewarden', '16200,90,28,24,62'], ['mistmother', '18900,96,31,26,62'], ['marshhag', '18900,96,31,22,62'], ['harvestmatron', '22200,107,34,26,62'], ['thornmother', '120000,170,40,30,50'], ['glenkeeper', '25800,113,37,25,62'], ['gnarledelder', '25800,113,37,26,62'], ['gnarlroot', '33000,125,43,28,62'], ['scarabqueen', '84000,158,70,24,50'], ['antlerking', '108000,192,60,26,85'], ['skyclaw', '144000,203,61,26,70'], ['fallenpaladin', '162000,213,70,24,70'], ['dunetyrant', '260000,270,75,32,55'], ['gloomking', '186000,245,60,28,55'], ['canyontyrant', '174000,219,68,28,70'], ['warlord', '126000,286,80,30,70'], ['rustforeman', '144000,269,69,27,62'], ['orchidra', '240000,291,85,28,60'], ['frostmatron', '252000,306,90,24,70']]) {
    const r = await g.ev(id => {
      const d = MOBS[id], o = { bad: [], size: [] }, q = document.createElement('canvas'); q.width = 640; q.height = 560; const c = q.getContext('2d', { willReadFrequently: true }), main = ctx, n0 = now;
      const draw = (th, x, old) => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 640, 560); const m = { d, x: 320, y: 380, face: 1, ph: 0, hp: 1, moving: !!x.w, _b3: 'wt' + id + Math.random(), _b3h: th }; M3.ang.set(m._b3, th); if (x.w) MART.phase.set(m._b3, x.w); if (x.u != null) { m._b3atk = now - x.u * B3_ATK_DUR; m._b3hit = now; m._b3fire = x.u > .34 ? now - .1 : -9; }
        window.B3_OLDART = !!old; ctx = c; const st = c.globalAlpha; try { drawBoss3d(m, { x: 320, y: 380 }); } catch (e) { o.bad.push(e.message); } ctx = main; window.B3_OLDART = false; if (c.globalAlpha !== st) o.bad.push('alpha');
        const px = c.getImageData(0, 0, 640, 560).data; let a = 640, b = 0, e = 560, f = 0, n = 0; for (let y = 0; y < 560; y += 2) for (let X = 0; X < 640; X += 2) if (px[(y * 640 + X) * 4 + 3] > 90) { n++; a = Math.min(a, X); b = Math.max(b, X); e = Math.min(e, y); f = Math.max(f, y); } return { a, b, e, f, n }; };
      now += 50; for (let i = 0; i < 12; i++) for (const x of [{}, { w: i }, { u: .3 }, { u: .6 }]) { const s = draw(i * .5236, x); o.size.push(s); }
      // everything stays inside the picture kept by js/lightdraw.js
      const k = B3_K(d) * 1.05; o.in = o.size.every(s => s.n > 250 * k * k && s.a > 320 - 125 * k && s.b < 320 + 125 * k && s.e > 380 - 140 * k && s.f < 380 + 95 * k); o.least = Math.round(Math.min(...o.size.map(s => s.n)) / k / k); o.max = o.size.reduce((m, s) => [Math.max(m[0], 320 - s.a, s.b - 320), Math.max(m[1], 380 - s.e), Math.max(m[2], s.f - 380)], [0, 0, 0]).map(v => Math.round(v / k));
      o.diff = draw(0, {}).n !== draw(0, {}, 1).n; ctx = c; const ts = []; for (let i = 0; i < 40; i++) { const a = performance.now(); now += .016; drawBoss3d({ d, x: 320, y: 380, face: 1, ph: 0, hp: 1, _b3: 'wtime' + id, _b3h: i * .1 }, { x: 320, y: 380 }); ts.push(performance.now() - a); } ctx = main; now = n0; o.ms = ts.sort((a, b) => a - b)[20];
      o.num = [d.hp, d.atk, d.def, d.size, d.spd].join(); o.own = !!BOSS3D[id].own; return o; }, id);
    t.ok(!r.bad.length, id + ' draws cleanly from 12 sides, standing, walking and attacking ' + r.bad.slice(0, 2).join('; '));
    t.ok(r.in, id + ' fits in the kept picture (sides, up, down: ' + r.max.join(' ') + '; fill ' + r.least + ')');
    t.ok(r.diff, id + ' is the new drawing');
    t.ok(r.own && r.num === num, id + ': health, attack, defence, size and speed are the same ' + r.num);
    t.ok(r.ms < 14, id + ' is light enough (' + r.ms.toFixed(1) + ' ms)'); }
    t.ok(!g.page.errors.length, 'no script errors');
  } finally { await g.close(); }
};
