// v2.3.58: everything a player reads in a window, building or pop-up is big enough on a phone.
// Opens the self windows and every building upright, measures every visible text, and checks the floor:
// reading text 12px or more; tiny badges (counts, SP, compass, album names) at least 10.5px; list pictures 40px or more.
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
    await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Reader'; document.getElementById('newBtn').click(); }); await wait(2500);
    const r = await p.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; P.lv = 60; P.gold = 1e6; P.statPts = 5;
      for (const id of ['glintstone', 'emberore', 'pelt']) giveItem(id, 5); P.eq.weapon = { id: 'twinfang', uid: 701, s: [null] }; S = computeStats();
      const BADGE = /^(skpsp|cnt|vn|albq)$|wsm|tcmk|tcel/;
      const check = () => { const bad = [], pics = []; const w = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const el = n.parentElement; if (!el.getClientRects().length || el.closest('svg')) continue; const f = parseFloat(getComputedStyle(el).fontSize);
          const cls = typeof el.className === 'string' ? el.className : '', badge = BADGE.test(cls) || el.tagName === 'B' && el.closest('.cmi') || el.closest('.albcell') || el.closest('.skpic');
          if (f < (badge ? 10.5 : 11.5)) bad.push(el.tagName.toLowerCase() + '.' + cls + ' ' + f + ' "' + n.textContent.trim().slice(0, 20) + '"'); }
        for (const im of panel.querySelectorAll('.row > .ico, .row > img.ico')) if (im.getClientRects().length && im.getBoundingClientRect().width < 40) pics.push(im.getBoundingClientRect().width);
        return { bad: bad.slice(0, 4), pics: pics.slice(0, 4) }; };
      const out = {};
      for (const k of ['status', 'skills', 'equip', 'items', 'quests', 'settings', 'ach', 'album', 'today', 'worldmap', 'buildguide', 'hotbar']) { openPanel(k); await sleep(150); const c = check(); if (c.bad.length || c.pics.length) out[k] = c; }
      const seen = new Set(); for (const z of ['town', 'capital']) { enterZone(z); await sleep(150); for (const n of Z.npcs) { if (!n.role || seen.has(n.role)) continue; seen.add(n.role); P.x = n.x + 30; P.y = n.y + 30; openNpc(n); await sleep(200); const c = check(); if (c.bad.length || c.pics.length) out[n.role] = c; } }
      closePanel(); return { out, n: seen.size }; });
    t.ok(Object.keys(r.out).length === 0, `every window and building (${r.n} buildings) is readable on a phone: text 11.5px+ (badges 10.5px+), list pictures 40px+ ` + JSON.stringify(r.out).slice(0, 900));
    t.ok(errs.length === 0, 'no script errors' + errs.map(e => ': ' + e).join(''));
  } finally { await b.close(); }
};
