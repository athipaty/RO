// v2.3.141: the last eight map sets (Bramblewind Hills, Mistfall Vale, Amberfield Hollow, Hollowbrook Glen, Pinewatch Ridge, Tidewater Isle, Saltspray Coast, Barrow Deeps)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Sets5', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const out = {};
      const NEW = ['bramble', 'mist', 'amber', 'glen', 'ridge', 'isles', 'coast', 'barrow'];
      out.have = NEW.every(id => RC_SETS.some(s => s.id === id)) && NEW.every(id => RC_SETS.find(s => s.id === id).zones.every(z => ZONES[z] && RC_ZONE[z].id === id));
      // every hunting map now has a set
      out.missing = Object.keys(ZONES).filter(z => (ZONES[z].mobs || []).length && !RC_ZONE[z]).join(',');
      const pic = id => { const c = document.createElement('canvas'); c.width = c.height = 32; drawItemIcon(c.getContext('2d'), id); return c.toDataURL(); };
      const ids = NEW.flatMap(id => ['rcmat_' + id, ...['h', 's', 'a'].flatMap(p => ['rc_' + id + '_' + p, 'rcp_rc_' + id + '_' + p])]);
      out.items = ids.every(id => ITEMS[id]); out.allPics = new Set(ids.map(pic)).size; out.n = ids.length;
      out.everyPic = new Set(RC_RECIPES.map(r => pic(r[0]))).size === RC_RECIPES.length;
      out.lv = NEW.map(id => ITEMS['rc_' + id + '_h'].lv).join(',');
      const wear = id => { P.eq = {}; for (const [p, slot] of [['h', 'head'], ['s', 'shoes'], ['a', 'accessory']]) P.eq[slot] = { id: 'rc_' + id + '_' + p, uid: Math.random(), s: [null] }; S = computeStats(); };
      const off = () => { P.eq = {}; S = computeStats(); };
      enterZone('bramble'); await sleep(800); P.lv = 20;
      const fresh = (hp = 1e6) => { const k = mobs.find(x => !x.dead && !x.d.boss && x.hp > 0); k.hp = k.maxhp = hp; k.ail = null; return k; };
      const killOne = async () => { const k = mobs.find(x => !x.dead && !x.d.boss && x.hp > 0); const e0 = P.exp, l0 = P.lv; hurtMob(k, k.hp + 10, false); await sleep(100); return { d: k.d, e: P.lv === l0 ? P.exp - e0 : null }; };
      // Quick Learner: same monster kind, more EXP
      const expOf = async () => { for (let i = 0; i < 6; i++) { P.lv = 20; P.exp = 0; const r = await killOne(); if (r.e != null) return r; } return {}; };
      off(); const e1 = await expOf(); wear('bramble'); let e2 = await expOf(); for (let i = 0; i < 8 && e2.d !== e1.d; i++) e2 = await expOf(); out.exp = [e1.e, e2.e, e1.d === e2.d];
      // Golden Harvest: a kill (with luck) drops one more piece of loot
      wear('amber'); const rnd0 = Math.random; texts.length = 0; Math.random = () => .05; try { await killOne(); } finally { Math.random = rnd0; } out.harvest = texts.some(x => /Harvest/.test(x.txt));
      // Gull's Grace: after a kill the next skill costs half
      wear('isles'); RCS.gull = false; await killOne(); const sk = Object.keys(SKILLS)[0]; S.maxsp = 1e4; P.sp = 1000; castNow(sk, 1, 40, () => {}); const c1 = 1000 - P.sp; P.sp = 1000; castNow(sk, 1, 40, () => {}); out.gull = [c1, 1000 - P.sp]; P.cd = {};
      // Mist Step: hit → +15 FLEE
      wear('mist'); RCS.mist = 0; const f0 = S.flee; P.hp = S.maxhp; hurtPlayer(1, 'test'); out.mist = [f0, S.flee];
      // Brookside Calm: SP comes back faster out of a fight
      const spIn = async () => { P.target = null; P.hurtT = -99; P.sitting = false; P.sp = 0; const t0 = P.sp; await sleep(2600); return P.sp - t0; };
      off(); const sp1 = await spIn(); wear('glen'); const sp2 = await spIn(); out.calm = [Math.round(sp1), Math.round(sp2)];
      // Bruin Strength (above 70% HP), Pearl Diver (crits), Death's Door (low HP)
      const dealt = (hpF, crit) => { P.hp = Math.max(1, Math.round(S.maxhp * hpF)); const k = fresh(); const b = k.hp; hurtMob(k, 1000, crit); return b - k.hp; };
      off(); const base = dealt(1, false), baseLow = dealt(.5, false), baseCrit = dealt(1, true), baseLowest = dealt(.05, false);
      wear('ridge'); const bru = dealt(1, false), bruMid = dealt(.5, false);
      wear('coast'); const pearl = dealt(1, true), pearlN = dealt(1, false);
      wear('barrow'); const door = dealt(.05, false), doorFull = dealt(1, false);
      out.hits = { base, baseLow, baseCrit, baseLowest, bru, bruMid, pearl, pearlN, door, doorFull };
      P.hp = S.maxhp; off();
      openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50); const tx = document.getElementById('panel').textContent;
      out.panel = ['Bramblethorn Cap', 'Mistveil Hood', 'Sheafgold Hat', 'Glenmoss Circlet', 'Bruinhide Helm', 'Gullwing Helm', 'Siren Crown', 'Gravesilk Hood'].every(n => tx.includes(n)); closePanel();
      return out; });
    const h = r.hits;
    t.ok(r.have, 'the last eight maps have a set: Bramblewind Hills, Mistfall Vale, Amberfield Hollow, Hollowbrook Glen, Pinewatch Ridge, Tidewater Isle, Saltspray Coast, Barrow Deeps');
    t.ok(r.missing === '', `every hunting map has its own set (missing: ${r.missing || 'none'})`);
    t.ok(r.items && r.allPics === r.n && r.everyPic, `every new piece, material and scroll has its own picture (${r.allPics}/${r.n}), and no two pieces of any set look alike`);
    t.ok(r.lv === '12,16,18,20,26,50,60,85', `levels ${r.lv}`);
    t.ok(r.exp[2] && r.exp[1] > r.exp[0], `Quick Learner: more EXP from the same monster (${r.exp.join(' → ')})`);
    t.ok(r.harvest, 'Golden Harvest: a lucky kill drops one more piece of loot');
    t.ok(r.gull[0] === 20 && r.gull[1] === 40, `Gull's Grace: after a kill the next skill costs half, then normal (${r.gull.join(' / ')})`);
    t.ok(r.mist[1] === r.mist[0] + 15, `Mist Step: being hit gives +15 FLEE (${r.mist.join(' → ')})`);
    t.ok(r.calm[1] > r.calm[0] * 1.5, `Brookside Calm: SP comes back faster out of a fight (${r.calm.join(' → ')} in 2.6 s)`);
    t.ok(h.bru > h.base && h.bruMid === h.baseLow, `Bruin Strength: harder hits only above 70% HP (${h.base}/${h.bru}, at half HP ${h.baseLow}/${h.bruMid})`);
    t.ok(h.pearl > h.baseCrit && h.pearlN === h.base, `Pearl Diver: crits hit harder (${h.baseCrit} → ${h.pearl}), normal hits unchanged`);
    t.ok(h.door > h.baseLowest && h.doorFull === h.base, `Death's Door: harder hits at low HP (${h.baseLowest} → ${h.door}), none at full HP`);
    t.ok(r.panel, 'Forge → Map Sets lists the new pieces');
  } finally { await A.close(); }
};
