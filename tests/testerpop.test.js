// v2.3.760 "Your app is ready": only for sign-ups an admin has marked as put in the Play Console. The server is faked here.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const A = await player('Tpop', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const run = o => A.ev(async o => { closePanel(); tpopHide(); Object.assign(TPOP, { asked: false, ready: false, shown: false, t: 0 }); document.querySelectorAll('#fullAsk,#jypoll,#loginCard').forEach(e => e.remove());
      for (const k of [TPOP.off, TPOP.last, 'sigilheart.tester']) localStorage.removeItem(k); if (o.mail) localStorage.setItem('sigilheart.tester', o.mail); if (o.off) localStorage.setItem(TPOP.off, '1'); if (o.last) localStorage.setItem(TPOP.last, String(Date.now() - o.last));
      window.__q = []; api = async (m, p, b) => { __q.push([m, p, b]); return p === '/testers/ready' ? { ready: !!o.ready } : {}; }; const dk = devKind; devKind = () => ({ os: o.os || 'Android', app: 0 });
      for (let i = 0; i < 7; i++) { tpopTick(); await new Promise(r => setTimeout(r, 5)); } devKind = dk; const c = document.getElementById('testerPop');
      return { up: !!c, go: c && c.querySelector('.tpgo').getAttribute('href'), copy: !!(c && c.querySelector('[data-tp="copy"]')), txt: c && c.textContent, q: __q.length }; }, o);
    const M = 'tp@gmail.com';
    t.ok(!(await run({ ready: true })).up, 'someone who never signed up sees nothing');
    const w = await run({ mail: M }); t.ok(!w.up && w.q === 1, 'signed up but not in the Play Console yet: nothing, and asked only once');
    const a = await run({ mail: M, ready: true }); t.ok(a.up && a.go === 'https://play.google.com/apps/testing/com.sigilheart.game' && a.txt.includes(M), 'ready on Android: the card with the join link and their email');
    const kept = await A.ev(async () => { document.querySelector('#testerPop [data-tp="later"]').click(); Object.assign(TPOP, { shown: false, t: 0 }); for (let i = 0; i < 7; i++) tpopTick(); return !!document.getElementById('testerPop'); });
    t.ok(!kept, 'Later: not again the same day');
    t.ok(!(await run({ mail: M, ready: true, last: 5 * 36e5 })).up && (await run({ mail: M, ready: true, last: 13 * 36e5 })).up, 'it comes back after 12 hours');
    const busy = await A.ev(() => { tpopHide(); const d = document.createElement('div'); d.id = 'fullAsk'; d.className = 'show'; d.textContent = 'x'; d.style.cssText = 'position:fixed;top:0'; document.body.appendChild(d); const c = tpopCalm(); d.remove(); return [c, tpopCalm()]; });
    t.ok(!busy[0] && busy[1], 'it waits while another card is up ' + busy);
    const pc = await run({ mail: M, ready: true, os: 'Windows' }); t.ok(pc.up && pc.copy && /Android phone/.test(pc.txt), 'on a computer: copy the link for the phone');
    const off = await A.ev(() => { document.querySelector('#testerPop [data-tp="have"]').click(); return [!!document.getElementById('testerPop'), localStorage.getItem(TPOP.off)]; });
    t.ok(!off[0] && off[1] === '1' && !(await run({ mail: M, ready: true, off: 1 })).up, 'Already installed ends it');
    const adm = await A.ev(async () => { GN.admin = true; TS.list = [{ id: 'x1', email: 'a@x.co', added: true }, { id: 'x2', email: 'b@x.co' }, { id: 'x3', email: 'c@x.co' }]; openPanel('testers'); window.__q = [];
      const btn = /Play Console \(2\)/.test(panel.textContent); await PANEL_ACTS.tsadded(); const all = JSON.stringify(__q[0]); await PANEL_ACTS.tsadded('x1'); return { btn, all, one: JSON.stringify(__q[1]), left: TS.list.map(t => !!t.added) }; });
    t.ok(adm.btn && adm.all === '["POST","/testers/added",{"ids":["x2","x3"],"on":true}]' && adm.one.includes('"ids":["x1"],"on":false') && adm.left.join() === 'false,true,true', 'the tester list marks the new ones, and one can be undone ' + JSON.stringify(adm));
    // v2.3.769: the app is installed, but they are back in the browser
    const app = o => A.ev(async o => { closePanel(); tpopHide(); for (const k of [TPOP.off, TPAPP.last]) localStorage.removeItem(k); if (o.off) localStorage.setItem(TPOP.off, '1'); if (o.last) localStorage.setItem(TPAPP.last, String(Date.now() - o.last)); Object.assign(TPAPP, { t: 0, shown: false }); TPOP.shown = true;
      document.querySelectorAll('#fullAsk,#jypoll,#loginCard').forEach(e => e.remove()); const dk = devKind; devKind = () => ({ os: o.os || 'Android', app: o.app || 0 }); for (let i = 0; i < 7; i++) tpappTick(); devKind = dk;
      const c = document.querySelector('#testerPop.tpapp'); return { up: !!c, go: c && c.querySelector('.tpgo').getAttribute('href'), txt: c ? c.textContent : '' }; }, o);
    const br = await app({ off: 1 }); t.ok(br.up && /^intent:\/\/.*package=com\.sigilheart\.game;/.test(br.go), 'has the app, plays in the Android browser: a card that opens the app');
    t.ok(!/fast|เร็ว|ลื่น/i.test(br.txt), 'it does not promise more speed');
    const shut = await A.ev(() => { document.querySelector('#testerPop .tpb [data-ta="web"]').click(); for (let i = 0; i < 7; i++) tpappTick(); return !document.getElementById('testerPop'); }); t.ok(shut, 'Keep playing here: closed, not again this visit');
    const no = []; for (const o of [{}, { off: 1, app: 2 }, { off: 1, app: 1 }, { off: 1, os: 'iOS' }, { off: 1, os: 'Windows' }, { off: 1, last: 5 * 36e5 }]) no.push((await app(o)).up);
    t.ok(!no.includes(true), 'not for others: no app, already in the app, home screen, iPhone, computer, or shown 5 hours ago ' + no); t.ok((await app({ off: 1, last: 13 * 36e5 })).up, 'again after 12 hours');
    // v2.3.784: an admin invites a registered tester who plays outside the app
    const inv = o => A.ev(async o => { closePanel(); tpopHide(); document.querySelectorAll('#fullAsk,#jypoll,#loginCard').forEach(e => e.remove()); localStorage.removeItem(TPOP.off); if (o.off) localStorage.setItem(TPOP.off, '1');
      for (const k of [TPOP.last, TPAPP.last]) localStorage.setItem(k, String(Date.now())); Object.assign(TPINV, { want: false, on: false }); const dk = devKind; devKind = () => ({ os: 'Android', app: 0 }); tpopInvited(); const want = TPINV.want; if (tpopCalm()) tpinvShow();
      const c = document.getElementById('testerPop'), first = { cls: c.className, inv: !!c.querySelector('.tpinv') }; let next = ''; if (!o.off) { c.querySelector('[data-tp="have"]').click(); next = document.getElementById('testerPop').className; } devKind = dk; tpopHide(); TPINV.on = false; return { want, ...first, next }; }, o);
    const i1 = await inv({ off: 1 }), i2 = await inv({}); t.ok(i1.want && i1.cls === 'tpapp' && i1.inv, 'invited, app installed: the card that opens it, even inside the 12 hours'); t.ok(i2.want && i2.cls === '' && i2.inv && i2.next === 'tpapp', 'invited, no app yet: the join link; Already installed goes on to open it');
    const row = await A.ev(() => { const sent = [], ms = MOD.sock, ma = MOD.admin; MOD.admin = true; const mk = (ev, d, cb) => { sent.push([ev, d]); cb(null, { ok: true }); }; MOD.sock = { connected: true, timeout: () => ({ emit: mk }) };
      WDEV.peers = { a: { os: 'Android', app: 0, ts: 2 }, b: { os: 'Android', app: 2, ts: 2 }, c: { os: 'Android', app: 0 }, d: { os: 'iOS', app: 0, ts: 1 } }; const b = x => /<button/.test(wdInvite(x)); const o = { a: b('a'), b: wdInvite('b'), c: wdInvite('c'), d: !b('d') && /Play Console/.test(wdInvite('d')) };
      PANEL_ACTS.wdinvite('a'); o.sent = JSON.stringify(sent); o.done = /disabled/.test(wdInvite('a')); MOD.admin = false; o.non = wdInvite('a'); MOD.admin = ma; MOD.sock = ms; WDEV.peers = {}; delete WDI.a; return o; });
    t.ok(row.a && row.b === '' && row.c === '' && row.d && row.non === '', 'the button: only for a registered tester outside the app, only for admins ' + JSON.stringify(row)); t.ok(row.sent === '[["modAppInvite",{"peer":"a"}]]' && row.done, 'one tap sends it once');
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
