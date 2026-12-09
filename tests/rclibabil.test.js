// v2.3.187: the Library's Map Sets page sorts by level or by ability (with the same ability chips as the forge page)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Libby', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      CODEX.tab = 'rcsets'; openPanel('library'); await sleep(100);
      const names = () => [...panel.querySelectorAll('.rcset h3, .rcset .rcnm, .rcset b')].length;
      out.sorts = [...panel.querySelectorAll('[data-act="rclibsort"]')].map(b => b.dataset.arg).join(',');
      out.lvSets = panel.querySelectorAll('.rcgrp').length === 0;
      PANEL_ACTS.rclibsort('abil'); await sleep(50);
      out.groups = panel.querySelectorAll('.rcgrp').length; out.chips = panel.querySelectorAll('[data-act="rcabil"]').length;
      PANEL_ACTS.rcabil('heal'); await sleep(50);
      out.healOnly = [...panel.querySelectorAll('.rcgrp')].map(g => g.textContent).join('|');
      out.healCount = RC_SETS.filter(s => rcAbil(s) === 'heal').length;
      out.saved = localStorage.getItem('embervale.rclibsort');
      PANEL_ACTS.rcabil('all'); PANEL_ACTS.rclibsort('lv'); return out; });
    t.ok(r.sorts === 'lv,abil' && r.lvSets, 'the Library Map Sets page has By level and By ability (' + r.sorts + ')');
    t.ok(r.groups >= 5 && r.chips === 8, `by ability groups the sets (${r.groups} groups, ${r.chips} chips)`);
    t.ok(/Healing/.test(r.healOnly) && !/\|/.test(r.healOnly), 'a chip shows one kind only: ' + r.healOnly);
    t.ok(r.saved === 'abil', 'the choice is remembered');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
