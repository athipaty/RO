// v2.3.7: in a fight (Clear screen in battle) the map stays as its region name, and tapping it opens the map.
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    for (const [W, H, n] of [[390, 844, 'upright'], [844, 390, 'sideways']]) { const p = await b.newPage();
      await p.setViewport({ width: W, height: H, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
      await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
      await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Fighter'; document.getElementById('newBtn').click(); }); await wait(2500);
      await p.evaluate(() => { P.tut = 'done'; enterZone('meadow'); P.lv = 50; S = computeStats(); P.hp = S.maxhp; setInterval(() => { P.hurtT = now; }, 200); }); await wait(3000);
      const vis = () => p.evaluate(() => { const mb = document.getElementById('minibox'); const v = e => !!e && e.getClientRects().length > 0 && getComputedStyle(e).display !== 'none' && +getComputedStyle(mb).opacity > .5 && getComputedStyle(mb).pointerEvents !== 'none'; return { fight: document.body.classList.contains('fightui'), name: v(document.getElementById('zName')), map: v(document.getElementById('mini')) }; });
      const a = await vis(); await p.tap('#zName'); await wait(500); const c = await vis();
      t.ok(a.fight && a.name, `${n}: in a fight the region name stays on screen ${JSON.stringify(a)}`);
      t.ok(c.fight && c.map, `${n}: tapping it during the fight opens the map ${JSON.stringify(c)}`); await p.close(); }
  } finally { await b.close(); }
};
