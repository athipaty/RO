// (v1.98.0) a skill can stay on the hotbar but be left out of auto-hunt: a switch in the hotbar editor, a badge on the
// slot, saved with the hero
const { player, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Offa', 'aoff' + Date.now()); const errors = []; g.page.on('pageerror', e => errors.push(e.message));
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
      P.cls = 'warden'; P.skills = { cleave: 5, endure: 3 }; P.bar = [{ s: 'cleave' }, { s: 'endure' }, null, null, null, null, null, null]; S = computeStats(); rebuildHotbar();
      const o = { before: autoSkillList().join() };
      barSel = 1; openPanel('hotbar'); await w(200); const sw = panel.querySelector('[data-act="hbautooff"]'); o.sw = !!sw && /Uses this skill/.test(panel.textContent);
      sw.click(); await w(200); o.after = autoSkillList().join(); o.says = /Skips this skill/.test(panel.textContent);
      o.badge = [...document.querySelectorAll('#hotbar .slot')].filter(b => b.classList.contains('autoOff')).map(b => b._slot.skill).join();
      o.still = P.bar[1] && P.bar[1].s === 'endure'; save(); o.saved = JSON.stringify(localStorage).includes('autoOff'); await w(700); // the double-tap guard ignores a second tap on the same spot within 0.6 s
      panel.querySelector('[data-act="hbautooff"]').click(); await w(150); o.back = autoSkillList().join(); closePanel(); return o; });
    t.ok(r.sw && r.before === 'cleave,endure', `the hotbar editor has an Auto-hunt switch for the chosen skill (${JSON.stringify(r)})`);
    t.ok(r.after === 'cleave' && r.says && r.still, 'switched off, auto-hunt skips the skill but it stays on the bar');
    t.ok(r.badge === 'endure', 'the slot shows the crossed A badge');
    t.ok(r.saved && r.back === 'cleave,endure', 'the choice is saved, and switching it back on brings the skill back');
    t.ok(errors.length === 0, 'no script errors' + errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
