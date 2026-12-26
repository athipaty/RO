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
      const top = Object.keys(WORLD_GRID).filter(id => ZONES[id]), ids = [...top, ...WA_FLOORS], K = 2, HW = 50, HH = 25, SW = 104, SH = 62, LW = 112, LH = 100, W = 8 * SW, sr = Math.ceil(ids.length / 8), lr = Math.ceil((ids.length + 1) / 7);
      const c = document.createElement('canvas'); c.width = W * K; c.height = (sr * SH + lr * LH) * K; const x = c.getContext('2d'); x.scale(K, K); x.lineJoin = x.lineCap = 'round';
      const data = {}, clipped = [];
      ids.forEach((id, i) => { const z = getZone(id); if (!z.mini) renderZone(z);
        // the land: the region's own small map laid flat, on a slab of earth
        const px = (i % 8) * SW + SW / 2, py = Math.floor(i / 8) * SH + 2 + HH, th = THEMES[z.D.theme];
        const dia = () => { x.beginPath(); x.moveTo(px, py - HH); x.lineTo(px + HW, py); x.lineTo(px, py + HH); x.lineTo(px - HW, py); x.closePath(); };
        for (const s of [-1, 1]) { x.fillStyle = shade(th.g[0], s < 0 ? -.45 : -.6); x.beginPath(); x.moveTo(px + s * HW, py); x.lineTo(px, py + HH); x.lineTo(px, py + HH + 8); x.lineTo(px + s * HW, py + 8); x.closePath(); x.fill(); }
        x.save(); dia(); x.clip(); x.fillStyle = th.g[0]; x.fillRect(px - HW, py - HH, 100, 50); x.transform(HW / z.w, HW / z.w / 2, -HW / z.h, HW / z.h / 2, px, py - HH); x.imageSmoothingQuality = 'high'; x.drawImage(z.mini, 0, 0); x.restore();
        if (WA_FLOORS.includes(id) && id !== 'isles') { dia(); x.fillStyle = 'rgba(255,240,220,.16)'; x.fill(); }
        dia(); x.strokeStyle = 'rgba(18,12,6,.7)'; x.lineWidth = 1.2; x.stroke();
        if (WA_FLOORS.includes(id)) { x.strokeStyle = 'rgba(255,240,215,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(px - HW + 2, py); x.lineTo(px, py + HH - 1); x.lineTo(px + HW - 2, py); x.stroke(); }
        // the landmark
        const lx = (i % 7) * LW + LW / 2, ly = sr * SH + Math.floor(i / 7) * LH + LH - 12, big = (z.places || []).find(p => p.kind === 'big');
        if (big) { const b = bgmBig(big.pic), k = Math.min(.36, (LH - 14) / b.ay, 104 / b.w); x.drawImage(b.c, lx - b.ax * k, ly - b.ay * k, b.w * k, b.h * k); }
        else if (WA_PROP[id]) { const d = MD_PIC[WA_PROP[id][0]], k = WA_PROP[id][1]; x.save(); x.translate(lx, ly); x.scale(k, k); d[4](x, 0, 0, seeded(5), 0); x.restore(); }
        else if (id === 'town' || id === 'capital') waTown(x, lx, ly, id === 'capital'); else { x.save(); x.translate(lx, ly); x.scale(.88, .88); waRoom(x, 0, 0, id); x.restore(); }
        // the gates and the road between them
        const T = TILE, at = (tx, ty) => [+((tx + .5) / z.w).toFixed(3), +((ty + .5) / z.h).toFixed(3)], gates = {}, start = {};
        for (const p of z.portals) if (WORLD_GRID[p.to] && !(ZONES[p.to].dungeon) && WORLD_GRID[id]) { const tx = Math.floor(p.x / T), ty = Math.floor(p.y / T); start[p.to] = [tx, ty]; const q = at(tx, ty), s = p.side; gates[p.to] = [s, s === 'east' ? 1 : s === 'west' ? 0 : q[0], s === 'south' ? 1 : s === 'north' ? 0 : q[1]]; }
        const walk = (a, b) => { const N = z.w * z.h, d = new Float64Array(N).fill(1e9), pr = new Int32Array(N).fill(-1), s = a[1] * z.w + a[0], e = b[1] * z.w + b[0], open = [s]; d[s] = 0;
          while (open.length) { let m = 0; for (let k = 1; k < open.length; k++) if (d[open[k]] < d[open[m]]) m = k; const q = open.splice(m, 1)[0]; if (q === e) break; const qx = q % z.w, qy = (q / z.w) | 0;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx = qx + dx, ny = qy + dy; if (nx < 0 || ny < 0 || nx >= z.w || ny >= z.h) continue; const j = ny * z.w + nx; if (BLOCK[z.t[j]] && j !== e) continue;
              const co = d[q] + (z.t[j] === 1 ? 1 : 5) * (dx && dy ? 1.42 : 1); if (co < d[j]) { if (d[j] === 1e9) open.push(j); d[j] = co; pr[j] = q; } } }
          const l = []; for (let q = e; q >= 0; q = pr[q]) l.unshift([q % z.w, (q / z.w) | 0]);
          const thin = l => { if (l.length < 3) return l; const [p, q] = [l[0], l[l.length - 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let w = 0, wi = 0; for (let k = 1; k < l.length - 1; k++) { const o = Math.abs((l[k][0] - p[0]) * (q[1] - p[1]) - (l[k][1] - p[1]) * (q[0] - p[0])) / L; if (o > w) { w = o; wi = k; } } return w < 2.2 ? [p, q] : [...thin(l.slice(0, wi + 1)).slice(0, -1), ...thin(l.slice(wi))]; };
          return thin(l).slice(1, -1).map(q => at(q[0], q[1])); };
        if (!WORLD_GRID[id]) { const T0 = p => p ? at(Math.floor(p.x / T), Math.floor(p.y / T)) : null; data[id] = { in: T0(z.portals.find(p => p.side === 'west')), out: T0(z.portals.find(p => p.side !== 'west' && ZONES[p.to] && ZONES[p.to].dungeon > (ZONES[id].dungeon || 0)) || z.portals.find(p => p.side === 'east')) }; return; }
        { const dn = z.portals.find(p => ZONES[p.to] && ZONES[p.to].dungeon); if (dn) data[id] = { down: at(Math.floor(dn.x / T), Math.floor(dn.y / T)) }; }
        const roads = {}, k = Object.keys(start); for (let a = 0; a < k.length; a++) for (let b = a + 1; b < k.length; b++) roads[k[a] + '>' + k[b]] = walk(start[k[a]], start[k[b]]);
        data[id] = { ...(data[id] || {}), gates, roads }; });
      { // the cloud over a place nobody here has walked to
        const i = ids.length, lx = (i % 7) * LW + LW / 2, ly = sr * SH + Math.floor(i / 7) * LH + LH - 30, B = [[-26, 4, 15], [-10, -6, 20], [12, -4, 18], [28, 5, 13], [2, 7, 18], [-16, 9, 13], [18, 9, 13]];
        for (const [o, col] of [[3, 'rgba(60,82,104,.95)'], [0, '#cfdbe6']]) { x.fillStyle = col; for (const [a, b, r] of B) { x.beginPath(); x.ellipse(lx + a, ly + b + o, r, r * .8, 0, 0, 7); x.fill(); } }
        x.fillStyle = 'rgba(255,255,255,.75)'; for (const [a, b, r] of B.slice(0, 4)) { x.beginPath(); x.ellipse(lx + a - 2, ly + b - 5, r * .7, r * .48, 0, 0, 7); x.fill(); } }
      return { url: c.toDataURL('image/webp', .86), ids, data, w: c.width / K, h: c.height / K, sr };
      // the rooms at the bottom of each dungeon, and the Keep's floors
      function waRoom(x, X, Y, id) {
        const P = (pts, f, o) => { x.beginPath(); pts.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](X + a, Y + b)); x.closePath(); x.fillStyle = f; x.fill(); if (o !== 0) { x.strokeStyle = '#1c1210'; x.lineWidth = 1.4; x.stroke(); } };
        const E = (a, b, r, q, f, o) => { x.beginPath(); x.ellipse(X + a, Y + b, r, q, 0, 0, 7); x.fillStyle = f; x.fill(); if (o) { x.strokeStyle = '#1c1210'; x.lineWidth = 1.4; x.stroke(); } };
        const C = (d, f, w, st) => { const p = new Path2D(d); x.save(); x.translate(X, Y); if (f) { x.fillStyle = f; x.fill(p); } if (w) { x.strokeStyle = st || '#1c1210'; x.lineWidth = w; x.stroke(p); } x.restore(); };
        const glow = (a, b, r, c) => { const q = x.createRadialGradient(X + a, Y + b, 0, X + a, Y + b, r); q.addColorStop(0, c); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(X + a - r, Y + b - r, r * 2, r * 2); };
        const crown = (a, y, w, c) => { P([[a - w, y], [a - w * 1.15, y - w * .95], [a - w * .5, y - w * .45], [a, y - w * 1.2], [a + w * .5, y - w * .45], [a + w * 1.15, y - w * .95], [a + w, y]], c); E(a, y - w * .3, w * .16, w * .16, '#e8473a'); };
        const flame = (a, y, h) => { C(`M${a - h * .32} ${y}C${a - h * .6} ${y - h * .5} ${a - h * .1} ${y - h * .5} ${a} ${y - h}C${a + h * .15} ${y - h * .55} ${a + h * .6} ${y - h * .45} ${a + h * .32} ${y}Z`, '#ff7a26', 1.2); C(`M${a - h * .15} ${y}C${a - h * .3} ${y - h * .3} ${a} ${y - h * .3} ${a + h * .02} ${y - h * .6}C${a + h * .1} ${y - h * .3} ${a + h * .3} ${y - h * .25} ${a + h * .16} ${y}Z`, '#ffd85a'); };
        E(0, 1, 32, 8, 'rgba(0,0,0,.35)');
        if (id === 'deep3') { // the Gloomcap King's hall: a great toadstool in a crown, small ones at its foot
          glow(0, -36, 46, 'rgba(170,110,255,.4)'); C('M-10 0C-6 -14 -8 -24 -9 -34L9 -34C8 -22 7 -14 11 0Q0 5 -10 0Z', '#e6dccb', 1.5); C('M-7 -4C-4 -14 -5 -24 -6 -32L-2 -32C-2 -20 -2 -10 -2 0Z', '#fff7e8'); C('M-36 -32C-34 -62 34 -62 36 -32Q0 -22 -36 -32Z', '#7a46b0', 1.7); C('M-30 -38C-26 -56 0 -60 12 -56C-6 -54 -18 -48 -22 -38Z', '#a878dc');
          for (const [a, b, r] of [[-20, -40, 4], [2, -46, 5], [20, -40, 4.5], [-6, -34, 3]]) E(a, b, r, r * .75, '#e6c8ff'); crown(0, -54, 11, '#ffc83a'); for (const [a, h] of [[-26, 13], [27, 16], [20, 9]]) { C(`M${a - 2} 1L${a - 1.5} ${-h * .6}L${a + 1.5} ${-h * .6}L${a + 2} 1Z`, '#e6dccb', 1); C(`M${a - 8} ${-h * .55}C${a - 7} ${-h * 1.3} ${a + 7} ${-h * 1.3} ${a + 8} ${-h * .55}Q${a} ${-h * .35} ${a - 8} ${-h * .55}Z`, '#8f5cc8', 1.2); }
        } else if (id === 'molten3') { // the Molten King's throne
          glow(0, -34, 50, 'rgba(255,110,30,.5)'); flame(-24, -30, 26); flame(24, -30, 26); flame(0, -58, 24); P([[-20, 0], [-22, -56], [-13, -68], [0, -60], [13, -68], [22, -56], [20, 0]], '#3a2a30'); P([[-20, 0], [-22, -56], [-13, -68], [-11, -60], [-13, 0]], '#574048', 0); P([[-12, -22], [-12, -50], [0, -56], [12, -50], [12, -22]], '#8a2a1a'); C('M-7 -46L-2 -38L-6 -30M6 -48L2 -40L7 -31', null, 1.8, '#ffb040');
          P([[-27, 2], [-27, -24], [-15, -24], [-15, 4]], '#4a363e'); P([[15, 4], [15, -24], [27, -24], [27, 2]], '#2c2026'); P([[-15, 4], [-15, -20], [15, -20], [15, 4]], '#5a4048'); C('M-10 0L-4 -8L-7 -15M8 1L4 -7L9 -14', null, 1.8, '#ff8a30');
        } else if (id === 'grotto3') { // the drowned anchor in the Leviathan's grip
          C('M0 -70L0 -4', null, 8, '#1c1210'); C('M0 -70L0 -4', null, 5, '#7f93a0'); C('M-14 -58L14 -58', null, 7, '#1c1210'); C('M-14 -58L14 -58', null, 4.4, '#7f93a0'); C('M-27 -24C-24 0 24 0 27 -24', null, 8.5, '#1c1210'); C('M-27 -24C-24 0 24 0 27 -24', null, 5.4, '#667a88'); P([[-34, -20], [-27, -36], [-20, -21]], '#8fa3b0'); P([[34, -20], [27, -36], [20, -21]], '#667a88'); x.beginPath(); x.arc(X, Y - 76, 6, 0, 7); x.strokeStyle = '#1c1210'; x.lineWidth = 6.5; x.stroke(); x.strokeStyle = '#8fa3b0'; x.lineWidth = 3.4; x.stroke();
          const T = 'M26 2C10 6 -20 -2 -14 -14C-8 -24 14 -20 12 -32C10 -42 -12 -36 -12 -48C-12 -58 2 -58 6 -52'; x.lineCap = 'round'; C(T, null, 12, '#1c1210'); C(T, null, 9, '#2f9a94'); C(T, null, 3, '#63d0c4'); for (const [a, b] of [[14, 1], [-6, -4], [2, -20], [11, -30], [-4, -38], [-10, -47]]) E(a, b, 1.7, 1.4, '#d6fff4');
        } else if (id === 'barrow2') { // the Pale Regent's tomb
          glow(0, -30, 48, 'rgba(120,220,200,.35)'); P([[-34, 0], [-34, -16], [10, -10], [10, 7]], '#8b8e9e'); P([[10, 7], [10, -10], [34, -20], [34, -4]], '#5d6072'); P([[-38, -16], [-14, -28], [38, -21], [12, -9]], '#b9bccb'); P([[-38, -16], [12, -9], [12, -5], [-38, -12]], '#9a9dae'); P([[12, -9], [38, -21], [38, -17], [12, -5]], '#6c6f82'); C('M-26 -7L-26 -2M-16 -6L-16 0M-6 -5L-6 2', null, 2, '#6a6d80');
          P([[-22, -21], [-22, -58], [-8, -74], [6, -72], [18, -56], [18, -23]], '#74778a'); P([[-22, -21], [-22, -58], [-8, -74], [-5, -66], [-14, -54], [-14, -20]], '#9a9dae', 0); E(-2, -46, 9, 10, '#e9ecea', 1); E(-5.4, -46, 2.3, 3, '#1c1210'); E(1.6, -46, 2.3, 3, '#1c1210'); P([[-5, -38], [2, -38], [1, -33], [-4, -33]], '#e9ecea'); crown(-2, -54, 9, '#dfe6d8');
        } else if (id === 'keep1' || id === 'keep') { // the gate; at the top, the ember above the walls
          const top = id === 'keep', d = '#4a4048', l = '#6e626c'; if (top) { glow(0, -72, 40, 'rgba(255,120,40,.6)'); }
          for (const s of [-1, 1]) { P([[s * 34, 2], [s * 34, -50], [s * 18, -50], [s * 18, 4]], s < 0 ? l : d); for (let i = 0; i < 3; i++) P([[s * (34 - i * 6), -50], [s * (34 - i * 6), -56], [s * (30.5 - i * 6), -56], [s * (30.5 - i * 6), -50]], s < 0 ? l : d); } P([[-18, 3], [-18, -40], [18, -40], [18, 3]], '#5a4e58'); C('M-12 3L-12 -20Q0 -36 12 -20L12 3Z', '#1a1014', 1.5); C('M-7 2L-7 -25M0 2L0 -28M7 2L7 -25M-12 -16L12 -16M-12 -7L12 -7', null, 1.8, '#a08a78'); glow(-26, -30, 12, 'rgba(255,150,60,.7)'); glow(26, -30, 12, 'rgba(255,150,60,.7)'); E(-26, -30, 2.4, 4.5, '#ffb050'); E(26, -30, 2.4, 4.5, '#ffb050');
          if (top) { P([[0, -88], [10, -70], [0, -48], [-10, -70]], '#ff7a2a'); P([[0, -88], [-10, -70], [0, -48], [-2, -70]], '#ffc070', 0); }
        } else if (id === 'keep2') { // the great brazier
          glow(0, -50, 46, 'rgba(255,130,40,.55)'); flame(-10, -38, 26); flame(11, -38, 24); flame(0, -38, 42); C('M-24 -40Q0 -30 24 -40Q18 -20 0 -18Q-18 -20 -24 -40Z', '#4a4048', 1.7); C('M-20 -36Q-14 -24 -4 -22', null, 2, '#8a7c86'); P([[-5, -19], [5, -19], [7, -3], [-7, -3]], '#5a4e58'); P([[-18, 3], [-12, -5], [12, -5], [18, 3]], '#6e626c');
        } else if (id === 'keep3') { // the Gate Warden's arms
          for (const s of [-1, 1]) { x.save(); x.translate(X, Y - 36); x.rotate(s * .72); x.fillStyle = '#d8e0e8'; x.strokeStyle = '#1c1210'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(-3.5, 22); x.lineTo(-3.5, -40); x.lineTo(0, -48); x.lineTo(3.5, -40); x.lineTo(3.5, 22); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#c8963a'; x.fillRect(-9, 22, 18, 5); x.strokeRect(-9, 22, 18, 5); x.fillStyle = '#5a3420'; x.fillRect(-2.5, 27, 5, 12); x.strokeRect(-2.5, 27, 5, 12); x.restore(); }
          C('M-20 -58Q0 -66 20 -58Q22 -26 0 -8Q-22 -26 -20 -58Z', '#8a2a24', 1.8); C('M-15 -53Q0 -60 0 -60L0 -14Q-17 -28 -15 -53Z', '#b8443a'); flame(0, -24, 24);
        } else { // the arena: a ring of arches with a banner each side
          P([[-40, -6], [-40, -30], [40, -30], [40, -6]], '#b08a5c'); E(0, -6, 40, 12, '#c8a070', 1); E(0, -30, 40, 12, '#8a6640', 1); E(0, -29, 31, 8, '#e8cf98', 1); for (const a of [-30, -18, -6, 6, 18, 30]) { const y = 5 - Math.abs(a) * .2; C(`M${a - 4} ${y}L${a - 4} ${y - 11}Q${a} ${y - 17} ${a + 4} ${y - 11}L${a + 4} ${y}Z`, '#4a3020', 1); } for (const s of [-1, 1]) { C(`M${s * 34} -32L${s * 34} -62`, null, 2.4, '#4a3020'); P([[s * 34, -62], [s * 34 + 14, -57], [s * 34, -51]], '#c8473a'); }
        }
      }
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
    const all = await g.ev(() => [...Object.keys(WORLD_GRID).filter(id => ZONES[id]), ...WA_FLOORS]);
    await g.page.setViewport({ width: 900, height: 700 }); await wait(800);
    await g.ev(() => { P.tut = 'done'; P.lv = 60; P.auto = false; hurtPlayer = () => {}; gameHour = () => 12; weatherNow = () => 'clear'; drawPlayer = () => {}; goalWhat = () => null; floatT = () => {}; P.name = ''; });
    for (const id of all.filter((_, i) => i % 3 === part)) {
      await g.ev(id => { enterZone(id); mobs.length = 0; const b = (Z.places || []).find(p => p.kind === 'big'); if (b) { P.x = (b.x + 3.2) * TILE; P.y = (b.y + 3.2) * TILE; } else if (WA_FLOORS.includes(id)) { const o = Z.objs.filter(o => o.kind === 'mdp').sort((a, b) => { const n = o => Z.objs.filter(q => q.kind === 'mdp' && Math.hypot(q.x - o.x, q.y - o.y) < 260).length; return n(b) - n(a); })[0]; if (/^keep\d/.test(id)) { P.x = Z.w * TILE * (.4 + .08 * +id[4]); P.y = Z.h * TILE * .5; } else if (o) { P.x = o.x + 20; P.y = o.y + 60; } } else { P.x = Z.spawn.x; P.y = Z.spawn.y; } P.path = []; }, id);
      await wait(900);
      const url = await g.ev(async () => { mobs.length = 0; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const s = document.querySelector('#cv'), k = s.width / VW, b = (Z.places || []).find(p => p.kind === 'big'), q = b ? proj(b.x * TILE, b.y * TILE) : proj(P.x, P.y), w = Math.min(720, VW), h = w / 4, X = q.x - camX - w / 2, Y = q.y - camY - h + (b ? 22 : 60);
        const c = document.createElement('canvas'); c.width = 760; c.height = 190; c.getContext('2d').drawImage(s, X * k, Y * k, w * k, h * k, 0, 0, 760, 190); return c.toDataURL('image/webp', .8); });
      save('img/w/' + id + '.webp', url);
    }
    await Promise.all(kids);
    console.log('cards', fs.readdirSync(path.join(root, 'img/w')).reduce((a, f) => a + fs.statSync(path.join(root, 'img/w', f)).size, 0), g.page.errors.join('|'));
  } catch (e) { console.log('ERR', e.stack || e.message); } finally { await g.close(); process.exit(0); }
})();
