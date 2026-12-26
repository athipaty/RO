// v2.3.666: the update button says what is new, and so does the chat, once, after updating
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('News', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(800); await g.page.setViewport({ width: 390, height: 780, deviceScaleFactor: 1 });
    const r = await g.ev(async src => { const o = {};
      o.top = WHATSNEW[0][0] === VERSION; o.shape = WHATSNEW.every(e => e.length === 3 && e[1].length && e[1].length === e[2].length && e[1].length <= 3 && [...e[1], ...e[2]].every(s => s.length <= 90));
      o.one = updNotes(src, WHATSNEW[1][0]); o.many = updNotes(src, '2.3.600').length; o.same = updNotes(src, VERSION).length; o.broken = updNotes('const WHATSNEW=[oops\n];', '1.0.0').length; o.none = updNotes('nothing', '1.0.0').length; o.want = WHATSNEW[0][2].filter(s => !/^(จอคอม|Computers):/.test(s)).slice(0, 3);
      updShow('9.9.9', ['<b>x</b> first', 'second line']); await new Promise(r => setTimeout(r, 500)); const b = document.getElementById('updPill'), q = b.getBoundingClientRect();
      o.text = b.textContent; o.esc = !b.querySelector('.ul b'); o.fits = q.left >= 0 && q.right <= innerWidth; o.h = q.height; b.querySelector('.uf').click(); await new Promise(r => setTimeout(r, 100)); o.folded = b.getBoundingClientRect().height < q.height && !b.disabled; return o; }, require('fs').readFileSync(require('path').join(__dirname, '../js/data.js'), 'utf8'));
    t.ok(r.top && r.shape, 'the newest entry is this version, short lines in both languages');
    t.ok(JSON.stringify(r.one) === JSON.stringify(r.want) && r.many === 3 && r.same === 0, 'only lines newer than your version, three at most ' + JSON.stringify([r.one, r.many, r.same]));
    t.ok(r.broken === 0 && r.none === 0, 'a missing or broken list just leaves the old small button');
    t.ok(/first/.test(r.text) && /second line/.test(r.text) && r.esc && r.fits, 'the button lists them and fits a phone ' + JSON.stringify([r.fits, r.h]));
    t.ok(r.folded, 'its arrow folds it to the small button without updating');
    // someone who already played, in Thai, opens the new version for the first time
    await g.page.waitForFunction(() => localStorage.getItem('sh.lastver') === VERSION, { timeout: 15000 }); // the first page has done its own note
    await g.ev(() => { P.tut = 'done'; P.lv = 5; save(true); localStorage.setItem('embervale.lang', 'th'); localStorage.removeItem('sh.lastver'); });
    await wait(400); const kept = await g.ev(() => ({ ...localStorage })); // a page opened from a file sometimes loses its storage on reload: carry it over
    await g.page.evaluateOnNewDocument(k => { try { for (const n in k) localStorage.setItem(n, k[n]); } catch (e) {} }, kept);
    await g.page.reload(); await g.page.waitForFunction(() => typeof updShow === 'function' && typeof running !== 'undefined'); await wait(1500);
    const th = await g.ev(async src => { if (!running) { const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ/.test(b.textContent) && b.offsetParent); if (b) b.click(); }
      const o = { lang: LANG, want: WHATSNEW[0][1].filter(s => !/^(จอคอม|Computers):/.test(s)).slice(0, 3), got: updNotes(src, WHATSNEW[1][0]) }; updShow('9.9.9', o.got); o.pill = document.getElementById('updPill').textContent;
      const log = () => document.getElementById('log').textContent; for (let i = 0; i < 40 && !/มีอะไรใหม่/.test(log()); i++) await new Promise(r => setTimeout(r, 250)); o.log = o.want.every(s => log().includes(s)); o.run = running; o.ver = localStorage.getItem('sh.lastver') === VERSION; return o; }, require('fs').readFileSync(require('path').join(__dirname, '../js/data.js'), 'utf8'));
    t.ok(th.lang === 'th' && JSON.stringify(th.got) === JSON.stringify(th.want) && /มีอะไรใหม่/.test(th.pill) && /แตะเพื่ออัปเดต/.test(th.pill) && !/tap to update|What's new/.test(th.pill), 'someone playing in Thai gets the button all in Thai ' + JSON.stringify([th.lang, th.pill, th.got]));
    t.ok(th.log && th.ver, 'and the chat tells them once, in Thai, what changed ' + JSON.stringify([th.run, th.log, th.ver]));
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
