// (v2.3.749, owner request) Scout Nova in Hearthvale: only about signing up for the Android test, every step explained.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const A = await player('Tess', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await A.page.setViewport({ width: 900, height: 760, deviceScaleFactor: 1 }); await wait(500);
    const r = await A.ev(() => { localStorage.removeItem('sigilheart.tester'); window.__sent = []; api = async (m, p, b) => { __sent.push([m, p, b]); return { ok: true }; };
      const n = Z.npcs.find(n => n.role === 'testers'), T = TILE, open = !!n && [[0, 0], [.4, 0], [-.4, 0], [0, .4]].every(d => !Z.t || Z.t[Math.floor(n.y / T + d[1]) * Z.w + Math.floor(n.x / T + d[0])] !== 5);
      const near = n && Math.min(...Z.npcs.filter(o => o !== n).map(o => Math.hypot(o.x - n.x, o.y - n.y) / T));
      openPanel('testers'); const p = document.getElementById('panel');
      return { n: !!n, open, near, dist: n && Math.hypot(n.x - Z.spawn.x, n.y - Z.spawn.y) / T, steps: p.querySelectorAll('.tnStep').length, form: !!p.querySelector('#tsEmail'), link: !!p.querySelector('.tnGo') }; });
    t.ok(r.n && r.open && r.near > 1.5 && r.dist < 6, 'she stands close to where heroes arrive, on free ground, not on top of anyone ' + JSON.stringify(r));
    t.ok(r.steps === 5 && r.form && !r.link, 'her window has the sign-up box and five steps, and no join button yet');
    await wait(900);
    const s = await A.ev(async () => { const e = document.getElementById('tsEmail'); e.value = 'Tess@gmail.com'; e.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('[data-act="tssign"]').click();
      await new Promise(r => setTimeout(r, 200)); return [__sent.filter(x => x[1] === '/testers').map(x => x[2].email), panelKind, document.querySelector('.tsbox').textContent]; });
    t.ok(s[0][0] === 'Tess@gmail.com' && s[1] === 'testers' && /on the tester list/.test(s[2]), 'signing up works right there ' + JSON.stringify(s));
    const l = await A.ev(() => { TN_LINK_ON = true; refreshPanel(); const a = document.querySelector('.tnGo'), h = a && a.href; TN_LINK_ON = false; closePanel(); return h; });
    t.ok(l === 'https://play.google.com/apps/testing/com.sigilheart.game', 'the join button can be switched on');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
