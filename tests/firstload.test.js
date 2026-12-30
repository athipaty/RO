// (v2.3.791) the game comes in two files: the first screen needs only the first; someone new sees the first page at once
// and may press Play early; Play before the second file is in waits for it; a broken tightly packed copy (.br) falls back.
// Needs dist/ (node tools/build.js); its own small web server, and a browser that can reach nothing else.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib'), pptr = require('puppeteer-core');
const DIST = path.join(__dirname, '..', 'dist');
const BROWSER = [process.env.BROWSER, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean).find(p => fs.existsSync(p));
const wait = ms => new Promise(r => setTimeout(r, ms)), TYPE = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp' };
module.exports = async t => {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) { t.ok(true, 'skipped: no dist/'); return; }
  const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'), js = /assets\/game-[0-9a-f]+\.js/.exec(html)[0], late = /assets\/late-[0-9a-f]+\.js/.exec(html)[0];
  const br = {}; for (const f of [js, late]) br[f] = zlib.brotliCompressSync(fs.readFileSync(path.join(DIST, f)), { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } });
  // the page as the live site gets it (asks for .br first), whatever this dist/ was built with
  const page0 = html.replace(/(\bBR=|,[\w$]+=)(!1|false|!0|true)(?=,[\w$]+=(!0|true),[\w$]+=document)/, '$1!0');
  let mode = {}, hits = {};
  const srv = http.createServer(async (q, s) => { const p = q.url.split('?')[0].slice(1) || 'index.html', isBr = p.endsWith('.br'), f = isBr ? p.slice(0, -3) : p; hits[p] = (hits[p] || 0) + 1;
    const no = () => { s.writeHead(404); s.end('no'); };
    if (f === js && mode.first) await mode.first; if (f === late) { if (mode.late) await mode.late; if (mode.lateFail && hits[p] <= mode.lateFail) return no(); }
    if (p === 'index.html') { s.writeHead(200, { 'Content-Type': TYPE['.html'] }); return s.end(page0); }
    if (isBr) { if (!br[f]) return no(); s.writeHead(200, mode.badBr ? { 'Content-Type': 'application/octet-stream' } : { 'Content-Type': 'text/javascript; charset=utf-8', 'Content-Encoding': 'br' }); return s.end(br[f]); }
    fs.readFile(path.join(DIST, p), (e, b) => { if (e) return no(); s.writeHead(200, { 'Content-Type': TYPE[path.extname(p)] || 'application/octet-stream' }); s.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}/?room=test-first&server=http://127.0.0.1:9`;
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true, args: ['--no-sandbox', '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] });
  const open = async (m, q = '', pc) => { mode = m; hits = {}; const ctx = await browser.createBrowserContext(), page = await ctx.newPage(); page.errs = []; page.on('pageerror', e => page.errs.push(e.message)); await page.setViewport(pc ? { width: 1280, height: 800 } : { width: 384, height: 803, isMobile: true, hasTouch: true });
    await page.goto(base + q, { waitUntil: 'domcontentloaded' }); return { page, close: () => ctx.close() }; };
  const hold = () => { let go; const p = new Promise(r => go = r); return [p, go]; };
  const playing = p => p.waitForFunction(() => typeof running !== 'undefined' && running, { timeout: 20000 }).then(() => true, () => false);
  const creator = p => p.waitForFunction(() => { const b = document.getElementById('newBtn'); return !document.getElementById('bootL') && b && b.getBoundingClientRect().width > 9; }, { timeout: 20000 }).then(() => true, () => false);
  try {

    { const [f, goF] = hold(), [l, goL] = hold(), { page, close } = await open({ first: f, late: l }, '&lang=th');
      const c = await page.evaluate(() => { const b = document.getElementById('cvP'), r = b.getBoundingClientRect(); return { cv: document.getElementById('bootL').className, w: r.width, h: r.height, txt: b.textContent, game: typeof VERSION }; });
      t.ok(c.cv === 'cv' && c.w > 250 && c.h >= 44 && c.txt === 'เล่นเลย' && c.game === 'undefined', 'someone new sees the first page before the game is in ' + JSON.stringify(c));
      await page.tap('#cvP'); const said = await page.evaluate(() => document.getElementById('cvP').textContent); t.ok(/กำลังเปิดเกม/.test(said), 'Play answers at once: ' + said);
      goF(); t.ok(await creator(page), 'the press is kept: the character screen opens by itself');
      const z = await page.evaluate(() => { document.getElementById('lkRand').click(); return { late: __LSTATE(), sync: window.__LSYNC || 0 }; }); t.ok(!z.late && !z.sync, 'the character screen needs only the first file ' + JSON.stringify(z));
      await page.evaluate(() => document.getElementById('newBtn').click()); await wait(300);
      const g = await page.evaluate(() => ({ boot: !!document.getElementById('bootL') && document.getElementById('bootL').className === '', msg: (document.getElementById('bootT') || {}).textContent, run: running }));
      t.ok(g.boot && /กำลังเตรียมโลก/.test(g.msg) && !g.run, 'starting before the second file is in: the loading screen ' + JSON.stringify(g));
      goL(); t.ok(await playing(page), 'then the game starts by itself'); await wait(1200);
      const e = await page.evaluate(() => ({ sync: window.__LSYNC || 0, boot: !!document.getElementById('bootL'), name: P.name })); t.ok(!e.sync && !e.boot && !page.errs.length, 'no file fetched on the spot, no errors ' + JSON.stringify(e) + page.errs.join(' | ')); await close(); }
    // (v2.3.804) a real finger, mouse or key before the second file is in does not fetch it on the spot (the page would stand still)
    for (const touch of [true, false]) { const [l, goL] = hold(), { page, close } = await open({ late: l }, '', !touch), free = setTimeout(goL, 9000); const v = page.viewport();
      if (touch) await page.tap('#cvP'); else await page.evaluate(() => document.getElementById('cvP').click()); const up = await creator(page);
      if (touch) for (const [x, y] of [[v.width / 2, 12], [12, v.height - 12], [v.width / 2, v.height / 2]]) await page.touchscreen.tap(x, y); else { await page.mouse.move(60, 60); await page.mouse.click(14, v.height - 14); await page.mouse.wheel({ deltaY: 90 }); }
      for (const k of ['a', 'Tab', 'Escape', 'ArrowDown']) await page.keyboard.press(k); await wait(250);
      const z = await page.evaluate(() => ({ late: __LSTATE(), sync: window.__LSYNC || 0 })); t.ok(up && !z.late && !z.sync, (touch ? 'taps' : 'mouse') + ' and keys before the second file is in do not make the page wait ' + JSON.stringify([up, z])); clearTimeout(free); goL(); await close(); }
    // a press that arrives while the game is just opening is not lost
    { const { page, close } = await open({}); await page.evaluate(() => { const b = document.getElementById('cvP'), i = setInterval(() => { if (document.getElementById('gnPlay')) { clearInterval(i); window.__late = document.contains(b); b.click(); } }, 1); });
      const up = await creator(page), l = await page.evaluate(() => window.__late); t.ok(up && l && !page.errs.length, 'a press at the moment the game opens counts too ' + JSON.stringify([up, l]) + page.errs.join(' | ')); await close(); }
    { const { page, close } = await open({}, '', true); await page.waitForFunction(() => { const L = document.getElementById('bootL'); return L && /gone/.test(L.className); }, { polling: 5, timeout: 20000 }).catch(() => {}); const hit = await page.evaluate(() => { const b = document.getElementById('cvP'), r = b && b.getBoundingClientRect(); if (!r) return 'gone'; const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && e.id; });
      t.ok(hit === 'cvP', 'and while the first page fades away: ' + hit); await close(); }
    { const [f, goF] = hold(), { page, close } = await open({ badBr: true, lateFail: 1, first: f }, '&lang=en'); const en = await page.evaluate(() => document.getElementById('cvP') && document.getElementById('cvP').textContent); t.ok(en === 'Play now', 'in English when chosen: ' + en);
      await page.tap('#cvA'); goF();
      await page.waitForFunction(() => window.__LSTATE && __LSTATE(), { timeout: 20000 }).catch(() => {});
      const r = await page.evaluate(() => ({ late: __LSTATE(), form: document.getElementById('acIn').getBoundingClientRect().width > 9 })); t.ok(r.late && r.form && !page.errs.length, 'a broken .br and a missing second file: plain files, asked again; "I have an account" opens the sign-in ' + JSON.stringify([r, hits[js], hits[late]]) + page.errs.join(' | ')); await close(); }
    { const { page, close } = await open({}); await page.evaluate(() => localStorage.setItem('sh.lastUser', 'someone')); const [f, goF] = hold(); mode = { first: f }; await page.goto(base, { waitUntil: 'domcontentloaded' });
      const c = await page.evaluate(() => document.getElementById('bootL').className); t.ok(c === '', 'someone who has played gets the plain loading screen'); goF(); await close(); }
  } finally { await browser.close(); srv.close(); }
};
