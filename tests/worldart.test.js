// (v2.3.705) the world map drawn from the real regions: its roads start and end at the regions' real gates, and every picture is there
const { player, wait, newRoom } = require('./helpers'), fs = require('fs'), path = require('path');
module.exports = async t => {
  const g = await player('Mapper', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => { const bad = [], ids = waIds(); if (ids.join() !== WA_IDS.join()) bad.push('order of the sheet');
      for (const id of ids) { const z = getZone(id), L = WA_LAND[id]; const real = z.portals.filter(p => WORLD_GRID[p.to]);
        if (real.length !== Object.keys(L.gates).length) bad.push(id + ' gates');
        for (const p of real) { const q = L.gates[p.to]; if (!q) { bad.push(id + '>' + p.to); continue; } const along = /east|west/.test(p.side), want = along ? p.y / TILE / z.h : p.x / TILE / z.w, have = along ? q[2] : q[1]; if (q[0] !== p.side || Math.abs(want - have) > .02) bad.push(id + '>' + p.to + ' ' + want.toFixed(2) + ' ' + have); } }
      P.visited = Object.keys(ZONES); enterZone('town'); openPanel('warp'); panel.querySelector('.wsmt[data-arg="woods"]').click();
      const d = panel.querySelector('.wm3route').getAttribute('d'), a = waRoad('town', 'meadow'), b = waRoad('meadow', 'woods');
      const short = ids.filter(id => !ZONES[id].safe && !ZONES[id].name.includes(WA_SHORT[id]) && id !== 'ruins'); 
      return { bad, route: [a.p, a.q, b.p, b.q].every(q => d.includes(waN(q))), short, ids }; });
    t.ok(!r.bad.length, 'every road on the world map meets the real gates (else run tools/export-worldart.js) ' + r.bad.slice(0, 6).join(', '));
    t.ok(r.route, 'the gold route passes through each gate on the way');
    t.ok(!r.short.length, 'the short names come from the full ones ' + r.short);
    const root = path.join(__dirname, '..'), miss = r.ids.filter(id => !fs.existsSync(path.join(root, 'img/w/' + id + '.webp')));
    t.ok(!miss.length && fs.existsSync(path.join(root, 'img/world.webp')), 'every place has its card picture ' + miss);
    const v = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); await w(300); const sc = panel.querySelector('.wsmscroll.big').getBoundingClientRect(), inn = id => { const q = panel.querySelector(`.wsmt[data-arg="${id}"]`).getBoundingClientRect(); return q.left >= sc.left - 1 && q.right <= sc.right + 1 && q.top >= sc.top - 1 && q.bottom <= sc.bottom + 12; };
      const near = inn('town') && inn('woods'); panel.querySelector('.wsmt[data-arg="starfall"]').click(); await w(300); const far = inn('starfall'); PANEL_ACTS.wajump('town'); await w(900); return { near, far, back: inn('town') }; });
    t.ok(v.near && v.far && v.back, 'you and a near place show together, a far one is brought into view, and the pin button comes back to you ' + JSON.stringify(v));
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
