// (v2.3.739) opened in the seconds a new version goes live, when the site answers 404 for the new files (and tells the
// browser to keep that answer for a year): the game waits and loads by itself. Needs dist/ (node tools/build.js);
// its own small web server, and a browser that can reach nothing else.
const http = require('http'), fs = require('fs'), path = require('path'), pptr = require('puppeteer-core');
const DIST = process.env.BOOT_DIST || path.join(__dirname, '..', 'dist');
const BROWSER = [process.env.BROWSER, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean).find(p => fs.existsSync(p));
const wait = ms => new Promise(r => setTimeout(r, ms)), TYPE = { '.js': 'application/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8', '.png': 'image/png' };
module.exports = async t => {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) { t.ok(true, 'skipped: no dist/'); return; }
  const real = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'), js = /assets\/game-[0-9a-f]+\.js/.exec(real)[0];
  let mode = {}, hits = { js: 0, css: 0, page: 0 };
  const srv = http.createServer((q, s) => { const p = q.url.split('?')[0].slice(1) || 'index.html', no = () => { s.writeHead(404, { 'Content-Type': 'text/plain', 'Cache-Control': 'public, max-age=31536000, immutable' }); s.end('The page could not be found'); };
    if (p === 'index.html') { hits.page++; s.writeHead(200, { 'Content-Type': TYPE['.html'], 'Cache-Control': 'no-cache' }); return s.end(mode.old && hits.page <= mode.old ? real.split(js).join('assets/game-0000000000.js') : real); }
    if (/game-.*\.js$/.test(p)) { hits.js++; if (hits.js <= (mode.js || 0) || p !== js) return no(); }
    if (/style-.*\.css$/.test(p)) { hits.css++; if (hits.css <= (mode.css || 0)) return no(); }
    fs.readFile(path.join(DIST, p), (e, b) => { if (e) return no(); s.writeHead(200, { 'Content-Type': TYPE[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'public, max-age=31536000, immutable' }); s.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}/?room=test-boot&server=http://127.0.0.1:9`;
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true, args: ['--no-sandbox', '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] });
  const run = async (m, ms, fast) => { mode = m; hits = { js: 0, css: 0, page: 0 }; const ctx = await browser.createBrowserContext(), page = await ctx.newPage(), said = new Set();
    if (fast) await page.evaluateOnNewDocument(() => { const st = setTimeout; window.setTimeout = (f, d, ...a) => st(f, Math.min(d || 0, 60), ...a); });
    await page.goto(base, { waitUntil: 'commit' }).catch(() => page.goto(base, { waitUntil: 'domcontentloaded' })); const end = Date.now() + ms; let r = {};
    while (Date.now() < end) { r = await page.evaluate(() => ({ ok: typeof VERSION === 'string' && !!document.getElementById('newBtn') && !document.getElementById('bootL'), msg: (document.getElementById('bootT') || {}).textContent || '', css: [...document.styleSheets].some(s => { try { return /assets\/style-/.test(s.href || '') && s.cssRules.length > 50; } catch (e) { return false; } }) })).catch(() => ({})); if (r.msg) said.add(r.msg); if (r.ok && (r.css || !m.css) || fast && /Tap|แตะ/.test(r.msg || '')) break; await wait(100); }
    await ctx.close(); return { ...r, said: [...said].join(' | '), hits: { ...hits } }; };
  try {
    const [a] = [await run({}, 15000)]; t.ok(a.ok && a.hits.js === 1 && a.hits.page === 1, 'a normal start asks for each file once ' + JSON.stringify(a.hits));
    const b = await run({ js: 3 }, 20000); t.ok(b.ok && /updating|กำลังอัปเดต/.test(b.said), 'the game file missing 3 times: it says so, waits and starts ' + JSON.stringify(b));
    const c = await run({ css: 2 }, 15000); t.ok(c.ok && c.css, 'the stylesheet missing twice: it comes in too ' + JSON.stringify(c));
    const d = await run({ old: 1 }, 20000); t.ok(d.ok && d.hits.page <= 4, 'an old page whose game file is gone: the new page opens by itself ' + JSON.stringify(d));
    const e = await run({ js: 1e9 }, 15000, true); t.ok(!e.ok && /Tap|แตะ/.test(e.msg) && e.hits.js <= 14, 'never there: it stops and offers a tap ' + JSON.stringify(e));
    const f = await run({ old: 1e9 }, 15000, true); t.ok(!f.ok && f.hits.page < 30, 'it does not reload for ever ' + JSON.stringify(f));
  } finally { await browser.close(); srv.close(); }
};
