// (v2.3.96, user request) Map Sets are easy to find: Brannoc's button, a first-pickup tip, a Library page
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const A = await player('Find', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    const r = await A.ev(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; await sleep(800);
      const out = {}, pan = () => document.getElementById('panel');
      const smith = Z.npcs.find(n => n.role === 'smith'); P.x = smith.x + 40; P.y = smith.y + 40; openNpc(smith); await sleep(150);
      const b = pan().querySelector('[data-act="smtab"][data-arg="region"]'); out.btn = !!b; b && b.click(); await sleep(100);
      out.opened = panelKind === 'smith' && SMT.tab === 'region' && CRAFT.tab === 'region' && /Greenmoss/.test(pan().textContent);
      // the tip shows once
      P.rcTip = 0; const n0 = document.querySelectorAll('#log div').length; giveItem('rcp_rc_woods_h', 1); giveItem('rcp_rc_woods_s', 1);
      const logs = [...document.querySelectorAll('#log div')].slice(n0).map(d => d.textContent).filter(x => /Map Set/.test(x)); out.tip = logs.length; out.tipT = logs[0];
      out.tipSaved = SAVE_EXTRA.includes('rcTip') && P.rcTip === 1;
      // the Library page
      closePanel(); openPanel('library'); await sleep(100); const tb = pan().querySelector('[data-act="cxtab"][data-arg="rcsets"]'); out.libTab = !!tb;
      PANEL_ACTS.cxtab('rcsets'); await sleep(100); out.lib = /Rimeguard/.test(pan().textContent) && /Windrunner/.test(pan().textContent) && !pan().querySelector('[data-act="rcmake"]');
      out.onlyOneOn = pan().querySelectorAll('.cxtabs .on').length === 1 && pan().querySelector('.cxtabs .on').dataset.arg === 'rcsets';
      PANEL_ACTS.cxtab('sig'); await sleep(50); out.back = /Sigil/.test(pan().textContent) && !!pan().querySelector('[data-arg="rcsets"]');
      return out; });
    t.ok(r.btn && r.opened, 'Brannoc\'s window has a Map Sets tab that opens the list');
    t.ok(r.tip === 1 && r.tipSaved, 'the first recipe scroll shows a one-time tip: ' + r.tipT);
    t.ok(r.libTab && r.lib && r.onlyOneOn, 'the Library has a Map Sets page (read only)');
    t.ok(r.back, 'the other Library tabs still work');
    t.ok(!A.page.errors.length, 'no script errors ' + A.page.errors.join(' | '));
  } finally { await A.close(); }
};
