// v2.3.54: guards the sideways self windows (phone held landscape) so a CSS cleanup cannot quietly break them again:
// Stats keeps one full-width stat column on the left; Equipment shows each set of 4 slots in one row, sigils on one line (v2.3.65);
// Quests has the dailies on the left (v2.3.63); Settings is one column; Achievements and the Sigil album go two by two; the bag pictures are 42px.
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: 844, height: 390, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
    await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Sider'; document.getElementById('newBtn').click(); }); await wait(2500);
    const r = await p.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; P.statPts = 5; const o = {};
      openPanel('status'); await sleep(200); const st = panel.querySelector('.pfl .st'), L = panel.querySelector('.pfl');
      o.status = panel.classList.contains('pftwo') && getComputedStyle(panel.querySelector('.stgrid')).display === 'block' && st && st.offsetWidth > L.clientWidth * .8;
      openPanel('equip'); await sleep(200); const cols = [...panel.querySelectorAll('.eqgrid > .eqcol')], sl = panel.querySelector('.eqslot'), ic = sl.querySelector('.ico').getBoundingClientRect(), sr = sl.getBoundingClientRect();
      const nm = sl.querySelector('.nm, .muted').getBoundingClientRect(), xb = panel.querySelector(':scope > .x').getBoundingClientRect(), rm = panel.querySelector('.eqslot .eqrm');
      const cv = panel.querySelector('#eqCv').getBoundingClientRect(), c0 = cols[0].getBoundingClientRect(), c1 = cols[1].getBoundingClientRect();
      o.equip = cols.length === 2 && cols.every(c => getComputedStyle(c).gridTemplateColumns.split(' ').length === 2) && c0.right <= cv.left && cv.right <= c1.left && Math.abs(c0.top - c1.top) < 2 && ic.top - sr.top < 12 && ic.left - sr.left < 12; // (v2.3.66) hero in the middle
      // (v2.3.65) the sigils in a piece of gear sit side by side on one line, all of them visible
      P.eq.weapon = { id: Object.keys(ITEMS).find(k => ITEMS[k].type === 'weapon'), r: 0, s: Object.keys(ITEMS).filter(k => ITEMS[k].type === 'sigil').slice(0, 4) }; refreshPanel(); await sleep(150);
      const ws = [...panel.querySelector('.eqslot[data-slot="weapon"]').querySelectorAll('.sigslot')].map(e => e.getBoundingClientRect()), wr = panel.querySelector('.eqslot[data-slot="weapon"]').getBoundingClientRect();
      o.sigs = ws.length === 4 && ws.every(r => Math.abs(r.top - ws[0].top) < 2) && ws[3].right <= wr.right; delete P.eq.weapon;
      P.cls = 'warden'; P.lv = Math.max(P.lv, 12); S = computeStats(); /* (v2.3.374) novices get no daily quests since v2.3.317: show a hero with a job */ openPanel('quests'); await sleep(250); const qL = panel.querySelector('.pfl'), qR = panel.querySelector('.pfr');
      o.quests = !!qL && !!qR && qR.getBoundingClientRect().left < qL.getBoundingClientRect().left && qR.offsetWidth > qL.offsetWidth && /Today|daily/i.test(qR.textContent) && /Quest log/.test(qL.textContent);
      openPanel('settings'); await sleep(200); o.settings = !panel.classList.contains('pftwo');
      openPanel('ach'); await sleep(200); o.ach = getComputedStyle(panel.querySelector('.achlist')).gridTemplateColumns.split(' ').length === 2;
      openPanel('album'); await sleep(200); o.album = !!panel.querySelector('.pfgrid2') && getComputedStyle(panel.querySelector('.pfgrid2')).gridTemplateColumns.split(' ').length === 2;
      openPanel('items'); await sleep(200); const bi = panel.querySelector('.stile.bag .ico.img'); o.bag = !!bi && bi.offsetWidth >= 40 && bi.offsetWidth <= 48;
      closePanel(); return o; });
    t.ok(r.status, 'sideways Stats: the stat list is one full-width column on the left');
    t.ok(r.equip, 'sideways Equipment: the hero in the middle, 4 slots two by two on each side, picture in the top-left corner');
    t.ok(r.sigs, 'sideways Equipment: the sigils in a piece of gear sit on one line, all 4 visible');
    t.ok(r.quests, 'sideways Quests: the daily quests on the wider left side (v2.3.708), the quest log and story on the right');
    t.ok(r.settings, 'sideways Settings: one column');
    t.ok(r.ach && r.album, 'sideways Achievements and Sigil album: two by two');
    t.ok(r.bag, 'bag pictures are about 42px (tiles: 46px)');
    t.ok(errs.length === 0, 'no script errors' + errs.map(e => ': ' + e).join(''));
  } finally { await b.close(); }
};
