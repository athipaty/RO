// v2.3.669: Gale Shot (Ranger family) and Trinity Runes (Runelord).
const { player, wait, newRoom } = require('./helpers'); const fs = require('fs');
module.exports = async t => { const g = await player('Nsk', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(400); await g.ev(() => enterZone('meadow')); await wait(1200);
    const r = await g.ev(async () => { const o = {}, w = ms => new Promise(z => setTimeout(z, ms));
      const fam = Object.keys(CLASSES).filter(c => c === 'ranger' || CLASSES[c].base === 'ranger');
      o.fam = fam.length > 5 && fam.every(c => CLASSES[c].skills.filter(s => s === 'galeshot').length === 1); o.only = Object.keys(CLASSES).filter(c => CLASSES[c].skills.includes('galeshot')).length === fam.length;
      o.rl = Object.keys(CLASSES).filter(c => CLASSES[c].skills.includes('trinityrunes')).join();
      const act = c => CLASSES[c].skills.filter(s => SKILLS[s] && SKILLS[s].kind !== 'passive').length, by = {};
      for (const c in CLASSES) if (c !== 'novice') (by[CLASSES[c].tier || 1] = by[CLASSES[c].tier || 1] || []).push(act(c)); o.spread = Object.values(by).map(a => Math.max(...a) - Math.min(...a));
      o.acts = JSON.stringify(Object.fromEntries(Object.keys(CLASSES).map(c => [c, act(c)]))); o.req = JSON.stringify([SKILL_REQ.galeshot, SKILL_REQ.trinityrunes]); o.icons = ['galeshot', 'trinityrunes'].every(i => /^(data:image|blob:)/.test(skillIconURL(i)) && SKART[i]);
      o.desc = [1, 10].map(l => SKILLS.galeshot.desc(l) + SKILLS.trinityrunes.desc(l)).join(' ');
      const m = mobs.find(x => !x.dead && !x.d.boss); mobs = [m]; const um = updateMob; updateMob = function (q) { if (q === m) return; return um.apply(this, arguments); };
      m.d = { ...m.d, hp: 1e8, def: 0, flee: 0, atk: 0 }; m.hp = 1e8; const X = m.x, Y = m.y;
      // an open direction to be pushed in
      let dir = null; for (let i = 0; i < 16 && !dir; i++) { const a = i / 16 * 6.283, c = Math.cos(a), s = Math.sin(a); let ok = true; for (let k = -90; k <= 72; k += 6) if (!canStand(X + c * k, Y + s * k, 12)) ok = false; if (ok) dir = [c, s]; }
      o.dir = !!dir; dir = dir || [1, 0];
      const hits = []; const hm = hurtMob; hurtMob = function (q, d, c, k) { hits.push({ d, t: now, q }); return hm.apply(this, arguments); };
      const cast = async (cls, id, dist, ms) => { P.cls = cls; P.skills = { [id]: 10, twinshot: 3, worldrune: 3 }; P.dead = false; P.buffs = { t: { name: 't', until: now + 99, b: { maxsp: 2000, crit: -999, aspd: -90 } } }; S = computeStats(); P.sp = S.maxsp; P.cd = {}; P.target = m; P.path = []; m.x = X; m.y = Y; m.dead = false; m.slowUntil = 0; m.hp = 1e8;
        P.x = X - dir[0] * dist; P.y = Y - dir[1] * dist; hits.length = 0; fx = []; const r0 = Math.random; Math.random = () => .5; useSkill(id); const k = new Set(); for (let i = 0; i < ms / 40; i++) { await w(40); P.atking = false; for (const f of fx) k.add(f.k); } Math.random = r0; return { pd: Math.round(Math.hypot(P.x - X, P.y - Y)), kinds: [...k], n: hits.length, moved: Math.hypot(m.x - X, m.y - Y), away: (m.x - X) * dir[0] + (m.y - Y) * dir[1] > 45, slow: m.slowUntil > now - 1.5, big: Math.max(0, ...hits.map(h => h.d)) / S.atk }; };
      o.gale = await cast('ranger', 'galeshot', 80, 1100);
      m.d.boss = true; o.boss = await cast('ranger', 'galeshot', 80, 1100); m.d.boss = false;
      o.tri = await cast('runelord', 'trinityrunes', 40, 1500);
      // the monsters are run elsewhere: the move goes out in the message the server knows from Shadow Swap
      const zh = zoneHost, sh = sendHit; let sent = null; zoneHost = () => 'x'; sendHit = (q, d, s, e) => { if (e && e.mx !== undefined) sent = e; }; m.x = X; m.y = Y; gsPush(m, X - dir[0] * 50, Y - dir[1] * 50); o.sent = sent && Math.round(Math.hypot(sent.mx - X, sent.my - Y)); zoneHost = zh; sendHit = sh;
      // an aimed shot
      fx = []; lineHit({ id: 'galeshot', l: 10 }, m); o.aim = AIM_LINE.has('galeshot') && fx.some(f => f.k === 'gsGust');
      return o; });
    t.ok(r.fam && r.only, 'Gale Shot is in the tree of the Ranger and every calling after it, and nowhere else');
    t.ok(r.rl === 'runelord', 'Trinity Runes belongs to the Runelord ' + r.rl);
    t.ok(r.spread.every(x => x <= 2), 'at each step the jobs have about the same number of skills to press (at most 2 apart) ' + r.spread + ' ' + r.acts);
    t.ok(/twinshot/.test(r.req) && /worldrune/.test(r.req) && r.icons, 'each has a skill before it and its own picture ' + r.req);
    t.ok(/420%/.test(r.desc) && /300%/.test(r.desc) && !/NaN|undefined/.test(r.desc), 'the descriptions show the numbers');
    t.ok(r.dir && r.gale.kinds.includes('gsGust') && r.gale.moved > 45 && r.gale.moved < 66 && r.gale.away && r.gale.slow, 'Gale Shot hits, pushes back and slows ' + JSON.stringify(r.gale));
    t.ok(r.boss.moved < 1 && r.boss.big > 0, 'a boss is hit but not pushed ' + JSON.stringify(r.boss));
    t.ok(r.tri.kinds.includes('triRunes') && r.tri.n >= 3 && r.tri.slow, 'Trinity Runes hits three times and slows ' + JSON.stringify(r.tri));
    t.ok(r.sent > 45 && r.sent < 66, 'on the server the push is asked for ' + r.sent); t.ok(r.aim, 'Gale Shot can be aimed by dragging');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.join());
  } finally { await g.close(); } };
