// v2.2.0 Google Play: delete the account from Settings (and the privacy page's form), via the server's POST /account/delete.
// Needs the local game server: run with EMBER_SERVER=http://localhost:5055 GAME_URL=http://localhost:8080/index.html
// (the harness in docs/OPERATIONS.md). Without it, only the offline parts are checked.
const { openGame, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const live = !!process.env.EMBER_SERVER;
  const g = await openGame(newRoom());
  try {
    await wait(800);
    // as a guest: Settings has the privacy link but no Delete account
    const guest = await g.ev(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Delo'; document.getElementById('newBtn').click();
      return new Promise(r => setTimeout(() => { openPanel('settings'); const h = panel.innerHTML; closePanel();
        r({ privacy: /href="privacy\.html"/.test(h), del: /data-act="daopen"/.test(h) }); }, 700)); });
    t.ok(guest.privacy && !guest.del, 'Settings links the privacy page; a guest has no Delete account ' + JSON.stringify(guest));
    if (!live) { t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join('')); return; }

    // signed in: make an account with a saved hero, then delete it from Settings
    const user = 'del' + Math.random().toString(36).slice(2, 8);
    const r = await g.ev(async u => {
      const sess = await api('POST', '/register', { username: u, password: 'secret1' }); setAccount(sess);
      await api('PUT', '/character?slot=0', { character: snapshot() });
      openPanel('settings'); const btn = panel.querySelector('[data-act="daopen"]'); if (!btn) return { btn: false };
      btn.click(); panel.querySelector('#daPass').value = 'secret1'; panel.querySelector('#daWord').value = 'nope'; panel.querySelector('[data-act="dago"]').click();
      const needWord = /Type DELETE/.test(panel.textContent) && !!ACC.token;
      panel.querySelector('#daPass').value = 'wrong12'; panel.querySelector('#daWord').value = 'delete'; panel.querySelector('[data-act="dago"]').click();
      await new Promise(r => setTimeout(r, 1500)); const wrong = /Wrong username or password/.test(panel.textContent) && !!ACC.token;
      // the right password: stop the reload so the page can be checked
      window.__reloaded = 0; daDone = function () { window.__reloaded = 1; try { save = function () {}; cloudSave = function () {}; localStorage.removeItem('embervale.account'); } catch (e) {} };
      panel.querySelector('#daPass').value = 'secret1'; panel.querySelector('#daWord').value = 'DELETE'; panel.querySelector('[data-act="dago"]').click();
      await new Promise(r => setTimeout(r, 1500));
      let loginFails = false; try { await api('POST', '/login', { username: u, password: 'secret1' }); } catch (e) { loginFails = e.status === 401; }
      return { btn: true, needWord, wrong, reloaded: window.__reloaded, gone: !localStorage.getItem('embervale.account'), loginFails };
    }, user);
    t.ok(r.btn && r.needWord && r.wrong, 'Delete account asks for DELETE and the right password ' + JSON.stringify(r));
    t.ok(r.reloaded && r.gone && r.loginFails, 'with both, the account is deleted on the server and the game forgets the login');

    // the privacy page's form deletes an account from the web
    const p = await g.ev(async u => { await api('POST', '/register', { username: u, password: 'secret2' }); return true; }, user + 'w');
    await g.page.goto(process.env.GAME_URL.replace(/index\.html.*$/, '') + 'privacy.html?server=' + encodeURIComponent(process.env.EMBER_SERVER));
    const web = await g.ev(async u => { const q = id => document.getElementById(id); q('dUser').value = u; q('dPass').value = 'secret2'; q('dWord').value = 'DELETE';
      q('delForm').requestSubmit(); await new Promise(r => setTimeout(r, 1500)); return q('delMsg').className; }, user + 'w');
    t.ok(p && web === 'ok', 'the privacy page deletes an account too ' + web);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
