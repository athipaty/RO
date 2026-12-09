// v2.3.170: Map Sets can be ordered by ability: grouped by what the full-set power does, with chips to show one kind
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Abil', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {}; P.tut = 'done';
      out.all = RC_SETS.every(s => RC_ABIL[s.id]); out.kinds = new Set(RC_SETS.map(rcAbil)).size;
      openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50); PANEL_ACTS.rcsort('abil'); await sleep(50);
      const pan = document.getElementById('panel'), sets = () => pan.querySelectorAll('h3.fsec').length;
      out.groups = pan.querySelectorAll('.rcgrp').length; out.n = sets(); out.chips = pan.querySelectorAll('[data-act="rcabil"]').length;
      PANEL_ACTS.rcabil('ctrl'); await sleep(50); out.ctrl = sets(); out.ctrlTxt = /Whispering|Snare|Mire|Glacial/.test(pan.textContent); out.oneGroup = pan.querySelectorAll('.rcgrp').length;
      out.saved = [localStorage.getItem('embervale.rcsort'), localStorage.getItem('embervale.rcabil')].join(',');
      PANEL_ACTS.rcabil('all'); PANEL_ACTS.rcsort('ready'); closePanel(); return out; });
    t.ok(r.all && r.kinds === 7, `every set has an ability kind (${r.kinds} kinds)`);
    t.ok(r.groups === 7 && r.n === 35 && r.chips === 8, `"By ability" shows all 35 sets in 7 groups, with 8 chips (${r.groups}/${r.n}/${r.chips})`);
    t.ok(r.ctrl === 3 && r.ctrlTxt && r.oneGroup === 1, 'a chip shows just that kind: Stun & freeze has 3 sets');
    t.ok(r.saved === 'abil,ctrl', 'the choice is remembered ' + r.saved);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
