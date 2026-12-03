// v2.3.54: guards the sideways self windows (phone held landscape) so a CSS cleanup cannot quietly break them again:
// Stats keeps one full-width stat column on the left; Equipment shows each set of 4 slots in one row with the picture in
// the top-left corner; Settings is one column; Achievements and the Sigil album go two by two; the bag pictures are 42px.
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
      o.equip = cols.length === 2 && cols.every(c => getComputedStyle(c).gridTemplateColumns.split(' ').length === 4) && ic.top - sr.top < 12 && ic.left - sr.left < 12;
      openPanel('settings'); await sleep(200); o.settings = !panel.classList.contains('pftwo');
      openPanel('ach'); await sleep(200); o.ach = getComputedStyle(panel.querySelector('.achlist')).gridTemplateColumns.split(' ').length === 2;
      openPanel('album'); await sleep(200); o.album = !!panel.querySelector('.pfgrid2') && getComputedStyle(panel.querySelector('.pfgrid2')).gridTemplateColumns.split(' ').length === 2;
      openPanel('items'); await sleep(200); const bi = panel.querySelector('.row .ico.img'); o.bag = !!bi && bi.offsetWidth === 42;
      closePanel(); return o; });
    t.ok(r.status, 'sideways Stats: the stat list is one full-width column on the left');
    t.ok(r.equip, 'sideways Equipment: each set of 4 slots sits in one row, picture in the top-left corner');
    t.ok(r.settings, 'sideways Settings: one column');
    t.ok(r.ach && r.album, 'sideways Achievements and Sigil album: two by two');
    t.ok(r.bag, 'bag pictures are 42px');
    t.ok(errs.length === 0, 'no script errors' + errs.map(e => ': ' + e).join(''));
  } finally { await b.close(); }
};
