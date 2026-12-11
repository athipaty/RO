// v2.3.200-201: on a computer, + in Stats and Learn in Skills never move the window or its rows
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Deskstead', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    const r = await g.ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), tops = () => [...panel.querySelectorAll('button')].slice(0, 8).map(b => Math.round(b.getBoundingClientRect().top)).join();
      P.statPts = 40; P.skillPts = 10; const out = {};
      openPanel('status'); await sl(300); out.idle = !!panel.querySelector('.pendbar.idle'); let a = tops();
      panel.querySelector('[data-act="stat"][data-arg="str"]').click(); await sl(200); let b = tops(); panel.querySelector('[data-act="pendsave"]').click(); await sl(200); let c = tops();
      out.stats = a === b && b === c; closePanel(); await sl(100);
      openPanel('skills'); await sl(300); a = tops(); panel.querySelector('[data-act="learn"]:not([disabled])').click(); await sl(200); b = tops();
      panel.querySelector('[data-act="pendsave"]').click(); await sl(200); c = tops(); { const n = a.split(',').length, cut = v => v.split(',').slice(0, n).join(); out.skills = a === cut(b) && cut(b) === cut(c); } out.sk = [a, b, c]; // (v2.3.294) with no Recommended button the window can have fewer than 8 buttons, so a button a learned skill adds (1-4) may join the list: only the ones that were there must stay put
      closePanel(); await sl(100); out.reset = !panel.style.top && !panel.style.transform;
      openPanel('items'); await sl(200); out.itemsFree = !panel.querySelector('.pendbar') && !panel.style.top; closePanel();
      return out; });
    t.ok(r.idle && r.stats, 'Stats: the Save bar keeps its place, + and Save move nothing');
    t.ok(r.skills, 'Skills: Learn and Save move nothing ' + JSON.stringify(r.sk));
    t.ok(r.reset && r.itemsFree, 'other windows are centred as before, with no bar');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
