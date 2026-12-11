// (v2.3.305, user request) Corvin's hunting contract shows in the quest log (with Abandon), and a hero who has finished
// the story no longer reads 'The next chapter opens at Base Lv 1.' (the job-change quests were counted as story)
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=qc' + Date.now() + '&server=http://127.0.0.1:9');
    await page.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Contract'; document.getElementById('newBtn').click(); });
    await wait(1500);
    const r = await page.evaluate(async () => {
      P.lv = 99; const s = QS(); Object.keys(QUESTS).filter(id => !QUESTS[id].daily && !QUESTS[id].job).forEach(id => { delete s.active[id]; if (!s.done.includes(id)) s.done.push(id); });
      P.track = null; P.quest = null; openPanel('quests'); await new Promise(r => setTimeout(r, 200));
      const empty = panel.innerText;
      const mob = Object.keys(MOBS)[5]; P.quest = { mob, need: 8, have: 3, exp: 1000, gold: 500 }; refreshPanel(); await new Promise(r => setTimeout(r, 200));
      const row = panel.querySelector('.qcontract'), txt = row ? row.innerText : '';
      const drop = row && row.querySelector('[data-act="qdrop"]'); if (drop) drop.click(); await new Promise(r => setTimeout(r, 200));
      return { empty, txt, name: MOBS[mob].name, dropped: P.quest === null, gone: !panel.querySelector('.qcontract') };
    });
    t.ok(!/Base Lv 1\b/.test(r.empty), `a Lv 99 hero who finished the story is not told the next chapter opens at Lv 1 (${JSON.stringify(r.empty.split('\n').filter(l => /chapter|No active/.test(l)))})`);
    t.ok(r.txt.includes('Hunting contract') && r.txt.includes(r.name) && r.txt.includes('3/8'), `the hunting contract is listed in the quest log (${JSON.stringify(r.txt)})`);
    t.ok(r.dropped && r.gone, 'Abandon in the quest log drops the contract');
    t.ok(!errors.length, 'no script errors ' + errors.join(' | '));
  } finally { await browser.close(); }
};
