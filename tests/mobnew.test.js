// the monsters of the first maps drawn anew (js/mobnew.js, mobnew2.js, mobnew3.js, mobnew4.js, mobnew5.js, mobnew6.js, mobnew7.js, mobnew8.js): every heading and step, no errors, inside their pose-book box, cheaper than before
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Mobby', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { running = false; const out = { ids: Object.keys(MFN), bad: [], leak: [], box: [], same: [], blank: [], flash: [], icon: [] }, n0 = now, main = ctx, c = document.createElement('canvas'); c.width = c.height = 240; const q = c.getContext('2d', { willReadFrequently: true }); ctx = q;
      const pix = f => { q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.clearRect(0, 0, 240, 240); f(); return q.getImageData(0, 0, 240, 240).data; };
      for (const id of out.ids) { const d = MOBS[id], u = Math.max(.8, d.size / 14), box = PB_BOX[id], shots = [];
        for (let h = 0; h < 8; h++) for (const go of [false, true]) for (const al of [false, true]) { now = 5000 + h * .13; let px; const m = { d, ph: 0, _m3: 'pb:gen', aggroed: al };
          try { px = pix(() => drawMobNew(m, { x: 120, y: 160 }, { head: h * Math.PI / 4, moving: go })); } catch (e) { out.bad.push(id + ' ' + e.message); continue; }
          if (q.globalAlpha !== 1 || Math.abs(q.getTransform().a - 1) > 1e-6 || HA.flat || MF.white) out.leak.push(id);
          let n = 0, L = 0, U = 0, D = 0; for (let y = 0; y < 240; y++) for (let x = 0; x < 240; x++) if (px[(y * 240 + x) * 4 + 3] > 20) { n++; L = Math.max(L, Math.abs(x - 120)); U = Math.max(U, 160 - y); D = Math.max(D, y - 160); }
          if (n < 250) out.blank.push(id + n); if (box && (L > box[0] * u + 1 || U > box[1] * u + 1 || D > box[2] * u + 1)) out.box.push(id + ' ' + [L, U, D]); if (!go && !al) shots.push(px); }
        const diff = (a, b) => { let k = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) > 40) k++; return k; };
        if (diff(shots[1], shots[5]) < 20) out.same.push(id);
        const w = pix(() => drawMobNew({ d, ph: 0, _m3: 'pb:gen' }, { x: 120, y: 160, flash: true }, { head: .78, moving: false })); let br = 0, al = 0; for (let i = 0; i < w.length; i += 4) if (w[i + 3] > 200) { al++; br += w[i]; } if (br / al < 150) out.flash.push(id + (br / al | 0));
        const m = spawnMob(id); m.x = 120; m.y = 160; m._icon = true; const a = pix(() => MOB_LOOKS[id](m, { x: 120, y: 160, s: d.size, f: 1, t: 1, col: d.col })); window.MOB_OLDART = true; const b = pix(() => MOB_LOOKS[id](m, { x: 120, y: 160, s: d.size, f: 1, t: 1, col: d.col })); window.MOB_OLDART = false; if (diff(a, b) < 100) out.icon.push(id); }
      ctx = main; now = n0; running = true; return out; });
    const maps = await g.ev(() => ['meadow', 'heights', 'farms', 'woods', 'downs', 'bramble', 'mist', 'marsh', 'amber', 'glen', 'orchard', 'thornmere', 'ridge', 'deep1', 'dunes', 'deep2', 'ruins', 'crags', 'canyon', 'deep3', 'keep1', 'jungle', 'quarry', 'isles', 'barrens', 'keep2', 'frost', 'steppe', 'coast', 'moor', 'fen', 'molten1', 'molten2', 'molten3', 'caldera', 'glacier', 'dusk', 'peaks', 'starfall', 'grotto1', 'grotto2', 'grotto3', 'barrow1', 'barrow2'].flatMap(z => ZONES[z].mobs.map(m => m[0])).filter(i => !MOBS[i].boss && !MFN[i]));
    t.ok(r.ids.length === 168 && !maps.length, `all ordinary monsters of the first forty-four maps have the new drawing (${r.ids.length}; missing: ${maps})`);
    t.ok(!r.bad.length, 'every heading, step and mood draws ' + r.bad.slice(0, 3)); t.ok(!r.leak.length, 'the canvas is left as it was ' + r.leak.slice(0, 3)); t.ok(!r.blank.length, 'nothing is blank ' + r.blank);
    t.ok(!r.box.length, 'they fit their pictures in the pose book ' + r.box.slice(0, 4)); t.ok(!r.same.length, 'front and back differ ' + r.same); t.ok(!r.flash.length, 'a hit flashes them white ' + r.flash); t.ok(!r.icon.length, 'the bestiary picture is new too ' + r.icon);
    const live = await g.ev(async () => { enterZone('meadow'); window.__pbForce = true; let n = 0; const f = MFN.sproutling; MFN.sproutling = function () { n++; return f.apply(this, arguments); }; const m = mobs.find(m => m.d.id === 'sproutling' && !m.dead); m.x = P.x + 40; m.y = P.y; await new Promise(r => setTimeout(r, 1200)); const st = PB.stamped; MFN.sproutling = f; window.__pbForce = false; return { n, st }; });
    t.ok(live.n > 0 && live.st > 0, `on a slow phone they go through the pose book (${live.n} drawn, ${live.st} stamped)`);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.slice(0, 2));
  } finally { await g.close(); }
};
