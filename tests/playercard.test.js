// The player card (v2.3.696): tapping another player, the Online now tab, the buttons, and when it must stay shut
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Anna', newRoom(), { server: 'http://127.0.0.1:9' });
  const setup = () => g.ev(() => { P.tut = 'done'; P.lv = 60; P.kills = 99; localStorage.setItem('fullask', '1'); hurtP = () => {}; enterZone('meadow'); mobs.length = 0; Z.npcs.length = 0; P.friends = []; window.SENT = [];
    SOCK = { id: 'me', connected: true, emit() {}, on() {} }; NET.room = { server: true, send() {}, close() {} }; netTick = () => {}; soc = (k, m) => { SENT.push([k, m && m.peer]); return true; }; ACC.token = 't'; dlSend = (id, k) => SENT.push([k, id]); reportOpen = (p, n) => SENT.push(['report', p]);
    const mk = (peer, n, x) => { const o = { n, id: 'i' + peer, z: 'meadow', cls: 'warden', lv: 42, hp: 100, x: P.x + (x.dx || 0), y: P.y + (x.dy || 0), wid: null, ...x }; o.rx = o.x; o.ry = o.y; o.peer = peer; NET.others.set(peer, o); };
    NET.others.clear(); mk('b', 'Bea', { dx: 90 }); mk('c', 'Cid', { z: 'town', lv: 12, cls: 'arcanist' }); mk('h', 'Helper', { dx: -120, bot: 1 }); S = computeStats(); });
  const at = p => g.ev(p => { const o = NET.others.get(p), q = proj(o.rx, o.ry), r = cvRect(), k = r.width ? VW / r.width : 1; return { x: (q.x - camX) / k + r.left, y: (q.y - 22 - camY) / k + r.top }; }, p);
  const card = () => g.ev(() => { const e = document.getElementById('plCard'); return !e || e.hidden ? null : { txt: e.innerText, b: [...e.querySelectorAll('[data-pl]')].map(x => x.dataset.pl), in: (r => r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight)(e.getBoundingClientRect()), small: [...e.querySelectorAll('.plb')].some(x => x.getBoundingClientRect().height < 40 || x.scrollWidth > x.clientWidth + 1) }; });
  const hit = async k => { await g.ev(k => document.querySelector(`#plCard [data-pl="${k}"]`).click(), k); await wait(80); };
  const SH = process.env.SHOTS, shot = async n => { if (SH) await g.page.screenshot({ path: `${SH}/pc_${n}.png` }); };
  try {
    await wait(500); await setup(); await wait(700);
    let p = await at('b'); await g.page.mouse.click(p.x, p.y); await wait(250); let c = await card(); await shot('desk');
    t.ok(c && /Bea/.test(c.txt) && /42/.test(c.txt) && ['trade', 'party', 'whisper', 'duel', 'friend', 'more'].every(k => c.b.includes(k)) && !(await g.ev(() => P.path.length)), 'computer: a click on a player opens the card and does not walk ' + JSON.stringify(c));
    await g.page.keyboard.press('Escape'); await wait(100); t.ok(!(await card()), 'Escape closes it');
    p = await at('h'); await g.page.mouse.click(p.x, p.y); await wait(200); t.ok(!(await card()), 'a helper bot has no card');
    await g.ev(() => { P.path = []; plOpen('b'); }); await hit('trade'); await g.ev(() => plOpen('b')); await hit('party'); await g.ev(() => plOpen('b')); await hit('more'); c = await card();
    t.ok(c && c.b.includes('mute') && c.b.includes('report') && c.b.includes('bond') && !c.b.includes('guild'), 'More opens Bond, Mute, Report; no Guild button without a guild ' + (c && c.b));
    await hit('report'); await g.ev(() => plOpen('b')); await hit('duel'); await g.ev(() => { plOpen('b'); PLC.more = true; plDraw(); }); await hit('bond'); const sent = await g.ev(() => SENT.map(x => x.join(':')).join(' '));
    t.ok(/tradeRequest:b/.test(sent) && /partyInvite:b/.test(sent) && /report:b/.test(sent) && /ask:ib/.test(sent) && /bondask:ib/.test(sent), 'the buttons ask the right player: ' + sent);
    await g.ev(() => plOpen('b')); await hit('friend'); c = await card(); t.ok(c && !c.b.includes('friend') && await g.ev(() => P.friends.includes('Bea')), 'Add friend adds them and the button goes');
    await hit('whisper'); t.ok(await g.ev(() => document.getElementById('chatIn').value === '/w Bea '), 'Whisper opens the chat to them'); await g.ev(() => { document.getElementById('chatIn').value = ''; closeChat(true); });
    c = await g.ev(() => { plOpen('c'); return [...document.querySelectorAll('#plCard [data-pl]')].map(x => x.dataset.pl); }); t.ok(!c.includes('trade') && !c.includes('duel') && c.includes('whisper') && c.includes('party'), 'somebody in another region: no Trade or Duel ' + c);
    // far away in the same region: walk over, then ask
    const far = await g.ev(async () => { plClose(); SENT.length = 0; const o = NET.others.get('b'); P.path = []; let ok = 0; for (const [x, y] of [[700, 0], [-700, 0], [0, 700], [0, -700], [500, 500], [-500, -500], [500, -500], [-500, 500]]) { if (pathTo(P.x + x, P.y + y, true)) { P.path = []; o.x = o.rx = P.x + x; o.y = o.ry = P.y + y; ok = 1; break; } } if (!ok) return 'no path'; plTrade('b'); const first = SENT.length, walking = P.path.length > 0; for (let i = 0; i < 60 && !SENT.length; i++) await new Promise(r => setTimeout(r, 200)); return [first, walking, SENT[0] && SENT[0][0], Math.round(plDist(o)) <= 400].join(); });
    t.ok(far === '0,true,tradeRequest,true', 'Trade from far away walks over first, then asks ' + far);
    // in a fight it stays shut
    await setup(); await wait(500); p = await at('b'); await g.ev(() => { P.hurtT = now; }); await g.page.mouse.click(p.x, p.y); await wait(200); t.ok(!(await card()), 'just hit by a monster: the tap does not open it');
    // the list
    await g.ev(() => { P.path = []; P.hurtT = -99; openPanel('friends'); }); await wait(400); const l = await g.ev(() => ({ tabs: [...document.querySelectorAll('#panel .pltabs button')].map(b => b.textContent + (b.classList.contains('on') ? '*' : '')), rows: [...document.querySelectorAll('#panel .plo')].map(b => b.tagName + ':' + b.querySelector('b').textContent) })); await shot('list');
    t.ok(l.tabs.length === 2 && /\*/.test(l.tabs[1]) && l.rows.join() === 'BUTTON:Bea,BUTTON:Cid,DIV:Helper', 'no friends yet: the window opens on Online now ' + JSON.stringify(l));
    // (v2.3.757) what they play on: admins only
    const dv = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), tags = () => [...document.querySelectorAll('#panel .wdev')].map(x => x.textContent); let asked = 0; MOD.sock = { timeout: () => ({ emit: (e, m, f) => { asked++; f(null, { peers: { b: { os: 'Android', app: 2 }, c: { os: 'Windows', app: 0 } } }); } }), emit() {}, on() {} };
      WDEV.at = -1e9; MOD.admin = false; refreshPanel(); await w(50); const no = tags().length + asked; MOD.admin = true; refreshPanel(); await w(100); const yes = tags(); MOD.admin = false; refreshPanel(); return { no, yes, after: tags().length }; });
    t.ok(dv.no === 0 && dv.after === 0 && dv.yes.length === 3 && /Android · 🧪 test app/.test(dv.yes.join()) && /Computer · Windows · browser/.test(dv.yes.join()) && /Bot/.test(dv.yes.join()), 'an admin sees what each player plays on, others see and ask nothing ' + JSON.stringify(dv));
    await g.ev(() => document.querySelector('#panel button.plo').click()); await wait(150); t.ok(/Bea/.test((await card() || {}).txt), 'a row opens the card'); await g.ev(() => { plClose(); document.querySelector('#panel .pltabs button').click(); }); await wait(150);
    t.ok(await g.ev(() => !!document.getElementById('frName')), 'My friends is still there'); await g.ev(() => { closePanel(); localStorage.setItem('fullask', '1'); save(); });
    t.ok(await g.ev(() => { let f = document.getElementById('fullAsk'), mine = !f; if (mine) { f = document.createElement('div'); f.id = 'fullAsk'; document.body.appendChild(f); } const was = f.hidden; f.hidden = false; const d = () => getComputedStyle(f).display; const a = d(); openPanel('friends'); const b = d(); closePanel(); plOpen('b'); const c = d(); plClose(); const e = d(); f.hidden = was; if (mine) f.remove(); return a !== 'none' && b === 'none' && c === 'none' && e !== 'none'; }), 'the full screen question steps aside for a window or the card');
    // phones
    for (const [w, h] of [[390, 844], [844, 390], [667, 375], [360, 640]]) {
      await g.page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await wait(1800);
      for (let i = 0, ok = 0; i < 60 && ok < 4; i++) { ok = await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|Continue/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).catch(() => false) ? ok + 1 : 0; await wait(250); }
      await setup(); await g.ev(() => { closePanel(); const o = NET.others.get('b'); o.rx = o.x = P.x + 10; o.ry = o.y = P.y - 60; }); await wait(700);
      // a notice may lie over them for a moment (an achievement): wait for a clear view
      for (let i = 0; i < 40; i++) { p = await at('b'); if (await g.ev(p => document.elementFromPoint(p.x, p.y) === cv, p)) break; await wait(250); }
      await g.page.touchscreen.tap(p.x, p.y); await wait(300); c = await card(); await shot(`${w}`);
      t.ok(c && c.in && !c.small && c.b.length >= 6, `${w}x${h}: a finger tap opens it, on the screen, buttons big enough ` + JSON.stringify(c && { in: c.in, small: c.small }));
      if (c) { await hit('more'); c = await card(); await shot(`${w}_more`); t.ok(c.in && !c.small, `${w}x${h}: and with More open`); }
      await g.page.touchscreen.tap(8, h * .55); await wait(200); t.ok(!(await card()), `${w}x${h}: a tap beside it closes it`);
      await g.ev(() => openPanel('friends')); await wait(400); await shot(`${w}_list`); await g.ev(() => closePanel()); }
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
