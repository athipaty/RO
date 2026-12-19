// (v2.3.548) one screen plays a character at a time: when it is opened on another device, the server refuses this
// screen's saves (409 stale). The screen stops saving (its old copy cannot overwrite the newer one), says so and
// reloads. A screen coming back from the background asks the server first.
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const go = async () => { const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
      await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Twin'; document.getElementById('newBtn').click(); }); await wait(2500);
      return { p, errs }; };
    // a save is refused as stale
    const A = await go();
    const r = await A.p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const real = window.fetch; const sent = [];
      ACC.token = 'x'; ACC.username = 'tester'; CS.sid = 'mine'; CS.stale = false;
      window.fetch = async (u, o) => { sent.push({ u: String(u), b: o && o.body ? JSON.parse(o.body) : null });
        return new Response(JSON.stringify({ error: 'opened elsewhere', stale: true }), { status: 409, headers: { 'Content-Type': 'application/json' } }); };
      save(true); await w(300);
      const first = sent[0]; const n = sent.length; save(true); await w(200); document.dispatchEvent(new Event('visibilitychange'));
      const note = document.getElementById('staleNote'); window.fetch = real;
      return { withSid: !!(first && first.b && first.b.sid === 'mine'), stale: CS.stale, more: sent.length - n, note: !!note && /another device/.test(note.textContent),
        backup: !!localStorage.getItem('embervale.unsent.tester.' + CS.slot) }; });
    t.ok(r.withSid, 'a save carries this screen\'s session id');
    t.ok(r.stale && r.more === 0 && !r.backup, `a stale save is refused: this screen stops saving and keeps no backup (stale ${r.stale}, more saves ${r.more}, backup ${r.backup})`);
    t.ok(r.note, 'it says the character was opened on another device');
    await wait(3000); const reloaded = await A.p.evaluate(() => !document.getElementById('staleNote'));
    t.ok(reloaded, 'and reloads to fetch the newer copy');
    t.ok(A.errs.length === 0, 'no script errors' + A.errs.map(e => ': ' + e).join(''));
    // coming back from the background: the server says another screen took over
    const B = await go();
    const v = await B.p.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const asked = [];
      ACC.token = 'x'; ACC.username = 'tester'; CS.sid = 'mine'; CS.stale = false;
      window.fetch = async (u, o) => { asked.push(String(u) + ' ' + ((o && o.method) || 'GET'));
        if (/character\/live/.test(String(u))) return new Response(JSON.stringify({ sid: 'theirs' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
        return new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }); };
      const vis = h => { Object.defineProperty(document, 'hidden', { value: h, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); };
      vis(true); csHiddenAt = Date.now() - 10000; vis(false); await w(400);
      return { asked: asked.some(a => /character\/live/.test(a)), stale: CS.stale }; });
    t.ok(v.asked && v.stale, `coming back after a while asks the server, and an out-of-date screen stops (${JSON.stringify(v)})`);
  } finally { await b.close(); }
};
