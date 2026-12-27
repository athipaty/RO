// (v2.3.730) the Sigil Spire's own window, room, blessings and shop, with a stand-in for the game server.
// The server's side (plans, coins, ranks) is tested in center-kitchen-backend.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Climber', newRoom());
  try {
    const r = await g.ev(async () => {
      const w = ms => new Promise(q => setTimeout(q, ms)), o = {}, sent = [], on = {};
      { const b = Z.buildings.find(b => b.name === 'Sigil Spire'), n = Z.npcs.filter(n => n.role === 'spire'), G = b && spTwGeo(b); o.tower = !!b && n.length === 1 && canStand(n[0].x, n[0].y + 14, 10) && spTowerTap(TB_P(G.cx, G.cy, 90)) === n[0] && !spTowerTap(TB_P(G.cx + 200, G.cy - 200, 90)); }
      const sock = { connected: true, on: (e, f) => (on[e] = on[e] || []).push(f), off() {}, emit: (e, d) => sent.push([e, d]) }, got = (e, m) => (on[e] || []).forEach(f => f(m));
      arenaAttach(sock); const saveLater = mkAfterSave; mkAfterSave = f => f(); ACC.token = 'x';
      P.lv = 60; P.st.vit = 40; S = computeStats(); P.hp = S.maxhp; P.exp = 50;
      const info = { best: 7, starts: [1, 6], coins: 210, got: 24, max: 100, week: 7, rank: 1, minLv: 30, ends: 3e8, title: 1, paid: [], top: [{ n: 'Climber', c: P.cls, l: 60, f: 7, me: 1 }],
        shop: { glintstone: { c: 8 }, stormsword: { c: 50 }, geodebulwark: { c: 200, b: 1 } }, pend: [], run: 0 };
      openPanel('spire'); o.ask = sent.some(x => x[0] === 'spireInfo'); got('spireInfo', info); o.win = panel.textContent; o.starts = panel.querySelectorAll('[data-act="spgo"]').length; o.title = achData().got.spire1 > 0;
      o.noRoom = (enterZone('spire'), zoneId);
      const mob = { t: 'emberfox', l: 55, h: 500, a: 20 }, T = MOBS.emberfox ? 'emberfox' : Object.keys(MOBS)[0]; mob.t = T;
      const floor = f => ({ floor: f, boss: false, lv: 55, ms: 92500, of: 90000, intro: 2500, mobs: [mob, mob], bless: { vital: 1, fury: 1, shield: 1, leech: 1 }, from: 1 });
      const hp0 = S.maxhp, atk0 = S.atk; got('spireFloor', floor(1)); await w(400);
      o.zone = zoneId; o.mobs = mobs.length; o.lv = mobs[0].d.lv; o.vital = S.maxhp / hp0; o.fury = S.atk > atk0; o.shield = SP.sh > 0; o.hud = document.getElementById('spH').textContent; o.stand = zoneId === "spire" && canStand(P.x, P.y, 10); o.noVisit = !P.visited.includes('spire');
      const h1 = P.hp; hurtPlayer(10, mobs[0]); o.absorbed = P.hp === h1;
      P.auto = true; await w(300); o.autoOff = P.auto === false;
      for (const a of ACH) if (!achData().got[a[0]]) achData().got[a[0]] = 1; // an achievement's gold may not land in the middle of this
      const inv = JSON.stringify(P.inv), exp = P.exp, gold = P.gold, kills = JSON.stringify(P.kills || 0); mobs[0].myDmg = 500; P.hp = S.maxhp / 2; const hh = P.hp; killMob(mobs[0]); await w(200);
      o.noReward = inv === JSON.stringify(P.inv) && exp === P.exp && gold === P.gold && !loot.length; o.leech = P.hp > hh; o.dead = mobs[0].dead;
      got('spireClear', { floor: 1, coins: 2, week: 26, max: 100, picks: ['swift', 'keen', 'time'], bless: floor(1).bless, ms: 30000 }); await w(1100);
      o.cards = document.querySelectorAll('#spP .c').length; document.querySelector('#spP .c').click(); o.pick = JSON.stringify(sent.at(-1)); got('spireFloor', floor(2)); o.gone = !document.getElementById('spP'); o.f2 = SP.run.floor === 2;
      const e0 = P.exp; die(); o.exp = P.exp === e0; o.msg = document.getElementById('deathMsg').textContent; o.down = sent.at(-1)[0] === 'spireDown'; got('spireEnd', { why: 'down', floor: 2, cleared: 1, coins: 2 });
      document.getElementById('reviveBtn').click(); await w(400); o.back = zoneId; o.panel = panelKind; got('spireInfo', info); o.result = !!panel.querySelector('.spres'); o.alive = !P.dead && P.hp > 1;
      // time out goes back to town with the result; leaving on foot tells the server
      got('spireFloor', floor(1)); await w(100); got('spireEnd', { why: 'time', floor: 1, cleared: 0, coins: 0 }); o.timeout = zoneId + panelKind;
      got('spireFloor', floor(1)); await w(150); const lv = () => sent.filter(x => x[0] === 'spireLeave').length, lv0 = lv(), X = document.querySelector('#spH .x'); o.word = /Leave|ออก/.test(X.textContent); X.click(); o.asks = zoneId === 'spire'; X.click(); o.xOut = zoneId === 'town' && !SP.run && lv() === lv0 + 1; closePanel();
      got('spireFloor', floor(1)); await w(150); got('spireClear', { floor: 1, coins: 2, week: 4, max: 100, ms: 30000, picks: ['blast', 'storm', 'blades'], bless: {} }); await w(1700); const B = document.querySelector('#spP .out'); o.stopBtn = !!B; if (B) B.click(); await w(100); o.stop = zoneId === 'town' && !SP.run && !document.getElementById('spP') && lv() === lv0 + 2 && SP.end.cleared; closePanel();
      got('spireFloor', floor(1)); await w(100); enterZone('meadow'); o.left = sent.some(x => x[0] === 'spireLeave') && !SP.run; o.hudGone = document.getElementById('spH').hidden;
      // the shop: two taps, given once, kept
      enterZone('town'); openPanel('spire'); got('spireInfo', info); PANEL_ACTS.sptab('shop'); const n0 = P.inv.length; PANEL_ACTS.spbuy('geodebulwark'); o.sure = !sent.some(x => x[0] === 'spireBuy'); PANEL_ACTS.spbuy('geodebulwark');
      const b = sent.find(x => x[0] === 'spireBuy')[1]; got('spireBought', { r: b.r, id: b.id, b: 1, coins: 10 }); got('spireBought', { r: b.r, id: b.id, b: 1, coins: 10 }); got('spireInfo', { ...info, coins: 10, pend: [{ r: b.r, id: b.id }] });
      o.once = P.inv.length - n0; o.thanks = sent.filter(x => x[0] === 'spireGot').length; const i = P.inv.length - 1; o.bound = P.inv[i].bd === 1; o.desc = itemDesc(P.inv[i]);
      const g0 = P.gold; for (const k of ['sell', 'sellt', 'mksel', 'tradeAdd', 'vendPick', 'shopAdd']) if (PANEL_ACTS[k]) try { PANEL_ACTS[k](String(i)); } catch (e) { o.err = k + e.message; }
      o.kept = P.inv[i] && P.inv[i].bd === 1 && P.gold === g0; o.take = bagTake(i) === null; o.bulk = !sbCatList('gear').some(e => e.bd);
      const saved = JSON.parse(JSON.stringify(P.inv[i])); o.saved = saved.bd === 1;
      got('spireInfo', { ...info, title: 0 }); o.titleGone = !achData().got.spire1; mkAfterSave = saveLater;
      // (v2.3.732) the shop's card and slots, special floors, drops, the fighting blessings and the boss chest
      got('spireInfo', { ...info, coins: 210, chest: [5], chestMax: 50 }); openPanel('spire'); PANEL_ACTS.sptab('shop'); o.slots = /slot|ช่อง/.test(panel.querySelector('[data-arg="geodebulwark"]').textContent);
      panel.querySelector('.spit[data-arg="geodebulwark"]').click(); { const c = document.getElementById('itemCard'), b = c.getBoundingClientRect(), e = document.elementFromPoint(b.x + b.width / 2, b.y + 30); o.card = !c.hidden && !!e && c.contains(e); } hideItemCard();
      PANEL_ACTS.sptab('tower'); o.chests = panel.querySelectorAll('.spch span').length >= 6 && panel.querySelectorAll('.spch .o').length === 1; closePanel();
      got('spireFloor', { ...floor(3), kind: 'champ', mobs: [{ ...mob, c: 1 }, mob, mob], bless: { blast: 1, storm: 1, blades: 1 } }); await w(300); o.kind = /Champion|แชมเปี้ยน/.test(document.getElementById('spH').textContent) && mobs[0].spChamp === 1;
      const n9 = P.inv.reduce((a, e) => a + (e.n || 1), 0), x9 = P.exp; serverLoot(mobs[1], { l: ['glintstone', 'emberore'], g: 50 }); await w(1500); o.drops = P.inv.reduce((a, e) => a + (e.n || 1), 0) - n9; o.dropsExp = P.exp === x9;
      const hits = []; const hm = hurtMob; hurtMob = m => hits.push(m); for (const m of mobs) { m.x = P.x + 40; m.y = P.y; } mobs[1].myDmg = 5; killMob(mobs[1]); o.blast = hits.length; hits.length = 0; SP.stormT = 0; spStorm(); o.storm = hits.length; hits.length = 0; SP.bladeT = 0; spBlades(); o.blades = hits.length; hurtMob = hm;
      const g9 = invFind('glintstone').n; got('spireClear', { floor: 5, coins: 10, week: 36, max: 100, picks: ['swift', 'keen', 'time'], bless: {}, ms: 40000, chest: [{ r: 'c1', id: 'glintstone', n: 2 }, { r: 'c2', id: 'mirefang', n: 1, b: 1 }] }); await w(1700);
      o.chest = !!document.getElementById('boxPop') && !document.getElementById('spP'); o.chestGot = invFind('glintstone').n - g9; o.chestBound = P.inv.some(e => e.id === 'mirefang' && e.bd === 1); o.chestAck = sent.filter(x => x[0] === 'spireGot' && /^c[12]$/.test(x[1].r)).length;
      boxPopClose(); await w(400); o.afterChest = document.querySelectorAll('#spP .c').length; got('spireInfo', { ...info, pend: [{ r: 'c1', id: 'glintstone', n: 2 }] }); o.chestOnce = invFind('glintstone').n - g9; got('spireEnd', { why: 'left', floor: 6, cleared: 1, coins: 10 });
      // another climber is not in your room
      o.other = Object.keys(ZONES).includes('spire_'); return o;
    });
    const T = (k, n) => t.ok(r[k], n + ' (' + JSON.stringify(r[k]) + ')'), E = (k, v, n) => t.ok(r[k] === v, n + ' (' + JSON.stringify(r[k]) + ')');
    T('tower', 'its tower stands in Hearthvale and a tap on it leads to its keeper'); T('ask', 'the window asks the server'); T('win', 'and shows'); E('starts', 2, 'two floors to start from'); T('title', 'last week\'s best get their title'); t.ok(r.noRoom !== 'spire', 'no way in without a climb');
    E('zone', 'spire', 'a floor opens the room'); E('mobs', 2, 'with the server\'s monsters'); E('lv', 55, 'at the server\'s level'); t.ok(Math.abs(r.vital - 1.15) < .01, 'Giant\'s Heart gives 15% HP'); T('fury', 'Fighter\'s Fire adds attack'); T('shield', 'the shield is up'); T('absorbed', 'and takes the hit');
    t.ok(/1/.test(r.hud) && /2/.test(r.hud), 'floor and monsters left are shown: ' + r.hud); T('stand', 'the hero stands on the floor'); T('noVisit', 'the room is no waystone place'); T('autoOff', 'auto mode goes off'); T('noReward', 'a kill gives nothing'); T('leech', 'Life Drinker heals'); T('dead', 'the monster fell');
    E('cards', 3, 'three blessings'); E('pick', '["spirePick",{"k":"swift"}]', 'the choice is sent'); T('gone', 'the choice closes'); T('f2', 'next floor'); T('exp', 'falling costs no EXP'); T('msg', 'and says so'); T('down', 'the server hears of it');
    E('back', 'town', 'back in town'); E('panel', 'spire', 'at the Spire\'s window'); T('result', 'with the result'); T('alive', 'and well'); E('timeout', 'townspire', 'time out leads there too'); T('word', 'the way out is written on its button'); T('asks', 'one tap only asks'); T('xOut', 'the second leaves'); T('stopBtn', 'a way out between floors'); E('stop', 1, 'stops there, with the floor counted'); T('left', 'walking away ends the climb'); T('hudGone', 'the bar goes away');
    T('sure', 'the shop asks first'); E('once', 1, 'an item comes once'); E('thanks', 3, 'each delivery is answered'); T('bound', 'a boss relic is bound'); t.ok(/Bound|ผูก/.test(r.desc), 'and says so: ' + r.desc); T('kept', 'it cannot be sold or traded'); T('take', 'nor leave the bag'); T('bulk', 'nor go with Sell all'); t.ok(!r.err, 'no errors ' + r.err); T('titleGone', 'the title goes after its week'); t.ok(!r.other, 'the stand-in place is not a region');
    T('slots', 'the shop shows slots'); T('card', 'a tap opens the item card, on top'); T('chests', 'today\'s chests are listed'); T('kind', 'a champion floor'); E('drops', 2, 'drops come to the hero'); T('dropsExp', 'without EXP');
    E('blast', 2, 'a kill explodes on the others'); E('storm', 2, 'lightning strikes two'); E('blades', 2, 'blades cut the near ones'); T('chest', 'the chest opens before the blessings'); E('chestGot', 2, 'with its ore'); T('chestBound', 'a relic from it is bound'); E('chestAck', 2, 'both answered'); E('afterChest', 3, 'then the blessings'); E('chestOnce', 2, 'never twice');
    t.ok(!g.page.errors.length, 'no page errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
