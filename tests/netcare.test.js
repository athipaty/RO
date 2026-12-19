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
      const got = await api('GET', '/character?slot=0'); const restored0 = NC.restored;
      // a successful save clears the backup
      window.fetch = async () => new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
      await api('PUT', '/character?slot=0', { character: snap }); const cleared = !localStorage.getItem('embervale.unsent.tester.0');
      // (v2.3.548) a backup is put back only when the server's copy is older than it: what another device saved since
      // (a trade, an item defined: same level and EXP) is kept, also when this phone's clock is off
      const keep = async (savedAt, now) => { NC.restored = false; window.fetch = async () => { throw new TypeError('Failed to fetch'); };
        try { await api('PUT', '/character?slot=0', { character: snap }); } catch (e) {}
        const srvCopy = JSON.parse(JSON.stringify(snap)); srvCopy.p.gold = 5;
        window.fetch = async () => new Response(JSON.stringify({ character: srvCopy, savedAt, ...(now ? { now } : {}) }), { status: 200, headers: { 'Content-Type': 'application/json' } });
        const g = await api('GET', '/character?slot=0'); const left = !!localStorage.getItem('embervale.unsent.tester.0'); localStorage.removeItem('embervale.unsent.tester.0');
        return { gold: g.character.p.gold, left }; };
      const later = await keep(new Date(Date.now() + 60000).toISOString());                 // another device saved after
      const same = await keep(new Date(Date.now()).toISOString());                          // the save did arrive as the app closed
      const behind = await keep(new Date(Date.now() - 60000).toISOString());                // the server really missed it
      const skew = await keep(new Date(Date.now() - 300000 + 60000).toISOString(), Date.now() - 300000); // phone clock 5 min fast
      window.fetch = real; ACC.username = null; return { kept, gold: got.character.p.gold, restored: restored0, cleared, later, same, behind, skew }; });
    t.ok(/waking/i.test(wake), 'a slow first connection says the server is waking: ' + wake);
    t.ok(/off\|.*No internet/.test(off), 'no internet says so: ' + off);
    t.ok(/ok\|.*Back online/.test(ok) && gone === '', 'back online shows for a moment, then the bar goes: ' + ok + ' / ' + gone);
    t.ok(/Reconnecting/.test(re), 'a dropped connection says Reconnecting: ' + re);
    t.ok(r.kept && r.gold === 777777 && r.restored && r.cleared, 'an unsent save is kept on the phone, put back on the next load, and cleared once sent ' + JSON.stringify(r));
    t.ok(r.later.gold === 5 && !r.later.left && r.same.gold === 5 && r.skew.gold === 5, 'a backup does not replace what the server saved since or at the same moment, even with a fast phone clock ' + JSON.stringify([r.later, r.same, r.skew]));
    t.ok(r.behind.gold === 777777, 'a backup newer than the server copy is still put back ' + JSON.stringify(r.behind));
    t.ok(errs.length === 0, 'no script errors' + errs.map(e => ': ' + e).join(''));
  } finally { await b.close(); }
};
