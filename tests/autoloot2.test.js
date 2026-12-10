// v2.3.0: auto-hunt picks up a fresh drop first, instead of walking to the next monster and coming back for it.
const { player, wait, newRoom } = require('./helpers');

module.exports = async t => {
  const g = await player('Looter', newRoom(), { zone: 'meadow', server: 'http://127.0.0.1:9' });
  try {
    await wait(1500);
    const r = await g.ev(async () => { const sleep = ms => new Promise(res => setTimeout(res, ms));
      P.tut = 'done'; P.auto = true; P.autoLoot = true; P.target = null; P.path = []; P.lootGoal = null; loot.length = 0;
      const m = mobs.find(o => !o.dead); m.x = P.x + 300; m.y = P.y; // another monster in reach
      const id = Object.keys(ITEMS).find(k => ITEMS[k].type === 'etc' && !ITEMS[k].keep);
      dropLoot({ x: P.x + 60, y: P.y, d: { boss: false } }, id); const l = loot[loot.length - 1]; l.t0 = now; // it just fell
      autoHunt(); const waited = !P.target && !P.path.length && !P.lootGoal;
      await sleep(600); autoHunt(); const went = P.lootGoal === l || !loot.includes(l); /* the game's own auto-hunt may have picked it up already */
      P.auto = false; P.lootGoal = null; P.path = []; return { waited, went, n: loot.length }; });
    t.ok(r.waited, 'right after a kill, auto-hunt waits for the drop instead of picking the next monster ' + JSON.stringify(r));
    t.ok(r.went, 'then it goes for the drop');
    t.ok(g.page.errors.length === 0, 'no script errors' + g.page.errors.map(e => ': ' + e).join(''));
  } finally { await g.close(); }
};
