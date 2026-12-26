// v1.64.1: the world map opens big in a box you drag (one button for the whole world), a compass sits in its corner
// instead of letters by the roads' ends, and each monster picture on a place's card shows its element
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Mapper', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = {};
      enterZone('town'); P.visited = Object.keys(ZONES); P.lv = 45; WSMAP.sel = 'steppe'; try { localStorage.removeItem('embervale.wsmZoom'); } catch (e) {} WSZ.big = true; openPanel('warp'); await w(200);
      const sc = panel.querySelector('.wsmscroll'), tile = panel.querySelector('.wsmt[data-arg="meadow"]');
      out.big = !!sc && sc.classList.contains('big'); out.tileW = tile ? Math.round(tile.getBoundingClientRect().width) : 0;
      out.compass = panel.querySelectorAll('.wsmrose').length; out.letters = panel.querySelectorAll('.wsmc').length;
      const card = panel.querySelector('#wsDet'); out.badges = card.querySelectorAll('.tcel').length; out.weak = /weak to/.test(card.textContent); out.far = /regions from/.test(card.textContent); out.pic = Math.round(card.querySelector('.tcmob').getBoundingClientRect().width);
      // (v1.80.1) no direction pad: the squares stand apart, big enough to tap
      const ts = [...panel.querySelectorAll('.wsmscroll.big .wsmt')].map(e => e.getBoundingClientRect()); const near = (a, b) => Math.hypot(a.left - b.left, a.top - b.top);
      let minStep = 1e9; for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) minStep = Math.min(minStep, near(ts[i], ts[j]));
      const to = Object.values(ZONES.steppe.links).find(z => WORLD_GRID[z]); panel.querySelector(`.wsmt[data-arg="${to}"]`).click(); await w(150);
      out.pad = { none: !panel.querySelector('.wsmpad'), w: Math.round(ts[0].width), step: Math.round(minStep), tap: WSMAP.sel === to };
      out.noZoom = !panel.querySelector('[data-act="wsmzoom"]'); // (v1.64.5) the Bigger / Whole world button is gone
      out.dn = !!panel.querySelector('.wsmt[data-arg="woods"] .wsmdn') && !panel.querySelector('.wsmt[data-arg="meadow"] .wsmdn');
      const tog = panel.querySelectorAll('.wsftog'); out.toggle = tog.length === 1 && /World map/.test(tog[0].textContent) && tog[0].dataset.arg === 'floors' && !!tog[0].querySelector('.wsfarr');
      closePanel(); return out; });
    t.ok(r.big && r.tileW >= 60, `the map opens big: each square ${r.tileW} px wide, in a box you drag`);
    t.ok(r.pad.none && r.pad.w >= 70 && r.pad.step >= 40 && r.pad.tap, 'no arrow pad (v1.80.1): the squares are big and stand apart, and a tap picks one ' + JSON.stringify(r.pad));
    t.ok(r.noZoom, 'the map is always big: no Bigger / Whole world button');
    t.ok(r.dn, 'a region with stairs down to a dungeon carries a ▼ sign');
    t.ok(r.toggle, 'one ⇄ button, named for the view you are on, switches between the world map and the floors');
    t.ok(r.compass === 1 && r.letters === 0, 'one compass in the corner, no letters by the roads');
    t.ok(r.badges >= 4 && !r.weak && !r.far && r.pic >= 48, `monster pictures are big (${r.pic}px) and carry their element (${r.badges}); no weakness or distance lines`);
    // (v1.64.3) the Waystone Shard: a Floors below tab, a map of floors, a tap shows the card with Go (no instant travel)
    const f = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); enterZone('town'); P.visited = [...Object.keys(WORLD_GRID), 'deep1', 'isles', 'grotto1'];
      giveItem('waystone', 1); openPanel('waystone'); await w(150); const tab = panel.querySelector('[data-act="wsview"][data-arg="floors"]'); if (!tab) return { tab: false };
      tab.click(); await w(150); const tiles = panel.querySelectorAll('.wft').length, old = panel.querySelectorAll('.wsmfl').length;
      panel.querySelector('.wft[data-arg="grotto1"]').click(); await w(150); const stay = zoneId === 'town', go = !!panel.querySelector('#wsDet [data-act="waygo"][data-arg="grotto1"]'), badges = panel.querySelectorAll('#wsDet .tcel').length;
      panel.querySelector('[data-act="wsview"][data-arg="world"]').click(); await w(150); const world = !!panel.querySelector('.wsmscroll'); WSF.view = 'world'; closePanel();
      return { tab: true, tiles, old, stay, go, badges, world }; });
    t.ok(f.tab && f.tiles >= 6 && f.old === 0, `the shard has a Floors below tab with a map of ${f.tiles} squares instead of a row of buttons`);
    t.ok(f.stay && f.go && f.badges >= 3, 'tapping a floor shows its card (monsters with their element) and a Go button, and does not travel by itself');
    t.ok(f.world, 'the World map tab brings the map back');
    // (v2.3.726) the Keep's floors go down in one column; the arena and the Keep above 1F are shown without a Go button
    const kp = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); enterZone('town'); P.visited = Object.keys(ZONES); giveItem('waystone', 1); WSF.view = 'floors'; openPanel('waystone'); await w(150);
      const sc = mzBox(), fits = sc.scrollWidth <= sc.clientWidth + 1; const xy = id => { const e = panel.querySelector('.wft[data-arg="' + id + '"]'); return [parseFloat(e.style.left), parseFloat(e.style.top)]; }, k = ['keep1', 'keep2', 'keep3', 'keep'].map(xy), go = {};
      for (const id of ['arena', 'keep1', 'keep2', 'keep3', 'keep']) { PANEL_ACTS.wsfsel(id); await w(60); go[id] = !!panel.querySelector('#wsDet [data-act="waygo"]'); }
      const n = invFind('waystone').n; PANEL_ACTS.waygo('arena'); const still = zoneId === 'town' && invFind('waystone').n === n; WSF.view = 'world'; closePanel();
      return { down: k.every((p, i) => !i || p[1] > k[i - 1][1] && Math.abs(p[0] - k[0][0]) < 12), go, still, fits }; });
    t.ok(kp.fits, 'every column fits the width of the map');
    t.ok(kp.down, 'the floors of Emberkeep stand one under another');
    t.ok(kp.go.keep1 && !kp.go.arena && !kp.go.keep2 && !kp.go.keep3 && !kp.go.keep && kp.still, 'the arena and the upper Keep are only shown: no Go button, no shard lost ' + JSON.stringify(kp));
    // (v1.64.4) Tobin's Waystation has the Floors below tab too, with fares that grow a floor at a time
    const tb = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); enterZone('town'); P.visited = [...Object.keys(WORLD_GRID), 'deep1', 'deep2', 'isles', 'grotto1']; P.gold = 100000;
      openPanel('warp'); await w(150); const tab = panel.querySelector('[data-act="wstview"][data-arg="floors"]'); if (!tab) return { tab: false };
      tab.click(); await w(150); const tiles = [...panel.querySelectorAll('.wft')].map(b => b.dataset.arg), noKeep = !tiles.includes('keep') && !tiles.includes('arena');
      panel.querySelector('.wft[data-arg="deep2"]').click(); await w(150); const btn = panel.querySelector('#wsDet [data-act="warp"][data-arg="deep2"]');
      const fares = { woods: warpFare('woods'), deep1: warpFare('deep1'), deep2: warpFare('deep2'), isles: warpFare('isles'), grotto1: warpFare('grotto1'), keep: warpFare('keep') };
      const g0 = P.gold; btn.click(); await w(200); const went = zoneId === 'deep2' && P.gold === g0 - fares.deep2; WSF.tview = 'world';
      return { tab: true, tiles: tiles.length, noKeep, btn: !!btn, fares, went }; });
    t.ok(tb.tab && tb.tiles >= 6 && tb.noKeep && tb.btn, `Tobin's Waystation has a Floors below tab (${tb.tiles} squares, no keep or arena) with a Travel button on each floor's card`);
    t.ok(tb.fares.deep1 === tb.fares.woods + 60 && tb.fares.deep2 === tb.fares.woods + 120 && tb.fares.grotto1 === tb.fares.isles + 60 && tb.fares.isles > 1500 && tb.fares.keep < 0,
      'floors cost the fare of the region above plus 60 a floor; the island adds the crossing; no fare for places Tobin does not serve ' + JSON.stringify(tb.fares));
    t.ok(tb.went, 'travelling to a floor takes you there and takes its fare');
    // (v1.64.6) the World map window (M) has the same toggle
    const wm = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); enterZone('town'); P.visited = [...Object.keys(WORLD_GRID), 'deep1', 'isles', 'grotto1'];
      openPanel('worldmap'); await w(150); const tog = panel.querySelector('.wsftog[data-act="wmview"]'); if (!tog) return { tog: false };
      const grid = !!panel.querySelector('.wsm'); tog.click(); await w(150); const tiles = panel.querySelectorAll('.wft').length, noGrid = !panel.querySelector('.wsm') && panel.querySelectorAll('.wst1').length >= 3;
      panel.querySelector('.wft[data-arg="grotto1"]').click(); await w(150); const picked = panel.querySelector('.wnode.pick')?.dataset.zone;
      panel.querySelector('.wsftog[data-act="wmview"]').click(); await w(150); const back = !!panel.querySelector('.wsm'); closePanel();
      return { tog: true, grid, tiles, noGrid, picked, back }; });
    t.ok(wm.tog && wm.grid && wm.tiles >= 6 && wm.noGrid && wm.back, `the World map window has the ⇄ toggle too: world grid, then ${wm.tiles} floor squares, then back`);
    // (v1.64.7) the minimap marks the stairs down into a dungeon with an orange ▼ (and the way back up with a pale ▲)
    const mm = await g.ev(() => { const col = (id, to) => { enterZone(id); const pt = Z.portals.find(p => p.to === to); renderMini(); const q = miniPt(pt.x, pt.y), d = mctx.getImageData(Math.round(q.x), Math.round(q.y), 1, 1).data; return [d[0], d[1], d[2]]; };
      return { down: col('woods', 'deep1'), up: col('deep1', 'woods'), gate: col('woods', 'meadow') }; });
    t.ok(mm.down[0] > 200 && mm.down[1] > 120 && mm.down[2] < 110, 'the minimap shows the stairs down as an orange ▼ ' + mm.down);
    t.ok(mm.up[2] > 200 && mm.up[0] > 150, 'and the way back up out of a dungeon as a pale ▲ ' + mm.up);
    // (v1.65.3) the World map window (the arrow pad left in v1.80.1)
    const wp = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); enterZone('meadow'); WSF.mview = 'world'; openPanel('worldmap'); await w(200);
      const out = { pads: panel.querySelectorAll('.wsmpd').length, start: WM3.sel, cap: (panel.querySelector('#wsDet .tcban b') || {}).textContent };
      const to = ZONES.meadow.links.east; panel.querySelector(`.wsmt[data-arg="${to}"]`).click(); await w(200); out.moved = WM3.sel === to && (panel.querySelector('#wsDet .tcban b') || {}).textContent.includes(ZONES[to].name) && !!panel.querySelector(`.wsmt.sel[data-arg="${to}"]`);
      closePanel(); return out; });
    t.ok(wp.pads === 0 && wp.start === 'meadow' && wp.moved, `the World map window has no arrow pad either; tapping a square picks it and names it under the map (from ${wp.cap})`);
    t.ok(wm.picked === 'grotto1', 'tapping a floor square picks it in the list below (' + wm.picked + ')');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
