// v2.3.6: a bar says when the server is waking, the phone is offline or the game is reconnecting; a save that cannot
// reach the server is kept on the phone and put back the next time that character is loaded.
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
    await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Signal'; document.getElementById('newBtn').click(); }); await wait(2500);
    const bar = () => p.evaluate(() => { const e = document.getElementById('netBar'); return e && !e.hidden ? e.className + '|' + e.textContent : ''; });
    // the relay never answers here: after a few seconds the bar says the server is waking
    await p.evaluate(() => { NET.relay = true; NET.status = 'connecting'; NC.startAt = Date.now() - 7000; NC.was = false; }); await wait(700);
    const wake = await bar();
    await p.setOfflineMode(true); await wait(700); const off = await bar();
    await p.setOfflineMode(false);
    // connected: "Back online" for a moment, then nothing
    await p.evaluate(() => { NET.status = 'online'; NET.room = NET.room || { presence() { return Promise.resolve(); }, onPeers() {} }; }); await wait(700); const ok = await bar();
    await wait(2600); const gone = await bar();
    // dropped after being online: Reconnecting
    await p.evaluate(() => { NET.status = 'connecting'; }); await wait(700); const re = await bar();
    // an unsent save is kept, then restored on the next load
    const r = await p.evaluate(async () => { ACC.username = 'tester'; const real = window.fetch;
      window.fetch = async () => { throw new TypeError('Failed to fetch'); };
      const snap = snapshot(); snap.p.gold = 777777;
      try { await api('PUT', '/character?slot=0', { character: snap }); } catch (e) {}
      const kept = !!localStorage.getItem('embervale.unsent.tester.0');
      const older = JSON.parse(JSON.stringify(snap)); older.p.gold = 5; older.p.exp = 0;
      window.fetch = async () => new Response(JSON.stringify({ character: older }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      const got = await api('GET', '/character?slot=0');
      // a successful save clears the backup
      window.fetch = async () => new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
      await api('PUT', '/character?slot=0', { character: snap }); const cleared = !localStorage.getItem('embervale.unsent.tester.0');
      window.fetch = real; ACC.username = null; return { kept, gold: got.character.p.gold, restored: NC.restored, cleared }; });
    t.ok(/waking/i.test(wake), 'a slow first connection says the server is waking: ' + wake);
    t.ok(/off\|.*No internet/.test(off), 'no internet says so: ' + off);
    t.ok(/ok\|.*Back online/.test(ok) && gone === '', 'back online shows for a moment, then the bar goes: ' + ok + ' / ' + gone);
    t.ok(/Reconnecting/.test(re), 'a dropped connection says Reconnecting: ' + re);
    t.ok(r.kept && r.gold === 777777 && r.restored && r.cleared, 'an unsent save is kept on the phone, put back on the next load, and cleared once sent ' + JSON.stringify(r));
    t.ok(errs.length === 0, 'no script errors' + errs.map(e => ': ' + e).join(''));
  } finally { await b.close(); }
};
