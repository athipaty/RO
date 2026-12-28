// (v2.3.758, user request) boss marks and boss gear forging
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const eq = (a, b, m) => t.ok(a === b, m + (a === b ? '' : ' got ' + a));
  const A = await player('Marks', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800); const o = {}; P.bossMk = {}; P.lv = 12;
      const gear = new Set(); for (const d of Object.values(MOBS)) if (d.boss) for (const [i] of d.drops || []) if (BC_KIND.has(ITEMS[i].type)) gear.add(i);
      o.all = gear.size === BC_LIST.length && BC_LIST.length >= 57;
      o.nums = ['hopcharm', 'warblade', 'lupeears', 'leviheart'].map(i => { const x = BC_BY[i]; return [x.marks, ...Object.values(x.mats), x.gold].join('/'); }).join(' ');
      o.noProfit = BC_LIST.every(x => sellValueOf({ id: x.id, s: Array(bcSlots(x.id)).fill(null) }) <= x.gold); o.slots = ['hopcharm', 'warblade', 'lupeears'].map(bcSlots).join();
      const mk = (id, extra) => { const m = spawnMob(id); Object.assign(m, { x: P.x, y: P.y, myDmg: 5, dead: false }, extra); killMob(m); return bcMarks(id); };
      o.one = mk('hopperchief'); o.two = mk('hopperchief'); o.noHit = mk('hopperchief', { myDmg: 0 }); o.siege = mk('hopperchief', { siege: 1 }); o.normal = mk('sproutling') === 0 && !('sproutling' in P.bossMk);
      o.saved = SAVE_EXTRA.includes('bossMk');
      const x = BC_BY.hopcharm; P.bossMk.hopperchief = 9; for (const [i, k] of Object.entries(x.mats)) giveItem(i, k); P.gold = x.gold + 7;
      PANEL_ACTS.bcmake('hopcharm'); PANEL_ACTS.bcmake('hopcharm'); o.away = P.inv.some(e => e.id === 'hopcharm');
      enterZone('town'); await sleep(400); const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40;
      openPanel('smith'); PANEL_ACTS.smtab('boss'); await sleep(60); const pan = document.getElementById('panel');
      o.rows = pan.querySelectorAll('.bcrow').length; const b = pan.querySelector('.bcrow [data-act="bcmake"]'); o.first = b.dataset.arg + (b.disabled ? ' off' : ' on');
      const n = () => pan.querySelectorAll('.bcrow').length; PANEL_ACTS.bctype('weapon'); o.wep = n() > 0 && n() < o.rows && [...pan.querySelectorAll('[data-act="bcmake"]')].every(e => ITEMS[e.dataset.arg].type === 'weapon');
      PANEL_ACTS.bctype('all'); PANEL_ACTS.bcme(); o.me = n() > 0 && [...pan.querySelectorAll('[data-act="bcmake"]')].every(e => !canEquip(ITEMS[e.dataset.arg])); PANEL_ACTS.bcme(); o.dot = !!pan.querySelector('.bcboard .fdot'); await sleep(700);
      const ore = haveN('emberore'); pan.querySelector('.bcrow [data-act="bcmake"]').click(); await sleep(60); o.armed = !P.inv.some(e => e.id === 'hopcharm') && !!pan.querySelector('.bcarm');
      await sleep(700); pan.querySelector('.bcarm').click(); await sleep(60); o.made = P.inv.filter(e => e.id === 'hopcharm').length; o.got = P.inv.find(e => e.id === 'hopcharm').s.length; o.left = [bcMarks('hopperchief'), P.gold, ore - haveN('emberore')].join();
      PANEL_ACTS.bcmake('hopcharm'); PANEL_ACTS.bcmake('hopcharm'); o.again = P.inv.filter(e => e.id === 'hopcharm').length;
      P.bossMk = { hopperchief: -5, warlord: 'x' }; o.bad = [bcMarks('hopperchief'), bcMarks('warlord')].join();
      showItemCard('hopcharm'); o.card = /0\/8/.test(document.getElementById('itemCard').textContent); return o;
    });
    t.ok(r.all, 'every piece of boss gear has a recipe'); eq(r.nums, '8/20/5/5/4000 20/12/20/20/26500 5/20/5/5/1200 8/5/15/15/75000', 'the agreed numbers');
    t.ok(r.noProfit, 'forging to sell never pays'); eq([r.one, r.two, r.noHit, r.siege].join(), '1,2,2,2', 'one mark a boss, only when you helped, not from invasions');
    t.ok(r.normal && r.saved, 'normal monsters give none; marks are saved'); t.ok(!r.away, 'needs the smithy');
    t.ok(r.rows >= 57 && r.first === 'hopcharm on', 'what you can forge comes first: ' + r.rows + ' ' + r.first); t.ok(r.wep && r.me && r.dot, 'filters: one kind, only what fits, a dot where something is ready'); t.ok(r.armed, 'the first tap asks again');
    eq(r.made + '|' + r.left, '1|1,7,5', 'forges one and takes the cost'); eq(r.slots + '|' + r.got, '3,4,2|3', 'a forged piece has two more slots than usual, four at most'); eq(r.again, 1, 'not without marks'); eq(r.bad, '0,0', 'broken counts read as 0'); t.ok(r.card, 'the item card shows it');
  } finally { await A.close(); }
};
