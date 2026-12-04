// v2.3.71 (user request): sigil pictures show the monster that drops them (in a gold card), not a fixed image;
// Radiant sigils too; sigils no monster drops keep their old picture.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Sigils', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    const r = await g.ev(() => {
      const sig = Object.keys(ITEMS).filter(k => ITEMS[k].type === 'sigil');
      const mobSig = sig.filter(k => /_sig$/.test(k) && MOBS[k.replace(/_sig$/, '')]);
      const mapped = mobSig.filter(k => sigilMob(k) === k.replace(/_sig$/, '')).length;
      const rad = sig.find(k => ITEMS[k].radiant);
      const pixels = c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let f = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 10) f++; return f; };
      const m0 = sigilMob(mobSig[0]), pic = sigilMobCanvas(m0);
      const a = itemIconCanvas(mobSig[0]).toDataURL(), b = itemIconCanvas(mobSig[5]).toDataURL();
      return { n: mobSig.length, mapped, radMob: rad ? sigilMob(rad) : 'none', radBase: rad ? ITEMS[rad].base.replace(/_sig$/, '') : 'none',
        m0, filled: pic ? pixels(pic) : -1, diff: a !== b, wind: sigilMob('windsigil'), windOk: !!itemIconCanvas('windsigil') };
    });
    t.ok(r.n > 20 && r.mapped === r.n, `every monster sigil knows its monster (${r.mapped} of ${r.n})`);
    t.ok(r.radMob === r.radBase, `a Radiant sigil shows the same monster as its plain one (${r.radMob})`);
    t.ok(r.diff && r.filled > 500, `each sigil is drawn with its own monster (${r.m0}: ${r.filled} pixels of monster)`);
    t.ok(r.wind === null && r.windOk, 'a sigil no monster drops keeps its old picture');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
