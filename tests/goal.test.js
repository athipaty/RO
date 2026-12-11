// Where to go next: the goal chip and the edge arrow route through gates; level-up card; loot beams for good drops
const { player, wait, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await player('Goal', newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await wait(600);
    const r = await g.ev(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      // (v2.3.307) during the first steps a new hero is sent to the nearest monster; after them, to the first quest
      goalChip(); out.tutFight = document.getElementById('goalChip') && document.getElementById('goalChip').textContent;
      P.tut = 'done'; enterZone('town'); await sleep(200); goalChip(); out.newbie = document.getElementById('goalChip').textContent;
      QS().active.sprouts = { k: {}, v: {} }; P.track = 'sprouts'; goalChip(); const el = document.getElementById('goalChip');
      out.town = el.textContent; out.townGate = GOAL.pt && Z.portals.find(p => p.x === GOAL.pt.x && p.y === GOAL.pt.y).to;
      out.step = zoneStep('town', 'frost') + ',' + zoneStep('capital', 'woods') + ',' + zoneStep('woods', 'deep2');
      enterZone('meadow'); await sleep(200); goalChip(); out.meadow = el.textContent; out.aimsMob = !!(GOAL.pt && GOAL.pt.m && GOAL.pt.m.d.id === 'sproutling');
      el.click(); out.log = panelKind === 'quests'; closePanel();
      SETS.goal = false; goalChip(); out.off = el.hidden; SETS.goal = true;
      // (v2.3.288) a level up shows the LEVEL UP burst, and no card any more
      gainExp(expNeed(P.lv) + 1, 0); await sleep(100); const c = document.getElementById('lvCard'), b = document.getElementById('lvBurst'); out.card = !(c && c.classList.contains('show')) && !!(b && b.classList.contains('on'));

      // a rare drop gets a beam, a plain one does not
      out.beam = !!lootBeamCol({ id: 'sproutling_sig' }) && !lootBeamCol({ id: 'sap' }) && lootBeamCol({ id: 'sap', boss: true }) === '#ffcf5a';
      return out; });
    t.ok(/Defeat 1 /.test(r.tutFight || ''), 'a brand-new hero is pointed at a monster first (' + r.tutFight + ')');
    t.ok(/has a quest/.test(r.newbie), 'after the first steps the hero is pointed at whoever has the first quest (' + r.newbie + ')');
    t.ok(/Defeat Sproutling 0\/8/.test(r.town) && /Greenmoss Meadow/.test(r.town) && r.townGate === 'meadow', 'in town the chip shows the objective and the arrow aims at the meadow gate (' + r.town + ')');
    t.ok(r.step === 'heights,town,deep1', 'routes go gate by gate between regions (' + r.step + ')');
    t.ok(r.aimsMob && / m$/.test(r.meadow.trim()), 'in the meadow it aims at the nearest Sproutling with a distance (' + r.meadow + ')');
    t.ok(r.log, 'tapping the chip opens the quest log');
    t.ok(r.off, 'Settings → Goal arrow hides it');
    t.ok(r.card, 'a level-up shows the LEVEL UP burst and no card');
    t.ok(r.beam, 'sigils and boss drops get a light beam, plain loot does not');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
