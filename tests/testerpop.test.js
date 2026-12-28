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
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
