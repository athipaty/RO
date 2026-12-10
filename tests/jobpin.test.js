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
      // the player pins something else by hand: that holds ...
      P.track = other; await sl(900); out.manual = P.track === other;
      // ... until the job quest moves on
      QS().active.ws1.s = { step1: 1 }; await sl(900); out.again = P.track === 'ws1';
      // a job change in progress (no story quest) pins the calling
      delete QS().active.ws1; P.track = other; JPIN.last = null; window.callingNow = () => ({ id: 'call2', name: 'Trial of the Warden', steps: [{ text: 'Talk to Guildmaster Corvin to begin the trial' }] });
      await sl(900); out.calling = P.track === 'calling';
      return out; });
    t.ok(r.noJob, 'with no job quest, the pinned quest stays as it is');
    t.ok(r.pinned && r.first, 'a job quest is pinned and listed first as soon as it starts');
    t.ok(r.manual && r.again, 'a quest pinned by hand holds until the job quest moves to its next step, then the job quest is pinned again');
    t.ok(r.calling, 'a job change in progress (Trial) is pinned too');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
