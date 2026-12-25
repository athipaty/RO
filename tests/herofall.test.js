// (v2.3.702) how a hero falls: eyes shut, the weapon lands beside the body, a light rises (death) or stars circle (knocked down),
// and the window waits until the fall has been seen.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Faller', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(600);
    const r = await g.ev(() => { enterZone('meadow'); P.auto = false; const c = document.createElement('canvas'); c.width = 260; c.height = 220; const q = c.getContext('2d', { willReadFrequently: true });
      const wid = Object.keys(ITEMS).find(i => ITEMS[i].type === 'weapon' && ITEMS[i].wt === 'sword'), bad = [];
      const pic = (p, w) => { const main = ctx, n0 = now, s0 = shadow; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 260, 220); q.setTransform(2, 0, 0, 2, 130, 150); ctx = q; try { drawPlayer(p, w); } catch (e) { bad.push(p.cls + ': ' + e.message); } finally { ctx = main; }
        if (now !== n0 || shadow !== s0 || HERO_DOWN || HW_ATK) bad.push(p.cls + ': something left changed'); return q.getImageData(0, 0, 260, 220).data; };
      const mk = (cls, t, o) => ({ ...P, cls, x: 0, y: 0, face: 1, moving: false, sitting: false, dead: true, deadT: now - t, ...o });
      const diff = (a, b) => { let n = 0; for (let i = 3; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) > 40) n++; return n; };
      for (const cls in CLASSES) for (const t of [0, .3, .6, .82, 1.2, 3]) for (const face of [-1, 1]) pic(mk(cls, t, { face }), wid);
      const top = d => { for (let y = 0; y < 220; y++) for (let x = 0; x < 260; x++) if (d[(y * 260 + x) * 4 + 3] > 200) return y; return 220; };
      const stand = top(pic(mk('warden', .01), null)), lie = top(pic(mk('warden', .95), null));
      const armed = diff(pic(mk('warden', .95), wid), pic(mk('warden', .95), null)), light = diff(pic(mk('warden', 3), null), pic(mk('warden', 3, { ko: true }), null));
      return { bad: bad.slice(0, 4), n: Object.keys(CLASSES).length, stand, lie, armed, light }; });
    t.ok(!r.bad.length, `every calling falls without errors and leaves nothing changed (${r.n}) ${r.bad.join('; ')}`);
    t.ok(r.lie > r.stand + 20, `the hero goes from standing to lying (top at ${r.stand} -> ${r.lie})`);
    t.ok(r.armed > 60, `the weapon lies beside the body (${r.armed})`);
    t.ok(r.light > 60, `a death and a knockdown look different (${r.light})`);
    const w = await g.ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), vis = () => getComputedStyle(document.querySelector('#death .card')).visibility; P.hp = 0; die('a test'); await sl(250); const early = vis(), open = !document.getElementById('death').hidden; await sl(1900); return { early, open, late: vis() }; });
    t.ok(w.open && w.early === 'hidden' && w.late === 'visible', 'the window waits until the fall has been seen ' + JSON.stringify(w));
    await g.page.click('#reviveBtn'); await wait(300);
    t.ok(await g.ev(() => !P.dead && zoneId === 'town' && document.getElementById('death').hidden), 'the button brings you back to town');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
