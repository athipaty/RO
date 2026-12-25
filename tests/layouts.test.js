// (v2.3.710, owner request) windows on every screen: ✕ always in reach, nothing over the edge, buttons big enough for a thumb
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  for (const [name, W, H, mobile] of [['small phone', 360, 640, true], ['sideways', 844, 390, true], ['computer', 1366, 768, false]]) {
    const g = await player('Looker', newRoom(), { server: 'http://127.0.0.1:9', mobile });
    try {
      await g.page.setViewport({ width: W, height: H, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
      const r = await g.ev(async mobile => {
        const w = ms => new Promise(r => setTimeout(r, ms)); if (!P) { document.getElementById('nameIn').value = 'Looker'; document.getElementById('newBtn').click(); await w(2500); }
        const out = { x: [], edge: [], small: [] }; P.tut = 'done'; P.cls = 'ranger'; P.lv = 62; P.jl = 40; hurtPlayer = () => {}; for (const a of ACH) achData().got[a[0]] = 1; enterZone('town'); await w(900);
        Object.keys(ITEMS).filter(i => ITEMS[i].type === 'etc').slice(0, 50).forEach(i => giveItem(i, 1));
        const T = document.body.classList.contains('touchui'), seen = e => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.top < innerHeight && r.bottom > 0 && getComputedStyle(e).visibility !== 'hidden' ? r : null; };
        for (const k of ['items', 'shop', 'storage', 'smith', 'craft', 'job', 'quests', 'skills', 'settings', 'library', 'today', 'ach', 'festival', 'rebirth', 'keep', 'vendsetup', 'buildguide', 'palace']) {
          closePanel(); talk = null; openPanel(k); await w(mobile ? 480 : 180); if (panel.hidden) { out.x.push(k + ' did not open'); continue; }
          const pr = panel.getBoundingClientRect(), bs = [...panel.querySelectorAll('button')].filter(e => !e.closest(T ? '.wsmap,.lbqs,.pltit' : '.wsmap,.lbqs'));
          for (const e of bs) { const q = seen(e); if (!q) continue; if (q.right > pr.right + 2 || q.left < pr.left - 2) out.edge.push(k + ' ' + e.textContent.slice(0, 16)); if (T && e.classList.contains('btn') && !e.classList.contains('x') && q.height < 35) out.small.push(k + ' ' + e.textContent.slice(0, 16) + ' ' + Math.round(q.height)); }
          panel.scrollTop = 1e6; await w(80); const x = panel.querySelector('.x'), q = x.getBoundingClientRect(), hit = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); if (!hit || !x.contains(hit)) out.x.push(k);
          panel.scrollTop = 0; await w(40); if (x.isConnected && x.style.translate) out.x.push(k + ' stays moved'); }
        openPanel('storage'); await w(200); const s = panel.querySelector('.sside'); if (s && !panel.classList.contains('pftwo') && panel.scrollHeight > panel.clientHeight + 200) { panel.scrollTop = 260; await w(80); out.rail = s.getBoundingClientRect().top >= panel.getBoundingClientRect().top - 2; } else out.rail = true;
        openPanel('ach'); await w(200); { const b = panel.querySelector('.pltit .cxchip'), r = b.getBoundingClientRect(); out.title = r.bottom < innerHeight; const id = b.dataset.arg; b.click(); await w(80); out.title = out.title && achData().title === id; }
        openPanel('stylist'); await w(mobile ? 480 : 200); { const r = panel.querySelector('[data-act="stybuy"]').getBoundingClientRect(); out.buy = r.bottom <= innerHeight + 1; }
        { const s = bState(); s.d[1].k = 'kill'; s.d[1].mob = s.d[1].mob || 'sproutling'; s.d[1].have = s.d[1].n; s.d[1].claimed = 0; openPanel('job'); await w(200); const f = panel.querySelector('.bty'), i = f && f.querySelector('[data-act="bclaim"]'); out.bounty = !!i && !i.disabled; }
        openPanel('chatroom'); await w(200); out.room = T !== /Alt\+C/.test(panel.textContent);
        openPanel('settings'); await w(200); panel.scrollTop = 1e6; await w(80); { const x = panel.querySelector('.x').getBoundingClientRect(); out.set = T || ![...panel.querySelectorAll('.btn:not(.x)')].some(b => { const r = b.getBoundingClientRect(); return r.width && r.left < x.right && r.right > x.left && r.top < x.bottom && r.bottom > x.top; }); }
        closePanel();
        // the pointing hand goes away with the tips even when it stood at the edge of the screen
        tpPlace(5, 5, 26, true); tpHide(); out.hand = TP.hand.hidden && TP.ring.hidden;
        out.calm = lyCalm(); P.target = mobs[0] || { x: 0, y: 0 }; out.fight = !lyCalm(); P.target = null; return out; }, mobile);
      t.ok(!r.x.length, `${name}: the close button is in reach at the end of every window ${r.x}`);
      t.ok(!r.edge.length, `${name}: no button runs over the edge ${r.edge}`);
      t.ok(!r.small.length, `${name}: buttons are at least 35 high ${r.small.slice(0, 6)}`);
      t.ok(r.rail, `${name}: the kinds in storage follow the scroll`);
      t.ok(r.title, `${name}: a title you own is one tap away, no scrolling`);
      t.ok(r.buy, `${name}: the stylist's button shows without scrolling`);
      t.ok(r.bounty, `${name}: a finished bounty comes first`);
      t.ok(r.room, `${name}: the chat room text suits the screen`);
      t.ok(r.set, `${name}: the close button does not sit on a key button in Settings`);
      t.ok(r.hand, `${name}: the pointing hand does not stay behind`);
      t.ok(r.calm && r.fight, `${name}: the full screen question waits while you fight`);
      t.ok(!g.page.errors.length, `${name}: no script errors ` + g.page.errors.join(' | '));
    } finally { await g.close(); }
  }
};
