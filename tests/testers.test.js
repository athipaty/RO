// v2.3.121 "Testers wanted" on the gate news board: a pinned post with a private sign-up box (email of the Google
// account), shown until launch day; admins see the list with Copy all and Remove. The server is faked here.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const A = await player('Tess', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await A.page.setViewport({ width: 900, height: 760, deviceScaleFactor: 1 });
    const pre = await A.ev(() => { LE.now = () => Date.UTC(2026, 11, 10); localStorage.removeItem('sigilheart.tester');
      window.__sent = []; window.__db = [];
      api = async (m, p, b) => { __sent.push([m, p, b]); if (m === 'POST' && p === '/testers') { __db.push({ id: 'x' + __db.length, email: b.email.toLowerCase(), name: b.name }); return { ok: true }; }
        if (m === 'GET' && p === '/testers') return { testers: __db }; if (m === 'DELETE' && p === '/testers') { const n = __db.length; __db = []; return { ok: true, removed: n }; } if (m === 'DELETE') { __db = __db.filter(x => '/testers/' + x.id !== p); return { ok: true }; }
        if (p === '/news') return { news: [], admin: false }; return {}; };
      GN.at = Date.now(); GN.news = []; const l = gnList(); openPanel('news');
      return { ids: l.slice(0, 2).map(n => n.id), box: !!document.querySelector('#panel .tsbox #tsEmail'), name: document.getElementById('tsName') && document.getElementById('tsName').value }; });
    t.ok(pre.ids[0] === 'launch' && pre.ids[1] === 'testers', 'the testers post is pinned right after the launch post ' + JSON.stringify(pre.ids));
    t.ok(pre.box && pre.name === 'Tess', 'the post has a sign-up box, with the hero name filled in');
    await A.page.screenshot({ path: require('path').join(require('os').tmpdir(), 'testers.png') });

    const bad = await A.ev(async () => { const e = document.getElementById('tsEmail'); e.value = 'nope'; e.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('[data-act="tssign"]').click(); await new Promise(r => setTimeout(r, 100)); return { sent: __sent.filter(s => s[1] === '/testers').length, err: document.querySelector('.tsbox').textContent }; });
    t.ok(bad.sent === 0 && /email/i.test(bad.err), 'a wrong email is caught before sending');

    await wait(1200); const ok = await A.ev(async () => { const e = document.getElementById('tsEmail'); e.value = 'Tess.Player@gmail.com'; e.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('[data-act="tssign"]').click(); await new Promise(r => setTimeout(r, 200));
      return { db: __db.map(x => x.email), saved: localStorage.getItem('sigilheart.tester'), txt: document.querySelector('.tsbox').textContent, form: !!document.getElementById('tsEmail') }; });
    t.ok(ok.db[0] === 'tess.player@gmail.com' && ok.saved === 'tess.player@gmail.com', 'signing up sends the email to the server, privately ');
    t.ok(/on the tester list/.test(ok.txt) && !ok.form, 'afterwards the post says you are on the list');
    t.ok(!/tsadmin/.test(await A.ev(() => document.querySelector('.tsbox').innerHTML)), 'players do not see the admin list');

    await wait(1200); const adm = await A.ev(async () => { GN.admin = true; refreshPanel(); document.querySelector('[data-act="tslist"]').click(); await new Promise(r => setTimeout(r, 150));
      const rows = document.querySelectorAll('.tsrow').length; await new Promise(r => setTimeout(r, 1200)); document.querySelector('[data-act="tsdel"]').click(); await new Promise(r => setTimeout(r, 150));
      const after = document.querySelectorAll('.tsrow').length; __db.push({ id: 'y1', email: 'a@gmail.com' }, { id: 'y2', email: 'b@gmail.com' });
      await new Promise(r => setTimeout(r, 1200)); document.querySelector('[data-act="tslist"]').click(); await new Promise(r => setTimeout(r, 150)); const two = document.querySelectorAll('.tsrow').length;
      let clip = '';  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async v => { clip = v; } } }); await new Promise(r => setTimeout(r, 1200)); document.querySelectorAll('[data-act="tscopy1"]')[1].click(); await new Promise(r => setTimeout(r, 150)); const one = [clip, [...document.querySelectorAll('[data-act="tscopy1"]')].map(b => /Copied/.test(b.textContent))];
      await new Promise(r => setTimeout(r, 1200)); document.querySelector('[data-act="tsdelall"]').click(); await new Promise(r => setTimeout(r, 100)); const armed = /Sure/.test(document.querySelector('[data-act="tsdelall"]').textContent), still = __db.length;
      await new Promise(r => setTimeout(r, 1200)); document.querySelector('[data-act="tsdelall"]').click(); await new Promise(r => setTimeout(r, 150));
      document.querySelector('[data-act="tsinvite"]').click(); await new Promise(r => setTimeout(r, 150)); const inv = [clip, /Copied/.test(document.querySelector('[data-act="tsinvite"]').textContent)];
      return { inv, one, rows, after, two, armed, still, end: document.querySelectorAll('.tsrow').length, sent: __sent.some(s => s[0] === 'DELETE' && s[1] === '/testers') }; });
    t.ok(adm.rows === 1 && adm.after === 0, 'admins see the tester list and can remove someone ' + JSON.stringify(adm));
    t.ok(adm.inv[1] && adm.inv[0].includes('https://play.google.com/apps/testing/com.sigilheart.game') && /Become a tester/.test(adm.inv[0]), 'admins can copy the invitation with the join link');
    t.ok(adm.one[0] === 'b@gmail.com' && !adm.one[1][0] && adm.one[1][1], 'each email has its own Copy button, which says so when done ' + JSON.stringify(adm.one));
    t.ok(adm.two === 2 && adm.armed && adm.still === 2 && adm.end === 0 && adm.sent, 'Delete all asks "Sure?" first, then clears the whole list');

    const gone = await A.ev(() => { LE.now = () => Date.UTC(2027, 0, 20); const has = () => gnList().some(n => n.id === 'testers'), before = has(); LP_OUT = true; const after = has(); LP_OUT = false; return before && !after; });
    t.ok(gone, 'the post stays until the app is out (LP_OUT), whatever the date');
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
