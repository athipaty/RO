// v2.3.203: the job quest is pinned first (when it starts, at each next step, at login) and listed first
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Jobpin', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(800);
    const r = await g.ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), out = {}, s = QS();
      const other = Object.keys(QUESTS).find(id => !QUESTS[id].job && QUESTS[id].obj && QUESTS[id].obj.length && !QUESTS[id].daily);
      s.active[other] = { k: {} }; P.track = other; await sl(900); out.noJob = P.track === other;
      P.cls = 'novice'; P.jl = 10; s.active.ws1 = { k: {} }; await sl(900);
      out.pinned = P.track === 'ws1'; out.first = Object.keys(QS().active)[0] === 'ws1'; out.hud = /Warden|ws1/i.test(document.getElementById('qtrack').textContent) || !!document.getElementById('qtrack').textContent;
      out.goal = typeof goalWhat === 'function' && !!goalWhat();
      // the Pin button of another quest does nothing and is greyed out; the job quest stays pinned
      PANEL_ACTS.qtrack(other); out.manual = P.track === 'ws1';
      openPanel('quests'); await sl(200); const ob = panel.querySelector(`[data-act="qtrack"][data-arg="${other}"]`); out.greyed = !ob || ob.disabled; closePanel();
      PANEL_ACTS.qtrack('ws1'); out.keep = P.track === 'ws1';
      // even if something else gets pinned some other way, the job quest comes back
      P.track = other; await sl(900); out.again = P.track === 'ws1';
      // a job change in progress (no story quest) pins the calling
      delete QS().active.ws1; P.track = other; JPIN.last = null; window.callingNow = () => ({ id: 'call2', name: 'Trial of the Warden', steps: [{ text: 'Talk to Guildmaster Corvin to begin the trial' }] });
      await sl(900); out.calling = P.track === 'calling';
      return out; });
    // (v2.3.764) the whole way: before choosing, between chapters, after dropping a story, after the change
    const g2 = await player('Jobpin2', newRoom(), { server: 'http://127.0.0.1:9' });
    try { await wait(600);
      const q = await g2.ev(() => { const out = {}, s = QS(), who = k => ({ n: { name: npcName(k) }, npc: k, id: null, page: 0, role: 'talk' });
        const other = Object.keys(QUESTS).filter(id => !QUESTS[id].job && !QUESTS[id].daily && !QUESTS[id].road && !QUESTS[id].dq && !qAvailable(id)).slice(0, 2);
        P.cls = 'novice'; P.lv = 20; P.jl = 10; P.skills.firstaid = 10; P.tut = 'done'; s.active[other[0]] = { k: {} }; P.track = other[0]; TODAY.over = { zone: 'meadow', text: 'x', t: Date.now() }; jpTick();
        out.choose = P.track === 'calling' && goalWhat().npc === 'Guildmaster Corvin'; PANEL_ACTS.qtrack(other[0]); out.lock = P.track === 'calling';
        const take = id => { talk = who(QUESTS[id].from); PANEL_ACTS.qaccept(id); };
        const free = Object.keys(QUESTS).find(id => !QUESTS[id].job && !QUESTS[id].road && qAvailable(id)); if (free) take(free);
        out.took = !!free && !!s.active[free] && P.track === 'calling';
        take('ws1'); out.on = P.track === 'ws1';
        talk = who('brega'); PANEL_ACTS.qfinish('ws1'); out.between = s.done.includes('ws1') && P.track === 'calling' && goalWhat().npc === npcName('brega') && callingNow().name === QUESTS.ws2.name;
        questHud(); out.hud = document.getElementById('qtrack').textContent;
        take('ws2'); out.two = P.track === 'ws2'; PANEL_ACTS.qabandon('ws2'); out.drop = P.track === 'calling' && goalWhat().npc === 'Guildmaster Corvin';
        take('ws2'); out.back = P.track === 'ws2' && !P.jobDrop; delete s.active.ws2; P.cls = 'warden'; P.jl = 1; P.track = null; jpTick(); PANEL_ACTS.qtrack(other[0]); out.freed = P.track === other[0];
        return out; });
      if (Object.values(q).includes(false)) console.log(JSON.stringify(q));
      t.ok(q.choose && q.lock, 'at Job Lv 10 the pin goes to Corvin and stays there before a job is chosen');
      t.ok(q.took, 'taking another quest does not move the pin');
      t.ok(q.on && q.between && q.two, 'between two chapters the pin leads to the job teacher (' + q.hud + ')');
      t.ok(q.drop && q.back, 'after abandoning a story the pin leads to Corvin, and back when it is taken again');
      t.ok(q.freed, 'once the job is changed other quests can be pinned');
      t.ok(g2.page.errors.length === 0, 'no script errors (2)' + g2.page.errors.map(e => ': ' + e).join(''));
    } finally { await g2.close(); }
    t.ok(r.noJob, 'with no job quest, the pinned quest stays as it is');
    t.ok(r.pinned && r.first, 'a job quest is pinned and listed first as soon as it starts');
    t.ok(r.manual && r.greyed && r.keep && r.again, 'while a job quest is going, no other quest can be pinned (the Pin buttons are greyed) and the job quest cannot be unpinned');
    t.ok(r.calling, 'a job change in progress (Trial) is pinned too');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
