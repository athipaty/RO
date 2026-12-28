// (v2.3.567) a new player's first days are noted (js/journey.js) and an admin reads them in Admin -> New players (js/journeyadmin.js)
const { openGame, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    const a = await g.ev(() => ({ on: JY.on, id: JY.st.id }));
    t.ok(a.on && /^[a-z0-9]{16}$/.test(a.id), 'a fresh device counts as a new player with a random id ' + JSON.stringify(a));
    const sent = [];
    await g.page.exposeFunction('__jySent', b => sent.push(b));
    // (v2.3.760) before playing: buttons, boxes and log-in results, never what is typed
    await g.ev(() => { const f = window.fetch; window.fetch = (u, o) => { if (String(u).includes('/journey')) { window.__jySent(JSON.parse(o.body)); return Promise.resolve({ json: () => ({ ok: true }) }); } return f(u, o); };
      const c = id => document.getElementById(id).click(); c('gnHave'); document.getElementById('acUser').dispatchEvent(new FocusEvent('focusin', { bubbles: true })); document.getElementById('acUser').value = 'Zq'; document.getElementById('acPass').value = 'topsecret'; c('acReg');
      acMsg('That username is taken'); acMsg('The server did not answer. Try again in a moment.'); acMsg('Welcome back!', true); document.getElementById('nameIn').value = 'Jyt'; c('newBtn'); });
    await wait(900); await g.ev(() => { document.getElementById('newBtn').click(); JY.flush('hide'); }); await wait(200);
    const pre = sent.flatMap(b => b.ev).map(e => e.k + ':' + (typeof e.d === 'string' ? e.d : ''));
    t.ok(['tap:have-account', 'form:username', 'tap:register', 'authno:name-rule', 'authno:name-taken', 'authno:no-connection', 'tap:new-hero'].every(k => pre.includes(k)), 'the steps before playing are noted: ' + pre.join(' '));
    t.ok(!/topsecret|Zq|Jyt/.test(JSON.stringify(sent)) && pre.filter(k => k === 'tap:new-hero').length === 1, 'nothing typed is sent, and it stops once playing');
    const adm = await g.ev(() => { const t0 = Date.now() - 9e5, s = (k, dt, d) => ({ k, d, t: new Date(t0 + dt) }); MOD.admin = true;
      JYA.one = { jid: 'abcdefghijklmnop', dev: {}, q: { title: 1, why: 'close' }, flags: ['start'], play: 9, first: t0, last: t0, steps: [s('close', 2e5), s('title', 1000, 3200), s('authno', 5000, 'name-taken'), s('start', 140000, '{"new":1}')] };
      const one = jyaHtml(); JYA.one = null; const row = (jid, flags, play) => ({ jid, flags, play, first: t0, last: t0, dev: {}, q: { title: 1 }, visits: 1, lv: 1 }); const list = { days: 1, n: 3, gone: 3, funnel: [], stopAt: [{ k: 'Saw the title screen', c: 2 }, { k: 'Reached Lv 5', c: 1 }], signs: { titleQuit: 3 }, recent: [row('a', ['title'], 0), row('b', ['title', 'start'], 99)] };
      JYA.data = list; const h = jyaHtml(); JYA.data = null; MOD.admin = false; return { one, h }; });
    t.ok(/Title screen to playing: <b>2 min/.test(adm.one) && adm.one.includes('that username is taken') && adm.one.indexOf('Title screen shown') < adm.one.indexOf('>Closed the game</b> <em>') && adm.one.includes('had played before'), 'one timeline: in order, with the wait before playing');
    t.ok(/never started playing/.test(adm.h) && /played, then closed on the title screen/.test(adm.h) && /Never started playing<\/span><b>2</.test(adm.h) && /closed on the title screen<\/span><b>1</.test(adm.h), 'the report tells the two apart');
    await g.ev(() => { const f = window.fetch; window.fetch = (u, o) => { if (String(u).includes('/journey')) { window.__jySent(JSON.parse(o.body)); return Promise.resolve({ json: () => ({ ok: true }) }); } return f(u, o); };
      const m = mobs.find(x => !x.dead); m.myDmg = 3; killMob(m); gainExp(2000, 0); openPanel('skills'); closePanel(); die(mobs[0]); JY.pollShow(true); });
    await wait(200);
    const poll = await g.ev(() => !!document.querySelector('#jypoll [data-m="good"]'));
    await g.ev(() => { document.querySelector('#jypoll [data-m="good"]').click(); dispatchEvent(new Event('pagehide')); });
    await wait(500);
    const all = sent.flatMap(b => b.ev.map(e => e.k)), last = sent[sent.length - 1] || {};
    t.ok(['start', 'kill1', 'lv', 'panel', 'pclose', 'death', 'poll', 'close'].every(k => all.includes(k)), 'the steps are noted: ' + all.join(','));
    t.ok(poll && last.q && last.q.why === 'close' && last.kills === 1 && last.deaths === 1 && sent.some(b => b.dev) && sent.every(b => !('name' in b) && !JSON.stringify(b).includes('Jyt')), 'closing sends where the player was, no name ' + JSON.stringify(last.q));
    const html = await g.ev(() => { MOD.admin = true; MOD.tab = 'journey'; JYA.data = { days: 7, n: 2, gone: 1, funnel: [{ k: 'all', label: 'Opened the game', c: 2 }], stopAt: [{ k: 'Saw the title screen', c: 1 }], zones: [], panels: [], lastKeys: [], why: [], quests: [], signs: {}, mood: [], reasons: [], dev: [], os: [], app: [], loadMed: 3000, loadSlow: 0, playMed: 60, recent: [{ jid: 'abcdefghijklmnop', first: new Date(), lv: 2, play: 60, visits: 1, q: {} }] };
      openPanel('admin'); return document.getElementById('panel').innerHTML; });
    t.ok(html.includes('New players') && html.includes('How far new players got') && html.includes('data-act="jyaone"'), 'Admin -> New players shows the report');
    const tt = await g.ev(() => { MOD.admin = false; closePanel(); chatCommand(atob('dGluZ3Rvbmc='), ''); return { kind: panelKind, html: document.getElementById('panel').innerHTML, ev: jyaEv() }; });
    t.ok(tt.kind === 'jyreport' && tt.html.includes('New players') && tt.ev === 'pubJourney' && !tt.html.includes('modban'), 'the secret chat command opens the report for anyone, read-only');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
