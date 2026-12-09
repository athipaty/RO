// v2.3.164: Surprise me fills the space beside Build (full words if they fit, a short word, or the dice alone); on a
// computer a tooltip explains it when the words don't all show
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const pg = A.page, look = async (w, h) => { await pg.setViewport({ width: w, height: h }); await new Promise(r => setTimeout(r, 400));
      return A.ev(() => { CS.sum = Array(6).fill(null); setSlot(0); refreshTitle(); const b = document.getElementById('lkRand'), st = document.querySelector('.tcRandRow .t-step'), r = b.getBoundingClientRect();
        return { cls: b.className, w: r.width, clear: r.left >= st.getBoundingClientRect().right, inRow: r.right <= document.querySelector('.tcRandRow').getBoundingClientRect().right + 0.5 }; }); };
    const wide = await look(1280, 900);
    t.ok(!/short|compact/.test(wide.cls) && wide.w > 120 && wide.clear && wide.inRow, `on a wide screen it is a big button with the full words (${Math.round(wide.w)}px)`);
    const tip1 = await A.ev(() => { document.getElementById('lkRand').dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' })); const x = document.getElementById('tcTip'); return !!x && !x.hidden; });
    t.ok(!tip1, 'no tooltip when the words already show');
    const nar = await look(360, 800);
    t.ok(/short|compact/.test(nar.cls) && nar.clear && nar.inRow && nar.w > 60, `narrow: it still fills the space beside Build without overlapping (${nar.cls.match(/short|compact/)[0]}, ${Math.round(nar.w)}px)`);
    const tip2 = await A.ev(() => { const b = document.getElementById('lkRand'); b.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' })); const x = document.getElementById('tcTip'), s = !!x && !x.hidden && /random look/.test(x.textContent);
      b.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' })); return s && x.hidden; });
    const tip3 = await A.ev(() => { document.getElementById('lkRand').dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'touch' })); const x = document.getElementById('tcTip'); return !!x && !x.hidden; });
    t.ok(!tip3, 'a finger tap does not show the tooltip');
    t.ok(tip2, 'hovering it with a mouse shows "Surprise me: a random look", and leaving hides it');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
