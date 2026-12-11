// v2.3.199: on a computer the first-steps guide makes the computer's own Stats button glow and names the keys
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Firststep', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => new Promise(res => { P.tut = TUT_STEPS.findIndex(s => s.k === 'points'); TUT.pts = null; P.statPts = 24;
      setTimeout(() => { const b = document.querySelector('#menu .dk[data-open="status"]'), c = document.getElementById('tutCard');
        res({ touch: document.body.classList.contains('touchui'), glow: !!b && b.classList.contains('tutGlow') && b.getClientRects().length > 0, txt: c && c.textContent,
          th: TUT_STEPS.map(s => s.th()).join(' '), fly: (() => { const e = document.querySelector('#menu .dk[data-open="items"]'); return !!e && e.getClientRects().length > 0; })() }); }, 900); }));
    t.ok(!r.touch && r.glow, 'on a computer the Stats button in the menu glows on the stat-points step');
    t.ok(/press C/.test(r.txt), `the step names the key (${r.txt})`);
    t.ok(/คลิก/.test(r.th) && !/แตะคนที่มี/.test(r.th), 'Thai says click (คลิก) on a computer');
    const off = await g.ev(() => new Promise(res => { P.tut = TUT_STEPS.findIndex(s => s.k === 'points') + 1; setTimeout(() => res(document.querySelector('#menu .dk[data-open="status"]').classList.contains('tutGlow')), 700); }));
    t.ok(!off, 'the glow goes away on the next step');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
