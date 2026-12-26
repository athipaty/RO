// (v2.3.687) /bm: Q-I, A-K and Z-, press the three skill rows on a computer; off by default; chat, arrows and old keys keep working
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Battler', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), o = {}; P.tut = 'done'; enterZone('meadow'); await w(300);
      const key = (key, x = {}, el = document.body) => { el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...x })); const held = { ...keys }; el.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true })); return held; };
      const hit = []; const s0 = pressSlot, r0 = pressRow; pressSlot = i => hit.push('0' + i); pressRow = (r, i) => hit.push('' + r + i);
      const take = () => hit.splice(0).join();
      key('q'); key('a'); key('z'); o.offQuiet = take() === '' && P.auto; if (P.auto) autoKeyToggle(); P.hbRows = 0;
      sendChat('/bm'); await w(100); o.rows = hbRows() === 2 && !document.getElementById('hotrows').hidden;
      for (const c of 'qwertyuiasdfghjkzxcvbnm,') key(c); o.map = take();
      o.noWalk = !key('w').w; o.arrow = !!key('ArrowUp').arrowup; take(); o.panel = panel.hidden && !P.auto && !P.sitting;
      key('ฟ', { code: 'KeyA' }); key('ม', { code: 'Comma' }); key('Q'); key('<', { shiftKey: true }); o.thai = take();
      key('3'); key('3', { code: 'Digit3', altKey: true }); key('F3', { code: 'F3' }); o.old = take();
      openChat(); const inp = document.getElementById('chatIn'); key('a', {}, inp); o.chat = take() === ''; inp.value = ''; closeChat();
      key('0'); await w(50); o.auto = P.auto; key('0'); await w(50); o.autoOff = !P.auto;
      const u0 = ultFire; let u = 0; ultFire = () => { u++; }; key('9'); o.ult = u === 1; ultFire = u0;
      KEYB.up = 'q'; saveKeys(); key('q'); o.remap = take() === '20'; delete KEYB.up; saveKeys();
      buildRows(true); o.lab = [...document.querySelectorAll('#hotrows .slot .k'), ...document.querySelectorAll('#hotbar .slot:not(.edit) .k')].map(e => e.textContent).join(''); o.tags = [...document.querySelectorAll('.dprk')].map(e => e.textContent).join();
      openPanel('settings'); o.set = !!panel.querySelector('[data-act="setbm"].on'); o.saved = localStorage.getItem('embervale.battlemode') === '1';
      panel.querySelector('[data-act="setbm"]').click(); await w(100); closePanel(); take(); o.walk = !!key('w').w; key('q'); o.offAgain = take() === ''; o.lab2 = [...document.querySelectorAll('#hotrows .slot .k')].map(e => e.textContent).join('').startsWith('F1F2') && document.querySelector('#hotbar .slot .k').textContent === '1';
      BTL.on = false; P.hbRows = 1; buildRows(true); const rows = []; const sh = () => hbRows() + (document.getElementById('hotrows').hidden ? 'h' : 'v');
      key('-'); rows.push(sh()); key('ข', { code: 'Minus' }); rows.push(sh()); P.hbRows = 2; buildRows(true); key('-'); key('-'); rows.push(sh()); key('='); rows.push(BTL.on); key('-'); rows.push(sh()); key('-'); rows.push(sh()); key('ช', { code: 'Equal' }); rows.push(BTL.on);
      openChat(); key('-', {}, inp); key('=', {}, inp); rows.push(sh(), BTL.on); inp.value = ''; closeChat(); o.tog = rows.join();
      pressSlot = s0; pressRow = r0; return o; });
    const s = ' ' + JSON.stringify(r);
    t.ok(r.offQuiet, 'off by default: the letters do what they always did' + s);
    t.ok(r.rows, '/bm shows all three rows');
    t.ok(r.map === [2, 1, 0].flatMap(x => [0, 1, 2, 3, 4, 5, 6, 7].map(i => '' + x + i)).join(), 'Q-I, A-K and Z-, press the top, middle and main row');
    t.ok(r.noWalk && r.arrow && r.panel, 'letters no longer walk or open windows; the arrows walk');
    t.ok(r.thai === '10,07,20,07', 'a Thai keyboard, Caps Lock and Shift work too');
    t.ok(r.old === '02,12,22', '1-8, Alt+1-8 and F1-F8 still work');
    t.ok(r.chat, 'typing in the chat presses nothing');
    t.ok(r.auto && r.autoOff && r.ult && r.remap, '0 is auto-hunt, 9 the ultimate, and a remapped letter gives way');
    t.ok(r.lab === 'QWERTYUIASDFGHJKZXCVBNM,' && r.tags === 'Q – I,A – K', 'the slots show their letters');
    t.ok(r.set && r.saved && r.walk && r.offAgain && r.lab2, 'the switch in Settings turns it off and everything is as before');
    t.ok(r.tog === '0h,1v,2v,true,0h,2v,false,2v,false', '- hides the extra rows and brings back as many as before, = switches battle mode, on a Thai keyboard too, never while typing ' + r.tog);
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
