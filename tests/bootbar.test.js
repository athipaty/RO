// v2.3.183: a loading screen with a progress bar covers the page until the game has loaded, then fades away;
// the game's DOMContentLoaded handlers still run (the game file is now added by the loading screen's script)
const { openGame, newRoom } = require('./helpers');
module.exports = async t => {
  const g = await openGame(newRoom(), { server: 'http://127.0.0.1:9' });
  try {
    await new Promise(r => setTimeout(r, 900));
    const r = await g.ev(() => {
      const lv = id => (ITEMS[id] && ITEMS[id].lv) || 1;
      return { gone: !document.getElementById('bootL'), game: typeof VERSION === 'string' && !!document.getElementById('newBtn'),
        sorted: FORGES.every((f, i) => !i || lv(FORGES[i - 1][0]) <= lv(f[0])) }; });
    t.ok(r.game, 'the game loads');
    t.ok(r.gone, 'the loading screen is gone once the game is ready');
    t.ok(r.sorted, "the game's start-up handlers (DOMContentLoaded) still run");
    t.ok(!g.page.errors.length, 'no script errors ' + g.page.errors.join(' | '));
  } finally { await g.close(); }
};
