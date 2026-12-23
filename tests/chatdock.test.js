// (v2.3.687) computers: Enter types inside the chat box, under its tabs; tabs and the Tab key pick the channel; phones unchanged
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Docker', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.ev(() => { P.tut = 'done'; hurtP = () => {}; for (let i = 0; i < 20; i++) addLog('line ' + i); });
    for (const [w, h, ui, rows] of [[1050, 700, '', 2], [1100, 700, '', 2], [1366, 768, 'ui-s', 0], [1366, 768, 'ui-l', 2], [1920, 1080, '', 2]]) {
      await g.page.setViewport({ width: w, height: h }); await g.ev((ui, n) => { document.body.classList.remove('ui-s', 'ui-l'); if (ui) document.body.classList.add(ui); P.hbRows = n; buildRows(true); }, ui, rows); await wait(1000);
      const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), R = i => document.getElementById(i).getBoundingClientRect(), b0 = R('log'); document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); await w(500);
        const l = R('log'), c = R('chatbar'), hit = i => { const a = R(i); return a.width && a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1; }, tb = R('logTabs');
        const o = { joined: Math.abs(l.bottom - c.top) < 2 && Math.abs(l.left - c.left) < 2 && Math.abs(l.width - c.width) < 2, same: Math.abs(c.bottom - b0.bottom) < 3, in: c.bottom <= innerHeight && l.top >= 0, tabs: Math.abs(tb.bottom - c.top) < 12, focus: document.activeElement.id === 'chatIn', clear: !['hotbar', 'hotrows', 'dock', 'dpVit'].some(i => document.getElementById(i).getClientRects().length && hit(i)), fits: document.getElementById('chatbar').scrollWidth <= document.getElementById('chatbar').clientWidth + 1 };
        closeChat(); await w(100); o.back = Math.abs(R('log').bottom - b0.bottom) < 2 && Math.abs(R('log').height - b0.height) < 2; return o; });
      t.ok(Object.values(r).every(Boolean), `${w}x${h} ${ui}: the field is the last line of the chat box ` + JSON.stringify(r));
    }
    // real mouse and keyboard
    await g.ev(() => { document.body.classList.remove('ui-l'); openChat(); }); await wait(300); await g.page.keyboard.type('hello');
    const b = await g.ev(() => { const r = document.querySelector('#logTabs [data-tab="party"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await g.page.mouse.click(...b); await wait(100); await g.page.keyboard.type('!');
    const c = await g.ev(() => ({ tab: SOC.tab, v: document.getElementById('chatIn').value, ph: document.getElementById('chatIn').placeholder, f: document.activeElement.id }));
    t.ok(c.tab === 'party' && c.v === 'hello!' && c.f === 'chatIn' && /party|ปาร์ตี้/i.test(c.ph), 'clicking a tab picks the channel and you keep typing ' + JSON.stringify(c));
    await g.page.keyboard.press('Tab'); const n = await g.ev(() => SOC.tab); await g.page.keyboard.down('Shift'); await g.page.keyboard.press('Tab'); await g.page.keyboard.press('Tab'); await g.page.keyboard.up('Shift'); const p = await g.ev(() => [SOC.tab, document.activeElement.id].join());
    t.ok(n === 'whisper' && p === 'chat,chatIn', 'Tab and Shift+Tab step through the channels ' + n + ' ' + p);
    await g.page.keyboard.press('Enter'); await wait(150); t.ok(await g.ev(() => document.getElementById('chatbar').hidden && !document.body.classList.contains('chatdock') && [...document.querySelectorAll('#log .l-chat')].some(e => /hello!/.test(e.textContent))), 'Enter sends it and the box is as before');
    const f = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), lg = document.getElementById('log'), o = {}; document.querySelector('#logTabs .dpfoldb').click(); openChat(); await w(300); o.open = lg.offsetHeight > 60; closeChat(); o.fold = lg.classList.contains('dpfold'); document.querySelector('#logTabs .dpfoldb').click();
      dpClean(true); openChat(); await w(300); o.clean = lg.offsetHeight > 60; closeChat(); await w(500); o.cleanBack = !lg.getClientRects().length; dpClean(false);
      document.body.classList.add('touchui'); openChat(); o.phone = !document.body.classList.contains('chatdock') && document.body.classList.contains('chatopen'); closeChat(); document.body.classList.remove('touchui'); return o; });
    t.ok(Object.values(f).every(Boolean), 'a folded or hidden chat shows while typing and goes back; phones keep their sheet ' + JSON.stringify(f));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
