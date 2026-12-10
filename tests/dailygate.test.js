// v2.3.251: a Novice sees no daily quests (no offers, no "!" from Elder Hollis, no dailies on the Today board or in
// the quest log); taking the first job opens them and says so in the log.
const { player, newRoom, wait } = require('./helpers');
module.exports = async t => {
  const g = await player('Dailygate', newRoom(), { zone: 'town', server: 'http://127.0.0.1:9' });
  try {
    await wait(1200);
    const r = await g.ev(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); const o = {};
      P.cls = 'novice'; P.lv = 8; P.jl = 10; dqFast = null;
      const offers = () => Object.keys(QUESTS).filter(id => QUESTS[id].daily && qAvailable(id)).length;
      const hollis = (Z.npcs || []).find(n => /Hollis/.test(n.name));
      o.hollis = !!hollis; o.nOffers = offers(); o.nMark = hollis ? questsAt(npcKeyOf(hollis)).offer.filter(id => QUESTS[id].daily).length : -1;
      openPanel('today'); await w(50); o.nToday = /Daily quests|Finish 5 daily/.test(panel.innerHTML); closePanel();
      openPanel('quests'); await w(50); o.nLog = /daily quests/i.test(panel.innerHTML); closePanel();
      o.become = becomeJob('warden'); dqFast = null; await w(50);
      o.jOffers = offers(); o.jMark = hollis ? questsAt(npcKeyOf(hollis)).offer.filter(id => QUESTS[id].daily).length : -1;
      o.said = [...document.querySelectorAll('#log *')].some(e => /daily quests for you/.test(e.textContent)) || /daily quests for you/.test(document.body.innerText);
      openPanel('today'); await w(50); o.jToday = /Daily quests/.test(panel.innerHTML) && /Finish 5 daily/.test(panel.innerHTML); closePanel();
      openPanel('quests'); await w(50); o.jLog = /daily quests/i.test(panel.innerHTML); closePanel();
      return o; });
    t.ok(r.hollis, 'Elder Hollis is in town');
    t.ok(r.nOffers === 0 && r.nMark === 0, 'a Novice is offered no dailies, Hollis has none for them ' + JSON.stringify([r.nOffers, r.nMark]));
    t.ok(!r.nToday && !r.nLog, 'the Today board and quest log leave dailies out for a Novice');
    t.ok(r.become && r.jOffers > 0 && r.jMark > 0, 'after the first job the dailies are offered ' + JSON.stringify([r.become, r.jOffers, r.jMark]));
    t.ok(r.said, 'the log says the dailies are open now');
    t.ok(r.jToday && r.jLog, 'the Today board and quest log show them');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
