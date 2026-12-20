// (v2.3.560) the Grand Library on a phone: short tabs, a search box, a Filters box, quick buttons, one Sort button,
// the picked filters as chips with ✕, and how many cards are shown
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Reader', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await g.page.setViewport({ width: 400, height: 860 }); await wait(300);
    const r = await g.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); document.body.classList.add('touchui'); P.tut = 'done';
      CODEX.tab = 'sig'; CODEX.slot = 'all'; CODEX.ab = 'all'; openPanel('library'); await sleep(200);
      const tabs = [...panel.querySelectorAll('.cxtabs button')].map(b => b.textContent.trim()).join(',');
      const shut = panel.querySelector('.lbbox').hidden && !!panel.querySelector('#lbq') && !!panel.querySelector('.lbsortb');
      const listTop = panel.querySelector('.cxcard').getBoundingClientRect().top < innerHeight * .5;
      // search
      const q = panel.querySelector('#lbq'); q.value = 'pebblet'; q.dispatchEvent(new Event('input', { bubbles: true }));
      const vis = [...panel.querySelectorAll('.cxcard')].filter(c => !c.hidden), found = vis.length >= 1 && vis.every(c => /pebblet/i.test(c.textContent)) && /1 shown|\d+ shown/.test(panel.querySelector('.lbcnt').textContent);
      q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true }));
      const back = [...panel.querySelectorAll('.cxcard')].every(c => !c.hidden);
      // a quick button: Owned, with nothing owned
      panel.querySelector('[data-lb="quick"][data-k="have"]').click(); const none = [...panel.querySelectorAll('.cxcard')].every(c => c.hidden) && !!panel.querySelector('.lbempty');
      panel.querySelector('[data-lb="quick"][data-k="have"]').click(); const again = !panel.querySelector('.lbempty');
      // Filters box, a pick, its chip and ✕
      panel.querySelector('[data-lb="filters"]').click(); const opened = !panel.querySelector('.lbbox').hidden;
      panel.querySelector('.lbbox [data-act="cxslot"][data-arg="head"]').click(); await sleep(100);
      const chip = panel.querySelector('.lbpick button'), chipOk = !!chip && /Head/.test(chip.textContent) && /1/.test(panel.querySelector('.lbfbtn').textContent) && !panel.querySelector('.lbbox').hidden;
      const onlyHead = [...panel.querySelectorAll('.cxcard')].every(c => /Head/.test(c.querySelector('.cxslot').textContent));
      panel.querySelector('.lbpick button').click(); await sleep(100); const unpicked = CODEX.slot === 'all' && !panel.querySelector('.lbpick');
      // one Sort button with a menu; picking closes it
      panel.querySelector('[data-lb="sort"]').click(); const menu = !panel.querySelector('.lbmenu').hidden;
      panel.querySelector('.lbmenu [data-arg="name"]').click(); await sleep(100);
      const sorted = CODEX.sort === 'name' && panel.querySelector('.lbmenu').hidden && /Name/.test(panel.querySelector('.lbsortb').textContent);
      // Clear all puts every filter back
      CODEX.slot = 'head'; CODEX.ab = 'maxhp'; refreshPanel(); panel.querySelector('[data-lb="clear"]').click(); await sleep(100); const cleared = CODEX.slot === 'all' && CODEX.ab === 'all';
      // the other tabs get the same bar
      const others = ['beast', 'gear', 'rcsets'].map(k => { PANEL_ACTS.cxtab(k); return !!panel.querySelector('.lbbar') && !!panel.querySelector('.lbsortb') && /\d/.test(panel.querySelector('.lbcnt').textContent); });
      // the Thai words that were still English
      const th = s => { const p = TH_PAT.find(([re]) => re.test(s)); return p ? s.replace(p[0], p[1]) : s; };
      const thai = [th('12 defeated · 3 more for full notes'), th('93 defeated · drops: Smooth Pebble'), th('1 in bag · 2 socketed'), th('1 socketed')];
      closePanel(); return { tabs, shut, listTop, found, back, none, again, opened, chipOk, onlyHead, unpicked, menu, sorted, cleared, others, thai }; });
    t.ok(r.tabs === 'Monsters,Sigils,Gear,Sets', 'four short tabs on one line: ' + r.tabs);
    t.ok(r.shut && r.listTop, 'the filters wait in a shut box; the list starts in the top half of the screen');
    t.ok(r.found && r.back, 'the search box narrows the list as you type, and an empty box shows everything again');
    t.ok(r.none && r.again, 'a quick button (Owned) narrows the list, and says so when nothing is left');
    t.ok(r.opened && r.chipOk && r.onlyHead && r.unpicked, 'Filters opens the rows; a pick shows as a chip (and on the button), and its ✕ takes it off');
    t.ok(r.menu && r.sorted, 'one Sort button opens the sorts; picking one sorts and closes it');
    t.ok(r.cleared, 'Clear all puts every filter back to All');
    t.ok(r.others.every(Boolean), 'Monsters, Gear and Sets have the same bar ' + r.others);
    t.ok(r.thai[0] === 'ล้มแล้ว 12 · อีก 3 ตัวจะได้บันทึกเต็ม' && /^ล้มแล้ว 93 · ดรอป:/.test(r.thai[1]) && r.thai[2] === 'ในกระเป๋า 1 · ใส่อยู่ 2' && r.thai[3] === 'ใส่อยู่ 1', 'Thai for the card words that were still English: ' + r.thai.join(' | '));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
