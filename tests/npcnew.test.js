// the townsfolk drawn anew (js/npcnew.js): everyone has a look, stands, walks and turns without errors, and is kept as a picture
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Visitor', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { running = false; npLook({ name: 'Sister Maren' }); const out = { n: 0, plain: [], bad: [], blank: [], same: [], edge: [], n0: 0, leak: 0 }, main = ctx, t0 = now, c = document.createElement('canvas'); c.width = c.height = 220; const q = c.getContext('2d', { willReadFrequently: true }), seen = new Map();
      for (const z of Object.keys(ZONES)) { let Q; try { Q = getZone(z); } catch (e) { continue; } for (const n of Q.npcs || []) if (!n.board) seen.set(n.name, n); } seen.set('v', { name: 'Townsfolk 3', visitor: true, folk: true, col: '#5a7a9a', hair: '#3a2a1a' });
      const D = npDraw; npDraw = (...a) => { out.n0++; try { return D(...a); } catch (e) { out.bad.push(a[0].name + ' ' + e.message); throw e; } }; ctx = q; now = 50;
      const shot = (n, o, old) => { window.NPC_OLDART = old; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 220, 220); q.setTransform(1.5, 0, 0, 1.5, 0, 0); const by = npcBody({ ...n, x: 73, y: 110, tx: 900, ty: 900, ...o }); if (q.globalAlpha !== 1 || q.getTransform().a !== 1.5 || HA.flat) out.leak++; return { by, px: q.getImageData(0, 0, 220, 220).data }; };
      for (const n of seen.values()) { out.n++; if (!n.visitor && !NPF[n.name]) out.plain.push(n.name); const a = shot(n, {}, true), b = shot(n, {}, false); let p = 0, d = 0; for (let i = 0; i < a.px.length; i += 4) { if (b.px[i + 3] > 20) p++; if (Math.abs(a.px[i] - b.px[i]) + Math.abs(a.px[i + 1] - b.px[i + 1]) > 40) d++; } if (p < 1500) out.blank.push(n.name); if (d < 300) out.same.push(n.name); if (Math.abs(a.by - b.by) > 4) out.edge.push(n.name + (a.by - b.by).toFixed(1));
        if (n.folk) for (const w of [.1, .3, .45]) for (const face of [-1, 1]) shot(n, { moving: true, walk: w, face, back: w > .4 }, false);
        const pic = npPic(n, false, 1, false), g2 = pic.c.getContext('2d'), W = pic.c.width, H = pic.c.height, e = g2.getImageData(0, 0, W, H).data; let cut = 0; for (let y = 0; y < H; y++) for (const x of [0, W - 1]) if (e[(y * W + x) * 4 + 3] > 60) cut++; for (let x = 0; x < W; x++) if (e[x * 4 + 3] > 60 || e[((H - 1) * W + x) * 4 + 3] > 60) cut++; if (cut) out.edge.push(n.name + ' cut'); }
      shot(seen.get('Sister Maren'), {}, false); const k = out.n0; for (let i = 0; i < 20; i++) shot(seen.get('Sister Maren'), {}, false); out.again = out.n0 - k; out.jobs = Object.keys(HBJ).filter(j => /^npc:/.test(j)).length; out.pics = NP_PIC.size; ctx = main; now = t0; window.NPC_OLDART = false; npDraw = D; running = true; return out; });
    t.ok(r.n >= 40 && !r.bad.length, `${r.n} people draw standing, walking and turned without an error ${r.bad.slice(0, 3)}`);
    t.ok(!r.plain.length, 'everyone with a name has a look of their own ' + r.plain);
    t.ok(!r.blank.length && !r.same.length, `each one is a new drawing ${r.blank} ${r.same}`);
    t.ok(!r.edge.length, 'same height as before, nothing cut off at the edge of the picture ' + r.edge);
    t.ok(r.again === 0 && r.pics <= 90, `kept as a picture: no new drawing for 20 more frames (${r.pics} kept)`);
    t.ok(!r.leak && !r.jobs, 'nothing leaks into the next drawing or into the list of jobs');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
