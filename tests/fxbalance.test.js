// v2.3.669: skill effects are balanced in one place (js/fxbalance.js): soft flash, fainter wide washes, larger small skills.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => { const g = await player('Bal', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(() => { const o = {};
      const seen = [], fr = ctx.fillRect; ctx.fillRect = function () { seen.push(ctx.fillStyle); return fr.apply(this, arguments); };
      ts2Flash('#ffffff', .5); delete ctx.fillRect; o.flash = +(/([\d.]+)\)$/.exec(seen[0]) || [0, 1])[1];
      // the names in the table all exist
      o.missing = [...Object.keys(FXB.wash), ...Object.keys(FXB.grow)].filter(k => !FXK[k]);
      // every drawer still draws, and leaves the canvas as it was (gradients outside a skill effect are untouched)
      const g0 = ctx.createRadialGradient(0, 0, 0, 0, 0, 200); o.plain = !Object.prototype.hasOwnProperty.call(g0, 'addColorStop');
      o.radius = SKILLS.savagevolley.radius; return o; });
    t.ok(r.flash > 0 && r.flash <= .09, 'a skill flash is a soft blink, not a white screen (' + r.flash + ')');
    t.ok(r.missing.length===0, 'every effect named in the table exists');
    t.ok(r.plain, 'gradients outside a skill effect are left alone');
    const d = await g.ev(async () => { enterZone('meadow'); const m = mobs.find(x => !x.dead); m.hp = 1e7; m.d = { ...m.d, hp: 1e7, atk: 0 }; P.x = m.x - 40; P.y = m.y; S = computeStats();
      const o = {}; for (const id of ['ambush', 'savagevolley']) { fx = []; id === 'ambush' ? SKILLS[id].run(5, m) : SKILLS[id].run(5, m.x, m.y); const f = fx.find(q => q.k === (id === 'ambush' ? 'fbAmbush' : 'fbVolley'));
        o[id] = f ? (f.r || 1) : 0; o[id + 'Old'] = fx.some(q => q.k === 'arrowfall'); if (f) for (const a of [0, .1, .3, .6, .95, 1]) { ctx.save(); FXK[f.k](f, a); ctx.restore(); } } return o; });
    t.ok(d.ambush, 'Ambush has its own effect'); t.ok(d.savagevolley===r.radius, 'the Savage Volley rim is the true size of the skill'); t.ok(!d.savagevolleyOld, 'without the old thin arrows');
    await wait(300);
  } finally { await g.close(); } };
