// (v2.3.733) monsters attack Hearthvale: the call, the battlefield, a wave, falling and the chest, with a stand-in for
// the game server. The server's side (times, waves, points, chests) is tested in center-kitchen-backend.
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Defender', newRoom());
  try {
    const r = await g.ev(async () => {
      const w = ms => new Promise(q => setTimeout(q, ms)), o = {}, sent = [], on = {};
      const sock = { connected: true, on: (e, f) => (on[e] = on[e] || []).push(f), off() {}, emit: (e, d) => sent.push([e, d]) }, got = (e, m) => (on[e] || []).forEach(f => f(m)), has = e => sent.some(x => x[0] === e);
      arenaAttach(sock); const later = mkAfterSave; mkAfterSave = f => f(); ACC.token = 'x'; P.lv = 5; S = computeStats();
      const A = () => document.getElementById('sgA'), H = () => document.getElementById('sgH'), up = e => !!e && !e.hidden && e.getClientRects().length > 0;
      got('siegeNews', { k: 'open', ms: 200000, n: 2 }); o.low = !up(A());
      P.lv = 60; P.st.vit = 40; S = computeStats(); P.hp = S.maxhp; P.exp = 50; sgBar(); o.card = up(A()) && A().textContent; o.today = PANELS.today().includes('data-act="sgjoin"');
      A().querySelector('.no').click(); o.pill = A().className === 'pill' && up(A()); A().querySelector('.pl').click(); o.again = A().className === 'card';
      o.noRoom = (enterZone('siege'), zoneId); A().querySelector('.go').click(); o.ask = has('siegeJoin');
      const base = { lv: 60, hp: 4000, atk: 300, def: 40, flee: 60, hit: 150 }; got('siegeGo', { base, ms: 100000 }); o.zone = zoneId; o.gone = !up(A()); o.npcs = Z.npcs.length + Z.portals.length; o.town = getZone('town').npcs.length > 5 && Z.t.length === getZone('town').t.length; o.stand = canStand(P.x, P.y, 10); o.visited = !P.visited.includes('siege');
      const hud = x => ({ st: 'wave', w: 1, of: 5, h: .8, left: 3, n: 4, ms: 60000, pts: 120, ...x });
      got('siegeHud', hud({ st: 'lobby', w: 0 })); o.lobby = H().textContent; const K = Object.keys(MOBS).find(k => !MOBS[k].boss), BK = Object.keys(MOBS).find(k => MOBS[k].boss && !MOBS[k].world);
      got('siegeWave', { w: 1, of: 5, no: 1, mobs: [{ t: K, u: .5, a: .7 }, { t: K, u: .5, a: .7 }, { t: K, u: 1, a: .7 }] }); got('siegeHud', hud()); o.mobs = mobs.length; o.lv = mobs[0].d.lv; o.hp = mobs[0].d.hp; o.atk = mobs[0].d.atk; o.hud = H().textContent;
      await w(300); o.autoOff = (P.auto = true, await w(300), P.auto === false);
      const inv = JSON.stringify(P.inv), e0 = P.exp, g0 = P.gold; mobs[0].myDmg = 50; killMob(mobs[0]); await w(150); o.noReward = inv === JSON.stringify(P.inv) && P.exp === e0 && P.gold === g0 && !loot.length;
      die('test'); o.down = P.dead && P.exp === e0 && document.getElementById('deathMsg').textContent; SG.down = Date.now() - 1; await w(700); o.up = !P.dead && zoneId === 'siege' && P.hp > 1 && document.getElementById('death').hidden;
      got('siegeWave', { w: 5, of: 5, no: 5, mobs: [{ t: BK, u: 8, a: 1.3, b: 1 }, { t: K, u: .3, a: .7 }] }); got('siegeHud', hud({ w: 5 })); o.boss = mobs[0].d.hp === 32000 && /👑/.test(H().textContent);
      // the way out asks twice, and coming back is possible
      const X = H().querySelector('.x'); X.click(); o.sure = zoneId === 'siege'; X.click(); o.out = zoneId === 'town' && has('siegeLeave') && !up(H()); got('siegeNews', { k: 'on', ms: 0, n: 3 }); o.back = up(A()) && A().className === 'pill'; got('siegeGo', { base, ms: 0 }); got('siegeHud', hud({ w: 5 }));
      const n0 = (invFind('glintstone') || { n: 0 }).n, end = { win: 1, heart: .61, n: 5, rank: 4, pts: 1105, tier: 'gold', top: [{ n: 'A', p: 1500 }, { n: 'B', p: 1300 }, { n: 'C', p: 1200 }, { n: 'Defender', p: 1105 }], items: [{ r: 's1.0', id: 'glintstone', n: 2 }, { r: 's1.1', id: 'gearbox', n: 1 }], boss: BK };
      got('siegeEnd', end); o.items = invFind('glintstone').n - n0; o.ack = sent.filter(x => x[0] === 'spireGot').length; got('spireInfo', { pend: end.items }); o.once = invFind('glintstone').n - n0; await w(2000);
      const R = document.getElementById('sgR'); o.end = !!R && R.querySelectorAll('.r').length === 3 && R.querySelectorAll('.r.me').length === 1 && R.querySelector('.gold').classList.contains('on'); R.querySelector('button').click(); await w(200); o.home = zoneId === 'town' && !document.getElementById('sgR') && !P.dead; o.pop = !!document.getElementById('boxPop'); boxPopClose();
      got('siegeNews', { k: 'over', win: 1, n: 5 }); o.over = !up(A()); const N = new Date(sgNext() + 7 * 36e5); o.next = [750, 1110, 1260].includes(N.getUTCHours() * 60 + N.getUTCMinutes()); mkAfterSave = later; return o;
    });
    const T = (k, n) => t.ok(r[k], n + ' (' + JSON.stringify(r[k]) + ')'), E = (k, v, n) => t.ok(r[k] === v, n + ' (' + JSON.stringify(r[k]) + ')');
    T('low', 'a hero below Lv 10 is not called'); T('card', 'the call is shown'); T('today', 'and on the Today board'); T('pill', 'it folds to a small button'); T('again', 'and opens again'); E('noRoom', 'town', 'no way in without joining'); T('ask', 'the server is asked');
    E('zone', 'siege', 'then the battlefield opens'); T('gone', 'the call goes'); E('npcs', 0, 'nobody and no gate in the way'); T('town', 'the town itself is untouched'); T('stand', 'the hero stands free'); T('visited', 'it is no travel place'); T('lobby', 'get ready'); E('mobs', 3, 'the wave'); E('lv', 60, 'at the hero\'s level'); E('hp', 2000, 'HP'); E('atk', 210, 'attack');
    t.ok(/80%/.test(r.hud) && /1 \/ 5/.test(r.hud), 'the bar: ' + r.hud); T('autoOff', 'auto mode goes off'); T('noReward', 'a kill gives nothing by itself'); T('down', 'falling costs no EXP'); T('up', 'and the hero is up again there'); T('boss', 'the boss'); T('sure', 'leaving asks'); T('out', 'and leads to town'); T('back', 'with a way back');
    E('items', 2, 'the chest'); E('ack', 2, 'is answered'); E('once', 2, 'and comes once'); T('end', 'the list'); T('home', 'back in town'); T('pop', 'the chest opens'); T('over', 'the call ends'); T('next', 'the next time is one of the three');
    t.ok(!g.page.errors.length, 'no page errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
