// (v2.3.687) computers: Auto starts and stops with one click; Set up (or right-click) opens one window with every choice; HP and SP bars are equal
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Setter', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.ev(() => { P.tut = 'done'; hurtP = () => {}; P.auto = false; enterZone('meadow'); document.body.classList.remove('newbie'); }); await wait(900);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), o = {}, q = s => document.querySelector('#autoDesk ' + s), b = document.getElementById('autoBtn'), box = document.getElementById('autoDesk');
      b.click(); await w(100); o.start = P.auto && document.getElementById('autoPick').hidden && box.hidden; b.click(); await w(100); o.stop = !P.auto;
      document.getElementById('adGear').click(); await w(100); o.open = !box.hidden && !P.auto;
      q('[data-k="loot"][data-v="0"]').click(); q('[data-k="stay"][data-v="0"]').click(); q('[data-k="skill"][data-v="0"]').click(); const m = q('[data-k="mob"]').dataset.v; q('[data-k="mob"]').click();
      o.set = P.autoLoot === false && P.autoStay === true && P.autoSkill === false && P.autoFocus[zoneId][0] === m && q('[data-k="mob"]').classList.contains('on') && !!q('.adC');
      const s = JSON.parse(localStorage.getItem(SAVE_KEY)).p; o.saved = s.autoStay === true && s.autoSkill === false;
      q('[data-k="go"]').click(); await w(100); o.go = P.auto && !box.hidden && !!q('.adGo.stop'); q('[data-k="loot"][data-v="1"]').click(); o.live = P.auto && P.autoLoot === true;
      q('[data-k="go"]').click(); await w(100); o.halt = !P.auto; q('.adC').click(); q('[data-k="stay"][data-v="1"]').click(); q('[data-k="skill"][data-v="1"]').click(); o.back = !afList().length && !P.autoStay && P.autoSkill;
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); await w(100); o.esc = box.hidden && !document.getElementById('dock').classList.contains('dpopen');
      b.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })); o.right = !box.hidden; enterZone('town'); await w(500); o.town = !q('[data-k="mob"]'); adOpen(false); enterZone('meadow'); return o; });
    t.ok(Object.values(r).every(Boolean), 'one click starts and stops, every choice is in one window, saved and live ' + JSON.stringify(r));
    for (const [w, h, ui, rows] of [[1050, 700, '', 0], [1100, 700, '', 2], [1366, 768, 'ui-l', 2], [1366, 768, 'ui-s', 0], [1920, 1080, '', 2]]) {
      await g.page.setViewport({ width: w, height: h }); await g.ev((ui, n) => { document.body.classList.remove('ui-s', 'ui-l'); if (ui) document.body.classList.add(ui); P.hbRows = n; buildRows(true); adOpen(true); }, ui, rows); await wait(1100);
      const f = await g.ev(() => { const R = e => (typeof e === 'string' ? document.getElementById(e) : e).getBoundingClientRect(), a = R('autoDesk'), gr = R('adGear'), hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1, bad = [];
        for (const i of ['hotbar', 'hotrows', 'dock', 'dpVit', 'dpAuto']) if (document.getElementById(i).getClientRects().length) { if (hit(a, R(i))) bad.push('box/' + i); if (i !== 'dpAuto' && hit(gr, R(i))) bad.push('gear/' + i); }
        if (a.top < 0 || a.right > innerWidth) bad.push('off screen'); const [x, y] = [...document.querySelectorAll('#dpVit>div')].map(e => R(e).width); if (Math.abs(x - y) > 1) bad.push('hp/sp ' + x + '/' + y); return bad; });
      t.ok(!f.length, `${w}x${h} ${ui}: the window covers no buttons, HP and SP are half and half ` + f.join());
    }
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
