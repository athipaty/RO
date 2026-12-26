// Windows on a computer use the screen (js/deskwins.js); phones keep their own layout.
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Wide', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 1440, height: 810 }); await wait(500);
    await g.ev(() => { P.lv = 60; P.cls = 'warden'; P.gold = 1e6; for (const i of ['red', 'blue', 'pelt']) giveItem(i, 5); S = computeStats(); });
    const kinds = ['status', 'items', 'equip', 'skills', 'job', 'shop', 'smith', 'storage', 'warp', 'craft', 'worldmap', 'fuse', 'awaken', 'alchemy', 'today', 'quests', 'settings', 'pet', 'gemcut', 'buildguide', 'hotbar', 'library', 'album', 'ach', 'festival', 'palace'];
    const r = await g.ev(async kinds => { const out = []; for (const k of kinds) { openPanel(k); await new Promise(r => setTimeout(r, 60)); const b = panel.getBoundingClientRect(), x = panel.querySelector('.x').getBoundingClientRect();
      const hit = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2), wide = [...panel.querySelectorAll('button,.row')].filter(e => { const q = e.getBoundingClientRect(); return q.width && (q.right > b.right + 1 || q.left < b.left - 1) && !e.closest('.wsmscroll,.skptree,[style*="overflow"]'); }).length;
      out.push({ k, w: Math.round(b.width), in: b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight, x: !!(hit && hit.closest('.x')), wide }); closePanel(); } return out; }, kinds);
    const bad = r.filter(o => !o.in || !o.x || o.wide || o.w < 600);
    t.ok(!bad.length, 'every big window is wide, on screen, with nothing sticking out and its ✕ free ' + JSON.stringify(bad));
    const two = await g.ev(() => { const o = {}; openPanel('library'); o.lib = !!panel.querySelector('.pfl') && !!panel.querySelector('.pfr'); openPanel('settings'); o.set = panel.querySelectorAll('.dwsec').length; openPanel('quests'); o.pf = panel.classList.contains('pftwo'); refreshPanel(); refreshPanel(); o.one = panel.querySelectorAll('.dwcols').length; closePanel(); return o; });
    t.ok(two.lib && two.set >= 2 && !two.pf && two.one === 1, 'the Library has two sides, Settings and Quests two columns, once ' + JSON.stringify(two));
    const act = await g.ev(async () => { openPanel('settings'); const top = panel.scrollTop = 120; refreshPanel(); const keep = Math.abs(panel.scrollTop - top) < 2; closePanel(); openPanel('status'); const s0 = P.st.str; const b = panel.querySelector('.st .btn'); b.click(); await new Promise(r => setTimeout(r, 100)); const ok = !/^1$/.test(panel.querySelector('.st').children[2].textContent.trim()) || P.st.str !== s0; closePanel(); return { keep, ok, off: !panel.classList.contains('dw') }; });
    t.ok(act.keep && act.ok && act.off, 'a window keeps its place when redrawn and its buttons work ' + JSON.stringify(act));
    await g.page.setViewport({ width: 800, height: 700 }); await wait(500);
    t.ok(await g.ev(() => { openPanel('settings'); const r = !panel.classList.contains('dw') && !panel.querySelector('.dwcols'); closePanel(); return r; }), 'a narrow window and phones keep their own layout');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
