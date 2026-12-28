// (v2.3.699) one play summary a day from every player (js/playstats.js), the switch in Settings, Admin -> Players
const { openGame, newRoom, wait } = require('./helpers');
const live = !!process.env.EMBER_SERVER;
module.exports = async t => {
  const g = await openGame(newRoom(), live ? {} : { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    await g.ev(() => { document.getElementById('nameIn').value = 'Secretname'; document.getElementById('newBtn').click(); }); await wait(900);
    await g.ev(() => { window.__sent = []; const f = window.fetch; window.fetch = (u, o) => { if (/playday/.test(String(u))) __sent.push({ u: String(u).split('/embervale/')[1], b: JSON.parse(o.body) }); return f(u, o); }; });
    await wait(12500);
    const a = await g.ev(() => { hurtP = () => {}; openPanel('skills'); closePanel(); openPanel('shop'); closePanel(); sendChat('my secret words'); sendChat('/help');
      P.gold = 1e6; const before = PST.st.t.f.refine | 0; doRefine('inv:nothing'); const none = (PST.st.t.f.refine | 0) - before; duelStart && PST.use('duel');
      const noneSent = __sent.length; PST.st.t.play = 59; return { none, noneSent }; });
    await wait(2300);
    const s = await g.ev(() => __sent.slice()), b = s[0] && s[0].b || {};
    t.ok(a.noneSent === 0 && s.length === 1 && b.play >= 60, 'nothing is sent before one minute of play, then one summary ' + JSON.stringify([a.noneSent, s.length, b.play]));
    t.ok(b.w && b.w.skills === 1 && b.w.shop === 1 && b.f.chat === 1 && a.none === 0, 'windows and things done are counted, a try that did nothing is not ' + JSON.stringify([b.w, b.f]));
    t.ok(b.old === 0 && b.first === b.day && b.fn > 3 && b.ln >= b.fn && b.fps > 0 && b.fps <= 60 && b.lv >= 1 && b.dev.os, 'new here, level, frame rate and device ' + JSON.stringify([b.first, b.fps, b.fn, b.lv, b.dev]));
    t.ok(!/Secretname|secret words/.test(JSON.stringify(s)) && !('name' in b) && !('user' in b), 'no name and no chat text');
    // the next day: yesterday is finished off and today starts from zero
    const d = await g.ev(() => { PST.st.t.d = '2026-01-01'; PST.st.t.play = 400; PST.use('duel'); return { last: __sent[__sent.length - 1].b, now: PST.st.t }; });
    t.ok(d.last.day === '2026-01-01' && d.last.play === 400 && d.now.play === 0 && d.now.f.duel === 1, 'a new day starts a new summary');
    // a hero from before this update on a device the new-player notes do not know
    const old = await g.ev(() => { const keep = JY.st.id, x = JSON.stringify(PST.st); delete JY.st.id; const made = localStorage.getItem('embervale.pstat'); PST.setOff(true); PST.setOff(false); PST.begin(); const o = PST.st.old; JY.st.id = keep; return o; });
    t.ok(old === 1, 'a player from before is marked as one, not as new');
    // Settings: off
    const off = await g.ev(async () => { __sent.length = 0; const id = PST.st.id; openPanel('settings'); const q = () => document.querySelector('[data-act="pstoggle"]'), on = q().getAttribute('aria-checked'); q().click(); await new Promise(r => setTimeout(r, 1500)); PST.use('duel'); PST.send();
      const r = { on, off: q().getAttribute('aria-checked'), sent: __sent.map(x => x.u), id: __sent[0] && __sent[0].b.id === id, st: PST.st, ls: localStorage.getItem('embervale.pstat') }; q().click(); r.back = q().getAttribute('aria-checked'); closePanel(); return r; });
    t.ok(off.on === 'true' && off.off === 'false' && off.sent.join() === 'playday/forget' && off.id && !off.st && !off.ls && off.back === 'true', 'the switch in Settings stops it and asks the server to delete ' + JSON.stringify(off));
    // (v2.3.753) a summary sent from the title screen, with no hero, keeps the day's level and job
    const nb = await g.ev(async () => { await new Promise(r => setTimeout(r, 1300)); const p0 = P, a = PST.body(); P = null; const b = PST.body(); P = p0; return { a: [a.lv, a.cls], b: [b.lv, b.cls] }; });
    t.ok(nb.a[0] > 0 && nb.a[1] && nb.a.join() === nb.b.join(), 'no hero on screen: the level and job of the day stay ' + JSON.stringify(nb));
    // the admin tab
    const html = await g.ev(() => { MOD.admin = true; MOD.tab = 'plays'; PSA.data = { days: 7, n: 4, total: 5, back: [{ n: 1, of: 3, c: 2 }, { n: 7, of: 2, c: 1 }, { n: 30, of: 0, c: 0 }], oldBack: [{ n: 1, of: 1, c: 1 }, { n: 7, of: 0, c: 0 }, { n: 30, of: 0, c: 0 }], daily: [{ d: '2026-12-24', n: 2, fresh: 1, play: 600 }], gone: 1, stop: [{ k: 'Lv 5-9', c: 1, of: 2 }], cls: [{ k: 'novice', c: 2 }], feats: [{ k: 'party', c: 2, per: 9 }, { k: 'duel', c: 0, per: 0 }], wins: [{ k: '<b>x', c: 1 }], speed: { n: 2, fps: 40, lo: 10, q3: 5 }, byDev: [{ k: 'Android 4 GB', n: 2, fps: 22, lo: 30, q3: 60 }], byVer: [{ k: '2.3.699', n: 2, fps: 40, lo: 3, q3: 5 }], playMed: 600 }; openPanel('admin'); return document.getElementById('panel').innerHTML; });
    t.ok(/data-arg="plays"/.test(html) && html.includes('67%') && html.includes('too early to tell') && html.includes('Played in a party') && html.includes('Android 4 GB') && !html.includes('<b>x') && (html.match(/btn small on" role="tab"/g) || []).length === 1, 'Admin -> Players shows the report');
    if (live) { // the real server keeps it, writes over it, and forgets it
      const r = await g.ev(async () => { const u = new URLSearchParams(location.search).get('server') || ''; const post = (p, b) => fetch(u + '/api/embervale/' + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.status); const id = 'zz' + Math.random().toString(36).slice(2).padEnd(14, 'a').slice(0, 14), day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10), b = { id, day, first: day, play: 90, f: {}, w: {}, dev: {} };
        return { ok: [await post('playday', b), await post('playday', { ...b, play: 120 })], bad: await post('playday', { id: 'x' }), forget: await post('playday/forget', { id }), u }; });
      t.ok(r.ok.join() === '200,200' && r.bad === 400 && r.forget === 200, 'the server keeps, writes over and forgets ' + JSON.stringify(r)); }
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
