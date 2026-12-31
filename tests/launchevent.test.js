// v2.3.119 the Google Play launch event: Launch Week double EXP (9-15 Jan 2027), a launch gift with the Sigilheart Crown
// (v2.3.468: 16 Dec 2026 - 31 Jan 2027, once per hero, all stats +3), and the launch post switching from "coming" to "We're live".
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const A = await player('Launchy', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    const T = (y, m, d, h = 12) => Date.UTC(y, m, d, h) - 7 * 3600e3; // Thailand time
    const cal = await A.ev(() => {
      const T = (y, m, d, h = 12) => Date.UTC(y, m, d, h) - 7 * 3600e3;
      const b = t => Math.round(eventExpBonus(t) * 100);
      // 8 Jan 2027 is a Friday (no weekend), the 9th a Saturday (weekend +50 too), the 13th a Wednesday
      return { before: b(T(2027, 0, 8, 10)), sat: b(T(2027, 0, 9, 10)), wed: b(T(2027, 0, 13, 10)), after: b(T(2027, 0, 20, 10)),
        first: !!activeEvents(T(2027, 0, 9, 0) + 60000).find(e => e.id === 'launch'), last: !!activeEvents(T(2027, 0, 16, 0) - 60000).find(e => e.id === 'launch'),
        gone: !activeEvents(T(2027, 0, 16, 0) + 60000).find(e => e.id === 'launch') };
    });
    t.ok(cal.before === 0 && cal.wed === 100 && cal.sat === 150 && cal.after === 0, 'Launch Week is +100% EXP on 9-15 Jan and stacks with EXP Weekend ' + JSON.stringify(cal));
    t.ok(cal.first && cal.last && cal.gone, 'it starts at midnight on the 9th and ends at midnight after the 15th (Thailand time)');

    const pre = await A.ev(T => { LE.now = () => T; const p = gnList()[0]; lePill(); return { id: p.id, title: p.title, text: p.text, pill: !!document.getElementById('launchPill') && !document.getElementById('launchPill').hidden }; }, T(2027, 0, 5));
    t.ok(pre.id === 'launch' && /Coming/.test(pre.title) && /double EXP/.test(pre.text) && /\+3/.test(pre.text) && pre.pill, 'before the day: the pinned post tells about Launch Week and the gift, and the gift can already be claimed ' + JSON.stringify(pre));
    const early = await A.ev(T => { LE.now = () => T; lePill(); const el = document.getElementById('launchPill'); return !el || el.hidden; }, T(2026, 11, 15));
    t.ok(early, 'no gift before 16 December');
    t.ok(await A.ev(() => ITEMS.sigilcrown.b.str === 3 && ITEMS.sigilcrown.b.luk === 3), 'the crown gives all stats +3');

    const live = await A.ev(T => { LE.now = () => T; P.launchGift = 0; P.inv = []; lePill(); const el = document.getElementById('launchPill'); const p = gnList()[0];
      return { title: p.title, testers: gnList()[1].id, shown: !!el && !el.hidden, txt: el && el.textContent }; }, T(2027, 0, 9, 9));
    t.ok(/Coming soon/.test(live.title), 'on the 9th the app is not out yet, the post still says ' + live.title);
    t.ok(live.shown && /Launch gift/.test(live.txt), 'every hero sees the launch gift pill');

    t.ok(live.testers === 'testers', 'and the testers post stays');
    const out = await A.ev(T => { const all = [5, 9, 12, 20, 33].map(d => { LE.now = () => T + (d - 5) * 864e5; const p = gnList()[0]; return p.title + p.text + p.titleTh + p.textTh; });
      LP_OUT = true; const p = gnList(), r = { all, title: p[0].title, testers: p.some(n => n.id === 'testers') }; LP_OUT = false; LE.now = () => T + 4 * 864e5; return r; }, T(2027, 0, 5));
    t.ok(out.all.every(s => /oming soon/.test(s) && /เร็วๆ นี้/.test(s) && !/live|2027|2570/.test(s)), 'no launch day or "live" on any day');
    t.ok(/double EXP/.test(out.all[0]) && /Crown/.test(out.all[1]) && /on until/.test(out.all[2]) && /Crown.*31 January/.test(out.all[2]) && /Crown/.test(out.all[3]) && !/EXP/.test(out.all[3]) && !/EXP|Crown/.test(out.all[4]), 'the week and the gift are told on their own dates');
    t.ok(/live/.test(out.title) && !out.testers, 'with LP_OUT the post says ' + out.title + ' and the testers post goes');

    const got = await A.ev(() => { const b0 = P.blessUntil || 0; document.getElementById('launchPill').click(); const el = document.getElementById('launchPill');
      const again = (() => { const n = P.inv.length; leClaim(); return P.inv.length === n; })();
      return { crown: !!P.inv.find(e => e.id === 'sigilcrown'), bless: (P.blessUntil || 0) > b0, flag: P.launchGift, hidden: el.hidden, again }; });
    t.ok(got.crown && got.bless && got.flag && got.hidden, 'tapping it gives the Sigilheart Crown and the Blessing, and the pill goes away ' + JSON.stringify(got));
    t.ok(got.again, 'one gift per hero');

    const late = await A.ev(T => { LE.now = () => T; P.launchGift = 0; lePill(); const el = document.getElementById('launchPill'); return !el || el.hidden; }, T(2027, 1, 1, 1));
    t.ok(late, 'after 31 January the gift is gone');

    const look = await A.ev(async () => { LE.now = () => Date.now(); P.inv = []; giveItem('sigilcrown'); useInv(0); enterZone('town'); let n = 0; const o = drawHat;
      drawHat = function (id) { if (id === 'sigilcrown') n++; return o.apply(this, arguments); }; for (let i = 0; i < 30 && n <= 2; i++) await new Promise(r => setTimeout(r, 100)); drawHat = o; return [n, P.eq.head && P.eq.head.id]; });
    t.ok(look[0] > 2 && look[1] === 'sigilcrown', 'the crown is worn and drawn on the hero ' + JSON.stringify(look));
    t.ok(A.page.errors.length === 0, 'no script errors' + A.page.errors.map(e => ': ' + e).join(''));
  } finally { await A.close(); }
};
