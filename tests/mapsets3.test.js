// v2.3.139: eight more map sets (Windwhistle Heights, Old Orchard, Old Aurel Ruins, Rustvein Quarry, Thornveil Jungle, Crystal Steppe, Duskwood, Stormcrown Peaks)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Sets3', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const out = {};
      const NEW = ['heights', 'orchard', 'ruins', 'quarry', 'jungle', 'steppe', 'dusk', 'peaks'];
      out.have = NEW.every(id => RC_SETS.some(s => s.id === id)) && NEW.every(id => RC_SETS.find(s => s.id === id).zones.every(z => ZONES[z] && RC_ZONE[z].id === id));
      const pic = id => { const c = document.createElement('canvas'); c.width = c.height = 32; drawItemIcon(c.getContext('2d'), id); return c.toDataURL(); };
      const ids = NEW.flatMap(id => ['rcmat_' + id, ...['h', 's', 'a'].flatMap(p => ['rc_' + id + '_' + p, 'rcp_rc_' + id + '_' + p])]);
      out.items = ids.every(id => ITEMS[id]); out.allPics = new Set(ids.map(pic)).size; out.n = ids.length;
      out.everyPic = new Set(RC_RECIPES.map(r => pic(r[0]))).size === RC_RECIPES.length;
      out.lv = NEW.map(id => ITEMS['rc_' + id + '_h'].lv).join(',');
      const wear = id => { P.eq = {}; for (const [p, slot] of [['h', 'head'], ['s', 'shoes'], ['a', 'accessory']]) P.eq[slot] = { id: 'rc_' + id + '_' + p, uid: Math.random(), s: [null] }; S = computeStats(); };
      const off = () => { P.eq = {}; S = computeStats(); };
      enterZone('jungle'); await sleep(800); P.lv = 99; const real = Math.random;
      const fresh = () => { const k = mobs.find(x => !x.dead && !x.d.boss && x.hp > 0); k.hp = k.maxhp = 1e6; k.ail = null; return k; };
      // Tailwind
      off(); const sp0 = computeStats().speed; wear('heights'); out.wind = [sp0, S.speed];
      // Ripe Bounty
      wear('orchard'); const k = mobs.find(x => !x.dead && !x.d.boss && x.hp > 0); const n0 = (typeof loot !== 'undefined' ? loot : []).filter(l => l.id === 'red').length;
      Math.random = () => 0.05; hurtMob(k, k.hp + 10, false); Math.random = real; await sleep(100); out.bounty = (typeof loot !== 'undefined' ? loot : []).filter(l => l.id === 'red').length > n0;
      // Ancient Ward: the first hit is blocked, the next is not
      wear('ruins'); RCS.ward = 0; P.hp = S.maxhp; hurtPlayer(50, 'test'); const w1 = P.hp === S.maxhp; hurtPlayer(50, 'test'); out.ward = w1 && P.hp < S.maxhp;
      // Bedrock: less damage under 30% HP
      off(); P.hp = Math.round(S.maxhp * .2); let h = P.hp; hurtPlayer(100, 'test'); const plain = h - P.hp;
      wear('quarry'); P.hp = Math.round(S.maxhp * .2); h = P.hp; hurtPlayer(100, 'test'); out.bed = [plain, h - P.hp];
      // Venom Thorns: the attacker takes damage back
      wear('jungle'); P.hp = S.maxhp; const at = fresh(); SFX_ATK = at; const ah = at.hp; hurtPlayer(200, at.d.name); SFX_ATK = null; out.thorns = ah - at.hp;
      // Refraction: a crit gives SP
      wear('steppe'); P.sp = 0; hurtMob(fresh(), 10, false); const noCrit = P.sp; hurtMob(fresh(), 10, true); out.refr = [noCrit, P.sp];
      // Nightbloom: hits heal
      wear('dusk'); P.hp = Math.round(S.maxhp * .5); h = P.hp; hurtMob(fresh(), 2000, false); out.bloom = P.hp - h;
      // Thunderclap: the next hit is 60% bigger and stuns, then waits
      wear('peaks'); RCS.thunder = 0; let f = fresh(); let b = f.hp; hurtMob(f, 1000, false); const t1 = b - f.hp, st = f.ail; f = fresh(); b = f.hp; hurtMob(f, 1000, false); out.thunder = [t1, b - f.hp, st];
      off(); P.hp = S.maxhp;
      openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50); const tx = document.getElementById('panel').textContent;
      out.panel = ['Galecrest Cap', 'Orchardkeeper Hat', 'Aurel Circlet', "Foreman's Hardhat", 'Viperfang Mask', 'Prismglass Crown', 'Gloamantler Crown', 'Stormcrown Helm'].every(n => tx.includes(n)); closePanel();
      return out; });
    t.ok(r.have, 'eight more maps have a set: Windwhistle Heights, Old Orchard, Old Aurel Ruins, Rustvein Quarry, Thornveil Jungle, Crystal Steppe, Duskwood, Stormcrown Peaks');
    t.ok(r.items && r.allPics === r.n && r.everyPic, `every new piece, material and scroll has its own picture (${r.allPics}/${r.n}), and no two pieces of any set look alike`);
    t.ok(r.lv === '10,18,28,42,44,54,72,88', `they fill the levels in between (${r.lv})`);
    t.ok(r.wind[1] > r.wind[0], `Tailwind: always faster (${r.wind.join(' → ')})`);
    t.ok(r.bounty, 'Ripe Bounty: a kill can drop an extra Red Tonic');
    t.ok(r.ward, 'Ancient Ward: one hit is blocked, then it waits');
    t.ok(r.bed[1] < r.bed[0], `Bedrock: less damage under 30% HP (${r.bed.join(' → ')})`);
    t.ok(r.thorns > 0, `Venom Thorns: the attacker takes damage back (${r.thorns})`);
    t.ok(r.refr[0] === 0 && r.refr[1] > 0, `Refraction: only a critical hit gives SP (${r.refr.join(' → ')})`);
    t.ok(r.bloom > 0, `Nightbloom: hits heal you (+${r.bloom})`);
    t.ok(r.thunder[0] > r.thunder[1] * 1.4 && r.thunder[2] === 'stun', `Thunderclap: a bigger hit that stuns, then it waits (${r.thunder.join(' / ')})`);
    t.ok(r.panel, 'Forge → Map Sets lists the new pieces');
  } finally { await A.close(); }
};
