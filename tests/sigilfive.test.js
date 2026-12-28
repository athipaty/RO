// (v2.3.758, user request) five of the same sigil make its Radiant for certain; marks on Today's boss board
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Five', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const o = {}, $ = s => document.querySelector('#panel ' + s);
      P.inv = P.inv.filter(e => ITEMS[e.id].type !== 'sigil'); P.gold = 65000; P.fusePity = 7;
      giveItem('hopper_sig', 6); giveItem('hopperchief_sig', 5); giveItem('greylupe_sig', 3); giveItem('greylupe_sigr', 5);
      openPanel('fuse'); PANEL_ACTS.sotab('five'); await sleep(50); o.tiles = document.querySelectorAll('#panel .sftile').length;
      PANEL_ACTS.sfpick('greylupe_sig'); o.short = $('.sfgo').disabled; PANEL_ACTS.sfgo('greylupe_sig'); o.shortN = sfN('greylupe_sig'); PANEL_ACTS.sfgo('greylupe_sigr'); o.noRad = sfN('greylupe_sigr');
      PANEL_ACTS.sfpick('hopperchief_sig'); $('.sfgo').click(); await sleep(60); o.boss = [sfN('hopperchief_sig'), sfN('hopperchief_sigr'), P.gold].join(); o.fx = !!document.getElementById('fuseFx'); fzxEnd();
      await sleep(700); PANEL_ACTS.sfpick('hopper_sig'); $('.sfgo').click(); await sleep(60); o.normal = [sfN('hopper_sig'), sfN('hopper_sigr'), P.gold, P.fusePity].join(); fzxEnd();
      giveItem('hopper_sig', 9); P.gold = 9999; PANEL_ACTS.sfgo('hopper_sig'); o.poor = sfN('hopper_sigr');
      const base = Object.keys(ITEMS).filter(sfRad); o.all = base.length > 200 && base.every(i => sellValue(radId(i)) < sellValue(i) * SF_N);
      PANEL_ACTS.sotab('fuse'); o.old = !!$('.fusetray'); P.cls = 'warden'; P.lv = 15; P.bossMk = { hopperchief: 6, hornback: 9 }; openPanel('today'); await sleep(50);
      o.tags = [...document.querySelectorAll('#panel .bctag')].map(e => e.textContent.replace(/[^\d/]/g, '') + (e.classList.contains('ok') ? '!' : '')).slice(0, 2).join(); return o;
    });
    const eq = (a, b, m) => t.ok(a === b, m + (a === b ? '' : ' got ' + a));
    eq(r.tiles, 3, 'plain sigils only, never Radiant ones'); t.ok(r.short && r.shortN === 3 && r.noRad === 5, 'not with fewer than five, nor with Radiants');
    eq(r.boss, '0,1,15000', 'five of a boss sigil: its own Radiant for 50,000'); t.ok(r.fx, 'the forge shows it');
    eq(r.normal, '1,1,5000,7', 'a normal one for 10,000; the bad-luck counter is left alone'); eq(r.poor, 1, 'not without the gold');
    t.ok(r.all, 'selling five always pays more than selling the Radiant'); t.ok(r.old, 'fusing three is still there'); eq(r.tags, '6/8,9/8!', 'the boss board shows marks');
  } finally { await A.close(); }
};
