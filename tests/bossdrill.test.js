// (v2.3.762, owner's design) 3 sigil slots at most by luck; boss gear drops with 1-3 and can be cut up to 4
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const eq = (a, b, m) => t.ok(a === b, m + (a === b ? '' : ' got ' + a));
  const A = await player('Cutter', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), o = {}; P.tut = 'done'; await sleep(600);
      const share = id => { const c = [0, 0, 0, 0, 0]; for (let i = 0; i < 1000; i++) c[rollSlotsFor(id, (i + .5) / 1000)]++; return c.join('/'); };
      o.drop = [share('hopcharm'), share('warblade'), share('lupeears')].join(' ');
      o.cap = GEAR.length && Object.keys(ITEMS).filter(i => GEAR.includes(ITEMS[i].type)).every(i => rollSlotsFor(i, .999) <= 3);
      const cost = (id, n) => { const c = bdCost({ id, s: Array(n).fill(null) }); return c ? [c.marks, c.mats, c.gold, +c.rad].join('/') : 'full'; };
      o.cost = ['hopcharm', 'warblade', 'lupeears'].map(i => [0, 1, 2, 3, 4].map(n => cost(i, n)).join(' ')).join('\n');
      const hop = BC_BY.hopcharm, rad = Object.keys(ITEMS).find(i => ITEMS[i].radiant), sig = 'sproutling_sig';
      P.lv = 60; P.inv = [{ id: 'hopcharm', uid: 7001, r: 3, s: [sig] }]; P.eq.weapon = { id: 'warblade', uid: 7002, s: [null, null, null, null] };
      const e = P.inv[0], cut = async twice => { const g0 = P.gold; PANEL_ACTS.bdcut('inv:7001'); if (twice) PANEL_ACTS.bdcut('inv:7001'); o.paid = g0 - P.gold; await sleep(20); return e.s.length; };
      const give = n => { P.bossMk = { hopperchief: n }; giveItem(hop.mat, 100); P.gold = 2e6; };
      give(5); P.x = 5 * TILE; P.y = 14 * TILE; o.away = await cut(true);
      const sm = Z.npcs.find(n => n.role === 'smith'); P.x = sm.x + 40; P.y = sm.y + 40; openPanel('smith'); PANEL_ACTS.smtab('boss'); await sleep(60);
      const pan = document.getElementById('panel'); o.forge = !!pan.querySelector('.bcrow'); pan.querySelector('[data-act="bdmode"][data-arg="1"]').click(); await sleep(60);
      o.tiles = pan.querySelectorAll('.bdtile').length; o.old = bdCost(P.eq.weapon) === null;
      o.one = await cut(false); o.two = await cut(true); o.left = [bcMarks('hopperchief'), haveN(hop.mat), o.paid].join(); o.kept = e.s[0] === sig && e.r === 3;
      o.poor = await cut(true); give(10); o.three = await cut(true);
      give(25); giveItem(rad, 2); PANEL_ACTS.bdpick('inv:7001'); await sleep(30); o.shut = pan.querySelectorAll('.bdways').length; pan.querySelector('.bdhow').click(); await sleep(30); o.ways = o.shut + '>' + pan.querySelectorAll('.bdrad .bdways li').length; showItemCard(rad); const ic = document.getElementById('itemCard'); o.card = ic.querySelectorAll('.bdways li').length + '|' + /Look for it from/.test(ic.textContent); showItemCard(sig); o.plain = ic.querySelectorAll('.bdways').length; hideItemCard(); o.noPick = await cut(true); PANEL_ACTS.bdrad(rad); await sleep(30); o.btn = !pan.querySelector('.bdgo').disabled; o.four = await cut(true); o.radLeft = haveN(rad);
      give(99); o.max = await cut(true); o.txt = pan.querySelector('.bdcard').textContent.includes('4 slots'); o.valid = validEntry(e, true).s.length; return o;
    });
    eq(r.drop, '0/750/180/70/0 0/200/550/250/0 0/750/180/70/0', 'boss gear drops with 1, 2 or 3 slots at the agreed chances'); t.ok(r.cap, 'no find has more than 3 slots');
    eq(r.cost, '5/10/50000/0 5/10/50000/0 10/20/200000/0 25/40/1000000/1 full\n8/3/50000/0 8/3/50000/0 15/5/200000/0 40/12/1000000/1 full\n3/10/50000/0 3/10/50000/0 5/20/200000/0 10/40/1000000/1 full', 'the agreed costs, harder for each slot');
    eq(r.away, 1, 'needs the smithy'); t.ok(r.forge && r.tiles === 2 && r.old, 'forging and cutting each have a page; an old 4-slot piece is left as it is');
    eq(r.one + ',' + r.two, '1,2', 'asks for a second tap, then cuts'); eq(r.left, '0,90,50000', 'takes the marks, materials and gold'); t.ok(r.kept, 'its sigil and refine stay');
    eq(r.poor + ',' + r.three, '2,3', 'not without the marks'); eq(r.noPick, 3, 'the fourth waits until you pick a Radiant'); t.ok(r.btn, 'then the button opens'); eq(r.four + ',' + r.radLeft, '4,1', 'one Radiant is used up');
    eq([r.ways, r.card, r.plain].join(), '0>4,4|false,0', 'a tap on the page and every Radiant card say where Radiants come from');
    eq(r.max, 4, 'never more than four'); t.ok(r.txt && r.valid === 4, 'says so, and a trade keeps all four');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
