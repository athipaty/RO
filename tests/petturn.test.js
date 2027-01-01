// Companions turn (v2.3.823, js/pets.js petLook): eight ways while walking, towards the owner at rest, all the way round in the Spin trick
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Petturn', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const o = { walk: [], rest: [], spin: [], err: [] }, main = ctx, n0 = now, T = performance.now.bind(performance), R = Math.random, dm = drawMobNew; let clk = 1e6, head = 0;
      performance.now = () => clk; Math.random = () => .9; ctx = document.createElement('canvas').getContext('2d'); drawMobNew = function (m, q, p) { const x = dm.apply(this, arguments); head = m._mfA; return x; };
      const oct = a => ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8, scr = a => [Math.cos(a) - Math.sin(a), (Math.cos(a) + Math.sin(a)) / 2]; // the heading on the screen: across, down
      try { for (const k of Object.keys(PETS)) { const seen = new Set(), turns = [];
        for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4, f = Math.cos(a) - Math.sin(a) < -.01 ? -1 : 1, w = petBody(k, '', 'x'); let x = 500, y = 500; w.x = 470; w.y = 516;
          const go = (n, mv) => { for (let i = 0; i < n; i++) { now += 1 / 30; clk += 33.3; if (mv) { x += Math.cos(a) * 5; y += Math.sin(a) * 5; } petStep(w, x, y, f, 1 / 30, mv); drawPet(w); } };
          go(60, true); seen.add(oct(head)); if (oct(head) !== j) o.walk.push(k + j + '>' + oct(head));
          go(60, false); const s = scr(head), own = (x - w.x) - (y - w.y); if (s[0] * own <= 0 || s[1] < -.05) o.rest.push(k + j + ' ' + s.map(v => v.toFixed(2)));
          if (!j) { w.trick = { id: 'spin', t0: now }; const all = new Set(); for (let i = 0; i < 40; i++) { go(1, false); all.add(oct(head)); } if (all.size < 8) o.spin.push(k + all.size); go(30, false); const e = scr(head); if (e[1] < -.05) o.spin.push(k + ' ends turned away'); } } } }
      catch (e) { o.err.push(e.stack.slice(0, 200)); } finally { ctx = main; now = n0; performance.now = T; Math.random = R; drawMobNew = dm; } return o; });
    t.ok(!r.err.length, 'all companions draw ' + r.err); t.ok(!r.walk.length, 'eight ways while walking ' + r.walk.slice(0, 5));
    t.ok(!r.rest.length, 'at rest they look at their owner, never with their back to you ' + r.rest.slice(0, 5)); t.ok(!r.spin.length, 'the Spin trick goes all the way round ' + r.spin);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.slice(0, 2));
  } finally { await g.close(); }
};
