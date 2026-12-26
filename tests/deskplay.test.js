// Computers (v2.3.686): HP/SP over the skill bar, Auto beside it, a short menu with keys, folding map and chat, a clear screen. Phones keep their own layout.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Desk', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.ev(() => { P.tut = 'done'; P.lv = 40; P.statPts = 12; P.skillPts = 2; hurtP = () => {}; S = computeStats(); enterZone('town'); document.body.classList.remove('newbie'); hudMini(true, true); });
    for (const [w, h] of [[1100, 700], [1366, 768], [1920, 1080]]) {
      await g.page.setViewport({ width: w, height: h }); await wait(1300);
      const r = await g.ev(() => { const R = i => document.getElementById(i).getBoundingClientRect(), hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        const v = R('dpVit'), hb = R('hotbar'), a = R('autoBtn'), d = R('dock'), o = {}; o.vit = v.bottom <= hb.top && hb.top - v.bottom < 14 && Math.abs(v.width - hb.width) < 2; o.auto = !hit(a, hb) && !hit(a, d) && a.left - hb.right < 16;
        o.log = !hit(R('log'), hb); o.n = [...document.querySelectorAll('#menu .dk')].filter(e => e.getClientRects().length).length; o.names = [...document.querySelectorAll('#menu .dpmain span')].every(e => e.getClientRects().length); return o; });
      t.ok(r.vit && r.auto && r.log && r.n === 8 && r.names, `${w}x${h}: HP/SP sit on the skill bar, Auto beside it, eight named menu buttons, nothing overlaps ` + JSON.stringify(r));
    }
    const k = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), o = {}, press = async key => { document.body.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })); document.body.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true })); await w(120); };
      for (const [key, kind] of [['t', 'today'], ['f', 'friends'], ['l', 'ranks'], ['u', 'equip'], ['y', 'pet']]) { await press(key); o[kind] = panelKind; closePanel(); await w(60); }
      P.target = null; const s0 = AU.music || AU.sfx; await press('n'); o.snd = (AU.music || AU.sfx) !== s0; await press('n');
      P.target = null; await press('Escape'); o.menu = document.getElementById('dock').classList.contains('dpopen'); o.all = [...document.querySelectorAll('#menu .dk')].filter(e => e.getClientRects().length).length; const d = document.getElementById('dock').getBoundingClientRect(); o.in = d.top >= 0 && d.right <= innerWidth; await press('Escape'); o.shut = !document.getElementById('dock').classList.contains('dpopen');
      openPanel('items'); await press('Escape'); o.esc = panel.hidden && !document.getElementById('dock').classList.contains('dpopen');
      await press('v'); const vis = i => document.getElementById(i).getClientRects().length > 0; o.clean = !vis('hud') && !vis('minibox') && !vis('log') && vis('hotbar') && vis('dpVit'); await press('v'); o.back = vis('hud') && vis('minibox') && vis('log');
      const mb = document.querySelector('#minibox>.dpfoldb'), lb = document.querySelector('#logTabs .dpfoldb'); mb.click(); lb.click(); o.fold = !vis('mini') && document.getElementById('log').offsetHeight < 60; addLog('hello', 'l-party'); await w(60); o.dot = lb.classList.contains('dpnew'); mb.click(); lb.click(); o.open = vis('mini') && document.getElementById('log').offsetHeight > 60;
      await w(500); const p = [...document.querySelectorAll('#dpPts button')]; o.pts = p.map(b => b.textContent).join(); p[0].click(); o.st = panelKind; closePanel(); return o; });
    const s = ' ' + JSON.stringify(k);
    t.ok(k.today === 'today' && k.friends === 'friends' && k.ranks === 'ranks' && k.equip === 'equip' && k.pet === 'pet' && k.snd, 'the new keys open their windows and turn the sound off and on' + s);
    t.ok(k.menu && k.all >= 18 && k.in && k.shut && k.esc, 'Esc opens and closes the whole menu, and only closes a window that is open');
    t.ok(k.clean && k.back && k.fold && k.dot && k.open, 'V clears the screen and brings it back; the map and chat fold, a new line marks the folded chat');
    t.ok(/12/.test(k.pts) && /2/.test(k.pts) && k.st === 'status', 'unspent points are buttons that open the right window');
    for (const [w, h, ui] of [[1100, 700, ''], [1366, 768, 'ui-s'], [1366, 768, 'ui-l'], [1920, 1080, 'ui-l']]) {
      await g.page.setViewport({ width: w, height: h }); await g.ev(ui => { document.body.classList.remove('ui-s', 'ui-l'); if (ui) document.body.classList.add(ui); P.hbRows = 2; buildRows(true); closePanel(); P.sitting = true; TR.vend = { title: 'x', items: [{ k: 1, e: { id: 'red', n: 4 }, price: 9, left: 4, got: 0 }] }; emoteBar(true); }, ui); await wait(1500);
      const r = await g.ev(() => { const ids = ['hotbar', 'hotrows', 'dpVit', 'emoteBar', 'myShopPill', 'log', 'dock', 'dpAuto'], B = {}, bad = []; for (const i of ids) { const e = document.getElementById(i); if (!e || !e.getClientRects().length) bad.push('no ' + i); else B[i] = e.getBoundingClientRect(); }
        const k = Object.keys(B); for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) { const a = B[k[i]], b = B[k[j]]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) bad.push(k[i] + '/' + k[j]); }
        if (Math.abs(B.hotrows.left - B.hotbar.left) > 2 || Math.abs(B.hotrows.width - B.hotbar.width) > 3) bad.push('rows not in line ' + [B.hotrows.left, B.hotbar.left, B.hotrows.width, B.hotbar.width].map(Math.round)); return { bad, tags: [...document.querySelectorAll('.dprk')].map(e => e.textContent).join() }; });
      t.ok(!r.bad.length && r.tags === 'F1–F8,Alt + 1–8', `three skill rows at ${w}x${h} ${ui}: in line with the main one, keys shown, nothing on top of anything ` + JSON.stringify(r));
    }
    await g.ev(() => { document.body.classList.remove('ui-l'); TR.vend = null; emoteBar(false); });
    const one = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), vis = q => { const e = document.querySelector(q); return !!e && e.getClientRects().length > 0; }, o = [], look = () => (vis('#hud .hpb') ? 'card' : '') + (vis('#dpVit') ? 'bar' : '');
      hudMini(false, true); await w(50); o.push(look()); hudMini(true, true); await w(50); o.push(look()); dpClean(true); await w(50); o.push(look()); dpClean(false); hudMini(false, true); await w(50); o.push(look()); return o.join(); });
    const alt = await g.ev(() => { const vis = q => { const e = document.querySelector(q); return !!e && e.getClientRects().length > 0; }, o = [], go = (key, x) => { document.body.dispatchEvent(new KeyboardEvent('keydown', { key, altKey: true, bubbles: true, cancelable: true, ...x })); o.push((vis('#hud .hpb') ? 'card' : '') + (vis('#dpVit') ? 'bar' : '')); };
      hudMini(false, true); go('v'); go('v'); go('อ', { code: 'KeyV' }); go('v'); hudMini(true, true); go('v'); dpClean(true); go('v'); const c = DP.clean; return o.join() + ' ' + c; });
    t.ok(alt === 'bar,card,bar,card,card,card false', 'Alt+V opens the status card (no bars below) or closes it (bars below), at once, on a Thai keyboard too ' + alt);
    t.ok(one === 'card,bar,bar,card', 'HP and SP show in one place: the open status card, or over the skill bar when it is folded or hidden ' + one);
    const ph = await g.ev(async () => { document.body.classList.add('touchui'); const vis = i => { const e = document.getElementById(i); return !!e && e.getClientRects().length > 0; }; const o = !vis('dpVit') && !vis('dpAuto') && !vis('dpMenu') && !vis('dpPts'); document.body.classList.remove('touchui'); return o; });
    t.ok(ph, 'phones show none of it');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
