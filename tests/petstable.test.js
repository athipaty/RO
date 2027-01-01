// The pet stable (v2.3.824, js/petstable.js): five companions, one beside you, each with its own name, level and bond
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Petstable', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400);
    const r = await g.ev(() => { const o = {}, R = Math.random, tame = k => { const m = { d: { ...MOBS[k] }, hp: 1, x: P.x + 20, y: P.y, idx: -1 }; mobs.push(m); P.target = m; P.cd.item = 0; const n = invFind('tamecharm').n; Math.random = () => 0; try { useItem('tamecharm'); } finally { Math.random = R; mobs.splice(mobs.indexOf(m), 1); P.target = null; } return n - ((invFind('tamecharm') || {}).n || 0); };
      P.inv = P.inv.filter(e => e.id !== 'tamecharm'); P.inv.push({ id: 'tamecharm', n: 9 }); P.pet = null; delete P.pets; S = computeStats(); const base = { agi: S.agi, flee: S.flee, maxsp: S.maxsp }, t0 = achData().c.tame;
      o.cost = [tame('hopper'), tame('greylupe'), tame('frostwisp'), tame('scarab'), tame('scarab'), tame('cavebat')]; o.first = P.pet.k; o.rest = P.pets.map(p => p.k + p.out); o.n = petCount(); o.tame = achData().c.tame - t0;
      P.pet.name = 'Bun'; P.pet.lv = 4; P.pet.px = 9; P.pet.bond = 2; PL.cd = 0;
      const hap = P.pets[1].happy; PETW.arm = true; PANEL_ACTS.petswap('1'); o.swap = [P.pet.k, P.pet.out, P.pets[1].k, P.pets[1].out, PETW.arm, P.pet.happy === hap]; o.cd = PL.cd >= PL_MOVE.frostwisp.cd; o.sp = S.maxsp > base.maxsp;
      o.save = JSON.parse(JSON.stringify(snapshot().p)).pets.map(p => p.k + (p.name || ''));
      PANEL_ACTS.petswap('1'); o.back = [P.pet.name, P.pet.lv, P.pet.px, P.pet.bond];
      P.pets[0].happy = 0; PANEL_ACTS.petswap('0'); o.hungry = [P.pet.k, P.pet.out]; PANEL_ACTS.petswap('0');
      openPanel('pet'); o.rows = panel.querySelectorAll('.psrow').length; o.free = !!panel.querySelector('.psfree');
      PANEL_ACTS.petarm(); PANEL_ACTS.petrelease(); o.rel = [!!P.pet, petCount()]; PANEL_ACTS.petswap('9'); PANEL_ACTS.petswap('x'); o.same = petCount();
      for (let i = 0; i < 4; i++) { PANEL_ACTS.petrelease(); } o.none = [P.pet, petCount()]; S = computeStats(); o.clean = S.maxsp === base.maxsp && S.flee === base.flee; closePanel();
      P.pet = { k: 'hopper', name: 'Old', happy: 60, out: true }; delete P.pets; o.old = petCount() === 1 && petRoom(); // a hero saved before the stable
      return o; });
    t.ok(r.first === 'hopper' && r.rest.join() === 'greylupefalse,frostwispfalse,scarabfalse,scarabfalse' && r.n === 5, 'the first walks with you, the next four rest ' + JSON.stringify(r.rest));
    t.ok(r.cost.join() === '1,1,1,1,1,0', 'a full stable keeps your charm ' + r.cost); t.ok(r.tame >= 4, 'each one counts as tamed ' + r.tame);
    t.ok(r.swap.join() === 'frostwisp,true,hopper,false,false,true' && r.sp, 'swapping changes places and the bonus ' + r.swap); t.ok(r.cd, 'its helping move starts from its full wait');
    t.ok(r.save.join() === 'greylupe,hopperBun,scarab,scarab', 'the stable is saved ' + r.save); t.ok(r.back.join() === 'Bun,4,9,2', 'name, level and bond are kept ' + r.back);
    t.ok(r.hungry.join() === 'greylupe,false', 'a starving one stays in until fed'); t.ok(r.rows === 4 && !r.free, 'the window lists them');
    t.ok(r.rel.join() === 'true,4' && r.same === 4, 'after a goodbye the next one comes ' + r.rel); t.ok(r.none[0] === null && r.none[1] === 0 && r.clean, 'none left, no bonus left'); t.ok(r.old, 'older heroes keep their pet');
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.slice(0, 2));
  } finally { await g.close(); }
};
