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
    // (v2.3.73) Storage opens without making pictures: everything you own is drawn ahead in idle moments
    const warm = await g.ev(async () => { P.tut = 'done'; const ids = Object.keys(ITEMS); P.storage = [];
      for (const k of ids.filter(k => ITEMS[k].type === 'sigil').slice(100, 140)) P.storage.push({ id: k, n: 1 });
      for (const k of ids.filter(k => ITEMS[k].type === 'etc').slice(10, 50)) P.storage.push({ id: k, n: 2 });
      const before = iconWarmList().length; for (let i = 0; i < 30 && iconWarmList().length; i++) await new Promise(r => setTimeout(r, 500)); /* warmed in idle time: up to 15 s on a slow machine */ const after = iconWarmList().length;
      let made = 0; const f0 = itemIconCanvas; itemIconCanvas = function () { made++; return f0.apply(this, arguments); };
      const t0 = performance.now(); openPanel('storage'); const ms = Math.round(performance.now() - t0); itemIconCanvas = f0; closePanel();
      return { before, after, made, ms }; });
    t.ok(warm.before >= 60 && warm.after === 0 && warm.made === 0, `the pictures of everything in storage are made ahead, so opening it draws none (${warm.before} to make, ${warm.after} left, ${warm.made} drawn on open, ${warm.ms}ms)`);
    // (v2.3.665) no dark card behind the monster, and every sigil name on one line inside its tile
    await g.page.setViewport({ width: 390, height: 780, deviceScaleFactor: 1 });
    const look = await g.ev(async () => { const d = itemIconCanvas('sproutling_sig').getContext('2d').getImageData(0, 0, 128, 128).data, a = (x, y) => d[(y * 128 + x) * 4 + 3];
      const ids = Object.keys(ITEMS).filter(k => ITEMS[k].type === 'sigil'); P.inv = ids.map(k => ({ id: k, n: 1 })); const out = { corners: [a(6, 8), a(120, 8), a(6, 120)], bad: [], n: 0 };
      for (const tab of ['sigil', 'all']) { stoTab = tab; openPanel('storage'); await new Promise(r => setTimeout(r, 200)); for (const t of panel.querySelectorAll('.stile .tn')) { const r = t.getBoundingClientRect(), b = t.parentElement.getBoundingClientRect(); out.n++; if (r.height > 24 || r.left < b.left - 1 || r.right > b.right + 1) out.bad.push(tab + ':' + t.textContent); } }
      closePanel(); return out; });
    t.ok(look.corners.every(v => v === 0), 'no card behind the monster: the corners are see-through ' + look.corners);
    t.ok(look.n > 400 && !look.bad.length, `every sigil name is on one line inside its tile (${look.n} tiles) ` + look.bad.slice(0, 5));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
