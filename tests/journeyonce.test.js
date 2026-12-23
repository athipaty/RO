// (v2.3.667) a link opened in a chat app and then in the phone's browser is one new player, not two
const http = require('http'), fs = require('fs'), path = require('path');
const { openGame, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  const root = path.join(__dirname, '..');
  // journey.js and inapp.js alone on a small page, so each "browser" is quick and storage behaves
  const srv = http.createServer((q, r) => { const f = q.url.split('?')[0]; if (f.startsWith('/js/')) return r.end(fs.readFileSync(root + f));
    r.setHeader('content-type', 'text/html'); r.end(`<body><div id="title"></div><script>const VERSION='x';let P=null,S=null,running=false,LANG='en',zoneId='';function startWith(){running=true}
      window.sent=[];window.fetch=(u,o)=>{sent.push(JSON.parse(o.body));return Promise.resolve({json:()=>({ok:true})})};</script><script src="/js/journey.js"></script><script src="/js/inapp.js"></script></body>`); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const U = 'http://127.0.0.1:' + srv.address().port + '/';
  const br = g.page.browser(), ctxs = [];
  const open = async (url, ua, seed) => { const c = await (br.createBrowserContext || br.createIncognitoBrowserContext).call(br); ctxs.push(c); const p = await c.newPage(); if (ua) await p.setUserAgent(ua);
    if (seed) await p.evaluateOnNewDocument(s => { for (const k in s) localStorage.setItem(k, s[k]); }, seed); await p.goto(url); await wait(150); return p; };
  const FB = 'Mozilla/5.0 (Linux; Android 14; wv) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36 [FBAN/FB4A;FBAV/440.0]';
  try {
    const a = await open(U + '?x=1', FB);
    const A = await a.evaluate(() => { const jy = JY.hand(), url = inappUrl(jy); JY.flush('hide'); return { id: JY.st.id, jy, url, n: sent.length }; });
    t.ok(A.jy.startsWith(A.id + '.') && A.url.includes('jy=' + A.jy) && A.n === 1, 'the button carries the id along and the chat-app page goes quiet ' + JSON.stringify(A));
    const back = await a.evaluate(() => { startWith(); JY.flush('tick'); return sent.length; });
    t.ok(back === 2, 'starting a hero in the chat app after all is still noted');
    const b = await open(U + '?x=1&jy=' + A.jy);
    const B = await b.evaluate(() => { JY.flush('tick'); return { id: JY.st.id, s: JY.st.s, on: JY.on, q: location.search, old: sent.some(x => x.ev.some(e => e.k === 'old')) }; });
    t.ok(B.id === A.id && B.on && B.s === 1 && B.q === '?x=1' && !B.old, 'the browser goes on as the same new player, first visit, clean address ' + JSON.stringify(B));
    const c = await open(U + '?jy=' + A.jy, null, { 'embervale.save': '1' });
    const C = await c.evaluate(() => ({ on: JY.on, sent }));
    t.ok(!C.on && C.sent.length === 1 && C.sent[0].id === A.id && C.sent[0].ev[0].k === 'old', 'a browser with an old hero: that was no new player');
    const d = await open(U + '?jy=' + A.id + '.' + Math.floor(Date.now() / 1000 - 3600).toString(36));
    const D = await d.evaluate(() => ({ id: JY.st.id, on: JY.on, n: sent.length }));
    t.ok(D.on && D.id !== A.id && !D.n, 'an hour-old link (shared with a friend) is a new person');
    const l = await open(U, 'Mozilla/5.0 (Linux; Android 14) Mobile Line/14.0'); await wait(400);
    t.ok(/openExternalBrowser=1/.test(l.url()), 'LINE still opens the phone\'s browser by itself ' + l.url());
  } finally { for (const c of ctxs) await c.close().catch(() => {}); srv.close(); await g.close(); }
};
