// v2.3.190: optional Sign in with Google on the title screen (a stand-in server and a stand-in Google button)
const pptr = require('puppeteer-core');
const { BROWSER } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html'));
const FAKE_GSI = `window.google={accounts:{id:{initialize(o){window.__gcb=o.callback;window.__gcid=o.client_id;},
  renderButton(el,o){const b=document.createElement('button');b.className='fakeG';b.textContent='G '+o.text;b.onclick=()=>__gcb({credential:window.__nextCred});el.appendChild(b);},
  disableAutoSelect(){}}}};`;
const UA_MSG = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/460.0.0.0;]';
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  const open = async ({ clientId = 'test-client.apps.googleusercontent.com', ua, stored } = {}) => {
    const page = await browser.newPage(); const errs = [], calls = [];
    if (stored) await page.evaluateOnNewDocument(() => localStorage.setItem('embervale.account', JSON.stringify({ token: 'tok-bob', username: 'bob' })));
    page.on('pageerror', e => errs.push(e.message));
    if (ua) await page.setUserAgent(ua);
    await page.setRequestInterception(true);
    const srv = { google: false };
    page.on('request', req => {
      const u = req.url();
      if (u.startsWith('https://accounts.google.com/gsi/client')) { calls.push('gsi'); return req.respond({ status: 200, contentType: 'text/javascript', body: FAKE_GSI }); }
      if (!u.startsWith('http://127.0.0.1:9/')) return req.continue();
      const H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE' };
      if (req.method() === 'OPTIONS') return req.respond({ status: 204, headers: H });
      const path = u.replace(/^http:\/\/127\.0\.0\.1:9\/api\/embervale/, '').replace(/\?.*$/, ''), body = JSON.parse(req.postData() || '{}');
      calls.push(req.method() + ' ' + path);
      const json = (status, j) => req.respond({ status, headers: H, contentType: 'application/json', body: JSON.stringify(j) });
      if (path === '/google-config') return json(200, { clientId });
      if (path === '/google') {
        if (body.credential === 'cred-old-xxxxxxxxxxxxxxxx') return json(200, { token: 'tok-anna', username: 'anna' });
        if (body.username === undefined) return json(200, { needName: true });
        if (body.username === 'taken') return json(409, { error: 'That username is taken' });
        return json(201, { token: 'tok-' + body.username, username: body.username }); }
      if (path === '/google/delete') return body.confirm === 'DELETE' && body.credential ? json(200, { ok: true, username: 'lyra' }) : json(400, { error: 'Type DELETE to confirm' });
      if (path === '/google/link') { srv.google = true; return json(200, { ok: true, google: true }); }
      if (path === '/characters') return json(200, { username: 'x', google: srv.google || !/tok-bob/.test(req.headers().authorization || ''), slots: [null, null, null, null, null, null], storage: null, storageRev: 0 });
      return json(404, { error: 'no' });
    });
    await page.goto(GAME + '?server=http://127.0.0.1:9'); await new Promise(r => setTimeout(r, 1800));
    if (stored) return { page, errs, calls };
    await page.evaluate(() => { try { setAccount(null); gnewSet(false); if (typeof TC !== 'undefined') { TC.formOpen = true; refreshTitle(); } } catch (e) {} });
    await new Promise(r => setTimeout(r, 200));
    return { page, errs, calls };
  };
  const vis = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); return !!e && !e.closest('[hidden]') && e.getClientRects().length > 0; }, sel);
  try {
    // a normal browser with Google turned on
    const a = await open();
    t.ok(await vis(a.page, '#gsBtnIn .fakeG') && await vis(a.page, '#acIn'), 'the Google button shows under the login form');
    t.ok(await a.page.evaluate(() => window.__gcid) === 'test-client.apps.googleusercontent.com', 'it uses the client ID the server gave');
    // (v2.3.362) the Log in form no longer folds away: it lives in the sign-in window (js/gate.js), Google button with it
    t.ok(await a.page.evaluate(() => { const g = document.getElementById('acGoogle'); return !g.hidden && !!g.closest('#gate') && !document.getElementById('gate').hidden; }),
      'the Google button sits in the sign-in window, under the form');
    // a new Google player chooses a username
    await a.page.evaluate(() => { window.__nextCred = 'cred-new-xxxxxxxxxxxxxxxx'; document.querySelector('#gsBtnIn .fakeG').click(); });
    await new Promise(r => setTimeout(r, 400));
    t.ok(await vis(a.page, '#gsName') && !(await vis(a.page, '#acIn')) && !(await a.page.evaluate(() => ACC.token)), 'a new Google player is asked to choose a username');
    await a.page.evaluate(() => { document.getElementById('gsUser').value = 'taken'; document.getElementById('gsMake').click(); });
    await new Promise(r => setTimeout(r, 400));
    t.ok(/taken/.test(await a.page.evaluate(() => document.getElementById('acMsg').textContent)) && await vis(a.page, '#gsName'), 'a taken username says so and keeps the form');
    await a.page.evaluate(() => { document.getElementById('gsUser').value = 'Lyra'; document.getElementById('gsMake').click(); });
    await new Promise(r => setTimeout(r, 600));
    const made = await a.page.evaluate(() => ({ u: ACC.username, tok: ACC.token, g: ACC.google, stored: localStorage.getItem('embervale.account') }));
    t.ok(made.u === 'lyra' && made.tok === 'tok-lyra' && /tok-lyra/.test(made.stored || ''), 'then the account is made and logged in ' + JSON.stringify(made));
    t.ok(!(await vis(a.page, '#acGoogle')) && !(await vis(a.page, '#acGLink')) && !(await vis(a.page, '#gsName')), 'logged in with Google: no Google buttons left on the title');
    // Settings > Delete account confirms with Google for a Google account
    const del = await a.page.evaluate(async () => {
      window.__done = 0; daDone = () => { window.__done = 1; };
      document.getElementById('nameIn').value = 'Lyra'; document.getElementById('newBtn').click(); await new Promise(r => setTimeout(r, 700));
      openPanel('settings'); panel.querySelector('[data-act="daopen"]').click(); await new Promise(r => setTimeout(r, 100));
      const btn = !!panel.querySelector('#gsBtnDel .fakeG');
      panel.querySelector('#daWord').value = 'DELETE'; window.__nextCred = 'cred-new-xxxxxxxxxxxxxxxx'; panel.querySelector('#gsBtnDel .fakeG').click();
      await new Promise(r => setTimeout(r, 400)); return { btn, done: window.__done }; });
    t.ok(del.btn && del.done && a.calls.includes('POST /google/delete'), 'Delete account in Settings can be confirmed with Google ' + JSON.stringify(del));
    await a.page.close();
    const a2 = await open(); a.page = a2.page; a.calls = a2.calls; a.errs.push(...a2.errs);
    // log out, then a known Google account logs straight in
    await a.page.evaluate(() => document.getElementById('acLogout').click());
    await new Promise(r => setTimeout(r, 200));
    await a.page.evaluate(() => { window.__nextCred = 'cred-old-xxxxxxxxxxxxxxxx'; document.querySelector('#gsBtnIn .fakeG').click(); });
    await new Promise(r => setTimeout(r, 600));
    t.ok(await a.page.evaluate(() => ACC.username === 'anna' && ACC.token === 'tok-anna'), 'a known Google account logs straight in');
    // a password account that is not linked yet is offered Connect Google
    await a.page.evaluate(async () => { setAccount(null); setAccount({ token: 'tok-bob', username: 'bob' }); await loadCloud(); });
    await new Promise(r => setTimeout(r, 300));
    t.ok(await vis(a.page, '#acGLink .fakeG'), 'a password account that is not linked sees Connect Google');
    await a.page.evaluate(async () => { window.__nextCred = 'cred-bob-xxxxxxxxxxxxxxxx'; document.querySelector('#acGLink .fakeG').click(); });
    await new Promise(r => setTimeout(r, 500));
    t.ok(a.calls.includes('POST /google/link') && await a.page.evaluate(() => ACC.google === true) && !(await vis(a.page, '#acGLink')), 'connecting links it and hides the offer');
    t.ok(!a.errs.length, 'no script errors' + a.errs.map(e => ': ' + e).join(''));
    await a.page.close();
    // already logged in when the page opens (a password account not linked yet): Connect Google shows by itself
    const s1 = await open({ stored: true }); await new Promise(r => setTimeout(r, 800));
    t.ok(await vis(s1.page, '#acGLink .fakeG'), 'opening the game already logged in shows Connect Google');
    await s1.page.close();
    // Google turned off on the server: nothing shows, Google's script is not even loaded
    const b = await open({ clientId: null });
    t.ok(!(await vis(b.page, '#acGoogle')) && !b.calls.includes('gsi') && await vis(b.page, '#acIn'), 'with Google off on the server, only the usual login shows');
    await b.page.close();
    // inside Facebook's in-app browser Google refuses sign-in: a note instead of the button
    const c = await open({ ua: UA_MSG });
    t.ok(/Google/.test(await c.page.evaluate(() => (document.getElementById('inappCard') || {}).textContent || '')) && !(await vis(c.page, '#gsBtnIn .fakeG')) && !c.calls.includes('gsi'), 'inside an in-app browser: a note to open the real browser instead');
    await c.page.close();
  } finally { await browser.close(); }
};
