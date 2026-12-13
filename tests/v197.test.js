// (v1.97.0) Warden Endure, a blank name box + show-password eye, the build guide's job tabs fit an upright phone, the
// shortcut-page button keeps its spot, slopes repaint after a graphics reset, quest marks (job-quest focus, green
// daily hand-in) and the action button by job-story places
const pptr = require('puppeteer-core');
const { BROWSER, wait } = require('./helpers');
const GAME = process.env.GAME_URL || ('file://' + require('path').resolve(__dirname, '../index.html').split(String.fromCharCode(92)).join('/'));
module.exports = async t => {
  const browser = await pptr.launch({ executablePath: BROWSER, headless: true });
  try {
    const page = await browser.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await page.goto(GAME + '?room=v197' + Date.now() + '&server=http://127.0.0.1:9');
    const ev = (f, ...a) => page.evaluate(f, ...a);
    // the start screen
    // (v2.3.307, user request) the name box comes filled with a made-up name and 🎲 rolls another, so New starts in one tap
    const start = await ev(async () => { localStorage.clear(); const ni = document.getElementById('nameIn'), o = { filled: ni.value.trim().length > 1 };
      const n0 = ni.value; for (let i = 0; i < 5 && ni.value === n0; i++) document.getElementById('nameDice').click(); o.rolled = ni.value !== n0 && ni.value.length <= 16;
      const pw = document.getElementById('acPass'), eye = document.getElementById('acPassEye'); eye.click(); o.shown = pw.type === 'text'; eye.click(); o.hidden = pw.type === 'password'; return o; });
    t.ok(start.filled && start.rolled, `the name box starts with a made-up name and the dice rolls another (${JSON.stringify(start)})`);
    t.ok(start.shown && start.hidden, 'the eye shows and hides the password');
    await ev(() => { document.getElementById('nameIn').value = 'Endura'; document.getElementById('newBtn').click(); }); await wait(1500);
    await ev(() => { P.tut = 'done'; }); await wait(1200); // (v2.3.374) past the tutorial's calm first look, which hides the page button
    t.ok(await ev(() => running && P.name === 'Endura'), 'with a name typed, New starts the hero');
    // the build guide's job tabs wrap instead of running off the screen
    const bg = await ev(async () => { openPanel('buildguide'); await new Promise(r => setTimeout(r, 500));
      const over = [...document.querySelectorAll('#panel .bgjobs button')].filter(b => b.getBoundingClientRect().right > innerWidth + 1).map(b => b.textContent);
      const n = document.querySelectorAll('#panel .bgjobs button').length; closePanel(); return { n, over }; });
    t.ok(bg.n >= 5 && bg.over.length === 0, `every job tab in the build guide fits on an upright phone (${JSON.stringify(bg)})`);
    // Endure
    const en = await ev(() => { P.cls = 'warden'; P.skills = { cleave: 3, endure: 5 }; S = computeStats(); P.sp = 999;
      const o = { inJob: CLASSES.warden.skills.includes('endure'), core: JOB_PATHS.warden.core.includes('endure'), th: !!(typeof SK_TH !== 'undefined' ? SK_TH.endure : true) };
      P.casting = { id: 'x', t0: now, dur: 5 }; hurtPlayer(1, 'Test'); o.brokeBefore = !P.casting;
      SKILLS.endure.run(5); o.buff = !!P.buffs.endure && P.buffs.endure.b.dmgred === 5 && Math.round(P.buffs.endure.until - now) === 20;
      P.casting = { id: 'x', t0: now, dur: 5 }; P.hp = S.maxhp; hurtPlayer(1, 'Test'); o.keptCast = !!P.casting; P.casting = null;
      o.noStun = tryAilment(['stun', 1, 2]) === false && !(P.ail && P.ail.stun > now); delete P.buffs.endure; S = computeStats(); return o; });
    t.ok(en.inJob && en.core, `Endure is a Warden core skill (${JSON.stringify(en)})`);
    t.ok(en.brokeBefore && en.buff && en.keptCast && en.noStun, 'Endure: 20 s at level 5, hits no longer break casting, stuns do not take hold, 5% less damage');
    // the shortcut-page button keeps its spot when buffs come and go
    const hp = await ev(async () => { await new Promise(r => setTimeout(r, 2300)); hpPlace(); const b = document.getElementById('hotPage'), a = b.style.left + ',' + b.style.top;
      for (let i = 0; i < 8; i++) buff('t' + i, 'Test ' + i, 60, {}); await new Promise(r => setTimeout(r, 700)); hpPlace(); const c = b.style.left + ',' + b.style.top;
      for (let i = 0; i < 8; i++) delete P.buffs['t' + i]; return { a, c, shown: !b.hidden }; });
    t.ok(hp.shown && hp.a === hp.c, `the shortcut-page button stays where it was (${JSON.stringify(hp)})`);
    // (v1.97.1) the ring and the page button look the same on every page, empty or not
    const pages = await ev(async () => { const out = []; for (const pg of [0, 1, 2, 0]) { hpSet(pg); await new Promise(r => setTimeout(r, 300)); hpPlace();
      const b = document.getElementById('hotPage'); out.push(b.style.left + ',' + b.style.top + '|' + [...document.querySelectorAll('#hotbar .slot')].filter(e => e.getBoundingClientRect().width > 0).map(e => { const r = e.getBoundingClientRect(); return Math.round(r.left + r.width / 2) + ',' + Math.round(r.top + r.height / 2); }).join(' ')); } return out; });
    t.ok(pages.every(p => p === pages[0]), `the page button and the ring do not move between pages (${pages.join(' / ')})`);
    // slopes repaint after the graphics reset
    const hill = await ev(async () => { enterZone('meadow'); await new Promise(r => setTimeout(r, 1500)); const L = Z.lvd; if (!L || !L.feats.length) return { none: true };
      const before = L.feats.some(f => f.pic); document.dispatchEvent(new Event('visibilitychange')); const cleared = L.feats.every(f => !f.pic);
      await new Promise(r => setTimeout(r, 600)); return { before, cleared }; });
    t.ok(hill.none || (hill.before && hill.cleared), `hill pictures are dropped (and repainted) after the game comes back (${JSON.stringify(hill)})`);
    // quest marks
    const mk = await ev(async () => { enterZone('town'); await new Promise(r => setTimeout(r, 800)); const n = Z.npcs.find(n => npcKeyOf(n)); const o = {};
      const daily = Object.keys(QUESTS).find(k => QUESTS[k].daily), story = Object.keys(QUESTS).find(k => !QUESTS[k].daily && !QUESTS[k].job), qa = questsAt;
      try { questsAt = () => ({ ready: [daily], offer: [], busy: [] }); o.daily = npcMark(n);
        questsAt = () => ({ ready: [daily, story], offer: [], busy: [] }); o.both = npcMark(n);
        questsAt = () => ({ ready: [], offer: [story], busy: [] }); o.offer = npcMark(n); P.trial = { have: 0 }; o.offerInJob = npcMark(n); P.trial = null;
      } finally { questsAt = qa; } return o; });
    t.ok(mk.daily === 'dready' && mk.both === 'ready', `a daily quest ready to hand in has its own green mark (${JSON.stringify(mk)})`);
    t.ok(mk.offer === 'offer' && mk.offerInJob !== 'offer', 'while a job quest is on, other quest offers are hidden');
    // the action button by a job-story place
    const act = await ev(() => { const o = { kind: 'qspot', qk: 'fake|s', qid: 'fake', qo: { spot: 's', key: 's', text: 'Mend the fence' }, x: P.x + 30, y: P.y, v: 0, sc: 1 };
      Z.objs.push(o); qactTick(); const b = document.getElementById('qActBtn'), r = { shown: !b.hidden, text: b.textContent };
      Z.objs.splice(Z.objs.indexOf(o), 1); qactTick(); r.gone = b.hidden; return r; });
    t.ok(act.shown && /Mend the fence/.test(act.text) && act.gone, `near a marked place a button shows what to do there (${JSON.stringify(act)})`);
    t.ok(errors.length === 0, 'no script errors' + errors.map(e => ': ' + e).join(''));
  } finally { await browser.close(); }
};
