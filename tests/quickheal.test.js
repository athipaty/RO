// tapping a healer heals HP and SP at once (no window); no talking; a quest opens on the next tap
const { player, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Healed', newRoom());
  try {
    const r = await g.ev(() => { const n = Z.npcs.find(x => x.role === 'heal'); S = computeStats(); P.hp = 3; P.sp = 1; openNpc(n);
      const healed = P.hp === S.maxhp && P.sp === S.maxsp, noWin = panel.hidden, said = !!(n.bubble && n.bubble.txt); P.hp = 3;
      const key = npcKeyOf(n), id = Object.keys(QUESTS)[0], _q = questsAt; questsAt = () => ({ ready: [], offer: [id], busy: [] }); openNpc(n); const first = P.hp === S.maxhp && panel.hidden; openNpc(n); questsAt = _q; const talk = panelKind === 'talk'; closePanel();
      return { healed, noWin, said, first, talk }; });
    t.ok(r.healed && r.noWin, 'tapping the healer restores HP and SP straight away, no window');
    t.ok(!r.said, 'she does not talk');
    t.ok(r.first, 'with a quest waiting, the first tap still heals without a window');
    t.ok(r.talk, 'tapping again once you are full opens her quest');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
