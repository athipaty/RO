// phones held sideways: compact status box and minimap, round buttons in a top row, chat box as wide as its tabs
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 800, height: 370, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=land' + Date.now() + '&server=http://127.0.0.1:9');
    await page.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Wide'; document.getElementById('newBtn').click(); });
    await wait(1500); await page.evaluate(() => { P.mounts = ['hopper']; P.exp = 1; /* (v2.3.363) past the calm first screen (js/firstlook.js) */ }); await wait(1600); const ev = (f, ...a) => page.evaluate(f, ...a);
    const r = await ev(() => { const R = id => document.getElementById(id).getBoundingClientRect(); const hud = R('hud'), mb = R('minibox'), log = R('log'), tabs = document.getElementById('logTabs');
      const room = [...tabs.children].filter(c => c.offsetParent !== null).pop().getBoundingClientRect(); /* (v2.3.615) the last tab shown: Guild and Room hide until you are in one */ const menu = R('menuBtn'), atk = R('atkBtn');
      return { hudH: hud.height, mbH: mb.height, logRight: log.right, roomRight: room.right, menuTop: menu.top, menuRow: (() => { const sit = R('sitBtn'), ride = R('rideBtn'); return menu.left > innerWidth / 2 && Math.abs((menu.top + menu.height / 2) - (sit.top + sit.height / 2)) < 3 && menu.right <= ride.left; })(), atkBottom: atk.bottom, gold: getComputedStyle(document.getElementById('gold')).display };});
    t.ok(r.hudH < 110 && r.gold === 'none', `the status box is compact sideways (${Math.round(r.hudH)}px tall)`);
    t.ok(r.mbH < 140, `the minimap is small (${Math.round(r.mbH)}px tall)`);
    t.ok(r.logRight - r.roomRight < 30 && r.logRight - r.roomRight > -2, 'the chat box ends just after its last tab (' + Math.round(r.logRight - r.roomRight) + 'px)');
    t.ok(r.menuRow, 'Menu, Ride and Sit sit in one row on the right, under the right thumb (v2.3.0)');
    const fold = await ev(() => { const mb = document.getElementById('minibox'), mini = document.getElementById('mini'), small = mini.getBoundingClientRect().height === 0;
      document.getElementById('zName').click(); const big = mb.classList.contains('big') && mini.getBoundingClientRect().height > 100;
      document.getElementById('zName').click(); return small && big && !mb.classList.contains('big'); });
    t.ok(fold, 'only the region name shows; tapping it opens the big map, tapping again closes it (v2.3.2)');
    await wait(700);
    const quick = await ev(() => { const q = document.getElementById('quick'), L = document.getElementById('quickL'), r = q.getBoundingClientRect(), mb = document.getElementById('minibox').getBoundingClientRect(), h = document.getElementById('hud').getBoundingClientRect(), lr = L.getBoundingClientRect();
      const gone = !L.getClientRects().length; document.getElementById('ldpBag').click(); const k = panelKind; closePanel(); const inMenu = ['status', 'skills', 'equip', 'items'].every(k => document.querySelector(`#menu .dk[data-open="${k}"]`));
      return { gone, inMenu, left: [...L.children].map(c => c.dataset.open || c.id).join(','), rest: [...q.querySelectorAll('.qk')].map(c => c.dataset.open).join(','), beside: r.right <= mb.left + 2 && r.top < 60, onLeft: lr.left <= h.left + 1 && lr.top > h.bottom, k }; });
    t.ok(quick.gone && quick.inMenu && quick.k === 'items', `the four unnamed buttons on the left are gone, all four are in the menu, and Bag opens the bag (v2.3.691) (${JSON.stringify(quick)})`);
    t.ok(quick.rest === '', 'there is no Quests quick button any more (J, the menu and the quest tracker open quests)');
    const auto = await ev(() => { const a = document.getElementById('autoBtn').getBoundingClientRect(), atk = document.getElementById('atkBtn').getBoundingClientRect(); return { right: a.left > innerWidth * .7, above: a.bottom < atk.top }; });
    t.ok(auto.right && auto.above, 'Auto sits on the right, above the shortcuts');
    // (a new hero in the tutorial sees a calmer screen without the online badge, js/newbie.js; check as a hero past it)
    await ev(() => { P.tut = 'done'; document.body.classList.remove('newbie'); }); await wait(700);
    const online = await ev(() => { const b = document.getElementById('onlineBadge'), r = b.getBoundingClientRect(), h = document.getElementById('hud').getBoundingClientRect(), l = document.getElementById('log').getBoundingClientRect();
      return { shown: getComputedStyle(b).display !== 'none' && r.width > 0, under: r.top >= h.bottom && r.top - h.bottom < 14 && Math.abs(r.left - h.left) < 2, clear: r.bottom <= l.top, text: b.textContent }; });
    t.ok(online.shown && online.under && online.clear, `the online badge shows sideways, just under the status box ("${online.text}")`);
    // (v1.53.2) fighting a boss: its HP bar and the buff row (with a boss's freeze in it) do not overlap
    const boss = await ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
      const d = Object.values(MOBS).find(m => m.boss); P.target = { d, hp: d.hp * .6, x: P.x + 60, y: P.y, dead: false };
      buff('ironwill', 'Iron Will', 60, { def: 4 }); bsCurse('freeze', 6, P.target); await w(700);
      const bb = document.getElementById('bossBar').getBoundingClientRect(), bf = document.getElementById('buffs').getBoundingClientRect();
      const over = bf.left < bb.right && bf.right > bb.left && bf.top < bb.bottom && bf.bottom > bb.top;
      const ail = document.querySelector('#buffs .buff.ail'); const res = { over, bbH: bb.height, bfH: bf.height, ail: ail ? ail.title : '', curse: !!(ail && ail.classList.contains('curse')), first: document.querySelector('#buffs .buff') === ail };
      P.target = null; P.buffs.ironwill.until = now - 1; P.ail = {}; P.curse = {}; await w(500); res.gone = !document.querySelector('#buffs .buff.ail'); return res; });
    t.ok(boss.bbH > 0 && boss.bfH > 0 && !boss.over, 'sideways, the buff row sits under the boss HP bar, not on top of it');
    t.ok(/Frozen/.test(boss.ail) && boss.curse && boss.first, `a boss's freeze shows first in the buff row, marked as a curse (${boss.ail})`);
    t.ok(boss.gone, 'the ailment leaves the row when it wears off');
    t.ok(errors.length === 0, 'no script errors' + errors.map(e => ': ' + e).join(''));
  } finally { await browser.close(); }
};
