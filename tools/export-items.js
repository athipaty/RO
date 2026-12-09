// Exports what the game server's save checks need (docs/ANTICHEAT-PLAN.md, step 1): every item id the game knows,
// and the rules for stat points and refining. Many items are made at load time by files the world export does not
// run (map sets, festivals, sigils), so this loads the built game (dist/) in a headless browser and reads them there.
//
//   node tools/build.js && node tools/export-items.js   -> writes tools/embervale-items.json
//
// Copy that file to center-kitchen-backend/routes/embervale/items.json whenever items or these rules change.
// Needs Playwright (BROWSER=/path/to/chromium to use a particular browser).
const fs = require('fs'), path = require('path'), url = require('url');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(process.env.BROWSER ? { executablePath: process.env.BROWSER, args: ['--no-sandbox'] } : {});
  const pg = await b.newPage();
  // an unreachable server: the game loads on its own, nothing is sent anywhere
  await pg.goto(url.pathToFileURL(path.join(__dirname, '..', 'dist', 'index.html')).href + '?server=http://127.0.0.1:9');
  await pg.waitForFunction(() => typeof ITEMS === 'object' && typeof MOBS === 'object' && typeof REBIRTH_PTS === 'number', null, { timeout: 30000 });
  const out = await pg.evaluate(() => ({
    version: VERSION,
    items: Object.keys(ITEMS).sort(),
    // stat points: a new hero has statStart; each level up gives floor(level/5)+3 (one more once reborn);
    // a rebirth starts again at level 1 with rebirthPts. Raising a stat from v to v+1 costs floor((v-1)/10)+2.
    rules: { statStart: newPlayer('x').statPts, rebirthPts: REBIRTH_PTS, maxLv: 99, maxRefine: 10, jobMaxNovice: jobMax('novice'), jobMax: jobMax('swordsman') },
  }));
  await b.close();
  const file = path.join(__dirname, 'embervale-items.json');
  fs.writeFileSync(file, JSON.stringify(out));
  console.log(`wrote ${path.relative(process.cwd(), file)}: ${out.items.length} items (game v${out.version})`);
})().catch((e) => { console.error(e); process.exit(1); });
