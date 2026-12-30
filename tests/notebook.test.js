// v2.3.807 the notebook: the Library's window from the menu anywhere, and pinned items at its top
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Reader', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(async () => {
      const o = {}, W = ms => new Promise(r => setTimeout(r, ms)); enterZone('meadow'); P.auto = false;
      document.getElementById('mBook').click(); await W(100); o.open = panelKind === 'library'; o.title = panel.querySelector('h2').textContent; o.say = !!panel.querySelector('.say'); o.tip = !!panel.querySelector('.nbtip');
      PANEL_ACTS.cxtab('sig'); const b = panel.querySelector('.cxcard .nbpin'), id = b.dataset.nb; b.click(); o.on = b.classList.contains('on') && P.pins.join() === id; o.row = (panel.querySelector('.nbrow') || {}).textContent || '';
      const m = MOBS[id.slice(0, -4)]; o.where = o.row.includes(m.name) && o.row.includes(itemMobWhere(m).split(', ')[0]) && /%/.test(o.row); o.have0 = /have/.test(o.row); giveItem(id); refreshPanel(); o.have = /have 1/.test(panel.querySelector('.nbrow').textContent);
      const mat = Object.values(MOBS).flatMap(x => x.drops || []).map(d => d[0]).find(d => ITEMS[d] && (ITEMS[d].type === 'etc' || !ITEMS[d].type)); showItemCard(mat); document.querySelector('#itemCard .nbpin').click(); o.mat = P.pins.includes(mat) && /Pinned/.test(document.querySelector('#itemCard .nbpin').textContent) && !document.getElementById('itemCard').hidden; hideItemCard();
      o.top = !!(panel.querySelector('.nbbox').compareDocumentPosition(panel.querySelector('.cxtabs')) & 4);
      o.saved = snapshot().p.pins.join() === P.pins.join();
      const ids = Object.keys(ITEMS).filter(x => GEAR.includes(ITEMS[x].type)); for (const x of ids.slice(0, 20)) if (!nbOn(x)) nbToggle(x); o.max = P.pins.length;
      o.bad = ids.concat(Object.keys(ITEMS).filter(x => /_sig$/.test(x))).filter(x => { try { return !nbWhere(x) || /undefined|NaN/.test(nbWhere(x)); } catch (e) { return true; } }).slice(0, 5).join();
      const n = P.pins.length; panel.querySelector('.nbx').click(); o.off = P.pins.length === n - 1; P.pins = ['nosuchitem', 5, null]; refreshPanel(); o.junk = !!panel.querySelector('.nbtip'); closePanel();
      enterZone('capital'); const lib = Z.npcs.find(n => n.role === 'library'); P.x = lib.x; P.y = lib.y + 40; openNpc(lib); await W(100); o.oren = panel.querySelector('h2').textContent + (panel.querySelector('.say') ? '+say' : ''); closePanel(); return o;
    });
    t.ok(r.open && r.title === 'Notebook' && !r.say && r.tip, 'the menu opens the notebook on a hunting map, with a tip while nothing is pinned');
    t.ok(r.on && r.where && !r.have0, 'a pinned sigil shows who drops it, where and how often: ' + r.row); t.ok(r.have, 'and how many you have');
    t.ok(r.mat, 'any item can be pinned from its item card, which stays open'); t.ok(r.top, 'the list is above the tabs'); t.ok(r.saved, 'pins are saved with the hero');
    t.ok(r.max === 12, 'up to 12 pins ' + r.max); t.ok(!r.bad, 'every sigil and piece of gear says where to get it ' + r.bad); t.ok(r.off && r.junk, 'a pin can be taken off, and an unknown item is ignored');
    t.ok(r.oren === 'The Grand Library+say', 'at Oren the window is the Grand Library as before: ' + r.oren); t.ok(!g.errs || !g.errs.length, 'no page errors');
  } finally { await g.close(); }
};
