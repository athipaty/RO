// Stage 6 guild war: an admin opens a war, guilds capture the Ember Crystal by standing in its ring,
// rivals contest it and knock each other back to the gate, and the top guild owns Emberkeep (+10% EXP).
// Runs only against a local copy of the game server (it creates accounts and guilds), started with
//   EMBERVALE_ADMINS=modboss EMBER_GW_CAPTURE_S=4 EMBER_GW_FIRST_MS=86400000
//   EMBER_SERVER=http://localhost:5055 GAME_URL=http://localhost:8080/index.html npm test -- guildwar
const { player, wait, newRoom } = require('./helpers');

async function account(username) {
  const post = (p) => fetch(process.env.EMBER_SERVER + '/api/embervale/' + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ username, password: 'secret1' }) }).then(r => r.json());
  let j = await post('register'); if (!j.token) j = await post('login');
  if (!j.token) throw new Error('account failed: ' + JSON.stringify(j)); return j;
}
const login = (g, a) => g.ev((tok, u) => { ACC.token = tok; ACC.username = u; NET.room.relogin(); }, a.token, a.username);
const until = (g, src, ms = 8000) => g.ev(async (src, ms) => { const f = eval(src); const end = Date.now() + ms; while (Date.now() < end) { try { if (f()) return true; } catch (e) {} await new Promise(r => setTimeout(r, 200)); } return false; }, src, ms);
const logHas = (g, s, ms) => until(g, `() => document.getElementById('log').textContent.includes(${JSON.stringify(s)})`, ms);
const found = (g, name) => g.ev(async n => { const w = ms => new Promise(r => setTimeout(r, ms)); for (let i = 0; i < 10 && !GD.g; i++) await w(200); if (GD.g) return GD.g.name; P.lv = 40; if (!invFind('guildseal')) giveItem('guildseal', 1); P.gold = 520000; openPanel('guild'); await w(300);
  document.getElementById('gName').value = n; panel.querySelector('[data-act="gcreate"]').click(); for (let i = 0; i < 30 && !GD.g; i++) await w(200); closePanel(); return GD.g && GD.g.name; }, name);
const toRing = (g, dx = 0) => g.ev(d => { P.x = (KEEP_C[0] + .5) * TILE + d; P.y = (KEEP_C[1] + 1.5) * TILE; P.path = []; NET.lastSent = ''; NET.sendT = 0; }, dx);
const away = g => g.ev(() => { P.x = Z.spawn.x; P.y = Z.spawn.y; P.path = []; NET.lastSent = ''; NET.sendT = 0; });

