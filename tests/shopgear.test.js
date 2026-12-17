// General Store, Equip: tabs by gear type (like the forge), sections in All, a dot where you can buy and wear something
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Buyer', newRoom());
  try {
    const r = await g.ev(() => { P.gold = 900; openNpc(Z.npcs.find(n => n.role === 'shop')); PANEL_ACTS.shopgear('weapon');
      const side = panel.querySelector('.sside'), tabs = [...side.querySelectorAll('[data-act=shopgear]')].map(b => b.dataset.arg), secs = side.querySelectorAll('[data-act=shopcat][data-arg=equip]').length;
      const dotW = !!side.querySelector('[data-arg=weapon] .fdot'), dotH = !!side.querySelector('[data-arg=head] .fdot');
      const wt = [...panel.querySelectorAll('[data-act=buy]')], noJobList = !panel.querySelector('[data-act=gearjob]'), allW = wt.length > 0 && wt.every(b => ITEMS[b.dataset.arg].type === 'weapon'),
        greyed = wt.filter(b => b.classList.contains('nofit')), marked = greyed.length > 0 && greyed.every(b => b.querySelector('.nf')) && wt.filter(b => !b.classList.contains('nofit')).every(b => !b.querySelector('.nf')) && greyed.every(b => !!canEquip(ITEMS[b.dataset.arg]));
      PANEL_ACTS.shopgear('head'); const heads = [...panel.querySelectorAll('[data-act=buy]')], onlyHeads = heads.length > 0 && heads.every(b => ITEMS[b.dataset.arg].type === 'head');
      const keep = localStorage.getItem('embervale.shopGear') === 'head';
      PANEL_ACTS.shopcat('use'); const useClean = !panel.querySelector('.sjobs') && panel.querySelectorAll('[data-act=buy]').length > 0;
      closePanel(); return { tabs, secs, dotW, dotH, onlyHeads, keep, useClean, noJobList, allW, marked }; });
    t.ok(['weapon', 'armor', 'head', 'accessory'].every(k => r.tabs.includes(k)) && r.secs === 0, `the side list has each kind of gear (${r.tabs.join(', ')}) in place of one Equip tab`);
    t.ok(r.noJobList && r.allW && r.marked, 'Weapon shows every weapon with no Job list; the ones this hero cannot use are greyed with a badge');
    t.ok(r.onlyHeads && r.keep, 'the Head tab lists only headgear, and the choice is remembered');
    t.ok(!r.dotW && r.dotH, 'a dot marks tabs with something a Novice can afford and wear (headgear yes, weapons no)');
    t.ok(r.useClean, 'the Use tab is unchanged');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
