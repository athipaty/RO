// v2.3.138: six more map sets (Cinder Crypt, Mirelight Fen, Sunken Grotto, Skyreach Glacier, Cinderpeak Caldera + Molten Depths, Starfall Expanse)
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Sets2', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const out = {};
      const NEW = ['crypt', 'fen', 'grotto', 'glacier', 'caldera', 'starfall'];
      out.have = NEW.every(id => RC_SETS.some(s => s.id === id));
      out.zones = NEW.every(id => RC_SETS.find(s => s.id === id).zones.every(z => ZONES[z] && RC_ZONE[z].id === id));
      // every piece, material and scroll has its own picture (not the plain fallback)
      const pic = id => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); drawItemIcon(g, id); return c.toDataURL(); };
      const ids = NEW.flatMap(id => ['rcmat_' + id, ...['h', 's', 'a'].flatMap(p => ['rc_' + id + '_' + p, 'rcp_rc_' + id + '_' + p])]);
      out.items = ids.every(id => ITEMS[id]); out.allPics = new Set(ids.map(pic)).size; out.n = ids.length; out.pics = new Set(NEW.flatMap(id => ['h', 's', 'a'].map(p => pic('rc_' + id + '_' + p)))).size;
      // levels go up, and every piece needs its map's material
      out.lv = NEW.map(id => ITEMS['rc_' + id + '_h'].lv).join(','); out.mat = NEW.every(id => ['h', 's', 'a'].every(p => { const m = RC_PIECE['rc_' + id + '_' + p].r[2]; return !m['rcmat_' + id] && Object.keys(m).length >= 2; }));
      const wear = id => { P.eq = {}; for (const [p, slot] of [['h', 'head'], ['s', 'shoes'], ['a', 'accessory']]) P.eq[slot] = { id: 'rc_' + id + '_' + p, uid: Math.random(), s: [null] }; S = computeStats(); };
      const off = () => { P.eq = {}; S = computeStats(); };
      out.worn = (wear('crypt'), rcWorn('crypt'));
      // Soul Harvest: a kill gives SP back
      enterZone('crypt'); await sleep(800); P.lv = 99; wear('crypt'); const kill = async () => { const k = mobs.find(x => !x.dead && !x.d.boss && x.hp > 0); hurtMob(k, k.hp + 10, false); await sleep(100); return k; };
      P.sp = 0; await kill(); out.soul = P.sp > 0;
      // Falling Star: a kill raises ATK
      wear('starfall'); const a0 = computeStats().atk; RCS.star = 0; await kill(); out.star = [a0, S.atk]; let m;
      // Mire Grip: a hit freezes, once every 5 s
      wear('fen'); RCS.mire = 0; m = mobs.find(x => !x.dead && !x.d.boss); m.hp = m.maxhp = 1e6; hurtMob(m, 10, false); out.mire = m.ail === 'freeze';
      // Glacial Edge: a critical hit freezes
      wear('glacier'); RCS.glace = 0; const m2 = mobs.find(x => !x.dead && !x.d.boss && x !== m); m2.hp = m2.maxhp = 1e6; m2.ail = null; hurtMob(m2, 10, false); const noCrit = m2.ail !== 'freeze'; hurtMob(m2, 10, true); out.glace = noCrit && m2.ail === 'freeze';
      // Ember Burst: the next hit also hurts a monster next to it
      wear('caldera'); RCS.ember = 0; const live = mobs.filter(x => !x.dead && !x.d.boss).slice(0, 2); for (const x of live) { x.hp = x.maxhp = 1e6; } live[1].x = live[0].x + 30; live[1].y = live[0].y;
      const h1 = live[1].hp; hurtMob(live[0], 1000, false); out.ember = h1 - live[1].hp; const h2 = live[1].hp; hurtMob(live[0], 1000, false); out.emberCd = h2 - live[1].hp;
      // Tidal Mending: heals while fighting
      wear('grotto'); P.hp = Math.round(S.maxhp * .5); const hp0 = P.hp; P.target = live[0]; for (let i = 0; i < 18 && P.hp <= hp0; i++) { P.hurtT = now; await sleep(500); } out.tide = P.hp > hp0; P.target = null;
      off();
      // the forge and the Library list them
      openPanel('craft'); PANEL_ACTS.crafttab('region'); await sleep(50); const tx = document.getElementById('panel').textContent;
      out.panel = ['Gravewarden Hood', 'Bogwitch Hat', 'Pearlcrest Helm', 'Skyreach Visor', 'Magmaforged Helm', 'Starfall Diadem'].every(n => tx.includes(n)); closePanel();
      return out; });
    t.ok(r.have && r.zones, 'six more maps have a set: Cinder Crypt, Mirelight Fen, Sunken Grotto, Skyreach Glacier, Cinderpeak Caldera (with Molten Depths), Starfall Expanse');
    t.ok(r.items && r.pics === 18 && r.allPics === r.n, `every new piece, material and recipe scroll has its own picture (${r.allPics}/${r.n})`);
    t.ok(r.lv === '38,58,62,68,86,93' && r.mat, `they cover the higher levels (${r.lv}) and each piece is made from the map's everyday drops (no map material, v2.3.169)`);
    t.ok(r.worn === 3, 'all three pieces count as the set');
    t.ok(r.soul, 'Soul Harvest: a kill gives SP back');
    t.ok(r.star[1] > r.star[0], `Falling Star: a kill raises ATK (${r.star.join(' → ')})`);
    t.ok(r.mire, 'Mire Grip: a hit freezes the monster in mud');
    t.ok(r.glace, 'Glacial Edge: only a critical hit freezes');
    t.ok(r.ember > 0 && r.emberCd === 0, `Ember Burst: the next hit also hurts a monster next to it (${r.ember}), then waits 8 s`);
    t.ok(r.tide, 'Tidal Mending: heals while fighting');
    t.ok(r.panel, 'Forge → Map Sets lists the new pieces');
  } finally { await A.close(); }
};
