// v2.3.715: picking a character never looks stuck: a moving window at once, a way out when the server is silent, and the town if something breaks
const http = require('http');
const { openGame, newRoom, wait } = require('./helpers');
module.exports = async t => {
  let silent = true, asked = 0, lists = 0, listDown = false;
  const srv = http.createServer((q, r) => { r.setHeader('Access-Control-Allow-Origin', '*'); r.setHeader('Access-Control-Allow-Headers', '*'); r.setHeader('Access-Control-Allow-Methods', '*');
    if (q.method === 'OPTIONS') return r.end(); r.setHeader('content-type', 'application/json');
    if (/\/characters/.test(q.url)) { lists++; if (listDown) return; return r.end(JSON.stringify({ slots: [{ name: 'Tester', cls: 'novice', lv: 3, zone: 'town' }, null, null], storage: [], storageRev: 0 })); }
    if (/\/character(\?|$)/.test(q.url) && q.method === 'GET') { asked++; if (silent) return; return r.end(JSON.stringify({ character: srv.hero, storage: [], storageRev: 0, sid: 'a' })); }
    r.end('{}'); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const S = 'http://127.0.0.1:' + srv.address().port;
  const tap = (g, id) => g.page.evaluate(id => { const b = document.getElementById(id), q = b.getBoundingClientRect(); b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, id).then(([x, y]) => g.page.mouse.click(x, y));
  const g = await openGame(newRoom(), { server: S });
  try {
    await wait(500);
    // a guest, new hero, a real tap
    await g.ev(() => { window.__seen = []; new MutationObserver(() => { const e = document.getElementById('enterWait'); if (e) window.__seen.push([!e.hidden, running]); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] }); });
    await tap(g, 'newBtn'); await g.page.waitForFunction(() => running, { timeout: 15000 });
    await g.page.waitForFunction(() => document.getElementById('enterWait').hidden, { timeout: 12000 });
    const a = await g.ev(() => ({ first: window.__seen[0], zone: zoneId })); srv.hero = await g.ev(() => snapshot());
    t.ok(a.first && a.first[0] && !a.first[1] && a.zone === 'meadow', 'a tap on New character shows the window before the work starts, then it leaves ' + JSON.stringify(a));
    // an account whose character the server never sends
    await g.page.reload(); await wait(700);
    await g.ev(async () => { API_WAIT.ms = 1500; ACC.token = 'x.y.z'; ACC.name = 'tester'; await loadCloud(); });
    await tap(g, 'contBtn'); await wait(500);
    const b = await g.ev(() => ({ up: !document.getElementById('enterWait').hidden, run: running })); await wait(1900);
    const c = await g.ev(() => ({ up: !document.getElementById('enterWait').hidden, off: document.getElementById('contBtn').disabled, msg: document.getElementById('acMsg').textContent, run: running }));
    t.ok(b.up && !b.run && asked === 1, 'while waiting for the server the window is up');
    t.ok(!c.up && !c.off && /did not answer|ยังไม่ตอบ/.test(c.msg) && !c.run, 'a silent server: it says so and Continue works again ' + JSON.stringify(c));
    silent = false; await tap(g, 'contBtn'); await g.page.waitForFunction(() => running && document.getElementById('enterWait').hidden, { timeout: 15000 });
    t.ok(await g.ev(() => !!Z && !!P && $('#title').hidden), 'a second tap gets you in once the server answers');
    // the list of characters tries again by itself
    await g.page.reload(); await wait(600); listDown = true; const l0 = lists;
    await g.ev(() => { API_WAIT.ms = 300; const st = window.setTimeout; window.setTimeout = (f, ms, ...r) => st(f, ms === 8000 ? 300 : ms, ...r); ACC.token = 'x.y.z'; ACC.name = 'tester'; ACC.loaded = false; loadCloud(); });
    await wait(500); listDown = false; await wait(1200);
    t.ok(lists >= l0 + 2 && await g.ev(() => ACC.loaded === true), 'the character list asks again after a silence');
    // a broken region: the town instead of an empty screen
    const errs = g.page.errors.length;
    const d = await g.ev(h => { ACC.token = null; const ez = enterZone; let n = 0; enterZone = function (id) { if (!n++) throw new Error('test break'); return ez.apply(this, arguments); }; startWith(h); enterZone = ez; return { zone: zoneId, z: !!Z, run: running }; }, srv.hero);
    t.ok(d.run && d.z && d.zone === 'town', 'something breaks on the way in: you stand in town ' + JSON.stringify(d));
    t.ok(errs === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); srv.closeAllConnections && srv.closeAllConnections(); srv.close(); }
};
