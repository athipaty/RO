// v2.3.805: The Gate Warden Sigil's ★ power, Hold the Gate: 3% less damage for each monster near, five at most
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Gater', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { running = false; P.tut = 'done'; P.lv = 80; P.pet = null; P.buffs = {}; const o = { off: [], one: [], rad: [], two: [], over: [] }, id = 'gatewarden_sig', ar = Object.keys(ITEMS).find(k => ITEMS[k].type === 'armor' && !ITEMS[k].b), kind = Object.keys(MOBS).find(k => !MOBS[k].boss);
      const wear = (...s) => { for (const k in P.eq) P.eq[k] = null; P.eq.armor = { id: ar, uid: 1, r: 0, s }; BCS.t = {}; BCS.n = {}; S = computeStats(); };
      const near = (n, far = 0) => { mobs.length = 0; for (let i = 0; i < n + far; i++) { const m = spawnMob(kind); if (!mobs.includes(m)) mobs.push(m); m.x = P.x + (i < n ? 30 + i : 400); m.y = P.y; m.dead = false; m.dying = 0; } };
      const took = () => { P.hp = S.maxhp = 1e7; P.dead = false; hurtPlayer(10000, 'x'); return 1e7 - P.hp; };
      const each = (a, ...s) => { for (const n of [0, 1, 3, 5, 8]) { near(n, 2); wear(...s); const w = took(); near(0); const b = took(); a.push(Math.round((1 - w / b) * 1000) / 10); } };
      each(o.off); each(o.one, id); each(o.rad, radId(id)); each(o.two, id, id); each(o.over, id, id, id);
      wear(id); near(3); fx.length = 0; took(); o.fx = fx.filter(f => f.k === 'bcGate').length; took(); o.fx2 = fx.filter(f => f.k === 'bcGate').length; near(2); BCS.t = {}; fx.length = 0; took(); o.fxFew = fx.filter(f => f.k === 'bcGate').length;
      const a0 = ctx.globalAlpha; for (let a = 0; a <= 1.001; a += .05) FXK.bcGate({ x: P.x, y: P.y, d: 1 }, Math.min(1, a)); o.clean = ctx.globalAlpha === a0;
      near(4); o.row = buffList().find(b => b.id === 'bcx_gate'); o.tip = btInfo('bcx_gate').stats; near(0); o.gone = !buffList().some(b => b.id === 'bcx_gate') && btInfo('bcx_gate') === null;
      o.desc = itemDesc({ id }); o.b = JSON.stringify(ITEMS[id].b); o.box = sgsRead().pow[0]; return o; });
    t.ok(r.off.every(x => !x), 'nothing without the sigil ' + r.off);
    t.ok(String(r.one) === '0,3,9,15,15', '3% for each monster near, five at most, far ones do not count: ' + r.one);
    t.ok(String(r.rad) === '0,4.5,13.5,22.5,22.5' && String(r.two) === '0,6,18,30,30' && String(r.over) === String(r.two), `Radiant 1.5x, two 2x, a third adds nothing: ${r.rad} | ${r.two} | ${r.over}`);
    t.ok(r.fx === 1 && r.fx2 === 1 && r.fxFew === 0 && r.clean, 'the gate drops with 3 or more near, not at every hit');
    t.ok(r.row && r.row.txt === '−12%' && r.row.n === 4 && /−12%/.test(r.tip.join()) && r.gone, 'the buff row says how much right now ' + JSON.stringify([r.row, r.tip]));
    t.ok(/★ Hold the Gate/.test(r.desc) && r.b === '{"def":7,"vit":2,"maxhp":360}' && r.box.id === 'gatewarden', 'said on the sigil and in the Equipment box; its stats as before ' + r.b);
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors);
  } finally { await g.close(); }
};
