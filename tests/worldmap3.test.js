// (v2.3.571) the World map (M) drawn like the Waystation: picture tiles, a gold route, players per place, a card and "Show the way"
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Wayfinder', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
      P.visited = [...new Set([...P.visited, 'town', 'meadow', 'woods', 'dunes'])]; enterZone('meadow'); await w(150);
      NET.others.set('t1', { n: 'Mira', z: 'woods', dead: false }); NET.others.set('t2', { n: 'Bo', z: 'woods', dead: false });
      WSF.mview = 'world'; openPanel('worldmap'); await w(250);
      const o = { tiles: panel.querySelectorAll('.wsm .wsmt').length, grid: Object.keys(WORLD_GRID).filter(id => ZONES[id]).length, start: WM3.sel,
        names: [...panel.querySelectorAll('.wsm .waname')].filter(e => e.offsetWidth > 0).length,
        ppl: (panel.querySelector('.wsmt[data-arg="woods"] .wm3ppl') || {}).textContent || '', hereCard: /You are here/.test(panel.querySelector('#wsDet').textContent) };
      panel.querySelector('.wsmt[data-arg="dunes"]').click(); await w(200);
      const det = panel.querySelector('#wsDet'); o.card = det.textContent; o.route = !!panel.querySelector('.wsmr .wm3route'); o.sel = WM3.sel;
      o.list = !!panel.querySelector('.wroad .wnode');
      det.querySelector('[data-act="wm3guide"]').click(); await w(100); o.closed = !panelKind;
      o.goal = (goalWhat() || {}).text; o.step = zoneStep(zoneId, 'dunes');
      enterZone('dunes'); await w(100); const after = goalWhat(); o.cleared = WM3.guide === null && !(after && after.text === 'Walk to ' + ZONES.dunes.name);
      enterZone('meadow'); return o; });
    t.ok(r.tiles === r.grid && r.start === 'meadow' && r.hereCard, `the World map shows the Waystation's picture tiles for all ${r.grid} places and opens on where you are`);
    t.ok(r.names === r.grid, '(v2.3.705) a short name is written under the map tiles');
    t.ok(r.ppl === '☺2', 'a place with players shows how many are there (' + r.ppl + ')');
    t.ok(r.sel === 'dunes' && r.route && /Ashen Dunes/.test(r.card) && /regions away/.test(r.card), 'tapping a place shows its card, how far it is and a gold route on the map');
    t.ok(r.list, 'the list of every place, road by road, is still under the card');
    t.ok(r.closed && r.goal === 'Walk to ' + 'Ashen Dunes' && !!r.step, `"Show the way" closes the map and the goal arrow leads there (${r.goal}, next ${r.step})`);
    t.ok(r.cleared, 'arriving there ends the guide');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
