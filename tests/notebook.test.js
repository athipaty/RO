// v2.3.807 the notebook: the Library's window from the menu anywhere, and pinned items at its top
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Reader', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(async () => {
      const o = {}, W = ms => new Promise(r => setTimeout(r, ms)); enterZone('meadow'); P.auto = false;
      const Q = () => document.getElementById('mBook'); achData().kk = {}; delete P.book; nbLock(); Q().click(); await W(80); o.locked = panelKind === 'book' && Q().classList.contains('nblock') && /0\/15/.test(panel.textContent); nbToggle('vest'); o.noPin = !(P.pins || []).length && nbBtn('vest') === '';
      const kinds = Object.keys(MOBS).filter(k => !MOBS[k].world); for (const k of kinds.slice(0, 14)) questKill(k); questKill(kinds[0]); o.n14 = nbKinds().length; o.far = nbTake() || !!P.book; questKill(kinds[14]); o.n15 = nbKinds().length; o.told = /Oren/.test((document.getElementById('plToast') || {}).textContent || ''); o.far2 = nbTake() || !!P.book; panel.querySelector('[data-nbx=way]').click(); o.way = !!TODAY.over && TODAY.over.zone === 'capital' && panel.hidden;
      enterZone('capital'); { const l = Z.npcs.find(n => n.role === 'library'); o.mark = npcMark(l); P.x = l.x; P.y = l.y + 40; openNpc(l); await W(80); o.free = !!panel.querySelector('.cxtabs'); panel.querySelector('[data-nbx=take]').click(); o.got = !!P.book && !Q().classList.contains('nblock') && !!snapshot().p.book && !panel.querySelector('.nbq'); closePanel(); }
      enterZone('meadow'); Q().click(); await W(100); o.open = panelKind === 'library'; o.title = panel.querySelector('h2').textContent; o.say = !!panel.querySelector('.say'); o.tip = !!panel.querySelector('.nbtip');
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
    t.ok(r.locked && r.noPin, 'before it is earned the menu button is locked, shows 0/15 and nothing can be pinned');
    t.ok(r.n14 === 14 && r.n15 === 15 && r.told, 'kinds count once each, and the 15th says so ' + [r.n14, r.n15, r.told]); t.ok(!r.far && !r.far2, 'the book cannot be taken early or away from Oren');
    t.ok(r.way, 'a button points the way to Oren'); t.ok(r.mark === 'ready' && r.free && r.got, 'Oren shows a mark, his library is free to read, and he gives the book for good ' + [r.mark, r.free, r.got]);
    t.ok(r.open && r.title === 'Notebook' && !r.say && r.tip, 'the menu opens the notebook on a hunting map, with a tip while nothing is pinned');
    t.ok(r.on && r.where && !r.have0, 'a pinned sigil shows who drops it, where and how often: ' + r.row); t.ok(r.have, 'and how many you have');
    t.ok(r.mat, 'any item can be pinned from its item card, which stays open'); t.ok(r.top, 'the list is above the tabs'); t.ok(r.saved, 'pins are saved with the hero');
    t.ok(r.max === 12, 'up to 12 pins ' + r.max); t.ok(!r.bad, 'every sigil and piece of gear says where to get it ' + r.bad); t.ok(r.off && r.junk, 'a pin can be taken off, and an unknown item is ignored');
    t.ok(r.oren === 'The Grand Library+say', 'at Oren the window is the Grand Library as before: ' + r.oren); t.ok(!g.errs || !g.errs.length, 'no page errors');
  } finally { await g.close(); }
};
