// v2.3.140: eight more map sets (Goldleaf Downs, Willowmere Farms, Reedwater Marsh, Thornmere Wilds, Eaglecrest Crags, Redrock Canyon, Ashfall Barrens, Hollowmoor)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Sets4', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const out = {};
      const NEW = ['downs', 'farms', 'marsh', 'thornmere', 'crags', 'canyon', 'barrens', 'moor'];
      out.have = NEW.every(id => RC_SETS.some(s => s.id === id)) && NEW.every(id => RC_SETS.find(s => s.id === id).zones.every(z => ZONES[z] && RC_ZONE[z].id === id));
      const pic = id => { const c = document.createElement('canvas'); c.width = c.height = 32; drawItemIcon(c.getContext('2d'), id); return c.toDataURL(); };
      const ids = NEW.flatMap(id => ['rcmat_' + id, ...['h', 's', 'a'].flatMap(p => ['rc_' + id + '_' + p, 'rcp_rc_' + id + '_' + p])]);
      out.items = ids.every(id => ITEMS[id]); out.allPics = new Set(ids.map(pic)).size; out.n = ids.length;
      out.everyPic = new Set(RC_RECIPES.map(r => pic(r[0]))).size === RC_RECIPES.length;
      out.lv = NEW.map(id => ITEMS['rc_' + id + '_h'].lv).join(',');
      const wear = id => { P.eq = {}; for (const [p, slot] of [['h', 'head'], ['s', 'shoes'], ['a', 'accessory']]) P.eq[slot] = { id: 'rc_' + id + '_' + p, uid: Math.random(), s: [null] }; S = computeStats(); };
      const off = () => { P.eq = {}; S = computeStats(); };
      enterZone('canyon'); await sleep(800); P.lv = 99;
      const fresh = (hp = 1e6) => { const k = mobs.find(x => !x.dead && !x.d.boss && x.hp > 0); k.hp = k.maxhp = hp; k.ail = null; return k; };
      const kill = async () => { const k = mobs.find(x => !x.dead && !x.d.boss && x.hp > 0); hurtMob(k, k.hp + 10, false); await sleep(100); };
      // Gold Rush
      off(); const g0 = sfxGold(1000); wear('downs'); out.gold = [g0, sfxGold(1000)];
      // Hearty Meal
      off(); giveItem('red', 2); P.cd = {}; P.hp = 10; useItem('red'); const plain = P.hp - 10; wear('farms'); P.cd = {}; P.hp = 10; useItem('red'); out.meal = [plain, P.hp - 10];
      // Reedwater Rally: faster recovery under 40% HP
      wear('marsh'); P.hp = Math.round(S.maxhp * .2); const h0 = P.hp; await sleep(2200); out.rally = P.hp - h0; out.regen = S.regen;
      // Wildroot: stacks up to 3
      wear('thornmere'); const a0 = computeStats().atk; RCS.root = 0; RCS.rootT = 0; for (let i = 0; i < 4; i++) await kill(); out.root = [a0, S.atk, RCS.root];
      // Sky Hunter (above 80%) and Sunset Strike (under 30%)
      const dealt = (f) => { const k = fresh(); k.hp = Math.round(k.maxhp * f); const b = k.hp; hurtMob(k, 1000, false); return b - k.hp; };
      off(); const base = dealt(.9); wear('crags'); const sky = dealt(.9), skyMid = dealt(.5); wear('canyon'); const sun = dealt(.2), sunMid = dealt(.5); out.hunt = [base, sky, skyMid, sun, sunMid];
      // Cinder Aura: a monster right next to you gets burned
      wear('barrens'); const nb = fresh(); nb.x = P.x + 20; nb.y = P.y; const nh = nb.hp; await sleep(3300); out.aura = nh - nb.hp;
      // Last Stand: a knockout blow leaves you standing, once
      wear('moor'); RCS.stand = 0; P.hp = 5; hurtPlayer(99999, 'test'); out.stand = [!P.dead, P.hp]; P.hp = 5; hurtPlayer(99999, 'test'); out.stand2 = P.dead;
      if (P.dead) { P.dead = false; P.hp = S.maxhp; }
      off();
      openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50); const tx = document.getElementById('panel').textContent;
      out.panel = ["Shepherd's Cap", 'Straw Sunhat', 'Reedweave Hood', 'Thornhide Helm', 'Cragfeather Helm', 'Redrock Visor', 'Ashveil Hood', 'Wightmoss Cowl'].every(n => tx.includes(n)); closePanel();
      return out; });
    t.ok(r.have, 'eight more maps have a set: Goldleaf Downs, Willowmere Farms, Reedwater Marsh, Thornmere Wilds, Eaglecrest Crags, Redrock Canyon, Ashfall Barrens, Hollowmoor');
    t.ok(r.items && r.allPics === r.n && r.everyPic, `every new piece, material and scroll has its own picture (${r.allPics}/${r.n}), and no two pieces of any set look alike`);
    t.ok(r.lv === '7,13,16,23,29,33,47,76', `levels ${r.lv}`);
    t.ok(r.gold[1] > r.gold[0], `Gold Rush: more gold (${r.gold.join(' → ')})`);
    t.ok(r.meal[1] > r.meal[0], `Hearty Meal: tonics heal more (${r.meal.join(' → ')})`);
    t.ok(r.rally > r.regen * 3, `Reedwater Rally: faster recovery under 40% HP (+${r.rally} in 2 s, usual ${r.regen}/s)`);
    t.ok(r.root[1] > r.root[0] && r.root[2] === 3, `Wildroot: ATK grows with kills, up to 3 stacks (${r.root.join(' / ')})`);
    t.ok(r.hunt[1] > r.hunt[0] && r.hunt[2] === r.hunt[0] && r.hunt[3] > r.hunt[0] && r.hunt[4] === r.hunt[0], `Sky Hunter and Sunset Strike hit harder only at high / low HP (${r.hunt.join(' / ')})`);
    t.ok(r.aura > 0, `Cinder Aura burns a monster next to you (${r.aura})`);
    t.ok(r.stand[0] && r.stand[1] > 5 && r.stand2, `Last Stand: a knockout blow leaves you standing (HP ${r.stand[1]}), then waits`);
    t.ok(r.panel, 'Forge → Map Sets lists the new pieces');
  } finally { await A.close(); }
};
