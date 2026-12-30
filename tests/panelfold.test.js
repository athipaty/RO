// v2.3.4: on phones filter rows fold into one short line of buttons; sideways the shop and the Grand Library split in two
// (filters left, list right at full height); attack speed reads as an ASPD number (190 at the top).
const pptr = require('puppeteer-core'); const { BROWSER, wait, newRoom } = require('./helpers'); const url = require('url');
const GAME = process.env.GAME_URL || url.pathToFileURL(require('path').join(__dirname, '..', 'index.html')).href;
module.exports = async t => {
  const b = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.setViewport({ width: 844, height: 390, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await p.goto(GAME + '?room=' + newRoom() + '&server=' + encodeURIComponent('http://127.0.0.1:9')); await wait(2000);
    await p.evaluate(() => { localStorage.clear(); document.getElementById('nameIn').value = 'Folder'; document.getElementById('newBtn').click(); }); await wait(2500);
    // (v2.3.807) a narrow phone on its side: with the notes buttons in, nothing on the right is wider than the screen
    const wide = await p.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done'; P.auto = false; for (const k in MOBS) achData().kk[k] = 25; enterZone('capital'); await sleep(300); const n = Z.npcs.find(n => n.role === 'library'); P.x = n.x + 30; P.y = n.y + 30; openNpc(n); await sleep(200);
      const out = []; for (const k of ['beast', 'sig', 'gear', 'rcsets']) { PANEL_ACTS.cxtab(k); await sleep(120); const r = panel.querySelector('.pfr'), R = r.getBoundingClientRect().right, cards = [...r.querySelectorAll('.bxlist>*,.cxlist>*')]; if (r.scrollWidth > r.clientWidth + 1 || cards.some(c => c.getBoundingClientRect().right > R + 1) || (cards.length > 1 && cards[1].getBoundingClientRect().top <= cards[0].getBoundingClientRect().top)) out.push(k); }
      PANEL_ACTS.cxtab('beast'); closePanel(); achData().kk = {}; return out; });
    t.ok(!wide.length, 'the Library on its side: one to a row, nothing cut off on the right ' + wide);
    const r = await p.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); P.tut = 'done';
      enterZone('capital'); await sleep(400); const n = Z.npcs.find(n => n.role === 'library'); P.x = n.x + 30; P.y = n.y + 30; openNpc(n); await sleep(300);
      const rows = panel.querySelectorAll('.cxrow').length, shown = [...panel.querySelectorAll('.cxrow')].filter(e => e.getBoundingClientRect().height > 0).length, btns = panel.querySelectorAll('.pfbtn').length;
      const L = panel.querySelector('.pfl').getBoundingClientRect(), R = panel.querySelector('.pfr').getBoundingClientRect();
      const two = panel.classList.contains('pftwo') && R.left > L.right - 2 && R.height > innerHeight * .8 && !!panel.querySelector('.pfr .bxlist') && !panel.querySelector('.pfl .pfbar');
            panel.querySelector('.cxtabs button[data-arg="gear"]').click(); await sleep(200);
      const quote = panel.querySelector('.pfl>.say'), q2 = quote.getBoundingClientRect().height < parseFloat(getComputedStyle(quote).lineHeight) * 2.6;
      PANEL_ACTS.gxsrc('all'); await sleep(50); const box = panel.querySelector('.pfr'), first = panel.querySelectorAll('.gxcard').length, total = (gearCodexHtml().match(/class="cxcard/g) || []).length;
      for (let i = 0; i < 40 && panel.querySelectorAll('.gxcard').length < total; i++) { box.scrollTop = box.scrollHeight; await sleep(40); }
      const lazy = first === PF_CHUNK && total > 100 && panel.querySelectorAll('.gxcard').length === total; PANEL_ACTS.gxsrc('drop'); await sleep(50);
      const slotRow = [...panel.querySelectorAll('.pfl .cxrow')].find(e => /^slot$/i.test(e.querySelector('.cxlbl').textContent.trim())); const jobBar = !panel.querySelector('.pfjob') && !!slotRow && slotRow.getBoundingClientRect().height > 0 && /Weapon/.test(slotRow.textContent);
      // the shop keeps its list's place after a buy
      enterZone('town'); await sleep(400); P.gold = 1e6; openNpc(Z.npcs.find(n => n.role === 'shop')); PANEL_ACTS.shopcat('equip'); PANEL_ACTS.shopgear('all'); await sleep(300); const pr = panel.querySelector('.pfr'); pr.scrollTop = 120; const before = pr.scrollTop; refreshPanel(); const kept = Math.abs(panel.querySelector('.pfr').scrollTop - before) < 2 && before > 0;
      PANEL_ACTS.shopgear('weapon'); await sleep(200); // (v2.3.475) the gear kinds sit in the side list
      const eqTwo = !!panel.querySelector('.pfl .sside [data-act="shopgear"][data-arg="weapon"].on') && !!panel.querySelector('.pfr .stile') && !panel.querySelector('.pfl .stile');
      const head = [...panel.querySelectorAll('.pfl button')].find(b => /^Head/.test(b.textContent.trim())); head.click(); await sleep(200); const eqPick = !!panel.querySelector('.pfl') && [...panel.querySelectorAll('.pfr .stile')].length > 0 && [...panel.querySelectorAll('.pfr .stile')].length < 10;
      closePanel(); await sleep(300); const closedGone = panel.hidden && getComputedStyle(panel).display === 'none';
      // ASPD
      S = computeStats(); const a = aspdOf(S.delay), top = aspdOf(.2), one = aspdOf(1); openPanel('status'); const shows = /ASPD/.test(panel.textContent) && !/Attacks\/sec/.test(panel.textContent); closePanel();
      return { lazy, q2, jobBar, rows, shown, btns, two, kept, eqTwo, eqPick, closedGone, a, top, one, shows }; });
    await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await wait(300);
    Object.assign(r, await p.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); enterZone('capital'); await sleep(400); openNpc(Z.npcs.find(n => n.role === 'library')); await sleep(300);
      // (v2.3.560) upright, the filter rows wait in a box under the search bar: shut at first, the Filters button opens it
      const rows = panel.querySelectorAll('.cxrow').length, shut = [...panel.querySelectorAll('.cxrow')].every(e => e.getBoundingClientRect().height === 0); panel.querySelector('[data-lb="filters"]').click();
      const open = shut && rows >= 3 && /* the Sort row is the Sort button's menu now */  !panel.querySelector('.pfbtn') && [...panel.querySelectorAll('.cxrow')].every(e => e.getBoundingClientRect().height > 0);
      PANEL_ACTS.cxtab('sig'); await sleep(200); panel.querySelector('[data-lb="filters"]').click(); const ab = panel.querySelector('.cxrow:has([data-act="cxab"]) .cxchips'), card = panel.querySelector('.cxcard');
      const box = ab.getBoundingClientRect(), chips = [...ab.querySelectorAll('.cxchip')], all = chips.length > 10 && ab.scrollWidth <= ab.clientWidth + 1 && chips.every(c => { const r = c.getBoundingClientRect(); return r.height > 0 && r.left >= box.left - 1 && r.right <= box.right + 1; }); closePanel(); return { open, all, n: chips.length }; }));
    t.ok(r.open && r.all, 'upright Library: the Filters button opens every filter row, and every ability shows, none hidden off to the side (v2.3.78, v2.3.560) ' + JSON.stringify({ open: r.open, all: r.all, n: r.n }));
    t.ok(r.rows >= 4 && r.btns === 0 && r.shown === r.rows, 'sideways Grand Library: Job, Source, Ability and Sort stay open on the left ' + JSON.stringify(r));
    t.ok(r.lazy, 'Library: a long list draws a screenful of cards at first and the rest as you scroll (a sort tap no longer freezes the game)');
    t.ok(r.q2, 'sideways Library: the quote at the top is at most two lines');
    t.ok(r.two, 'sideways: filters on the left, the list on the right at full height');
    t.ok(r.jobBar, 'sideways Library Equipment: the slots (Weapon, Armour...) are an open row on the left');
    t.ok(r.kept, 'sideways shop: the list keeps its place when the window redraws (after a buy)');
    t.ok(r.eqTwo && r.eqPick, 'sideways shop: the side list (gear kinds) on the left, the goods on the right, and picking a slot filters the list');
    t.ok(r.closedGone, 'sideways: closing the store takes it off the screen');
    t.ok(r.top === 190 && r.one === 150 && r.a > 0 && r.a < 190 && r.shows, 'attack speed reads as ASPD (1 a second = 150, the top = 190)');
    t.ok(errs.length === 0, 'no script errors' + errs.map(e => ': ' + e).join(''));
  } finally { await b.close(); }
};
