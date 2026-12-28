// (v2.3.761, owner request: "every page that should be Thai is in Thai") messages, commands, login errors and the Admin
// pages in Thai mode; names stay as they are; a translated line is not translated a second time. And the Hall of
// Awakening stands by Aurelmark's west wall, where it hides no other building.
const { openGame, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const A = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const en = await A.ev(() => ({ same: thText('Welcome back!') === 'Welcome back!' }));
    t.ok(en.same, 'English mode is left alone');
    const u = A.page.url(); await A.page.goto(u + (u.includes('?') ? '&' : '?') + 'lang=th'); await wait(1500); // in the address: tests side by side share the saved language
    await A.ev(() => { document.getElementById('nameIn').value = 'Tester'; document.getElementById('newBtn').click(); }); await wait(1500);
    const r = await A.ev(async () => {
      const isTh = s => /[ก-๙]/.test(s), sleep = ms => new Promise(r => setTimeout(r, ms));
      const msgs = ['Welcome back!', 'Welcome back, Bram.', 'Wrong username or password', 'That username is taken', 'Your login has expired. Please log in again.', 'Failed to fetch',
        'You were removed from the party.', 'This account is banned for 7 days.', 'This account is banned for 1 day.', '★ Achievement: Hunter! New title: “Hunter” · +500 gold. Wear it from /ach.',
        'Sigil album: Gloomcap added (Mossdeep Caverns 1/9).', 'You challenge Kai to a duel.', 'Kai won a duel against Mo!', 'Kai reached base level 60!', 'You joined. 3 here: A, B, C',
        'Too heavy to attack: you carry 92% of your weight limit. Sell, store or drop items to fight again.', 'You are in Hearthvale at (12, 9), channel 1.', 'EXP per hour (last 5 min): 1,200 · next level in 900 EXP.',
        'Learned Bash level 3.', 'Slot 4: Empty', 'Cobble Plains, level 40 and up, locked', 'Raise STR (costs 2 points)', '⚔ The guild war is over. Lions holds Emberkeep with 120 points! Its members get +10% EXP until the next war.',
        'It is 12:05 (day) in Sigilheart. Weather here: rain. A full day lasts 24 minutes.', 'Socketed Moss Sigil into Iron Sword (in your bag). STR +1.', 'A Ranger cannot use swords.', 'Unknown command /zz. Type /help to see them all.',
        'Hunt over: 5 min, 20 defeated, 900 EXP, 300 job EXP. Items: Fang ×2.', '+25 gold', '12 min ago', 'Last 7 days', 'Back after 7 days', '4 of 9 new players'];
      const left = msgs.filter(m => !isTh(thText(m)));
      const whole = msgs.map(thText).filter(s => /\{\d?\}|undefined/.test(s));
      const twice = msgs.filter(m => thText(thText(m)) !== thText(m));
      const names = [thText('Welcome back, Bram.').includes('Bram'), thText('Sigil album: Void Stalker added (Starfall Expanse 1/5).').includes('Starfall Expanse'), thNames('ไปที่ Bramblewind Hills').includes('Bramblewind Hills')];
      const cmds = CMD_HELP.filter(c => !isTh(thText(c[1]))).map(c => c[1]);
      // the Admin pages, with made-up numbers
      MOD.admin = true; MOD.loaded = true; const tm = Date.now() - 36e5, iso = new Date(tm).toISOString();
      MOD.reports = [{ id: 1, target: 'Kai', reason: 'spam', at: iso, reporter: 'Mo', zone: 'meadow', chat: [] }]; MOD.done = [{ id: 2, target: 'Kai', reason: 'name', at: iso, reporter: 'Mo', reporterAccount: 'mo', handledBy: 'Ann', action: 'kicked', chat: [] }];
      MOD.players = [{ peer: 'p', name: 'Kai', lv: 5, zone: 'meadow', channel: '1', muted: 5 }]; MOD.errors = [{ key: 'k', msg: 'x is not defined', count: 2, last: iso, first: iso, src: 'a.js', line: 1, col: 2 }];
      SRV.data = { max: 1500, now: { players: 5, cpu: 3, lagP99: 9, rssMB: 300, outKBs: 40, outMsgS: 90 }, peak: 9, peakAt: tm, refusedToday: 0, upMin: 300, mins: [{ t: tm, p: 3, c: 2, l: 4 }, { t: tm + 6e4, p: 5, c: 2, l: 4 }], players: 5 };
      const F = (k, c) => ({ k, c });
      JYA.data = { n: 9, days: 7, gone: 4, playMed: 400, loadMed: 4000, loadSlow: 1, mood: [F('good', 2), F('bad', 1), F('skip', 1)], paired: 2, funnel: ['Opened the game', 'Saw the title screen', 'Started playing a hero', 'Reached Lv 5'].map(l => ({ label: l, c: 3 })), stopAt: [F('Opened the game', 2), F('Reached Lv 5', 2)],
        signs: { deadQuit: 1, lagQuit: 1, titleQuit: 2, netQuit: 0, idleQuit: 0, errQuit: 0 }, panels: [F('items', 1)], zones: [F('meadow', 2)], lastKeys: [F('kills', 2), F('zone', 1)], quests: [], reasons: [F('hard', 1)], dev: [F('Phone / tablet', 5), F('Computer', 4)], app: [F('Browser', 9)], os: [F('Android', 5)],
        recent: [{ jid: 'abcdef12', first: iso, lv: 3, play: 300, visits: 2, zone: 'meadow', flags: ['start'], q: { panel: 'items' }, mood: 'good' }, { jid: 'bbcdef12', first: iso, lv: 1, play: 0, visits: 1, flags: [], q: { title: 1 } }] };
      PSA.data = { total: 9, n: 5, days: 7, playMed: 900, speed: { n: 5, fps: 50, lo: 4 }, back: [{ n: 1, c: 2, of: 5 }, { n: 7, c: 0, of: 0 }], oldBack: [{ n: 1, c: 2, of: 5 }], daily: [{ d: '2026-12-27', n: 3, fresh: 1 }], gone: 3, stop: [{ k: 'Lv 1-4', c: 2, of: 5 }], feats: [F('party', 2), F('refine', 1), F('war', 1)].map(x => ({ ...x, per: 3 })), wins: [F('items', 4)], cls: [F('warden', 2)], byVer: [{ k: 'v2.3.760', n: 2, fps: 50, lo: 2, q3: 1 }], byDev: [], capped: true };
      const eng = [], NAMES = new Set(); for (const o of [ITEMS, MOBS, ZONES, CLASSES]) for (const k in o) if (o[k] && o[k].name) NAMES.add(o[k].name);
      const grab = tab => { const w = document.createTreeWalker(document.getElementById('panel'), NodeFilter.SHOW_TEXT); for (let n; n = w.nextNode();) { const v = n.nodeValue.trim(); if (/[a-z]{3,}/i.test(v) && !isTh(v) && !NAMES.has(v) && !/^(Kai|x is not defined|Android|v[\d.]+|CPU|FPS|Lv .*)$/.test(v) && !n.parentElement.closest('.jyas,[translate="no"]')) eng.push(tab + ': ' + v); } };
      for (const tab of ['reports', 'players', 'done', 'errors', 'server', 'journey', 'plays']) { MOD.tab = tab; if (tab === 'reports') openPanel('admin'); else refreshPanel(); await sleep(150); grab(tab); }
      JYA.one = { jid: 'abcdef12', first: iso, last: iso, visits: 2, play: 300, lv: 3, cls: 'novice', kills: 4, deaths: 1, dev: { m: 1, os: 'Android', br: 'Chrome', w: 1, h: 1 }, loadMs: 3000, reasons: ['hard'], mood: 'bad', flags: ['start'], q: { why: 'hide', t: iso, lv: 3, zone: 'meadow', panel: 'items', idle: 99 }, steps: [{ k: 'title', t: iso, d: '3000' }, { k: 'tap', t: iso, d: 'play' }, { k: 'authno', t: iso, d: 'wrong-password' }, { k: 'start', t: iso, d: '{"new":1}' }] };
      MOD.tab = 'journey'; refreshPanel(); await sleep(150); const steps = [...document.querySelectorAll('.jyas b,.jyas em')].map(e => e.textContent).filter(s => s && !isTh(s)); grab('one');
      closePanel(); const c = getZone('capital'), h = c.buildings.find(b => b.name === 'Hall of Awakening'), o = c.buildings.filter(b => b !== h && b.x < h.x + h.w && h.x < b.x + b.w && b.y < h.y + h.h && h.y < b.y + b.h), npc = c.npcs.find(n => n.role === 'awaken');
      return { lang: LANG, panel: eng.length, left, whole, twice, names, cmds, eng, steps, hall: [h.x, h.y, o.length, c.t[(npc.y / TILE | 0) * c.w + (npc.x / TILE | 0)]] };
    });
    t.ok(!r.left.length, 'messages, login errors and labels are in Thai ' + r.lang + ' ' + JSON.stringify(r.left).slice(0, 300));
    t.ok(!r.whole.length && !r.twice.length, 'every value is filled in and a line is translated only once ' + JSON.stringify([r.whole, r.twice]));
    t.ok(r.names.every(Boolean), 'names inside a translated line stay as they are ' + JSON.stringify(r.names));
    t.ok(!r.cmds.length, 'every chat command is explained in Thai ' + JSON.stringify(r.cmds));
    t.ok(!r.eng.length && !r.steps.length, 'every Admin page is in Thai ' + JSON.stringify([r.eng, r.steps]));
    t.ok(r.hall[0] < 6 && r.hall[1] > 10 && r.hall[2] === 0 && r.hall[3] === 6, 'the Hall of Awakening stands by the west wall, on its own, its keeper on the paving ' + JSON.stringify(r.hall));
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
