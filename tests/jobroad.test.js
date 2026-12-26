// The road to the first job (v2.3.697): the job window, the three quests with Corvin, the goal line, who sees it
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const TH = process.env.SHOT_TH; const g = await player('Anna', newRoom(), { server: 'http://127.0.0.1:9' });
  const SH = process.env.SHOTS, shot = async n => { if (SH) await g.page.screenshot({ path: `${SH}/jr_${n}.png` }); };
  const setup = (lv = 5, jl = 5) => g.ev((lv, jl) => { P.tut = 'done'; P.cls = 'novice'; P.lv = lv; P.jl = jl; P.exp = 0; P.jexp = 120; P.kills = 99; P.jrHi = 1; P.jobGoal = null; localStorage.setItem('fullask', '1'); hurtP = () => {};
    Object.assign(QS(), { active: {}, done: ['letter', 'sprouts', 'watch', 'mossbugs'] }); P.track = null; if (zoneId !== 'town') enterZone('town'); S = computeStats(); P.hp = S.maxhp; closePanel(); }, lv, jl);
  const talkTo = n => g.ev(n => { let o = Z.npcs.find(x => x.name === n); if (!o) o = { name: n, role: 'talk', x: P.x, y: P.y }; openNpc(o); }, n);
  const act = s => g.ev(s => { const b = panel.querySelector(s); if (!b) return false; b.click(); return true; }, s);
  const hand = async (who, id, mode) => { await talkTo(who); if (!await act(`[data-arg="${mode}:${id}"]`)) return false; await act('[data-act="tnext"]'); await act('[data-act="tnext"]'); return act(`[data-act="${mode === 'offer' ? 'qaccept' : 'qfinish'}"]`); };
  const fits = () => g.ev(() => { const r = panel.getBoundingClientRect(), bad = [...panel.querySelectorAll('button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 38 && !/close/i.test(b.className + (b.dataset.act || ''))).map(b => b.className);
    const cut = [...panel.querySelectorAll('.jrc .jpname,.jrsk small,.jrs small,.jrset')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent); return { in: r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight + 1, side: panel.scrollWidth <= panel.clientWidth + 1, bad, cut, h: [panel.scrollHeight, panel.clientHeight] }; });
  try {
    await wait(500); await setup(); await wait(900);
    // the goal line and the quests
    const w0 = await g.ev(() => goalWhat()); t.ok(w0 && w0.npc && /Pell/.test(w0.npc), 'Lv 5: the goal leads to Pell ' + JSON.stringify(w0));
    const e0 = await g.ev(() => [P.exp, P.jexp, P.lv, P.jl]); t.ok(await hand('Warden Pell', 'jr1', 'offer') && await hand('Guildmaster Corvin', 'jr1', 'done'), 'Pell gives the first quest, Corvin takes it');
    await wait(150); t.ok(await g.ev(() => panelKind === 'jobpeek' && panel.querySelectorAll('.jrc').length === 6 && panel.querySelectorAll('.jrsk img').length === 3), 'handing it in opens the job window: six jobs, three skills'); await wait(300); await shot('desk'); t.ok((await fits()).in, 'it is on the screen ' + JSON.stringify(await fits()));
    await act('.jrc[data-arg="shade"]'); t.ok(await g.ev(() => /Shade/.test(panel.querySelector('.jrdh').textContent) && P.cls === 'novice'), 'a tap on a job shows it and changes nothing');
    t.ok(await g.ev(() => { const c = [...panel.querySelectorAll('canvas[data-jr]')], full = c.every(x => { const d = x.getContext('2d').getImageData(0, 0, x.width, x.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n > 5000; }); return c.length === 7 && full && !window.JOBHEAD_ON; }), 'every job is drawn in its full outfit; the headpieces stay off in the world');
    await act('.jrset'); t.ok(await g.ev(() => P.jobGoal === 'shade' && /to become a Shade/.test(panel.querySelector('.jrb1').textContent) && P.cls === 'novice' && P.jl < 10), 'it can be made the goal');
    for (const [id, n, mob] of [['jr2', 8, 'hopper'], ['jr3', 8, 'puffcap']]) {
      const a = await hand('Guildmaster Corvin', id, 'offer'); await g.ev((id, n, mob) => { QS().active[id].k = { [mob]: n }; }, id, n, mob);
      const b = await g.ev(() => goalWhat().npc); const c = await hand('Guildmaster Corvin', id, 'done'); t.ok(a && c && b === 'Guildmaster Corvin', id + ' can be taken and handed in'); await wait(60); }
    t.ok(await g.ev(() => ['jr1', 'jr2', 'jr3'].every(k => QS().done.includes(k)) && !qAvailable('jr1')), 'all three done once ' + JSON.stringify(e0));
    // the goal line when there is no quest
    await setup(8, 7); await g.ev(() => { QS().done.push('jr1', 'jr2', 'jr3'); P.jobGoal = 'arcanist'; goalChip(); }); const w1 = await g.ev(() => goalWhat());
    t.ok(w1 && w1.road && /^Arcanist: 3 job levels left$/.test(w1.text), 'no quest: the goal line counts the job levels ' + JSON.stringify(w1)); await wait(300); await shot('goal');
    await g.ev(() => document.getElementById('goalChip').click()); await wait(100); t.ok(await g.ev(() => panelKind === 'jobpeek'), 'a tap on it opens the job window');
    await g.ev(() => { closePanel(); openPanel('quests'); }); await wait(200); await shot('log'); t.ok(await act('.jrstrip') && await g.ev(() => panelKind === 'jobpeek'), 'the quest log leads to it');
    await g.ev(() => { closePanel(); openPanel('job'); }); await wait(100); t.ok(await g.ev(() => !!panel.querySelector('.jrstrip')), 'so does Corvin\'s hall'); await g.ev(() => closePanel());
    // who does not see it
    await setup(9, 10); t.ok(await g.ev(() => !jrOn() && !qAvailable('jr1') && !/jrstrip/.test(PANELS.quests()) && /Corvin/.test(goalWhat().npc || '')), 'Job Lv 10: the usual way to Corvin');
    await setup(30, 5); await g.ev(() => { P.cls = 'ranger'; QS().done.length = 0; QS().done.push('letter', 'sprouts', 'watch', 'mossbugs'); }); t.ok(await g.ev(() => !qAvailable('jr1') && !/jrstrip/.test(PANELS.quests()) && !(goalWhat() || {}).road), 'a hero with a job sees nothing new');
    await setup(3, 3); t.ok(await g.ev(() => !qAvailable('jr1') && !(goalWhat() || {}).road), 'nor a Novice below Lv 5');
    // saved
    await setup(7, 6); t.ok(await g.ev(() => { P.jobGoal = 'cleric'; return SAVE_EXTRA.includes('jobGoal') && !!TH_QNAMES; }), 'the goal is in the save');
    // phones
    for (const [w, h] of [[390, 844], [844, 390], [667, 375], [360, 640]]) {
      await g.ev(() => { closePanel(); save(true); }); await g.page.setViewport({ width: w, height: h, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await wait(1800);
      for (let i = 0, ok = 0; i < 60 && ok < 4; i++) { ok = await g.ev(() => { if (running && P) return true; const b = [...document.querySelectorAll('button')].find(b => /เล่นต่อ|Continue/.test(b.textContent) && b.offsetParent); if (b) b.click(); return false; }).then(r => r ? ok + 1 : 0).catch(() => 0); await wait(300); }
      for (let i = 0; i < 20 && !await g.ev(() => !!(running && P && Z)).catch(() => 0); i++) await wait(300);
      await setup(7, 6); await g.ev(() => { QS().done.push('jr1', 'jr2', 'jr3'); P.jobGoal = 'ranger'; goalChip(); }); await wait(900); await shot(`${w}_goal`);
      await g.ev(() => PANEL_ACTS.jropen()); await wait(400); await shot(`${w}`); const f = await fits(); t.ok(f.in && f.side && !f.bad.length && !f.cut.length, `${w}x${h}: the job window fits ` + JSON.stringify(f));
      await g.ev(() => openPanel('quests')); await wait(300); await shot(`${w}_log`); const f2 = await fits(); t.ok(f2.in && f2.side && !f2.cut.length, `${w}x${h}: so does the quest log`); }
    t.ok(g.page.errors.length === 0, 'no script errors ' + g.page.errors.join());
  } finally { await g.close(); }
};
