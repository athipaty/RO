// #37 bigger minimap (click to toggle, remembered, exit labels) and the world map window (M).
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Mapper', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const mm = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const c = document.getElementById('mini');
      const w0 = c.getBoundingClientRect().width; document.getElementById('miniSize').click(); await w(150); const w1 = c.getBoundingClientRect().width, big = miniBig, saved = localStorage.getItem('embervale.miniBig');
      return { w0, w1, big, saved, cw: c.width }; });
    t.ok(mm.w1 > mm.w0 * 1.5 && mm.big && mm.saved === '1' && mm.cw === 280, `the ⤢ button makes the minimap bigger (${mm.w0}px → ${mm.w1}px), and that is remembered`);
    if (process.env.SHOTS) await g.page.screenshot({ path: process.env.SHOTS + '/minimap-big.png' });
    const map = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
      P.visited = ['town', 'meadow', 'woods']; NET.wb = { b: 'warlord', z: 'crypt', until: Date.now() + 60000 };
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'm' })); await w(100);
      const kind = panelKind, nodes = [...panel.querySelectorAll('.wnode')].map(n => n.dataset.zone), here = panel.querySelector('.wnode.here')?.dataset.zone,
        unseen = [...panel.querySelectorAll('.wnode.unseen')].map(n => n.dataset.zone), txt = panel.textContent,
        branch = [...panel.querySelectorAll('.wbranch .wnode')].map(n => n.dataset.zone), cells = panel.querySelectorAll('.wgrid .wc:not(.empty)').length, city = panel.querySelectorAll('.wgrid .wc.city').length;
      return { kind, nodes, here, unseen, txt, branch, cells, city, grid: Object.keys(WORLD_GRID).length, off: Object.keys(ZONES).filter(id => !WORLD_GRID[id] && !ZONES[id].safe).length, btn: !!document.querySelector('[data-open="worldmap"]'), safe: Object.keys(WORLD_GRID).filter(id => ZONES[id] && ZONES[id].safe).length }; });
    t.ok(map.kind === 'worldmap' && map.btn, 'M (or the Map button) opens the world map');
    t.ok(map.nodes.length === map.grid + map.off && ['deep1', 'deep2', 'deep3', 'molten1'].every(z => map.branch.includes(z)) && map.cells === map.grid && map.city === map.safe && map.safe >= 2, `it shows the grid of all ${map.grid} places around the city and every region as a card, road by road, with the dungeon floors under theirs (${map.nodes.length} cards, ${map.cells} squares)` + (process.env.DBG ? JSON.stringify([map.grid, map.off, map.city, map.safe, map.branch]) : ""));
    t.ok(map.here === 'meadow' && /You are here/.test(map.txt), 'it marks where you are');
    t.ok(map.unseen.includes('frost') && !map.unseen.includes('woods') && /Sproutling/.test(map.txt) && !/Rime Stalker/.test(map.txt), 'unvisited regions are dimmed and keep their monsters secret');
    t.ok(/World boss: Ashen Warlord/.test(map.txt), 'it shows where a world boss is out');
    if (process.env.SHOTS) await g.page.screenshot({ path: process.env.SHOTS + '/worldmap.png' });
    const back = await g.ev(async () => { closePanel(); document.getElementById('miniSize').click(); return { big: miniBig, w: document.getElementById('mini').width }; });
    t.ok(!back.big && back.w === 170, 'pressing it again makes it small');
    const walk = await g.ev(async () => { enterZone('meadow'); const c = document.getElementById('mini'), r = c.getBoundingClientRect(); const tx = P.x + 400, ty = P.y + 100, p = miniPt(tx, ty);
      c.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + p.x * r.width / c.width, clientY: r.top + p.y * r.height / c.height }));
      const end = P.path.length ? P.path[P.path.length - 1] : null; return { moving: P.path.length > 0, near: end ? Math.hypot(end.x - tx, end.y - ty) < 120 : false }; });
    t.ok(walk.moving && walk.near, 'tapping a spot on the minimap walks your hero there');
    // (v2.3.212) the minimap no longer writes the names of the maps its exits lead to, small or large
    const names = await g.ev(async () => { setMiniBig(true); let n = 0; const f = mctx.fillText; mctx.fillText = function (txt) { if (Object.values(ZONES).some(D => String(txt).includes(D.name))) n++; return f.apply(this, arguments); };
      await new Promise(r => setTimeout(r, 600)); mctx.fillText = f; setMiniBig(false); return { n, exits: Z.portals.length }; });
    t.ok(names.exits > 0 && names.n === 0, 'the minimap shows no map names at its exits ' + JSON.stringify(names));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
