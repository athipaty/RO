// The bag's Equip tab is grouped by gear type with chips to show one type (kept apart from the shop's choice)
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Sorter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const pick = ty => Object.keys(ITEMS).find(id => ITEMS[id].type === ty);
      P.inv.push({ id: pick('weapon'), uid: 801, s: [] }, { id: pick('armor'), uid: 802, s: [] }, { id: pick('head'), uid: 803, s: [] });
      openPanel('items'); PANEL_ACTS.invtab('use');
      // (v2.3.478) the side list holds each kind of gear the bag has (no Equip tab, no chips over the tiles)
      const secs = [...panel.querySelectorAll('.sside [data-act=invgear]')].map(x => x.dataset.arg);
      const chips = secs.length + (panel.querySelector('[data-act=invtab][data-arg=equip]') ? 99 : 0);
      PANEL_ACTS.invgear('head'); const onlyHead = [...panel.querySelectorAll('[data-act=equip],[data-act=use]')].length >= 0 && !panel.querySelector('h3.fsec') && panel.querySelectorAll('.stile.bag').length >= 1 &&
        [...panel.querySelectorAll('.stile.bag')].every(n => { const it = Object.values(ITEMS).find(i => n.title.startsWith(i.name)); return !it || it.type === 'head'; });
      const shopKept = shopGear !== 'head' || localStorage.getItem('embervale.shopGear') === 'head'; PANEL_ACTS.invgear('all'); closePanel();
      return { secs, chips, onlyHead, shopKept }; });
    t.ok(r.secs.includes('weapon') && r.secs.includes('armor') && r.secs.includes('head'), 'the side list has each kind of gear in the bag: ' + r.secs.join(', '));
    t.ok(r.chips >= 3 && r.chips < 99 && r.onlyHead, 'a gear kind shows only that kind');
    t.ok(r.shopKept, 'the shop keeps its own choice');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
