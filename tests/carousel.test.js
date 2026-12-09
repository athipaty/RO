// v2.3.155: the front screen's hero card shows the previous and next heroes, small and dimmed, on each side (it wraps
// round: slot 1 shows slot 6 on the left and slot 2 on the right); the arrows are smaller and quieter; moving slides
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await new Promise(r => setTimeout(r, 1500));
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), q = id => document.getElementById(id), out = {};
      CS.sum = [{ name: 'Aria', lv: 42, cls: 'warden', look: lookFor('Aria') }, { name: 'Bram', lv: 31, cls: 'arcanist', look: lookFor('Bram') }, null, null, null, { name: 'Dov', lv: 9, cls: 'novice', look: lookFor('Dov') }];
      setSlot(0); refreshTitle(); await sleep(50);
      out.a = [q('tcSideL').dataset.slot, q('tcSideR').dataset.slot, q('tcSideL').hidden, q('tcSideR').hidden, q('tcSideL').title];
      const st = getComputedStyle(q('slotNext')); out.arrow = parseFloat(st.width); out.op = parseFloat(getComputedStyle(q('tcSideR')).opacity);
      let anim = 0; const cv = document.querySelector('#title .t-cv'), _a = cv.animate.bind(cv); cv.animate = (...x) => { anim++; return _a(...x); };
      q('slotNext').click(); await sleep(30); out.b = [CS.slot, q('tcSideL').dataset.slot, q('tcSideR').dataset.slot]; out.anim = anim;
      q('tcSideL').click(); await sleep(30); out.c = CS.slot;
      q('slotPrev').click(); await sleep(30); out.d = [CS.slot, q('tcSideL').dataset.slot]; out.anim2 = anim;
      return out; });
    t.ok(r.a[0] === '5' && r.a[1] === '1' && !r.a[2] && !r.a[3] && r.a[4] === 'Dov', `slot 1 shows slot 6 on the left and slot 2 on the right (${r.a.join(',')})`);
    t.ok(r.arrow <= 36 && r.op < 0.7, `the arrows are smaller (${r.arrow}px) and the side heroes dimmed (${r.op})`);
    t.ok(r.b.join() === '1,0,2' && r.anim === 1, `› moves on and slides (${r.b.join()}, ${r.anim} slide)`);
    t.ok(r.c === 0 && r.d[0] === 5 && r.d[1] === '4' && r.anim2 === 3, `tapping a side hero moves to it; ‹ wraps round to slot 6 (${r.c}, ${r.d.join()})`);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
