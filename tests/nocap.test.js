// v2.3.59 (user request): no stat stops growing. Cast time, double attack, damage cut, attack speed and DEX's cast cut
// used to stop dead at a top, so new gear added nothing to the Status window. Now more always counts (less and less),
// and a strong enough caster casts instantly.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Nocap', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(500);
    const r = await g.ev(() => {
      const keep = P.buffs, at = b => { P.buffs = { t: { name: 't', until: now + 99, b } }; S = computeStats(); return { ...S }; };
      const a = at({ cast: 70, dbl: 60, dmgred: 50, aspd: 300 }), b = at({ cast: 90, dbl: 80, dmgred: 70, aspd: 900 }), c = at({ cast: 400, dbl: 400, dmgred: 400, aspd: 9000 });
      const lo = at({ cast: 40, dbl: 20, dmgred: 10 });
      const dex0 = P.st.dex; P.st.dex = 90; const d90 = at({ cast: 0 }); const ct90 = castTime('meteor');
      P.st.dex = 130; at({ cast: 0 }); const ct150 = castTime('meteor');
      P.st.dex = 99; at({ cast: 75 }); const inst = castTime('emberbolt'), big = castTime('meteor');
      P.st.dex = dex0; P.buffs = keep; S = computeStats();
      return { a, b, c, lo, ct90, ct150, inst, big, d90: d90.dex };
    });
    t.ok(r.lo.cast === 40 && r.lo.dbl === 20 && r.lo.dmgred === 10, 'below the old tops a bonus still counts in full');
    t.ok(r.b.cast > r.a.cast && r.c.cast > r.b.cast && r.c.cast < 100, `cast time keeps growing past 70% but never reaches 100% (${r.a.cast} → ${r.b.cast} → ${r.c.cast})`);
    t.ok(r.b.dbl > r.a.dbl && r.c.dbl > r.b.dbl && r.c.dbl < 100, `double attack keeps growing past 60% (${r.a.dbl} → ${r.b.dbl} → ${r.c.dbl})`);
    t.ok(r.b.dmgred > r.a.dmgred && r.c.dmgred > r.b.dmgred && r.c.dmgred < 90, `damage cut keeps growing past 50%, never past 90% (${r.a.dmgred} → ${r.b.dmgred} → ${r.c.dmgred})`);
    t.ok(r.c.delay < r.b.delay && 1 / r.c.delay > 5 && 1 / r.c.delay < 8, `attack speed passes 5 a second, toward 8 (${(1 / r.c.delay).toFixed(2)}/s, ASPD ${aspdOfSafe(r.c.delay)})`);
    t.ok(r.ct150 < r.ct90 && r.ct150 > 0, `DEX past 90 still shortens casting (${r.ct90.toFixed(3)}s → ${r.ct150.toFixed(3)}s)`);
    t.ok(r.inst === 0 && r.big > 0, `a cast under 0.1 s is instant: Ember Bolt ${r.inst}s, Meteor still ${r.big.toFixed(3)}s`);
    t.ok(await g.ev(() => aspdOf(1 / 7) > 190), 'the ASPD number goes past the old 190');
  } finally { await g.close(); }
};
function aspdOfSafe(d) { return Math.round(200 - 50 * d); }
