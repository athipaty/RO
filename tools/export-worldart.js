// Draws the world map's pictures from the real regions (v2.3.704):
//   img/world.webp      one sheet: every region's own land as a tilted tile, its landmark, and the cloud for unseen places
//   img/w/<id>.webp     the picture on each place's card: the landmark as it looks in the game
//   js/worldart-data.js where each region's gates are, and how its road runs from gate to gate
// Run it again whenever a region's map, gates or landmark change (tests/worldart.test.js says so if you forget):
//   NODE_PATH=$(npm root -g):tests/node_modules NO_WEB=1 node tools/export-worldart.js
const fs = require('fs'), path = require('path'), { player, newRoom, wait } = require('../tests/helpers');
(async () => {
  const g = await player('Mapmaker', newRoom(), { server: 'http://127.0.0.1:9' }), root = path.join(__dirname, '..');
  const save = (f, url) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), Buffer.from(url.split(',')[1], 'base64')); };
  let kids = [];
  try {
    if (!process.argv[2]) { // the sheet and the roads
    const out = await g.ev(() => {
      const ids = Object.keys(WORLD_GRID).filter(id => ZONES[id]), K = 2, HW = 50, HH = 25, SW = 104, SH = 62, LW = 112, LH = 100, W = 8 * SW, sr = Math.ceil(ids.length / 8), lr = Math.ceil((ids.length + 1) / 7);
      const c = document.createElement('canvas'); c.width = W * K; c.height = (sr * SH + lr * LH) * K; const x = c.getContext('2d'); x.scale(K, K); x.lineJoin = x.lineCap = 'round';
      const data = {}, clipped = [];
      ids.forEach((id, i) => { const z = getZone(id); if (!z.mini) renderZone(z);
        // the land: the region's own small map laid flat, on a slab of earth
        const px = (i % 8) * SW + SW / 2, py = Math.floor(i / 8) * SH + 2 + HH, th = THEMES[z.D.theme];
        const dia = () => { x.beginPath(); x.moveTo(px, py - HH); x.lineTo(px + HW, py); x.lineTo(px, py + HH); x.lineTo(px - HW, py); x.closePath(); };
        for (const s of [-1, 1]) { x.fillStyle = shade(th.g[0], s < 0 ? -.45 : -.6); x.beginPath(); x.moveTo(px + s * HW, py); x.lineTo(px, py + HH); x.lineTo(px, py + HH + 8); x.lineTo(px + s * HW, py + 8); x.closePath(); x.fill(); }
        x.save(); dia(); x.clip(); x.fillStyle = th.g[0]; x.fillRect(px - HW, py - HH, 100, 50); x.transform(HW / z.w, HW / z.w / 2, -HW / z.h, HW / z.h / 2, px, py - HH); x.imageSmoothingQuality = 'high'; x.drawImage(z.mini, 0, 0); x.restore();
        dia(); x.strokeStyle = 'rgba(18,12,6,.7)'; x.lineWidth = 1.2; x.stroke();
        // the landmark
        const lx = (i % 7) * LW + LW / 2, ly = sr * SH + Math.floor(i / 7) * LH + LH - 12, big = (z.places || []).find(p => p.kind === 'big');
        if (big) { const b = bgmBig(big.pic), k = Math.min(.36, (LH - 14) / b.ay, 104 / b.w); x.drawImage(b.c, lx - b.ax * k, ly - b.ay * k, b.w * k, b.h * k); }
        else waTown(x, lx, ly, id === 'capital');
        // the gates and the road between them
        const T = TILE, at = (tx, ty) => [+((tx + .5) / z.w).toFixed(3), +((ty + .5) / z.h).toFixed(3)], gates = {}, start = {};
        for (const p of z.portals) if (WORLD_GRID[p.to]) { const tx = Math.floor(p.x / T), ty = Math.floor(p.y / T); start[p.to] = [tx, ty]; const q = at(tx, ty), s = p.side; gates[p.to] = [s, s === 'east' ? 1 : s === 'west' ? 0 : q[0], s === 'south' ? 1 : s === 'north' ? 0 : q[1]]; }
        const walk = (a, b) => { const N = z.w * z.h, d = new Float64Array(N).fill(1e9), pr = new Int32Array(N).fill(-1), s = a[1] * z.w + a[0], e = b[1] * z.w + b[0], open = [s]; d[s] = 0;
          while (open.length) { let m = 0; for (let k = 1; k < open.length; k++) if (d[open[k]] < d[open[m]]) m = k; const q = open.splice(m, 1)[0]; if (q === e) break; const qx = q % z.w, qy = (q / z.w) | 0;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx = qx + dx, ny = qy + dy; if (nx < 0 || ny < 0 || nx >= z.w || ny >= z.h) continue; const j = ny * z.w + nx; if (BLOCK[z.t[j]] && j !== e) continue;
              const co = d[q] + (z.t[j] === 1 ? 1 : 5) * (dx && dy ? 1.42 : 1); if (co < d[j]) { if (d[j] === 1e9) open.push(j); d[j] = co; pr[j] = q; } } }
          const l = []; for (let q = e; q >= 0; q = pr[q]) l.unshift([q % z.w, (q / z.w) | 0]);
          const thin = l => { if (l.length < 3) return l; const [p, q] = [l[0], l[l.length - 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let w = 0, wi = 0; for (let k = 1; k < l.length - 1; k++) { const o = Math.abs((l[k][0] - p[0]) * (q[1] - p[1]) - (l[k][1] - p[1]) * (q[0] - p[0])) / L; if (o > w) { w = o; wi = k; } } return w < 2.2 ? [p, q] : [...thin(l.slice(0, wi + 1)).slice(0, -1), ...thin(l.slice(wi))]; };
          return thin(l).slice(1, -1).map(q => at(q[0], q[1])); };
        const roads = {}, k = Object.keys(start); for (let a = 0; a < k.length; a++) for (let b = a + 1; b < k.length; b++) roads[k[a] + '>' + k[b]] = walk(start[k[a]], start[k[b]]);
        data[id] = { gates, roads }; });
      { // the cloud over a place nobody here has walked to
        const i = ids.length, lx = (i % 7) * LW + LW / 2, ly = sr * SH + Math.floor(i / 7) * LH + LH - 30, B = [[-26, 4, 15], [-10, -6, 20], [12, -4, 18], [28, 5, 13], [2, 7, 18], [-16, 9, 13], [18, 9, 13]];
        for (const [o, col] of [[3, 'rgba(60,82,104,.95)'], [0, '#cfdbe6']]) { x.fillStyle = col; for (const [a, b, r] of B) { x.beginPath(); x.ellipse(lx + a, ly + b + o, r, r * .8, 0, 0, 7); x.fill(); } }
        x.fillStyle = 'rgba(255,255,255,.75)'; for (const [a, b, r] of B.slice(0, 4)) { x.beginPath(); x.ellipse(lx + a - 2, ly + b - 5, r * .7, r * .48, 0, 0, 7); x.fill(); } }
      return { url: c.toDataURL('image/webp', .86), ids, data, w: c.width / K, h: c.height / K, sr };
      function waTown(x, X, Y, city) { // small houses for Hearthvale, a castle for Aurelmark
        const P = (pts, f) => { x.beginPath(); pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](X + a, Y + b)); x.closePath(); x.fillStyle = f; x.fill(); x.strokeStyle = '#33241a'; x.lineWidth = 1.3; x.stroke(); };
        const box = (a, y, w, h, f, f2) => { P([[a, y], [a, y - h], [a + w * .62, y - h], [a + w * .62, y]], f); P([[a + w * .62, y], [a + w * .62, y - h], [a + w, y - h - 2], [a + w, y - 2]], f2); };
        if (!city) { const house = (a, y, r, s) => { box(a, y, 24 * s, 15 * s, '#f1e2c4', '#cdb48c'); P([[a - 2 * s, y - 14 * s], [a + 7.5 * s, y - 28 * s], [a + 17 * s, y - 14 * s]], '#f1e2c4'); P([[a + 7.5 * s, y - 29 * s], [a + 18 * s, y - 30 * s], [a + 27 * s, y - 15 * s], [a + 17 * s, y - 13 * s]], r); P([[a + 7.5 * s, y - 29 * s], [a - 4 * s, y - 13 * s], [a - 1 * s, y - 12 * s], [a + 7.5 * s, y - 25 * s]], r); P([[a + 5 * s, y], [a + 5 * s, y - 9 * s], [a + 10 * s, y - 9 * s], [a + 10 * s, y]], '#7a4a28'); };
          house(-34, -9, '#4f86b8', .85); house(9, -10, '#5f9a58', .85); house(-14, -2, '#c8553a', 1.15); return; }
        const tower = (a, y, w, h, r) => { box(a, y, w, h, '#e6dfd0', '#b3a994'); P([[a - 2, y - h], [a + w * .5, y - h - 18], [a + w + 2, y - h - 1]], r); x.strokeStyle = '#33241a'; x.beginPath(); x.moveTo(X + a + w * .5, Y + y - h - 18); x.lineTo(X + a + w * .5, Y + y - h - 25); x.stroke(); P([[a + w * .5, y - h - 25], [a + w * .5 + 7, y - h - 22.5], [a + w * .5, y - h - 20]], '#ffcf5a'); };
        tower(-9, -14, 18, 36, '#3f6fae'); box(-30, -4, 60, 18, '#ded6c4', '#b3a994'); for (let i = 0; i < 6; i++) P([[-30 + i * 6.4, -22], [-30 + i * 6.4, -26], [-26.4 + i * 6.4, -26], [-26.4 + i * 6.4, -22]], '#ded6c4');
        tower(-36, -2, 14, 26, '#4f86c8'); tower(22, -3, 14, 26, '#4f86c8'); P([[-8, -4], [-8, -13], [-4, -17], [0, -13], [0, -4]], '#5a3a22'); }
    });
    save('img/world.webp', out.url);
    fs.writeFileSync(path.join(root, 'js/worldart-data.js'), '"use strict";\n/* made by tools/export-worldart.js: the order of the pictures in img/world.webp, each region\'s gates (side and place along\n   its edge, 0 to 1) and the bends of its road from gate to gate */\nconst WA_IDS=' + JSON.stringify(out.ids) + ';\nconst WA_SHEET=' + JSON.stringify([out.w, out.h, out.sr]) + ';\nconst WA_LAND={\n' + out.ids.map(id => id + ':' + JSON.stringify(out.data[id])).join(',\n') + '};\n');
    console.log('sheet', out.w + 'x' + out.h, fs.statSync(path.join(root, 'img/world.webp')).size);
    }
    // the cards: each landmark as it looks in the game, by day; three browsers share the work
    const part = process.argv[2] ? +process.argv[2] : 0;
    if (!process.argv[2]) kids = [1, 2].map(n => new Promise(r => require('child_process').spawn(process.execPath, [__filename, n], { stdio: 'inherit' }).on('exit', r)));
    const all = await g.ev(() => Object.keys(WORLD_GRID).filter(id => ZONES[id]));
    await g.page.setViewport({ width: 900, height: 700 }); await wait(800);
    await g.ev(() => { P.tut = 'done'; P.lv = 60; P.auto = false; hurtPlayer = () => {}; gameHour = () => 12; weatherNow = () => 'clear'; drawPlayer = () => {}; goalWhat = () => null; floatT = () => {}; P.name = ''; });
    for (const id of all.filter((_, i) => i % 3 === part)) {
      await g.ev(id => { enterZone(id); mobs.length = 0; const b = (Z.places || []).find(p => p.kind === 'big'); if (b) { P.x = (b.x + 3.2) * TILE; P.y = (b.y + 3.2) * TILE; } else { P.x = Z.spawn.x; P.y = Z.spawn.y; } P.path = []; }, id);
      await wait(900);
      const url = await g.ev(async () => { mobs.length = 0; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const s = document.querySelector('#cv'), k = s.width / VW, b = (Z.places || []).find(p => p.kind === 'big'), q = b ? proj(b.x * TILE, b.y * TILE) : proj(P.x, P.y), w = Math.min(720, VW), h = w / 4, X = q.x - camX - w / 2, Y = q.y - camY - h + (b ? 22 : 60);
        const c = document.createElement('canvas'); c.width = 760; c.height = 190; c.getContext('2d').drawImage(s, X * k, Y * k, w * k, h * k, 0, 0, 760, 190); return c.toDataURL('image/webp', .8); });
      save('img/w/' + id + '.webp', url);
    }
    await Promise.all(kids);
    console.log('cards', fs.readdirSync(path.join(root, 'img/w')).reduce((a, f) => a + fs.statSync(path.join(root, 'img/w', f)).size, 0), g.page.errors.join('|'));
  } catch (e) { console.log('ERR', e.stack || e.message); } finally { await g.close(); process.exit(0); }
})();
