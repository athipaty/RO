// (v2.3.77) a wiped ground picture comes back within a few seconds after a region change, and a broken one no longer
// stops the rest of the world drawing
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const A = await player('Ground', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await A.ev(() => enterZone('woods', zoneId)); await wait(1500);
    const centre = () => A.ev(() => { const c = document.querySelector('canvas'), g = c.getContext('2d'); return [...g.getImageData(c.width / 2 | 0, c.height / 2 | 4, 1, 1).data.slice(0, 3)]; });
    // the phone wipes the ground picture (its pixels go blank)
    await A.ev(() => { const c = Z._iso; c.getContext('2d').clearRect(0, 0, c.width, c.height); });
    const t0 = Date.now(); let back = false;
    while (Date.now() - t0 < 5000) { back = await A.ev(() => !gkBlank(Z) && GK.rebuilds > 0); if (back) break; await wait(250); }
    t.ok(back, `a wiped ground is redrawn within 5 s (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
    // a ground picture that cannot be drawn at all: the trees and the hero still draw
    const drawn = await A.ev(async () => { const orig = isoGround; isoGround = () => { throw new Error('lost'); }; let objs = 0; const od = drawObj; drawObj = function () { objs++; return od.apply(this, arguments); };
      await new Promise(r => setTimeout(r, 500)); isoGround = orig; drawObj = od; return objs; });
    t.ok(drawn > 0, `with the ground picture broken the rest of the world still draws (${drawn} objects)`);
    await wait(1500);
    t.ok(await A.ev(() => !gkBlank(Z)), 'and the ground comes back');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
