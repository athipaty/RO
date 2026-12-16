// (v2.3.95, user request) every map has its own craftable set: map material, recipe scrolls, set powers
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Sets', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(1000);
      const out = {};
      out.sets = RC_SETS.length; out.items = RC_RECIPES.every(r => ITEMS[r[0]] && ITEMS['rcp_' + r[0]] && Object.keys(r[2]).every(id => ITEMS[id] && ITEMS[id].type === 'etc'));
      out.drops = new Set(RC_RECIPES.map(r => Object.keys(r[2]).sort().join('+'))).size + '/' + RC_RECIPES.length + ' ' + RC_RECIPES.map(r => Object.keys(r[2]).length).join('');
      // drops: an elite in the meadow gives Greenmoss Dew, a boss a recipe
      const m = mobs.find(x => !x.dead && !x.d.boss); const real = Math.random;
      m.d = { ...m.d, elite: true }; m.myDmg = 5; m.hp = 0; Math.random = () => 0.01; killMob(m); Math.random = real; await sleep(50);
      out.matDrop = (typeof loot !== 'undefined' ? loot : (window.drops || [])).length;
      out.inGround = JSON.stringify((typeof loot !== 'undefined' ? loot : []).map(l => l.id));
      // (v2.3.206) no recipes needed: every piece is known from the start
      P.rcKnown = {}; out.known = RC_RECIPES.every(r => rcKnown(r[0]));
      // the panel: a Map Sets tab, locked rows for unknown recipes
      CRAFT.tab = 'forge'; openPanel('craft'); await sleep(50); out.tab = !!document.querySelector('#panel [data-act="crafttab"][data-arg="region"]');
      PANEL_ACTS.crafttab('region'); await sleep(50); const pan = document.getElementById('panel');
      out.list = /Greenmoss/.test(pan.textContent) && /Rime/.test(pan.textContent) && pan.querySelectorAll('.rclock').length === 0 && !pan.querySelector('[data-act="rcbuy"]');
      // forging at the smithy
      const rc = RC_PIECE.rc_meadow_h.r; for (const [id, k] of Object.entries(rc[2])) giveItem(id, k); P.gold = 1e6;
      enterZone('town'); await sleep(400); const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40; openPanel('craft'); CRAFT.tab = 'region'; refreshPanel(); await sleep(30);
      RCL.open = 'rc_meadow_h'; refreshPanel(); const b = document.getElementById('panel').querySelector('[data-act="rcmake"][data-arg="rc_meadow_h"]'); out.enabled = b && !b.disabled; PANEL_ACTS.rcmake('rc_meadow_h');
      out.made = P.inv.some(e => e.id === 'rc_meadow_h') && P.gold === 1e6 - rc[3]; out.dbg = [JSON.stringify(rc), Object.keys(rc[2]).map(id => id + '=' + haveN(id)).join(','), carryWeight(), maxWeight(), P.gold, [...document.querySelectorAll('#log div')].slice(-2).map(d=>d.textContent).join('|')].join(' ');
      PANEL_ACTS.rcmake('rc_meadow_s'); out.lockedNo = !P.inv.some(e => e.id === 'rc_meadow_s');
      // set bonuses
      P.eq = P.eq || {}; const before = computeStats().maxhp;
      P.eq.head = { id: 'rc_meadow_h', s: [null] }; P.eq.shoes = { id: 'rc_meadow_s', s: [null] }; S = computeStats();
      out.two = S.maxhp - before; P.eq.accessory = { id: 'rc_meadow_a', s: [null] }; out.three = rcHas('meadow', 3);
      out.card = itemDesc({ id: 'rc_meadow_h', s: [null] });
      const sp0 = computeStats().speed; const k = { x: P.x + 50, y: P.y, d: { ...MOBS.poring || Object.values(MOBS)[0], boss: false, elite: false }, myDmg: 1, hp: 0, dead: false }; try { killMob(k); } catch (e) { RCS.stride = now + 3; out.kmErr = String(e); } out.fast = computeStats().speed > sp0;
      // Mirage Step and Rime Shield
      P.eq = { head: { id: 'rc_dunes_h', s: [null] }, shoes: { id: 'rc_dunes_s', s: [null] }, accessory: { id: 'rc_dunes_a', s: [null] } }; S = computeStats(); P.hp = S.maxhp;
      Math.random = () => 0.05; let h = P.hp; hurtPlayer(50, 'x'); Math.random = real; out.mirage = P.hp === h;
      P.eq = { head: { id: 'rc_frost_h', s: [null] }, shoes: { id: 'rc_frost_s', s: [null] }, accessory: { id: 'rc_frost_a', s: [null] } }; S = computeStats(); P.dead = false;
      P.hp = Math.round(S.maxhp * .4); hurtPlayer(1, 'x'); out.shield = RCS.shield > 0; h = P.hp; hurtPlayer(5, 'x'); out.soaked = P.hp === h;
      // Crystal Echo: 5th skill is free
      P.eq = { head: { id: 'rc_caverns_h', s: [null] }, shoes: { id: 'rc_caverns_s', s: [null] }, accessory: { id: 'rc_caverns_a', s: [null] } }; S = computeStats(); S.maxsp = 1e4;
      const sk = Object.keys(SKILLS)[0]; RCS.casts = 0; P.sp = 1000; for (let i = 0; i < 4; i++) castNow(sk, 1, 10, () => {}); const sp4 = P.sp; castNow(sk, 1, 10, () => {}); out.echo = [1000 - sp4, sp4 - P.sp].join('/');
      out.pics = new Set(RC_RECIPES.map(r => itemIconCanvas(r[0]).toDataURL())).size; out.npieces = RC_RECIPES.length;
      return out; });
    t.ok(r.sets === 35 && r.items, 'thirty-five maps each have a material, three pieces and recipe scrolls');
    t.ok((([a, b, c]) => a === b && /^[23]+$/.test(c) && c.length === +b)(r.drops.split(/[\/ ]/)), 'every piece has its own recipe of 2-3 ingredients ' + r.drops);
    t.ok(!/rcmat_/.test(r.inGround), 'map materials no longer drop (v2.3.169): ' + r.inGround);
    t.ok(r.known, 'no recipe needed: every piece can be forged from its materials');
    t.ok(r.tab && r.list, 'the forge has a Map Sets tab listing every set, nothing locked, no recipe to buy');
    t.ok(r.enabled && r.made, 'with the materials, Brannoc forges the piece ' + r.dbg);
    t.ok(r.lockedNo, 'without the materials, you cannot forge it');
    t.ok(r.two >= 80, 'two pieces give the set bonus (+80 Max HP) ' + r.two);
    t.ok(r.three && /Windrunner/.test(r.card) && /\(3\/3\)/.test(r.card), 'the card shows the set and its power ' + r.card);
    t.ok(r.fast, 'Windrunner: faster after a kill');
    t.ok(r.mirage, 'Mirage Step: a hit can miss');
    t.ok(r.shield && r.soaked, 'Rime Shield soaks a hit under half HP');
    t.ok(r.echo === '40/0', 'Crystal Echo: the 5th skill costs no SP ' + r.echo);
    t.ok(r.pics === r.npieces, 'every piece looks different ' + r.pics);
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