module.exports = async t => {
  if (!process.env.EMBER_SERVER) { t.ok(true, 'skipped (set EMBER_SERVER to run against a local game server)'); return; }
  const room = newRoom(), tag = Math.random().toString(36).slice(2, 6);
  const [aa, ab] = await Promise.all([account('modboss'), account('gwb' + Math.random().toString(36).slice(2, 9))]);
  const A = await player('Rook', room), B = await player('Vale', room), C = await player('Wisp', room);
  try {
    const srv = await Promise.all([A, B, C].map(g => until(g, '() => NET.room && NET.room.server', 10000)));
    if (!srv.every(Boolean)) { t.ok(false, 'every player reached the game server (one fell back to the backup broker; re-run)'); return; }
    await Promise.all([login(A, aa), login(B, ab)]);
    await Promise.all([A, B].map(g => until(g, '() => SOCK.connected && NET.others.size === 2')));
    // a fresh local server: nobody leads a guild yet
    const [ga, gb] = [await found(A, 'Red ' + tag), await found(B, 'Blue ' + tag)];
    t.ok(ga && gb && ga !== gb, `two guilds (${ga}, ${gb})`);

    // the Keep Herald, and an admin opening a war
    const herald = await A.ev(() => { const n = Z.npcs.find(x => x.role === 'keep'); if (!n) return null; openNpc(n); return { name: n.name, kind: panelKind }; });
    t.ok(herald && herald.kind === 'keep' && /Keep Herald/.test(herald.name), 'the Keep Herald in Hearthvale opens the Emberkeep window');
    t.ok(await until(A, `() => /next war starts/.test(panel.textContent) && panel.querySelector('[data-act="gwadmin"][data-arg="start"]')`), 'it shows when the next war starts, and an admin can start one');
    t.ok(await C.ev(() => { openPanel('keep'); const s = panel.textContent; const adm = !!panel.querySelector('[data-act="gwadmin"]'); closePanel(); return /Only guild members/.test(s) && !adm; }), 'a guest is told only guild members fight, and has no admin buttons');
    await A.ev(() => panel.querySelector('[data-act="gwadmin"][data-arg="start"]').click());
    t.ok((await Promise.all([A, B, C].map(g => logHas(g, 'The guild war for Emberkeep has begun')))).every(Boolean), 'everyone hears that the war has begun');
    t.ok(await until(C, `() => { const b = document.getElementById('gwBar'); return b && !b.hidden && /Guild war · 1[45]:/.test(b.textContent); }`), 'a war bar with the time left appears');

    // to the keep; Red takes the crystal
    for (const g of [A, B, C]) await g.ev(() => { openPanel('keep'); panel.querySelector('[data-act="gwgo"]').click(); });
    t.ok((await Promise.all([A, B, C].map(g => g.ev(() => zoneId === 'keep1')))).every(Boolean), 'Go to Emberkeep takes them to the foot of the tower');
    // the flags of the lower floors (js/warfloors.js): Red takes 2F, and Rook and Vale can fight there
    const toFlag = (g, f, dx = 0) => g.ev((f, d) => { enterZone('keep' + f, f > 1 ? 'keep' + (f - 1) : 'town'); P.x = Z.flag.x + 40 + d; P.y = Z.flag.y + 30; P.path = [];
      if (!window._cs) { window._cs = computeStats; computeStats = () => { const s = _cs(); if (window.TOUGH) s.maxhp = 30000; return s; }; } window.TOUGH = true; S = computeStats(); P.hp = S.maxhp; // bare test heroes would fall to the monsters
      NET.lastSent = ''; NET.sendT = 0; }, f, dx);
    await wait(700); t.ok(await C.ev(() => !!Z.flag && canStand(P.x, P.y, PR)), 'the walls along the middle are down');
    await toFlag(A, 2);
    t.ok((await Promise.all([A, B].map(g => logHas(g, 'flag of 2F', 14000)))).every(Boolean) && await until(C, `() => GW.war.fl[1].h && GW.war.fl[1].h.name === ${JSON.stringify(ga)}`), 'a guild alone at a flag takes it, and everyone in the war hears it');
    await toFlag(B, 2, 40);
    t.ok(await until(A, '() => GW.war.fl[1].x') && await until(B, '() => GW.ents.size === 1'), 'a rival at the flag contests it and can be fought there');
    await A.ev(() => { P.hp = Math.min(P.hp, S.maxhp); }); const hp0 = await A.ev(() => P.hp);
    await B.ev(() => { const e = [...GW.ents.values()][0]; hurtMob(e, 300, false, 'phys'); }); t.ok(await until(A, `() => P.hp < ${hp0} - 5`, 4000), 'the server lets hits through on 2F');
    t.ok(await until(A, '() => GW.war.top.some(x => x.pts >= 1)', 8000), 'the flag brings points');
    for (const g of [A, B]) await g.ev(() => { window.TOUGH = false; S = computeStats(); P.hp = S.maxhp; });
    // the climb itself is in keeptower.test.js; here the Gate Warden falls (on each screen) and the stairs let them up
    t.ok((await Promise.all([A, B, C].map(g => g.ev(() => { enterZone('keep2', 'keep1'); enterZone('keep3', 'keep2'); enterZone('keep', 'keep3'); const shut = zoneId === 'keep3'; const w = gtWarden(); w.dead = true; w.respawnAt = now + 120; enterZone('keep', 'keep3'); return shut && zoneId === 'keep'; })))).every(Boolean), 'the stairs to the crystal open only once the Gate Warden is down');
    await toRing(A);
    t.ok(await logHas(B, `${ga} has taken the Ember Crystal!`, 12000), 'a guild alone in the ring takes the crystal');
    t.ok(await until(C, `() => document.getElementById('gwBar').textContent.includes(${JSON.stringify(ga + ' holds the crystal')})`) && await until(A, `() => GW.war.top[0] && GW.war.top[0].pts >= 2`), 'the holder scores points every second');
    t.ok(await A.ev(() => keepLabel()) === ga, 'the crystal shows the holding guild');

    // Blue walks in: contested
    await toRing(B, 40);
    t.ok(await until(A, `() => /Contested/.test(document.getElementById('gwBar').textContent)`), 'a rival guild in the ring contests it');

    // fighting: Vale knocks Rook back to the gate; the guest is not a target
    t.ok(await until(B, '() => GW.ents.size === 1 && [...GW.ents.values()][0].d.name === "Rook"'), 'rival guild members can be attacked in the keep (and the guest cannot)');
    const before = await A.ev(() => ({ x: P.x, y: P.y }));
    // (v2.3.374) the PvP safety rules (js/duel.js) let one hit take at most 30% of a hero's HP: Vale keeps hitting until Rook is out
    for (let k = 0; k < 12; k++) { if (await A.ev(() => /knocked you out/.test(document.getElementById('log').textContent))) break;
      await B.ev(() => { const e = [...GW.ents.values()][0]; if (e && !e.dead) hurtMob(e, 99999, false, 'phys'); }); await wait(800); }
    t.ok(await logHas(A, 'Vale knocked you out!') && await logHas(A, "flag floor: 2F"), 'a knocked-out player is told');
    t.ok(await A.ev(b => zoneId === 'keep2' && Math.hypot(P.x - Z.portals[0].x, P.y - Z.portals[0].y) < 4 * TILE && !P.dead && P.hp > 1, before), 'and comes back at the stairs of 2F, whose flag Red holds');
    t.ok(await logHas(B, `${gb} has taken the Ember Crystal!`, 12000), 'with the ring to themselves, Blue takes the crystal');

    // merit points: the server counted the knock-out, the ring and nothing for the guest
    t.ok(await until(B, '() => WMR.me >= 10'), 'the one who knocked a rival out has merit points ' + await B.ev(() => WMR.me));
    t.ok(await until(A, '() => WMR.me >= 1') && await C.ev(() => WMR.me === 0), 'time in the ring counts; a guest has none');
    // the admin ends the war: the guild with the most points owns the keep
    await wait(1500);
    const top = await A.ev(() => GW.war.top.map(x => [x.name, x.pts]));
    if (top[0][0] === ga) await A.ev(() => { enterZone('keep3', 'keep2'); const w = gtWarden(); w.dead = true; w.respawnAt = now + 120; enterZone('keep', 'keep3'); }); // the winners' hall check below expects them upstairs
    await A.ev(() => { openPanel('keep'); panel.querySelector('[data-act="gwadmin"][data-arg="end"]').click(); });
    const winner = top[0][0];
    t.ok((await Promise.all([A, B, C].map(g => logHas(g, `The guild war is over. ${winner} holds Emberkeep`)))).every(Boolean), `the top guild wins the keep (${top.map(x => x.join(' ')).join(', ')})`);
    t.ok(await C.ev(() => { const b = document.getElementById('gwBar'); return !b || b.hidden; }), 'the war bar goes away');
    const winG = winner === ga ? A : B, loseG = winner === ga ? B : A;
    // the same player gaining the same EXP with and without the keep's bonus
    const exp = async g => g.ev(() => { const gain = () => { P.lv = 60; P.exp = 0; const r = P.rested; gainExp(1000, 0); P.rested = r; return P.exp; };
      const mine = gwMine(), withB = gain(), o = GW.owner; GW.owner = null; const without = gain(); GW.owner = o; return { mine, ratio: withB / without }; });
    const ew = await exp(winG), el = await exp(loseG);
    t.ok(ew.mine && Math.abs(ew.ratio - 1.1) < .01 && !el.mine && el.ratio === 1, `the owners' members get +10% EXP; others don't (${ew.ratio.toFixed(2)} / ${el.ratio.toFixed(2)})`);
    t.ok(await C.ev(n => keepLabel() === n, winner), 'the crystal keeps the owner\'s name after the war');
    t.ok(await until(loseG, `() => zoneId === 'keep1'`, 14000) && await until(C, `() => zoneId === 'keep1'`, 14000) && await winG.ev(() => zoneId === 'keep'), 'the hall is the winners\' now: everyone else is shown out');
    const res = await Promise.all([A, B, C].map(g => g.ev(() => ({ card: !!document.getElementById('gwCard'), m: P.gwMedals || 0, txt: (document.getElementById('gwCard') || {}).textContent || '', n: (P.gwRes || []).length }))));
    t.ok(res[0].card && res[1].card && !res[2].card && res[1].m >= 6 && res[1].n === 1, 'fighters of both sides get the stars card and medals, a guest does not ' + JSON.stringify(res.map(r => r.m)));
    t.ok(/Top fighter.*Vale/.test(res[0].txt) && /Crystal guard/.test(res[0].txt), 'the card names the top fighter');
    if (process.env.SHOTS) await B.page.screenshot({ path: process.env.SHOTS + '/gwcard.png' });
    await B.ev(() => { GW.sock.emit('gwInfo'); wmClose(); }); await A.ev(() => wmClose()); await wait(800);
    t.ok(await B.ev(m => P.gwMedals === m, res[1].m), 'a war is paid once');
    t.ok(await B.ev(() => { P.gwMedals = 12; openPanel('keep'); panel.querySelector('[data-act="gwbuy"][data-arg="emberore"]').click(); const ok = P.gwMedals === 7 && !!invFind('emberore') && panel.querySelector('[data-act="gwbuy"][data-arg="gearbox"]').disabled; closePanel(); return ok; }), 'medals buy things at the herald');
    t.ok(await winG.ev(() => { const g = P.gold; openPanel('keep'); const b = panel.querySelector('[data-act="gtchest"]'); if (!b) return false; b.click(); return P.gold === g + P.lv * 100; }), 'a winner opens the guild chest');
    // a new war: the hall empties to the foot of the tower
    await A.ev(() => { openPanel('keep'); panel.querySelector('[data-act="gwadmin"][data-arg="start"]').click(); });
    t.ok(await until(winG, `() => zoneId === 'keep1'`), 'when the next war starts the holders climb from the first floor too');
    await A.ev(() => { openPanel('keep'); panel.querySelector('[data-act="gwadmin"][data-arg="end"]').click(); });
    t.ok(await until(A, '() => !GW.war'), 'that war is ended');
    t.ok(await B.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); P.target = null; await w(400); return GW.ents.size === 0; }), 'no more fighting once the war is over');
    for (const g of [A, B, C]) t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
    if (process.env.SHOTS) { await C.ev(() => closePanel()); await C.page.screenshot({ path: process.env.SHOTS + '/keep.png' }); }
  } finally { await Promise.all([A.close(), B.close(), C.close()]); }
};
