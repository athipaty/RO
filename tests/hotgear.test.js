// Gear on the hotbar: put a weapon on a slot, tap it to wear it, and the slot shows it is worn
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Swapper', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const out = {}; P.lv = 99; const wid = Object.keys(ITEMS).find(id => ITEMS[id].type === 'weapon' && !canEquip(ITEMS[id]) && (!P.eq.weapon || P.eq.weapon.id !== id));
      giveItem(wid, 1); barSel = 5; openPanel('hotbar'); const b = panel.querySelector(`[data-act=hbput][data-arg="i:${wid}"]`); out.listed = !!b && /Equipment/.test(panel.textContent);
      b.click(); out.onBar = getBar()[5] && getBar()[5].i === wid; closePanel(); rebuildHotbar(); updateHud();
      const slot = () => document.querySelectorAll('#hotbar .slot')[5]; out.ready = !slot().classList.contains('off');
      pressSlot(5); updateHud(); out.worn = P.eq.weapon && P.eq.weapon.id === wid && !P.inv.some(e => e.id === wid) && slot().querySelector('.n').textContent === '✓';
      save(true); out.saved = JSON.parse(localStorage.getItem('embervale.save.v1')).p.bar[5].i === wid; return out; });
    t.ok(r.listed && r.onBar, 'the hotbar editor lists your equipment and puts it on a slot');
    t.ok(r.ready && r.worn, 'tapping the slot puts the weapon on, and the slot shows ✓ while you wear it');
    t.ok(r.saved, 'the gear slot is saved');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
